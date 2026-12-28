const {chromium}=require('playwright'),fs=require('fs');const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');let mal=0;
const w=+process.env.W,cs={390:'light',320:'dark',1280:'light',760:'dark'}[w],ok=(c,m)=>{if(!c){mal++;console.log('MAL',w,m)}};
(async()=>{const b=await chromium.launch();try{
const x=await b.newContext({viewport:{width:w,height:850},serviceWorkers:'block',bypassCSP:true,colorScheme:cs}),p=await x.newPage();p.setDefaultTimeout(7000);p.on('pageerror',e=>ok(0,'error '+e.message));p.on('dialog',d=>d.accept());
await p.goto('http://localhost:8803/index.html');await p.waitForTimeout(2600);
const T=s=>p.locator(s).first().innerText(),ev=(f,a)=>p.evaluate(f,a),n=s=>p.locator(s).count(),nt=()=>ev(()=>{const t=$('toast');if(t)t.hidden=true}),click=async s=>{await nt();await p.locator(s).first().click()},W=t=>p.waitForTimeout(t),libre=async()=>{await W(80);await p.waitForFunction(()=>!GD.ocupado,null,{timeout:20000});await W(60)};
const ax=async q=>{await nt();await W(150);await ev(axe);const z=await ev(()=>axe.run('#gdrive',{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}));z.violations.filter(v=>!/region|landmark|page-has/.test(v.id)).forEach(v=>ok(0,q+' '+v.id+' '+v.nodes[0].html.slice(0,170)));const m=await ev(()=>[document.querySelector('#gdrive'),...document.querySelectorAll('#gdrive *')].filter(d=>!(d.scrollWidth<=d.clientWidth+1||getComputedStyle(d).overflowX==='visible'||/sr-only/.test(d.className)||d.matches('select,input'))).map(d=>d.className||d.tagName));ok(!m.length,q+' ancho '+m)};
const foto=async q=>{if(process.env.V){await nt();await p.setViewportSize({width:w,height:3000});await ev(()=>{$('gdrive').style.maxHeight='2900px'});await W(250);await p.locator('#gdrive').screenshot({path:`v273${q}_${w}.png`});await ev(()=>{$('gdrive').style.maxHeight=''});await p.setViewportSize({width:w,height:850})}};
ok(await p.locator('#btn-gdrive').evaluate(e=>e.hidden),'sin ID el botón queda oculto');
await ev(()=>abrirGD());ok(/Falta habilitar|no se puede conectar/.test(await T('#gd-titulo')),'sin configurar '+await T('#gd-titulo'));await ax('config');await ev(()=>cerrarDialogo('gdrive'));
await ev(require('./comun/drive-falso.js'));ok(!await p.locator('#btn-gdrive').evaluate(e=>e.hidden),'botón visible');
// PIN
await ev(()=>{window._pin=dialogoPIN;window.PIDE=0;prefSet('pin','x');pinOk=false;dialogoPIN=async()=>{PIDE++;return false};abrirGD()});await W(150);ok(await ev(()=>PIDE===1&&!$('gdrive').open),'no abre sin PIN');
await ev(()=>{window.S0=D.length;gdAccion('conectar');gdAccion('sync');gdAccion('clavenueva');gdAccion('carpeta')});await W(200);ok(await ev(()=>PIDE===5&&D.length===S0&&!gdEstado().activo),'nada sale sin PIN');
ok(await ev(()=>DLG_SENSIBLES.includes('gdrive')),'se cierra al bloquear');await ev(()=>{prefSet('pin','');dialogoPIN=_pin});
// datos
await ev(()=>{const D=cdatos(),dia=k=>{const d=new Date();d.setDate(d.getDate()-k);return isoDe(d)};window.dia=dia;const mk=(cu,al)=>cursoNuevo({materia:'fisica',anio:'9',ciclo:'2026',escuela:'Escuela Inventada',planes:[],curso:cu,alumnos:al});const c=mk('3.º B',['Alfa, Ana','Beta, Beto']),e=mk('4.º A <i>z</i>',['Gama, Gael']);c.asis[dia(1)]={[c.alumnos[0].id]:'P'};D.cursos.push(c,e);D.sel=c.id;cguardar();abrirGD()});await W(200);
await foto('a');await ax('inicio');
await click('[data-gd=conectar]');ok(/Marcá la casilla/.test(await T('#gd-err')),'pide entender');
await p.check('#gd-ok');await ev(()=>{GERR='popup_failed_to_open'});await click('[data-gd=conectar]');await libre();ok(/ventanas emergentes/.test(await T('#gd-err')),'ventana frenada '+await T('#gd-err'));ok(await p.isChecked('#gd-ok'),'conserva la casilla');
await ev(()=>{GERR=''});await click('[data-gd=conectar]');await libre();ok(/todavía no está en Drive/.test(await T('#gd-titulo')),'conectado '+await T('#gd-titulo'));ok(await ev(()=>D.length===1&&document.activeElement.id==='gd-pass'),'solo carpeta y foco '+await ev(()=>D.length+document.activeElement.id));
await foto('b');await ax('conectado');
// contraseña
await click('[data-gd=sync]');ok(/Escribí la contraseña/.test(await T('#gd-err')),'sin clave');await p.fill('#gd-pass','corta');await p.keyboard.press('Enter');ok(/8 caracteres/.test(await T('#gd-err')),'corta');await p.fill('#gd-pass','clave larga ñ');await p.fill('#gd-pass2','otra cosa');await click('[data-gd=sync]');ok(/no coinciden/.test(await T('#gd-err')),'no coinciden');
await p.check('#gd-ver');ok(await p.getAttribute('#gd-pass','type')==='text','ver');await p.uncheck('#gd-ver');
await p.fill('#gd-pass2','clave larga ñ');await ev(()=>{LENTO=60});await click('[data-gd=sync]');await W(60);ok(/Un momento/.test(await T('#gd-titulo')),'subiendo');await libre();await ev(()=>{LENTO=0});
ok(/al día/.test(await T('#gd-titulo')),'al día '+await T('#gd-titulo'));ok(await ev(()=>D.length===2&&D[1].name==='lapacho-copia-cifrada.json'&&!/Alfa, Ana|3\.º B/.test(D[1].cuerpo)&&JSON.parse(D[1].cuerpo).cifrado&&D[1].appProperties.lpQue==='copia'),'copia cifrada '+await ev(()=>{const q=D[1]||{},c=q.cuerpo||'';return [D.length,q.name,c.length,/Alfa/.test(c),/Alfa, Ana/.test(c),(q.appProperties||{}).lpQue].join()}));if(process.env.L)console.log('largo',await ev(()=>D[1].cuerpo.length));/* el cifrado es base64: «Alfa» sola puede salir por azar, con coma y espacio no */
// sin cambios no vuelve a subir
await ev(()=>{LOG=[]});await click('[data-gd=sync]');await libre();ok(await ev(()=>!LOG.some(l=>/ up /.test(l))),'no repite subida '+await ev(()=>LOG.join('|')));
// planillas
await p.check('[data-gdque=cursos]');ok(await n('.gdm-cur li')===2,'lista de cursos');ok(/Hay cambios/.test(await T('#gd-titulo')),'pendiente');await click('[data-gd=sync]');await libre();ok(await ev(()=>D.length===4),'dos planillas');await foto('c');await ax('al día');
// cambio, renombre
await ev(()=>{const c=cdatos().cursos[0];c.curso='3.º C';c.asis[dia(0)]={[c.alumnos[1].id]:'A'};cguardar()});await ev(()=>{cerrarDialogo('gdrive');abrirGD()});await W(300);ok(/Hay cambios/.test(await T('#gd-titulo')),'cambios');await ev(()=>{LOG=[]});await click('[data-gd=sync]');await libre();ok(await ev(()=>D.length===4&&D.some(d=>/3\.º C/.test(d.name))&&!D.some(d=>/3\.º B/.test(d.name))&&LOG.filter(l=>/ up /.test(l)).length===2),'renombra y sube solo lo que cambió '+await ev(()=>D.map(d=>d.name)+LOG.filter(l=>/ up /.test(l))));
// planificación nueva avisa
await ev(()=>{const L=libLeer();libGuardar([...L,{id:'p9',upd:Date.now(),data:{modo:'clase',v:{tema:'Óptica',materia:'fisica'}}}])});ok(await ev(()=>!!gdEstado().pend),'una planificación también queda pendiente');
// cambio durante la subida
await ev(()=>{LENTO=80});await click('[data-gd=sync]');await W(300);await ev(()=>{cdatos().cursos[0].conta='x';cguardar()});await libre();await ev(()=>{LENTO=0});ok(await ev(()=>gdEstado().pend===true),'lo cargado mientras sube queda pendiente');await click('[data-gd=sync]');await libre();
// conflicto
await ev(()=>{D[1].modifiedTime='2030-01-01T00:00:00.000Z';cdatos().cursos[0].conta='y';cguardar()});await click('[data-gd=sync]');await libre();ok(/cambió desde otro lugar/.test(await T('.gdm-aviso'))&&await ev(()=>D.length===5),'conflicto aparte');
// papelera
await ev(()=>{D[4].trashed=true;D[1].trashed=true;cdatos().cursos[0].conta='z';cguardar()});await click('[data-gd=sync]');await libre();ok(await ev(()=>D.length===6&&!D[5].trashed),'si está en la papelera crea otra');
// errores
for(const [f,re] of [["red",/No hay conexión/],[[403,"The user's Drive storage quota has been exceeded.","storageQuotaExceeded"],/está lleno/],[[500,"Internal Error","backendError"],/no respondió bien/],[[401,"Invalid Credentials","authError"],/venció el permiso/]]){await ev(f=>{FALLA=()=>f;cdatos().cursos[0].conta=Math.random();cguardar()},f);await click('[data-gd=sync]');await libre();const e=await T('.gdm-err');ok(re.test(e)&&!/[a-z]+ed\b|Error/.test(e),'error '+e)}
await foto('d');await ax('error');await ev(()=>{FALLA=null});await click('[data-gd=sync]');await libre();ok(/al día/.test(await T('#gd-titulo')),'se recupera');
// nada marcado
await p.uncheck('[data-gdque=cursos]');ok(/siguen en tu Drive/.test(await T('.gdm-hojas')),'avisa planillas');await p.uncheck('[data-gdque=respaldo]');const u=await ev(()=>gdEstado().ult);await click('[data-gd=sync]');await libre();ok(await ev(u=>gdEstado().ult===u,u)&&/nada marcado/i.test(await T('#gd-titulo')),'sin nada no dice listo');await p.check('[data-gdque=respaldo]');
ok(await ev(()=>{const s=gdEstado(),r=ultDrive131();prefSet('gd',{activo:true,ult:5,que:{respaldo:false,cursos:true}});const z=ultDrive131();prefSet('gd',s);return r>0&&z===0}),'planillas solas no son copia');
// sesión nueva, clave equivocada
await ev(()=>{GD.pass='';GD.claveOk='';cdatos().cursos[0].conta='w';cguardar();renderGD()});ok(await n('#gd-pass2')===0,'no pide repetir');const c0=await ev(()=>D[5].cuerpo);await p.fill('#gd-pass','clave mal escrita');await click('[data-gd=sync]');await libre();ok(/no abre la copia/.test(await T('.gdm-aviso'))&&await ev(c=>D[5].cuerpo===c,c0),'clave equivocada no pisa');await foto('e');await ax('clave');
await click('[data-gd=otraclave]');ok(await ev(()=>document.activeElement.id)==='gd-pass','foco en clave');await p.fill('#gd-pass','clave larga ñ');await p.keyboard.press('Enter');await libre();ok(/al día/.test(await T('#gd-titulo')),'clave buena');
await click('[data-gd=otraclave]');await p.fill('#gd-pass','una clave nueva');await click('[data-gd=sync]');await libre();await click('[data-gd=clavenueva]');await libre();ok(/al día/.test(await T('#gd-titulo'))&&await ev(async()=>!!await descifrarRespaldo(JSON.parse(D[5].cuerpo),'una clave nueva')),'cambia la clave');
// reconectar no duplica
const L0=await ev(()=>D.length);await click('#gd-mas>summary');await click('[data-gd=desconectar]');ok(await ev(()=>GD.pass===''&&!!window.REV&&!gdEstado().activo),'desconecta y olvida la clave');await p.check('#gd-ok');await click('[data-gd=conectar]');await libre();ok(await n('#gd-pass2')===0,'reconoce la copia');await p.fill('#gd-pass','una clave nueva');await click('[data-gd=sync]');await libre();ok(await ev(l=>D.length===l,L0),'reconectar no duplica');
// lo escrito no se pierde al volver a dibujar
await click('[data-gd=otraclave]');await p.fill('#gd-pass','a medio');await ev(()=>renderGD());ok(await p.inputValue('#gd-pass')==='a medio'&&await ev(()=>document.activeElement.id)==='gd-pass','conserva lo escrito');
// otro dispositivo vacío
await ev(()=>{prefSet('gd',{});Object.assign(GD,{token:'',vence:0,pass:'',claveOk:'',copias:null,pendiente:false,error:'',aviso:''});D.push({...D[5],id:'vieja',name:'lapacho-copia-de-seguridad.json',modifiedTime:'2026-05-05T12:00:00.000Z',appProperties:undefined,cuerpo:JSON.stringify({tipo:'respaldo',version:1,datos:{'planificador-cursos-v1':'{"cursos":[],"sel":""}'}})});D[5].appProperties.lpNom='Celular <b>x</b>';CD={cursos:[],sel:''};cguardar();libGuardar([]);cerrarDialogo('gdrive');abrirGD()});await W(150);
await p.check('#gd-ok');await click('[data-gd=conectar]');await libre();ok(/todavía no tiene datos/.test(await T('#gd-titulo'))&&await n('.gdm-cop li')>=2&&await n('[data-gd=sync]')===0,'vacío '+await T('#gd-titulo')+await n('.gdm-cop li'));ok(/no tiene contraseña/.test(await T('.gdm-cop')),'copia vieja');await foto('f');await ax('copias');
await click('[data-gd=traer]');await libre();ok(await p.locator('#resp-abrir-pass').isVisible(),'pide la clave en la copia');await p.fill('#resp-abrir-pass','una clave nueva');await click('[data-rp=descifrar]');await p.waitForSelector('[data-rp=aplicar]');ok(/2 cursos/.test(await T('#resp-paso')),'vista previa '+(await T('#resp-paso')).slice(0,80));ok(await ev(()=>cdatos().cursos.length===0),'no cambia sin confirmar');
await click('[data-rp=aplicar]');await p.waitForNavigation({timeout:9000});await W(1500);ok(await ev(()=>cdatos().cursos.length===2),'trajo los cursos');
console.log(mal?mal+' MAL':'TODO BIEN');
}catch(e){console.log('FALLA',w,e.message.slice(0,400),(e.stack||'').match(/t273.js:\d+/g));}await b.close()})();
