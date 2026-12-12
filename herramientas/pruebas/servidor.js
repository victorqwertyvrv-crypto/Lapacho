/* Servidor mínimo para las pruebas: sirve la carpeta del repositorio en http://127.0.0.1:<puerto>.
   No usa paquetes externos. */
const http = require('http'), fs = require('fs'), path = require('path');
const TIPOS = {'.html':'text/html; charset=utf-8', '.js':'application/javascript', '.json':'application/json', '.png':'image/png',
  '.wasm':'application/wasm', '.gz':'application/gzip', '.css':'text/css', '.txt':'text/plain; charset=utf-8'};
function servir(raiz){
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(raiz, path.normalize(p));
    if (!f.startsWith(raiz) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); res.end('no'); return; }
    res.writeHead(200, {'content-type': TIPOS[path.extname(f)] || 'application/octet-stream'});
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok({srv, url:`http://127.0.0.1:${srv.address().port}/`})));
}
module.exports = {servir};
