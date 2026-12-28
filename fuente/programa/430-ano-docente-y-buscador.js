/* ============================================================
   Versión 54: «Tu año docente» y un solo buscador
   ============================================================ */
/* ---------- 1. Tu año docente: fechas personales que salen del legajo y de la Ley 3470 ---------- */
const adIso = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || "")) ? String(s) : "";
function adSuma(iso, anios, meses){
  const [y, m, d] = iso.split("-").map(Number), t = new Date(y + (anios || 0), m - 1 + (meses || 0), 1);
  const ult = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return `${t.getFullYear()}-${pad2(t.getMonth() + 1)}-${pad2(Math.min(d, ult))}`;
}
/* Años cumplidos entre dos fechas */
function adAnios(desde, hasta){
  const [y1, m1, d1] = desde.split("-").map(Number), [y2, m2, d2] = hasta.split("-").map(Number);
  return Math.max(0, y2 - y1 - (m2 < m1 || (m2 === m1 && d2 < d1) ? 1 : 0));
}
function adNacimiento(){ const n = adIso(leerPref().nacimiento); return n && n < hoyIso() && n > "1930-01-01" ? n : ""; }
function anioDocente(hoy){
  hoy = adIso(hoy) || hoyIso();
  const L = leerLista(LEG_KEY, {}), cargos = (Array.isArray(L.cargos) ? L.cargos : []).filter(x => x && (x.cargo || x.escuela));
  const nac = adNacimiento(), out = [];
  const nom = x => `«${String(x.cargo || "tu cargo").slice(0, 60)}»${x.escuela ? ` (${String(x.escuela).slice(0, 60)})` : ""}`;
  const act = cargos.filter(x => !adIso(x.baja) || x.baja >= hoy), tit = act.filter(x => x.revista === "Titular");
  const altas = cargos.map(x => adIso(x.alta)).filter(a => a && a <= hoy).sort(), primera = altas[0] || "";
  const edad = nac ? adAnios(nac, hoy) : null, AN = primera ? antiguedadDocente({cargos}) : null, serv = AN ? AN.anios : null; /* sin los períodos sin cargo */
  /* Traslado: 2 años desde el ingreso, la reincorporación o el último traslado (art. 30) */
  tit.forEach(x => {
    const a = adIso(x.alta); if (!a || a > hoy) return;
    const f = adSuma(a, 2), pre = {titular:"si", aniosCargo:String(adAnios(a, hoy))};
    out.push(f > hoy
      ? {id:"traslado", k:"prox", f, t:`Desde el ${fechaCortaIso(f)} podés pedir el traslado de ${nom(x)}`, d:"Ese día se cumplen 2 años del alta que cargaste en tu legajo. Si después tuviste un traslado o una reincorporación, los 2 años se cuentan desde ahí. Por enfermedad o necesidad familiar comprobada no hace falta esperar.", art:"Ley 3470, arts. 30 y 31", pre}
      : {id:"traslado", k:"ya", f, t:`Ya podés pedir el traslado de ${nom(x)}`, d:`Pasaron 2 años desde el alta que cargaste (${fechaCortaIso(a)}). Si después tuviste otro traslado, se cuentan desde ahí. Se tramita una vez al año y rige al empezar el ciclo lectivo.`, art:"Ley 3470, art. 30", pre});
  });
  /* Permuta: no en los últimos 3 meses del ciclo lectivo (arts. 27 a 29) */
  const fin = adIso((CAL[+hoy.slice(0, 4)] || {}).fin);
  if (tit.length && fin && hoy <= fin){
    const lim = adSuma(fin, 0, -3);
    out.push(hoy < lim
      ? {id:"permuta", k:"prox", f:lim, t:`Si pensás en una permuta, pedila antes del ${fechaCortaIso(lim)}`, d:`No se admite en los últimos 3 meses del ciclo lectivo, que según el calendario de Lapacho termina el ${fechaCortaIso(fin)}.`, art:"Ley 3470, arts. 27 a 29", pre:{titular:"si", finCiclo:"no"}}
      : {id:"permuta", k:"no", f:"", t:"Este año ya no se puede pedir una permuta", d:`No se admite en los últimos 3 meses del ciclo lectivo, que según el calendario de Lapacho termina el ${fechaCortaIso(fin)}. Se puede volver a pedir cuando empiece el próximo.`, art:"Ley 3470, arts. 27 a 29", pre:{titular:"si", finCiclo:"si"}});
  }
  /* Reincorporación: 5 años de titular, pedirla dentro de los 5 años y hasta los 45 (art. 24) */
  cargos.filter(x => x.revista === "Titular" && adIso(x.baja) && x.baja < hoy && adIso(x.alta) && x.alta < x.baja).forEach(x => {
    const at = adAnios(x.alta, x.baja); if (at < 5) return;
    const l5 = adSuma(x.baja, 5), l46 = nac ? lcMas(adSuma(nac, 46), -1) : "", lim = l46 && l46 < l5 ? l46 : l5;
    if (hoy > lim) return;
    out.push({id:"reinc", k:"prox", f:lim, t:`Podés pedir la reincorporación a ${nom(x)} hasta el ${fechaCortaIso(lim)}`, d:`Fuiste titular ${at} años y dejaste el cargo el ${fechaCortaIso(x.baja)}. Se pide dentro de los 5 años${l46 && l46 < l5 ? " y antes de cumplir 46" : ", y hasta los 45 de edad"}. Además: no haber dejado el cargo por sanción ni abandono, concepto muy bueno y el título que hoy se exige.`, art:"Ley 3470, art. 24", pre:{aniosTit:String(at), aniosFuera:String(adAnios(x.baja, hoy)), ...(edad != null ? {edad:String(edad)} : {})}});
  });
  /* Dirección: 10 años al frente de curso, 5 en Tucumán (art. 42). Estimado con el alta más antigua. */
  if (tit.length && primera){
    const f = AN && AN.cortes ? adSuma(hoy, 10 - AN.anios, -AN.meses) : adSuma(primera, 10), base = `Estimado con los cargos de tu legajo: ${textoAntig(AN)}, desde el ${fechaCortaIso(primera)}${AN && AN.cortes ? " y sin contar los períodos sin cargo" : ""}. La ley pide 10 años al frente de curso, 5 de ellos en Tucumán; en un segundo llamado, 8 y 4. Si tu legajo no tiene todos tus cargos o hubo períodos sin dar clase, la fecha real cambia.`;
    out.push(f > hoy
      ? {id:"director", k:"prox", f, est:true, t:`El ${fechaCortaIso(f)} llegás a los 10 años que se piden para concursar una dirección`, d:base, art:"Ley 3470, art. 42", pre:{frente:String(serv)}}
      : {id:"director", k:"ya", f, est:true, t:"Por antigüedad ya podrías concursar una dirección", d:`${base} Revisá también lo que pide cualquier ascenso.`, art:"Ley 3470, arts. 37 y 42", pre:{frente:String(serv)}});
  }
  /* Inscripción en padrones: el requisito de edad (art. 13), solo si todavía no sos titular */
  if (nac && !tit.length){
    const f = adSuma(nac, 36);
    if (f > hoy) out.push({id:"padron", k:"prox", f, t:`El ${fechaCortaIso(f)} cumplís 36: desde ahí la inscripción en los padrones pide antigüedad`, d:"Hasta los 35 años no hay otro requisito de edad. Con más, se piden 5 años de servicio docente y que tu edad menos esos años no pase de 40.", art:"Ley 3470, art. 13", pre:{edad:String(edad)}});
    else {
      const s = serv || 0, ok = s >= 5 && edad - s <= 40;
      out.push({id:"padron", k:ok ? "ya" : "no", f:"", est:true, t:ok ? "Por edad y antigüedad podés inscribirte en los padrones" : "Revisá el requisito de edad antes de inscribirte en los padrones", d:`Tenés ${edad} años y en tu legajo figuran ${s} de servicio (estimado con los cargos que cargaste). Con más de 35 se piden 5 años de servicio y que la edad menos esos años no pase de 40: en tu caso da ${edad - s}.`, art:"Ley 3470, art. 13", pre:{edad:String(edad), serv:String(s)}});
    }
  }
  const ord = {prox:0, ya:1, no:2};
  out.sort((a, b) => ord[a.k] - ord[b.k] || String(a.f).localeCompare(String(b.f)));
  return {items:out, sinCargos:!cargos.length, sinAlta:cargos.length > 0 && !altas.length, nac};
}
/* Cuánto falta para una fecha: en una permuta o una reincorporación es el plazo que queda */
function adFalta(x){
  if (x.k !== "prox") return x.k === "ya" ? "Ya podés" : "Por ahora no";
  const h = hoyIso(), d = Math.round((fechaDe(x.f) - fechaDe(h)) / 864e5), a = adAnios(h, x.f);
  let m = 0; while (m < 24 && adSuma(h, 0, m + 1) <= x.f) m++;
  const u = (n, s, p) => `${n} ${n === 1 ? s : p}`, t = d < 60 ? u(Math.max(0, d), "día", "días") : a < 2 ? u(m, "mes", "meses") : u(a, "año", "años");
  return d <= 0 ? "Hoy" : x.id === "permuta" || x.id === "reinc" ? `${/^1 /.test(t) ? "Queda" : "Quedan"} ${t}` : `En ${t}`;
}
const TAD = {items:[], pre:""};
function htmlAnioDocente(){
  const A = anioDocente(); TAD.items = A.items;
  const vacio = A.sinCargos ? "Cargá tus cargos con la situación de revista y la fecha de alta en «Mi legajo › Cargos y horas». Con eso Lapacho te dice desde cuándo podés pedir un traslado, hasta cuándo una permuta o una reincorporación y cuándo llegás a la antigüedad para concursar."
    : A.sinAlta ? "A tus cargos les falta la fecha de alta. Completala en «Mi legajo › Cargos y horas» para ver tus fechas."
    : "Con lo que hay en tu legajo no aparece ninguna fecha para avisarte. Si sos titular, revisá que el cargo tenga la situación de revista y la fecha de alta.";
  const pie = `<div class="tad-pie"><button type="button" class="btn btn-sm" data-tad="legajo">${A.sinCargos ? "Cargar mis cargos" : "Abrir Mi legajo"}</button>
    <div class="f tad-nac"><label for="tad-nac">Tu fecha de nacimiento (opcional)</label><input type="date" id="tad-nac" value="${esc(A.nac)}" max="${esc(hoyIso())}" aria-describedby="tad-nac-h"><p class="hint" id="tad-nac-h">Sirve para los requisitos de edad. Queda solo en este dispositivo.</p></div></div>`;
  return {hay:A.items.length > 0, pie, h:`<section class="tad" aria-labelledby="tad-t"><h3 class="der-h" id="tad-t">Tu año docente</h3>
    <p class="hint">${A.items.length ? "Fechas que salen de tu legajo y del Estatuto del Docente (Ley 3470)." : esc(vacio)}</p>
    ${A.items.length ? `<ul class="tra-filas">${A.items.map((x, i) => `<li><details class="tra-abre tad-i"><summary><span class="tad-f tad-${esc(x.k)}">${esc(adFalta(x))}</span><b>${esc(x.t)}</b></summary><div class="tra-mas"><p>${esc(x.d)}</p><p class="hint">${esc(x.art)}${x.est ? ". Fecha estimada" : ""}.</p>
      <button type="button" class="btn btn-sm" data-tad="${i}" aria-label="Revisar los requisitos: ${esc(x.t)}">Revisar requisitos</button></div></details></li>`).join("")}</ul>` : ""}
    ${A.items.length ? "" : pie}</section>`};
}
function htmlTraCorresponde(){
  const h = htmlTraCorrespondeV53();
  if (!TRA.q){ TAD.pre = ""; const A = htmlAnioDocente(), l = `<h3 class="der-h">¿Qué querés hacer?</h3>${h}`; return A.hay ? A.h + l + A.pie : l + A.h; }
  return TAD.pre === TRA.q ? h.replace('<div id="tra-res"', '<p class="hint tad-pre">Completamos algunos datos con tu legajo. Revisalos antes de confiar en el resultado.</p><div id="tra-res"') : h;
}
function avisosAnioDocente(){
  const hoy = hoyIso(), lim = adSuma(hoy, 0, 2), desde = adSuma(hoy, 0, -1);
  return anioDocente(hoy).items.filter(x => x.f && ((x.k === "prox" && x.f <= lim) || (x.k === "ya" && x.f >= desde))).map(x => ({f:x.f, t:`${x.t}.`, act:"anio"}));
}
function avisosDelDiaV58(){
  const av = avisosDelDiaV53();
  try { const m = avisosAnioDocente(); if (m.length) return [...m, ...av].slice(0, 7); } catch (e) { logSilencioso(e); }
  return av;
}
function bindAnioDocente(){
  const D = $("tramites");
  if (D && !D.dataset.tad){
    D.dataset.tad = "1";
    D.addEventListener("click", e => {
      const b = e.target.closest("button[data-tad]"); if (!b) return; /* el diálogo también lleva data-tad */
      if (b.dataset.tad === "legajo"){ cerrarDialogo("tramites"); legTab = "cargos"; const l = $("btn-legajo"); if (l) l.click(); return; }
      const x = TAD.items[+b.dataset.tad]; if (!x) return;
      Object.entries(x.pre || {}).forEach(([k, v]) => { if (TRA_CAMPOS[k] && !TRA.v[k]) TRA.v[k] = v; });
      TRA.q = x.id; TAD.pre = x.id; renderTramites();
      const h = $("tra-q-t"); if (h){ h.tabIndex = -1; h.focus(); }
    });
    D.addEventListener("change", e => {
      if (e.target.id !== "tad-nac") return;
      const v = adIso(e.target.value);
      if (e.target.value && (!v || v >= hoyIso() || v < "1930-01-01")){ toast("Revisá la fecha de nacimiento."); return; }
      prefSet("nacimiento", v); renderTramites(); try { renderTuDia(); } catch (err) { logSilencioso(err); }
      const n = $("tad-nac"); if (n) n.focus();
    });
  }
  const T = $("tudia");
  if (T) T.addEventListener("click", e => { const b = e.target.closest('[data-tdact="anio"]'); if (!b) return; e.stopPropagation(); abrirTramites("corresponde"); }, true);
}

/* ---------- 2. Un solo buscador: herramientas, tus cosas, normas y situaciones ---------- */
const BQ = {c:[], s:[], tm:0, hecho:""};
const BQ_ART = {padron:"13 21", traslado:"30 31 32 33", permuta:"27 28 29", reinc:"24", ascenso:"37 38 39", director:"42 43", acrec:"6 23"};
function bqNormas(){
  if (bqNormas.l) return bqNormas.l;
  const l = [];
  TRA_Q.forEach(q => l.push({t:q.t, d:`¿Me corresponde? Ley 3470, art. ${BQ_ART[q.id].split(" ").join(", ")}`, c:`articulo articulos art arts ley 3470 estatuto del docente ${BQ_ART[q.id]}`, a:{k:"tra", tab:"corresponde", sel:q.id}}));
  TRA_SIT.forEach(s => l.push({t:s.t, d:"Qué papeles llevar y adónde ir", c:`papeles tramite ministerio ${s.d || ""}`, a:{k:"tra", tab:"ministerio", sel:s.id}}));
  NORMAS_PUNTAJE.forEach(n => l.push({t:n.n, d:String(n.que || "").slice(0, 110), c:"puntaje escala junta decreto resolucion norma", a:{k:"capac"}}));
  return (bqNormas.l = l);
}
function buscarTodo(texto){
  const out = {herr:[], prop:[], norm:[]}, q = norm(String(texto || "")).replace(/[^a-z0-9ñ ]+/g, " ").trim();
  if (q.length < 2) return out;
  const pal = q.split(/\s+/).filter(w => w.length >= 2 || /^\d+$/.test(w)); if (!pal.length) return out;
  const casa = s => { const n = norm(String(s || "")).replace(/[^a-z0-9ñ ]+/g, " "), tok = n.split(/\s+/); return pal.every(w => /^\d+$/.test(w) ? tok.includes(w) : n.includes(w)); };
  const uso = usoLeer();
  document.querySelectorAll(USO_SEL).forEach(b => {
    const n = usoNombre(b.id); if (!n) return;
    const p = casa(n[0]) ? 2 : casa(`${n[0]} ${n[1]}`) ? 1 : 0;
    if (p) out.herr.push({t:n[0], d:n[1], p, n:(uso[b.id] && Number(uso[b.id].n)) || 0, a:{k:"herr", id:b.id}});
  });
  out.herr.sort((a, b) => b.p - a.p || b.n - a.n); out.herr = out.herr.slice(0, 4);
  libLeer().forEach(e => {
    const v = e.data.v || {}, mat = nombreMateria(v.materia) || "";
    if (v.tema && casa(`${v.tema} ${mat} ${v.curso || ""}`)) out.prop.push({t:String(v.tema).slice(0, 80), d:`Planificación${mat ? ` · ${mat}` : ""}${v.curso ? ` · ${v.curso}` : ""}`, a:{k:"plan", id:e.id}});
  });
  out.prop = out.prop.slice(0, 3);
  const verAlumnos = !leerPref().pin || pinOk;
  let nAl = 0;
  (cdatos().cursos || []).forEach(c => {
    const mat = nombreMateria(c.materia) || "";
    if (casa(`${c.curso} ${mat} ${c.escuela || ""}`)) out.prop.push({t:c.curso, d:`Curso${mat ? ` · ${mat}` : ""}${c.escuela ? ` · ${c.escuela}` : ""}`, a:{k:"curso", id:c.id}});
    if (verAlumnos && q.length >= 3) alumnosActivos(c).forEach(a => { if (nAl < 4 && casa(a.n)){ nAl++; out.prop.push({t:a.n, d:`Estudiante de ${c.curso}`, a:{k:"curso", id:c.id}}); } });
  });
  out.prop = out.prop.slice(0, 6);
  out.norm = bqNormas().filter(x => casa(`${x.t} ${x.c}`)).slice(0, 4);
  return out;
}
function htmlBusca(R, ctx){
  const L = BQ[ctx] = [];
  const grupo = (tit, items) => items.length ? `<p class="ct-intro bq-t">${tit}</p><ul class="ct-res bq-l">${items.map(x => { L.push(x.a); return `<li><div><b>${esc(x.t)}</b>${x.d ? `<span>${esc(x.d)}</span>` : ""}</div><button type="button" class="btn btn-sm" data-bq="${ctx}:${L.length - 1}" aria-label="Abrir: ${esc(x.t)}">Abrir</button></li>`; }).join("")}</ul>` : "";
  const h = grupo("Herramientas", R.herr) + grupo("Tus cosas", R.prop) + grupo("Normas y trámites", R.norm);
  return h ? `<div class="bq">${h}</div>` : "";
}
function buscarIr(a){
  if (!a) return;
  ["contame", "hoja"].forEach(id => { const d = $(id); if (d && d.open) cerrarDialogo(id); });
  try {
    if (a.k === "herr"){ const b = $(a.id); if (b) b.click(); }
    else if (a.k === "tra") abrirTramites(a.tab, a.sel);
    else if (a.k === "capac"){ const b = $("btn-capac"); if (b) b.click(); }
    else if (a.k === "curso"){ cdatos().sel = a.id; abrirMiCurso(); }
    else if (a.k === "plan"){
      const e = libLeer().find(x => x.id === a.id); if (!e){ toast("Esa planificación ya no está guardada."); return; }
      if (state.planId !== e.id){ save(); cargarPlan(e, e.id); }
      if (document.querySelector(".app.nav-desk")) irDesk("plan"); else if (document.querySelector(".app.nav-app")) irSeccion("plan");
    }
  } catch (e) { registrarError("buscarIr", e); toast("No se pudo abrir."); }
}
/* En «Contame qué pasa»: a las situaciones se suman herramientas, tus cosas y normas */
function ctBuscar(box, texto){
  clearTimeout(BQ.tm); BQ.hecho = String(texto || "").trim();
  if (!BQ.hecho){
    const o = box.querySelector(".ct-out"), i = box.querySelector("[data-ctin]");
    if (o) o.innerHTML = `<p class="hint">Escribí qué pasa o qué buscás, o tocá uno de los ejemplos.</p>`;
    if (i) i.focus(); return;
  }
  ctBuscarV53(box, texto);
  try {
    const out = box.querySelector(".ct-out"); if (!out) return;
    const h = htmlBusca(buscarTodo(texto), "c"); if (!h) return;
    const nada = out.querySelector(".ct-nada"); if (nada) nada.remove();
    out.insertAdjacentHTML(String(texto).trim().split(/\s+/).length < 3 ? "afterbegin" : "beforeend", h);
  } catch (e) { registrarError("ctBuscar54", e, "aviso"); }
}
/* Mientras se escribe una o dos palabras, muestra lo que coincide sin esperar al botón */
function ctVivo(box, texto){
  const out = box.querySelector(".ct-out"); if (!out) return;
  const t = String(texto || "").trim();
  if (!t){ BQ.hecho = ""; out.innerHTML = ""; return; }
  if (t === BQ.hecho) return;
  if (t.split(/\s+/).length > 2) return;
  out.innerHTML = htmlBusca(buscarTodo(t), "c");
}
/* En el buscador del menú lateral y de «Más»: además de filtrar la lista, ofrece tus cosas y las normas */
function filtrarHerramientas(cont, texto, est){
  filtrarHerramientasV53(cont, texto, est);
  try {
    if (!est) return;
    let box = est.parentElement.querySelector(".bq-sug");
    if (!box){ (est.nextElementSibling && est.nextElementSibling.classList.contains("ct-sug") ? est.nextElementSibling : est).insertAdjacentHTML("afterend", `<div class="bq-sug"></div>`); box = est.parentElement.querySelector(".bq-sug"); }
    const R = buscarTodo(texto), L = BQ.s = [];
    box.innerHTML = [...R.prop, ...R.norm].slice(0, 4).map(x => { L.push(x.a); return `<button type="button" class="bq-s" data-bq="s:${L.length - 1}"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></button>`; }).join("");
  } catch (e) { registrarError("filtrar54", e, "aviso"); }
}
function bindBuscador(){
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-bq]"); if (!b) return;
    const [ctx, i] = String(b.dataset.bq).split(":");
    buscarIr((BQ[ctx] || [])[+i]);
  });
  document.addEventListener("input", e => {
    if (!e.target.matches || !e.target.matches("[data-ctin]")) return;
    const box = e.target.closest(".ct"), v = e.target.value; if (!box) return;
    clearTimeout(BQ.tm); BQ.tm = setTimeout(() => { try { ctVivo(box, v); } catch (err) { logSilencioso(err); } }, 180);
  });
}
function init64(){
  try { bindAnioDocente(); } catch (e) { registrarError("init64-anio", e, "aviso"); }
  try { bindBuscador(); } catch (e) { registrarError("init64-busca", e, "aviso"); }
}

/* ============================================================
   Versión 55: dirección por herramienta
   «Atrás» cierra la ventana abierta en lugar de salir de la app, cada herramienta tiene su enlace
   (#/tramites, #/legajo…) y al recargar se vuelve a abrir la que estaba.
   Se usa una sola entrada de historial para todas las ventanas; si el navegador no deja
   tocar el historial (por ejemplo, en una vista previa aislada), todo sigue andando como antes.
   ============================================================ */
const RT = {act:false, pop:false, btn:"", t:0, orden:[], off:false};
const RT_SEL = "#btn-lib, #btn-curso, #btn-ayuda, #m-herr [role='menu'] > button[id], #m-carrera [role='menu'] > button[id]";
function rtUrl(hash){ return location.pathname + location.search + (hash || ""); }
function rtAbiertos(){ RT.orden = RT.orden.filter(rtEstaAbierta); return RT.orden; }
function rtHashDe(id){
  if (id === "tramites" && typeof TRA === "object"){
    const sel = TRA.tab === "corresponde" ? TRA.q : TRA.tab === "ministerio" ? TRA.sit : "";
    return `#/tramites/${TRA.tab}${sel ? "/" + sel : ""}`;
  }
  const b = RT.btn && Date.now() - RT.t < 1500 ? RT.btn : "";
  return b ? "#/" + b.replace(/^btn-/, "") : "";
}
function rtPoner(hash, nuevo){
  if (RT.off) return;
  try {
    if (nuevo) history.pushState({lap:1}, "", rtUrl(hash));
    else history.replaceState({lap:1}, "", rtUrl(hash));
  } catch (e) { RT.off = true; logSilencioso(e); }
}
function rtAbrio(id){
  if (RT.off) return;
  const otras = rtAbiertos().some(x => x !== id);
  if (!RT.orden.includes(id)) RT.orden.push(id);
  const hash = rtHashDe(id); RT.btn = "";
  if (!RT.act){ rtPoner(hash, true); if (!RT.off) RT.act = true; }
  else if (hash || !otras) rtPoner(hash, false);
}
/* Al cerrar con la app no se toca el historial: la entrada queda, sin dirección, y se reutiliza
   para la próxima ventana. Así no hay retrocesos automáticos que se crucen con una recarga. */
function rtCerro(){
  if (RT.off || RT.pop || !RT.act) return;
  if (!rtAbiertos().length && location.hash) rtPoner("", false);
}
function rtAlVolver(){
  if (RT.off) return;
  if (RT.act){
    RT.act = false;
    const A = rtAbiertos(), top = A[A.length - 1];
    if (top){
      /* «Atrás» con una ventana abierta: cierra la de más arriba; si quedan otras, vuelve a armar la entrada */
      RT.pop = true;
      rtCerrarUna(top);
      setTimeout(() => { RT.pop = false; if (rtAbiertos().length){ rtPoner("", true); if (!RT.off) RT.act = true; } }, 90);
      return;
    }
    /* No había nada abierto: la entrada era un resto de una ventana ya cerrada. Se sigue hacia atrás. */
    if (rtAbrirHash()) return;
    try { history.back(); } catch (e) { logSilencioso(e); }
    return;
  }
  rtAbrirHash();
}
/* Abre la herramienta que dice la dirección. Solo acepta nombres de botones conocidos. */
function rtAbrirHashV55(){
  const m = /^#\/([a-z0-9-]{2,30})(?:\/([a-z0-9-]{1,30}))?(?:\/([a-z0-9-]{1,30}))?$/i.exec(location.hash || ""); if (!m) return false;
  const b = $("btn-" + m[1]); if (!b || !b.matches(RT_SEL)) return false;
  rtPoner("", false);
  try {
    if (m[1] === "tramites" && m[2] && TRA_TABS.some(([k]) => k === m[2])){
      const sel = m[3] && (m[2] === "corresponde" ? TRA_Q.some(q => q.id === m[3]) : m[2] === "ministerio" ? TRA_SIT.some(s => s.id === m[3]) : false) ? m[3] : "";
      abrirTramites(m[2], sel);
    } else b.click();
  } catch (e) { registrarError("rtAbrirHash", e, "aviso"); return false; }
  return true;
}
function renderTramites(){
  renderTramitesV54();
  try { const d = $("tramites"); if (d && d.open && RT.act && !RT.off) rtPoner(rtHashDe("tramites"), false); } catch (e) { logSilencioso(e); }
}
function init65(){
  try {
    if (!window.history || !history.pushState) { RT.off = true; return; }
    document.addEventListener("click", e => { const b = e.target && e.target.closest && e.target.closest(RT_SEL); if (b){ RT.btn = b.id; RT.t = Date.now(); } }, true);
    const mo = new MutationObserver(L => L.forEach(m => { const d = m.target; if (!d.id) return; if (d.open) rtAbrio(d.id); else rtCerro(); }));
    const mirar = d => mo.observe(d, {attributes:true, attributeFilter:["open"]});
    document.querySelectorAll("dialog").forEach(mirar);
    new MutationObserver(L => L.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.tagName === "DIALOG") mirar(n); }))).observe(document.body, {childList:true});
    window.addEventListener("popstate", rtAlVolver);
    if (/^#\//.test(location.hash || "")) setTimeout(() => { try { rtAbrirHash(); } catch (e) { logSilencioso(e); } }, 350);
  } catch (e) { RT.off = true; registrarError("init65", e, "aviso"); }
}

/* ============================================================
   Versión 56, rehecha en la 274: compartir una planificación con un colega
   Viaja dentro de un enlace, de un QR o de un archivo: no pasa por ningún servidor. Lo que el docente no tocó
   no se manda: el Lapacho del colega lo arma igual a partir del tema, y por eso el enlace es corto.
   ============================================================ */
const CMP_PRIV = ["institucion", "instsel", "curso", "fecha", "docente", "coformador", "int_docentes", "lugar", "ficha_img", "reg_fecha", "reg_tiempo", "reg_bien", "reg_cambiar", "reg_notas", "reghint"];
const CMP_MODOS = ["clase", "secuencia", "proyecto", "anual"];
const CMP_MAX_TXT = 20000, CMP_MAX_JSON = 400000, CMP_MAX_COD = 120000, CMP_MAX_ARCH = 6000000;
const CMP_LARGO = 4000, CMP_QR = 1800;
/* modo: enviar o recibir. base: la planificación entera; ok: partes retenidas que igual se mandan; ya: la misma, si estaba guardada */
const CMP = {cod:"", arch:"", data:null, modo:"enviar", base:null, ok:{}, info:null, ya:"", n:0};
const cmpB64 = u8 => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const cmpDeB64 = t => { const b = atob(t.replace(/-/g, "+").replace(/_/g, "/")), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
async function cmpFlujo(u8, T, tope){
  const st = new Blob([u8]).stream().pipeThrough(new T("deflate-raw")), rd = st.getReader(), partes = [];
  let n = 0;
  for (;;){ const {done, value} = await rd.read(); if (done) break; n += value.length; if (tope && n > tope){ try { await rd.cancel(); } catch (e) { logSilencioso(e); } throw new Error("grande"); } partes.push(value); }
  const out = new Uint8Array(n); let o = 0; partes.forEach(p => { out.set(p, o); o += p.length; });
  return out;
}
/* Deja solo lo que es una planificación: campos conocidos, texto, tamaños acotados. Sirve al enviar y al recibir. */
function cmpLimpiar(d, alEnviar){
  if (!d || typeof d !== "object" || !d.v || typeof d.v !== "object") return null;
  const v = {};
  ALL_IDS.forEach(id => { if (alEnviar && CMP_PRIV.includes(id)) return; const x = Object.prototype.hasOwnProperty.call(d.v, id) ? d.v[id] : null; if (typeof x === "string" && x) v[id] = x.slice(0, CMP_MAX_TXT); });
  if (!alEnviar) CMP_PRIV.forEach(id => { delete v[id]; });
  if (!v.tema && !v.materia && !v.nombre) return null;
  const edited = {}; if (d.edited && typeof d.edited === "object") ALL_IDS.forEach(id => { if (d.edited[id] === true && !CMP_PRIV.includes(id)) edited[id] = true; });
  const lista = (a, max) => Array.isArray(a) ? a.filter(x => typeof x === "string" || typeof x === "number").slice(0, max).map(x => typeof x === "string" ? x.slice(0, 300) : x) : [];
  const txt = (x, n) => typeof x === "string" ? x.slice(0, n) : "";
  return {v, edited, sel:Array.isArray(d.sel) ? lista(d.sel, 300) : null, key:txt(d.key, 200), recursos:lista(d.recursos, 60), modo:CMP_MODOS.includes(d.modo) ? d.modo : "clase",
    integra:lista(d.integra, 30), zo:CMP_ZONAS.includes(d.zo) ? d.zo : "", planea:txt(d.planea, 60), plNombre:txt(d.plNombre, 300), plTema:txt(d.plTema, 300), example:false, images:cmpFiguras(d.images)};
}
/* Una figura viaja como referencia (mapa o figura del tema, que el otro Lapacho vuelve a dibujar) o entera, solo en el archivo */
function cmpFiguras(L){
  const t = (x, n) => typeof x === "string" ? x.slice(0, n) : "", num = x => +x > 0 && +x < 20000 ? Math.round(+x) : 0;
  return (Array.isArray(L) ? L : []).slice(0, 40).map(i => {
    if (!i || typeof i !== "object" || i.kind === "upload") return null;
    const kind = ["mapa", "tema", "dibujo", "grafico", "cuadro", "formula", "ai"].includes(i.kind) ? i.kind : "dibujo";
    const o = {kind, momento:/^[a-z0-9_]{1,20}$/i.test(i.momento || "") ? i.momento : "desarrollo", caption:t(i.caption, 400)};
    if (["pequeno", "chico", "mediano", "grande"].includes(i.tam)) o.tam = i.tam;
    if (+i.cl > 0 && +i.cl < 60) o.cl = Math.round(+i.cl);
    if (kind === "tema" && /^[a-z0-9-]{1,60}$/i.test(i.fig || "")) o.fig = i.fig;
    if (i.ref === 1){ if (kind !== "mapa" && !o.fig) return null; o.ref = 1; return o; }
    if (!imagenOk(i.src) || !/^data:image\//i.test(i.src) || i.src.length > 1500000 || !num(i.w) || !num(i.h)) return null;
    o.src = i.src; o.w = num(i.w); o.h = num(i.h);
    if (i.alt) o.alt = t(i.alt, 1000);
    if (i.spec && typeof i.spec === "object" && JSON.stringify(i.spec).length < 60000) o.spec = figuraSana(JSON.parse(JSON.stringify(i.spec)));
    return o;
  }).filter(Boolean);
}
/* Pone una planificación en el formulario por un instante, sin dibujar ni guardar, corre fn y deja todo como estaba.
   Las sugerencias y el documento se arman leyendo el formulario. */
const cmpMarcas = () => { try { return Object.keys(foto()).filter(k => /^r\d+$/.test(k)); } catch (e) { return ["r206"]; } };
function cmpCon(d, fn){
  const S = ["edited", "saberesKey", "saberesSel", "example", "images", "recursos", "integra", "planea", "plNombre", "plTema", "modo", "bibSug", "lista", "lastAuto", "ped", "cuad", "enc", "planId", ...cmpMarcas().map(k => "leg" + k.slice(1))];
  const antes = {}, v0 = {}; S.forEach(k => { antes[k] = state[k]; }); ALL_IDS.forEach(id => { v0[id] = $(id).value; });
  try {
    ALL_IDS.forEach(id => { $(id).value = d.v[id] || ""; });
    Object.assign(state, {edited:{...d.edited}, saberesKey:d.key || "", saberesSel:Array.isArray(d.sel) ? [...d.sel] : null, example:false, images:(d.images || []).filter(i => i.src), recursos:[...(d.recursos || [])], integra:[...(d.integra || [])],
      planea:d.planea || "", plNombre:d.plNombre || "", plTema:d.plTema || "", modo:d.modo || "clase", ped:null, cuad:null, enc:{}, planId:""});
    state.lista = (CURRICULUM[val("materia")] || {})[val("anio")] || []; state.lastAuto = autoSaberes(state.lista, val("tema"));
    S.filter(k => /^leg\d/.test(k)).forEach(k => { state[k] = d[k] || ""; });
    return fn();
  } finally {
    ALL_IDS.forEach(id => { if ($(id).value !== v0[id]) $(id).value = v0[id]; });
    Object.assign(state, antes);
  }
}
/* Lo que Lapacho sugiere para esa planificación, como en refresh(). Las situaciones para empezar cambian según la zona de
   la provincia: viaja solo la zona, sin la localidad, y los textos dicen «la zona». */
const CMP_ZONAS = ["sur", "gran", "valles", "norte"];
function cmpSugeridas(d){
  const z = CMP_ZONAS.includes(d.zo) ? "zona " + d.zo : ""; if (z) LUGAR_CACHE2[norm(z)] = {lugar:"", depto:"", zona:d.zo};
  return cmpCon(z ? {...d, v:{...d.v, lugar:z}} : d, () => {
    const ctx = {materia:val("materia"), anio:val("anio"), tema:val("tema")}; if (!ctx.materia) return {};
    const lista = (CURRICULUM[ctx.materia] || {})[ctx.anio] || [];
    if (ctx.materia + "|" + ctx.anio !== state.saberesKey) state.saberesSel = null;
    ctx.saberes = (state.saberesSel || autoSaberes(lista, ctx.tema)).filter(i => i < lista.length).map(i => lista[i]);
    return sugerencias(ctx) || {};
  });
}
/* Saca de los textos los nombres de docentes y escuela, y los datos personales con la misma búsqueda que los pedidos a la IA */
function cmpSinNombres(d){
  const info = {est:0, prop:0, mail:0, salud:0, en:{}}, limpio = t => String(t || "").replace(/\s+/g, " ").trim(), reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const mapa = new Map(), quien = new Map(), propio = (t, por) => { const x = limpio(t); if (x.length > 4 && x.includes(" ")) mapa.set(norm(x), [x, por]); };
  propio(d.v.institucion, "[escuela]"); [d.v.docente, d.v.coformador, ...String(d.v.int_docentes || "").split(/[,;\n]/)].forEach(x => propio(x, "[docente]"));
  const N = [...mapa.values()].map(x => x[0]).sort((a, b) => b.length - a.length), re = N.length ? new RegExp(`(^|[^\\p{L}])(${N.map(reEsc).join("|")})(?=[^\\p{L}]|$)`, "giu") : null;
  const propios = t => { let x = String(t || ""); if (re) x = x.replace(re, (m, pre, n) => { const q = mapa.get(norm(n)); if (!q) return m; info.prop++; return pre + q[1]; }); return x; };
  /* con «todo», lo que el docente eligió mandar igual: van los datos de salud, los nombres no */
  const pasar = (t, id, todo) => {
    const r = iaAnonimizar(propios(t), {quien, salud:!todo});
    info.est += r.nombres; info.mail += r.otros; info.salud += r.salud; if (r.nombres && id) info.en[id] = 1;
    return r.texto;
  };
  return {pasar, propios, info};
}
/* Partes que suelen hablar de un estudiante en particular: si nombran a alguien o un dato de salud, no van salvo que se elija */
const CMP_PERS = ["adecuaciones", "apoyo", "general", "diagnostica", "reajuste", "taller", "dua_rep", "dua_acc", "dua_imp", "int_acuerdos"];
function cmpArmar(){
  const d0 = CMP.base, N = cmpSinNombres(d0), sinDatos = {...d0, v:{...d0.v}}, pelada = {...d0, v:{...d0.v}, edited:{...d0.edited}};
  CMP_PRIV.forEach(id => { if (id !== "fecha") sinDatos.v[id] = ""; pelada.v[id] = ""; });
  cmpMarcas().forEach(k => { delete pelada["leg" + k.slice(1)]; });
  sinDatos.zo = pelada.zo = lugarInfo(d0.v.lugar || d0.v.institucion).zona;
  const S1 = cmpSugeridas(d0), S2 = cmpSugeridas(sinDatos);
  const v = {}, edited = {}, ret = [];
  ALL_IDS.forEach(id => {
    if (CMP_PRIV.includes(id)) return;
    const auto = AUTO_IDS.includes(id) && !d0.edited[id];
    let t = d0.v[id] || "";
    if (auto && t === (S1[id] || "")) t = S2[id] || ""; else {
      const antes = t; t = N.pasar(t, id, CMP.ok[id]);
      if (!auto && d0.edited[id] && antes && CMP_PERS.includes(id) && (N.info.en[id] || iaSalud(antes))){ ret.push(id); if (!CMP.ok[id]) return; }
    }
    if (d0.edited[id]) edited[id] = true;
    if (t) v[id] = t;
  });
  /* lo que el otro Lapacho arma igual no se manda */
  Object.assign(pelada, {v:{...v}, edited});
  const S3 = cmpSugeridas(pelada);
  AUTO_IDS.forEach(id => { if (!edited[id] && v[id] === S3[id]) delete v[id]; });
  const ims = d0.images || [], entero = {...pelada, v, edited, sel:d0.sel}, refs = [], solo = [];
  cmpCon({...pelada, v:{...S3, ...v}, images:[]}, () => {
    const mapa = ims.some(i => i.kind === "mapa") ? crearMapa(true) : null, figs = ims.some(i => i.kind === "tema") ? figurasTema().map(f => f.id) : [];
    ims.forEach(i => { if (i.kind === "upload") return; if (i.kind === "mapa" ? mapa && mapa.src === i.src : i.kind === "tema" && figs.includes(i.fig)) refs.push({...i, ref:1}); else solo.push(i); });
  });
  const cap = L => L.map(i => ({...i, caption:N.pasar(i.caption), alt:N.pasar(i.alt)}));
  const corta = cmpLimpiar({...entero, images:cap(refs)}, true), larga = cmpLimpiar({...entero, images:cap([...refs, ...solo])}, true);
  if (corta) ["key", "planea", "plNombre", "plTema"].forEach(k => { corta[k] = larga[k] = N.pasar(corta[k]); });
  CMP.info = {...N.info, ret, subidas:ims.filter(i => i.kind === "upload").length, solo:solo.length, refs:refs.length, editadas:Object.keys(edited).filter(id => v[id]).length};
  return {corta, larga};
}
/* Al recibir, completa lo que no vino con las sugerencias de este Lapacho y vuelve a dibujar las figuras */
function cmpCompletar(d){
  const S = cmpSugeridas(d);
  AUTO_IDS.forEach(id => { if (!d.edited[id] && d.v[id] == null && S[id] && !CMP_PRIV.includes(id)) d.v[id] = S[id]; });
  d.images = cmpCon(d, () => d.images.map(i => {
    if (!i.ref) return {...i, id:newId()};
    const f = i.kind === "tema" && figurasTema().find(x => x.id === i.fig), o = i.kind === "mapa" ? crearMapa(true) : f ? ftImagen(f) : null;
    return o ? {...o, id:newId(), momento:i.momento, caption:i.caption || o.caption, ...(i.tam ? {tam:i.tam} : {}), ...(i.cl ? {cl:i.cl} : {})} : null;
  }).filter(Boolean));
  return d;
}
async function cmpEmpaquetar(limpio){
  if (!limpio) throw new Error("vacia");
  const j = {...limpio}; ["key", "planea", "plNombre", "plTema", "zo"].forEach(k => { if (!j[k]) delete j[k]; });
  ["recursos", "integra", "images"].forEach(k => { if (!j[k].length) delete j[k]; }); if (!j.sel) delete j.sel; delete j.example;
  const u8 = new TextEncoder().encode(JSON.stringify({t:"plan", n:1, a:1, d:j}));
  if (typeof CompressionStream === "function"){ try { return "L1." + cmpB64(await cmpFlujo(u8, CompressionStream)); } catch (e) { logSilencioso(e); } }
  return "L0." + cmpB64(u8);
}
/* Acepta el código solo, un enlace que lo traiga o el texto del archivo */
function cmpExtraer(texto, tope){
  const t = String(texto || "").trim(), m = /(?:^|[#/\s])(L[01]\.[A-Za-z0-9_-]{8,})$/.exec(t) || /#\/abrir\/(L[01]\.[A-Za-z0-9_-]{8,})/.exec(t);
  return m && m[1].length <= (tope || CMP_MAX_COD) ? m[1] : "";
}
async function cmpDecodificar(texto, archivo){
  if (!archivo && String(texto || "").length > CMP_MAX_COD * 2) throw new Error("grande");
  const cod = cmpExtraer(texto, archivo ? CMP_MAX_ARCH : 0), max = archivo ? CMP_MAX_ARCH : CMP_MAX_JSON; if (!cod) throw new Error(/#\/(preguntas|practica|palabras)\/P/.test(texto) ? "preguntas" : "formato");
  let u8;
  try { u8 = cmpDeB64(cod.slice(3)); } catch (e) { throw new Error("formato"); }
  if (cod.startsWith("L1.")){
    if (typeof DecompressionStream !== "function") throw new Error("navegador");
    try { u8 = await cmpFlujo(u8, DecompressionStream, max); } catch (e) { throw new Error(e && e.message === "grande" ? "grande" : "formato"); }
  }
  if (u8.length > max) throw new Error("grande");
  let o; try { o = JSON.parse(new TextDecoder("utf-8", {fatal:true}).decode(u8)); } catch (e) { throw new Error("formato"); }
  if (!o || o.t !== "plan" || !o.d) throw new Error("formato");
  const d = cmpLimpiar(o.d, false); if (!d) throw new Error("formato");
  return cmpCompletar(d);
}
const CMP_ERR = {formato:"Eso no es una planificación de Lapacho, o llegó cortado. Copiá de nuevo el enlace completo, o pedile a tu colega el archivo.", grande:"Es demasiado grande para abrirla así. Pedile a tu colega el archivo.", navegador:"Este navegador no puede abrirla. Probá con Chrome o actualizalo.",
  vacia:"Esta planificación todavía no tiene espacio curricular ni tema para compartir.", preguntas:"Ese enlace es de preguntas o de palabras, no de una planificación. Tocalo en el chat para abrirlo."};
function cmpBaseUrl(){
  try { if (location.protocol === "https:" && !/claude|anthropic|localhost/i.test(location.hostname)) return location.origin + location.pathname; } catch (e) { logSilencioso(e); }
  return "";
}
const cmpLink = () => { const b = cmpBaseUrl(); return b && CMP.cod && CMP.cod.length <= 60000 ? `${b}#/abrir/${CMP.cod}` : ""; };
function prepararCompartir(){
  if (!$("compartir")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="compartir" aria-labelledby="cmp-t"><div class="lib-in">
    <div class="lib-head"><h2 id="cmp-t">Compartir con un colega</h2><button type="button" class="linkbtn" data-cerrar="compartir">Cerrar</button></div>
    <div id="cmp-panel"></div><p class="cmp-est" id="cmp-est" role="status"></p></div></dialog>`);
  const qr = $("btn-qr");
  if (qr && !$("btn-compartir")) qr.insertAdjacentHTML("afterend", `<button type="button" role="menuitem" id="btn-compartir"><b>Compartir con un colega</b><small>Un enlace, un QR o un archivo para que la abra en su Lapacho</small></button>`);
  const imp = $("lib-import");
  if (imp && !$("lib-compartida")) imp.insertAdjacentHTML("afterend", `<button type="button" class="btn btn-sm" id="lib-compartida">Abrir una compartida</button>`);
}
try { prepararCompartir(); } catch (e) { logSilencioso(e); }
const cmpDatos = d => [[({secuencia:"Secuencia didáctica", proyecto:"Proyecto"})[d.modo] || "Clase", nombreMateria(d.v.materia)].filter(Boolean).join(" de "), anioSec(d.v.anio)].filter(Boolean).join(", ");
const cmpTitulo = d => d.modo === "anual" ? ["Planificación anual", nombreMateria(d.v.materia), anioSec(d.v.anio)].filter(Boolean).join(", ") : tituloPlan(d);
/* La hoja como le llega al colega: con el tema escrito y los datos propios en blanco */
function cmpHoja(d, enviar){
  const anual = d.modo === "anual", n = (d.images || []).length;
  return `<div class="cmh"><h3 class="cmh-t">${esc(cmpTitulo(d))}</h3>${anual ? "" : `<p class="cmh-d">${esc(cmpDatos(d))}</p>`}
    <ul class="cmh-bl" aria-label="En blanco"><li>Escuela</li><li>Docente</li><li>Curso</li><li>Fecha</li></ul>
    <p class="cmh-p">${enviar ? "Estos datos van en blanco, y tampoco va lo que anotaste en «Registro de clase»." : "Estos datos vienen en blanco: los completás vos."}${enviar && CMP.info ? cmpQueVa() : n ? ` Trae ${n === 1 ? "una figura" : `${n} figuras`}.` : ""}</p></div>`;
}
function cmpQueVa(){
  const I = CMP.info, s = [];
  const q = [I.est ? (I.est === 1 ? "el nombre de un estudiante" : "nombres de estudiantes") : "", I.prop ? "el nombre de la escuela o de docentes" : "", I.salud ? "datos de salud" : "", I.mail ? "datos de contacto o documentos" : ""].filter(Boolean);
  if (q.length) s.push(`De los textos se ${q.length === 1 && !/nombres|datos/.test(q[0]) ? "sacó" : "sacaron"} ${q.length > 1 ? q.slice(0, -1).join(", ") + " y " + q[q.length - 1] : q[0]}.`);
  if (I.subidas) s.push(I.subidas === 1 ? "La imagen que subiste no se manda." : `Las ${I.subidas} imágenes que subiste no se mandan.`);
  return s.length ? " " + esc(s.join(" ")) : "";
}
function cmpHtmlRet(){
  const L = CMP.info.ret; if (!L.length) return "";
  return `<fieldset class="cmh-ret"><legend>Revisá antes de mandar</legend><p class="hint">${L.length === 1 ? "Esta parte habla" : "Estas partes hablan"} de estudiantes o de su salud. No se ${L.length === 1 ? "manda" : "mandan"}, salvo que lo marques.</p>
    ${L.map(id => `<label class="cmh-ck"><input type="checkbox" data-cmpret="${esc(id)}"${CMP.ok[id] ? " checked" : ""}><span><b>Mandar «${esc(etiquetaDe(id))}»</b><small>${esc(lbCorta(String(CMP.base.v[id] || "").replace(/\s+/g, " "), 130))}</small></span></label>`).join("")}</fieldset>`;
}
const cmpArchPuede = () => { try { return !!(navigator.canShare && window.File && navigator.canShare({files:[new File(["x"], "a.txt", {type:"text/plain"})]})); } catch (e) { return false; } };
function renderCompartir(){
  const P = $("cmp-panel"); if (!P) return;
  const pon = t => { if ($("cmp-t").textContent !== t) $("cmp-t").textContent = t; };
  if (CMP.modo === "enviar"){
    pon("Compartir con un colega"); if (!CMP.data) return;
    const link = cmpLink(), largo = !link || link.length > CMP_LARGO, share = !!navigator.share, arch = cmpArchPuede(), I = CMP.info;
    let qr = ""; if (link && link.length <= CMP_QR){ try { qr = qrSVG(link).svg; } catch (e) { qr = ""; } }
    const bLink = pr => `${share ? `<button type="button" class="btn${pr ? " btn-primary" : ""}" data-cmp="enviar">Mandar el enlace</button>` : link.length <= CMP_QR ? `<a class="btn${pr ? " btn-primary" : ""}" href="${esc(`https://wa.me/?text=${encodeURIComponent(cmpMensaje() + "\n" + link)}`)}" target="_blank" rel="noopener">Mandar por WhatsApp</a>` : ""}<button type="button" class="btn" data-cmp="copiar">Copiar el enlace</button>`;
    const bArch = pr => `${arch ? `<button type="button" class="btn${pr ? " btn-primary" : ""}" data-cmp="archivo">Mandar el archivo</button><button type="button" class="btn" data-cmp="bajar">Descargarlo</button>` : `<button type="button" class="btn${pr ? " btn-primary" : ""}" data-cmp="bajar">Descargar el archivo</button>`}`;
    const abrirA = "Tu colega lo abre en su Lapacho, en «Mis planificaciones», con «Abrir una compartida».", figs = I.solo ? ` ${I.solo === 1 ? "La figura que armaste va" : `Las ${I.solo} figuras que armaste van`} solo en el archivo.` : "";
    P.innerHTML = `${cmpHoja(CMP.data, true)}${cmpHtmlRet()}
      ${largo ? `<section class="cmh-s"><p>${link ? "Cambiaste muchos textos y el enlace quedó muy largo para un chat. Mandá el archivo." : "Desde acá se manda como archivo."} ${abrirA}</p><div class="rsp-bot">${bArch(true)}</div></section>
        ${link ? `<details class="cmh-mas"><summary>Usar el enlace igual</summary><div><p class="hint">Ocupa varias pantallas en el chat.${figs}</p><div class="rsp-bot">${bLink(false)}</div></div></details>` : ""}`
      : `<section class="cmh-s${qr ? " con-qr" : ""}"><div class="cmh-l"><p>Tu colega toca el enlace y la ve antes de guardarla.${figs}</p><div class="rsp-bot">${bLink(true)}</div></div>
        ${qr ? `<div class="cmh-q"><div class="qr-box cmh-qr" role="img" aria-label="Código QR del enlace">${qr}</div><button type="button" class="linkbtn" data-cmp="qr">Ver el QR en grande</button></div>` : ""}</section>
        <details class="cmh-mas"><summary>Mandarla como archivo</summary><div><p class="hint">Sirve si el enlace no abre${I.solo ? " y para que vayan todas las figuras" : ""}. ${abrirA}</p><div class="rsp-bot">${bArch(false)}</div></div></details>`}`;
    return;
  }
  pon("Abrir una planificación compartida");
  const d = CMP.data;
  P.innerHTML = d ? `${cmpHoja(d, false)}
      ${CMP.ya ? `<p class="cmh-ya">Ya la tenés guardada en «Mis planificaciones».</p>` : ""}
      <div class="rsp-bot">${CMP.ya ? `<button type="button" class="btn btn-primary" data-cmp="ir">Abrir la que tenés</button><button type="button" class="btn" data-cmp="aceptar">Guardar otra copia</button>` : `<button type="button" class="btn btn-primary" data-cmp="aceptar">Guardar una copia y abrirla</button><button type="button" class="btn" data-cmp="descartar">No guardarla</button>`}</div>
      <p class="hint">La copia es tuya: lo que cambies no le llega a tu colega. La que tenías abierta queda guardada.</p>
      <details class="cmh-mas" id="cmp-leer"><summary>Leerla completa antes de guardarla</summary><div class="cmh-doc" tabindex="0" role="region" aria-label="La planificación completa"><article class="paper" id="cmp-doc" data-font="serif"></article></div></details>`
    : `<div class="f"><label for="cmp-in">Pegá el enlace que te mandaron</label><textarea id="cmp-in" rows="4" autocomplete="off" spellcheck="false" aria-describedby="cmp-est"></textarea></div>
      <div class="rsp-bot"><button type="button" class="btn btn-primary" data-cmp="ver">Ver qué es</button><label class="btn foto-btn">Elegir el archivo<input type="file" id="cmp-file" accept=".txt,.json,text/plain,application/json" hidden></label></div>`;
}
const cmpDecir = t => { const s = $("cmp-est"); if (s) s.textContent = t || ""; };
function cmpMensaje(){ const d = CMP.data; return `Te comparto mi planificación «${cmpTitulo(d)}»${d.modo === "anual" ? "" : ` (${cmpDatos(d)})`}. Se abre con Lapacho:`; }
async function cmpPreparar(){
  const n = ++CMP.n, {corta, larga} = cmpArmar(), a = await cmpEmpaquetar(corta), b = CMP.info.solo ? await cmpEmpaquetar(larga) : a;
  if (n !== CMP.n) return false;
  CMP.cod = a; CMP.arch = b; CMP.data = larga; return true;
}
/* Lo dudoso se pregunta antes de armar el enlace. Da false si el docente cancela o si no se pudo revisar */
function cmpDudas(){
  const N = cmpSinNombres(CMP.base), S1 = cmpSugeridas(CMP.base), B = CMP.base;
  const T = ALL_IDS.filter(id => !CMP_PRIV.includes(id) && B.v[id] && !(AUTO_IDS.includes(id) && !B.edited[id] && B.v[id] === (S1[id] || ""))).map(id => B.v[id]);
  B.images.forEach(i => { if (i.kind !== "upload") T.push(i.caption || "", i.alt || ""); }); ["key", "planea", "plNombre", "plTema"].forEach(k => T.push(B[k] || ""));
  return new Promise(ok => iaSalida(T.map(N.propios), () => ok(true), () => ok(false)));
}
/* Sin id comparte la que está abierta; con id, una de «Mis planificaciones» */
async function abrirCompartir(id){
  try { save(); } catch (e) { logSilencioso(e); }
  const otra = id && id !== state.planId ? libLeer().find(e => e.id === id) : null;
  if (!otra && state.example){ toast("Primero armá tu planificación: el ejemplo no se comparte."); return; }
  Object.assign(CMP, {modo:"enviar", cod:"", arch:"", data:null, ok:{}, info:null, ya:"", base:null});
  try {
    const f = otra ? JSON.parse(JSON.stringify(otra.data)) : foto(), v = {}; ALL_IDS.forEach(k => { v[k] = typeof f.v[k] === "string" ? f.v[k] : ""; });
    if (!v.materia && !v.tema && !v.nombre) throw new Error("vacia");
    if (otra) cmpMarcas().forEach(k => { if (!f[k]) f["leg" + k.slice(1)] = claveLeg131(v.materia, v.anio, v.tema); });
    CMP.base = {...f, v, edited:{...(f.edited || {})}, images:(f.images || []).filter(i => i && imagenOk(i.src))};
    if (!(await cmpDudas())) return;
    if (!(await cmpPreparar())) return;
  } catch (e) { if (!CMP_ERR[e && e.message]) registrarError("abrirCompartir", e); toast(CMP_ERR[e && e.message] || "No se pudo preparar la planificación para compartir."); return; }
  cmpDecir(""); renderCompartir(); abrirDialogo("compartir");
}
async function cmpRecibir(texto, archivo){
  const n = ++CMP.n; Object.assign(CMP, {modo:"recibir", data:null, cod:"", arch:"", ya:"", base:null, info:null});
  let err = "";
  if (texto != null){
    if (!String(texto).trim()) err = "Pegá primero el enlace.";
    else try { const d = await cmpDecodificar(texto, archivo); if (n !== CMP.n) return; CMP.data = d; CMP.ya = cmpYaEsta(d); } catch (e) { err = CMP_ERR[e && e.message] || CMP_ERR.formato; }
  }
  if (n !== CMP.n) return;
  cmpDecir(""); renderCompartir();
  if (!$("compartir").open) abrirDialogo("compartir");
  if (err){ cmpDecir(err); const i = $("cmp-in"); if (i){ if (!archivo) i.value = String(texto).slice(0, 2000); i.focus(); } }
  else if (texto != null){ const h = $("cmp-t"); h.tabIndex = -1; h.focus({preventScroll:true}); }
}
/* La misma, si ya se guardó y no se cambió */
function cmpYaEsta(d){
  const ids = ALL_IDS.filter(id => !CMP_PRIV.includes(id) && !KEEP_ON_NEW.includes(id) && d.v[id]);
  const e = libLeer().find(e => (e.data.modo || "clase") === d.modo && ids.every(id => (e.data.v[id] || "") === d.v[id]));
  return e ? e.id : "";
}
function cmpAbrir(e){
  CMP.data = null; cerrarDialogo("compartir"); try { cerrarLib(); } catch (x) { logSilencioso(x); }
  cargarPlan(e, e.id); if (document.querySelector(".app.nav-app")) irSeccion("plan");
}
function cmpAceptar(){
  const d = CMP.data; if (!d) return;
  try { save(); } catch (e) { logSilencioso(e); }
  const quiero = {...d.v}, marcas = cmpMarcas();
  /* Lo que no vino se vacía, salvo tus datos de siempre (escuela, docente, ciclo), para que no se mezcle con la que tenías abierta */
  ALL_IDS.forEach(id => { if (d.v[id] == null) d.v[id] = KEEP_ON_NEW.includes(id) && $(id) ? String($(id).value || "") : ""; });
  marcas.forEach(k => { d[k] = 1; d["leg" + k.slice(1)] = ""; });
  d.bibAuto = d.edited.bibliografia ? 0 : 1;
  const e = {id:nuevoPlanId(), upd:Date.now(), data:d}, lib = libLeer();
  lib.unshift(e);
  if (!libGuardar(lib)){ cmpDecir("No se pudo guardar: no queda espacio en este dispositivo."); return; }
  try {
    cmpAbrir(e);
    /* Al abrirla, Lapacho actualiza lo sugerido: lo que quedaría distinto de lo que se leyó acá se deja como lo mandó el colega */
    const dif = Object.keys(quiero).filter(id => $(id).value !== quiero[id]);
    if (dif.length){ dif.forEach(id => { $(id).value = quiero[id]; state.edited[id] = true; }); refresh(); }
    save();
  } catch (err) { registrarError("cmpAceptar", err); }
  toast("Guardada como copia tuya. Completá tu escuela, curso y fecha.");
}
async function cmpCopiar(){
  const t = cmpLink(); let ok = false;
  try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
    const a = document.createElement("textarea"); a.value = t; a.className = "sr-only"; a.readOnly = true; const f = document.activeElement; $("compartir").appendChild(a);
    try { a.select(); ok = document.execCommand("copy"); } catch (e2) { ok = false; }
    a.remove(); if (f && f.focus) f.focus();
  }
  cmpDecir(ok ? "Enlace copiado. Pegalo en el chat o en un correo." : "Este navegador no dejó copiar el enlace. Mandala como archivo.");
}
function cmpArchivo(){
  const d = CMP.data, link = cmpBaseUrl();
  const t = `Planificación de Lapacho: ${cmpTitulo(d)}${d.modo === "anual" ? "" : `\r\n${cmpDatos(d)}`}\r\n\r\nPara abrirla: en Lapacho, entrá a «Mis planificaciones», tocá «Abrir una compartida» y elegí este archivo.${link ? `\r\n${link}` : ""}\r\nNo cambies lo que sigue.\r\n\r\n${CMP.arch}`;
  return {nombre:`planificacion-${slug(d.modo === "anual" ? `anual ${d.v.materia || ""}` : tituloPlan(d))}.txt`, blob:new Blob(["\ufeff" + t], {type:"text/plain"})};
}
async function cmpLeerArchivo(f){
  if (!f) return;
  if (f.size > CMP_MAX_ARCH + 5000){ cmpDecir("Ese archivo es demasiado grande para ser una planificación."); return; }
  let t = ""; try { t = await f.text(); } catch (e) { cmpDecir("No se pudo leer el archivo."); return; }
  if (/^\ufeff?\s*[[{]/.test(t)){ importarLib(f); cerrarDialogo("compartir"); abrirLib(); return; }
  cmpRecibir(t, true);
}
function cmpPintarDoc(){
  const A = $("cmp-doc"); if (!A || A.firstChild || !CMP.data) return;
  A.innerHTML = cmpCon(CMP.data, () => {
    const M = pulirModelo(modeloActual()); /* completa con la escuela y el nombre de quien la abre: acá no van */
    return docHTML(false, {...M, inst:"", datos:(M.datos || []).filter(x => !/^(docente|fecha|escuela|institucion)/.test(norm(x[0] || "")))});
  });
  A.querySelectorAll("[data-goto], button").forEach(x => { ["data-goto", "tabindex", "role", "title"].forEach(a => x.removeAttribute(a)); x.classList.remove("goto"); if (x.tagName === "BUTTON"){ const s = document.createElement("span"); s.className = x.className; s.textContent = x.textContent; x.replaceWith(s); } });
  A.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
}
function bindCompartir(){
  const b = $("btn-compartir"); if (b) b.addEventListener("click", () => abrirCompartir());
  const l = $("lib-compartida"); if (l) l.addEventListener("click", () => { try { cerrarLib(); } catch (e) { logSilencioso(e); } cmpRecibir(null); });
  const LL = $("lib-list"); if (LL) LL.addEventListener("click", e => { const x = e.target.closest("[data-lib-comp]"); if (x){ const id = x.dataset.libComp; cerrarLib(); abrirCompartir(id); } });
  const D = $("compartir"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  D.addEventListener("click", async e => {
    const a = e.target.closest("[data-cmp]"); if (!a) return;
    const k = a.dataset.cmp;
    if (k === "copiar") cmpCopiar();
    else if (k === "enviar" || k === "archivo"){
      const A = k === "archivo" ? cmpArchivo() : null, t = `Planificación: ${cmpTitulo(CMP.data)}`;
      try { await navigator.share(A ? {files:[new File([A.blob], A.nombre, {type:"text/plain"})], title:t} : {title:t, text:cmpMensaje(), url:cmpLink()}); }
      catch (err) { if (!err || err.name !== "AbortError") cmpDecir(A ? "No se pudo mandar desde acá. Descargalo y adjuntalo en el chat." : "No se pudo mandar desde acá. Copiá el enlace y pegalo en el chat."); }
    }
    else if (k === "bajar"){ const A = cmpArchivo(); await guardarArchivo(A.nombre, A.blob, "Archivo descargado. Adjuntalo en el chat o en un correo."); }
    else if (k === "qr"){ /* un diálogo abierto queda por delante de la pantalla grande: se cierra y vuelve después */
      cerrarDialogo("compartir"); const g = $("grande"), mo = new MutationObserver(() => { if (g.hidden){ mo.disconnect(); if (CMP.data && !$("compartir").open){ abrirDialogo("compartir"); const q = D.querySelector('[data-cmp="qr"]'); if (q) q.focus(); } } });
      pantallaGrande(`<div class="cmh-gr"><p>${esc(cmpTitulo(CMP.data))}</p><div class="qr-box">${qrSVG(cmpLink()).svg}</div><p>Escaneá con la cámara del celular</p></div>`); mo.observe(g, {attributes:true, attributeFilter:["hidden"]}); }
    else if (k === "ver") cmpRecibir($("cmp-in").value);
    else if (k === "aceptar") cmpAceptar();
    else if (k === "ir"){ const x = libLeer().find(p => p.id === CMP.ya); if (x){ try { save(); } catch (err) { logSilencioso(err); } cmpAbrir(x); } }
    else if (k === "descartar"){ CMP.data = null; cerrarDialogo("compartir"); }
  });
  D.addEventListener("change", async e => {
    const t = e.target;
    if (t.id === "cmp-file"){ cmpLeerArchivo(t.files[0]); t.value = ""; return; }
    const id = t.dataset.cmpret; if (!id) return;
    CMP.ok[id] = t.checked;
    try { if (!(await cmpPreparar())) return; } catch (err) { registrarError("cmpPreparar", err); return; }
    renderCompartir(); const n = D.querySelector(`[data-cmpret="${id}"]`); if (n) n.focus();
  });
  D.addEventListener("toggle", e => { if (e.target.id === "cmp-leer" && e.target.open) try { cmpPintarDoc(); } catch (err) { registrarError("cmpPintarDoc", err); } }, true);
}
/* La dirección #/abrir/<código> abre la vista previa. El código se quita de la barra enseguida. */
function rtAbrirHash(){
  const m = /^#\/abrir\/(L[01]\.[A-Za-z0-9_-]{8,})$/.exec(location.hash || "");
  if (!m) return rtAbrirHashV55();
  rtPoner("", false);
  if (RT.off){ try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { logSilencioso(e); } }
  cmpRecibir(m[1]);
  return true;
}
function init66(){
  try { bindCompartir(); } catch (e) { registrarError("init66", e, "aviso"); }
  try { CT_RUTAS.push({id:"cmp-enviar", k:["compart"], t:"Compartir una planificación con un colega", d:"Un enlace, un QR o un archivo, sin tus datos personales.", a:() => abrirCompartir(), p:[[/compart\w* (la |una |mi )?(planificacion|clase|secuencia)|pasar(le)? (la |una |mi )?planificacion|mandar(le)? (la |una |mi )?planificacion/, 8]]}); } catch (e) { logSilencioso(e); }
}

