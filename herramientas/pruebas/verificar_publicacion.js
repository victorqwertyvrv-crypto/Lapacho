/* Controla que lo publicado esté completo y coherente, sin abrir el navegador.
   Uso: node herramientas/pruebas/verificar_publicacion.js
   Revisa:
   - que version.json, index.html y el programa app-<código>.js hablen de la misma versión;
   - que existan todos los archivos que el service worker (sw.js) guarda para usar sin conexión;
   - que noticias.json y manifest.json se puedan leer;
   - que no haya datos de estudiantes, copias de seguridad ni claves en el repositorio, que es público. */
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..', '..');
const errores = [], avisos = [];
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const existe = f => fs.existsSync(path.join(RAIZ, f));
function json(f){ try { return JSON.parse(leer(f)); } catch (e) { errores.push(`${f} no se puede leer como JSON (${e.message})`); return null; } }

/* 1. La versión */
const ver = json('version.json');
const html = leer('index.html');
const src = (html.match(/<script src="(app-[0-9a-f]+\.js)"><\/script>/) || [])[1];
const apps = fs.readdirSync(RAIZ).filter(f => /^app-[0-9a-f]+\.js$/.test(f));
if (!src) errores.push('index.html no nombra ningún programa app-<código>.js');
else if (!existe(src)) errores.push(`index.html pide ${src}, que no está en el repositorio`);
if (apps.length !== 1) errores.push(`Tiene que haber un solo app-<código>.js y hay ${apps.length}: ${apps.join(', ') || 'ninguno'}`);
if (ver){
  if (!/^\d+$/.test(String(ver.version))) errores.push(`version.json tiene una versión rara: ${ver.version}`);
  if (src && ver.app !== src) errores.push(`version.json dice ${ver.app} pero index.html usa ${src}`);
}
if (src && existe(src)){
  const app = leer(src);
  const v = (app.match(/const LAPACHO_VERSION = "(\d+)/) || [])[1];
  if (!v) errores.push(`${src} no tiene LAPACHO_VERSION`);
  else if (ver && v !== String(ver.version)) errores.push(`El programa es la versión ${v} y version.json dice ${ver.version}`);
  const cod = require('crypto').createHash('sha256').update(app).digest('hex').slice(0, 10);
  if (src !== `app-${cod}.js`) errores.push(`El nombre ${src} no corresponde a su contenido (debería ser app-${cod}.js): el celular podría quedarse con un programa viejo`);
}

/* 2. Lo que el service worker guarda para usar sin conexión */
const sw = leer('sw.js');
const lista = nombre => { const m = sw.match(new RegExp(`const ${nombre} = \\[([\\s\\S]*?)\\];`)); return m ? [...m[1].matchAll(/"\.\/([^"]*)"/g)].map(x => x[1]) : null; };
for (const nombre of ['ARCHIVOS', 'OCR']){
  const l = lista(nombre);
  if (!l) { errores.push(`sw.js no tiene la lista ${nombre}`); continue; }
  l.filter(f => f && !existe(f)).forEach(f => errores.push(`sw.js guarda ./${f}, que no está en el repositorio`));
}
if (!/const VERSION = "lapacho-[\w-]+"/.test(sw)) errores.push('sw.js no tiene VERSION');
for (const m of html.matchAll(/data-src="([^"]+)"/g)) if (!existe(m[1])) errores.push(`index.html pide ${m[1]}, que no está en el repositorio`);

/* 3. Archivos que lee la app */
const man = json('manifest.json');
if (man) for (const i of man.icons || []) if (i.src && !existe(i.src.replace(/^\.\//, ''))) errores.push(`manifest.json nombra ${i.src}, que no está`);
const not = json('noticias.json');
if (not && !Array.isArray(not.items || not.noticias || not)) avisos.push('noticias.json no tiene la lista de noticias donde se espera');

/* 4. Nada privado en un repositorio público */
const PERMITIDOS_JSON = new Set(['version.json', 'noticias.json', 'manifest.json', 'package.json', 'package-lock.json']);
function recorrer(dir){
  for (const f of fs.readdirSync(path.join(RAIZ, dir))){
    if (f === '.git' || f === 'node_modules') continue;
    const rel = path.join(dir, f), st = fs.statSync(path.join(RAIZ, rel));
    if (st.isDirectory()) { recorrer(rel); continue; }
    const ext = path.extname(f).toLowerCase();
    if (['.xlsx', '.xls', '.docx', '.doc', '.csv', '.pptx', '.pdf', '.jpg', '.jpeg', '.heic', '.bak', '.lapacho', '.zip'].includes(ext))
      errores.push(`${rel}: este tipo de archivo puede tener datos de estudiantes o docentes y el repositorio es público`);
    if (ext === '.json' && !PERMITIDOS_JSON.has(f)) errores.push(`${rel}: un .json que no es de la app puede ser una copia de seguridad`);
    if (/respaldo|copia-de-seguridad|backup/i.test(f)) errores.push(`${rel}: parece una copia de seguridad`);
    if (rel !== path.join('herramientas', 'pruebas', 'verificar_publicacion.js') && st.size < 2e6 && ['.js', '.json', '.html', '.md', '.txt', '.yml'].includes(ext)){
      const t = fs.readFileSync(path.join(RAIZ, rel), 'utf8');
      if (/client_secret|-----BEGIN [A-Z ]*PRIVATE KEY|AIza[0-9A-Za-z_-]{35}|ghp_[0-9A-Za-z]{30,}|sk-ant-[0-9A-Za-z_-]{20,}/.test(t)) errores.push(`${rel}: parece tener una clave o credencial`);
    }
  }
}
recorrer('.');

avisos.forEach(a => console.log('Aviso:', a));
if (errores.length){ console.log(`\nLo publicado tiene ${errores.length} problema(s):`); errores.forEach(e => console.log(' -', e)); process.exit(1); }
console.log(`Lo publicado está completo: versión ${ver && ver.version}, programa ${src}.`);
