/* ============================================================
   Versión 147: documentos con diseño propio y recursos de la clase.
   - PDF, Word y vista previa: los títulos de sección van en el color de la planificación (verde, azul o bordó),
     sin mayúsculas sostenidas; una línea de color separa el encabezado de los datos; las tablas llevan el
     encabezado con un tono suave del mismo color.
   - En la planificación de clase, «Recursos» sale de lo que se hace en la clase: el artículo de la
     Constitución que se lee, el recibo de sueldo, el mapa, la línea de tiempo, la simulación, la figura
     del tema. Los recursos genéricos que la clase no usa se quitan.
   - Las planificaciones guardadas antes conservan sus recursos.
   ============================================================ */
function legado147(tema){
  try { return legado146(tema) || (!!state.leg147 && state.leg147 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV148(){ const f = fotoV147(); f.r147 = 1; f.leg147 = state.leg147 || ""; return f; }
function aplicarV148(saved){
  state.leg147 = saved && saved.v ? (saved.r147 ? (saved.leg147 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV147(saved);
}

/* Color de la planificación para los documentos */
function accHex147(){ try { return ACC_HEX[state.accent] || ACC_HEX.verde; } catch (e) { return "1F6B52"; } }
function accRgb147(){ const h = accHex147(); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); }
function tinte147(c, f){ return c.map(v => Math.round(v + (255 - v) * f)); }
function tinteHex147(f){ return tinte147(accRgb147(), f).map(v => v.toString(16).padStart(2, "0")).join("").toUpperCase(); }

/* Recursos que salen de las actividades: {k: qué se busca en la clase, t: el recurso, d: qué recurso genérico reemplaza} */
const REC147 = [
  {k:/pizarron/, t:"Pizarrón y tizas o fibrones", d:/pizarr/},
  {k:/constitucion|articulo \d+ bis/, t:x => {
    const a = [...new Set([...x.matchAll(/art[íi]culos? (\d+(?:\s*bis)?)/gi)].map(m => m[1].replace(/\s+/g, " ")))].slice(0, 4);
    return /constituci[óo]n|\d+ bis/i.test(x) && a.length ? `Constitución Nacional, ${a.length > 1 ? "arts." : "art."} ${a.join(", ")} (copias o proyectado)` : "Constitución Nacional (edición escolar o digital)";
  }, d:/constituc/},
  {k:/declaracion universal/, t:"Declaración Universal de Derechos Humanos (artículos seleccionados)", d:/declaracion universal/},
  {k:/convencion sobre los derechos del nino/, t:"Convención sobre los Derechos del Niño (artículos seleccionados)", d:/convencion/},
  {k:/\bley \d{1,2}\.\d{3}/, t:x => { const l = [...new Set([...x.matchAll(/\bLey (\d{1,2}\.\d{3})/g)].map(m => m[1]))].slice(0, 3); return `${l.length > 1 ? "Leyes" : "Ley"} ${l.join(", ")} (fragmentos seleccionados)`; }, d:/\bley\b/},
  {k:/recibo de sueldo/, t:"Recibo de sueldo de ejemplo, sin datos personales", d:/recibo/},
  {k:/noticia|titular|diario|portal de noticias/, t:"Noticia reciente sobre el tema, impresa o en pantalla", d:/noticia/},
  {k:/mapa conceptual/, t:"Afiche y fibrones para el mapa conceptual", d:/mapa conceptual|afiche/},
  /* v152: un «mapa de ideas» no es un mapa geográfico */
  {k:/\bmapas?\b(?! conceptual| de ideas)|planisferio|atlas/, t:"Mapa del tema (impreso, en el atlas o proyectado)", d:/mapa|atlas/},
  {k:/imagen satelital|imagenes satelitales|google earth/, t:"Imágenes satelitales del lugar", d:/satelit/},
  {k:/linea de tiempo/, t:"Afiche y fibrones para la línea de tiempo", d:/linea de tiempo/},
  {k:/climograma|graficos?\b|piramide de poblacion/, t:(x, ctx) => /^(fisica|quimica|matematica|biologia)$/.test(String(ctx && ctx.materia || "")) ? "Hojas cuadriculadas o milimetradas para los gráficos" : "Gráficos y estadísticas de la clase, con su fuente", d:/grafic|estadistic|cuadricul/},
  {k:/cuadro (comparativo|de doble entrada|de dos columnas|con)|completan (un|el) cuadro/, t:"Cuadro para completar, en fotocopia o copiado en el pizarrón", d:/cuadro|ficha/},
  {k:/microscopio|lupa/, t:"Microscopio o lupa, portaobjetos y cubreobjetos", d:/microscop/},
  {k:/tabla periodica/, t:"Tabla periódica", d:/tabla periodica/},
  {k:/calculadora/, t:"Calculadoras (sirve la del celular)", d:/calculadora/},
  /* v150: «regla» sola no alcanza (en Educación Física es una regla de juego) */
  {k:/\b(escuadra|compas|transportador)\b|\bcon (la|una|su) regla\b|\breglas? (graduadas?|de \d)/, t:x => {
    const u = ["regla", "escuadra", "compás", "transportador"].filter(w => new RegExp(`\\b${norm(w)}\\b`).test(norm(x)));
    return `Útiles de geometría: ${u.join(", ")}`;
  }, d:/utiles de geometria/},
  {k:/diccionario/, t:"Diccionarios", d:/diccionario/},
  {k:/\bvideos?\b|documental|audiovisual|cortometraje/, t:x => {
    if (/\b(graba[nr]?|filma[nr]?|edita[nr]?)\b[^.\n]{0,30}\b(videos?|cortos?|audiovisual)/i.test(x)) return "Celulares o cámaras para grabar";
    const m = x.match(/\b(?:un|el|del|los|unos) ((?:video|documental|cortometraje)s?(?: [^.;:,()\n]{3,60})?)/i);
    return m ? `${recorte147(m[1])} (descargado antes de la clase, por si falla la conexión)` : null;
  }, d:/video|audiovisual|celulares para grabar/},
  {k:/\bcancion|\baudio\b|podcast/, t:x => {
    const m = x.match(/\b(?:una|la|un|el|del) ((?:canción|podcast|audio)(?: [^.;:,()\n]{3,50})?)/i);
    return m ? `${recorte147(m[1])} y un parlante` : null;
  }, d:/audio|cancion|podcast/},
  {k:/encuesta/, t:"Planilla para registrar las respuestas de la encuesta", d:/encuesta/},
  {k:/afiche|cartulina/, t:"Afiches o cartulinas y fibrones", d:/afiche|cartulina/},
  {k:/\b(con|desde|en|usan|usar|usando) (el|los|sus|su|un) celular|celulares? (para|como)\b/, t:"Celulares, uno por grupo", d:/celular/}
];
/* lo que casi siempre está en el aula o lo pide la clase aunque no se nombre */
const REC_SIEMPRE147 = /^(pizarr|manual|carpeta|cuaderno|guia de|fichas? de trabajo|libros? de la biblioteca|instrumentos de medicion|materiales (de laboratorio|para la experiencia))/;

/* un trozo de la actividad, sin la parte que sigue a «y», «que», «para»… */
/* v160: si el recorte termina en «y», «de», «sobre»… (porque el texto seguía), esa palabra suelta se saca */
function recorte147(t){ let c = String(t).split(/\s(?:y|e|que|para|donde|mientras|con el que|en el que)\s/)[0].trim(); let a; do { a = c; c = c.replace(/\s+(?:y|e|o|u|que|de|del|la|el|los|las|un|una|en|con|sobre|por|para|a|al)$/i, "").trim(); } while (c !== a); return c.charAt(0).toUpperCase() + c.slice(1); }
/* el mismo control que la revisión de coherencia: un recurso específico tiene que aparecer en alguna actividad */
function recursoUsado147(t, n){
  try {
    if (!RECURSO_ESPECIFICO.test(norm(t))) return true;
    const k = palabrasClave(t).filter(x => !RECURSO_COMUN.test(x) && !/^(simula|digita|interac|virtua)/.test(x));
    return !k.length || k.some(x => n.includes(x));
  } catch (e) { return true; }
}
function recursosClase147(o, ctx){
  const texto = [o.inicio, o.desarrollo, o.cierre].filter(Boolean).join("\n");
  const n = norm(texto);
  if (!n.trim()) return null;
  const prev = itemsLista(o.recursos || "");
  const nuevos = [], reemplazan = [];
  const sumar = s => { if (s && recursoUsado147(s, n) && !nuevos.some(x => norm(x) === norm(s))) { nuevos.push(s); return true; } return false; };
  /* la simulación que se usa */
  [...texto.matchAll(/simulación «([^»]+)»(?: \(([^)]+)\))?/g)].forEach(m => { if (!prev.some(p => norm(p).includes(norm(m[1])))) sumar(`Simulación «${m[1]}»${m[2] ? ` (${m[2]})` : ""}`); });
  REC147.forEach(r => {
    if (!r.k.test(n)) return;
    /* si ya hay un recurso del mismo tipo con dato concreto (enlace, título), se respeta */
    const ya = prev.find(p => r.d.test(norm(p)));
    const t = typeof r.t === "function" ? r.t(texto, ctx) : r.t;
    if (ya && (/https?:|«/.test(ya) || norm(ya).length > norm(t).length + 25)) return;
    if (sumar(t)) reemplazan.push(r.d);
  });
  /* la fuente que se lee al inicio, si no es uno de los documentos de arriba */
  const ini = String(o.inicio || "").split("\n")[0] || "";
  const mf = ini.match(/Se lee en voz alta esta fuente: .*\(([^()]{4,120})\)\. Se pregunta/);
  if (mf && !reemplazan.some(d => d.test(norm(mf[1]))) && recursoUsado147(mf[1], n)) nuevos.splice(nuevos[0] && /^Pizarrón/.test(nuevos[0]) ? 1 : 0, 0, `Fuente del inicio: ${mf[1]} (una copia por grupo o proyectada)`);
  /* la figura del tema, si la clase la usa */
  if (/\b(la|el|una|un) (figura|esquema)\b/.test(n)){
    try { const f = (figurasTema() || [])[0]; if (f && f.t) sumar(`Figura «${sinPunto(f.t)}»`); } catch (e) { logSilencioso(e); }
  }
  if (!nuevos.length) return null;
  const raices = s => norm(s).split(/[^a-zñ]+/).filter(w => w.length >= 5 && !/^(recurs|materi|breve|sobre|digital|otros?)/.test(w)).map(w => w.slice(0, 5));
  const usado = p => { if (/https?:|«/.test(p) || REC_SIEMPRE147.test(norm(p))) return true; const r = raices(p); return r.length > 0 && r.filter(x => n.includes(x)).length >= Math.ceil(r.length * 0.67); };
  const quedan = prev.filter(p => !reemplazan.some(d => d.test(norm(p))) && !nuevos.some(x => norm(x) === norm(p)));
  /* con pocos recursos concretos, se conservan los generales; con dos o más, solo los que la clase usa */
  const resto = nuevos.filter(x => !/^Pizarrón/.test(x)).length >= 2 ? quedan.filter(usado) : quedan;
  const pz = nuevos.findIndex(x => /^Pizarrón/.test(x));
  if (pz > 0) nuevos.unshift(nuevos.splice(pz, 1)[0]);
  return toList([...nuevos, ...resto].slice(0, 8));
}
function sugerencias(ctx){
  const o = sugerenciasV147(ctx);
  try {
    if (o && state.modo === "clase" && !legado147(val("tema"))){
      const r = recursosClase147(o, ctx);
      if (r) o.recursos = r;
    }
  } catch (e) { registrarError("rec147", e, "aviso"); }
  /* última pasada de redacción: «de el» y «a el» pasan a «del» y «al» en todo lo sugerido (rúbrica incluida) */
  try { if (o) for (const k in o) if (typeof o[k] === "string") o[k] = contraer(o[k]); } catch (e) { logSilencioso(e); }
  return o;
}

/* Word: títulos en el color de la planificación, sin mayúsculas sostenidas, y encabezado de tablas en tono suave */
async function docxArchivos(M){
  const A = await docxArchivosV147(M);
  try {
    const acc = accHex147(), tin = tinteHex147(0.86);
    A.forEach(a => {
      if (a.name === "word/styles.xml") a.data = a.data
        .replace(/(<w:style w:type="paragraph" w:styleId="Heading1">[\s\S]*?<w:rPr>)<w:b\/><w:caps\/><w:spacing w:val="10"\/><w:sz w:val="21"\/><w:szCs w:val="21"\/>/, `$1<w:b/><w:color w:val="${acc}"/><w:sz w:val="25"/><w:szCs w:val="25"/>`)
        .replace(/(<w:style w:type="paragraph" w:styleId="Title">[\s\S]*?<w:rPr>)<w:b\/><w:sz w:val="36"\/>/, `$1<w:b/><w:sz w:val="38"/>`);
      else if (a.name === "word/document.xml") a.data = a.data.replace(/w:fill="EEF2F0"/g, `w:fill="${tin}"`)
        .replace(/(<w:pStyle w:val="Title"\/><\/w:pPr>[\s\S]*?<\/w:p>)<w:p><w:pPr><w:spacing w:after="240"\/><\/w:pPr>/, `$1<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="8" w:color="${acc}"/></w:pBdr><w:spacing w:after="240"/></w:pPr>`);
    });
  } catch (e) { registrarError("docx147", e, "aviso"); }
  return A;
}
/* ============================================================
   Versión 148: Inglés tema por tema.
   Cada tema trae un texto o una situación para empezar, objetivos, actividades, cierre, NAP y figura propios.
   Se cargan los NAP de Lenguas Extranjeras (Res. CFE 181/12) por ejes; antes Inglés no sugería ninguno.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado148(tema){
  try { return legado147(tema) || (!!state.leg148 && state.leg148 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV149(){ const f = fotoV148(); f.r148 = 1; f.leg148 = state.leg148 || ""; return f; }
function aplicarV149(saved){
  state.leg148 = saved && saved.v ? (saved.r148 ? (saved.leg148 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV148(saved);
}
function ing148(){ try { return mat136(val("materia")) === "ingles" && !legado148(val("tema")); } catch (e) { return false; } }
function ingTema148(){
  try { const a = anio143(), tn = temaN143(val("tema")); return ING148.find(x => x.a.includes(a) && x.k.test(tn)) || null; }
  catch (e) { logSilencioso(e); return null; }
}

/* NAP Lenguas Extranjeras (Res. CFE 181/12), resumidos por eje. La resolución los ordena por niveles y no por año:
   aquí, el primer tramo para 1.º y 2.º año, el segundo para 3.º y el Ciclo Orientado para 4.º a 6.º. */
const NAP_LE_CB1_148 = [
  ["Comprensión oral", [
    "Escucha de textos orales breves (saludos, consignas, diálogos y descripciones) con apoyo de imágenes y gestos. | escucha dialogo consignas saludos audio",
    "Identificación del tema, los participantes y la información principal en intercambios sencillos. | escucha informacion participantes"]],
  ["Lectura", [
    "Lectura de textos breves (mensajes, perfiles, carteles, descripciones) con estrategias de anticipación a partir de imágenes, títulos y palabras transparentes. | lectura textos breves perfiles mensajes anticipacion"]],
  ["Producción oral", [
    "Participación en intercambios orales breves para saludar, presentarse, pedir y dar información personal. | saludar presentarse informacion personal dialogo oral",
    "Descripción oral sencilla de personas, lugares, gustos y rutinas con el vocabulario trabajado. | describir rutinas gustos personas"]],
  ["Escritura", [
    "Escritura de textos breves (fichas personales, mensajes, descripciones) a partir de modelos, con revisión de borradores. | escritura mensajes ficha descripcion borrador"]],
  ["Reflexión sobre la lengua que se aprende", [
    "Reflexión sobre aspectos gramaticales básicos (verbo to be, presente simple, pasado simple) en relación con el español. | to be present simple past simple gramatica verbo",
    "Reconocimiento de la relación entre sonido y escritura y de la pronunciación de palabras de uso frecuente. | pronunciacion sonido escritura"]],
  ["Reflexión intercultural", [
    "Reconocimiento de la diversidad de lenguas y culturas, y de formas de saludar y de convivir en otras comunidades. | cultura diversidad lenguas intercultural"]]
];
const NAP_LE_CB2_148 = [
  ["Comprensión oral", [
    "Escucha de textos orales de mayor extensión (relatos, instrucciones, entrevistas breves) para identificar información global y específica. | escucha relato entrevista audio"]],
  ["Lectura", [
    "Lectura de textos descriptivos, narrativos e instructivos breves, con estrategias de búsqueda de información global y específica. | lectura textos narrativos instructivos informacion"]],
  ["Producción oral", [
    "Participación en conversaciones sobre actividades presentes, pasadas y futuras, planes y experiencias. | conversacion planes futuro experiencias oral",
    "Expresión de capacidad, obligación, consejo y posibilidad en situaciones cotidianas. | modal can must should consejo obligacion"]],
  ["Escritura", [
    "Escritura de relatos y descripciones breves, con conectores de secuencia y revisión de borradores. | escritura relato conectores borrador"]],
  ["Reflexión sobre la lengua que se aprende", [
    "Reflexión sobre los tiempos verbales (presente y pasado continuo, futuro) y los verbos modales en relación con el español. | present continuous past continuous future will going to modal verbos"]],
  ["Reflexión intercultural", [
    "Reflexión sobre prácticas culturales de distintas comunidades y sobre los estereotipos. | cultura estereotipos intercultural"]]
];
const NAP_LE_CO148 = [
  ["Comprensión oral", [
    "Escucha de textos orales auténticos (entrevistas, podcasts, presentaciones) con estrategias antes, durante y después de escuchar. | escucha podcast entrevista estrategias auditiva"]],
  ["Lectura", [
    "Lectura de textos auténticos de interés general y de la orientación (artículos, textos de divulgación, textos técnicos), con estrategias de lectura global y focalizada. | lectura textos autenticos divulgacion academicos tecnicos orientacion"]],
  ["Producción oral", [
    "Presentaciones orales y debates sobre temas de interés, con fundamentación de opiniones. | presentacion oral debate opinion"]],
  ["Escritura", [
    "Escritura de textos argumentativos, relatos de experiencias, informes y correos formales, con planificación, borradores y revisión. | escritura argumentativo informe correo formal experiencias"]],
  ["Reflexión sobre la lengua que se aprende", [
    "Reflexión sobre los tiempos verbales en contexto, los conectores y el registro formal e informal. | tiempos verbales conectores registro formal informal"]],
  ["Reflexión intercultural", [
    "Reflexión sobre el inglés como lengua de comunicación internacional y sobre la diversidad de sus variedades y culturas. | ingles internacional variedades cultura"]]
];

/* {a: años, k: tema, f: texto o situación, fu: de dónde sale, q: preguntas, og, ob, de, ci, cr, nap, fig} */
const ING148 = [
  {a:["7"], k:/^saludos, presentaciones/,
   f:"Hi! I'm Sofía. I'm 12 and I'm from Tafí Viejo, Tucumán. Nice to meet you! What's your name?",
   fu:"mensaje de una estudiante de otra escuela para un intercambio por videollamada",
   q:"Who is Sofía? Where is she from? How do you answer her message? (¿Quién es? ¿Cómo le contestamos?)",
   og:"Que los estudiantes saluden, se presenten y den información personal en inglés en situaciones de comunicación cotidiana.",
   ob:["Usar saludos formales e informales según la persona y el momento del día.", "Presentarse con nombre, edad y lugar de origen.", "Preguntar y responder datos personales en un diálogo breve.", "Comparar las formas de saludar en inglés y en español."],
   de:["Con la figura de los saludos, se clasifican las expresiones: cuáles se usan con un docente (formales) y cuáles con amigos (informales), y en qué momento del día.", "Se practica la pronunciación de los saludos y de las presentaciones de la comunicación cotidiana con un juego de ronda: cada estudiante saluda y se presenta al compañero de al lado.", "En parejas arman un diálogo de presentación: preguntan y responden datos personales (What's your name? How old are you? Where are you from?).", "Cada estudiante escribe su respuesta al mensaje de Sofía, con saludo, nombre, edad y lugar de origen.", "Se comparan las formas de saludar en inglés y en español: ¿hay beso o apretón de manos?, ¿se usa usted?"],
   ci:["Algunas parejas representan su diálogo de presentación frente al curso.", "Cada estudiante anota dos saludos formales y dos informales en la carpeta."],
   cr:"Se presenta con nombre, edad y lugar de origen en un diálogo breve.",
   nap:["Participación en intercambios orales breves", "Reconocimiento de la diversidad de lenguas"], fig:["ing148-saludos"]},
  {a:["7"], k:/^verbo to be/,
   f:"This is my best friend, Tomás. He is 13. He is tall and funny. We are in the same class. Our favourite team is Atlético Tucumán!",
   fu:"descripción escrita para la clase",
   q:"Who is Tomás? What is he like? Is your best friend similar? (¿Cómo es Tomás? ¿Y tu mejor amigo o amiga?)",
   og:"Que los estudiantes usen el verbo to be para describirse y describir a otras personas con el vocabulario personal trabajado.",
   ob:["Identificar las formas del verbo to be en afirmativo, negativo e interrogativo.", "Describir a una persona con adjetivos de aspecto y de personalidad.", "Formular preguntas con el verbo to be para obtener información personal.", "Escribir una descripción breve de un amigo o una amiga."],
   de:["Se subrayan en el texto las formas del verbo to be (is, are) y, con la figura, se completa el cuadro de afirmativo, negativo e interrogativo.", "Se presenta el vocabulario personal: adjetivos de aspecto (tall, short) y de personalidad (funny, shy, friendly), con su pronunciación.", "Juego Guess who: en parejas, uno describe a un compañero o una compañera con to be y adjetivos, y el otro adivina.", "En parejas formulan preguntas con to be (Is she…? Are you…?) para completar una ficha del compañero.", "Cada estudiante escribe una descripción breve de su mejor amigo o amiga, siguiendo el modelo de Tomás."],
   ci:["Se leen dos descripciones y el curso adivina de quién se trata.", "Cada estudiante escribe una oración negativa y una pregunta con to be."],
   cr:"Describe a una persona con el verbo to be y adjetivos.",
   nap:["Reflexión sobre aspectos gramaticales básicos", "Descripción oral sencilla"], fig:["ing148-tobe"]},
  {a:["7"], k:/^comprension de textos breves/,
   f:"LOST CAT! Name: Milo. Colour: black and white. Age: 2. Last seen: Saturday, near the plaza. Call 381 555 0123.",
   fu:"cartel escrito para la clase, como los que se pegan en el barrio",
   q:"What is the text about? How do you know? What information does it give? (¿De qué trata? ¿Cómo te diste cuenta?)",
   og:"Que los estudiantes lean textos breves en inglés usando estrategias de anticipación y de búsqueda de información.",
   ob:["Anticipar el tema de un texto breve a partir del formato, las imágenes y las palabras transparentes.", "Localizar información específica en carteles, mensajes y perfiles.", "Usar el diccionario bilingüe para resolver palabras desconocidas.", "Responder preguntas de comprensión sobre textos breves."],
   de:["Antes de leer, se anticipa el tema a partir del formato del cartel y de las palabras transparentes (cat, plaza); se anotan las predicciones.", "Con la figura de las estrategias de lectura, se buscan datos puntuales: nombre, color, edad, día y lugar.", "En grupos leen tres textos breves (un cartel, un mensaje y un perfil) y completan una tabla con la información específica de cada uno.", "Se usan diccionarios bilingües para resolver dos palabras desconocidas y se comenta cómo elegir la acepción correcta.", "Se responden preguntas de comprensión con verdadero o falso y se corrige citando la parte del texto."],
   ci:["Se revisan las predicciones del inicio: ¿cuáles se cumplieron?", "Cada estudiante anota qué estrategia le sirvió más para leer."],
   cr:"Localiza información específica en textos breves.",
   nap:["Lectura de textos breves"], fig:["ing148-lectura"]},
  {a:["7"], k:/^produccion oral y escrita guiada/,
   f:"My name is Lucía. I live in Yerba Buena. I've got a dog called Toto. I like music and football. My favourite food is empanadas!",
   fu:"ficha personal de ejemplo para el mural del curso",
   q:"What can you say about yourself in English? What information is in Lucía's card? (¿Qué podés contar de vos?)",
   og:"Que los estudiantes produzcan textos orales y escritos breves sobre sí mismos a partir de un modelo, con revisión de borradores.",
   ob:["Identificar las partes de una ficha personal a partir de un modelo.", "Escribir una ficha personal con información propia.", "Revisar el borrador con una lista de cotejo.", "Presentar oralmente la ficha frente al curso."],
   de:["Con la figura de la producción guiada, se identifican las partes de la ficha de Lucía: nombre, lugar, mascota, gustos y comida favorita.", "Se arma entre todos un banco de expresiones en el pizarrón: I live in…, I've got…, I like…, My favourite… is…", "Cada estudiante escribe el borrador de su ficha personal siguiendo el modelo, en forma guiada.", "En parejas revisan el borrador del compañero con una lista de cotejo: mayúsculas, verbo, orden de las palabras.", "Cada estudiante pasa en limpio la ficha y practica la presentación oral en voz baja."],
   ci:["Algunos estudiantes presentan oralmente su ficha y se arma el mural del curso.", "Se comentan los errores más frecuentes del borrador, sin nombrar a nadie."],
   cr:"Escribe una ficha personal siguiendo el modelo.",
   nap:["Escritura de textos breves", "Participación en intercambios orales breves"], fig:["ing148-produccion"]},
  {a:["8"], k:/^present simple/,
   f:"Hi! I'm Ana. I get up at 6:30. I take the bus to school. After school I play volleyball. My brother never gets up early on Saturdays!",
   fu:"posteo escrito para la clase",
   q:"What does Ana do every day? Is your routine similar or different? (¿En qué se parece tu rutina a la de Ana?)",
   og:"Que los estudiantes usen el presente simple y los adverbios de frecuencia para describir rutinas propias y ajenas.",
   ob:["Identificar el presente simple y la -s de la tercera persona en un texto.", "Ordenar los adverbios de frecuencia según cuán seguido se hace algo.", "Describir la rutina propia con horarios y adverbios de frecuencia.", "Preguntar y responder sobre rutinas con do y does."],
   de:["Se subrayan en el texto los verbos en presente simple y se marca la -s de la tercera persona (gets).", "Con la figura de la escala, se ordenan los adverbios de frecuencia de always a never y se arman oraciones sobre el curso.", "Cada estudiante escribe su rutina de un día de semana con horarios y adverbios de frecuencia.", "Encuesta en parejas: preguntan y responden con do y does (Do you…? What time does…?) y anotan las respuestas.", "Se comparan las rutinas: cada pareja informa una diferencia usando la tercera persona."],
   ci:["Se lee en voz alta una rutina y el curso adivina de quién es.", "Cada estudiante escribe tres oraciones sobre la rutina de un compañero, con -s."],
   cr:"Describe una rutina con el presente simple y adverbios de frecuencia.",
   nap:["Reflexión sobre aspectos gramaticales básicos", "Descripción oral sencilla"], fig:["ing148-frecuencia"]},
  {a:["8"], k:/^past simple/,
   f:"Last Saturday I went to the cinema with my cousins. We watched a horror film. I screamed a lot! After that, we ate pizza and walked home.",
   fu:"relato escrito para la clase",
   q:"What did the writer do last Saturday? What did you do last weekend? (¿Qué hiciste el fin de semana pasado?)",
   og:"Que los estudiantes usen el pasado simple de verbos regulares e irregulares para relatar experiencias personales.",
   ob:["Distinguir verbos regulares e irregulares en pasado simple.", "Usar marcadores de tiempo del pasado (yesterday, last, ago).", "Relatar oralmente lo que hicieron el fin de semana.", "Escribir un relato breve de una experiencia pasada."],
   de:["Se subrayan los verbos en pasado del relato y, con la figura de la línea de tiempo, se separan los regulares (-ed) de los irregulares (went, ate).", "Se arma en el pizarrón una lista de verbos irregulares de uso frecuente y se practica su pronunciación, incluido el sonido de -ed.", "Juego en parejas: uno dice un marcador de tiempo (yesterday, last night, two days ago) y el otro arma una oración en pasado.", "Ronda oral: cada estudiante relata en past simple qué hizo el fin de semana con dos verbos regulares y dos irregulares; el curso compara los relatos y justifica cuál fue el fin de semana más original.", "Cada estudiante escribe un relato breve de su último fin de semana con conectores de secuencia (first, then, after that)."],
   ci:["Se leen dos relatos y el curso hace preguntas con did.", "Cada estudiante anota cinco verbos irregulares con su pasado."],
   cr:"Relata una experiencia pasada con verbos regulares e irregulares.",
   nap:["Reflexión sobre aspectos gramaticales básicos", "Escritura de textos breves"], fig:["ing148-pasado"]},
  {a:["8"], k:/^gustos, preferencias/,
   f:"My year in music: 1,240 minutes of rock. My top artist: a band from Argentina. My favourite song: I listened to it 85 times!",
   fu:"resumen anual de música de una aplicación, como los que se comparten en diciembre",
   q:"What does this person like? What music, series or games do you like? (¿Qué te gusta escuchar, mirar o jugar?)",
   og:"Que los estudiantes expresen gustos y preferencias sobre actividades cotidianas con like, love, hate y don't mind seguidos de -ing.",
   ob:["Ordenar los verbos de preferencia en una escala de más a menos.", "Expresar gustos y preferencias con verbos seguidos de -ing.", "Preguntar y responder sobre las actividades cotidianas del compañero.", "Escribir el resumen de sus gustos del año."],
   de:["Con la figura de la escala, se ordenan love, like, don't mind, don't like y hate, y se marca que después va el verbo con -ing.", "Se presenta vocabulario de actividades cotidianas y de tiempo libre (listening to music, playing video games, watching series, cooking).", "Encuesta en parejas: preguntan Do you like…? y responden con la escala; anotan las preferencias del compañero.", "Cada grupo arma un gráfico de barras con los gustos del curso y lo describe con oraciones (Most students love…).", "Cada estudiante escribe su propio resumen del año: música, series, juegos y actividades preferidas."],
   ci:["Se comparten algunos resúmenes y se buscan coincidencias en el curso.", "Cada estudiante escribe una oración con love y otra con hate seguidas de -ing."],
   cr:"Expresa gustos y preferencias con verbos seguidos de -ing.",
   nap:["Descripción oral sencilla", "Escritura de textos breves"], fig:["ing148-gustos"]},
  {a:["8"], k:/^dialogos y textos breves/,
   f:"A: Hi! Can I have a burger and a lemonade, please? B: Sure. Anything else? A: No, thanks. How much is it? B: That's 12 dollars.",
   fu:"diálogo escrito para la clase",
   q:"Where are they? What do they want? How do they start and finish the conversation? (¿Dónde están? ¿Qué piden?)",
   og:"Que los estudiantes lean, escuchen y produzcan diálogos breves de la vida cotidiana reconociendo cómo se abren, se desarrollan y se cierran.",
   ob:["Reconocer la apertura, el desarrollo y el cierre de un diálogo.", "Usar expresiones para pedir, ofrecer y agradecer.", "Representar un diálogo breve en una situación cotidiana.", "Escribir un diálogo nuevo a partir del modelo."],
   de:["El docente lee el diálogo en voz alta dos veces y los estudiantes identifican el lugar, los participantes y lo que se pide.", "Con la figura del diálogo, se marcan la apertura, el desarrollo (pedir, ofrecer) y el cierre (agradecer, pagar).", "Se practican las expresiones para pedir, ofrecer y agradecer (Can I have…? Anything else? Here you are. Thank you).", "En parejas leen otros textos breves de la misma situación (un menú, un ticket), cambian el lugar (un kiosco, una boletería de cine) y escriben un diálogo nuevo con el modelo.", "Las parejas ensayan y representan el diálogo con el menú o los carteles que dibujaron."],
   ci:["Algunas parejas representan su diálogo y el curso identifica qué piden.", "Cada estudiante escribe dos expresiones para pedir algo con cortesía."],
   cr:"Representa un diálogo breve con apertura, desarrollo y cierre.",
   nap:["Identificación del tema, los participantes", "Participación en intercambios orales breves"], fig:["ing148-dialogo"]},
  {a:["9"], k:/^present continuous/,
   f:"I'm writing from the stadium! The fans are singing, the players are coming onto the field and it is raining. Everybody is wearing the team shirt!",
   fu:"mensaje escrito para la clase, como los que se mandan desde un partido",
   q:"Where is the writer? What is happening right now? (¿Qué está pasando en este momento?)",
   og:"Que los estudiantes usen el presente continuo para describir lo que pasa en el momento y lo distingan del presente simple.",
   ob:["Identificar la estructura del presente continuo (am, is, are + -ing).", "Distinguir el presente continuo del presente simple según el uso.", "Describir oralmente lo que pasa en una imagen.", "Escribir un mensaje que cuente lo que está pasando en un lugar."],
   de:["Se subrayan en el mensaje los verbos en presente continuo y se escribe la estructura en el pizarrón: am, is, are + verbo con -ing.", "Con la figura, se comparan las rutinas (every day) y lo que pasa ahora (now) y se clasifican oraciones del texto.", "En parejas, uno describe oralmente lo que pasa en una imagen de una plaza o de una cancha y el otro dibuja o señala.", "Juego de mímica: un estudiante actúa y el curso pregunta Are you…? hasta adivinar.", "Cada estudiante escribe un mensaje desde un lugar (una fiesta, la plaza, un recital) contando lo que está pasando."],
   ci:["Se leen algunos mensajes y el curso adivina el lugar.", "Cada estudiante escribe una oración en presente simple y otra en presente continuo sobre su día."],
   cr:"Describe lo que pasa en el momento con el presente continuo.",
   nap:["Reflexión sobre los tiempos verbales", "Participación en conversaciones"], fig:["ing148-continuo"]},
  {a:["9"], k:/^past continuous/,
   f:"I was walking home when the lights went out in the whole city. People were coming out of their houses and some kids were playing with flashlights.",
   fu:"relato escrito para la clase sobre un corte de luz",
   q:"What was the writer doing when the lights went out? What were you doing at 8 o'clock last night? (¿Qué estabas haciendo?)",
   og:"Que los estudiantes usen el pasado continuo y el pasado simple para relatar acciones en desarrollo e interrumpidas.",
   ob:["Identificar la estructura del pasado continuo (was, were + -ing).", "Distinguir una acción en desarrollo de una acción que la interrumpe.", "Relatar oralmente qué estaban haciendo en un momento del pasado.", "Escribir un relato breve con when y while."],
   de:["Se subrayan en el relato los verbos en pasado continuo y en pasado simple, y se escribe la estructura was, were + verbo con -ing.", "Con la figura de la línea de tiempo, se marca la acción en desarrollo (was walking) y la que la interrumpe (went out).", "Encuesta oral: What were you doing at 8 o'clock last night? Cada estudiante pregunta a tres compañeros y anota las respuestas.", "En parejas unen acciones con when y while para armar oraciones sobre el corte de luz, y comparan con otra pareja para justificar qué acción va en cada tiempo.", "Cada estudiante escribe un relato breve de un momento inesperado (una tormenta, un corte de luz) con when y while."],
   ci:["Se leen algunos relatos y se identifica la acción en desarrollo y la que la interrumpe.", "Cada estudiante escribe qué estaba haciendo ayer a las cinco de la tarde."],
   cr:"Relata una acción en desarrollo interrumpida usando el pasado continuo y el pasado simple.",
   nap:["Reflexión sobre los tiempos verbales", "Escritura de relatos y descripciones breves"], fig:["ing148-pasadocont"]},
  {a:["9"], k:/^futuro/,
   f:"Next year I'm going to start a YouTube channel about cooking. I think it will be fun. On Saturday I'm meeting my friends to record the first video!",
   fu:"mensaje escrito para la clase",
   q:"What are the writer's plans? What do you think will happen? What are your plans for the holidays? (¿Qué planes tenés para las vacaciones?)",
   og:"Que los estudiantes expresen planes, predicciones y arreglos futuros con going to, will y el presente continuo.",
   ob:["Distinguir los usos de will, going to y el presente continuo con valor de futuro.", "Expresar planes para las vacaciones con going to.", "Formular predicciones sobre el futuro con will.", "Escribir un texto breve sobre planes y predicciones."],
   de:["Se subrayan en el mensaje las tres formas de futuro y, con la figura, se clasifica cada una: plan (going to), predicción (will), arreglo con fecha (presente continuo).", "Cada estudiante escribe tres planes para las vacaciones de verano con going to.", "En parejas formulan predicciones sobre el mundo en 2050 con will y won't (cars, schools, phones) y las comparan con las de otra pareja.", "Se completa una agenda de la próxima semana con arreglos en presente continuo y se conversa en parejas (What are you doing on Friday?).", "Cada estudiante escribe un texto breve con sus planes para las vacaciones y una predicción sobre el año próximo."],
   ci:["Se leen algunas predicciones sobre 2050 y se vota la más probable.", "Cada estudiante escribe una oración con cada forma de futuro."],
   cr:"Expresa planes y predicciones con la forma de futuro adecuada.",
   nap:["Participación en conversaciones sobre actividades", "Reflexión sobre los tiempos verbales"], fig:["ing148-futuro"]},
  {a:["9"], k:/^modal verbs/,
   f:"SCHOOL TRIP RULES. You must bring your ID. You mustn't leave the group. You should take water and a hat. You can use your phone on the bus. It might rain, so bring a jacket!",
   fu:"reglamento escrito para la clase sobre un viaje de estudios",
   q:"What rules are there? Which are obligations and which are advice? (¿Cuáles son obligaciones y cuáles son consejos?)",
   og:"Que los estudiantes usen los verbos modales can, must, should y might para expresar capacidad, obligación, consejo y posibilidad.",
   ob:["Identificar el significado de los verbos modales can, must, mustn't, should y might.", "Expresar obligaciones y prohibiciones para una situación escolar.", "Dar consejos con should y shouldn't a partir de un problema.", "Escribir un reglamento breve con verbos modales."],
   de:["Se subrayan los verbos modales del reglamento y, con la figura, se clasifica cada uno según su significado: capacidad, obligación, prohibición, consejo o posibilidad.", "Se marca que después del modal va el verbo sin to y sin -s, y se compara con el español (debés, podés).", "En parejas leen tarjetas con problemas (I'm always tired, I've got an exam tomorrow) y dan consejos con should y shouldn't.", "Se conversa sobre capacidades con can y can't: cada estudiante cuenta qué puede y qué no puede hacer.", "En grupos escriben un reglamento breve para un espacio de la escuela (el laboratorio, la biblioteca, el recreo) con must, mustn't, should y can."],
   ci:["Cada grupo lee su reglamento y el curso decide qué regla es obligación y cuál es consejo.", "Cada estudiante escribe un consejo para un compañero que empieza el secundario."],
   cr:"Expresa obligación, prohibición y consejo con los verbos modales adecuados.",
   nap:["Expresión de capacidad, obligación, consejo", "Reflexión sobre los tiempos verbales"], fig:["ing148-modales"]},
  {a:["9"], k:/^interaccion oral y produccion escrita/,
   f:"Hello! We are students from a school in Canada. We are doing a project about teenagers around the world. What do you do after school? What's your town like?",
   fu:"mensaje escrito para la clase, como los de los programas de intercambio entre escuelas",
   q:"Who wrote the message? What do they want to know? How can we answer? (¿Qué quieren saber? ¿Qué les contamos?)",
   og:"Que los estudiantes interactúen oralmente y produzcan un texto escrito para responder a un mensaje real de intercambio.",
   ob:["Identificar el propósito y las preguntas de un mensaje.", "Intercambiar oralmente información sobre la vida en Tucumán.", "Planificar y escribir una respuesta con borrador y revisión.", "Comparar la vida de los adolescentes en distintos lugares."],
   de:["Se lee el mensaje y se identifican el propósito y las preguntas que hace.", "Interacción oral en grupos: conversan en inglés sobre qué contar de la vida en Tucumán: comida, deportes, escuela, clima; cada grupo anota ideas.", "Con la figura de la producción guiada, se planifica la respuesta: saludo, presentación, respuestas a las preguntas, una pregunta nueva y despedida.", "Cada grupo escribe el borrador, lo intercambia con otro grupo y lo revisa con una lista de cotejo.", "Se comparan las respuestas con lo que cuenta el mensaje sobre Canadá: ¿qué cosas son parecidas y cuáles distintas?"],
   ci:["Se lee en voz alta la versión final de cada grupo y se arma una sola respuesta del curso.", "Cada estudiante escribe qué le gustaría preguntar a un adolescente de otro país."],
   cr:"Responde un mensaje con un texto organizado y revisado.",
   nap:["Participación en conversaciones", "Escritura de relatos y descripciones breves", "Reflexión sobre prácticas culturales"], fig:["ing148-produccion"]},
  {a:["10"], k:/^comprension de textos autenticos/,
   f:"The 2026 World Cup was the first with 48 teams, and it was played in three countries: the United States, Canada and Mexico.",
   fu:"dato de actualidad para empezar la lectura",
   q:"What do you know about the 2026 World Cup? What words help you understand the sentence? (¿Qué palabras se parecen al español?)",
   og:"Que los estudiantes lean textos auténticos breves de interés general con estrategias de lectura global y focalizada.",
   ob:["Anticipar el contenido de un texto auténtico a partir del título, las imágenes y las palabras transparentes.", "Identificar la idea general del texto con la lectura global (skimming).", "Localizar datos específicos con la lectura focalizada (scanning).", "Opinar sobre el tema del texto con una oración en inglés."],
   de:["Antes de leer, se anticipa el contenido de una nota breve sobre un tema de actualidad (deportes, tecnología, ambiente) a partir del título, las imágenes y las palabras transparentes.", "Con la figura de las estrategias de lectura, se hace una lectura global (skimming) en dos minutos y cada estudiante anota la idea general.", "Lectura focalizada (scanning): en parejas buscan datos específicos (fechas, números, lugares) para completar una tabla.", "Se trabaja el vocabulario nuevo a partir del contexto y se arma un glosario del texto.", "Cada estudiante escribe una oración en inglés con su opinión sobre el tema (I think… because…)."],
   ci:["Se comparan las anticipaciones del inicio con lo que dice el texto.", "Cada estudiante anota la diferencia entre skimming y scanning con sus palabras."],
   cr:"Identifica la idea general y datos específicos de un texto auténtico.",
   nap:["Lectura de textos auténticos"], fig:["ing148-lectura"]},
  {a:["10"], k:/^produccion oral y escrita sobre experiencias/,
   f:"Have you ever travelled alone? Last summer I went to Córdoba by bus with my school. It was my first trip without my family and it was amazing!",
   fu:"posteo escrito para la clase",
   q:"What experience does the writer tell? Have you ever had a first time like that? (¿Tuviste alguna primera vez así?)",
   og:"Que los estudiantes relaten experiencias personales en forma oral y escrita, con los tiempos del pasado y la planificación del texto.",
   ob:["Identificar cómo se organiza el relato de una experiencia personal.", "Preguntar y responder sobre experiencias con Have you ever…?", "Relatar oralmente una experiencia personal.", "Escribir un relato de una experiencia con borrador y revisión."],
   de:["Se lee el posteo y se identifica cómo se organiza el relato: cuándo, dónde, con quién, qué pasó y cómo se sintió.", "Encuesta en el aula: cada estudiante pregunta Have you ever…? a cuatro compañeros (travelled alone, cooked for your family, won a prize) y anota las respuestas.", "En parejas, cada uno relata oralmente una experiencia personal durante dos minutos y el otro hace dos preguntas.", "Con la figura de la producción guiada, cada estudiante planifica y escribe el borrador del relato de su experiencia.", "Revisión entre pares con una lista de cotejo: tiempos del pasado, conectores y cierre con una opinión; cada uno justifica los cambios que propone."],
   ci:["Algunos estudiantes leen su relato y el curso hace una pregunta a cada uno.", "Cada estudiante corrige su borrador con las observaciones del compañero."],
   cr:"Relata una experiencia personal organizada en el tiempo.",
   nap:["Escritura de textos argumentativos, relatos de experiencias", "Presentaciones orales"], fig:["ing148-produccion"]},
  {a:["10"], k:/^tiempos verbales del pasado y del futuro/,
   f:"In 1969, astronauts walked on the Moon for the first time. Space agencies are planning to send people to Mars. Will humans live there one day?",
   fu:"texto escrito para la clase sobre la exploración espacial",
   q:"Which sentences talk about the past, the present and the future? Would you travel to Mars? (¿Viajarías a Marte?)",
   og:"Que los estudiantes usen los tiempos verbales del pasado y del futuro en contexto para relatar hechos y anticipar escenarios.",
   ob:["Identificar los tiempos verbales del pasado y del futuro en un texto.", "Distinguir el pasado simple del pasado continuo en un relato.", "Expresar planes y predicciones con going to y will.", "Escribir un texto que conecte un hecho pasado con una predicción."],
   de:["Se subrayan en el texto los tiempos verbales y, con la figura de la línea de tiempo, se ubican los hechos del pasado y los del futuro.", "En parejas completan un relato sobre la llegada a la Luna eligiendo entre pasado simple y pasado continuo.", "Se conversa sobre la exploración de Marte: cada estudiante formula una predicción con will y un plan con going to.", "En grupos arman una línea de tiempo de un tema que elijan (un club, una banda, un invento) con hechos del pasado y predicciones.", "Cada estudiante escribe un texto breve que conecte un hecho del pasado con una predicción para el futuro."],
   ci:["Se leen algunos textos y se marcan los tiempos verbales usados.", "Cada estudiante escribe una pregunta en pasado y otra en futuro para un compañero."],
   cr:"Usa los tiempos verbales del pasado y del futuro según el contexto.",
   nap:["Reflexión sobre los tiempos verbales en contexto"], fig:["ing148-pasado", "ing148-futuro"]},
  {a:["11"], k:/^lectura de textos de divulgacion/,
   f:"Scientists say that teenagers need between 8 and 10 hours of sleep. But most teens sleep less than 8 hours on school nights. Phones in the bedroom are part of the problem.",
   fu:"fragmento de divulgación escrito para la clase",
   q:"Do you agree? How many hours do you sleep? What words do you need to understand the text? (¿Cuántas horas dormís?)",
   og:"Que los estudiantes lean textos de divulgación y de la orientación con estrategias de lectura y registren la información principal.",
   ob:["Anticipar el tema de un texto de divulgación a partir del paratexto.", "Identificar la idea principal y los datos que la sostienen.", "Reconocer los conectores de causa y consecuencia en el texto.", "Elaborar un organizador gráfico con la información del texto."],
   de:["Antes de leer, se anticipa el tema a partir del título, la imagen y la fuente de un texto de divulgación sobre el sueño o sobre un tema de la orientación.", "Con la figura de las estrategias de lectura, se hace una lectura global y se escribe la idea principal en una oración.", "En parejas buscan los datos que sostienen la idea principal (números, porcentajes, ejemplos) y los copian en una tabla.", "Se marcan los conectores de causa y consecuencia (because, so, as a result) y se explica qué relacionan.", "En grupos elaboran un organizador gráfico con la información del texto y lo comparten."],
   ci:["Se responde la pregunta del inicio con los datos del texto.", "Cada estudiante escribe en español tres datos que aprendió."],
   cr:"Identifica la idea principal de un texto de divulgación y los datos que la sostienen.",
   nap:["Lectura de textos auténticos", "Reflexión sobre los tiempos verbales en contexto, los conectores"], fig:["ing148-lectura"]},
  {a:["11"], k:/^produccion de textos argumentativos/,
   f:"Should phones be banned at school? Some countries banned them in classrooms. Some students say phones are useful for learning; others say they are a distraction.",
   fu:"debate de actualidad sobre el uso del celular en la escuela",
   q:"What's your opinion? What reasons can you give? (¿Estás a favor o en contra? ¿Por qué?)",
   og:"Que los estudiantes escriban textos argumentativos breves en inglés que presenten una opinión fundamentada con razones y ejemplos.",
   ob:["Identificar la estructura de un párrafo argumentativo: opinión, razones, ejemplo y conclusión.", "Usar conectores para ordenar y sumar argumentos.", "Argumentar una opinión en una discusión oral breve.", "Escribir un párrafo argumentativo con borrador y revisión."],
   de:["Se lee un párrafo argumentativo modelo y, con la figura, se marcan la opinión, las razones, el ejemplo y la conclusión.", "Se arma un banco de conectores (In my opinion, First, Also, However, For example, To sum up) y se practica con oraciones sobre el celular en la escuela.", "Discusión en grupos: cada grupo argumenta a favor o en contra con dos razones y responde a las del otro grupo.", "Cada estudiante planifica su párrafo argumentativo en un esquema: opinión, dos razones, un ejemplo y una conclusión.", "Escriben el borrador y lo revisan en parejas con una lista de cotejo de la estructura y los conectores."],
   ci:["Se leen dos párrafos, uno a favor y otro en contra, y el curso identifica las razones.", "Cada estudiante escribe la conclusión de su párrafo con To sum up."],
   cr:"Escribe un párrafo argumentativo con opinión, razones y conclusión.",
   nap:["Escritura de textos argumentativos", "Presentaciones orales y debates"], fig:["ing148-argumento"]},
  {a:["11"], k:/^estrategias de comprension auditiva/,
   f:"Good morning, passengers. Flight 1234 to Buenos Aires is now boarding at gate 7. Please have your boarding pass ready.",
   fu:"anuncio de aeropuerto que el docente lee en voz alta",
   q:"Where can you hear this? What information is important? (¿Dónde se escucha? ¿Qué dato es clave?)",
   og:"Que los estudiantes usen estrategias antes, durante y después de escuchar para comprender textos orales auténticos.",
   ob:["Anticipar el contenido de un audio a partir del contexto y de las imágenes.", "Identificar la idea general en una primera escucha.", "Registrar información específica en una segunda escucha.", "Explicar qué estrategia de escucha les resultó más útil."],
   de:["Antes de escuchar, con la figura de las estrategias, se anticipa el contexto del audio (un aeropuerto, una entrevista, un podcast) y el vocabulario que puede aparecer.", "Primera escucha: el docente reproduce un audio auténtico breve y cada estudiante anota la idea general.", "Segunda escucha: completan una ficha con información específica (números, nombres, horarios).", "Se comparan las respuestas en parejas y se hace una tercera escucha para resolver las diferencias.", "Después de escuchar, cada grupo explica qué estrategia le resultó más útil y qué palabras le costó reconocer."],
   ci:["Se vuelve al anuncio del inicio: ¿qué datos se retienen ahora?", "Cada estudiante anota una estrategia para escuchar audios en inglés fuera de la escuela."],
   cr:"Registra información específica de un texto oral auténtico.",
   nap:["Escucha de textos orales auténticos"], fig:["ing148-escucha"]},
  {a:["12"], k:/^lectura de textos academicos y tecnicos/,
   f:"Abstract: This study analyses the use of artificial intelligence tools by secondary school students. Results show that most students use them to search for information.",
   fu:"resumen de un artículo escrito para la clase",
   q:"What kind of text is this? What is the study about? Do you use AI tools? (¿Qué tipo de texto es? ¿Usás herramientas de IA?)",
   og:"Que los estudiantes lean textos académicos y técnicos de la orientación, reconociendo su organización y su vocabulario específico.",
   ob:["Reconocer las partes de un texto académico (resumen, introducción, resultados, conclusión).", "Identificar el vocabulario técnico y los cognados de la orientación.", "Localizar el objetivo y los resultados de un estudio.", "Elaborar un resumen en español del texto leído."],
   de:["Con la figura de las estrategias de lectura, se recorre un texto académico breve y se reconocen sus partes: resumen, introducción, resultados y conclusión.", "En parejas subrayan el vocabulario técnico y los cognados (analyse, results, data) y arman un glosario de la orientación.", "Lectura focalizada: localizan el objetivo del estudio y los resultados principales, y los copian en una tabla.", "Se analiza la forma impersonal y la voz pasiva propias del texto académico (it is shown, data were collected).", "Cada estudiante elabora un resumen en español del texto en cinco oraciones."],
   ci:["Se comparan los resúmenes y se elige el más fiel al texto.", "Cada estudiante anota tres términos técnicos con su traducción."],
   cr:"Localiza el objetivo y los resultados de un texto académico.",
   nap:["Lectura de textos auténticos"], fig:["ing148-lectura"]},
  {a:["12"], k:/^presentaciones orales y debates/,
   f:"Imagine you have three minutes to convince the school to start a recycling project. What would you say first?",
   fu:"situación planteada para la clase",
   q:"How do good speakers start a presentation? What helps the audience follow? (¿Cómo empieza una buena presentación?)",
   og:"Que los estudiantes planifiquen y realicen presentaciones orales y debates en inglés, con una estructura clara y fundamentación de sus opiniones.",
   ob:["Identificar la estructura de una presentación oral: apertura, desarrollo y cierre.", "Usar expresiones para ordenar la exposición (First, Next, Finally).", "Realizar una presentación oral breve sobre un tema de interés.", "Argumentar posiciones en un debate respetando los turnos."],
   de:["Con la figura de la presentación, se analiza la estructura de una presentación oral: apertura que capta la atención, tres ideas y cierre.", "Se arma un banco de expresiones para ordenar la exposición (First of all, Next, Finally, To sum up) y para responder preguntas.", "En grupos planifican una presentación oral de tres minutos sobre un proyecto para la escuela (reciclaje, huerta, radio) y la ensayan.", "Cada grupo realiza su presentación y el resto completa una grilla de devolución.", "Debate final: dos grupos argumentan a favor y en contra de un proyecto, respetando los turnos de palabra."],
   ci:["Se comentan las devoluciones de la grilla: qué funcionó y qué mejorar.", "Cada estudiante escribe una frase en inglés para empezar una presentación."],
   cr:"Realiza una presentación oral con apertura, desarrollo y cierre.",
   nap:["Presentaciones orales y debates"], fig:["ing148-presentacion"]},
  {a:["12"], k:/^escritura de informes y correos formales/,
   f:"hey!! i want the job in ur shop. i'm 18 and i love computers. text me pls",
   fu:"correo mal escrito para una búsqueda laboral, inventado para la clase",
   q:"Would you hire this person? What's wrong with the email? (¿Le darías el trabajo? ¿Qué está mal?)",
   og:"Que los estudiantes escriban correos formales e informes breves en inglés con el registro, la estructura y las fórmulas adecuadas.",
   ob:["Distinguir el registro formal del informal en correos.", "Identificar la estructura de un correo formal: asunto, saludo, propósito, cuerpo y despedida.", "Escribir un correo formal para postularse a un trabajo o pedir información.", "Organizar un informe breve en secciones con títulos."],
   de:["Con la figura del correo formal, se reescribe entre todos el correo del inicio: asunto, saludo (Dear…), propósito, cuerpo y despedida (Kind regards).", "En parejas clasifican expresiones según el registro formal o informal (I would like to / I wanna; Kind regards / See ya).", "Cada estudiante escribe un correo formal para postularse a un trabajo de verano o pedir información sobre un curso.", "Se presenta la estructura de un informe breve: título, introducción, secciones con títulos y conclusión.", "En grupos organizan un informe breve sobre una encuesta del curso (uso del celular, deportes, lectura) en secciones con títulos."],
   ci:["Se intercambian los correos y cada estudiante revisa el registro del correo del compañero.", "Cada estudiante anota tres fórmulas de apertura y cierre de un correo formal."],
   cr:"Escribe un correo formal con el registro y la estructura adecuados.",
   nap:["Escritura de textos argumentativos, relatos de experiencias, informes", "Reflexión sobre los tiempos verbales en contexto, los conectores y el registro"], fig:["ing148-email"]}
];

/* Sugerencias: en Inglés, el texto o la situación del tema, sus objetivos, actividades, cierre y criterios */
function sugerenciasV112V149(ctx){
  const o = sugerenciasV112V148(ctx);
  try {
    if (!o || state.modo !== "clase" || !ing148()) return o;
    const T = ingTema148(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`Se lee en voz alta este texto: «${T.f}» (${T.fu}). Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón, para retomarlas al final de la clase."]);
    o.desarrollo = toList(T.de);
    /* recursos generales de Inglés que la clase no usa */
    const nT = norm([T.de.join(" "), T.ci.join(" ")].join(" "));
    if (o.recursos) o.recursos = toList(itemsLista(o.recursos).filter(r => !/^audios y videos/.test(norm(r)) ? (!/^flashcards/.test(norm(r)) || /flashcard|imagen/.test(nT)) : /audio|video|escucha/.test(nT)));
    o.cierre = toList(["Se retoman las respuestas anotadas al inicio y se revisan con lo que se trabajó en la clase.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${o.pregunta_g}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Releé el texto del inicio y respondé: ${T.q}` : l).join("\n");
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => /^comprende los textos y usa las estructuras trabajadas|^produce de manera oral y escrita mensajes breves|^comprende textos orales y escritos breves|^utiliza el vocabulario y las estructuras trabajadas|^reconoce semejanzas y diferencias entre la lengua extranjera/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const temaR = raicesCoh(`${ctx.tema || ""} ${val("nombre")} ${nombreMateria(ctx.materia)}`);
    T.ob.filter(x => !objetivoCubierto(x, cr, temaR)).map(criterioDeObjetivo).filter(Boolean).forEach(c => { if (!cr.some(k => norm(k) === norm(c))) cr.push(sinPunto(c)); });
    o.criterios = toList([...new Set(cr)].slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) ? (rub ? fila : sinPunto(T.cr)) : l).filter(l => !dePlantilla(l.split("|")[0])).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugIng148", e, "aviso"); }
  return o;
}

function napSugeridosV149(materia, anio, pesos, max, anual){
  const R = napSugeridosV148(materia, anio, pesos, max, anual);
  try {
    /* las planificaciones de Inglés guardadas antes no tenían NAP sugeridos: se conservan así */
    if (materia === "ingles" && legado148(val("tema"))) return [];
    if (anual || materia !== "ingles" || !ing148()) return R;
    const T = ingTema148(), D = T && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    T.nap.forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Inglés */
const c148 = (x, y, w, h, f, b, L, o) => hisCaja(x, y, w, h, f, b, L, o || {fs:15, b1:1});
const t148 = (o, t) => ftT(400, 36, t, {a:"middle", fs:23, b:true}) + o;
const pie148 = (o, t) => ftSvg(o + ftT(400, 470, t, {a:"middle", fs:14, b:true, c:FT_SUAVE}) + ftT(40, 492, "Esquema de Lapacho.", {fs:12, c:FT_SUAVE}));
const fila148 = (P, y, h, flecha) => { let o = ""; const w = (760 - (P.length - 1) * 22) / P.length; P.forEach(([L, f, b], i) => { const x = 20 + i * (w + 22); o += c148(x, y, w, h, f, b, L); if (flecha && i < P.length - 1) o += ftFlecha(x + w + 2, y + h / 2, x + w + 20, y + h / 2, FT_TINTA, 2.5); }); return o; };
const eje148 = (y, x0, x1) => `<line x1="${x0}" y1="${y}" x2="${x1 - 14}" y2="${y}" stroke="${FT_TINTA}" stroke-width="3"/><path d="M${x1} ${y} l-16 -8 v16z" fill="${FT_TINTA}"/>`;
const FIG148 = [
  {id:"ing148-saludos", mat:"ingles", t:"Saludos formales e informales en inglés", k:/saludos|presentaciones/, svg:() => {
    let o = c148(30, 62, 360, 50, HIS_CLARO.azul, FT_AZUL, ["Formal: con docentes y adultos"], {fs:16, b:true}) + c148(410, 62, 360, 50, HIS_CLARO.verde, FT_VERDE, ["Informal: con amigos"], {fs:16, b:true});
    [["Good morning / Good afternoon", "Hi! / Hey!"], ["How are you?", "What's up? / How's it going?"], ["Nice to meet you.", "Nice to meet you too!"], ["My name is Sofía.", "I'm Sofi."], ["Goodbye. Have a nice day.", "Bye! / See you!"]].forEach(([a, b], i) => {
      const y = 126 + i * 58;
      o += c148(30, y, 360, 46, "#ffffff", FT_AZUL, [a], {fs:16}) + c148(410, y, 360, 46, "#ffffff", FT_VERDE, [b], {fs:16});
    });
    return pie148(t148(o, "Hello! ¿Formal o informal?"), "Good night se usa para despedirse a la noche, no para saludar."); }},
  {id:"ing148-tobe", mat:"ingles", t:"El verbo to be: afirmativo, negativo e interrogativo", k:/to be/, svg:() => {
    let o = "";
    const H = [["Persona", 30, 150], ["Afirmativo", 190, 180], ["Negativo", 380, 190], ["Pregunta", 580, 190]];
    H.forEach(([t, x, w]) => { o += c148(x, 60, w, 44, HIS_CLARO.azul, FT_AZUL, [t], {fs:16, b:true}); });
    [["I", "I am (I'm)", "I'm not", "Am I…?"], ["you / we / they", "are ('re)", "aren't", "Are you…?"], ["he / she / it", "is ('s)", "isn't", "Is she…?"]].forEach((r, i) => {
      const y = 116 + i * 78;
      r.forEach((t, j) => { o += c148(H[j][1], y, H[j][2], 66, j ? "#ffffff" : HIS_CLARO.gris, j ? FT_GRIS : FT_SUAVE, [t], {fs:17, b:!j}); });
    });
    o += c148(30, 358, 740, 70, HIS_CLARO.naranja, FT_NARANJA, ["En español decimos «tengo 12 años»; en inglés, «I am 12»:", "con to be se dicen la edad, el origen y cómo es alguien."], {fs:15});
    return pie148(t148(o, "To be: ser y estar"), "Las formas cortas (I'm, she's) son las más comunes al hablar."); }},
  {id:"ing148-lectura", mat:"ingles", t:"Estrategias de lectura: antes, durante y después de leer", k:/comprension de textos|lectura de textos/, svg:() => {
    let o = fila148([[["Antes de leer", "título, imágenes,", "formato, fuente:", "¿de qué tratará?"], HIS_CLARO.naranja, FT_NARANJA], [["Skimming", "lectura rápida para", "la idea general"], HIS_CLARO.azul, FT_AZUL], [["Scanning", "búsqueda de datos:", "números, nombres,", "fechas, lugares"], HIS_CLARO.verde, FT_VERDE], [["Después", "¿se cumplió lo", "anticipado? opinión", "y resumen"], HIS_CLARO.violeta, FT_VIOLETA]], 80, 150, true);
    o += c148(30, 270, 360, 150, "#ffffff", FT_SUAVE, ["Palabras transparentes", "(cognados)", "information → información", "planet → planeta", "important → importante"], {fs:15, b1:2});
    o += c148(410, 270, 360, 150, "#ffffff", FT_ROJO, ["Falsos amigos", "actually → en realidad", "(no «actualmente»)", "library → biblioteca", "(no «librería»)"], {fs:15, b1:1});
    return pie148(t148(o, "No hace falta entender todas las palabras"), "Primero la idea general; el diccionario, solo para las palabras clave."); }},
  {id:"ing148-produccion", mat:"ingles", t:"Escribir en inglés: planificar, escribir, revisar y presentar", k:/produccion oral y escrita|produccion escrita/, svg:() => {
    let o = fila148([[["1. Planificar", "¿para quién?", "¿para qué?", "ideas y modelo"], HIS_CLARO.naranja, FT_NARANJA], [["2. Borrador", "oraciones simples", "con el banco de", "expresiones"], HIS_CLARO.azul, FT_AZUL], [["3. Revisar", "lista de cotejo", "con un compañero"], HIS_CLARO.verde, FT_VERDE], [["4. Presentar", "versión final", "oral o escrita"], HIS_CLARO.violeta, FT_VIOLETA]], 80, 140, true);
    o += c148(30, 250, 740, 170, "#ffffff", FT_SUAVE, ["Lista de cotejo", "□ Empieza con mayúscula y termina con punto.", "□ Cada oración tiene sujeto y verbo (I live… / She likes…).", "□ El verbo concuerda con la persona (he likes, not he like).", "□ Usa las expresiones del modelo y alguna propia."], {fs:16, b1:1});
    return pie148(t148(o, "Escribir es reescribir"), "El error es parte del aprendizaje: el borrador se corrige, no se tacha."); }},
  {id:"ing148-frecuencia", mat:"ingles", t:"Presente simple y adverbios de frecuencia", k:/present simple|rutinas/, svg:() => {
    let o = eje148(170, 60, 760);
    [["always", 100], ["usually", 80], ["often", 60], ["sometimes", 40], ["hardly ever", 15], ["never", 0]].forEach(([w, p]) => {
      const x = 700 - p * 6;
      o += `<circle cx="${x}" cy="170" r="8" fill="${FT_AZUL}"/>` + ftT(x, 140, w, {a:"middle", fs:17, b:true}) + ftT(x, 204, p + " %", {a:"middle", fs:14, c:FT_SUAVE});
    });
    o += c148(30, 240, 360, 180, HIS_CLARO.azul, FT_AZUL, ["I / you / we / they", "I get up at 6:30.", "I always take the bus.", "Do you play volleyball?"], {fs:16, b1:1});
    o += c148(410, 240, 360, 180, HIS_CLARO.verde, FT_VERDE, ["he / she / it  → -s", "She gets up at 6:30.", "He never watches TV.", "Does she play volleyball?"], {fs:16, b1:1});
    return pie148(t148(o, "¿Cada cuánto?"), "El adverbio va antes del verbo, pero después de to be: She is always late."); }},
  {id:"ing148-pasado", mat:"ingles", t:"Pasado simple: verbos regulares e irregulares", k:/past simple|pasado/, svg:() => {
    let o = eje148(120, 40, 760) + `<circle cx="560" cy="120" r="9" fill="${FT_ROJO}"/>` + ftT(560, 96, "now", {a:"middle", fs:17, b:true, c:FT_ROJO});
    [["two days ago", 170], ["yesterday", 300], ["last night", 430]].forEach(([t, x]) => { o += `<circle cx="${x}" cy="120" r="7" fill="${FT_AZUL}"/>` + ftT(x, 156, t, {a:"middle", fs:15, c:FT_AZUL}); });
    o += c148(30, 200, 360, 220, HIS_CLARO.azul, FT_AZUL, ["Regulares: + -ed", "watch → watched", "play → played", "study → studied", "stop → stopped", "suena /t/, /d/ o /ɪd/"], {fs:16, b1:1});
    o += c148(410, 200, 360, 220, HIS_CLARO.naranja, FT_NARANJA, ["Irregulares: se aprenden", "go → went", "eat → ate", "have → had", "see → saw", "Did you go? — No, I didn't go."], {fs:16, b1:1});
    return pie148(t148(o, "¿Qué pasó?"), "En la pregunta y en la negación, did lleva el pasado: el verbo vuelve a su forma base."); }},
  {id:"ing148-gustos", mat:"ingles", t:"Gustos y preferencias: love, like, don't mind, don't like, hate", k:/gustos|preferencias/, svg:() => {
    let o = "";
    [["love", HIS_CLARO.verde, FT_VERDE, 1], ["like", HIS_CLARO.verde, FT_VERDE, 0.8], ["don't mind", HIS_CLARO.gris, FT_SUAVE, 0.6], ["don't like", HIS_CLARO.naranja, FT_NARANJA, 0.4], ["hate", HIS_CLARO.rojo, FT_ROJO, 0.25]].forEach(([w, f, b, p], i) => {
      const y = 66 + i * 56;
      o += c148(40, y, 180, 44, f, b, [w], {fs:18, b:true}) + `<rect x="240" y="${y + 8}" width="${Math.round(300 * p)}" height="28" rx="6" fill="${b}" opacity="0.75"/>`;
    });
    o += c148(560, 66, 210, 268, HIS_CLARO.azul, FT_AZUL, ["+ verbo con -ing", "I love cooking.", "She likes playing", "video games.", "They hate getting", "up early."], {fs:15, b1:1});
    o += c148(40, 356, 730, 70, "#ffffff", FT_SUAVE, ["Do you like watching series? — Yes, I do. / No, I don't.", "What's your favourite song?"], {fs:16});
    return pie148(t148(o, "¿Qué te gusta?"), "Después de love, like y hate, el verbo va con -ing."); }},
  {id:"ing148-dialogo", mat:"ingles", t:"Cómo se arma un diálogo: apertura, desarrollo y cierre", k:/dialogos|interaccion oral/, svg:() => {
    let o = fila148([[["Apertura", "Hi! / Excuse me.", "Good afternoon."], HIS_CLARO.azul, FT_AZUL], [["Desarrollo", "Can I have…, please?", "Anything else?", "How much is it?"], HIS_CLARO.verde, FT_VERDE], [["Cierre", "Here you are.", "Thank you! / Bye!"], HIS_CLARO.violeta, FT_VIOLETA]], 80, 150, true);
    o += c148(30, 260, 360, 160, HIS_CLARO.naranja, FT_NARANJA, ["Para pedir", "Can I have…?", "I'd like…, please.", "Could you…?"], {fs:16, b1:1});
    o += c148(410, 260, 360, 160, "#ffffff", FT_SUAVE, ["Para responder", "Sure! / Of course.", "Sorry, we haven't got…", "That's 12 dollars."], {fs:16, b1:1});
    return pie148(t148(o, "Una conversación tiene partes"), "Please y thank you hacen que un pedido sea cortés."); }},
  {id:"ing148-continuo", mat:"ingles", t:"Presente simple y presente continuo: rutina y ahora", k:/present continuous/, svg:() => {
    let o = c148(30, 62, 360, 230, HIS_CLARO.azul, FT_AZUL, ["Present simple", "rutinas y hábitos", "every day, usually", "", "The fans sing", "every Sunday."], {fs:16, b1:1});
    o += c148(410, 62, 360, 230, HIS_CLARO.verde, FT_VERDE, ["Present continuous", "lo que pasa ahora", "now, at the moment", "am / is / are + -ing", "The fans are singing", "right now!"], {fs:16, b1:1});
    o += c148(30, 312, 740, 110, HIS_CLARO.naranja, FT_NARANJA, ["Ortografía de -ing", "play → playing · write → writing · run → running", "Is it raining? — Yes, it is."], {fs:16, b1:1});
    return pie148(t148(o, "¿Siempre o ahora?"), "Verbos como like, want o know no suelen usarse en continuo."); }},
  {id:"ing148-pasadocont", mat:"ingles", t:"Pasado continuo y pasado simple: una acción interrumpida", k:/past continuous/, svg:() => {
    let o = eje148(170, 40, 760);
    o += `<rect x="140" y="152" width="440" height="36" rx="8" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="2"/>` + ftT(360, 176, "I was walking home… (en desarrollo)", {a:"middle", fs:16, c:FT_AZUL, b:true});
    o += `<line x1="430" y1="110" x2="430" y2="230" stroke="${FT_ROJO}" stroke-width="4"/>` + ftT(430, 96, "…when the lights went out", {a:"middle", fs:16, b:true, c:FT_ROJO}) + ftT(430, 254, "(interrumpe: pasado simple)", {a:"middle", fs:14, c:FT_ROJO});
    o += c148(30, 290, 360, 130, HIS_CLARO.azul, FT_AZUL, ["was / were + -ing", "I / he / she was playing", "we / you / they were playing"], {fs:16, b1:1});
    o += c148(410, 290, 360, 130, HIS_CLARO.verde, FT_VERDE, ["when y while", "While we were eating,", "the phone rang."], {fs:16, b1:1});
    return pie148(t148(o, "¿Qué estabas haciendo cuando…?"), "La acción larga va en pasado continuo; la corta, en pasado simple."); }},
  {id:"ing148-futuro", mat:"ingles", t:"Tres formas de hablar del futuro: going to, will y presente continuo", k:/futuro|future/, svg:() => {
    let o = fila148([[["going to", "planes e intenciones", "I'm going to start", "a channel."], HIS_CLARO.azul, FT_AZUL], [["will", "predicciones y", "decisiones del momento", "It will be fun."], HIS_CLARO.verde, FT_VERDE], [["present continuous", "arreglos con fecha", "I'm meeting my", "friends on Saturday."], HIS_CLARO.naranja, FT_NARANJA]], 70, 180);
    o += c148(30, 280, 740, 140, "#ffffff", FT_SUAVE, ["Marcadores de futuro", "tomorrow · next week · next year · in 2050 · on Saturday", "Negativo: I'm not going to… / It won't… / I'm not meeting…"], {fs:16, b1:1});
    return pie148(t148(o, "¿Plan, predicción o arreglo?"), "Will también sirve para prometer u ofrecer ayuda: I'll help you."); }},
  {id:"ing148-modales", mat:"ingles", t:"Verbos modales: can, must, mustn't, should, might", k:/modal/, svg:() => {
    let o = "";
    [["can / can't", "capacidad o permiso", "You can use your phone on the bus.", HIS_CLARO.verde, FT_VERDE], ["must", "obligación", "You must bring your ID.", HIS_CLARO.azul, FT_AZUL], ["mustn't", "prohibición", "You mustn't leave the group.", HIS_CLARO.rojo, FT_ROJO], ["should / shouldn't", "consejo", "You should take water.", HIS_CLARO.naranja, FT_NARANJA], ["might", "posibilidad", "It might rain.", HIS_CLARO.violeta, FT_VIOLETA]].forEach(([m, s, e, f, b], i) => {
      const y = 62 + i * 70;
      o += c148(30, y, 200, 58, f, b, [m], {fs:18, b:true}) + c148(245, y, 170, 58, "#ffffff", b, [s], {fs:15}) + ftT(435, y + 35, e, {fs:16, it:true});
    });
    o += ftT(400, 436, "modal + verbo sin to y sin -s: She can swim. (no «She cans to swim»)", {a:"middle", fs:15, c:FT_TINTA});
    return pie148(t148(o, "Poder, deber, convenir"), "Mustn't (prohibido) no es lo mismo que don't have to (no hace falta)."); }},
  {id:"ing148-escucha", mat:"ingles", t:"Estrategias de escucha: antes, durante y después", k:/comprension auditiva|escucha/, svg:() => {
    let o = fila148([[["Antes", "¿dónde?, ¿quiénes?", "¿qué palabras", "pueden aparecer?"], HIS_CLARO.naranja, FT_NARANJA], [["1.ª escucha", "idea general:", "¿de qué se habla?"], HIS_CLARO.azul, FT_AZUL], [["2.ª escucha", "datos puntuales:", "números, nombres,", "horarios"], HIS_CLARO.verde, FT_VERDE], [["Después", "comparar respuestas", "y volver a", "escuchar"], HIS_CLARO.violeta, FT_VIOLETA]], 80, 150, true);
    o += c148(30, 270, 740, 150, "#ffffff", FT_SUAVE, ["Pistas para escuchar mejor", "El tono y las pausas dicen mucho: no hace falta entender cada palabra.", "Los números y los nombres propios suelen ser la información clave.", "Fuera de la escuela: series con subtítulos en inglés, canciones con la letra."], {fs:15, b1:1});
    return pie148(t148(o, "Escuchar tiene estrategia"), "Se escucha más de una vez: cada vez con un propósito distinto."); }},
  {id:"ing148-argumento", mat:"ingles", t:"Párrafo argumentativo: opinión, razones, ejemplo y conclusión", k:/argumentativ/, svg:() => {
    let o = "";
    [["Opinión", "In my opinion, phones should not be banned.", HIS_CLARO.azul, FT_AZUL], ["Razón 1", "First, they are useful to search for information.", HIS_CLARO.verde, FT_VERDE], ["Razón 2", "Also, they help students organise their tasks.", HIS_CLARO.verde, FT_VERDE], ["Ejemplo", "For example, we use a dictionary app in class.", HIS_CLARO.naranja, FT_NARANJA], ["Conclusión", "To sum up, phones are a tool if we use them well.", HIS_CLARO.violeta, FT_VIOLETA]].forEach(([p, e, f, b], i) => {
      const y = 60 + i * 66;
      o += c148(30, y, 170, 54, f, b, [p], {fs:17, b:true}) + c148(215, y, 555, 54, "#ffffff", b, [e], {fs:16});
    });
    o += ftT(400, 418, "Para la otra postura: However, some people think that…", {a:"middle", fs:15, c:FT_SUAVE, it:true});
    return pie148(t148(o, "Una opinión se fundamenta"), "Los conectores ordenan las razones y guían al lector."); }},
  {id:"ing148-presentacion", mat:"ingles", t:"Presentación oral: apertura, desarrollo y cierre", k:/presentaciones orales/, svg:() => {
    let o = fila148([[["Apertura", "una pregunta, un dato", "o una imagen", "Did you know that…?"], HIS_CLARO.naranja, FT_NARANJA], [["Desarrollo", "tres ideas", "First of all… Next…", "Finally…"], HIS_CLARO.azul, FT_AZUL], [["Cierre", "resumen y propuesta", "To sum up…", "Any questions?"], HIS_CLARO.verde, FT_VERDE]], 80, 160, true);
    o += c148(30, 270, 740, 150, "#ffffff", FT_SUAVE, ["Para el debate", "I agree with… because…   ·   I don't agree, because…", "That's a good point, but…   ·   Can I add something?", "Se respeta el turno y se responde al argumento, no a la persona."], {fs:15, b1:1});
    return pie148(t148(o, "Hablar en público se prepara"), "Tarjetas con palabras clave, no el texto completo para leer."); }},
  {id:"ing148-email", mat:"ingles", t:"Correo formal: asunto, saludo, propósito, cuerpo y despedida", k:/correos formales|informes/, svg:() => {
    let o = `<rect x="30" y="58" width="470" height="370" rx="10" fill="#ffffff" stroke="${FT_AZUL}" stroke-width="2"/>`;
    [["Subject: Summer job application", 92, true], ["Dear Mr Pérez,", 140, false], ["I am writing to apply for the summer job", 184, false], ["at your computer shop.", 208, false], ["I am 18 and I have experience with", 252, false], ["computers and customer service.", 276, false], ["I look forward to hearing from you.", 320, false], ["Kind regards,", 366, false], ["Lucas Díaz", 394, true]].forEach(([t, y, b]) => { o += ftT(52, y, t, {fs:16, b}); });
    [["asunto", 92], ["saludo", 140], ["propósito", 196], ["cuerpo", 264], ["cierre", 320], ["despedida", 372]].forEach(([t, y]) => { o += ftFlecha(560, y - 5, 510, y - 5, FT_AZUL, 2) + ftT(570, y, t, {fs:16, b:true, c:FT_AZUL}); });
    o += c148(560, 396, 210, 46, HIS_CLARO.rojo, FT_ROJO, ["Informal: hey!!, u, pls,", "text me, See ya"], {fs:13});
    return pie148(t148(o, "Un correo formal tiene partes fijas"), "Sin abreviaturas, con mayúsculas y con oraciones completas."); }}
];

/* Inglés: las figuras del tema; nunca de otras materias */
function figurasTemaV149(){
  const L = figurasTemaV148();
  try {
    if (ing148()){
      const T = ingTema148();
      if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean);
      return L.filter(f => f.mat === "ingles");
    }
    return L.filter(f => !/^ing148-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
function initV148(){
  try {
    FIG148.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    if (!NAP_AREAS.le){
      const fu = ["NAP Lenguas Extranjeras, Educación Primaria y Secundaria (Res. CFE 181/12)", "https://www.educ.ar/recursos/132577/nap-lenguas-extranjeras-educacion-primaria-y-secundaria"];
      NAP_AREAS.le = {fcb:fu, fco:fu, cb1:NAP_LE_CB1_148, cb2:NAP_LE_CB2_148, co:NAP_LE_CO148};
    }
    if (!NAP_MATERIA.ingles) NAP_MATERIA.ingles = {a:"le"};
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV148", e, "aviso"); }
}
