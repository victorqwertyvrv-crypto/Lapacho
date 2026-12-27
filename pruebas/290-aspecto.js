/* Aspecto de la versión 290: Hoy, Planificar y Herramientas, en cuatro anchos, en claro y en oscuro, y los otros estilos de vista */
const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0,bien=0;
const curso=require('./comun/curso-inventado.js');
(async()=>{const b=await chromium.launch();
const uno=async(w,cs)=>{const ok=(c,m)=>{if(c)bien++;else{mal++;console.log('MAL',w,cs,m)}};
 const x=await b.newContext({viewport:{width:w,height:844},isMobile:w<800,hasTouch:w<800,colorScheme:cs,serviceWorkers:'block',bypassCSP:true}),p=await x.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>ok(0,'error '+e.message));
 try{await p.clock.install({time:new Date('2026-09-02T08:20:00')});await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2500);await p.evaluate(curso);await p.reload();await p.waitForTimeout(2500);await p.evaluate(axe);
 const compu=await p.evaluate(()=>document.querySelector('.app').classList.contains('nav-desk'));
 const ir=async t=>{await p.evaluate(([t,c])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());if(c)irDesk({Hoy:'inicio',Planificar:'plan','Más':'inicio'}[t]);else [...document.querySelectorAll('#tabbar button')].find(b=>b.innerText.trim()===t).click()},[t,compu]);await p.waitForTimeout(700)};
 const mirar=async t=>{
  const r=await p.evaluate(()=>{const V=[...document.querySelectorAll('body *')].filter(e=>e.offsetParent&&!e.closest('.paper')&&e.getBoundingClientRect().width);const C=e=>getComputedStyle(e),n=e=>e.id||e.className||e.tagName;
   return {lado:V.filter(e=>{const c=C(e),l=parseFloat(c.borderLeftWidth),t=parseFloat(c.borderTopWidth);return (l>=3&&parseFloat(c.borderRightWidth)<l)||/inset/.test(c.boxShadow)&&/ [2-9]px 0px 0px 0px inset/.test(c.boxShadow)}).map(n),
    sombra:V.filter(e=>{const m=[...C(e).boxShadow.matchAll(/px (\d+)px (?:-?\d+)px(?! inset)/g)].map(m=>+m[1]);return Math.max(0,...m)>12}).map(n),
    ancho:document.documentElement.scrollWidth-innerWidth,
    rosa:V.filter(e=>{const L=C(document.documentElement),q=[L.getPropertyValue('--lapacho'),L.getPropertyValue('--lapacho-soft')].map(h=>{const d=document.createElement('i');d.style.color=h;document.body.append(d);const v=C(d).color;d.remove();return v}),c=C(e);return !e.closest('.td-e-ya,.td-rama,.lsem-ya')&&(q.includes(c.backgroundColor)||q.includes(c.borderTopColor)&&parseFloat(c.borderTopWidth)||q.includes(c.borderLeftColor)&&parseFloat(c.borderLeftWidth))}).map(n)}});
  ok(!r.lado.length,t+' borde a un costado: '+r.lado.slice(0,4));ok(!r.sombra.length,t+' sombra ancha: '+r.sombra.slice(0,4));ok(r.ancho<=0,t+' se va de ancho '+r.ancho);ok(!r.rosa.length,t+' rosa fuera de la clase de ahora: '+r.rosa.slice(0,4));
  const z=await p.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}));z.violations.forEach(v=>ok(0,t+' '+v.id+' '+v.nodes[0].html.slice(0,140)));bien++};
 await ir('Hoy');await mirar('hoy');ok(await p.locator('.td-e-ya').isVisible(),'clase de ahora');
 if(w<=390){const y=await p.evaluate(()=>document.querySelector('.td-e-ya').getBoundingClientRect().top);ok(y<270,'la clase de ahora empieza en '+Math.round(y))}
 ok(/Quedan 72 días de clase/.test(await p.locator('.td-cuenta').innerText()),'cuenta de días');
 const nav=await p.evaluate(()=>getComputedStyle(document.querySelector('.app.nav-desk .sidenav, .app.nav-app .tabbar')).backgroundColor.match(/\d+/g).map(Number));ok(nav[1]>nav[0]&&nav[1]>nav[2],'el menú es verde '+nav);
 await ir('Planificar');await mirar('planificar');
 ok(await p.evaluate(()=>state.example),'empieza con el ejemplo');ok(!(await p.locator('#pasos').innerText()).includes('✓')&&await p.locator('#pasos .ok').count()===0,'el ejemplo no muestra pasos completos');
 await p.evaluate(()=>{state.example=false;$('example-note').hidden=true;renderPasos()});ok(await p.locator('#pasos .ok').count()>0,'con una planificación propia sí');
 if(!compu){await ir('Más');await mirar('más');const o=await p.evaluate(()=>[...$('hoja-l').children].map(e=>e.classList.contains('lp-simple')?'S':e.matches('.hoja-d')?'g':e.matches('.hoja-top')?'t':'').join(''));ok(/^tg+S/.test(o),'orden de Más '+o);
  await p.locator('.lp-simple [data-lp="elegir"]').click();await p.waitForTimeout(300);ok(await p.evaluate(()=>{const L=$('hoja-l'),s=L.querySelector('.lp-simple');return s.getBoundingClientRect().top<innerHeight/2&&!!s.querySelector('input')}),'al elegir se ve arriba')}
 if(w===1280)for(const e of ['minimal','enterprise','bento','high-density']){await p.evaluate(e=>localStorage.setItem('planificador-estilo-v1',JSON.stringify({estilo:e,acento:''})),e);await p.waitForTimeout(400);await p.reload();await p.waitForTimeout(2200);await p.evaluate(axe);await mirar('estilo '+e);
  ok(await p.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--lapacho').trim().length>3),'estilo '+e+' tiene el rosa de la clase de ahora')}
 }catch(e){ok(0,'corta '+e.message.slice(0,200))}await x.close()};
for(const cs of ['light','dark'])await Promise.all([320,390,760,1280].map(w=>uno(w,cs)));
await b.close();console.log(mal?'':`TODO BIEN ${bien}`)})();
