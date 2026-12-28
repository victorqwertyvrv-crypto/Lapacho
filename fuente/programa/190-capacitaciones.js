/* ============================================================
   Capacitaciones que suman puntaje
   ============================================================ */
/* Tabla de INFoD: Res. 1741/5 (MEd), 19/06/2026 */
const INFOD_TABLA = [[20, 35, 1.5], [36, 50, 2.3], [51, 120, 2.62], [121, 199, 3.1], [200, 399, 3.9], [400, 9999, 6.3]];
function puntosInfod(h){ const f = INFOD_TABLA.find(([a, b]) => h >= a && h <= b); return f ? f[2] : null; }
const INFOD_URL = "https://red.infd.edu.ar";
const FILO_URL = "https://filo.unt.edu.ar/category/capacitacion-docente/";
/* Catálogo: se renueva en cada actualización mensual. Solo datos publicados por quien dicta el curso. */
const CAPAC_ACT = "2026-11-29";
const CAPAC = [
  {id:"inf-fin60", n:"Educación financiera en clave didáctica", inst:"INFoD", infod:true, horas:60, mod:"Virtual autoasistido", dest:"Secundaria, todas las áreas", area:["todas"], ed:"1.ª cohorte 2026 (inicio 01/04)", est:"cerrada", costo:"Gratuito", url:INFOD_URL},
  {id:"inf-fin30", n:"Educación financiera: conceptos clave y estrategias transversales aplicadas", inst:"INFoD", infod:true, horas:30, mod:"Virtual autoasistido", dest:"Secundaria, todas las áreas", area:["todas"], ed:"1.ª cohorte 2026 (inicio 01/04)", est:"cerrada", costo:"Gratuito", url:INFOD_URL},
  {id:"inf-trib", n:"Educación tributaria y convivencia democrática (con ARCA)", inst:"INFoD", infod:true, horas:40, mod:"Virtual tutorado", dest:"Secundaria, todas las áreas", area:["todas"], ed:"1.ª cohorte 2026 (inicio 18/03)", est:"cerrada", costo:"Gratuito", url:INFOD_URL},
  {id:"inf-holo", n:"La enseñanza del Holocausto: la escuela frente a los genocidios del siglo XX", inst:"INFoD", infod:true, horas:40, mod:"Virtual autoasistido", dest:"Todos los niveles", area:["todas", "historia"], ed:"1.ª cohorte 2026 (inicio 18/03)", est:"cerrada", costo:"Gratuito", url:INFOD_URL},
  {id:"inf-div", n:"Diversidad cultural y no discriminación (con DAIA)", inst:"INFoD", infod:true, horas:40, mod:"Virtual autoasistido", dest:"Todos los niveles", area:["todas"], ed:"1.ª cohorte 2026 (inicio 18/03)", est:"cerrada", costo:"Gratuito", url:INFOD_URL},
  {id:"inf-min", n:"De la minería a la vida cotidiana", inst:"INFoD", infod:true, horas:50, mod:"Virtual autoasistido", dest:"Todos los niveles", area:["todas", "ciencias naturales", "geografía", "química"], ed:"2026", est:"cerrada", costo:"Gratuito", url:INFOD_URL},
  {id:"inf-28", n:"Cursos virtuales nacionales: 28 propuestas (matemática, inteligencia artificial, educación ambiental, idiomas, convivencia y otras)", inst:"INFoD", infod:true, horas:null, mod:"Virtual autoasistido o tutorado", dest:"Según el curso", area:["todas", "matemática", "ciencias naturales"], ed:"Cohorte de agosto 2026 (inscripción hasta el 26/08)", est:"cerrada", costo:"Gratuito", url:"https://red.infd.edu.ar/formacion-docente-continua-comenzo-la-inscripcion-de-cursos-virtuales-2/", nota:"Las horas cambian según el curso: fijate la carga horaria de cada uno para saber cuánto suma."},
  {id:"inf-web", n:"Webinarios del INFoD", inst:"INFoD", infod:true, web:true, horas:2, mod:"Virtual sincrónico", dest:"Todos los niveles", area:["todas"], ed:"2026", est:"abierta", costo:"Gratuito", url:"https://red.infd.edu.ar/webinarios/", nota:"Los webinarios no tienen resolución y no otorgan puntaje."},
  {id:"unt-terr", n:"Pensar el territorio contemporáneo: población, ambiente y educación socioambiental", inst:"Facultad de Filosofía y Letras (UNT)", res:"1926/5", horas:null, mod:"Virtual", dest:"Docentes de Geografía", area:["geografía"], ed:"2026", est:"consultar", costo:"Consultar", url:FILO_URL},
  {id:"unt-leng", n:"Repensando la lengua en la escuela", inst:"Facultad de Filosofía y Letras (UNT)", res:"1897/5", horas:null, mod:"Semipresencial", dest:"Docentes de Lengua", area:["lengua"], ed:"2026", est:"consultar", costo:"Consultar", url:FILO_URL},
  {id:"unt-ing", n:"Innovación y tecnología en la enseñanza del inglés", inst:"Facultad de Filosofía y Letras (UNT)", res:"1848/5", horas:null, mod:"Virtual", dest:"Docentes de Inglés", area:["inglés"], ed:"2026", est:"consultar", costo:"Consultar", url:FILO_URL},
  {id:"unt-ing60", n:"Ateneo: a 60 años del cierre de ingenios azucareros tucumanos", inst:"Facultad de Filosofía y Letras (UNT)", res:"0780/5", horas:null, mod:"Semipresencial", dest:"Docentes (historia y ciencias sociales)", area:["historia", "geografía", "ciencias sociales"], ed:"2026 (dos cohortes)", est:"consultar", costo:"Consultar", url:"https://filo.unt.edu.ar/2026/05/28/ateneo-con-puntaje-a-60-anos-del-cierre-de-ingenios-azucareros-tucumanos-2/"},
  {id:"unt-ciud", n:"Construcción de ciudadanía en contextos complejos", inst:"Facultad de Filosofía y Letras (UNT)", res:"", horas:null, mod:"Semipresencial", dest:"Asesores pedagógicos y docentes de secundaria de todas las áreas", area:["todas"], ed:"Septiembre 2026", est:"consultar", costo:"Consultar", url:FILO_URL},
  {id:"cgce-fin", n:"Habilidades financieras en estudiantes", inst:"Colegio de Graduados en Ciencias Económicas de Tucumán", res:"", horas:null, mod:"Consultar", dest:"Docentes", area:["todas", "economía"], ed:"2026", est:"consultar", costo:"Consultar", url:"https://www.cgcetucuman.org.ar/inscripciones-abiertas-para-la-capacitacion-habilidades-financieras-en-estudiantes-con-puntaje-docente/"},
  {id:"min-ia", n:"Capacitación docente en inteligencia artificial (2.ª edición)", inst:"Ministerio de Educación de Tucumán", res:"", horas:null, mod:"Consultar", dest:"Docentes", area:["todas"], ed:"Abril 2026", est:"consultar", costo:"Gratuito", url:"https://www.educaciontuc.gov.ar/2026/04/08/se-lanzo-la-2-a-capacitacion-docente-en-inteligencia-artificial/"},
  {id:"min-fdci", n:"Cursos de la plataforma del Ministerio (Formación Docente Continua e Investigación, antes FORMAR)", inst:"Ministerio de Educación de Tucumán", res:"", horas:null, mod:"Virtual y presencial", dest:"Docentes con título habilitante", area:["todas"], ed:"Permanente", est:"consultar", costo:"Gratuito", url:"https://capacitaciondocente.educaciontuc.gov.ar/", nota:"Hay que estar registrado en el Panel Docente. Asistencia mínima: 100 % en cursos a distancia y 80 % en presenciales."},
  {id:"unt-diplo-ia", n:"Diplomatura de Posgrado en Inteligencia Artificial: desafíos epistemológicos y proyecciones educativas", inst:"Facultad de Filosofía y Letras (UNT)", res:"", horas:120, mod:"Virtual", dest:"Docentes, investigadores y profesionales", area:["todas"], ed:"3.ª cohorte, octubre a diciembre de 2026 (tres cursos de 40 h; se pueden hacer por separado)", est:"consultar", costo:"$90.000 la diplomatura; $120.000 cada curso suelto", url:"https://www.lagaceta.com.ar/nota/1155971/sociedad/inteligencia-artificial-educacion-unt-abre-nueva-diplomatura-virtual.html", nota:"La nota (06/10/2026) dice que otorga 4 puntos por el Decreto 292/26 del MEd, ítem F.9.1.8, y que la inscripción está abierta. No cita resolución: confirmá antes de pagar. Consultas: diplomatura.ia@filo.unt.edu.ar.", alta:"2026-11-07"},
  {id:"unt-sied-ia", n:"Inteligencia Artificial para Docentes: herramientas y aplicaciones prácticas", inst:"SIED, Secretaría Académica (UNT)", res:"0682/5", horas:40, mod:"Virtual", dest:"Directivos, asesores pedagógicos y docentes de todos los niveles y áreas", area:["todas", "tecnología"], ed:"3.ª cohorte (inicio 02/06/2026; inscripción hasta el 28/05)", est:"cerrada", costo:"Consultar", url:"https://medios.unt.edu.ar/2026/05/15/la-unt-abre-una-nueva-cohorte-del-curso-de-inteligencia-artificial-para-docentes/", nota:"Según la UNT otorga 0,75 puntos. Son 40 horas cátedra. Atento a una próxima cohorte.", alta:"2026-11-07"},
  {id:"unt-diplo-cuid", n:"Diplomatura Universitaria «Formación para el cuidado y el bienestar estudiantil» (grooming, salud mental y consumos)", inst:"Secretaría Académica (UNT)", res:"", horas:null, mod:"Consultar", dest:"Docentes", area:["todas"], ed:"2026 (aprobada por Res. DGD 3101/2026 de la UNT)", est:"consultar", costo:"Gratuito", url:"https://www.lagaceta.com.ar/nota/1138558/sociedad/grooming-salud-mental-consumos-unt-abre-diplomatura-para-formar-docentes.html", nota:"La publicación es de mitad de año: preguntá si queda cupo o si abre otra cohorte. La resolución citada es de la UNT, no del Ministerio: resolución a confirmar antes de contar con el puntaje.", alta:"2026-11-12"},
  {id:"unt-ext-matia", n:"Secuencias didácticas y resolución de problemas matemáticos con IA", inst:"Secretaría de Extensión (UNT), Educación No Formal", res:"", horas:null, mod:"Consultar", dest:"Docentes, directores y supervisores de Matemática de todos los niveles y modalidades", area:["matemática"], ed:"2026 (inicio 13/06)", est:"consultar", costo:"Consultar", url:"https://secretariaextension.unt.edu.ar/secuencias-didacticas-y-resolucion-de-problemas-matematicos-con-ia/", nota:"La publicación (21/05/2026) dice que tiene puntaje docente pero no cita resolución: preguntá antes de pagar si abre otra cohorte. Consultas: educacion.noformal@se.unt.edu.ar.", alta:"2026-11-29"},
  {id:"unt-pobl", n:"Población, territorio y ambiente: claves para la enseñanza de problemáticas socioambientales contemporáneas", inst:"Facultad de Filosofía y Letras (UNT)", res:"", horas:40, mod:"Semipresencial", dest:"Docentes de Geografía, Historia, Economía, Sociología, Ética, Biología, Ciencias de la tierra y Ciencias Sociales (secundario y superior)", area:["geografía", "historia", "biología", "ciencias naturales", "ciencias sociales"], ed:"2026 (27/05 al 15/07; inscripción hasta el 18/05)", est:"cerrada", costo:"$80.000", url:"https://filo.unt.edu.ar/2026/05/12/curso-con-puntaje-poblacion-territorio-y-ambiente/", nota:"Según la Facultad otorga 0,75 puntos (remite al Decreto 292/5). Son 40 horas cátedra.", alta:"2026-11-29"},
  {id:"unt-fra26", n:"XVIII Congreso Nacional de Profesores de Francés", inst:"Facultad de Filosofía y Letras (UNT)", res:"", horas:null, mod:"Presencial (San Miguel de Tucumán)", dest:"Docentes de francés de todos los niveles y modalidades", area:["francés", "lenguas extranjeras"], ed:"30/09 al 02/10/2026 (inscripción hasta el 21/09)", est:"cerrada", costo:"Consultar", url:"https://filo.unt.edu.ar/2026/09/17/capacitacion-xviii-congreso-nacional-de-profesores-de-frances/", nota:"Según la Facultad otorga 0,75 puntos (remite al Decreto 292/5).", alta:"2026-11-29"},
];
const CAPAC_FUENTES = [
  ["Plataforma del Ministerio (FDCI)", "https://capacitaciondocente.educaciontuc.gov.ar/"],
  ["INFoD: cursos nacionales", INFOD_URL],
  ["Filosofía y Letras (UNT): cursos con puntaje", FILO_URL],
  ["SADOP Tucumán", "http://tucuman.sadop.net/"],
  ["ATEP (Facebook)", "https://www.facebook.com/search/top?q=" + encodeURIComponent("ATEP Tucumán cursos con puntaje")],
  ["APEMyS (Facebook)", "https://www.facebook.com/search/top?q=" + encodeURIComponent("APEMyS Tucumán cursos puntaje")],
  ["UDT (Facebook)", "https://www.facebook.com/search/top?q=" + encodeURIComponent("UDT Unión Docentes Tucumanos cursos puntaje")],
  ["AMET Tucumán (Facebook)", "https://www.facebook.com/search/top?q=" + encodeURIComponent("AMET Tucumán cursos puntaje")],
  ["Comunicados y padrones de la Junta", "https://padrones.educaciontuc.gov.ar"]
];
/* Áreas afines para reconocer la relación con el título */
const AREAS_AFINES = {
  "fisica":["física", "fisicoquímica", "ciencias naturales", "química", "matemática", "tecnología", "astronomía"],
  "quimica":["química", "fisicoquímica", "ciencias naturales", "biología"],
  "biologia":["biología", "ciencias naturales", "química", "educación ambiental"],
  "matematica":["matemática", "física", "economía", "tecnología"],
  "geografia":["geografía", "ciencias sociales", "historia"],
  "historia":["historia", "ciencias sociales", "geografía", "formación ética"],
  "lengua":["lengua", "literatura"],
  "ingles":["inglés", "idiomas"]
};
function misAreas(){
  const L = leerLista(LEG_KEY, {});
  const textos = [...(L.junta || []).map(x => `${x.materia} ${x.otros || ""}`), ...(L.titulos || []).map(x => x.titulo || "")].join(" ");
  const t = norm(textos), out = new Set();
  Object.entries(AREAS_AFINES).forEach(([k, a]) => { if (t.includes(k) || a.slice(0, 1).some(x => t.includes(norm(x)))) a.forEach(x => out.add(norm(x))); });
  if (/fisicoquimica/.test(t)) AREAS_AFINES.fisica.forEach(x => out.add(norm(x)));
  if (/ciencias naturales/.test(t)) ["ciencias naturales", "física", "química", "biología"].forEach(x => out.add(norm(x)));
  return out;
}
function relacionCurso(areas, texto){
  const mias = misAreas();
  if (!mias.size) return null;
  const a = (areas || []).map(norm), t = norm(texto || "");
  if (a.length){
    if (a.some(x => mias.has(x))) return {k:"alta", t:"Relacionado con tus materias"};
    if (a.includes("todas")) return {k:"media", t:"Sirve para cualquier materia"};
    return {k:"baja", t:"De otra área"};
  }
  if (!t) return null;
  if ([...mias].some(m => new RegExp(`\\b${m}`).test(t))) return {k:"alta", t:"Relacionado con tus materias"};
  if (/todas las areas|todas las materias|todos los niveles|docentes de (nivel )?secundari/.test(t)) return {k:"media", t:"Sirve para cualquier materia"};
  return null;
}
/* ¿Este curso me suma? */
function datosDeTexto(txt){
  const t = String(txt || ""), o = {};
  const h = /(?:carga horaria[^\d]{0,15})?(\d{2,3})\s*(?:h\b|hs\b|hs\.|horas)/i.exec(t);
  if (h) o.horas = +h[1];
  const r = /\b(?:res(?:oluci[oó]n)?|r\.?\s?m\.?)\.?\s*(?:ministerial\s*)?(?:n(?:ro)?\s*[°º.o*#]*\s*)?(\d{2,5})\s*[\/-]\s*5\b/i.exec(t);
  if (r) o.res = `${r[1]}/5`;
  o.infod = /\binfod\b|instituto nacional de formaci[oó]n docente|red\.infd|nuestra escuela/i.test(t);
  o.web = /webinar|webinario|conversatorio/i.test(t);
  o.otroNivel = /\b(nivel )?(inicial|primari[oa])\b/i.test(t) && !/secundari/i.test(t);
  return o;
}
const PROMPT_CURSO = `Esta imagen es el flyer o la publicación de un curso o capacitación para docentes (Tucumán, Argentina). Extraé los datos que se vean y devolvé solo un objeto JSON con estas claves (texto vacío o null si no aparece): "nombre", "institucion", "horas" (número, carga horaria total), "resolucion" (como aparece, por ejemplo "Res. N.º 1926/5 (MEd)"), "modalidad", "destinatarios", "inscripcion_hasta" (fecha AAAA-MM-DD), "costo", "enlace", "texto" (todo el texto relevante del flyer, en una sola línea).`;
async function leerCursoCaptura(files){
  const lim = await puedeVerImagenes().catch(() => null);
  if (lim){
    try {
      const r = await caps.sample.json(PROMPT_CURSO, {images:[...files].slice(0, lim.maxCount || 3), modelTier:"default", cache:false});
      if (r && typeof r === "object") return {txt:[r.nombre, r.institucion, r.horas ? r.horas + " horas" : "", r.resolucion, r.modalidad, r.destinatarios, r.costo, r.texto].filter(Boolean).join("\n"), nombre:r.nombre || "", inst:r.institucion || "", cierre:r.inscripcion_hasta || "", url:r.enlace || ""};
    } catch (e) { /* se lee en el dispositivo */ }
  }
  const texto = await leerConTesseract(files, p => { const st = $("cp-leyendo"); if (st) st.textContent = `Leyendo la imagen en este dispositivo… ${Math.round(p * 100)} %`; });
  return {txt:texto};
}
const CP_PASOS = [["interesa", "Me interesa"], ["inscripto", "Me inscribí"], ["cursando", "Lo estoy haciendo"], ["aprobado", "Lo aprobé"]];
const CP = {tab:"buscar", q:"", soloMias:true, soloGratis:false, chk:null, extra:0, ab:new Set()}; /* ab: los cursos abiertos en la lista */
function capInt(){ return leerLista(LEG_KEY, {}).capInt || []; }
/* La respuesta que va en la columna de la izquierda: [en grande, debajo, clase] */
function sumaCurso(ev, o){
  if (o.web) return ["No suma", "", "no"];
  if (!o.infod && !o.res) return ["¿Suma?", "falta la resolución", "duda"];
  if (ev.pts != null) return [ptcFmt(ev.pts), "puntos estimados", "si"];
  return ev.suma === false ? ["No suma", "", "no"] : ev.suma ? ["Suma", "puntaje a confirmar", "si"] : ["¿Suma?", "confirmalo en la Junta", "duda"];
}
const htmlSuma = ([a, b, k]) => `<span class="cp-s cp-s-${k}"><b>${esc(a)}</b>${b ? ` <small>${esc(b)}</small>` : ""}</span>`;
function htmlCursoCat(c){
  const rel = relacionCurso(c.area, `${c.n} ${c.dest}`), ev = evaluarCurso({infod:c.infod, web:c.web, res:c.res, horas:c.horas, areas:c.area, txt:""});
  const anotado = capInt().some(x => x.cat === c.id), hoy = hoyIso(), cerrado = c.est === "cerrada" || !!(c.cierre && c.cierre < hoy);
  const desde = CP.visto0 || capVistoDesde(), ids = CP.ids0 === undefined ? capIdsConocidos() : CP.ids0, nuevo = capEsNuevo(c, desde, ids) && !cerrado;
  const cierre = c.cierre && c.est !== "cerrada" ? `${cerrado ? "La inscripción cerró el" : "Inscripción hasta el"} ${dm(fechaDe(c.cierre))}` : "";
  const D = [["Para", c.dest], ["Resolución", c.res ? `N.º ${c.res} (MEd)` : c.infod ? "Curso de INFoD (Res. 1741/5 MEd)" : c.web ? "No tiene" : "No figura: preguntá a quien lo dicta"], ["Cuándo", `${c.ed}${c.est === "cerrada" ? ". Inscripción cerrada" : c.est === "abierta" ? ". Inscripción abierta" : cierre ? "" : ". Consultá las fechas"}`], ["Modalidad", `${c.mod}${c.horas ? `, ${c.horas} horas` : ""}`], ["Costo", c.costo]];
  return `<li><details class="cp-cur" data-cpcur="${esc(c.id)}"${CP.ab.has(c.id) ? " open" : ""}><summary>${htmlSuma(sumaCurso(ev, c))}<span class="cp-t"><b>${esc(c.n)}</b>${nuevo ? ` <span class="cp-nuevo">Nuevo</span>` : ""}<small>${esc(c.inst)}${/gratuito/i.test(c.costo) ? ". Gratuito" : ""}</small>${rel && rel.k !== "media" ? `<small class="cp-r-${esc(rel.k)}">${rel.t}</small>` : ""}${cierre ? `<small class="cp-cierre${cerrado ? " pas" : ""}">${esc(cierre)}</small>` : ""}${anotado ? `<small class="cp-r-alta">Está en «Mis cursos»</small>` : ""}</span></summary>
    <div class="cp-mas"><dl>${D.filter(([, v]) => v && v !== "Consultar").map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>${c.nota ? `<p>${esc(c.nota)}</p>` : ""}
    <div class="cur-bar"><a class="btn btn-sm${cerrado ? "" : " btn-primary"}" href="${esc(c.url)}" target="_blank" rel="noopener">Ver el curso</a>${c.web || anotado ? "" : `<button type="button" class="btn btn-sm" data-cpint="${esc(c.id)}">Me interesa</button>`}</div></div></details></li>`;
}
function htmlGruposCursos(L){
  if (!L.length) return `<p class="aviso-c">No hay cursos con la inscripción abierta con estos filtros.</p>`;
  const G = [["Con resolución o de INFoD", "", c => !c.web && (c.infod || c.res)], ["Sin resolución a la vista", "Antes de pagar, preguntá si tiene resolución del Ministerio de Educación de Tucumán: sin eso, en general no suma.", c => !c.web && !c.infod && !c.res], ["No suman puntaje", "", c => c.web]];
  return G.map(([t, d, f]) => { const X = L.filter(f); return X.length ? `<h3 class="cp-g">${t}</h3>${d ? `<p class="hint">${d}</p>` : ""}<ul class="cp-tab">${X.map(htmlCursoCat).join("")}</ul>` : ""; }).join("");
}
function renderCapacBase(){
  document.querySelectorAll('[data-tabs="cp"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === CP.tab)));
  const P = $("cp-panel");
  if (CP.tab === "buscar"){
    const mias = misAreas(), q = norm(CP.q);
    let lista = CAPAC.filter(c => !q || norm(`${c.n} ${c.inst} ${c.dest} ${(c.area || []).join(" ")}`).includes(q))
      .filter(c => !CP.soloGratis || /gratuito/i.test(c.costo));
    if (CP.soloMias && mias.size) lista = lista.filter(c => { const r = relacionCurso(c.area, `${c.n} ${c.dest}`); return !r || r.k !== "baja"; });
    const rk = c => { const r = relacionCurso(c.area, `${c.n} ${c.dest}`); return (c.web ? 9 : 0) + (c.est === "abierta" ? 0 : c.est === "consultar" ? 1 : 2) + (r && r.k === "alta" ? 0 : r && r.k === "media" ? 1 : 3) * 3; };
    lista.sort((a, b) => rk(a) - rk(b));
    P.innerHTML = `<div class="cg-filtros"><button type="button" class="chip" data-cpf="soloMias" aria-pressed="${!!(CP.soloMias && mias.size)}"${mias.size ? "" : " disabled"}>Relacionados con mis materias</button><button type="button" class="chip" data-cpf="soloGratis" aria-pressed="${CP.soloGratis}">Solo gratuitos</button><label class="sr-only" for="cp-q">Buscar</label><input id="cp-q" type="search" placeholder="Buscar por tema o institución" value="${esc(CP.q)}"></div>
      ${mias.size ? "" : `<p class="hint">Si cargás tu título y tus materias en «Mi legajo», acá ves qué cursos son de lo tuyo.</p>`}
      ${htmlGruposCursos(lista.filter(c => c.est !== "cerrada"))}
      <p class="hint cp-pie">Catálogo actualizado el ${fechaCortaIso(CAPAC_ACT)}. Las inscripciones abren y cierran rápido: confirmá las fechas en el enlace. Si te llega un curso por WhatsApp o redes, <button type="button" class="linkbtn" data-cp="irsuma">revisá si te suma</button>.</p>
      ${lista.some(c => c.est === "cerrada") ? `<details class="cur-sub"><summary>Con la inscripción cerrada (${lista.filter(c => c.est === "cerrada").length})</summary><p class="hint">Sirven para saber qué cursos suelen abrirse y para cargar los que ya hiciste.</p><ul class="cp-tab">${lista.filter(c => c.est === "cerrada").map(htmlCursoCat).join("")}</ul></details>` : ""}
      <div id="cp-av"></div>
      <details class="cur-sub"><summary>Dónde buscar más cursos</summary><ul class="cp-fuentes">${CAPAC_FUENTES.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul>
      <p class="hint">Los gremios (ATEP, SADOP, APEMyS, UDT y AMET) publican sus cursos sobre todo en Facebook e Instagram. Antes de pagar, fijate que tenga resolución del Ministerio y al menos 40 horas.</p></details>
      ${htmlReglasPuntaje()}`;
    return;
  }
  if (CP.tab === "suma"){
    const C = CP.chk || {};
    const ev = CP.chk ? evaluarCurso({...C, areas:[], txt:C.txt}) : null;
    P.innerHTML = `<p class="hint">Cargá el flyer o pegá la publicación, y ves si suma puntaje en la Junta.</p>
      <div class="cg-acc"><label class="btn btn-sm btn-primary foto-btn">Cargar captura o flyer<input type="file" id="cp-file" accept="image/*" multiple hidden></label></div>
      <p class="aviso-c" id="cp-leyendo" hidden role="status"></p>
      <div class="f"><label for="cp-txt">O pegá el texto del curso</label><textarea id="cp-txt" rows="4">${esc(C.txt || "")}</textarea></div>
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-cp="revisar">Revisar el curso</button></div>
      ${ev ? `<div class="cp-ver cp-ver-${ev.suma === false ? "no" : ev.suma ? "si" : "duda"}" role="status"><h3>${ev.suma === false ? "No suma puntaje" : ev.pts != null ? `Suma ${coma(ev.pts)} puntos (estimado)` : ev.suma ? "Suma puntaje" : "Puede que no sume: confirmalo en la Junta"}</h3><ul>${ev.motivos.map(m => `<li>${esc(m)}</li>`).join("")}</ul>${ev.rel ? `<span class="cp-rel ${esc(ev.rel.k)}">${ev.rel.t}</span>` : ""}</div>
      <fieldset class="cp-datos"><legend>Revisá los datos (si algo se leyó mal, corregilo)</legend>
        <div class="cfg-grid"><div class="f"><label for="cp-n">Nombre del curso</label><input id="cp-n" data-cpk="nombre" value="${esc(C.nombre || "")}"></div><div class="f"><label for="cp-i">Quién lo dicta</label><input id="cp-i" data-cpk="inst" value="${esc(C.inst || "")}"></div>
        <div class="f"><label for="cp-h">Horas</label><input id="cp-h" type="number" min="0" data-cpk="horas" value="${esc(C.horas || "")}"></div><div class="f"><label for="cp-r">Resolución del Ministerio</label><input id="cp-r" data-cpk="res" placeholder="Ej.: 1926/5" value="${esc(C.res || "")}"></div>
        <div class="f"><label for="cp-c">Cierre de inscripción</label><input id="cp-c" type="date" data-cpk="cierre" value="${esc(C.cierre || "")}"></div><div class="f"><label for="cp-u">Enlace</label><input id="cp-u" data-cpk="url" value="${esc(C.url || "")}"></div></div>
        <label class="cp-ck"><input type="checkbox" data-cpk="infod"${C.infod ? " checked" : ""}> Es de INFoD</label><label class="cp-ck"><input type="checkbox" data-cpk="web"${C.web ? " checked" : ""}> Es un webinario, charla o conversatorio</label><label class="cp-ck"><input type="checkbox" data-cpk="fuera"${C.fuera ? " checked" : ""}> Se dicta fuera de Tucumán</label>
      </fieldset>
      ${ev.suma === false ? "" : `<div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-cp="anotar">Guardar en «Mis cursos»</button></div>`}` : ""}
      ${htmlReglasPuntaje()}`;
    return;
  }
  if (CP.tab === "mios"){
    const L = capInt();
    P.innerHTML = L.length ? `<ul class="cp-tab cp-mios">${L.map(x => `<li><div class="cp-cab">${htmlSuma(x.pts != null ? [ptcFmt(x.pts), "puntos estimados", "si"] : sumaCurso(evaluarCurso({infod:x.res === "INFoD", res:x.res, horas:x.horas, areas:[], txt:""}), {infod:x.res === "INFoD", res:x.res}))}<div class="cp-t"><b>${esc(x.n)}</b><small>${esc(x.inst || "")}${x.horas ? `${x.inst ? ", " : ""}${esc(x.horas)} horas` : ""}</small>${x.res && x.res !== "INFoD" ? `<small>Res. N.º ${esc(x.res)} (MEd)</small>` : ""}</div></div>
        <fieldset class="cp-paso"><legend class="sr-only">Cómo vas con ${esc(x.n)}</legend>${CP_PASOS.map(([v, l], i) => `<label${i <= CP_PASOS.findIndex(p => p[0] === x.estado) ? ' class="hecho"' : ""}><input type="radio" name="cpe-${esc(x.id)}" value="${v}" data-cpest="${esc(x.id)}"${x.estado === v ? " checked" : ""}><span>${l}</span></label>`).join("")}</fieldset>
        ${x.estado === "interesa" ? `<div class="cp-post"><label>Cierre de inscripción <input type="date" data-cpcierre="${esc(x.id)}" value="${esc(x.cierre || "")}"></label></div>` : ""}
        <div class="cur-bar">${x.url ? `<a class="btn btn-sm" href="${esc(x.url)}" target="_blank" rel="noopener">Ver el curso</a>` : ""}${x.estado === "aprobado" && !x.legajo ? `<button type="button" class="btn btn-sm btn-primary" data-cpleg="${esc(x.id)}">Pasar a «Mi legajo»</button>` : ""}${x.legajo ? `<span class="hint">Ya está en tu legajo.</span>` : ""}<button type="button" class="linkbtn" data-cpdel="${esc(x.id)}">Quitar</button></div></li>`).join("")}</ul>
      <p class="hint">Te avisamos en «Tu día» tres días antes de que cierre la inscripción. Cuando lo apruebes, pasalo a «Mi legajo › Capacitaciones» con un toque.</p>${htmlFechasCal()}`
      : `<p class="hint">Todavía no guardaste cursos. Tocá «Me interesa» en el catálogo o guardalos desde «¿Me suma?».</p>`;
    return;
  }
  if (CP.tab === "total"){ P.innerHTML = htmlPuntajeCursos(); return; }
  if (CP.tab === "puntaje") P.innerHTML = htmlSimulador();
}
function anotarCurso(o){
  const L = leerLista(LEG_KEY, {});
  L.capInt = [...(L.capInt || []), {id:nuevoIdC("cp"), estado:"interesa", ...o}];
  if (guardarLista(LEG_KEY, L)){ toast("Guardado en «Mis cursos»."); renderTuDia(); return true; }
  return false;
}
function avisosCapacBase(){
  const hoy = hoyIso(), d3 = (() => { const d = new Date(); d.setDate(d.getDate() + 3); return isoDe(d); })();
  return capInt().filter(x => x.estado === "interesa" && x.cierre && x.cierre >= hoy && x.cierre <= d3).slice(0, 2)
    .map(x => ({f:x.cierre, t:`Cierra el ${dm(fechaDe(x.cierre))} la inscripción al curso «${x.n}».`, act:"capac"}));
}
function abrirCapacBase(tab){
  abrirDialogo("capac");
  if (tab) CP.tab = tab;
  renderCapac();
}
function bindCapac(){
  const D = $("capac");
  D.addEventListener("click", async e => {
    const t = e.target;
    const tb = t.closest('[data-tabs="cp"] [data-tab]'); if (tb){ CP.tab = tb.dataset.tab; renderCapac(); return; }
    const f = t.closest("[data-cpf]"); if (f){ CP[f.dataset.cpf] = !CP[f.dataset.cpf]; renderCapac(); return; }
    const it = t.closest("[data-cpint]");
    if (it){ const c = CAPAC.find(x => x.id === it.dataset.cpint); if (!c) return; const ev = evaluarCurso({infod:c.infod, web:c.web, res:c.res, horas:c.horas}); anotarCurso({cat:c.id, n:c.n, inst:c.inst, horas:c.horas || "", res:c.res || (c.infod ? "INFoD" : ""), pts:ev.pts, url:c.url, cierre:c.cierre || ""}); renderCapac(); const s = D.querySelector(`[data-cpcur="${CSS.escape(c.id)}"] summary`); if (s) s.focus({preventScroll:true}); return; }
    const a = t.closest("[data-cp]");
    if (a && a.dataset.cp === "irsuma"){ CP.tab = "suma"; renderCapac(); D.scrollTo(0, 0); $("cp-txt").focus({preventScroll:true}); return; }
    if (a && a.dataset.cp === "revisar"){ const txt = $("cp-txt").value.trim(); if (!txt){ toast("Pegá el texto o cargá una captura del curso."); return; } CP.chk = {...(CP.chk && CP.chk.txt === txt ? CP.chk : {}), txt, ...datosDeTexto(txt)}; renderCapac(); return; }
    if (a && a.dataset.cp === "anotar"){ const C = CP.chk || {}; const ev = evaluarCurso(C); if (!C.nombre){ toast("Escribí el nombre del curso."); $("cp-n").focus(); return; } anotarCurso({n:C.nombre, inst:C.inst || "", horas:C.horas || "", res:C.infod ? "INFoD" : C.res || "", pts:ev.pts, url:C.url || "", cierre:C.cierre || ""}); CP.chk = null; CP.tab = "mios"; renderCapac(); return; }
    const lg = t.closest("[data-cpleg]");
    if (lg){
      const L = leerLista(LEG_KEY, {}), x = (L.capInt || []).find(y => y.id === lg.dataset.cpleg); if (!x) return;
      const nid = nuevoIdC("l"); L.cursos = [...(L.cursos || []), {id:nid, nombre:x.n, inst:x.inst || "", horas:x.horas || "", puntaje:x.pts != null ? String(x.pts) : "", fecha:hoyIso(), norma:x.res === "INFoD" ? "INFoD (Res. 1741/5 MEd)" : x.res ? `Res. N.º ${x.res} (MEd)` : "", vence:""}];
      x.legajo = nid;
      if (guardarLista(LEG_KEY, L)){ toast("Pasado a «Mi legajo › Capacitaciones» con la fecha de hoy: corregila si lo aprobaste antes. Acordate de presentar el certificado en la Junta."); renderCapac(); }
      return;
    }
    const dl = t.closest("[data-cpdel]");
    if (dl){ const L = leerLista(LEG_KEY, {}); L.capInt = (L.capInt || []).filter(y => y.id !== dl.dataset.cpdel); guardarLista(LEG_KEY, L); renderCapac(); renderTuDia(); return; }
    const ics = t.closest("[data-fechasics]"); if (ics){ bajarFechasIcs(); return; }
  });
  D.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.cpcur; if (k) CP.ab[e.target.open ? "add" : "delete"](k); }, true);
  D.addEventListener("input", e => {
    if (e.target.id === "cp-q"){ CP.q = e.target.value; clearTimeout(CP.tq); CP.tq = setTimeout(() => { renderCapac(); const q = $("cp-q"); if (q){ q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250); }
    if (e.target.id === "sim-x"){ CP.extra = numPunt(e.target.value) || 0; const b = $("sim-res"); if (b) b.innerHTML = htmlSimRes(); }
  });
  D.addEventListener("change", async e => {
    const t = e.target;
    if (t.id === "cp-file"){
      const files = [...(t.files || [])]; t.value = ""; if (!files.length) return;
      const st = $("cp-leyendo"); st.hidden = false; st.textContent = "Leyendo la imagen…";
      try { const r = await leerCursoCaptura(files); CP.chk = {...r, ...datosDeTexto(r.txt), nombre:r.nombre || "", inst:r.inst || "", cierre:r.cierre || "", url:r.url || ""}; renderCapac(); }
      catch (err) { toast("No se pudo leer la imagen. Probá pegando el texto del curso."); }
      finally { const s2 = $("cp-leyendo"); if (s2) s2.hidden = true; }
      return;
    }
    if (t.dataset.cpk){ CP.chk = CP.chk || {}; CP.chk[t.dataset.cpk] = t.type === "checkbox" ? t.checked : t.dataset.cpk === "horas" ? (+t.value || "") : t.value.trim(); renderCapac(); return; }
    if (t.dataset.cpest || t.dataset.cpcierre){
      const L = leerLista(LEG_KEY, {}), x = (L.capInt || []).find(y => y.id === (t.dataset.cpest || t.dataset.cpcierre)); if (!x) return;
      if (t.dataset.cpest) x.estado = t.value; else x.cierre = t.value;
      guardarLista(LEG_KEY, L); renderCapac(); renderTuDia();
      const n = D.querySelector(t.dataset.cpest ? `[data-cpest="${CSS.escape(x.id)}"]:checked` : `[data-cpcierre="${CSS.escape(x.id)}"]`); if (n) n.focus({preventScroll:true});
    }
  });
}

/* ============================================================
   Chances de conseguir un cargo
   ============================================================ */
const ZONA_CENTRO = ["Capital", "Yerba Buena", "Tafí Viejo", "Lules", "Cruz Alta"];
const ZONA_LEJOS = ["Trancas", "Tafí del Valle", "Graneros", "La Cocha", "Juan Bautista Alberdi", "Burruyacú", "Simoca", "Leales", "Río Chico"];
function materiaJuntaDe(v){
  const mias = misMateriasJunta();
  return mias.find(x => esMiMateria(v, [x])) || null;
}
/* Un puntaje nunca lleva separador de miles: 45.250 y 45,250 son 45 puntos con 250 milésimas */
function numPunt(x){ return parseFloat(String(x == null ? "" : x).trim().replace(",", ".")); }
function delanteDe(m){ return (String((m && m.delante) || "").match(/\d+(?:[.,]\d+)?/g) || []).map(numPunt).filter(n => n > 0); }
function htmlChanceHint(j){
  const mias = misMateriasJunta();
  if (!mias.length || mias.some(m => +m.orden > 0) || !(j.vac || []).length) return "";
  return `<p class="hint cg-chh">Para ver un escenario orientativo de cada cargo, cargá tu número de orden en el listado de cada materia en <button type="button" class="linkbtn" data-cg="junta">Mi legajo › Junta</button>.</p>`;
}
function binomMenos(a, p, k){ let s = 0, c = 1; for (let i = 0; i < k && i <= a; i++){ s += c * Math.pow(p, i) * Math.pow(1 - p, a - i); c = c * (a - i) / (i + 1); } return Math.min(1, s); }
function pBase(v, j){
  let p = 0.25; const f = [];
  const rv = norm(v.revista || "");
  if (/titular/.test(rv)){ p *= 1.4; f.push("es titular"); } else if (/interin/.test(rv)){ p *= 1.25; f.push("es interino"); } else if (/suplen/.test(rv)){ p *= 0.85; f.push("es una suplencia"); }
  const h = +v.horas || 0;
  if (h >= 12){ p *= 1.25; f.push("tiene muchas horas"); } else if (h >= 7) p *= 1.1; else if (h && h <= 3){ p *= 0.7; f.push("tiene pocas horas"); }
  const tu = norm(v.turno || "");
  if (/noche|vespertin/.test(tu)){ p *= 0.65; f.push("es de noche"); } else if (/tarde/.test(tu)) p *= 0.9;
  const z = zonaDe(v, j);
  if (ZONA_CENTRO.includes(z)){ p *= 1.2; f.push("es en zona céntrica"); } else if (ZONA_LEJOS.includes(z)){ p *= 0.7; f.push("es en una zona alejada"); }
  const nv = vecesPub(v, j); if (nv >= 2){ p *= Math.pow(0.75, Math.min(3, nv - 1)); f.push(`ya se publicó ${nv} veces`); }
  return {p, f};
}
function ajusteHistorial(j){
  let lo = 0, le = 0, n = 0;
  Object.values(j.seg || {}).forEach(s => {
    if (!s.ch || !["asignado", "no"].includes(s.estado)) return;
    const w = binomMenos(s.ch.a, s.ch.p, s.ch.vac || 1);
    le += 1 - w; lo += s.estado === "no" ? 1 : 0; n++;
  });
  return {m:Math.max(0.4, Math.min(2.5, (lo + 1) / (le + 1))), n};
}
function paramsChance(v, j){
  const m = materiaJuntaDe(v);
  if (!m || !(+m.orden > 0)) return null;
  const a = Math.max(0, Math.round(+m.orden) - 1), vac = Math.max(1, +v.vacantes || 1);
  const b = pBase(v, j), H = ajusteHistorial(j);
  const p = Math.max(0.03, Math.min(0.9, b.p * H.m));
  return {a, p, vac, f:b.f, materia:m.materia, puntaje:numPunt(m.puntaje), hist:H.n};
}
function chanceDe(v, j){
  const P = paramsChance(v, j); if (!P) return null;
  const pr = binomMenos(P.a, P.p, P.vac);
  return {...P, pr, k:pr >= 0.55 ? "alta" : pr >= 0.2 ? "media" : "baja"};
}
function cortesDe(v, j){
  const mk = quitarNivel(v.materia || ""), z = zonaDe(v, j), out = [];
  Object.values(j.seg || {}).forEach(s => {
    if (!s.snap || quitarNivel(s.snap.materia || "") !== mk) return;
    const val = s.estado === "no" ? numPunt(s.corte) : s.estado === "asignado" && s.ch ? s.ch.puntaje : NaN;
    if (isFinite(val) && val > 0) out.push({val, z:s.snap.dep || ""});
  });
  const enZona = out.filter(x => z && x.z === z);
  return enZona.length >= 2 ? {l:enZona.map(x => x.val), z} : out.length ? {l:out.map(x => x.val), z:""} : null;
}
function choqueConPostulaciones(v, j){
  const s = segDe(j, v), hor = ((s && s.horario) || []).filter(h => aMin(h.ini) != null && aMin(h.fin) != null);
  if (!hor.length) return null;
  const k = kDe(v);
  for (const [k2, s2] of Object.entries(j.seg || {})){
    if (k2 === k || s2.estado !== "postulado") continue;
    const h2 = (s2.horario || []).filter(h => aMin(h.ini) != null && aMin(h.fin) != null);
    const pisa = hor.some(x => h2.some(y => +x.dia === +y.dia && aMin(x.ini) < aMin(y.fin) && aMin(y.ini) < aMin(x.fin)));
    if (pisa) return {s:s2, mas:(+s2.snap.horas || 0) > (+v.horas || 0)};
  }
  return null;
}
function ordenChance(v, j, modo){
  const C = chanceDe(v, j); const pr = C ? C.pr : 0.15;
  if (modo === "chance") return pr;
  const A = analizarSemana(v, j), R = rindeDe(v, j), via = minutosIda(v, j);
  let s = pr * (1 + Math.min(2, (R ? R.queda : (+v.horas || 0) * 1e4) / 2e5));
  if (A && A.problemas) s *= 0.3;
  if (via != null) s *= via <= 30 ? 1.1 : via >= 75 ? 0.7 : 1;
  return s;
}
function registrarHist(j, nuevos){
  j.histK = j.histK || []; j.hist = j.hist || {};
  const vistas = new Set(j.histK), mes = hoyIso().slice(0, 7);
  nuevos.forEach(v => { const k = v.k || claveVac(v); if (vistas.has(k)) return; vistas.add(k); j.histK.push(k); const mk = quitarNivel(v.materia || v.cargo || ""); if (!mk) return; j.hist[mes] = j.hist[mes] || {}; j.hist[mes][mk] = (j.hist[mes][mk] || 0) + 1; });
  if (j.histK.length > 3000) j.histK = j.histK.slice(-3000);
}
function htmlEstacion(j){
  const H = j.hist || {}, meses = Object.keys(H).sort(), mias = misMateriasJunta();
  if (!meses.length) return "";
  const cuenta = m => Object.entries(H[m]).filter(([mk]) => !mias.length || esMiMateria({materia:mk}, mias)).reduce((s, [, n]) => s + n, 0);
  const datos = meses.slice(-12).map(m => [m, cuenta(m)]), mx = Math.max(1, ...datos.map(d => d[1]));
  const nom = m => `${cap(MESES[+m.slice(5, 7) - 1]).slice(0, 3)} ${m.slice(2, 4)}`;
  return `<details class="cur-sub"><summary>Cuándo aparecen cargos de tus materias</summary>
    <ul class="cg-est">${datos.map(([m, n]) => `<li><span>${nom(m)}</span><span class="cg-bar" style="--w:${Math.round(n / mx * 100)}%"></span><b>${n}</b></li>`).join("")}</ul>
    <p class="hint">${meses.length < 6 ? "Todavía hay pocos meses de datos: el gráfico se completa con cada carga de vacantes." : "Cargos nuevos de tus materias que cargaste cada mes. Con un año de datos, te avisamos antes de los meses con más cargos."}</p></details>`;
}
function avisoEstacion(){
  const j = juntaLeer(), H = j.hist || {}, meses = Object.keys(H).sort();
  if (meses.length < 12) return [];
  const mias = misMateriasJunta(), cuenta = m => Object.entries(H[m] || {}).filter(([mk]) => !mias.length || esMiMateria({materia:mk}, mias)).reduce((s, [, n]) => s + n, 0);
  const prom = meses.slice(-12).reduce((s, m) => s + cuenta(m), 0) / 12, d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1);
  const prox = `${d.getFullYear() - 1}-${pad2(d.getMonth() + 1)}`;
  if (new Date().getDate() >= 20 && cuenta(prox) >= Math.max(2, prom * 1.5)) return [{f:"4", t:`El año pasado en ${MESES[d.getMonth()]} aparecieron muchos cargos de tus materias: revisá el SIME seguido.`, act:"cargos"}];
  return [];
}
/* Simulador de puntaje y materias con menos competencia */
function htmlSimRes(){
  const mias = misMateriasJunta().filter(m => numPunt(m.puntaje) > 0), x = +CP.extra || 0;
  if (!mias.length) return `<p class="hint">Cargá tus materias con el puntaje y tu número de orden en «Mi legajo › Junta».</p>`;
  return `<table class="seg-t lic-t sim-t"><thead><tr><th>Materia</th><th>Hoy</th><th>Sumando ${coma(x)}</th></tr></thead><tbody>${mias.map(m => {
    const p = numPunt(m.puntaje), del = delanteDe(m), ord = +m.orden || 0;
    if (!del.length) return `<tr><td data-l="Materia"><b>${esc(m.materia)}</b></td><td data-l="Hoy">${coma(p)} puntos${ord ? ` · puesto ${ord}` : ""}</td><td data-l="Sumando">${coma(p + x)} puntos<small>Para ver cuántos lugares subís, cargá los puntajes de los que tenés adelante (están en el padrón).</small></td></tr>`;
    const hoy = 1 + del.filter(d => d > p).length, nuevo = 1 + del.filter(d => d > p + x).length;
        return `<tr><td data-l="Materia"><b>${esc(m.materia)}</b></td><td data-l="Hoy">Puesto ${hoy} · ${coma(p)} puntos</td><td data-l="Sumando">Puesto ${nuevo}${hoy > nuevo ? ` (subís ${hoy - nuevo})` : ""}<small>${hoy > nuevo ? `${hoy - nuevo} ${hoy - nuevo === 1 ? "docente menos" : "docentes menos"} adelante, según los puntajes que cargaste del padrón.` : "Mismo lugar en el listado."}</small></td></tr>`;
  }).join("")}</tbody></table>`;
}
function htmlSimulador(){
  const mias = misMateriasJunta().filter(m => +m.orden > 0).sort((a, b) => +a.orden - +b.orden);
  return `<p class="hint">Probá cuántos lugares subís en el listado si sumás puntos con una capacitación.</p>
    <div class="f sim-f"><label for="sim-x">Puntos que sumarías</label><input id="sim-x" inputmode="decimal" value="${CP.extra ? coma(CP.extra) : ""}" placeholder="Ej.: 2,30"></div>
    <div id="sim-res">${htmlSimRes()}</div>
    ${mias.length > 1 ? `<h3 class="lic-h">Dónde tenés menos competencia</h3><ul class="cp-reglas">${mias.map(m => `<li><b>${esc(m.materia)}</b>: ${+m.orden - 1 === 0 ? "estás primero" : `${+m.orden - 1} adelante`}</li>`).join("")}</ul>` : ""}
    <p class="hint">Para sumar otras materias, fijate qué espacios habilita tu título según las incumbencias de títulos vigentes y consultá en la Junta de Clasificación si conviene inscribirte en esas materias.</p>`;
}

/* ============================================================
   Fechas importantes al calendario
   ============================================================ */
function fechasImportantes(){
  const hoy = hoyIso(), ev = [], j = juntaLeer(), L = leerLista(LEG_KEY, {});
  Object.entries(j.seg || {}).forEach(([k, s]) => { if (s.estado === "postulado" && s.snap && s.snap.cierre && s.snap.cierre >= hoy) ev.push({uid:"post-" + k.replace(/[^a-z0-9]/gi, "").slice(0, 40), f:s.snap.cierre, t:`Cierra la postulación: ${s.snap.materia || s.snap.cargo || "cargo"} en ${s.snap.escOficial || s.snap.escuela || ""}`, aviso:true}); });
  (L.juntaf || []).forEach(x => { if (x.desde && x.desde >= hoy) ev.push({uid:"jf-d-" + x.id, f:x.desde, t:`Junta: empieza ${x.que}`, aviso:true}); if (x.hasta && x.hasta >= hoy) ev.push({uid:"jf-h-" + x.id, f:x.hasta, t:`Junta: último día de ${x.que}`, aviso:true}); });
  (L.capInt || []).forEach(x => { if (x.cierre && x.cierre >= hoy && x.estado === "interesa") ev.push({uid:"cap-" + x.id, f:x.cierre, t:`Cierra la inscripción: ${x.n}`, aviso:true}); });
  (L.cursos || []).forEach(x => { if (x.vence && x.vence >= hoy) ev.push({uid:"cur-" + x.id, f:x.vence, t:`Vence la capacitación «${x.nombre}»`, aviso:true}); });
  (L.constancias || []).forEach(x => { if (x.vence && x.vence >= hoy) ev.push({uid:"con-" + x.id, f:x.vence, t:`Vence la constancia «${x.que}»`, aviso:true}); });
  return ev.sort((a, b) => a.f.localeCompare(b.f));
}
function gcalUrl(ev){ const d = fechaDe(ev.f); d.setDate(d.getDate() + 1); return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.t)}&dates=${icsFecha(ev.f)}/${icsFecha(isoDe(d))}&details=${encodeURIComponent("Agregado desde el Planificador de clases")}`; }
function htmlFechasCal(){
  const ev = fechasImportantes();
  if (!ev.length) return "";
  return `<details class="cur-sub cal-x"><summary>Pasar mis fechas al calendario (${ev.length})</summary>
    <ul class="cal-l">${ev.slice(0, 12).map(e => `<li><span>${fechaCortaIso(e.f)}</span><span>${esc(e.t)}</span><a href="${gcalUrl(e)}" target="_blank" rel="noopener">Google Calendar</a></li>`).join("")}</ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-fechasics>Todas juntas (.ics)</button></div>
    <p class="hint">Cierres de postulaciones, fechas de la Junta, inscripciones a cursos y vencimientos. El archivo .ics se abre con Google Calendar o el calendario del celular y trae un aviso un día antes.</p></details>`;
}
async function bajarFechasIcs(){
  const ev = fechasImportantes();
  if (!ev.length){ toast("No hay fechas próximas para pasar."); return; }
  await guardarArchivo("mis-fechas-docente.ics", new Blob([icsArchivo(ev)], {type:"text/calendar"}), "Fechas descargadas. Abrí el archivo con Google Calendar o con el calendario del celular.");
}

/* ============================================================
   Planificación anual: cronograma semana por semana
   ============================================================ */
function cronogramaAnual(unis){
  const year = +val("ciclo") || new Date().getFullYear(), EP = deEscPlan(), sem = semanasLectivas(year, EP);
  if (!sem.length || !unis.length) return [];
  const peso = unis.map(u => Math.max(1, String(u.s || "").split("\n").filter(x => x.trim()).length));
  const tot = peso.reduce((s, x) => s + x, 0), rango = [];
  let acc = 0;
  peso.forEach((w, i) => { const a = i ? Math.min(sem.length - 1, rango[i - 1][1] + 1) : 0; acc += w; const b = i === peso.length - 1 ? sem.length - 1 : Math.max(a, Math.min(sem.length - 1, Math.ceil(acc / tot * sem.length) - 1)); rango.push([a, b]); });
  const per = periodosDefault(year, "trim"), c = CAL[year] || {};
  const filas = sem.map((w, i) => {
    const vie = new Date(w); vie.setDate(vie.getDate() + 4);
    const ui = rango.findIndex(([a, b]) => i >= a && i <= b), u = unis[ui] || unis[unis.length - 1];
    const obs = [];
    for (let k = 0; k < 5; k++){ const d = new Date(w); d.setDate(d.getDate() + k); const e = estadoDia(d, EP); if (e && e !== "fin de semana" && !/antes del inicio|después del cierre/.test(e)) obs.push(`${DIAS_SEM[d.getDay()]} ${dm(d)}: ${e}`); }
    per.forEach((p, k) => { if (p.fin >= isoDe(w) && p.fin <= isoDe(vie)) obs.push(`Cierre del ${ORD[k]} trimestre`); });
    if (ui >= 0 && rango[ui][1] === i) obs.push("Evaluación integradora de la unidad");
    if (ui >= 0 && rango[ui][0] === i) obs.push("Inicio de la unidad: indagación de ideas previas");
    return [String(i + 1), `${dm(w)} al ${dm(vie)}`, (u.t || `Unidad ${u.n}`).replace(/^(Unidad \d+):.*$/, "$1"), obs.join(". ")];
  });
  return [{h:"Cronograma semana por semana", lead:`${sem.length} semanas de clase según el calendario escolar de Tucumán ${year}${c.provisorio ? ` (provisorio: el Ministerio todavía no publicó el calendario completo${c.receso || c.fin ? `; ${calDice(year)}, a confirmar` : ""})` : ""}. Las semanas de cada unidad se reparten según la cantidad de saberes.`, tableOnly:true,
    table:{head:["Semana", "Fechas", "Unidad", "Feriados, cierres y evaluaciones"], w:[1050, 1900, 1150, 4970], rows:filas}}];
}

/* ============================================================
   Mi curso: resumen de la semana
   ============================================================ */
/* Versión 265: la semana del curso. Primero las clases (tema y asistencia) y después un renglón por estudiante con todos sus motivos. */
function smnClases(c){
  const o = LSEM.off; LSEM.off = 0; let S; try { S = lsemDatos(); } finally { LSEM.off = o; }
  return {lun:isoDe(S.lun), fin:isoDe(lsemMas(S.lun, S.dias.length - 1)), dias:S.dias, cl:S.dias.flatMap(d => d.no && horDe(c, d.iso).some(h => +h.dia === d.d.getDay()) ? [{iso:d.iso, no:d.no, ag:[]}] : d.cl.filter(x => x.c.id === c.id).map(x => x.nc ? {...x, no:x.nc} : x.pe && x.pe.lic && x.est !== "fue" ? {...x, no:"estás de licencia"} : x))};
}
function smnFila(c, x){
  const d = fechaDe(x.iso), n = alumnosActivos(c).length, k = asqMarcas(c, x.iso), fue = x.est === "fue", ya = x.est === "ya", B = [];
  const hora = x.h ? [x.h.ini, x.h.fin].filter(Boolean).join(" a ") : "", tema = fue || ya ? x.tema || (x.plan && x.plan.t) || "" : (x.plan && x.plan.t) || x.tema || "";
  const plan = `data-cid="${esc(c.id)}" data-iso="${esc(x.iso)}" data-ini="${esc((x.h || {}).ini || "")}"`, dl = esc(agFechaL(x.iso));
  if (!x.no && !x.pe){
    if ((fue || ya || k) && n) B.push(`<button type="button" class="btn btn-sm${ya && !k ? " btn-primary" : ""}" data-act="smn-asis" data-f="${x.iso}" aria-label="${k ? "Ver" : "Tomar"} la asistencia del ${dl}">${k ? "Ver asistencia" : "Tomar asistencia"}</button>`);
    if (fue && !x.tema) B.push(`<button type="button" class="btn btn-sm" data-act="smn-tema" data-f="${x.iso}" aria-label="Anotar el tema del ${dl}">Anotar el tema</button>`);
    if (!fue) B.push(x.plan ? `<button type="button" class="btn btn-sm" data-lsem="abrir" ${plan} data-plan="${esc(x.plan.id)}" aria-label="Abrir la planificación del ${dl}">Abrir la planificación</button>` : `<button type="button" class="btn btn-sm" data-lsem="nueva" ${plan} aria-label="Planificar la clase del ${dl}">Planificar</button>`);
  }
  const est = x.no ? x.pe && x.pe.lic ? "Vas a estar de licencia." : `No hay clases: ${x.no}.` : x.pe ? `Se perdió: ${lcFirst(CL_COR[clMot(x.pe)])}.` : [k ? `${asqVino(c, x.iso) === 1 ? "Vino" : "Vinieron"} ${asqVino(c, x.iso)} de ${n}${k < n ? `, ${n - k === 1 ? "falta marcar 1" : `faltan marcar ${n - k}`}` : ""}.` : "", x.plan && x.plan.d ? `${x.plan.d}.` : ""].filter(Boolean).join(" ");
  return `<li class="smn-c smn-${x.no || x.pe ? "no" : ya ? "ya" : fue ? "fue" : "falta"}"><div class="smn-f"><b>${d.getDate()}</b><span>${DIAS_SEM[d.getDay()]}</span></div><div class="smn-q"><p class="smn-t">${x.no || x.pe ? "Sin clase" : tema ? esc(tema) : fue ? "Falta el tema" : "Sin planificar"}</p><p class="smn-e">${ya ? "<strong>Ahora.</strong> " : ""}${esc(`${hora ? `${hora}. ` : ""}${est}`)}</p>${x.ag.map(a => `<p class="smn-ag"><b>${esc(agTipo(a.tipo))}:</b> ${esc(a.t)}</p>`).join("")}</div>${B.length ? `<div class="smn-b">${B.join("")}</div>` : ""}</li>`;
}
/* Todos los motivos de un estudiante juntos, y si hay algo para felicitar */
function smnSenales(c, a, R, lun){
  const hoy = hoyIso(), p = perVer(c), m = [], r = asisResumen(c, a.id, p), s = faltasSeguidas(c, a.id), X = (R.find(x => x.a.id === a.id) || {m:[]}).m, F = famSenales(c, a), ver = F.m.find(x => x.k === "rev");
  const sem = Object.keys(c.asis || {}).filter(f => f >= lun && f <= hoy && c.asis[f][a.id] === "A").length;
  if (ver) m.push(ver.t);
  if (s.n >= 3) m.push(`Lleva ${s.n} faltas seguidas, desde el ${dm(fechaDe(s.desde))}`);
  else if (sem >= 2) m.push(`Faltó ${sem} veces esta semana`);
  if (r.alerta || X.some(t => /^\d.* % de faltas$/.test(t))) m.push(`${r.pct} % de faltas en el ${nombrePeriodo(c, p)}`);
  if (bajoC(c, a.id, p)) m.push(`Promedio ${fmtN(promPeriodo(c, a.id, p))}`);
  const ns = evalsDe(c, p).map(e => notaEval(c, a.id, e.id)).filter(x => x != null), u = ns[ns.length - 1], prev = ns.slice(0, -1).reduce((t, x) => t + x, 0) / (ns.length - 1 || 1);
  if (ns.length >= (X.includes("notas en baja") ? 2 : 3) && u <= prev - maxC(c) * 0.15) m.push(`Notas en baja: la última fue ${fmtN(u)} y antes promediaba ${fmtN(prev)}`);
  const co = (c.cond || []).filter(k => k && k.aid === a.id && k.f <= hoy), tar = co.filter(k => k.f >= lcMas(hoy, -21) && /no entrega la tarea/i.test(k.t)).length, de = q => co.filter(k => k.f >= lun && k.tipo === q && !(q === "-" && /no entrega la tarea/i.test(k.t))).length;
  if (tar) m.push(tar === 1 ? "No entregó una tarea" : `${tar} tareas sin entregar`);
  if (de("-") >= 2) m.push(`${de("-")} registros a mejorar esta semana`); else if (X.includes("conducta a mejorar")) m.push("Varios registros de conducta a mejorar");
  X.filter(t => /^(sin nota|faltas en aumento)/.test(t)).forEach(t => m.push(cap(t)));
  return {a, m, pos:de("+") >= 2 ? de("+") : 0, ult:F.ult ? famUlt(F) : ""};
}
function smnEst(x){
  const id = esc(x.a.id), n = esc(x.a.n), va = x.m.length > 1;
  return `<li${va ? "" : ' class="smn-1"'}><button type="button" class="linkbtn smn-n" data-estf="${id}">${n}</button><ul class="smn-m">${x.m.map(t => `<li>${esc(sinPunto(t))}</li>`).join("")}</ul>${x.pos ? `<p>A favor: ${x.pos} registros positivos esta semana.</p>` : ""}${x.ult ? `<p class="smn-u">${esc(x.ult)}</p>` : ""}<div class="smn-a"><button type="button" class="linkbtn" data-estwa="${id}" aria-label="Escribir a la familia de ${n}">Escribir a la familia</button>${va ? `<button type="button" class="linkbtn" data-rsint="${id}" aria-label="Registrar una intervención con ${n}">Registrar una intervención</button><button type="button" class="linkbtn" data-trayec="${id}" aria-label="Ficha de trayectoria de ${n} (Word)">Ficha de trayectoria (Word)</button>` : ""}</div></li>`;
}
/* El curso en cuatro grupos, según asistencia y promedio del período */
function smnMapa(c){
  const p = perVer(c), ap = aprobC(c), lim = 100 - (+c.limiteFaltas || 20), A = alumnosActivos(c);
  const P = A.map(a => { const r = asisResumen(c, a.id, p), y = notaEfectiva(c, a.id, p) ?? promPeriodo(c, a.id, p); return r.clases && y != null ? {a, x:100 - r.pct, y} : null; }).filter(Boolean);
  if (P.length < 3) return "";
  const G = [["Vienen y aprueban", x => x.x >= lim && x.y >= ap, "ok"], ["Faltan y aprueban", x => x.x < lim && x.y >= ap, ""], ["Vienen y no aprueban", x => x.x >= lim && x.y < ap, ""], ["Faltan y no aprueban", x => x.x < lim && x.y < ap, "mal"]];
  const it = x => `<li><button type="button" class="smn-p" data-estmapa="${esc(x.a.id)}"><span>${esc(x.a.n)}</span> <small>${x.x} %, ${fmtN(Math.round(x.y * 10) / 10)}</small></button></li>`;
  return `<section class="smn-mapa" aria-labelledby="smn-mt"><h3 id="smn-mt">El curso en cuatro grupos</h3><p class="hint">Con la asistencia y el promedio del ${esc(nombrePeriodo(c, p))}. «Faltan» es menos del ${lim} % de asistencia.${P.length < A.length ? ` ${A.length - P.length === 1 ? "Queda afuera 1 estudiante" : `Quedan afuera ${A.length - P.length} estudiantes`} sin notas o sin asistencia.` : ""}</p>
    <div class="smn-g">${G.map(([t, q, k]) => { const L = P.filter(q), ul = L.length ? `<ul>${L.map(it).join("")}</ul>` : ""; return `<div class="${k}"><h4>${t} <b>${L.length}</b></h4>${L.length > 8 ? `<details><summary>Ver los nombres</summary>${ul}</details>` : ul}</div>`; }).join("")}</div></section>`;
}
function htmlSemanaCurso(c){
  const al = alumnosActivos(c), hoy = hoyIso(), S = smnClases(c), R = al.length ? riesgoAlumnos(c) : [], E = al.map(a => smnSenales(c, a, R, S.lun)), hay = horTiene(c);
  const var2 = E.filter(x => x.m.length > 1).sort((x, y) => y.m.length - x.m.length), uno = E.filter(x => x.m.length === 1), fel = E.filter(x => x.pos && !x.m.length), nM = var2.length + uno.length, corte = uno.length > 7 ? 5 : 7;
  const si = S.cl.filter(x => !x.no), q = si.filter(x => x.est !== "fue"), per = si.filter(x => x.pe && x.est === "fue").length, dad = si.length - q.length - per, a = fechaDe(S.lun), z = fechaDe(S.fin);
  const res = !hay ? "" : !S.cl.length ? "Esta semana no tenés clases con este curso." : !si.length ? "Esta semana el curso no tiene clases." : !q.length ? "Las clases de esta semana ya pasaron." : q.some(x => x.est === "ya") ? "Estás en clase con este curso." : q.length === 1 ? `Te queda una clase, el ${agFechaL(q[0].iso)}.` : `Te quedan ${q.length} clases esta semana.`;
  const mir = !al.length ? "" : nM ? `${nM === 1 ? "Hay 1 estudiante" : `Hay ${nM} estudiantes`} para mirar de cerca${var2.length && uno.length ? `, ${var2.length} con más de un motivo` : ""}.` : "Nadie tiene muchas faltas, notas en baja ni tareas pendientes.";
  const ag = (c.agenda || []).filter(x => x && x.t && x.f >= hoy && x.f <= lcMas(hoy, 14) && !S.cl.some(y => !y.no && y.iso === x.f)).sort((x, y) => x.f.localeCompare(y.f));
  return `<div class="cla smn"><div><p class="cla-res">${esc(res || mir)}</p><p class="smn-s">Semana del ${a.getDate()}${a.getMonth() === z.getMonth() ? "" : ` de ${MESES[a.getMonth()]}`} al ${z.getDate()} de ${MESES[z.getMonth()]}${dad || per ? `. ${dad ? `${dad === 1 ? "Ya pasó 1 clase" : `Ya pasaron ${dad} clases`}${per ? ` y ${per === 1 ? "se perdió 1" : `se perdieron ${per}`}` : ""}` : per === 1 ? "Se perdió 1 clase" : `Se perdieron ${per} clases`}` : ""}.${res ? ` ${esc(mir)}` : ""}</p>
    ${S.cl.length ? `<ol class="smn-l">${S.cl.map(x => smnFila(c, x)).join("")}</ol>` : ""}${hay ? "" : `<div class="smn-v"><p>Con el horario cargado, acá ves cada clase de la semana con su tema y su asistencia.</p><button type="button" class="btn btn-sm" data-act="config" data-cfd="hor">Cargar el horario</button></div>`}
    ${var2.length ? `<h3>Más de un motivo para mirar</h3><p class="hint">Conviene actuar ahora y no esperar al cierre del período.</p><ul class="smn-x">${var2.map(smnEst).join("")}</ul>` : ""}
    ${uno.length ? `<h3>Un motivo para mirar</h3><ul class="smn-x">${uno.slice(0, corte).map(smnEst).join("")}</ul>${uno.length > corte ? `<details class="smn-mas"><summary>Ver ${uno.length - corte} más</summary><ul class="smn-x">${uno.slice(corte).map(smnEst).join("")}</ul></details>` : ""}` : ""}
    ${fel.length ? `<h3>Para felicitar</h3><ul class="smn-x">${fel.map(x => `<li><button type="button" class="linkbtn smn-n" data-estf="${esc(x.a.id)}">${esc(x.a.n)}</button><p>${x.pos} registros positivos esta semana.</p></li>`).join("")}</ul>` : ""}
    ${nM ? `<div class="cur-bar"><button type="button" class="btn btn-sm" data-rsfam>Armar notas para las familias</button></div>` : ""}</div>
    <div class="cla-der">${al.length ? `<h3>Ficha de un estudiante</h3><div class="smn-pick"><select id="est-sel" aria-label="Estudiante">${al.map(x => `<option value="${esc(x.id)}">${esc(x.n)}</option>`).join("")}</select><button type="button" class="btn btn-sm" data-estver>Abrir</button></div>` : `<h3>La lista del curso</h3><p class="hint">Con la lista cargada, acá aparece quién necesita atención.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-act="config" data-cfd="lista">Cargar la lista</button></div>`}
    <h3>En los próximos días</h3>${ag.length ? `<ul class="smn-pr">${ag.map(x => `<li><b>${esc(cap(agFechaL(x.f)))}</b> ${esc(agTipo(x.tipo))}: ${esc(x.t)}</li>`).join("")}</ul>` : `<p class="hint">No hay otras fechas agendadas para las próximas dos semanas.</p>`}<div class="cur-bar"><button type="button" class="btn btn-sm" data-act="smn-ag">Ver la agenda</button></div>
    ${al.length ? `<h3>Para la reunión con preceptoría</h3><p class="hint">Las señales de cada estudiante, los acuerdos y las acciones previstas.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-estinf>Informe de seguimiento (Word)</button></div>` : ""}</div></div>${smnMapa(c)}`;
}
function smnAccion(c, act, ds){
  if (act === "smn-asis"){ asqIrDia(ds.f); setTab("cur", "asis"); const r = $("asq-res"); if (r) r.focus({preventScroll:true}); }
  else if (act === "smn-tema") ltAbrir(c, ds.f);
  else if (act === "smn-ag") setTab("cur", "agenda");
}

function bindNuevas17(){
  bindCapac();
  $("btn-capac").addEventListener("click", async () => { if (!(await exigirPIN())) return; abrirCapac(); });
  $("cg-panel").addEventListener("change", e => {
    const t = e.target; if (t.dataset.segcorte == null) return;
    const j = juntaLeer(), s = (j.seg || {})[t.dataset.segcorte]; if (!s) return;
    s.corte = t.value.trim(); juntaGuardar(j); renderCargos();
  });
  $("cg-panel").addEventListener("click", e => { if (e.target.closest("[data-fechasics]")) bajarFechasIcs(); if (e.target.closest("[data-cgcapac]")) abrirCapac("puntaje"); });
  $("leg-panel").addEventListener("click", e => {
    if (e.target.closest("[data-fechasics]")) bajarFechasIcs();
    const c = e.target.closest("[data-legcapac]"); if (c) abrirCapac(c.dataset.legcapac);
  });
  $("cur-panel").addEventListener("click", e => { if (e.target.closest("[data-rsfam]")){ CUR.famAid = ""; setTab("cur", "familias"); famVer("#fml-res"); } });
}

