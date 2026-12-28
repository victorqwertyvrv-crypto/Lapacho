/* ============================================================
   Versión 142: Química, segunda revisión de coherencia.
   Cada tema tiene su propia situación de inicio (antes el trapiche se repetía en cinco temas),
   los NAP se asignan tema por tema y se suman figuras y fórmulas. Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado142(tema){
  try { return legado141(tema) || (!!state.leg142 && state.leg142 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV143(){ const f = fotoV142(); f.r142 = 1; f.leg142 = state.leg142 || ""; return f; }
function aplicarV143(saved){
  state.leg142 = saved && saved.v ? (saved.r142 ? (saved.leg142 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV142(saved);
}
function qui142(m){ return mat136(m) === "quimica" && !legado142(val("tema")); }
const anio142 = () => { try { return String(val("anio") || ""); } catch (e) { return ""; } };

/* Situaciones de inicio para los temas que repetían el trapiche, el limón o la etiqueta del agua mineral */
const CTX142 = [
  {a:["cn"], solo137:"quimica142", anios:["7"], k:"sistemas materiales homogeneos heterogeneos componentes", ver:"una foto de tres frascos: uno con agua de {rio} juntada después de una tormenta, otro con agua con sal y otro con agua y aceite", q:"¿En cuáles se ve a simple vista que hay más de un material? Y en el agua con sal, ¿hay uno solo?", cts:"el agua de los ríos de la provincia y los materiales que arrastra después de las lluvias"},
  {a:["cn"], solo137:"quimica142", anios:["8"], k:"soluciones solucion soluto solvente concentracion disolucion", ver:"una foto del cartel del centro de salud que explica cómo preparar el suero casero con agua hervida, azúcar y sal", q:"¿Por qué hay que medir la sal y el azúcar con tanto cuidado? ¿Qué pasaría si ponemos el doble?", cts:"el suero casero para prevenir la deshidratación en los días de calor"},
  {a:["cn"], solo137:"quimica142", anios:["9"], k:"soluciones sistemas dispersos dispersion coloides suspensiones", ver:"una foto de tres vasos con agua: uno con sal, otro con un chorrito de leche y otro con tierra, iluminados de costado con una linterna", q:"¿En cuál se ve el haz de luz atravesando el líquido? ¿Cuál se separa si lo dejamos quieto un rato?", cts:"las mezclas de la cocina: el agua con sal, la leche, la mayonesa y la gelatina"},
  {a:["cn"], solo137:"quimica142", anios:["10"], k:"soluciones solucion concentracion molaridad dilucion", ver:"una foto de la etiqueta de un bidón de lavandina, donde dice cuántos gramos de cloro activo tiene por litro", q:"¿Qué quiere decir ese número? Si para lavar las verduras se pone una cucharadita en un litro de agua, ¿cuánto cloro queda en ese litro?", cts:"el uso seguro de la lavandina en la casa y la potabilización del agua"},
  {a:["cn"], solo137:"quimica142", anios:["10"], k:"propiedades periodicas periodica tabla estructura atomica elementos", ver:"una foto del salar del Hombre Muerto, en Catamarca, de donde se extrae litio", q:"¿Por qué el litio sirve para las baterías de los celulares? ¿Qué tiene en común con el sodio de la sal de mesa?", cts:"la extracción de litio en los salares del Noroeste y su uso en las baterías"}
];
/* Contextos de la versión 137 que ya no se usan en algunos temas */
const NO142 = [
  ["¿Cómo se pasa del jugo de la caña al azúcar que compramos en el almacén?", (tn, a) => /soluciones|sistemas materiales|dispersos/.test(tn)],
  ["¿Por qué el limón tiene gusto agrio? ¿Qué otras cosas de la cocina son ácidas como él?", (tn, a) => a === "11"]
];
function ctxDiscOk(c){
  try {
    if (c && c.solo137 === "quimica142") return qui142() && (!c.anios || c.anios.includes(anio142()));
    if (c && c.no142 && qui142() && c.no142(ftNorm(val("tema")), anio142())) return false;
  } catch (e) { logSilencioso(e); }
  return ctxDiscOkV142(c);
}

/* Preguntas para anticipar escritas para un tema y un año */
const ANT142 = [
  {anios:["9"], t:/estructura atomica y (la )?tabla/, k:"", q:"¿Por qué los fuegos artificiales de Año Nuevo tienen colores distintos, si todos explotan igual?", exp:"el docente acerca a la llama de un mechero un alambre con sal de mesa (la llama se pone amarilla) y otro con sulfato de cobre (verde); se relaciona cada color con los electrones de cada elemento"},
  {anios:["9"], t:/^reacciones/, k:"", q:"Si ponemos una pastilla efervescente en agua, dentro de una botella tapada con un globo, ¿la balanza va a marcar lo mismo antes y después? ¿Y si la botella queda destapada?", exp:"se pesa en una balanza de cocina la botella con agua, la pastilla y el globo antes y después de la reacción, primero cerrada y después abierta"},
  {anios:["10"], t:/^reacciones/, k:"", q:"Para un sándwich hacen falta 2 rodajas de pan y 1 feta de jamón. Si tenemos 10 rodajas y 4 fetas, ¿cuántos sándwiches salen y qué sobra? ¿Pasa algo parecido en una reacción química?", exp:"se ponen 2 cucharaditas de bicarbonato en botellas con distintas cantidades de vinagre, con un globo en cada pico, y se comparan los globos para encontrar el reactivo que se acaba primero"},
  {anios:["10"], t:/fuerzas intermoleculares/, k:"", q:"Si mojamos una mano con agua y la otra con alcohol, ¿cuál se seca primero? ¿Por qué?", exp:"se ponen gotas de agua, de alcohol y de aceite sobre un vidrio y se mide cuánto tarda cada una en evaporarse; después se cuenta cuántas gotas de cada líquido entran sobre una moneda"},
  {anios:["11"], t:/acidos y bases/, k:"", q:"¿Por qué un antiácido calma la acidez de estómago? ¿Qué le pasa al ácido?", exp:"con agua de repollo colorado como indicador, se agrega leche de magnesia gota a gota a un vaso con vinagre y se observa el cambio de color hasta que la solución queda neutra"}
];
function anticipaDe(terms, mat){
  try {
    if (qui142(mat)){
      const t0 = ftNorm((terms || [])[0] || ""), a = anio142();
      const x = t0 && ANT142.find(x => x.anios.includes(a) && x.t.test(t0));
      if (x) return x;
    }
  } catch (e) { logSilencioso(e); }
  return anticipaDeV142(terms, mat);
}

/* NAP asignados tema por tema (el comienzo del enunciado del documento nacional) */
const NAPQ142 = [
  [["7"], /sistemas materiales/, ["Propiedades de los materiales para elegir métodos de separación", "Modelo cinético corpuscular"]],
  [["8"], /^uniones/, ["Teoría atómico-molecular: moléculas", "Uso inicial de la tabla periódica y del lenguaje químico"]],
  [["8"], /^soluciones/, ["Modelo cinético corpuscular", "Consecuencias ambientales de la solubilidad"]],
  [["9"], /estructura atomica y (la )?tabla/, ["Tabla periódica como herramienta", "Reacciones nucleares explicadas con un modelo atómico"]],
  [["9"], /^reacciones/, ["Teoría atómico-molecular para explicar la conservación", "Variables que influyen en la velocidad"]],
  [["9"], /sistemas dispersos/, ["Soluciones acuosas ácidas, básicas y neutras"]],
  [["9"], /endotermicos|exotermicos/, ["Teoría atómico-molecular para explicar la conservación"]],
  [["10"], /propiedades periodicas/, ["Propiedades de sustancias y materiales explicadas", "Lenguaje químico"]],
  [["10"], /^reacciones/, ["Aspectos materiales y energéticos", "Lenguaje químico"]],
  [["10"], /^soluciones/, ["Propiedades de sustancias y materiales explicadas", "Aspectos materiales y energéticos"]],
  [["11"], /organica/, ["Ventajas y desventajas de materiales sintéticos", "Propiedades de sustancias y materiales explicadas"]],
  [["11"], /equilibrio/, ["Equilibrio químico y factores", "Aspectos materiales y energéticos"]],
  [["12"], /ambiental/, ["Posición crítica sobre temas controversiales", "Ventajas y desventajas de materiales sintéticos"]],
  [["12"], /industrial/, ["Ventajas y desventajas de materiales sintéticos", "Reacciones químicas de la vida cotidiana", "Equilibrio químico y factores"]]
];
function napSugeridosV143(materia, anio, pesos, max, anual){
  const R = napSugeridosV142(materia, anio, pesos, max, anual);
  try {
    if (anual || materia !== "quimica" || legado142(val("tema"))) return R;
    const tn = ftNorm(val("tema")), a = String(anio || ""), m = NAPQ142.find(x => x[0].includes(a) && x[1].test(tn));
    const D = m && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    m[2].forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    if (!out.length) return R;
    return [...out, ...(R || []).filter(x => x.gen)];
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras nuevas de Química */
const q142Vaso = (x, y, w, h, liq, puntos) => `<path d="M${x} ${y} V${y + h} Q${x} ${y + h + 12} ${x + 12} ${y + h + 12} H${x + w - 12} Q${x + w} ${y + h + 12} ${x + w} ${y + h} V${y}" fill="none" stroke="${FT_TINTA}" stroke-width="3"/><rect x="${x + 3}" y="${y + 40}" width="${w - 6}" height="${h + 8 - 40}" fill="${liq}"/>${puntos}`;
const FIG142 = [
  {id:"q142-bioetanol", mat:"quimica", t:"De la caña al bioetanol: azúcar, melaza, fermentación y destilación", k:/quimica industrial|bioetanol|fermentacion alcoholica/, svg:() => {
    let o = ftT(400, 36, "De la caña de azúcar al bioetanol", {a:"middle", fs:22, b:true});
    const caja = (x, y, w, L, f, b, b1) => hisCaja(x, y, w, 64, f, b, L, {fs:15, b1:b1 == null ? 1 : b1});
    o += caja(20, 70, 170, ["Caña de azúcar", "cosecha (zafra)"], HIS_CLARO.verde, FT_VERDE);
    o += ftFlecha(194, 102, 224, 102, FT_TINTA, 2.5);
    o += caja(228, 70, 150, ["Trapiche", "molienda: jugo"], HIS_CLARO.gris, FT_SUAVE);
    o += ftFlecha(382, 102, 422, 102, FT_TINTA, 2.5);
    o += caja(426, 70, 170, ["Cocción", "y cristalización"], HIS_CLARO.gris, FT_SUAVE);
    o += ftFlecha(600, 102, 640, 102, FT_TINTA, 2.5);
    o += caja(644, 70, 130, ["Azúcar"], HIS_CLARO.naranja, FT_NARANJA);
    o += ftFlecha(511, 138, 511, 196, FT_TINTA, 2.5) + ftT(522, 172, "queda la melaza", {fs:14, c:FT_SUAVE});
    o += caja(426, 200, 170, ["Fermentación", "levaduras, 30 a 35 °C"], HIS_CLARO.azul, FT_AZUL);
    o += ftT(511, 290, "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂", {a:"middle", fs:16, b:true, c:FT_AZUL});
    o += ftFlecha(422, 232, 382, 232, FT_TINTA, 2.5);
    o += caja(228, 200, 150, ["Destilación", "separa el alcohol"], HIS_CLARO.gris, FT_SUAVE);
    o += ftFlecha(224, 232, 194, 232, FT_TINTA, 2.5);
    o += caja(20, 200, 170, ["Bioetanol", "se mezcla con nafta"], HIS_CLARO.verde, FT_VERDE);
    o += ftFlecha(303, 268, 303, 330, FT_ROJO, 2.5);
    o += hisCaja(183, 334, 240, 64, HIS_CLARO.rojo, FT_ROJO, ["Vinaza", "residuo de la destilación"], {fs:15, b1:1});
    o += ftT(440, 360, "Se trata antes de volcarla: se usa para", {fs:15, c:FT_SUAVE}) + ftT(440, 382, "fertirriego, compost o biogás.", {fs:15, c:FT_SUAVE});
    o += ftT(400, 440, "La fermentación es una reacción química; la destilación, un método de separación.", {a:"middle", fs:16, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"q142-ambiental", mat:"quimica", t:"La vinaza y el río: qué pasa con el oxígeno del agua", k:/quimica ambiental|contaminacion del agua|vinaza|efluentes?/, svg:() => {
    let o = ftT(400, 36, "Los residuos de un ingenio y el oxígeno del río", {a:"middle", fs:22, b:true});
    o += hisCaja(20, 76, 205, 92, HIS_CLARO.gris, FT_SUAVE, ["Ingenio y destilería", "vinaza: líquida, oscura,", "ácida y con mucha", "materia orgánica"], {fs:14, b1:1});
    o += ftFlecha(229, 110, 300, 110, FT_ROJO, 2.5) + ftT(264, 98, "sin tratar", {a:"middle", fs:13, c:FT_ROJO});
    o += `<path d="M300 90 C380 70 460 110 540 90 S700 70 780 90 V150 C700 130 620 170 540 150 S380 130 300 150 Z" fill="#cfe0ea" stroke="${FT_AZUL}" stroke-width="2"/>`;
    o += ftT(540, 124, "el río", {a:"middle", fs:16, b:true, c:FT_AZUL});
    o += hisCaja(300, 176, 480, 92, HIS_CLARO.rojo, FT_ROJO, ["Las bacterias descomponen la materia orgánica y consumen", "el oxígeno disuelto en el agua: los peces se ahogan,", "el agua se oscurece y aparece mal olor."], {fs:15});
    o += ftFlecha(122, 172, 122, 300, FT_VERDE, 2.5) + ftT(133, 240, "tratada", {fs:13, c:FT_VERDE});
    o += hisCaja(20, 304, 270, 80, HIS_CLARO.verde, FT_VERDE, ["Con tratamiento", "se concentra o va a piletas;", "sirve para fertirriego o biogás"], {fs:14, b1:1});
    o += hisCaja(320, 304, 460, 80, HIS_CLARO.azul, FT_AZUL, ["Para medir: oxígeno disuelto (mg/L), pH y", "demanda de oxígeno de la materia orgánica (DBO)."], {fs:15});
    o += ftT(400, 440, "Un mismo residuo puede contaminar o volver al campo: depende de qué se haga con él.", {a:"middle", fs:16, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"q142-dispersos", mat:"quimica", t:"Solución, coloide y suspensión: el tamaño de las partículas", k:/sistemas dispersos|coloides?|coloidales?|suspensiones|dispersiones/, svg:() => {
    let o = ftT(400, 36, "Tres sistemas dispersos: ¿qué tan grandes son las partículas?", {a:"middle", fs:21, b:true});
    const pts = (x0, y0, n, r, c, sed) => { let s = ""; for (let i = 0; i < n; i++){ const px = x0 + 14 + ((i * 37) % 120) + (sed ? (i % 3) * 4 : 0), py = sed ? y0 + 156 - Math.floor(i / 7) * 12 : y0 + 52 + ((i * 53) % 110); s += `<circle cx="${px}" cy="${py}" r="${r}" fill="${c}"/>`; } return s; };
    const col = [[60, "Solución", "agua con sal", "menos de 1 nm", "no se separa; la luz pasa sin verse", pts(60, 90, 40, 1.6, FT_AZUL, false), "#e6f0f8"],
                 [310, "Coloide", "agua con leche, gelatina", "entre 1 y 1000 nm", "no se separa; se ve el haz de luz", pts(310, 90, 26, 4, "#9aa3a0", false), "#f4f4ef"],
                 [560, "Suspensión", "agua con tierra", "más de 1000 nm", "las partículas se van al fondo", pts(560, 90, 22, 7, "#8a6a4a", true), "#efe6da"]];
    col.forEach(([x, t, ej, tam, txt, P, liq]) => {
      o += q142Vaso(x, 90, 150, 160, liq, P);
      o += ftT(x + 75, 300, t, {a:"middle", fs:18, b:true}) + ftT(x + 75, 322, ej, {a:"middle", fs:14, c:FT_SUAVE});
      o += ftT(x + 75, 350, tam, {a:"middle", fs:15, b:true, c:FT_AZUL}) + ftT(x + 75, 372, txt, {a:"middle", fs:13});
    });
    o += `<path d="M330 190 L460 176 L460 204 Z" fill="#f6d36b" opacity="0.75"/>` + ftT(385, 78, "efecto Tyndall: se ve el haz", {a:"middle", fs:13, c:FT_NARANJA, b:true});
    o += ftT(400, 430, "1 nm (nanómetro) es la millonésima parte de un milímetro.", {a:"middle", fs:16, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"q142-periodicas", mat:"quimica", t:"Propiedades periódicas: cómo cambian el radio atómico y la electronegatividad", k:/propiedades periodicas|electronegatividad|radio atomico|energia de ionizacion/, svg:() => {
    let o = ftT(400, 36, "Propiedades periódicas", {a:"middle", fs:22, b:true});
    const X = 150, Y = 120, w = 26, h = 30, celda = (c, f) => `<rect x="${X + (c - 1) * w}" y="${Y + (f - 1) * h}" width="${w}" height="${h}" fill="${c <= 2 ? "#fbefdc" : c >= 13 ? "#e6eef8" : "#f0f2f1"}" stroke="#9aa3a0" stroke-width="1"/>`;
    for (let f = 1; f <= 7; f++) for (let c = 1; c <= 18; c++){ if (f === 1 && c > 1 && c < 18) continue; if ((f === 2 || f === 3) && c > 2 && c < 13) continue; o += celda(c, f); }
    const sim = (c, f, s, col) => ftT(X + (c - 1) * w + w / 2, Y + (f - 1) * h + 20, s, {a:"middle", fs:12, b:true, c:col || FT_TINTA});
    o += sim(1, 2, "Li", FT_ROJO) + sim(1, 3, "Na", FT_ROJO) + sim(1, 4, "K", FT_ROJO) + sim(17, 2, "F", FT_AZUL) + sim(17, 3, "Cl", FT_AZUL) + sim(18, 1, "He") + sim(1, 1, "H");
    o += ftFlecha(X - 26, Y + 10, X - 26, Y + 200, FT_ROJO, 3) + ftT(X - 40, Y + 110, "radio", {a:"end", fs:14, b:true, c:FT_ROJO}) + ftT(X - 40, Y + 128, "aumenta", {a:"end", fs:14, c:FT_ROJO});
    o += ftFlecha(X + 18 * w - 10, Y + 236, X + 10, Y + 236, FT_ROJO, 3) + ftT(X + 9 * w, Y + 260, "el radio atómico aumenta hacia la izquierda y hacia abajo", {a:"middle", fs:14, c:FT_ROJO});
    o += ftFlecha(X + 18 * w + 30, Y + 200, X + 18 * w + 30, Y + 10, FT_AZUL, 3) + ftT(X + 18 * w + 44, Y + 100, "electronegatividad", {fs:14, b:true, c:FT_AZUL}) + ftT(X + 18 * w + 44, Y + 118, "aumenta hacia", {fs:14, c:FT_AZUL}) + ftT(X + 18 * w + 44, Y + 136, "arriba y a la derecha", {fs:14, c:FT_AZUL});
    o += ftT(400, 430, "El litio, el sodio y el potasio pierden su único electrón externo con facilidad:", {a:"middle", fs:15, c:FT_SUAVE}) + ftT(400, 452, "por eso el litio sirve para las baterías.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }}
];
/* Fórmulas ligadas a una figura nueva */
const FX142 = [
  ["q142-bioetanol", "Fermentación alcohólica", "C_{6}H_{12}O_{6} → 2 C_{2}H_{5}OH + 2 CO_{2}", "la levadura transforma la glucosa en etanol y dióxido de carbono"],
  ["q142-ambiental", "Concentración en partes por millón", "ppm = \\frac{mg de soluto}{L de solución}", "1 ppm es 1 mg de una sustancia en 1 litro de agua"]
];
/* Fórmulas ligadas al tema y al año (no dependen de una figura) */
const FXT142 = [
  [null, /propiedades de la materia/, "Densidad", "\\delta = \\frac{m}{V}", "m: masa (g) · V: volumen (cm³); el agua tiene 1 g/cm³"],
  [null, /estructura atomica/, "Número másico", "A = Z + N", "Z: número atómico (protones) · N: neutrones"],
  [["9"], /^reacciones/, "Conservación de la masa", "m_{reactivos} = m_{productos}", "en un sistema cerrado la masa no cambia (Lavoisier)"],
  [["9", "10"], /^reacciones/, "Combustión del metano", "CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O", "ecuación balanceada: la misma cantidad de cada átomo a los dos lados"],
  [["10"], /^soluciones/, "Molaridad", "M = \\frac{n_{soluto}}{V_{solución}}", "n: moles de soluto · V: volumen de la solución (L)"],
  [["10"], /^soluciones/, "Dilución", "C_{1} · V_{1} = C_{2} · V_{2}", "al agregar agua la cantidad de soluto no cambia"],
  [["11"], /acidos y bases/, "Neutralización", "HCl + NaOH → NaCl + H_{2}O", "ácido + base → sal + agua"],
  [["11"], /acidos y bases/, "pH y pOH", "pH + pOH = 14", "en agua a 25 °C"],
  [null, /biomoleculas/, "Respiración celular", "C_{6}H_{12}O_{6} + 6 O_{2} → 6 CO_{2} + 6 H_{2}O", "la glucosa se oxida y libera la energía que usa la célula"]
];
/* Las ecuaciones químicas van con letra derecha: son símbolos de elementos, no variables */
const FX_RECTO142 = new Set(["C_{6}H_{12}O_{6} → 2 C_{2}H_{5}OH + 2 CO_{2}", "CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O", "HCl + NaOH → NaCl + H_{2}O", "C_{6}H_{12}O_{6} + 6 O_{2} → 6 CO_{2} + 6 H_{2}O", "ppm = \\frac{mg de soluto}{L de solución}"]);
function fxSvg(src, fs){
  const R = fxSvgV142(src, fs);
  try { if (FX_RECTO142.has(String(src).trim()) && R && R.svg) R.svg = R.svg.replace(/ font-style="italic"/g, ""); } catch (e) { logSilencioso(e); }
  return R;
}
function fxDelTemaV143(){
  const L = fxDelTemaV142();
  try {
    if (!qui142()) return L.filter(x => x.fig !== "q142-tema");
    const tn = ftNorm(val("tema")), a = anio142();
    const extra = FX_TEMA.filter(x => x.fig === "q142-tema" && x.k142 && x.k142.test(tn) && (!x.anios142 || x.anios142.includes(a)));
    const vistos = new Set(extra.map(x => x.f));
    return [...extra, ...L.filter(x => !vistos.has(x.f))];
  } catch (e) { logSilencioso(e); return L; }
}
/* Las figuras nuevas de Química, solo en Química */
function figurasTemaV143(){
  const L = figurasTemaV142();
  try { return qui142() ? L : L.filter(f => !/^q142-/.test(f.id)); }
  catch (e) { logSilencioso(e); return L; }
}
function initV142(){
  try {
    CTX142.forEach(c => { if (!CONTEXTOS.some(x => x.q === c.q)) CONTEXTOS.push({...c, k136:c.k}); });
    NO142.forEach(([q, fn]) => CONTEXTOS.filter(x => x.q === q).forEach(x => { x.no142 = fn; }));
    FIG142.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    FX142.forEach(([fig, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === fig && x.t === t)) FX_TEMA.push({fig, t, f, vars}); });
    FXT142.forEach(([anios, k, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === "q142-tema" && x.t === t)) FX_TEMA.push({fig:"q142-tema", t, f, vars, k142:k, anios142:anios}); });
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV142", e, "aviso"); }
}

/* ============================================================
   Versión 143: Geografía con la misma revisión de coherencia que las otras materias.
   Situación de inicio propia de cada tema, NAP asignados tema por tema, figuras y fórmulas de Geografía,
   y el artículo repetido en temas como «Tucumán y el NOA». Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado143(tema){
  try { return legado142(tema) || (!!state.leg143 && state.leg143 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV144(){ const f = fotoV143(); f.r143 = 1; f.leg143 = state.leg143 || ""; return f; }
function aplicarV144(saved){
  state.leg143 = saved && saved.v ? (saved.r143 ? (saved.leg143 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV143(saved);
}
function geo143(m){ return mat136(m) === "geografia" && !legado143(val("tema")); }
const anio143 = () => { try { return String(val("anio") || ""); } catch (e) { return ""; } };
const temaN143 = t => ftNorm(String(t || "").split(":")[0]);

/* Una parte del tema que ya trae artículo («el NOA», «sus territorios») no lleva otro */
const ART_PARTE143 = /^(el|la|los|las|un|una|unos|unas|lo|mi|mis|tu|tus|su|sus|nuestro|nuestra|nuestros|nuestras|este|esta|estos|estas|ese|esa|esos|esas)\s/i;
function taParteV144(p){
  try {
    if (ART_PARTE143.test(p) && !legado143(val("tema"))){
      const w = p.split(" ")[0].toLowerCase();
      return {txt:p.charAt(0).toLowerCase() + p.slice(1), pl:/s$/.test(w), f:/^(la|las|una|unas|mi|tu|su|nuestra|nuestras|esta|estas|esa|esas)$/.test(w)};
    }
  } catch (e) { logSilencioso(e); }
  return taParteV143(p);
}

/* Situación de inicio de cada tema: qué se muestra, qué se pregunta y qué se mira después */
const GEO143 = [
  [["7"], /^organizacion del espacio/, "una foto aérea de la plaza Independencia y sus alrededores, en San Miguel de Tucumán", "¿Por qué la Casa de Gobierno, la Catedral y los bancos están alrededor de la plaza? ¿Quién decidió cómo se organiza el centro?", "un plano del centro de la ciudad con su cuadrícula", "la organización del centro de San Miguel de Tucumán"],
  [["7"], /^ambientes naturales/, "una foto de la selva de yungas del cerro San Javier junto a otra de los cardones de los valles Calchaquíes, cerca de Amaicha del Valle", "¿Cómo puede ser que en la misma provincia, a pocos kilómetros, haya paisajes tan distintos?", "un perfil de Tucumán desde los valles hasta la llanura", "los ambientes de Tucumán"],
  [["7"], /^poblacion y trabajo/, "una foto de trabajadores de la cosecha de limón en una finca de Tucumán", "¿De dónde vienen estos trabajadores? ¿Qué hacen el resto del año, cuando termina la cosecha?", "un calendario de las cosechas de la provincia", "el trabajo rural de temporada en Tucumán"],
  [["7"], /^actividades humanas/, "una foto de un mercado mayorista de frutas y verduras de Tucumán, a la madrugada", "¿De dónde llegan las frutas y las verduras, y quiénes trabajan para que estén en la verdulería del barrio?", "un esquema de un circuito productivo", "las actividades primarias, secundarias y terciarias en Tucumán"],
  [["8"], /^america y sus territorios/, "una foto del puente internacional entre La Quiaca y Villazón, en la frontera con Bolivia", "¿Qué cambia al cruzar ese puente? ¿Quién decide dónde termina un país y empieza otro?", "un mapa político de América", "las fronteras y la integración en América"],
  [["8"], /^ambientes y recursos de america/, "una foto de la selva amazónica en pie junto a otra de una zona desmontada para hacer potreros y sembrar", "¿Qué se gana y qué se pierde cuando se desmonta una selva? ¿Quiénes deciden?", "un mapa de los grandes ambientes de América", "el uso de los recursos en los ambientes de América"],
  [["8"], /^poblacion americana/, "una foto de la feria de colectividades de San Miguel de Tucumán, con puestos de Bolivia, Perú, Siria y el Líbano, Italia y España", "¿De dónde llegaron las familias que viven en Tucumán? ¿Por qué la gente se va de un país a otro?", "un mapa de las migraciones en América", "las migraciones que formaron la población de Tucumán"],
  [["8"], /^america en la economia globalizada/, "una foto del puerto de Rosario con barcos cargando granos", "¿Adónde van esos barcos y qué traen cuando vuelven?", "un mapa de los bloques de integración de América", "el comercio de América con el resto del mundo"],
  [["9"], /^argentina y (la )?organizacion territorial/, "un mapa de la provincia de Tucumán dividida en sus 17 departamentos", "¿Para qué sirve dividir una provincia en departamentos y municipios? ¿Quién se ocupa de qué?", "un mapa político de la Argentina", "la organización política del territorio"],
  [["9"], /^ambientes argentinos/, "una foto del dique El Cadillal", "¿Para qué se construyó este dique y qué cambió en el ambiente a su alrededor?", "un mapa de los ambientes de la Argentina", "el uso del agua en Tucumán"],
  [["9"], /^poblacion argentina/, "una foto de un barrio nuevo en las afueras de San Miguel de Tucumán", "¿Por qué tanta gente vive en las ciudades y cada vez menos en el campo?", "una pirámide de población", "el crecimiento de las ciudades de la provincia"],
  [["9"], /^argentina en la economia globalizada/, "una foto de una planta de empaque de limones de Tucumán, con cajas listas para exportar", "¿Por qué un limón tucumano termina en una góndola de Europa? ¿Quiénes ganan en ese camino?", "un esquema del recorrido del limón hasta otros países", "la exportación de limón tucumano"],
  [["10"], /^espacio mundial/, "la etiqueta de un celular o de unas zapatillas que dice dónde se fabricaron", "¿Por qué algo que compramos en Tucumán se diseña en un país, se arma en otro y se vende en todo el mundo?", "un esquema de las escalas geográficas", "la globalización en los objetos de todos los días"],
  [["10"], /^poblacion mundial/, "una noticia de 2022 que anuncia que la población del mundo llegó a 8.000 millones de personas", "¿En qué lugares del mundo crece más la población, y por qué en otros casi no nacen chicos?", "un gráfico de la transición demográfica", "el crecimiento de la población mundial"],
  [["10"], /^ambiente y recursos/, "una foto de un glaciar de los Andes y una noticia sobre el retroceso de los glaciares en el mundo", "¿Qué tiene que ver lo que pasa en un glaciar de la cordillera con el clima de todo el planeta y con el agua que tomamos?", "un esquema de riesgo y vulnerabilidad", "el cambio climático y los recursos naturales"],
  [["11"], /^argentina$/, "un mapa de las regiones de la Argentina con un problema marcado en cada una: desmonte en el Chaco, inundaciones en el Litoral, sequía en la Patagonia y avance urbano sobre el pedemonte tucumano", "¿Por qué cada región del país tiene problemas distintos? ¿Cuál le toca al NOA y a quiénes afecta más?", "un esquema de amenaza y vulnerabilidad", "los problemas de cada región argentina"],
  [["11"], /^circuitos productivos/, "una foto de un ingenio azucarero de Tucumán en plena zafra, con camiones cargados de caña en la entrada", "¿Qué pasa con la caña desde que se corta hasta que llega como azúcar o como alcohol a otras provincias?", "un esquema del circuito productivo del azúcar", "el circuito del azúcar en Tucumán"],
  [["11"], /^problematicas ambientales/, "una foto del embalse de Río Hondo con espuma y agua oscura", "¿De dónde llega la contaminación a este embalse? ¿Quiénes son responsables y quiénes la sufren?", "un esquema de riesgo y vulnerabilidad", "la contaminación de la cuenca Salí-Dulce"],
  [["12"], /^tucuman y el noa/, "un mapa del Noroeste con Tucumán, Salta, Jujuy, Catamarca, Santiago del Estero y La Rioja", "Tucumán es la provincia más chica del país: ¿por qué tiene tanta población? ¿Qué comparte con sus vecinas y en qué es distinta?", "un perfil de Tucumán desde los valles hasta la llanura", "el lugar de Tucumán en el Noroeste"],
  [["12"], /^problematicas urbanas/, "una foto de la avenida Mate de Luna en hora pico", "¿Por qué se tarda tanto en cruzar la ciudad a la mañana? ¿Qué cambió desde que crecieron Yerba Buena y Tafí Viejo?", "un esquema del crecimiento del Gran San Miguel de Tucumán", "el crecimiento del Gran San Miguel de Tucumán"],
  [["12"], /^cartografia digital/, "una captura de un mapa del celular con el recorrido de un colectivo de San Miguel de Tucumán", "¿Cómo sabe el celular dónde estamos y por dónde pasa el colectivo?", "un esquema de las capas de un sistema de información geográfica", "los mapas digitales que usamos todos los días"]
];
function geoInicio143(tema){
  const tn = temaN143(tema), a = anio143();
  return GEO143.find(x => x[0].includes(a) && x[1].test(tn)) || null;
}
function contextoLocal(area, pesos, I, tema, caso){
  try {
    if (geo143()){ const g = geoInicio143(tema); if (g) return {ver:g[2], q:g[3], cts:g[5]}; }
  } catch (e) { logSilencioso(e); }
  return contextoLocalV143(area, pesos, I, tema, caso);
}
/* En Geografía, después de la situación se mira un mapa o un esquema (no una fuente de época) */
function mejorarClaseBase(o, ctx){
  const r = mejorarClaseBaseV143(o, ctx);
  try {
    if (r && r.inicio && ctx && ctx.materia === "geografia" && !legado143(ctx.tema || val("tema"))){
      const g = geoInicio143(ctx.tema || val("tema"));
      if (g) r.inicio = r.inicio.replace(/Después se presenta una fuente de época vinculada con [^:]*: ¿qué época creen que representa\?, ¿quiénes aparecen\?, ¿qué está pasando\?/, `Después se observa ${g[4]} para ubicar la situación: ¿dónde ocurre?, ¿quiénes participan?, ¿qué cambió con el tiempo?`);
    }
  } catch (e) { logSilencioso(e); }
  return r;
}

/* NAP de Geografía asignados tema por tema */
const NAPG143 = [
  [["7"], /^actividades humanas/, ["Producción urbana y rural en América", "División del trabajo"]],
  [["9"], /^argentina y (la )?organizacion territorial/, ["Organización territorial de la Argentina", "La Argentina en las redes globales y el MERCOSUR"]],
  [["9"], /^poblacion argentina/, ["Población argentina", "Urbanización y red urbana nacional"]],
  [["9"], /^argentina en la economia globalizada/, ["La Argentina en las redes globales", "Actividades primarias, circuitos productivos", "Actividades económicas urbanas"]],
  [["10"], /^espacio mundial/, ["Organización territorial de la producción", "Mercados de trabajo, redes de transporte"]],
  [["11"], /^argentina$/, ["Procesos histórico-políticos de construcción de los territorios", "Configuraciones urbanas y rurales", "Manejo de los recursos naturales"]],
  [["11"], /^circuitos productivos/, ["Organización territorial de la producción", "Mercados de trabajo, redes de transporte"]],
  [["12"], /^tucuman y el noa/, ["Organización territorial de la producción", "Diversidad cultural, patrimonio e identidades territoriales", "Configuraciones urbanas y rurales"]],
  [["12"], /^problematicas urbanas/, ["Configuraciones urbanas y rurales", "Mercados de trabajo, redes de transporte"]],
  [["12"], /^cartografia digital/, ["Lectura crítica de fuentes diversas", "Manejo de los recursos naturales"]]
];
function napSugeridosV144(materia, anio, pesos, max, anual){
  const R = napSugeridosV143(materia, anio, pesos, max, anual);
  try {
    if (anual || materia !== "geografia" || legado143(val("tema"))) return R;
    const tn = temaN143(val("tema")), a = String(anio || ""), m = NAPG143.find(x => x[0].includes(a) && x[1].test(tn));
    const D = m && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    m[2].forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Geografía */
const g143Caja = (x, y, w, h, f, b, L, o) => hisCaja(x, y, w, h, f, b, L, o || {fs:14, b1:1});
const FIG143 = [
  {id:"g143-perfil", mat:"geografia", t:"Perfil de Tucumán de oeste a este: valles, montañas, yungas y llanura", k:/ambientes? naturales|ambientes argentinos|tucuman y el noa/, svg:() => {
    let o = ftT(400, 34, "Tucumán de oeste a este", {a:"middle", fs:22, b:true});
    const P = [[50, 2000], [120, 2100], [170, 3000], [215, 4600], [245, 5300], [275, 4200], [315, 2600], [355, 1300], [395, 650], [435, 450], [530, 400], [640, 330], [760, 260]];
    const Y = h => 400 - h * 0.052, pts = P.map(([x, h]) => `${x},${Y(h).toFixed(0)}`).join(" ");
    o += `<polygon points="50,400 ${pts} 760,400" fill="#e9dcc5" stroke="#8a6a4a" stroke-width="2.5"/>`;
    o += `<polygon points="300,400 315,${Y(2600).toFixed(0)} 355,${Y(1300).toFixed(0)} 395,${Y(650).toFixed(0)} 395,400" fill="#9cc79a" opacity="0.85"/>`;
    o += `<rect x="440" y="${Y(420).toFixed(0)}" width="320" height="8" fill="#b9d67a"/>`;
    o += ftT(130, 336, "Valles Calchaquíes", {a:"middle", fs:14, b:true}) + ftT(130, 356, "seco: cardones", {a:"middle", fs:13, c:FT_SUAVE});
    o += ftT(245, Y(5300) - 12, "Aconquija: más de 5.000 m", {a:"middle", fs:14, b:true});
    o += NF.l(366, 282, 348, 318, FT_VERDE, 1.5) + ftT(372, 272, "Yungas", {fs:14, b:true, c:FT_VERDE}) + ftT(372, 289, "selva, muy lluviosa", {fs:13, c:FT_VERDE});
    o += `<circle cx="440" cy="${Y(450).toFixed(0)}" r="6" fill="${FT_ROJO}"/>` + ftT(448, Y(450) - 14, "San Miguel de Tucumán", {fs:14, b:true, c:FT_ROJO});
    o += ftT(650, 318, "Llanura: caña, limón, granos", {a:"middle", fs:14, b:true});
    o += `<path d="M700 120 Q640 104 590 120 Q560 98 520 118 Q480 104 470 126 Z" fill="#dfe7ee" stroke="${FT_AZUL}" stroke-width="1.5"/>` + ftFlecha(740, 150, 400, 150, FT_AZUL, 2.5);
    o += ftT(600, 176, "vientos húmedos del este: llueven sobre las laderas", {a:"middle", fs:13, c:FT_AZUL});
    o += NF.l(50, 400, 760, 400, FT_TINTA, 1.5) + ftT(50, 424, "oeste", {fs:13, c:FT_SUAVE}) + ftT(760, 424, "este", {a:"end", fs:13, c:FT_SUAVE});
    o += ftT(400, 456, "La altura y las lluvias explican por qué hay ambientes tan distintos en tan poco espacio.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-circuito", mat:"geografia", t:"Circuito productivo del azúcar: etapas y actores", k:/circuitos? productivos?|actividades humanas|actividades economicas/, svg:() => {
    let o = ftT(400, 34, "El circuito productivo del azúcar", {a:"middle", fs:22, b:true});
    const E = [["Etapa agrícola", "plantación y cosecha", "de la caña (zafra)", HIS_CLARO.verde, FT_VERDE], ["Etapa industrial", "el ingenio hace azúcar,", "alcohol y bioetanol", HIS_CLARO.gris, FT_SUAVE], ["Comercialización", "fraccionadoras, mayoristas", "y exportación", HIS_CLARO.azul, FT_AZUL], ["Consumo", "familias e industria de", "alimentos y bebidas", HIS_CLARO.naranja, FT_NARANJA]];
    E.forEach(([t, a, b, f, c], i) => { const x = 20 + i * 195; o += g143Caja(x, 70, 175, 90, f, c, [t, a, b]); if (i < 3) o += ftFlecha(x + 178, 115, x + 192, 115, FT_TINTA, 2.5); });
    o += ftT(400, 200, "Actores", {a:"middle", fs:17, b:true});
    o += g143Caja(20, 215, 240, 80, "#ffffff", FT_SUAVE, ["En el campo", "cañeros chicos y grandes,", "trabajadores de cosecha"]);
    o += g143Caja(280, 215, 240, 80, "#ffffff", FT_SUAVE, ["En la industria", "ingenios y sus trabajadores,", "transportistas"]);
    o += g143Caja(540, 215, 240, 80, "#ffffff", FT_SUAVE, ["El Estado", "regula precios, cupos de", "bioetanol y exportaciones"]);
    o += g143Caja(150, 320, 500, 64, HIS_CLARO.rojo, FT_ROJO, ["Lo que sobra también circula", "bagazo como combustible; vinaza que hay que tratar"]);
    o += ftT(400, 430, "Cada eslabón está en un lugar distinto: el circuito une el campo, la ciudad y otros países.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-piramide", mat:"geografia", t:"Pirámides de población: joven, en transición y envejecida", k:/poblacion/, svg:() => {
    let o = ftT(400, 34, "Tres formas de pirámide de población", {a:"middle", fs:22, b:true});
    const pir = (cx, A, t, ej) => {
      let s = ""; A.forEach((w, i) => { const y = 330 - i * 22; s += `<rect x="${cx - w}" y="${y}" width="${w}" height="18" fill="#7aa6cf"/><rect x="${cx}" y="${y}" width="${w}" height="18" fill="#e59aa8"/>`; });
      return s + NF.l(cx, 110, cx, 350, FT_TINTA, 1.5) + ftT(cx, 380, t, {a:"middle", fs:17, b:true}) + ftT(cx, 402, ej, {a:"middle", fs:13, c:FT_SUAVE});
    };
    o += pir(140, [92, 80, 68, 56, 45, 35, 26, 18, 11, 6, 3], "Joven", "muchos nacimientos");
    o += pir(400, [60, 62, 62, 60, 57, 52, 46, 38, 28, 17, 8], "En transición", "como la Argentina");
    o += pir(660, [38, 42, 47, 52, 56, 58, 58, 54, 46, 34, 20], "Envejecida", "pocos nacimientos");
    o += ftT(40, 92, "varones", {fs:13, c:"#3d6e9e"}) + ftT(240, 92, "mujeres", {a:"end", fs:13, c:"#b2566a"});
    o += ftT(10, 340, "0 a 4", {fs:11, c:FT_SUAVE}) + ftT(10, 120, "80 y más", {fs:11, c:FT_SUAVE});
    o += ftT(400, 446, "Cada barra es un grupo de edad: la forma cuenta cuántos nacen y cuánto se vive.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-transicion", mat:"geografia", t:"Transición demográfica: natalidad, mortalidad y crecimiento", k:/poblacion mundial|transicion demografica|dinamica demografica/, svg:() => {
    let o = ftT(400, 34, "La transición demográfica", {a:"middle", fs:22, b:true});
    const X0 = 80, X1 = 740, Y0 = 360, Y1 = 90;
    o += ftFlecha(X0, Y0, X1 + 20, Y0, FT_TINTA, 2) + ftFlecha(X0, Y0, X0, Y1 - 10, FT_TINTA, 2) + ftT(X1 + 10, Y0 + 26, "tiempo", {a:"end", fs:13, c:FT_SUAVE}) + ftT(X0 + 8, Y1 - 4, "por cada mil habitantes", {fs:13, c:FT_SUAVE});
    const nat = "M80 120 C230 120 300 122 360 150 S470 290 560 300 S700 304 740 306", mor = "M80 130 C150 132 180 220 260 270 S430 300 560 305 S700 300 740 298";
    o += `<path d="${nat} L740 298 S700 300 560 305 S430 300 260 270 S150 132 80 130 Z" fill="#f3e2b8" opacity="0.7"/>`;
    o += `<path d="${nat}" fill="none" stroke="${FT_AZUL}" stroke-width="3.5"/><path d="${mor}" fill="none" stroke="${FT_ROJO}" stroke-width="3.5"/>`;
    o += ftT(120, 110, "natalidad", {fs:14, b:true, c:FT_AZUL}) + ftT(92, 240, "mortalidad", {fs:14, b:true, c:FT_ROJO}) + ftT(330, 220, "crecimiento natural", {a:"middle", fs:13, c:FT_NARANJA, b:true});
    [[80, 1], [245, 2], [410, 3], [575, 4]].forEach(([x, n]) => { o += NF.l(x, Y1, x, Y0, "#c9ceca", 1) ; o += ftT(x + 82, 384, `Etapa ${n}`, {a:"middle", fs:14, b:true}); });
    o += ftT(162, 404, "todo alto", {a:"middle", fs:12, c:FT_SUAVE}) + ftT(327, 404, "baja la mortalidad:", {a:"middle", fs:12, c:FT_SUAVE}) + ftT(327, 420, "vacunas, agua potable", {a:"middle", fs:12, c:FT_SUAVE});
    o += ftT(492, 404, "baja la natalidad", {a:"middle", fs:12, c:FT_SUAVE}) + ftT(657, 404, "las dos bajas", {a:"middle", fs:12, c:FT_SUAVE});
    o += ftT(400, 456, "La población crece mucho cuando la mortalidad ya bajó y la natalidad todavía no.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-riesgo", mat:"geografia", t:"Riesgo, amenaza y vulnerabilidad", k:/riesgos?|problematicas ambientales|ambiente y recursos naturales|ambientes y recursos|desastres?/, svg:() => {
    let o = ftT(400, 34, "¿Por qué una misma tormenta afecta más a unos que a otros?", {a:"middle", fs:21, b:true});
    o += g143Caja(30, 80, 210, 120, HIS_CLARO.azul, FT_AZUL, ["Amenaza", "lo que puede pasar:", "crecida de un río,", "aluvión, sismo"], {fs:15, b1:1});
    o += ftT(270, 150, "×", {a:"middle", fs:40, b:true});
    o += g143Caja(300, 80, 210, 120, HIS_CLARO.naranja, FT_NARANJA, ["Vulnerabilidad", "casas en la orilla,", "sin defensas, sin alerta", "ni plan de evacuación"], {fs:15, b1:1});
    o += ftT(540, 150, "=", {a:"middle", fs:40, b:true});
    o += g143Caja(570, 80, 200, 120, HIS_CLARO.rojo, FT_ROJO, ["Riesgo", "la posibilidad de", "un desastre"], {fs:15, b1:1});
    o += ftT(400, 250, "Para bajar el riesgo se puede actuar sobre la vulnerabilidad:", {a:"middle", fs:16, b:true});
    o += g143Caja(40, 270, 230, 70, HIS_CLARO.verde, FT_VERDE, ["no construir en", "zonas inundables"], {fs:15});
    o += g143Caja(285, 270, 230, 70, HIS_CLARO.verde, FT_VERDE, ["defensas, desagües", "y monte en las laderas"], {fs:15});
    o += g143Caja(530, 270, 230, 70, HIS_CLARO.verde, FT_VERDE, ["alerta temprana y", "planes de evacuación"], {fs:15});
    o += ftT(400, 400, "La amenaza muchas veces no se puede evitar; la vulnerabilidad depende de decisiones de la sociedad.", {a:"middle", fs:14, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-escalas", mat:"geografia", t:"Escalas geográficas: del barrio al mundo", k:/organizacion del espacio|organizacion (territorial|del territorio)|america y sus territorios|espacio mundial|globaliza/, svg:() => {
    let o = ftT(400, 34, "Un mismo hecho mirado en distintas escalas", {a:"middle", fs:22, b:true});
    const C = [[30, 60, 420, 360, "#eef2f6", FT_AZUL, "Global"], [60, 110, 360, 290, "#e8f0e8", FT_VERDE, "Nacional"], [90, 160, 300, 220, "#f7efe0", FT_NARANJA, "Regional (NOA)"], [120, 210, 240, 150, "#f8e7e6", FT_ROJO, "Local (el barrio)"]];
    C.forEach(([x, y, w, h, f, c, t]) => { o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${f}" stroke="${c}" stroke-width="2"/>` + ftT(x + 14, y + 26, t, {fs:15, b:true, c}); });
    o += ftT(240, 300, "trabajo en la zafra", {a:"middle", fs:14});
    const E = [["Global", "precio internacional del azúcar"], ["Nacional", "ley de bioetanol y exportaciones"], ["Regional", "zafra en Tucumán, Salta y Jujuy"], ["Local", "trabajo y comercio en el pueblo"]];
    E.forEach(([t, d], i) => { o += g143Caja(480, 70 + i * 88, 290, 70, "#ffffff", FT_SUAVE, [t, d], {fs:14, b1:1}); });
    o += ftT(400, 452, "Para explicar lo que pasa en un lugar hay que mirar también las otras escalas.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-sig", mat:"geografia", t:"Capas de un sistema de información geográfica (SIG)", k:/cartografia|sistemas? de informacion geografica|\bsig\b/, svg:() => {
    let o = ftT(400, 34, "Un SIG superpone capas de datos con su ubicación", {a:"middle", fs:21, b:true});
    const capa = (y, f, c, t, extra) => `<polygon points="80,${y + 50} 330,${y + 50} 400,${y} 150,${y}" fill="${f}" stroke="${c}" stroke-width="2" opacity="0.92"/>${extra || ""}` + ftT(415, y + 32, t, {fs:15, b:true, c});
    o += capa(330, "#e9dcc5", "#8a6a4a", "relieve");
    o += capa(260, "#dbe9f4", FT_AZUL, "ríos", `<path d="M140 ${300} Q200 ${282} 250 ${296} T380 ${266}" fill="none" stroke="${FT_AZUL}" stroke-width="3"/>`);
    o += capa(190, "#f2f2ee", FT_SUAVE, "rutas", `<path d="M120 ${232} L370 ${200}" stroke="#555" stroke-width="3" stroke-dasharray="10 6"/>`);
    o += capa(120, "#f8e7e6", FT_ROJO, "localidades y escuelas", `<circle cx="220" cy="${146}" r="6" fill="${FT_ROJO}"/><circle cx="300" cy="${138}" r="6" fill="${FT_ROJO}"/>`);
    o += ftFlecha(560, 250, 620, 250, FT_TINTA, 3);
    o += g143Caja(630, 160, 150, 180, HIS_CLARO.verde, FT_VERDE, ["Mapa final", "para responder", "una pregunta:", "¿qué escuelas", "quedan cerca", "del río?"], {fs:14, b1:1});
    o += ftT(400, 430, "Cada dato tiene coordenadas (latitud y longitud): así el GPS del celular ubica dónde estamos.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-urbano", mat:"geografia", t:"El crecimiento del Gran San Miguel de Tucumán", k:/urban[ao]s?|ciudad(es)?/, svg:() => {
    let o = ftT(400, 34, "El Gran San Miguel de Tucumán crece hacia afuera", {a:"middle", fs:21, b:true});
    o += `<circle cx="380" cy="250" r="150" fill="#f4f1ea" stroke="#c9ceca" stroke-width="2"/><circle cx="380" cy="250" r="88" fill="#ece3d4" stroke="#b9ae98" stroke-width="2"/><circle cx="380" cy="250" r="36" fill="#d9c7a8" stroke="#8a6a4a" stroke-width="2"/>`;
    o += ftT(380, 255, "centro", {a:"middle", fs:13, b:true}) + ftT(380, 192, "barrios", {a:"middle", fs:13, c:FT_SUAVE}) + ftT(380, 120, "periferia", {a:"middle", fs:13, c:FT_SUAVE});
    o += `<path d="M560 80 Q540 180 575 260 T560 440" fill="none" stroke="${FT_AZUL}" stroke-width="5"/>` + ftT(582, 110, "río Salí", {fs:13, b:true, c:FT_AZUL});
    const sat = (x, y, t, d) => `<circle cx="${x}" cy="${y}" r="9" fill="${FT_ROJO}"/>` + ftT(x, y - 16, t, {a:"middle", fs:14, b:true}) + ftT(x, y + 26, d, {a:"middle", fs:12, c:FT_SUAVE});
    o += sat(150, 250, "Yerba Buena", "oeste") + sat(300, 100, "Tafí Viejo", "norte") + sat(440, 92, "Las Talitas", "norte") + sat(660, 220, "Banda del Río Salí", "este") + sat(660, 330, "Alderetes", "este");
    o += g143Caja(30, 336, 196, 84, HIS_CLARO.rojo, FT_ROJO, ["Problemas", "tránsito, servicios que", "no llegan, basurales"], {fs:14, b1:1});
    o += ftT(400, 458, "Las localidades vecinas quedaron unidas a la capital: es un solo aglomerado.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"g143-global", mat:"geografia", t:"El recorrido del limón de Tucumán hasta otros países", k:/economia globalizada|redes globales|exportacion(es)?/, svg:() => {
    let o = ftT(400, 34, "Del limonero de Tucumán a una góndola del otro lado del mundo", {a:"middle", fs:20, b:true});
    const P = [["Finca", "cosecha a mano,", "de otoño a invierno", HIS_CLARO.verde, FT_VERDE], ["Empaque e industria", "fruta fresca, jugo,", "aceite esencial", HIS_CLARO.gris, FT_SUAVE], ["Camión y puerto", "la fruta viaja", "en contenedores", HIS_CLARO.azul, FT_AZUL], ["Destinos", "Europa, Estados", "Unidos y Asia", HIS_CLARO.naranja, FT_NARANJA]];
    P.forEach(([t, a, b, f, c], i) => { const x = 20 + i * 195; o += g143Caja(x, 80, 175, 96, f, c, [t, a, b]); if (i < 3) o += ftFlecha(x + 178, 128, x + 192, 128, FT_TINTA, 2.5); });
    o += ftT(400, 230, "¿Qué hace falta para que funcione?", {a:"middle", fs:17, b:true});
    o += g143Caja(40, 250, 220, 80, "#ffffff", FT_SUAVE, ["Rutas y puertos", "para llegar a tiempo"]);
    o += g143Caja(290, 250, 220, 80, "#ffffff", FT_SUAVE, ["Controles de sanidad", "que piden los compradores"]);
    o += g143Caja(540, 250, 220, 80, "#ffffff", FT_SUAVE, ["Precio y tipo de cambio", "que se fijan afuera"]);
    o += ftT(400, 390, "Tucumán es una de las principales zonas productoras de limón del mundo.", {a:"middle", fs:15, c:FT_SUAVE});
    o += ftT(400, 430, "Lo que pasa en el mercado mundial se siente en el trabajo de la provincia.", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }}
];
/* Fórmulas de Geografía, según el tema */
const FXT143 = [
  [/poblacion|tucuman y el noa/, "Densidad de población", "densidad = \\frac{habitantes}{superficie (km^2)}", "se expresa en habitantes por kilómetro cuadrado"],
  [/poblacion/, "Tasa de natalidad", "TN = \\frac{nacimientos del año}{población} · 1000", "nacimientos por cada mil habitantes (‰); la de mortalidad se calcula igual con las defunciones"],
  [/poblacion/, "Crecimiento natural", "CN = TN - TM", "TN: tasa de natalidad · TM: tasa de mortalidad (por mil)"],
  [/ambientes? naturales|problematicas ambientales|ambientes? y recursos|^argentina$/, "Riesgo", "riesgo = amenaza · vulnerabilidad", "si una de las dos baja, el riesgo baja"],
  [/organizacion del espacio|cartografia|america y sus territorios/, "Escala numérica", "distancia real = distancia en el mapa · E", "E: denominador de la escala (en 1 : 50.000, E = 50.000)"]
];
function fxDelTemaV144(){
  const L = fxDelTemaV143();
  try {
    if (!geo143()) return L.filter(x => x.fig !== "g143-tema");
    const tn = temaN143(val("tema"));
    return FX_TEMA.filter(x => x.fig === "g143-tema" && x.k143 && x.k143.test(tn));
  } catch (e) { logSilencioso(e); return L; }
}
/* En Geografía solo las figuras de Geografía (antes «Circuitos productivos» traía el circuito eléctrico); en las otras materias, nunca las de Geografía */
function figurasTemaV144(){
  const L = figurasTemaV143();
  try { return geo143() ? L.filter(f => /^g143-/.test(f.id)) : L.filter(f => !/^g143-/.test(f.id)); }
  catch (e) { logSilencioso(e); return L; }
}
function initV143(){
  try {
    FIG143.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    if (typeof FX_RECTO142 !== "undefined") FX_RECTO142.add(FXT143[0][2]);
    FXT143.forEach(([k, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === "g143-tema" && x.t === t)) FX_TEMA.push({fig:"g143-tema", t, f, vars, k143:k}); });
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV143", e, "aviso"); }
}
/* ============================================================
   Versión 144: Lengua y Literatura tema por tema.
   Cada tema trae su fragmento de inicio, objetivos, actividades y cierre propios, NAP asignados y una figura
   de Lengua (antes «Reflexión sobre la lengua» traía la reflexión de la luz). Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado144(tema){
  try { return legado143(tema) || (!!state.leg144 && state.leg144 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV145(){ const f = fotoV144(); f.r144 = 1; f.leg144 = state.leg144 || ""; return f; }
function aplicarV145(saved){
  state.leg144 = saved && saved.v ? (saved.r144 ? (saved.leg144 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV144(saved);
}
function len144(){ try { return mat136(val("materia")) === "lengua" && !legado144(val("tema")); } catch (e) { return false; } }
function lenTema144(){
  try { const a = anio143(), tn = temaN143(val("tema")); return LEN144.find(x => x.a.includes(a) && x.k.test(tn)) || null; }
  catch (e) { logSilencioso(e); return null; }
}

/* «Textos literarios y no literarios»: la parte que empieza con «no» no lleva artículo */
function taParteV146(p){
  try {
    if (/^no\s/i.test(p) && !legado144(val("tema"))) return {txt:p.charAt(0).toLowerCase() + p.slice(1), pl:/s$/.test(p.split(" ")[1] || ""), f:false};
  } catch (e) { logSilencioso(e); }
  return taParteV144(p);
}

/* [años, tema, fragmento, preguntas, objetivo general, objetivos, desarrollo, cierre, criterio, NAP, figuras] */
const LEN144 = [
  {a:["7"], k:/^comprension y produccion oral/,
   f:"Dicen los viejos del lugar que en las noches sin luna, cerca del río, se oye un silbido largo, y que quien lo sigue no vuelve a encontrar el camino a su casa.",
   q:"¿Quién cuenta esta historia? ¿Por qué se transmite de generación en generación? ¿Conocen relatos parecidos de la zona?",
   og:"Que los estudiantes escuchen y narren oralmente relatos de la tradición de la zona, sosteniendo el orden de los hechos e incorporando lo que dijeron otros con discurso referido.",
   ob:["Escuchar un relato oral y tomar notas de los hechos principales y de su orden.", "Distinguir, en una conversación, los hechos de las opiniones.", "Narrar oralmente un relato recogido en la familia o en el barrio, con situación inicial, conflicto y desenlace.", "Usar el discurso referido («dice que…», «contaba que…») para incorporar la voz de otras personas."],
   de:["El docente narra la leyenda completa en voz alta, sin leerla; los estudiantes toman notas de quiénes aparecen, qué pasa y en qué orden.", "En parejas reconstruyen la secuencia de hechos con sus notas y la comparan con la de otra pareja.", "Se analiza la producción oral, cómo se cuenta: fórmulas de inicio («dicen que», «cuentan los viejos»), pausas, cambios de voz y gestos que no aparecen en un texto escrito.", "Se pasa al pizarrón una frase de un personaje en estilo directo y se la reformula en estilo indirecto, observando qué cambia en los verbos, los pronombres y los tiempos.", "Cada estudiante prepara un relato breve recogido en su familia o en el barrio, con una ficha de tres renglones como ayuda memoria."],
   ci:["Dos o tres estudiantes cuentan su relato; el grupo reconoce la situación inicial, el conflicto, el desenlace y una frase en discurso referido.", "Se acuerda entre todos una lista de cotejo para narrar en voz alta: orden, volumen, ritmo y mirada al público.", "Registro en la carpeta de los relatos de la zona que aparecieron."],
   cr:"Narra oralmente un relato con un orden temporal claro e incorpora otras voces con discurso referido.",
   nap:["Producción de textos orales narrativos", "Escucha comprensiva y crítica", "Participación en conversaciones"], fig:["len144-oral"]},
  {a:["7"], k:/^lectura y comprension de textos/,
   f:"En agosto el lapacho de la plaza se enciende de rosa, como si se acordara de algo que todos olvidamos. / El lapacho rosado florece a fines del invierno, antes de que le crezcan las hojas nuevas.",
   q:"¿Hablan de lo mismo? ¿Para qué se escribió cada uno? ¿Cuál usarían para un trabajo de Biología y cuál para regalarle a alguien?",
   og:"Que los estudiantes lean textos literarios y no literarios reconociendo para qué se escribió cada uno, y usen estrategias de lectura (anticipar, inferir el vocabulario, releer y resumir) según su propósito.",
   ob:["Distinguir un texto literario de uno no literario por su propósito, su lenguaje y el lugar donde circula.", "Anticipar el contenido de un texto a partir del título, la fuente, las imágenes y el formato.", "Inferir el significado de palabras desconocidas por el contexto y comprobarlo en el diccionario.", "Resumir un texto no literario y comentar un texto literario con una opinión fundamentada."],
   de:["Se reparten en grupos dos textos completos sobre un mismo tema: un cuento o un poema y un artículo de divulgación. Antes de leer, anticipan de qué tratará cada uno por el título y el formato.", "El docente lee en voz alta el texto literario; el no literario se lee en silencio.", "Completan un cuadro comparativo: para qué se escribió, dónde se publica, quién lo lee, qué palabras usa y si inventa o informa.", "Marcan tres palabras desconocidas del texto no literario, infieren su significado por el contexto y lo comprueban en el diccionario.", "Escriben el resumen del texto no literario en cinco renglones y una opinión fundamentada sobre el literario."],
   ci:["Puesta en común del cuadro comparativo: se anotan en el pizarrón los rasgos de cada tipo de texto.", "Se suma un título al itinerario lector del curso, con una recomendación breve.", "Registro en la carpeta de las estrategias de lectura usadas."],
   cr:"Distingue textos literarios y no literarios por su propósito y su lenguaje, y resume la información principal.",
   nap:["Lectura frecuente de textos literarios", "Talleres de lectura de textos especializados"], fig:["len144-literario"]},
  {a:["7"], k:/^produccion escrita$/,
   f:"el sabado fuimos al cadillal y abia mucha gente y nos metimos al agua y despues comimos y despues volvimos",
   q:"¿Se entiende lo que pasó? ¿Qué le cambiarían para que lo entienda alguien que no estuvo? ¿Qué errores ven primero?",
   og:"Que los estudiantes escriban un texto no ficcional siguiendo las etapas de planificación, redacción, revisión y corrección, y mejoren sus borradores con criterios compartidos.",
   ob:["Planificar un texto definiendo para quién se escribe, con qué propósito y qué información va en cada parte.", "Redactar un primer borrador organizado en párrafos, con conectores temporales variados.", "Revisar el borrador propio y el de un compañero con una lista de cotejo.", "Corregir la ortografía, la puntuación y las repeticiones antes de pasar el texto en limpio."],
   de:["Entre todos reescriben en el pizarrón el borrador del inicio: agregan mayúsculas, puntos y tildes, y reemplazan «y después» por otros conectores (luego, más tarde, al final).", "Consigna de escritura: el relato de una salida o de una experiencia del curso para publicar en la cartelera de la escuela. Cada uno planifica con un esquema: quiénes, dónde, cuándo, qué pasó primero, después y al final.", "Escriben el primer borrador en una hoja aparte, dejando un renglón libre entre líneas para las correcciones.", "Intercambian borradores y los revisan con una lista de cotejo: ¿se entiende el orden?, ¿hay párrafos?, ¿se repiten palabras?, ¿están la ortografía, las mayúsculas y la puntuación? Cada sugerencia se justifica.", "Cada autor decide qué sugerencias acepta, corrige la ortografía y la puntuación, y escribe la versión final."],
   ci:["Se leen el borrador y la versión final de dos textos, y el grupo señala qué mejoró.", "Se arma una lista con los errores más frecuentes del curso para tenerla a mano en la próxima escritura.", "Las versiones finales se publican en la cartelera."],
   cr:"Planifica, escribe borradores y revisa sus textos hasta lograr una versión final clara y correcta.",
   nap:["Talleres de escritura de textos no ficcionales", "Usos de la coma"], fig:["len144-escritura"]},
  {a:["7"], k:/^ortografia/,
   f:"Vamos a comer, abuela. / Vamos a comer abuela.",
   q:"¿Qué cambia entre las dos oraciones? ¿Qué hace la coma? ¿Qué otros signos cambian el sentido de lo que escribimos?",
   og:"Que los estudiantes reconozcan que la ortografía, la puntuación, la concordancia y los conectores sirven para que el lector entienda el texto, y los usen al revisar sus escritos.",
   ob:["Aplicar las reglas generales de tildación de palabras agudas, graves y esdrújulas, y distinguir homófonos frecuentes.", "Usar la coma en enumeraciones, vocativos y aclaraciones.", "Reconocer la concordancia entre sustantivo, adjetivo y verbo en la oración simple.", "Evitar repeticiones con pronombres y sinónimos, y unir ideas con conectores."],
   de:["Se analizan en el pizarrón otros pares en los que la puntuación o la tilde cambian el sentido: «Él publicó» y «El público»; «papá» y «papa».", "Se clasifican palabras de un texto leído según su sílaba tónica y se deducen entre todos las reglas de ortografía para la tildación.", "Se escriben oraciones con enumeraciones, vocativos y aclaraciones, y se discute dónde va la coma en cada caso.", "En parejas corrigen un texto breve con errores de concordancia y de puntuación, justificando cada corrección.", "Se reescribe un párrafo con repeticiones («La abuela hizo empanadas. La abuela sirvió las empanadas…») usando pronombres, sinónimos y conectores, para darle cohesión."],
   ci:["Se arma un afiche con las reglas trabajadas y un ejemplo de cada una.", "Dictado breve de control, con autocorrección.", "Registro en la carpeta de las reglas y de los errores propios a vigilar."],
   cr:"Aplica las reglas de tildación, puntuación y concordancia trabajadas al revisar sus textos.",
   nap:["Reglas de tildación", "Usos de la coma", "Clases de palabras, concordancia"], fig:["len144-tildes"]},
  {a:["8"], k:/^narrativa, poesia y teatro/,
   f:"En la siesta de enero / el cañaveral no duerme: / cruje, respira, espera / el agua que no viene.",
   q:"¿Qué imágenes aparecen? ¿Qué sensación transmite? ¿Por qué está escrito en versos?",
   og:"Que los estudiantes lean y comparen narraciones, poemas y obras de teatro, reconociendo cómo cada género organiza el texto y construye sentido.",
   ob:["Reconocer en un poema la versificación, la rima y las imágenes sensoriales.", "Identificar en una obra de teatro el conflicto, los parlamentos y las acotaciones.", "Comparar cómo cuentan una misma historia un relato, un poema y una escena teatral.", "Reelaborar un texto leído cambiando de género, por ejemplo de poema a escena."],
   de:["Lectura en voz alta del poema completo para trabajar la poesía: se marcan versos, estrofas, rimas y las imágenes que apelan a los sentidos.", "Lectura dramatizada de una escena breve de teatro, con los personajes repartidos; se distinguen parlamentos y acotaciones.", "En grupos completan un cuadro: quién cuenta o habla, cómo está escrito (prosa, verso o diálogo) y qué recurso predomina.", "Cada grupo transforma la situación del poema, la sequía en el cañaveral, en una escena de teatro con dos personajes y acotaciones."],
   ci:["Representación de dos escenas y comentario del grupo sobre qué se ganó y qué se perdió al cambiar de género.", "Se sistematizan en el pizarrón los rasgos de cada género.", "Registro en la carpeta del cuadro comparativo."],
   cr:"Reconoce los rasgos de la narrativa, la poesía y el teatro, y los usa al reelaborar un texto.",
   nap:["Poesía de tradición oral y de autor", "Obras de teatro", "Reelaboración de textos narrativos"], fig:["len144-generos"]},
  {a:["8"], k:/^textos periodisticos/,
   f:"Vecinos del barrio norte reclamaron ayer por la falta de agua, que ya lleva tres días. La empresa prestadora informó que…",
   q:"¿Qué preguntas responde el comienzo de una noticia? ¿Qué información falta todavía?",
   og:"Que los estudiantes lean noticias, textos expositivos y textos argumentativos reconociendo el propósito de cada uno y distinguiendo los hechos de las opiniones.",
   ob:["Reconocer en la noticia la pirámide invertida y las preguntas básicas que responde el copete.", "Distinguir los textos que informan o explican de los que buscan convencer.", "Diferenciar hechos de opiniones y reconocer las fuentes citadas.", "Escribir una noticia breve sobre un hecho de la escuela o del barrio."],
   de:["Lectura de la noticia completa, un texto periodístico sobre la falta de agua: se marcan título, copete y cuerpo, y se responde qué, quién, cuándo, dónde, cómo y por qué.", "Se lee una nota de opinión sobre el mismo problema; en parejas subrayan con dos colores hechos y opiniones, anotan qué fuentes cita cada texto y justifican su clasificación.", "Se compara con un texto expositivo sobre cómo llega el agua a la ciudad: para qué se escribió cada uno y qué palabras lo muestran.", "Cada grupo escribe una noticia breve sobre un hecho de la escuela, ordenando la información de lo más importante a lo menos importante."],
   ci:["Lectura de las noticias y revisión con dos preguntas: ¿responde las preguntas básicas?, ¿hay opiniones mezcladas con los hechos?", "Se sistematizan en un cuadro el propósito y los rasgos de cada tipo de texto.", "Registro en la carpeta."],
   cr:"Distingue hechos de opiniones y reconoce el propósito de noticias, textos expositivos y argumentativos.",
   nap:["Talleres de lectura de textos especializados", "Participación en conversaciones"], fig:["len144-noticia"]},
  {a:["8"], k:/^produccion escrita y revision/,
   f:"Señor director: le escribo porque en mi barrio el colectivo pasa cada una hora y los chicos llegamos tarde a la escuela.",
   q:"¿A quién le escribe y qué pide? ¿Alcanza con lo que dice para convencer? ¿Qué le agregarían?",
   og:"Que los estudiantes escriban una carta de lector sobre un problema del barrio, con borradores sucesivos y revisión entre pares, ajustando el registro al destinatario.",
   ob:["Identificar la situación comunicativa: destinatario, propósito y lugar de publicación.", "Organizar la carta en presentación del problema, argumentos y pedido.", "Usar un registro formal y conectores para ordenar los argumentos.", "Revisar y reescribir el texto a partir de la devolución de un compañero y del docente."],
   de:["Se leen dos o tres cartas de lectores publicadas en diarios y se identifican sus partes y su registro.", "En grupos eligen un problema real del barrio o de la escuela y anotan datos, ejemplos y a quién podría interesarle.", "Primer borrador individual con un esquema: el problema, los argumentos que muestran por qué afecta y el pedido.", "Revisión entre pares con una grilla (¿se entiende el problema?, ¿hay al menos dos razones?, ¿el tono es adecuado?) y segunda versión.", "El docente devuelve con marcas al margen y se escribe la versión final."],
   ci:["Lectura de algunas cartas y comentario de los cambios entre la primera y la última versión.", "Se decide entre todos cuáles se envían a un diario o se publican en la cartelera.", "Registro en la carpeta de la grilla de revisión."],
   cr:"Escribe una carta de lector adecuada al destinatario y la mejora con las revisiones.",
   nap:["Talleres de escritura de textos no ficcionales", "Participación en conversaciones"], fig:["len144-escritura"]},
  {a:["8"], k:/^morfologia/,
   f:"—¡Uh, chango, mirá la cola que hay para el cole! —dijo Ramiro. / —Disculpe, ¿sabe cuánto tarda el colectivo? —preguntó la señora.",
   q:"¿Dicen algo parecido? ¿Por qué hablan distinto? ¿Cómo lo dirían en una nota a la directora?",
   og:"Que los estudiantes reconozcan variedades y registros del español, y analicen la oración simple, las clases de palabras y su significado en textos cercanos.",
   ob:["Reconocer variedades regionales y registros formales e informales, y su adecuación a cada situación.", "Identificar sustantivos, adjetivos, verbos y adverbios por su forma y su función.", "Analizar la oración simple: sujeto, predicado, núcleos y modificadores.", "Reconocer relaciones de significado: sinónimos, antónimos e hiperónimos."],
   de:["Se arma entre todos una lista de palabras y expresiones de la zona, como «chango» o «al cohete», y se busca cómo se dirían en otro registro o en otra provincia: son variedades lingüísticas.", "Se reescribe el diálogo del inicio en registro formal y en registro informal, y se discute en qué situaciones conviene cada uno.", "Análisis morfológico y sintáctico en el pizarrón de la oración «El viejo colectivo amarillo frenó de golpe frente a la escuela»: sujeto y predicado, núcleos, modificadores y clases de palabras (sustantivos, adjetivos, verbos y adverbios).", "Juego de sustitución: se reemplazan palabras por sinónimos, antónimos e hiperónimos y se observa cómo cambia el sentido."],
   ci:["Cada pareja escribe una oración, la analiza y la intercambia con otra pareja para corregirla.", "Se sistematizan en un cuadro los registros y las clases de palabras.", "Registro en la carpeta."],
   cr:"Adecua el registro a la situación y analiza la oración simple reconociendo clases de palabras y funciones.",
   nap:["Variedades lingüísticas", "Clases de palabras, concordancia"], fig:["len144-oracion"]},
  {a:["9"], k:/^analisis critico de textos literarios/,
   f:"Cuando abrí el cuaderno de mi abuela, la tinta de la última línea todavía estaba húmeda. Ella había muerto hacía diez años.",
   q:"¿Qué es lo extraño? ¿Tiene una explicación posible? ¿Quién cuenta y cuánto sabe?",
   og:"Que los estudiantes analicen cuentos y novelas de distintos géneros reconociendo el punto de vista, el tiempo del relato y las relaciones con otras obras, y fundamenten su interpretación.",
   ob:["Distinguir relatos realistas, maravillosos, fantásticos, policiales y de ciencia ficción por el mundo que construyen.", "Identificar el narrador y su punto de vista, y cómo cambia lo que sabe el lector.", "Reconocer relaciones entre una obra y otras obras, películas o series.", "Escribir una interpretación fundamentada con citas del texto."],
   de:["Lectura completa y análisis crítico de un cuento fantástico; se discute si lo extraño tiene explicación y en qué momento duda el lector.", "Se clasifica el narrador del cuento (protagonista, testigo u omnisciente) y se reescribe un párrafo desde otro punto de vista.", "En grupos comparan el cuento con un relato realista y con uno de ciencia ficción: qué es posible en cada mundo.", "Se buscan relaciones con películas o series que conozcan y se anotan semejanzas y diferencias.", "Cada estudiante escribe un comentario de una carilla con una interpretación propia, fundamentada con dos citas del texto."],
   ci:["Lectura de algunos comentarios; el grupo evalúa si las citas sostienen la interpretación.", "Cuadro síntesis de los géneros narrativos trabajados.", "Registro en la carpeta."],
   cr:"Interpreta un relato reconociendo su género y su narrador, y fundamenta con citas del texto.",
   nap:["Cuentos y novelas realistas", "Intertextualidad"], fig:["len144-narrador"]},
  {a:["9"], k:/^argumentacion y discursos sociales/,
   f:"Prohibir el celular en el aula no resuelve el problema: lo esconde. Lo que hace falta es aprender a usarlo para estudiar.",
   q:"¿Qué piensa quien escribió esto? ¿Qué razones da? ¿Están de acuerdo? ¿Por qué?",
   og:"Que los estudiantes reconozcan la estructura de la argumentación en discursos sociales y participen en debates sosteniendo una posición con argumentos y refutaciones.",
   ob:["Identificar la tesis, los argumentos y la conclusión en textos de opinión.", "Reconocer tipos de argumentos: ejemplo, dato, cita de autoridad y comparación.", "Refutar una posición contraria con respeto y con fundamentos.", "Participar en un debate sobre un tema controversial respetando turnos y tiempos."],
   de:["Se lee una nota de opinión completa sobre el celular en la escuela y se marcan la tesis, los argumentos y la conclusión.", "En parejas clasifican los argumentos (ejemplo, dato, cita de autoridad o comparación) y evalúan cuál convence más.", "Se busca otro discurso social con la posición contraria, por ejemplo una publicación en redes o un comentario de radio, y se arma un cuadro con las dos posiciones.", "Preparación de un debate en dos equipos: cada uno escribe su tesis, tres argumentos y una respuesta posible a cada argumento del otro equipo.", "Debate con moderador y tiempos fijos."],
   ci:["Puesta en común: qué argumentos resultaron más sólidos y por qué.", "Cada estudiante escribe un párrafo con su posición después del debate.", "Registro en la carpeta del esquema argumentativo."],
   cr:"Identifica tesis y argumentos, y sostiene una posición propia con fundamentos en un debate.",
   nap:["Debates sobre temas controversiales", "Lectura de textos que expresan posiciones diversas"], fig:["len144-argumentacion"]},
  {a:["9"], k:/^produccion de textos complejos/,
   f:"Se busca ayudante para kiosco, turno tarde. Enviar currículum con nota de presentación.",
   q:"¿Qué tendrían que contar de ustedes? ¿Qué no pondrían? ¿Cómo empezarían la nota?",
   og:"Que los estudiantes escriban textos no ficcionales de circulación social (nota formal, carta de presentación y currículum) adecuando la estructura y el registro al destinatario, con revisión y reescritura.",
   ob:["Reconocer la estructura y el registro de la nota formal y de la carta de presentación.", "Organizar un currículum con datos, estudios, actividades e intereses.", "Seleccionar la información pertinente según el destinatario y el propósito.", "Revisar la ortografía y la puntuación antes de entregar la versión final."],
   de:["Se analizan modelos de nota formal y de currículum: partes, orden de la información y fórmulas de saludo y de despedida.", "Cada estudiante escribe un currículum, propio o de un personaje inventado si prefiere no usar sus datos, con estudios, actividades y habilidades.", "Escriben la nota de presentación que responde al aviso del inicio, a partir de un esquema previo.", "Revisión en parejas de la ortografía y la puntuación con una lista de cotejo, y reescritura."],
   ci:["Simulación breve: un compañero lee la nota como si fuera quien publicó el aviso y dice si lo llamaría y por qué.", "Se arma una lista de fórmulas útiles para notas formales.", "Registro en la carpeta."],
   cr:"Escribe notas formales y currículum con la estructura y el registro adecuados.",
   nap:["Escritura de textos no ficcionales", "Reglas ortográficas"], fig:["len144-nota"]},
  {a:["9"], k:/^oracion compuesta/,
   f:"Llovió toda la noche, pero el río no creció. / Cuando paró la lluvia, salimos a la calle.",
   q:"¿Cuántas acciones hay en cada oración? ¿Qué palabra las une y qué relación muestra entre ellas?",
   og:"Que los estudiantes analicen oraciones compuestas y los conectores que relacionan ideas, y reconozcan registros y dialectos, para escribir con mayor precisión.",
   ob:["Distinguir la oración simple de la compuesta por la cantidad de verbos conjugados.", "Reconocer proposiciones coordinadas y los coordinantes que las unen (y, pero, o, ni).", "Identificar las relaciones de sentido que marcan los conectores: suma, oposición, causa, consecuencia y tiempo.", "Reconocer registros y dialectos, y valorar las variedades sin prejuicios."],
   de:["Se cuentan los verbos conjugados en las oraciones del inicio y se separan las proposiciones.", "Análisis en el pizarrón de oraciones compuestas por coordinación; se clasifican los coordinantes según la relación que expresan.", "En parejas unen pares de oraciones simples con distintos conectores, y explican y justifican cómo cambia el sentido.", "Se leen dos versiones de un mismo relato, una con el habla rural del NOA y otra con el habla de la ciudad, y se discute qué opiniones tenemos sobre estas variedades lingüísticas."],
   ci:["Cada estudiante escribe un párrafo sobre un hecho de la semana con al menos tres oraciones compuestas y conectores variados.", "Cuadro síntesis de conectores y relaciones.", "Registro en la carpeta."],
   cr:"Analiza oraciones compuestas y usa conectores adecuados a la relación entre las ideas.",
   nap:["Oraciones simples y compuestas", "Registros y dialectos"], fig:["len144-compuesta"]},
  {a:["10"], k:/^literatura$/,
   f:"El último día de zafra, el abuelo guardó el machete en el ropero. Nunca más lo usó, pero todos los años, en mayo, lo afilaba.",
   q:"¿Qué no se dice pero se entiende? ¿Cuánto tiempo pasa en tan pocas líneas?",
   og:"Que los estudiantes lean relatos y poemas reconociendo la organización temporal, el punto de vista y los recursos de cada género, y escriban textos literarios en taller.",
   ob:["Distinguir el orden de la historia del orden del relato: saltos atrás y elipsis.", "Reconocer recursos poéticos (metáfora, comparación, personificación e imagen sensorial) y su efecto.", "Relacionar las obras leídas con otros lenguajes artísticos, como la canción, la pintura o el cine.", "Escribir un microrrelato o un poema aplicando un recurso trabajado."],
   de:["Lectura del microrrelato completo y de otros dos; se reconstruye en una línea de tiempo el orden de los hechos y se marca qué se omitió.", "Lectura de poemas de autores argentinos; se subrayan las figuras y cada grupo justifica qué efecto producen.", "Se escucha una canción del folclore del NOA y se la analiza como texto poético: imágenes, estribillo y rima.", "Taller de escritura literaria: cada estudiante escribe un microrrelato con una elipsis o un poema con una personificación."],
   ci:["Lectura de las producciones en ronda y comentario del recurso que usó cada autor.", "Se sistematizan en un cuadro los recursos y los géneros.", "Registro en la carpeta de los textos del taller."],
   cr:"Reconoce recursos narrativos y poéticos, y los usa en sus propias producciones.",
   nap:["Narrativa: organización temporal", "Escritura de textos literarios", "Lectura reflexiva de narrativa"], fig:["len144-tiempo"]},
  {a:["10"], k:/^textos argumentativos/,
   f:"Algunos vecinos piden sacar el lapacho de la plaza porque levanta la vereda. Es cierto que la vereda está rota, pero un árbol de cincuenta años no se reemplaza con un plantín.",
   q:"¿Qué postura tiene quien escribe? ¿Qué argumento de la otra parte reconoce? ¿Con qué palabra lo discute?",
   og:"Que los estudiantes analicen y escriban textos argumentativos reconociendo tesis, argumentos y contraargumentos, y evalúen la confiabilidad de las fuentes que usan.",
   ob:["Identificar la tesis y los argumentos de un artículo de opinión.", "Reconocer contraargumentos y concesiones («es cierto que…, pero…»).", "Evaluar la confiabilidad de una fuente: autor, fecha, medio y datos que se puedan comprobar.", "Escribir una carta de lector o una reseña con una tesis clara y un contraargumento refutado."],
   de:["Lectura de un artículo de opinión completo: se marcan la tesis, los argumentos y los conectores que los ordenan.", "Se identifican concesiones y refutaciones, y se arma una lista de conectores concesivos y adversativos.", "En grupos analizan tres fuentes sobre un mismo tema y completan una grilla de confiabilidad: quién lo escribe, cuándo, dónde, qué datos da y si se pueden comprobar.", "Escritura de una carta de lector sobre un tema local, con tesis, dos argumentos y un contraargumento refutado."],
   ci:["Intercambio de cartas: cada lector identifica la tesis y el contraargumento del texto del compañero.", "Se sistematiza en un esquema la estructura argumentativa.", "Registro en la carpeta."],
   cr:"Escribe textos argumentativos con tesis, argumentos y contraargumentos, a partir de fuentes confiables.",
   nap:["Lectura crítica de textos argumentativos", "Reseñas, cartas de lector"], fig:["len144-argumentacion"]},
  {a:["10"], k:/^reflexion sobre la lengua/,
   f:"Juan fue al ingenio. Juan vio la caña. La caña estaba quemada. Juan habló con el capataz. El capataz le dijo a Juan que la caña se quemó a la noche.",
   q:"¿Qué problema tiene este texto? ¿Cómo lo arreglarían sin cambiar lo que cuenta?",
   og:"Que los estudiantes reconozcan los recursos de cohesión (referencia, sustitución, elipsis y conectores) y las condiciones de coherencia, y los usen al revisar sus textos.",
   ob:["Reconocer referencias con pronombres, sinónimos y elipsis.", "Usar pronombres relativos y proposiciones subordinadas para unir información.", "Seleccionar conectores según la relación lógica entre las ideas.", "Revisar la coherencia de un texto: tema, progresión de la información y puntuación."],
   de:["Se reescribe entre todos el texto del inicio con pronombres, sinónimos, elipsis y relativos: «Juan fue al ingenio, donde vio la caña quemada…».", "En parejas marcan con flechas, en un texto expositivo breve, a qué se refiere cada pronombre y qué relación marca cada conector.", "Se reordena un texto con los párrafos mezclados, justificando el orden con las pistas de cohesión.", "Reflexión sobre la lengua en los propios textos: cada estudiante revisa uno de otra clase y corrige repeticiones, conectores y puntuación."],
   ci:["Se comparan la versión original y la revisada de algunos textos.", "Lista de recursos de cohesión con ejemplos para pegar en la carpeta.", "Ticket de salida: reescribir dos oraciones evitando la repetición."],
   cr:"Usa recursos de cohesión y revisa la coherencia de sus textos.",
   nap:["Oraciones subordinadas, pronombres relativos", "Puntuación, marcas tipográficas"], fig:["len144-cohesion"]},
  {a:["11"], k:/^literatura latinoamericana/,
   f:"El día que murió don Anselmo llovieron mariposas amarillas sobre Famaillá durante tres horas, y nadie en el pueblo se sorprendió.",
   q:"¿Qué hecho imposible aparece? ¿Por qué nadie se sorprende? ¿Conocen relatos de autores latinoamericanos que cuenten así?",
   og:"Que los estudiantes lean obras de autores latinoamericanos ubicándolas en sus movimientos y contextos, y analicen cómo construyen identidades y miradas sobre América.",
   ob:["Ubicar en una línea de tiempo movimientos de la literatura latinoamericana y algunos de sus autores.", "Reconocer los rasgos del realismo mágico y de lo fantástico en los relatos leídos.", "Relacionar las obras con su contexto histórico y social.", "Escribir un comentario crítico que vincule una obra con su movimiento."],
   de:["Se presenta una línea de tiempo de movimientos (modernismo, vanguardias, regionalismo, boom y posboom) con autores y obras.", "Lectura de un cuento de Gabriel García Márquez y de otro de Julio Cortázar; se compara cómo aparece lo imposible en cada uno.", "En grupos investigan el contexto de un autor y presentan cómo se ve en su obra.", "Se lee un relato o un poema de tradición indígena y se discute qué voces faltaban en las listas de autores conocidos.", "Escritura de un comentario crítico de una carilla."],
   ci:["Exposición breve de cada grupo y armado de la línea de tiempo del curso.", "Puesta en común: qué tienen en común y en qué se diferencian las obras leídas.", "Registro en la carpeta."],
   cr:"Relaciona las obras latinoamericanas leídas con su movimiento y su contexto.",
   nap:["Literatura americana", "Construcción de identidades"], fig:["len144-movimientos"]},
  {a:["11"], k:/^textos expositivos/,
   f:"La caña de azúcar se cosecha en Tucumán entre mayo y octubre. Después del corte tiene que llegar al ingenio en pocas horas, porque…",
   q:"¿Para qué se escribe un texto así? ¿Cómo sigue la explicación?",
   og:"Que los estudiantes lean y escriban textos expositivos académicos, informe y monografía, integrando información de varias fuentes con citas y bibliografía.",
   ob:["Reconocer la estructura del informe y de la monografía: introducción, desarrollo, conclusión y bibliografía.", "Identificar recursos explicativos: definición, ejemplo, comparación, reformulación y causa y consecuencia.", "Citar fuentes en forma directa e indirecta y armar la bibliografía con normas APA.", "Escribir un informe breve sobre un tema de otra materia del año."],
   de:["Se completa el texto del inicio con un fragmento expositivo y se marcan los recursos explicativos.", "Se analiza un modelo de monografía escolar: partes, índice, subtítulos y forma de citar.", "Búsqueda guiada de tres fuentes confiables sobre un tema acordado con otra materia, por ejemplo la zafra en Tucumán, y fichado de cada una.", "Escritura del informe en borradores, con citas directas e indirectas y la bibliografía en formato APA."],
   ci:["Revisión entre pares con una lista: ¿están todas las partes?, ¿se cita bien?, ¿la conclusión responde a la introducción?", "Se acuerdan los criterios de evaluación del informe final.", "Registro en la carpeta."],
   cr:"Escribe un informe con estructura académica, integra fuentes y cita correctamente.",
   nap:["Monografías e informes de lectura"], fig:["len144-informe"]},
  {a:["11"], k:/^oralidad/,
   f:"—El boleto gratuito es un derecho: sin él, muchos chicos del interior no llegarían a la escuela. / —Sí, pero alguien lo paga, y a veces los colectivos ni siquiera pasan.",
   q:"¿Qué posición tiene cada uno? ¿El segundo responde al argumento del primero? ¿Cómo debería seguir el debate?",
   og:"Que los estudiantes preparen y realicen exposiciones orales y debates con argumentación fundamentada, respetando los turnos y escuchando la posición del otro.",
   ob:["Planificar una exposición oral con introducción, desarrollo y cierre, y con apoyos visuales.", "Seleccionar y citar fuentes para fundamentar lo que se dice.", "Participar en un debate formal con roles, turnos y refutaciones.", "Evaluar exposiciones y debates con criterios compartidos."],
   de:["Se mira un fragmento de un debate o de una exposición, en video o transcripto, y se anota qué hace bien quien habla y qué no.", "En grupos preparan una exposición de cinco minutos sobre un tema de interés del curso, con un guion y un apoyo visual.", "Organización de un debate formal: moderador, dos equipos y tiempos para la presentación, la réplica y el cierre; cada equipo prepara argumentos y posibles refutaciones.", "Realización del debate; el resto del curso toma notas con una grilla."],
   ci:["Devolución con una grilla de oralidad: claridad, fundamentos, respeto de los turnos y uso del tiempo.", "Autoevaluación de cada orador.", "Registro en la carpeta."],
   cr:"Expone y debate con argumentos fundamentados, respetando los turnos y escuchando al otro.",
   nap:["Entrevistas, debates y exposiciones"], fig:["len144-debate"]},
  {a:["12"], k:/^literatura argentina/,
   f:"Mi vieja dice que en los noventa el barrio era otro. Yo me acuerdo de poco: del ruido de la fábrica cuando cerró y de mi viejo en casa, a la mañana, mirando la tele.",
   q:"¿Quién habla y desde qué momento? ¿Qué época de la Argentina aparece? ¿Cómo se cuenta la historia del país desde una familia?",
   og:"Que los estudiantes lean obras de la literatura argentina contemporánea en relación con su contexto, y analicen cómo construyen la memoria, las identidades y las voces de distintos sujetos.",
   ob:["Relacionar una obra contemporánea con su contexto histórico y social.", "Analizar cómo la literatura construye la memoria y las identidades.", "Reconocer la voz narrativa y los registros que usa el texto.", "Escribir un relato de no ficción breve a partir de lo leído."],
   de:["Lectura de un cuento o de capítulos de una novela argentina contemporánea elegida por el docente; se marca desde dónde y desde cuándo se narra.", "Se arma una ficha de contexto: año, qué pasaba en el país en ese momento y qué temas aparecen en la obra.", "En grupos comparan dos obras sobre la memoria, por ejemplo sobre la última dictadura o sobre la crisis de 2001, y cómo cada una cuenta el pasado.", "Cada estudiante conversa con un familiar sobre un hecho del país que vivió y escribe un relato breve de no ficción."],
   ci:["Lectura de algunos relatos y comparación con las obras leídas.", "Cuadro de síntesis: obra, autor, contexto, tema y voz narrativa.", "Registro en la carpeta."],
   cr:"Relaciona la obra con su contexto y analiza cómo construye la memoria y las identidades.",
   nap:["Literatura americana, de los pueblos originarios y argentina", "Construcción de identidades"], fig:["len144-contexto"]},
  {a:["12"], k:/^ensayo/,
   f:"Dicen que somos la generación que no lee. Sin embargo, nunca se escribió tanto como ahora: en el celular escribimos todo el día. Tal vez el problema no sea cuánto leemos, sino qué entendemos por leer.",
   q:"¿Qué idea discute quien escribe? ¿Lo dice como dato o como opinión? ¿Qué hace para convencernos?",
   og:"Que los estudiantes lean ensayos y notas de opinión reconociendo cómo se construye una mirada personal sobre un tema, y escriban un ensayo breve para publicar en un blog o en una revista escolar.",
   ob:["Reconocer los rasgos del ensayo: tema, mirada personal, argumentación y estilo.", "Identificar marcas de subjetividad: verbos de opinión, adjetivos valorativos y preguntas retóricas.", "Escribir un ensayo breve con una tesis personal y ejemplos.", "Adecuar el texto al medio de publicación: blog, revista o redes."],
   de:["Lectura de un ensayo breve de un autor argentino y de una nota de opinión; se comparan el tono, la extensión y la forma de argumentar.", "Se marcan con colores las expresiones que muestran la opinión de quien escribe: adjetivos valorativos, preguntas retóricas e ironía.", "Taller de escritura: cada estudiante elige un tema que le importe, formula una tesis y la sostiene con experiencias, datos y lecturas.", "Revisión entre pares centrada en la claridad de la tesis y en el estilo; segunda versión."],
   ci:["Publicación de los ensayos en un blog o en una revista del curso.", "Comentario oral: qué ensayo hizo pensar distinto y por qué.", "Registro en la carpeta."],
   cr:"Escribe un ensayo con una mirada personal fundamentada y un estilo adecuado al medio.",
   nap:["Ensayo, literatura de ideas", "Escritura de ficción, ensayos"], fig:["len144-argumentacion"]},
  {a:["12"], k:/^lectura critica de medios/,
   f:"Caos en el centro: manifestantes cortaron la avenida. / Docentes marcharon por la avenida para reclamar por sus salarios.",
   q:"¿Cuentan el mismo hecho? ¿Qué palabras eligió cada medio? ¿Qué quiere que pensemos cada uno?",
   og:"Que los estudiantes lean críticamente noticias, editoriales, publicidades y discursos políticos, reconociendo cómo el lenguaje construye una mirada sobre los hechos.",
   ob:["Comparar cómo distintos medios presentan un mismo hecho.", "Reconocer marcas de subjetividad: elección de palabras, adjetivos valorativos, verbos de decir y fuentes citadas.", "Analizar los recursos persuasivos de la publicidad y del discurso político.", "Escribir el análisis de una pieza de los medios, con argumentos."],
   de:["Se buscan dos o tres notas de medios distintos sobre un mismo hecho reciente y se comparan títulos, fotos, fuentes y lugar en la portada.", "En parejas subrayan adjetivos valorativos y verbos de decir («denunció», «aseguró», «admitió») y discuten qué efecto tienen.", "Análisis de una publicidad: a quién se dirige, qué promete, qué imagen usa y qué no dice.", "Lectura de un fragmento de un discurso político: a quién le habla, cómo construye el «nosotros» y al adversario.", "Escritura de un análisis breve y argumentado de una pieza elegida."],
   ci:["Puesta en común: ¿existe la noticia objetiva? Se anotan las conclusiones del grupo.", "Se arma una guía de preguntas para leer los medios con mirada crítica.", "Registro en la carpeta."],
   cr:"Reconoce cómo los medios construyen los hechos y analiza las marcas de subjetividad.",
   nap:["Lectura crítica de editoriales", "Aserción y posibilidad"], fig:["len144-titulares"]}
];

/* La clase de Lengua con lo propio del tema */
function sugerenciasV112V145(ctx){
  const o = sugerenciasV112V144(ctx);
  try {
    if (!o || state.modo !== "clase" || !len144()) return o;
    const T = lenTema144(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`Se lee en voz alta este fragmento, escrito para la clase: ${lbComillas(T.f)} Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón como anticipaciones, para retomarlas después de leer el texto completo."]);
    o.desarrollo = toList(T.de);
    o.cierre = toList(["Se retoman las anticipaciones anotadas al inicio y se comparan con lo que se leyó y se trabajó.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    /* Ticket y ficha: vuelven al fragmento del inicio */
    const q1 = o.pregunta_g;
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${q1}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Releé el fragmento del inicio, ${lbComillas(T.f)}, y respondé: ${T.q}` : l).join("\n");
    /* Criterios: el del tema en lugar del genérico; «Produce textos coherentes…» solo si la clase trabaja la escritura y la normativa */
    const txt = norm([T.og, ...T.ob, ...T.de, ...T.ci].join(" ")), conTextos = /(coheren|cohesi|normativ|ortograf|puntuaci)/.test(txt);
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c)), textos = c => /^produce textos coherentes/.test(norm(c));
    const deObjetivo = c => /^lee comprensivamente textos vinculados|^reconoce en los textos los rasgos|^produce un texto breve vinculado|^revisa y reescribe las propias/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !deObjetivo(c) && (conTextos || !textos(c)))];
    /* un criterio para cada objetivo del tema que no tenga uno, como en las otras materias */
    const temaR = raicesCoh(`${ctx.tema || ""} ${val("nombre")} ${nombreMateria(ctx.materia)}`);
    T.ob.filter(x => !objetivoCubierto(x, cr, temaR)).map(criterioDeObjetivo).filter(Boolean).forEach(c => { if (!cr.some(k => norm(k) === norm(c))) cr.push(sinPunto(c)); });
    o.criterios = toList([...new Set(cr)].slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) ? (rub ? fila : sinPunto(T.cr)) : l).filter(l => conTextos || !textos(l)).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugLen144", e, "aviso"); }
  return o;
}

function napSugeridosV145(materia, anio, pesos, max, anual){
  const R = napSugeridosV144(materia, anio, pesos, max, anual);
  try {
    if (anual || materia !== "lengua" || !len144()) return R;
    const T = lenTema144(), D = T && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    T.nap.forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Lengua */
const c144 = (x, y, w, h, f, b, L, o) => hisCaja(x, y, w, h, f, b, L, o || {fs:14, b1:1});
const t144 = (o, t) => ftT(400, 34, t, {a:"middle", fs:22, b:true}) + o;
const pie144 = (o, t) => ftSvg(o + ftT(400, 452, t, {a:"middle", fs:15, b:true, c:FT_SUAVE}) + NF.pie());
const tabla144 = (x0, y0, cols, filas, hh, rh) => {
  /* cols: [[ancho, título, fondo, borde]], filas: [[celda, ...]] */
  let o = "", x = x0;
  cols.forEach(([w, t, f, b]) => { if (t) o += c144(x, y0, w - 6, hh, f, b, [t], {fs:15, b:true}); x += w; });
  filas.forEach((r, i) => { let xx = x0; r.forEach((c, j) => { const w = cols[j][0], L = Array.isArray(c) ? c : [c]; o += c144(xx, y0 + hh + 6 + i * (rh + 6), w - 6, rh, j === 0 ? HIS_CLARO.gris : "#ffffff", j === 0 ? FT_SUAVE : "#c9d1cd", L, {fs:13, b:j === 0}); xx += w; }); });
  return o;
};
const FIG144 = [
  {id:"len144-oral", mat:"lengua", t:"Contar en voz alta y escribir: qué cambia", k:/produccion oral|oralidad/, svg:() => {
    let o = c144(30, 70, 360, 210, HIS_CLARO.azul, FT_AZUL, ["Cuando lo contamos", "la voz sube, baja y hace pausas", "los gestos y la mirada ayudan", "quien escucha puede preguntar", "se repite para que no se pierda", "fórmulas: «dicen que», «cuentan que»"]);
    o += c144(410, 70, 360, 210, HIS_CLARO.verde, FT_VERDE, ["Cuando lo escribimos", "la puntuación marca las pausas", "los párrafos ordenan la historia", "el lector no puede preguntar", "se puede releer y corregir", "las voces van con raya o con comillas"]);
    o += c144(110, 310, 580, 96, HIS_CLARO.naranja, FT_NARANJA, ["Discurso referido", "Estilo directo: Mi abuela dijo: «Yo escuché el silbido».", "Estilo indirecto: Mi abuela dijo que ella había escuchado el silbido."]);
    return pie144(t144(o, "Contar en voz alta y escribir no es lo mismo"), "Al escribir, las palabras y los signos tienen que hacer lo que hacían la voz y los gestos."); }},
  {id:"len144-literario", mat:"lengua", t:"Texto literario y texto no literario: cuadro comparativo", k:/textos literarios y no literarios/, svg:() => {
    const o = tabla144(30, 66, [[170, "", "", ""], [300, "Texto literario", HIS_CLARO.naranja, FT_NARANJA], [300, "Texto no literario", HIS_CLARO.azul, FT_AZUL]], [
      ["Para qué", "emocionar, hacer imaginar", "informar, explicar, convencer"],
      ["Lenguaje", "metáforas, imágenes, ritmo", "palabras precisas, datos"],
      ["Dónde circula", "libros de cuentos y poemas", "enciclopedias, manuales, diarios"],
      ["¿Puede inventar?", "sí: construye un mundo", "no: lo que dice se puede comprobar"],
      ["Ejemplo", "«el lapacho se enciende de rosa»", "«florece a fines del invierno»"]], 40, 52);
    return pie144(t144(o, "Dos textos sobre el mismo lapacho"), "El tema puede ser el mismo: lo que cambia es para qué se escribe y cómo."); }},
  {id:"len144-escritura", mat:"lengua", t:"El proceso de escritura: planificar, escribir, revisar y corregir", k:/produccion escrita/, svg:() => {
    const P = [["Planificar", "¿para quién?", "¿para qué?", "¿qué va en cada parte?", HIS_CLARO.azul, FT_AZUL], ["Escribir el borrador", "ordenar en párrafos", "usar conectores", "sin miedo a tachar", HIS_CLARO.verde, FT_VERDE], ["Revisar", "¿se entiende?", "¿falta algo?", "¿se repiten palabras?", HIS_CLARO.naranja, FT_NARANJA], ["Corregir y pasar", "en limpio", "ortografía, tildes", "y puntuación", HIS_CLARO.gris, FT_SUAVE]];
    let o = "";
    P.forEach(([t, a, b, c, f, bo], i) => { const x = 22 + i * 192; o += c144(x, 120, 172, 120, f, bo, [t, a, b, c]); if (i < 3) o += ftFlecha(x + 174, 180, x + 190, 180, FT_TINTA, 2.5); });
    o += `<path d="M 490 244 C 470 320, 300 320, 300 252" fill="none" stroke="${FT_NARANJA}" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M300 244 l-7 12 h14z" fill="${FT_NARANJA}"/>`;
    o += ftT(395, 330, "se vuelve al borrador las veces que haga falta", {a:"middle", fs:14, c:FT_NARANJA, b:true});
    o += c144(170, 356, 460, 58, "#ffffff", FT_SUAVE, ["Revisión entre pares", "un compañero lee el borrador con una lista de cotejo"]);
    return pie144(t144(o, "Escribir es un proceso, no sale de una vez"), "El borrador no es la versión final: se planifica, se escribe, se revisa y se corrige."); }},
  {id:"len144-tildes", mat:"lengua", t:"Reglas de tildación: agudas, graves y esdrújulas", k:/ortografia/, svg:() => {
    let o = tabla144(20, 60, [[150, "", "", ""], [210, "Agudas", HIS_CLARO.azul, FT_AZUL], [210, "Graves", HIS_CLARO.verde, FT_VERDE], [210, "Esdrújulas", HIS_CLARO.naranja, FT_NARANJA]], [
      ["La fuerza cae en", "la última sílaba", "la penúltima sílaba", "la antepenúltima"],
      ["Llevan tilde", ["si terminan en", "n, s o vocal"], ["si no terminan en", "n, s ni vocal"], "siempre"],
      ["Con tilde", "camión, café, compás", "árbol, lápiz, fácil", "música, sábado"],
      ["Sin tilde", "reloj, papel, comer", "casa, mesa, examen", "—"]], 38, 46);
    o += c144(110, 320, 580, 84, HIS_CLARO.rojo, FT_ROJO, ["La coma también cambia el sentido", "«Vamos a comer, abuela.»: la invitamos a comer.", "«Vamos a comer abuela.»: ¡la abuela es la comida!"]);
    return pie144(t144(o, "¿Cuándo lleva tilde una palabra?"), "Primero se busca la sílaba más fuerte; después se mira cómo termina la palabra."); }},
  {id:"len144-generos", mat:"lengua", t:"Narrativa, poesía y teatro: cuadro comparativo", k:/narrativa, poesia y teatro/, svg:() => {
    const o = tabla144(20, 66, [[150, "", "", ""], [210, "Narrativa", HIS_CLARO.azul, FT_AZUL], [210, "Poesía", HIS_CLARO.naranja, FT_NARANJA], [210, "Teatro", HIS_CLARO.verde, FT_VERDE]], [
      ["Quién habla", "un narrador cuenta", "un yo poético expresa", "hablan los personajes"],
      ["Cómo se escribe", "en prosa, con párrafos", "en versos y estrofas", ["parlamentos y", "acotaciones"]],
      ["Qué predomina", "acciones en el tiempo", "imágenes, ritmo y rima", "un conflicto en escena"],
      ["Ejemplos", "cuento, novela, leyenda", "poema, copla, canción", "obra de teatro, sainete"]], 40, 56);
    return pie144(t144(o, "Tres maneras de contar y de decir"), "Una misma historia cambia de forma según el género en que se escribe."); }},
  {id:"len144-noticia", mat:"lengua", t:"La noticia: pirámide invertida y preguntas básicas", k:/periodisticos/, svg:() => {
    let o = "";
    const B = [["Título", "atrae y resume", 70, 400, "#c7dcef"], ["Copete", "lo más importante: qué, quién, cuándo, dónde", 120, 340, "#d9e7f4"], ["Cuerpo", "detalles, causas y testimonios", 190, 260, "#e6eef8"], ["Contexto", "datos de fondo", 260, 180, "#f0f4f9"]];
    B.forEach(([t, d, y, w, f], i) => { const h = i === 0 ? 50 : 70, cx = 250; o += `<polygon points="${cx - w / 2},${y} ${cx + w / 2},${y} ${cx + w / 2 - 40},${y + h} ${cx - w / 2 + 40},${y + h}" fill="${f}" stroke="${FT_AZUL}" stroke-width="1.5"/>` + ftT(cx, y + h / 2 - 2, t, {a:"middle", fs:15, b:true}) + ftT(cx, y + h / 2 + 16, d, {a:"middle", fs:12, c:FT_SUAVE}); });
    o += ftFlecha(470, 80, 470, 320, FT_SUAVE, 2) + ftT(482, 200, "de lo más", {fs:12, c:FT_SUAVE}) + ftT(482, 216, "a lo menos", {fs:12, c:FT_SUAVE}) + ftT(482, 232, "importante", {fs:12, c:FT_SUAVE});
    ["¿Qué pasó?", "¿A quiénes?", "¿Cuándo?", "¿Dónde?", "¿Cómo?", "¿Por qué?"].forEach((q, i) => { o += c144(590, 70 + i * 44, 170, 36, HIS_CLARO.naranja, FT_NARANJA, [q], {fs:15, b:true}); });
    o += c144(110, 352, 580, 60, "#ffffff", FT_SUAVE, ["Hecho u opinión", "«Faltó el agua tres días» es un hecho; «la empresa no hace nada» es una opinión."], {fs:13, b1:1});
    return pie144(t144(o, "Cómo se arma una noticia"), "Si se corta el final, la noticia se sigue entendiendo: lo importante va primero."); }},
  {id:"len144-oracion", mat:"lengua", t:"La oración simple: sujeto, predicado, núcleos y modificadores", k:/morfologia|sintaxis/, svg:() => {
    let o = "";
    const W = [["El", 66, "md", "artículo"], ["viejo", 126, "md", "adjetivo"], ["colectivo", 220, "núcleo", "sustantivo"], ["amarillo", 326, "md", "adjetivo"], ["frenó", 432, "núcleo", "verbo"], ["de golpe", 530, "circ. de modo", ""], ["frente a la escuela", 676, "circ. de lugar", ""]];
    W.forEach(([w, x, f, c]) => { o += ftT(x, 190, w, {a:"middle", fs:21, b:/núcleo/.test(f)}) + ftT(x, 150, f, {a:"middle", fs:13, c:/núcleo/.test(f) ? FT_ROJO : FT_AZUL, b:true}) + (c ? ftT(x, 222, c, {a:"middle", fs:12, c:FT_SUAVE}) : ""); });
    o += `<path d="M40 245 v12 h338 v-12" fill="none" stroke="${FT_VERDE}" stroke-width="2.5"/><path d="M392 245 v12 h378 v-12" fill="none" stroke="${FT_NARANJA}" stroke-width="2.5"/>`;
    o += ftT(209, 282, "Sujeto: ¿quién frenó?", {a:"middle", fs:16, b:true, c:FT_VERDE}) + ftT(581, 282, "Predicado: ¿qué hizo?", {a:"middle", fs:16, b:true, c:FT_NARANJA});
    o += c144(60, 320, 320, 86, HIS_CLARO.verde, FT_VERDE, ["Concordancia", "el colectivo frenó / los colectivos", "frenaron: el núcleo y el verbo van juntos"]);
    o += c144(420, 320, 320, 86, HIS_CLARO.azul, FT_AZUL, ["Registro", "«el cole», «el colectivo»: la misma", "cosa, para situaciones distintas"]);
    return pie144(t144(o, "El viejo colectivo amarillo frenó de golpe frente a la escuela"), "Para encontrar el sujeto se le pregunta al verbo «¿quién?»."); }},
  {id:"len144-narrador", mat:"lengua", t:"El narrador y los géneros narrativos", k:/analisis critico de textos literarios/, svg:() => {
    let o = ftT(400, 70, "¿Quién cuenta la historia?", {a:"middle", fs:17, b:true});
    o += c144(20, 84, 245, 120, HIS_CLARO.azul, FT_AZUL, ["Protagonista", "primera persona: cuenta", "lo que le pasa a él", "«Cuando abrí el cuaderno…»"]);
    o += c144(278, 84, 245, 120, HIS_CLARO.verde, FT_VERDE, ["Testigo", "primera persona: cuenta", "lo que vio que le pasó a otro", "«Mi primo abrió el cuaderno…»"]);
    o += c144(536, 84, 245, 120, HIS_CLARO.naranja, FT_NARANJA, ["Omnisciente", "tercera persona: sabe", "lo que piensan todos", "«Lucía abrió el cuaderno…»"]);
    o += ftT(400, 240, "¿Qué mundo construye el relato?", {a:"middle", fs:17, b:true});
    [["Realista", "todo podría", "pasar de verdad"], ["Maravilloso", "la magia es", "normal"], ["Fantástico", "lo imposible", "irrumpe y hace dudar"], ["Policial", "un enigma que", "se razona"], ["Ciencia ficción", "lo imposible se", "explica con ciencia"]].forEach(([t, a, b], i) => { o += c144(20 + i * 153, 256, 145, 96, "#ffffff", FT_SUAVE, [t, a, b], {fs:13, b1:1}); });
    return pie144(t144(o, "Narrador y género: dos preguntas para leer un relato"), "Cambiar el narrador cambia lo que sabemos; cambiar el género cambia lo que es posible."); }},
  {id:"len144-argumentacion", mat:"lengua", t:"La estructura argumentativa: tesis, argumentos, contraargumento y conclusión", k:/argumentaci|argumentativos|ensayo/, svg:() => {
    let o = c144(250, 62, 300, 62, HIS_CLARO.azul, FT_AZUL, ["Tesis", "lo que se sostiene"]);
    [["Ejemplo", "un caso concreto"], ["Dato", "cifras comprobables"], ["Cita de autoridad", "lo dice alguien que sabe"], ["Comparación", "con algo parecido"]].forEach(([t, d], i) => { const x = 24 + i * 192; o += c144(x, 160, 176, 62, HIS_CLARO.verde, FT_VERDE, [t, d]) + ftFlecha(400, 126, x + 88, 156, FT_SUAVE, 1.5); });
    o += `<rect x="352" y="139" width="96" height="16" fill="#ffffff"/>` + ftT(400, 151, "argumentos", {a:"middle", fs:13, c:FT_VERDE, b:true});
    o += c144(60, 252, 320, 74, HIS_CLARO.rojo, FT_ROJO, ["Contraargumento", "lo que diría quien piensa distinto"]);
    o += ftFlecha(384, 289, 416, 289, FT_TINTA, 2.5);
    o += c144(420, 252, 320, 74, HIS_CLARO.naranja, FT_NARANJA, ["Refutación", "«Es cierto que…, pero…»"]);
    o += c144(250, 350, 300, 62, HIS_CLARO.gris, FT_SUAVE, ["Conclusión", "retoma la tesis"]);
    return pie144(t144(o, "Cómo se arma un texto que quiere convencer"), "Reconocer la posición contraria y responderla hace más fuerte la propia."); }},
  {id:"len144-nota", mat:"lengua", t:"Partes de la nota formal", k:/produccion de textos complejos/, svg:() => {
    let o = `<rect x="40" y="58" width="440" height="370" rx="6" fill="#ffffff" stroke="${FT_SUAVE}" stroke-width="1.5"/>`;
    const L = [[90, "San Miguel de Tucumán, 15 de abril de 2027", "end", "Lugar y fecha"], [130, "Al señor encargado del kiosco", "start", "Destinatario"], [170, "De mi mayor consideración:", "start", "Saludo"], [214, "Me dirijo a usted para presentarme…", "start", "Cuerpo: quién soy,"], [244, "", "start", "qué pido y por qué"], [330, "Saludo a usted atentamente.", "start", "Despedida"], [400, "Firma y aclaración", "end", "Firma"]];
    L.forEach(([y, t, a, et]) => {
      if (t) o += ftT(a === "end" ? 460 : 62, y, t, {a, fs:14, it:/Me dirijo/.test(t)});
      o += ftT(530, y, et, {fs:14, b:!/qué pido/.test(et), c:FT_AZUL});
    });
    [232, 256, 280, 304].forEach(y => { o += NF.l(62, y, 450, y, "#c9d1cd", 2); });
    o += NF.l(320, 384, 460, 384, FT_SUAVE, 1);
    return pie144(t144(o, "Una nota formal tiene partes fijas"), "El registro formal muestra respeto por quien lee: se trata de usted y no se usan abreviaturas."); }},
  {id:"len144-compuesta", mat:"lengua", t:"La oración compuesta y los conectores", k:/oracion compuesta/, svg:() => {
    let o = c144(40, 64, 330, 50, HIS_CLARO.azul, FT_AZUL, ["Llovió toda la noche."], {fs:16}) + c144(430, 64, 330, 50, HIS_CLARO.verde, FT_VERDE, ["El río no creció."], {fs:16});
    o += ftFlecha(205, 118, 330, 146, FT_SUAVE, 1.5) + ftFlecha(595, 118, 470, 146, FT_SUAVE, 1.5);
    o += c144(120, 150, 560, 54, "#ffffff", FT_TINTA, ["Llovió toda la noche, pero el río no creció."], {fs:18, b:true});
    o += ftT(240, 226, "proposición 1", {a:"middle", fs:13, c:FT_AZUL, b:true}) + ftT(400, 226, "coordinante", {a:"middle", fs:13, c:FT_ROJO, b:true}) + ftT(560, 226, "proposición 2", {a:"middle", fs:13, c:FT_VERDE, b:true});
    [["Suma", "y, e, ni"], ["Oposición", "pero, sino, aunque"], ["Opción", "o, u"], ["Causa", "porque, ya que"], ["Consecuencia", "por eso, entonces"], ["Tiempo", "cuando, mientras"]].forEach(([t, d], i) => { const x = 30 + (i % 3) * 250, y = 254 + Math.floor(i / 3) * 76; o += c144(x, y, 236, 64, HIS_CLARO.naranja, FT_NARANJA, [t, d]); });
    return pie144(t144(o, "Dos acciones en una oración: ¿qué las une?"), "Cada conector marca una relación distinta entre las ideas: elegirlo bien cambia el sentido."); }},
  {id:"len144-tiempo", mat:"lengua", t:"El tiempo del relato: orden, salto atrás y elipsis", k:/^literatura$|el relato y la poesia/, svg:() => {
    let o = ftT(40, 76, "Historia: los hechos en el orden en que pasaron", {fs:15, b:true});
    o += NF.l(60, 140, 740, 140, FT_TINTA, 3);
    [[110, "el abuelo trabaja", "en la zafra"], [290, "último día de zafra:", "guarda el machete"], [470, "pasan los años", ""], [650, "cada mayo", "lo afila"]].forEach(([x, a, b], i) => { o += `<circle cx="${x}" cy="140" r="8" fill="${i === 2 ? "#ffffff" : FT_AZUL}" stroke="${FT_AZUL}" stroke-width="2"/>` + ftT(x, 170, a, {a:"middle", fs:13}) + (b ? ftT(x, 186, b, {a:"middle", fs:13}) : ""); });
    o += `<path d="M380 120 Q470 80 560 120" fill="none" stroke="${FT_NARANJA}" stroke-width="2.5" stroke-dasharray="6 5"/>` + ftT(470, 92, "elipsis: no se cuentan", {a:"middle", fs:13, c:FT_NARANJA, b:true});
    o += ftT(290, 116, "el relato empieza acá", {a:"middle", fs:13, c:FT_ROJO, b:true});
    o += c144(30, 230, 236, 120, HIS_CLARO.azul, FT_AZUL, ["Orden lineal", "se cuenta del principio", "al final, como pasó"]);
    o += c144(282, 230, 236, 120, HIS_CLARO.verde, FT_VERDE, ["Salto atrás", "el relato vuelve a un", "momento anterior", "(analepsis)"]);
    o += c144(534, 230, 236, 120, HIS_CLARO.naranja, FT_NARANJA, ["Elipsis", "se saltea un tiempo", "y el lector lo completa"]);
    return pie144(t144(o, "El orden de la historia y el orden del relato"), "Un microrrelato cuenta mucho con poco: lo que se calla también es parte del texto."); }},
  {id:"len144-cohesion", mat:"lengua", t:"Recursos de cohesión: pronombres, relativos, elipsis y conectores", k:/reflexion sobre la lengua|cohesion/, svg:() => {
    let o = c144(20, 62, 370, 150, HIS_CLARO.rojo, FT_ROJO, ["Con repeticiones", "Juan fue al ingenio. Juan vio la caña.", "La caña estaba quemada. Juan habló", "con el capataz. El capataz le dijo a", "Juan que la caña se quemó a la noche."], {fs:13, b1:1});
    o += ftFlecha(394, 137, 406, 137, FT_TINTA, 2.5);
    o += c144(410, 62, 370, 150, HIS_CLARO.verde, FT_VERDE, ["Con recursos de cohesión", "Juan fue al ingenio, donde vio la caña", "quemada. Habló con el capataz y este", "le explicó que el fuego había empezado", "a la noche. Por eso no hubo cosecha."], {fs:13, b1:1});
    [["Relativos", "donde, que, quien", "→ el ingenio"], ["Pronombres", "este, él, lo, le", "→ el capataz"], ["Elipsis", "(Juan) habló…", "el sujeto se omite"], ["Conectores", "por eso, sin embargo,", "además, entonces"]].forEach(([t, a, b], i) => { o += c144(20 + i * 192, 240, 180, 96, "#ffffff", FT_SUAVE, [t, a, b]); });
    o += c144(140, 360, 520, 48, HIS_CLARO.gris, FT_SUAVE, ["Coherencia: un tema, información que avanza y nada que se contradiga"], {fs:14});
    return pie144(t144(o, "El mismo texto, sin repetir"), "La cohesión une las oraciones; la coherencia hace que el texto tenga sentido como un todo."); }},
  {id:"len144-movimientos", mat:"lengua", t:"Movimientos de la literatura latinoamericana (línea de tiempo)", k:/latinoamericana/, svg:() => {
    const X = a => 50 + (a - 1880) * 6.6;
    let o = NF.l(40, 380, 770, 380, FT_TINTA, 2.5);
    [1880, 1900, 1920, 1940, 1960, 1980, 2000].forEach(a => { o += NF.l(X(a), 374, X(a), 386, FT_TINTA, 2) + ftT(X(a), 404, String(a), {a:"middle", fs:13, c:FT_SUAVE}); });
    const M = [[1888, 70, "Modernismo, 1888-1915", ["Rubén Darío"], HIS_CLARO.azul, FT_AZUL], [1920, 70, "Vanguardias, años 20", ["Huidobro, Vallejo, Girondo"], HIS_CLARO.violeta, FT_VIOLETA], [1920, 170, "Regionalismo, 1920-1940", ["Rivera, Gallegos"], HIS_CLARO.verde, FT_VERDE], [1960, 70, "Boom, años 60", ["Cortázar, García Márquez,", "Vargas Llosa, Fuentes", "realismo mágico"], HIS_CLARO.naranja, FT_NARANJA], [1980, 270, "Posboom, años 80", ["Isabel Allende, Skármeta"], HIS_CLARO.rojo, FT_ROJO]];
    M.forEach(([a, y, t, au, f, bo]) => {
      const w = 196, x = Math.min(X(a), 770 - w), h = 34 + au.length * 16;
      o += NF.l(X(a), y + h, X(a), 380, bo, 1.5) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}" stroke="${bo}" stroke-width="2"/>`;
      o += ftT(x + 10, y + 22, t, {fs:15, b:true, c:bo});
      au.forEach((l, i) => { o += ftT(x + 10, y + 40 + i * 16, l, {fs:13, it:/realismo/.test(l), c:/realismo/.test(l) ? bo : FT_TINTA}); });
    });
    return pie144(t144(o, "Algunos movimientos de la literatura latinoamericana"), "Las fechas son aproximadas: los movimientos se superponen y cada autor tiene su recorrido."); }},
  {id:"len144-informe", mat:"lengua", t:"Partes del informe y de la monografía, y cómo citar", k:/expositivos y academicos|informe|monografia/, svg:() => {
    let o = "";
    [["Portada", "título, autor, curso, fecha"], ["Índice", "partes y páginas"], ["Introducción", "tema, objetivo y organización"], ["Desarrollo", "subtítulos, explicaciones y citas"], ["Conclusión", "responde a la introducción"], ["Bibliografía", "todas las fuentes, en APA"]].forEach(([t, d], i) => { o += c144(30, 60 + i * 60, 330, 52, i % 2 ? "#ffffff" : HIS_CLARO.azul, FT_AZUL, [t, d], {fs:13, b1:1}); });
    o += c144(390, 60, 380, 112, HIS_CLARO.verde, FT_VERDE, ["Cita directa", "se copia entre comillas, con página:", "«La caña debe molerse en pocas", "horas» (Pérez, 2020, p. 14)."], {fs:13, b1:1});
    o += c144(390, 184, 380, 94, HIS_CLARO.naranja, FT_NARANJA, ["Cita indirecta", "se dice con otras palabras:", "Según Pérez (2020), la caña…"], {fs:13, b1:1});
    o += c144(390, 290, 380, 110, HIS_CLARO.gris, FT_SUAVE, ["En la bibliografía", "Pérez, A. (2020). La zafra en", "Tucumán. Editorial del Norte."], {fs:13, b1:1});
    return pie144(t144(o, "Cómo se organiza un informe y cómo se cita"), "Citar dice de dónde sale cada idea: es honestidad con quien lee y con quien escribió."); }},
  {id:"len144-debate", mat:"lengua", t:"Cómo se organiza un debate", k:/oralidad|debate/, svg:() => {
    let o = c144(290, 60, 220, 64, HIS_CLARO.gris, FT_SUAVE, ["Moderador", "da la palabra y controla el tiempo"], {fs:12, b1:1});
    o += c144(30, 150, 280, 90, HIS_CLARO.azul, FT_AZUL, ["Equipo A", "sostiene una tesis", "con argumentos y fuentes"]);
    o += c144(490, 150, 280, 90, HIS_CLARO.rojo, FT_ROJO, ["Equipo B", "sostiene la tesis contraria", "y refuta los argumentos"]);
    o += ftFlecha(330, 195, 470, 195, FT_TINTA, 2) + ftFlecha(470, 205, 330, 205, FT_TINTA, 2);
    [["1. Presentación", "cada equipo expone"], ["2. Réplica", "responde al otro"], ["3. Preguntas", "del público"], ["4. Cierre", "síntesis de cada equipo"]].forEach(([t, d], i) => { const x = 22 + i * 192; o += c144(x, 280, 176, 62, HIS_CLARO.naranja, FT_NARANJA, [t, d]); if (i < 3) o += ftFlecha(x + 178, 311, x + 190, 311, FT_TINTA, 2.5); });
    o += ftT(400, 380, "Público: toma notas con una grilla (claridad, fundamentos, respeto de los turnos)", {a:"middle", fs:14, c:FT_SUAVE});
    return pie144(t144(o, "Un debate tiene reglas: roles, turnos y tiempos"), "Debatir no es ganar a los gritos: es escuchar al otro y responderle con fundamentos."); }},
  {id:"len144-contexto", mat:"lengua", t:"Leer una obra en su contexto", k:/literatura argentina/, svg:() => {
    let o = c144(300, 196, 200, 80, HIS_CLARO.naranja, FT_NARANJA, ["La obra", "¿qué cuenta y cómo?"], {fs:15, b1:1});
    const C = [[40, 70, "Autor", "quién escribe y desde dónde", HIS_CLARO.azul, FT_AZUL], [520, 70, "Época", "qué pasaba en el país", HIS_CLARO.verde, FT_VERDE], [40, 320, "Tema", "memoria, identidad, familia, trabajo", HIS_CLARO.violeta, FT_VIOLETA], [520, 320, "Lector de hoy", "qué nos dice ahora", HIS_CLARO.rojo, FT_ROJO]];
    C.forEach(([x, y, t, d, f, b]) => { o += c144(x, y, 240, 80, f, b, [t, d], {fs:13, b1:1}) + ftFlecha(x + 120 + (x < 400 ? 60 : -60), y + (y < 200 ? 84 : -4), x < 400 ? 300 : 500, y < 200 ? 200 : 272, b, 2); });
    return pie144(t144(o, "Una obra se entiende mejor en su contexto"), "La literatura no copia la historia: la mira desde una voz, un lugar y un momento."); }},
  {id:"len144-titulares", mat:"lengua", t:"Un mismo hecho, dos titulares: subjetividad en los medios", k:/medios/, svg:() => {
    let o = c144(30, 66, 360, 120, "#ffffff", FT_TINTA, ["Medio A", "«Caos en el centro:", "manifestantes cortaron", "la avenida»"], {fs:16, b1:1});
    o += c144(410, 66, 360, 120, "#ffffff", FT_TINTA, ["Medio B", "«Docentes marcharon por", "la avenida para reclamar", "por sus salarios»"], {fs:16, b1:1});
    o += c144(30, 198, 360, 62, HIS_CLARO.rojo, FT_ROJO, ["«caos», «cortaron»", "el foco está en la molestia"], {fs:13, b1:1});
    o += c144(410, 198, 360, 62, HIS_CLARO.verde, FT_VERDE, ["«docentes», «reclamar»", "el foco está en quiénes y por qué"], {fs:13, b1:1});
    [["Palabras", "valorativas"], ["Verbos de decir", "denunció, admitió"], ["Fuentes", "a quién se cita"], ["Imagen", "qué foto se elige"]].forEach(([t, d], i) => { o += c144(30 + i * 188, 290, 176, 64, HIS_CLARO.azul, FT_AZUL, [t, d]); });
    o += ftT(400, 386, "Preguntas para leer cualquier nota: ¿quién habla?, ¿qué palabras elige?, ¿qué deja afuera?", {a:"middle", fs:14, c:FT_SUAVE});
    return pie144(t144(o, "Un mismo hecho, dos titulares"), "Ningún titular es neutro: elegir las palabras ya es una forma de mirar el hecho."); }}
];

/* En Lengua, las figuras de Lengua del tema (antes «Reflexión sobre la lengua» traía la reflexión de la luz) */
function figurasTemaV145(){
  const L = figurasTemaV144();
  try {
    if (len144()){
      const T = lenTema144();
      if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean);
      return L.filter(f => f.mat === "lengua");
    }
    return L.filter(f => !/^len144-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
/* Lengua no usa fórmulas */
function fxDelTemaV146(){
  const L = fxDelTemaV144();
  try { return len144() ? [] : L; } catch (e) { logSilencioso(e); return L; }
}
function initV144(){
  try {
    FIG144.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV144", e, "aviso"); }
}
