/* La primera apertura: qué se ve y qué se puede tocar mientras bajan los complementos, que llegan en un archivo aparte.
   Se retiene ese archivo (o el diseño) para mirar cada momento. Solo datos inventados. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8'),R=path.join(__dirname,'..');let mal=0;
const w=+process.env.W,cs={390:'light',320:'dark',1280:'dark'}[w]||'light',ok=(c,m)=>{if(!c){mal++;console.log('MAL',w,m)}},U='http://localhost:8803/index.html',TODOS=/complementos\/todos-/;
(async()=>{const b=await chromium.launch();
const ctx=(o={})=>b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs,...o});
const pag=async x=>{const p=await x.newPage();p.setDefaultTimeout(15000);p.err=[];p.on('pageerror',e=>p.err.push(e.message));return p};
/* retiene un archivo: soltar() lo deja pasar */
const retener=async(p,rx)=>{let s;const esp=new Promise(r=>{s=r});await p.route(rx,async r=>{await esp;await r.continue().catch(()=>{})});return s};
const abrir=p=>p.goto(U,{waitUntil:'commit'}).then(()=>p.waitForFunction(()=>{try{return typeof CPL!=='undefined'&&!document.getElementById('splash')&&LDB.ok}catch(e){return false}}));
const listo=p=>p.waitForFunction(()=>{try{return !CPL.falta&&document.readyState==='complete'}catch(e){return false}});
const foto=async(p,q)=>{if(process.env.V)await p.screenshot({path:`v308_${w}_${q}.png`})};
try{
/* ---------- con los complementos en camino ---------- */
if(w!==760){const x=await ctx(),p=await pag(x);await p.goto(U);await listo(p);
 await p.evaluate(()=>{const c=cursoNuevo({curso:'2.º A',materia:'fisica',anio:'8',ciclo:String(new Date().getFullYear()),escuela:'Escuela Inventada',regimen:'trim',alumnos:['Zzyzx, Quimey','Ñandubay, Ona']});c.ponderar=true;c.evals.push({id:'e1',t:'Prueba',f:hoyIso(),p:0,w:3},{id:'e2',t:'Trabajo',f:hoyIso(),p:0,w:1});c.notas[c.alumnos[0].id]={e1:'10',e2:'6'};cdatos().cursos.push(c);cdatos().sel=c.id;cguardar()});
 const peso=await p.evaluate(()=>{const c=cdatos().cursos[0];return promPeriodo(c,c.alumnos[0].id,0)});ok(peso===9,'promedio con pesos '+peso);
 const soltar=await retener(p,TODOS);await abrir(p);
 if(w<760)await p.click('#tabbar [data-sec=hoy]');
 ok(await p.evaluate(()=>CPL.falta&&document.documentElement.hasAttribute('data-espera')&&!window.lpCuadros&&document.getElementById('tudia').offsetHeight>60),'«Hoy» se ve antes de los complementos');
 /* lo que no depende de ellos anda */
 if(w<760){await p.click('#tabbar [data-sec=plan]');ok(await p.evaluate(()=>document.getElementById('app').dataset.sec)==='plan','pasar a Planificar');await p.click('#tabbar [data-sec=hoy]')}
 /* no se guarda nada a medias */
 const g=await p.evaluate(async()=>{let n=0;const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k){if(/^planificador-(?!.*pref)/.test(k))n++;return o.apply(this,arguments)};document.getElementById('tema').value='Leyes de Newton';scheduleSave();await new Promise(r=>setTimeout(r,1300));Storage.prototype.setItem=o;return n});ok(g===0,'no se guarda a medias '+g);
 /* un toque que los necesita espera y se hace solo */
 const B=w<760?'#tabbar [data-go=curso]':'#sidenav button:has-text("Mi curso")';await p.locator(B).first().click();
 ok(await p.evaluate(()=>!document.querySelector('dialog[open]')&&!!document.querySelector('[aria-busy=true]')&&/se abre solo/.test(document.getElementById('toast').textContent)&&!document.getElementById('toast').hidden),'el toque espera y avisa');
 await p.evaluate(axe);const z=await p.evaluate(()=>axe.run('#toast',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}));z.violations.forEach(v=>ok(0,'accesibilidad '+v.id));ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'ancho');await foto(p,'espera');
 if(w===390){await p.waitForTimeout(3600);ok(await p.locator('#toast').isVisible(),'el aviso queda mientras espera')}
 if(w===320)await p.evaluate(()=>renderTuDia());
 soltar();await p.waitForSelector('#micurso[open]');ok(await p.evaluate(()=>!CPL.falta&&!document.querySelector('[aria-busy=true]')&&!document.documentElement.hasAttribute('data-espera')&&!/terminando de cargar/.test(document.getElementById('toast').hidden?'':document.getElementById('toast').textContent)),'se abre solo y se limpia');await foto(p,'abierto');
 ok(await p.evaluate(()=>{const c=cdatos().cursos[0];return promPeriodo(c,c.alumnos[0].id,0)})===9,'el promedio sigue con pesos');ok(!p.err.length,'errores '+p.err);await x.close()}
if(w===390){
 /* el botón se redibujó mientras esperaba: se encuentra igual */
 {const x=await ctx(),p=await pag(x),s=await retener(p,TODOS);await abrir(p);await p.evaluate(()=>{const d=document.createElement('div');d.id='pr';d.style='position:fixed;top:0;left:0;z-index:99';d.innerHTML='<button data-prueba="a&quot;b">x</button>';d.addEventListener('click',()=>{window.PR=(window.PR||0)+1});document.body.append(d)});await p.click('#pr button');ok(!await p.evaluate(()=>window.PR),'retenido');await p.evaluate(()=>{document.getElementById('pr').innerHTML=document.getElementById('pr').innerHTML});s();await p.waitForFunction(()=>window.PR===1);await p.waitForTimeout(200);ok(await p.evaluate(()=>window.PR)===1,'una sola vez');await p.click('#pr button');ok(await p.evaluate(()=>window.PR)===2,'después, al instante');await x.close()}
 /* se corta la señal una vez: se pide de nuevo */
 {const x=await ctx(),p=await pag(x);let n=0;await p.route(TODOS,r=>n++?r.continue():r.abort());await p.goto(U);await listo(p);ok(n===2&&await p.evaluate(()=>!CPL.mal&&window.lpCuadros!==undefined),'se vuelve a pedir '+n);await x.close()}
}
if(w===320){/* no llega nunca: avisa y se puede usar lo demás */
 const x=await ctx(),p=await pag(x);let n=0;await p.route(TODOS,r=>{n++;r.abort()});await p.goto(U);await p.click('#tabbar [data-go=curso]');await p.waitForSelector('#micurso[open]');ok(n===3&&await p.evaluate(()=>CPL.mal&&/faltan herramientas/.test(document.getElementById('toast').textContent)),'avisa y sigue '+n);await p.waitForTimeout(500);ok(await p.evaluate(()=>{const t=document.getElementById('toast').getBoundingClientRect(),b=document.querySelector('#toast button').getBoundingClientRect();return b.right<=t.right&&b.left>=t.left&&t.right<=innerWidth}),'«Recargar» entra');await foto(p,'sin-complementos');
 /* uno falla: los demás andan y el error no se esconde */
 const q=await pag(x);await q.route(TODOS,async r=>{const d=await r.fetch(),t=await d.text();await r.fulfill({response:d,body:t.replace('cplCola();try{','cplCola();try{throw new Error("falla de prueba");')})});await q.goto(U);await listo(q);await q.waitForTimeout(100);ok(q.err.length===1&&/falla de prueba/.test(q.err[0])&&await q.evaluate(()=>!!window.lpCuadros&&!!window.lpSimulaciones),'uno falla y los demás siguen '+q.err);await x.close()}
if(w===1280){/* la pantalla de espera se ve sin esperar el diseño; con un enlace de práctica, se queda hasta poder abrirla */
 const x=await ctx(),p=await pag(x);await p.addInitScript(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false}));const s=await retener(p,/estilo-[0-9a-f]+\.css/);await p.goto(U,{waitUntil:'commit'});
 await p.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length>0);ok(await p.evaluate(()=>{const e=document.getElementById('splash'),c=getComputedStyle(e),r=e.getBoundingClientRect();return c.position==='fixed'&&c.backgroundColor==='rgb(31, 107, 82)'&&r.width>=innerWidth-20&&r.height>=innerHeight-1}),'la espera tiene su diseño antes que el resto');await foto(p,'espera-inicial');s();await listo(p);await p.waitForSelector('#splash',{state:'detached'});
 const r=await pag(x);await r.addInitScript(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});sessionStorage.removeItem('lapacho-splash')});const s2=await retener(r,TODOS);await r.goto(U+'#/palabras/P1.x',{waitUntil:'commit'});await r.waitForFunction(()=>{try{return LDB.ok&&CPL.falta}catch(e){return false}});await r.waitForTimeout(1200);ok(await r.locator('#splash').isVisible(),'enlace de práctica: sigue la espera');s2();await r.waitForSelector('#splash',{state:'detached'});ok(!p.err.length&&!r.err.length,'errores '+p.err+r.err);await x.close();
 /* la copia sin conexión no lleva la etiqueta del diseño ni espera nada */
 const y=await ctx({acceptDownloads:true}),d=await pag(y);await d.goto(U);await listo(d);const [f]=await Promise.all([d.waitForEvent('download'),d.evaluate(()=>{descargarSinConexion()})]);const t=fs.readFileSync(await f.path(),'utf8');ok(!/<link rel="stylesheet" href="estilo/.test(t)&&!/<html[^>]*data-espera/.test(t)&&t.includes('lp-completo')&&!t.includes('id="lp-ini"'),'copia sin conexión');await y.close()}
if(w===760){/* lo que se guarda para usar sin conexión */
 const C=fs.readFileSync(R+'/index.html','utf8'),T=C.match(/complementos\/todos-[0-9a-f]+\.js/)[0],MT={js:'text/javascript',css:'text/css',html:'text/html',json:'application/json',png:'image/png',woff2:'font/woff2'};const S={nueva:false,corte:null,caido:false,log:[]};
 const h=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html';S.log.push(u);if(S.caido||(S.corte&&S.corte.test(u))){r.destroy();return}let f=u.replace('todos-bbbbbbbbbb',T.match(/todos-[0-9a-f]+/)[0]),c;try{c=fs.readFileSync(path.join(R,f))}catch(e){r.writeHead(404);r.end();return}if(u==='index.html'&&S.nueva)c=Buffer.from(C.replaceAll(T,'complementos/todos-bbbbbbbbbb.js'));r.writeHead(200,{'Content-Type':MT[f.split('.').pop()]||'application/octet-stream','Cache-Control':'max-age=0'});r.end(c)});await new Promise(r=>h.listen(0,r));const V='http://localhost:'+h.address().port+'/';
 const x=await ctx({serviceWorkers:'allow'}),p=await pag(x);await p.goto(V);for(let i=0;i<100&&!S.log.includes('sw.js');i++)await p.waitForTimeout(50);ok(S.log.indexOf('sw.js')>S.log.indexOf(T)&&S.log.filter((u,i)=>u===T&&i<S.log.indexOf('sw.js')).length===1,'el guardado empieza cuando la página terminó');ok(!S.log.some(u=>/^complementos\//.test(u)&&!/(todos|textos)-/.test(u)),'los sueltos no se piden');
 await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{timeout:60000});
 const G=()=>p.evaluate(async()=>{const r=[];for(const k of await caches.keys())for(const q of await (await caches.open(k)).keys())if(/complementos\//.test(q.url))r.push(q.url.split('/').pop());return r.sort().join()}),cual=()=>p.evaluate(()=>document.querySelector('script[src^="complementos/todos-"]').getAttribute('src')+' '+(window.lpCuadros!==undefined));
 /* uno suelto de la versión anterior */
 await p.evaluate(async()=>{const c=await caches.open((await caches.keys())[0]);await c.put('complementos/fisica.js',new Response('1'))});
 S.caido=true;await p.goto(V);await p.waitForTimeout(600);ok(await cual()===T+' true','sin conexión abre completa '+await cual());S.caido=false;
 S.nueva=true;S.corte=/todos-b/;await p.goto(V);await p.waitForTimeout(600);ok(await cual()===T+' true','nueva a medio bajar: queda la anterior completa '+await cual());
 S.corte=null;await p.goto(V);await p.waitForTimeout(1500);ok(/todos-b/.test(await cual()),'la nueva');ok(await G()===C.match(/textos-[0-9a-f]+\.js/)[0]+',todos-bbbbbbbbbb.js','se borran los de antes '+await G());S.caido=true;await p.goto(V);await p.waitForTimeout(600);ok(await cual()==='complementos/todos-bbbbbbbbbb.js true','la nueva sin conexión');await x.close();h.close()}
}catch(e){mal++;console.log('MAL',w,e.stack.slice(0,500))}
console.log(mal?'FALLAS '+mal:'TODO BIEN');await b.close();process.exit()})();
