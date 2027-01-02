/* Los textos y las tablas que llegan después de «Hoy» (versión 309): qué se ve mientras faltan, que lo escrito en ese rato quede
   igual que si hubieran estado, el orden en que llegan, la señal cortada y la copia sin conexión. Solo datos inventados. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');let mal=0;
const w=+process.env.W,cs={390:'light',320:'dark',1280:'dark'}[w]||'light',ok=(c,m)=>{if(!c){mal++;console.log('MAL',w,m)}},U='http://localhost:8803/index.html',TEXTOS=/complementos\/textos-/,TODOS=/complementos\/todos-/;
(async()=>{const b=await chromium.launch();
const ctx=(o={})=>b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs,...o});
const pag=async x=>{const p=await x.newPage();p.setDefaultTimeout(15000);p.err=[];p.on('pageerror',e=>p.err.push(e.message));return p};
const retener=async(p,rx)=>{let s;const esp=new Promise(r=>{s=r});await p.route(rx,async r=>{await esp;await r.continue().catch(()=>{})});return s};
const abrir=p=>p.goto(U,{waitUntil:'commit'}).then(()=>p.waitForFunction(()=>{try{return !document.getElementById('splash')&&LDB.ok}catch(e){return false}}));
const listo=p=>p.waitForFunction(()=>{try{return !CPL.falta&&document.readyState==='complete'}catch(e){return false}});
const ESC='Esc. N.º 64 Wolf Schcolnik'; /* está en el listado oficial: la ubicación sale de ahí */
try{
if(w===390||w===320){/* escribir mientras faltan da lo mismo que escribir después */
 const sal=[];for(const antes of [true,false]){const x=await ctx(),p=await pag(x);const s=antes?await retener(p,TEXTOS):null;await abrir(p);
  if(antes)ok(await p.evaluate(()=>CPL.falta&&!ESC_TUC.length&&!HIS145.length&&!FIG_TEMA.length&&!Object.keys(IX_ESCENAS).length&&NOVEDADES.length===1&&document.getElementById('app').offsetHeight>60),'«Hoy» se ve con las tablas vacías');else await listo(p);
  await p.evaluate(()=>{window.confirm=()=>true});await p.click('#tabbar [data-sec=plan]');
  const r=await p.evaluate(async esc=>{const pon=(id,v)=>{const e=document.getElementById(id);e.value=v;for(const t of['input','change'])e.dispatchEvent(new Event(t,{bubbles:true}))};const o=[];
   for(const [m,t] of [['quimica','Enlaces químicos'],['etica','Derechos humanos'],['educacion_fisica','Handball'],['historia','Revolución de Mayo']]){pon('materia',m);pon('tema',t)}
   pon('institucion',esc);pon('objetivos','Lo que escribí yo');await new Promise(r=>setTimeout(r,900));return o},ESC);
  if(antes){ok(await p.evaluate(()=>CPL.falta),'seguía esperando');s()}await listo(p);await p.waitForTimeout(700);
  sal.push(await p.evaluate(()=>({campos:[...document.querySelectorAll('.app input[id],.app select[id],.app textarea[id]')].map(e=>e.id+'='+(e.type==='checkbox'?e.checked:e.value)),hoja:document.querySelector('.paper').innerText,lugar:JSON.stringify(lugarDeEscuela(document.getElementById('institucion').value)),esc:escIdx().length})));
  ok(!p.err.length,'errores '+p.err);await x.close()}
 const [a,d]=sal;a.campos.forEach((c,i)=>{if(c!==d.campos[i])ok(0,'campo distinto: '+c.slice(0,160)+' | '+String(d.campos[i]).slice(0,160))});ok(a.hoja===d.hoja,'la hoja es la misma');ok(a.campos.includes('objetivos=Lo que escribí yo'),'lo escrito queda');ok(/-27\.46/.test(a.lugar)&&a.lugar===d.lugar,'la escuela se ubica '+a.lugar);ok(a.esc>500,'listado '+a.esc)}
if(w===390){/* una planificación guardada, abierta mientras faltan, no cambia ni pasa por editada */
 const x=await ctx(),p=await pag(x);await p.goto(U);await listo(p);
 const foto=()=>p.evaluate(()=>{const D=JSON.parse(localStorage.getItem('planificador-biblioteca-v1'))||[];return JSON.stringify(D.map(e=>e.data))});
 await p.evaluate(()=>{const pon=(id,v)=>{const e=document.getElementById(id);e.value=v;for(const t of['input','change'])e.dispatchEvent(new Event(t,{bubbles:true}))};pon('materia','historia');pon('tema','Revolución de Mayo');save()});await p.waitForTimeout(600);const g=await foto(),h=await p.evaluate(()=>document.querySelector('.paper').innerText);ok(/Revoluci/.test(g),'guardada');
 const s=await retener(p,TEXTOS);await abrir(p);await p.waitForTimeout(900);ok(await foto()===g,'mientras falta no se toca lo guardado');s();await listo(p);await p.waitForTimeout(1200);ok(await p.evaluate(()=>document.querySelector('.paper').innerText)===h,'la hoja queda igual');const g2=await foto();ok(g2.length===g.length,'lo guardado queda igual '+g.length+' '+g2.length);await x.close()}
if(w===320){/* la señal: una vez se corta y se pide de nuevo; si no llega nunca, avisa */
 const x=await ctx(),p=await pag(x);let n=0;await p.route(TEXTOS,r=>n++?r.continue():r.abort());await p.goto(U);await listo(p);ok(n===2&&await p.evaluate(()=>!CPL.mal&&!!window.lpCuadros&&ESC_TUC.length>500&&FIG_TEMA.length>100),'se vuelve a pedir '+n);ok(!p.err.length,'errores '+p.err);
 const q=await pag(x);let k=0;await q.route(TEXTOS,r=>{k++;r.abort()});await q.goto(U);await q.click('#tabbar [data-go=curso]');await q.waitForSelector('#micurso[open]');ok(k===3&&await q.evaluate(()=>CPL.mal&&/Con señal, recargá/.test(document.getElementById('toast').textContent)),'avisa y sigue '+k);ok(!q.err.length,'errores '+q.err);
 /* lo que completa las tablas falla: no queda esperando para siempre y el error se ve */
 const y=await pag(x);await y.route(TODOS,async r=>{const d=await r.fetch(),t=await d.text();await r.fulfill({response:d,body:t.replace('cplCola();','throw new Error("falla de prueba");')})});await y.goto(U);await listo(y);await y.waitForTimeout(100);ok(await y.evaluate(()=>CPL.mal)&&y.err.some(e=>/falla de prueba/.test(e)),'una falla no traba la app '+y.err);await x.close()}
if(w===760){/* en cualquier orden que lleguen */
 const x=await ctx(),p=await pag(x),s=await retener(p,TODOS);await abrir(p);await p.waitForFunction(()=>ESC_TUC.length>500);ok(await p.evaluate(()=>CPL.falta&&!TXT.listo&&!FIG136.some(f=>FIG_TEMA.includes(f))),'con las tablas solas sigue esperando');s();await listo(p);
 ok(await p.evaluate(()=>TXT.listo&&!TXT.cola.length&&FIG136.every(f=>FIG_TEMA.some(x=>x.id===f.id))&&Object.values(IX_ESCENAS).every(e=>typeof e.dib==='function')&&NOVEDADES.length>50),'todo en su lugar');
 const ids=await p.evaluate(()=>{const r=FIG_TEMA.map(f=>f.id);return r.filter((v,i)=>r.indexOf(v)!==i)});ok(!ids.length,'figuras repetidas '+ids);
 const er=await p.evaluate(()=>FIG_TEMA.filter(f=>{try{return !/<svg/.test(f.svg())}catch(e){return true}}).map(f=>f.id));ok(!er.length,'figuras que no se dibujan '+er);ok(!p.err.length,'errores '+p.err);await x.close();
 /* lo que pesa lo que hay que bajar antes de «Hoy»: que una tabla grande no vuelva sin que nadie lo note */
 const z=require('zlib'),h=fs.readFileSync(R+'/index.html','utf8'),kb=u=>z.gzipSync(fs.readFileSync(path.join(R,u))).length/1024,pr=[...h.matchAll(/<script src="((?:app|datos)-[^"]+)"><\/script>/g)].reduce((t,m)=>t+kb(m[1]),0);ok(pr<1150,'antes de «Hoy» bajan '+Math.round(pr)+' KB');
 const orden=[...h.matchAll(/<script src="complementos\/(textos|todos)-[^"]+" defer>/g)].map(m=>m[1]).join();ok(orden==='textos,todos','orden '+orden)}
if(w===1280){/* la copia sin conexión trae las tablas, y otra copia hecha desde ella también */
 const x=await ctx({acceptDownloads:true}),p=await pag(x);await p.goto(U);await listo(p);let d=p;const cuenta=q=>q.evaluate(()=>[ESC_TUC.length,FIG_TEMA.length,IX_TEMAS.length,Object.keys(IX_ESCENAS).length,NOVEDADES.length,HIS145.length,MU_ACT.length,colX().ramales.length].join()),c0=await cuenta(p);
 for(let i=0;i<2;i++){const [f]=await Promise.all([d.waitForEvent('download'),d.evaluate(()=>{descargarSinConexion()})]);const a=`/tmp/lapacho-309-${process.pid}-${i}.html`;await f.saveAs(a);const q=await pag(x);await q.goto('file://'+a);await q.waitForFunction(()=>{try{return TXT.listo&&!!window.lpCuadros}catch(e){return false}});ok(await cuenta(q)===c0,`copia ${i+1}: ${await cuenta(q)} y tenía que ser ${c0}`);ok(!q.err.length,'errores '+q.err);d=q;fs.unlinkSync(a)}
 /* si no se pueden leer, no baja una copia incompleta */
 await p.route(TEXTOS,r=>r.abort());let baj=0;p.on('download',()=>baj++);await p.evaluate(()=>descargarSinConexion());await p.waitForTimeout(400);ok(!baj&&await p.evaluate(()=>/No se pudo armar/.test(document.getElementById('toast').textContent)),'sin las tablas no hay copia');await x.close()}
}catch(e){mal++;console.log('MAL',w,e.stack.slice(0,500))}
console.log(mal?'FALLAS '+mal:'TODO BIEN');await b.close();process.exit()})();
