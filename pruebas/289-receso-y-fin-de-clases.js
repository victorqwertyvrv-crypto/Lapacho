const {chromium}=require('playwright');const fs=require('fs'),prep=require('./comun/curso-inventado.js');
const AX=require.resolve('axe-core/axe.min.js');
let n=0,mal=0;const ok=(c,t,x)=>{n++;if(!c){mal++;console.log('MAL',t,x===undefined?'':JSON.stringify(x).slice(0,400))}};
(async()=>{const b=await chromium.launch();await Promise.all([[390,'light'],[390,'dark'],[320,'dark'],[1280,'dark']].map(async([w,tema])=>{const T=t=>w+' '+tema+' '+t;
const c=await b.newContext({viewport:{width:w,height:w>800?900:844},colorScheme:tema,isMobile:w<800,hasTouch:w<800,bypassCSP:true,serviceWorkers:'block'});const p=await c.newPage();p.setDefaultTimeout(9000);const er=[];p.on('pageerror',e=>er.push(e.message));
const E=(f,a)=>p.evaluate(f,a),run=ms=>p.clock.runFor(ms||400),dia=async f=>{await p.clock.setSystemTime(new Date(f+'T10:00:00'));await E(()=>{renderTuDia();const A=document.querySelector('.app');A.dataset.sec='hoy';A.dataset.dsec='inicio'});await run()};
await p.clock.install({time:new Date('2026-12-10T10:00:00')});await p.goto('http://localhost:8803/index.html');await run(3000);await E(prep);await run(800);
await E(t=>{document.documentElement.dataset.theme=t},tema);
await E(()=>{REN_NO.clear();renovarCursos(2027,cursosARenovar(2027));const k=cdatos().cursos[0];k.alumnos=[{id:'n1',n:'Acosta, Lía'}];cdatos().sel=k.id;cguardar()});
await dia('2027-05-10');ok(!(await p.locator('[data-tdact=calreceso]').count()),T('mayo sin aviso'));
await dia('2027-06-07');ok(await p.locator('#tudia [data-tdact=calreceso]').count()===1,T('junio avisa'),await E(()=>document.querySelector('.td-av')?.innerText));
await p.locator('#tudia [data-tdact=calreceso]').click();await run();
ok(await E(()=>$('diasesc').open&&document.activeElement.id==='de-cal-s'&&document.querySelector('.de-cal').open),T('abre y enfoca'));
const sob=await E(()=>{const d=$('diasesc');return d.scrollWidth-d.clientWidth});ok(sob<=0,T('sobra'),sob);
if(AX){await p.addScriptTag({path:AX}).catch(e=>ok(0,'axe',e.message));const v=await E(async()=>{const r=await Promise.race([axe.run('#diasesc')]);return r.violations.map(v=>v.id+':'+v.nodes[0].html.slice(0,120))}).catch(e=>[String(e)]);ok(!v.length,T('axe'),v)}
const g=async(a,b2,f)=>{for(const [k,v] of [['a',a],['b',b2],['f',f]])await p.fill('#de-cal-'+k,v);await p.click('[data-de=calok]');await run();return (await p.locator('#de-cal-msg').innerText())||(await p.locator('#de-cal-s').innerText())+' '+await E(()=>[...document.querySelectorAll('.toast,#toast')].map(x=>x.innerText).join(' '))};
ok(/Falta el último/.test(await g('2027-07-12','','')),T('incompleto'));ok(await E(()=>document.activeElement.id==='de-cal-b'&&document.activeElement.getAttribute('aria-invalid')==='true'),T('foco error'));
ok(/antes de empezar/.test(await g('2027-07-12','2027-07-05','')),T('al revés'));ok(/junio y agosto/.test(await g('2027-02-12','2027-02-15','')),T('mes'));ok(/noviembre/.test(await g('','','2027-08-01')),T('fin mal'));ok(!(await E(()=>leerPref().calMio)),T('no guardó'));
/* lo escrito no se pierde al tocar otra parte */
await p.fill('#de-cal-a','2027-07-12');await E(()=>renderDE());ok(await p.inputValue('#de-cal-a')==='2027-07-12',T('borrador'));
const antes=await E(()=>({sem:semanasLectivas(2027).length,cl:cpEstado(cdatos().cursos[0]).est.size,fin:cdatos().cursos[0].periodos.at(-1).fin}));
let m=await g('2027-07-12','2027-07-23','2027-12-17');ok(/Receso del 12\/7 al 23\/7 y último día, el 17\/12\.[^]*Un curso cierra su último período el 17\/12/.test(m),T('guardó'),m);
await p.screenshot({path:`c289_${w}_${tema}.png`});
let d=await E(()=>{const e=cpEstado(cdatos().cursos[0]),K=[...e.est.keys()].sort();return{sem:semanasLectivas(2027).length,jul:K.filter(f=>f>='2027-07-12'&&f<='2027-07-23').length,ult:K.at(-1),fin:cdatos().cursos[0].periodos.at(-1).fin,mot:sinClases(fechaDe('2027-07-14')),des:sinClases(fechaDe('2027-12-20')),r:diasDeClaseRestantes(),v26:cdatos().cursos.find(x=>x.ciclo==='2026').periodos.at(-1).fin,sec:fechasClases('2027-07-05',[1],3).fechas.map(isoDe)}});
ok(d.sem===antes.sem-2,T('semanas'),[antes,d.sem]);ok(d.jul===0&&d.ult<='2027-12-17'&&d.ult>='2027-12-13',T('clases'),d);ok(d.fin==='2027-12-17'&&antes.fin==='2027-12-15',T('período'),d.fin);ok(d.mot==='receso invernal'&&/después/.test(d.des),T('motivo'),d);ok(d.r&&d.r.fin==='2027-12-17',T('cuenta'),d.r);ok(d.v26==='2026-12-18',T('2026 igual'),d.v26);ok(d.sec.join()==='2027-07-05,2027-07-26,2027-08-02',T('secuencia'),d.sec);
/* deshacer y volver */
await p.locator('.toast button, #toast button').first().click();await run();ok(await E(()=>!CAL[2027].receso&&!CAL[2027].fin&&cdatos().cursos[0].periodos.at(-1).fin==='2027-12-15'),T('deshacer'));
await g('2027-07-12','2027-07-23','');ok(await E(()=>CAL[2027].receso[0]==='2027-07-12'&&!CAL[2027].fin),T('solo receso'));ok(/Falta el último día/.test(await p.locator('#de-cal-s').innerText()),T('resumen'));
await E(()=>$('diasesc').close());await run();await dia('2027-06-08');ok(!(await p.locator('[data-tdact=calreceso]').count()),T('aviso se va'));
/* Clases */
await E(()=>prefSet('calMio',{}));await E(()=>abrirMiCurso('clases'));await run();let t=await p.locator('.cla-izq').innerText();ok(/Hubo \d+ clases hasta hoy y todavía ninguna/.test(t)&&!/que hubo/.test(t),T('frase'),t.slice(0,200));
await p.click('[data-calir]');await run();await g('2027-07-12','2027-07-23','');await p.click('[data-cerrar=diasesc]');await run();await p.waitForFunction(()=>/se cuenta con/.test(document.querySelector('.cla-izq').innerText),0,{timeout:4000,polling:100}).catch(()=>{});await E(()=>0).then(()=>ok(true)).catch(()=>{});if(!/se cuenta con/.test(await p.locator('.cla-izq').innerText()))console.log('DIAG',await E(()=>[JSON.stringify(leerPref().calMio),$('diasesc').open,state.tabs.cur]));t=await p.locator('.cla-izq').innerText();ok(/se cuenta con lo que cargaste \(receso del 12\/7 al 23\/7\)/.test(t),T('Clases al volver'),t.slice(0,300));ok(await E(()=>$('cur-panel').contains(document.activeElement)),T('foco al volver'),await E(()=>document.activeElement.outerHTML.slice(0,90)));
await E(()=>{const k=cdatos().cursos[0];k.asis['2027-06-02']={n1:'P'};cguardar();setTab('cur','clases')});ok(/Diste 1 de las \d+ clases que hubo hasta hoy\./.test(await p.locator('.cla-izq').innerText()),T('frase con dadas'));
await E(()=>document.querySelectorAll('dialog[open]').forEach(x=>x.close()));
/* basura, copia, calendario oficial, cierre */
d=await E(()=>{const o={};prefSet('calMio',{'2027':{receso:['<img src=x onerror=alert(1)>','x'],fin:'2027-13-45'},'__x':1});o.bas=JSON.stringify(calLeer());prefSet('calMio',['a',null]);o.arr=JSON.stringify(calLeer());prefSet('calMio',{2027:{receso:['2027-07-12','2027-07-23'],fin:'2027-12-17'}});o.ci=ciFijas(2027)[0].est;CI.y=2027;o.h=htmlCiLinea().includes('La cargaste vos');o.pref=PREF_DATOS.includes('calMio');const K=Object.getOwnPropertyDescriptor(CAL[2027],'receso');Object.defineProperty(CAL[2027],'receso',{value:['2027-07-19','2027-07-30'],configurable:true});o.ofi=sinClases(fechaDe('2027-07-14'))||'clase';Object.defineProperty(CAL[2027],'receso',K);o.dic=calDice(2027);return o});
ok(d.bas==='{}'&&d.arr==='{}',T('basura'),d);ok(d.ci==='tuya'&&d.h&&d.pref,T('cierre y copia'),d);ok(d.ofi==='clase',T('oficial reemplaza'),d.ofi);
d=await E(async()=>{const datos={'planificador-preferencias-v1':JSON.stringify({calMio:{2027:{receso:['2027-07-12','2027-07-23'],fin:'2027-12-10'}}})};prefSet('calMio',{2027:{fin:'2027-12-17'}});let f='';try{await aplicarRespaldoDatos({datos,fotos:[]},false)}catch(e){f=e.message}return[f,leerPref().calMio]});ok(d[1]&&d[1][2027].fin==='2027-12-17'&&d[1][2027].receso,T('sumar copia'),d);
/* anual */
d=await E(()=>{const v=$('ciclo');state.modo='anual';v.value='2027';refresh();return avisosCalendario().join()});ok(/lo que cargaste/.test(d),T('aviso anual'),d);
await dia('2026-12-27');ok(await E(()=>calAnio())===2027,T('hoy se puede cargar 2027'));await dia('2026-09-01');ok(await E(()=>calAnio())===0,T('en septiembre de 2026 no'));
ok(!er.length,T('errores'),er)}));await b.close();console.log(mal?'FALLAN '+mal+' de '+n:'TODO BIEN '+n)})()
