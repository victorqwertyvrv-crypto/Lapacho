/* ============================================================
   Versión 69: las planificaciones se vinculan solas a su curso
   Antes, Mi curso (modo aula, libro de temas, «Esta semana», carpeta didáctica) solo veía las planificaciones
   marcadas a mano en «Datos del curso». Ahora, cuando una planificación tiene el mismo espacio curricular y el mismo
   curso (o, si no dice el curso, el mismo año y hay un solo curso así), se suma sola a c.planes.
   Cada planificación se vincula sola una única vez (lapacho-autovinculo-v1): si después la desmarcás en
   «Datos del curso», no vuelve a aparecer. Solo agrega ids a c.planes; no borra ni cambia nada.
   ============================================================ */
const LP_AV_KEY = "lapacho-autovinculo-v1";
function lpCursoClave(s){
  return norm(s || "").replace(/\bano\b/g, " ").replace(/(\d)\s*(ro|do|er|to|vo|mo|no|°|º|ª)/g, "$1").replace(/[^a-z0-9]/g, "");
}
function lpPlanCoincide(e, c, cursos){
  const v = (e.data && e.data.v) || {};
  if (!v.materia || v.materia !== c.materia) return false;
  if (+v.ciclo && cicloDe(c) && +v.ciclo !== cicloDe(c)) return false; /* la de un año no va al curso de otro */
  const pc = lpCursoClave(v.curso);
  if (pc) return pc === lpCursoClave(c.curso);
  if (!v.anio || String(v.anio) !== String(c.anio || "")) return false;
  return cursos.filter(x => x.materia === c.materia && String(x.anio || "") === String(v.anio) && (!+v.ciclo || !cicloDe(x) || +v.ciclo === cicloDe(x))).length === 1;
}
function lpAutoVincular(soloId){
  try {
    const D = cdatos(); if (!D.cursos.length) return [];
    let hechos; try { hechos = new Set(JSON.parse(localStorage.getItem(LP_AV_KEY) || "[]")); } catch (e) { hechos = new Set(); }
    const out = []; let cambio = false, marcado = false;
    libLeer().forEach(e => {
      if (soloId && e.id !== soloId) return;
      if (hechos.has(e.id)) return;
      const cs = D.cursos.filter(c => lpPlanCoincide(e, c, D.cursos)); if (!cs.length) return;
      cs.forEach(c => { if (!(c.planes || []).includes(e.id)){ c.planes = [...(c.planes || []), e.id]; cambio = true; out.push({e, c}); } });
      hechos.add(e.id); marcado = true;
    });
    if (cambio) cguardar();
    if (marcado) localStorage.setItem(LP_AV_KEY, JSON.stringify([...hechos].slice(-3000)));
    return out;
  } catch (e) { registrarError("lpAutoVincular", e, "aviso"); return []; }
}
function libActualizar(){
  libActualizarV68();
  try {
    if (!state.planId) return;
    const r = lpAutoVincular(state.planId);
    if (r.length) toast(`Esta planificación ya aparece en «Mi curso» de ${[...new Set(r.map(x => x.c.curso || "tu curso"))].join(" y ")}.`);
  } catch (e) { logSilencioso(e); }
}
function renderCurTabV72(t){
  try {
    const r = lpAutoVincular();
    if (r.length){
      const c = cursoSel(), mias = c ? r.filter(x => x.c.id === c.id) : [];
      if (mias.length) toast(mias.length === 1 ? `Se sumó «${tituloPlan(mias[0].e.data)}» a este curso.` : `Se sumaron ${mias.length} planificaciones de este curso.`);
    }
  } catch (e) { logSilencioso(e); }
  return renderCurTabV68(t);
}
function init79(){
  try { lpAutoVincular(); } catch (e) { registrarError("init79", e, "aviso"); }
}

/* ============================================================
   Versión 70 (parte 1): cierre del rediseño
   - «Imprimir» y «Guardar como PDF» desde «Vista A4» imprimen esas mismas hojas (página con nombre a4exacta, sin
     márgenes extra): lo que sale es idéntico a la vista, con su «Página N de M». El PDF se guarda con la opción
     «Guardar como PDF» de la ventana de impresión del navegador; el botón «PDF» de la barra sigue armando el suyo.
   - La impresión queda en «Actividad reciente» como «Abriste la impresión»: el navegador no avisa si se imprimió.
   - La copia .json lleva también la actividad; al importarla se suma sin duplicar.
   ============================================================ */
function lpPrepararA4(){
  const P = $("a4-pags"); if (!P || !P.querySelector(".a4-pag")) return null;
  let C = $("a4-imp-c"); if (C) C.remove();
  C = document.createElement("div"); C.id = "a4-imp-c"; C.setAttribute("aria-hidden", "true");
  C.innerHTML = P.innerHTML; document.body.appendChild(C);
  document.body.classList.add("imp-a4"); document.body.classList.toggle("imp-gris", !!leerPref().impGris);
  return () => { document.body.classList.remove("imp-a4"); C.remove(); };
}
function lpImprimirA4(pdf){
  const fin = lpPrepararA4(); if (!fin){ toast("Primero abrí la vista A4."); return; }
  const d = $("a4dlg"); if (d && d.open){ if (d.close) d.close(); else d.removeAttribute("open"); }
  if (pdf) toast("En la ventana de impresión, elegí «Guardar como PDF» como impresora.");
  try { lpAnotar("impresion", state.planId, pdf ? "pdf" : ""); } catch (e) { logSilencioso(e); }
  let hecho = false; const cerrar = () => { if (hecho) return; hecho = true; fin(); removeEventListener("afterprint", cerrar); };
  addEventListener("afterprint", cerrar);
  setTimeout(() => { try { window.print(); } catch (e) { cerrar(); toast("Este navegador no permite imprimir desde acá. Usá «PDF»."); } setTimeout(cerrar, 60000); }, 80);
}
function imprimirDoc(){
  try { lpAnotar("impresion", state.planId, ""); } catch (e) { logSilencioso(e); }
  return imprimirDocV69();
}
function lpActividadImportar(A){
  try {
    if (!Array.isArray(A) || !A.length) return;
    const yo = lpActividad(), clave = x => [x.t, x.ev, x.id, x.det || ""].join("|"), ya = new Set(yo.map(clave));
    const nuevos = A.filter(x => x && x.t && x.ev && typeof x.t === "number" && !ya.has(clave(x))).map(x => ({t:x.t, ev:String(x.ev), id:String(x.id || ""), tit:String(x.tit || "").slice(0, 200), det:String(x.det || "").slice(0, 80)}));
    if (!nuevos.length) return;
    localStorage.setItem(LP_ACT_KEY, JSON.stringify([...yo, ...nuevos].sort((a, b) => b.t - a.t).slice(0, LP_ACT_MAX)));
  } catch (e) { logSilencioso(e); }
}

/* ============================================================
   Versión 70 (parte 2): ficha de trayectoria para el equipo directivo
   Un informe breve por estudiante, armado con lo que el docente ya cargó en Mi curso: asistencia y notas por período,
   conducta, señales de riesgo, intervenciones con la familia y fortalezas. No incluye salud, diagnósticos, PPI,
   teléfonos ni observaciones privadas. Se descarga en Word o PDF desde «Esta semana» (estudiantes con señales de
   riesgo) y desde «Para entregar» (cualquier estudiante).
   ============================================================ */
function modeloTrayectoria(c, aid){
  const a = (c.alumnos || []).find(x => x.id === aid) || {n:""};
  const ps = c.periodos || [], ap = aprobC(c), lim = +c.limiteFaltas || 20, pAct = periodoActual(c);
  const pctF = r => r.clases ? `${r.pct} %` : "—";
  /* asistencia por período y del año */
  const filasA = ps.map((_, i) => { const r = asisResumen(c, aid, i); return [cap(nombrePeriodo(c, i)), String(r.clases), String(r.P || 0), String(r.A || 0), String(r.T || 0), String(r.R || 0), pctF(r)]; });
  const rA = asisResumen(c, aid, null);
  filasA.push(["Año", String(rA.clases), String(rA.P || 0), String(rA.A || 0), String(rA.T || 0), String(rA.R || 0), pctF(rA)]);
  /* notas por período */
  const filasN = ps.map((_, i) => { const evs = evalsDe(c, i), ns = evs.map(e => notaEval(c, aid, e.id)).filter(x => x != null), pr = promPeriodo(c, aid, i);
    return [cap(nombrePeriodo(c, i)), `${ns.length} de ${evs.length}`, pr == null ? "—" : fmtN(Math.round(pr * 100) / 100), pr == null ? "Sin notas" : bajoC(c, aid, i) ? "Por debajo de " + fmtN(ap) : pr >= ap ? "Aprueba" : `Recuperado: ${fmtN(notaEfectiva(c, aid, i))}`]; });
  let cond = null; try { cond = condicion(c, aid); } catch (e) { logSilencioso(e); }
  /* conducta del año */
  const cd = condDeC(c, aid, null), cuenta = L => { const m = {}; L.forEach(k => { m[k.t] = (m[k.t] || 0) + 1; }); return Object.entries(m).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([t, n]) => `${t} (${n})`); };
  const conducta = [`Registros positivos: ${cd.pos.length}${cd.pos.length ? ". Detalle: " + cuenta(cd.pos).join(", ") : ""}.`, `Registros a mejorar: ${cd.neg.length}${cd.neg.length ? ". Detalle: " + cuenta(cd.neg).join(", ") : ""}.`];
  /* señales de riesgo del período actual */
  let senales = []; try { const r = riesgoAlumnos(c).find(x => x.a.id === aid); if (r) senales = r.m; } catch (e) { logSilencioso(e); }
  const rP = asisResumen(c, aid, pAct), prP = promPeriodo(c, aid, pAct);
  /* intervenciones registradas */
  const iv = (c.interv || []).filter(x => x.aid === aid).sort((p, q) => (p.f || "").localeCompare(q.f || ""));
  const F = (c.fichas || {})[aid] || {};
  /* puntos para conversar: solo hechos de los datos, sin interpretaciones */
  const conv = [];
  if (rA.clases >= 4 && rA.pct >= lim) conv.push(`Inasistencias: ${rA.pct} % en el año, por encima del límite de ${lim} % que usa el curso.`);
  else if (rP.clases >= 4 && rP.pct >= 15) conv.push(`Inasistencias del período actual: ${rP.pct} %.`);
  if (bajoC(c, aid, pAct)) conv.push(`Promedio del período actual: ${fmtN(Math.round(prP * 100) / 100)}, por debajo de ${fmtN(ap)}.`);
  if (cond && /dic|feb|previa/.test(cond.k)) conv.push(`Situación al cierre: ${cond.t}.`);
  if (cd.neg.length >= 3) conv.push(`Hay ${cd.neg.length} registros de conducta a mejorar.`);
  if (!iv.length && (senales.length || conv.length)) conv.push("Todavía no hay intervenciones con la familia registradas en Lapacho.");
  return {inst:c.escuela || val("institucion") || "", titulo:"Ficha de trayectoria escolar", subtitulo:a.n || "", faltaSub:"Estudiante",
    datos:[["Curso", c.curso || ""], ["Espacio curricular", nombreMateria(c.materia) || ""], ["Docente", c.docente || val("docente") || ""], ["Ciclo lectivo", c.ciclo || ""], ["Fecha del informe", fechaCortaIso(hoyIso())]],
    secs:[
      {h:"Asistencia", tableOnly:true, table:{head:["Período", "Clases", "Presente", "Ausente", "Tarde", "Retiro", "Faltas"], w:[1900, 1000, 1100, 1100, 1000, 1000, 1970], rows:filasA}},
      {h:"Calificaciones", tableOnly:true, table:{head:["Período", "Evaluaciones con nota", "Promedio", "Situación"], w:[2100, 2300, 1500, 3170], rows:filasN}},
      {h:"Situación en el año", body:cond ? (cond.anual != null ? `Nota anual: ${fmtN(cond.anual)}. ${cond.t}.` : `${cond.t}: todavía faltan notas de algún período.`) : "Sin datos suficientes."},
      {h:"Conducta y trabajo en clase", body:toList(conducta)},
      {h:"Señales de riesgo en el período actual", body:senales.length ? toList(senales.map(cap)) : "No tiene dos señales de riesgo a la vez en el período actual."},
      {h:"Intervenciones registradas", ...(iv.length ? {tableOnly:true, table:{head:["Fecha", "Con quién", "Qué se hizo", "Acuerdos"], w:[1300, 1700, 3200, 2870], rows:iv.map(x => [fechaCortaIso(x.f), x.con || "", x.que || "", x.acu || ""])}} : {body:"Sin intervenciones registradas."})},
      ...(F.intereses ? [{h:"Fortalezas e intereses", body:F.intereses}] : []),
      {h:"Para conversar con el equipo", body:conv.length ? toList(conv) : "Los datos registrados no muestran alertas."},
      {h:"Propuesta de acompañamiento", body:"Acuerdos con el equipo de conducción o el gabinete:\n\n.................................................................................................................................\n\n.................................................................................................................................\n\nPróxima revisión: ...... / ...... / ........"},
      {h:"Aclaración", body:"Informe armado con los datos que el docente registró en Lapacho (asistencia, notas, conducta e intervenciones). No incluye información de salud, diagnósticos ni datos de contacto. Para uso interno del equipo de conducción y del gabinete."}
    ],
    firmas:[[c.docente || val("docente") || "", "Docente"], ["", "Equipo de conducción"]]};
}
async function bajarTrayectoria(aid, formato){
  const c = cursoSel(); if (!c) return;
  const a = (c.alumnos || []).find(x => x.id === aid); if (!a){ toast("Elegí un estudiante."); return; }
  await bajarDoc(modeloTrayectoria(c, aid), `trayectoria-${slug(a.n || "estudiante")}`, formato || "docx", formato === "pdf" ? "Ficha de trayectoria descargada en PDF." : "Ficha de trayectoria descargada.");
}
function init81(){
  try {
    document.addEventListener("click", e => {
      const t = e.target.closest("[data-trayec]"); if (t){ e.preventDefault(); bajarTrayectoria(t.dataset.trayec, "docx"); return; }
      const s = e.target.closest("[data-trayec-sel]"); if (s){ e.preventDefault(); const sel = $("tr-aid"); if (sel) bajarTrayectoria(sel.value, s.dataset.trayecSel); }
    });
  } catch (e) { registrarError("init81", e, "aviso"); }
}

/* ============================================================
   Versión 70 (parte 3): uso responsable de la IA en las consignas («IA en el aula»)
   - Para cada actividad de la planificación abierta, el docente elige cuánto puede intervenir la IA, con los cinco
     niveles de la Escala de Evaluación con IA (AIAS, versión revisada: Perkins, Roe y Furze, 2024): sin IA,
     planificación con IA, tarea con apoyo de IA, IA completa y exploración con IA.
   - Cada nivel dice qué hace el estudiante, qué puede hacer la IA y cómo muestra que el trabajo es suyo.
   - Criterios de autoría y una rúbrica de pensamiento crítico al usar IA; se puede sumar a la planificación o
     descargar en Word. Los niveles elegidos se guardan por planificación (lapacho-ia-niveles-v1).
   - Marco: principios rectores de PaideIA (Ministerio de Capital Humano), citados tal como figuran en su página.
   ============================================================ */
const LP_IA_KEY = "lapacho-ia-niveles-v1";
const LP_IA_NIV = [
  {n:1, t:"Sin IA", est:"Resuelve la actividad solo o con su grupo, sin herramientas de IA.", ia:"No se usa.", aut:"Lo produce en clase, a mano o en la carpeta; el docente ve el proceso."},
  {n:2, t:"Planificar con IA", est:"Usa la IA solo para buscar ideas, ordenar un plan o preparar preguntas, y después produce todo con sus palabras.", ia:"Propone ideas, preguntas o un esquema inicial.", aut:"Entrega el plan o las ideas que le dio la IA y señala qué tomó, qué descartó y por qué."},
  {n:3, t:"Tarea con apoyo de IA", est:"Hace la tarea y usa la IA para revisar, explicar un paso o mejorar lo que escribió, sin que la IA haga la parte principal.", ia:"Explica, revisa, da devoluciones o sugiere mejoras sobre lo que hizo el estudiante.", aut:"Muestra la versión anterior y la final, y explica oralmente o por escrito qué cambió y por qué."},
  {n:4, t:"IA completa", est:"Dirige a la IA para resolver la tarea y evalúa críticamente lo que produce.", ia:"Puede producir buena parte del trabajo.", aut:"Entrega las consignas que le dio a la IA, las correcciones que hizo y una verificación con fuentes o con la experiencia."},
  {n:5, t:"Explorar con IA", est:"Usa la IA de formas nuevas para investigar un problema o crear algo que sin ella no podría hacer.", ia:"Es parte del objeto de estudio: se analiza qué hace bien, qué hace mal y por qué.", aut:"Presenta el proceso completo y una reflexión sobre los aportes y los límites de la IA."}
];
const LP_IA_AUTORIA = [
  "Declarar siempre si usó IA, cuál y para qué parte de la actividad.",
  "Guardar las consignas (prompts) que le dio a la IA y las respuestas, para mostrarlas si se las piden.",
  "Lo entregado tiene que poder explicarlo con sus palabras: el docente puede pedir que lo defienda oralmente.",
  "Verificar los datos, las fórmulas y las citas con una fuente confiable o con la experiencia: la IA se equivoca.",
  "No cargar en la IA datos personales propios ni de compañeros, ni fotos de otras personas."
];
const LP_IA_RUB = {head:["Criterio", "Logrado", "En proceso", "Inicial"], rows:[
  ["Verifica lo que dice la IA", "Comprueba los datos con fuentes o con la experiencia y corrige los errores que encuentra", "Comprueba algunos datos, sin corregir todo", "Copia la respuesta sin verificarla"],
  ["Explica con sus palabras", "Explica el resultado y el procedimiento sin leer, con ejemplos propios", "Explica parte, con ayuda", "No puede explicar lo que entregó"],
  ["Declara el uso de IA", "Dice qué herramienta usó, para qué y muestra las consignas", "Dice que usó IA pero no para qué", "No declara el uso"],
  ["Reconoce límites y sesgos", "Señala errores, omisiones o sesgos de la respuesta y propone cómo mejorarla", "Reconoce que puede haber errores, sin señalar cuáles", "Toma la respuesta como correcta y completa"]
]};
const LP_PAIDEIA = {u:"https://www.argentina.gob.ar/capital-humano/educacion/paideia/inteligencia-artificial-paideia", p:[
  "Las inteligencias artificiales son extensión de la racionalidad humana.",
  "Las inteligencias artificiales son aliadas colaborativas.",
  "Las inteligencias artificiales no son infalibles ni neutrales.",
  "Las inteligencias artificiales no reemplazan al docente."
]};
const LP_AIAS_U = "https://arxiv.org/abs/2412.09029";
/* las fórmulas, lo que significa cada letra y los resultados para el docente no son actividades de los estudiantes */
function lpIaActividades(){ return state.example ? [] : lpIaActividadesV208().filter(a => !/^\s*(\$|\\[(\[]|Fórmulas que se escriben|Donde [A-Za-zΑ-ω]\S* es |Resultado para controlar|[^\s=]{1,3}\s*=[^¿?]{1,40}$)/.test(a.t)); }
function lpIaActividadesV208(){
  const out = [];
  try {
    destinosBanco().filter(d => d !== "ficha").forEach(d => {
      itemsLista(val(d)).map(x => String(x).replace(/^[-•\s]+/, "").trim()).filter(x => x.length > 3).forEach(x => out.push({d, mom:etiquetaCampo(d), t:x}));
    });
  } catch (e) { logSilencioso(e); }
  return out;
}
function lpIaNiveles(){ try { const o = JSON.parse(localStorage.getItem(LP_IA_KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
function lpIaClave(a){ return norm(a.t).replace(/[^a-z0-9]/g, "").slice(0, 60); }
/* sugerencia de partida: buscar o investigar → planificar con IA; redactar o revisar → apoyo; lo demás, sin IA */
function lpIaSugerido(t){ const n = norm(t); return /(investig|busc|indag|consult|averig|explor)/.test(n) ? 2 : /(redact|escrib|revis|corrig|informe|resumen)/.test(n) ? 3 : 1; }
function lpIaNivelDe(a){ const pl = lpIaNiveles()[state.planId || "_"] || {}, v = +pl[lpIaClave(a)]; return v >= 1 && v <= 5 ? v : lpIaSugerido(a.t); }
function lpIaPoner(L, n){
  const o = lpIaNiveles(), k = state.planId || "_"; o[k] = {...(o[k] || {})};
  L.forEach(a => { o[k][lpIaClave(a)] = n; });
  try { localStorage.setItem(LP_IA_KEY, JSON.stringify(o)); return true; } catch (e) { toast("No se pudo guardar el nivel en este navegador."); return false; }
}
/* Lo que lee el estudiante en la pantalla */
const LP_IA_VOS = ["Resolvelo vos o con tu grupo.", "Podés pedirle ideas o un plan. Después lo hacés con tus palabras y mostrás qué tomaste.", "Primero hacelo vos. Después la IA puede explicarte un paso o ayudarte a revisar. Guardá las dos versiones.", "Podés hacerlo con IA. Guardá lo que le pediste y comprobá lo que te dio.", "Usala para investigar y contá qué hizo bien y qué hizo mal."];
/* La regla de cinco lugares: cuánto puede intervenir la IA */
const iaRegla = n => `<span class="ia-regla" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i${i <= n ? ' class="si"' : ""}></i>`).join("")}</span>`;
const iaOps = n => LP_IA_NIV.map(v => `<option value="${v.n}"${v.n === n ? " selected" : ""}>${v.n}. ${esc(v.t)}</option>`).join("");
const iaPorNivel = L => LP_IA_NIV.map(v => ({v, L:L.filter(a => lpIaNivelDe(a) === v.n)})).filter(x => x.L.length);
/* «IA completa» no pierde la mayúscula */
const iaMin = t => /^IA\b/.test(t) ? t : lcFirst(t);
function iaResumen(L){ const N = iaPorNivel(L); return N.length === 1 ? `${L.length === 1 ? "Una actividad" : `${L.length} actividades`}: ${iaMin(N[0].v.t)}` : `${L.length} actividades: ${listaNatural(N.map(x => `${x.L.length} ${iaMin(x.v.t)}`))}`; }
function iaGrupos(){ const A = lpIaActividades().map((a, i) => ({...a, i})); return [...new Set(A.map(a => a.d))].map(d => ({d, mom:A.find(a => a.d === d).mom, L:A.filter(a => a.d === d)})); }
function htmlIaResponsable(){
  const G = iaGrupos(), porClase = state.modo !== "clase", tv = $("transv"), eje = tv && !tv.value.includes("edig");
  const grupo = g => `<li><details class="tra-abre ru" data-ru="ia-${g.d}"${RUT.ab["ia-" + g.d] ? " open" : ""}><summary><b>${esc(g.mom)}</b><small>${esc(iaResumen(g.L))}</small></summary><div class="tra-mas">
    <ul class="ia-as">${g.L.map(a => { const n = lpIaNivelDe(a); return `<li><p class="ia-t" id="ia-t${a.i}">${esc(a.t)}</p><div class="ia-n">${iaRegla(n)}<select data-ianiv="${a.i}" aria-label="Cuánto puede intervenir la IA" aria-describedby="ia-t${a.i}">${iaOps(n)}</select></div></li>`; }).join("")}</ul>
    <div class="ru-act">${g.L.length > 1 ? `<label class="ia-todas">Poner todas en<select data-iatodas="${g.d}"><option value="">Elegí un nivel</option>${iaOps(0)}</select></label>` : ""}${porClase ? `<button type="button" class="btn btn-sm" data-iaver="${g.d}">Proyectar</button>` : ""}</div></div></details></li>`;
  return `<section class="ia-resp" id="ia-resp" aria-labelledby="ia-resp-t"><h3 class="ru-g" id="ia-resp-t">Cuánta IA en cada actividad</h3>
    ${G.length ? `<p class="hint">Lapacho propone un nivel según lo que pide cada actividad. Revisalo y mostráselo al curso antes de empezar.</p><ul class="tra-filas">${G.map(grupo).join("")}</ul>
    <div class="cur-bar">${porClase ? "" : `<button type="button" class="btn btn-sm btn-primary" data-iaver="">Proyectar para el curso</button>`}<button type="button" class="btn btn-sm" data-ia-sumar="1">Sumar a la planificación</button><button type="button" class="btn btn-sm" data-ia-word="1">Descargar en Word</button></div>`
    : `<p class="hint">${state.example ? "Está abierta la planificación de ejemplo. Con la tuya, acá elegís cuánta IA se puede usar en cada actividad." : destinosBanco().length ? "Cuando tu planificación tenga actividades, acá elegís cuánta IA se puede usar en cada una." : RU_SIN}</p>`}
    <ul class="tra-filas ia-ref"><li><details class="tra-abre" data-ru="ia-niv"${RUT.ab["ia-niv"] ? " open" : ""}><summary><b>Qué quiere decir cada nivel</b><small>De «sin IA» a «explorar con IA»</small></summary><div class="tra-mas"><dl class="ia-dl">${LP_IA_NIV.map(v => `<div><dt>${iaRegla(v.n)}${v.n}. ${esc(v.t)}</dt><dd>${esc(v.est)}</dd><dd><b>Cómo muestra que es suyo.</b> ${esc(v.aut)}</dd></div>`).join("")}</dl></div></details></li></ul>
    ${eje ? `<p class="ia-eje">El eje «Educación digital e IA» no figura en tu planificación. <button type="button" class="linkbtn" data-iaeje>Sumarlo</button></p>` : ""}
  </section>`;
}
function htmlIaCriterios(){
  const f = (id, t, s, c) => `<li><details class="tra-abre" data-ru="ia-${id}"${RUT.ab["ia-" + id] ? " open" : ""}><summary><b>${t}</b><small>${s}</small></summary><div class="tra-mas">${c}</div></details></li>`;
  return `<h3 class="ru-g">Para acordar con el curso</h3><ul class="tra-filas">
    ${f("cri", "Antes de usarla con estudiantes", "Edad mínima, datos personales y verificación", `<ul class="ia-crit">${IA_CRITERIOS.map(([h, p]) => `<li><b>${esc(h)}.</b> ${esc(p)}</li>`).join("")}</ul>`)}
    ${f("aut", "Reglas para los estudiantes", "Qué declarar, qué guardar y qué no cargar", `<ul class="ia-crit">${LP_IA_AUTORIA.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`)}
    ${f("rub", "Rúbrica para evaluar el uso", "Verifica, explica, declara y reconoce límites", `<div class="gr-tw" tabindex="0" role="region" aria-label="Rúbrica"><table class="ia-rub"><thead><tr>${LP_IA_RUB.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${LP_IA_RUB.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><button type="button" class="btn btn-sm" data-ia-rub="1">Sumar la rúbrica a Instrumentos</button>`)}
    ${f("fue", "De dónde salen los niveles", "Escala AIAS y principios de PaideIA", `<p>Los cinco niveles son los de la Escala de Evaluación con IA (AIAS): <a href="${LP_AIAS_U}" target="_blank" rel="noopener">Perkins, Roe y Furze, «The AI Assessment Scale Revisited» (2024)</a>.</p><p>Los principios rectores de <a href="${LP_PAIDEIA.u}" target="_blank" rel="noopener">PaideIA, del Ministerio de Capital Humano</a>, son:</p><ul class="ia-crit">${LP_PAIDEIA.p.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`)}</ul>`;
}
/* Un renglón por nivel: «todo el inicio» cuando corresponde, y si no, las actividades por su comienzo */
const IA_MARCA = /^\s*(?:[-•]\s*)?Uso de IA(?: en «|, nivel \d)/;
function lpIaTextoActividades(){
  const G = iaGrupos();
  return iaPorNivel(lpIaActividades()).map(({v}) => {
    const enteras = [], sueltas = [];
    G.forEach(g => { const M = g.L.filter(a => lpIaNivelDe(a) === v.n); if (!M.length) return; if (M.length === g.L.length) enteras.push(`«${g.mom}»`); else sueltas.push(`en «${g.mom}», ${listaNatural(M.map(a => `«${lbCorto(a.t.replace(/[«»]/g, ""), 45)}»`))}`); });
    const que = [enteras.length ? `todo lo de ${listaNatural(enteras)}` : "", ...sueltas].filter(Boolean).join("; ");
    return `Uso de IA, nivel ${v.n} (${iaMin(v.t)}): ${que}. ${v.aut}`;
  });
}
function modeloIaResponsable(){
  const acts = lpIaActividades();
  return {inst:valPlan("institucion") || " ", titulo:"Uso de la IA en las consignas", subtitulo:rutPlan(), faltaSub:"Tema",
    datos:[["Espacio curricular", valPlan("materia") ? labelOf("materia") : ""], ["Curso", valPlan("curso") || (valPlan("anio") ? anioSec(valPlan("anio")) : "")], ["Docente", valPlan("docente")]].filter(x => x[1]),
    secs:[
      ...(acts.length ? [{h:"Nivel de uso de IA en cada actividad", tableOnly:true, table:{head:["Momento", "Actividad", "Nivel"], w:[1700, 5270, 2100], rows:acts.map(a => { const v = LP_IA_NIV[lpIaNivelDe(a) - 1]; return [a.mom, a.t, `${v.n}. ${v.t}`]; })}}] : []),
      {h:"Qué quiere decir cada nivel", tableOnly:true, table:{head:["Nivel", "Qué hace el estudiante", "Qué hace la IA", "Cómo muestra que es suyo"], w:[1500, 2700, 2270, 2600], rows:LP_IA_NIV.map(v => [`${v.n}. ${v.t}`, v.est, v.ia, v.aut])}},
      {h:"Criterios de autoría", body:toList(LP_IA_AUTORIA)},
      {h:"Rúbrica: pensamiento crítico al usar IA", tableOnly:true, table:{head:LP_IA_RUB.head, w:[2100, 2400, 2300, 2270], rows:LP_IA_RUB.rows}},
      {h:"Marco", body:toList([...LP_PAIDEIA.p.map(x => "PaideIA: " + x), "Niveles basados en la Escala de Evaluación con IA (AIAS), versión revisada: Perkins, M., Roe, J. y Furze, L. (2024). The AI Assessment Scale Revisited."])}
    ]};
}
function iaProyectar(d){
  const A = lpIaActividades().filter(a => !d || a.d === d); if (!A.length) return;
  RP.f = true; clearInterval(RP.tm); RP.P = [];
  /* primero lo particular; el nivel que más se repite va al final, como regla para todo lo demás */
  const t = rutPlan(), N = iaPorNivel(A).sort((a, b) => a.L.length - b.L.length), resto = N.length > 1 && N[N.length - 1].L.length > 2 ? N[N.length - 1] : null;
  if ($("banco").open) cerrarDialogo("banco");
  pantallaGrande(`<div class="ru-p ia-p"><p class="ru-p-n">¿Cuánta IA podemos usar hoy?${t ? `<span>${esc(cap(t))}${d ? `, ${esc(lcFirst(A[0].mom).replace(/: actividades$/, ""))}` : ""}</span>` : ""}</p>
    <ul>${N.map(x => `<li><h2>${iaRegla(x.v.n)}${esc(x.v.t)}</h2><p>${x === resto ? "En todo lo demás. " : ""}${esc(LP_IA_VOS[x.v.n - 1])}</p>${N.length > 1 && x !== resto ? `<ul>${x.L.map(a => `<li>${esc(/\$/.test(a.t) ? a.t : lbCorto(a.t, 120))}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ul><div class="pi-ctrl"><button type="button" class="btn btn-primary" data-gcerrar>Terminar</button></div></div>`);
}
function lpIaPintar(){ const b = $("ia-resp-box"); if (b) b.innerHTML = htmlIaResponsable(); }
function renderIA(){
  const t = temaParaRutina();
  lpIaPintar();
  $("ia-list").innerHTML = `<h3 class="ru-g">Actividades para aprender a usarla</h3><ul class="tra-filas">${IA_ACT.map(r => { const x = IA_X[r.id] || {}; return htmlRu({...r, para:x.para || "", min:x.min || ""}, fill([r.c], t)[0], "rd-", "data-rutadd", "data-rutbanco"); }).join("")}</ul>`;
  $("ia-crit").innerHTML = htmlIaCriterios();
}
/* Cambia un campo entero y deja volver atrás */
function iaCampo(id, v, msg){
  const el = $(id); if (!el) return;
  const antes = el.value, ed = state.edited[id];
  el.value = v; state.edited[id] = true; refresh(); grow(el);
  toast(msg, {label:"Deshacer", fn:() => { el.value = antes; if (ed) state.edited[id] = ed; else delete state.edited[id]; refresh(); grow(el); }});
}
function init82(){
  try {
    const B = $("banco");
    B.addEventListener("change", e => {
      const s = e.target.closest("[data-ianiv]"), t = e.target.closest("[data-iatodas]");
      if (s){ const a = lpIaActividades()[+s.dataset.ianiv]; if (a && lpIaPoner([a], +s.value)){ lpIaPintar(); ruFoco(`[data-ianiv="${s.dataset.ianiv}"]`); } return; }
      if (t && +t.value && lpIaPoner(lpIaActividades().filter(a => a.d === t.dataset.iatodas), +t.value)){ lpIaPintar(); ruFoco(`[data-iatodas="${t.dataset.iatodas}"]`); }
    });
    B.addEventListener("click", e => {
      const v = e.target.closest("[data-iaver]"), c = e.target.closest("[data-iaped]");
      if (v){ iaProyectar(v.dataset.iaver); return; }
      if (c){ e.preventDefault(); const u = c.href; iaSalida(iaPedido(c.dataset.iaped), r => { copiarTexto(r.texto, "Copiado. Pegalo en el chat."); if (u) window.open(u, "_blank", "noopener"); }); return; }
      if (e.target.closest("[data-iaeje]")){ const x = document.querySelector('[data-transv="edig"]'); if (x){ x.click(); lpIaPintar(); ruFoco("[data-ia-sumar],[data-ru='ia-niv']>summary"); toast("Eje sumado en «Ejes transversales»."); } return; }
      if (e.target.closest("[data-ia-sumar]")){
        const L = lpIaTextoActividades(); if (!L.length) return;
        /* lo que se sumó antes se reemplaza, así los niveles quedan al día */
        const dest = $("formativa") ? "formativa" : "criterios", R = val(dest).split("\n"), con = R.some(x => /^\s*-\s/.test(x)), viejas = R.filter(x => IA_MARCA.test(x)), queda = R.filter(x => !IA_MARCA.test(x)).join("\n").replace(/\s+$/, "");
        const nuevas = L.map(x => (con || !queda ? "- " : "") + x);
        if (viejas.join("\n") === nuevas.join("\n")){ toast("Ya está en la planificación."); return; }
        iaCampo(dest, [queda, ...nuevas].filter(Boolean).join("\n"), `${viejas.length ? "Actualizado" : "Sumado"} en «${dest === "formativa" ? "Evaluación formativa" : "Criterios de evaluación"}».`);
        return;
      }
      if (e.target.closest("[data-ia-rub]")){
        const act = valPlan("rubrica"), filas = LP_IA_RUB.rows.filter(r => !act.includes(r[0])).map(r => r.join(" | "));
        if (!filas.length){ toast("La rúbrica ya está en Instrumentos."); return; }
        iaCampo("rubrica", (act.trim() ? act.replace(/\s+$/, "") + "\n" : LP_IA_RUB.head.join(" | ") + "\n") + filas.join("\n"), "Rúbrica sumada en «Instrumentos de evaluación».");
        return;
      }
      if (e.target.closest("[data-ia-word]")) bajarDoc(modeloIaResponsable(), `uso-de-ia-${slug(rutPlan() || "consignas")}`, "docx", "Documento de uso de IA descargado.");
    });
  } catch (e) { registrarError("init82", e, "aviso"); }
}

/* ============================================================
   «Clase sin voz» (versión 71, rediseñada en la 254)
   Para dar la clase con la voz tomada o para cuidarla.
   - Decir: un pizarrón para escribir lo que se quiere decir y las frases de siempre, para mostrar en grande o leer con
     la voz del dispositivo (speechSynthesis: funciona sin internet con las voces instaladas).
   - La clase: la planificación, escrita para los estudiantes (svConsigna) y una consigna por pantalla. Lo que es solo
     para el docente no se muestra, salvo que lo pida.
   - Señales y roles, con sorteo entre los presentes. Tu voz: si conviene dar clase, consulta y licencia.
     Dec. 505/14 (MGEyJ) art. 10 inc. a, y Dec. 658/96 (enfermedad profesional), con enlaces.
   Se guarda solo lapacho-sinvoz-v1 (voz, velocidad, frases propias). Lo demás queda en memoria (SV).
   ============================================================ */
LP_ICS.sinvoz = '<path d="M4 5h16v11H9l-5 4z"/><path d="m9.5 8.5 5 5M14.5 8.5l-5 5"/>';
LP_IC_ID["btn-sinvoz"] = "sinvoz";
LP_IC_ID["aula-sinvoz"] = "sinvoz";
const SV_KEY = "lapacho-sinvoz-v1";
const SV_FRASES = [
  ["Atención", ["Silencio, por favor.", "Miren la pantalla.", "Hoy no tengo voz: todo va a estar escrito. Gracias por la paciencia.", "Cuando vean mi mano levantada, levanten la suya y hagan silencio."]],
  ["Organización", ["Trabajen de a dos.", "Armen grupos de cuatro.", "Cada grupo elige quién modera.", "Vuelvan a sus lugares.", "Pasen al pizarrón.", "Saquen la carpeta.", "Lean la consigna 1 en voz alta."]],
  ["Tiempo", ["Tienen 10 minutos.", "Faltan 5 minutos.", "Último minuto: terminen la idea.", "Se terminó el tiempo: lápices abajo."]],
  ["Participación", ["Levanten la mano si están de acuerdo.", "Voten A, B, C o D con los dedos.", "Busquen a alguien que votó distinto y traten de convencerse.", "Antes de preguntarme, pregúntenle a tres compañeros.", "Anoten la duda en el estacionamiento de dudas.", "Expliquen con sus palabras."]],
  ["Convivencia", ["Bajen el volumen, por favor.", "Hablen solo dentro del grupo.", "Gracias por cuidar el clima de trabajo."]],
  ["Cierre", ["Completen el ticket de salida.", "Escriban una cosa que aprendieron y una duda.", "La tarea está en el pizarrón.", "Ordenen y dejen las sillas arriba. ¡Gracias!"]]
];
/* Las frases del trabajo dependen de la materia */
function svFrases(){
  const m = (svPlan() || {}).materia || valPlan("materia") || val("materia"), T = {
    fisica:["Dibujen el diagrama de fuerzas.", "Escriban los datos con sus unidades.", "Estimen primero: ¿el resultado tiene sentido?", "Comparen su resultado con el del otro grupo.", "Expliquen con sus palabras, no con la fórmula."],
    matematica:["Lean el problema dos veces.", "Escriban los datos y qué hay que averiguar.", "Muestren cómo lo pensaron, no solo el resultado.", "Comprueben el resultado.", "Busquen otra forma de resolverlo."],
    quimica:["Escriban los datos con sus unidades.", "Anoten lo que ven, no lo que creen que pasa.", "Comparen su resultado con el del otro grupo.", "Dejen los materiales sobre la mesa y miren la pantalla."],
    ingles:["Work in pairs.", "Listen and repeat.", "Read the text again.", "Compare your answers with a partner.", "Write it in your folder."]
  }, L = T[m] || (m === "biologia" ? T.quimica : ["Subrayen la idea principal de cada párrafo.", "Busquen en el texto la parte que lo demuestra.", "Escriban la respuesta con sus palabras.", "Comparen su respuesta con la del otro grupo."]);
  const G = SV_FRASES.slice(); G.splice(4, 0, ["Para trabajar", L]);
  const P = svPropias(); if (P.length) G.unshift(["Mis frases", P]);
  return G;
}
const SV_ALTO = "¡ALTO! Todos quietos y en silencio.";
const SV_SENALES = [
  ["Mi mano en alto", "Paren, hagan silencio y levanten la mano también. Nadie habla hasta que todas las manos estén arriba."],
  ["Campanita o dos aplausos", "Cambio de actividad: miren la pantalla."],
  ["Luces que se apagan y prenden", "Silencio total ya."],
  ["Pulgar arriba, abajo o puño", "«Entendí», «no entendí» o «más o menos»."],
  ["Un dedo en alto de ustedes", "Tengo una pregunta. Dos dedos: necesito ir al baño."],
  ["Señalo un grupo y la pantalla", "A ese grupo le toca leer la consigna en voz alta."],
  ["Un dedo en los labios y la mano que baja", "Bajen el volumen."],
  ["Silbato largo", "¡ALTO! Todos quietos (solo por seguridad)."]
];
const SV_ROLES = [
  ["Voz de la clase", "Lee en voz alta cada consigna que aparece en la pantalla."],
  ["Turnos", "Reparte los turnos para hablar y cuida que todos participen."],
  ["Tiempo", "Mira el reloj y avisa «faltan 2 minutos»."],
  ["Dudas", "Anota las preguntas que el grupo no puede resolver."],
  ["Materiales", "Reparte y junta las hojas y los elementos de trabajo."]
];
const SV_CAMBIOS = [
  [/(^explicacion|explicacion (del|de la|oral)|exposicion|clase magistral|presenta(cion de)? (el|los|las) (tema|expresiones|concepto)|el docente (desarrolla|sistematiza)|se sistematiza|se formaliza)/, "Llevalo escrito: un texto breve, un video con subtítulos y preguntas, o un ejemplo resuelto paso a paso."],
  [/(debate|puesta en comun|plenario|discusion grupal|socializ|la docente orienta|el docente orienta)/, "Que se escriba en afiches que todos recorren, o voten con tarjetas A, B, C y D y lo discutan de a dos."],
  [/(dicta\b|dictado)/, "Pasalo a una guía impresa, a un código QR o a una foto del pizarrón."],
  [/(laboratorio|experiment|experiencia:|mechero|vela encendida)/, "Armalo con consignas escritas y un rol para cada uno. Si hay fuego, vidrio o electricidad, dejalo para otro día o mostrá un video: sin voz no podés dar una orden rápida."],
  [/(correc\w* oral|corrig\w* en el pizarron|correccion en voz alta|correccion conjunta)/, "Mostrá las respuestas escritas para que cada uno revise las suyas."],
  [/(en voz alta del docente|el docente lee|se lee en voz alta|pronunciacion)/, "Que lea un estudiante, o usá la voz del celular."]
];
const SV_FUENTES = [
  ["Guía de práctica clínica de disfonía (AAO-HNS, 2018)", "https://aao-hnsfjournals.onlinelibrary.wiley.com/doi/10.1177/0194599817751030"],
  ["Laringitis (NHS)", "https://www.nhs.uk/conditions/laryngitis/"],
  ["Cuidar la voz en la escuela (ASHA, 2025)", "https://www.asha.org/news/2025/protect-your-voice-this-back-to-school-season/"],
  ["Decreto 505/14 (MGEyJ) de 1996: licencias docentes de Tucumán", "http://rig.tucuman.gov.ar/leyes/scan/scan/decretos/1996/D-505-14-MGEyJ-26031996.pdf"],
  ["Decreto 658/96: listado de enfermedades profesionales", "https://servicios.infoleg.gob.ar/infolegInternet/anexos/35000-39999/37572/texact.htm"]
];
const SV = {tab:"tarjetas", triage:null, grande:null, timer:0, fin:0, gr:"", txt:"", op:"", ed:{}, vis:{}, abre:"", rol:null};
function svPref(){ try { const o = JSON.parse(localStorage.getItem(SV_KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
function svPrefSet(k, v){ try { const o = svPref(); o[k] = v; localStorage.setItem(SV_KEY, JSON.stringify(o)); } catch (e) { logSilencioso(e); } }
const svPropias = () => { const L = svPref().propias; return Array.isArray(L) ? L.filter(x => typeof x === "string" && x.trim()) : []; };
/* ---------- voz del dispositivo ---------- */
const svTTS = () => { try { return !!window.speechSynthesis && typeof window.speechSynthesis.speak === "function" && typeof SpeechSynthesisUtterance !== "undefined"; } catch (e) { return false; } };
function svVoces(){
  if (!svTTS()) return [];
  const L = speechSynthesis.getVoices().map(v => ({v, lang:String(v.lang || "").replace("_", "-").toLowerCase()})).filter(x => x.lang.startsWith("es"));
  const rango = l => l === "es-ar" ? 0 : (l === "es-us" || l === "es-419") ? 1 : l === "es-mx" ? 2 : l === "es-es" ? 3 : 4;
  return L.sort((a, b) => rango(a.lang) - rango(b.lang) || (b.v.localService === true) - (a.v.localService === true)).map(x => x.v);
}
function svVoz(){ const L = svVoces(), n = svPref().voz; return L.find(v => v.name === n) || L[0] || null; }
function svLeer(t){
  if (!svTTS()){ toast("Este navegador no puede leer en voz alta. Usá la pantalla grande."); return false; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(t || "")), v = svVoz();
    if (v){ u.voice = v; u.lang = v.lang; } else u.lang = "es-AR";
    u.rate = +svPref().vel || 0.95; u.volume = 1;
    u.onerror = e => { if (e && e.error && e.error !== "interrupted" && e.error !== "canceled") toast("No se pudo leer en voz alta. Revisá el volumen del dispositivo."); };
    speechSynthesis.speak(u);
    return true;
  } catch (e) { registrarError("svLeer", e, "aviso"); return false; }
}
function svPitido(largo){
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ac = new C(), o = ac.createOscillator(), g = ac.createGain();
    o.type = "square"; o.frequency.value = largo ? 880 : 660; g.gain.value = 0.25;
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (largo ? 0.9 : 0.35));
    o.onended = () => ac.close();
  } catch (e) { logSilencioso(e); }
}
/* ---------- la clase escrita ---------- */
/* Lo que se escribe para el docente, dicho al curso */
const SV_VERBOS = Object.assign({}, {resuelven:"resuelvan", completan:"completen", responden:"respondan", leen:"lean", releen:"relean", escriben:"escriban", dibujan:"dibujen", analizan:"analicen", calculan:"calculen", comparan:"comparen", observan:"observen", explican:"expliquen", identifican:"identifiquen", clasifican:"clasifiquen", elaboran:"elaboren", registran:"registren", describen:"describan", buscan:"busquen", anotan:"anoten", arman:"armen", construyen:"construyan", grafican:"grafiquen", justifican:"justifiquen", ordenan:"ordenen", relacionan:"relacionen", investigan:"investiguen", subrayan:"subrayen", marcan:"marquen", definen:"definan", reconocen:"reconozcan", proponen:"propongan", predicen:"predigan", anticipan:"anticipen", formulan:"formulen", representan:"representen", interpretan:"interpreten", aplican:"apliquen", realizan:"realicen", corrigen:"corrijan", diseñan:"diseñen", copian:"copien", unen:"unan", estiman:"estimen", miden:"midan", trabajan:"trabajen", debaten:"debatan", argumentan:"argumenten", discuten:"discutan", conversan:"conversen", miran:"miren", suman:"sumen", usan:"usen", eligen:"elijan", revisan:"revisen", verifican:"verifiquen", comprueban:"comprueben", presentan:"presenten", preparan:"preparen", exploran:"exploren", recorren:"recorran", votan:"voten", retoman:"retomen", contrastan:"contrasten", intercambian:"intercambien", redactan:"redacten", producen:"produzcan", escuchan:"escuchen", practican:"practiquen", juegan:"jueguen", experimentan:"experimenten", sacan:"saquen", toman:"tomen", hacen:"hagan", forman:"formen", plantean:"planteen", ubican:"ubiquen", señalan:"señalen", agrupan:"agrupen", simulan:"simulen", reflexionan:"reflexionen", comparten:"compartan"});
const SV_NOMBRES = [["lectura guiada", "Lean"], ["lectura e interpretación", "Lean e interpreten"], ["lectura", "Lean"], ["relectura", "Relean"], ["resolución", "Resuelvan"], ["elaboración", "Elaboren"], ["análisis", "Analicen"], ["identificación", "Identifiquen"], ["localización", "Localicen"], ["redacción conjunta", "Redacten entre todos"], ["redacción", "Redacten"], ["registro en la carpeta", "Anoten en la carpeta"], ["registro", "Registren"], ["construcción", "Construyan"], ["comparación", "Comparen"], ["observación", "Observen"], ["clasificación", "Clasifiquen"], ["práctica guiada", "Practiquen"], ["práctica", "Practiquen"], ["puesta en común", "Compartan con el curso"], ["socialización", "Compartan con el curso"], ["presentación oral", "Presenten"], ["investigación", "Investiguen"], ["búsqueda", "Busquen"], ["representación", "Representen"], ["corrección conjunta", "Corrijan entre todos"], ["revisión", "Revisen"], ["cálculo", "Calculen"], ["medición", "Midan"]];
const SV_L = "a-záéíóúüñ";
const svMayus = s => s.replace(new RegExp(`^([¿¡«"(]*)([${SV_L}])`), (m, a, b) => a + b.toUpperCase());
function svFrase(s){ /* una oración */
  let x = s.trim(); if (!x) return "";
  x = x.replace(/^(los|las) estudiantes\s+/i, "").replace(/^cada estudiante\s+/i, "Cada uno ");
  if (/^(Cada uno|Algun[oa]s) /.test(x)) return x;
  for (const [n, v] of SV_NOMBRES){
    const m = new RegExp(`^${n}\\s+(?:de(l)?|sobre)\\s+(.+)$`, "i").exec(x);
    if (m){ x = `${v} ${m[1] ? "el " : ""}${m[2].replace(/ y de (?=(un|una|los|las|la) )/, " y ")}`; break; }
  }
  x = x.replace(/^Lectura voluntaria de .*$/, "Quienes quieran leen en voz alta lo que escribieron").replace(/^Lectura o escucha de /, "Lean o escuchen ").replace(/^Puesta en común y corrección de /, "Compartan y corrijan ").replace(/^Esquema de síntesis en el pizarrón/, "Copien el esquema de síntesis del pizarrón").replace(/^Guía de preguntas/, "Respondan la guía de preguntas").replace(/^Actividades de /, "Resuelvan las actividades de ").replace(/ y discusión de resultados/, " y discutan los resultados").replace(/después, revisión entre pares con/, "después, intercámbienlo con otra persona y revísenlo con");
  x = x.replace(/^Trabajo (en |con |de a )/, "Trabajen $1").replace(/^Producción escrita breve\b( a partir de)?/, (m, a) => "Escriban un texto breve" + (a || "")).replace(/^Diálogo en parejas/, "Armen un diálogo en parejas").replace(/^(Para la salida|Ticket de salida)(:| con)\s*/i, "Antes de salir, escriban: ");
  x = x.replace(new RegExp(`(^|[\\s,;:(])(que |qué |cómo |donde |dónde |si |quienes |los |las |lo |la )?([${SV_L}]+n)(?=[\\s,.;:)]|$)`, "gi"), (m, a, b, c) => {
    const v = SV_VERBOS[c.toLowerCase()]; if (!v) return m;
    if (b && /^(que|qué|cómo|donde|dónde|si|quienes) $/i.test(b)) return m;
    if (b){ /* «lo comparan» pasa a «compárenlo» */
      const t = v.replace(/([aeiou])([^aeiou]*[aeiou][^aeiou]*)$/, (q, d, e) => ({a:"á", e:"é", i:"í", o:"ó", u:"ú"})[d] + e); return a + (/^[A-ZÁÉÍÓÚ]/.test(b) ? svMayus(t) : t) + b.trim().toLowerCase();
    }
    return a + (/^[A-ZÁÉÍÓÚ]/.test(c) ? svMayus(v) : v);
  });
  return svMayus(x);
}
const SV_PRESENTA = /\bse (plantea|muestra|presenta|lleva|lee|proyecta|analiza|comparan? dos)|\bse pregunta|docente (pregunta|plantea|presenta|muestra)|conexi[oó]n con la actualidad|aplicaci[oó]n a la actualidad|^preguntas? (para|de)\b|^pregunta:/i;
const SV_SOLO = /\bdocente\b|\bse (registran|anotan|recuperan|formaliza|sistematiza|recupera|explica|ubica)\b|^(explicaci[oó]n|exposici[oó]n|presentaci[oó]n|comentarios) |^preguntas para recuperar|^warm-up/i;
/* {t, doc}: el texto para el curso; doc dice que es algo que hace el docente y de entrada no se muestra */
function svConsigna(o){
  let x = String(o).replace(/\s*\((conflicto cognitivo|metacognici[oó]n|andamiaje|evaluaci[oó]n formativa|trabajo entre pares)\)/gi, "").replace(/\s+/g, " ").trim();
  let m;
  if (/^Fórmulas? (que se escriben|para el problema)/.test(x)) return {t:x.replace(/^Fórmulas que se escriben[^:]*:/, "Copien estas fórmulas en la carpeta:").replace(/^Fórmula para el problema:/, "Fórmula que van a necesitar:").replace(/^Fórmulas para el problema:/, "Fórmulas que van a necesitar:"), doc:false};
  if (/^Se retoman las hipótesis iniciales/.test(x)) return {t:"Vuelvan a lo que anotaron al empezar. ¿Qué cambiarían ahora?", doc:false};
  if ((m = /^Se vuelve a la pregunta de actualidad \(«(.+?)»\)/.exec(x))) return {t:`${m[1]}\nRespondan con lo que aprendieron y comparen con lo que dijeron al empezar.`, doc:false};
  if ((m = /^Se arma entre todos la síntesis para la carpeta\. Lo que tiene que quedar escrito: (.+)$/.exec(x))) return {t:`Copien la síntesis en la carpeta:\n${m[1]}`, doc:false};
  if ((m = /^Se (arma|construye|redacta|elabora) entre todos (.+)$/.exec(x))) return {t:`${{arma:"Armen", construye:"Construyan", redacta:"Redacten", elabora:"Elaboren"}[m[1]]} entre todos ${m[2]}`, doc:false};
  if (/^Problema breve de salida/.test(x)) return {t:"Cada uno resuelve el problema de salida.", doc:false};
  if ((m = /^Con «(.+?)» de Lapacho \((.+?)\) (.+)$/.exec(x))) x = `Con la simulación de la pantalla (${m[2]}) ${m[3]}`;
  /* una presentación con una pregunta: queda la pregunta y lo que tienen que hacer */
  if (SV_PRESENTA.test(x) && /¿/.test(x)){
    const L = [], resto = []; let r = x;
    r = r.replace(/«([^«»]*(?:«[^»]*»[^«»]*)*)»/g, (q, a) => { if (/[¿?]/.test(a) || a.length > 90) { L.push(a.length > 90 && !/¿/.test(a) ? `«${a}»` : a); return "."; } return q; });
    if (!L.some(a => /¿/.test(a))) (r.match(/¿[^?]+\?/g) || []).forEach(a => L.push(svMayus(a)));
    r.split(/[.?!]\s+/).forEach(f => { if (/^Cada (estudiante|uno|grupo)\b|^(En (grupos|parejas)|Anotan|Responden|Escriben)\b/.test(f.trim())) resto.push(svFrase(f)); });
    if (L.length) return {t:[...L, ...resto.map(f => svPunto(f))].join("\n"), doc:false};
  }
  const F = x.replace(/([.!?»])\s+(?=[A-ZÁÉÍÓÚ¿«])/g, "$1\n").split("\n"), si = F.filter(f => !SV_SOLO.test(f.replace(/«[^»]*»/g, "")));
  if (!si.length) return {t:x, doc:true};
  let t = si.map(svFrase).join(" ");
  if ((m = /^([^«]{0,220}:)\s*«(.+)»$/.exec(t))) t = `${m[1]}\n${m[2]}`;
  return {t, doc:/^se [a-záéíóú]+n?\b/i.test(t)};
}
const svPunto = t => /[.?!:»]$/.test(t) ? t : t + ".";
/* Los renglones de una planificación guardada o abierta: una clase, la clase n o la semana n */
function svRenglones(d, n){
  const v = (d && d.v) || {}, de = (mom, txt) => itemsLista(txt || "").map(x => ({mom, t:lbSinVineta(String(x)).trim()})).filter(x => x.t.length > 2);
  if (d.modo === "secuencia") return de("", v[`sc${n}_a`]);
  if (d.modo === "proyecto"){ const f = etapasSemanas(+v.semanas || 6).findIndex(([a, b]) => n >= a && n <= b); return f > -1 ? de("", v[ETAPAS[f].id]) : []; }
  if (d.modo === "anual") return [];
  return [...de("Inicio", v.inicio), ...de("Desarrollo", v.desarrollo), ...de("Cierre", v.cierre)];
}
/* De dónde sale la clase: la del modo aula, las de hoy según el horario y la planificación abierta */
function svOpciones(){
  const L = [], lib = libLeer(), ya = new Set(), una = (k, e, d, n, c, rot, est) => {
    if (!d || !d.v || !svRenglones(d, n).length || ya.has(k)) return; ya.add(k);
    const s = d.modo === "secuencia" ? d.v[`sc${n}_t`] || `clase ${n}` : d.modo === "proyecto" ? `${d.v.nombre || d.v.tema || "proyecto"}, semana ${n}` : d.v.tema || "sin tema";
    L.push({k, d, n, c, materia:d.v.materia || (c && c.materia) || "", tema:s, rot:rot ? `${rot}: ${s}` : s, est:est || ""});
  };
  try {
    if (!$("aula").hidden){ const c = cursoSel(); una("aula", null, planAula(), AULA.n, c, c ? c.curso : "Esta clase", "aula"); }
    const hoy = hoyIso(), D = [];
    cursosVigentes().forEach(c => { if (ausEsClase(c, hoy)) ausHoras(c, hoy).forEach(h => D.push({c, h})); });
    D.sort((a, b) => String(a.h.ini).localeCompare(String(b.h.ini)));
    const E = D.length ? ramaEstados(D) : [];
    D.forEach(({c, h}, i) => {
      const p = lsemPlan(c, hoy, lib.filter(e => e.data && (c.planes || []).includes(e.id))), e = p && lib.find(q => q.id === p.id); if (!e) return;
      const n = +((/(\d+) de/.exec(p.d) || [])[1] || 1); una(`h|${c.id}|${e.id}|${n}`, e, e.data, n, c, `${c.curso}, ${h.ini}`, E[i] && E[i].e);
    });
    if (!state.example){
      const d = foto(), N = d.modo === "secuencia" ? +d.v.nclases || 5 : d.modo === "proyecto" ? +d.v.semanas || 6 : 1, c = cursosVigentes().find(q => norm(q.curso || "") === norm(d.v.curso || "") && (!d.v.materia || q.materia === d.v.materia));
      for (let n = 1; n <= N; n++) una(`a|${n}`, null, d, n, c, d.modo === "secuencia" ? `Clase ${n}` : "", "");
    }
  } catch (e) { logSilencioso(e); }
  return L;
}
function svPlan(){
  const L = svOpciones(); if (!L.length) return null;
  return L.find(o => o.k === SV.op) || L.find(o => o.est === "aula") || L.find(o => o.est === "ya") || L.find(o => o.est === "prox") || L.find(o => o.k.startsWith("a|")) || L[0];
}
function svPasos(todas){
  const P = svPlan(); if (!P) return [];
  /* el resultado para el docente no va, y las fórmulas quedan juntas, con lo que significa cada letra */
  const L = []; let f = null;
  svRenglones(P.d, P.n).forEach(({mom, t}) => {
    if (/^Resultado para controlar/i.test(t)) return;
    if (/^\$[^$]+\$[.;]?$/.test(t)){ if (f) f.o += "\n" + t; else L.push(f = {mom, o:t}); return; }
    if (f && /^Donde /.test(t)){ f.o += "\n" + t; f = null; return; }
    const p = {mom, o:t}; L.push(p); f = /^Fórmulas? .*:$/.test(t) ? p : null;
  });
  return L.map((p, i) => {
    const [a, ...r] = p.o.split("\n"), c = svConsigna(a), aut = [...c.t.split("\n"), ...r].map(q => /\$[.;]?$/.test(q) ? q : svPunto(q)).join("\n"), no = norm(p.o);
    const doc = c.doc, ver = p.o in SV.vis ? SV.vis[p.o] : !doc, cam = SV_CAMBIOS.find(([re]) => re.test(no));
    return {i, mom:p.mom, o:p.o, t:SV.ed[p.o] || aut, doc, ver, cam:cam ? cam[1] : "", ed:!!SV.ed[p.o]};
  }).filter(p => todas || p.ver);
}
/* Lo que se lee en voz alta: las fórmulas se miran, no se leen */
const svHablado = t => String(t || "").replace(/\$[^$]+\$/g, "").split("\n").filter(x => !/^\s*[;.]?\s*$/.test(x)).join(". ").replace(/([.?!:;])\. /g, "$1 ").replace(/[«»]/g, "").replace(/\s+/g, " ").trim() + (/\$[^$]+\$/.test(t) ? " La fórmula está en la pantalla." : "");
/* ---------- pantalla grande ---------- */
function svGrandeDlg(){
  let d = $("sv-grande"); if (d) return d;
  document.body.insertAdjacentHTML("beforeend", `<dialog class="sv-grande" id="sv-grande" aria-labelledby="sv-g-t">
    <div class="sv-g-in"><div class="sv-g-cab"><p id="sv-g-n"></p><p class="sv-g-reloj" id="sv-g-reloj" role="timer" hidden></p></div><div class="sv-g-t" id="sv-g-t" aria-live="polite"></div>
      <div class="sv-g-esc" id="sv-g-esc" hidden><label class="sr-only" for="sv-g-tx">Escribí: se ve mientras tipeás</label><input id="sv-g-tx" maxlength="240" autocomplete="off" placeholder="Escribí: se ve mientras tipeás"><button type="button" class="btn btn-primary" id="sv-g-ok">Listo</button></div>
      <div class="sv-g-tim" id="sv-g-tim" role="group" aria-label="Dar tiempo" hidden>${[1, 3, 5, 10, 15].map(m => `<button type="button" class="btn" data-svmin="${m}">${m} min</button>`).join("")}<button type="button" class="btn" id="sv-g-mas" hidden>Sumar 1 min</button><button type="button" class="btn" id="sv-g-par" hidden>Parar el reloj</button></div>
      <div class="sv-g-bar"><button type="button" class="btn btn-primary" id="sv-g-volver" hidden>Volver a la consigna</button><button type="button" class="btn" id="sv-g-ant">Anterior</button><button type="button" class="btn" id="sv-g-sig">Siguiente</button><button type="button" class="btn" id="sv-g-leer">Leer en voz alta</button><button type="button" class="btn" id="sv-g-escb">Escribir</button><button type="button" class="btn" id="sv-g-timb" aria-expanded="false" aria-controls="sv-g-tim">Dar tiempo</button>
        <button type="button" class="btn sv-alto" id="sv-g-alto">¡ALTO!</button><button type="button" class="btn" id="sv-g-cerrar">Cerrar</button></div></div></dialog>`);
  d = $("sv-grande");
  const leer = () => { const G = SV.grande; if (G) svLeer(svHablado(G.L[G.i])); };
  $("sv-g-ant").addEventListener("click", () => svMover(-1));
  $("sv-g-sig").addEventListener("click", () => svMover(1));
  $("sv-g-leer").addEventListener("click", leer);
  $("sv-g-alto").addEventListener("click", () => svAlto());
  $("sv-g-cerrar").addEventListener("click", () => d.close());
  $("sv-g-volver").addEventListener("click", svVolver);
  $("sv-g-escb").addEventListener("click", svEscribir);
  $("sv-g-ok").addEventListener("click", svListo);
  $("sv-g-tx").addEventListener("input", e => { const G = SV.grande; if (!G || !G.esc) return; G.L[0] = e.target.value; svTexto(); });
  $("sv-g-timb").addEventListener("click", () => { $("sv-g-tim").hidden = !$("sv-g-tim").hidden; svPintarReloj(); svAjustar(); });
  $("sv-g-par").addEventListener("click", () => { svParar(); $("sv-g-timb").focus(); });
  $("sv-g-mas").addEventListener("click", () => { SV.fin = Math.max(SV.fin, Date.now()) + 60000; svAndar(); });
  d.querySelectorAll("[data-svmin]").forEach(b => b.addEventListener("click", () => { svTimer(+b.dataset.svmin); $("sv-g-tim").hidden = true; svPintarReloj(); svAjustar(); $("sv-g-timb").focus(); }));
  d.addEventListener("keydown", e => {
    if (e.target.id === "sv-g-tx"){ if (e.key === "Enter"){ e.preventDefault(); svListo(); } return; }
    if (["ArrowRight", "PageDown"].includes(e.key)){ e.preventDefault(); svMover(1); } /* los controles de presentaciones mandan PageDown y PageUp */
    else if (["ArrowLeft", "PageUp"].includes(e.key)){ e.preventDefault(); svMover(-1); }
    else if (e.key === " " && !e.target.closest("button")){ e.preventDefault(); leer(); }
  });
  d.addEventListener("cancel", e => { if (SV.grande && SV.grande.prev){ e.preventDefault(); svVolver(); } });
  d.addEventListener("close", () => { svCallar(); d.classList.remove("alto"); SV.grande = null; if ($("aula").hidden) pantallaEncendida(false); svPintarReloj(); if (!($("sinvoz") && $("sinvoz").open)) svParar(); });
  window.addEventListener("resize", svAjustar);
  try { new MutationObserver(svAjustar).observe($("sv-g-t"), {childList:true, subtree:true}); } catch (e) { logSilencioso(e); }
  return d;
}
const svCallar = () => { try { if (svTTS()) speechSynthesis.cancel(); } catch (e) { logSilencioso(e); } };
/* La letra más grande que entra */
function svAjustar(){
  const T = $("sv-g-t"), d = $("sv-grande"); if (!T || !d || !d.open) return;
  let n = Math.min(104, Math.max(34, d.clientWidth * 0.085)); T.style.fontSize = n + "px";
  for (let k = 0; k < 40 && n > 18 && (T.scrollHeight > T.clientHeight + 1 || T.scrollWidth > T.clientWidth + 1); k++){ n *= 0.93; T.style.fontSize = n + "px"; }
}
function svTexto(){
  const G = SV.grande; if (!G) return;
  const L = String(G.L[G.i] || "").split("\n");
  $("sv-g-t").innerHTML = L.map(x => `<p${/^Donde /.test(x) ? ' class="sv-g-ch"' : ""}>${esc(x)}</p>`).join("");
  svAjustar();
}
function svPintarGrande(){
  const G = SV.grande; if (!G) return;
  const varias = G.L.length > 1, alto = !!G.alto;
  $("sv-grande").classList.toggle("alto", alto);
  svTexto();
  $("sv-g-n").textContent = varias ? `${G.titulo ? G.titulo + " " : ""}${G.i + 1} de ${G.L.length}` : (G.titulo || "");
  $("sv-g-ant").hidden = $("sv-g-sig").hidden = !varias;
  $("sv-g-ant").disabled = G.i === 0; $("sv-g-sig").disabled = G.i >= G.L.length - 1;
  $("sv-g-leer").hidden = !svTTS() || !!G.esc; $("sv-g-alto").hidden = alto; $("sv-g-escb").hidden = !!G.esc || alto; $("sv-g-timb").hidden = alto || !!G.esc;
  $("sv-g-volver").hidden = !G.prev || !!G.esc; if (G.prev) $("sv-g-volver").textContent = G.prev.L.length > 1 ? "Volver a la consigna" : "Volver a lo anterior";
  $("sv-g-esc").hidden = !G.esc; if (alto || G.esc) $("sv-g-tim").hidden = true;
  svPintarReloj(); svAjustar();
}
function svFoco(){ const b = ["sv-g-volver", "sv-g-sig", "sv-g-ant", "sv-g-leer", "sv-g-cerrar"].map($).find(x => !x.hidden && !x.disabled); if (b) b.focus(); }
function svGrande(L, i, titulo, mas){
  if (!L.length) return;
  SV.grande = {L:L.slice(), i:i || 0, titulo:titulo || "", ...(mas || {})};
  const d = svGrandeDlg();
  if (!d.open){ $("sv-g-tim").hidden = true; if (d.showModal) d.showModal(); else d.setAttribute("open", ""); pantallaEncendida(true); }
  svPintarGrande(); svFoco();
}
/* «¡ALTO!» y lo escrito en el momento se muestran encima: después se vuelve a la misma consigna */
const svAntes = () => { const G = SV.grande; return $("sv-grande") && $("sv-grande").open && G ? (G.alto || G.esc || G.suelto ? G.prev : G) : null; };
function svVolver(){ const G = SV.grande; if (!G || !G.prev) return; svCallar(); SV.grande = G.prev; svPintarGrande(); svFoco(); }
function svMover(n){ const G = SV.grande; if (!G || G.L.length < 2) return; svCallar(); G.i = Math.max(0, Math.min(G.L.length - 1, G.i + n)); svPintarGrande(); if (document.activeElement === document.body || document.activeElement.disabled) svFoco(); }
function svAlto(){ svGrande([SV_ALTO], 0, "", {alto:true, prev:svAntes()}); svPitido(true); svLeer(SV_ALTO); }
function svEscribir(){ const p = svAntes(); svGrande([""], 0, "", {esc:true, prev:p}); $("sv-g-tx").value = ""; $("sv-g-tx").focus(); }
function svListo(){ const G = SV.grande; if (!G) return; if (!String(G.L[0]).trim()){ if (G.prev) svVolver(); else $("sv-grande").close(); return; } G.esc = false; G.suelto = true; svPintarGrande(); svFoco(); }
/* ---------- reloj ---------- */
/* Sigue andando si se cierra la pantalla grande, para poder escribir otra cosa mientras trabajan */
function svPintarReloj(){
  const s = Math.max(0, Math.ceil((SV.fin - Date.now()) / 1000)), hay = SV.fin > 0, t = !hay ? "" : s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "¡Tiempo!";
  const R = $("sv-g-reloj"); if (R){ const c = R.hidden === hay; R.hidden = !hay; R.textContent = t; R.classList.toggle("fin", hay && !s); $("sv-g-par").hidden = !hay; $("sv-g-mas").hidden = !hay; $("sv-g-timb").textContent = hay ? "Reloj" : "Dar tiempo"; $("sv-g-timb").setAttribute("aria-expanded", String(!$("sv-g-tim").hidden)); if (c) svAjustar(); }
  const M = $("sv-m-reloj"); if (M){ M.hidden = !hay; const b = M.querySelector("b"); if (b.textContent !== t) b.textContent = t; }
}
function svAndar(){
  clearInterval(SV.timer);
  SV.timer = setInterval(() => { svPintarReloj(); if (Date.now() >= SV.fin){ clearInterval(SV.timer); svPitido(false); } }, 250);
  svPintarReloj();
}
function svTimer(min){ SV.fin = Date.now() + min * 60000; svAndar(); }
function svParar(){ clearInterval(SV.timer); SV.fin = 0; svPintarReloj(); }
/* ---------- ventana principal ---------- */
function svDlg(){
  let d = $("sinvoz"); if (d) return d;
  $("app").insertAdjacentHTML("beforeend", `<dialog class="lib sinvozdlg" id="sinvoz" aria-labelledby="sinvoz-t"><div class="lib-in">
    <div class="lib-head"><h2 id="sinvoz-t">Clase sin voz</h2><button type="button" class="linkbtn" data-cerrar="sinvoz">Cerrar</button></div>
    <div class="seg tabs" role="group" aria-label="Sección" id="sv-tabs">${[["tarjetas", "Decir algo"], ["clase", "La clase"], ["senales", "Señales"], ["salud", "Tu voz"]].map(([k, t]) => `<button type="button" data-svtab="${k}" aria-pressed="false">${t}</button>`).join("")}</div>
    <div id="sv-panel"></div>
    <div class="sv-pie"><p id="sv-m-reloj" hidden>Reloj: <b></b> <button type="button" class="linkbtn" data-sv="parar">Parar</button></p><button type="button" class="btn sv-alto" data-sv="alto">¡ALTO! Todos quietos</button></div>
  </div></dialog>`);
  d = $("sinvoz");
  d.addEventListener("close", () => { $("app").appendChild($("toast")); svCallar(); svParar(); });
  return d;
}
/* Si hay algo que contraindica dar clase, se dice en todas las pestañas */
const svAlerta = () => SV.triage && SV.triage.a === "si" ? `<div class="sv-alerta"><b>Hoy no des clase: consultá.</b> Con dificultad para respirar o tragar, dolor fuerte o fiebre, lo indicado es ir al médico y pedir licencia por enfermedad.</div>` : "";
function svHtmlTarjetas(){
  const G = svFrases(), P = svPref(), voces = svVoces(); if (!G.some(g => g[0] === SV.gr)) SV.gr = G[0][0];
  const L = G.find(g => g[0] === SV.gr)[1], mias = SV.gr === "Mis frases", tts = svTTS();
  const vozCfg = !tts ? `<p class="hint">Este navegador no puede leer en voz alta: las frases se muestran en grande.</p>` : `<details class="tra-abre sv-cfg"><summary><b>La voz que lee</b><small>${voces.length ? "Cambiar la voz o la velocidad" : "No hay una voz en español instalada"}</small></summary><div class="sv-cu">${voces.length ? `<div class="cur-bar"><label>Voz <select id="sv-voz">${voces.map(v => `<option value="${esc(v.name)}"${svVoz() && svVoz().name === v.name ? " selected" : ""}>${esc(v.name)} (${esc(v.lang)})${v.localService ? "" : ", con internet"}</option>`).join("")}</select></label>
        <label>Velocidad <select id="sv-vel">${[["0.8", "Lenta"], ["0.95", "Normal"], ["1.1", "Rápida"]].map(([k, t]) => `<option value="${k}"${String(P.vel || "0.95") === k ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        <button type="button" class="btn btn-sm" data-sv="probar">Probar</button></div>
        <p class="hint">Si el celular está en silencio no se escucha. En el aula conviene un parlante.</p>` : `<p class="hint">Mostrá las frases en grande, o instalá una voz en español en los ajustes del dispositivo.</p>`}</div></details>`;
  return `${svAlerta()}<div class="sv-piz"><label for="sv-libre">¿Qué querés decir?</label><textarea id="sv-libre" rows="2" maxlength="240" placeholder="Hoy terminamos el práctico 3">${esc(SV.txt)}</textarea>
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-sv="libre-grande">Mostrar en grande</button>${tts ? `<button type="button" class="btn" data-sv="libre-leer">Leer en voz alta</button>` : ""}<button type="button" class="btn" data-sv="libre-guardar">Guardar la frase</button></div></div>
    <div class="sv-gr" role="group" aria-label="Frases">${G.map(([g]) => `<button type="button" data-svgr="${esc(g)}" aria-pressed="${g === SV.gr}">${esc(g)}</button>`).join("")}</div>
    <ul class="sv-l" aria-label="${esc(SV.gr)}">${L.map((t, i) => `<li><button type="button" class="sv-fr" data-svg="${i}">${esc(t)}</button>${tts ? `<button type="button" class="linkbtn" data-svleer="${i}" aria-label="Leer en voz alta: ${esc(t)}">Leer</button>` : ""}${mias ? `<button type="button" class="linkbtn" data-svdel="${i}" aria-label="Borrar la frase: ${esc(t)}">Borrar</button>` : ""}</li>`).join("")}</ul>
    ${vozCfg}`;
}
function svHtmlClase(){
  const O = svOpciones(), S = svPlan();
  if (!S) return `${svAlerta()}<p class="lib-empty">Todavía no hay una clase para mostrar. Abrí una planificación, o cargá el horario en «Mi curso» para que aparezca la de hoy. Mientras tanto podés usar las frases de «Decir algo».</p>`;
  const P = svPasos(true), n = P.filter(p => p.ver).length; let mom = "", k = 0;
  return `${svAlerta()}${O.length > 1 ? `<p class="sv-cual"><label for="sv-op">Clase</label> <select id="sv-op">${O.map(o => `<option value="${esc(o.k)}"${o.k === S.k ? " selected" : ""}>${esc(o.rot)}</option>`).join("")}</select></p>` : `<p class="sv-cual"><b>${esc(S.rot)}</b></p>`}
    <div class="cur-bar"><button type="button" class="btn btn-primary" data-sv="clase-grande"${n ? "" : " disabled"}>Mostrar ${n === 1 ? "la consigna" : `las ${n} consignas`}</button><button type="button" class="btn" data-sv="guia-pdf">Para imprimir (PDF)</button><button type="button" class="btn" data-sv="guia-word">Word</button></div>
    <p class="hint">Está escrita para que la lean los estudiantes. Revisala antes de proyectarla: podés cambiar cualquier consigna, y tu planificación queda igual.</p>
    <ol class="sv-pasos">${P.map(p => {
      const h = p.mom && p.mom !== mom ? `<h3>${esc(mom = p.mom)}</h3>` : "", x = p.ver ? ++k : 0, ab = SV.abre === p.o;
      return `<li class="${p.ver ? "" : "no"}">${h}<div class="sv-c">${p.ver ? `<span class="sv-num" aria-hidden="true">${x}</span>` : ""}<div>
        ${ab ? `<label class="sr-only" for="sv-ed">Texto de la consigna</label><textarea id="sv-ed" rows="4">${esc(p.t)}</textarea><div class="sv-ops"><button type="button" class="btn btn-sm btn-primary" data-svok="${p.i}">Guardar</button><button type="button" class="linkbtn" data-svcan="${p.i}">Cancelar</button>${p.ed ? `<button type="button" class="linkbtn" data-svori="${p.i}">Volver al texto de antes</button>` : ""}</div>`
        : `<div class="sv-tx">${p.t.split("\n").map(l => `<p>${esc(l)}</p>`).join("")}</div>
        ${p.cam ? `<p class="sv-cam"><b>Sin voz:</b> ${esc(p.cam)}</p>` : ""}
        <div class="sv-ops">${p.ver ? `<button type="button" class="linkbtn" data-svpaso="${p.i}" aria-label="Mostrar la consigna ${x}">Mostrar</button>` : `<span>La hacés vos: no se muestra</span>`}<button type="button" class="linkbtn" data-sved="${p.i}" aria-label="Cambiar: ${esc(p.t.slice(0, 40))}">Cambiar</button><button type="button" class="linkbtn" data-svver="${p.i}" aria-label="${p.ver ? "No mostrar" : "Mostrar también"}: ${esc(p.t.slice(0, 40))}">${p.ver ? "No mostrar" : "Mostrar también"}</button></div>`}</div></div></li>`; }).join("")}</ol>`;
}
const svCurso = () => { const S = svPlan(); return (S && S.c) || (typeof cursoSel === "function" ? cursoSel() : null); };
/* Los roles con el nombre de quien le tocó en el sorteo */
function svRoles(){ const c = svCurso(), R = SV.rol; return SV_ROLES.map(([r, d], i) => [r, d, R && c && R.cid === c.id ? R.L[i] || "" : ""]); }
function svHtmlSenales(){
  const c = svCurso(), al = c ? alumnosActivos(c) : [], R = svRoles(), sor = R.some(r => r[2]);
  const li = (L, k) => L.map(([s, d, q], i) => `<li><button type="button" class="sv-fr" data-sv${k}="${i}"><b>${esc(s)}</b>${q ? `<span class="sv-q">${esc(q)}</span>` : ""}<small>${esc(d)}</small></button></li>`).join("");
  return `${svAlerta()}<p class="hint">Mostralas al empezar y que alguien las lea en voz alta. Si el curso elige alguna señal, mejor.</p>
    <div class="sv-dos"><section><h3>Señales</h3><div class="cur-bar"><button type="button" class="btn btn-primary" data-sv="senales-grande">Mostrar de a una</button></div><ul class="sv-l">${li(SV_SENALES, "sen")}</ul></section>
    <section><h3>Roles</h3><div class="cur-bar"><button type="button" class="btn btn-primary" data-sv="roles-grande">${sor ? "Mostrar quién hace qué" : "Mostrar los roles"}</button>${al.length >= SV_ROLES.length ? `<button type="button" class="btn" data-sv="sortear">${sor ? "Sortear de nuevo" : `Sortear en ${esc(c.curso || "el curso")}`}</button>` : ""}</div><ul class="sv-l" id="sv-sorteo">${li(R, "rol")}</ul></section></div>`;
}
function svHtmlSalud(){
  const T = SV.triage || {}, lista = L => `<ul class="sv-li">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const preg = (k, t) => `<div class="sv-preg"><p>${t}</p><div class="seg" role="group" aria-label="${esc(t)}"><button type="button" data-svq="${k}:si" aria-pressed="${T[k] === "si"}">Sí</button><button type="button" data-svq="${k}:no" aria-pressed="${T[k] === "no"}">No</button></div></div>`;
  const falta = `<div class="cur-bar"><button type="button" class="btn" data-svir="btn-ausencia">Dejar actividades para el curso</button><button type="button" class="btn" data-svir="btn-licalc">Ver licencias</button></div>`;
  const r = T.a === "si" ? svAlerta() + falta
    : T.b === "si" ? `<div class="sv-aviso"><b>Pedí turno con otorrino.</b> Si la voz no mejora en dos semanas hay que consultar, y a las cuatro semanas sin mejora corresponde una laringoscopía (guía AAO-HNS 2018).${T.a === "no" ? " Mientras tanto podés dar la clase cuidando la voz." : ""}</div>`
    : T.a === "no" && T.b === "no" ? `<div class="sv-ok">Podés dar la clase cuidando la voz. Empezá por <button type="button" class="linkbtn" data-svtab="senales">las señales</button> y seguí con <button type="button" class="linkbtn" data-svtab="clase">la clase escrita</button>.</div>` : "";
  return `<h3 class="sv-h">¿Conviene que des clase hoy?</h3>${preg("a", "¿Te cuesta respirar o tragar, tenés dolor fuerte o fiebre?")}${preg("b", "¿Hace más de dos semanas que tenés la voz tomada?")}<div aria-live="polite">${r}</div>
    ${htmlTraAbre("Durante la clase", "Ni gritar ni susurrar", lista(["No susurres ni grites: las dos cosas fuerzan la voz. Si tenés que hablar, hacelo suave y poco; mejor, escribilo.", "Tomá agua seguido y hacé pausas sin hablar.", "Pedí que un estudiante sea la «voz de la clase» y lea cada consigna.", "Elegí actividades donde hablen los estudiantes: de a pares, estaciones, votación con tarjetas."]))}
    ${htmlTraAbre("Cuándo consultar", "Ya, a las dos semanas y a las cuatro", lista(["Ya, sin esperar: dificultad para respirar o tragar, dolor fuerte, tos con sangre o un bulto en el cuello.", "Si la voz no mejora en dos semanas: turno con otorrino.", "Si a las cuatro semanas sigue igual: corresponde una laringoscopía (guía AAO-HNS 2018).", "No tomes antibióticos sin indicación médica: la misma guía desaconseja darlos de rutina por la disfonía."]))}
    ${htmlTraAbre("Si faltás por enfermedad", "Presentarte en el SeSOP el primer día, con el certificado", lista(["Presentate en el Servicio de Salud Ocupacional (SeSOP) el primer día de la inasistencia, con el certificado.", "Si no podés ir: gestioná el código de inasistencia en la web del SeSOP o pedí médico a domicilio al <a href=\"tel:03814216009\">0381 421-6009</a>.", "El certificado tiene que ser original (no se aceptan fotocopias) y llevar membrete, el diagnóstico o su código, los días de reposo en números y letras, tu DNI y la matrícula del médico, entre otros datos que pide el SeSOP."]) + `<p class="hint">Fuente: <a href="https://www.sesop.gov.ar/novedadesweb/index" target="_blank" rel="noopener">SeSOP, Gobierno de Tucumán</a> (consultado el 21/11/2026). Revisá la lista completa de requisitos antes de ir.</p>` + (T.a === "si" ? "" : falta))}
    ${htmlTraAbre("La licencia en Tucumán", "Hasta 30 días corridos por año, con goce de haberes", lista(["Enfermedad de corto tratamiento: hasta 30 días corridos por año, seguidos o no, con goce íntegro de haberes (Decreto 505/14 MGEyJ de 1996, art. 10 inc. a).", "Avisá a la escuela dentro de las dos primeras horas y presentate en Inspección Médica el mismo día (arts. 54 y 55).", "Si la disfonía se repite, Junta Médica puede indicar un cambio de funciones de hasta dos años (art. 15); el trámite usa el formulario F534.", "La disfonía y los nódulos de las cuerdas vocales de los docentes están en el listado nacional de enfermedades profesionales (Decreto 658/96)."]) + `<p class="hint">Confirmá los detalles con Recursos Humanos o con tu gremio: los artículos se leyeron sobre el texto escaneado del registro oficial.</p>`)}
    ${htmlTraAbre("Fuentes", "", lista(SV_FUENTES.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`)))}`;
}
function svPintar(foco){
  const P = $("sv-panel"); if (!P) return;
  document.querySelectorAll("#sv-tabs [data-svtab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.svtab === SV.tab)));
  const ab = [...P.querySelectorAll("details[open]>summary>b")].map(b => b.textContent);
  P.innerHTML = {tarjetas:svHtmlTarjetas, clase:svHtmlClase, senales:svHtmlSenales, salud:svHtmlSalud}[SV.tab]();
  P.querySelectorAll("details>summary>b").forEach(b => { if (ab.includes(b.textContent)) b.closest("details").open = true; });
  svPintarReloj();
  if (foco){ const n = $("sinvoz").querySelector(foco); if (n) n.focus({preventScroll:true}); }
}
function abrirSinVoz(tab){
  const d = svDlg(), aula = !$("aula").hidden;
  if (!d.open){ SV.op = ""; SV.abre = ""; }
  SV.tab = ({inicio:"salud"})[tab] || tab || (aula ? "clase" : "tarjetas");
  svPintar();
  d.appendChild($("toast"));
  if (!d.open){ if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  const h = d.querySelector(".lib-head h2"); if (h){ h.tabIndex = -1; h.focus({preventScroll:true}); }
}
function modeloSinVoz(){
  const P = svPasos(), S = svPlan() || {}, c = svCurso(), v = (S.d && S.d.v) || {}, R = svRoles(), sor = R.some(r => r[2]);
  return {inst:v.institucion || (c && c.escuela) || "", titulo:"Consignas de la clase", subtitulo:S.tema || "", faltaSub:"Tema",
    datos:[["Espacio curricular", S.materia ? nombreMateria(S.materia) : ""], ["Curso", (c && c.curso) || v.curso || ""], ["Docente", v.docente || ""]].filter(x => x[1]),
    secs:[
      {h:"Hoy no tengo voz", body:"La clase sigue igual: todo está escrito. Lean cada consigna en voz alta y trabajen en grupo. Antes de preguntarme, pregúntenle a tres compañeros. Las dudas que queden van al «estacionamiento de dudas» del pizarrón."},
      /* cada consigna en su renglón y no en una tabla: así las fórmulas salen dibujadas */
      ...[...new Set(P.map(p => p.mom))].map(m => ({h:m || "Consignas", sub:P.map((p, i) => ({p, i})).filter(x => x.p.mom === m).map(({p, i}) => ({h:`Consigna ${i + 1}`, body:p.t}))})),
      {h:"Señales", tableOnly:true, table:{head:["Señal", "Qué significa"], w:[3000, 6070], rows:SV_SENALES}},
      {h:"Roles", tableOnly:true, table:sor ? {head:["Rol", "Le toca a", "Qué hace"], w:[2000, 2600, 4470], rows:R.map(([r, d, q]) => [r, q, d])} : {head:["Rol", "Qué hace"], w:[3000, 6070], rows:R.map(([r, d]) => [r, d])}}
    ]};
}
function init84(){
  try {
    const b = $("btn-sinvoz"); if (b) b.addEventListener("click", () => abrirSinVoz());
    if (svTTS() && window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", () => { const a = document.activeElement; if ($("sinvoz") && $("sinvoz").open && SV.tab === "tarjetas" && !(a && a.closest("#sv-panel"))) svPintar(); });
    const frases = () => svFrases().find(g => g[0] === SV.gr)[1], paso = i => svPasos(true)[+i];
    const clase = o => { const P = svPasos(); svGrande(P.map((x, i) => `${i + 1}. ${x.t}`), Math.max(0, P.findIndex(x => x.o === o)), "Consigna"); };
    const senal = i => svGrande(SV_SENALES.map(([s, d]) => `${s}\n${d}`), i, "Señal"), rol = i => svGrande(svRoles().map(([r, d, q]) => `${r}${q ? `: ${q}` : ""}\n${d}`), i, "Rol");
    document.addEventListener("click", e => {
      const t = e.target, en = s => t.closest(s);
      if (en("#sinvoz [data-cerrar]")){ cerrarDialogo("sinvoz"); return; }
      if (!en("#sinvoz")) return;
      const tab = en("[data-svtab]"); if (tab){ SV.tab = tab.dataset.svtab; svPintar(`#sv-tabs [data-svtab="${SV.tab}"]`); return; }
      const ir = en("[data-svir]"); if (ir){ cerrarDialogo("sinvoz"); $(ir.dataset.svir).click(); return; }
      const q = en("[data-svq]"); if (q){ const [k, v] = q.dataset.svq.split(":"); SV.triage = {...(SV.triage || {}), [k]:v}; svPintar(`[data-svq="${q.dataset.svq}"]`); return; }
      const gr = en("[data-svgr]"); if (gr){ SV.gr = gr.dataset.svgr; svPintar(`[data-svgr="${CSS.escape(SV.gr)}"]`); return; }
      const g = en("[data-svg]"); if (g){ svGrande([frases()[+g.dataset.svg]], 0, ""); return; }
      const l = en("[data-svleer]"); if (l){ svLeer(frases()[+l.dataset.svleer]); return; }
      const del = en("[data-svdel]"); if (del){ const A = svPropias(), i = +del.dataset.svdel; svPrefSet("propias", A.filter((x, j) => j !== i)); svPintar(A.length > 1 ? `[data-svdel="${Math.min(i, A.length - 2)}"]` : "[data-svgr]"); toast("Se borró la frase.", {label:"Deshacer", fn:() => { svPrefSet("propias", A); SV.gr = "Mis frases"; svPintar(); }}); return; }
      const se = en("[data-svsen]"); if (se){ senal(+se.dataset.svsen); return; }
      const ro = en("[data-svrol]"); if (ro){ rol(+ro.dataset.svrol); return; }
      const p = en("[data-svpaso]"); if (p){ clase(paso(p.dataset.svpaso).o); return; }
      const ed = en("[data-sved]"); if (ed){ SV.abre = paso(ed.dataset.sved).o; svPintar("#sv-ed"); return; }
      const ve = en("[data-svver]"); if (ve){ const x = paso(ve.dataset.svver); SV.vis[x.o] = !x.ver; svPintar(`[data-svver="${x.i}"]`); return; }
      const fin = en("[data-svok],[data-svcan],[data-svori]"); if (fin){
        const i = fin.dataset.svok || fin.dataset.svcan || fin.dataset.svori, x = paso(i), n = $("sv-ed").value.trim();
        if (fin.dataset.svori) delete SV.ed[x.o]; else if (fin.dataset.svok){ if (!n){ toast("Escribí la consigna, o tocá «No mostrar»."); return; } if (n !== x.t){ SV.ed[x.o] = n; SV.vis[x.o] = true; } }
        SV.abre = ""; svPintar(`[data-sved="${i}"]`); return; }
      const a = en("[data-sv]"); if (!a) return;
      const libre = () => { const x = SV.txt.trim(); if (!x){ toast("Escribí algo primero."); $("sv-libre").focus(); } return x; };
      const guia = f => bajarDoc(modeloSinVoz(), `clase-sin-voz-${slug((svPlan() || {}).tema || "clase")}`, f, "Guía de la clase descargada.");
      switch (a.dataset.sv){
        case "alto": svAlto(); break;
        case "parar": svParar(); break;
        case "probar": svLeer("Silencio, por favor. Miren la pantalla."); break;
        case "libre-grande": { const x = libre(); if (x) svGrande([x], 0, ""); break; }
        case "libre-leer": { const x = libre(); if (x) svLeer(x); break; }
        case "libre-guardar": { const x = libre(); if (!x) break; const L = svPropias(); if (L.includes(x)){ toast("Esa frase ya está guardada."); break; } if (L.length >= 30){ toast("Primero borrá alguna: entran 30 frases."); break; } svPrefSet("propias", [x, ...L]); SV.gr = "Mis frases"; svPintar('[data-sv="libre-guardar"]'); toast("La frase quedó en «Mis frases»."); break; }
        case "clase-grande": clase(); break;
        case "senales-grande": senal(0); break;
        case "roles-grande": rol(0); break;
        case "guia-word": guia("docx"); break;
        case "guia-pdf": guia("pdf"); break;
        case "sortear": { const c = svCurso(); if (!c) break; const hoy = (c.asis || {})[hoyIso()] || {}, al = alumnosActivos(c).filter(x => hoy[x.id] !== "A"); if (al.length < SV_ROLES.length){ toast("No alcanzan los presentes para los cinco roles."); break; } for (let i = al.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [al[i], al[j]] = [al[j], al[i]]; }
          SV.rol = {cid:c.id, L:al.slice(0, SV_ROLES.length).map(x => x.n)}; svPintar('[data-sv="sortear"]'); break; }
      }
    });
    document.addEventListener("input", e => { if (e.target.id === "sv-libre") SV.txt = e.target.value; });
    document.addEventListener("keydown", e => { if (e.target.id === "sv-libre" && e.key === "Enter" && !e.shiftKey && !e.isComposing){ e.preventDefault(); if (SV.txt.trim()) svGrande([SV.txt.trim()], 0, ""); } });
    document.addEventListener("change", e => {
      if (e.target.id === "sv-voz") svPrefSet("voz", e.target.value);
      if (e.target.id === "sv-vel") svPrefSet("vel", e.target.value);
      if (e.target.id === "sv-op"){ SV.op = e.target.value; SV.abre = ""; svPintar("#sv-op"); }
    });
  } catch (e) { registrarError("init84", e, "aviso"); }
}
CT_RUTAS.push({id:"sinvoz", t:"Clase sin voz", d:"Cómo dar la clase si estás disfónico o afónico, y cuándo pedir licencia.", a:ctBtn("btn-sinvoz"), p:[[/sin voz|\bafon\w*|disfon\w*|perdi la voz|me quede sin voz|no tengo voz|ronquera|laringitis|no puedo hablar/, 8]]});

