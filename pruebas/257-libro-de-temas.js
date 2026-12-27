const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;
const ok=(w,c,m)=>{if(!c){mal++;console.log('MAL',w,m)}};
(async()=>{const b=await chromium.launch();await Promise.all([[390,'light'],[320,'dark'],[1280,'light'],[760,'dark']].map(async([w,cs])=>{try{
const x=await b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs,acceptDownloads:true}),p=await x.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>ok(w,0,'error '+e.message));p.on('dialog',d=>{ok(w,0,'dialogo');d.accept()});
await p.clock.install({time:new Date('2026-08-20T09:00:00')});await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);
const T=s=>p.locator(s).first().innerText(),ev=(f,a)=>p.evaluate(f,a),n=s=>p.locator(s).count(),foco=()=>ev(()=>{const a=document.activeElement;return a.id||JSON.stringify({...a.dataset})||a.tagName}),click=s=>p.locator(s).first().click(),B=()=>T('#ldt-res'),V=s=>p.inputValue(s);
const ax=async q=>{await p.waitForTimeout(350);await ev(axe);const r=await ev(()=>axe.run('#cur-panel',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}));r.violations.forEach(v=>ok(w,0,q+' '+v.id+' '+v.nodes[0].html.slice(0,150)));ok(w,await ev(()=>{const d=$('micurso').querySelector('.lib-in');return d.scrollWidth<=d.clientWidth+1}),q+' ancho')};
const foto=async q=>{if(process.env.V){await p.waitForTimeout(200);await p.screenshot({path:`v257${q}_${w}.png`})}};
const deshacer=()=>p.locator('#toast button').evaluate(e=>e.click());
await ev(()=>{const D=cdatos(),mk=o=>{const c=cursoNuevo({materia:'fisica',anio:'9',ciclo:'2026',escuela:'Escuela Inventada',alumnos:['Prueba, Ana'],planes:[],...o});D.cursos.push(c);return c};
const c=mk({curso:'3.º B',planes:['s1']}),o=mk({curso:'3.º A'});c.horario=[{dia:2,ini:'07:30',fin:'08:50'},{dia:4,ini:'10:00',fin:'11:20'}];o.horario=[{dia:1,ini:'07:30',fin:'08:50'}];
const P=cpPrevistas(c,2026).L.map(x=>x.iso).filter(f=>f>='2026-05-01'&&f<'2026-08-20'),N=['Movimiento rectilíneo uniforme','Gráficos de posición y tiempo','Aceleración','Caída libre y tiro vertical','Primera ley de Newton: inercia'];
P.forEach((f,i)=>{if(f<'2026-08-04'){c.asis[f]={[c.alumnos[0].id]:'P'};if(i%6!==4)c.temas.push({id:'t'+i,f,tema:N[i%5]+(i>5?' (repaso)':''),act:i%2?'Medición con cronómetro y tabla de datos. Gráfico en la carpeta':'',obs:i%5===2?'Costó la pendiente: retomar con otro ejemplo <b>x</b>':'',val:['bien','','regular','bien','mal'][i%5]})}});
c.perdidas=[{f:'2026-08-13',mot:'paro'}];o.temas=[{id:'o1',f:'2026-08-10',tema:'Trabajo mecánico',act:'Cálculo con cajas'}];
const f=foto();f.modo='secuencia';Object.assign(f.v,{tema:'La energía',curso:'3.º B',materia:'fisica',fecha:'2026-08-04',dias:'2,4',nclases:'5',institucion:'Escuela Inventada',sc1_t:'Formas de la energía',sc1_a:'- Lluvia de ideas\n- Lectura',sc2_t:'Energía cinética',sc2_a:'- Carritos'});const L=libLeer();L.push({id:'s1',upd:1,data:f});libGuardar(L);D.sel=c.id;cguardar();abrirMiCurso('temas')});
await p.waitForSelector('#ldt-res');let R=await ev(()=>{const d=ltDatos(cursoSel());return {f:d.faltan.map(x=>x.f),n:d.T.length,a:d.antes.length,hoy:!!d.hoy}});const ini=R;ok(w,R.hoy&&R.f.slice(-4).join()==='2026-08-04,2026-08-06,2026-08-11,2026-08-18','faltan '+JSON.stringify(R));ok(w,new RegExp(`Faltan ${R.f.length} temas`).test(await B()),'estado '+await B());ok(w,R.a>0&&/Antes hay/.test(await T('.ldt')),'antes');
await ax('inicio');await foto('');ok(w,/No se dio: paro/i.test(await T('#ldt-lib')),'paro');ok(w,!(await n('#ldt-lib b b')),'html');
// completar de a uno
await click('[data-act=ldt-rev]');ok(w,(await foco())==='tm-t'&&await V('#tm-f')===R.f[0],'rev '+await foco());ok(w,/Quedan/.test(await T('.ldt-form'))&&/Seguir con/.test(await T('.ldt-sug')),'form');await ax('form');
await click('[data-act=tema-ok]');ok(w,/Escribí el tema/.test(await T('#toast')),'vacío');
await click('.ldt-sug .btn');ok(w,(await V('#tm-t')).length>5&&(await foco())==='tm-t','usar');await click('.ldt-val [data-v=bien]');await p.fill('#tm-o','Bien <i>');await click('[data-act=tema-ok]');
R=await ev(()=>{const c=cursoSel(),t=c.temas[c.temas.length-1];return {t,f:ltDatos(c).faltan.map(x=>x.f)}});ok(w,R.t.f===ini.f[0]&&R.t.val==='bien'&&R.t.obs==='Bien <i>'&&R.f.length===ini.f.length-1,'guardó '+JSON.stringify(R.t));ok(w,await V('#tm-f')===ini.f[1],'sigue');
await click('[data-act=ldt-saltar]');ok(w,await V('#tm-f')===ini.f[2],'saltea '+await V('#tm-f'));
// planificada
await ev(()=>{LDT.sel='';ltAbrir(cursoSel(),'2026-08-04')});ok(w,await V('#tm-t')==='Formas de la energía'&&/Lluvia de ideas/.test(await V('#tm-a'))&&/Viene de tu planificación/.test(await T('.ldt-form')),'plan '+await V('#tm-t'));ok(w,/no dijiste si esta clase se dio/.test(await T('.ldt-form'))&&/Lo de 3\.º A: Trabajo/.test(await T('.ldt-sug')),'sug '+await T('.ldt-form'));await foto('f');
await p.locator('.ldt-sug .btn',{hasText:'Trabajo'}).click();ok(w,await V('#tm-t')==='Trabajo mecánico'&&await V('#tm-a')==='Cálculo con cajas','otro curso '+await V('#tm-a'));
// borrador
await click('.ldt-l [data-key="f:2026-08-06"]');ok(w,await V('#tm-t')==='Energía cinética','plan 2');ok(w,/cambios sin guardar/.test(await T('.ldt-l [data-key="f:2026-08-04"]')),'borrador');await click('.ldt-l [data-key="f:2026-08-04"]');ok(w,await V('#tm-t')==='Trabajo mecánico','conserva');await click('[data-act=tema-no]');ok(w,(await foco()).includes('f:2026-08-04')&&!/sin guardar/.test(await T('#ldt-lib')),'cancelar '+await foco());
// traer
await click('[data-act=tema-traer]');R=await ev(()=>cursoSel().temas.map(t=>t.f));ok(w,R.includes('2026-08-04')&&!R.includes('2026-08-13'),'traer '+R.slice(-4));ok(w,(await foco())==='ldt-res','foco traer');await deshacer();ok(w,!(await ev(()=>cursoSel().temas.some(t=>t.f==='2026-08-04'))),'deshace traer');
// editar, cambiar fecha, borrar
await click('.ldt-l [data-act=tema-ed]');ok(w,(await foco())==='ldt-h','editar '+await foco());await ax('editar');const id=await ev(()=>LDT.sel.slice(2));await p.fill('#tm-t','Editado "x" <b>');await click('[data-act=tema-ok]');ok(w,await ev(i=>cursoSel().temas.find(t=>t.id===i).tema,id)==='Editado "x" <b>'&&(await foco()).includes(id),'edita '+await foco());
await p.keyboard.press('Enter');await click('[data-act=tema-del]');ok(w,!(await ev(i=>cursoSel().temas.some(t=>t.id===i),id))&&(await foco())==='ldt-res','borra');await deshacer();ok(w,await ev(i=>cursoSel().temas.some(t=>t.id===i),id),'deshace borrar');
// nueva
await click('[data-act=ldt-abrir][data-key=nueva]');await p.fill('#tm-f','2026-08-13');await p.fill('#tm-t','Recuperación');await click('[data-act=tema-ok]');ok(w,/figura como clase perdida/.test(await T('#toast')),'perdida '+await T('#toast'));
await click('[data-act=ldt-abrir][data-key=nueva]');await p.fill('#tm-f','2026-08-13');ok(w,/ya tiene anotado «Recuperación»/.test(await T('#ldt-otro')),'otro');await p.fill('#tm-f','');await p.fill('#tm-t','z');await click('[data-act=tema-ok]');ok(w,(await foco())==='tm-f','sin fecha');await click('[data-act=tema-no]');ok(w,(await foco()).includes('nueva'),'foco nueva');
// foto
await click('.ldt-l [data-act=tema-ed]');await p.setInputFiles('#ldt-foto',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==','base64')});await p.waitForSelector('.ldt-form .foto img');ok(w,1);await click('[data-act=tema-no]');await p.waitForSelector('.ldt-fot .foto img');
// buscar y meses
await p.fill('#ldt-q','caida');ok(w,/Caída libre/.test(await T('#ldt-lib'))&&!/Aceleración/.test(await T('#ldt-lib')),'buscar');await p.fill('#ldt-q','zzz');ok(w,/Ninguna clase dice/.test(await T('#ldt-lib')),'nada');await p.fill('#ldt-q','');
await ev(()=>{LDT.ab={};reCur()});const m=p.locator('.ldt-mes').last();ok(w,!(await m.evaluate(e=>e.open)),'mes cerrado');await m.locator('summary').click();await click('.ldt-l [data-act=tema-ed]');ok(w,await p.locator('.ldt-mes').last().evaluate(e=>e.open),'mes queda');await ev(()=>{document.querySelectorAll('.ldt-mes').forEach(d=>d.open=true)});await ax('todo');await click('[data-act=tema-no]');
if(process.env.V)await p.locator('.ldt').screenshot({path:`v257t_${w}.png`});
await click('.ldt-mem .linkbtn');ok(w,(await foco())==='ldt-h','memoria');
// clase perdida y no se dio
await ev(()=>{LDT.sel='';cursoSel().temas=cursoSel().temas.filter(t=>t.f!=='2026-08-13');reCur()});await click('.ldt-per button');ok(w,(await foco())==='cla-t'&&await ev(()=>CL.sel)==='2026-08-13','a clases');
await ev(()=>ltAbrir(cursoSel(),'2026-08-06'));await click('.ldt-form [data-act=ldt-clase]');ok(w,await ev(()=>CL.sel+state.tabs.cur)==='2026-08-06clases','no se dio');await click('.cla-det [data-cla=tema]');ok(w,await V('#tm-f')==='2026-08-06'&&(await foco())==='tm-t','vuelve '+await foco());
await click('[data-act=ldt-antes]');ok(w,!/Antes hay/.test(await T('.ldt')),'sumadas');await ev(()=>{LDT.antes=false;LDT.sel='';reCur()});
// documentos
R=await ev(()=>{const c=cursoSel(),r=o=>modeloTemas(c,o).secs[0].table.rows;return {a:r().length,t:c.temas.length,p:r({perd:true}).filter(x=>/No se dio: paro/.test(x[2])).length,b:r({blanco:true}).filter(x=>!x[2]).length,f:ltDatos(c).faltan.length,per:r({per:1}).length,n:r({per:1})[0][0],s:modeloTemas(c,{per:'1'}).subtitulo}});ok(w,R.a===R.t&&R.p===1&&R.b===R.f&&R.per<R.a&&+R.n>1&&/2\.º trimestre/.test(R.s),'modelo '+JSON.stringify(R));
if(w===1280){await p.selectOption('#ldt-per','1');await p.check('[data-ldt=perd]');await p.check('[data-ldt=blanco]');for(const f of ['docx','pdf','xlsx']){const [d]=await Promise.all([p.waitForEvent('download',{timeout:40000}),click(`.ldt [data-f="${f}"]`)]);await d.saveAs('lt.'+f);console.log(d.suggestedFilename())}
console.log('ms',await ev(()=>{const t=performance.now();for(let i=0;i<10;i++)htmlTemas(cursoSel());return (performance.now()-t)/10}))}
// tu semana
await ev(()=>{$('micurso').close()});R=await ev(()=>{const d=document.createElement('button');d.dataset.lsem='tema';d.dataset.cid=cursoSel().id;d.dataset.iso='2026-08-18';document.body.append(d);d.click();d.remove()});await p.waitForTimeout(400);R=await ev(()=>LDT.sel);ok(w,R==='f:2026-08-18'&&(await foco())==='tm-t','semana '+R+await foco());
// sin horario, vacío, otro curso
await ev(()=>{const D=cdatos();D.sel=D.cursos.find(c=>c.curso==='3.º A').id;reCur()});ok(w,/^(Falta|El libro)/.test(await B())&&!(await n('.ldt-form')),'otro curso '+await B());
await ev(()=>{const c=cursoSel();c.horario=[];c.temas=[];reCur()});ok(w,/en blanco/.test(await B())&&/Cargá el horario/.test(await T('.ldt')),'vacío');await ax('vacío');await foto('v');
await ev(()=>{const D=cdatos();D.sel=D.cursos.find(c=>c.curso==='3.º B').id;LDT.sel='';reCur()});await p.addStyleTag({content:'html{font-size:24px!important}#cur-panel *{font-size:max(1em,20px)}'});await click('[data-act=ldt-rev]');ok(w,await ev(()=>{const d=$('micurso').querySelector('.lib-in');return d.scrollWidth<=d.clientWidth+1}),'24px');
}catch(e){ok(w,0,'corte '+e.message.slice(0,300))}}));console.log(mal?mal+' MAL':'TODO BIEN');await b.close()})()
