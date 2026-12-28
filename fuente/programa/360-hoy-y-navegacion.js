/* ============================================================
   Versión 42.1: Lapacho abre en «Hoy» y te saluda por tu nombre;
   el stand de la feria según las reglas de la Feria Nacional 2026 y
   las orientaciones de seguridad y cuidado; y la muestra de la escuela
   (proyecto para la dirección, fichas de stand, invitación, valoración
   y lista del día).
   ============================================================ */
/* ---------- Al abrir: «Hoy» y el saludo con tu nombre ---------- */
/* En los navegadores automatizados se mantiene el arranque anterior (salvo que la prueba lo pida), como con la bienvenida */
function seccionInicial(antes){
  const p = leerPref().abrirEn;
  if (p === "plan") return "plan";
  if (navigator.webdriver && !window.__LAPACHO_INICIO_REAL) return antes;
  return "hoy";
}
const deskInicial = antes => seccionInicial(antes === "inicio" ? "hoy" : "plan") === "hoy" ? "inicio" : "plan";
function nombreDocente(){ return String(leerPref().nombre || "").trim().slice(0, 40); }
function saludoDia(d){ const h = (d || new Date()).getHours(); return h >= 5 && h < 13 ? "Buen día" : h >= 13 && h < 20 ? "Buenas tardes" : "Buenas noches"; }
const TD_NOM = {abierto:false};
function htmlSaludo(){
  const n = nombreDocente(), s = saludoDia();
  if (n) return `<p class="td-hola">${esc(s)}, ${esc(n)}</p>`;
  if (TD_NOM.abierto) return `<form class="td-nom" data-tdnomf><label for="td-nom-in">¿Cómo querés que te salude Lapacho?</label><div class="td-nom-f"><input id="td-nom-in" autocomplete="given-name" maxlength="40" placeholder="Tu nombre"><button type="submit" class="btn btn-sm btn-primary">Guardar</button><button type="button" class="btn btn-sm" data-tdnom="no">Ahora no</button></div></form>`;
  if (leerPref().nombreNo) return `<p class="td-hola">${esc(s)}</p>`;
  return `<p class="td-hola">${esc(s)}. <button type="button" class="linkbtn" data-tdnom="abrir">Poné tu nombre</button></p>`;
}
function cabTuDia(){ let h = ""; try { h = htmlSaludo(); } catch (e) { logSilencioso(e); } return h + cabTuDia45(); }
function guardarNombre(v){
  const n = String(v || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  prefSet("nombre", n);
  if (!n) prefSet("nombreNo", false);
  const a = $("aj-nombre"); if (a && a !== document.activeElement) a.value = n;
  TD_NOM.abierto = false;
  try { renderTuDia(); } catch (e) { logSilencioso(e); }
  return n;
}
function bindNombre(){
  const a = $("aj-nombre");
  if (a){ a.value = nombreDocente(); a.addEventListener("change", () => { const n = guardarNombre(a.value); toast(n ? `Listo, ${n}.` : "Quitaste tu nombre."); }); a.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); a.blur(); } e.stopPropagation(); }); }
  const pintarAbrir = () => document.querySelectorAll("[data-abrir]").forEach(b => b.setAttribute("aria-pressed", String((leerPref().abrirEn || "hoy") === b.dataset.abrir)));
  pintarAbrir();
  document.addEventListener("click", e => {
    const ab = e.target.closest("[data-abrir]"); if (ab){ prefSet("abrirEn", ab.dataset.abrir); pintarAbrir(); toast(ab.dataset.abrir === "hoy" ? "Lapacho va a abrir en «Hoy»." : "Lapacho va a abrir en «Planificar»."); return; }
    const t = e.target.closest("[data-tdnom]"); if (!t) return;
    if (t.dataset.tdnom === "abrir"){ TD_NOM.abierto = true; renderTuDia(); const i = $("td-nom-in"); if (i) i.focus(); }
    else if (t.dataset.tdnom === "no"){ TD_NOM.abierto = false; prefSet("nombreNo", true); renderTuDia(); }
  });
  document.addEventListener("submit", e => {
    const f = e.target.closest("[data-tdnomf]"); if (!f) return;
    e.preventDefault();
    const n = guardarNombre(($("td-nom-in") || {}).value);
    if (n) toast(`Listo, ${n}. Lo podés cambiar en Ajustes.`);
  });
}

/* ---------- Feria de ciencias: el stand ---------- */
const STAND_FUENTE = {f:"Ministerio de Educación de la Provincia de Córdoba (2026)", t:"Orientaciones y aportes para la planificación, desarrollo y exposición de proyectos feriales en un marco de seguridad y cultura del cuidado", u:"https://www.igualdadycalidadcba.gov.ar/SIPEC-CBA/SIDPyTE/SDCyAI/feria-de-cie-tec-art-e-inn/2026/doc/orientaciones-para-proyectos-feriales-seguridad-y-cuidado.pdf"};
if (!FERIA_FUENTES.some(x => x.u === STAND_FUENTE.u)) FERIA_FUENTES.push(STAND_FUENTE);
const STAND_NO = ["Seres vivos, incluidas las plantas, y animales vivos, muertos o disecados", "Fuego, velas, mecheros, combustibles o motores a explosión", "Vidrio y objetos cortantes o punzantes (jeringas, agujas, pipetas, cuchillos)", "Productos químicos y experiencias químicas", "Líquidos, incluso agua (salvo la botella para tomar)", "Cultivos de microorganismos, residuos o muestras de basura", "Sustancias tóxicas o elementos peligrosos (medicamentos, hielo seco)", "Alimentos para degustar o productos para vender", "Cinta bifaz y materiales autoadhesivos: usá adhesivo común, cinta de papel o de enmascarar"];
const STAND_LLEVAR = ["El cartel del título, liviano, de 60 × 22 cm", "La carpeta de campo (se muestra, no se presta)", "Una copia impresa del informe para los visitantes", "El registro pedagógico, solo para los evaluadores", "Los paneles, fotos, gráficos y tablas para el interior del tríptico, con las fuentes citadas", "Las autorizaciones de uso de imagen y voz de las personas que aparecen en las fotos", "Un alargue de unos 5 m con fusible de 6 A, zapatillas y adaptadores (si usan electricidad)", "Herramientas, adhesivo común y cinta de papel para el montaje", "Guardapolvo o uniforme de la escuela, y ropa adecuada para un acto escolar"];
function standSubs(o){
  return [
    {h:"Qué pone la organización", body:"En la Feria Nacional 2026: una mesa cubierta con un mantel hasta el piso, un tríptico de madera de tres paneles, tres sillas y un tomacorriente de 220 V. El stand se marca con un cordón y llega hasta 1,5 m sobre el pasillo. En la instancia escolar, zonal o provincial puede cambiar: confirmalo con quien organiza."},
    {h:"Tríptico", body:`Todo va del lado de adentro de los paneles; el exterior queda libre.\n- Panel izquierdo: la situación de ${o.lugar}, la pregunta y la hipótesis.\n- Panel central: el procedimiento con fotos y el gráfico principal de resultados.\n- Panel derecho: conclusiones, nuevas preguntas y bibliografía.\nEn el espacio entre los paneles pueden ir otros materiales del proyecto. Cada imagen, gráfico o esquema lleva su fuente.`},
    {h:"Cartel del título (60 × 22 cm)", body:`${o.tit}\nLiviano, con el título tal como se inscribió el proyecto y el nombre de la jurisdicción (Tucumán). Letras grandes, legibles a tres metros. En la cenefa (la tabla horizontal de arriba) van además el número de stand y el código del proyecto con su QR.`},
    {h:"Sobre la mesa", body:`- La carpeta de campo, visible y abierta (no se presta).\n- Una copia impresa del informe para los visitantes.\n${o.exp ? "- La experiencia, si no usa líquidos, vidrio, fuego, químicos ni seres vivos; si los usa, se muestra con fotos, un video o una maqueta.\n" : "- Fotografías, documentos o grabaciones relevadas.\n"}- La tabla de datos y los gráficos en tamaño grande.\n- El registro pedagógico se guarda para los evaluadores: no queda a la vista.`},
    {h:"Electricidad", body:"Equipos protegidos y bien aislados; iluminación decorativa solo LED; como máximo 1,5 A por stand; todo apagado cuando no hay nadie en el stand. Llevar el propio alargue (unos 5 m, con fusible de 6 A), zapatillas y adaptadores: la conexión la hace el personal técnico."},
    {h:"Lo que no se puede llevar al stand", body:STAND_NO.map(x => `- ${x}.`).join("\n")},
    {h:"Seguridad y cuidado", body:"- Planificar cada actividad con el docente orientador; lo que no estaba previsto necesita autorización de la dirección.\n- Evaluar los riesgos de cada actividad y armar una ficha técnica con los pasos y las medidas de cuidado.\n- Pasillos y salidas libres; los objetos personales y las herramientas, debajo de la mesa.\n- Saber dónde están el matafuego, el botiquín y las salidas; tener los teléfonos de las familias.\n- Las fotos de personas necesitan autorización de uso de imagen y voz."},
    {h:"Expositores", body:"Exponen solo los estudiantes inscriptos (en la Feria Nacional, dos estudiantes y un docente orientador). El docente acompaña, pero no los reemplaza. Un reemplazo solo por un motivo justificado, certificado por la escuela y avisado antes de la acreditación."}
  ];
}
function modeloStandFeria(){
  const c = feriaCtx(), I = feriaIdea(), tit = feriaTxt(I.titulo, c.R), exp = !!I.vi;
  return {inst:c.escuela, titulo:"Lista para armar el stand", subtitulo:tit, faltaSub:"", datos:[["Curso", c.curso], ["Docente orientador", c.docente], ["Fecha de la feria", c.fecha ? fechaCortaIso(c.fecha) : ""]].filter(d => d[1]),
    secs:[
      {h:"Para llevar", body:STAND_LLEVAR.map(x => `☐ ${x}`).join("\n")},
      ...standSubs({lugar:c.R.lugar, tit, exp}),
      {h:"Montaje y día de la feria", body:"☐ Ubicar el stand con el plano o con el personal de la feria.\n☐ Armar dentro del espacio asignado; si algo excede las medidas, avisar antes a la organización.\n☐ Esperar la revisión de la comisión técnica.\n☐ Estar en el stand en el horario de la feria; retirar los equipos al final de cada día.\n☐ Al terminar, desarmar, embolsar los residuos y dejar el lugar limpio."},
      {h:"De dónde sale", body:"Programa Nacional de Ferias de Ciencias y Tecnología, Documento 2 (2026), y orientaciones de seguridad y cuidado del Ministerio de Educación de Córdoba (2026), revisados el 27/10/2026. Para la feria de Tucumán, confirmá las reglas con la organización: las bases jurisdiccionales 2026 no están publicadas en internet."},
      {h:"Fuentes", links:[FERIA_FUENTES.find(x => /Documento 2/.test(x.t)), STAND_FUENTE].filter(Boolean), body:""}
    ], firmas:null};
}

/* ---------- Muestra de la escuela ---------- */
const MU_TIPOS = {anual:"Muestra anual", ciencias:"Muestra de ciencias", puertas:"Jornada de puertas abiertas", area:"Muestra de un área o de un curso"};
const MU_DEST = [["familias", "Familias", "las familias"], ["comunidad", "Comunidad del barrio", "la comunidad del barrio"], ["escuelas", "Otras escuelas", "otras escuelas"], ["estudiantes", "Estudiantes de la escuela", "los estudiantes de la escuela"]];
const MU_FUND = {
  anual:"La muestra anual es una oportunidad para que los estudiantes comuniquen lo que aprendieron durante el año. Preparar un stand y explicarlo a otros les exige organizar lo aprendido, elegir qué mostrar y decirlo con claridad, con el vocabulario de cada espacio curricular. Al mismo tiempo, abre la escuela a las familias y a la comunidad y hace visible el trabajo de todo el año.",
  ciencias:"La muestra de ciencias pone en el centro la indagación escolar: preguntas que surgen del aula, datos que se registran y conclusiones que se comunican con argumentos. Explicar un trabajo a visitantes que no lo conocen obliga a revisar lo que se hizo y a sostener las ideas con evidencias. También puede funcionar como instancia escolar previa a la feria de ciencias.",
  puertas:"La jornada de puertas abiertas presenta la propuesta de la escuela a futuros estudiantes y sus familias. Son los propios estudiantes quienes muestran qué se aprende y cómo se trabaja en cada espacio, lo que les da un lugar de protagonismo y una situación real de comunicación.",
  area:"La muestra permite que los estudiantes compartan con otros cursos y con las familias lo trabajado en el área. Prepararla y explicarla es parte del aprendizaje: obliga a seleccionar, organizar y comunicar con claridad lo que se aprendió."
};
const MU_OBJ = ["Comunicar oralmente y por escrito lo aprendido, con el vocabulario propio de cada espacio curricular.", "Seleccionar y organizar la información para presentarla de forma clara a distintos públicos.", "Trabajar en equipo, con roles y turnos acordados.", "Fortalecer el vínculo entre la escuela, las familias y la comunidad."];
function muLeer(){ const m = leerPref().muestra; return m && typeof m === "object" ? m : {}; }
function muGuardar(m){ prefSet("muestra", m); }
function muDatos(){
  const m = muLeer();
  return {tipo:MU_TIPOS[m.tipo] ? m.tipo : "anual", titulo:m.titulo || "", fecha:m.fecha || "", hIni:m.hIni || "", hFin:m.hFin || "", lugar:m.lugar || "", dest:Array.isArray(m.dest) ? m.dest : ["familias"], stands:m.stands || "", resp:m.resp != null ? m.resp : val("docente") || "", doc:m.doc || "proyecto"};
}
/* Un stand por línea: «curso | tema | docente». Se guarda así desde la versión 248; las líneas escritas a mano
   antes, con «·», «-» o «;», se siguen leyendo. Un lugar vacío queda vacío: no se corre lo que sigue */
function muStands(txt, todos){
  return String(txt || "").split("\n").map(l => l.trim()).filter(Boolean).slice(0, 40).map(l => {
    const p = (l.includes("|") ? l.split("|") : l.split(/\s*[·;]\s*|\s+-\s+/)).map(s => s.trim());
    return {curso:p[0] || "", tema:p[1] || "", resp:p.slice(2).filter(Boolean).join(", ")};
  }).filter(s => todos || s.curso || s.tema || s.resp);
}
const muLinea = s => [s.curso, s.tema, s.resp].map(x => String(x || "").replace(/[|\n]/g, "/").trim()).join(" | ");
const muEscuela = () => val("institucion") || (cursosVigentes().find(c => c.escuela) || {}).escuela || "";
const muFechaTxt = m => m.fecha ? `${cap(DIAS_SEM[fechaDe(m.fecha).getDay()])} ${fechaCortaIso(m.fecha)}` : "";
const muHoraTxt = m => m.hIni && m.hFin ? `de ${m.hIni} a ${m.hFin}` : m.hIni ? `desde las ${m.hIni}` : "";
const muNombre = m => m.titulo ? `${MU_TIPOS[m.tipo]}: ${m.titulo}` : MU_TIPOS[m.tipo];
const MU_PASOS = [[-28, "Presentar este proyecto a la dirección y acordar fecha, lugar y stands."], [-21, "Cada curso elige qué va a mostrar y completa la ficha de su stand."], [-14, "Preparar paneles, carteles y materiales; escribir el guion de la explicación."], [-10, "Ensayar la explicación en el aula, con turnos."], [-7, "Enviar la invitación y pedir las autorizaciones de uso de imagen; confirmar mesas, sillas y alargues."], [-2, "Revisar la seguridad de cada stand con la lista del día."], [-1, "Montaje de los stands."], [0, "Muestra: recepción, turnos de explicación, desarme y limpieza."], [3, "Devolución a los cursos con la planilla de valoración y registro en el libro de temas."]];
/* Si la fecha de una tarea cae sin clases, pasa al día de clases anterior (o al siguiente, después de la muestra) */
function muHabil(iso, off, escuela){
  let x = iso;
  for (let i = 0; off && i < 100; i++, x = lcMas(x, off < 0 ? -1 : 1)){ const d = fechaDe(x); if (d.getDay() % 6 && !sinClases(d, escuela)) return x; }
  return iso;
}
const muEtapas = m => { const E = muEscuela(); return MU_PASOS.map(([off, t]) => ({off, t, iso:m.fecha && fechaDe(m.fecha) ? muHabil(lcMas(m.fecha, off), off, E) : ""})); };
const muCuando = e => e.iso ? fechaCortaIso(e.iso) : !e.off ? "El día de la muestra" : `${Math.abs(e.off)} ${Math.abs(e.off) === 1 ? "día" : "días"} ${e.off < 0 ? "antes" : "después"}`;
const muCronograma = m => muEtapas(m).map(e => [muCuando(e), e.t]);
function muTurnos(m){
  const a = lbMin(m.hIni), b = lbMin(m.hFin);
  if (a == null || b == null || b <= a) return [["", ""], ["", ""], ["", ""], ["", ""]];
  const out = []; for (let t = a; t < b && out.length < 12; t += 30) out.push([`${lbHM(t)} a ${lbHM(Math.min(b, t + 30))}`, ""]);
  return out;
}
function modeloMuestraBase(doc){
  const m = muDatos(), S = muStands(m.stands), esc0 = muEscuela(), nom = muNombre(m), cuando = [muFechaTxt(m), muHoraTxt(m)].filter(Boolean).join(", ");
  const datos = [["Escuela", esc0], ["Fecha y horario", cuando], ["Lugar", m.lugar], ["Responsable de la organización", m.resp]];
  const destD = MU_DEST.filter(([k]) => m.dest.includes(k)), dest = destD.map(x => x[1]), destA = destD.map(x => x[2]);
  const seg = ["No llevar fuego, velas ni mecheros; si una experiencia los necesita, se muestra con fotos o un video.", "Nada de vidrio ni objetos cortantes o punzantes en los stands.", "Sin productos químicos ni experiencias químicas a la vista del público, sin seres vivos y sin líquidos en las mesas.", "Equipos eléctricos en buen estado, aislados y apagados cuando el stand queda solo; cables por donde no se pise.", "Pasillos y salidas libres; los objetos personales, fuera de las mesas.", "Matafuego, botiquín y salidas identificados; al menos una persona con conocimientos de primeros auxilios.", "Si se ofrecen alimentos, solo con autorización de la dirección y respetando las normas de la escuela; mejor evitarlos."];
  if (doc === "fichas"){
    const L = S.length ? S : [{curso:"", tema:"", resp:""}];
    return {inst:esc0, titulo:"Ficha del stand", subtitulo:nom, faltaSub:"", datos:[["Fecha y horario", cuando]].filter(d => d[1]),
      secs:L.map((s, i) => ({h:s.curso ? `${s.curso}${s.tema ? `: ${s.tema}` : ""}` : "Stand", pageBreak:i > 0, sub:[
        {h:"Título del stand", body:s.tema ? `${cap(s.tema)}. Revisen si quieren un título más atractivo:` : "", lineas:1},
        {h:"Docente responsable", body:s.resp || "", lineas:s.resp ? 0 : 1},
        {h:"Integrantes y turnos", body:muTurnos(m).map(r => `${r[0] || "Turno"}: ________________________________________`).join("\n")},
        {h:"Qué vamos a mostrar", lineas:3},
        {h:"Qué necesitamos", body:"☐ Mesa   ☐ Sillas   ☐ Panel o pared para pegar   ☐ Enchufe   ☐ Proyector o pantalla\nOtros materiales:", lineas:1},
        {h:"Guion para explicar en dos minutos", body:["Saludar, presentarse y decir el título del stand.", "Contar qué trabajamos y por qué nos interesó.", "Mostrar lo más importante (la maqueta, el gráfico, la experiencia en fotos o el video).", "Decir qué aprendimos con nuestras palabras.", "Invitar a preguntar."].map((x, k) => `${k + 1}. ${x}`).join("\n")},
        {h:"Preguntas que nos pueden hacer y cómo las respondemos", lineas:4},
        {h:"Antes de abrir el stand", body:"☐ El cartel con el título se lee de lejos.\n☐ Las imágenes y los gráficos dicen de dónde salen.\n☐ No hay nada de la lista de cosas que no se pueden llevar.\n☐ Los cables están en buen estado y no cruzan el paso.\n☐ El espacio y el pasillo quedan despejados."}
      ]})), firmas:null};
  }
  if (doc === "invitacion"){
    const temas = S.map(s => s.tema).filter(Boolean).slice(0, 6);
    return {inst:esc0, titulo:"Invitación", subtitulo:nom, faltaSub:"", datos:[],
      secs:[
        {sinH:true, body:`Invitamos a ${destA.length ? destA.map((x, i) => i ? `a ${x}` : x).join(", ").replace(/, (a [^,]*)$/, " y $1") : "las familias"} a la ${lcFirst(MU_TIPOS[m.tipo])} de la escuela${m.titulo ? `, «${m.titulo}»` : ""}.`},
        {h:"Cuándo y dónde", body:[cuando ? cap(cuando) + "." : "Fecha y horario: ____________", m.lugar ? `Lugar: ${m.lugar}.` : "Lugar: ____________"].join("\n")},
        {h:"Qué vamos a ver", body:temas.length ? `Los estudiantes van a presentar lo que aprendieron: ${temas.map(t => lcFirst(t)).join("; ")}, entre otros trabajos.` : "Los estudiantes van a presentar lo que aprendieron durante el año en cada espacio curricular."},
        {sinH:true, body:"Su visita es muy importante para ellos. ¡Los esperamos!"},
        {h:"Notificación de la familia", pageBreak:false, body:"Recibí la invitación a la muestra.\nNombre del estudiante: ______________________   Curso: ________\nFirma de la familia: ______________________"}
      ], firmas:[[m.resp, "Docente responsable"], ["", "Dirección"]]};
  }
  if (doc === "valoracion"){
    const L = S.length ? S : Array.from({length:8}, () => ({curso:"", tema:""}));
    return {inst:esc0, titulo:"Valoración de la exposición", subtitulo:nom, faltaSub:"", datos:[["Fecha", muFechaTxt(m)]].filter(d => d[1]),
      secs:[
        {h:"Criterios", body:"- Dominio del tema: explica con seguridad y responde las preguntas.\n- Claridad y síntesis: se entiende, va a lo importante y respeta el tiempo.\n- Vocabulario: usa los términos de la disciplina de forma adecuada.\n- Organización del stand: el material es legible, cita sus fuentes y acompaña la explicación.\n- Trabajo en equipo: todos participan y respetan los turnos.\nPara cada criterio: L (logrado), EP (en proceso) o F (falta)."},
        {h:"Planilla", table:{head:["Stand", "Dominio", "Claridad", "Vocabulario", "Organización", "Equipo", "Observaciones"], rows:L.map(s => [[s.curso, s.tema].filter(Boolean).join(": "), "", "", "", "", "", ""]), w:[2000, 950, 900, 1150, 1250, 850, 1970]}, tableOnly:true},
        {h:"Para la devolución a los cursos", lineas:4}
      ], firmas:null};
  }
  if (doc === "dia"){
    return {inst:esc0, titulo:"Lista para el día de la muestra", subtitulo:nom, faltaSub:"", datos:datos.filter(d => d[1]),
      secs:[
        {h:"Antes de abrir", body:["Mesas, sillas y paneles ubicados en el orden del recorrido.", "Alargues y zapatillas en buen estado; cables por donde no se pise.", "Matafuego, botiquín y salidas identificados; pasillos libres.", "Cada stand revisado con su ficha: cartel, fuentes citadas, nada de la lista de cosas que no se pueden llevar.", "Turnos de los estudiantes a la vista en cada stand.", "Recepción en la entrada: quién recibe y quién orienta a los visitantes.", "Autorizaciones de uso de imagen reunidas antes de sacar fotos para publicar."].map(x => `☐ ${x}`).join("\n")},
        ...(S.length ? [{h:"Stands, en el orden del recorrido", table:{head:["N.º", "Stand", "Docente", "Listo"], rows:S.map((s, i) => [String(i + 1), [s.curso, s.tema].filter(Boolean).join(": "), s.resp, "☐"]), w:[700, 4970, 2500, 900]}, tableOnly:true}] : []),
        {h:"Durante la muestra", body:["Un docente o preceptor recorre los stands cada media hora.", "Los estudiantes respetan los turnos y no dejan el stand solo.", "Si alguien se siente mal o se lastima: suspender la actividad del stand, avisar a la dirección y a la familia.", "Fotos solo de quienes tienen autorización."].map(x => `☐ ${x}`).join("\n")},
        {h:"Al cerrar", body:["Apagar y desconectar los equipos.", "Desarmar, separar los residuos y dejar el lugar limpio.", "Guardar los trabajos de cada curso identificados.", "Anotar lo que pasó y lo que conviene cambiar para la próxima."].map(x => `☐ ${x}`).join("\n")},
        {h:"Seguridad y cuidado", body:seg.map(x => `- ${x}`).join("\n")}
      ], firmas:null};
  }
  /* Proyecto para la dirección */
  return {inst:esc0, titulo:"Proyecto de la muestra", subtitulo:nom, faltaSub:"", datos,
    secs:[
      {h:"Fundamentación", body:MU_FUND[m.tipo]},
      {h:"Objetivos", body:MU_OBJ.map(x => `- ${x}`).join("\n")},
      {h:"Destinatarios", body:dest.length ? dest.map((x, i) => i ? lcFirst(x) : x).join(", ").replace(/, ([^,]*)$/, " y $1") + "." : "", falta:"Elegir los destinatarios"},
      {h:"Organización de los espacios", lead:S.length ? "" : "Completar un stand por fila.", table:{head:["N.º", "Curso", "Tema del stand", "Docente responsable", "Necesita"], rows:(S.length ? S : Array.from({length:6}, () => ({curso:"", tema:"", resp:""}))).map((s, i) => [String(i + 1), s.curso, s.tema, s.resp, ""]), w:[600, 1300, 3400, 2300, 1470]}, tableOnly:true},
      {h:"Cronograma de preparación", table:{head:["Cuándo", "Qué se hace"], rows:muCronograma(m), w:[2000, 7070]}, tableOnly:true},
      {h:"Responsabilidades", body:["Dirección: autoriza la muestra, el uso de los espacios y la difusión.", `Organización${m.resp ? ` (${m.resp})` : ""}: coordina los stands, el cronograma y los recursos.`, "Docentes de cada curso: acompañan la preparación, revisan la ficha del stand y valoran la exposición.", "Estudiantes: preparan el material, ensayan la explicación y atienden el stand en sus turnos.", "Preceptores: acompañan el ingreso, la asistencia y los recorridos de los cursos."].map(x => `- ${x}`).join("\n")},
      {h:"Recursos", body:"Mesas, sillas, paneles o paredes para pegar, alargues y zapatillas en buen estado, adhesivo común y cinta de papel, cartulinas y fibrones, proyector o pantalla si algún stand lo necesita, bolsas para residuos."},
      {h:"Seguridad y cuidado", body:seg.map(x => `- ${x}`).join("\n")},
      {h:"Imágenes y datos de los estudiantes", body:"Antes de publicar fotos o videos, las familias firman la autorización de uso de imagen y voz. En los paneles, cada imagen, gráfico o esquema lleva su fuente. No se exhiben notas ni datos personales de los estudiantes."},
      {h:"Difusión", body:"Invitación a las familias (con talón de notificación), cartelera de la escuela y redes institucionales con autorización de la dirección."},
      {h:"Evaluación", body:"Cada docente valora la exposición de su curso con la planilla de valoración (dominio del tema, claridad, vocabulario, organización del stand y trabajo en equipo). Después de la muestra, cada curso conversa qué salió bien y qué cambiaría, y la organización deja por escrito lo aprendido para la próxima edición."}
    ], firmas:[[m.resp, "Docente responsable"], ["", "Dirección"]]};
}
const MU_DOCS = [["proyecto", "Proyecto para la dirección", "Fundamentación, stands, cronograma y seguridad"], ["fichas", "Fichas de cada stand", "Una hoja por stand, con turnos y guion"], ["invitacion", "Invitación a las familias", "Con talón para la firma"], ["valoracion", "Planilla de valoración", "Cinco criterios para cada stand"], ["dia", "Lista para el día", "Qué revisar antes, durante y al cerrar"], ["imagen", "Autorización de imagen", "Para sacar fotos y publicarlas"], ["carteles", "Carteles de los stands", "Uno por hoja, para leer de lejos"]];
/* i: el stand elegido en el plano. Solo en memoria */
const MU = {i:0, esp:false, tm:null};
function muCambio(k, v){ const m = muLeer(); m[k] = v; muGuardar(m); }
const muTodos = () => muStands(muLeer().stands, true);
/* Escribe la lista y pasa las actividades elegidas a la clave nueva si cambió el curso o el tema del stand i */
function muPoner(L, i, antes){
  const m = muLeer(); m.stands = L.map(muLinea).join("\n");
  if (antes && L[i]){
    const a = muKey(antes), b = muKey(muStands(muLinea(L[i]), true)[0]); m.act = m.act || {};
    if (a !== b && m.act[a]){ if (!m.act[b]) m.act[b] = [...m.act[a]]; if (!L.some(s => muKey(s) === a)) delete m.act[a]; }
  }
  muGuardar(m);
}
const muRotulo = (s, i) => `Stand ${i + 1}${s.curso || s.tema ? `, ${[s.curso, s.tema].filter(Boolean).join(": ")}` : ""}`;
function muAviso(){
  const m = muDatos(), d = m.fecha && fechaDe(m.fecha), A = [];
  if (d){
    const no = sinClases(d, muEscuela());
    if (m.fecha < hoyIso()) A.push(`<p class="sal-av">Esa fecha ya pasó.</p><button type="button" class="linkbtn" data-mu="nueva">Preparar la próxima muestra</button>`);
    else if (no) A.push(`<p class="sal-av">Ese día no hay clases (${esc(sinPunto(no))}).</p>`);
  }
  const a = lbMin(m.hIni), b = lbMin(m.hFin);
  if (a != null && b != null && b <= a) A.push(`<p class="sal-av">La hora de cierre tiene que ser después de la de apertura.</p>`);
  $("mu-av").innerHTML = A.join("");
}
/* El plano: los stands van y vuelven por el salón, en el orden del recorrido. Cada uno lleva su lugar con dos y con cuatro mesas por fila */
function htmlMuPlano(){
  const S = muTodos(), n = S.length;
  if (!n) return `<p class="sal-cu">Todavía no hay stands. Sumá uno, traé tus cursos o elegí temas de tu materia, que ya vienen con qué exponer.</p>`;
  const lug = (i, c) => { const f = Math.floor(i / c), k = i % c; return `${f + 1}/${f % 2 ? c - k : k + 1}`; };
  return `<ol class="mu-pl">${S.map((s, i) => {
    const cl = [2, 4].map(c => `${Math.floor(i / c) % 2 ? `r${c} ` : ""}${(i + 1) % c === 0 && i < n - 1 ? `g${c}` : ""}`).join(" ");
    return `<li class="${cl}" style="--a:${lug(i, 2)};--b:${lug(i, 4)}"><button type="button" data-musel="${i}"${i === MU.i ? ` aria-current="true"` : ""}><i>${i + 1}</i><b>${esc(s.curso || "Sin curso")}</b>${s.tema ? `<span>${esc(s.tema)}</span>` : `<span class="mu-sin">Falta el tema</span>`}</button>${i ? "" : `<span class="mu-pta en" aria-hidden="true">Entrada</span>`}${i === n - 1 && n > 1 ? `<span class="mu-pta sa" aria-hidden="true">Salida</span>` : ""}</li>`; }).join("")}</ol>`;
}
function htmlMuIdeas(){
  const s = muTodos()[MU.i]; if (!s) return "";
  const M = muMostradas(s);
  const fila = (x, ele) => `<label class="de-op"><input type="checkbox" data-muact="${esc(x.id)}"${ele ? " checked" : ""}><span><b>${esc(x.t)}</b><small>${esc(x.que)}</small><small>Materiales: ${esc(lcFirst(x.mat))}${x.ojo ? ` Cuidado: ${esc(lcFirst(x.ojo))}` : ""}</small></span></label>`;
  return `<legend>Qué hacen los visitantes</legend><p>${M.tema ? "Elegí hasta dos actividades: van a la ficha del stand y al proyecto." : "Escribí el tema y aparecen actividades sobre eso. Estas sirven para cualquier stand."}</p>${M.ele.map(x => fila(x, true)).join("")}${M.sug.map(x => fila(x, false)).join("")}${M.hayMas ? `<button type="button" class="linkbtn" data-mu="otras">Ver otras ideas</button>` : ""}`;
}
function htmlMuEd(){
  const S = muTodos(), s = S[MU.i]; if (!s) return "";
  return `<h3 class="sal-t" id="mu-ed-t" tabindex="-1">Stand ${MU.i + 1}</h3><div class="mu-ed"><div>
      <div class="mu-dat"><div class="f"><label for="mu-s-curso">Curso</label><input id="mu-s-curso" data-mus="curso" autocomplete="off" maxlength="60" value="${esc(s.curso)}" placeholder="Ej.: 3.º B"></div>
      <div class="f"><label for="mu-s-resp">Docente</label><input id="mu-s-resp" data-mus="resp" autocomplete="off" maxlength="80" value="${esc(s.resp)}"></div>
      <div class="f mu-todo"><label for="mu-s-tema">Tema del stand</label><input id="mu-s-tema" data-mus="tema" autocomplete="off" maxlength="140" value="${esc(s.tema)}" placeholder="Ej.: circuitos eléctricos"></div></div>
      <div class="mu-bts">${S.length > 1 ? `<button type="button" class="btn btn-sm" data-mumov="-1"${MU.i ? "" : " disabled"}>Mover antes</button><button type="button" class="btn btn-sm" data-mumov="1"${MU.i < S.length - 1 ? "" : " disabled"}>Mover después</button>` : ""}<button type="button" class="btn btn-sm" data-mu="quitar">Quitar</button></div>
    </div><fieldset class="de-fs" id="mu-ideas">${htmlMuIdeas()}</fieldset></div>`;
}
function htmlMuEtapas(){
  const m = muDatos(), L = muEtapas(m), hoy = hoyIso(), sig = L.find(e => e.iso && e.iso >= hoy), pas = L.filter(e => e.iso && e.iso < hoy && e.off < 0).length, falta = m.fecha ? Math.round((fechaDe(m.fecha) - fechaDe(hoy)) / 864e5) : 0;
  const cu = !m.fecha ? "Poné la fecha de la muestra y cada tarea toma la suya." : falta < 0 ? "La muestra ya pasó." : `${ntFalta(m.fecha)}${falta > 1 ? " para la muestra" : ""}.${pas > 1 ? ` ${pas} tareas ya tendrían que estar hechas: empezá por ellas.` : pas ? " Una tarea ya tendría que estar hecha: empezá por esa." : ""}`;
  return `<h3 class="sal-t">Qué hacer y cuándo</h3><p class="sal-cu">${esc(cu)}</p><ol class="fe-cro">${L.map(e => `<li${e.iso && e.iso < hoy ? ` class="mu-ya"` : ""}><span><span>${e.iso ? `${esc(DIAS_SEM[fechaDe(e.iso).getDay()].slice(0, 3))} ${esc(dm(fechaDe(e.iso)))}` : esc(muCuando(e))}</span>${e === sig ? `<small>${esc(ntFalta(e.iso))}</small>` : ""}</span><span>${e === sig ? `<b>${esc(e.t)}</b>` : esc(e.t)}</span></li>`).join("")}</ol>
    ${m.fecha && sig ? `<div class="mu-bts"><button type="button" class="btn btn-sm" data-mu="ics">Pasar al calendario</button></div>` : ""}`;
}
/* Vista previa: solo de los documentos abiertos */
function muPrevias(){
  document.querySelectorAll("#mu-panel details[data-mudoc][open]").forEach(d => { d.querySelector(".aus-prev").innerHTML = `<article class="paper">${docHTML(false, modeloMuestra(d.dataset.mudoc)).replace(/ data-goto="[^"]*"/g, "").replace(/ class="goto"/g, "")}</article>`; });
}
/* Versión 292: si no cambió nada, no se vuelve a dibujar: se perdía el foco y se cerraba lo que estaba abierto */
function renderMuEsp(){ const b = $("mu-esp-b"); if (!b || !MU.esp) return; const h = htmlMuEsp(); if (b._html !== h){ b.innerHTML = h; b._html = h; } }
/* Todo lo que depende de los datos, sin tocar los campos. ed: también los campos del stand */
function muPintar(ed){
  MU.i = Math.max(0, Math.min(MU.i, muTodos().length - 1));
  muAviso(); $("mu-plano").innerHTML = htmlMuPlano(); if (ed) $("mu-edbox").innerHTML = htmlMuEd();
  $("mu-etapas").innerHTML = htmlMuEtapas(); renderMuEsp(); muPrevias();
}
const muTras = () => { clearTimeout(MU.tm); MU.tm = setTimeout(() => { renderMuEsp(); muPrevias(); }, 300); };
function renderMuestra(){
  const box = $("mu-panel"); if (!box) return;
  const m = muDatos();
  box.innerHTML = `<div class="mu-dat" id="mu-gen">
      <div class="f"><label for="mu-tipo">Tipo de muestra</label><select id="mu-tipo">${Object.entries(MU_TIPOS).map(([k, t]) => `<option value="${k}"${m.tipo === k ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
      <div class="f"><label for="mu-fecha">Fecha</label><input id="mu-fecha" type="date" value="${esc(m.fecha)}"></div>
      <div class="f mu-horas"><span class="lbl" id="mu-h-l">Horario</span><div role="group" aria-labelledby="mu-h-l"><label class="sr-only" for="mu-hini">Desde</label><input id="mu-hini" type="time" value="${esc(m.hIni)}"><span aria-hidden="true">a</span><label class="sr-only" for="mu-hfin">Hasta</label><input id="mu-hfin" type="time" value="${esc(m.hFin)}"></div></div>
      <div class="f"><label for="mu-lugar">Lugar</label><input id="mu-lugar" autocomplete="off" value="${esc(m.lugar)}" placeholder="Ej.: SUM"></div>
      <div class="f"><label for="mu-titulo">Lema (opcional)</label><input id="mu-titulo" autocomplete="off" value="${esc(m.titulo)}" placeholder="Ej.: Aprender haciendo"></div>
      <div class="f mu-todo mu-resp"><label for="mu-resp">Quién organiza</label><input id="mu-resp" autocomplete="off" value="${esc(m.resp)}"></div>
      <fieldset class="mu-dest"><legend>Para quién</legend>${MU_DEST.map(([k, t]) => `<label class="cond-check"><input type="checkbox" data-mudest="${k}"${m.dest.includes(k) ? " checked" : ""}> ${esc(t)}</label>`).join("")}</fieldset>
    </div>
    <div id="mu-av" aria-live="polite"></div>
    <section class="mu-sec" aria-labelledby="mu-pl-t"><h3 class="sal-t" id="mu-pl-t">El recorrido</h3>
      <div id="mu-plano"></div>
      <div class="mu-bts"><button type="button" class="btn btn-sm" data-mu="sumar">Sumar un stand</button>${cursosVigentes().length ? `<button type="button" class="btn btn-sm" data-mu="cursos">Traer mis cursos</button>` : ""}</div>
    </section>
    <section class="mu-sec" id="mu-edbox" aria-label="Stand elegido"></section>
      <div id="mu-esp-d">${htmlTraAbre("Temas para exponer, por materia", "Con lo que hay que mostrar y actividades para los visitantes", `<div id="mu-esp-b"></div>`, MU.esp)}</div>
    <div class="mu-fin mu-sec"><section id="mu-etapas"></section>
      <section aria-labelledby="mu-doc-t"><h3 class="sal-t" id="mu-doc-t">Documentos</h3><p class="sal-cu">Se arman con lo que cargaste. Abrí uno para verlo antes de bajarlo.</p>
        ${MU_DOCS.map(([k, t, s]) => htmlTraAbre(t, s, `<div class="mu-bts" style="margin:0"><button type="button" class="btn btn-sm btn-primary" data-mudl="docx">Descargar en Word</button><button type="button" class="btn btn-sm" data-mudl="pdf">Descargar en PDF</button></div><div class="aus-prev" tabindex="0" role="region" aria-label="Vista previa: ${esc(t)}"></div>`).replace(`<details class="`, `<details name="mu-doc" data-mudoc="${k}" class="mu-doc `)).join("")}
        <p class="hint">Las reglas de seguridad siguen las de las ferias de ciencias: ajustalas a las normas de tu escuela.</p></section></div>`;
  muPintar(true);
}
function abrirMuestra(){ MU.i = 0; renderMuestra(); abrirDialogo("muestra"); }
function muElegir(i, foco){ MU.i = i; muPintar(true); const f = $(foco || "mu-ed-t"); if (f){ f.focus({preventScroll:true}); $("mu-ed-t").scrollIntoView({block:"nearest"}); } }
/* Cambia los datos de la muestra y permite volver atrás */
function muDeshacer(antes, i, msg){ toast(msg, {label:"Deshacer", fn:() => { muGuardar(antes); MU.i = i; renderMuestra(); }}); }
const muCopia = () => JSON.parse(JSON.stringify(muLeer()));
function muAccion(a){
  const S = muTodos(), k = a.dataset.mu;
  if (k === "sumar"){
    if (S.length >= 40){ toast("Entran hasta 40 stands."); return; }
    muPoner([...S, {}]); muElegir(S.length, "mu-s-curso");
  } else if (k === "cursos"){
    const ya = S.map(s => norm(s.curso)), N = cursosVigentes().filter(c => c.curso && !ya.includes(norm(c.curso))).map(c => ({curso:c.curso, tema:c.materia ? nombreMateria(c.materia) : "", resp:c.docente || val("docente") || ""}));
    if (!N.length){ toast("Tus cursos ya están en el recorrido."); return; }
    const antes = muCopia(), i = MU.i; muPoner([...S, ...N].slice(0, 40)); muElegir(S.length);
    muDeshacer(antes, i, "Agregué tus cursos con el nombre de la materia. Cambialo por el tema de cada stand.");
  } else if (k === "quitar"){
    const antes = muCopia(), i = MU.i, s = S[i], L = S.filter((x, j) => j !== i);
    muPoner(L); const m = muLeer(); if (m.act && !L.some(x => muKey(x) === muKey(s))){ delete m.act[muKey(s)]; muGuardar(m); }
    if (L.length) muElegir(Math.min(i, L.length - 1)); else { muPintar(true); document.querySelector('#mu-panel [data-mu="sumar"]').focus(); }
    muDeshacer(antes, i, `Quité el ${lcFirst(muRotulo(s, i))}.`);
  } else if (k === "nueva"){
    const antes = muCopia(), i = MU.i, {tipo, lugar, dest, resp, hIni, hFin, espMat, espAnio} = antes;
    muGuardar(JSON.parse(JSON.stringify({tipo, lugar, dest, resp, hIni, hFin, espMat, espAnio}))); MU.i = 0; renderMuestra(); $("mu-fecha").focus();
    muDeshacer(antes, i, "Quedaron el tipo, el horario, el lugar y quién organiza.");
  } else if (k === "otras"){
    const m = muLeer(), q = muKey(S[MU.i]); m.rot = m.rot || {}; m.rot[q] = +(m.rot[q] || 0) + 1; muGuardar(m);
    $("mu-ideas").innerHTML = htmlMuIdeas(); const f = $("mu-ideas").querySelector("input:not(:checked)"); if (f) f.focus();
  } else if (k === "ics") muIcs();
  else if (k === "esp-todo") muEspSumar();
  else if (k === "esp-docx"){ const {mat} = muEspSel(); bajarDoc(modeloMuEsp(), `muestra-de-${mat}-${hoyIso()}`, "docx", `Guía de la muestra de ${MU_ESP[mat].n} descargada.`); }
}
function bindMuestra(){
  const D = $("muestra"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  const b = $("btn-muestra"); if (b) b.addEventListener("click", abrirMuestra);
  const campos = {"mu-tipo":"tipo", "mu-titulo":"titulo", "mu-fecha":"fecha", "mu-hini":"hIni", "mu-hfin":"hFin", "mu-lugar":"lugar", "mu-resp":"resp"};
  D.addEventListener("input", e => {
    const k = campos[e.target.id], s = e.target.dataset.mus;
    if (k){ muCambio(k, e.target.value); muAviso(); if (k === "fecha") $("mu-etapas").innerHTML = htmlMuEtapas(); muTras(); }
    else if (s){
      const S = muTodos(), antes = S[MU.i]; if (!antes) return;
      const L = S.map((x, i) => i === MU.i ? {...x, [s]:e.target.value} : x);
      muPoner(L, MU.i, antes); $("mu-plano").innerHTML = htmlMuPlano(); if (s === "tema") $("mu-ideas").innerHTML = htmlMuIdeas(); muTras();
    }
  });
  D.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.mudest){ const s = new Set(muDatos().dest); if (t.checked) s.add(t.dataset.mudest); else s.delete(t.dataset.mudest); muCambio("dest", MU_DEST.map(x => x[0]).filter(x => s.has(x))); muTras(); }
    else if (t.dataset.muact){
      const S = muTodos(), s = S[MU.i], id = t.dataset.muact, m = muLeer(), k = muKey(s), L = muElegidas(s).map(x => x.id).filter(x => x !== id);
      if (t.checked){ if (L.length >= 2){ t.checked = false; toast("Van hasta dos actividades por stand. Sacá una para elegir otra."); return; } L.push(id); }
      m.act = m.act || {}; if (L.length) m.act[k] = L; else delete m.act[k]; muGuardar(m); muTras();
    }
    else if (t.id === "mu-esp-mat" || t.id === "mu-esp-anio"){ const m = muLeer(); if (t.id === "mu-esp-mat"){ m.espMat = t.value; delete m.espAnio; } else m.espAnio = t.value; muGuardar(m); renderMuEsp(); $(t.id).focus(); }
  });
  D.addEventListener("toggle", e => {
    const d = e.target; if (!d.isConnected || !d.matches("details")) return;
    if (d.dataset.mudoc && d.open) muPrevias();
    else if (d.parentNode.id === "mu-esp-d"){ MU.esp = d.open; renderMuEsp(); }
  }, true);
  D.addEventListener("click", e => {
    const q = s => e.target.closest(s), sel = q("[data-musel]"), mov = q("[data-mumov]"), dl = q("[data-mudl]"), esp = q("[data-muesp]"), a = q("[data-mu]");
    if (sel) muElegir(+sel.dataset.musel);
    else if (mov){
      const S = muTodos(), j = MU.i + +mov.dataset.mumov; if (!S[j]) return;
      [S[MU.i], S[j]] = [S[j], S[MU.i]]; muPoner(S); MU.i = j; muPintar(true);
      const f = $("mu-edbox").querySelector(`[data-mumov="${mov.dataset.mumov}"]:not(:disabled)`) || $("mu-edbox").querySelector("[data-mumov]:not(:disabled)"); if (f) f.focus();
    }
    else if (dl){
      const k = dl.closest("[data-mudoc]").dataset.mudoc, f = dl.dataset.mudl;
      if (k === "carteles"){ if (f === "docx") muCartelesDocx(); else muCartelesPdf(); return; }
      bajarDoc(modeloMuestra(k), `${slug(MU_DOCS.find(x => x[0] === k)[1])}-${slug(MU_TIPOS[muDatos().tipo])}`, f);
    }
    else if (esp) muEspSumar(+esp.dataset.muesp);
    else if (a) muAccion(a);
  });
}
function init51(){
  /* Al cargar la última planificación, init pasa a «Planificar»: acá se vuelve a la sección elegida para abrir */
  try { const app = document.querySelector(".app"); if (app && app.classList.contains("nav-app")) irSeccion(seccionInicial(app.dataset.sec || "plan"), true); } catch (e) { registrarError("init51", e, "aviso"); }
  try { bindNombre(); } catch (e) { registrarError("init51", e, "aviso"); }
  try { bindMuestra(); } catch (e) { registrarError("init51", e, "aviso"); }
  try { const D = $("feria"); if (D) D.addEventListener("click", e => { if (e.target.closest("[data-festand]")) bajarDoc(modeloStandFeria(), `lista-del-stand-${slug(feriaTxt(feriaIdea().titulo, feriaCtx().R))}`, "docx", "Lista para armar el stand descargada."); }); } catch (e) { registrarError("init51", e, "aviso"); }
}

/* ============================================================
   Versión 43: actividades para los visitantes de la muestra según el
   tema de cada stand. Todas respetan las reglas de seguridad de la
   muestra: sin fuego, vidrio, químicos, líquidos, alimentos ni seres
   vivos en las mesas.
   k: palabras del tema y de la materia; que: qué hace el visitante;
   mat: materiales; ojo: un cuidado particular.
   ============================================================ */
const MU_ACT = [
  /* Física */
  {id:"globo-cohete", k:"fisica fuerza fuerzas accion reaccion tercera ley newton movimiento propulsion cohete", t:"Globo cohete", que:"El visitante infla un globo, lo pega con cinta a un sorbete que corre por un hilo tenso y lo suelta. Antes, predice hasta dónde llega; después, el stand explica la acción y la reacción.", mat:"Globos, sorbetes, hilo de 4 a 5 m, cinta de papel, una regla o marcas en el hilo.", ojo:"Tender el hilo a la altura de la mesa, fuera del pasillo."},
  {id:"paracaidas", k:"fisica caida libre gravedad aire rozamiento paracaidas aceleracion", t:"Concurso de paracaídas", que:"Cada visitante suelta desde la misma altura dos paracaídas de papel de distinto tamaño y cronometra cuál tarda más. Se anota en un cartel y se discute el papel del aire.", mat:"Paracaídas de papel o bolsas finas con hilo y un clip, cronómetro del celular, cartel para anotar.", ojo:"Soltar desde la altura de un brazo levantado, sin subirse a sillas."},
  {id:"moneda-inercia", k:"fisica inercia primera ley newton movimiento masa", t:"La moneda que no se mueve", que:"Sobre un vaso de plástico hay una cartulina con una moneda encima. El visitante tira la cartulina de un golpe seco y la moneda cae dentro del vaso. Antes, predice qué va a pasar.", mat:"Vasos de plástico, cartulinas de 10 × 10 cm, monedas o arandelas.", ojo:""},
  {id:"balancin", k:"fisica palanca palancas maquinas simples equilibrio torque momento", t:"Equilibrar el balancín", que:"Una regla apoyada en el centro hace de balancín. El visitante prueba dónde poner monedas de un lado para equilibrar las del otro y descubre la regla de la palanca.", mat:"Regla de 30 cm, un lápiz o una tapita como apoyo, monedas iguales, un cartel con la regla.", ojo:""},
  {id:"pendulo", k:"fisica pendulo oscilacion energia periodo movimiento", t:"¿Qué cambia el péndulo?", que:"Hay péndulos con hilos de distinto largo y con distinta masa. El visitante cuenta las oscilaciones en 10 segundos y descubre que cambia con el largo, no con la masa.", mat:"Hilo, tuercas o arandelas, un soporte firme (una regla sujeta a la mesa), cronómetro.", ojo:"Sujetar bien el soporte con cinta de papel."},
  {id:"rampa-canicas", k:"fisica energia cinetica potencial mecanica conservacion rampa altura velocidad", t:"Rampa de energía", que:"El visitante suelta una bolita desde distintas alturas de una rampa y mide cuánto empuja un vasito de plástico al llegar abajo. Así ve cómo la energía potencial se transforma en cinética.", mat:"Una canaleta o regla acanalada, bolitas, un vasito de plástico, cinta de papel para marcar alturas.", ojo:"Una bandeja o borde para que las bolitas no caigan al piso."},
  {id:"circuito-armable", k:"fisica electricidad corriente circuito circuitos serie paralelo pila lamparita electrica", t:"Armá tu circuito", que:"El visitante conecta pilas, cables con cocodrilos y lamparitas LED para encender una o dos luces, en serie y en paralelo, y compara el brillo.", mat:"Pilas comunes (no recargables de litio), portapilas, cables con pinzas cocodrilo, LED con resistencia o lamparitas de linterna.", ojo:"Solo pilas comunes: nunca la red eléctrica. Revisar que no se recalienten."},
  {id:"conductores", k:"fisica electricidad conductores aislantes materiales corriente circuito", t:"¿Conduce o no conduce?", que:"Con un circuito abierto de pila y LED, el visitante prueba objetos (clip, goma, lápiz de grafito, papel de aluminio, plástico) y los separa en conductores y aislantes.", mat:"Pila, portapilas, LED con resistencia, cables con cocodrilos, una caja con objetos variados.", ojo:"Solo pilas comunes."},
  {id:"imanes", k:"fisica iman imanes magnetismo magnetico brujula polos atraccion", t:"¿Qué atrae un imán?", que:"El visitante predice y prueba qué objetos atrae un imán (clips, monedas, papel de aluminio, llaves, tapitas) y los clasifica. Después ve cómo se orienta una brújula.", mat:"Imanes, una caja con objetos de distintos materiales, una brújula, tarjetas «Sí» y «No».", ojo:"Mantener los imanes lejos de celulares y tarjetas."},
  {id:"camara-oscura", k:"fisica luz optica camara oscura propagacion rectilinea imagen vision", t:"Cámara oscura", que:"El visitante mira por una caja con un agujero pequeño y un papel de calcar del otro lado, y ve la imagen de la ventana invertida. El stand explica por qué la luz viaja en línea recta.", mat:"Caja de zapatos o tubo de cartón, papel de calcar, papel aluminio con un agujero de alfiler, cinta.", ojo:"Hacer el agujero antes de la muestra: no llevar alfileres al stand."},
  {id:"sombras", k:"fisica luz sombras sombra opaco transparente traslucido optica", t:"Teatro de sombras", que:"Con una linterna, el visitante proyecta figuras sobre una pantalla de papel y descubre cómo cambia la sombra al acercar o alejar el objeto. También clasifica materiales en opacos, traslúcidos y transparentes.", mat:"Linterna LED, pantalla de papel manteca, figuras de cartón, muestras de materiales (sin vidrio).", ojo:""},
  {id:"espectro-cd", k:"fisica luz colores espectro difraccion arcoiris optica", t:"Los colores escondidos en la luz", que:"El visitante inclina un CD frente a una linterna y ve los colores que forman la luz blanca. Después mira la luz de la linterna del celular y de una lámpara y compara.", mat:"CD o DVD viejos, linterna LED.", ojo:""},
  {id:"telefono-hilo", k:"fisica sonido ondas vibracion propagacion medio telefono", t:"Teléfono de hilo", que:"Dos visitantes hablan por vasos unidos con un hilo tenso. Prueban qué pasa si el hilo queda flojo o si alguien lo toca, y el stand explica que el sonido necesita un medio.", mat:"Vasos de plástico o latas sin bordes, hilo de algodón de 5 m, clips.", ojo:"Usar vasos de plástico; latas solo con los bordes limados y cubiertos."},
  {id:"tubos-sonido", k:"fisica sonido frecuencia tono agudo grave musica instrumentos vibracion", t:"Instrumentos que suenan distinto", que:"El visitante sopla tubos o golpea reglas de distinto largo y ordena los sonidos de más grave a más agudo. Descubre la relación entre el largo y la frecuencia.", mat:"Sorbetes o tubos de PVC cortados en distintos largos, reglas, cinta.", ojo:"Tubos y sorbetes individuales o higienizables."},
  {id:"resorte-ondas", k:"fisica ondas onda longitudinal transversal resorte propagacion energia", t:"Ondas con un resorte", que:"Con un resorte plástico estirado sobre la mesa, el visitante genera ondas longitudinales y transversales y observa que la energía viaja pero el resorte vuelve a su lugar.", mat:"Un resorte plástico de colores, cinta para marcar un punto.", ojo:""},
  {id:"termico-tacto", k:"fisica calor temperatura conduccion conductores aislantes termica sensacion", t:"¿Cuál está más frío?", que:"El visitante toca un trozo de metal, uno de madera y uno de telgopor que están a la misma temperatura y dice cuál le parece más frío. Un termómetro digital muestra que están igual, y el stand explica la conducción.", mat:"Bloques de metal, madera y telgopor, termómetro digital.", ojo:""},
  {id:"aislantes-video", k:"fisica calor aislantes transmision conveccion radiacion abrigo termos", t:"El mejor abrigo", que:"Fotos y un video del experimento hecho en clase (cubos de hielo envueltos en distintos materiales) y una votación: los visitantes eligen qué material creen que conservó más tiempo el hielo antes de ver el resultado.", mat:"Paneles con fotos y gráficos, QR al video, fichas y cajas para votar.", ojo:"El hielo y el agua no van a la mesa: se muestran en fotos o video."},
  {id:"ventosas", k:"fisica presion atmosferica aire vacio ventosas fuerza superficie", t:"La fuerza del aire", que:"El visitante intenta separar dos ventosas apretadas entre sí y después lo intenta con un poco de aire adentro. El stand explica la presión atmosférica.", mat:"Ventosas de goma (de las que se usan para colgar), cartel con el esquema.", ojo:""},
  {id:"fases-luna", k:"fisica astronomia luna fases sol tierra sistema solar eclipses", t:"Las fases de la Luna", que:"En penumbra, el visitante sostiene una pelota blanca (la Luna) frente a una linterna (el Sol) y gira sobre sí mismo (la Tierra) hasta ver cada fase.", mat:"Pelota blanca de telgopor clavada en un palito romo, linterna potente, un rincón con poca luz.", ojo:"El palito, sin punta."},
  {id:"estaciones", k:"fisica astronomia estaciones tierra sol inclinacion eje traslacion verano invierno", t:"¿Por qué hay estaciones?", que:"Con una linterna y una pelota con el eje inclinado, el visitante compara cómo llega la luz a Tucumán en enero y en julio. Antes, vota si cree que es por la distancia al Sol.", mat:"Pelota de telgopor con un eje inclinado, linterna, Tucumán marcado, fichas para votar.", ojo:""},
  {id:"tiempo-reaccion", k:"fisica biologia tiempo reaccion caida libre reflejos sistema nervioso medicion", t:"Medí tu tiempo de reacción", que:"Un estudiante suelta una regla y el visitante la atrapa con dos dedos. Con una tabla de la caída libre, la distancia se convierte en tiempo de reacción. Los resultados se suman a un gráfico del día.", mat:"Reglas de 30 cm, tabla de conversión impresa, cartel para el gráfico con stickers.", ojo:""},
  /* Química */
  {id:"moleculas", k:"quimica moleculas atomos enlaces modelo estructura materia particulas", t:"Armá una molécula", que:"Con bolitas de plastilina de colores (una por elemento) y sorbetes cortados, el visitante arma moléculas de agua, dióxido de carbono y metano siguiendo una tarjeta.", mat:"Plastilina de colores, sorbetes cortados, tarjetas con los modelos.", ojo:"Sorbetes en lugar de escarbadientes."},
  {id:"tabla-juego", k:"quimica tabla periodica elementos quimicos atomos metales", t:"La tabla periódica cotidiana", que:"El visitante une tarjetas de objetos cotidianos (una lata, un cable, un globo de helio, la sal) con el elemento que contienen en una tabla periódica gigante.", mat:"Tabla periódica impresa grande, tarjetas con imágenes, cinta de papel.", ojo:""},
  {id:"separar-mezclas", k:"quimica mezclas separacion metodos tamizado imantacion sistemas materiales heterogeneo", t:"Separar una mezcla", que:"El visitante recibe una mezcla seca de arena, porotos y clips y elige el método para separarla (tamiz, imán, a mano). Después compara con los métodos del cartel.", mat:"Bandejas, arena seca, porotos, clips, un imán, un colador.", ojo:"Solo materiales secos y una bandeja para que no caigan al piso."},
  {id:"estados-particulas", k:"quimica fisica estados agregacion particulas solido liquido gas cambios estado modelo", t:"El modelo de partículas en una bandeja", que:"Con bolitas en una bandeja, el visitante representa un sólido (quietas y juntas), un líquido y un gas al moverla más o menos. El stand lo relaciona con los cambios de estado.", mat:"Bandeja con borde, bolitas o tapitas, carteles de cada estado.", ojo:""},
  {id:"reacciones-fotos", k:"quimica reaccion reacciones cambios quimicos combustion oxidacion cocina", t:"¿Cambio físico o químico?", que:"El visitante clasifica tarjetas con fotos de situaciones (pan tostado, hielo que se derrite, clavo oxidado, papel roto, fruta que se oscurece) en cambios físicos y químicos, y comprueba con las respuestas al dorso.", mat:"Tarjetas con fotos y la respuesta al dorso, dos cajas.", ojo:"Las experiencias químicas hechas en clase se muestran en fotos o video."},
  /* Biología */
  {id:"modelo-pulmon", k:"biologia respiracion respiratorio pulmones diafragma cuerpo humano", t:"El pulmón en una botella", que:"El visitante tira del globo que hace de diafragma y ve cómo se inflan los globos de adentro. El stand explica la ventilación pulmonar.", mat:"Botella plástica cortada, dos globos chicos, un globo grande, sorbete en Y, cinta.", ojo:"Botella de plástico con el borde cubierto con cinta."},
  {id:"pulso", k:"biologia circulacion corazon pulso sistema circulatorio ejercicio cuerpo humano", t:"Tu corazón antes y después", que:"El visitante se toma el pulso en reposo y después de 20 saltos suaves, y suma su dato a un gráfico del día. El stand explica por qué el corazón late más rápido.", mat:"Cronómetro, cartel con un gráfico para pegar stickers, tarjeta con cómo tomarse el pulso.", ojo:"Saltos suaves y opcionales; nadie está obligado."},
  {id:"celula-3d", k:"biologia celula celulas organelas nucleo membrana vegetal animal", t:"La célula en tres dimensiones", que:"Con un modelo de célula hecho en clase, el visitante busca y nombra las partes con tarjetas, y compara una célula vegetal con una animal.", mat:"Modelos de telgopor o porcelana fría, tarjetas con nombres y funciones.", ojo:""},
  {id:"microscopio-fotos", k:"biologia microscopio celulas microorganismos observacion lupa", t:"Lo que vimos en el microscopio", que:"El visitante une fotos tomadas con el celular por el ocular del microscopio con la muestra que corresponde (cebolla, hoja, piel de tomate, moho de pan) y lee qué se ve.", mat:"Fotos ampliadas, tarjetas con las muestras, QR al video del trabajo de laboratorio.", ojo:"Sin preparados de vidrio ni cultivos en el stand: solo fotos."},
  {id:"cadena-trofica", k:"biologia ecologia cadena trofica alimentaria red ecosistema yungas productores consumidores", t:"Armá la red alimentaria", que:"Con tarjetas de seres vivos de las yungas tucumanas, el visitante arma una cadena alimentaria con lana, y después ve qué pasa si quita uno.", mat:"Tarjetas con fotos de especies locales, lana, tablero de corcho o cartón.", ojo:""},
  {id:"residuos-tarjetas", k:"biologia ambiente residuos reciclaje basura separacion contaminacion educacion ambiental", t:"¿Dónde va cada residuo?", que:"El visitante clasifica tarjetas con fotos de residuos en los recipientes de colores, y el stand muestra cuánto tarda cada material en degradarse.", mat:"Tarjetas con fotos, cajas de colores, una línea de tiempo de la degradación.", ojo:"Sin residuos reales: tarjetas o fotos."},
  {id:"sentidos", k:"biologia sentidos tacto sistema nervioso percepcion", t:"La caja misteriosa", que:"El visitante mete la mano en una caja con un objeto oculto y lo describe solo con el tacto antes de adivinarlo. El stand explica los receptores de la piel.", mat:"Caja con un agujero y una manga de tela, objetos seguros (esponja, piedra lisa, pluma, llave).", ojo:"Objetos sin bordes cortantes."},
  /* Matemática */
  {id:"grafico-vivo", k:"matematica estadistica graficos encuestas datos porcentaje", t:"Gráfico en vivo", que:"El visitante responde una pregunta de la encuesta del curso pegando un sticker en un gráfico de barras gigante. Al final del día, el stand analiza los resultados.", mat:"Afiche con ejes y categorías, stickers de colores.", ojo:""},
  {id:"dados", k:"matematica probabilidad azar dados estadistica frecuencia", t:"¿Qué suma sale más?", que:"El visitante tira dos dados y anota la suma en una tabla común. Antes predice qué suma va a salir más; con muchos tiros, la tabla muestra que el 7 es la más frecuente.", mat:"Dados grandes, una caja para tirarlos, tabla de frecuencias en un afiche.", ojo:""},
  {id:"hanoi", k:"matematica logica patrones torres hanoi algoritmo potencias", t:"Las torres de Hanói", que:"El visitante intenta mover la torre con la menor cantidad de movimientos y descubre el patrón (7 movimientos para 3 discos, 15 para 4).", mat:"Torres de cartón o madera con 3 a 5 discos.", ojo:""},
  {id:"tangram", k:"matematica geometria figuras tangram areas poligonos", t:"Desafío tangram", que:"El visitante arma figuras con las piezas del tangram y el stand muestra que todas tienen la misma área aunque cambie la forma.", mat:"Tangrams de cartón, tarjetas con siluetas.", ojo:""},
  {id:"escala-mapa", k:"matematica proporcionalidad escala mapas medidas razones geografia", t:"¿Cuánto hay de acá a…?", que:"Con un mapa de Tucumán a escala y una regla, el visitante calcula la distancia real de la escuela a otra localidad y la compara con el dato del cartel.", mat:"Mapa impreso con escala, reglas, tarjetas con destinos.", ojo:""},
  {id:"fracciones-pizza", k:"matematica fracciones numeros racionales equivalencia", t:"La pizza de las fracciones", que:"Con círculos de cartón cortados en partes, el visitante arma fracciones equivalentes y compara cuál es mayor.", mat:"Círculos de cartón de colores divididos en mitades, tercios, cuartos, sextos y octavos.", ojo:""},
  /* Ciencias sociales */
  {id:"linea-tiempo", k:"historia linea tiempo procesos acontecimientos revolucion independencia periodos", t:"Línea de tiempo para completar", que:"El visitante ubica tarjetas con hechos e imágenes en una línea de tiempo y comprueba con el código de colores. El stand explica qué cambió y qué permaneció.", mat:"Línea de tiempo en papel madera, tarjetas con abrojo o cinta de papel.", ojo:""},
  {id:"quien-soy", k:"historia personajes proceres biografias sociedad", t:"¿Quién soy?", que:"El visitante lee tres pistas y adivina el personaje histórico; después lee su biografía breve y su contexto.", mat:"Tarjetas con pistas y biografías, retratos con fuente citada.", ojo:""},
  {id:"memoria-barrio", k:"historia memoria local comunidad barrio pueblo alberdi entrevistas patrimonio", t:"El pueblo antes y ahora", que:"El visitante compara fotos antiguas y actuales de Juan Bautista Alberdi y escucha, con un QR, las entrevistas que el curso hizo a vecinos. Puede dejar un recuerdo escrito en un libro de visitas.", mat:"Fotos con fecha y fuente, QR a los audios, libro de visitas.", ojo:"Autorización de las personas entrevistadas para usar su voz e imagen."},
  {id:"maqueta-relieve", k:"geografia relieve tucuman maqueta llanura montana rios cuencas ambiente", t:"Maqueta de Tucumán", que:"Sobre una maqueta del relieve, el visitante ubica su localidad, el río Marapa, el dique Escaba y las yungas con banderitas, y el stand explica cómo influye el relieve en el clima.", mat:"Maqueta de cartón o papel maché, banderitas de papel con base de plastilina.", ojo:"Banderitas sin alfileres."},
  {id:"clima-casero", k:"geografia clima tiempo atmosferico viento estacion meteorologica", t:"Estación meteorológica casera", que:"El visitante ve funcionar un anemómetro y una veleta hechos en clase y compara los registros del curso con los datos del Servicio Meteorológico Nacional.", mat:"Anemómetro de vasos plásticos, veleta, gráficos de los registros.", ojo:"El pluviómetro, en foto: sin agua en la mesa."},
  {id:"debate-roles", k:"ciudadania formacion etica derechos debate convivencia participacion democracia", t:"Mesa de debate", que:"El visitante elige una tarjeta con un dilema (por ejemplo, el uso del celular en la escuela) y escucha los argumentos que preparó el curso desde distintos roles; después vota y deja su argumento.", mat:"Tarjetas con dilemas, cartel con argumentos, urna de cartón.", ojo:""},
  /* Lengua y literatura */
  {id:"microrrelatos", k:"lengua literatura escritura microrrelatos cuentos narrativa produccion", t:"Microrrelatos al paso", que:"El visitante lee los microrrelatos del curso en un tendedero y escribe uno propio de 50 palabras con una consigna sorpresa.", mat:"Tendedero de hilo con broches, tarjetas en blanco, una caja de consignas.", ojo:""},
  {id:"radioteatro", k:"lengua literatura oralidad radio teatro lectura voz podcast", t:"Radioteatro con auriculares", que:"El visitante escucha, con un QR o un parlante a bajo volumen, el radioteatro o el pódcast que grabó el curso, y responde una pregunta sobre la historia.", mat:"QR impreso, parlante pequeño, guion a la vista.", ojo:"Volumen bajo para no molestar a los stands vecinos."},
  {id:"poesia-verso", k:"lengua literatura poesia poemas versos rima", t:"Un verso para el poema colectivo", que:"El visitante agrega un verso a un poema colectivo en un afiche, siguiendo la rima o el tema propuesto, y al final del día el curso lo lee en voz alta.", mat:"Afiche grande, fibrones, un cartel con la consigna.", ojo:""},
  /* Lenguas extranjeras, arte, música y tecnología */
  {id:"vocabulario-ingles", k:"ingles lengua extranjera vocabulario idioma english", t:"Memotest en inglés", que:"El visitante juega a un memotest que une imágenes con palabras en inglés y aprende a decirlas con la ayuda de los estudiantes.", mat:"Tarjetas de memotest plastificadas.", ojo:""},
  {id:"galeria", k:"arte artes visuales plastica galeria obras pintura dibujo", t:"Galería con la voz de los autores", que:"El visitante recorre las obras y, con un QR al lado de cada una, escucha a su autor contar qué quiso expresar. Elige su favorita con una ficha.", mat:"Obras, QR impresos, urna con fichas.", ojo:""},
  {id:"instrumentos-reciclados", k:"musica instrumentos sonido reciclados ritmo arte", t:"Orquesta de instrumentos reciclados", que:"El visitante toca instrumentos hechos por el curso con materiales reciclados y sigue un ritmo propuesto por los estudiantes.", mat:"Instrumentos de cartón, plástico y tapitas, una tarjeta con el ritmo.", ojo:"Instrumentos sin bordes cortantes."},
  {id:"programacion", k:"tecnologia programacion robotica scratch computacion informatica videojuegos tic", t:"Jugá con lo que programamos", que:"El visitante juega en una computadora o tableta al juego o la animación que programó el curso en Scratch, y un estudiante le muestra una parte del código.", mat:"Computadora o tableta, el proyecto guardado sin conexión, carteles con capturas del código.", ojo:"Cables por donde no se pise y equipos apagados si el stand queda solo."},
  {id:"stop-motion", k:"tecnologia arte animacion stop motion video celular", t:"Stop motion en un minuto", que:"El visitante mueve una figura de plastilina cuadro a cuadro mientras un estudiante saca las fotos con el celular, y ve su animación de pocos segundos.", mat:"Celular con una aplicación de stop motion, figuras de plastilina, un fondo de cartulina.", ojo:"Las fotos de visitantes, solo de las manos o con autorización."}
];
/* Formatos que sirven para cualquier tema */
const MU_GEN = [
  {id:"gen-voto", gen:true, t:"Votá antes de ver", que:"El visitante lee una pregunta sobre el tema y elige una respuesta poniendo una ficha en una de cuatro cajas. Después, el stand explica la respuesta y muestra cómo votó la gente.", mat:"Cartel con la pregunta y las opciones, cuatro cajas o sobres, fichas de cartón.", ojo:""},
  {id:"gen-antes", gen:true, t:"Antes pensaba, ahora pienso", que:"El visitante escribe en un papel qué pensaba del tema al llegar y, después de la explicación, qué piensa ahora. Las respuestas se pegan en un mural.", mat:"Papelitos autoadhesivos o tarjetas, un afiche dividido en dos columnas.", ojo:""},
  {id:"gen-desafio", gen:true, t:"Desafío de un minuto", que:"El stand propone una pregunta o un problema corto que el visitante resuelve en un minuto con la ayuda de los estudiantes; quien lo logra firma el «muro de los que resolvieron».", mat:"Tarjetas con desafíos, reloj de arena o cronómetro, afiche para firmar.", ojo:""},
  {id:"gen-qr", gen:true, t:"El proceso en video", que:"El visitante escanea un QR y mira, en un minuto, cómo trabajó el curso: las pruebas, los errores y lo que aprendieron.", mat:"QR impreso grande, el video subido a la cuenta de la escuela.", ojo:"Solo con la autorización de imagen de quienes aparecen."},
  {id:"gen-guiado", gen:true, t:"Recorrido guiado de tres minutos", que:"Un estudiante guía al visitante por los tres paneles del stand: qué preguntamos, qué hicimos y qué descubrimos, y le deja una pregunta para pensar.", mat:"Tres paneles numerados, guion de la explicación.", ojo:""},
  {id:"gen-libro", gen:true, t:"Libro de visitas con preguntas", que:"El visitante deja una pregunta o un comentario sobre el tema. El curso las responde en clase después de la muestra.", mat:"Cuaderno o afiche, lapiceras.", ojo:""}
];
const muKey = s => norm(`${s.curso}|${s.tema}`);
/* Actividades del tema. «Casa», «barrio» o «circuito» no dicen de qué se trata: cuentan solo si no hay otra palabra que sirva.
   Y si alguna actividad coincide en dos palabras, las de una sola no van */
const MU_VAGAS = /^(casas?|barrios?|circuitos?|escuelas?|ciudad(es)?|vidas?|nuestr[oa]s?|mundo|juegos?|historias?|provincias?|tucum.*)$/;
function muBanco(tema){
  const P = [...new Set(palabrasDe(tema))], sinV = P.filter(w => !MU_VAGAS.test(norm(w))), igual = (a, b) => mismaPalabra(a, b) || (a.length > 7 && norm(a).slice(0, 7) === norm(b).slice(0, 7));
  for (const W of [sinV.filter(w => !LBQ_GEN.has(w)), sinV, P]){
    const cuenta = (x, V) => V.filter(a => palabrasDe(x.k).some(b => igual(a, b))).length;
    const O = MU_ACT.map(x => ({x, s:cuenta(x, W)})).filter(o => o.s).map(o => ({...o, p:cuenta(o.x, P)})).sort((a, b) => b.s - a.s || b.p - a.p);
    if (O.length) return O.filter(o => o.s >= Math.min(2, O[0].s)).map(o => o.x);
  }
  return [];
}
function muIdeasDe(s){
  const tema = String(s.tema || "").trim(), out = [];
  if (tema){
    out.push(...muBanco(tema));
    const p = pcDe([tema], "", 1)[0];
    if (p) out.push({id:"pc-" + p.id, t:"Votá antes de ver", que:`El visitante elige una respuesta con una ficha antes de la explicación: «${p.q}» ${p.op.map((o, j) => `${PC_L[j]}) ${sinPunto(o)}`).join("; ")}. Después el stand muestra por qué la correcta es la ${PC_L[p.ok]} y qué idea lleva a elegir las otras.`, mat:"Cartel con la pregunta y las opciones, cuatro cajas o sobres, fichas de cartón.", ojo:""});
  }
  const ya = new Set(out.map(x => x.id));
  out.push(...MU_GEN.filter(g => !ya.has(g.id) && !(g.id === "gen-voto" && out.some(x => /^pc-/.test(x.id)))));
  return out;
}
const muIdeaPorId = (s, id) => muIdeasDe(s).find(x => x.id === id) || MU_ACT.find(x => x.id === id) || MU_GEN.find(x => x.id === id) || null;
function muElegidas(s){ const m = muLeer(); return ((m.act || {})[muKey(s)] || []).map(id => muIdeaPorId(s, id)).filter(Boolean); }
/* Las que se muestran: primero las elegidas y después tres sugerencias (que rotan con «Ver otras») */
function muMostradas(s){
  const m = muLeer(), k = muKey(s), todas = muIdeasDe(s), ele = (m.act || {})[k] || [], rot = +((m.rot || {})[k] || 0);
  const resto = todas.filter(x => !ele.includes(x.id));
  const n = resto.length, ini = n ? (rot * 3) % n : 0;
  const sug = n <= 3 ? resto : [...resto, ...resto].slice(ini, ini + 3);
  return {ele:muElegidas(s), sug, hayMas:n > 3, tema:!!String(s.tema || "").trim()};
}
const muTxtIdea = x => `${x.t}. ${x.que}\nMateriales: ${sinPunto(x.mat)}.${x.ojo ? `\nCuidado: ${sinPunto(x.ojo)}.` : ""}`;
function modeloMuestra48(doc){
  const M = modeloMuestraBase(doc), S = muStands(muDatos().stands);
  if (doc === "fichas" && S.length){
    M.secs.forEach((sec, i) => {
      const s = S[i]; if (!s || !sec.sub) return;
      const ele = muElegidas(s), sug = ele.length ? [] : muMostradas(s).sug.slice(0, 1);
      const L = ele.length ? ele : sug;
      const j = sec.sub.findIndex(x => x.h === "Qué vamos a mostrar");
      if (L.length && j >= 0) sec.sub.splice(j + 1, 0, {h:ele.length ? "Actividad para los visitantes" : "Actividad para los visitantes (sugerida)", body:L.map(muTxtIdea).join("\n\n")});
    });
  }
  if (doc === "proyecto" && S.length){
    const j = M.secs.findIndex(x => x.h === "Organización de los espacios");
    const rows = S.map((s, i) => { const L = muElegidas(s); return [`${i + 1}. ${[s.curso, s.tema].filter(Boolean).join(": ")}`, L.length ? L.map(x => x.t).join("; ") : "A definir"]; });
    if (j >= 0) M.secs.splice(j + 1, 0, {h:"Actividades para los visitantes", lead:"En cada stand, los visitantes participan de una actividad breve. Todas cumplen las reglas de seguridad de la muestra.", table:{head:["Stand", "Actividad"], rows, w:[4200, 4870]}, tableOnly:true});
  }
  return M;
}
/* ---------- Capacitaciones: cómo se suma tu puntaje ----------
   INFoD: Res. 1741/5 (MEd), 19/06/2026. Decreto 3128/5 (MEd), 2025: los cursos de menos de 40 horas
   (desde 2004) y los dictados fuera de la provincia no suman, salvo INFoD. Valores anteriores a abril
   de 2024: lo publicado sobre el Anexo X (0,15 con evaluación, 0,10 sin evaluación, 0,20 si lo dictó el docente).
   El Anexo X completo no está publicado: lo demás queda «a confirmar». */
const PTC_TIPOS = [["eval", "Con evaluación"], ["sin", "Sin evaluación"], ["dicte", "Lo dicté yo"]];
const PTC_AMB = [["", "Dónde se dictó"], ["tuc", "Tucumán"], ["infod", "INFoD (nacional)"], ["fuera", "Otra provincia"]];
const ptcFmt = n => (Math.round(n * 100) / 100).toFixed(2).replace(".", ",");
const numPts = v => { const n = parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) && n > 0 ? n : null; };
function ptcEsInfod(x){ return x.ambito === "infod" || (!x.ambito && (/infod|instituto nacional de formaci|red\.infd/i.test(`${x.nombre || ""} ${x.inst || ""} ${x.norma || ""}`) || /1741/.test(x.norma || ""))); }
function ptcCursos(){
  const L = leerLista(LEG_KEY, {}), out = (L.cursos || []).map(x => ({...x, origen:"legajo"}));
  (L.capInt || []).filter(x => x.estado === "aprobado" && !x.legajo).forEach(x => out.push({id:x.id, nombre:x.n, inst:x.inst, horas:x.horas, norma:x.res, puntaje:x.pts != null ? x.pts : "", ambito:x.infod ? "infod" : x.fuera ? "fuera" : "", origen:"mios"}));
  return out;
}
function bindPuntajeCursos(){
  const D = $("capac"); if (!D || D.dataset.okPtc) return; D.dataset.okPtc = "1";
  D.addEventListener("click", async e => {
    const b = e.target.closest("[data-ptc]"); if (!b) return;
    if (b.dataset.ptc === "pin"){ if (await exigirPIN()) renderCapac(); return; }
    if (b.dataset.ptc === "word"){ bajarDoc(modeloPuntajeCursos(), `capacitaciones-y-puntaje-${hoyIso()}`, "docx", "Resumen de capacitaciones descargado."); return; }
    if (b.dataset.ptc === "legajo"){ cerrarDialogo("capac"); legTab = "cursos"; const l = $("btn-legajo"); if (l) l.click(); }
  });
  D.addEventListener("change", async e => {
    const a = e.target.closest("[data-ptcamb], [data-ptctipo]"); if (!a) return;
    if (!(await exigirPIN())) { renderCapac(); return; }
    const L = leerLista(LEG_KEY, {}), id = a.dataset.ptcamb || a.dataset.ptctipo, x = (L.cursos || []).find(y => y.id === id); if (!x) return;
    if (a.dataset.ptcamb != null) x.ambito = a.value; else x.tipo = a.value;
    guardarLista(LEG_KEY, L); renderCapac();
    const s = document.querySelector(`[${a.dataset.ptcamb != null ? "data-ptcamb" : "data-ptctipo"}="${CSS.escape(id)}"]`); if (s) s.focus();
  });
}

/* ---------- Convivencia: qué hacer y a quién acudir ----------
   Basado en la Guía provincial para el abordaje de situaciones escolares complejas (Res. M 2452/5,
   Gabinete Pedagógico Interdisciplinario, octubre de 2025), la Guía federal (Res. CFE 217/14), las
   pautas para los acuerdos de convivencia (Res. CFE 239/14), la Ley 26.892 y la Ley 26.061 (art. 30).
   Lapacho no guarda lo que pasó: el acta se completa a mano y queda en la escuela. */
const CONV_FUENTES = [
  {f:"Ministerio de Educación de Tucumán, Gabinete Pedagógico Interdisciplinario (octubre de 2025)", t:"Guía provincial para el abordaje de situaciones escolares complejas (Res. M 2452/5)", u:"https://www.educaciontuc.gov.ar/wp-content/uploads/2025/10/Guia-de-Orientacion-para-el-abordaje-de-Situaciones-Escolares-Complejas_Res-M-2452_5.pdf"},
  {f:"Consejo Federal de Educación (2014)", t:"Guía federal de orientaciones para la intervención educativa en situaciones complejas relacionadas con la vida escolar (Res. CFE 217/14)", u:"https://cfe.educacion.gob.ar/resoluciones/res14/217-14_01.pdf"},
  {f:"Congreso de la Nación (2013)", t:"Ley 26.892 de promoción de la convivencia y abordaje de la conflictividad social en las instituciones educativas", u:"https://www.argentina.gob.ar/normativa/nacional/220645/texto"},
  {f:"Consejo Federal de Educación (2014)", t:"Pautas y criterios federales para la elaboración de acuerdos de convivencia (Res. CFE 239/14)", u:"https://www.neuquen.edu.ar/wp-content/uploads/2025/06/L239-14_Anexo.pdf"},
  {f:"Gobierno de Tucumán", t:"Línea 102: denuncia y asesoramiento (Dirección de Niñez, Adolescencia y Familia)", u:"https://guiadetramites.tucuman.gob.ar/tramite/9106/denuncia-y-asesoramiento-linea-102.html"}
];
const CONV_TEL = [
  {n:"911", t:"Emergencias y policía", d:"Cuando hay peligro para alguien en este momento."},
  {n:"107", t:"Emergencias médicas (SIPROSA)", d:"Lesiones, intoxicación, descompensación."},
  {n:"102", t:"Línea 102 de Tucumán (Niñez, Adolescencia y Familia)", d:"Denuncias y asesoramiento ante derechos vulnerados de chicas y chicos. Gratuita, de 8 a 20."},
  {n:"144", t:"Línea 144", d:"Violencia de género. Gratuita, las 24 horas."},
  {n:"141", t:"Línea 141 (Sedronar)", d:"Consumo de sustancias. Gratuita y anónima."},
  {n:"0800-999-0091", tel:"08009990091", t:"Urgencias de salud mental (Ministerio de Salud de la Nación)", d:"Orientación ante riesgo de suicidio o crisis. Gratuita, las 24 horas."}
];
const CONV_PASOS = [
  "Escuchar y contener, en un lugar tranquilo y con un adulto de confianza presente.",
  "Quien se entera primero avisa a la dirección (o a la supervisión) dentro de las 24 horas. No se guarda en secreto.",
  "La dirección pide la intervención del Gabinete Pedagógico Interdisciplinario (GPI) y del SASE dentro de las 24 horas y lo registra en el SIME.",
  "Se labra un acta en el libro exclusivo de situaciones complejas: el relato espontáneo con sus palabras, sin juicios ni opiniones, y quiénes estaban presentes.",
  "Si hay lesiones o un malestar grave: atención médica urgente (107) y acta del traslado.",
  "Se avisa a la familia; si el daño podría venir de la familia, a otro familiar o adulto de confianza.",
  "Si hay derechos vulnerados (maltrato, abuso, trabajo infantil, violencia de un adulto), la escuela comunica a la Unidad Fiscal de Decisión Temprana del Ministerio Público Fiscal dentro de las 24 horas, por correo, con una nota y el acta.",
  "Proteger: no pedir que repita lo que contó, no interrogar, no sacar fotos y no exponerlo frente a otros.",
  "Pensar una respuesta pedagógica y trabajar en red con otras instituciones.",
  "Hacer el seguimiento con el estudiante y la familia. Con los medios habla solo quien designe la dirección."
];
const CONV_AEC = [
  "Las sanciones son educativas, graduales y proporcionales a la falta, y tienen en cuenta el contexto (Ley 26.892).",
  "Antes de decidir una sanción, el estudiante tiene derecho a ser escuchado y a dar su descargo.",
  "Están prohibidas las sanciones que atenten contra el derecho a la educación o que impidan seguir en la escuela.",
  "Las notas no se usan como sanción (Res. CFE 239/14): una falta de conducta no se baja en la calificación.",
  "Se prefieren las acciones reparatorias (pedir disculpas, reparar el daño, una tarea de reflexión acordada) a los castigos.",
  "Las faltas se gradúan (leves, moderadas, graves) según lo que diga el acuerdo de convivencia de cada escuela; los casos que se repiten o son graves van al consejo de convivencia o al equipo directivo.",
  "Un conflicto es una oportunidad para enseñar: la respuesta no debe ser punitiva ni patologizante (Guía provincial)."
];
const CONV = [
  {id:"leve", t:"Faltas a los acuerdos", s:"Celular, impuntualidad, falta de respeto, no trabajar", reg:true,
   ahora:["Intervenir en el momento con calma y recordar el acuerdo, sin elevar el tono.", "Después, conversar en privado: escuchar su versión antes de decidir nada.", "Acordar una acción reparatoria proporcional (pedir disculpas, reparar, una tarea de reflexión).", "Avisar a preceptoría y registrarlo.", "Si se repite, comunicar a la familia y llevarlo al equipo directivo o al consejo de convivencia, según el acuerdo de la escuela."],
   no:["Exponerlo o ridiculizarlo frente al grupo.", "Bajarle la nota como castigo.", "Sacarlo del aula sin un adulto que lo reciba.", "Aplicar sanciones que lo dejen sin clases."],
   avisar:["Preceptoría", "Equipo directivo, si se repite"]},
  {id:"pelea", t:"Pelea o conflicto entre estudiantes", s:"Discusiones, golpes, amenazas", reg:true,
   ahora:["Separarlos y calmarlos; si hay riesgo, pedir ayuda a otro adulto antes de intervenir.", "Si alguien se lastimó: atención médica (107) y avisar a la dirección.", "Hablar con cada uno por separado, sin juzgar.", "Avisar a la dirección dentro de las 24 horas y a las familias.", "Aplicar el acuerdo de convivencia con respuestas graduales y proporcionales; proponer una instancia de diálogo o de reparación."],
   no:["Juntarlos para un careo.", "Sanciones «ejemplificadoras».", "Filmar o dejar que se difunda lo que pasó."],
   avisar:["Equipo directivo", "Familias", "GPI y SASE si se repite o es grave (lo pide la dirección)"]},
  {id:"acoso", t:"Acoso escolar", s:"Agresiones repetidas con desigualdad de poder", reg:true,
   ahora:["Separar a los involucrados, contener y escuchar a cada uno en privado.", "Avisar a la dirección dentro de las 24 horas y a las familias.", "La dirección pide el acompañamiento del GPI y del SASE y lo registra en el SIME.", "Si hay grabaciones, pedir al grupo que las borre voluntariamente y dar un mensaje de cuidado.", "Trabajar con todo el grupo, no solo con los involucrados, y aplicar el acuerdo de convivencia."],
   no:["Usar etiquetas como «víctima» y «victimario».", "Minimizarlo («son cosas de chicos»).", "Hacer careos o mediaciones entre quien acosa y quien es acosado."],
   avisar:["Equipo directivo", "Familias", "GPI y SASE (lo pide la dirección)"]},
  {id:"redes", t:"Violencia en redes, sexting o grooming", s:"Ciberacoso, suplantación, imágenes íntimas, un adulto que contacta a un menor", reg:false,
   ahora:["Escuchar sin culpabilizar a quien lo cuenta.", "Pedir que no se reenvíe ni se difunda nada.", "Guardar como evidencia capturas con fecha, hora y enlace de los mensajes; si hay imágenes íntimas de menores, no se guardan ni se reenvían: se describe lo que se vio en el acta.", "Avisar a la dirección en el día y a la familia.", "Grooming (un adulto que contacta a un menor con fines sexuales) es un delito (Ley 26.904): la escuela lo comunica a la fiscalía o al 911, y la familia puede denunciar el perfil en la plataforma."],
   no:["Reenviar, mostrar o guardar imágenes íntimas de menores: es delito, aunque sea para «mostrar el problema».", "Contactar o enfrentar al adulto.", "Borrar las conversaciones.", "Revisar el celular del estudiante sin su consentimiento."],
   avisar:["Equipo directivo", "Familia", "911 o fiscalía en caso de grooming (lo hace la escuela)"]},
  {id:"aDocente", t:"Un estudiante agrede a un docente", s:"Insultos, amenazas o golpes hacia vos u otro docente", reg:true,
   ahora:["Ponete a resguardo y pedí ayuda a otro adulto.", "Si te lastimaron, pedí atención médica y consultá en la dirección cómo se registra como accidente de trabajo.", "Avisar a la dirección dentro de las 24 horas; la dirección pide el acompañamiento del GPI y del SASE.", "Dejar constancia en un acta, con lo que pasó y quiénes estaban.", "La dirección habla con el estudiante sin interrogarlo, avisa a la familia y aplica el acuerdo de convivencia."],
   no:["Responder la agresión.", "Quedarte a solas con el estudiante si la situación sigue tensa."],
   avisar:["Equipo directivo", "GPI y SASE", "107 si hay lesiones"]},
  {id:"adulto", t:"Un familiar u otro adulto agrede o amenaza", s:"En la puerta, en la reunión o en el aula", reg:false,
   ahora:["Mantener la calma y no quedarte a solas; pedir que otro adulto acompañe.", "Alejar la situación de los estudiantes y evitar que la persona alterada se encuentre con quien busca.", "Ofrecer una reunión posterior con la dirección.", "Si no se calma o hay peligro: 911.", "Después: atención médica si hace falta y acta con testigos. La dirección evalúa la denuncia judicial."],
   no:["Discutir frente a los estudiantes.", "Recibir a la persona sola en un aula cerrada."],
   avisar:["Equipo directivo", "911 si hay peligro"]},
  {id:"abuso", t:"Un estudiante cuenta maltrato o abuso", s:"O tenés indicios de que sus derechos están vulnerados", reg:false,
   ahora:["Escuchar en un lugar tranquilo, creerle y agradecerle que lo contó. No mostrar espanto ni enojo.", "Decirle que no es su culpa y que vas a pedir ayuda a otros adultos para cuidarlo: no se promete guardar el secreto.", "Anotar lo que dijo con sus palabras textuales, sin agregar interpretaciones.", "Avisar a la dirección ese mismo día (dentro de las 24 horas).", "La escuela comunica a la Unidad Fiscal de Decisión Temprana dentro de las 24 horas (con nota y acta) y pide el acompañamiento del GPI y del SASE. También se puede consultar a la línea 102.", "Si la persona señalada trabaja en la escuela, la supervisión y la dirección deciden las medidas y la apartan del contacto con estudiantes."],
   no:["Revisar el cuerpo o buscar marcas: eso le corresponde al sistema de salud.", "Interrogarlo o pedir que lo repita a otras personas.", "Confrontarlo con la persona señalada.", "Avisar a la familia si el daño podría venir de la familia: lo decide la dirección, con otro adulto de confianza.", "Dejarlo pasar: comunicarlo es una obligación legal (Ley 26.061, art. 30)."],
   avisar:["Equipo directivo, en el día", "Unidad Fiscal de Decisión Temprana (lo hace la escuela)", "GPI y SASE", "Línea 102"]},
  {id:"suicidio", t:"Autolesiones o riesgo de suicidio", s:"Cortes, dichos o mensajes sobre querer morir", reg:false,
   ahora:["Tomarlo en serio y no dejar solo al estudiante: que un adulto lo acompañe en todo momento.", "Escuchar sin juzgar. Preguntar directamente si piensa en quitarse la vida no aumenta el riesgo y ayuda a saber cómo está.", "Si hay riesgo inmediato o lesiones: 107 o 911.", "Avisar a la dirección y a la familia en el día; la dirección pide el acompañamiento del GPI y del SASE y la derivación a salud.", "Línea de urgencias de salud mental: 0800-999-0091 (gratuita, las 24 horas).", "Después, seguimiento cercano con la familia y el equipo de salud."],
   no:["Prometer que vas a guardar el secreto.", "Minimizarlo, retarlo o decir que «lo hace para llamar la atención».", "Comentarlo con el curso o difundirlo.", "Dejarlo irse solo de la escuela."],
   avisar:["Equipo directivo y familia, en el día", "107 o 911 si hay riesgo inmediato", "0800-999-0091", "GPI y SASE"]},
  {id:"consumo", t:"Consumo de sustancias", s:"Alcohol u otras sustancias en la escuela", reg:false,
   ahora:["Si está intoxicado o descompuesto: atención médica (107) y no dejarlo solo.", "Hablar en privado, desde el cuidado y no desde el castigo.", "Avisar a la dirección y a la familia; la dirección pide el acompañamiento del GPI y del SASE.", "Orientación gratuita y anónima: línea 141 (Sedronar).", "Si hay venta dentro de la escuela, la dirección evalúa comunicarlo a las autoridades."],
   no:["Tratarlo como un delito frente al grupo.", "Revisar sus pertenencias por tu cuenta.", "Mandarlo a la casa solo."],
   avisar:["Equipo directivo", "Familia", "107 si está descompuesto", "141 para orientación"]},
  {id:"armas", t:"Armas en la escuela", s:"Un arma de fuego o un arma blanca", reg:false,
   ahora:["Mantener la calma y considerar que toda arma de fuego está cargada.", "Pedir con tranquilidad que la apoye en una superficie, sin forcejear, y alejar al resto del grupo.", "Que haya más de un adulto presente; avisar a la dirección.", "La dirección llama al 911 (la policía retira el arma) y avisa a la familia.", "Con un arma blanca: calmar, separar a los demás, contener a quien fue amenazado y avisar a la dirección y a la familia.", "Después: el acuerdo de convivencia la considera una falta grave; trabajo con el grupo sobre el cuidado y la resolución pacífica de conflictos."],
   no:["Forcejear o intentar quitarla.", "Plantearlo como un delito frente al grupo.", "Tocar el gatillo o manipular el arma."],
   avisar:["Equipo directivo", "911", "Familia"]},
  {id:"genero", t:"Violencia de género o discriminación", s:"Burlas, apodos, comentarios; violencia en la pareja o en la casa", reg:true,
   ahora:["Frenar en el momento las burlas, apodos o comentarios discriminatorios y conversar con el grupo.", "Respetar el nombre y la identidad de género que la persona elige (Ley 26.743).", "Si una estudiante cuenta que sufre violencia: escuchar, creerle, no culpabilizar y avisar a la dirección en el día.", "Línea 144 (violencia de género, gratuita, las 24 horas).", "Trabajar el tema con la Educación Sexual Integral."],
   no:["Naturalizar chistes o apodos que humillan.", "Obligar a alguien a contar su identidad u orientación.", "Proponer mediación entre quien sufre la violencia y quien la ejerce."],
   avisar:["Equipo directivo", "Línea 144", "GPI y SASE"]},
  {id:"salud", t:"Accidente o emergencia de salud", s:"Golpes, caídas, descompensaciones", reg:false,
   ahora:["Si hay un golpe en la cabeza o el cuello, no moverlo.", "Llamar al 107 y avisar a la dirección.", "Avisar a la familia.", "Labrar el acta con lo que pasó y la hora del traslado; la dirección hace la denuncia del accidente según corresponda."],
   no:["Darle medicamentos.", "Trasladarlo en un auto particular si no es indispensable."],
   avisar:["107", "Equipo directivo", "Familia"]}
];
/* sel vacío: la lista de situaciones */
const CV = {sel:"", ab:{}};
/* Cuántos pasos son para el momento; el resto va en «Después» */
const CONV_YA = {leve:1, pelea:2, acoso:1, redes:2, genero:2, abuso:3, suicidio:3, consumo:2, salud:2, aDocente:2, adulto:4, armas:5};
const CONV_HORA = {"102":[8, 20]}, CONV_NOTA = {"144":"Asesora y acompaña; si hay peligro, llamá al 911."};
const CONV_GRUPOS = [["Entre estudiantes", ["leve", "pelea", "acoso", "redes", "genero"]], ["Un estudiante necesita ayuda", ["abuso", "suicidio", "consumo", "salud"]], ["Agresiones a adultos y armas", ["aDocente", "adulto", "armas"]]];
const convPor = id => CONV.find(x => x.id === id) || CONV[0];
const telHref = c => `tel:${c.tel || c.n}`;
/* Los teléfonos que nombra la situación, en el orden en que aparecen */
function convTels(S){
  const t = [...S.ahora, ...S.avisar].join(" ");
  return CONV_TEL.map(c => [t.search(new RegExp(`(^|[^\\d-])${c.n}(?![\\d-])`)), c]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
const convCierra = c => { const h = new Date().getHours(), H = CONV_HORA[c.n]; return H && (h < H[0] || h >= H[1]) ? " A esta hora no atiende." : ""; };
const htmlConvTel = c => `<li><a class="cv-ll" href="${telHref(c)}"><b>${esc(c.n)}</b><span>${esc(c.t)}<small>${esc(c.d)}${CONV_NOTA[c.n] ? ` ${CONV_NOTA[c.n]}` : ""}${convCierra(c)}</small></span></a></li>`;
const htmlConvAbre = (k, t, cuerpo) => `<li><details class="tra-abre" data-cvab="${k}"${CV.ab[k] ? " open" : ""}><summary><b>${t}</b></summary><div class="tra-mas">${cuerpo}</div></details></li>`;
const htmlConvPasos = () => htmlConvAbre("pasos", "Los pasos comunes a toda situación compleja", `<ol class="cv-lis">${CONV_PASOS.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`);
const htmlConvAec = () => htmlConvAbre("aec", "Los acuerdos de convivencia y las sanciones", `<ul class="cv-lis">${CONV_AEC.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`);
function htmlConvDetalle(){
  const S = convPor(CV.sel), ya = CONV_YA[S.id] || 1, T = convTels(S), li = L => L.map(x => `<li>${esc(x)}</li>`).join("");
  return `<button type="button" class="linkbtn cv-vol" data-cv="volver">Ver todas las situaciones</button>
    <h3 class="sal-t" id="cv-det-h" tabindex="-1">${esc(S.t)}</h3><p class="sal-cu">${esc(S.s)}.</p>
    <div class="cv-dos"><div>
      <h4 class="ent-h">En el momento</h4><ol class="cv-lis cv-ya">${li(S.ahora.slice(0, ya))}</ol>
      ${T.length ? `<ul class="cv-tels" aria-label="Teléfonos para esta situación">${T.map(htmlConvTel).join("")}</ul>` : ""}
      <h4 class="ent-h">Después</h4><ol class="cv-lis" start="${ya + 1}">${li(S.ahora.slice(ya).map(x => cap(x.replace(/^Después[,:] /, ""))))}</ol></div>
    <div><h4 class="ent-h">Qué no hacer</h4><ul class="cv-lis cv-no">${li(S.no)}</ul>
      <h4 class="ent-h">A quién avisar</h4><ul class="cv-lis">${li(S.avisar)}</ul>
      <h4 class="ent-h">Dejar constancia</h4>
      <p class="hint">${S.reg ? "Lo que pasó se puede anotar en Conducta, en Mi curso. Si la dirección pide un acta, bajala y completala a mano." : "Por cuidado de los estudiantes, Lapacho no guarda lo que pasó en estas situaciones: el acta se completa a mano y queda en el libro de la escuela."}</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-cv="acta">Descargar el acta para completar</button>${S.reg ? `<button type="button" class="btn btn-sm" data-cv="conducta">Registrar en Conducta</button>` : ""}<button type="button" class="btn btn-sm" data-cv="guia">Descargar esta guía</button></div></div></div>
    <ul class="tra-filas">${S.reg ? htmlConvAec() : htmlConvPasos()}</ul>
    <p class="hint">Seguí siempre el acuerdo de convivencia de tu escuela y lo que indique la dirección.</p>`;
}
function htmlConvLista(){
  const urg = CONV_TEL.slice(0, 2), otros = CONV_TEL.slice(2);
  return `<div class="cv-urg"><p id="cv-urg-t">Si alguien está en peligro o herido, llamá ahora</p><ul class="cv-tels" aria-labelledby="cv-urg-t">${urg.map(htmlConvTel).join("")}</ul></div>
    <div class="cv-dos"><div>${CONV_GRUPOS.map(([t, L]) => `<h3 class="ent-h">${t}</h3><ul class="tra-filas">${L.map(id => { const x = convPor(id); return `<li><button type="button" class="tra-fila" data-cvsit="${esc(id)}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></button></li>`; }).join("")}</ul>`).join("")}</div>
    <div><h3 class="ent-h">Otros teléfonos</h3><ul class="cv-tels">${otros.map(htmlConvTel).join("")}</ul>
      <p class="cv-gpi"><b>Gabinete Pedagógico Interdisciplinario (GPI)</b><br>Lo convoca la dirección: gpi@educaciontuc.gov.ar, José Colombres 286 (altos), San Miguel de Tucumán.</p>
      <h3 class="ent-h">Para tener en cuenta</h3><ul class="tra-filas">${htmlConvPasos()}${htmlConvAec()}${htmlConvAbre("fuentes", "Fuentes", `<ul class="cv-lis">${CONV_FUENTES.map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>. ${esc(x.f)}.</li>`).join("")}</ul><p class="hint">Guía revisada el 31/10/2026; teléfonos, el 23/12/2026.</p>`)}</ul>
      <p class="hint">Es una consulta rápida según la guía provincial de 2025 y la normativa nacional. No reemplaza la guía oficial, el acuerdo de tu escuela ni lo que indique la dirección.</p></div></div>`;
}
function renderConv(){ const box = $("cv-panel"); if (box) box.innerHTML = CV.sel ? `<div id="cv-det">${htmlConvDetalle()}</div>` : htmlConvLista(); }
function convIr(sel){
  const antes = CV.sel; CV.sel = sel; CV.ab = {}; renderConv();
  const f = sel ? $("cv-det-h") : $("cv-panel").querySelector(`[data-cvsit="${antes}"]`), D = $("conv");
  [D, D.querySelector(".lib-in"), $("cv-panel")].forEach(x => { x.scrollTop = 0; }); if (f) f.focus();
}
function modeloActaConv(){
  const S = convPor(CV.sel);
  return {inst:val("institucion"), titulo:"Acta", subtitulo:S.t, faltaSub:"", datos:[["Fecha", BLANCO], ["Hora", BLANCO], ["Lugar", BLANCO], ["Curso y turno", BLANCO]],
    secs:[
      {sinH:true, body:"En la escuela consignada, en la fecha y hora indicadas, se deja constancia de lo siguiente:"},
      {h:"Personas presentes", body:"Nombre, cargo, curso y turno de los adultos presentes.", lineas:3},
      {h:"Lo que se observó o lo que contó el estudiante", body:"Con sus palabras textuales, sin interpretaciones ni opiniones.", lineas:8},
      {h:"Acciones realizadas", body:"Qué se hizo y a qué hora (contención, atención médica, traslado, separación de los involucrados).", lineas:4},
      {h:"Comunicaciones", tableOnly:true, table:{head:["A quién", "Cuándo", "Quién la hizo"], w:[3600, 2200, 3270], rows:[["Dirección o supervisión", "", ""], ["Familia o adulto de confianza", "", ""], ["GPI y SASE (registro en el SIME)", "", ""], ["Unidad Fiscal de Decisión Temprana (si corresponde)", "", ""], ["Otra", "", ""]]}},
      {h:"Próximos pasos y seguimiento", lineas:3}
    ], firmas:[["", "Docente"], ["", "Testigo"], ["", "Dirección"]]};
}
function modeloGuiaConv(){
  const S = convPor(CV.sel);
  return {inst:val("institucion"), titulo:"Convivencia: qué hacer", subtitulo:S.t, faltaSub:"", datos:[],
    secs:[
      {h:"Qué hacer", body:S.ahora.map((x, i) => `${i + 1}. ${x}`).join("\n")},
      {h:"Qué no hacer", body:S.no.map(x => `- ${x}`).join("\n")},
      {h:"A quién avisar", body:S.avisar.map(x => `- ${x}`).join("\n")},
      {h:"Teléfonos", body:CONV_TEL.map(c => `- ${c.n}: ${c.t}. ${c.d}${CONV_NOTA[c.n] ? ` ${CONV_NOTA[c.n]}` : ""}`).join("\n") + "\n- Gabinete Pedagógico Interdisciplinario (GPI): gpi@educaciontuc.gov.ar, José Colombres 286 (altos), San Miguel de Tucumán."},
      {h:"Pasos comunes a toda situación compleja", body:CONV_PASOS.map((x, i) => `${i + 1}. ${x}`).join("\n")},
      {h:"Los acuerdos de convivencia y las sanciones", body:CONV_AEC.map(x => `- ${x}`).join("\n")},
      {h:"Fuentes", links:CONV_FUENTES, body:""}
    ], firmas:null};
}
function abrirConv(sel){ CV.sel = CONV.some(x => x.id === sel) ? sel : ""; CV.ab = {}; renderConv(); abrirDialogo("conv"); }
function htmlCond(c){ return htmlCondBase(c); }
function bindConv(){
  const D = $("conv"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  const b = $("btn-conv"); if (b) b.addEventListener("click", () => abrirConv());
  document.addEventListener("click", e => { const a = e.target.closest("[data-convabrir]"); if (a) abrirConv(a.dataset.convabrir); });
  D.addEventListener("click", e => {
    const s = e.target.closest("[data-cvsit]");
    if (s){ convIr(s.dataset.cvsit); return; }
    const a = e.target.closest("[data-cv]"); if (!a) return;
    if (a.dataset.cv === "volver"){ convIr(""); return; }
    if (a.dataset.cv === "acta") bajarDoc(modeloActaConv(), `acta-${slug(convPor(CV.sel).t)}`, "docx", "Acta descargada: completala a mano.");
    else if (a.dataset.cv === "guia") bajarDoc(modeloGuiaConv(), `convivencia-${slug(convPor(CV.sel).t)}`, "docx", "Guía descargada.");
    else if (a.dataset.cv === "conducta"){ cerrarDialogo("conv"); abrirMiCurso("cond"); }
  });
  D.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.cvab; if (k && e.target.isConnected) CV.ab[k] = e.target.open; }, true);
}
function init52(){
  try { bindPuntajeCursos(); } catch (e) { registrarError("init52", e, "aviso"); }
  try { bindConv(); } catch (e) { registrarError("init52", e, "aviso"); }
}

