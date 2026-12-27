const {chromium}=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');const prep=require('./comun/dos-cursos-inventados.js');let mal=0,bien=0;const only=process.env.W;
(async()=>{const b=await chromium.launch();await Promise.all([[390,844,1,'light'],[320,640,1,'dark'],[760,1000,1,'dark'],[1280,900,0,'light']].filter(x=>!only||x[0]==only).map(async([w,h,m,cs])=>{
let p;const ok=(t,x,d)=>{if(!x){mal++;console.log('MAL',w,t,d===undefined?'':JSON.stringify(d))}else bien++},E=(f,a)=>p.evaluate(f,a),T=t=>p.clock.runFor(t),S=x=>p.screenshot({path:`v284_${w}_${x}.png`});
const hoy=async()=>{await E(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('.app.nav-app')?irSeccion('hoy'):irDesk('inicio');renderTuDia()});await T(400)};
const tx=s=>E(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' '):''},s);const ir=async d=>{await p.clock.setSystemTime(new Date(d));await T(400);await hoy()};
const axe=async s=>{await E(AX+';0');const v=await E(async s=>{const r=await axe.run(s,{rules:{'label-content-name-mismatch':{enabled:false},'heading-order':{enabled:true}}});return r.violations.map(x=>x.id+' '+x.nodes[0].target+' '+x.nodes[0].failureSummary.slice(0,140))},s);v.forEach(x=>ok('axe '+s,0,x));
 const q=await E(s=>{const o=[];if(document.documentElement.scrollWidth>innerWidth+1)o.push('desborda');document.querySelector(s).querySelectorAll('button').forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.height<28)o.push('chico '+x.textContent.slice(0,20)+r.height)});return o},s);ok('caja '+s,!q.length,q)};
try{
const c=await b.newContext({viewport:{width:w,height:h},isMobile:!!m,hasTouch:!!m,colorScheme:cs,serviceWorkers:'block',bypassCSP:true});p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ok('error',0,e.message));p.on('download',d=>d.path());
await p.clock.install({time:new Date('2026-08-09T18:00:00')});await p.goto('http://localhost:8803/index.html',{waitUntil:'networkidle'});await T(2000);const ids=await E(prep);
await E(()=>{const d=cdatos();d.cursos[1].escuela='Escuela Dos';d.cursos.forEach((c,i)=>{c.agenda=[{id:'ag'+i,f:i?'2026-08-13':'2026-08-12',tipo:'evaluacion',t:'Evaluación de Fuerzas'}]});cguardar();
 const P=(id,cur,esc,fecha,tema)=>({id,upd:Date.now(),t:tema,data:{modo:'clase',edited:{},v:{tema,curso:cur,institucion:esc,fecha,materia:'fisica',ciclo:'2026'}}});const L=[P('pa','2.º A','Escuela Uno','2026-08-10','Leyes de Newton'),P('pb','2.º A','Escuela Uno','2026-08-19','Rozamiento')];libGuardar([...libLeer(),...L]);d.cursos[0].planes=['pa','pb'];cguardar()});await T(4000);await hoy();
const cl=async s=>{await E(()=>{$('toast').hidden=true});await p.locator(s).first().click();await T(300)},des=async()=>{await p.locator('#toast button').first().click();await T(300)};
const leg=o=>E(o=>{const L=leerLista(LEG_KEY,{});L.licencias=o;guardarLista(LEG_KEY,L);renderTuDia()},o);
ok('sin licencia, nada',!(await tx('#lich')));
// calcular y registrar
await E(()=>abrirLicCalc('corto'));await T(300);await p.fill('#lc-desde','2026-08-10');await p.fill('#lc-n','5');await T(400);
ok('escuelas a elegir',await E(()=>!$('lc-esc-f').hidden&&$('lc-esc').options.length===3));
let r=await E(()=>[...document.querySelectorAll('[data-lcnota],[data-lcsupl]')].map(x=>x.innerText));ok('un papel por escuela',r.length===4&&r.some(t=>/Escuela Uno/.test(t))&&r.some(t=>/Escuela Dos/.test(t)),r);
r=await E(()=>['Escuela Uno','Escuela Dos'].map(n=>JSON.stringify(modeloNotaLic(LC.r,n))));ok('nota con sus cursos',/2\.º A/.test(r[0])&&!/4\.º B/.test(r[0])&&/4\.º B/.test(r[1])&&!/2\.º A/.test(r[1])&&/Escuela Dos/.test(r[1]),r[1].slice(0,900));
r=await E(()=>JSON.stringify(modeloSuplenteLic(LC.r,'Escuela Dos')));ok('la guía no dice la licencia',!/nfermedad|Tratamiento|Herramientas ›/.test(r)&&!/2\.º A/.test(r)&&/4\.º B/.test(r),r.slice(0,900));
ok('gramática',await E(()=>licFrase(licTodas().find(l=>l.id==='anual')).startsWith('anual')&&licFrase(licTodas().find(l=>l.id==='corto')).startsWith('por ')));
await cl('[data-lcnota="Escuela Dos"]');await p.waitForTimeout(500);ok('descarga',/Nota descargada/.test(await tx('#toast')),await tx('#toast'));
await cl('[data-lc=reg]');r=await tx('#toast');ok('registrada',/En «Hoy» tenés/.test(r),r);await S('calc');await hoy();
// antes
r=await tx('#lich');ok('antes',/Tu licencia/.test(r)&&/Vas a perder 4 clases/.test(r)&&/Volvés el/.test(r)&&/Preparar/.test(r)&&!/nfermedad/.test(r),r);await S('antes');await axe('#lich');
ok('evaluación a otra fecha',/Evaluación de 2\.º A el 12\/8/.test(r)&&/Pasar al/.test(r),r);
// durante
await ir('2026-08-10T07:30:00');r=await tx('#lich');ok('durante',/Estás de licencia hasta el/.test(r),r);r=await tx('#tudia');ok('hoy no da clases',/estás de licencia/i.test(r)&&!/Tomar lista|Modo aula|Empieza en/.test(r),r.slice(0,500));
r=w>=1000?await tx('#panel'):r;ok('no pide planificar',!/Falta planificar/.test(r)&&/De licencia/.test(r),r.slice(0,900));await S('durante');
await ir('2026-08-12T18:00:00');r=await E(()=>avisosDelDia().map(a=>a.t));ok('no reclama',!r.some(t=>/lista|tema|notas/i.test(t)&&/1[0-4]\/8/.test(t)),r);
// extender y volver antes
await E(()=>{$('lich-d').open=true});await T(100);await p.fill('#lich-h','2026-08-18');await cl('[data-lich=hasta]');r=await E(()=>leerLista(LEG_KEY,{}).licencias[0]);ok('más días',r.hasta==='2026-08-18'&&+r.dias===9,r);ok('toast',/termina el/.test(await tx('#toast')));await des();ok('deshace',await E(()=>leerLista(LEG_KEY,{}).licencias[0].hasta==='2026-08-14'));
await E(()=>{$('lich-d').open=true});await p.fill('#lich-h','2026-08-11');await cl('[data-lich=hasta]');ok('volvió antes: cuenta',await E(()=>{const e=cpEstado(cdatos().cursos[0]).est.get('2026-08-12');return e.k!=='per'}));await des();
// al volver
await ir('2026-08-15T10:00:00');r=await tx('#lich');ok('vuelta',/Para retomar/.test(r)&&/no diste 4 clases/.test(r)&&/Leyes de Newton/.test(r)&&/Ya la aprobaron/.test(r),r);await S('vuelta');await axe('#lich');
r=await E(()=>avisosDelDia().map(a=>a.t));ok('vuelta: sin reclamos',!r.some(t=>/faltan? (la|el|las)/i.test(t)),r);
r=await E(()=>cdatos().cursos.map(c=>{const e=cpEstado(c);return [e.nPer,e.sinReg.filter(x=>x.iso>='2026-08-10').length,(c.perdidas||[]).length]}));ok('perdidas sin escribir',r.every(x=>x[0]===2&&x[1]===0&&x[2]===0),r);
// notas efectivas: evaluación
await cl('#lich [data-lich=ev]');r=await E(()=>cdatos().cursos[0].agenda[0].f);ok('evaluación corrida',r>'2026-08-14',r);await des();ok('deshace ev',await E(()=>cdatos().cursos[0].agenda[0].f==='2026-08-12'));
// correr clases
r=await E(()=>{const c=cdatos().cursos[0];c.agenda.push({id:'e9',f:'2026-08-19',tipo:'evaluacion',t:'Otra'});const M=licMover(c,'2026-08-10','2026-08-14');c.agenda.pop();return M&&M.mov.map(m=>m.f)});ok('no pisa una evaluación',!r||!r.includes('2026-08-19'),r);
const fs0=await E(()=>['pa','pb'].map(i=>libLeer().find(x=>x.id===i).data.v.fecha));await cl('#lich [data-lich=pl]');const fs1=await E(()=>['pa','pb'].map(i=>libLeer().find(x=>x.id===i).data.v.fecha));ok('corre en orden',fs1[0]>'2026-08-14'&&fs1[1]>fs1[0]&&await E(f=>f.every(x=>horDe(cdatos().cursos[0],x).some(h=>+h.dia===fechaDe(x).getDay())&&!sinClases(fechaDe(x))),fs1),[fs0,fs1]);
await des();ok('deshace plan',JSON.stringify(await E(()=>['pa','pb'].map(i=>libLeer().find(x=>x.id===i).data.v.fecha)))===JSON.stringify(fs0));
await cl('#lich [data-lich=ok]');ok('otorgada',await E(()=>leerLista(LEG_KEY,{}).licencias[0].estado==='Otorgada'));
// suplente
await cl('#lich [data-lich=dio]');r=await E(()=>cdatos().cursos.map(c=>cpEstado(c).nPer));ok('las dio un suplente',r.every(x=>x===0),r);await des();
// Clases
await E(()=>{cdatos().sel=cdatos().cursos[0].id;cguardar();return abrirMiCurso('clases')});await T(300);await cl('[data-cla="ver:2026-08-12"]');r=await tx('.cla-dia, #cur-panel');ok('detalle',/figura una licencia/.test(r)&&!/tu licencia<\//.test(r),r.slice(0,400));await axe('#cur-panel');await S('clases');
await cl('[data-cla="poner:ok"]');ok('marcada dada',await E(()=>cpEstado(cdatos().cursos[0]).est.get('2026-08-12').k==='dada'));await des();
for(const t of ['temas','asis','agenda','semana','entregar','notas'])await E(t=>renderCurTab(t),t);
await E(()=>renderCurTab('agenda'));r=await tx('.agd-cai');ok('agenda avisa',/quedó en una clase que se perdió/.test(r),r);await axe('#cur-panel');await S('agenda');
await E(()=>renderCurTab('temas'));r=await E(()=>ltDatos(cdatos().cursos[0]).faltan);ok('libro no la pide',!JSON.stringify(r).includes('2026-08-1'),r);
// casos: rechazada, lactancia, una escuela
const L=o=>({id:'z1',tipo:'Enfermedad',desde:'2026-08-10',hasta:'2026-08-14',dias:'5',estado:'Pedida',...o});
await leg([L({estado:'Rechazada'})]);ok('rechazada',!(await tx('#lich'))&&await E(()=>cpEstado(cdatos().cursos[0]).nPer===0));
await leg([L({tipo:await E(()=>licTodas().find(l=>l.id==='lactancia').n)})]);ok('lactancia',await E(()=>licLista().length===0));
await leg([L({escuela:'Escuela Dos'})]);r=await E(()=>cdatos().cursos.map(c=>cpEstado(c).nPer));ok('una escuela',r[0]===0&&r[1]===2,r);
await E(()=>{const c=cdatos().cursos[1];c.escuela='Escuela Tres';licRenombrar('Escuela Dos',c);});ok('sigue el nombre',await E(()=>leerLista(LEG_KEY,{}).licencias[0].escuela==='Escuela Tres'));
await leg([L({})]);
// ocultar
await hoy();await cl('#lich [data-lich=no]');ok('oculta',!(await tx('#lich')));await des();ok('vuelve',!!(await tx('#lich')));
// legajo
await E(()=>$('btn-legajo').click());await T(300);await E(()=>{legTab='licencias';renderLegajo()});await T(200);ok('campo escuela en legajo',await E(()=>/Todas mis escuelas/.test($('legajo').innerHTML)));
// secuencia
r=await E(()=>{const c=cdatos().cursos[0];c.salta=['2026-08-12'];return fechasClases('2026-08-10',[1,3],3,c.escuela,c).fechas.map(isoDe)});ok('salta',!r.includes('2026-08-12')&&r.length===3,r);
r=await E(()=>{const c=cdatos().cursos[0];delete c.salta;const l=libLeer().filter(x=>x.id!=='pa'&&x.id!=='pb');l.push({id:'sq',upd:1,t:'Energía',data:{modo:'secuencia',edited:{},v:{tema:'Energía',curso:'2.º A',institucion:'Escuela Uno',fecha:'2026-08-05',dias:'1,3',nclases:'5',materia:'fisica',ciclo:'2026'}}});libGuardar(l);c.planes=['sq'];cguardar();renderTuDia();const M=licMover(c,'2026-08-10','2026-08-14');const a=lsemPlan(c,'2026-08-19',planesDelCurso(c));licCorrer(c,licHoy());return [M&&M.sal,c.salta,JSON.stringify(a),JSON.stringify(lsemPlan(c,'2026-08-19',planesDelCurso(c))),licMoverTxt(M)]});ok('secuencia sigue donde quedó',r[0].length===2&&r[1].length===2&&r[2]!==r[3]&&/sigue donde quedó/.test(r[4]),r);await des();ok('deshace salta',await E(()=>!cdatos().cursos[0].salta));
// PIN
await E(()=>{delete cdatos().cursos[0].salta;prefSet('pin','x');pinOk=false});await hoy();await p.locator('#lich [data-lich=ok]').click();await T(200);ok('pide PIN',await E(()=>!!document.querySelector('dialog[open]')&&leerLista(LEG_KEY,{}).licencias[0].estado==='Pedida'));
}catch(e){ok('corte',0,e.message.slice(0,500))}}));await b.close();console.log(mal?'FALLAS '+mal:'TODO BIEN',bien)})()
