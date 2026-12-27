const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/curso-inventado.js');let mal=0,bien=0;
const F=()=>{const c=cdatos().cursos[0];c.evals.push({id:'e9',t:'Prueba integradora',f:'2026-11-25',p:2});c.alumnos.forEach((a,i)=>{(c.notas[a.id]=c.notas[a.id]||{}).e9=[1,5,8].includes(i)?'3':'9'});const d=JSON.parse(JSON.stringify(c));d.id='c2';d.curso='3.º B';d.escuela='Escuela "Dos" <img src=x onerror=alert(1)>';cdatos().cursos.push(d);cdatos().sel=c.id;cguardar();
localStorage.setItem('lapacho-cierre-v1',JSON.stringify({mesaDic:'2026-12-21',acoFebD:'2027-02-10',tareas:{prec:true,acomp:false}}))};
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'light'],[390,844,1,'dark'],[320,640,1,'dark'],[1280,900,0,'dark'],[760,1000,1,'light']].map(async([w,h,m,cs])=>{
let p;const ok=(t,x,d)=>{if(x)bien++;else{mal++;console.log('MAL',w,cs,t,d===undefined?'':JSON.stringify(d))}},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t);
const cerrar=()=>E(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
const abrir=async f=>{if(f)await p.clock.setSystemTime(new Date(f+'T10:00:00'));await cerrar();await E(()=>abrirCierreAnio());await T(300);return E(()=>$('cierreanio').innerText)};
const lin=()=>E(()=>[...document.querySelectorAll('.ci-linea li')].map(x=>[...x.children].filter(y=>/^(B|SPAN)$/.test(y.tagName)).map(y=>y.textContent).join(': ')));
const axe=async s=>{await E(AX+';0');const v=await E(async s=>(await axe.run(s,{rules:{'label-content-name-mismatch':{enabled:false}}})).violations.map(x=>x.id+' '+x.nodes[0].target),s);ok('axe '+s,!v.length,v);ok('desborda '+s,await E(s=>{const d=document.querySelector(s);return d.scrollWidth<=d.clientWidth+1},s));ok('chicos',await E(s=>[...document.querySelectorAll(s+' button')].every(x=>!x.offsetHeight||x.offsetHeight>=28),s))};
const foto=(n,s)=>E(s=>document.querySelector(s).scrollIntoView({block:'center'}),s).then(()=>p.screenshot({path:`v287_${n}_${w}_${cs}.png`}));
const pone=async(s,v)=>{await p.fill(s,v);await T(100)};
try{const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ok('error',0,e.message));p.on('dialog',d=>{ok('alert',0);d.dismiss()});
await p.clock.install({time:new Date('2026-09-07T10:00:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);await E(prep);await E(F);await T(5000);
let t=await abrir('2026-12-10'),L=await lin();ok('título',/^Cierre del año 2026/.test(t),t.slice(0,60));ok('migra',L.some(x=>/^Mesa de diciembre: Lunes 21 de diciembre/.test(x))&&L.some(x=>/^Acompañamiento de febrero: Miércoles 10/.test(x)),L);ok('tareas migran',/Te quedan 7 cosas/.test(t));ok('un año solo',!await p.$('[data-ciano]'));ok('4 fuentes',L.some(x=>/^Escuelas de verano/.test(x)));await axe('#cierreanio');
await p.locator('[data-citarea=sinide]').check();ok('guarda año',await E(()=>{const o=JSON.parse(localStorage.getItem('lapacho-cierre-v1'));return !o.mesaDic&&o.anios['2026'].tareas.prec&&o.anios['2026'].tareas.sinide&&o.anios['2026'].f['*'].mesaDic==='2026-12-21'}));
await p.click('[data-cied=mesaDic]>summary');await T(100);await foto('abierto','[data-cied=mesaDic]');ok('ofrece dos',await E(()=>document.querySelectorAll('[data-cied=mesaDic] [data-ciotra]').length===2));await axe('#cierreanio');
await p.click('[data-cied=mesaDic] [data-ciotra]:nth-of-type(2)');await T(200);ok('foco nueva',await E(()=>document.activeElement.id==='ci-mesaDic-2'),await E(()=>document.activeElement.id));
await pone('#ci-mesaDic-2','2026-12-23');L=await lin();ok('propia',L.some(x=>/^Mesa de diciembre en Escuela Uno: Lunes 21/.test(x))&&L.some(x=>/^Mesa de diciembre en Escuela "Dos" <img.*Miércoles 23/.test(x)),L);
await p.click('[data-cied=mesaDic-2]>summary');await T(200);L=await lin();ok('ordena',L.findIndex(x=>/Dos.*23/.test(x))>L.findIndex(x=>/Uno: Lunes 21/.test(x)));await foto('dos','[data-cied=mesaDic-2]');await axe('#cierreanio');ok('sin img',!await p.$('#cierreanio img'));
await cerrar();await E(()=>{document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(300);t=await E(()=>$('mesas').innerText);ok('hoy por escuela',/lunes 21/.test(t)&&/miércoles 23/.test(t),t);await foto('hoy','#mesas');
ok('aviso familia',await E(()=>/23\/12/.test(modeloAvisoFamilias(cdatos().cursos[1],'dic').secs[0].body)&&/21\/12/.test(modeloAvisoFamilias(cdatos().cursos[0],'dic').secs[0].body)));
ok('acta',await E(()=>cerActa(cdatos().cursos[1]).f==='2026-12-23'&&cerActa(cdatos().cursos[0]).f==='2026-12-21'));
// desde el curso 2
await E(async()=>{cdatos().sel='c2';CUR.cierreP='anual';await abrirMiCurso('cierre')});await T(400);ok('campo',await E(()=>$('cer-mesa').value==='2026-12-23'));ok('dice escuela',await E(()=>/Son las de Escuela "Dos"/.test($('cur-panel').innerText)));
await pone('#acp-desde','2026-12-14');await pone('#acp-hasta','2026-12-18');ok('guarda en su escuela',await E(()=>{const A=ciLeer(2026,cdatos().cursos[1].escuela),B=ciLeer(2026,'Escuela Uno');return A.acoDicD==='2026-12-14'&&A.acoDicH==='2026-12-18'&&!B.acoDicD&&B.mesaDic==='2026-12-21'}));
await p.fill('#cer-mesa','');await T(100);ok('vuelve a la común',await E(()=>$('cer-mesa').value==='2026-12-21'&&/vale para todas/.test($('acp-msg').textContent)));await axe('#cur-panel');await pone('#cer-mesa','2026-12-23');
// renombrar
ok('renombra',await E(()=>{const c=cdatos().cursos[1],a=c.escuela;c.escuela='Escuela Tres';ciRenombrar(a,c);const r=ciLeer(2026,'Escuela Tres').mesaDic==='2026-12-23'&&ciLeer(2026,a).mesaDic==='2026-12-21';return r}));
// copia
ok('mezcla',await E(()=>{const M=ciMezclar(JSON.parse(localStorage.getItem('lapacho-cierre-v1')),{mesaDic:'2026-12-01',mesaFeb:'2027-02-25',tareas:{prec:false,marzo:true}}).anios['2026'];return M.f['*'].mesaDic==='2026-12-21'&&M.f['*'].mesaFeb==='2027-02-25'&&M.tareas.prec===true&&M.tareas.marzo===true}));
ok('basura',await E(()=>['[]','null','"x"','{"anios":[]}','{"anios":{"2026":null}}','{"anios":{"2026":{"f":{"*":5},"tareas":3}}}'].every(x=>{const v=localStorage.getItem('lapacho-cierre-v1');localStorage.setItem('lapacho-cierre-v1',x);abrirCierreAnio();const r=ciLeer(2026).mesaDic==='';localStorage.setItem('lapacho-cierre-v1',v);return r})));
// quitar propia y deshacer
await abrir();await p.click('[data-cied=mesaDic-2]>summary');await p.click('[data-cied=mesaDic-2] [data-ciigual]');await T(200);ok('quita',await E(()=>!document.querySelector('[data-cied=mesaDic-2]')&&document.activeElement.closest('[data-cied]').dataset.cied==='mesaDic'));await p.click('#toast button');await T(200);ok('deshace',!!await p.$('[data-cied=mesaDic-2]'));
// febrero 2027: sigue 2026
t=await abrir('2027-02-03');ok('feb sigue 2026',/^Cierre del año 2026/.test(t)&&/Las clases terminaron/.test(t));
await p.click('[data-cirenovar]');await T(300);ok('renueva',await E(()=>cdatos().cursos.filter(c=>cicloDe(c)===2027).length===2));
// noviembre 2027
t=await abrir('2027-11-10');L=await lin();ok('2027',/^Cierre del año 2027/.test(t)&&/Te quedan 8 cosas/.test(t)&&!/2026-2027|Qué se sabe/.test(t),t.slice(0,200));ok('2027 limpio',L.some(x=>/^Mesa de diciembre: Falta/.test(x))&&L.some(x=>/^Fin de clases 2027: Todavía no publicado/.test(x))&&!L.some(x=>/2026/.test(x)),L);await axe('#cierreanio');await foto('2027','#ci-t');
await p.click('[data-cied=mesaDic]>summary');await pone('#ci-mesaDic','2027-12-20');await p.locator('[data-citarea=actas]').check();
await p.click('[data-ciano="2026"]');await T(200);t=await E(()=>$('cierreanio').innerText);L=await lin();ok('vuelvo a 2026',/^Cierre del año 2026/.test(t)&&/Te quedan 6 cosas/.test(t)&&L.some(x=>/Uno: Lunes 21 de dic/.test(x)),[t.slice(0,150),L]);ok('foco año',await E(()=>document.activeElement.dataset.ciano==='2026'));
await cerrar();await E(()=>renderTuDia());await T(200);ok('hoy 2027',/Cierre del año: Tareas hechas: 1 de 8|Cierre del año: 1 de 8/.test(await E(()=>(document.querySelector('.ci-td')||{}).innerText||'')),await E(()=>(document.querySelector('.ci-td')||{}).innerText||''));
}catch(e){ok('corte',0,e.message.slice(0,500))}}));
await b.close();console.log(mal?'FALLAS '+mal:'TODO BIEN '+bien)})()
