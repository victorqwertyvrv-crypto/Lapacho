const NOV_KEY = "planificador-novedades-visto";
function renderNovedades(){
  const u = NOVEDADES[0];
  if (!u) return;
  let visto = "";
  try { visto = localStorage.getItem(NOV_KEY) || ""; } catch (e) { logSilencioso(e); }
  if (visto === (u.id || u.fecha)) return;
  const [y, m, d] = u.fecha.split("-");
  $("nov-t").textContent = `Novedades del ${+d}/${+m}/${y}`;
  $("nov-list").innerHTML = u.items.map(i => `<li>${esc(i)}</li>`).join("");
  $("nov").hidden = false;
}


/* ============================================================
   Sugerencias extra: instrumentos, ficha, DUA, ejes transversales y planificación anual
   ============================================================ */
const GRUPO = {filosofia:"cs", psicologia:"cs", sociologia:"cs", economia:"cs", informatica:"gen", comunicacion:"len", fisica:"cn", quimica:"cn", biologia:"cn", matematica:"mat", historia:"cs", geografia:"cs", etica:"cs", lengua:"len", ingles:"len"};
const grupoDe = m => GRUPO[m] || "gen";
const DUA_REC = {cn:"simulaciones, experiencias y videos breves", mat:"material concreto, gráficos y GeoGebra", cs:"mapas, imágenes, fuentes y líneas de tiempo", len:"audios, lecturas en voz alta y organizadores gráficos", gen:"imágenes, videos breves y esquemas"};
const FICHA_PRACTICA = {
  cn:"Resolvé la situación problemática que te propone tu docente: anotá los datos, la incógnita, el planteo y el resultado con sus unidades.",
  mat:"Resolvé los ejercicios propuestos mostrando todo el procedimiento y verificá tus resultados.",
  cs:"Leé la fuente que te da tu docente y respondé: ¿quién la produjo, cuándo y con qué intención? ¿Qué información aporta sobre el tema?",
  len:"Leé el texto propuesto, marcá las ideas principales y escribí un resumen de no más de diez líneas.",
  gen:"Realizá la actividad propuesta y explicá cómo la resolviste."
};
const TRANSV = {
  cn:{esi:["Cuidar el cuerpo y la salud: relacionar {t} con el cuidado del propio cuerpo y la prevención de riesgos.","Garantizar la equidad de género: visibilizar el aporte de científicas y repartir los roles de laboratorio sin estereotipos."],
      eai:["Analizar el impacto ambiental vinculado con {t}: uso de la energía, recursos naturales y residuos.","Proponer una acción concreta de cuidado del ambiente en la escuela o el barrio."]},
  mat:{esi:["Garantizar la equidad de género: roles rotativos en los grupos y distribución equitativa de la palabra.","Respetar la diversidad: valorar distintas estrategias de resolución."],
       eai:["Trabajar con datos ambientales reales (consumo de agua, residuos, energía) y analizarlos con herramientas matemáticas.","Comunicar los resultados con gráficos para promover hábitos sustentables."]},
  cs:{esi:["Ejercer nuestros derechos: analizar cómo {t} se vincula con la conquista o la vulneración de derechos.","Respetar la diversidad y la equidad de género: considerar las experiencias de mujeres y de distintos grupos sociales."],
      eai:["Analizar la relación entre sociedad y naturaleza en {t}: uso de los recursos y conflictos ambientales.","Reconocer problemáticas ambientales del territorio local y a sus actores."]},
  len:{esi:["Lectura crítica de estereotipos de género y de discursos discriminatorios en textos y medios.","Valorar la afectividad: lectura y escritura de textos que aborden emociones y vínculos."],
       eai:["Lectura y producción de textos sobre problemáticas ambientales locales.","Argumentar en defensa del ambiente en debates o cartas de lectores."]},
  gen:{esi:["Respetar la diversidad: acuerdos de convivencia y trabajo en grupos heterogéneos.","Garantizar la equidad de género en la participación y en los roles."],
       eai:["Vincular {t} con el cuidado del ambiente y el uso responsable de los recursos.","Promover hábitos sustentables en la escuela."]}
};
function sugerenciasExtra(ctx, g, t, contTxt, critArr){
  const gr = grupoDe(ctx.materia), items = itemsLista(contTxt);
  const crit = critArr.map(sinPunto);
  const o = {
    rubrica: ["Criterio | Destacado | Logrado | En proceso | Inicial",
      ...crit.slice(0, 4).map(c => `${c} | Lo hace con precisión y autonomía, y lo fundamenta | Lo hace correctamente | Lo hace con ayuda o con algunos errores | Todavía no lo logra`)].join("\n"),
    cotejo: [...crit, "Entrega las actividades en tiempo y forma", "Participa y respeta los acuerdos de trabajo"].join("\n"),
    escala: crit.join("\n"),
    ticket: [`¿Qué fue lo más importante que aprendiste hoy sobre ${t}?`,
      items[0] ? `Explicá con un ejemplo qué es ${lcFirst(items[0])}.` : `Dá un ejemplo de la vida cotidiana relacionado con ${t}.`,
      "¿Qué te costó más? ¿Qué pregunta te quedó?"].join("\n"),
    ficha: [`Observá la situación que presenta tu docente sobre ${t} y respondé: ¿qué creés que ocurre? ¿Por qué?`,
      ...items.slice(0, 2).map(c => `Explicá con tus palabras qué es ${lcFirst(c)} y dá un ejemplo de la vida cotidiana.`),
      FICHA_PRACTICA[gr],
      `Justificá con tus palabras por qué ${t} sirve para entender algo que pasa cerca de tu casa o de la escuela.`,
      "Escribí dos cosas que aprendiste hoy y una pregunta que te quedó."].join("\n"),
    dua_rep: toList([`Presentar ${t} en distintos formatos: explicación oral, esquema en el pizarrón y ${DUA_REC[gr]}.`,
      "Glosario visible con el vocabulario específico del tema.",
      "Recuperar conocimientos previos con ejemplos cercanos antes de introducir conceptos nuevos."]),
    dua_acc: toList(["Ofrecer más de una forma de mostrar lo aprendido: escrita, oral, con un esquema o con una producción digital.",
      "Consignas desagregadas en pasos, con un ejemplo resuelto como modelo.",
      "Herramientas de apoyo disponibles: calculadora, organizadores gráficos, corrector o lector de texto."]),
    dua_imp: toList([`Vincular ${t} con situaciones de la vida cotidiana y con los intereses del grupo.`,
      "Dar opciones para elegir entre actividades o formas de agrupamiento.",
      "Explicitar la meta de cada clase y ofrecer devoluciones frecuentes."]),
    esi: toList(fill(TRANSV[gr].esi, t)),
    eai: toList(fill(TRANSV[gr].eai, t)),
    edig: toList(fill(["Usar herramientas digitales y de inteligencia artificial con criterio: verificar la información sobre {t} con fuentes confiables y citar de dónde sale.",
      "Cuidar los datos personales: no cargar nombres, fotos ni producciones de otras personas en aplicaciones sin autorización.",
      "Declarar cuándo y para qué se usó una herramienta de IA en los trabajos."], t))
  };
  return mejorarExtra(o, ctx, t, items, crit);
}

/* Planificación anual */
function listaAnual(){ return (CURRICULUM[val("materia")] || {})[val("anio")] || []; }
function nUnidades(){
  const lista = listaAnual(), pedido = +val("nunidades");
  const base = pedido || Math.max(3, Math.min(8, lista.length || 3));
  return Math.max(1, Math.min(8, lista.length ? Math.min(base, lista.length) : base));
}
function nombreUnidad(gr){
  const partes = gr.map(x => x.includes(":") ? x.split(":")[0].trim() : "").filter(x => x && x.length < 50);
  if (partes.length === gr.length) return listaNatural(partes.slice(0, 3));
  return sinPunto(gr[0]).split(/\s+/).slice(0, 7).join(" ").replace(/[,;:]$/, "");
}
function periodoUnidad(w1, w2, n){
  const vie = new Date(w2); vie.setDate(vie.getDate() + 4);
  const m1 = MESES[w1.getMonth()], m2 = MESES[vie.getMonth()];
  return `${cap(m1)}${m1 !== m2 ? " a " + m2 : ""} (${n === 1 ? "1 semana" : n + " semanas"})`;
}
function sugerenciasAnual(ctx, g){
  const lista = listaAnual();
  const o = {};
  const U = nUnidades();
  const year = +val("ciclo") || new Date().getFullYear();
  const sem = semanasLectivas(year, deEscPlan());
  const grupos = Array.from({length:U}, () => []);
  lista.forEach((s, i) => grupos[Math.min(U - 1, Math.floor(i * U / lista.length))].push(s));
  let acc = 0;
  for (let n = 1; n <= 8; n++){
    const gr = grupos[n - 1];
    if (!gr || !gr.length){ o[`an${n}_t`] = n <= U ? `Unidad ${n}` : ""; o[`an${n}_p`] = ""; o[`an${n}_s`] = ""; o[`an${n}_m`] = "secuencia"; continue; }
    const a = Math.min(sem.length - 1, Math.round(acc / lista.length * sem.length));
    acc += gr.length;
    const b = Math.max(a, Math.min(sem.length - 1, Math.round(acc / lista.length * sem.length) - 1));
    o[`an${n}_t`] = `Unidad ${n}: ${nombreUnidad(gr)}`;
    o[`an${n}_p`] = sem.length ? periodoUnidad(sem[a], sem[b], b - a + 1) : "";
    o[`an${n}_s`] = toList(gr);
    o[`an${n}_m`] = n % 3 === 0 ? "proyecto" : "secuencia";
  }
  const c = CAL[year];
  const mat = nombreMateria(ctx.materia) || "el espacio curricular";
  o.fundanual = [
    `La planificación organiza los saberes de ${mat}${ctx.anio ? " de " + anioSec(ctx.anio) : ""} del ciclo lectivo ${year} en ${U} unidades. Combina secuencias didácticas y proyectos, de modo que los estudiantes trabajen los contenidos de manera progresiva y los pongan en juego en producciones con sentido.`,
    c && c.inicio ? `Se consideran ${sem.length} semanas de clase según el calendario escolar de Tucumán: inicio el ${dm(fechaDe(c.inicio))}, receso invernal del ${dm(fechaDe(c.receso[0]))} al ${dm(fechaDe(c.receso[1]))} y cierre el ${dm(fechaDe(c.fin))}. Los períodos son orientativos y se ajustan según el avance del grupo.`
      : "Los períodos de cada unidad son orientativos y se ajustan según el calendario escolar y el avance del grupo."
  ].join("\n");
  if (state.modo === "anual"){
    o.diagnostica = toList(["Evaluación diagnóstica al inicio del año sobre los saberes previos necesarios.", "Indagación de ideas previas al comenzar cada unidad."]);
    o.formativa = toList(["Seguimiento de las evidencias de aprendizaje de cada secuencia y de los productos intermedios de los proyectos.", "Devoluciones orales y escritas a lo largo de cada unidad.", "Autoevaluación al cierre de cada unidad."]);
    o.sumativa = toList(["Evaluación integradora al cierre de cada unidad.", "Presentación y evaluación de los productos finales de los proyectos con rúbrica.", "La calificación de cada período considera el proceso y los productos."]);
  }
  return o;
}

/* Ficha por clase en el modo secuencia */
function consignasClase(c, n, N, t){
  if (/^Problema de cierre/i.test(c.t || "")) return ["Leé el caso y anotá qué pasó, con tus palabras.", "Armá un cuadro de dos columnas: lo que explica lo que estudiamos y los otros factores (diseño, mantenimiento, decisiones de las personas).", "Explicá el caso con los conceptos de la secuencia. Si hace falta, incluí los cálculos con sus unidades.", "¿Qué se podría haber hecho distinto? Justificá tu respuesta.", "Volvé a lo que pensabas en la primera clase: ¿qué cambió?"];
  const eje = lcFirst(String(c.t || t).replace(/^(Presentación y saberes previos|Integración|Aplicación|Evaluación y cierre de la secuencia)\s*:?\s*/i, "") || t);
  const q = [];
  if (n === 1) q.push(contraer(`¿Qué sabés sobre ${temaArt(t)}? Escribí tus ideas y una pregunta que te gustaría responder.`));
  else if (n === N) q.push("Repasá tus fichas anteriores y anotá las ideas más importantes de la secuencia.");
  else q.push("Escribí en dos o tres líneas qué recordás de la clase anterior.");
  const delLib = [...String(c.a || "").matchAll(/del libreto: «([^»]{8,220})»/g)].map(m => { const x = m[1].replace(/…$/, "").trim(); return /[.?!]$/.test(x) ? x : x + "."; }).slice(0, 4);
  if (n < N) q.push(...(delLib.length ? delLib : ["Realizá la actividad propuesta en clase y anotá tus observaciones, datos o resultados."]), /^¿/.test(eje) ? `Respondé con tus palabras: ¿${cap(eje.slice(1))} Incluí un ejemplo.` : contraer(`Explicá con tus palabras qué aprendiste sobre ${temaArt(eje)}. Incluí un ejemplo.`), contraer(`Justificá: ¿dónde ${/^¿/.test(eje) ? "aparece lo que trabajamos hoy" : taVerbo(eje, "aparece ", "aparecen ") + temaArt(eje)} en tu vida cotidiana y por qué?`));
  else q.push("Resolvé la actividad de evaluación que te entrega tu docente.");
  if (norm(c.e || "").includes("ticket")) q.push("Respondé en pocas líneas la pregunta clave de la clase (ticket de salida).");
  if (n === N) q.push("Escribí tres cosas que aprendiste, dos que te costaron y una pregunta que te quedó.");
  return q;
}

/* ============================================================
   Vistas del documento: planificación, ficha, instrumentos y registro
   ============================================================ */
const VISTAS = {plan:"Planificación", libreto:"Libreto para repasar la clase", ficha:"Ficha para estudiantes", inst:"Instrumentos de evaluación", registro:"Registro de clase", slides:"Presentación para el aula"};
function vistaEfectiva(){
  const v = state.vista || "plan";
  if (state.modo === "anual" && (v === "ficha" || v === "registro" || v === "slides")) return "plan";
  if ((state.modo === "anual" || state.modo === "proyecto") && v === "libreto") return "plan";
  return VISTAS[v] ? v : "plan";
}
const consignasDe = txt => (txt || "").split("\n").map(l => l.replace(/^\s*(?:[-•*·]|\d+[.)])\s+/, "").trim()).filter(Boolean);
function listaCSV(id, def){ const v = val(id); return v ? v.split(",").filter(Boolean) : (def || []); }
const INST_DEF = ["rubrica", "ticket"];
const BLANCO = " ";
function modeloActual(){
  const v = vistaEfectiva();
  return v === "libreto" ? modeloLibreto() : v === "ficha" ? modeloFicha() : v === "inst" ? modeloInstrumentos() : v === "registro" ? modeloRegistro() : modelo();
}
function temaVisible(){ return state.modo === "proyecto" ? (val("nombre") || val("tema")) : val("tema"); }
function modeloFichaV111(){
  const v = val, tema = temaVisible();
  const datos = [["Espacio curricular", labelOf("materia")], ["Curso", v("curso") || anioSec(v("anio"))], ["Nombre y apellido", BLANCO], ["Fecha", BLANCO]];
  let secs;
  const lineaNombre = "Nombre y apellido: ______________________________   Fecha: ____________";
  if (state.modo === "secuencia"){
    const N = +v("nclases") || 5;
    secs = Array.from({length:N}, (_, i) => i + 1).map(n => {
      const c = {t:v(`sc${n}_t`), e:v(`sc${n}_e`), a:v(`sc${n}_a`)};
      return {h:`Clase ${n}` + (c.t ? `: ${c.t}` : ""), pageBreak:n > 1, lead:n > 1 ? lineaNombre : "",
        sub:consignasClase(c, n, N, v("tema") || "el tema").map((q, k) => ({h:`${k + 1}. ${q}`, lineas:4}))};
    });
  } else {
    const qs = consignasDe(v("ficha"));
    secs = [];
    if (v("ficha_img") !== "no" && state.images.length) secs.push({h:"Para observar", onlyFigs:true, figs:state.images.map((img, i) => ({img, n:i + 1}))});
    secs.push(qs.length ? {h:"Actividades", sub:qs.map((q, k) => ({h:`${k + 1}. ${q}`, lineas:4}))} : {h:"Actividades", body:"", falta:"Escribí las consignas de la ficha"});
  }
  return {inst:v("institucion"), datos, secs, firmas:null, titulo:"Ficha de trabajo", subtitulo:tema, faltaSub:"Tema"};
}
function modeloInstrumentosV108(){
  const v = val, sel = listaCSV("instsel", INST_DEF);
  const datos = [["Espacio curricular", labelOf("materia")], ["Curso", v("curso") || anioSec(v("anio"))], ["Docente", v("docente")]];
  const lineaEst = "Estudiante o grupo: ______________________________   Fecha: ____________";
  const secs = [];
  if (sel.includes("rubrica")){
    const {head, rows} = parseRubrica(v("rubrica"));
    secs.push(rows.length ? {h:"Rúbrica", tableOnly:true, table:{head, rows}} : {h:"Rúbrica", body:"", falta:"Completar la rúbrica"});
  }
  if (sel.includes("rubricaest")){
    const cr = consignasDe(v("rubrica_est"));
    secs.push(cr.length ? {h:"Rúbrica para estudiantes (autoevaluación)", lead:"Nombre: ______________________   Marcá con una cruz cómo te ves en cada punto.", tableOnly:true,
      table:{head:["Lo que se evalúa", "Lo logro", "Casi", "Todavía no", "¿Qué puedo mejorar?"], w:[3470, 950, 950, 1100, 2600], rows:cr.map(c => [c, "", "", "", ""])}}
      : {h:"Rúbrica para estudiantes", body:"", falta:"Completar los criterios"});
  }
  if (sel.includes("cotejo")){
    const ind = itemsLista(v("cotejo"));
    secs.push(ind.length ? {h:"Lista de cotejo", lead:lineaEst, tableOnly:true, table:{head:["Indicador", "Sí", "No", "Observaciones"], w:[4600, 700, 700, 3070], rows:ind.map(x => [x, "", "", ""])}}
      : {h:"Lista de cotejo", body:"", falta:"Escribí los indicadores"});
  }
  if (sel.includes("escala")){
    const ind = itemsLista(v("escala"));
    secs.push(ind.length ? {h:"Escala de valoración", lead:lineaEst, tableOnly:true, table:{head:["Indicador", "Siempre", "Casi siempre", "A veces", "Nunca"], w:[4270, 1200, 1200, 1200, 1200], rows:ind.map(x => [x, "", "", "", ""])}}
      : {h:"Escala de valoración", body:"", falta:"Escribí los indicadores"});
  }
  if (sel.includes("ticket")){
    const qs = consignasDe(v("ticket"));
    secs.push(qs.length ? {h:"Ticket de salida", lead:"Nombre y apellido: ______________________________", sub:qs.map((q, k) => ({h:`${k + 1}. ${q}`, lineas:3}))}
      : {h:"Ticket de salida", body:"", falta:"Escribí las preguntas"});
  }
  if (!secs.length) secs.push({h:"Instrumentos", body:"", falta:"Elegí al menos un instrumento"});
  return {inst:v("institucion"), datos, secs, firmas:null, titulo:"Instrumentos de evaluación", subtitulo:temaVisible(), faltaSub:"Tema"};
}
function modeloRegistro(){
  const v = val;
  const datos = [["Espacio curricular", labelOf("materia")], ["Curso", v("curso") || anioSec(v("anio"))], [rotuloDocente(), v("docente")],
    ["Fecha planificada", fmtFecha(v("fecha"))], ["Fecha en que se dio", fmtFecha(v("reg_fecha"))], ["Duración prevista", v("tiempo")], ["Tiempo real", v("reg_tiempo")]];
  const falta = "Completar después de dar la clase";
  const secs = [
    {h:"Qué funcionó", body:v("reg_bien"), falta},
    {h:"Qué cambiaría", body:v("reg_cambiar"), falta},
    {h:"Ajustes para la próxima clase", body:v("reg_notas"), falta}
  ];
  const firmas = v("coformador") ? [[v("docente") || "", "Docente practicante"], [v("coformador"), "Docente co-formador"]] : null;
  return {inst:v("institucion"), datos, secs, firmas, titulo:"Registro de clase", subtitulo:temaVisible(), faltaSub:"Tema"};
}

/* ============================================================
   Encabezado institucional (plantilla del navegador)
   ============================================================ */
const ENC_KEY = "planificador-encabezado-v1";
function leerEnc(){ try { const e = JSON.parse(localStorage.getItem(ENC_KEY) || "{}"); return {logo:e.logo || "", texto:e.texto || "", w:e.w || 0, h:e.h || 0}; } catch (e) { return {logo:"", texto:"", w:0, h:0}; } }
function guardarEnc(){ try { localStorage.setItem(ENC_KEY, JSON.stringify(state.enc)); } catch (e) { toast("No se pudo guardar el logo en este navegador."); } }
function renderEnc(){
  const box = $("enc-logo-box");
  if (!box) return;
  box.innerHTML = state.enc.logo ? `<img src="${esc(state.enc.logo)}" alt="Logo de la escuela">` : `<span>Sin logo</span>`;
  $("enc-quitar").hidden = !state.enc.logo;
  if ($("enc-texto").value !== state.enc.texto) $("enc-texto").value = state.enc.texto;
}
function subirLogo(file){
  if (!file) return;
  if (!/^image\/(png|jpe?g|webp|gif|svg\+xml)$/.test(file.type)){ toast("Elegí una imagen PNG, JPG, WebP, GIF o SVG."); return; }
  const rd = new FileReader();
  rd.onload = async () => {
    try {
      const im = await loadImg(rd.result);
      const k = Math.min(1, 360 / Math.max(im.naturalWidth || 360, im.naturalHeight || 360));
      const w = Math.max(1, Math.round((im.naturalWidth || 360) * k)), h = Math.max(1, Math.round((im.naturalHeight || 360) * k));
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      c.getContext("2d").drawImage(im, 0, 0, w, h);
      state.enc.logo = c.toDataURL("image/png"); state.enc.w = w; state.enc.h = h;
      guardarEnc(); renderEnc(); renderDoc();
      toast("Logo agregado. Se usa en todas tus planificaciones.");
    } catch (e) { toast("No se pudo leer esa imagen."); }
  };
  rd.readAsDataURL(file);
}

/* ============================================================
   Accesibilidad: tamaño de letra, contraste y vista elegida
   ============================================================ */
const PREF_KEY = "planificador-preferencias-v1";
const ZOOMS = [0.9, 1, 1.12, 1.25, 1.4];
function leerPref(){ try { return JSON.parse(localStorage.getItem(PREF_KEY) || "{}"); } catch (e) { return {}; } }
function guardarPref(){ try { localStorage.setItem(PREF_KEY, JSON.stringify({...leerPref(), zoom:state.zoom, contraste:state.contraste, vista:state.vista, opc:!!state.opcAbiertas})); } catch (e) { logSilencioso(e); } }
function aplicarPref(){
  $("app").style.setProperty("--zoom", String(state.zoom));
  $("app").dataset.contraste = state.contraste ? "alto" : "normal";
  $("a-contraste").setAttribute("aria-pressed", String(!!state.contraste));
  $("a-menos").disabled = state.zoom <= ZOOMS[0];
  $("a-mas").disabled = state.zoom >= ZOOMS[ZOOMS.length - 1];
}
function cambiarZoom(dir){
  const i = Math.max(0, ZOOMS.indexOf(state.zoom));
  state.zoom = ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, i + dir))];
  aplicarPref(); guardarPref();
  requestAnimationFrame(() => growAll());
}

/* ============================================================
   Sugerencias de Claude (solo dentro de Claude, capacidad "sample")
   ============================================================ */
const claudeOcupado = {};
function datosClase(){
  const anio = val("anio");
  const edades = {7:"12 a 13", 8:"13 a 14", 9:"14 a 15", 10:"15 a 16", 11:"16 a 17", 12:"17 a 18"}[anio] || "12 a 15";
  return `Espacio curricular: ${labelOf("materia")}. Año: ${anio ? anioSec(anio) : "secundaria"} (estudiantes de ${edades} años). Tema: ${val("tema")}. Contenidos: ${itemsLista(val("contenidos")).join("; ") || "los del tema"}. Duración de la clase: ${val("tiempo") || "80 minutos"}.`;
}
async function pedirClaude(acc){
  if (acc === "secuencia") return claudeSecuenciaForm();
  if (!caps.sample || claudeOcupado[acc]) return;
  if (!val("materia") || !val("tema")){ toast("Elegí el espacio curricular y escribí el tema primero."); return; }
  const st = $("cl-st-" + acc), btn = document.querySelector(`[data-claude="${acc}"]`);
  claudeOcupado[acc] = true; btn.disabled = true; st.textContent = "Claude está escribiendo…";
  const prompt = acc === "actividades"
    ? `Sos docente de una escuela secundaria pública de Tucumán, Argentina. Proponé las actividades de una clase.\n${datosClase()}\nRespondé en español rioplatense (voseo), sin markdown, exactamente con este formato y sin texto extra:\nINICIO:\n- …\nDESARROLLO:\n- …\nCIERRE:\n- …\nEntre 2 y 4 viñetas por momento. Actividades concretas, realizables en un aula común con recursos sencillos, redactadas como en una planificación docente (tercera persona: «Los estudiantes…», «El docente…»).`
    : `Sos docente de una escuela secundaria pública de Tucumán, Argentina. Escribí las consignas de una ficha de trabajo para estudiantes.\n${datosClase()}\nRespondé en español rioplatense, sin markdown, con exactamente 5 líneas que empiecen con "- ". Cada línea es una consigna dirigida al estudiante con voseo («Leé», «Explicá», «Resolvé»), clara y breve, de dificultad creciente: una de inicio, tres de desarrollo (incluí al menos una situación problemática concreta con datos si el espacio lo permite) y una de cierre o reflexión.`;
  try {
    const {text} = await caps.sample(prompt, {cache:false});
    if (acc === "actividades"){
      const partes = {};
      let actual = null;
      text.split("\n").forEach(l => {
        const m = l.trim().match(/^(INICIO|DESARROLLO|CIERRE)\s*:/i);
        if (m){ actual = m[1].toLowerCase(); partes[actual] = []; return; }
        const b = l.trim().match(/^[-•*]\s+(.+)$/);
        if (actual && b) partes[actual].push(b[1].trim());
      });
      if (!partes.inicio || !partes.desarrollo || !partes.cierre) throw {code:"formato"};
      ["inicio", "desarrollo", "cierre"].forEach(id => { $(id).value = toList(partes[id]); state.edited[id] = true; grow($(id)); });
      st.textContent = "Listo: se completaron inicio, desarrollo y cierre. Revisalos y ajustalos.";
    } else {
      const qs = text.split("\n").map(l => (l.trim().match(/^[-•*]\s+(.+)$/) || [])[1]).filter(Boolean);
      if (qs.length < 2) throw {code:"formato"};
      $("ficha").value = qs.join("\n"); state.edited.ficha = true; grow($("ficha"));
      st.textContent = "Listo: se completaron las consignas. Revisalas y ajustalas.";
    }
    refresh();
  } catch (e) {
    const code = e && e.code;
    if (GEN_OFF.has(code)){ caps.sample = null; updateImgHint(); st.textContent = ""; toast("Esta página no tiene permiso para usar Claude."); }
    else st.textContent = code === "formato" ? "La respuesta no vino en el formato esperado. Probá de nuevo." : (GEN_ERR[code] || "Hubo un problema de conexión. Probá de nuevo.");
  } finally {
    claudeOcupado[acc] = false; btn.disabled = false;
  }
}

/* Abrir una unidad de la planificación anual como secuencia o proyecto */
function abrirUnidad(n){
  state.example = false;
  $("example-note").hidden = true;
  if (!state.planId) state.planId = nuevoPlanId();
  save();
  const anualId = state.planId, materia = val("materia"), anio = val("anio");
  const titulo = val(`an${n}_t`).replace(/^Unidad\s+\d+\s*:\s*/i, "") || `Unidad ${n}`;
  const m = val(`an${n}_m`) === "proyecto" ? "proyecto" : "secuencia";
  const lineas = itemsLista(val(`an${n}_s`)).map(norm);
  const lista = listaAnual();
  const sel = lista.map((s, i) => lineas.includes(norm(sinPunto(s))) ? i : -1).filter(i => i > -1);
  const d = foto();
  d.modo = m;
  d.v = {...d.v, tema:titulo, nombre:"", fecha:""};
  d.edited = {}; d.sel = sel.length ? sel : null; d.key = `${materia}|${anio}`;
  d.images = []; d.example = false; d.planea = ""; d.plNombre = ""; d.plTema = "";
  state.planId = nuevoPlanId();
  aplicar(d);
  save();
  window.scrollTo({top:0});
  toast(`La unidad ${n} quedó como ${m === "proyecto" ? "proyecto" : "secuencia"} aparte. La planificación anual sigue guardada.`, {label:"Volver a la anual", fn: () => {
    save();
    const e = libLeer().find(x => x.id === anualId);
    if (e) cargarPlan(e, anualId);
  }});
}


/* ============================================================
   Rúbrica para estudiantes (autoevaluación)
   ============================================================ */
const VERBOS_3P = new Set(("usa expresa fundamenta participa revisa resuelve cumple entrega identifica analiza interpreta explica lee escribe disena aplica comunica " +
  "construye respeta plantea reconstruye relaciona propone organiza colabora argumenta compara describe elabora formula investiga justifica mide registra " +
  "representa utiliza valora trabaja presenta programa prueba documenta selecciona sintetiza emplea calcula grafica observa reconoce produce sostiene mantiene distingue").split(" "));
const IRREG_1P = {reconoce:"Reconozco", produce:"Produzco", sostiene:"Sostengo", mantiene:"Mantengo", propone:"Propongo", distingue:"Distingo"};
function primeraPersona(c){
  const s = sinPunto(c).trim();
  const i = s.indexOf(" ");
  const v = i > 0 ? s.slice(0, i) : s, resto = i > 0 ? s.slice(i) : "";
  const k = norm(v);
  if (!VERBOS_3P.has(k)) return s;
  const conj = w => { const kk = norm(w); return VERBOS_3P.has(kk) ? (IRREG_1P[kk] ? IRREG_1P[kk].toLowerCase() : w.slice(0, -1) + "o") : w; };
  const nv = IRREG_1P[k] || cap(v.slice(0, -1).toLowerCase() + "o");
  return nv + resto.replace(/ y (\S+)/g, (m, w) => " y " + conj(w)).replace(/\bsus\b/g, "mis").replace(/\bsu\b/g, "mi");
}
function rubricaEstudiante(txt){
  const {rows} = parseRubrica(txt);
  return rows.map(r => primeraPersona(r[0])).filter(Boolean).join("\n");
}

/* ============================================================
   Formato del documento: orden y secciones visibles (plantilla del navegador)
   ============================================================ */
const FMT_KEY = "planificador-formato-v1";
function leerFormato(){ try { const f = JSON.parse(localStorage.getItem(FMT_KEY) || "{}"); return f && typeof f === "object" ? f : {}; } catch (e) { return {}; } }
function guardarFormato(f){ try { localStorage.setItem(FMT_KEY, JSON.stringify(f)); } catch (e) { logSilencioso(e); } }
function aplicarFormato(secs){
  const f = leerFormato()[state.modo];
  if (!f) return secs;
  const orden = f.orden || [], ocultas = new Set(f.ocultas || []);
  let prev = -1;
  return secs.map((s, i) => { const k = orden.indexOf(s.h); const r = k > -1 ? k : (orden.length ? prev + 0.01 * (i + 1) : 1000 + i); if (k > -1) prev = k; else prev = r; return {s, r}; })
    .sort((a, b) => a.r - b.r).map(o => o.s).filter(s => !ocultas.has(s.h));
}
function renderFormatoV111(){
  const box = $("fmt-list");
  if (!box) return;
  const heads = modelo({crudo:true}).secs.map(s => s.h);
  const f = leerFormato()[state.modo] || {};
  const orden = f.orden || [], ocultas = new Set(f.ocultas || []);
  const lista = heads.map((h, i) => ({h, r: orden.indexOf(h) > -1 ? orden.indexOf(h) : 1000 + i})).sort((a, b) => a.r - b.r).map(o => o.h);
  box.innerHTML = lista.map((h, i) => `<div class="fmt-row"><label><input type="checkbox" data-fmtver="${esc(h)}"${ocultas.has(h) ? "" : " checked"}> ${esc(h)}</label>` +
    `<span><button type="button" class="btn btn-sm" data-fmtmov="-1" data-fmth="${esc(h)}" aria-label="Subir ${esc(h)}"${i === 0 ? " disabled" : ""}>↑</button>` +
    `<button type="button" class="btn btn-sm" data-fmtmov="1" data-fmth="${esc(h)}" aria-label="Bajar ${esc(h)}"${i === lista.length - 1 ? " disabled" : ""}>↓</button></span></div>`).join("");
  $("fmt-modo").textContent = {clase:"clase", secuencia:"secuencia", proyecto:"proyecto", anual:"planificación anual"}[state.modo];
}
function cambiarFormato(accion, h, extra){
  const todo = leerFormato();
  const heads = modelo({crudo:true}).secs.map(s => s.h);
  const f = todo[state.modo] || {};
  let orden = (f.orden && f.orden.length ? f.orden.filter(x => heads.includes(x)) : []);
  heads.forEach(x => { if (!orden.includes(x)) orden.push(x); });
  const ocultas = new Set(f.ocultas || []);
  if (accion === "mover"){
    const i = orden.indexOf(h), j = i + extra;
    if (i > -1 && j >= 0 && j < orden.length){ [orden[i], orden[j]] = [orden[j], orden[i]]; }
  } else if (accion === "ver"){ if (extra) ocultas.delete(h); else ocultas.add(h); }
  todo[state.modo] = {orden, ocultas:[...ocultas]};
  if (accion === "reset") delete todo[state.modo];
  guardarFormato(todo);
  renderFormato(); renderDoc();
}

/* ============================================================
   Banco de actividades (propio del navegador)
   ============================================================ */
const BANCO_KEY = "planificador-banco-v1";
function bancoLeer(){ try { const b = JSON.parse(localStorage.getItem(BANCO_KEY) || "[]"); return Array.isArray(b) ? b.filter(x => x && x.id && x.texto) : []; } catch (e) { return []; } }
function bancoGuardar(b){ try { localStorage.setItem(BANCO_KEY, JSON.stringify(b)); return true; } catch (e) { toast("No se pudo guardar el banco en este navegador."); return false; } }
function etiquetaCampo(id){
  const m = id.match(/^sc(\d+)_a$/); if (m) return `Clase ${m[1]}: actividades`;
  const e = id.match(/^etapa(\d)$/); if (e) return `Fase ${e[1]}: ${ETAPAS[+e[1] - 1].t}`;
  return {inicio:"Inicio", desarrollo:"Desarrollo", cierre:"Cierre", ficha:"Consignas de la ficha"}[id] || id;
}
function guardarEnBanco(id){
  const texto = ($(id) || {}).value || "";
  if (!texto.trim()){ toast("Ese campo está vacío."); return; }
  const b = bancoLeer();
  if (b.some(x => x.texto.trim() === texto.trim())){ toast("Esa actividad ya está en tu banco."); return; }
  b.unshift({id:"b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), texto:texto.trim(), tema:val("tema") || val("nombre"), materia:val("materia"), origen:etiquetaCampo(id), fecha:Date.now()});
  if (bancoGuardar(b)) toast("Guardada en tu banco de actividades.");
}
function destinosBanco(){
  if (state.modo === "secuencia") return Array.from({length:+val("nclases") || 5}, (_, i) => `sc${i + 1}_a`);
  if (state.modo === "proyecto") return [...ETAPAS.map(e => e.id), "ficha"];
  if (state.modo === "anual") return [];
  return ["inicio", "desarrollo", "cierre", "ficha"];
}
function abrirDialogoV43(id){
  const dlg = $(id);
  /* Versión 129: en el celular, Mi curso, Carrera y Más se abren como pantallas, con la barra de abajo visible */
  if (esPanelSec(id)){ abrirPanelSec(dlg); const h0 = dlg.querySelector(".lib-head h2"); if (h0){ h0.tabIndex = -1; h0.focus({preventScroll:true}); } return; }
  dlg.appendChild($("toast"));
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  const h = dlg.querySelector(".lib-head h2"); if (h){ h.tabIndex = -1; h.focus({preventScroll:true}); }
}
function cerrarDialogo(id){
  const dlg = $(id);
  if (dlg.open){ if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
}

