/* ============================================================
   Versión 307: «Contraseña para tus datos» (Ajustes)
   ------------------------------------------------------------
   Activa, cambia y saca el cifrado de fuente/cifrado.js. Para activarlo hay tres pasos y no se puede saltear ninguno: elegir la
   contraseña, guardar una copia de seguridad y comprobarla abriendo el archivo, y anotar el código de recuperación. Hasta el
   último botón no se guarda ni se cambia nada. La contraseña, el código y la copia quedan solo en memoria y se borran al cerrar.
   ============================================================ */
const CIF = {n:0 /* cambia al cerrar: lo que estaba en marcha no sigue */, paso:"", pass:"", cod:"", m:null, guardar:null, copia:null, abierta:"", ocupado:false};
const CIF_LUGAR = 4800000; /* letras que entran, con margen, en lo que da un navegador (cinco millones) */
function cifAjuste(){ const s = $("aj-cifra"); if (s) s.textContent = LPCIF.activa ? "Activada: Lapacho la pide al abrirse" : "Cifra todo lo que guardás en este dispositivo"; }
/* Por qué no se puede activar ahora, o vacío */
function cifNoPuede(){
  if (!window.crypto || !crypto.subtle || !window.indexedDB) return "Este navegador no permite cifrar los datos. Probá con Chrome, o entrá a Lapacho desde su dirección con https.";
  if (SOLO_LECTURA) return "Lapacho está abierto en modo lectura. Actualizalo y volvé a intentar.";
  if (LDB.mem.size) return "En este navegador no queda espacio y hay cambios sin terminar de guardar. Borrá lo que no uses y volvé a intentar.";
  const bytes = t => new Blob([t]).size, largo = Object.keys(localStorage).reduce((n, k) => { const v = localStorage.getItem(k) || ""; return n + k.length + (LPCIF.CLAVES.includes(k) ? bytes(v) * 4 / 3 + 60 : v.length); }, 0);
  return largo > CIF_LUGAR ? "Tus datos ya ocupan casi todo el lugar de este navegador, y cifrados ocupan un tercio más. Guardá una copia, borrá cursos o planificaciones viejas y volvé a intentar." : "";
}
const cifCampo = (id, et, ac, ayuda) => `<div class="f"><label for="${id}">${et}</label><input type="password" id="${id}" autocomplete="${ac}" autocapitalize="none" spellcheck="false"${ayuda ? ` aria-describedby="${id}-a"` : ""}>${ayuda ? `<small class="hint" id="${id}-a">${ayuda}</small>` : ""}</div>`;
const CIF_VER = `<label class="cond-check"><input type="checkbox" data-cifver> Ver lo que escribo</label>`;
const CIF_ERR = `<p class="pin-err" data-ciferr role="alert"></p>`;
const CIF_CINCO = `<div class="f"><label for="cif-c">Para comprobar que lo anotaste, escribí los últimos cinco</label><input type="text" id="cif-c" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9"></div>`;
const cifCodigo = c => `<p class="cif-cod" translate="no">${c.split("-").map(x => `<span>${esc(x)}</span>`).join(" ")}</p>`;
function cifHtml(){
  const n = CIF.paso, largo = `${LPCIF.largoMin} letras o más. Una frase corta es fácil de recordar.`, tit = (i, t) => `<p class="cif-n">Paso ${i} de 3</p><h3 tabindex="-1">${t}</h3>`;
  if (n === "no") return `<p>${esc(CIF.motivo)}</p>`;
  if (n === "ini") return `<p>Si alguien agarra este dispositivo, sin tu contraseña no va a poder leer tus cursos, notas, planificaciones, legajo, fotos ni documentos.</p>
    <ul class="cif-l"><li>Lapacho te la pide cada vez que lo abrís.</li>
      <li>Si te la olvidás, entrás con un código que vas a anotar en papel. Sin ninguno de los dos, nadie puede abrir tus datos.</li>
      <li>Antes guardás una copia de seguridad.</li>
      <li>No alcanza a lo que ya descargaste (Word, PDF, planillas, copias) ni a lo que subís a Drive.</li></ul>
    <div class="rsp-bot"><button type="button" class="btn btn-primary" data-cif="empezar">Empezar</button></div>`;
  if (n === "pass") return `<form data-cifform="pass" novalidate>${tit(1, "Elegí la contraseña")}${cifCampo("cif-p", "Contraseña", "new-password", largo)}${cifCampo("cif-p2", "Repetila", "new-password")}${CIF_VER}${CIF_ERR}
    <div class="rsp-bot"><button type="submit" class="btn btn-primary">Seguir</button></div></form>`;
  if (n === "copia"){
    const c = CIF.copia;
    return `${tit(2, "Guardá una copia de seguridad")}<p>Lleva todo, con las fotos y los documentos, y se abre con la contraseña que acabás de elegir.</p>
    <div class="rsp-bot"><button type="button" class="btn${c ? "" : " btn-primary"}" data-cif="bajar">${c ? "Descargarla de nuevo" : "Descargar la copia"}</button></div>
    ${c ? `<p>Ahora elegí el archivo <b class="cif-arch">${esc(c.nombre)}</b> que se guardó, para comprobar que se abre.</p><div class="rsp-bot"><button type="button" class="btn btn-primary" data-cif="elegir">Comprobar la copia…</button></div><input type="file" id="cif-file" accept="application/json,.json,text/plain,.txt" hidden>` : ""}${CIF_ERR}`;
  }
  if (n === "cod") return `<form data-cifform="cod" novalidate>${tit(3, "Anotá tu código en papel")}<p>La copia se abre bien y trae ${esc(CIF.copia.que)}.</p>
    <p>Este código sirve si te olvidás la contraseña. No lo guardes en este dispositivo ni le saques una foto: ahora es la única vez que se muestra.</p>${cifCodigo(CIF.cod)}
    ${CIF_CINCO}${CIF_ERR}
    <p class="hint">Lapacho se cierra y se vuelve a abrir. Ahí escribís la contraseña y tus datos quedan cifrados.</p>
    <div class="rsp-bot"><button type="submit" class="btn btn-primary">Proteger mis datos</button></div></form>`;
  if (n === "nuevo") return `<form data-cifform="nuevo" novalidate><h3 tabindex="-1">Anotá tu código nuevo</h3><p>No se vuelve a mostrar. El anterior sirve hasta que confirmes este.</p>${cifCodigo(CIF.cod)}${CIF_CINCO}${CIF_ERR}<div class="rsp-bot"><button type="submit" class="btn btn-primary">Usar este código</button></div></form>`;
  const det = (k, t, h) => `<details class="rsp-op" data-cifd="${k}"${CIF.abierta === k ? " open" : ""}><summary><span>${t}</span></summary><form data-cifform="${k}" novalidate>${h}${CIF_VER}${CIF_ERR}`;
  return `<p>Tus datos están cifrados en este dispositivo. Lapacho te pide la contraseña cada vez que lo abrís.</p>
    <div class="rsp-bot"><button type="button" class="btn btn-primary" data-cif="cerrar">Cerrar con contraseña ahora</button></div>
    <p class="hint">Mientras Lapacho está abierto no la vuelve a pedir. Si prestás el dispositivo, sumá el PIN: bloquea la pantalla después de un rato sin uso. Las copias de seguridad que descargues llevan contraseña solo si se la ponés.</p>
    ${det("cambiar", "Cambiar la contraseña", `${cifCampo("cif-a", "Contraseña de ahora", "current-password")}${cifCampo("cif-p", "Contraseña nueva", "new-password", largo)}${cifCampo("cif-p2", "Repetí la nueva", "new-password")}`)}<div class="rsp-bot"><button type="submit" class="btn">Cambiar la contraseña</button></div><p class="hint">El código de recuperación sigue siendo el mismo. Las copias que ya guardaste se abren con la contraseña que tenían.</p></form></details>
    ${det("otro", "Hacer un código de recuperación nuevo", `<p class="hint">Por si perdiste el papel o alguien lo vio. El código anterior deja de servir.</p>${cifCampo("cif-o", "Contraseña", "current-password")}`)}<div class="rsp-bot"><button type="submit" class="btn">Hacer un código nuevo</button></div></form></details>
    ${det("sacar", "Sacar la contraseña", `<p class="hint">Tus datos quedan como antes, sin cifrar: cualquiera que use este navegador los puede leer. No se borra nada.</p>${cifCampo("cif-s", "Contraseña", "current-password")}`)}<div class="rsp-bot"><button type="submit" class="btn">Sacar la contraseña</button></div></form></details>`;
}
function cifIr(paso){
  CIF.paso = paso; const P = $("cifra-p"); P.innerHTML = cifHtml();
  const h = P.querySelector("h3") || (paso === "activa" ? P.querySelector("button") : null); if (h) h.focus({preventScroll:true});
  $("cifra").scrollTop = 0;
}
function cifOlvidar(){ CIF.n++; Object.assign(CIF, {paso:"", pass:"", cod:"", m:null, guardar:null, copia:null, abierta:""}); $("cifra-p").innerHTML = ""; }
async function abrirCifra(){
  if (!(await exigirPIN())) return;
  cifOlvidar(); CIF.motivo = LPCIF.activa ? "" : cifNoPuede();
  abrirDialogo("cifra"); CIF.paso = LPCIF.activa ? "activa" : CIF.motivo ? "no" : "ini"; $("cifra-p").innerHTML = cifHtml();
}
/* Muestra el error al lado de lo que hay que corregir */
function cifMal(caja, t, campo){ const e = caja.querySelector("[data-ciferr]"); if (e) e.textContent = t; if (campo){ campo.setAttribute("aria-invalid", "true"); campo.focus(); campo.select(); } return false; }
function cifNueva(F){
  const a = F.querySelector("#cif-p"), b = F.querySelector("#cif-p2");
  if (LPCIF.igualar(a.value).length < LPCIF.largoMin) return cifMal(F, `Usá ${LPCIF.largoMin} letras o más.`, a);
  if (LPCIF.igualar(a.value) !== LPCIF.igualar(b.value)) return cifMal(F, "Las dos contraseñas no coinciden.", b);
  return LPCIF.igualar(a.value);
}
async function cifCopia(){
  const pass = CIF.pass, n0 = CIF.n; if (!pass) return false;
  save();
  const contenido = {datos:datosLocales(), fotos:await fotosTodas(), esquema:esqAca()}, txt = JSON.stringify(contenido), r = resumenDatos(contenido.datos), n = contenido.fotos.length;
  const o = {app:"planificador-clases", tipo:"respaldo", version:respVer(contenido.esquema), esquema:contenido.esquema, fecha:new Date().toISOString(), appVersion:LAPACHO_VERSION, cifrado:true, ...(await cifrarRespaldo(txt, pass))};
  if (CIF.n !== n0) return false;
  const blob = new Blob([JSON.stringify(o)], {type:"application/json"}), nombre = `copia-lapacho-${hoyIso()}-cifrada.json`;
  if (blob.size > RESP_MAX) throw new Error("grande");
  if ((await guardarArchivo(nombre, blob, "Copia descargada. Ahora comprobala.")) === false) return false;
  const h = await sha256Hex(txt); if (CIF.n !== n0) return false;
  CIF.copia = {nombre, h, que:listaNatural([rspN(r.cursos, "curso", "cursos"), rspN(r.estudiantes, "estudiante", "estudiantes"), rspN(r.planificaciones, "planificación", "planificaciones"), rspN(n, "foto o documento", "fotos o documentos")])};
  return true;
}
async function cifComprobar(file){
  const P = $("cifra-p"), {pass, copia, n:n0} = CIF; if (!file || !pass || !copia) return;
  let o = null, txt = "";
  try { if (file.size > RESP_MAX) throw new Error("grande"); o = JSON.parse(await file.text()); } catch (e) { o = null; }
  if (!o || o.tipo !== "respaldo" || !o.cifrado) return cifMal(P, `Ese archivo no es la copia. Buscá «${copia.nombre}» en las descargas.`);
  try { txt = await descifrarRespaldo(o, pass); } catch (e) { return cifMal(P, "Ese archivo no se abre con la contraseña que elegiste. Elegí el que acabás de descargar."); }
  if ((await sha256Hex(txt)) !== copia.h) return cifMal(P, "Ese archivo es otra copia. Elegí el que acabás de descargar.");
  const x = await LPCIF.preparar(pass); if (CIF.n !== n0) return;
  CIF.cod = x.cod; CIF.m = x.m; prefSet("respaldo", Date.now());
  cifIr("cod");
}
function cifRecargar(){ save(); setTimeout(() => location.reload(), 60); }
/* Una cosa por vez: el botón dice qué está haciendo */
async function cifHacer(b, t, fn){
  if (CIF.ocupado) return; CIF.ocupado = true; const txt = b.textContent; b.textContent = t; b.setAttribute("aria-disabled", "true");
  const caja = b.closest("form") || $("cifra-p"); caja.querySelectorAll("[aria-invalid]").forEach(i => i.removeAttribute("aria-invalid")); cifMal(caja, "");
  try { await fn(caja); } catch (e) { registrarError("cifra", e); cifMal(caja, e && e.message === "grande" ? "La copia pesa demasiado para este navegador. Borrá fotos que no uses y probá de nuevo." : "No se pudo terminar. No se cambió nada: probá de nuevo."); }
  finally { CIF.ocupado = false; if (b.isConnected){ b.textContent = txt; b.removeAttribute("aria-disabled"); } }
}
const cifMala = (F, i) => cifMal(F, "Esa contraseña no es. Fijate en las mayúsculas.", i);
function cifCinco(F){
  const i = F.querySelector("#cif-c"), igual = t => t.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1").replace(/[^0-9A-Z]/g, "");
  return !!CIF.cod && igual(i.value) === CIF.cod.slice(-5) || cifMal(F, "No coincide. Revisá lo que anotaste: son los últimos cinco del código.", i);
}
const CIF_FORM = {
  pass:F => { const p = cifNueva(F); if (p){ CIF.pass = p; CIF.copia = null; cifIr("copia"); } },
  cod:F => {
    if (!cifCinco(F)) return;
    const no = cifNoPuede(); if (no) return cifMal(F, no);
    save(); LPCIF.poner(CIF.m); cifRecargar();
  },
  cambiar:async F => {
    const a = F.querySelector("#cif-a"); if (!(await LPCIF.probar(a.value))) return cifMala(F, a);
    const p = cifNueva(F); if (!p) return; const n0 = CIF.n; await LPCIF.cambiar(a.value, "pass", p); if (CIF.n === n0){ CIF.abierta = ""; cifIr("activa"); } toast("Listo, cambiaste la contraseña.");
  },
  otro:async F => { const i = F.querySelector("#cif-o"); if (!(await LPCIF.probar(i.value))) return cifMala(F, i);
    const n0 = CIF.n, x = await LPCIF.otroCodigo(i.value); if (CIF.n !== n0) return;
    CIF.cod = x.cod; CIF.guardar = x.guardar; CIF.abierta = ""; cifIr("nuevo");
  },
  nuevo:async F => { if (!cifCinco(F)) return; const n0 = CIF.n; await CIF.guardar(); if (CIF.n === n0){ CIF.cod = ""; CIF.guardar = null; cifIr("activa"); } toast("Listo. El código anterior ya no sirve."); },
  sacar:async F => { const i = F.querySelector("#cif-s"); const n0 = CIF.n; if (!(await LPCIF.probar(i.value))) return cifMala(F, i); if (CIF.n !== n0) return; save(); LPCIF.desactivar(); cifRecargar(); }
};
$("btn-cifra").addEventListener("click", abrirCifra);
$("cifra").addEventListener("close", cifOlvidar);
$("cifra").addEventListener("change", e => {
  if (e.target.matches("[data-cifver]")) e.target.closest("form").querySelectorAll("input[autocomplete$=password]").forEach(i => { i.type = e.target.checked ? "text" : "password"; });
  if (e.target.id === "cif-file"){ const f = e.target.files && e.target.files[0]; e.target.value = ""; if (f) cifHacer($("cifra-p").querySelector("[data-cif=elegir]"), "Comprobando…", () => cifComprobar(f)); }
});
$("cifra").addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.cifd; if (k) CIF.abierta = e.target.open ? k : CIF.abierta === k ? "" : CIF.abierta; }, true);
$("cifra").addEventListener("submit", e => { const k = e.target.dataset.cifform; if (!k) return; e.preventDefault(); cifHacer(e.target.querySelector("[type=submit]"), "Un momento…", CIF_FORM[k]); });
$("cifra").addEventListener("click", e => {
  const b = e.target.closest("[data-cif]"); if (!b) return;
  switch (b.dataset.cif){
    case "empezar": return cifIr("pass");
    case "bajar": return void cifHacer(b, "Armando la copia…", async () => { if (await cifCopia()){ cifIr("copia"); const x = $("cifra-p").querySelector("[data-cif=elegir]"); if (x) x.focus(); } });
    case "elegir": return $("cif-file").click();
    case "cerrar": return cifRecargar();
  }
});
cifAjuste();
