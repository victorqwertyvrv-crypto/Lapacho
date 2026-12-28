/* ============================================================
   Actualización
   ============================================================ */
function renderIntegra(materia){
  state.integra = state.integra.filter(m => m !== materia);
  const html = MATERIAS.filter(([m]) => m !== materia).map(([m, l]) =>
    `<button type="button" class="chip chip-sm" data-integra="${m}" aria-pressed="${state.integra.includes(m)}">${esc(l)}</button>`).join("");
  ["integra", "integra-b"].forEach(id => { const box = $(id); if (box) box.innerHTML = html; });
}
function renderPlanea(){
  const list = $("pl-list");
  if (!list) return;
  const materia = val("materia"), y = ANIO_PLANEA[val("anio")];
  const area = PLANEA_DE_MATERIA[materia];
  const hint = $("pl-hint"), more = $("pl-more"), sel = planeaSel();
  $("pl-count").textContent = sel ? "1 en uso" : "";
  if (!area){
    list.innerHTML = ""; more.hidden = true;
    hint.textContent = materia
      ? `PLaNEA no tiene cuadernillos de ${labelOf("materia")} para el Ciclo Básico. Podés planificar el proyecto desde cero o elegir otro espacio curricular.`
      : "Elegí el espacio curricular para ver los proyectos PLaNEA del área.";
    return;
  }
  let items = PLANEA.filter(p => p.a === area && (state.plAll || !y || p.y === y));
  if (sel && !items.includes(sel)) items = [sel, ...items];
  hint.textContent = `${PLANEA_AREAS[area]}${y && !state.plAll ? `, ${y}.º año` : ", 1.º a 3.º año"}. Al usar uno como base se completan el título, el desafío, el producto, las metas, los contenidos y la secuencia semanal; después podés editar todo.`;
  list.innerHTML = items.map(p => {
    const on = p.k === state.planea;
    return `<div class="pl-card${on ? " on" : ""}">
      <p class="pl-meta">${p.y}.º año · Proyecto ${p.n} · ${p.sem.length} semanas</p>
      <p class="pl-t">${esc(p.t)}</p>
      <p class="pl-prod">${esc(p.prod)}</p>
      <div class="pl-act"><button type="button" class="btn" data-planea="${esc(p.k)}" aria-pressed="${on}">${on ? "En uso · quitar" : "Usar como base"}</button><a class="cat-open" href="${esc(p.u)}" target="_blank" rel="noopener">Abrir cuadernillo</a></div>
    </div>`;
  }).join("");
  more.hidden = !y;
  more.textContent = state.plAll ? `Ver solo ${y}.º año` : "Ver los proyectos de los tres años";
}
const PLANEA_CAMPOS = ["pregunta", "producto", "semanal", "objetivos", "contenidos", "fundamentacion"];
function usarPlanea(k){
  const nom = $("nombre");
  if (state.planea === k){
    state.planea = "";
    if (nom.value === state.plNombre) nom.value = "";
    state.plNombre = "";
    refresh();
    toast("Se quitó el proyecto de base.");
    return;
  }
  const p = PLANEA.find(x => x.k === k);
  if (!p) return;
  state.planea = k;
  if (!nom.value || nom.value === state.plNombre) nom.value = p.t;
  state.plNombre = p.t;
  const semSel = $("semanas");
  if (Array.from(semSel.options).some(o => +o.value === p.sem.length)) semSel.value = String(p.sem.length);
  const temaBase = contItems(p.cont).find(x => !/^eje\b/i.test(x) && x.length < 90);
  const tema = $("tema");
  if (temaBase && (!tema.value || state.example || tema.value === state.plTema)){ tema.value = temaBase; state.plTema = temaBase; state.saberesSel = null; }
  PLANEA_CAMPOS.forEach(id => { delete state.edited[id]; });
  refresh();
  toast(`Proyecto de base: ${p.t}`);
}
function renderSecHint(){
  const N = +val("nclases") || 5, cs = +val("clasesSemana") || 0;
  const fechas = fechasClases(val("fecha"), diasDeClase(), N, deEscPlan(), cursoDelPlan()).fechas;
  document.querySelectorAll("[data-scl]").forEach(el => {
    const n = +el.dataset.scl;
    el.hidden = n > N;
    const h = $("scl-h-" + n);
    if (h) h.textContent = `Clase ${n}` + (fechas[n - 1] ? ` · ${diaCorto(fechas[n - 1])}` : cs ? ` · semana ${Math.ceil(n / cs)}` : "");
  });
  const el = $("sechint");
  if (!el) return;
  const t = val("tiempo");
  el.textContent = `${N} clases${t ? " de " + t : ""}` + (fechas.length === N ? `, del ${diaCorto(fechas[0])} al ${diaCorto(fechas[N - 1])}` : cs ? `, ${cs} por semana: la secuencia ocupa ${Math.ceil(N / cs) === 1 ? "1 semana" : Math.ceil(N / cs) + " semanas"}` : "") + ". Cada clase se sugiere según los contenidos y se puede editar o abrir como planificación aparte.";
}
function renderExtras(){
  const marcar = (attr, lista) => document.querySelectorAll(`[data-${attr}]`).forEach(b => b.setAttribute("aria-pressed", String(lista.includes(b.dataset[attr]))));
  marcar("dia", diasDeClase().map(String));
  const inst = listaCSV("instsel", INST_DEF), tv = listaCSV("transv");
  marcar("instsel", inst); marcar("transv", tv);
  document.querySelectorAll("[data-instf]").forEach(el => { el.hidden = !inst.includes(el.dataset.instf); });
  document.querySelectorAll("[data-transf]").forEach(el => { el.hidden = !tv.includes(el.dataset.transf); });
  const U = nUnidades();
  document.querySelectorAll("[data-uni]").forEach(el => {
    const n = +el.dataset.uni;
    el.hidden = n > U;
    const b = $("uni-b-" + n);
    if (b) b.textContent = val(`an${n}_m`) === "proyecto" ? "Planificar como proyecto" : "Planificar como secuencia";
  });
  const year = +val("ciclo") || new Date().getFullYear();
  const an = $("anhint");
  if (an){
    const c = CAL[year], sem = semanasLectivas(year, deEscPlan()).length;
    an.textContent = c && c.provisorio ? `El calendario escolar ${year} de Tucumán todavía no se publicó: ${c.receso || c.fin ? `los períodos salen de lo que cargaste (${calDice(year)}), en ${sem} semanas` : `los períodos son aproximados (marzo a diciembre, unas ${sem} semanas)`}. Cada unidad se puede abrir como secuencia o proyecto.`
      : c && c.receso ? `${sem} semanas de clase en ${year} según el calendario escolar de Tucumán (receso del ${dm(fechaDe(c.receso[0]))} al ${dm(fechaDe(c.receso[1]))}). Las unidades se reparten según la cantidad de saberes; cada una se puede abrir como secuencia o proyecto.`
      : `No hay calendario escolar cargado para ${year}: los períodos son aproximados (marzo a diciembre). Cada unidad se puede abrir como secuencia o proyecto.`;
  }
  const fh = $("fichahint");
  if (fh) fh.textContent = state.modo === "secuencia"
    ? "La ficha tiene una página por clase, armada con el eje de cada una. Se ve y se descarga eligiendo «Ficha para estudiantes» arriba del documento."
    : "Las consignas salen con renglones para responder. Se ve y se descarga eligiendo «Ficha para estudiantes» arriba del documento.";
  const ih = $("insthint");
  if (ih) ih.textContent = "Los instrumentos marcados se arman como documento aparte, listos para imprimir, en «Instrumentos de evaluación».";
  const rh = $("reghint");
  if (rh) rh.textContent = "Completalo después de dar la clase. Sirve para la residencia y los informes de práctica. No anotes nombres de estudiantes.";
  const vs = $("vista");
  if (vs){
    Array.from(vs.options).forEach(o => { o.disabled = state.modo === "anual" && (o.value === "ficha" || o.value === "registro" || o.value === "slides"); });
    vs.value = vistaEfectiva();
  }
  const sl = vistaEfectiva() === "slides";
  if ($("btn-texto")){ $("m-copiar").hidden = sl; $("btn-pdf").hidden = sl; $("btn-proy").hidden = !sl; $("btn-docx").textContent = sl ? "Descargar PowerPoint" : "Descargar Word"; }
  renderFormato();
}
function renderEtapaHint(){
  const el = $("etapahint");
  if (!el) return;
  const N = +val("semanas") || 6;
  el.textContent = "Fases (PLaNEA recomienda hasta 6 semanas): " + etapasSemanas(N).map((r, i) => `${ETAPAS[i].t} (${semLabel(r).toLowerCase()})`).join(" · ") + ".";
}
/* El ejemplo de la primera vez (Física, «Leyes de Newton») trae un mapa conceptual y dos recursos de educ.ar.
   Cuando el docente cambia la materia o el tema, la planificación deja de ser el ejemplo y esos agregados se quitan,
   así no aparecen en una planificación de otro tema (desde la versión 158). Lo que el docente sumó queda. */
const EJ_RECURSOS = ["https://www.educ.ar/recursos/70065/leyes-de-newton", "https://backend.educ.ar/refactor_resource/get-attachment/1309"];
function quitarEjemplo(){
  state.example = false;
  state.images = (state.images || []).filter(i => !(i && i.kind === "mapa" && i.caption === "Mapa conceptual: " + EXAMPLE.tema));
  state.recursos = (state.recursos || []).filter(u => !EJ_RECURSOS.includes(u));
  try { $("example-note").hidden = true; renderGallery(); } catch (e) { logSilencioso(e); }
}
function refresh(){
  if (state.example && (val("materia") !== EXAMPLE.materia || norm(val("tema")) !== norm(EXAMPLE.tema))) quitarEjemplo();
  const ctx = {materia: val("materia"), anio: val("anio"), tema: val("tema")};
  temaAntes();
  renderIntegra(ctx.materia);
  renderEtapaHint();
  renderSecHint();
  renderExtras();
  const pls = planeaSel();
  if (pls && pls.a !== PLANEA_DE_MATERIA[ctx.materia]){
    if ($("nombre").value === state.plNombre) $("nombre").value = "";
    state.planea = ""; state.plNombre = "";
  }
  renderPlanea();
  const key = ctx.materia + "|" + ctx.anio;
  if (key !== state.saberesKey){ state.saberesKey = key; state.saberesSel = null; }
  const lista = (CURRICULUM[ctx.materia] || {})[ctx.anio] || [];
  const autoSel = autoSaberes(lista, ctx.tema);
  state.lista = lista;
  state.lastAuto = autoSel;
  const sel = (state.saberesSel || autoSel).filter(i => i < lista.length);
  ctx.saberes = sel.map(i => lista[i]);
  renderSaberes(lista, sel, autoSel);

  const sug = ctx.materia ? sugerencias(ctx) : null;
  const cambiados = [];
  AUTO_IDS.forEach(id => {
    const el = $(id);
    if (id === "bibliografia" && !state.edited[id] && el.value.trim() && el.value !== state.bibSug) state.edited[id] = true;
    if (!state.edited[id]){
      const v = sug ? (sug[id] || "") : "";
      if (el.value !== v){ el.value = v; cambiados.push(el); }
      if (id === "bibliografia") state.bibSug = v;
    }
    const tag = $("tag-" + id);
    if (state.edited[id]) tag.innerHTML = `Editado · <button type="button" class="linkbtn" data-restore="${esc(id)}">Volver a la sugerencia</button>`;
    else tag.textContent = sug ? "Sugerido · podés editarlo" : "";
  });

  renderNap();
  const rep = reparto(minutos(val("tiempo")));
  const th = $("timehint");
  if (rep){ th.hidden = false; th.textContent = `Distribución del tiempo: inicio ${rep.ini} min · desarrollo ${rep.des} min · cierre ${rep.cie} min. Se indica en el documento.`; }
  else th.hidden = true;

  if (key !== state.catKey){ state.catKey = key; state.catAll = false; }
  renderCatalogo();
  renderDoc();
  growLote(cambiados);
  scheduleSave();
}

function catScore(c, words){ return score(c.t + " " + c.k, words); }
function catalogoSugerido(materia, tema){
  const pool = CATALOGO.filter(c => c.m.includes(materia) || c.m.includes("*"));
  const words = temaWords(tema);
  const matched = pool.filter(c => !c.g && words.length && catScore(c, words) > 0)
    .sort((a, b) => catScore(b, words) - catScore(a, words));
  const gen = pool.filter(c => c.g && c.m[0] !== "*");
  const generalesTodos = pool.filter(c => c.m[0] === "*");
  return {pool, matched, gen, generalesTodos};
}
function renderCatalogo(){
  const list = $("cat-list");
  if (!list) return;
  const materia = val("materia"), tema = val("tema"), q = val("cat-q");
  let items, hint = "", more = "";
  if (q === "normativa"){
    items = CATALOGO.filter(c => c.k.startsWith("normativa"));
    hint = "Normativa vigente para fundamentar la planificación. Marcá la que cites: pasa a «Fuentes y recursos digitales».";
  } else if (q){
    const words = norm(q).split(/[^a-z0-9ñ]+/).filter(w => w.length > 2).map(w => w.length > 5 ? w.slice(0, 5) : w);
    items = words.length ? CATALOGO.filter(c => score(c.t + " " + c.k + " " + c.f, words) === words.length).slice(0, 30) : [];
    hint = items.length ? `${items.length} resultado${items.length > 1 ? "s" : ""} en todo el catálogo.` : "No encontré recursos con esas palabras.";
  } else if (!materia){
    items = [];
    hint = "Elegí el espacio curricular para ver recursos sugeridos.";
  } else {
    const {pool, matched, gen, generalesTodos} = catalogoSugerido(materia, tema);
    if (state.catAll){
      items = [...matched, ...pool.filter(c => !matched.includes(c))];
      more = "Ver menos";
    } else {
      items = [...matched.slice(0, 8), ...gen.slice(0, 4)];
      if (!matched.length) items = [...items, ...generalesTodos.slice(0, 2)];
      more = `Ver los ${pool.length} recursos de ${labelOf("materia")}`;
    }
    hint = matched.length
      ? `Encontré ${matched.length} recurso${matched.length > 1 ? "s" : ""} relacionado${matched.length > 1 ? "s" : ""} con el tema. Marcá los que vas a usar: pasan a «Fuentes y recursos digitales».`
      : "No encontré recursos específicos del tema; te muestro los generales del área. Probá con el buscador.";
  }
  const selected = state.recursos.map(u => CATALOGO.find(c => c.u === u)).filter(Boolean);
  const extra = selected.filter(c => !items.includes(c));
  items = [...extra, ...items];
  list.innerHTML = items.map(c => {
    const i = CATALOGO.indexOf(c);
    const on = state.recursos.includes(c.u);
    return `<div class="cat-item"><button type="button" class="chip" data-rec="${i}" aria-pressed="${on}">${esc(c.t)}<small>${esc(c.f)}</small></button><a class="cat-open" href="${esc(c.u)}" target="_blank" rel="noopener" aria-label="Abrir ${esc(c.t)}">Abrir</a></div>`;
  }).join("");
  $("cat-hint").textContent = hint;
  const cn = $("cat-norma");
  if (cn) cn.textContent = q === "normativa" ? "Volver a los recursos sugeridos" : "Ver normativa vigente";
  $("cat-count").textContent = state.recursos.length ? `${state.recursos.length} elegido${state.recursos.length > 1 ? "s" : ""}` : "";
  const mb = $("cat-more");
  mb.hidden = !more;
  mb.textContent = more;
}

function renderSaberesV114(lista, sel, autoSel){
  const hint = $("saberes-hint");
  if (!lista.length){
    hint.textContent = "Elegí espacio curricular y año para ver los saberes.";
    $("saberes").innerHTML = "";
    return;
  }
  const orient = +val("anio") >= 10 ? "Saberes orientativos para el Ciclo Orientado, basados en los NAP: ajustalos al diseño de tu orientación. " : "";
  if (orient && !state.saberesSel){ hint.textContent = orient + "Tocá para marcar o desmarcar."; }
  else if (state.saberesSel){
    hint.innerHTML = `Elegidos a mano. <button type="button" class="linkbtn" id="saberes-auto">Volver a la selección según el tema</button>`;
  } else if (autoSel.length){
    hint.textContent = "Marcados según el tema. Tocá para agregar o quitar.";
  } else {
    hint.textContent = val("tema") ? "No encontré coincidencias con el tema: marcá los que correspondan." : "Escribí el tema o marcá los saberes que correspondan.";
  }
  $("saberes").innerHTML = lista.map((item, i) =>
    `<button type="button" class="chip" data-saber="${i}" aria-pressed="${sel.includes(i)}">${esc(item)}</button>`).join("");
}

/* ============================================================
   Documento
   ============================================================ */
function modeloV108(opts){
  const v = val;
  const datos = [
    ["Espacio curricular", labelOf("materia")],
    ["Curso", v("curso") || anioSec(v("anio"))],
    [rotuloDocente(), v("docente")]
  ];
  if (v("coformador")) datos.push(["Docente co-formador", v("coformador")]);
  const proy = state.modo === "proyecto", secu = state.modo === "secuencia", anual = state.modo === "anual";
  const N = +v("semanas") || 6;
  const Nc = +v("nclases") || 5, csq = +v("clasesSemana") || 0;
  const pl = proy ? planeaSel() : null;
  if (proy){
    const integra = state.integra.filter(m => m !== v("materia"));
    if (integra.length) datos.splice(1, 0, ["Espacios que se integran", integra.map(nombreMateria).join(", ")]);
    if (v("nombre") && v("tema")) datos.splice(1, 0, ["Tema", v("tema")]);
    const cs = +v("clasesSemana") || 0;
    const dur = `${N} semanas` + (cs ? `, ${cs} ${cs === 1 ? "clase" : "clases"} por semana` : "") + (v("tiempo") ? ` de ${v("tiempo")}` : "");
    datos.push(["Fecha de inicio", fmtFecha(v("fecha"))], ["Duración", dur], ["Ciclo lectivo", v("ciclo")]);
    if (pl) datos.push(["Proyecto de base", planeaCita(pl)]);
  } else if (anual){
    datos.push(["Carga horaria", v("horas") ? `${v("horas")} horas cátedra semanales` : ""], ["Ciclo lectivo", v("ciclo")]);
  } else if (secu){
    const dur = `${Nc} clases` + (v("tiempo") ? ` de ${v("tiempo")}` : "") + (csq ? `, ${csq} por semana` : "");
    datos.push(["Fecha de inicio", fmtFecha(v("fecha"))], ["Duración", dur], ["Ciclo lectivo", v("ciclo")]);
  } else {
    datos.push(["Fecha", fmtFecha(v("fecha"))], ["Duración", /^\d+$/.test(v("tiempo").trim()) ? v("tiempo").trim() + " min" : v("tiempo")], ["Carácter de la clase", v("caracter")], ["Ciclo lectivo", v("ciclo")]);
  }

  const rep = reparto(minutos(v("tiempo")));
  const tm = n => rep ? ` (${n} min)` : "";
  const saberes = (state.saberesSel || state.lastAuto).filter(i => i < state.lista.length).map(i => state.lista[i]);

  const figs = {inicio:[], desarrollo:[], cierre:[], anexo:[]};
  let nfig = 0;
  igOrdenar();
  state.images.forEach(im => figs[im.momento].push({img:im, n:++nfig}));
  const figsClase = n => [...figs.inicio, ...figs.desarrollo, ...figs.cierre].filter(f => igPos(f.img) === n);

  const secSaberes = {h:"Saberes del diseño curricular", body: saberes.length ? toList(saberes) : "", falta:"Elegí los saberes en el formulario"};
  const napD = napDe(v("materia"), v("anio"));
  const secNap = v("nap") || (napD && napD.grupos.length) ? {h:"Núcleos de Aprendizajes Prioritarios (NAP)", body:v("nap"), falta:"Elegí los NAP en «NAP, propósitos y objetivos»"} : null;
  const conNap = () => secNap ? [secNap, secSaberes] : [secSaberes];
  const secDiversidad = {h:"Atención a la diversidad", sub:[
    {h:"Estudiantes que necesitan más acompañamiento", body:v("apoyo")},
    {h:"Propuesta para el grupo", body:v("general")},
    {h:"Profundización", body:v("avanzada")},
    {h:"Adecuaciones de acceso", body:v("adecuaciones")},
    {h:"DUA · Representación", body:v("dua_rep")},
    {h:"DUA · Acción y expresión", body:v("dua_acc")},
    {h:"DUA · Implicación", body:v("dua_imp")}
  ]};
  const evalSub = [
    {h:"Diagnóstica", body:v("diagnostica")},
    {h:"Formativa", body:v("formativa")},
    {h:"Sumativa", body:v("sumativa")},
    {h:"Instrumentos", body:v("instrumentos")},
    {h:"Criterios", body:v("criterios")}
  ];
  let secs;
  if (proy){
    const sem = etapasSemanas(N);
    const etapaFigs = {0:figs.inicio, 4:figs.desarrollo, 5:figs.cierre};
    const semRows = parseSemanal(v("semanal"));
    secs = [
      {h:"Desafío", body:v("pregunta"), quote:true},
      {h:"Fundamentación", body:v("fundamentacion")},
      {h:"Producto final y difusión", sub:[
        {h:"Producto final", body:v("producto")},
        {h:"Productos intermedios", body:v("intermedios")},
        {h:"Audiencia y difusión", body:v("difusion")}
      ]},
      ...conNap(),
      {h:"Contenidos", body:v("contenidos")},
      {h:"Aportes de cada espacio curricular", body:v("aportes")},
      {h:"Propósitos", body:v("propositos")},
      {h:"Metas de aprendizaje", lead: pl && !state.edited.objetivos ? "Se espera que los estudiantes:" : "Se espera que los estudiantes logren:", body:v("objetivos")},
      {h:"Capacidades", body:v("capacidades")},
      {h:"Competencias", body:v("competencias")},
      {h:"Fases del proyecto",
        table:{head:["Etapa", "Semanas", "Producción esperada"], rows:ETAPAS.map((e, i) => [`${i + 1}. ${e.t}`, semLabel(sem[i]).replace(/^Semanas? /, "") + (v("fecha") ? ` (${rangoSemanas(v("fecha"), sem[i][0], sem[i][1])})` : ""), e.hito])},
        sub:ETAPAS.map((e, i) => ({h:`${i + 1}. ${e.t} · ${semLabel(sem[i]).toLowerCase()}`, body:v(e.id), figs:etapaFigs[i]}))},
      semRows.length ? {h:"Secuencia semanal", table:{head:["Semana", "Pregunta guía"], rows:semRows}, tableOnly:true}
                     : {h:"Secuencia semanal", body:"", falta:"Completar la secuencia semanal"},
      {h:"Organización del trabajo", body:v("organizacion")},
      secDiversidad,
      {h:"Evaluación", sub:[...evalSub, {h:"Rúbrica", rubrica:v("rubrica")}]},
      {h:"Recursos", body:v("recursos")},
      {h:"Bibliografía", body:v("bibliografia"), falta:"Completar bibliografía"}
    ];
  } else if (anual){
    const U = nUnidades();
    const unis = Array.from({length:U}, (_, i) => i + 1).map(n => ({n, t:v(`an${n}_t`), p:v(`an${n}_p`), s:v(`an${n}_s`), m:v(`an${n}_m`)}));
    secs = [
      {h:"Fundamentación", body:v("fundanual")},
      ...(secNap ? [secNap] : []),
      {h:"Propósitos", body:v("propositos")},
      {h:"Objetivos", lead:"Se espera que los estudiantes logren:", body:v("objetivos")},
      {h:"Capacidades", body:v("capacidades")},
      {h:"Competencias", body:v("competencias")},
      {h:"Organización de los saberes", tableOnly:true,
        table:{head:["Unidad", "Período", "Modalidad"], w:[4700, 2700, 1670], rows:unis.map(u => [u.t || `Unidad ${u.n}`, u.p, u.m === "proyecto" ? "Proyecto (ABP)" : "Secuencia didáctica"])}},
      ...cronogramaAnual(unis),
      {h:"Saberes por unidad", sub:unis.map(u => ({h:u.t || `Unidad ${u.n}`, body:u.s, falta:"Completar los saberes de la unidad"}))},
      secDiversidad,
      {h:"Evaluación", sub:evalSub},
      {h:"Recursos", body:v("recursos")},
      {h:"Bibliografía", body:v("bibliografia"), falta:"Completar bibliografía"}
    ];
  } else if (secu){
    const fechasS = fechasClases(v("fecha"), diasDeClase(), Nc, deEscPlan(), cursoDelPlan()).fechas;
    const clases = Array.from({length:Nc}, (_, i) => i + 1).map(n => ({n, t:v(`sc${n}_t`), a:v(`sc${n}_a`), e:v(`sc${n}_e`), f:fechasS[n - 1]}));
    secs = [
      {h:"Fundamentación epistemológica", body:v("fundepi"), falta:"Completar la fundamentación epistemológica"},
      {h:"Fundamentación didáctica", body:v("fundsec")},
      ...conNap(),
      {h:"Contenidos", body:v("contenidos")},
      {h:"Propósitos", body:v("propositos")},
      {h:"Objetivo general", body:v("objgen"), falta:"Completar el objetivo general"},
      {h:"Objetivos específicos", lead:"Se espera que los estudiantes logren:", body:v("objetivos")},
      ...(v("caso") ? [{h:"Problema de cierre", body:lbPunto(cap(v("caso"))), quote:true}] : []),
      {h:"Capacidades", body:v("capacidades")},
      {h:"Competencias", body:v("competencias")},
      {h:"Recorrido de la secuencia", tableOnly:true,
        table: fechasS.length === Nc
          ? {head:["Clase", "Fecha", "Eje", "Evidencia de aprendizaje"], w:[850, 1450, 3650, 3120],
             rows:clases.map(c => [String(c.n), diaCorto(c.f), c.t, c.e])}
          : csq
          ? {head:["Clase", "Semana", "Eje", "Evidencia de aprendizaje"], w:[850, 1150, 3800, 3270],
             rows:clases.map(c => [String(c.n), String(Math.ceil(c.n / csq)), c.t, c.e])}
          : {head:["Clase", "Eje", "Evidencia de aprendizaje"], w:[850, 4500, 3720],
             rows:clases.map(c => [String(c.n), c.t, c.e])}},
      {h:"Desarrollo clase por clase", sub:clases.map((c, i) => ({
        h:`Clase ${c.n}` + (c.f ? ` (${diaCorto(c.f)})` : "") + (c.t ? `: ${c.t}` : ""),
        body:c.a + (c.e ? `\nEvidencia de aprendizaje: ${c.e}` : ""),
        falta:`Completar las actividades de la clase ${c.n}`,
        figs: figsClase(i + 1)}))},
      secDiversidad,
      {h:"Evaluación", sub:evalSub},
      {h:"Recursos", body:v("recursos")},
      {h:"Bibliografía", body:v("bibliografia"), falta:"Completar bibliografía"}
    ];
  } else {
    secs = [
      ...conNap(),
      {h:"Contenidos", body:v("contenidos")},
      {h:"Propósitos", body:v("propositos")},
      {h:"Objetivos", lead:"Se espera que los estudiantes logren:", body:v("objetivos")},
      {h:"Capacidades", body:v("capacidades")},
      {h:"Competencias", body:v("competencias")},
      {h:"Secuencia didáctica", sub:[
        {h:"Inicio" + tm(rep && rep.ini), body:v("inicio"), figs:figs.inicio},
        {h:"Desarrollo" + tm(rep && rep.des), body:v("desarrollo"), figs:figs.desarrollo},
        {h:"Cierre" + tm(rep && rep.cie), body:v("cierre"), figs:figs.cierre}
      ]},
      secDiversidad,
      {h:"Evaluación", sub:evalSub},
      {h:"Recursos", body:v("recursos")},
      {h:"Bibliografía", body:v("bibliografia"), falta:"Completar bibliografía"}
    ];
  }
  const tv = listaCSV("transv");
  if (tv.length){
    const iDiv = secs.indexOf(secDiversidad);
    const secT = {h:"Ejes transversales", sub:[
      ...(tv.includes("esi") ? [{h:"Educación Sexual Integral (Ley 26.150)", body:v("esi")}] : []),
      ...(tv.includes("eai") ? [{h:"Educación Ambiental Integral (Ley 27.621)", body:v("eai")}] : []),
      ...(tv.includes("edig") ? [{h:"Educación digital e inteligencia artificial", body:v("edig")}] : [])]};
    secs.splice(iDiv > -1 ? iDiv + 1 : secs.length, 0, secT);
  }
  const integC = (state.modo === "clase" || secu) ? state.integra.filter(m => m !== v("materia")) : [];
  if (integC.length){
    datos.splice(1, 0, ["Espacios que se integran", integC.map(nombreMateria).join(", ")]);
    const iC = secs.findIndex(x => x.h === "Contenidos");
    secs.splice(iC > -1 ? iC + 1 : secs.length, 0, {h:"Trabajo integrado con otros espacios", sub:[
      {h:"Docentes que participan", body:v("int_docentes"), falta:"Completar los docentes"},
      {h:"Aporte de cada espacio", body:v("int_aportes")},
      {h:"Acuerdos de trabajo conjunto", body:v("int_acuerdos")}]});
  }
  const links = state.recursos.map(u => CATALOGO.find(c => c.u === u)).filter(Boolean);
  if (pl) links.unshift({f:"PLaNEA. UNICEF y Ministerio de Educación de Tucumán", t:`Cuadernillo docente: ${pl.t} (${PLANEA_AREAS[pl.a]}, ${pl.y}.º año)`, u:pl.u});
  if (v("nap") && napD && napD.fuente && !links.some(x => x.u === napD.fuente[1]) && !v("bibliografia").includes(napD.fuente[1])) links.push({f:"Ministerio de Educación de la Nación y Consejo Federal de Educación", t:napD.fuente[0], u:napD.fuente[1]});
  if (v("fuentes") || links.length) secs.push({h:"Fuentes y recursos digitales", body:v("fuentes"), links});
  if (figs.anexo.length) secs.push({h:"Anexo: imágenes", onlyFigs:true, figs:figs.anexo});

  const firmas = v("coformador") ? [[v("docente") || "", "Docente practicante"], [v("coformador"), "Docente co-formador"]] : null;
  if (!(opts && opts.crudo)) secs = aplicarFormato(secs);
  return {inst:v("institucion"), tema:v("tema"), datos, secs, firmas,
    titulo: proy ? "Planificación de proyecto" : secu ? "Planificación de secuencia didáctica" : anual ? "Planificación anual" : "Planificación de clase",
    subtitulo: proy ? (v("nombre") || v("tema")) : anual ? [labelOf("materia"), anioSec(v("anio"))].filter(Boolean).join(" · ") : v("tema"),
    faltaSub: proy ? "Nombre o tema del proyecto" : secu ? "Tema de la secuencia" : anual ? "Espacio curricular y año" : "Tema de la clase"};
}

const EXP = {
  inst:"margin:0;font-size:9pt;letter-spacing:.06em;text-transform:uppercase;color:#555",
  h1:"margin:4pt 0 0;font-size:16pt;font-weight:bold",
  tema:"margin:2pt 0 12pt;font-size:12.5pt",
  table:"border-collapse:collapse;width:100%;margin:0 0 12pt",
  th:"text-align:left;vertical-align:top;padding:3pt 10pt 3pt 0;border-bottom:1px solid #bbb;font-weight:bold;width:38%",
  td:"text-align:left;vertical-align:top;padding:3pt 0;border-bottom:1px solid #bbb",
  get h2(){ return `margin:16pt 0 4pt;font-size:12.5pt;font-weight:bold;color:#${accHex147()}`; },
  h3:"margin:8pt 0 2pt;font-size:11pt;font-weight:bold",
  p:"margin:0 0 4pt",
  lead:"margin:0 0 4pt;font-style:italic",
  ul:"margin:0 0 6pt;padding-left:18pt",
  li:"margin:0 0 2pt",
  figp:"margin:8pt 0 2pt;text-align:center",
  figcap:"margin:0 0 10pt;text-align:center;font-size:9.5pt;font-style:italic;color:#444",
  quote:"margin:0 0 6pt;font-size:12pt;font-style:italic",
  gtable:"border-collapse:collapse;width:100%;margin:2pt 0 10pt",
  gth:"border:1px solid #999;padding:3pt 5pt;text-align:left;vertical-align:top;font-size:9.5pt;font-weight:bold;background:#eef2f0",
  gtd:"border:1px solid #999;padding:3pt 5pt;text-align:left;vertical-align:top;font-size:9.5pt",
  firmas:"width:100%;margin-top:48pt;border-collapse:separate;border-spacing:24pt 0",
  firma:"border-top:1px solid #000;padding-top:4pt;text-align:center;font-size:10pt;width:50%"
};


const DATO_ID = {"Carga horaria":"horas", "Fecha en que se dio":"reg_fecha", "Tiempo real":"reg_tiempo", "Docente":"docente", "Espacio curricular":"materia", "Curso":"anio", "Docente practicante":"docente", "Docente co-formador":"coformador", "Fecha":"fecha", "Fecha de inicio":"fecha", "Duración":"tiempo", "Carácter de la clase":"caracter", "Ciclo lectivo":"ciclo", "Tema":"tema"};
const GOTO_H = {"Fundamentación epistemológica":"fundepi", "Fundamentación didáctica":"fundsec", "Objetivo general":"objgen", "Objetivos específicos":"objetivos", "Problema de cierre":"caso", "Bibliografía":"bibliografia", "Núcleos de Aprendizajes Prioritarios (NAP)":"nap", "Saberes del diseño curricular":"saberes", "Contenidos":"contenidos", "Propósitos":"propositos",
  "Objetivos":"objetivos", "Metas de aprendizaje":"objetivos", "Capacidades":"capacidades", "Competencias":"competencias",
  "Inicio":"inicio", "Desarrollo":"desarrollo", "Cierre":"cierre", "Estudiantes que necesitan más acompañamiento":"apoyo",
  "Propuesta para el grupo":"general", "Profundización":"avanzada", "Adecuaciones de acceso":"adecuaciones",
  "Diagnóstica":"diagnostica", "Formativa":"formativa", "Sumativa":"sumativa", "Instrumentos":"instrumentos", "Criterios":"criterios",
  "Recursos":"recursos", "Desafío":"pregunta", "Fundamentación":"fundamentacion", "Producto final":"producto",
  "Productos intermedios":"intermedios", "Audiencia y difusión":"difusion", "Aportes de cada espacio curricular":"aportes",
  "Organización del trabajo":"organizacion", "Secuencia semanal":"semanal", "Rúbrica":"rubrica", "Fases del proyecto":"etapa1",
  "Atención a la diversidad":"apoyo", "Evaluación":"diagnostica", "Secuencia didáctica":"inicio", "Fuentes y recursos digitales":"fuentes",
  "Anexo: imágenes":"img-tipo", "Producto final y difusión":"producto", "Trabajo integrado con otros espacios":"int_aportes",
  "Docentes que participan":"int_docentes", "Aporte de cada espacio":"int_aportes", "Acuerdos de trabajo conjunto":"int_acuerdos"};
function gotoFor(h){
  const k0 = h.replace(/\s*\(.*$/, "");
  const vista = vistaEfectiva();
  if (vista === "slides") return "";
  if (vista === "ficha"){
    const c = h.match(/^Clase (\d+)/);
    return state.modo === "secuencia" ? (c ? `sc${c[1]}_t` : "") : (k0 === "Para observar" ? "img-tipo" : "ficha");
  }
  if (vista === "inst") return {"Rúbrica":"rubrica", "Lista de cotejo":"cotejo", "Escala de valoración":"escala", "Ticket de salida":"ticket"}[k0] || (/^\d+\. /.test(h) ? "ticket" : "");
  if (vista === "registro") return {"Qué funcionó":"reg_bien", "Qué cambiaría":"reg_cambiar", "Ajustes para la próxima clase":"reg_notas"}[k0] || "";
  if (k0.startsWith("DUA · ")) return {"DUA · Representación":"dua_rep", "DUA · Acción y expresión":"dua_acc", "DUA · Implicación":"dua_imp"}[k0] || "dua_rep";
  if (k0 === "Ejes transversales" || k0.startsWith("Educación Sexual")) return "esi";
  if (k0.startsWith("Educación Ambiental")) return "eai";
  if (k0.startsWith("Educación digital")) return "edig";
  if (state.modo === "anual"){
    if (k0 === "Fundamentación") return "fundanual";
    if (k0 === "Organización de los saberes") return "an1_t";
    if (k0 === "Saberes por unidad") return "an1_s";
    const u = k0.match(/^Unidad (\d+)/);
    if (u) return `an${u[1]}_s`;
  }
  const k = k0.split(" · ")[0];
  if (state.modo === "secuencia"){
    if (k === "Fundamentación") return "fundsec";
    if (k === "Recorrido de la secuencia") return "sc1_t";
    if (k === "Desarrollo clase por clase") return "sc1_a";
    const c = k.match(/^Clase (\d+)/);
    if (c) return `sc${c[1]}_a`;
  }
  if (GOTO_H[k]) return GOTO_H[k];
  const m = k.match(/^(\d)\. /);
  return m ? "etapa" + m[1] : "";
}
function docHTMLV88(exp, M){
  M = M || modeloActual();
  const S = exp ? k => ` style="${EXP[k]}"` : () => "";
  const F = (txt, id) => exp ? `[${esc(txt)}]` : id ? `<button type="button" class="falta" data-goto="${esc(id)}" title="Completar en el formulario">${esc(txt)}</button>` : `<span class="falta">${esc(txt)}</span>`;
  const G = h => { const id = exp ? "" : gotoFor(h); return id ? ` class="goto" data-goto="${esc(id)}" title="Editar en el formulario"` : ""; };
  const Fh = h => txt => F(txt, exp ? "" : gotoFor(h));
  let h = "";
  const E = state.enc || {};
  if (E.logo || E.texto){
    const lineas = (E.texto || "").split("\n").map(l => l.trim()).filter(Boolean).map(esc).join("<br>");
    if (exp){
      const lw = 64, lh = E.w ? Math.round(lw * E.h / E.w) : 64;
      h += `<table style="border-collapse:collapse;margin:0 0 10pt"><tr>${E.logo ? `<td style="padding:0 10pt 0 0;vertical-align:middle"><img src="${esc(E.logo)}" width="${lw}" height="${lh}" alt="Logo"></td>` : ""}<td style="font-size:9pt;color:#555;vertical-align:middle">${lineas}</td></tr></table>`;
    } else h += `<div class="d-enc">${E.logo ? `<img src="${esc(E.logo)}" alt="Logo de la escuela">` : ""}${lineas ? `<div>${lineas}</div>` : ""}</div>`;
  }
  h += `<p class="d-inst"${S("inst")}>${M.inst ? esc(M.inst) : F("Institución", "institucion")}</p>`;
  h += `<h1 class="d-title"${S("h1")}>${esc(M.titulo)}</h1>`;
  h += `<p class="d-tema"${S("tema")}>${M.subtitulo ? esc(M.subtitulo) : F(M.faltaSub, state.modo === "proyecto" ? "nombre" : "tema")}</p>`;
  const tablaHTML = (head, rows) => `<div class="d-table-wrap" tabindex="0" role="region" aria-label="Tabla de ${esc(head.filter(Boolean).slice(0, 3).join(", "))}; se desplaza hacia los costados"><table class="d-table"${S("gtable")}><thead><tr>${head.map(c => `<th${S("gth")}>${esc(c)}</th>`).join("")}</tr></thead><tbody>` +
    rows.map(r => `<tr>${head.map((_, i) => `<td${S("gtd")}>${esc(r[i] || "")}</td>`).join("")}</tr>`).join("") + `</tbody></table></div>`;
  const rubricaHTML = txt => {
    const {head, rows} = parseRubrica(txt);
    return rows.length ? tablaHTML(head, rows) : `<p${S("p")}>${F("Completar la rúbrica", "rubrica")}</p>`;
  };
  if (M.datos.length) h += `<table class="d-datos"${S("table")}><tbody>` + M.datos.map(([k, v]) =>
    `<tr><th${S("th")}>${esc(k)}</th><td${S("td")}>${v ? esc(v) : F("Completar", DATO_ID[k])}</td></tr>`).join("") + `</tbody></table>`;
  const figsHTML = list => (list || []).map(({img, n}) => {
    const cap = `Figura ${n}. ${img.caption || ""}`.trim();
    if (exp){
      const w = Math.round(480 * figFrac(img)), hgt = Math.round(w * (img.h || 3) / (img.w || 4));
      return `<p${S("figp")}><img src="${esc(img.png || img.src)}" width="${w}" height="${hgt}" alt="${esc(img.alt || img.caption || "")}"></p><p${S("figcap")}>${esc(cap)}</p>`;
    }
    return `<figure><img src="${esc(img.src)}"${figFrac(img) < 1 ? ` style="width:${Math.round(figFrac(img) * 100)}%"` : ""} alt="${esc(img.alt || img.caption || "")}"><figcaption>${esc(cap)}</figcaption></figure>`;
  }).join("");
  const lineasHTML = n => exp ? Array.from({length:n}, () => `<p style="margin:0;border-bottom:1px solid #999;line-height:20pt">&nbsp;</p>`).join("")
    : `<div class="d-lineas">${"<span></span>".repeat(n)}</div>`;
  M.secs.forEach(sec => {
    if (sec.pageBreak) h += exp ? `<br style="page-break-before:always">` : `<hr class="d-corte">`;
    if (sec.h && !sec.sinH) h += `<h2${S("h2")}${G(sec.h)}>${esc(sec.h)}</h2>`;
    if (sec.der || sec.ref){ h += (sec.body || "").split("\n").filter(l => l.trim()).map(l => `<p style="${sec.der ? "text-align:right" : "font-weight:bold"};margin:0 0 6pt">${esc(l)}</p>`).join(""); return; }
    if (sec.lead) h += `<p class="d-lead"${S("lead")}>${esc(sec.lead)}</p>`;
    if (sec.table) h += tablaHTML(sec.table.head, sec.table.rows);
    if (sec.onlyFigs) h += figsHTML(sec.figs);
    else if (sec.tableOnly) {}
    else if (sec.quote) h += sec.body ? `<p class="d-quote"${S("quote")}>${esc(sec.body)}</p>` : `<p${S("p")}>${F("Completar", gotoFor(sec.h))}</p>`;
    else if (sec.sub) sec.sub.forEach(sb => {
      h += `<h3${S("h3")}${G(sb.h)}>${esc(sb.h)}</h3>`;
      if ("rubrica" in sb){ h += rubricaHTML(sb.rubrica); return; }
      if (sb.body || (!sb.lineas && sb.h)) h += blockHTML(sb.body, sb.falta, S, Fh(sb.h));
      if (sb.lineas) h += lineasHTML(sb.lineas);
      h += figsHTML(sb.figs);
    });
    else {
      if (sec.body || !(sec.lineas || sec.links && sec.links.length)) h += blockHTML(sec.body, sec.falta, S, Fh(sec.h));
      if (sec.lineas) h += lineasHTML(sec.lineas);
      if (sec.links && sec.links.length){
        h += `<ul class="d-links"${S("ul")}>` + sec.links.map(c =>
          `<li${S("li")}>${esc(c.f)}. <i>${esc(c.t)}</i>. <a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.u)}</a></li>`).join("") + `</ul>`;
      }
    }
  });
  if (M.firmas){
    if (exp){
      h += `<table${S("firmas")}><tr>` + M.firmas.map(([n, r]) => `<td${S("firma")}>${esc(n)}<br>${esc(r)}</td>`).join("") + `</tr></table>`;
    } else {
      h += `<div class="firmas">` + M.firmas.map(([n, r]) => `<div class="firma">${n ? esc(n) : "&nbsp;"}<small>${esc(r)}</small></div>`).join("") + `</div>`;
    }
  }
  if (exp){
    const font = state.docFont === "sans" ? "Calibri,Arial,sans-serif" : "Georgia,'Times New Roman',serif";
    return `<div style="font-family:${font};font-size:11pt;line-height:1.4;color:#111">${h}</div>`;
  }
  return h;
}

function docTextV121(M){
  M = M || modeloActual();
  const out = [];
  const bullet = s => s.replace(/^\s*(?:[-*·•])\s+/, "• ");
  const body = (b, falta) => b ? b.split("\n").map(l => l.trim()).filter(Boolean).map(bullet) : [`[${falta || "Completar"}]`];
  out.push((M.inst || "[Institución]").toUpperCase());
  out.push(M.titulo.toUpperCase());
  out.push(M.subtitulo || `[${M.faltaSub}]`);
  out.push("");
  M.datos.forEach(([k, v]) => out.push(`${k}: ${v || "[Completar]"}`));
  const figLines = list => (list || []).map(({img, n}) => `[Figura ${n}. ${img.caption || "Imagen"}]`);
  const rubricaLines = txt => { const {head, rows} = parseRubrica(txt);
    return rows.map(r => `• ${r[0]}. ` + head.slice(1).map((hd, i) => `${hd}: ${r[i + 1] || ""}`).join(" / ")); };
  M.secs.forEach(sec => {
    out.push("", ...(sec.h && !sec.sinH ? [sec.h.toUpperCase()] : []));
    if (sec.der || sec.ref){ out.push(...(sec.body || "").split("\n").filter(l => l.trim())); return; }
    if (sec.lead) out.push(sec.lead);
    if (sec.table) sec.table.rows.forEach(r => out.push(`• ${r.join(" · ")}`));
    if (sec.onlyFigs) out.push(...figLines(sec.figs));
    else if (sec.tableOnly) {}
    else if (sec.quote) out.push(sec.body || "[Completar]");
    else if (sec.sub) sec.sub.forEach((sb, i) => {
      out.push("");
      out.push(sb.h + (sb.lineas ? "" : ":"), ...("rubrica" in sb ? rubricaLines(sb.rubrica) : [...(sb.body || !sb.lineas ? body(sb.body, sb.falta) : []), ...(sb.lineas ? Array(sb.lineas).fill("______________________________________________") : []), ...figLines(sb.figs)]));
    });
    else {
      if (sec.body || !(sec.lineas || sec.links && sec.links.length)) out.push(...body(sec.body, sec.falta));
      if (sec.lineas) out.push(...Array(sec.lineas).fill("______________________________________________"));
      (sec.links || []).forEach(c => out.push(`• ${c.f}. ${c.t}. ${c.u}`));
    }
  });
  if (M.firmas){
    out.push("", "", "");
    M.firmas.forEach(([n, r]) => out.push("______________________________", n, r, ""));
  }
  return out.join("\n").trim() + "\n";
}

function renderDocV63(){ $("doc").innerHTML = vistaEfectiva() === "slides" ? slidesHTML() : docHTML(false, modeloActual()); $("doc").dataset.vista = vistaEfectiva(); renderPendientes(); }

/* Datos que faltan: aviso arriba del documento y en cada sección */
function pendientes(){
  const p = [], add = (id, l) => p.push({id, l});
  const proy = state.modo === "proyecto";
  if (!val("institucion")) add("institucion", "Institución");
  if (!val("materia")) add("materia", "Espacio curricular");
  if (!val("anio") && !val("curso")) add("anio", "Año");
  const anual = state.modo === "anual";
  if (!anual && (proy ? !(val("nombre") || val("tema")) : !val("tema"))) add(proy ? "nombre" : "tema", proy ? "Título del proyecto" : "Tema");
  if (!val("docente")) add("docente", "Docente");
  if (!anual && !val("fecha")) add("fecha", proy || state.modo === "secuencia" ? "Fecha de inicio" : "Fecha");
  if (anual && !val("horas")) add("horas", "Carga horaria");
  if (!anual && val("materia") && val("anio") && !(state.saberesSel || state.lastAuto).length) add("saberes", "Saberes");
  if (!val("bibliografia")) add("bibliografia", "Bibliografía");
  return p;
}
const SEC_DE = {};
FORM.forEach((sec, i) => sec.fields.forEach(f => { if (f.id) SEC_DE[f.id] = i; if (f.type === "saberes") SEC_DE.saberes = i; }));
function renderPendientes(){
  const box = $("pend");
  if (!box) return;
  const p = pendientes();
  const vista = vistaEfectiva();
  const avisos = avisosCalendario();
  box.innerHTML = (vista !== "plan"
    ? (vista === "slides" ? `<span>Estás viendo: <b>${VISTAS[vista]}</b>. «Proyectar» la muestra en pantalla completa (flechas para avanzar) y también se descarga en PowerPoint.</span>`
      : `<span>Estás viendo: <b>${VISTAS[vista]}</b>. Las descargas y los botones de copiar usan esta vista.</span>`)
    : p.length
    ? `<b>Falta completar:</b>` + p.map(x => `<button type="button" data-goto="${esc(x.id)}">${esc(x.l)}</button>`).join("")
    : `<span class="ok">Datos completos.</span> Revisá el texto y descargalo o copialo.`) +
    avisos.map(a => `<p class="aviso">${esc(a)}</p>`).join("") + (vista === "plan" || vista === "ficha" || vista === "inst" ? resumenDevolucion() : "");
  const cuenta = {};
  p.forEach(x => { const i = SEC_DE[x.id]; if (i != null) cuenta[i] = (cuenta[i] || 0) + 1; });
  FORM.forEach((_, i) => { const el = $("sumh-" + i); if (el) el.textContent = cuenta[i] ? (cuenta[i] === 1 ? "Falta 1 dato" : `Faltan ${cuenta[i]} datos`) : ""; });
}
function irACampo(id){
  if (id === "img-tipo") id = "img-donde";
  const el = $(id);
  if (!el) return;
  if (window.matchMedia("(max-width: 999px)").matches && $("app").dataset.view !== "form") setView("form");
  if (el.closest("details.sec.opc") && !state.opcAbiertas){ state.opcAbiertas = true; aplicarOpc(); guardarPref(); }
  for (let det = el.closest("details"); det; det = det.parentElement && det.parentElement.closest("details")) if (!det.open){ det.open = true; growAll(det); }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({behavior: reduce ? "auto" : "smooth", block:"center"});
  const foco = id === "saberes" ? el.querySelector("button") : el;
  setTimeout(() => { try { if (foco) foco.focus({preventScroll:true}); } catch (e) { logSilencioso(e); } }, reduce ? 0 : 320);
  el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
}

/* Las cajas de texto crecen con el contenido */
/* Desde la versión 212, si el navegador lo permite, crecen solos con «field-sizing» y no hace falta medirlos. */
const CRECE_SOLO = !!(window.CSS && CSS.supports && CSS.supports("field-sizing", "content"));
function creceSolo(el){
  if (!el || el.tagName !== "TEXTAREA") return;
  if (!el.classList.contains("lp-crece")){
    el.style.setProperty("--ren", String(el.rows || 2));
    el.classList.add("lp-crece"); if (el.rows > 2) el.classList.add("lp-ren");
  }
  if (el.style.height) el.style.height = "";
}
function grow(el){
  if (CRECE_SOLO){ creceSolo(el); return; }
  if (!el || el.tagName !== "TEXTAREA" || !el.offsetParent) return;
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight + 2, 560) + "px";
}
/* Ajusta varios cuadros de texto juntos: primero escribe, después mide todos y recién ahí fija las alturas,
   así el navegador calcula el diseño una sola vez en lugar de una por cuadro (versión 77). */
function growLote(L){
  if (CRECE_SOLO){ [...L].forEach(creceSolo); return; }
  const T = [...L].filter(el => el && el.tagName === "TEXTAREA" && el.offsetParent);
  T.forEach(el => { el.style.height = "auto"; });
  const H = T.map(el => Math.min(el.scrollHeight + 2, 560));
  T.forEach((el, i) => { el.style.height = H[i] + "px"; });
}
function growAll(root){ growLote((root || document).querySelectorAll("textarea")); }

