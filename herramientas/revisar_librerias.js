/* Pregunta al registro de npm si alguna de las librerías que Lapacho lleva en lib/ y ocr/ tiene avisos de seguridad
   (los mismos que muestra «npm audit»). Manda solo el nombre y la versión de cada una. Corre una vez por mes en GitHub
   (.github/workflows/librerias.yml) y falla si hay alguno, para que llegue el correo.
   Uso:  node herramientas/revisar_librerias.js
   No ve lo que una librería trae adentro (Mermaid y vis-timeline incluyen otras): eso se revisa al cambiarles la versión. */
const fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..'), URL_NPM = 'https://registry.npmjs.org/-/npm/v1/security/advisories/bulk';
/* Comienzo del nombre del archivo → nombre en npm. Una librería nueva en lib/ tiene que estar acá, si no la revisión falla */
const NOMBRES = {confetti: 'canvas-confetti', cropper: 'cropperjs', d3: 'd3', driver: 'driver.js', 'frappe-gantt': 'frappe-gantt', 'function-plot': 'function-plot',
  fuse: 'fuse.js', jsmind: 'jsmind', jspdf: 'jspdf', jsqr: 'jsqr', katex: 'katex', 'markmap-view': 'markmap-view', mathjs: 'mathjs', matter: 'matter-js',
  mermaid: 'mermaid', 'noble-ciphers': '@noble/ciphers', pdf: 'pdfjs-dist', 'pdf.worker': 'pdfjs-dist', 'pdf-lib': 'pdf-lib', sortable: 'sortablejs', uplot: 'uplot', 'vis-timeline': 'vis-timeline'};
const SIN_CODIGO = /^(LICENCIAS\.txt|tabla-periodica-.*|griego-dejavu-.*)$/; /* textos, datos y letras */

function versiones(){
  const V = {}, sumar = (n, v) => { V[n] = [...new Set([...(V[n] || []), v])]; };
  for (const f of fs.readdirSync(path.join(RAIZ, 'lib'))){
    if (SIN_CODIGO.test(f)) continue;
    const m = f.match(/^(.+?)-(\d+\.\d+\.\d+)(?:\.|$)/);
    if (!m || !NOMBRES[m[1]]) throw new Error(`lib/${f}: no sé qué librería es. Sumala a NOMBRES`);
    sumar(NOMBRES[m[1]], m[2]);
  }
  /* la lectura de fotos no lleva la versión en el nombre: es la misma que la de respaldo */
  const t = fs.readFileSync(path.join(RAIZ, 'fuente/programa/150-herramientas-extra.js'), 'utf8');
  for (const n of ['tesseract.js', 'tesseract.js-core']){
    const m = t.match(new RegExp(`/npm/${n.replace('.', '\\.')}@(\\d+\\.\\d+\\.\\d+)`));
    if (!m) throw new Error('No encontré la versión de ' + n);
    sumar(n, m[1]);
  }
  return V;
}
async function revisar(){
  const V = versiones(), r = await fetch(URL_NPM, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(V)});
  if (!r.ok) throw new Error('El registro de npm contestó ' + r.status);
  const J = await r.json(), avisos = Object.entries(J).flatMap(([n, L]) => L.map(a => `${n} ${V[n].join(', ')}: ${a.title} (${a.severity}; versiones ${a.vulnerable_versions}) ${a.url}`));
  return {V, avisos};
}
module.exports = {versiones};
if (require.main === module) revisar().then(({V, avisos}) => {
  console.log(`${Object.keys(V).length} librerías revisadas: ${Object.entries(V).map(([n, v]) => n + ' ' + v.join(' y ')).join(', ')}.`);
  if (avisos.length){ avisos.forEach(a => console.error('AVISO', a)); process.exit(1); }
  console.log('TODO BIEN: ninguna tiene avisos de seguridad.');
}).catch(e => { console.error('No se pudo revisar:', e.message); process.exit(2); });
