// abrir la página puede tardar si la computadora está ocupada: hasta un minuto
// las pruebas esperan a que la página termine de armarse, no solo a que la red quede quieta
const {chromium}=require('playwright');const L=chromium.launch.bind(chromium);let ok=0;chromium.launch=async(...a)=>{const b=await L(...a);const nc=b.newContext.bind(b);b.newContext=async(...o)=>{const c=await nc(...o);const np=c.newPage.bind(c);c.newPage=async()=>{const p=await np();const van=new Set();let cambio=Date.now();p.on('request',r=>{van.add(r);cambio=Date.now()});for(const e of ['requestfinished','requestfailed'])p.on(e,r=>{van.delete(r);cambio=Date.now()});
/* con la computadora ocupada, Playwright a veces no avisa que la red quedó quieta: se cuentan los pedidos acá */
const quieta=async()=>{const tope=Date.now()+60000;while(van.size||Date.now()-cambio<500){if(Date.now()>tope)throw new Error('siguen pidiéndose: '+[...van].map(r=>r.url()).join(' '));await new Promise(r=>setTimeout(r,50))}};
for(const m of ['goto','reload']){const g=p[m].bind(p);p[m]=async(...x)=>{const i=m==='goto'?1:0;x[i]={timeout:60000,...x[i]};const red=x[i].waitUntil==='networkidle';if(red)x[i]={...x[i],waitUntil:'load'};const r=await g(...x);if(red)await quieta();return r}}
/* la ventana tarda en salir de pantalla completa y mientras tanto no deja cambiarle el tamaño: solo en ese caso se vuelve a pedir */
const tam=p.setViewportSize.bind(p);p.setViewportSize=async t=>{const tope=Date.now()+8000;for(;;){try{return await tam(t)}catch(e){if(!/resize minimized\/maximized\/fullscreen window/.test(e.message)||Date.now()>tope)throw e;await new Promise(r=>setTimeout(r,100))}}};
return p};return c};return b};
