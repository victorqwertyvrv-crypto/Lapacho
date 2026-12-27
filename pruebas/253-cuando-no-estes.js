const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;
const ok=(w,c,m)=>{if(!c){mal++;console.log('MAL',w,m)}};const W=[390,320,1280,760];
(async()=>{const b=await chromium.launch();await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,cs])=>{try{
const x=await b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs,acceptDownloads:true,permissions:['clipboard-read','clipboard-write']}),p=await x.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>ok(w,0,'error '+e.message));
await p.clock.install({time:new Date('2026-08-18T10:00:00')});await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);const I=W.indexOf(w);
const T=s=>p.locator(s).first().innerText(),ev=(f,a)=>p.evaluate(f,a),n=s=>p.locator(s).count(),foco=()=>ev(()=>{const a=document.activeElement;return a.id||a.tagName});
const ax=async n=>{await p.waitForTimeout(350);await ev(axe);const r=await ev(()=>axe.run('#ausdlg',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}));r.violations.forEach(v=>ok(w,0,n+' '+v.id+' '+v.nodes[0].html.slice(0,150)));ok(w,await ev(()=>{const d=$('ausdlg');return d.scrollWidth<=d.clientWidth+1}),n+' ancho')};
// sin cursos y con el ejemplo
await ev(()=>abrirAus());let R=await T('#aus-cursos');ok(w,/Escribí el tema/.test(R)&&!/Newton/.test(R),'ejemplo '+R.slice(0,200));await ax('vacio');
await p.fill('[data-ausf=otro]','La presión');await p.waitForTimeout(500);ok(w,/«La presión»/.test(await T('#aus-cursos summary'))&&await n('#aus-res [data-aus=todo]')===1,'suelto');await ev(()=>{cerrarDialogo('ausdlg');AUS.por={}});
// cursos
await ev(()=>{const s=(k,v)=>{$(k).value=v;$(k).dispatchEvent(new Event('input',{bubbles:true}));$(k).dispatchEvent(new Event('change',{bubbles:true}))};s('tema','La energía');s('curso','3.º B')});await p.waitForTimeout(700);
await ev(()=>{const m=val('materia'),D=cdatos(),mk=(o,h)=>{const c=cursoNuevo({materia:m,ciclo:'2026',alumnos:['Prueba, Ana','Ficticio, Leo','Inventado, Sol'],planes:[],...o});c.horario=h;D.cursos.push(c);return c};
mk({curso:'3.º B',escuela:'Escuela Inventada'},[{dia:3,ini:'07:30',fin:'08:50'},{dia:5,ini:'10:00',fin:'11:20'}]);
mk({curso:'2.º A',escuela:'Escuela Inventada'},[{dia:3,ini:'09:00',fin:'09:40'}]);
mk({curso:'5.º C',escuela:'Colegio de Prueba'},[{dia:3,ini:'14:00',fin:'14:40'},{dia:3,ini:'16:00',fin:'16:40'}]);
mk({curso:'1.º D <b>x</b>',escuela:'Colegio de Prueba'},[]);mk({curso:'3.º B',escuela:'Escuela Inventada',ciclo:'2025'},[{dia:3,ini:'07:30',fin:'08:50'}]);cguardar();save();
setTimeout(()=>{},0)});
await ev(()=>abrirAus());await p.waitForTimeout(200);ok(w,await n('#aus-curso option')===4,'cursos del año '+await n('#aus-curso option'));ok(w,(await p.inputValue('#aus-f'))==='2026-08-19','fecha '+await p.inputValue('#aus-f'));
R=await T('#aus-cursos');ok(w,/07:30 a 08:50/.test(R)&&/07:30 Para empezar/.test(R.replace(/\s+/g,' '))&&!/Respondé antes de/.test(R),'reloj');await ax('una');
if(w!==760)await p.setViewportSize({width:w,height:w<600?3000:2100});await p.waitForTimeout(200);await p.locator('#ausdlg').screenshot({path:`k${I}.png`});
// un día
await p.click('[data-ausm=dia]');ok(w,(await foco())==='aus-m-dia','foco modo '+await foco());R=await p.locator('#aus-cursos summary').allInnerTexts();ok(w,R.length===3&&/3\.º B/.test(R[0])&&/2\.º A/.test(R[1])&&/5\.º C/.test(R[2])&&/de 14:00 a 14:40 y de 16:00 a 16:40/.test(R[2]),'dia '+R.join('|'));
ok(w,await n('.aus-esc')===2,'escuelas');
R=await ev(()=>AUS.R.X.map(x=>[x.c.curso,x.bloques[0]&&x.bloques[0].min,x.bloques[0]&&x.bloques[0].sub.filter(s=>/^\d/.test(s.h)).length,x.F.origen]));ok(w,R[0][1]===80&&R[1][1]===40&&R[2][1]===80&&R[1][2]<R[0][2],'minutos '+JSON.stringify(R));
ok(w,!(await n('#aus-cursos summary b b')),'escape');
await p.selectOption('#aus-sumar',{index:1});await p.waitForTimeout(150);ok(w,await n('#aus-cursos [data-ausd]')===4,'sumar');await p.locator('[data-ausoff]:visible').last().click();ok(w,await n('#aus-cursos [data-ausd]')===3,'sacar');
for(const s of await p.locator('#aus-res [data-ausd]').all())await s.evaluate(e=>e.open=true);await p.waitForTimeout(300);await ax('dia');await p.locator('#ausdlg').screenshot({path:`d${I}.png`});
await p.locator('[data-aus=copiar]').first().click();await p.waitForTimeout(200);const msg=await ev(()=>navigator.clipboard.readText());ok(w,/- 3\.º B, .*de 07:30 a 08:50: 5 copias/.test(msg)&&!/5\.º C/.test(msg),'mensaje '+msg);if(w===1280)console.log(msg);
ok(w,await ev(()=>cdatos().cursos.filter(c=>(c.ausencias||[]).length).length)===2,'registra 2');ok(w,/3\.º B y 2\.º A: mañana no estás/.test(await ev(()=>avisosAusencia().map(a=>a.t).join())),'aviso '+await ev(()=>avisosAusencia().map(a=>a.t).join()));
await p.locator('#aus-msg-0').fill('hola');ok(w,/text=hola$/.test(await p.locator('[data-auswa="0"]').getAttribute('href')),'wa');
if(w===1280){for(const [s,f] of [['[data-aus=todo][data-k="0"]','au.pdf'],['[data-aus=zip][data-k="0"]','au.zip'],['[data-aus=docx][data-k=resp]','re.docx']]){const [d]=await Promise.all([p.waitForEvent('download',{timeout:40000}),p.click(s)]);await d.saveAs(f);console.log(d.suggestedFilename())}
 if(await ev(()=>!!document.querySelector('#toast')))0}
// asueto en una escuela
await ev(()=>{prefSet('diasEsc',[{id:'z',d:'2026-08-19',k:'sinclase',t:'Desinfección',e:['Escuela Inventada']}])});await ev(()=>renderAus());R=await ev(()=>AUS.R.X.map(x=>x.c.curso).join());ok(w,R==='5.º C','asueto '+R);await ev(()=>{prefSet('diasEsc',[])});
// varios
await p.click('[data-ausm=varios]');R=await ev(()=>[AUS.h,...AUS.R.X.map(x=>x.c.curso+x.bloques.length+x.fechas.join())]);ok(w,R[0]==='2026-08-25'&&R[1]==='3.º B22026-08-19,2026-08-21','varios '+R.join('|'));
await p.fill('#aus-h','2026-12-01');await p.waitForTimeout(200);ok(w,/primeras 10/.test(await T('#aus-av'))&&await ev(()=>Math.max(...AUS.R.X.map(x=>x.bloques.length)))===10,'tope');R=await ev(()=>AUS.R.X[0].bloques.map(b=>b.sub.find(s=>/^4\./.test(s.h)).h).join('|')+AUS.R.X[0].bloques.slice(-3).map(b=>b.sub.map(s=>s.h).find(h=>/cuadro con dos|cuatro preguntas|Un compañero faltó|mapa conceptual/.test(h))).join('|'));if(w===1280)console.log(R.slice(-420));await ax('varios');
// volver
await p.clock.setSystemTime(new Date('2026-08-20T10:00:00'));await ev(()=>{cerrarDialogo('ausdlg');abrirAus({cid:cdatos().cursos[0].id,lista:true})});await p.waitForTimeout(200);ok(w,await n('#aus-pend .aus-dj')===2&&(await foco())==='H3','retomar '+await foco());await ax('retomar');await p.locator('#aus-pend').screenshot({path:`r${I}.png`});
await p.locator('[data-auslib]').first().click();ok(w,await ev(()=>cdatos().cursos.filter(c=>(c.temas||[]).some(t=>t.f==='2026-08-19')).length)===1,'libro');await p.locator('#toast button').evaluate(e=>e.click());ok(w,await ev(()=>cdatos().cursos.every(c=>!(c.temas||[]).length)),'deshacer libro');
await p.locator('[data-ausdel]').first().click();ok(w,await n('#aus-pend .aus-dj')===1,'quita');await p.locator('#toast button').evaluate(e=>e.click());ok(w,await n('#aus-pend .aus-dj')===2,'vuelve');await p.locator('[data-ausok]').first().click();ok(w,await n('#aus-pend .aus-dj')===1&&await n('#aus-otras .aus-dj')===1,'revisada');
// desde licencias
await ev(()=>{cerrarDialogo('ausdlg');abrirAus({desde:'2026-08-24',hasta:'2026-08-28'})});R=await ev(()=>[AUS.modo,AUS.f,AUS.h,AUS.R.X.length].join());ok(w,R==='varios,2026-08-24,2026-08-28,3','licencia '+R);
// secuencia por fecha
await ev(()=>{const f=foto();f.modo='secuencia';Object.assign(f.v,{curso:'2.º A',fecha:'2026-08-19',dias:'3',nclases:'4',tema:'La energía',sc1_t:'Uno',sc2_t:'Energía cinética',sc3_t:'Energía potencial',sc4_t:'Repaso'});const L=libLeer();L.push({id:'sec1',upd:1,data:f});libGuardar(L);cdatos().cursos.find(c=>c.curso==='2.º A').planes=['sec1'];renderAus()});
R=await ev(()=>{const x=AUS.R.X.find(x=>x.c.curso==='2.º A');return x.desde+x.bloques[0].t+x.F.origen});ok(w,R==='autoEnergía cinéticaguardada','secuencia '+R);
// letra grande
await p.setViewportSize({width:w,height:850});await p.addStyleTag({content:'html{font-size:24px!important}#ausdlg *{font-size:max(1em,20px)}'});ok(w,await ev(()=>{const d=$('ausdlg');return d.scrollWidth<=d.clientWidth+1}),'24px');
}catch(e){ok(w,0,'corte '+e.message.slice(0,400))}}));console.log(mal?mal+' MAL':'TODO BIEN');await b.close()})()
