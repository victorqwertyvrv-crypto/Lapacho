// Con PIN y sin ingresarlo, «Hoy» no nombra a ningún estudiante; al ingresarlo vuelven los nombres. También la Ayuda y la lectura de PDF.
const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/curso-inventado.js');let mal=0;
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'dark'],[320,640,1,'light'],[760,1000,1,'light'],[1280,900,0,'dark']].map(async([w,h,m,cs])=>{
let p;const ok=(t,x,d)=>{if(!x){mal++;console.log('MAL',w,t,d===undefined?'':JSON.stringify(d))}},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t);
const hoy=async()=>{await E(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(400)};
/* Todo lo que se puede leer en la página sin abrir ningún diálogo, plegado o no */
const nombres=()=>E(()=>{const A=cdatos().cursos.flatMap(c=>c.alumnos.map(a=>a.n)),D=new Set(['de','del','la']),t=[...document.querySelectorAll('.app')].map(x=>x.textContent).join(' ').replace(/energía del Sol/g,'');return [...new Set(A.flatMap(n=>n.split(/[\s,]+/)).filter(x=>x.length>2&&!D.has(x)))].filter(x=>new RegExp('(^|[^\\wáéíóúñ])'+x+'(?![\\wáéíóúñ])').test(t))});
const pin=async()=>{for(let i=0;i<40&&!(await E(()=>$('pin').open));i++)await T(50);await p.fill('#pin-in','4826');await p.keyboard.press('Enter');for(let i=0;i<80&&!(await E(()=>pinOk));i++){await p.waitForTimeout(50);await T(50)}await T(300)};
try{
const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>ok('error',0,e.message));
await p.clock.install({time:new Date('2026-09-02T10:00:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);await E(prep);await T(6000);
await E(()=>{const c=cdatos().cursos[0],a=c.alumnos[1];c.interv=(c.interv||[]).filter(x=>x.aid!==a.id&&x.aid!==c.alumnos[2].id);c.interv.push({id:'iv9',aid:a.id,f:'2026-08-25',con:'Familia',que:'Hablamos',acu:'La mamá de '+a.n+' avisa',rev:'2026-09-02'});
 [...Object.keys(c.asis)].sort().slice(-4).forEach(f=>{c.asis[f][c.alumnos[2].id]='A'});cguardar()});
/* sin PIN, los nombres siguen como siempre */
await hoy();const antes=await E(()=>avisosDelDia().map(a=>a.t));ok('sin PIN, los tres avisos con nombre',antes.some(t=>/lo acordado con .+: La mamá/.test(t))&&(await nombres()).length>0,antes);
const tres=()=>E(()=>avisosAula22().map(a=>a.t));ok('sin PIN, faltas seguidas con nombre',(await tres()).some(t=>/, .+ lleva \d+ faltas seguidas/.test(t)),await tres());
/* con PIN, bloqueado */
await E(async()=>{prefSet('pin',await pinCrearHash('4826'));pinOk=true;bloquearAhora('')});await T(300);
ok('al bloquear se tapan solos',!(await nombres()).length,await nombres());
await hoy();ok('2/9 sin nombres',!(await nombres()).length,await nombres());
const av=await tres();ok('los avisos siguen',av.length>=2&&av.some(t=>/un estudiante de 2.º A\.$/.test(t))&&av.some(t=>/^Un estudiante de 2.º A lleva \d+ faltas/.test(t)),av);ok('riesgo con cantidad',av.some(t=>/^En 2.º A, \d+ estudiantes? muestran? señales de riesgo\.$/.test(t)),av);
await p.screenshot({path:`v293_${w}_tapado.png`});
await E(AX+';0');ok('accesibilidad',!(await E(async()=>(await axe.run('#tudia')).violations.length)));ok('no desborda',await E(()=>document.documentElement.scrollWidth<=innerWidth+1));
/* en el cierre de un período y en las mesas */
for(const f of ['2026-09-15','2026-12-04','2026-12-22','2027-02-20']){await p.clock.setSystemTime(new Date(f+'T10:00:00'));await E(()=>{CIE.ab={};MES.ver=true});await hoy();
 ok(f+' sin nombres',!(await nombres()).length,await nombres());if(f==='2026-09-15')ok('pasos del cierre',await E(()=>/Recuperan? \d+ estudiante/.test($('pri').textContent)&&/famili\w+ de \d+ estudiante/.test($('pri').textContent)),await E(()=>$('pri').textContent.slice(0,900)))}
/* alguien sin ninguna nota del período */
await p.clock.setSystemTime(new Date('2026-09-15T10:00:00'));await E(()=>{const c=cdatos().cursos[0];window._g=JSON.stringify(c);window._s=c.alumnos.filter(a=>entrNota(c,a.id,1)==null).length;[c.alumnos[0],c.alumnos[2]].forEach(a=>{for(const k in c.notas)if(k.startsWith(a.id)||k.endsWith(a.id))delete c.notas[k];for(const k in c.notas)if(c.notas[k]&&typeof c.notas[k]==='object')delete c.notas[k][a.id]})});await hoy();
ok('sin ninguna nota: cantidad',await E(()=>{const c=cdatos().cursos[0];return entrNota(c,c.alumnos[0].id,1)==null&&entrFalta(c,1).some(x=>x.k==='notas'&&!x.ev&&/estudiantes/.test(x.t))}),await E(()=>entrFalta(cdatos().cursos[0],1).map(x=>x.t)));ok('sin ninguna nota: sin nombres',!(await nombres()).length,await nombres());await E(()=>{cdatos().cursos[0]=JSON.parse(_g);cguardar()});
ok('mesas con cantidad',await E(()=>{const c=cdatos().cursos[0],L=c.alumnos.slice(0,2).map(a=>({a}));return mesNombres(L,4)==='2 estudiantes'&&mesNombres(L.slice(1),4)==='1 estudiante'}));
/* tocar un aviso pide el PIN; al ingresarlo vuelven los nombres */
await p.clock.setSystemTime(new Date('2026-09-02T10:20:00'));await hoy();
await p.locator('#tudia .td-av button',{hasText:'estudiante'}).first().click();await T(300);ok('pide el PIN',await E(()=>$('pin').open&&!$('micurso').open));
await pin();ok('entra',await E(()=>pinOk&&!$('pin').open));await T(600);ok('abre Mi curso',await E(()=>$('micurso').open));
await hoy();ok('vuelven los nombres',(await nombres()).length>0);ok('igual que antes',JSON.stringify(await E(()=>avisosDelDia().map(a=>a.t)))===JSON.stringify(antes));
/* al recargar arranca tapado */
await p.reload({waitUntil:'networkidle'});await T(3000);ok('al abrir, tapado',!(await nombres()).length,await nombres());
await E(()=>prefSet('pin',''));await hoy();ok('sin PIN otra vez, con nombres',(await nombres()).length>0);
/* Ayuda */
ok('la Ayuda no habla de contar',await E(()=>{const t=$('ayuda').textContent;return /Lapacho no cuenta visitas ni dispositivos/.test(t)&&!/dispositivo nuevo/.test(t)&&!document.querySelector('[data-nocontar]')}));
/* PDF: se abre sin evaluar código */
if(w===390){const r=await Promise.race([E(async()=>{const P=await cargarJsPDF(),d=new (P.jsPDF||P)();d.text('Unidad 1: Cinematica y movimiento',20,20);const f=new File([d.output('arraybuffer')],'programa.pdf',{type:'application/pdf'});const ops=[];const espia=()=>{if(window.pdfjsLib&&!window.pdfjsLib._e){const L=window.pdfjsLib,g=L.getDocument;window.pdfjsLib=new Proxy(L,{get:(o,k)=>k==='_e'?1:k==='getDocument'?x=>{ops.push(x.isEvalSupported);return g(x)}:o[k]})}};await pdfAImagenes(f,1);espia();const I=await pdfAImagenes(f,2);return {n:I.length,ops}}),(async()=>{for(let i=0;i<120;i++){await p.waitForTimeout(100);await T(100)}return null})()]);ok('lee un PDF sin evaluar código',r&&r.n===1&&r.ops.length===1&&r.ops[0]===false,r)}
}catch(e){ok('corte',0,e.message.slice(0,400))}}));await b.close();console.log(mal?'FALLAS '+mal:'TODO BIEN')})()
