const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(w,n,v,x)=>{if(!v){mal++;console.log('MAL',w,n,JSON.stringify(x))}else if(w===390)console.log('ok',n)};
await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,c])=>{
const p=await(await b.newContext({viewport:{width:w,height:900},serviceWorkers:'block',bypassCSP:true,colorScheme:c,acceptDownloads:true,permissions:['clipboard-read','clipboard-write']})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>{mal++;console.log('Error',w,e.message)});
await p.clock.setFixedTime(new Date('2027-05-12T10:00:00'));await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>document.getElementById('btn-derechos').click());await p.waitForTimeout(300);
const T=s=>p.locator(s).innerText(),F=()=>p.evaluate(()=>document.activeElement.id||document.activeElement.dataset.dersel);
const des=()=>p.evaluate(()=>{const d=document.getElementById('derechos'),r=d.getBoundingClientRect();return[...d.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&!e.closest('.sr-only')&&(q.right>r.right+1||q.left<r.left-1)}).map(e=>e.tagName+'.'+e.className).slice(0,4)});
const ax=async n=>{await p.waitForTimeout(250);const v=await p.evaluate(async()=>(await axe.run('#derechos',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>x.id+': '+x.nodes.slice(0,2).map(n=>n.html.slice(0,120)).join()));ok(w,'axe '+n,!v.length,v);ok(w,'ancho '+n,!(await des()).length,await des())};
await p.evaluate(axe);
const inc=await p.evaluate(()=>{const P={si:'Sí',no:'No',dep:'Depende'};return DER_SIT.filter(x=>!DER_RTA[x.id]||DER_RTA[x.id][0]!==P[x.k]||!x.decir||!DER_G.some(g=>g[0]===x.g)).map(x=>x.id).concat(Object.keys(DER_RTA).filter(k=>!derPor(k)),Object.keys(DER_DECIR).filter(k=>!derPor(k)))});ok(w,'respuestas completas',!inc.length,inc);
if(w===390)console.log(await p.evaluate(()=>DER_SIT.map(S=>derRta(S)[0]+' | '+derRes(S).slice(0,70)).join('\n')));
await ax('lista');ok(w,'13 pedidos',await p.locator('[data-dersel]').count()===13);
await p.click('[data-derg=aul]');ok(w,'grupo aula',await p.locator('[data-dersel]').count()===6&&await p.locator('[data-derg=aul]').getAttribute('aria-pressed')==='true');
await p.fill('#der-q','ACTA');ok(w,'busca en todos',await p.locator('[data-dersel=acta]').count()===1&&await p.locator('[data-derg][aria-pressed=true]').count()===0);ok(w,'foco sigue',await F()==='der-q');ok(w,'voz',/situaci/.test(await p.locator('#der-voz').textContent()));
await p.click('[data-dersel=acta]');ok(w,'foco título',await F()==='der-sit-t');await p.click('[data-der=volver]');ok(w,'vuelve a la fila buscada',await F()==='acta'&&await p.inputValue('#der-q')==='ACTA');
await p.fill('#der-q','zzz');ok(w,'sin resultados',/Ninguna/.test(await T('#der-filas')));
await p.click('[data-derg=ped]');ok(w,'limpia',await p.inputValue('#der-q')==='');
await p.click('[data-dersel=nota]');await ax('detalle');await p.click('[data-der62=copiar]');ok(w,'copia',/criterios y los trabajos/.test(await p.evaluate(()=>navigator.clipboard.readText())));
await p.click('[data-der=nota]');ok(w,'foco hechos',await F()==='der-nhechos');ok(w,'situación puesta',await p.inputValue('#der-nsit')==='nota');
await p.fill('#der-nhechos','El 3/5 me pidieron <b>x</b>');ok(w,'vista previa',/me pidieron <b>x<\/b>/.test(await T('#der-hoja')));await ax('nota');
await p.click('[data-tab=docente]');await ax('docente');await p.click('[data-tab=estudiantes]');await ax('estudiantes');await p.click('[data-tab=reclamar]');ok(w,'conserva hechos',/me pidieron/.test(await p.inputValue('#der-nhechos')));
if(w===390){await p.evaluate(()=>{const E=entLeer();E.cfg.lugar='Tafí Viejo';entGuardar(E)});const[d]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.click('[data-der=nota-bajar]')]);await d.saveAs('der-nota.docx')}
await p.click('[data-der=sit]');ok(w,'vuelve a la situación',await F()==='der-sit-t'&&/cambiar una nota/.test(await T('#der-sit-t')));
await p.click('.der-fu>summary');await ax('fuentes');
await p.evaluate(()=>{document.documentElement.style.fontSize='24px';document.getElementById('derechos').style.fontSize='24px'});await p.waitForTimeout(200);ok(w,'24px detalle',!(await des()).length,await des());await p.click('[data-der=volver]');ok(w,'24px lista',!(await des()).length,await des());await p.evaluate(()=>{document.documentElement.style.fontSize='';document.getElementById('derechos').style.fontSize=''});
await p.evaluate(()=>{cerrarDialogo('derechos');abrirDerechos('pedidos','agresion')});ok(w,'directo y 911',await p.locator('#derechos a[href="tel:911"]').count()===1);await p.click('[data-der=volver]');ok(w,'queda en su grupo',await F()==='agresion');
await p.evaluate(()=>{cerrarDialogo('derechos');document.getElementById('btn-derechos').click()});ok(w,'reabre lista',await p.locator('#der-q').count()===1);
await p.click('[data-derg=aus]');await p.click('[data-dersel=enfermo]');await p.click('[data-der=lic]');await p.waitForTimeout(300);ok(w,'licencias',await p.evaluate(()=>!document.getElementById('derechos').open&&document.getElementById('licalc').open));
if(w===1280){await p.evaluate(()=>{cerrarDialogo('licalc');abrirTramites()});await p.waitForTimeout(200);await p.locator('dialog[open]').screenshot({path:'k1.png'})}
}));await b.close();console.log(mal?'MAL '+mal:'TODO BIEN')})()
