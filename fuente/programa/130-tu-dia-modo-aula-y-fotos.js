/* ============================================================
   Tu día, modo aula, dictado y fotos
   ============================================================ */
const AULA = {cid:"", f:"", planId:"", n:1, tab:"clase", t:null, azar:"", azarId:"", salio:new Set(), grupos:[], bor:{}, cie:null, q:"asis"};
const TIMER = {total:0, resto:0, corriendo:false, id:0, etiqueta:""};

/* ---------- Tu día ---------- */
/* Versión 282: clases de los últimos siete días sin lista o sin tema, un aviso por curso */
async function semFalta(c, k, f){
  if (cdatos().sel !== c.id){ cdatos().sel = c.id; cguardar(); }
  if (k === "asis") CUR.asisF = f;
  await abrirMiCurso(k); if (k === "temas" && $("micurso").open) ltAbrir(c, f);
}
/* Evaluaciones de las últimas tres semanas que están en la agenda y no en «Notas» */
function avisosNotas(){
  const hoy = hoyIso(), d = lcMas(hoy, -21);
  return cursosVigentes().filter(enClases).flatMap(c => (c.agenda || []).filter(x => x.f < hoy && x.f >= d && agSinNota(c, x)).sort((a, b) => a.f.localeCompare(b.f)).slice(0, 2).map(x => ({f:"3", t:`Faltan las notas de «${sinPunto(x.t || "Evaluación")}», del ${dm(fechaDe(x.f))}, en ${c.curso}.`, act:`falta:notas:${x.id}`, cid:c.id})));
}
async function notasFalta(c, id){
  const x = (c.agenda || []).find(y => y.id === id); if (!x) return;
  const H = leerLista(HOJA_KEY, []).find(h => (h.cs || []).some(y => y.cid === c.id && y.fe === x.f)); if (H){ abrirCorregir(c, H.id); return; }
  if (cdatos().sel !== c.id){ cdatos().sel = c.id; cguardar(); }
  await abrirMiCurso("agenda"); if ($("micurso").open) agAccion(c, "agd-nota", {id});
}
/* Una evaluación o entrega que quedó en un día sin clase (paro, jornada, corte de luz). Las de una licencia van en sus propios pasos */
function avisosCaidas(){
  const hoy = hoyIso();
  return cursosVigentes().filter(enClases).flatMap(c => agCaidas(c, lcMas(hoy, -21), hoy).filter(x => !(perDe(c, x.f) || {}).lic).slice(0, 2).map(x => ({f:"3", t:`«${sinPunto(x.t || agTipo(x.tipo))}» de ${c.curso} era el ${dm(fechaDe(x.f))}, una clase que se perdió. Ponele otra fecha.`, act:`falta:pasar:${x.id}`, cid:c.id})));
}
function avisosSemana(){
  const hoy = hoyIso(), d7 = lcMas(hoy, -7), cie = new Set(cieCursos().map(x => x.c.id)), va = L => L.filter(f => f >= d7 && f < hoy).sort(), dias = L => listaNatural(L.map(f => dm(fechaDe(f))));
  return cursosVigentes().filter(c => enClases(c) && horTiene(c) && !cie.has(c.id)).map(c => {
    const A = va(asqSin(c)), T = (c.temas || []).length ? va(ltDatos(c).faltan.map(x => x.f)) : []; if (!A.length && !T.length) return null;
    const t = A.join() === T.join() ? `faltan la lista y el tema del ${dias(A)}` : [A.length ? `la lista del ${dias(A)}` : "", T.length ? `el tema del ${dias(T)}` : ""].filter(Boolean).join(" y ");
    return {f:"3", t:`En ${c.curso} ${/^faltan/.test(t) ? t : `${A.length && T.length ? "faltan" : "falta"} ${t}`}.`, act:`falta:${A.length ? "asis" : "temas"}:${A[0] || T[0]}`, cid:c.id};
  }).filter(Boolean);
}
document.addEventListener("click", e => {
  const b = e.target instanceof Element && e.target.closest('[data-tdact^="falta:"]'); if (!b) return;
  e.stopImmediatePropagation(); const [, k, f] = b.dataset.tdact.split(":"), c = cdatos().cursos.find(x => x.id === b.dataset.cid); if (c) (k === "notas" ? notasFalta : k === "pasar" ? async z => { cdatos().sel = z.id; cguardar(); await abrirMiCurso("agenda"); const x = document.querySelector("#cur-panel .agd-cai button"); if (x) x.focus(); } : (z, q) => semFalta(z, k, q))(c, f);
}, true);
function clasesDeHoy(){
  const hoy = new Date(), dia = hoy.getDay(), out = [];
  cursosDeAnio(hoy.getFullYear()).filter(c => !sinClases(hoy, c.escuela) && !(perDe(c, isoDe(hoy)) || {}).lic).forEach(c => horDe(c, isoDe(hoy)).forEach(h => { if (+h.dia === dia) out.push({c, h}); }));
  return out.sort((a, b) => (a.h.ini || "").localeCompare(b.h.ini || ""));
}
function avisosDelDiaV53(){
  const hoy = hoyIso(), en = n => { const d = new Date(); d.setDate(d.getDate() + n); return isoDe(d); }, lim7 = en(7), lim10 = en(10);
  const av = [];
  cdatos().cursos.forEach(c => {
    (c.agenda || []).filter(x => x.f >= hoy && x.f <= lim7 && !licEn(x.f, c.escuela)).forEach(x => av.push({f:x.f, t:`${fechaCortaIso(x.f).slice(0, 5)} · ${c.curso}: ${x.t}`, act:"agenda", cid:c.id}));
    (c.periodos || []).forEach((p, k) => { if (p.fin >= hoy && p.fin <= lim10) av.push({f:p.fin, t:`El ${nombrePeriodo(c, k)} de ${c.curso} cierra el ${dm(fechaDe(p.fin))}: prepará la planilla para preceptoría.`, act:"entregar", cid:c.id}); });
    const alerta = !enClases(c) ? 0 : alumnosActivos(c).filter(a => asisResumen(c, a.id).alerta).length;
    if (enClases(c)) av.push(...horAvisos(c, hoy, lim7));
    if (alerta) av.push({f:"9", t:`${alerta} ${alerta === 1 ? "estudiante" : "estudiantes"} de ${c.curso} ${alerta === 1 ? "supera" : "superan"} el límite de faltas.`, act:"asis", cid:c.id});
  });
  const y = new Date().getFullYear();
  [y, y + 1].forEach(yy => Object.entries((CAL[yy] || {}).feriados || {}).forEach(([f, n]) => { if (f >= hoy && f <= lim7 && fechaDe(f).getDay() % 6) av.push({f, t:`${dm(fechaDe(f))}: ${n}. No hay clases.`}); }));
  const ult = Math.max(leerPref().respaldo || 0, ultDrive131()), hayDatos = cdatos().cursos.some(c => alumnosActivos(c).length) || libLeer().length > 0;
  if (hayDatos && Date.now() - ult > 7 * 864e5 && !priDatos()) av.push({f:"0", t:ult ? `Hace ${Math.floor((Date.now() - ult) / 864e5)} días que no guardás una copia de seguridad.` : `Lo que cargaste está guardado solo en ${donde131()}: descargá una copia de seguridad.`, act:"respaldo"});
  av.push(...avisosLegajo(), ...avisosCargos());
  return av.sort((a, b) => a.f.localeCompare(b.f)).slice(0, 7);
}
let TD_DIA = ""; /* día que muestra «Hoy»: si la app quedó abierta de ayer, al volver se rearma */
function renderTuDiaBase(){
  const box = $("tudia");
  if (!box) return;
  const d = cdatos();
  const cl = clasesDeHoy(), av = avisosDelDia(), hoyY = new Date().getFullYear(), renov = cursosDeAnio(hoyY).length ? [] : cursosARenovar(hoyY);
  TD_DIA = hoyIso();
  box.hidden = false;
  if (!d.cursos.length && !av.length){ box.classList.add("td-vacio"); box.innerHTML = `${cabTuDia()}<p class="hint">Cuando cargues tus cursos y tu horario, acá vas a ver tus clases de hoy, quién viene faltando, qué tenés que corregir y los avisos de la Junta.</p><div class="cur-bar"><button type="button" class="btn btn-primary" data-tdact="config">Cargar mi primer curso</button></div>${rapidosTuDia()}`; return; }
  box.classList.remove("td-vacio");
  box.hidden = false;
  box.innerHTML = `${cabTuDia()}
    ${cl.length ? htmlRamaDia(cl)
      : renov.length ? `<p class="hint">${renov.length === 1 ? `Tu curso es del ciclo ${cicloDe(renov[0])}. Preparalo` : `Tus ${renov.length} cursos son del ciclo ${cicloDe(renov[0])}. Preparalos`} para ${hoyY}: se copian el horario y los criterios, y la lista queda vacía. Los datos de ${cicloDe(renov[0])} no se borran.</p>${htmlRenElegir(renov)}<div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-tdact="renovar">Preparar mis cursos de ${hoyY}</button></div>`
      : d.cursos.length ? `<p class="hint">${d.cursos.some(horTiene) ? textoSinClasesHoy() : `<button type="button" class="linkbtn" data-pri="hor">Cargá tu horario</button> y acá vas a ver las clases de cada día.`}</p>` : ""}
    ${av.length ? `<ul class="td-av">${av.map(a => `<li>${a.act ? `<button type="button" class="linkbtn" data-tdact="${esc(a.act)}" data-cid="${esc(a.cid || "")}">${esc(a.t)}</button>` : esc(a.t)}</li>`).join("")}</ul>` : ""}${rapidosTuDia()}`;
  try { renderPanel(); } catch (e) { logSilencioso(e); }
}

/* La rama del día (versión 213): cada clase es una flor de lapacho. Pimpollo, todavía no empezó; flor abierta, es la
   de ahora; sin flor, ya terminó. Así se ve de un vistazo cuál toca, y solo esa lleva los botones grandes. */
const RAMA_FLOR = `<svg class="td-fl" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${[0, 72, 144, 216, 288].map(g => `<path class="fl-p" d="M20 20C13 15 12.5 5.5 17 3.6c1.4-.6 2.2 .5 3 .5s1.6-1.1 3-.5C27.5 5.5 27 15 20 20z" transform="rotate(${g} 20 20)"/>`).join("")}<circle class="fl-c" cx="20" cy="20" r="4.2"/></svg>`;
const RAMA_PIMP = `<svg class="td-fl" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle class="fl-b" cx="20" cy="20" r="14"/><path class="fl-p" d="M20 7c6 5 8 11 6 17H14c-2-6 0-12 6-17z"/><path class="fl-v" d="M12.5 19c2 1.5 3.5 1.5 5 0 1.5 2 3.5 2 5 0 1.5 1.5 3 1.5 5 0 .5 8-2.5 12-7.5 12s-8-4-7.5-12z"/></svg>`;
const RAMA_FIN = `<svg class="td-fl" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle class="fl-f" cx="20" cy="20" r="5"/></svg>`;
let RAMA_CLAVE = "";
function ramaEstados(cl, ahora){
  const M = ahora == null ? new Date().getHours() * 60 + new Date().getMinutes() : ahora;
  const E = cl.map(({h}, i) => {
    const a = minDe(h.ini); if (a == null) return {e:"falta"};
    let b = minDe(h.fin); const sig = cl.slice(i + 1).map(x => minDe(x.h.ini)).find(x => x != null && x > a);
    if (b == null || b <= a) b = Math.min(a + 80, sig == null ? 1440 : sig);
    return M >= b ? {e:"fue"} : M >= a ? {e:"ya", n:b - M} : {e:"falta", n:a - M};
  });
  if (!E.some(x => x.e === "ya")){ const p = E.find(x => x.e === "falta" && x.n != null); if (p) p.e = "prox"; }
  return E;
}
function ramaTiempo(n){ const h = Math.floor(n / 60), m = n % 60; return [h ? `${h} h` : "", m || !h ? `${m} min` : ""].filter(Boolean).join(" "); }
function ramaTexto(x){ return x.e === "ya" ? `Ahora, ${x.n === 1 || x.n === 60 ? "queda" : "quedan"} ${ramaTiempo(x.n)}` : x.e === "prox" ? `Empieza en ${ramaTiempo(x.n)}` : x.e === "fue" ? "Terminó" : ""; }
function htmlRamaDia(cl){
  const E = ramaEstados(cl), hoy = hoyIso(); RAMA_CLAVE = E.map(x => x.e).join();
  return `<ul class="td-clases td-rama">${cl.map(({c, h}, i) => {
    const x = E[i], als = alumnosActivos(c), m = (c.asis || {})[hoy] || {}, marc = als.filter(a => m[a.id]).length, pres = als.filter(a => m[a.id] && m[a.id] !== "A").length;
    const lista = !als.length ? "" : marc ? `Lista: ${pres} de ${als.length} presentes${marc < als.length ? `, ${als.length - marc} sin marcar` : ""}` : x.e === "fue" ? "Sin tomar lista" : "";
    const P = lsemPlan(c, hoy, planesDelCurso(c)), T = (c.temas || []).find(t => t.f === hoy && t.tema), per = !!perDe(c, hoy), fue = x.e === "fue";
    const tema = T ? T.tema : P && P.t ? P.t + (P.d ? `, ${lcFirst(P.d)}` : "") : "", pie = per ? "" : fue ? (T ? "" : "Falta anotar el tema") : tema ? "" : "Sin planificar";
    const mas = per || T ? "" : fue ? `<button type="button" class="btn btn-sm" data-tdtema="${esc(c.id)}" aria-label="Anotar el tema, ${esc(c.curso)}">Anotar el tema</button>` : tema ? "" : `<button type="button" class="btn btn-sm" data-lsem="${P ? "abrir" : "nueva"}" data-cid="${esc(c.id)}" data-iso="${hoy}" data-ini="${esc(h.ini || "")}"${P ? ` data-plan="${esc(P.id)}"` : ""} aria-label="Planificar, ${esc(c.curso)}">Planificar</button>`;
    const t = ramaTexto(x), dest = x.e === "ya" || x.e === "prox";
    return `<li class="td-e-${esc(x.e)}"${x.e === "ya" ? ' aria-current="time"' : ""}>${x.e === "ya" ? RAMA_FLOR : x.e === "fue" ? RAMA_FIN : RAMA_PIMP}
      <div class="td-cu"><div class="td-info"><span class="td-h">${esc(h.ini)}${h.fin ? "–" + esc(h.fin) : ""}${t ? ` <span class="td-est">${t}</span>` : ""}</span><span class="td-c">${esc(c.curso)} · ${esc(nombreMateria(c.materia))}${c.escuela ? `<small>${esc(c.escuela)}</small>` : ""}${tema ? `<small class="td-tema">${esc(tema)}</small>` : ""}${lista ? `<small class="td-lista">${lista}</small>` : ""}${pie ? `<small class="td-lista">${pie}</small>` : ""}</span></div>
      <div class="td-bts"><button type="button" class="btn btn-sm${dest ? " btn-primary" : ""}" data-aula="${esc(c.id)}" aria-label="Modo aula, ${esc(c.curso)}">Modo aula</button>${als.length && (x.e === "ya" || (x.e === "fue" && !marc)) ? `<button type="button" class="btn btn-sm" data-tdlista="${esc(c.id)}" aria-label="Tomar lista, ${esc(c.curso)}">${marc ? "Ver la lista" : "Tomar lista"}</button>` : ""}${mas}</div></div></li>`; }).join("")}</ul>`;
}
/* cada medio minuto: cambia el tiempo que queda y, si una clase empezó o terminó, vuelve a dibujar «Hoy» */
function ramaAlDia(){
  const ul = document.querySelector("#tudia .td-rama"); if (!ul || document.hidden || !ul.offsetParent) return;
  const cl = clasesDeHoy(); if (cl.length !== ul.children.length) return;
  const E = ramaEstados(cl);
  if (E.map(x => x.e).join() !== RAMA_CLAVE){ renderTuDia(); return; }
  E.forEach((x, i) => { const s = ul.children[i].querySelector(".td-est"), t = ramaTexto(x); if (s && s.textContent !== t) s.textContent = t; });
}
setInterval(() => { try { ramaAlDia(); } catch (e) { logSilencioso(e); } }, 30000);
document.addEventListener("visibilitychange", () => { try { ramaAlDia(); } catch (e) { logSilencioso(e); } });

/* ---------- Modo aula ---------- */
async function abrirAula(cid){
  if (!(await exigirPIN())) return;
  const d = cdatos();
  if (cid) d.sel = cid;
  const c = cursoSel();
  if (!c){ abrirMiCurso("config"); return; }
  if (!alumnosActivos(c).length){ toast("Primero cargá la lista del curso."); abrirMiCurso("config"); return; }
  if ($("micurso").open) cerrarDialogo("micurso");
  const llevados = AULA.llevados && AULA.cid === c.id && AULA.grupos.length; AULA.llevados = false; AULA.cid = c.id; AULA.f = hoyIso(); AULA.azar = AULA.azarId = ""; AULA.salio.clear(); AULA.val = ""; AULA.cie = null; AULA.q = "asis"; $("aula-panel").innerHTML = ""; if (!llevados){ const h = gpDeHoy(c); AULA.grupos = h ? gpAula(c, h) : []; AULA.gref = h ? h.id : ""; }
  const sug = claseDeHoy(c);
  AULA.planId = sug.planId; AULA.n = sug.n;
  $("aula").hidden = false; document.body.style.overflow = "hidden";
  $("aula-t").textContent = `${c.curso} · ${nombreMateria(c.materia)}`;
  $("aula-sub").textContent = cap(fechaLarga(AULA.f));
  setTab("aula", "clase");
  { const y = $("aula-panel").querySelector(".mom.ya"), P = $("aula-panel"); P.scrollTop = y && y.previousElementSibling && y.previousElementSibling.classList.contains("mom") ? y.offsetTop - P.offsetTop - 6 : 0; }
}
function cerrarAula(){
  aulaTomarBor(); const cid = AULA.cid, f = AULA.f, k = aulaBorK(), b = AULA.bor[k];
  if (b && !$("aula").hidden) toast("Lo que escribiste en «Cierre» no se guardó en el libro de temas.", {label:"Guardar", fn:() => { const c = cdatos().cursos.find(x => x.id === cid); if (c && AULA.bor[k]) aulaGuardarEn(c, f, AULA.bor[k]); }});
  $("aula-panel").innerHTML = ""; AULA.cie = null; $("aula").hidden = true; document.body.style.overflow = ""; pararTimer(); renderTuDia(); }
function claseDeHoy(c){
  const hoy = hoyIso(), planes = planesDelCurso(c);
  for (const e of planes){
    const v = e.data.v;
    if (e.data.modo === "secuencia"){
      const N = +v.nclases || 5, dias = (v.dias || "").split(",").map(Number).filter(n => n >= 1 && n <= 5);
      const fs = fechasClases(v.fecha, dias, N, deEscDe(v.institucion, c), c).fechas.map(isoDe);
      const k = fs.indexOf(hoy); if (k > -1) return {planId:e.id, n:k + 1};
    } else if (v.fecha === hoy) return {planId:e.id, n:1};
  }
  { const p = lsemPlan(c, hoy, planes); if (p) return {planId:p.id, n:+(/^Clase (\d+)/.exec(p.d) || [])[1] || 1}; }
  /* Versión 282: sin una para hoy, solo sirve una que no tenga fecha (o la anual). Nunca la de otro día, la de otro curso ni la de ejemplo */
  const s = planes.filter(e => e.data.modo === "anual" || !e.data.v.fecha).sort((a, b) => (a.data.modo === "anual") - (b.data.modo === "anual") || (b.upd || 0) - (a.upd || 0))[0];
  if (s) return {planId:s.id, n:1};
  const ab = !state.example && !planes.length && state.planId && lpPlanCoincide({data:{v:{materia:val("materia"), anio:val("anio"), curso:val("curso"), ciclo:val("ciclo")}}}, c, cdatos().cursos) && (!val("fecha") || val("fecha") === hoy);
  return {planId:ab ? state.planId : "", n:1};
}
/* La última clase anotada de este curso antes de ese día, y lo que quedó pendiente en ella («Anotar lo que quedó») */
function clAnterior(c, iso){
  const t = (c.temas || []).filter(x => x && x.f && x.f < iso && x.f >= lcMas(iso, -30) && x.tema).sort((a, b) => b.f.localeCompare(a.f))[0]; if (!t) return null;
  const q = /Queda para la próxima:\s*([^\n]+)/i.exec(t.obs || ""); return {f:t.f, tema:t.tema, q:q ? sinPunto(q[1].trim()) : ""};
}
/* La planificación anterior del curso, para seguir con ella si hoy no hay otra */
function aulaAnterior(c){
  return planesDelCurso(c).filter(e => e.data.modo === "clase" && e.data.v.fecha && e.data.v.fecha < AULA.f && e.data.v.tema).sort((a, b) => b.data.v.fecha.localeCompare(a.data.v.fecha))[0] || null;
}
function htmlAulaSin(c){
  const a = aulaAnterior(c), b = aulaBloque(c);
  return `<section class="aul-sin"><h3>Esta clase no está planificada</h3><p>Igual podés tomar lista, usar las herramientas y anotar el tema en «Cierre».</p><div class="cur-bar">${a ? `<button type="button" class="btn btn-sm btn-primary" data-aact="seguir" data-id="${esc(a.id)}">Seguir con «${esc(a.data.v.tema)}», del ${dm(fechaDe(a.data.v.fecha))}</button>` : ""}${b ? `<button type="button" class="btn btn-sm" data-aact="planear">Planificarla ahora</button>` : ""}</div></section>`;
}
function planAula(){
  const lib = libLeer(), e = lib.find(x => x.id === AULA.planId);
  return e ? e.data : (AULA.planId && AULA.planId === state.planId ? foto() : null);
}
/* Versión 217: horario de cada momento según el del curso, y pasos hechos (solo en memoria, del día) */
const AULA_HECHO = new Set();
const aulaClave = (i, j) => [AULA.cid, AULA.f, AULA.planId, AULA.n, i, j].join("|");
function aulaBloque(c){ /* la clase de hoy de este curso: la de ahora, la que sigue o la última */
  const dia = (fechaDe(AULA.f) || new Date()).getDay(), hs = horDe(c, AULA.f || hoyIso()).filter(h => +h.dia === dia && minDe(h.ini) != null).sort((a, b) => minDe(a.ini) - minDe(b.ini));
  if (!hs.length) return null;
  const E = ramaEstados(hs.map(h => ({c, h}))); let i = E.findIndex(x => x.e === "ya"); if (i < 0) i = E.findIndex(x => x.e === "prox"); if (i < 0) i = hs.length - 1;
  const ini = minDe(hs[i].ini), f = minDe(hs[i].fin); return {ini, fin:f != null && f > ini ? f : null};
}
function aulaTramos(c, ms){
  const b = aulaBloque(c); if (!b || !ms.length) return [];
  if (ms.length === 1){ const z = b.fin || (ms[0].min ? b.ini + ms[0].min : null); return z ? [[b.ini, z]] : []; }
  const tot = ms.reduce((s, m) => s + (m.min || 0), 0); if (!tot || ms.some(m => !m.min)) return [];
  let t = b.ini; return ms.map(m => { const a = t; t += m.min; return [a, t]; });
}
function aulaAlDia(){
  const P = $("aula-panel"); if (!P || $("aula").hidden) return;
  aulaRelojPintar();
  const h = new Date(), M = h.getHours() * 60 + h.getMinutes(), hoy = AULA.f === hoyIso();
  P.querySelectorAll(".mom[data-a]").forEach(s => {
    const a = +s.dataset.a, z = +s.dataset.z, ya = hoy && M >= a && M < z, q = s.querySelector(".mom-q");
    s.classList.toggle("ya", ya);
    const t = ya ? `. Ahora, ${z - M === 1 ? "queda" : "quedan"} ${ramaTiempo(z - M)}` : ""; if (q && q.textContent !== t) q.textContent = t;
  });
}
setInterval(() => { try { aulaAlDia(); } catch (e) { logSilencioso(e); } }, 15000);
document.addEventListener("visibilitychange", () => { try { aulaAlDia(); } catch (e) { logSilencioso(e); } });
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-aulapaso]"); if (!b) return;
  const k = aulaClave(...b.dataset.aulapaso.split(":")), h = !AULA_HECHO.has(k); if (h) AULA_HECHO.add(k); else AULA_HECHO.delete(k);
  b.setAttribute("aria-pressed", String(h));
});
function momentosAula(d){
  if (!d) return [];
  const v = d.v;
  if (d.modo === "secuencia"){
    const n = AULA.n;
    return [{t:`Clase ${n}${v[`sc${n}_t`] ? ": " + v[`sc${n}_t`] : ""}`, txt:v[`sc${n}_a`] || "", min:minutos(v.tiempo) || 0, ev:v[`sc${n}_e`] || ""}];
  }
  if (d.modo === "proyecto"){
    const sem = Math.max(1, Math.min(+v.semanas || 6, v.fecha ? lunesProyecto(fechaDe(v.fecha), 60).filter(x => isoDe(x) <= hoyIso()).length : 1));
    const rows = parseSemanal(v.semanal || ""), fase = etapasSemanas(+v.semanas || 6).findIndex(([a, b]) => sem >= a && sem <= b);
    return [{t:`Semana ${sem}${rows[sem - 1] ? ": " + rows[sem - 1][1] : ""}`, txt:fase > -1 ? v[ETAPAS[fase].id] || "" : "", min:minutos(v.tiempo) || 0}];
  }
  if (d.modo === "anual") return [{t:"Planificación anual", txt:"Abrí una unidad como secuencia para usar el modo aula clase por clase.", min:0}];
  const r = reparto(minutos(v.tiempo));
  return [{t:"Inicio", txt:v.inicio || "", min:r ? r.ini : 0}, {t:"Desarrollo", txt:v.desarrollo || "", min:r ? r.des : 0}, {t:"Cierre", txt:v.cierre || "", min:r ? r.cie : 0}];
}
function renderAula(t){
  aulaTomarBor(); if (t !== "cierre") AULA.cie = null;
  const otra = AULA.tab !== t; AULA.tab = t;
  const c = cursoSel(), P = $("aula-panel");
  $("aula").querySelectorAll('[data-tabs="aula"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === t)));
  if (!c){ P.innerHTML = ""; return; }
  if (t === "lista") P.innerHTML = htmlAulaLista(c);
  else if (t === "herr") P.innerHTML = htmlAulaHerr(c);
  else if (t === "cierre") P.innerHTML = htmlAulaCierre(c);
  else P.innerHTML = htmlAulaClase(c);
  aulaAlDia(); if (otra) P.scrollTop = 0;
  requestAnimationFrame(() => { growAll(P); ponerMics(P); if (t === "cierre") pintarFotosAula(c); });
  pintarTimer();
}
function htmlAulaClaseV79(c){
  const planes = planesDelCurso(c), d = planAula();
  const opciones = planes.map(e => `<option value="${esc(e.id)}"${e.id === AULA.planId ? " selected" : ""}>${esc(tituloPlan(e.data))}</option>`).join("");
  const N = d && d.modo === "secuencia" ? +d.v.nclases || 5 : 0, ant = clAnterior(c, AULA.f);
  const ms = momentosAula(d), T = aulaTramos(c, ms), hm = aulaHm, bl = aulaBloque(c), sobra = bl && bl.fin && T.length ? T[T.length - 1][1] - bl.fin : 0;
  const av = d && AULA.f === hoyIso() && planes.length && !lsemPlan(c, AULA.f, planes) ? "Ninguna planificación de este curso tiene fecha de hoy. Podés elegir otra en la lista." : "";
  return `<div class="aula-bar">${planes.length ? `<select data-ain="plan" aria-label="Planificación">${AULA.planId ? "" : `<option value="" selected>Sin planificación para hoy</option>`}${opciones}${AULA.planId && !planes.some(e => e.id === AULA.planId) && d ? `<option value="${esc(AULA.planId)}" selected>${esc(tituloPlan(d))}</option>` : ""}</select>` : `<span class="hint">${d ? esc(tituloPlan(d)) : ""}</span>`}
      ${N ? `<select data-ain="n" aria-label="Clase">${Array.from({length:N}, (_, i) => `<option value="${i + 1}"${i + 1 === AULA.n ? " selected" : ""}>Clase ${i + 1}</option>`).join("")}</select>` : ""}</div>
    ${av ? `<p class="hint aul-av">${av}</p>` : ""}${sobra > 0 ? `<p class="hint aul-av">Lo planificado dura ${ramaTiempo(sobra)} más que la clase.</p>` : ""}
    ${ant && ant.q ? `<div class="aul-queda"><b>Quedó de la clase del ${dm(fechaDe(ant.f))}</b><p>${esc(cap(ant.q))}.</p></div>` : ""}
    ${ms.length ? ms.map((m, i) => `<section class="mom"${T[i] ? ` data-a="${T[i][0]}" data-z="${T[i][1]}"` : ""}><div class="mom-h"><div><h3>${esc(m.t)}</h3>${T[i] ? `<p class="mom-hr">${hm(T[i][0])} a ${hm(T[i][1])}<span class="mom-q"></span></p>` : ""}</div>${m.min ? `<button type="button" class="btn btn-sm" data-atimer="${m.min}" data-label="${esc(m.t)}">${m.min} min</button>` : ""}</div>${m.txt ? `<ul class="mom-p">${itemsLista(m.txt).map((x, j) => d.modo === "anual" || /^\$[^$]+\$$/.test(x) ? `<li class="paso-f">${esc(x)}</li>` : `<li><button type="button" class="paso" data-aulapaso="${i}:${j}" aria-pressed="${AULA_HECHO.has(aulaClave(i, j))}">${esc(x)}</button>${ruEnPaso(x)}</li>`).join("")}</ul>` : `<p class="hint">Sin actividades cargadas.</p>`}${m.ev ? `<p class="hint">Evidencia: ${esc(m.ev)}</p>` : ""}</section>`).join("")
      : AULA.planId ? `<p class="hint">Esta planificación todavía no tiene actividades. Igual podés tomar lista, usar las herramientas y registrar la clase.</p>` : htmlAulaSin(c)}
    ${d && consignasDe(d.v.ficha || "").length ? `<button type="button" class="btn btn-sm" data-aact="consignas">Mostrar las consignas en pantalla completa</button>` : ""}`;
}
/* Versión 268: el reloj de la clase, a la vista en las cuatro pestañas, y lo escrito en «Cierre» que no se pierde.
   AULA.bor guarda, solo en memoria, lo que se escribió sin guardar en cada curso y día. */
function aulaRelojDe(c, M){
  if (!c || AULA.f !== hoyIso() || asqAviso(c, AULA.f)) return "";
  const b = aulaBloque(c); if (!b) return "";
  const T = aulaTramos(c, momentosAula(planAula())), fin = b.fin || (T.length ? T[T.length - 1][1] : null); if (!fin) return "";
  const S = T.filter(t => t[0] < fin).map(([a, z]) => [a, Math.min(z, fin)]); if (!S.length) S.push([b.ini, fin]); else if (S[S.length - 1][1] < fin) S.push([S[S.length - 1][1], fin]);
  const q = fin - M, sin = M >= fin && AULA.tab !== "cierre" && !(c.temas || []).some(t => t.f === AULA.f);
  const t = M < b.ini ? `Empieza a las ${aulaHm(b.ini)}, en ${ramaTiempo(b.ini - M)}` : M < fin ? `${q === 1 || q === 60 ? "Queda" : "Quedan"} ${ramaTiempo(q)} de clase` : `La clase terminó a las ${aulaHm(fin)}`;
  return `<p class="aul-rt"><b>${t}</b>${M < fin ? `<span>hasta las ${aulaHm(fin)}</span>` : sin ? `<button type="button" class="linkbtn" data-aulir="cierre">Registrar la clase</button>` : ""}</p><div class="aul-rb" aria-hidden="true">${S.map(([a, z]) => `<i class="${M >= z ? "fue" : M >= a ? "ya" : ""}" style="flex-grow:${z - a};--v:${M >= z ? 100 : M <= a ? 0 : Math.round((M - a) / (z - a) * 100)}%"></i>`).join("")}</div>`;
}
const aulaHm = n => `${Math.floor(n / 60) % 24}:${pad2(n % 60)}`;
function aulaRelojPintar(){
  const x = $("aula-reloj"); if (!x || $("aula").hidden) return;
  const d = new Date(), h = aulaRelojDe(cursoSel(), d.getHours() * 60 + d.getMinutes()); if (x.dataset.h !== h){ x.dataset.h = h; x.innerHTML = h; }
}
/* La lista: qué pasó hoy, las cinco clases anteriores de cada estudiante y, en el celular, un renglón por persona */
function aulaResumenLista(c){
  const als = alumnosActivos(c), m = (c.asis || {})[AULA.f] || {}, A = als.filter(a => m[a.id] === "A"), marc = als.filter(a => m[a.id]).length;
  if (!marc) return "Todavía no tomaste lista.";
  return `${marc - A.length} de ${als.length} presentes.${A.length ? ` ${A.length === 1 ? "Ausente" : "Ausentes"}: ${A.slice(0, 4).map(a => a.n).join("; ")}${A.length > 4 ? ` y ${A.length - 4} más` : ""}.` : ""}`;
}
const aulaConducta = (c, aid) => { const L = (c.cond || []).filter(k => k && k.aid === aid && k.f === AULA.f), p = L.filter(k => k.tipo === "+"), n = L.filter(k => k.tipo !== "+"); return L.length ? `Hoy: ${cdCuantas({pos:p, neg:n}, true)}` : ""; };
function aulaTodosBot(c){
  const n = alumnosActivos(c).length, sin = n - asqMarcas(c, AULA.f);
  return sin ? `<button type="button" class="btn btn-sm${sin === n ? " btn-primary" : ""}" data-act="asis-todos">${sin === n ? "Todos presentes" : sin === 1 ? "Marcar presente a quien falta" : `Marcar presentes a los ${sin} que faltan`}</button>` : "";
}
function aulaFila(c, a, i, F, T){
  const m = (c.asis || {})[AULA.f] || {}, r = asisResumen(c, a.id), s = asqSeguidas(c, a.id, T), k = aulaConducta(c, a.id), id = esc(a.id), n = esc(a.n);
  return `<li data-aid="${id}"><span class="la-n">${i + 1}</span><span class="la-nom">${n}<span class="asq-l">${F.length ? asqRastro(c, a.id, F) : ""}<small class="la-est${r.alerta ? " alerta" : ""}" id="las-${id}">${textoFaltas(r)}</small></span>${s ? `<small class="aul-seg">Venía de ${s.n} faltas seguidas</small>` : ""}<small class="aul-k"${k ? "" : " hidden"}>${k}</small></span>
    <span class="asis-btns" role="group" aria-label="Asistencia de ${n}">${ASIS.map(([q, l]) => `<button type="button" class="ab ab-${q}" data-asis="${id}:${q}" aria-pressed="${m[a.id] === q}" title="${l}" aria-label="${l}">${q}</button>`).join("")}</span>
    <span class="cond-q" role="group" aria-label="Conducta de ${n}"><button type="button" class="cq pos" data-cq="${id}:+" aria-expanded="false" aria-label="Conducta positiva de ${n}">+</button><button type="button" class="cq neg" data-cq="${id}:-" aria-expanded="false" aria-label="Conducta a mejorar de ${n}">−</button></span></li>`;
}
function htmlAulaLista(c){
  if (AULA.uno != null) return htmlListaUno(c);
  const als = alumnosActivos(c), T = asqTomadas(c).filter(f => f < AULA.f), F = T.slice(-5), av = asqAviso(c, AULA.f), q = AULA.q === "cond" ? "cond" : "asis";
  return `<div class="aul-lc"><p class="cla-res" id="as-res" role="status">${esc(aulaResumenLista(c))}</p>${av ? `<p class="aviso-c">${esc(av)}</p>` : ""}
    <div class="seg per-sel aul-q" role="group" aria-label="Qué vas a anotar"><button type="button" data-aulq="asis" aria-pressed="${q === "asis"}">Asistencia</button><button type="button" data-aulq="cond" aria-pressed="${q === "cond"}">Conducta</button></div>
    <div class="aula-bar aul-lb"><span id="aul-todos">${aulaTodosBot(c)}</span><button type="button" class="btn btn-sm" data-uno="ini">Pasar lista de a uno</button></div></div>
    <ul class="lista-asis aula-lista" data-q="${q}">${als.map((a, i) => aulaFila(c, a, i, F, T)).join("")}</ul>${F.length ? `<p class="hint aul-ley">Al lado del nombre, las últimas ${F.length === 1 ? "clase" : `${F.length} clases`}: redonda, vino; cuadrada, faltó; media, llegó tarde o se retiró. Tocar el nombre también cambia la marca.</p>` : ""}`;
}
function aulaPintarLista(c){
  const P = $("aula-panel"), r = P.querySelector("#as-res"), t = P.querySelector("#aul-todos"); if (!r) return;
  const s = aulaResumenLista(c); if (r.textContent !== s) r.textContent = s;
  if (t){ const h = aulaTodosBot(c); if (t.innerHTML !== h) t.innerHTML = h; }
}
function aulaTodos(c){
  const m = {...((c.asis || {})[AULA.f] || {})}, f = AULA.f, cid = c.id, n = alumnosActivos(c).length - asqMarcas(c, f);
  todosPresentes(c, f); aulaPinta("lista");
  toast(n === 1 ? "Marcaste presente a quien faltaba." : `Marcaste presentes a ${n}.`, {label:"Deshacer", fn:() => { const x = cdatos().cursos.find(y => y.id === cid); if (!x) return; if (Object.keys(m).length) x.asis[f] = m; else delete x.asis[f]; cguardar(); if (!$("aula").hidden && AULA.cid === cid) aulaPinta("lista"); }});
}
/* vuelve a dibujar la pestaña solo si es la que se está viendo, sin mover la pantalla */
function aulaPinta(t){ if (AULA.tab !== t) return; const P = $("aula-panel"), y = P.scrollTop; renderAula(t); P.scrollTop = y; }
/* Conducta: las opciones se abren debajo del renglón y quedan marcadas las que ya se anotaron hoy */
function aulaCqCerrar(foco){
  const x = $("cq-pop"); if (!x) return; const b = $("aula-panel").querySelector('[data-cq][aria-expanded="true"]');
  x.remove(); if (b){ b.setAttribute("aria-expanded", "false"); if (foco) b.focus({preventScroll:true}); }
}
function aulaCqAbrir(c, b){
  const ya = b.getAttribute("aria-expanded") === "true"; aulaCqCerrar(ya); if (ya) return;
  const [aid, tipo] = b.dataset.cq.split(":"), a = c.alumnos.find(x => x.id === aid); if (!a) return;
  const hay = t => (c.cond || []).some(k => k.aid === aid && k.f === AULA.f && k.tipo === tipo && norm(k.t) === norm(t));
  b.closest("li").insertAdjacentHTML("afterend", `<li id="cq-pop" class="cq-pop" data-aid="${esc(aid)}" data-tipo="${esc(tipo)}"><b>${tipo === "+" ? "Algo positivo" : "Algo a mejorar"} de ${esc(a.n)}</b><div class="cdt-op cond-chips">${cdOpciones(c, tipo).map(x => `<button type="button" class="cchip ${tipo === "+" ? "pos" : "neg"}" data-cqt="${esc(x)}" aria-pressed="${hay(x)}">${esc(x)}</button>`).join("")}</div><button type="button" class="linkbtn" data-cqt="">Cerrar</button></li>`);
  b.setAttribute("aria-expanded", "true"); const p = $("cq-pop"); p.scrollIntoView({block:"nearest"}); p.querySelector("button").focus({preventScroll:true});
}
function aulaCqPinta(aid){
  const c = cursoSel(), li = c && [...$("aula-panel").querySelectorAll("li[data-aid]:not(.cq-pop)")].find(x => x.dataset.aid === aid); if (!li) return;
  const s = li.querySelector(".aul-k"), t = aulaConducta(c, aid); if (s){ s.textContent = t; s.hidden = !t; }
}
function aulaCqAnotar(c, t){
  const p = $("cq-pop"), aid = p.dataset.aid, tipo = p.dataset.tipo, x = (c.cond || []).filter(k => k.aid === aid && k.f === AULA.f && k.tipo === tipo && norm(k.t) === norm(t)).pop();
  aulaCqCerrar(true);
  const ver = () => { cguardar(); aulaCqPinta(aid); };
  if (x){ c.cond = c.cond.filter(k => k.id !== x.id); ver(); toast(`Sacaste: ${lcFirst(sinPunto(x.t))}.`, {label:"Deshacer", fn:() => { c.cond.push(x); ver(); }}); return; }
  const r = registrarConducta(c, aid, tipo, t, AULA.f); aulaCqPinta(aid);
  if (r) toast(`${r.tipo === "+" ? "Positiva" : "A mejorar"}: ${lcFirst(sinPunto(r.t))}.`, {label:"Deshacer", fn:() => { c.cond = c.cond.filter(k => k.id !== r.id); ver(); }});
}
function presentesHoy(c){
  const m = (c.asis || {})[AULA.f] || {}, als = alumnosActivos(c);
  const p = als.filter(a => m[a.id] === "P" || m[a.id] === "T" || m[a.id] === "R");
  return p.length ? p : als;
}
/* Elegir al azar sin repetir: nadie sale dos veces hasta que hayan salido todos. AULA.salio, solo en memoria */
function aulaAzarNota(c){
  const p = presentesHoy(c), n = p.filter(a => AULA.salio.has(a.id)).length, sin = !asqMarcas(c, AULA.f);
  return `${sin ? "Todavía no tomaste lista, así que entra todo el curso." : `Entre ${p.length === 1 ? "la única persona presente" : `las ${p.length} personas presentes`}.`} ${n ? `Ya ${n === 1 ? "salió 1" : `salieron ${n}`} de ${p.length}.` : "Nadie sale dos veces hasta que hayan salido todos."}`;
}
function aulaAzar(c){
  const p = presentesHoy(c); if (!p.length) return;
  let L = p.filter(a => !AULA.salio.has(a.id)); if (!L.length){ const u = AULA.azarId; AULA.salio.clear(); L = p.length > 1 ? p.filter(a => a.id !== u) : p; }
  const a = L[Math.floor(Math.random() * L.length)]; AULA.salio.add(a.id); AULA.azar = a.n; AULA.azarId = a.id;
}
const aulaGrupo = g => `<span class="aul-g">${g.map(x => `<span>${esc(x)}</span>`).join("")}</span>`;
function htmlAulaHerrBase(c){
  const N = [1, 3, 5, 10, 15];
  return `<section class="herr"><h3>Elegir al azar</h3><p class="hint" id="aul-azn">${esc(aulaAzarNota(c))}</p><div class="azar" id="azar" role="status">${esc(AULA.azar || "")}</div><div class="aula-bar"><button type="button" class="btn btn-primary" data-aact="azar">Elegir</button><button type="button" class="btn btn-sm" data-aact="azar-ver"${AULA.azar ? "" : " hidden"}>Pantalla completa</button><button type="button" class="linkbtn" data-aact="azar-cero"${AULA.salio.size ? "" : " hidden"}>Empezar de nuevo</button></div></section>
    <section class="herr"><h3>Temporizador</h3><div class="aula-bar" role="group" aria-label="Minutos">${N.map(n => `<button type="button" class="btn btn-sm" data-aulmin="${n}">${n} min</button>`).join("")}</div><div class="aula-bar"><label>Otra cantidad de minutos <input type="number" id="tm-min" min="1" max="180" value="${AULA.tmMin || 20}"></label><button type="button" class="btn btn-sm" data-aact="timer">Empezar</button></div><p class="hint">El tiempo queda arriba, a la vista en todas las pestañas.</p></section>
    <section class="herr aul-ancho"><h3>Armar grupos</h3><div class="aula-bar"><label>Integrantes por grupo <input type="number" id="gr-n" min="2" max="10" value="${AULA.grN || 4}"></label><select id="gr-modo" aria-label="Cómo armarlos"><option value="azar">Al azar</option><option value="eq"${AULA.grModo === "eq" ? " selected" : ""}>Equilibrados según las notas</option><option value="acomp"${AULA.grModo === "acomp" ? " selected" : ""}>Para acompañarse (sin extremos)</option></select><button type="button" class="btn btn-sm" data-aact="grupos">Armar</button>${AULA.grupos.length ? `<button type="button" class="btn btn-sm" data-aact="grupos-ver">Pantalla completa</button>` : ""}</div>
      <ol class="grupos">${AULA.grupos.map(g => `<li>${aulaGrupo(g)}</li>`).join("")}</ol></section>`;
}
/* Los pasos que se tildaron en «La clase»: no cuentan las fórmulas ni los resultados para controlar */
function aulaPasos(){
  const d = planAula(); if (!d || d.modo === "anual") return [];
  return momentosAula(d).flatMap((m, i) => itemsLista(m.txt).map((x, j) => ({x, i, h:AULA_HECHO.has(aulaClave(i, j))}))).filter(p => !/^\$[^$]+\$$/.test(p.x) && !/^(?:Resultado para controlar|Fórmulas?\b|Donde\b)/i.test(p.x));
}
/* Un paso dicho en pocas palabras, para el libro de temas */
function aulaCorto(x, n = 150){
  let t = x.split(/:\s+(?=[«“"¿])|\.\s+(?=[A-ZÁÉÍÓÚÑ¿«])/)[0].replace(/,?\s+(?:y|e)\s+(?:se\s+)?(?:pregunta|preguntan|plantea|plantean)$/i, "").trim();
  if (t.length > n) t = t.slice(0, n).replace(/\s+\S*$/, "").replace(/\s*\([^)]*$/, "").replace(/(?:\s+(?:y|e|o|a|al|de|del|el|la|las|los|un|una|con|sin|para|por|en|que|se|su|sus))+$/i, "").replace(/[\s,;:(«]+$/, "") + "…";
  return t.replace(/[.:]$/, "");
}
const aulaBorK = () => `${AULA.cid}|${AULA.f}`;
function aulaCierreBase(c){
  const d = planAula(), ms = momentosAula(d), ex = (c.temas || []).find(t => t.f === AULA.f), H = aulaPasos().filter(p => p.h);
  if (ex) return {tema:ex.tema || "", act:ex.act || "", obs:ex.obs || "", val:ex.val || "", ya:true};
  return {tema:(d ? (d.modo === "secuencia" ? d.v[`sc${AULA.n}_t`] || d.v.tema : d.modo === "proyecto" ? (ms[0] || {}).t : d.v.tema) : "") || "",
    act:(H.length ? H.map(p => p.x) : d && d.modo === "anual" ? [] : ms.map(m => itemsLista(m.txt)[0]).filter(Boolean)).map(x => aulaCorto(x)).join(". "), obs:"", val:""};
}
/* antes de volver a dibujar o de salir: lo que se cambió en «Cierre» queda en AULA.bor */
function aulaTomarBor(){
  const t = $("au-tema"); if (!t || !AULA.cie || AULA.cie.k !== aulaBorK()) return;
  const o = {tema:t.value, act:$("au-act").value, obs:$("au-obs").value, val:AULA.val || ""}, b = AULA.cie.b;
  if (["tema", "act", "obs", "val"].some(k => o[k].trim() !== b[k].trim())) AULA.bor[AULA.cie.k] = o; else delete AULA.bor[AULA.cie.k];
}
function aulaFin(c){
  const n = alumnosActivos(c).length, m = asqMarcas(c, AULA.f), A = aulaPasos(), h = A.filter(p => p.h).length, ex = (c.temas || []).some(t => t.f === AULA.f), bor = !!AULA.bor[aulaBorK()];
  const f = (ok, t, b) => `<li class="${ok ? "si" : "no"}"><span>${t}</span>${b || ""}</li>`;
  return `${f(m === n, m ? `Lista: ${asqVino(c, AULA.f)} de ${n} presentes${m < n ? `, ${n - m} sin marcar` : ""}` : "Falta tomar lista", m === n ? "" : `<button type="button" class="linkbtn" data-aulir="lista">${m ? "Completar" : "Tomar lista"}</button>`)}${h ? f(h === A.length, h === A.length ? `Hiciste los ${h} pasos de la clase` : `Hiciste ${h} de ${A.length} pasos de la clase`, h < A.length ? `<button type="button" class="linkbtn" data-aact="queda">Anotar lo que quedó</button>` : "") : ""}${f(ex && !bor, ex ? (bor ? "Hay cambios sin guardar en el libro de temas" : "La clase está en el libro de temas") : "Falta guardar la clase en el libro de temas")}`;
}
function aulaFinPinta(){ const c = cursoSel(), x = $("aul-fin"); if (!c || !x) return; aulaTomarBor(); const h = aulaFin(c); if (x.innerHTML !== h) x.innerHTML = h; }
function htmlAulaCierre(c){
  const k = aulaBorK(), b = aulaCierreBase(c), B = AULA.bor[k] || b; AULA.cie = {k, b}; AULA.val = B.val || "";
  return `<ul class="aul-fin" id="aul-fin">${aulaFin(c)}</ul>
    <div class="f"><label for="au-tema">Tema</label><input id="au-tema" value="${esc(B.tema)}"></div>
    <div class="f"><label for="au-act">Actividades</label><textarea id="au-act" rows="2" data-mic>${esc(B.act)}</textarea></div>
    <div class="f"><label for="au-obs">Qué pasó en la clase</label><textarea id="au-obs" rows="3" data-mic placeholder="Participación, dudas, qué retomar la próxima clase…">${esc(B.obs)}</textarea></div>
    ${htmlValAula({})}
    <div class="aula-bar"><label class="btn btn-sm foto-btn">Sacar o subir una foto<input type="file" accept="image/*" capture="environment" id="au-foto" hidden></label><span class="hint">Del pizarrón o de producciones. Se guardan solo en este dispositivo.</span></div>
    <div class="tl-fotos" id="au-fotos"></div>
    <div class="aula-bar aul-gua"><button type="button" class="btn btn-primary" data-aact="guardar">${b.ya ? "Guardar los cambios" : "Guardar la clase en el libro de temas"}</button></div>`;
}
/* Lo que no se llegó a hacer pasa a «Qué pasó en la clase», para retomarlo */
function aulaQueda(){
  const o = $("au-obs"), Q = aulaPasos().filter(p => !p.h), L = Q.slice(0, Q.length === 5 ? 5 : 4).map(p => aulaCorto(p.x, 80)); if (!o || !L.length) return;
  const antes = o.value, t = `Queda para la próxima: ${L.map(lcFirst).join("; ")}${Q.length > L.length ? `; y ${Q.length - L.length} pasos más` : ""}.`; if (antes.includes("Queda para la próxima:")){ toast("Ya está anotado en «Qué pasó en la clase»."); o.focus(); return; }
  o.value = antes.trim() ? `${antes.trim()}\n${t}` : t; growAll($("aula-panel")); aulaFinPinta(); o.focus();
}
function aulaGuardarEn(c, f, o){
  c.temas = c.temas || []; const ex = c.temas.find(t => t.f === f), p = {f, tema:o.tema.trim(), act:o.act.trim(), obs:o.obs.trim(), val:o.val || ""};
  if (!p.tema && !p.act && !p.obs){ toast("Escribí el tema o las actividades antes de guardar."); return false; }
  const antes = ex ? {...ex} : null; let id;
  if (ex){ Object.assign(ex, p); id = ex.id; } else { id = nuevoIdC("t"); c.temas.push({id, ...p}); }
  if (!cguardar()) return false;
  delete AULA.bor[`${c.id}|${f}`];
  toast(antes ? "Cambios guardados en el libro de temas." : "Clase guardada en el libro de temas.", {label:"Deshacer", fn:() => { const i = c.temas.findIndex(t => t.id === id); if (i < 0) return; if (antes) c.temas[i] = antes; else c.temas.splice(i, 1); cguardar(); if (!$("aula").hidden && AULA.cid === c.id && AULA.tab === "cierre"){ AULA.bor[`${c.id}|${f}`] = {...o}; AULA.cie = null; aulaPinta("cierre"); } }});
  return true;
}
function guardarClaseAula(){
  const c = cursoSel(); if (!c) return;
  if (!aulaGuardarEn(c, AULA.f, {tema:$("au-tema").value, act:$("au-act").value, obs:$("au-obs").value, val:AULA.val || ""})){ if (!$("au-tema").value.trim()) $("au-tema").focus(); return; }
  AULA.cie = null; aulaPinta("cierre"); const b = $("aula-panel").querySelector('[data-aact="guardar"]'); if (b) b.focus({preventScroll:true}); aulaRelojPintar();
}

/* Temporizador. Cuenta contra la hora del reloj, así no se atrasa si la pantalla se apaga o se abre otra aplicación */
function timerTic(){
  if (!TIMER.corriendo) return;
  TIMER.resto = Math.max(0, Math.ceil((TIMER.fin - Date.now()) / 1000));
  if (TIMER.resto === 0){ TIMER.corriendo = false; clearInterval(TIMER.id); try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e) { logSilencioso(e); } toast(`Terminó el tiempo${TIMER.etiqueta && TIMER.etiqueta !== "Temporizador" ? " de " + TIMER.etiqueta.toLowerCase() : ""}.`); }
  pintarTimer();
}
function timerSeguir(){ clearInterval(TIMER.id); TIMER.fin = Date.now() + TIMER.resto * 1000; TIMER.corriendo = true; TIMER.id = setInterval(timerTic, 1000); }
function iniciarTimer(min, etiqueta){
  pararTimer();
  TIMER.total = TIMER.resto = Math.round(min * 60); TIMER.etiqueta = etiqueta || "";
  timerSeguir(); pintarTimer();
}
function timerMas(){ TIMER.total += 60; TIMER.resto += 60; if (TIMER.corriendo) TIMER.fin += 60000; else if (TIMER.resto === 60) timerSeguir(); pintarTimer(); }
function pararTimer(){ clearInterval(TIMER.id); TIMER.corriendo = false; }
document.addEventListener("visibilitychange", () => { if (!document.hidden) timerTic(); });
const mmss = s => `${Math.floor(s / 60)}:${pad2(s % 60)}`;
function pintarTimer(){
  document.querySelectorAll("#timer-box").forEach(b => {
    if (!TIMER.total){ b.innerHTML = ""; return; }
    b.innerHTML = `<div class="timer${TIMER.resto === 0 ? " fin" : ""}"><span class="tm-l">${esc(TIMER.etiqueta || "Temporizador")}</span><span class="tm-n">${mmss(TIMER.resto)}</span><span class="tm-b"><button type="button" class="btn btn-sm" data-aact="${TIMER.resto ? "t-pausa" : "t-mas"}">${!TIMER.resto ? "Un minuto más" : TIMER.corriendo ? "Pausa" : "Seguir"}</button><button type="button" class="btn btn-sm" data-aact="t-grande" aria-label="Ver el tiempo en pantalla completa">Ampliar</button><button type="button" class="btn btn-sm" data-aact="t-fin">Quitar</button></span></div>`;
  });
  const g = $("grande-timer"); if (g){ g.textContent = mmss(TIMER.resto); const p = $("grande-tfin"); if (p) p.textContent = TIMER.total && !TIMER.resto ? "Terminó el tiempo" : TIMER.etiqueta || ""; }
}
function pantallaGrande(html){
  const o = $("grande");
  $("grande-in").innerHTML = html;
  o.hidden = false;
  try { if (o.requestFullscreen) o.requestFullscreen().catch(() => {}); } catch (e) { logSilencioso(e); }
}
/* Si se cierra antes de que termine de entrar en pantalla completa, ahí todavía no hay de qué salir y quedaba todo vacío:
   se sale apenas entra, si lo que quedó en pantalla completa ya no se ve. Vale para todo lo que se proyecta. */
document.addEventListener("fullscreenchange", () => {
  const o = document.fullscreenElement;
  if (o && !o.getClientRects().length) document.exitFullscreen().catch(() => {});
});
function cerrarGrande(){ $("grande").hidden = true; try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { logSilencioso(e); } }
/* Cuántos grupos salen. De a dos, con un número impar queda un trío: nadie solo */
const cuantosGrupos = (total, n) => Math.max(1, n <= 2 ? Math.floor(total / 2) : Math.round(total / n));
function armarGruposBase(c, n, modo){
  const pres = presentesHoy(c).slice();
  if (modo === "eq"){
    const nota = a => { const v = c.periodos.map((_, k) => notaEfectiva(c, a.id, k)).filter(x => x != null); return v.length ? v[v.length - 1] : promPeriodo(c, a.id, periodoActual(c)) ?? maxC(c) * .6; };
    pres.sort((a, b) => nota(b) - nota(a));
    const G = cuantosGrupos(pres.length, n), gs = Array.from({length:G}, () => []);
    pres.forEach((a, i) => { const ronda = Math.floor(i / G), j = ronda % 2 ? G - 1 - (i % G) : i % G; gs[j].push(a.n); });
    return gs;
  }
  for (let i = pres.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [pres[i], pres[j]] = [pres[j], pres[i]]; }
  const G = cuantosGrupos(pres.length, n), gs = Array.from({length:G}, () => []);
  pres.forEach((a, i) => gs[i % G].push(a.n));
  return gs;
}

/* ---------- Dictado por voz ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let dictando = null;
function ponerMics(root){
  if (!SR) return;
  (root || document).querySelectorAll("textarea[data-mic]").forEach(ta => {
    if (ta.nextElementSibling && ta.nextElementSibling.classList.contains("mic")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "mic linkbtn"; b.textContent = "Dictar"; b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => dictar(ta, b));
    ta.insertAdjacentElement("afterend", b);
  });
}
function dictar(ta, b){
  if (dictando){ dictando.stop(); return; }
  try {
    const r = new SR(); r.lang = "es-AR"; r.continuous = true; r.interimResults = false;
    r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal){ const t = e.results[i][0].transcript.trim(); ta.value = (ta.value.trim() ? ta.value.replace(/\s+$/, "") + " " : "") + cap(t); ta.dispatchEvent(new Event("input", {bubbles:true})); grow(ta); } };
    r.onend = () => { dictando = null; b.textContent = "Dictar"; b.setAttribute("aria-pressed", "false"); };
    r.onerror = e => { toast(e && e.error === "not-allowed" ? "El navegador no dio permiso para usar el micrófono." : "No se pudo usar el dictado en este navegador."); };
    r.start(); dictando = r; b.textContent = "Detener el dictado"; b.setAttribute("aria-pressed", "true");
  } catch (e) { toast("Este navegador no permite dictar por voz."); }
}

/* ---------- Fotos (IndexedDB, solo en este dispositivo) ---------- */
let FDB = null;
function fotosDB(){
  if (LPCIF.cerrada) return Promise.reject(new Error("datos protegidos"));
  return new Promise((res, rej) => {
    if (FDB) return res(FDB);
    if (!window.indexedDB) return rej(new Error("sin"));
    try {
      const r = indexedDB.open("planificador-fotos", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("fotos", {keyPath:"id"});
      r.onsuccess = () => { FDB = r.result; res(FDB); };
      r.onerror = () => rej(r.error);
    } catch (e) { rej(e); }
  });
}
async function fotosTodas(){
  if (LPCIF.cerrada) return []; /* sin la contraseña no se muestran ni se cambian */
  const db = await fotosDB();
  const L = await new Promise((res, rej) => { const q = db.transaction("fotos").objectStore("fotos").getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => rej(q.error); });
  if (!LPCIF.activa) return L.filter(x => !x.cif);
  /* con los datos protegidos están cifradas. Una que dejó sin cifrar otra versión se cifra ahora */
  if (L.some(x => !x.cif) && LPCIF.puede()) LPCIF.pasarFotos(true).catch(e => registrarError("fotos.cifrar", e));
  return (await Promise.all(L.map(x => LPCIF.abrirFoto(x).catch(e => { registrarError("fotos.abrir", "una foto no se pudo abrir", "aviso"); return null; })))).filter(Boolean);
}
async function fotoPut(o){
  const db = await fotosDB(), x = await LPCIF.cerrarFoto(o);
  if (!LPCIF.puede()) throw new Error("la protección de los datos cambió en otra ventana");
  return new Promise((res, rej) => { const tx = db.transaction("fotos", "readwrite"); tx.objectStore("fotos").put(x); tx.oncomplete = () => res(); tx.onerror = tx.onabort = () => rej(tx.error || new Error("sin espacio para la foto")); });
}
async function fotoDel(id){ if (LPCIF.cerrada) throw new Error("datos protegidos"); const db = await fotosDB(); return new Promise((res, rej) => { const tx = db.transaction("fotos", "readwrite"); tx.objectStore("fotos").delete(id); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); }); }
async function achicarFoto(file){
  const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  const im = await loadImg(url), k = Math.min(1, 1100 / Math.max(im.naturalWidth, im.naturalHeight));
  const cv = document.createElement("canvas"); cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k);
  cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
  return cv.toDataURL("image/jpeg", 0.62);
}
async function agregarFoto(file, cid, f, aid){
  if (!file) return;
  try { const data = await achicarFoto(file); await fotoPut({id:nuevoIdC("f"), cid, f, data, ts:Date.now(), ...(aid ? {aid} : {})}); toast("Foto guardada en este dispositivo."); }
  catch (e) { toast("No se pudo guardar la foto en este navegador."); }
}
async function pintarFotos(cont, cid, f){
  if (!cont) return;
  try {
    const fs = (await fotosTodas()).filter(x => x.cid === cid && x.f === f && !x.aid);
    cont.innerHTML = fs.map(x => `<span class="foto"><img src="${esc(x.data)}" alt="Foto de la clase del ${dm(fechaDe(x.f))}"><button type="button" class="seg-x" data-fotodel="${esc(x.id)}" aria-label="Borrar la foto">×</button></span>`).join("");
  } catch (e) { cont.innerHTML = ""; }
}
function pintarFotosAula(c){ pintarFotos($("au-fotos"), c.id, AULA.f); }
async function pintarFotosTemas(c){
  let fs = [];
  try { fs = (await fotosTodas()).filter(x => x.cid === c.id && !x.aid); } catch (e) { return; }
  document.querySelectorAll("#cur-panel [data-fotos]").forEach(el => {
    const l = fs.filter(x => x.f === el.dataset.fotos);
    el.innerHTML = l.map(x => `<span class="foto"><img src="${esc(x.data)}" alt="Foto de la clase"><button type="button" class="seg-x" data-fotodel="${esc(x.id)}" aria-label="Borrar la foto">×</button></span>`).join("");
  });
}

/* ---------- Eventos de Mi curso y del modo aula ---------- */
function marcarAsisV76(c, f, aid, k, root){
  c.asis = c.asis || {}; const m = c.asis[f] = c.asis[f] || {};
  if (m[aid] === k) delete m[aid]; else m[aid] = k;
  if (!Object.keys(m).length) delete c.asis[f];
  cguardar();
  const li = root.querySelector(`li[data-aid="${aid}"]`);
  if (li){
    li.querySelectorAll("[data-asis]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.asis === `${aid}:${(c.asis[f] || {})[aid]}`)));
    const r = asisResumen(c, aid), s = li.querySelector(".la-est"); if (s){ s.textContent = textoFaltas(r); s.classList.toggle("alerta", r.alerta); }
  }
  const mm = (c.asis || {})[f] || {}, als = alumnosActivos(c), res = root.querySelector("#as-res");
  if (res) res.textContent = `${als.filter(a => mm[a.id] === "P" || mm[a.id] === "T" || mm[a.id] === "R").length} de ${als.length} presentes`;
}
function todosPresentes(c, f){
  c.asis = c.asis || {}; const m = c.asis[f] = c.asis[f] || {};
  alumnosActivos(c).forEach(a => { if (!m[a.id]) m[a.id] = "P"; });
  cguardar();
}
/* Borra un registro del curso y deja deshacerlo */
function quitarDeCurso(c, k, id, msg){
  const L = c[k] || [], i = L.findIndex(x => x.id === id); if (i < 0) return;
  const x = L[i], ver = () => { cguardar(); reCur(); renderTuDia(); };
  c[k] = L.filter(y => y.id !== id); ver();
  toast(msg, {label:"Deshacer", fn:() => { const M = (c[k] || []).slice(); M.splice(Math.min(i, M.length), 0, x); c[k] = M; ver(); }});
}
async function accionCurso(act, b){
  const c = cursoSel(), P = $("cur-panel");
  const ds = b ? b.dataset : {};
  switch (act){
    case "aula": abrirAula(c && c.id); return;
    case "config": CUR.creando = false; CUR.volver = ""; renderCurTab("config"); if (ds.cfd) cfdAbrir(ds.cfd); else $("cfd-h").focus({preventScroll:true}); return;
    case "nuevo": CUR.creando = true; renderCurTab("config"); $("cfd-h").focus({preventScroll:true}); return;
    case "cfg-descartar": delete CFD.bor[cfdId(CUR.creando ? null : c)]; renderCurTab("config"); $("cfd-h").focus({preventScroll:true}); toast("Cambios descartados."); return;
    case "cfg-fechas": P.querySelector('[data-reg][aria-pressed="true"]').click(); $("cf-periodos").querySelector("input").focus(); return;
    case "cfg-guardar": if (CUR.creando || !c) guardarConfigNuevo(); else guardarConfig(); return;
    case "cur-ir": if (cdatos().cursos.some(x => x.id === b.dataset.cid)){ cdatos().sel = b.dataset.cid; cguardar(); Object.assign(CUR, {per:null, cierreP:null, entP:null, entCols:null, condAid:"", famAid:"", editTema:""}); renderCurTab(state.tabs.cur); $("cur-sel").focus(); } return;
    case "cfg-renovar": if (c) renovarCursos(cicloAPreparar(), [c]); return;
    case "cfg-cancelar": cfdSalir(); return;
    case "cfg-borrar":
      if (!c || !window.confirm(`¿Borrar el curso ${nombreCurso(c)} con su lista, notas y asistencia?`)) return;
      cfdBorrar(c); return;
    case "lista-orden": { const ta = $("cf-lista"); ta.value = ta.value.split("\n").map(x => x.trim()).filter(Boolean).sort((a, z) => a.localeCompare(z, "es")).join("\n"); return; }
    case "baja-pasar": await pasarDatosBaja(c, ds.id); return;
    case "baja-volver": { const a = c.alumnos.find(x => x.id === ds.id), ta = $("cf-lista"); if (!a || !ta) return; ta.value = [...ta.value.split("\n").filter(x => x.trim()), a.n].join("\n"); b.disabled = true; toast(`${a.n} volvió a la lista. Tocá «Guardar cambios».`); return; }
    case "hor-add": case "hor-del": case "hor-cambio": case "hor-quitar": horAccion(act, b); return;
    case "smn-asis": case "smn-tema": case "smn-ag": if (c) smnAccion(c, act, ds); return;
    case "grf-per": case "grf-ir": case "grf-ev": if (c) grfAccion(c, act, ds); return;
    case "asq-dia": case "asq-fam": case "asq-mover": case "asq-no": case "asq-pasar": case "asq-borrar": if (c) asqAccion(c, act, ds); return;
    case "asis-todos": { if (c && $("aula").hidden){ asqAccion(c, act, ds); return; } const root = $("aula").hidden ? P : $("aula-panel"), f = $("aula").hidden ? (CUR.asisF || hoyIso()) : AULA.f; if (c && !$("aula").hidden){ aulaTodos(c); return; } todosPresentes(c, f); if ($("aula").hidden) reCur(); else renderAula("lista"); toast("Marcados como presentes los que faltaban."); return; }
    case "mes-xlsx": await bajarXlsx(`asistencia-${slug(c.curso)}-${ds.mes}.xlsx`, [hojaMes(c, ds.mes)]); return;
    case "eval-nueva": CUR.evalEd = ""; $("ev-t").value = ""; $("ev-f").value = hoyIso(); $("ev-ok").textContent = "Agregar"; $("eval-form").hidden = false; $("ev-t").focus(); return;
    case "pnt-ev": if (c) pntIr(c, ds.eid); return;
    case "pnt-volver": { const eid = PNT.ev; pntIr(c, "", `[data-act="pnt-ev"][data-eid="${CSS.escape(eid)}"]`); const x = [...P.querySelectorAll('[data-act="pnt-ev"]')].find(y => y.dataset.eid === eid && y.offsetParent); if (x) x.focus(); return; }
    case "pnt-cierre": CUR.cierreP = "anual"; setTab("cur", "cierre"); { const x = P.querySelector("[data-cper][aria-pressed=true]"); if (x) x.focus({preventScroll:true}); } return;
    case "eval-ed": { const ev = c.evals.find(e => e.id === ds.eid); if (!ev) return; CUR.evalEd = ev.id; $("ev-t").value = ev.t || ""; $("ev-f").value = ev.f || ""; $("ev-ok").textContent = "Guardar cambios"; $("eval-form").hidden = false; $("ev-t").focus(); return; }
    case "eval-no": { const x = P.querySelector(CUR.evalEd ? '[data-act="eval-ed"]' : '[data-act="eval-nueva"]'); CUR.evalEd = ""; $("eval-form").hidden = true; if (x) x.focus(); return; }
    case "eval-ok": {
      const t = $("ev-t").value.trim(), f = $("ev-f").value || hoyIso();
      if (!t){ toast("Poné un nombre a la evaluación."); $("ev-t").focus(); return; }
      const ed = c.evals.find(e => e.id === CUR.evalEd), p = ed && ed.f === f ? ed.p : periodoDe(c, f); CUR.evalEd = "";
      if (ed){
        const cambia = ed.p !== p; Object.assign(ed, {t, f, p}); cguardar(); pntIr(c, ed.id);
        toast(cambia ? `Evaluación guardada. Por la fecha, pasó al ${nombrePeriodo(c, p)} con sus notas.` : "Evaluación guardada."); return;
      }
      { const id = nuevoIdC("e"); c.evals.push({id, t, f, p}); cguardar(); pntIr(c, id, ".pnt-una [data-nota]"); }
      if (p !== periodoActual(c)) toast(`Se agregó en el ${nombrePeriodo(c, p)}, según la fecha.`);
      return;
    }
    case "eval-del": pntQuitar(c, ds.eid); return;
    case "corregir": abrirCorrector(c); return;
    case "cond-del": case "cd-que": case "cd-tocar": case "cd-otra": case "cd-dia": case "cd-per": case "cd-abrir": case "cd-volver": case "cd-mov": case "cd-ed": case "cd-ok": case "cd-fam": case "cd-iv": if (c) cdAccion(c, act, ds); return;
    case "tema-ok": case "tema-no": case "tema-ed": case "tema-del": case "tema-traer": case "ldt-abrir": case "ldt-rev": case "ldt-saltar": case "ldt-antes": case "ldt-clase": case "ldt-val": case "ldt-usar": if (c){ ltCurso(c); ltAccion(c, act, ds); } return;
    case "temas-doc": case "temas-xlsx": {
      /* desde «Para entregar» va el año completo; desde el libro, lo que se eligió */
      const o = ds.f ? {per:LDT.per, perd:LDT.perd, blanco:LDT.blanco} : {}, nom = `libro-de-temas-${slug(c.curso)}${o.per ? `-${slug(nombrePeriodo(c, +o.per))}` : ""}`;
      if (act === "temas-doc") await bajarDoc(modeloTemas(c, o), nom, ds.f || "docx");
      else await bajarXlsx(`${nom}.xlsx`, [hojaCursoCompleto(o.per ? {...c, temas:(c.temas || []).filter(t => periodoDe(c, t.f) === +o.per)} : c)[3]]);
      return;
    }
    case "ag-ok": case "ag-del": case "ag-traer": case "agd-abrir": case "agd-no": case "agd-dia": case "agd-pasar": case "agd-dejar": case "agd-salida": case "agd-nota": case "agd-correr": if (c) agAccion(c, act, ds); return;
    case "ag-ics": {
      const ev = (c.agenda || []).map(x => ({uid:x.id, f:x.f, t:`${c.curso}: ${x.t}`, desc:(TIPOS_AG.find(t => t[0] === x.tipo) || ["", ""])[1], aviso:true}));
      c.periodos.forEach((p, k) => ev.push({uid:`${c.id}-p${k}`, f:p.fin, t:`${c.curso}: cierre del ${nombrePeriodo(c, k)}`, aviso:true}));
      await guardarArchivo(`agenda-${slug(c.curso)}.ics`, new Blob([icsArchivo(ev)], {type:"text/calendar"}), "Agenda descargada. Abrila con Google Calendar o el calendario del celular."); return;
    }
    case "hor-ics": {
      const ev = horarioEventos(cdatos().cursos);
      if (!ev.length){ toast(cdatos().cursos.some(horTiene) ? "No quedan clases por delante: tus cursos ya terminaron." : "Cargá el horario de tus cursos en «Datos del curso»."); return; }
      await guardarArchivo("mi-horario.ics", new Blob([icsArchivo(ev)], {type:"text/calendar"}), "Horario descargado. Al abrirlo se cargan tus clases de toda la semana."); return;
    }
    case "fam-armar": case "inf-reset": case "fml-abrir": case "fml-volver": case "fml-mov": case "fml-wa": case "fml-sug": case "fml-per": case "fml-anotar": case "fml-iv": case "fml-rev": if (c) famAccion(c, act, ds); return;
    case "fam-word": case "fam-pdf": await bajarDoc(modeloNotaFam(c), `nota-${CUR.famTpl}-${slug((c.alumnos.find(a => a.id === CUR.famAid) || {}).n || "familia")}`, act === "fam-pdf" ? "pdf" : "docx"); return;
    case "inf-word": case "inf-pdf": await bajarDoc(modeloInformeC(c, [CUR.famAid]), `informe-${slug((c.alumnos.find(a => a.id === CUR.famAid) || {}).n || "estudiante")}`, act === "inf-pdf" ? "pdf" : "docx", "Informe descargado."); return;
    case "inf-todos": await bajarDoc(modeloInformeC(c, alumnosActivos(c).map(a => a.id)), `informes-${slug(c.curso)}`, "docx", (n => n ? `Informes descargados. ${n === 1 ? "Uno tiene" : `${n} tienen`} textos escritos en otro período: revisalos.` : "Informes del curso descargados.")(alumnosActivos(c).filter(a => infViejo(c, a.id) != null).length)); return;
    case "entr-todo": case "entr-ir": case "entr-ok": case "entr-des": case "entr-const": if (c) await entrAccion(c, act, ds); return;
    case "stats-doc": await bajarDoc(modeloStats(c, CUR.cierreP), `informe-del-curso-${slug(c.curso)}`, "docx"); return;
    case "recup-sug": case "recup-doc": case "prev-add": case "prev-del": case "cer-ficha": case "cer-notas": case "cer-inst": case "cer-traer": case "cer-trab": case "cer-fam": case "cer-pvtraer": if (c) await cerAccion(c, act, ds); return;
    case "acta-doc": case "acta-pdf": await bajarDoc(modeloActa(c), `acta-${cerActa(c).inst}-${slug(c.curso)}`, act === "acta-pdf" ? "pdf" : "docx", "Acta descargada."); return;
    case "prev-xlsx": await bajarXlsx(`previas-${slug(nombreMateria(c.materia))}.xlsx`, [{nombre:"Previas", filas:[["Estudiante", "Curso actual", "Año que adeuda", "Tipo", "Contenidos", "Mesa", "Estado", "Nota"].map(v => ({v, s:1})), ...c.previas.map(x => [x.n, x.cur, x.anio, x.tipo === "libre" ? "Libre" : "Previa", x.cont, x.mesa ? fechaCortaIso(x.mesa) : "", x.estado, esNumC(x.nota) ? aNumC(x.nota) : ""])], anchos:[28, 12, 16, 10, 40, 12, 12, 8], congelar:{y:1}}]); return;
    case "prec-xlsx": await bajarXlsx(`planilla-${slug(c.curso)}-${CUR.entP === "anual" ? "anual" : "periodo-" + (CUR.entP + 1)}.xlsx`, [hojaPrec(c, CUR.entP, CUR.entCols)], "Planilla para preceptoría descargada."); return;
    case "prec-pdf": await bajarDoc(modeloPrec(c, CUR.entP, CUR.entCols), `planilla-${slug(c.curso)}-${CUR.entP === "anual" ? "anual" : "periodo-" + (CUR.entP + 1)}`, "pdf"); return;
    case "prec-copiar": {
      const als = alumnosActivos(c), txt = als.map(a => { const v = CUR.entP === "anual" ? condicion(c, a.id).def ?? notaAnual(c, a.id).anual : notaEfectiva(c, a.id, CUR.entP); return v == null ? "" : fmtN(v); }).join("\n");
      try { await navigator.clipboard.writeText(txt); const nv = txt.split("\n").filter(x => !x).length; toast(nv === als.length ? "Todavía no hay notas para copiar en este período." : `Copiadas ${als.length} filas, en el orden de la lista.${nv ? ` ${nv === 1 ? "1 quedó vacía" : `${nv} quedaron vacías`}, sin nota.` : ""}`); } catch (e) { copyTextFallback(txt); }
      return;
    }
    case "paquete": {
      const p = CUR.entP, nom = p === "anual" ? "anual" : `periodo-${p + 1}`, falla = [];
      const files = [{name:`planilla-de-notas-${nom}.xlsx`, data:xlsxLibro([hojaPrec(c, p, CUR.entCols)])}, {name:`asistencia-${nom}.xlsx`, data:xlsxLibro([hojaAsisPeriodo(c, p)])}];
      try { files.push({name:`libro-de-temas-${nom}.docx`, data:zipStore(await docxArchivos(modeloTemas(c, p === "anual" ? {} : {per:String(p)})))}); } catch (e) { falla.push("el libro de temas"); logSilencioso(e); }
      try { const b = await pdfDe(modeloPrec(c, p, CUR.entCols)); files.push({name:`planilla-de-notas-${nom}.pdf`, data:new Uint8Array(await b.arrayBuffer())}); } catch (e) { falla.push("la planilla en PDF"); logSilencioso(e); }
      for (const x of files) if (x.data instanceof Blob) x.data = new Uint8Array(await x.data.arrayBuffer()); /* zipStore necesita los bytes: con un Blob el archivo salía dañado */
      await guardarArchivo(`para-preceptoria-${slug(c.curso)}-${nom}.zip`, new Blob([zipStore(files)], {type:"application/zip"}), falla.length ? `Paquete descargado, pero no se pudo armar ${listaNatural(falla)}. Probá de nuevo con conexión.` : "Paquete descargado: planilla, asistencia y libro de temas."); return;
    }
    case "asis-per-xlsx": await bajarXlsx(`asistencia-${slug(c.curso)}.xlsx`, [hojaAsisPeriodo(c, CUR.entP)]); return;
    case "programa": await bajarDoc(modeloPrograma(c), `programa-${slug(nombreMateria(c.materia) || "materia")}-${slug(c.curso)}`, "docx"); return;
    case "carpeta": {
      if (!planesDelCurso(c).length){ toast("Vinculá planificaciones al curso en «Datos del curso»."); return; }
      toast("Armando la carpeta…"); await new Promise(r => setTimeout(r, 30));
      const M = modeloCarpeta(c); if (M) await bajarDoc(M, `carpeta-didactica-${slug(c.curso)}`, "docx", "Carpeta didáctica descargada."); return;
    }
    case "curso-xlsx": await bajarXlsx(`curso-${slug(c.curso)}-completo.xlsx`, hojaCursoCompleto(c)); return;
  }
}
function guardarConfigNuevo(){
  if (cfdMal() || periodosMal() || horMal()) return;
  const d = cdatos(), {o, nombres} = leerConfig(null);
  const c = cursoNuevo({...o, alumnos:nombres});
  Object.assign(c, {periodos:o.periodos.length === REGIMENES[c.regimen].n ? o.periodos : c.periodos, escala:o.escala, condApr:o.condApr, limiteFaltas:o.limiteFaltas, horario:o.horario, horAntes:o.horAntes, planes:o.planes});
  d.cursos.push(c); d.sel = c.id; CUR.creando = false;
  Object.assign(CUR, {per:null, cierreP:null, entP:null, entCols:null, condAid:"", famAid:"", editTema:""});
  delete CFD.bor.nuevo;
  if (cguardar()){ CUR.volver = ""; cfdSalir(); toast("Curso creado. Ya podés tomar asistencia y cargar notas."); renderTuDia(); }
}
function bindCurso(){
  $("btn-curso").addEventListener("click", () => abrirMiCurso());
  $("cur-top").addEventListener("change", e => { if (e.target.id === "cur-sel"){ cdatos().sel = e.target.value; cguardar(); Object.assign(CUR, {per:null, cierreP:null, entP:null, entCols:null, condAid:"", famAid:"", editTema:""}); renderCurTab(state.tabs.cur && !["config", "nuevo"].includes(state.tabs.cur) ? state.tabs.cur : "asis"); } });
  $("cur-top").addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b) accionCurso(b.dataset.act, b); });
  const P = $("cur-panel");
  P.addEventListener("click", async e => {
    const c = cursoSel();
    const t = e.target;
    const reg = t.closest("[data-reg]");
    if (reg){
      P.querySelectorAll("[data-reg]").forEach(x => x.setAttribute("aria-pressed", String(x === reg)));
      const ps = periodosDefault($("cf-ciclo").value, reg.dataset.reg);
      $("cf-periodos").innerHTML = htmlPeriodos(ps, reg.dataset.reg); cfdPintar();
      return;
    }
    const as = t.closest("[data-asis]");
    if (as && c){ const [aid, k] = as.dataset.asis.split(":"); marcarAsis(c, CUR.asisF || hoyIso(), aid, k, P); return; }
    const pr = t.closest("[data-per]");
    if (pr && c){ if (pr.dataset.per === "anual") CUR.notasAnual = true; else { CUR.notasAnual = false; CUR.per = +pr.dataset.per; } reCur(); return; }
    const cp = t.closest("[data-cper]");
    if (cp){ CUR.cierreP = cp.dataset.cper === "anual" ? "anual" : +cp.dataset.cper; reCur(); return; }
    const ep = t.closest("[data-eper]");
    if (ep){ CUR.entP = ep.dataset.eper === "anual" ? "anual" : +ep.dataset.eper; reCur(); return; }
    const ec = t.closest("[data-ecol]");
    if (ec && c){ entrCol(c, ec.dataset.ecol, ec); return; }
    const fm = t.closest("[data-fam]");
    if (fm){ const f = fm.dataset.foco; CUR.famModo = fm.dataset.fam; famVer(f ? `#${f}` : `.fml-t [data-fam="${CUR.famModo}"]`); return; }
    const fd = t.closest("[data-fotodel]");
    if (fd){ if (!window.confirm("¿Borrar esta foto?")) return; await fotoDel(fd.dataset.fotodel); if (c){ pintarFotosTemas(c); pintarFotosEst(c); } return; }
    const b = t.closest("[data-act]");
    if (b){ accionCurso(b.dataset.act, b); cfdPintar(); }
  });
  $("micurso").addEventListener("close", () => { if ($("cf-lista") && CFD.bor[cfdId(CUR.creando ? null : cursoSel())]) toast("Quedaron cambios sin guardar en «Datos del curso».", {label:"Volver a verlos", fn:() => abrirMiCurso("config")}); });
  P.addEventListener("input", e => {
    if (e.target.closest(".cfd")){ if (e.target.closest("#cf-horario")){ if (e.target.hasAttribute("data-horde")) horTitulos(); horAviso(); } cfdPintar(); return; }
    const t = e.target, c = cursoSel(); if (!c) return;
    const d = t.dataset;
    if (d.nota || d.pman || d.prec || d.fin){ if (malNota(c, t.value)) t.setAttribute("aria-invalid", "true"); else t.removeAttribute("aria-invalid"); }
    if (d.nota){ const [aid, eid] = d.nota.split("|"); (c.notas[aid] = c.notas[aid] || {})[eid] = t.value; cguardar(); actualizarFilaNotas(c, aid); return; }
    if (d.pman || d.prec){ const [aid, p] = (d.pman || d.prec).split("|"); c.per = c.per || {}; const o = ((c.per[aid] = c.per[aid] || {})["p" + p] = c.per[aid]["p" + p] || {}); o[d.pman ? "man" : "rec"] = t.value; cguardar(); actualizarFilaNotas(c, aid); return; }
    if (d.fin){ const [aid, k] = d.fin.split("|"); c.fin = c.fin || {}; (c.fin[aid] = c.fin[aid] || {})[k] = t.value; cguardar(); return; }
    if (d.inf){ c.inf = c.inf || {per:"", txt:{}}; c.inf.txt = c.inf.txt || {}; const cur0 = infTextosC(c, CUR.famAid); c.inf.txt[CUR.famAid] = {logros:cur0.logros, fort:cur0.fort, sug:cur0.sug, p:perVer(c), [d.inf]:t.value}; cguardar(); grow(t); return; }
    if (d.in2 === "infPer"){ c.inf = c.inf || {per:"", txt:{}}; c.inf.per = t.value; cguardar(); return; }
    if (d.recup){ c.recup = c.recup || {}; (c.recup[d.recup] = c.recup[d.recup] || {}).cont = t.value; c.recup[d.recup].p = cerPer(c); cguardar(); grow(t); return; }
    if (d.prev){ const [id, k] = d.prev.split("|"), x = c.previas.find(v => v.id === id); if (x){ x[k] = t.value; cguardar(); } return; }
  });
  P.addEventListener("change", e => {
    const t = e.target, c = cursoSel();
    if (t.id === "cf-ciclo" && (CUR.creando || !c)){ const r = P.querySelector('[data-reg][aria-pressed="true"]'); if (r) r.click(); return; }
    if (!c) return;
    const k = t.dataset.in;
    if (k){ CUR[k] = t.value; reCur(); const n = t.id && $(t.id); if (n && n !== t) n.focus({preventScroll:true}); return; }
    if (t.dataset.nota || t.dataset.pman || t.dataset.prec || t.dataset.fin) avisarNota(c, t.value);
    if (t.dataset.fin){ if (t.closest(".pnt")) pntAnual(c, t); return; }
    if (t.dataset.ccfg){ const g = condCfgC(c); const n = parseFloat(String(t.value).replace(",", ".")); c.condCfg = {...g, [t.dataset.ccfg]:t.type === "checkbox" ? t.checked : (isFinite(n) && n >= 0 ? n : g[t.dataset.ccfg])}; cguardar(); if (t.type === "checkbox") cdVer(`[data-ccfg="usar"]`); else cdPintarNota(c); return; }
  });
  P.addEventListener("paste", e => {
    if (e.target.id !== "cf-lista") return; const x = (e.clipboardData && e.clipboardData.getData("text/plain")) || ""; if (!x.includes("\t")) return;
    e.preventDefault(); const t = e.target; t.setRangeText(cfgNombres(x).join("\n"), t.selectionStart, t.selectionEnd, "end"); t.dispatchEvent(new Event("input", {bubbles:true})); grow(t);
  });
  P.addEventListener("toggle", e => { if (e.target.matches && e.target.matches(".cfd [data-cfd]") && e.target.open) growAll(e.target); }, true);
  P.addEventListener("keydown", pntTecla); P.addEventListener("toggle", e => { if (e.target.id === "asq-mes") ASQ.mes = e.target.open; }, true); P.addEventListener("paste", pntPegar);
  /* Corrector */
  $("corr").addEventListener("click", e => {
    const c = cursoSel(), K = CUR.corr; if (!c || !K) return;
    const nv = e.target.closest("[data-niv]");
    if (nv){
      const [j, k] = nv.dataset.niv.split(":").map(Number), a = alumnosActivos(c)[K.i];
      c.rub = c.rub || {}; const lv = ((c.rub[a.id] = c.rub[a.id] || {})[K.eid] = c.rub[a.id][K.eid] || []);
      lv[j] = lv[j] === k ? null : k; (c.rubDe = c.rubDe || {})[K.eid] = K.rub;
      const rb = rubricasDelCurso(c).find(r => r.id === K.rub), nota = rb ? notaDeRubrica(c, lv, rb.r.head.length - 1) : null;
      nv.parentElement.querySelectorAll("[data-niv]").forEach(x => x.setAttribute("aria-pressed", String(x === nv && lv[j] === k)));
      if (nota != null) $("corr-n").value = fmtN(nota);
      cguardar(); return;
    }
    const b = e.target.closest("[data-cact]"); if (!b) return;
    if (b.dataset.cact === "cerrar"){ guardarCorrector(); $("corr").hidden = true; document.body.style.overflow = ""; CUR.corr = null; reCur(); return; }
    guardarCorrector();
    const n = alumnosActivos(c).length;
    if (b.dataset.cact === "prev") K.i = Math.max(0, K.i - 1);
    else if (K.i < n - 1) K.i++;
    else { $("corr").hidden = true; document.body.style.overflow = ""; CUR.corr = null; reCur(); toast("Corrección terminada."); return; }
    pintarCorrector();
  });
  $("corr").addEventListener("change", e => {
    const K = CUR.corr; if (!K) return;
    const k = e.target.dataset.cin;
    if (k === "eid"){ guardarCorrector(); K.eid = e.target.value; K.i = 0; { const c = cursoSel(); if ((c.rubDe || {})[K.eid]) K.rub = rubDeEval(c, K.eid, rubricasDelCurso(c)); } pintarCorrector(); }
    if (k === "rub"){ guardarCorrector(); K.rub = e.target.value; pintarCorrector(); }
  });
  /* Modo aula */
  $("aula-cerrar").addEventListener("click", cerrarAula);
  const A = $("aula-panel");
  A.addEventListener("change", async e => {
    const t = e.target;
    if (t.dataset.ain === "plan"){ AULA.planId = t.value; AULA.n = 1; renderAula("clase"); return; }
    if (t.dataset.ain === "n"){ AULA.n = +t.value; renderAula("clase"); return; }
    if (t.id === "au-foto"){ await agregarFoto(t.files && t.files[0], AULA.cid, AULA.f); t.value = ""; pintarFotosAula(cursoSel()); return; }
    if (t.id === "gr-n") AULA.grN = +t.value || 4;
    if (t.id === "gr-modo") AULA.grModo = t.value;
    if (t.id === "tm-min") AULA.tmMin = +t.value || 10;
  });
  A.addEventListener("input", e => { if (/^au-(tema|act|obs)$/.test(e.target.id)) aulaFinPinta(); });
  $("aula").addEventListener("click", e => {
    const ir = e.target.closest("[data-aulir]"); if (ir){ const q = ir.dataset.aulir; setTab("aula", q); const b = $("aula").querySelector(`[data-tabs="aula"] [data-tab="${q}"]`); if (b) b.focus({preventScroll:true}); return; }
    const b = e.target.closest('[data-aact^="t-"]'); if (!b) return;
    const k = b.dataset.aact;
    if (k === "t-pausa"){ if (TIMER.corriendo){ timerTic(); pararTimer(); } else if (TIMER.resto) timerSeguir(); pintarTimer(); }
    else if (k === "t-mas") timerMas();
    else if (k === "t-fin"){ pararTimer(); TIMER.total = 0; pintarTimer(); }
    else if (k === "t-grande"){ pantallaGrande(`<div class="g-timer" id="grande-timer"></div><p id="grande-tfin" role="status"></p>`); pintarTimer(); }
  });
  A.addEventListener("click", async e => {
    const c = cursoSel(), t = e.target;
    const as = t.closest("[data-asis]");
    if (as && c){ const [aid, k] = as.dataset.asis.split(":"); marcarAsis(c, AULA.f, aid, k, A); return; }
    const cq = t.closest("[data-cq]");
    if (cq && c){
      aulaCqAbrir(c, cq); return;
    }
    const cqt = t.closest("[data-cqt]");
    if (cqt && c){ if (cqt.dataset.cqt) aulaCqAnotar(c, cqt.dataset.cqt); else aulaCqCerrar(true); return; }
    const aq = t.closest("[data-aulq]");
    if (aq){ aulaCqCerrar(); AULA.q = aq.dataset.aulq; A.querySelectorAll("[data-aulq]").forEach(b => b.setAttribute("aria-pressed", String(b === aq))); const ul = A.querySelector(".aula-lista"); if (ul) ul.dataset.q = AULA.q; return; }
    const mn = t.closest("[data-aulmin]"); if (mn){ iniciarTimer(+mn.dataset.aulmin, "Temporizador"); return; }
    const tm = t.closest("[data-atimer]");
    if (tm){ iniciarTimer(+tm.dataset.atimer, tm.dataset.label); return; }
    const fd = t.closest("[data-fotodel]");
    if (fd){ if (!window.confirm("¿Borrar esta foto?")) return; await fotoDel(fd.dataset.fotodel); pintarFotosAula(c); return; }
    const b = t.closest("[data-aact],[data-act]"); if (!b) return;
    if (b.dataset.act){ accionCurso(b.dataset.act, b); return; }
    switch (b.dataset.aact){
      case "azar": aulaAzar(c); $("azar").textContent = AULA.azar; $("aul-azn").textContent = aulaAzarNota(c); A.querySelectorAll('[data-aact="azar-ver"],[data-aact="azar-cero"]').forEach(b => { b.hidden = false; }); $("azar").classList.remove("pop"); void $("azar").offsetWidth; $("azar").classList.add("pop"); return;
      case "azar-ver": pantallaGrande(`<p class="g-azar">${esc(AULA.azar)}</p>`); return;
      case "azar-cero": AULA.salio.clear(); AULA.azar = AULA.azarId = ""; renderAula("herr"); { const b = A.querySelector('[data-aact="azar"]'); if (b) b.focus({preventScroll:true}); } return;
      case "queda": aulaQueda(); return;
      case "seguir": AULA.planId = b.dataset.id; AULA.n = 1; AULA.cie = null; renderAula("clase"); { const x = $("aula-panel").querySelector("select, button"); if (x) x.focus({preventScroll:true}); } return;
      case "planear": { const x = aulaBloque(c), h = horDe(c, AULA.f).find(h => +h.dia === fechaDe(AULA.f).getDay() && x && minDe(h.ini) === x.ini); cerrarAula(); lsemNueva(c, AULA.f, (h || {}).ini || ""); } return;
      case "grupos": AULA.grN = +$("gr-n").value || 4; AULA.grModo = $("gr-modo").value; AULA.grupos = armarGrupos(c, AULA.grN, AULA.grModo); renderAula("herr"); return;
      case "grupos-ver": pantallaGrande(`<h2>Grupos</h2>${gpHtmlPantalla(AULA.grupos)}`); return;
      case "timer": AULA.tmMin = +$("tm-min").value || 10; iniciarTimer(AULA.tmMin, "Temporizador"); return;
      case "consignas": { const d = planAula(); pantallaGrande(`<h2>${esc(d ? (d.v.tema || "Consignas") : "Consignas")}</h2><ol class="g-cons">${consignasDe(d.v.ficha || "").map(x => `<li>${esc(x)}</li>`).join("")}</ol>`); return; }
      case "guardar": guardarClaseAula(); return;
    }
  });
  $("grande").addEventListener("click", e => { if (e.target.closest("[data-gcerrar]") || e.target === $("grande")) cerrarGrande(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("grande").hidden) cerrarGrande(); });
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && !$("grande").hidden) $("grande").hidden = true; });
  /* Tu día */
  $("tudia").addEventListener("click", e => {
    const tt = e.target.closest("[data-tdtema]"); if (tt){ const c = cdatos().cursos.find(x => x.id === tt.dataset.tdtema); if (c) semFalta(c, "temas", hoyIso()); return; }
    const tl = e.target.closest("[data-tdlista]"); if (tl){ cdatos().sel = tl.dataset.tdlista; CUR.asisF = hoyIso(); abrirMiCurso("asis"); return; }
    const a = e.target.closest("[data-aula]"); if (a){ abrirAula(a.dataset.aula); return; }
    const b = e.target.closest("[data-tdact]"); if (!b) return;
    if (b.dataset.tdact === "renovar"){ exigirPIN().then(ok => { if (ok) renElegidos(new Date().getFullYear()); }); return; }
    if (b.dataset.tdact === "respaldo"){ abrirRespaldo(); return; }
    if (b.dataset.tdact === "legajo"){ $("btn-legajo").click(); return; }
    if (b.dataset.tdact === "cargos"){ abrirCargos(); return; }
    if (b.dataset.tdact === "capac"){ abrirCapac("mios"); return; }
    if (b.dataset.tdact === "carpeta"){ abrirCarpeta(); return; }
    if (b.dataset.tdact === "gdrive"){ abrirGD(); return; }
    if (b.dataset.cid) cdatos().sel = b.dataset.cid;
    abrirMiCurso(b.dataset.tdact);
  });
}

