/* ============================================================
   Versión 120: seguimiento del curso, segunda vuelta
   - Ficha del estudiante: el gráfico de notas suma el promedio del curso en cada evaluación (para ver si
     la nota baja es del estudiante o de todo el curso); «Acuerdos para revisar» con «Ya lo revisé», y
     anotar en conducta (positivo o a mejorar) sin salir de la ficha.
   - Informe de seguimiento del curso (Word): señales de riesgo con la última intervención y el próximo
     paso, faltas seguidas con el aviso a la familia, acuerdos para revisar y acciones previstas. Para la
     reunión con preceptoría, el equipo de orientación o la dirección.
   - «Tu día»: avisa cuando alguien lleva 3 faltas seguidas o más y no hay una intervención registrada
     desde que empezó a faltar; el aviso abre su ficha.
   ============================================================ */
function promCursoEval(c, eid){
  const v = alumnosActivos(c).map(a => notaEval(c, a.id, eid)).filter(x => x != null);
  return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null;
}
function refrescarFichaEst(aid, foco){
  const c = cursoSel(), b = $("est-dlg-body"), ab = $("est-dlg") && $("est-dlg").open && $("est-dlg-sel").value === aid;
  if (c && b && ab) b.innerHTML = htmlFichaEst(c, aid);
  try { reCur(); } catch (e) { logSilencioso(e); }
  try { renderTuDia(); } catch (e) { logSilencioso(e); }
  if (ab && foco && $(foco)) $(foco).focus({preventScroll:true});
}
function revisadoFichaEst(id, aid){
  const c = cursoSel(); if (!c) return;
  const x = (c.interv || []).find(y => y.id === id); if (!x) return;
  x.hecho = true; cguardar(); refrescarFichaEst(aid, "est-dlg-t");
  toast("Listo, quedó como retomado.", {label:"Deshacer", fn:() => { x.hecho = false; cguardar(); refrescarFichaEst(aid, "est-dlg-t"); }});
}
function condFichaEst(tipo, aid){
  const c = cursoSel(), inp = $("est-cond-t"); if (!c || !inp) return;
  const t = inp.value.trim().replace(/\s+/g, " ").slice(0, 120);
  if (!t){ toast("Escribí qué pasó antes de anotarlo."); inp.focus(); return; }
  if (!Array.isArray(c.cond)) c.cond = [];
  const x = {id:nuevoIdC("k"), aid, f:hoyIso(), tipo:tipo === "+" ? "+" : "-", t, ts:Date.now()}; c.cond.push(x);
  if (cguardar()){ delete FIC.bor[aid]; refrescarFichaEst(aid, "est-cond-t"); toast(tipo === "+" ? "Registro positivo anotado." : "Registro a mejorar anotado.", {label:"Deshacer", fn:() => { c.cond = c.cond.filter(k => k.id !== x.id); cguardar(); refrescarFichaEst(aid, "est-cond-t"); }}); }
}
/* ---------- Informe de seguimiento del curso ---------- */
function ultimaInterv(c, aid){ return (c.interv || []).filter(x => x.aid === aid).sort((x, y) => (y.f || "").localeCompare(x.f || ""))[0] || null; }
function modeloSeguimiento(c){
  const al = alumnosActivos(c), hoy = hoyIso(), p = perVer(c);
  let R = []; try { R = riesgoAlumnos(c); } catch (e) { logSilencioso(e); }
  const seg = al.map(a => ({a, s:faltasSeguidas(c, a.id)})).filter(x => x.s.n >= 3).sort((x, y) => y.s.n - x.s.n);
  const pend = (c.interv || []).filter(x => x.rev && !x.hecho && al.some(a => a.id === x.aid)).sort((x, y) => x.rev.localeCompare(y.rev));
  const nom = aid => (al.find(a => a.id === aid) || {}).n || "";
  const sinInt = R.filter(r => { const u = ultimaInterv(c, r.a.id); return !u || u.f < (() => { const d = new Date(); d.setDate(d.getDate() - 30); return isoDe(d); })(); });
  const st = estadisticas(c, p);
  const res = [`Estudiantes: ${al.length}.`];
  if (st.asis != null) res.push(`Asistencia media del ${nombrePeriodo(c, p)}: ${st.asis} %.`);
  if (st.conNota) res.push(`Con nota en el ${nombrePeriodo(c, p)}: ${st.conNota}; por debajo de ${fmtN(aprobC(c))}: ${st.conNota - st.aprob}.`);
  res.push(R.length ? `Con señales de riesgo: ${R.length}${sinInt.length ? ` (${sinInt.length} sin una intervención en los últimos 30 días)` : ""}.` : "Sin estudiantes con señales de riesgo.");
  if (seg.length) res.push(`Con 3 faltas seguidas o más: ${seg.length}.`);
  if (pend.length) res.push(`Acuerdos para revisar: ${pend.length}${pend.some(x => x.rev < hoy) ? `, ${pend.filter(x => x.rev < hoy).length} ya vencidos` : ""}.`);
  const secs = [{h:"Resumen", body:toList(res)}];
  if (R.length) secs.push({h:"Estudiantes con señales de riesgo", tableOnly:true, table:{head:["Estudiante", "Señales", "Última intervención", "Próximo paso"], w:[2100, 2700, 2300, 1970], rows:R.map(r => {
    const u = ultimaInterv(c, r.a.id), pr = pend.find(x => x.aid === r.a.id);
    return [r.a.n, cap(r.m.join(", ")), u ? `${fechaCortaIso(u.f)}${u.con ? ` · ${u.con}` : ""}: ${u.que || ""}` : "Sin registrar", pr ? `Revisar el ${fechaCortaIso(pr.rev)}: ${pr.acu || pr.que || ""}` : u ? "Definir un acuerdo y una fecha para revisarlo" : "Registrar una intervención"];
  })}});
  if (seg.length) secs.push({h:"Faltas seguidas", lead:"Desde la tercera falta seguida conviene avisar a la familia y dejarlo registrado.", tableOnly:true, table:{head:["Estudiante", "Faltas seguidas", "Desde", "Aviso o intervención después"], w:[3000, 1500, 1500, 3070], rows:seg.map(x => {
    const iv = (c.interv || []).filter(y => y.aid === x.a.id && y.f >= x.s.desde).sort((p2, q) => (p2.f || "").localeCompare(q.f || ""))[0];
    return [x.a.n, String(x.s.n), fechaCortaIso(x.s.desde), iv ? `${fechaCortaIso(iv.f)}${iv.con ? ` · ${iv.con}` : ""}: ${iv.que || ""}` : "Sin registrar"];
  })}});
  if (pend.length) secs.push({h:"Acuerdos para revisar", tableOnly:true, table:{head:["Estudiante", "Acordado el", "Acuerdo", "Revisar el"], w:[2400, 1500, 3570, 1600], rows:pend.map(x => [nom(x.aid), fechaCortaIso(x.f), x.acu || x.que || "", `${fechaCortaIso(x.rev)}${x.rev < hoy ? " (vencido)" : ""}`])}});
  secs.push({h:"Acciones previstas", body:"", falta:"Completar en la reunión: qué hace cada uno (docente, preceptoría, equipo de orientación, familia) y para cuándo"});
  return {inst:c.escuela, titulo:"Informe de seguimiento del curso", subtitulo:`${nombreCurso(c)} · ${fechaCortaIso(hoy)}`, faltaSub:"Curso", datos:[...datosBaseCurso(c), ["Fecha", fechaCortaIso(hoy)]],
    secs, firmas:[[c.docente || val("docente") || "", "Docente"], ["", "Preceptoría o equipo de orientación"]]};
}
async function bajarSeguimiento(){
  const c = cursoSel(); if (!c){ toast("Primero elegí un curso."); return; }
  await bajarDoc(modeloSeguimiento(c), `seguimiento-${slug(c.curso || "curso")}-${hoyIso()}`, "docx", "Informe de seguimiento descargado. Llevalo a la reunión con preceptoría o con el equipo de orientación.");
}
/* ---------- «Tu día»: faltas seguidas sin intervención ---------- */
function avisosAula22(){
  const av = avisosAula22V119();
  try {
    cdatos().cursos.filter(enClases).forEach(c => {
      alumnosActivos(c).map(a => ({a, s:faltasSeguidas(c, a.id)})).filter(x => x.s.n >= 3 && !(c.interv || []).some(y => y.aid === x.a.id && y.f >= x.s.desde)).sort((x, y) => y.s.n - x.s.n).slice(0, 2)
        .forEach(x => av.push({f:"4", t:`${pinTapa() ? `Un estudiante de ${c.curso}` : `${x.a.n} (${c.curso})`} lleva ${x.s.n} faltas seguidas y no hay una intervención registrada desde el ${dm(fechaDe(x.s.desde))}.`, act:`estf:${x.a.id}`, cid:c.id}));
    });
  } catch (e) { logSilencioso(e); }
  return av;
}
function init132(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      const k = t.closest("[data-estok]"); if (k){ revisadoFichaEst(k.dataset.estok, k.dataset.aid); return; }
      const q = t.closest("[data-estcond]"); if (q){ condFichaEst(q.dataset.estcond, q.dataset.aid); return; }
      if (t.closest("[data-estinf]")){ bajarSeguimiento(); return; }
      const td = t.closest('[data-tdact^="estf:"]'); if (td){
        e.stopImmediatePropagation(); e.preventDefault();
        if (td.dataset.cid) cdatos().sel = td.dataset.cid;
        abrirMiCurso("semana"); setTimeout(() => abrirFichaEst(td.dataset.tdact.slice(5)), 150);
      }
    }, true);
    document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target instanceof Element && e.target.id === "est-cond-t"){ e.preventDefault(); } });
  } catch (e) { registrarError("init132", e, "aviso"); }
}

/* ============================================================
   Versión 121: sección docente (Mi legajo)
   - Pestaña «Resumen», la primera: horas cátedra activas por situación de revista, escuelas,
     antigüedad docente aproximada (con los cargos cargados, sin contar dos veces los períodos que se
     superponen), capacitaciones, licencias del año, constancias pendientes, próximas fechas de la Junta,
     cargos activos, horario semanal armado con Mi curso (avisa superposiciones y cambios de escuela
     con poco margen) y lo que falta para completar el legajo.
   - Cada fila del legajo se puede editar (antes solo agregar o borrar).
   - «Cargos y horario semanal» (Word): cargos activos, horas por escuela y el horario de la semana, para
     completar la declaración jurada de cargos y la planilla de horarios de cada escuela.
   ============================================================ */
let LEG_EDIT = null;
const DIAS_LEG = [[1, "Lunes"], [2, "Martes"], [3, "Miércoles"], [4, "Jueves"], [5, "Viernes"], [6, "Sábado"]];
/* Los que ya empezaron y no terminaron; los que empiezan más adelante van aparte */
function legCargosActivos(L){ const hoy = hoyIso(); return (L.cargos || []).filter(x => (!x.baja || x.baja >= hoy) && !((x.alta || "") > hoy)); }
function legCargosFuturos(L){ const hoy = hoyIso(); return (L.cargos || []).filter(x => (x.alta || "") > hoy); }
function antiguedadDocente(L){
  const hoy = hoyIso(), esF = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "");
  /* [alta, día siguiente al último trabajado]: así dos cargos seguidos no cuentan como interrupción */
  const iv = (L.cargos || []).filter(x => esF(x.alta) && x.alta <= hoy && !(esF(x.baja) && x.baja < x.alta)).map(x => [x.alta, esF(x.baja) && x.baja < hoy ? lcMas(x.baja, 1) : hoy]).sort((p, q) => p[0].localeCompare(q[0]));
  if (!iv.length) return null;
  const U = [];
  iv.forEach(([a, b]) => { const u = U[U.length - 1]; if (u && a <= u[1]) { if (b > u[1]) u[1] = b; } else U.push([a, b]); });
  /* años, meses y días de calendario; al sumar períodos, 30 días son un mes */
  let anios = 0, meses = 0, ds = 0, dias = 0;
  U.forEach(([a, b]) => {
    const [y1, m1, d1] = a.split("-").map(Number), [y2, m2, d2] = b.split("-").map(Number);
    let m = (y2 - y1) * 12 + m2 - m1, d = d2 - d1;
    if (d < 0){ m--; d += new Date(y2, m2 - 1, 0).getDate(); }
    meses += m; ds += Math.max(0, d); dias += Math.round((fechaDe(b) - fechaDe(a)) / 864e5);
  });
  meses += Math.floor(ds / 30); anios = Math.floor(meses / 12); meses %= 12;
  return {dias, anios, meses, desde:U[0][0], cortes:U.length - 1};
}
/* Licencias de un año con los días que caen en él (la que cruza diciembre reparte) */
function licenciasDelAnio(L, an){
  return (L.licencias || []).filter(x => x.estado !== "Rechazada").map(x => diasLicEntre(x, licDeNombre(x.tipo), `${an}-01-01`, `${an}-12-31`)).filter(n => n > 0);
}
function textoAntig(A){
  if (!A) return "";
  const p = [];
  if (A.anios) p.push(`${A.anios} ${A.anios === 1 ? "año" : "años"}`);
  if (A.meses || !A.anios) p.push(`${A.meses} ${A.meses === 1 ? "mes" : "meses"}`);
  return p.join(" y ");
}
function cursosVigentes(){
  const y = cicloVigente(), L = cursosDeAnio(y);
  return L.length ? L : (cdatos().cursos || []).filter(c => cicloDe(c) > y);
}
function horarioSemanal(){
  const filas = [];
  cursosVigentes().forEach(c => horDe(c, hoyIso()).forEach(h => { if (h && h.dia != null && h.ini) filas.push({dia:+h.dia, ini:h.ini, fin:h.fin || "", c}); }));
  filas.sort((a, b) => a.dia - b.dia || a.ini.localeCompare(b.ini));
  const choques = [], justos = [];
  for (let i = 0; i < filas.length; i++) for (let j = i + 1; j < filas.length; j++){
    const a = filas[i], b = filas[j]; if (a.dia !== b.dia || !a.fin || !b.ini) continue;
    if (b.ini < a.fin) choques.push([a, b]);
    else if (j === i + 1 && norm(a.c.escuela || "") !== norm(b.c.escuela || "") && a.c.escuela && b.c.escuela){
      const gap = (+b.ini.slice(0, 2) * 60 + +b.ini.slice(3, 5)) - (+a.fin.slice(0, 2) * 60 + +a.fin.slice(3, 5));
      if (gap >= 0 && gap < 20) justos.push([a, b, gap]);
    }
  }
  return {filas, choques, justos};
}
const nomDia = d => (DIAS_LEG.find(x => x[0] === +d) || [0, DIAS_SEM[+d] || ""])[1];
const cursoTxt = c => `${c.curso || ""}${c.materia ? " · " + nombreMateria(c.materia) : ""}`;
function htmlResumenLegajo(){
  const L = leerLista(LEG_KEY, {}), hoy = hoyIso(), an = hoy.slice(0, 4);
  const act = legCargosActivos(L), hs = act.reduce((s, x) => s + (+x.horas || 0), 0);
  const porRev = ["Titular", "Interino", "Suplente"].map(r => [r, act.filter(x => x.revista === r).reduce((s, x) => s + (+x.horas || 0), 0)]).filter(x => x[1]);
  const escuelas = [...new Set(act.map(x => (x.escuela || "").trim()).filter(Boolean))];
  const A = antiguedadDocente(L);
  const cur = L.cursos || [], pts = cur.reduce((s, x) => s + (+String(x.puntaje || 0).replace(",", ".") || 0), 0), hsC = cur.reduce((s, x) => s + (+x.horas || 0), 0);
  const lic = licenciasDelAnio(L, an), diasLic = lic.reduce((s, n) => s + n, 0);
  const pend = (L.constancias || []).filter(x => x.pedida && !x.entregada);
  const lim = (() => { const d = new Date(); d.setDate(d.getDate() + 60); return isoDe(d); })();
  const vencen = [...cur.filter(x => x.vence && x.vence >= hoy && x.vence <= lim).map(x => `La capacitación «${x.nombre}» vence el ${fechaCortaIso(x.vence)}`), ...(L.constancias || []).filter(x => x.vence && x.vence >= hoy && x.vence <= lim).map(x => `La constancia «${x.que}» vence el ${fechaCortaIso(x.vence)}`)];
  const junta = (L.juntaf || []).filter(x => (x.hasta || x.desde || "") >= hoy).sort((a, b) => (a.desde || a.hasta || "").localeCompare(b.desde || b.hasta || "")).slice(0, 3);
  const H = horarioSemanal(), sinHora = cursosVigentes().length && !H.filas.length;
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`, lista = (a, n) => a.slice(0, n).join(", ") + (a.length > n ? ` y ${a.length - n} más` : "");
  const tits = (L.titulos || []).map(x => x.titulo).filter(Boolean), jun = L.junta || [], cons = L.constancias || [];
  /* Cada parte dice qué tiene; si está vacía, para qué sirve cargarla */
  const partes = [
    ["titulos", tits.length ? lista(tits, 2) : "", "Cargá tu título y su registro o legalización: es lo primero que piden la Junta y cada escuela."],
    ["cargos", (L.cargos || []).length ? act.length ? `${pl(act.length, "activo", "activos")}${(L.cargos.length - act.length) ? ` de ${L.cargos.length} cargados` : ""}` : `${pl(L.cargos.length, "cargado", "cargados")}, ninguno activo` : "", "Cargá tus cargos con la fecha de alta: con eso se calculan la antigüedad y las horas."],
    ["cursos", cur.length ? `${pl(cur.length, "curso", "cursos")}, ${pl(hsC, "hora", "horas")} y ${coma(pts)} puntos` : "", "Cargá tus cursos con resolución y puntaje."],
    ["licencias", lic.length ? `${pl(diasLic, "día", "días")} en ${an}, en ${pl(lic.length, "licencia", "licencias")}` : `Ninguna en ${an}. Acá ves cuántos días te quedan de cada una.`, ""],
    ["constancias", pend.length ? `Falta que te entreguen: ${lista(pend.map(x => x.que), 2)}` : cons.length ? `${pl(cons.length, "cargada", "cargadas")}, sin entregas pendientes` : "", "Anotá las que pediste y cuándo vencen."],
    ["junta", jun.length ? lista(jun.map(x => `${x.materia}${x.orden ? ` (orden ${x.orden})` : ""}`), 3) : "", "Cargá las materias en las que estás inscripto, con tu puntaje y tu número de orden."],
    ["juntaf", junta.length ? `${junta[0].que}${junta[0].desde ? `, desde el ${fechaCortaIso(junta[0].desde)}` : junta[0].hasta ? `, hasta el ${fechaCortaIso(junta[0].hasta)}` : ""}` : "", "Cargá las de inscripción y Lapacho te avisa una semana antes."]];
  return `<div class="lg-res">
    ${htmlTrayectoria(L, act, hs, porRev, escuelas, A)}
    ${vencen.length || junta.length ? `<section class="lg-sec"><h3>Próximas fechas</h3><ul class="lg-l">${vencen.map(t => `<li>${esc(t)}.</li>`).join("")}${junta.map(x => `<li>Junta: ${esc(x.que)}${x.desde ? ` desde el ${fechaCortaIso(x.desde)}` : ""}${x.hasta ? ` hasta el ${fechaCortaIso(x.hasta)}` : ""}.</li>`).join("")}</ul></section>` : ""}
    <ul class="lg-ind">${partes.map(([t, x, y]) => `<li><button type="button" data-legir="${t}"><b>${esc(LEG[t].t)}</b><span${x ? "" : ' class="lg-vac"'}>${esc(x || y)}</span></button></li>`).join("")}</ul>
    <section class="lg-sec"><h3>Tu semana</h3>${H.filas.length ? `<div class="lg-sem">${DIAS_LEG.filter(([d]) => H.filas.some(f => f.dia === d)).map(([d, n]) => `<div class="lg-dia"><b>${n}</b><ul>${H.filas.filter(f => f.dia === d).map(f => `<li><span>${esc(f.ini)}${f.fin ? "–" + esc(f.fin) : ""}</span>${esc(cursoTxt(f.c))}${f.c.escuela ? `<small>${esc(f.c.escuela)}</small>` : ""}</li>`).join("")}</ul></div>`).join("")}</div>
      ${H.choques.map(([a, b]) => `<p class="lg-alerta">${esc(nomDia(a.dia))}: ${esc(cursoTxt(a.c))} (${esc(a.ini)}–${esc(a.fin)}) se superpone con ${esc(cursoTxt(b.c))} (${esc(b.ini)}–${esc(b.fin)}). Revisá el horario en Mi curso.</p>`).join("")}
      ${H.justos.map(([a, b, g]) => `<p class="lg-aviso">${esc(nomDia(a.dia))}: entre ${esc(a.c.escuela)} y ${esc(b.c.escuela)} tenés ${g} minutos para trasladarte (${esc(a.fin)} a ${esc(b.ini)}).</p>`).join("")}` : `<p class="hint">${sinHora ? "Tus cursos no tienen horario: cargalo en «Mi curso › Datos del curso» y acá ves la semana completa." : "Cuando tus cursos de Mi curso tengan horario, acá vas a ver la semana completa, con todas tus escuelas."}</p>`}</section>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-legch>Cargos y horario semanal (Word)</button></div>
    <p class="hint">Lapacho te avisa en «Tu día» cuando algo está por vencer. Tu legajo se guarda solo en este navegador.</p>
  </div>`;
}
/* Línea de tiempo: una barra por cargo, del alta a la baja, sobre el mismo eje. Son los datos con los que se cuenta la antigüedad */
function htmlTrayectoria(L, act, hs, porRev, escuelas, A){
  const hoy = hoyIso(), todos = L.cargos || [];
  if (!todos.length) return `<section class="lt lt-vac"><h3>Tu trayectoria</h3><p>Cargá tus cargos con la fecha de alta y acá vas a ver tu antigüedad, tus horas y todos tus cargos en una línea de tiempo.</p><button type="button" class="btn btn-sm btn-primary" data-legir="cargos">Cargar un cargo</button></section>`;
  const ok = x => /^\d{4}-\d{2}-\d{2}$/.test(x.alta || "") && x.alta <= hoy, rev = {Titular:["titular", "titulares"], Interino:["interina", "interinas"], Suplente:["suplente", "suplentes"]};
  const sinRev = Math.max(0, hs - porRev.reduce((s, [, n]) => s + n, 0));
  const antes = todos.filter(x => ok(x) && !act.includes(x)).sort((a, b) => (b.baja || "").localeCompare(a.baja || "")), MAX = 4;
  const filas = [...act.slice().sort((a, b) => (a.alta || "9").localeCompare(b.alta || "9")), ...antes.slice(0, MAX)];
  const cab = `<h3 class="sr-only">Tu trayectoria</h3>${A ? `<p class="lt-tit"><b>${textoAntig(A)}</b> de antigüedad docente</p>` : ""}<p class="lt-sub">${act.length ? `Hoy tenés ${hs} ${hs === 1 ? "hora cátedra" : "horas cátedra"}${escuelas.length ? ` en ${escuelas.length} ${escuelas.length === 1 ? "escuela" : "escuelas"}` : ""}${porRev.length ? `: ${[...porRev.map(([r, n]) => `${n} ${rev[r][n === 1 ? 0 : 1]}`), ...(sinRev ? [`${sinRev} sin situación de revista`] : [])].join(", ")}` : ""}.` : "Hoy no tenés cargos activos."}</p>`;
  const con = filas.filter(ok), t0 = con.length ? fechaDe(con.map(x => x.alta).sort()[0]).getTime() : 0, t1 = fechaDe(hoy).getTime(), largo = Math.max(1, t1 - t0);
  const pos = iso => Math.max(0, Math.min(100, (fechaDe(iso).getTime() - t0) / largo * 100));
  const y0 = new Date(t0).getFullYear(), y1 = +hoy.slice(0, 4), paso = [1, 2, 5, 10, 20].find(p => (y1 - y0) / p <= 7) || 20, marcas = [];
  if (t0) for (let y = Math.ceil((y0 + 1) / paso) * paso; y <= y1; y += paso){ const p = pos(`${y}-01-01`); if (p >= 4 && p <= 86) marcas.push([y, p.toFixed(2)]); }
  const lin = marcas.map(([, p]) => `<i style="left:${p}%"></i>`).join("");
  const fila = x => {
    const vieja = !act.includes(x), a = ok(x) ? pos(x.alta) : 0, b = x.baja && x.baja < hoy ? pos(x.baja) : 100;
    const det = [x.horas ? `${x.horas} h` : "", String(x.revista || "").toLowerCase()].filter(Boolean).join(", ");
    const per = !ok(x) ? "Sin fecha de alta: completala para que cuente en la antigüedad" : x.baja ? `${fechaCortaIso(x.alta)} al ${fechaCortaIso(x.baja)}` : `Desde el ${fechaCortaIso(x.alta)}`;
    return `<li class="lt-f${vieja ? " lt-antes" : ""}"><span class="lt-n"><b>${esc(x.cargo || x.escuela || "Cargo")}</b>${x.cargo && x.escuela ? ` <span>${esc(x.escuela)}</span>` : ""}<small>${det ? `<span>${esc(det)}</span> ` : ""}<span>${per}</span></small></span>${ok(x) ? `<span class="lt-p" aria-hidden="true">${lin}<u class="lt-${x.revista === "Titular" ? "t" : x.revista === "Interino" ? "i" : "s"}" style="left:${a.toFixed(2)}%;width:${Math.max(0, b - a).toFixed(2)}%"></u></span>` : ""}</li>`;
  };
  return `<section class="lt">${cab}
    ${filas.length ? `<ul class="lt-l">${filas.map(fila).join("")}</ul>` : ""}${con.length ? `<div class="lt-eje" aria-hidden="true"><span>${marcas.map(([y, p]) => `<em style="left:${p}%">${y}</em>`).join("")}<em class="lt-hoy">hoy</em></span></div>` : ""}
    ${antes.length > MAX ? `<p class="hint"><button type="button" class="linkbtn" data-legir="cargos">Ver ${antes.length - MAX === 1 ? "el cargo anterior que falta" : `los otros ${antes.length - MAX} cargos anteriores`}</button></p>` : ""}
    ${legCargosFuturos(L).map(x => `<p class="hint">Desde el ${fechaCortaIso(x.alta)}: ${esc([x.cargo, x.escuela, x.horas ? `${x.horas} h` : ""].filter(Boolean).join(", "))}. Todavía no suma en las horas activas.</p>`).join("")}
    ${A ? `<details class="lt-como"><summary>Cómo se calcula la antigüedad</summary><p class="hint">Cuenta desde el ${fechaCortaIso(A.desde)}${A.cortes ? `, sin ${A.cortes === 1 ? "el período" : `los ${A.cortes} períodos`} en que no tuviste cargo` : ""}. Es aproximada: suma el tiempo entre el alta y la baja de los cargos que cargaste, y si tuviste más de uno a la vez no lo cuenta dos veces. La que reconoce la liquidación de sueldos o la Junta sale de tu certificación de servicios.</p></details>` : ""}</section>`;
}
function modeloCargosHorario(){
  const L = leerLista(LEG_KEY, {}), act = legCargosActivos(L), H = horarioSemanal(), doc = val("docente") || ((cdatos().cursos || []).find(c => c.docente) || {}).docente || "", A = antiguedadDocente(L);
  const porEsc = {}; act.forEach(x => { const e = (x.escuela || "Sin escuela").trim(); porEsc[e] = (porEsc[e] || 0) + (+x.horas || 0); });
  const res = [`Horas cátedra activas: ${act.reduce((s, x) => s + (+x.horas || 0), 0)}${Object.keys(porEsc).length > 1 ? ` (${Object.entries(porEsc).map(([e, h]) => `${e}: ${h}`).join("; ")})` : ""}.`];
  if (A) res.push(`Antigüedad docente aproximada, según los cargos cargados: ${textoAntig(A)} (desde el ${fechaCortaIso(A.desde)}).`);
  res.push(H.choques.length ? `Superposiciones horarias: ${H.choques.length}. Revisarlas antes de presentar la declaración.` : H.filas.length ? "Sin superposiciones horarias entre los cursos cargados." : "Sin horario cargado en Mi curso.");
  const secs = [{h:"Resumen", body:toList(res)}];
  secs.push(act.length ? {h:"Cargos activos", tableOnly:true, table:{head:["Escuela", "Cargo o espacio curricular", "Horas cátedra", "Situación de revista", "Alta"], w:[2600, 2700, 1100, 1370, 1300], rows:act.map(x => [x.escuela || "", x.cargo || "", String(x.horas || ""), x.revista || "", x.alta ? fechaCortaIso(x.alta) : ""])}} : {h:"Cargos activos", body:"", falta:"Sin cargos cargados en Mi legajo"});
  if (legCargosFuturos(L).length) secs.push({h:"Cargos que empiezan más adelante", body:toList(legCargosFuturos(L).map(x => `${[x.cargo, x.escuela, x.horas ? `${x.horas} horas` : "", x.revista].filter(Boolean).join(", ")}: desde el ${fechaCortaIso(x.alta)}.`))});
  if (H.filas.length) secs.push({h:"Horario semanal", tableOnly:true, table:{head:["Día", "Horario", "Escuela", "Curso y espacio curricular"], w:[1300, 1500, 2900, 3370], rows:H.filas.map(f => [nomDia(f.dia), `${f.ini}${f.fin ? "–" + f.fin : ""}`, f.c.escuela || "", cursoTxt(f.c)])}});
  if (H.choques.length) secs.push({h:"Superposiciones para revisar", body:toList(H.choques.map(([a, b]) => `${nomDia(a.dia)}: ${cursoTxt(a.c)} (${a.ini}–${a.fin}) y ${cursoTxt(b.c)} (${b.ini}–${b.fin}).`))});
  secs.push({h:"Para tener en cuenta", body:"Es un resumen de trabajo para completar la declaración jurada de cargos y la planilla de horarios que pide cada escuela. No reemplaza los formularios oficiales ni la certificación de servicios."});
  return {inst:doc || "Documento personal", titulo:"Cargos y horario semanal", subtitulo:`${doc ? doc + " · " : ""}${fechaCortaIso(hoyIso())}`, faltaSub:"", datos:[["Docente", doc], ["Fecha", fechaCortaIso(hoyIso())]], secs, firmas:null};
}
function renderLegajo(){
  if (legTab === "resumen"){
    document.querySelectorAll('[data-tabs="leg"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === "resumen")));
    $("leg-panel").innerHTML = htmlResumenLegajo();
    return;
  }
  renderLegajoV120();
  try {
    const P = $("leg-panel"); if (!P) return;
    P.insertAdjacentHTML("afterbegin", `<div class="leg-cab"><h3 tabindex="-1">${esc(LEG[legTab].t)}</h3><button type="button" class="linkbtn" data-legir="resumen">Volver al resumen</button></div>`);
    P.querySelectorAll(".seg-wrap:not([tabindex])").forEach(w => { w.tabIndex = 0; w.setAttribute("role", "region"); w.setAttribute("aria-label", LEG[legTab].t); });
    P.querySelectorAll("[data-legdel]").forEach(b => { if (!b.previousElementSibling || !b.previousElementSibling.matches("[data-legedit]")) b.insertAdjacentHTML("beforebegin", `<button type="button" class="linkbtn lg-ed" data-legedit="${esc(b.dataset.legdel)}" aria-label="${esc((b.getAttribute("aria-label") || "").replace("Borrar", "Editar"))}">Editar</button>`); });
    if (LEG_EDIT){
      const x = ((leerLista(LEG_KEY, {})[legTab]) || []).find(y => y.id === LEG_EDIT);
      if (!x){ LEG_EDIT = null; return; }
      LEG[legTab].campos.forEach(([k]) => { const i = $("lg-" + k); if (!i || x[k] == null || (i.tagName === "SELECT" && !x[k])) return; if (i.tagName === "SELECT" && x[k] && ![...i.options].some(o => o.value === x[k])) i.add(new Option(x[k], x[k])); i.value = x[k]; });
      const b = $("lg-add"); if (b){ b.textContent = "Guardar cambios"; b.insertAdjacentHTML("afterend", `<button type="button" class="btn btn-sm" data-legcancel>Cancelar</button>`); }
      const tr = P.querySelector(`[data-legedit="${LEG_EDIT}"]`); if (tr) tr.closest("tr").classList.add("lg-editando");
    }
  } catch (e) { registrarError("legajo121", e, "aviso"); }
}
function editarLegajo(id){
  LEG_EDIT = id; renderLegajo();
  const f = $("lg-" + LEG[legTab].campos[0][0]); if (f){ f.focus(); f.scrollIntoView({block:"center"}); }
}
/* Al terminar de editar, el foco vuelve al registro */
function legFila(id){ const b = id && $("leg-panel").querySelector(`[data-legedit="${CSS.escape(id)}"]`); if (b){ b.focus({preventScroll:true}); b.closest("tr").scrollIntoView({block:"nearest"}); } }
function guardarEdicionLegajo(){
  const L = leerLista(LEG_KEY, {}), i = (L[legTab] || []).findIndex(x => x.id === LEG_EDIT); if (i < 0){ LEG_EDIT = null; renderLegajo(); return; }
  const o = {...L[legTab][i]}; LEG[legTab].campos.forEach(([k]) => { const inp = $("lg-" + k); if (inp) o[k] = inp.value || ""; });
  if (!o[LEG[legTab].campos[0][0]]){ toast(`Completá «${LEG[legTab].campos[0][1]}».`); return; }
  const mal = legFechasMal(o); if (mal){ toast(mal); return; }
  /* si cambiaron las fechas de la licencia y no los días, se vuelven a contar */
  const v = L[legTab][i]; if (legTab === "licencias" && o.desde && (o.desde !== v.desde || o.hasta !== v.hasta) && String(o.dias || "") === String(v.dias || "")) o.dias = String(diasDeLic({desde:o.desde, hasta:o.hasta}, licDeNombre(o.tipo)));
  L[legTab][i] = o; LEG_EDIT = null;
  if (guardarLista(LEG_KEY, L)){ renderLegajo(); renderTuDia(); toast("Cambios guardados."); legFila(o.id); }
}
function init133(){
  try {
    legTab = "resumen";
    const tabs = document.querySelector('[data-tabs="leg"]');
    if (tabs && !tabs.querySelector('[data-tab="resumen"]')) tabs.insertAdjacentHTML("afterbegin", `<button type="button" data-tab="resumen" aria-pressed="true">Resumen</button>`);
    if (tabs) tabs.addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (!b) return; LEG_EDIT = null; LEG_ABRE = ""; P.scrollTop = 0; if (b.dataset.tab === "resumen"){ legTab = "resumen"; renderLegajo(); } }, true);
    const P = $("leg-panel");
    if (P) P.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.id === "lg-add" && LEG_EDIT){ e.stopImmediatePropagation(); guardarEdicionLegajo(); return; }
      const ed = t.closest("[data-legedit]"); if (ed){ e.stopImmediatePropagation(); editarLegajo(ed.dataset.legedit); return; }
      if (t.closest("[data-legcancel]")){ e.stopImmediatePropagation(); const id = LEG_EDIT; LEG_EDIT = null; renderLegajo(); legFila(id); return; }
      const ir = t.closest("[data-legir]"); if (ir){
        e.stopImmediatePropagation(); const de = legTab; legTab = ir.dataset.legir; LEG_EDIT = null; LEG_ABRE = ""; renderLegajo();
        const f = legTab === "resumen" ? P.querySelector(`.lg-ind [data-legir="${de}"]`) : P.querySelector(".leg-cab h3");
        if (legTab !== "resumen"){ $("legajo").scrollTop = 0; P.scrollTop = 0; } if (f) f.focus({preventScroll:legTab !== "resumen"}); return;
      }
      if (t.closest("[data-legch]")){ e.stopImmediatePropagation(); bajarDoc(modeloCargosHorario(), `cargos-y-horario-${hoyIso()}`, "docx", "Cargos y horario descargados. Te sirven para completar la declaración jurada de cargos."); }
    }, true);
    const D = $("legajo"); if (D) D.addEventListener("close", () => { LEG_EDIT = null; LEG_ABRE = ""; });
  } catch (e) { registrarError("init133", e, "aviso"); }
}

/* ============================================================
   Versión 122: todos los documentos (Word, PDF y vista previa)
   - Datos que ya están en la app no quedan en «[Completar]»: si falta la escuela del encabezado, el
     docente, la escuela o el curso en los datos, o el nombre en la firma del docente, se toman de la
     planificación abierta o de Mi curso.
   - Word: las tablas cortas (hasta 14 filas y poco texto) no se cortan entre dos páginas; en las largas, el
     encabezado queda con la primera fila. Las firmas ya no quedan solas en una hoja: se llevan con
     ellas las últimas líneas del documento. Control de líneas viudas y huérfanas en todo el texto.
   - Word: el autor del archivo (Propiedades) es el docente aunque no haya planificación abierta.
   ============================================================ */
function docenteDeApp(){
  let d = "";
  try { d = val("docente") || ""; } catch (e) { logSilencioso(e); }
  if (!d) try { const c = cursoSel(); d = (c && c.docente) || ((cdatos().cursos || []).find(x => x.docente) || {}).docente || ""; } catch (e) { logSilencioso(e); }
  return String(d || "").trim();
}
function escuelaDeApp(){
  let e = "";
  try { e = val("institucion") || ""; } catch (err) { logSilencioso(err); }
  if (!e) try { const c = cursoSel(); e = (c && c.escuela) || ((cdatos().cursos || []).find(x => x.escuela) || {}).escuela || ""; } catch (err) { logSilencioso(err); }
  return String(e || "").trim();
}
function pulirModeloV123(M){
  if (!M || typeof M !== "object" || M._pulido) return M;
  try {
    const doc = docenteDeApp(), esc2 = escuelaDeApp(), c = (() => { try { return cursoSel(); } catch (e) { return null; } })();
    const R = {...M, _pulido:true};
    if (!String(R.inst || "").trim() && esc2) R.inst = esc2;
    if (!String(R.subtitulo || "").trim()){ const fs2 = norm(R.faltaSub || ""); if (/docente/.test(fs2) && doc) R.subtitulo = doc; else if (/escuela|institucion/.test(fs2) && esc2) R.subtitulo = esc2; }
    if (Array.isArray(M.secs)) R.secs = M.secs.map(sc => sc && (sc.table || sc.sub) ? {...sc, table:sc.table ? {...sc.table} : sc.table, sub:sc.sub ? sc.sub.map(x => x && x.table ? {...x, table:{...x.table}} : x) : sc.sub} : sc);
    pulirTablas(R);
    if (Array.isArray(M.datos)) R.datos = M.datos.map(d => {
      if (!Array.isArray(d) || String(d[1] || "").trim()) return d;
      const k = norm(d[0] || "");
      if (/^(docente|profesor\/?a?|profesora|docente a cargo|a cargo)$/.test(k) && doc) return [d[0], doc, ...d.slice(2)];
      if (/^(escuela|institucion|establecimiento)$/.test(k) && esc2) return [d[0], esc2, ...d.slice(2)];
      if (/^(ciclo lectivo|ciclo)$/.test(k)) return [d[0], String(new Date().getFullYear()), ...d.slice(2)];
      return d;
    });
    if (Array.isArray(M.firmas) && doc) R.firmas = M.firmas.map(f => Array.isArray(f) && !String(f[0] || "").trim() && /^(docente|firma y aclaraci[oó]n del docente|firma del docente|docente a cargo)$/i.test(String(f[1] || "").trim()) ? [doc, f[1]] : f);
    return R;
  } catch (e) { registrarError("pulirModelo", e, "aviso"); return M; }
}
/* Arreglos de paginación sobre el XML del Word */
function conKeepNext(par){
  if (/<w:keepNext\/>/.test(par)) return par;
  if (par.startsWith("<w:p><w:pPr>")){
    const m = par.match(/^<w:p><w:pPr>(<w:pStyle [^>]*\/>)?/);
    return par.replace(m[0], m[0] + "<w:keepNext/>");
  }
  return par.replace(/^<w:p>/, "<w:p><w:pPr><w:keepNext/></w:pPr>");
}
const RX_PAR = /<w:p>(?:(?!<w:p>)[\s\S])*?<\/w:p>/g;
function paginarDocxV123(xml){
  /* tablas de datos: las cortas no se parten; las largas mantienen el encabezado con la primera fila */
  xml = xml.replace(/<w:tbl>(?:(?!<w:tbl>)[\s\S])*?<\/w:tbl>/g, tb => {
    if (!/<w:tblHeader\/>/.test(tb)) return tb;
    const filas = tb.match(/<w:tr>[\s\S]*?<\/w:tr>/g) || [];
    if (filas.length < 2) return tb;
    const texto = (tb.match(/<w:t[ >][^<]*/g) || []).reduce((n, t) => n + t.length, 0);
    const corta = filas.length <= 15 && texto <= 1400;
    filas.forEach((tr, i) => {
      if (i === filas.length - 1 || (!corta && i > 0)) return;
      tb = tb.replace(tr, tr.replace(RX_PAR, conKeepNext));
    });
    return tb;
  });
  /* tablas de 7 columnas o más: letra de 9 puntos (8,5 desde ocho) para que entren las palabras largas */
  xml = xml.replace(/<w:tbl>(?:(?!<w:tbl>)[\s\S])*?<\/w:tbl>/g, tb => { const nc = (tb.match(/<w:gridCol /g) || []).length, z = nc >= 8 ? 17 : 18; return nc >= 7 && /<w:tblHeader\/>/.test(tb) ? tb.replace(/<w:sz w:val="20"\/><w:szCs w:val="20"\/>/g, `<w:sz w:val="${z}"/><w:szCs w:val="${z}"/>`) : tb; });
  /* firmas: se llevan con ellas las dos últimas líneas con texto */
  const k = xml.search(/<w:p><w:pPr><w:spacing w:before="1200"\/><\/w:pPr><\/w:p><w:tbl><w:tblPr><w:tblW w:w="\d+" w:type="dxa"\/><w:tblBorders>(?:<w:\w+ w:val="nil"\/>){6}<\/w:tblBorders><w:tblLayout w:type="fixed"\/><w:tblCellMar><w:left w:w="340"/);
  if (k > 0){
    const antes = xml.slice(0, k), despues = xml.slice(k);
    const pars = [...antes.matchAll(RX_PAR)].filter(m => /<w:t[ >]/.test(m[0]) && !/<w:br w:type="page"\/>/.test(m[0]));
    let out = antes;
    pars.slice(-2).reverse().forEach(m => { out = out.slice(0, m.index) + conKeepNext(m[0]) + out.slice(m.index + m[0].length); });
    /* lo que queda entre la última línea con texto y la firma también se lleva */
    const ult = pars.length ? pars[pars.length - 1].index : -1;
    if (ult > -1){
      const cola = out.slice(ult).replace(RX_PAR, (p, off) => off === 0 ? p : conKeepNext(p));
      out = out.slice(0, ult) + cola;
    }
    xml = out + despues.replace('<w:p><w:pPr><w:spacing w:before="1200"/></w:pPr></w:p>', '<w:p><w:pPr><w:keepNext/><w:spacing w:before="900"/></w:pPr></w:p>');
  }
  return xml;
}
async function docxArchivosV147(M){
  const P = pulirModelo(M || modeloActual());
  const A = await docxArchivosV121(P);
  try {
    A.forEach(a => {
      /* el renglón vacío que sigue a cada tabla ocupa poco: antes, entre tablas y títulos quedaba un hueco que sumaba hojas */
      if (a.name === "word/document.xml") a.data = paginarDocx(a.data).replace(/(<\/w:tbl><w:p><w:pPr>(?:<w:keepNext\/>)?)<w:spacing w:after="60"\/>/g, '$1<w:spacing w:after="0" w:line="120" w:lineRule="exact"/>')
        /* el renglón que va después de las firmas no puede abrir una hoja en blanco */
        .replace(/<\/w:tbl><w:p>(?:<w:pPr><w:keepNext\/><\/w:pPr>)?<\/w:p>(?=<w:sectPr)/, '</w:tbl><w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr></w:p>');
      else if (a.name === "word/styles.xml") a.data = a.data.replace("<w:pPrDefault><w:pPr>", "<w:pPrDefault><w:pPr><w:widowControl/>");
      else if (a.name === "word/footer1.xml"){ const xx = t => xmlEsc(t).replace(/'/g, "&apos;"), vie = piePdfV121(P), nue = pieDoc(P); if (vie !== nue) a.data = a.data.replace(`>${xx(vie)}<`, `>${xx(nue)}<`); }
      else if (a.name === "docProps/core.xml" && /<dc:creator><\/dc:creator>/.test(a.data)){ const d = docenteDeApp(); if (d) a.data = a.data.replace("<dc:creator></dc:creator>", `<dc:creator>${xmlEsc(d)}</dc:creator>`); }
    });
  } catch (e) { registrarError("docx122", e, "aviso"); }
  return A;
}
async function pdfDe(M){ return pdfDeV121(pulirModelo(M || modeloActual())); }
function docHTML(exp, M){ return docHTMLV121(exp, M ? pulirModelo(M) : M); }
function docText(M){ return docTextV121(M ? pulirModelo(M) : M); }
/* Legajo en Word: abre con el mismo resumen que la pantalla */
function modeloLegajo(){
  const M = modeloLegajoV121();
  try {
    const L = leerLista(LEG_KEY, {}), hoy = hoyIso(), an = hoy.slice(0, 4), act = legCargosActivos(L), A = antiguedadDocente(L);
    const hs = act.reduce((s, x) => s + (+x.horas || 0), 0), cur = L.cursos || [];
    const lic = licenciasDelAnio(L, an), diasLic = lic.reduce((s, n) => s + n, 0), pend = (L.constancias || []).filter(x => x.pedida && !x.entregada);
    const res = [];
    if (act.length) res.push(`Horas cátedra activas: ${hs}, en ${new Set(act.map(x => norm(x.escuela || ""))).size} ${new Set(act.map(x => norm(x.escuela || ""))).size === 1 ? "escuela" : "escuelas"}.`);
    if (A) res.push(`Antigüedad docente aproximada, según los cargos cargados: ${textoAntig(A)} (desde el ${fechaCortaIso(A.desde)}).`);
    if (cur.length) res.push(`Capacitaciones cargadas: ${cur.length}, ${cur.reduce((s, x) => s + (+x.horas || 0), 0)} horas.`);
    res.push(`Licencias en ${an}: ${diasLic} ${diasLic === 1 ? "día" : "días"}.`);
    if (pend.length) res.push(`Constancias pedidas sin entregar: ${pend.map(x => x.que).join(", ")}.`);
    if (res.length > 1) M.secs.unshift({h:"Resumen", body:toList(res)});
    M.secs.forEach(sc => { if (sc.table) sc.table.head = sc.table.head.map(h => String(h).replace(/\s*\(se calculan solos\)/, "")); });
  } catch (e) { registrarError("legajo122", e, "aviso"); }
  return M;
}
/* Pie de página sin repetir el curso cuando ya está en el subtítulo */
function pieDoc(M){
  const cur = ((M.datos || []).find(d => d[0] === "Curso") || [])[1];
  const p = [M.titulo, M.subtitulo];
  if (cur && !norm(String(M.subtitulo || "")).includes(norm(String(cur)))) p.push(cur);
  return p.filter(Boolean).join(" · ").slice(0, 110);
}
function piePdf(M){ return pieDoc(M); }
/* ancho de una palabra según sus letras (una «i» ocupa menos que una «m»), en milésimas del cuerpo de letra */
const anchoPal = s => [...s].reduce((a, c) => a + (/[iljtfrI.,;:!¡|'()\[\]\/°ºª\-]/.test(c) ? 390 : /[mwMW@%]/.test(c) ? 940 : /[A-ZÁÉÍÓÚÑÜ]/.test(c) ? 740 : /\d/.test(c) ? 640 : 570), 0);
const palMax = s => String(s == null ? "" : s).split(/\s+/).reduce((m, t) => Math.max(m, /^https?:/.test(t) ? 0 : anchoPal(t)), 0);
function minAnchos(head, rows){
  const n = head.length, em = (n >= 8 ? 8.5 : n >= 7 ? 9 : 10) * 20 / 1000;
  return head.map((h, i) => Math.min(2600, Math.max(560, Math.max(palMax(h) * 1.08, ...rows.map(r => palMax(r[i]))) * em + 220)));
}
/* desde diez columnas, la hoja va apaisada */
const ANCHO_APAISADO = 14000;
function autoAnchos(head, rows, TW){
  TW = TW || 9070;
  const n = head.length, CH = 105, PAD = 200;
  const col = i => [head[i], ...rows.map(r => r[i])].map(v => String(v == null ? "" : v));
  const minC = minAnchos(head, rows), want = [];
  for (let i = 0; i < n; i++){
    const v = col(i);
    const cel = v.slice(1).map(s => s.length), largo = cel.length ? Math.max(...cel) : 0;
    want.push(Math.max(minC[i], Math.min(5200, Math.max(largo, Math.ceil(v[0].length / 2)) * CH + PAD)));
  }
  const suma = A => A.reduce((s, x) => s + x, 0);
  let w;
  if (suma(want) <= TW){ const k = TW / suma(want); w = want.map(x => x * k); }
  else if (suma(minC) >= TW){
    const chicas = minC.map(x => x <= 1450), fijo = suma(minC.filter((x, i) => chicas[i])), resto = suma(minC.filter((x, i) => !chicas[i]));
    if (resto && TW - fijo > resto * 0.6){ const k = (TW - fijo) / resto; w = minC.map((x, i) => chicas[i] ? x : x * k); }
    else { const k = TW / suma(minC); w = minC.map(x => x * k); }
  }
  else { const R = TW - suma(minC), D = want.map((x, i) => x - minC[i]), sd = suma(D) || 1; w = minC.map((x, i) => x + R * D[i] / sd); }
  w = w.map(x => Math.floor(x)); w[w.length - 1] += TW - suma(w);
  return w;
}
function pulirTablas(M){
  try {
    const fix = t => {
      if (!(t && Array.isArray(t.head) && t.head.length >= 3 && Array.isArray(t.rows))) return;
      const conW = Array.isArray(t.w) && t.w.length === t.head.length;
      if (!conW || M.apaisado){ t.w = autoAnchos(t.head, t.rows, M.apaisado ? ANCHO_APAISADO : 0); return; }
      const mn = minAnchos(t.head, t.rows), tot = t.w.reduce((a, b) => a + b, 0);
      if (t.w.some((w, i) => w < mn[i])) t.w = autoAnchos(t.head, t.rows, tot);
    };
    if ((M.secs || []).some(s => s.table && (s.table.head || []).length >= 10 && (s.table.rows || []).length && minAnchos(s.table.head, s.table.rows).reduce((a, b) => a + b, 0) > 8600)) M.apaisado = true;
    (M.secs || []).forEach(s => { fix(s.table); (s.sub || []).forEach(x => fix(x.table)); });
  } catch (e) { logSilencioso(e); }
  return M;
}

