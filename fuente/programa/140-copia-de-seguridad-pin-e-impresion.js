/* ============================================================
   Copia de seguridad, versión sin conexión, PIN e impresión
   ============================================================ */
const FUENTE = (() => {
  try {
    const s = document.currentScript;
    return {js:s ? s.textContent : "", src:s && s.src ? s.src : "", app:document.getElementById("app") ? document.getElementById("app").outerHTML.replace(/<link rel="stylesheet"[^>]*>\n?/g, "") /* el diseño, que va detrás de la pantalla de espera */ : "", css:[...document.querySelectorAll("style:not(#lp-ini)")].map(x => x.textContent).join("\n")};
  } catch (e) { return {js:"", app:"", css:""}; }
})();
/* Lo que llega en un archivo de otra persona o en una copia pasa por acá antes de guardarse. Los textos no se tocan (se
   escapan al mostrarlos); se corrigen los identificadores con signos de HTML, en todos los lugares donde aparecen, y se
   descartan las imágenes que no son imágenes. Devuelve true si cambió algo. */
const ID_MALO = /["'<>&`]/, CLAVE_ID = /^(id|aid|eid|cid|pid|tid)$|Id$/, CLAVE_PROTO = ["__proto__", "constructor", "prototype"];
const imagenOk = s => typeof s === "string" && /^(data:image\/[a-z0-9.+-]+[;,]|https:\/\/|blob:)/i.test(s) && !/["<>]/.test(s);
/* Los datos con los que se arma una figura: lo que se dibuja como número tiene que ser un número. Pasa por acá todo lo que
   entra de un archivo (limpiarAjeno, cmpFiguras) y también lo ya guardado, al abrirlo para editar (igSpec) */
function figuraSana(spec){
  const S = spec && typeof spec === "object" && !Array.isArray(spec) ? spec : {}, num = v => v !== "" && v != null && typeof v !== "object" && isFinite(v) ? +v : null;
  if (S.nfilas != null) S.nfilas = Math.max(0, Math.min(30, Math.round(num(S.nfilas) || 0)));
  if (S.extra != null) S.extra = (Array.isArray(S.extra) ? S.extra : []).filter(r => r && typeof r === "object").map(r => {
    const o = {...r, x:num(r.x) || 0, y:num(r.y) || 0, t:String(r.t ?? "")}, ax = num(r.ax), ay = num(r.ay);
    if (ax != null && ay != null){ o.ax = ax; o.ay = ay; } else { delete o.ax; delete o.ay; }
    return o;
  });
  return S;
}
function limpiarAjeno(raiz){
  const malos = new Set(); let cambio = false;
  const ver = (o, p) => {
    if (!o || typeof o !== "object" || p > 60) return;
    if (Array.isArray(o)){ o.forEach(x => ver(x, p + 1)); return; }
    Object.keys(o).forEach(k => {
      if (CLAVE_PROTO.includes(k)){ delete o[k]; cambio = true; return; }
      const v = o[k];
      if (typeof v === "string"){
        if (CLAVE_ID.test(k) && ID_MALO.test(v)) malos.add(v);
        else if (k === "logo" && v && !imagenOk(v)){ o[k] = ""; cambio = true; }
      } else if (k === "images" && Array.isArray(v)){
        const b = v.filter(i => i && typeof i === "object" && imagenOk(i.src));
        b.forEach(i => {
          if (i.png != null && !imagenOk(i.png)){ delete i.png; cambio = true; }
          if (i.spec != null){ const antes = JSON.stringify(i.spec); i.spec = figuraSana(i.spec); if (JSON.stringify(i.spec) !== antes) cambio = true; }
        });
        if (b.length !== v.length){ o[k] = b; cambio = true; }
        ver(o[k], p + 1);
      } else ver(v, p + 1);
    });
  };
  ver(raiz, 0);
  if (!malos.size) return cambio;
  const sano = s => s.replace(/["'<>&`]/g, "_"), L = [...malos];
  const cambiar = (o, p) => {
    if (!o || typeof o !== "object" || p > 60) return;
    Object.keys(o).forEach(k => {
      const v = o[k];
      if (typeof v === "string"){ if (malos.has(v)) o[k] = sano(v); } else cambiar(v, p + 1);
      if (!Array.isArray(o) && ID_MALO.test(k)){ const n = L.reduce((t, m) => t.split(m).join(sano(m)), k); if (n !== k){ o[n] = o[k]; delete o[k]; } }
    });
  };
  cambiar(raiz, 0);
  return true;
}
const CLAVES_RESPALDO = ["planificador-hojas-v1", "planificador-clases-v2", "planificador-biblioteca-v1", "planificador-encabezado-v1", "planificador-preferencias-v1", "planificador-formato-v1", "planificador-banco-v1", "planificador-seguimiento-v1", "planificador-ppi-v1", "planificador-cursos-v1", "planificador-preguntas-v1", "planificador-salidas-v1", "planificador-actas-v1", "planificador-legajo-v1", "planificador-junta-v1", "planificador-novedades-visto",
  "planificador-entregas-v1", "planificador-egresados-v1", "planificador-estilo-v1", "lapacho-votos-v1", "lapacho-estados-v1", "lapacho-ia-niveles-v1", "lapacho-sinvoz-v1", "lapacho-cierre-v1"];
/* Partes que las copias viejas pueden no traer: si faltan en la copia, al reemplazar no se borran */
const RESP_SUMADAS = ["planificador-entregas-v1", "planificador-egresados-v1", "planificador-estilo-v1", "lapacho-votos-v1", "lapacho-estados-v1", "lapacho-ia-niveles-v1", "lapacho-sinvoz-v1", "lapacho-cierre-v1"];
function prefSet(k, v){ try { const p = leerPref(); p[k] = v; localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e) { logSilencioso(e); } }
function abrirRespaldo(){
  abrirDialogo("respaldo");
  prepararDialogoRespaldo(); rspEstado(); rspLleva(); rspFotos(); renderPrevias();
}
function fusionarArr(a, b, clave){ const ids = new Set(a.map(x => x[clave || "id"])); return [...a, ...b.filter(x => x && !ids.has(x[clave || "id"]))]; }
async function aplicarRespaldoDatos(o, reemplazar){
  {
    if (reemplazar) escribirDatos(o.datos, true);
    else {
      const leer = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
      const de = k => { try { return JSON.parse(o.datos[k] || "null"); } catch (e) { return null; } };
      const arrs = ["planificador-hojas-v1", "planificador-biblioteca-v1", "planificador-banco-v1", "planificador-ppi-v1", "planificador-preguntas-v1", "planificador-salidas-v1", "planificador-actas-v1"];
      arrs.forEach(k => { const b = de(k); if (Array.isArray(b)) localStorage.setItem(k, JSON.stringify(fusionarArr(leer(k) || [], b))); });
      const esObj = x => x && typeof x === "object" && !Array.isArray(x);
      /* Una planificación que está en los dos lados y es más nueva en la copia se suma aparte: no se pisa ninguna */
      const lbk = "planificador-biblioteca-v1", bib = de(lbk);
      if (Array.isArray(bib)){ const loc = leer(lbk) || [], hay = new Set(loc.map(x => JSON.stringify(x.data))); let mas = 0; bib.forEach(x => { const y = x && loc.find(z => z.id === x.id); if (y && +x.upd > +y.upd && !hay.has(JSON.stringify(x.data))){ loc.push({...x, id:nuevoPlanId()}); hay.add(JSON.stringify(x.data)); mas++; } }); if (mas) localStorage.setItem(lbk, JSON.stringify(loc)); }
      const eb = de("planificador-entregas-v1");
      if (esObj(eb)){ const l0 = leer("planificador-entregas-v1"), ea = esObj(l0) ? l0 : {}; ["items", "bit"].forEach(k => { ea[k] = fusionarArr(Array.isArray(ea[k]) ? ea[k] : [], Array.isArray(eb[k]) ? eb[k] : []); }); ea.sup = {...(eb.sup || {}), ...(ea.sup || {})}; ea.cfg = {...(eb.cfg || {}), ...Object.fromEntries(Object.entries(ea.cfg || {}).filter(([, v]) => v))}; localStorage.setItem("planificador-entregas-v1", JSON.stringify(ea)); }
      const vb = de("lapacho-votos-v1");
      if (Array.isArray(vb)){ const va = leer("lapacho-votos-v1") || [], ya = new Set(va.map(x => JSON.stringify(x))); localStorage.setItem("lapacho-votos-v1", JSON.stringify([...va, ...vb.filter(x => !ya.has(JSON.stringify(x)))].sort((p, q) => (p.ts || 0) - (q.ts || 0)))); }
      ["lapacho-estados-v1", "lapacho-ia-niveles-v1", "lapacho-sinvoz-v1"].forEach(k => { const b = de(k); if (esObj(b)) localStorage.setItem(k, JSON.stringify({...b, ...(leer(k) || {})})); });
      { const b = de(CI_KEY); if (esObj(b)) localStorage.setItem(CI_KEY, JSON.stringify(ciMezclar(leer(CI_KEY), b))); }
      const cb = de("planificador-cursos-v1");
      if (cb && Array.isArray(cb.cursos)){ const ca = leer("planificador-cursos-v1") || {cursos:[], sel:""}; if (o.mezclar) cb.cursos.forEach(x => { const y = x && (ca.cursos || []).find(z => z.id === x.id); if (y) gdMezclarCurso(y, x); }); ca.cursos = fusionarArr(ca.cursos || [], cb.cursos); if (!ca.sel && ca.cursos[0]) ca.sel = ca.cursos[0].id; localStorage.setItem("planificador-cursos-v1", JSON.stringify(ca)); }
      const lb = de("planificador-legajo-v1");
      if (lb){ const la = leer("planificador-legajo-v1") || {}; Object.keys(lb).forEach(s => { if (Array.isArray(lb[s])) la[s] = lb[s].every(x => x && typeof x === "object" && x.id) ? fusionarArr(la[s] || [], lb[s]) : [...new Set([...(la[s] || []), ...lb[s]].map(x => JSON.stringify(x)))].map(x => JSON.parse(x)); else if (la[s] == null || la[s] === "") la[s] = lb[s]; else if (esObj(la[s]) && esObj(lb[s])) la[s] = {...lb[s], ...la[s]}; }); localStorage.setItem("planificador-legajo-v1", JSON.stringify(la)); }
      const sg = de("planificador-seguimiento-v1");
      if (sg){ const sa = leer("planificador-seguimiento-v1") || {}; Object.keys(sg).forEach(k => { if (!sa[k]) sa[k] = sg[k]; }); localStorage.setItem("planificador-seguimiento-v1", JSON.stringify(sa)); }
      const jb = de("planificador-junta-v1");
      if (jb){ const ja = leer("planificador-junta-v1") || {}; ja.vac = fusionarArr(ja.vac || [], jb.vac || []); ["zonas", "favEsc", "recDias"].forEach(k => { ja[k] = [...new Set([...(ja[k] || []), ...(jb[k] || [])])]; }); ja.escZona = {...(jb.escZona || {}), ...(ja.escZona || {})}; ja.escCue = {...(jb.escCue || {}), ...(ja.escCue || {})}; ja.seg = {...(jb.seg || {}), ...(ja.seg || {})}; ja.origenes = fusionarArr(ja.origenes || [], jb.origenes || []); ["origen", "medio", "valorHora", "topeHoras"].forEach(k => { if (ja[k] == null || ja[k] === "") ja[k] = jb[k]; }); ja.costo = {...(jb.costo || {}), ...(ja.costo || {})}; ja.pubs = {...(jb.pubs || {}), ...(ja.pubs || {})}; ja.medidos = {...(jb.medidos || {}), ...(ja.medidos || {})}; ja.colect = {...(jb.colect || {}), ...(ja.colect || {})}; if (!ja.lim) ja.lim = jb.lim; ja.sigue = [...new Set([...(ja.sigue || []), ...(jb.sigue || [])])]; ja.histK = [...new Set([...(ja.histK || []), ...(jb.histK || [])])]; ja.hist = ja.hist || {}; Object.entries(jb.hist || {}).forEach(([m, o2]) => { ja.hist[m] = ja.hist[m] || {}; Object.entries(o2 || {}).forEach(([k2, n2]) => { ja.hist[m][k2] = Math.max(ja.hist[m][k2] || 0, n2); }); }); ja.ult = Math.max(ja.ult || 0, jb.ult || 0); localStorage.setItem("planificador-junta-v1", JSON.stringify(ja)); }
      ["planificador-encabezado-v1", "planificador-formato-v1", "planificador-egresados-v1", "planificador-estilo-v1"].forEach(k => { if (o.datos[k] && !localStorage.getItem(k)) localStorage.setItem(k, o.datos[k]); });
      /* en las preferencias también hay datos del docente (días sin clases, muestra, líneas…): entran si acá no están */
      const pb = de(PREF_KEY); if (esObj(pb)){ const pa = leerPref(), vacio = x => x == null || x === "" || (typeof x === "object" && !Object.keys(x).length); PREF_DATOS.forEach(k => { if (vacio(pa[k]) && !vacio(pb[k])) prefSet(k, pb[k]); });
        const ma = calLimpio(pa.calMio), mb = calLimpio(pb.calMio), mc = {...mb, ...ma}; Object.keys(mc).forEach(y => { mc[y] = {...mb[y], ...ma[y]}; }); if (Object.keys(mb).length) prefSet("calMio", mc); }
    }
    let mal = 0;
    for (const f of (o.fotos || [])) { try { await fotoPut(f); } catch (e) { mal++; logSilencioso(e); } }
    return mal;
  }
}
async function descargarSinConexion(){
  /* En la app instalada el programa viene en un archivo aparte (más rápido al abrir): se lee de ahí */
  if (!FUENTE.js && FUENTE.src){ try { const r = await fetch(FUENTE.src); if (r.ok) FUENTE.js = await r.text(); } catch (e) { logSilencioso(e); } }
  if (!FUENTE.js || !FUENTE.app){ toast("No se pudo armar la versión sin conexión en este navegador."); return; }
  const js = FUENTE.js.replace(/<\/script/gi, "<\\/script");
  /* Se incluye la librería de PDF para que la descarga en PDF también funcione sin internet */
  /* una copia sin conexión y la privada ya llevan las librerías como texto; en la app instalada están en lib/ */
  const textoLib = async (id, url) => { const el = document.getElementById(id), t = el ? el.textContent : ""; if (t.trim()) return t; const r = await fetch(urlLib131(id) || url); if (!r.ok) throw new Error(id); return r.text(); };
  let pdfLib = "";
  try { pdfLib = (await textoLib("jspdf-lib", JSPDF_URL)).replace(/<\/script/gi, "<\\/script"); } catch (e) { logSilencioso(e); }
  /* en la app instalada, los datos fijos, el diseño y los complementos van en archivos aparte: sin ellos la copia no abría */
  const leer = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.text(); };
  /* desde la versión 297 cada parte lleva una marca (data-parte): si la copia se arma desde otra copia, se toman de ahí */
  const dentro = k => [...document.querySelectorAll(`script[data-parte="${k}"]`)].map(x => x.textContent).filter(t => t.trim());
  const enLinea = (t, k) => `<script data-parte="${k}">` + t.replace(/<\/script/gi, "<\\/script") + "<\/script>\n";
  let css = FUENTE.css || "", datosJs = "", compl = "";
  try {
    for (const l of document.querySelectorAll('link[rel="stylesheet"][href^="estilo-"]')) css += "\n" + (await leer(l.href)).replace(/<\/style/gi, "<\\/style");
    for (const x of document.querySelectorAll('script[src^="datos-"]')) datosJs += enLinea(await leer(x.src), "datos");
    dentro("datos").forEach(t => { datosJs += enLinea(t, "datos"); });
  } catch (e) { logSilencioso(e); toast("No se pudo armar la versión sin conexión. Probá de nuevo con internet."); return; }
  try {
    const L = [...document.querySelectorAll('script[src^="complementos/"]')];
    if (L.length) compl = (await Promise.all([leer("lib/griego-dejavu-2.37b.js").catch(() => ""), ...L.map(x => leer(x.src))])).map(t => enLinea(t, "complemento")).join("");
    else compl = dentro("complemento").map(t => enLinea(t, "complemento")).join("");
  } catch (e) { logSilencioso(e); compl = ""; if (TXT.aparte){ toast("No se pudo armar la versión sin conexión. Probá de nuevo con internet."); return; } /* desde la 309 traen también las tablas */ }
  let html = `<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Lapacho, planificador docente</title>\n<style>body{margin:0}\n${css}</style>\n</head>\n<body>\n${FUENTE.app}\n<script>${LPCIF.fuente.replace(/<\/script/gi, "<\\/script")}<\/script>\n${datosJs}<script>${js}<\/script>\n${compl}${pdfLib ? `<script type="text/plain" id="jspdf-lib">${pdfLib}<\/script>\n` : ""}</body>\n</html>\n`;
  let pdfjs = "";
  try { const [a, b] = await Promise.all([textoLib("pdfjs-lib", PDFJS_URL), textoLib("pdfjs-worker", PDFJS_WORKER)]); pdfjs = `<script type="text/plain" id="pdfjs-lib">${a.replace(/<\/script/gi, "<\\/script")}<\/script>\n<script type="text/plain" id="pdfjs-worker">${b.replace(/<\/script/gi, "<\\/script")}<\/script>\n`; } catch (e) { logSilencioso(e); }
  if (pdfjs){ const k = html.lastIndexOf("</body>"); html = html.slice(0, k) + pdfjs + html.slice(k); }
  if (!pdfLib) toast("Ojo: no se pudo incluir la librería de PDF. Sin internet, usá Word o «Más › Imprimir».");
  await guardarArchivo("lapacho.html", new Blob([html], {type:"text/html"}), "Versión sin conexión descargada. Abrila con el navegador del celular o la computadora.");
}
/* PIN: evita que otra persona vea los datos de estudiantes en el dispositivo. No cifra los datos. */
let pinOk = LPCIF.activa /* ya puso la contraseña */, pinRes = null;
/* Versión 293: con PIN y sin haberlo ingresado, «Hoy» dice cuántos estudiantes son y no quiénes. pinTapa() lo pregunta al
   escribir un nombre; al ingresar el PIN o al bloquearse, pinHoy() vuelve a dibujar «Hoy» */
const pinTapa = () => LPCIF.cerrada || (!!leerPref().pin && !pinOk);
const pinCuantos = n => `${n} ${n === 1 ? "estudiante" : "estudiantes"}`;
function pinHoy(){ try { renderTuDia(); } catch (e) { registrarError("pinHoy", e, "aviso"); } }
async function hashPIN(p){
  try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("planificador:" + p)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
  catch (e) { let h = 5381; for (const ch of "planificador:" + p) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; return "d" + h.toString(16); }
}
function dialogoPIN(modo){
  return new Promise(res => {
    pinRes = res;
    $("pin").dataset.modo = modo;
    $("pin-t").textContent = modo === "crear" ? "Proteger con PIN" : modo === "quitar" ? "Quitar el PIN" : "Ingresá tu PIN";
    $("pin-msg").textContent = modo === "crear" ? "Elegí un PIN de 4 a 8 números. Se pide al abrir Mi curso, el modo aula, el PPI, las actas y tu legajo, y la app se bloquea sola después de un rato sin uso. El PIN tapa la pantalla, pero no cifra lo guardado: para eso está «Contraseña para tus datos», en Ajustes." : modo === "quitar" ? "Escribí el PIN actual para quitarlo." : "Para ver los datos de tus estudiantes.";
    $("pin-in").value = ""; $("pin-in2").value = ""; $("pin-in2").hidden = modo !== "crear"; $("pin-err").textContent = "";
    abrirDialogo("pin");
    setTimeout(() => $("pin-in").focus(), 50);
  });
}
async function confirmarPIN(){
  const modo = $("pin").dataset.modo, v = $("pin-in").value.trim();
  if (modo === "crear"){
    if (!/^\d{4,8}$/.test(v)){ $("pin-err").textContent = "Usá entre 4 y 8 números."; return; }
    if (v !== $("pin-in2").value.trim()){ $("pin-err").textContent = "Los dos PIN no coinciden."; return; }
    prefSet("pin", await pinCrearHash(v)); pinOk = true; pinActividad = Date.now(); cerrarDialogo("pin"); toast("PIN guardado."); renderAjustesPIN(); pinRes && pinRes(true); return;
  }
  const espera = pinEspera();
  if (espera > 0){ $("pin-err").textContent = `Demasiados intentos. Esperá ${espera} segundos.`; return; }
  if (!(await pinCoincide(v, leerPref().pin))){ $("pin-err").textContent = pinMensajeFallo(pinFallo()); $("pin-in").select(); return; }
  await pinExito(v);
  if (modo === "quitar"){ prefSet("pin", ""); toast("PIN quitado."); renderAjustesPIN(); }
  pinOk = true; pinHoy(); cerrarDialogo("pin"); pinRes && pinRes(true);
}
function exigirPIN(){
  /* en una práctica abierta sin contraseña no se puede leer si hay PIN: no se pasa a nada que lo pida */
  if (LPCIF.cerrada){ toast("Tus datos están protegidos. Para verlos, poné la contraseña."); return Promise.resolve(false); }
  if (!leerPref().pin || pinOk) return Promise.resolve(true); return dialogoPIN("pedir"); }
function renderAjustesPIN(){ const b = $("btn-pin"); if (b) b.querySelector("b").textContent = leerPref().pin ? "Quitar el PIN" : "Proteger con PIN"; try { renderAjustes37(); cifAjuste(); renderPanel(); } catch (e) { logSilencioso(e); } }
function imprimirDocV69(){ document.body.classList.add("imprimiendo"); document.body.classList.toggle("imp-gris", !!leerPref().impGris); setTimeout(() => { try { window.print(); } catch (e) { toast("Este navegador no permite imprimir desde acá. Probá con Word o PDF."); } setTimeout(() => document.body.classList.remove("imprimiendo"), 500); }, 50); }

/* ============================================================
   Código QR (generador incluido, funciona sin internet)
   ============================================================ */
function qrSVG(texto){
  QR_LIB.stringToBytes = QR_LIB.stringToBytesFuncs["UTF-8"];
  const q = QR_LIB(0, "M"); q.addData(texto, "Byte"); q.make();
  return {svg:q.createSvgTag({cellSize:6, margin:3, scalable:true}), url:q.createDataURL(8, 3)};
}
function textoQR(){
  const m = $("qr-tipo").value, v = state.modo === "secuencia" ? null : null;
  if (m === "link") return $("qr-link").value.trim();
  const tema = temaVisible();
  const lista = m === "ticket" ? consignasDe(val("ticket")) : consignasDe(val("ficha"));
  return lista.length ? `${tema ? tema + "\n" : ""}${lista.map((x, i) => `${i + 1}. ${x}`).join("\n")}` : "";
}
function pintarQR(){
  const box = $("qr-box"), t = textoQR();
  $("qr-link-f").hidden = $("qr-tipo").value !== "link";
  if (!t){ box.innerHTML = `<p class="hint">${$("qr-tipo").value === "link" ? "Pegá un enlace (por ejemplo, del archivo en Drive o de la tarea en Classroom)." : "La planificación abierta no tiene esas consignas."}</p>`; $("qr-acc").hidden = true; return; }
  if (new TextEncoder().encode(t).length > 1100){ box.innerHTML = `<p class="hint">El texto es muy largo para un código QR. Acortá las consignas o compartí un enlace.</p>`; $("qr-acc").hidden = true; return; }
  try { const r = qrSVG(t); box.innerHTML = r.svg; box.dataset.url = r.url; $("qr-acc").hidden = false; }
  catch (e) { box.innerHTML = `<p class="hint">No se pudo generar el código.</p>`; $("qr-acc").hidden = true; }
}

/* ============================================================
   Herramientas con listas propias: preguntas, salidas, actas y legajo
   ============================================================ */
function leerLista(k, def){ try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? def : v; } catch (e) { return def; } }
function guardarLista(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast("No queda espacio en este navegador."); return false; } }

/* ---------- Banco de preguntas y pruebas ---------- */
const PREG_KEY = "planificador-preguntas-v1";
const TIPOS_PREG = [["mc", "Opción múltiple"], ["vf", "Verdadero o falso"], ["des", "Desarrollo"], ["prob", "Problema"]];
const PRUEBA = {sel:[], titulo:"", versiones:"1", ed:""};
function renderPreg(){
  const l = leerLista(PREG_KEY, []), q = norm(val("pq-q")), ed = l.find(x => x.id === PRUEBA.ed);
  if (PRUEBA.tipo && !l.some(x => x.tipo === PRUEBA.tipo)) PRUEBA.tipo = "";
  const lista = pregVisibles(l, q);
  if (!ed) PRUEBA.ed = "";
  /* los campos se llenan una sola vez al empezar a editar: así buscar o tildar otra pregunta no borra lo escrito */
  if (ed && PRUEBA.cargada !== ed.id){
    $("pq-tipo").value = ed.tipo || "mc"; $("pq-e").value = ed.e || ""; $("pq-op").value = (ed.op || []).join("\n"); $("pq-pts").value = ed.pts || ""; $("pq-tema").value = ed.tema || ""; $("pq-r").value = ed.r || "";
    pregCampos(); /* arma primero las letras: antes la respuesta correcta se perdía */
    if (ed.tipo === "mc") $("pq-ok").value = String(ed.ok);
    if (ed.tipo === "vf") $("pq-vf").value = ed.ok === "F" ? "F" : "V";
  }
  PRUEBA.cargada = PRUEBA.ed;
  if (!$("pq-tipo").value) $("pq-tipo").value = "mc";
  pregCampos();
  $("pq-cancelar").hidden = !PRUEBA.ed;
  $("pq-q-f").hidden = !l.length; pregTipos(l, q);
  $("pq-traer").classList.toggle("btn-primary", !l.length);
  $("pq-marcas").hidden = l.length < 2; $("pq-marcar").disabled = !lista.some(x => !PRUEBA.sel.includes(x.id)); $("pq-desmarcar").disabled = !PRUEBA.sel.length;
  $("pq-guardar").textContent = PRUEBA.ed ? "Guardar cambios" : "Guardar la pregunta";
  const temas = new Set(l.map(x => norm(x.tema || ""))).size > 1, orden = preguntasElegidas().map(x => x.id);
  $("pq-list").innerHTML = lista.length ? lista.map(x => { const n = orden.indexOf(x.id) + 1; return `<div class="lib-item preg${n ? " on" : ""}"><label class="pq-sel"><span class="pq-m"><input type="checkbox" data-psel="${esc(x.id)}"${n ? " checked" : ""}><i class="pq-n" aria-hidden="true">${n || ""}</i></span><span class="pq-t"><span class="pq-en">${esc(pregCorta(x))}</span><small>${pregDatos(x, temas).map(t => `<span>${esc(t)}</span>`).join(" ")}</small></span></label>
      <span class="lib-act"><button type="button" class="linkbtn" data-ped="${esc(x.id)}" aria-label="Editar: ${esc(pregCorta(x).slice(0, 60))}">Editar</button><button type="button" class="linkbtn pq-del" data-pdel="${esc(x.id)}" aria-label="Borrar: ${esc(pregCorta(x).slice(0, 60))}">Borrar</button></span></div>`; }).join("")
    : `<p class="lib-empty">${l.length ? "No hay preguntas con esas palabras." : "Todavía no hay preguntas en tu banco. Traé las de la planificación abierta o escribí la primera."}</p>`;
  pregNumeros();
}
/* En la lista, el enunciado va sin la consigna que se repite en todos los problemas; en la prueba sale entero */
function pregCorta(x){ return String(x.e || "").replace(/^Resolvé \(datos, incógnita[^)]*\):\s*/i, ""); }
function pregDatos(x, temas){
  const d = [(TIPOS_PREG.find(t => t[0] === x.tipo) || ["", ""])[1]];
  if (temas && x.tema) d.push(x.tema);
  if (x.pts) d.push(ptsTxt(x));
  if (x.tipo === "mc" && (x.op || [])[+x.ok] != null) d.push(`Correcta: ${String.fromCharCode(97 + +x.ok)}) ${x.op[+x.ok]}`);
  else if (x.tipo === "vf") d.push(x.ok === "F" ? "Es falsa" : "Es verdadera");
  if (x.r) d.push(x.tipo === "prob" ? "Con resolución" : "Con explicación");
  return d.filter(Boolean);
}
/* Pestañas por tipo, con cuántas hay de cada uno; con un solo tipo en el banco no hacen falta */
function pregTipos(l, q){
  const box = $("pq-est"), hay = TIPOS_PREG.filter(([k]) => l.some(x => x.tipo === k)), tipo = PRUEBA.tipo || "";
  PRUEBA.tipo = ""; const base = pregVisibles(l, q); PRUEBA.tipo = tipo;
  box.hidden = hay.length < 2;
  box.innerHTML = box.hidden ? "" : [["", "Todas"], ...hay].map(([k, n]) => `<button type="button" data-ptipo="${k}" aria-pressed="${k === tipo}">${n} <b>${k ? base.filter(x => x.tipo === k).length : base.length}</b></button>`).join("");
}
/* El número de cada pregunta marcada es su lugar en la prueba; se llama también al cambiar el orden */
function pregNumeros(){
  prBorrador(); if ($("pr-otra") && $("pr-otra").hidden !== !PRUEBA.sel.length) prAviso();
  const qs = preguntasElegidas(), ids = qs.map(x => x.id), total = leerLista(PREG_KEY, []).length;
  $("pq-list").querySelectorAll("[data-psel]").forEach(c => { const n = ids.indexOf(c.dataset.psel) + 1; c.parentElement.querySelector(".pq-n").textContent = n || ""; });
  const con = qs.filter(x => /^\d+([.,]\d+)?$/.test(String(x.pts || "").trim())), sin = qs.length - con.length;
  const suma = Math.round(con.reduce((s, x) => s + ptsNum(x), 0) * 100) / 100;
  const eleg = `${qs.length} ${qs.length === 1 ? "pregunta elegida" : "preguntas elegidas"} para la prueba`;
  $("pq-cuenta").textContent = !total ? "" : !qs.length ? "Marcá las preguntas que van en la prueba." : !con.length ? `${eleg}.` : `${eleg}: suman ${String(suma).replace(".", ",")} ${suma === 1 ? "punto" : "puntos"}${sin ? ` y falta el puntaje de ${sin}` : ""}.`;
  $("pq-barra").hidden = !qs.length; $("pq-barra-n").textContent = `${qs.length} ${qs.length === 1 ? "elegida" : "elegidas"}`;
}
/* Al terminar de editar se cierra el formulario y el foco vuelve a la pregunta */
function pregVolver(id){
  $("pq-form").open = false;
  const b = id && $("pq-list").querySelector(`[data-ped="${CSS.escape(id)}"]`);
  if (b){ b.focus({preventScroll:true}); b.closest(".preg").scrollIntoView({block:"nearest"}); } else $("pq-form").querySelector("summary").focus();
}
function pregVisibles(l, q){ return l.filter(x => !PRUEBA.tipo || x.tipo === PRUEBA.tipo).filter(x => !q || norm(x.e + " " + (x.tema || "") + " " + nombreMateria(x.materia)).includes(q)); }
function pregLimpiar(){ if (PRUEBA.ed) $("pq-tema").value = val("tema"); PRUEBA.ed = ""; ["pq-e", "pq-op", "pq-pts", "pq-r"].forEach(id => { $(id).value = ""; }); }
function pregCampos(){
  const t = $("pq-tipo").value;
  $("pq-op-f").hidden = t !== "mc"; $("pq-vf-f").hidden = t !== "vf"; $("pq-ok-f").hidden = t !== "mc";
  if (t === "mc"){ const n = $("pq-op").value.split("\n").filter(x => x.trim()).length; const cur = $("pq-ok").value; $("pq-ok").innerHTML = Array.from({length:Math.max(2, n)}, (_, i) => `<option value="${i}"${String(i) === cur ? " selected" : ""}>${String.fromCharCode(97 + i)}</option>`).join(""); }
}
function guardarPregunta(){
  const tipo = $("pq-tipo").value, e = $("pq-e").value.trim();
  if (!e){ toast("Escribí el enunciado."); return; }
  let op = tipo === "mc" ? $("pq-op").value.split("\n").map(x => x.trim()).filter(Boolean) : [];
  /* si vienen con su letra («a) Salta»), se saca: la prueba ya la pone */
  if (op.length > 1 && op.every((x, i) => new RegExp(`^\\(?${String.fromCharCode(97 + i)}\\s*[).\\-:]\\s*\\S`, "i").test(x))) op = op.map(x => x.replace(/^\(?[a-z]\s*[).\-:]\s*/i, ""));
  if (op.length > 8){ toast("Hasta ocho opciones por pregunta: más no entran en la hoja de respuestas."); return; }
  if (tipo === "mc" && op.length < 2){ toast("Escribí al menos dos opciones, una por línea."); return; }
  const o = {tipo, e, op, ok:tipo === "mc" ? +$("pq-ok").value : tipo === "vf" ? $("pq-vf").value : "", pts:$("pq-pts").value.trim(), tema:$("pq-tema").value.trim() || val("tema"), materia:val("materia")}, r = $("pq-r").value.trim();
  const l = leerLista(PREG_KEY, []), x = PRUEBA.ed ? l.find(y => y.id === PRUEBA.ed) : null;
  if (x){ Object.assign(x, o, {materia:x.materia || o.materia, tema:$("pq-tema").value.trim()}); if (r) x.r = r; else delete x.r; }
  else l.unshift({id:nuevoIdC("q"), ...o, ...(r ? {r} : {})});
  if (guardarLista(PREG_KEY, l)){ const id = x ? x.id : ""; if (PRUEBA.tipo !== tipo) PRUEBA.tipo = ""; pregLimpiar(); renderPreg(); toast("Pregunta guardada."); if (id) pregVolver(id); else $("pq-e").focus(); }
}
/* Preguntas para pensar cómo fue la clase: sirven en el ticket de salida, no en una prueba */
const RX_DE_CLASE = /qué te costó|qué pregunta te quedó|(importante|sorprendió).{0,30}(hoy|clase)|aprendiste hoy|al comienzo de la clase|^escribí dos cosas/i;
function traerPreguntas(){
  const qs = [...consignasDe(val("ticket")).map(x => ({tipo:"des", e:x})), ...consignasDe(val("ficha")).map(x => ({tipo:"des", e:x}))].filter(q => !RX_DE_CLASE.test(q.e));
  if (!qs.length){ toast("La planificación abierta no tiene consignas ni ticket de salida."); return; }
  const l = leerLista(PREG_KEY, []), nuevas = qs.filter(q => !l.some(x => x.e === q.e)).map(q => ({id:nuevoIdC("q"), ...q, op:[], ok:"", pts:"", tema:val("tema"), materia:val("materia")}));
  if (!nuevas.length){ toast("Esas preguntas ya están en el banco."); return; }
  guardarLista(PREG_KEY, [...nuevas, ...l]); renderPreg(); toast(`Se agregaron ${nuevas.length} preguntas de desarrollo. Editalas si querés cambiarlas a otro tipo.`);
}
function rngSemilla(s){ let x = 0; for (const ch of s) x = (x * 31 + ch.charCodeAt(0)) >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
function mezclar(arr, r){ const a = arr.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* Opciones que no se pueden mover: «Todas las anteriores» se queda en su lugar, y si alguna nombra letras («a y b son correctas») no se mezcla ninguna */
function opsFijas(op){
  const t = (op || []).map(x => norm(String(x || "")));
  if (t.some(x => /(^|[^a-z0-9])[a-h]\)?(\s+(y|e|o)\s+|\s*,\s*)[a-h]\)?(?![a-z0-9])/.test(x) || /\b(opcion|opciones|respuesta|respuestas|solo|solamente) (la )?[a-h]\b/.test(x))) return t.map((_, i) => i);
  return t.map((x, i) => /\banteriores\b|^(todas|ninguna|ambas)( son| es)?( correctas?)?\.?$|^(todas|ninguna) (de )?(las )?(opciones|respuestas|demas)/.test(x) ? i : -1).filter(i => i >= 0);
}
/* Se mezcla dentro de cada tramo: lo que está antes de «Todas las anteriores» sigue antes y lo que está después, después */
function tramosOp(n, fx){ const T = [[]]; for (let i = 0; i < n; i++){ if (fx.includes(i)) T.push([]); else T[T.length - 1].push(i); } return T.filter(t => t.length); }
/* `vieja`: hojas de respuestas impresas antes de la versión 207, que se leen con el orden de entonces */
function versionPrueba(qs, v, vieja){
  if (v === "A") return qs.map(q => ({...q, perm:q.op.map((_, i) => i)}));
  const r = rngSemilla(qs.map(q => q.id).join("") + v);
  const permDe = q => {
    const fx = vieja ? [] : q.fx || opsFijas(q.op), out = q.op.map((_, i) => i);
    tramosOp(q.op.length, fx).forEach(mov => { const m = mezclar(mov, r); mov.forEach((i, k) => { out[i] = m[k]; }); });
    return out;
  };
  let ver = mezclar(qs, r).map(q => ({...q, perm:q.tipo === "mc" ? permDe(q) : []}));
  if (!vieja && ver.every((q, i) => q.id === qs[i].id && q.perm.every((x, k) => x === k))){ /* en pruebas cortas el azar puede dar un tema B igual al A */
    if (ver.length > 1) ver = [...ver.slice(1), ver[0]];
    else ver = ver.map(q => { const fx = q.fx || opsFijas(q.op), out = q.perm.slice(); tramosOp(q.perm.length, fx).forEach(mov => mov.forEach((i, k) => { out[i] = mov[(k + 1) % mov.length]; })); return {...q, perm:out}; });
  }
  return ver;
}
const ptsNum = q => { const n = numAR(q.pts); return isFinite(n) && n >= 0 ? n : 1; };
const ptsTxt = q => { const s = String(q.pts || "").trim(); return !s ? "" : /^\d+([.,]\d+)?$/.test(s) ? `${s.replace(".", ",")} ${numAR(s) === 1 ? "punto" : "puntos"}` : s; };
const preguntasElegidas = () => { const l = leerLista(PREG_KEY, []); return PRUEBA.sel.map(id => l.find(x => x.id === id)).filter(Boolean); };
/* ---------- Versión 283: para qué curso y qué día es la prueba ---------- */
/* El curso elegido en «Armar la prueba»; sin elegir, null, y vale lo que se escribió en pr-curso */
function prCur(){ const s = $("pr-cid"); return s && s.value ? cdatos().cursos.find(c => c.id === s.value) || null : null; }
/* La próxima evaluación agendada de ese curso */
const prEnAgenda = (c, f) => c ? (c.agenda || []).filter(x => x.tipo === "evaluacion" && x.f && (f ? x.f === f : x.f >= hoyIso())).sort((a, b) => a.f.localeCompare(b.f))[0] || null : null;
function prCursos(cid){
  const C = cursosVigentes(), x = cid && !C.some(c => c.id === cid) && cdatos().cursos.find(c => c.id === cid), L = x ? [x, ...C] : C, s = $("pr-cid"), v = cid == null ? s.value : cid;
  s.innerHTML = `${L.map(c => `<option value="${esc(c.id)}">${esc(nombreCurso(c))}</option>`).join("")}<option value="">Otro curso</option>`;
  s.value = L.some(c => c.id === v) ? v : "";
  $("pr-cid-f").hidden = !L.length; prCursoTxt();
}
function prCursoTxt(){
  const c = prCur(), hay = !$("pr-cid-f").hidden; if (c) $("pr-curso").value = c.curso || "";
  $("pr-curso-f").hidden = !!c; $("pr-curso-f").querySelector("label").textContent = hay ? "Nombre del curso" : "Curso";
}
/* Si no hay preguntas marcadas, la prueba empieza con la planificación abierta y la agenda; si las hay, no se toca nada */
function prEmpezar(){
  if (!PRUEBA.leida){ PRUEBA.leida = true; const b = leerPref().prueba; if (b && !PRUEBA.sel.length && (b.sel || []).length){ prPoner(b); return; } }
  if (PRUEBA.sel.length){ prCursos(); prAviso(); return; }
  const C = cursosVigentes(), e = {data:{v:{materia:val("materia"), anio:val("anio"), curso:val("curso"), ciclo:val("ciclo")}}};
  const c = (!state.example && C.find(x => lpPlanCoincide(e, x, C))) || (C.includes(cursoSel()) ? cursoSel() : null), T = $("pr-tit"), F = $("pr-fecha"), g = prEnAgenda(c);
  prCursos(c ? c.id : "");
  if (val("tema") && (!T.value || T.value === PRUEBA.tAuto)) T.value = PRUEBA.tAuto = `Evaluación de ${val("tema")}`;
  if (!F.value || F.value === PRUEBA.fAuto) F.value = PRUEBA.fAuto = g ? g.f : "";
  prAviso();
}
const prDatos = () => ({tit:$("pr-tit").value.trim(), cid:$("pr-cid").value, curso:$("pr-curso").value.trim(), f:$("pr-fecha").value, ver:$("pr-ver").value, sel:PRUEBA.sel.slice()});
function prPoner(b){
  const l = leerLista(PREG_KEY, []); PRUEBA.sel = (b.sel || []).filter(id => l.some(x => x.id === id));
  $("pr-tit").value = b.tit || ""; $("pr-fecha").value = b.f || ""; $("pr-ver").value = b.ver === "2" ? "2" : "1"; prCursos(b.cid || ""); if (!prCur()) $("pr-curso").value = b.curso || ""; prAviso();
  return (b.sel || []).length - PRUEBA.sel.length;
}
/* Lo que se está armando se guarda en las preferencias, para seguir otro día */
function prBorrador(){ if (!PRUEBA.leida) return; const b = prDatos(); if (JSON.stringify(b) !== JSON.stringify(leerPref().prueba || null) && (b.sel.length || leerPref().prueba)) prefSet("prueba", b.sel.length ? b : null); }
/* Las que se descargaron: hacen falta igual que se imprimieron (mismo orden) para volver a sacar la clave */
function prUsada(){
  const b = prDatos(); if (!b.sel.length) return; const k = x => JSON.stringify([x.tit, x.cid, x.curso, x.ver, x.sel]);
  prefSet("pruebas", [{...b, d:hoyIso()}, ...(leerPref().pruebas || []).filter(x => k(x) !== k(b))].slice(0, 20)); prAviso();
}
function prAviso(){
  const c = prCur(), f = $("pr-fecha").value, P = leerPref().pruebas || [], B = $("pr-av"); let h = "";
  if (c && f){
    const g = prEnAgenda(c, f), A = f >= hoyIso() ? agAvisos(c, f, "evaluacion").filter(Boolean) : [];
    h = A.map(t => `<p class="aviso-c">${esc(t)}</p>`).join("") + (g ? `<p class="hint">Está en la agenda de ${esc(c.curso || "ese curso")}.</p>` : f >= hoyIso() ? `<p class="hint">Todavía no está en la agenda de ${esc(c.curso || "ese curso")}. <button type="button" class="linkbtn" id="pr-agendar">Anotarla</button></p>` : "");
  }
  if (B.dataset.h !== h){ B.dataset.h = h; B.innerHTML = h; }
  $("pr-ant-f").hidden = !P.length; $("pr-otra").hidden = !PRUEBA.sel.length; $("pr-pie").hidden = !P.length && !PRUEBA.sel.length;
  $("pr-ant").innerHTML = `<option value="">Elegí una</option>${P.map((x, i) => `<option value="${i}">${esc([x.tit || "Sin título", x.curso, x.f || x.d ? dm(fechaDe(x.f || x.d)) : ""].filter(Boolean).join(", "))}</option>`).join("")}`;
}
function prBind(){
  $("pr-cid").addEventListener("change", () => { const F = $("pr-fecha"), c = prCur(); if (!c) $("pr-curso").value = ""; prCursoTxt(); if (!F.value || F.value === PRUEBA.fAuto){ const g = prEnAgenda(c); F.value = PRUEBA.fAuto = g ? g.f : ""; } prAviso(); prBorrador(); if (typeof renderPreg === "function") renderPreg(); });
  ["pr-tit", "pr-curso", "pr-fecha", "pr-ver"].forEach(id => $(id).addEventListener("change", () => { prAviso(); prBorrador(); }));
  $("pr-ant").addEventListener("change", e => { const b = (leerPref().pruebas || [])[+e.target.value]; if (e.target.value === "" || !b) return; const n = prPoner(b); PRUEBA.tipo = ""; renderPreg(); prBorrador(); $("pr-tit").focus(); toast(n ? `Prueba abierta. ${n === 1 ? "Una pregunta ya no está" : `${n} preguntas ya no están`} en tu banco, así que no va a salir igual.` : "Prueba abierta, con las mismas preguntas y el mismo orden."); });
  $("pr-otra").addEventListener("click", () => { const b = prDatos(); PRUEBA.sel = []; $("pr-tit").value = $("pr-fecha").value = ""; $("pr-ver").value = "1"; prEmpezar(); renderPreg(); prBorrador(); $("pr-tit").focus(); toast("Lista para armar otra prueba. Las preguntas siguen en tu banco.", {label:"Deshacer", fn:() => { prPoner(b); renderPreg(); prBorrador(); }}); });
  $("pr-av").addEventListener("click", e => { if (!e.target.closest("#pr-agendar")) return; const c = prCur(), f = $("pr-fecha").value; if (!c || !f) return; c.agenda = [...(c.agenda || []), {id:nuevoIdC("g"), f, tipo:"evaluacion", t:$("pr-tit").value.trim() || "Evaluación"}]; cguardar(); renderTuDia(); prAviso(); $("pr-fecha").focus(); toast(`Anotada en la agenda de ${c.curso || "ese curso"}.`); });
}
function modeloPruebaBase(clave){
  const l = leerLista(PREG_KEY, []), qs = PRUEBA.sel.map(id => l.find(x => x.id === id)).filter(Boolean);
  const titulo = $("pr-tit").value.trim() || `Evaluación${val("tema") ? " de " + val("tema") : ""}`;
  const vs = $("pr-ver").value === "2" ? ["A", "B"] : ["A"];
  const lineasDe = q => q.tipo === "prob" ? 7 : q.tipo === "des" ? 5 : 0;
  const cu = prCur(), datos = [["Espacio curricular", (cu && nombreMateria(cu.materia)) || labelOf("materia")], ["Curso", $("pr-curso").value.trim() || val("curso")], ["Fecha", $("pr-fecha").value ? fechaCortaIso($("pr-fecha").value) : "____ / ____ / ________"]];
  const inst = (cu && cu.escuela) || val("institucion") || (cursoSel() || {}).escuela || "";
  if (clave){
    const vers = {}; vs.forEach(v => { vers[v] = versionPrueba(qs, v); });
    const nEn = (q, v) => vers[v].findIndex(x => x.id === q.id) + 1;
    const letra = (q, v) => { const pos = (vers[v].find(x => x.id === q.id) || {perm:[]}).perm.indexOf(+q.ok); return pos < 0 ? "sin respuesta cargada" : String.fromCharCode(97 + pos); };
    const rows = qs.map((q, i) => [String(i + 1), q.e, ...vs.map(v => {
      if (q.tipo === "mc") return `Pregunta ${nEn(q, v)}: ${letra(q, v)}`;
      const t = q.tipo === "vf" ? (q.ok === "V" ? "Verdadero" : "Falso") : "";
      if (v === "A") return t || "Desarrollo: ver criterios";
      return `Pregunta ${nEn(q, v)}${t ? `: ${t}` : ""}`;
    }), q.pts || ""]);
    const secsC = [{h:"Respuestas", tableOnly:true, table:{head:["N.º", "Pregunta (versión A)", ...vs.map(v => `Versión ${v}`), "Puntaje"], w:vs.length > 1 ? [600, 3870, 1700, 1700, 1200] : [600, 5570, 1700, 1200], rows}}];
    if (vs.length > 1) secsC.push({h:"Versión B, en orden", lead:"Para corregir de corrido las hojas de la versión B.", tableOnly:true, table:{head:["N.º en B", "N.º en A", "Respuesta"], w:[1200, 1200, 6670], rows:vers.B.map((q, i) => [String(i + 1), String(nEn(q, "A")), q.tipo === "mc" ? `${letra(q, "B")}) ${q.op[+q.ok] ?? ""}` : q.tipo === "vf" ? (q.ok === "V" ? "Verdadero" : "Falso") : "Desarrollo"])}});
    return {inst, titulo:`Clave de corrección: ${titulo}`, subtitulo:"Solo para el docente", faltaSub:"", datos, firmas:null, secs:secsC};
  }
  const secs = [];
  vs.forEach((v, k) => {
    const ver = versionPrueba(qs, v);
    secs.push({h:vs.length > 1 ? `Versión ${v}` : "Consignas", pageBreak:k > 0, lead:"Nombre y apellido: ______________________________   Curso: ________   Fecha: ________",
      sub:ver.map((q, i) => ({h:`${i + 1}. ${q.e}${ptsTxt(q) ? ` (${ptsTxt(q)})` : ""}`, body:q.tipo === "mc" ? q.perm.map((j, n) => `${String.fromCharCode(97 + n)}) ${q.op[j]}`).join("\n") : q.tipo === "vf" ? "(   ) Verdadero      (   ) Falso" : "", lineas:lineasDe(q)}))});
  });
  return {inst, titulo, subtitulo:norm(temaVisible() || "") === norm(titulo) ? labelOf("materia") : temaVisible() || labelOf("materia"), faltaSub:"Tema", datos, secs, firmas:null};
}

/* ---------- Salidas educativas ---------- */
const SAL_KEY = "planificador-salidas-v1";
const SAL_CAMPOS = [["destino", "Destino", "in"], ["fecha", "Fecha", "date"], ["sale", "Hora de salida", "time"], ["vuelve", "Hora de regreso (aprox.)", "time"], ["curso", "Curso", "curso"], ["docentes", "Docentes que acompañan", "ta"], ["objetivo", "Objetivo pedagógico", "ta"], ["transporte", "Transporte", "in"], ["costo", "Costo", "in"], ["llevar", "Qué tienen que llevar", "ta"], ["encuentro", "Punto de encuentro", "in"], ["contacto", "Teléfono de la escuela para emergencias", "in"]];
let salSel = "";
const SAL_GRUPOS = [["adonde", "Adónde y cuándo", ["destino", "fecha", "sale", "vuelve", "encuentro", "curso"]], ["quienes", "Quiénes acompañan y para qué", ["docentes", "objetivo"]], ["familias", "Para las familias", ["transporte", "costo", "llevar", "contacto"]]];
/* cómo se nombra cada dato que falta; los que no están acá son optativos */
const SAL_FALTA = {destino:"el destino", fecha:"la fecha", sale:"la hora de salida", vuelve:"la hora de regreso", curso:"el curso", docentes:"quiénes acompañan", objetivo:"el objetivo", contacto:"el teléfono de la escuela"};
const SALUI = {ab:{}};
SAL_CAMPOS.find(x => x[0] === "vuelve")[1] = "Hora de regreso";
const salCurso = s => cdatos().cursos.find(x => x.id === s.curso);
const salFecha = s => /^20\d\d-/.test(s.fecha || "") ? fechaDe(s.fecha) : null;
/* al abrir se ve la próxima salida; si no hay, una sin fecha, y si no, la última que se hizo */
function salidaActual(){
  const l = leerLista(SAL_KEY, []), hoy = hoyIso(), con = l.filter(salFecha).sort((a, b) => a.fecha.localeCompare(b.fecha));
  return l.find(x => x.id === salSel) || con.find(x => x.fecha >= hoy) || l.find(x => !salFecha(x)) || con[con.length - 1] || l[0] || null;
}
function salCuando(s){
  const d = salFecha(s); if (!d) return "Todavía sin fecha.";
  const y = d.getFullYear() === new Date().getFullYear() ? "" : ` de ${d.getFullYear()}`, dia = `${DIAS_SEM[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}${y}`;
  return `${dia.replace(/^./, c => c.toUpperCase())}. ${s.fecha < hoyIso() ? "Ya fue." : `${ntFalta(s.fecha)}.`}`;
}
/* las autorizaciones van en el curso, con el id de cada estudiante, así siguen a la persona si cambia de nombre o se une con una baja */
const salAut = (c, s) => ((c && c.autSal) || {})[s.id] || {};
const salEnAgenda = s => { const c = salCurso(s); return c ? (c.agenda || []).find(g => g.sal === s.id || (g.tipo === "salida" && !g.sal && g.f === s.fecha && g.t === salTituloAg(s))) : null; };
const salTituloAg = s => `Salida educativa a ${s.destino || "destino a definir"}`;
function salMin(h){ const m = /^(\d\d):(\d\d)$/.exec(h || ""); return m ? +m[1] * 60 + +m[2] : null; }
function htmlSalCab(s){
  const a = salMin(s.sale), b = salMin(s.vuelve), d = salFecha(s), e = d ? estadoDia(d, (salCurso(s) || {}).escuela) : "", dur = a != null && b != null && b > a ? b - a : 0;
  const total = dur ? [Math.floor(dur / 60) ? (Math.floor(dur / 60) === 1 ? "1 hora" : `${Math.floor(dur / 60)} horas`) : "", dur % 60 ? `${dur % 60} minutos` : ""].filter(Boolean).join(" y ") : "";
  const av = [e ? (e === "fin de semana" ? "Cae en fin de semana." : /^(receso|antes|después)/.test(e) ? "Ese día no hay clases." : `${estadoDiaBase(d) ? "Ese día es feriado" : "Ese día no hay clases"}: ${e}.`) : "", a != null && b != null && b <= a ? "La hora de regreso es anterior a la de salida." : ""].filter(Boolean);
  return `<h3 class="sal-t" tabindex="-1">${esc(s.destino || "Salida sin destino")}</h3><p class="sal-cu">${esc(salCuando(s))}</p>${av.map(x => `<p class="sal-av">${esc(x)}</p>`).join("")}
    <div class="sal-ruta"><i class="sal-n sal-esc" aria-hidden="true"></i><i class="sal-n sal-pin" aria-hidden="true"></i>
      <p>${s.sale ? `<b>Sale ${esc(s.sale)}</b>` : "Falta la hora de salida"}${s.encuentro ? `<small>${esc(s.encuentro)}</small>` : ""}</p>
      <p>${s.vuelve ? `<b>Vuelve ${esc(s.vuelve)}</b>` : "Falta la hora de regreso"}${total ? `<small>${total} en total</small>` : ""}</p></div>`;
}
function salResumen(s, ks){
  const c = salCurso(s), falta = ks.filter(k => SAL_FALTA[k] && !(k === "curso" ? c : String(s[k] || "").trim())).map(k => SAL_FALTA[k]);
  if (falta.length) return `Falta poner ${listaNatural(falta)}.`;
  return ks.includes("destino") ? `${c.curso || "Curso sin nombre"}, ${alumnosActivos(c).length} estudiantes.` : ks.includes("docentes") ? `${itemsLista(s.docentes).join(", ")}.` : [s.transporte, s.costo, s.llevar ? `Llevan: ${itemsLista(s.llevar).map(lcFirst).join(", ")}` : ""].filter(x => String(x || "").trim()).map(sinPunto).join(". ").replace(/$/, ".").replace(/^\.$/, "Completo.");
}
function salCampo([k, l2, t], s){
  if (t === "curso"){
    const C = cursosVigentes(), a = salCurso(s), L = a && !C.includes(a) ? [a, ...C] : C;
    return `<div class="f full"><label for="sal-${k}">${l2}</label><select id="sal-${k}" data-salk="${k}"><option value="">Sin lista (autorizaciones en blanco)</option>${L.map(c => `<option value="${esc(c.id)}"${s[k] === c.id ? " selected" : ""}>${esc([c.curso || "Curso sin nombre", nombreMateria(c.materia)].filter(Boolean).join(", "))}${C.includes(c) || !cicloDe(c) ? "" : ` (${cicloDe(c)})`}</option>`).join("")}</select></div>`;
  }
  const ay = k === "docentes" || k === "llevar" ? `<small class="hint" id="sal-${k}-h">${k === "docentes" ? "Una persona por renglón." : "Una cosa por renglón."}</small>` : "", d = ay ? ` aria-describedby="sal-${k}-h"` : "";
  return t === "ta" ? `<div class="f full"><label for="sal-${k}">${l2}</label><textarea id="sal-${k}" rows="2" data-salk="${k}"${d}>${esc(s[k] || "")}</textarea>${ay}</div>`
    : `<div class="f${k === "destino" ? " full" : ""}"><label for="sal-${k}">${l2}</label><input id="sal-${k}" type="${k === "contacto" ? "tel" : t === "in" ? "text" : t}" data-salk="${k}" value="${esc(s[k] || "")}"></div>`;
}
function htmlSalLista(s){
  const c = salCurso(s), als = c ? alumnosActivos(c) : [], A = salAut(c, s);
  if (!c) return `<h3 class="ent-h">Autorizaciones</h3><p class="hint">Elegí el curso para que cada autorización salga con el nombre del estudiante y para tildar quiénes la trajeron.</p>`;
  if (!als.length) return `<h3 class="ent-h">Autorizaciones</h3><p class="hint">${esc(c.curso || "El curso")} todavía no tiene la lista de estudiantes. Cargala en «Mi curso».</p>`;
  return `<h3 class="ent-h">Autorizaciones</h3><details class="tra-abre" data-salg="aut"${SALUI.ab.aut ? " open" : ""}><summary><b id="sal-cta">${salCuenta(s)}</b><small>Tildá a quienes ya la trajeron firmada.</small></summary>
    <div class="tra-mas sal-aus">${als.map(a => `<label class="cp-ck"><input type="checkbox" data-salau="${esc(a.id)}"${A[a.id] ? " checked" : ""}><span>${esc(a.n)}</span></label>`).join("")}</div></details>`;
}
function salCuenta(s){
  const c = salCurso(s), als = alumnosActivos(c), A = salAut(c, s), n = als.filter(a => A[a.id]).length, f = als.length - n;
  return !f ? "Están todas las autorizaciones" : !n ? (f === 1 ? "Falta la autorización" : `Faltan las ${f} autorizaciones`) : `${f === 1 ? "Falta 1" : `Faltan ${f}`} de ${als.length} autorizaciones`;
}
function salPintar(s){
  $("sal-cab").innerHTML = htmlSalCab(s);
  SAL_GRUPOS.forEach(([g,, ks]) => { const x = $(`sal-r-${g}`); if (x) x.textContent = salResumen(s, ks); });
  const g = salEnAgenda(s), c = salCurso(s), al = g && g.f === s.fecha && g.t === salTituloAg(s), b = $("sal-ag");
  b.textContent = al ? `En la agenda de ${c.curso || "tu curso"}` : g ? "Actualizar en la agenda" : `Agregar a la agenda${c ? ` de ${c.curso || "tu curso"}` : ""}`;
  b.setAttribute("aria-disabled", al ? "true" : "false");
}
function renderSalidas(){
  const l = leerLista(SAL_KEY, []), s = salidaActual();
  salSel = s ? s.id : "";
  $("sal-vacio").hidden = !!s; $("sal-cuerpo").hidden = !s;
  if (!s) return;
  $("sal-form").innerHTML = SAL_GRUPOS.map(([g, n, ks]) => `<li><details class="tra-abre" data-salg="${g}"${SALUI.ab[g] ? " open" : ""}><summary><b>${n}</b><small id="sal-r-${g}"></small></summary><div class="tra-mas cfg-grid">${ks.map(k => salCampo(SAL_CAMPOS.find(x => x[0] === k), s)).join("")}</div></details></li>`).join("");
  $("sal-lista").innerHTML = htmlSalLista(s);
  const hoy = hoyIso(), o = l.filter(x => x.id !== s.id), clave = x => !salFecha(x) ? "1" : x.fecha >= hoy ? `0${x.fecha}` : "2";
  o.sort((a, b) => clave(a).localeCompare(clave(b)) || (b.fecha || "").localeCompare(a.fecha || ""));
  $("sal-otras").innerHTML = o.length ? `<h3 class="ent-h">Otras salidas</h3><ul class="tra-filas">${o.map(x => `<li><button type="button" class="tra-fila" data-salver="${esc(x.id)}"><b>${esc(x.destino || "Salida sin destino")}</b><small>${esc(salCuando(x))}</small></button></li>`).join("")}</ul>` : "";
  salPintar(s);
  requestAnimationFrame(() => growAll($("sal-form")));
}
function modeloAutorizacionesBase(s){
  const c = cdatos().cursos.find(x => x.id === s.curso), als = c ? alumnosActivos(c).map(a => a.n) : Array(4).fill("");
  const txt = n => `Autorizo a ${n || "______________________________"}, estudiante de ${c ? c.curso : "________"}, a participar de la salida educativa a ${s.destino || "________"} el día ${s.fecha ? fechaLarga(s.fecha) : "________"}, con salida a las ${s.sale || "____"} y regreso aproximado a las ${s.vuelve || "____"}, acompañado por ${s.docentes ? listaNatural(itemsLista(s.docentes)) : "sus docentes"}.` +
    (s.transporte ? ` Transporte: ${s.transporte}.` : "") + (s.costo ? ` Costo: ${s.costo}.` : "") + (s.llevar ? ` Tiene que llevar: ${itemsLista(s.llevar).join(", ")}.` : "") + (s.encuentro ? ` Punto de encuentro: ${s.encuentro}.` : "") +
    "\nFirma de la madre, el padre o responsable: ______________________________\nAclaración: ______________________________   Documento: ________________\nTeléfono de contacto: ________________";
  return {inst:val("institucion") || (c || {}).escuela, titulo:"Autorización para salida educativa", subtitulo:s.destino || "", faltaSub:"Destino",
    datos:[["Fecha", s.fecha ? fechaCortaIso(s.fecha) : ""], ["Horario", [s.sale, s.vuelve].filter(Boolean).join(" a ")], ["Contacto de la escuela", s.contacto]],
    secs:als.map((n, i) => ({h:n || `Autorización ${i + 1}`, pageBreak:i > 0 && i % 2 === 0, body:txt(n)})), firmas:null};
}
function modeloPlanillaSalida(s){
  const c = cdatos().cursos.find(x => x.id === s.curso), als = c ? alumnosActivos(c) : [];
  return {inst:val("institucion") || (c || {}).escuela, titulo:"Planilla de salida educativa", subtitulo:s.destino || "", faltaSub:"Destino",
    datos:[["Curso", c ? c.curso : ""], ["Fecha", s.fecha ? fechaCortaIso(s.fecha) : ""], ["Salida y regreso", [s.sale, s.vuelve].filter(Boolean).join(" a ")], ["Transporte", s.transporte], ["Contacto de la escuela", s.contacto]],
    secs:[{h:"Objetivo pedagógico", body:s.objetivo, falta:"Completar"}, {h:"Docentes que acompañan", body:s.docentes ? toList(itemsLista(s.docentes)) : "", falta:"Completar"},
      {h:"Estudiantes", tableOnly:true, table:{head:["N.º", "Estudiante", "Autorización", "Presente", "Observaciones"], w:[700, 3800, 1400, 1200, 1970], rows:(als.length ? als : Array(10).fill({n:""})).map((a, i) => [String(i + 1), a.n, a.id && salAut(c, s)[a.id] ? "Sí" : "", "", ""])}}],
    firmas:[["", "Docente a cargo"], ["", "Dirección"]]};
}

/* ---------- Actos y efemérides ---------- */
const EFEMERIDES = [
  ["03-08", "Día Internacional de la Mujer", "conm", "Relevar mujeres destacadas en la ciencia, el arte y la historia local; vincularlo con ESI."],
  ["03-24", "Día Nacional de la Memoria por la Verdad y la Justicia", "acto", "Trabajo con testimonios y fragmentos del Nunca Más; producción de mensajes de memoria para la escuela."],
  ["04-02", "Día del Veterano y de los Caídos en la Guerra de Malvinas", "acto", "Mapa de las islas, cartas a veteranos, relatos de la comunidad y reflexión sobre la soberanía."],
  ["04-23", "Día del Idioma", "conm", "Maratón de lectura, juegos con palabras y producción de textos breves."],
  ["05-25", "Revolución de Mayo", "acto", "Recorrido por la semana de mayo con fuentes de época; dramatización breve o línea de tiempo ilustrada."],
  ["06-05", "Día Mundial del Ambiente", "conm", "Acción concreta de cuidado del ambiente en la escuela; vincularlo con Educación Ambiental Integral."],
  ["06-17", "Paso a la Inmortalidad del General Martín Miguel de Güemes", "acto", "La guerra gaucha en el norte y su relación con Tucumán; mapa de las campañas."],
  ["06-20", "Paso a la Inmortalidad del General Manuel Belgrano · Día de la Bandera", "acto", "Belgrano como economista y educador; historia de la bandera y sus símbolos."],
  ["07-09", "Día de la Independencia", "acto", "El Congreso de Tucumán y la Casa Histórica; quiénes fueron los congresales y qué se declaró."],
  ["08-17", "Paso a la Inmortalidad del General José de San Martín", "acto", "El cruce de los Andes con mapas y cartas; los valores de San Martín en debate."],
  ["08-22", "Día del Folklore", "conm", "Muestra de danzas, música y leyendas de la región, con aportes de las familias."],
  ["09-04", "Día del Inmigrante", "conm", "Historias de familias de la comunidad y aportes de las distintas corrientes migratorias."],
  ["09-11", "Día del Maestro", "acto", "Sarmiento y la educación pública; homenaje a docentes de la escuela."],
  ["09-21", "Día del Estudiante", "conm", "Jornada de convivencia y propuestas organizadas con el centro de estudiantes."],
  ["09-24", "Batalla de Tucumán", "acto", "La batalla de 1812, el Campo de las Carreras y la Virgen de la Merced en la memoria tucumana."],
  ["10-12", "Día del Respeto a la Diversidad Cultural", "acto", "Pueblos originarios de Tucumán y del país; diversidad cultural en el aula y la comunidad."],
  ["11-10", "Día de la Tradición", "conm", "José Hernández y el Martín Fierro; lectura de fragmentos y costumbres criollas."],
  ["11-20", "Día de la Soberanía Nacional", "acto", "La Vuelta de Obligado y el concepto de soberanía hoy: territorio, recursos y cultura."],
  ["11-25", "Día Internacional de la Eliminación de la Violencia contra la Mujer", "conm", "Actividad de ESI sobre vínculos sin violencia y recursos de ayuda."]
];
function modeloGuionBase(i){
  const [md, n, tipo, idea] = EFEMERIDES[i], y = +($("ac-anio").value || new Date().getFullYear());
  const resp = $("ac-resp").value.trim(), cur = $("ac-cur").value.trim();
  const orden = tipo === "acto"
    ? ["Ingreso de las banderas de ceremonia.", "Himno Nacional Argentino.", `Palabras alusivas a cargo de ${cur || "________"}.`, "Número artístico o presentación de producciones de los estudiantes.", "Retiro de las banderas de ceremonia."]
    : ["Apertura y presentación de la fecha.", `Presentación de producciones de ${cur || "los estudiantes"}.`, "Cierre."];
  return {inst:val("institucion"), titulo:tipo === "acto" ? "Guion del acto" : "Propuesta para la conmemoración", subtitulo:`${acNom(n)}, ${dm(fechaDe(`${y}-${md}`))}`, faltaSub:"",
    datos:[["Curso a cargo", cur], ["Docentes responsables", resp], ["Fecha", fechaCortaIso(`${y}-${md}`)]],
    secs:[{h:"Orden", body:orden.map((x, k) => `${k + 1}. ${x}`).join("\n")}, {h:"Propuesta de trabajo previo", body:toList([idea, "Distribuir tareas: locución, producciones, música, decoración y registro fotográfico."])},
      {h:"Tareas y responsables", tableOnly:true, table:{head:["Tarea", "Responsable", "Listo"], w:[4500, 3200, 1370], rows:[["Locución y palabras alusivas", "", ""], ["Número artístico o producciones", "", ""], ["Banderas y escenario", "", ""], ["Sonido", "", ""], ["Registro fotográfico", "", ""]]}},
      {h:"Texto de las palabras alusivas", body:"", falta:"Completar"}], firmas:null};
}

/* ---------- Actas de reunión ---------- */
const ACTAS_KEY = "planificador-actas-v1";
const TIPOS_ACTA = ["Reunión con la familia", "Reunión de área o departamento", "Jornada institucional", "Reunión de equipo", "Otra"];
let actaSel = "";
function actaActual(){ const l = leerLista(ACTAS_KEY, []); return l.find(x => x.id === actaSel) || l[0] || null; }
const ACTA_GRUPOS = [["cuando", "Cuándo y dónde"], ["quienes", "Quiénes participan"], ["temas", "Temas tratados"], ["acuerdos", "Acuerdos"]];
const ACTAUI = {ab:{}, todas:false};
const actaTipo = a => !a.tipo || a.tipo === "Otra" ? "Reunión" : a.tipo;
const actaEscuela = a => a.escuela == null ? val("institucion") : a.escuela;
const actaPart = a => itemsLista(a.part || "");
function actaDia(a){
  const d = /^20\d\d-/.test(a.fecha || "") ? fechaDe(a.fecha) : null; if (!d) return "Sin fecha";
  return `${cap(DIAS_SEM[d.getDay()])} ${d.getDate()} de ${MESES[d.getMonth()]}${d.getFullYear() === new Date().getFullYear() ? "" : ` de ${d.getFullYear()}`}`;
}
/* «Sala de profesores» entra en la frase como «la sala de profesores» */
function actaLugar(t){
  t = sinPunto(String(t || "").trim()).replace(/^en\s+/i, "");
  if (/^(sala|biblioteca|direcci[oó]n|vicedirecci[oó]n|secretar[ií]a|preceptor[ií]a|escuela|cocina|galer[ií]a)\b/i.test(t)) return `la ${lcFirst(t)}`;
  if (/^(aula|sal[oó]n|patio|laboratorio|gabinete|taller|comedor|colegio)\b/i.test(t)) return `el ${lcFirst(t)}`;
  return /^SUM\b/.test(t) ? `el ${t}` : /^(la|el|los|las|un|una)\s/i.test(t) ? lcFirst(t) : t;
}
function actaInicio(a){
  const d = a.fecha ? fechaDe(a.fecha) : null, part = actaPart(a), lug = actaLugar(a.lugar);
  const cuando = d ? (d.getDate() === 1 ? `el 1.º de ${MESES[d.getMonth()]} de ${d.getFullYear()}` : `a los ${d.getDate()} días del mes de ${MESES[d.getMonth()]} de ${d.getFullYear()}`) : "a los ____ días del mes de __________ de ______";
  const L = a.escuela ? lugarInfo(a.escuela) : null;
  return `En ${(L && L.lugar) || localidadNota("")}, ${cuando}, siendo las ${a.hora || "____"} horas, se reúnen${lug ? ` en ${lug}` : ""} ${part.length ? "las personas que se detallan a continuación" : "los participantes que firman al pie"}, en el marco de una ${!a.tipo || /^otra$/i.test(a.tipo) ? "reunión" : lcFirst(a.tipo)}, con el objeto de tratar los temas que se indican.`;
}
/* Cada acuerdo se guarda en un renglón «acuerdo — responsable — plazo», como siempre */
const actaFilas = a => itemsLista(a.acuerdos || "").map(partesAcuerdo);
function actaRenglon([q, r, p]){
  const L = x => String(x || "").replace(/\s+/g, " ").trim(), corto = x => L(x).replace(/\s+[—–]\s+/g, ", ");
  q = L(q); r = corto(r); p = corto(p);
  if (!q && !r && !p) return "";
  return r || p || /\s[-—–](\s|$)/.test(q) ? `${q || "…"} — ${r} — ${p}`.trim() : q;
}
function htmlActaFila(x, i){
  return `<fieldset class="acta-ac"><legend>Acuerdo ${i + 1}</legend><button type="button" class="linkbtn" data-actaquitar="${i}" aria-label="Quitar el acuerdo ${i + 1}">Quitar</button>
    <div class="f full"><label for="acta-q-${i}">Qué se acordó</label><textarea id="acta-q-${i}" rows="2" data-actaac="0" data-mic>${esc(x[0])}</textarea></div>
    <div class="cfg-grid"><div class="f"><label for="acta-r-${i}">Quién lo hace</label><input id="acta-r-${i}" type="text" list="acta-gente" autocomplete="off" data-actaac="1" value="${esc(x[1])}"></div>
    <div class="f"><label for="acta-p-${i}">Para cuándo</label><input id="acta-p-${i}" type="text" autocomplete="off" data-actaac="2" value="${esc(x[2])}"></div></div></fieldset>`;
}
function pintarAcuerdos(F){
  $("acta-acs").innerHTML = (F.length ? F : [["", "", ""]]).map(htmlActaFila).join("");
  growAll($("acta-acs")); ponerMics($("acta-acs"));
}
const leerAcuerdos = () => [...$("acta-acs").querySelectorAll(".acta-ac")].map(f => [...f.querySelectorAll("[data-actaac]")].map(i => i.value));
function actaResumen(a, g){
  if (g === "cuando"){
    const f = [[a.fecha, "la fecha"], [a.hora, "la hora"], [a.lugar, "el lugar"], [actaEscuela(a), "la escuela"]].filter(([v]) => !String(v || "").trim()).map(x => x[1]);
    return f.length ? `Falta poner ${listaNatural(f)}.` : `${a.fin ? `De ${a.hora} a ${a.fin}` : `A las ${a.hora}`}, en ${actaLugar(a.lugar)}.`;
  }
  if (g === "quienes"){ const n = actaPart(a).length; return n ? (n === 1 ? "Firma una persona." : `Firman ${n} personas.`) : "Falta poner quiénes participan."; }
  if (g === "temas"){ const t = String(a.temas || "").replace(/\s+/g, " ").trim(); return t ? (t.length > 90 ? t.slice(0, 88).replace(/\s+\S*$/, "") + "…" : t) : "Falta poner los temas tratados."; }
  const F = actaFilas(a), n = F.filter(x => !x[1] || !x[2]).length;
  return !F.length ? "Falta poner los acuerdos." : `${F.length === 1 ? "Un acuerdo." : `${F.length} acuerdos.`}${n ? ` ${F.length === 1 ? "Le falta" : n === 1 ? "A uno le falta" : `A ${n} les falta`} el responsable o el plazo.` : ""}`;
}
function actaPintar(a){
  const part = actaPart(a), fin = a.hora && a.fin && a.fin <= a.hora;
  $("acta-hoja").innerHTML = `<h3 class="sal-t" tabindex="-1">${esc(actaTipo(a))}</h3><p class="sal-cu">${esc(actaDia(a))}.</p>${fin ? '<p class="sal-av">La hora de cierre es anterior a la de comienzo.</p>' : ""}
    <div class="acta-pag"><p>${esc(actaInicio(a)).replace(/_{2,}/g, '<i class="acta-h"><span class="sr-only">(falta completar)</span></i>')}</p>
      <ul class="acta-fi" aria-label="Quiénes firman">${(part.length ? part : ["", ""]).map(p => `<li>${esc(nombreFirma(p) || "Firma")}</li>`).join("")}</ul></div>`;
  ACTA_GRUPOS.forEach(([g]) => { const x = $(`acta-r-${g}`); if (x) x.textContent = actaResumen(a, g); });
  $("acta-gente").innerHTML = part.map(p => `<option value="${esc(nombreFirma(p))}"></option>`).join("");
}
function htmlActaGrupo(a, g){
  const c = (k, l, t, x) => `<div class="f${x || ""}"><label for="acta-${k}">${l}</label><input id="acta-${k}" type="${t}" data-actak="${k}" value="${esc((k === "escuela" ? actaEscuela(a) : a[k]) || "")}"${k === "escuela" ? ' list="acta-esc"' : ""}></div>`;
  const ta = (k, l, h) => `<div class="f full"><label for="acta-${k}">${l}</label><textarea id="acta-${k}" rows="3" data-actak="${k}" data-mic${h ? ` aria-describedby="acta-${k}-h"` : ""}>${esc(a[k] || "")}</textarea>${h ? `<small class="hint" id="acta-${k}-h">${h}</small>` : ""}</div>`;
  if (g === "cuando") return `<div class="f full"><label for="acta-tipo">Tipo de reunión</label><select id="acta-tipo" data-actak="tipo">${TIPOS_ACTA.map(x => `<option${a.tipo === x ? " selected" : ""}>${x}</option>`).join("")}</select></div>${c("fecha", "Fecha", "date")}${c("hora", "Hora de comienzo", "time")}${c("fin", "Hora de cierre", "time")}${c("lugar", "Lugar", "text", " full")}${c("escuela", "Escuela", "text", " full")}
    <datalist id="acta-esc">${[...new Set(cursosVigentes().map(x => x.escuela).filter(Boolean))].map(x => `<option value="${esc(x)}"></option>`).join("")}</datalist>`;
  if (g === "quienes") return ta("part", "Participantes", "Una persona por renglón, con su rol entre paréntesis: docente, madre, directora.");
  if (g === "temas") return ta("temas", "Qué se trató") + ta("obs", "Observaciones (optativo)");
  return `<div class="f full"><div id="acta-acs"></div><datalist id="acta-gente"></datalist><button type="button" class="btn btn-sm" id="acta-mas">Agregar otro acuerdo</button></div>`;
}
function renderActas(){
  const l = leerLista(ACTAS_KEY, []), a = actaActual();
  actaSel = a ? a.id : "";
  $("acta-vacio").hidden = !!a; $("acta-cuerpo").hidden = !a;
  if (!a) return;
  $("acta-form").innerHTML = ACTA_GRUPOS.map(([g, n]) => `<li><details class="tra-abre" data-actag="${g}"${ACTAUI.ab[g] ? " open" : ""}><summary><b>${n}</b><small id="acta-r-${g}"></small></summary><div class="tra-mas cfg-grid">${htmlActaGrupo(a, g)}</div></details></li>`).join("");
  const o = l.filter(x => x.id !== a.id).sort((x, y) => (y.fecha || "9").localeCompare(x.fecha || "9")), v = ACTAUI.todas ? o : o.slice(0, 6);
  $("acta-otras").innerHTML = o.length ? `<h3 class="ent-h">Otras actas</h3><ul class="tra-filas">${v.map(x => { const n = actaPart(x).map(p => nombreNatural(nombreFirma(p))); return `<li><button type="button" class="tra-fila" data-actaver="${esc(x.id)}"><b>${esc(actaTipo(x))}</b><small>${esc(actaDia(x))}${n.length ? `, con ${esc(n.length > 3 ? `${n.slice(0, 2).join(", ")} y ${n.length - 2} personas más` : listaNatural(n))}` : ""}</small></button></li>`; }).join("")}</ul>${o.length > v.length ? `<button type="button" class="linkbtn" id="acta-todas">Ver las ${o.length} actas</button>` : ""}` : "";
  pintarAcuerdos(actaFilas(a)); actaPintar(a);
  requestAnimationFrame(() => { growAll($("acta-form")); ponerMics($("acta-form")); });
}
/* «Gómez, Ana (docente)» firma «Gómez, Ana»; «Ana Ruiz, directora» firma «Ana Ruiz» */
function nombreFirma(p){
  const [n, s] = String(p).split(/\s*[(:]|\s+[—–-]\s+/)[0].split(",").map(x => x.trim());
  return s && /^[A-ZÁÉÍÓÚÑ]/.test(s) ? `${n}, ${s}` : n || "";
}
/* acuerdo — responsable — plazo; los guiones de más son parte del acuerdo */
function partesAcuerdo(x){
  let p = x.split(/\s+[—–](?=\s|$)/), u = " — "; if (p.length < 2){ p = x.split(/\s+-\s+/); u = " - "; }
  p = p.map(y => y.trim());
  if (p.length > 3) p = [p.slice(0, -2).join(u), ...p.slice(-2)];
  return [p[0] === "…" ? "" : p[0] || "", p[1] || "", p[2] || ""];
}
function modeloActaReunionBase(a){
  const part = itemsLista(a.part || ""), acu = itemsLista(a.acuerdos || "").map(partesAcuerdo);
  return {inst:actaEscuela(a), titulo:"Acta de reunión", subtitulo:a.tipo === "Otra" ? "" : a.tipo || "", faltaSub:"Tipo",
    datos:[["Fecha", a.fecha ? fechaCortaIso(a.fecha) : ""], ["Hora", [a.hora, a.fin].filter(Boolean).join(" a ")], ["Lugar", a.lugar]],
    secs:[{h:"Participantes", body:part.length ? toList(part) : "", falta:"Completar"}, {h:"Temas tratados", body:a.temas, falta:"Completar"},
      acu.length ? {h:"Acuerdos", tableOnly:true, table:{head:["Acuerdo", "Responsable", "Plazo"], w:[5000, 2400, 1670], rows:acu}} : {h:"Acuerdos", body:"", falta:"Completar"},
      ...(a.obs ? [{h:"Observaciones", body:a.obs}] : [])],
    firmas:(part.length ? part : ["", ""]).map(p => ["", nombreFirma(p) || "Firma"])};
}

/* ---------- PPI: registro de apoyos aplicados en clase ---------- */
/* Lo que se está por registrar queda en memoria hasta guardarlo */
var PRUI = {id:"", f:"", ap:[], r:"", o:"", ed:"", ab:{}};
const PR_RES = [["si", "Le sirvió"], ["medio", "A medias"], ["no", "No alcanzó"]];
const prRes = k => (PR_RES.find(x => x[0] === k) || ["", ""])[1];
const ppiRegs = p => (Array.isArray(p.reg) ? p.reg : []).filter(x => x && /^20\d\d-\d\d-\d\d$/.test(x.f || "")).slice().sort((a, b) => b.f.localeCompare(a.f));
const ppiOps = p => [...new Set([...(p.config || []), ...itemsLista(p.v.ajustes || "")])];
/* Hasta la versión 242 los apoyos largos se guardaban cortados, con «…» */
const ppiApoyos = (p, x) => { const O = ppiOps(p); return [...new Set((x.ap || []).map(a => /…$/.test(a) ? O.find(o => o.startsWith(a.slice(0, -1))) || a : a))]; };
function ppiCorto(t, todos){
  if (t.length <= 52) return t;
  const c = t.split(/[,:;(.]/)[0].trim(), s = c.length >= 12 && c.length <= 52 ? c : t.slice(0, 50).replace(/\s+\S*$/, "") + "…";
  return todos.some(o => o !== t && o.startsWith(s.replace(/…$/, ""))) ? t : s;
}
function prLimpiar(p){ Object.assign(PRUI, {id:p ? p.id : "", f:hoyIso(), ap:[], r:"", o:"", ed:""}); }
function htmlPRGrilla(p, R){
  const C = R.slice(0, 6).reverse(), O = ppiOps(p), cuenta = new Map();
  R.forEach(x => ppiApoyos(p, x).forEach(a => cuenta.set(a, (cuenta.get(a) || 0) + 1)));
  const vieja = i => i < C.length - 4 ? ' class="pr-v"' : ""; /* en pantallas angostas entran cuatro */
  const F = [...new Set([...O, ...C.flatMap(x => ppiApoyos(p, x))])].sort((a, b) => (cuenta.get(b) || 0) - (cuenta.get(a) || 0));
  return `<h3 class="ent-h">Qué apoyos se usan</h3><table class="pr-g"><caption class="sr-only">Apoyos usados en los últimos registros y cómo resultó cada clase</caption>
    <thead><tr><td></td>${C.map((x, i) => { const d = fechaDe(x.f); return `<th scope="col"${vieja(i)}>${d.getDate()}/${d.getMonth() + 1}</th>`; }).join("")}</tr></thead>
    <tbody>${F.map(a => { const n = cuenta.get(a) || 0; return `<tr${n ? "" : ' class="pr-0"'}><th scope="row">${esc(ppiCorto(a, F))}<small>${n ? `${n} ${n === 1 ? "vez" : "veces"}` : "Sin usar todavía"}</small></th>${C.map((x, i) => ppiApoyos(p, x).includes(a) ? `<td${vieja(i)}><i class="pr-m pr-${prRes(x.r) ? x.r : "s"}"></i><span class="sr-only">${esc(prRes(x.r) || "Se usó")}</span></td>` : `<td${vieja(i)}></td>`).join("")}</tr>`; }).join("")}</tbody></table>
    <p class="pr-ref" aria-hidden="true">${PR_RES.map(([k, t]) => `<span><i class="pr-m pr-${k}"></i>${t}</span>`).join("")}<span><i class="pr-m pr-s"></i>Sin anotar</span></p>`;
}
function renderPPIReg(){
  const box = $("ppi-reg"), p = ppiActual();
  if (!box || !p){ if (box) box.innerHTML = ""; return; }
  if (PRUI.id !== p.id) prLimpiar(p);
  const R = ppiRegs(p), O = [...new Set([...ppiOps(p), ...PRUI.ap])], ab = PRUI.ab.reg == null ? true : PRUI.ab.reg;
  PRUI.ops = O;
  box.innerHTML = `<details class="tra-abre pr-alta" data-ppig="reg"${ab ? " open" : ""}><summary><b>${PRUI.ed ? "Corregir un registro" : "Registrar los apoyos de una clase"}</b><small>${R.length ? `Último registro: ${diaCorto(fechaDe(R[0].f))}.` : "Todavía no hay registros."}</small></summary><div class="tra-mas">
    ${O.length ? `<div class="f"><span class="lbl" id="pr-ap-l">Qué apoyos usaste</span><div class="chips chips-row" role="group" aria-labelledby="pr-ap-l">${O.map((o, i) => `<button type="button" class="chip chip-sm" data-preg="${i}" aria-pressed="${PRUI.ap.includes(o)}">${esc(ppiCorto(o, O))}</button>`).join("")}</div></div>` : `<p class="hint">Para elegirlos acá, cargá antes los apoyos en «Propuesta curricular».</p>`}
    <div class="f"><span class="lbl" id="pr-r-l">Cómo resultó</span><div class="pr-op" role="group" aria-labelledby="pr-r-l">${PR_RES.map(([k, t]) => `<button type="button" class="btn btn-sm" data-prres="${k}" aria-pressed="${PRUI.r === k}"><i class="pr-m pr-${k}" aria-hidden="true"></i>${t}</button>`).join("")}</div></div>
    <div class="f"><label for="pr-o">Qué pasó (optativo)</label><textarea id="pr-o" rows="2" data-mic>${esc(PRUI.o)}</textarea></div>
    <div class="f pr-fe"><label for="pr-f">Fecha</label><input type="date" id="pr-f" max="${hoyIso()}" value="${esc(PRUI.f)}"></div>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" id="pr-add">${PRUI.ed ? "Guardar los cambios" : "Registrar"}</button>${PRUI.ed ? '<button type="button" class="btn btn-sm" id="pr-no">Cancelar</button>' : ""}</div></div></details>
    ${R.length ? `${htmlPRGrilla(p, R)}
    <details class="tra-abre pr-todos" data-ppig="todos"${PRUI.ab.todos ? " open" : ""}><summary><b>${R.length === 1 ? "Ver el registro" : `Ver los ${R.length} registros`}</b></summary><div class="tra-mas"><ul class="pr-l">${R.map(x => { const f = diaCorto(fechaDe(x.f)); return `<li><b>${esc(f)}${prRes(x.r) ? `. ${prRes(x.r)}` : ""}</b>${x.ap && x.ap.length ? `<p>${esc(ppiApoyos(p, x).join("; ").replace(/\.$/, ""))}.</p>` : ""}${x.o ? `<p>${esc(x.o)}</p>` : ""}<div class="cur-bar"><button type="button" class="linkbtn" data-pregver="${esc(x.id)}" aria-label="Corregir el registro del ${esc(f)}">Corregir</button><button type="button" class="linkbtn lib-del" data-pregdel="${esc(x.id)}" aria-label="Borrar el registro del ${esc(f)}">Borrar</button></div></li>`; }).join("")}</ul></div></details>
    <div class="cur-bar"><button type="button" class="btn btn-sm" id="pr-doc">Descargar el registro (Word)</button></div>` : ""}`;
  growAll(box); ponerMics(box);
}
function modeloPPIReg(p){
  const reg = ppiRegs(p).reverse(), m = new Map();
  reg.forEach(x => ppiApoyos(p, x).forEach(a => { const c = m.get(a) || {n:0, si:0, medio:0, no:0}; c.n++; if (prRes(x.r)) c[x.r]++; m.set(a, c); }));
  const conRes = reg.some(x => prRes(x.r)), F = [...m].sort((a, b) => b[1].n - a[1].n), sin = ppiOps(p).filter(a => !m.has(a));
  const res = !F.length ? [] : [{h:"Resumen por apoyo", tableOnly:true, table:conRes ? {head:["Apoyo", "Clases", "Le sirvió", "A medias", "No alcanzó"], w:[4270, 1100, 1200, 1200, 1300], rows:F.map(([a, c]) => [a, ...[c.n, c.si, c.medio, c.no].map(String)])} : {head:["Apoyo", "Clases en que se usó"], w:[6570, 2500], rows:F.map(([a, c]) => [a, String(c.n)])}},
    ...(conRes || sin.length ? [{h:"", sinH:true, body:[conRes ? "El resultado es el de toda la clase, no el de cada apoyo por separado." : "", sin.length ? `Todavía sin usar: ${sin.map(x => lcFirst(sinPunto(x))).join("; ")}.` : ""].filter(Boolean).join("\n")}] : [])];
  return {inst:p.v.escuela, titulo:"Registro de apoyos aplicados", subtitulo:p.v.est ? `Estudiante: ${p.v.est}` : "", faltaSub:"Estudiante", datos:[["Año y división", p.v.curso], ["Docente de apoyo", p.v.apoyo], ["Período", reg.length ? [...new Set([reg[0].f, reg[reg.length - 1].f])].map(fechaCortaIso).join(" al ") : ""]],
    secs:[...res, {h:"Registro", tableOnly:true, table:{head:["Fecha", "Apoyos aplicados", "Cómo resultó"], w:[1300, 4000, 3770], rows:reg.map(x => [fechaCortaIso(x.f), ppiApoyos(p, x).map(sinPunto).join("; "), [prRes(x.r) ? `${prRes(x.r)}.` : "", x.o || ""].filter(Boolean).join(" ")])}}], firmas:[["", "Docente"], ["", "Docente de apoyo a la inclusión"]]};
}

/* ---------- Mi legajo docente ---------- */
const LEG_KEY = "planificador-legajo-v1";
const LIC_TODAS = "Todas mis escuelas";
const LEG = {
  titulos:{t:"Títulos", campos:[["titulo", "Título", "in"], ["inst", "Institución", "in"], ["anio", "Año de egreso", "in"], ["registro", "Registro o legalización", "in"]]},
  cursos:{t:"Capacitaciones", campos:[["nombre", "Curso o capacitación", "in"], ["inst", "Institución", "in"], ["horas", "Horas", "num"], ["puntaje", "Puntaje", "num"], ["fecha", "Fecha de aprobación", "date"], ["norma", "Resolución que lo aprueba", "in"], ["vence", "Vence", "date"]]},
  cargos:{t:"Cargos y horas", campos:[["escuela", "Escuela", "in"], ["cargo", "Cargo o espacio curricular", "in"], ["horas", "Horas cátedra", "num"], ["revista", "Situación de revista", "sel", ["Titular", "Interino", "Suplente"]], ["alta", "Alta", "date"], ["baja", "Baja", "date"]]},
  licencias:{t:"Licencias", campos:[["tipo", "Tipo de licencia", "in"], ["desde", "Desde", "date"], ["hasta", "Hasta", "date"], ["articulo", "Artículo o norma", "in"], ["estado", "Estado", "sel", ["Pedida", "Otorgada", "Rechazada"]]]},
  constancias:{t:"Constancias", campos:[["que", "Constancia", "in"], ["para", "Para qué", "in"], ["pedida", "Pedida", "date"], ["entregada", "Entregada", "date"], ["vence", "Vence", "date"]]}
};
let legTab = "titulos";
const LEG_UNO = {titulos:"un título", cursos:"una capacitación", cargos:"un cargo", licencias:"una licencia", constancias:"una constancia", junta:"una materia", juntaf:"una fecha"};
let LEG_ABRE = ""; /* sección con el formulario abierto, para cargar varios seguidos */
/* Una fecha de fin anterior al comienzo */
function legFechasMal(o){
  const P = [["alta", "baja", "La baja no puede ser anterior al alta."], ["desde", "hasta", "«Hasta» no puede ser anterior a «Desde»."], ["pedida", "entregada", "La entrega no puede ser anterior al pedido."]].find(([a, b]) => o[a] && o[b] && o[b] < o[a]);
  return P ? P[2] : "";
}
/* Lo que se borra del legajo y venía de «Mis cursos» o de «Cargos disponibles» se puede volver a pasar */
function legSoltar(L, x){
  if (legTab === "cursos") (L.capInt || []).forEach(y => { if (y.legajo === x.id || (y.legajo === true && y.n === x.nombre)) y.legajo = false; });
  if (legTab === "cargos"){
    const j = juntaLeer(); let n = 0;
    Object.values(j.seg || {}).forEach(s => { const q = s.snap || {}; if (s.legajo === x.id || (s.legajo === true && (q.escOficial || q.escuela || "") === x.escuela && (q.materia || q.cargo || "") === x.cargo)){ s.legajo = false; n++; } });
    if (n) juntaGuardar(j);
  }
}
function renderLegajoV120(){
  if (legTab === "licencias") LEG.licencias.campos.find(x => x[0] === "escuela")[3] = [LIC_TODAS, ...deEscuelas()];
  const L = leerLista(LEG_KEY, {}), sch = LEG[legTab], lista = L[legTab] || [];
  document.querySelectorAll('[data-tabs="leg"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === legTab)));
  const celda = (x, [k, , t]) => t === "date" ? (x[k] ? fechaCortaIso(x[k]) : "") : esc(t === "num" ? String(x[k] || "").replace(".", ",") : x[k] || "");
  const tot = legTab === "cargos" ? `<p class="hint">Total: ${legCargosActivos(L).reduce((s, x) => s + (+x.horas || 0), 0)} horas cátedra activas.</p>` : legTab === "cursos" ? `<p class="hint">Puntaje acumulado: ${coma(lista.reduce((s, x) => s + (+String(x.puntaje || 0).replace(",", ".") || 0), 0))}. Horas: ${lista.reduce((s, x) => s + (+x.horas || 0), 0)}.</p>` : "";
  const uno = LEG_UNO[legTab] || "un registro", abre = !lista.length || LEG_EDIT || LEG_ABRE === legTab;
  $("leg-panel").innerHTML = `<details class="cur-sub leg-form"${abre ? " open" : ""}><summary>${LEG_EDIT ? "Editar" : "Agregar"} ${uno}</summary><div class="cfg-grid">${sch.campos.map(([k, l, t, ops]) => `<div class="f"><label for="lg-${k}">${l}</label>${t === "sel" ? `<select id="lg-${k}">${ops.map(o => `<option>${o}</option>`).join("")}</select>` : `<input id="lg-${k}" type="${t === "date" ? "date" : t === "num" ? "number" : "text"}"${t === "num" ? ' step="any" min="0"' : ""}>`}</div>`).join("")}</div>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" id="lg-add">Agregar</button></div></details>
    ${lista.length ? `<div class="seg-wrap leg-rec"><table class="seg-t"><thead><tr>${sch.campos.map(([, l]) => `<th>${l}</th>`).join("")}<th><span class="sr-only">Editar o borrar</span></th></tr></thead><tbody>${lista.map(x => `<tr>${sch.campos.map(c => `<td data-l="${esc(c[1])}">${celda(x, c)}</td>`).join("")}<td><button type="button" class="linkbtn" data-legdel="${esc(x.id)}" aria-label="Borrar: ${esc(String(x[sch.campos[0][0]] || "").slice(0, 60))}">Borrar</button></td></tr>`).join("")}</tbody></table></div>${tot}` : ""}`;
  legajoExtra();
}
function avisosLegajoV115(){
  const L = leerLista(LEG_KEY, {}), hoy = hoyIso(), d = new Date(); d.setDate(d.getDate() + 60); const lim = isoDe(d), av = [];
  (L.cursos || []).forEach(x => { if (x.vence && x.vence >= hoy && x.vence <= lim) av.push({f:x.vence, t:`La capacitación «${x.nombre}» vence el ${fechaCortaIso(x.vence)}.`, act:"legajo"}); });
  (L.constancias || []).forEach(x => { if (x.vence && x.vence >= hoy && x.vence <= lim) av.push({f:x.vence, t:`La constancia «${x.que}» vence el ${fechaCortaIso(x.vence)}.`, act:"legajo"}); if (x.pedida && !x.entregada) av.push({f:"5", t:`Constancia pendiente: ${x.que}.`, act:"legajo"}); });
  try { av.push(...avisosLicencias()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisosCapac(), ...avisoEstacion()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisosCarpeta()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisosAula22()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisoMemoria()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisosGD()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisosAusencia()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisosMuestra(), ...avisosDiasEsc()); } catch (e) { logSilencioso(e); }
  return av;
}
function modeloLegajoV121(){
  const L = leerLista(LEG_KEY, {});
  return {inst:val("docente") || "Documento personal", titulo:"Legajo docente", subtitulo:val("docente") || "", faltaSub:"Docente", datos:[["Docente", val("docente")], ["Actualizado", fechaCortaIso(hoyIso())]],
    secs:Object.entries(LEG).map(([k, s]) => (L[k] || []).length ? {h:s.t, tableOnly:true, table:{head:s.campos.map(c => c[1]), rows:L[k].map(x => s.campos.map(([kk, , t]) => t === "date" ? (x[kk] ? fechaCortaIso(x[kk]) : "") : t === "num" ? String(x[kk] || "").replace(".", ",") : String(x[kk] || "")))}} : {h:s.t, body:"", falta:"Sin datos cargados"}), firmas:null};
}

