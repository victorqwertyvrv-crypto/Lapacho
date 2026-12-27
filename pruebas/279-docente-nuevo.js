const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;const only=process.env.W;
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'light'],[320,640,1,'dark'],[760,1000,1,'dark'],[1280,850,0,'light']].filter(x=>!only||x[0]==only).map(async([w,h,m,cs])=>{
const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});await c.addInitScript(()=>Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false}));const p=await c.newPage();p.setDefaultTimeout(4000);
const ok=(n,x,d)=>{if(!x){mal++;console.log('MAL',w,n,d===undefined?'':JSON.stringify(d))}};const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t),S=n=>p.screenshot({path:`v279_${w}_${n}.png`});
p.on('pageerror',e=>ok('error',0,e.message));
const axe=async s=>{await E(AX+';0');const v=await E(async s=>{const r=await axe.run(s,{rules:{'heading-order':{enabled:true}}});return r.violations.map(x=>x.id+' '+x.nodes[0].target+' '+x.nodes[0].failureSummary.slice(0,140))},s);v.forEach(x=>ok('axe '+s,0,x));
 const q=await E(s=>{const B=document.querySelector(s),o=[];if(document.documentElement.scrollWidth>innerWidth+1)o.push('desborda '+document.documentElement.scrollWidth);B.querySelectorAll('button').forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.height<28)o.push('chico '+x.textContent.slice(0,20)+r.height)});return o},s);ok('caja '+s,!q.length,q)};
try{
await p.goto('http://localhost:8803/index.html');await W(2200);
let r=await E(()=>({d:$('bienv').open,t:$('bienv').innerText,nov:$('nov').hidden}));ok('inicio',r.d&&/Por dónde querés empezar/.test(r.t),r);await S('a');await axe('#bienv');
await p.click('[data-bv=next]');ok('recorrido',await E(()=>/1 de 3/.test($('bienv').innerText)&&document.activeElement.classList.contains('bv-tit')));await p.click('[data-bv=next]');await p.click('[data-bv=next]');await p.click('[data-bv=fin]');ok('vuelve',await E(()=>/Por dónde/.test(document.activeElement.textContent)));
await p.click('[data-bv=fin]');await W(300);ok('cerró',await E(()=>!document.querySelector('dialog[open]')&&!!localStorage.getItem('planificador-novedades-visto')));
r=await E(()=>({n:document.querySelectorAll('#pri li').length,ok:document.querySelectorAll('#pri .pri-ok').length,rap:[...document.querySelectorAll('#tudia .td-rap,.pn-kpis')].filter(x=>x.getClientRects().length).map(x=>x.className)}));ok('pasos',r.n===3&&!r.ok&&!r.rap.length,r);await S('b');await axe('#tudia');
await p.click('[data-pri=plan]');await W(400);ok('form corto',await E(()=>document.activeElement.id==='pu-materia'),await E(()=>document.activeElement.id));await S('c');
// el botón de siempre también lleva ahí
if(!m){await p.click('#btn-nueva');await W(300);ok('nueva→corto',await E(()=>document.activeElement.id==='pu-materia'&&state.example))}
await p.selectOption('#pu-materia','fisica');await p.selectOption('#pu-anio','8');await p.fill('#pu-tema','Leyes de Newton');await p.click('#empezar');await W(1500);
r=await E(()=>({iw:innerWidth,sw:document.documentElement.scrollWidth,t:$('toast').textContent,tono:$('toast').dataset.tono,tema:val('tema'),alto:$('toast').offsetHeight}));ok('armada',r.iw===w&&r.sw<=w&&r.tema==='Leyes de Newton',r);await S('d');
await E(()=>{if(document.querySelector('.app.nav-app'))irSeccion('hoy');else irDesk('inicio')});await W(500);
r=await E(()=>({ok:[...document.querySelectorAll('#pri .pri-ok b')].map(x=>x.textContent),av:($('tudia').querySelector('.td-av')||{innerText:''}).innerText,rap:!!$('tudia').querySelector('.td-rap').getClientRects().length}));ok('paso 1 hecho',r.ok.length===1&&/Newton/.test(r.ok[0])&&!/copia de seg/.test(r.av)&&r.rap,r);await S('e');
await p.click('[data-pri=abrir]');await W(300);ok('abre',await E(()=>(document.querySelector('.app').dataset.sec==='plan'||document.querySelector('.app').dataset.dsec==='plan')&&val('tema')==='Leyes de Newton'));
await E(()=>{if(document.querySelector('.app.nav-app'))irSeccion('hoy');else irDesk('inicio')});await W(300);
await p.click('#tudia [data-rap=asis]');await W(500);ok('asistencia sin curso → crear',await E(()=>$('micurso').open&&!!$('cf-curso')));
await E(()=>$('micurso').querySelector('[data-act=cfg-guardar]').click());await W(100);ok('tono aviso',await E(()=>$('toast').dataset.tono==='aviso'),await E(()=>$('toast').textContent));
await p.fill('#cf-curso','2.º A');await E(()=>$('micurso').querySelector('[data-act=cfg-guardar]').click());await W(600);await E(()=>{$('micurso').close();renderTuDia()});await W(300);
ok('sin lista',await E(()=>/Cargá la lista de 2\.º A/.test($('pri').innerText)&&/Cargá tu horario/.test($('tudia').innerText)),await E(()=>$('tudia').innerText));
await p.click('[data-pri=lista]');await W(600);ok('lista abierta',await E(()=>$('micurso').querySelector('[data-cfd=lista]').open));
await p.fill('#cf-lista','Luna, Ana\nPaz, Beto');await E(()=>$('micurso').querySelector('[data-act=cfg-guardar]').click());await W(600);await E(()=>{$('micurso').close();renderTuDia()});await W(200);
ok('2 hechos',await E(()=>document.querySelectorAll('#pri .pri-ok').length===2&&/2 estudiantes/.test($('pri').innerText)));await S('f');await axe('#tudia');
await p.click('#tudia [data-pri=hor]');await W(600);ok('horario',await E(()=>$('micurso').querySelector('[data-cfd=hor]').open));await E(()=>$('micurso').close());
await p.click('[data-pri=copia]');await W(400);ok('copia',await E(()=>$('respaldo').open));await E(()=>$('respaldo').close());
await p.click('[data-pri=no]');ok('ocultar',await E(()=>!$('pri')));await p.click('#toast button');await W(100);ok('deshacer',await E(()=>!!$('pri')));
await E(()=>{prefSet('respaldo',Date.now());renderTuDia()});ok('completo',await E(()=>!$('pri')&&!document.querySelector('.pri-nada')));
// instalar
await E(()=>{prefSet('respaldo',0);renderTuDia();const e=new Event('beforeinstallprompt');e.prompt=async()=>{};e.userChoice=Promise.resolve({outcome:'dismissed'});dispatchEvent(e)});ok('instalar',await E(()=>!$('pri').querySelector('[data-lprec]').hidden));await E(()=>renderTuDia());ok('instalar sigue',await E(()=>!$('pri').querySelector('[data-lprec]').hidden));
await p.reload();await W(2200);r=await E(()=>({d:[...document.querySelectorAll('dialog[open]')].map(x=>x.id),nov:$('nov').hidden}));ok('no repite',!r.d.length&&r.nov,r);
// recorrido desde Ayuda
await E(()=>$('btn-recorrido').click());await W(200);ok('desde ayuda',await E(()=>/1 de 3/.test($('bienv').innerText)&&!!$('bienv').querySelector('[data-bv=saltar]')));await E(()=>$('bienv').close());
r=await E(async()=>{toast('Probando',{label:'Deshacer',fn(){}});await new Promise(r=>setTimeout(r,400));const t=$('toast'),q=t.getBoundingClientRect(),b=t.querySelector('button').getBoundingClientRect();return [!!document.elementFromPoint(q.left+6,q.top+q.height/2).closest('#toast'),!!document.elementFromPoint(b.left+b.width/2,b.top+b.height/2).closest('#toast')]});ok('toque',!r[0]&&r[1],r);
// A4
r=await E(async()=>{const p=libLeer()[0];cargarPlan(p,p.id);await abrirVistaA4();await Promise.all($('a4dlg').getAnimations().map(a=>a.finished));$('a4-pags').style.zoom=1;return [...document.querySelectorAll('.a4-pag')].map(s=>{const c=s.querySelector('.a4-cont'),a=s.getBoundingClientRect(),f=s.querySelector('.a4-pie').getBoundingClientRect();return [Math.round(c.lastElementChild.getBoundingClientRect().bottom-a.top),Math.round(f.top-a.top),Math.round(a.height)]})});ok('A4 entra',r.length&&r.every(x=>x[0]<=x[2]-60),r);console.log(w,'hojas',r.length,r.map(x=>x.join('/')).join(' '));
}catch(e){ok('X',0,e.message.slice(0,300))}
// enlaces: sin bienvenida encima
const c2=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'});await c2.addInitScript(()=>Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false}));const q=await c2.newPage();await q.goto('http://localhost:8803/index.html#/practica/P1.x');await q.waitForTimeout(2200);ok('práctica sin bienvenida',await q.evaluate(()=>!$('bienv').open));
// atajos: traer mis datos y cargar curso
if(w!==760){const q2=await c2.newPage();await q2.goto('http://localhost:8803/index.html');await q2.waitForTimeout(2200);await q2.click('[data-bv=ir-copia]').catch(e=>ok('copia ini',0,e.message.slice(0,100)));await q2.waitForTimeout(400);ok('traer datos',await q2.evaluate(()=>$('respaldo').open&&document.activeElement.id==='resp-subir'))}
}));await b.close();console.log(mal?mal+' FALLAS':'TODO BIEN')})()
