/* ============================================================
   Eventos de las herramientas extra
   ============================================================ */
function bindExtra(){
  /* Copia de seguridad y sin conexión */
  $("btn-respaldo").addEventListener("click", abrirRespaldo);
  $("resp-bajar").addEventListener("click", descargarRespaldo);
  $("resp-subir").addEventListener("click", () => $("resp-file").click());
  $("resp-file").addEventListener("change", e => { restaurarRespaldo(e.target.files && e.target.files[0]); e.target.value = ""; });
  $("resp-offline").addEventListener("click", descargarSinConexion);
  $("btn-offline").addEventListener("click", () => { abrirRespaldo(); setTimeout(() => { $("resp-otras").scrollIntoView({block:"start"}); $("resp-offline").focus({preventScroll:true}); }, 60); });
  /* PIN */
  $("btn-pin").addEventListener("click", () => dialogoPIN(leerPref().pin ? "quitar" : "crear"));
  $("pin-ok").addEventListener("click", e => { e.preventDefault(); confirmarPIN(); });
  $("pin-no").addEventListener("click", () => { cerrarDialogo("pin"); pinRes && pinRes(false); });
  $("pin").addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); confirmarPIN(); } });
  $("pin").addEventListener("cancel", () => { pinRes && pinRes(false); });
  renderAjustesPIN();
  /* Imprimir y QR */
  $("btn-imprimir").addEventListener("click", imprimirDoc);
  $("btn-qr").addEventListener("click", () => { abrirDialogo("qr"); pintarQR(); });
  $("qr-tipo").addEventListener("change", pintarQR);
  $("qr-link").addEventListener("input", pintarQR);
  $("qr-bajar").addEventListener("click", async () => { const u = $("qr-box").dataset.url; if (!u) return; const b = await (await fetch(u)).blob(); await guardarArchivo("codigo-qr.gif", b, "Imagen del código QR descargada."); });
  $("qr-grande").addEventListener("click", () => { cerrarDialogo("qr"); pantallaGrande(`<div class="g-qr">${$("qr-box").innerHTML}</div><p>Escaneá el código con la cámara del celular.</p>`); });
  /* Preguntas y pruebas */
  $("btn-preg").addEventListener("click", () => { abrirDialogo("preg"); if (!$("pq-tema").value) $("pq-tema").value = val("tema"); prEmpezar(); renderPreg(); });
  prBind();
  $("pq-tipo").addEventListener("change", pregCampos);
  $("pq-op").addEventListener("input", pregCampos);
  $("pq-q").addEventListener("input", renderPreg);
  $("pq-guardar").addEventListener("click", guardarPregunta);
  $("pq-cancelar").addEventListener("click", () => { const id = PRUEBA.ed; pregLimpiar(); renderPreg(); pregVolver(id); });
  $("pq-est").addEventListener("click", e => { const b = e.target.closest("[data-ptipo]"); if (!b) return; const k = b.dataset.ptipo; PRUEBA.tipo = k; renderPreg(); const n = $("pq-est").querySelector(`[data-ptipo="${k}"]`); if (n) n.focus(); });
  $("pq-ir").addEventListener("click", () => { const d = $("pr-armar"); d.open = true; d.scrollIntoView({block:"start", behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"}); d.querySelector("summary").focus({preventScroll:true}); });
  $("pq-marcar").addEventListener("click", () => { PRUEBA.sel = [...new Set([...PRUEBA.sel, ...pregVisibles(leerLista(PREG_KEY, []), norm(val("pq-q"))).map(x => x.id)])]; renderPreg(); });
  $("pq-desmarcar").addEventListener("click", () => { PRUEBA.sel = []; renderPreg(); });
  $("pq-traer").addEventListener("click", () => { PRUEBA.tipo = ""; });
  $("pq-traer").addEventListener("click", traerPreguntas);
  $("pq-list").addEventListener("click", e => {
    const ed = e.target.closest("[data-ped]"), dl = e.target.closest("[data-pdel]");
    if (ed){ PRUEBA.ed = ed.dataset.ped; PRUEBA.cargada = ""; renderPreg(); const d = $("pq-e").closest("details"); if (d) d.open = true; $("pq-e").focus(); return; }
    if (dl){ if (!window.confirm("¿Borrar esta pregunta del banco?")) return; guardarLista(PREG_KEY, leerLista(PREG_KEY, []).filter(x => x.id !== dl.dataset.pdel)); if (PRUEBA.ed === dl.dataset.pdel) pregLimpiar(); PRUEBA.sel = PRUEBA.sel.filter(x => x !== dl.dataset.pdel); renderPreg(); }
  });
  $("pq-list").addEventListener("change", e => { const s = e.target.dataset.psel; if (!s) return; if (e.target.checked) PRUEBA.sel.push(s); else PRUEBA.sel = PRUEBA.sel.filter(x => x !== s); renderPreg(); const c = $("pq-list").querySelector(`[data-psel="${CSS.escape(s)}"]`); if (c) c.focus({preventScroll:true}); });
  const prueba = async (clave, fmt) => { if (!preguntasElegidas().length){ toast("Marcá las preguntas que van en la prueba."); return; } await bajarDoc(modeloPrueba(clave), `${clave ? "clave-" : ""}${slug($("pr-tit").value || "prueba")}`, fmt); prUsada(); };
  $("pr-word").addEventListener("click", () => prueba(false, "docx"));
  $("pr-pdf").addEventListener("click", () => prueba(false, "pdf"));
  $("pr-clave").addEventListener("click", () => prueba(true, "docx"));
  /* Salidas */
  const salFoco = () => { const h = document.querySelector("#sal-cab .sal-t"); if (h) h.focus(); };
  const nuevaSalida = () => { const c = cursoSel(), l = leerLista(SAL_KEY, []), s = {id:nuevoIdC("s"), curso:c && cursosVigentes().includes(c) ? c.id : "", contacto:(l.find(x => x.contacto) || {}).contacto || "", docentes:val("docente")}; l.unshift(s); guardarLista(SAL_KEY, l); salSel = s.id; SALUI.ab = {adonde:true}; renderSalidas(); $("sal-destino").focus(); };
  $("btn-salidas").addEventListener("click", () => { abrirDialogo("salidas"); salSel = ""; SALUI.ab = {}; renderSalidas(); });
  $("sal-crear").addEventListener("click", nuevaSalida); $("sal-nueva").addEventListener("click", nuevaSalida);
  $("sal-otras").addEventListener("click", e => { const b = e.target.closest("[data-salver]"); if (!b) return; salSel = b.dataset.salver; SALUI.ab = {}; renderSalidas(); $("salidas").querySelector(".lib-in").scrollTop = 0; $("salidas").scrollTop = 0; salFoco(); });
  $("salidas").addEventListener("toggle", e => { const g = e.target.dataset && e.target.dataset.salg; if (g && e.target.isConnected){ SALUI.ab[g] = e.target.open; if (e.target.open) growAll(e.target); } }, true);
  $("sal-borrar").addEventListener("click", () => {
    const l = leerLista(SAL_KEY, []), i = l.findIndex(x => x.id === salSel); if (i < 0) return;
    const s = l[i], c = salCurso(s), A = c && c.autSal && c.autSal[s.id];
    if (A){ delete c.autSal[s.id]; cguardar(); }
    guardarLista(SAL_KEY, l.filter(x => x.id !== s.id)); salSel = ""; renderSalidas(); if ($("sal-cuerpo").hidden) $("sal-crear").focus(); else salFoco();
    toast("Salida borrada.", {label:"Deshacer", fn:() => { const m = leerLista(SAL_KEY, []); m.splice(Math.min(i, m.length), 0, s); guardarLista(SAL_KEY, m); if (A){ (c.autSal = c.autSal || {})[s.id] = A; cguardar(); } salSel = s.id; renderSalidas(); }});
  });
  const salCambio = e => {
    const k = e.target.dataset.salk; if (!k) return;
    const l = leerLista(SAL_KEY, []), s = l.find(x => x.id === salSel); if (!s) return;
    if (s[k] !== e.target.value){ s[k] = e.target.value; guardarLista(SAL_KEY, l); if (k === "curso") $("sal-lista").innerHTML = htmlSalLista(s); salPintar(s); }
    if (e.target.tagName === "TEXTAREA") grow(e.target);
  };
  $("sal-form").addEventListener("input", salCambio); $("sal-form").addEventListener("change", salCambio);
  $("sal-lista").addEventListener("change", e => {
    const id = e.target.dataset.salau, s = salidaActual(), c = s && salCurso(s); if (!id || !c) return;
    const A = ((c.autSal = c.autSal || {})[s.id] = c.autSal[s.id] || {}); if (e.target.checked) A[id] = 1; else delete A[id];
    cguardar(); $("sal-cta").textContent = salCuenta(s);
  });
  $("sal-aut").addEventListener("click", () => { const s = salidaActual(); if (s) bajarDoc(modeloAutorizaciones(s), `autorizaciones-${slug(s.destino || "salida")}`, "docx"); });
  $("sal-plan").addEventListener("click", () => { const s = salidaActual(); if (s) bajarDoc(modeloPlanillaSalida(s), `planilla-salida-${slug(s.destino || "salida")}`, "docx"); });
  $("sal-ag").addEventListener("click", () => {
    if ($("sal-ag").getAttribute("aria-disabled") === "true") return;
    const s = salidaActual(), c = s && salCurso(s); if (!c || !salFecha(s)){ toast("Elegí el curso y la fecha en «Adónde y cuándo»."); return; }
    const g = salEnAgenda(s), n = {f:s.fecha, t:salTituloAg(s), sal:s.id};
    if (g) Object.assign(g, n); else (c.agenda = c.agenda || []).push({id:nuevoIdC("g"), tipo:"salida", ...n});
    cguardar(); renderTuDia(); salPintar(s); toast(`Quedó en la agenda de ${c.curso || "tu curso"}, el ${diaCorto(salFecha(s))}.`);
  });
  /* Actos */
  $("btn-actos").addEventListener("click", () => { abrirDialogo("actos"); acAnios(); AC.mes = ""; AC.ab = {}; renderActos(); });
  $("ac-anio").addEventListener("change", () => { AC.ab = {}; renderActos(); });
  $("ac-datos").addEventListener("input", () => { $("ac-datos-r").textContent = [$("ac-cur").value.trim(), $("ac-resp").value.trim()].filter(Boolean).join(", ") || "Curso a cargo y docentes responsables."; });
  $("actos").addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.acab; if (k && e.target.isConnected) AC.ab[k] = e.target.open; }, true);
  $("actos").addEventListener("click", e => {
    const g = e.target.closest("[data-efe]"), a = e.target.closest("[data-efeag]"), m = e.target.closest("[data-acmes]");
    if (g){ bajarDoc(modeloGuion(+g.dataset.efe), `guion-${slug(EFEMERIDES[+g.dataset.efe][1])}`, "docx", "Guion descargado."); return; }
    if (m){ const v = m.dataset.acmes; AC.mes = AC.mes === v ? "" : v; renderActos(); const b = document.querySelector(`#actos-list button[data-acmes="${v || AC.antes || ""}"]`) || document.querySelector("#actos-list button[data-acmes]"); AC.antes = v; if (b) b.focus({preventScroll:true}); return; }
    if (a){ const x = acFecha(+a.dataset.efeag, acAnio()), c = acCurso(x.y); if (!c){ toast("Primero creá un curso en «Mi curso»."); return; }
      const donde = a.closest("#ac-prox") ? "#ac-prox" : "#actos-list";
      if (!acEnAgenda(c, x)){ (c.agenda = c.agenda || []).push({id:nuevoIdC("g"), f:x.dia, tipo:"acto", t:x.nom}); cguardar(); renderTuDia(); }
      renderActos(); const b = document.querySelector(`${donde} [data-efeok="${x.i}"]`); if (b) b.focus({preventScroll:true});
      toast(`Quedó en la agenda de ${c.curso || "tu curso"}, el ${diaCorto(fechaDe(x.dia))}.`); }
  });
  /* Actas de reunión */
  const actaFoco = () => { const h = document.querySelector("#acta-hoja .sal-t"); if (h) h.focus(); };
  const guardaActa = fn => { const l = leerLista(ACTAS_KEY, []), a = l.find(x => x.id === actaSel); if (!a) return null; fn(a); guardarLista(ACTAS_KEY, l); return a; };
  const nuevaActa = () => { const l = leerLista(ACTAS_KEY, []), es = [...new Set(cursosVigentes().map(c => c.escuela).filter(Boolean))], a = {id:nuevoIdC("r"), tipo:TIPOS_ACTA[0], fecha:hoyIso(), escuela:val("institucion") || (es.length === 1 ? es[0] : ""), part:val("docente") ? `${val("docente")} (docente)` : ""}; l.unshift(a); guardarLista(ACTAS_KEY, l); actaSel = a.id; ACTAUI.ab = {cuando:true}; renderActas(); $("acta-tipo").focus(); };
  $("btn-actas").addEventListener("click", async () => { if (!(await exigirPIN())) return; abrirDialogo("actas"); actaSel = ""; ACTAUI.ab = {}; ACTAUI.todas = false; renderActas(); });
  $("acta-crear").addEventListener("click", nuevaActa); $("acta-nueva").addEventListener("click", nuevaActa);
  $("acta-otras").addEventListener("click", e => {
    if (e.target.id === "acta-todas"){ ACTAUI.todas = true; renderActas(); const b = $("acta-otras").querySelectorAll("[data-actaver]")[6]; if (b) b.focus(); return; }
    const b = e.target.closest("[data-actaver]"); if (!b) return;
    actaSel = b.dataset.actaver; ACTAUI.ab = {}; renderActas(); $("actas").querySelector(".lib-in").scrollTop = 0; $("actas").scrollTop = 0; actaFoco();
  });
  $("actas").addEventListener("toggle", e => { const g = e.target.dataset && e.target.dataset.actag; if (g && e.target.isConnected){ ACTAUI.ab[g] = e.target.open; if (e.target.open) growAll(e.target); } }, true);
  $("acta-borrar").addEventListener("click", () => {
    const l = leerLista(ACTAS_KEY, []), i = l.findIndex(x => x.id === actaSel); if (i < 0) return;
    const a = l[i]; guardarLista(ACTAS_KEY, l.filter(x => x.id !== a.id)); actaSel = ""; renderActas(); if ($("acta-cuerpo").hidden) $("acta-crear").focus(); else actaFoco();
    toast("Acta borrada.", {label:"Deshacer", fn:() => { const m = leerLista(ACTAS_KEY, []); m.splice(Math.min(i, m.length), 0, a); guardarLista(ACTAS_KEY, m); actaSel = a.id; renderActas(); }});
  });
  const actaCambio = e => {
    const k = e.target.dataset.actak, ac = e.target.dataset.actaac; if (!k && ac == null) return;
    const act = actaActual(); if (!act) return;
    const n = k ? e.target.value : leerAcuerdos().map(actaRenglon).filter(Boolean).join("\n"), c = k || "acuerdos";
    if ((k === "escuela" ? actaEscuela(act) || "" : act[c] || "") !== n) actaPintar(guardaActa(a => { a[c] = n; }));
    if (e.target.tagName === "TEXTAREA") grow(e.target);
  };
  $("acta-form").addEventListener("input", actaCambio); $("acta-form").addEventListener("change", actaCambio);
  $("acta-form").addEventListener("click", e => {
    const q = e.target.closest("[data-actaquitar]");
    if (e.target.id === "acta-mas"){ const F = leerAcuerdos(); pintarAcuerdos([...F, ["", "", ""]]); $(`acta-q-${F.length}`).focus(); return; }
    if (!q) return;
    const F = leerAcuerdos(), i = +q.dataset.actaquitar, id = actaSel, [x] = F.splice(i, 1);
    const guardar = L => { actaPintar(guardaActa(a => { a.acuerdos = L.map(actaRenglon).filter(Boolean).join("\n"); })); pintarAcuerdos(L); };
    guardar(F); $(`acta-q-${Math.max(0, i - 1)}`).focus();
    if (x.some(y => y.trim())) toast("Acuerdo quitado.", {label:"Deshacer", fn:() => { if (actaSel !== id) return; const L = leerAcuerdos().filter(y => y.some(z => z.trim())); L.splice(i, 0, x); guardar(L); }});
  });
  $("acta-word").addEventListener("click", () => { const a = actaActual(); if (a) bajarDoc(modeloActaReunion(a), `acta-${slug(a.tipo || "reunion")}-${a.fecha || ""}`, "docx"); });
  $("acta-pdf").addEventListener("click", () => { const a = actaActual(); if (a) bajarDoc(modeloActaReunion(a), `acta-${slug(a.tipo || "reunion")}-${a.fecha || ""}`, "pdf"); });
  /* PPI: registro de apoyos */
  ["input", "change"].forEach(t => $("ppi-reg").addEventListener(t, e => { if (e.target.id === "pr-o"){ PRUI.o = e.target.value; grow(e.target); } else if (e.target.id === "pr-f") PRUI.f = e.target.value; }));
  $("ppi-reg").addEventListener("click", e => {
    const ch = e.target.closest("[data-preg]"), rs = e.target.closest("[data-prres]");
    if (ch){ const o = PRUI.ops[+ch.dataset.preg], on = !PRUI.ap.includes(o); PRUI.ap = on ? [...PRUI.ap, o] : PRUI.ap.filter(x => x !== o); ch.setAttribute("aria-pressed", String(on)); return; }
    if (rs){ PRUI.r = PRUI.r === rs.dataset.prres ? "" : rs.dataset.prres; $("ppi-reg").querySelectorAll("[data-prres]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.prres === PRUI.r))); return; }
    const l = ppiLeer(), p = l.find(x => x.id === state.ppiSel) || l[0]; if (!p) return;
    const foco = s => { const x = $("ppi-reg").querySelector(s) || $("ppi-reg").querySelector("summary"); if (x) x.focus(); };
    if (e.target.id === "pr-add"){
      if (!PRUI.ap.length && !PRUI.o.trim()){ toast("Marcá los apoyos que usaste o contá qué pasó."); return; }
      if (!/^20\d\d-\d\d-\d\d$/.test(PRUI.f) || PRUI.f > hoyIso()){ toast("Revisá la fecha: tiene que ser hoy o antes."); $("pr-f").focus(); return; }
      const n = {f:PRUI.f, ap:PRUI.ap, r:PRUI.r, o:PRUI.o.trim()}, x = PRUI.ed && (p.reg || []).find(y => y.id === PRUI.ed);
      if (x) Object.assign(x, n); else (p.reg = p.reg || []).push({id:nuevoIdC("p"), ...n});
      ppiGuardar(l); prLimpiar(p); renderPPIReg(); foco(".pr-alta>summary"); toast(x ? "Registro corregido." : `Registrado: ${diaCorto(fechaDe(n.f))}.`); return;
    }
    if (e.target.id === "pr-no"){ prLimpiar(p); renderPPIReg(); foco(".pr-alta>summary"); return; }
    const v = e.target.closest("[data-pregver]");
    if (v){ const x = (p.reg || []).find(y => y.id === v.dataset.pregver); if (!x) return; Object.assign(PRUI, {id:p.id, f:x.f, ap:ppiApoyos(p, x), r:x.r || "", o:x.o || "", ed:x.id}); PRUI.ab.reg = true; renderPPIReg(); foco(".pr-alta>summary"); $("ppi-reg").scrollIntoView({block:"start"}); return; }
    if (e.target.id === "pr-doc"){ bajarDoc(modeloPPIReg(p), `registro-apoyos-${slug(p.v.est || "estudiante")}`, "docx"); return; }
    const d = e.target.closest("[data-pregdel]");
    if (d){
      const i = (p.reg || []).findIndex(x => x.id === d.dataset.pregdel); if (i < 0) return;
      const [x] = p.reg.splice(i, 1), id = p.id; if (PRUI.ed === x.id) prLimpiar(p);
      ppiGuardar(l); renderPPIReg(); foco(".pr-todos>summary");
      toast("Registro borrado.", {label:"Deshacer", fn:() => { const m = ppiLeer(), q = m.find(y => y.id === id); if (!q) return; (q.reg = q.reg || []).splice(i, 0, x); ppiGuardar(m); renderPPIReg(); }});
    }
  });
  /* Legajo */
  $("btn-legajo").addEventListener("click", async () => { if (!(await exigirPIN())) return; abrirDialogo("legajo"); renderLegajo(); });
  document.querySelectorAll('[data-tabs="leg"] [data-tab]').forEach(b => b.addEventListener("click", () => { legTab = b.dataset.tab; renderLegajo(); }));
  $("leg-panel").addEventListener("click", e => {
    const L = leerLista(LEG_KEY, {});
    if (e.target.id === "lg-add"){
      const o = {id:nuevoIdC("l")}; LEG[legTab].campos.forEach(([k]) => { o[k] = ($("lg-" + k) || {}).value || ""; });
      if (!o[LEG[legTab].campos[0][0]]){ toast(`Completá «${LEG[legTab].campos[0][1]}».`); return; }
      const mal = legFechasMal(o); if (mal){ toast(mal); return; }
      L[legTab] = [...(L[legTab] || []), o]; if (!guardarLista(LEG_KEY, L)) return; LEG_ABRE = legTab; renderLegajo(); renderTuDia(); toast(`Agregado en «${LEG[legTab].t}».`); const f = $("lg-" + LEG[legTab].campos[0][0]); if (f) f.focus(); return;
    }
    const d = e.target.closest("[data-legdel]");
    if (d){ const x = (L[legTab] || []).find(y => y.id === d.dataset.legdel); L[legTab] = (L[legTab] || []).filter(y => y !== x); if (x) legSoltar(L, x); guardarLista(LEG_KEY, L); renderLegajo(); renderTuDia(); }
  });
  $("leg-word").addEventListener("click", () => bajarDoc(modeloLegajo(), "legajo-docente", "docx"));
  $("leg-xlsx").addEventListener("click", () => { const L = leerLista(LEG_KEY, {}); bajarXlsx("legajo-docente.xlsx", Object.entries(LEG).map(([k, s]) => ({nombre:s.t, horizontal:true, filas:[s.campos.map(c => ({v:c[1].replace(/\s*\(se calculan solos\)/, ""), s:1})), ...(L[k] || []).map(x => s.campos.map(([kk, , t]) => t === "num" && x[kk] !== "" && x[kk] != null && isFinite(+x[kk]) ? +x[kk] : t === "date" ? (x[kk] ? fechaCortaIso(x[kk]) : "") : x[kk] || ""))], anchos:s.campos.map((c, i) => i ? 18 : 40), congelar:{y:1}}))); });
  $("micurso").addEventListener("close", () => { if (!$("corr").hidden){ try { guardarCorrector(); } catch (e) { logSilencioso(e); } $("corr").hidden = true; CUR.corr = null; } document.body.style.overflow = ""; renderTuDia(); });
  /* Todos los diálogos: cerrar tocando afuera y devolver el aviso a la página */
  document.querySelectorAll("dialog.lib").forEach(dlg => {
    if (["banco", "lib", "ppi", "ayuda"].includes(dlg.id)) return;
    dlg.addEventListener("close", () => { $("app").appendChild($("toast")); });
    dlg.addEventListener("click", e => { if (e.target === dlg && dlg.id !== "pin") cerrarDialogo(dlg.id); });
  });
}

/* ============================================================
   Cargos disponibles: vacantes del SIME leídas de capturas o texto
   ============================================================ */
const JSPDF_URL = "lib/jspdf-4.2.1.umd.min.js"; /* desde la versión 304 va siempre con la aplicación: no se baja de otro sitio */
const SIME_URL = "https://sime.educaciontuc.gov.ar";
const PADRONES_URL = "https://padrones.educaciontuc.gov.ar";
const JUNTA_KEY = "planificador-junta-v1";
const TESS_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
const TESS_WORKER = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js";
const TESS_CORE = "https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1";
const TESS_LANG = "https://cdn.jsdelivr.net/npm/@tesseract.js-data/spa@1.0.0/4.0.0_best_int";
const DEPTOS = ["Capital", "Burruyacú", "Chicligasta", "Cruz Alta", "Famaillá", "Graneros", "Juan Bautista Alberdi", "La Cocha", "Leales", "Lules", "Monteros", "Río Chico", "Simoca", "Tafí del Valle", "Tafí Viejo", "Trancas", "Yerba Buena"];
/* Localidades principales de cada departamento, para completar la zona de la escuela */
const LOCALIDADES = {
  "Capital": ["San Miguel de Tucumán", "S. M. de Tucumán", "Capital"],
  "Burruyacú": ["Burruyacú", "El Chañar", "Gobernador Garmendia", "Garmendia", "Siete de Abril", "El Timbó", "Villa Benjamín Aráoz", "Benjamín Aráoz", "Macomitas", "La Ramada"],
  "Chicligasta": ["Concepción", "Alpachiri", "Arcadia", "Medinas", "Alto Verde"],
  "Cruz Alta": ["Banda del Río Salí", "Alderetes", "Las Cejas", "Ranchillos", "San Andrés", "Delfín Gallo", "Colombres", "El Bracho", "Los Ralos", "La Florida", "Cevil Pozo", "Lastenia", "Pacará"],
  "Famaillá": ["Famaillá", "Padilla"],
  "Graneros": ["Graneros", "Lamadrid", "Taco Ralo"],
  "Juan Bautista Alberdi": ["Juan Bautista Alberdi", "J. B. Alberdi", "Villa Belgrano", "Escaba"],
  "La Cocha": ["La Cocha", "Rumi Punco"],
  "Leales": ["Bella Vista", "Santa Rosa de Leales", "Leales", "Los Puestos", "Mancopa"],
  "Lules": ["Lules", "San Isidro de Lules", "El Manantial", "San Pablo", "La Reducción", "Villa Nougués"],
  "Monteros": ["Monteros", "Acheral", "León Rougés", "Santa Lucía", "Soldado Maldonado", "Sargento Moya", "Villa Quinteros", "Capitán Cáceres", "Río Seco", "Los Sosa"],
  "Río Chico": ["Aguilares", "Santa Ana", "Villa Clodomiro Hileret"],
  "Simoca": ["Simoca", "Atahona", "Monteagudo", "Villa Chicligasta"],
  "Tafí del Valle": ["Tafí del Valle", "Amaicha del Valle", "Colalao del Valle", "El Mollar"],
  "Tafí Viejo": ["Tafí Viejo", "Raco", "El Cadillal", "Los Nogales", "El Siambón", "Lomas de Tafí"],
  "Trancas": ["Trancas", "San Pedro de Colalao", "Choromoro", "Tapia", "Vipos"],
  "Yerba Buena": ["Yerba Buena", "San Javier", "Cebil Redondo"]
};
const LOC_IDX = (() => { const out = []; Object.entries(LOCALIDADES).forEach(([d, ls]) => ls.forEach(l => out.push([norm(l).replace(/[.]/g, ""), d, l]))); DEPTOS.forEach(d => out.push([norm(d), d, d])); return out.sort((a, b) => b[0].length - a[0].length); })();
function deptoDe(texto){
  const t = " " + norm(texto || "").replace(/[.]/g, "").replace(/[^a-z0-9ñ ]+/g, " ") + " ";
  for (const [n, d, l] of LOC_IDX) if (t.includes(" " + n + " ")) return {dep:d, loc:l};
  return null;
}
function juntaLeer(){ const j = leerLista(JUNTA_KEY, {}); return {vac:[], quitadas:[], zonas:[], favEsc:[], recDias:[], escZona:{}, ult:0, soloMias:true, ...j}; }
function juntaGuardar(j){ return guardarLista(JUNTA_KEY, j); }
function misMateriasJunta(){ return (leerLista(LEG_KEY, {}).junta || []).filter(x => x.materia); }
const quitarNivel = s => norm(s).replace(/\b(i{1,3}|iv|v|vi{0,3}|[1-6](?:er|do|ro|to|mo)?|ciclo basico|ciclo orientado)\b/g, " ").replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ").trim();
/* «Educación Física» no es «Física»: se le cambia el nombre antes de comparar */
const matJunta = s => " " + quitarNivel(s).replace(/\b(educacion|educ|ed) fisica\b/g, "edufisica");
function esMiMateria(v, mias){
  if (!mias.length) return true;
  const m = matJunta(v.materia + " " + (v.detalle || "")), vm = matJunta(v.materia || "");
  return mias.some(x => [x.materia, ...String(x.otros || "").split(/[,;]/)].map(matJunta).filter(n => n.length > 3).some(n => m.includes(n) || (vm.length > 3 && n.includes(vm))));
}
function zonaDe(v, j){ return v.dep || (j.escZona || {})[norm(v.escuela)] || ""; }
function claveVac(v){ return [quitarNivel(v.materia), norm(v.escuela).replace(/[^a-z0-9]/g, ""), String(v.horas || ""), norm(v.turno || "")].join("|"); }

/* Nivel de la materia: «Matemática II» y «Matemática 2.º» dan 2; sin nivel, vacío */
function nivelMat(s){
  const R = {i:1, ii:2, iii:3, iv:4, v:5, vi:6, vii:7, viii:8}, t = norm(s || "");
  const n = (t.match(/\b(viii|vii|vi|iv|v|iii|ii|i|[1-6](?=(?:er|do|ro|to|mo)?\b))/g) || []).map(x => R[x] || +x);
  if (/ciclo basico/.test(t)) n.push("cb"); if (/ciclo orientado/.test(t)) n.push("co");
  return n.join("-");
}
/* La clave de un cargo no tenía el nivel: Matemática I y II de la misma escuela, con las mismas horas y el mismo turno, quedaban como uno solo.
   La clave de siempre se conserva (ahí están las postulaciones guardadas) y solo se agrega el nivel cuando hay otro cargo distinto con esa clave. */
function asignarClaves(nuevos, prev, j){
  const usados = new Map(), previas = new Map(prev.map(v => [v.k || claveVac(v), nivelMat(v.materia)]));
  const nivelDe = k => usados.has(k) ? usados.get(k) : previas.has(k) ? previas.get(k) : (j.seg || {})[k] && j.seg[k].snap ? nivelMat(j.seg[k].snap.materia) : null;
  const antes = v => { const [m, e, h] = claveVac(v).split("|"), t = norm(v.turno || ""), out = []; [t, ...(t === "noche" ? ["nocturno"] : []), `turno ${t}`].forEach(x => [h, `0${h}`].forEach(y => out.push([m, e, y, x].join("|")))); return out; };
  nuevos.forEach(v => {
    const n = nivelMat(v.materia), base = claveVac(v), larga = `${base}|n${n}`, igual = k => { const d = nivelDe(k); return d != null && (d === n || !d || !n); };
    v.k = nivelDe(larga) != null ? larga : antes(v).find(igual) || (nivelDe(base) == null ? base : larga);
    usados.set(v.k, n || nivelDe(v.k) || "");
  });
}

/* ---------- Lectura del texto (pegado o leído de una captura) ---------- */
const RX = {
  horas:/(\d{1,2})\s*(?:hs\b\.?|horas?\b|h\.?\s?c\.?\b|hc\b|hs\.?\s*c[aá]t)/i,
  turno:/\b(ma[ñn]ana|tarde|noche|nocturno|vespertino|intermedio)\b/i,
  revista:/\b(interin[oa]s?|suplen(?:te|cia)s?|titular)\b/i,
  fecha:/\b(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})\b/,
  escuela:/\b(esc(?:uela)?\b\.?|e\.?\s?e\.?\s?t\b\.?|eet\b|colegio\b|col\b\.|instituto\b|inst\b\.|liceo\b|centro educativo\b|ce\b\s?n|normal\b|cens\b|eem\b|e\.?\s?m\b\.?|ipet\b|escuela t[eé]cnica|agrot[eé]cnica)/i,
  cargo:/\b(preceptor[a]?|bibliotecari[oa]|secretari[oa]|vicedirector[a]?|director[a]?|regente|jefe de (?:taller|laboratorio|departamento)|ayudante|asesor pedag[oó]gico|coordinador[a]?|maestr[oa] de (?:taller|ense[ñn]anza pr[aá]ctica)|mep)\b/i
};
const CAMPOS_TABLA = [
  ["materia", /materia|espacio|asignatura|disciplina|curricular|unidad curricular/],
  ["escuela", /escuela|establec|instituci|colegio|unidad educ|^cue$/],
  ["localidad", /localidad|ciudad|lugar|domicilio/],
  ["dep", /departamento|depto|region|zona/],
  ["horas", /horas|^hs\b|carga|^h\.? ?c\b/],
  ["cargo", /cargo|tipo/],
  ["turno", /turno/],
  ["revista", /revista|caracter|situaci/],
  ["cierre", /cierre|vence|hasta|limite|fin/]
];
function isoDeFecha(m){ if (!m) return ""; let [, d, mo, y] = m; y = +y < 100 ? 2000 + +y : +y; d = +d; mo = +mo; if (mo < 1 || mo > 12 || d < 1 || d > new Date(y, mo, 0).getDate()) return ""; return `${y}-${pad2(mo)}-${pad2(d)}`; }
function limpiar(s){ return String(s || "").replace(/\bN\s?[*°º]\s?(?=\d)/g, "N.º ").replace(/\s+/g, " ").replace(/^[\s\-–—:;,.|·•*]+|[\s\-–—:;,|·•*]+$/g, "").trim(); }
/* Horas cátedra: «13:00 hs» y «de 8 a 10 hs» son horarios, no cantidad de horas */
function horasDeTexto(t){
  const rx = new RegExp(RX.horas.source, "gi"); let m;
  while ((m = rx.exec(t))){
    const antes = t.slice(0, m.index), n = +m[1];
    if (!n || /\d[:.]$/.test(antes) || /\b(las|desde)\s*$/i.test(antes)) continue;
    const r = /(?:^|\D)(\d{1,2})([:.]\d{2})?\s*(?:hs?\.?\s*)?(?:a|-|–|y)\s*$/.exec(antes);
    if (r && +r[1] >= 7 && n > +r[1]) continue;
    return String(n);
  }
  return "";
}
/* Cierre: la fecha que sigue a «cierra», «vence» o «límite»; si no hay, la primera que todavía no pasó */
function cierreDeTexto(t){
  const rx = new RegExp(RX.fecha.source, "g"), fs = []; let m, desde = 0;
  while ((m = rx.exec(t))){ const iso = isoDeFecha(m); if (iso) fs.push({iso, c:/cierr|venc|vto|l[ií]mite/i.test(t.slice(desde, m.index))}); desde = m.index + m[0].length; }
  const x = fs.find(f => f.c) || fs.find(f => f.iso >= hoyIso()) || fs[0];
  return x ? x.iso : "";
}
/* Turno con un solo nombre, para que ande el filtro */
function turnoDe(s){
  const t = norm(s || "").trim();
  return /noche|nocturn|^t\.? ?n\.?$/.test(t) ? "Noche" : /manana|matutin|^t\.? ?m\.?$/.test(t) ? "Mañana" : /vespertin|^t\.? ?v\.?$/.test(t) ? "Vespertino" : /tarde|^t\.? ?t\.?$/.test(t) ? "Tarde" : /intermedi/.test(t) ? "Intermedio" : s;
}
function completarVac(o){
  const todo = [o.materia, o.escuela, o.localidad, o.detalle].join(" ");
  if (!o.horas) o.horas = horasDeTexto(todo);
  if (!o.turno){ const m = todo.match(RX.turno); if (m) o.turno = m[1]; }
  o.turno = turnoDe(o.turno);
  if (!o.revista){ const m = todo.match(RX.revista); if (m) o.revista = /interin/i.test(m[1]) ? "Interino" : /suplen/i.test(m[1]) ? "Suplente" : "Titular"; }
  if (!o.cierre){ o.cierre = cierreDeTexto(todo); } else if (!/^\d{4}-\d{2}-\d{2}$/.test(o.cierre)){ o.cierre = isoDeFecha(String(o.cierre).match(RX.fecha)); }
  if (!o.cargo){ const m = todo.match(RX.cargo); if (m) o.cargo = cap(m[1]); }
  if (!o.dep){ const z = deptoDe([o.localidad, o.escuela, o.detalle].join(" ")); if (z){ o.dep = z.dep; if (!o.localidad) o.localidad = z.loc; } }
  else { const d = DEPTOS.find(x => norm(x) === norm(o.dep)); o.dep = d || ""; }
  o.horas = String(+(String(o.horas || "").match(/\d+/) || [0])[0] || "");
  ["materia", "escuela", "localidad", "turno", "revista", "cargo", "detalle"].forEach(k => { o[k] = limpiar(o[k]); });
  return o;
}
function parsearVacantes(texto){
  const lineas = String(texto || "").split(/\r?\n/).map(l => l.replace(/ /g, " ").trimEnd()).filter(l => l.trim());
  if (!lineas.length) return [];
  /* 1) Tabla copiada (columnas separadas por tabulación) */
  const conTab = lineas.filter(l => l.includes("\t")).length;
  if (conTab >= Math.max(2, lineas.length * 0.4)){
    const celdas = lineas.map(l => l.split("\t").map(x => x.trim()));
    let hi = celdas.findIndex(r => r.filter(c => CAMPOS_TABLA.some(([, rx]) => rx.test(norm(c)))).length >= 2);
    if (hi > -1){
      const mapa = celdas[hi].map(c => (CAMPOS_TABLA.find(([, rx]) => rx.test(norm(c))) || [null])[0]);
      return celdas.slice(hi + 1).filter(r => r.filter(Boolean).length >= 2).map(r => {
        const o = {detalle:""};
        r.forEach((v, i) => { const k = mapa[i]; if (k && !o[k]) o[k] = v; else if (v) o.detalle += (o.detalle ? " · " : "") + v; });
        return completarVac(o);
      }).filter(o => o.materia || o.escuela);
    }
  }
  /* 2) Fichas con rótulos («Materia: …», «Escuela: …») */
  const rot = /^\s*([A-Za-zÁÉÍÓÚáéíóúñÑ .°º]{3,30})\s*:\s*(.+)$/;
  const conRot = lineas.filter(l => { const m = l.match(rot); return m && CAMPOS_TABLA.some(([, rx]) => rx.test(norm(m[1]))); });
  if (conRot.length >= 2){
    const out = []; let o = null;
    lineas.forEach(l => {
      const m = l.match(rot), k = m ? (CAMPOS_TABLA.find(([, rx]) => rx.test(norm(m[1]))) || [null])[0] : null;
      if (k){ if (!o || o[k]) { if (o) out.push(o); o = {detalle:""}; } o[k] = m[2]; }
      else if (o) o.detalle += (o.detalle ? " · " : "") + l.trim();
    });
    if (o) out.push(o);
    return out.map(completarVac).filter(o => o.materia || o.escuela);
  }
  /* 3) Una vacante por línea */
  const colHoras = lineas.some(l => /\bhoras\b|\bhs\b|\bh\.?\s?c\b/i.test(l) && !RX.horas.test(l));
  const mias = misMateriasJunta(), nombres = [...mias.flatMap(x => [x.materia, ...String(x.otros || "").split(/[,;]/)]), ...MATERIAS.map(([, l]) => l)].map(x => limpiar(x)).filter(x => x.length > 2).sort((a, b) => b.length - a.length);
  return lineas.map(l => {
    const partes = l.split(/\s*[|;\t]\s*|\s{3,}/).map(x => x.trim()).filter(Boolean);
    const o = {detalle:""};
    if (partes.length >= 2){
      partes.forEach(p => {
        const me = p.match(RX.escuela), z = deptoDe(p);
        if (!o.escuela && me){ if (me.index > 2 && !o.materia) o.materia = p.slice(0, me.index); o.escuela = p.slice(me.index); }
        else if (!o.localidad && z && p.length < 40){ o.localidad = z.loc; o.detalle += (o.detalle ? " · " : "") + p; }
        else if (!o.materia && !RX.horas.test(p) && !RX.fecha.test(p) && !RX.turno.test(p) && !RX.revista.test(p) && /[a-záéíóúñ]{3}/i.test(p)) o.materia = p;
        else o.detalle += (o.detalle ? " · " : "") + p;
      });
    } else {
      const nl = norm(l), n = nombres.find(x => nl.includes(norm(x)));
      if (n){ const i = nl.indexOf(norm(n)); o.materia = l.substr(i, n.length); }
      const me = l.match(RX.escuela);
      if (me){ o.escuela = l.slice(me.index).split(/\s[-–—]\s|,\s(?=[A-ZÁÉÍÓÚ][a-z])/)[0]; o.escuela = o.escuela.replace(RX.horas, "").replace(RX.turno, "").replace(RX.revista, "").replace(RX.fecha, ""); }
      if (!o.materia && me && me.index > 2) o.materia = l.slice(0, me.index).replace(RX.horas, "").replace(RX.cargo, m => { o.cargo = cap(m); return ""; });
      o.detalle = l;
    }
    completarVac(o);
    if (!o.horas && colHoras){ const resto = l.replace(o.escuela || "\u0000", " ").replace(/\b\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}\b/g, " ").replace(/n\.?\s?[º°*]\s?\d+/gi, " "); const m = resto.match(/(?:^|[\s|—–-])(\d{1,2})(?=[\s|—–-]|$)/); if (m && +m[1] > 0 && +m[1] <= 40) o.horas = m[1]; }
    if (o.materia && n0(o.materia)) o.materia = "";
    return o;
  }).filter(o => (o.materia || o.cargo) && (o.escuela || o.horas || o.turno || o.cierre));
}
const n0 = s => /^(materia|espacio curricular|escuela|establecimiento|horas|turno|vacantes?|listado|cargos? disponibles?)$/i.test(norm(s));

/* ---------- Lectura de capturas: Claude o reconocimiento en el dispositivo ---------- */
async function puedeVerImagenes(){
  if (!caps.sample || !caps.sample.limits) return null;
  try { const l = await caps.sample.limits(); return l && l.images ? l.images : null; } catch (e) { return null; }
}
const PROMPT_VAC = `Estas imágenes son capturas de la pantalla de vacantes docentes del SIME (Ministerio de Educación de Tucumán, Argentina). Extraé cada cargo u horas cátedra disponibles que se vean.
Respondé solo con un array JSON. Cada elemento: {"materia":"","escuela":"","localidad":"","departamento":"","horas":"","cargo":"","turno":"","revista":"","cierre":"","detalle":""}
- materia: espacio curricular o asignatura, tal como figura.
- escuela: nombre y número del establecimiento.
- departamento: uno de ${DEPTOS.join(", ")}, solo si figura o se deduce con seguridad de la localidad; si no, "".
- horas: solo el número de horas cátedra, si figura.
- cargo: si es un cargo (por ejemplo, preceptor o bibliotecario) en lugar de horas.
- revista: Interino, Suplente o Titular, si figura.
- cierre: fecha límite para postularse en formato AAAA-MM-DD, si figura.
- detalle: cualquier otro dato útil de esa vacante (curso, división, días, código).
No inventes datos: lo que no se vea, dejalo vacío. Si una vacante aparece cortada entre dos capturas, unila. Si no hay vacantes, respondé [].`;
async function leerConClaude(files){
  const lim = await puedeVerImagenes();
  if (!lim) return null;
  const imgs = [...files].slice(0, lim.maxCount || 5);
  const r = await caps.sample.json(PROMPT_VAC, {images:imgs, modelTier:"default", cache:false});
  if (!Array.isArray(r)) throw new Error("formato");
  return r.map(x => completarVac({materia:x.materia, escuela:x.escuela, localidad:x.localidad, dep:x.departamento, horas:x.horas, cargo:x.cargo, turno:x.turno, revista:x.revista, cierre:x.cierre, detalle:x.detalle})).filter(o => o.materia || o.escuela || o.cargo);
}
function cargarScript(url){
  return new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = url; sc.async = true; sc.onload = res; sc.onerror = () => rej(new Error("script")); document.head.appendChild(sc); });
}
async function leerConTesseract(files, avance){
  const RT = await rutasTesseract();
  if (!window.Tesseract) await cargarScript(RT.script);
  const w = await window.Tesseract.createWorker("spa", 1, {langPath:RT.langPath, workerPath:RT.workerPath, corePath:RT.corePath, logger:m => { if (m.status === "recognizing text" && avance) avance(m.progress); }});
  try {
    try { await w.setParameters({tessedit_pageseg_mode:"3", preserve_interword_spaces:"1"}); } catch (e) { logSilencioso(e); }
    let texto = "";
    for (const f of files){ const r = await w.recognize(f); texto += "\n" + ((r.data && r.data.text) || ""); }
    return texto;
  } finally { try { await w.terminate(); } catch (e) { logSilencioso(e); } }
}

/* ---------- Pantalla ---------- */
const CG = {revision:null, modo:"", q:"", dep:"", turno:"", orden:"cierre", motor:"", leyendo:false};
async function abrirCargos(){
  abrirDialogo("cargos");
  CG.revision = null;
  try { reasignarEscuelas(); } catch (e) { logSilencioso(e); }
  renderCargos();
  const lim = await puedeVerImagenes();
  CG.motor = lim ? "Las capturas las lee Claude con tu cuenta." : "Las capturas se leen en este dispositivo: revisá lo que se leyó antes de guardar.";
  document.querySelectorAll(".cg-motor").forEach(x => { x.textContent = CG.motor; });
}
function vacFiltradas(j){
  const mias = misMateriasJunta(), hoy = hoyIso(), q = norm(CG.q || "");
  return (j.vac || []).filter(v => (!j.soloMias || !mias.length || esMiMateria(v, mias))
    && (!CG.dep || (CG.dep === "mis" ? (j.zonas || []).includes(zonaDe(v, j)) || (j.favEsc || []).includes(norm(v.escuela)) : zonaDe(v, j) === CG.dep))
    && (!CG.turno || norm(v.turno) === norm(CG.turno))
    && (!q || norm([v.materia, v.escuela, v.localidad, zonaDe(v, j), v.detalle].join(" ")).includes(q))
    && (!v.cierre || v.cierre >= hoy)
    && (!CG.tmax || (minutosIda(v, j) ?? 1e9) <= CG.tmax)
    && (!CG.soloLim || !fueraDeLimites(v, j).length))
    .sort((a, b) => {
      if (CG.orden === "chance" || CG.orden === "conviene"){ const d = ordenChance(b, j, CG.orden) - ordenChance(a, j, CG.orden); if (Math.abs(d) > 1e-9) return d; }
      if (CG.orden === "viaje"){ const ta = minutosIda(a, j) ?? 1e9, tb = minutosIda(b, j) ?? 1e9; if (ta !== tb) return ta - tb; }
      if (CG.orden === "cierre"){ const d = (a.cierre || "9").localeCompare(b.cierre || "9"); if (d) return d; }
      const fa = (j.favEsc || []).includes(norm(a.escuela)) || (j.zonas || []).includes(zonaDe(a, j)), fb = (j.favEsc || []).includes(norm(b.escuela)) || (j.zonas || []).includes(zonaDe(b, j));
      if (fa !== fb) return fa ? -1 : 1;
      if (!!a.nuevo !== !!b.nuevo) return a.nuevo ? -1 : 1;
      return (a.cierre || "9").localeCompare(b.cierre || "9");
    });
}
function renderCargos(){
  const j = juntaLeer(), box = $("cg-panel"), mias = misMateriasJunta();
  if (CG.revision){ box.innerHTML = htmlRevision(j); return; }
  const lista = vacFiltradas(j), hoy = hoyIso();
  const deps = [...new Set((j.vac || []).map(v => zonaDe(v, j)).filter(Boolean))].sort();
  const nv = (j.vac || []).length, nn = (j.vac || []).filter(v => v.nuevo).length, hace = j.ult ? Math.round((fechaDe(hoy) - fechaDe(isoDe(new Date(j.ult)))) / 864e5) : 0;
  $("cg-estado").textContent = j.ult ? `Cargaste ${nv} ${nv === 1 ? "cargo" : "cargos"} ${hace <= 0 ? "hoy" : hace === 1 ? "ayer" : `hace ${hace} días`}${nn ? `, ${nn} ${nn === 1 ? "nuevo" : "nuevos"}` : ""}.${hace > 6 ? " Puede haber otros en el SIME: volvé a cargar el listado." : ""}` : "";
  if (!(j.vac || []).length){
    box.innerHTML = `<div class="cg-vacio"><b>Todavía no cargaste vacantes</b><ol><li>Entrá al SIME y abrí la pantalla de vacantes.</li><li>Sacá una captura de pantalla (si el listado es largo, varias).</li><li>Tocá «Cargar capturas» y elegilas.</li></ol><p>Acá vas a ver los cargos de tus materias, cuándo cierran, la dirección de cada escuela y cuánto tardás en llegar. Lapacho nunca te pide la clave del SIME.</p><p class="hint cg-motor">${esc(CG.motor)}</p>
      ${mias.length ? "" : `<p class="hint">Para ver solo los cargos de tus materias, cargalas en <button type="button" class="linkbtn" data-cg="junta">Mi legajo › Junta</button>.</p>`}</div>`;
    return;
  }
  const o = origenActual(j), sel = (id, k, rot, ops) => `<div class="f"><label for="${id}">${rot}</label><select id="${id}" data-cgf="${k}">${ops.map(([v, t]) => `<option value="${esc(v)}"${String(CG[k] || "") === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></div>`;
  const ORD = [["cierre", "Cierran antes"], ["", "Mis zonas primero"], ...(o ? [["viaje", "Más cerca"]] : []), ["chance", "Escenario más favorable"], ["conviene", "Me conviene más"]];
  const TM = [["", "Cualquiera"], [20, "Hasta 20 min"], [30, "Hasta 30 min"], [45, "Hasta 45 min"], [60, "Hasta 1 hora"], [90, "Hasta 1 h 30 min"]];
  const act = [CG.dep === "mis" ? "Mis zonas y escuelas" : CG.dep, CG.turno, CG.tmax ? (TM.find(t => +t[0] === +CG.tmax) || [])[1] : ""].filter(Boolean);
  const abre = (h, k) => h.replace("<details", `<details data-k="${k}"${CG.abiertos.has(k) ? " open" : ""}`);
  const esc30 = Math.min(180, Math.max(60, ...lista.map(v => Math.ceil((minutosIda(v, j) || 0) / 30) * 30)));
  const grupos = CG.orden === "cierre" ? [...new Set(lista.map(v => v.cierre || ""))].map(f => [f, lista.filter(v => (v.cierre || "") === f)]) : lista.length ? [[null, lista]] : [];
  box.innerHTML = `<div class="cg-barra"><button type="button" class="chip" data-cg="mias" aria-pressed="${!!(j.soloMias && mias.length)}"${mias.length ? "" : " disabled"}>Solo mis materias</button>
      <label class="sr-only" for="cg-q">Buscar</label><input id="cg-q" type="search" data-cgf="q" placeholder="Buscar escuela o localidad" value="${esc(CG.q || "")}"></div>
    <details class="cg-fil" data-k="p-fil"${CG.abiertos.has("p-fil") ? " open" : ""}><summary>Filtrar y ordenar${act.length ? ` <small>Solo ${esc(act.join(", "))}</small>` : ""}</summary><div class="cg-fil-g">
      ${sel("cg-dep", "dep", "Zona", [["", "Todas"], ...((j.zonas || []).length || (j.favEsc || []).length ? [["mis", "Mis zonas y escuelas"]] : []), ...deps.map(d => [d, d])])}
      ${sel("cg-turno", "turno", "Turno", [["", "Todos"], ...["Mañana", "Tarde", "Noche", "Vespertino", "Intermedio"].map(t => [t, t])])}
      ${o ? sel("cg-tmax", "tmax", "Viaje de ida", TM) : ""}${sel("cg-orden", "orden", "Ordenar", ORD)}</div></details>
    ${!mias.length ? `<p class="hint">Cargá tus materias en <button type="button" class="linkbtn" data-cg="junta">Mi legajo › Junta</button> para ver solo tus cargos.</p>` : ""}
    ${j.midiendo ? `<div class="cg-med"><b>Estás midiendo un viaje.</b><button type="button" class="btn btn-sm btn-primary" data-medfin="${esc(j.midiendo.k)}">Llegué</button><button type="button" class="linkbtn" data-medcancel>Cancelar</button></div>` : ""}${abre(htmlPostulaciones(j), "p-post")}
    ${lista.length ? o ? `<p class="hint cg-ley">La línea es el viaje de ida desde ${esc(o.nombre)} en ${esc(MEDIOS[j.medio || "auto"].t.toLowerCase())}. Cada marca son 30 minutos.</p>` : `<p class="hint cg-ley"><button type="button" class="linkbtn" data-cg="partida">Elegí desde dónde salís</button> y ves cuánto tardás en llegar a cada escuela.</p>` : `<p class="aviso-c">No hay cargos con estos filtros. <button type="button" class="linkbtn" data-cg="limpiar">Ver todos los cargos</button></p>`}
    ${grupos.map(([f, L]) => { const d = f ? Math.round((fechaDe(f) - fechaDe(hoy)) / 864e5) : null; return `<section class="cg-dia">${f == null ? "" : `<h3${f && d <= 1 ? ' class="urge"' : ""}>${!f ? "Sin fecha de cierre" : d <= 0 ? "Cierran hoy" : d === 1 ? "Cierran mañana" : `Cierran el ${DIAS_SEM[fechaDe(f).getDay()].toLowerCase()} ${dm(fechaDe(f))}`}</h3>`}<ul class="cg-list">${L.map(v => htmlCargo(v, j, esc30, f == null)).join("")}</ul></section>`; }).join("")}
    <div class="cg-otros">${abre(htmlPartida(j), "p-partida")}${abre(htmlLimites(j), "p-lim")}${abre(htmlMapaCargos(j), "p-mapa")}
    <details class="cur-sub" data-k="p-zonas"${CG.abiertos.has("p-zonas") ? " open" : ""}><summary>Mis zonas y recordatorio</summary>
      <div class="cg-cfg"><p class="hint">Marcá los departamentos que te quedan cerca: sus cargos aparecen primero y te avisamos en «Tu día».</p>
      <div class="chips chips-row">${DEPTOS.map(d => `<button type="button" class="chip chip-sm" data-cgzon="${d}" aria-pressed="${(j.zonas || []).includes(d)}">${d}</button>`).join("")}</div>
      <p class="hint">Recordarme revisar las vacantes del SIME los días:</p>
      <div class="chips chips-row">${[[1, "Lun"], [2, "Mar"], [3, "Mié"], [4, "Jue"], [5, "Vie"]].map(([k, l]) => `<button type="button" class="chip chip-sm" data-cgrec="${k}" aria-pressed="${(j.recDias || []).includes(k)}">${l}</button>`).join("")}</div></div></details>
    ${abre(htmlEstacion(j), "p-est")}${abre(htmlFechasCal(), "p-cal")}
    ${(j.quitadas || []).length ? `<details class="cur-sub"><summary>Ya no están desde la carga anterior (${j.quitadas.length})</summary><ul class="cg-quit">${j.quitadas.map(v => `<li>${esc(v.materia || v.cargo)}, ${esc(v.escuela)}</li>`).join("")}</ul></details>` : ""}</div>
    ${htmlChanceHint(j)}<p class="hint"><span class="cg-motor">${esc(CG.motor)}</span> <button type="button" class="linkbtn" data-cg="borrar">Borrar el listado cargado</button></p>`;
}
/* Un cargo: en el renglón, lo que hace falta para compararlo; adentro, lo demás */
function htmlCargo(v, j, max, conCierre){
  const k = kDe(v), s = segDe(j, v), m = minutosIda(v, j), C = chanceDe(v, j), fl = fueraDeLimites(v, j), sp = superposicion(v), fav = (j.favEsc || []).includes(norm(v.escuela));
  const est = s && s.estado ? (ESTADOS_POST.find(e => e[0] === s.estado) || [])[1] : "", d = v.cierre ? Math.round((fechaDe(v.cierre) - fechaDe(hoyIso())) / 864e5) : null;
  const datos = [v.horas ? `${v.horas} horas` : "", v.cargo && v.materia ? v.cargo : "", v.turno ? `turno ${v.turno.toLowerCase()}` : "", v.revista ? v.revista.toLowerCase() : ""].filter(Boolean).join(", ");
  const via = m != null ? `<span class="cg-via"><span class="cg-tr" aria-hidden="true" style="--v:${Math.min(100, m / max * 100).toFixed(1)}%;--t:${(30 / max * 100).toFixed(2)}%"><i></i></span><span><span class="sr-only">Viaje de ida: </span>${fmtMin(m)}</span></span>` : "";
  return `<li><details class="cg-car" data-k="c-${esc(k)}"${CG.abiertos.has("c-" + k) ? " open" : ""}><summary><span class="cg-r"><span class="cg-que"><b>${esc(v.materia || v.cargo || "Sin materia")}</b>${datos ? ` <span>${esc(datos)}</span>` : ""}${v.nuevo ? ` <span class="cg-nue">Nuevo</span>` : ""}</span>
      <span class="cg-don">${esc(v.escuela || "Escuela sin dato")}${fav ? ` <span class="cg-est1"><span aria-hidden="true">★</span><span class="sr-only">de mis escuelas</span></span>` : ""}</span>${via}
      ${conCierre && v.cierre ? `<small${d <= 1 ? ' class="urge"' : ""}>${d <= 0 ? "Cierra hoy" : d === 1 ? "Cierra mañana" : `Cierra el ${dm(fechaDe(v.cierre))}`}</small>` : ""}${!v.cue && origenActual(j) ? `<small>${(v.amb || []).length ? "Falta elegir cuál es la escuela" : "Falta buscar la escuela"} para calcular el viaje</small>` : ""}${est ? `<small class="cg-ok">${est}${s.f ? ` (${dm(fechaDe(s.f))})` : ""}</small>` : ""}${C ? `<small>${ESC_CARGO[C.k][0]}</small>` : ""}${sp.length ? `<small class="urge">Puede superponerse con tus clases</small>` : ""}${fl.length ? `<small class="urge">No cumple tus límites: ${esc(fl.join(", "))}</small>` : ""}</span></summary>
    <div class="cg-mas">${v.detalle ? `<p>${esc(v.detalle.slice(0, 160))}</p>` : ""}${htmlEscuelaViaje(v, j)}
      <div class="cg-acc2"><a class="btn btn-sm btn-primary" href="${SIME_URL}" target="_blank" rel="noopener">Postularme en el SIME</a>${htmlEstadoPost(v, j)}</div>
      ${htmlChance(v, j)}${htmlProteccion(v, j)}
      <details class="cg-sem" data-k="v-${esc(k)}"${CG.abiertos.has("v-" + k) ? " open" : ""}><summary>Cómo llegar</summary><div class="cg-lle">${htmlAccionesCargo(v, j)}${htmlViajeExtra(v, j)}${htmlLineasEsc(v)}</div></details>
      ${htmlDecision(v, j)}
      <div class="cg-pie"><button type="button" class="linkbtn" data-cgfav="${esc(norm(v.escuela))}" aria-pressed="${fav}">${fav ? "Quitar de mis escuelas" : "Agregar a mis escuelas"}</button>${htmlSeguir(v, j)}</div></div></details></li>`;
}
function htmlRevision(j){
  const R = CG.revision, reciente = j.ult && Date.now() - j.ult < 2 * 3600e3 && (j.vac || []).length;
  const faltan = R.filter(v => !v.materia && !v.cargo || !v.escuela).length;
  return `<div class="cg-rev"><h3>Revisá lo que se leyó (${R.length} ${R.length === 1 ? "cargo" : "cargos"})</h3>
    ${faltan ? `<p class="aviso-c">${faltan} ${faltan === 1 ? "fila tiene" : "filas tienen"} datos incompletos: completalas o desmarcalas.</p>` : ""}
    ${R.length ? `<div class="seg-wrap"><table class="seg-t cg-rt"><thead><tr><th><span class="sr-only">Incluir</span></th><th>Materia o cargo</th><th>Escuela</th><th>Localidad</th><th>Horas</th><th>Turno</th><th>Cierre</th></tr></thead><tbody>${R.map((v, i) => `<tr${v.ok === false ? ' class="off"' : ""}><td><input type="checkbox" data-rv="${i}:ok"${v.ok === false ? "" : " checked"} aria-label="Incluir"></td>
      <td><input data-rv="${i}:materia" value="${esc(v.materia || v.cargo || "")}" aria-label="Materia"></td><td><input data-rv="${i}:escuela" value="${esc(v.escuela || "")}" aria-label="Escuela"></td><td><input data-rv="${i}:localidad" value="${esc(v.localidad || "")}" aria-label="Localidad"></td>
      <td><input class="cg-n" data-rv="${i}:horas" value="${esc(v.horas || "")}" inputmode="numeric" aria-label="Horas"></td><td><input class="cg-t" data-rv="${i}:turno" value="${esc(v.turno || "")}" aria-label="Turno"></td><td><input type="date" data-rv="${i}:cierre" value="${esc(v.cierre || "")}" aria-label="Cierre"></td></tr>`).join("")}</tbody></table></div>` : `<p class="hint">No se encontraron vacantes en lo que cargaste. Probá con una captura más nítida o pegá el texto del listado.</p>`}
    ${R.length && reciente ? `<fieldset class="cg-modo"><legend>Estas capturas…</legend><label><input type="radio" name="cg-modo" value="sumar" checked> Se suman a las que cargué hace un rato</label><label><input type="radio" name="cg-modo" value="reemplazar"> Son el listado completo de hoy (reemplaza el anterior)</label></fieldset>` : ""}
    <div class="lib-foot">${R.length ? `<button type="button" class="btn btn-sm btn-primary" data-cg="guardar">Guardar ${R.length === 1 ? "el cargo" : "los cargos"}</button>` : ""}<button type="button" class="btn btn-sm" data-cg="descartar">${R.length ? "Descartar" : "Volver"}</button>
    ${R.length && caps.sample && CG.origen === "texto" ? `<button type="button" class="btn btn-sm" data-cg="claude">Ordenar con Claude</button>` : ""}</div></div>`;
}
function guardarRevision(){
  const j = juntaLeer(), R = (CG.revision || []).filter(v => v.ok !== false).map(v => completarVac({...v}));
  if (!R.length){ toast("No hay cargos marcados para guardar."); return; }
  const modo = (document.querySelector('input[name="cg-modo"]:checked') || {}).value || "reemplazar";
  const antes = JSON.stringify(j), prev = j.vac || [];
  const prevKeys = new Set(prev.map(v => v.k || claveVac(v))), ahora = Date.now();
  const nuevos = R.map(v => ({...v, id:nuevoIdC("v"), visto:ahora}));
  asignarClaves(nuevos, prev, j);
  nuevos.forEach(v => { v.nuevo = prev.length > 0 && !prevKeys.has(v.k); });
  nuevos.forEach(v => asignarEscuela(v, j));
  try { registrarPubs(j, prev, nuevos); } catch (e) { logSilencioso(e); }
  if (modo === "sumar"){
    const keys = new Set(prev.map(v => v.k || claveVac(v)));
    j.vac = [...prev, ...nuevos.filter(v => !keys.has(v.k))];
  } else {
    const nk = new Set(nuevos.map(v => v.k));
    j.quitadas = prev.filter(v => !nk.has(v.k || claveVac(v))).map(v => ({materia:v.materia, cargo:v.cargo, escuela:v.escuela}));
    nuevos.forEach(v => { const vieja = prev.find(p => (p.k || claveVac(p)) === v.k); if (vieja){ v.nuevo = vieja.nuevo && ahora - (vieja.visto || 0) < 3 * 864e5; v.visto = vieja.visto || ahora; v.id = vieja.id; if (vieja.diasN) v.diasN = vieja.diasN; } });
    j.vac = nuevos;
  }
  if (!prev.length) j.vac.forEach(v => { v.nuevo = false; });
  try { registrarHist(j, j.vac); } catch (e) { logSilencioso(e); }
  j.ult = ahora;
  if (!juntaGuardar(j)) return;
  CG.revision = null; renderCargos(); renderTuDia();
  const n = j.vac.filter(v => v.nuevo).length;
  toast(`Listado guardado: ${j.vac.length} ${j.vac.length === 1 ? "cargo" : "cargos"}${n ? `, ${n} ${n === 1 ? "nuevo" : "nuevos"}` : ""}.`, {label:"Deshacer", fn:() => { localStorage.setItem(JUNTA_KEY, antes); renderCargos(); renderTuDia(); }});
}
async function procesarCapturas(files, leido){
  if (!files || !files.length || CG.leyendo) return;
  CG.leyendo = true;
  const st = $("cg-leyendo"); st.hidden = false; st.textContent = "Leyendo las capturas…";
  try {
    let r = null;
    try { r = await leerConClaude(files); }
    catch (e) { if (e && e.code === "not_granted"){ /* sin permiso: se lee en el dispositivo */ } else if (e && e.code === "rate_limited"){ toast("Claude está ocupado ahora. Se leen en este dispositivo."); } }
    if (r){ CG.origen = "claude"; }
    else {
      st.textContent = "Leyendo las capturas en este dispositivo… la primera vez tarda un poco más.";
      const texto = leido || await leerConTesseract(files, p => { st.textContent = `Leyendo las capturas en este dispositivo… ${Math.round(p * 100)} %`; });
      r = parsearVacantes(texto); CG.origen = "texto"; CG.textoLeido = texto;
    }
    CG.revision = r; renderCargos();
  } catch (e) {
    toast("No se pudieron leer las capturas en este navegador. Probá pegando el texto del listado.");
  } finally { CG.leyendo = false; st.hidden = true; }
}
async function ordenarConClaude(){
  const texto = CG.textoLeido || "";
  if (!caps.sample || !texto.trim()) return;
  const st = $("cg-leyendo"); st.hidden = false; st.textContent = "Claude está ordenando el listado…";
  try {
    const r = await caps.sample.json(PROMPT_VAC.replace("Estas imágenes son capturas de la pantalla", "Este texto se copió o se leyó de la pantalla") + "\n\nTexto:\n" + texto.slice(0, 20000), {modelTier:"default", cache:false});
    if (Array.isArray(r)){ CG.revision = r.map(x => completarVac({materia:x.materia, escuela:x.escuela, localidad:x.localidad, dep:x.departamento, horas:x.horas, cargo:x.cargo, turno:x.turno, revista:x.revista, cierre:x.cierre, detalle:x.detalle})); CG.origen = "claude"; renderCargos(); }
  } catch (e) { toast(e && e.code === "not_granted" ? "Esta página no tiene permiso para usar Claude." : "Claude no pudo ordenar el listado ahora."); }
  finally { st.hidden = true; }
}
function avisosCargos(){
  const j = juntaLeer(), av = [], hoy = hoyIso(), mias = misMateriasJunta();
  const mio = v => esMiMateria(v, mias) && (!(j.zonas || []).length || (j.zonas || []).includes(zonaDe(v, j)) || (j.favEsc || []).includes(norm(v.escuela)));
  const vig = (j.vac || []).filter(v => (!v.cierre || v.cierre >= hoy) && mio(v));
  vig.filter(v => v.nuevo && Date.now() - (v.visto || 0) < 4 * 864e5).slice(0, 2).forEach(v => av.push({f:"1", t:`Nuevo cargo: ${v.materia || v.cargo} en ${v.escuela}${zonaDe(v, j) ? ` (${zonaDe(v, j)})` : ""}${v.cierre ? `, cierra el ${dm(fechaDe(v.cierre))}` : ""}.`, act:"cargos"}));
  const en2 = (() => { const d = new Date(); d.setDate(d.getDate() + 2); return isoDe(d); })();
  const urg = vig.filter(v => v.cierre && v.cierre <= en2 && !v.nuevo);
  if (urg.length) av.push({f:urg[0].cierre, t:`${urg.length === 1 ? `Cierra el ${dm(fechaDe(urg[0].cierre))} la postulación a ${urg[0].materia || urg[0].cargo} en ${urg[0].escuela}` : `${urg.length} cargos de tus materias cierran en los próximos dos días`}.`, act:"cargos"});
  const dia = new Date().getDay();
  if ((j.recDias || []).includes(dia) && (!j.ult || isoDe(new Date(j.ult)) !== hoy)) av.push({f:"2", t:"Hoy toca revisar las vacantes del SIME: sacá una captura y cargala en «Cargos disponibles».", act:"cargos"});
  const L = leerLista(LEG_KEY, {}), d7 = (() => { const d = new Date(); d.setDate(d.getDate() + 7); return isoDe(d); })();
  (L.juntaf || []).forEach(x => {
    if (x.desde && x.desde >= hoy && x.desde <= d7) av.push({f:x.desde, t:`Junta: desde el ${dm(fechaDe(x.desde))}, ${x.que}.`, act:"legajo"});
    else if (x.hasta && x.hasta >= hoy && x.hasta <= d7 && (!x.desde || x.desde <= hoy)) av.push({f:x.hasta, t:`Junta: hasta el ${dm(fechaDe(x.hasta))}, ${x.que}.`, act:"legajo"});
  });
  try { av.push(...avisosPost()); } catch (e) { logSilencioso(e); }
  try { av.push(...avisosProteccion()); } catch (e) { logSilencioso(e); }
  return av;
}

/* ---------- Mi legajo: materias y fechas de la Junta ---------- */
LEG.junta = {t:"Junta", campos:[["materia", "Materia o espacio en el que estás inscripto", "in"], ["puntaje", "Puntaje", "num"], ["orden", "Tu número de orden en el listado", "num"], ["anio", "Listado (año)", "in"], ["otros", "Otros nombres con que puede aparecer (separados por coma)", "in"], ["delante", "Puntajes de los que tenés adelante (opcional, del padrón)", "in"]]};
LEG.juntaf = {t:"Fechas de la Junta", campos:[["que", "Trámite", "in"], ["desde", "Desde", "date"], ["hasta", "Hasta", "date"]]};
function legajoExtra(){
  const P = $("leg-panel");
  if (legTab === "licencias"){ P.insertAdjacentHTML("afterbegin", htmlSaldoLicencias()); const a = $("lg-articulo"), t = $("lg-tipo"); if (a && t){ const l = licDeNombre(t.value); if (l) a.value = l.art; } }
  if (legTab === "junta") P.insertAdjacentHTML("afterbegin", `<p class="hint">Cargá las materias en las que estás inscripto en Junta. «Cargos disponibles» las usa para mostrarte solo tus cargos. En «Otros nombres» poné cómo puede aparecer la materia en el SIME (por ejemplo: Fisicoquímica, Física I).</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-legcargos>Ver cargos disponibles</button></div>`);
  if (legTab === "titulos") P.insertAdjacentHTML("afterbegin", `<div class="cp-banner"><button type="button" class="btn btn-sm btn-primary" data-legcarp="docs">Mi carpeta digital</button><button type="button" class="btn btn-sm" data-legcarp="cv">Mi CV</button></div>`);
  if (legTab === "cursos") P.insertAdjacentHTML("afterbegin", `<div class="cp-banner"><button type="button" class="btn btn-sm btn-primary" data-legcapac="buscar">Buscar cursos que suman puntaje</button><button type="button" class="btn btn-sm" data-legcapac="suma">¿Este curso me suma?</button></div>`);
  if (legTab === "junta") P.insertAdjacentHTML("beforeend", `<p class="hint">Con tu número de orden, «Cargos disponibles» arma un escenario orientativo para cada cargo. Si copiás del padrón los puntajes de los que tenés adelante, también ves cuántos lugares subís con cada curso.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-legcapac="puntaje">Cuántos puntos me faltan</button></div>`);
  if (legTab === "juntaf") P.insertAdjacentHTML("beforeend", htmlFechasCal());
  if (legTab === "juntaf") P.insertAdjacentHTML("afterbegin", `<p class="hint">Cada año la Junta abre la inscripción y reinscripción por el SIME, publica los padrones provisorios y abre la revisión de antecedentes. Las fechas cambian: la convocatoria para los padrones 2026 fue del 26 de febrero al 12 de marzo, y la siguiente figura con apertura el 12 de noviembre de 2026. Miralas en «Comunicados y padrones», cargalas acá y te avisamos en «Tu día» una semana antes.</p><div class="cur-bar"><a class="btn btn-sm" href="${SIME_URL}" target="_blank" rel="noopener">Abrir el SIME</a><a class="btn btn-sm" href="${PADRONES_URL}" target="_blank" rel="noopener">Comunicados y padrones</a></div>`);
}

