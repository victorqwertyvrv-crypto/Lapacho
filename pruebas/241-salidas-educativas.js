const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(w,n,v,x)=>{if(!v){mal++;console.log('MAL',w,n,JSON.stringify(x))}else if(w===390)console.log('ok',n)};
await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,c])=>{
const p=await(await b.newContext({viewport:{width:w,height:900},serviceWorkers:'block',bypassCSP:true,colorScheme:c,acceptDownloads:true})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>{mal++;console.log('Error',w,e.message)});
await p.clock.setFixedTime(new Date('2027-05-12T10:00:00'));await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const v=cursoNuevo({curso:'9.º Viejo',materia:'fisica',ciclo:'2025',escuela:'Vieja',alumnos:[]});const c=cursoNuevo({curso:'3.º B',materia:'fisica',ciclo:'2027',escuela:'Escuela Inventada',alumnos:['Prueba, Ana','Ejemplo, Bruno','Muestra, Carla']});cdatos().cursos.push(v,c);cdatos().sel=c.id;cguardar();document.getElementById('btn-salidas').click()});
const T=s=>p.locator(s).innerText(), L=()=>p.evaluate(()=>leerLista(SAL_KEY,[]));
ok(w,'vacío',await p.locator('#sal-vacio').isVisible());
await p.click('#sal-crear');ok(w,'foco destino',await p.evaluate(()=>document.activeElement.id)==='sal-destino');
await p.keyboard.type('Dique <b>El Cadillal</b>');ok(w,'sin perder foco',await p.evaluate(()=>document.activeElement.id)==='sal-destino');ok(w,'escapa',(await T('#sal-cab .sal-t')).includes('<b>'),await T('#sal-cab .sal-t'));
await p.fill('#sal-destino','Dique El Cadillal');await p.fill('#sal-fecha','2027-06-12');ok(w,'sábado',/fin de semana/.test(await T('#sal-cab')),await T('#sal-cab'));
await p.fill('#sal-fecha','2027-05-25');ok(w,'feriado',/feriado|no hay clases/.test(await T('#sal-cab')),await T('#sal-cab'));
await p.fill('#sal-fecha','2027-07-15');
await p.fill('#sal-fecha','2027-06-09');await p.fill('#sal-sale','08:00');await p.fill('#sal-vuelve','07:00');ok(w,'hora al revés',/anterior/.test(await T('#sal-cab')));await p.fill('#sal-vuelve','13:30');ok(w,'total',/5 horas y 30/.test(await T('#sal-cab')));
ok(w,'curso puesto y viejo fuera',await p.evaluate(()=>{const s=document.getElementById('sal-curso');return s.selectedOptions[0].text.startsWith('3.º B')&&![...s.options].some(o=>/Viejo/.test(o.text))}));
ok(w,'resumen',/3 estudiantes/.test(await T('#sal-r-adonde')),await T('#sal-r-adonde'));
await p.click('[data-salg=quienes]>summary');await p.fill('#sal-docentes','Docente Inventado\nPreceptora Inventada');await p.fill('#sal-objetivo','Observar la energía del agua.');
await p.click('[data-salg=familias]>summary');await p.fill('#sal-contacto','381 000 0000');await p.fill('#sal-llevar','Agua\nGorra');ok(w,'familias',/Llevan: agua, gorra/.test(await T('#sal-r-familias')),await T('#sal-r-familias'));
await p.click('#sal-lista summary');await p.locator('[data-salau]').first().check();ok(w,'cuenta',/Faltan 2 de 3/.test(await T('#sal-cta')),await T('#sal-cta'));
await p.click('#sal-ag');await p.waitForTimeout(150);await p.click('#sal-ag',{force:true});const ag=()=>p.evaluate(()=>cursoSel().agenda.map(g=>g.f+g.t));ok(w,'agenda una vez',(await ag()).length===1,await ag());ok(w,'botón agenda',/^En la agenda/.test(await T('#sal-ag')));
await p.fill('#sal-fecha','2027-06-10');ok(w,'pide actualizar',/^Actualizar/.test(await T('#sal-ag')));await p.click('#sal-ag');ok(w,'agenda movida',JSON.stringify(await ag())==='["2027-06-10Salida educativa a Dique El Cadillal"]',await ag());
if(w===390){for(const[id,f]of[['#sal-aut','aut.docx'],['#sal-plan','plan.docx']]){const[d]=await Promise.all([p.waitForEvent('download'),p.click(id)]);await d.saveAs(f)}
 ok(w,'pasar datos',await p.evaluate(()=>{const c=structuredClone(cursoSel()),[a,b2]=c.alumnos;pasarDatos(c,a.id,b2.id);const A=Object.values(c.autSal)[0];return A[b2.id]&&!A[a.id]}))}
await p.click('#sal-nueva');ok(w,'nueva',(await L()).length===2&&/En la agenda|Agregar/.test(await T('#sal-ag')));ok(w,'teléfono heredado',(await L())[0].contacto==='381 000 0000');ok(w,'cuenta nueva',/Faltan las 3/.test(await T('#sal-cta')));
await p.click('[data-salver]');ok(w,'cambia y foco',await p.evaluate(()=>document.activeElement.className==='sal-t'&&document.activeElement.textContent==='Dique El Cadillal'));
await p.click('#sal-borrar');ok(w,'borrada',(await L()).length===1&&await p.evaluate(()=>!Object.keys(cursoSel().autSal).length));await p.click('#toast button');ok(w,'deshacer',(await L()).length===2&&/Faltan 2 de 3/.test(await T('#sal-cta')));
await p.evaluate(()=>document.querySelectorAll('#salidas details').forEach(d=>d.open=true));await p.waitForTimeout(300);
await p.evaluate(axe);const v=await p.evaluate(async()=>(await axe.run('#salidas',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>x.id+': '+x.nodes.slice(0,2).map(n=>n.html.slice(0,120)).join()));ok(w,'axe',!v.length,v);
const des=()=>p.evaluate(()=>{const d=document.getElementById('salidas'),r=d.getBoundingClientRect();return[...d.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&!e.closest('.sr-only')&&(q.right>r.right+1||q.left<r.left-1)}).map(e=>e.tagName+'.'+e.className).slice(0,4)});ok(w,'ancho',!(await des()).length,await des());
await p.locator('#salidas').screenshot({path:`g${w}.png`});await p.evaluate(()=>{document.documentElement.style.fontSize='24px';document.getElementById('salidas').style.fontSize='24px'});await p.waitForTimeout(200);ok(w,'24px',!(await des()).length,await des());
await p.fill('#sal-fecha','');}));await b.close();console.log(mal?'MAL '+mal:'TODO BIEN')})()
