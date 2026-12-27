const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/curso-inventado.js');let mal=0;const only=process.env.W;
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'light'],[320,640,1,'dark'],[760,1000,1,'dark'],[1280,900,0,'light']].filter(x=>!only||x[0]==only).map(async([w,h,m,cs])=>{
let p;const ok=(t,x,d)=>{if(!x){mal++;console.log('MAL',w,t,d===undefined?'':JSON.stringify(d))}},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t),S=x=>p.screenshot({path:`v281_${w}_${x}.png`});
const hoy=async()=>{await E(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(400)};
const paso=k=>E(k=>{const x=document.querySelector(`[data-cie=${k}]`);return x?{ok:!!x.closest('.pri-ok'),t:x.innerText}:null},k);
const panel=()=>E(()=>$('cur-panel').innerText);
const axe=async s=>{await E(AX+';0');const v=await E(async s=>{const r=await axe.run(s,{rules:{'label-content-name-mismatch':{enabled:false},'heading-order':{enabled:true}}});return r.violations.map(x=>x.id+' '+x.nodes[0].target+' '+x.nodes[0].failureSummary.slice(0,140))},s);v.forEach(x=>ok('axe '+s,0,x));
 const q=await E(s=>{const o=[];if(document.documentElement.scrollWidth>innerWidth+1)o.push('desborda');document.querySelector(s).querySelectorAll('button').forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.height<28)o.push('chico '+x.textContent.slice(0,20)+r.height)});return o},s);ok('caja '+s,!q.length,q)};
try{
const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ok('error',0,e.message));
await p.clock.install({time:new Date('2026-09-07T10:00:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);await E(prep);await T(6000);await hoy();
ok('11 días antes no está',await E(()=>!$('pri')));
await p.clock.setSystemTime(new Date('2026-09-15T10:00:00'));await hoy();ok('título',await E(()=>/^Cierre del 2.º trimestre de 2.º A$/.test($('pri-t').innerText)));await S('a');await axe('#tudia');
ok('avisos sin repetir',await E(()=>{const A=avisosDelDia().filter(a=>!/copia de seguridad/.test(a.t));return A.length===1&&/estudiantes/.test(A[0].t)}),await E(()=>avisosDelDia().map(a=>a.t)));
await p.click('[data-cie=ent]');await T(300);ok('planilla avisa',/faltan cargar 2 de evaluaciones/.test(await panel()));await axe('#micurso');await S('b');
await p.click('#cur-panel [data-act=entr-ir][data-ev]');await T(300);ok('abre la evaluación',await E(()=>PNT.ev==='e4'&&state.tabs.cur==='notas'));
// notas
await hoy();await p.click('[data-cie=notas]');await T(300);await E(()=>{const c=cursoSel();[[3,'5'],[9,'8']].forEach(([i,v])=>{const x=document.querySelector(`[data-nota="${c.alumnos[i].id}|e4"]`)||[...document.querySelectorAll('.pnt-una [data-nota]')][i];x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))})});
await hoy();let r=await paso('notas');ok('notas listas',r.ok&&/integradora/.test(r.t),r);
// asistencia y temas
await p.click('[data-cie=asis]');await T(300);ok('asistencia del 2/9',await E(()=>state.tabs.cur==='asis'&&CUR.asisF==='2026-09-02'));
await E(()=>{const c=cursoSel();entrFalta(c,1);['2026-09-02','2026-09-07','2026-09-09','2026-09-14'].forEach(f=>{c.asis[f]={};c.alumnos.forEach(a=>c.asis[f][a.id]='P')});cguardar()});await hoy();await p.click('[data-cie=asis]');await T(300);ok('después, temas',await E(()=>state.tabs.cur==='temas'));
// recuperan
await hoy();await p.click('[data-cie=rec]');await T(300);ok('recuperan',await E(()=>state.tabs.cur==='cierre'&&document.activeElement.id==='cer-rec'));
await E(()=>{const c=cursoSel();[1,3,5,8].forEach(i=>{const x=$('rc-'+c.alumnos[i].id);x.value='MRUV';x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))})});ok('período de los contenidos',await E(()=>Object.values(cursoSel().recup).every(x=>x.p===1&&x.cont==='MRUV')));
ok('en otro período avisa',await E(()=>{const c=cursoSel(),a=c.alumnos[8];c.recup[a.id].p=0;renderCurTab('cierre');const t=/Los escribiste para el 1.er trimestre/.test($('cur-panel').textContent);c.recup[a.id].p=1;return t}));
await hoy();r=await paso('rec');ok('rec listo',r.ok&&/4 estudiantes/.test(r.t),r);
// familias
await p.click('[data-cie=fam]');await T(300);await E(()=>{const c=cursoSel();[1,3,5,8].forEach(i=>{famAbrir(c.alumnos[i].id,'wa','bajo');[...$('cur-panel').querySelectorAll('button')].find(x=>/Anotar que lo mandé/.test(x.textContent)).click()})});await T(300);await hoy();r=await paso('fam');ok('fam listo',r.ok,r);
await p.click('[data-cie=rec]');await T(300);ok('cierre dice el contacto',(await panel()).split('Contacto con la familia: 15/9').length===5);await S('c');await axe('#micurso');
// después del cierre
await p.clock.setSystemTime(new Date('2026-09-23T10:00:00'));await E(()=>{Object.assign(CUR,{per:null,entP:null,cierreP:null,famAid:''});lpGrafPer=null});await hoy();ok('cerró',/cerró el viernes 18/.test(await E(()=>$('pri').innerText)));
ok('trimestre que se trabaja',await E(()=>{const c=cursoSel();return perVer(c)===1&&periodoActual(c)===2&&famSenales(c,c.alumnos[8]).m.some(x=>/2.º trimestre/.test(x.t))}));
await E(()=>abrirMiCurso('notas'));ok('notas en el 2.º',await E(()=>CUR.per===1));
// ocultar y deshacer
await hoy();await p.click('[data-cie=no]');await T(200);ok('oculta',await E(()=>!$('pri')));ok('vuelven avisos',await E(()=>!cieCursos().length));await p.click('#toast button');await T(300);ok('deshace',await E(()=>!!$('pri')));
// dos cursos
await E(()=>{const d=cdatos(),x=JSON.parse(JSON.stringify(d.cursos[0]));x.id='cu2';x.curso='4.º B';d.cursos.push(x);cguardar()});await hoy();ok('dos cursos',await E(()=>document.querySelectorAll('.cie-c').length===2&&!document.querySelector('.cie-c[open]')));await p.click('.cie-c >> nth=1 >> summary');/* el aviso «toggle» llega en tiempo real, no con el reloj simulado */await p.waitForFunction(()=>CIE.ab.cu2);await hoy();ok('sigue abierto',await E(()=>document.querySelectorAll('.cie-c')[1].open));await S('d');await axe('#tudia');
await p.click('.cie-c >> nth=1 >> [data-cie=ent]');await T(300);ok('cambia de curso',await E(()=>cursoSel().id==='cu2'&&$('cur-sel').value==='cu2'));
await E(()=>{[...$('cur-panel').querySelectorAll('button')].find(x=>/Anotar la entrega/.test(x.textContent)).click()});await hoy();ok('entregado sale',await E(()=>/de 2.º A$/.test($('pri-t').innerText)));
// evaluación del trimestre nuevo
await E(()=>{const c=cdatos().cursos[0];c.evals.push({id:'e9',t:'Lección',f:'2026-09-23',p:2});cguardar()});ok('pasa al nuevo',await E(()=>perVer(cdatos().cursos[0])===2));
await p.clock.setSystemTime(new Date('2026-10-12T10:00:00'));await hoy();ok('a las tres semanas se va',await E(()=>!$('pri')));
}catch(e){ok('corte',0,e.message.slice(0,400))}}));await b.close();console.log(mal?'FALLAS '+mal:'TODO BIEN')})()
