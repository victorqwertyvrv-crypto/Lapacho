/* Arma el index.html de la aplicación instalada (Android) a partir de la carpeta fuente/.
   Uso:  node herramientas/construir_android.js fuente <salida/index.html>
   (también acepta una página ya armada con armar_pagina.js, siempre que no tenga el bloque «lapacho-personal»)
   Pasos: (1) junta la carpeta fuente/ en una página (armar_pagina.js) y la abre con Chromium, (2) usa su propia función «descargarSinConexion» para incluir jsPDF y pdf.js,
   (3) le suma el manifest, el ícono, el archivo de configuración y el registro del service worker y
   (4) saca el programa principal a app-<código>.js (borra el de la versión anterior) y
   (5) desde la versión 148, pasa todo por aligerar.js (ver ese archivo).
   Necesita: Node, Playwright con Chromium (ya instalado en el entorno de Claude) y acceso a npm. */
const { execSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida) { console.error('Uso: node construir_android.js <fuente o página.html> <salida.html>'); process.exit(1); }
let playwright;
for (const m of ['playwright', '../pruebas/node_modules/playwright', '/opt/npm-tools/node_modules/playwright']) try { playwright = playwright || require(m); } catch (e) {}
if (!playwright){ console.error('Falta Playwright: npm install --prefix pruebas'); process.exit(1); }
(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lapacho-'));
  const sh = c => execSync(c, {cwd: tmp, stdio: 'pipe'}).toString();
  sh('npm pack jspdf@2.5.1 pdfjs-dist@3.11.174 --silent');
  for (const f of fs.readdirSync(tmp).filter(f => f.endsWith('.tgz'))) sh(`mkdir -p ${f}.d && tar xzf ${f} -C ${f}.d`);
  const jspdf = path.join(tmp, fs.readdirSync(tmp).find(f => f.startsWith('jspdf') && f.endsWith('.d')), 'package/dist/jspdf.umd.min.js');
  const pdfjs = path.join(tmp, fs.readdirSync(tmp).find(f => f.startsWith('pdfjs-dist') && f.endsWith('.d')), 'package/build');
  const {armar, RX_PERSONAL} = require('./armar_pagina.js');
  const src = fs.statSync(entrada).isDirectory() ? armar() : fs.readFileSync(entrada, 'utf8');
  if (RX_PERSONAL.test(src)) throw new Error('Esa página es una copia privada, con enlaces propios. Usá la carpeta fuente/');
  const envuelto = /<html/i.test(src) ? src : `<!doctype html><html><head><meta charset="utf-8"></head><body>${src}</body></html>`;
  const pagina = path.join(tmp, 'pagina.html'); fs.writeFileSync(pagina, envuelto);
  const b = await playwright.chromium.launch(); const ctx = await b.newContext({acceptDownloads: true});
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', r => r.fulfill({path: jspdf, contentType: 'application/javascript'}));
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/*', r => r.fulfill({path: path.join(pdfjs, r.request().url().split('/').pop()), contentType: 'application/javascript', headers: {'access-control-allow-origin': '*'}}));
  const errs = []; const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + pagina); await pg.waitForTimeout(600);
  const [d] = await Promise.all([pg.waitForEvent('download'), pg.evaluate(() => descargarSinConexion())]);
  const off = path.join(tmp, 'sin-conexion.html'); await d.saveAs(off); await b.close();
  if (errs.length) { console.error('Errores de la página:', errs.join('; ')); process.exit(2); }
  let s = fs.readFileSync(off, 'utf8');
  const i = s.indexOf('<title>'); if (!(i > 0 && i < 3000)) throw new Error('No se encontró <title>');
  const j = s.indexOf('</title>', i) + 8;
  s = s.slice(0, i) + '<title>Lapacho, planificador docente</title>\n<meta name="description" content="Planificaciones, asistencia y notas, modo aula, pruebas y cargos para docentes de secundaria de Tucumán. Gratis y funciona sin conexión.">\n<meta property="og:type" content="website">\n<meta property="og:locale" content="es_AR">\n<meta property="og:title" content="Lapacho, planificador docente">\n<meta property="og:description" content="Planificaciones, asistencia y notas, modo aula, pruebas y cargos para docentes de secundaria de Tucumán. Gratis y funciona sin conexión.">\n<meta property="og:url" content="https://victorqwertyvrv-crypto.github.io/Lapacho/">\n<meta property="og:image" content="https://victorqwertyvrv-crypto.github.io/Lapacho/icon-512.png">\n<meta name="theme-color" content="#1F6B52">\n<link rel="manifest" href="manifest.json">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">\n<script src="lapacho-config.js"></script>' + s.slice(j);
  const k = s.lastIndexOf('</body>'); if (k < 0) throw new Error('No se encontró </body>');
  s = s.slice(0, k) + '<script>if ("serviceWorker" in navigator && location.protocol !== "file:" && window.isSecureContext) navigator.serviceWorker.register("sw.js").catch(e => console.warn("sw", e));</script>\n' + s.slice(k);
  /* El programa principal va en un archivo aparte, con el código de su contenido en el nombre (app-xxxxxxxx.js).
     Así el celular guarda el programa ya compilado y Lapacho abre bastante más rápido desde la segunda vez,
     y cada versión nueva tiene su propio archivo (nunca se mezcla una página nueva con un programa viejo). */
  const scripts = [...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  const prin = scripts.reduce((a, m) => (!a || m[1].length > a[1].length ? m : a), null);
  if (!prin || prin[1].length < 500000) throw new Error('No se encontró el programa principal');
  const cod = prin[1];
  const hash = require('crypto').createHash('sha256').update(cod).digest('hex').slice(0, 10);
  const dir = path.dirname(path.resolve(salida)), nombre = `app-${hash}.js`;
  for (const f of fs.readdirSync(dir)) if (/^app-[0-9a-f]+\.js$/.test(f) && f !== nombre) fs.unlinkSync(path.join(dir, f));
  fs.writeFileSync(path.join(dir, nombre), cod);
  s = s.slice(0, prin.index) + `<script src="${nombre}"></script>` + s.slice(prin.index + prin[0].length);
  /* Desde la versión 131, jsPDF y pdf.js (1,7 MB) van en archivos aparte, en lib/. Antes viajaban como texto dentro
     de index.html, que se pide a la red cada vez que se abre la app y competía con el programa en la primera carga.
     El service worker los guarda una sola vez; la página los encuentra por el atributo data-src. */
  const LIBS = [['jspdf-lib', 'jspdf-2.5.1.umd.min.js', jspdf], ['pdfjs-lib', 'pdf-3.11.174.min.js', path.join(pdfjs, 'pdf.min.js')], ['pdfjs-worker', 'pdf.worker-3.11.174.min.js', path.join(pdfjs, 'pdf.worker.min.js')]];
  fs.mkdirSync(path.join(dir, 'lib'), {recursive: true});
  for (const [id, archivo, origen] of LIBS){
    const re = new RegExp(`<script type="text/plain" id="${id}">([\\s\\S]*?)<\\/script>`), m = s.match(re);
    if (!m) throw new Error('No se encontró la librería ' + id);
    const original = fs.readFileSync(origen, 'utf8');
    if (m[1] !== original.replace(/<\/script/gi, '<\\/script')) console.warn('Aviso: la copia incluida de', id, 'no coincide con la de npm; se usa la de npm');
    fs.writeFileSync(path.join(dir, 'lib', archivo), original);
    s = s.replace(re, () => `<script type="text/plain" id="${id}" data-src="lib/${archivo}"></script>`);
  }
  /* version.json: la app instalada lo pide sin pasar por la copia guardada para saber si hay una versión nueva */
  const ver = (src.match(/const LAPACHO_VERSION = "(\d+)/) || [])[1];
  if (ver) fs.writeFileSync(path.join(dir, 'version.json'), JSON.stringify({version: ver, app: nombre}) + '\n');
  fs.writeFileSync(salida, s); console.log('index.html listo:', s.length, 'caracteres; programa en', nombre, cod.length, 'caracteres');
  /* Desde la versión 148: sin datos personales, datos fijos y diseño aparte, programa compacto y complementos (ver aligerar.js) */
  await require('./aligerar.js')(path.resolve(salida));
})().catch(e => { console.error(e); process.exit(3); });
