/* ============================================================
   Versión 94: más escenas, versión para completar y ficha para el curso
   - 12 escenas nuevas (32 en total): imanes, dilatación, fases de la Luna, estaciones, microscopio,
     ejercicio y pulso, Cabildo de 1810, Casa Histórica de 1816, elección del centro de estudiantes,
     reciclaje, ronda de lectura y relieve de Tucumán. Cada una con su contenido para los seis tipos.
   - Escenas agrupadas por área en el selector.
   - «Versión para completar»: esquema, mapa conceptual y línea de tiempo con espacios en blanco y banco
     de palabras; en la viñeta, la escena sin rótulos y los rótulos para ubicar.
   - «Otros personajes»: cambia la piel, la ropa y el pelo de las personas de la escena.
   - «Ficha para el curso» (Word o PDF): la imagen, la consigna y renglones para responder.
   ============================================================ */
let IX_PVAR = 0;
function ixPersona2(x, y, k, mira, pose, s){ return ixPersona2V93(x, y, k + IX_PVAR, mira, pose, s); }
function ixCorredor(x, y, k){
  const piel = IX_PIEL[(k + IX_PVAR) % 3], ropa = IX_BORDES[((k + IX_PVAR) * 3 + 1) % 8], pelo = ["#3b2a20", "#1d1d1d", "#7a4b2a"][(k + IX_PVAR) % 3];
  return `<g transform="translate(${x} ${y})"><path d="M-6 -60 l-30 30 l-6 28 M8 -60 l26 20 l26 -16" fill="none" stroke="#34495e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-18 -126 q-26 10 -30 40" fill="none" stroke="${piel}" stroke-width="10" stroke-linecap="round"/>
    <rect x="-24" y="-140" width="50" height="82" rx="20" fill="${ropa}" transform="rotate(8)"/>
    <path d="M24 -122 q26 -6 30 -34" fill="none" stroke="${piel}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="10" cy="-166" r="25" fill="${piel}"/><path d="M-15 -170 a25 25 0 0 1 50 0 q-6 -12 -25 -12 q-19 0 -25 12z" fill="${pelo}"/><circle cx="19" cy="-166" r="2.6" fill="#1d1d1d"/></g>`;
}
const ixCorazon = (x, y, s) => `<path d="M${x} ${y + 18 * s} c${-34 * s} ${-22 * s} ${-30 * s} ${-52 * s} ${-12 * s} ${-52 * s} c${8 * s} 0 ${12 * s} ${6 * s} ${12 * s} ${10 * s} c0 ${-4 * s} ${4 * s} ${-10 * s} ${12 * s} ${-10 * s} c${18 * s} 0 ${22 * s} ${30 * s} ${-12 * s} ${52 * s}z" fill="${IX_BORDES[7]}"/>`;
const ixCielo = (col) => `<rect width="800" height="396" fill="${col || "#1b2a4a"}"/>` + [[60, 40], [180, 90], [300, 30], [520, 60], [640, 120], [740, 40], [90, 300], [700, 320], [470, 340], [250, 330]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#ffffff" opacity="0.8"/>`).join("");
const ixRotOsc = (x, y, t, o) => ixRot(x, y, t, {c:"#ffffff", ...(o || {})}).replace('stroke="#ffffff"', 'stroke="#1b2a4a"');
const ixLuna = (x, y, r, fase) => { /* fase: 0 nueva, 1 creciente (derecha iluminada), 2 llena, 3 menguante */
  if (fase === 0) return `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a4766" stroke="#9aa5b8" stroke-width="1.5"/>`;
  if (fase === 2) return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3f0dc"/>`;
  const d = fase === 1 ? 1 : 0; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a4766"/><path d="M${x} ${y - r} A${r} ${r} 0 0 ${d} ${x} ${y + r}z" fill="#f3f0dc"/>`;
};

Object.assign(IX_ESCENAS, {
  imanes:{t:"Un imán que atrae clips", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = `<rect x="160" y="300" width="480" height="12" fill="#8a5a2b"/>` + ixEsc(300, 300, 0.9, IX_OBJ.iman(300, 300));
    const clip = (x, y, r) => `<g transform="rotate(${r || 0} ${x} ${y})"><path d="M${x - 5} ${y + 12} v-20 a5 5 0 0 1 10 0 v16 a3 3 0 0 1 -6 0 v-12" fill="none" stroke="#7d8790" stroke-width="2.5"/></g>`;
    o += clip(270, 160) + clip(330, 156, 12) + clip(282, 120, -20) + clip(318, 110, 8);
    o += `<rect x="460" y="282" width="90" height="12" rx="3" fill="#f2c14e"/><path d="M550 282 l14 6 -14 6z" fill="#e8c9a0"/><rect x="580" y="278" width="36" height="22" rx="4" fill="#ee7fac"/>`;
    o += ixPersona2(90, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N) o += ixNota(250, 120, 268, 178, "", 0, 0) + ixRot(230, 108, "atrae el hierro", {a:"end", fs:14, c:IX_NOTA}) + ixRot(266, 216, "N", {a:"middle", c:"#ffffff"}) + ixRot(334, 216, "S", {a:"middle", c:"#ffffff"}) + ixRot(540, 262, "no atrae madera ni goma", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  dilatacion:{t:"Cables de luz en verano y en invierno", lugar:"afuera", hablan:[300], dib:N => {
    let o = `<path d="M120 360 V90 M680 360 V90" stroke="#8a5a2b" stroke-width="10"/><path d="M100 96 h40 M660 96 h40" stroke="#8a5a2b" stroke-width="6"/>`;
    o += `<path d="M120 100 Q400 210 680 100" fill="none" stroke="${IX_TINTA}" stroke-width="3"/><path d="M120 100 Q400 150 680 100" fill="none" stroke="${IX_SUAVE}" stroke-width="2.5" stroke-dasharray="8 6"/>`;
    o += ixPersona2(300, G0, 1, 1, "senala") + ixEsc(620, 360, 0.8, IX_OBJ.termometro(620, 360));
    if (N) o += ixRot(430, 182, "verano: el cable se alarga y cuelga más", {fs:14, c:IX_NOTA}) + ixRot(400, 92, "invierno: se acorta", {a:"middle", fs:14}) + ixRot(650, 380, "35 °C", {fs:14});
    return o; }},
  fasesluna:{t:"El Sol, la Tierra y las fases de la Luna", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = ixCielo() + `<circle cx="70" cy="200" r="58" fill="#f2a600"/><path d="M140 170 L330 190 M140 230 L330 210" stroke="#f2d36b" stroke-width="2" stroke-dasharray="6 6"/>`;
    o += `<circle cx="470" cy="200" r="130" fill="none" stroke="#5f6f94" stroke-width="1.5" stroke-dasharray="5 6"/><circle cx="470" cy="200" r="36" fill="#2f6fb8"/><path d="M470 164 A36 36 0 0 0 470 236z" fill="#4f9b5a"/><path d="M470 164 A36 36 0 0 1 470 236z" fill="#13294b" opacity="0.55"/>`;
    const pos = [[340, 200, 0], [470, 70, 1], [600, 200, 2], [470, 330, 3]];
    pos.forEach(([x, y]) => { o += `<circle cx="${x}" cy="${y}" r="17" fill="#3a4766"/><path d="M${x} ${y - 17} A17 17 0 0 0 ${x} ${y + 17}z" fill="#f3f0dc"/>`; });
    if (N){ const nom = ["luna nueva", "cuarto creciente", "luna llena", "cuarto menguante"];
      o += ixRotOsc(340, 236, nom[0], {a:"middle", fs:14}) + ixRotOsc(496, 66, nom[1], {fs:14}) + ixRotOsc(600, 236, nom[2], {a:"middle", fs:14}) + ixRotOsc(496, 336, nom[3], {fs:14});
      o += ixRotOsc(70, 290, "Sol", {a:"middle", fs:15}) + ixRotOsc(470, 252, "Tierra", {a:"middle", fs:14});
      o += ixRotOsc(30, 372, "Así se ve desde la Tierra:", {fs:13, n:1}); nom.forEach((n, i) => { o += ixLuna(226 + i * 140, 366, 11, i) + ixRotOsc(242 + i * 140, 371, n, {fs:12, n:1}); }); }
    return o; }},
  estaciones:{t:"La Tierra alrededor del Sol: las estaciones", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = ixCielo() + `<ellipse cx="400" cy="200" rx="260" ry="120" fill="none" stroke="#5f6f94" stroke-width="1.5" stroke-dasharray="5 6"/><circle cx="400" cy="200" r="46" fill="#f2a600"/>`;
    const T = (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="#2f6fb8"/><path d="M${x - 22} ${y - 6} q22 -16 44 0" fill="#4f9b5a"/><path d="M${x - 10} ${y - 36} L${x + 10} ${y + 36}" stroke="#ffffff" stroke-width="2.5"/>`;
    o += T(140, 200) + T(400, 80) + T(660, 200) + T(400, 320);
    if (N) o += ixRotOsc(140, 256, "diciembre: verano en Tucumán", {a:"middle", fs:14}) + ixRotOsc(660, 256, "junio: invierno en Tucumán", {a:"middle", fs:14}) + ixRotOsc(440, 72, "marzo: otoño", {fs:14}) + ixRotOsc(440, 336, "septiembre: primavera", {fs:14}) + ixRotOsc(400, 30, "El eje de la Tierra está inclinado", {a:"middle", fs:14});
    return o; }},
  microscopio:{t:"Mirar células con el microscopio", lugar:"aula", pizarron:false, hablan:[150], dib:N => {
    let o = `<rect x="240" y="300" width="300" height="12" fill="#8a5a2b"/>`;
    o += `<path d="M330 300 h100 v-14 h-100z" fill="#2b2b2b"/><path d="M400 286 q20 -40 0 -110" fill="none" stroke="#2b2b2b" stroke-width="14"/><rect x="336" y="226" width="80" height="10" fill="#2b2b2b"/><g transform="rotate(-18 380 140)"><rect x="370" y="110" width="22" height="90" fill="#3d3d3d"/><rect x="366" y="100" width="30" height="14" fill="#2b2b2b"/></g><rect x="360" y="236" width="10" height="18" fill="#9aa5a0"/>`;
    o += ixPersona2(150, G0, 0, 1, "senala");
    o += `<circle cx="640" cy="160" r="96" fill="#fdf6e3" stroke="${IX_TINTA}" stroke-width="3"/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++){ const x = 568 + c * 40 - (r % 2) * 12, y = 96 + r * 34; o += `<rect x="${x}" y="${y}" width="38" height="30" fill="#f7e7b4" stroke="#c4a35a" stroke-width="2"/><circle cx="${x + 14}" cy="${y + 14}" r="5" fill="#9c6b3a"/>`; }
    o += `<circle cx="640" cy="160" r="96" fill="none" stroke="${IX_TINTA}" stroke-width="3"/><path d="M450 150 L544 150" stroke="${IX_SUAVE}" stroke-width="2" stroke-dasharray="6 6"/>`;
    if (N) o += ixRot(640, 282, "células de cebolla, 400 aumentos", {a:"middle", fs:14, c:IX_NOTA}) + ixNota(740, 86, 662, 112, "núcleo", 744, 82) + ixRot(420, 108, "ocular", {fs:14}) + ixRot(440, 236, "platina", {fs:14});
    return o; }},
  pulso:{t:"Correr y medir el pulso", lugar:"afuera", hablan:[300, 640], dib:N => {
    let o = `<path d="M0 340 H800" stroke="#c9b28f" stroke-width="22"/><path d="M0 340 H800" stroke="#ffffff" stroke-width="2" stroke-dasharray="20 18"/>` + ixCorredor(300, G0, 0) + ixPersona2(640, G0, 1, -1, "senala");
    o += ixCorazon(470, 120, 1.2) + `<circle cx="560" cy="160" r="20" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="3"/><path d="M560 146 v14 l9 6" stroke="${IX_TINTA}" stroke-width="2.5" fill="none"/><rect x="555" y="134" width="10" height="6" fill="${IX_TINTA}"/>`;
    if (N) o += ixRot(470, 70, "en reposo: unos 70 latidos por minuto", {a:"middle", fs:14}) + ixRot(470, 244, "corriendo: unos 150 por minuto", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(560, 200, "15 s × 4", {a:"middle", fs:13});
    return o; }},
  cabildo:{t:"El Cabildo de Buenos Aires, mayo de 1810", lugar:"afuera", sol:false, nubes:true, hablan:[140, 680], dib:N => {
    let o = `<rect width="800" height="360" fill="#d7dde3"/>` + IX_OBJ.nube(120, 70) + IX_OBJ.nube(660, 60);
    o += `<rect x="220" y="170" width="360" height="190" fill="#f6f1e4" stroke="#b9a58a" stroke-width="2"/><rect x="370" y="90" width="60" height="80" fill="#f6f1e4" stroke="#b9a58a" stroke-width="2"/><path d="M362 90 h76 l-38 -30z" fill="#b9573a"/><path d="M212 172 h376 l-20 -18 h-336z" fill="#b9573a"/><rect x="392" y="110" width="16" height="24" rx="8" fill="#5b6762"/>`;
    for (let i = 0; i < 6; i++){ const x = 236 + i * 58; o += `<path d="M${x} 360 v-60 a20 20 0 0 1 40 0 v60" fill="#d9cdb7"/><rect x="${x + 6}" y="194" width="28" height="36" fill="#b8c7d4" stroke="#b9a58a" stroke-width="1.5"/>`; }
    const paraguas = (x, col) => `<path d="M${x - 34} 196 a34 22 0 0 1 68 0z" fill="${col}"/><path d="M${x} 196 v38" stroke="#2b2b2b" stroke-width="3"/>`;
    o += ixPersona2(140, G0, 0, 1) + paraguas(150, "#2b2b2b") + ixPersona2(680, G0, 1, -1) + paraguas(670, "#5b2a2a") + ixPersona2(560, G0, 2, -1, "normal", 0.8) + paraguas(556, "#1f3d5a");
    if (N) o += ixRot(400, 384, "Cabildo de Buenos Aires", {a:"middle", fs:14}) + ixRot(400, 40, "22 al 25 de mayo de 1810: el pueblo quiere saber de qué se trata", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  casahistorica:{t:"La Casa Histórica de Tucumán, 1816", lugar:"afuera", hablan:[120, 700], dib:N => {
    let o = `<rect x="200" y="140" width="400" height="220" fill="#f8f5ec" stroke="#b9a58a" stroke-width="2"/><path d="M190 142 h420 l-16 -22 h-388z" fill="#b9573a"/>`;
    const col = x => `<path d="M${x} 360 ${Array.from({length:9}, (_, i) => `q${i % 2 ? 8 : -8} -10 0 -20`).join(" ")}" fill="none" stroke="#e6dcc4" stroke-width="16"/><path d="M${x} 360 ${Array.from({length:9}, (_, i) => `q${i % 2 ? 8 : -8} -10 0 -20`).join(" ")}" fill="none" stroke="#b9a58a" stroke-width="2"/>`;
    o += col(340) + col(460) + `<path d="M360 360 v-130 a40 40 0 0 1 80 0 v130z" fill="#7a4b2a"/><rect x="352" y="160" width="96" height="14" fill="#e6dcc4"/>`;
    o += `<rect x="236" y="220" width="56" height="70" fill="#7a4b2a"/><rect x="508" y="220" width="56" height="70" fill="#7a4b2a"/>`;
    o += `<path d="M640 360 V90" stroke="#7d7d7d" stroke-width="4"/><rect x="642" y="92" width="72" height="16" fill="#75aadb"/><rect x="642" y="108" width="72" height="16" fill="#ffffff"/><rect x="642" y="124" width="72" height="16" fill="#75aadb"/><circle cx="678" cy="116" r="5" fill="#f2a600"/>`;
    o += ixPersona2(120, G0, 0, 1, "senala") + ixPersona2(720, G0, 2, -1);
    if (N) o += ixRot(400, 100, "Casa Histórica, San Miguel de Tucumán", {a:"middle", fs:14}) + ixRot(400, 386, "9 de julio de 1816: Declaración de la Independencia", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  votacion:{t:"La elección del centro de estudiantes", lugar:"aula", hablan:[250, 640], dib:N => {
    let o = `<text x="400" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#f3f1e7">Elección del</text><text x="400" y="152" text-anchor="middle" font-size="18" font-weight="700" fill="#f3f1e7">centro de estudiantes</text>`;
    o += `<rect x="330" y="300" width="160" height="12" fill="#8a5a2b"/><path d="M350 312 v48 M470 312 v48" stroke="#8a5a2b" stroke-width="8"/><rect x="372" y="232" width="76" height="68" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2.5"/><rect x="392" y="238" width="36" height="5" fill="${IX_TINTA}"/><rect x="398" y="208" width="24" height="30" fill="#f6e8c3" stroke="#b9a58a" stroke-width="1.5"/>`;
    o += ixPersona2(250, G0, 0, 1, "empuja") + ixPersona2(640, G0, 1, -1);
    if (N) o += ixRot(470, 228, "urna", {fs:14, c:IX_NOTA}) + ixRot(400, 384, "Voto secreto: cada estudiante, un voto", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  reciclaje:{t:"Separar los residuos en la escuela", lugar:"afuera", hablan:[120, 700], dib:N => {
    let o = "";
    [["Papel y cartón", "#257de0", 300], ["Plásticos y latas", "#f2a600", 420], ["Orgánicos", "#008a17", 540]].forEach(([n, c, x]) => {
      o += `<path d="M${x - 44} 250 h88 l-8 110 h-72z" fill="${c}"/><rect x="${x - 50}" y="238" width="100" height="16" rx="4" fill="${c}"/><rect x="${x - 40}" y="284" width="80" height="44" rx="4" fill="#ffffff"/>`;
      o += ixTexto(x, 302, n, 11, 2, `text-anchor="middle" font-size="13" font-weight="700" fill="${IX_TINTA}"`, 15).svg;
    });
    o += `<path d="M190 210 h22 v-8 h10 v8 h0 v50 h-32z" fill="#cfe9f5" stroke="#5b6762" stroke-width="1.5" transform="rotate(-20 200 230)"/>`;
    o += ixPersona2(120, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixNota(230, 200, 400, 236, "", 0, 0) + ixRot(320, 196, "la botella va con los plásticos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(420, 386, "Reducir, reutilizar y reciclar", {a:"middle", fs:14});
    return o; }},
  lectura:{t:"Una ronda de lectura en el aula", lugar:"aula", hablan:[220, 600], dib:N => {
    let o = `<text x="400" y="140" text-anchor="middle" font-size="20" font-weight="700" fill="#f3f1e7">Ronda de lectura</text>`;
    o += ixPersona2(220, G0, 0, 1) + ixEsc(270, 250, 0.55, IX_OBJ.libro(270, 250)) + ixPersona2(470, G0, 1, -1, "normal", 0.85) + ixPersona2(600, G0, 2, -1, "normal", 0.85);
    if (N) o += ixRot(300, 300, "lee en voz alta", {fs:14, c:IX_NOTA}) + ixRot(535, 386, "escuchan y anticipan qué va a pasar", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  relieve:{t:"El relieve de Tucumán, de la llanura a la montaña", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<path d="M0 360 V300 C120 300 220 296 330 280 C420 260 470 200 540 140 C580 100 620 60 660 54 C700 60 740 110 800 150 V360z" fill="#b9a58a"/><path d="M640 64 l20 -10 l22 14 l-10 10 l-12 -8 l-12 6z" fill="#ffffff"/>`;
    o += `<path d="M430 230 C470 200 500 170 530 150 L560 160 C520 200 490 220 450 246z" fill="#2e8b57" opacity="0.8"/>`;
    for (let i = 0; i < 10; i++) o += `<path d="M${30 + i * 26} 300 v-28 M${30 + i * 26} 286 l-8 -8 M${30 + i * 26} 280 l8 -8" stroke="#6aa84f" stroke-width="3"/>`;
    if (N) o += ixRot(140, 260, "llanura: caña de azúcar", {a:"middle", fs:14}) + ixRot(360, 250, "pedemonte", {a:"middle", fs:14}) + ixRot(500, 222, "yungas", {a:"middle", fs:14}) + ixRot(636, 40, "Aconquija: más de 5.000 m", {a:"end", fs:14, c:IX_NOTA}) + ixRot(140, 330, "unos 400 m", {a:"middle", fs:13, c:IX_NOTA});
    return o; }}
});
/* Área de cada escena, para agruparlas en el selector */
const IX_ESC_AREA = {tiro:"Física", caida:"Física", mru:"Física", fuerzas:"Física", plano:"Física", hamaca:"Física", subeybaja:"Física", circuito:"Física", calor:"Física", estados:"Física", trueno:"Física", sombra:"Física", flotacion:"Física", montana:"Física", imanes:"Física", dilatacion:"Física", fasesluna:"Ciencias de la Tierra y el espacio", estaciones:"Ciencias de la Tierra y el espacio", aguaciclo:"Ciencias de la Tierra y el espacio", relieve:"Geografía", fotosintesis:"Biología", cadena:"Biología", microscopio:"Biología", pulso:"Educación Física", mezclas:"Química", escalera:"Matemática", empanadas:"Matemática", cabildo:"Historia", casahistorica:"Historia", votacion:"Formación Ética", reciclaje:"Tecnología y ambiente", lectura:"Lengua"};
Object.keys(IX_ESCENAS).forEach(k => { IX_ESC_NOM[k] = IX_ESCENAS[k].t; });

IX_TEMAS.push(
  {k:/iman|magnetismo|magnetic/, e:"imanes", d1:"El imán levanta los clips pero no el lápiz.", d2:"¿Será porque el lápiz pesa más?", sit:"En la clase prueban qué objetos atrae un imán: clips, un lápiz de madera y una goma.", q:"¿Qué tienen en común los objetos que el imán atrae?",
    esq:{forma:"comparacion", col1:"Los atrae", col2:"No los atrae", items:"Materiales | Hierro, acero, níquel | Madera, plástico, goma\nEjemplos | Clips, clavos | Lápiz, goma de borrar\nPor qué | Son magnéticos | No son magnéticos"}, mapa:"Imán | tiene | Dos polos\nPolos iguales | se | Repelen\nPolos distintos | se | Atraen\nImán | atrae | Hierro",
    pasos:"Acercar el imán a cada objeto\nAnotar si lo atrae\nClasificar los materiales\nSacar una conclusión", info:"2 | polos | Norte y sur.\n3 | metales | Hierro, níquel y cobalto son magnéticos.\n0 | atracción | Sobre madera, plástico y goma.", ideas:"Todo imán tiene polo norte y polo sur\nPolos iguales se repelen y distintos se atraen\nEl imán atrae al hierro, no a cualquier metal", pal:"imán, polo, magnético"},
  {k:/dilatacion|contraccion termica/, e:"dilatacion", d1:"En verano los cables cuelgan más.", d2:"¿Se estiran con el calor?", sit:"Un estudiante nota que en verano los cables de luz de su calle cuelgan más que en invierno.", q:"¿Por qué cambia el largo del cable con la temperatura?",
    esq:{forma:"causas", centro:"Dilatación", items:"Aumenta la temperatura\nLas partículas se mueven más", items2:"El material se alarga\nLos cables cuelgan más\nLas vías y puentes llevan juntas"}, mapa:"Calor | produce | Dilatación\nDilatación | aumenta el | Tamaño\nFrío | produce | Contracción",
    pasos:"Medir el largo en frío\nCalentar el material\nVolver a medir\nComparar", info:"35 | °C | Un día de verano en Tucumán.\n5 | °C | Una mañana de invierno.\n30 | °C | Diferencia de temperatura entre las dos.", ideas:"Con el calor los materiales se dilatan\nCon el frío se contraen\nPor eso las vías tienen juntas", pal:"dilatación, contracción, temperatura"},
  {k:/fases de la luna|fases lunares|\bluna\b|eclipse/, e:"fasesluna", d1:"", d2:"", sit:"Durante un mes, el curso dibuja cada noche cómo se ve la Luna desde el patio de su casa.", q:"¿Por qué la Luna parece cambiar de forma si siempre es redonda?",
    esq:{forma:"ciclo", centro:"Fases de la Luna", items:"Luna nueva\nCuarto creciente\nLuna llena\nCuarto menguante"}, mapa:"Luna | gira alrededor de la | Tierra\nLuna | refleja la luz del | Sol\nFases | dependen de la | Posición de la Luna",
    pasos:"Luna nueva\nCuarto creciente\nLuna llena\nCuarto menguante\nOtra vez luna nueva", info:"29 | días | Dura un ciclo completo de fases.\n4 | fases | Nueva, creciente, llena y menguante.\n1 | cara | La Luna siempre nos muestra la misma.", ideas:"La Luna no tiene luz propia\nLas fases dependen de la posición de la Luna\nUn ciclo dura unos 29 días", pal:"fase, luna llena, cuarto creciente"},
  {k:/estaciones|traslacion|inclinacion del eje/, e:"estaciones", d1:"", d2:"", sit:"En diciembre, en Tucumán hace calor y en Europa es invierno.", q:"¿Por qué es verano en un hemisferio e invierno en el otro al mismo tiempo?",
    esq:{forma:"ciclo", centro:"Las estaciones en Tucumán", items:"Verano (diciembre)\nOtoño (marzo)\nInvierno (junio)\nPrimavera (septiembre)"}, mapa:"Estaciones | se deben a la | Inclinación del eje\nTierra | gira alrededor del | Sol\nUna vuelta | dura | Un año",
    pasos:"La Tierra gira alrededor del Sol\nEl eje está inclinado\nCambia cómo llegan los rayos\nCambian las estaciones", info:"365 | días | Una vuelta al Sol.\n4 | estaciones | Verano, otoño, invierno y primavera.\n2 | hemisferios | Tienen estaciones opuestas.", ideas:"Las estaciones se deben a la inclinación del eje\nNo se deben a la distancia al Sol\nLos hemisferios tienen estaciones opuestas", pal:"traslación, eje, hemisferio"},
  {k:/microscopio|celulas?|tejidos?|niveles de organizacion/, e:"microscopio", d1:"¡Parecen ladrillos!", d2:"Cada ladrillo es una célula.", sit:"En el laboratorio, el curso mira con el microscopio la tela fina de una cebolla.", q:"¿Qué forma tienen las células de la cebolla? ¿Qué se ve adentro de cada una?",
    esq:{forma:"partes", centro:"Célula vegetal", items:"Pared celular: le da forma\nMembrana: controla lo que entra\nCitoplasma: donde ocurren las reacciones\nNúcleo: tiene la información\nCloroplastos: hacen la fotosíntesis"}, mapa:"Ser vivo | está formado por | Células\nCélula | tiene | Membrana\nCélula | tiene | Núcleo\nCélula vegetal | además tiene | Pared celular",
    pasos:"Preparar la muestra\nTeñir con lugol\nEnfocar con el menor aumento\nPasar al mayor aumento\nDibujar lo que se ve", info:"400 | aumentos | Con el objetivo grande.\n10 | aumentos | Tiene el ocular.\n1 | núcleo | Tiene cada célula de la cebolla.", ideas:"Todos los seres vivos están formados por células\nLa célula vegetal tiene pared celular\nEl microscopio aumenta la imagen", pal:"célula, núcleo, microscopio"},
  {k:/frecuencia cardiaca|pulso|capacidades condicionales|resistencia aerobica|actividad fisica/, e:"pulso", d1:"¡Siento el corazón en el cuello!", d2:"Contá los latidos durante 15 segundos.", sit:"En la clase de Educación Física, el curso mide el pulso antes y después de trotar 5 minutos.", q:"¿Por qué el corazón late más rápido cuando corremos?",
    esq:{forma:"causas", centro:"Correr", items:"Los músculos trabajan más\nNecesitan más oxígeno", items2:"El corazón late más rápido\nRespiramos más seguido\nTranspiramos"}, mapa:"Ejercicio | aumenta la | Frecuencia cardíaca\nFrecuencia cardíaca | se mide en | Latidos por minuto\nPulso | se toma en | Cuello o muñeca",
    pasos:"Tomar el pulso en reposo\nTrotar 5 minutos\nTomar el pulso 15 segundos\nMultiplicar por 4\nComparar", info:"70 | lpm | Pulso en reposo, aproximado.\n150 | lpm | Pulso al trotar.\n4 | veces | Se multiplica lo contado en 15 segundos.", ideas:"El pulso aumenta con el ejercicio\nSe cuenta 15 segundos y se multiplica por 4\nDespués del ejercicio, vuelve de a poco a la normalidad", pal:"pulso, frecuencia cardíaca, latidos"},
  {k:/revolucion de mayo|semana de mayo|\b1810\b|cabildo|primera junta/, e:"cabildo", d1:"¿Qué está pasando adentro del Cabildo?", d2:"Queremos saber de qué se trata.", sit:"25 de mayo de 1810. Mientras el Cabildo de Buenos Aires está reunido, en los corredores hay gente que quiere saber qué se trata.", q:"¿Por qué los vecinos querían saber qué se decidía en el Cabildo?",
    esq:{forma:"causas", centro:"Revolución de Mayo", items:"Napoleón ocupa España\nCae la Junta de Sevilla\nIdeas de autogobierno", items2:"Cabildo abierto del 22 de mayo\nPrimera Junta el 25 de mayo\nComienzo del camino a la independencia"}, mapa:"Revolución de Mayo | ocurrió en | 1810\nRevolución de Mayo | formó la | Primera Junta\nPrimera Junta | reemplazó al | Virrey",
    pasos:"Llegan noticias de España\nSe pide un cabildo abierto\n22 de mayo: cabildo abierto\n25 de mayo: Primera Junta", info:"1810 | año | De la Revolución de Mayo.\n9 | miembros | Tuvo la Primera Junta.\n25 | de mayo | Asume la Primera Junta.", ideas:"La crisis en España abrió la posibilidad de gobernarse\nEl 25 de mayo asumió la Primera Junta\nFue el comienzo del proceso de independencia", pal:"cabildo, Primera Junta, virrey"},
  {k:/independencia|congreso de tucuman|\b1816\b|9 de julio|casa historica/, e:"casahistorica", d1:"Acá se declaró la Independencia.", d2:"¿Por qué en Tucumán y no en Buenos Aires?", sit:"El curso visita la Casa Histórica de San Miguel de Tucumán y mira la fachada con sus columnas.", q:"¿Por qué el Congreso se reunió en Tucumán en 1816?",
    esq:{forma:"proceso", items:"Se reúne el Congreso en Tucumán\nDebaten los diputados de las provincias\n9 de julio: Declaración de la Independencia\nSe busca una forma de gobierno"}, mapa:"Congreso de Tucumán | declaró la | Independencia\nIndependencia | fue el | 9 de julio de 1816\nCongreso de Tucumán | reunió | Diputados de las provincias",
    pasos:"Marzo de 1816: se abre el Congreso\nDebates en la casa de Bazán\n9 de julio: Declaración\nSe difunde a las provincias", info:"1816 | año | De la Declaración de la Independencia.\n9 | de julio | Día de la Declaración.\n29 | diputados | Firmaron el acta.", ideas:"El 9 de julio de 1816 se declaró la Independencia\nEl Congreso se reunió en Tucumán\nParticiparon diputados de distintas provincias", pal:"congreso, independencia, diputados"},
  {k:/democracia|eleccion|voto|centro de estudiantes|participacion ciudadana|ciudadania/, e:"votacion", d1:"¿Por qué el voto es secreto?", d2:"Para que nadie te presione.", sit:"La escuela elige el centro de estudiantes. Cada estudiante pone su sobre en la urna.", q:"¿Qué tiene que pasar para que una elección sea justa?",
    esq:{forma:"partes", centro:"Una elección justa", items:"Voto secreto: nadie sabe a quién votaste\nVoto universal: votan todos\nVoto igual: cada voto vale lo mismo\nResultado público: se cuentan los votos a la vista"}, mapa:"Democracia | se basa en la | Participación\nParticipación | se expresa con el | Voto\nVoto | es | Secreto y universal",
    pasos:"Presentar las listas\nHacer campaña\nVotar en secreto\nContar los votos\nAsume la lista ganadora", info:"1 | voto | Tiene cada estudiante.\n16 | años | Desde esa edad se puede votar en la Argentina.\n2 | listas | Se presentaron en el ejemplo.", ideas:"En una democracia, todos participan\nEl voto es secreto, universal y obligatorio\nLas decisiones se toman por mayoría y se respeta a la minoría", pal:"democracia, voto, participación"},
  {k:/residuos|reciclaje|reciclar|basura|contaminacion|cuidado del ambiente|medio ambiente/, e:"reciclaje", d1:"¿Dónde va la botella?", d2:"Con los plásticos.", sit:"La escuela pone tres cestos para separar residuos en el patio.", q:"¿Para qué sirve separar los residuos? ¿Qué podemos hacer para generar menos?",
    esq:{forma:"proceso", items:"Separar en la escuela\nRecolección diferenciada\nPlanta de reciclaje\nNuevo producto"}, mapa:"Residuos | se pueden | Reducir\nResiduos | se pueden | Reutilizar\nResiduos | se pueden | Reciclar\nReciclar | ahorra | Materia prima",
    pasos:"Reducir lo que compramos\nReutilizar lo que se puede\nSeparar en origen\nReciclar", info:"3 | erres | Reducir, reutilizar y reciclar.\n3 | cestos | Papel, plásticos y orgánicos.\n50 | % | Aproximado de los residuos de una casa que son orgánicos.", ideas:"Separar en origen facilita el reciclaje\nLo mejor es generar menos residuos\nLos orgánicos se pueden compostar", pal:"reciclaje, residuos, compost"},
  {k:/lectura|cuento|literatura|narrativa|poesia|novela/, e:"lectura", d1:"¿Y qué pasó con el lobizón?", d2:"Esperá, falta el final.", sit:"En la clase de Lengua, una estudiante lee en voz alta un cuento de terror mientras el resto escucha.", q:"¿Qué recursos usa el autor para generar suspenso?",
    esq:{forma:"proceso", items:"Situación inicial\nConflicto\nAcciones\nClímax\nDesenlace"}, mapa:"Cuento | tiene | Narrador\nCuento | tiene | Personajes\nCuento | tiene | Estructura\nEstructura | incluye | Inicio, nudo y desenlace",
    pasos:"Anticipar por el título\nLeer en voz alta\nDetenerse en el suspenso\nConversar sobre el final", info:"3 | partes | Inicio, nudo y desenlace.\n1 | narrador | Cuenta la historia.\n2 | tipos | Narrador protagonista o testigo.", ideas:"El cuento tiene inicio, nudo y desenlace\nEl narrador cuenta la historia\nEl suspenso se construye con lo que no se dice", pal:"narrador, conflicto, desenlace"},
  {k:/relieve|geografia de tucuman|ambientes de tucuman|llanura|aconquija/, e:"relieve", d1:"", d2:"", sit:"Viajando desde la llanura del este hasta Tafí del Valle, el paisaje cambia: cañaverales, yungas y montañas.", q:"¿Por qué cambian la vegetación y el clima a medida que subimos?",
    esq:{forma:"proceso", items:"Llanura: cultivos de caña\nPedemonte: ciudades y citrus\nYungas: selva de montaña\nCumbres: frío y pastizales"}, mapa:"Tucumán | tiene | Llanura\nTucumán | tiene | Montañas\nMontañas | tienen | Yungas\nAltura | cambia el | Clima",
    pasos:"Llanura oriental\nPedemonte\nYungas\nValles\nAltas cumbres", info:"5.000 | m | Altura aproximada del Aconquija.\n400 | m | Altura aproximada de la llanura.\n4 | ambientes | Llanura, pedemonte, yungas y cumbres.", ideas:"Tucumán tiene llanura y montañas\nCon la altura baja la temperatura\nLas yungas están en las laderas húmedas", pal:"relieve, yungas, llanura"}
);

/* ---------- Versión para completar ---------- */
const IX_BLANCO = "______________";
function ixRotulos(svg){
  const out = []; String(svg).replace(/<text[^>]*paint-order="stroke"[^>]*>([^<]*)<\/text>/g, (m, t) => { const x = t.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim(); if (x && x.length <= 40 && !out.includes(x)) out.push(x); return m; });
  return out;
}
function ixConBanco(R, palabras, titulo){
  if (!palabras.length) return R;
  const P = [...palabras].sort((a, b) => a.localeCompare(b, "es"));
  const L = wrapWords(P.join("   ·   "), 80, 4), alto = 42 + L.length * 22, H = R.h + alto + 10;
  const cuerpo = R.svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  let o = cuerpo + `<rect x="20" y="${R.h + 4}" width="${R.w - 40}" height="${alto}" rx="12" fill="#fdf8e8" stroke="#e3d2a2" stroke-width="1.5"/><text x="40" y="${R.h + 30}" font-size="16" font-weight="700" fill="${IX_TINTA}">${ixE(titulo || "Banco de palabras")}</text>`;
  L.forEach((l, i) => { o += `<text x="40" y="${R.h + 56 + i * 22}" font-size="16" fill="${IX_TINTA}">${ixE(l)}</text>`; });
  return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${R.w} ${H}" font-family="Arial, Helvetica, sans-serif"><rect width="${R.w}" height="${H}" fill="#ffffff"/>${o}</svg>`, w:R.w, h:H, banco:P};
}
function ixParaCompletarV98(S){
  const banco = [];
  const tapa = (txt, i) => { if (i % 2 === 0 || !txt) return txt; banco.push(txt); return IX_BLANCO; };
  if (S.tipo === "esquema"){
    if (S.forma === "comparacion") return {S2:{...S, items:ixLineas(S.items).map((l, i) => { const p = l.split(/\s*[|;]\s*/); if (i % 2) { banco.push(p[1] || ""); p[1] = IX_BLANCO; } else { banco.push(p[2] || ""); p[2] = IX_BLANCO; } return p.join(" | "); }).join("\n")}, banco:banco.filter(Boolean)};
    const it = ixLineas(S.items).map((l, i) => { const [a, ...r] = l.split(/:\s+/); return r.length && S.forma === "partes" ? `${tapa(a, i)}: ${r.join(": ")}` : tapa(l, i); });
    const it2 = ixLineas(S.items2).map((l, i) => tapa(l, i + 1));
    return {S2:{...S, items:it.join("\n"), items2:it2.join("\n")}, banco};
  }
  if (S.tipo === "mapa"){
    const P = ixProposiciones(S.items, S.centro), cambio = new Map(); let n = 0;
    P.forEach((p, i) => { const k = norm(p.b); if (i % 2 === 1 && !cambio.has(k) && norm(p.b) !== norm(P[0].a)){ banco.push(p.b); cambio.set(k, `${IX_BLANCO.slice(0, 10)} (${++n})`); } });
    const tr = x => cambio.get(norm(x)) || x;
    const L = P.map(p => `${tr(p.a)} | ${p.c} | ${tr(p.b)}`);
    return {S2:{...S, items:L.join("\n")}, banco};
  }
  if (S.tipo === "linea"){
    const L = ixLineas(S.items).map((l, i) => { if (S.modo === "tiempo"){ const p = l.split(/\s*\|\s*/); if (i % 2 && p[1]){ banco.push(p.slice(1).join(" ")); return `${p[0]} | ${IX_BLANCO}`; } return l; } return tapa(l, i); });
    return {S2:{...S, items:L.join("\n")}, banco};
  }
  return {S2:S, banco};
}
const IX_COMPLETABLE = ["esquema", "mapa", "linea", "ilustracion"];
function ixArmarV98(S){
  IX_PVAR = +S.var || 0;
  if (!S.completar || !IX_COMPLETABLE.includes(S.tipo)) return ixArmarV93(S);
  if (S.tipo === "ilustracion"){
    if (!S.escena || !IX_ESCENAS[S.escena]) return ixArmarV93(S);
    const con = ixArmarV93({...S, notas:true}), rot = ixRotulos(con.svg).filter(r => r.split(" ").length <= 5);
    return ixConBanco(ixArmarV93({...S, notas:false}), rot, "Rótulos para ubicar en el dibujo");
  }
  const {S2, banco} = ixParaCompletar(S);
  return ixConBanco(ixArmarV93(S2), banco.filter(Boolean), "Banco de palabras");
}

/* ---------- Editor: selector por área, completar, personajes y ficha ---------- */
function ixCamposV94(S){
  let h = ixCamposV93(S);
  if (S.tipo === "ilustracion"){
    const grupos = {}; Object.keys(IX_ESCENAS).forEach(k => { const a = IX_ESC_AREA[k] || "Otras"; (grupos[a] = grupos[a] || []).push(k); });
    const sel = `<select id="ixf-escena"><option value=""${!S.escena ? " selected" : ""}>Armarla yo (lugar, personas y objetos)</option>${Object.entries(grupos).map(([a, ks]) => `<optgroup label="${esc(a)}">${ks.map(k => `<option value="${k}"${S.escena === k ? " selected" : ""}>${esc(IX_ESCENAS[k].t)}</option>`).join("")}</optgroup>`).join("")}</select>`;
    h = h.replace(/<select id="ixf-escena">[\s\S]*?<\/select>/, sel);
    if (S.escena) h = h.replace(/(<label class="cond-check"><input type="checkbox" id="ixf-notas")/, `<button type="button" class="btn btn-sm ix-var" data-ixvar="1">Otros personajes</button> $1`);
  }
  const comp = IX_COMPLETABLE.includes(S.tipo) && (S.tipo !== "ilustracion" || S.escena) ? `<label class="cond-check"><input type="checkbox" id="ixf-completar"${S.completar ? " checked" : ""}> Versión para completar: ${S.tipo === "ilustracion" ? "sin rótulos y con los rótulos para ubicar" : "con espacios en blanco y banco de palabras"}</label>` : "";
  return h + comp;
}
function ixDesdeFormV94(){
  const S = ixDesdeFormV93(); const c = $("ixf-completar"); if (c) S.completar = c.checked;
  S.var = +(IX.spec && IX.spec.var) || 0;
  return S;
}
function ixRenderV96(){
  ixRenderV93();
  const f = document.querySelector("#ixf-panel .cgx-foot");
  if (f && !f.querySelector("[data-ixficha]")) f.insertAdjacentHTML("beforeend", `<button type="button" class="btn" data-ixficha="docx">Ficha para el curso (Word)</button><button type="button" class="btn" data-ixficha="pdf">Ficha (PDF)</button>`);
}
function ixConsigna(S, R){
  const sit = [S.situacion, S.pregunta].filter(Boolean).join(" ");
  if (S.completar){
    if (S.tipo === "ilustracion") return `Observá el dibujo. Ubicá en él los rótulos del recuadro y después respondé. ${sit}`.trim();
    return `Completá los espacios en blanco con las palabras del banco.${S.tipo === "mapa" ? " Después agregá una relación más con un conector." : ""}`;
  }
  if (S.tipo === "ilustracion") return sit || "Observá el dibujo y contá qué está pasando.";
  if (S.tipo === "esquema") return "Observá el esquema y explicá con tus palabras qué representa cada parte.";
  if (S.tipo === "mapa") return "Leé el mapa conceptual y escribí tres oraciones con las relaciones que muestra.";
  if (S.tipo === "linea") return S.modo === "tiempo" ? "Observá la línea de tiempo y ordená los hechos explicando qué relación hay entre ellos." : "Explicá con tus palabras cada paso de la secuencia.";
  if (S.tipo === "infografia") return "Leé la infografía y elegí el dato que más te llamó la atención. ¿Por qué?";
  return "Copiá la lámina en tu carpeta y agregá un ejemplo para cada idea.";
}
function init107(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.closest("[data-ixvar]")){ IX.spec = {...ixDesdeForm(), var:((+(IX.spec && IX.spec.var) || 0) + 1) % 9}; ixPrevia(); return; }
      const f = t.closest("[data-ixficha]"); if (f) ixFicha(f.dataset.ixficha);
    });
  } catch (err) { registrarError("init107", err, "aviso"); }
}
CT_RUTAS.push({id:"ficha-imagen", t:"Ficha con una imagen para completar", d:"Viñeta, esquema, mapa o línea de tiempo con banco de palabras, en Word o PDF.", a:() => abrirImagenLapacho("mapa"), p:[[/para completar|banco de palabras|completar los rotulos|ficha con (una )?imagen|actividad con (una )?imagen/, 6]]});

/* ============================================================
   Versión 95: 42 escenas, clave para el docente y cuadernillo de fichas
   - 10 escenas nuevas: combustión, reacción química (globo), respiración, inmigración (1880-1914),
     ingenio azucarero, objetos del aula en inglés, encuesta del curso (estadística), cancha
     (perímetro y área), paneles solares y una esquina con semáforo (educación vial).
   - Ficha con «clave para el docente»: la imagen completa (con rótulos o sin espacios en blanco)
     en una hoja aparte.
   - «Cuadernillo de fichas»: todas las imágenes de la planificación en un solo Word o PDF, una ficha
     por imagen, con su consigna (los gráficos traen sus preguntas de lectura) y la clave al final.
   ============================================================ */
Object.assign(IX_ESCENAS, {
  combustion:{t:"Dos velas: una al aire y otra tapada", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = `<rect x="200" y="300" width="400" height="12" fill="#8a5a2b"/>`;
    const vela = (x, llama) => `<rect x="${x - 14}" y="230" width="28" height="70" rx="3" fill="#fdf3dc" stroke="#c9b28f" stroke-width="2"/><path d="M${x} 230 v-10" stroke="${IX_TINTA}" stroke-width="2"/>` + (llama ? `<path d="M${x} 178 q14 18 8 32 q-8 10 -16 0 q-6 -14 8 -32z" fill="#f2a600"/><path d="M${x} 196 q6 8 3 14 q-3 4 -6 0 q-3 -6 3 -14z" fill="#f47230"/>` : `<path d="M${x} 216 q-6 -10 2 -18 q6 -8 -2 -16" fill="none" stroke="#9fb0a8" stroke-width="2.5"/>`);
    o += vela(300, true) + vela(500, false) + `<path d="M450 300 v-110 a50 26 0 0 1 100 0 v110" fill="#dff1fb" fill-opacity="0.45" stroke="#7fa7bf" stroke-width="3"/>`;
    o += ixPersona2(90, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N) o += ixRot(300, 160, "combustible + oxígeno + calor", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(500, 150, "sin oxígeno se apaga", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(300, 336, "arde", {a:"middle", fs:14}) + ixRot(500, 336, "tapada con un frasco", {a:"middle", fs:14});
    return o; }},
  reaccion:{t:"Vinagre y bicarbonato inflan un globo", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = `<rect x="230" y="300" width="340" height="12" fill="#8a5a2b"/>`;
    o += `<path d="M370 300 v-100 q0 -20 18 -30 v-30 h24 v30 q18 10 18 30 v100z" fill="#e6f4fb" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M374 300 v-70 h52 v70z" fill="#f7efd3"/>`;
    for (let i = 0; i < 7; i++) o += `<circle cx="${384 + (i * 17) % 40}" cy="${290 - (i * 11) % 56}" r="${3 + i % 3}" fill="none" stroke="#9fb0a8" stroke-width="1.5"/>`;
    o += `<ellipse cx="400" cy="104" rx="46" ry="56" fill="${IX_BORDES[4]}"/><path d="M392 156 h16 l-4 12 h-8z" fill="${IX_BORDES[4]}"/>`;
    o += ixPersona2(110, G0, 2, 1, "senala") + ixPersona2(700, G0, 0, -1);
    if (N) o += ixRot(460, 100, "se forma un gas: dióxido de carbono", {fs:14, c:IX_NOTA}) + ixRot(440, 266, "vinagre + bicarbonato", {fs:14}) + ixRot(400, 386, "reactivos → productos", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  respiracion:{t:"Respirar: el aire entra y sale de los pulmones", lugar:"afuera", sol:false, hablan:[], dib:N => {
    const piel = IX_PIEL[IX_PVAR % 3];
    let o = `<path d="M330 360 v-150 q0 -40 70 -40 q70 0 70 40 v150z" fill="${IX_BORDES[(IX_PVAR * 3 + 1) % 8]}" opacity="0.35"/><rect x="384" y="130" width="32" height="40" fill="${piel}"/><circle cx="400" cy="100" r="40" fill="${piel}"/>`;
    o += `<path d="M400 160 v60 M400 220 l-24 18 M400 220 l24 18" stroke="#c45f6a" stroke-width="7" stroke-linecap="round"/><path d="M372 230 q-38 6 -36 60 q4 40 30 40 q16 -6 16 -40 z" fill="#f4a3b4" stroke="#c45f6a" stroke-width="2"/><path d="M428 230 q38 6 36 60 q-4 40 -30 40 q-16 -6 -16 -40 z" fill="#f4a3b4" stroke="#c45f6a" stroke-width="2"/><path d="M336 336 q64 -24 128 0" fill="none" stroke="#8a5a2b" stroke-width="4"/>`;
    if (N) o += ixNota(250, 96, 368, 106, "entra oxígeno", 240, 92, "end") + ixNota(436, 110, 560, 80, "sale dióxido de carbono", 566, 82) + ixRot(300, 290, "pulmones", {a:"end", fs:14}) + ixRot(480, 350, "diafragma", {fs:14}) + ixRot(408, 190, "tráquea", {fs:14});
    return o; }},
  inmigracion:{t:"Inmigrantes llegan al puerto (1880-1914)", lugar:"afuera", hablan:[470, 640], dib:N => {
    let o = `<rect x="0" y="250" width="380" height="110" fill="#7fb8d9"/><path d="M40 250 h300 l-30 50 h-240z" fill="#3c3c3c"/><rect x="80" y="196" width="200" height="54" fill="#f6f1e4"/><rect x="120" y="150" width="26" height="46" fill="#b9573a"/><rect x="190" y="150" width="26" height="46" fill="#b9573a"/><path d="M128 150 q-6 -24 10 -34 M198 150 q-6 -24 10 -34" fill="none" stroke="#9fb0a8" stroke-width="5"/>`;
    for (let i = 0; i < 5; i++) o += `<circle cx="${100 + i * 36}" cy="222" r="7" fill="#7fb8d9" stroke="#5b6762" stroke-width="1.5"/>`;
    o += `<rect x="380" y="300" width="420" height="60" fill="#b9a58a"/>`;
    const valija = (x, c) => `<rect x="${x - 18}" y="330" width="36" height="28" rx="3" fill="${c}"/><path d="M${x - 6} 330 v-6 h12 v6" fill="none" stroke="#3b2a20" stroke-width="2.5"/>`;
    o += ixPersona2(470, G0, 0, 1) + ixPersona2(640, G0, 1, -1) + ixPersona2(560, G0, 2, 1, "normal", 0.6) + valija(510, "#7a4b2a") + valija(690, "#3d5a80");
    if (N) o += ixRot(190, 110, "Europa → Argentina", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(590, 120, "Entre 1880 y 1914 llegaron millones de inmigrantes", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(590, 388, "puerto de Buenos Aires", {a:"middle", fs:14});
    return o; }},
  ingenio:{t:"Un ingenio azucarero en la zafra", lugar:"afuera", hablan:[650], dib:N => {
    let o = `<rect x="320" y="200" width="240" height="160" fill="#c9b28f" stroke="#8a5a2b" stroke-width="2"/><path d="M310 202 h260 l-30 -34 h-200z" fill="#8a5a2b"/><rect x="500" y="70" width="34" height="130" fill="#a2593d"/><path d="M516 70 q-20 -24 6 -40 q30 -14 18 -30" fill="none" stroke="#9fb0a8" stroke-width="10" stroke-linecap="round"/>`;
    for (let i = 0; i < 4; i++) o += `<rect x="${340 + i * 52}" y="230" width="30" height="40" fill="#dcecfb" stroke="#8a5a2b" stroke-width="1.5"/>`;
    for (let i = 0; i < 12; i++) o += `<path d="M${20 + i * 22} 360 q4 -60 -4 -110 M${20 + i * 22} 300 l14 -14 M${20 + i * 22} 280 l-14 -14" stroke="#6aa84f" stroke-width="4" fill="none"/>`;
    o += `<rect x="190" y="300" width="110" height="40" fill="#8a5a2b"/><path d="M196 300 l8 -26 l10 26 l10 -30 l10 30 l10 -24 l10 24 l12 -28 l10 28" stroke="#6aa84f" stroke-width="5" fill="none"/><circle cx="210" cy="346" r="12" fill="#2b2b2b"/><circle cx="282" cy="346" r="12" fill="#2b2b2b"/>`;
    o += ixPersona2(650, G0, 2, -1, "senala");
    if (N) o += ixRot(140, 236, "cañaveral", {a:"middle", fs:14}) + ixRot(245, 290, "caña cortada", {a:"middle", fs:14}) + ixRot(488, 150, "ingenio: la caña se muele y se hace azúcar", {a:"end", fs:14, c:IX_NOTA}) + ixRot(400, 386, "zafra: de mayo a noviembre", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  ingles:{t:"Objetos del aula en inglés", lugar:"aula", hablan:[110, 700], dib:N => {
    let o = `<text x="400" y="140" text-anchor="middle" font-size="22" font-weight="700" fill="#f3f1e7">What's this?</text>`;
    o += `<rect x="300" y="290" width="220" height="12" fill="#8a5a2b"/><path d="M316 302 v58 M504 302 v58" stroke="#8a5a2b" stroke-width="8"/>`;
    o += ixEsc(360, 290, 0.5, IX_OBJ.libro(360, 290)) + `<rect x="410" y="276" width="70" height="8" rx="3" fill="#f2c14e"/><path d="M480 276 l12 4 -12 4z" fill="#e8c9a0"/>`;
    o += `<path d="M570 360 v-70 h50 v-60 h8 v130 M570 290 h58" stroke="#8a5a2b" stroke-width="6" fill="none"/><rect x="220" y="300" width="56" height="60" rx="10" fill="${IX_BORDES[0]}"/><path d="M232 300 q16 -24 32 0" fill="none" stroke="${IX_BORDES[0]}" stroke-width="6"/>`;
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(360, 262, "a book", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(450, 262, "a pencil", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(410, 330, "a desk", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(600, 220, "a chair", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(248, 386, "a bag", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(400, 50, "the board", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  encuesta:{t:"Una encuesta del curso: deportes preferidos", lugar:"aula", hablan:[120, 700], dib:N => {
    let o = "";
    [["Fútbol", 12], ["Vóley", 7], ["Básquet", 5], ["Handball", 4]].forEach(([d, n], i) => { const x = 290 + i * 62, h = n * 9; o += `<rect x="${x}" y="${206 - h}" width="40" height="${h}" fill="${["#f6d86b", "#9ed0ee", "#f4a3b4", "#b6e3a8"][i]}"/><text x="${x + 20}" y="218" text-anchor="middle" font-size="12" fill="#f3f1e7">${d}</text><text x="${x + 20}" y="${200 - h}" text-anchor="middle" font-size="13" font-weight="700" fill="#f3f1e7">${n}</text>`; });
    o += ixPersona2(120, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(400, 252, "Moda: fútbol (12 votos)", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 280, "Total: 28 estudiantes", {a:"middle", fs:14});
    return o; }},
  cancha:{t:"La cancha de la escuela vista desde arriba", lugar:"afuera", sol:false, hablan:[90], dib:N => {
    let o = `<rect x="220" y="110" width="400" height="200" fill="#5aa35a" stroke="#ffffff" stroke-width="4"/><path d="M420 110 v200" stroke="#ffffff" stroke-width="3"/><circle cx="420" cy="210" r="36" fill="none" stroke="#ffffff" stroke-width="3"/><rect x="220" y="170" width="40" height="80" fill="none" stroke="#ffffff" stroke-width="3"/><rect x="580" y="170" width="40" height="80" fill="none" stroke="#ffffff" stroke-width="3"/>`;
    o += `<path d="M220 330 H620 M220 322 v16 M620 322 v16" stroke="${IX_TINTA}" stroke-width="2"/><text x="420" y="354" text-anchor="middle" font-size="16" font-weight="700" fill="${IX_TINTA}">40 m</text><path d="M640 110 V310 M632 110 h16 M632 310 h16" stroke="${IX_TINTA}" stroke-width="2"/><text x="652" y="216" font-size="16" font-weight="700" fill="${IX_TINTA}">20 m</text>`;
    o += ixPersona2(90, G0, 1, 1, "senala");
    if (N) o += `<rect x="206" y="96" width="428" height="228" fill="none" stroke="${IX_NOTA}" stroke-width="3" stroke-dasharray="10 6"/>` + ixRot(420, 80, "perímetro: 40 + 20 + 40 + 20 = 120 m", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(420, 180, "área: 40 × 20 = 800 m²", {a:"middle", fs:14, c:"#ffffff"}).replace('stroke="#ffffff"', 'stroke="#2f6f2f"');
    return o; }},
  solar:{t:"Paneles solares en el techo de una casa", lugar:"afuera", hablan:[110], dib:N => {
    let o = `<rect x="340" y="220" width="260" height="140" fill="#fdf3dc" stroke="${IX_TINTA}" stroke-width="2"/><path d="M320 222 l150 -90 l150 90z" fill="#b9573a"/><g transform="rotate(-31 440 170)"><rect x="380" y="160" width="130" height="34" fill="#1f3d5a" stroke="#9aa5b8" stroke-width="2"/><path d="M412 160 v34 M444 160 v34 M476 160 v34" stroke="#9aa5b8" stroke-width="1.5"/></g>`;
    o += `<rect x="452" y="300" width="40" height="60" fill="#7a4b2a"/><rect x="370" y="260" width="50" height="40" fill="#dcecfb" stroke="${IX_TINTA}" stroke-width="2"/>` + ixEsc(395, 300, 0.35, IX_OBJ.foco(395, 300));
    o += ixPersona2(110, G0, 0, 1, "senala");
    if (N) o += `<path d="M690 80 L500 150" stroke="#f2a600" stroke-width="3" stroke-dasharray="10 6"/>` + ixRot(600, 140, "luz del sol", {fs:14}) + ixRot(470, 120, "panel: energía solar → eléctrica", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(470, 388, "energía renovable: no se agota", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  vial:{t:"Cruzar la calle en la esquina", lugar:"afuera", hablan:[360], dib:N => {
    let o = `<rect x="0" y="300" width="800" height="60" fill="#9aa5a0"/>`;
    for (let i = 0; i < 7; i++) o += `<rect x="${300 + i * 26}" y="300" width="14" height="60" fill="#ffffff"/>`;
    o += `<path d="M640 300 V140" stroke="#5b6762" stroke-width="8"/><rect x="620" y="100" width="40" height="96" rx="8" fill="#2b2b2b"/><circle cx="640" cy="120" r="11" fill="#ec4647"/><circle cx="640" cy="148" r="11" fill="#5b5b2b"/><circle cx="640" cy="176" r="11" fill="#2b5b2b"/>`;
    o += ixEsc(140, 346, 0.85, IX_OBJ.auto(140, 346)) + ixPersona2(360, G0, 0, 1, "normal", 0.9);
    if (N) o += ixRot(390, 386, "senda peatonal", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(608, 122, "rojo: los autos esperan", {a:"end", fs:14, c:IX_NOTA}) + ixRot(140, 240, "el auto frena antes de la senda", {a:"middle", fs:14});
    return o; }}
});
Object.assign(IX_ESC_AREA, {combustion:"Química", reaccion:"Química", respiracion:"Biología", inmigracion:"Historia", ingenio:"Historia", ingles:"Inglés", encuesta:"Matemática", cancha:"Matemática", solar:"Tecnología y ambiente", vial:"Formación Ética"});
Object.keys(IX_ESCENAS).forEach(k => { IX_ESC_NOM[k] = IX_ESCENAS[k].t; });

IX_TEMAS.push(
  {k:/combustion|triangulo del fuego|\bfuego\b|oxidacion/, e:"combustion", d1:"La vela tapada se apagó sola.", d2:"Se le acabó algo…", sit:"En el laboratorio se encienden dos velas iguales y una se tapa con un frasco de vidrio.", q:"¿Por qué se apaga la vela tapada? ¿Qué necesita el fuego para seguir?",
    esq:{forma:"partes", centro:"Triángulo del fuego", items:"Combustible: la cera\nComburente: el oxígeno del aire\nCalor: la llama del fósforo"}, mapa:"Combustión | necesita | Combustible\nCombustión | necesita | Oxígeno\nCombustión | necesita | Calor\nCombustión | produce | Dióxido de carbono y agua",
    pasos:"Encender las dos velas\nTapar una con el frasco\nObservar la llama\nSe consume el oxígeno\nLa vela tapada se apaga", info:"3 | elementos | Combustible, oxígeno y calor.\n21 | % | Del aire es oxígeno.\n2 | productos | Dióxido de carbono y agua.", ideas:"El fuego necesita combustible, oxígeno y calor\nSi falta uno, se apaga\nLa combustión libera energía", pal:"combustión, oxígeno, combustible"},
  {k:/reacciones? quimicas?|cambios? quimicos?|reactivos|cambio fisico y quimico/, e:"reaccion", d1:"¡El globo se infla solo!", d2:"¿De dónde salió ese gas?", sit:"En una botella con vinagre se coloca un globo con bicarbonato. Al volcarlo, el globo se infla.", q:"¿Qué prueba que hubo una reacción química?",
    esq:{forma:"proceso", items:"Reactivos: vinagre y bicarbonato\nSe mezclan\nAparecen burbujas\nSe forma un gas\nEl globo se infla"}, mapa:"Reacción química | transforma | Reactivos\nReactivos | se convierten en | Productos\nReacción química | se reconoce por | Burbujas, color o calor",
    pasos:"Poner vinagre en la botella\nPoner bicarbonato en el globo\nColocar el globo\nVolcar el bicarbonato\nObservar", info:"1 | gas | Se forma: dióxido de carbono.\n2 | reactivos | Vinagre y bicarbonato.\n100 | % | De la masa se conserva (Lavoisier).", ideas:"En una reacción química se forman sustancias nuevas\nLa masa se conserva\nBurbujas, cambio de color o calor son señales de reacción", pal:"reactivo, producto, reacción"},
  {k:/respiracion|sistema respiratorio|pulmones|intercambio gaseoso/, e:"respiracion", d1:"", d2:"", sit:"Después de subir corriendo la escalera de la escuela, un estudiante respira agitado.", q:"¿Qué gas tomamos del aire y cuál devolvemos? ¿Para qué lo necesita el cuerpo?",
    esq:{forma:"proceso", items:"Entra aire por la nariz\nPasa por la tráquea\nLlega a los pulmones\nEl oxígeno pasa a la sangre\nSale dióxido de carbono"}, mapa:"Respiración | toma | Oxígeno\nRespiración | elimina | Dióxido de carbono\nPulmones | son parte del | Sistema respiratorio\nDiafragma | permite | Inspirar",
    pasos:"Inspiración\nIntercambio de gases\nTransporte por la sangre\nEspiración", info:"20 | veces | Respiramos por minuto, aproximado, en reposo.\n2 | pulmones | Tenemos.\n21 | % | Del aire que entra es oxígeno.", ideas:"Inspiramos oxígeno y espiramos dióxido de carbono\nEl intercambio ocurre en los pulmones\nEl diafragma ayuda a que entre el aire", pal:"inspiración, espiración, pulmones"},
  {k:/inmigracion|inmigrantes|aluvion|modelo agroexportador|1880/, e:"inmigracion", d1:"Mi bisabuelo vino de Italia en barco.", d2:"Y la mía, del Líbano.", sit:"A fines del siglo XIX, miles de familias europeas y de Medio Oriente llegaban por mes al puerto de Buenos Aires.", q:"¿Por qué venían tantos inmigrantes a la Argentina? ¿Qué cambió en el país con su llegada?",
    esq:{forma:"causas", centro:"Gran inmigración", items:"Pobreza y guerras en Europa\nEl Estado argentino necesitaba trabajadores\nTierras y trabajo en el campo", items2:"Crecen las ciudades\nNuevas costumbres y comidas\nSe forman los primeros sindicatos"}, mapa:"Inmigración | llegó entre | 1880 y 1914\nInmigración | venía de | Europa y Medio Oriente\nInmigración | cambió las | Ciudades",
    pasos:"Salida desde Europa\nViaje en barco\nLlegada al puerto\nHotel de Inmigrantes\nTrabajo en la ciudad o el campo", info:"1880 | año | Comienza la gran inmigración.\n1914 | año | Se frena con la Primera Guerra Mundial.\n30 | días | Aproximado que duraba el viaje en barco.", ideas:"Entre 1880 y 1914 llegaron millones de inmigrantes\nLa mayoría venía de Italia y España\nTransformaron las ciudades y la cultura", pal:"inmigración, puerto, conventillo"},
  {k:/ingenios?|azucar|zafra|industria azucarera|cana de azucar/, e:"ingenio", d1:"Mi abuelo trabajaba en la zafra.", d2:"¿Qué se hace en el ingenio?", sit:"En el sur de Tucumán, durante la zafra, los camiones llevan la caña cortada al ingenio.", q:"¿Por qué la industria del azúcar fue tan importante para Tucumán?",
    esq:{forma:"proceso", items:"Se planta la caña\nSe cosecha en la zafra\nSe lleva al ingenio\nSe muele y se obtiene el jugo\nSe hace azúcar"}, mapa:"Ingenio | produce | Azúcar\nAzúcar | se hace con | Caña\nZafra | es la | Cosecha de la caña\nTucumán | tiene | Ingenios",
    pasos:"Plantación\nZafra\nTransporte al ingenio\nMolienda\nAzúcar", info:"1876 | año | Llega el ferrocarril a Tucumán.\n15 | ingenios | Funcionan en Tucumán, aproximadamente.\n6 | meses | Dura la zafra, de mayo a noviembre.", ideas:"La zafra es la cosecha de la caña\nEn el ingenio se muele la caña y se obtiene azúcar\nLa industria azucarera marcó la historia de Tucumán", pal:"zafra, ingenio, caña de azúcar"},
  {k:/classroom|vocabulary|school objects|objetos del aula|what'?s this/, e:"ingles", d1:"What's this?", d2:"It's a pencil.", sit:"In English class, students name the objects in the classroom.", q:"Can you name five objects in your classroom in English?",
    esq:{forma:"comparacion", col1:"English", col2:"Español", items:"a book | un libro\na pencil | un lápiz\na desk | un banco\na chair | una silla\na bag | una mochila"}, mapa:"Classroom | has | A board\nClassroom | has | Desks\nDesks | have | Books and pencils",
    pasos:"Look at the object\nAsk: What's this?\nAnswer: It's a…\nWrite the word", info:"6 | objects | In the picture.\n1 | question | What's this?\n1 | answer | It's a…", ideas:"What's this? It's a book.\nWe use «a» before a noun\nWe use «an» before a vowel sound: an eraser", pal:"book, pencil, desk"},
  {k:/estadistica|encuesta|tabla de frecuencias|frecuencia absoluta|grafico de barras|\bmoda\b/, e:"encuesta", d1:"Ganó el fútbol.", d2:"¿Cuántos votaron en total?", sit:"El curso hace una encuesta sobre su deporte preferido y vuelca los resultados en el pizarrón.", q:"¿Cuál es la moda? ¿Qué porcentaje del curso eligió fútbol?",
    esq:{forma:"proceso", items:"Hacer la pregunta\nContar las respuestas\nArmar la tabla de frecuencias\nHacer el gráfico de barras\nSacar conclusiones"}, mapa:"Estadística | recoge | Datos\nDatos | se organizan en | Tablas\nTablas | se representan en | Gráficos\nModa | es el dato | Más frecuente",
    pasos:"Encuestar\nContar\nTabular\nGraficar\nInterpretar", info:"28 | estudiantes | Respondieron la encuesta.\n12 | votos | Tuvo el fútbol, la moda.\n4 | deportes | Aparecen en el gráfico.", ideas:"La moda es el valor más frecuente\nLa frecuencia es cuántas veces aparece un dato\nEl gráfico de barras compara categorías", pal:"frecuencia, moda, encuesta"},
  {k:/perimetro|\barea\b|superficie de|figuras planas|rectangulos?/, e:"cancha", d1:"¿Cuánto alambre hace falta para cercarla?", d2:"¿Y cuánto pasto para cubrirla?", sit:"La escuela quiere cercar y poner pasto nuevo en la cancha, que mide 40 m de largo y 20 m de ancho.", q:"¿Cuántos metros de alambre hacen falta? ¿Cuántos metros cuadrados de pasto?",
    esq:{forma:"comparacion", col1:"Perímetro", col2:"Área", items:"Qué mide | El borde | La superficie\nUnidad | Metros | Metros cuadrados\nEn la cancha | 120 m | 800 m²"}, mapa:"Rectángulo | tiene | Perímetro\nRectángulo | tiene | Área\nPerímetro | se mide en | Metros\nÁrea | se mide en | Metros cuadrados",
    pasos:"Medir el largo\nMedir el ancho\nSumar los cuatro lados\nMultiplicar largo por ancho", info:"40 | m | Largo de la cancha.\n20 | m | Ancho de la cancha.\n800 | m² | Superficie para el pasto.", ideas:"El perímetro es la suma de los lados\nEl área del rectángulo es largo por ancho\nPerímetro en metros, área en metros cuadrados", pal:"perímetro, área, rectángulo"},
  {k:/energia solar|energias renovables|paneles? solares?|fuentes de energia/, e:"solar", d1:"Esos paneles dan luz gratis.", d2:"Pero solo de día, ¿no?", sit:"Una familia de Tafí del Valle pone paneles solares en el techo para tener luz en la casa.", q:"¿Cómo transforma la energía un panel solar? ¿Qué ventajas y desventajas tiene?",
    esq:{forma:"comparacion", col1:"Renovables", col2:"No renovables", items:"Ejemplos | Solar, eólica, hidráulica | Petróleo, gas, carbón\nSe agotan | No | Sí\nContaminan | Poco | Mucho"}, mapa:"Panel solar | transforma | Energía solar\nEnergía solar | en | Energía eléctrica\nEnergía solar | es | Renovable",
    pasos:"Llega la luz del sol\nEl panel la capta\nSe produce electricidad\nSe usa en la casa", info:"2 | tipos | Renovables y no renovables.\n1 | fuente | El sol da energía todos los días.\n0 | emisiones | De gases al funcionar el panel.", ideas:"La energía solar es renovable\nEl panel transforma luz en electricidad\nDe noche hace falta una batería", pal:"renovable, panel solar, energía eléctrica"},
  {k:/educacion vial|seguridad vial|transito|semaforo|peaton/, e:"vial", d1:"Ahora puedo cruzar: el auto tiene rojo.", d2:"", sit:"A la salida de la escuela, un estudiante espera para cruzar la avenida por la senda peatonal.", q:"¿Qué tiene que mirar un peatón antes de cruzar? ¿Y el conductor?",
    esq:{forma:"proceso", items:"Detenerse en la esquina\nMirar el semáforo\nMirar a los dos lados\nCruzar por la senda\nNo usar el celular al cruzar"}, mapa:"Educación vial | cuida a los | Peatones\nPeatones | cruzan por la | Senda peatonal\nSemáforo | ordena el | Tránsito",
    pasos:"Esperar en la vereda\nMirar el semáforo\nMirar a los dos lados\nCruzar sin correr", info:"3 | colores | Tiene el semáforo.\n2 | lados | Hay que mirar antes de cruzar.\n1 | lugar | Para cruzar: la senda peatonal.", ideas:"Se cruza por la senda peatonal\nEl peatón tiene prioridad en la senda\nSemáforo en rojo: los autos esperan", pal:"peatón, senda peatonal, semáforo"}
);

/* ---------- Clave para el docente ---------- */
function ixClaveImg(S){
  if (!(S.completar || (S.tipo === "ilustracion" && S.escena && S.notas === false))) return null;
  const S2 = {...S, completar:false}; if (S2.tipo === "ilustracion") S2.notas = true;
  try { return ixArmar(S2); } catch (e) { return null; }
}
function ixCamposV95(S){
  let h = ixCamposV94(S);
  if (IX_COMPLETABLE.includes(S.tipo)) h += `<label class="cond-check"><input type="checkbox" id="ixf-clave"${S.clave !== false ? " checked" : ""}> En la ficha, agregar la clave para el docente (la imagen completa, en otra hoja)</label>`;
  return h;
}
function ixDesdeFormV98(){ const S = ixDesdeFormV94(); const c = $("ixf-clave"); if (c) S.clave = c.checked; return S; }
async function ixImgDe(R, caption, alt, tam){
  const img = {id:newId(), kind:"dibujo", src:svgSrc(R.svg), w:R.w, h:R.h, caption, alt, tam:tam || "grande"};
  try { await rasterize(img); } catch (e) { logSilencioso(e); }
  return img;
}
/* Una ficha (o una hoja del cuadernillo) a partir de la especificación de una imagen armada en Lapacho */
async function ixSeccionesFicha(S, n, primera){
  const R = ixArmar(S), img = await ixImgDe(R, S.titulo || ixTipoNombre(S.tipo), ixAlt(S));
  const secs = [{h:primera ? "Consigna" : `${n}. ${S.titulo || ixTipoNombre(S.tipo)}`, pageBreak:!primera, body:ixConsigna(S, R)}, {h:"", sinH:true, onlyFigs:true, figs:[{img, n}]}, {h:"Respuestas", sub:[{h:S.completar ? "Después de completar, explicá con tus palabras" : "Escribí tu respuesta", lineas:S.completar ? 5 : 8}]}];
  let clave = null;
  if (S.clave !== false){ const C = ixClaveImg(S); if (C) clave = {img:await ixImgDe(C, `Clave: ${S.titulo || ixTipoNombre(S.tipo)}`, ixAlt({...S, completar:false, notas:true})), titulo:S.titulo || ixTipoNombre(S.tipo)}; }
  return {secs, clave};
}
async function ixFicha(formato){
  const R = ixPrevia(); if (!R){ toast("Revisá los datos: falta algo para armar la imagen."); return; }
  const S = IX.spec, {secs, clave} = await ixSeccionesFicha(S, 1, true);
  if (clave) secs.push({h:"Clave para el docente", pageBreak:true, lead:"Esta hoja no se entrega: es la imagen completa para corregir.", onlyFigs:true, figs:[{img:clave.img, n:2}]});
  const linea = "________________________";
  const M = {inst:val("institucion"), titulo:"Actividad", subtitulo:S.titulo || ixTipoNombre(S.tipo), faltaSub:"Actividad", datos:[["Nombre y apellido", linea], ["Curso", val("curso") || anioSec(val("anio")) || linea], ["Fecha", linea]], secs};
  await bajarDoc(M, `Ficha - ${(S.titulo || ixTipoNombre(S.tipo))}`.replace(/[\\/:*?"<>|]+/g, " ").slice(0, 80), formato, formato === "pdf" ? "Ficha descargada en PDF." : "Ficha descargada en Word.");
}

/* ---------- Cuadernillo con todas las imágenes de la planificación ---------- */
const IX_CONSIGNA_KIND = {formula:"Explicá qué significa cada letra de la fórmula y en qué situación se usa. Inventá un ejemplo con números enteros.", tema:"Observá la figura y explicá con tus palabras qué muestra.", mapa:"Leé el mapa conceptual y escribí tres oraciones con las relaciones que muestra.", cuadro:"Completá el cuadro con lo trabajado en clase.", upload:"Observá la imagen y describí qué muestra y qué relación tiene con el tema.", ai:"Observá la imagen y describí qué muestra y qué relación tiene con el tema."};
function init108(){
  try {
  } catch (err) { registrarError("init108", err, "aviso"); }
}
CT_RUTAS.push({id:"cuadernillo", t:"Cuadernillo de fichas", d:"Todas las imágenes de la planificación como fichas, en Word o PDF, con la clave.", a:() => { if (state.images.length) abrirCuadernillo(); else toast("Primero agregá una imagen a la planificación, en «Imágenes»."); }, p:[[/cuadernillo|fichas para (el curso|los estudiantes|imprimir)|clave de respuestas|clave para el docente/, 6]]});

/* ============================================================
   Versión 96: 50 escenas, escenas en miniatura y cuadernillo a medida
   - 8 escenas nuevas: tiro oblicuo, música (cuerdas largas y cortas), colores primarios y secundarios,
     germinación, programación con un robot, oferta y demanda en la feria, sismos y debate en el aula.
   - «Ver las escenas en miniatura»: todas las escenas dibujadas, para elegir de un vistazo.
   - Cuadernillo a medida: elegir qué imágenes van, en qué orden, con título, índice y clave.
   ============================================================ */
Object.assign(IX_ESCENAS, {
  tirooblicuo:{t:"Un pase largo: tiro oblicuo", lugar:"afuera", hablan:[110, 700], dib:N => {
    const x0 = 150, y0 = 250, x1 = 650, top = 90, P = t => [x0 + (x1 - x0) * t, y0 - 4 * (y0 - top) * t * (1 - t)];
    let d = ""; for (let i = 0; i <= 40; i++){ const [x, y] = P(i / 40); d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `; }
    let o = `<path d="${d}" fill="none" stroke="${IX_SUAVE}" stroke-width="2" stroke-dasharray="6 6"/>`;
    [0.25, 0.5, 0.75].forEach(t => { const [x, y] = P(t); o += ixFant(ixPelota(x, y, 13), t === 0.5 ? 1 : 0.4); });
    o += ixPersona2(110, G0, 0, 1, "arriba") + ixPersona2(700, G0, 1, -1, "arriba");
    if (N){ o += ixNota(x0, y0, x0 + 80, y0 - 70, "v₀", x0 + 86, y0 - 72) + ixNota(x0, y0, x0 + 80, y0, "vx", x0 + 84, y0 + 18) + ixNota(x0, y0, x0, y0 - 70, "vy", x0 + 8, y0 - 62);
      const [ax, ay] = P(0.5); o += ixNota(ax, ay - 22, ax + 70, ay - 22, "en lo más alto: solo vx", ax + 76, ay - 18) + ixRot(400, 300, "alcance horizontal", {a:"middle", fs:14, c:IX_NOTA}) + `<path d="M${x0} 286 H${x1}" stroke="${IX_NOTA}" stroke-width="2"/>`; }
    return o; }},
  musica:{t:"Una guitarra: cuerdas largas y cortas", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = `<circle cx="275" cy="260" r="62" fill="#c78a50" stroke="#8a5a2b" stroke-width="3"/><circle cx="350" cy="260" r="46" fill="#c78a50" stroke="#8a5a2b" stroke-width="3"/><path d="M300 212 Q312 236 300 260 Q312 284 300 308" fill="#c78a50"/><circle cx="335" cy="260" r="16" fill="#3b2a20"/><rect x="248" y="252" width="10" height="16" rx="2" fill="#5a3a20"/>`;
    o += `<rect x="350" y="250" width="240" height="20" fill="#7a4b2a"/><rect x="590" y="244" width="40" height="32" rx="4" fill="#5a3a20"/>`;
    for (let i = 0; i < 4; i++) o += `<path d="M380 ${252 + i * 5} H600" stroke="#e6dcc4" stroke-width="1"/>`;
    for (let i = 0; i < 6; i++) o += `<path d="M${380 + i * 36} 250 v20" stroke="#d9cdb7" stroke-width="2"/>`;
    o += `<path d="M254 256 H380 M254 260 H380 M254 264 H380" stroke="#e6dcc4" stroke-width="1.2"/><path d="M200 238 q-10 22 0 44 M184 230 q-14 30 0 60" fill="none" stroke="${IX_SUAVE}" stroke-width="2"/>`;
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(300, 196, "la cuerda vibra y suena", {a:"middle", fs:14, c:IX_NOTA}) + ixNota(470, 320, 470, 282, "", 0, 0) + ixRot(470, 340, "apretando acá la cuerda vibra más corta: suena más agudo", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(470, 230, "cuerda larga: más grave", {a:"middle", fs:14});
    return o; }},
  colores:{t:"Colores primarios y secundarios", lugar:"aula", pizarron:false, hablan:[100, 720], dib:N => {
    const C = {rojo:"#e03a3a", amarillo:"#f5c518", azul:"#2f5fd0", naranja:"#f28a1e", verde:"#2e9d4a", violeta:"#7d3fb5"};
    const gota = (x, y, c) => `<circle cx="${x}" cy="${y}" r="26" fill="${c}" stroke="#ffffff" stroke-width="2"/>`;
    let o = `<path d="M210 150 q20 -80 180 -80 q200 0 210 110 q8 70 -70 84 q-40 6 -40 40 q0 50 -100 50 q-200 0 -180 -204z" fill="#f0dcb4" stroke="#b9a58a" stroke-width="3"/><ellipse cx="520" cy="300" rx="22" ry="16" fill="#f7efd3" stroke="#b9a58a" stroke-width="2"/>`;
    const filas = [["rojo", "amarillo", "naranja"], ["amarillo", "azul", "verde"], ["azul", "rojo", "violeta"]];
    filas.forEach(([a, b2, c], i) => { const y = 130 + i * 62; o += gota(270, y, C[a]) + `<text x="306" y="${y + 7}" font-size="22" font-weight="700" fill="${IX_TINTA}">+</text>` + gota(345, y, C[b2]) + `<text x="381" y="${y + 7}" font-size="22" font-weight="700" fill="${IX_TINTA}">=</text>` + gota(440, y, C[c]); });
    o += ixPersona2(100, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N) o += ixRot(310, 92, "primarios", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(440, 92, "secundarios", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(474, 135, "naranja", {fs:13}) + ixRot(474, 197, "verde", {fs:13}) + ixRot(474, 259, "violeta", {fs:13});
    return o; }},
  germinacion:{t:"Una semilla que germina, día a día", lugar:"afuera", hablan:[], dib:N => {
    let o = "";
    const maceta = x => `<path d="M${x - 50} 270 h100 l-12 90 h-76z" fill="#c4683f"/><rect x="${x - 56}" y="262" width="112" height="14" rx="3" fill="#a9532f"/><path d="M${x - 46} 276 h92" stroke="#6b4a2a" stroke-width="8"/>`;
    [130, 310, 490, 670].forEach((x, i) => {
      o += maceta(x);
      if (i === 0) o += `<ellipse cx="${x}" cy="290" rx="12" ry="8" fill="#d9b77c" stroke="#8a5a2b" stroke-width="2"/>`;
      if (i >= 1) o += `<path d="M${x} 290 q-10 20 -4 40 M${x} 292 q12 16 8 34" stroke="#f3ecd9" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="288" rx="12" ry="8" fill="#d9b77c"/>`;
      if (i >= 2) o += `<path d="M${x} 284 q-4 -40 0 -${i === 2 ? 40 : 110}" stroke="${IX_BORDES[5]}" stroke-width="5" fill="none"/>` + (i === 2 ? `<path d="M${x} 246 q-20 -6 -22 -20 q18 0 22 20z M${x} 246 q20 -6 22 -20 q-18 0 -22 20z" fill="${IX_BORDES[5]}"/>` : `<path d="M${x} 230 q-40 -6 -46 -40 q36 4 46 40z M${x} 210 q40 -6 46 -40 q-36 4 -46 40z M${x} 180 q-24 -30 0 -60 q24 30 0 60z" fill="${IX_BORDES[5]}"/>`);
      o += `<text x="${x}" y="384" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">Día ${[1, 4, 8, 15][i]}</text>`;
      if (i < 3) o += ixFlecha(x + 66, 300, x + 114, 300, IX_SUAVE);
    });
    if (N) o += ixRot(130, 240, "semilla", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(310, 352, "raíz", {a:"middle", fs:14, c:"#ffffff"}).replace('stroke="#ffffff"', 'stroke="#6b4a2a"') + ixRot(490, 214, "brote", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(730, 150, "hojas", {fs:14, c:IX_NOTA}) + ixRot(400, 60, "Necesita agua, aire y una temperatura adecuada", {a:"middle", fs:15});
    return o; }},
  algoritmo:{t:"Programar un robot paso a paso", lugar:"aula", pizarron:false, hablan:[80, 730], dib:N => {
    let o = "";
    const gx = 230, gy = 110, c = 50;
    for (let i = 0; i <= 5; i++) o += `<path d="M${gx + i * c} ${gy} V${gy + 4 * c}" stroke="#9fb0a8" stroke-width="2"/>`;
    for (let j = 0; j <= 4; j++) o += `<path d="M${gx} ${gy + j * c} H${gx + 5 * c}" stroke="#9fb0a8" stroke-width="2"/>`;
    const rob = (x, y) => `<rect x="${x - 16}" y="${y - 14}" width="32" height="28" rx="6" fill="${IX_BORDES[0]}"/><circle cx="${x - 6}" cy="${y - 2}" r="4" fill="#ffffff"/><circle cx="${x + 6}" cy="${y - 2}" r="4" fill="#ffffff"/><path d="M${x} ${y - 14} v-8" stroke="${IX_TINTA}" stroke-width="2"/><circle cx="${x}" cy="${y - 24}" r="3" fill="${IX_BORDES[7]}"/>`;
    const estrella = (x, y) => `<path d="M${x} ${y - 16} l5 11 l12 1 l-9 8 l3 12 l-11 -6 l-11 6 l3 -12 l-9 -8 l12 -1z" fill="#f2a600"/>`;
    o += rob(gx + c / 2, gy + 3.5 * c) + estrella(gx + 4.5 * c, gy + 0.5 * c);
    o += `<rect x="510" y="110" width="170" height="160" rx="8" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><text x="526" y="140" font-size="15" font-weight="700" fill="${IX_TINTA}">Programa</text>`;
    ["1. Avanzar 3", "2. Girar a la derecha", "3. Avanzar 4", "4. ¡Llegó!"].forEach((t, i) => { o += `<text x="526" y="${170 + i * 26}" font-size="14" fill="${IX_TINTA}">${ixE(t)}</text>`; });
    o += ixPersona2(80, G0, 0, 1, "senala") + ixPersona2(730, G0, 1, -1);
    if (N) o += `<path d="M${gx + c / 2} ${gy + 3.5 * c} V${gy + 0.5 * c} H${gx + 4.5 * c - 20}" fill="none" stroke="${IX_NOTA}" stroke-width="3" stroke-dasharray="8 5"/>` + ixFlecha(gx + 4.5 * c - 40, gy + 0.5 * c, gx + 4.5 * c - 18, gy + 0.5 * c, IX_NOTA) + ixRot(355, 340, "algoritmo: instrucciones en orden", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  feria:{t:"Oferta y demanda en la feria", lugar:"afuera", hablan:[110, 700], dib:N => {
    let o = "";
    const puesto = (x, kg, cant) => { let s = `<rect x="${x - 90}" y="260" width="180" height="70" fill="#c9b28f" stroke="#8a5a2b" stroke-width="2"/><path d="M${x - 100} 160 h200 l-10 -30 h-180z" fill="${x < 400 ? IX_BORDES[0] : IX_BORDES[7]}"/><path d="M${x - 90} 260 V160 M${x + 90} 260 V160" stroke="#8a5a2b" stroke-width="5"/>`;
      for (let i = 0; i < cant; i++) s += `<circle cx="${x - 70 + (i % 8) * 20}" cy="${252 - Math.floor(i / 8) * 16}" r="9" fill="#e03a3a"/>`;
      s += `<rect x="${x - 44}" y="180" width="88" height="34" rx="4" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="1.5"/><text x="${x}" y="203" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">$${kg} el kg</text>`; return s; };
    o += puesto(300, "1.200", 24) + puesto(520, "2.000", 6);
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(300, 352, "mucha oferta: precio más bajo", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(520, 352, "poca oferta: precio más alto", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(410, 100, "tomates en la feria del sábado", {a:"middle", fs:14});
    return o; }},
  sismo:{t:"Un sismo: placas, hipocentro y epicentro", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect x="0" y="200" width="800" height="196" fill="#c9a27a"/><path d="M0 300 L400 260 L400 396 L0 396z" fill="#b5885c"/><path d="M400 260 L800 290 L800 396 L400 396z" fill="#a9784f"/><path d="M400 200 L400 396" stroke="#5b3a20" stroke-width="3" stroke-dasharray="8 6"/>`;
    const casa = (x, r) => `<g transform="rotate(${r} ${x} 200)"><rect x="${x - 22}" y="160" width="44" height="40" fill="#fdf3dc" stroke="${IX_TINTA}" stroke-width="2"/><path d="M${x - 28} 162 l28 -22 l28 22z" fill="#b9573a"/></g>`;
    o += casa(300, -5) + casa(400, 4) + casa(500, -3) + `<path d="M260 150 q-6 -10 0 -20 M540 150 q6 -10 0 -20 M440 130 q-6 -10 0 -20" fill="none" stroke="${IX_TINTA}" stroke-width="2"/>`;
    o += `<path d="M400 330 l6 14 l15 1 l-12 9 l4 15 l-13 -8 l-13 8 l4 -15 l-12 -9 l15 -1z" fill="#f2a600"/>`;
    [40, 80, 120].forEach(r => { o += `<circle cx="400" cy="345" r="${r}" fill="none" stroke="#f2a600" stroke-width="2" stroke-dasharray="6 6" opacity="0.8"/>`; });
    if (N) o += ixNota(250, 330, 340, 312, "", 0, 0) + ixNota(560, 320, 470, 300, "", 0, 0) + ixRot(140, 340, "placa", {a:"middle", fs:14}) + ixRot(660, 340, "placa", {a:"middle", fs:14}) + ixRot(424, 376, "hipocentro", {fs:14, c:IX_NOTA}) + ixRot(400, 92, "epicentro: el punto de la superficie arriba del hipocentro", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  debate:{t:"Un debate en el aula", lugar:"aula", hablan:[200, 600], dib:N => {
    let o = `<text x="400" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#f3f1e7">¿Tiene que haber</text><text x="400" y="152" text-anchor="middle" font-size="18" font-weight="700" fill="#f3f1e7">uniforme en la escuela?</text>`;
    const cartel = (x, t, c) => `<rect x="${x - 50}" y="290" width="100" height="34" rx="4" fill="${c}"/><text x="${x}" y="312" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">${t}</text>`;
    o += ixPersona2(200, G0, 0, 1, "senala") + cartel(90, "A favor", "#257de0") + ixPersona2(600, G0, 1, -1, "senala") + cartel(710, "En contra", "#c4402f") + ixPersona2(400, G0, 2, 1, "normal", 0.75);
    if (N) o += ixRot(150, 386, "argumento", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(660, 386, "contraargumento", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 386, "moderador: ordena los turnos", {a:"middle", fs:14});
    return o; }}
});
Object.assign(IX_ESC_AREA, {tirooblicuo:"Física", musica:"Música", colores:"Artes visuales", germinacion:"Biología", algoritmo:"Informática", feria:"Economía", sismo:"Geografía", debate:"Lengua y Filosofía"});
Object.keys(IX_ESCENAS).forEach(k => { IX_ESC_NOM[k] = IX_ESCENAS[k].t; });

const IX_TEMA_MUSICA = {k:/instrumentos? musicales?|musica|altura del sonido|sonidos? agudos?|sonidos? graves?|tono/, e:"musica", d1:"Si aprieto la cuerda más arriba, suena más agudo.", d2:"¿Por qué cambia?", sit:"En la clase de Música, un estudiante toca la misma cuerda de la guitarra apretándola en distintos trastes.", q:"¿Qué relación hay entre el largo de la cuerda y el sonido que produce?",
  esq:{forma:"comparacion", col1:"Agudo", col2:"Grave", items:"Cuerda | Corta | Larga\nVibración | Rápida | Lenta\nEjemplos | Silbato, flauta | Bombo, contrabajo"}, mapa:"Sonido | se produce por | Vibración\nVibración | más rápida da sonido | Agudo\nVibración | más lenta da sonido | Grave\nAltura | depende de la | Frecuencia",
  pasos:"Pulsar la cuerda al aire\nEscuchar el sonido\nApretar en un traste\nComparar el sonido\nSacar una conclusión", info:"6 | cuerdas | Tiene la guitarra criolla.\n2 | veces | Más rápido vibra una cuerda de la mitad de largo.\n20 | Hz | Sonido más grave que podemos oír, aproximadamente.", ideas:"El sonido se produce por una vibración\nCuerda más corta: sonido más agudo\nLa altura del sonido depende de la frecuencia", pal:"vibración, agudo, grave"};
IX_TEMAS.splice(IX_TEMAS.findIndex(t => t.e === "trueno"), 0, IX_TEMA_MUSICA);
IX_TEMAS.push(
  {k:/tiro oblicuo|movimiento parabolico|tiro parabolico|proyectil/, e:"tirooblicuo", d1:"¡Pasala alto!", d2:"Si la tirás más inclinada, llega más lejos.", sit:"En la clase de Educación Física, dos estudiantes se pasan la pelota de vóley de un lado a otro de la cancha.", q:"¿Qué le pasa a la velocidad de la pelota en el punto más alto? ¿De qué depende el alcance?",
    esq:{forma:"partes", centro:"Tiro oblicuo", items:"Horizontal: MRU (vx constante)\nVertical: como el tiro vertical (vy cambia)\nAltura máxima: vy = 0\nAlcance: la distancia horizontal"}, mapa:"Tiro oblicuo | combina | MRU horizontal\nTiro oblicuo | combina | MRUV vertical\nMRUV vertical | causado por la | Gravedad\nTrayectoria | tiene forma de | Parábola",
    pasos:"Sale con v₀ y un ángulo\nSe descompone en vx y vy\nSube y se frena en vertical\nLlega a la altura máxima\nBaja hasta el alcance", info:"45 | ° | Ángulo de mayor alcance, sin aire.\n10 | m/s² | g en los ejercicios.\n2 | movimientos | Horizontal y vertical, a la vez.", ideas:"El tiro oblicuo combina un MRU horizontal y un MRUV vertical\nEn la altura máxima solo queda vx\nLa trayectoria es una parábola", pal:"parábola, alcance, componentes"},
  {k:/teoria del color|colores? primarios|colores? secundarios|mezcla de colores|circulo cromatico/, e:"colores", d1:"Con tres colores puedo hacer todos.", d2:"¿Y el verde de dónde sale?", sit:"En la clase de Artes, el curso prueba mezclar témperas de colores primarios en la paleta.", q:"¿Qué colores se obtienen al mezclar los primarios de a dos?",
    esq:{forma:"comparacion", col1:"Primarios", col2:"Secundarios", items:"Cuáles | Rojo, amarillo, azul | Naranja, verde, violeta\nCómo se obtienen | No se obtienen mezclando | Mezclando dos primarios\nEjemplo | Amarillo | Verde = amarillo + azul"}, mapa:"Colores | pueden ser | Primarios\nColores | pueden ser | Secundarios\nSecundarios | se obtienen mezclando | Dos primarios",
    pasos:"Poner rojo, amarillo y azul en la paleta\nMezclar de a dos\nAnotar el resultado\nPintar el círculo cromático", info:"3 | primarios | Rojo, amarillo y azul.\n3 | secundarios | Naranja, verde y violeta.\n12 | colores | Tiene el círculo cromático más usado.", ideas:"Los primarios no se obtienen mezclando\nDos primarios dan un secundario\nEl complementario está enfrente en el círculo cromático", pal:"primario, secundario, círculo cromático"},
  {k:/germinacion|semillas?|crecimiento de las plantas|reproduccion de las plantas/, e:"germinacion", d1:"", d2:"", sit:"El curso siembra porotos en macetas y anota durante dos semanas cómo cambian.", q:"¿Qué aparece primero, la raíz o las hojas? ¿Qué necesita la semilla para germinar?",
    esq:{forma:"proceso", items:"Semilla\nSale la raíz\nAparece el brote\nCrecen el tallo y las hojas"}, mapa:"Semilla | necesita | Agua\nSemilla | necesita | Aire\nSemilla | necesita | Temperatura adecuada\nGerminación | empieza con la | Raíz",
    pasos:"Día 1: siembra\nDía 4: raíz\nDía 8: brote\nDía 15: hojas", info:"4 | días | Tarda en salir la raíz, aproximadamente.\n15 | días | Para tener las primeras hojas.\n3 | condiciones | Agua, aire y temperatura.", ideas:"La semilla necesita agua, aire y temperatura adecuada\nPrimero sale la raíz\nAl principio usa el alimento guardado en la semilla", pal:"germinación, raíz, brote"},
  {k:/algoritmos?|programacion|pensamiento computacional|robotica|secuencia de instrucciones/, e:"algoritmo", d1:"Si le pongo «girar a la izquierda», se pierde.", d2:"Hay que darle las instrucciones en orden.", sit:"En la clase de Informática, el curso programa un robot para que llegue a la estrella moviéndose por la cuadrícula.", q:"¿Qué instrucciones necesita el robot? ¿Hay más de un camino posible?",
    esq:{forma:"proceso", items:"Entender el problema\nPensar los pasos\nEscribir las instrucciones en orden\nProbar el programa\nCorregir los errores"}, mapa:"Algoritmo | es una | Secuencia de instrucciones\nPrograma | es un | Algoritmo escrito para una computadora\nError | se corrige al | Probar",
    pasos:"Avanzar 3\nGirar a la derecha\nAvanzar 4\nLlegar a la estrella", info:"4 | instrucciones | Tiene el programa del ejemplo.\n7 | casilleros | Recorre el robot.\n1 | orden | Las instrucciones se ejecutan una tras otra.", ideas:"Un algoritmo es una secuencia ordenada de instrucciones\nEl orden importa\nProbar y corregir es parte de programar", pal:"algoritmo, instrucción, programa"},
  {k:/oferta y demanda|mercado|economia|formacion de precios/, e:"feria", d1:"¿Por qué acá el tomate está más barato?", d2:"Porque tiene un montón.", sit:"En la feria del sábado, un puesto tiene muchos tomates y otro tiene pocos. Los precios son distintos.", q:"¿Por qué cambia el precio cuando hay mucha o poca oferta?",
    esq:{forma:"causas", centro:"Precio del tomate", items:"Mucha cosecha\nPoca demanda", items2:"Baja el precio\nSe vende más barato en la feria"}, mapa:"Mercado | reúne | Oferta y demanda\nMucha oferta | hace bajar el | Precio\nMucha demanda | hace subir el | Precio",
    pasos:"Hay cosecha\nLlega a la feria\nSe compara la oferta con la demanda\nSe forma el precio", info:"1.200 | $ | El kg en el puesto con mucha oferta.\n2.000 | $ | El kg en el puesto con poca oferta.\n800 | $ | La diferencia entre los dos.", ideas:"La oferta es lo que se vende\nLa demanda es lo que se quiere comprar\nEl precio cambia según la relación entre las dos", pal:"oferta, demanda, precio"},
  {k:/sismos?|terremotos?|placas tectonicas|tectonica/, e:"sismo", d1:"", d2:"", sit:"Una tarde se sintió un temblor en San Miguel de Tucumán. Las noticias hablaron del epicentro y de la profundidad.", q:"¿Qué diferencia hay entre el hipocentro y el epicentro? ¿Por qué tiembla en el oeste de la Argentina?",
    esq:{forma:"causas", centro:"Sismo", items:"Las placas se mueven\nSe acumula energía\nLa roca se rompe", items2:"Ondas sísmicas\nTiembla la superficie\nPueden dañarse construcciones"}, mapa:"Sismo | se produce en el | Hipocentro\nHipocentro | está | Bajo la superficie\nEpicentro | está | En la superficie",
    pasos:"Se mueven las placas\nSe libera energía en el hipocentro\nViajan las ondas\nSe siente en el epicentro", info:"2 | placas | Se encuentran en el oeste de Sudamérica.\n100 | km | Profundidad de muchos sismos del NOA, aproximadamente.\n1 | epicentro | Justo arriba del hipocentro.", ideas:"Los sismos se deben al movimiento de las placas\nEl hipocentro está en profundidad\nEl epicentro es el punto de la superficie arriba del hipocentro", pal:"placa, hipocentro, epicentro"},
  {k:/debate|argumentacion|argumentar|texto argumentativo|opinion/, e:"debate", d1:"El uniforme iguala a todos.", d2:"Pero no te deja expresarte.", sit:"El curso organiza un debate sobre si tiene que haber uniforme en la escuela, con un moderador.", q:"¿Qué hace que un argumento sea convincente? ¿Cómo se responde a un contraargumento?",
    esq:{forma:"proceso", items:"Tesis: la opinión\nArgumentos que la sostienen\nContraargumento\nRefutación\nConclusión"}, mapa:"Texto argumentativo | defiende una | Tesis\nTesis | se sostiene con | Argumentos\nContraargumento | se responde con una | Refutación",
    pasos:"Elegir la postura\nBuscar argumentos\nAnticipar los contraargumentos\nDebatir respetando los turnos\nConcluir", info:"2 | posturas | A favor y en contra.\n3 | minutos | Por turno, por ejemplo.\n1 | moderador | Ordena el debate.", ideas:"Una tesis se sostiene con argumentos\nHay que escuchar y responder al otro\nEl moderador garantiza los turnos", pal:"tesis, argumento, refutación"}
);

/* ---------- Escenas en miniatura ---------- */
let IX_MINI = "";
function ixMiniaturas(){
  if (IX_MINI) return IX_MINI;
  const pv = IX_PVAR, grupos = {};
  Object.keys(IX_ESCENAS).forEach(k => { const a = IX_ESC_AREA[k] || "Otras"; (grupos[a] = grupos[a] || []).push(k); });
  IX_MINI = Object.entries(grupos).map(([a, ks]) => `<p class="ix-mini-h">${esc(a)}</p><div class="ix-mini-g">${ks.map(k => {
    let svg = ""; try { svg = ixArmarV93({tipo:"ilustracion", escena:k, notas:true, situacion:"", pregunta:""}).svg.replace(/viewBox="0 0 800 \d+"/, 'viewBox="0 0 800 400"').replace("<svg ", '<svg aria-hidden="true" focusable="false" '); } catch (e) { logSilencioso(e); }
    return `<button type="button" class="ix-mini-b" data-ixmini="${k}" aria-label="Usar la escena: ${esc(IX_ESCENAS[k].t)}">${svg}<span>${esc(IX_ESCENAS[k].t)}</span></button>`; }).join("")}</div>`).join("");
  IX_PVAR = pv;
  return IX_MINI;
}
function ixCamposV96(S){
  let h = ixCamposV95(S);
  if (S.tipo === "ilustracion") h = h.replace(/(<\/select><\/div>)/, `$1<details class="ix-mini"><summary>Ver las ${Object.keys(IX_ESCENAS).length} escenas en miniatura</summary><div class="ix-mini-c" id="ix-mini-c"></div></details>`);
  return h;
}

/* ---------- Cuadernillo a medida ---------- */
const IXC = {orden:[], fuera:new Set()};
function ixcLista(){
  const ids = state.images.filter(i => i.src).map(i => i.id);
  IXC.orden = IXC.orden.filter(id => ids.includes(id)); ids.forEach(id => { if (!IXC.orden.includes(id)) IXC.orden.push(id); });
  return IXC.orden.map(id => state.images.find(i => i.id === id));
}
function ixcRender(){
  const P = $("ixc-l"); if (!P) return;
  const L = ixcLista();
  P.innerHTML = L.map((im, i) => `<li class="ixc-it"><img src="${esc(im.src)}" alt="" width="96" height="60"><label class="ixc-ck"><input type="checkbox" data-ixcin="${esc(im.id)}"${IXC.fuera.has(im.id) ? "" : " checked"}> <span>${esc(im.caption || kindLabel(im))}</span></label><span class="ixc-mv"><button type="button" class="btn btn-sm" data-ixcmv="${esc(im.id)}|-1"${i === 0 ? " disabled" : ""} aria-label="Subir: ${esc(im.caption || kindLabel(im))}">↑</button><button type="button" class="btn btn-sm" data-ixcmv="${esc(im.id)}|1"${i === L.length - 1 ? " disabled" : ""} aria-label="Bajar: ${esc(im.caption || kindLabel(im))}">↓</button></span></li>`).join("");
  const n = L.filter(im => !IXC.fuera.has(im.id)).length, c = $("ixc-n"); if (c) c.textContent = `${n} de ${L.length} ${L.length === 1 ? "imagen" : "imágenes"} en el cuadernillo`;
}
function abrirCuadernilloV96(){
  let D = $("ixcuad");
  if (!D){
    document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="ixcuad" aria-labelledby="ixcuad-t"><div class="lib-in"><div class="lib-head"><h2 id="ixcuad-t">Cuadernillo de fichas</h2><button type="button" class="linkbtn" data-ixc="cerrar">Cerrar</button></div>
      <p class="hint">Elegí qué imágenes van y en qué orden. Cada una sale en su hoja, con la consigna y renglones para responder.</p>
      <div class="f"><label for="ixc-tit">Título</label><input id="ixc-tit" type="text" autocomplete="off"></div>
      <p class="ixc-n" id="ixc-n" aria-live="polite"></p><ol class="ixc-l" id="ixc-l"></ol>
      <div class="ix-cuad-b"><label class="cond-check"><input type="checkbox" id="ixc-indice" checked> Con índice al principio</label><label class="cond-check"><input type="checkbox" id="ixc-clave2" checked> Con la clave para el docente al final</label></div>
      <div class="lib-foot cgx-foot"><button type="button" class="btn btn-primary" data-ixcgo="docx">Descargar en Word</button><button type="button" class="btn" data-ixcgo="pdf">Descargar en PDF</button></div></div></dialog>`);
    D = $("ixcuad");
    D.addEventListener("click", e => {
      const t = e.target;
      if (t.closest('[data-ixc="cerrar"]')){ cerrarDialogo("ixcuad"); return; }
      const mv = t.closest("[data-ixcmv]"); if (mv){ const [id, d] = mv.dataset.ixcmv.split("|"), i = IXC.orden.indexOf(id), j = i + (+d); if (i >= 0 && j >= 0 && j < IXC.orden.length){ [IXC.orden[i], IXC.orden[j]] = [IXC.orden[j], IXC.orden[i]]; ixcRender(); const b = [...D.querySelectorAll(`[data-ixcmv^="${id}|"]`)].sort((x, y) => (y.dataset.ixcmv.endsWith("|" + d)) - (x.dataset.ixcmv.endsWith("|" + d))).find(x => !x.disabled); if (b) b.focus(); } return; }
      const go = t.closest("[data-ixcgo]"); if (go) ixCuadernillo(go.dataset.ixcgo);
    });
    D.addEventListener("change", e => { const c = e.target.closest("[data-ixcin]"); if (!c) return; if (c.checked) IXC.fuera.delete(c.dataset.ixcin); else IXC.fuera.add(c.dataset.ixcin); ixcRender(); });
  }
  $("ixc-tit").value = $("ixc-tit").value || "Cuadernillo de actividades";
  ixcRender();
  abrirDialogo("ixcuad");
}
async function ixCuadernillo(formato){
  const abierto = $("ixcuad") && $("ixcuad").open;
  const L = (abierto ? ixcLista().filter(im => !IXC.fuera.has(im.id)) : state.images.filter(i => i.src));
  if (!L.length){ toast(abierto ? "Elegí al menos una imagen." : "Todavía no hay imágenes en la planificación."); return; }
  const conClave = abierto ? !!($("ixc-clave2") || {}).checked : !!($("ixc-clave") || {}).checked;
  const conIndice = abierto ? !!($("ixc-indice") || {}).checked : false;
  const titulo = (abierto && ($("ixc-tit").value || "").trim()) || "Cuadernillo de actividades";
  toast("Armando el cuadernillo…");
  const secs = [], claves = [];
  if (conIndice) secs.push({h:"Actividades", body:L.map((im, i) => `${i + 1}. ${im.caption || kindLabel(im)}`).join("\n")});
  for (let k = 0; k < L.length; k++){
    const im = L[k], n = k + 1, salto = k > 0 || conIndice;
    if (im.kind === "dibujo" && im.spec){
      const r = await ixSeccionesFicha({...im.spec, titulo:im.caption || im.spec.titulo, clave:conClave}, n, false);
      r.secs[0].pageBreak = salto; r.secs[0].h = `${n}. ${im.caption || ixTipoNombre(im.spec.tipo)}`;
      secs.push(...r.secs); if (r.clave) claves.push({...r.clave, n});
      continue;
    }
    try { await rasterize(im); } catch (e) { logSilencioso(e); }
    let cons = IX_CONSIGNA_KIND[im.kind] || "Observá la imagen y respondé.", resp = [];
    if (im.kind === "grafico" && im.spec && typeof cgPreguntas === "function"){
      try { const Q = cgPreguntas(im.spec, cgArmar(im.spec)); if (Q.length){ cons = "Observá el gráfico y respondé:\n" + Q.map(q => "- " + q.replace(/\s*\(Respuesta:[^)]*\)\.?/g, "")).join("\n"); resp = Q.map(q => (q.match(/\(Respuesta:\s*([^)]*)\)/) || [])[1]).filter(Boolean); } else cons = "Observá el gráfico y explicá qué relación muestra entre las magnitudes."; } catch (e) { logSilencioso(e); }
    }
    secs.push({h:`${n}. ${im.caption || kindLabel(im)}`, pageBreak:salto, body:cons}, {h:"", sinH:true, onlyFigs:true, figs:[{img:{...im, tam:im.kind === "formula" ? im.tam : "grande"}, n}]}, {h:"Respuestas", sub:[{h:"Escribí tu respuesta", lineas:7}]});
    if (conClave && resp.length) claves.push({n, titulo:im.caption || kindLabel(im), texto:resp.map((x, i) => `${i + 1}. ${x}`).join("\n")});
  }
  if (conClave && claves.length){
    secs.push({h:"Clave para el docente", pageBreak:true, lead:"Estas hojas no se entregan: son para corregir.", sub:claves.filter(c => c.texto).map(c => ({h:`${c.n}. ${c.titulo}`, body:c.texto}))});
    claves.filter(c => c.img).forEach(c => { secs.push({h:`${c.n}. ${c.titulo}`, onlyFigs:true, figs:[{img:c.img, n:c.n}]}); });
  }
  const linea = "________________________", tema = temaVisible() || "la clase";
  const M = {inst:val("institucion"), titulo, subtitulo:tema, faltaSub:"Tema", datos:[["Nombre y apellido", linea], ["Curso", val("curso") || anioSec(val("anio")) || linea], ["Espacio curricular", labelOf("materia") || linea]], secs};
  await bajarDoc(M, `${titulo} - ${tema}`.replace(/[\\/:*?"<>|]+/g, " ").slice(0, 80), formato, formato === "pdf" ? "Cuadernillo descargado en PDF." : "Cuadernillo descargado en Word.");
}
function init109(){
  try {
    document.addEventListener("toggle", e => {
      const d = e.target; if (!(d instanceof Element) || !d.classList.contains("ix-mini") || !d.open) return;
      const c = d.querySelector("#ix-mini-c"); if (c && !c.innerHTML) c.innerHTML = ixMiniaturas();
    }, true);
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.closest("[data-ixcelegir]")){ abrirCuadernillo(); return; }
      const m = t.closest("[data-ixmini]"); if (m){ const s = $("ixf-escena"); if (s){ s.value = m.dataset.ixmini; s.dispatchEvent(new Event("change", {bubbles:true})); const p = $("ixf-prev"); if (p) p.scrollIntoView({block:"nearest"}); toast(`Escena: ${IX_ESCENAS[m.dataset.ixmini].t}.`); } }
    });
  } catch (err) { registrarError("init109", err, "aviso"); }
}

