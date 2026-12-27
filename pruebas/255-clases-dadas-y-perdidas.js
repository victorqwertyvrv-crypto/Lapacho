const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;
const ok=(w,c,m)=>{if(!c){mal++;console.log('MAL',w,m)}};
(async()=>{const b=await chromium.launch();await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,cs])=>{try{
const x=await b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs,acceptDownloads:true}),p=await x.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>ok(w,0,'error '+e.message));
await p.clock.install({time:new Date('2026-08-20T10:00:00')});await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
const T=s=>p.locator(s).first().innerText(),ev=(f,a)=>p.evaluate(f,a),n=s=>p.locator(s).count(),foco=()=>ev(()=>{const a=document.activeElement;return a.id||JSON.stringify({...a.dataset})||a.tagName}),click=s=>p.locator(s).first().click(),ver=f=>click(`.cla-dias [data-cla="ver:${f}"]`);
const ax=async q=>{await p.waitForTimeout(350);await ev(axe);const r=await ev(()=>axe.run('#cur-panel',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}));r.violations.forEach(v=>ok(w,0,q+' '+v.id+' '+v.nodes[0].html.slice(0,150)));ok(w,await ev(()=>{const d=$('micurso').querySelector('.lib-in');return d.scrollWidth<=d.clientWidth+1}),q+' ancho')};
const deshacer=()=>p.locator('#toast button').evaluate(e=>e.click()),E=()=>ev(()=>{const c=cursoSel(),e=cpEstado(c);return {d:e.dadas.map(x=>x.iso),p:e.perdidas.map(x=>x.iso+x.p.mot),s:e.sinReg.map(x=>x.iso),f:e.fuera.map(x=>x.iso),prev:e.prev,no:e.no.length}});
const ids=await ev(()=>{const D=cdatos(),mk=(o,h)=>{const c=cursoNuevo({materia:'fisica',ciclo:'2026',alumnos:['Prueba, Ana','Ficticio, Leo'],planes:[],...o});c.horario=h;D.cursos.push(c);return c};
const a=mk({curso:'3.º B',escuela:'Escuela Inventada',planes:['s1']},[{dia:2,ini:'07:30',fin:'08:50'},{dia:4,ini:'10:00',fin:'11:20'}]),b=mk({curso:'2.º A <b>x</b>',escuela:'Escuela Inventada'},[{dia:4,ini:'07:30',fin:'08:50'}]),c=mk({curso:'5.º C',escuela:'Colegio de Prueba'},[{dia:4,ini:'14:00'}]);mk({curso:'3.º B',escuela:'Escuela Inventada',ciclo:'2025'},[{dia:2,ini:'07:30',fin:'08:50'}]);
const P=cpPrevistas(a,2026).L.map(x=>x.iso).filter(f=>f>='2026-04-01'&&f<'2026-08-20');a.asis={};a.temas=[];a.agenda=[];P.forEach((f,i)=>{if(f<'2026-08-01'&&i%6!==3){const m={};a.alumnos.forEach(x=>m[x.id]='P');a.asis[f]=m;if(i%2)a.temas.push({id:'t'+i,f,tema:'Tema '+i})}});
a.temas.push({id:'tf',f:'2026-06-13',tema:'Recuperación'});D.sel=a.id;cguardar();
const f=foto();f.modo='secuencia';Object.assign(f.v,{tema:'La energía',curso:'3.º B',fecha:'2026-08-04',dias:'2,4',nclases:'5',institucion:'Escuela Inventada'});const L=libLeer();L.push({id:'s1',upd:1,data:f});libGuardar(L);
const G=leerLista(LEG_KEY,{});G.licencias=[{id:'l1',tipo:'Otra',desde:'2026-08-11',hasta:'2026-08-13',estado:'Pedida'}];localStorage.setItem(LEG_KEY,JSON.stringify(G));return [a.id,b.id,c.id]});
await ev(()=>abrirClasesCurso());await p.waitForSelector('.cla-anio');let R=await E();const ini=R;ok(w,R.s.length>10&&R.f.join()==='2026-06-13','base '+JSON.stringify(R).slice(0,300));ok(w,await n('.cla-dias [tabindex="0"]')===1,'un tab');await ax('inicio');if(process.env.V)await p.screenshot({path:`v255_${w}.png`,fullPage:false});
// licencia
ok(w,!(await n('[data-cla=lic]')),'sin botón lic');ok(w,R.p.length>=1&&R.p.every(x=>/licencia/.test(x)&&x>='2026-08-11'&&x<'2026-08-14')&&!R.s.some(x=>x>='2026-08-11'&&x<'2026-08-14')&&await ev(()=>!(cursoSel().perdidas||[]).length),'lic '+R.p);
// desde
await click('[data-cla^="desde:"]');R=await E();ok(w,R.prev<ini.prev&&R.s.length<ini.s.length&&!(await n('[data-cla^="desde:"]')),'desde');await deshacer();R=await E();ok(w,R.prev===ini.prev,'desde deshecho');await ev(()=>{cursoSel().clDesde='2026-04-01';cguardar();renderCurTab('clases')});const b1=await E();
// de a una
await click('[data-cla=rev]');ok(w,(await foco())==='cla-t','foco rev '+await foco());ok(w,(await ev(()=>CL.sel))===b1.s[0],'primera');await ax('una');await click('[data-cla="poner:ok"]');R=await E();ok(w,R.s.length===b1.s.length-1&&await ev(()=>CL.sel)===R.s[0]&&(await foco())==='cla-t','sigue');await click('[data-cla=saltar]');ok(w,await ev(()=>CL.sel)===R.s[1],'saltea');
// licencia sugerida
const lic=R.p[0].slice(0,10);await ver(lic);ok(w,/legajo/.test(await T('.cla-det'))&&await n('.cla-det [data-cla="poner:licencia"][aria-pressed=true]')===1,'sugerida');ok(w,/Planificado: La energía \(clase \d de 5\)/.test(await T('.cla-det')),'plan '+(await T('.cla-det')).slice(0,200));
// paro en todos
await ver('2026-08-06');await click('[data-cla="poner:paro"]');ok(w,/se perdió: paro/i.test(await p.locator('[data-cla="ver:2026-08-06"]').first().getAttribute('aria-label')),'etiqueta');ok(w,/2\.º A <b>x<\/b> y 5\.º C/.test(await T('.cla-j')),'juntos '+await T('.cla-det'));await ax('perdida');if(process.env.V)await p.locator('.cla-det').screenshot({path:`v255d_${w}.png`});
await p.fill('#cla-n','Paro <i>nacional</i>');await p.press('#cla-n','Tab');ok(w,await ev(()=>cursoSel().perdidas[0].n)==='Paro <i>nacional</i>','detalle');await click('[data-cla=juntos]');ok(w,await ev(i=>cdatos().cursos.filter(c=>i.includes(c.id)&&(c.perdidas||[]).some(x=>x.f==='2026-08-06'&&x.mot==='paro')).length,ids)===3,'tres');ok(w,!(await n('.cla-j')),'sin juntos');await deshacer();ok(w,await ev(i=>cdatos().cursos.filter(c=>(c.perdidas||[]).length).length,ids)===1,'deshace juntos');
// acto: solo la misma escuela
await click('[data-cla="poner:acto"]');R=await T('.cla-j');ok(w,/2\.º A/.test(R)&&!/5\.º C/.test(R),'acto '+R);ok(w,await ev(()=>cursoSel().perdidas[0].n)==='Paro <i>nacional</i>','detalle sigue');await click('[data-cla="poner:paro"]');
// hoy
await ver('2026-08-20');ok(w,/Se dio/.test(await T('.cla-det')),'hoy');let a0=await E();await click('[data-cla="poner:clima"]');R=await E();ok(w,R.p.includes('2026-08-20clima')&&R.prev===a0.prev+1,'hoy perdida');ok(w,/Se perdió: clima o edificio/.test(await ev(()=>htmlTuSemana())),'semana perdida');await click('[data-cla="poner:nada"]');R=await E();ok(w,R.prev===a0.prev,'hoy vuelve');
// dada -> marca y al revés
await ver(R.s[0]);const s0=R.s[0];await click('[data-cla="poner:ok"]');ok(w,/La marcaste/.test(await T('.cla-det')),'marcada');await ax('dada');await click('[data-cla="poner:nada"]');R=await E();ok(w,R.s[0]===s0,'nada');
await click('.cla-det [data-cla=tema]');await p.waitForTimeout(100);ok(w,await p.inputValue('#tm-f')===s0&&(await foco())==='tm-t','tema '+await foco());await ev(()=>setTab('cur','clases'));
// futura, feriado, fuera
R=await ev(()=>{const e=cpEstado(cursoSel());return [e.fut[0].iso,e.no[0].iso]});await ver(R[0]);await ax('futura');await ver(R[1]);ok(w,/No hubo clase/.test(await T('.cla-det')),'feriado');await ax('feriado');await ver('2026-06-13');ok(w,/fuera de tu horario/.test(await T('.cla-det')),'fuera');
// teclado
await p.locator('.cla-dias [tabindex="0"]').focus();const k0=await foco();await p.keyboard.press('ArrowRight');ok(w,(await foco())!==k0,'flecha');await p.keyboard.press('ArrowDown');ok(w,/2026-07/.test(await foco()),'abajo '+await foco());await p.keyboard.press('Enter');ok(w,(await foco())==='cla-t','enter');await click('[data-cla=cerrar]');ok(w,/ver:2026-07/.test(await foco()),'cerrar');
// mes y todas
if(await n('[data-cla^="mes:"]')){a0=await E();await click('[data-cla^="mes:"]');R=await E();ok(w,R.s.length<a0.s.length,'mes')}
// agregar
await p.locator('.cla-d summary',{hasText:'Agregar'}).click();await p.fill('#cp-f','2026-05-02');await p.selectOption('#cp-mot','acto');await click('[data-cla=agregar]');R=await E();ok(w,R.p.includes('2026-05-02acto'),'agregar');ok(w,/Quitar/.test(await T('.cla-det')),'quitar');await ev(()=>document.querySelectorAll('#cur-panel details').forEach(d=>{d.open=true}));await ax('todo abierto');
if(process.env.V){await ev(()=>{CL.sel='2026-08-06';renderCurTab('clases')});await p.locator('.cla').screenshot({path:'v255a_'+w+'.png'});}
// tu semana: tema del libro
R=await ev(()=>{const c=cursoSel();c.temas.push({id:'z',f:'2026-08-18',tema:'Tema del martes'});cguardar();return htmlTuSemana()});ok(w,/Tema del martes/.test(R),'tema semana');
// documentos
if(w===1280){await p.check('#cla-todos');for(const [s,f] of [['pdf','cl.pdf'],['docx','cl.docx']]){const [d]=await Promise.all([p.waitForEvent('download',{timeout:40000}),click(`[data-cla="baja:${s}"]`)]);await d.saveAs(f)}
R=await ev(()=>{const A={id:'c1',perdidas:[{f:'2026-05-05',mot:'paro'}],clasesOk:['2026-05-07']},B={id:'c1',perdidas:[{f:'2026-05-05',mot:'otro'},{f:'2026-05-07',mot:'otro'},{f:'2026-06-02',mot:'clima'}],clasesOk:['2026-05-05','2026-06-04']};gdMezclarCurso(A,B);return JSON.stringify([A.perdidas,A.clasesOk])});ok(w,R==='[[{"f":"2026-05-05","mot":"paro"},{"f":"2026-06-02","mot":"clima"}],["2026-05-07","2026-06-04"]]','mezcla '+R);console.log('ms',await ev(()=>{const t=performance.now();for(let i=0;i<10;i++)htmlClasesCurso(cursoSel());return (performance.now()-t)/10}))}
// otro curso, sin horario, ciclo viejo
await click(`[data-cla="curso:${ids[1]}"]`);ok(w,(await ev(()=>cursoSel().id))===ids[1]&&(await foco())==='cla-h','curso '+await foco());ok(w,/Todavía no hay asistencia/.test(await T('.cla-pend')),'sin nada');await ax('otro');
await click('[data-cla=todas]');R=await E();ok(w,!R.s.length&&!(await n('.cla-pend')),'todas');
await ev(()=>{const c=cdatos().cursos.find(c=>c.ciclo==='2025');cdatos().sel=c.id;renderCurTab('clases')});ok(w,/2025/.test(await T('#cur-panel')),'2025');
await ev(i=>{const c=cdatos().cursos.find(c=>c.id===i);c.horario=[];cdatos().sel=i;renderCurTab('clases')},ids[2]);ok(w,/Cargá el horario/.test(await T('#cur-panel')),'sin horario');
await ev(i=>{cdatos().sel=i;renderCurTab('clases')},ids[0]);await p.addStyleTag({content:'html{font-size:24px!important}#cur-panel *{font-size:max(1em,20px)}'});await ver('2026-08-06');ok(w,await ev(()=>{const d=$('micurso').querySelector('.lib-in');return d.scrollWidth<=d.clientWidth+1}),'24px');
}catch(e){ok(w,0,'corte '+e.message.slice(0,300))}}));console.log(mal?mal+' MAL':'TODO BIEN');await b.close()})()
