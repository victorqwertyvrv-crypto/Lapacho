/* Lapacho: funciona sin conexión.
   Estrategias por tipo de recurso:
   - Página: primero la red (con 4 segundos de espera). Desde la versión 205, una página nueva se usa y se guarda
     recién cuando ya bajaron su programa, sus datos y su diseño: si la conexión se corta antes, abre la copia
     anterior completa y la nueva queda para la próxima vez.
   - Configuración y manifiesto: primero la red, y sin conexión la copia guardada.
   - Íconos, lectura de fotos (ocr/) y librerías (lib/: PDF desde la versión 131; fórmulas, QR, gráficos, búsqueda,
     ordenar, mapas mentales, calculadora, funciones, simulaciones, recorte de fotos, festejo, juntar PDFs y tabla
     periódica desde la 153), que no cambian entre versiones: primero la copia guardada (cache first).
     Las de lib/ llevan la versión de la librería en el nombre.
   - El programa (app-<código>.js), los datos fijos (datos-<código>.js) y el diseño (estilo-<código>.css), desde la
     versión 148: cada uno lleva en el nombre el código de su contenido, así que se guarda una vez y se usa siempre
     desde la copia (cache first). Los anteriores se borran después de guardar la página que usa los nuevos. Si una versión no
     cambia los datos fijos, el celular no los vuelve a bajar. Servido desde la copia, Chrome guarda además el
     programa ya compilado y Lapacho abre más rápido.
   - Los complementos van desde la versión 308 en un solo archivo, complementos/todos-<código>.js, con la misma regla que el
     programa: una página nueva se guarda cuando también bajaron los suyos. Desde la 309, igual con las tablas que llegan después
     de «Hoy» (complementos/textos-<código>.js).
   - El resto de los archivos propios: la copia guardada al instante y se actualiza en segundo plano
     (stale-while-revalidate).
   - version.json (la versión publicada), noticias.json (las noticias para docentes) y normativa.json (fechas,
     fuentes y capacitaciones que se actualizan sin publicar otra versión) no se guardan: van siempre a la red.
     Sin conexión, la app usa la última copia que guardó ella misma.
   Los datos del docente no pasan por acá: se guardan en el navegador (IndexedDB y localStorage).
   Cambiá VERSION solo si cambia la lista de archivos o la carpeta ocr/: al cambiarla se borra la copia guardada
   y los celulares vuelven a descargar la lectura de fotos (unos 10 MB). */
const VERSION = "lapacho-2026-12-28b";
const ARCHIVOS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./lapacho-config.js",
  "./lib/jspdf-4.2.1.umd.min.js", "./lib/pdf-4.10.38.min.js", "./lib/pdf.worker-4.10.38.min.js"];
/* Librerías que los complementos cargan solo cuando se usan (fórmulas, lector de QR, gráficos, búsqueda,
   ordenar arrastrando y mapas mentales): se guardan al instalar, para que anden sin conexión aunque no se hayan
   usado antes. Si falta espacio, la app sigue y se guardan la primera vez que se usan. */
const LIBRERIAS = ["./lib/katex-0.19.1/katex.min.js", "./lib/katex-0.19.1/katex.min.css", "./lib/katex-0.19.1/fonts/KaTeX_AMS-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Caligraphic-Bold.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Caligraphic-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Fraktur-Bold.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Fraktur-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Main-Bold.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Main-BoldItalic.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Main-Italic.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Main-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Math-BoldItalic.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Math-Italic.woff2", "./lib/katex-0.19.1/fonts/KaTeX_SansSerif-Bold.woff2", "./lib/katex-0.19.1/fonts/KaTeX_SansSerif-Italic.woff2", "./lib/katex-0.19.1/fonts/KaTeX_SansSerif-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Script-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Size1-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Size2-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Size3-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Size4-Regular.woff2", "./lib/katex-0.19.1/fonts/KaTeX_Typewriter-Regular.woff2", "./lib/jsqr-1.4.0.min.js", "./lib/uplot-1.6.32.min.js", "./lib/uplot-1.6.32.min.css", "./lib/fuse-7.5.0.min.js", "./lib/sortable-1.15.7.min.js", "./lib/d3-7.9.2.min.js", "./lib/markmap-view-0.18.13.min.js", "./lib/mathjs-15.3.0.min.js", "./lib/function-plot-1.26.1.min.js", "./lib/matter-0.20.0.min.js", "./lib/cropper-1.7.0.min.js", "./lib/cropper-1.7.0.min.css", "./lib/confetti-1.9.4.min.js", "./lib/pdf-lib-1.17.1.min.js", "./lib/griego-dejavu-2.37b.js", "./lib/tabla-periodica-2026-12.json", "./lib/mermaid-13.0.0.min.js", "./lib/frappe-gantt-1.4.2.umd.js", "./lib/frappe-gantt-1.4.2.css", "./lib/jsmind-0.9.1.js", "./lib/jsmind-0.9.1.draggable-node.js", "./lib/jsmind-0.9.1.css", "./lib/vis-timeline-8.6.5.min.js", "./lib/vis-timeline-8.6.5.min.css"];
const OCR = ["./ocr/tesseract.min.js", "./ocr/worker.min.js", "./ocr/core/tesseract-core-simd-lstm.wasm.js", "./ocr/core/tesseract-core-lstm.wasm.js", "./ocr/lang/spa.traineddata.gz"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(async c => {
    /* la página, con el programa, los datos, el diseño y los complementos que nombra */
    await guardarPagina(await fetch("./index.html", {cache:"reload"}), true);
    await c.addAll(ARCHIVOS.filter(u => !/^\.\/(index\.html)?$/.test(u)).map(u => new Request(u, {cache:"reload"})));
    /* la lectura de fotos se copia desde la versión anterior o se descarga si falta; si falla (poco espacio), la app sigue */
    const viejas = (await caches.keys()).filter(k => k !== VERSION);
    const faltan = [];
    for (const u of OCR){
      if (await c.match(u)) continue;
      let r = null; for (const k of viejas){ r = await (await caches.open(k)).match(u); if (r) break; }
      if (r) await c.put(u, r); else faltan.push(u);
    }
    if (faltan.length) await c.addAll(faltan).catch(err => console.warn("ocr", err));
    /* las librerías de los complementos: se copian de la versión anterior o se descargan; si falla, la app sigue */
    for (const u of LIBRERIAS){
      if (await c.match(u)) continue;
      let r = null; for (const k of viejas){ r = await (await caches.open(k)).match(u); if (r) break; }
      if (r) await c.put(u, r); else await c.add(u).catch(err => console.warn("lib", u, err));
    }
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* Archivos que la página nombra y hacen falta para abrirla sin conexión */
const PROPIOS = /<(?:script src|link rel="stylesheet" href)="((?:app|datos)-[0-9a-f]+\.js|estilo-[0-9a-f]+\.css|complementos\/[a-z0-9-]+\.js)"/g;
const deLaPagina = h => [...h.matchAll(PROPIOS)].map(m => m[1]);
/* app-, datos-, estilo-, complementos/todos- y complementos/textos- (las tablas, desde la 309) llevan el código de su contenido en el nombre */
const CON_CODIGO = /\/((?:app|datos)-[0-9a-f]+\.js|estilo-[0-9a-f]+\.css|complementos\/(?:todos|textos)-[0-9a-f]+\.js)$/;
const guardar = (r, res) => { if (res && res.ok){ const copia = res.clone(); caches.open(VERSION).then(c => c.put(r, copia)); } return res; };
/* Baja y guarda un archivo; si la página y el service worker lo piden a la vez, se baja una sola vez */
const absoluta = u => new URL("./" + u, self.registration.scope).href;
const bajando = new Map();
function traer(url, cache){
  if (!bajando.has(url)) bajando.set(url, fetch(url, {cache:cache || "reload"}).then(async r => {
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    await (await caches.open(VERSION)).put(url, r.clone());
    return r;
  }).finally(() => bajando.delete(url)));
  return bajando.get(url).then(r => r.clone());
}
/* Guarda la página solo si es la de Lapacho y ya están los archivos que necesita para abrir sin conexión */
async function guardarPagina(res, todo){
  if (!res || !res.ok || res.redirected || !/text\/html/.test(res.headers.get("content-type") || "")) throw new Error("no es la página");
  const nombres = deLaPagina(await res.clone().text()), claves = nombres.filter(u => CON_CODIGO.test("/" + u));
  if (!claves.length) throw new Error("no es la página de Lapacho");
  const c = await caches.open(VERSION), faltan = [];
  for (const u of nombres) if (!(await c.match(absoluta(u)))) faltan.push(u);
  /* con un programa nuevo también se renuevan los complementos, para que sean de la misma versión */
  const nueva = todo || faltan.some(u => claves.includes(u));
  await Promise.all(nombres.map(u => claves.includes(u) ? (faltan.includes(u) ? traer(absoluta(u)) : null)
    : nueva || faltan.includes(u) ? traer(absoluta(u), "no-cache").catch(err => console.warn("complemento", u, err)) : null));
  for (const k of ["./", "./index.html"]) await c.put(new URL(k, self.registration.scope).href, res.clone());
  for (const k of await c.keys()){ const p = new URL(k.url).pathname, m = CON_CODIGO.exec(p) || /\/(complementos\/[^/]+\.js)$/.exec(p) /* los sueltos de antes de la 308 */; if (m && !nombres.includes(m[1])) await c.delete(k); }
}
const copiaPagina = () => caches.open(VERSION).then(c => c.match(new URL("./index.html", self.registration.scope).href));
function pagina(e, u){
  const red = fetch(u.origin + u.pathname + u.search, {cache:"no-cache", credentials:"same-origin"});
  const lista = red.then(async res => { await guardarPagina(res.clone()); return res; });
  e.waitUntil(lista.catch(err => console.warn("página", err)));
  const espera = new Promise(res => setTimeout(res, 4000)).then(copiaPagina);
  return Promise.race([lista, espera.then(m => m || red)]).catch(() => copiaPagina().then(m => m || red));
}
/* «Actualizar» en el aviso de versión nueva: contesta cuando la nueva quedó lista, o que no se pudo */
self.addEventListener("message", e => {
  if (e.data !== "actualizar" || !e.ports[0]) return;
  e.waitUntil(fetch(new URL("./index.html", self.registration.scope).href, {cache:"reload"}).then(r => guardarPagina(r)).then(() => e.ports[0].postMessage(true), () => e.ports[0].postMessage(false)));
});
function redPrimero(e, r, u){
  const red = fetch(u.href, {cache:"no-cache", credentials:"same-origin"}).then(res => guardar(r, res));
  const espera = new Promise(res => setTimeout(res, 4000)).then(() => caches.match(r));
  return Promise.race([red, espera.then(m => m || red)]).catch(() => caches.match(r));
}
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  /* version.json, noticias.json y normativa.json van siempre a la red: así la app se entera de lo nuevo */
  if (/\/(version|noticias|normativa)\.json$/.test(u.pathname)) return;
  if (/(\/|\/index\.html)$/.test(u.pathname)){ e.respondWith(pagina(e, u)); return; }
  if (r.mode === "navigate" || /(\.html?|lapacho-config\.js|manifest\.json|sw\.js)$/.test(u.pathname)){ e.respondWith(redPrimero(e, r, u)); return; }
  if (CON_CODIGO.test(u.pathname)){
    e.respondWith(caches.match(r).then(m => m || traer(r.url).catch(() => fetch(r))));
    return;
  }
  if (/\/ocr\/|\/lib\/|\/icon-[^/]+\.png$/.test(u.pathname)){ e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => guardar(r, res)))); return; }
  e.respondWith(caches.match(r).then(m => { const red = fetch(r).then(res => guardar(r, res)).catch(() => m); return m || red; }));
});
