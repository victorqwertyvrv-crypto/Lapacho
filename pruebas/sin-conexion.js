const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');
const MT={js:'text/javascript',css:'text/css',html:'text/html',json:'application/json',png:'image/png',woff2:'font/woff2'};
function serv(){const s={nueva:false,corte:null,cuenta:{},caido:false};const idx=fs.readFileSync(R+'/index.html','utf8');const app=idx.match(/app-[0-9a-f]+\.js/)[0];
 s.h=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'')||'index.html';s.cuenta[u]=(s.cuenta[u]||0)+1;if(s.caido||(s.corte&&s.corte.test(u))){r.destroy();return}
  let f=u;if(u==='app-aaaaaaaaaa.js')f=app;let c;try{c=fs.readFileSync(path.join(R,f))}catch(e){r.writeHead(404);r.end();return}
  if(u==='index.html'&&s.nueva)c=Buffer.from(idx.replaceAll(app,'app-aaaaaaaaaa.js'));
  r.writeHead(200,{'Content-Type':MT[f.split('.').pop()]||'application/octet-stream','Cache-Control':'max-age=0'});r.end(c)});
 return new Promise(ok=>s.h.listen(0,()=>{s.url='http://localhost:'+s.h.address().port+'/';ok(s)}))}
(async()=>{const b=await chromium.launch(),out=[];
const caso=async(n,f)=>{const s=await serv(),x=await b.newContext({viewport:{width:390,height:850}}),p=await x.newPage();try{await p.goto(s.url);await p.evaluate(()=>navigator.serviceWorker.ready);for(let i=0;i<60;i++){if(await p.evaluate(()=>!!navigator.serviceWorker.controller))break;await p.waitForTimeout(500)}await p.reload();await p.waitForTimeout(1500);out.push(n+': '+JSON.stringify(await f(s,x,p)))}catch(e){out.push(n+': ERROR '+e.message.split('\n')[0])}await x.close();s.h.close();s.h.closeAllConnections()};
const anda=async p=>{try{await p.goto(p.url().split('#')[0],{timeout:15000});await p.waitForTimeout(1200);return await p.evaluate(()=>{try{return 'abre, '+document.querySelector('script[src^="app-"]').src.split('/').pop().slice(0,14)+(LAPACHO_VERSION?'':'')}catch(e){return 'NO abre: '+e.message}})}catch(e){return 'NO abre: '+e.message.split('\n')[0]}};
await Promise.all([
caso('1 sin conexión',async(s,x,p)=>{s.caido=true;return anda(p)}),
caso('2 tocar «Actualizar» y quedarse sin señal',async(s,x,p)=>{s.nueva=true;s.caido=true;await p.evaluate(()=>{lpActualizarYa()}).catch(()=>{});await p.waitForTimeout(3000);return anda(p)}),
caso('3 versión nueva a medio bajar y después sin señal',async(s,x,p)=>{s.nueva=true;s.corte=/^app-a/;const a=await anda(p);s.caido=true;return [a,await anda(p)]}),
caso('4 versión nueva completa',async(s,x,p)=>{s.nueva=true;s.cuenta={};const a=await anda(p);await p.waitForTimeout(1500);const n=s.cuenta['app-aaaaaaaaaa.js'];const g=await p.evaluate(async()=>{const r=[];for(const k of await caches.keys())for(const q of await (await caches.open(k)).keys())if(/\/app-/.test(q.url))r.push(q.url.split('/').pop());return r});s.caido=true;return {a,veces:n,guardados:g,sinSenal:await anda(p)}}),
caso('5 «Actualizar» con señal',async(s,x,p)=>{s.nueva=true;await p.evaluate(()=>{lpActualizarYa()}).catch(()=>{});await p.waitForTimeout(4000);const a=await p.evaluate(()=>document.querySelector('script[src^="app-"]').src.split('/').pop());s.caido=true;return [a,await anda(p)]}),
caso('6 un diseño nuevo a medio bajar',async(s,x,p)=>{s.nueva=true;s.corte=/^complementos\/fisica/;const a=await anda(p);s.caido=true;return [a,await anda(p)]})
]);const app=fs.readFileSync(R+'/index.html','utf8').match(/app-[0-9a-f]+/)[0],V='"abre, '+app+'"',N='"abre, app-aaaaaaaaaa"';
const espera=[V,V,`[${V},${V}]`,`{"a":${N},"veces":1,"guardados":["app-aaaaaaaaaa.js"],"sinSenal":${N}}`,`["app-aaaaaaaaaa.js",${N}]`,`[${N},${N}]`];
let mal=0;out.sort().forEach((x,i)=>{const b=x.endsWith(': '+espera[i]);if(!b)mal++;console.log(b?'bien ':'MAL  ',x)});if(out.length!==6)mal++;console.log(mal?'FALLAS '+mal:'TODO BIEN');await b.close()})();
