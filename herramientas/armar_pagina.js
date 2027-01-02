/* Junta la carpeta fuente/ en una sola página, la «página fuente» de la que sale todo lo demás.
   Uso:  node herramientas/armar_pagina.js <salida.html> [--conservar <página-anterior.html>]
   fuente/pagina.html lleva una marca donde va cada parte: el diseño (estilo.css), el programa (programa/*.js, en el orden
   de sus nombres, unidos en un solo script), lo que abre los datos cifrados (cifrado.js, que corre antes) y las librerías de PDF, que se toman de lib/.
   --conservar pasa a la página nueva el bloque «lapacho-personal» de la anterior: los enlaces a los archivos propios de
   quien usa su copia privada. Ese bloque nunca va al repositorio y construir_android.js no acepta una página que lo tenga. */
const fs = require('fs'), path = require('path');
const FUENTE = path.join(__dirname, '..', 'fuente'), RAIZ = path.join(__dirname, '..');
const RX_PERSONAL = /<script id="lapacho-personal">[\s\S]*?<\/script>\n?/;
const leer = f => fs.readFileSync(f, 'utf8');

function armar({personal = ''} = {}){
  const dir = path.join(FUENTE, 'programa'), partes = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
  const raro = partes.find(f => !/^\d{3}-[a-z0-9-]+\.js$/.test(f)); if (raro) throw new Error(`fuente/programa/${raro}: el nombre tiene que empezar con tres números, que dan el orden`);
  const poner = {'estilo.css': () => leer(path.join(FUENTE, 'estilo.css')), 'cifrado.js': () => leer(path.join(FUENTE, 'cifrado.js')), 'programa': () => partes.map(f => leer(path.join(dir, f))).join('')};
  let s = leer(path.join(FUENTE, 'pagina.html')).replace(/\/\*@@([^*]+)\*\/\n?/g, (_, k) => k.startsWith('lib/') ? leer(path.join(RAIZ, k)).replace(/<\/script/gi, '<\\/script') : poner[k]());
  if (personal){
    const carpeta = (personal.match(/"carpeta":"(https:\/\/drive\.google\.com\/drive\/folders\/[^"]+)"/) || [])[1];
    if (carpeta) s = s.replace('const BIB_DRIVE = "https://drive.google.com/drive/my-drive"', () => `const BIB_DRIVE = "${carpeta}"`);
    const k = s.lastIndexOf('</body>'); s = s.slice(0, k) + personal + s.slice(k);
  }
  return s;
}
module.exports = {armar, RX_PERSONAL};
if (require.main === module){
  const [salida, op, anterior] = process.argv.slice(2);
  if (!salida || (op && (op !== '--conservar' || !anterior))){ console.error('Uso: node herramientas/armar_pagina.js <salida.html> [--conservar <página-anterior.html>]'); process.exit(1); }
  const personal = anterior ? (leer(anterior).match(RX_PERSONAL) || [''])[0] : '';
  if (anterior && !personal) console.warn('Aviso: la página anterior no tiene bloque personal.');
  const s = armar({personal}); fs.writeFileSync(salida, s);
  console.log(`${salida}: ${Math.round(s.length / 1024)} KB${personal ? ', con los enlaces propios de la página anterior' : ''}`);
}
