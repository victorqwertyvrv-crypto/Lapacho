const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;
const ok=(w,c,m)=>{if(!c){mal++;console.log('MAL',w,m)}};
(async()=>{const b=await chromium.launch();for(const [w,cs] of [[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].filter(z=>!process.env.W||process.env.W.split(',').includes(String(z[0])))){try{
const x=await b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs}),p=await x.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>ok(w,0,'error '+e.message));p.on('dialog',d=>d.accept());
await p.clock.install({time:new Date('2026-08-20T08:20:00')});await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
const T=s=>p.locator(s).first().innerText(),ev=(f,a)=>p.evaluate(f,a),n=s=>p.locator(s).count();
const nt=()=>ev(()=>{const t=$('toast');if(t)t.hidden=true}),click=async s=>{await nt();await p.locator(s).first().click()},tt=()=>ev(()=>$('toast').innerText),desh=()=>p.locator('#toast button').evaluate(e=>e.click());
const ax=async(q,r='#grdlg')=>{await p.waitForTimeout(300);await ev(axe);const z=await ev(r=>axe.run(r,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}),r);z.violations.filter(v=>!/region|landmark|page-has/.test(v.id)).forEach(v=>ok(w,0,q+' '+v.id+' '+v.nodes[0].html.slice(0,170)));ok(w,await ev(r=>[document.querySelector(r),...document.querySelectorAll(r+' *')].every(d=>d.scrollWidth<=d.clientWidth+1||getComputedStyle(d).overflowX==='visible'||/sr-only/.test(d.className)||d.matches('select,input,textarea')),r),q+' ancho')};
const foto=async(q,s='#grdlg')=>{if(process.env.V){await nt();if(s==='#grande'){await p.screenshot({path:`v269${q}_${w}.png`});return}await p.setViewportSize({width:w,height:s==='#grande'?800:2600});await p.waitForTimeout(250);await p.locator(s).first().screenshot({path:`v269${q}_${w}.png`});await p.setViewportSize({width:w,height:850})}};
await ev(()=>{const D=cdatos(),N=['Alfa, Ana','Beta <b>x</b>, Beto','Gama Fernández, Gabriela Soledad','Delta, Dana','Épsilon, Emi','Zeta, Zoe','Eta, Elio','Theta, Teo','Iota, Inés','Kappa, Kevin','Lambda, Luz','Mi, Mateo','Ni, Nora','Omega, Olga','Pi, Paz','Rho, Rocío','Sigma, Simón'];
const mk=(q,N)=>{const c=cursoNuevo({materia:'fisica',anio:'9',ciclo:'2026',escuela:'Escuela Inventada',planes:[],curso:q,alumnos:N});c.periodos=[{ini:'2026-03-02',fin:'2026-05-29'},{ini:'2026-06-01',fin:'2026-09-04'},{ini:'2026-09-07',fin:'2026-12-18'}];D.cursos.push(c);return c};
const c=mk('3.º B',N);window.A=c.alumnos.map(a=>a.id);window.CID=c.id;c.evals=[{id:'e1',t:'Prueba',f:'2026-08-06',p:1},{id:'e2',t:'Informe',f:'2026-08-13',p:1}];A.forEach((a,i)=>{if(i<16)c.notas[a]={e1:String(4+i%6),e2:String([6,5,7,8,9,6,5][i%7])}});
c.asis['2026-08-20']={};A.forEach((a,i)=>c.asis['2026-08-20'][a]=i>13?'A':'P');
c.grupos={hist:[{id:'h1',f:'2026-08-10',est:'trabajo',base:'per',g:[{a:[A[4],A[3]],b:[A[0],A[6]]},{a:[A[10],A[9]],b:[A[1],A[7]]}],reg:{'2026-08-10':{0:'bien',1:'ayuda'}}}],noJuntar:[],apoyo:[]};
window.CSIN=mk('1.º A',N.slice(0,7)).id;window.CVAC=mk('2.º C',[]).id;D.sel=c.id;cguardar()});
const G=()=>ev(()=>GP.grupos.map(g=>gpIds(g))),H=()=>ev(()=>gpDatos(cursoSel()).hist.map(h=>({id:h.id,g:h.g.map(x=>[...x.a,...x.b]),est:h.est,reg:h.reg}))),est=v=>p.locator(`[name=gp-est][value=${v}]`).check();
await ev(()=>abrirMiCurso('notas'));await click('[data-act="grupos-notas"]');await p.waitForTimeout(250);
ok(w,await n('.gpm')===4,'mesas '+await n('.gpm'));ok(w,/4 grupos: 2 de 4 y 2 de 3/.test(await T('.gpm-tot')),await T('.gpm-tot'));ok(w,/quienes vinieron hoy, 14 de 17/.test(await T('#gp-res')),await T('#gp-res'));ok(w,await n('#grdlg b x, .gpm b:not(small b)')===0,'xss');
ok(w,(await H()).length===1,'abrir no guarda');
await p.check('#gp-ver');await foto('a');await ax('grupos');await p.uncheck('#gp-ver');
// cambiar de lugar
let g=await G();await click(`[data-gpal="${g[0][0]}"]`);ok(w,/Elegiste a/.test(await T('#gp-ay'))&&await n('.gpm-aca')===3,'elegido');await foto('b');await ax('elegido');
await click(`[data-gpal="${g[1][0]}"]`);let g2=await G();ok(w,g2[1].includes(g[0][0])&&g2[0].includes(g[1][0]),'intercambio');
// usar, cambiar después y ver que el historial acompaña
await click('[data-gp=proyectar]');await p.waitForTimeout(600);ok(w,await n('#grande .gpm-g>li')===4&&!/Beta x/.test(''),'pantalla');await foto('c','#grande');await ax('pantalla','#grande');await ev(()=>cerrarGrande());await p.waitForTimeout(400);
let h=await H();ok(w,h.length===2&&JSON.stringify(h[1].g)===JSON.stringify(g2),'guarda');
await click(`[data-gpal="${g2[0][0]}"]`);await click('[data-gpaca="3"]');g=await G();ok(w,g[3].includes(g2[0][0])&&JSON.stringify((await H())[1].g)===JSON.stringify(g),'pasar y guardar');
// reabrir: siguen los de hoy
await ev(()=>{cerrarDialogo('grdlg');abrirGrupos()});ok(w,JSON.stringify(await G())===JSON.stringify(g)&&/usaste hoy/.test(await T('#gp-res')),'reabrir');
// llega alguien tarde
await ev(()=>{cursoSel().asis['2026-08-20'][A[14]]='T';cguardar();cerrarDialogo('grdlg');abrirGrupos()});ok(w,/Sin grupo/.test(await T('.gpm-sin'))&&await n('.gpm-sin .gpm-p')===1,'sin grupo');await foto('d');
await click('.gpm-sin .gpm-p');await click('[data-gpaca="0"]');ok(w,await n('.gpm-sin')===0&&(await H())[1].g[0].length===4,'entra');
// modo aula: los de hoy, con registro
await click('[data-gp=aula]');ok(w,/modo aula/.test(await tt()),'aula');await ev(()=>{cerrarDialogo('grdlg');abrirAula(CID)});await p.waitForTimeout(200);await click('#aula .aula-tabs [data-tab=herr]');ok(w,await n('.gp-reg>li')===4,'aula reg');await click('[data-greg="0:bien"]');await click('[data-greg="2:ayuda"]');
await ev(()=>{cerrarAula();abrirAula(CID)});await p.waitForTimeout(200);await click('#aula .aula-tabs [data-tab=herr]');ok(w,await n('.gp-reg>li')===4&&await n('[data-greg][aria-pressed=true]')===2,'aula al reabrir');
await p.selectOption('#gr-modo','acomp');await click('[data-aact=grupos]');ok(w,(await H()).length===3,'con registro suma otro');const a1=JSON.stringify((await H())[2].g);for(let i=0;i<3;i++)await click('[data-aact=grupos]');ok(w,(await H()).length===3&&JSON.stringify((await H())[2].g)!==a1,'armar de nuevo no llena el historial');
await click('[data-aact=grupos-ver]');await p.waitForTimeout(500);ok(w,await n('#grande .gpm-g>li')>=3,'aula pantalla');await ev(()=>{cerrarGrande()});await p.waitForTimeout(400);await ev(()=>{cerrarAula();abrirGrupos()});
// otros y volver
const v0=JSON.stringify(await G());const vistos=new Set([v0]);for(let i=0;i<6;i++){await click('[data-gp=otra]');vistos.add(JSON.stringify(await G()))}ok(w,vistos.size>=6,'variedad '+vistos.size);
const v1=JSON.stringify(await G());await click('[data-gp=otra]');await click('[data-gp=volver]');ok(w,JSON.stringify(await G())===v1,'volver');
// rompecabezas
await est('rompe');await p.fill('#gp-partes','Primera ley\nSegunda ley\nTercera ley\nPeso');await p.waitForTimeout(100);let R=await ev(()=>gpParaCurso().map(g=>[...new Set(g.map(a=>a.p))].length));ok(w,R.length===3&&R.every(k=>k===4),'todas las partes '+R);ok(w,await n('.gpm-exp li')===5,'expertos');ok(w,await ev(()=>document.activeElement.id==='gp-partes'),'foco partes');await foto('e');await ax('rompe');
await click('[data-gp=proyectar]');await p.waitForTimeout(500);ok(w,await n('#grande .exp>li')===5,'expertos pantalla');await foto('f','#grande');await ev(()=>cerrarGrande());await p.waitForTimeout(400);
await ev(()=>{cerrarDialogo('grdlg');abrirGrupos()});ok(w,await p.isChecked('[name=gp-est][value=rompe]')&&/Peso/.test(await p.inputValue('#gp-partes')),'reabre rompecabezas');
// cabezas
await est('cabezas');const S=[];for(let i=0;i<25;i++){await click('[data-gp=sortear]');S.push(await T('#gp-sorteo'))}const mx=await ev(()=>Math.max(...GP.grupos.map(g=>gpIds(g).length)));ok(w,S.every(s=>+/número (\d)/.exec(s)[1]<=mx),'número');const Q=new Set(),NG=(await G()).length;for(let i=0;i<NG;i++){await click('[data-gp=sortear-g]');Q.add(await T('#gp-sorteo'))}ok(w,Q.size===NG,'sorteo de grupo sin repetir');await foto('g');
// parejas y tutoría
await est('tutoria');ok(w,/7 grupos|parejas|trío/.test(await T('.gpm-tot'))&&/empieza explicando/.test(await T('#gp-pie')),await T('.gpm-tot'));await foto('h');await ax('tutoria');await est('pds');ok(w,/alfabético/.test(await T('#gp-pie')),'pds pie');
await est('trabajo');await p.selectOption('#gp-k','3');ok(w,/grupos/.test(await T('.gpm-tot')),'de a 3');
// restricciones
await click('#gp-restr>summary');g=await G();await p.selectOption('#gp-nj1',g[0][0]);await p.selectOption('#gp-nj2',g[0][1]);await click('[data-gp=nj-add]');g2=await G();ok(w,!g2.some(q=>q.includes(g[0][0])&&q.includes(g[0][1])),'no juntar');ok(w,await ev(()=>document.querySelector('#gp-restr').open),'sigue abierto');
{const [u,v]=[g[0][0],g[0][1]];const j=g2.findIndex(q=>q.includes(v));await click(`[data-gpal="${u}"]`);if(await n(`[data-gpaca="${j}"]`)){await click(`[data-gpaca="${j}"]`);ok(w,/pediste no juntarlos/.test(await T('.lc-av')),'aviso al mover')}}
await click('[data-gpnjdel]');ok(w,await n('[data-gpnjdel]')===0,'quitar nj');await desh();ok(w,await n('[data-gpnjdel]')===1,'deshacer nj');await p.locator('[data-gpap]').nth(2).check();ok(w,/Necesita apoyo/.test(await T('.gpm-l')),'apoyo');await p.check('[data-gpcond]');
// seguimiento
await click('#gp-seg>summary');ok(w,/trabajó bien el grupo 1; pidió ayuda el grupo 2/.test(await ev(()=>$('gp-seg-in').innerText))&&await n('.gpm-seg-l li')===4,await ev(()=>$('gp-seg-in').innerText.slice(0,500)));await foto('i');await ax('todo');
const nh=(await H()).length;await click('[data-gpdel]');ok(w,(await H()).length===nh-1,'quitar');await desh();ok(w,(await H()).length===nh,'deshacer');
// documentos
const M=await ev(()=>{const o=GP.est;const r=['trabajo','rompe','cabezas','pds','tutoria'].map(e=>{GP.est=e;gpArmar();const m=modeloGruposAula();return m.secs[0].table.rows.every(f=>f.length===m.secs[0].table.head.length&&m.secs[0].table.w.length===f.length)&&modeloAutoevalGrupo().secs.length===GP.grupos.length});GP.est=o;return r});ok(w,M.every(Boolean),'documentos '+M);
await ev(()=>{cerrarDialogo('grdlg');abrirGrupos()});for(const k of ['word','autoeval']){if(k==='autoeval')await ev(()=>document.querySelector('[data-gp=autoeval]').closest('details').open=true);const [d]=await Promise.all([p.waitForEvent('download',{timeout:15000}),click(`[data-gp=${k}]`)]);ok(w,/docx$/.test(d.suggestedFilename()),k)}
// base de otro curso, sin notas, sin lista
await p.selectOption('#gp-base','ev:e1');await ev(()=>{cerrarDialogo('grdlg');cdatos().sel=CSIN;abrirGrupos()});ok(w,await p.inputValue('#gp-base')==='per'&&/salieron al azar/.test(await T('#gp-res'))&&!/quien acompaña/.test(await T('#gp-ay')),'sin notas '+await T('#gp-res'));const z=new Set();for(let i=0;i<5;i++){z.add(JSON.stringify(await G()));await click('[data-gp=otra]')}ok(w,z.size>1,'azar');
await ev(()=>{cerrarDialogo('grdlg');cdatos().sel=CVAC;abrirGrupos()});ok(w,/todavía no tiene estudiantes/.test(await T('#gp-res')),'vacío');await click('[data-gp=proyectar]');ok(w,await ev(()=>$('grande').hidden),'vacío no proyecta');
// escala 100 y pasar datos
ok(w,await ev(()=>{cdatos().sel=CID;const c=cursoSel(),D=gpDatos(c);D.apoyo=[A[2]];D.noJuntar=[[A[2],A[5]],[A[2],A[16]]];pasarDatos(c,A[2],A[16]);return D.apoyo.join()===A[16]&&D.noJuntar.length===1&&D.noJuntar[0][0]===A[16]&&!JSON.stringify(D.hist).includes(A[2]+'"')}),'pasar datos');
await x.close()}catch(e){ok(w,0,'corte '+e.message.slice(0,400))}}
await b.close();console.log(mal?mal+' MAL':'TODO BIEN')})();
