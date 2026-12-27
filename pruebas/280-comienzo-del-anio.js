const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/anio-anterior.js');let mal=0;const only=process.env.W;
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'light'],[320,640,1,'dark'],[760,1000,1,'dark'],[1280,900,0,'light']].filter(x=>!only||x[0]==only).map(async([w,h,m,cs])=>{
let p,n=0;const ok=(t,x,d)=>{if(!x){mal++;console.log('MAL',w,t,d===undefined?'':JSON.stringify(d))}},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t),S=x=>p.screenshot({path:`v280_${w}_${x}.png`});
const abre=async(dia,pr=prep)=>{const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ok('error',0,e.message));await p.clock.install({time:new Date(dia+'T07:30:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);if(pr){const r=await E(pr);ok('prep',/\[\]\]$/.test(r),r)}await T(6000);await hoy()};
const hoy=async()=>{await E(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(500)};
const axe=async s=>{await E(AX+';0');const v=await E(async s=>{const r=await axe.run(s,{rules:{'label-content-name-mismatch':{enabled:false},'heading-order':{enabled:true}}});return r.violations.map(x=>x.id+' '+x.nodes[0].target+' '+x.nodes[0].failureSummary.slice(0,140))},s);v.forEach(x=>ok('axe '+s,0,x));
 const q=await E(s=>{const o=[];if(document.documentElement.scrollWidth>innerWidth+1)o.push('desborda');document.querySelector(s).querySelectorAll('button').forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.height<28)o.push('chico '+x.textContent.slice(0,20)+r.height)});return o},s);ok('caja '+s,!q.length,q)};
try{
await abre('2027-02-22');let r=await E(()=>({n:document.querySelectorAll('#pri li').length,t:$('pri').innerText,ch:document.querySelectorAll('[data-ren]').length,b:document.querySelectorAll('[data-tdact=renovar]').length}));
ok('numeración',await E(()=>[...document.querySelectorAll('[data-ren]')].every(x=>x.getBoundingClientRect().width<26&&x.nextElementSibling.getBoundingClientRect().left-x.getBoundingClientRect().right<14)));ok('bloque feb',/Para empezar 2027/.test(r.t)&&r.ch===2&&r.b===1,r);await S('a');await axe('#tudia');
await p.click('#tudia [data-rap=asis]');await T(400);ok('feb: sin aviso de ciclo',await E(()=>!document.querySelector('.cur-viejo')));
await p.context().close();
await abre('2027-03-10');await p.click('#tudia [data-rap=asis]');await T(400);ok('aviso ciclo',await E(()=>/es de 2026/.test(document.querySelector('.cur-viejo').innerText)&&/Prepararlo/.test(document.querySelector('.cur-viejo').innerText)));await S('b');await axe('#micurso');
await hoy();await p.click('[data-ren] >> nth=1');await E(()=>renderTuDia());ok('recuerda destilde',await E(()=>!document.querySelectorAll('[data-ren]')[1].checked));
await p.click('[data-tdact=renovar]');await T(400);r=await E(()=>cdatos().cursos.map(c=>c.curso+c.ciclo));ok('solo uno',r.length===3&&r[0]==='2.º A2027',r);await p.click('#toast button');await T(200);ok('deshace',await E(()=>cdatos().cursos.length===2));
await p.click('[data-ren] >> nth=1');await p.click('[data-tdact=renovar]');await T(400);r=await E(()=>({t:$('pri').innerText,c:document.querySelectorAll('[data-com=lista]').length,a:[...document.querySelectorAll('[data-com=anual]')].map(x=>x.textContent)}));
ok('paso 2',r.c===2&&r.a.join('|')==='Usar la de 2026 en 2.º A|Armar la de 4.º B',r);await S('c');await axe('#tudia');
await p.click('[data-com=lista] >> nth=0');await T(500);ok('lista abre',await E(()=>$('micurso').querySelector('[data-cfd=lista]').open&&cursoSel().ciclo==='2027'));
ok('grupos selector',await E(()=>$('cur-sel').querySelectorAll('optgroup option').length===2&&$('cur-sel').options.length===4));
await p.selectOption('#cfd-de',{index:1});await T(200);r=await E(()=>$('cf-lista').value.split('\n'));ok('copia lista',r.length===3,r);await S('d');await axe('#micurso');
await E(()=>$('micurso').querySelector('[data-act=cfg-guardar]').click());await T(500);r=await E(()=>{const c=cursoSel(),v=cdatos().cursos.find(x=>x.ciclo==='2026'&&x.curso===c.curso);return [c.alumnos.length,c.alumnos.some(a=>v.alumnos.some(b=>b.id===a.id)),v.alumnos.length]});ok('guarda con ids propios',r[0]===3&&!r[1]&&r[2]===3,r);
// clases y libro con el calendario a medio publicar
await E(()=>{CUR.tab='clases';renderCurTab('clases')});r=await E(()=>$('cur-panel').innerText);ok('clases cuenta',/Hubo 3 clases/.test(r)&&/aproximado/.test(r),r.slice(0,400));await S('e');await axe('#micurso');
await E(()=>renderCurTab('temas'));r=await E(()=>$('cur-panel').innerText);ok('libro con renglones',/8\/3|lun|clase/i.test(r)&&!/en blanco/.test(r),r.slice(0,300));await S('f');
await E(()=>renderCurTab('agenda'));ok('agenda',await E(()=>!!$('cur-panel').innerText));
// curso viejo → ir al nuevo
await E(()=>{const v=cdatos().cursos.find(x=>x.ciclo==='2026');cdatos().sel=v.id;renderCurTab('notas')});await p.click('[data-act=cur-ir]');await T(200);ok('ir al nuevo',await E(()=>cursoSel().ciclo==='2027'&&document.activeElement.id==='cur-sel'));
// anual
await hoy();const L0=await E(()=>libLeer().length);await p.click('[data-com=anual] >> nth=0');await T(800);r=await E(()=>({n:libLeer().length,m:state.modo,c:val('ciclo'),cu:val('curso'),v:cdatos().cursos.filter(c=>(c.planes||[]).includes(state.planId)).map(c=>c.ciclo),orig:libLeer().filter(e=>e.data.modo==='anual').map(e=>e.data.v.ciclo),t:$('toast').innerText,vis:!!$('fecha')}));ok('anual copiada',r.n===L0+1&&r.m==='anual'&&r.c==='2027'&&r.cu==='2.º A'&&r.v.join()==='2027'&&r.orig.sort().join()==='2026,2027',r);
r=await E(()=>$('doc').innerText.match(/2026/g));ok('sin 2026 en el documento',!r,r);await S('g');
await hoy();await p.click('[data-com=anual]');await T(800);r=await E(()=>({m:state.modo,c:val('ciclo'),cu:val('curso'),an:val('anio'),u:val('an1_t')}));ok('anual nueva',r.m==='anual'&&r.c==='2027'&&r.cu==='4.º B'&&r.an==='10'&&!!r.u,r);
// biblioteca: usar en 2027
await hoy();await E(()=>$('btn-lib').click());await T(500);r=await E(()=>[...document.querySelectorAll('[data-lib-dup]')].map(x=>x.textContent));ok('rótulos',r.filter(x=>x==='Usar en 2027').length===3&&r.filter(x=>x==='Duplicar').length===2,r);
await E(()=>{const e=libLeer().find(x=>x.data.modo==='secuencia');document.querySelector(`[data-lib-dup="${e.id}"]`).click()});await T(800);r=await E(()=>({c:val('ciclo'),f:val('fecha'),t:$('toast').innerText,o:libLeer().filter(e=>e.data.modo==='secuencia').map(e=>e.data.v.ciclo+e.data.v.fecha)}));ok('secuencia 2027',r.c==='2027'&&!r.f&&/sin fecha/.test(r.t)&&r.o.includes('20262026-09-07'),r);
r=await E(()=>$('doc').innerText.match(/.{20}2026.{10}/g));ok('sec sin 2026',!r,r);
// terminar
await hoy();await p.click('[data-com=no]');ok('oculta',await E(()=>!$('pri')&&leerPref().comienzoNo===2027));await p.click('#toast button');ok('vuelve',await E(()=>!!$('pri')));
await E(()=>{const c=cdatos().cursos.find(x=>x.ciclo==='2027'&&!x.alumnos.length);c.alumnos=[{id:'z1',n:'Sosa, Dani'}];cguardar();renderTuDia()});ok('completo',await E(()=>!$('pri')),await E(()=>$('pri')&&$('pri').innerText));await p.context().close();
// mayo: sin bloque, con el aviso de siempre; docente nuevo: sus primeros pasos
await abre('2027-05-10');ok('mayo',await E(()=>!/Para empezar/.test($('tudia').innerText)&&!!document.querySelector('[data-tdact=renovar]')&&document.querySelectorAll('[data-ren]').length===2));await p.context().close();
await abre('2027-03-10',null);ok('nuevo',await E(()=>/primeros pasos/.test($('pri').innerText)));await p.context().close();
await abre('2026-12-22');await E(()=>abrirCierreAnio());await T(300);ok('cierre',await E(()=>document.querySelectorAll('#ci-panel [data-ren]').length===2));await E(()=>document.querySelector('#ci-panel [data-ren]').click());await p.click('[data-cirenovar]');await T(300);ok('cierre uno',await E(()=>cdatos().cursos.map(c=>c.curso+c.ciclo).join()==='4.º B2027,2.º A2026,4.º B2026'),await E(()=>cdatos().cursos.map(c=>c.curso+c.ciclo)));
await p.context().close();
}catch(e){ok('X',0,e.message.slice(0,350));await S('x')}}));await b.close();console.log(mal?mal+' FALLAS':'TODO BIEN')})()
