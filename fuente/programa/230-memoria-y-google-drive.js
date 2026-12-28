/* ============================================================
   Memoria de un año para el otro: cómo salió cada clase
   ============================================================ */
const VAL_CLASE = [["bien", "Salió bien", "✓"], ["regular", "Regular", "~"], ["mal", "Salió mal", "✗"]];
function htmlValAula(ex){
  const v = AULA.val || ex.val || "";
  return `<div class="f"><span class="f-lab">¿Cómo salió?</span><div class="val-c" role="group" aria-label="Cómo salió la clase">${VAL_CLASE.map(([k, l, s]) => `<button type="button" class="val-b ${k}" data-aval="${k}" aria-pressed="${v === k}">${s} ${l}</button>`).join("")}</div></div>`;
}
function memoriaDeTema(tema, materia){
  const pal = norm(tema || "").split(/[^a-zñ0-9]+/).filter(w => w.length >= 5);
  if (!pal.length) return [];
  const out = [];
  cdatos().cursos.forEach(c => { if (materia && c.materia && c.materia !== materia) return; (c.temas || []).forEach(t => { if (!t.val && !t.obs) return; const n = norm(`${t.tema} ${t.act || ""}`); const hits = pal.filter(w => n.includes(w)).length; if (hits) out.push({c, t, hits}); }); });
  return out.sort((a, b) => b.hits - a.hits || (b.t.f || "").localeCompare(a.t.f || "")).slice(0, 5);
}
function pintarMemoria(){
  const box = $("memoria-box"); if (!box) return;
  const L = memoriaDeTema(val("tema"), val("materia"));
  if (!L.length){ box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false;
  box.innerHTML = `<b>Lo que anotaste cuando diste este tema</b><ul>${L.map(({c, t}) => { const v = VAL_CLASE.find(x => x[0] === t.val); return `<li><span class="val-t ${v ? v[0] : ""}">${v ? v[2] + " " + v[1] : "Sin valorar"}</span> ${fechaCortaIso(t.f)} · ${esc(c.curso)} · ${esc(t.tema || "")}${t.obs ? `<small>${esc(t.obs)}</small>` : ""}</li>`; }).join("")}</ul>`;
}

/* ============================================================
   Familias: intervenciones, ficha del alumno y mensajes de WhatsApp
   ============================================================ */
const CON_INT = ["Familia", "Estudiante", "Preceptor/a", "Gabinete o equipo de orientación", "Dirección o vicedirección", "Otro docente", "Otro"];
function famIvForm(c, a, x){
  const B = FML.bor[`${a.id}|interv|${x ? x.id : "nueva"}`] || (x ? {f:x.f || "", con:x.con, que:x.que || "", acu:x.acu || "", rev:x.rev || ""} : {f:hoyIso(), con:"Familia", que:"", acu:"", rev:""}), C = [7, 14].map(n => { const f = lcMas(hoyIso(), n), L = agClases(c) || []; return L.find(d => d >= f) || f; });
  const K = CON_INT.includes(B.con) ? CON_INT : [B.con, ...CON_INT];
  return `<section class="ldt-form" data-iv="${esc(x ? x.id : "nueva")}" aria-labelledby="fml-ivh"><div class="cla-cab"><h4 id="fml-ivh">${x ? "Cambiar el registro" : "Registrar una intervención"}</h4></div>
    <div class="agd-dos"><div class="f"><label for="iv-f">Fecha</label><input type="date" id="iv-f" value="${esc(B.f)}"></div><div class="f"><label for="iv-con">Con quién</label><select id="iv-con">${K.map(k => `<option${k === B.con ? " selected" : ""}>${esc(k)}</option>`).join("")}</select></div></div>
    <div class="f"><label for="iv-que">Qué se hizo o se habló</label><textarea id="iv-que" rows="2" data-mic placeholder="Ej.: Hablé con la mamá por las inasistencias de octubre.">${esc(B.que)}</textarea></div>
    <div class="f"><label for="iv-acu">Qué se acordó</label><textarea id="iv-acu" rows="2" data-mic placeholder="Ej.: Va a traer el certificado y ponerse al día con el TP 2.">${esc(B.acu)}</textarea></div>
    <div class="f"><label for="iv-rev">Retomarlo el (te lo recuerda en «Hoy»)</label><div class="fml-rev"><input type="date" id="iv-rev" value="${esc(B.rev)}">${[...new Set(C)].map(f => `<button type="button" class="btn btn-sm" data-act="fml-rev" data-f="${f}">${esc(DIAS_SEM[fechaDe(f).getDay()].slice(0, 3))} ${dm(fechaDe(f))}</button>`).join("")}</div></div>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act2="iv-add">${x ? "Guardar cambios" : "Registrar"}</button><button type="button" class="btn btn-sm" data-act="fml-iv" data-id="">Cancelar</button></div></section>`;
}
function htmlInterv(c, a){
  const L = (c.interv || []).filter(x => x && x.aid === a.id).sort((p, q) => (q.f || "").localeCompare(p.f || "")), hoy = hoyIso(); if (FML.iv !== "nueva" && !L.some(x => x.id === FML.iv)) FML.iv = "";
  return `<div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="fml-iv" data-id="nueva"${FML.iv === "nueva" ? " hidden" : ""}>Registrar una intervención</button>${L.length ? `<button type="button" class="btn btn-sm" data-act2="iv-doc">Descargar el registro (Word)</button>` : ""}</div>
    ${FML.iv === "nueva" ? famIvForm(c, a, null) : ""}
    ${L.length ? `<ol class="fml-ivl">${L.map(x => x.id === FML.iv ? `<li>${famIvForm(c, a, x)}</li>` : `<li><p class="fml-ivf"><b>${esc(x.f ? cap(agFechaL(x.f)) : "Sin fecha")}</b> ${esc(x.con || "")}</p><p>${esc(x.que)}</p>${x.acu ? `<p>Se acordó: ${esc(x.acu)}</p>` : ""}${x.rev ? `<p class="${!x.hecho && x.rev <= hoy ? "fml-av" : "fml-men"}">${x.hecho ? "Ya lo retomaste" : `Para retomar el ${esc(agFechaL(x.rev))}`}</p>` : ""}<div class="fml-ivb">${x.rev && !x.hecho ? `<button type="button" class="linkbtn" data-ivok="${esc(x.id)}">Ya lo retomé</button>` : ""}<button type="button" class="linkbtn" data-act="fml-iv" data-id="${esc(x.id)}" aria-label="Cambiar el registro del ${esc(agFechaL(x.f || ""))}">Cambiar</button><button type="button" class="linkbtn" data-ivdel="${esc(x.id)}" aria-label="Borrar el registro del ${esc(agFechaL(x.f || ""))}">Borrar</button></div></li>`).join("")}</ol>` : FML.iv === "nueva" ? "" : `<p class="hint">Todavía no hay nada registrado. Anotar qué hiciste y qué se acordó te ayuda a acompañar la trayectoria y te respalda si te lo preguntan.</p>`}`;
}
function modeloIntervV117(c, aid){
  const a = alumnosActivos(c).find(x => x.id === aid) || {}, L = (c.interv || []).filter(x => x.aid === aid).sort((p, q) => (p.f || "").localeCompare(q.f || ""));
  return {inst:c.escuela || val("institucion") || "", titulo:"Registro de intervenciones", subtitulo:a.n || "", faltaSub:"Estudiante",
    datos:[["Curso", c.curso || ""], ["Espacio curricular", nombreMateria(c.materia) || ""], ["Docente", c.docente || val("docente")]],
    secs:[{h:"Intervenciones", tableOnly:true, table:{head:["Fecha", "Con quién", "Qué se hizo", "Acuerdos"], w:[1300, 1700, 3200, 2870], rows:L.map(x => [fechaCortaIso(x.f), x.con, x.que, x.acu || ""])}}],
    firmas:[[val("docente") || "", "Docente"]]};
}
function htmlFicha(c, a){
  const F = (c.fichas || {})[a.id] || {};
  const campo = (k, l, ph, area) => `<div class="f${area ? " full" : ""}"><label for="fi-${k}">${l}</label>${area ? `<textarea id="fi-${k}" data-ficha="${k}" rows="2" placeholder="${ph}">${esc(F[k] || "")}</textarea>` : `<input id="fi-${k}" data-ficha="${k}"${k === "tel" ? ` type="tel"` : ""} placeholder="${ph}" value="${esc(F[k] || "")}" autocomplete="off">`}</div>`;
  return `<div class="cfg-grid">${campo("aviso", "A quién avisar", "Ej.: la abuela, María")}${campo("tel", "Teléfono, con característica", "Ej.: 381 555 1234")}
    ${campo("intereses", "Intereses o fortalezas", "Ej.: fútbol, dibujo, le gusta explicar a sus compañeros", true)}
    <div class="f"><label for="fi-ppi">Proyecto pedagógico (PPI)</label><select id="fi-ppi" data-ficha="ppi"><option value="">No</option><option value="si"${F.ppi === "si" ? " selected" : ""}>Sí</option><option value="consultar"${F.ppi === "consultar" ? " selected" : ""}>A consultar</option></select></div>
    ${campo("obs", "Observaciones", "Lo que quieras tener presente", true)}</div>
    <p class="hint">Anotá solo lo que te sirva para acompañar su trayectoria. Se guarda solo, en este dispositivo y en tus copias de seguridad.</p>`;
}
function modeloDiagnosticoBase(c){
  const an = +c.anio || 8, prev = String(Math.max(7, an - 1)), L = ((CURRICULUM[c.materia] || {})[prev] || (CURRICULUM[c.materia] || {})[String(an)] || []).slice(0, 6);
  const items = L.length ? L.map((s, i) => contraer(`${i + 1}. ¿Qué sabés sobre ${temaArt(sinPunto(s.includes(":") ? s.split(":")[0] : s))}? Explicalo con tus palabras y da un ejemplo.`)) : ["1. ¿Qué temas recordás de esta materia del año pasado?", "2. Elegí uno y explicalo con un ejemplo."];
  return {inst:c.escuela || val("institucion") || "", titulo:"Evaluación diagnóstica", subtitulo:`${nombreMateria(c.materia) || ""} · ${c.curso || ""}`, faltaSub:"",
    datos:[["Nombre y apellido", ""], ["Fecha", ""]],
    secs:[{h:"Para empezar", body:"Respondé con lo que sepas. No lleva nota: sirve para que tu docente sepa de dónde partimos."}, {h:"Preguntas", body:[...items, `${items.length + 1}. ¿Qué te gustaría aprender este año en ${nombreMateria(c.materia) || "esta materia"}?`].join("\n\n")}],
    firmas:null};
}
/* ============================================================
   Alerta temprana de trayectorias en riesgo
   ============================================================ */
function riesgoAlumnosV118(c){
  const p = perVer(c), ap = aprobC(c), h21 = (() => { const d = new Date(); d.setDate(d.getDate() - 21); return isoDe(d); })(), out = [];
  alumnosActivos(c).forEach(a => {
    const m = [], r = asisResumen(c, a.id, p);
    if (r.clases >= 4 && r.faltas > 1 && r.pct >= 15) m.push(`${r.pct} % de faltas`);
    const pr = promPeriodo(c, a.id, p); if (bajoC(c, a.id, p)) m.push(`promedio ${fmtN(pr)}`);
    const ns = evalsDe(c, p).map(e => notaEval(c, a.id, e.id)).filter(x => x != null);
    if (ns.length >= 2 && ns[ns.length - 1] <= ns.slice(0, -1).reduce((s, x) => s + x, 0) / (ns.length - 1) - maxC(c) * 0.15) m.push("notas en baja");
    const cond = (c.cond || []).filter(k => k.aid === a.id && k.f >= h21);
    const tareas = cond.filter(k => /no entrega la tarea/i.test(k.t)).length; if (tareas >= 2) m.push(`${tareas} tareas sin entregar`);
    const neg = cond.filter(k => k.tipo === "-").length - (tareas >= 2 ? tareas : 0); if (neg >= 3) m.push("conducta a mejorar");
    if (m.length >= 2) out.push({a, m});
  });
  return out;
}
function avisosAula22V119(){
  const av = [], hoy = hoyIso(), man = (() => { const d = new Date(); d.setDate(d.getDate() + 1); return isoDe(d); })();
  cdatos().cursos.forEach(c => {
    (c.interv || []).filter(x => x.rev && !x.hecho && x.rev <= man && x.rev >= adSuma(hoy, 0, -2)).slice(0, 2).forEach(x => { const a = alumnosActivos(c).find(y => y.id === x.aid); if (a) av.push({f:x.rev, t:`${x.rev < hoy ? "Quedó pendiente" : "Toca"} volver a ver lo acordado con ${pinTapa() ? `un estudiante de ${c.curso}.` : `${a.n} (${c.curso}): ${x.acu || x.que}`}`.slice(0, 160), act:"familias", cid:c.id}); });
    const R = enClases(c) ? riesgoAlumnos(c) : []; if (R.length) av.push({f:"4", t:pinTapa() ? `En ${c.curso}, ${pinCuantos(R.length)} ${R.length === 1 ? "muestra" : "muestran"} señales de riesgo.` : `En ${c.curso}, ${R.length === 1 ? `${R[0].a.n} muestra señales de riesgo (${R[0].m.slice(0, 2).join(", ")}).` : `${R.length} estudiantes muestran señales de riesgo: ${R.slice(0, 2).map(x => x.a.n.split(",")[0]).join(", ")}${R.length > 2 ? " y otros" : ""}.`}`, act:"semana", cid:c.id});
  });
  return av.slice(0, 3);
}

/* ============================================================
   Guía para el suplente y versión sin proyector
   ============================================================ */
const RX_TEC = /proyector|video|youtube|internet|computadora|notebook|netbook|celular|simulador|phet|presentaci[oó]n|diapositiva|aplicaci[oó]n|plataforma|classroom|enlace|link|online/i;
function modeloSuplenteBase(sinTec){
  const M = modelo(), c = cursoSel(), ult = c ? (c.temas || []).slice().sort((a, b) => (b.f || "").localeCompare(a.f || ""))[0] : null;
  const rec = itemsLista(val("recursos")), tec = rec.filter(r => RX_TEC.test(r));
  const intro = [{h:"Para quien me reemplaza", body:`Gracias por cubrir la clase. ${ult ? `En la última clase (${fechaCortaIso(ult.f)}) vimos: ${ult.tema}${ult.act ? `. ${ult.act}` : ""}.` : ""}\nAbajo está lo planificado para hoy. Al terminar, te pido que dejes anotado en preceptoría qué se llegó a hacer y quiénes estuvieron ausentes.`}];
  const alt = sinTec ? [{h:"Si no hay proyector ni internet", body:tec.length ? `Estos recursos necesitan conexión o equipos:\n${tec.map(r => "• " + r).join("\n")}\nEn su lugar: trabajar con la ficha para estudiantes impresa o copiada en el pizarrón, explicar con dibujos y esquemas en el pizarrón y, si había un video o un simulador, describir la situación y pedir que la representen en la carpeta.` : "La clase no depende de proyector ni de internet: alcanza con el pizarrón y la ficha para estudiantes."}] : [];
  return {...M, titulo:sinTec ? "Clase sin proyector ni internet" : "Guía para el suplente", subtitulo:M.subtitulo, secs:[...intro, ...alt, ...M.secs.filter(s => !/^(Fundamentación|Capacidades|Competencias|Bibliografía)$/.test(s.h || ""))], firmas:null};
}

function bindNuevas22(){
  bindCorregir();
  /* valoración en el libro de temas y en el modo aula */
  $("cur-panel").addEventListener("click", e => {
    const ri = e.target.closest("[data-rsint]"); if (ri){ famAbrir(ri.dataset.rsint, "interv"); return; }
    const a2 = e.target.closest("[data-act2]");
    if (a2){
      const c = cursoSel(); if (!c) return;
      if (a2.dataset.act2 === "iv-add"){
        const que = $("iv-que").value.trim(), ed = FML.iv && FML.iv !== "nueva" && (c.interv || []).find(x => x.id === FML.iv), o = {f:$("iv-f").value || hoyIso(), con:$("iv-con").value, que, acu:$("iv-acu").value.trim(), rev:$("iv-rev").value || ""};
        if (!que){ toast("Escribí qué se hizo o se habló."); $("iv-que").focus(); return; }
        if (o.rev && o.rev < o.f){ toast("La fecha para retomarlo es anterior a la del registro."); $("iv-rev").focus(); return; }
        const antes = ed && {...ed}, n = ed || {id:nuevoIdC("iv"), aid:CUR.famAid, ...o, hecho:false};
        if (ed) Object.assign(ed, o, o.rev !== antes.rev ? {hecho:false} : {}); else c.interv = [...(c.interv || []), n];
        if (!cguardar()){ if (ed) Object.assign(ed, antes); else c.interv = c.interv.filter(x => x !== n); return; }
        delete FML.bor[`${CUR.famAid}|interv|${ed ? ed.id : "nueva"}`]; FML.iv = ""; famVer('[data-act="fml-iv"][data-id="nueva"]'); renderTuDia(); toast(ed ? "Cambios guardados." : "Intervención registrada."); return;
      }
      if (a2.dataset.act2 === "iv-doc"){ const a = alumnosActivos(c).find(x => x.id === CUR.famAid) || {}; bajarDoc(modeloInterv(c, CUR.famAid), `intervenciones-${slug(a.n || "alumno")}`, "docx", "Registro descargado."); return; }
      if (a2.dataset.act2 === "diag-doc"){ bajarDoc(modeloDiagnostico(c), `diagnostico-${slug(c.curso || "curso")}`, "docx", "Diagnóstico descargado."); return; }
    }
    const ok = e.target.closest("[data-ivok]"); if (ok){ const c = cursoSel(), x = (c.interv || []).find(y => y.id === ok.dataset.ivok); if (x){ x.hecho = true; const ver = () => { cguardar(); famVer("#fml-h"); renderTuDia(); }; ver(); toast("Marcado como retomado.", {label:"Deshacer", fn:() => { x.hecho = false; ver(); }}); } return; }
    const dl = e.target.closest("[data-ivdel]"); if (dl){ quitarDeCurso(cursoSel(), "interv", dl.dataset.ivdel, "Intervención borrada."); return; }
    const wc = e.target.closest("[data-wacopy]"); if (wc){ const ta = $(`wa-${wc.dataset.wacopy}`); try { navigator.clipboard.writeText(ta.value); toast("Mensaje copiado."); } catch (err) { ta.select(); } return; }
  });
  $("cur-panel").addEventListener("input", e => { if (e.target.id && e.target.id.startsWith("wa-")){ const a = $("cur-panel").querySelector(`[data-wago="${e.target.id.slice(3)}"]`); if (a) a.href = famLink(a.dataset.tel || "", e.target.value); } });
  $("cur-panel").addEventListener("change", e => { const t = e.target; if (t.dataset.ficha){ const c = cursoSel(); if (!c) return; c.fichas = c.fichas || {}; c.fichas[CUR.famAid] = {...(c.fichas[CUR.famAid] || {}), [t.dataset.ficha]:t.value}; cguardar(); } });
  $("aula").addEventListener("click", e => { const b = e.target.closest("[data-aval]"); if (!b) return; AULA.val = AULA.val === b.dataset.aval ? "" : b.dataset.aval; aulaFinPinta(); b.parentElement.querySelectorAll("[data-aval]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.aval === AULA.val))); });
  /* memoria al planificar */
  const tf = $("tema"), f = tf && tf.closest(".f");
  if (f && !$("memoria-box")){ f.insertAdjacentHTML("afterend", `<div class="memoria" id="memoria-box" hidden></div>`); }
  let tm = null; ["tema", "materia"].forEach(id => { const el = $(id); if (el) ["input", "change"].forEach(ev => el.addEventListener(ev, () => { clearTimeout(tm); tm = setTimeout(pintarMemoria, 350); })); });
  pintarMemoria();
  $("btn-suplente").addEventListener("click", () => bajarDoc(modeloSuplente(false), `guia-suplente-${slug(val("tema") || "clase")}`, "docx", "Guía para el suplente descargada. Compartila o imprimila."));
  $("btn-sintec").addEventListener("click", () => bajarDoc(modeloSuplente(true), `clase-sin-proyector-${slug(val("tema") || "clase")}`, "docx", "Versión sin proyector descargada."));
}

/* ============================================================
   Memoria del año por unidad
   ============================================================ */
const MEM_STOP = new Set(["unidad", "clase", "clases", "trabajo", "practico", "actividad", "actividades", "sobre", "entre", "desde", "hasta", "segun", "donde", "cuando", "tema", "temas", "introduccion", "repaso", "evaluacion"]);
function palabrasMem(s){ return norm(s || "").split(/[^a-zñ0-9]+/).filter(w => w.length >= 5 && !MEM_STOP.has(w)); }
function unidadesDelCurso(c){
  let L = planesDelCurso(c).filter(e => e.data.modo === "anual");
  if (!L.length) L = libLeer().filter(e => e.data.modo === "anual" && e.data.v.materia === c.materia && String(e.data.v.anio || "") === String(c.anio || ""));
  const e = L.sort((a, b) => (b.upd || 0) - (a.upd || 0))[0]; if (!e) return [];
  const v = e.data.v, out = [];
  for (let n = 1; n <= 8; n++){ const t = (v[`an${n}_t`] || "").trim(); if (t) out.push({t, pal:new Set(palabrasMem(`${t} ${v[`an${n}_s`] || ""}`))}); }
  return out;
}
function memoriaAnual(c){
  const temas = (c.temas || []).slice().sort((a, b) => (a.f || "").localeCompare(b.f || ""));
  const U = unidadesDelCurso(c);
  let G;
  if (U.length){
    G = U.map(u => ({t:u.t, pal:u.pal, L:[]})); const otros = {t:"Otros temas", L:[]};
    temas.forEach(t => { const w = palabrasMem(`${t.tema} ${t.act || ""}`); let best = null, bh = 0; G.forEach(g => { const h = w.filter(x => g.pal.has(x)).length; if (h > bh){ bh = h; best = g; } }); (best || otros).L.push(t); });
    G = G.filter(g => g.L.length); if (otros.L.length) G.push(otros);
  } else {
    const per = {}; temas.forEach(t => { const p = periodoDe(c, t.f); (per[p] = per[p] || []).push(t); });
    G = Object.keys(per).map(Number).sort((a, b) => a - b).map(p => { const n = nombrePeriodo(c, p); return {t:n.charAt(0).toUpperCase() + n.slice(1), L:per[p]}; });
  }
  const cuenta = L => ({bien:L.filter(t => t.val === "bien").length, regular:L.filter(t => t.val === "regular").length, mal:L.filter(t => t.val === "mal").length, sin:L.filter(t => !t.val).length});
  return {porUnidad:!!U.length, G:G.map(g => ({t:g.t, L:g.L, n:cuenta(g.L)})), tot:cuenta(temas), clases:temas.length};
}
function lineaMem(t){ return `${fechaCortaIso(t.f)}, ${sinPunto(t.tema || "sin tema")}${t.obs ? `: ${t.obs}` : t.act ? `: ${t.act}` : ""}`; }
function htmlMemoriaAnual(c){
  const M = memoriaAnual(c), T = M.tot, n = T.bien + T.regular + T.mal;
  if (n < 3) return M.clases > 2 ? `<h3>Cómo salieron las clases</h3><p class="hint">Abrí una clase y marcá si salió bien, regular o mal. Con tres marcadas aparece acá lo que conviene revisar el año que viene.</p>` : "";
  const sig = {bien:"✓", regular:"~", mal:"✗"};
  return `<h3>Cómo salieron las clases</h3><p class="ldt-mr">${listaNatural([`${T.bien} bien`, `${T.regular} regular`, `${T.mal} mal`])}.${T.sin ? ` ${T.sin === 1 ? "Queda 1" : `Quedan ${T.sin}`} sin valorar.` : ""}</p>
    <ul class="ldt-mem">${M.G.map(g => { const rev = g.L.filter(t => t.val === "mal" || t.val === "regular"); return `<li><b>${esc(g.t)}</b><span class="ldt-tira" role="img" aria-label="${esc(listaNatural([g.n.bien && `${g.n.bien} bien`, g.n.regular && `${g.n.regular} regular`, g.n.mal && `${g.n.mal} mal`, g.n.sin && `${g.n.sin} sin valorar`].filter(Boolean)))}">${g.L.map(t => `<i class="${sig[t.val] ? t.val : ""}">${sig[t.val] || ""}</i>`).join("")}</span>${rev.length ? `<span class="ldt-rev">Para revisar: ${rev.slice(0, 4).map(t => `<button type="button" class="linkbtn" data-act="tema-ed" data-id="${esc(t.id)}">${esc(sinPunto(t.tema || "Sin tema"))}</button>`).join(", ")}${rev.length > 4 ? ` y ${rev.length - 4} más` : ""}</span>` : ""}</li>`; }).join("")}</ul>
    <p class="hint">${M.porUnidad ? "Agrupado por las unidades de tu planificación anual." : "Agrupado por período. Si guardás la planificación anual en este curso, se agrupa por unidad."}</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-act2="mem-doc">Descargar la memoria (Word)</button></div>`;
}
function modeloMemoriaV117(c){
  const M = memoriaAnual(c), T = M.tot;
  const secs = [{h:"Resumen", body:`Clases registradas en el libro de temas: ${M.clases}.${T.bien + T.regular + T.mal ? `\nSalieron bien: ${T.bien}. Regular: ${T.regular}. Mal: ${T.mal}.${T.sin ? ` Sin valorar: ${T.sin}.` : ""}` : ""}`}];
  M.G.forEach(g => {
    const bien = g.L.filter(t => t.val === "bien"), rev = g.L.filter(t => t.val === "mal" || t.val === "regular");
    const partes = [`Clases: ${g.L.length}${g.n.bien + g.n.regular + g.n.mal ? ` (bien ${g.n.bien}, regular ${g.n.regular}, mal ${g.n.mal})` : ""}.`];
    if (bien.length) partes.push("Lo que funcionó:\n" + bien.map(t => "• " + lineaMem(t)).join("\n"));
    if (rev.length) partes.push("Para revisar el año que viene:\n" + rev.map(t => `• ${t.val === "mal" ? "Salió mal" : "Regular"}. ${lineaMem(t)}`).join("\n"));
    secs.push({h:g.t, body:partes.join("\n\n")});
  });
  const stA = estadisticas(c, "anual");
  if (stA.conNota || stA.asis != null) secs.splice(1, 0, {h:"Resultados del curso", body:toList([`Estudiantes: ${stA.total}. Con calificación final: ${stA.conNota}.`, stA.conNota ? `Aprobados: ${stA.aprob} (${Math.round(stA.aprob / stA.conNota * 100)} %). Promedio: ${stA.prom != null ? fmtN(Math.round(stA.prom * 10) / 10) : "sin datos"}.` : "Todavía no hay calificaciones finales.", `Asistencia media: ${stA.asis != null ? stA.asis + " %" : "sin datos"}.`])});
  secs.push({h:"Notas para el año próximo", body:notasAnioProximo(c), falta:"Completar"});
  return {inst:c.escuela || val("institucion") || "", titulo:"Memoria del año", subtitulo:nombreCurso(c), faltaSub:"Curso", datos:datosBaseCurso(c), secs, firmas:[[c.docente || val("docente") || "", "Docente"]]};
}
function avisoMemoria(){
  const m = new Date().getMonth(); if (m < 10) return [];
  const av = [];
  cursosDeAnio(new Date().getFullYear()).forEach(c => { const T = memoriaAnual(c).tot; if (T.bien + T.regular + T.mal >= 5) av.push({f:"5", t:`Cerrá el año en ${c.curso}: descargá la memoria de lo que salió bien y mal, para planificar el que viene.`, act:"temas", cid:c.id}); });
  return av.slice(0, 1);
}

/* ============================================================
   Horas invisibles en cada cargo: planificación y corrección proporcionales
   ============================================================ */
function horasInvisiblesCargo(h, j){
  const L = (j && j.lim) || {}, inv = (+L.hPlan || 0) + (+L.hCorr || 0), act = horasActuales();
  return inv && act && h ? inv / act * h : 0;
}

function bindNuevas23(){
  $("cur-panel").addEventListener("click", e => {
    const b = e.target.closest('[data-act2="mem-doc"]'); if (!b) return;
    const c = cursoSel(); if (!c) return;
    bajarDoc(modeloMemoria(c), `memoria-${slug(c.curso || "curso")}-${c.ciclo || new Date().getFullYear()}`, "docx", "Memoria del año descargada.");
  });
}

/* ============================================================
   Colectivos TESA y Exprebus: horarios de días hábiles y pasajes
   Horarios: elproximo.com.ar (TESA vigente desde el 2/3/2026, Exprebus desde el 1/1/2026), revisados:
   se descartaron filas con horarios que retroceden o con velocidades imposibles.
   ============================================================ */
const COLE_PARADAS = {
  tuc:["San Miguel de Tucumán (terminal)", -26.8365, -65.1953, ["san miguel de tucuman", "s. m. de tucuman", "terminal de omnibus"]],
  lul:["Lules", -26.922, -65.337, ["lules"]],
  fam:["Famaillá", -27.055, -65.403, ["famailla"]],
  bav:["Nueva Baviera", -27.069, -65.401, ["nueva baviera"]],
  fro:["La Fronterita", -27.052, -65.405, ["fronterita"]],
  rco:["Río Colorado", -27.151, -65.356, ["rio colorado"]],
  mon:["Monteros", -27.169, -65.497, ["monteros"]],
  rse:["Río Seco", -27.267, -65.556, ["rio seco", "villa quinteros"]],
  slu:["Santa Lucía", -27.096, -65.535, ["santa lucia"]],
  cac:["Capitán Cáceres", -27.190, -65.606, ["caceres"]],
  smo:["Sargento Moya", -27.228, -65.661, ["sargento moya", "sgto. moya"]],
  con:["Concepción", -27.347, -65.594, ["concepcion", "arcadia"]],
  agu:["Aguilares", -27.432, -65.617, ["aguilares"]],
  san:["Santa Ana", -27.474, -65.685, ["santa ana"]],
  alb:["Juan Bautista Alberdi", -27.586, -65.615, ["alberdi"]],
  coc:["La Cocha", -27.771, -65.585, ["la cocha"]],
  piz:["Los Pizarros", null, null, ["pizarro"]],
  rhu:["Río Huacra", null, null, ["huacra"]]
};
const COLE_DATA = [{"e":"TESA","s":"Común","r":["tuc0355 fam0382 rco0402","tuc0360 fam0387 mon0405 con0440","tuc0340 fam0367 mon0385 con0420 agu0440 alb0460","tuc0390 fam0417 mon0435 con0470","tuc0375 con0445 agu0465 alb0485","tuc0415 fam0442 mon0460 con0495","tuc0450 fam0477 mon0495 con0530","tuc0430 con0500 agu0520 alb0540","tuc0475 fam0502 mon0520 con0555","tuc0510 fam0537 mon0555 con0590","tuc0490 con0560 agu0580 alb0600","tuc0540 fam0567 mon0585 con0620","tuc0560 fam0587 mon0605 con0640","tuc0525 fam0552 mon0570 con0605 agu0625 alb0645","tuc0600 fam0627 mon0645 con0680","tuc0580 con0650 agu0670 alb0690","tuc0630 fam0657 mon0675 con0710","tuc0615 con0685 agu0705 alb0725","tuc0660 fam0687 mon0705 con0740","tuc0650 con0720 agu0740 alb0760","tuc0740 fam0767 rco0787","tuc0685 fam0712 mon0730 con0765 agu0785 san0800","tuc0695 con0765 agu0785 alb0805","tuc0730 fam0757 mon0775 con0810","tuc0705 fam0732 mon0750 con0785 agu0805 alb0825","tuc0750 fam0777 mon0795 con0830","tuc0780 fam0807 mon0825 con0860","tuc0720 con0790 agu0810 alb0830 coc0855 piz0870","tuc0765 con0835 agu0855 alb0875","tuc0795 fam0822 mon0840 con0875","tuc0825 fam0852 mon0870 con0905","tuc0810 con0880 agu0900 alb0920","tuc0845 fam0872 mon0890 con0925 agu0945","tuc0885 fam0912 mon0930 con0965","tuc0865 con0935 agu0955 alb0975","tuc0935 fam0962 mon0980 con1015","tuc0915 con0985 agu1005 alb1025","tuc1010 fam1037 rco1057","tuc0955 fam0982 mon1000 con1035 agu1055 san1070","tuc0990 fam1017 mon1035 con1070","tuc0975 con1045 agu1065 alb1085","tuc1015 fam1042 mon1060 con1095","tuc1055 fam1082 mon1100 con1135","tuc1030 con1100 agu1120 alb1140","tuc1085 fam1112 mon1130 con1165","tuc1075 con1145 agu1165 alb1185","tuc1115 fam1142 mon1160 con1195","tuc1100 con1170 agu1190 alb1210","tuc1145 fam1172 mon1190 con1225","tuc1135 con1205 agu1225 alb1245","tuc1175 fam1202 mon1220 con1255","tuc1160 con1230 agu1250 alb1270","tuc1205 fam1232 mon1250 con1285","tuc1210 con1280 agu1300 alb1320","tuc1245 fam1272 mon1290 con1325","tuc1240 fam1267 mon1285 con1320 agu1340 alb1360","tuc1290 fam1317 mon1335 con1370","tuc1265 con1335 agu1355 alb1375 coc1400 piz1415","tuc1325 fam1352 mon1370 con1405 agu1425 alb1445","tuc1350 fam1377 mon1395 con1430 agu1445 alb1470"]},{"e":"TESA","s":"Común","r":["alb0270 agu0290 con0315 mon0350 fam0365 tuc0410","con0335 mon0370 fam0385 tuc0430","alb0310 agu0330 con0355 tuc0440","mon0390 fam0405 tuc0450","rco0405 fam0425 tuc0470","agu0360 con0385 mon0420 fam0435 tuc0480","con0395 mon0430 fam0445 tuc0490","alb0365 agu0385 con0410 mon0445 fam0460 tuc0505","piz0355 coc0370 alb0395 agu0415 con0440 tuc0525","con0460 mon0495 fam0510 tuc0555","alb0430 agu0450 con0475 tuc0560","con0490 mon0525 fam0540 tuc0585","alb0480 agu0500 con0525 tuc0610","con0515 mon0550 fam0565 tuc0610","con0540 mon0575 fam0590 tuc0635","alb0515 agu0535 con0560 tuc0645","con0575 mon0610 fam0625 tuc0670","alb0565 agu0585 con0610 tuc0695","con0600 mon0635 fam0650 tuc0695","con0635 mon0670 fam0685 tuc0730","alb0620 agu0640 con0665 tuc0750","con0655 mon0690 fam0705 tuc0750","con0695 mon0730 fam0745 tuc0790","alb0665 agu0685 con0710 tuc0795","con0730 mon0765 fam0780 tuc0825","alb0710 agu0730 con0755 mon0790 fam0805 tuc0850","rco0795 fam0810 tuc0855","con0770 mon0805 fam0820 tuc0865","alb0745 agu0765 con0790 tuc0875","alb0780 agu0800 con0825 tuc0910","con0820 mon0855 fam0870 tuc0915","con0850 mon0885 fam0900 tuc0945","alb0825 agu0845 con0870 tuc0955","alb0855 agu0875 con0900 tuc0985","con0875 mon0900 tuc0985","con0890 mon0925 fam0940 tuc0985","alb0890 agu0910 con0935 mon0970 fam0985 tuc1030","alb0940 agu0960 con0985 tuc1070","con0975 mon1010 fam1025 tuc1070","piz0935 coc0950 alb0975 agu0995 con1020 tuc1105","fam1085 tuc1130","alb1005 agu1025 con1050 mon1085 fam1100 tuc1145","con1080 mon1115 fam1130 tuc1175","alb1050 agu1070 con1095 tuc1180","con1110 mon1145 fam1160 tuc1205","alb1115 agu1135 con1160 tuc1245","con1150 mon1185 fam1200 tuc1245","alb1210 agu1230 con1250","con1185 mon1220 fam1235 tuc1280","alb1165 agu1185 con1210 tuc1295","con1205 mon1240 fam1255 tuc1300","con1240 mon1275 fam1290 tuc1335","con1270 mon1305 fam1320 tuc1365","alb1250 agu1270 con1295 tuc1380","con1310 mon1345 fam1360 tuc1405","alb1340 agu1360 con1385 mon1420 fam1435 tuc1480"]},{"e":"Exprebus","s":"Común","r":["tuc0285 lul0325 fam0345 fro0355","tuc0270 lul0310 fam0330 mon0355","tuc0300 lul0340 fam0360 mon0385","tuc0330 lul0370 fam0390 mon0415","tuc0360 lul0400 fam0420 mon0445","tuc0400 lul0440 fam0460 rse0490","tuc0420 lul0460 fam0480 mon0505","tuc0420 lul0460 fam0480 rse0505","tuc0450 lul0490 fam0510 rse0535","tuc0480 lul0520 fam0540 mon0565","tuc0480 lul0520 fam0540 rse0570","tuc0510 lul0550 fam0570 mon0595","tuc0510 lul0550 fam0570 rse0595","tuc0540 lul0580 fam0600 mon0625","tuc0540 lul0580 fam0600 rse0625","tuc0570 lul0610 fam0630 rse0655","tuc0600 lul0640 fam0660 mon0685","tuc0600 lul0640 fam0660 rse0685","tuc0630 lul0670 fam0690 rse0715","tuc0640 lul0680 fam0700 rse0730","tuc0655 lul0695 fam0715 mon0730 slu0745","tuc0645 lul0685 fam0705 cac0745 smo0760","tuc0700 lul0740 fam0760 mon0785","tuc0670 lul0710 fam0730 mon0755 cac0770 smo0785","tuc0675 lul0715 fam0735 rse0760 slu0780 smo0795","tuc0750 lul0790 fam0810","tuc0760 lul0800 fam0820","tuc0705 lul0745 fam0765 rse0790 slu0810 smo0825","tuc0720 lul0760 fam0780 mon0805 rse0825 smo0840","tuc0730 lul0770 fam0790 rse0815 slu0835 smo0850","tuc0740 lul0780 fam0800 mon0825 rse0845 smo0860","tuc1170 lul1210 fam1230","tuc1270 lul1310 fam1330 mon1355","tuc1335 lul1375 fam1395 mon1420","mon0055 rse0075 smo0090"]},{"e":"Exprebus","s":"Común","r":["con0270 rse0285 mon0305 fam0330 lul0350 tuc0390","con0310 rse0325 mon0345 fam0370 lul0390 tuc0430","slu0345 fam0375 lul0395 tuc0435","mon0365 fam0390 lul0410 tuc0450","rse0365 fam0390 lul0410 tuc0450","fro0390 fam0400 lul0420 tuc0460","fro0390 fam0405 lul0425 tuc0465","cac0390 fam0420 lul0440 tuc0480","rse0400 fam0425 lul0445 tuc0485","rse0430 fam0455 lul0475 tuc0515","smo0390 cac0410 rse0430 fam0455 lul0475 tuc0515","con0400 smo0420 rse0440 fam0465 lul0485 tuc0525","rse0455 fam0480 lul0500 tuc0540","bav0495 fam0500 lul0520 tuc0560","cac0495 fam0525 lul0545 tuc0585","rse0515 fam0540 lul0560 tuc0600","rse0550 fam0575 lul0595 tuc0635","rse0580 fam0605 lul0625 tuc0665","slu0575 fam0605 lul0625 tuc0665","rse0610 fam0635 lul0655 tuc0695","rse0640 fam0665 lul0685 tuc0725","rse0640 fam0695 lul0715 tuc0755","rse0670 fam0725 lul0745 tuc0785","rse0700 fam0725 lul0745 tuc0785","rse0700 fam0760 lul0780 tuc0820","fam0780 lul0800 tuc0840","rse0735 fam0780 lul0800 tuc0840","cac0750 fam0820 lul0840 tuc0880","cac0750 fam0830 lul0850 tuc0890","rse0795 fam0855 lul0875 tuc0915","con0765 smo0785 rse0805 fam0865 lul0885 tuc0925","fro0860 fam0875 lul0895 tuc0935","smo0790 cac0810 rse0830 mon0870 fam0880 lul0900 tuc0940","rse0850 fam0885 lul0905 tuc0945","fro0870 fam0900 lul0920 tuc0960","fam0905 lul0925 tuc0965","rse0910 fam0960 lul0980 tuc1020","bav0955 fam0975 lul0995 tuc1035","rse0910 fam0975 lul0995 tuc1035","cac0945 fam0985 lul1005 tuc1045","cac0945 fam0995 lul1015 tuc1055","rse0995 fam1055 lul1075 tuc1115","rse1030 fam1080 lul1100 tuc1140","rse1000 fam1085 lul1105 tuc1145","rse1055 fam1115 lul1135 tuc1175","rse1060 fam1145 lul1165 tuc1205","rse1090 fam1145 lul1165 tuc1205","rse1120 fam1175 lul1195 tuc1235","rse1150 fam1205 lul1225 tuc1265","rse1150 fam1235 lul1255 tuc1295","rse1180 fam1235 lul1255 tuc1295","rse1210 fam1265 lul1285 tuc1325","cac1235 fam1295 lul1315 tuc1355","con1200 smo1220 rse1240 fam1295 lul1315 tuc1355","cac1235 rse1270 fam1340 lul1360 tuc1400","rse1270 fam1340 lul1360 tuc1400","rse1315 fam1360 lul1380 tuc1420","rse1315 fam1365 lul1385 tuc1425","fro1350 fam1380 lul1400 tuc1440","fro1350 fam1400 lul1420 tuc1460","bav1375 fam1400 lul1420 tuc1460"]},{"e":"Exprebus","s":"Semirrápido","r":["con0300 agu0325 san0350 alb0380","con0300 agu0325 alb0350 coc0380","tuc0360 fam0385 mon0405 con0440 agu0465","tuc0390 fam0415 mon0435 con0470 agu0495","tuc0330 fam0355 mon0375 con0410 agu0435 alb0460 coc0490 rhu0525","tuc0420 fam0445 mon0465 con0500 agu0525","tuc0480 fam0505 mon0525 con0560 agu0585","tuc0560 fam0585 mon0605","tuc0550 fam0575 mon0595 con0630 agu0655","tuc0510 fam0535 mon0555 con0590 agu0615 alb0640 coc0670","tuc0600 fam0625 mon0645 con0680 agu0705","tuc0640 fam0665 mon0685 con0720 agu0745","tuc0630 fam0655 mon0675 con0710 agu0735 alb0760","tuc0660 fam0685 mon0705 con0740 agu0765","tuc0690 fam0715 mon0735 con0770 agu0795","tuc0725 fam0750 mon0770 con0805 agu0830","tuc0790 fam0815 mon0835 con0870 agu0895","tuc0750 fam0775 mon0795 con0830 agu0855 alb0880 coc0910 piz0925","tuc0840 fam0865 mon0885 con0920 agu0945","tuc0930 fam0955 mon0975 con1010 agu1035","tuc0870 fam0895 mon0915 con0950 agu0975 alb1000 coc1030 rhu1065","tuc0990 fam1015 mon1035 con1070 agu1095","tuc1050 fam1075 mon1095 con1130 agu1155","tuc1080 fam1105 mon1125 con1160 agu1185","tuc1020 fam1045 mon1065 con1100 agu1125 alb1150 coc1180 rhu1215","tuc1140 fam1165 mon1185 con1220 agu1245","tuc1110 fam1135 mon1155 con1190 agu1215 alb1240 coc1270 piz1285","tuc1200 fam1225 mon1245 con1280 agu1305","tuc1275 fam1300 mon1320 con1355 agu1380","tuc1245 fam1270 mon1290 con1325 agu1350 alb1375 coc1405","tuc1245 fam1270 mon1290 con1325 agu1350 alb1375 coc1406","tuc1320 fam1345 mon1365 con1400 agu1425","tuc1380 fam1405 mon1425 con1460 agu1485"]},{"e":"Exprebus","s":"Semirrápido","r":["agu0240 con0265 mon0300 fam0320 tuc0350","agu0270 con0295 mon0330 fam0350 tuc0380","alb0305 agu0330 con0355 mon0390 fam0410 tuc0440","coc0330 alb0345 san0375 con0400 mon0425 fam0460 tuc0480","alb0385 san0415 con0440 mon0465 fam0500 tuc0520","agu0470 con0495 mon0530 fam0550 tuc0580","agu0500 con0525 mon0560 fam0580 tuc0610","agu0530 con0555 mon0590 fam0610 tuc0640","mon0620 fam0640 tuc0670","agu0590 con0615 mon0650 fam0670 tuc0700","rhu0530 alb0565 san0595 con0620 mon0645 fam0680 tuc0700","agu0660 con0685 mon0720 fam0740 tuc0770","agu0710 con0735 mon0770 fam0790 tuc0820","agu0750 con0775 mon0810 fam0830 tuc0860","alb0730 san0760 con0785 mon0810 fam0845 tuc0865","agu0770 con0795 mon0830 fam0850 tuc0880","agu0800 con0825 mon0860 fam0880 tuc0910","agu0840 con0865 mon0900 fam0920 tuc0950","agu0900 con0925 mon0960 fam0980 tuc1010","agu0950 con0975 mon1010 fam1030 tuc1060","agu0975 con1000 mon1035 fam1055 tuc1085","rhu0935 coc0950 alb0980 agu1005 con1030 mon1065 fam1085 tuc1115","agu1040 con1065 mon1100 fam1120 tuc1150","agu1105 con1130 mon1165 fam1185 tuc1215","agu1160 con1185 mon1220 fam1240 tuc1270","agu1190 con1215 mon1250 fam1270 tuc1300","rhu1130 alb1165 san1195 con1220 mon1245 fam1280 tuc1300","agu1275 con1310 mon1330 fam1360","rhu1235 alb1270 san1300 con1325 mon1350 fam1385 tuc1405","coc1305 alb1320 san1350 con1375 mon1400 fam1435 tuc1455","alb1410 san1440 con1465 mon1490"]}];
const COLE_FUENTES = {
  horarios:"Horarios de días hábiles publicados en elproximo.com.ar (TESA desde el 2/3/2026, Exprebus desde el 1/1/2026). Son orientativos.",
  tesa:"Cuadro tarifario de TESA del 15/7/2026 (publicado por Contexto Tucumán).",
  exp:"Resolución 3444/DGT-2026 de la Dirección General de Transporte (julio de 2026): valores desde la Capital."
};
/* [desde, hasta, ida, ida y vuelta] */
const TARIFA_TESA = [["tuc","fam",4400,8400],["tuc","rco",5800,11000],["tuc","mon",5700,11000],["tuc","rse",6900,13000],["tuc","con",7600,14500],["tuc","agu",8200,15000],["tuc","san",8700,16000],["tuc","alb",8700,16000],["tuc","coc",9600,18000],["tuc","piz",9600,18000],
  ["fam","rco",1900,3600],["fam","con",5400,10700],["fam","agu",6900,13100],["fam","san",8200,15600],["fam","alb",8200,15600],["fam","coc",8700,16500],["fam","piz",8700,16500],
  ["mon","con",4400,8400],["mon","agu",5700,10800],["mon","san",6100,11600],["mon","alb",6300,12000],["mon","coc",8200,15600],["mon","piz",8200,15600],
  ["con","san",4400,8400],["con","alb",4400,8400],["con","coc",6100,11600],["con","piz",6100,11600],["agu","san",3000,5500],["agu","alb",3000,5500],["agu","coc",5700,10850],["agu","piz",5700,10850],
  ["alb","coc",4400,8400],["alb","piz",4400,8400],["coc","piz",1900,3600]];
const TARIFA_EXP = [["tuc","fam",4200],["tuc","mon",5600],["tuc","con",7200],["tuc","agu",8700],["tuc","alb",9400],["tuc","coc",9000]];
let COLE = null;
function colectivos(){
  if (COLE) return COLE;
  COLE = [];
  COLE_DATA.forEach(T => T.r.forEach(r => { const st = {}; r.split(" ").forEach(x => { st[x.slice(0, 3)] = +x.slice(3); }); COLE.push({e:T.e, s:T.s, st}); }));
  return COLE;
}
function tarifaCole(emp, a, b){
  const L = emp === "TESA" ? TARIFA_TESA : TARIFA_EXP, t = L.find(x => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a));
  return t ? {ida:t[2], iv:t[3] || null, fuente:emp === "TESA" ? COLE_FUENTES.tesa : COLE_FUENTES.exp} : null;
}
function paradaDe(o){ return paradaCole(o.loc, o.lat, o.lon) || (o.lat == null ? paradaCole(o.nombre) : null); } /* el nombre del lugar («Casa», «Escuela Alberdi») no es una localidad */
function paradaCole(texto, lat, lon){
  const t = norm(texto || "");
  if (t){
    const hit = Object.entries(COLE_PARADAS).find(([, p]) => p[3].some(a => t.includes(a)) && (lat == null || p[1] == null || kmEntre({lat, lon}, {lat:p[1], lon:p[2]}) < 15));
    if (hit) return hit[0];
    if (/^(san miguel|tucuman|capital)\b/.test(t)) return "tuc";
  }
  if (lat == null || lon == null) return null;
  let best = null, bd = 1e9;
  Object.entries(COLE_PARADAS).forEach(([k, p]) => { if (p[1] == null) return; const d = kmEntre({lat, lon}, {lat:p[1], lon:p[2]}); if (d < bd){ bd = d; best = k; } });
  return bd <= (best === "tuc" ? 9 : 5) ? best : null;
}
/* Servicios que pasan por a y después por b */
function viajesCole(a, b){
  const vistos = new Set(), out = [];
  colectivos().forEach(R => { const ta = R.st[a], tb = R.st[b]; if (ta == null || tb == null || ta >= tb) return; const k = `${R.e}|${R.s}|${ta}|${tb}`; if (vistos.has(k)) return; vistos.add(k); out.push({e:R.e, s:R.s, sale:ta, llega:tb, st:R.st}); });
  return out.sort((x, y) => x.sale - y.sale || x.llega - y.llega);
}
function hmCole(m){ m = ((m % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; }
function nombreServ(x){ return `${x.e}${x.e === "Exprebus" ? ` ${x.s.toLowerCase()}` : ""}`; }
function lineaCole(x){ return `${hmCole(x.sale)} → ${hmCole(x.llega)} · ${nombreServ(x)} · ${fmtMin(x.llega - x.sale)}`; }
function textoTarifas(a, b){
  const t1 = tarifaCole("TESA", a, b), t2 = tarifaCole("Exprebus", a, b), L = [];
  if (t1) L.push(`TESA ${pesos(t1.ida)}${t1.iv ? ` (ida y vuelta ${pesos(t1.iv)})` : ""}`);
  if (t2) L.push(`Exprebus ${pesos(t2.ida)}`);
  return L.join(" · ");
}
/* Para un cargo: con qué colectivo llegar, con cuál volver y cuánto sale */
function planCole(v, j){
  const o = origenActual(j); if (!o) return null;
  const a = paradaDe(o), b = paradaCole(v.localidad, v.lat, v.lon);
  if (!a || !b || a === b) return {a, b};
  const s = segDe(j, v), G = new Map();
  /* Cada día tiene su entrada y su salida; los días con el mismo horario van juntos */
  const porDia = {}; ((s && s.horario) || []).forEach(h => { const x = aMin(h.ini), y = aMin(h.fin); if (x == null) return; const D = porDia[+h.dia] = porDia[+h.dia] || {ini:x, fin:null}; D.ini = Math.min(D.ini, x); if (y != null) D.fin = Math.max(D.fin || 0, y); });
  Object.entries(porDia).forEach(([d, x]) => { const k = `${x.ini}|${x.fin}`; if (!G.has(k)) G.set(k, {...x, dias:[]}); G.get(k).dias.push(+d); });
  if (!G.size){ const h = horaEntrada(v, j); G.set("", {ini:h != null ? h * 60 : null, fin:null, dias:[]}); }
  const idas = viajesCole(a, b), vueltas = viajesCole(b, a);
  const grupos = [...G.values()].map(g => ({...g, ida:g.ini != null ? idas.filter(x => x.llega <= g.ini - 10).pop() || null : null, vuelta:g.fin ? vueltas.find(x => x.sale >= g.fin + 10) || null : null}));
  const {ini, fin, ida, vuelta} = grupos[0], ultima = vueltas.length ? vueltas[vueltas.length - 1] : null;
  const tar = [tarifaCole("TESA", a, b), tarifaCole("Exprebus", a, b)].filter(Boolean);
  const p1 = ida ? tarifaCole(ida.e, a, b) : null, p2 = vuelta ? tarifaCole(vuelta.e, a, b) : null;
  /* Ida y vuelta en empresas distintas: son dos pasajes sueltos */
  const precio = p1 && p2 && ida.e !== vuelta.e ? {...p1, iv:p1.ida + p2.ida} : p1 || tar.sort((p, q) => p.ida - q.ida)[0] || null;
  return {a, b, ini, fin, ida, vuelta, grupos, ultima, idas:idas.length, vueltas:vueltas.length, precio};
}
function htmlPlanCole(v, j){
  const P = planCole(v, j); if (!P) return "";
  const N = k => COLE_PARADAS[k][0];
  if (!P.a || !P.b) return `<p class="hint cg-cole">${!P.a ? "No encontré una parada de TESA o Exprebus cerca de donde salís." : "No encontré una parada de TESA o Exprebus cerca de esta escuela."} Los horarios cargados son de la ruta 38 y la ruta 307, entre la Capital y el sur.</p>`;
  if (P.a === P.b) return "";
  if (!P.idas) return `<p class="hint cg-cole">No hay servicios directos de TESA o Exprebus entre ${esc(N(P.a))} y ${esc(N(P.b))} en los horarios cargados.</p>`;
  const L = [];
  P.grupos.forEach(g => {
    const D = P.grupos.length > 1 ? `${cap(g.dias.map(d => DIAS_SEM[d]).join(", ").replace(/, ([^,]*)$/, " y $1"))}, ` : "", I = D ? "ida" : "Ida", V = D ? "vuelta" : "Vuelta";
    if (g.ida) L.push(`<li><b>${D}${I}:</b> ${esc(lineaCole(g.ida))}${g.ini != null ? `, para entrar a las ${hmCole(g.ini)}` : ""}</li>`);
    else if (g.ini != null) L.push(`<li class="cg-sup"><b>${D}${I}:</b> ningún colectivo llega a ${esc(N(P.b))} antes de las ${hmCole(g.ini)}.</li>`);
    if (g.vuelta) L.push(`<li><b>${D}${V}:</b> ${esc(lineaCole(g.vuelta))}</li>`);
    else if (g.fin) L.push(`<li class="cg-sup"><b>${D}${V}:</b> no hay colectivo después de las ${hmCole(g.fin)}.</li>`);
  });
  if (P.ultima) L.push(`<li>Último de vuelta: ${hmCole(P.ultima.sale)} (${esc(nombreServ(P.ultima))})</li>`);
  const tt = textoTarifas(P.a, P.b);
  return `<div class="cg-cole"><b>Colectivo de ${esc(N(P.a))} a ${esc(N(P.b))}</b><ul>${L.join("")}</ul>${tt ? `<p class="hint">Pasaje: ${tt}.</p>` : `<p class="hint">No encontré el precio de este tramo: cargá el boleto en «Desde dónde salís».</p>`}<p class="hint">Días hábiles. ${P.idas} servicios de ida y ${P.vueltas} de vuelta. Horarios orientativos: confirmalos en la terminal.</p><button type="button" class="linkbtn" data-coleab="${esc(P.a)}|${esc(P.b)}">Ver todos los horarios</button></div>`;
}
/* Ventana de consulta */
const CO = {a:"", b:"", modo:"salir", hora:"", fija:false, sel:"", reloj:0}; /* fija: la hora la puso el docente; sel: el servicio que tocó */
function abrirCole(a, b){
  const j = juntaLeer(), o = origenActual(j);
  CO.a = a || CO.a || (o ? paradaDe(o) : "") || paradaCole(localidadNota()) || "tuc"; CO.b = b || CO.b || (CO.a === "tuc" ? "con" : "tuc");
  CO.sel = ""; if (!CO.fija || !CO.hora) CO.hora = hmCole(ahoraCole());
  abrirDialogo("cole"); renderCole();
  clearInterval(CO.reloj); CO.reloj = setInterval(relojCole, 20000);
}
function ahoraCole(){ const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
/* Mientras está abierto, el cartel sigue la hora; si el docente eligió una hora o un servicio, solo cambia cuánto falta */
function relojCole(){
  if (!$("cole").open){ clearInterval(CO.reloj); return; }
  if (!CO.fija && !CO.sel && CO.modo === "salir" && document.activeElement !== $("co-h")) CO.hora = hmCole(ahoraCole());
  pintarCole();
}
/* Sábados, domingos y feriados corren otros horarios */
function noHabilCole(){
  const d = new Date(), c = CAL[d.getFullYear()], f = c && c.feriados && c.feriados[isoDe(d)];
  return f ? "feriado" : d.getDay() === 0 ? "domingo" : d.getDay() === 6 ? "sábado" : "";
}
const claveCole = x => `${x.e}|${x.s}|${x.sale}|${x.llega}`;
/* El que corresponde a lo pedido: el primero que sale después de esa hora o el último que llega antes */
function elegidoCole(L, h){
  if (CO.modo === "llegar") return L.filter(x => x.llega <= h).pop() || null;
  return (h < 240 ? L.find(x => x.sale >= 1440 + h) : null) || L.find(x => x.sale >= h) || null; /* los de después de medianoche */
}
function faltaCole(x){
  if (noHabilCole()) return "";
  const n = ahoraCole(), d = x.sale - (x.sale >= 1440 && n < 240 ? 1440 : 0) - n;
  return d === 0 ? "sale ahora" : d > 0 && d <= 240 ? `sale en ${fmtMin(d)}` : d < 0 && CO.sel ? "ya salió hoy" : "";
}
function renderCole(){
  const P = $("co-panel");
  /* El formulario se arma una sola vez: así no se pierde el foco al cambiar un dato */
  if (!$("co-a")){
    const ops = Object.entries(COLE_PARADAS).map(([k, p]) => `<option value="${k}">${esc(p[0])}</option>`).join("");
    P.innerHTML = `<div class="co-form"><div class="co-tramo"><div class="f"><label for="co-a">Desde</label><select id="co-a">${ops}</select></div><button type="button" class="btn btn-sm" data-co="invertir">Invertir</button><div class="f"><label for="co-b">Hasta</label><select id="co-b">${ops}</select></div></div>
      <div class="co-cuando"><div class="f"><label for="co-modo">Quiero</label><select id="co-modo"><option value="salir">Salir después de</option><option value="llegar">Llegar antes de</option></select></div><div class="f"><label for="co-h">Hora</label><input type="time" id="co-h"></div></div></div>
      <p class="sr-only" id="co-voz" role="status"></p><div id="co-cartel"></div><div id="co-tabla"></div>`;
  }
  $("co-a").value = CO.a; $("co-b").value = CO.b; $("co-modo").value = CO.modo;
  pintarCole();
}
function pintarCole(){
  const N = k => COLE_PARADAS[k][0].replace(" (terminal)", ""), L = viajesCole(CO.a, CO.b), h = aMin(CO.hora) ?? 0;
  if ($("co-h").value !== CO.hora && document.activeElement !== $("co-h")) $("co-h").value = CO.hora;
  const x = L.find(y => claveCole(y) === CO.sel) || elegidoCole(L, h), t = x && tarifaCole(x.e, CO.a, CO.b);
  const pasa = x ? Object.entries(x.st).filter(([k, m]) => COLE_PARADAS[k] && m > x.sale && m < x.llega).sort((p, q) => p[1] - q[1]).map(([k, m]) => `${N(k)} ${hmCole(m)}`) : [];
  const nh = noHabilCole(), falta = x ? faltaCole(x) : "";
  const cartel = CO.a === CO.b ? `<p class="aviso-c">Elegí dos localidades distintas.</p>` : !L.length ? `<p class="aviso-c">No hay servicios directos entre estas paradas en los horarios cargados.</p>`
    : !x ? `<p class="aviso-c">${CO.modo === "llegar" ? "Ningún colectivo llega antes de esa hora." : "No hay más colectivos después de esa hora."} El primero sale a las ${hmCole(L[0].sale)} y el último a las ${hmCole(L[L.length - 1].sale)}.</p>`
    : `<div class="co-cartel"><p class="co-dest">${esc(N(CO.b))}</p><p class="co-hora"><b>${hmCole(x.sale)}</b>${falta ? ` <span>${falta}</span>` : ""}</p>
      <p>Llega a las ${hmCole(x.llega)}, después de ${fmtMin(x.llega - x.sale)} de viaje. ${esc(nombreServ(x))}${t ? `, ${pesos(t.ida)}` : ""}.</p>${pasa.length ? `<p>Pasa por ${esc(pasa.join(", ").replace(/, ([^,]*)$/, " y $1"))}.</p>` : ""}</div>`;
  const aviso = nh ? `<p class="aviso-c">Hoy es ${nh} y hay menos servicios: estos horarios son de días hábiles.</p>` : "";
  if ($("co-cartel").dataset.t !== aviso + cartel){ $("co-cartel").dataset.t = aviso + cartel; $("co-cartel").innerHTML = aviso + cartel; }
  /* Para lectores de pantalla: se dice cuando cambia el servicio, no cada minuto que pasa */
  const voz = x ? `${N(CO.b)}: sale ${hmCole(x.sale)}, llega ${hmCole(x.llega)}, ${nombreServ(x)}.` : $("co-cartel").textContent; if ($("co-voz").textContent !== voz) $("co-voz").textContent = voz;
  /* Todo el día, por hora, como en el cartel de la parada */
  const horas = new Map(); L.forEach(y => { const k = Math.floor(y.sale / 60); if (!horas.has(k)) horas.set(k, []); horas.get(k).push(y); });
  const corte = CO.modo === "llegar" ? y => y.llega > h : y => y.sale < h && !(h < 240 && y.sale >= 1440 + h);
  const cls = y => y.e === "Exprebus" ? y.s === "Común" ? " co-x co-cm" : " co-x" : "", tipos = new Map(L.map(y => [nombreServ(y), cls(y)]));
  const tt = [["TESA", tarifaCole("TESA", CO.a, CO.b)], ["Exprebus", tarifaCole("Exprebus", CO.a, CO.b)]].filter(([, p]) => p);
  const fila = ([k, ys]) => `<tr><th scope="row">${String(k % 24).padStart(2, "0")}</th><td>${ys.map(y => `<button type="button" class="co-m${cls(y)}${corte(y) ? " co-no" : ""}" data-cosel="${esc(claveCole(y))}" aria-pressed="${y === x}" aria-label="${hmCole(y.sale)}, llega ${hmCole(y.llega)}, ${esc(nombreServ(y))}">${String(y.sale % 60).padStart(2, "0")}</button>`).join("")}</td></tr>`;
  $("co-tabla").innerHTML = `${L.length ? `<h3 class="co-h3">Salidas de ${esc(N(CO.a))}</h3><p class="hint co-ley">${L.length === 1 ? "Un servicio" : `${L.length} servicios`} por día hábil.${tipos.size > 1 ? ` ${[...tipos].sort((p, q) => p[1].localeCompare(q[1])).map(([n, c]) => c ? `<span><i class="co-m${c}" aria-hidden="true"></i>${esc(n)}</span>` : `<span>Sin recuadro: ${esc(n)}</span>`).join(" ")}` : ` ${esc([...tipos.keys()][0])}.`}</p>
    <table class="co-t"><caption class="sr-only">Salidas por hora: tocá un horario para ver el viaje</caption><tbody>${[...horas].map(fila).join("")}</tbody></table>` : ""}
    <div class="co-pie"><p><b>Pasaje:</b> ${tt.length ? tt.map(([e, p]) => `${e} ${pesos(p.ida)}${p.iv ? ` (ida y vuelta ${pesos(p.iv)})` : ""}`).join("; ") : "sin dato para este tramo"}.</p>
    <p class="hint">Horarios y precios orientativos: confirmalos antes de viajar. Sábados, domingos y feriados hay menos servicios.</p>
    <details class="lt-como"><summary>De dónde salen estos datos</summary><p class="hint">${esc(COLE_FUENTES.horarios)} Pasajes: TESA según su ${esc(COLE_FUENTES.tesa.charAt(0).toLowerCase() + COLE_FUENTES.tesa.slice(1))} Exprebus según la ${esc(COLE_FUENTES.exp.charAt(0).toLowerCase() + COLE_FUENTES.exp.slice(1))}</p></details></div>`;
}
function bindCole(){
  const D = $("cole");
  D.addEventListener("change", e => { const t = e.target; if (t.id === "co-a") CO.a = t.value; else if (t.id === "co-b") CO.b = t.value; else if (t.id === "co-modo") CO.modo = t.value; else if (t.id === "co-h"){ CO.hora = t.value || hmCole(ahoraCole()); CO.fija = !!t.value; } else return; CO.sel = ""; renderCole(); });
  D.addEventListener("click", e => {
    if (e.target.closest('[data-co="invertir"]')){ [CO.a, CO.b] = [CO.b, CO.a]; CO.sel = ""; renderCole(); return; }
    const m = e.target.closest("[data-cosel]"); if (!m) return;
    CO.sel = m.dataset.cosel; pintarCole();
    const n = $("co-tabla").querySelector(`[data-cosel="${CSS.escape(CO.sel)}"]`); if (n) n.focus({preventScroll:true});
    const c = $("co-cartel").getBoundingClientRect(), d = D.getBoundingClientRect(); if (c.top < d.top) $("co-cartel").scrollIntoView({block:"start", behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"});
  });
  D.addEventListener("close", () => clearInterval(CO.reloj));
  $("btn-cole").addEventListener("click", () => abrirCole());
  document.addEventListener("click", e => { const b = e.target.closest("[data-coleab]"); if (b){ const [a, c] = b.dataset.coleab.split("|"); abrirCole(a, c); } });
}
/* Correcciones de ubicación verificadas (la tabla oficial traía coordenadas de otra localidad) */
(function corregirUbicaciones(){
  const fixL = {"Juan Bautista Alberdi|6":[-27.5864, -65.6152], "Rio Colorado|8":[-27.1507, -65.3559], "Sargento Moya|10":[-27.2285, -65.6605], "Capitan Caceres|10":[-27.1898, -65.6062]};
  try { LOC_TUC.forEach(r => { const f = fixL[`${r[0]}|${r[1]}`]; if (f){ r[2] = f[0]; r[3] = f[1]; } }); } catch (e) { logSilencioso(e); }
  const fixE = {"900013900":[-27.5864, -65.6152], "900175600":[-27.1507, -65.3559], "900004500":[-27.055, -65.403]};
  try { ESC_TUC.forEach(r => { const f = fixE[r[0]]; if (f){ r[7] = f[0]; r[8] = f[1]; } }); } catch (e) { logSilencioso(e); }
})();

/* ============================================================
   Navegación de app en el celular: Hoy, Planificar, Mi curso, Carrera y Más
   ============================================================ */
const NAV_MQ = window.matchMedia ? window.matchMedia("(max-width:760px), (max-width:999px) and (pointer:coarse)") : {matches:false, addEventListener(){}};
function aplicarNav(){ const app = document.querySelector(".app"); if (app) app.classList.toggle("nav-app", NAV_MQ.matches); }
function irSeccion(s, quieto){
  const app = document.querySelector(".app"); if (!app) return;
  if (!quieto) cerrarPanelesSec();
  app.dataset.sec = s;
  document.querySelectorAll("#tabbar [data-sec]").forEach(b => b.setAttribute("aria-current", b.dataset.sec === s ? "page" : "false"));
  if (s === "hoy") renderTuDia();
  if (!quieto) window.scrollTo({top:0});
}
function itemHoja(id, b, s, prim){ return `<button type="button" class="hoja-i${prim ? " prim" : ""}" data-proxy="${esc(id)}"><b>${esc(b)}</b>${s ? `<small>${esc(s)}</small>` : ""}</button>`; }
function deMenuHoja(sel){
  return [...document.querySelectorAll(sel)].map(n => n.matches(".menu-g") ? `<h3 class="hoja-g">${esc(n.textContent)}</h3>` : n.id ? itemHoja(n.id, (n.querySelector("b") || n).textContent, (n.querySelector("small") || {}).textContent || "") : "").join("");
}
function abrirHojaBase(tipo){
  devolverAjustes();
  const L = $("hoja-l");
  $("hoja-t").textContent = tipo === "carrera" ? "Tu carrera" : "Más";
  if (tipo === "carrera") L.innerHTML = deMenuHoja("#m-carrera [role='menu'] > *");
  else {
    L.innerHTML = `<div class="hoja-top">${itemHoja("btn-nueva", "Nueva planificación", "", true)}${itemHoja("btn-lib", "Mis planificaciones", "")}</div>${deMenuHoja("#m-herr [role='menu'] > *")}<h3 class="hoja-g">Ajustes</h3><div id="hoja-aj"></div>${itemHoja("btn-ayuda", "Ayuda", "Cómo se usa, paso a paso")}`;
    const aj = document.querySelector("#m-ajustes .menu-aj");
    if (aj){ aj.classList.remove("menu-pop"); aj.classList.add("en-hoja"); aj.hidden = false; $("hoja-aj").appendChild(aj); }
  }
  abrirDialogo("hoja");
}
function devolverAjustes(){
  const aj = document.querySelector(".menu-aj.en-hoja"); if (!aj) return;
  aj.classList.remove("en-hoja"); aj.classList.add("menu-pop"); aj.hidden = true;
  const m = $("m-ajustes"); if (m) m.appendChild(aj);
}
function bindNav(){
  const tb = $("tabbar");
  tb.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sec){ irSeccion(b.dataset.sec); return; }
    if (b.dataset.go === "curso"){ $("btn-curso").click(); return; }
    abrirHoja(b.dataset.go);
  });
  document.addEventListener("click", e => {
    const p = e.target.closest("[data-proxy]");
    if (p){ const t = $(p.dataset.proxy); if (!t) return; if ($("hoja").open) cerrarDialogo("hoja"); if (p.dataset.proxy === "btn-nueva" && priFormulario()) return; if (["btn-nueva", "btn-lib"].includes(p.dataset.proxy) && NAV_MQ.matches) irSeccion("plan", true); t.click(); return; }
    const r = e.target.closest("[data-rap]");
    if (r){ if (r.dataset.rap === "corregir"){ abrirCorregir(); return; } abrirMiCurso(cdatos().cursos.length ? "asis" : "config"); }
  });
  $("hoja").addEventListener("click", e => { if (e.target.closest("#hoja-aj .aj-item")) setTimeout(() => cerrarDialogo("hoja"), 0); });
  $("hoja").addEventListener("close", devolverAjustes);
  aplicarNav();
  try { NAV_MQ.addEventListener("change", aplicarNav); } catch (e) { try { NAV_MQ.addListener(aplicarNav); } catch (e2) { logSilencioso(e2); } }
  irSeccion(seccionInicial(cdatos().cursos.length ? "hoy" : "plan"), true);
  try { bindPanelesSec(); } catch (e) { registrarError("panelesSec", e, "aviso"); }
}

