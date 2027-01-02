/* ============================================================
   Versión 43.1: cursos nuevos que suman puntaje
   ============================================================ */
/* Cada curso del catálogo puede llevar alta (fecha en que se sumó al catálogo, AAAA-MM-DD)
   y cierre (último día de inscripción). La tarea diaria que revisa los cursos los completa. */
function capVistoDesde(){
  const v = leerPref().capVisto;
  if (v) return v;
  const d = new Date(); d.setDate(d.getDate() - 14); return isoDe(d);
}
function capAvisosOn(){ return leerPref().capAvisos !== false; }
function capCursoSirve(c){
  if (!c || c.web || c.est === "cerrada") return false;
  if (c.cierre && c.cierre < hoyIso()) return false;
  const ev = evaluarCurso({infod:c.infod, web:c.web, res:c.res, horas:c.horas, areas:c.area, txt:""});
  if (ev.suma === false || ev.duda) return false;
  const rel = relacionCurso(c.area, `${c.n} ${c.dest}`);
  return !rel || rel.k !== "baja";
}
/* Ids del catálogo que este dispositivo ya conoce: sirve para los cursos que llegan sin fecha de alta */
function capIdsConocidos(){ const v = leerPref().capIds; return Array.isArray(v) ? v : null; }
function capEsNuevo(c, desde, ids){
  if (c.alta) return c.alta > desde;
  return !!ids && !ids.includes(c.id);
}
function capNuevos(desde, ids){
  const d = desde || capVistoDesde(), I = ids === undefined ? capIdsConocidos() : ids, anot = new Set(capInt().map(x => x.cat).filter(Boolean));
  return CAPAC.filter(c => capEsNuevo(c, d, I) && !anot.has(c.id) && capCursoSirve(c))
    .sort((a, b) => (b.alta || "").localeCompare(a.alta || ""));
}
function capPtsTexto(c){
  if (c.infod && c.horas){ const p = puntosInfod(+c.horas); return p != null ? `${ptcFmt(p)} puntos` : ""; }
  return c.infod ? "suma según las horas" : "puntaje a confirmar";
}
function avisosCapacNuevos(){
  if (!capAvisosOn()) return [];
  const L = capNuevos();
  if (!L.length) return [];
  const c = L[0], hasta = c.cierre ? ` Inscripción hasta el ${dm(fechaDe(c.cierre))}.` : "";
  const t = L.length === 1
    ? `Salió un curso que te suma: «${c.n}» (${c.inst}, ${capPtsTexto(c)}).${hasta}`
    : `Hay ${L.length} cursos nuevos que te suman, entre ellos «${c.n}» (${c.inst}).${hasta}`;
  return [{f:c.cierre || hoyIso(), t, act:"capnuevo"}];
}
/* Cursos del catálogo marcados «Me interesa» antes de que tuvieran fecha de cierre */
function avisosCapacCat(){
  const hoy = hoyIso(), d = new Date(); d.setDate(d.getDate() + 3); const d3 = isoDe(d);
  return capInt().filter(x => x.estado === "interesa" && !x.cierre && x.cat).map(x => ({x, c:CAPAC.find(c => c.id === x.cat)}))
    .filter(o => o.c && o.c.cierre && o.c.cierre >= hoy && o.c.cierre <= d3).slice(0, 2)
    .map(o => ({f:o.c.cierre, t:`Cierra el ${dm(fechaDe(o.c.cierre))} la inscripción al curso «${o.x.n}».`, act:"capac"}));
}
function avisosCapac(){ return [...avisosCapacBase(), ...avisosCapacCat(), ...avisosCapacNuevos()]; }
function htmlCapAvisos(){
  return `<div class="cp-avisos"><label class="cp-ck"><input type="checkbox" data-capavisos${capAvisosOn() ? " checked" : ""}> Avisarme en «Tu día» cuando salga un curso que me sume</label>
    <p class="hint">El catálogo sale de lo que publican el INFoD, el Ministerio, la UNT y los gremios. Lapacho no te inscribe: eso lo hacés vos en el enlace de cada curso.</p></div>`;
}
function renderCapac(){
  if (CP.tab === "buscar" && CP.visto0 === undefined){ CP.visto0 = capVistoDesde(); CP.ids0 = capIdsConocidos(); }
  renderCapacBase();
  if (CP.tab !== "buscar") return;
  const P = $("cp-panel"), f = P && P.querySelector("#cp-av");
  if (f) f.innerHTML = htmlCapAvisos();
  const hoy = hoyIso();
  if ((leerPref().capVisto || "") < hoy) prefSet("capVisto", hoy);
  capMarcarConocidos();
}
function abrirCapac(tab){
  CP.visto0 = undefined; CP.ids0 = undefined;
  abrirCapacBase(tab);
}
function bindCapNuevos(){
  const D = $("capac"); if (!D) return;
  D.addEventListener("change", e => {
    const t = e.target.closest("[data-capavisos]"); if (!t) return;
    prefSet("capAvisos", t.checked);
    toast(t.checked ? "Te vamos a avisar en «Tu día» cuando salga un curso que te sume." : "Listo: no te avisamos de cursos nuevos.");
    try { renderTuDia(); } catch (err) { logSilencioso(err); }
  });
}
/* Los avisos de «Tu día» de capacitaciones abrían Mi curso: ahora abren el catálogo o «Mis cursos» */
function bindCapTuDia(){
  document.addEventListener("click", async e => {
    const b = e.target.closest('[data-tdact="capac"], [data-tdact="capnuevo"]'); if (!b) return;
    e.stopImmediatePropagation();
    if (!(await exigirPIN())) return;
    abrirCapac(b.dataset.tdact === "capnuevo" ? "buscar" : "mios");
  }, true);
}
function capMarcarConocidos(){
  const ids = CAPAC.map(c => c.id), v = capIdsConocidos() || [];
  if (ids.some(id => !v.includes(id))) prefSet("capIds", [...new Set([...v, ...ids])]);
}
function init53(){
  /* La primera vez, todo lo que ya está en el catálogo cuenta como conocido (avisan solo los que tienen alta reciente) */
  if (!capIdsConocidos()) capMarcarConocidos();
  bindCapNuevos(); bindCapTuDia();
}

/* ============================================================
   Versión 44: auditoría integral (31/10/2026)
   Módulos de esta versión, en este orden:
     1. Normativa del puntaje: fuentes, vigencia y estado de validación
     2. Puntaje de capacitaciones sin reglas que no se pudieron verificar
     3. Cargos: escenarios orientativos en lugar de porcentajes
     4. Privacidad: IA sin datos de estudiantes y con consentimiento
     5. Google Drive: la copia completa se sube cifrada
     6. Persistencia: base IndexedDB versionada con escritura inmediata
     7. Copias: selección por módulo, versiones diarias y detalle de lo que se reemplaza
     8. Accesibilidad: foco al cerrar ventanas y aviso de versión nueva
     9. Inicio organizado por tareas
    10. Motor pedagógico: observaciones explicadas, Bloom, DUA por actividad y ABP
    11. NAP: por qué se sugiere cada uno y de qué documento sale
   ============================================================ */

/* ---------- 1. Normativa del puntaje ----------
   Regla de esta versión: Lapacho no aplica reglas de puntaje que no pudo verificar en una fuente oficial.
   Las que solo se conocen por la prensa se muestran como referencia y quedan «a verificar». */
const NORMA_REVISION = "2026-11-09";
const NORMAS_PUNTAJE = [
  {id:"292", n:"Decreto N.º 292/5 (MEd) de 2026", que:"Escala de valoración de títulos, antecedentes y actualización docente para el ingreso al sistema educativo. Según el decreto, se aplica «a partir de la próxima convocatoria».", estado:"oficial",
    fuente:"El Ministerio de Educación la publica como escala vigente en el sitio de padrones (13/02/2026, Boletín Oficial del 26/02/2026). El PDF está escaneado y no pudimos leer sus valores.",
    url:"https://padrones.educaciontuc.gov.ar/2020/DECRETO_292.pdf",
    uso:"Es la escala vigente, pero Lapacho no tiene cargados sus anexos: el valor de cada curso se toma del certificado o de la resolución que lo aprueba."},
  {id:"2925", n:"Decreto N.º 2925/5 (MEd) de 2009", que:"Escala de valoración de títulos y antecedentes usada hasta la convocatoria 2025.", estado:"sin-efecto",
    fuente:"Quedó sin efecto con el Decreto 292/5 (MEd) de 2026, según su publicación en el Boletín Oficial. Un decreto de julio de 2026 (1569/5) todavía lo menciona: si tu padrón es anterior a 2026, se puntuó con esta escala.",
    url:"https://padrones.educaciontuc.gov.ar/2020/grilla.pdf",
    uso:"Solo como referencia para padrones anteriores a 2026."},
  {id:"3128", n:"Decreto N.º 3128/5 (MEd) de 2025", que:"Cambios en la valoración de capacitaciones (cursos de menos de 40 horas, de otras provincias y certificaciones anteriores a abril de 2024), según la prensa.", estado:"sin-efecto",
    fuente:"Quedó sin efecto con el Decreto 292/5 (MEd) de 2026. Su contenido solo se conoció por una nota periodística (La Izquierda Diario, 30/10/2025).",
    url:"https://www.laizquierdadiario.com/Un-nuevo-ataque-a-los-docentes-tucumanos-el-decreto-3128-y-la-ofensiva-del-Ministerio-de-Educacion",
    uso:"Lapacho no aplica sus reglas."},
  {id:"1741", n:"Res. N.º 1741/5 (MEd) de 2026", que:"Valoración de los cursos de INFoD según la carga horaria.", estado:"secundaria",
    fuente:"Tabla publicada por Monterizos (28/07/2026), que la atribuye a esa resolución. No encontramos el texto oficial.",
    url:"https://monterizos.com.ar/e/junta-de-clasificacion/",
    uso:"Los puntos de INFoD se muestran como estimados, separados de los que figuran en un certificado o una resolución."}
];
const NORMA_ESTADO = {oficial:["Fuente oficial", "ok"], secundaria:["Fuente periodística", "sec"], "sin-verificar":["No verificada", "nv"], "sin-efecto":["Sin efecto", "nv"]};
function htmlNormativaPuntaje(abierto){
  return `<div class="nrm-box" role="note"><p class="nrm-t"><b>Pendiente de validación normativa.</b> Los valores son orientativos hasta contar con el texto oficial de la escala vigente. El puntaje que vale es el que fija la Junta de Clasificación.</p>
    <details class="cur-sub"${abierto ? " open" : ""}><summary>Normas que usa este módulo y su estado</summary><ul class="nrm-l">${NORMAS_PUNTAJE.map(n => `<li><div class="nrm-c"><b>${esc(n.n)}</b><span class="nrm-e ${NORMA_ESTADO[n.estado][1]}">${NORMA_ESTADO[n.estado][0]}</span></div>
      <p>${esc(n.que)}</p><p class="hint">${esc(n.fuente)} <a href="${esc(n.url)}" target="_blank" rel="noopener">Ver la fuente</a>.</p><p class="hint"><b>Cómo lo usa Lapacho:</b> ${esc(n.uso)}</p></li>`).join("")}</ul>
      <p class="hint">Fecha de consulta: ${esc(fechaCortaIso(NORMA_REVISION))}. Si tenés el texto oficial de una norma posterior, consultalo en la Junta de Clasificación antes de reclamar un puntaje.</p></details></div>`;
}

/* ---------- 2. Puntaje de capacitaciones ---------- */
const PTC_ET = {suma:["Según certificado", "si"], est:["Estimado", "est"], conf:["A confirmar", "conf"], duda:["A verificar", "duda"], no:["No suma", "no"]};
const PTC_DUDA = "El Decreto 3128 (2025), que según la prensa dejaba sin puntaje estos cursos, quedó sin efecto con el Decreto 292/5 de 2026. No pudimos leer cómo los valora la escala nueva: Lapacho no lo descuenta. Confirmalo en la Junta de Clasificación.";
function ptcEval(x){
  const horas = +x.horas || 0, man = numPts(x.puntaje), infod = ptcEsInfod(x);
  if (man != null) return {estado:"suma", pts:man, como:"El puntaje que cargaste, tomado del certificado o de la resolución."};
  if (infod){
    if (!horas) return {estado:"conf", pts:null, como:"Es de INFoD: el valor depende de las horas. Cargalas en Mi legajo."};
    const p = puntosInfod(horas);
    if (p == null) return {estado:"conf", pts:null, como:`Tiene ${horas} horas, por debajo del primer tramo de la tabla publicada para INFoD (20 horas). Confirmá en la Junta si suma.`};
    return {estado:"est", pts:p, como:`INFoD, ${horas} horas: ${ptcFmt(p)} puntos según la tabla publicada en 2026 y atribuida a la Res. 1741/5 (MEd). Es una estimación hasta tener el texto oficial.`};
  }
  if (x.ambito === "fuera") return {estado:"duda", pts:null, como:`Dictado fuera de Tucumán. ${PTC_DUDA}`};
  if (horas && horas < 40 && (!x.fecha || x.fecha >= "2004-01-01")) return {estado:"duda", pts:null, como:`Tiene ${horas} horas. ${PTC_DUDA}`};
  if (!String(x.norma || "").trim()) return {estado:"conf", pts:null, como:"Falta la resolución del Ministerio de Educación de Tucumán. Sin resolución, en general no suma: si la tiene, cargala en Mi legajo."};
  return {estado:"conf", pts:null, como:"Tiene resolución, pero el valor depende de la escala vigente (Decreto 292/5 de 2026), que Lapacho no tiene cargada. Si el certificado o la resolución dice el puntaje, cargalo en Mi legajo."};
}
function ptcResumen(){
  const C = ptcCursos().map(x => ({x, e:ptcEval(x)}));
  const r = {C, conf:0, est:0, nConf:0, nNo:0, nDuda:0};
  C.forEach(({e}) => { if (e.estado === "suma") r.conf += e.pts; else if (e.estado === "est") r.est += e.pts; else if (e.estado === "conf") r.nConf++; else if (e.estado === "duda") r.nDuda++; else r.nNo++; });
  r.conf = Math.round(r.conf * 100) / 100; r.est = Math.round(r.est * 100) / 100; r.total = Math.round((r.conf + r.est) * 100) / 100;
  return r;
}
function htmlPuntajeCursos(){
  if (leerPref().pin && !pinOk) return `<p class="hint">Tus capacitaciones están en Mi legajo, protegido con PIN.</p><div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-ptc="pin">Desbloquear con el PIN</button></div>`;
  const R = ptcResumen();
  const reglas = `<details class="cur-sub"><summary>Cómo se calcula</summary><ul class="cp-reglas">
      <li><b>Según certificado:</b> el puntaje que cargaste del certificado o de la resolución. Es el dato más firme.</li>
      <li><b>Estimado:</b> cursos de INFoD, con la tabla publicada en 2026 (de 1,50 puntos para 20 a 35 horas a 6,30 para una especialización de 400 horas).</li>
      <li><b>A confirmar:</b> cursos con resolución del Ministerio cuyo valor depende de la escala vigente, que Lapacho no tiene cargada.</li>
      <li><b>A verificar:</b> cursos de menos de 40 horas o de otra provincia. Una nota periodística dice que dejaron de sumar, pero no encontramos la norma oficial. No se descuentan.</li>
      <li>Este total es solo de capacitaciones. Tu puntaje docente también suma el título, la antigüedad, el concepto y otros antecedentes, y la Junta aplica los topes que fije la escala.</li>
      <li>Cuando se publique el padrón provisorio, compará tu puntaje en el período de tacha y, si no coincide, reclamá con tus certificados.</li></ul></details>`;
  if (!R.C.length) return `${htmlNormativaPuntaje(false)}<p class="hint">Cargá tus capacitaciones en «Mi legajo › Capacitaciones» (nombre, institución, horas, fecha y resolución) y acá ves cómo se valora cada una.</p><div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-ptc="legajo">Cargar en Mi legajo</button></div>${reglas}`;
  return `${htmlNormativaPuntaje(false)}<div class="ptc-tot"><div><b>${ptcFmt(R.conf)}</b><span>según certificado</span></div><div><b>${ptcFmt(R.est)}</b><span>estimados</span></div><div><b>${R.nConf}</b><span>a confirmar</span></div><div><b>${R.nDuda}</b><span>a verificar</span></div>${R.nNo ? `<div><b>${R.nNo}</b><span>no suman</span></div>` : ""}</div>
    <p class="hint">${R.est ? `Con los estimados, ${ptcFmt(R.total)} puntos por capacitaciones. ` : ""}Los estimados y los cursos a verificar dependen de normas que no pudimos validar: tomalos como orientación.</p>
    <ul class="cp-list ptc-l">${R.C.map(({x, e}) => `<li class="cp-item"><div class="cp-top"><b>${esc(x.nombre || "Curso sin nombre")}</b><span class="cp-pts ${PTC_ET[e.estado][1]}">${e.pts != null && e.estado !== "no" ? `${ptcFmt(e.pts)} · ` : ""}${PTC_ET[e.estado][0]}</span></div>
        <div class="cp-meta">${esc([x.inst, x.horas ? `${x.horas} horas` : "", x.fecha ? fechaCortaIso(x.fecha) : "", x.norma ? `Res. ${x.norma}` : ""].filter(Boolean).join(" · "))}</div>
        <p class="ptc-como">${esc(e.como)}</p>
        ${x.origen === "legajo" ? `<div class="ptc-sel"><label class="sr-only" for="ptca-${esc(x.id)}">Dónde se dictó</label><select id="ptca-${esc(x.id)}" data-ptcamb="${esc(x.id)}">${PTC_AMB.map(([v, l]) => `<option value="${v}"${(x.ambito || "") === v ? " selected" : ""}>${l}</option>`).join("")}</select>
          <label class="sr-only" for="ptct-${esc(x.id)}">Tipo de certificación</label><select id="ptct-${esc(x.id)}" data-ptctipo="${esc(x.id)}">${PTC_TIPOS.map(([v, l]) => `<option value="${v}"${(x.tipo || "eval") === v ? " selected" : ""}>${l}</option>`).join("")}</select></div>` : `<p class="hint">Está en «Mis cursos»: pasalo a Mi legajo para completar los datos.</p>`}</li>`).join("")}</ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-ptc="word">Descargar para la Junta</button><button type="button" class="btn btn-sm" data-ptc="legajo">Editar en Mi legajo</button></div>
    ${reglas}`;
}
function modeloPuntajeCursos(){
  const R = ptcResumen();
  return {inst:val("docente") || "Documento personal", titulo:"Mis capacitaciones y su puntaje", subtitulo:"Para revisar el puntaje en la Junta de Clasificación", faltaSub:"", datos:[["Docente", val("docente")], ["Fecha", fechaCortaIso(hoyIso())]].filter(d => d[1]),
    secs:[
      {h:"Detalle", tableOnly:true, table:{head:["Curso", "Institución", "Horas", "Resolución", "Fecha", "Puntos", "Estado"], w:[2500, 1500, 700, 1100, 1100, 800, 1370], rows:R.C.map(({x, e}) => [x.nombre || "", x.inst || "", x.horas ? String(x.horas) : "", x.norma || "", x.fecha ? fechaCortaIso(x.fecha) : "", e.pts != null && e.estado !== "no" ? ptcFmt(e.pts) : "", PTC_ET[e.estado][0]])}},
      {h:"Resumen", body:`Según certificado o resolución: ${ptcFmt(R.conf)} puntos.\nEstimados (INFoD, tabla publicada en 2026): ${ptcFmt(R.est)} puntos.\nCursos a confirmar: ${R.nConf}. Cursos a verificar: ${R.nDuda}.${R.nNo ? ` Cursos que no suman: ${R.nNo}.` : ""}`},
      {h:"Cómo se calculó cada uno", body:R.C.map(({x, e}) => `- ${x.nombre || "Curso"}: ${e.como}`).join("\n")},
      {h:"Normas y fuentes", body:NORMAS_PUNTAJE.map(n => `- ${n.n} (${NORMA_ESTADO[n.estado][0].toLowerCase()}): ${n.fuente}`).join("\n") + `\nFecha de consulta: ${fechaCortaIso(NORMA_REVISION)}.`},
      {h:"Para tener en cuenta", body:"- Es una estimación orientativa, pendiente de validación normativa. El puntaje oficial lo fija la Junta de Clasificación con la escala vigente.\n- Llevá los certificados originales y sus copias. En el período de tacha del padrón provisorio podés revisar tu puntaje y reclamar ante la Junta."}
    ], firmas:null};
}
function htmlReglasPuntaje(){
  return `<details class="cur-sub"><summary>Qué cursos suman puntaje en Tucumán</summary><ul class="cp-reglas">
    <li>En general, tiene que tener <b>resolución del Ministerio de Educación de Tucumán</b> («Res. N.º …/5 (MEd)»), salvo los cursos de INFoD.</li>
    <li><b>INFoD</b>: según la tabla publicada en 2026 (atribuida a la Res. 1741/5 MEd), 20 a 35 horas, 1,50 puntos; 36 a 50, 2,30; 51 a 120, 2,62; 121 a 199, 3,10; actualización académica de 200 horas, 3,90; especialización de 400 horas, 6,30. Son estimados.</li>
    <li>Una nota periodística informó que el <b>Decreto 3128 (2025)</b> dejó sin puntaje los cursos de <b>menos de 40 horas</b> y los de <b>otras provincias</b>. Ese decreto quedó sin efecto con el Decreto 292/5 de 2026, y no pudimos leer cómo los valora la escala nueva: esos cursos figuran «a verificar».</li>
    <li>Los <b>webinarios</b> no tienen resolución y no otorgan puntaje.</li>
    <li>El puntaje vale en el nivel o la modalidad en la que concursás.</li></ul>
    ${htmlNormativaPuntaje(false)}</details>`;
}
function evaluarCurso(o){
  const motivos = [], horas = +o.horas || 0;
  let suma = null, pts = null, duda = false;
  if (o.web){ suma = false; motivos.push("Los webinarios, charlas y conversatorios no tienen resolución del Ministerio y no otorgan puntaje."); }
  else if (o.infod){
    if (!horas){ suma = true; motivos.push("Es de INFoD: suma según la carga horaria. Cargá las horas para ver la estimación."); }
    else if (horas < 20){ suma = null; motivos.push(`Tiene ${horas} horas, por debajo del primer tramo de la tabla publicada para INFoD (20 horas). Confirmá en la Junta si suma.`); }
    else { suma = true; pts = puntosInfod(horas); motivos.push(`Curso de INFoD de ${horas} horas: ${coma(pts)} puntos estimados, según la tabla publicada en 2026 (Res. 1741/5 MEd, sin texto oficial verificado).`); }
  } else {
    if (!o.res){ suma = false; motivos.push("No figura una resolución del Ministerio de Educación de Tucumán («Res. N.º …/5 (MEd)»). Sin resolución, en general no suma: preguntá a quien lo dicta si la tiene."); }
    else if (o.fuera){ suma = null; duda = true; motivos.push(`Se dicta fuera de Tucumán. ${PTC_DUDA}`); }
    else if (horas && horas < 40){ suma = null; duda = true; motivos.push(`Tiene ${horas} horas. ${PTC_DUDA}`); }
    else {
      suma = true;
      motivos.push(`Tiene la Res. ${o.res} (MEd)${horas ? ` y ${horas} horas` : ""}: suma puntaje.`);
      motivos.push("El valor exacto depende de la escala vigente (Decreto 292/5 de 2026): queda «a confirmar». Si el certificado dice el puntaje, cargalo en Mi legajo.");
    }
  }
  if (o.otroNivel) motivos.push("Parece dirigido a inicial o primaria: el puntaje vale para el nivel en el que concursás.");
  const rel = relacionCurso(o.areas, o.txt);
  return {suma, pts, motivos, rel, duda};
}

/* ---------- 3. Cargos: escenarios orientativos ----------
   No hay datos públicos de cuántos docentes se postulan a cada cargo, así que Lapacho no muestra porcentajes.
   Separa lo que cargaste, lo que registraste antes, los supuestos del modelo y el resultado. */
const ESC_CARGO = {alta:["Escenario favorable", "alta"], media:["Escenario intermedio", "media"], baja:["Escenario desfavorable", "baja"]};
function htmlChance(v, j){
  const C = chanceDe(v, j), co = cortesDe(v, j), ch = choqueConPostulaciones(v, j), out = [];
  if (C){
    const cada = Math.max(1, Math.round(1 / C.p)), E = ESC_CARGO[C.k];
    out.push(`<details class="cg-ch ${E[1]}"><summary><b>${E[0]}</b> <span>(orientativo)</span></summary>
      <dl class="esc-dl">
        <div><dt>Datos que cargaste</dt><dd>${C.a === 0 ? "Estás primero en el listado" : `${C.a} ${C.a === 1 ? "docente" : "docentes"} adelante`} en ${esc(C.materia)}; ${+v.vacantes > 1 ? `${+v.vacantes} vacantes` : "1 vacante"}.</dd></div>
        <div><dt>Datos históricos</dt><dd>${C.hist ? `${C.hist === 1 ? "Tu resultado anterior" : `Tus ${C.hist} resultados anteriores`} en cargos parecidos.` : "Todavía no registraste resultados de cargos anteriores."}${co ? ` Cortes que anotaste: ${co.l.length}.` : ""}</dd></div>
        <div><dt>Supuestos del modelo</dt><dd>Que se postule ${cada === 1 ? "casi todo el que está adelante" : `1 de cada ${cada} de los que están adelante`}${C.f.length ? `, porque ${C.f.join(", ")}` : ""}. Este supuesto no sale de datos oficiales.</dd></div>
        <div><dt>Resultado</dt><dd>${E[0]}: sirve para comparar entre cargos, no para saber si te lo van a asignar.</dd></div>
      </dl></details>`);
  }
  if (co){ const mn = Math.min(...co.l), mx = Math.max(...co.l), mio = C ? C.puntaje : NaN; out.push(`<p class="cg-corte">Corte que registraste en ${esc(v.materia)}${co.z ? ` (${esc(co.z)})` : ""}: ${mn === mx ? coma(mn) : `${coma(mn)} a ${coma(mx)}`} puntos en ${co.l.length} ${co.l.length === 1 ? "cargo" : "cargos"}.${isFinite(mio) ? ` Vos tenés ${coma(mio)}.` : ""}</p>`); }
  if (ch) out.push(`<p class="cg-sup">Se superpone con ${esc(ch.s.snap.materia || "otro cargo")} en ${esc(ch.s.snap.escOficial || ch.s.snap.escuela || "")}${ch.mas ? `, que tiene más horas (${ch.s.snap.horas})` : ""}, al que también te postulaste. Si te asignan este primero, quizás no puedas tomar el otro.</p>`);
  return out.join("");
}
/* Esperar un mes: solo con al menos seis meses de datos cargados, y como escenario */
function textoEsperar(p, meses){
  if (meses < 6) return `Con ${meses} ${meses === 1 ? "mes" : "meses"} de datos todavía no se puede estimar si conviene esperar un cargo más cerca. Con seis meses cargados aparece un escenario orientativo.`;
  const k = p >= 0.55 ? "es bastante probable" : p >= 0.2 ? "es posible" : "es poco probable";
  return `Escenario orientativo: según los cargos que cargaste los últimos ${meses} meses, ${k} que en un mes salga uno de tus materias más cerca. Supone que el próximo mes se parece a los anteriores.`;
}

/* ---------- 4. Privacidad: IA sin datos de estudiantes ----------
   Todo envío a Claude pasa por iaEnvolver: se quitan los datos personales (372-datos-personales.js)
   y se pide consentimiento diciendo qué se envía, a quién y para qué.
   Las imágenes no se pueden anonimizar: se pide permiso cada vez. Las funciones pedagógicas
   siguen funcionando sin IA (Ajustes › Privacidad e IA). */
GEN_ERR.cancelado = "No se envió nada a Claude.";
GEN_ERR.ia_off = "Las funciones con IA están apagadas en Ajustes › Privacidad e IA.";
function iaFinalidad(p){
  const s = norm(String(p || "").slice(0, 400));
  if (/flyer|publicacion de un curso/.test(s)) return "leer los datos del curso que aparece en la imagen";
  if (/programa de una materia/.test(s)) return "leer el programa de la materia";
  if (/planilla de calificaciones/.test(s)) return "leer los títulos de las columnas de la planilla";
  if (/capturas de la pantalla|se copio o se leyo de la pantalla/.test(s)) return "ordenar los datos de los cargos que pegaste";
  if (/actividades de una clase/.test(s)) return "proponer actividades para la clase";
  if (/consignas de una ficha/.test(s)) return "proponer consignas para la ficha";
  if (/secuencia/.test(s)) return "redactar la secuencia didáctica";
  if (/devolucion|corregir|profesor de practica/.test(s)) return "revisar y mejorar la planificación";
  if (/imagen|dibuj|svg/.test(s)) return "dibujar la imagen para la clase";
  return "la función que elegiste";
}
const IA = {resolver:null, recordar:false};
function iaDialogo(){
  let d = $("ia-cons"); if (d) return d;
  document.body.insertAdjacentHTML("beforeend", `<dialog class="lib chico" id="ia-cons" aria-labelledby="ia-cons-t"><div class="lib-in"><div class="lib-head"><h2 id="ia-cons-t">Antes de enviar a Claude</h2></div><div id="ia-cons-b"></div>
    <div class="cur-bar ia-bar"><button type="button" class="btn btn-primary" data-iac="si">Enviar</button><button type="button" class="btn" data-iac="no">No enviar</button></div></div></dialog>`);
  d = $("ia-cons");
  d.addEventListener("click", e => { const b = e.target.closest("[data-iac]"); if (!b) return; const ck = $("ia-recordar"); IA.recordar = !!(ck && ck.checked); iaCerrar(b.dataset.iac === "si"); });
  d.addEventListener("close", () => iaCerrar(false));
  return d;
}
function iaCerrar(ok){
  const r = IA.resolver; IA.resolver = null;
  if ($("ia-cons") && $("ia-cons").open) cerrarDialogo("ia-cons");
  if (r) r(ok);
}
function iaPedirPermiso(info){
  const p = leerPref();
  if (!info.imagenes && p.iaTextoOk === 1) return Promise.resolve(true);
  const d = iaDialogo();
  const quitado = [info.nombres ? `${info.nombres} ${info.nombres === 1 ? "nombre de estudiante" : "nombres de estudiantes"}` : "", info.salud ? `${info.salud} ${info.salud === 1 ? "dato de salud" : "datos de salud"}` : "", info.otros ? `${info.otros} ${info.otros === 1 ? "dato de contacto o documento" : "datos de contacto o documentos"}` : ""].filter(Boolean);
  $("ia-cons-b").innerHTML = `<dl class="esc-dl">
      <div><dt>Qué se envía</dt><dd>${info.imagenes ? `${info.imagenes} ${info.imagenes === 1 ? "imagen" : "imágenes"} y una instrucción de trabajo.` : "El texto necesario para la tarea (por ejemplo, el tema, los contenidos y las actividades)."}${quitado.length ? ` Antes de enviar se quitaron ${quitado.join(", ")}.` : " No se encontraron nombres de estudiantes ni datos de salud. Puede escaparse alguno: si escribiste sobre alguien, revisalo antes."}</dd></div>
      <div><dt>A quién</dt><dd>A Claude, el asistente de Anthropic, a través de claude.ai y con tu cuenta.</dd></div>
      <div><dt>Para qué</dt><dd>Para ${esc(info.fin)}.</dd></div></dl>
    ${info.imagenes ? `<p class="aviso-c">Las imágenes no se pueden anonimizar. Si muestran nombres, notas, fotos o datos de salud de estudiantes, recortalas antes o elegí «No enviar».</p>` : `<label class="cp-ck"><input type="checkbox" id="ia-recordar"> No volver a preguntar para textos (se puede cambiar en Ajustes › Privacidad e IA)</label>`}
    <p class="hint">Si no querés usar IA, todas las funciones pedagógicas de Lapacho siguen funcionando sin ella.</p>`;
  return new Promise(res => { IA.resolver = ok => { if (ok && IA.recordar && !info.imagenes) prefSet("iaTextoOk", 1); res(ok); }; abrirDialogo("ia-cons"); });
}
function iaPreparar(prompt, opts){
  const a = iaAnonimizar(prompt), imgs = opts && Array.isArray(opts.images) ? opts.images.length : 0;
  return {prompt:a.texto, info:{nombres:a.nombres, salud:a.salud, otros:a.otros, imagenes:imgs, fin:iaFinalidad(prompt)}};
}
function iaEnvolver(s){
  if (!s) return s;
  const guardia = async (prompt, opts) => {
    if (leerPref().iaOff) throw {code:"ia_off"};
    let P;
    try {
      if (!(await new Promise(ok => iaPreguntar(iaAnonimizar(prompt).dudas, () => ok(true), () => ok(false))))) throw {code:"cancelado"};
      P = iaPreparar(prompt, opts);
    } catch (e) { if (e && e.code === "cancelado") throw e; registrarError("datosPersonales", e); throw {code:"sin_revisar"}; }
    if (!(await iaPedirPermiso(P.info))) throw {code:"cancelado"};
    return iaReglaEnteros(P.prompt);
  };
  const f = async (prompt, opts) => s(await guardia(prompt, opts), opts);
  if (typeof s.json === "function") f.json = async (prompt, opts) => s.json(await guardia(prompt, opts), opts);
  if (typeof s.limits === "function") f.limits = (...a) => s.limits(...a);
  Object.keys(s).forEach(k => { if (!(k in f)) f[k] = s[k]; });
  f.iaGuardia = true;
  return f;
}
function htmlPrivacidadIAV90(){
  const p = leerPref();
  return `<section class="aj-sec" id="aj-ia"><h3>Privacidad e IA</h3>
    <p class="hint">Las funciones con IA solo existen dentro de Claude. Antes de cada envío, Lapacho quita los nombres de tus estudiantes, documentos, correos, teléfonos, domicilios y datos de salud, te pregunta por lo dudoso y te dice qué se envía, a quién y para qué. No reconoce todo: no escribas datos de nadie en un pedido. Las imágenes se consultan siempre.</p>
    <label class="cp-ck"><input type="checkbox" data-iapref="iaOff"${p.iaOff ? " checked" : ""}> Usar Lapacho sin IA (oculta los botones de Claude)</label>
    <label class="cp-ck"><input type="checkbox" data-iapref="iaTextoOk"${p.iaTextoOk === 1 ? " checked" : ""}${p.iaOff ? " disabled" : ""}> Enviar textos sin preguntar cada vez (los datos se quitan igual)</label>
    <p class="hint"><b>El PIN no cifra los datos.</b> Bloquea la pantalla de Lapacho en este dispositivo. Para cifrar lo guardado está «Contraseña para tus datos», en Ajustes, y las copias de seguridad también pueden llevar contraseña.</p></section>`;
}

/* ---------- 6. Persistencia: base IndexedDB «lapacho-datos» ----------
   Cada cambio que la app guarda en localStorage se escribe en el mismo momento en IndexedDB
   (transacción por lote, fuera del hilo de la interfaz). localStorage queda como copia de lectura
   rápida y compatible con las versiones anteriores: no se borra.
   Versiones de la base: 1 = datos y meta; 2 = historial de versiones diarias.
   Al arrancar: se migra todo lo que haya en localStorage, se verifica leyéndolo de vuelta y se concilia.
   Si el navegador se queda sin espacio en localStorage, el cambio igual queda en IndexedDB. */
const LDB = {nombre:"lapacho-datos", version:2, db:null, abriendo:null, cola:new Map(), prog:false, reintentos:0, error:"", ult:0, migracion:null, pend:new Set(), escrituras:0, ok:false, conc:false, mem:new Map()};
/* Mientras se recarga después de restaurar datos, esta página no escribe: tiene en memoria los anteriores */
let RECARGANDO = false;
function recargarConDatos(ms){ RECARGANDO = true; setTimeout(() => location.reload(), ms || 900); }
const LDB_CLAVES = new Set(CLAVES_RESPALDO);
const esCuota = e => !!e && (e.name === "QuotaExceededError" || e.code === 22 || /quota|exceeded/i.test(String(e.message || "")));
function ldbMigrar(db, viejo){
  if (viejo < 1){ db.createObjectStore("datos"); db.createObjectStore("meta"); }
  if (viejo < 2){ db.createObjectStore("historial", {keyPath:"id"}); }
}
function ldbAbrir(){
  if (LDB.db) return Promise.resolve(LDB.db);
  if (LDB.abriendo) return LDB.abriendo;
  LDB.abriendo = new Promise((res, rej) => {
    if (!window.indexedDB){ rej(new Error("Este navegador no tiene IndexedDB")); return; }
    let r;
    try { r = indexedDB.open(LDB.nombre, LDB.version); } catch (e) { rej(e); return; }
    r.onupgradeneeded = e => { try { ldbMigrar(r.result, e.oldVersion || 0); } catch (err) { registrarError("ldb.migrar", err); throw err; } };
    r.onsuccess = () => { LDB.db = r.result; LDB.db.onversionchange = () => { try { LDB.db.close(); } catch (e) { logSilencioso(e); } LDB.db = null; }; res(LDB.db); };
    r.onerror = () => rej(r.error || new Error("No se pudo abrir la base interna"));
    r.onblocked = () => rej(new Error("La base interna está abierta en otra pestaña con una versión anterior"));
  }).finally(() => { LDB.abriendo = null; });
  return LDB.abriendo;
}
async function ldbTx(stores, modo, fn){
  const db = await ldbAbrir();
  return new Promise((res, rej) => {
    let out;
    const tx = db.transaction(stores, modo);
    try { out = fn(tx); } catch (e) { try { tx.abort(); } catch (e2) { logSilencioso(e2); } rej(e); return; }
    tx.oncomplete = () => res(out && out.__rq ? out.__rq.result : out);
    tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error("transacción cancelada"));
  });
}
const ldbRq = rq => ({__rq:rq});
function ldbEncolar(k, v){
  LDB.cola.set(k, v);
  if (!LDB.prog){ LDB.prog = true; Promise.resolve().then(ldbVaciar); }
}
async function ldbVaciar(){
  LDB.prog = false;
  if (!LPCIF.puede()){ LDB.cola.clear(); return; } /* otra ventana activó o sacó la protección de los datos */
  if (!LDB.cola.size || !LDB.conc) return; /* primero se concilia: ahí se sabe qué quedó pendiente de la vez anterior */
  const lote = [...LDB.cola]; LDB.cola.clear();
  try {
    const t = Date.now();
    await ldbTx(["datos", "meta"], "readwrite", tx => {
      const os = tx.objectStore("datos");
      lote.forEach(([k, v]) => { if (v == null) os.delete(k); else os.put({v:LPCIF.guardar(k, v), t, n:v.length}, k); });
      tx.objectStore("meta").put([...LDB.pend], "pendLocal");
    });
    LDB.ult = t; LDB.escrituras += lote.length; LDB.error = ""; LDB.reintentos = 0; LDB.ok = true;
  } catch (e) {
    LDB.error = String((e && e.message) || e);
    registrarError("ldb.escribir", e, "aviso");
    lote.forEach(([k, v]) => { if (!LDB.cola.has(k)) LDB.cola.set(k, v); });
    if (LDB.reintentos++ < 5) setTimeout(ldbVaciar, 2000 * LDB.reintentos);
    if (LDB.pend.size && LDB.reintentos === 1) toast("No queda espacio en este dispositivo: el último cambio todavía no se guardó. Liberá espacio y descargá una copia de seguridad antes de cerrar.", {label:"Copia de seguridad", fn:() => abrirRespaldo()});
  }
}
(function ldbInterceptar(){
  try {
    const S = window.Storage && Storage.prototype; if (!S || S.setItem.ldb) return;
    const set0 = S.setItem, rem0 = S.removeItem, get0 = S.getItem;
    const esLocal = st => { try { return st === window.localStorage; } catch (e) { return false; } };
    const setItem = function(k, v){
      const clave = String(k), local = LDB_CLAVES.has(clave) && esLocal(this);
      if (local && RECARGANDO) return;
      try { set0.call(this, k, v); }
      catch (e) {
        if (local && esCuota(e)){
          LDB.pend.add(clave); ldbEncolar(clave, String(v)); ldbAvisoCuota();
          /* con la base interna andando, el cambio queda ahí y la app lo sigue leyendo desde la memoria */
          if (LDB.ok){ LDB.mem.set(clave, String(v)); return; }
        }
        throw e;
      }
      if (local){ LDB.pend.delete(clave); LDB.mem.delete(clave); ldbEncolar(clave, String(v)); }
    };
    setItem.ldb = true; S.setItem = setItem;
    S.getItem = function(k){ return LDB.mem.size && LDB.mem.has(String(k)) && esLocal(this) ? LDB.mem.get(String(k)) : get0.call(this, k); };
    S.removeItem = function(k){
      const clave = String(k), local = LDB_CLAVES.has(clave) && esLocal(this);
      if (local && RECARGANDO) return;
      rem0.call(this, k);
      if (local){ LDB.pend.delete(clave); LDB.mem.delete(clave); ldbEncolar(clave, null); }
      /* al liberarse espacio, lo que estaba solo en la base interna vuelve también al navegador */
      if (LDB.mem.size && esLocal(this)) [...LDB.mem].forEach(([c, v]) => { try { set0.call(this, c, v); LDB.mem.delete(c); LDB.pend.delete(c); ldbEncolar(c, v); } catch (e) { /* todavía no entra */ } });
    };
    S.setItem.set0 = LDB.set0 = set0;
  } catch (e) { logSilencioso(e); }
})();
let LDB_AVISO = 0;
function ldbAvisoCuota(){
  if (Date.now() - LDB_AVISO < 60000) return; LDB_AVISO = Date.now();
  setTimeout(() => { try { toast("Este navegador se quedó sin espacio para la copia rápida. El cambio quedó guardado en la base interna; descargá una copia de seguridad para tenerlo también afuera.", {label:"Copia de seguridad", fn:() => { const b = $("btn-respaldo"); if (b) b.click(); }}); } catch (e) { logSilencioso(e); } }, 0);
}
async function ldbLeerTodo(){
  return ldbTx(["datos"], "readonly", tx => {
    const os = tx.objectStore("datos"), out = {};
    const rq = os.openCursor();
    rq.onsuccess = () => { const c = rq.result; if (c){ const x = c.value; if (x && typeof x.v === "string"){ x.suelto = LPCIF.activa && LPCIF.CLAVES.includes(c.key) && !LPCIF.esCif(x.v); try { x.v = LPCIF.leer(c.key, x.v); } catch (e) { x.v = null; registrarError("ldb.leer", `${c.key}: no se pudo abrir`, "aviso"); } } out[c.key] = x; c.continue(); } };
    return out;
  });
}
const ldbMeta = k => ldbTx(["meta"], "readonly", tx => ldbRq(tx.objectStore("meta").get(k)));
const ldbMetaPut = (k, v) => ldbTx(["meta"], "readwrite", tx => { tx.objectStore("meta").put(v, k); });
async function ldbMigrarDesdeLocal(){
  const m = await ldbMeta("migracion");
  if (m && m.estado === "completa"){ LDB.migracion = m; return m; }
  const loc = datosLocales(), t = Date.now();
  await ldbTx(["datos"], "readwrite", tx => { const os = tx.objectStore("datos"); Object.entries(loc).forEach(([k, v]) => os.put({v:LPCIF.guardar(k, v), t, n:v.length}, k)); });
  const leido = await ldbLeerTodo();
  const malas = Object.keys(loc).filter(k => !leido[k] || leido[k].v !== loc[k]);
  const res = {estado:malas.length ? "incompleta" : "completa", fecha:new Date().toISOString(), claves:Object.keys(loc).length, version:LDB.version, app:LAPACHO_VERSION, fallidas:malas};
  await ldbMetaPut("migracion", res);
  LDB.migracion = res;
  if (malas.length) registrarError("ldb.migracion", `No se verificaron ${malas.length} partes: ${malas.join(", ")}`, "aviso");
  return res;
}
/* La base interna lleva su propia marca de formato: puede tener algo que no llegó al navegador. Pasa lo suyo en una sola operación,
   o da la marca si es de una versión más nueva que esta no sabe leer */
async function ldbEsquema(idb){
  const m = await ldbMeta("esquema"), de = esqDe(m);
  if (de === ESQ.n) return null;
  const antes = Object.fromEntries(Object.entries(idb).filter(([, x]) => x && typeof x.v === "string").map(([k, x]) => [k, x.v])), d = esqLlevar(antes, de), t = Date.now();
  if (!d) return m;
  await ldbTx(["datos", "meta"], "readwrite", tx => {
    const os = tx.objectStore("datos");
    Object.keys(antes).forEach(k => { if (!(k in d)){ os.delete(k); delete idb[k]; } });
    Object.keys(d).forEach(k => { if (d[k] !== antes[k]){ idb[k] = {v:d[k], t, n:d[k].length}; os.put({...idb[k], v:LPCIF.guardar(k, d[k])}, k); } });
    tx.objectStore("meta").put(esqMarcaNueva(), "esquema");
  });
  return null;
}
async function ldbConciliar(){
  const idb = await ldbLeerTodo(), masNueva = await ldbEsquema(idb), pend = new Set((await ldbMeta("pendLocal")) || []);
  let recuperadas = 0, sinEspacio = 0; const claves = [];
  for (const k of LDB_CLAVES){
    let ls = null; try { ls = localStorage.getItem(k); } catch (e) { logSilencioso(e); }
    const x = idb[k];
    if (LDB.cola.has(k) && !pend.has(k)) continue; /* ya cambió en esta sesión: vale lo nuevo */
    if (pend.has(k)) LDB.cola.delete(k);
    if (x && x.v != null && (pend.has(k) || ls == null) && x.v !== ls){
      try { LDB.set0.call(localStorage, k, x.v); /* la original: un complemento puede haber envuelto setItem */ pend.delete(k); recuperadas++; claves.push(k); }
      catch (e) { if (esCuota(e)){ sinEspacio++; LDB.pend.add(k); LDB.mem.set(k, x.v); } else logSilencioso(e); }
    } else if (ls != null && (!x || x.v !== ls || x.suelto)) ldbEncolar(k, ls);
    else pend.delete(k);
  }
  pend.forEach(k => LDB.pend.add(k));
  await ldbMetaPut("pendLocal", [...LDB.pend]);
  LDB.conc = true; ldbVaciar();
  if (masNueva && (recuperadas || sinEspacio)){ /* volvieron datos que guardó una versión más nueva: no se escribe encima */
    try { LDB.set0.call(localStorage, DATOS_VER_KEY, JSON.stringify(masNueva)); } catch (e) { logSilencioso(e); }
    activarSoloLectura(masNueva.app);
  } else await ldbMetaPut("esquema", esqMarca());
  if (recuperadas || sinEspacio){
    /* lo que la página ya había leído es anterior a lo recuperado */
    CD = null; refrescarTrasDeshacer();
    if (LDB.mem.has(STORE_KEY) || claves.includes(STORE_KEY)){ const s = load(); if (s && s.v && !saveTimer) try { state.planId = s.planId || ""; aplicar(s); } catch (e) { registrarError("ldb.plan", e, "aviso"); } }
    if (window.lpOtraVentana && window.lpOtraVentana.reconocer) window.lpOtraVentana.reconocer();
  }
  return {recuperadas, sinEspacio, claves};
}
/* Una versión por día de todos los datos (las últimas siete), para volver atrás */
async function ldbVersionDiaria(){
  const hoy = hoyIso(), d = datosLocales();
  if (!Object.keys(d).length || !LPCIF.puede()) return false;
  const ks = await ldbTx(["historial"], "readonly", tx => ldbRq(tx.objectStore("historial").getAllKeys()));
  if ((ks || []).includes(hoy)) return false;
  const fila = LPCIF.cerrarFila({id:hoy, fecha:new Date().toISOString(), app:LAPACHO_VERSION, esquema:esqAca(), datos:d, resumen:resumenDatos(d)}), viejas = (ks || []).slice().sort().slice(0, Math.max(0, (ks || []).length - 6));
  await ldbTx(["historial"], "readwrite", tx => { const os = tx.objectStore("historial"); os.put(fila); viejas.forEach(k => os.delete(k)); });
  return true;
}
async function ldbHistorial(){
  if (LPCIF.cerrada) return [];
  try { return ((await ldbTx(["historial"], "readonly", tx => ldbRq(tx.objectStore("historial").getAll()))) || []).map(LPCIF.abrirFila).sort((a, b) => b.id.localeCompare(a.id)); }
  catch (e) { logSilencioso(e); return []; }
}
async function ldbIniciar(){
  if (LPCIF.cerrada) return; /* una práctica abierta sin contraseña: no hay datos para conciliar */
  try {
    await ldbAbrir();
    /* el navegador borró lo suyo y la base interna quedó cifrada: vuelve la marca y se pide la contraseña para recuperar todo */
    if (!LPCIF.activa){ const m = LPCIF.leerMarca(JSON.stringify((await ldbMeta("cifrado")) || null)); if (m && LPCIF.puede()){ RECARGANDO = true; LPCIF.ponerMarca(m); location.reload(); return; } }
    await ldbMigrarDesdeLocal();
    const r = await ldbConciliar();
    await ldbVersionDiaria();
    LDB.ok = true;
    /* Se avisa solo si volvieron datos de trabajo (no ajustes ni la planificación en curso) y sin tapar otro aviso */
    const importantes = (r.claves || []).filter(k => !/preferencias|novedades|formato|encabezado|clases-v2/.test(k));
    const libre = !$("toast") || $("toast").hidden;
    if (importantes.length && libre) toast(`Se recuperaron ${importantes.length} ${importantes.length === 1 ? "parte" : "partes"} de tus datos desde la base interna.`, {label:"Recargar", fn:() => location.reload()});
    if (r.sinEspacio) toast("Hay cambios que solo están en la base interna porque este navegador no tiene espacio. Descargá una copia de seguridad.", {label:"Copia de seguridad", fn:() => { const b = $("btn-respaldo"); if (b) b.click(); }});
  } catch (e) { LDB.conc = true; LDB.error = String((e && e.message) || e); registrarError("ldb.iniciar", e, "aviso"); if (LDB.cola.size) ldbVaciar(); }
  if (LPCIF.falla) registrarError("cifrado", LPCIF.falla); if (LPCIF.rotas.length) registrarError("cifrado.dañado", LPCIF.rotas.join(", "));
  if (LPCIF.aviso){ toast(LPCIF.aviso); LPCIF.aviso = ""; }
  try { renderPanel(); } catch (e) { logSilencioso(e); }
}
function ldbResumenTextoV135(){
  if (LDB.error && !LDB.ok) return `Base interna: no disponible (${LDB.error}). Los datos siguen en el navegador.`;
  if (!LDB.ok) return "Base interna: preparando…";
  const m = LDB.migracion;
  return `Base interna (IndexedDB): activa${m ? `, ${m.claves} ${m.claves === 1 ? "parte migrada" : "partes migradas"}${m.estado === "completa" ? " y verificadas" : " (con partes sin verificar)"}` : ""}${LDB.ult ? `. Último guardado: ${String(new Date(LDB.ult).getHours()).padStart(2, "0")}:${String(new Date(LDB.ult).getMinutes()).padStart(2, "0")}` : ""}.`;
}

/* ---------- 7. Copias de seguridad: por módulo, versiones diarias y detalle ---------- */
const MODULOS_RESP = [
  {k:"plan", c:"Planificaciones", n:"Planificaciones y hojas", claves:["planificador-biblioteca-v1", "planificador-clases-v2", "planificador-hojas-v1", "lapacho-estados-v1", "lapacho-ia-niveles-v1"]},
  {k:"cursos", c:"Mis cursos", n:"Mis cursos: estudiantes, notas, asistencia y seguimiento", claves:["planificador-cursos-v1", "planificador-seguimiento-v1"]},
  {k:"ppi", c:"PPI", n:"PPI", claves:["planificador-ppi-v1"]},
  {k:"carrera", c:"Mi legajo y Junta", n:"Mi legajo y Junta", claves:["planificador-legajo-v1", "planificador-junta-v1"]},
  {k:"recursos", c:"Preguntas, actas, salidas y entregas", n:"Preguntas, banco de actividades, actas, salidas, entregas y egresados", claves:["planificador-banco-v1", "planificador-preguntas-v1", "planificador-actas-v1", "planificador-salidas-v1", "planificador-entregas-v1", "planificador-egresados-v1", "lapacho-votos-v1", "lapacho-cierre-v1"]},
  {k:"ajustes", c:"Ajustes", n:"Ajustes, encabezado y formato", claves:["planificador-encabezado-v1", "planificador-preferencias-v1", "planificador-formato-v1", "planificador-novedades-visto", "planificador-estilo-v1", "lapacho-sinvoz-v1"]}
];
function modulosElegidos(){
  const L = [...document.querySelectorAll("[data-respmod]")];
  return L.length ? L.filter(c => c.checked).map(c => c.dataset.respmod) : MODULOS_RESP.map(m => m.k);
}
async function armarContenidoRespaldo(conFotos){
  const c = await armarContenidoRespaldoV43(conFotos), sel = modulosElegidos();
  if (sel.length === MODULOS_RESP.length) return c;
  const claves = new Set(MODULOS_RESP.filter(m => sel.includes(m.k)).flatMap(m => m.claves));
  const datos = {}; Object.entries(c.datos).forEach(([k, v]) => { if (claves.has(k)) datos[k] = v; });
  return {datos, fotos:c.fotos.filter(f => rspFotoVa(f, sel)), modulos:sel, esquema:c.esquema};
}
function htmlModulosResp(){
  return `<fieldset class="resp-mods"><legend class="sr-only">Partes que lleva la copia</legend>${MODULOS_RESP.map(m => `<label class="cp-ck"><input type="checkbox" data-respmod="${esc(m.k)}" checked> <span>${esc(m.n)}</span></label>`).join("")}</fieldset>`;
}
async function respValidarYMostrar(c, o){
  if (o.version >= 2 && !o.cifrado){
    const ok = o.contenido ? o.integridad && o.integridad.alg === "SHA-256" && (await sha256Hex(JSON.stringify(c))) === o.integridad.valor : o.suma ? (await sha256Hex(JSON.stringify({datos:c.datos, fotos:c.fotos || []}))) === o.suma : true;
    if (!ok){ respMal("La copia está dañada o alguien la modificó. Probá con otra."); registrarError("restaurarRespaldo", "verificación de integridad fallida", "aviso"); return; }
  }
  const v = validarContenidoResp(c);
  if (!v.ok){ respMal(v.motivo); return; }
  try { v.datos = esqLlevar(v.datos, Math.max(esqDe(c), esqDe(o))); } catch (e) { registrarError("esquema.copia", e); respMal("No se pudo pasar la copia a la forma de guardar de esta versión. El archivo está bien: guardalo."); return; }
  if (!v.datos){ respMal(ESQ_NUEVA); return; }
  v.appNueva = numVersion(o.appVersion) > numVersion(LAPACHO_VERSION) ? String(numVersion(o.appVersion)) : "";
  v.mezclar = o.origen === "drive";
  const mods = Array.isArray(c.modulos) ? c.modulos.filter(k => MODULOS_RESP.some(m => m.k === k)) : null;
  v.alcance = mods && mods.length < MODULOS_RESP.length ? MODULOS_RESP.filter(m => mods.includes(m.k)).flatMap(m => m.claves) : null;
  RESP_PEND.c = v; rspVista(o);
}
/* Datos del docente que se guardan junto con los ajustes */
const PREF_DATOS = ["pruebas", "diasEsc", "calMio", "muestra", "lineas", "licHor", "nacimiento", "nombre", "tramites", "biblio", "capIds"];
/* Ajustes que son de este dispositivo y no de la copia: el PIN, la conexión con Drive y cuándo se hizo la última copia */
const PREF_EQUIPO = ["pin", "pinMin", "iosNo", "gd", "gdCfg", "persistPedido", "previasMigradas", "respaldo"];
function prefDelEquipo(txt){
  try { const a = leerPref(), b = JSON.parse(txt || "{}") || {}; PREF_EQUIPO.forEach(k => { if (k in a) b[k] = a[k]; }); return JSON.stringify(b); }
  catch (e) { logSilencioso(e); return txt; }
}
/* Deja todo exactamente como estaba. Primero libera el espacio y después escribe */
function volverDatos(antes){
  CLAVES_RESPALDO.forEach(k => { if (antes[k] !== localStorage.getItem(k)) localStorage.removeItem(k); });
  Object.entries(antes).forEach(([k, v]) => { if (localStorage.getItem(k) !== v) localStorage.setItem(k, v); });
}
function escribirDatos(d, reemplazar){
  const alc = RESP_PEND.alcance;
  if (reemplazar && (d[PREF_KEY] || !alc || alc.includes(PREF_KEY))) d = {...d, [PREF_KEY]:prefDelEquipo(d[PREF_KEY])};
  if (reemplazar) (alc || CLAVES_RESPALDO).forEach(k => { if (!(k in d) && !RESP_SUMADAS.includes(k)) localStorage.removeItem(k); });
  Object.entries(d).forEach(([k, v]) => localStorage.setItem(k, v));
}
async function respAplicar(reemplazar){
  RESP_PEND.alcance = RESP_PEND.c && RESP_PEND.c.alcance ? RESP_PEND.c.alcance : null;
  try { return await respAplicarV43(reemplazar); } finally { RESP_PEND.alcance = null; }
}
function prepararRespaldo54(){
  const D = $("respaldo"); if (!D || D.dataset.v44) return; D.dataset.v44 = "1";
  const f = $("resp-fotos"), lab = f && f.closest("label");
  if (lab) lab.insertAdjacentHTML("beforebegin", htmlModulosResp());
}

/* ---------- 8. Accesibilidad y versión nueva ---------- */
function abrirDialogo(id){
  const prev = document.activeElement, dlg = $(id);
  abrirDialogoV43(id);
  if (!dlg) return;
  if (prev && prev !== document.body && !dlg.contains(prev)) dlg._focoPrevio = prev;
  if (!dlg.dataset.focoV44){
    dlg.dataset.focoV44 = "1";
    dlg.addEventListener("close", () => {
      let p = dlg._focoPrevio; dlg._focoPrevio = null;
      const a = document.activeElement;
      /* Si el botón que la abrió quedó oculto (por ejemplo, dentro de un menú que se cerró), vuelve al botón del menú */
      if (p && p.isConnected && !p.getClientRects().length){ const m = p.closest("[role='menu'], .menu, details"); const t = m && (m.id ? document.querySelector(`[aria-controls="${CSS.escape(m.id)}"]`) : null) || (m && m.parentElement && m.parentElement.querySelector(":scope > button, :scope > summary")); p = t && t.getClientRects().length ? t : null; }
      if (p && p.isConnected && (!a || a === document.body || dlg.contains(a))) { try { p.focus({preventScroll:true}); } catch (e) { logSilencioso(e); } }
    });
  }
}
function avisoVersionNueva(){
  const p = leerPref(), v = String(LAPACHO_VERSION).split(" ")[0];
  if (p.verVista && p.verVista !== v) setTimeout(() => toast(`Lapacho se actualizó a la versión ${v}. Tus datos siguen como estaban.`, {label:"Ver novedades", fn:() => { const b = $("btn-ayuda"); if (b) b.click(); }}), 1200);
  if (p.verVista !== v) prefSet("verVista", v);
  try {
    if ("serviceWorker" in navigator && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(r => {
      if (!r) return;
      r.addEventListener("updatefound", () => { const w = r.installing; if (!w) return; w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) toast("Hay una versión nueva de Lapacho lista.", {label:"Usarla ahora", fn:() => location.reload()}); }); });
    }).catch(logSilencioso);
  } catch (e) { logSilencioso(e); }
}

/* ---------- 9. Inicio organizado por tareas ---------- */
const TAREAS_INICIO = [
  {t:"Planificar", d:"Armar, revisar y guardar", i:[["btn-nueva", "Nueva planificación"], ["btn-lib", "Mis planificaciones"], ["btn-coher", "Revisar la coherencia"], ["btn-libreto", "Desde un libreto"]]},
  {t:"Dar clase", d:"Para el aula", i:[["btn-repaso", "Repasar la clase"], ["btn-ausencia", "Cuando no estés"], ["btn-rutinas", "Rutinas de pensamiento"], ["btn-dinam", "Dinámicas"]]},
  {t:"Evaluar y acompañar", d:"Notas, seguimiento y apoyos", i:[["btn-curso", "Mi curso"], ["btn-preg", "Preguntas y pruebas"], ["btn-ppi", "PPI"], ["btn-conv", "Convivencia"]]},
  {t:"Organizar la escuela", d:"Actas, salidas y eventos", i:[["btn-actas", "Actas"], ["btn-salidas", "Salidas"], ["btn-actos", "Actos"], ["btn-feria", "Feria de ciencias"]]},
  {t:"Mi carrera", d:"Cargos, cursos y legajo", i:[["btn-cargos", "Cargos disponibles"], ["btn-capac", "Capacitaciones"], ["btn-legajo", "Mi legajo"], ["btn-licalc", "Licencias"]]}
];
function htmlTareasInicio(){
  const g = TAREAS_INICIO.map(x => ({...x, i:x.i.filter(([id]) => $(id))})).filter(x => x.i.length);
  return `<section class="pn-tareas" aria-labelledby="pn-tareas-t"><h2 class="pn-t" id="pn-tareas-t">¿Qué querés hacer?</h2><div class="pn-tg">${g.map(x => `<div class="pn-tc"><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><ul>${x.i.map(([id, n]) => `<li><button type="button" class="pn-ta" data-proxy="${esc(id)}">${esc(n)}</button></li>`).join("")}</ul></div>`).join("")}</div></section>`;
}
function renderPanelV44(){
  renderPanelV43();
  const P = $("panel"); if (!P) return;
  if (!P.querySelector(".pn-tareas")) P.insertAdjacentHTML("afterbegin", htmlTareasInicio());
  const l = P.querySelector(".pn-datos");
  if (l && !l.querySelector(".pn-ldb")) l.insertAdjacentHTML("beforeend", `<li class="pn-ldb"><span><b>${esc(ldbResumenTexto())}</b><small>Cada cambio se guarda en el momento. La copia en un archivo sigue siendo la forma de llevar los datos a otro dispositivo.</small></span></li>`);
}

/* ---------- 10. Motor pedagógico ----------
   Reglas explicables, sin IA. Cada observación dice qué se detectó, por qué puede ser un problema,
   qué revisar y una propuesta concreta. Son sugerencias didácticas, no exigencias normativas.
   Taxonomía de Bloom revisada (Anderson y Krathwohl, 2001): seis procesos cognitivos. */
const BLOOM = [
  {k:"recordar", n:"Recordar", d:"Recuperar información de la memoria.", v:"recordar reconocer identificar nombrar enumerar listar definir mencionar señalar localizar ubicar citar repetir reproducir memorizar rotular"},
  {k:"comprender", n:"Comprender", d:"Construir significado: explicar con palabras propias, dar ejemplos, comparar.", v:"explicar describir interpretar resumir parafrasear ejemplificar clasificar comparar inferir traducir reformular ilustrar caracterizar asociar"},
  {k:"aplicar", n:"Aplicar", d:"Usar un procedimiento en una situación conocida o nueva.", v:"aplicar resolver calcular usar utilizar emplear ejecutar implementar demostrar medir operar graficar representar modelizar manipular experimentar convertir"},
  {k:"analizar", n:"Analizar", d:"Descomponer en partes y ver cómo se relacionan.", v:"analizar organizar contrastar diferenciar distinguir examinar categorizar descomponer relacionar indagar investigar cuestionar detectar estructurar atribuir esquematizar"},
  {k:"evaluar", n:"Evaluar", d:"Juzgar con criterios: justificar, argumentar, verificar.", v:"evaluar justificar argumentar fundamentar valorar juzgar criticar defender verificar validar debatir decidir priorizar comprobar"},
  {k:"crear", n:"Crear", d:"Producir algo nuevo: diseñar, formular, planificar.", v:"crear diseñar elaborar producir formular planificar proponer inventar componer generar idear redactar plantear construir"}
].map((b, i) => ({...b, i, verbos:b.v.split(" ")}));
const BLOOM_IRREG = {resolver:["resuelv"], medir:["mid"], construir:["construy"], producir:["produzc"], proponer:["propong", "propus"], distinguir:["disting"], inferir:["infier", "infir"], defender:["defiend"], componer:["compong"], demostrar:["demuestr"], comprobar:["comprueb"], recordar:["recuerd"], reconocer:["reconozc"], traducir:["traduzc"], repetir:["repit"], reproducir:["reproduzc"], elegir:["elij", "elig"], seguir:["sig"], diferenciar:["diferenci"], convertir:["conviert", "convirt"], invertir:["inviert"], decidir:["decid"]};
const BLOOM_IDX = (() => {
  const out = [];
  BLOOM.forEach(b => b.verbos.forEach(v0 => {
    const v = norm(v0), st = v.replace(/(ar|er|ir)$/, ""), vs = new Set([st]);
    if (/c$/.test(st)) vs.add(st.slice(0, -1) + "qu");
    if (/g$/.test(st)) vs.add(st + "u");
    if (/z$/.test(st)) vs.add(st.slice(0, -1) + "c");
    (BLOOM_IRREG[v] || []).forEach(x => vs.add(x));
    vs.forEach(s => { if (s.length >= 3) out.push([s, b.i, v0]); });
  }));
  return out.sort((a, b) => b[0].length - a[0].length);
})();
/* Sustantivos y participios que empiezan como un verbo («cuestionario», «relación», «medida») no cuentan */
const BLOOM_NO = /(cion|ciones|sion|siones|miento|mientos|ario|arios|aria|arias|dor|dora|dores|doras|ble|bles|ivo|iva|ivos|ivas|ura|uras|encia|encias|ancia|ancias|ismo|ida|idas|ido|idos|ada|adas|ado|ados)$/;
function bloomDeVerbo(w){
  w = norm(w || "").replace(/[^a-z]/g, "");
  if (w.length < 3) return null;
  if (BLOOM_NO.test(w) && !/(ar|er|ir)$/.test(w)) return null;
  for (const [s, i, v] of BLOOM_IDX) if (w.startsWith(s) && w.length - s.length <= 6) return {i, v};
  return null;
}
function bloomLinea(l){
  const pv = primerVerbo(cohSinRotulo(l)), b = bloomDeVerbo(pv);
  return b ? {...b, palabra:pv} : {i:-1, palabra:pv, v:""};
}
/* Nivel más alto de una consigna: se miran las primeras palabras, donde suele estar lo que se pide */
function bloomMaxConsigna(l, n){
  const w = norm(lbSinMarca(l)).replace(/^[-•*\d.)\s¿¡"«(]+/, "").split(/[^a-zñ]+/).filter(Boolean).slice(0, n || 14);
  let m = -1; w.forEach(x => { const b = bloomDeVerbo(x); if (b && b.i > m) m = b.i; });
  return m;
}
function pedEstado(){ if (!state.ped || typeof state.ped !== "object") state.ped = {bloom:{}, barreras:[]}; state.ped.bloom = state.ped.bloom || {}; state.ped.barreras = Array.isArray(state.ped.barreras) ? state.ped.barreras : []; return state.ped; }
const claveObj = o => norm(o).replace(/[^a-z0-9ñ ]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
function fotoV96(){ const f = fotoV43(); f.ped = JSON.parse(JSON.stringify(pedEstado())); return f; }
function aplicarV81(saved){ const r = aplicarV43(saved); state.ped = saved && saved.ped && typeof saved.ped === "object" ? JSON.parse(JSON.stringify(saved.ped)) : {bloom:{}, barreras:[]}; return r; }
function objetivosPed(){ return [...(state.modo === "secuencia" ? itemsLista(val("objgen")).map(o => ({o, id:"objgen"})) : []), ...itemsLista(val("objetivos")).map(o => ({o, id:"objetivos"}))]; }
function momentosPed(){
  const m = state.modo;
  if (m === "secuencia") return clasesSec().map(c => ({k:`Clase ${c.n}`, campo:`sc${c.n}_a`, l:lineasAct(`${c.t}\n${c.a}`)}));
  if (m === "proyecto") return ETAPAS.map(e => ({k:e.t, campo:e.id, l:lineasAct(val(e.id))}));
  if (m === "anual") return [];
  return [["Inicio", "inicio"], ["Desarrollo", "desarrollo"], ["Cierre", "cierre"]].map(([k, c]) => ({k, campo:c, l:lineasAct(val(c))}));
}
function rutinaPara(momento){ const r = RUTINAS.find(x => x.m === momento && x.pz); return r ? r.n : ""; }
const BARRERAS = [
  {k:"lectura", n:"Lectura de textos extensos", act:/\b(lee|leen|lean|lectura|texto|textos|fragmento|articulo|libro)\b/, apoyo:/(lectura compartida|en voz alta|glosario|audiolibro|texto en audio|lectura guiada|texto adaptado|fragmentos breves|fragmento breve|subrayado guiado|esquema del texto|organizador grafico)/,
    sug:"Ofrecé el texto en fragmentos breves, con lectura compartida o en voz alta, un glosario y una imagen o un esquema que lo acompañe."},
  {k:"escritura", n:"Producción escrita", act:/\b(escrib|redact|informe|respond[ae]n por escrito|completan la ficha|carpeta)/, apoyo:/(oral|audio|dibujo|esquema|mapa|elegir el formato|grabar|plantilla|organizador)/,
    sug:"Permití mostrar lo aprendido de otra forma (oral, esquema, dibujo con rótulos o audio) o da una plantilla con el inicio de cada respuesta."},
  {k:"atencion", n:"Atención sostenida", act:/\b(\d{2,3})\s*min/, apoyo:/(pausa|cambio de actividad|por pasos|cronometr|tiempo visible|en etapas)/,
    sug:"Partí las actividades largas en tramos de 10 a 15 minutos, con el tiempo visible y una consigna por vez."},
  {k:"consignas", n:"Comprensión de consignas", act:/./, apoyo:/(paso a paso|por pasos|ejemplo resuelto|modelo|lista de pasos|se lee la consigna|reformul)/,
    sug:"Escribí las consignas en pasos numerados, con un ejemplo resuelto y una pregunta para comprobar que se entendió antes de empezar."},
  {k:"oral", n:"Hablar frente al grupo", act:/\b(expon|exposicion|presentan oralmente|oral|frente al curso|debate)/, apoyo:/(en parejas|grupo chico|grabad|por escrito|afiche|roles|elegir)/,
    sug:"Ofrecé alternativas: exponer en grupo chico, presentar un afiche, grabar un audio o compartir primero en parejas."},
  {k:"grupo", n:"Trabajo en grupo y convivencia", act:/\b(grupo|grupos|equipo|equipos)\b/, apoyo:/(roles|rol de|secretari|vocero|coordinador|acuerdos|normas de trabajo)/,
    sug:"Asigná roles (coordinación, registro, vocería, tiempo) y acordá dos o tres normas de trabajo antes de empezar."},
  {k:"visual", n:"Acceso visual a la información", act:/\b(video|imagen|imagenes|grafic|simulador|phet|pizarr|proyect|lamina|esquema)/, apoyo:/(descrip|en voz alta|ampliad|alto contraste|relieve|manipul|tacto)/,
    sug:"Describí en voz alta lo que se proyecta, ofrecé versiones ampliadas o en alto contraste y materiales para manipular."},
  {k:"auditivo", n:"Acceso auditivo a la información", act:/\b(video|audio|explica|exposicion|escuchan|relato)/, apoyo:/(subtitul|por escrito|pizarr|imagen|lengua de señas|apoyo visual)/,
    sug:"Acompañá lo oral con apoyo escrito o visual en el pizarrón y usá videos con subtítulos."},
  {k:"recursos", n:"Conectividad o dispositivos", act:/\b(celular|computadora|internet|simulador|phet|aplicacion|app|online|en linea|google)\b/, apoyo:/(sin conexion|offline|impres|alternativa|en papel|descargad)/,
    sug:"Prepará una alternativa sin conexión: el simulador descargado, capturas impresas o una versión en papel de la actividad."}
];
const TIPOS_ACT = [
  {k:"lectura", re:/\b(lee|leen|lean|lectura|texto|fragmento)/, imp:"Elegí un texto con un problema o una pregunta que les importe.", rep:"Ofrecé el texto con imágenes, un glosario o en audio.", acc:"Permití responder con un esquema, oralmente o por escrito."},
  {k:"escritura", re:/\b(escrib|redact|informe|produc)/, imp:"Explicá para quién y para qué escriben.", rep:"Mostrá un modelo de texto y una lista de lo que tiene que tener.", acc:"Aceptá formatos distintos: texto, historieta, audio o presentación."},
  {k:"experimento", re:/\b(experiment|medi|midan|laboratorio|registr|hipotesis|observ)/, imp:"Arrancá con una predicción para que tengan algo propio en juego.", rep:"Demostrá el procedimiento y dejalo escrito en pasos con imágenes.", acc:"Registro de datos en tabla, foto, dibujo o grabación."},
  {k:"problemas", re:/\b(resuelv|resolu|problema|ejercicio|calcul)/, imp:"Usá problemas de situaciones cercanas y dejá elegir entre dos de distinta dificultad.", rep:"Ofrecé un ejemplo resuelto y una representación gráfica.", acc:"Permití resolver con dibujos, tablas o calculadora y explicar el procedimiento oralmente."},
  {k:"video", re:/\b(video|simulador|phet|imagen|animacion)/, imp:"Dá una pregunta para mirar con un propósito.", rep:"Subtítulos, pausas y descripción de lo que se ve.", acc:"Respuesta oral, escrita o con un dibujo de lo observado."},
  {k:"debate", re:/\b(debat|discut|argument|opin|puesta en comun)/, imp:"Planteá una pregunta abierta con posiciones posibles.", rep:"Dejá a la vista las ideas principales y el vocabulario.", acc:"Participación oral, escrita en tarjetas o por un vocero del grupo."},
  {k:"exposicion", re:/\b(explica el docente|el docente explica|exposicion del docente|presenta el tema)/, imp:"Conectá la explicación con una pregunta del inicio.", rep:"Apoyá lo oral con un esquema y ejemplos.", acc:"Cerrá con una pregunta breve que respondan como prefieran."},
  {k:"grupo", re:/\b(grupo|grupos|equipo|parejas)/, imp:"Roles rotativos y una meta clara para el grupo.", rep:"Consigna escrita para cada grupo.", acc:"Producto común con aportes individuales visibles."}
];
function tipoActividad(l){ const n = norm(l); return TIPOS_ACT.find(t => t.re.test(n)) || null; }
function nuevaObs(L, o){ L.push({nivel:"medio", campo:"", ...o}); }
function analisisPedagogico(){
  const L = [], P = pedEstado(), m = state.modo;
  if (!val("materia")) return {obs:L, objs:[], moms:[]};
  const objs = objetivosPed().map(x => ({...x, b:bloomLinea(x.o), sel:P.bloom[claveObj(x.o)]}));
  const moms = momentosPed().map(x => ({...x, niveles:x.l.map(l => bloomMaxConsigna(l))}));
  const actLineas = moms.flatMap(x => x.l), actMax = Math.max(-1, ...moms.flatMap(x => x.niveles));
  /* Se miran los criterios e indicadores (empiezan con lo que hace el estudiante); los instrumentos se describen con sustantivos */
  const evalLineas = [...itemsLista(val("criterios")), ...itemsLista(val("cotejo")), ...itemsLista(val("escala")), ...itemsLista(val("ticket"))];
  const evalMax = Math.max(-1, ...evalLineas.map(l => bloomMaxConsigna(l, 6)));
  const objMax = Math.max(-1, ...objs.map(x => x.sel != null ? +x.sel : x.b.i));
  const verbosDe = i => BLOOM[i].verbos.slice(0, 5).join(", ");
  /* Una actividad puede pedirlo con un sustantivo («Debate», «Producción de un cuento»): vale igual */
  const actTxt = norm(actLineas.join("\n")), conAcc = x => x.sel == null && COH_ACC.some(([v, l]) => v.test(primerVerbo(cohSinRotulo(x.o))) && l.test(actTxt));
  /* Bloom: el verbo y el nivel elegido */
  objs.forEach(x => {
    if (x.sel != null && x.b.i >= 0 && +x.sel !== x.b.i) nuevaObs(L, {id:"bloom-sel", campo:x.id,
      problema:`El objetivo «${lbCorta(x.o, 90)}» está marcado como ${BLOOM[x.sel].n}, pero el verbo «${x.b.palabra}» corresponde a ${BLOOM[x.b.i].n}.`,
      porque:"El verbo dice qué va a hacer el estudiante y, por lo tanto, qué actividades hacen falta y qué se puede evaluar. Si no coincide con el nivel que buscás, las actividades y la evaluación apuntan a otra cosa.",
      revisar:"El verbo del objetivo o el nivel que elegiste.",
      propuesta:`Usá un verbo de ${BLOOM[x.sel].n} (${verbosDe(x.sel)}) o cambiá el nivel a ${BLOOM[x.b.i].n} si eso es lo que querés lograr.`});
    if (x.b.i < 0 && x.b.palabra && !COH_SIN_NIVEL.test(x.b.palabra) && !esVago(x.o) && !esDoc(x.o)) nuevaObs(L, {id:"bloom-nr", nivel:"info", campo:x.id,
      problema:`No se reconoce un proceso cognitivo en «${lbCorta(x.o, 90)}» (empieza con «${x.b.palabra}»).`,
      porque:"Sin un verbo de acción claro cuesta decidir qué actividad propone el desafío y cómo se evalúa.",
      revisar:"El comienzo del objetivo.",
      propuesta:"Empezá con un verbo que diga qué hacen los estudiantes. Podés elegir el nivel más abajo, en «Nivel de cada objetivo»."});
  });
  /* Actividades que no alcanzan el nivel del objetivo */
  if (actLineas.length) objs.forEach(x => {
    const n = x.sel != null ? +x.sel : x.b.i;
    if (n >= 2 && actMax < n && !conAcc(x)) nuevaObs(L, {id:"bloom-act", campo:moms[1] ? moms[1].campo : (moms[0] || {}).campo,
      problema:`El objetivo «${lbCorta(x.o, 80)}» pide ${BLOOM[n].n.toLowerCase()}, pero ninguna actividad llega a ese nivel (la más exigente pide ${actMax >= 0 ? BLOOM[actMax].n.toLowerCase() : "algo que no se reconoce"}).`,
      porque:"Para lograr un objetivo, los estudiantes tienen que practicar eso mismo durante la clase. Si las actividades piden menos, el objetivo queda solo escrito.",
      revisar:"Las consignas del desarrollo.",
      propuesta:`Sumá una consigna que empiece con un verbo de ${BLOOM[n].n} (${verbosDe(n)}) sobre el mismo contenido del objetivo.`});
  });
  /* La evaluación por debajo de los objetivos */
  if (evalLineas.length && objMax >= 0){
    if (evalMax < 0) nuevaObs(L, {id:"bloom-ev0", nivel:"info", campo:"criterios",
      problema:"Los criterios e instrumentos de evaluación no dicen qué hace el estudiante para demostrar lo aprendido.",
      porque:"Un criterio sin una acción observable no permite decidir si el objetivo se logró ni explicarle al estudiante qué se espera.",
      revisar:"Los criterios de evaluación.", propuesta:`Escribí cada criterio con una acción: «Explica…», «Resuelve…», «Justifica…», en el mismo nivel que el objetivo (${BLOOM[objMax].n}).`});
    else if (evalMax < objMax - 1) nuevaObs(L, {id:"bloom-ev", campo:"criterios",
      problema:`La evaluación llega hasta ${BLOOM[evalMax].n.toLowerCase()}, pero hay objetivos de ${BLOOM[objMax].n.toLowerCase()}.`,
      porque:"Si se evalúa un nivel más bajo que el que se enseñó, la nota no informa si el objetivo se logró y los estudiantes aprenden que alcanza con menos.",
      revisar:"Los criterios y los instrumentos de evaluación.", propuesta:`Agregá un criterio o una pregunta de ${BLOOM[objMax].n} (${verbosDe(objMax)}), por ejemplo en el ticket de salida o en la rúbrica.`});
  }
  /* Progresión cognitiva entre momentos */
  if (m === "clase" || !m){
    const [ini, des, cie] = moms.map(x => Math.max(-1, ...x.niveles));
    if (actLineas.length >= 3 && actMax <= 1 && objMax >= 2 && !objs.some(x => (x.sel != null ? +x.sel : x.b.i) >= 2 && conAcc(x))) nuevaObs(L, {id:"prog", campo:"desarrollo",
      problema:"Todas las actividades piden recordar o comprender, y los objetivos piden más.",
      porque:"Sin una tarea que exija aplicar, analizar o justificar, la clase no ofrece la ocasión de construir lo que dicen los objetivos.",
      revisar:"El desarrollo de la clase.", propuesta:`En el desarrollo, agregá un problema o una pregunta que pida ${BLOOM[objMax].n.toLowerCase()}.${rutinaPara("desarrollo") ? ` La rutina «${rutinaPara("desarrollo")}» ayuda a que fundamenten lo que dicen.` : ""}`});
    else if (des >= 0 && cie >= 0 && cie < 1 && des >= 2) nuevaObs(L, {id:"prog-cierre", nivel:"info", campo:"cierre",
      problema:"El cierre vuelve a recordar datos después de un desarrollo más exigente.",
      porque:"El cierre es el momento de sintetizar y tomar conciencia de lo aprendido; si solo pide recordar, se pierde esa oportunidad.",
      revisar:"El cierre de la clase.", propuesta:`Cerrá con una síntesis o una reflexión.${rutinaPara("cierre") ? ` Por ejemplo, la rutina «${rutinaPara("cierre")}».` : ""}`});
    if (ini >= 3 && des >= 0 && des < ini && !objs.some(conAcc)) nuevaObs(L, {id:"prog-ini", nivel:"info", campo:"inicio",
      problema:"El inicio pide más que el desarrollo.",
      porque:"Una progresión habitual va de recuperar lo que saben a tareas más complejas. Empezar por lo más difícil sin herramientas puede desanimar.",
      revisar:"El orden de las actividades.", propuesta:`Usá el inicio para activar lo que saben y dejá la tarea más compleja para el desarrollo.${rutinaPara("inicio") ? ` Una opción para el inicio: «${rutinaPara("inicio")}».` : ""}`});
  }
  /* Contenidos y tiempo disponible (regla orientativa) */
  const cont = itemsLista(val("contenidos")).filter(x => !esProced(x)), dur = minutos(val("tiempo")) || 0;
  if ((m === "clase" || !m) && dur && cont.length > Math.max(2, Math.round(dur / 25))) nuevaObs(L, {id:"tiempo", campo:"contenidos",
    problema:`Hay ${cont.length} contenidos para una clase de ${dur} minutos.`,
    porque:"Con tantos contenidos en poco tiempo, cada uno se presenta pero no se llega a trabajar con actividades. Es una regla orientativa de Lapacho: hasta un contenido nuevo cada 20 a 25 minutos.",
    revisar:"Los contenidos de esta clase.", propuesta:"Elegí los centrales para esta clase y pasá los otros a la siguiente, o convertí esta planificación en una secuencia."});
  if (m === "secuencia"){ const nc = +val("nclases") || 5; if (cont.length > nc * 2) nuevaObs(L, {id:"tiempo-sec", campo:"contenidos",
    problema:`Hay ${cont.length} contenidos para ${nc} clases.`, porque:"Más de dos contenidos nuevos por clase deja poco tiempo para practicar y evaluar. Es una regla orientativa.",
    revisar:"Los contenidos y la cantidad de clases.", propuesta:"Agrupá los contenidos en ideas centrales o sumá clases a la secuencia."}); }
  /* Actividades sin un propósito visible */
  const base = new Set(raices([val("tema"), val("contenidos"), val("objetivos"), val("objgen"), val("nombre"), val("pregunta")].join(" ")));
  const ORG = /(forman|arman|se organiza|se reparte|reparto|pasar lista|asistencia|se retoma|se presenta la consigna|lectura de la consigna|saludo|se acomodan|recreo|devoluci|verdadero o falso|actividades de|practica guiada|puesta en comun|sintesis|ticket|cierre)/;
  const sueltas = (moms.find(x => /desarrollo|clase 2/i.test(x.k)) || moms[0] || {l:[]}).l.filter(l => { const r = raices(l); return r.length >= 3 && !ORG.test(norm(l)) && !r.some(x => base.has(x)) && !objs.some(o => COH_ACC.some(([v, f]) => v.test(primerVerbo(cohSinRotulo(o.o))) && f.test(norm(l)))); });
  if (base.size && sueltas.length) nuevaObs(L, {id:"proposito", nivel:"info", campo:(moms.find(x => /desarrollo/i.test(x.k)) || moms[0] || {}).campo,
    problema:`${sueltas.length === 1 ? "Una actividad no muestra" : `${sueltas.length} actividades no muestran`} relación con el tema, los contenidos o los objetivos: «${lbCorta(lbSinMarca(sueltas[0]), 80)}».`,
    porque:"Cuando no se ve para qué sirve una actividad, los estudiantes la hacen como un trámite y es difícil evaluarla.",
    revisar:"Esa actividad y su consigna.", propuesta:"Nombrá en la consigna el contenido que se trabaja o qué objetivo ayuda a lograr, o reemplazala por otra que lo haga."});
  /* Barreras que marcó el docente y estrategias de la planificación */
  const actN = norm(actLineas.join("\n") + "\n" + ["recursos", "adecuaciones", "apoyo", "general", "dua_rep", "dua_acc", "dua_imp"].map(val).join("\n"));
  BARRERAS.filter(b => P.barreras.includes(b.k)).forEach(b => {
    if (b.k === "atencion"){ const largo = (actN.match(/\b(\d{2,3})\s*min/g) || []).map(x => parseInt(x, 10)).some(n => n > 25); if (!largo || b.apoyo.test(actN)) return; }
    else if (b.k === "consignas"){ if (b.apoyo.test(actN) || !actLineas.some(l => l.split(/\s+/).length > 30)) return; }
    else if (!b.act.test(actN) || b.apoyo.test(actN)) return;
    nuevaObs(L, {id:"barrera-" + b.k, campo:"adecuaciones",
      problema:`Marcaste «${b.n}» como barrera del grupo y hay actividades que la ponen en juego sin un apoyo previsto.`,
      porque:"Una barrera no está en el estudiante sino en el encuentro entre la tarea y el grupo. Si no se prevé una alternativa, algunos estudiantes no pueden participar aunque sepan.",
      revisar:"Las actividades y las adecuaciones de acceso.", propuesta:`${b.sug} Cambia el acceso, no el objetivo.`});
  });
  /* Aprendizaje basado en proyectos: componentes */
  let abp = null;
  if (m === "proyecto"){
    const t = id => val(id), et = ETAPAS.map(e => norm(val(e.id))).join("\n"), crit = t("criterios") + t("instrumentos") + t("rubrica");
    abp = [
      ["Pregunta guía", /[¿?]/.test(t("nombre") + t("pregunta") + t("pregunta_g")), "pregunta", "Escribí una pregunta abierta que el proyecto ayude a responder."],
      ["Problema significativo", t("pregunta").length > 40, "pregunta", "Describí el desafío: qué problema real o cercano resuelven y para quién."],
      ["Propósitos de aprendizaje", !!t("propositos") || !!t("objetivos"), "objetivos", "Escribí qué tienen que aprender, no solo qué van a hacer."],
      ["Contenidos", !!t("contenidos"), "contenidos", "Indicá los contenidos que el proyecto pone en juego."],
      ["Actividades por etapa", ETAPAS.filter(e => val(e.id)).length >= 4, "etapa1", "Completá al menos cuatro etapas con actividades concretas."],
      ["Investigación", /(busc|investig|indag|entrevist|relev|encuest|fuentes|experiment)/.test(et), "etapa4", "Incluí una búsqueda de información, una entrevista o una experiencia."],
      ["Producción", !!t("producto"), "producto", "Definí el producto final y los productos intermedios."],
      ["Socialización", !!t("difusion") || /(present|expos|feria|muestra|audiencia|comparten)/.test(norm(val("etapa6"))), "difusion", "Decí ante quién se presenta el producto y cómo."],
      ["Evaluación", !!crit.trim(), "criterios", "Sumá criterios e instrumentos, también para el proceso."],
      ["Reflexión final", /(reflex|metacogn|metaaprend|que aprend|autoevalu|antes pensaba)/.test(et + norm(val("cierre"))), "etapa6", "Cerrá con una reflexión sobre qué aprendieron y cómo."]
    ];
    abp.filter(x => !x[1]).forEach(x => nuevaObs(L, {id:"abp-" + x[2], nivel:/Pregunta|Problema|Producción|Evaluación/.test(x[0]) ? "alto" : "medio", campo:x[2],
      problema:`Al proyecto le falta: ${x[0].toLowerCase()}.`,
      porque:"En el aprendizaje basado en proyectos, cada componente sostiene al siguiente: sin pregunta y problema no hay motivo para investigar, y sin producción ni socialización no hay a quién mostrarle lo aprendido.",
      revisar:etiquetaDe(x[2]), propuesta:x[3]}));
  }
  return {obs:L, objs, moms, abp, evalMax, actMax, objMax};
}
/* Las observaciones de la revisión de coherencia, con la misma estructura */
const COH_PORQUE = [
  [/no se puede observar/, "Un verbo que no se observa no permite saber si el objetivo se logró ni diseñar la evaluación.", "La redacción del objetivo."],
  [/No hay objetivos|Faltan las actividades|No hay criterios/, "Sin este componente no se puede revisar si lo que se propone, lo que se hace y lo que se evalúa van en la misma dirección.", "El componente que falta."],
  [/no aparece en ninguna actividad|Ninguna actividad parece trabajar/, "Un contenido u objetivo que no se trabaja en una actividad queda solo enunciado: los estudiantes no tienen ocasión de aprenderlo.", "Las actividades del desarrollo."],
  [/evalúa algo que no aparece/, "Evaluar lo que no se enseñó perjudica al estudiante y no informa sobre la enseñanza.", "El criterio de evaluación y lo enseñado."],
  [/experimental/, "Una habilidad experimental se aprende haciendo y se evalúa mirando cómo se hace, no solo el resultado.", "Las actividades y los criterios."],
  [/argumentaci/, "Argumentar se aprende con oportunidades de argumentar y de recibir devolución.", "Las actividades del desarrollo."],
  [/simulador/, "Sin una predicción previa, el simulador se usa para mirar y no para poner a prueba una idea.", "La consigna del simulador."],
  [/tiempos de las actividades suman/, "Si los tiempos no entran en la clase, se recorta lo último, que suele ser el cierre.", "Los tiempos de cada momento."],
  [/adecuaciones|diversidad|etiqueta o un diagn/, "El Diseño Universal para el Aprendizaje propone prever alternativas desde el inicio, a partir de las barreras y no de los diagnósticos.", "Las adecuaciones y el DUA."],
  [/conocimientos previos/, "Lo que el grupo ya sabe condiciona cómo se entiende lo nuevo; conocerlo permite ajustar la clase.", "El inicio de la clase."],
  [/evaluación de cierre/, "Sin una instancia integradora no se sabe qué se logró al terminar la secuencia.", "La evaluación sumativa o la última clase."],
  [/participaci|actitud|predisposici|prolijidad|esfuerzo/, "Las actitudes generales no son evidencia de aprendizaje y suelen evaluarse de forma desigual.", "La redacción del criterio."],
  [/producen los estudiantes/, "Sin una producción, no queda evidencia de lo aprendido para evaluar ni para dar devolución.", "Las actividades y los instrumentos."],
  [/recurso/, "Un recurso que no se usa en una actividad no aporta al aprendizaje.", "Los recursos y las actividades."],
  [/largo/, "Un objetivo con varias ideas es difícil de evaluar.", "La redacción del objetivo."]
];
function partesObs(t){
  /* La primera oración es el problema y el resto, la propuesta. Los puntos de adentro de «» y de () no cortan */
  const s = String(t || ""); let i = -1, q = 0;
  for (let j = 0; j < s.length && i < 0; j++){ if (/[«(]/.test(s[j])) q++; else if (/[»)]/.test(s[j])) q = Math.max(0, q - 1); else if (s[j] === "." && !q && /^\.\s+[A-ZÁÉÍÓÚ¿«]/.test(s.slice(j, j + 4))) i = j; }
  const prob = i > 0 ? s.slice(0, i + 1) : s, prop = i > 0 ? s.slice(i + 1).trim() : "";
  const p = COH_PORQUE.find(([re]) => re.test(s));
  return {problema:prob, porque:p ? p[1] : "Afecta la coherencia entre lo que se propone, lo que se hace y lo que se evalúa.", revisar:p ? p[2] : "El campo señalado.", propuesta:prop || (p && !/^El componente/.test(p[2]) ? `Revisá ${p[2][0].toLowerCase()}${p[2].slice(1)}` : "")};
}
/* ---------- El hilo de cada objetivo (versión 277) ----------
   De cada objetivo salen dos preguntas: con qué actividad se trabaja y con qué se evalúa. Se comparan las palabras
   que no son del tema y lo que se hace: un objetivo que empieza con «Argumentar» se trabaja en un debate aunque no
   comparta ninguna palabra. Las mismas reglas arman el cuadro del documento (cuadroCoherencia). */
const COH_ACC = [
  [/^(argument|justific|fundament|debat|defend|defiend|evalu|critic|juzg|valor)/, /(argument|justific|fundament|debat|defend|defiend|opin|postura|posicion|puesta en comun|discut|evidencia|por que|critic)/],
  [/^(comunic|expon|present|compart|expres|difund)/, /(comunic|expon|exposic|present|compart|puesta en comun|\boral|escrib|redact|informe|explic|muestra|afiche|dialogo|conversa)/],
  [/^(leer|lee|comprend|interpret|infer|infier|escuch)/, /(\blee|lectura|texto|fuente|interpret|escuch|infier|infer|grafic|tabla|mapa|imagen|audio)/],
  [/^(produc|escrib|redact|elabor|crea|dise|constru|propon|formul|planific)/, /(escrib|escritura|redact|produc|elabor|dise[nñ]|constru|propon|propuest|\barma|borrador|afiche|formulan|formulac|crean|guion|campana|dialogo|folleto|poster)/],
  [/^(revis|correg|corrig|reescrib|mejor)/, /(revis|correg|corrig|correcc|borrador|devoluc|reescrib|mejor)/],
  [/^(resolv|resuelv|aplic|calcul|usa|utiliz|emple|plante|oper)/, /(resolv|resuelv|resoluc|problema|ejercic|calcul|aplic|practic|\busa|utiliz|situacion|dialogo)/],
  [/^(compar|relacion|reconoc|identific|disting|diferenci|clasific|analiz|contrast|vincul|caracteriz|localiz|ubic|nombr|enumer|observ|establec|organiz)/, /(compar|relacion|reconoc|identific|disting|diferenc|semejan|clasific|analiz|analis|contrast|vincul|cotidian|actualidad|observ|cuadro|mapa|subray|senal|ubic|localiz|orden|esquema|encuentr)/],
  [/^(explic|describ|defin|resum|sintetiz|ejemplific)/, /(explic|describ|descripc|defin|sintesis|resum|sintetiz|respond|puesta en comun|ejempl|justific)/],
  [/^(particip|colabor|cooper|respet|cuid|asum|integr|trabaj)/, /(particip|colabor|juego|juega|equipo|\bgrup|pareja|acuerd|roles|\bregla|ronda|puesta en comun|partido)/],
  [/^(ejecut|ajust|practic|realiz|coordin|desarroll|mejor)/, /(practic|ejercit|juego|juega|tarea|ejecut|movimient|tecnic|partido|entrada en calor)/],
  [/^(medi|mid|experiment|registr|indag|investig|explor|anticip|predec|represent|grafic|modeliz)/, /(\bmid|medi|experi|registr|dato|tabla|indag|investig|busc|explor|anticip|predic|hipotes|represent|grafic|esquema|model|dibuj|simula)/]
];
const COH_SIN_NIVEL = /^(leer|comunic|revis|reescrib|particip|colabor|cooper|respet|cuid|asum|integr|escuch|trabaj|ejecut|ajust|practic|expon|present|compart|expres|explor|registr|observ|anticip|vincul|establec|desarroll|mejor|corre|corri)/;
/* «Dinámica: relacionar fuerza y masa»: el verbo está después de los dos puntos */
const cohSinRotulo = o => { const m = /^([^:¿?«]{3,60}):\s+(\S.*)$/.exec(String(o || "").trim()); return m && bloomDeVerbo(primerVerbo(m[2])) ? m[2] : String(o || ""); };
function cohMomentos(){
  if (state.modo !== "anual") return momentosPed();
  const N = Array.from({length:8}, (_, i) => i + 1).filter(n => (val(`an${n}_t`) || val(`an${n}_s`)) && n <= (+val("nunidades") || 8));
  return [...N.map(n => ({k:`Unidad ${n}`, campo:`an${n}_s`, l:[val(`an${n}_t`).replace(/^unidad\s*\d+\s*:?\s*/i, ""), ...itemsLista(val(`an${n}_s`))].filter(Boolean)})), {k:"Estrategias", campo:"metodologia", l:itemsLista(val("metodologia"))}];
}
function cohEvidencias(){
  const de = (id, k, n) => itemsLista(val(id)).filter(t => !/^errores/i.test(t)).slice(0, n || 20).map(t => ({k, campo:id, t}));
  return [...de("criterios", "Criterios"), ...(state.modo === "secuencia" ? clasesSec().filter(c => c.e).map(c => ({k:`Clase ${c.n}`, campo:`sc${c.n}_e`, t:sinPunto(c.e)})) : []), ...de("sumativa", "Evaluación final"), ...de("ticket", "Ticket de salida"), ...de("formativa", "Evaluación formativa"),
    ...de("cotejo", "Lista de cotejo"), ...de("escala", "Escala"), ...de("rubrica", "Rúbrica"), ...de("instrumentos", "Instrumentos")];
}
function cohHilos(){
  const M = cohMomentos().map(m => ({...m, n:m.l.map(l => norm(l))})), EV = cohEvidencias().map(e => ({...e, n:norm(e.t)})), P = pedEstado(), si = P.si || {};
  const temaR = raicesCoh(`${val("tema")} ${val("nombre")} ${nombreMateria(val("materia"))}`), hayAct = M.some(m => m.l.length), hayEv = EV.length > 0;
  return itemsLista(val("objetivos")).map(o => {
    const o1 = cohSinRotulo(o), v = primerVerbo(o1), r = raicesCoh(o).filter(k => !temaR.includes(k) && !norm(v).startsWith(k)), F = COH_ACC.filter(([re]) => re.test(v)).map(x => x[1]);
    const pts = n => { const c = Math.min(4, r.filter(k => n.includes(k)).length), a = F.some(f => f.test(n)) ? 1.5 : 0, t = temaR.some(k => n.includes(k)) ? 0.5 : 0, p = c * 2 + a + t; return p >= 1.5 ? p : 0; }, propio = n => !r.length || r.some(k => n.includes(k));
    const act = M.flatMap(m => { const b = m.l.map((l, i) => ({l, p:pts(m.n[i])})).filter(x => x.p).sort((x, y) => y.p - x.p)[0]; return b ? [{k:m.k, campo:m.campo, t:lbSinMarca(b.l), p:b.p}] : []; });
    /* Una actividad que solo se parece por lo que se hace cuenta si no hay otra más clara */
    const max = Math.max(0, ...act.map(x => x.p)), act2 = act.filter(x => x.p >= (state.modo === "anual" ? max * 0.6 : Math.min(2, max)));
    const ev = EV.map(e => ({...e, p:pts(e.n) + (e.campo === "criterios" ? 0.5 : 0)})).filter(e => e.p >= 2 && (e.campo === "criterios" || propio(e.n))).sort((x, y) => y.p - x.p), c = claveObj(o);
    return {o, c, act:act2, ev:ev.filter((e, i) => ev.findIndex(x => x.campo === e.campo) === i).slice(0, 2), siAct:!!si["a:" + c], siEv:!!si["e:" + c], hayAct, hayEv};
  });
}
/* En la anual, un objetivo que no nombra una unidad es para todo el año */
const cohFaltaAct = h => state.modo !== "anual" && h.hayAct && !h.act.length && !h.siAct, cohFaltaEv = h => h.hayEv && !h.ev.length && !h.siEv;
/* Todas las observaciones juntas: las reglas fijas y las del análisis pedagógico. Las que el docente dejó así van aparte */
function cohRevision(){
  if (!val("materia") && !val("objetivos")) return {vacia:true, hilos:[], av:[], vale:[], A:{objs:[], moms:[]}, n:0};
  const A = analisisPedagogico(), P = pedEstado(), vale = new Set([].concat(P.vale || []));
  const L = [...revisarCoherencia().av.map(a => { const p = partesObs(a.t); return {n:a.n, campo:a.id, prob:p.problema, porque:p.porque, prop:p.propuesta, fix:a.fix}; }), ...A.obs.map(o => ({n:o.nivel, campo:o.campo, prob:o.problema, porque:o.porque, prop:o.propuesta}))]
    .map(x => ({...x, c:norm(x.prob).replace(/[^a-z0-9ñ]+/g, " ").trim().slice(0, 110)})).filter((x, i, T) => T.findIndex(y => y.c === x.c) === i);
  /* «Desarrollo» existe solo en una clase: en los otros tipos se va a donde están las actividades */
  if (!enClase()){ const m = A.moms.find(x => x.l.length) || A.moms[0]; L.forEach(x => { if (/^(inicio|desarrollo|cierre)$/.test(x.campo)) x.campo = m ? m.campo : state.modo === "anual" ? "metodologia" : "objetivos"; }); }
  const o = {alto:0, medio:1, info:2}; L.sort((a, b) => o[a.n] - o[b.n]);
  const hilos = cohHilos(), sinAct = hilos.filter(cohFaltaAct).map(h => lbCorta(h.o, 80));
  /* Si al objetivo no lo trabaja ninguna actividad, ya se ve en su hilo */
  const av = L.filter(x => !vale.has(x.c) && !(/ninguna actividad llega a ese nivel/.test(x.prob) && sinAct.some(o => x.prob.includes(o))) && !(/^Hay un objetivo de argumentaci/.test(x.prob) && hilos.some(h => cohFaltaAct(h) && /^(argument|justific|fundament|debat|defend)/.test(primerVerbo(h.o))))), rotos = hilos.filter(cohFaltaAct).length + hilos.filter(cohFaltaEv).length;
  return {hilos, av, vale:L.filter(x => vale.has(x.c)), A, rotos, n:rotos + av.filter(x => x.n !== "info").length};
}
const COHU = {R:null, ab:{}};
function cohIr(id, txt){ return `<button type="button" class="linkbtn" data-goto-coh="${esc(id)}">${txt || `Ir a «${esc(etiquetaDe(id))}»`}</button>`; }
function cohHtmlHilos(R){
  if (!R.hilos.length) return "";
  const anual = state.modo === "anual", paso = (falta, cuerpo, rot) => `<div class="cohi-c${falta ? " cohi-no" : ""}"><span class="cohi-r">${rot}</span>${cuerpo}</div>`;
  const items = (L, n) => L.slice(0, n).map(x => `<p><button type="button" class="linkbtn" data-goto-coh="${esc(x.campo)}">${esc(x.k)}</button> ${esc(lbCorta(x.t.split(" | ")[0], 105))}</p>`).join("") + (L.length > n ? `<p class="cohi-m">También en ${esc(listaNatural(L.slice(n).map(x => x.k)))}.</p>` : "");
  const falta = (t, k, h, ir, b) => `<p><b>${t}</b></p><div class="cohi-b">${cohIr(ir, b)}<button type="button" class="linkbtn" data-cohsi="${k}:${esc(h.c)}">${k === "a" ? "Sí, se trabaja" : "Sí, se evalúa"}</button></div>`;
  const dec = (k, h) => `<p>Lo marcaste vos. <button type="button" class="linkbtn" data-cohsi="${k}:${esc(h.c)}">Sacar la marca</button></p>`;
  const aId = (R.A.moms[1] || R.A.moms[0] || {}).campo || (anual ? "an1_s" : "desarrollo");
  return `<div class="cohi-h" aria-hidden="true"><span>Lo que tienen que aprender</span><span>${anual ? "Dónde se trabaja" : "Con qué lo trabajan"}</span><span>Con qué se evalúa</span></div>
    <ol class="cohi">${R.hilos.map(h => `<li><div class="cohi-c cohi-o"><span class="cohi-r">Objetivo</span><p>${esc(cap(h.o))}</p></div>
      ${paso(cohFaltaAct(h) || !h.hayAct, !h.hayAct ? `<p>Todavía no hay ${anual ? "unidades" : "actividades"}.</p>` : h.act.length ? items(h.act.slice().sort((a, b) => b.p - a.p).slice(0, 2).sort((a, b) => h.act.indexOf(a) - h.act.indexOf(b)).concat(h.act.slice().sort((a, b) => b.p - a.p).slice(2)), 2) : anual ? "<p>No nombra una unidad: es para todo el año.</p>" : h.siAct ? dec("a", h) : falta("Ninguna actividad parece trabajarlo.", "a", h, aId, "Sumar una actividad"), anual ? "Dónde se trabaja" : "Con qué lo trabajan")}
      ${paso(cohFaltaEv(h) || !h.hayEv, !h.hayEv ? `<p>Todavía no hay criterios ni instrumentos.</p>` : h.ev.length ? items(h.ev, 1) : h.siEv ? dec("e", h) : falta("Ningún criterio lo evalúa.", "e", h, "criterios", "Sumar un criterio"), "Con qué se evalúa")}</li>`).join("")}</ol>`;
}
function cohHtmlAv(x, ya){
  return `<li><p class="coha-p">${esc(x.prob)}</p>${ya ? "" : `<p>${esc(x.prop)}</p>`}<div class="cohi-b">${x.campo && $(x.campo) && !ya ? cohIr(x.campo) : ""}${x.fix && !ya ? `<button type="button" class="linkbtn" data-coh-fix="${esc(x.c)}">Cambiar «${esc(x.fix.de)}» por «${esc(x.fix.a)}»</button>` : ""}<button type="button" class="linkbtn" data-cohvale="${esc(x.c)}">${ya ? "Volver a avisarme" : "Dejarlo así"}</button></div>
    ${ya ? "" : `<details data-cohd="${esc(x.c)}"${COHU.ab[x.c] ? " open" : ""}><summary>Por qué importa</summary><p>${esc(x.porque)}</p></details>`}</li>`;
}
const cohDet = (k, t, h) => `<details class="cur-sub" data-cohd="${k}"${COHU.ab[k] ? " open" : ""}><summary>${t}</summary><div class="coh-in">${h}</div></details>`;
function cohHtmlBloom(A){
  if (!A.objs.length) return "";
  return cohDet("bloom", "Nivel de cada objetivo", `<p class="hint">Según la taxonomía de Bloom revisada. Si buscás otro nivel, elegilo: Lapacho mira que el verbo, las actividades y la evaluación lleguen hasta ahí. No hace falta que todos sean altos.</p>
    <ul class="coh-ni">${A.objs.map((x, i) => `<li><label for="ped-bl-${i}">${esc(cap(x.o))}</label><select id="ped-bl-${i}" data-pedbloom="${esc(claveObj(x.o))}"><option value="">${x.b.i >= 0 ? `${BLOOM[x.b.i].n}, por el verbo` : "Sin un nivel claro"}</option>${BLOOM.map(b => `<option value="${b.i}"${x.sel != null && +x.sel === b.i ? " selected" : ""}>${b.n}</option>`).join("")}</select></li>`).join("")}</ul>
    <h3 class="coh-s">Verbos de cada nivel</h3><dl class="ped-verbos">${BLOOM.map(b => `<div><dt>${b.n}</dt><dd>${esc(b.d)} ${esc(cap(b.verbos.join(", ")))}.</dd></div>`).join("")}</dl>`);
}
const COH_TIPO = {lectura:"Cuando leen", escritura:"Cuando escriben", experimento:"Cuando experimentan u observan", problemas:"Cuando resuelven problemas", video:"Cuando miran un video, una imagen o una simulación", debate:"Cuando debaten o ponen en común", exposicion:"Cuando explica el docente", grupo:"Cuando trabajan en grupo"};
function cohActsDUA(A){ return A.moms.flatMap(x => x.l.map(l => ({k:x.k, l:lbSinMarca(l), t:tipoActividad(l)}))).filter(x => x.t); }
function cohHtmlDUA(A){
  if (state.modo === "anual") return "";
  const P = pedEstado(), acts = cohActsDUA(A), B = BARRERAS.filter(b => P.barreras.includes(b.k)), tipos = [...new Set(acts.map(x => x.t))];
  return cohDet("dua", `Barreras del grupo${B.length ? ` (${B.length} ${B.length === 1 ? "marcada" : "marcadas"})` : ""}`, `<fieldset class="coh-ba"><legend>Marcá lo que les cuesta en este grupo. No son diagnósticos.</legend>${BARRERAS.map(b => `<label class="cond-check"><input type="checkbox" data-pedbar="${esc(b.k)}"${P.barreras.includes(b.k) ? " checked" : ""}> ${esc(b.n)}</label>`).join("")}</fieldset>
    ${B.length ? `<ul class="coha">${B.map(b => { const t = acts.filter(x => b.act.test(norm(x.l))); return `<li><p class="coha-p">${esc(b.n)}</p><p>${esc(b.sug)}</p>${t.length && b.k !== "consignas" ? `<p class="hint">Aparece en ${esc(listaNatural([...new Set(t.map(x => x.k))]))}.</p>` : ""}</li>`; }).join("")}</ul>` : ""}
    ${tipos.length ? `<h3 class="coh-s">Otras formas de acceder, según la actividad</h3><ul class="coha">${tipos.map(t => `<li><p class="coha-p">${COH_TIPO[t.k]}</p><p class="hint">En ${esc(listaNatural([...new Set(acts.filter(x => x.t === t).map(x => x.k))]))}.</p><p>${esc(t.imp)} ${esc(t.rep)} ${esc(t.acc)}</p></li>`).join("")}</ul>` : ""}
    ${B.length || tipos.length ? `<div class="cur-bar"><button type="button" class="btn btn-sm" data-pedduaok>Sumar a la planificación</button></div><p class="hint">Va a los tres campos de «DUA» de la planificación${B.length ? `, y lo de las barreras, a «${esc(etiquetaDe("adecuaciones"))}»` : ""}. Cambia el acceso, no lo que se espera que aprendan.</p>` : ""}`);
}
function cohHtmlABP(A){
  if (!A.abp) return "";
  const ok = A.abp.filter(x => x[1]);
  return cohDet("abp", `Partes del proyecto (${ok.length} de ${A.abp.length})`, `<ul class="coh-ab">${A.abp.map(x => `<li>${x[1] ? `<span>Está</span> ${esc(x[0])}` : `<span class="mal">Falta</span> ${esc(x[0])} ${cohIr(x[2], "Completar")}`}</li>`).join("")}</ul>`);
}
function cohTitulo(R){
  const H = R.hilos, n = H.length, sA = H.filter(cohFaltaAct).length, sE = H.filter(cohFaltaEv).length;
  if (!n) return "Todavía no hay objetivos: por ahí conviene empezar.";
  if (!H[0].hayAct || !H[0].hayEv) return !H[0].hayAct && !H[0].hayEv ? "Hay objetivos, pero faltan las actividades y la evaluación." : !H[0].hayAct ? `Hay objetivos, pero faltan las ${state.modo === "anual" ? "unidades" : "actividades"}.` : "Hay objetivos y actividades, pero falta la evaluación.";
  if (!sA && !sE) return n === 1 ? "El objetivo se trabaja y se evalúa." : `Los ${n} objetivos se trabajan y se evalúan.`;
  return `${[sA ? `${sA} de ${n} ${sA === 1 ? "objetivos no tiene una actividad que lo trabaje" : "objetivos no tienen una actividad que los trabaje"}` : "", sE ? `${sA ? `${sE} no se ${sE === 1 ? "evalúa" : "evalúan"}` : `${sE} de ${n} objetivos no se ${sE === 1 ? "evalúa" : "evalúan"}`}` : ""].filter(Boolean).join(", y ")}.`;
}
function renderCoherencia(){
  const R = COHU.R = cohRevision(), box = $("coh-res"), S = R.av.filter(x => x.n === "info"), I = R.av.filter(x => x.n !== "info");
  if (R.vacia){ box.innerHTML = `<p class="cla-res" id="coh-t0" tabindex="-1">Todavía no hay una planificación para revisar.</p><p>Con la materia, el tema y los objetivos cargados, acá se ve con qué actividad se trabaja cada objetivo y con qué se evalúa.</p><div class="cur-bar">${cohIr("materia", "Empezar a planificar")}</div>`; return; }
  const tema = (val("tema") || val("nombre")).trim();
  box.innerHTML = `<p class="cla-res" id="coh-t0" tabindex="-1">${esc(cohTitulo(R))}</p>
    <p class="hint">${state.example ? "Es la planificación de ejemplo." : `${tema ? `«${esc(tema)}». ` : ""}${I.length ? `Además, hay ${I.length === 1 ? "1 observación" : `${I.length} observaciones`} para revisar.` : S.length ? `Además, hay ${S.length === 1 ? "1 sugerencia" : `${S.length} sugerencias`}.` : "No hay nada más para revisar."}`}</p>
    ${cohHtmlHilos(R)}
    ${I.length ? `<h3>Para revisar</h3><ul class="coha">${I.map(x => cohHtmlAv(x)).join("")}</ul>` : ""}
    ${S.length ? `<h3>${I.length ? "Sugerencias" : "Algunas sugerencias"}</h3><ul class="coha">${S.map(x => cohHtmlAv(x)).join("")}</ul>` : ""}
    <div class="coh-mas">${cohHtmlABP(R.A)}${cohHtmlBloom(R.A)}${cohHtmlDUA(R.A)}${R.vale.length ? cohDet("vale", `Lo que dejaste así (${R.vale.length})`, `<ul class="coha">${R.vale.map(x => cohHtmlAv(x, 1)).join("")}</ul>`) : ""}</div>
    <p class="hint">Lapacho compara palabras y verbos con reglas fijas, sin inteligencia artificial, así que puede equivocarse. La decisión es tuya.</p>`;
}
/* Vuelve a dibujar sin perder el lugar ni el foco */
function cohPintar(sel){
  const y = $("coher").scrollTop, i = $("coher").querySelector(".lib-in"), y2 = i ? i.scrollTop : 0; renderCoherencia();
  $("coher").scrollTop = y; if (i) i.scrollTop = y2;
  const a = (sel && $("coh-res").querySelector(sel)) || $("coh-t0"); if (a) a.focus({preventScroll:true});
}
function abrirCoherencia(){ renderCoherencia(); if (!$("coher").open) abrirDialogo("coher"); }
/* Cambios en la planificación desde acá, con «Deshacer» */
function cohEscribir(C, msj, sel){
  const antes = foto(); Object.entries(C).forEach(([id, v]) => { $(id).value = v; if (AUTO_IDS.includes(id)) state.edited[id] = true; });
  refresh(); growAll(); cohPintar(sel);
  toast(msj, {label:"Deshacer", fn:() => { aplicar(antes); refresh(); if ($("coher").open) cohPintar(); toast("Listo: quedó como estaba."); }});
}
function aplicarFixCoherencia(c){
  const a = (COHU.R || cohRevision()).av.find(x => x.c === c), f = a && a.fix, el = f && $(f.id); if (!el) return;
  const re = new RegExp("(^|[^\\p{L}])(" + f.de.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=[^\\p{L}]|$)", "iu"), L = el.value.split("\n"), k = L.findIndex(l => l.includes(f.linea.slice(0, 20)) && re.test(l));
  if (k < 0){ toast("No encontré esa frase en el campo: puede que ya la hayas cambiado."); return; }
  L[k] = L[k].replace(re, (m, pre, v) => pre + (v[0] === v[0].toUpperCase() ? cap(f.a) : f.a));
  cohEscribir({[f.id]:L.join("\n")}, `Cambiado: ahora dice «${f.a}».`);
}
function cohSumarDUA(){
  const A = analisisPedagogico(), P = pedEstado(), tipos = [...new Set(cohActsDUA(A).map(x => x.t))], C = {};
  const sum = (id, N) => { if (!$(id) || !N.length) return; const ya = itemsLista(val(id)).map(norm), L = [...new Set(N)].filter(n => !ya.includes(norm(sinPunto(n)))); if (L.length) C[id] = [val(id).trimEnd(), toList(L)].filter(Boolean).join("\n"); };
  sum("dua_imp", tipos.map(t => t.imp)); sum("dua_rep", tipos.map(t => t.rep)); sum("dua_acc", tipos.map(t => t.acc)); sum("adecuaciones", BARRERAS.filter(b => P.barreras.includes(b.k)).map(b => b.sug));
  if (!Object.keys(C).length){ toast("Ya estaban en la planificación."); return; }
  cohEscribir(C, "Sumadas. Revisalas y ajustalas a tu grupo.", "[data-pedduaok]");
}
function bindPedagogia(){
  const R = $("coh-res"); if (!R || R.dataset.ped) return; R.dataset.ped = "1";
  R.addEventListener("change", e => {
    const s = e.target.closest("[data-pedbloom]"), b = e.target.closest("[data-pedbar]"), P = pedEstado();
    if (s){ if (s.value === "") delete P.bloom[s.dataset.pedbloom]; else P.bloom[s.dataset.pedbloom] = +s.value; scheduleSave(); cohPintar("#" + s.id); }
    else if (b){ P.barreras = b.checked ? [...new Set([...P.barreras, b.dataset.pedbar])] : P.barreras.filter(x => x !== b.dataset.pedbar); scheduleSave(); cohPintar(`[data-pedbar="${b.dataset.pedbar}"]`); }
  });
  R.addEventListener("toggle", e => { const d = e.target.closest && e.target.closest("[data-cohd]"); if (d) COHU.ab[d.dataset.cohd] = d.open; }, true);
  R.addEventListener("click", e => {
    const q = s => e.target.closest(s), P = pedEstado(); let b;
    if ((b = q("[data-goto-coh]"))){ const id = b.dataset.gotoCoh; cerrarDialogo("coher"); if (document.querySelector(".app.nav-app")) irSeccion("plan"); else irPlanSiDesk(); irACampo(id); return; }
    if ((b = q("[data-coh-fix]"))){ aplicarFixCoherencia(b.dataset.cohFix); return; }
    if (q("[data-pedduaok]")){ cohSumarDUA(); return; }
    if ((b = q("[data-cohsi]"))){ const k = b.dataset.cohsi, S = P.si = P.si || {}; if (S[k]) delete S[k]; else S[k] = 1; scheduleSave(); cohMini(); cohPintar(`[data-cohsi="${CSS.escape(k)}"]`); return; }
    if ((b = q("[data-cohvale]"))){
      const c = b.dataset.cohvale, V = new Set([].concat(P.vale || [])), saca = V.has(c), pon = q => { const W = new Set([].concat(pedEstado().vale || [])); if (q) W.add(c); else W.delete(c); pedEstado().vale = [...W].slice(-60); scheduleSave(); cohMini(); };
      pon(!saca); cohPintar(); toast(saca ? "Vuelve a la lista." : "No te aviso más de esto en esta planificación.", {label:"Deshacer", fn:() => { pon(saca); if ($("coher").open) cohPintar(); }});
    }
  });
}

/* ---------- 11. NAP: por qué se sugiere cada uno y de dónde sale ---------- */
function renderNap(){
  renderNapV43();
  const box = $("nap-box"); if (!box || box.querySelector(".nap-orig")) return;
  const materia = val("materia"), anio = val("anio"), D = materia && anio ? napDe(materia, anio) : null;
  if (!D) return;
  const palabras = norm([val("tema"), ...(state.saberesSel || [])].join(" ")).split(/[^a-z0-9ñ]+/).filter(w => w.length >= 4 && !NAP_STOP.has(w));
  const motivos = [];
  D.grupos.forEach(g => g.items.forEach(it => { if (!napEnTexto(val("nap"), it.t)) return; const w = [...new Set(palabras.filter(p => it.r.includes(p.slice(0, 5))))].slice(0, 4); motivos.push({t:it.t, w}); }));
  const auto = !state.edited.nap;
  box.insertAdjacentHTML("beforeend", `<div class="nap-orig"><p class="hint"><b>Ámbito:</b> Núcleos de Aprendizajes Prioritarios nacionales, aprobados por el Consejo Federal de Educación. Los saberes del diseño curricular de Tucumán se eligen aparte, en «Saberes».${D.fuente ? ` <b>Documento:</b> ${esc(D.fuente[0])}.` : ""}</p>
    ${motivos.length && auto ? `<details class="cur-sub"><summary>Por qué se sugieren estos NAP</summary><ul class="cp-reglas">${motivos.map(x => `<li>${esc(lbCorta(x.t, 120))}<br><small>${x.w.length ? `Coincide con: ${x.w.map(w => `«${esc(w)}»`).join(", ")}, del tema o los saberes elegidos, dentro de los NAP de este espacio y este año.` : "Corresponde al eje de este espacio y este año."}</small></li>`).join("")}</ul><p class="hint">Es una sugerencia de Lapacho, no una selección oficial. Revisá el documento y quedate con los que correspondan.</p></details>` : ""}</div>`);
}

/* ---------- Arranque de la versión 44 ---------- */
function init54(){
  try { const s = load(); if (s && s.ped) state.ped = JSON.parse(JSON.stringify(s.ped)); } catch (e) { logSilencioso(e); }
  pedEstado();
  try { prepararRespaldo54(); } catch (e) { registrarError("init54.resp", e); }
  try { bindPedagogia(); } catch (e) { registrarError("init54.ped", e); }
  try { prepararPrivacidad(); bindPrivacidadIA(); } catch (e) { registrarError("init54.ia", e); }
  try { avisoVersionNueva(); } catch (e) { registrarError("init54.version", e); }
  try { renderPanel(); } catch (e) { logSilencioso(e); }
  /* si la vez anterior quedaron cambios solo en la base interna, se recuperan enseguida */
  const tarde = () => setTimeout(ldbIniciar, navigator.webdriver ? 0 : 1500);
  ldbMeta("pendLocal").then(p => p && p.length ? ldbIniciar() : tarde(), tarde);
}
function prepararPrivacidad(){
  if (!$("privia")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib chico" id="privia" aria-labelledby="privia-t"><div class="lib-in"><div class="lib-head"><h2 id="privia-t">Privacidad e IA</h2><button type="button" class="linkbtn" data-cerrar="privia">Cerrar</button></div><div id="aj-ia-box"></div></div></dialog>`);
  const pin = $("btn-pin");
  if (pin && !$("btn-privia")) pin.insertAdjacentHTML("afterend", `<button type="button" class="aj-item" id="btn-privia"><b>Privacidad e IA</b><small>Qué se envía a Claude y cómo se protegen los datos</small></button>`);
  const sm = pin && pin.querySelector("small"); if (sm) sm.textContent = "Bloquea la pantalla; no cifra los datos";
  const b = $("btn-privia"); if (b) b.addEventListener("click", () => { $("aj-ia-box").innerHTML = htmlPrivacidadIA(); abrirDialogo("privia"); });
}
function bindPrivacidadIA(){
  document.addEventListener("change", e => {
    const c = e.target.closest("[data-iapref]"); if (!c) return;
    const k = c.dataset.iapref;
    if (k === "iaOff"){ prefSet("iaOff", c.checked); if (c.checked){ caps.sample = null; } else if (caps.inClaude){ initCaps(); } try { updateImgHint(); } catch (err) { logSilencioso(err); } toast(c.checked ? "Listo: Lapacho funciona sin IA. Los botones de Claude no aparecen." : "Las funciones con IA vuelven a estar disponibles."); const box = $("aj-ia-box"); if (box) box.innerHTML = htmlPrivacidadIA(); }
    else if (k === "iaTextoOk") prefSet("iaTextoOk", c.checked ? 1 : 0);
  });
}

