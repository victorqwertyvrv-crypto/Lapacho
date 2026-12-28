/* ============================================================
   Redacción profesional: el tema con su artículo, concordancia y contracciones
   ============================================================ */
const TA_MASC = new Set(["psicoanalisis","karma","delta","sintoma","trauma","carisma","reuma","coma","tenis","cutis","extasis","problema","sistema","tema","clima","mapa","dia","idioma","programa","poema","teorema","esquema","planeta","cometa","diagrama","dilema","enigma","prisma","plasma","drama","panorama","aroma","magma","fantasma","telegrama","organigrama","crucigrama","fonema","morfema","lexema","sintagma","paradigma","dogma","estigma","axioma","lema","analisis","enfasis","parentesis","oasis","chasis","iris","virus","atlas","cactus","pez","ajedrez","juez","mes","gas","dios","origen","arroz","lapiz","maiz","tranvia","guardia","cometa","sofa","papa","pijama"]);
const TA_FEM = new Set(["pared","matriz","catastrofe","metropolis","polis","acropolis","necropolis","mano","radio","foto","moto","ley","luz","voz","imagen","red","piel","sal","sed","miel","nariz","raiz","cruz","paz","vez","fe","gente","mente","muerte","suerte","fuente","nube","llave","clase","base","fase","parte","sangre","nieve","noche","carne","calle","corriente","serie","especie","superficie","flor","mujer","labor","carcel","vocal","senal","catedral","moral","lente","tos","sien","hambre","ave","frente","torre","tarde","leche","fiebre","nave","clave","sede","tribu","libido","dinamo","cuenca","materia","energia","onda","fuerza","celula"]);
const TA_EL_FEM = new Set(["agua","area","aula","alma","arma","hambre","aguila","algebra","ave","hacha","habla","ancla","asma","ala","arca","alga","aria","aspa","hada","haba"]);
const TA_PROPIO = new Set(["tucuman","argentina","america","europa","asia","africa","oceania","roma","grecia","egipto","mesopotamia","espana","francia","inglaterra","china","japon","peru","chile","bolivia","paraguay","uruguay","brasil","mexico","buenos","cordoba","salta","jujuy","catamarca","mendoza","rosario","newton","galileo","darwin","mendel","einstein","kepler","ohm","faraday","maxwell","borges","cortazar","sarmiento","belgrano","guemes","rosas","peron","yrigoyen","alberdi","quiroga","shakespeare","cervantes","platon","aristoteles","kant","descartes","marx","freud","piaget","vigotsky","juan","san","santa","don","dona","socrates","mercosur","malvinas","python","scratch","excel","geogebra","arduino","epicuro","nietzsche","sartre","foucault","durkheim","weber","keynes","storni","hernandez","walsh","quevedo","lorca","neruda","homero","colon"]);
const TA_HIST = new Set(["revolucion","guerra","independencia","conquista","constitucion","organizacion","declaracion","batalla","congreso","asamblea","campana","generacion","decada","reforma","renacimiento","ilustracion","edad","imperio","virreinato","republica","confederacion","semana","primera","segunda","pacto","tratado","plan","era","noche","proceso","crisis","dia","sistema","via","cordillera","rio","mar","oceano","golfo","sierra","valle","llanura","meseta","puna","banco","fondo","organizacion","naciones","union","mercado","tratado"]);
const TA_NO_INF = new Set(["lugar","mar","hogar","azucar","nectar","altar","collar","militar","solar","polar","lunar","celular","molecular","nuclear","par","bar","poder","deber","placer","mujer","taller","cancer","alfiler","crater","caracter","eter","ser","saber","porvenir","elixir","nadir","zafir","bienestar","malestar","pilar","radar","dolar","yogur","amanecer","atardecer","quehacer","menester","lagar","telar","palomar","avatar","escolar","familiar","popular","regular","circular","vulgar","titular","similar","particular","angular"]);
const TA_ART = /^(el|la|los|las|un|una|unos|unas|lo|del|al|mi|mis|tu|tus|su|sus|nuestro|nuestra|nuestros|nuestras|este|esta|estos|estas|ese|esa|esos|esas|aquel|aquella|todo|toda|todos|todas)\s/i;
function taGeneroV146(w0){
  const w = norm(w0).replace(/[^a-zñ]/g, "");
  if (!w) return "m";
  if (TA_MASC.has(w) || /sistema$|grama$|tema$/.test(w)) return "m";
  if (TA_FEM.has(w)) return "f";
  if (/(cion|sion|xion|dad|tad|tud|umbre|ie|sis|itis|ez)$/.test(w)) return "f";
  if (/a$/.test(w)) return "f";
  return "m";
}
function taPlural(w0){
  const w = String(w0 || "");
  if (/[áéíóú]s$/i.test(w)) return false;
  const n = norm(w);
  if (!/s$/.test(n) || n.length <= 3 || TA_MASC.has(n) || /(sis|us|itis|polis)$/.test(n)) return false;
  return true;
}
function taSingular(w0){
  const n = norm(w0);
  if (/ces$/.test(n)) return n.slice(0, -3) + "z";
  if (/[^aeiou]es$/.test(n) && /(l|n|r|d|y|j|z)es$/.test(n)) return n.slice(0, -2);
  return n.slice(0, -1);
}
/* {txt, pl, f}: el tema listo para insertarlo en una oración («las leyes de Newton») */
function temaInfoV145(t){
  let s = String(t || "").trim().replace(/\s+/g, " ").replace(/\.$/, "");
  if (!s) return {txt:s, pl:false, f:false};
  if (/^[«"“]/.test(s)) return {txt:s, pl:false, f:false};
  if (/^[¿¡]/.test(s)) return {txt:`«${s}»`, pl:false, f:false};
  if (TA_ART.test(s)){
    const w = s.split(" ")[0].toLowerCase();
    return {txt:s.charAt(0).toLowerCase() + s.slice(1), pl:/s$/.test(w), f:/^(la|las|una|unas)$/.test(w)};
  }
  const ci = s.indexOf(":"), head = ci > 0 ? s.slice(0, ci) : s, tail = ci > 0 ? s.slice(ci) : "";
  let partes = head.split(/\s*,\s*|\s+y\s+|\s+e\s+(?=[iíh])/);
  if (partes.length < 2 || partes.length > 4 || partes.some(p => !p || p.split(" ").length > 4)) partes = [head];
  const seps = partes.length > 1 ? head.match(/\s*,\s*|\s+y\s+|\s+e\s+(?=[iíh])/g) : [];
  let pl = partes.length > 1, f = true;
  const out = partes.map(p => {
    const r = taParte(p);
    if (r.pl) pl = true;
    if (!r.f) f = false;
    return r.txt;
  });
  let txt = out[0];
  for (let i = 1; i < out.length; i++) txt += (seps[i - 1] || " y ").replace(/\s*,\s*/, ", ") + out[i];
  return {txt:txt + tail, pl, f};
}
function taParteV143(p){
  const ws = p.split(" "), w0 = ws[0], n0 = norm(w0).replace(/[^a-z0-9ñ]/g, "");
  const acron = /^[A-ZÁÉÍÓÚÑ]{2,}/.test(w0);
  const capLuego = ws.slice(1).some(w => /^[A-ZÁÉÍÓÚÑ]/.test(w));
  const capSig = ws[1] && /^[A-ZÁÉÍÓÚÑ]/.test(ws[1]);
  /* «colon» es también una parte del intestino: solo «Colón», con tilde, es el navegante */
  const propio = TA_PROPIO.has(n0) && /^[A-ZÁÉÍÓÚÑ]/.test(w0) && (n0 !== "colon" || /ó/.test(w0));
  if (propio && n0 === "malvinas") return {txt:`las ${p}`, pl:true, f:true};
  if (propio && n0 === "mercosur") return {txt:`el ${p}`, pl:false, f:false};
  if (n0 === "quijote" && ws.length === 1) return {txt:"el Quijote", pl:false, f:false};
  /* pueblos: «los incas», «los diaguitas» */
  if (/^(incas|mayas|aztecas|diaguitas|quechuas|aimaras|celtas|persas|lules|vilelas|tonocotes|calchaquies|guaranies|mapuches|wichis|onas|yamanas|comechingones|huarpes|pampas)$/.test(n0) && !(n0 === "pampas" && !/^P/.test(w0))) return {txt:`los ${p.charAt(0).toLowerCase() + p.slice(1)}`, pl:true, f:false};
  /* la enfermedad lleva el apellido de Carlos Chagas: «el Chagas» */
  if (n0 === "chagas" && !legado300(val("tema"))) return {txt:`el C${p.slice(1)}`, pl:false, f:false};
  if (/^\d|^[IVXLC]+$/.test(w0)) return {txt:p, pl:false, f:false};
  if (propio) return {txt:p, pl:false, f:false};
  const keepCap = acron || capSig || (TA_HIST.has(n0) && capLuego) || /^(imperio|virreinato|renacimiento|ilustracion|reforma|independencia)$/.test(n0) && /^[A-ZÁÉÍÓÚÑ]/.test(w0);
  const cuerpo = keepCap ? p : p.charAt(0).toLowerCase() + p.slice(1);
  if (!acron && /^.{2,}(ar|er|ir)$/.test(n0) && !TA_NO_INF.has(n0)) return {txt:cuerpo, pl:false, f:false};
  if (acron){
    if (/^(its|tic|pymes?|ong)s?$/.test(n0) && !/^(pyme|ong)$/.test(n0)) return {txt:`las ${p}`, pl:true, f:true};
    const f = /^(esi|ive|ile|onu|oea|oms|oit|unesco|otan|ue|urss|ia|rae|auh|cgt|afip|arca|anses|pyme|ong|rcp|ede|ley|afa|fifa|nasa|cia|tv|pc)$/.test(n0); return {txt:`${f ? "la" : "el"} ${p}`, pl:false, f};
  }
  const pl = taPlural(w0);
  const g = taGenero(pl ? taSingular(w0) : w0);
  const art = pl ? (g === "f" ? "las" : "los") : g === "f" ? (TA_EL_FEM.has(n0) ? "el" : "la") : "el";
  return {txt:`${art} ${cuerpo}`, pl, f:g === "f"};
}
const temaArt = t => temaInfo(t).txt;
const taLista = arr => listaNatural([...new Set((arr || []).filter(Boolean))].map(temaArt));
const taVerbo = (t, sg, pl) => (temaInfo(t).pl ? pl : sg);
/* «de el» → «del», «a el» → «al»; acentos de imperativos mal puestos */
function contraer(s){
  return String(s == null ? "" : s)
    /* «e» delante de «i» o «hi»: «causas e intereses» (no en «y hielo» ni «y iPhone») */
    .replace(/(\S) y (?=h?[ií](?![aeoáéóP]))/gi, "$1 e ")
    /* «el» en minúscula es artículo y se contrae también ante mayúscula («del Estado»); «El» de un nombre propio («de El Salvador») no */
    .replace(/(^|[\s(«“])([Dd]e) el (?=[a-záéíóúñ0-9A-ZÁÉÍÓÚÑ])/g, "$1$2l ")
    .replace(/(^|[\s(«“])([Aa]) el (?=[a-záéíóúñ0-9A-ZÁÉÍÓÚÑ])/g, "$1$2l ")
    .replace(/\b([Dd])á (un|una|dos|tres|ejemplos?)\b/g, "$1a $2");
}
function gramFill(s, t){
  const seg = String(s).split("{t}");
  if (seg.length === 1) return contraer(s);
  const A = temaArt(t);
  let r = seg[0];
  for (let i = 1; i < seg.length; i++){
    const inicio = !r.trim() || (/[.!?]\s*$/.test(r));
    r += (inicio ? cap(A) : A) + seg[i];
  }
  return contraer(r);
}

/* ============================================================
   Rúbrica con descriptores propios para cada criterio
   ============================================================ */
const RUB_DESC = [
  {k:/conceptos y el vocabulario/, d:["Usa los conceptos con precisión, los relaciona entre sí y los aplica a situaciones nuevas", "Usa correctamente los conceptos y el vocabulario específico", "Usa algunos conceptos con imprecisiones o los confunde", "Recurre al lenguaje cotidiano sin usar los conceptos trabajados"]},
  {k:/unidades/, d:["Expresa todos los resultados con sus unidades, controla los órdenes de magnitud y explica si son razonables", "Expresa los resultados con las unidades correctas", "Omite o confunde las unidades en algunos resultados", "Presenta números sin unidades ni análisis"]},
  {k:/^fundamenta sus respuestas/, d:["Fundamenta cada respuesta con los conceptos y con evidencias de lo observado o leído", "Fundamenta sus respuestas con argumentos pertinentes", "Da razones generales o parciales, sin vincularlas con los conceptos", "Responde sin justificar"]},
  {k:/trabajo grupal/, d:["Asume su rol, aporta ideas y ayuda a organizar el trabajo del grupo", "Cumple su rol y respeta los acuerdos de trabajo", "Participa cuando se lo solicitan", "Participa poco o dificulta el trabajo del grupo"]},
  {k:/revisa y mejora/, d:["Incorpora las devoluciones y mejora su producción por iniciativa propia", "Corrige su producción a partir de las devoluciones", "Corrige parcialmente lo señalado", "No modifica su producción después de la devolución"]},
  {k:/ubica los procesos/, d:["Ubica los procesos con precisión y explica relaciones multicausales entre ellos", "Ubica los procesos en el tiempo y relaciona causas y consecuencias", "Ubica algunos hechos, pero enumera causas sin relacionarlas", "Confunde la cronología y no establece relaciones"]},
  {k:/mapas, graficos y datos/, d:["Interpreta mapas, gráficos y datos y los relaciona con la problemática estudiada", "Interpreta correctamente mapas, gráficos y datos", "Lee la información de forma parcial o con errores", "Describe sin interpretar la información"]},
  {k:/modelos o formulas/, d:["Elige el modelo o la fórmula adecuada, la justifica y explica sus límites", "Representa los fenómenos con modelos o fórmulas adecuados", "Usa modelos o fórmulas con errores de representación", "No logra representar el fenómeno"]},
  {k:/estructuras y funciones/, d:["Relaciona estructuras y funciones y las vincula con el ambiente y la salud", "Relaciona estructuras y funciones en sus explicaciones", "Nombra estructuras sin relacionarlas con su función", "Confunde estructuras y funciones"]},
  {k:/textos coherentes/, d:["Produce textos coherentes y cohesivos, ajustados al género y revisados por iniciativa propia", "Produce textos coherentes, cohesivos y ajustados a la normativa", "Produce textos con problemas de cohesión o de normativa que no impiden comprenderlos", "Produce textos poco comprensibles"]},
  {k:/estrategias adecuadas/, d:["Elige estrategias eficaces, compara alternativas y valida sus resultados", "Elige estrategias adecuadas y valida sus resultados", "Resuelve con ayuda o sin verificar los resultados", "No logra elegir una estrategia de resolución"]},
  {k:/argumenta sus posiciones/, d:["Argumenta con razones y evidencias, y retoma las posiciones de los demás", "Argumenta sus posiciones y escucha las de los demás", "Expresa opiniones con pocas razones", "Expresa opiniones sin fundamentarlas"]}
];
function rubricaDesc(c){
  const n = norm(c);
  const r = RUB_DESC.find(x => x.k.test(n));
  if (r) return r.d;
  return ["Lo logra con precisión y autonomía, y explica cómo lo hizo", "Lo logra de forma adecuada", "Lo logra en parte o con ayuda", "Todavía no lo logra"];
}

/* ============================================================
   Contexto para la clase (disparador local, recursos y preguntas)
   ============================================================ */
const PREG_AREA = {
  cn:["¿Qué creen que va a pasar? ¿Por qué?", "¿Qué variables intervienen y cómo podríamos medirlas?", "¿Coincidió con lo que anticiparon? ¿Cómo lo explican ahora?"],
  mat:["¿Cómo lo pensaron? ¿Hay otra forma de resolverlo?", "¿Cómo saben que el resultado es correcto?", "¿Qué tienen en común estos problemas?"],
  cs:["¿Quiénes participaron y qué intereses tenían?", "¿Por qué creen que ocurrió así? ¿Hay una sola causa?", "¿Qué dice la fuente y qué dice de quien la escribió?"],
  lengua:["¿Qué pistas da el texto para anticipar lo que va a pasar?", "¿Qué dice el texto y qué tenemos que inferir?", "¿Qué recursos usa el autor y para qué?"]
};
const PROCED = {
  cn:"Procedimientos: formulación de hipótesis, registro de datos en tablas con sus unidades, interpretación de gráficos y resolución de situaciones problemáticas.",
  mat:"Procedimientos: resolución de problemas con distintas estrategias, uso del lenguaje simbólico y verificación de resultados.",
  cs:"Procedimientos: lectura y análisis de fuentes, ubicación temporal y espacial de los procesos y elaboración de explicaciones multicausales.",
  lengua:"Procedimientos: lectura comprensiva, reconocimiento de los recursos del texto, escritura de borradores y revisión."
};
/* Problemas de entrada para matemática: se resuelven antes de cualquier explicación */
const MAT_PROB = [
  {k:"ecuacion ecuaciones algebraico algebra incognita primer grado lineales", q:"Pensé un número, lo multipliqué por 3 y le sumé 7: me dio 25. ¿Qué número pensé? ¿Cómo lo averiguaron?"},
  {k:"funcion funciones lineal afin pendiente grafico ordenada", q:"Un remís cobra un monto fijo al subir y otro por cada cuadra. ¿Cómo podemos calcular cuánto cuesta un viaje de cualquier distancia? ¿Y representarlo en un gráfico?"},
  {k:"porcentaje porcentajes descuento descuentos interes aumento", q:"En un negocio, unas zapatillas de 40.000 pesos tienen 25 % de descuento; en otro, las mismas cuestan 32.000 pesos. ¿Dónde conviene comprarlas? ¿Cuánto se ahorra?"},
  {k:"proporcionalidad proporcion razon escala regla", q:"Si con 3 kilos de harina se hacen 60 empanadas, ¿cuántas se hacen con 5 kilos? ¿Y con medio kilo?"},
  {k:"fraccion fracciones racionales racional decimales", q:"Si se reparten 3 pizzas entre 4 amigos, ¿cuánto le toca a cada uno? ¿Y si son 5 pizzas entre 8? ¿En qué caso le toca más a cada uno?"},
  {k:"enteros negativos numeros recta", q:"A las 7 de la mañana el termómetro marcaba -3 °C y a las 3 de la tarde, 12 °C. ¿Cuántos grados subió la temperatura?"},
  {k:"area perimetro superficie geometria figuras", q:"¿Cuántas baldosas de 30 cm de lado hacen falta para cubrir el piso del aula? ¿Cómo lo calcularían sin contarlas una por una?"},
  {k:"pitagoras triangulo rectangulo trigonometria", q:"Una escalera apoyada en la pared llega a una ventana a 4 m de altura y su base queda a 3 m de la pared. ¿Cuánto mide la escalera?"},
  {k:"potencia potencias raiz exponencial", q:"Si cada persona le cuenta un rumor a otras dos por día, ¿cuántas personas nuevas se enteran el quinto día?"},
  {k:"estadistica media promedio moda mediana grafico datos encuesta", q:"¿Cómo podríamos averiguar cuál es el deporte preferido del curso y mostrarlo para que se entienda de un vistazo?"},
  {k:"probabilidad azar dados", q:"Al tirar dos dados y sumar los puntos, ¿es más fácil sacar 7 o sacar 12? ¿Por qué?"},
  {k:"sistemas ecuaciones", q:"En un corral hay gallinas y chanchos: en total hay 20 cabezas y 56 patas. ¿Cuántos animales de cada tipo hay?"}
];
function matProbDeV141(terms){
  const a = MAT_PROB.map(x => ({x, s:puntajePalabras(terms, x.k)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s)[0];
  return a ? a.x.q : "";
}
const esProced = l => /^(procedimientos|actitudes|valores)\s*:/i.test(String(l || "").replace(/^\s*(?:[-•*·]|\d+[.)])\s+/, ""));
function ctxClase(ctx, items){
  const area = LB_AREA(ctx.materia);
  if (!area) return null;
  const tema = ctx.tema || "";
  const pesos = pesosDe([[tema, 3], [(items || []).join(" "), 1]]);
  const I = lugarInfo(val("lugar") || val("institucion"));
  CTX_MAT.m = ctx.materia || ""; let c; try { c = contextoLocal(area, pesos, I, tema, ""); } finally { CTX_MAT.m = null; }
  const generico = /^una foto o un video corto de un lugar conocido/.test(c.ver);
  const terms = (items || []).filter(x => !esProced(x)).map(x => lcFirst(sinPunto(x)));
  const T = terms.length ? terms : [tema];
  const sim = (tema && simsDe(ctx.materia, [tema])[0]) || simsDe(ctx.materia, T)[0] || null, antic = area === "cn" ? anticipaDe([tema, ...T], ctx.materia || "") : null, cat = (tema && recursoCatalogo(ctx.materia, [tema], false)) || recursoCatalogo(ctx.materia, T, false);
  return {area, local:generico ? null : c, prob:area === "mat" ? matProbDe([tema, ...T]) : "", sim, cat, antic, an:analogiaDe([tema, ...T]), terms:T, lugar:I.lugar};
}
/* Bibliografía base: documentos oficiales y recursos que la planificación efectivamente usa */
function bibliografiaBase(ctx, extra){
  const L = [];
  const D = ctx.materia ? napDe(ctx.materia, ctx.anio) : null;
  if (D && D.fuente){ const m = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(D.fuente[0]); L.push(m ? `${m[2]}. ${m[1]}. Disponible en ${D.fuente[1]}` : `${D.fuente[0]}. Disponible en ${D.fuente[1]}`); }
  if (state.modo === "proyecto") L.push("UNICEF y Ministerio de Educación de Tucumán. El Aprendizaje Basado en Proyectos en PLaNEA.");
  (extra || []).filter(Boolean).forEach(c => L.push(`${c.f}. ${simTitulo(c.t)}.${c.u ? ` Disponible en ${c.u}` : ""}`));
  L.push("Manual o textos de lectura del curso: [completar autor (año), título y editorial].");
  return toList([...new Set(L)]);
}
function mejorarClaseBaseV143(o, ctx){
  if (!o) return o;
  const modo = state.modo;
  if (!o.bibliografia) o.bibliografia = bibliografiaBase(ctx, modo === "anual" ? [] : (() => { const C0 = ctxClase(ctx, itemsLista(o.contenidos || "")); return C0 ? [C0.sim, C0.cat] : []; })());
  if (modo === "anual") return o;
  const items = itemsLista(o.contenidos || "");
  const C = ctxClase(ctx, items);
  if (!C) return o;
  if (o.contenidos && PROCED[C.area] && !o.contenidos.split("\n").some(esProced)) o.contenidos += "\n- " + PROCED[C.area];
  if (modo !== "clase") return o;
  const T = taLista(C.terms.slice(0, 3)), pregs = PREG_AREA[C.area];
  const L = s => itemsLista(s || "");
  if (C.area === "cn"){
    const ini = L(o.inicio);
    if (C.local) ini[0] = `Se muestra ${C.local.ver} y se pregunta: ${lbComillas(C.local.q)} Cada estudiante anota su respuesta en la carpeta.`;
    else if (C.antic) ini[0] = `Se plantea al grupo una situación para anticipar: ${lbComillas(C.antic.q)} Cada estudiante anota su respuesta en la carpeta.`;
    if (ini[1]) ini[1] = "Las respuestas se registran en el pizarrón como hipótesis iniciales, sin corregirlas, para retomarlas al cierre.";
    o.inicio = toList(ini.map(contraer).map(lbPunto));
  }
  if (C.area === "cs" && C.local){
    const ini = L(o.inicio);
    ini[0] = `Se muestra ${C.local.ver} y se pregunta: ${lbComillas(C.local.q)} Después se presenta una fuente de época vinculada con ${temaArt(ctx.tema)}: ¿qué época creen que representa?, ¿quiénes aparecen?, ¿qué está pasando?`;
    o.inicio = toList(ini.map(contraer).map(lbPunto));
  }
  if (C.area === "mat" && C.prob){
    const ini = L(o.inicio);
    ini[0] = `Se plantea un problema para resolver en parejas, sin explicación previa: ${lbComillas(C.prob)}`;
    o.inicio = toList(ini.map(contraer).map(x => /»$/.test(x) ? x : lbPunto(x)));
  }
  if (ctx.materia === "fisica"){
    const des = L(o.desarrollo);
    const medio = C.sim ? `En pequeños grupos trabajan con la simulación «${simTitulo(C.sim.t)}» (${C.sim.f}): antes de cambiar cada variable anotan qué esperan que pase y después lo comparan con lo que muestra la simulación`
      : C.antic && C.antic.exp ? `Experiencia: ${C.antic.exp}. Antes de hacerla, cada grupo anota qué espera que pase; después lo compara con lo observado`
      : C.an ? `Analogía: ${C.an}. En grupos anticipan qué pasaría en cada caso y discuten en qué se parece al fenómeno y en qué no`
      : "En pequeños grupos realizan una experiencia sencilla con materiales del aula: antes de hacerla anotan qué esperan que pase y después lo comparan con lo observado";
    o.desarrollo = toList([medio, des[1] || "Identifican las magnitudes que intervienen, registran los datos en una tabla y anotan las unidades",
      `Puesta en común de las diferencias entre lo anticipado y lo observado (conflicto cognitivo). El docente sistematiza en el pizarrón ${T}, con su vocabulario, sus unidades y sus representaciones`,
      des[3] || "Resuelven dos o tres situaciones problemáticas de complejidad creciente y comparan procedimientos entre grupos",
      `Preguntas para orientar: ${pregs.map(lbComillas).join(" ")}`].map(contraer).map(x => /»$/.test(x) ? x : lbPunto(x)));
    const rec = L(o.recursos).filter(r => !/simulador phet/i.test(r) && !(C.sim && /^materiales para la experiencia/i.test(r)));
    if (C.sim) rec.splice(1, 0, `Simulación «${simTitulo(C.sim.t)}» (${C.sim.f}): ${C.sim.u}`);
    else rec.splice(1, 0, "Simulación o recurso digital sobre el tema, probado antes de la clase");
    if (C.cat && !(C.sim && C.cat.u === C.sim.u)) rec.push(`«${C.cat.t}» (${C.cat.f})`);
    o.recursos = toList(rec);
  } else if (pregs){
    const des = L(o.desarrollo);
    const rep0 = reparto(minutos(val("tiempo"))), tope = Math.max(3, Math.round((rep0 ? rep0.des : 50) / 10));
    while (des.length > tope - 1 && des.length >= 2){ const b = des.pop(), a = des.pop(); des.push(`${sinPunto(a)}; después, ${lcFirst(b)}`); }
    if (!des.some(d => /^Preguntas para orientar/i.test(d))) des.push(`Preguntas para orientar: ${pregs.map(lbComillas).join(" ")}`);
    o.desarrollo = toList(des.map(contraer).map(x => /»$/.test(x) ? x : lbPunto(x)));
  }
  return o;
}

/* Ficha, ticket y rúbrica de la clase */
function mejorarExtraBase(o, ctx, t, items, crit){
  const its = items.filter(x => !esProced(x));
  o.rubrica = ["Criterio | Destacado | Logrado | En proceso | Inicial", ...crit.slice(0, 4).map(c => [c, ...rubricaDesc(c)].join(" | "))].join("\n");
  const consiste = x => `en qué ${taVerbo(x, "consiste", "consisten")} ${temaArt(lcFirst(x))}`;
  o.ticket = [`¿Qué fue lo más importante que aprendiste hoy sobre ${t}?`,
    its[0] ? `Explicá con un ejemplo ${consiste(its[0])}.` : `Da un ejemplo de la vida cotidiana relacionado con ${t}.`,
    "¿Qué te costó más? ¿Qué pregunta te quedó?"].map(contraer).join("\n");
  const gr = grupoDe(ctx.materia), C = ctxClase(ctx, its);
  const obs = C && C.local ? `Observá la imagen que muestra tu docente y respondé: ${lbComillas(C.local.q)} Explicá por qué lo pensás.`
    : C && C.prob ? `Resolvé con la estrategia que quieras: ${lbComillas(C.prob)} Después explicá cómo lo pensaste.`
    : C && C.antic ? `Respondé antes de la actividad: ${lbComillas(C.antic.q)} Explicá por qué lo pensás.`
    : `Observá la situación sobre ${t} que presenta tu docente y respondé: ¿qué creés que ocurre? ¿Por qué?`;
  o.ficha = [obs,
    ...its.slice(0, 2).map(c => `Explicá con tus palabras ${consiste(c)} y da un ejemplo de la vida cotidiana.`),
    FICHA_PRACTICA[gr],
    `Justificá con tus palabras por qué conocer ${t} sirve para entender algo que pasa cerca de tu casa o de la escuela.`,
    "Escribí dos cosas que aprendiste hoy y una pregunta que te quedó."].map(contraer).join("\n");
  ["dua_rep", "dua_imp", "esi", "eai", "edig"].forEach(k => { if (o[k]) o[k] = contraer(o[k]); });
  return o;
}

/* Simulaciones PhET (Universidad de Colorado), en español y gratuitas. Enlaces revisados el 2026-10-23 */
const PHET = "PhET, Universidad de Colorado";
const phet = (slug, t, k) => R(["fisica"], t, `https://phet.colorado.edu/es/simulations/${slug}`, PHET, "simulacion phet " + k);
CATALOGO.push(
  phet("forces-and-motion-basics", "Fuerzas y movimiento: fundamentos", "fuerza fuerzas newton dinamica inercia rozamiento masa aceleracion"),
  phet("forces-and-motion", "Fuerzas y movimiento", "fuerza fuerzas newton dinamica aceleracion masa rozamiento graficos"),
  phet("moving-man", "El hombre móvil", "movimiento posicion velocidad aceleracion cinematica graficos mru mruv"),
  phet("projectile-motion", "Movimiento de un proyectil", "tiro oblicuo proyectil cinematica velocidad gravedad caida libre"),
  phet("energy-skate-park-basics", "Energía en la pista de patinaje: intro", "energia mecanica cinetica potencial conservacion rozamiento"),
  phet("energy-skate-park", "Energía en la pista de patinaje", "energia mecanica cinetica potencial conservacion trabajo rozamiento"),
  phet("pendulum-lab", "Laboratorio de péndulo", "pendulo periodo oscilacion gravedad energia"),
  phet("masses-and-springs", "Masas y resortes", "resorte elasticidad hooke energia oscilacion fuerza"),
  phet("hookes-law", "Ley de Hooke", "resorte hooke elasticidad fuerza dinamometro"),
  phet("energy-forms-and-changes", "Formas y cambios de energía", "energia transformacion calor temperatura termica fuentes"),
  phet("states-of-matter", "Estados de la materia", "estados materia particulas temperatura cambios fusion solidificacion"),
  phet("gas-properties", "Propiedades de los gases", "gases presion volumen temperatura particulas"),
  phet("fluid-pressure-and-flow", "Presión del fluido y flujo", "presion fluidos caudal hidrostatica"),
  phet("under-pressure", "Bajo presión", "presion hidrostatica fluidos densidad"),
  phet("density", "Densidad", "densidad masa volumen flotacion"),
  phet("friction", "Fricción", "rozamiento friccion calor temperatura particulas"),
  phet("circuit-construction-kit-dc", "Kit de construcción de circuitos: CC", "circuito circuitos corriente tension resistencia serie paralelo ohm"),
  phet("ohms-law", "Ley de Ohm", "ohm corriente tension resistencia"),
  phet("john-travoltage", "Travoltaje", "carga electrica electrostatica descarga"),
  phet("faradays-law", "Ley de Faraday", "induccion electromagnetica iman bobina faraday magnetismo"),
  phet("generator", "Generador", "generador induccion electricidad turbina iman energia"),
  phet("wave-on-a-string", "Onda en una cuerda", "ondas onda frecuencia amplitud longitud propagacion mecanicas"),
  phet("bending-light", "Doblando la luz", "luz refraccion reflexion optica"),
  phet("gravity-and-orbits", "Gravedad y órbitas", "gravedad gravitacion orbita planetas sistema solar")
);
const simTitulo = t => String(t || "").replace(/^Simulaci[oó]n:\s*/i, "");

/* ============================================================
   Notas con formato de carta formal (lugar y fecha, destinatario, referencia, saludo, cuerpo y cierre)
   ============================================================ */
const fechaCarta = iso => { const d = fechaDe(iso || hoyIso()); return d ? `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}` : ""; };
const nombreNatural = n => { const s = String(n || "").trim(); return s.includes(",") ? s.split(",").map(x => x.trim()).filter(Boolean).reverse().join(" ") : s; };
function localidadNotaV122(escuela){
  const L = lugarInfo(val("lugar") || escuela || val("institucion") || "");
  return L.lugar || "________________";
}
const lineaLugarFecha = (escuela, iso) => `${localidadNota(escuela)}, ${fechaCarta(iso)}`;
/* Secciones de una carta: sin títulos, con el lugar y la fecha a la derecha */
function seccionesCarta(o){
  const out = [{h:"", sinH:true, der:true, body:o.lugarFecha}];
  if (o.dest && o.dest.length) out.push({h:"", sinH:true, body:o.dest.join("\n")});
  if (o.ref) out.push({h:"", sinH:true, ref:true, body:`Ref.: ${o.ref}`});
  out.push({h:"", sinH:true, body:o.cuerpo});
  return out;
}
const SALUDO_FORMAL = "De mi mayor consideración:";

/* ---------- Nota para la familia ---------- */
const NOTAS_FAM2 = {
  bajo:{t:"Aviso de bajo rendimiento", ref:x => `Rendimiento en ${x.mat}`, txt:(a, x) => [
    `Me dirijo a ustedes, en mi carácter de docente de ${x.mat} de ${x.curso}, para informarles que ${a} presenta dificultades para alcanzar los aprendizajes previstos en el espacio${x.nota != null ? `; su calificación actual es ${fmtN(x.nota)}` : ""}.`,
    "Con el propósito de acompañar su trayectoria, les propongo revisar en casa las actividades pendientes y sostener un momento de estudio durante la semana. En clase continuaré ofreciéndole orientación y espacios de consulta.",
    "Quedo a disposición para conversar personalmente si lo consideran necesario."]},
  citacion:{t:"Citación", ref:() => "Citación", txt:(a, x) => [
    `Me dirijo a ustedes para solicitarles que se acerquen a la escuela el día ${x.fecha || "____________"} a las ${x.hora || "______"} horas, a fin de conversar sobre la trayectoria escolar de ${a} en ${x.mat}${x.detalle ? ` (${x.detalle})` : ""}.`,
    "Si no pudieran asistir en ese horario, les pido que se comuniquen con la escuela para acordar otro encuentro."]},
  tareas:{t:"Actividades pendientes", ref:x => `Actividades pendientes en ${x.mat}`, txt:(a, x) => [
    `Me dirijo a ustedes para informarles que ${a} adeuda la entrega de ${x.detalle || "actividades"} de ${x.mat}.`,
    `Estas producciones forman parte de la evaluación del período, por lo que les solicito que acompañen a ${a.split(" ")[0]} para completarlas ${x.fecha ? `antes del ${x.fecha}` : "a la brevedad"}. Ante cualquier dificultad, puede consultarme en clase.`]},
  faltas:{t:"Aviso de inasistencias", ref:x => `Inasistencias en ${x.mat}`, txt:(a, x) => [
    `Me dirijo a ustedes para informarles que ${a} registra ${coma(x.faltas)} ${x.faltas === 1 ? "inasistencia" : "inasistencias"} en ${x.mat} en lo que va del ${x.per}.`,
    "La asistencia regular es necesaria para sostener los aprendizajes. Les solicito su colaboración para que asista con regularidad y que informen a la escuela los motivos de las ausencias, con la documentación que corresponda."]},
  felicitacion:{t:"Reconocimiento", ref:x => `Reconocimiento del desempeño en ${x.mat}`, txt:(a, x) => [
    `Me dirijo a ustedes con mucho gusto para destacar el desempeño de ${a} en ${x.mat}${x.detalle ? `, en especial en ${x.detalle}` : ""}.`,
    "Su compromiso, su participación y la calidad de su trabajo en clase son un aporte valioso para todo el grupo. Les hago llegar mis felicitaciones y les agradezco el acompañamiento que realizan desde casa."]}
};
function datosNotaFam(c){
  const V = famVals(), a = alumnosActivos(c).find(x => x.id === CUR.famAid) || {}, p = perVer(c);
  return {a, nom:nombreNatural(a.n) || "su hijo o hija", x:{mat:nombreMateria(c.materia) || "el espacio curricular", curso:c.curso || "el curso", nota:notaEfectiva(c, a.id, p) ?? promPeriodo(c, a.id, p), faltas:asisResumen(c, a.id, p).faltas, per:REGIMENES[c.regimen].nombre,
    fecha:V.f ? agFechaL(V.f) : "", hora:V.h, detalle:V.d.trim().replace(/\.$/, "")}};
}
function textoNotaFam2(c){
  const {nom, x} = datosNotaFam(c), tpl = NOTAS_FAM2[CUR.famTpl] || NOTAS_FAM2.bajo;
  return [SALUDO_FORMAL, ...tpl.txt(nom, x), "Sin otro particular, los saludo atentamente."].join("\n\n");
}
function modeloNotaFam2(c){
  const {nom, x} = datosNotaFam(c), tpl = NOTAS_FAM2[CUR.famTpl] || NOTAS_FAM2.bajo, doc = c.docente || val("docente") || "";
  const cuerpo = ($("fm-txt") || {}).value || textoNotaFam2(c);
  return {inst:c.escuela, titulo:"Nota a la familia", subtitulo:tpl.t, faltaSub:"",
    datos:[],
    secs:[...seccionesCarta({lugarFecha:lineaLugarFecha(c.escuela), dest:["Señores padres, madres o responsables", `de ${nom} (${x.curso})`, "S/D"], ref:tpl.ref(x), cuerpo:cuerpo.split("\n").filter(l => l.trim()).join("\n")}),
      {h:"", sinH:true, der:true, body:`______________________________\n${doc || "Firma y aclaración"}\nDocente de ${x.mat}`},
      {h:"Notificación de la familia", body:`Me notifico de la nota del ${fechaCortaIso(hoyIso())} (Ref.: ${tpl.ref(x)}).\nFirma: ______________________   Aclaración: ______________________   Fecha: ____/____/______`}],
    firmas:null};
}

/* ---------- Mensajes de WhatsApp ---------- */
const saludoHora = () => { const h = new Date().getHours(); return h < 13 ? "Buen día" : h < 20 ? "Buenas tardes" : "Buenas noches"; };
const WA_MSJ2 = {
  tarea:["Tarea no entregada", x => `${saludoHora()}. ${x.yo}. Les escribo para avisarles que ${x.nom} no entregó ${x.det || "el último trabajo práctico"}. Les pido que acompañen a ${x.nom.split(" ")[0]} para que se ponga al día; si tiene dudas, puede consultarme en clase. Muchas gracias.`],
  faltas:["Inasistencias", x => `${saludoHora()}. ${x.yo}. Les escribo porque ${x.nom} registra ${coma(x.faltas)} ${x.faltas === 1 ? "inasistencia" : "inasistencias"} en ${x.mat} en lo que va del ${x.per}. Si hay algún motivo, les pido que me lo comuniquen, así organizamos cómo se pone al día. Muchas gracias.`],
  eval:["Recordatorio de evaluación", x => `${saludoHora()}. ${x.yo}. Les recuerdo que ${x.prox ? `el ${x.prox.f} ${x.nom} tiene ${/^evaluaci/i.test(x.prox.t) ? lcFirst(x.prox.t) : `una evaluación (${x.prox.t})`}, en ${x.mat}` : `en los próximos días ${x.nom} tiene una evaluación de ${x.mat}`}. Conviene que repase los temas trabajados en la carpeta. Muchas gracias por acompañar.`],
  bajo:["Nota por debajo", x => `${saludoHora()}. ${x.yo}. Les escribo porque a ${x.nom} le están costando los temas de ${x.mat}${x.nota != null ? `: por ahora su nota del ${x.per} es ${fmtN(x.nota)}` : ""}. En clase podemos repasar lo que quedó pendiente; en casa ayuda mucho que tenga un rato de estudio durante la semana. Si quieren, lo conversamos. Muchas gracias.`],
  mesa:["Mesa de examen", x => `${saludoHora()}. ${x.yo}. Les escribo porque ${x.nom} todavía no aprobó ${x.mat} y tiene que rendirla en ${x.mesa.n}. ${x.mesa.enc ? `Los encuentros de apoyo son ${x.mesa.enc}. ` : ""}${x.mesa.f ? `La mesa es el ${x.mesa.f}.` : "La fecha de la mesa se la va a confirmar la escuela."}${x.mesa.cont ? ` Tiene que preparar: ${x.mesa.cont}.` : ""} Cualquier duda, me escriben. Muchas gracias.`],
  reunion:["Pedir una reunión", x => `${saludoHora()}. ${x.yo}. Me gustaría conversar con ustedes sobre cómo viene ${x.nom} en ${x.mat}. ¿Podrían acercarse a la escuela? Díganme qué día y en qué horario les queda bien, así lo organizamos. Muchas gracias.`],
  felicitar:["Felicitación", x => `${saludoHora()}. ${x.yo}. Quería contarles que ${x.nom} viene trabajando muy bien en ${x.mat}, con compromiso y participación. Los felicito y les agradezco el acompañamiento desde casa.`]
};

/* ---------- Nota de reclamo a la Junta ---------- */
function modeloReclamo2(k){
  const M = modeloReclamoBase(k), j = juntaLeer(), s = (j.seg || {})[k] || {}, v = (j.vac || []).find(x => kDe(x) === k) || {}, sn = {...(s.snap || {}), ...v}, m = materiaJuntaDe(sn);
  const tCargo = M.secs.find(x => x.h === "Cargo"), tCrono = M.secs.find(x => x.h === "Cronología");
  const mat = (m && m.materia) || sn.materia || sn.cargo || "";
  const cuerpo = [SALUDO_FORMAL,
    `Me dirijo a esa Junta, en mi carácter de docente inscripto/a en el padrón de ${mat || "____________"}, con el objeto de solicitar información sobre la cobertura del cargo que se detalla a continuación, al que me postulé a través del SIME, y, si correspondiera, su revisión conforme al orden de mérito vigente.`].join("\n\n");
  return {inst:val("docente") || "Nota a la Junta de Clasificación", titulo:"Nota de reclamo", subtitulo:"Solicitud de información y revisión de la cobertura de un cargo", faltaSub:"",
    datos:[],
    secs:[...seccionesCarta({lugarFecha:lineaLugarFecha(""), dest:["Señores/as miembros de la", "Junta de Clasificación de Educación Secundaria", "Ministerio de Educación de Tucumán", "S/D"], ref:"Solicitud de información sobre la cobertura de un cargo", cuerpo}),
      {...tCargo, h:"Datos del cargo"}, {...tCrono, h:"Antecedentes", table:{...tCrono.table, rows:tCrono.table.rows.map(r => [r[0] || "—", r[1]])}},
      {h:"Por lo expuesto, solicito", body:["Que se me informe a quién se asignó el cargo, con qué puntaje y lugar en el orden de mérito, y si tomó posesión.", "Si el cargo quedó vacante por renuncia o por falta de toma de posesión, que se lo ofrezca respetando el orden de mérito y se me considere según mi lugar en el listado.", "Que lo resuelto se me notifique por escrito."].map((t, i) => `${i + 1}. ${t}`).join("\n")},
      {h:"Documentación que adjunto", body:"- Comprobante de postulación del SIME (captura con fecha y hora).\n- Copia de mi lugar en el padrón vigente."},
      {h:"", sinH:true, body:"Sin otro particular, y a la espera de una respuesta, saludo a ustedes atentamente."}],
    firmas:[[val("docente") || "", "Firma, aclaración y DNI"]]};
}

/* ---------- Carta de presentación ---------- */
function modeloCarta2(e){
  const nombre = val("docente") || "", L = leerLista(LEG_KEY, {}), mat = (L.junta || []).map(x => x.materia).filter(Boolean);
  const tit = (L.titulos || [])[0], car = (L.cargos || []).map(c => c.escuela).filter(Boolean);
  const P = [SALUDO_FORMAL,
    `Me dirijo a usted con el fin de presentarle mi currículum vítae y ofrecer mi disponibilidad para cubrir horas cátedra, suplencias o interinatos${mat.length ? ` en ${listaNatural(mat)}` : " en mi área de formación"}${e ? " en esa institución" : " en la institución a su cargo"}.`,
    tit && tit.titulo ? `Obtuve el título de ${tit.titulo}${tit.inst ? ` en ${tit.inst}` : ""}${tit.anio ? ` (${tit.anio})` : ""}${car.length ? ` y me desempeñé como docente en ${listaNatural([...new Set(car)].slice(0, 3))}` : ""}. En el currículum adjunto se detallan mi formación, mis capacitaciones y mi experiencia.`
      : "En el currículum adjunto se detallan mi formación, mis capacitaciones y mi experiencia docente.",
    "Quedo a su disposición para una entrevista en el día y el horario que usted disponga.",
    "Sin otro particular, saludo a usted atentamente."];
  return {inst:nombre || "Carta de presentación", titulo:"Carta de presentación", subtitulo:e ? e[1] : "Presentación de currículum", faltaSub:"",
    datos:[],
    secs:seccionesCarta({lugarFecha:lineaLugarFecha(e ? e[1] : ""), dest:["Señor/a Director/a", e ? e[1] : "____________________________", "S/D"], ref:"Presentación de currículum vítae", cuerpo:P.join("\n")}),
    firmas:[[nombre, "Firma y aclaración"]]};
}

/* ---------- Autorización para salida educativa ---------- */
function modeloAutorizaciones2(s){
  const M = modeloAutorizacionesBase(s), c = cdatos().cursos.find(x => x.id === s.curso), als = c ? alumnosActivos(c).map(a => a.n) : Array(4).fill("");
  const acomp = s.docentes ? listaNatural(itemsLista(s.docentes)) : "los docentes responsables";
  const txt = n => [
    `Quien suscribe, ______________________________, DNI N.º ____________, en su carácter de madre, padre o responsable de ${nombreNatural(n) || "______________________________"}, estudiante de ${c ? c.curso : "________"}, autoriza su participación en la salida educativa a ${s.destino || "________"}, prevista para el ${s.fecha ? fechaLarga(s.fecha) + " de " + fechaDe(s.fecha).getFullYear() : "________"}, con salida a las ${s.sale || "____"} y regreso aproximado a las ${s.vuelve || "____"} horas, a cargo de ${acomp}.`,
    s.objetivo ? `La salida tiene como propósito ${lcFirst(sinPunto(s.objetivo))}.` : "",
    s.transporte ? `Medio de transporte: ${sinPunto(s.transporte)}.` : "",
    s.costo ? `Costo por estudiante: ${sinPunto(s.costo)}.` : "",
    s.llevar ? `Deberá llevar: ${itemsLista(s.llevar).map(lcFirst).join(", ")}.` : "",
    s.encuentro ? `Punto de encuentro: ${sinPunto(s.encuentro)}.` : "",
    s.contacto ? `Teléfono de la escuela: ${sinPunto(s.contacto)}.` : "",
    "Firma: ______________________________   Aclaración: ______________________________",
    "Teléfono de contacto: ____________________   Fecha: ____/____/______"].filter(Boolean).join("\n");
  return {...M, secs:als.map((n, i) => ({h:nombreNatural(n) || `Autorización ${i + 1}`, pageBreak:i > 0 && i % 2 === 0, body:txt(n)}))};
}

/* ---------- Acta de reunión ---------- */
function modeloActaReunion2(a){
  const M = modeloActaReunionBase(a), inicio = actaInicio(a);
  const cierre = "Sin más temas que tratar, se da por finalizada la reunión siendo las " + (a.fin || "____") + " horas. Previa lectura y ratificación, firman los presentes al pie de la presente acta.";
  return {...M, secs:[{h:"", sinH:true, body:inicio}, ...M.secs, {h:"", sinH:true, body:cierre}]};
}

/* Los nombres de siempre apuntan a los modelos nuevos */
function modeloReclamo(k){ return modeloReclamo2(k); }
function modeloCarta(e){ return modeloCarta2(e); }
function modeloAutorizaciones(s){ return modeloAutorizaciones2(s); }
function modeloActaReunion(a){ return modeloActaReunion2(a); }
function textoNotaFam(c){ return textoNotaFam2(c); }
function modeloNotaFam(c){ return modeloNotaFam2(c); }

/* ============================================================
   Revisión por secciones (versión 36)
   ============================================================ */

/* ---------- Hoy: la próxima clase cuando hoy no hay ---------- */
function proximaClase(desde){
  for (let k = 1, vio = 0; k <= 400 && vio < 21; k++){
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + k);
    const L = [], dia = isoDe(d); if (desde && dia <= desde) continue;
    if (!licEn(dia, "")) vio++;
    cursosDeAnio(d.getFullYear()).filter(c => !sinClases(d, c.escuela) && !licEn(dia, c.escuela)).forEach(c => horDe(c, isoDe(d)).forEach(h => { if (+h.dia === d.getDay()) L.push({c, h}); }));
    if (L.length){
      L.sort((a, b) => (a.h.ini || "").localeCompare(b.h.ini || ""));
      const iso = isoDe(d), ev = L.flatMap(({c}) => (c.agenda || []).filter(x => x.f === iso).map(x => `${c.curso}: ${x.t}`));
      return {d, L, ev};
    }
  }
  return null;
}
function textoSinClasesHoy(){
  const P = proximaClase(), H = new Date(), m = H.getDay() ? sinClases(H) : "";
  const susp = m ? [] : cursosDeAnio(H.getFullYear()).filter(c => horDe(c, isoDe(H)).some(h => +h.dia === H.getDay()) && sinClases(H, c.escuela)), dond = [...new Set(susp.map(c => c.escuela))];
  const lic = !m && cursosDeAnio(H.getFullYear()).some(c => horDe(c, isoDe(H)).some(h => +h.dia === H.getDay()) && !sinClases(H, c.escuela) && (perDe(c, isoDe(H)) || {}).lic);
  const por = lic ? "Hoy no das clases: estás de licencia." : susp.length ? `Hoy no hay clases en ${listaNatural(dond)}${dond.length === 1 ? `: ${sinClases(H, dond[0])}` : ""}.` : !m ? "" : /^antes del /.test(m) ? "Todavía no empezaron las clases." : /^después del /.test(m) ? "Las clases ya terminaron." : `Hoy no hay clases: ${m}.`;
  if (!P) return esc(por || "Hoy no tenés clases en tu horario.");
  const {c, h} = P.L[0], k = Math.round((P.d - new Date(new Date().setHours(12, 0, 0, 0))) / 864e5);
  const cuando = k === 1 ? "mañana" : `el ${DIAS_SEM[P.d.getDay()]} ${dm(P.d)}`;
  return esc(`${por || "Hoy no tenés clases."} La próxima es ${cuando}${h.ini ? ` a las ${h.ini}` : ""}: ${c.curso} · ${nombreMateria(c.materia)}${P.L.length > 1 ? ` (y ${P.L.length - 1} más ese día)` : ""}.${P.ev.length ? ` Ese día: ${P.ev.join("; ")}.` : ""}`);
}

/* ---------- Mi curso: informe del curso con observaciones sugeridas ---------- */
function observacionesCurso(c, p){
  const st = estadisticas(c, p), ap = aprobC(c), als = alumnosActivos(c), L = [];
  const nota = a => p === "anual" ? condicion(c, a.id).def ?? notaAnual(c, a.id).anual : notaEfectiva(c, a.id, p);
  const bajo = als.filter(a => { const n = nota(a); return n != null && n < ap; }).map(a => nombreNatural(a.n));
  const faltas = als.filter(a => asisResumen(c, a.id, p === "anual" ? null : p).alerta).map(a => nombreNatural(a.n));
  if (st.conNota){
    const pct = Math.round(st.aprob / st.conNota * 100);
    L.push(pct >= 80 ? `El grupo alcanzó en general los aprendizajes previstos (${pct} % de aprobación, promedio ${fmtN(Math.round(st.prom * 10) / 10)}).`
      : pct >= 50 ? `Más de la mitad del grupo alcanzó los aprendizajes previstos (${pct} % de aprobación, promedio ${fmtN(Math.round(st.prom * 10) / 10)}).`
      : `Menos de la mitad del grupo alcanzó los aprendizajes previstos (${pct} % de aprobación): conviene revisar la propuesta y las estrategias de enseñanza del período.`);
  }
  if (bajo.length) L.push(`No alcanzaron la nota de aprobación: ${listaNatural(bajo)}. Se prevén actividades de recuperación e intensificación, con seguimiento de la entrega y comunicación a las familias.`);
  if (faltas.length) L.push(`Superan el límite de inasistencias: ${listaNatural(faltas)}. Se informa a preceptoría para el seguimiento de la trayectoria.`);
  if (st.dif && st.dif.length) L.push(`Los criterios con más dificultad (${listaNatural(st.dif.slice(0, 3).map(d => lcFirst(sinPunto(d.t))))}) se retoman al comienzo del período siguiente.`);
  return L.length ? toList(L) : "";
}

/* ---------- Memoria del año: resultados del curso y notas para el año próximo ---------- */
function notasAnioProximo(c){
  const temas = (c.temas || []).filter(t => (t.val === "mal" || t.val === "regular") && (t.obs || "").trim());
  const L = temas.slice(0, 6).map(t => `${t.tema || "Clase del " + fechaCortaIso(t.f)}: ${lcFirst(sinPunto(t.obs))}.`);
  const bien = (c.temas || []).filter(t => t.val === "bien" && (t.obs || "").trim()).slice(0, 3).map(t => `Mantener lo que funcionó en ${t.tema || "la clase del " + fechaCortaIso(t.f)}: ${lcFirst(sinPunto(t.obs))}.`);
  return toList([...L, ...bien]);
}

/* ---------- Programa de la materia ---------- */
const PROG_EXP = {
  cn:["Explicar fenómenos naturales con los modelos y el vocabulario específico de la disciplina.", "Resolver situaciones problemáticas, controlando las unidades y si los resultados son razonables.", "Realizar experiencias sencillas, registrar datos y comunicar conclusiones de forma oral y escrita.", "Reconocer a la ciencia como una construcción humana vinculada con la tecnología y la sociedad."],
  mat:["Resolver problemas con distintas estrategias y validar los resultados obtenidos.", "Usar el lenguaje simbólico y las representaciones (tablas, gráficos y fórmulas) para modelizar situaciones.", "Comunicar y fundamentar procedimientos con vocabulario específico."],
  cs:["Explicar procesos sociales en su contexto temporal y espacial, reconociendo actores, intereses y causas múltiples.", "Analizar fuentes diversas, distinguiendo la información del punto de vista de quien la produjo.", "Elaborar y comunicar argumentos fundamentados sobre problemáticas sociales."],
  len:["Leer comprensivamente textos de distintos géneros y fundamentar sus interpretaciones.", "Producir textos adecuados a la situación comunicativa, revisándolos a partir de criterios compartidos.", "Reflexionar sobre el lenguaje a partir de los textos leídos y producidos."],
  gen:["Comprender los conceptos centrales de la materia y usarlos para explicar situaciones de la vida cotidiana.", "Comunicar lo aprendido de forma oral y escrita, con vocabulario específico."]
};
const PROG_MOD = {
  cn:"Clases con situaciones problemáticas, experiencias sencillas, simulaciones y trabajo en grupos, con sistematización en la carpeta.",
  mat:"Clases que parten de problemas, con discusión de estrategias, sistematización de los procedimientos y práctica en parejas.",
  cs:"Clases con análisis de fuentes, mapas e imágenes, trabajo en grupos y producción de explicaciones escritas.",
  len:"Clases con lectura compartida, escritura en etapas (planificación, borrador y revisión) y reflexión sobre el lenguaje.",
  gen:"Clases con actividades individuales y grupales, puesta en común y sistematización en la carpeta."
};
function bibliografiaPrograma(c){
  const D = c.materia ? napDe(c.materia, c.anio) : null, L = [];
  if (D && D.fuente){ const m = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(D.fuente[0]); L.push(m ? `${m[2]}. ${m[1]}. Disponible en ${D.fuente[1]}` : `${D.fuente[0]}. Disponible en ${D.fuente[1]}`); }
  L.push("Manual o textos de lectura del curso: [completar autor (año), título y editorial].");
  return toList(L);
}
function modeloPrograma2(c){
  const M = modeloProgramaBase(c), planes = planesDelCurso(c), anual = planes.find(e => e.data.modo === "anual"), gr = grupoDe(c.materia), ap = aprobC(c);
  const evaluacion = toList(["Evaluación continua: trabajos prácticos, producciones en clase, participación y evaluaciones escritas u orales.", `Cada período se aprueba con ${ap} o más.`, "Quien no alcance la nota de aprobación cuenta con instancias de recuperación durante el período y con las mesas de diciembre y de febrero o marzo, según el régimen académico vigente.", "Para las instancias de examen se recomienda presentar la carpeta completa de la materia."]);
  if (anual){
    M.secs = M.secs.map(s => s.h === "Bibliografía" && !s.body ? {...s, body:bibliografiaPrograma(c)} : s.h === "Criterios de evaluación y acreditación" && /^- Se aprueba con \d+ o más\.?$/.test(s.body || "") ? {...s, h:"Evaluación y acreditación", body:evaluacion} : s);
    return M;
  }
  const sab = (CURRICULUM[c.materia] || {})[c.anio] || (ORIENTADO[c.materia] || {})[c.anio] || [];
  const conts = []; planes.forEach(e => itemsLista(e.data.v.contenidos || "").forEach(x => { if (!conts.includes(x)) conts.push(x); }));
  const unidades = conts.length ? null : sab.map((s, i) => { const k = s.indexOf(":"); return k > 0 ? {h:`Unidad ${i + 1}: ${s.slice(0, k).trim()}`, body:cap(sinPunto(s.slice(k + 1).trim())) + "."} : {h:`Unidad ${i + 1}`, body:s}; });
  const bib = planes.map(e => e.data.v.bibliografia).filter(Boolean)[0];
  M.secs = [
    {h:"Expectativas de logro", lead:"Se espera que al finalizar el año los estudiantes puedan:", body:toList(PROG_EXP[gr] || PROG_EXP.gen)},
    unidades && unidades.length ? {h:"Contenidos", sub:unidades} : {h:"Contenidos", body:toList(conts.length ? conts : sab.map(sinPunto)), falta:"Completar los contenidos"},
    {h:"Modalidad de trabajo", body:PROG_MOD[gr] || PROG_MOD.gen},
    {h:"Evaluación y acreditación", body:evaluacion},
    {h:"Bibliografía", body:bib || bibliografiaPrograma(c)}];
  return M;
}

/* ---------- Evaluación diagnóstica con situaciones ---------- */
function modeloDiagnostico2(c){
  const M = modeloDiagnosticoBase(c), gr = grupoDe(c.materia);
  const an = +c.anio || 8, prev = String(Math.max(7, an - 1)), L = ((CURRICULUM[c.materia] || {})[prev] || (CURRICULUM[c.materia] || {})[String(an)] || []).slice(0, 6);
  if (!L.length) return M;
  let sit = 0; const usadas = new Set();
  const items = L.map(s => {
    const head = sinPunto(s.includes(":") ? s.split(":")[0] : s);
    if (sit < 3 && (gr === "cn" || gr === "mat")){
      const q = gr === "cn" ? (anticipaDe([s]) || {}).q : matProbDe([s]);
      if (q && !usadas.has(q)){ usadas.add(q); sit++; return gr === "mat" ? `Resolvé como puedas: ${lbComillas(q)} Mostrá cómo lo pensaste.` : `Pensá en esta situación: ${lbComillas(q)} Respondé con tus palabras y explicá por qué lo pensás.`; }
    }
    return contraer(`¿Qué sabés sobre ${temaArt(head)}? Explicalo con tus palabras y da un ejemplo.`);
  });
  items.push(`¿Qué te gustaría aprender este año en ${nombreMateria(c.materia) || "esta materia"}?`);
  M.secs = [M.secs[0], {h:"Preguntas", sub:items.map((q, i) => ({h:`${i + 1}. ${q}`, lineas:i === items.length - 1 ? 2 : 4}))}];
  return M;
}

/* ---------- Preguntas y pruebas: instrucciones y puntaje ---------- */
function modeloPrueba2(clave){
  const M = modeloPruebaBase(clave);
  if (!$("pr-tit").value.trim() && val("tema")){ M.titulo = contraer(`Evaluación sobre ${temaArt(val("tema"))}`); M.subtitulo = [labelOf("materia"), $("pr-curso").value.trim() || val("curso")].filter(Boolean).join(" · ") || M.subtitulo; }
  if (clave){ M.titulo = M.titulo.startsWith("Clave") ? M.titulo : `Clave de corrección: ${M.titulo}`; return M; }
  const l = leerLista(PREG_KEY, []), qs = PRUEBA.sel.map(id => l.find(x => x.id === id)).filter(Boolean);
  const pts = qs.map(q => numAR(q.pts)).filter(x => isFinite(x));
  const total = pts.length === qs.length && qs.length ? +pts.reduce((a, b) => a + b, 0).toFixed(6) : null;
  const c = prCur() || cursoSel(), ap = c ? aprobC(c) : 6, mx = c ? maxC(c) : 10, gr = grupoDe((prCur() || {}).materia || val("materia")), hay = (...t) => qs.some(q => t.includes(q.tipo));
  const ins = toList(["Leé cada consigna completa antes de responder.",
    hay("mc") ? "En las preguntas con opciones, marcá una sola." : "",
    !hay("des", "prob") ? "" : gr === "cn" ? (hay("prob") ? "En los problemas, escribí los datos, el planteo y el resultado con sus unidades." : "") : gr === "mat" ? "Mostrá todo el procedimiento: también se evalúa cómo lo resolviste." : "Respondé con oraciones completas y usá el vocabulario de la materia.",
    hay("des") ? "En las preguntas de desarrollo, justificá con tus palabras." : "",
    `Tiempo: ____ minutos.${total != null ? ` Puntaje total: ${fmtN(total)} puntos.` : ""} Se aprueba con ${coma(ap)}${total != null && total !== mx ? ` de ${coma(mx)}` : ""}.`].filter(Boolean));
  const out = [];
  M.secs.forEach((s, k) => { out.push({h:"Antes de empezar", pageBreak:s.pageBreak, lead:s.lead, body:ins}); out.push({...s, pageBreak:false, lead:""}); });
  M.secs = out;
  return M;
}

/* ---------- Actos y efemérides ---------- */
const motivoDia = (e, nombre) => !e ? "" : e === "fin de semana" ? "cae fin de semana" : e === "receso invernal" || /^(antes|después)/.test(e) ? `cae en el ${e.replace(/^antes/, "período antes").replace(/^después/, "período después")}` : norm(e) === norm(nombre || "") ? "es feriado" : `es feriado (${e})`;
function diaHabilAnterior(d, escuela){
  const x = new Date(d); let n = 0;
  do { x.setDate(x.getDate() - 1); n++; } while (estadoDia(x, escuela) && n < 10);
  return x;
}
const AC = {mes:"", ab:{}, antes:""};
const acNom = n => String(n).replace(" · ", " y ");
const acAnio = () => +$("ac-anio").value || new Date().getFullYear();
function acAnios(){
  const s = $("ac-anio"), y = +hoyIso().slice(0, 4), L = [y, y + 1, y + 2, y + 3];
  if (s.dataset.y === String(y)) return;
  s.dataset.y = y; s.innerHTML = L.map(x => `<option value="${x}">${x}</option>`).join("");
  s.value = hoyIso() > `${y}-${EFEMERIDES[EFEMERIDES.length - 1][0]}` ? y + 1 : y;
}
/* sin calendario cargado, los feriados nacionales inamovibles (Ley 27.399) y el provincial del 24/9 igual se conocen */
const AC_FIJOS = ["03-24", "04-02", "05-25", "06-20", "07-09", "09-24"];
const acEscuela = y => (acCurso(y) || {}).escuela || "";
const acSinClases = (md, n, y) => estadoDia(fechaDe(`${y}-${md}`), acEscuela(y)) || (!CAL[y] && AC_FIJOS.includes(md) ? n : "");
/* una fecha del calendario en un año: el día del acto es el último de clases anterior si ese día no hay */
function acFecha(i, y){
  const [md, n, tipo, idea] = EFEMERIDES[i], f = `${y}-${md}`, d = fechaDe(f), e = acSinClases(md, n, y), acto = tipo === "acto", corre = acto && !!e, p = corre ? diaHabilAnterior(d, acEscuela(y)) : d;
  const por = !corre ? "" : d.getDay() === 0 || d.getDay() === 6 ? `el ${d.getDate()} cae ${DIAS_SEM[d.getDay()]}` : /^(receso|antes|después)/.test(e) ? `el ${d.getDate()} no hay clases` : `el ${d.getDate()} es feriado`;
  return {i, y, md, n, nom:acNom(n), idea, acto, corre, f, d, p, dia:isoDe(p), por};
}
/* el curso elegido en «Mi curso», o el mismo curso del año que se está mirando */
function acCurso(y){
  const c = cursoSel(); if (!c || !cicloDe(c) || cicloDe(c) === y) return c;
  return cdatos().cursos.find(x => cicloDe(x) === y && x.curso === c.curso && x.materia === c.materia) || c;
}
const acEnAgenda = (c, x) => (c.agenda || []).some(g => (g.t === x.nom || g.t === x.n) && (g.f === x.dia || g.f === x.f));
function htmlAcBotones(x, principal){
  const c = acCurso(x.y), ya = c && acEnAgenda(c, x), cur = c ? ` de ${c.curso || "tu curso"}` : "";
  return `<div class="cur-bar"><button type="button" class="btn btn-sm${principal ? " btn-primary" : ""}" data-efe="${x.i}">Armar el guion</button>${ya ? `<span class="ac-ya" tabindex="-1" data-efeok="${x.i}">En la agenda${esc(cur)}</span>` : `<button type="button" class="linkbtn" data-efeag="${x.i}">Agregar a la agenda${esc(cur)}</button>`}</div>`;
}
function htmlAcFila(x){
  const k = `${x.y}-${x.i}`;
  return `<li><details class="tra-abre ac-f" data-acab="${k}"${AC.ab[k] ? " open" : ""}><summary>${htmlEntDia(x.f).replace(/ \d{4}<\/span>$/, "</span>")}<span class="ac-tx"><b>${esc(x.nom)}</b><small>${x.acto ? `<i class="ac-m" aria-hidden="true"></i>` : ""}${x.corre ? `El acto suele hacerse el ${esc(diaCorto(x.p))}: ${esc(x.por)}.` : x.acto ? `Acto escolar, el ${DIAS_SEM[x.d.getDay()]}.` : `Cae ${DIAS_SEM[x.d.getDay()]}.`}</small></span></summary>
    <div class="tra-mas"><p>${esc(x.idea)}</p>${htmlAcBotones(x)}</div></details></li>`;
}
function renderActos2(){
  const y = acAnio(), hoy = hoyIso(), L = EFEMERIDES.map((e, i) => acFecha(i, y)), sig = L.find(x => x.acto && x.dia >= hoy), C = CAL[y];
  $("ac-prox").innerHTML = sig ? `<div class="ac-hero"><span class="ac-esc" aria-hidden="true"><span><b>${sig.p.getDate()}</b>${esc(MESES[sig.p.getMonth()].slice(0, 3))}</span></span>
      <div><h3>${esc(sig.nom)}</h3><p>${sig.corre ? `El acto suele hacerse el ${DIAS_SEM[sig.p.getDay()]} ${sig.p.getDate()} de ${MESES[sig.p.getMonth()]}, porque ${esc(sig.por)}.` : `Acto escolar, el ${DIAS_SEM[sig.p.getDay()]} ${sig.p.getDate()} de ${MESES[sig.p.getMonth()]}.`} <b>${ntFalta(sig.dia)}.</b></p></div></div>
    <p class="ac-idea">${esc(sig.idea)}</p>${htmlAcBotones(sig, true)}` : `<p class="ac-nada">No quedan actos en ${y}. Elegí otro año para preparar los que siguen.</p>`;
  const meses = [...new Set(L.map(x => +x.md.slice(0, 2)))];
  const tira = `<div class="ac-meses" role="group" aria-label="Ver un solo mes">${meses.map(m => { const l = L.filter(x => +x.md.slice(0, 2) === m), a = l.filter(x => x.acto).length;
    return `<button type="button" data-acmes="${m}" aria-pressed="${AC.mes === String(m)}" class="${l[l.length - 1].f < hoy ? "fue" : ""}"><span aria-hidden="true">${MESES[m - 1].slice(0, 3)}</span><span class="sr-only">${MESES[m - 1]}: ${l.length === 1 ? "una fecha" : `${l.length} fechas`}, ${a ? a === 1 ? "un acto escolar" : `${a} actos escolares` : "sin acto escolar"}</span><span class="ac-ms" aria-hidden="true">${l.map(x => `<i class="ac-m${x.acto ? "" : " ac-o"}"></i>`).join("")}</span></button>`; }).join("")}</div>
    <p class="ac-ref"><span><i class="ac-m" aria-hidden="true"></i>Acto escolar</span> <span><i class="ac-m ac-o" aria-hidden="true"></i>Fecha para trabajar en clase</span></p>`;
  const lista = l => `<ul class="tra-filas">${l.map(htmlAcFila).join("")}</ul>`;
  const fut = L.filter(x => x.f >= hoy), pas = L.filter(x => x.f < hoy);
  const cuerpo = AC.mes ? `<div class="ac-mes"><h4>${MESES[AC.mes - 1].replace(/^./, c => c.toUpperCase())}</h4><button type="button" class="linkbtn" data-acmes="">Ver todo el año</button></div>${lista(L.filter(x => +x.md.slice(0, 2) === +AC.mes))}`
    : `${fut.length ? lista(fut) : ""}${pas.length ? `<details class="en-alta" data-acab="pas${y}"${AC.ab["pas" + y] ?? !fut.length ? " open" : ""}><summary>Fechas que ya pasaron (${pas.length})</summary>${lista(pas)}</details>` : ""}`;
  $("actos-list").innerHTML = `${tira}${cuerpo}<p class="hint tra-aviso">${!C ? `Lapacho todavía no tiene los feriados de ${y}: solo tuvo en cuenta los de fecha fija y los fines de semana. ` : C.provisorio ? `El calendario escolar ${y} de Tucumán todavía no está cargado, así que algún día puede cambiar. ` : ""}Confirmá la fecha de cada acto con la dirección.</p>`;
}
function modeloGuion2(i){
  const M = modeloGuionBase(i), [md, n, tipo] = EFEMERIDES[i], y = +($("ac-anio").value || new Date().getFullYear()), d = fechaDe(`${y}-${md}`), e = d ? acSinClases(md, n, y) : "";
  const secs = M.secs.map(s => {
    if (s.h === "Orden") return {...s, body:s.body.replace("Ingreso de las banderas de ceremonia.", "Ingreso de las banderas de ceremonia (nacional y provincial).").replace("Retiro de las banderas de ceremonia.", "Retiro de las banderas de ceremonia.")};
    if (s.h === "Texto de las palabras alusivas") return {h:"Palabras alusivas: guía para escribirlas", lead:"Entre dos y tres minutos de lectura.", body:toList(["Apertura: saludo a la comunidad educativa y presentación de la fecha.", `Qué recordamos: ${acNom(n)}, qué pasó y por qué se conmemora.`, "Por qué importa hoy: un vínculo con la vida de los estudiantes, de la escuela o de la localidad.", "Cierre: una invitación o un compromiso, y el agradecimiento a quienes prepararon el acto."]) + "\n\nTexto:\n______________________________________________\n______________________________________________\n______________________________________________"};
    return s;
  });
  if (e && tipo === "acto"){
    const p = diaHabilAnterior(d, acEscuela(y));
    secs.unshift({h:"Fecha del acto", body:`El ${dm(d)} ${motivoDia(e, n)}: el acto se realiza habitualmente el ${diaCorto(p)}, último día de clases anterior. Confirmá la fecha con la dirección.`});
    M.datos = M.datos.map(r => r[0] === "Fecha" ? ["Fecha de la conmemoración", r[1]] : r).concat([["Fecha sugerida del acto", fechaCortaIso(isoDe(p))]]);
  }
  return {...M, secs};
}

/* ---------- Guía para el suplente: corta y operativa ---------- */
const RX_SUPLENTE_FUERA = /^(Fundamentación.*|Núcleos de aprendizajes prioritarios.*|Saberes del diseño curricular|Propósitos|Capacidades|Competencias|Bibliografía|Fuentes y recursos digitales|Evaluación|Ejes transversales.*|Trabajo integrado con otros espacios|Objetivo general|Problema de cierre|Aportes de cada espacio curricular|Coherencia entre objetivos.*|DUA · .*|Elementos del proyecto)$/i;
function modeloSuplente2(sinTec){
  const M = modeloSuplenteBase(sinTec);
  let secs = M.secs;
  if (sinTec) secs = secs.map(s => s.h === "Para quien me reemplaza" ? {h:"Para esta clase", body:"Versión de la clase para dar sin proyector ni internet. Abajo está lo planificado y, primero, qué reemplaza a cada recurso que necesita conexión o equipos."} : s);
  else {
    secs = secs.filter(s => !RX_SUPLENTE_FUERA.test(s.h || ""));
    secs.push({h:"Al terminar la clase", body:toList(["Anotar en preceptoría o en el libro de temas qué se llegó a hacer.", "Registrar quiénes estuvieron ausentes.", "Dejar las producciones o los tickets de salida en preceptoría, en un sobre con el nombre del curso.", "Si algo quedó pendiente, anotarlo para retomarlo en la clase siguiente."])});
  }
  return {...M, secs};
}

/* Los nombres de siempre apuntan a las versiones nuevas */
function modeloPrograma(c){ return modeloPrograma2(c); }
function modeloDiagnostico(c){ return modeloDiagnostico2(c); }
function modeloPruebaV114(clave){ return modeloPrueba2(clave); }
function renderActos(){ return renderActos2(); }
function modeloGuion(i){ return modeloGuion2(i); }
function modeloSuplenteV113(sinTec){ return modeloSuplente2(sinTec); }

