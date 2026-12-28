/* ============================================================
   Versión 84: tus libros para citar (22/11/2026)
   Los libros de la Biblioteca, más dos nuevos, «para citarlos en trabajos y planificación».
   - Fichas más completas donde ahora se pudo leer más: Hewitt (índice por reconocimiento de caracteres), el libro de
     Kapelusz (era «Fisicoquímica. Nuevos desafíos», de Bazo y otros), Vygotsky y Ausubel (páginas exactas) y Wagensberg.
   - Dos libros nuevos de Historia y su enseñanza: Funes (historia reciente) y Guralnik, Silber y Moszkowicz Rubel (efemérides).
   - Para citar: en cada idea, «Copiar cita» (paráfrasis con autor, año y página, más la referencia) y «A la fundamentación».
     Cada ficha muestra la cita en el texto según APA 7.
   - Esquemas propios hechos a partir de los libros (Ausubel, Vygotsky, Driver, Kuhn, Bunge, Wagensberg, Funes, Hewitt):
     se suman a la planificación o se descargan como imagen, con la nota «Elaboración propia a partir de…».
   ============================================================ */
BIB_TIPOS.his = "Historia y su enseñanza";
function bibActualizar(id, c){ const L = BIB_LIBROS.find(x => x.id === id); if (L) Object.assign(L, c); return L; }
bibActualizar("hewitt", {
  arch:"Libro completo escaneado como imágenes (821 páginas). Leí con reconocimiento de caracteres las primeras 16 páginas: la cronología de la física y el índice.",
  lect:"Leí el índice completo y la cronología «Algunas fechas importantes en la historia de la Física».",
  ideas:[
    ["Cap. 1, «Acerca de la ciencia»: cómo se midieron el tamaño de la Tierra y de la Luna y la distancia al Sol, el método y la actitud científica, ciencia y tecnología.", "cap. 1, pp. 2-17"],
    ["Cap. 2: la primera ley de Newton contada desde Aristóteles, Copérnico y los planos inclinados de Galileo.", "cap. 2, pp. 22-36"],
    ["Caps. 3 a 5: movimiento rectilíneo y caída libre, segunda ley (fricción, masa y peso) y tercera ley.", "pp. 41-90"],
    ["Cap. 7, energía: energía mecánica, conservación, máquinas, eficiencia, energía para la vida y fuentes de energía.", "cap. 7, pp. 110-123"],
    ["Calor (caps. 15 a 18): temperatura, calor específico, dilatación, conducción, convección, radiación, cambios de fase y termodinámica.", "pp. 290-360"],
    ["Electricidad y magnetismo (caps. 22 a 25) y luz (caps. 26 a 31).", "pp. 410-618"],
    ["Al comienzo trae una cronología de la física, de Aristóteles a fines del siglo XX: sirve para una línea de tiempo de la historia de la ciencia.", "páginas preliminares"]],
  ojo:"Las páginas salen del índice escaneado: revisalas en el libro antes de citar."
});
bibActualizar("kapelusz", {
  t:"Fisicoquímica. Nuevos desafíos", a:"Raúl Bazo, Paula Briuolo, Hugo Labate y Sergio Silvestri",
  ref:"Bazo, R., Briuolo, P., Labate, H. y Silvestri, S. (2012). Fisicoquímica. Nuevos desafíos. Buenos Aires: Kapelusz.",
  arch:"Libro escolar escaneado (160 páginas). El archivo se llama «Fisicoquímica en la vida cotidiana», pero la portada dice «Fisicoquímica. Nuevos desafíos» (1.ª edición de 2012, 2.ª reimpresión de 2015).",
  lect:"Leí con reconocimiento de caracteres los créditos, «Cómo es este libro» y el índice.",
  porque:"Libro escolar argentino que arranca cada tema desde la vida cotidiana: pregunta disparadora, «La cocina de la ciencia», experiencias para observar y pensar, noticias CTS de la Argentina, redes conceptuales y proyectos.",
  ideas:[
    ["Cap. 1 (Silvestri): el conocimiento científico, los modelos del universo, ciencia y tecnología en la Argentina (un satélite hecho en el país).", "cap. 1"],
    ["Cap. 2 (Briuolo): propiedades de los materiales, modelo de partículas, estados de agregación, densidad y leyes de los gases.", "cap. 2"],
    ["Cap. 3 (Labate): sistemas materiales y cómo separar sus componentes.", "cap. 3, p. 54 y siguientes"],
    ["Cap. 4 (Silvestri): fuerzas como vectores, tercera ley, presión, campos magnético, gravitatorio y eléctrico. Abre con el mate tereré.", "cap. 4, pp. 61-84"],
    ["Cap. 6 (Bazo): la energía y los cambios; conducción y convección, conservación de la energía.", "cap. 6, pp. 102-116 (conducción y convección p. 108; conservación p. 114)"],
    ["Cap. 8 (Bazo): la corriente eléctrica; una pila con limones y los circuitos, y el costo de enfriar las bebidas.", "cap. 8, pp. 135-144"]],
  aula:["Abrí el tema con su pregunta disparadora o con «La cocina de la ciencia».", "Los proyectos de cierre (globo aerostático, composición de una bebida cola, uso racional de la electricidad) sirven como trabajo final de unidad."],
  ojo:"Tiene prohibida la fotocopia: tomá ideas y consignas citando el libro, sin copiar las páginas.",
  tags:"fisicoquimica materia materiales modelo de particulas estados de agregacion densidad gases boyle charles sistemas materiales separacion fuerza vectores presion campo magnetico gravitatorio cargas energia conduccion conveccion cambios quimicos corriente electrica circuito pila"
});
(() => { const L = BIB_LIBROS.find(x => x.id === "vygotsky"); if (!L) return;
  L.lect = "Leí el índice y los capítulos 1 y 6 (en esta edición, el 6 va de la p. 119 a la 158).";
  L.ideas = [
    L.ideas[0],
    ["Dos chicos con la misma edad mental (8 años) rinden distinto con ayuda: uno resuelve problemas pensados para 12 años y el otro no pasa de los de 9. Esa distancia es la zona de desarrollo próximo.", "cap. 6, p. 141"],
    ["El chico con una zona de desarrollo próximo más amplia rinde mejor en la escuela: medirla dice más que medir solo lo que ya hace solo.", "cap. 6, p. 141"],
    ["La enseñanza tiene que mirar hacia adelante: dar solo problemas que el chico resuelve sin ayuda es enseñar hacia su debilidad y no hacia su fortaleza.", "cap. 6, pp. 142-143"],
    L.ideas[3]];
})();
(() => { const L = BIB_LIBROS.find(x => x.id === "ausubel02"); if (!L) return;
  L.lect = "Leí el prólogo y el capítulo 1 completos, y busqué en el resto los conceptos clave (organizador previo, aprendizaje subordinado, asimilación obliteradora).";
  L.ideas = [
    L.ideas[0],
    ["El aprendizaje por recepción significativo es activo: el alumno busca qué sabe que se relacione, concilia lo nuevo con lo que ya sabe (parecidos, diferencias, contradicciones) y lo reformula con sus palabras.", "cap. 1, p. 32"],
    ["Lo nuevo se relaciona de tres maneras: subordinado (se ancla en una idea más general que ya tiene), de orden superior (una idea más general reúne varias que ya tenía) o combinatorio.", "cap. 1, p. 28"],
    L.ideas[1], L.ideas[2], L.ideas[3],
    ["El organizador previo se da antes del material: es más general, inclusivo y abstracto que lo que viene, y tiende el puente entre lo que el alumno sabe y lo que necesita saber.", "cap. 1, pp. 40-42"],
    ["Con el tiempo, lo aprendido se va confundiendo con su idea de anclaje (asimilación obliteradora): se pierden los detalles y queda la idea general.", "pp. 112-114"]];
})();
bibActualizar("wagensberg", {
  arch:"El PDF trae el índice y el capítulo 1 de Wagensberg (pp. 11-17). Lo que sigue son otros textos pegados en el mismo archivo: uno sobre las raíces del diseño, otro sobre la revolución industrial y otro sobre la industria en Colombia.",
  lect:"Leí el índice y el capítulo 1 completo.",
  ideas:[
    ["Desde Galileo, Descartes y Newton la física eligió objetos y leyes simples. Ese «amor por lo simple» explica su prestigio y sus límites.", "cap. 1, p. 11"],
    ["La ciencia avanza en círculos que no se cierran: el punto de llegada enriquece la definición de partida y empieza otra vuelta. Es una espiral, un círculo virtuoso.", "cap. 1, p. 13"],
    ["El conocimiento empieza con una inquietud que trae un estímulo (de otra persona, «blando», o de la propia perplejidad, «duro»), y se calma cuando logra formularse como pregunta.", "cap. 1, pp. 15-17"],
    ["La ciencia no descubre leyes ya escritas: las propone, y la naturaleza «se deja» o no. Toda búsqueda está condicionada por lo que se espera encontrar.", "cap. 1, p. 16"],
    ["El cambio, la adaptación y la autoorganización son claves para entender lo complejo; hay un azar que es ignorancia y otro absoluto.", "caps. 2 y 3, pp. 21-70 (según el índice)"],
    ["Ver, mirar, observar, experimentar y simular son maneras distintas de conocer.", "cap. 5, p. 89 (según el índice)"]],
  aula:["Para abrir una unidad: un fenómeno que inquiete (estímulo «duro») y tiempo para que el curso lo convierta en pregunta.", "Para 5.º y 6.º: debate sobre si todo se puede predecir (el clima, una moneda, un péndulo doble).", "La distinción entre observar, experimentar y simular sirve para justificar el uso de simuladores como PhET."],
  ojo:"El PDF solo trae el capítulo 1 del libro; los textos que siguen no son de Wagensberg y no hay que citarlos como parte del libro.",
  tags:"complejidad azar caos determinismo simulacion simulador observacion experimento pregunta curiosidad inquietud conocimiento cientifico ciencia y arte"
});
const BIB_NUEVOS = [
  {id:"funes", tipo:"his", t:"La enseñanza de la historia reciente/presente", a:"Alicia Graciela Funes (Universidad Nacional del Comahue)",
    ref:"Funes, A. G. (s. f.). La enseñanza de la historia reciente/presente [artículo]. Universidad Nacional del Comahue.",
    arch:"Artículo completo (9 páginas), sin los datos de la revista donde se publicó.", lect:"Leí el artículo completo.",
    porque:"Investigación con profesores y estudiantes de secundaria de Neuquén (2002-2005) sobre cómo se enseña lo reciente. Sirve para fundamentar por qué y cómo dar historia reciente.",
    ideas:[
      ["Enseñar el pasado reciente necesita las herramientas del oficio del historiador, para llegar a verdades «controversiales, provisorias e históricamente condicionadas»; no alcanza con la opinión.", "apartado «Por qué investigar la enseñanza de la historia reciente»"],
      ["Las luchas por el pasado son luchas por el presente: por eso la historia reciente es un lugar de disputa, con dimensiones éticas y políticas.", "apartado «Algunos resultados»"],
      ["A los estudiantes la historia reciente les resulta atractiva por su relación con la actualidad, la variedad de fuentes y la presencia de los medios.", "apartado «Algunos resultados»"],
      ["Muchas veces lo reciente queda como motivación inicial o como efeméride, y no se enseña como contenido con la profundidad de otros períodos.", "apartado «Algunos resultados»"],
      ["Los docentes vinculan lo reciente con el tiempo de cuatro maneras: relación presente-pasado, actualidad-realidad, emergencia del presente y coyunturización.", "apartado «Algunos resultados»"],
      ["Riesgo: cuando el presente pesa demasiado, cuesta argumentar en términos históricos; se parte de la opinión y se llega a la opinión.", "apartado «Algunos resultados»"],
      ["El saber del profesor de historia junta tres tipos: los académicos (disciplinares y didácticos), los de la experiencia y las rutinas o guiones de acción.", "apartado «Qué y cómo investigamos»"]],
    aula:["Partí de un hecho actual, pero llevá la clase a fuentes y argumentos históricos: que no termine en la opinión.", "Contrastá visiones con fuentes de distintas posiciones: diarios, entrevistas, documentos.", "Usá entrevistas a familiares como fuente, con las preguntas preparadas en clase."],
    ojo:"Es de mediados de los 2000 y toma posición sobre los años 90 y la crisis de 2001. Citá sus ideas sobre la enseñanza; para los hechos, usá las fichas de cada tema.",
    tags:"historia reciente historia del presente memoria ensenanza de la historia dictadura 2001 crisis democracia fuentes entrevistas actualidad",
    anios:["10", "11", "12"]},
  {id:"efemerides", tipo:"his", t:"Efemérides: ¿rutina o desafío? (capítulo 1)", a:"Alba Guralnik, Eduardo Silber y Ana Moszkowicz Rubel",
    ref:"Guralnik, A., Silber, E. y Moszkowicz Rubel, A. (s. f.). Efemérides: ¿rutina o desafío? Obras de teatro, guiones y recursos para actos escolares. Buenos Aires: Novedades Educativas.",
    arch:"Solo el capítulo 1, «Algunas premisas de trabajo» (pp. 17-24), escaneado. No figura el año de edición.", lect:"Leí el capítulo completo con reconocimiento de caracteres.",
    porque:"Propone que los actos patrios sigan, pero como proyecto de enseñanza con los enfoques actuales de las Ciencias Sociales, y no como una rutina de «héroes» y estampas.",
    ideas:[
      ["Los actos deberían trabajar procesos, actores sociales diversos (no solo los «héroes», también los invisibilizados), la multicausalidad y las dimensiones política, económica, social y cultural.", "cap. 1, p. 17"],
      ["Una dramatización mal pensada enseña otra cosa: si los chicos «hacen de» esclavos vendiendo empanadas con pregones, construyen el concepto de vendedor ambulante, no el de esclavitud.", "cap. 1, p. 19"],
      ["El acto puede ser un proyecto entre áreas: Ciencias Sociales, Lengua, Plástica, Música, Expresión corporal y Teatro, cada una con sus contenidos.", "cap. 1, p. 20"],
      ["Un hilo conductor para todas las efemérides del año evita que aparezcan desconectadas y ayuda a ver causas, cambios y permanencias; la vida cotidiana es una buena puerta de entrada.", "cap. 1, pp. 21-22"],
      ["Preparar el acto no es perder tiempo si se seleccionan contenidos, se articulan entre años sin repetirlos y los ensayos se usan para discutir lo que se dice.", "cap. 1, pp. 22-23"],
      ["Mostrar a las figuras históricas con virtudes, defectos y contradicciones permite trabajar valores (justicia, libertad, solidaridad) comparando aquella época con la actual.", "cap. 1, pp. 23-24"]],
    aula:["Elegí con el equipo un hilo conductor anual (el trabajo, la vida cotidiana) y armá cada acto desde ahí.", "Revisá el guion con las preguntas de la p. 21: ¿aparecen las personas comunes? ¿se muestran conflictos o hechos encadenados como si fueran naturales?", "Convertí los ensayos en clase: que discutan y reescriban el texto que van a decir."],
    ojo:"Está pensado sobre todo para la primaria; en la secundaria sirve para los actos y para proyectos entre materias.",
    tags:"efemerides actos escolares acto patrio acto escolar dramatizacion teatro proyecto institucional interdisciplinario ciencias sociales",
    anios:[]}
];
BIB_LIBROS.push(...BIB_NUEVOS);
HIS_LIBROS.push(...BIB_NUEVOS);
/* Los nuevos, en las fichas de Historia que corresponden */
(() => {
  const add = (tid, f) => { const T = HIS_TEMAS.find(x => x.id === tid); if (T && !T.fuentes.some(x => x[0] === f[0])) T.fuentes.push(f); };
  ["reciente", "democracia", "dictadura", "malvinas"].forEach(t => add(t, ["funes", "para enseñarlo: todo el artículo"]));
  ["mayo", "indep"].forEach(t => add(t, ["efemerides", "para el acto: cap. 1, pp. 17-24"]));
  const T = {id:"efem", t:"Efemérides y actos escolares", per:"calendario escolar",
    k:/efemerides|actos? (escolar|patrio)|acto del|calendario escolar|fechas patrias/,
    sint:[["Los actos patrios pueden seguir, pero resignificados: con procesos, actores sociales diversos y no solo «héroes», multicausalidad y las dimensiones política, económica, social y cultural.", "efemerides", "cap. 1, p. 17"],
      ["Lo que se dramatiza tiene que ser coherente con lo que se enseña: una escena pintoresca puede dejar un concepto equivocado.", "efemerides", "cap. 1, p. 19"],
      ["Un hilo conductor anual une las efemérides y ayuda a ver causas, cambios y permanencias; la vida cotidiana es una buena puerta de entrada.", "efemerides", "cap. 1, pp. 21-22"],
      ["El acto puede ser un proyecto institucional entre áreas, y los ensayos, tiempo de enseñanza.", "efemerides", "cap. 1, pp. 20-23"]],
    conceptos:["actores sociales", "multicausalidad", "cambios y permanencias", "hilo conductor", "proyecto institucional"],
    fechas:[["24/3", "Memoria por la Verdad y la Justicia"], ["2/4", "Veteranos y Caídos en Malvinas"], ["25/5", "Revolución de Mayo"], ["20/6", "Día de la Bandera"], ["9/7", "Independencia"], ["17/8", "San Martín"], ["12/10", "Respeto a la Diversidad Cultural"], ["20/11", "Soberanía Nacional"]],
    preg:["¿Qué queremos que aprendan con este acto, además de recordar la fecha?", "¿Quiénes aparecen en el guion y quiénes faltan?", "¿Qué tiene que ver esta fecha con nuestra vida de hoy?"],
    act:["Elegir con el equipo un hilo conductor anual para los actos y armar el calendario.", "Revisar el guion del acto con las preguntas de Gojman y Segal antes de ensayar.", "Proyecto entre áreas: Historia investiga, Lengua adapta el texto teatral, Música y Plástica preparan el resto."],
    fuentes:[["efemerides", "cap. 1, pp. 17-24"]]};
  HIS_TEMAS.push(T);
  FIG_TEMA.push({id:"h-efem", t:"Línea de tiempo: Efemérides del calendario escolar", k:T.k, his:"efem", svg:() => hisLinea(T)});
})();

/* ---------- Citas (APA 7) ---------- */
function bibAnio(L){ const m = /\((\d{4}[a-z]?|s\. f\.)\)/.exec(L.ref || ""); return `${L.o ? L.o + "/" : ""}${m ? m[1] : "s. f."}`; }
function bibAutores(L){
  if (L.cita) return L.cita;
  const r = String(L.ref || ""), antes = r.split(/\s\((?:\d{4}|s\. f\.)/)[0];
  const ap = [...antes.matchAll(/([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñü'-]+(?:[ -][A-ZÁÉÍÓÚÑ][a-záéíóúñü'-]+)?), (?:[A-ZÁÉÍÓÚÑ]\.\s?)+/g)].map(m => m[1]);
  if (!ap.length) return antes.replace(/\s*\(coord\.\)/, "").trim() || L.a || L.t;
  if (/y otros|et al/.test(antes) || ap.length >= 3) return `${ap[0]} et al.`;
  return ap.length === 2 ? `${ap[0]} y ${ap[1]}` : ap[0];
}
function bibPag(s){ const m = /(?:^|[\s,(])(pp?\.\s?\d+(?:-\d+)?)/.exec(String(s || "")); if (m) return m[1].replace(/\s+/, " ");
  /* Sin página, alcanza con el capítulo o la sección */
  const c = /^(?:cap\. \d+|\d\.\d)/.exec(String(s || "")); return c ? c[0].replace(/^(?=\d)/, "sección ") : ""; }
function bibCita(L, pag){ return `(${bibAutores(L)}, ${bibAnio(L)}${pag ? ", " + pag : ""})`; }
function bibCitaNarr(L){ return `${bibAutores(L)} (${bibAnio(L)})`; }
function bibIdeaCita(L, i){ const [t, g] = bbmIdea(L, i), p = bibPag(g); return `${t.replace(/\.$/, "")} ${bibCita(L, p)}.`; }
function copiarTexto(t, ok){ try { navigator.clipboard.writeText(t).then(() => toast(ok), () => toast("No pude copiar en este navegador. Mantené apretado el texto para copiarlo.")); } catch (e) { logSilencioso(e); toast("No pude copiar en este navegador."); } }

/* ---------- Esquemas propios a partir de los libros ---------- */
function bEsqPie(s){ return ftT(30, 490, s, {fs:13, c:FT_SUAVE}); }
function bCiclo(cx, cy, r, nodos, o){
  const n = nodos.length, w = (o && o.w) || 180, h = (o && o.h) || 56, P = nodos.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * 1.25 * Math.cos(a), cy + r * Math.sin(a)]; });
  let s = "";
  P.forEach(([x, y], i) => { const [x2, y2] = P[(i + 1) % n], dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy);
    const tb = Math.min(dx ? (w / 2) / Math.abs(dx) : 9, dy ? (h / 2) / Math.abs(dy) : 9), m = 6 / d;
    const a = tb + m, b = 1 - tb - m;
    if ((b - a) * d > 16) s += ftFlecha(+(x + dx * a).toFixed(1), +(y + dy * a).toFixed(1), +(x + dx * b).toFixed(1), +(y + dy * b).toFixed(1), FT_GRIS, 3); });
  P.forEach(([x, y], i) => { const c = HIS_COL[i % HIS_COL.length], f = [HIS_CLARO.azul, HIS_CLARO.verde, HIS_CLARO.naranja, HIS_CLARO.violeta, HIS_CLARO.rojo][i % 5]; s += hisCaja(x - w / 2, y - h / 2, w, h, f, c, hisWrap(nodos[i], (o && o.wrap) || 22), {fs:(o && o.fs) || 15}); });
  return s;
}
const BIB_ESQ = [
  {id:"b-aus-dim", bib:"ausubel78", pag:"pp. 36-37", t:"Dos dimensiones del aprendizaje: recepción o descubrimiento, memorístico o significativo",
    k:/aprendizaje significativo|ausubel|organizador previo|aprendizaje por (recepcion|descubrimiento)|teorias? del aprendizaje/, svg:() => {
    let o = ftT(400, 40, "Dos dimensiones independientes del aprendizaje", {a:"middle", fs:22, b:true});
    o += `<line x1="140" y1="420" x2="752" y2="420" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M768 420 l-16 -8 v16z" fill="${FT_TINTA}"/><line x1="140" y1="420" x2="140" y2="86" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M140 70 l-8 16 h16z" fill="${FT_TINTA}"/>`;
    o += ftT(150, 448, "Por recepción", {fs:16, b:true}) + ftT(760, 448, "Por descubrimiento", {a:"end", fs:16, b:true});
    o += ftT(128, 96, "Significativo", {a:"end", fs:15, b:true, c:FT_VERDE}) + ftT(128, 412, "Memorístico", {a:"end", fs:15, b:true, c:FT_ROJO});
    o += hisCaja(170, 100, 260, 100, HIS_CLARO.verde, FT_VERDE, hisWrap("Explicación del docente que se apoya en lo que el curso ya sabe", 28), {fs:15});
    o += hisCaja(470, 100, 260, 100, HIS_CLARO.verde, FT_VERDE, hisWrap("Indagación: el curso formula su conjetura y la pone a prueba", 28), {fs:15});
    o += hisCaja(170, 300, 260, 100, HIS_CLARO.rojo, FT_ROJO, hisWrap("Repetir la fórmula de memoria sin saber qué significa", 28), {fs:15});
    o += hisCaja(470, 300, 260, 100, HIS_CLARO.rojo, FT_ROJO, hisWrap("Seguir la receta del laboratorio sin saber para qué", 28), {fs:15});
    o += hisTxtLineas(450, 240, ["Recibir una explicación no obliga a aprender de memoria,", "y descubrir no garantiza que se aprenda con significado."], {a:"middle", fs:15, lh:21, c:FT_SUAVE});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de Ausubel (1978, pp. 36-37). Los ejemplos son de Lapacho.")); }},
  {id:"b-aus-cond", bib:"ausubel02", pag:"pp. 28-42", t:"Aprendizaje significativo: condiciones, tipos y organizador previo",
    k:/aprendizaje significativo|ausubel|organizador previo|teorias? del aprendizaje/, svg:() => {
    let o = ftT(400, 36, "Aprendizaje significativo (Ausubel)", {a:"middle", fs:22, b:true});
    [["Material potencialmente|significativo", "se puede relacionar con lo que sabe"], ["Ideas de anclaje", "conocimientos previos pertinentes"], ["Disposición del alumno", "a relacionar, no a repetir"]].forEach(([a, b], i) => { const hs = a.split("|"); o += hisCaja(25 + i * 260, 58, 230, 86, HIS_CLARO.azul, FT_AZUL, [...hs, ...hisWrap(b, 28)], {fs:15, b1:hs.length}); });
    o += ftFlecha(140, 148, 330, 196, FT_GRIS, 3) + ftFlecha(400, 148, 400, 194, FT_GRIS, 3) + ftFlecha(660, 148, 470, 196, FT_GRIS, 3);
    o += hisCaja(250, 200, 300, 56, HIS_CLARO.verde, FT_VERDE, ["Aprendizaje significativo"], {fs:19, b:true});
    o += ftT(400, 290, "Lo nuevo se relaciona con lo que ya sabe de tres maneras:", {a:"middle", fs:15, c:FT_SUAVE});
    [["Subordinado", "se ancla en una idea más general"], ["De orden superior", "una idea nueva reúne varias"], ["Combinatorio", "se relaciona con un fondo amplio"]].forEach(([a, b], i) => { o += hisCaja(25 + i * 260, 304, 230, 74, HIS_CLARO.naranja, FT_NARANJA, [a, ...hisWrap(b, 30)], {fs:15, b1:1}); });
    o += hisTxtLineas(400, 410, ["Organizador previo: un texto o esquema breve, más general que el tema,", "que se da antes para tender el puente entre lo que sabe y lo nuevo."], {a:"middle", fs:15, lh:21});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de Ausubel (2002, pp. 28-42).")); }},
  {id:"b-vyg-zdp", bib:"vygotsky", pag:"pp. 141-142", t:"Zona de desarrollo próximo, con el ejemplo de Vygotsky",
    k:/vygotsky|vigotsky|zona de desarrollo|andamiaje|sociocultural|teorias? del aprendizaje/, svg:() => {
    let o = ftT(400, 36, "Zona de desarrollo próximo (Vygotsky)", {a:"middle", fs:22, b:true});
    o += `<circle cx="200" cy="282" r="175" fill="#f4f5f4" stroke="${FT_GRIS}" stroke-width="2"/><circle cx="200" cy="282" r="120" fill="${HIS_CLARO.verde}" stroke="${FT_VERDE}" stroke-width="2.5"/><circle cx="200" cy="282" r="50" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="2.5"/>`;
    o += hisTxtLineas(200, 278, ["Lo que", "hace solo"], {a:"middle", fs:15, lh:19, b:true}) + hisTxtLineas(200, 190, ["Con ayuda:", "zona de desarrollo", "próximo"], {a:"middle", fs:14, lh:17, b:true, c:FT_VERDE}) + hisTxtLineas(200, 135, ["Todavía no"], {a:"middle", fs:14, c:FT_SUAVE});
    o += ftT(420, 96, "Ejemplo del libro: dos chicos de 8 años", {fs:15, b:true}) + ftT(420, 118, "de edad mental, con una pequeña ayuda", {fs:15});
    const x0 = 430, u = 42, ej = v => x0 + (v - 6) * u;
    for (let v = 6; v <= 13; v++){ o += `<line x1="${ej(v)}" y1="150" x2="${ej(v)}" y2="330" stroke="#e1e5e3" stroke-width="1"/>` + ftT(ej(v), 352, String(v), {a:"middle", fs:14, c:FT_SUAVE}); }
    o += ftT(ej(9.5), 376, "edad de los problemas que resuelve (años)", {a:"middle", fs:13, c:FT_SUAVE});
    [[12, "Chico A", 175], [9, "Chico B", 265]].forEach(([fin, n, y]) => {
      o += ftT(ej(6), y - 12, n, {fs:15, b:true}) + `<rect x="${ej(6)}" y="${y}" width="${ej(8) - ej(6)}" height="34" fill="${FT_AZUL}"/><rect x="${ej(8)}" y="${y}" width="${ej(fin) - ej(8)}" height="34" fill="${HIS_CLARO.verde}" stroke="${FT_VERDE}" stroke-width="2"/>`;
      const lab = `ZDP: ${fin - 8} ${fin - 8 === 1 ? "año" : "años"}`;
      o += fin - 8 >= 2 ? ftT((ej(8) + ej(fin)) / 2, y + 23, lab, {a:"middle", fs:14, b:true, c:FT_VERDE}) : ftT(ej(fin) + 8, y + 23, lab, {fs:14, b:true, c:FT_VERDE});
    });
    o += hisTxtLineas(420, 404, ["Solos, los dos llegan a 8 (azul).", "Con ayuda, uno llega a 12 y el otro a 9.", "Enseñar es trabajar en esa zona."], {fs:15, lh:21});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de Vygotsky (1995, pp. 141-142).")); }},
  {id:"b-drv-cc", bib:"driver", pag:"pp. 156-163", t:"Cambio conceptual: de la idea previa a la idea científica",
    k:/ideas previas|concepciones alternativas|cambio conceptual|conflicto cognitivo|teorias? del aprendizaje/, svg:() => {
    let o = ftT(400, 40, "Del conocimiento previo a la idea científica", {a:"middle", fs:22, b:true});
    const B = [["Idea previa", "sale de la experiencia diaria y es estable"], ["Insatisfacción", "la predicción falla y se discute por qué"], ["Idea nueva", "inteligible, plausible y provechosa"], ["Usarla en otro|contexto", "días después, para que no vuelva la previa"]];
    B.forEach(([a, b], i) => { const hs = a.split("|"); o += hisCaja(18 + i * 196, 120, 176, 140, [HIS_CLARO.naranja, HIS_CLARO.rojo, HIS_CLARO.verde, HIS_CLARO.azul][i], [FT_NARANJA, FT_ROJO, FT_VERDE, FT_AZUL][i], [...hs, "", ...hisWrap(b, 20)], {fs:15, b1:hs.length}); if (i < 3) o += ftFlecha(196 + i * 196, 190, 212 + i * 196, 190, FT_TINTA, 3); });
    o += hisCaja(120, 300, 560, 64, HIS_CLARO.gris, FT_SUAVE, ["Estrategia: predecir, observar y explicar,", "con discusión entre compañeros"], {fs:16});
    o += hisTxtLineas(400, 410, ["El conflicto solo no alcanza: hace falta discusión", "para que la idea nueva resulte inteligible, plausible y provechosa (Hewson)."], {a:"middle", fs:15, lh:21, c:FT_SUAVE});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de Driver, Guesne y Tiberghien (1992, pp. 156-163).")); }},
  {id:"b-kuhn", bib:"kuhn", pag:"", nota:"Nota. Elaboración propia a partir de un ensayo sobre Kuhn (1971). En un trabajo, citá el libro si lo leíste.", t:"El ciclo de la ciencia según Kuhn: ciencia normal, crisis y revolución",
    k:/\bkuhn|paradigma|revoluci(on|ones) cientificas?|historia de la ciencia|epistemolog|naturaleza de la ciencia/, svg:() => {
    let o = ftT(400, 34, "Cómo cambia la ciencia según Kuhn", {a:"middle", fs:22, b:true});
    o += bCiclo(400, 270, 165, ["Ciencia normal: un paradigma, resolver enigmas", "Aparecen anomalías", "Crisis: el paradigma no alcanza", "Revolución científica", "Nuevo paradigma"], {w:190, h:62, wrap:22});
    o += hisTxtLineas(400, 262, ["Ejemplos: de Ptolomeo", "a Copérnico; de Newton", "a Einstein"], {a:"middle", fs:14, lh:19, c:FT_SUAVE});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de un ensayo sobre el libro. En un trabajo, citá el libro: Kuhn (1971).")); }},
  {id:"b-bunge", bib:"bunge", pag:"cap. 1", t:"El ciclo de la investigación científica según Bunge",
    k:/metodo cientifico|investigacion cientifica|\bbunge|indagacion|naturaleza de la ciencia|epistemolog/, svg:() => {
    let o = ftT(400, 34, "El ciclo de la investigación (Bunge)", {a:"middle", fs:22, b:true});
    const F1 = ["Problema bien planteado", "Conjetura contrastable", "Deducir consecuencias", "Diseñar cómo probarlas"], F2 = ["Contrastar", "Evaluar", "Nuevos problemas"];
    const cF = [HIS_CLARO.azul, HIS_CLARO.verde, HIS_CLARO.naranja, HIS_CLARO.violeta], bF = [FT_AZUL, FT_VERDE, FT_NARANJA, FT_VIOLETA];
    F1.forEach((t, i) => { o += hisCaja(20 + i * 195, 90, 175, 70, cF[i], bF[i], hisWrap(t, 18), {fs:15}); if (i < 3) o += ftFlecha(197 + i * 195, 125, 213 + i * 195, 125, FT_TINTA, 3); });
    o += ftFlecha(692, 162, 692, 240, FT_TINTA, 3);
    F2.forEach((t, i) => { const x = 605 - i * 195; o += hisCaja(x, 244, 175, 70, [HIS_CLARO.rojo, HIS_CLARO.gris, HIS_CLARO.azul][i], [FT_ROJO, FT_SUAVE, FT_AZUL][i], hisWrap(t, 18), {fs:15}); if (i < 2) o += ftFlecha(x - 2, 279, x - 18, 279, FT_TINTA, 3); });
    o += `<path d="M215 279 C110 279 108 210 108 166" fill="none" stroke="${FT_VERDE}" stroke-width="3" stroke-dasharray="7 6"/><path d="M108 160 l-8 16 h16z" fill="${FT_VERDE}"/>`;
    o += hisTxtLineas(400, 375, ["La investigación siempre parte de lo que ya se sabe y termina", "abriendo nuevos problemas. No es una receta de cinco pasos."], {a:"middle", fs:16, lh:23});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de Bunge (1969, cap. 1, apartado 1.2).")); }},
  {id:"b-wag", bib:"wagensberg", pag:"pp. 13-17", t:"Cómo empieza el conocimiento: de la inquietud a la pregunta (Wagensberg)",
    k:/wagensberg|complejidad|conocimiento cientifico|construccion del conocimiento|curiosidad/, svg:() => {
    let o = ftT(400, 40, "De la inquietud a la pregunta (Wagensberg)", {a:"middle", fs:22, b:true});
    const B = [["Estímulo", "«blando»: de otra persona; «duro»: la propia perplejidad"], ["Inquietud", "algo que no sabemos nombrar"], ["Pregunta", "la inquietud se calma al formularla"], ["Respuesta|provisional", "y nuevas inquietudes"]];
    B.forEach(([a, b], i) => { const hs = a.split("|"); o += hisCaja(18 + i * 196, 110, 176, 130, [HIS_CLARO.gris, HIS_CLARO.naranja, HIS_CLARO.verde, HIS_CLARO.azul][i], [FT_SUAVE, FT_NARANJA, FT_VERDE, FT_AZUL][i], [...hs, "", ...hisWrap(b, 20)], {fs:15, b1:hs.length}); if (i < 3) o += ftFlecha(196 + i * 196, 175, 212 + i * 196, 175, FT_TINTA, 3); });
    o += `<path d="M694 244 C694 330 300 330 300 250" fill="none" stroke="${FT_VERDE}" stroke-width="3" stroke-dasharray="7 6"/><path d="M300 244 l-8 16 h16z" fill="${FT_VERDE}"/>`;
    o += ftT(497, 334, "círculo virtuoso: la espiral no se cierra", {a:"middle", fs:15, b:true, c:FT_VERDE});
    o += hisTxtLineas(400, 400, ["Crear es traducir inquietudes en problemas.", "Para la clase: dar tiempo a que la inquietud se vuelva pregunta."], {a:"middle", fs:15, lh:21});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de Wagensberg (2003, pp. 13-17).")); }},
  {id:"b-funes", bib:"funes", pag:"", t:"Historia reciente en el aula: cuatro maneras de relacionarla con el tiempo (Funes)",
    k:/historia reciente|historia del presente|ensenanza de la historia|memoria,? verdad/, svg:() => {
    let o = ftT(400, 36, "La historia reciente en el aula (Funes)", {a:"middle", fs:22, b:true});
    const A = [[30, 62, "Presente y pasado", "comparar hechos de hoy con los del pasado"], [450, 62, "Actualidad y realidad", "lo que los chicos viven: el trabajo, la crisis"], [30, 290, "Emergencia del presente", "la vida cotidiana para entender lo abstracto"], [450, 290, "Coyunturización", "arrancar de una noticia de esta semana"]];
    A.forEach(([x, y]) => { o += `<line x1="400" y1="232" x2="${x + 160}" y2="${y + 50}" stroke="${FT_GRIS}" stroke-width="2"/>`; });
    A.forEach(([x, y, a, b]) => { o += hisCaja(x, y, 320, 100, HIS_CLARO.azul, FT_AZUL, [a, ...hisWrap(b, 36)], {fs:15, b1:1}); });
    o += hisCaja(285, 200, 230, 64, HIS_CLARO.verde, FT_VERDE, ["Historia reciente", "en la clase"], {fs:17, b:true});
    o += ftT(400, 428, "Riesgo: partir de la opinión y llegar a la opinión.", {a:"middle", fs:16, b:true, c:FT_ROJO}) + ftT(400, 452, "Hacen falta fuentes y argumentos históricos.", {a:"middle", fs:15});
    return ftSvg(o + bEsqPie("Elaboración propia a partir de Funes (s. f.), apartado «Algunos resultados».")); }},
  {id:"b-hew-hist", bib:"hewitt", pag:"cronología inicial", t:"Línea de tiempo: historia de la física, de Copérnico a Rutherford",
    k:/historia de la (fisica|ciencia)|grandes fisicos|cientificos famosos|naturaleza de la ciencia/, svg:() => hisLinea({t:"Historia de la física", per:"Fechas de la cronología de Hewitt", fechas:[["1543", "Copérnico: sistema heliocéntrico"], ["1609", "Galileo usa el telescopio"], ["1687", "Newton publica los Principia"], ["1831", "Faraday: inducción electromagnética"], ["1865", "Maxwell: la luz es electromagnética"], ["1895", "Röntgen descubre los rayos X"], ["1905", "Einstein: relatividad especial"], ["1911", "Rutherford: el núcleo atómico"]]})}
];
BIB_ESQ.forEach(e => FIG_TEMA.push(e));
const bibEsqDe = id => BIB_ESQ.filter(e => e.bib === id);
function bibEsqNota(e){ if (e.nota) return e.nota; const L = bibPorId(e.bib); return `Nota. Elaboración propia a partir de ${L ? bibCitaNarr(L).replace(/\)$/, e.pag ? `, ${e.pag})` : ")") : "la bibliografía"}.`; }
async function bibEsqPng(id){
  const e = FIG_TEMA.find(x => x.id === id); if (!e) return;
  try {
    const img = new Image(); img.src = svgSrc(e.svg()); await img.decode();
    const c = document.createElement("canvas"); c.width = 1600; c.height = 1000; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, 1600, 1000); g.drawImage(img, 0, 0, 1600, 1000);
    const b = await new Promise(r => c.toBlob(r, "image/png")); const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "lapacho-" + id + ".png"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast("Imagen descargada. Al pie del trabajo, poné la nota que dice de qué libro sale.");
  } catch (er) { logSilencioso(er); toast("No pude armar la imagen en este navegador."); }
}
function htmlBibEsq(e){
  const ya = ftYaEsta(e);
  return `<li class="ft-it bib-esq"><img src="${svgSrc(e.svg())}" alt="" width="160" height="100" loading="lazy"><span class="ft-t">${esc(e.t)}</span><small class="bib-d">${esc(bibEsqNota(e))}</small>
    <span class="bib-esq-b">${ya ? `<span class="ft-ya">Agregado</span>` : `<button type="button" class="btn btn-sm" data-ftadd="${esc(e.id)}" aria-label="Agregar a la planificación: ${esc(e.t)}">A la planificación</button>`}<button type="button" class="btn btn-sm" data-bib-png="${esc(e.id)}" aria-label="Descargar como imagen: ${esc(e.t)}">Descargar imagen</button><button type="button" class="linkbtn" data-bib-fnota="${esc(e.id)}" aria-label="Copiar la nota de la figura: ${esc(e.t)}">Copiar nota</button></span></li>`;
}

/* ---------- Biblioteca: pestaña «Esquemas» ---------- */
function bbmHtmlEsq(){
  const grupos = [...new Set(BIB_ESQ.map(e => e.bib))].map(id => ({L:bibPorId(id), es:bibEsqDe(id)})).filter(g => g.L);
  return `<p class="hint">Dibujados por Lapacho a partir de los libros. Van a la planificación o se descargan como imagen, con la nota «Elaboración propia a partir de…» para poner al pie.</p>
    <ul class="ft-l bib-esql">${grupos.flatMap(g => g.es).map(htmlBibEsq).join("")}</ul>
    <p class="hint">Las líneas de tiempo de Historia están en la ficha de cada tema, en «Historia».</p>`;
}
/* Una idea citada a la fundamentación: la epistemológica para los libros de naturaleza de la ciencia, la didáctica para el resto */
function bibAFund(L, i){
  const k = L.tipo === "epi" ? "epi" : "did", txt = bibIdeaCita(L, i);
  if (bbmDest(k)) bbmPoner([[k, txt], ["bib", L.ref, L]]);
  else copiarTexto(`${txt}\n\nReferencia:\n${L.ref}`, "Esta planificación no tiene fundamentación. Copié la idea citada para que la pegues donde quieras.");
}
function init98(){
  try {
    if (init98.ok) return; init98.ok = true;
    document.addEventListener("click", e => {
      const t = e.target; if (!t.closest) return;
      const c = t.closest("[data-bib-cita]"); if (c){ const [id, i] = c.dataset.bibCita.split("|"); const L = bibPorId(id); if (L) copiarTexto(`${bibIdeaCita(L, +i)}\n\nReferencia:\n${L.ref}`, "Copié la idea con su cita y, abajo, la referencia completa."); return; }
      const f = t.closest("[data-bib-fundi]"); if (f){ const [id, i] = f.dataset.bibFundi.split("|"); const L = bibPorId(id); if (L) bibAFund(L, +i); return; }
      const r = t.closest("[data-bib-copref]"); if (r){ const L = bibPorId(r.dataset.bibCopref); if (L) copiarTexto(L.ref, "Copié la referencia."); return; }
      const p = t.closest("[data-bib-png]"); if (p){ bibEsqPng(p.dataset.bibPng); return; }
      const n = t.closest("[data-bib-fnota]"); if (n){ const es = FIG_TEMA.find(x => x.id === n.dataset.bibFnota); if (es) copiarTexto(`Figura. ${es.t}.\n${bibEsqNota(es)}`, "Copié el título y la nota de la figura."); return; }
      if (t.closest("#biblio [data-ftadd]")) setTimeout(bibRefrescarVista, 80);
    });
  } catch (e) { registrarError("init98", e, "aviso"); }
}
/* El epígrafe de un esquema de la biblioteca lleva la nota de procedencia */
function ftImagen(f){ const im = ftImagenV83(f); if (f && f.bib) im.caption = `${f.t}. ${bibEsqNota(f)}`; return im; }

/* ============================================================
   Versión 85: los libros de Historia y su enseñanza, (22/11/2026)
   Una ficha con enlace propio muestra «Abrir en Drive», también en «Para leer más».
   ============================================================ */
(() => {
  const D = id => `https://drive.google.com/file/d/${id}/view`;
  const U = {};
  Object.entries(U).forEach(([id, f]) => { const L = BIB_LIBROS.find(x => x.id === id); if (L){ L.url = D(f); L.arch = String(L.arch || "").replace(/ que pasaste el 22\/11\/2026/, "") + " Está en tu carpeta «Libros» de Drive."; } });
})();


/* Las referencias, como las piden las normas APA (séptima edición): sin la ciudad y sin aclaraciones para el docente adentro,
   porque van tal cual a la bibliografía. o es el año de la obra original, que también va en la cita: (Ausubel, 2000/2002) */
BIB_LIBROS.forEach(L => {
  const m = BBM[L.id] || {}, r = String(L.ref || ""), c = r.search(/ (?:Madrid|México|Barcelona|Buenos Aires|Badajoz|Ituzaingó): /), o = /\((?:Original de|1\.ª ed\.) (\d{4})(; [^)]*)?\)/.exec(r);
  L.cl = c > 0 ? r.slice(0, c).replace(/\.$/, "") : r.replace(/\s*[\[(](?:Citá|Completá|Verificá).*$/, "").replace(/\.$/, "");
  if (L.id === "alvarenga") L.cl = "Alvarenga, B. y Máximo, A. (s. f.). Física general";
  if (o) L.o = o[1];
  L.ref = m.ref || r.replace(/\s*\(Citá[^)]*\)/, "").replace(/\s*\[(?:Completá|Verificá)[^\]]*\]\.?/, "").replace(/ (?:Madrid|México|Barcelona|Buenos Aires|Badajoz|Ituzaingó): /, " ").replace(/\((?:Original de|1\.ª ed\.) (\d{4})(?:; [^)]*)?\)/, "(Obra original publicada en $1)").replace(/\.\.$/, ".").trim();
  if (m.t) L.t = m.t; if (m.a) L.a = m.a;
});

/* ============================================================
   Versión 86: al cambiar de tema no quedan las imágenes del tema anterior (22/11/2026)
   Un docente: «Cada vez que genero otra planificación quedan las imágenes precargadas».
   Cuando el tema cambia, Lapacho saca solo lo que él mismo dibujó para el tema anterior y ya no corresponde:
   las figuras del tema (Física, Historia, esquemas de la Biblioteca) y el mapa conceptual de otro tema.
   Lo que subió o armó el docente (fotos, cuadros y gráficos) no se toca. Con «Deshacer» vuelven.
   ============================================================ */
let IMGV_TEMA = null;
function imgViejas(){
  const tema = norm(val("tema")).trim(); if (!tema) return [];
  const ok = new Set(figurasTema().map(f => f.id));
  return state.images.filter(im => (im.kind === "tema" && im.fig && !ok.has(im.fig)) ||
    (im.kind === "mapa" && /^Mapa conceptual: /.test(im.caption || "") && (m => m && !tema.includes(m) && !m.includes(tema))(norm(im.caption.replace(/^Mapa conceptual: /, "")).trim())));
}
function imgLimpiarViejas(){
  try {
    const tema = norm(val("tema")).trim();
    if (!tema || tema === IMGV_TEMA) return;
    const antes = IMGV_TEMA; IMGV_TEMA = tema;
    if (antes === null) return;
    const V = imgViejas(); if (!V.length) return;
    const quitar = new Set(V.map(x => x.id)), copia = state.images.map(x => x);
    state.images = state.images.filter(x => !quitar.has(x.id));
    imagesChanged();
    toast(V.length === 1 ? "Saqué una imagen que era del tema anterior." : `Saqué ${V.length} imágenes que eran del tema anterior.`, {label:"Deshacer", fn:() => { state.images = copia; imagesChanged(); }});
  } catch (e) { logSilencioso(e); }
}
function aplicarV96(saved){ const r = aplicarV85(saved); IMGV_TEMA = norm(val("tema")).trim(); return r; }
function init100(){
  try {
    IMGV_TEMA = norm(val("tema")).trim();
    const t = $("tema");
    if (t && !t.dataset.imgv){ t.dataset.imgv = "1"; t.addEventListener("change", imgLimpiarViejas); t.addEventListener("blur", imgLimpiarViejas); }
    const n = $("btn-nueva"); if (n && !n.dataset.imgv){ n.dataset.imgv = "1"; n.addEventListener("click", () => { IMGV_TEMA = ""; }); }
  } catch (e) { registrarError("init100", e, "aviso"); }
}

/* ============================================================
   Versión 88: figuras de acuerdo al tema para Química, Biología, Matemática y Geografía (28/11/2026)
   Sigue el pedido «que las planificaciones tengan imágenes de acuerdo al tema» (22/11/2026), que hasta ahora
   cubría Física e Historia. Mismo criterio: dibujadas con código, sin conexión, sin IA y sin derechos de terceros;
   aparecen debajo del tema y en «Imágenes», y salen en Word, PDF y A4.
   ============================================================ */
/* «fases» también es un concepto de Química (sistemas heterogéneos): la figura de la Luna pide la Luna */
(() => { const f = FIG_TEMA.find(x => x.id === "fases"); if (f) f.k = /\bluna\b|fases de la luna|fases lunares|\beclipse|sistema solar|astronomia|sol tierra luna/; })();
const NF = {
  c:(cx, cy, r, f, s, w) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${s || FT_TINTA}" stroke-width="${w || 2}"/>`,
  r:(x, y, w, h, f, s, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="${f}" stroke="${s || FT_TINTA}" stroke-width="2"/>`,
  l:(x1, y1, x2, y2, c, w, da) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c || FT_TINTA}" stroke-width="${w || 2}"${da ? ` stroke-dasharray="${da}"` : ""}/>`,
  pie:s => ftT(30, 488, s || "Figura de Lapacho.", {fs:13, c:FT_SUAVE})
};
const FIG_MAS = [
  /* ---------- Química ---------- */
  {id:"q-sistemas", mat:"quimica", t:"Sistemas materiales: homogéneos y heterogéneos", k:/sistemas? materiales|mezclas?\b|soluciones?\b|sustancias? puras?|homogene|heterogene|soluto|solvente/, svg:() => {
    let o = ftT(400, 40, "Sistemas materiales", {a:"middle", fs:24, b:true});
    o += hisCaja(300, 62, 200, 50, HIS_CLARO.gris, FT_SUAVE, ["Sistema material"], {fs:18, b:true});
    o += NF.l(400, 112, 400, 130) + NF.l(205, 130, 595, 130) + ftFlecha(205, 130, 205, 158, FT_TINTA, 2) + ftFlecha(595, 130, 595, 158, FT_TINTA, 2);
    o += hisCaja(85, 158, 240, 76, HIS_CLARO.azul, FT_AZUL, ["Homogéneo", "una sola fase: se ve", "igual en todas partes"], {fs:14, b1:1});
    o += hisCaja(475, 160, 240, 72, HIS_CLARO.naranja, FT_NARANJA, ["Heterogéneo", "dos o más fases a simple vista"], {fs:15, b1:1});
    o += NF.l(205, 232, 205, 252) + NF.l(95, 252, 315, 252) + ftFlecha(95, 252, 95, 276, FT_TINTA, 2) + ftFlecha(315, 252, 315, 276, FT_TINTA, 2);
    o += hisCaja(20, 278, 170, 80, HIS_CLARO.verde, FT_VERDE, ["Sustancia pura", "agua destilada,", "hierro, oxígeno"], {fs:14, b1:1});
    o += hisCaja(230, 278, 170, 80, HIS_CLARO.verde, FT_VERDE, ["Solución", "agua con sal o azúcar,", "el aire"], {fs:14, b1:1});
    o += hisCaja(475, 278, 240, 80, HIS_CLARO.naranja, FT_NARANJA, ["Ejemplos", "agua y aceite, arena y agua,", "granito"], {fs:14, b1:1});
    /* vasos */
    o += NF.r(120, 380, 70, 80, "#e8f1fb", FT_TINTA, 4) + NF.r(122, 400, 66, 58, "#bcd7f1", "none", 2) + ftT(155, 476, "una fase", {a:"middle", fs:13});
    o += NF.r(560, 380, 70, 80, "#e8f1fb", FT_TINTA, 4) + NF.r(562, 400, 66, 24, "#f3d98b", "none") + NF.r(562, 424, 66, 34, "#bcd7f1", "none") + ftT(595, 476, "dos fases", {a:"middle", fs:13});
    return ftSvg(o); }},
  {id:"q-separacion", mat:"quimica", t:"Métodos de separación de fases y de componentes", k:/separacion de (fases|mezclas|componentes|sistemas)|metodos de separacion|filtracion|decantacion|destilacion|tamizacion|cromatografia|imantacion/, svg:() => {
    let o = ftT(400, 38, "¿Cómo separo lo que está mezclado?", {a:"middle", fs:23, b:true});
    const M = [["Tamización", "sólidos de distinto tamaño", "arena y piedras"], ["Imantación", "un sólido magnético de otro que no lo es", "limaduras de hierro y arena"], ["Filtración", "un sólido que no se disuelve, de un líquido", "arena y agua"],
      ["Decantación", "dos líquidos que no se mezclan, o sólido y líquido", "agua y aceite"], ["Evaporación", "el sólido disuelto en un líquido", "sal del agua de mar"], ["Destilación", "líquidos mezclados, por su punto de ebullición", "agua y alcohol"]];
    M.forEach(([n, q, e], i) => { const x = 25 + (i % 3) * 255, y = 64 + Math.floor(i / 3) * 196;
      o += NF.r(x, y, 240, 180, i < 3 ? HIS_CLARO.naranja : HIS_CLARO.azul, i < 3 ? FT_NARANJA : FT_AZUL, 12) + ftT(x + 120, y + 32, n, {a:"middle", fs:19, b:true});
      o += hisTxtLineas(x + 120, y + 64, ["Separa:", ...hisWrap(q, 26)], {a:"middle", fs:14, lh:19}) + hisTxtLineas(x + 120, y + 150, ["Ej.: " + e], {a:"middle", fs:14, c:FT_SUAVE, it:true}); });
    o += ftT(400, 470, "Fases (heterogéneos) arriba · componentes de una solución abajo", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o); }},
  {id:"q-enlace", mat:"quimica", t:"Enlace iónico y enlace covalente (estructuras de Lewis)", k:/enlaces? quimicos?|enlace ionico|enlace covalente|regla del octeto|estructuras? de lewis|electrones de valencia/, svg:() => {
    let o = ftT(400, 38, "Dos maneras de unirse los átomos", {a:"middle", fs:23, b:true});
    const pts = (cx, cy, n, r, c) => { let s = ""; for (let i = 0; i < n; i++){ const a = -Math.PI / 2 + i * 2 * Math.PI / 8 + (i % 2 ? 0.25 : -0.25); s += NF.c((cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1), 5, c, c, 1); } return s; };
    o += ftT(200, 84, "Enlace iónico (NaCl)", {a:"middle", fs:18, b:true, c:FT_ROJO});
    o += NF.c(110, 190, 34, "#f6dede", FT_ROJO) + ftT(110, 197, "Na", {a:"middle", fs:20, b:true}) + NF.c(146, 162, 5, FT_ROJO, FT_ROJO, 1);
    o += NF.c(290, 190, 34, "#dff0e7", FT_VERDE) + ftT(290, 197, "Cl", {a:"middle", fs:20, b:true}) + pts(290, 190, 7, 44, FT_VERDE);
    o += `<path d="M150 158 C190 120 230 120 252 152" fill="none" stroke="${FT_ROJO}" stroke-width="2.5"/><path d="M256 158 l-4 -15 l-9 9z" fill="${FT_ROJO}"/>`;
    o += ftT(200, 268, "El sodio cede un electrón al cloro", {a:"middle", fs:14});
    o += NF.c(130, 340, 30, "#f6dede", FT_ROJO) + ftT(130, 347, "Na⁺", {a:"middle", fs:19, b:true}) + NF.c(270, 340, 36, "#dff0e7", FT_VERDE) + ftT(270, 347, "Cl⁻", {a:"middle", fs:19, b:true}) + pts(270, 340, 8, 46, FT_VERDE);
    o += ftT(200, 420, "Iones de carga opuesta se atraen", {a:"middle", fs:14});
    o += NF.l(400, 70, 400, 450, FT_GRIS, 1.5, "6 6");
    o += ftT(600, 84, "Enlace covalente (Cl₂)", {a:"middle", fs:18, b:true, c:FT_AZUL});
    o += NF.c(560, 220, 38, "#e6eef8", FT_AZUL) + NF.c(640, 220, 38, "#e6eef8", FT_AZUL) + ftT(560, 227, "Cl", {a:"middle", fs:20, b:true}) + ftT(640, 227, "Cl", {a:"middle", fs:20, b:true});
    o += NF.c(600, 212, 5, FT_ROJO, FT_ROJO, 1) + NF.c(600, 228, 5, FT_ROJO, FT_ROJO, 1);
    [[520, 220], [560, 172], [560, 268]].forEach(([x, y]) => { o += NF.c(x - (x === 520 ? 0 : 7), y, 4.5, FT_AZUL, FT_AZUL, 1) + NF.c(x + (x === 520 ? 0 : 7), y + (x === 520 ? 14 : 0), 4.5, FT_AZUL, FT_AZUL, 1); });
    [[680, 220], [640, 172], [640, 268]].forEach(([x, y]) => { o += NF.c(x - (x === 680 ? 0 : 7), y, 4.5, FT_AZUL, FT_AZUL, 1) + NF.c(x + (x === 680 ? 0 : 7), y + (x === 680 ? 14 : 0), 4.5, FT_AZUL, FT_AZUL, 1); });
    o += hisTxtLineas(600, 320, ["Comparten un par de electrones (rojo):", "cada átomo completa 8 electrones", "en su última capa (regla del octeto)."], {a:"middle", fs:14, lh:20});
    return ftSvg(o + NF.pie("Figura de Lapacho. Los puntos son electrones de la última capa.")); }},
  {id:"q-reaccion", mat:"quimica", t:"Reacción química: reactivos, productos y conservación de la masa (combustión del metano)", k:/reaccion(es)? quimicas?|ecuacion(es)? quimicas?|balanceo|conservacion de la masa|lavoisier|combustion|reactivos|productos de (la|una) reaccion|cambios? quimicos?/, svg:() => {
    const at = (x, y, el) => { const C = {C:["#3b3b3b", "#fff"], O:["#d0453b", "#fff"], H:["#f2f2f2", FT_TINTA]}[el]; return `<circle cx="${x}" cy="${y}" r="${el === "H" ? 11 : 17}" fill="${C[0]}" stroke="${FT_TINTA}" stroke-width="1.5"/>${ftT(x, y + 5, el, {a:"middle", fs:el === "H" ? 12 : 15, b:true, c:C[1]})}`; };
    let o = ftT(400, 38, "Combustión del metano", {a:"middle", fs:23, b:true});
    o += at(95, 170, "C") + at(95, 138, "H") + at(95, 202, "H") + at(63, 170, "H") + at(127, 170, "H");
    o += ftT(185, 178, "+", {a:"middle", fs:30, b:true});
    [140, 205].forEach(y => { o += at(250, y, "O") + at(282, y, "O"); });
    o += ftT(220, 260, "2", {a:"middle", fs:16, c:FT_SUAVE}) + ftFlecha(330, 172, 440, 172, FT_TINTA, 3);
    o += at(500, 172, "C") + at(468, 172, "O") + at(532, 172, "O") + ftT(600, 178, "+", {a:"middle", fs:30, b:true});
    [130, 215].forEach(y => { o += at(690, y, "O") + at(668, y + 16, "H") + at(712, y + 16, "H"); });
    o += ftT(95, 260, "metano", {a:"middle", fs:15}) + ftT(266, 280, "oxígeno", {a:"middle", fs:15}) + ftT(500, 260, "dióxido de carbono", {a:"middle", fs:15}) + ftT(690, 280, "agua", {a:"middle", fs:15});
    o += ftT(190, 318, "Reactivos", {a:"middle", fs:17, b:true, c:FT_AZUL}) + ftT(590, 318, "Productos", {a:"middle", fs:17, b:true, c:FT_VERDE});
    o += ftT(400, 360, "CH₄ + 2 O₂ → CO₂ + 2 H₂O", {a:"middle", fs:24, b:true});
    o += hisCaja(130, 386, 540, 60, HIS_CLARO.gris, FT_SUAVE, ["Antes y después hay 1 C, 4 H y 4 O: los átomos se reacomodan,", "no se crean ni se destruyen (la masa se conserva)."], {fs:15});
    return ftSvg(o + NF.pie()); }},
  {id:"q-ph", mat:"quimica", t:"Escala de pH con ejemplos de la vida cotidiana", k:/\bph\b|acidos? y bases|acidez|basicidad|neutralizacion|indicadores? (acido|de ph)|sustancias acidas|sustancias basicas/, svg:() => {
    const col = ["#c0392b", "#d35400", "#e67e22", "#f39c12", "#f1c40f", "#b7cc2e", "#7cb342", "#43a047", "#26a69a", "#1e88e5", "#3949ab", "#5e35b1", "#7b1fa2", "#8e24aa", "#6a1b9a"];
    let o = ftT(400, 40, "Escala de pH", {a:"middle", fs:24, b:true});
    for (let i = 0; i <= 14; i++){ const x = 40 + i * 48; o += `<rect x="${x}" y="190" width="48" height="56" fill="${col[i]}"/>` + ftT(x + 24, 226, String(i), {a:"middle", fs:18, b:true, c:i >= 4 && i <= 8 ? FT_TINTA : "#fff"}); }
    o += NF.r(40, 190, 720, 56, "none", FT_TINTA);
    o += ftT(140, 172, "← más ácido", {a:"middle", fs:16, b:true, c:FT_ROJO}) + ftT(400, 172, "neutro", {a:"middle", fs:16, b:true}) + ftT(660, 172, "más básico →", {a:"middle", fs:16, b:true, c:FT_VIOLETA});
    const E = [[2, "jugo de limón"], [3, "vinagre"], [7, "agua pura"], [8.5, "bicarbonato"], [12.5, "lavandina"]];
    E.forEach(([v, n], i) => { const x = 40 + v * 48 + 24, y = i % 2 ? 330 : 290; o += NF.l(x, 248, x, y - 18, FT_SUAVE, 1.5) + ftT(x, y, n, {a:"middle", fs:15}) + ftT(x, y + 20, "pH ≈ " + String(v).replace(".", ","), {a:"middle", fs:13, c:FT_SUAVE}); });
    o += hisTxtLineas(400, 400, ["Cada número hacia abajo es diez veces más ácido.", "Con jugo de repollo morado se arma un indicador casero."], {a:"middle", fs:15, lh:22});
    return ftSvg(o + NF.pie("Figura de Lapacho. Valores aproximados.")); }},
  {id:"q-tabla", mat:"quimica", t:"Tabla periódica: grupos, períodos y tipos de elementos", k:/tabla periodica|elementos quimicos|grupos y periodos|metales y no metales|gases nobles|mendeleiev/, svg:() => {
    const T = ["H................He", "LiBe..........BCNOFNe", "NaMg..........AlSiPSClAr", "KCaScTiVCrMnFeCoNiCuZnGaGeAsSeBrKr", "RbSrYZrNbMoTcRuRhPdAgCdInSnSbTeIXe", "CsBa*HfTaWReOsIrPtAuHgTlPbBiPoAtRn", "FrRa*RfDbSgBhHsMtDsRgCnNhFlMcLvTsOg"];
    const parse = s => { const out = []; let i = 0; while (i < s.length){ if (s[i] === "." || s[i] === "*"){ out.push(s[i] === "*" ? "*" : ""); i++; continue; } let m = s[i]; i++; if (i < s.length && /[a-z]/.test(s[i])){ m += s[i]; i++; } out.push(m); } return out; };
    const noMet = new Set(["H", "C", "N", "O", "P", "S", "Se"]), hal = new Set(["F", "Cl", "Br", "I", "At", "Ts"]), nob = new Set(["He", "Ne", "Ar", "Kr", "Xe", "Rn", "Og"]), semi = new Set(["B", "Si", "Ge", "As", "Sb", "Te", "Po"]);
    let o = ftT(400, 34, "Tabla periódica (esquema)", {a:"middle", fs:22, b:true});
    const w = 40, h = 40, x0 = 40, y0 = 78;
    for (let g = 1; g <= 18; g++) o += ftT(x0 + (g - 1) * w + w / 2, y0 - 8, String(g), {a:"middle", fs:11, c:FT_SUAVE});
    T.forEach((fila, p) => { o += ftT(x0 - 12, y0 + p * h + 25, String(p + 1), {a:"middle", fs:11, c:FT_SUAVE}); parse(fila).forEach((el, g) => { if (!el) return;
      const f = el === "*" ? "#eeeeee" : nob.has(el) ? "#e1d8f3" : hal.has(el) ? "#d9efe2" : noMet.has(el) ? "#d2ecf7" : semi.has(el) ? "#f6ecc9" : "#f5dccf";
      o += `<rect x="${x0 + g * w}" y="${y0 + p * h}" width="${w - 2}" height="${h - 2}" fill="${f}" stroke="#9aa59f" stroke-width="1"/>` + ftT(x0 + g * w + (w - 2) / 2, y0 + p * h + 25, el === "*" ? "…" : el, {a:"middle", fs:13, b:true}); }); });
    const L = [["#f5dccf", "Metales"], ["#f6ecc9", "Semimetales"], ["#d2ecf7", "No metales"], ["#d9efe2", "Halógenos"], ["#e1d8f3", "Gases nobles"]];
    L.forEach(([c, n], i) => { const x = 40 + i * 148; o += `<rect x="${x}" y="384" width="22" height="22" fill="${c}" stroke="#9aa59f"/>` + ftT(x + 30, 401, n, {fs:14}); });
    o += hisTxtLineas(400, 438, ["Columnas: grupos (propiedades parecidas). Filas: períodos (cantidad de capas de electrones).", "«…»: lantánidos y actínidos, que van aparte."], {a:"middle", fs:13, lh:19, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  /* ---------- Biología ---------- */
  {id:"bio-celula", mat:"biologia", t:"Célula animal y célula vegetal: partes principales", k:/\bcelulas?\b|celular|organelas?|organulos?|eucariota|procariota|teoria celular/, svg:() => {
    const num = (x, y, n) => NF.c(x, y, 12, "#ffffff", FT_TINTA, 1.5) + ftT(x, y + 5, String(n), {a:"middle", fs:13, b:true});
    let o = ftT(400, 36, "Célula animal y célula vegetal", {a:"middle", fs:23, b:true});
    o += `<ellipse cx="200" cy="200" rx="150" ry="115" fill="#fbeee6" stroke="${FT_NARANJA}" stroke-width="3"/>`;
    o += NF.c(200, 200, 40, "#e9d9f5", FT_VIOLETA, 2.5) + NF.c(210, 195, 11, "#c7a8e3", FT_VIOLETA, 1.5);
    o += `<ellipse cx="115" cy="160" rx="26" ry="13" fill="#f8d2b8" stroke="${FT_ROJO}" stroke-width="2"/><ellipse cx="285" cy="245" rx="26" ry="13" fill="#f8d2b8" stroke="${FT_ROJO}" stroke-width="2"/>`;
    o += num(200, 86, 1) + num(270, 165, 2) + num(200, 200, 3) + num(115, 160, 4);
    o += ftT(200, 344, "Célula animal", {a:"middle", fs:18, b:true});
    o += hisTxtLineas(70, 376, ["1 Membrana", "2 Citoplasma", "3 Núcleo", "4 Mitocondria"], {fs:14, lh:21});
    o += NF.r(450, 85, 300, 230, "#e3f2e5", FT_VERDE, 6) + NF.r(462, 97, 276, 206, "#f5fbf5", FT_VERDE, 4);
    o += NF.r(580, 120, 140, 160, "#d6ecf7", FT_AZUL, 30) + NF.c(520, 150, 32, "#e9d9f5", FT_VIOLETA, 2.5) + NF.c(526, 146, 9, "#c7a8e3", FT_VIOLETA, 1.5);
    [[500, 250], [540, 285], [690, 295], [495, 205]].forEach(([x, y]) => { o += `<ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="#7cc17f" stroke="${FT_VERDE}" stroke-width="1.5"/>`; });
    o += num(456, 300, 1) + num(470, 112, 2) + num(520, 150, 3) + num(650, 200, 4) + num(540, 285, 5);
    o += ftT(600, 344, "Célula vegetal", {a:"middle", fs:18, b:true});
    o += hisTxtLineas(470, 376, ["1 Pared celular", "2 Membrana", "3 Núcleo", "4 Vacuola", "5 Cloroplasto"], {fs:14, lh:21});
    return ftSvg(o + NF.pie("Figura de Lapacho. Esquema simplificado, sin escala.")); }},
  {id:"bio-fotosintesis", mat:"biologia", t:"Fotosíntesis: qué entra y qué sale de la hoja", k:/fotosintesis|nutricion (de las plantas|vegetal|autotrofa)|cloroplastos?|clorofila|plantas? autotrofas?/, svg:() => {
    let o = ftT(400, 38, "Fotosíntesis", {a:"middle", fs:24, b:true});
    o += NF.c(90, 100, 36, "#fde68a", "#d4a514", 2.5); for (let i = 0; i < 8; i++){ const a = i * Math.PI / 4; o += NF.l((90 + 44 * Math.cos(a)).toFixed(1), (100 + 44 * Math.sin(a)).toFixed(1), (90 + 58 * Math.cos(a)).toFixed(1), (100 + 58 * Math.sin(a)).toFixed(1), "#d4a514", 3); }
    o += `<path d="M400 440 C400 360 395 300 400 200" fill="none" stroke="#6b4f2a" stroke-width="10"/><path d="M400 440 l-50 30 M400 440 l40 35 M400 440 l-10 40" stroke="#6b4f2a" stroke-width="4"/>`;
    o += `<path d="M400 250 C330 180 270 210 250 250 C300 280 360 280 400 250z" fill="#7cc17f" stroke="${FT_VERDE}" stroke-width="2.5"/><path d="M400 210 C470 140 540 170 560 210 C510 245 450 240 400 210z" fill="#7cc17f" stroke="${FT_VERDE}" stroke-width="2.5"/>`;
    o += ftFlecha(140, 140, 290, 220, "#d4a514", 3.5) + ftT(160, 210, "luz del Sol", {fs:16, b:true, c:"#9a7a0c"});
    o += ftFlecha(700, 150, 560, 200, FT_GRIS, 3.5) + ftT(610, 120, "dióxido de carbono (CO₂)", {fs:15, b:true});
    o += ftFlecha(560, 225, 700, 290, FT_AZUL, 3.5) + ftT(605, 320, "oxígeno (O₂)", {fs:15, b:true, c:FT_AZUL});
    o += ftFlecha(440, 455, 440, 300, "#2f7fbf", 3) + ftT(452, 400, "agua (H₂O)", {fs:15, b:true, c:"#2f7fbf"}) + ftT(452, 420, "desde la raíz", {fs:14, c:"#2f7fbf"});
    o += hisCaja(30, 320, 260, 70, HIS_CLARO.verde, FT_VERDE, ["En los cloroplastos se fabrica", "glucosa: alimento de la planta"], {fs:14});
    o += ftT(770, 470, "CO₂ + H₂O + luz → glucosa + O₂", {a:"end", fs:16, b:true});
    return ftSvg(o + NF.pie()); }},
  {id:"bio-cadena", mat:"biologia", t:"Cadena trófica: productores, consumidores y descomponedores", k:/cadenas? (trofica|alimentaria)s?|redes? troficas?|tramas? troficas?|ecosistemas?|productores|consumidores|descomponedores|niveles troficos/, svg:() => {
    let o = ftT(400, 38, "Cadena trófica", {a:"middle", fs:24, b:true});
    const N = [["Productor", "pasto", HIS_CLARO.verde, FT_VERDE], ["Consumidor primario", "saltamontes", HIS_CLARO.naranja, FT_NARANJA], ["Consumidor secundario", "rana", HIS_CLARO.azul, FT_AZUL], ["Consumidor terciario", "serpiente", HIS_CLARO.violeta, FT_VIOLETA]];
    N.forEach(([a, b, f, c], i) => { const x = 18 + i * 196; o += hisCaja(x, 90, 176, 110, f, c, [...hisWrap(a, 14), "", b], {fs:16, b1:hisWrap(a, 14).length}); if (i < 3) o += ftFlecha(x + 178, 145, x + 194, 145, FT_TINTA, 3); });
    o += ftT(400, 232, "La flecha indica hacia dónde pasa la energía: «es comido por».", {a:"middle", fs:15, c:FT_SUAVE});
    o += hisCaja(220, 300, 360, 80, HIS_CLARO.gris, FT_SUAVE, ["Descomponedores (hongos y bacterias)", "transforman los restos en nutrientes del suelo"], {fs:15, b1:1});
    [106, 302, 498, 694].forEach(x => { o += `<path d="M${x} 202 C${x} 260 400 250 400 296" fill="none" stroke="${FT_GRIS}" stroke-width="2" stroke-dasharray="5 5"/>`; });
    o += `<path d="M220 360 C80 360 60 300 90 206" fill="none" stroke="${FT_VERDE}" stroke-width="2.5"/><path d="M90 200 l-8 15 h15z" fill="${FT_VERDE}"/>` + ftT(40, 420, "los nutrientes vuelven a las plantas", {fs:14, c:FT_VERDE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio-niveles", mat:"biologia", t:"Niveles de organización de los seres vivos", k:/niveles de organizacion|tejidos?\b|organos y sistemas|celula,? tejido|poblacion,? comunidad/, svg:() => {
    let o = ftT(400, 36, "Niveles de organización", {a:"middle", fs:23, b:true});
    const N = ["Célula", "Tejido", "Órgano", "Sistema de órganos", "Organismo", "Población", "Comunidad", "Ecosistema"], E = ["neurona", "tejido nervioso", "cerebro", "sistema nervioso", "una persona", "personas de un lugar", "seres vivos de un lugar", "seres vivos y ambiente"];
    N.forEach((n, i) => { const y = 66 + i * 50, w = 230 + i * 50, x = 400 - w / 2; o += NF.r(x, y, w, 42, ["#eef6f0", "#e4f1e8", "#d9ecdf", "#cfe6d6", "#e6eef8", "#dce7f5", "#d2e0f2", "#c8d9ef"][i], i < 4 ? FT_VERDE : FT_AZUL, 10) + ftT(400, y + 20, n, {a:"middle", fs:16, b:true}) + ftT(400, y + 36, E[i], {a:"middle", fs:12, c:FT_SUAVE}); });
    o += ftFlecha(60, 440, 60, 80, FT_TINTA, 2.5) + hisTxtLineas(70, 260, ["más", "complejo"], {fs:13, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  /* ---------- Matemática ---------- */
  {id:"m-fracciones", mat:"matematica", t:"Fracciones equivalentes: 1/2 = 2/4 = 4/8", k:/fracci(on|ones)|numeros racionales|fracciones equivalentes|equivalencia de fracciones/, svg:() => {
    let o = ftT(400, 40, "Fracciones equivalentes", {a:"middle", fs:24, b:true});
    [[2, 1], [4, 2], [8, 4]].forEach(([d, n], k) => { const y = 90 + k * 110, w = 560 / d;
      for (let i = 0; i < d; i++) o += `<rect x="${120 + i * w}" y="${y}" width="${w}" height="64" fill="${i < n ? "#9fd0b4" : "#ffffff"}" stroke="${FT_TINTA}" stroke-width="2"/>`;
      o += ftT(70, y + 30, `${n}`, {a:"middle", fs:24, b:true}) + NF.l(52, y + 38, 88, y + 38, FT_TINTA, 2.5) + ftT(70, y + 62, `${d}`, {a:"middle", fs:24, b:true}); });
    o += ftT(400, 440, "La parte pintada es la misma: 1/2 = 2/4 = 4/8", {a:"middle", fs:18, b:true});
    o += ftT(400, 466, "Se obtienen multiplicando numerador y denominador por el mismo número.", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m-pitagoras", mat:"matematica", t:"Teorema de Pitágoras con el triángulo 3-4-5", k:/pitagoras|triangulos? rectangulos?|hipotenusa|catetos?/, svg:() => {
    const u = 30, A = [250, 330], B = [250 + 4 * u, 330], C = [250, 330 - 3 * u];
    let o = ftT(400, 36, "Teorema de Pitágoras", {a:"middle", fs:24, b:true});
    o += `<rect x="${A[0]}" y="${A[1]}" width="${4 * u}" height="${4 * u}" fill="#e6eef8" stroke="${FT_AZUL}" stroke-width="2"/>`;
    o += `<rect x="${A[0] - 3 * u}" y="${C[1]}" width="${3 * u}" height="${3 * u}" fill="#fbefdc" stroke="${FT_NARANJA}" stroke-width="2"/>`;
    const dx = B[0] - C[0], dy = B[1] - C[1];
    o += `<polygon points="${C[0]},${C[1]} ${B[0]},${B[1]} ${B[0] + dy},${B[1] - dx} ${C[0] + dy},${C[1] - dx}" fill="#e5f2ec" stroke="${FT_VERDE}" stroke-width="2"/>`;
    o += `<polygon points="${A.join(",")} ${B.join(",")} ${C.join(",")}" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="3"/><path d="M${A[0]} ${A[1] - 14} h14 v14" fill="none" stroke="${FT_TINTA}" stroke-width="1.5"/>`;
    o += ftT(A[0] + 2 * u, A[1] + 2 * u + 6, "16", {a:"middle", fs:22, b:true, c:FT_AZUL}) + ftT(A[0] - 1.5 * u, C[1] + 1.5 * u + 6, "9", {a:"middle", fs:22, b:true, c:FT_NARANJA});
    o += ftT((C[0] + B[0] + dy) / 2, (C[1] + B[1] - dx) / 2 + 8, "25", {a:"middle", fs:22, b:true, c:FT_VERDE});
    o += ftT(A[0] + 2 * u, A[1] - 8, "4", {a:"middle", fs:16, b:true}) + ftT(A[0] + 10, A[1] - 1.5 * u + 6, "3", {fs:16, b:true}) + ftT((B[0] + C[0]) / 2 - 10, (B[1] + C[1]) / 2 + 18, "5", {a:"middle", fs:16, b:true});
    o += hisTxtLineas(560, 380, ["3² + 4² = 5²", "9 + 16 = 25"], {a:"middle", fs:22, lh:32, b:true});
    o += hisTxtLineas(560, 450, ["En un triángulo rectángulo, el área del cuadrado", "sobre la hipotenusa = la suma de las otras dos."], {a:"middle", fs:13, lh:18, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m-lineal", mat:"matematica", t:"Función lineal y = 2x + 1: pendiente y ordenada al origen", k:/funcion(es)? lineal(es)?|pendiente de (la|una) recta|ordenada al origen|ecuacion de la recta|rectas? en el plano|proporcionalidad directa/, svg:() => {
    const x0 = 400, y0 = 330, u = 40, P = (x, y) => [x0 + x * u, y0 - y * u];
    let o = ftT(400, 34, "Función lineal: y = 2x + 1", {a:"middle", fs:22, b:true});
    for (let i = -8; i <= 8; i++){ o += NF.l(x0 + i * u, 60, x0 + i * u, 470, "#e6ebe8", 1); } for (let j = -3; j <= 6; j++){ o += NF.l(60, y0 - j * u, 740, y0 - j * u, "#e6ebe8", 1); }
    o += ftFlecha(60, y0, 750, y0, FT_TINTA, 2) + ftFlecha(x0, 470, x0, 56, FT_TINTA, 2) + ftT(740, y0 + 24, "x", {fs:16, it:true}) + ftT(x0 + 12, 70, "y", {fs:16, it:true});
    for (let i = -3; i <= 3; i++) if (i) o += ftT(x0 + i * u, y0 + 20, String(i), {a:"middle", fs:12, c:FT_SUAVE});
    const [a1, b1] = P(-2.2, -3.4), [a2, b2] = P(2.6, 6.2); o += NF.l(a1, b1, a2, b2, FT_VERDE, 3.5);
    const [qx, qy] = P(0, 1), [rx, ry] = P(1, 1), [sx, sy] = P(1, 3);
    o += NF.l(qx, qy, rx, ry, FT_NARANJA, 3, "6 4") + NF.l(rx, ry, sx, sy, FT_NARANJA, 3, "6 4") + ftT((qx + rx) / 2, qy + 20, "1", {a:"middle", fs:15, b:true, c:FT_NARANJA}) + ftT(rx + 10, (ry + sy) / 2 + 5, "2", {fs:15, b:true, c:FT_NARANJA});
    o += NF.c(qx, qy, 6, FT_ROJO, FT_ROJO) + ftT(qx - 10, qy - 8, "(0; 1)", {a:"end", fs:14, b:true, c:FT_ROJO});
    o += hisCaja(500, 380, 250, 76, HIS_CLARO.gris, FT_SUAVE, ["Pendiente 2: por cada 1 en x,", "y sube 2. Ordenada al origen 1:", "corta al eje y en 1."], {fs:13});
    return ftSvg(o + NF.pie()); }},
  {id:"m-cuadratica", mat:"matematica", t:"Función cuadrática y = x² − 2x − 3: raíces, vértice y eje de simetría", k:/funcion(es)? cuadratica|parabolas?\b(?!.*tiro)|vertice de la parabola|raices de (la|una) (funcion|ecuacion)|ecuacion(es)? de segundo grado/, svg:() => {
    const x0 = 330, y0 = 250, u = 36, P = (x, y) => [x0 + x * u, y0 - y * u];
    let o = ftT(400, 32, "Función cuadrática: y = x² − 2x − 3", {a:"middle", fs:22, b:true});
    for (let i = -4; i <= 6; i++) o += NF.l(x0 + i * u, 50, x0 + i * u, 470, "#e6ebe8", 1); for (let j = -5; j <= 5; j++) o += NF.l(170, y0 - j * u, 560, y0 - j * u, "#e6ebe8", 1);
    o += ftFlecha(170, y0, 570, y0, FT_TINTA, 2) + ftFlecha(x0, 470, x0, 46, FT_TINTA, 2);
    let d = ""; for (let x = -1.9; x <= 3.95; x += 0.05){ const [px, py] = P(x, x * x - 2 * x - 3); d += (d ? " L" : "M") + px.toFixed(1) + " " + py.toFixed(1); }
    o += `<path d="${d}" fill="none" stroke="${FT_AZUL}" stroke-width="3.5"/>`;
    const [vx, vy] = P(1, -4); o += NF.l(vx, 50, vx, 470, FT_VIOLETA, 2, "7 5") + NF.c(vx, vy, 6, FT_VIOLETA, FT_VIOLETA) + ftT(vx + 10, vy + 20, "vértice (1; −4)", {fs:14, b:true, c:FT_VIOLETA});
    [[-1, 0], [3, 0]].forEach(([x]) => { const [px, py] = P(x, 0); o += NF.c(px, py, 6, FT_ROJO, FT_ROJO) + ftT(px, py - 12, `x = ${String(x).replace("-", "−")}`, {a:"middle", fs:14, b:true, c:FT_ROJO}); });
    const [cx, cy] = P(0, -3); o += NF.c(cx, cy, 5, FT_NARANJA, FT_NARANJA) + ftT(cx - 8, cy + 4, "(0; −3)", {a:"end", fs:13, b:true, c:FT_NARANJA});
    o += hisCaja(585, 120, 190, 190, HIS_CLARO.gris, FT_SUAVE, ["Raíces: −1 y 3", "(donde corta al eje x)", "", "Vértice: (1; −4)", "", "Eje de simetría:", "x = 1"], {fs:14});
    return ftSvg(o + NF.pie()); }},
  {id:"m-angulos", mat:"matematica", t:"Clasificación de ángulos: agudo, recto, obtuso y llano", k:/tipos de angulos|clasificacion de (los )?angulos|angulos? (agudos?|rectos?|obtusos?|llanos?|complementarios|suplementarios)|transportador/, svg:() => {
    let o = ftT(400, 40, "Clasificación de ángulos", {a:"middle", fs:24, b:true});
    const A = [["Agudo", 50, "menos de 90°"], ["Recto", 90, "90°"], ["Obtuso", 135, "más de 90° y menos de 180°"], ["Llano", 180, "180°"]];
    A.forEach(([n, g, d], i) => { const cx = 40 + (i % 2) * 400 + 120, cy = 180 + Math.floor(i / 2) * 200, r = 110, a = g * Math.PI / 180;
      o += NF.l(cx, cy, cx + r, cy, FT_TINTA, 3) + NF.l(cx, cy, (cx + r * Math.cos(a)).toFixed(1), (cy - r * Math.sin(a)).toFixed(1), FT_TINTA, 3);
      o += g === 90 ? `<path d="M${cx + 24} ${cy} v-24 h-24" fill="none" stroke="${FT_ROJO}" stroke-width="2.5"/>` : `<path d="M${cx + 34} ${cy} A34 34 0 0 0 ${(cx + 34 * Math.cos(a)).toFixed(1)} ${(cy - 34 * Math.sin(a)).toFixed(1)}" fill="none" stroke="${FT_ROJO}" stroke-width="2.5"/>`;
      o += ftT(cx + 150, cy - 50, n, {fs:20, b:true}) + hisTxtLineas(cx + 150, cy - 24, hisWrap(d, 16), {fs:14, c:FT_SUAVE, lh:18}); });
    return ftSvg(o + NF.pie()); }},
  {id:"m-trigo", mat:"matematica", t:"Razones trigonométricas en el triángulo rectángulo", k:/trigonometr|razones trigonometricas|\bseno\b|\bcoseno\b|\btangente de/, svg:() => {
    let o = ftT(400, 36, "Razones trigonométricas", {a:"middle", fs:24, b:true});
    const A = [110, 380], B = [470, 380], C = [470, 140];
    o += `<polygon points="${A.join(",")} ${B.join(",")} ${C.join(",")}" fill="#f5fbf7" stroke="${FT_TINTA}" stroke-width="3"/><path d="M${B[0] - 18} ${B[1]} v-18 h18" fill="none" stroke="${FT_TINTA}" stroke-width="1.5"/>`;
    o += `<path d="M${A[0] + 60} ${A[1]} A60 60 0 0 0 ${(A[0] + 60 * Math.cos(Math.atan2(240, 360))).toFixed(1)} ${(A[1] - 60 * Math.sin(Math.atan2(240, 360))).toFixed(1)}" fill="none" stroke="${FT_ROJO}" stroke-width="2.5"/>` + ftT(A[0] + 72, A[1] - 12, "α", {fs:20, b:true, c:FT_ROJO});
    o += ftT(290, 410, "cateto adyacente", {a:"middle", fs:15, b:true, c:FT_AZUL}) + ftT(485, 265, "cateto", {fs:15, b:true, c:FT_VERDE}) + ftT(485, 284, "opuesto", {fs:15, b:true, c:FT_VERDE}) + ftT(270, 240, "hipotenusa", {a:"middle", fs:15, b:true, c:FT_VIOLETA});
    o += hisCaja(560, 120, 220, 230, HIS_CLARO.gris, FT_SUAVE, ["sen α = opuesto / hipotenusa", "", "cos α = adyacente / hipotenusa", "", "tg α = opuesto / adyacente"], {fs:14});
    return ftSvg(o + NF.pie()); }},
  {id:"m-tendencia", mat:"matematica", t:"Medidas de tendencia central: media, mediana y moda", k:/tendencia central|\bmediana\b|\bmoda\b|estadistica descriptiva|promedio de (los )?datos/, svg:() => {
    let o = ftT(400, 36, "Media, mediana y moda", {a:"middle", fs:24, b:true});
    o += ftT(400, 76, "Notas de 7 alumnos: 4, 6, 6, 6, 7, 8, 9", {a:"middle", fs:17});
    const x = v => 120 + (v - 3) * 85, cnt = {4:1, 6:3, 7:1, 8:1, 9:1};
    o += NF.l(90, 330, 710, 330, FT_TINTA, 2); for (let v = 3; v <= 10; v++) o += NF.l(x(v), 330, x(v), 338) + ftT(x(v), 358, String(v), {a:"middle", fs:14});
    Object.entries(cnt).forEach(([v, n]) => { for (let k = 0; k < n; k++) o += NF.c(x(+v), 310 - k * 34, 14, "#9fd0b4", FT_VERDE); });
    const media = 46 / 7, mx = x(media).toFixed(1);
    o += NF.l(mx, 120, mx, 330, FT_ROJO, 2.5, "6 4") + ftT(+mx - 8, 136, "media ≈ 6,6", {a:"end", fs:15, b:true, c:FT_ROJO});
    o += ftT(x(6) - 26, 247, "moda = 6 (la que más se repite)", {a:"end", fs:15, b:true, c:FT_VERDE});
    o += ftT(x(6), 400, "mediana = 6 (el valor del medio: 4, 6, 6, [6], 7, 8, 9)", {a:"middle", fs:15, b:true, c:FT_AZUL});
    o += ftT(400, 440, "media = suma de los datos ÷ cantidad de datos = 46 ÷ 7", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie("Figura de Lapacho. Datos de ejemplo.")); }},
  /* ---------- Geografía y Ciencias de la Tierra ---------- */
  {id:"g-agua", mat:"geografia", t:"Ciclo del agua", k:/ciclo del agua|ciclo hidrologico|precipitaciones?|escorrentia|infiltracion|aguas subterraneas/, svg:() => {
    let o = ftT(400, 36, "El ciclo del agua", {a:"middle", fs:24, b:true});
    o += NF.c(90, 90, 34, "#fde68a", "#d4a514", 2.5);
    o += `<path d="M0 470 L0 380 Q120 360 240 385 L240 470z" fill="#bcd7f1" stroke="none"/><path d="M240 470 L240 385 Q330 360 420 300 L520 200 L600 260 L700 230 L800 290 L800 470z" fill="#cfe3c4" stroke="${FT_VERDE}" stroke-width="2"/>`;
    const nube = (x, y, c) => `<g fill="${c}" stroke="#8a948f" stroke-width="1.5"><circle cx="${x}" cy="${y}" r="26"/><circle cx="${x + 30}" cy="${y - 12}" r="30"/><circle cx="${x + 62}" cy="${y}" r="24"/><rect x="${x}" y="${y}" width="62" height="24" stroke="none"/></g>`;
    o += nube(330, 110, "#ffffff") + nube(560, 100, "#d6dde3");
    o += ftFlecha(120, 360, 300, 150, "#d0453b", 3) + ftT(40, 300, "evaporación", {fs:15, b:true, c:"#d0453b"});
    o += ftFlecha(395, 112, 520, 102, FT_SUAVE, 3) + ftT(410, 80, "condensación", {fs:15, b:true});
    for (let i = 0; i < 6; i++) o += NF.l(565 + i * 12, 140, 555 + i * 12, 175, "#2f7fbf", 2.5);
    o += ftT(640, 195, "precipitación", {fs:15, b:true, c:"#2f7fbf"});
    o += ftFlecha(540, 260, 330, 380, "#2f7fbf", 3) + ftT(420, 350, "escurrimiento", {fs:15, b:true, c:"#2f7fbf"});
    o += ftFlecha(640, 300, 640, 400, "#6b4f2a", 2.5) + ftT(650, 380, "infiltración", {fs:15, b:true, c:"#6b4f2a"});
    o += ftT(110, 430, "mar, ríos, lagos", {fs:14, c:FT_TINTA});
    return ftSvg(o + NF.pie()); }},
  {id:"g-coordenadas", mat:"geografia", t:"Coordenadas geográficas: paralelos, meridianos, latitud y longitud", k:/coordenadas geograficas|latitud|longitud(?! de onda)|paralelos\b|meridianos?|husos? horarios?|greenwich/, svg:() => {
    let o = ftT(400, 34, "Coordenadas geográficas", {a:"middle", fs:24, b:true});
    const cx = 260, cy = 270, R = 190;
    o += NF.c(cx, cy, R, "#e3f0fa", FT_AZUL, 2.5);
    [-60, -30, 30, 60].forEach(lat => { const y = cy - R * Math.sin(lat * Math.PI / 180), rx = R * Math.cos(lat * Math.PI / 180); o += `<ellipse cx="${cx}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * 0.12).toFixed(1)}" fill="none" stroke="${FT_GRIS}" stroke-width="1.5"/>`; });
    o += `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.12}" fill="none" stroke="${FT_ROJO}" stroke-width="3"/>`;
    [-60, -30, 30, 60].forEach(lon => { o += `<ellipse cx="${cx}" cy="${cy}" rx="${(R * Math.abs(Math.sin(lon * Math.PI / 180))).toFixed(1)}" ry="${R}" fill="none" stroke="${FT_GRIS}" stroke-width="1.5"/>`; });
    o += NF.l(cx, cy - R, cx, cy + R, FT_VERDE, 3);
    o += ftT(cx + R + 12, cy + 5, "Ecuador (0°)", {fs:15, b:true, c:FT_ROJO}) + ftT(cx + 8, cy - R - 10, "Meridiano de Greenwich (0°)", {fs:15, b:true, c:FT_VERDE});
    const ty = cy + R * Math.sin(26.8 * Math.PI / 180), tx = cx - R * Math.cos(26.8 * Math.PI / 180) * Math.sin(65.2 * Math.PI / 180);
    o += NF.c(tx.toFixed(1), ty.toFixed(1), 7, FT_NARANJA, FT_TINTA, 1.5) + ftT(tx - 10, ty + 26, "Tucumán", {a:"end", fs:14, b:true, c:FT_NARANJA});
    o += hisCaja(500, 300, 280, 150, HIS_CLARO.gris, FT_SUAVE, ["Latitud: distancia al Ecuador", "(paralelos, 0° a 90° N o S)", "Longitud: distancia a Greenwich", "(meridianos, 0° a 180° E u O)", "Tucumán: 26,8° S · 65,2° O"], {fs:14});
    return ftSvg(o + NF.pie("Figura de Lapacho. Coordenadas aproximadas de San Miguel de Tucumán.")); }},
  {id:"g-capas", mat:"geografia", t:"Estructura interna de la Tierra: corteza, manto y núcleo", k:/estructura interna de la tierra|capas de la tierra|corteza terrestre|\bmanto\b|nucleo (terrestre|de la tierra|externo|interno)|placas tectonicas|tectonica|sismos?|volcanes/, svg:() => {
    let o = ftT(400, 36, "Estructura interna de la Tierra", {a:"middle", fs:23, b:true});
    const cx = 250, cy = 465;
    [[355, "#8d6e63"], [345, "#e07a3f"], [190, "#f2a541"], [105, "#f7d154"]].forEach(([r, c]) => { o += `<path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}z" fill="${c}" stroke="${FT_TINTA}" stroke-width="1.5"/>`; });
    const lab = (r, ang, y, n, d) => { const a = ang * Math.PI / 180, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a); return NF.l(px.toFixed(1), py.toFixed(1), 618, y, FT_TINTA, 1.2) + ftT(626, y + 5, n, {fs:16, b:true}) + ftT(626, y + 24, d, {fs:13, c:FT_SUAVE}); };
    o += lab(350, 60, 100, "Corteza", "5 a 70 km de espesor") + lab(270, 40, 200, "Manto", "hasta unos 2900 km") + lab(150, 30, 300, "Núcleo externo", "líquido: hierro y níquel") + lab(60, 20, 400, "Núcleo interno", "sólido, unos 5000 °C");
    return ftSvg(o + NF.pie("Figura de Lapacho. Sin escala; valores aproximados.")); }},
  {id:"g-estaciones", mat:"geografia", t:"Estaciones del año en el hemisferio sur: traslación e inclinación del eje", k:/estaciones del ano|solsticios?|equinoccios?|movimientos? de (la tierra|traslacion|rotacion)|traslacion de la tierra/, svg:() => {
    let o = ftT(400, 34, "Las estaciones (hemisferio sur)", {a:"middle", fs:23, b:true});
    o += `<ellipse cx="400" cy="265" rx="290" ry="115" fill="none" stroke="${FT_GRIS}" stroke-width="2" stroke-dasharray="6 6"/>`;
    o += NF.c(400, 265, 42, "#fde68a", "#d4a514", 2.5) + ftT(400, 271, "Sol", {a:"middle", fs:15, b:true});
    const T = (x, y, f, txt, abajo) => NF.c(x, y, 24, "#cfe3f5", FT_AZUL, 2) + `<line x1="${x - 9}" y1="${y - 30}" x2="${x + 9}" y2="${y + 30}" stroke="${FT_TINTA}" stroke-width="2"/>`
      + ftT(x, abajo ? y + 50 : y - 56, f, {a:"middle", fs:14, b:true}) + ftT(x, abajo ? y + 68 : y - 38, txt, {a:"middle", fs:13});
    o += T(110, 265, "21 de diciembre", "verano en el sur", true) + T(690, 265, "21 de junio", "invierno en el sur", true) + T(400, 150, "21 de septiembre", "primavera en el sur", false) + T(400, 380, "21 de marzo", "otoño en el sur", true);
    o += ftT(400, 480, "El eje está inclinado unos 23,5°: por eso cambia cuánto Sol recibe cada hemisferio.", {a:"middle", fs:13, c:FT_SUAVE});
    return ftSvg(o); }},
  {id:"g-atmosfera", mat:"geografia", t:"Capas de la atmósfera", k:/atmosfera|capas de la atmosfera|capa de ozono|troposfera|estratosfera/, svg:() => {
    let o = ftT(400, 34, "Capas de la atmósfera", {a:"middle", fs:24, b:true});
    const C = [["Exosfera", "más de 600 km", "#eef0fb"], ["Termosfera", "85 a 600 km · auroras", "#e1e6f7"], ["Mesosfera", "50 a 85 km · se queman los meteoros", "#d3dcf3"], ["Estratosfera", "12 a 50 km · capa de ozono", "#c3d2ef"], ["Troposfera", "0 a 12 km · clima, nubes, vida", "#b2c7ea"]];
    C.forEach(([n, d, f], i) => { const y = 60 + i * 80; o += `<rect x="60" y="${y}" width="680" height="80" fill="${f}" stroke="#8fa3c6" stroke-width="1"/>` + ftT(90, y + 36, n, {fs:19, b:true}) + ftT(90, y + 60, d, {fs:14, c:FT_SUAVE}); });
    o += `<rect x="60" y="${60 + 3 * 80 + 52}" width="680" height="10" fill="#9fd0b4" opacity=".8"/>` + ftT(728, 60 + 3 * 80 + 48, "ozono", {a:"end", fs:13, b:true, c:FT_VERDE});
    o += `<path d="M560 460 L600 420 L630 440 L670 395 L740 460z" fill="#8d6e63"/>` + ftT(500, 455, "Aconquija: 5550 m", {a:"end", fs:13, c:FT_TINTA});
    return ftSvg(o + NF.pie("Figura de Lapacho. Alturas aproximadas; sin escala.")); }}
];
FIG_MAS.forEach(f => FIG_TEMA.push(f));

