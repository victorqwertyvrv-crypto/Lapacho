const {chromium}=require('playwright');const fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
let mal=0;const ok=(c,m)=>{if(!c){mal++;console.log('MAL',m)}};
async function una(b,w,osc){const p=await (await b.newContext({viewport:{width:w,height:900},serviceWorkers:'block',bypassCSP:true,colorScheme:osc?'dark':'light'})).newPage();
p.setDefaultTimeout(12000);const c=(x,m)=>ok(x,w+' '+m);p.on('pageerror',e=>c(0,'ERR '+e.message));
await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);await p.addScriptTag({content:axe});
if(osc)await p.evaluate(()=>{document.documentElement.dataset.theme='dark'});
const ir=()=>p.evaluate(()=>{if(document.querySelector('.app.nav-app'))irSeccion('plan');else irPlanSiDesk();setView('form');irACampo('img-donde')});
await p.evaluate(()=>{$('btn-nueva').click();state.example=false;setModo('clase');lbSet('materia','fisica');lbSet('anio','8');lbSet('tema','Leyes de Newton');refresh();$('toast').hidden=true});
await ir();await p.waitForTimeout(1200);
const S=await p.evaluate(()=>$('gallery').closest('details.sec').id);
c(await p.evaluate(()=>$('ig-mas').open&&$('ix-tipos').children.length===6&&!$('ft-sug-img').hidden&&$('ix-cuad').hidden),'vacía');
if(process.env.V)await p.locator('#'+S).screenshot({path:`v278_${w}_a.png`});
// cierre: tocar tipo
await p.selectOption('#img-donde','2');await p.click('[data-ixtipo="mapa"]');await p.waitForTimeout(300);
c(await p.evaluate(()=>$('imgx').open&&$('ixf-momento').value==='cierre'&&$('ixf-tipo').value==='mapa'),'editor en cierre');
await p.click('#imgx [data-ix="guardar"]');await p.waitForTimeout(300);
await p.selectOption('#img-donde','1');await p.click('#ft-sug-img [data-ftadd]');
await p.selectOption('#img-donde','0');await p.click('#img-fx');await p.fill('#fx-src','F = m·a');await p.fill('#fx-tit','Segunda ley');await p.fill('#fx-vars','m: masa');c(await p.inputValue('#fx-mom')==='inicio','fx momento');await p.click('#formula [data-fx="guardar"]');await p.waitForTimeout(400);
const O=()=>p.evaluate(()=>state.images.map(i=>i.kind+':'+i.momento+':'+(i.cl||'')));
c((await O()).join()==='formula:inicio:,tema:desarrollo:,dibujo:cierre:','orden '+await O());
// ficha y documento con el mismo número
const N=await p.evaluate(()=>{const f=[...$('doc').querySelectorAll('figcaption')].map(x=>x.textContent);const g=[...document.querySelectorAll('#gallery .igm-t')].map(x=>x.querySelector('b').textContent+'. '+x.querySelector('[data-igcap]').textContent);return [f,g]});
c(N[0].filter(x=>/^Figura \d+\./.test(x)).slice(0,3).join('|')===N[1].join('|')||N[1].every(x=>N[0].includes(x)),'numeración '+JSON.stringify(N));
// epígrafe y lugar cambiados sobreviven a Editar
const id=await p.evaluate(()=>state.images[0].id);
await p.click(`[data-igd="${id}"] summary`);await p.fill('#img-cap-'+id,'La fuerza y la aceleración');await p.selectOption('#img-mom-'+id,'99');await p.waitForTimeout(200);
c(await p.evaluate(i=>document.querySelector(`[data-igd="${i}"]`).open&&document.activeElement.id==='img-mom-'+i,id),'sigue abierta con foco');
await p.click(`[data-fxedit="${id}"]`);await p.waitForTimeout(200);c(await p.inputValue('#fx-tit')==='La fuerza y la aceleración'&&await p.inputValue('#fx-mom')==='anexo','editar conserva');
await p.click('#formula [data-fx="guardar"]');await p.waitForTimeout(300);
c(await p.evaluate(i=>{const x=igBuscar(i);return x.momento==='anexo'&&x.caption==='La fuerza y la aceleración'},id),'guardado conserva');
// dibujo
const d=await p.evaluate(()=>state.images.find(x=>x.kind==='dibujo').id);
await p.click(`[data-igd="${d}"] summary`);await p.fill('#img-cap-'+d,'Mi mapa');await p.selectOption('#img-mom-'+d,'1');await p.waitForTimeout(150);await p.click(`[data-ixedit="${d}"]`);await p.waitForTimeout(200);
c(await p.inputValue('#ixf-titulo')==='Mi mapa'&&await p.inputValue('#ixf-momento')==='desarrollo','ix conserva');await p.click('#imgx [data-ix="guardar"]');await p.waitForTimeout(300);
// reordenar
await p.click(`[data-igsub="${d}"]`);await p.waitForTimeout(150);c((await O())[0].startsWith('dibujo'),'antes');
c(await p.evaluate(()=>!!document.activeElement.dataset.igbaj),'foco al reordenar');
await p.selectOption('#img-tam-'+d,'chico');c(await p.evaluate(i=>document.querySelector(`[data-igd="${i}"] .igm-hoja img`).style.width,d)==='45%','hojita');
if(process.env.V)await p.locator('#'+S).screenshot({path:`v278_${w}_b.png`});
// duplicar, quitar y deshacer
await p.click(`[data-ixdup="${d}"]`);await p.waitForTimeout(500);c((await O()).length===4,'dup');
await p.click(`[data-imgdel="${d}"]`);await p.waitForTimeout(200);c((await O()).length===3,'quitar');await p.click('#toast button');await p.waitForTimeout(200);c((await O()).length===4&&(await O())[0].startsWith('dibujo'),'deshacer');
// subir
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAIAAABPmPnhAAAAFElEQVR42mNk+M9AAmBkGNU5qhMAcgkBCbqfRiEAAAAASUVORK5CYII=','base64');
const J=Buffer.from((await p.evaluate(()=>{const k=document.createElement('canvas');k.width=300;k.height=200;const g=k.getContext('2d');g.fillStyle='#2a7';g.fillRect(0,0,300,200);return k.toDataURL('image/jpeg')})).split(',')[1],'base64');
await p.setInputFiles('#img-file',[{name:'IMG_20261227_101010.jpg',mimeType:'image/jpeg',buffer:J},{name:'plaza-independencia.jpg',mimeType:'image/jpeg',buffer:J}]);await p.waitForTimeout(700);
c(await p.evaluate(()=>{const U=state.images.filter(x=>x.kind==='upload');return U.length===2&&U[0].caption===''&&U[1].caption==='plaza independencia'&&document.activeElement.id==='img-cap-'+U[0].id&&/Escribiles/.test($('toast').textContent)}),'subir');
const u=await p.evaluate(()=>state.images.find(x=>x.kind==='upload').id);
await p.fill('#img-alt-'+u,'Una plaza con lapachos');c(await p.evaluate(()=>[...$('doc').querySelectorAll('img')].some(i=>i.alt==='Una plaza con lapachos')),'alt');
await p.click(`[data-igrec="${u}"]`);await p.waitForTimeout(1500);const hay=await p.$('.lp-rf-dlg[open]');c(hay,'recorte abre');
if(hay){await p.click('.lp-rf-dlg [data-lprf="der"]');await p.waitForTimeout(200);await p.click('.lp-rf-dlg [data-lprf="usar"]');await p.waitForTimeout(900);c(await p.evaluate(i=>{const x=igBuscar(i);return x.h>x.w&&x.alt==='Una plaza con lapachos'},u),'recorte gira')}
await p.click(`[data-iggr="${u}"]`);await p.waitForTimeout(300);c(await p.evaluate(()=>!$('grande').hidden&&!!document.querySelector('#grande .igm-gr')),'grande');await p.evaluate(()=>cerrarGrande());
// serie, cuadernillo
await p.evaluate(()=>{$('ig-mas').open=true});await p.click('#img-serie');await p.waitForTimeout(600);c(await p.evaluate(()=>$('ixserie').open),'serie');const n0=(await O()).length;await p.click('#ixserie [data-ixs="ok"]');await p.waitForTimeout(500);c((await O()).length>n0,'serie agrega');
await p.click('#img-serie');await p.waitForTimeout(500);c(await p.evaluate(()=>/ya está/.test($('ixserie-l').textContent)),'serie repetida');await p.click('#ixserie [data-ixs="cerrar"]');
await p.click('[data-ixcelegir]');await p.waitForTimeout(300);c(await p.evaluate(()=>$('ixcuad').open),'cuad');await p.click('#ixcuad [data-ixc="cerrar"]');
await p.click('#img-cg');await p.waitForTimeout(300);c(await p.inputValue('#cgx-momento')==='inicio','cg momento');await p.click('#cuadros [data-cerrar-cg]');
await p.click('#ig-mas [data-imgbuscar]');await p.waitForTimeout(300);c(await p.evaluate(()=>$('imgbus').open),'buscar');await p.click('[data-ibcerrar]');
// guardar y volver
c(await p.evaluate(()=>{const f=JSON.stringify(foto().images.map(x=>x.id));aplicar(JSON.parse(JSON.stringify(foto())));return JSON.stringify(state.images.map(x=>x.id))===f}),'ida y vuelta');
// secuencia
await p.evaluate(()=>{setModo('secuencia');state.images=[];refresh();imagesChanged()});await p.waitForTimeout(400);await ir();await p.waitForTimeout(500);
await p.selectOption('#img-donde','4');await p.click('#ft-sug-img [data-ftadd]');await p.waitForTimeout(300);
c((await O()).join()==='tema:desarrollo:4','sec cl '+await O());
c(await p.evaluate(()=>{const h=[...$('doc').querySelectorAll('h3,h4,figure')];const i=h.findIndex(x=>x.tagName==='FIGURE');return /^Clase 4/.test(h.slice(0,i).reverse().find(x=>x.tagName!=='FIGURE').textContent)}),'sec doc');
await p.click('[data-igmas="2"]');await p.waitForTimeout(400);c(await p.inputValue('#img-donde')==='2'&&await p.evaluate(()=>document.activeElement.tagName)==='SUMMARY','agregar en clase 2');
await p.click('[data-ixtipo="linea"]');await p.waitForTimeout(200);await p.click('#imgx [data-ix="guardar"]');await p.waitForTimeout(300);c((await O()).join()==='dibujo:desarrollo:2,tema:desarrollo:4','sec 2 '+await O());
const l=await p.evaluate(()=>state.images[0].id);await p.evaluate(i=>igVer(i),l);await p.click(`[data-ixedit="${l}"]`);await p.waitForTimeout(200);await p.click('#imgx [data-ix="guardar"]');await p.waitForTimeout(300);c((await O())[0]==='dibujo:desarrollo:2','editar conserva clase');
c(await p.evaluate(()=>cmpFiguras(state.images).map(x=>x.cl).join()==='2,4'),'compartir clase');
if(process.env.V)await p.locator('#'+S).screenshot({path:`v278_${w}_c.png`});
await p.evaluate(()=>{setModo('proyecto');refresh()});await p.waitForTimeout(300);c(await p.evaluate(()=>document.querySelectorAll('#gallery h2').length===4),'proyecto');await p.evaluate(()=>{setModo('clase');refresh()});await p.waitForTimeout(500);await ir();await p.waitForTimeout(700);
await p.evaluate(()=>{caps.sample=async()=>({});updateImgHint();setModo('clase')});c(await p.isVisible('#img-gen')&&await p.isVisible('#img-detalle'),'claude');
const A=await p.evaluate(async s=>{const r=await axe.run('#'+s,{rules:{'heading-order':{enabled:false}}});const q=await axe.run(document,{runOnly:['heading-order']});r.violations.push(...q.violations);return r.violations.map(v=>v.id+' '+v.nodes.slice(0,3).map(n=>n.target+' '+n.failureSummary.slice(0,140)).join(' | '))},S);A.forEach(x=>c(0,'axe '+x));
const D=await p.evaluate(s=>{const q=$(s),W=document.documentElement;return {o:W.scrollWidth-W.clientWidth,ch:[...q.querySelectorAll('button,select,input,summary')].filter(x=>x.getClientRects().length&&x.getBoundingClientRect().height<(innerWidth<600?40:28)).map(x=>x.outerHTML.slice(0,70)+x.getBoundingClientRect().height),co:[...q.querySelectorAll('button,h3,b,select')].filter(x=>x.scrollWidth>x.clientWidth+2&&x.clientWidth).map(x=>x.outerHTML.slice(0,90)),id:[...document.querySelectorAll('[id]')].map(x=>x.id).filter((x,i,a)=>a.indexOf(x)!==i)}},S);
c(D.o<=0,'desborde '+D.o);D.ch.forEach(x=>c(0,'chico '+x));D.co.forEach(x=>c(0,'cortado '+x));c(!D.id.length,'ids '+D.id);}
(async()=>{const b=await chromium.launch();const W=process.env.W?[+process.env.W]:[390,320,760,1280];await Promise.all(W.map(w=>una(b,w,w===320||w===760).catch(e=>{mal++;console.log(w,'X',e.message.slice(0,500))})));await b.close();console.log(mal?mal+' FALLAS':'TODO BIEN')})();
