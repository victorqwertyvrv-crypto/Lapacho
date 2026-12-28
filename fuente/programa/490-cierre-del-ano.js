/* ============================================================
   Versión 72: cierre del ciclo 2026 e inicio de 2027, avisos a las familias, ajustes de licencia y PPI
   - «Cierre del año»: fechas con su estado (oficial, periodístico, a verificar) y su fuente; las fechas que fija cada
     escuela (acompañamiento, mesas, entrega de notas) las carga el docente; lista de tareas de cierre que se tilda.
     Datos en lapacho-cierre-v1. Fuentes leídas el 21/11/2026.
   - Mi curso › Cierre: «Aviso a las familias» (Word) para cada estudiante que va a diciembre o a febrero, con los
     contenidos a recuperar y las fechas cargadas en «Cierre del año».
   - «Clase sin voz» › Salud y licencia: qué hacer si faltás (SeSOP: presentación, código de inasistencia, certificado).
   - PPI: aviso del nuevo marco federal de Educación Especial (CFE, asamblea 157, 6/11/2026; resolución sin publicar).
   ============================================================ */
LP_ICS.cierre = '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="m8.5 14.5 2.3 2.3 4.7-4.6"/>';
LP_IC_ID["btn-cierre"] = "cierre";
/* Versión 287: en CI_KEY va {anios:{"2026":{tareas, f:{"*":{fechas}, "e:<escuela>":{n, fechas}}}}}. «*» vale para todas las escuelas y las
   propias de una escuela le ganan, de a período entero (primer y último día juntos). Lo de antes, sin año, lo acomoda ciNormal al leer.
   CI es el año a la vista y las fechas propias que se están por cargar, solo en memoria. */
const CI_KEY = "lapacho-cierre-v1", CI = {y:0, nuevas:new Set()};
const CI_FUENTES = {
  cal26:["Calendario escolar 2026 (Res. 0030/5 MEd)", "https://www.educaciontuc.gov.ar/2026/01/22/conoce-el-calendario-escolar-2026-de-tucuman/"],
  ini26:["Inicio del ciclo 2026 (Res. 409/5 MEd)", "https://www.educaciontuc.gov.ar/2026/02/27/educacion-informa-sobre-el-inicio-del-ciclo-lectivo/"],
  lv12:["La ministra Montaldo sobre el fin de clases (LV12, oct. 2026)", "https://www.lv12.com.ar/susana-montaldo/susana-montaldo-confirmo-cuando-terminaran-las-clases-n205714"],
  verano:["Escuelas de verano 2026-2027 (Ministerio, 18/11/2026)", "https://www.educaciontuc.gov.ar/2026/11/18/capacitan-a-docentes-para-las-escuelas-de-verano-2026-2027/"],
  ctx:["Cierre 2026 y anuncios para 2027 (Contexto Tucumán, nov. 2026)", "https://www.contextotucuman.com/nota/427370/tucuman-cierra-el-ciclo-lectivo-con-mas-de-180-dias-de-clases-y-montaldo-proyecta-sumar-horas-en-2027.html"],
  ini27:["La ministra Montaldo confirmó el inicio (Contexto Tucumán, dic. 2026)", "https://www.contextotucuman.com/nota/431404/susana-montaldo-confirmo-cuando-comenzaran-las-clases-en-2027.html"],
  cfe:["Consejo Federal de Educación, asamblea 157 (6/11/2026)", "https://www.argentina.gob.ar/noticias/nuevo-consejo-federal-de-educacion"],
  sec:["Dirección de Educación Secundaria: circulares y normativa", "http://www.educaciontuc.gov.ar/a/direcciones/educacion-secundaria/"],
  sinide:["Comunicados oficiales (Circular 02/2026: SInIDE-SGE obligatorio)", "https://www.educaciontuc.gov.ar/a/comunicados-oficiales/"]
};
/* f y h: primer y último día; o: lugar en la línea de fechas cuando no hay un día publicado */
const CI_FIJAS = [
  {t:"Trimestrales del 3.er trimestre", txt:"Desde mediados de noviembre", o:"2026-11-15", est:"periodistico", fu:"lv12"},
  {t:"Fin de clases 2026", f:"2026-12-18", est:"oficial", fu:"cal26"},
  {t:"Escuelas de verano", f:"2026-12-15", h:"2027-02-26", est:"oficial", fu:"verano"},
  {t:"Calendario escolar 2027", txt:"Todavía no publicado", o:"2027-01-22", est:"verificar", fu:"cfe"},
  {t:"Inicio de clases 2027", f:"2027-03-01", est:"periodistico", fu:"ini27"}
];
/* fechas que pone cada escuela: clave del primer día, del último si es un período, nombre y lugar en la línea mientras no se cargan */
const CI_ESCUELA = [
  {k:"acoDicD", h:"acoDicH", t:"Acompañamiento de diciembre", o:"2026-12-09"}, {k:"mesaDic", t:"Mesa de diciembre", o:"2026-12-19"},
  {k:"notas", t:"Entrega de notas a preceptoría", o:"2026-12-20"}, {k:"acoFebD", h:"acoFebH", t:"Acompañamiento de febrero", o:"2027-02-10"}, {k:"mesaFeb", t:"Mesa de febrero o marzo", o:"2027-02-25"}
];
const CI_TAREAS = [
  ["sinide", "Cargar las notas del 3.er trimestre en SInIDE-SGE", "cur:entregar"],
  ["prec", "Entregar la planilla a preceptoría", "cur:entregar"],
  ["recup", "Armar los trabajos de recuperación", "cur:cierre"],
  ["familias", "Avisar a las familias de quienes van a diciembre o a febrero", "cur:cierre"],
  ["acomp", "Organizar los encuentros del acompañamiento", "cur:cierre"],
  ["actas", "Preparar las actas de examen", "cur:cierre"],
  ["respaldo", "Descargar una copia de seguridad de tus datos", "copia"],
  ["marzo", "Pensar el diagnóstico de marzo", "cur:diag"]
];
const CI_EST = {oficial:"Oficial.", tuya:"La cargaste vos.", periodistico:"Según la prensa.", verificar:"Falta confirmar."};
const CI_IR = {"cur:entregar":"Abrir Para entregar", "cur:cierre":"Abrir Cierre del curso", copia:"Hacer la copia", "cur:diag":"Ver la prueba de Física"};
/* De enero a abril todavía se cierra el año anterior: faltan las mesas de febrero */
const ciAnio = () => { const h = hoyIso(); return +h.slice(0, 4) - (h.slice(5, 7) <= "04" ? 1 : 0); };
const ciEscK = n => deN(n) ? "e:" + deN(n) : "*", ciObj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
const ciNodo = (A, y) => A[y] = A[y] || {tareas:{}, f:{}};
function ciNormal(o){
  o = ciObj(o); const A = {};
  Object.entries(ciObj(o.anios)).forEach(([y, n]) => { if (!/^\d{4}$/.test(y)) return; const N = ciNodo(A, y); N.tareas = {...ciObj(ciObj(n).tareas)}; Object.entries(ciObj(ciObj(n).f)).forEach(([k, v]) => { N.f[k] = {...ciObj(v)}; }); });
  CI_ESCUELA.flatMap(g => [g.k, g.h]).filter(Boolean).forEach(k => { const v = o[k]; if (!/^20\d\d-\d{2}-\d{2}$/.test(v || "")) return; const f = ciNodo(A, +v.slice(0, 4) - (v.slice(5, 7) <= "07" ? 1 : 0)).f; f["*"] = f["*"] || {}; if (!f["*"][k]) f["*"][k] = v; });
  if (o.tareas){ const N = ciNodo(A, 2026); N.tareas = {...ciObj(o.tareas), ...N.tareas}; } /* esta pantalla empezó en 2026 */
  return A;
}
function ciTodo(){ try { return ciNormal(JSON.parse(localStorage.getItem(CI_KEY) || "{}")); } catch (e) { return {}; } }
function ciGuardar(A){ try { localStorage.setItem(CI_KEY, JSON.stringify({anios:A})); } catch (e) { logSilencioso(e); } }
/* Al sumar una copia, lo de acá le gana a lo que trae la copia */
function ciMezclar(local, copia){
  const A = ciNormal(copia), L = ciNormal(local);
  Object.entries(L).forEach(([y, n]) => { const N = ciNodo(A, y); N.tareas = {...N.tareas, ...n.tareas}; Object.entries(n.f).forEach(([k, v]) => { N.f[k] = {...(N.f[k] || {}), ...v}; }); });
  return {anios:A};
}
const ciTiene = (F, g) => !!F && !!(F[g.k] || (g.h && F[g.h]));
/* Las fechas que valen para una escuela en un año, con las tareas de ese año */
function ciLeer(y, escuela){
  const n = ciTodo()[y || ciAnio()] || {tareas:{}, f:{}}, base = n.f["*"] || {}, prop = n.f[ciEscK(escuela)], out = {tareas:n.tareas};
  CI_ESCUELA.forEach(g => { const F = ciTiene(prop, g) ? prop : base; [g.k, g.h].filter(Boolean).forEach(k => { out[k] = F[k] || ""; }); });
  return out;
}
/* Una fecha para todas («*») o para una escuela. La propia igual a la de todas no se guarda aparte */
function ciSet(k, v, y, K, nombre){
  const A = ciTodo(), n = ciNodo(A, y || ciAnio()), g = CI_ESCUELA.find(x => x.k === k || x.h === k); K = K || "*"; if (!g) return;
  const F = n.f[K] = n.f[K] || {}, base = n.f["*"] || {}, claves = [g.k, g.h].filter(Boolean);
  if (K !== "*"){ if (nombre) F.n = nombre; if (!ciTiene(F, g)) claves.forEach(x => { if (base[x]) F[x] = base[x]; }); }
  if (v) F[k] = v; else delete F[k];
  if (K !== "*" && claves.every(x => (F[x] || "") === (base[x] || ""))) claves.forEach(x => delete F[x]);
  if (!CI_ESCUELA.some(x => ciTiene(F, x))) delete n.f[K];
  ciGuardar(A);
}
function ciTarea(k, v, y){ const A = ciTodo(); ciNodo(A, y).tareas[k] = v; ciGuardar(A); }
/* Las escuelas de ese año: las de los cursos y las que ya tienen fechas propias */
function ciEscuelas(y, n){
  const M = new Map(); cdatos().cursos.filter(c => mesCiclo(c) === y).forEach(c => { if (deN(c.escuela) && !M.has(ciEscK(c.escuela))) M.set(ciEscK(c.escuela), c.escuela.trim()); });
  Object.entries((n || ciTodo()[y] || {f:{}}).f).forEach(([k, v]) => { if (k !== "*" && !M.has(k) && v.n) M.set(k, String(v.n)); });
  return [...M].map(([k, t]) => ({k, t}));
}
const ciDe = c => ciLeer(mesCiclo(c), c.escuela);
/* Desde un curso, la fecha es de su escuela; si hay una sola, vale para todas */
function ciDonde(c){ const y = mesCiclo(c) || ciAnio(), n = ciTodo()[y], K = ciEscK(c.escuela); return K !== "*" && ((n && n.f[K]) || ciEscuelas(y, n).length > 1) ? K : "*"; }
/* Si se corrige el nombre de la escuela en un curso, sus fechas propias van con el nombre nuevo */
function ciRenombrar(antes, c){
  const a = ciEscK(antes), b = ciEscK(c.escuela), y = mesCiclo(c), A = ciTodo(), f = (A[y] || {}).f; if (a === "*" || b === "*" || a === b || !f || !f[a] || f[b]) return;
  const otros = cdatos().cursos.filter(x => x !== c && mesCiclo(x) === y); if (otros.some(x => ciEscK(x.escuela) === b)) return;
  f[b] = {...f[a], n:c.escuela.trim()}; if (!otros.some(x => ciEscK(x.escuela) === a)) delete f[a]; ciGuardar(A);
}
const ciFecha = iso => { if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return ""; const d = fechaDe(iso); return d.toLocaleDateString("es-AR", {weekday:"long", day:"numeric", month:"numeric", year:"numeric"}); };
function ciRango(d, h){ const a = ciFecha(d), b = ciFecha(h); return a && b ? `del ${a} al ${b}` : a ? `desde el ${a}` : b ? `hasta el ${b}` : ""; }
function ciFaltan(){ try { const r = diasDeClaseRestantes(); return r && !r.antes && !r.despues ? r : null; } catch (e) { return null; } }
const ciDia = iso => /^\d{4}-\d{2}-\d{2}$/.test(iso || "") ? fechaDe(iso).toLocaleDateString("es-AR", {weekday:"long", day:"numeric", month:"long"}).replace(",", "") : "";
function ciCuando(d, h){
  const a = ciDia(d), b = ciDia(h), hoy = hoyIso();
  if (!a) return b ? `Hasta el ${b}` : "";
  if (!b || h === d) return a[0].toUpperCase() + a.slice(1) + (d >= hoy ? `. ${ntFalta(d)}` : "");
  return `Del ${a} al ${b}` + (d > hoy ? `. ${ntFalta(d)}` : h >= hoy ? ". En curso" : "");
}
/* Lo que se sabe de cada año. 2026 tiene sus fuentes en CI_FIJAS; de los demás se muestra solo lo que ya está en CAL, sin inventar fechas */
function ciFijas(y){
  if (y === 2026) return CI_FIJAS;
  const a = CAL[y] || {}, b = CAL[y + 1] || {}, ini = b.inicio || b.inicioAprox || "";
  return [{t:`Fin de clases ${y}`, f:a.fin || "", txt:"Todavía no publicado", o:`${y}-12-18`, est:!a.fin ? "verificar" : a.provisorio ? "tuya" : "oficial"}, {t:`Inicio de clases ${y + 1}`, f:ini, txt:"Todavía no publicado", o:`${y + 1}-03-01`, est:b.inicio ? "oficial" : ini ? "periodistico" : "verificar"}];
}
/* una sola línea de tiempo: lo oficial y lo de la escuela, en orden. Cada escuela con fecha propia tiene su renglón */
function ciLinea(y){
  const hoy = hoyIso(), n = ciTodo()[y] || {tareas:{}, f:{}}, base = n.f["*"] || {}, S = ciEscuelas(y, n), sinEsc = cdatos().cursos.some(c => mesCiclo(c) === y && !deN(c.escuela)), mueve = o => (+o.slice(0, 4) - 2026 + y) + o.slice(4), L = [];
  CI_ESCUELA.forEach(g => {
    const own = S.filter(e => ciTiene(n.f[e.k], g) || CI.nuevas.has(`${y}|${g.k}|${e.k}`)), dem = S.filter(e => !own.includes(e)), fila = (F, t, K, x) => L.push({t, o:mueve(g.o), e:g, K, id:K === "*" ? g.k : `${g.k}-${S.findIndex(e => e.k === K) + 1}`, D:F, d:F[g.k] || "", h:g.h ? F[g.h] || "" : "", ...x});
    if (dem.length || !own.length || sinEsc) fila(base, g.t + (!own.length ? "" : dem.length === 1 && !sinEsc ? ` en ${dem[0].t}` : " en las demás escuelas"), "*", {otras:S.length > 1 && (dem.length > 1 || sinEsc) ? dem : []});
    own.forEach(e => fila(ciTiene(n.f[e.k], g) ? n.f[e.k] : base, `${g.t} en ${e.t}`, e.k, {propia:e.t}));
  });
  return [...ciFijas(y).map(x => ({...x, d:x.f || "", h:x.h || ""})), ...L]
    .map(x => { const orden = x.d || x.h || x.o, fin = x.h || x.d; return {...x, orden, paso:fin ? fin < hoy : !x.e && orden < hoy}; }).sort((a, b) => a.orden.localeCompare(b.orden));
}
const ciFuente = k => { const f = CI_FUENTES[k]; return f ? `<a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a>` : ""; };
function ciEscTxt(x, d, h){ return x.h && d && h && h < d ? "El último día es anterior al primero: revisalo" : ciCuando(d, h) || "Falta la fecha de tu escuela"; }
function htmlCiLinea(){
  const y = CI.y || ciAnio(), hoy = hoyIso(), L = ciLinea(y), dia = ciDia(hoy);
  const campo = (x, k, l) => `<label for="ci-${esc(x.id.replace(x.e.k, k))}">${l}<input type="date" id="ci-${esc(x.id.replace(x.e.k, k))}" data-ci="${k}"${x.propia ? ` data-ciesc="${esc(x.K)}" data-cin="${esc(x.propia)}"` : ""} value="${esc(x.D[k] || "")}"></label>`;
  const mas = x => x.propia ? `<div class="ci-otra"><button type="button" class="btn btn-sm" data-ciigual="${esc(x.K)}" data-cik="${x.e.k}">Quitar esta fecha propia</button></div>` : x.otras.length ? `<div class="ci-otra"><p class="hint">Vale para ${x.otras.length === 2 ? "las dos" : "estas"} escuelas. Si una tiene otra fecha, ponela aparte:</p>${x.otras.map(e => `<button type="button" class="btn btn-sm" data-ciotra="${esc(e.k)}" data-cik="${x.e.k}">Otra para ${esc(e.t)}</button>`).join("")}</div>` : "";
  const fila = antes => x => `<li class="${antes ? "ci-antes" : ""}${x.paso ? " ci-paso" : ""}${x.d || x.h ? "" : " ci-sin"}"><b>${esc(x.t)}</b>${x.e
    ? `<span data-citxt="${esc(x.id)}">${esc(ciEscTxt(x.e, x.d, x.h))}</span><details class="ci-ed" data-cied="${esc(x.id)}"><summary>${x.d || x.h ? "Cambiar" : "Poner la fecha"}<span class="sr-only"> de ${esc(x.t)}</span></summary><div>${x.e.h ? campo(x, x.e.k, "Primer día") + campo(x, x.e.h, "Último día") : campo(x, x.e.k, "Día")}${mas(x)}</div></details>`
    : `<span>${esc(x.f ? ciCuando(x.f, x.h) : x.txt)}</span><small>${CI_EST[x.est]} ${ciFuente(x.fu)}</small>`}</li>`;
  const i = L.findIndex(x => !x.paso && x.orden >= hoy), n = i < 0 ? L.length : i;
  return `<ol class="ci-linea">${L.slice(0, n).map(fila(1)).join("")}<li class="ci-hoy" aria-current="date"><b>Hoy, ${esc(dia)}</b></li>${L.slice(n).map(fila(0)).join("")}</ol>`;
}
function ciTitTareas(T){ const n = CI_TAREAS.filter(([k]) => !T[k]).length; return !n ? "No te queda nada por hacer" : n === 1 ? "Te queda una cosa por hacer" : `Te quedan ${n} cosas por hacer`; }
function htmlCierreAnio(){
  const y = CI.y || ciAnio(), hoy = hoyIso(), T = ciLeer(y).tareas, r = y === +hoy.slice(0, 4) ? ciFaltan() : null, fin = (CAL[y] || {}).fin || "";
  const Y = [...new Set([y, ciAnio(), ...Object.keys(ciTodo()).map(Number)])].sort();
  const fis = (cdatos().cursos || []).some(c => /f[ií]sica|naturales|ciencias/i.test(nombreMateria(c.materia) || ""));
  const ren = cicloAPreparar() === y + 1 ? cursosARenovar(y + 1) : [];
  const estado = r ? `${r.n === 1 ? "Queda un día" : `Quedan ${r.n} días`} de clase, hasta el ${ciDia(r.fin)}${r.mios != null ? `. Con tus cursos, ${r.mios}` : ""}.`         : !fin ? `Todavía no hay fecha oficial del último día de clases de ${y}.` : hoy > fin ? `Las clases terminaron el ${ciDia(fin)}.` : "";
  return `${Y.length > 1 ? `<div class="seg ci-y" role="group" aria-label="Año">${Y.map(k => `<button type="button" data-ciano="${k}" aria-pressed="${k === y}">${k}</button>`).join("")}</div>` : ""}${estado ? `<p class="ci-estado">${esc(estado)}</p>` : ""}
    <div class="ci-dos"><div>
    <h3 class="ent-h" id="ci-tit">${ciTitTareas(T)}</h3>
    <ul class="ci-tareas">${CI_TAREAS.map(([k, t, ir]) => `<li><label><input type="checkbox" data-citarea="${k}"${T[k] ? " checked" : ""}><span>${esc(t)}</span></label>${ir && (k !== "marzo" || fis) ? `<button type="button" class="linkbtn" data-ciir="${ir}">${CI_IR[ir]}</button>` : ""}</li>`).join("")}</ul>
    ${ren.length ? `<h3 class="ent-h">Tus cursos de ${y + 1}</h3><p>Se copian el curso, la escuela, el horario y los criterios. La lista queda vacía y los datos de ${y} no se tocan.</p>${htmlRenElegir(ren)}<button type="button" class="btn btn-sm btn-primary" data-cirenovar="${y + 1}">Preparar mis cursos de ${y + 1}</button>` : ""}
    </div><div>
    <h3 class="ent-h">De noviembre a marzo</h3>
    <p class="hint">El acompañamiento, las mesas y la entrega de notas los fija cada escuela. Las fechas que pongas se usan en los avisos a las familias.</p>
    <div id="ci-linea">${htmlCiLinea()}</div>
    </div></div>
    ${y !== 2026 ? "" : `<details class="en-alta"><summary>Qué se sabe del ciclo 2027</summary><ul class="ci-2027">
      <li>Son 190 días de clase, o 900 horas reloj en secundaria. ${ciFuente(CI_FUENTES.res529 ? "res529" : "cfe")}</li>
      <li>Tucumán todavía no publicó la resolución con el calendario completo: faltan el receso de invierno y el último día (revisado el 23/12/2026). El de 2026 salió el 22 de enero.</li>
      <li>La ministra también anunció más horas en escuelas primarias; falta la norma. ${ciFuente("ctx")}</li></ul></details>`}
    <p class="hint tra-aviso">Las reglas de evaluación y promoción de secundaria están en las Res. 1222, 1223 y 1224/5 MEd y sus modificatorias: ${ciFuente("sec")}. La escala, la nota de aprobación y el tope de inasistencias se ponen en cada curso, en Mi curso › Datos del curso. Confirmalos con tu escuela.</p>`;
}
function ciDlg(){
  let d = $("cierreanio"); if (d) return d;
  $("app").insertAdjacentHTML("beforeend", `<dialog class="lib cierredlg" id="cierreanio" aria-labelledby="ci-t"><div class="lib-in">
    <div class="lib-head"><h2 id="ci-t">Cierre del año</h2><button type="button" class="linkbtn" data-cerrar="cierreanio">Cerrar</button></div>
    <div id="ci-panel"></div></div></dialog>`);
  d = $("cierreanio");
  d.addEventListener("close", () => { $("app").appendChild($("toast")); });
  /* al cerrar una fecha, la línea se vuelve a ordenar y el foco queda en su botón */
  d.addEventListener("toggle", e => {
    const x = e.target; if (!x.dataset || !x.dataset.cied || x.open || !x.dataset.cambio || !x.isConnected) return;
    const foco = x.contains(document.activeElement), k = x.dataset.cied, ab = [...d.querySelectorAll("[data-cied][open]")].map(y => y.dataset.cied);
    $("ci-linea").innerHTML = htmlCiLinea();
    ab.forEach(y => { const z = d.querySelector(`[data-cied="${y}"]`); if (z){ z.open = true; z.dataset.cambio = "1"; } });
    if (foco){ const s = d.querySelector(`[data-cied="${k}"]>summary`); if (s) s.focus(); }
  }, true);
  return d;
}
function ciVer(foco){
  $("ci-t").textContent = `Cierre del año ${CI.y}`; $("ci-panel").innerHTML = htmlCierreAnio();
  const e = foco && $("ci-panel").querySelector(foco); if (e) e.focus({preventScroll:true});
}
/* Vuelve a dibujar solo la línea y deja abierta la fecha que se está cargando */
function ciVerLinea(id, campo){
  $("ci-linea").innerHTML = htmlCiLinea(); const x = document.querySelector(`#ci-linea [data-cied="${id}"]`); if (!x) return;
  if (campo) x.open = true; const e = campo ? x.querySelector("input") : x.querySelector("summary"); if (e){ e.focus({preventScroll:true}); e.scrollIntoView({block:"nearest"}); }
}
function abrirCierreAnio(){
  const d = ciDlg(); CI.y = ciAnio(); CI.nuevas.clear(); ciVer();
  d.appendChild($("toast"));
  if (!d.open){ if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  const h = d.querySelector(".lib-head h2"); if (h){ h.tabIndex = -1; h.focus({preventScroll:true}); }
}
/* Tu día: un recordatorio del cierre, del 1/11 al 18/12 */
function renderTuDia(){
  renderTuDiaV71();
  try { licRender(); } catch (e) { registrarError("licenciaHoy", e, "aviso"); }
  try { priRender(); } catch (e) { registrarError("primerosPasos", e, "aviso"); }
  try { mesRender(); } catch (e) { registrarError("mesasHoy", e, "aviso"); }
  try { iosRender(); } catch (e) { registrarError("iosHoy", e, "aviso"); }
  try { if (!document.querySelector(".app.nav-desk")) lsemRender(); } catch (e) { registrarError("tuSemana", e, "aviso"); }
  try {
    const T = $("tudia"); if (!T || T.hidden) return;
    const hoy = hoyIso(), y = +hoy.slice(0, 4), fin = (CAL[y] || {}).fin || ""; if (hoy < `${y}-11-01` || hoy > (fin || `${y}-12-31`)) return;
    if (T.querySelector(".ci-td")) return;
    const r = ciFaltan(), D = ciLeer(y), hechas = CI_TAREAS.filter(([k]) => (D.tareas || {})[k]).length;
    T.insertAdjacentHTML("beforeend", `<p class="ci-td">Cierre del año: ${T.querySelector(".td-cuenta") ? `${hechas} de ${CI_TAREAS.length} tareas hechas.` : `${!fin ? "" : `${r ? `faltan ${r.n} ${r.n === 1 ? "día" : "días"} de clase hasta el` : "terminan las clases el"} ${dm(fechaDe(fin))}. `}Tareas hechas: ${hechas} de ${CI_TAREAS.length}.`} <button type="button" class="linkbtn" data-proxy="btn-cierre">Ver qué falta</button></p>`);
  } catch (e) { logSilencioso(e); }
}
/* ---------- avisos a las familias (Mi curso › Cierre) ---------- */
function modeloAvisoFamiliasV122(c, inst){
  const D = ciDe(c), dic = inst === "dic";
  const al = alumnosActivos(c).filter(a => { try { return condicion(c, a.id).k === inst; } catch (e) { return false; } });
  const aco = dic ? ciRango(D.acoDicD, D.acoDicH) : ciRango(D.acoFebD, D.acoFebH), mesa = ciFecha(dic ? D.mesaDic : D.mesaFeb);
  const secs = al.map((a, k) => {
    const cont = itemsLista(((c.recup || {})[a.id] || {}).cont || "").filter(Boolean), lista = cont.length ? cont : contenidosSugeridos(c);
    return {h:a.n, pageBreak:k > 0, lead:`${nombreMateria(c.materia)} · ${c.curso} · Ciclo lectivo ${c.ciclo || ""}`,
      body:[`Señora, señor, familia de ${a.n}:`, "",
        `Les informamos que ${a.n} todavía no aprobó ${nombreMateria(c.materia)} y la tiene que completar en la instancia de ${dic ? "diciembre" : "febrero y marzo"}.`,
        `Período de acompañamiento: ${aco || "las fechas las confirma la escuela"}.`,
        `Evaluación: ${mesa ? "el " + mesa : "la fecha la confirma la escuela"}.`, "",
        "Contenidos que tiene que recuperar:", toList(lista), "",
        "Le pedimos que asista a todos los encuentros y que traiga la carpeta. Cualquier consulta, acérquense a la escuela.", "",
        "Firma del docente: ............................................     Firma de la familia (notificada): ............................................"].join("\n")};
  });
  return {inst:c.escuela, titulo:"Aviso a la familia", subtitulo:`Instancia de ${dic ? "diciembre" : "febrero y marzo"}`, faltaSub:"Instancia",
    datos:[["Espacio curricular", nombreMateria(c.materia)], ["Curso", c.curso], ["Docente", c.docente || val("docente") || ""]], secs, firmas:null};
}
function htmlCierre(c){ return htmlCierreBase(c); }
function init85(){
  try {
    const b = $("btn-cierre"); if (b) b.addEventListener("click", abrirCierreAnio);
    /* PPI: aviso del marco federal nuevo */
    const h = document.querySelector("#ppi-norma > p.hint");
    if (h && !$("ppi-cfe157")) h.insertAdjacentHTML("afterend", `<p class="ppi-aviso" id="ppi-cfe157"><b>Novedad federal (6/11/2026):</b> el Consejo Federal de Educación aprobó un nuevo marco de Educación Especial que elimina la certificación diferenciada para estudiantes con discapacidad en escuelas comunes. La resolución todavía no se publicó; hasta entonces rige la Res. CFE 311/16. <a href="https://www.argentina.gob.ar/noticias/nuevo-consejo-federal-de-educacion" target="_blank" rel="noopener">Fuente</a></p>`);
    document.addEventListener("click", e => {
      const t = e.target;
      if (t.closest("#cierreanio [data-cerrar]")){ cerrarDialogo("cierreanio"); return; }
      if (t.closest("[data-cirenovar]")){ if (!renElegidos(+t.closest("[data-cirenovar]").dataset.cirenovar)) return; ciVer(); const h = $("ci-tit"); if (h){ h.tabIndex = -1; h.focus({preventScroll:true}); } return; }
      const an = t.closest("[data-ciano]"); if (an){ CI.y = +an.dataset.ciano; CI.nuevas.clear(); ciVer(`[data-ciano="${CI.y}"]`); return; }
      const ot = t.closest("[data-ciotra],[data-ciigual]");
      if (ot){
        const g = CI_ESCUELA.find(x => x.k === ot.dataset.cik), K = ot.dataset.ciotra || ot.dataset.ciigual, y = CI.y, cl = `${y}|${g.k}|${K}`;
        if (ot.dataset.ciotra){ CI.nuevas.add(cl); ciVerLinea(`${g.k}-${ciEscuelas(y).findIndex(e => e.k === K) + 1}`, true); return; }
        const antes = localStorage.getItem(CI_KEY); CI.nuevas.delete(cl);
        const A = ciTodo(), F = A[y] && A[y].f[K], habia = ciTiene(F, g);
        if (F){ [g.k, g.h].forEach(k => delete F[k]); if (!CI_ESCUELA.some(x => ciTiene(F, x))) delete A[y].f[K]; ciGuardar(A); }
        ciVerLinea(g.k); if (habia) toast("Esa escuela queda con la fecha de las demás.", {label:"Deshacer", fn:() => { try { localStorage.setItem(CI_KEY, antes); } catch (er) { logSilencioso(er); } if ($("cierreanio").open) $("ci-linea").innerHTML = htmlCiLinea(); }});
        return;
      }
      const ir = t.closest("[data-ciir]");
      if (ir){ const [a, b2] = ir.dataset.ciir.split(":"); cerrarDialogo("cierreanio");
        if (a === "copia") abrirRespaldo(); else if (a === "cur"){ const bc = $("btn-curso"); if (bc) bc.click(); setTimeout(() => { try { setTab("cur", b2); } catch (er) { logSilencioso(er); } }, 150); }
        return; }
      const f = t.closest("[data-cifam]");
      if (f){ const c = cursoSel(); if (!c) return; const M = modeloAvisoFamilias(c, f.dataset.cifam); if (!M.secs.length){ toast("No hay estudiantes en esa instancia."); return; }
        bajarDoc(M, `aviso-familias-${f.dataset.cifam === "dic" ? "diciembre" : "febrero"}-${slug(c.curso)}`, "docx", "Avisos a las familias descargados."); }
    });
    document.addEventListener("change", e => {
      const t = e.target;
      if (t.dataset && t.dataset.ci){
        if (t.closest("#cur-panel")) return; /* las de un curso las guarda «Cierre» de Mi curso */
        const y = CI.y || ciAnio(), K = t.dataset.ciesc || "*", dt = t.closest("[data-cied]"); if (K !== "*") CI.nuevas.add(`${y}|${CI_ESCUELA.find(g => g.k === t.dataset.ci || g.h === t.dataset.ci).k}|${K}`);
        ciSet(t.dataset.ci, t.value, y, K, t.dataset.cin);
        if (dt){ const x = CI_ESCUELA.find(g => g.k === t.dataset.ci || g.h === t.dataset.ci), v = k => k ? (dt.querySelector(`[data-ci="${k}"]`) || {}).value || "" : "", s = document.querySelector(`#ci-linea [data-citxt="${dt.dataset.cied}"]`); if (s) s.textContent = ciEscTxt(x, v(x.k), v(x.h)); dt.dataset.cambio = "1"; }
        return;
      }
      if (t.dataset && t.dataset.citarea){ const y = CI.y || ciAnio(); ciTarea(t.dataset.citarea, t.checked, y); const T = ciLeer(y).tareas;
        const h3 = $("ci-tit"); if (h3) h3.textContent = ciTitTareas(T); }
    });
  } catch (e) { registrarError("init85", e, "aviso"); }
}
CT_RUTAS.push({id:"cierre26", t:"Cierre del año", d:"Lo que falta entregar y las fechas de diciembre y febrero de cada escuela.", a:ctBtn("btn-cierre"), p:[[/cierre del (ano|ciclo)|fin de (clases|ano|ciclo)|cuando terminan las clases|calendario (escolar )?20\d\d|cuando empiezan las clases/, 7]]});

/* ============================================================
   Versión 72 (parte 2): diagnóstico de entrada de Física por niveles (Mi curso › Diagnóstico)
   - 12 preguntas propias de Lapacho (no son del FCI, PISA ni TIMSS, que no se pueden publicar), en cuatro ejes:
     fuerza y movimiento, energía, calor y temperatura, y electricidad. Cada opción incorrecta corresponde a una idea
     previa documentada, para saber qué trabajar.
   - El docente imprime la prueba (Word), carga las respuestas de cada estudiante como 12 letras y ve el resultado en
     los cuatro niveles de Aprender (por debajo del básico, básico, satisfactorio, avanzado). Los cortes son de Lapacho
     y no oficiales: hasta 40 %, hasta 60 %, hasta 85 % y más de 85 % de respuestas correctas.
   - Sugiere grupos heterogéneos para trabajar en equipo y grupos por idea previa para intervenir.
   Las respuestas se guardan en el curso (c.diagFis); no cambia nada más.
   ============================================================ */
const DF_EJES = {mov:"Fuerza y movimiento", ene:"Energía", cal:"Calor y temperatura", ele:"Electricidad"};
const DF_ITEMS = [
  {id:"m1", e:"mov", q:"Pateás una pelota hacia arriba. Mientras sube (sin tener en cuenta el aire), ¿qué fuerzas actúan sobre ella?",
    o:["Solo su peso, hacia abajo.", "La fuerza de la patada hacia arriba y el peso hacia abajo.", "Una fuerza hacia arriba que es mayor que el peso.", "Ninguna fuerza."], ok:0,
    idea:"Cree que para que algo se mueva tiene que haber una fuerza en el sentido del movimiento (la patada «sigue» empujando)."},
  {id:"m2", e:"mov", q:"Un disco se desliza sobre un hielo tan liso que no hay rozamiento. ¿Qué pasa con su velocidad?",
    o:["Disminuye hasta que se frena.", "Aumenta poco a poco.", "Se frena de golpe cuando se termina la fuerza del golpe.", "Se mantiene constante."], ok:3,
    idea:"Cree que el movimiento se «gasta» solo, sin que nada lo frene (no reconoce la inercia)."},
  {id:"m3", e:"mov", q:"Un camión choca de frente con un auto chico. Durante el choque, ¿cómo son las fuerzas que se hacen uno al otro?",
    o:["El camión le hace más fuerza al auto.", "El auto le hace más fuerza al camión.", "Las dos fuerzas son iguales en intensidad y de sentido contrario.", "Solo el camión le hace fuerza al auto."], ok:2,
    idea:"Cree que el cuerpo más grande o más rápido hace más fuerza (no aplica la tercera ley de Newton)."},
  {id:"m4", e:"mov", q:"Se sueltan al mismo tiempo, desde 1 metro de altura, dos bolitas del mismo tamaño: una de acero y otra de vidrio, más liviana. Sin tener en cuenta el aire, ¿cuál llega primero al piso?",
    o:["La de acero, porque es más pesada.", "La de vidrio, porque es más liviana.", "Depende de quién las suelte.", "Llegan al mismo tiempo."], ok:3,
    idea:"Cree que los cuerpos más pesados caen más rápido."},
  {id:"e1", e:"ene", q:"Una pelota cae desde una mesa. Mientras cae, ¿qué pasa con la energía?",
    o:["La energía de movimiento aumenta y la que depende de la altura disminuye.", "Las dos aumentan.", "Se crea energía nueva al caer.", "La energía se gasta y desaparece."], ok:0,
    idea:"No reconoce que la energía se transforma: piensa que se crea o que desaparece."},
  {id:"e2", e:"ene", q:"Cuando una pila se «agota» después de encender una linterna, ¿qué pasó con la energía?",
    o:["Se destruyó.", "Se transformó en luz y calor.", "Se quedó guardada en los cables.", "Volvió a la pila."], ok:1,
    idea:"Cree que la energía se consume y deja de existir, en lugar de transformarse."},
  {id:"e3", e:"ene", q:"Un auto frena hasta quedar quieto. ¿Qué pasó con su energía de movimiento?",
    o:["Desapareció.", "Se guardó en el motor para la próxima vez.", "Se transformó sobre todo en calor en los frenos y las ruedas.", "Se convirtió en energía de altura."], ok:2,
    idea:"No identifica en qué se transforma la energía: piensa que «se pierde»."},
  {id:"c1", e:"cal", q:"Una cuchara de metal y una de madera están desde hace horas sobre la misma mesa. Al tocarlas, la de metal se siente más fría. ¿Cómo son sus temperaturas?",
    o:["La de metal está más fría.", "La de madera está más fría.", "Son iguales: el metal se siente más frío porque conduce mejor el calor.", "No se puede saber sin un termómetro."], ok:2,
    idea:"Confunde la sensación al tocar con la temperatura: cree que el metal está más frío."},
  {id:"c2", e:"cal", q:"¿Por qué una campera de abrigo nos mantiene calientes?",
    o:["Porque hace que el cuerpo pierda menos calor.", "Porque produce calor.", "Porque absorbe el frío de afuera.", "Porque le pasa su calor a la piel."], ok:0,
    idea:"Cree que la ropa da calor o que el «frío» es algo que entra (calor y frío como sustancias)."},
  {id:"c3", e:"cal", q:"Se mezcla 1 litro de agua a 20 °C con 1 litro de agua a 60 °C. Si no hay pérdidas, ¿qué temperatura tiene la mezcla?",
    o:["80 °C, porque las temperaturas se suman.", "60 °C, porque gana la más caliente.", "20 °C, porque gana la más fría.", "40 °C."], ok:3,
    idea:"Trata la temperatura como algo que se suma o en el que «gana» un cuerpo (confunde temperatura y calor)."},
  {id:"l1", e:"ele", q:"Tenés una pila, una lamparita y un solo cable. ¿Se puede encender la lamparita?",
    o:["No: hacen falta dos cables.", "Sí: la base de la lamparita toca un polo de la pila y el cable une el otro polo con el costado de la lamparita, y queda un circuito cerrado.", "Sí: alcanza con unir un polo de la pila con la lamparita.", "Sí: de cualquier forma, si la pila está cargada."], ok:1,
    idea:"No reconoce que la corriente necesita un circuito cerrado (cree que alcanza con «llevar» la electricidad a la lamparita)."},
  {id:"l2", e:"ele", q:"En un circuito con una pila y una lamparita encendida, ¿cómo es la corriente que entra a la lamparita comparada con la que sale?",
    o:["La que sale es menor, porque la lamparita gasta corriente.", "Son iguales.", "La que sale es mayor.", "No sale corriente: se queda en la lamparita."], ok:1,
    idea:"Cree que la corriente se consume en la lamparita (confunde corriente y energía)."}
];
const DF_LETRAS = "ABCD";
const DF_NIV = [["bajo", "Por debajo del básico", 0.4], ["basico", "Básico", 0.6], ["satis", "Satisfactorio", 0.85], ["avanz", "Avanzado", 1.01]];
function dfNivel(p){ return DF_NIV.find(n => p <= n[2] + 1e-9) || DF_NIV[DF_NIV.length - 1]; }
/* otra letra ocupa el lugar de su pregunta: si se la sacara, correría todas las que siguen */
function dfParse(s){ return String(s || "").toUpperCase().replace(/[^A-Z\-_?]/g, "").slice(0, DF_ITEMS.length).split("").map(x => DF_LETRAS.includes(x) ? x : ""); }
function dfResultados(c){
  const D = c.diagFis || {}, R = D.resp || {}, out = [];
  alumnosActivos(c).forEach(a => {
    const r = dfParse(R[a.id]); if (!r.some(Boolean)) return;
    const ok = DF_ITEMS.map((it, i) => r[i] === DF_LETRAS[it.ok]);
    const ejes = {}; Object.keys(DF_EJES).forEach(k => { const ix = DF_ITEMS.map((it, i) => it.e === k ? i : -1).filter(i => i >= 0); ejes[k] = ix.filter(i => ok[i]).length / ix.length; });
    const n = ok.filter(Boolean).length, p = n / DF_ITEMS.length;
    out.push({a, r, ok, n, p, niv:dfNivel(p), ejes});
  });
  return out;
}
function dfGrupos(res){
  /* grupos heterogéneos de 4: se ordenan por puntaje y se reparten en zigzag */
  const ord = res.slice().sort((x, y) => y.n - x.n), G = Math.max(1, Math.round(ord.length / 4)), gr = Array.from({length:G}, () => []);
  ord.forEach((x, i) => { const v = Math.floor(i / G), k = v % 2 ? G - 1 - (i % G) : i % G; gr[k].push(x.a.n); });
  /* grupos por idea previa: quienes eligieron alguna opción incorrecta en cada pregunta */
  const ideas = DF_ITEMS.map((it, i) => ({it, quienes:res.filter(x => x.r[i] && !x.ok[i]).map(x => x.a.n)})).filter(x => x.quienes.length >= 2).sort((a, b) => b.quienes.length - a.quienes.length);
  return {gr, ideas};
}
function htmlDiagFis(c){
  const D = c.diagFis || {}, R = D.resp || {}, al = alumnosActivos(c), res = dfResultados(c);
  const fis = /f[ií]sica|naturales|ciencias|qu[ií]mica/i.test(nombreMateria(c.materia) || "");
  const bot = (k, t, p) => `<button type="button" class="btn btn-sm${p ? " btn-primary" : ""}" data-df="${k}">${t}</button>`;
  let h = `<div class="df">
    <p>${res.length ? "" : `Doce preguntas para saber con qué ideas llega el curso sobre fuerza y movimiento, energía, calor y electricidad. Cada opción incorrecta corresponde a una idea previa frecuente. Está pensada para 1.º a 3.º año${fis ? "" : " de Física o Ciencias Naturales"}, y no lleva nota.`}</p>
    <div class="cur-bar">${res.length ? bot("informe", "Informe de resultados (Word)", 1) : ""}${bot("prueba", "Prueba para imprimir (Word)", !res.length)}</div>`.replace("<p></p>", "");
  if (!al.length) return h + `<p class="lib-empty">Cargá la lista del curso para registrar las respuestas.</p></div>`;
  h += `<details class="en-alta" id="df-carga"${res.length ? "" : " open"}><summary>Cargar respuestas (${res.length} de ${al.length})</summary>
    <label class="df-f">Fecha en que la tomaste <input type="date" data-df-fecha value="${esc(D.fecha || "")}"></label>
    <p class="hint">Escribí las 12 respuestas de cada estudiante en orden, por ejemplo «ABCC ABBC BBBB», y un guion (-) si dejó una sin contestar. Con Enter pasás al siguiente. Se guarda al salir del campo.</p>
    <div class="df-lista">${al.map(a => { const r = dfParse(R[a.id]), n = r.filter(Boolean).length; return `<div class="df-fila"><span><label for="df-${esc(a.id)}">${esc(a.n)}</label><small id="dfn-${esc(a.id)}">${dfCuantas(n)}</small></span><input id="df-${esc(a.id)}" data-dfa="${esc(a.id)}" value="${esc(dfTexto(r))}" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" enterkeyhint="next" aria-describedby="dfn-${esc(a.id)}"></div>`; }).join("")}</div></details>`;
  if (!res.length) return h + `</div>`;
  const N = res.length, cnt = DF_NIV.map(([k, t]) => [k, t, res.filter(x => x.niv[0] === k).length]);
  const ejeProm = Object.keys(DF_EJES).map(k => [k, Math.round(res.reduce((s, x) => s + x.ejes[k], 0) / N * 100)]);
  const itemProm = DF_ITEMS.map((it, i) => Math.round(res.filter(x => x.ok[i]).length / N * 100));
  const G = dfGrupos(res), sim = k => k && typeof window.lpSimulaciones === "function";
  const idea = x => { const it = x.it, i = DF_ITEMS.indexOf(it), [hacer, sm] = dfHacer(it.id); return `<li><details class="tra-abre"><summary><b>${esc(it.idea)}</b><small>${x.quienes.length} de ${N} estudiantes. ${esc(DF_EJES[it.e])}, pregunta ${i + 1}</small></summary><div class="tra-mas">
      <p><b>Para trabajarla:</b> ${esc(hacer)}</p>${sim(sm) ? `<p><button type="button" class="btn btn-sm" data-df-sim="${esc(sm)}">Abrir la simulación</button></p>` : ""}
      <p><b>La pregunta:</b> ${esc(it.q)} <b>Respuesta:</b> ${esc(it.o[it.ok])}</p>
      <p><b>Quiénes:</b> ${esc(x.quienes.join("; "))}.</p></div></details></li>`; };
  const ideas = L => `<ul class="tra-filas">${L.map(idea).join("")}</ul>`;
  h += `<h3 class="ent-h">Cómo llega el curso</h3>
    <div class="df-barra" aria-hidden="true">${cnt.filter(x => x[2]).map(([k, , n]) => `<span data-niv="${k}" style="flex:${n}">${n}</span>`).join("")}</div>
    <ul class="df-ley">${cnt.map(([k, t, n]) => `<li><i data-niv="${k}"></i><span>${esc(t)}: <b>${n}</b></span></li>`).join("")}</ul>
    <h3 class="ent-h">Ideas previas para trabajar</h3>
    ${G.ideas.length ? ideas(G.ideas.slice(0, 5)) + (G.ideas.length > 5 ? `<details class="en-alta"><summary>Otras ideas menos repetidas (${G.ideas.length - 5})</summary>${ideas(G.ideas.slice(5))}</details>` : "") : `<p class="hint">Ninguna idea previa se repite en dos o más estudiantes.</p>`}
    <h3 class="ent-h">Respuestas correctas en cada eje</h3>
    <ul class="df-ejes">${ejeProm.map(([k, p]) => `<li><span>${esc(DF_EJES[k])}</span><b>${p} %</b><i aria-hidden="true"><i style="width:${p}%"></i></i></li>`).join("")}</ul>
    <h3 class="ent-h">Equipos para trabajar</h3>
    <p class="hint">Cada uno junta estudiantes con distintos resultados, para que se expliquen entre ellos.</p>
    <ol class="df-grupos">${G.gr.map(g => `<li>${esc(g.join("; "))}</li>`).join("")}</ol>
    <details class="en-alta"><summary>Por estudiante y por pregunta</summary>
      <div class="gr-tw" tabindex="0" role="region" aria-label="Resultados por estudiante"><table class="df-tab"><thead><tr><th scope="col">Estudiante</th><th scope="col">Correctas</th><th scope="col">Nivel</th>${Object.values(DF_EJES).map(t => `<th scope="col">${esc(t)}</th>`).join("")}</tr></thead><tbody>
      ${res.slice().sort((x, y) => y.n - x.n).map(x => `<tr><th scope="row">${esc(x.a.n)}</th><td>${x.n} de ${DF_ITEMS.length}</td><td>${esc(x.niv[1])}</td>${Object.keys(DF_EJES).map(k => `<td>${Math.round(x.ejes[k] * 100)} %</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <div class="gr-tw" tabindex="0" role="region" aria-label="Resultados por pregunta"><table class="df-tab"><thead><tr><th scope="col">Pregunta</th><th scope="col">Eje</th><th scope="col">Correctas</th></tr></thead><tbody>${DF_ITEMS.map((it, i) => `<tr><th scope="row">${i + 1}</th><td>${esc(DF_EJES[it.e])}</td><td>${itemProm[i]} %</td></tr>`).join("")}</tbody></table></div></details>
    <p class="hint tra-aviso">Las preguntas son de Lapacho. Los niveles llevan los nombres de Aprender, pero los cortes son de Lapacho, no oficiales: hasta 40 %, hasta 60 %, hasta 85 % y más de 85 % de respuestas correctas.</p>
  </div>`;
  return h;
}
/* actividad para trabajar cada idea previa y simulación que sirve; va en una función para no cambiar el archivo de datos */
function dfHacer(id){ return ({m1:["Tiren una pelota hacia arriba y dibujen las fuerzas en tres momentos: mientras sube, en el punto más alto y mientras baja. Para cada flecha tienen que decir quién hace esa fuerza: cuando nadie la toca, la mano ya no empuja.", "tiro"], m2:["Suelten una bolita desde la misma rampa sobre una toalla, sobre cartón y sobre un vidrio. Midan hasta dónde llega y pregunten: si el piso no la frenara nada, ¿cuándo se detendría?", ""], m3:["Dos estudiantes enganchan dos dinamómetros y tiran, primero los dos y después uno solo: siempre marcan lo mismo. Con dos banditas elásticas iguales se ve que se estiran igual.", "choques"], m4:["Suelten juntas una hoja abierta y una moneda, y después la misma hoja hecha un bollo y la moneda. La hoja pesa igual las dos veces: lo que cambió es el aire.", "caida"], e1:["Sigan a un carrito en una pista y armen una tabla con la energía de altura y la de movimiento en tres puntos. Que comprueben que la suma da lo mismo si no hay rozamiento.", "rusa"], e2:["Dibujen la cadena de la energía de una linterna: pila, lamparita, luz y calor. Después hagan la de un celular y la de un ventilador, y busquen en cada una a dónde fue la energía.", ""], e3:["Froten las manos con fuerza durante diez segundos y digan qué sienten. Con eso, expliquen por qué quedan calientes los frenos de una bicicleta después de una bajada larga.", "plano"], c1:["Apoyen un cubito de hielo sobre el metal y otro sobre la madera, y anticipen cuál se derrite antes. Se derrite antes el del metal, que estaba a la misma temperatura pero conduce mejor el calor.", ""], c2:["Envuelvan un cubito de hielo en una media de lana y dejen otro afuera. El abrigado tarda más en derretirse: el abrigo no da calor, frena el paso del calor.", ""], c3:["Mezclen agua fría y tibia, primero en partes iguales y después el doble de una que de otra. Que escriban la temperatura que esperan antes de medirla con el termómetro.", "equil"], l1:["Den a cada grupo una pila de 1,5 V, una lamparita y un solo cable. Que dibujen todas las conexiones que probaron y marquen cuáles la encienden. El cable no tiene que unir directo los dos polos de la pila, porque se calienta.", "circuito"], l2:["Midan la corriente con un tester antes y después de la lamparita: da lo mismo. Sin tester, comparen dos lámparas iguales en serie: brillan igual, así que la primera no «gastó» corriente.", "circuito"]})[id] || ["", ""]; }
function dfTexto(r){ return r.map(x => x || "-").join("").replace(/-+$/, "").replace(/(.{4})(?=.)/g, "$1 "); }
function dfCuantas(n){ return !n ? "" : n === DF_ITEMS.length ? "Completa" : `${n} de ${DF_ITEMS.length}`; }
function modeloDiagFisPrueba(c){
  return {inst:c.escuela || "", titulo:"Diagnóstico de Física", subtitulo:"¿Qué sabemos antes de empezar?", faltaSub:"",
    datos:[["Nombre y apellido", ""], ["Curso", c.curso || ""], ["Fecha", ""]],
    secs:[{h:"Consigna", body:"Leé cada pregunta y marcá con una cruz la opción que te parece correcta. No es una prueba con nota: sirve para saber de dónde partimos. Si no sabés, elegí la que te parezca más razonable."},
      ...DF_ITEMS.map((it, i) => ({h:`${i + 1}. ${it.q}`, body:it.o.map((o, j) => `${DF_LETRAS[j]}) ${o}`).join("\n")}))],
    firmas:null};
}
function modeloDiagFisInforme(c){
  const res = dfResultados(c), G = dfGrupos(res);
  if (!res.length) return {inst:c.escuela || "", titulo:"Diagnóstico de Física: resultados", subtitulo:nombreCurso(c), faltaSub:"Curso", datos:[["Docente", c.docente || val("docente") || ""]],
    secs:[{h:"Sin respuestas cargadas", body:"Todavía no hay respuestas del curso. Cargalas en Mi curso › Diagnóstico y volvé a descargar el informe."}], firmas:null};
  return {inst:c.escuela || "", titulo:"Diagnóstico de Física: resultados", subtitulo:nombreCurso(c), faltaSub:"Curso",
    datos:[["Fecha", (c.diagFis || {}).fecha ? fechaCortaIso(c.diagFis.fecha) : ""], ["Estudiantes evaluados", String(res.length)], ["Docente", c.docente || val("docente") || ""]],
    secs:[
      {h:"Niveles", tableOnly:true, table:{head:["Nivel", "Estudiantes"], w:[5000, 4070], rows:DF_NIV.map(([k, t]) => [t, String(res.filter(x => x.niv[0] === k).length)])}},
      {h:"Por estudiante", tableOnly:true, table:{head:["Estudiante", "Correctas", "Nivel", ...Object.values(DF_EJES)], w:[2300, 1000, 1500, 1100, 1000, 1100, 1070], rows:res.slice().sort((x, y) => y.n - x.n).map(x => [x.a.n, `${x.n}/${DF_ITEMS.length}`, x.niv[1], ...Object.keys(DF_EJES).map(k => Math.round(x.ejes[k] * 100) + " %")])}},
      {h:"Ideas previas para trabajar", body:G.ideas.length ? toList(G.ideas.map(x => `${DF_EJES[x.it.e]} (pregunta ${DF_ITEMS.indexOf(x.it) + 1}): ${x.it.idea} Estudiantes: ${x.quienes.join("; ")}. Para trabajarla: ${dfHacer(x.it.id)[0]}`)) : "Ninguna idea previa se repite en dos o más estudiantes."},
      {h:"Grupos heterogéneos sugeridos", body:toList(G.gr.map((g, i) => `Grupo ${i + 1}: ${g.join("; ")}`))},
      {h:"Aclaración", body:"Preguntas propias de Lapacho sobre ideas previas. Los niveles usan los nombres de Aprender, pero los cortes (40 %, 60 % y 85 % de respuestas correctas) son de Lapacho y no oficiales."}
    ], firmas:null};
}
function renderCurTabV106(t){
  if (t !== "diag") return renderCurTabV72(t);
  state.tabs.cur = t;
  const c = cursoSel(); renderCurTop();
  if (!c) return renderCurTabV72("config");
  const P = $("cur-panel"); P.innerHTML = htmlDiagFis(c);
  requestAnimationFrame(() => lpGrafActivar(P));
}
let DF_T = 0;
function init86(){
  try {
    const tabs = $("cur-tabs");
    if (tabs && !tabs.querySelector('[data-tab="diag"]')){ const ref = tabs.querySelector('[data-tab="asis"]'); (ref || tabs.lastElementChild).insertAdjacentHTML(ref ? "beforebegin" : "afterend", `<button type="button" data-tab="diag" aria-pressed="false">Diagnóstico</button>`); }
    document.addEventListener("keydown", e => {
      const t = e.target; if (e.key !== "Enter" || !(t instanceof Element) || !t.dataset.dfa) return;
      e.preventDefault(); const L = [...document.querySelectorAll("[data-dfa]")], n = L[L.indexOf(t) + 1]; if (n) n.focus(); else t.blur();
    });
    document.addEventListener("change", e => {
      const t = e.target, c = (t.dataset && (t.dataset.dfa || t.hasAttribute("data-df-fecha"))) ? cursoSel() : null; if (!c) return;
      c.diagFis = c.diagFis || {resp:{}}; c.diagFis.resp = c.diagFis.resp || {};
      if (t.hasAttribute("data-df-fecha")){ c.diagFis.fecha = t.value; cguardar(); return; }
      const r = dfParse(t.value); c.diagFis.resp[t.dataset.dfa] = r.map(x => x || "-").join("").replace(/-+$/, "");
      if (cguardar()){
        /* se vuelve a dibujar después del cambio de foco, para no reemplazar el campo mientras lo deja */
        const id = t.id;
        clearTimeout(DF_T); DF_T = setTimeout(() => { if (!$("cur-panel") || state.tabs.cur !== "diag") return; const ab = $("df-carga") && $("df-carga").open, foco = document.activeElement && document.activeElement.id; renderCurTab("diag"); const d = $("df-carga"); if (d && ab) d.open = true; const n = $(foco && foco.startsWith("df-") ? foco : id); if (n && foco && foco.startsWith("df-")) n.focus(); }, 0);
      }
    });
    document.addEventListener("click", e => {
      const s = e.target.closest("[data-df-sim]"); if (s){ if (typeof window.lpSimulaciones === "function") window.lpSimulaciones(s.dataset.dfSim); return; }
      const b = e.target.closest("[data-df]"); if (!b) return; const c = cursoSel(); if (!c) return;
      if (b.dataset.df === "prueba") bajarDoc(modeloDiagFisPrueba(c), `diagnostico-fisica-${slug(c.curso)}`, "docx", "Prueba de diagnóstico descargada.");
      if (b.dataset.df === "informe") bajarDoc(modeloDiagFisInforme(c), `diagnostico-fisica-resultados-${slug(c.curso)}`, "docx", "Informe del diagnóstico descargado.");
    });
  } catch (e) { registrarError("init86", e, "aviso"); }
}

