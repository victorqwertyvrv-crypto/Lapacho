// La copia sin conexión se puede volver a descargar desde otra copia, sin internet, y sale igual de completa
const {chromium}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path');let mal=0;
const ok=(t,x,d)=>{if(!x){mal++;console.log('MAL',t,d===undefined?'':JSON.stringify(d).slice(0,400))}else console.log('bien',t)};
/* Qué tiene la página: datos fijos, complementos, herramientas, y si arma y lee un PDF */
const mirar=async()=>{const P=await cargarJsPDF(),d=new (P.jsPDF||P)();d.text('Velocidad y aceleración',20,20);const L=await lbPdf(new File([d.output('arraybuffer')],'a.pdf',{type:'application/pdf'}));
 $('materia').value='Física';const c=document.querySelectorAll('.app button').length;
 return {ver:LAPACHO_VERSION,escuelas:escIdx()?Object.keys(escIdx()).length:0,materias:Object.keys(CURRICULUM).length,griego:!!window.LP_GRIEGO,comp:[typeof lpFisicaTemas,typeof lpActualidad,typeof lpCuadros,typeof lpLib,typeof lpRecortarFotos].join(),botones:c,herr:document.querySelectorAll('[id^="btn-"]').length,pdf:L.map(x=>x.t).join('|'),fondo:getComputedStyle(document.body).backgroundColor,estilos:getComputedStyle(document.querySelector('.app')).display}};
(async()=>{const b=await chromium.launch(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'lapacho-297-'));try{
const abrir=async(u,red)=>{const c=await b.newContext({viewport:{width:390,height:844},colorScheme:'dark',serviceWorkers:'block',acceptDownloads:true}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));if(!red)await c.setOffline(true);await p.goto(u,{waitUntil:'load'});await p.waitForTimeout(1500);return {c,p,er}};
const bajar=async(p,n)=>{const [d]=await Promise.all([p.waitForEvent('download',{timeout:40000}),p.evaluate(()=>descargarSinConexion())]);const f=path.join(tmp,n+'.html');await d.saveAs(f);return f};
let a=await abrir('http://localhost:8803/index.html',true),f=await bajar(a.p,'copia-1');await a.c.close();let antes=null,peso=0;
for(const n of [1,2,3]){a=await abrir('file://'+f,false);const t='copia '+n;ok(t+': abre sin errores',!a.er.length,a.er);
 const r=await a.p.evaluate(mirar).catch(e=>({error:e.message}));ok(t+': datos, complementos y PDF',r.escuelas>0&&r.materias>5&&r.griego&&!/undefined/.test(r.comp)&&r.pdf==='Velocidad y aceleración',r);
 if(antes)ok(t+': igual que la anterior',JSON.stringify(r)===JSON.stringify(antes),[r,antes]);antes=r;
 const k=fs.statSync(f).size;if(peso)ok(t+': pesa lo mismo',Math.abs(k-peso)<2000,[k,peso]);peso=k;
 if(n===2)await a.p.screenshot({path:'v297_copia2.png'});
 if(n<3)f=await bajar(a.p,'copia-'+(n+1)).catch(e=>{ok(t+': se puede volver a descargar',0,e.message);return null});await a.c.close();if(!f)break}
}catch(e){ok('corte',0,e.message)}finally{fs.rmSync(tmp,{recursive:true,force:true});await b.close()}console.log(mal?'FALLAS '+mal:'TODO BIEN')})()
