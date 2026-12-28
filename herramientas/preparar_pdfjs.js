/* Prepara pdf.js (el lector de PDF) para Lapacho, a partir del paquete publicado en npm.
   Uso:  node herramientas/preparar_pdfjs.js [carpeta]     (sin carpeta, escribe en lib/)
   Desde la versión 4, pdf.js se publica solo como módulos (.mjs), que no se pueden cargar como texto dentro de la copia sin
   conexión ni abrir en segundo plano en teléfonos viejos. Acá se pasan a dos scripts comunes con esbuild:
   - pdf-<versión>.min.js deja la librería en window.pdfjsLib;
   - pdf.worker-<versión>.min.js es la parte que trabaja en segundo plano y, si eso no se puede, en la misma página.
   Se usa la edición «legacy», para navegadores anteriores. La 4.10 es la última que lleva adentro el lector de imágenes
   JPEG 2000 de los PDF escaneados; desde la 5 necesita archivos .wasm aparte.
   Al cambiar la versión: también las marcas de fuente/pagina.html, PDFJS_VER en fuente/programa/220-…, ARCHIVOS y VERSION
   en sw.js y lib/LICENCIAS.txt. */
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const VER = '4.10.38', ESBUILD = '0.28.2', OBJETIVO = ['es2020', 'chrome80', 'firefox78'];
const NOMBRES = {lib: `pdf-${VER}.min.js`, worker: `pdf.worker-${VER}.min.js`};

function cambiar(s, de, a){ if (s.split(de).length !== 2) throw new Error('pdf.js cambió por dentro; revisar en preparar_pdfjs.js: ' + de.slice(0, 60)); return s.replace(de, () => a); }
function preparar(destino){
  const dir = path.join(os.tmpdir(), `lapacho-pdfjs-${VER}-${ESBUILD}`);
  if (!fs.existsSync(path.join(dir, 'listo'))){
    fs.mkdirSync(dir, {recursive: true});
    execFileSync('npm', ['install', '--prefix', dir, '--no-save', '--omit=optional', '--ignore-scripts', '--silent', '--no-package-lock', `pdfjs-dist@${VER}`], {stdio: 'pipe'});
    execFileSync('npm', ['install', '--prefix', path.join(dir, 'esbuild'), '--no-save', '--silent', '--no-package-lock', `esbuild@${ESBUILD}`], {stdio: 'pipe'});
    fs.writeFileSync(path.join(dir, 'listo'), '');
  }
  const esbuild = require(path.join(dir, 'esbuild/node_modules/esbuild')), origen = path.join(dir, 'node_modules/pdfjs-dist/legacy/build');
  const pasar = (codigo, op) => esbuild.transformSync(codigo, Object.assign({loader: 'js', format: 'iife', target: OBJETIVO, minify: true, legalComments: 'inline', charset: 'utf8'}, op)).code;
  const aviso = que => `/* pdf.js ${VER} (Copyright 2024 Mozilla Foundation, licencia Apache 2.0), edición «legacy». Modificado para Lapacho: ${que}; ver herramientas/preparar_pdfjs.js */\n`;
  /* sin segundo plano, el worker se carga como script común y queda en globalThis.pdfjsWorker, no como módulo */
  let lib = cambiar(fs.readFileSync(path.join(origen, 'pdf.min.mjs'), 'utf8'), 'return(await import(this.workerSrc)).WorkerMessageHandler', 'await cargarScript(this.workerSrc);return globalThis.pdfjsWorker.WorkerMessageHandler');
  /* solo se usa en Node, y en un script común no existe */
  lib = lib.split('import.meta.url').join('""');
  const worker = fs.readFileSync(path.join(origen, 'pdf.worker.min.mjs'), 'utf8');
  fs.mkdirSync(destino, {recursive: true});
  fs.writeFileSync(path.join(destino, NOMBRES.lib), aviso('pasado de módulo a script común') + pasar(lib, {globalName: 'pdfjsLib'}));
  fs.writeFileSync(path.join(destino, NOMBRES.worker), aviso('pasado de módulo a script común') + pasar(worker));
  return NOMBRES;
}
module.exports = {preparar, NOMBRES, VER};
if (require.main === module){ const d = path.resolve(process.argv[2] || path.join(__dirname, '..', 'lib')); console.log(Object.values(preparar(d)).map(f => `${f}: ${Math.round(fs.statSync(path.join(d, f)).size / 1024)} KB`).join('\n')); }
