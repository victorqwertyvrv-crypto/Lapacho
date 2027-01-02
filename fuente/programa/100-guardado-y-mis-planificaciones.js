/* ============================================================
   Guardado local
   ============================================================ */
let saveTimer;
function scheduleSave(){ clearTimeout(saveTimer); try { if (!congelado) $("status").textContent = "Guardando…"; } catch (e) { logSilencioso(e); } saveTimer = setTimeout(() => document.readyState === "loading" || CPL.falta ? scheduleSave() : save(), 400); } /* mientras cargan los complementos no se guarda: las sugerencias todavía no están completas */
function fotoV43(){
  const v = {};
  ALL_IDS.forEach(id => { v[id] = $(id).value; });
  return {v, edited:{...state.edited}, sel:state.saberesSel ? [...state.saberesSel] : null, recursos:[...state.recursos], modo:state.modo, integra:[...state.integra],
    planea:state.planea, plNombre:state.plNombre, plTema:state.plTema, key:state.saberesKey, example:state.example, images:state.images.map(i => ({...i}))};
}
function aplicarV43(saved){
  if ($("app").dataset.sec === "hoy" && typeof irSeccion === "function") irSeccion("plan", true);
  ALL_IDS.forEach(id => { if (saved.v[id] != null) $(id).value = saved.v[id]; else if (["dias", "instsel", "transv", "int_docentes"].includes(id)) $(id).value = ""; });
  state.edited = saved.edited || {};
  state.saberesKey = saved.key || "";
  state.saberesSel = Array.isArray(saved.sel) ? saved.sel : null;
  state.example = !!saved.example;
  state.images = Array.isArray(saved.images) ? saved.images.filter(i => i && imagenOk(i.src)) : [];
  state.recursos = Array.isArray(saved.recursos) ? saved.recursos.filter(u => CATALOGO.some(c => c.u === u)) : [];
  state.integra = Array.isArray(saved.integra) ? saved.integra.filter(m => APORTES[m]) : [];
  state.planea = PLANEA.some(p => p.k === saved.planea) ? saved.planea : "";
  state.plNombre = state.planea ? (saved.plNombre || "") : "";
  state.plTema = state.planea ? (saved.plTema || "") : "";
  setModo(saved.modo);
  $("example-note").hidden = !state.example;
  refresh();
  renderGallery();
}
function save(){
  if (congelado) return;
  const v = {};
  ALL_IDS.forEach(id => { v[id] = $(id).value; });
  const imgs = state.images.map(({png, ...rest}) => rest);
  const base = {...(bibAuto227() ? {bibAuto:1} : {}), r206:1, leg206:state.leg206 || "", r300:1, leg300:state.leg300 || "", r301:1, leg301:state.leg301 || "", r302:1, leg302:state.leg302 || "", r303:1, leg303:state.leg303 || "", r131:1, leg131:state.leg131 || "", r132:1, leg132:state.leg132 || "", r136:1, leg136:state.leg136 || "", r137:1, leg137:state.leg137 || "", r139:1, leg139:state.leg139 || "", r141:1, leg141:state.leg141 || "", r142:1, leg142:state.leg142 || "", r143:1, leg143:state.leg143 || "", r144:1, leg144:state.leg144 || "", r145:1, leg145:state.leg145 || "", r146:1, leg146:state.leg146 || "", r147:1, leg147:state.leg147 || "", r148:1, leg148:state.leg148 || "", r149:1, leg149:state.leg149 || "", r150:1, leg150:state.leg150 || "", r151:1, leg151:state.leg151 || "", r152:1, leg152:state.leg152 || "", r153:1, leg153:state.leg153 || "", v, ped:state.ped || null, edited:state.edited, sel:state.saberesSel, recursos:state.recursos, modo:state.modo, integra:state.integra, planea:state.planea, plNombre:state.plNombre, plTema:state.plTema, planId:state.planId, key:state.saberesKey, accent:state.accent, docFont:state.docFont, example:state.example};
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({...base, images:imgs}));
    $("status").textContent = textoGuardado131();
  } catch (e) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({...base, images:imgs.filter(i => i.kind !== "upload")}));
      $("status").textContent = "Guardado, salvo las imágenes subidas (son muy pesadas)";
    } catch (e2) {
      $("status").textContent = "Sin guardado automático en este navegador";
    }
  }
  libActualizar();
  if (!base.planId && state.planId) save(); /* recién ahora tiene su lugar en «Mis planificaciones»: sin esto, al reabrir se duplicaba */
}
function load(){
  try { const raw = localStorage.getItem(STORE_KEY); return raw ? JSON.parse(raw) : null; }
  catch (e) { return null; }
}

/* ============================================================
   Mis planificaciones (varias guardadas en el navegador)
   ============================================================ */
const LIB_KEY = "planificador-biblioteca-v1";
const nuevoPlanId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
function libLeer(){
  try {
    const r = JSON.parse(localStorage.getItem(LIB_KEY) || "[]");
    return Array.isArray(r) ? r.filter(e => e && e.id && e.data && e.data.v) : [];
  } catch (e) { return []; }
}
function libGuardar(lib){
  try { localStorage.setItem(LIB_KEY, JSON.stringify(lib)); try { if (!GD.ocupado) gdProgramar(); } catch (e) { logSilencioso(e); } return true; }
  catch (e) {
    try {
      localStorage.setItem(LIB_KEY, JSON.stringify(lib.map(x => ({...x, data:{...x.data, images:(x.data.images || []).filter(i => i.kind !== "upload")}}))));
      return true;
    } catch (e2) { return false; }
  }
}
function tituloPlan(d){
  const v = d.v || {};
  if (d.modo === "anual") return ["Planificación anual", nombreMateria(v.materia), anioSec(v.anio)].filter(Boolean).join(" · ");
  return (d.modo === "proyecto" ? (v.nombre || v.tema) : v.tema) || "Sin tema";
}
function libActualizarV64(){
  const d = foto();
  if (!d.v.materia && !d.v.tema) return;
  if (d.modo === "anual" && !d.v.materia) return;
  if (state.example && !EDITO132.v && d.modo === "clase" && d.v.tema === EXAMPLE.tema && d.v.materia === EXAMPLE.materia) return;
  d.images = d.images.map(({png, ...r}) => r);
  if (!state.planId) state.planId = nuevoPlanId();
  const lib = libLeer();
  const e = {id:state.planId, upd:Date.now(), data:d};
  const i = lib.findIndex(x => x.id === state.planId);
  if (i > -1 && JSON.stringify(lib[i].data) === JSON.stringify(d)) return; /* sin cambios: no se toca la fecha ni se avisa a otra ventana */
  if (i > -1) lib[i] = e; else lib.unshift(e);
  libGuardar(lib);
}
function fechaCorta(ts){
  const d = new Date(ts), hoy = new Date();
  if (d.toDateString() === hoy.toDateString()) return "hoy, " + d.toLocaleTimeString("es-AR", {hour:"2-digit", minute:"2-digit"});
  return d.toLocaleDateString("es-AR", {day:"numeric", month:"short", year: d.getFullYear() === hoy.getFullYear() ? undefined : "numeric"});
}
function renderLibV63(){
  const lib = libLeer().sort((a, b) => b.upd - a.upd);
  const borrados = Object.values(state.libBorrados);
  const box = $("lib-list");
  if (!lib.length && !borrados.length){
    box.innerHTML = `<p class="lib-empty">Todavía no hay planificaciones guardadas. Se agregan solas cuando elegís el espacio curricular o escribís el tema.</p>`;
    return;
  }
  box.innerHTML = borrados.map(e => `<div class="lib-item del"><span>Borraste «${esc(tituloPlan(e.data))}».</span><button type="button" class="linkbtn" data-lib-undo="${esc(e.id)}">Deshacer</button></div>`).join("") +
    lib.map(e => {
      const d = e.data, v = d.v, actual = e.id === state.planId;
      const meta = [nombreMateria(v.materia), v.curso || anioSec(v.anio), ({proyecto:"Proyecto", secuencia:"Secuencia", anual:"Anual"}[d.modo] || "Clase"), "editada " + fechaCorta(e.upd)].filter(Boolean).join(" · ");
      return `<div class="lib-item${actual ? " on" : ""}"><div class="lib-txt"><b>${esc(tituloPlan(d))}</b><small>${esc(meta)}</small></div>` +
        `<div class="lib-act">${actual ? `<span class="lib-tag">Abierta</span>` : `<button type="button" class="btn btn-sm" data-lib-abrir="${esc(e.id)}">Abrir</button>`}` +
        `<button type="button" class="btn btn-sm" data-lib-dup="${esc(e.id)}">Duplicar</button>` +
        (actual ? "" : `<button type="button" class="btn btn-sm lib-del" data-lib-del="${esc(e.id)}">Borrar</button>`) + `</div></div>`;
    }).join("");
}
function abrirLib(){
  save();
  state.libBorrados = {};
  renderLib();
  const dlg = $("lib");
  dlg.appendChild($("toast"));
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
}
function cerrarLib(){
  const dlg = $("lib");
  if (dlg.open){ if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
}
function abrirClaseDeSecuencia(n){
  state.example = false;
  $("example-note").hidden = true;
  if (!state.planId) state.planId = nuevoPlanId();
  save();
  const secId = state.planId, tema = val("tema"), N = +val("nclases") || 5;
  const eje = val(`sc${n}_t`), act = val(`sc${n}_a`), ev = val(`sc${n}_e`);
  const d = foto();
  d.modo = "clase";
  d.v = {...d.v, tema: eje || tema, fecha:"", caracter: n === 1 ? "Inicio de tema" : n === N ? "Evaluación" : n === N - 1 && N > 3 ? "Integración" : "Desarrollo", desarrollo: act};
  d.edited = {desarrollo:true};
  const momS = momentosDe(act);
  if (momS){ Object.assign(d.v, momS); d.edited = Object.fromEntries(Object.keys(momS).map(k => [k, true])); }
  if (ev){ d.v.formativa = toList([`Evidencia de aprendizaje: ${ev}.`, "Observación del trabajo en clase y devoluciones durante las actividades."]); d.edited.formativa = true; }
  d.sel = null; d.images = []; d.example = false; d.planea = ""; d.plNombre = ""; d.plTema = "";
  state.planId = nuevoPlanId();
  aplicar(d);
  save();
  window.scrollTo({top:0});
  toast(`La clase ${n} quedó como planificación aparte. La secuencia sigue guardada.`, {label:"Volver a la secuencia", fn: () => {
    save();
    const e = libLeer().find(x => x.id === secId);
    if (e) cargarPlan(e, secId);
  }});
}
function cargarPlanBase(e, id){
  state.planId = id;
  state.libBorrados = {};
  aplicar(JSON.parse(JSON.stringify(e.data)));
  cerrarLib();
  setView("form");
  window.scrollTo({top:0});
}
async function exportarLib(){
  save();
  const lib = libLeer();
  if (!lib.length){ toast("Todavía no hay planificaciones para descargar."); return; }
  const data = JSON.stringify({app:"planificador-clases", version:2, esquema:esqAca(), exportado:new Date().toISOString(), planes:lib, banco:bancoLeer(), estados:lpEstados(), actividad:lpActividad()}, null, 1);
  const hoy = new Date().toISOString().slice(0, 10);
  await guardarArchivo(`planificaciones-${hoy}.json`, new Blob([data], {type:"application/json"}), lib.length === 1 ? "Se descargó 1 planificación." : `Se descargaron ${lib.length} planificaciones.`);
}
function importarLib(file){
  if (!file) return;
  const rd = new FileReader();
  rd.onload = () => {
    let entrada;
    if (cmpExtraer(rd.result, CMP_MAX_ARCH)){ cerrarLib(); cmpRecibir(rd.result, true); return; } /* la compartió un colega */
    try { entrada = JSON.parse(rd.result); } catch (e) { toast("Ese archivo no es una copia del planificador."); return; }
    limpiarAjeno(entrada);
    if (entrada && !Array.isArray(entrada) && esqDe(entrada) !== ESQ.n){ /* de otro formato: se pasa al de ahora, o se avisa */
      const K = {[LIB_KEY]:"planes", [BANCO_KEY]:"banco"}, d = esqVersion({esquema:entrada.esquema, datos:Object.fromEntries(Object.entries(K).filter(([, c]) => entrada[c]).map(([k, c]) => [k, JSON.stringify(entrada[c])]))});
      if (!d){ toast(ESQ_NUEVA); return; }
      Object.entries(K).forEach(([k, c]) => { if (d[k]) entrada[c] = JSON.parse(d[k]); });
    }
    if (entrada && Array.isArray(entrada.banco)){
      const b = bancoLeer();
      entrada.banco.filter(x => x && x.texto && !b.some(y => y.texto === x.texto)).forEach(x => b.push({...x, id:x.id || "b" + Math.random().toString(36).slice(2, 8)}));
      bancoGuardar(b);
    }
    const lista = Array.isArray(entrada) ? entrada : Array.isArray(entrada.planes) ? entrada.planes : [entrada];
    const validos = lista.filter(e => e && e.data && e.data.v && typeof e.data.v === "object");
    if (!validos.length){ toast("Ese archivo no tiene planificaciones para importar."); return; }
    const lib = libLeer();
    let n = 0;
    validos.forEach(e => {
      const igual = lib.find(x => x.id === e.id);
      if (igual && igual.upd === e.upd) return;
      lib.unshift({id: igual || !e.id ? nuevoPlanId() : String(e.id), upd: +e.upd || Date.now(), data: e.data});
      n++;
    });
    libGuardar(lib);
    lpEstadosImportar(entrada && entrada.estados, lib);
    lpActividadImportar(entrada && entrada.actividad);
    renderLib();
    toast(n ? (n === 1 ? "Se importó 1 planificación." : `Se importaron ${n} planificaciones.`) : "Esas planificaciones ya estaban guardadas.");
  };
  rd.readAsText(file);
}

/* ============================================================
   Preferencias visuales y vistas
   ============================================================ */
function setAccent(a){
  state.accent = a;
  $("app").dataset.accent = a;
  document.querySelectorAll(".swatch").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.a === a)));
}
function setDocFont(f){
  state.docFont = f;
  $("doc").dataset.font = f;
  document.querySelectorAll("[data-font]").forEach(b => { if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(b.dataset.font === f)); });
}
function momLabel(v){
  if (state.modo === "proyecto") return MOMENTOS_P[v];
  if (state.modo === "secuencia") return MOMENTOS_S[v];
  return (MOMENTOS.find(m => m[0] === v) || ["", v])[1];
}
function setModo(m){
  state.modo = ["proyecto", "secuencia", "anual"].includes(m) ? m : "clase";
  $("app").dataset.modo = state.modo;
  document.querySelectorAll(".modo-bar [data-modo]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.modo === state.modo)));
  const sel = $("img-momento");
  if (sel) Array.from(sel.options).forEach(o => { o.textContent = momLabel(o.value); });
  const md = $("modo-desc");
  if (md) md.textContent = MODO_DESC[state.modo];
  const lf = document.querySelector('label[for="fecha"]');
  if (lf) lf.textContent = state.modo === "clase" ? "Fecha" : "Fecha de inicio";
  renderGallery();
  requestAnimationFrame(() => growAll());
}
function setView(v){
  $("app").dataset.view = v;
  if ($("app").dataset.sec === "hoy" && typeof irSeccion === "function") irSeccion("plan", true);
  document.querySelectorAll(".viewswitch [data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
  window.scrollTo({top:0});
  if (v === "form") requestAnimationFrame(() => growAll());
}

/* ============================================================
   Eventos
   ============================================================ */
function bind(){
  const form = $("form-secs");
  form.addEventListener("input", e => {
    const t = e.target, id = t.id;
    if (t.dataset.imgcap){
      const img = state.images.find(x => x.id === t.dataset.imgcap);
      if (img){ img.caption = t.value.trim(); renderDoc(); scheduleSave(); }
      return;
    }
    if (id === "cat-q"){ renderCatalogo(); return; }
    if (t.dataset.fmtver != null) return;
    if (id === "enc-texto"){ state.enc.texto = t.value; guardarEnc(); renderDoc(); grow(t); return; }
    if (id.startsWith("img-")) return;
    if (AUTO_IDS.includes(id)) state.edited[id] = true;
    grow(t);
    refresh();
  });
  form.addEventListener("change", e => {
    const t = e.target;
    if (t.id === "img-file"){ const F = [...t.files]; t.value = ""; igSubir(F); return; }
    if (t.id === "enc-file"){ subirLogo(t.files && t.files[0]); t.value = ""; return; }
    if (t.dataset.fmtver != null){ cambiarFormato("ver", t.dataset.fmtver, t.checked); return; }
    if (t.tagName === "SELECT" && !t.id.startsWith("img-")) refresh();
  });
  form.addEventListener("click", e => {
    const t = e.target;
    const integ = t.closest("[data-integra]");
    if (integ){
      const m = integ.dataset.integra, k = state.integra.indexOf(m);
      if (k > -1) state.integra.splice(k, 1); else state.integra.push(m);
      refresh();
      return;
    }
    const rec = t.closest("[data-rec]");
    if (rec){
      const c = CATALOGO[+rec.dataset.rec];
      if (c){
        const k = state.recursos.indexOf(c.u);
        if (k > -1) state.recursos.splice(k, 1); else state.recursos.push(c.u);
        renderCatalogo(); renderDoc(); scheduleSave();
      }
      return;
    }
    if (t.id === "cat-more"){ state.catAll = !state.catAll; renderCatalogo(); return; }
    if (t.id === "cat-norma"){ const q = $("cat-q"); q.value = q.value === "normativa" ? "" : "normativa"; renderCatalogo(); q.scrollIntoView({block:"nearest"}); return; }
    const bb = t.closest("[data-banco]");
    if (bb){ guardarEnBanco(bb.dataset.banco); return; }
    const fm = t.closest("[data-fmtmov]");
    if (fm){ cambiarFormato("mover", fm.dataset.fmth, +fm.dataset.fmtmov); return; }
    if (t.id === "fmt-reset"){ cambiarFormato("reset"); toast("Formato original restablecido."); return; }
    const chipT = t.closest("[data-dia],[data-instsel],[data-transv]");
    if (chipT){
      const d = chipT.dataset, id = d.dia ? "dias" : d.instsel ? "instsel" : "transv";
      const v = d.dia || d.instsel || d.transv;
      const cur = id === "instsel" ? listaCSV("instsel", INST_DEF) : listaCSV(id);
      const k = cur.indexOf(v);
      if (k > -1) cur.splice(k, 1); else cur.push(v);
      if (id === "dias") cur.sort();
      $(id).value = cur.join(",") || (id === "instsel" ? "-" : "");
      refresh();
      return;
    }
    const cb = t.closest("[data-claude]");
    if (cb){ pedirClaude(cb.dataset.claude); return; }
    const ub = t.closest("[data-uniabrir]");
    if (ub){ abrirUnidad(+ub.dataset.uniabrir); return; }
    const vv = t.closest("[data-vervista]");
    if (vv){ state.vista = vv.dataset.vervista; guardarPref(); renderExtras(); renderDoc(); if (window.matchMedia("(max-width: 999px)").matches) setView("doc"); else $("doc").scrollIntoView({behavior:"smooth", block:"start"}); return; }
    if (t.id === "enc-subir"){ $("enc-file").click(); return; }
    if (t.id === "enc-quitar"){ state.enc.logo = ""; state.enc.w = 0; state.enc.h = 0; guardarEnc(); renderEnc(); renderDoc(); toast("Logo quitado."); return; }
    const scb = t.closest("[data-sclabrir]");
    if (scb){ abrirClaseDeSecuencia(+scb.dataset.sclabrir); return; }
    const plb = t.closest("[data-planea]");
    if (plb){ usarPlanea(plb.dataset.planea); return; }
    if (t.id === "pl-more"){ state.plAll = !state.plAll; renderPlanea(); return; }
    if (t.id === "img-gen"){ generarConClaude(); return; }
    if (t.id === "img-stop"){ if (genCtl) genCtl.abort(); return; }
    if (t.closest("#img-subir")){ $("img-file").click(); return; }
    const act = t.closest("[data-imgregen],[data-imgmapa],[data-imgdl],[data-imgdel]");
    if (act){
      const d = act.dataset;
      if (d.imgregen) generarConClaude(d.imgregen);
      else if (d.imgmapa){
        const img = crearMapa(false);
        if (img){ const old = state.images.find(x => x.id === d.imgmapa); img.caption = old ? old.caption : img.caption; replaceImage(d.imgmapa, img); toast("Mapa actualizado."); }
      }
      else if (d.imgdl) descargarImagen(d.imgdl);
      else if (d.imgdel) igQuitar(d.imgdel);
      return;
    }
    const r = t.closest("[data-restore]");
    if (r){ delete state.edited[r.dataset.restore]; refresh(); return; }
    const chip = e.target.closest("[data-saber]");
    if (chip){
      const i = +chip.dataset.saber;
      const sel = [...(state.saberesSel || state.lastAuto)];
      const k = sel.indexOf(i);
      if (k > -1) sel.splice(k, 1); else sel.push(i);
      state.saberesSel = sel.sort((a, b) => a - b);
      refresh();
      return;
    }
    if (e.target.id === "saberes-auto"){ state.saberesSel = null; refresh(); }
  });

  document.querySelectorAll(".modo-bar [data-modo]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.modo === state.modo) return;
    setModo(b.dataset.modo);
    refresh();
  }));
  document.querySelectorAll(".swatch").forEach(b => b.addEventListener("click", () => { setAccent(b.dataset.a); scheduleSave(); }));
  document.querySelectorAll("#m-ajustes [data-font]").forEach(b => b.addEventListener("click", () => { setDocFont(b.dataset.font); scheduleSave(); }));
  document.querySelectorAll(".viewswitch [data-view]").forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));
  $("btn-ver").addEventListener("click", () => {
    if (window.matchMedia("(max-width: 999px)").matches) setView("doc");
    else $("doc").scrollIntoView({behavior:"smooth", block:"start"});
  });
  $("btn-formato").addEventListener("click", copiarFormato);
  $("btn-texto").addEventListener("click", copiarTexto);
  $("dismiss-note").addEventListener("click", () => { state.example = false; $("example-note").hidden = true; scheduleSave(); });
  document.querySelectorAll("[data-ayuda]").forEach(b => b.addEventListener("click", () => abrirDialogo("ayuda")));

  $("btn-nueva").addEventListener("click", e => {
    if (e.isTrusted && priFormulario()) return;
    const eraEjemplo = state.example;
    save();
    const antes = foto(), antesId = state.planId;
    state.planId = nuevoPlanId();
    const nuevoId = state.planId;
    ALL_IDS.forEach(id => { if (!KEEP_ON_NEW.includes(id)) $(id).value = ""; }); cicloAlDia();
    state.edited = {}; state.saberesSel = null; state.example = false; state.images = []; state.recursos = []; state.catAll = false; state.integra = [];
    state.planea = ""; state.plNombre = ""; state.plTema = ""; state.plAll = false; state.ped = {bloom:{}, barreras:[]};
    $("example-note").hidden = true;
    $("img-detalle").value = "";
    $("cat-q").value = "";
    renderGallery();
    refresh();
    setView("form");
    window.scrollTo({top:0});
    toast(eraEjemplo ? "Planificación nueva. Completá la materia, el año y el tema." : "Planificación nueva. La anterior quedó en «Mis planificaciones».", {label:"Deshacer", fn: () => {
      libGuardar(libLeer().filter(x => x.id !== nuevoId));
      state.planId = antesId;
      aplicar(antes);
      toast("Volviste a la planificación anterior.");
    }});
  });
  $("btn-docx").addEventListener("click", descargarWord);
  $("btn-pdf").addEventListener("click", descargarPDF);
  $("btn-proy").addEventListener("click", proyectar);
  $("proy-prev").addEventListener("click", () => moverProy(-1));
  $("proy-next").addEventListener("click", () => moverProy(1));
  $("proy-cerrar").addEventListener("click", cerrarProy);
  $("proy").addEventListener("click", e => { if (e.target.closest(".proy-slide")) moverProy(1); });
  document.addEventListener("keydown", e => {
    if ($("proy").hidden) return;
    if (["ArrowRight", "PageDown", " "].includes(e.key)){ e.preventDefault(); moverProy(1); }
    else if (["ArrowLeft", "PageUp"].includes(e.key)){ e.preventDefault(); moverProy(-1); }
    else if (e.key === "Escape") cerrarProy();
  });
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && !$("proy").hidden) cerrarProy(); });
  document.querySelectorAll("[data-cerrar]").forEach(b => b.addEventListener("click", () => cerrarDialogo(b.dataset.cerrar)));
  ["banco"].forEach(id => {
    $(id).addEventListener("close", () => { $("app").appendChild($("toast")); });
    $(id).addEventListener("click", e => { if (e.target === $(id)) cerrarDialogo(id); });
  });
  $("btn-banco").addEventListener("click", () => abrirBanco("mias"));
  bindBanco();
  $("vista").addEventListener("change", e => { state.vista = e.target.value; guardarPref(); renderExtras(); renderDoc(); });
  $("a-menos").addEventListener("click", () => cambiarZoom(-1));
  $("a-mas").addEventListener("click", () => cambiarZoom(1));
  $("a-contraste").addEventListener("click", () => { state.contraste = !state.contraste; aplicarPref(); guardarPref(); });
  $("btn-lib").addEventListener("click", abrirLib);
  $("lib-cerrar").addEventListener("click", cerrarLib);
  $("lib").addEventListener("close", () => { $("app").appendChild($("toast")); state.libBorrados = {}; });
  $("lib").addEventListener("click", e => {
    if (e.target === $("lib")){ cerrarLib(); return; }
    const t = e.target.closest("button");
    if (!t) return;
    const d = t.dataset;
    if (t.id === "lib-export"){ exportarLib(); return; }
    if (t.id === "lib-import"){ $("lib-file").click(); return; }
    if (d.libAbrir){
      const e2 = libLeer().find(x => x.id === d.libAbrir);
      if (e2){ save(); cargarPlan(e2, e2.id); toast(`Abriste «${tituloPlan(e2.data)}».`); }
      return;
    }
    if (d.libDup){
      save();
      const e2 = libLeer().find(x => x.id === d.libDup);
      if (e2) planEnCiclo(e2, cicloVigente());
      return;
    }
    if (d.libDel){
      const lib = libLeer(), e2 = lib.find(x => x.id === d.libDel);
      if (e2){ state.libBorrados[e2.id] = e2; libGuardar(lib.filter(x => x.id !== e2.id)); renderLib(); }
      return;
    }
    if (d.libUndo){
      const e2 = state.libBorrados[d.libUndo];
      if (e2){ const lib = libLeer(); lib.push(e2); libGuardar(lib); delete state.libBorrados[d.libUndo]; renderLib(); }
    }
  });
  $("lib-file").addEventListener("change", e => { importarLib(e.target.files && e.target.files[0]); e.target.value = ""; });
  $("nov-cerrar").addEventListener("click", () => {
    $("nov").hidden = true;
    try { localStorage.setItem(NOV_KEY, NOVEDADES[0].id || NOVEDADES[0].fecha); } catch (e) { logSilencioso(e); }
  });
  $("pend").addEventListener("click", e => { const b = e.target.closest("[data-goto]"); if (b) irACampo(b.dataset.goto); });
  $("doc").addEventListener("click", e => {
    const b = e.target.closest("[data-goto]");
    if (b && !e.target.closest("a")) irACampo(b.dataset.goto);
  });
  form.addEventListener("toggle", e => { if (e.target.tagName === "DETAILS" && e.target.open) growAll(e.target); }, true);
  let rsz;
  window.addEventListener("resize", () => { clearTimeout(rsz); rsz = setTimeout(() => growAll(), 200); });
}

