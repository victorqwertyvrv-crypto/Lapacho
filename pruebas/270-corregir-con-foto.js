const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;
const ok=(w,c,m)=>{if(!c){mal++;console.log('MAL',w,m)}};
(async()=>{const b=await chromium.launch();for(const [w,cs] of [[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].filter(z=>!process.env.W||process.env.W.split(',').includes(String(z[0])))){try{
const x=await b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs}),p=await x.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>ok(w,0,'error '+e.message));p.on('dialog',d=>d.accept());
await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);await p.addScriptTag({content:fs.readFileSync(__dirname+'/comun/fotos-de-hojas.js','utf8')});
const T=s=>p.locator(s).first().innerText(),ev=(f,a)=>p.evaluate(f,a),n=s=>p.locator(s).count(),nt=()=>ev(()=>{const t=$('toast');if(t)t.hidden=true}),click=async s=>{await nt();await p.locator(s).first().click()},tt=()=>ev(()=>$('toast').innerText),desh=()=>p.locator('#toast button').evaluate(e=>e.click());
const ax=async q=>{await nt();await p.waitForTimeout(200);await ev(axe);const z=await ev(()=>axe.run('#corregir',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}));z.violations.filter(v=>!/region|landmark|page-has/.test(v.id)).forEach(v=>ok(w,0,q+' '+v.id+' '+v.nodes[0].html.slice(0,170)));const m=await ev(()=>[document.querySelector('#corregir'),...document.querySelectorAll('#corregir *')].filter(d=>!(d.scrollWidth<=d.clientWidth+1||getComputedStyle(d).overflowX==='visible'||/sr-only|katex/.test(d.className)||d.closest('.katex')||d.matches('select,input'))).map(d=>d.className||d.tagName));ok(w,!m.length,q+' ancho '+m)};
const foto=async q=>{if(process.env.V){await nt();await p.setViewportSize({width:w,height:3000});await p.waitForTimeout(250);await p.locator('#corregir').screenshot({path:`v270${q}_${w}.png`});await p.setViewportSize({width:w,height:850})}};
const F=await ev(async()=>{const D=cdatos(),c=cursoNuevo({materia:'fisica',anio:'9',ciclo:'2026',escuela:'Escuela Inventada',planes:[],curso:'3.º B',alumnos:['Alfa, Ana','Beta <b>x</b>, Beto','Gama Fernández, Gabriela Soledad','Delta, Dana','Épsilon, Emi','Zeta, Zoe']});D.cursos.push(c);D.sel=c.id;window.A=c.alumnos.map(a=>a.id);cguardar();
const Q=[];for(let i=0;i<9;i++)Q.push(i%4===3?{id:'v'+i,tipo:'vf',e:'¿Es cierto que un cuerpo que se mueve siempre tiene una fuerza en el sentido del movimiento?',op:[],ok:'F',pts:''}:{id:'m'+i,tipo:'mc',e:'Pregunta inventada '+i+' con $F = m \\cdot a$',op:['5 N','10 N','15 N','20 N'],ok:i%4,pts:''});Q.push({id:'d1',tipo:'des',e:'Explicá',op:[],ok:'',pts:'3'});
guardarLista(PREG_KEY,Q);PRUEBA.sel=Q.map(q=>q.id);$('pr-tit').value='Dinámica';$('pr-ver').value='2';const H=hojaDesdePrueba();guardarHoja(H);window.HH=H;
PRUEBA.sel=['m0','m1'];$('pr-tit').value='Otra';$('pr-ver').value='1';guardarHoja(hojaDesdePrueba());
const pg=await F207.paginas(H),B={};Q.forEach(q=>{if(q.tipo!=='des')B[q.id]=q.ok});const u8=async(v,l,m)=>{const f=await F207.foto(F207.marcar(pg[v==='A'?0:1],F207.marcasDe(H,v,l,{...B,...m})),{W:900,H:1200});return [...new Uint8Array(await f.arrayBuffer())]};
return Promise.all([u8('A',1,{}),u8('B',2,{m1:3,v3:'V'}),u8('A',3,{m1:3,v3:'V',m2:[1,2]}),u8('A',4,{m1:3,v3:null}),u8('A',4,{}),u8('A',30,{m1:0}),[1,2,3]])});
const files=F.map((d,i)=>({name:`hoja${i}.jpg`,mimeType:'image/jpeg',buffer:Buffer.from(d)}));
await ev(()=>{CR.hoja=HH.id;abrirMiCurso('notas')});await p.waitForTimeout(500);await ev(()=>abrirCorregir());await ax('vacío');
await p.setInputFiles('#cr-file',files);await p.waitForSelector('.crr-tot',{timeout:40000});await p.waitForTimeout(200);
ok(w,/6 hojas leídas y 1 foto que no sirvió/.test(await T('.crr-tot')),await T('.crr-tot'));ok(w,await n('.crr')===7,'filas');ok(w,/Para retomar/.test(await T('#cr-res'))&&/4 marcaron|3 marcaron «20 N»/.test(await T('#cr-res')),await T('#cr-res'));ok(w,await n('.crr-e .katex')>0,'fórmula en enunciado');ok(w,/Sin hoja: Emi Épsilon; Zoe Zeta/.test(await T('#cr-res')),'sin hoja');ok(w,!await n('.crr b x, #cr-res x'),'xss');
ok(w,await n('.crr-l .aviso-c')>=3,'avisos');ok(w,/número de lista 30, y el curso tiene 6/.test(await T('[data-cri="5"]')),'lista 30');
ok(w,/mal la 2; con dos marcas la 3|mal las 2 y 4; con dos marcas la 3/.test(await T('[data-cri="2"]')),await T('[data-cri="2"]'));
// pendiente de desarrollo: nada para cargar
ok(w,/Guardar las fotos/.test(await T('[data-cr=cargar]')),'sin notas todavía');
// desarrollo
const pon=async(i,v)=>{await p.locator(`[data-crd^="${i}:"]`).fill(v);await p.keyboard.press('Tab');await p.waitForTimeout(60)};
await pon(0,'3');ok(w,await p.inputValue('[data-crn="0"]')==='10','nota 10 '+await p.inputValue('[data-crn="0"]'));ok(w,await ev(()=>$('cr-panel').contains(document.activeElement)&&document.activeElement!==document.body),'foco sigue');
await pon(1,'9');ok(w,/de 0 a 3/.test(await tt())&&await p.getAttribute('[data-crd^="1:"]','aria-invalid')==='true','tope');await pon(1,'1,5');await pon(2,'2');
// corregir círculos
await click('[data-crab="2"]>summary');await click('[data-crq="2:2"]');ok(w,await n('.crr-op [data-cro]')===5,'opciones');await foto('a');await ax('hoja');const na=await p.inputValue('[data-crn="2"]');await click('[data-cro="2:2"]');ok(w,await p.inputValue('[data-crn="2"]')!==na&&!/dos marcas/.test(await T('[data-cri="2"] .crr-pt')),'corrige círculo');ok(w,await ev(()=>document.activeElement.dataset.crq==='2:2')&&await ev(()=>document.querySelector('[data-crab="2"]').open),'foco y abierto');
await click('[data-cri="2"] .crr-foto>summary');await p.waitForTimeout(300);ok(w,await ev(()=>{const i=document.querySelector('.crr-foto img');return i&&i.naturalWidth>0}),'foto');
// repetidas
await pon(3,'0');await pon(4,'3');ok(w,/3 notas/.test(await T('[data-cr=cargar]')),'repetidas no se cargan '+await T('[data-cr=cargar]'));
// cerrar y reabrir, cambiar de prueba y volver
await ev(()=>{cerrarDialogo('corregir');abrirCorregir()});ok(w,await n('.crr')===7,'reabrir conserva');const o=await ev(()=>leerLista(HOJA_KEY,[]).find(h=>h.id!==HH.id).id);await p.selectOption('#cr-h',o);ok(w,await n('.crr')===0,'otra prueba');await p.selectOption('#cr-h',await ev(()=>HH.id));ok(w,await n('.crr')===7&&await p.inputValue('[data-crn="0"]')==='10','vuelve');
// cargar
await click('[data-cr=cargar]');await p.waitForFunction(()=>/cargadas/.test($('toast').innerText)&&!$('toast').hidden);let N=await ev(()=>{const c=cursoCR();return {ev:c.evals.length,n:A.map(a=>(c.notas[a]||{})[CR.eid]||''),e:CR.eid}});ok(w,N.ev===1&&N.n[0]==='10'&&N.n[1]&&N.n[2]&&!N.n[3],'carga '+JSON.stringify(N));ok(w,await n('.crr-ok')===3&&await ev(()=>$('corregir').open),'marcadas');
const fots=()=>ev(async()=>{const db=await fotosDB();return new Promise(r=>{const q=db.transaction('fotos').objectStore('fotos').count();q.onsuccess=()=>r(q.result)})});ok(w,await fots()===3,'fotos '+await fots());
await desh();await p.waitForTimeout(400);ok(w,await ev(()=>cursoCR().evals.length===0&&!Object.values(cursoCR().notas).some(m=>Object.values(m).some(Boolean))),'deshacer');ok(w,await fots()===0,'deshacer fotos');
await click('[data-cr=cargar]');await p.waitForFunction(()=>document.querySelectorAll('.crr-ok').length===3);
// cambiar una nota ya cargada: pide confirmar
await p.fill('[data-crn="0"]','8');await p.keyboard.press('Tab');await p.waitForTimeout(80);ok(w,/Ya tiene 10 en esa evaluación. Reemplazarla por 8/.test(await T('[data-cri="0"]'))&&/sería 10/.test(await T('[data-cri="0"]')),await T('[data-cri="0"]'));
await click('[data-crx="4"]');ok(w,await n('.crr')===6,'quitar');await desh();ok(w,await n('.crr')===7,'deshacer quitar');await click('[data-crx="4"]');await foto('b');await ax('fin');
await p.check('[data-crp="0"]');await click('[data-cr=cargar]');await p.waitForFunction(()=>document.querySelectorAll('.crr-ok').length===4);N=await ev(()=>A.map(a=>(cursoCR().notas[a]||{})[CR.eid]||''));ok(w,N[0]==='8'&&N[3]&&await fots()===4,'reemplaza '+N+' '+await fots());
// versión mal elegida
await click('[data-crab="1"]>summary');await p.selectOption('[data-crv="1"]','A');await p.waitForTimeout(1500);ok(w,await n('[data-crv="1"]')===1,'versión');
// respuesta cambiada en el banco
await ev(()=>{const l=leerLista(PREG_KEY,[]);l.find(q=>q.id==='m1').ok=3;guardarLista(PREG_KEY,l);renderCorregir()});ok(w,/cambiaste la respuesta correcta de la pregunta 2/.test(await T('#cr-res')),'clave');await click('[data-cr=clave]');ok(w,!/cambiaste/.test(await T('#cr-res')),'clave nueva');
await click('[data-cr=ver]');ok(w,await ev(()=>$('micurso').open&&!$('corregir').open)&&await n('[data-nota]')>0,'ver en notas');
await x.close()}catch(e){ok(w,0,'corte '+e.message.slice(0,400))}}
await b.close();console.log(mal?mal+' MAL':'TODO BIEN')})();
