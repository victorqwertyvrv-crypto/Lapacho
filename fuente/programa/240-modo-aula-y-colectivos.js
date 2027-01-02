/* ============================================================
   Modo aula con una mano: lista de a uno, pestañas abajo y pantalla siempre encendida
   ============================================================ */
function htmlListaUno(c){
  const als = alumnosActivos(c), i = AULA.uno, f = AULA.f, m = (c.asis || {})[f] || {};
  if (!als.length){ AULA.uno = null; return `<p class="hint">Este curso todavía no tiene alumnos.</p>`; }
  if (i >= als.length){
    const n = k => als.filter(a => m[a.id] === k).length, sin = als.filter(a => !m[a.id]).length;
    const pl = (x, s1, s2) => `${x} ${x === 1 ? s1 : s2}`;
    return `<div class="uno uno-fin"><p class="uno-nom">Lista terminada</p><p class="uno-res">${pl(n("P"), "presente", "presentes")}, ${pl(n("A"), "ausente", "ausentes")}${n("T") ? `, ${pl(n("T"), "llegó tarde", "llegaron tarde")}` : ""}${n("R") ? `, ${pl(n("R"), "se retiró", "se retiraron")}` : ""}${sin ? `, ${sin} sin marcar` : ""}.</p>
      <div class="uno-nav"><button type="button" class="btn btn-primary" data-uno="fin">Volver a la lista</button>${sin ? `<button type="button" class="btn" data-uno="sinmarcar">Ver los sin marcar</button>` : ""}</div></div>`;
  }
  const a = als[i], r = asisResumen(c, a.id), act = m[a.id] || "", T = asqTomadas(c).filter(x => x < f), F = T.slice(-5), s = asqSeguidas(c, a.id, T), sg = als[i + 1];
  return `<div class="uno" aria-live="polite"><p class="uno-pos">${i + 1} de ${als.length}</p><p class="uno-nom">${esc(a.n)}</p><p class="uno-est${r.alerta ? " alerta" : ""}">${F.length ? asqRastro(c, a.id, F) : ""} ${esc(textoFaltas(r))}${s ? `. Venía de ${s.n} faltas seguidas` : ""}</p>
    <div class="uno-btns" role="group" aria-label="Asistencia de ${esc(a.n)}">${ASIS.map(([k, l]) => `<button type="button" class="uno-b ab-${k}" data-uno="${k}" aria-pressed="${act === k}">${l}</button>`).join("")}</div>
    <div class="uno-nav"><button type="button" class="btn" data-uno="prev"${i ? "" : " disabled"}>Anterior</button><button type="button" class="btn" data-uno="skip">Saltar</button><button type="button" class="btn" data-uno="fin">Terminar</button></div>${sg ? `<p class="uno-pos">Después: ${esc(sg.n)}</p>` : ""}</div>`;
}
function marcarUno(k){
  const c = cursoSel(); if (!c) return;
  const als = alumnosActivos(c), a = als[AULA.uno]; if (!a) return;
  c.asis = c.asis || {}; const m = c.asis[AULA.f] = c.asis[AULA.f] || {};
  m[a.id] = k; cguardar();
  try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) { logSilencioso(e); }
  AULA.uno++; renderAula("lista");
}
let wakeAula = null;
async function pantallaEncendidaV75(on){
  try {
    if (on && "wakeLock" in navigator && !wakeAula){ wakeAula = await navigator.wakeLock.request("screen"); wakeAula.addEventListener("release", () => { wakeAula = null; }); }
    if (!on && wakeAula){ await wakeAula.release(); wakeAula = null; }
  } catch (e) { wakeAula = null; }
}
function bindAulaUno(){
  const A = $("aula-panel"), au = $("aula");
  A.addEventListener("click", e => {
    const b = e.target.closest("[data-uno]"); if (!b) return;
    const c = cursoSel(); if (!c) return;
    const v = b.dataset.uno, als = alumnosActivos(c);
    if (v === "ini"){ const m = (c.asis || {})[AULA.f] || {}, pri = als.findIndex(a => !m[a.id]); AULA.uno = pri < 0 ? 0 : pri; }
    else if (v === "fin") AULA.uno = null;
    else if (v === "prev") AULA.uno = Math.max(0, AULA.uno - 1);
    else if (v === "skip") AULA.uno++;
    else if (v === "sinmarcar"){ const m = (c.asis || {})[AULA.f] || {}, pri = als.findIndex(a => !m[a.id]); AULA.uno = pri < 0 ? null : pri; }
    else { marcarUno(v); return; }
    renderAula("lista");
  });
  new MutationObserver(() => { const abierto = !au.hidden; if (abierto){ AULA.uno = null; } pantallaEncendida(abierto); }).observe(au, {attributes:true, attributeFilter:["hidden"]});
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && !au.hidden) pantallaEncendida(true); });
}

/* ============================================================
   Recorrido de bienvenida (primer uso)
   ============================================================ */
const BIENV_KEY = "planificador-bienvenida-v1";
const BIENV = [
  ["Tu día, en una pantalla", "En «Hoy» ves tus clases del día, quién viene faltando, qué tenés que corregir y los avisos de la Junta. Con un toque entrás al modo aula, tomás asistencia o corregís con una foto.", "En la computadora, «Inicio» suma además tu semana completa."],
  ["Planificá en tres pasos", "Elegí si es una clase, una secuencia, un proyecto o la planificación anual. Completá materia, año y tema: el resto se sugiere solo con el diseño curricular de Tucumán, y lo podés cambiar.", "Al final lo descargás en Word o PDF, listo para presentar."],
  ["Tus cursos y tu carrera", "En «Mi curso» llevás asistencia, notas, conducta, el libro de temas y las familias. En «Carrera» tenés los cargos del SIME, las capacitaciones que suman puntaje, tu legajo, tu carpeta digital y los colectivos.", "Todo queda guardado solo en este dispositivo. Hacé una copia de seguridad de vez en cuando desde Ajustes."]
];
let bienvPaso = 0, bienvIni = false;
/* La primera pantalla pregunta por dónde empezar; el recorrido de tres pasos queda a un toque */
function htmlBienvIni(){
  const op = (k, t, s) => `<li><button type="button" data-bv="${k}"><b>${esc(t)}</b><small>${esc(s)}</small></button></li>`;
  return `<p>Un planificador para docentes de secundaria de Tucumán. Es gratis, no pide cuenta y anda sin internet.</p>
    <h3 class="bv-tit" tabindex="-1">¿Por dónde querés empezar?</h3>
    <ul class="bvi">${iosEnInicio() && iosEquipo() ? op("ir-copia", "Traer mis datos", "Si ya cargaste cosas en el navegador, abrí la copia que guardaste: acá Lapacho arranca vacío.") : ""}${op("ir-plan", "Armar una planificación", "Con la materia, el año y el tema. Después la cambiás y la descargás.")}${op("ir-curso", "Cargar mi curso", "La lista de estudiantes, para tomar asistencia y poner notas.")}${iosEnInicio() && iosEquipo() ? "" : op("ir-copia", "Traer mis datos", "Si ya usabas Lapacho en otro dispositivo y tenés una copia de seguridad.")}</ul>
    ${iosSuelto() ? `<p class="hint"><b>Antes de cargar nada, agregalo a la pantalla de inicio de este ${iosSuelto()} y abrilo desde ahí.</b> En el navegador, los datos se pueden borrar si pasás varios días sin entrar. ${esc(iosComo())}</p>` : ""}
    <p class="hint">Lo que cargues queda guardado solo en ${donde131()}.</p>
    <div class="lib-foot bv-foot"><button type="button" class="btn btn-sm" data-bv="next">Ver el recorrido</button><button type="button" class="btn btn-sm" data-bv="fin">Mirar por mi cuenta</button></div>`;
}
function renderBienvV74(){
  if (bienvPaso < 0){ $("bienv-panel").innerHTML = htmlBienvIni(); return; }
  const [t, p, s] = BIENV[bienvPaso], ult = bienvPaso === BIENV.length - 1;
  $("bienv-panel").innerHTML = `<p class="bv-paso">${bienvPaso + 1} de ${BIENV.length}</p><h3 class="bv-tit" tabindex="-1">${esc(t)}</h3><p>${esc(p)}</p><p class="hint">${esc(s)}</p>
    <div class="bv-dots" aria-hidden="true">${BIENV.map((_, i) => `<span${i === bienvPaso ? ' class="on"' : ""}></span>`).join("")}</div>
    <div class="lib-foot bv-foot">${bienvPaso || bienvIni ? `<button type="button" class="btn btn-sm" data-bv="prev">Anterior</button>` : `<button type="button" class="btn btn-sm" data-bv="saltar">Saltar</button>`}<button type="button" class="btn btn-sm btn-primary" data-bv="${ult ? "fin" : "next"}">${ult ? "Empezar" : "Siguiente"}</button></div>`;
}
function abrirBienvenida(ini){ bienvIni = ini === true; bienvPaso = bienvIni ? -1 : 0; renderBienv(); abrirDialogo("bienv"); }
function marcarBienv(){
  try {
    localStorage.setItem(BIENV_KEY, "1");
    /* para quien recién llega nada es «novedad»: el cartel empieza con la próxima versión */
    if (bienvIni && !libLeer().length && !cdatos().cursos.length){ localStorage.setItem(NOV_KEY, NOVEDADES[0].id || NOVEDADES[0].fecha); $("nov").hidden = true; }
  } catch (e) { logSilencioso(e); }
}
function cerrarBienv(){ marcarBienv(); cerrarDialogo("bienv"); }
function bindBienv(){
  $("bienv").addEventListener("click", e => {
    const b = e.target.closest("[data-bv]"); if (!b) return;
    const v = b.dataset.bv;
    if (v === "next" || v === "prev" || (v === "fin" && bienvIni && bienvPaso > 0)){
      bienvPaso = v === "next" ? bienvPaso + 1 : v === "prev" ? bienvPaso - 1 : -1; renderBienv();
      const h = $("bienv").querySelector(".bv-tit"); if (h) h.focus({preventScroll:true}); $("bienv").scrollTop = 0; return;
    }
    cerrarBienv();
    if (v === "ir-plan") priPlan(); else if (v === "ir-curso") abrirMiCurso("config"); else if (v === "ir-copia"){ abrirRespaldo(); const h = $("resp-r-t"); if (h) h.scrollIntoView({block:"start"}); $("resp-subir").focus({preventScroll:true}); }
  });
  $("bienv").addEventListener("close", marcarBienv);
  $("btn-recorrido").addEventListener("click", () => { cerrarDialogo("ayuda"); abrirBienvenida(); });
  let visto = true;
  try { visto = !!localStorage.getItem(BIENV_KEY) || !!localStorage.getItem("planificador-novedades-visto") || libLeer().length > 0 || cdatos().cursos.length > 0; } catch (e) { logSilencioso(e); }
  /* quien llega por un enlace compartido (también un estudiante, a una práctica) ve primero lo que le mandaron */
  if (!visto && !navigator.webdriver && !/^#\/(practica|palabras|abrir|preguntas)\//.test(HASH_INICIO)) setTimeout(() => abrirBienvenida(true), 400);
}

/* Pantalla de carga: se ve mientras arranca la app (una vez por sesión) */
function ocultarSplash(){
  const sp = document.getElementById("splash"); if (!sp) return;
  /* un enlace compartido lo abren los complementos: se espera a que estén, para no mostrar antes otra pantalla */
  if (CPL.falta && /^#\/(practica|palabras|abrir|preguntas)\//.test(HASH_INICIO)){
    const seguir = () => setTimeout(ocultarSplash, 60), v = setInterval(() => { if (CPL.falta) return; clearInterval(v); if (document.readyState === "complete") seguir(); else window.addEventListener("load", seguir, {once:true}); }, 60);
    return;
  }
  let visto = false; try { visto = !!sessionStorage.getItem("lapacho-splash"); sessionStorage.setItem("lapacho-splash", "1"); } catch (e) { logSilencioso(e); }
  const quitar = () => { sp.classList.add("fuera"); setTimeout(() => sp.remove(), 450); };
  if (navigator.webdriver || visto) { sp.remove(); return; }
  setTimeout(quitar, Math.max(0, 900 - performance.now()));
}
/* ============================================================
   Sincronización con Google Drive (opcional, con la cuenta del docente)
   Permiso drive.file: la app solo ve los archivos y carpetas que crea o que el docente elige.
   Funciona en la app instalada (GitHub Pages), no dentro de claude.ai ni en el archivo sin conexión.
   ============================================================ */
const GD_SCOPE = "https://www.googleapis.com/auth/drive.file";
const GD_API = "https://www.googleapis.com/drive/v3";
const GD_UP = "https://www.googleapis.com/upload/drive/v3";
const GD = {token:"", vence:0, cliente:null, ocupado:false, pendiente:false, timer:null, error:""};
function gdCfg(){ const w = window.LAPACHO_GD || {}, p = leerPref().gdCfg || {}; return {clientId:w.clientId || p.clientId || "", apiKey:w.apiKey || p.apiKey || "", appId:w.appId || p.appId || "", forzar:!!w.forzar}; }
function gdEstado(){ return leerPref().gd || {}; }
function gdGuardarEstado(o){ prefSet("gd", {...gdEstado(), ...o}); }
function gdDisponibleBase(){
  const c = gdCfg();
  if (c.forzar) return {ok:true};
  if (!/^https:$/.test(location.protocol) || window.top !== window || /(^|\.)claude\.ai$|claudeusercontent|claude\.site/.test(location.hostname)) return {ok:false, motivo:"lugar"};
  if (!c.clientId) return {ok:false, motivo:"config"};
  return {ok:true};
}
function gdConectado(){ return !!GD.token && Date.now() < GD.vence - 60000; }
async function gdCargarGIS(){
  if (window.google && window.google.accounts && window.google.accounts.oauth2) return;
  await cargarScript("https://accounts.google.com/gsi/client");
}
async function gdPedirToken(silencioso){
  await gdCargarGIS();
  return new Promise((res, rej) => {
    try {
      GD.cliente = window.google.accounts.oauth2.initTokenClient({client_id:gdCfg().clientId, scope:GD_SCOPE, callback:r => {
        if (!r || r.error || !r.access_token){ rej(new Error((r && r.error) || "sin permiso")); return; }
        GD.token = r.access_token; GD.vence = Date.now() + (+r.expires_in || 3600) * 1000; res(true);
      }, error_callback:e => rej(new Error((e && e.type) || "cancelado"))});
      GD.cliente.requestAccessToken({prompt:silencioso ? "" : (gdEstado().cuenta ? "" : "consent")});
    } catch (e) { rej(e); }
  });
}
async function gdFetch(url, opt, reintento){
  const r = await fetch(url, {...(opt || {}), headers:{...((opt || {}).headers || {}), Authorization:`Bearer ${GD.token}`}});
  if (r.status === 401 && !reintento){ GD.token = ""; throw new Error("vencido"); }
  if (!r.ok){ let m = "", x = ""; try { const j = (await r.json()).error; m = j.message; x = ((j.errors || [])[0] || {}).reason || ""; } catch (e) { logSilencioso(e); } throw Object.assign(new Error(m || `Drive respondió ${r.status}`), {motivo:`${r.status} ${x}`}); }
  return r;
}
async function gdJson(url, opt){ return (await gdFetch(url, opt)).json(); }
async function gdCrearCarpeta(nombre, padre){
  return gdJson(`${GD_API}/files?fields=id,name,webViewLink`, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name:nombre, mimeType:"application/vnd.google-apps.folder", ...(padre ? {parents:[padre]} : {})})});
}
async function gdSubir(nombre, mime, datos, carpeta, id, props){
  if (id){
    try { return await gdJson(`${GD_UP}/files/${id}?uploadType=media&fields=id,name,webViewLink,modifiedTime`, {method:"PATCH", headers:{"Content-Type":mime}, body:datos}); }
    catch (e) { if (!/404|not found|File not found/i.test(e.message)) throw e; }
  }
  const b = "lapacho" + Math.random().toString(36).slice(2), meta = JSON.stringify({name:nombre, mimeType:mime, parents:[carpeta], ...(props ? {appProperties:props} : {})});
  const cuerpo = new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: ${mime}\r\n\r\n`, datos, `\r\n--${b}--`]);
  return gdJson(`${GD_UP}/files?uploadType=multipart&fields=id,name,webViewLink,modifiedTime`, {method:"POST", headers:{"Content-Type":`multipart/related; boundary=${b}`}, body:cuerpo});
}
function gdRespaldo(){
  try { save(); } catch (e) { logSilencioso(e); }
  const datos = {};
  CLAVES_RESPALDO.forEach(k => { try { const v = localStorage.getItem(k); if (v != null) datos[k] = v; } catch (e) { logSilencioso(e); } });
  return {app:"planificador-clases", tipo:"respaldo", version:1, fecha:new Date().toISOString(), origen:"drive", datos, fotos:[], esquema:esqAca()};
}
function gdNombreCurso(c){ return `Lapacho · ${nombreCurso(c)}${c.ciclo ? ` · ${c.ciclo}` : ""}.xlsx`.replace(/[\\/:*?"<>|]/g, "-"); }
/* Busca en Drive lo que Lapacho subió desde cualquier dispositivo (el permiso alcanza solo a los archivos de la aplicación) */
async function gdBuscar(q){
  const r = await gdJson(`${GD_API}/files?q=${encodeURIComponent(`${q} and trashed = false`)}&orderBy=${encodeURIComponent("modifiedTime desc")}&pageSize=100&fields=${encodeURIComponent("files(id,name,webViewLink,modifiedTime,size,appProperties)")}`);
  return Array.isArray(r.files) ? r.files : [];
}
async function gdAsegurarCarpeta(){
  const st = gdEstado();
  if (st.carpeta){
    try { const f = await gdJson(`${GD_API}/files/${st.carpeta}?fields=id,name,trashed,webViewLink`); if (!f.trashed){ if (f.name !== st.carpetaNom || !st.carpetaUrl) gdGuardarEstado({carpetaNom:f.name, carpetaUrl:f.webViewLink}); return st.carpeta; } }
    catch (e) { if (!/404|not found/i.test(e.message)) throw e; }
  }
  const f = (await gdBuscar("name = 'Lapacho - mis cursos' and mimeType = 'application/vnd.google-apps.folder'"))[0] || await gdCrearCarpeta("Lapacho - mis cursos");
  gdGuardarEstado({carpeta:f.id, carpetaNom:f.name, carpetaUrl:f.webViewLink, archivos:{}});
  return f.id;
}
/* Combina un curso de Drive con el de este dispositivo sin borrar nada */
function gdMezclarCurso(a, b){
  const arr = k => { a[k] = fusionarArr(a[k] || [], b[k] || []); };
  ["alumnos", "evals", "temas", "cond", "agenda", "interv", "planes", "horario"].forEach(k => { if (Array.isArray(b[k])) { if (k === "planes") a.planes = [...new Set([...(a.planes || []), ...b.planes])]; else if (k === "horario"){ const ant = b.horAntes || []; if (!horTiene(a) || (!(a.horAntes || []).length && [b.horario, (ant[ant.length - 1] || {}).horario].some(x => x && horClave(x) === horClave(a.horario)))){ a.horario = b.horario; if ((b.horAntes || []).length) a.horAntes = b.horAntes; } } else arr(k); } });
  a.asis = a.asis || {}; Object.entries(b.asis || {}).forEach(([f, m]) => { a.asis[f] = {...m, ...(a.asis[f] || {})}; });
  a.notas = a.notas || {}; Object.entries(b.notas || {}).forEach(([aid, m]) => { const x = a.notas[aid] = a.notas[aid] || {}; Object.entries(m || {}).forEach(([e, v]) => { if (x[e] === "" || x[e] == null) x[e] = v; }); });
  a.fichas = {...(b.fichas || {}), ...(a.fichas || {})};
  /* las clases marcadas van por fecha: si en los dos lados hay algo del mismo día, queda lo de acá */
  const pf = new Set([...(a.perdidas || []).map(x => x && x.f), ...(a.clasesOk || [])]), nuevas = (b.perdidas || []).filter(x => x && x.f && !pf.has(x.f)); nuevas.forEach(x => pf.add(x.f));
  const ok = (b.clasesOk || []).filter(f => typeof f === "string" && !pf.has(f));
  if (nuevas.length) a.perdidas = [...(a.perdidas || []), ...nuevas].sort((x, y) => x.f.localeCompare(y.f));
  if ((b.salta || []).length) a.salta = [...new Set([...(a.salta || []), ...b.salta.filter(f => typeof f === "string")])].sort();
  if (ok.length) a.clasesOk = [...(a.clasesOk || []), ...ok].sort();
  /* el resto del curso (trabajos, informes, rúbricas, mapa del aula…): se suma lo que acá no está */
  const obj = x => x && typeof x === "object" && !Array.isArray(x);
  const sumar = (x, y) => Object.entries(y).forEach(([k, v]) => {
    if (x[k] == null || x[k] === "") x[k] = v;
    else if (obj(x[k]) && obj(v)) sumar(x[k], v);
    else if (Array.isArray(x[k]) && Array.isArray(v) && v.length && v.every(z => obj(z) && z.id)) x[k] = fusionarArr(x[k], v);
  });
  Object.entries(b).forEach(([k, v]) => { if (!["alumnos", "evals", "temas", "cond", "agenda", "interv", "planes", "horario", "horAntes", "asis", "notas", "fichas", "perdidas", "clasesOk"].includes(k)) sumar(a, {[k]:v}); });
  return a;
}
/* Qué dispositivo subió cada archivo: el código no cambia al desconectar, así al volver a conectar se usan los mismos archivos */
function gdEq(){ const st = gdEstado(); if (st.eq) return st.eq; const eq = [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, "0")).join(""); gdGuardarEstado({eq}); return eq; }
function gdEqNom(){
  const u = navigator.userAgent; if (/iPhone|iPad/.test(u)) return /iPad/.test(u) ? "iPad" : "iPhone";
  const s = /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac OS/.test(u) ? "Mac" : /CrOS/.test(u) ? "Chromebook" : /Linux/.test(u) ? "Linux" : "";
  return `${cap(donde131().replace(/^est[ae] /, ""))}${s ? ` con ${s}` : ""}`;
}
/* Los errores de Google, dichos de una manera que ayude */
function gdMotivo(e){
  const m = String((e && e.message) || e), r = `${m} ${(e && e.motivo) || ""}`;
  if (/vencido/.test(r)) return "Se venció el permiso de Google. Tocá el botón otra vez para renovarlo.";
  if (/popup_failed/.test(r)) return "El navegador frenó la ventana de Google. Permití las ventanas emergentes para Lapacho y probá de nuevo.";
  if (/popup|cancel/i.test(r)) return "Se cerró la ventana de Google antes de dar el permiso. Probá de nuevo.";
  if (/sin permiso|access_denied/i.test(r)) return "No diste el permiso en Google, así que no se subió nada.";
  if (/quota/i.test(r) && /storage/i.test(r)) return "Tu Drive está lleno. Liberá espacio ahí y probá de nuevo.";
  if (/rate|userRateLimit/i.test(r)) return "Google pidió esperar un poco. Probá de nuevo en unos minutos.";
  if (navigator.onLine === false || /failed to fetch|networkerror|load failed|^script/i.test(r)) return "No hay conexión con Google. Tus datos siguen acá: probá cuando tengas internet.";
  if (/no es válida/.test(r)) return "Ese archivo de tu Drive no es una copia de Lapacho o está dañado.";
  registrarError("drive", e, "aviso");
  return "Google Drive no respondió bien. Tus datos siguen acá: probá de nuevo más tarde.";
}
/* Al volver a conectar: los archivos que este dispositivo ya había subido */
async function gdReusar(carpeta){
  const eq = gdEq(), arch = {...(gdEstado().archivos || {})};
  (await gdBuscar(`'${carpeta}' in parents and appProperties has { key='lpEq' and value='${eq}' }`)).forEach(f => {
    const p = f.appProperties || {}; if (p.lpEq !== eq || !p.lpQue) return;
    const k = p.lpQue === "copia" ? "respaldoC" : p.lpQue; if (!arch[k]) arch[k] = {id:f.id, url:f.webViewLink, mod:f.modifiedTime, p:1};
  });
  gdGuardarEstado({archivos:arch});
}
/* Lo que hay para guardar, sin los ajustes propios del dispositivo: sirve para saber si algo cambió */
async function gdHuella(datos){
  let pref = {}; try { const p = JSON.parse(datos[PREF_KEY] || "{}"); PREF_DATOS.forEach(k => { if (p[k] != null) pref[k] = p[k]; }); } catch (e) { logSilencioso(e); }
  return sha256Hex(JSON.stringify([Object.entries(datos).filter(([k]) => k !== PREF_KEY && k !== NOV_KEY).sort(([a], [b]) => a < b ? -1 : 1), pref]));
}
const gdHay = d => rspHay(d) || RSP_L.some(q => rspLeerL(d, q).length > 0);
/* Sube un archivo sin reemplazar en silencio uno que cambió en Drive: en ese caso va aparte y se avisa.
   datos es una función, así lo que no cambió no se vuelve a armar ni a subir. */
async function gdSubirSeguro(nombre, mime, datos, carpeta, ref, op){
  op = op || {};
  const props = {lpEq:gdEq(), lpNom:gdEqNom(), lpQue:op.que || ""}, armar = async () => typeof datos === "function" ? datos() : datos;
  let m = null;
  if (ref && ref.id){
    try { m = await gdJson(`${GD_API}/files/${ref.id}?fields=id,name,webViewLink,modifiedTime,trashed`); if (m.trashed) m = null; }
    catch (e) { if (!/404|not ?found/i.test(`${e.message} ${e.motivo || ""}`)) throw e; }
  }
  const nuevo = async n => { let x = n; if (op.nombres && op.nombres.has(x)) x = x.replace(/(\.[a-z0-9]+)$/i, ` (${gdEqNom()})$1`); const r = await gdSubir(x, mime, await armar(), carpeta, null, props); return {...r, nom:x}; };
  if (!m) return nuevo(nombre);
  const cambio = !!(ref.mod && m.modifiedTime && m.modifiedTime !== ref.mod), igual = !!op.h && ref.h === op.h;
  if (igual && (!cambio || op.que !== "copia")) return {...m, modifiedTime:ref.mod};
  if (cambio){
    const r = await gdSubir(nombre.replace(/(\.[a-z0-9]+)$/i, ` (desde este dispositivo, ${hoyIso()})$1`), mime, await armar(), carpeta, null, props);
    GD.conflictos = (GD.conflictos || []).concat(m.name || nombre);
    registrarError("drive.conflicto", `«${nombre}» cambió en Drive; se subió aparte`, "aviso");
    return r;
  }
  const r = await gdSubir(nombre, mime, await armar(), carpeta, ref.id, props);
  /* si el curso cambió de nombre, el archivo también; y los de antes reciben la marca del dispositivo */
  if (!ref.p || (ref.base && ref.base !== nombre)) return gdJson(`${GD_API}/files/${r.id}?fields=id,name,webViewLink,modifiedTime`, {method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({...(ref.base && ref.base !== nombre ? {name:nombre} : {}), appProperties:props})});
  return r;
}
/* La primera vez de cada sesión se prueba la contraseña con la copia que ya está: un error al escribirla dejaría una copia que nadie puede abrir */
async function gdRevisarClave(ref){
  if (!ref || !ref.id || GD.claveOk === GD.pass) return;
  let o;
  try { o = await gdJson(`${GD_API}/files/${ref.id}?alt=media`); }
  catch (e) { if (/vencido|failed to fetch|networkerror|load failed/i.test(e.message)) throw e; return; } /* no está o no se puede leer: no hay con qué comparar */
  if (o && o.cifrado){ try { await descifrarRespaldo(o, GD.pass); } catch (e) { if (/formato/.test(e.message)) return; throw new Error("clave"); } }
  GD.claveOk = GD.pass;
}
function gdPaso(t){ GD.paso = t; const x = $("gd-paso"); if (x) x.textContent = t; }
/* La copia completa va siempre con contraseña; las planillas, solo si se marcaron. La contraseña queda en memoria y no se guarda. */
async function gdSincronizar(manual){
  if (GD.ocupado) return;
  const st = gdEstado(); if (!st.activo) return;
  const que = st.que || {}, copia = que.respaldo !== false, plan = que.cursos === true;
  if (!gdConectado() && !manual){ GD.pendiente = true; renderTuDia(); return; }
  GD.error = ""; GD.aviso = ""; GD.clave = false;
  if (!copia && !plan){ if (manual){ GD.error = "No hay nada marcado para subir. Elegí qué querés tener en la carpeta."; renderGD(); } return; }
  if (!gdHay(datosLocales())){ if (manual){ GD.error = `Todavía no cargaste nada en ${donde131()}, así que no hay qué subir.`; renderGD(); } return; }
  const antes = GD.n || 0;
  GD.ocupado = true; GD.paso = "Conectando con Google…"; renderGD();
  try {
    if (!gdConectado()) await gdPedirToken(true);
    const carpeta = await gdAsegurarCarpeta(), arch = {...(gdEstado().archivos || {})};
    const nombres = new Set((await gdBuscar(`'${carpeta}' in parents`)).map(f => f.name));
    const anotar = (k, r, x) => { arch[k] = {id:r.id, url:r.webViewLink || (arch[k] || {}).url, mod:r.modifiedTime, p:1, ts:Date.now(), ...x}; if (r.nom) nombres.add(r.nom); gdGuardarEstado({archivos:{...arch}}); };
    const falta = copia && !GD.pass;
    if (copia && GD.pass){
      gdPaso("Preparando la copia…");
      const {datos, esquema} = gdRespaldo(), h = await gdHuella(datos), ref = arch.respaldoC;
      if (GD.claveNueva) GD.claveOk = GD.pass; else await gdRevisarClave(ref);
      gdPaso("Subiendo la copia completa…");
      const r = await gdSubirSeguro("lapacho-copia-cifrada.json", "application/json", async () => JSON.stringify({app:"planificador-clases", tipo:"respaldo", version:respVer(esquema), esquema, fecha:new Date().toISOString(), appVersion:LAPACHO_VERSION, origen:"drive", cifrado:true, ...(await cifrarRespaldo(JSON.stringify({datos, fotos:[], esquema}), GD.pass))}), carpeta, ref, {que:"copia", h:GD.claveNueva ? "" : h, nombres});
      GD.claveNueva = false; GD.claveOk = GD.pass;
      anotar("respaldoC", r, {n:"Copia completa", base:"lapacho-copia-cifrada.json", h}); gdGuardarEstado({ultC:Date.now()});
    }
    const L = plan ? cdatos().cursos : [];
    for (let i = 0; i < L.length; i++){
      const c = L[i], hoja = hojaCursoCompleto(c), nom = gdNombreCurso(c), h = await sha256Hex(JSON.stringify(hoja));
      gdPaso(`Subiendo la planilla ${i + 1} de ${L.length}: ${nombreCurso(c)}`);
      anotar("c:" + c.id, await gdSubirSeguro(nom, XLSX_MIME, () => new Blob([xlsxLibro(hoja)], {type:XLSX_MIME}), carpeta, arch["c:" + c.id], {que:"c:" + c.id, h, nombres}), {n:nombreCurso(c), base:nom, h});
    }
    const pend = falta || (GD.n || 0) !== antes; /* lo que se cargó mientras subía va en la próxima */
    gdGuardarEstado({pend, ...(falta ? {} : {ult:Date.now()})});
    GD.pendiente = pend; GD.cambio = false;
    if (falta) GD.aviso = plan ? "Se subieron las planillas. Falta la copia completa: escribí la contraseña." : "La copia completa no se subió: falta la contraseña.";
    gdAvisarConflictos();
    if (manual) toast(falta ? GD.aviso : "Listo: tus datos quedaron en Google Drive.", !falta && gdEstado().carpetaUrl ? {label:"Abrir la carpeta", fn:() => window.open(gdEstado().carpetaUrl, "_blank", "noopener")} : undefined);
    if (copia && GD.copias){ try { await gdCopias(); } catch (e) { logSilencioso(e); } }
  } catch (e) {
    GD.pendiente = true; gdGuardarEstado({pend:true});
    if (e.message === "clave") GD.clave = true; else GD.error = gdMotivo(e);
    if (manual && !$("gdrive").open) toast(GD.error || "La contraseña no es la de la copia que está en Drive.");
  } finally { GD.ocupado = false; GD.paso = ""; renderGD(); renderTuDia(); }
}
function gdAvisarConflictos(){
  const l = GD.conflictos || []; GD.conflictos = []; if (!l.length) return;
  GD.aviso = `${GD.aviso ? `${GD.aviso} ` : ""}En Drive, ${l.length === 1 ? `«${l[0]}» cambió` : `${l.length} archivos cambiaron`} desde otro lugar. No se reemplazó nada: lo de ${donde131()} quedó en un archivo aparte, con la fecha de hoy.`;
}
function gdProgramar(){
  const st = gdEstado(); if (!st.activo) return;
  GD.n = (GD.n || 0) + 1;
  GD.pendiente = true; if (!st.pend) gdGuardarEstado({pend:true}); /* si se cierra la app sin subir, el aviso sigue */
  clearTimeout(GD.timer);
  GD.timer = setTimeout(() => { if (gdConectado()) gdSincronizar(false); else renderTuDia(); }, 20000);
}
/* Las copias completas que hay en Drive, de todos los dispositivos, de la más nueva a la más vieja */
async function gdCopias(){
  const st = gdEstado(), mia = ((st.archivos || {}).respaldoC || {}).id;
  GD.copias = (await gdBuscar("name contains 'lapacho-copia'")).map(f => { const p = f.appProperties || {}; return {id:f.id, f:f.modifiedTime, tam:+f.size || 0, mia:f.id === mia || (!!p.lpEq && p.lpEq === st.eq), eq:p.lpNom || "", cif:/cifrada/.test(f.name || "")}; });
  return GD.copias;
}
async function gdTraer(id){
  if (GD.ocupado) return;
  if (!(await exigirPIN())) return;
  GD.ocupado = true; GD.error = ""; GD.paso = "Buscando la copia en tu Drive…"; renderGD();
  try {
    if (!gdConectado()) await gdPedirToken(true);
    const L = id && GD.copias ? GD.copias : await gdCopias(), x = id ? L.find(f => f.id === id) : L.find(f => !f.mia) || L[0];
    if (!x){ GD.error = "Todavía no hay ninguna copia en tu Drive. Subila primero desde el dispositivo donde cargás los datos."; return; }
    gdPaso("Bajando la copia…");
    let o = await gdJson(`${GD_API}/files/${x.id}?alt=media`);
    if (!o || o.tipo !== "respaldo" || !(o.cifrado || o.datos || o.contenido)) throw new Error("la copia de Drive no es válida");
    /* con la contraseña de la sesión se abre sola; si no coincide, la pide la pantalla de la copia */
    if (o.cifrado && GD.pass){
      try {
        const c = JSON.parse(await descifrarRespaldo(o, GD.pass)), esquema = esqDe(c), contenido = {datos:{...(c.datos || {})}, fotos:[], esquema};
        o = {app:"planificador-clases", tipo:"respaldo", version:respVer(esquema), esquema, origen:"drive", fecha:o.fecha, appVersion:o.appVersion, cifrado:false, integridad:{alg:"SHA-256", valor:await sha256Hex(JSON.stringify(contenido))}, contenido};
      } catch (e) { logSilencioso(e); }
    }
    cerrarDialogo("gdrive"); abrirRespaldo(); /* ahí se ve qué trae la copia antes de sumarla */
    await restaurarRespaldo(new File([JSON.stringify(o)], "drive.json", {type:"application/json"}));
    const p = $("resp-paso"); if (p) p.scrollIntoView({block:"nearest"});
  } catch (e) { GD.error = gdMotivo(e); if (!$("gdrive").open) toast(GD.error); }
  finally { GD.ocupado = false; GD.paso = ""; renderGD(); }
}
async function gdConectar(){
  if (GD.ocupado) return;
  GD.ocupado = true; GD.error = ""; GD.aviso = ""; GD.paso = "Esperando el permiso en la ventana de Google…"; renderGD();
  try {
    await gdPedirToken(false);
    gdGuardarEstado({activo:true, cuenta:true, pend:gdHay(datosLocales())});
    const c = await gdAsegurarCarpeta(); await gdReusar(c); await gdCopias();
  } catch (e) { GD.error = gdMotivo(e); }
  finally { GD.ocupado = false; GD.paso = ""; renderGD(); renderTuDia(); }
  const f = $("gd-pass") || $("gd-titulo"); if (f && gdEstado().activo) f.focus();
}
async function gdElegirCarpeta(){
  const c = gdCfg(); if (!c.apiKey) return;
  if (!gdConectado()) await gdPedirToken(true);
  if (!(window.google && window.google.picker)){ await cargarScript("https://apis.google.com/js/api.js"); await new Promise(r => window.gapi.load("picker", r)); }
  const vista = new window.google.picker.DocsView(window.google.picker.ViewId.FOLDERS).setSelectFolderEnabled(true).setIncludeFolders(true).setMimeTypes("application/vnd.google-apps.folder");
  const p = new window.google.picker.PickerBuilder().addView(vista).setOAuthToken(GD.token).setDeveloperKey(c.apiKey).setLocale("es").setTitle("Elegí la carpeta")
    .setCallback(d => { if (d.action !== window.google.picker.Action.PICKED) return; const f = d.docs[0]; gdGuardarEstado({carpeta:f.id, carpetaNom:f.name, carpetaUrl:f.url, archivos:{}, pend:true}); GD.pendiente = true; renderGD(); toast(`Desde ahora se sube a «${f.name}».`); });
  if (c.appId) p.setAppId(c.appId);
  p.build().setVisible(true);
}
function avisosGD(){
  const st = gdEstado(); if (!st.activo) return [];
  if (st.pend) GD.pendiente = true;
  if (GD.clave) return [{f:"0", t:"La contraseña no es la de la copia que está en Google Drive. Tocá para revisarla.", act:"gdrive"}];
  if (GD.error) return [{f:"0", t:GD.error, act:"gdrive"}];
  if (GD.pendiente && !GD.ocupado && (!gdConectado() || (!GD.pass && (st.que || {}).respaldo !== false))) return [{f:"0", t:"Hay cambios sin subir a Google Drive. Tocá para subirlos.", act:"gdrive"}];
  return [];
}
/* ---- pantalla ---- */
const gdCuando = ms => { const n = rspDias(ms); return `${n <= 0 ? "hoy" : n === 1 ? "ayer" : `el ${dm(new Date(ms))}`} a las ${horaLocal(ms)}`; };
/* La carpeta como queda en Drive: se elige qué va adentro en el mismo lugar donde se ve qué hay */
function gdHtmlCarpeta(st){
  const que = st.que || {}, copia = que.respaldo !== false, plan = que.cursos === true, A = st.archivos || {}, C = A.respaldoC, cursos = cdatos().cursos, ya = new Set(cursos.map(c => "c:" + c.id));
  const hechos = Object.keys(A).filter(k => k.startsWith("c:")), viejos = hechos.filter(k => !ya.has(k)), dis = GD.ocupado ? " disabled" : "", subida = a => a.ts ? `subida ${gdCuando(a.ts)}` : "ya está en Drive";
  const hoja = (a, n) => a && a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n);
  return `<div class="gdm-carp"><p class="gdm-lomo">${st.activo && st.carpetaUrl ? `<a href="${esc(st.carpetaUrl)}" target="_blank" rel="noopener">${esc(st.carpetaNom || "Lapacho - mis cursos")}</a>` : "Lapacho - mis cursos"}</p>
    <ul class="gdm-hojas" aria-label="Qué va en la carpeta">
      <li><label class="gdm-ck"><input type="checkbox" data-gdque="respaldo" aria-describedby="gd-d1"${copia ? " checked" : ""}${dis}> Copia completa, con contraseña</label><div class="gdm-det"><small id="gd-d1">Todo lo que cargaste, menos las fotos y los documentos. Sin tu contraseña no la abre nadie, tampoco Google.${C ? ` ${cap(subida(C))}.` : ""}</small>
        ${GD.pass && copia && st.activo ? `<small>La contraseña queda cargada hasta que cierres Lapacho.</small><button type="button" class="linkbtn" data-gd="otraclave"${dis}>Escribir otra contraseña</button>` : ""}</div></li>
      <li><label class="gdm-ck"><input type="checkbox" data-gdque="cursos" aria-describedby="gd-d2"${plan ? " checked" : ""}${dis}> Una planilla de cada curso</label><div class="gdm-det"><small id="gd-d2">Notas, asistencia, conducta y libro de temas, para abrir en Drive. Va sin contraseña: quien pueda entrar a la carpeta ve los nombres y las notas.</small>
        ${plan && st.activo && cursos.length ? `<ul class="gdm-cur">${cursos.map(c => { const a = A["c:" + c.id]; return `<li><span>${hoja(a, nombreCurso(c))}</span><small>${a ? subida(a) : "todavía no se subió"}</small></li>`; }).join("")}</ul>` : ""}
        ${!plan && hechos.length ? `<small>${hechos.length === 1 ? "La planilla que subiste antes sigue en tu Drive. Si no la querés ahí, borrala" : `Las ${hechos.length} planillas que subiste antes siguen en tu Drive. Si no las querés ahí, borralas`} desde la carpeta.</small>` : plan && viejos.length ? `<small>${viejos.length === 1 ? "También queda una planilla" : `También quedan ${viejos.length} planillas`} de cursos que ya no tenés acá. Podés borrar${viejos.length === 1 ? "la" : "las"} desde la carpeta.</small>` : ""}</div></li>
    </ul></div>`;
}
function gdHtmlCopias(vacio){
  const L = GD.copias, dis = GD.ocupado ? " disabled" : "";
  return `<section class="gdm"><h3>Copias que hay en tu Drive</h3>${!L ? `<p class="hint">Sirven para pasar tus datos a otro dispositivo. Primero ves qué trae la copia, y nada se cambia hasta que lo confirmes.</p><button type="button" class="btn" data-gd="copias"${dis}>Ver las copias que hay en mi Drive</button>`
    : !L.length ? `<p class="hint">Todavía no hay copias en tu Drive. Subí una desde el dispositivo donde cargás los datos y después entrá acá con la misma cuenta de Google.</p><button type="button" class="btn" data-gd="copias"${dis}>Buscar de nuevo</button>`
    : `<p class="hint">Sirven para pasar tus datos a otro dispositivo. Primero ves qué trae la copia, y nada se cambia hasta que lo confirmes.</p><ul class="gdm-cop">${L.map((x, i) => { const n = x.mia ? cap(donde131()) : x.eq || "Otro dispositivo"; return `<li><div><b>${esc(n)}</b><small>${esc(cap(rspFecha(x.f)))}, ${esc(horaLocal(x.f))}${x.tam ? `. Pesa ${tamLegible(x.tam)}` : ""}.${x.cif ? "" : " Es de una versión anterior y no tiene contraseña: cuando no la necesites, borrala desde Drive."}</small></div><button type="button" class="btn${vacio && !i ? " btn-primary" : ""}" data-gd="traer" data-gdid="${esc(x.id)}" aria-label="Ver qué trae la copia de ${esc(n)}, ${esc(rspFecha(x.f))}"${dis}>Ver qué trae</button></li>`; }).join("")}</ul>`}</section>`;
}
function gdHtmlClave(st){
  const ya = !!(st.archivos || {}).respaldoC, t = GD.verClave ? "text" : "password";
  return `<div class="gdm-cla"><p>${ya ? "Escribí la contraseña de tu copia. Lapacho no la guarda, por eso la pide cada vez que lo volvés a abrir." : "Elegí una contraseña de 8 caracteres o más y anotala: si la perdés, nadie puede abrir la copia."}</p>
    <div class="cfg-grid"><div class="f"><label for="gd-pass">Contraseña de la copia</label><input type="${t}" id="gd-pass" autocomplete="${ya ? "current-password" : "new-password"}" aria-describedby="gd-err"></div>${ya ? "" : `<div class="f"><label for="gd-pass2">Repetila</label><input type="${t}" id="gd-pass2" autocomplete="new-password" aria-describedby="gd-err"></div>`}</div>
    <label class="cond-check"><input type="checkbox" id="gd-ver"${GD.verClave ? " checked" : ""}> Ver la contraseña</label></div>`;
}
function gdHtmlActivo(st){
  const que = st.que || {}, copia = que.respaldo !== false, plan = que.cursos === true, vacio = !gdHay(datosLocales()), ultC = ultDrive131(), pend = GD.pendiente || !!st.pend || GD.cambio, ult = copia ? ultC : st.ult || 0, X = copia ? rspCarga(ult).l : [];
  const pide = copia && !GD.pass && !vacio, dis = GD.ocupado ? " disabled" : "";
  let t, p = "";
  if (GD.ocupado){ t = "Un momento…"; p = `<p id="gd-paso">${esc(GD.paso)}</p>`; }
  else if (vacio){ t = `${cap(donde131())} todavía no tiene datos`; p = `<p>${GD.copias && GD.copias.length ? "Hay copias tuyas en Drive. Elegí una para traer todo." : "Cuando cargues un curso o una planificación, vas a poder subirlos."}</p>`; }
  else if (!copia && !plan){ t = "No hay nada marcado para subir"; }
  else if (!ult){ t = copia ? "Tu copia todavía no está en Drive" : "Tus planillas todavía no están en Drive"; }
  else if (pend){ t = "Hay cambios que no están en tu Drive"; p = `<p>Lo último se subió ${gdCuando(ult)}.${X.length ? " Después cargaste:" : ""}</p>${X.length ? `<ul class="rsp-falta">${X.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`; }
  else { t = "Tu Drive está al día"; p = `<p>Se subió ${gdCuando(ult)}. Mientras Lapacho está abierto, los cambios se suben solos.</p>`; }
  const boton = vacio ? "" : `<div class="rsp-bot"><button type="button" class="btn${ult && !pend && !GD.error ? "" : " btn-primary"}" data-gd="sync"${dis}>${GD.error ? "Probar de nuevo" : "Subir ahora"}</button></div>`;
  const c = gdCfg();
  return `<section class="gdm"><p class="rsp-gran" id="gd-titulo" tabindex="-1">${t}</p>${p}
      ${GD.error ? `<p class="gdm-err" role="alert">${esc(GD.error)}</p>` : ""}${GD.aviso ? `<p class="gdm-aviso" role="status">${esc(GD.aviso)}</p>` : ""}
      ${GD.clave ? `<div class="gdm-aviso" role="alert"><p><b>Esa contraseña no abre la copia que ya está en tu Drive.</b> No se subió nada. Si te equivocaste, escribila de nuevo. Si querés cambiarla, desde ahora la copia se va a abrir solamente con la nueva.</p><div class="rsp-bot"><button type="button" class="btn btn-primary" data-gd="otraclave">Escribirla de nuevo</button><button type="button" class="btn" data-gd="clavenueva">Usar la nueva</button></div></div>` : ""}
      ${pide ? gdHtmlClave(st) : ""}<p class="gdm-err" id="gd-err" role="alert"></p>${GD.clave ? "" : boton}</section>
    ${vacio ? gdHtmlCopias(true) : ""}
    <section class="gdm"><h3>Tu carpeta en Drive</h3>${gdHtmlCarpeta(st)}</section>
    ${vacio ? "" : gdHtmlCopias(false)}
    <section class="gdm"><details class="gdm-op" id="gd-mas"><summary>Cambiar la carpeta o dejar de usar Drive</summary><div>
      <p>Podés mover la carpeta adentro de otra desde Drive: Lapacho la sigue encontrando. Si la otra es compartida, por ejemplo la de la cátedra, sus integrantes van a ver las planillas de tus cursos.</p>
      ${c.apiKey ? `<button type="button" class="btn" data-gd="carpeta"${dis}>Elegir otra carpeta</button>` : ""}
      <p>Si dejás de usar Drive, Lapacho no sube nada más y los archivos que ya están ahí quedan.</p><button type="button" class="linkbtn" data-gd="desconectar"${dis}>Dejar de usar Google Drive</button></div></details></section>`;
}
function gdHtmlInicio(st){
  return `<section class="gdm"><p class="rsp-gran" id="gd-titulo" tabindex="-1">Una copia de tus datos, en tu propio Drive</p><p>Si se rompe ${donde131()} o cambiás de celular, entrás con tu cuenta de Google y traés todo.</p>${gdHtmlCarpeta(st)}
      <ul class="gdm-datos"><li>Lapacho ve solamente los archivos que él mismo crea, no el resto de tu Drive.</li><li>Entrás en una ventana de Google: Lapacho nunca ve la contraseña de tu cuenta.</li><li>Si tu escuela te dio una cuenta institucional, usá esa.</li></ul>
      <label class="cond-check"><input type="checkbox" id="gd-ok" aria-describedby="gd-err"> Entiendo que mis datos y los de mis estudiantes se van a guardar en Google Drive.</label>
      <p class="gdm-err" id="gd-err" role="alert">${esc(GD.error)}</p>${GD.ocupado ? `<p id="gd-paso">${esc(GD.paso)}</p>` : ""}
      <div class="rsp-bot"><button type="button" class="btn btn-primary" data-gd="conectar"${GD.ocupado ? " disabled" : ""}>Conectar con Google</button></div></section>`;
}
function gdHtmlNo(d){
  const c = gdCfg(), mal = d.motivo === "id";
  if (d.motivo === "lugar") return `<section class="gdm"><p class="rsp-gran" id="gd-titulo" tabindex="-1">Acá no se puede conectar con Google</p><p>Funciona en la aplicación publicada en internet, no en esta versión. Podés guardar una copia de seguridad y subir ese archivo a tu Drive.</p><div class="rsp-bot"><button type="button" class="btn btn-primary" data-gd="respaldo">Copia de seguridad</button></div></section>`;
  return `<section class="gdm"><p class="rsp-gran" id="gd-titulo" tabindex="-1">${mal ? "El ID de Google no es válido" : "Falta habilitar Google Drive"}</p><p>${mal ? "Tiene que ser un número largo, un guion y un texto, y terminar en «.apps.googleusercontent.com»." : "Lo habilita una sola vez quien publica Lapacho. Los pasos están en el archivo LEEME.txt."} Mientras tanto, podés guardar una copia de seguridad y subir ese archivo a tu Drive.</p>
      <div class="rsp-bot"><button type="button" class="btn" data-gd="respaldo">Copia de seguridad</button></div>
      <details class="gdm-op"${mal ? " open" : ""}><summary>Cargar el ID de Google en este dispositivo</summary><div><p>Sirve para probarlo antes de publicarlo. En Google, el origen autorizado de JavaScript es <b>${esc(location.origin)}</b></p>
        <div class="cfg-grid"><div class="f full"><label for="gd-cid">ID de cliente de OAuth</label><input id="gd-cid" value="${esc(c.clientId)}" placeholder="…apps.googleusercontent.com"${mal ? ` aria-invalid="true"` : ""} aria-describedby="gd-err"></div><div class="f"><label for="gd-key">Clave de API (opcional, para elegir la carpeta)</label><input id="gd-key" value="${esc(c.apiKey)}"></div><div class="f"><label for="gd-app">Número de proyecto (opcional)</label><input id="gd-app" value="${esc(c.appId)}" inputmode="numeric"></div></div>
        <p class="gdm-err" id="gd-err" role="alert"></p><div class="rsp-bot"><button type="button" class="btn" data-gd="guardarcfg">Guardar</button></div></div></details></section>`;
}
/* Una subida puede terminar mientras se escribe: lo escrito, lo abierto y el foco quedan como estaban */
function renderGD(){
  const P = $("gd-panel"); if (!P || !$("gdrive").open) return;
  const d = gdDisponible(), st = gdEstado(), V = {}, ab = [...P.querySelectorAll("details[id][open]")].map(x => x.id), a = document.activeElement, dentro = P.contains(a), sel = dentro ? (a.id ? `#${a.id}` : a.dataset.gdid ? `[data-gdid="${CSS.escape(a.dataset.gdid)}"]` : a.dataset.gd ? `[data-gd="${a.dataset.gd}"]` : a.dataset.gdque ? `[data-gdque="${a.dataset.gdque}"]` : "") : "";
  P.querySelectorAll("input[id]").forEach(x => { V[x.id] = x.type === "checkbox" ? x.checked : x.value; });
  P.innerHTML = !d.ok ? gdHtmlNo(d) : st.activo ? gdHtmlActivo(st) : gdHtmlInicio(st);
  Object.entries(V).forEach(([id, v]) => { const x = $(id); if (!x || id === "gd-cid" || id === "gd-key" || id === "gd-app") return; if (x.type === "checkbox") x.checked = v; else x.value = v; });
  ab.forEach(id => { const x = $(id); if (x) x.open = true; });
  if (dentro){ const x = sel && P.querySelector(sel); (x && !x.disabled ? x : $("gd-titulo")).focus({preventScroll:true}); }
}
async function abrirGD(){
  if (!(await exigirPIN())) return; /* desde acá salen los datos del dispositivo */
  GD.error = GD.ocupado ? GD.error : ""; if (!gdConectado()) GD.copias = null;
  abrirDialogo("gdrive"); renderGD();
  if (!gdDisponible().ok || !gdEstado().activo) return;
  /* la ventana de Google tiene que salir en el momento del toque: el programa que la abre se baja antes */
  if (!gdConectado()) gdCargarGIS().catch(logSilencioso);
  else if (!GD.copias && !GD.ocupado) gdCopias().then(renderGD).catch(logSilencioso);
  const C = (gdEstado().archivos || {}).respaldoC;
  if (C && C.h) gdHuella(datosLocales()).then(h => { if (!!GD.cambio !== (h !== C.h)){ GD.cambio = h !== C.h; renderGD(); } }).catch(logSilencioso);
}
/* Toma la contraseña escrita. Devuelve false si hay algo para corregir. */
function gdTomarClave(){
  const a = $("gd-pass"), b = $("gd-pass2"), st = gdEstado(); if (!a) return true;
  const mal = (t, x) => { $("gd-err").textContent = t; x.setAttribute("aria-invalid", "true"); x.focus(); return false; };
  [a, b].forEach(x => x && x.removeAttribute("aria-invalid")); $("gd-err").textContent = "";
  if (!a.value) return (st.que || {}).cursos === true && !(b && b.value) ? true : mal("Escribí la contraseña de la copia.", a);
  if (a.value.length < 8) return mal("Usá al menos 8 caracteres.", a);
  if (b && a.value !== b.value) return mal("Las dos contraseñas no coinciden.", b);
  GD.pass = a.value; a.value = ""; if (b) b.value = "";
  return true;
}
async function gdAccion(v, b){
  if (v !== "respaldo" && !(await exigirPIN())) return;
  if (v === "respaldo"){ cerrarDialogo("gdrive"); abrirRespaldo(); }
  else if (v === "guardarcfg") gdGuardarCfg();
  else if (v === "conectar"){ if (!$("gd-ok").checked){ $("gd-err").textContent = "Marcá la casilla para seguir."; $("gd-ok").focus(); return; } await gdConectar(); }
  else if (v === "sync"){ if (gdTomarClave()) await gdSincronizar(true); }
  else if (v === "clavenueva"){ GD.claveNueva = true; await gdSincronizar(true); }
  else if (v === "otraclave"){ GD.pass = ""; GD.claveOk = ""; GD.clave = false; renderGD(); const x = $("gd-pass"); if (x) x.focus(); }
  else if (v === "traer") await gdTraer(b.dataset.gdid);
  else if (v === "copias"){
    if (GD.ocupado) return;
    GD.ocupado = true; GD.error = ""; GD.paso = "Buscando copias en tu Drive…"; renderGD();
    try { if (!gdConectado()) await gdPedirToken(true); await gdCopias(); } catch (e) { GD.error = gdMotivo(e); }
    finally { GD.ocupado = false; GD.paso = ""; renderGD(); }
  }
  else if (v === "carpeta"){ try { await gdElegirCarpeta(); } catch (e) { GD.error = gdMotivo(e); renderGD(); } }
  else if (v === "desconectar"){
    if (!window.confirm("Lapacho deja de subir tus datos a Drive. Los archivos que ya están ahí no se borran. ¿Seguimos?")) return;
    try { if (GD.token && window.google && window.google.accounts) window.google.accounts.oauth2.revoke(GD.token, () => {}); } catch (e) { logSilencioso(e); }
    clearTimeout(GD.timer);
    const st = gdEstado(); Object.assign(GD, {token:"", vence:0, pendiente:false, error:"", aviso:"", pass:"", claveOk:"", clave:false, claveNueva:false, copias:null, cambio:false});
    prefSet("gd", {...(st.eq ? {eq:st.eq} : {}), ...(st.que ? {que:st.que} : {})}); renderGD(); renderTuDia();
  }
}
function bindGD(){
  $("btn-gdrive").addEventListener("click", abrirGD);
  const D = $("gdrive");
  D.addEventListener("click", e => { const b = e.target.closest("[data-gd]"); if (b && !b.disabled) gdAccion(b.dataset.gd, b); });
  D.addEventListener("keydown", e => { if (e.key === "Enter" && /^gd-pass2?$/.test(e.target.id)){ e.preventDefault(); gdAccion("sync"); } });
  D.addEventListener("change", e => {
    const c = e.target;
    if (c.dataset.gdque){ gdGuardarEstado({que:{...(gdEstado().que || {}), [c.dataset.gdque]:c.checked}, ...(c.checked && gdEstado().activo ? {pend:true} : {})}); GD.error = ""; renderGD(); }
    else if (c.id === "gd-ver"){ GD.verClave = c.checked; ["gd-pass", "gd-pass2"].forEach(id => { if ($(id)) $(id).type = c.checked ? "text" : "password"; }); }
    else if (c.id === "gd-ok" && c.checked){ $("gd-err").textContent = ""; gdCargarGIS().catch(logSilencioso); }
  });
  D.addEventListener("close", () => { GD.verClave = false; });
}

