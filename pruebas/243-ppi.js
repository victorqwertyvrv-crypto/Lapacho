const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(w,n,v,x)=>{if(!v){mal++;console.log('MAL',w,n,JSON.stringify(x))}else if(w===390)console.log('ok',n)};
await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,c])=>{
const p=await(await b.newContext({viewport:{width:w,height:900},serviceWorkers:'block',bypassCSP:true,colorScheme:c,acceptDownloads:true})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>{mal++;console.log('Error',w,e.message)});
await p.addInitScript(()=>{window.webkitSpeechRecognition=window.webkitSpeechRecognition||function(){}});
await p.clock.setFixedTime(new Date('2027-05-12T10:00:00'));await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
const L='Material en formato accesible según lo que necesite: letra ampliada, apoyos visuales o lectura en voz alta.';
await p.evaluate(L=>{localStorage.setItem(PPI_KEY,JSON.stringify([{id:'p1',upd:1,config:['Seguimiento'],ctrl:{rev:'2027-05-20',fam:true},v:{est:'Ejemplo, <b>Bruno</b>',curso:'3.º B',escuela:'Escuela Inventada',apoyo:'Persona Inventada',ajustes:'- Consignas cortas\n- '+L},reg:[{id:'a',f:'2027-05-03',ap:[L.slice(0,58)+'…'],o:'Leyó solo.'}]},{id:'p2',upd:1,config:[],v:{est:'Muestra, Carla',curso:'3.º B'}}]));document.getElementById('btn-ppi').click()},L);await p.waitForTimeout(300);
const T=s=>p.locator(s).innerText(),G=()=>p.evaluate(()=>ppiLeer()),R=async()=>(await G()).find(x=>x.id==='p1').reg,F=()=>p.evaluate(()=>document.activeElement.id||document.activeElement.textContent);
ok(w,'encabezado',(await T('#ppi-cab')).includes('<b>Bruno</b> Ejemplo')&&/Revisión: jueves 20\/5/.test(await T('#ppi-cab')),await T('#ppi-cab'));
ok(w,'apoyo viejo reconocido',await p.locator('.pr-g tbody tr').count()===3&&/Material en formato accesible según lo que necesite\s+1 vez/.test(await T('.pr-g tbody tr:first-child')),await T('.pr-g'));
ok(w,'dato viejo intacto',(await R())[0].ap[0].endsWith('…'));
await p.click('#pr-add');ok(w,'vacío no registra',(await R()).length===1);
await p.click('[data-preg="1"]');await p.click('[data-preg="2"]');await p.click('[data-prres=medio]');await p.fill('#pr-o','Terminó la guía con ayuda.');
await p.click('[data-ppig="2"]>summary');await p.click('[data-ppicfg="Atención"]');ok(w,'no se pierde lo escrito',await p.inputValue('#pr-o')==='Terminó la guía con ayuda.'&&await p.locator('[data-preg][aria-pressed=true]').count()===2&&await p.locator('[data-preg]').count()===4);
await p.fill('#ppi-ajustes','Consignas cortas\n'+L+'\nTrabajo en parejas');await p.locator('#ppi-ajustes').blur();ok(w,'apoyo nuevo',await p.locator('[data-preg]').count()===5);
ok(w,'resumen sección',/^Falta poner los saberes y los acuerdos\.$/.test(await T('#ppi-r-2')),await T('#ppi-r-2'));
await p.fill('#pr-f','2027-06-01');await p.click('#pr-add');ok(w,'fecha futura',(await R()).length===1&&await F()==='pr-f');
await p.fill('#pr-f','2027-05-11');await p.click('#pr-add');let r=await R();ok(w,'registra',r.length===2&&r[1].r==='medio'&&r[1].ap.join()===['Consignas cortas',L.slice(0,-1)].join(),r);ok(w,'limpio',await p.inputValue('#pr-o')===''&&await p.inputValue('#pr-f')==='2027-05-12'&&await p.locator('#ppi-reg [aria-pressed=true]').count()===0);
ok(w,'grilla',await p.locator('.pr-g .pr-medio').count()===2&&await p.locator('.pr-g .pr-s').count()===1&&/2 veces/.test(await T('.pr-g')));
await p.click('.pr-todos>summary');await p.click('[data-pregver=a]');ok(w,'corregir abre',/Corregir un registro/.test(await T('.pr-alta'))&&await p.inputValue('#pr-o')==='Leyó solo.'&&await p.locator('[data-preg][aria-pressed=true]').count()===1);
await p.click('[data-prres=si]');await p.click('#pr-add');r=await R();ok(w,'corregido',r.length===2&&r[0].r==='si'&&r[0].ap[0]===L.slice(0,-1)&&r[0].id==='a',r);
await p.click('[data-pregver=a]');await p.click('#pr-no');ok(w,'cancelar',/Registrar los apoyos/.test(await T('.pr-alta')));
await p.click('[data-pregdel=a]');ok(w,'borra',(await R()).length===1);await p.click('#toast button');r=await R();ok(w,'deshace',r.length===2&&r[0].id==='a',r);
if(w===390){for(const[id,f]of[['#pr-doc','ppireg.docx'],['#ppi-word','ppi.docx'],['#ppi-pdf','ppi.pdf']]){const[d]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.click(id)]);await d.saveAs(f)}}
await p.click('#ppi-ver');ok(w,'vista',await p.locator('#ppi-prev .paper').isVisible());await p.click('#ppi-ver');
await p.click('[data-ppig="311"]>summary');await p.check('[data-ppi311=equipo]');ok(w,'control',await T('#ppi-r-311')==='2 de 4 controles.',await T('#ppi-r-311'));
await p.fill('#ppi-311-rev','2027-05-01');ok(w,'revisión pasada',/La revisión era el/.test(await T('#ppi-cab')));
await p.click('[data-ppiver=p2]');ok(w,'cambia',await F()==='Carla Muestra',await F());ok(w,'sin apoyos',/Propuesta curricular/.test(await T('.pr-alta')));
await p.click('#ppi-borrar');ok(w,'borra ppi',(await G()).length===1);await p.click('#toast button');ok(w,'deshace ppi',(await G()).map(x=>x.id).join()==='p1,p2');
await p.click('#ppi-nuevo');ok(w,'nuevo',await F()==='ppi-est'&&!await p.evaluate(()=>document.querySelector('.pr-alta').open));await p.fill('#ppi-est','Prueba, Ana');ok(w,'nombre al escribir',/Ana Prueba/.test(await T('#ppi-cab')));
await p.evaluate(()=>{const l=ppiLeer(),q=l.find(x=>x.id==='p1');for(let i=1;i<8;i++)q.reg.push({id:'z'+i,f:'2027-04-'+(10+i),ap:['Consignas cortas'],r:['si','no','medio'][i%3],o:'x'});ppiGuardar(l);state.ppiSel='p1';renderPPI();document.querySelectorAll('#ppi details').forEach(d=>d.open=true)});await p.waitForTimeout(300);
await p.click('[data-preg="0"]');ok(w,'seis columnas',await p.locator('.pr-g thead th').count()===6);
await p.evaluate(axe);const v=await p.evaluate(async()=>(await axe.run('#ppi',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>x.id+': '+x.nodes.slice(0,2).map(n=>n.html.slice(0,120)).join()));ok(w,'axe',!v.length,v);
const des=()=>p.evaluate(()=>{const d=document.getElementById('ppi'),r=d.getBoundingClientRect();return[...d.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&!e.closest('.sr-only')&&(q.right>r.right+1||q.left<r.left-1)}).map(e=>e.tagName+'.'+e.className).slice(0,4)});ok(w,'ancho',!(await des()).length,await des());
ok(w,'columna de apoyos',await p.evaluate(()=>document.querySelector('.pr-g tbody th').offsetWidth)>85,await p.evaluate(()=>document.querySelector('.pr-g tbody th').offsetWidth));
await p.setViewportSize({width:w,height:w>800?2000:3600});await p.waitForTimeout(150);await p.locator('#ppi').screenshot({path:`g${w}.png`});await p.evaluate(()=>{document.documentElement.style.fontSize='24px';document.getElementById('ppi').style.fontSize='24px'});await p.waitForTimeout(200);ok(w,'24px',!(await des()).length,await des())}));await b.close();console.log(mal?'MAL '+mal:'TODO BIEN')})()
