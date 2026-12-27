const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(w,n,v,x)=>{if(!v){mal++;console.log('MAL',w,n,JSON.stringify(x))}else if(w===390)console.log('ok',n)};
await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,c])=>{
const p=await(await b.newContext({viewport:{width:w,height:900},serviceWorkers:'block',bypassCSP:true,colorScheme:c,acceptDownloads:true})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>{mal++;console.log('Error',w,e.message)});
await p.addInitScript(()=>{window.webkitSpeechRecognition=window.webkitSpeechRecognition||function(){}});
await p.clock.setFixedTime(new Date('2027-05-12T10:00:00'));await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const c=cursoNuevo({curso:'3.º B',materia:'fisica',ciclo:'2027',escuela:'Escuela Inventada de Concepción',alumnos:['Prueba, Ana']});cdatos().cursos.push(c);cdatos().sel=c.id;cguardar();
guardarLista(ACTAS_KEY,[{id:'v1',tipo:'Reunión de equipo',fecha:'2026-10-01',hora:'10:00',part:'Persona Uno (docente)',acuerdos:'Traer guías - Persona Uno - viernes\nRevisar el horario — Persona <b>Dos</b>\nSolo un acuerdo.'}]);document.getElementById('btn-actas').click()});await p.waitForTimeout(300);
const T=s=>p.locator(s).innerText(),L=()=>p.evaluate(()=>leerLista(ACTAS_KEY,[])),A=async()=>(await L())[0];
ok(w,'acta anterior intacta',(await A()).acuerdos.startsWith('Traer guías - Persona')&&!('escuela'in(await A())));
await p.click('[data-actag=acuerdos]>summary');ok(w,'filas viejas',await p.locator('.acta-ac').count()===3&&await p.inputValue('#acta-p-0')==='viernes'&&await p.inputValue('#acta-r-1')==='Persona <b>Dos</b>'&&await p.inputValue('#acta-q-2')==='Solo un acuerdo');
await p.click('#acta-nueva');ok(w,'foco',await p.evaluate(()=>document.activeElement.id)==='acta-tipo');ok(w,'escuela única',(await A()).escuela==='Escuela Inventada de Concepción');
await p.fill('#acta-hora','09:30');await p.fill('#acta-fin','09:00');ok(w,'cierre antes',/anterior/.test(await T('#acta-hoja')));await p.fill('#acta-fin','10:15');await p.fill('#acta-lugar','Sala de profesores');
const h=await T('.acta-pag p');ok(w,'encabezado',/^En Concepción, a los 12 días del mes de mayo de 2027, siendo las 09:30 horas, se reúnen en la sala de profesores los participantes/.test(h),h);
ok(w,'resumen',/De 09:30 a 10:15, en la sala/.test(await T('#acta-r-cuando')),await T('#acta-r-cuando'));
await p.fill('#acta-fecha','2027-06-01');ok(w,'día 1',/el 1\.º de junio de 2027/.test(await T('.acta-pag p')));await p.fill('#acta-fecha','2027-05-12');
await p.click('[data-actag=quienes]>summary');await p.fill('#acta-part','Docente, Inventado (docente)\nFicticia, Marta (madre de Bruno Ejemplo)\nPreceptora Inventada (preceptora)');ok(w,'firmas',(await p.locator('.acta-fi li').allInnerTexts()).join('|')==='Docente, Inventado|Ficticia, Marta|Preceptora Inventada');
await p.click('[data-actag=temas]>summary');await p.fill('#acta-temas','Asistencia de Bruno en abril y trabajos sin entregar en Física.');
if(!await p.evaluate(()=>document.querySelector('[data-actag=acuerdos]').open))await p.click('[data-actag=acuerdos]>summary');
await p.fill('#acta-r-0','Bruno Ejemplo');ok(w,'solo responsable',(await A()).acuerdos==='… — Bruno Ejemplo —',(await A()).acuerdos);await p.fill('#acta-q-0','Entregar las guías 1 - 2');await p.fill('#acta-p-0','26/05');
await p.click('#acta-mas');ok(w,'foco nuevo',await p.evaluate(()=>document.activeElement.id)==='acta-q-1');await p.keyboard.type('Avisar por el cuaderno - siempre');await p.click('#acta-mas');await p.fill('#acta-q-2','Volver a reunirse');await p.fill('#acta-p-2','junio');
const ida=await p.evaluate(()=>JSON.stringify(actaFilas(actaActual())));ok(w,'ida y vuelta',ida===JSON.stringify([["Entregar las guías 1 - 2","Bruno Ejemplo","26/05"],["Avisar por el cuaderno - siempre","",""],["Volver a reunirse","","junio"]]),ida);
ok(w,'resumen acuerdos',/3 acuerdos\. A 2 les falta/.test(await T('#acta-r-acuerdos')),await T('#acta-r-acuerdos'));
await p.click('[data-actaquitar="1"]');ok(w,'quitar',(await p.locator('.acta-ac').count())===2&&await p.evaluate(()=>document.activeElement.id)==='acta-q-0');await p.click('#toast button');ok(w,'deshacer acuerdo',await p.inputValue('#acta-q-1')==='Avisar por el cuaderno - siempre');
if(w===390){for(const[id,f]of[['#acta-word','acta.docx'],['#acta-pdf','acta.pdf']]){const[d]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.click(id)]);await d.saveAs(f)}}
await p.click('[data-actaver]');ok(w,'otra',await p.evaluate(()=>document.activeElement.textContent)==='Reunión de equipo');await p.click('#acta-borrar');ok(w,'borrada',(await L()).length===1);await p.click('#toast button');ok(w,'deshacer',(await L()).length===2);
await p.evaluate(()=>{const l=leerLista(ACTAS_KEY,[]);for(let i=0;i<8;i++)l.push({id:'x'+i,tipo:'Otra',fecha:'2026-0'+(i+1)+'-03'});guardarLista(ACTAS_KEY,l)});await p.evaluate(()=>{actaSel=leerLista(ACTAS_KEY,[])[0].id;renderActas()});
await p.click('#acta-todas');ok(w,'ver todas',await p.locator('[data-actaver]').count()===9&&await p.evaluate(()=>!!document.activeElement.dataset.actaver));
await p.evaluate(()=>document.querySelectorAll('#actas details').forEach(d=>d.open=true));await p.waitForTimeout(300);
await p.evaluate(axe);const v=await p.evaluate(async()=>(await axe.run('#actas',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>x.id+': '+x.nodes.slice(0,2).map(n=>n.html.slice(0,120)).join()));ok(w,'axe',!v.length,v);
const des=()=>p.evaluate(()=>{const d=document.getElementById('actas'),r=d.getBoundingClientRect();return[...d.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&!e.closest('.sr-only')&&(q.right>r.right+1||q.left<r.left-1)}).map(e=>e.tagName+'.'+e.className).slice(0,4)});ok(w,'ancho',!(await des()).length,await des());
await p.setViewportSize({width:w,height:1900});await p.waitForTimeout(150);await p.locator('#actas').screenshot({path:`g${w}.png`});await p.evaluate(()=>{document.documentElement.style.fontSize='24px';document.getElementById('actas').style.fontSize='24px'});await p.waitForTimeout(200);ok(w,'24px',!(await des()).length,await des());
await p.fill('#acta-fecha','');ok(w,'sin fecha',/Sin fecha/.test(await T('#acta-hoja')))}));await b.close();console.log(mal?'MAL '+mal:'TODO BIEN')})()
