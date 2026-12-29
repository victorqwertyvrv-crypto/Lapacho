/* ============================================================
   Versión 40.1: el ID de cliente de Google se revisa antes de usarlo
   ============================================================ */
const GD_ID_RE = /^\d{6,}-[a-z0-9_-]+\.apps\.googleusercontent\.com$/i;
const gdLimpiarId = id => String(id || "").trim().replace(/^["'«“]+|["'»”]+$/g, "").trim();
function gdIdValido(id){ return GD_ID_RE.test(gdLimpiarId(id)); }
function gdDisponible(){
  const d = gdDisponibleBase();
  if (!d.ok) return d;
  const c = gdCfg();
  if (!c.forzar && !gdIdValido(c.clientId)) return {ok:false, motivo:"id"};
  return d;
}
function gdGuardarCfg(){
  const id = gdLimpiarId($("gd-cid").value), key = $("gd-key").value.trim(), app = $("gd-app").value.trim();
  if (id && !gdIdValido(id)){
    const inp = $("gd-cid"); inp.setAttribute("aria-invalid", "true"); inp.focus();
    $("gd-err").textContent = "Ese ID no parece válido: tiene que terminar en .apps.googleusercontent.com. No se guardó.";
    return;
  }
  if (app && !/^\d+$/.test(app)){ $("gd-app").focus(); $("gd-err").textContent = "El número de proyecto lleva solo números. No se guardó."; return; }
  prefSet("gdCfg", {clientId:id, apiKey:key, appId:app});
  renderGD();
  toast(id ? "Configuración guardada en este dispositivo." : "Se borró el ID de cliente de este dispositivo.");
}

/* ============================================================
   Versión 40.2: compartir la copia de seguridad (por ejemplo, a la
   app de Google Drive del celular) y Google Drive oculto mientras no
   haya un ID de cliente válido.
   ============================================================ */
function gdMostrar(){ const c = gdCfg(); return !!c.forzar || gdIdValido(c.clientId); }
function actualizarGDVisible(){ const b = $("btn-gdrive"); if (b) b.hidden = !gdMostrar(); }
function puedeCompartirArchivos(){
  try { return !!(navigator.canShare && window.File && navigator.canShare({files:[new File(["{}"], "copia.txt", {type:"text/plain"})]})); }
  catch (e) { return false; }
}
/* Arma el archivo de la copia (con contraseña si se pidió). Devuelve null si falta algo. */
async function prepararRespaldo(btn, ext){
  if (!modulosElegidos().length){ $("resp-err").textContent = "Marcá al menos una parte en «Qué lleva la copia»."; $("resp-que").open = true; const m = document.querySelector("[data-respmod]"); if (m) m.focus(); return null; }
  rspHecho("");
  if (!(await exigirPIN())) return null;
  const cif = $("resp-cifrar") && $("resp-cifrar").checked;
  let pass = "";
  if (cif){
    pass = $("resp-pass").value; const p2 = $("resp-pass2").value;
    if (pass.length < 8){ $("resp-err").textContent = "Usá una contraseña de al menos 8 caracteres."; $("resp-pass").focus(); return null; }
    if (pass !== p2){ $("resp-err").textContent = "Las dos contraseñas no coinciden."; $("resp-pass2").focus(); return null; }
  }
  $("resp-err").textContent = "";
  const txtBtn = btn.textContent; btn.disabled = true; btn.textContent = cif ? "Cifrando la copia…" : "Armando la copia…";
  try {
    const contenido = await armarContenidoRespaldo($("resp-fotos").checked);
    const cab = {app:"planificador-clases", tipo:"respaldo", version:respVer(contenido.esquema), esquema:contenido.esquema, fecha:new Date().toISOString(), appVersion:LAPACHO_VERSION};
    let o;
    if (cif) o = {...cab, cifrado:true, ...(await cifrarRespaldo(JSON.stringify(contenido), pass))};
    else { const txt = JSON.stringify(contenido); o = {...cab, cifrado:false, integridad:{alg:"SHA-256", valor:await sha256Hex(txt)}, contenido}; }
    const nombre = `copia-lapacho-${hoyIso()}${cif ? "-cifrada" : ""}.${ext}`;
    return {cif, nombre, parcial:!!contenido.modulos, blob:new Blob([JSON.stringify(o)], {type:ext === "txt" ? "text/plain" : "application/json"})};
  } finally { btn.disabled = false; btn.textContent = txtBtn; }
}
function respaldoHecho(parcial){
  /* una copia con solo algunos módulos no cuenta como la copia de la semana */
  if (!parcial){ prefSet("respaldo", Date.now()); rspEstado(); }
  $("resp-pass").value = ""; $("resp-pass2").value = "";
  try { renderTuDia(); espejoGuardar(); } catch (e) { logSilencioso(e); }
}
async function descargarRespaldo(){
  try {
    const r = await prepararRespaldo($("resp-bajar"), "json"); if (!r) return;
    if ((await guardarArchivo(r.nombre, r.blob, r.cif ? "Copia cifrada descargada. Sin la contraseña no se puede abrir: anotala en un lugar seguro." : "Copia descargada. Guardala en tu Drive o en el celular.")) === false) return;
    respaldoHecho(r.parcial); rspAviso(r, "Copia descargada");
  } catch (e) { registrarError("descargarRespaldo", e); toast("No se pudo armar la copia. Quedó anotado en Ajustes › Diagnóstico."); }
}
async function compartirRespaldo(){
  try {
    /* Android solo deja compartir algunos tipos de archivo: la copia va como .txt (por dentro es la misma) */
    const r = await prepararRespaldo($("resp-compartir"), "txt"); if (!r) return;
    const file = new File([r.blob], r.nombre, {type:"text/plain"});
    if (!(navigator.canShare && navigator.canShare({files:[file]}))){
      if ((await guardarArchivo(r.nombre, r.blob, "Este navegador no deja compartir archivos: la copia se descargó. Subila a Drive desde la app de Drive.")) === false) return;
      respaldoHecho(r.parcial); rspAviso(r, "Copia descargada"); return;
    }
    RSP.lista = {...r, file};
    await rspCompartirLista();
  } catch (e) { registrarError("compartirRespaldo", e); toast("No se pudo compartir la copia. Probá con «Descargar la copia»."); }
}
function prepararDialogoRespaldo(){
  const b = $("resp-compartir"); if (!b) return;
  const si = puedeCompartirArchivos();
  b.hidden = !si;
  b.classList.toggle("btn-primary", si);
  $("resp-bajar").classList.toggle("btn-primary", !si);
  $("resp-comp-h").hidden = !si;
}
function init41(){
  try {
    actualizarGDVisible();
    $("resp-compartir").addEventListener("click", compartirRespaldo);
    $("btn-respaldo").addEventListener("click", () => setTimeout(prepararDialogoRespaldo, 0));
    prepararDialogoRespaldo();
  } catch (e) { registrarError("init41", e, "aviso"); }
}

/* ============================================================
   Versión 40.3: en la aplicación instalada no se ofrece descargar el
   planificador como archivo HTML (ya funciona sin internet).
   ============================================================ */
function esAppInstalada(){
  try { return matchMedia("(display-mode: standalone)").matches || (/^https?:$/.test(location.protocol) && !/claude/.test(location.hostname) && window.top === window); }
  catch (e) { logSilencioso(e); return false; }
}
function ocultarHtmlEnApp(){
  if (!esAppInstalada()) return;
  const b = $("btn-offline"); if (b) b.hidden = true;
  const r = $("resp-offline"), sec = r && r.closest("section"); if (sec) sec.hidden = true;
  document.querySelectorAll(".faq summary").forEach(s => { if (/Funciona sin internet/.test(s.textContent)){ const p = s.parentElement.querySelector("p"); if (p) p.textContent = "Sí. La aplicación instalada funciona sin conexión: planificar, Mi curso, Word, PDF, las copias de seguridad y la lectura de fotos. Cuando vuelve la señal, toma sola la versión más nueva."; } });
}
function init42(){ try { ocultarHtmlEnApp(); } catch (e) { registrarError("init42", e, "aviso"); } }

/* ============================================================
   Versión 41: licencias con feriados.
   Cuenta los días como dice la norma (corridos u hábiles), salta los
   feriados cuando corresponde, dice qué día se vuelve y, en las licencias
   que el docente puede ubicar, busca las fechas que dan más días seguidos
   sin ir a la escuela. Fuentes: Decreto 505/14 (régimen docente), Ley 9056
   (estatuto de la administración pública, a confirmar para docentes) y el
   calendario de feriados cargado en CAL.
   ============================================================ */
const LIC_OTRAS_G = "Otras normas (confirmar si alcanzan a docentes)";
const LIC_OTRAS = [
  {id:"femenino", g:LIC_OTRAS_G, n:"Día femenino", art:"Ley 9056 (art. 27 inc. 9, Ley 5473)", tope:12, mes:1, u:"dias", per:"anio", goce:"A confirmar", conf:true, nota:"Un día por mes para el personal femenino de la administración pública provincial (Ley 5473). El régimen docente (Decreto 505/14) no lo incluye: antes de usarlo, confirmá en la dirección de tu escuela o en Recursos Humanos del Ministerio si alcanza al personal docente."},
  {id:"gineco", g:LIC_OTRAS_G, n:"Estudios ginecológicos preventivos", art:"Ley 9056 (art. 27 inc. 10, Ley 5473)", tope:2, u:"corridos", per:"anio", goce:"A confirmar", conf:true, nota:"Dos días consecutivos por año para Papanicolau, mamografía y otros estudios; en grupos de riesgo, dos días cada seis meses. No se acumulan. Es de la Ley 5473 (administración pública): confirmá si alcanza al personal docente."},
  {id:"violencia", g:LIC_OTRAS_G, n:"Violencia de género", art:"Ley 9056 (art. 27 inc. 11) y Ley 8981", u:"corridos", per:"caso", goce:"A confirmar", conf:true, nota:"Licencia según la Ley 8981, que puede prorrogarse. Si estás atravesando una situación de violencia, la línea 144 atiende gratis, las 24 horas, en todo el país."}
];
/* Licencias cuya fecha elige el docente: se buscan las mejores fechas */
const LIC_MOV = ["asuntos", "sangre", "particulares", "femenino", "gineco"];
const LIC_FER_FUENTE = "Feriados nacionales 2026 (BCRA, Com. «C» 101352) y 2027 (Ley 27.399, provisorio), 24 de septiembre provincial, y calendario escolar 2026 del Ministerio de Educación de Tucumán";
try { const op = LEG.licencias.campos[0][3]; LIC_OTRAS.forEach(l => { if (!op.includes(l.n)) op.splice(op.length - 1, 0, l.n); }); } catch (e) { logSilencioso(e); }

const LC = {id:"", r:null, mes:""}; /* mes: el primero que se ve en el almanaque; vacío, el de la licencia */
const licTodas = () => [...LICENCIAS, ...LIC_OTRAS];
const licPorId = id => licTodas().find(l => l.id === id) || null;
const lcMas = (iso, n) => { const d = fechaDe(iso); d.setDate(d.getDate() + n); return isoDe(d); };
const lcDia = iso => diaCorto(fechaDe(iso));
function lcFeriadoBase(iso){ const c = CAL[+iso.slice(0, 4)]; return (c && c.feriados && c.feriados[iso]) || ""; }
function lcReceso(iso){ const c = CAL[+iso.slice(0, 4)]; return !!(c && c.receso && iso >= c.receso[0] && iso <= c.receso[1]); }
const lcFinde = d => d.getDay() === 0 || d.getDay() === 6;
const lcHabil = d => !lcFinde(d) && !lcFeriado(isoDe(d));
/* Sin ir a la escuela: fin de semana, feriado o receso invernal */
const lcJuevesSanto = iso => /Viernes Santo/.test(lcFeriado(lcMas(iso, 1)));
/* Con «contar mi horario», los días de semana sin clases también son libres */
const lcSinClase = d => !!(LC.hor && !lcFinde(d) && !LC.hor.has(d.getDay()));
const lcLibre = iso => { const d = fechaDe(iso); return lcFinde(d) || !!lcFeriado(iso) || lcReceso(iso) || lcSinClase(d); };
function lcAnticipacion(l){ const m = /con (\d+) días de anticipación/.exec(l.nota || ""); return m ? +m[1] : 0; }
const lcSaldoVisible = () => !leerPref().pin || pinOk;
function lcRegistradas(l){
  if (!lcSaldoVisible()) return [];
  const L = leerLista(LEG_KEY, {});
  return (L.licencias || []).filter(x => x.estado !== "Rechazada" && x.desde && (norm(x.tipo || "") === norm(l.n) || ((licDeNombre(x.tipo) || {}).id === l.id && !l.conf)));
}
function lcVersion(l){ return LICENCIAS.includes(l) ? licPara(l, revistaLic()) : l; }

function calcLic(l0, desdeIso, n0, rapido){
  const l = lcVersion(l0), n = Math.max(1, Math.min(400, Math.round(+n0 || 1))), av = [];
  const habil = l.u === "habiles" || l.u === "dias";
  let ini = desdeIso;
  if (habil){ for (let k = 0; k < 40 && !lcHabil(fechaDe(ini)); k++) ini = lcMas(ini, 1); }
  const dias = []; let hasta = ini;
  if (habil){
    const d = fechaDe(ini);
    for (let c = 0, g = 0; c < n && g < 800; g++){ const iso = isoDe(d); if (lcHabil(d)){ c++; hasta = iso; dias.push({iso, k:"lic"}); } else dias.push({iso, k:lcFeriado(iso) ? "fer" : "fin"}); d.setDate(d.getDate() + 1); }
  } else {
    for (let i = 0; i < n; i++){ const iso = lcMas(ini, i), d = fechaDe(iso); dias.push({iso, k:"lic", fer:lcFeriado(iso), fin:lcFinde(d)}); hasta = iso; }
  }
  let bd = ini, bh = hasta;
  for (let k = 0; k < 60 && lcLibre(lcMas(bd, -1)); k++) bd = lcMas(bd, -1);
  for (let k = 0; k < 60 && lcLibre(lcMas(bh, 1)); k++) bh = lcMas(bh, 1);
  const total = Math.round((fechaDe(bh) - fechaDe(bd)) / 864e5) + 1;
  const ocupa = Math.round((fechaDe(hasta) - fechaDe(ini)) / 864e5) + 1;
  const r = {l, n, ini, hasta, regreso:lcMas(bh, 1), dias, bloque:{desde:bd, hasta:bh, total}, ocupa, cuenta:n, avisos:av};
  if (rapido) return r;
  /* Avisos sobre feriados y calendario */
  if (habil && ini !== desdeIso) av.push({k:"info", t:`El ${lcDia(desdeIso)} no es día hábil: la licencia empieza el ${lcDia(ini)}.`});
  if (habil){
    const fs = dias.filter(x => x.k === "fer");
    if (fs.length) av.push({k:"ok", t:`Los feriados no se cuentan en ${U_TXT[l.u]}: ${fs.map(x => `${lcDia(x.iso)} (${lcFeriado(x.iso)})`).join(", ")}. Por eso la licencia termina el ${lcDia(hasta)}.`});
  } else {
    const fs = dias.filter(x => x.fer), libres = dias.filter(x => x.fer || x.fin).length;
    if (fs.length) av.push({k:"alerta", t:`En días corridos los feriados se cuentan como días de licencia: ${fs.map(x => `${lcDia(x.iso)} (${x.fer})`).join(", ")}.`});
    if (lcLibre(ini) && n > 1){ let p = ini; for (let k = 0; k < 60 && lcLibre(p); k++) p = lcMas(p, 1); av.push({k:"alerta", t:`Empieza un día sin clases. Si te corresponde elegir el inicio, empezándola el ${lcDia(p)} no gastás días de licencia en un fin de semana o feriado.`}); }
    else if (libres && n > 2) av.push({k:"info", t:`De los ${n} días, ${libres} caen en fin de semana o feriado.`});
  }
  if (dias.some(x => x.k === "lic" && lcReceso(x.iso))) av.push({k:"info", t:"Parte de la licencia cae en el receso invernal, cuando no hay clases."});
  const anios = [...new Set([ini.slice(0, 4), hasta.slice(0, 4)])];
  anios.forEach(y => { const c = CAL[+y]; if (!c) av.push({k:"alerta", t:`Los feriados de ${y} todavía no están cargados: el cálculo solo descuenta los fines de semana.`}); else if (c.provisorio) av.push({k:"info", t:`Los feriados de ${y} son provisorios: faltan los días no laborables que fija el Gobierno nacional y el calendario escolar.`}); });
  { const c = CAL[+ini.slice(0, 4)]; if (c && ((c.inicio && ini < c.inicio) || (c.fin && hasta > c.fin))) av.push({k:"info", t:"La licencia cae, en todo o en parte, fuera del ciclo lectivo."}); }
  /* Plazos y saldo */
  const hoy = hoyIso(), ant = lcAnticipacion(l);
  if (ant && ini >= hoy){ let lim = lcMas(ini, -ant); for (let k = 0; k < 20 && !lcHabil(fechaDe(lim)); k++) lim = lcMas(lim, -1); av.push(lim < hoy ? {k:"alerta", t:`Hay que pedirla con ${ant} días de anticipación (antes del ${lcDia(lim)}). Consultá en la dirección si todavía se puede.`} : {k:"info", t:`Pedila con ${ant} días de anticipación: a más tardar el ${lcDia(lim)}.`}); }
  const reg = lcRegistradas(l), ya = reg.some(x => x.desde <= ini && finLic(x, l) >= ini);
  if (ya) av.push({k:"ok", t:"Ya la tenés registrada en Mi legajo para esa fecha."});
  let conSaldo = false;
  if (lcSaldoVisible() && LICENCIAS.includes(l0)){
    const s = saldoLicencias(+ini.slice(0, 4)).find(x => x.l.id === l.id);
    if (s && !s.disp) av.push({k:"alerta", t:`Según tu situación de revista (${revistaLic()}), esta licencia es solo para titulares.`});
    else if (s && s.conTope && !ya && diasLicEntre({desde:ini, hasta, dias:n}, l, "0", `${ini.slice(0, 4)}-12-31`) > s.quedan){
      const cu = l.per !== "anio" ? `, contando los últimos ${l.per === "sexenio" ? 6 : 5} años` : ini.slice(0, 4) === String(new Date().getFullYear()) ? " este año" : ` en ${ini.slice(0, 4)}`;
      conSaldo = true; av.push({k:"alerta", t:s.quedan ? `Te ${s.quedan === 1 ? "queda 1 día" : `quedan ${s.quedan} días`} de esta licencia${cu}.` : `Ya usaste todos los días de esta licencia${cu}.`});
    }
  }
  if (l.mes && n > l.mes) av.push({k:"alerta", t:`Es ${l.mes === 1 ? "un día" : `${l.mes} días`} por mes: no se pueden tomar ${n} seguidos.`});
  else if (l.tope && n > l.tope && !conSaldo) av.push({k:"alerta", t:`Te pasás del tope: son ${l.tope} ${l.tope === 1 ? "día" : U_TXT[l.u]} ${PER_TXT[l.per]}.`});
  if (l.mes && !ya){ const ym = ini.slice(0, 7), ya = reg.filter(x => x.desde.startsWith(ym)).length; if (ya >= l.mes) av.push({k:"alerta", t:`Ya registraste esta licencia en ${MESES[+ym.slice(5) - 1]}: es una por mes.`}); }
  if (l.id === "sangre"){ const cerca = reg.map(x => x.desde).filter(f => f !== ini && Math.abs(fechaDe(ini) - fechaDe(f)) / 864e5 < 90).sort().pop(); if (cerca) av.push({k:"alerta", t:`Entre una donación y otra tienen que pasar al menos 90 días. Tenés registrada una el ${lcDia(cerca)}.`}); }
  const js = dias.find(x => x.k === "lic" && lcJuevesSanto(x.iso));
  if (js) av.push({k:"alerta", t:`El ${lcDia(js.iso)} es Jueves Santo, día no laborable optativo. Confirmá en tu escuela si hay clases: si no hay, no hace falta pedir licencia.`});
  if (l.conf) av.push({k:"alerta", t:"Esta licencia es del estatuto de la administración pública. Confirmá en tu escuela o en Recursos Humanos si alcanza al personal docente antes de pedirla."});
  return r;
}

/* Fechas que dan más días seguidos sin ir a la escuela */
function mejoresFechas(l0, n, max){
  const l = lcVersion(l0), hoy = hoyIso(), ant = lcAnticipacion(l), reg = lcRegistradas(l);
  const desde = lcMas(hoy, Math.max(1, ant)), cand = [];
  for (let i = 0; i < 366; i++){
    const iso = lcMas(desde, i), d = fechaDe(iso), c = CAL[d.getFullYear()];
    if (!c || !lcHabil(d) || lcLibre(iso)) continue;
    if (c.inicio && iso < c.inicio) continue;
    if (c.fin && iso > c.fin) continue;
    if (!c.inicio && (d.getMonth() < 2 || (d.getMonth() === 11 && d.getDate() > 18))) continue;
    const r = calcLic(l0, iso, n, true), gana = r.bloque.total - r.ocupa;
    if (gana > 0) cand.push({iso, r, gana});
  }
  cand.sort((a, b) => b.r.bloque.total - a.r.bloque.total || a.iso.localeCompare(b.iso));
  const res = [], meses = new Set(reg.map(x => x.desde.slice(0, 7))), otras = lcSaldoVisible() ? (leerLista(LEG_KEY, {}).licencias || []).filter(x => x.estado !== "Rechazada" && x.desde) : [];
  const usados = y => reg.reduce((s, x) => s + diasLicEntre(x, l, `${y}-01-01`, `${y}-12-31`), 0);
  for (const c of cand){
    if (res.length >= (max || 5)) break;
    const b = c.r.bloque;
    if (res.some(x => !(b.hasta < x.r.bloque.desde || b.desde > x.r.bloque.hasta))) continue;
    if (l.mes && meses.has(c.iso.slice(0, 7))) continue;
    if (l.tope && l.per === "anio" && usados(c.iso.slice(0, 4)) + n > l.tope) continue;
    if (l.id === "sangre" && reg.some(x => Math.abs(fechaDe(x.desde) - fechaDe(c.iso)) / 864e5 < 90)) continue;
    if (otras.some(x => x.desde <= c.r.hasta && finLic(x, licDeNombre(x.tipo)) >= c.iso)) continue;
    res.push(c); if (l.mes) meses.add(c.iso.slice(0, 7));
  }
  return res.sort((a, b) => a.iso.localeCompare(b.iso));
}
function lcMotivo(r){
  const fs = [], ini = r.bloque.desde;
  for (let i = 0; i < r.bloque.total; i++){ const iso = lcMas(ini, i), f = lcFeriado(iso); if (f && !fs.includes(f)) fs.push(f); }
  if (lcReceso(r.bloque.desde) || lcReceso(r.bloque.hasta)) fs.push("receso invernal");
  return fs.length ? `Junto con: ${fs.join(", ")}` : "Junto con el fin de semana";
}

/* ---------- Diálogo ---------- */
function lcDefault(l){
  if (l.id === "examen") return 3;
  if (l.u === "dias" || l.mes) return 1;
  if (l.per === "quinquenio" || l.per === "sexenio") return 30;
  if (l.tope && l.per === "anio" && lcSaldoVisible() && LICENCIAS.includes(l)){ const s = saldoLicencias().find(x => x.l.id === l.id); if (s && s.quedan) return Math.min(l.tope, s.quedan); }
  return lcVersion(l).tope || 1;
}
/* Qué es cada día para el almanaque y las tiras */
function lcClase(iso, esLic){
  if (esLic) return "lic";
  const d = fechaDe(iso); return lcFeriado(iso) ? "fer" : lcFinde(d) ? "fin" : lcReceso(iso) ? "rec" : lcSinClase(d) ? "sc" : "lab";
}
/* Los días seguidos sin ir a la escuela, en una fila; el texto de al lado ya los dice */
function lcTira(b, esLic){
  if (b.total > 42) return "";
  let h = ""; for (let i = 0; i < b.total; i++){ const iso = lcMas(b.desde, i), k = lcClase(iso, esLic(iso)); h += `<i class="lc-${k === "lic" || k === "fer" ? k : "fin"}">${fechaDe(iso).getDate()}</i>`; }
  return `<span class="lc-tira" aria-hidden="true">${h}</span>`;
}
const lcMesMas = (ym, n) => { const d = new Date(+ym.slice(0, 4), +ym.slice(5) - 1 + n, 1); return isoDe(d).slice(0, 7); };
function htmlMesLic(ym, r, foco, op){
  const N = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(), lic = new Set(r.dias.filter(x => x.k === "lic").map(x => x.iso)), hoy = hoyIso(), b = r.bloque;
  const pri = (fechaDe(`${ym}-01`).getDay() + 6) % 7, sem = []; let fila = Array(pri).fill("<td></td>");
  const fer = [];
  for (let n = 1; n <= N; n++){
    const iso = `${ym}-${String(n).padStart(2, "0")}`, d = fechaDe(iso), k = lcClase(iso, lic.has(iso)), f = lcFeriado(iso), en = iso >= b.desde && iso <= b.hasta, vu = iso === r.regreso;
    if (f) fer.push(`<li><b>${n}</b> ${esc(cap(f))}</li>`);
    const q = [k === "lic" ? "licencia" : "", f, vu ? "volvés a la escuela" : "", !f && k === "rec" ? "receso" : "", k === "sc" ? "sin clases según tu horario" : "", iso === hoy ? "hoy" : ""].filter(Boolean).join(", ");
    fila.push(`<td class="${en ? "lc-en" : ""}${iso === b.desde ? " lc-a" : ""}${iso === b.hasta ? " lc-z" : ""}"><button type="button" class="lc-n lc-${k}${vu ? " lc-vu" : ""}${iso === hoy ? " lc-hoy" : ""}" data-lcdia="${iso}" tabindex="${iso === foco ? 0 : -1}" aria-label="${esc(`${DIAS_SEM[d.getDay()]} ${n} de ${MESES[d.getMonth()]}${q ? `: ${q}` : ""}`)}">${n}${vu ? "<small>volvés</small>" : ""}</button></td>`);
    if (fila.length === 7){ sem.push(fila); fila = []; }
  }
  if (fila.length) sem.push([...fila, ...Array(7 - fila.length).fill("<td></td>")]);
  return `<div class="lc-mes${op ? " lc-op" : ""}"><table role="grid" aria-label="${esc(`${MESES[+ym.slice(5) - 1]} de ${ym.slice(0, 4)}`)}"><caption>${esc(cap(MESES[+ym.slice(5) - 1]))} ${ym.slice(0, 4)}</caption><thead><tr>${[1, 2, 3, 4, 5, 6, 0].map(d => `<th scope="col" abbr="${esc(DIAS_SEM[d])}">${esc(cap(DIAS_SEM[d]).slice(0, 2))}</th>`).join("")}</tr></thead><tbody>${sem.map(s => `<tr>${s.join("")}</tr>`).join("")}</tbody></table>${fer.length ? `<ul class="lc-fers">${fer.join("")}</ul>` : ""}</div>`;
}
/* Dos meses en la compu; en el celular, el segundo solo si la licencia o la vuelta caen ahí */
function htmlAlmanaque(r){
  const a = LC.mes || r.ini.slice(0, 7), z = lcMesMas(a, 1), ve = iso => iso.slice(0, 7) === a || iso.slice(0, 7) === z;
  const foco = ve(r.ini) ? r.ini : `${a}-01`, op = !LC.mes && r.regreso.slice(0, 7) >= z ? false : r.ini.slice(0, 7) !== z;
  return `<div class="lc-alm"><div class="lc-nav"><button type="button" class="btn btn-sm" data-lcmes="-1">Mes anterior</button><button type="button" class="btn btn-sm" data-lcmes="1">Mes siguiente</button></div>
    <div class="lc-meses">${htmlMesLic(a, r, foco, false)}${htmlMesLic(z, r, foco, op)}</div>
    <p class="lc-ley"><span><i class="lc-lic"></i>Licencia</span><span><i class="lc-fer"></i>Feriado</span><span><i class="lc-fin"></i>Otros días sin ir</span></p>
    <p class="hint">Tocá un día para que la licencia empiece ahí.</p></div>`;
}
/* Mueve el almanaque para que se vea un día y deja el foco en él */
function lcFocoDia(iso){
  const D = $("lc-res"), q = () => D.querySelector(`[data-lcdia="${iso}"]`); let b = q();
  if (!b || !b.offsetParent){ LC.mes = iso.slice(0, 7); renderLicCalc(); b = q(); }
  if (b){ D.querySelectorAll('[data-lcdia][tabindex="0"]').forEach(x => { x.tabIndex = -1; }); b.tabIndex = 0; b.focus(); }
}
function lcTiposLibres(r){
  const t = new Set();
  for (let i = 0; i < r.bloque.total; i++){ const iso = lcMas(r.bloque.desde, i); if (iso >= r.ini && iso <= r.hasta) continue; if (lcFeriado(iso)) t.add("feriado"); else if (lcFinde(fechaDe(iso))) t.add("fin de semana"); else if (lcReceso(iso)) t.add("receso"); else if (lcSinClase(fechaDe(iso))) t.add("días sin clases"); }
  const L = ["fin de semana", "feriado", "receso", "días sin clases"].filter(x => t.has(x));
  return L.length > 1 ? L.slice(0, -1).join(", ") + " y " + L.slice(-1) : L[0] || "días sin clases";
}
function htmlCalcLicBase(r){
  const l = r.l, gana = r.bloque.total - r.ocupa;
  const uno = r.ini === r.hasta;
  const cu = `${r.n} ${r.n === 1 ? (l.u === "corridos" ? "día corrido" : l.u === "habiles" ? "día hábil" : "día") : U_TXT[l.u]}`;
  const av = [...r.avisos.filter(a => a.k === "alerta"), ...r.avisos.filter(a => a.k !== "alerta")];
  return `<div class="lc-out">
    <h3 class="lc-vuelta">Volvés el ${esc(lcDiaA(r.regreso))}</h3>
    <p class="lc-dice">Tu licencia es ${uno ? `el ${esc(lcDiaA(r.ini))}` : `del ${esc(lcDia(r.ini))} al ${esc(lcDiaA(r.hasta))}`} (${cu}).${gana > 0 ? ` Sumando ${lcTiposLibres(r)}, son <b>${r.bloque.total} días seguidos</b> sin ir a la escuela.` : ""}</p>
    ${htmlAlmanaque(r)}
    ${av.length ? `<ul class="lc-av">${av.map(a => `<li class="lc-${esc(a.k)}">${esc(a.t)}</li>`).join("")}</ul>` : ""}
    <p class="hint">${esc(l.art)}, ${esc(lcFirst(l.goce))}. ${esc(l.nota)}</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-lc="reg">Registrar como pedida en Mi legajo</button>${(cdatos().cursos || []).length ? `<button type="button" class="btn btn-sm" data-ausdesde="${esc(r.ini)}" data-aushasta="${esc(r.hasta)}">Dejar actividades para esos días</button>` : ""}</div>
  </div>`;
}
function htmlMejores(l, n){
  if (!LIC_MOV.includes(l.id)) return "";
  const M = mejoresFechas(l, n, 5);
  const intro = l.id === "sangre" ? "La justificación es por el día de la donación, con el certificado del banco de sangre. Si querés que te rinda más, estos días hábiles quedan pegados a un fin de semana largo:" : l.id === "particulares" ? "Es sin goce de haberes. Estas fechas de inicio suman feriados o fines de semana pegados:" : "Tocá una y la ves en el almanaque.";
  if (!M.length) return `<h3 class="lic-h">Mejores fechas</h3><p class="hint">En los próximos meses no hay fechas que sumen feriados a esta licencia.</p>`;
  return `<h3 class="lic-h">Mejores fechas para aprovecharla</h3><p class="hint">${esc(intro)}</p>
    <ul class="lc-mej">${M.map(c => `<li><button type="button" data-lcfecha="${esc(c.iso)}"><b>${esc(lcDiaA(c.iso))}${c.r.hasta !== c.iso ? ` al ${esc(lcDiaA(c.r.hasta))}` : ""}</b><span class="lc-son">${c.r.bloque.total} días seguidos</span>${lcTira(c.r.bloque, iso => c.r.dias.some(x => x.iso === iso && x.k === "lic"))}<small>${esc(lcMotivo(c.r))}${c.r.dias.some(x => x.k === "lic" && lcJuevesSanto(x.iso)) ? ". Es Jueves Santo: confirmá si hay clases ese día" : ""}</small></button></li>`).join("")}</ul>
    <p class="hint">Solo se proponen días de clases dentro del ciclo lectivo. Pedila siempre por los canales formales: la otorga la dirección de tu escuela.</p>`;
}
/* Días de la semana con clases (Mi curso y cargos asignados); null si no hay horario o si el docente no quiere usarlo */
function lcDiasConClase(){ try { const s = new Set(bloquesSemana(juntaLeer()).map(b => b.dia).filter(d => d >= 1 && d <= 5)); return s.size ? s : null; } catch (e) { logSilencioso(e); return null; } }
function lcActualizarHor(){ const s = lcDiasConClase(); LC.hor = s && leerPref().licHor !== false ? s : null; const w = $("lc-horw"); if (w){ w.hidden = !s; $("lc-hor").checked = !!LC.hor; if (s) $("lc-hor-d").textContent = [...s].sort().map(d => DIAS_SEM[d]).join(", "); } return s; }
function renderLicCalc(){
  lcActualizarHor();
  const l = licPorId($("lc-tipo").value); if (!l) return;
  const n = +$("lc-n").value || lcDefault(l);
  let d = $("lc-desde").value; if (d && +d.slice(0, 4) < 2000) return; /* año a medio escribir */
  if (!d){ d = hoyIso(); $("lc-desde").value = d; }
  const r = calcLic(l, d, n); LC.r = r; r.escuela = $("lc-esc-f").hidden || $("lc-esc").value === LIC_TODAS ? "" : $("lc-esc").value; LC.id = l.id;
  $("lc-res").innerHTML = htmlCalcLic(r);
  const voz = $("lc-res").querySelector(".lc-vuelta").textContent + ". " + $("lc-res").querySelector(".lc-dice").textContent; if ($("lc-voz").textContent !== voz) $("lc-voz").textContent = voz;
  $("lc-mej").innerHTML = htmlMejores(l, n);
}
function lcSiguienteHabil(){ let iso = lcMas(hoyIso(), 1); for (let k = 0; k < 40 && lcLibre(iso); k++) iso = lcMas(iso, 1); return iso; }
function abrirLicCalc(id){
  const S = $("lc-tipo"), rev = revistaLic();
  if (!S.options.length){
    const gr = [...new Set(licTodas().map(l => l.g))];
    S.innerHTML = gr.map(g => `<optgroup label="${esc(g)}">${licTodas().filter(l => l.g === g).map(l => `<option value="${esc(l.id)}">${esc(l.n)}${l.soloTit && rev !== "Titular" ? " (solo titulares)" : ""}</option>`).join("")}</optgroup>`).join("");
  }
  const l = licPorId(id || LC.id || "asuntos") || LICENCIAS[0];
  S.value = l.id; $("lc-n").value = lcDefault(l);
  { const E = deEscuelas(), q = $("lc-esc"), v = q.value; $("lc-esc-f").hidden = E.length < 2; q.innerHTML = [LIC_TODAS, ...E].map(x => `<option>${esc(x)}</option>`).join(""); if (E.includes(v)) q.value = v; }
  if (!$("lc-desde").value || $("lc-desde").value < hoyIso()) $("lc-desde").value = lcSiguienteHabil();
  LC.mes = "";
  $("lc-fuente").textContent = `Licencias: Régimen de Licencias, Justificaciones y Franquicias para el personal docente de Tucumán, ${LIC_FUENTE}; las marcadas «a confirmar», Ley 9056. ${LIC_FER_FUENTE}. Datos revisados el 26/10/2026. Es una guía: ante dudas, consultá en la dirección de tu escuela o en Recursos Humanos del Ministerio.`;
  if ($("lc-calc")) lcTab("calc"); else renderLicCalc();
  abrirDialogo("licalc");
}
async function registrarLicCalc(){
  const r = LC.r; if (!r) return;
  if (!(await exigirPIN())) return;
  const l = r.l, L = leerLista(LEG_KEY, {}), op = LEG.licencias.campos[0][3];
  if (lcRegistradas(l).some(x => x.desde <= r.hasta && finLic(x, l) >= r.ini)){ toast("Esa licencia ya está registrada en Mi legajo para esas fechas."); return; }
  L.licencias = [...(L.licencias || []), {id:nuevoIdC("l"), tipo:op.includes(l.n) ? l.n : "Otra", desde:r.ini, hasta:r.hasta, dias:String(r.cuenta), articulo:l.art, estado:"Pedida", ...(r.escuela ? {escuela:r.escuela} : {})}];
  if (!guardarLista(LEG_KEY, L)) return;
  try { if ($("legajo").open) renderLegajo(); renderTuDia(); } catch (e) { logSilencioso(e); }
  renderLicCalc();
  toast(htmlLicHoy() ? "Registrada en «Mi legajo» como pedida. En «Hoy» tenés lo que falta dejar listo." : "Registrada en «Mi legajo» como pedida.");
}
function bindLicCalc(){
  const D = $("licalc"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  $("btn-licalc").addEventListener("click", () => abrirLicCalc());
  $("lc-tipo").addEventListener("change", () => { const l = licPorId($("lc-tipo").value); if (l) $("lc-n").value = lcDefault(l); LC.mes = ""; renderLicCalc(); });
  ["lc-desde", "lc-n"].forEach(id => $(id).addEventListener("input", () => { LC.mes = ""; renderLicCalc(); }));
  $("lc-esc").addEventListener("change", renderLicCalc);
  /* Con el teclado, las flechas recorren los días y Re Pág y Av Pág, los meses */
  $("lc-res").addEventListener("keydown", e => {
    const b = e.target.closest("[data-lcdia]"), iso = b && b.dataset.lcdia, m = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-7, ArrowDown:7}[e.key]; if (!b) return;
    if (m){ e.preventDefault(); lcFocoDia(lcMas(iso, m)); }
    else if (e.key === "PageUp" || e.key === "PageDown"){ e.preventDefault(); const ym = lcMesMas(iso.slice(0, 7), e.key === "PageUp" ? -1 : 1), u = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(); lcFocoDia(`${ym}-${String(Math.min(+iso.slice(8), u)).padStart(2, "0")}`); }
  });
  D.addEventListener("click", e => {
    const f = e.target.closest("[data-lcfecha]");
    if (f){ $("lc-desde").value = f.dataset.lcfecha; LC.mes = ""; renderLicCalc(); $("lc-res").scrollIntoView({block:"start", behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"}); const n = $("lc-res").querySelector(`[data-lcdia="${f.dataset.lcfecha}"]`); if (n) n.focus({preventScroll:true}); return; }
    const di = e.target.closest("[data-lcdia]");
    if (di){ const iso = di.dataset.lcdia, a = D.querySelector("[data-lcdia]").dataset.lcdia.slice(0, 7); $("lc-desde").value = iso; LC.mes = a; renderLicCalc(); lcFocoDia(iso); return; }
    const me = e.target.closest("[data-lcmes]");
    if (me){ LC.mes = lcMesMas(D.querySelector("[data-lcdia]").dataset.lcdia.slice(0, 7), +me.dataset.lcmes); renderLicCalc(); const n = $("lc-res").querySelector(`[data-lcmes="${me.dataset.lcmes}"]`); if (n) n.focus({preventScroll:true}); return; }
    if (e.target.closest('[data-lc="reg"]')) registrarLicCalc();
  });
  document.addEventListener("click", e => { const b = e.target.closest("[data-licalc]"); if (b) abrirLicCalc(b.dataset.licalc || ""); });
}
/* En Mi legajo › Licencias, acceso a la calculadora */
function htmlSaldoLicencias(){
  return `<div class="cp-banner"><button type="button" class="btn btn-sm btn-primary" data-licalc="">Calcular con feriados y ver las mejores fechas</button></div>` + htmlSaldoLicenciasBase();
}
function init43(){ try { bindLicCalc(); } catch (e) { registrarError("init43", e, "aviso"); } }

/* ============================================================
   Versión 41.1: plan de descanso.
   Combina las licencias que el docente puede ubicar (asuntos particulares,
   donación de sangre si va a donar, Día femenino a confirmar) con feriados,
   fines de semana, receso y los días sin clases de su horario, respetando
   los topes: una por mes y cinco por año en asuntos particulares, 90 días
   entre donaciones, anticipación para pedirlas. Se guarda en el legajo
   (entra en la copia de seguridad) y «Tu día» avisa cuándo pedir cada una.
   ============================================================ */
const PLAN_LIC = [
  {id:"asuntos", def:true, sub:"Con goce. Una por mes y hasta 5 por año."},
  {id:"sangre", def:false, sub:"Solo si vas a donar: el día de licencia es el de la donación, con el certificado. Entre una y otra, 90 días."},
  {id:"femenino", def:false, sub:"A confirmar si alcanza a docentes (Ley 9056)."}
];
const PL = {res:null};
/* Fecha con el año cuando no es el año en curso */
const lcDiaA = iso => lcDia(iso) + (iso.slice(0, 4) !== String(new Date().getFullYear()) ? `/${iso.slice(0, 4)}` : "");
function lcLimitePedido(l, iso){
  const ant = lcAnticipacion(l); if (!ant) return iso;
  let lim = lcMas(iso, -ant); for (let k = 0; k < 20 && !lcHabil(fechaDe(lim)); k++) lim = lcMas(lim, -1);
  return lim;
}
function lcEnCiclo(iso){
  const d = fechaDe(iso), c = CAL[d.getFullYear()];
  if (!c) return false;
  if (c.inicio && iso < c.inicio) return false;
  if (c.fin && iso > c.fin) return false;
  if (!c.inicio && (d.getMonth() < 2 || (d.getMonth() === 11 && d.getDate() > 18))) return false;
  return true;
}
function lcBloque(dias){
  let bd = dias[0], bh = dias[dias.length - 1];
  for (let k = 0; k < 60 && lcLibre(lcMas(bd, -1)); k++) bd = lcMas(bd, -1);
  for (let k = 0; k < 60 && lcLibre(lcMas(bh, 1)); k++) bh = lcMas(bh, 1);
  return {desde:bd, hasta:bh, total:Math.round((fechaDe(bh) - fechaDe(bd)) / 864e5) + 1};
}
function planHasta(per){
  const y = new Date().getFullYear(), c = CAL[y];
  if (per === "ciclo"){
    if (c && c.fin && c.fin > hoyIso()) return c.fin;
    const y2 = (c && c.fin) || hoyIso() > `${y}-12-18` ? y + 1 : y, c2 = CAL[y2]; /* terminó este ciclo, o el calendario de este año todavía no salió */
    return (c2 && c2.fin) || `${y2}-12-18`;
  }
  return lcMas(hoyIso(), 365);
}
/* Arma el plan: candidatos de 1 o 2 días de licencia, ordenados por días de descanso por día de licencia */
function armarPlanDescanso(o){
  const hoy = hoyIso(), fin = o.hasta, usar = (o.lics || []).map(licPorId).filter(Boolean);
  if (!usar.length) return {items:[], lic:0, descanso:0};
  const L = lcSaldoVisible() ? leerLista(LEG_KEY, {}) : {};
  const reg = (L.licencias || []).filter(x => x.estado !== "Rechazada" && x.desde);
  const tomadas = []; /* {id, iso} ya registradas o elegidas en el plan */
  usar.forEach(l => reg.filter(x => norm(x.tipo || "") === norm(l.n)).forEach(x => { /* una licencia de varios días ocupa todos sus días */
    let iso = x.desde, q = diasDeLic(x, l) || 1; tomadas.push({id:l.id, iso});
    for (let k = 0; k < 400 && q > 1; k++){ iso = lcMas(iso, 1); if (l.u === "corridos" || lcHabil(fechaDe(iso))){ tomadas.push({id:l.id, iso}); q--; } }
  }));
  const conLic = iso => reg.some(x => x.desde <= iso && finLic(x, licDeNombre(x.tipo)) >= iso);
  const puede = (l, iso, extra) => {
    if (lcLimitePedido(l, iso) < hoy) return false;
    const fs = [...tomadas, ...extra].filter(x => x.id === l.id).map(x => x.iso);
    if (l.mes && fs.filter(f => f.slice(0, 7) === iso.slice(0, 7)).length >= l.mes) return false;
    if (l.tope && l.per === "anio" && fs.filter(f => f.slice(0, 4) === iso.slice(0, 4)).length >= l.tope) return false;
    if (l.id === "sangre" && fs.some(f => Math.abs(fechaDe(f) - fechaDe(iso)) / 864e5 < 90)) return false;
    return true;
  };
  const vaALaEscuela = iso => lcHabil(fechaDe(iso)) && !lcLibre(iso) && lcEnCiclo(iso) && !conLic(iso);
  const cand = [];
  for (let iso = lcMas(hoy, 1); iso <= fin; iso = lcMas(iso, 1)){
    if (!vaALaEscuela(iso)) continue;
    const b1 = lcBloque([iso]);
    if (b1.total >= 3) cand.push({dias:[iso], b:b1});
    let nx = lcMas(iso, 1); for (let k = 0; k < 20 && lcLibre(nx); k++) nx = lcMas(nx, 1);
    if (nx <= fin && vaALaEscuela(nx)){ const b2 = lcBloque([iso, nx]); if (b2.total >= 4) cand.push({dias:[iso, nx], b:b2}); }
  }
  cand.sort((a, b) => b.b.total / b.dias.length - a.b.total / a.dias.length || b.b.total - a.b.total || a.dias[0].localeCompare(b.dias[0]));
  const items = [];
  for (const c of cand){
    if (items.some(x => !(c.b.hasta < x.b.desde || c.b.desde > x.b.hasta))) continue;
    const asig = [];
    for (const iso of c.dias){ const l = usar.find(l => puede(l, iso, asig)); if (!l) break; asig.push({id:l.id, iso}); }
    if (asig.length !== c.dias.length) continue;
    tomadas.push(...asig);
    items.push({dias:c.dias, b:c.b, lic:asig});
  }
  items.sort((a, b) => a.b.desde.localeCompare(b.b.desde));
  return {items, lic:items.reduce((s, x) => s + x.dias.length, 0), descanso:items.reduce((s, x) => s + x.b.total, 0), hasta:fin, lics:usar.map(l => l.id)};
}
function lcMotivoBloque(b){
  const fs = [];
  for (let i = 0; i < b.total; i++){ const iso = lcMas(b.desde, i), f = lcFeriado(iso); if (f && !fs.includes(f)) fs.push(f); }
  if (lcReceso(b.desde) || lcReceso(b.hasta)) fs.push("receso invernal");
  let sc = false; for (let i = 0; i < b.total; i++){ const d = fechaDe(lcMas(b.desde, i)); if (lcSinClase(d) && !lcFeriado(isoDe(d))) sc = true; }
  if (sc) fs.push("días sin clases de tu horario");
  return fs.length ? `Junto con: ${fs.join(", ")}` : "Junto con el fin de semana";
}
function htmlLicItem(x){
  const l = licPorId(x.id), lim = lcLimitePedido(l, x.iso);
  return `<li><b>${esc(l.n)}</b> el ${esc(lcDia(x.iso))}${l.id === "sangre" ? " (el día de la donación)" : lim !== x.iso ? `. Pedila a más tardar el ${esc(lcDia(lim))}` : ""}${l.conf ? ". A confirmar si alcanza a docentes" : ""}${lcJuevesSanto(x.iso) ? ". Es Jueves Santo: confirmá si ese día hay clases" : ""}.</li>`;
}
function htmlPlanResV106(P, guardado){
  if (!P.items.length) return `<p class="hint">En el período elegido no quedan fechas que sumen días de descanso con estas licencias${lcSaldoVisible() ? " y lo que ya registraste" : ""}. Probá con otro período o sumá otra licencia.</p>`;
  const L = lcSaldoVisible() ? leerLista(LEG_KEY, {}) : {}, reg = (L.licencias || []).map(x => x.desde);
  return `<div class="pl-sum">
      <h3 class="lc-vuelta">${P.descanso} días de descanso con ${P.lic} de licencia</h3>
      <p class="hint">Hasta el ${esc(lcDiaA(P.hasta))}.${P.items.some(it => (CAL[+it.b.desde.slice(0, 4)] || {}).provisorio) ? ` Las fechas de ${[...new Set(P.items.filter(it => (CAL[+it.b.desde.slice(0, 4)] || {}).provisorio).map(it => it.b.desde.slice(0, 4)))].join(" y ")} son provisorias: faltan el calendario escolar y los días no laborables que fija el Gobierno.` : ""}${LC.hor ? " Cuenta como libres los días en que no tenés clases según tu horario." : ""}${guardado ? ` Plan guardado el ${esc(fechaCortaIso(guardado))}.` : ""}</p>
    </div>
    <ol class="pl-l">${P.items.map((it, i) => `<li class="pl-it">
      <div class="pl-h"><b>${esc(lcDia(it.b.desde))} al ${esc(lcDiaA(it.b.hasta))}</b><span>${it.b.total} días</span></div>
      ${lcTira(it.b, iso => it.lic.some(x => x.iso === iso))}
      <ul class="pl-lic">${it.lic.map(htmlLicItem).join("")}</ul>
      <small>${esc(lcMotivoBloque(it.b))}</small>
      <div class="pl-act"><button type="button" class="linkbtn" data-plver="${i}">Ver en la calculadora</button>${it.lic.every(x => reg.includes(x.iso)) ? '<span class="pl-ok">Registrada en Mi legajo</span>' : `<button type="button" class="linkbtn" data-plreg="${i}">Registrar como pedida</button>`}</div>
    </li>`).join("")}</ol>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-pl="guardar">${guardado ? "Volver a guardar" : "Guardar el plan y avisarme"}</button><button type="button" class="btn btn-sm" data-pl="ics">Pasar al calendario (.ics)</button></div>
    <p class="hint">Es una guía para organizarte. Cada licencia se pide por los canales formales y la otorga la dirección de tu escuela. Al guardar el plan, «Tu día» te avisa una semana antes del plazo para pedir cada una.</p>`;
}
function planGuardado(){ if (!lcSaldoVisible()) return null; const P = leerLista(LEG_KEY, {}).planDescanso; return P && Array.isArray(P.items) ? P : null; }
function renderPlan(){
  lcActualizarHor();
  const Z = $("lc-plan"), G = planGuardado();
  if (!Z.dataset.ok){
    Z.dataset.ok = "1";
    Z.innerHTML = `<p class="hint">Lapacho busca en qué fechas tus licencias dan más días seguidos de descanso, sin pasarse de los topes ni de lo que ya registraste en Mi legajo.</p>
      <div class="cfg-grid"><div class="f"><label for="pl-per">Período</label><select id="pl-per"><option value="12">Los próximos 12 meses</option><option value="ciclo">Lo que queda del ciclo lectivo</option></select></div></div>
      <fieldset class="cfg-reg pl-lics"><legend>Licencias a usar</legend>${PLAN_LIC.map(p => { const l = licPorId(p.id); return `<label class="cond-check"><input type="checkbox" data-pllic="${esc(p.id)}"${p.def ? " checked" : ""}><span><b>${esc(l.n)}</b><small>${esc(p.sub)}</small></span></label>`; }).join("")}</fieldset>
      <div class="cur-bar"><button type="button" class="btn btn-primary" id="pl-armar">Armar el plan</button></div>
      <div id="pl-res" aria-live="polite"></div>`;
    if (G){ $("pl-per").value = G.per || "12"; Z.querySelectorAll("[data-pllic]").forEach(c => { c.checked = (G.lics || []).includes(c.dataset.pllic); }); }
  }
  if (PL.res) $("pl-res").innerHTML = htmlPlanRes(PL.res, PL.res.guardado);
  else if (G){ PL.res = planDesdeGuardado(G); $("pl-res").innerHTML = htmlPlanRes(PL.res, G.creado); }
}
function planDesdeGuardado(G){
  const items = G.items.filter(it => it.b && it.b.hasta >= hoyIso());
  return {items, lic:items.reduce((s, x) => s + x.dias.length, 0), descanso:items.reduce((s, x) => s + x.b.total, 0), hasta:G.hasta, lics:G.lics, per:G.per, guardado:G.creado};
}
function armarPlanUI(){
  const lics = [...document.querySelectorAll("#lc-plan [data-pllic]:checked")].map(c => c.dataset.pllic);
  if (!lics.length){ toast("Elegí al menos una licencia."); return; }
  const per = $("pl-per").value;
  PL.res = {...armarPlanDescanso({hasta:planHasta(per), lics}), per};
  $("pl-res").innerHTML = htmlPlanRes(PL.res, null);
}
async function guardarPlan(){
  const P = PL.res; if (!P || !P.items.length) return;
  if (!(await exigirPIN())) return;
  const L = leerLista(LEG_KEY, {});
  L.planDescanso = {creado:hoyIso(), per:P.per || "12", hasta:P.hasta, lics:P.lics, items:P.items.map(it => ({dias:it.dias, b:it.b, lic:it.lic}))};
  guardarLista(LEG_KEY, L); P.guardado = L.planDescanso.creado;
  $("pl-res").innerHTML = htmlPlanRes(P, P.guardado);
  try { renderTuDia(); } catch (e) { logSilencioso(e); }
  toast("Plan guardado. «Tu día» te avisa cuándo pedir cada licencia.");
}
async function registrarItemPlan(i){
  const it = PL.res && PL.res.items[i]; if (!it) return;
  if (!(await exigirPIN())) return;
  const L = leerLista(LEG_KEY, {}), op = LEG.licencias.campos[0][3];
  it.lic.forEach(x => { const l = licPorId(x.id); if ((L.licencias || []).some(r => r.desde === x.iso && norm(r.tipo || "") === norm(l.n))) return; L.licencias = [...(L.licencias || []), {id:nuevoIdC("l"), tipo:op.includes(l.n) ? l.n : "Otra", desde:x.iso, hasta:x.iso, dias:"1", articulo:l.art, estado:"Pedida"}]; });
  guardarLista(LEG_KEY, L);
  $("pl-res").innerHTML = htmlPlanRes(PL.res, PL.res.guardado);
  try { if ($("legajo").open) renderLegajo(); renderTuDia(); } catch (e) { logSilencioso(e); }
  toast("Registrada en Mi legajo › Licencias como pedida.");
}
async function planIcs(){
  const P = PL.res; if (!P || !P.items.length) return;
  const ev = [];
  P.items.forEach((it, i) => it.lic.forEach((x, k) => {
    const l = licPorId(x.id), lim = lcLimitePedido(l, x.iso);
    ev.push({uid:`plan-${x.iso}-${x.id}`, f:x.iso, t:`Licencia: ${l.n}`, desc:`Plan de descanso: ${it.b.total} días seguidos, del ${lcDia(it.b.desde)} al ${lcDia(it.b.hasta)}. ${l.art}.`});
    if (lim !== x.iso && lim >= hoyIso()) ev.push({uid:`plan-pedir-${x.iso}-${x.id}`, f:lim, t:`Pedir ${l.n.toLowerCase()} para el ${lcDia(x.iso)}`, desc:`Último día para pedirla con anticipación (${l.art}).`, aviso:true});
  }));
  await guardarArchivo("plan-de-descanso.ics", new Blob([icsArchivo(ev)], {type:"text/calendar"}), "Plan descargado. Abrilo con Google Calendar o el calendario del celular: trae un aviso el día antes de cada plazo.");
}
/* «Tu día»: cuándo pedir cada licencia del plan guardado */
function avisosPlanDescanso(){
  const G = planGuardado(); if (!G) return [];
  const hoy = hoyIso(), reg = (leerLista(LEG_KEY, {}).licencias || []).map(x => x.desde), out = [];
  G.items.forEach(it => (it.lic || []).forEach(x => {
    const l = licPorId(x.id); if (!l || x.iso < hoy || reg.includes(x.iso)) return;
    const sangre = l.id === "sangre", lim = sangre ? x.iso : lcLimitePedido(l, x.iso), falta = Math.round((fechaDe(lim) - fechaDe(hoy)) / 864e5);
    if (falta < 0 || falta > 7) return;
    out.push({f:lim, act:"licalc", t:sangre ? `Plan de descanso: el ${lcDia(x.iso)} es tu día para donar sangre (${it.b.total} días seguidos de descanso). Avisá en la escuela y guardá el certificado.` : `Plan de descanso: pedí «${l.n}» para el ${lcDia(x.iso)} ${lim === hoy ? "hoy" : `a más tardar el ${lcDia(lim)}`}. Te da ${it.b.total} días seguidos de descanso.`});
  }));
  return out.sort((a, b) => a.f.localeCompare(b.f)).slice(0, 1);
}
function avisosLicencias(){
  let p = [];
  try { p = avisosPlanDescanso(); } catch (e) { logSilencioso(e); }
  return [...p, ...avisosLicenciasBase()].slice(0, 3);
}
function lcTab(t){
  document.querySelectorAll("#licalc [data-lctab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lctab === t)));
  $("lc-calc").hidden = t !== "calc"; $("lc-plan").hidden = t !== "plan";
  if (t === "plan") renderPlan(); else renderLicCalc();
}
function bindPlan(){
  const D = $("licalc"); if (!D || D.dataset.okp) return; D.dataset.okp = "1";
  $("lc-hor").addEventListener("change", e => { prefSet("licHor", e.target.checked); PL.res = PL.res && PL.res.guardado ? null : PL.res; if (!$("lc-plan").hidden){ if (PL.res && !PL.res.guardado) armarPlanUI(); else renderPlan(); } else renderLicCalc(); });
  D.addEventListener("click", e => {
    const t = e.target.closest("[data-lctab]"); if (t){ lcTab(t.dataset.lctab); return; }
    if (e.target.closest("#pl-armar")){ armarPlanUI(); return; }
    const a = e.target.closest("[data-pl]"); if (a){ if (a.dataset.pl === "guardar") guardarPlan(); else planIcs(); return; }
    const r = e.target.closest("[data-plreg]"); if (r){ registrarItemPlan(+r.dataset.plreg); return; }
    const v = e.target.closest("[data-plver]");
    if (v){ const it = PL.res.items[+v.dataset.plver], x = it.lic[0]; $("lc-tipo").value = x.id; $("lc-n").value = it.lic.filter(y => y.id === x.id).length; $("lc-desde").value = x.iso; LC.mes = ""; lcTab("calc"); $("lc-res").scrollIntoView({block:"start"}); const n = $("lc-res").querySelector(`[data-lcdia="${x.iso}"]`); if (n) n.focus({preventScroll:true}); return; }
  });
  /* Desde «Tu día» abre directo el plan */
  document.addEventListener("click", e => { const b = e.target.closest('[data-tdact="licalc"]'); if (!b) return; e.stopImmediatePropagation(); abrirLicCalc(); lcTab("plan"); }, true);
}
function init44(){ try { bindPlan(); } catch (e) { registrarError("init44", e, "aviso"); } }

