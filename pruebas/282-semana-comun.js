const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/dos-cursos-inventados.js');let mal=0;const only=process.env.W;
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'light'],[320,640,1,'dark'],[760,1000,1,'dark'],[1280,900,0,'light']].filter(x=>!only||x[0]==only).map(async([w,h,m,cs])=>{
let p;const ok=(t,x,d)=>{if(!x){mal++;console.log('MAL',w,t,d===undefined?'':JSON.stringify(d))}},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t),S=x=>p.screenshot({path:`v282_${w}_${x}.png`});
const hoy=async()=>{await E(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(400)};
const tx=s=>E(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' '):''},s);const ir=async d=>{await p.clock.setSystemTime(new Date(d));await T(400);await hoy()};const aula=async()=>{await p.locator('#tudia [data-aula]').first().click();await T(500)};
const axe=async s=>{await E(AX+';0');const v=await E(async s=>{const r=await axe.run(s,{rules:{'label-content-name-mismatch':{enabled:false},'heading-order':{enabled:true}}});return r.violations.map(x=>x.id+' '+x.nodes[0].target+' '+x.nodes[0].failureSummary.slice(0,140))},s);v.forEach(x=>ok('axe '+s,0,x));
 const q=await E(s=>{const o=[];if(document.documentElement.scrollWidth>innerWidth+1)o.push('desborda');document.querySelector(s).querySelectorAll('button').forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.height<28)o.push('chico '+x.textContent.slice(0,20)+r.height)});return o},s);ok('caja '+s,!q.length,q)};
try{
const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ok('error',0,e.message));
await p.clock.install({time:new Date('2026-08-09T18:00:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);const ids=await E(prep);await T(5000);await hoy();
ok('una falta no pasa el límite',await E(()=>!avisosDelDia().some(a=>/límite/.test(a.t))&&cdatos().cursos.every(c=>c.alumnos.every(a=>!asisResumen(c,a.id).alerta))));
ok('dos sí',await E(()=>{const c=JSON.parse(JSON.stringify(cdatos().cursos[0]));const a=c.alumnos[4].id;Object.values(c.asis).slice(0,2).forEach(x=>x[a]='A');return asisResumen(c,a).alerta}));
ok('nota semana',/Falta planificar las 4 clases/.test(await E(()=>document.querySelector('.lsem-cab').innerText)));
// planificar el lunes
await E(()=>document.querySelector('[data-lsem=nueva][data-iso="2026-08-10"]').click());await T(900);await p.waitForTimeout(1300);await S('a');
let r=await E(()=>{const t=$('tema').getBoundingClientRect(),a=$('tema-antes').getBoundingClientRect(),x=$('toast').getBoundingClientRect(),o=!$('toast').classList.contains('show')&&0;return {f:document.activeElement.id,t:$('tema-antes').innerText,tapa:x.height>0&&x.top<t.bottom&&x.bottom>t.top&&x.left<t.right&&x.right>t.left,b:t.bottom,h:innerHeight}});
ok('foco y clase anterior',r.f==='tema'&&/La clase anterior, el .*5\/8, fue «Fuerzas/.test(r.t)&&/Seguir con ese tema/.test(r.t),r);ok('el aviso no tapa el tema',!r.tapa,r);
await p.click('[data-temaant]');await T(1500);r=await E(()=>[val('tema'),$('tema-antes').innerText]);ok('sigue el tema',/^Fuerzas/.test(r[0])&&!/Seguir/.test(r[1]),r);
await p.fill('#tema','Leyes de Newton');await p.press('#tema','Tab');await T(1500);ok('no va al documento',await E(()=>!/La clase anterior, el/.test(docText())));
// martes sin planificar
await ir('2026-08-11T14:05:00');r=await tx('#tudia');ok('hoy sin planificar',/Sin planificar/.test(r)&&await E(()=>!!document.querySelector('.td-rama [data-lsem=nueva]')),r.slice(0,300));await S('b');await axe('#tudia');
await aula();r=await E(()=>[$('aula-panel').innerText,AULA.planId]);ok('aula vacía',/no está planificada/.test(r[0])&&r[1]===''&&!/colectivo/.test(r[0]),r);await S('c');await axe('#aula');
await p.click('#aula [data-tab=cierre]');ok('cierre vacío',await E(()=>!$('au-tema').value&&!$('au-act').value));
await p.click('#aula [data-tab=clase]');await p.click('[data-aact=planear]');await T(300);ok('planificar desde el aula',await E(()=>$('aula').hidden&&val('curso')==='4.º B'&&val('fecha')==='2026-08-11'&&val('tiempo')==='80 minutos'));await p.fill('#tema','Trabajo y potencia');await p.press('#tema','Tab');await T(1500);
await hoy();ok('tema en hoy',/Trabajo y potencia/.test(await tx('.td-rama')));await aula();ok('aula con plan',/Inicio/.test(await tx('#aula-panel')));await E(()=>cerrarAula());
// lunes: dejar pasos sin hacer
await ir('2026-08-10T08:10:00');await aula();await E(()=>[...document.querySelectorAll('[data-aulapaso]')].slice(0,3).forEach(x=>x.click()));await p.click('#aula [data-tab=cierre]');await p.click('[data-aact=queda]');await p.click('[data-aact=guardar]');await T(300);await E(()=>cerrarAula());
await ir('2026-08-10T10:00:00');r=await tx('.td-rama');ok('terminó con tema',/Terminó/.test(r)&&/Leyes de Newton/.test(r)&&!/Falta anotar/.test(r),r);
// miércoles
await ir('2026-08-12T08:05:00');ok('aviso de ayer',await E(()=>avisosDelDia().some(a=>a.t==='En 4.º B faltan la lista y el tema del 11/8.')&&avisosDelDia().some(a=>a.t==='En 2.º A falta la lista del 10/8.')),await E(()=>avisosDelDia().map(a=>a.t)));
await p.click('[data-tdact="falta:asis:2026-08-11"]');await T(300);ok('va a la lista',await E(()=>state.tabs.cur==='asis'&&CUR.asisF==='2026-08-11'&&cursoSel().curso==='4.º B'));
await E(()=>{const c=cursoSel();c.asis['2026-08-11']={};c.alumnos.forEach(a=>c.asis['2026-08-11'][a.id]='P');cguardar()});await hoy();await p.click('[data-tdact="falta:temas:2026-08-11"]');await T(300);ok('va al tema',await E(()=>state.tabs.cur==='temas'&&LDT.sel==='f:2026-08-11'));
await hoy();await aula();r=await tx('#aula-panel');ok('quedó del lunes',/Quedó de la clase del 10\/8/.test(r)&&/Seguir con «Leyes de Newton», del 10\/8/.test(r)&&/Sin planificación para hoy/.test(await E(()=>$('aula-panel').querySelector('select').selectedOptions[0].text)),r);await S('d');await axe('#aula');
await p.click('[data-aact=seguir]');await T(200);ok('sigue con la anterior',await E(()=>/Inicio/.test($('aula-panel').innerText)&&planAula().v.tema==='Leyes de Newton'));await p.click('#aula [data-tab=cierre]');ok('cierre con ese tema',await E(()=>$('au-tema').value==='Leyes de Newton'));await E(()=>cerrarAula());
await E(()=>{const c=cdatos().cursos[0];lsemNueva(c,'2026-08-12','08:00')});await T(300);ok('quedó, al planificar',/Quedó: /.test(await tx('#tema-antes')));await S('e');await axe('#tema-antes');
await ir('2026-08-12T10:00:00');ok('terminó sin tema',/Falta anotar el tema/.test(await tx('.td-rama')));await S('f');await p.click('[data-tdtema]');await T(300);ok('anotar el tema',await E(()=>state.tabs.cur==='temas'&&LDT.sel==='f:2026-08-12'));
}catch(e){ok('corte',0,e.message.slice(0,400))}}));await b.close();console.log(mal?'FALLAS '+mal:'TODO BIEN')})()
