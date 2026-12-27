const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(w,n,v,x)=>{if(!v){mal++;console.log('MAL',w,n,JSON.stringify(x))}else if(w===390)console.log('ok',n)};
await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,c])=>{
const p=await(await b.newContext({viewport:{width:w,height:900},serviceWorkers:'block',bypassCSP:true,colorScheme:c,acceptDownloads:true})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>{mal++;console.log('Error',w,e.message)});
await p.clock.setFixedTime(new Date('2027-05-12T10:00:00'));await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const c=cursoNuevo({curso:'3.º B',materia:'fisica',ciclo:'2027',escuela:'Escuela Inventada',alumnos:['Prueba, Ana']});cdatos().cursos.push(c);cdatos().sel=c.id;cguardar();document.getElementById('btn-conv').click()});await p.waitForTimeout(300);
const T=s=>p.locator(s).innerText(),F=()=>p.evaluate(()=>document.activeElement.id||document.activeElement.dataset.cvsit);
const des=()=>p.evaluate(()=>{const d=document.getElementById('conv'),r=d.getBoundingClientRect();return[...d.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&!e.closest('.sr-only')&&(q.right>r.right+1||q.left<r.left-1)}).map(e=>e.tagName+'.'+e.className).slice(0,4)});
const ax=async n=>{await p.waitForTimeout(250);const v=await p.evaluate(async()=>(await axe.run('#conv',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>x.id+': '+x.nodes.slice(0,2).map(n=>n.html.slice(0,120)).join()));ok(w,'axe '+n,!v.length,v);ok(w,'ancho '+n,!(await des()).length,await des())};
await p.evaluate(axe);
ok(w,'grupos completos',await p.evaluate(()=>{const g=CONV_GRUPOS.flatMap(x=>x[1]);return g.length===CONV.length&&CONV.every(x=>g.includes(x.id)&&CONV_YA[x.id]>0&&CONV_YA[x.id]<x.ahora.length)}));
ok(w,'emergencias a la vista',await p.evaluate(()=>document.querySelector('#conv a[href="tel:107"]').getBoundingClientRect().bottom<450));
ok(w,'de día atiende',!/no atiende/.test(await T('#cv-panel')));
await p.click('[data-cvab=fuentes]>summary');await ax('lista');
const tels=await p.evaluate(()=>Object.fromEntries(CONV.map(x=>[x.id,convTels(x).map(t=>t.n).join()])));if(w===390)console.log(JSON.stringify(tels));
await p.locator('[data-cvsit=salud]').click();ok(w,'foco título',await F()==='cv-det-h');ok(w,'arriba',await p.evaluate(()=>{const r=document.getElementById('cv-det-h').getBoundingClientRect();return r.top>0&&r.bottom<300}));
await p.click('[data-cv=volver]');ok(w,'vuelve a la fila',await F()==='salud');
await p.click('[data-cvsit=suicidio]');ok(w,'numeración',await p.locator('#cv-det ol').nth(1).getAttribute('start')==='4');ok(w,'sin conducta',!await p.locator('[data-cv=conducta]').count());ok(w,'0800',await p.locator('#cv-det a[href="tel:08009990091"]').count()===1);ok(w,'sin «Después» repetido',/Seguimiento cercano/.test(await T('#cv-det')));
await p.click('[data-cvab=pasos]>summary');await ax('detalle');
if(w===390)for(const k of['acta','guia']){const[d]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.click(`[data-cv=${k}]`)]);await d.saveAs('cv-'+k+'.docx')}
await p.evaluate(()=>{document.documentElement.style.fontSize='24px';document.getElementById('conv').style.fontSize='24px'});await p.waitForTimeout(200);ok(w,'24px detalle',!(await des()).length,await des());await p.click('[data-cv=volver]');ok(w,'24px lista',!(await des()).length,await des());await p.evaluate(()=>{document.documentElement.style.fontSize='';document.getElementById('conv').style.fontSize=''});
await p.clock.setFixedTime(new Date('2027-05-12T20:00:00'));await p.evaluate(()=>{cerrarDialogo('conv');abrirConv('abuso')});ok(w,'abre directo y fuera de hora',/Un estudiante cuenta/.test(await T('#cv-det-h'))&&/A esta hora no atiende/.test(await T('#cv-det')));
await p.evaluate(()=>cerrarDialogo('conv'));await p.evaluate(()=>document.getElementById('btn-conv').click());ok(w,'reabre en la lista',await p.locator('[data-cvsit]').count()===12);
await p.click('[data-cvsit=leve]');ok(w,'leve sin teléfonos',!await p.locator('#cv-det .cv-tels').count());await p.click('[data-cv=conducta]');await p.waitForTimeout(300);ok(w,'conducta',await p.evaluate(()=>!document.getElementById('conv').open&&document.getElementById('micurso').open));await p.click('[data-convabrir]');ok(w,'desde conducta',await p.locator('[data-cvsit]').count()===12)}));await b.close();console.log(mal?'MAL '+mal:'TODO BIEN')})()
