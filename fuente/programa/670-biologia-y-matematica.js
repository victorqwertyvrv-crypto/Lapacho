/* ============================================================
   Versión 139: Biología con la misma revisión de coherencia que Física y Química.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado139(tema){
  try { return legado137(tema) || (!!state.leg139 && state.leg139 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV141(){ const f = fotoV139(); f.r139 = 1; f.leg139 = state.leg139 || ""; return f; }
function aplicarV141(saved){
  state.leg139 = saved && saved.v ? (saved.r139 ? (saved.leg139 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV139(saved);
}
function bio139(m){ return mat136(m) === "biologia" && !legado139(val("tema")); }
/* Situaciones de Tucumán propias de Biología */
const CTX139 = [
  {a:["cn"], solo137:"biologia", k:"tierra historia geosfera rocas roca fosiles capas suelo erosion relieve", ver:"una foto de las capas de roca que se ven en la quebrada de los Sosa, camino a Tafí del Valle", q:"¿Cómo se formaron estas capas de roca y cuánto tiempo habrá hecho falta para que se formen?", cts:"la historia geológica de los cerros de Tucumán y la formación del suelo"},
  {a:["cn"], solo137:"biologia", k:"biodiversidad yungas selva especies conservacion diversidad", ver:"una foto de la selva de yungas en las laderas del cerro San Javier", q:"¿Por qué en las yungas hay tantas especies distintas de plantas y animales, y en un cañaveral casi no?", cts:"la selva de yungas de Tucumán, una de las regiones con más biodiversidad de la Argentina, y su cuidado"},
  {a:["cn"], solo137:"biologia", k:"ecosistemas ecosistema cadenas cadena redes red troficas trofica interacciones poblaciones poblacion comunidades ecologia dinamica", ver:"una foto del monte o de la selva de la provincia donde se vean plantas, aves e insectos", q:"¿Quién se alimenta de quién en este lugar? ¿Qué pasaría si desapareciera uno de ellos?", cts:"las relaciones entre los seres vivos del monte y de la selva tucumana"},
  {a:["cn"], solo137:"biologia", k:"ciclos ciclo nutrientes descomposicion descomponedores compost suelo carbono", ver:"una foto de la huerta de la escuela o de una compostera con restos de verdura y hojas secas", q:"¿Qué pasa con las hojas y los restos de comida que se dejan en la compostera? ¿Adónde va el material del que estaban hechos?", cts:"el compostaje en la huerta escolar y el regreso de los nutrientes al suelo"},
  {a:["cn"], solo137:"biologia", k:"salud ambiente enfermedad enfermedades dengue mosquito prevencion contagio epidemiologia", ver:"una foto de un patio con cubiertas, baldes y botellas donde se junta el agua de lluvia", q:"¿Qué tiene que ver el agua que se junta en un patio con los casos de dengue que hay en Tucumán cada verano?", cts:"los brotes de dengue en Tucumán y las campañas de descacharrado en los barrios"},
  {a:["cn"], solo137:"biologia", k:"inmunologico inmunidad defensas vacunas vacuna salud humana", no136:/organismo humano|cuerpo humano/, ver:"una foto del vacunatorio del centro de salud del barrio o del calendario nacional de vacunación", q:"¿Por qué el calendario de vacunación tiene tantas vacunas, y por qué algunas se vuelven a dar en la adolescencia?", cts:"el calendario nacional de vacunación y el vacunatorio del centro de salud del barrio"},
  {a:["cn"], solo137:"biologia", k:"reproduccion sexual sexualidad derechos esi salud adolescencia adolescentes", ver:"una foto de la entrada del centro de salud del barrio, con sus horarios de atención", q:"¿Qué información y qué atención pueden pedir los y las adolescentes en un centro de salud?", cts:"los derechos de los y las adolescentes en el cuidado de su salud y la Educación Sexual Integral (Ley 26.150)"}
];
/* Preguntas para anticipar de Biología para temas que no tenían */
const ANT139 = [
  {k:"tierra historia dinamica geosfera hidrosfera atmosfera fosiles capas rocas", q:"En las montañas del noroeste argentino se encuentran fósiles de animales marinos. ¿Cómo puede ser, si el mar está tan lejos?", exp:"en un frasco se forman capas con arena, tierra y ripio de distintos colores, dejando entre capa y capa un caracol o una hoja; se discute cuál capa se depositó primero y qué edad relativa tiene cada «fósil»"},
  {k:"organismos organismo vivos vivo seres funciones", q:"¿Cómo nos damos cuenta de si algo está vivo? Una semilla seca, ¿está viva? ¿Y el fuego, que crece y consume?", exp:"en grupos se arma una tabla con objetos y seres del aula y del patio (una semilla, una piedra, una hormiga, una vela encendida, un hongo) y se decide, con criterios escritos, cuáles están vivos"},
  {k:"biodiversidad yungas especies diversidad", q:"En las yungas de Tucumán viven cientos de especies de aves, pero en un cañaveral casi ninguna. ¿Por qué hay tanta variedad de seres vivos en un lugar y tan poca en otro?", exp:"con hilo se marcan cuadrados de 1 m de lado en dos sectores del patio o de una plaza (pasto cortado y canteros variados); se cuentan los tipos de plantas e insectos de cada uno y se comparan"},
  {k:"ciclos ciclo nutrientes carbono fotosintesis respiracion descomposicion compost", q:"Las hojas que caen en la vereda, si nadie las barre, un tiempo después desaparecen. ¿Adónde va el material del que estaban hechas?", exp:"en una botella cortada se arma una compostera con restos de verdura, hojas secas y tierra; durante varias semanas se registra cómo cambia y se relaciona con el ciclo del carbono"},
  {k:"nutricion fotosintesis respiracion autotrofa autotrofos heterotrofa heterotrofos", q:"Una planta y una persona, ¿se alimentan de la misma manera? ¿Para qué necesitan las dos el oxígeno?", exp:"se ponen ramitas de una planta acuática (elodea) en agua con una pizca de bicarbonato, una al sol y otra a la sombra, y se cuentan las burbujas que salen por minuto"},
  {k:"salud ambiente dengue mosquito aedes enfermedades enfermedad prevencion", q:"En Tucumán cada verano hay brotes de dengue. ¿Qué tiene que ver el patio de nuestras casas con que nos enfermemos?", exp:"con una lista de control se recorre la escuela buscando recipientes donde se junta agua (tapitas, cubiertas, botellas, macetas) y se arma un mapa de posibles criaderos del mosquito"},
  {k:"salud enfermedad ambiente educacion sexual esi cuidado cuidados prevencion", q:"¿Qué significa estar sano? ¿Depende solo del cuerpo, o también del lugar donde vivimos, de cómo nos cuidamos y de cómo nos tratamos con los demás?", exp:"en grupos se clasifican tarjetas con situaciones cotidianas (agua segura, descacharrado, vacunas, consultas en el centro de salud, respeto en los vínculos) según cuiden la salud de cada persona, la del grupo o la del ambiente"},
  {k:"organismo humano sistemas nutricion circulacion excrecion integracion", q:"Cuando comemos una empanada, ¿cómo llega lo que comimos hasta los músculos de las piernas? ¿Qué sistemas del cuerpo participan?", exp:"se miden el pulso y las respiraciones por minuto en reposo y después de un minuto de saltos, y se relaciona cómo trabajan juntos los sistemas respiratorio y circulatorio"},
  {k:"poblaciones poblacion dinamica ecologia comunidades crecimiento densidad", q:"Si llega una pareja de conejos a un campo sin zorros, ¿qué pasará con la cantidad de conejos en los años siguientes? ¿Puede crecer para siempre?", exp:"con porotos sobre un tablero de lugar limitado se simula una población que se duplica en cada «generación»; cuando no hay más lugar, los que sobran no sobreviven. Se registra la cantidad en cada generación y se grafica"},
  {k:"biodiversidad conservacion argentina areas protegidas parques extincion especies amenazadas", q:"El yaguareté vivía en las yungas de Tucumán y hoy ya no se lo encuentra. ¿Qué pasó? ¿Qué se puede hacer para cuidar a las especies que quedan?", exp:"cada grupo investiga una especie amenazada del noroeste (yaguareté, taruca, pava de monte) y arma una ficha con su ambiente, sus amenazas y las áreas protegidas donde vive, como el Parque Nacional Aconquija"},
  {k:"salud humana inmunologico endocrino nervioso hormonas coordinacion regulacion", q:"Antes de una prueba importante a muchos les transpiran las manos y el corazón les late fuerte. ¿Qué está pasando en el cuerpo? ¿Quién da esas órdenes?", exp:"se mide el tiempo de reacción atrapando una regla que suelta un compañero, en reposo y después de un rato de ejercicio, y se discute qué sistemas coordinan la respuesta del cuerpo"},
  {k:"biotecnologia biotecnologias transgenicos clonacion adn bioetica aplicaciones", q:"El pan, el yogur y la insulina que usan las personas con diabetes, ¿qué tienen en común? ¿Desde cuándo usamos seres vivos para fabricar cosas?", exp:"se extrae ADN de una banana o de frutillas con detergente, sal y alcohol bien frío, y se observa la madeja blanca que se forma"},
  {k:"reproduccion salud sexual derechos esi sexualidad adolescencia", q:"¿Qué derechos tienen los y las adolescentes cuando consultan en un centro de salud? ¿Dónde se puede buscar información confiable sobre salud sexual?", exp:"en grupos se analizan folletos y páginas oficiales del Ministerio de Salud y se arma un cuadro con los servicios gratuitos de salud sexual y reproductiva que hay en la zona"}
];
/* NAP de Biología: palabras clave que faltaban o que sobraban (solo cuentan en Biología) */
const NAPMAS139 = [
  [/^Teorías sobre el origen de la vida/, "tierra historia organismos vivos seres fotosintesis respiracion nutrientes"],
  [/^Clasificación de los seres vivos/, "diversidad biodiversidad"],
  [/^Preservación de la biodiversidad/, "ecosistemas interacciones conservacion"],
  [/^Estructuras y procesos de la reproducción humana/, "sexual educacion salud derechos"],
  [/^Reproducción celular: mitosis/, "organizacion tejidos", ["celular"]],
  [/^Historia de las teorías evolutivas/, "biodiversidad"],
  [/^Relación entre cromosomas, genes/, "herencia genetica mendeliana celula division"],
  [/^Interacción entre genes y ambiente/, "herencia"],
  [/^Mutaciones génicas/, "", ["salud"]],
  [/^Evolución de los homínidos/, "", ["humana"]],
  [/^Modelos evolutivos en perspectiva/, "teorias evidencias mecanismos"],
  [/^Biodiversidad actual y pasada/, "conservacion argentina"]
];
function napKk139(materia, t){
  const kk = NAPKK136.get(t);
  if (materia !== "biologia") return kk;
  try {
    const x = NAPMAS139.find(([re]) => re.test(t)); if (!x) return kk;
    const quita = new Set(x[2] || []);
    return ((kk || "").split(/\s+/).filter(w => w && !quita.has(w)).join(" ") + " " + x[1]).trim();
  } catch (e) { logSilencioso(e); return kk; }
}
/* Figuras de Biología */
const bio139Caja = (x, y, w, h, fondo, borde, lines, o) => hisCaja(x, y, w, h, fondo, borde, lines, o);
const FIG139 = [
  {id:"bio139-tierra", mat:"biologia", t:"Estructura interna de la Tierra y sus subsistemas", k:/tierra,? su historia|historia de la tierra|estructura (interna )?de la tierra|capas de la tierra|geosfera|subsistemas terrestres|tiempo geologico|eras geologicas/, svg:() => {
    let o = ftT(400, 36, "La Tierra por dentro y por fuera", {a:"middle", fs:23, b:true});
    const cx = 230, cy = 268;
    o += NF.c(cx, cy, 196, "#dcecf8", FT_AZUL, 2) + NF.c(cx, cy, 184, "#b9895a", FT_TINTA, 2) + NF.c(cx, cy, 172, "#f0a35c", FT_TINTA, 1.5) + NF.c(cx, cy, 98, "#f4c95d", FT_TINTA, 1.5) + NF.c(cx, cy, 50, "#e2683c", FT_TINTA, 1.5);
    const L = [["atmósfera", cx + 139, cy - 139, 80], ["corteza", cx + 128, cy - 128, 128], ["manto", cx + 100, cy - 60, 176], ["núcleo externo", cx + 60, cy - 30, 224], ["núcleo interno", cx + 18, cy + 8, 272]];
    L.forEach(([s, x, y, ty]) => { o += NF.l(x, y, 452, ty, FT_SUAVE, 1.5) + `<circle cx="${x}" cy="${y}" r="3.5" fill="${FT_TINTA}"/>` + ftT(458, ty + 6, s, {fs:16}); });
    const S = [["Geosfera", "rocas, suelo y el interior de la Tierra", "#f3e6d8", "#8a5a2b"], ["Hidrosfera", "océanos, ríos, hielo y agua subterránea", HIS_CLARO.azul, FT_AZUL], ["Atmósfera", "la capa de gases que rodea al planeta", "#eef3f7", FT_SUAVE], ["Biosfera", "todos los seres vivos y los lugares donde viven", HIS_CLARO.verde, FT_VERDE]];
    S.forEach(([a, b, f, c], i) => { o += bio139Caja(590, 70 + i * 92, 196, 80, f, c, [a, ...hisWrap(b, 24)], {fs:13, b1:1}); });
    o += ftT(688, 452, "Los cuatro subsistemas intercambian", {a:"middle", fs:13, c:FT_SUAVE}) + ftT(688, 469, "materia y energía todo el tiempo.", {a:"middle", fs:13, c:FT_SUAVE});
    return ftSvg(o + NF.pie("Figura de Lapacho. Capas sin escala.")); }},
  {id:"bio139-funciones", mat:"biologia", t:"Funciones vitales de los seres vivos", k:/organismos? vivos?|seres vivos|funciones vitales|procesos vitales|caracteristicas de los seres vivos/, svg:() => {
    let o = ftT(400, 36, "Funciones vitales: lo que hace todo ser vivo", {a:"middle", fs:23, b:true});
    o += NF.c(400, 270, 92, HIS_CLARO.verde, FT_VERDE, 3) + ftT(400, 262, "Ser vivo", {a:"middle", fs:21, b:true}) + ftT(400, 288, "formado por", {a:"middle", fs:15, c:FT_SUAVE}) + ftT(400, 306, "una o más células", {a:"middle", fs:15, c:FT_SUAVE});
    const F = [["Nutrición", ["incorpora materia y", "energía, y elimina", "desechos"], 40, 80, HIS_CLARO.naranja, FT_NARANJA, [318, 232]], ["Relación", ["percibe estímulos del", "ambiente y responde", "a ellos"], 540, 80, HIS_CLARO.azul, FT_AZUL, [482, 232]], ["Reproducción", ["origina nuevos", "individuos parecidos", "a los progenitores"], 290, 392, HIS_CLARO.violeta, FT_VIOLETA, [400, 364]]];
    F.forEach(([a, L, x, y, f, c, [tx, ty]]) => { o += bio139Caja(x, y, 220, 92, f, c, [a, ...L], {fs:14, b1:1}); const sx = x + 110, sy = y < 200 ? y + 92 : y; o += ftFlecha(tx, ty, sx + (sx < tx ? 40 : sx > tx ? -40 : 0), sy, c, 2.5); });
    o += ftT(40, 300, "Ejemplos: una bacteria,", {fs:14, c:FT_SUAVE}) + ftT(40, 318, "un hongo, el lapacho,", {fs:14, c:FT_SUAVE}) + ftT(40, 336, "una hormiga, una persona.", {fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio139-reinos", mat:"biologia", t:"Clasificación de los seres vivos en cinco reinos", k:/biodiversidad|clasificacion de los seres vivos|cinco reinos|\breinos?\b|taxonomia|diversidad de los seres vivos/, svg:() => {
    let o = ftT(400, 36, "Los cinco reinos de los seres vivos", {a:"middle", fs:23, b:true});
    o += bio139Caja(300, 60, 200, 50, HIS_CLARO.gris, FT_SUAVE, ["Seres vivos"], {fs:18, b:true});
    const R = [["Moneras", ["bacterias"], "procariotas", HIS_CLARO.gris, FT_SUAVE], ["Protistas", ["algas,", "protozoos"], "eucariotas", HIS_CLARO.azul, FT_AZUL], ["Hongos", ["levaduras, moho,", "hongos de sombrero"], "eucariotas", "#f3e6d8", "#8a5a2b"], ["Plantas", ["helechos, pastos,", "el lapacho"], "eucariotas", HIS_CLARO.verde, FT_VERDE], ["Animales", ["hormigas, ranas,", "el yaguareté"], "eucariotas", HIS_CLARO.naranja, FT_NARANJA]];
    R.forEach(([a, ej, tipo, f, c], i) => {
      const x = 14 + i * 156, w = 146;
      o += `<path d="M400 110 V140 H${x + w / 2} V200" fill="none" stroke="${FT_GRIS}" stroke-width="2"/>`;
      o += bio139Caja(x, 200, w, 120, f, c, [a, "", ...ej], {fs:14, b1:1});
      o += ftT(x + w / 2, 346, tipo, {a:"middle", fs:13, c:FT_SUAVE, it:true});
    });
    o += NF.l(14, 372, 160, 372, FT_SUAVE, 1.5) + ftT(87, 392, "sin núcleo", {a:"middle", fs:13, c:FT_SUAVE}) + NF.l(170, 372, 786, 372, FT_SUAVE, 1.5) + ftT(478, 392, "con núcleo", {a:"middle", fs:13, c:FT_SUAVE});
    o += ftT(400, 440, "Se agrupa según el tipo de célula, si son unicelulares o pluricelulares y cómo se nutren.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio139-seleccion", mat:"biologia", t:"Selección natural: una población de insectos frente a un insecticida", k:/\bevolucion|seleccion natural|darwin|\badaptacion(es)?\b|resistencia a (los )?(insecticidas|antibioticos)/, svg:() => {
    let o = ftT(400, 36, "Selección natural en tres generaciones", {a:"middle", fs:23, b:true}) + ftT(400, 62, "Entre una generación y la siguiente se fumiga con el mismo insecticida.", {a:"middle", fs:15, c:FT_SUAVE});
    const pts = [[38, 30], [92, 52], [140, 26], [60, 96], [118, 108], [170, 80], [30, 150], [88, 160], [150, 150], [196, 130], [50, 200], [120, 206], [180, 196], [206, 40], [16, 90], [100, 250 - 120]];
    const G = [[[2, 9], "Generación 1", "pocos insectos resistentes"], [[0, 2, 5, 9, 11, 13], "Generación 2", "sobreviven y se reproducen los resistentes"], [[0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14], "Generación 3", "la mayoría ya es resistente"]];
    G.forEach(([res, a, b], g) => {
      const x0 = 30 + g * 262;
      o += NF.r(x0, 80, 220, 230, "#fbfcfb", FT_GRIS, 12);
      pts.forEach(([x, y], i) => { const r = res.includes(i); o += `<ellipse cx="${x0 + 6 + x * 0.98}" cy="${92 + y * 0.96}" rx="10" ry="6.5" fill="${r ? FT_ROJO : FT_VERDE}" stroke="#ffffff" stroke-width="1.2"/>`; });
      o += ftT(x0 + 110, 340, a, {a:"middle", fs:17, b:true}) + hisTxtLineas(x0 + 110, 362, hisWrap(b, 26), {a:"middle", fs:14, c:FT_SUAVE, lh:18});
      if (g < 2) o += ftFlecha(x0 + 222, 190, x0 + 260, 190, FT_TINTA, 3);
    });
    o += `<ellipse cx="250" cy="440" rx="10" ry="6.5" fill="${FT_VERDE}"/>` + ftT(266, 446, "sensible al insecticida", {fs:15}) + `<ellipse cx="480" cy="440" rx="10" ry="6.5" fill="${FT_ROJO}"/>` + ftT(496, 446, "resistente", {fs:15});
    return ftSvg(o + NF.pie("Figura de Lapacho. El insecticida no crea la resistencia: elige a los que ya la tenían.")); }},
  {id:"bio139-dengue", mat:"biologia", t:"Ciclo de vida del mosquito Aedes aegypti y cómo cortarlo", k:/dengue|aedes|mosquitos?\b|salud,? enfermedad|salud y ambiente|enfermedades? (transmisibles|infecciosas)|epidemiologia/, svg:() => {
    let o = ftT(400, 36, "Ciclo de vida del mosquito del dengue", {a:"middle", fs:23, b:true});
    o += `<rect x="150" y="300" width="500" height="124" rx="14" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="2"/>` + ftT(400, 414, "agua quieta acumulada en recipientes", {a:"middle", fs:14, c:FT_AZUL});
    const E = [["Huevos", ["pegados a la pared", "del recipiente"], 150, 110], ["Larvas", ["viven en el agua", "unos días"], 190, 316], ["Pupas", ["en el agua,", "sin comer"], 470, 316], ["Adulto", ["la hembra pica", "y transmite el virus"], 510, 110]];
    E.forEach(([a, L, x, y], i) => { o += bio139Caja(x, y, 140, 76, i === 3 ? HIS_CLARO.rojo : "#ffffff", i === 3 ? FT_ROJO : FT_TINTA, [a, ...L], {fs:13, b1:1}); });
    o += ftFlecha(220, 188, 250, 312, FT_TINTA, 2.5) + ftFlecha(332, 354, 466, 354, FT_TINTA, 2.5) + ftFlecha(560, 312, 590, 190, FT_TINTA, 2.5) + ftFlecha(506, 140, 294, 140, FT_TINTA, 2.5);
    o += ftT(400, 128, "pone huevos", {a:"middle", fs:14, c:FT_SUAVE}) + ftT(400, 210, "de huevo a adulto:", {a:"middle", fs:15, b:true}) + ftT(400, 230, "alrededor de 7 a 10 días", {a:"middle", fs:15, b:true}) + ftT(400, 250, "cuando hace calor", {a:"middle", fs:15, b:true});
    o += ftT(400, 452, "Sin agua acumulada no hay criaderos: descacharrar, tapar, dar vuelta y cambiar el agua.", {a:"middle", fs:15, b:true, c:FT_VERDE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio139-poblacion", mat:"biologia", t:"Crecimiento de una población con recursos limitados", k:/poblacion(es)?\b|ecologia|capacidad de carga|crecimiento poblacional/, svg:() => {
    let o = ftT(400, 36, "Crecimiento de una población", {a:"middle", fs:23, b:true});
    const x0 = 110, y0 = 420, W = 560, H = 320;
    o += ftFlecha(x0, y0, x0 + W + 20, y0, FT_TINTA, 2.5) + ftFlecha(x0, y0, x0, y0 - H - 20, FT_TINTA, 2.5);
    o += ftT(x0 + W + 16, y0 + 28, "tiempo", {a:"end", fs:16}) + ftT(x0 - 12, y0 - H - 4, "cantidad de", {a:"end", fs:15}) + ftT(x0 - 12, y0 - H + 14, "individuos", {a:"end", fs:15});
    const K = y0 - 250, P = [], J = [];
    for (let i = 0; i <= 56; i++){ const t = i / 56, x = x0 + t * W; P.push(`${x.toFixed(1)} ${(y0 - 250 / (1 + 40 * Math.exp(-9 * t))).toFixed(1)}`); const yj = y0 - 6 * Math.exp(5.2 * t); if (yj > y0 - H) J.push(`${x.toFixed(1)} ${yj.toFixed(1)}`); }
    o += `<path d="M${J.join(" L")}" fill="none" stroke="${FT_GRIS}" stroke-width="2.5" stroke-dasharray="7 6"/>` + ftT(x0 + 316, y0 - H + 8, "sin límites (en J)", {fs:14, c:FT_SUAVE});
    o += NF.l(x0, K, x0 + W, K, FT_ROJO, 2, "8 6") + ftT(x0 + 8, K - 10, "capacidad de carga (K)", {fs:15, c:FT_ROJO});
    o += `<path d="M${P.join(" L")}" fill="none" stroke="${FT_VERDE}" stroke-width="4"/>`;
    o += ftT(x0 + 450, y0 - 170, "con recursos", {fs:15, b:true, c:FT_VERDE}) + ftT(x0 + 450, y0 - 151, "limitados (en S)", {fs:15, b:true, c:FT_VERDE});
    o += ftT(x0 + 20, y0 - 30, "llegan pocos", {fs:14, c:FT_SUAVE}) + ftT(x0 + 140, y0 - 140, "crece rápido", {a:"end", fs:14, c:FT_SUAVE}) + ftT(x0 + 450, y0 - 260, "se estabiliza", {fs:14, c:FT_SUAVE});
    o += ftT(400, 464, "El alimento, el espacio, los depredadores y las enfermedades frenan el crecimiento.", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio139-humano", mat:"biologia", t:"Sistemas que intervienen en la nutrición humana", k:/organismo humano|cuerpo humano|nutricion humana|sistemas? (digestivo|respiratorio|circulatorio|excretor)/, svg:() => {
    let o = ftT(400, 36, "La nutrición en el organismo humano", {a:"middle", fs:23, b:true});
    o += bio139Caja(300, 196, 200, 96, HIS_CLARO.rojo, FT_ROJO, ["Sistema circulatorio", "la sangre lleva", "y trae materiales"], {fs:14, b1:1});
    const S = [["Sistema digestivo", ["transforma los alimentos", "e incorpora nutrientes"], 30, 70, HIS_CLARO.naranja, FT_NARANJA, "nutrientes", [230, 136, 310, 196]], ["Sistema respiratorio", ["incorpora oxígeno", "y elimina dióxido de carbono"], 540, 70, HIS_CLARO.azul, FT_AZUL, "oxígeno", [570, 136, 490, 196]], ["Sistema excretor", ["filtra la sangre y", "elimina desechos (orina)"], 30, 330, "#f3eee0", "#8a6d1f", "desechos", [310, 292, 230, 362]], ["Células del cuerpo", ["usan nutrientes y oxígeno", "para obtener energía"], 540, 330, HIS_CLARO.verde, FT_VERDE, "nutrientes y oxígeno", [490, 292, 570, 362]]];
    S.forEach(([a, L, x, y, f, c, lab, [x1, y1, x2, y2]]) => { o += bio139Caja(x, y, 230, 96, f, c, [a, ...L], {fs:14, b1:1}) + ftFlecha(x1, y1, x2, y2, c, 3); const izq = (x1 + x2) / 2 < 400; o += ftT((x1 + x2) / 2 + (izq ? -10 : 10), (y1 + y2) / 2 + (y > 200 ? -18 : 26), lab, {a:izq ? "end" : "start", fs:13, c:FT_SUAVE}); });
    o += ftT(400, 470, "Ningún sistema trabaja solo: todos juntos llevan materia y energía a cada célula.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o); }},
  {id:"bio139-punnett", mat:"biologia", t:"Cuadro de Punnett: cruzamiento de dos plantas Aa × Aa", k:/\bherencia|\bmendel|punnett|\bgenotipos?\b|\bfenotipos?\b|\balelos?\b/, svg:() => {
    let o = ftT(400, 36, "Cruzamiento de dos plantas Aa × Aa", {a:"middle", fs:23, b:true});
    const V = "#7d4fc4", B = "#ffffff";
    const flor = (x, y, c) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${(x + 10 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(y + 10 * Math.sin(a * Math.PI / 180)).toFixed(1)}" rx="8" ry="8" fill="${c}" stroke="${FT_TINTA}" stroke-width="1.2"/>`).join("") + `<circle cx="${x}" cy="${y}" r="4.5" fill="#f4c95d"/>`;
    const x0 = 170, y0 = 120, c = 110;
    o += ftT(x0 + c, y0 - 22, "gametas de un progenitor (Aa)", {a:"middle", fs:14, c:FT_SUAVE});
    o += `<text x="${x0 - 60}" y="${y0 + c}" font-size="14" fill="${FT_SUAVE}" text-anchor="middle" transform="rotate(-90 ${x0 - 60} ${y0 + c})">gametas del otro (Aa)</text>`;
    ["A", "a"].forEach((g, i) => { o += ftT(x0 + c / 2 + i * c, y0 + 2, g, {a:"middle", fs:22, b:true, it:true}) + ftT(x0 - 22, y0 + 26 + c / 2 + i * c, g, {a:"middle", fs:22, b:true, it:true}); });
    const C = [["AA", V], ["Aa", V], ["Aa", V], ["aa", B]];
    C.forEach(([g, f], i) => { const x = x0 + (i % 2) * c, y = y0 + 10 + Math.floor(i / 2) * c; o += NF.r(x, y, c, c, f === V ? "#efe7fa" : "#ffffff", FT_TINTA) + ftT(x + c / 2, y + 44, g, {a:"middle", fs:24, b:true, it:true}) + flor(x + c / 2, y + 76, f); });
    o += ftT(460, 150, "Genotipos", {fs:18, b:true}) + ftT(460, 176, "1 AA : 2 Aa : 1 aa", {fs:18, it:true});
    o += ftT(460, 230, "Fenotipos", {fs:18, b:true}) + ftT(460, 256, "3 flores violetas : 1 blanca", {fs:18});
    o += ftT(460, 316, "A: alelo dominante (violeta)", {fs:15, c:FT_SUAVE}) + ftT(460, 338, "a: alelo recesivo (blanco)", {fs:15, c:FT_SUAVE}) + ftT(460, 372, "La flor blanca aparece solo", {fs:15, c:FT_SUAVE}) + ftT(460, 392, "cuando recibe dos alelos a.", {fs:15, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio139-defensas", mat:"biologia", t:"Respuesta inmune: primera exposición (o vacuna) y segunda exposición", k:/inmunolog|inmunidad|vacunas?\b|defensas del organismo|anticuerpos|salud humana/, svg:() => {
    let o = ftT(400, 36, "Por qué funcionan las vacunas", {a:"middle", fs:23, b:true});
    const x0 = 100, y0 = 400, W = 620, H = 300;
    o += ftFlecha(x0, y0, x0 + W + 20, y0, FT_TINTA, 2.5) + ftFlecha(x0, y0, x0, y0 - H - 20, FT_TINTA, 2.5);
    o += ftT(x0 + W + 16, y0 + 28, "tiempo", {a:"end", fs:16}) + ftT(x0 - 10, y0 - H - 4, "anticuerpos", {a:"end", fs:15}) + ftT(x0 - 10, y0 - H + 14, "en sangre", {a:"end", fs:15});
    const bump = (a, d, h, w, n) => { const P = []; for (let i = 0; i <= (n || 60); i++){ const x = a + i * 4.5, t = (x - a - d) / w; P.push(`${x.toFixed(1)} ${(y0 - (t > 0 ? h * t * Math.exp(1 - t) : 0)).toFixed(1)}`); } return P.join(" L"); };
    o += `<path d="M${bump(x0 + 30, 30, 70, 50, 66)}" fill="none" stroke="${FT_AZUL}" stroke-width="4"/>` + `<path d="M${bump(x0 + 330, 12, 250, 44)}" fill="none" stroke="${FT_VERDE}" stroke-width="4"/>`;
    o += NF.l(x0 + 30, y0, x0 + 30, y0 + 14, FT_TINTA, 2) + ftT(x0 + 30, y0 + 34, "1.ª exposición o vacuna", {a:"middle", fs:14, b:true});
    o += NF.l(x0 + 330, y0, x0 + 330, y0 + 14, FT_TINTA, 2) + ftT(x0 + 330, y0 + 34, "2.ª exposición al mismo microbio", {a:"middle", fs:14, b:true});
    o += ftT(x0 + 64, y0 - 110, "respuesta primaria:", {fs:14, b:true, c:FT_AZUL}) + ftT(x0 + 64, y0 - 92, "lenta y débil", {fs:14, c:FT_AZUL});
    o += ftT(x0 + 420, y0 - 250, "respuesta secundaria:", {fs:14, b:true, c:FT_VERDE}) + ftT(x0 + 420, y0 - 232, "rápida e intensa", {fs:14, c:FT_VERDE}) + ftT(x0 + 420, y0 - 214, "(memoria inmunológica)", {fs:14, c:FT_VERDE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio139-adn", mat:"biologia", t:"Biotecnología: bacterias que fabrican insulina humana", k:/biotecnolog|transgenic|ingenieria genetica|adn recombinante|clonacion|geneticamente modificados?/, svg:() => {
    let o = ftT(400, 36, "Del gen humano a la insulina hecha por bacterias", {a:"middle", fs:22, b:true});
    const A = [], Bq = [], R = [];
    for (let i = 0; i <= 48; i++){ const y = 80 + i * 7.5, d = 34 * Math.sin(i / 48 * 4 * Math.PI); A.push(`${(100 + d).toFixed(1)} ${y}`); Bq.push(`${(100 - d).toFixed(1)} ${y}`); if (i % 3 === 0 && Math.abs(d) > 6) R.push(NF.l(100 - d, y, 100 + d, y, ["#e2683c", "#f4c95d", "#5aa0d8", "#7cc49a"][i / 3 % 4], 3)); }
    o += R.join("") + `<path d="M${A.join(" L")}" fill="none" stroke="${FT_AZUL}" stroke-width="4"/><path d="M${Bq.join(" L")}" fill="none" stroke="${FT_VIOLETA}" stroke-width="4"/>`;
    o += ftT(100, 460, "ADN humano", {a:"middle", fs:15, b:true});
    o += `<rect x="134" y="210" width="16" height="70" fill="none" stroke="${FT_ROJO}" stroke-width="3" rx="4"/>` + ftT(158, 206, "gen de la insulina", {fs:13, c:FT_ROJO});
    const P = [["1. Se corta el gen", ["con enzimas que"], ["cortan el ADN"], 250], ["2. Se inserta", ["en un plásmido de"], ["una bacteria"], 400], ["3. La bacteria", ["se multiplica y"], ["fabrica insulina"], 550]];
    P.forEach(([a, b, c, x], i) => { o += bio139Caja(x - 66, 300, 132, 86, i === 2 ? HIS_CLARO.verde : HIS_CLARO.gris, i === 2 ? FT_VERDE : FT_SUAVE, [a, ...b, ...c], {fs:13, b1:1}); if (i < 2) o += ftFlecha(x + 68, 343, x + 82, 343, FT_TINTA, 2.5); });
    o += ftFlecha(160, 250, 184, 330, FT_TINTA, 2.5);
    o += NF.c(400, 190, 46, "#ffffff", FT_SUAVE, 3) + `<rect x="392" y="140" width="16" height="16" fill="${FT_ROJO}"/>` + ftT(400, 196, "plásmido", {a:"middle", fs:13, c:FT_SUAVE});
    o += `<rect x="500" y="150" width="140" height="80" rx="40" fill="${HIS_CLARO.verde}" stroke="${FT_VERDE}" stroke-width="2.5"/>` + NF.c(570, 190, 20, "none", FT_SUAVE, 2) + `<rect x="566" y="166" width="8" height="8" fill="${FT_ROJO}"/>` + ftT(570, 248, "bacteria transgénica", {a:"middle", fs:13, c:FT_VERDE});
    o += bio139Caja(650, 300, 130, 86, HIS_CLARO.naranja, FT_NARANJA, ["Insulina", "para personas", "con diabetes"], {fs:13, b1:1}) + ftFlecha(618, 343, 646, 343, FT_TINTA, 2.5);
    o += ftT(470, 430, "Se produce así desde 1982; antes se extraía del páncreas de vacas y cerdos.", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"bio139-fecundacion", mat:"biologia", t:"Reproducción sexual: meiosis, fecundación y mitosis", k:/\breproduccion|fecundacion|meiosis|\bgametas?\b/, svg:() => {
    let o = ftT(400, 36, "Reproducción sexual en el ser humano", {a:"middle", fs:23, b:true});
    const cel = (x, y, r, f, c, t1, t2) => NF.c(x, y, r, f, c, 2.5) + ftT(x, y + 2, t1, {a:"middle", fs:15, b:true}) + (t2 ? ftT(x, y + 20, t2, {a:"middle", fs:13, c:FT_SUAVE}) : "");
    o += cel(110, 140, 52, HIS_CLARO.rojo, FT_ROJO, "célula", "46 crom. (2n)") + cel(110, 340, 52, HIS_CLARO.azul, FT_AZUL, "célula", "46 crom. (2n)");
    o += ftFlecha(166, 140, 246, 160, FT_TINTA, 2.5) + ftFlecha(166, 340, 246, 320, FT_TINTA, 2.5) + ftT(206, 128, "meiosis", {a:"middle", fs:14, b:true}) + ftT(206, 370, "meiosis", {a:"middle", fs:14, b:true});
    o += cel(300, 170, 44, "#fff6f5", FT_ROJO, "óvulo", "23 (n)") + `<circle cx="300" cy="300" r="16" fill="#f1f6fc" stroke="${FT_AZUL}" stroke-width="2.5"/><path d="M316 300 q20 -14 34 0 t34 0" fill="none" stroke="${FT_AZUL}" stroke-width="2.5"/>` + ftT(312, 340, "espermatozoide", {a:"middle", fs:14, b:true}) + ftT(312, 358, "23 (n)", {a:"middle", fs:13, c:FT_SUAVE});
    o += ftFlecha(348, 186, 440, 232, FT_TINTA, 2.5) + ftFlecha(388, 296, 440, 262, FT_TINTA, 2.5) + ftT(396, 256, "fecundación", {a:"middle", fs:14, b:true});
    o += cel(500, 250, 54, HIS_CLARO.violeta, FT_VIOLETA, "cigoto", "46 crom. (2n)");
    o += ftFlecha(556, 250, 620, 250, FT_TINTA, 2.5) + ftT(588, 236, "mitosis", {a:"middle", fs:14, b:true});
    [[650, 232], [676, 232], [650, 258], [676, 258], [663, 245]].forEach(([x, y]) => { o += NF.c(x + 22, y, 16, HIS_CLARO.violeta, FT_VIOLETA, 2); });
    o += ftT(686, 306, "embrión", {a:"middle", fs:15, b:true});
    o += ftT(400, 430, "La meiosis reduce a la mitad los cromosomas; la fecundación los vuelve a reunir.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }}
];
const FX139 = [
  ["bio139-poblacion", "Densidad de una población", "D = \\frac{N}{S}", "N: cantidad de individuos; S: superficie que ocupan (m², ha o km²)"],
  ["bio139-poblacion", "Variación del tamaño de una población", "\\Delta N = (B + I) - (M + E)", "B: nacimientos; I: inmigrantes; M: muertes; E: emigrantes"],
  ["bio139-punnett", "Probabilidad de un genotipo en Aa × Aa", "P(aa) = \\frac{1}{2} · \\frac{1}{2} = \\frac{1}{4}", "cada progenitor Aa forma gametas a con probabilidad 1/2, y se combinan al azar"]
];
/* En Biología no se proponen las figuras de Física y Química; las nuevas de Biología, solo en ciencias */
function figurasTemaV141(){
  const L = figurasTemaV139();
  try {
    const m = val("materia");
    let R = L.filter(f => !/^bio139-/.test(f.id) || !m || LB_AREA(m) === "cn");
    if (m === "biologia" && !legado139(val("tema"))) R = R.filter(f => f.mat || f.his || f.bib || /^b-/.test(f.id));
    return R;
  } catch (e) { logSilencioso(e); return L; }
}
function initV139(){
  try {
    CTX139.forEach(c => { if (!CONTEXTOS.some(x => x.q === c.q)) CONTEXTOS.push({...c, k136:c.k}); });
    FIG139.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    FX139.forEach(([fig, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === fig && x.t === t)) FX_TEMA.push({fig, t, f, vars}); });
    const kf = (id, fn) => { const f = FIG_TEMA.find(x => x.id === id); if (f) f.k = fn(f.k.source); };
    /* «La Tierra, su historia y dinámica» y «dinámica de poblaciones» no son temas de Newton */
    kf("dcl", s => new RegExp(s.replace("dinamica|", "(?<!historia y )dinamica(?! (de (las |la )?poblacion|poblacional))|")));
    kf("bio-fotosintesis", s => new RegExp(s + "|metabolismo celular|respiracion celular"));
    kf("bio-cadena", s => new RegExp(s + "|ecologia"));
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV139", e, "aviso"); }
}

/* === Versión 140: arreglos de la prueba integral ===
   1) «Mis planificaciones» guarda también la planificación que coincide con el ejemplo (Física, «Leyes de Newton») cuando
      el docente la eligió o la editó (se mira EDITO132, que marca la escritura real); el ejemplo sin tocar sigue sin guardarse.
   2) Cuando se mira otro documento (libreto para repasar, ficha, instrumentos, registro, presentación) aparece
      «Volver a la planificación» junto al selector «Ver», y Lapacho ya no abre con el libreto como vista.
   3) Letra de 16 px, zonas táctiles de 44 px y foco visible: son solo reglas de CSS al final de la hoja de estilos. */
function vista139Barra(){
  const sel = $("vista"); if (!sel) return;
  let b = $("vista-volver");
  if (!b){
    const rotulo = sel.closest("label"); if (!rotulo) return;
    b = document.createElement("button"); b.type = "button"; b.id = "vista-volver"; b.className = "btn btn-sm"; b.textContent = "Volver a la planificación"; b.hidden = true;
    rotulo.insertAdjacentElement("afterend", b);
    b.addEventListener("click", () => { sel.value = "plan"; sel.dispatchEvent(new Event("change")); });
  }
  b.hidden = vistaEfectiva() === "plan";
}

/* ============================================================
   Versión 141: Matemática con la misma revisión de coherencia que las Ciencias Naturales.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado141(tema){
  try { return legado139(tema) || (!!state.leg141 && state.leg141 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV142(){ const f = fotoV141(); f.r141 = 1; f.leg141 = state.leg141 || ""; return f; }
function aplicarV142(saved){
  state.leg141 = saved && saved.v ? (saved.r141 ? (saved.leg141 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV141(saved);
}
function mat141(m){ return mat136(m) === "matematica" && !legado141(val("tema")); }
/* Problemas de entrada para temas que no tenían uno propio */
const MAT141 = [
  {k:"funciones proporcionalidad directa inversa", q:"Para llenar la pileta del club con una manguera se tardan 12 horas. ¿Cuánto se tarda con 2 mangueras iguales? ¿Y con 3? ¿Pasa lo mismo que con el precio de 2 o 3 kilos de pan?"},
  {k:"probabilidad combinatoria conteo", q:"Para el acto, 4 abanderados tienen que salir en fila. ¿De cuántas maneras distintas se pueden ordenar? Si el orden se sortea, ¿qué probabilidad hay de que queden de menor a mayor altura?"},
  {k:"trigonometria razones trigonometricas triangulos resolucion seno coseno tangente elevacion", q:"Desde el patio, a 20 m de la base del mástil, vemos la punta con un ángulo de 35° respecto del suelo. ¿Cómo podemos calcular la altura del mástil sin subirnos?"},
  {k:"funciones trigonometricas periodicas periodo onda circunferencia", q:"La altura de un asiento de la vuelta al mundo cambia mientras gira: sube, baja y vuelve a empezar. ¿Cómo sería el gráfico de la altura del asiento en función del tiempo?"},
  {k:"reales irracionales irracional raiz completitud", q:"Un cuadrado tiene 1 m de lado. ¿Cuánto mide su diagonal? ¿Se puede escribir ese número como una fracción o con una cantidad exacta de decimales?"},
  {k:"funciones lineales cuadraticas variacion", q:"En una tabla anotamos el lado de distintos cuadrados y su perímetro; en otra, el lado y su área. ¿En cuál de las dos tablas los valores aumentan siempre lo mismo? ¿Cómo quedarían los dos gráficos?"},
  {k:"polinomios polinomio polinomicas polinomica grado raices", q:"Una caja sin tapa se arma con una cartulina de 30 cm por 20 cm cortando un cuadrado igual en cada esquina. ¿Cómo depende el volumen de la caja del lado del cuadrado que se corta?"},
  {k:"calculo derivada derivadas tangente instantanea", q:"Un colectivo sale de la terminal de San Miguel de Tucumán: a los 10 minutos lleva recorridos 4 km y a los 20 minutos, 11 km. ¿A qué velocidad iba justo a los 15 minutos? ¿Alcanza con esos datos para saberlo?"},
  {k:"estadistica medidas posicion dispersion desvio varianza cuartiles", q:"Dos estudiantes tienen promedio 7: uno sacó 7, 7, 7 y 7; el otro, 4, 10, 4 y 10. ¿Les fue igual? ¿Cómo se puede mostrar esa diferencia con un número?"},
  {k:"estadistica probabilidad frecuencia frecuencias", q:"Si entra al aula un estudiante de otro curso, ¿qué es más probable: que haya nacido en invierno o que tenga hermanos? ¿Cómo podemos averiguarlo con datos del curso?"},
  {k:"estadistica analisis datos correlacion regresion variables", q:"¿Los que duermen más horas sacan mejores notas? Con los datos del curso, ¿cómo podríamos ver si hay alguna relación entre las dos cosas?"},
  {k:"naturales enteros conjuntos", q:"En Tafí del Valle, una mañana de invierno hay -4 °C y a la tarde 15 °C; una receta pide 3/4 kg de harina; un colectivo lleva 48 pasajeros. ¿Qué números sirven para cada caso y por qué no alcanza con uno solo?"},
  {k:"lenguaje algebraico inicial expresiones", q:"Con fósforos se arman triángulos en fila, compartiendo un lado. ¿Cuántos fósforos hacen falta para 10 triángulos? ¿Cómo se puede escribir una cuenta que sirva para cualquier cantidad?"},
  {k:"interes simple compuesto financiera ahorro plazo", q:"Si se dejan $100.000 en un plazo fijo que paga el 3 % por mes, ¿cuánto hay al cabo de un año si cada mes se retira el interés? ¿Y si se lo deja para que también genere interés?"}
];
/* NAP de Matemática: palabras clave que faltaban */
const NAPMAS141 = [
  [/^Orden, discretitud y densidad en los conjuntos/, "enteros naturales"],
  [/^Propiedades de la divisibilidad en los números naturales/, "naturales"],
  [/^Relaciones entre variables en tablas/, "funciones"],
  [/^Construcción de triángulos/, "figuras geometricas"],
  [/^Transformación de expresiones algebraicas para resolver/, "lenguaje algebraico"],
  [/^Propiedades de los conjuntos numéricos/, "reales"],
  [/^Gráficos y fórmulas de variaciones lineales/, "lineales cuadraticas cuadratica"],
  [/^Medidas de posición/, "posicion dispersion estadistica"],
  [/^Aproximación a la noción de número real mediante sucesiones/, "sucesiones nociones"],
  [/^Distancia y pendiente a partir de las coordenadas/, "derivada calculo tangente"],
  [/^Correlación lineal entre dos variables/, "estadistica datos analisis"],
  [/^Relaciones trigonométricas de ángulos de cualquier medida/, "funciones trigonometricas"],
  [/^Función logarítmica a partir de la exponencial/, "funciones exponenciales logaritmicas"]
];
function napKk141(materia, t){
  const kk = napKk139(materia, t);
  if (materia !== "matematica") return kk;
  try { const x = NAPMAS141.find(([re]) => re.test(t)); return x ? ((kk || "") + " " + x[1]).trim() : kk; }
  catch (e) { logSilencioso(e); return kk; }
}
/* ---------- Figuras de Matemática ---------- */
function m141Ejes(x0, y0, u, xa, xb, ya, yb, o){
  let s = "";
  for (let i = xa; i <= xb; i++) s += NF.l(x0 + i * u, y0 - yb * u - 8, x0 + i * u, y0 - ya * u + 8, "#e6ebe8", 1);
  for (let j = ya; j <= yb; j++) s += NF.l(x0 + xa * u - 8, y0 - j * u, x0 + xb * u + 8, y0 - j * u, "#e6ebe8", 1);
  s += ftFlecha(x0 + xa * u - 8, y0, x0 + xb * u + 18, y0, FT_TINTA, 2) + ftFlecha(x0, y0 - ya * u + 8, x0, y0 - yb * u - 18, FT_TINTA, 2);
  s += ftT(x0 + xb * u + 14, y0 + 22, (o && o.x) || "x", {fs:15, it:true}) + ftT(x0 + 10, y0 - yb * u - 10, (o && o.y) || "y", {fs:15, it:true});
  return s;
}
function m141Curva(f, a, b, P, c, w, da){
  let d = ""; for (let i = 0; i <= 120; i++){ const x = a + (b - a) * i / 120, y = f(x); if (!isFinite(y)) continue; const [px, py] = P(x, y); d += (d ? " L" : "M") + px.toFixed(1) + " " + py.toFixed(1); }
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3.5}"${da ? ` stroke-dasharray="${da}"` : ""}/>`;
}
const FIG141 = [
  {id:"m141-recta", mat:"matematica", t:"Naturales, enteros y racionales en la recta numérica", k:/numeros (naturales|enteros)|naturales,? enteros|recta numerica|numeros enteros|\benteros\b/, svg:() => {
    let o = ftT(400, 36, "Los números en la recta numérica", {a:"middle", fs:23, b:true});
    const x = v => 400 + v * 95, y = 250;
    o += ftFlecha(60, y, 750, y, FT_TINTA, 2.5) + ftFlecha(740, y, 60, y, FT_TINTA, 2.5);
    for (let v = -3; v <= 3; v++) o += NF.l(x(v), y - 10, x(v), y + 10, FT_TINTA, 2) + ftT(x(v), y + 34, String(v).replace("-", "−"), {a:"middle", fs:18, b:true, c:v < 0 ? FT_ROJO : v > 0 ? FT_AZUL : FT_TINTA});
    [[-1.5, "−3/2"], [0.75, "0,75 = 3/4"], [2.5, "5/2"]].forEach(([v, s]) => { o += NF.c(x(v), y, 6, FT_VIOLETA, FT_VIOLETA) + ftT(x(v), y - 22, s, {a:"middle", fs:15, b:true, c:FT_VIOLETA}); });
    o += `<path d="M${x(0)} ${y + 56} H${x(3) + 40}" stroke="${FT_AZUL}" stroke-width="5" stroke-linecap="round"/>` + ftT(x(1.6), y + 80, "naturales: 1, 2, 3, …", {a:"middle", fs:15, c:FT_AZUL});
    o += `<path d="M${x(-3) - 40} ${y + 104} H${x(3) + 40}" stroke="${FT_ROJO}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 18"/>` + ftT(400, y + 130, "enteros: …, −2, −1, 0, 1, 2, … (solo los puntos marcados)", {a:"middle", fs:15, c:FT_ROJO});
    o += ftT(400, y - 110, "racionales: todos los números que se pueden escribir como fracción", {a:"middle", fs:15, c:FT_VIOLETA}) + ftT(400, y - 88, "entre dos racionales siempre hay otro", {a:"middle", fs:15, c:FT_VIOLETA});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-reales", mat:"matematica", t:"Un número irracional en la recta: la diagonal del cuadrado de lado 1 mide √2", k:/numeros reales|\breales\b|irracional(es)?\b|completitud/, svg:() => {
    let o = ftT(400, 36, "√2 en la recta numérica", {a:"middle", fs:23, b:true});
    const x = v => 200 + v * 200, y = 360;
    o += ftFlecha(80, y, 760, y, FT_TINTA, 2.5);
    for (let v = 0; v <= 2.5; v += 0.5) o += NF.l(x(v), y - 8, x(v), y + 8, FT_TINTA, 2) + (v % 1 === 0 ? ftT(x(v), y + 30, String(v), {a:"middle", fs:18, b:true}) : "");
    o += `<rect x="${x(0)}" y="${y - 200}" width="200" height="200" fill="#eef6f0" stroke="${FT_VERDE}" stroke-width="2.5"/>` + NF.l(x(0), y, x(1), y - 200, FT_ROJO, 3.5) + ftT(x(0.5) - 14, y - 110, "√2", {a:"end", fs:20, b:true, c:FT_ROJO}) + ftT(x(1) + 8, y - 100, "1", {fs:16, b:true}) + ftT(x(0.5), y - 210, "1", {a:"middle", fs:16, b:true});
    const r = 200 * Math.SQRT2; o += `<path d="M${x(1)} ${y - 200} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(x(0) + r).toFixed(1)} ${y}" fill="none" stroke="${FT_ROJO}" stroke-width="2" stroke-dasharray="7 5"/>` + NF.c(x(0) + r, y, 7, FT_ROJO, FT_ROJO) + ftT(x(0) + r, y + 30, "√2", {a:"middle", fs:18, b:true, c:FT_ROJO});
    o += hisCaja(520, 80, 250, 120, HIS_CLARO.gris, FT_SUAVE, ["√2 = 1,41421356…", "infinitas cifras decimales", "que no se repiten:", "no es una fracción"], {fs:14, b1:1});
    o += ftT(400, 452, "Con el compás se traslada la diagonal a la recta: los reales completan la recta.", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-areas", mat:"matematica", t:"Perímetro y área de las figuras más usadas", k:/perimetros?|\bareas?\b|superficies?\b|figuras geometricas/, svg:() => {
    let o = ftT(400, 36, "Perímetro y área", {a:"middle", fs:23, b:true});
    o += `<rect x="50" y="90" width="200" height="120" fill="#e6eef8" stroke="${FT_AZUL}" stroke-width="3"/>` + ftT(150, 232, "b", {a:"middle", fs:17, it:true, b:true}) + ftT(262, 156, "h", {fs:17, it:true, b:true}) + ftT(150, 262, "Rectángulo", {a:"middle", fs:17, b:true}) + ftT(150, 284, "P = 2·b + 2·h", {a:"middle", fs:15}) + ftT(150, 304, "A = b · h", {a:"middle", fs:15});
    o += `<polygon points="320,210 520,210 440,90" fill="#fbefdc" stroke="${FT_NARANJA}" stroke-width="3"/>` + NF.l(440, 90, 440, 210, FT_NARANJA, 2, "6 4") + ftT(420, 232, "b", {a:"middle", fs:17, it:true, b:true}) + ftT(448, 160, "h", {fs:17, it:true, b:true}) + ftT(420, 262, "Triángulo", {a:"middle", fs:17, b:true}) + ftT(420, 284, "P = suma de los lados", {a:"middle", fs:15}) + ftT(420, 304, "A = b · h / 2", {a:"middle", fs:15});
    o += NF.c(670, 150, 64, "#e5f2ec", FT_VERDE, 3) + NF.l(670, 150, 734, 150, FT_VERDE, 2.5) + `<circle cx="670" cy="150" r="4" fill="${FT_TINTA}"/>` + ftT(702, 142, "r", {a:"middle", fs:17, it:true, b:true}) + ftT(670, 262, "Círculo", {a:"middle", fs:17, b:true}) + ftT(670, 284, "P = 2 · π · r", {a:"middle", fs:15}) + ftT(670, 304, "A = π · r²", {a:"middle", fs:15});
    for (let i = 0; i <= 6; i++) o += NF.l(90 + i * 40, 350, 90 + i * 40, 430, FT_GRIS, 1); for (let j = 0; j <= 2; j++) o += NF.l(90, 350 + j * 40, 330, 350 + j * 40, FT_GRIS, 1);
    o += `<rect x="90" y="350" width="240" height="80" fill="none" stroke="${FT_AZUL}" stroke-width="3"/>` + ftT(360, 384, "6 × 2 = 12 baldosas:", {fs:16, b:true}) + ftT(360, 406, "el área cuenta cuántos cuadrados entran;", {fs:15, c:FT_SUAVE}) + ftT(360, 426, "el perímetro mide el borde (16 lados).", {fs:15, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-balanza", mat:"matematica", t:"Una ecuación como una balanza en equilibrio: 3x + 7 = 25", k:/lenguaje algebraico|\becuacion(es)? (de primer grado|lineal(es)?)|ecuaciones e inecuaciones|\becuaciones\b/, svg:() => {
    let o = ftT(400, 36, "Resolver una ecuación es mantener el equilibrio", {a:"middle", fs:22, b:true});
    const bal = (cx, cy, izq, der) => `<polygon points="${cx - 24},${cy + 90} ${cx + 24},${cy + 90} ${cx},${cy}" fill="#9aa3a0"/>` + NF.l(cx - 150, cy, cx + 150, cy, FT_TINTA, 4) + NF.l(cx - 130, cy, cx - 130, cy + 30, FT_SUAVE, 1.5) + NF.l(cx + 130, cy, cx + 130, cy + 30, FT_SUAVE, 1.5) + `<path d="M${cx - 185} ${cy + 30} h110 l-12 18 h-86 z M${cx + 75} ${cy + 30} h110 l-12 18 h-86 z" fill="#dfe6e2" stroke="${FT_TINTA}" stroke-width="1.5"/>` + ftT(cx - 130, cy + 70, izq, {a:"middle", fs:17, b:true, c:FT_AZUL}) + ftT(cx + 130, cy + 70, der, {a:"middle", fs:17, b:true, c:FT_AZUL});
    o += bal(400, 80, "x + x + x + 7", "25") + ftT(400, 222, "3x + 7 = 25", {a:"middle", fs:20, b:true});
    o += ftT(400, 262, "se saca 7 de los dos platos", {a:"middle", fs:15, c:FT_NARANJA});
    o += hisCaja(70, 290, 200, 70, HIS_CLARO.gris, FT_SUAVE, ["3x + 7 − 7 = 25 − 7", "3x = 18"], {fs:16});
    o += ftFlecha(274, 325, 316, 325, FT_TINTA, 2.5) + ftT(296, 312, "÷ 3", {a:"middle", fs:14, b:true, c:FT_NARANJA});
    o += hisCaja(320, 290, 170, 70, HIS_CLARO.gris, FT_SUAVE, ["3x : 3 = 18 : 3", "x = 6"], {fs:16});
    o += ftFlecha(494, 325, 536, 325, FT_TINTA, 2.5);
    o += hisCaja(540, 290, 200, 70, HIS_CLARO.verde, FT_VERDE, ["Verificación:", "3 · 6 + 7 = 25 ✓"], {fs:16, b1:1});
    o += ftT(400, 410, "Lo que se hace en un miembro se hace también en el otro.", {a:"middle", fs:16, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-inecuacion", mat:"matematica", t:"Una inecuación y su conjunto solución en la recta: 1800 + 600x ≤ 9000", k:/inecuacion(es)?|desigualdad(es)?/, svg:() => {
    let o = ftT(400, 36, "¿Hasta cuántos kilómetros alcanza con $9.000?", {a:"middle", fs:22, b:true});
    o += ftT(400, 96, "1800 + 600 · x ≤ 9000", {a:"middle", fs:22, b:true, c:FT_AZUL}) + ftT(400, 130, "600 · x ≤ 7200", {a:"middle", fs:19}) + ftT(400, 162, "x ≤ 12", {a:"middle", fs:22, b:true, c:FT_VERDE});
    const x = v => 100 + v * 40, y = 290;
    o += `<path d="M${x(0)} ${y} H${x(12)}" stroke="${FT_VERDE}" stroke-width="8" stroke-linecap="round" opacity="0.7"/>`;
    o += ftFlecha(70, y, 740, y, FT_TINTA, 2.5);
    for (let v = 0; v <= 15; v++) o += NF.l(x(v), y - 7, x(v), y + 7, FT_TINTA, 1.5) + (v % 3 === 0 ? ftT(x(v), y + 30, String(v), {a:"middle", fs:15}) : "");
    o += NF.c(x(12), y, 8, FT_VERDE, FT_TINTA, 2) + NF.c(x(0), y, 8, FT_VERDE, FT_TINTA, 2) + ftT(x(12), y - 22, "12 entra (≤)", {a:"middle", fs:14, b:true, c:FT_VERDE}) + ftT(x(14), y - 22, "no alcanza", {a:"middle", fs:14, c:FT_ROJO});
    o += ftT(400, y + 80, "km", {a:"middle", fs:15, c:FT_SUAVE}) + ftT(400, 420, "Solución: todos los valores de x entre 0 y 12, incluidos el 0 y el 12.", {a:"middle", fs:16, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-proporcion", mat:"matematica", t:"Proporcionalidad directa e inversa: tablas y gráficos", k:/proporcionalidad|magnitudes? (directa|inversa)mente|proporcional(es)?\b/, svg:() => {
    let o = ftT(400, 34, "Proporcionalidad directa e inversa", {a:"middle", fs:23, b:true});
    const P1 = (x, y) => [70 + x * 52, 380 - y * 2.6], P2 = (x, y) => [470 + x * 46, 380 - y * 2.2];
    o += ftFlecha(70, 380, 360, 380, FT_TINTA, 2) + ftFlecha(70, 380, 70, 90, FT_TINTA, 2) + ftT(360, 404, "kg de harina", {a:"end", fs:13}) + ftT(78, 78, "empanadas", {fs:13});
    o += m141Curva(x => 20 * x, 0, 5, P1, FT_VERDE) + [1, 3, 5].map(v => { const [a, b] = P1(v, 20 * v); return NF.c(a, b, 5, FT_VERDE, FT_VERDE) + ftT(a + 8, b + 18, `(${v}; ${20 * v})`, {fs:13, c:FT_VERDE}); }).join("");
    o += ftT(215, 430, "Directa: y = 20 · x", {a:"middle", fs:16, b:true, c:FT_VERDE}) + ftT(215, 452, "doble de harina → doble de empanadas", {a:"middle", fs:13, c:FT_SUAVE});
    o += ftFlecha(470, 380, 760, 380, FT_TINTA, 2) + ftFlecha(470, 380, 470, 90, FT_TINTA, 2) + ftT(760, 404, "personas", {a:"end", fs:13}) + ftT(478, 78, "días de trabajo", {fs:13});
    o += m141Curva(x => 120 / x, 1, 6, P2, FT_AZUL) + [1, 2, 4].map(v => { const [a, b] = P2(v, 120 / v); return NF.c(a, b, 5, FT_AZUL, FT_AZUL) + ftT(a + 8, b - 6, `(${v}; ${120 / v})`, {fs:13, c:FT_AZUL}); }).join("");
    o += ftT(615, 430, "Inversa: y = 120 / x", {a:"middle", fs:16, b:true, c:FT_AZUL}) + ftT(615, 452, "doble de personas → mitad de días", {a:"middle", fs:13, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-sistema", mat:"matematica", t:"Sistema de dos ecuaciones: las rectas se cortan en la solución", k:/sistemas? de ecuaciones|ecuaciones simultaneas/, svg:() => {
    let o = ftT(400, 34, "Gallinas y chanchos: 20 cabezas y 56 patas", {a:"middle", fs:22, b:true});
    const x0 = 90, y0 = 440, u = 16, P = (x, y) => [x0 + x * u, y0 - y * u];
    o += m141Ejes(x0, y0, u, 0, 28, 0, 22, {x:"gallinas (x)", y:"chanchos (y)"});
    for (let v = 4; v <= 28; v += 4) o += ftT(x0 + v * u, y0 + 20, String(v), {a:"middle", fs:12, c:FT_SUAVE}); for (let v = 4; v <= 20; v += 4) o += ftT(x0 - 10, y0 - v * u + 4, String(v), {a:"end", fs:12, c:FT_SUAVE});
    o += m141Curva(x => 20 - x, 0, 20, P, FT_AZUL) + m141Curva(x => (56 - 2 * x) / 4, 0, 28, P, FT_NARANJA);
    const [sx, sy] = P(12, 8); o += NF.c(sx, sy, 8, FT_ROJO, FT_ROJO) + ftT(sx + 14, sy - 12, "(12; 8)", {fs:17, b:true, c:FT_ROJO});
    o += hisCaja(540, 70, 230, 150, HIS_CLARO.gris, FT_SUAVE, ["x + y = 20 (cabezas)", "2x + 4y = 56 (patas)", "", "Solución: 12 gallinas", "y 8 chanchos"], {fs:15});
    o += ftT(P(2, 18)[0] + 6, P(2, 18)[1] - 6, "x + y = 20", {fs:14, b:true, c:FT_AZUL}) + ftT(P(22, 3)[0], P(22, 3)[1] - 12, "2x + 4y = 56", {fs:14, b:true, c:FT_NARANJA});
    return ftSvg(o); }},
  {id:"m141-probabilidad", mat:"matematica", t:"Suma de dos dados: 7 es la suma más probable", k:/probabilidad(es)?|combinatoria|\bazar\b|\bdados\b|laplace/, svg:() => {
    let o = ftT(400, 34, "Sumas al tirar dos dados", {a:"middle", fs:23, b:true});
    const x0 = 120, y0 = 90, c = 50;
    for (let i = 1; i <= 6; i++){ o += ftT(x0 + (i - 0.5) * c, y0 - 10, String(i), {a:"middle", fs:16, b:true, c:FT_AZUL}) + ftT(x0 - 16, y0 + (i - 0.5) * c + 6, String(i), {a:"middle", fs:16, b:true, c:FT_ROJO}); }
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++){ const s = i + j, f = s === 7 ? "#d9ecdf" : s === 12 ? "#f8e3e1" : "#ffffff"; o += NF.r(x0 + (i - 1) * c, y0 + (j - 1) * c, c, c, f, FT_GRIS) + ftT(x0 + (i - 0.5) * c, y0 + (j - 0.5) * c + 6, String(s), {a:"middle", fs:17, b:s === 7 || s === 12}); }
    o += ftT(x0 + 3 * c, y0 + 6 * c + 30, "dado azul", {a:"middle", fs:14, c:FT_AZUL}) + `<text x="${x0 - 44}" y="${y0 + 3 * c}" font-size="14" fill="${FT_ROJO}" text-anchor="middle" transform="rotate(-90 ${x0 - 44} ${y0 + 3 * c})">dado rojo</text>`;
    o += hisCaja(500, 110, 270, 110, HIS_CLARO.verde, FT_VERDE, ["Sacar 7: 6 casos de 36", "P(7) = 6/36 = 1/6"], {fs:17, b1:1});
    o += hisCaja(500, 250, 270, 110, HIS_CLARO.rojo, FT_ROJO, ["Sacar 12: 1 caso de 36", "P(12) = 1/36"], {fs:17, b1:1});
    o += ftT(635, 400, "Los 36 resultados son", {a:"middle", fs:14, c:FT_SUAVE}) + ftT(635, 418, "igualmente probables.", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-dispersion", mat:"matematica", t:"Mismo promedio, distinta dispersión", k:/dispersion|desvio|varianza|medidas de posicion|cuartiles|^estadistica$/, svg:() => {
    let o = ftT(400, 34, "Mismo promedio, distinta dispersión", {a:"middle", fs:23, b:true});
    const x = v => 110 + (v - 2) * 66;
    const fila = (y, D, c, t1, t2) => { let s = NF.l(80, y, 720, y, FT_TINTA, 2); for (let v = 2; v <= 11; v++) s += NF.l(x(v), y, x(v), y + 7) + ftT(x(v), y + 26, String(v), {a:"middle", fs:13, c:FT_SUAVE}); const n = {}; D.forEach(v => { n[v] = (n[v] || 0) + 1; s += NF.c(x(v), y - 16 - (n[v] - 1) * 28, 12, c, FT_TINTA, 1.5); }); s += NF.l(x(7), y - 130, x(7), y, FT_ROJO, 2, "6 4") + ftT(740, y - 60, t1, {a:"end", fs:16, b:true}) + ftT(740, y - 38, t2, {a:"end", fs:14, c:FT_SUAVE}); return s; };
    o += fila(200, [7, 7, 7, 7], "#9fd0b4", "Ana: 7, 7, 7, 7", "desvío: 0") + fila(400, [4, 10, 4, 10], "#a9c6ea", "Beto: 4, 10, 4, 10", "desvío: 3");
    o += ftT(x(7), 66, "promedio 7", {a:"middle", fs:15, b:true, c:FT_ROJO});
    o += ftT(400, 470, "El desvío estándar mide cuánto se alejan los datos del promedio.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o); }},
  {id:"m141-correlacion", mat:"matematica", t:"Nube de puntos y recta de regresión: horas de sueño y nota", k:/correlacion|regresion|nube de puntos|analisis de datos|dos variables estadisticas/, svg:() => {
    let o = ftT(400, 34, "¿Dormir más se relaciona con sacar mejor nota?", {a:"middle", fs:22, b:true});
    const P = (x, y) => [110 + (x - 4) * 110, 430 - (y - 2) * 40];
    o += ftFlecha(110, 430, 720, 430, FT_TINTA, 2) + ftFlecha(110, 430, 110, 60, FT_TINTA, 2) + ftT(720, 476, "horas de sueño", {a:"end", fs:14}) + ftT(118, 66, "nota", {fs:14});
    for (let h = 5; h <= 9; h++) o += ftT(P(h, 2)[0], 452, String(h), {a:"middle", fs:12, c:FT_SUAVE}); for (let n = 4; n <= 10; n += 2) o += ftT(100, P(4, n)[1] + 4, String(n), {a:"end", fs:12, c:FT_SUAVE});
    [[5, 4], [5.5, 6], [6, 5], [6, 7], [6.5, 6], [7, 7], [7, 8], [7.5, 6], [8, 8], [8, 9], [8.5, 7], [9, 9]].forEach(([h, n]) => { const [a, b] = P(h, n); o += NF.c(a, b, 7, "#a9c6ea", FT_AZUL, 1.5); });
    const [a1, b1] = P(4.6, 4.2), [a2, b2] = P(9.4, 9.3); o += NF.l(a1, b1, a2, b2, FT_ROJO, 3) + ftT(a2 - 4, b2 - 12, "recta de regresión", {a:"end", fs:14, b:true, c:FT_ROJO});
    o += hisCaja(470, 300, 250, 74, HIS_CLARO.gris, FT_SUAVE, ["correlación positiva:", "una crece cuando crece la otra,", "pero no prueba que una cause la otra"], {fs:13, b1:1});
    return ftSvg(o + NF.pie("Figura de Lapacho. Datos inventados para el ejemplo.")); }},
  {id:"m141-exponencial", mat:"matematica", t:"Función exponencial y logarítmica: una es la inversa de la otra", k:/exponencial(es)?|logaritm/, svg:() => {
    let o = ftT(400, 34, "y = 2ˣ  y  y = log₂ x", {a:"middle", fs:23, b:true});
    const x0 = 330, y0 = 290, u = 40, P = (x, y) => [x0 + x * u, y0 - y * u];
    o += m141Ejes(x0, y0, u, -5, 6, -4, 5);
    for (let v = -4; v <= 5; v++) if (v) o += ftT(x0 + v * u, y0 + 18, String(v).replace("-", "−"), {a:"middle", fs:11, c:FT_SUAVE});
    o += m141Curva(x => x, -4, 5, P, FT_GRIS, 2, "6 6") + m141Curva(x => Math.pow(2, x), -5, 2.3, P, FT_AZUL) + m141Curva(x => Math.log2(x), 0.035, 6, P, FT_VERDE);
    o += ftT(P(2.3, 5)[0] + 8, P(2.3, 5)[1] + 16, "y = 2ˣ", {fs:16, b:true, c:FT_AZUL}) + ftT(P(5.6, 2.5)[0], P(5.6, 2.5)[1] - 4, "y = log₂ x", {a:"end", fs:16, b:true, c:FT_VERDE}) + ftT(P(4.4, 4.4)[0] + 8, P(4.4, 4.4)[1], "y = x", {fs:14, c:FT_SUAVE});
    o += NF.c(...P(0, 1), 5, FT_AZUL, FT_AZUL) + NF.c(...P(1, 0), 5, FT_VERDE, FT_VERDE);
    o += hisCaja(560, 330, 220, 110, HIS_CLARO.gris, FT_SUAVE, ["2³ = 8  ⟺  log₂ 8 = 3", "", "Son simétricas", "respecto de y = x"], {fs:14});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-polinomio", mat:"matematica", t:"Función polinómica de grado 3 y sus raíces", k:/polinomi|funciones? polinomicas?/, svg:() => {
    let o = ftT(400, 34, "P(x) = (x + 2) · (x − 1) · (x − 3)", {a:"middle", fs:22, b:true});
    const x0 = 330, y0 = 270, u = 44, uy = 14, P = (x, y) => [x0 + x * u, y0 - y * uy];
    for (let i = -4; i <= 5; i++) o += NF.l(x0 + i * u, 60, x0 + i * u, 470, "#e6ebe8", 1);
    o += ftFlecha(x0 - 4 * u, y0, x0 + 5 * u + 14, y0, FT_TINTA, 2) + ftFlecha(x0, 470, x0, 56, FT_TINTA, 2) + ftT(x0 + 5 * u + 10, y0 + 22, "x", {fs:15, it:true}) + ftT(x0 + 10, 66, "y", {fs:15, it:true});
    for (let v = -3; v <= 4; v++) if (v) o += ftT(x0 + v * u, y0 + 18, String(v).replace("-", "−"), {a:"middle", fs:12, c:FT_SUAVE});
    o += m141Curva(x => (x + 2) * (x - 1) * (x - 3), -2.6, 3.9, P, FT_AZUL);
    [-2, 1, 3].forEach(r => { const [a, b] = P(r, 0); o += NF.c(a, b, 7, FT_ROJO, FT_ROJO); });
    const [ca, cb] = P(0, 6); o += NF.c(ca, cb, 5, FT_NARANJA, FT_NARANJA) + ftT(ca + 10, cb - 6, "(0; 6)", {fs:14, b:true, c:FT_NARANJA});
    o += hisCaja(580, 90, 200, 120, HIS_CLARO.gris, FT_SUAVE, ["Raíces: −2, 1 y 3", "(donde corta al eje x)", "", "Grado 3: a lo sumo", "3 raíces reales"], {fs:13});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-circtrig", mat:"matematica", t:"De la circunferencia trigonométrica al gráfico de y = sen x", k:/funciones trigonometricas|circunferencia trigonometrica|funcion seno|funciones? periodicas?/, svg:() => {
    let o = ftT(400, 34, "La circunferencia trigonométrica y la función seno", {a:"middle", fs:21, b:true});
    const cx = 150, cy = 250, R = 90, a = 50 * Math.PI / 180, px = cx + R * Math.cos(a), py = cy - R * Math.sin(a);
    o += NF.l(40, cy, 260, cy, FT_TINTA, 1.5) + NF.l(cx, 140, cx, 360, FT_TINTA, 1.5) + NF.c(cx, cy, R, "none", FT_TINTA, 2.5);
    o += NF.l(cx, cy, px, py, FT_TINTA, 2.5) + NF.l(px, py, px, cy, FT_ROJO, 3.5) + NF.c(px, py, 5, FT_ROJO, FT_ROJO) + `<path d="M${cx + 28} ${cy} A28 28 0 0 0 ${(cx + 28 * Math.cos(a)).toFixed(1)} ${(cy - 28 * Math.sin(a)).toFixed(1)}" fill="none" stroke="${FT_AZUL}" stroke-width="2"/>` + ftT(cx + 34, cy - 10, "x", {fs:15, it:true, c:FT_AZUL}) + ftT(px + 8, (py + cy) / 2 + 4, "sen x", {fs:14, b:true, c:FT_ROJO}) + ftT(cx + 4, cy + R + 22, "radio 1", {fs:13, c:FT_SUAVE});
    const g0 = 320, gy = cy, gu = 64, G = t => g0 + t / (Math.PI / 2) * gu;
    o += ftFlecha(g0, gy, 780, gy, FT_TINTA, 2) + ftFlecha(g0, 360, g0, 140, FT_TINTA, 2) + ftT(g0 - 8, gy - R + 4, "1", {a:"end", fs:13}) + ftT(g0 - 8, gy + R + 4, "−1", {a:"end", fs:13});
    [["π/2", 1], ["π", 2], ["3π/2", 3], ["2π", 4], ["5π/2", 5], ["3π", 6]].forEach(([s, k]) => { o += NF.l(g0 + k * gu, gy - 5, g0 + k * gu, gy + 5) + ftT(g0 + k * gu, gy + R + 22, s, {a:"middle", fs:12, c:FT_SUAVE}); });
    o += m141Curva(t => Math.sin(t), 0, 3 * Math.PI, (t, y) => [G(t), gy - y * R], FT_ROJO);
    o += NF.l(px, py, G(a), py, FT_GRIS, 1.5, "5 5") + NF.c(G(a), py, 5, FT_ROJO, FT_ROJO);
    o += NF.l(g0, gy - R - 30, g0 + 4 * gu, gy - R - 30, FT_VIOLETA, 2) + ftT(g0 + 2 * gu, gy - R - 38, "período: 2π", {a:"middle", fs:14, b:true, c:FT_VIOLETA});
    o += ftT(400, 440, "Cada vuelta completa (2π) el gráfico se repite: la función seno es periódica.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-sucesion", mat:"matematica", t:"Sucesiones: una que crece de a 3 y otra que se acerca a 0", k:/sucesion(es)?|regularidad(es)?|nociones de limite|\blimites?\b|\bpatron(es)?\b/, svg:() => {
    let o = ftT(400, 34, "Dos sucesiones", {a:"middle", fs:23, b:true});
    const fos = (x, y, n) => { let s = ""; for (let i = 0; i < n; i++){ const a = x + i * 34; s += NF.l(a, y, a + 34, y, "#b36b00", 4) + NF.l(a, y + 34, a + 34, y + 34, "#b36b00", 4) + NF.l(a + 34, y, a + 34, y + 34, "#b36b00", 4); } return s + NF.l(x, y, x, y + 34, "#b36b00", 4); };
    [[1, 40], [2, 170], [3, 320]].forEach(([n, x]) => { o += fos(x, 80, n) + ftT(x + n * 17, 142, `${n} cuadrado${n > 1 ? "s" : ""}`, {a:"middle", fs:13}) + ftT(x + n * 17, 160, `${3 * n + 1} fósforos`, {a:"middle", fs:13, b:true}); });
    o += ftT(225, 210, "aₙ = 3 · n + 1: cada término suma 3 (aritmética)", {a:"middle", fs:15, b:true, c:FT_NARANJA});
    const P = (n, y) => [470 + n * 30, 440 - y * 300];
    o += ftFlecha(470, 440, 780, 440, FT_TINTA, 2) + ftFlecha(470, 440, 470, 80, FT_TINTA, 2) + ftT(780, 462, "n", {a:"end", fs:15, it:true}) + ftT(478, 90, "aₙ", {fs:15, it:true});
    for (let n = 1; n <= 9; n++){ const [a, b] = P(n, 1 / n); o += NF.c(a, b, 5, FT_AZUL, FT_AZUL); if (n <= 4) o += ftT(a + 8, b - 6, `1/${n}`, {fs:12, c:FT_AZUL}); }
    o += NF.l(470, 440, 770, 440, FT_ROJO, 2, "6 4") + ftT(620, 470, "aₙ = 1/n se acerca a 0: su límite es 0", {a:"middle", fs:14, b:true, c:FT_AZUL});
    o += ftT(60, 280, "n", {fs:15, b:true, it:true}) + ftT(60, 310, "aₙ", {fs:15, b:true, it:true}) + [[1, 4], [2, 7], [3, 10], [4, 13], ["…", "…"], [50, 151]].map(([n, a], i) => NF.r(100 + i * 52, 260, 52, 30, "#ffffff", FT_GRIS) + NF.r(100 + i * 52, 290, 52, 30, "#fbefdc", FT_GRIS) + ftT(126 + i * 52, 281, String(n), {a:"middle", fs:15}) + ftT(126 + i * 52, 311, String(a), {a:"middle", fs:15})).join("");
    return ftSvg(o); }},
  {id:"m141-derivada", mat:"matematica", t:"Derivada: de la recta secante a la recta tangente", k:/derivadas?\b|introduccion al calculo|recta tangente|razon de cambio|calculo diferencial/, svg:() => {
    let o = ftT(400, 34, "La derivada es la pendiente de la recta tangente", {a:"middle", fs:21, b:true});
    const P = (x, y) => [100 + x * 110, 440 - y * 25], f = x => 0.5 * x * x + 1;
    o += ftFlecha(100, 440, 760, 440, FT_TINTA, 2) + ftFlecha(100, 440, 100, 60, FT_TINTA, 2) + ftT(760, 462, "x", {fs:15, it:true}) + ftT(108, 68, "y", {fs:15, it:true});
    o += m141Curva(f, 0, 5.1, P, FT_AZUL);
    const a = 2, m = a; o += m141Curva(x => f(a) + m * (x - a), 0.6, 4.6, P, FT_ROJO, 3);
    [4, 3].forEach((b, i) => { const mb = (f(b) - f(a)) / (b - a); o += m141Curva(x => f(a) + mb * (x - a), 1.3, b + 0.6, P, FT_GRIS, 2, "6 5") + NF.c(...P(b, f(b)), 5, FT_GRIS, FT_GRIS); });
    const [ax, ay] = P(a, f(a)); o += NF.c(ax, ay, 7, FT_ROJO, FT_ROJO) + ftT(ax + 12, ay + 26, "x₀ = 2", {fs:15, b:true, c:FT_ROJO});
    o += ftT(P(4.6, f(a) + m * 2.6)[0] - 6, P(4.6, f(a) + m * 2.6)[1] + 26, "tangente", {a:"end", fs:15, b:true, c:FT_ROJO}) + ftT(P(4.7, 11.6)[0] + 6, P(4.7, 11.6)[1], "secantes", {fs:14, c:FT_SUAVE});
    o += hisCaja(500, 300, 250, 100, HIS_CLARO.gris, FT_SUAVE, ["Al acercar el segundo punto,", "las secantes se parecen cada", "vez más a la tangente."], {fs:14});
    return ftSvg(o + NF.pie()); }},
  {id:"m141-interes", mat:"matematica", t:"Interés simple e interés compuesto en el tiempo", k:/interes(es)? (simple|compuesto)|matematica financiera|financier[ao]s?/, svg:() => {
    let o = ftT(400, 34, "$100.000 al 3 % mensual durante 24 meses", {a:"middle", fs:22, b:true});
    const P = (n, c) => [110 + n * 24, 440 - (c - 100) * 3.1];
    o += ftFlecha(110, 440, 720, 440, FT_TINTA, 2) + ftFlecha(110, 440, 110, 60, FT_TINTA, 2) + ftT(730, 444, "meses", {fs:14}) + ftT(118, 68, "miles de $", {fs:14});
    for (let n = 0; n <= 24; n += 6) o += ftT(P(n, 100)[0], 460, String(n), {a:"middle", fs:12, c:FT_SUAVE}); for (let c = 100; c <= 200; c += 25) o += ftT(102, P(0, c)[1] + 4, String(c), {a:"end", fs:12, c:FT_SUAVE});
    o += m141Curva(n => 100 * (1 + 0.03 * n), 0, 24, P, FT_VERDE) + m141Curva(n => 100 * Math.pow(1.03, n), 0, 24, P, FT_ROJO);
    const [sx, sy] = P(24, 172), [cx, cy] = P(24, 100 * Math.pow(1.03, 24));
    o += NF.c(sx, sy, 6, FT_VERDE, FT_VERDE) + ftT(sx + 10, sy + 20, "simple: 172", {fs:14, b:true, c:FT_VERDE}) + NF.c(cx, cy, 6, FT_ROJO, FT_ROJO) + ftT(cx - 12, cy - 8, "compuesto: 203", {a:"end", fs:14, b:true, c:FT_ROJO});
    o += hisCaja(140, 90, 300, 88, HIS_CLARO.gris, FT_SUAVE, ["Simple: el interés se calcula siempre", "sobre los $100.000 (crece en recta).", "Compuesto: el interés también genera interés."], {fs:13});
    return ftSvg(o + NF.pie()); }}
];
const FX141 = [
  ["m141-areas", "Área del rectángulo", "A = b · h", "b: base; h: altura"],
  ["m141-areas", "Área del triángulo", "A = \\frac{b · h}{2}", "b: base; h: altura correspondiente a esa base"],
  ["m141-areas", "Área del círculo", "A = \\pi · r^2", "r: radio; π ≈ 3,14"],
  ["m141-areas", "Longitud de la circunferencia", "P = 2 · \\pi · r", "r: radio"],
  ["m141-balanza", "Ecuación de primer grado", "a · x + b = c  →  x = \\frac{c - b}{a}", "con a distinto de 0"],
  ["m141-proporcion", "Proporcionalidad directa", "y = k · x", "k: constante de proporcionalidad (el cociente y / x es siempre el mismo)"],
  ["m141-proporcion", "Proporcionalidad inversa", "y = \\frac{k}{x}", "k: constante (el producto x · y es siempre el mismo)"],
  ["m141-probabilidad", "Regla de Laplace", "P(A) = \\frac{casos favorables}{casos posibles}", "si todos los resultados son igualmente probables"],
  ["m141-probabilidad", "Permutaciones de n elementos", "P_{n} = n! = n · (n - 1) · … · 2 · 1", "por ejemplo, 3! = 6 maneras de ordenar 3 personas"],
  ["m141-dispersion", "Desvío estándar", "\\sigma = \\sqrt{\\frac{\\Sigma (x_{i} - media)^2}{n}}", "n: cantidad de datos; mide cuánto se alejan del promedio"],
  ["m141-exponencial", "Función exponencial", "y = a · b^x", "b > 0 y distinto de 1: si b > 1 crece, si 0 < b < 1 decrece"],
  ["m141-exponencial", "Logaritmo", "log_{b}(y) = x  ⟺  b^x = y", "el logaritmo es el exponente al que hay que elevar la base"],
  ["m141-polinomio", "Forma factorizada de un polinomio de grado 3", "P(x) = a · (x - x_{1}) · (x - x_{2}) · (x - x_{3})", "x₁, x₂, x₃: raíces"],
  ["m141-circtrig", "Función seno", "y = A · sen(B · x)", "A: amplitud; período T = 2π / B"],
  ["m141-sucesion", "Sucesión aritmética", "a_{n} = a_{1} + (n - 1) · d", "d: diferencia entre dos términos consecutivos"],
  ["m141-sucesion", "Sucesión geométrica", "a_{n} = a_{1} · r^{n - 1}", "r: razón entre dos términos consecutivos"],
  ["m141-derivada", "Pendiente de la recta secante", "m = \\frac{f(x_{0} + h) - f(x_{0})}{h}", "cuando h se acerca a 0, se acerca a la derivada f'(x₀)"],
  ["m141-interes", "Interés simple", "C_{n} = C_{0} · (1 + i · n)", "C₀: capital inicial; i: tasa por período; n: cantidad de períodos"],
  ["m141-interes", "Interés compuesto", "C_{n} = C_{0} · (1 + i)^n", "C₀: capital inicial; i: tasa por período; n: cantidad de períodos"],
  ["m-cuadratica", "Vértice de la parábola", "x_{v} = \\frac{-b}{2 · a}", "para y = a·x² + b·x + c"],
  ["m-trigo", "Coseno de un ángulo", "\\cos \\alpha = \\frac{cateto adyacente}{hipotenusa}", ""],
  ["m-trigo", "Tangente de un ángulo", "tg \\alpha = \\frac{cateto opuesto}{cateto adyacente}", ""]
];
/* Las figuras nuevas de Matemática, solo en Matemática */
function figurasTemaV142(){
  const L = figurasTemaV141();
  try { const m = val("materia"); return L.filter(f => !/^m141-/.test(f.id) || !m || m === "matematica"); }
  catch (e) { logSilencioso(e); return L; }
}
function initV141(){
  try {
    FIG141.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    FX141.forEach(([fig, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === fig && x.t === t)) FX_TEMA.push({fig, t, f, vars}); });
    const kf = (id, fn) => { const f = FIG_TEMA.find(x => x.id === id); if (f) f.k = fn(f.k.source); };
    kf("m-cuadratica", s => new RegExp(s + "|\\bcuadraticas?\\b"));
    kf("m-tendencia", s => new RegExp(s + "|\\bestadisticas?\\b(?! de (la )?poblacion)|medidas de posicion"));
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV141", e, "aviso"); }
}
function matProbDe(terms){
  if (!mat141()) return matProbDeV141(terms);
  try {
    const T = (terms || []).filter(Boolean), B = [...MAT141, ...MAT_PROB];
    const mejor = W => B.map(x => ({x, s:puntajePalabras(W, x.k)})).filter(o => o.s > 0).sort((a, b) => b.s - a.s)[0];
    /* primero lo que coincide con el tema; ante un empate, el problema escrito para ese tema */
    const r = (T[0] && mejor([T[0]])) || mejor(T);
    return r ? r.x.q : "";
  } catch (e) { logSilencioso(e); return matProbDeV141(terms); }
}

