/* ============================================================
   Versión 123: documentos, segunda vuelta
   - PDF: las tablas cortas no se cortan entre páginas y las firmas ya no quedan solas en la última
     hoja (se llevan las dos últimas líneas), igual que en Word desde la 122.
   - Cartas y notas: si la escuela no está en el padrón de la app, el lugar de la fecha sale de la
     localidad de tus cursos o de tu localidad en la Junta (antes quedaba «________, 6 de diciembre»).
   - Currículum: perfil armado con tus datos (título, años de experiencia, escuelas y espacios), la
     experiencia de la más reciente a la más antigua, con la situación de revista y «en curso», y el
     título como subtítulo.
   - Aviso a la familia (diciembre o febrero): si nadie del curso va a esa instancia, lo dice en lugar
     de salir en blanco.
   ============================================================ */
function localidadNota(escuela){
  const l = localidadNotaV122(escuela);
  if (!/^_+$/.test(l)) return l;
  try {
    for (const c of cursosVigentes()){ const L = lugarInfo(c.escuela || ""); if (L && L.lugar) return L.lugar; }
    const o = origenActual(juntaLeer()); if (o && o.loc) return o.loc;
  } catch (e) { logSilencioso(e); }
  return l;
}
function modeloCV(){
  const M = modeloCVV122();
  try {
    const L = leerLista(LEG_KEY, {}), tit = (L.titulos || []).filter(t => t.titulo), car = (L.cargos || []).slice(), cur = (L.cursos || []).slice(), hoy = hoyIso();
    if (!String(M.titulo || "").trim()){ const d = docenteDeApp(); if (d) M.titulo = d; }
    if (tit.length) M.subtitulo = tit.map(t => t.titulo).join(" · ");
    const A = antiguedadDocente(L), escs = [...new Set(car.map(c => (c.escuela || "").trim()).filter(Boolean))];
    const esp = [...new Set([...(L.junta || []).map(x => x.materia), ...car.map(c => String(c.cargo || "").replace(/\s+\d.*$/, "").trim())].filter(Boolean))];
    const perfil = [];
    if (tit.length) perfil.push(`${tit[0].titulo}${tit[0].inst ? ` (${tit[0].inst}${tit[0].anio ? ", " + tit[0].anio : ""})` : ""}.`);
    if (A) perfil.push(`Experiencia docente en el nivel secundario desde ${A.desde.slice(0, 4)}${A.anios ? ` (${textoAntig(A)})` : ""}${escs.length ? `, en ${escs.length === 1 ? "la escuela " + escs[0] : escs.length + " escuelas"}` : ""}.`);
    if (esp.length) perfil.push(`Espacios curriculares: ${esp.slice(0, 6).join(", ")}.`);
    if (cur.length) perfil.push(`Capacitaciones realizadas: ${cur.length} (${cur.reduce((s, x) => s + (+x.horas || 0), 0)} horas en total).`);
    if (perfil.length >= 2) M.secs.unshift({h:"Perfil", body:perfil.join(" ")});
    const ex = M.secs.find(s => s.h === "Experiencia docente" && s.table);
    if (ex){
      car.sort((a, b) => (b.alta || "").localeCompare(a.alta || ""));
      ex.table = {head:["Escuela", "Cargo o espacio", "Horas", "Período"], w:[3000, 3170, 800, 2100], rows:car.map(c => [c.escuela || "", `${c.cargo || ""}${c.revista ? ` (${lcFirst(c.revista)})` : ""}`, String(c.horas || ""), c.alta ? (c.baja && c.baja < hoy ? `${fechaCortaIso(c.alta)} a ${fechaCortaIso(c.baja)}` : `Desde ${fechaCortaIso(c.alta)} (en curso)`) : (c.baja ? `Hasta ${fechaCortaIso(c.baja)}` : "")])};
    }
    const ca = M.secs.find(s => s.h === "Capacitaciones" && s.table);
    if (ca){ cur.sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")); ca.table.rows = cur.map(c => [c.nombre || "", c.inst || "", String(c.horas || ""), (c.fecha || "").slice(0, 4)]); }
  } catch (e) { registrarError("cv123", e, "aviso"); }
  return M;
}
function modeloAvisoFamilias(c, inst){
  const M = modeloAvisoFamiliasV122(c, inst);
  try {
    if (!M.secs.length){
      const dic = inst === "dic";
      M.secs.push({h:"Sin estudiantes en esta instancia", body:`Según las notas cargadas en Mi curso, nadie de ${c.curso} tiene que ir a la instancia de ${dic ? "diciembre" : "febrero y marzo"} en ${nombreMateria(c.materia)}. Si falta cargar alguna nota final, completala en Mi curso › Notas y volvé a generar el aviso.`});
    }
  } catch (e) { logSilencioso(e); }
  return M;
}

/* ============================================================
   Versión 124: documentos, tercera vuelta
   - Firmas de tres personas o más (actas, salidas): el segundo renglón de firmas ya no queda solo en
     otra hoja; todas las firmas van juntas (Word y PDF).
   - Documentos sin firmas (trámites, guías, listas): la última hoja ya no queda con una sola línea;
     se lleva las dos anteriores (Word y PDF).
   - Notas a la dirección (elevación, pedido de licencia, notas de entregas): el «De» y la firma salen
     con el nombre del docente cuando está cargado en Mi curso.
   ============================================================ */
function pulirModelo(M){
  const R = pulirModeloV123(M);
  try {
    if (!R || typeof R !== "object" || R._pulido2) return R;
    /* en una hoja para estudiantes, «Nombre y apellido», «Fecha»… van con el renglón en blanco, no con «[Completar]» */
    const deEst = Array.isArray(R.datos) && R.datos.some(d => Array.isArray(d) && /^(nombre( y apellido)?|apellido y nombre|estudiante|integrantes|grupo)$/.test(norm(d[0] || "")) && !String(d[1] || "").trim());
    if (deEst) R.datos = R.datos.map(d => Array.isArray(d) && !String(d[1] || "").trim() && /^(nombre|apellido|estudiante|integrantes|grupo|curso|division|turno|fecha|dni|documento)/.test(norm(d[0] || "")) ? [d[0], " ", ...d.slice(2)] : d);
    if (Array.isArray(R.secs)) R.secs = R.secs.map(s => s && typeof s.body === "string" && /^- \[( |listo)\]/m.test(s.body) ? {...s, body:s.body.replace(/^- \[ \] ?/gm, "☐ ").replace(/^- \[listo\] ?/gm, "☑ ")} : s);
    const doc = docenteDeApp(); if (!doc) return R;
    let tocado = false;
    const datos = Array.isArray(R.datos) ? R.datos.map(d => {
      if (Array.isArray(d) && /^de$/i.test(String(d[0] || "").trim()) && /^\s*(_{3,})?\s*(,|$)/.test(String(d[1] || ""))){ tocado = true; return [d[0], String(d[1] || "").replace(/^\s*(_{3,})?\s*/, doc), ...d.slice(2)]; }
      return d;
    }) : R.datos;
    let firmas = R.firmas;
    if (tocado && Array.isArray(firmas) && firmas.length === 1 && !String(firmas[0][0] || "").trim()) firmas = [[doc, firmas[0][1]]];
    return {...R, datos, firmas, _pulido2:true};
  } catch (e) { registrarError("pulir124", e, "aviso"); return R; }
}
function paginarDocx(xml){
  xml = paginarDocxV123(xml);
  try {
    const RX_FT = /<w:tbl><w:tblPr><w:tblW w:w="\d+" w:type="dxa"\/><w:tblBorders>(?:<w:\w+ w:val="nil"\/>){6}<\/w:tblBorders><w:tblLayout w:type="fixed"\/><w:tblCellMar><w:left w:w="340"[\s\S]*?<\/w:tbl>/g;
    const ft = xml.match(RX_FT) || [];
    if (ft.length > 1){
      /* todas las filas de firmas juntas: cada tabla de firmas, menos la última, se une a la siguiente */
      ft.slice(0, -1).forEach(tb => { xml = xml.replace(tb, tb.replace(RX_PAR, conKeepNext)); });
      xml = xml.replace(/(?:<w:p><\/w:p>)?<w:p><w:pPr><w:spacing w:before="700"\/><\/w:pPr><\/w:p>(?=<w:tbl><w:tblPr><w:tblW w:w="\d+" w:type="dxa"\/><w:tblBorders>(?:<w:\w+ w:val="nil"\/>){6})/g, m => (m.startsWith("<w:p></w:p>") ? "<w:p><w:pPr><w:keepNext/></w:pPr></w:p>" : "") + '<w:p><w:pPr><w:keepNext/><w:spacing w:before="700"/></w:pPr></w:p>');
    } else if (!ft.length){
      /* sin firmas: las tres últimas líneas con texto van juntas */
      const fin = xml.lastIndexOf("<w:sectPr");
      const cuerpo = fin > 0 ? xml.slice(0, fin) : xml, cola = fin > 0 ? xml.slice(fin) : "";
      const pars = [...cuerpo.matchAll(RX_PAR)].filter(m => /<w:t[ >]/.test(m[0]) && !/<w:br w:type="page"\/>/.test(m[0]));
      if (pars.length >= 6){
        let out = cuerpo;
        pars.slice(-3, -1).reverse().forEach(m => { out = out.slice(0, m.index) + conKeepNext(m[0]) + out.slice(m.index + m[0].length); });
        xml = out + cola;
      }
    }
  } catch (e) { registrarError("paginar124", e, "aviso"); }
  return xml;
}

/* ============================================================
   Versión 125: coherencia y criterio profesional
   - Revisión de coherencia, datos de la planificación: el curso coincide con el año elegido; la fecha
     no cae en fin de semana, feriado, receso ni fuera del ciclo lectivo; según el horario de Mi curso,
     ese día hay clase con ese curso y el bloque dura lo que dura la clase; en la secuencia, los días
     elegidos coinciden con el horario.
   - Tiempos de la clase: minutos sin asignar, momentos sin tiempo y un cierre demasiado corto para la
     puesta en común.
   - El cierre vuelve a la pregunta del inicio.
   - El tema ya figura en el libro de temas del curso (para no repetirlo sin querer o para planificarlo
     como repaso).
   - Al descargar cualquier documento, el aviso dice qué datos quedaron para completar.
   ============================================================ */
function cursoDelPlan(){
  try {
    const cu = norm(val("curso") || ""), mat = val("materia") || ""; if (!cu) return null;
    return (cdatos().cursos || []).find(c => norm(c.curso || "") === cu && (!mat || !c.materia || c.materia === mat)) || null;
  } catch (e) { return null; }
}
const minDe = h => { const m = String(h || "").match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
function minutosMomento(id){
  const t = val(id) || ""; 
  /* con el tiempo entre paréntesis, «un video de 5 minutos» no se suma */
  const p = t.match(/\(\s*(\d{1,3})\s*(?:min|minutos|['’])\.?\s*\)/gi), m = p || t.match(/(\d{1,3})\s*(?:min|minutos)\b/gi) || [];
  return m.length ? m.map(x => parseInt(x.replace(/\D/g, ""), 10)).reduce((a, b) => a + b, 0) : null;
}
const DIA_NOM = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
function revisarCoherencia(){
  const R = revisarCoherenciaV124();
  try {
    const A = (n, t, id, rot) => R.av.push(rot ? {n, t, id, rot} : {n, t, id});
    const modo = state.modo || "clase";
    /* curso y año */
    const an = val("anio"), cu = val("curso");
    const ma = String(cu || "").match(/^\s*(\d)/), la = an ? String(anioSec(an) || "") : "", na = la.match(/(\d)/);
    if (ma && na && ma[1] !== na[1]) A("medio", `El curso «${cu}» no coincide con el año elegido (${la}). Revisá cuál es el correcto: los saberes, los NAP y los problemas salen del año.`, "curso");
    /* fecha, calendario y horario */
    const f = val("fecha"), c = cursoDelPlan();
    if (/^\d{4}-\d{2}-\d{2}$/.test(f || "") && modo !== "anual"){
      const d = fechaDe(f), e = estadoDia(d, deEscDe(valPlan("institucion"), c));
      if (e) A("medio", `La fecha ${modo === "clase" ? "de la clase" : "de inicio"} (${fechaCortaIso(f)}) cae en ${e}.`, "fecha");
      else if (c && horDe(c, f).length){
        const bloques = horDe(c, f).filter(h => +h.dia === d.getDay());
        if (!bloques.length) A("info", `Según tu horario de Mi curso, ${c.curso} no tiene ${nombreMateria(c.materia) || "clase"} los ${DIA_NOM[d.getDay()]}. Revisá la fecha.`, "fecha");
        else if (modo === "clase"){
          const durB = bloques.reduce((s, h) => { const a = minDe(h.ini), b = minDe(h.fin); return s + (a != null && b != null && b > a ? b - a : 0); }, 0), dur = minutos(val("tiempo"));
          if (durB && dur && Math.abs(durB - dur) > 10) A("info", `La clase está planificada para ${dur} minutos y en tu horario los ${DIA_NOM[d.getDay()]} tenés ${durB} minutos con ${c.curso}.`, "tiempo");
        }
      }
    }
    if (modo === "secuencia" && c && horDe(c, f || hoyIso()).length && val("dias")){
      const hor = [...new Set(horDe(c, f || hoyIso()).map(h => +h.dia))].sort(), dias = val("dias").split(",").map(Number).filter(n => n >= 1 && n <= 6).sort();
      if (dias.length && dias.join() !== hor.join()) A("info", `Los días elegidos para la secuencia (${dias.map(x => DIA_NOM[x]).join(", ")}) no son los de tu horario con ${c.curso} (${hor.map(x => DIA_NOM[x]).join(", ")}). Las fechas de cada clase salen de esos días.`, "dias");
    }
    /* tiempos de cada momento (clase) */
    if (modo === "clase" && typeof enClase === "function" && enClase()){
      const dur = minutos(val("tiempo")), m = ["inicio", "desarrollo", "cierre"].map(minutosMomento), hay = m.filter(x => x != null);
      if (hay.length && hay.length < 3) A("info", `${["El inicio", "El desarrollo", "El cierre"].filter((_, i) => m[i] == null).join(" y ")} no ${m.filter(x => x == null).length > 1 ? "tienen" : "tiene"} tiempo asignado. Con los minutos de cada momento se ve si la clase entra en el módulo.`, ["inicio", "desarrollo", "cierre"][m.findIndex(x => x == null)]);
      if (dur && hay.length === 3){ const tot = hay.reduce((a, b) => a + b, 0); if (tot < dur - 10) A("info", `Los tiempos de los momentos suman ${tot} minutos y la clase dura ${dur}: quedan ${dur - tot} sin asignar.`, "desarrollo"); }
      if (dur >= 60 && m[2] != null && m[2] < 8) A("info", `El cierre tiene ${m[2]} minutos. Para la puesta en común y un ticket de salida suelen hacer falta al menos 10.`, "cierre");
    }
    /* el cierre vuelve a la pregunta del inicio */
    const cierre = norm(modo === "clase" ? val("cierre") : ""), preg = (val("pregunta") || "").trim() || ((val("inicio") || "").match(/¿[^?]{8,160}\?/) || [""])[0];
    if (cierre.trim() && preg){
      const temaR = raicesCoh(`${val("tema")} ${nombreMateria(val("materia"))}`), k = raicesCoh(preg).filter(x => !temaR.includes(x));
      if (!/(pregunta|volv|retom|respond|al principio|del inicio|inicial)/.test(cierre) && !k.some(x => cierre.includes(x))) A("info", `El cierre no vuelve a la pregunta del inicio («${recorte(preg.replace(/^¿|\?$/g, ""))}»). Retomarla al final ayuda a que los estudiantes vean qué aprendieron.`, "cierre");
    }
    /* el tema ya figura en el libro de temas del curso */
    const tema = (val("tema") || "").trim();
    if (c && tema && (c.temas || []).length){
      const kt = raicesCoh(tema), hoy = val("fecha") || hoyIso();
      const ya = (c.temas || []).filter(t => t.f && t.f < hoy && kt.length && kt.filter(x => norm(t.tema || "").includes(x)).length >= Math.min(2, kt.length)).sort((a, b) => b.f.localeCompare(a.f));
      if (ya.length) A("info", `El tema ya figura en el libro de temas de ${c.curso} (${ya.slice(0, 3).map(t => fechaCortaIso(t.f)).join(", ")}). Si es un repaso o una profundización, conviene decirlo en el propósito y partir de lo que ya saben.`, "tema");
    }
  } catch (e) { registrarError("coherencia125", e, "aviso"); }
  return R;
}
/* ---------- Al descargar: qué quedó para completar ---------- */
const RX_FALTA_ALUMNO = /^(nombre|apellido|estudiante|alumn|dni|familia|responsable|grupo|integrantes|firma|fecha de entrega)/;
const RX_DOC_ALUMNO = /(ficha|prueba|evaluaci[oó]n diagn[oó]stica|autoevaluaci|ticket|gui[oó]n|valoraci|cuestionario|trabajo pr[aá]ctico|actividades para|planilla de salida|autorizaci)/i;
function faltasDoc(M){
  try {
    const P = pulirModelo(M || modeloActual()); if (!P) return [];
    if (RX_DOC_ALUMNO.test(`${P.titulo || ""} ${P.subtitulo || ""}`)) return [];
    const F = [];
    if (!String(P.subtitulo || "").trim() && P.faltaSub) F.push(lcFirst(P.faltaSub));
    (P.datos || []).forEach(d => { if (Array.isArray(d) && d[0] && !String(d[1] == null ? "" : d[1]).replace(/_+/g, "").trim() && !RX_FALTA_ALUMNO.test(norm(d[0]))) F.push(lcFirst(String(d[0]))); });
    (P.secs || []).forEach(s => { if (s && s.falta && !String(s.body || "").trim() && !s.table && !(s.sub || []).length && s.h) F.push(lcFirst(String(s.h))); });
    return [...new Set(F)];
  } catch (e) { logSilencioso(e); return []; }
}
async function bajarDoc(M, nombre, formato, msg){
  const F = faltasDoc(M);
  const base = msg || (formato === "pdf" ? "PDF descargado." : "Documento de Word descargado.");
  const extra = F.length ? ` Quedan para completar: ${listaNatural(F.slice(0, 4))}${F.length > 4 ? " y otros" : ""}.` : "";
  return bajarDocV124(M, nombre, formato, base + extra);
}

/* ============================================================
   Versión 126: seguimiento de los estudiantes, tercera vuelta
   - Señales nuevas: evaluaciones sin nota (el curso ya la tiene y el estudiante no) y faltas en
     aumento (el último mes falta mucho más que en el resto del año). Aparecen en las señales de
     riesgo, en la ficha y en el informe de seguimiento.
   - Ficha del estudiante: «Fortalezas» (mejores notas, registros positivos, asistencia, notas en alza)
     y «Evaluaciones sin nota», con fecha.
   - Plan de acompañamiento (Word) desde la ficha: situación actual, fortalezas, dificultades,
     objetivos, acciones de docente, estudiante, familia y preceptoría con fechas, y un cuadro para las
     revisiones. Con firmas.
   - Esta semana › «Mapa del curso»: cada estudiante según asistencia y promedio del período, con los
     cuatro cuadrantes; tocar un punto abre su ficha.
   ============================================================ */
function sinNotaEst(c, aid, p){
  const al = alumnosActivos(c), hoy = hoyIso(); if (!al.length) return [];
  return evalsDe(c, p == null ? perVer(c) : p).filter(e => !e.f || e.f <= hoy).filter(e => notaEval(c, aid, e.id) == null && al.filter(a => notaEval(c, a.id, e.id) != null).length >= Math.ceil(al.length / 2));
}
function faltasRecientes(c, aid, dias){
  const d = new Date(); d.setDate(d.getDate() - (dias || 28)); const desde = isoDe(d), r = {A:0, T:0, R:0, P:0, clases:0};
  Object.entries(c.asis || {}).forEach(([f, m]) => { if (f < desde) return; const v = m[aid]; if (!v) return; r[v] = (r[v] || 0) + 1; r.clases++; });
  const fal = r.A + (r.T + r.R) * 0.5;
  return {clases:r.clases, A:r.A, pct:r.clases ? Math.round(fal / r.clases * 100) : 0};
}
function senalesNuevas(c, aid){
  const m = [], sn = sinNotaEst(c, aid);
  if (sn.length >= 2) m.push(`sin nota en ${sn.length} evaluaciones`);
  const fr = faltasRecientes(c, aid), rA = asisResumen(c, aid, null), rP = asisResumen(c, aid, perVer(c));
  if (fr.clases >= 4 && fr.pct >= 30 && fr.pct >= rA.pct + 15 && fr.pct >= rP.pct + 10) m.push(`faltas en aumento (${fr.pct} % en el último mes)`);
  return m;
}
function riesgoAlumnos(c){
  const R = riesgoAlumnosV125(c);
  try {
    const p = perVer(c), ap = aprobC(c);
    alumnosActivos(c).forEach(a => {
      const nuevas = senalesNuevas(c, a.id); if (!nuevas.length) return;
      const x = R.find(r => r.a.id === a.id);
      if (x){ nuevas.forEach(t => { if (!x.m.includes(t)) x.m.push(t); }); return; }
      const m = [...nuevas], r = asisResumen(c, a.id, p), pr = promPeriodo(c, a.id, p), s = faltasSeguidas(c, a.id);
      if (s.n >= 3) m.unshift(`${s.n} faltas seguidas`);
      if (r.clases >= 4 && r.faltas > 1 && r.pct >= 15) m.push(`${r.pct} % de faltas`);
      if (bajoC(c, a.id, p)) m.push(`promedio ${fmtN(pr)}`);
      if (m.length >= 2) R.push({a, m});
    });
  } catch (e) { logSilencioso(e); }
  return R;
}
function fortalezasEst(c, aid){
  const out = [], ap = aprobC(c), mx = maxC(c);
  const ns = (c.evals || []).map(e => ({e, v:notaEval(c, aid, e.id)})).filter(x => x.v != null);
  ns.filter(x => x.v >= Math.max(ap, mx * 0.7)).sort((a, b) => b.v - a.v || (b.e.f || "").localeCompare(a.e.f || "")).slice(0, 3).forEach(x => out.push(`${fmtN(x.v)} en «${x.e.t}»`));
  const ord = ns.slice().sort((a, b) => (a.e.f || "").localeCompare(b.e.f || ""));
  if (ord.length >= 3){ const u = ord[ord.length - 1].v, prev = ord.slice(0, -1).reduce((s, x) => s + x.v, 0) / (ord.length - 1); if (u >= prev + mx * 0.1) out.push(`notas en alza (última ${fmtN(u)})`); }
  const pos = (c.cond || []).filter(k => k.aid === aid && k.tipo === "+"), cuenta = {};
  pos.forEach(k => { cuenta[k.t] = (cuenta[k.t] || 0) + 1; });
  Object.entries(cuenta).sort((a, b) => b[1] - a[1]).slice(0, 2).forEach(([t, n]) => out.push(`${lcFirst(t)}${n > 1 ? ` (${n} veces)` : ""}`));
  const rA = asisResumen(c, aid, null); if (rA.clases >= 8 && rA.pct <= 8) out.push(`asistencia del ${100 - rA.pct} %`);
  return out;
}
function masDias(n){ const d = new Date(); d.setDate(d.getDate() + n); return isoDe(d); }
function modeloPlanAcomp(c, aid){
  const a = alumnosActivos(c).find(x => x.id === aid) || {n:""}, p = perVer(c), ap = aprobC(c);
  const rA = asisResumen(c, aid, null), rP = asisResumen(c, aid, p), pr = promPeriodo(c, aid, p), co = condicion(c, aid), seg = faltasSeguidas(c, aid), S = sinNotaEst(c, aid);
  let R = []; try { R = (riesgoAlumnos(c).find(x => x.a.id === aid) || {m:[]}).m; } catch (e) { logSilencioso(e); }
  const iv = (c.interv || []).filter(x => x.aid === aid).sort((x, y) => (y.f || "").localeCompare(x.f || ""));
  const sit = [];
  if (rA.clases) sit.push(`Asistencia en el año: ${100 - rA.pct} % (${rA.A} ausencias en ${rA.clases} clases)${rP.clases ? `; en el ${nombrePeriodo(c, p)}: ${100 - rP.pct} %` : ""}.`);
  if (seg.n >= 2) sit.push(`Faltas seguidas: ${seg.n}, desde el ${fechaCortaIso(seg.desde)}.`);
  (c.periodos || []).forEach((_, k) => { const x = promPeriodo(c, aid, k); if (x != null) sit.push(`Promedio del ${nombrePeriodo(c, k)}: ${fmtN(Math.round(x * 10) / 10)}${bajoC(c, aid, k) ? ` (por debajo de ${fmtN(ap)})` : x < ap ? ` (recuperado con ${fmtN(notaEfectiva(c, aid, k))})` : ""}.`); });
  if (co && co.t) sit.push(`Situación: ${lcFirst(co.t)}.`);
  if (S.length) sit.push(`Sin nota en: ${S.map(e => e.t).join(", ")}.`);
  if (iv.length) sit.push(`Intervenciones registradas: ${iv.length} (la última, el ${fechaCortaIso(iv[0].f)}: ${iv[0].que || ""}).`);
  const F = fortalezasEst(c, aid);
  const obj = [];
  if (S.length) obj.push(`Entregar o rendir lo pendiente: ${S.map(e => e.t).join(", ")}.`);
  if (bajoC(c, aid, p)) obj.push(`Alcanzar al menos ${fmtN(ap)} en las evaluaciones que quedan del ${nombrePeriodo(c, p)}.`);
  if (seg.n >= 3 || (rP.clases >= 4 && rP.pct >= 15)) obj.push("Sostener la asistencia: avisar cuando no pueda venir y ponerse al día con lo trabajado.");
  if ((c.cond || []).filter(k => k.aid === aid && k.tipo === "-").length >= 3) obj.push("Cumplir los acuerdos de trabajo en clase (materiales, tareas, participación).");
  const temasBajos = (c.evals || []).filter(e => { const v = notaEval(c, aid, e.id); return v != null && v < ap; }).map(e => e.t);
  const acc = [];
  acc.push(["Docente", temasBajos.length || S.length ? `Revisar con el estudiante ${[...temasBajos, ...S.map(e => e.t)].slice(0, 4).join(", ")} y proponer una actividad para recuperarlo.` : "Hacer una devolución de sus avances y proponer una meta para el próximo mes.", fechaCortaIso(masDias(7))]);
  acc.push(["Estudiante", S.length ? `Entregar ${S.map(e => e.t).slice(0, 3).join(", ")}.` : "Consultar las dudas en clase y llevar la carpeta completa.", fechaCortaIso(masDias(14))]);
  acc.push(["Familia o responsable", "Acompañar la asistencia y la organización de las tareas; firmar este plan.", fechaCortaIso(masDias(7))]);
  if (seg.n >= 3 || (rP.clases >= 4 && rP.pct >= 15)) acc.push(["Preceptoría", "Seguir la asistencia y avisar al docente si vuelve a faltar.", "Semanal"]);
  const doc = c.docente || docenteDeApp();
  return {inst:c.escuela || escuelaDeApp(), titulo:"Plan de acompañamiento", subtitulo:a.n, faltaSub:"Estudiante",
    datos:[["Estudiante", a.n], ["Curso", c.curso || ""], ["Espacio curricular", nombreMateria(c.materia) || ""], ["Docente", doc], ["Fecha", fechaCortaIso(hoyIso())], ["Próxima revisión", fechaCortaIso(masDias(14))]],
    secs:[
      {h:"Situación actual", body:sit.length ? toList(sit) : "", falta:sit.length ? "" : "Sin datos cargados en Mi curso"},
      {h:"Fortalezas", body:F.length ? toList(F.map(t => cap(t) + ".")) : "", falta:F.length ? "" : "Completar: qué hace bien, qué le interesa, en qué se destaca"},
      {h:"Dificultades detectadas", body:R.length ? toList(R.map(t => cap(t) + ".")) : "", falta:R.length ? "" : "Completar"},
      {h:"Objetivos del acompañamiento", body:obj.length ? toList(obj) : "", falta:obj.length ? "" : "Completar: qué tiene que lograr y para cuándo"},
      {h:"Acciones", tableOnly:true, table:{head:["Quién", "Qué hace", "Hasta cuándo"], w:[2100, 5270, 1700], rows:acc}},
      {h:"Revisiones", lead:"Se completa en cada encuentro de seguimiento.", tableOnly:true, table:{head:["Fecha", "Qué se revisó", "Cómo sigue"], w:[1500, 3900, 3670], rows:[[fechaCortaIso(masDias(14)), "", ""], [fechaCortaIso(masDias(28)), "", ""], ["", "", ""]]}}
    ],
    firmas:[[doc, "Docente"], [a.n, "Estudiante"], ["", "Familia o responsable"]]};
}
function accionFichaEst(acc, aid){
  if (acc === "plan"){ const c = cursoSel(); if (!c) return; bajarDoc(modeloPlanAcomp(c, aid), `plan-de-acompanamiento-${slug((alumnosActivos(c).find(a => a.id === aid) || {}).n || "estudiante")}`, "docx", "Plan de acompañamiento descargado. Revisalo con el estudiante y la familia, y completen las firmas."); return; }
  return accionFichaEstV125(acc, aid);
}
/* ---------- Mapa del curso ---------- */
function init138(){
  try {
    document.addEventListener("click", e => { const t = e.target; if (!(t instanceof Element)) return; const m = t.closest("[data-estmapa]"); if (m){ e.preventDefault(); abrirFichaEst(m.dataset.estmapa); } });
  } catch (e) { registrarError("init138", e, "aviso"); }
}

/* ============================================================
   Inicio
   ============================================================ */
function init(){
  buildForm();
  bind();
  bindNuevas();
  bindCurso();
  bindExtra();
  bindNuevas13();
  bindEscuelas();
  bindDecision();
  bindLicencias();
  bindNuevas17();
  bindNuevas18();
  bindNuevas19();
  bindFotoIA();
  bindNuevas22();
  bindNuevas23();
  bindCole();
  bindNav();
  bindAulaUno();
  bindBienv();
  bindGD();
  bindLibreto();
  bindNap29();
  bindDevolucion();
  const pref = leerPref();
  state.zoom = ZOOMS.includes(pref.zoom) ? pref.zoom : 1;
  state.contraste = !!pref.contraste;
  state.vista = VISTAS[pref.vista] && pref.vista !== "libreto" ? pref.vista : "plan";
  state.opcAbiertas = !!pref.opc;
  aplicarPref();
  aplicarOpc();
  state.enc = leerEnc();
  renderEnc();
  const saved = load();
  if (saved && saved.v){
    setAccent(saved.accent || "verde");
    setDocFont(saved.docFont || "serif");
    state.planId = saved.planId || "";
    aplicar(saved);
  } else {
    Object.entries(EXAMPLE).forEach(([id, v]) => { $(id).value = v; });
    state.example = true;
    state.recursos = ["https://www.educ.ar/recursos/70065/leyes-de-newton", "https://backend.educ.ar/refactor_resource/get-attachment/1309"];
    $("example-note").hidden = false;
    refresh();
    const mapa = crearMapa(true);
    if (mapa){ mapa.momento = "cierre"; state.images.push(mapa); renderDoc(); scheduleSave(); }
  }
  renderGallery();
  initCaps();
  renderNovedades();
  renderTuDia();
  requestAnimationFrame(() => growAll());
}
/* ============================================================
   Versión 49 (1/11/2026)
   - Situaciones para anticipar y contextos locales de la materia correcta
     (solo cuentan las palabras propias del tema).
   - Días sin clases de la escuela (asuetos y jornadas institucionales),
     que usan las secuencias, los días de clase que quedan, las actividades
     para cuando no estás y, si es asueto, las licencias. Se guardan en las
     preferencias (diasEsc) y entran en la copia de seguridad.
   - Licencias: nota de pedido lista para firmar y qué clases se pierden.
   - Muestra: aviso en «Tu día» por etapa, calendario, carteles de los
     stands en A4 apaisado y autorización de uso de imagen.
   - «Tu día»: repasar la clase de hoy con un toque.
   - Mi curso › Cierre: período de acompañamiento (diciembre y febrero).
   ============================================================ */

/* ---------- 1. Bancos de la materia correcta ---------- */
var ANT_BIO_RE = /celula|fotosintesis|respiracion|levadura|ecosistema|digestion|nutricion|herencia|organismo|evolucion|microorganismo|tejido|reproduccion|planta/;
function antDiscV137(x, i){ if (i < ANT_FIS_N) return "fis"; return ANT_BIO_RE.test(x.k) ? "bio" : "qui"; }
var DISC_DE_MAT = {fisica:"fis", quimica:"qui", biologia:"bio"};
function anticipaDeV136(terms, mat){
  let m = mat; if (m == null){ try { m = val("materia"); } catch (e) { logSilencioso(e); m = ""; } }
  const d = DISC_DE_MAT[m || ""] || "";
  const B = ANTICIPA.filter((x, i) => !d || antDisc(x, i) === d);
  return bancoOrden(B, (terms || []).filter(Boolean))[0] || null;
}
/* Contextos locales propios de Física: no se proponen en Química ni en Biología */
var CTX_FIS_RE = /inercia|circuito|onda|planeta|rayo|hidroelectrica|arquimedes/;
var CTX_BIO_RE = /fotosintesis/;
var CTX_MAT = {m:null};
function ctxDiscOkV137(c){
  let m = CTX_MAT ? CTX_MAT.m : null; if (m == null){ try { m = val("materia"); } catch (e) { logSilencioso(e); m = ""; } }
  const d = DISC_DE_MAT[m || ""]; if (!d) return true;
  if (CTX_FIS_RE.test(c.k)) return d === "fis";
  if (CTX_BIO_RE.test(c.k)) return d === "bio";
  return true;
}

/* ---------- 2. Días sin clases de la escuela ---------- */
var DE_TIPOS = {asueto:"Asueto: no se trabaja", jornada:"Jornada institucional: se trabaja, sin clases", sinclase:"Sin clases por otro motivo"};
var DE_TXT = {asueto:"asueto", jornada:"jornada institucional", sinclase:"sin clases en la escuela"};
var DE_CACHE;
function deLeer(){
  if (!DE_TIPOS) return [];
  if (!DE_CACHE) DE_CACHE = {raw:undefined, L:[]};
  let raw = null; try { raw = localStorage.getItem(PREF_KEY); } catch (e) { logSilencioso(e); }
  if (raw === DE_CACHE.raw) return DE_CACHE.L;
  let L = [];
  try { const p = JSON.parse(raw || "{}"); L = Array.isArray(p.diasEsc) ? p.diasEsc.filter(x => x && /^\d{4}-\d{2}-\d{2}$/.test(x.d || "") && DE_TIPOS[x.k]).map(x => { if (!("e" in x)) return x; const y = {...x}, L = deNombres(x.e); if (L.length) y.e = L; else delete y.e; return y; }) : []; } catch (e) { logSilencioso(e); }
  DE_CACHE = {raw, L}; return L;
}
function deHasta(x){ return x.h && x.h >= x.d ? x.h : x.d; }
/* Desde la versión 249 un día puede ser de algunas escuelas: x.e trae sus nombres. Sin x.e vale para todas. */
function deNombres(L){ const v = new Set(); return (Array.isArray(L) ? L : []).map(x => typeof x === "string" ? x.trim() : "").filter(n => n && !v.has(deN(n)) && v.add(deN(n))); }
function deN(s){ return norm(s || "").replace(/\s+/g, " ").trim(); }
function deEscuelas(y){ return deNombres((y ? cursosDeAnio(y, true) : cursosVigentes()).map(c => c.escuela || "")); }
function deVale(x, escuela){ return !x.e || x.e.some(n => deN(n) === deN(escuela)); }
function deDia(iso){ return deLeer().filter(x => iso >= x.d && iso <= deHasta(x)); }
/* El día sin clases de una escuela. Sin escuela, el que alcanza a todas: porque vale para todas o porque cada una tiene el suyo */
function deDelDia(iso, escuela){
  const L = deDia(iso); if (!L.length) return null;
  const t = L.find(x => !x.e); if (t) return t;
  if (deN(escuela)) return L.find(x => deVale(x, escuela)) || null;
  const M = deEscuelas(+iso.slice(0, 4)); if (!M.length || !M.every(n => L.some(x => deVale(x, n)))) return null;
  const T = [...new Set(L.map(deTexto))];
  return T.length === 1 ? L[0] : {...L[0], t:listaNatural(T), k:L.every(x => x.k === "asueto") ? "asueto" : "sinclase"};
}
/* La escuela de una planificación: la que dice, si es una de las tuyas; si no, la del curso */
function deEscDe(institucion, c){ const n = deN(institucion); return n && deEscuelas().some(x => deN(x) === n) ? institucion : (c && c.escuela) || institucion || ""; }
function deEscPlan(){
  try { return deLeer().some(x => x.e) ? deEscDe(valPlan("institucion"), cursoDelPlan()) : ""; } catch (e) { logSilencioso(e); return ""; }
}
/* Si se corrige el nombre de la escuela de un curso, los días cargados la siguen */
function deRenombrar(antes, c){
  const a = deN(antes), b = deN(c.escuela); if (!a || !b || a === b || !deLeer().some(x => x.e && deVale(x, antes))) return;
  const otros = (cdatos().cursos || []).filter(x => x !== c && cicloDe(x) === cicloDe(c));
  if (otros.some(x => deN(x.escuela) === b)) return; /* pasó a otra de sus escuelas */
  const queda = otros.some(x => deN(x.escuela) === a);
  prefSet("diasEsc", deLeer().map(x => !x.e || !deVale(x, antes) ? x : {...x, e:deNombres([...x.e.filter(n => queda || deN(n) !== a), c.escuela.trim()])}));
}
const deEn = x => x.e ? ` en ${listaNatural(x.e)}` : "";
const deChoca = (x, y) => !(deHasta(x) < y.d || x.d > deHasta(y)) && (!x.e || !y.e || x.e.some(n => deVale(y, n)));
function deTexto(x){ return x.t ? x.t : (DE_TXT || {})[x.k] || "sin clases"; }
function estadoDia(d, escuela){
  const b = estadoDiaBase(d); if (b) return b;
  const x = deDelDia(isoDe(d), escuela); return x ? deTexto(x) : null;
}
function lcFeriado(iso){ const f = lcFeriadoBase(iso); if (f) return f; const x = deDelDia(iso); return x && x.k === "asueto" ? deTexto(x) : ""; }
var deLimpio = s => String(s || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
function deRango(x){ const a = fechaDe(x.d), h = deHasta(x); return h === x.d ? diaCorto(a) : `${diaCorto(a)} al ${diaCorto(fechaDe(h))}`; }
/* El almanaque: DEUI.mes es el mes a la vista y DEUI.f, el día que se está cargando o cambiando (null si no hay). Solo en memoria. */
var DEUI = {mes:"", f:null, pas:false, cal:null};
var DE_QUE = {
  asueto:["Asueto", "No se trabaja. Si es en todas tus escuelas, tampoco cuenta como día hábil en las licencias."],
  jornada:["Jornada institucional", "Vas a la escuela, sin estudiantes."],
  sinclase:["Sin clases por otro motivo", "Por ejemplo, desinfección o falta de agua."]
};
/* Clases del horario que caen en esos días, sin contar los que ya eran feriado o receso */
function deClases(d, h, e){
  const out = [], y = {};
  for (let iso = d, k = 0; iso <= (h || d) && k < 61; iso = lcMas(iso, 1), k++){
    const f = fechaDe(iso), a = f.getFullYear(); if (f.getDay() === 0 || estadoCal(f)) continue;
    (y[a] = y[a] || cursosDeAnio(a, true).filter(c => deVale({e}, c.escuela))).forEach(c => horDe(c, iso).forEach(x => { if (+x.dia === f.getDay()) out.push(String(c.curso || "un curso").replace(/ /g, "\u00a0")); }));
  }
  return out;
}
function dePierde(d, h, e){
  const L = deClases(d, h, e); if (!L.length) return "";
  const u = [...new Set(L)], t = u.map(c => { const n = L.filter(x => x === c).length; return u.length > 1 && n > 1 ? `${c} (${n})` : c; });
  return `Perdés ${L.length === 1 ? "una clase" : `${L.length} clases`}, de ${listaNatural(t)}.`;
}
function htmlDeMes(ym){
  const N = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(), hoy = hoyIso(), f = DEUI.f, m = +ym.slice(5) - 1;
  const Y = +ym.slice(0, 4), cu = cursosDeAnio(Y, true), M = deEscuelas(Y), cl = (iso, w) => cu.some(c => horDe(c, iso).some(h => +h.dia === w));
  const foco = f && f.d.slice(0, 7) === ym ? f.d : hoy.slice(0, 7) === ym ? hoy : `${ym}-01`, fer = [], sem = [];
  let fila = Array((fechaDe(`${ym}-01`).getDay() + 6) % 7).fill("<td></td>");
  for (let n = 1; n <= N; n++){
    const iso = `${ym}-${pad2(n)}`, d = fechaDe(iso), w = d.getDay(), X = deDia(iso), x = X.find(y => !y.e) || X[0], par = !!x && !deDelDia(iso), c = CAL[d.getFullYear()], fe = (c && c.feriados[iso]) || "", ot = fe ? "" : estadoCal(d) || "", en = f && f.d && iso >= f.d && iso <= (f.h || f.d);
    if (fe) fer.push(`<li><b>${n}</b> ${esc(cap(fe))}</li>`);
    const da = !ot && !fe && (x ? par && cu.some(c => !deDelDia(iso, c.escuela) && horDe(c, iso).some(h => +h.dia === w)) : cl(iso, w)), q = [fe, ...X.map(x => (x.t ? `${deTexto(x)}, ${DE_TXT[x.k]}` : DE_TXT[x.k]) + deEn(x)), ot, da ? x ? "tenés clases en otra escuela" : "tenés clases" : "", iso === hoy ? "hoy" : "", en ? "elegido" : ""].filter(Boolean).join(", ");
    fila.push(`<td><button type="button" class="lc-n ${x ? `de-m de-${x.k}${par ? " de-par" : ""}` : fe ? "lc-fer" : w % 6 === 0 || ot ? "lc-fin" : ""}${iso === hoy ? " lc-hoy" : ""}${en ? " de-el" : ""}" data-deday="${iso}" tabindex="${iso === foco ? 0 : -1}" aria-label="${esc(`${DIAS_SEM[w]} ${n} de ${MESES[m]}${q ? `: ${q}` : ""}`)}">${n}${da ? `<i class="de-cl"></i>` : ""}</button></td>`);
    if (fila.length === 7){ sem.push(fila); fila = []; }
  }
  if (fila.length) sem.push([...fila, ...Array(7 - fila.length).fill("<td></td>")]);
  const T = `${MESES[m]} ${ym.slice(0, 4)}`, usa = new Set(deLeer().map(x => x.k)), algunas = M.length > 1 && deLeer().some(x => x.e);
  return `<div class="lc-nav"><button type="button" class="btn btn-sm" data-demes="-1">Mes anterior</button><button type="button" class="btn btn-sm" data-demes="1">Mes siguiente</button></div>
    <div class="lc-mes"><table role="grid" aria-label="${esc(cap(T))}"><caption>${esc(cap(T))}</caption><thead><tr>${[1, 2, 3, 4, 5, 6, 0].map(d => `<th scope="col" abbr="${esc(DIAS_SEM[d])}">${esc(cap(DIAS_SEM[d]).slice(0, 2))}</th>`).join("")}</tr></thead><tbody>${sem.map(s => `<tr>${s.join("")}</tr>`).join("")}</tbody></table>${fer.length ? `<ul class="lc-fers">${fer.join("")}</ul>` : ""}</div>
    <p class="lc-ley de-ley">${Object.keys(DE_QUE).filter(k => usa.has(k)).map(k => `<span><i class="de-m de-${k}"></i>${esc(k === "sinclase" ? "Otro motivo" : DE_QUE[k][0])}</span>`).join("")}${algunas ? `<span><i class="de-m de-asueto de-par"></i>Solo en algunas escuelas</span>` : ""}<span><i class="lc-fer"></i>Feriado</span>${cl.size ? `<span><i class="de-cl"></i>Tenés clases</span>` : ""}</p>
    ${f ? "" : `<p class="hint">Tocá el día en que ${M.length > 1 ? "alguna de tus escuelas" : "tu escuela"} no tiene clases.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-de="nuevo">Escribir la fecha</button></div>`}`;
}
function htmlDeForm(){
  const f = DEUI.f; if (!f) return "";
  const O = f.op, otra = f.id && O.length > 1 && f.e.length < O.length;
  return `<h3 class="sal-t" id="de-ft" tabindex="-1"></h3>
    <div class="de-fec"><div class="f"><label for="de-desde">Día</label><input id="de-desde" type="date" value="${esc(f.d)}"></div>
      <div class="f"><label for="de-hasta">Hasta, si son varios</label><input id="de-hasta" type="date" value="${esc(f.h)}"></div></div>
    ${O.length > 1 ? `<fieldset class="de-fs de-cual"><legend>En qué escuela no hay clases</legend>${O.map((n, i) => `<label class="de-op"><input type="checkbox" name="de-esc" value="${i}"${f.e.includes(n) ? " checked" : ""}><span>${esc(n)}</span></label>`).join("")}</fieldset>` : ""}
    <fieldset class="de-fs"><legend>Qué es</legend>${Object.entries(DE_QUE).map(([k, t]) => `<label class="de-op"><input type="radio" name="de-tipo" value="${k}"${f.k === k ? " checked" : ""}><span><b>${esc(t[0])}</b><small>${esc(t[1])}</small></span></label>`).join("")}</fieldset>
    <div class="f"><label for="de-motivo">Motivo (opcional)</label><input id="de-motivo" autocomplete="off" maxlength="60" placeholder="Ej.: fiesta patronal, jornada de ESI" value="${esc(f.t)}"></div>
    <p id="de-pier"></p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-de="agregar">${f.id ? "Guardar el cambio" : "Agregar"}</button><button type="button" class="btn btn-sm" data-de="cancelar">Cancelar</button></div>${otra ? `<button type="button" class="linkbtn" data-de="otra">Cargar otro motivo para ${O.length - f.e.length === 1 ? esc(O.find(n => !f.e.includes(n))) : "las demás escuelas"}</button>` : ""}`;
}
/* Las escuelas marcadas: sin lista si son todas, vacía si falta marcar */
function deElegidas(f){ return f.op.length < 2 || f.e.length === f.op.length ? undefined : f.e; }
/* Título y aviso del formulario según las fechas, sin volver a dibujarlo */
function dePintar(){
  const f = DEUI.f, a = $("de-alm"); if (a) a.innerHTML = htmlDeMes(DEUI.mes);
  if (!f || !$("de-ft")) return;
  const d = fechaDe(f.d), ok = d && (!f.h || f.h >= f.d), T = d ? cap(deRango({d:f.d, h:ok ? f.h : ""})) : "";
  $("de-ft").textContent = f.id ? `Cambiar ${T ? lcFirst(T) : "el día"}` : T || "Nuevo día sin clases";
  let av = ""; if (d && ok && (!f.h || f.h === f.d)){ const m = d.getDay() === 0 ? "domingo" : estadoCal(d); if (m) av = `Ese día ya está sin clases en el calendario (${m}). No hace falta cargarlo.`; }
  const e = deElegidas(f), par = e && e.length;
  $("de-pier").textContent = av || (d && ok && !(e && !par) ? [dePierde(f.d, f.h, e), par && f.k === "asueto" ? "Para las licencias sigue contando como día hábil, porque en otra escuela se trabaja." : ""].filter(Boolean).join(" ") : "");
}
/* Receso y último día de un año sin calendario oficial. DEUI.cal: {ab, a, b, f}, lo que se está escribiendo, solo en memoria */
function calAnio(){ const y = new Date().getFullYear(); return [y, y + 1].find(k => (CAL[k] || {}).provisorio && (k === y || hoyIso() >= `${y}-11-01`)) || 0; }
function calDice(y){ const c = CAL[y] || {}, R = c.receso; return [R ? `receso del ${dm(fechaDe(R[0]))} al ${dm(fechaDe(R[1]))}` : "", c.fin ? `último día, el ${dm(fechaDe(c.fin))}` : ""].filter(Boolean).join(" y "); }
function htmlDeCal(){
  const y = calAnio(); if (!y) return "";
  const c = CAL[y], B = DEUI.cal || (DEUI.cal = {}), R = c.receso || ["", ""], v = {a:B.a != null ? B.a : R[0], b:B.b != null ? B.b : R[1], f:B.f != null ? B.f : c.fin || ""}, dice = calDice(y);
  const campo = (k, l) => `<div class="f"><label for="de-cal-${k}">${l}</label><input id="de-cal-${k}" type="date" data-decal="${k}" min="${y}-01-01" max="${y}-12-31" value="${esc(v[k])}" aria-describedby="de-cal-msg"></div>`;
  return `<details class="tra-abre de-cal" data-decalab=""${B.ab ? " open" : ""}><summary id="de-cal-s"><b>Receso y fin de clases de ${y}</b><small>${dice ? `${esc(cap(dice))}.${c.receso ? c.fin ? "" : " Falta el último día." : " Falta el receso."}` : "Todavía sin fechas"}</small></summary><div class="tra-mas">
    <p class="sal-cu">El calendario ${y} de Tucumán no se publicó completo. Cargá las fechas cuando las anuncien; si sabés una sola, dejá la otra vacía. Valen para ${deEscuelas(y).length > 1 ? "todas tus escuelas" : "tu escuela"}, y el calendario oficial las reemplaza cuando Lapacho lo sume.</p>
    <div class="de-fec">${campo("a", "Receso, primer día")}${campo("b", "Receso, último día")}${campo("f", "Último día de clases")}</div>
    <p id="de-cal-msg" role="status" aria-live="polite"></p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-de="calok">Guardar las fechas</button></div></div></details>`;
}
/* Guarda lo de un año. El último período de los cursos termina ese día solo si seguía en la fecha que había puesto Lapacho */
function calPoner(y, z){
  const def = `${y}-12-15`, ant = CAL[y].fin || def, o = {...calLeer()};
  if (z.receso || z.fin) o[y] = z; else delete o[y];
  prefSet("calMio", o);
  const des = CAL[y].fin || def; let n = 0;
  if (des !== ant) cdatos().cursos.forEach(c => { const p = cicloDe(c) === y && (c.periodos || [])[c.periodos.length - 1]; if (p && p.fin === ant && p.ini < des){ p.fin = des; n++; } });
  if (n) cguardar();
  renderDE(); try { renderTuDia(); refresh(); } catch (e) { logSilencioso(e); }
  return n;
}
function calGuardar(){
  const y = calAnio(), v = k => $(`de-cal-${k}`).value, a = v("a"), b = v("b"), f = v("f"), msg = $("de-cal-msg"), malo = ["a", "b", "f"].find(k => $(`de-cal-${k}`).validity.badInput);
  const m = malo ? [malo, "Esa fecha está incompleta."] : calMal(y, a, b, f);
  ["a", "b", "f"].forEach(k => $(`de-cal-${k}`).toggleAttribute("aria-invalid", false));
  if (m){ msg.textContent = m[1]; const i = $(`de-cal-${m[0]}`); i.setAttribute("aria-invalid", "true"); i.focus(); return; }
  const ant = calLeer()[y] || {}, z = {...(a ? {receso:[a, b]} : {}), ...(f ? {fin:f} : {})};
  if (JSON.stringify(ant) === JSON.stringify(z)){ msg.textContent = a || f ? "Esas fechas ya están guardadas." : "Escribí alguna fecha."; return; }
  DEUI.cal = {ab:true}; const n = calPoner(y, z);
  $("de-cal-s").focus();
  toast(a || f ? `Guardaste las fechas de ${y}.${n ? ` ${n === 1 ? "Un curso cierra" : `${n} cursos cierran`} su último período el ${dm(fechaDe(CAL[y].fin || `${y}-12-15`))}.` : ""}` : `Quitaste las fechas de ${y}.`, {label:"Deshacer", fn:() => { DEUI.cal = {ab:true}; calPoner(y, ant); }});
}
/* Abre la pantalla con esas fechas a la vista */
function calAbrir(){
  abrirDE(); if (!calAnio()) return;
  DEUI.cal = {ab:true}; renderDE(); const s = $("de-cal-s");
  s.scrollIntoView({block:"start"}); s.focus({preventScroll:true});
}
/* En junio y julio, si el receso sigue sin fecha. No avisa si ya está cargado como días sin clases */
function avisosReceso(){
  const hoy = hoyIso(), y = +hoy.slice(0, 4), c = CAL[y] || {};
  if (!c.provisorio || c.receso || hoy < `${y}-06-01` || hoy > `${y}-07-31` || !cdatos().cursos.some(x => cicloDe(x) === y)) return [];
  if (deLeer().some(x => !x.e && x.d >= `${y}-06-15` && x.d <= `${y}-08-15` && (fechaDe(deHasta(x)) - fechaDe(x.d)) / 864e5 >= 4)) return [];
  return [{f:"3", act:"calreceso", t:`Falta la fecha del receso de invierno de ${y}. Cargala y Lapacho no cuenta esos días como clases.`}];
}
function htmlDeLista(){
  const hoy = hoyIso(), L = [...deLeer()].sort((a, b) => a.d.localeCompare(b.d)), prox = L.filter(x => deHasta(x) >= hoy), pas = L.filter(x => deHasta(x) < hoy).reverse();
  const M = deEscuelas(), esc2 = M.length > 1, sinEsc = esc2 ? cursosVigentes().filter(c => !deN(c.escuela) && horTiene(c)).map(c => c.curso || "un curso") : [];
  const fila = x => { const p = dePierde(x.d, deHasta(x), x.e), R = esc(deRango(x) + deEn(x)), F = esc(deRango(x)), dn = x.e ? `En ${listaNatural(x.e)}.` : esc2 ? "En todas tus escuelas." : ""; return `<li><i class="de-m de-${x.k}${x.e && M.some(n => !deVale(x, n)) ? " de-par" : ""}"></i><div><b>${F}</b><span>${esc(x.t ? cap(x.t) : DE_QUE[x.k][0])}</span>${x.t || p || dn ? `<small>${esc([x.t ? `${DE_QUE[x.k][0]}.` : "", dn, p].filter(Boolean).join(" "))}</small>` : ""}<div class="de-bot"><button type="button" class="linkbtn" data-deedit="${esc(x.id)}" aria-label="Cambiar ${R}">Cambiar</button><button type="button" class="linkbtn lib-del" data-dequitar="${esc(x.id)}" aria-label="Quitar ${R}">Quitar</button></div></div></li>`; };
  return `${htmlDeCal()}<h3 class="sal-t">${prox.length ? "Próximos días sin clases" : "No hay días cargados de acá en adelante"}</h3>
    ${prox.length ? `<ul class="de-lista">${prox.map(fila).join("")}</ul>` : `<p class="sal-cu">Cuando la escuela avise un asueto o una jornada, marcalo en el almanaque y Lapacho corre las fechas de tus clases.</p>`}
    ${sinEsc.length ? `<p class="hint">${esc(listaNatural(sinEsc))} no ${sinEsc.length === 1 ? "tiene" : "tienen"} la escuela cargada en «Mi curso»: ahí cuentan solo los días de todas tus escuelas.</p>` : ""}
    ${pas.length ? `<details class="tra-abre" data-depas=""${DEUI.pas ? " open" : ""}><summary><b>Ya pasaron</b><small>${pas.length === 1 ? "Un día o período" : `${pas.length} días o períodos`}</small></summary><div class="tra-mas"><ul class="de-lista">${pas.map(fila).join("")}</ul></div></details>` : ""}
    <h3 class="sal-t">Compartir</h3>
    <p class="sal-cu">${L.length ? "Un colega de la misma escuela puede sumar tus días con el archivo, sin cargarlos de nuevo." : "Si un colega ya los cargó, pedile el archivo y sumalos acá."}</p>
    ${esc2 ? `<div class="f"><label for="de-cual">Escuela para pasar o sumar los días</label><select id="de-cual">${M.map(n => `<option${n === DEUI.cual ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></div>` : ""}
    <div class="cur-bar">${L.length ? `<button type="button" class="btn btn-sm" data-de="exp">Pasar a un colega</button><button type="button" class="btn btn-sm" data-de="ics">Pasar al calendario</button>` : ""}<button type="button" class="btn btn-sm" data-de="imp">Sumar desde un archivo</button><input type="file" id="de-imp" accept=".txt,.json,text/plain,application/json" hidden aria-label="Archivo con días sin clases"></div>`;
}
function renderDE(){
  const box = $("de-panel"); if (!box) return;
  if (!DEUI.mes) DEUI.mes = hoyIso().slice(0, 7);
  box.innerHTML = `<div class="de-dos"><div><div id="de-alm"></div><p id="de-msg" role="status" aria-live="polite"></p><div id="de-form">${htmlDeForm()}</div></div><div id="de-lis">${htmlDeLista()}</div></div>
    <p class="hint de-usa">Lapacho saltea estos días al poner las fechas de una secuencia, al contar los días de clase que quedan y al dejar actividades para cuando no estás. Se guardan en este dispositivo y entran en la copia de seguridad.</p>`;
  dePintar();
}
const deDecir = t => { const m = $("de-msg"); if (m) m.textContent = t; };
function deGuardar(L){ prefSet("diasEsc", L); renderDE(); try { renderTuDia(); } catch (e) { logSilencioso(e); } }
/* Abre el formulario: con un día cargado, para cambiarlo. Uno nuevo no trae ninguna escuela marcada, porque lo común es que sea de una sola */
function deAbrir(x, foco){
  const op = deNombres([...deEscuelas(), ...(x.e || [])]);
  DEUI.f = {op, e:x.e ? op.filter(n => deVale(x, n)) : x.id ? op.slice() : [], id:x.id || "", d:x.d || "", h:x.h || "", k:x.k || "asueto", t:x.t || ""};
  if (x.d) DEUI.mes = x.d.slice(0, 7);
  $("de-form").innerHTML = htmlDeForm(); deDecir(""); dePintar();
  if (foco) $(foco).focus({preventScroll:true});
  const q = matchMedia("(prefers-reduced-motion:reduce)").matches;
  $("de-ft").scrollIntoView({block:x.id ? "start" : "nearest", behavior:q ? "auto" : "smooth"});
}
function deCerrar(msg){
  DEUI.f = null; $("de-form").innerHTML = ""; dePintar(); deDecir(msg || "");
  const b = document.querySelector('#de-alm [data-deday][tabindex="0"]'); if (b) b.focus();
}
function deTocar(iso){
  const X = deDia(iso), f = DEUI.f, x = X[f && f.id ? (X.findIndex(y => y.id === f.id) + 1) % (X.length || 1) : 0];
  if (x && (!f || f.id !== x.id)) deAbrir(x);
  else if (f){ f.d = iso; if (f.h && f.h <= iso) f.h = ""; $("de-desde").value = f.d; $("de-hasta").value = f.h; dePintar(); }
  else deAbrir({d:iso});
  deFoco(iso);
}
function deFoco(iso){
  if (iso.slice(0, 7) !== DEUI.mes){ DEUI.mes = iso.slice(0, 7); dePintar(); }
  const A = $("de-alm"), b = A.querySelector(`[data-deday="${iso}"]`); if (!b) return;
  A.querySelectorAll('[data-deday][tabindex="0"]').forEach(x => { x.tabIndex = -1; }); b.tabIndex = 0; b.focus({preventScroll:true});
}
function deAgregar(){
  const f = DEUI.f; if (!f) return;
  const d = f.d, h = f.h, k = f.k, t = deLimpio(f.t), e = deElegidas(f);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)){ deDecir("Elegí el día."); $("de-desde").focus(); return; }
  if (h && h < d){ deDecir("La fecha «hasta» tiene que ser posterior al día."); $("de-hasta").focus(); return; }
  if (h && (fechaDe(h) - fechaDe(d)) / 864e5 > 60){ deDecir("Cargá como mucho 60 días seguidos."); $("de-hasta").focus(); return; }
  if (e && !e.length){ deDecir("Marcá en qué escuela no hay clases."); $("de-form").querySelector('[name="de-esc"]').focus(); return; }
  const N = {id:f.id || nuevoIdC("de"), d, h:h && h !== d ? h : "", k:DE_QUE[k] ? k : "sinclase", t, ...(e ? {e} : {})};
  const L = deLeer().slice(), otro = L.find(x => x.id !== f.id && deChoca(x, N));
  if (otro){ deDecir(`Se superpone con ${deRango(otro)}${deEn(otro)} (${deTexto(otro)}), que ya está cargado.`); $("de-desde").focus(); return; }
  const i = L.findIndex(x => x.id === f.id && f.id);
  if (i < 0) L.push(N); else L[i] = N;
  DEUI.mes = d.slice(0, 7); DEUI.f = null; deGuardar(L);
  deDecir(`Listo: ${deRango(N)}, ${deTexto(N)}${deEn(N)}. Lapacho ya no ${N.h ? "cuenta esos días" : "cuenta ese día"} como de clases${N.e ? ` en ${N.e.length === 1 ? "esa escuela" : "esas escuelas"}` : ""}.`); deFoco(d);
}
function deQuitar(id){
  const x = deLeer().find(y => y.id === id); if (!x) return;
  if (DEUI.f && DEUI.f.id === id) DEUI.f = null;
  deGuardar(deLeer().filter(y => y.id !== id)); deFoco(deFocoMes());
  toast(`Quitaste ${deRango(x)}${deEn(x)}.`, {label:"Deshacer", fn:() => { const L = deLeer().slice(); if (!L.some(y => y.id === id || deChoca(y, x))) L.push(x); deGuardar(L); }});
}
const deFocoMes = () => { const b = document.querySelector('#de-alm [data-deday][tabindex="0"]'); return b ? b.dataset.deday : `${DEUI.mes}-01`; };
async function deIcs(){
  /* icsArchivo arma eventos de un día: los de varios días se pasan uno por día */
  const todos = [];
  deLeer().forEach(x => { for (let iso = x.d, k = 0; iso <= deHasta(x) && k < 61; iso = lcMas(iso, 1), k++) if (fechaDe(iso).getDay() % 6 || (x.d === deHasta(x) && fechaDe(iso).getDay())) todos.push({uid:`esc-${x.id}-${iso}`, f:iso, t:`Sin clases${deEn(x)}: ${deTexto(x)}`, desc:DE_TIPOS[x.k]}); });
  if (!todos.length){ toast("No hay días de semana para pasar al calendario."); return; }
  await guardarArchivo("dias-sin-clases.ics", new Blob([icsArchivo(todos)], {type:"text/calendar"}), "Calendario descargado. Abrilo con Google Calendar o el calendario del celular.");
}
/* Compartir los días con colegas de la misma escuela: un archivo chico, sin datos personales */
async function deExportar(){
  const cual = $("de-cual") ? $("de-cual").value : "", L = deLeer().filter(x => !cual || deVale(x, cual)).map(x => ({d:x.d, h:x.h || "", k:x.k, t:x.t || ""}));
  if (!L.length){ deDecir(`No hay días cargados en ${cual}.`); return; }
  const txt = JSON.stringify({app:"Lapacho", tipo:"dias-sin-clases", version:1, ...(cual ? {escuela:cual} : {}), dias:L}, null, 1);
  await guardarArchivo("dias-sin-clases-de-la-escuela.txt", new Blob([txt], {type:"text/plain"}), "Archivo descargado. Mandáselo a tus colegas: lo suman en «Días sin clases de tu escuela › Sumar desde un archivo».");
}
async function deImportar(file){
  try {
    if (!file || file.size > 200000) throw new Error("tam");
    const o = JSON.parse(await file.text());
    if (!o || o.tipo !== "dias-sin-clases" || !Array.isArray(o.dias)) throw new Error("tipo");
    const L = deLeer().slice(), M = deEscuelas(); let n = 0;
    /* el archivo es de una escuela: si dice cuál y es una de las tuyas, va ahí; si no, a la elegida */
    const cual = M.length < 2 ? "" : M.find(m => deN(m) === deN(typeof o.escuela === "string" ? o.escuela : "")) || ($("de-cual") ? $("de-cual").value : M[0]);
    o.dias.slice(0, 200).forEach(x => {
      if (!x || !/^\d{4}-\d{2}-\d{2}$/.test(x.d || "") || !DE_TIPOS[x.k]) return;
      const h = /^\d{4}-\d{2}-\d{2}$/.test(x.h || "") && x.h > x.d && (fechaDe(x.h) - fechaDe(x.d)) / 864e5 <= 60 ? x.h : "";
      const N = {id:nuevoIdC("de"), d:x.d, h, k:x.k, t:deLimpio(x.t), ...(cual ? {e:[cual]} : {})};
      if (L.some(y => deChoca(y, N))) return;
      L.push(N); n++;
    });
    if (n) deGuardar(L);
    deDecir(n ? `Se ${n === 1 ? "sumó 1 día" : `sumaron ${n} días`}${cual ? ` en ${cual}` : ""}. Los que ya tenías no se repiten.` : "No había días nuevos para sumar.");
  } catch (e) {
    logSilencioso(e);
    deDecir("Ese archivo no es una lista de días sin clases de Lapacho. No se cambió nada.");
  }
}
function abrirDE(){ DEUI = {mes:"", f:null, pas:false, cal:null}; renderDE(); abrirDialogo("diasesc"); }
function avisosDiasEsc(){
  const hoy = hoyIso(), lim = lcMas(hoy, 7);
  return deLeer().filter(x => x.d <= lim && deHasta(x) >= hoy).map(x => ({f:x.d < hoy ? hoy : x.d, act:"diasesc", t:`${x.d <= hoy ? "Hoy" : dm(fechaDe(x.d))}: ${deTexto(x)}. No hay clases en ${x.e ? listaNatural(x.e) : deEscuelas().length > 1 ? "ninguna de tus escuelas" : "tu escuela"}.`}));
}

/* ---------- 3. Licencias: nota de pedido y clases que se pierden ---------- */
function lcClasesPerdidas(r){
  const out = [], cursos = (cdatos().cursos || []).filter(horTiene);
  if (!cursos.length) return out;
  for (let iso = r.ini, k = 0; iso <= r.hasta && k < 400; iso = lcMas(iso, 1), k++){
    const d = fechaDe(iso); if (d.getDay() === 0 || estadoCal(d)) continue;
    const suyos = cursosDeAnio(d.getFullYear(), true).filter(c => !deDelDia(iso, c.escuela) && (!r.escuela || deN(c.escuela) === deN(r.escuela)));
    cursos.filter(c => suyos.includes(c)).forEach(c => horDe(c, iso).filter(h => +h.dia === d.getDay()).forEach(h => out.push({iso, c, h})));
  }
  return out.sort((a, b) => a.iso.localeCompare(b.iso) || (a.h.ini || "").localeCompare(b.h.ini || ""));
}
/* Las escuelas donde se pierden clases: la nota y la guía van a cada una, solo con sus cursos */
function lcEscuelas(r){
  const E = deNombres(lcClasesPerdidas(r).map(x => x.c.escuela || "").filter(Boolean)); if (E.length) return E;
  return [r.escuela || (cdatos().cursos.find(c => c.escuela) || {}).escuela || val("institucion") || ""];
}
const lcPorEsc = (r, k, t, cls) => { const E = lcEscuelas(r); return E.map((n, i) => `<button type="button" class="btn btn-sm${cls && !i ? " btn-primary" : ""}" data-${k}="${esc(n)}">${t}${E.length > 1 ? ` para ${esc(n)}` : ""} (Word)</button>`).join(""); };
function htmlClasesPerdidas(r){
  const cursos = (cdatos().cursos || []).filter(horTiene);
  if (!cursos.length) return "";
  const P = lcClasesPerdidas(r);
  if (!P.length) return `<h3 class="lic-h">Qué clases perdés</h3><p class="hint">Según tu horario, en esos días no tenés clases.</p>`;
  const L = P.slice(0, 30).map(x => `<li><b>${esc(lcDia(x.iso))}</b>${x.h.ini ? `, ${esc(x.h.ini)}` : ""}: ${esc(x.c.curso)}, ${esc(nombreMateria(x.c.materia))}</li>`).join("");
  return `<h3 class="lic-h">Qué clases perdés (${P.length})</h3><ul class="lc-perd">${L}</ul>${P.length > 30 ? `<p class="hint">Y ${P.length - 30} más.</p>` : ""}
    <div class="cur-bar">${lcPorEsc(r, "lcsupl", "Guía para el suplente")}</div>
    <p class="hint">Según tu horario de Mi curso, sin contar feriados, receso ni los días sin clases de tu escuela.</p>`;
}
function htmlCalcLic(r){
  const h = htmlCalcLicBase(r).replace('<div class="cur-bar">', () => `<div class="cur-bar">${lcPorEsc(r, "lcnota", "Nota de pedido", 1)}`);
  let extra = ""; try { extra = htmlClasesPerdidas(r); } catch (e) { logSilencioso(e); }
  return extra ? h.replace(/<\/div>\s*$/, extra + "</div>") : h;
}
/* «por enfermedad…», pero «anual ordinaria» y «gremial» */
function licFrase(l){ const n = nombreLicNota(l); return /^(anual|gremial)\b/.test(n) ? n : `por ${n}`; }
function nombreLicNota(l){ return lcFirst(String(l.n || "licencia").replace(/^licencia\s+(por\s+)?/i, "").replace(/\s*\(.*?\)\s*$/, "")); }
function modeloNotaLic(r, nom){
  const l = r.l, doc = nombreDocente() || val("docente") || "", E = lcEscuelas(r), escuela = nom || E[0];
  const uno = r.ini === r.hasta, unidad = r.n === 1 ? (l.u === "corridos" ? "día corrido" : l.u === "habiles" ? "día hábil" : "día") : U_TXT[l.u] || "días";
  const cuando = uno ? `el día ${fechaCarta(r.ini)}` : `desde el ${fechaCarta(r.ini)} hasta el ${fechaCarta(r.hasta)} inclusive`;
  const P = (() => { try { return lcClasesPerdidas(r); } catch (e) { logSilencioso(e); return []; } })().filter(x => E.length < 2 || deN(x.c.escuela) === deN(escuela));
  const cursosAf = [...new Set(P.map(x => x.c.curso).filter(Boolean))];
  const cuerpo = [SALUDO_FORMAL,
    `Me dirijo a usted, en mi carácter de docente de este establecimiento, a fin de solicitar licencia ${licFrase(l)}${l.art ? `, según el ${l.art} del régimen de licencias docentes` : ""}, ${cuando}, por un total de ${r.n} ${unidad}.`,
    l.id === "sangre" ? "Presentaré el certificado del banco de sangre que acredita la donación." : "Oportunamente presentaré la documentación respaldatoria que corresponda.",
    cursosAf.length ? `Durante esos días dejaré previstas las actividades para ${cursosAf.length === 1 ? "el curso" : "los cursos"} a mi cargo (${cursosAf.join(", ")}), a fin de que puedan continuar con su trabajo.` : "",
    "Sin otro particular, saludo a usted atentamente."].filter(Boolean).join("\n\n");
  return {inst:doc || "Documento personal", titulo:"Nota de pedido de licencia", subtitulo:l.n, faltaSub:"", datos:[],
    secs:[...seccionesCarta({lugarFecha:lineaLugarFecha(escuela), dest:["Señor/a Director/a", escuela || "____________________________", "S/D"], ref:`Solicitud de licencia ${licFrase(l)}`, cuerpo}),
      {h:"", sinH:true, der:true, body:`______________________________\n${doc || "Firma y aclaración"}\nDNI: ____________________`},
      {h:"Constancia de recepción", body:"Recibida el ____/____/______ a las ______ h.\nFirma y sello: ______________________"}],
    firmas:null};
}

/* ---------- 4. Muestra: avisos, calendario, carteles y autorización de imagen ---------- */
function avisosMuestra(){
  const m = muDatos(); if (!m.fecha || !fechaDe(m.fecha)) return [];
  const hoy = hoyIso(), falta = Math.round((fechaDe(m.fecha) - fechaDe(hoy)) / 864e5);
  const E = muEtapas(m); if (hoy < lcMas(E[0].iso, -2)) return [];
  const sig = E.find(e => e.iso >= hoy);
  if (!sig) return [];
  const cuando = falta === 0 ? "es hoy" : falta === 1 ? "es mañana" : falta > 0 ? `faltan ${falta} días` : "ya pasó";
  const paso = sig.iso === hoy ? "Hoy" : `Para el ${dm(fechaDe(sig.iso))}`;
  return [{f:sig.iso, act:"muestra", t:`${muNombre(m)}: ${cuando}. ${paso}: ${lcFirst(sinPunto(sig.t))}.`}];
}
async function muIcs(){
  const m = muDatos(); if (!m.fecha){ toast("Primero poné la fecha de la muestra."); const f = $("mu-fecha"); if (f) f.focus(); return; }
  const L = muEtapas(m).filter(e => e.iso >= hoyIso()); if (!L.length){ toast("Las fechas de esta muestra ya pasaron."); return; }
  const ev = L.map((e, i) => ({uid:`muestra-${m.fecha}-${MU_PASOS.findIndex(p => p[0] === e.off)}`, f:e.iso, t:e.off === 0 ? muNombre(m) : `${muNombre(m)}: ${lcFirst(sinPunto(e.t))}`, desc:e.t, aviso:true, ...(e.off === 0 && m.hIni ? {hora:m.hIni, horaFin:m.hFin || m.hIni} : {})}));
  await guardarArchivo("muestra-de-la-escuela.ics", new Blob([icsArchivo(ev)], {type:"text/calendar"}), "Cronograma descargado. Abrilo con Google Calendar o el calendario del celular: trae un aviso el día antes de cada etapa.");
}
function muCarteles(){
  const m = muDatos();
  return muStands(m.stands).filter(s => s.tema || s.curso);
}
function modeloMuestra(doc){
  const m = muDatos();
  if (doc === "imagen"){
    const esc0 = muEscuela();
    const cuando = m.fecha ? `el ${fechaCarta(m.fecha)}` : "el día de la muestra";
    const cuerpo = [`Por la presente, la escuela solicita autorización para tomar fotografías y videos de su hijo o hija durante la ${lcFirst(muNombre(m))}, que se realizará ${cuando}${m.lugar ? ` en ${m.lugar}` : ""}.`,
      "Las imágenes se usarán solo con fines educativos e institucionales: carteleras de la escuela, el registro del proyecto y los canales oficiales de comunicación de la institución. No se publicarán junto con el nombre completo ni con otros datos personales del estudiante, y no se cederán a terceros.",
      "La autorización es voluntaria y puede retirarse en cualquier momento, avisando por escrito a la escuela. Si no se autoriza, el estudiante participa igual de la muestra y se cuida que no aparezca en las imágenes.",
      "Marco: derecho a la imagen (art. 53 del Código Civil y Comercial de la Nación) y protección de los datos personales (Ley 25.326)."].join("\n\n");
    return {inst:esc0, titulo:"Autorización de uso de imagen", subtitulo:muNombre(m), faltaSub:"", datos:[],
      secs:[...seccionesCarta({lugarFecha:lineaLugarFecha(esc0), dest:["Señores padres, madres o responsables", "S/D"], ref:"Autorización de uso de imagen", cuerpo}),
        {h:"", sinH:true, der:true, body:`______________________________\n${m.resp || "Responsable de la organización"}`},
        {h:"Autorización de la familia", body:"Yo, ______________________________________, DNI ______________, responsable de ______________________________________, del curso ________, \n[  ] autorizo     [  ] no autorizo\na que se tomen y usen fotografías y videos de mi hijo o hija en la muestra, en las condiciones indicadas en esta nota.\nFirma: ______________________   Aclaración: ______________________   Fecha: ____/____/______"}],
      firmas:null};
  }
  if (doc === "carteles"){
    const S = muCarteles();
    return {inst:"", titulo:"Carteles de los stands", subtitulo:muNombre(m), faltaSub:"", datos:[],
      secs:S.length ? S.map((s, i) => ({h:s.tema || s.curso, pageBreak:i > 0, body:[s.curso, s.resp].filter(Boolean).join(" · ") || " "}))
        : [{h:"Todavía no hay stands", body:"Sumá los stands al recorrido y acá aparece un cartel por cada uno, en hoja A4 apaisada, para imprimir y pegar en la mesa."}],
      firmas:null};
  }
  return modeloMuestra48(doc);
}
var xmlTxt = t => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function muTamTema(t){ const n = String(t || "").length; return n <= 22 ? 120 : n <= 40 ? 96 : n <= 70 ? 72 : 56; }
async function muCartelesDocx(){
  const m = muDatos(), S = muCarteles();
  if (!S.length){ toast("Primero sumá un stand al recorrido."); return; }
  const files = await docxArchivos({inst:"", titulo:"Carteles", subtitulo:"", datos:[], secs:[{h:"", sinH:true, body:" "}], firmas:null});
  const W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const p = (txt, sz, o = {}) => `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="${o.antes || 0}" w:after="${o.desp || 120}"/></w:pPr><w:r><w:rPr>${o.b ? "<w:b/>" : ""}<w:color w:val="${o.col || "1C1D1B"}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${xmlTxt(txt)}</w:t></w:r></w:p>`;
  const salto = `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;
  const body = S.map((s, i) => (i ? salto : "") + p(muNombre(m), 36, {col:"555555", antes:1400, desp:600}) + p(s.tema || s.curso, muTamTema(s.tema || s.curso), {b:true, desp:500}) + (s.tema && s.curso ? p(s.curso, 64, {desp:200}) : "") + (s.resp ? p(s.resp, 40, {col:"444444"}) : "")).join("");
  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document xmlns:w="${W}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${body}<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/><w:vAlign w:val="center"/></w:sectPr></w:body></w:document>`;
  const f = files.find(x => x.name === "word/document.xml"); if (f) f.data = docXml;
  await guardarArchivo("carteles-de-los-stands.docx", zipStore(files), "Carteles descargados: uno por hoja A4 apaisada.");
}
async function muCartelesPdf(){
  const m = muDatos(), S = muCarteles();
  if (!S.length){ toast("Primero sumá un stand al recorrido."); return; }
  try {
    const J = await cargarJsPDF();
    const doc = new J({unit:"pt", format:"a4", orientation:"landscape"});
    const W = 841.89, H = 595.28, CW = W - 120;
    S.forEach((s, i) => {
      if (i) doc.addPage();
      doc.setFont("helvetica", "normal"); doc.setFontSize(18); doc.setTextColor(85, 85, 85); doc.text(muNombre(m), W / 2, 80, {align:"center"});
      const tt = s.tema || s.curso, sz = muTamTema(tt) / 2;
      doc.setFont("helvetica", "bold"); doc.setFontSize(sz); doc.setTextColor(28, 29, 27);
      const L = doc.splitTextToSize(tt, CW), alto = L.length * sz * 1.15;
      let y = Math.max(150, H / 2 - alto / 2 - 20) + sz;
      doc.text(L, W / 2, y, {align:"center", lineHeightFactor:1.15}); y += alto + 30;
      doc.setFont("helvetica", "normal");
      if (s.tema && s.curso){ doc.setFontSize(32); doc.text(s.curso, W / 2, y, {align:"center"}); y += 44; }
      if (s.resp){ doc.setFontSize(20); doc.setTextColor(68, 68, 68); doc.text(s.resp, W / 2, y, {align:"center"}); }
    });
    await guardarArchivo("carteles-de-los-stands.pdf", doc.output("blob"), "Carteles descargados: uno por hoja A4 apaisada.");
  } catch (e) {
    registrarError("muCartelesPdf", e, "aviso");
    toast("Para el PDF hace falta conexión. Descargalos en Word.");
  }
}
/* ---------- 5. «Tu día»: repasar la clase de hoy ---------- */
function planParaRepasar(c){
  try { const s = claseDeHoy(c), e = libLeer().find(x => x.id === s.planId); return e && ["clase", "secuencia"].includes(e.data.modo) ? e : null; } catch (e) { logSilencioso(e); return null; }
}
function renderTuDiaV71(){
  renderTuDiaBase();
  try {
    const ul = document.querySelector("#tudia .td-clases"); if (!ul) return;
    const cl = clasesDeHoy();
    [...ul.children].forEach((li, i) => { const x = cl[i]; if (!x || li.classList.contains("td-e-fue") || li.querySelector("[data-tdrep]") || !planParaRepasar(x.c)) return; li.classList.add("td-conrep"); const html = `<button type="button" class="btn btn-sm td-rep" data-tdrep="${esc(x.c.id)}" aria-label="Repasar la clase de ${esc(x.c.curso)}">Repasar</button>`; const au = li.querySelector("[data-aula]"), bt = li.querySelector(".td-bts"); if (bt) bt.insertAdjacentHTML("beforeend", html); else if (au) au.insertAdjacentHTML("beforebegin", html); else li.insertAdjacentHTML("beforeend", html); });
  } catch (e) { logSilencioso(e); }
}
function repasarDeHoy(cid){
  const c = (cdatos().cursos || []).find(x => x.id === cid); if (!c) return;
  const e = planParaRepasar(c); if (!e){ toast("No hay una planificación de clase o secuencia guardada para este curso."); return; }
  if (state.planId !== e.id){ save(); cargarPlan(e, e.id); }
  try { if (document.querySelector(".app.nav-app")) irSeccion("plan"); } catch (err) { logSilencioso(err); }
  irALibreto();
}

/* ---------- 6. Mi curso › Cierre: período de acompañamiento ---------- */
function acpAlumnos(c, inst){ return alumnosActivos(c).filter(a => condicion(c, a.id).k === inst); }
function acpEncuentros(c, desde, hasta){
  const out = [];
  for (let iso = desde, k = 0; iso <= hasta && k < 120 && out.length < 15; iso = lcMas(iso, 1), k++){
    const d = fechaDe(iso); if (lcFinde(d) || lcFeriadoBase(iso) || deDelDia(iso, c.escuela)) continue;
    const dias = horDe(c, iso).map(h => +h.dia).filter(d => d >= 1 && d <= 5);
    if (dias.length && !dias.includes(d.getDay())) continue;
    out.push(iso);
  }
  return out;
}
function modeloAcomp(c, inst, desde, hasta){
  const als = acpAlumnos(c, inst), E = acpEncuentros(c, desde, hasta);
  const cont = [...new Set(als.flatMap(a => itemsLista(((c.recup || {})[a.id] || {}).cont || "").filter(Boolean)).map(x => sinPunto(x.trim())).filter(Boolean))];
  const lista = cont.length ? cont : (contenidosSugeridos(c) || []).map(x => sinPunto(String(x)));
  const nInst = inst === "dic" ? "diciembre" : "febrero/marzo";
  const medio = E.length > 2 ? E.slice(1, -1) : E.length === 2 ? [E[0]] : E;
  const reparto = medio.map((_, i) => lista.filter((_, j) => j % Math.max(1, medio.length) === i));
  const filas = E.map((iso, i) => {
    const ult = E.length > 1 && i === E.length - 1, pri = E.length > 2 && i === 0;
    const k = medio.indexOf(iso);
    const temas = ult ? "Integración de los contenidos" : pri ? "Diagnóstico de lo que falta" : (reparto[k] || []).join("; ") || "Repaso de los contenidos adeudados";
    const prop = ult ? "Evaluación de la instancia: la producción o la prueba acordada." : pri ? "Qué recuerdan y qué les cuesta; acuerdo de trabajo y de entregas." : "Explicación breve, resolución guiada y práctica sin mirar la carpeta; consulta individual.";
    return [`${cap(diaCorto(fechaDe(iso)))}`, `Encuentro ${i + 1}`, temas, prop];
  });
  const cols = E.slice(0, 8);
  const nombres = als.length ? als.map(a => a.n) : Array.from({length:5}, () => "");
  return {inst:c.escuela, titulo:"Período de acompañamiento", subtitulo:`${nombreCurso(c)} · ${cap(nInst)}`, faltaSub:"Curso", datos:[...datosBaseCurso(c), ["Período", `${fechaCortaIso(desde)} al ${fechaCortaIso(hasta)}`]],
    secs:[
      {h:"Propósito", body:`Acompañar a quienes tienen que completar los aprendizajes de ${nombreMateria(c.materia) || "el espacio curricular"} en la instancia de ${nInst}, con encuentros que retoman los contenidos adeudados, práctica guiada y una evaluación al final.`},
      {h:"Contenidos a trabajar", body:toList(lista.length ? lista : ["Completar con los contenidos adeudados."])},
      E.length ? {h:"Cronograma de encuentros", tableOnly:true, table:{head:["Fecha", "Encuentro", "Contenidos", "Propuesta"], rows:filas}}
        : {h:"Cronograma de encuentros", body:"Entre esas fechas no hay días hábiles con clases de este curso. Revisá las fechas o tu horario."},
      {h:"Seguimiento", tableOnly:true, table:{head:["Estudiante", ...cols.map(iso => dm(fechaDe(iso))), "Entregó", "Resultado"], rows:nombres.map(n => [n, ...cols.map(() => ""), "", ""])}},
      {h:"Criterios", body:toList(["Asiste a los encuentros y trabaja en las actividades propuestas.", "Explica los contenidos con vocabulario específico.", "Resuelve las actividades mostrando el procedimiento.", "Entrega las producciones acordadas en las fechas fijadas."])}
    ], firmas:null};
}
async function acpBajar(c, fmt){
  const inst = cerInst(c), desde = ($("acp-desde") || {}).value, hasta = ($("acp-hasta") || {}).value, msg = $("acp-msg");
  if (!desde || !hasta){ if (msg) msg.textContent = "Poné las fechas de inicio y de fin del período."; ($(!desde ? "acp-desde" : "acp-hasta") || {focus(){}}).focus(); return; }
  if (hasta < desde){ if (msg) msg.textContent = "La fecha de fin tiene que ser posterior a la de inicio."; return; }
  if (msg) msg.textContent = "";
  await bajarDoc(modeloAcomp(c, inst, desde, hasta), `acompanamiento-${inst}-${slug(c.curso)}`, fmt);
}

/* ---------- Novedades de la búsqueda de herramientas ---------- */
try {
  CT_RUTAS.push(
    {id:"calreceso", t:"Receso y fin de clases", d:"Cargá las fechas del año cuando las anuncien.", a:() => calAbrir(), p:[[/receso|vacaciones de (invierno|julio)|(fin|ultimo dia|terminan|cierre) (de |las )*clases/, 6]]},
    {id:"diasesc", t:"Días sin clases de tu escuela", d:"Asuetos, jornadas institucionales y receso que Lapacho saltea.", a:() => abrirDE(), p:[[/asueto|jornada institucional|dia sin clases|dias sin clases|no hay clases|suspension de clases|fiesta patronal/, 6]]},
    {id:"notalic", t:"Nota de pedido de licencia", d:"Licencias y feriados: calculá los días y bajá la nota para firmar.", a:() => abrirLicCalc(), p:[[/nota (de|para) (pedido de |pedir |solicitar )?(una )?licencia|pedir (una )?licencia/, 6]]},
    {id:"acomp", t:"Período de acompañamiento", d:"Mi curso › Cierre: encuentros de diciembre y febrero.", a:ctMC("cierre"), p:[[/periodo de (acompanamiento|orientacion|apoyo)|mesas? de diciembre|recuperatorio|intensificacion|van a diciembre/, 6]]}
  );
} catch (e) { logSilencioso(e); }

function init59(){
  try {
    const b = $("btn-diasesc"); if (b) b.addEventListener("click", abrirDE);
    const D = $("diasesc");
    if (D && !D.dataset.ok){
      D.dataset.ok = "1";
      D.addEventListener("change", e => { if (e.target.id === "de-cual") DEUI.cual = e.target.value; if (e.target.id === "de-imp"){ const f = e.target.files && e.target.files[0]; const copia = f ? new File([f], f.name, {type:f.type}) : null; e.target.value = ""; deImportar(copia); } });
      D.addEventListener("click", e => {
        const a = e.target.closest("[data-de]"), q = e.target.closest("[data-dequitar]");
        if (a && a.dataset.de === "agregar") deAgregar();
        else if (a && a.dataset.de === "calok") calGuardar();
        else if (a && a.dataset.de === "ics") deIcs();
        else if (a && a.dataset.de === "exp") deExportar();
        else if (a && a.dataset.de === "imp"){ const f = $("de-imp"); if (f) f.click(); }
        else if (a && a.dataset.de === "nuevo") deAbrir({}, "de-desde");
        else if (a && a.dataset.de === "otra"){ const f = DEUI.f; deAbrir({d:f.d, h:f.h, e:f.op.filter(n => !f.e.includes(n))}, "de-motivo"); }
        else if (a && a.dataset.de === "cancelar") deCerrar();
        else if (q) deQuitar(q.dataset.dequitar);
        const di = e.target.closest("[data-deday]"), me = e.target.closest("[data-demes]"), ed = e.target.closest("[data-deedit]");
        if (di) deTocar(di.dataset.deday);
        else if (me){ DEUI.mes = lcMesMas(DEUI.mes, +me.dataset.demes); dePintar(); $("de-alm").querySelector(`[data-demes="${me.dataset.demes}"]`).focus({preventScroll:true}); }
        else if (ed){ const x = deLeer().find(y => y.id === ed.dataset.deedit); if (x) deAbrir(x, "de-ft"); }
      });
      D.addEventListener("input", e => {
        const f = DEUI.f, i = e.target;
        if (i.dataset.decal){ (DEUI.cal = DEUI.cal || {ab:true})[i.dataset.decal] = i.value; return; }
        if (!f) return;
        if (i.id === "de-desde"){ f.d = i.value; if (f.d && +f.d.slice(0, 4) > 2000) DEUI.mes = f.d.slice(0, 7); dePintar(); }
        else if (i.id === "de-hasta"){ f.h = i.value; dePintar(); }
        else if (i.id === "de-motivo") f.t = i.value;
        else if (i.name === "de-tipo"){ f.k = i.value; dePintar(); }
        else if (i.name === "de-esc"){ f.e = f.op.filter((n, k) => D.querySelector(`[name="de-esc"][value="${k}"]`).checked); dePintar(); }
      });
      D.addEventListener("toggle", e => { if (e.target.matches("[data-depas]") && e.target.isConnected) DEUI.pas = e.target.open; if (e.target.matches("[data-decalab]") && e.target.isConnected) (DEUI.cal = DEUI.cal || {}).ab = e.target.open; }, true);
      /* Si se abrió desde «Clases», la cuenta se actualiza al volver */
      D.addEventListener("close", () => {
        if (!$("micurso").open || (state.tabs || {}).cur !== "clases") return;
        setTab("cur", "clases"); D._focoPrevio = $("cla-h") || D._focoPrevio;
      });
      /* Las flechas recorren los días; Re Pág y Av Pág, los meses */
      D.addEventListener("keydown", e => {
        const b = e.target.closest("[data-deday]"); if (!b) return;
        const iso = b.dataset.deday, m = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-7, ArrowDown:7}[e.key];
        if (m){ e.preventDefault(); deFoco(lcMas(iso, m)); }
        else if (e.key === "PageUp" || e.key === "PageDown"){ e.preventDefault(); const ym = lcMesMas(iso.slice(0, 7), e.key === "PageUp" ? -1 : 1), u = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(); deFoco(`${ym}-${pad2(Math.min(+iso.slice(8), u))}`); }
      });
    }
    const LCD = $("licalc");
    if (LCD && !LCD.dataset.ok59){
      LCD.dataset.ok59 = "1";
      LCD.addEventListener("click", e => {
        const nt = e.target.closest("[data-lcnota]"), su = e.target.closest("[data-lcsupl]");
        if (nt && LC.r){ const n = nt.dataset.lcnota; bajarDoc(modeloNotaLic(LC.r, n), `nota-pedido-licencia-${lcEscuelas(LC.r).length > 1 ? slug(n) + "-" : ""}${LC.r.ini}`, "docx", "Nota descargada. Revisala, firmala y presentala en la dirección."); return; }
        if (su) bajarSuplenteLic(su.dataset.lcsupl);
      });
    }
    document.addEventListener("click", e => {
      if (e.target.closest('[data-tdact="calreceso"], [data-calir]')){ e.stopImmediatePropagation(); calAbrir(); return; }
      const t = e.target.closest('[data-tdact="muestra"], [data-tdact="diasesc"]');
      if (t){ e.stopImmediatePropagation(); if (t.dataset.tdact === "muestra") abrirMuestra(); else abrirDE(); return; }
      const r = e.target.closest("[data-tdrep]");
      if (r){ e.stopImmediatePropagation(); repasarDeHoy(r.dataset.tdrep); return; }
      const ac = e.target.closest("[data-acp]");
      if (ac){ e.stopImmediatePropagation(); const c = cursoSel(); if (c) acpBajar(c, ac.dataset.acp); }
    }, true);
  } catch (e) { registrarError("init59", e, "aviso"); }
}


