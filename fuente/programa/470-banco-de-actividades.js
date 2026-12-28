/* ============================================================
   Versión 66: banco de actividades por espacio curricular y por tema, y perfil en el encabezado
   - Mis actividades (banco): filtro por espacio curricular y opción «Agrupar por tema» (pref bancoAgrupar, activa de entrada).
     Los datos del banco no cambian: se usan los campos materia y tema que ya tenía cada actividad.
   - Computadora: a la derecha del encabezado, tu nombre con sus iniciales; lleva al inicio para cambiarlo.
   ============================================================ */
let lpBancoMat = "";
/* ---------- Mis actividades: una fila por actividad, que se abre para usarla o cambiarla ----------
   Los datos del banco no cambian: id, texto, tema, materia, origen y fecha. Lo que se está escribiendo queda en BC, solo en memoria. */
const BC = {ed:"", tr:null};
const bcTit = x => { const l = String(x.texto).split("\n").map(s => s.replace(/^[-•\s]+/, "").trim()).find(Boolean) || ""; const f = (l.match(/^.{12,}?[.?!:](?=\s|$)/) || [l])[0].replace(/[.:]$/, ""); return /\$/.test(f) ? l : lbCorto(f, 95); };
const bcMats = sel => `<option value="">Sin espacio</option>${MATERIAS.map(m => `<option value="${esc(m[0])}"${m[0] === sel ? " selected" : ""}>${esc(m[1])}</option>`).join("")}`;
function bcCampos(k, x){
  return `<label>La actividad<textarea id="${k}-tx" rows="4">${esc(x.texto || "")}</textarea></label>
    <div class="bc-dos"><label>Tema<input type="text" id="${k}-te" autocomplete="off" value="${esc(x.tema || "")}"></label><label>Espacio curricular<select id="${k}-ma">${bcMats(x.materia)}</select></label></div>`;
}
/* Va a la misma parte de la que salió; si era una rutina, a su momento de la clase */
function bcDest(x){
  const d = destinosBanco(); if (!d.length) return "";
  if (d.includes(RUT.dest["bd-" + x.id])) return RUT.dest["bd-" + x.id];
  const r = [...RUTINAS, ...DINAM, ...IA_ACT].find(r => r.n === x.origen), m = {Inicio:"inicio", Cierre:"cierre"}[x.origen];
  return d.find(k => etiquetaCampo(k) === x.origen) || destinoSugerido(r ? r.m : m || "desarrollo");
}
function bcEsta(x){
  if (state.example) return "";
  const t = norm(x.texto).slice(0, 60), L = destinosBanco().filter(d => norm(val(d)).includes(t)).map(d => `«${etiquetaCampo(d)}»`);
  return L.length ? `Ya está en ${listaNatural(L)}.` : "";
}
function bcFila(x, agr){
  const id = esc(x.id), esta = bcEsta(x), mat = nombreMateria(x.materia), f = x.fecha ? fechaCorta(x.fecha) : "";
  const pie = [agr ? "" : x.tema || "Sin tema", mat, x.origen === "Escrita en el banco" ? "escrita por vos" : x.origen ? `de «${x.origen}»` : "", f].filter(Boolean).join(", ");
  const d = destinosBanco(), sug = bcDest(x);
  const dentro = BC.ed === x.id ? `<div class="bc-form">${bcCampos("bce", x)}<div class="ru-act"><button type="button" class="btn btn-sm btn-primary" data-bcguarda="${id}">Guardar los cambios</button><button type="button" class="linkbtn" data-bcno="${id}">Cancelar</button></div></div>`
    : `<p class="bc-txt">${esc(x.texto)}</p>
    ${d.length ? `<div class="ru-act"><label class="sr-only" for="bd-${id}">Agregar a</label><select id="bd-${id}" class="banco-dest">${d.map(k => `<option value="${k}"${k === sug ? " selected" : ""}>${esc(etiquetaCampo(k))}</option>`).join("")}</select><button type="button" class="btn btn-sm btn-primary" data-bancoadd="${id}">Agregar a la planificación</button></div>` : ""}
    <div class="ru-act"><button type="button" class="btn btn-sm" data-bcver="${id}">Proyectar</button><button type="button" class="linkbtn" data-bced="${id}">Cambiar</button><button type="button" class="linkbtn lib-del" data-bancodel="${id}">Borrar</button></div>`;
  return `<li><details class="tra-abre ru" data-ru="bc-${id}"${RUT.ab["bc-" + x.id] ? " open" : ""}><summary><b class="bc-tit">${esc(bcTit(x))}</b><small>${esc(cap(pie))}${esta ? ` <span class="ru-ya">${esc(esta)}</span>` : ""}</small></summary><div class="tra-mas">${dentro}</div></details></li>`;
}
/* Las actividades de la planificación abierta. Las fórmulas y los resultados van con la actividad que los pide */
function bcDePlan(){
  if (state.example) return [];
  const out = [];
  destinosBanco().filter(d => d !== "ficha").forEach(d => itemsLista(val(d)).map(x => String(x).replace(/^[-•\s]+/, "").trim()).filter(x => x.length > 3).forEach(t => {
    const u = out[out.length - 1];
    if (u && u.d === d && (/^\$[^$]+\$$/.test(t) || /^(Donde [A-Za-zΑ-ω]\S* es |Resultado para controlar|Fórmulas que se escriben)/.test(t))) u.t += "\n- " + t; else out.push({d, mom:etiquetaCampo(d), t});
  }));
  const ya = new Set(bancoLeer().map(x => norm(x.texto)));
  return out.filter(a => !ya.has(norm(a.t)));
}
function bcSumar(L){
  const b = bancoLeer(), n = Date.now().toString(36);
  L.slice().reverse().forEach((x, i) => b.unshift({id:"b" + n + i + Math.random().toString(36).slice(2, 5), fecha:Date.now(), ...x}));
  return bancoGuardar(b);
}
/* El alta se dibuja una sola vez: lo que se está escribiendo no se pierde al filtrar */
function bcAlta(){
  const box = $("banco-alta"); if (!box || box.firstChild) return;
  box.innerHTML = `<li><details class="tra-abre" id="bc-nueva"><summary><b>Escribir una actividad</b><small>Una consigna tuya para usar en otros cursos</small></summary><div class="tra-mas"><div class="bc-form">${bcCampos("bcn", {})}<button type="button" class="btn btn-sm btn-primary" id="banco-add">Guardar en el banco</button></div></div></details></li>
    <li><details class="tra-abre" id="bc-traer"><summary><b>Guardar las de la planificación abierta</b><small id="bc-traer-s"></small></summary><div class="tra-mas" id="bc-traer-c"></div></details></li>`;
}
/* Mientras no se escribió nada, el tema y el espacio son los de la planificación abierta */
function bcPropone(){ if ($("bcn-tx").value.trim() || $("bc-nueva").contains(document.activeElement) && document.activeElement.tagName !== "SUMMARY") return; $("bcn-te").value = rutPlan(); $("bcn-ma").value = valPlan("materia"); }
function bcTraer(){
  const L = bcDePlan(), p = rutPlan(), c = $("bc-traer-c"), moms = [...new Set(L.map(a => a.mom))]; BC.tr = L;
  $("bc-traer-s").textContent = L.length ? `${L.length === 1 ? "Hay una actividad" : `Hay ${L.length} actividades`}${p ? ` de «${lbCorto(p, 50)}»` : ""} sin guardar` : state.example ? "Está abierta la planificación de ejemplo" : destinosBanco().length ? "No hay actividades nuevas para guardar" : "La anual no tiene actividades por clase";
  if (!$("bc-traer").open) { c.innerHTML = ""; return; }
  c.innerHTML = L.length ? `<p class="hint">Marcá las que te sirvieron. Cada una queda por separado.</p>${moms.map(m => `<fieldset class="bc-mom"><legend>${esc(m)}</legend>${L.map((a, i) => a.mom === m ? `<label class="bc-ck"><input type="checkbox" data-bctr="${i}"><span>${esc(a.t.split("\n")[0])}</span></label>` : "").join("")}</fieldset>`).join("")}<button type="button" class="btn btn-sm btn-primary" id="bc-traer-ok">Guardar las marcadas</button>`
    : `<p class="hint">Cuando tu planificación tenga actividades que no estén en el banco, van a aparecer acá.</p>`;
}
function renderBanco(){
  const list = $("banco-list"); if (!list) return;
  bcAlta(); bcPropone(); bcTraer();
  const todo = bancoLeer(), tema = norm(rutPlan()), mat = valPlan("materia");
  const mats = [...new Set(todo.map(x => x.materia).filter(Boolean))].map(m => [m, nombreMateria(m) || m]).sort((a, b) => a[1].localeCompare(b[1], "es"));
  if (lpBancoMat && !mats.some(m => m[0] === lpBancoMat)) lpBancoMat = "";
  $("banco-filtros").hidden = todo.length < 2;
  $("banco-mat").hidden = mats.length < 2;
  $("banco-mat").innerHTML = [["", "Todos los espacios"], ...mats].map(([k, t]) => `<option value="${esc(k)}"${k === lpBancoMat ? " selected" : ""}>${esc(t)}</option>`).join("");
  const agr = leerPref().bancoAgrupar !== false; $("banco-agr").checked = agr;
  const q = norm(val("banco-q")).split(/\s+/).filter(Boolean);
  const b = todo.filter(x => { const t = norm([x.texto, x.tema, nombreMateria(x.materia), x.origen].join(" ")); return (!lpBancoMat || x.materia === lpBancoMat) && q.every(p => t.includes(p)); });
  $("banco-cuenta").textContent = todo.length < 2 ? "" : b.length === todo.length ? `${todo.length} actividades guardadas` : `Se ven ${b.length} de ${todo.length}`;
  if (!b.length){
    list.innerHTML = todo.length ? `<p class="hint">No hay actividades con ese filtro.</p><button type="button" class="btn btn-sm" id="banco-limpiar">Ver todas</button>`
      : `<p class="hint">Todavía no guardaste actividades. Cuando una te salga bien, guardala: el año que viene la tenés a mano para otro curso.</p>`;
    return;
  }
  if (!agr){ list.innerHTML = `<ul class="tra-filas">${b.map(x => bcFila(x)).join("")}</ul>`; return; }
  const G = new Map();
  b.forEach(x => { const t = (x.tema || "").trim(), k = norm(t); if (!G.has(k)) G.set(k, {t, k, xs:[]}); G.get(k).xs.push(x); });
  /* primero el tema de la planificación abierta, después los de su materia */
  const lugar = g => !g.k ? 3 : tema && g.k === tema ? 0 : mat && g.xs.some(x => x.materia === mat) ? 1 : 2;
  list.innerHTML = [...G.values()].sort((a, c) => lugar(a) - lugar(c) || a.t.localeCompare(c.t, "es")).map(g => `<h3 class="ru-g">${esc(g.t ? cap(g.t) : "Sin tema")}</h3><ul class="tra-filas">${g.xs.map(x => bcFila(x, true)).join("")}</ul>`).join("");
}
/* Se proyecta un renglón por vez. El resultado que es para el docente no se muestra */
function bcProyectar(x){
  const P = String(x.texto).split("\n").map(s => s.replace(/^[-•\s]+/, "").trim()).filter(s => s && !/^Resultado para controlar/i.test(s)).map(t => ({t, m:0, q:""}));
  if (!P.length) return;
  clearInterval(RP.tm);
  Object.assign(RP, {id:"", n:x.tema ? cap(x.tema) : "Para hacer hoy", t:"", P, i:0, f:false, img:"", alt:"", va:false, usa:false, resta:0});
  if ($("banco").open) cerrarDialogo("banco");
  pantallaGrande(ruHTML());
}
function bindBanco(){
  const B = document.querySelector('[data-panel="banco:mias"]'), de = id => bancoLeer().find(x => x.id === id);
  $("banco-q").addEventListener("input", renderBanco);
  $("banco-mat").addEventListener("change", e => { lpBancoMat = e.target.value; renderBanco(); });
  $("banco-agr").addEventListener("change", e => { prefSet("bancoAgrupar", e.target.checked); renderBanco(); });
  B.addEventListener("toggle", e => {
    if (e.target.id === "bc-traer") bcTraer();
  }, true);
  B.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    const D = t.dataset;
    if (t.id === "banco-limpiar"){ lpBancoMat = ""; $("banco-q").value = ""; renderBanco(); $("banco-q").focus(); return; }
    if (t.id === "banco-add"){
      const texto = $("bcn-tx").value.trim();
      if (!texto){ toast("Escribí la actividad primero."); $("bcn-tx").focus(); return; }
      if (bancoLeer().some(x => x.texto.trim() === texto)){ toast("Esa actividad ya está en tu banco."); return; }
      if (bcSumar([{texto, tema:$("bcn-te").value.trim(), materia:$("bcn-ma").value, origen:"Escrita en el banco"}])){ $("bcn-tx").value = ""; renderBanco(); $("bcn-tx").focus(); toast("Guardada en tu banco."); }
      return;
    }
    if (t.id === "bc-traer-ok"){
      const S = [...B.querySelectorAll("[data-bctr]:checked")].map(c => BC.tr[+c.dataset.bctr]).filter(Boolean);
      if (!S.length){ toast("Marcá al menos una actividad."); return; }
      if (bcSumar(S.map(a => ({texto:a.t, tema:rutPlan(), materia:valPlan("materia"), origen:a.mom})))){ renderBanco(); $("bc-traer").querySelector("summary").focus(); toast(S.length === 1 ? "Guardada en tu banco." : `Se guardaron ${S.length} actividades.`); }
      return;
    }
    if (D.bancoadd){ const x = de(D.bancoadd); if (x) ruAgregar($("bd-" + x.id).value, x.texto, () => { renderBanco(); ruFoco(`[data-bancoadd="${x.id}"]`); }); return; }
    if (D.bcver){ const x = de(D.bcver); if (x) bcProyectar(x); return; }
    if (D.bced){ BC.ed = D.bced; renderBanco(); $("bce-tx").focus(); return; }
    if (D.bcno){ BC.ed = ""; renderBanco(); ruFoco(`[data-bced="${D.bcno}"]`); return; }
    if (D.bcguarda){
      const texto = $("bce-tx").value.trim(), b = bancoLeer(), x = b.find(y => y.id === D.bcguarda);
      if (!texto){ toast("La actividad no puede quedar vacía. Si no la usás más, borrala."); return; }
      if (!x) return;
      Object.assign(x, {texto, tema:$("bce-te").value.trim(), materia:$("bce-ma").value});
      if (bancoGuardar(b)){ BC.ed = ""; renderBanco(); ruFoco(`[data-bced="${x.id}"]`); toast("Cambios guardados."); }
      return;
    }
    if (D.bancodel){
      const b = bancoLeer(), i = b.findIndex(x => x.id === D.bancodel); if (i < 0) return;
      const [x] = b.splice(i, 1);
      if (!bancoGuardar(b)) return;
      const F = [...B.querySelectorAll("#banco-list summary")], k = F.findIndex(s => s.parentElement.dataset.ru === "bc-" + x.id);
      renderBanco();
      const N = B.querySelectorAll("#banco-list summary"); (N[Math.min(k, N.length - 1)] || $("bc-nueva").querySelector("summary")).focus({preventScroll:true});
      toast("Actividad borrada del banco.", {label:"Deshacer", fn:() => { const c = bancoLeer(); if (!c.some(y => y.id === x.id)){ c.splice(Math.min(i, c.length), 0, x); bancoGuardar(c); } renderBanco(); }});
    }
  });
}
function lpIniciales(n){ return String(n || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join(""); }
function lpPintarPerfil(){
  const tools = document.querySelector(".topbar .tools"); if (!tools) return;
  let p = $("lp-perfil");
  if (!p){
    tools.insertAdjacentHTML("beforeend", `<button type="button" class="lp-perfil" id="lp-perfil"><span class="lp-ini" aria-hidden="true"></span><span class="lp-nom"></span></button>`);
    p = $("lp-perfil");
    p.addEventListener("click", () => {
      if (document.querySelector(".app.nav-desk")) irDesk("inicio");
      try { TD_NOM.abierto = true; renderTuDia(); } catch (e) { logSilencioso(e); }
      const i = $("td-nom-in"); if (i){ i.value = nombreDocente(); i.focus(); i.select(); }
    });
  }
  const n = nombreDocente();
  p.querySelector(".lp-ini").textContent = lpIniciales(n) || "";
  p.querySelector(".lp-ini").classList.toggle("vacio", !n);
  p.querySelector(".lp-nom").textContent = n || "Tu nombre";
  p.setAttribute("aria-label", n ? `Tu perfil: ${n}. Cambiar el nombre` : "Poné tu nombre para que Lapacho te salude");
}
function init76(){
  try {
    lpPintarPerfil();
    /* el nombre se guarda desde «Tu día»: al enviarlo, se actualiza el encabezado */
    const alNombre = () => setTimeout(() => { const antes = $("lp-perfil") && $("lp-perfil").querySelector(".lp-nom").textContent; lpPintarPerfil(); const ahora = nombreDocente() || "Tu nombre"; if (antes !== ahora && document.querySelector(".app.nav-desk") && document.querySelector('.app[data-dsec="inicio"]')) renderPanel(); }, 50);
    document.addEventListener("submit", alNombre, true);
    document.addEventListener("click", e => { if (e.target.closest("[data-tdnom]")) alNombre(); });
  } catch (e) { registrarError("init76", e, "aviso"); }
}

/* ============================================================
   Versión 67: un ícono para cada parte y dibujos en los estados vacíos
   - Íconos propios (SVG en línea, trazo de 1,8, color del texto), sin librerías ni archivos externos.
   - Se aplican a: herramientas del menú lateral, la hoja «Más» del celular, los menús «Más herramientas» y «Más»
     del documento, los grupos de esos menús y las secciones del formulario.
   - Estados vacíos (.lib-empty) y búsquedas sin resultados (.lib-vacio) con un dibujo chico de Lapacho.
   - Un observador agrega los íconos cuando una parte se vuelve a dibujar; marca con .con-ic para no repetir.
   ============================================================ */
const LP_ICS = {
  nueva:'<path d="M12 5v14M5 12h14"/>',
  lib:'<path d="M4 5.5h6l2 2h8v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>',
  curso:'<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><path d="M16 5.5a3 3 0 0 1 0 5.6M18 14.6c1.4.7 2.3 2.1 2.6 4.4"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M10 9.2a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9"/><path d="M12 13.6v.1"/>',
  camara:'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>',
  play:'<circle cx="12" cy="12" r="8.5"/><path d="M10 8.8v6.4l5-3.2z"/>',
  nota:'<path d="M5 4h14v10l-5 6H5z"/><path d="M14 20v-6h5"/><path d="M8.5 9h7M8.5 12h4"/>',
  libro:'<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5v13"/>',
  capas:'<path d="M12 4 3 8.5l9 4.5 9-4.5z"/><path d="m3 12.5 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  biblio:'<path d="M5 4.5h4v15H5zM10 4.5h4v15h-4zM15.5 5l3.6 1-3.4 14-3.5-1"/>',
  pregunta:'<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5v4h4"/><path d="M10.2 11a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9"/><path d="M12.2 17v.1"/>',
  idea:'<path d="M9 17.5h6M10 20.5h4"/><path d="M12 3.5a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.3v1.9h6v-1.9c0-.5.2-1 .6-1.3A6 6 0 0 0 12 3.5z"/>',
  ciclo:'<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.7L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
  ia:'<path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  revisar:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path d="m7.8 10.6 2 2 3.6-3.8"/>',
  frasco:'<path d="M9.5 3.5h5M10.5 3.5v5.2L5 18.2a1.5 1.5 0 0 0 1.3 2.3h11.4a1.5 1.5 0 0 0 1.3-2.3l-5.5-9.5V3.5"/><path d="M7.5 14.5h9"/>',
  atril:'<path d="M4 4.5h16v10H4z"/><path d="M12 14.5v3M8 21l4-3.5 4 3.5"/><path d="M8 11l2.5-2.5 2 2 3.5-3.5"/>',
  dialogo:'<path d="M4 5h11v8H8l-4 3z"/><path d="M15 9h5v8l-3-2.5h-6.5V13"/>',
  balanza:'<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/><path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
  calx:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="m9.5 12.5 5 5M14.5 12.5l-5 5"/>',
  pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  bandera:'<path d="M5 21V4"/><path d="M5 4.5h12l-2 3.5 2 3.5H5"/>',
  acta:'<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4"/><path d="M9 12h6M9 15.5h6M9 8.5h2.5"/>',
  entrega:'<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 13l2 2 4-4"/>',
  ppi:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.6-3.6 3.2-5.5 6.5-5.5 1.6 0 3 .4 4.1 1.2"/><path d="M18 14v6M15 17h6"/>',
  maletin:'<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17"/>',
  birrete:'<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.5 1.6 3.4 2.5 5.5 2.5s4-.9 5.5-2.5V11"/><path d="M21.5 9v5"/>',
  credencial:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.5-1.5 1.6-2.3 3-2.3s2.5.8 3 2.3"/><path d="M14 10h4.5M14 13.5h3"/>',
  sello:'<path d="M9.5 4.5h5l-1 6h-3z"/><path d="M5 14.5c0-2 1.5-4 4-4h6c2.5 0 4 2 4 4v1.5H5z"/><path d="M4.5 19.5h15"/>',
  sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
  archivo:'<rect x="3" y="4.5" width="18" height="4.5" rx="1"/><path d="M4.5 9v10a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V9"/><path d="M10 13h4"/>',
  colectivo:'<rect x="5" y="3.5" width="14" height="14" rx="2.5"/><path d="M5 10h14M9 20.5v-3M15 20.5v-3"/><circle cx="8.5" cy="14" r=".9"/><circle cx="15.5" cy="14" r=".9"/>',
  recorrido:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18h6a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6h6"/>',
  devol:'<path d="M4 5h16v11H9l-5 4z"/><path d="m8.5 10.5 2.2 2.2 4.8-4.8"/>',
  portapapeles:'<rect x="5.5" y="4.5" width="13" height="16" rx="2"/><path d="M9 4.5V3h6v1.5"/><path d="M9 10h6M9 13.5h6M9 17h3.5"/>',
  texto:'<path d="M4 6h16M4 10h16M4 14h11M4 18h8"/>',
  impresora:'<path d="M7 8V3.5h10V8"/><rect x="3.5" y="8" width="17" height="8" rx="2"/><path d="M7 13.5h10v7H7z"/>',
  qr:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM14 20h1M20 14v1"/>',
  suplente:'<circle cx="8" cy="8" r="3"/><path d="M3 19c.5-3 2.5-4.5 5-4.5"/><path d="M14 9h7m-2.5-2.5L21 9l-2.5 2.5"/><path d="M20 16h-7m2.5 2.5L13 16l2.5-2.5"/>',
  pizarron:'<rect x="3" y="4.5" width="18" height="12" rx="1.5"/><path d="M8 20.5l2-4M16 20.5l-2-4"/><path d="M7 9h6M7 12h4"/>',
  hoja:'<path d="M6.5 3.5h7.5l4 4v13h-11.5z"/><path d="M14 3.5v4h4"/><path d="M9.5 17h5"/>',
  compartir:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  lapiz:'<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"/><path d="M14 7l3.5 3.5"/>',
  estrella:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
  escudo:'<path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6z"/>',
  ajustes:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  escuela:'<path d="M3 20.5h18M5 20.5V10l7-5 7 5v10.5"/><path d="M10 20.5v-5h4v5"/><path d="M12 8.5v.1"/>',
  cohete:'<path d="M14.5 4.5c2.5-1 4.5-1 5.5-1 0 1 0 3-1 5.5l-6 6-4.5-4.5z"/><path d="M8.5 10.5 5 10l-2 2.5 4 1M13.5 15.5l.5 3.5-2.5 2-1-4"/><circle cx="15.5" cy="8.5" r="1.3"/>',
  diana:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  lista:'<circle cx="5.5" cy="6.5" r="1.5"/><circle cx="5.5" cy="12" r="1.5"/><circle cx="5.5" cy="17.5" r="1.5"/><path d="M10 6.5h10M10 12h10M10 17.5h10"/>',
  calendario:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M7.5 13.5h3M13.5 13.5h3M7.5 17h3"/>',
  fases:'<path d="M3 12h18"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 6.5v3.5M18 6.5v3.5M12 14v3.5"/>',
  evaluar:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="m8 12.5 2.8 2.8L16.5 9"/>',
  imagen:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 18 5.5-5 4 3.5 2.5-2 4.5 3.5"/>',
  diversidad:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 19c.5-3 2.6-4.8 5.5-4.8s5 1.8 5.5 4.8"/><path d="M14.5 14.6c.7-.4 1.6-.6 2.5-.6 2.4 0 4.1 1.5 4.5 4"/>',
  enlace:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  instrumentos:'<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 4.5V3h6v1.5"/><path d="m8.5 10 1 1 2-2M13.5 10.5H16M8.5 15l1 1 2-2M13.5 15.5H16"/>',
  ficha:'<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4"/><path d="M9 11.5h6M9 14.5h6M9 17.5h4"/>',
  globo:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.3 3.5 5.2 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.2-3.5-8.5s1.2-6.2 3.5-8.5z"/>',
  cuaderno:'<path d="M5 3.5h11a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2z"/><path d="M5 18.5a2 2 0 0 1 2-2h11"/><path d="M9 8h5M9 11h3"/>',
  diseno:'<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9h17M9.5 9v11"/>',
  ayuda:'<circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3 2.2c-.5.2-.8.6-.8 1.1v.6"/><path d="M12 16.4v.1"/>'
};
/* qué ícono lleva cada herramienta (por el id de su botón) */
const LP_IC_ID = {
  "btn-nueva":"nueva", "btn-lib":"lib", "btn-curso":"curso", "btn-contame":"chat", "btn-fotoia":"camara", "btn-repaso":"play",
  "btn-ausencia":"nota", "btn-libreto":"libro", "btn-banco":"capas", "btn-biblio":"biblio", "btn-preg":"pregunta", "btn-rutinas":"idea",
  "btn-dinam":"ciclo", "btn-ia":"ia", "btn-coher":"revisar", "btn-feria":"frasco", "btn-muestra":"atril", "btn-conv":"dialogo",
  "btn-derechos":"balanza", "btn-diasesc":"calx", "btn-salidas":"pin", "btn-actos":"bandera", "btn-actas":"acta", "btn-entregas":"entrega",
  "btn-ppi":"ppi", "btn-cargos":"maletin", "btn-capac":"birrete", "btn-legajo":"credencial", "btn-tramites":"sello", "btn-licalc":"sol",
  "btn-carpeta":"archivo", "btn-cole":"colectivo", "btn-lineas":"recorrido", "btn-devol":"devol", "btn-formato":"portapapeles",
  "btn-texto":"texto", "btn-imprimir":"impresora", "btn-qr":"qr", "btn-suplente":"suplente", "btn-sintec":"pizarron", "btn-a4m":"hoja",
  "btn-compartir":"compartir", "btn-ayuda":"ayuda"
};
/* grupos de los menús y secciones del formulario, por su título */
const LP_IC_TXT = [
  [/^preparar/, "lapiz"], [/^en el aula/, "pizarron"], [/^proyectos/, "estrella"], [/^gestion/, "escudo"], [/^ajustes/, "ajustes"],
  [/^tu carrera|^carrera/, "maletin"], [/^para la clase/, "lapiz"], [/^datos generales/, "escuela"], [/^tema y contenidos/, "libro"],
  [/^el proyecto/, "cohete"], [/^nap/, "diana"], [/^secuencia didactica/, "lista"], [/^clases de la secuencia/, "calendario"],
  [/^fases/, "fases"], [/^organizacion anual/, "calendario"], [/^evaluacion/, "evaluar"], [/^recursos/, "biblio"],
  [/^capacidades/, "estrella"], [/^imagenes/, "imagen"], [/^atencion a la diversidad/, "diversidad"], [/^trabajo integrado/, "enlace"],
  [/^instrumentos/, "instrumentos"], [/^ficha/, "ficha"], [/^ejes/, "globo"], [/^registro/, "cuaderno"], [/^formato/, "diseno"]
];
const lpSvg = (k, cls) => LP_ICS[k] ? `<svg class="${cls || "lp-ic"}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${LP_ICS[k]}</svg>` : "";
function lpIcPorTexto(t){ const n = norm(String(t || "").trim()); const m = LP_IC_TXT.find(([re]) => re.test(n)); return m ? m[1] : ""; }

/* Dibujos para estados vacíos: una carpeta con una rama de lapacho, y una lupa */
function lpFlor(x, y, r){
  return `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="${-r}" rx="${r * 0.62}" ry="${r}" transform="rotate(${a})" fill="var(--lapacho,#b83c74)" opacity=".85"/>`).join("")}<circle r="${r * 0.42}" fill="#f6d36b"/></g>`;
}
const LP_ILUS = {
  carpeta:() => `<svg class="lp-ilus" viewBox="0 0 140 96" aria-hidden="true" focusable="false"><path d="M16 34h32l8 8h66v40a5 5 0 0 1-5 5H21a5 5 0 0 1-5-5z" fill="var(--accent-soft)" stroke="var(--acc-verde,var(--accent))" stroke-width="2"/><path d="M40 26h44l12 12v14H40z" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><path d="M48 38h28M48 45h20" stroke="var(--muted)" stroke-width="2" stroke-linecap="round"/><path d="M16 50h106" stroke="var(--acc-verde,var(--accent))" stroke-width="2" opacity=".5"/><path d="M96 30c8-10 16-16 30-20" fill="none" stroke="var(--acc-verde,var(--accent))" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>${lpFlor(112, 15, 4.5)}${lpFlor(126, 9, 3.6)}${lpFlor(102, 24, 3.4)}</svg>`,
  lupa:() => `<svg class="lp-ilus" viewBox="0 0 140 96" aria-hidden="true" focusable="false"><circle cx="62" cy="44" r="24" fill="var(--accent-soft)" stroke="var(--acc-verde,var(--accent))" stroke-width="2.4"/><path d="m80 62 18 18" stroke="var(--acc-verde,var(--accent))" stroke-width="6" stroke-linecap="round"/><path d="M52 44h20" stroke="var(--muted)" stroke-width="2.4" stroke-linecap="round"/>${lpFlor(104, 22, 4)}${lpFlor(116, 32, 3.2)}</svg>`
};

function lpIconizarV72(raiz){
  const R = raiz || document;
  try {
    /* herramientas: menú lateral, hoja del celular y menús desplegables */
    R.querySelectorAll("#sidenav .sn-i[data-proxy]:not(.con-ic), .hoja-i[data-proxy]:not(.con-ic), .menu-pop [role='menuitem'][id]:not(.con-ic)").forEach(b => {
      b.classList.add("con-ic");
      if (b.closest(".hoja-top")) return;
      if (b.querySelector(":scope > svg")) return;
      const k = LP_IC_ID[b.dataset.proxy || b.id]; if (!k) return;
      b.insertAdjacentHTML("afterbegin", lpSvg(k, "lp-ic" + (b.matches(".hoja-i, .menu-pop [role='menuitem']") ? " lp-ic-c" : "")));
      b.classList.add("tiene-ic");
    });
    /* grupos de los menús */
    R.querySelectorAll("#sidenav .sn-d > summary:not(.con-ic), .hoja-d > summary:not(.con-ic), .menu-pop .menu-g:not(.con-ic)").forEach(s => {
      s.classList.add("con-ic");
      if (s.querySelector("svg:not(.chev)") && !s.matches(".hoja-d > summary")) return;
      const nom = s.querySelector(".hoja-dn") || s;
      const k = lpIcPorTexto(nom.textContent); if (!k) return;
      if (s.querySelector(".lp-ic")) return;
      nom.insertAdjacentHTML("afterbegin", lpSvg(k, "lp-ic lp-ic-g"));
    });
    /* secciones del formulario */
    R.querySelectorAll("#form-secs details.sec > summary:not(.con-ic)").forEach(s => {
      s.classList.add("con-ic");
      const t = s.querySelector(".sec-t"), k = t && lpIcPorTexto(t.textContent); if (!k) return;
      s.insertAdjacentHTML("afterbegin", `<span class="sec-ic">${lpSvg(k)}</span>`);
    });
    /* estados vacíos */
    R.querySelectorAll(".lib-empty:not(.con-il), .lib-vacio:not(.con-il)").forEach(e => {
      e.classList.add("con-il");
      e.insertAdjacentHTML("afterbegin", e.classList.contains("lib-vacio") ? LP_ILUS.lupa() : LP_ILUS.carpeta());
    });
  } catch (e) { registrarError("lpIconizar", e, "aviso"); }
}
function init77(){
  try {
    lpIconizar(document);
    let pend = 0; const donde = new Set();
    /* se revisan solo las partes que cambiaron, no toda la página (versión 212) */
    new MutationObserver(L => {
      L.forEach(m => { 
        if (!m.addedNodes.length) return;
        const t = m.target, s = t.closest("summary");
        if (s) donde.add(s.parentElement || s);
        else if (t === document.body) m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.firstElementChild) donde.add(n); });
        else donde.add(t);
      });
      if (pend || !donde.size) return;
      pend = requestAnimationFrame(() => {
        pend = 0; const T = [...donde].filter(x => x.isConnected); donde.clear();
        const R = T.filter(x => !T.some(y => y !== x && y.contains(x)));
        if (R.length > 12) lpIconizar(document); else R.forEach(lpIconizar);
      });
    })
      .observe(document.body, {childList:true, subtree:true});
  } catch (e) { registrarError("init77", e, "aviso"); }
}

/* ============================================================
   Versión 68: gráficos con los datos del docente
   - Mi curso: pestaña «Gráficos» con cuatro números (asistencia, promedio, aprobados, señales de riesgo) y cuatro gráficos:
     asistencia por clase, promedio de cada evaluación, cómo están los promedios y quiénes faltan más.
   - Mis planificaciones: barra con cuántas hay en borrador, listas y entregadas.
   - Inicio (computadora): el mismo resumen y la asistencia de las últimas clases del curso elegido.
   Todo se dibuja en SVG propio, sin librerías; cada gráfico tiene «Ver los datos» con la tabla, para leerlo sin mirar el dibujo.
   Los datos salen de lo que ya está guardado: no se agrega ni se cambia nada en el almacenamiento.
   ============================================================ */
const LP_GRAF = new Map();
let lpGrafRO = null;
const lpFmt = (x, d) => x == null || isNaN(x) ? "" : String(Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).replace(".", ",");
const lpFechaCorta = iso => { const [y, m, d] = String(iso || "").split("-"); return d ? `${+d}/${+m}` : iso; };
function lpTablaDatos(cab, filas){
  return `<details class="gr-datos"><summary>Ver los datos</summary><div class="gr-tw"><table><thead><tr>${cab.map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${filas.map(f => `<tr>${f.map((v, i) => i ? `<td>${esc(v)}</td>` : `<th scope="row">${esc(v)}</th>`).join("")}</tr>`).join("")}</tbody></table></div></details>`;
}
/* columna con la punta redondeada (4 px) y la base recta */
function lpCol(x, y, w, h){
  if (h <= 0) return "";
  const r = Math.min(4, w / 2, h);
  return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`;
}
function lpBarraH(x, y, w, h){
  if (w <= 0) return "";
  const r = Math.min(4, h / 2, w);
  return `M${x} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x}Z`;
}
/* Gráfico de columnas. o = {datos:[{et, v, tip}], min, max, ticks:[...], ref:{v, et}, fmt, resaltarUltima, alto, resumen} */
function lpDibujarColumnas(el, o){
  const W = Math.max(260, Math.floor(el.clientWidth || 600)), H = o.alto || 190;
  const largo = Math.max(1, ...(o.ticks || []).map(t => String(o.fmt ? o.fmt(t) : t).length));
  const ml = 12 + largo * 7, mr = 10, mt = o.ref ? 26 : 18, mb = 30, pw = W - ml - mr, ph = H - mt - mb;
  const n = o.datos.length, min = o.min || 0, max = o.max;
  const yv = v => mt + ph - (Math.max(min, Math.min(max, v)) - min) / (max - min) * ph;
  const banda = pw / Math.max(1, n), bw = Math.max(4, Math.min(24, banda - 2));
  const cada = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(pw / 46))));
  let s = `<svg class="gr-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.resumen || "")}">`;
  (o.ticks || []).forEach(t => { const y = yv(t); s += `<line class="gr-grid" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/><text class="gr-eje" x="${ml - 6}" y="${y + 4}" text-anchor="end">${esc(o.fmt ? o.fmt(t) : t)}</text>`; });
  s += `<line class="gr-base" x1="${ml}" x2="${W - mr}" y1="${mt + ph}" y2="${mt + ph}"/>`;
  o.datos.forEach((d, i) => {
    const cx = ml + banda * i + banda / 2, x = cx - bw / 2, y = yv(d.v), h = mt + ph - y;
    s += `<g class="gr-m${o.resaltarUltima && i === n - 1 ? " ult" : ""}"><title>${esc(d.tip || `${d.et}: ${d.v}`)}</title><rect class="gr-hit" x="${ml + banda * i}" y="${mt}" width="${banda}" height="${ph}"/>${d.v != null ? `<path class="gr-col" d="${lpCol(x, y, bw, h)}"/>` : ""}</g>`;
    if (i % cada === 0 || i === n - 1) s += `<text class="gr-eje" x="${cx}" y="${H - 10}" text-anchor="middle">${esc(d.et)}</text>`;
  });
  /* la línea de referencia lleva su clave arriba, fuera del área de las barras, para que no se encime */
  if (o.ref){ const y = yv(o.ref.v); s += `<line class="gr-ref" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/>`; if (o.ref.et) s += `<line class="gr-ref" x1="${W - mr - 150}" x2="${W - mr - 134}" y1="7" y2="7"/><text class="gr-ref-t" x="${W - mr - 128}" y="11">${esc(o.ref.et)}</text>`; }
  if (o.resaltarUltima && n){ const d = o.datos[n - 1]; if (d.v != null){ const cx = ml + banda * (n - 1) + banda / 2; s += `<text class="gr-val" x="${Math.min(cx, W - mr - 14)}" y="${Math.max(12, yv(d.v) - 6)}" text-anchor="middle">${esc(o.fmt ? o.fmt(d.v) : d.v)}</text>`; } }
  el.innerHTML = s + `</svg>`;
}
/* Barras horizontales. o = {datos:[{et, v, tip}], max, ref:{v, et}, fmt, resumen} */
function lpDibujarBarrasH(el, o){
  const W = Math.max(260, Math.floor(el.clientWidth || 600)), fila = 30, mt = 6, mb = 8, n = o.datos.length, H = mt + mb + fila * n;
  const etW = Math.min(180, Math.max(90, Math.floor(W * 0.42))), mr = 46, pw = W - etW - mr;
  const xv = v => etW + Math.max(0, Math.min(o.max, v)) / o.max * pw;
  let s = `<svg class="gr-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.resumen || "")}">`;
  o.datos.forEach((d, i) => {
    const y = mt + i * fila, bh = 16, by = y + (fila - bh) / 2;
    const et = d.et.length > 24 ? d.et.slice(0, 23) + "…" : d.et;
    s += `<g class="gr-m"><title>${esc(d.tip || `${d.et}: ${d.v}`)}</title><rect class="gr-hit" x="0" y="${y}" width="${W}" height="${fila}"/><text class="gr-et" x="${etW - 8}" y="${y + fila / 2 + 4}" text-anchor="end">${esc(et)}</text><path class="gr-col" d="${lpBarraH(etW, by, xv(d.v) - etW, bh)}"/><text class="gr-val" x="${xv(d.v) + 6}" y="${y + fila / 2 + 4}">${esc(o.fmt ? o.fmt(d.v) : d.v)}</text></g>`;
  });
  s += `<line class="gr-base" x1="${etW}" x2="${etW}" y1="${mt}" y2="${H - mb}"/>`;
  if (o.ref){ const x = xv(o.ref.v); s += `<line class="gr-ref" x1="${x}" x2="${x}" y1="${mt}" y2="${H - mb}"/>`; }
  el.innerHTML = s + `</svg>`;
  el.querySelectorAll(".gr-et").forEach((x, i) => { let t = o.datos[i] ? o.datos[i].et : ""; while (t.length > 4 && x.getComputedTextLength && x.getComputedTextLength() > etW - 10){ t = t.slice(0, -1).trimEnd(); x.textContent = t + "…"; } });
}
function lpGrafPintar(el){
  const o = LP_GRAF.get(el.dataset.grafId); if (!o) return;
  try { (o.tipo === "h" ? lpDibujarBarrasH : lpDibujarColumnas)(el, o); } catch (e) { registrarError("lpGrafPintar", e, "aviso"); }
}
/* deja un lugar para el gráfico y lo dibuja cuando ya tiene ancho; se vuelve a dibujar si cambia el tamaño */
let lpGrafN = 0;
function lpGrafLugar(o){ const id = "g" + (++lpGrafN); LP_GRAF.set(id, o); return `<div class="gr-lienzo" data-graf-id="${esc(id)}" style="min-height:${o.tipo === "h" ? 30 * o.datos.length + 14 : (o.alto || 190)}px"></div>`; }
function lpGrafActivar(raiz){
  (raiz || document).querySelectorAll(".gr-lienzo[data-graf-id]:not(.listo)").forEach(el => {
    el.classList.add("listo");
    lpGrafPintar(el);
    if (window.ResizeObserver){
      if (!lpGrafRO) lpGrafRO = new ResizeObserver(es => es.forEach(en => { const t = en.target; const w = Math.floor(en.contentRect.width); if (t.dataset.w != w){ t.dataset.w = w; lpGrafPintar(t); } }));
      el.dataset.w = Math.floor(el.clientWidth); lpGrafRO.observe(el);
    }
  });
  /* limpia los datos de gráficos que ya no están en pantalla */
  if (LP_GRAF.size > 60) [...LP_GRAF.keys()].forEach(k => { if (!document.querySelector(`[data-graf-id="${k}"]`)) LP_GRAF.delete(k); });
}
function lpFigura(t, sub, lugar, tabla){ return `<figure class="gr-fig"><figcaption><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</figcaption>${lugar}${tabla || ""}</figure>`; }

/* ---------- Mi curso: pestaña «Gráficos» ---------- */
let lpGrafPer = null;
/* Versión 265: cada cuadrado es un estudiante y cada evaluación muestra todas sus notas. lpGrafPer es el período elegido, solo en memoria. */
const grfProm = (c, aid, p) => p != null ? notaEfectiva(c, aid, p) ?? promPeriodo(c, aid, p) : (L => L.length ? L.reduce((s, x) => s + x, 0) / L.length : null)((c.periodos || []).map((_, k) => grfProm(c, aid, k)).filter(x => x != null));
function grfClases(c, p){
  const al = alumnosActivos(c);
  return Object.keys(c.asis || {}).filter(f => p == null || periodoDe(c, f) === p).sort().map(f => { const tom = asqMarcas(c, f), pres = tom ? asqVino(c, f) : 0; return {f, tom, pres, pct:tom ? pres / tom * 100 : null}; }).filter(x => x.tom && al.length);
}
/* Los días de la semana con diferencia: hacen falta tres clases de cada uno */
function grfDias(cl){
  const D = new Map(); cl.forEach(x => { const k = fechaDe(x.f).getDay(), v = D.get(k) || []; v.push(x.pct); D.set(k, v); });
  const M = [...D].filter(([, v]) => v.length >= 3).map(([k, v]) => ({k, m:v.reduce((s, x) => s + x, 0) / v.length})).sort((a, b) => a.m - b.m), pl = k => DIAS_SEM[k].replace(/([^s])$/, "$1s");
  return M.length > 1 && M[M.length - 1].m - M[0].m >= 5 ? ` Los ${pl(M[0].k)} viene menos gente (${lpFmt(M[0].m)} %) que los ${pl(M[M.length - 1].k)} (${lpFmt(M[M.length - 1].m)} %).` : "";
}
const grfFig = (t, sub, cuerpo, tabla, k) => `<figure class="grf-f${k ? ` ${k}` : ""}"><figcaption><h3>${esc(t)}</h3>${sub ? `<p>${esc(sub)}</p>` : ""}</figcaption>${cuerpo}${tabla || ""}</figure>`;
const grfVacio = (t, x, tab, b) => grfFig(t, x, `<div class="cur-bar"><button type="button" class="btn btn-sm" data-act="grf-ir" data-t="${tab}">${b}</button></div>`);
function grfNotas(c, N, ap, mx){
  const paso = mx > 20 ? Math.ceil(mx / 10) : 1, nB = Math.ceil(mx / paso), B = Array.from({length:nB}, (_, i) => ({et:paso === 1 ? String(i + 1) : String(i * paso + (i ? 1 : 0)), L:[]}));
  N.forEach(x => B[Math.min(nB - 1, Math.max(0, paso === 1 ? Math.floor(x) - 1 : Math.ceil(x / paso) - 1))].L.push(x)); B.forEach(b => b.L.sort((x, y) => x - y));
  const max = Math.max(...B.map(b => b.L.length)), si = N.filter(x => x >= ap).length, no = N.length - si;
  const O = N.slice().sort((a, b) => b - a), med = O[Math.ceil(O.length / 2) - 1];
  return grfFig(N.length > 1 ? `La mitad del curso tiene ${lpFmt(med, 1)} o más` : "Los promedios", `Cada cuadrado es un estudiante, ubicado según su promedio${paso === 1 ? ". En la columna del 5 están de 5 a 5,99" : ""}.`,
    `<div class="grf-n${max > 16 ? " mini" : max > 9 ? " chico" : ""}" role="img" aria-label="${esc(`Promedios: ${B.filter(b => b.L.length).map(b => `${b.L.length} en ${b.et}`).join(", ")}. Aprueban ${si} de ${N.length}.`)}">${B.map(b => `<div><span class="grf-k">${b.L.length || ""}</span>${b.L.map(x => `<i${x < ap ? ' class="no"' : ""}></i>`).reverse().join("")}<b>${b.et}</b></div>`).join("")}</div><p class="grf-ley" aria-hidden="true"><i></i> Aprueba <i class="no"></i> Por debajo de ${fmtN(ap)}</p>`,
    lpTablaDatos(["Promedio", "Estudiantes"], B.map((b, i) => [paso === 1 ? b.et : `${i * paso + (i ? 1 : 0)} a ${Math.min(mx, (i + 1) * paso)}`, String(b.L.length)])), "grf-ancha");
}
function grfEvals(c, V, ap, mx){
  const X = v => ((Math.max(1, Math.min(mx, v)) - 1) / (mx - 1) * 100).toFixed(1), O = V.slice().sort((a, b) => a.prom - b.prom), d = O.length > 1 && O[O.length - 1].prom - O[0].prom >= mx * 0.05, no = x => x.e.t || "Evaluación";
  return grfFig(d ? `La más difícil fue «${no(O[0])}»` : V.length === 1 ? `${no(V[0])}: promedio ${lpFmt(V[0].prom, 1)}` : "Las evaluaciones dieron parecido", "Cada círculo es una nota; el más grande junta varias iguales. La raya vertical es el promedio del curso.",
    `<ul class="grf-e" style="--ap:${X(ap)}%">${V.map(x => { const G = new Map(); x.ns.forEach(v => G.set(v, (G.get(v) || 0) + 1)); const si = x.ns.filter(v => v >= ap).length;
      return `<li><button type="button" class="linkbtn" data-act="grf-ev" data-eid="${esc(x.e.id)}">${esc(no(x))}</button><span class="grf-d">${esc(`Promedio ${lpFmt(x.prom, 1)}. ${si === 1 ? "Aprobó" : "Aprobaron"} ${si} de ${x.ns.length}.`)}</span><div class="grf-r" aria-hidden="true">${[...G].map(([v, n]) => `<i class="${v < ap ? "no" : ""}" style="left:${X(v)}%;--d:${Math.min(26, Math.round(11 + 4 * Math.sqrt(n - 1)))}px"></i>`).join("")}<b style="left:${X(x.prom)}%"></b></div></li>`; }).join("")}</ul><div class="grf-x" aria-hidden="true"><span>1</span><span class="ap" style="left:${X(ap)}%">${fmtN(ap)}</span><span>${lpFmt(mx)}</span></div>`,
    lpTablaDatos(["Evaluación", "Fecha", "Notas", "Promedio", "Aprobaron"], V.map(x => [no(x), x.e.f ? lpFechaCorta(x.e.f) : "", String(x.ns.length), lpFmt(x.prom, 2), String(x.ns.filter(v => v >= ap).length)])));
}
function grfAsis(cl, media){
  const U = cl.slice(-24), m = U.reduce((a, b) => b.pct < a.pct ? b : a);
  return grfFig(`A cada clase viene el ${lpFmt(media)} %`, `${m.pct < media - 5 ? `La clase con menos gente fue la del ${agFechaL(m.f)}: ${m.pres} de ${m.tom}.` : "No hay clases con muchas más faltas que las demás."}${grfDias(cl)}${cl.length > U.length ? ` Se ven las últimas ${U.length} clases.` : ""}`,
    lpGrafLugar({datos:U.map(x => ({et:lpFechaCorta(x.f), v:x.pct, tip:`${lpFechaCorta(x.f)}: ${lpFmt(x.pct)} % (${x.pres} de ${x.tom})`})), min:0, max:100, ticks:[0, 50, 100], fmt:t => lpFmt(t) + " %", resaltarUltima:true, alto:210,
      resumen:`Asistencia por clase: media ${lpFmt(media)} %, última clase ${lpFmt(U[U.length - 1].pct)} %.`}),
    lpTablaDatos(["Clase", "Presentes", "Porcentaje"], cl.map(x => [lpFechaCorta(x.f), `${x.pres} de ${x.tom}`, `${lpFmt(x.pct)} %`])));
}
function grfFaltas(F, lim){
  const pasa = F.filter(x => x.r.pct >= lim).length, max = Math.max(lim + 10, F[0].r.pct), V = F.slice(0, 8);
  return grfFig(pasa ? `${pasa === 1 ? "1 estudiante llega" : `${pasa} estudiantes llegan`} al ${lpFmt(lim)} % de faltas` : `Nadie llega al ${lpFmt(lim)} % de faltas`, "Una tarde o un retiro cuentan como media falta. La raya marca el límite del curso. Tocá un nombre para abrir su ficha.",
    `<ul class="grf-h" style="--li:${(lim / max * 100).toFixed(1)}%">${V.map(x => `<li><button type="button" class="linkbtn" data-estf="${esc(x.a.id)}">${esc(x.a.n)}</button><span>${x.r.pct} %</span><div aria-hidden="true"><i class="${x.r.pct >= lim ? "no" : ""}" style="width:${(x.r.pct / max * 100).toFixed(1)}%"></i></div></li>`).join("")}</ul>${F.length > V.length ? `<p class="hint">Y ${F.length - V.length} más con alguna falta: están en los datos.</p>` : ""}`,
    lpTablaDatos(["Estudiante", "Faltas", "Clases", "Porcentaje"], F.map(x => [x.a.n, lpFmt(x.r.faltas, 1), String(x.r.clases), `${x.r.pct} %`])));
}
function grfPeriodos(c, ap){
  const al = alumnosActivos(c), F = (c.periodos || []).map((_, k) => { const cl = grfClases(c, k), N = al.map(a => grfProm(c, a.id, k)).filter(x => x != null); return {k, as:cl.length ? cl.reduce((s, x) => s + x.pct, 0) / cl.length : null, n:N.length, pr:N.length ? N.reduce((s, x) => s + x, 0) / N.length : null, si:N.filter(x => x >= ap).length}; }).filter(x => x.as != null || x.n);
  if (F.length < 2) return "";
  const A = F.filter(x => x.pr != null), d = A.length > 1 ? A[A.length - 1].pr - A[A.length - 2].pr : 0;
  return grfFig(A.length < 2 ? "Período por período" : Math.abs(d) < 0.1 ? "El promedio se mantuvo" : `El promedio ${d > 0 ? "subió" : "bajó"} de ${lpFmt(A[A.length - 2].pr, 1)} a ${lpFmt(A[A.length - 1].pr, 1)}`, "", `<table class="grf-p"><thead><tr><th scope="col">Período</th><th scope="col">Asistencia</th><th scope="col">Promedio</th><th scope="col">Aprueban</th></tr></thead><tbody>${F.map(x => `<tr><th scope="row">${esc(perCorto(c, x.k))}</th><td>${x.as == null ? "Sin tomar" : `${lpFmt(x.as)} %`}</td><td>${x.pr == null ? "Sin notas" : lpFmt(x.pr, 1)}</td><td>${x.n ? `${x.si} de ${x.n}` : ""}</td></tr>`).join("")}</tbody></table>`);
}
function htmlGraficosCurso(c){
  const ps = c.periodos || [], al = alumnosActivos(c), ap = aprobC(c), mx = maxC(c), lim = +c.limiteFaltas || 20;
  if (!al.length) return vacioLista();
  if (lpGrafPer == null || (lpGrafPer !== "todo" && !ps[lpGrafPer])) lpGrafPer = ps.length ? perVer(c) : "todo";
  const p = lpGrafPer === "todo" ? null : +lpGrafPer, en = p == null ? "en el año" : `en el ${nombrePeriodo(c, p)}`;
  const cl = grfClases(c, p), media = cl.length ? cl.reduce((s, x) => s + x.pct, 0) / cl.length : null, N = al.map(a => grfProm(c, a.id, p)).filter(x => x != null), si = N.filter(x => x >= ap).length, pr = N.length ? N.reduce((s, x) => s + x, 0) / N.length : null;
  const V = (p == null ? (c.evals || []).slice().sort((a, b) => (a.f || "").localeCompare(b.f || "")) : evalsDe(c, p)).map(e => { const ns = al.map(a => notaEval(c, a.id, e.id)).filter(x => x != null); return {e, ns, prom:ns.length ? ns.reduce((s, x) => s + x, 0) / ns.length : null}; }).filter(x => x.ns.length);
  const F = al.map(a => ({a, r:asisResumen(c, a.id, p)})).filter(x => x.r.clases && x.r.faltas > 0).sort((x, y) => y.r.pct - x.r.pct || y.r.faltas - x.r.faltas);
  const res = N.length ? `${si === 1 ? "Aprueba" : "Aprueban"} ${si} de ${N.length} ${en}.` : cl.length ? `Viene el ${lpFmt(media)} % del curso a cada clase.` : `Todavía no hay notas ni asistencia ${en}.`;
  const sub = N.length ? `El promedio del curso es ${lpFmt(pr, 1)}${media != null ? ` y a cada clase viene el ${lpFmt(media)} %` : ""}.${N.length < al.length ? ` ${al.length - N.length === 1 ? "Falta 1 estudiante" : `Faltan ${al.length - N.length} estudiantes`} sin notas.` : ""}` : cl.length ? `Todavía no hay notas ${en}.` : "Los gráficos se arman solos a medida que cargás notas y asistencia.";
  return `<div class="grf"><div class="seg per-sel" role="group" aria-label="Período">${ps.map((_, k) => `<button type="button" data-act="grf-per" data-p="${k}" aria-pressed="${p === k}">${perCorto(c, k)}</button>`).join("")}<button type="button" data-act="grf-per" data-p="todo" aria-pressed="${p == null}">Todo el año</button></div>
    <p class="cla-res">${esc(res)}</p><p class="grf-s">${esc(sub)}</p><div class="grf-g">${N.length ? grfNotas(c, N, ap, mx) : grfVacio("Las notas", `Todavía no hay notas ${en}.`, "notas", "Cargar notas")}${p == null ? grfPeriodos(c, ap) : ""}${V.length ? grfEvals(c, V, ap, mx) : ""}${cl.length ? grfAsis(cl, media) : grfVacio("La asistencia", `Todavía no tomaste asistencia ${en}.`, "asis", "Tomar asistencia")}${F.length ? grfFaltas(F, lim) : ""}</div></div>`;
}
function grfAccion(c, act, ds){
  if (act === "grf-per"){ lpGrafPer = ds.p === "todo" ? "todo" : +ds.p; reCur(); const b = $("cur-panel").querySelector(`[data-act="grf-per"][data-p="${lpGrafPer}"]`); if (b) b.focus({preventScroll:true}); }
  else if (act === "grf-ir"){ if (ds.t === "notas") PNT.ev = ""; else CUR.asisF = ""; setTab("cur", ds.t); }
  else if (act === "grf-ev"){ PNT.cid = c.id; setTab("cur", "notas"); pntIr(c, ds.eid); }
}
function renderCurTabV68(t){
  if (t !== "graf") return renderCurTabV67(t);
  state.tabs.cur = t;
  const c = cursoSel();
  renderCurTop();
  const P = $("cur-panel");
  if (!c){ return renderCurTabV67("config"); }
  P.innerHTML = htmlGraficosCurso(c);
  requestAnimationFrame(() => lpGrafActivar(P));
}

/* ---------- Mis planificaciones e inicio: estado de las planificaciones ---------- */
function lpSegEstados(lib){
  const n = {borrador:0, lista:0, entregada:0}; lib.forEach(e => { n[lpEstado(e.id)]++; });
  const T = lib.length || 1, partes = LP_ESTADOS.filter(([k]) => n[k]);
  return `<figure class="gr-fig gr-seg-f"><figcaption><b>Estado de tus planificaciones</b><small>${lib.length} en total</small></figcaption>
    <div class="gr-seg" role="img" aria-label="${esc(LP_ESTADOS.map(([k, t]) => `${n[k]} ${t.toLowerCase()}`).join(", "))}">${partes.map(([k, t]) => `<span class="gr-sg" data-est="${k}" style="flex-grow:${n[k] / T}" title="${esc(`${t}: ${n[k]}`)}"></span>`).join("")}</div>
    <ul class="gr-ley">${LP_ESTADOS.map(([k, t]) => `<li><i data-est="${k}" aria-hidden="true"></i>${esc(t)} <b>${n[k]}</b></li>`).join("")}</ul></figure>`;
}
function renderLib(){
  renderLibV67();
  try {
    const lib = libLeer(), box = $("lib-list"); if (!box) return;
    const nota = document.querySelector("#lib .lib-nota"); if (nota) nota.hidden = !lib.length;
  } catch (e) { registrarError("renderLib68", e, "aviso"); }
}
function renderPanelV110(){
  renderPanelV67();
  try {
    const P = $("panel"); if (!P || !P.querySelector(".pn-acc")) return;
    P.querySelectorAll(".pn-graf").forEach(n => n.remove());
    const lib = libLeer(), c = cursoSel(); let h = "";
    if (lib.length >= 2) h += lpSegEstados(lib);
    if (c){
      const al = alumnosActivos(c);
      const cl = Object.keys(c.asis || {}).sort().map(f => { const m = c.asis[f] || {}; const tom = al.filter(a => m[a.id]); const pres = tom.filter(a => m[a.id] === "P" || m[a.id] === "T" || m[a.id] === "R").length; return {f, tom:tom.length, pres, pct:tom.length ? pres / tom.length * 100 : null}; }).filter(x => x.tom).slice(-10);
      if (cl.length >= 2) h += lpFigura(`Asistencia en ${c.curso || "tu curso"}`, `Últimas ${cl.length} clases, porcentaje de presentes`,
        lpGrafLugar({datos:cl.map(x => ({et:lpFechaCorta(x.f), v:x.pct, tip:`${lpFechaCorta(x.f)}: ${lpFmt(x.pct)} % (${x.pres} de ${x.tom})`})), min:0, max:100, ticks:[0, 100], fmt:t => lpFmt(t) + " %", alto:150, resaltarUltima:true,
          resumen:`Asistencia de las últimas ${cl.length} clases de ${c.curso || "tu curso"}: la última, ${lpFmt(cl[cl.length - 1].pct)} %.`}),
        `<button type="button" class="linkbtn gr-mas" data-grafcur="1">Ver todos los gráficos del curso</button>`);
    }
    if (!h) return;
    const ref = P.querySelector(".pn-rec") || P.querySelector(".pn-acc");
    ref.insertAdjacentHTML("afterend", `<section class="pn-graf" aria-label="Tus números">${h}</section>`);
    requestAnimationFrame(() => lpGrafActivar(P));
  } catch (e) { registrarError("renderPanel68", e, "aviso"); }
}
function init78(){
  try {
    const tabs = $("cur-tabs");
    if (tabs && !tabs.querySelector('[data-tab="graf"]')){
      const ref = tabs.querySelector('[data-tab="asis"]');
      (ref || tabs.lastElementChild).insertAdjacentHTML(ref ? "beforebegin" : "afterend", `<button type="button" data-tab="graf" aria-pressed="false">Gráficos</button>`);
    }
    document.addEventListener("click", e => {
      if (!e.target.closest("[data-grafcur]")) return;
      const b = $("btn-curso"); if (b) b.click();
      setTimeout(() => { try { setTab("cur", "graf"); } catch (er) { logSilencioso(er); } }, 150);
    });
  } catch (e) { registrarError("init78", e, "aviso"); }
}

