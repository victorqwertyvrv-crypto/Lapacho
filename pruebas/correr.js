// Corre las pruebas de Lapacho. Ver LEEME.md.
//   node correr.js              todas
//   node correr.js notas 246    las que tengan eso en el nombre
//   PARTE=2/4 node correr.js    la segunda de cuatro partes (así se reparten en GitHub)
const fs = require('fs'), http = require('http'), os = require('os'), path = require('path');
const { spawn } = require('child_process');

const RAIZ = path.join(__dirname, '..'), PUERTO = 8803, A_LA_VEZ = 3, LIMITE = 170000;
const TIPOS = {html:'text/html; charset=utf-8', js:'text/javascript; charset=utf-8', css:'text/css; charset=utf-8', json:'application/json', png:'image/png', woff2:'font/woff2', wasm:'application/wasm'};

const servidor = http.createServer((q, r) => {
  const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]));
  const donde = f.endsWith(path.sep) ? f + 'index.html' : f;
  if (!donde.startsWith(RAIZ + path.sep)) { r.writeHead(403); r.end(); return; }
  fs.readFile(donde, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, {'Content-Type':TIPOS[path.extname(donde).slice(1)] || 'application/octet-stream'}); r.end(d);
  });
});

const pedidas = process.argv.slice(2);
const pruebas = fs.readdirSync(__dirname).filter(f => f.endsWith('.js') && f !== 'correr.js' && (!pedidas.length || pedidas.some(p => f.includes(p)))).sort();
/* Unas pocas prueban un solo ancho por vez: se corren una vez por cada uno */
const todos = pruebas.flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').includes('const w=+process.env.W') ? [390, 320, 760, 1280].map(w => ({f, w})) : [{f}]);
/* Se reparten salteadas, así cada parte lleva algunas de las largas */
const [parte, partes] = (process.env.PARTE || '1/1').split('/').map(Number);
if (!(Number.isInteger(parte) && Number.isInteger(partes) && parte >= 1 && parte <= partes)) { console.error('PARTE se escribe así: 2/4'); process.exit(1); }
const trabajos = todos.filter((t, i) => i % partes === parte - 1);
if (process.env.SALIDA) fs.mkdirSync(process.env.SALIDA, {recursive:true});
const salida = process.env.SALIDA || fs.mkdtempSync(path.join(os.tmpdir(), 'lapacho-pruebas-'));

function correr({f, w}) {
  return new Promise(listo => {
    const nombre = f.slice(0, -3) + (w ? '-' + w : ''), dir = path.join(salida, nombre), desde = Date.now(); let texto = '';
    fs.mkdirSync(dir);
    /* La hora del navegador va fija en UTC, así el resultado es el mismo en cualquier computadora */
    const h = spawn(process.execPath, ['-r', path.join(__dirname, 'comun', 'espera.js'), path.join(__dirname, f)], {cwd:dir, env:{...process.env, TZ:'UTC', ...(w && {W:String(w)})}});
    const reloj = setTimeout(() => { texto += '\nMAL tardó demasiado'; h.kill('SIGKILL'); }, LIMITE);
    h.stdout.on('data', d => { texto += d; }); h.stderr.on('data', d => { texto += d; });
    h.on('close', cod => {
      clearTimeout(reloj); fs.writeFileSync(path.join(dir, 'salida.txt'), texto);
      const bien = cod === 0 && /TODO BIEN|Todas las pruebas pasaron/.test(texto) && !/^\s*(MAL|✗)/m.test(texto);
      console.log(`${bien ? 'bien ' : 'FALLA'}  ${nombre}  (${Math.round((Date.now() - desde) / 1000)} s)`);
      /* si no hay un renglón marcado, van los últimos: una falla nunca queda sin motivo */
      const lin = texto.split('\n').filter(l => l.trim()), malas = lin.filter(l => /MAL|✗|Error/.test(l));
      if (!bien) console.log((malas.length ? malas.slice(0, 8) : lin.slice(-8)).map(l => '         ' + l.slice(0, 240)).join('\n'));
      listo(bien);
    });
  });
}

servidor.on('error', e => { console.error(e.code === 'EADDRINUSE' ? `El puerto ${PUERTO} está ocupado: cerrá lo que lo esté usando y probá de nuevo.` : e.message); process.exit(1); });
servidor.listen(PUERTO, 'localhost', async () => {
  if (!pruebas.length) { console.error('Ninguna prueba tiene eso en el nombre.'); process.exit(1); }
  const cola = [...trabajos]; let mal = 0;
  await Promise.all(Array.from({length:A_LA_VEZ}, async () => { while (cola.length) if (!await correr(cola.shift())) mal++; }));
  console.log(`\n${trabajos.length - mal} de ${trabajos.length} bien. Salidas y capturas: ${salida}`);
  process.exit(mal ? 1 : 0);
});
