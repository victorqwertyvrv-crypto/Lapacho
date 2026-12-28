/* Juegos con palabras (versión 291): cambiar de juego sin salir, traer las palabras de la planificación y botones del celular */
const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0,bien=0;
const J=[['lp-sc','Sopa'],['lp-bm','Bingo'],['lp-ad','Adiviná'],['lp-ab','Abecedario']];
(async()=>{const b=await chromium.launch();
await Promise.all([[320,'light'],[390,'light'],[390,'dark'],[1280,'dark']].map(async([w,cs])=>{const ok=(c,m)=>{if(c)bien++;else{mal++;console.log('MAL',w,cs,m)}};
 const x=await b.newContext({viewport:{width:w,height:w>800?900:844},isMobile:w<800,hasTouch:w<800,colorScheme:cs,serviceWorkers:'block',bypassCSP:true}),p=await x.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>ok(0,'error '+e.message));
 try{await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);await p.evaluate(axe);
 const pal=id=>p.inputValue('#'+id+'-pal'),nota=id=>p.innerText('#'+id+' .lp-pj-nota');
 const plan=(m,a,t,modo)=>p.evaluate(([m,a,t,modo])=>{state.example=false;if(modo){const b=document.querySelector(`[data-modo="${modo}"]`);if(b)b.click();else state.modo=modo}for(const [k,v] of [['materia',m],['anio',a],['tema',t]]){$(k).value=v;$(k).dispatchEvent(new Event('input',{bubbles:true}));$(k).dispatchEvent(new Event('change',{bubbles:true}))}refresh()},[m,a,t,modo]);
 /* con el ejemplo no trae nada */
 await p.evaluate(()=>$('btn-sopa').focus());await p.evaluate(()=>lpSopaCrucigrama());await p.waitForTimeout(300);
 ok(await p.evaluate(()=>state.example),'empieza con el ejemplo');await p.click('#lp-sc [data-pj=traer]');ok(await pal('lp-sc')===''&&/de ejemplo/.test(await nota('lp-sc')),'el ejemplo no cuenta '+await nota('lp-sc'));
 /* Física, «Una clase»: con pista, sin pisar ni repetir */
 await plan('fisica','9','Leyes de Newton');await p.waitForTimeout(400);
 await p.fill('#lp-sc-pal','INERCIA: la mía\nPolea');await p.click('#lp-sc [data-pj=traer]');let t=await pal('lp-sc');
 ok(t.startsWith('INERCIA: la mía\nPolea\n'),'no pisa lo escrito');ok(/\nFuerza: lo que puede cambiar/.test(t)&&(t.match(/inercia/gi)||[]).filter(Boolean).length===1,'trae con pista y sin repetir: '+t);ok(await p.inputValue('#lp-sc-tit')==='Leyes de Newton','título');
 await p.click('#lp-sc [data-pj=des]');ok(await pal('lp-sc')==='INERCIA: la mía\nPolea'&&await p.inputValue('#lp-sc-tit')==='','deshacer');
 await p.click('#lp-sc [data-pj=traer]');t=await pal('lp-sc');await p.click('#lp-sc [data-pj=traer]');ok(await pal('lp-sc')===t&&/ya están/.test(await nota('lp-sc')),'dos veces no repite');
 /* recorre los cuatro juegos: las palabras quedan */
 for(const [id,n] of J){if(id!=='lp-sc'){await p.click(`dialog[open] [data-pjir=${id}]`);await p.waitForTimeout(250)}
  /* la ventana crece apenas al abrirse: se mide cuando termina, si no los botones dan menos de 44 */
  await p.evaluate(id=>Promise.all($(id).getAnimations().map(a=>a.finished.catch(()=>{}))),id);
  ok(await p.evaluate(id=>{const d=document.querySelectorAll('dialog[open]');return d.length===1&&d[0].id===id&&d[0].contains(document.activeElement)},id),n+' abierto y con el foco adentro');
  ok(await pal(id)===t&&await p.inputValue('#'+id+'-tit')==='Leyes de Newton',n+' conserva las palabras');
  ok(await p.getAttribute(`#${id} [data-pjir=${id}]`,'aria-pressed')==='true'&&await p.locator(`#${id} [data-pjir][aria-pressed=true]`).count()===1,n+' marcado');
  const m=await p.evaluate(id=>{const d=$(id),r=d.querySelector('.lp-pj').getBoundingClientRect(),a=[...d.querySelectorAll('.btn-primary')].find(b=>b.innerText.trim()==='Armar').getBoundingClientRect(),q=[...d.querySelectorAll('.lp-pj button,.lp-pj-t button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<44);return {alto:r.height,armar:a.bottom,chicos:q.length,sobra:d.scrollWidth-d.clientWidth,fuera:document.documentElement.scrollWidth-innerWidth}},id);
  ok(m.sobra<=0&&m.fuera<=0,n+' ancho');ok(!m.chicos,n+' botones chicos');ok(m.alto<60,n+' selector en un renglón '+m.alto);if(w<800)ok(m.armar<=844,n+' «Armar» a la vista '+Math.round(m.armar));
  /* arriba, la barra pegada al pie tapa a medias un campo: se mide con todo desplazado */await p.evaluate(id=>{$(id).scrollTop=1e5},id);ok(await p.evaluate(id=>[...$(id).querySelectorAll('select,input,textarea')].filter(x=>x.offsetParent).every(x=>{x.focus();const r=x.getBoundingClientRect(),c=[...$(id).querySelectorAll('.cur-bar')].find(b=>b.querySelector('.btn-primary')).getBoundingClientRect();return getComputedStyle($(id).querySelector('.lib-in-scroll>.cur-bar')).position!=='sticky'||r.bottom<=c.top+2||r.top>=c.bottom-2}),id),n+' un campo con el foco queda tapado');await p.evaluate(id=>{$(id).scrollTop=1e5},id);
  const z=await p.evaluate(id=>axe.run($(id),{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}),id);z.violations.forEach(v=>ok(0,n+' '+v.id+' '+v.nodes[0].html.slice(0,120)));
  if(w===390)await p.screenshot({path:`v291_${cs}_${id}_0.png`});await p.locator(`#${id} .btn-primary`,{hasText:'Armar'}).first().click();await p.waitForTimeout(300);ok(await p.evaluate(id=>($(id+'-res')||$(id+'-prev')).innerHTML.length>50||/al menos|hacen falta|necesit/i.test($(id+'-notas').innerText),id),n+' arma');
  if(w===390)await p.screenshot({path:`v291_${cs}_${id}.png`})}
 /* al cerrar no queda ningún juego abierto */
 await p.click('#lp-ab .lib-head .linkbtn');await p.waitForTimeout(200);ok(!await p.locator('dialog[open]').count(),'cierra');
 /* secuencia de Física: las palabras de la clase 4, también si el docente las cambió */
 await plan('fisica','9','Leyes de Newton','secuencia');await p.waitForTimeout(500);
 const sc=await p.evaluate(()=>{const a=$('sc4_a')&&val('sc4_a')||'';return /Palabras para el juego/.test(a)});ok(sc,'la secuencia trae las palabras');
 await p.evaluate(()=>{$('sc4_a').value=val('sc4_a').replace('inercia:','palanca:');$('sc4_a').dispatchEvent(new Event('input',{bubbles:true}))});
 ok(await p.evaluate(()=>{const L=lpPalabrasJuegos.conPista();return L.length>3&&L.some(x=>x[0]==='palanca')&&L.every(x=>x[1]&&!/ \/ /.test(x[1]))}),'lee lo que cambió el docente');
 /* otra materia: los contenidos, sin los procedimientos y para completar */
 await plan('biologia','9','La célula','clase');await p.waitForTimeout(500);
 await p.evaluate(()=>{lpPalabrasTema.pal='';lpPalabrasTema.tit='';lpAdivina()});await p.click('#lp-ad [data-pj=traer]');t=await pal('lp-ad');
 ok(t.length>0&&!/rocedimiento|hipótesis/.test(t)&&t.split('\n').every(l=>l.endsWith(':')),'contenidos: '+t);ok(/pista después/.test(await nota('lp-ad')),'avisa que falta la pista');
 }catch(e){ok(0,'corta '+e.message.slice(0,300))}await x.close()}));
await b.close();console.log(mal?'':`TODO BIEN ${bien}`)})();
