/* ============================================================
   Versión 37: seguridad, diagnóstico, copias cifradas, panel principal y navegación de escritorio
   ============================================================ */
const LAPACHO_VERSION = "309 (02/01/2027)";

/* ---------- Registro de errores ----------
   Autocontenido (sin constantes externas) porque se usa desde cualquier punto del script, incluso durante la carga.
   Guarda fecha, módulo y descripción técnica; limpia correos, números largos, datos en base64 y tokens. */
var ERRLOG_MEM = null, ERRLOG_VISTOS = null, ERRLOG_TOAST = 0, ERRLOG_QUOTA = 0;
function errLeer(){
  if (ERRLOG_MEM) return ERRLOG_MEM;
  try { const r = JSON.parse(localStorage.getItem("planificador-errores-v1") || "[]"); ERRLOG_MEM = Array.isArray(r) ? errNormalizar(r) : []; }
  catch (e) { ERRLOG_MEM = []; /* registro dañado o sin acceso: se empieza uno nuevo en memoria */ }
  return ERRLOG_MEM;
}
function errLimpiarTexto(t){
  return String(t == null ? "" : t)
    .replace(/data:[^\s"')]{16,}/g, "data:…")
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[correo]")
    .replace(/\b\d{7,}\b/g, "[número]")
    .replace(/\b(access_token|token|pin|clave|password|contraseña)\b\s*[=:]\s*[^\s&"]+/gi, "$1=[oculto]")
    .slice(0, 400);
}
function errModulo(err){
  const st = String(err && err.stack || "");
  const m = /at (?:async )?([A-Za-z_$][\w$]*)/.exec(st) || /^([A-Za-z_$][\w$]*)@/m.exec(st);
  return m ? m[1] : "app";
}
function avisoUsuario(msg, accion){
  try { if (typeof toast === "function" && document.getElementById("toast")) toast(msg, accion); }
  catch (e) { /* sin interfaz todavía: el aviso queda solo en el registro */ }
}
function registrarError(mod, err, nivel){
  try {
    const msg = errLimpiarTexto(err && (err.message || err.reason) || err || "Error desconocido");
    const stack = errLimpiarTexto(String(err && err.stack || "").split("\n").slice(0, 4).join(" | "));
    ERRLOG_VISTOS = ERRLOG_VISTOS || new Set();
    const k = `${mod}|${msg}`, L = errLeer();
    const prev = L.find(y => y.k === k);
    if (prev){ prev.n = (prev.n || 1) + 1; prev.f = new Date().toISOString(); }
    else L.push({k, f:new Date().toISOString(), mod:String(mod || "app").slice(0, 60), nivel:nivel || "error", msg, stack, n:1});
    while (L.length > 100) L.shift();
    if (!ERRLOG_VISTOS.has(k) || (prev && prev.n % 10 === 0)){
      ERRLOG_VISTOS.add(k);
      try { localStorage.setItem("planificador-errores-v1", JSON.stringify(L)); }
      catch (e2) { /* sin espacio para el registro: queda en memoria y se puede exportar igual */ }
    }
    const cuota = err && (err.name === "QuotaExceededError" || err.code === 22 || /quota|exceeded the quota/i.test(msg));
    if (cuota && Date.now() - ERRLOG_QUOTA > 30000){ ERRLOG_QUOTA = Date.now(); avisoUsuario("No queda espacio en este navegador. Descargá una copia de seguridad y borrá fotos o cursos que ya no uses."); }
  } catch (e) { /* el registro de errores nunca puede romper la aplicación */ }
}
/* Reemplaza a los antiguos catch vacíos: deja constancia sin interrumpir al docente */
function logSilencioso(err){ registrarError(errModulo(err), err, "aviso"); }
window.addEventListener("error", ev => {
  if (!ev || !ev.error && !ev.message) return;
  registrarError(errModulo(ev.error), ev.error || ev.message, "error");
  if (Date.now() - ERRLOG_TOAST > 20000){ ERRLOG_TOAST = Date.now(); avisoUsuario("Algo no salió como esperábamos. Quedó anotado en Ajustes › Diagnóstico.", {label:"Ver", fn:() => abrirDiag()}); }
});
/* Versión 304: si la política de la página frena una conexión, queda anotada en «Diagnóstico», solo con el sitio */
document.addEventListener("securitypolicyviolation", ev => {
  let sitio = ev.blockedURI || ""; try { if (/^https?:/.test(sitio)) sitio = new URL(sitio).host; } catch (e) { sitio = ""; }
  registrarError("conexiones", new Error(`La página no dejó usar ${sitio || "una dirección"} (${ev.effectiveDirective || ev.violatedDirective})`), "aviso");
});
window.addEventListener("unhandledrejection", ev => {
  const r = ev && ev.reason;
  registrarError(errModulo(r), r || "Promesa rechazada", "error");
  if (Date.now() - ERRLOG_TOAST > 20000){ ERRLOG_TOAST = Date.now(); avisoUsuario("Una operación no terminó bien. Quedó anotado en Ajustes › Diagnóstico.", {label:"Ver", fn:() => abrirDiag()}); }
});

/* ---------- Diagnóstico ---------- */
async function datosDiagnostico(){
  let est = null;
  try { if (navigator.storage && navigator.storage.estimate) est = await navigator.storage.estimate(); } catch (e) { logSilencioso(e); }
  let persist = null;
  try { if (navigator.storage && navigator.storage.persisted) persist = await navigator.storage.persisted(); } catch (e) { logSilencioso(e); }
  const D = cdatos(), claves = {};
  CLAVES_RESPALDO.forEach(k => { try { const v = localStorage.getItem(k); if (v != null) claves[k] = v.length; } catch (e) { logSilencioso(e); } });
  return {app:"Lapacho", version:LAPACHO_VERSION, fecha:new Date().toISOString(), navegador:navigator.userAgent, idioma:navigator.language, pantalla:`${innerWidth}x${innerHeight}`, enLinea:navigator.onLine,
    protocolo:location.protocol, almacenamiento:est ? {usadoMB:Math.round(est.usage / 1048576 * 10) / 10, cuotaMB:Math.round(est.quota / 1048576)} : "no disponible", almacenamientoPersistente:persist,
    tamañoPorClave:claves, conteos:{cursos:D.cursos.length, estudiantes:D.cursos.reduce((a, c) => a + (c.alumnos || []).length, 0), planificaciones:libLeer().length},
    pin:!!leerPref().pin, drive:!!(leerPref().gd || {}).activo,
    errores:errLeer().map(({k, ...x}) => x)};
}
function abrirDiag(){ abrirDialogo("diag"); renderDiag(); }
async function renderDiagBase(){
  const P = $("diag-panel"); if (!P) return;
  const L = errLeer().slice().reverse(), D = await datosDiagnostico();
  const fila = x => `<li><b>${esc(x.msg)}</b><small>${esc(fechaCortaIso(diaLocal(x.f)))}, ${esc(horaLocal(x.f))}${x.n > 1 ? `, ${x.n} veces` : ""}. Parte de la app: ${esc(x.mod)}</small></li>`;
  const err = L.filter(x => x.nivel === "error").slice(0, 50), av = L.filter(x => x.nivel !== "error").slice(0, 50);
  const mb = x => x >= 1024 ? `${Math.round(x / 1024).toLocaleString("es-AR")} GB` : `${x.toLocaleString("es-AR")} MB`, A = D.almacenamiento, pr = D.almacenamientoPersistente;
  P.innerHTML = `<section aria-labelledby="dg-err-t"><h3 class="ent-h" id="dg-err-t">Errores anotados</h3>
      ${err.length ? `<ul class="en-l dg-l">${err.map(fila).join("")}</ul>` : `<p>No hay ninguno.</p>`}
      ${av.length ? `<details class="en-alta"><summary>Avisos menores (${av.length})</summary><p class="hint">Cosas que Lapacho resolvió sola. Sirven para quien revise la app.</p><ul class="en-l dg-l">${av.map(fila).join("")}</ul></details>` : ""}
      ${L.length ? `<button type="button" class="linkbtn dg-lim" data-dg="limpiar">Limpiar el registro</button>` : ""}</section>
    <section aria-labelledby="dg-ay-t"><h3 class="ent-h" id="dg-ay-t">Pedir ayuda</h3>
      <p>Mandale el informe a quien te ayuda con Lapacho y contale qué estabas haciendo. Lleva la versión, el navegador, el espacio usado y los errores. El archivo exportado suma cuántos cursos, estudiantes y planificaciones tenés. Ninguno lleva nombres de estudiantes, notas, contraseñas ni el PIN.</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-dg="exportar">Exportar el diagnóstico</button></div></section>
    <section aria-labelledby="dg-dis-t"><h3 class="ent-h" id="dg-dis-t">Este dispositivo</h3>
      <dl class="dg-dl"><div><dt>Versión de Lapacho</dt><dd>${esc(D.version)}</dd></div><div><dt>Espacio usado</dt><dd>${typeof A === "object" ? `${mb(A.usadoMB)} de ${mb(A.cuotaMB)}` : "No disponible"}</dd></div>
      <div><dt>Guardado permanente</dt><dd>${pr == null ? "No disponible" : pr ? "Sí, el navegador no los borra solo" : "No, el navegador podría borrarlos si falta espacio: hacé copias de seguridad"}</dd></div><div><dt>Contraseña para tus datos</dt><dd>${LPCIF.activa ? "Activada" : "No"}</dd></div><div><dt>Conexión</dt><dd>${D.enLinea ? "Con internet" : "Sin internet"}</dd></div></dl></section>`;
}
function bindDiag(){
  $("diag").addEventListener("click", async e => {
    const b = e.target.closest("[data-dg]"); if (!b) return;
    if (b.dataset.dg === "exportar"){ const D = await datosDiagnostico(); await guardarArchivo(`diagnostico-lapacho-${hoyIso()}.json`, new Blob([JSON.stringify(D, null, 2)], {type:"application/json"}), "Diagnóstico descargado."); }
    if (b.dataset.dg === "limpiar"){
      if (!window.confirm("Se borra el registro de errores de este navegador. ¿Seguimos?")) return;
      ERRLOG_MEM = []; ERRLOG_VISTOS = new Set();
      try { localStorage.removeItem("planificador-errores-v1"); } catch (err) { logSilencioso(err); }
      renderDiag(); toast("Registro de errores limpio.");
    }
  });
}

/* ---------- Utilidades de bytes y base64 (por partes, para archivos grandes) ---------- */
const B64 = {
  de(bytes){ let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); },
  a(str){ const bin = atob(String(str || "")); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
};
async function sha256Hex(texto){ const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }

/* ---------- PIN reforzado: PBKDF2 con sal, intentos limitados y bloqueo por inactividad ----------
   El PIN bloquea la interfaz; no cifra los datos guardados en el navegador. */
const PIN_INT_KEY = "planificador-pin-intentos";
async function pinDerivar(pin, salB64, iter){
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({name:"PBKDF2", hash:"SHA-256", salt:B64.a(salB64), iterations:iter}, base, 256);
  return B64.de(new Uint8Array(bits));
}
async function pinCrearHash(pin){ const sal = B64.de(crypto.getRandomValues(new Uint8Array(16))), it = 200000; return `p2$${it}$${sal}$${await pinDerivar(pin, sal, it)}`; }
async function pinCoincide(pin, guardado){
  if (!guardado) return false;
  if (String(guardado).startsWith("p2$")){ const [, it, sal, h] = guardado.split("$"); return (await pinDerivar(pin, sal, +it)) === h; }
  return (await hashPIN(pin)) === guardado;
}
function pinIntentos(){ try { return JSON.parse(localStorage.getItem(PIN_INT_KEY) || "{}") || {}; } catch (e) { logSilencioso(e); return {}; } }
function pinEspera(){ const t = pinIntentos(); return t.hasta && t.hasta > Date.now() ? Math.ceil((t.hasta - Date.now()) / 1000) : 0; }
function pinFallo(){
  const t = pinIntentos(); t.n = (t.n || 0) + 1;
  if (t.n >= 3) t.hasta = Date.now() + Math.min(15 * 60, 30 * Math.pow(2, t.n - 3)) * 1000;
  try { localStorage.setItem(PIN_INT_KEY, JSON.stringify(t)); } catch (e) { logSilencioso(e); }
  return t;
}
function pinMensajeFallo(t){ return t.n < 3 ? `PIN incorrecto. Te ${3 - t.n === 1 ? "queda 1 intento" : `quedan ${3 - t.n} intentos`} antes de una espera.` : `PIN incorrecto. Esperá ${pinEspera()} segundos para volver a intentar.`; }
async function pinExito(pin){
  try { localStorage.removeItem(PIN_INT_KEY); } catch (e) { logSilencioso(e); }
  const g = leerPref().pin;
  if (g && !String(g).startsWith("p2$")) prefSet("pin", await pinCrearHash(pin));
  pinActividad = Date.now();
}
var pinActividad = Date.now();
const DLG_SENSIBLES = ["gdrive", "micurso", "aula", "ppi", "actas", "legajo", "capac", "carpeta", "carp-ver", "salidas", "fotoia", "corregir", "respaldo", "cargos", "entregas", "lp-egr", "ia-dudas", "cifra"];
function bloquearAhora(motivo){
  if (!leerPref().pin) return;
  pinOk = false;
  DLG_SENSIBLES.forEach(id => { const d = $(id); if (d && d.open){ try { cerrarDialogo(id); } catch (e) { logSilencioso(e); d.close(); } } });
  pinHoy();
  if (motivo) toast(motivo);
}
function iniciarBloqueoInactividad(){
  ["pointerdown", "keydown", "touchstart", "wheel"].forEach(t => document.addEventListener(t, () => { pinActividad = Date.now(); }, {passive:true, capture:true}));
  let oculto = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) oculto = Date.now();
    else if (oculto && pinOk && minutosBloqueo() > 0 && Date.now() - oculto > minutosBloqueo() * 60000) bloquearAhora("Lapacho se bloqueó porque estuvo un rato sin usarse. Para volver a ver los datos, ingresá el PIN.");
  });
  setInterval(revisarInactividad, 30000);
}
function revisarInactividad(){ if (pinOk && leerPref().pin && minutosBloqueo() > 0 && Date.now() - pinActividad > minutosBloqueo() * 60000) bloquearAhora("Lapacho se bloqueó por inactividad. Para volver a ver los datos, ingresá el PIN."); }
function minutosBloqueo(){ const m = leerPref().pinMin; return m === 0 ? 0 : +m || 10; }

/* ---------- Copia interna en IndexedDB (espejo) y almacenamiento protegido ---------- */
function idbSeg(){
  return new Promise((res, rej) => {
    const r = indexedDB.open("lapacho-seguridad", 1);
    r.onupgradeneeded = () => { const db = r.result; ["espejo", "previas"].forEach(s => { if (!db.objectStoreNames.contains(s)) db.createObjectStore(s); }); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function idbOp(store, modo, fn){
  const db = await idbSeg();
  return new Promise((res, rej) => {
    const tx = db.transaction(store, modo), os = tx.objectStore(store); let out;
    const rq = fn(os); if (rq) rq.onsuccess = () => { out = rq.result; };
    tx.oncomplete = () => { db.close(); res(out); }; tx.onerror = () => { db.close(); rej(tx.error); }; tx.onabort = () => { db.close(); rej(tx.error); };
  });
}
/* Con los datos protegidos (fuente/cifrado.js), lo que se guarda acá también va cifrado */
const idbPut = (s, k, v) => { if (!LPCIF.puede()) return Promise.reject(new Error("la protección de los datos cambió en otra ventana")); const x = LPCIF.cerrarFila(v); return idbOp(s, "readwrite", os => os.put(x, k)); };
const idbGet = (s, k) => LPCIF.cerrada ? Promise.resolve(undefined) : idbOp(s, "readonly", os => os.get(k)).then(LPCIF.abrirFila);
const idbDel = (s, k) => LPCIF.cerrada ? Promise.reject(new Error("datos protegidos")) : idbOp(s, "readwrite", os => os.delete(k));
const idbKeys = s => LPCIF.cerrada ? Promise.resolve([]) : idbOp(s, "readonly", os => os.getAllKeys());
function datosLocales(){
  const d = {};
  CLAVES_RESPALDO.forEach(k => { try { const v = localStorage.getItem(k); if (v != null) d[k] = v; } catch (e) { logSilencioso(e); } });
  return d;
}
let ESPEJO_ULT = "", ESPEJO_FECHA = "", ESPEJO_LISTO = false, ESPEJO_VACIO = false;
/* Las fechas de las copias se guardan en hora universal: acá se muestran en la del dispositivo */
const diaLocal = iso => { const d = new Date(iso); return isNaN(d) ? String(iso || "").slice(0, 10) : isoDe(d); };
const horaLocal = iso => { const d = new Date(iso); return isNaN(d) ? "" : `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
async function espejoGuardar(){
  try {
    const d = datosLocales(), s = JSON.stringify(d);
    if (!ESPEJO_LISTO || s === ESPEJO_ULT || s === "{}") return;
    /* el navegador quedó vacío y la copia interna todavía tiene los datos: no se pisa */
    if (ESPEJO_VACIO){ const r = resumenDatos(d); if (!r.cursos && !r.planificaciones) return; ESPEJO_VACIO = false; }
    await idbPut("espejo", "ultimo", {fecha:new Date().toISOString(), datos:d, esquema:esqAca()});
    ESPEJO_ULT = s; ESPEJO_FECHA = new Date().toISOString();
  } catch (e) { logSilencioso(e); }
}
const cuentaDe = (d, k, f) => { try { const v = JSON.parse(d[k] || "null"); return v ? f(v) : 0; } catch (e) { logSilencioso(e); return 0; } };
function resumenDatos(d){
  const cursos = cuentaDe(d, "planificador-cursos-v1", v => Array.isArray(v.cursos) ? v.cursos.length : 0);
  return {cursos, estudiantes:cuentaDe(d, "planificador-cursos-v1", v => (v.cursos || []).reduce((a, c) => a + (c.alumnos || []).length, 0)),
    planificaciones:cuentaDe(d, "planificador-biblioteca-v1", v => Array.isArray(v) ? v.length : 0), legajo:cuentaDe(d, "planificador-legajo-v1", v => Object.values(v).reduce((a, x) => a + (Array.isArray(x) ? x.length : 0), 0))};
}
async function espejoRevisar(){
  try {
    const e = await idbGet("espejo", "ultimo");
    ESPEJO_LISTO = true;
    if (!e || !e.datos) return;
    ESPEJO_FECHA = e.fecha; try { renderPanel(); } catch (err) { logSilencioso(err); }
    const loc = resumenDatos(datosLocales()), cop = resumenDatos(e.datos);
    if ((cop.cursos > 0 && loc.cursos === 0) || (cop.planificaciones > 0 && loc.planificaciones === 0 && loc.cursos === 0)){
      ESPEJO_VACIO = true;
      toast(`Encontramos una copia interna del ${fechaCortaIso(diaLocal(e.fecha))} con ${cop.cursos} ${cop.cursos === 1 ? "curso" : "cursos"} y ${cop.planificaciones} ${cop.planificaciones === 1 ? "planificación" : "planificaciones"}, pero este navegador está vacío.`, {label:"Recuperar", fn:() => espejoRecuperar(e)});
    } else ESPEJO_ULT = JSON.stringify(datosLocales());
  } catch (err) { ESPEJO_LISTO = true; logSilencioso(err); }
}
async function espejoRecuperar(e){
  if (!(await exigirPIN())) return;
  const datos = esqVersion(e); if (!datos){ toast(ESQ_NUEVA); return; }
  const r = resumenDatos(datos);
  if (!window.confirm(`Se recuperan los datos de la copia interna del ${fechaCortaIso(diaLocal(e.fecha))}: ${r.cursos} cursos, ${r.estudiantes} estudiantes y ${r.planificaciones} planificaciones. ¿Seguimos?`)) return;
  try { Object.entries(datos).forEach(([k, v]) => localStorage.setItem(k, k === PREF_KEY ? prefDelEquipo(v) : v)); toast("Datos recuperados. Se recarga la página…"); recargarConDatos(900); }
  catch (err) { registrarError("espejoRecuperar", err); toast("No se pudieron recuperar los datos: no hay espacio en este navegador."); }
}
async function pedirAlmacenamientoPersistente(){
  try {
    if (!navigator.storage || !navigator.storage.persist || leerPref().persistPedido) return;
    const r = resumenDatos(datosLocales()); if (!r.cursos && !r.planificaciones) return;
    const ok = await navigator.storage.persist(); prefSet("persistPedido", ok ? "si" : "no");
  } catch (e) { logSilencioso(e); }
}

/* ---------- Copias de seguridad v2: cifrado opcional, integridad, vista previa y restauración segura ----------
   Sin contraseña: SHA-256 del contenido para detectar daños accidentales (no garantiza autenticidad).
   Con contraseña: AES-256-GCM con clave derivada por PBKDF2-SHA-256; la etiqueta GCM verifica integridad y autenticidad. */
var RESP_MAX = 300 * 1024 * 1024;
const tamLegible = n => n >= 1048576 ? `${Math.round(n / 1048576)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
const RESP_AAD = new TextEncoder().encode("lapacho-respaldo-v2");
async function derivarClaveResp(pass, sal, iter){
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2", hash:"SHA-256", salt:sal, iterations:iter}, base, {name:"AES-GCM", length:256}, false, ["encrypt", "decrypt"]);
}
async function iteracionesKDF(){
  try { const t0 = performance.now(); await derivarClaveResp("calibrar", crypto.getRandomValues(new Uint8Array(16)), 50000); const ms = Math.max(1, performance.now() - t0);
    return Math.min(1200000, Math.max(600000, Math.round(50000 * 800 / ms / 10000) * 10000)); }
  catch (e) { logSilencioso(e); return 600000; }
}
/* La misma ñ o tilde puede llegar escrita de dos formas según el dispositivo, y algunos teclados agregan un espacio al final */
async function conVariantes(pass, abrir){
  const p = String(pass); let err = null;
  for (const v of new Set([p, p.normalize("NFC"), p.normalize("NFD"), p.trim().normalize("NFC")])){ try { return await abrir(v); } catch (e) { err = e; if (/formato/.test(e.message)) break; } }
  throw err;
}
async function cifrarRespaldo(texto, pass){
  pass = String(pass || "").normalize("NFC"); if (!pass.trim()) throw new Error("falta la contraseña de la copia");
  const sal = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = await iteracionesKDF();
  const key = await derivarClaveResp(pass, sal, iter);
  const ct = new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM", iv, additionalData:RESP_AAD}, key, new TextEncoder().encode(texto)));
  return {kdf:{nombre:"PBKDF2", hash:"SHA-256", iteraciones:iter, sal:B64.de(sal)}, cifra:{nombre:"AES-GCM", bits:256, iv:B64.de(iv)}, datos_cifrados:B64.de(ct)};
}
async function descifrarRespaldo(o, pass){
  const k = o.kdf || {}, c = o.cifra || {};
  if (k.nombre !== "PBKDF2" || k.hash !== "SHA-256" || c.nombre !== "AES-GCM" || !(k.iteraciones >= 100000 && k.iteraciones <= 10000000)) throw new Error("formato");
  const sal = B64.a(k.sal), iv = B64.a(c.iv);
  if (sal.length < 16 || iv.length !== 12) throw new Error("formato");
  const ct = B64.a(o.datos_cifrados);
  const pt = await conVariantes(pass, async p => crypto.subtle.decrypt({name:"AES-GCM", iv, additionalData:RESP_AAD}, await derivarClaveResp(p, sal, k.iteraciones), ct));
  return new TextDecoder().decode(pt);
}
async function armarContenidoRespaldoV43(conFotos){
  save();
  const datos = datosLocales();
  let fotos = [];
  if (conFotos){ try { fotos = await fotosTodas(); } catch (e) { registrarError("respaldo", e); toast("No se pudieron leer las fotos: la copia sale sin fotos."); } }
  return {datos, fotos, esquema:esqAca()};
}
const RESP_PEND = {o:null, nombre:""};
function respPaso(html){ const P = $("resp-paso"); P.hidden = !html; P.innerHTML = html || ""; }
async function restaurarRespaldo(file){
  if (!file) return;
  respPaso("");
  if (!/\.(json|txt)$/i.test(file.name || "") && !/json|text\/plain/.test(file.type || "")){ respMal("Elegí el archivo de la copia de Lapacho (.json o .txt)."); return; }
  if (file.size === 0){ respMal("El archivo está vacío."); return; }
  if (file.size > RESP_MAX){ respMal(`El archivo es demasiado grande (${tamLegible(file.size)}). El máximo es ${tamLegible(RESP_MAX)}.`); return; }
  let o;
  try { o = JSON.parse(await file.text()); }
  catch (e) { registrarError("restaurarRespaldo", e, "aviso"); respMal("El archivo está dañado o no es una copia de Lapacho."); return; }
  if (!o || typeof o !== "object" || Array.isArray(o)){ respMal("Ese archivo no es una copia de Lapacho."); return; }
  if (o.planes){ respMal("Esa es una copia de «Mis planificaciones»: abrila desde «Mis planificaciones › Importar»."); return; }
  if (o.tipo !== "respaldo" && o.tipo !== "respaldo-cifrado"){ respMal("Ese archivo no es una copia de Lapacho."); return; }
  if (+o.version > 3 || !esqCamino(esqDe(o), ESQ.n)){ respMal(ESQ_NUEVA); return; }
  RESP_PEND.o = o; RESP_PEND.nombre = file.name || "copia";
  if (o.cifrado){
    respPaso(`<h4>Esta copia tiene contraseña</h4><div class="f"><label for="resp-abrir-pass">Contraseña de la copia</label><input type="password" id="resp-abrir-pass" autocomplete="off"></div><p class="pin-err" id="resp-abrir-err" role="alert"></p><div class="rsp-bot"><button type="button" class="btn btn-primary" data-rp="descifrar">Abrir la copia</button><button type="button" class="btn" data-rp="cancelar">Cancelar</button></div>`);
    setTimeout(() => $("resp-abrir-pass") && $("resp-abrir-pass").focus(), 50);
    return;
  }
  await respValidarYMostrar(o.version >= 2 && o.contenido ? o.contenido : {datos:o.datos, fotos:o.fotos || []}, o);
}
async function respDescifrar(){
  const o = RESP_PEND.o, pass = $("resp-abrir-pass").value, err = $("resp-abrir-err");
  if (!o || !pass){ err.textContent = "Escribí la contraseña."; return; }
  err.textContent = "Abriendo…";
  let txt;
  try { txt = o.tipo === "respaldo-cifrado" ? await descifrarLegado(o.cifrado, pass) : await descifrarRespaldo(o, pass); }
  catch (e) { registrarError("respDescifrar", e, "aviso"); err.textContent = /formato/.test(e.message) ? "El archivo tiene un formato de cifrado que no se reconoce." : "La contraseña no es correcta o el archivo fue modificado. No se cambió nada."; return; }
  let c; try { c = JSON.parse(txt); } catch (e) { registrarError("respDescifrar", e); err.textContent = "El contenido de la copia está dañado."; return; }
  if (o.tipo === "respaldo-cifrado"){ if (!c || c.tipo !== "respaldo" || !c.datos){ err.textContent = "El contenido de la copia está dañado."; return; } await respValidarYMostrar({datos:c.datos, fotos:c.fotos || []}, c); return; }
  await respValidarYMostrar(c, o);
}
function validarContenidoResp(c){
  if (!c || typeof c !== "object" || !c.datos || typeof c.datos !== "object" || Array.isArray(c.datos)) return {ok:false, motivo:"La copia no tiene datos de Lapacho."};
  const datos = {}, descartadas = [], leidos = {};
  Object.entries(c.datos).forEach(([k, v]) => {
    if (!(/^planificador-[a-z0-9-]+$/.test(k) || CLAVES_RESPALDO.includes(k)) || typeof v !== "string" || v.length > RESP_MAX){ descartadas.push(k); return; }
    if (k === NOV_KEY){ if (v.length < 100) datos[k] = v; return; } /* es un texto suelto */
    try { leidos[k] = JSON.parse(v); datos[k] = v; } catch (e) { descartadas.push(k); }
  });
  const fotos = Array.isArray(c.fotos) ? c.fotos.filter(f => f && typeof f === "object" && typeof f.id === "string" && (typeof f.data !== "string" || imagenOk(f.data))) : [];
  /* todo junto, para que un identificador corregido siga siendo el mismo en los cursos, el legajo y las fotos */
  if (limpiarAjeno({leidos, fotos})) Object.keys(leidos).forEach(k => { datos[k] = JSON.stringify(leidos[k]); });
  return {ok:Object.keys(datos).length > 0, motivo:"La copia no tiene datos que se puedan recuperar.", datos, fotos, descartadas};
}
async function guardarPrevia(o){
  const fecha = new Date().toISOString();
  await idbPut("previas", fecha, {fecha, ...(o || {datos:datosLocales(), esquema:esqAca()})});
  const ks = (await idbKeys("previas")).sort();
  for (const k of ks.slice(0, Math.max(0, ks.length - 3))) await idbDel("previas", k);
  return fecha;
}
async function respAplicarV43(reemplazar){
  const v = RESP_PEND.c; if (!v) return;
  if (SOLO_LECTURA){ toast("Lapacho está en solo lectura: abrí la versión más nueva para recuperar la copia."); return; }
  if (!(await exigirPIN())) return;
  if (reemplazar && rspHay(datosLocales()) && !window.confirm(`${v.alcance ? "Se reemplazan las partes que trae la copia" : "Se reemplaza todo lo que hay acá por lo de la copia"}. Antes se guarda lo de ahora, para volver atrás. ¿Seguimos?`)) return;
  let previa = "";
  try { previa = await guardarPrevia(); }
  catch (e) { registrarError("guardarPrevia", e); if (!window.confirm("No se pudo guardar la copia automática previa. ¿Restaurar igual?")) return; }
  const antes = datosLocales();
  let fotosMal = 0;
  try {
    fotosMal = await aplicarRespaldoDatos({datos:v.datos, fotos:v.fotos, mezclar:v.mezclar}, reemplazar);
  } catch (e) {
    registrarError("respAplicar", e);
    try { volverDatos(antes); } catch (e2) { registrarError("respAplicar.volver", e2); }
    toast(/quota/i.test(String(e && e.message)) || (e && e.name === "QuotaExceededError") ? "No hay espacio suficiente para la copia. Se volvió todo a como estaba." : "No se pudo restaurar la copia. Se volvió todo a como estaba.");
    return;
  }
  RESP_PEND.o = RESP_PEND.c = null; respPaso("");
  toast(`Listo, ${reemplazar ? "ya están los datos de la copia" : "se sumó lo que faltaba"}.${fotosMal ? ` No entraron ${fotosMal} de ${v.fotos.length} fotos: falta espacio en este dispositivo. Guardá el archivo de la copia.` : ""} Se recarga la página…`);
  recargarConDatos(fotosMal ? 6000 : 1200);
}
/* ---------- Versión 272: copia de seguridad ----------
   Arriba dice qué se perdería si hoy se rompe el dispositivo; después, guardar, abrir una copia y volver a un día anterior.
   RSP queda solo en memoria. */
const RSP = {lista:null, ver:{}, abierto:"", modo:"", fotos:{f:0, d:0, b:0}, tanda:0};
const rspHay = d => { const r = resumenDatos(d); return !!(r.cursos || r.planificaciones || r.legajo); };
const rspN = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const rspFecha = d => new Date(d).toLocaleDateString("es-AR", {weekday:"long", day:"numeric", month:"long", ...(new Date(d).getFullYear() !== new Date().getFullYear() ? {year:"numeric"} : {})}).replace(",", "");
const rspDias = ms => Math.round((fechaDe(hoyIso()) - fechaDe(isoDe(new Date(ms)))) / 864e5);
const rspHace = n => n <= 0 ? "hoy" : n === 1 ? "ayer" : `hace ${n} días`;
/* Lo que se cargó cada día, por la fecha de la clase; las planificaciones, por el último cambio */
function rspCarga(desde){
  const hoy = hoyIso(), D = {}, t = {asis:0, eval:0, tema:0, plan:0}, suma = (f, k, n) => { if (!f || f > hoy) return; D[f] = (D[f] || 0) + 1; if (n) t[k]++; };
  const dia = desde ? isoDe(new Date(desde)) : "";
  cdatos().cursos.forEach(c => {
    Object.entries(c.asis || {}).forEach(([f, m]) => { if (Object.values(m || {}).some(Boolean)) suma(f, "asis", f > dia); });
    (c.temas || []).forEach(x => suma(x.f, "tema", x.f > dia));
    (c.evals || []).forEach(e => { if (Object.values(c.notas || {}).some(m => m && m[e.id])) suma(e.f, "eval", e.f > dia); });
  });
  libLeer().forEach(e => { if (e && e.upd) suma(isoDe(new Date(e.upd)), "plan", +e.upd > (desde || 0)); });
  return {D, l:[t.asis && `la asistencia de ${rspN(t.asis, "clase", "clases")}`, t.eval && `las notas de ${rspN(t.eval, "evaluación", "evaluaciones")}`, t.tema && rspN(t.tema, "tema del libro", "temas del libro"), t.plan && rspN(t.plan, "planificación nueva o cambiada", "planificaciones nuevas o cambiadas")].filter(Boolean)};
}
function rspTira(ult, D){
  const n = Math.min(28, Math.max(14, ult ? rspDias(ult) + 4 : 14)), dia = ult ? isoDe(new Date(ult)) : "", L = [];
  for (let i = n - 1; i >= 0; i--){ const d = new Date(); d.setDate(d.getDate() - i); L.push(isoDe(d)); }
  if (!L.some(f => D[f])) return "";
  const max = Math.max(4, ...L.map(f => D[f] || 0));
  return `<figure class="rsp-fig"><div class="rsp-tira" aria-hidden="true">${L.map(f => `<i${f <= dia ? ` class="si"` : ""}>${D[f] ? `<b style="height:${Math.round(D[f] / max * 88)}%"></b>` : ""}</i>`).join("")}</div>
    <div class="rsp-ley" aria-hidden="true"><span>${esc(dm(fechaDe(L[0])))}</span><span>Hoy</span></div>
    <figcaption>${dia >= L[0] ? `<span class="si">Lo que cargaste y está en la copia</span>` : ""}${dia < L[L.length - 1] ? `<span>Lo que cargaste y no está en ninguna copia</span>` : ""}</figcaption></figure>`;
}
function rspEstado(){
  const B = $("resp-est"); if (!B) return;
  const mia = leerPref().respaldo || 0, dr = ultDrive131(), ult = Math.max(mia, dr), aca = donde131(), r = resumenDatos(datosLocales()), X = rspCarga(ult), n = ult ? rspDias(ult) : 0;
  const tot = [r.cursos && rspN(r.cursos, "curso", "cursos"), r.estudiantes && rspN(r.estudiantes, "estudiante", "estudiantes"), r.planificaciones && rspN(r.planificaciones, "planificación", "planificaciones"), r.legajo && rspN(r.legajo, "registro del legajo", "registros del legajo")].filter(Boolean);
  const lista = L => `<ul class="rsp-falta">${L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  let h;
  if (!ult && !tot.length) h = `<p class="rsp-gran">Todavía no hay datos para guardar</p><p class="hint">Si traés tus datos de otro dispositivo, abrí la copia más abajo.</p>`;
  else if (!ult) h = `<p class="rsp-gran">Tus datos están solamente en ${aca}</p><p>Si se rompe, lo perdés o se borran los datos del navegador, no hay forma de recuperar esto:</p>${lista(tot)}`;
  else h = `<p class="rsp-gran">${n <= 0 ? `Tenés una copia de hoy, de las ${esc(horaLocal(ult))}` : `Tu última copia es ${n === 1 ? "de ayer" : `del ${esc(rspFecha(ult))}, ${rspHace(n)}`}`}</p>${X.l.length ? `<p>Si ${n <= 0 ? "ahora" : "hoy"} se rompe ${aca}, perdés lo que cargaste después:</p>${lista(X.l)}` : `<p>Después no cargaste clases, notas ni planificaciones.</p>`}`;
  if (dr && dr >= mia) h += `<p class="hint">Es la que se subió a Google Drive, que no lleva las fotos ni los documentos.</p>`;
  B.innerHTML = h + (tot.length ? rspTira(ult, X.D) : "");
  $("resp-ult").textContent = mia ? `Última copia: ${new Date(mia).toLocaleDateString("es-AR")}.` : "Todavía no descargaste ninguna copia.";
}
/* Qué hay en cada parte, dicho con palabras */
function rspPartes(d, k){
  const j = c => { try { return JSON.parse(d[c] || "null"); } catch (e) { return null; } }, n = c => { const v = j(c); return Array.isArray(v) ? v.length : 0; }, r = resumenDatos(d);
  if (k === "plan") return [r.planificaciones && rspN(r.planificaciones, "planificación", "planificaciones"), n("planificador-hojas-v1") && rspN(n("planificador-hojas-v1"), "hoja de respuestas", "hojas de respuestas")].filter(Boolean);
  if (k === "cursos") return [r.cursos && rspN(r.cursos, "curso", "cursos"), r.estudiantes && rspN(r.estudiantes, "estudiante", "estudiantes")].filter(Boolean);
  if (k === "ppi") return [n("planificador-ppi-v1") && rspN(n("planificador-ppi-v1"), "PPI", "PPI")].filter(Boolean);
  if (k === "carrera"){ const v = j("planificador-junta-v1") || {}, s = Object.keys(v.seg || {}).length; return [r.legajo && rspN(r.legajo, "registro del legajo", "registros del legajo"), s && rspN(s, "cargo que seguís", "cargos que seguís")].filter(Boolean); }
  if (k === "recursos"){ const e = j("planificador-entregas-v1") || {}, x = Array.isArray(e.items) ? e.items.length : 0; return [n("planificador-preguntas-v1") && rspN(n("planificador-preguntas-v1"), "pregunta", "preguntas"), n("planificador-banco-v1") && rspN(n("planificador-banco-v1"), "actividad", "actividades"), n("planificador-actas-v1") && rspN(n("planificador-actas-v1"), "acta", "actas"), n("planificador-salidas-v1") && rspN(n("planificador-salidas-v1"), "salida", "salidas"), x && rspN(x, "entrega", "entregas"), j("planificador-egresados-v1") && "el acto de egresados"].filter(Boolean); }
  return [];
}
/* Cuentan sin guardar en memoria las fotos enteras */
async function rspFotos(){
  const T = {f:0, d:0, b:0, bf:0, bd:0};
  try {
    const db = await fotosDB(), pedir = f => new Promise((res, rej) => { const q = f(db.transaction("fotos").objectStore("fotos")); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
    for (const id of await pedir(s => s.getAllKeys())){ const x = await pedir(s => s.get(id)).then(LPCIF.abrirFoto).catch(() => null); if (!x) continue; const n = typeof x.data === "string" ? x.data.length : 0; if (x.carpeta){ T.d++; T.bd += n; } else { T.f++; T.bf += n; } }
  }
  catch (e) { logSilencioso(e); }
  RSP.fotos = T; rspLleva();
}
const rspFotoVa = (f, sel) => f && f.carpeta ? sel.includes("carrera") : sel.includes("cursos") || sel.includes("plan");
function rspLleva(){
  const P = $("resp-lleva"); if (!P) return;
  const sel = modulosElegidos(), T = RSP.fotos, con = $("resp-fotos").checked, f = con && (sel.includes("cursos") || sel.includes("plan")) ? T.f : 0, d = con && sel.includes("carrera") ? T.d : 0;
  const loc = datosLocales(), claves = new Set(MODULOS_RESP.filter(m => sel.includes(m.k)).flatMap(m => m.claves));
  const b = JSON.stringify(Object.fromEntries(Object.entries(loc).filter(([k]) => claves.has(k)))).length + (f ? T.bf || 0 : 0) + (d ? T.bd || 0 : 0);
  const fx = [f && rspN(f, "foto", "fotos"), d && rspN(d, "página de documentos", "páginas de documentos")].filter(Boolean);
  const todo = sel.length === MODULOS_RESP.length;
  P.textContent = !sel.length ? "Nada: marcá al menos una parte." : `${todo ? "Todos tus datos" : `Solo ${sel.length === 1 ? "una parte" : `${sel.length} partes`}`}${fx.length ? `, con ${listaNatural(fx)}` : T.f + T.d ? ", sin fotos ni documentos" : ""}. Pesa unos ${tamLegible(b)}.${todo ? "" : " No cuenta como la copia de la semana."}`;
}
function rspHecho(h){ const B = $("resp-hecho"); if (!B) return; B.hidden = !h; B.innerHTML = h || ""; }
function rspAviso(r, como){
  const sin = !$("resp-fotos").checked && RSP.fotos.f + RSP.fotos.d;
  rspHecho(`<p><b>${como}</b></p><p>${esc(r.nombre)}, ${tamLegible(r.blob.size)}.${r.cif ? " Sin la contraseña no se puede abrir." : ""}${r.parcial ? " Lleva solo las partes que marcaste, así que el aviso de la copia semanal sigue." : ""}${sin ? " Va sin las fotos ni los documentos de tu carpeta." : ""}</p>`);
}
/* Un archivo que no sirve se explica acá, donde se eligió, y no en un aviso que desaparece */
function respMal(t){ respPaso(`<p role="alert"><b>No se cambió nada.</b> ${esc(t)}</p>`); }
/* Lo que está en una versión guardada y hoy no: cursos y planificaciones por nombre, el resto por cantidad */
const RSP_L = [
  {k:"planificador-cursos-v1", s:v => v && v.cursos, n:x => [x.curso, nombreMateria(x.materia), x.escuela].filter(Boolean).join(", ") || "Curso sin nombre", t:"El curso"},
  {k:"planificador-biblioteca-v1", s:v => v, n:x => tituloPlan(x.data || {}), t:"La planificación"},
  {k:"planificador-ppi-v1", s:v => v, n:x => (x.v || {}).est || "sin nombre", t:"El PPI de"},
  {k:"planificador-actas-v1", s:v => v, g:["acta", "actas"]}, {k:"planificador-salidas-v1", s:v => v, g:["salida educativa", "salidas educativas"]},
  {k:"planificador-preguntas-v1", s:v => v, g:["pregunta", "preguntas"]}, {k:"planificador-banco-v1", s:v => v, g:["actividad del banco", "actividades del banco"]},
  {k:"planificador-entregas-v1", s:v => v && v.items, g:["entrega", "entregas"]}
];
function rspLeerL(d, q){ try { const L = q.s(JSON.parse(d[q.k] || "null")); return Array.isArray(L) ? L.filter(x => x && x.id != null) : []; } catch (e) { return []; } }
function rspFaltan(d, loc){
  const R = [];
  RSP_L.forEach((q, i) => {
    const ya = new Set(rspLeerL(loc, q).map(x => String(x.id))), F = rspLeerL(d, q).filter(x => !ya.has(String(x.id)));
    if (!F.length) return;
    if (q.g) R.push({i, ids:F.map(x => String(x.id)), t:rspN(F.length, ...q.g)});
    else F.forEach(x => R.push({i, ids:[String(x.id)], t:q.n(x), pre:q.t}));
  });
  return R;
}
async function rspTraer(ver, F){
  if (SOLO_LECTURA){ toast("Lapacho está en solo lectura: abrí la versión más nueva."); return; }
  if (!F.length){ toast("Marcá qué querés traer."); return; }
  if (!(await exigirPIN())) return;
  const antes = datosLocales();
  try {
    await guardarPrevia();
    RSP_L.forEach((q, i) => {
      const ids = new Set(F.filter(x => x.i === i).flatMap(x => x.ids)); if (!ids.size) return;
      const mas = rspLeerL(ver.datos, q).filter(x => ids.has(String(x.id))), v = JSON.parse(localStorage.getItem(q.k) || "null");
      let o;
      if (q.k === "planificador-cursos-v1"){ o = v && Array.isArray(v.cursos) ? v : {cursos:[], sel:""}; o.cursos = [...o.cursos, ...mas]; if (!o.sel && o.cursos[0]) o.sel = o.cursos[0].id; }
      else if (q.k === "planificador-entregas-v1"){ o = v && typeof v === "object" ? v : {}; o.items = [...(o.items || []), ...mas]; }
      else o = [...(Array.isArray(v) ? v : []), ...mas];
      localStorage.setItem(q.k, JSON.stringify(o));
    });
    toast("Listo, ya lo tenés de vuelta. Se recarga la página…"); recargarConDatos(1100);
  } catch (e) { try { volverDatos(antes); } catch (e2) { registrarError("rspTraer.volver", e2); } registrarError("rspTraer", e); toast(esCuota(e) ? "No hay espacio para traerlo. No se cambió nada." : "No se pudo traer. No se cambió nada."); }
}
/* Una versión por día y la que se guarda antes de cada recuperación, juntas y de la más nueva a la más vieja */
async function renderPrevias(){
  const B = $("resp-previas"); if (!B) return;
  const V = [], tanda = ++RSP.tanda;
  (await ldbHistorial()).forEach(x => V.push({id:"d:" + x.id, fecha:x.fecha, crudos:x.datos || {}, esquema:x.esquema, app:x.app}));
  try { for (const k of await idbKeys("previas")){ const p = await idbGet("previas", k); if (p) V.push({id:"p:" + k, fecha:k, crudos:p.datos || {}, esquema:p.esquema, motivo:p.motivo, previa:true}); } } catch (e) { logSilencioso(e); }
  if (tanda !== RSP.tanda) return;
  V.forEach(v => { const d = esqVersion({datos:v.crudos, esquema:v.esquema}); v.nueva = !d; v.datos = d || {}; });
  V.sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
  RSP.ver = Object.fromEntries(V.map(v => [v.id, v]));
  B.hidden = !V.length; if (!V.length) return;
  const loc = datosLocales();
  B.innerHTML = `<h3>Volver a un día anterior</h3><p class="hint">Cada día que abrís Lapacho se guarda una versión sin que hagas nada, y otra antes de recuperar una copia. Quedan las últimas siete en ${donde131()}, sin las fotos ni los documentos.</p>
    <ul class="rsp-dias">${V.map(v => { v.falta = rspFaltan(v.datos, loc); const r = resumenDatos(v.datos), n = rspDias(new Date(v.fecha)), igual = !v.falta.length && MODULOS_RESP.filter(m => m.k !== "ajustes").every(m => m.claves.every(k => (v.datos[k] || "") === (loc[k] || "")));
      const F = rspFecha(v.fecha), nom = n <= 1 ? `${n <= 0 ? "Hoy" : "Ayer"}, ${F}` : F.charAt(0).toUpperCase() + F.slice(1), N = v.falta.reduce((a, x) => a + x.ids.length, 0);
      const tiene = v.nueva ? "La guardó una versión más nueva de Lapacho" : !r.cursos && !r.planificaciones ? "Sin cursos ni planificaciones" : [rspN(r.cursos, "curso", "cursos"), rspN(r.planificaciones, "planificación", "planificaciones")].join(" y ");
      return `<li><details class="rsp-dia" data-rsv="${esc(v.id)}"${RSP.abierto === v.id ? " open" : ""}><summary><b>${esc(nom)}, ${esc(horaLocal(v.fecha))}</b><small>${v.motivo === "formato" ? "Antes de cambiar la forma de guardar los datos. " : v.previa ? "Antes de recuperar una copia. " : ""}${igual ? "Igual que ahora." : `${tiene}.`}${N ? ` <span class="mas">${N === 1 ? "Tiene algo que hoy no está." : `Tiene ${N} cosas que hoy no están.`}</span>` : ""}</small></summary><div>
        ${v.falta.length ? `<fieldset class="rsp-tra"><legend>Estaba ese día y hoy no está</legend>${v.falta.map((x, i) => `<label><input type="checkbox" data-rst="${i}"${v.falta.length === 1 ? " checked" : ""}> <span>${x.pre ? `${esc(x.pre)} ` : ""}<b>${esc(x.t)}</b></span></label>`).join("")}</fieldset><div class="rsp-bot"><button type="button" class="btn btn-primary" data-rsa="traer">Traer lo marcado</button></div><p class="hint">Se suma a lo que tenés ahora, sin cambiar nada más.</p>` : igual ? "" : v.nueva ? `<p class="hint">Para volver a ella, actualizá la aplicación. Mientras tanto la podés descargar.</p>` : `<p class="hint">No falta ningún curso ni planificación de ese día. Si cambiaste algo por error, podés volver todo a como estaba.</p>`}
        <div class="rsp-bot">${igual || v.nueva ? "" : `<button type="button" class="btn" data-rsa="volver">Volver todo a ese momento</button>`}<button type="button" class="btn" data-rsa="bajar">Descargar esa versión</button></div></div></details></li>`; }).join("")}</ul>`;
}
async function rspVersion(id, acc){
  const v = RSP.ver[id]; if (!v) return;
  if (!(await exigirPIN())) return;
  if (acc === "bajar"){
    const esq = esqDe(v), contenido = {datos:v.crudos, fotos:[], esquema:esq}, txt = JSON.stringify(contenido);
    const o = {app:"planificador-clases", tipo:"respaldo", version:respVer(esq), esquema:esq, fecha:v.fecha, appVersion:v.app || LAPACHO_VERSION, cifrado:false, integridad:{alg:"SHA-256", valor:await sha256Hex(txt)}, contenido};
    await guardarArchivo(`${v.previa ? "copia-automatica" : "version-diaria"}-lapacho-${diaLocal(v.fecha)}.json`, new Blob([JSON.stringify(o)], {type:"application/json"}), "Versión descargada. No lleva contraseña: guardala en un lugar seguro.");
    return;
  }
  if (v.nueva) return;
  if (SOLO_LECTURA){ toast("Lapacho está en solo lectura: abrí la versión más nueva."); return; }
  const X = rspCarga(new Date(v.fecha).getTime()).l;
  if (!window.confirm(`Todo vuelve a como estaba el ${rspFecha(v.fecha)} a las ${horaLocal(v.fecha)}.${X.length ? ` Se saca lo que cargaste después: ${listaNatural(X)}.` : ""} Lo de ahora queda guardado en esta misma lista, por si querés deshacerlo. ¿Seguimos?`)) return;
  const antes = datosLocales();
  try { await guardarPrevia(); RESP_PEND.alcance = null; escribirDatos(v.datos, true); toast("Listo. Se recarga la página…"); recargarConDatos(900); }
  catch (e) { try { volverDatos(antes); } catch (e2) { registrarError("rspVersion.volver", e2); } registrarError("rspVersion", e); toast("No se pudo volver a esa versión. No se cambió nada."); }
}
/* Vista previa: qué trae la copia y qué pasa con cada parte, según lo que se elija */
function rspEfectos(v, modo){
  const loc = datosLocales(), F = rspFaltan(v.datos, loc);
  return MODULOS_RESP.map(m => {
    const en = !v.alcance || m.claves.some(k => v.alcance.includes(k)), a = rspPartes(loc, m.k), b = rspPartes(v.datos, m.k), hay = m.claves.some(k => v.datos[k] != null), tengo = m.claves.some(k => loc[k] != null);
    const queda = {...loc}; m.claves.forEach(k => { if (v.datos[k] != null) queda[k] = v.datos[k]; else if (!RESP_SUMADAS.includes(k)) delete queda[k]; });
    if (!a.length && !b.length && m.k !== "ajustes") return "";
    let t, baja = false;
    if (!en || (!hay && modo === "incorporar")) t = tengo ? "Queda como está." : "La copia no lo trae.";
    else if (modo === "incorporar"){
      if (m.k === "ajustes") t = "Quedan los de acá y se suma lo que falte, como los días sin clases.";
      else { const mias = F.filter(x => m.claves.includes(RSP_L[x.i].k)), n = mias.reduce((s, x) => s + x.ids.length, 0); t = !tengo ? "Entra todo." : m.k === "carrera" ? "Se suma lo que no tengas." : n ? `${n === 1 ? "Se suma" : "Se suman"} ${listaNatural(RSP_L.map((q, i) => { const c = mias.filter(x => x.i === i).reduce((s, x) => s + x.ids.length, 0), w = q.g || [["curso", "cursos"], ["planificación", "planificaciones"], ["PPI", "PPI"]][i]; return c ? rspN(c, ...w) : ""; }).filter(Boolean))}.` : "No falta nada de la copia."; }
    } else {
      const q = rspPartes(queda, m.k);
      if (m.claves.every(k => (queda[k] || "") === (loc[k] || ""))) t = "Queda igual.";
      else if (m.k === "ajustes") t = "Quedan los de la copia. El PIN y la conexión con Drive no cambian.";
      else if (!q.length){ t = a.length ? "Se borra: la copia no lo trae." : "Queda vacío."; baja = !!a.length; }
      else { t = `Queda con ${listaNatural(q)}.`; const s = d => resumenDatos(d), x = s(loc), y = s(queda); baja = m.k === "cursos" ? y.cursos < x.cursos || y.estudiantes < x.estudiantes : m.k === "plan" ? y.planificaciones < x.planificaciones : false; }
    }
    return `<li><div><b>${esc(m.c)}</b><small>${a.length ? `Acá hay ${esc(listaNatural(a))}.` : tengo && m.k === "ajustes" ? "" : "Acá no hay nada."}</small></div><div${baja ? ` class="baja"` : ""}>${esc(t)}</div></li>`;
  }).join("");
}
function rspVista(o){
  const v = RESP_PEND.c; if (!v) return;
  const r = resumenDatos(v.datos), vacio = !rspHay(datosLocales()), ms = o.fecha ? new Date(o.fecha).getTime() : 0, F = v.fotos.filter(f => !f.carpeta).length, D = v.fotos.length - F;
  const trae = [r.cursos && `${rspN(r.cursos, "curso", "cursos")}${r.estudiantes ? ` con ${rspN(r.estudiantes, "estudiante", "estudiantes")}` : ""}`, r.planificaciones && rspN(r.planificaciones, "planificación", "planificaciones"), r.legajo && rspN(r.legajo, "registro del legajo", "registros del legajo"), F && rspN(F, "foto", "fotos"), D && rspN(D, "página de documentos", "páginas de documentos")].filter(Boolean);
  RSP.modo = vacio ? "reemplazar" : "incorporar"; RSP.vacio = vacio;
  const dsp = ms && !isNaN(ms) ? rspCarga(ms).l : [];
  respPaso(`<h4 tabindex="-1" id="resp-paso-t">${ms && !isNaN(ms) ? `Copia ${rspDias(ms) <= 0 ? `de hoy, ${esc(horaLocal(ms))}` : rspDias(ms) === 1 ? `de ayer, ${esc(horaLocal(ms))}` : `del ${esc(rspFecha(ms))}, ${rspHace(rspDias(ms))}`}` : "Copia sin fecha"}</h4>
    <p>${trae.length ? `Trae ${esc(listaNatural(trae))}.` : "Trae ajustes, pero ningún curso ni planificación."}${v.alcance ? " Es una copia de algunas partes: las demás quedan como están." : ""}</p>
    ${v.appNueva ? `<p class="aviso-c">La hizo Lapacho ${esc(v.appNueva)}, y esta es la ${esc(String(numVersion(LAPACHO_VERSION)))}. Se puede abrir, pero conviene actualizar antes: lo que se sumó después puede perderse al guardar.</p>` : ""}
    ${v.descartadas.length ? `<p class="aviso-c">${v.descartadas.length === 1 ? "Una parte de la copia no se reconoce o está dañada, y no se usa." : `${v.descartadas.length} partes de la copia no se reconocen o están dañadas, y no se usan.`}</p>` : ""}
    ${vacio ? "" : `<fieldset class="rsp-modo"><legend>Qué hacemos con lo que ya tenés acá</legend>
      <label><input type="radio" name="resp-modo" value="incorporar" checked> <span><b>Sumar lo que falta</b><small>${v.mezclar ? "No se borra nada. A los cursos que están en los dos lados se les suman los estudiantes, asistencias y notas que falten." : "No se borra nada. Un curso que está en los dos lados queda como está acá."}</small></span></label>
      <label><input type="radio" name="resp-modo" value="reemplazar"> <span><b>Reemplazar todo por la copia</b><small>${dsp.length ? `Acá tenés cosas más nuevas que la copia y se sacan: ${esc(listaNatural(dsp))}.` : "Lo de acá se cambia por lo de la copia."}</small></span></label></fieldset>`}
    <ul class="rsp-ef" id="resp-ef" aria-label="Qué pasa con cada parte">${rspEfectos(v, RSP.modo)}</ul>
    ${vacio ? "" : `<p class="hint">Antes se guarda lo que hay ahora, para volver atrás desde «Volver a un día anterior».</p>`}
    <div class="rsp-bot"><button type="button" class="btn btn-primary" data-rp="aplicar">${vacio ? "Traer todo" : "Sumar lo que falta"}</button><button type="button" class="btn" data-rp="cancelar">Cancelar</button></div>`);
  setTimeout(() => { const t = $("resp-paso-t"); if (t){ t.focus({preventScroll:true}); t.scrollIntoView({block:"nearest"}); } }, 30);
}
function rspBind(){
  const D = $("respaldo");
  D.addEventListener("change", e => {
    const t = e.target;
    if (t.name === "resp-modo"){ RSP.modo = t.value; $("resp-ef").innerHTML = rspEfectos(RESP_PEND.c, RSP.modo); D.querySelector('[data-rp="aplicar"]').textContent = RSP.modo === "incorporar" ? "Sumar lo que falta" : "Reemplazar todo"; return; }
    if (t.id === "resp-vercla"){ ["resp-pass", "resp-pass2"].forEach(i => { $(i).type = t.checked ? "text" : "password"; }); return; }
    if (t.id === "resp-cifrar"){ $("resp-nocif").hidden = t.checked; return; }
    if (t.id === "resp-fotos" || t.dataset.respmod) rspLleva();
  });
  D.addEventListener("click", e => {
    const b = e.target.closest("[data-rsa]");
    if (b){ const L = b.closest("[data-rsv]"), v = RSP.ver[L.dataset.rsv]; if (b.dataset.rsa === "traer") rspTraer(v, [...L.querySelectorAll("[data-rst]:checked")].map(x => v.falta[+x.dataset.rst])); else rspVersion(L.dataset.rsv, b.dataset.rsa); return; }
    if (e.target.closest("[data-rsc]")) rspCompartirLista();
  });
  D.addEventListener("toggle", e => { if (e.target.dataset && e.target.dataset.rsv){ if (e.target.open) RSP.abierto = e.target.dataset.rsv; else if (RSP.abierto === e.target.dataset.rsv) RSP.abierto = ""; } }, true);
  /* al cerrar no queda escrita la contraseña ni la copia abierta */
  D.addEventListener("close", () => { ["resp-pass", "resp-pass2"].forEach(i => { $(i).value = ""; $(i).type = "password"; }); $("resp-vercla").checked = false; $("resp-err").textContent = ""; RSP.lista = null; rspHecho(""); if (!RECARGANDO){ RESP_PEND.o = RESP_PEND.c = null; respPaso(""); } });
}
/* El navegador deja compartir solo hasta unos segundos después del toque: si armar la copia tardó más, se ofrece de nuevo con el archivo listo */
async function rspCompartirLista(){
  const r = RSP.lista; if (!r) return;
  try { await navigator.share({files:[r.file], title:"Copia de seguridad de Lapacho"}); }
  catch (e) {
    if (e && e.name === "AbortError"){ toast("No se compartió la copia."); return; }
    if (e && e.name === "NotAllowedError"){ rspHecho(`<p><b>La copia está lista, falta compartirla</b></p><p>${esc(r.nombre)}, ${tamLegible(r.blob.size)}.</p><div class="rsp-bot"><button type="button" class="btn btn-primary" data-rsc="1">Compartir ahora</button></div>`); const b = document.querySelector("[data-rsc]"); if (b) b.focus(); return; }
    throw e;
  }
  RSP.lista = null; respaldoHecho(r.parcial); rspAviso(r, "Copia compartida");
}
function bindRespaldo2(){
  rspBind();
  $("resp-cifrar").addEventListener("change", () => { $("resp-cifra-f").hidden = !$("resp-cifrar").checked; $("resp-err").textContent = ""; });
  $("respaldo").addEventListener("click", e => {
    const b = e.target.closest("[data-rp]");
    if (b){ const a = b.dataset.rp; if (a === "descifrar") respDescifrar(); else if (a === "aplicar") respAplicar(RSP.modo === "reemplazar"); else { RESP_PEND.o = RESP_PEND.c = null; respPaso(""); } return; }
  });
  $("respaldo").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "resp-abrir-pass"){ e.preventDefault(); respDescifrar(); } });
}

/* ---------- Validación de archivos que se cargan ---------- */
var ARCH_MAX = 60 * 1024 * 1024;
function aceptaArchivo(f, accept){
  if (!accept) return true;
  const n = (f.name || "").toLowerCase(), t = (f.type || "").toLowerCase();
  return accept.split(",").map(x => x.trim().toLowerCase()).filter(Boolean).some(a => a.startsWith(".") ? n.endsWith(a) : a.endsWith("/*") ? t.startsWith(a.slice(0, -1)) : t === a);
}
function validarArchivosCargados(){
  document.addEventListener("change", e => {
    const inp = e.target;
    if (!(inp instanceof HTMLInputElement) || inp.type !== "file" || !inp.files || !inp.files.length) return;
    const acc = inp.getAttribute("accept") || "";
    const tope = inp.id === "resp-file" ? RESP_MAX : ARCH_MAX; /* una copia con fotos puede pesar bastante más */
    const malos = [...inp.files].filter(f => f.size > tope || f.size === 0 || !aceptaArchivo(f, acc));
    if (!malos.length) return;
    e.stopImmediatePropagation();
    const f = malos[0];
    toast(f.size === 0 ? `«${f.name}» está vacío.` : f.size > tope ? `«${f.name}» pesa ${Math.round(f.size / 1048576)} MB: el máximo es ${Math.round(tope / 1048576)} MB.` : `«${f.name}» no es del tipo que se puede cargar acá.`);
    try { inp.value = ""; } catch (err) { logSilencioso(err); }
  }, true);
}

/* ---------- Deshacer después de borrar ---------- */
const DESHACER_SEL = '[data-act="hor-del"],[data-act="tema-del"],[data-act="prev-del"],[data-act="eval-del"],[data-act="cond-del"],[data-act="ag-del"],[data-ivdel],[data-hdel],[data-legdel],[data-pregdel],[data-bancodel],[data-cpdel],[data-cgordel],[data-pdel]';
function activarDeshacer(){
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(DESHACER_SEL); if (!b) return;
    const antes = datosLocales(), ofrecidos = DESHACER_N;
    setTimeout(() => {
      if (DESHACER_N !== ofrecidos) return; /* ese borrado ya ofrece su propio «Deshacer», que no toca lo demás */
      const desp = datosLocales(), cambiadas = Object.keys({...antes, ...desp}).filter(k => antes[k] !== desp[k]);
      if (!cambiadas.length) return;
      toast("Se borró.", {label:"Deshacer", fn:() => {
        try {
          if (cambiadas.some(k => (localStorage.getItem(k) || "") !== (desp[k] || ""))){ toast("No se deshizo: después de borrar cargaste otros datos y se perderían."); return; }
          cambiadas.forEach(k => { if (k in antes) localStorage.setItem(k, antes[k]); else localStorage.removeItem(k); });
          CD = null; cdatos();
          refrescarTrasDeshacer();
          toast("Listo: se recuperó lo que borraste.");
        } catch (err) { registrarError("deshacer", err); toast("No se pudo deshacer."); }
      }});
    }, 30);
  }, true);
}
function refrescarTrasDeshacer(){
  try { if ($("micurso") && $("micurso").open) reCur(); } catch (e) { logSilencioso(e); }
  try { if ($("legajo") && $("legajo").open) renderLegajo(); } catch (e) { logSilencioso(e); }
  try { if ($("preg") && $("preg").open) renderPreg(); } catch (e) { logSilencioso(e); }
  try { if ($("capac") && $("capac").open) renderCapac(); } catch (e) { logSilencioso(e); }
  try { if ($("cargos") && $("cargos").open) renderCargos(); } catch (e) { logSilencioso(e); }
  try { if ($("banco") && $("banco").open) renderBanco(); } catch (e) { logSilencioso(e); }
  try { if ($("ppi") && $("ppi").open) renderPPI(); } catch (e) { logSilencioso(e); }
  try { renderTuDia(); } catch (e) { logSilencioso(e); }
}

/* ---------- Tema claro, oscuro o automático ---------- */
function aplicarTema(t){
  const r = document.documentElement;
  LPCIF.tema(t || "auto"); if (t === "claro") r.setAttribute("data-theme", "light"); else if (t === "oscuro") r.setAttribute("data-theme", "dark"); else r.removeAttribute("data-theme");
  document.querySelectorAll("[data-tema]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.tema || "auto") === (t || "auto"))));
}
aplicarTema(leerPref().tema || "auto");
function renderAjustes37(){
  const p = leerPref();
  aplicarTema(p.tema || "auto");
  const row = $("aj-bloqueo"); if (row) row.hidden = !p.pin;
  const sel = $("aj-pinmin"); if (sel) sel.value = String(minutosBloqueo());
  const bl = $("btn-bloquear"); if (bl) bl.hidden = !p.pin;
}

/* ---------- Panel principal (datos reales, sin estadísticas inventadas) ---------- */
function renderPanelBase(){
  const P = $("panel"); if (!P) return;
  const D = cdatos(), lib = libLeer().sort((a, b) => (b.upd || 0) - (a.upd || 0));
  const est = D.cursos.reduce((a, c) => a + alumnosActivos(c).length, 0);
  const mes = hoyIso().slice(0, 7), clasesMes = D.cursos.reduce((a, c) => a + (c.temas || []).filter(t => (t.f || "").slice(0, 7) === mes).length, 0);
  const hoy = hoyIso(), lim = (() => { const d = new Date(); d.setDate(d.getDate() + 21); return isoDe(d); })();
  const prox = [];
  D.cursos.forEach(c => {
    (c.agenda || []).filter(x => x.f >= hoy && x.f <= lim).forEach(x => prox.push({f:x.f, t:x.t, s:`${c.curso} · ${(TIPOS_AG.find(t => t[0] === x.tipo) || ["", "Otro"])[1]}`, cid:c.id}));
    (c.periodos || []).forEach((p, k) => { if (p.fin >= hoy && p.fin <= lim) prox.push({f:p.fin, t:`Cierra el ${nombrePeriodo(c, k)}`, s:c.curso, cid:c.id}); });
  });
  const y = new Date().getFullYear();
  EFEMERIDES.forEach(([md, n, tipo]) => { const f = `${y}-${md}`; if (tipo !== "acto" || f < hoy) return; const x = acFecha(EFEMERIDES.findIndex(q => q[0] === md), y), dia = x.dia >= hoy ? x.dia : f; if (dia <= lim && !prox.some(q => q.f === dia && (q.t === n || q.t === x.nom))) prox.push({f:dia, t:x.nom, s:x.corre && dia === x.dia ? `Acto escolar, porque ${x.por}` : "Acto escolar"}); });
  prox.sort((a, b) => a.f.localeCompare(b.f));
  const temasRec = [];
  D.cursos.forEach(c => (c.temas || []).forEach(t => temasRec.push({c, t})));
  temasRec.sort((a, b) => (b.t.f || "").localeCompare(a.t.f || ""));
  const ult = leerPref().respaldo;
  const kpi = (n, t, s) => `<div class="pn-kpi"><b>${n}</b><span>${t}</span>${s ? `<small>${s}</small>` : ""}</div>`;
  P.innerHTML = `<h2 class="pn-t">Resumen</h2>
    <div class="pn-kpis">${kpi(D.cursos.length, D.cursos.length === 1 ? "curso" : "cursos", D.cursos.length ? "" : "Cargá el primero en Mi curso")}${kpi(est, est === 1 ? "estudiante" : "estudiantes", "")}${kpi(lib.length, lib.length === 1 ? "planificación" : "planificaciones", lib.length ? "guardadas" : "Se guardan solas al escribir")}${kpi(clasesMes, clasesMes === 1 ? "clase registrada" : "clases registradas", "este mes, en el libro de temas")}</div>
    <div class="pn-grid">
      <section class="pn-card"><h3>Próximas fechas</h3>${prox.length ? `<ul class="pn-l">${prox.slice(0, 8).map(x => `<li><span class="pn-f">${esc(dm(fechaDe(x.f)))}</span><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></li>`).join("")}</ul>` : `<p class="hint">No hay fechas en las próximas tres semanas. Cargalas en «Mi curso › Agenda».</p>`}</section>
      <section class="pn-card"><h3>Actividad reciente</h3>${lib.length || temasRec.length ? `<ul class="pn-l">${lib.slice(0, 4).map(e => `<li><span class="pn-f">${esc(fechaCorta(e.upd))}</span><span><b>${esc(tituloPlan(e.data))}</b><small>${esc([nombreMateria(e.data.v.materia), ({proyecto:"Proyecto", secuencia:"Secuencia", anual:"Anual"}[e.data.modo] || "Clase")].filter(Boolean).join(" · "))}</small></span><button type="button" class="btn btn-sm" data-pnabrir="${esc(e.id)}">Abrir</button></li>`).join("")}${temasRec.slice(0, 3).map(({c, t}) => `<li><span class="pn-f">${esc(dm(fechaDe(t.f)))}</span><span><b>${esc(t.tema || "Clase sin tema")}</b><small>${esc(c.curso)} · libro de temas</small></span></li>`).join("")}</ul>` : `<p class="hint">Todavía no hay planificaciones guardadas ni clases registradas.</p><div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-pnir="plan">Empezar una planificación</button></div>`}</section>
      <section class="pn-card"><h3>Tus datos</h3><ul class="pn-l pn-datos"><li><span><b>${ult ? `Última copia: ${esc(new Date(ult).toLocaleDateString("es-AR"))}` : "Todavía no descargaste una copia"}</b><small>Conviene una por semana.</small></span><button type="button" class="btn btn-sm" data-proxy="btn-respaldo">Copia de seguridad</button></li>
        <li><span><b>${ESPEJO_FECHA ? `Copia interna: ${esc(fechaCortaIso(diaLocal(ESPEJO_FECHA)))} ${esc(horaLocal(ESPEJO_FECHA))}` : "Copia interna: todavía no"}</b><small>Se guarda sola en este navegador para recuperar los datos si se borran.</small></span></li>
        <li><span><b>${leerPref().pin ? "Protegido con PIN" : "Sin PIN"}</b><small>${leerPref().pin ? `Se bloquea solo a los ${minutosBloqueo() || "—"} minutos sin uso.` : "Recomendado si el dispositivo es compartido."}</small></span>${leerPref().pin ? "" : `<button type="button" class="btn btn-sm" data-proxy="btn-pin">Poner PIN</button>`}</li>
        <li><span><b>${(leerPref().gd || {}).activo ? "Google Drive: activado" : "Google Drive: no activado"}</b><small>${(leerPref().gd || {}).ult ? `Última sincronización: ${esc(new Date(leerPref().gd.ult).toLocaleDateString("es-AR"))}` : "Opcional."}</small></span></li></ul></section>
    </div>`;
}
function bindPanel(){
  $("panel").addEventListener("click", e => {
    const a = e.target.closest("[data-pnabrir]");
    if (a){ const x = libLeer().find(y => y.id === a.dataset.pnabrir); if (x){ save(); cargarPlan(x, x.id); irDesk("plan"); toast(`Abriste «${tituloPlan(x.data)}».`); } return; }
    const g = e.target.closest("[data-pnir]"); if (g) irDesk(g.dataset.pnir);
  });
}

/* ---------- Navegación de escritorio: barra lateral por módulos ---------- */
const DESK_MQ = window.matchMedia ? window.matchMedia("(min-width:1000px)") : {matches:false, addEventListener(){}};
function irDesk(s){
  const app = document.querySelector(".app"); if (!app) return;
  if (app.classList.contains("nav-app")){ irSeccion(s === "inicio" ? "hoy" : "plan"); return; }
  app.dataset.dsec = s;
  document.querySelectorAll("#sidenav [data-dnav]").forEach(b => b.setAttribute("aria-current", b.dataset.dnav === s ? "page" : "false"));
  const t = $("sec-t"); if (t) t.textContent = s === "inicio" ? "Inicio" : "Planificar";
  const sm = document.querySelector(".sec-ctx small");
  if (sm) sm.textContent = s === "inicio" ? cap(fechaLarga(hoyIso())) : [({clase:"Clase", secuencia:"Secuencia didáctica", proyecto:"Proyecto", anual:"Planificación anual"})[state.modo] || "Planificación", val("tema") || (state.modo === "proyecto" ? val("nombre") : "")].filter(Boolean).join(" · ");
  if (s === "inicio"){ renderTuDia(); renderPanel(); }
  window.scrollTo({top:0});
}
function construirSidenavV62(){
  const S = $("sidenav"); if (!S) return;
  const item = (id, b) => `<button type="button" class="sn-i" data-proxy="${esc(id)}">${esc(b)}</button>`;
  const grupo = sel => [...document.querySelectorAll(sel)].map(n => n.matches(".menu-g") ? `<p class="sn-g">${esc(n.textContent)}</p>` : n.id ? item(n.id, (n.querySelector("b") || n).textContent) : "").join("");
  S.innerHTML = `<div class="sn-brand"><svg class="marca" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="116" fill="#1F6B52"/><ellipse cx="256" cy="182" rx="66" ry="80" fill="#E8709F" stroke="#C94B80" stroke-width="5"/><ellipse cx="256" cy="182" rx="66" ry="80" transform="rotate(72 256 268)" fill="#E8709F" stroke="#C94B80" stroke-width="5"/><ellipse cx="256" cy="182" rx="66" ry="80" transform="rotate(144 256 268)" fill="#E8709F" stroke="#C94B80" stroke-width="5"/><ellipse cx="256" cy="182" rx="66" ry="80" transform="rotate(216 256 268)" fill="#E8709F" stroke="#C94B80" stroke-width="5"/><ellipse cx="256" cy="182" rx="66" ry="80" transform="rotate(288 256 268)" fill="#E8709F" stroke="#C94B80" stroke-width="5"/><circle cx="256" cy="268" r="50" fill="#F7C3D8"/><circle cx="256" cy="268" r="22" fill="#F4C93F"/></svg><span><b>Lapacho</b><small>Planificador docente</small></span></div>
    <nav aria-label="Módulos">
      <button type="button" class="sn-i sn-p" data-dnav="inicio" aria-current="false">Inicio</button>
      <button type="button" class="sn-i sn-p" data-dnav="plan" aria-current="false">Planificar</button>
      <button type="button" class="sn-i sn-p" data-proxy="btn-curso">Mi curso</button>
      <button type="button" class="sn-i sn-p" data-proxy="btn-lib">Mis planificaciones</button>
      <details class="sn-d" open><summary>Herramientas</summary>${grupo("#m-herr [role='menu'] > *")}</details>
      <details class="sn-d"><summary>Tu carrera</summary>${grupo("#m-carrera [role='menu'] > *")}</details>
      <button type="button" class="sn-i" data-proxy="btn-ayuda">Ayuda</button>
    </nav>
    <p class="sn-pie">Versión ${esc(LAPACHO_VERSION)}</p>`;
  S.addEventListener("click", e => {
    const d = e.target.closest("[data-dnav]"); if (d){ irDesk(d.dataset.dnav); return; }
  });
}
function aplicarDeskV64(){
  const app = document.querySelector(".app"); if (!app) return;
  const on = DESK_MQ.matches && !app.classList.contains("nav-app");
  app.classList.toggle("nav-desk", on);
  if (on && !app.dataset.dsec){ const r = resumenDatos(datosLocales()); irDesk(deskInicial(r.cursos || r.planificaciones > 1 ? "inicio" : "plan")); }
}

/* En escritorio, abrir o empezar una planificación lleva al formulario. */
function cargarPlan(e, id){ const r = cargarPlanBase(e, id); if (document.querySelector(".app.nav-desk")) irDesk("plan"); return r; }
function irPlanSiDesk(){ if (document.querySelector(".app.nav-desk")) irDesk("plan"); }

/* ---------- PDF: símbolos científicos ---------- */
const PDF_SIMB = {"Α":"A", "Β":"B", "Γ":"Gamma", "Δ":"Delta ", "Θ":"Theta", "Λ":"Lambda", "Π":"Pi", "Σ":"Sigma", "Φ":"Phi", "Ψ":"Psi", "Ω":" ohm", "α":"alfa", "β":"beta", "γ":"gamma", "δ":"delta", "ε":"epsilon", "θ":"theta", "λ":"lambda", "μ":"µ", "ν":"nu", "π":"pi", "ρ":"rho", "σ":"sigma", "τ":"tau", "φ":"phi", "ω":"omega",
  "≈":"~", "≠":"!=", "√":"raíz de ", "∞":"infinito", "∝":" prop. a ", "⋅":"·", "∙":"·", "∆":"Delta ", "←":"<-", "⇒":"=>", "↔":"<->",
  "₀":"0", "₁":"1", "₂":"2", "₃":"3", "₄":"4", "₅":"5", "₆":"6", "₇":"7", "₈":"8", "₉":"9", "₊":"+", "₋":"-",
  "⁰":"^0", "⁴":"^4", "⁵":"^5", "⁶":"^6", "⁷":"^7", "⁸":"^8", "⁹":"^9", "⁻":"^-", "⁺":"^+", "ⁿ":"^n"};
var PDF_REEMPLAZOS = 0;
function pdfTxt2(s){
  /* las comillas, las rayas, los puntos suspensivos y el signo € salen como se escribieron */
  return String(s || "").replace(/[\u2009\u200A\u202F]/g, " ").replace(/[≥≤−→↑↓☐☑☒✓]/g, c => PDF_MAP[c])
    /* exponentes de varias cifras («10⁻³⁴», «10¹⁴»): un solo «^» con las cifras seguidas, en lugar de «10^-³^4» */
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]{2,}/g, r => /[⁰⁴⁵⁶⁷⁸⁹⁻⁺]/.test(r) ? (PDF_REEMPLAZOS++, "^" + r.replace(/./g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺".indexOf(c) < 10 ? String("⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)) : (c === "⁻" ? "-" : "+"))) : r)
    .replace(/[^\x09\x0A\x0D\x20-\xFF–—‘’‚“”„†‡•…‰‹›€™ŒœŠšŽžŸ]/g, c => { PDF_REEMPLAZOS++; return c in PDF_SIMB ? PDF_SIMB[c] : ""; });
}

/* ---------- Arranque de lo nuevo ---------- */
function init37(){
  try { bindDiag(); } catch (e) { registrarError("init37.diag", e); }
  try { const bn = $("btn-nueva"); if (bn) bn.addEventListener("click", irPlanSiDesk); } catch (e) { registrarError("init37.nueva", e); }
  try { bindRespaldo2(); } catch (e) { registrarError("init37.respaldo", e); }
  try { bindPanel(); } catch (e) { registrarError("init37.panel", e); }
  try { construirSidenav(); aplicarDesk(); if (DESK_MQ.addEventListener) DESK_MQ.addEventListener("change", aplicarDesk); if (NAV_MQ.addEventListener) NAV_MQ.addEventListener("change", aplicarDesk); } catch (e) { registrarError("init37.sidenav", e); }
  try { validarArchivosCargados(); activarDeshacer(); iniciarBloqueoInactividad(); } catch (e) { registrarError("init37.seguridad", e); }
  try {
    document.querySelectorAll("[data-tema]").forEach(b => b.addEventListener("click", () => { prefSet("tema", b.dataset.tema); aplicarTema(b.dataset.tema); }));
    $("aj-pinmin").addEventListener("change", e => { prefSet("pinMin", +e.target.value); renderPanel(); });
    $("btn-bloquear").addEventListener("click", () => bloquearAhora("Lapacho quedó bloqueado. Para volver a ver los datos, ingresá el PIN."));
    $("btn-diag").addEventListener("click", abrirDiag);
    renderAjustes37();
  } catch (e) { registrarError("init37.ajustes", e); }
  renderPanel();
  setTimeout(() => { espejoRevisar(); pedirAlmacenamientoPersistente(); }, 1500);
  setInterval(espejoGuardar, 60000);
  document.addEventListener("visibilitychange", () => { if (document.hidden) espejoGuardar(); });
  window.addEventListener("pagehide", () => { espejoGuardar(); });
}

