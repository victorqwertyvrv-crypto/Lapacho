const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;
const ok=(w,c,m)=>{if(!c){mal++;console.log('MAL',w,m)}};
(async()=>{const b=await chromium.launch();for(const [w,cs] of [[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].filter(z=>!process.env.W||process.env.W.split(',').includes(String(z[0])))){try{
const x=await b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs,permissions:['clipboard-read','clipboard-write']}),p=await x.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>ok(w,0,'error '+e.message));p.on('dialog',d=>{d.accept()});
await p.clock.install({time:new Date('2026-08-20T08:20:00')});await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
const T=s=>p.locator(s).first().innerText(),ev=(f,a)=>p.evaluate(f,a),n=s=>p.locator(s).count(),foco=()=>ev(()=>{const a=document.activeElement;return a.id||JSON.stringify({...a.dataset})||a.tagName}),V=s=>p.inputValue(s);
const nt=()=>ev(()=>{const t=$('toast');if(t)t.hidden=true}),click=async s=>{await nt();await p.locator(s).first().click()},toastT=()=>ev(()=>$('toast').innerText);
const ax=async q=>{await p.waitForTimeout(350);await ev(axe);const r=await ev(()=>axe.run('#aula',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}));r.violations.filter(v=>!/region|landmark|heading-order|page-has/.test(v.id)).forEach(v=>ok(w,0,q+' '+v.id+' '+v.nodes[0].html.slice(0,170)));ok(w,await ev(()=>{const d=$('aula-panel');return d.scrollWidth<=d.clientWidth+1&&$('aula').scrollWidth<=$('aula').clientWidth+1}),q+' ancho')};
const foto=async q=>{if(process.env.V){await nt();await p.setViewportSize({width:w,height:3000});await p.waitForTimeout(250);await p.locator('#aula').first().screenshot({path:`v268${q}_${w}.png`});await p.setViewportSize({width:w,height:850})}};
const deshacer=()=>p.locator('#toast button').evaluate(e=>e.click());const baja=async s=>{const [d]=await Promise.all([p.waitForEvent('download',{timeout:15000}),click(s)]);return d};
await ev(()=>{const D=cdatos(),N=['Alfa, Ana','Beta <b>x</b>, Beto','Gama Fernández, Gabriela Soledad','Delta, Dana','Épsilon, Emi','Zeta, Zoe','Eta, Elio','Theta, Teo','Iota, Inés','Kappa, Kevin','Lambda, Luz','Mi, Mateo','Ni, Nora','Omega, Olga','Pi, Paz'];
const c=cursoNuevo({materia:'fisica',anio:'9',ciclo:'2026',escuela:'Escuela Inventada',planes:[],curso:'3.º B',alumnos:N});c.periodos=[{ini:'2026-03-02',fin:'2026-05-29'},{ini:'2026-06-01',fin:'2026-09-04'},{ini:'2026-09-07',fin:'2026-12-18'}];c.horario=[{dia:2,ini:'10:00',fin:'11:20'},{dia:4,ini:'08:00',fin:'09:20'}];D.cursos.push(c);window.A=c.alumnos.map(a=>a.id);
c.evals=[{id:'e0',t:'P1',f:'2026-04-10',p:0},{id:'e1',t:'Prueba',f:'2026-08-06',p:1},{id:'e2',t:'Informe',f:'2026-08-13',p:1}];A.forEach((a,i)=>{c.notas[a]={e0:'7'};if(i<13)Object.assign(c.notas[a],{e1:String(4+i%6),e2:'7.5'})});c.condCfg={...condCfgC(c),usar:true};c.cond=[{id:'k1',aid:A[0],tipo:'+',t:'Muestra avances',f:'2026-08-06',ts:1}];
['2026-08-18','2026-08-13','2026-08-06','2026-08-04','2026-07-30','2026-07-23'].forEach((f,j)=>{c.asis[f]={};A.forEach((a,i)=>{c.asis[f][a]=(i===1&&j<3)||(i===7&&j%2)||(i===9&&j===2)?'A':i===4&&!j?'T':'P'})});
c.planes=['s1'];c.planes.length&&(window.CID=c.id);
const s=$('tema');$('materia').value='fisica';$('anio').value='9';s.value='Leyes de Newton';['materia','anio','tema'].forEach(i=>{$(i).dispatchEvent(new Event('input',{bubbles:true}));$(i).dispatchEvent(new Event('change',{bubbles:true}))});const f=foto();Object.assign(f.v,{curso:'3.º B',fecha:'2026-08-20',tiempo:'80 minutos'});const L=libLeer();L.push({id:'s1',upd:1,data:f});libGuardar(L);D.sel=c.id;cguardar()});
const cur=()=>ev(()=>{const c=cdatos().cursos.find(x=>x.id===CID);return JSON.parse(JSON.stringify({asis:c.asis['2026-08-20']||{},cond:c.cond,temas:c.temas}))}),tab=t=>click(`#aula .aula-tabs [data-tab=${t}]`);
await ev(()=>abrirAula(CID));await p.waitForTimeout(250);
// La clase y el reloj
let r=await T('#aula-reloj');ok(w,/Queda 1 h de clase/.test(r)&&/9:20/.test(r),'reloj '+r);ok(w,await n('.aul-rb i')===3&&await n('.aul-rb .ya')===1&&await n('.aul-rb .fue')===1,'barra');
ok(w,await ev(()=>{const y=document.querySelector('.mom.ya').getBoundingClientRect(),P=$('aula-panel').getBoundingClientRect();return y.top>=P.top-2&&y.top<P.top+P.height*.7}),'va al momento');
ok(w,await n('.aul-av')===0,'sin aviso');await foto('a');await ax('clase');
await click('[data-aulapaso="0:0"]');await click('[data-aulapaso="1:0"]');
await click('.mom [data-atimer]');ok(w,/15:00/.test(await T('#aula-cab .tm-n')),'timer');
// Lista
await tab('lista');ok(w,await n('#aula-cab .timer')===1,'timer en lista');ok(w,/Todavía no tomaste lista/.test(await T('#as-res')),'res '+await T('#as-res'));
ok(w,await n('.aul-seg')===1&&/Venía de 3/.test(await T('.aul-seg')),'seguidas');ok(w,await n('.aula-lista>li')===15&&await n('.aula-lista b')===0,'lista');
const alto=await ev(()=>document.querySelectorAll('.aula-lista>li')[3].getBoundingClientRect().height);ok(w,alto<(w===320?125:80),'alto '+alto);
await foto('b');await ax('lista');
await click('#aul-todos button');ok(w,Object.keys((await cur()).asis).length===15&&/15 de 15 presentes/.test(await T('#as-res')),'todos '+await T('#as-res'));ok(w,await n('#aul-todos button')===0,'sin botón');
await deshacer();ok(w,!Object.keys((await cur()).asis).length&&/Todavía/.test(await T('#as-res')),'deshacer todos');
await click('.aula-lista li:nth-child(2) .ab-A');ok(w,/0 de 15 presentes. Ausente: Beta <b>x/.test(await T('#as-res')),'ausente '+await T('#as-res'));ok(w,/14 que faltan/.test(await T('#aul-todos')),'faltan 14');
await click('#aul-todos button');ok(w,/14 de 15/.test(await T('#as-res')),'14');await click('.aula-lista li:nth-child(1) .la-nom');ok(w,(await ev(()=>cursoSel().asis['2026-08-20'][A[0]]))==='A','nombre cicla');
// Conducta
if(w<=760){ok(w,!(await p.isVisible('.cq')),'cond oculta');await click('[data-aulq=cond]');ok(w,!(await p.isVisible('.ab')),'asis oculta')}
ok(w,await p.isVisible('.cq'),'cond visible');const an=(await cur()).cond.length;await click('.aula-lista li:nth-child(4) .cq.pos');ok(w,await n('#cq-pop .cchip')>=4,'pop');await foto('c');await ax('conducta');
await click('#cq-pop .cchip');let z=await cur();ok(w,z.cond.length===an+1&&z.cond.at(-1).f==='2026-08-20','anota');ok(w,/Hoy: 1 positiva/.test(await T('.aula-lista li:nth-child(4) .aul-k')),'marca hoy');ok(w,!(await n('#cq-pop'))&&/:\+/.test(await foco()),'foco cq '+await foco());
await click('.aula-lista li:nth-child(4) .cq.pos');ok(w,await n('#cq-pop [aria-pressed=true]')===1,'marcada');await click('#cq-pop .cchip');ok(w,(await cur()).cond.length===an,'saca');await deshacer();ok(w,(await cur()).cond.length===an+1,'deshace saca');
await click('.aula-lista li:nth-child(4) .cq.neg');await click('#cq-pop .linkbtn');ok(w,!(await n('#cq-pop')),'cerrar');if(w<=760)await click('[data-aulq=asis]');
// de a uno
await ev(()=>{delete cursoSel().asis['2026-08-20'];renderAula('lista')});await click('[data-uno=ini]');ok(w,/Después: Beta/.test(await T('.uno')),'después');await click('[data-uno=P]');ok(w,/Venía de 3/.test(await T('.uno-est')),'uno seguidas '+await T('.uno-est'));await foto('d');await ax('uno');await click('[data-uno=A]');await click('[data-uno=fin]');ok(w,/1 de 15 presentes/.test(await T('#as-res')),'uno res');
await click('#aul-todos button');
// Herramientas
await tab('herr');await click('[data-aact=azar]');const vis=new Set([await T('#azar')]);for(let i=0;i<13;i++){await click('[data-aact=azar]');vis.add(await T('#azar'))}ok(w,vis.size===14&&![...vis].some(x=>/^Beta/.test(x)),'azar sin repetir '+vis.size);ok(w,/salieron 14 de 14/.test(await T('#aul-azn')),'nota azar '+await T('#aul-azn'));const u=await T('#azar');await click('[data-aact=azar]');ok(w,await T('#azar')!==u,'no repite al volver');
await click('[data-aact=azar-ver]');ok(w,await n('.g-azar')===1,'azar grande');await p.waitForTimeout(500);await ev(()=>cerrarGrande());await p.waitForTimeout(400);
await click('[data-aact=grupos]');ok(w,await n('.grupos li')>=3&&await n('.aul-g span')===14,'grupos');await click('[data-aulmin="1"]');await foto('e');await ax('herr');
await p.clock.runFor(20000);ok(w,/0:(39|40)/.test(await T('.tm-n')),'corre '+await T('.tm-n'));await click('[data-aact=t-pausa]');const q0=await T('.tm-n');await p.clock.runFor(9000);ok(w,await T('.tm-n')===q0,'pausa');await click('[data-aact=t-pausa]');await p.clock.runFor(5000);ok(w,/0:3[45]/.test(await T('.tm-n')),'sigue '+await T('.tm-n'));
await p.clock.fastForward(50000);await p.clock.runFor(1500);ok(w,/0:00/.test(await T('.tm-n'))&&await n('[data-aact=t-mas]')===1,'fin sin atraso');await click('[data-aact=t-mas]');await p.clock.runFor(3000);ok(w,/0:5\d/.test(await T('.tm-n')),'más '+await T('.tm-n'));await click('[data-aact=t-grande]');ok(w,/0:5/.test(await T('#grande-timer')),'grande');await p.waitForTimeout(500);await ev(()=>cerrarGrande());await p.waitForTimeout(400);await click('[data-aact=t-fin]');ok(w,!(await n('.timer')),'quitar');
// Cierre
await tab('cierre');ok(w,/14 de 15 presentes/.test(await T('#aul-fin'))&&/Hiciste 2 de/.test(await T('#aul-fin'))&&/Falta guardar/.test(await T('#aul-fin')),'fin '+await T('#aul-fin'));
ok(w,!/anota su respuesta|pregunta$/.test(await V('#au-act'))&&(await V('#au-act')).length>20,'act '+await V('#au-act'));if(w===1280)console.log(await V('#au-act'));
await click('[data-aact=queda]');ok(w,/Queda para la próxima: /.test(await V('#au-obs')),'queda');ok(w,(await V('#au-obs')).length<480,'corto');if(w===1280)console.log(await V('#au-obs'));await click('[data-aval=bien]');await foto('f');await ax('cierre');
await tab('clase');await tab('cierre');ok(w,/Queda para/.test(await V('#au-obs'))&&await n('[data-aval=bien][aria-pressed=true]')===1,'borrador');
await click('#aula-cerrar');ok(w,/no se guardó/.test(await toastT()),'aviso al salir '+await toastT());await ev(()=>abrirAula(CID));await tab('cierre');ok(w,/Queda para/.test(await V('#au-obs')),'borrador al volver');
await click('[data-aact=guardar]');z=await cur();ok(w,z.temas.length===1&&z.temas[0].val==='bien'&&/Queda/.test(z.temas[0].obs),'guarda');ok(w,/está en el libro/.test(await T('#aul-fin'))&&/guardar/.test(await foco()),'estado '+await foco());await deshacer();ok(w,!(await cur()).temas.length&&/Queda/.test(await V('#au-obs')),'deshacer guarda');await click('[data-aact=guardar]');
await click('[data-aval=bien]');ok(w,/cambios sin guardar/.test(await T('#aul-fin')),'cambios');await click('[data-aact=guardar]');ok(w,(await cur()).temas[0].val==='','quita val');await click('#aula-cerrar');ok(w,!/no se guardó/.test(await toastT())||await ev(()=>$('toast').hidden),'sin aviso');
// otro curso: no hereda
await ev(()=>{const D=cdatos(),c=cursoNuevo({materia:'fisica',anio:'9',ciclo:'2026',escuela:'',planes:[],curso:'1.º A',alumnos:['Uno, U']});D.cursos.push(c);window.C2=c.id;return abrirAula(c.id)});ok(w,!(await T('#aula-reloj')).trim(),'sin horario sin reloj');await tab('cierre');ok(w,!(await n('[data-aval][aria-pressed=true]'))&&!(await V('#au-obs')),'no hereda');await ev(()=>{$('au-tema').value='';$('au-act').value=''});await click('[data-aact=guardar]');ok(w,/Escribí el tema/.test(await toastT()),'vacío');await click('#aula-cerrar');
// terminó la clase
await p.clock.setFixedTime(new Date('2026-08-20T09:30:00'));await ev(()=>{cdatos().cursos.find(c=>c.id===CID).temas=[];return abrirAula(CID)});ok(w,/terminó a las 9:20/.test(await T('#aula-reloj')),'terminó');await click('#aula-reloj [data-aulir]');ok(w,await ev(()=>AULA.tab)==='cierre'&&/cierre/.test(await foco()),'ir cierre');
await p.clock.setFixedTime(new Date('2026-08-20T07:30:00'));await ev(()=>{renderAula('clase')});ok(w,/Empieza a las 8:00, en 30 min/.test(await T('#aula-reloj')),'empieza '+await T('#aula-reloj'));
// planificación más larga y sin fecha de hoy
await ev(()=>{const L=libLeer(),e=L.find(x=>x.id==='s1');e.data.v.tiempo='120 minutos';e.data.v.fecha='2026-08-13';libGuardar(L);renderAula('clase')});ok(w,await n('.aul-av')===2&&/40 min más/.test((await p.locator('.aul-av').allInnerTexts()).join()),'avisos');
await tab('lista');await p.addStyleTag({content:'#aula *{font-size:max(1em,20px)!important}'});for(const t of ['clase','lista','herr','cierre']){await tab(t);ok(w,await ev(()=>{const d=$('aula-panel');return d.scrollWidth<=d.clientWidth+1}),'20px '+t+' '+await ev(()=>{const P=$('aula-panel').getBoundingClientRect();return [...$('aula-panel').querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>P.right+1).slice(0,3).map(e=>e.outerHTML.slice(0,90)).join(' | ')}))}
await x.close()}catch(e){ok(w,0,'corte '+e.message.slice(0,300)+(e.stack.match(/t268.js:\d+:\d+/)||''))}}console.log(mal?mal+' MAL':'TODO BIEN');await b.close()})()
