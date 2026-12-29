const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/curso-inventado.js');let mal=0,bien=0;
const F=()=>{const c=cdatos().cursos[0];c.evals.push({id:'e9',t:'Prueba integradora',f:'2026-11-25',p:2});c.alumnos.forEach((a,i)=>{(c.notas[a.id]=c.notas[a.id]||{}).e9=[1,5,8].includes(i)?'3':'9'});cguardar();return alumnosActivos(c).map((a,i)=>i+condicion(c,a.id).k).filter(x=>!/ok/.test(x))};
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'light'],[390,844,1,'dark'],[320,640,1,'dark'],[1280,900,0,'dark'],[760,1000,1,'light']].map(async([w,h,m,cs])=>{
let p;const ok=(t,x,d)=>{if(x)bien++;else{mal++;console.log('MAL',w,cs,t,d===undefined?'':JSON.stringify(d))}},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t);
const hoy=async f=>{if(f)await p.clock.setSystemTime(new Date(f+'T10:00:00'));await E(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(400);return E(()=>$('mesas')?$('mesas').innerText:'')};
const axe=async s=>{await E(AX+';0');const v=await E(async s=>(await axe.run(s,{rules:{'label-content-name-mismatch':{enabled:false}}})).violations.map(x=>x.id+' '+x.nodes[0].target),s);ok('axe '+s,!v.length,v);ok('desborda',await E(()=>document.documentElement.scrollWidth<=innerWidth+1));ok('botones',await E(()=>[...document.querySelectorAll('#mesas button')].every(x=>!x.offsetHeight||x.offsetHeight>=28)))};
const foto=n=>E(()=>$('mesas').scrollIntoView()).then(()=>p.screenshot({path:`v286_${n}_${w}_${cs}.png`}));
const orden=()=>E(()=>{const a=$('pri'),b=$('mesas');return a&&b?(a.compareDocumentPosition(b)&4?'despues':'antes'):'solo'});
try{const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ok('error',0,e.message));
await p.clock.install({time:new Date('2026-09-07T10:00:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);await E(prep);const k=await E(F);await T(5000);if(w===760)console.log(k);
let t=await hoy('2026-11-20');ok('antes nada',!t,t);
t=await hoy('2026-12-10');ok('aparece dic',/^Van? a diciembre en 2.º A/.test(t)&&/Falta la fecha/.test(t),t);ok('tras el cierre',await orden()==='despues');await axe('#tudia');await foto('cierre');
/* el navegador avisa que se abrió un momento después del toque: volver a dibujar antes lo perdía */
await p.click('#mesas summary');await p.waitForFunction(()=>Object.values(MES.ab).some(Boolean),null,{polling:50}).catch(()=>{});await T(200);await hoy();ok('queda abierto',await E(()=>document.querySelector('#mesas details').open));
await p.click('[data-mes=fec]');await T(400);ok('fechas',await E(()=>document.activeElement.id==='acp-desde'&&CER.inst==='dic'),await E(()=>document.activeElement.id));
await p.fill('#acp-desde','2026-12-14');await p.fill('#acp-hasta','2026-12-17');await p.fill('#cer-mesa','2026-12-21');await T(200);
await p.fill('#cer-mesa','2026-12-21');await E(()=>document.activeElement.blur());t=await hoy();ok('cuando',/La mesa es el lunes 21 de diciembre, en 11 días. Encuentros: del lunes 14 de diciembre al jueves 17/.test(t),t);
await p.click('[data-mes=cont]');await T(400);const id=await E(()=>document.activeElement.id);ok('contenidos',/^rc-/.test(id),id);await p.keyboard.type('MRUV\nLeyes de Newton');await E(()=>document.activeElement.blur());t=await hoy();ok('falta los otros',/Faltan los de/.test(t),t);
await p.click('[data-mes=fam]');await T(400);const M=await E(()=>document.querySelector('#cur-panel [id^=wa-]').value);ok('mensaje',/tiene que rendirla en diciembre\. Los encuentros de apoyo son del lunes 14 de diciembre al jueves 17 de diciembre\. La mesa es el lunes 21 de diciembre\. Tiene que preparar: MRUV; Leyes de Newton\./.test(M),M);await axe('#cur-panel');if(w===760)console.log(M);
await p.click('#fml-anotar');await T(300);const av=await hoy();ok('avisada baja',await E(()=>{const x=mesCursos()[0];return x.L.filter(d=>!mesAvisado(x,d.a.id)).length===x.L.length-1}));
await p.click('[data-mes=acta]');await T(400);ok('acta',await E(()=>document.activeElement.id==='ac-inst'&&$('ac-f').value==='2026-12-21'));
t=await hoy('2026-12-20');ok('mañana',/La mesa es mañana/.test(t),t);t=await hoy('2026-12-21');ok('hoy',/La mesa es hoy/.test(t)&&/Cargá las notas de diciembre/.test(t),t);
t=await hoy('2027-01-11');ok('vencida',/^Faltan las notas de diciembre en 2.º A/.test(t)&&/La mesa fue el lunes 21/.test(t)&&/Cargá las notas/.test(t)&&!/Avisá|Anotá/.test(t),t);ok('antes del comienzo',await orden()==='antes',await orden());await axe('#tudia');await foto('ene');
await p.click('[data-mes=nota]');await T(400);ok('nota',await E(()=>/^cer-dic-/.test(document.activeElement.id)));
const ids=await E(()=>mesCursos()[0].L.map(d=>d.a.id));for(let i=0;i<ids.length;i++){await p.evaluate(x=>{const d=document.querySelector('[data-cerab="r:'+x+'"]');d.open=true},ids[i]);await p.fill('#cer-dic-'+ids[i],i===0?'8':i===1?'A':'3')}await E(()=>document.activeElement.blur());await T(300);
t=await hoy();ok('pasa a febrero corto',/^Van a febrero en 2.º A/.test(t)&&/Ver qué falta preparar/.test(t)&&!/Avisá/.test(t),t);await foto('corto');
await p.click('[data-mes=ver]');await T(200);t=await E(()=>$('mesas').innerText);ok('ver',/Avisá a las familias/.test(t)&&await E(()=>document.activeElement.id==='mes-t'),t);await axe('#tudia');await foto('feb');
await p.click('[data-mes=fec]');await T(400);await p.fill('#cer-mesa','2027-02-24');await E(()=>document.activeElement.blur());await E(()=>{MES.ver=false});t=await hoy();ok('feb fecha',/miércoles 24 de febrero, en 44 días/.test(t),t);
t=await hoy('2027-02-05');ok('feb cerca',/Llevá el acta/.test(t),t);
await p.click('[data-mes=no]');await T(300);ok('oculta',await E(()=>!$('mesas')));await p.click('#toast button');await T(300);ok('deshace',await E(()=>!!$('mesas')));
await E(()=>{prefSet('mesasNo',20261);renderTuDia()});ok('ocultar dic no oculta feb',await E(()=>!!$('mesas')));
await hoy('2027-02-25');await E(()=>{const x=mesCursos()[0];x.L.forEach((d,i)=>{x.c.fin[d.a.id].feb=i?'8':'2'});cguardar()});t=await hoy();ok('termina',!t,t);
await E(()=>{const c=cdatos().cursos[0];Object.values(c.fin).forEach(f=>delete f.feb)});ok('mayo nada',!(await hoy('2027-05-02')));
// dos cursos, fechas viejas del año anterior
await hoy('2026-12-10');await E(()=>{prefSet('mesasNo',0);const c=cdatos().cursos[0];c.fin={};const d=JSON.parse(JSON.stringify(c));d.id='c2';d.curso='3.º B <img src=x onerror=alert(1)>';d.escuela='Escuela Dos';cdatos().cursos.push(d);ciSet('mesaDic','2025-12-20');cguardar()});t=await hoy();ok('dos',/^Van a diciembre\n/.test(t)&&/3.º B <img/.test(t)&&await E(()=>document.querySelectorAll('#mesas details').length===2&&!document.querySelector('#mesas img')),t);ok('fecha vieja no',/Falta la fecha/.test(t));await foto('dos');
await p.click('#mesas details:nth-of-type(2) summary');await T(100);await p.click('#mesas details:nth-of-type(2) [data-mes=cont]');await T(400);ok('curso 2',await E(()=>cdatos().sel==='c2'));
await E(()=>{famAbrir(cdatos().cursos[1].alumnos[0].id,'wa')});await T(200);ok('sin mesa no ofrece',await E(()=>!document.querySelector('[data-act=fml-wa][data-k=mesa]')));
}catch(e){ok('corte',0,e.message.slice(0,500))}}));
await b.close();console.log(mal?'FALLAS '+mal:'TODO BIEN '+bien)})()
