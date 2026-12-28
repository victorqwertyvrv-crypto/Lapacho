// En el navegador de un iPhone o un iPad, «Hoy» guía para pasar Lapacho a la pantalla de inicio sin perder los datos. En Android y en la compu no cambia nada.
const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/curso-inventado.js');let mal=0;
const S17='AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const UA={iphone:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) '+S17,ipad:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',android:'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',whatsapp:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'};
/* ancho, alto, tema, equipo, toques, en la pantalla de inicio, qué se espera */
const C=[[390,844,'dark','iphone',5,0,'iPhone'],[320,640,'light','iphone',5,0,'iPhone'],[820,1100,'light','ipad',5,0,'iPad'],[1280,900,'dark','ipad',0,0,''],[390,844,'light','android',5,0,''],[390,844,'light','whatsapp',5,0,'iPhone'],[390,844,'dark','iphone',5,1,'']];
(async()=>{const b=await chromium.launch();await Promise.all(C.map(async([w,h,cs,eq,mt,ini,q])=>{const nom=`${w} ${eq}${ini?' en inicio':''}${eq==='ipad'&&!mt?' (Mac)':''}`;
let p;const ok=(t,x,d)=>{if(!x){mal++;console.log('MAL',nom,t,d===undefined?'':JSON.stringify(d))}},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t);
const hoy=async()=>{await E(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(400)};
const dia=async f=>{await p.clock.setSystemTime(new Date(f+'T10:00:00'));await hoy()},esta=()=>E(()=>!!$('ios'));
try{
const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<1000,hasTouch:w<1000,colorScheme:cs,userAgent:UA[eq],serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>ok('error',0,e.message));
await p.addInitScript(([mt,ini])=>{Object.defineProperty(navigator,'maxTouchPoints',{get:()=>mt});Object.defineProperty(navigator,'standalone',{get:()=>!!ini})},[mt,ini]);
await p.clock.install({time:new Date('2026-09-02T10:00:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);
/* la bienvenida, sin nada cargado */
const bv=await E(()=>htmlBienvIni());ok('bienvenida: agregarlo antes de cargar',/Antes de cargar nada, agregalo a la pantalla de inicio/.test(bv)===!!q);ok('bienvenida: traer los datos primero',(bv.indexOf('ir-copia')<bv.indexOf('ir-plan'))===!!ini);ok('bienvenida: una sola vez cada opción',(bv.match(/ir-copia/g)||[]).length===1);
await hoy();ok('sin datos, sin aviso',!(await esta()));
await E(prep);await T(6000);await E(()=>{prefSet('respaldo',0);prefSet('iosNo','')});await hoy();
ok('aviso donde corresponde',(await esta())===!!q);
const pide=()=>E(()=>avisosDelDia().some(a=>a.act==='respaldo'));
if(!q){ok('sigue el aviso de la copia',await pide());ok('no lleva a los pasos',await E(()=>iosMostrar()===false&&!$('ios')));}
else{
 ok('un solo pedido de copia',!(await pide()));
 const t=await E(()=>$('ios').textContent);ok('nombra el equipo',t.includes('Este '+q),t);ok('avisa que arranca vacío',/arranca vacío/.test(t));ok('tres pasos',await E(()=>$('ios').querySelectorAll('li').length===3));
 ok('dentro de otra aplicación manda a Safari',/dentro de otra aplicación/.test(t)===(eq==='whatsapp'));ok('sin nombres de estudiantes',await E(()=>!cdatos().cursos.flatMap(c=>c.alumnos).some(a=>$('ios').textContent.includes(a.n))));
 await E(()=>$('ios').scrollIntoView({block:'start'}));await p.screenshot({path:`v294_${w}_${eq}.png`});
 await E(AX+';0');const v=await E(async()=>(await axe.run('#tudia')).violations.map(x=>x.id));ok('accesibilidad',!v.length,v);ok('no desborda',await E(()=>document.documentElement.scrollWidth<=innerWidth+1));
 ok('botones de 44 px',await E(()=>[...$('ios').querySelectorAll('.btn')].every(b=>b.getBoundingClientRect().height>=43.5)));
 await p.click('[data-ios=copia]');await T(500);ok('abre la copia',await E(()=>$('respaldo').open));
 await E(()=>prefSet('respaldo',Date.now()));await hoy();ok('la copia queda hecha',await E(()=>$('ios').querySelectorAll('.pri-ok').length===1));
 /* ocultar, deshacer y cuándo vuelve */
 await p.click('[data-ios=no]');await T(300);ok('se oculta',!(await esta()));await E(()=>[...document.querySelectorAll('#toast button')].find(b=>/Deshacer/.test(b.textContent)).click());await T(300);ok('deshacer',await esta());
 await p.click('[data-ios=no]');await T(300);await dia('2026-10-20');ok('sigue oculto en octubre',!(await esta()));
 await dia('2026-12-08');ok('vuelve antes de las vacaciones',(await esta())&&await E(()=>/Se acercan las vacaciones/.test($('ios').textContent)),await E(()=>($('ios')||{}).textContent));
 await p.click('[data-ios=no]');await T(300);await dia('2026-12-28');ok('oculto en esas vacaciones',!(await esta()));
 await E(()=>prefSet('iosNo','2026-03-10'));await dia('2026-07-06');ok('vuelve antes del receso',(await esta())&&await E(()=>/Se acerca el receso de invierno/.test($('ios').textContent)));
 await dia('2026-08-20');ok('fuera del receso no',!(await esta()));
 await E(()=>{const L=JSON.parse(localStorage.getItem(LEG_KEY)||'{}');L.licencias=[{id:'l9',tipo:licTodas()[0].n,desde:'2026-08-27',hasta:'2026-09-10',estado:'Concedida'}];localStorage.setItem(LEG_KEY,JSON.stringify(L))});await hoy();
 ok('vuelve antes de una licencia larga',(await esta())&&await E(()=>/Se acerca tu licencia/.test($('ios').textContent)),await E(()=>[iosPausa(),licLista()]));
 /* desde «Instalar Lapacho» */
 await dia('2026-10-20');ok('oculto otra vez',!(await esta()));await E(()=>lpInstalar());await T(500);ok('Instalar lleva a los pasos',(await esta())&&await E(()=>document.activeElement===$('ios-t')));
}
ok('no va en la copia',await E(()=>PREF_EQUIPO.includes('iosNo')));ok('la Ayuda lo explica',await E(()=>/¿Qué tengo que cuidar si uso un iPhone o un iPad\?/.test($('ayuda').textContent)));
await c.close()}catch(e){mal++;console.log('MAL',nom,e.message.split('\n').slice(0,3).join(' '))}}));
await b.close();console.log(mal?mal+' fallas':'TODO BIEN');process.exit(mal?1:0)})();
