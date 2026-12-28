/* ============================================================
   Versión 102: Física e Historia más profundas en los seis tipos
   - 14 escenas nuevas: MRUV, tiro horizontal, espejos, circuitos en serie y en paralelo, inducción,
     potencia, conducción, convección y radiación, y acción y reacción; Revolución Francesa, Éxodo Jujeño,
     Batalla de Tucumán, Cruce de los Andes, ferrocarril y modelo agroexportador, y guerras mundiales.
   - Cada tema de Física e Historia trae: error frecuente, ejemplo resuelto (Física) o fuente para analizar
     (Historia) y línea de tiempo con fechas (historia de la ciencia o hechos clave).
   - La lámina los usa de entrada; la línea de tiempo cambia sola entre pasos y fechas.
   ============================================================ */
const ixAuto2 = (x, y, op) => `<g opacity="${op || 1}">${IX_OBJ.auto(x, y)}</g>`;
const ixBola = (x, y, op) => `<circle cx="${x}" cy="${y}" r="12" fill="#f47230" opacity="${op || 1}"/>`;
const ixBombita = (x, y, on) => `<circle cx="${x}" cy="${y}" r="${on ? 26 : 0}" fill="#f2d36b" opacity="0.35"/><circle cx="${x}" cy="${y}" r="13" fill="${on ? "#fff4a8" : "#eeeeee"}" stroke="${IX_TINTA}" stroke-width="2"/><rect x="${x - 7}" y="${y + 12}" width="14" height="9" fill="#9aa5a0"/>`;
const ixPila2 = (x, y) => `<rect x="${x - 14}" y="${y - 30}" width="28" height="60" rx="4" fill="#2b2b2b"/><rect x="${x - 14}" y="${y - 30}" width="28" height="18" rx="4" fill="${IX_BORDES[1]}"/>`;
const ixSoldado = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-6 0 v-22 M6 0 v-22" stroke="#34495e" stroke-width="5"/><rect x="-9" y="-46" width="18" height="26" rx="5" fill="${c}"/><circle cx="0" cy="-54" r="8" fill="${IX_PIEL[0]}"/><path d="M-9 -58 h18 l-3 -8 h-12z" fill="#2b2b2b"/></g>`;
const ixMula = (x, y) => `<ellipse cx="${x}" cy="${y - 18}" rx="18" ry="10" fill="#8a6a4a"/><path d="M${x + 14} ${y - 22} l10 -12 l4 2 l-6 14z" fill="#8a6a4a"/><path d="M${x - 12} ${y - 10} v10 M${x - 4} ${y - 10} v10 M${x + 6} ${y - 10} v10 M${x + 12} ${y - 10} v10" stroke="#5b4a3a" stroke-width="3"/>`;
const ixBandera = (x, y, cols, h) => `<path d="M${x} ${y} v${-(h || 50)}" stroke="#5b4a3a" stroke-width="3"/>` + cols.map((c, i) => `<rect x="${x}" y="${y - (h || 50) + i * 24 / cols.length}" width="34" height="${24 / cols.length}" fill="${c}"/>`).join("");
Object.assign(IX_ESCENAS, {
  mruv:{t:"Un auto que frena: movimiento variado", lugar:"afuera", hablan:[720], dib:N => {
    let o = `<rect x="0" y="330" width="800" height="30" fill="#7a8288"/><path d="M0 345 H800" stroke="#ffffff" stroke-width="2" stroke-dasharray="18 14"/>`;
    [[130, 0.25], [330, 0.4], [480, 0.6], [570, 1]].forEach(([x, op], i) => { o += ixAuto2(x, 334, op) + `<text x="${x}" y="384" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">${i} s</text>`; });
    o += ixPersona2(720, G0, 1, -1, "senala");
    if (N) o += ixRot(230, 214, "21 m", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(405, 214, "15 m", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(525, 214, "9 m", {a:"middle", fs:14, c:IX_NOTA}) + `<path d="M130 226 H570" stroke="${IX_NOTA}" stroke-width="1.5" stroke-dasharray="4 4"/>` + ixRot(350, 150, "en cada segundo recorre menos: la velocidad disminuye", {a:"middle", fs:15, c:IX_NOTA}) + ixNota14(640, 280, 600, 280, "a", 646, 285);
    return o; }},
  horizontal:{t:"Una pelota que cae de la mesa: tiro horizontal", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = `<rect x="180" y="200" width="220" height="14" fill="#a8743f"/><path d="M200 214 v146 M380 214 v146" stroke="#8a5a2b" stroke-width="8"/>`;
    const P = t => [400 + 220 * t, 188 + 160 * t * t];
    [0, 0.25, 0.5, 0.75, 1].forEach((t, i) => { const [x, y] = P(t); o += ixBola(x.toFixed(1), y.toFixed(1), i === 4 ? 1 : 0.35 + i * 0.1); });
    let d = ""; for (let i = 0; i <= 20; i++){ const [x, y] = P(i / 20); d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `; } o += `<path d="${d}" stroke="${IX_SUAVE}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`;
    o += ixPersona2(90, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N){ const [x2, y2] = P(0.5); o += ixFlecha(x2, y2, x2 + 50, y2, IX_NOTA) + ixRot(x2 + 56, y2 + 5, "vx: igual siempre", {fs:14, c:IX_NOTA}) + ixFlecha(x2, y2, x2, y2 + 56, IX_NOTA) + ixRot(x2 - 8, y2 + 50, "vy: aumenta", {a:"end", fs:14, c:IX_NOTA}) + `<path d="M400 372 H620" stroke="${IX_NOTA}" stroke-width="2"/>` + ixRot(510, 392, "alcance", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(290, 186, "sale horizontal", {a:"middle", fs:14, c:IX_NOTA}); }
    return o; }},
  espejo:{t:"La luz en un espejo: ley de la reflexión", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = `<rect x="500" y="80" width="18" height="240" fill="#cfe8f7" stroke="#7aa6c2" stroke-width="3"/><path d="M518 80 v240" stroke="#8a5a2b" stroke-width="6"/><rect x="230" y="102" width="44" height="22" rx="4" fill="#2b2b2b" transform="rotate(20 252 113)"/>`;
    o += `<path d="M270 120 L500 200 L270 280" stroke="#f2a600" stroke-width="4" fill="none"/>` + ixFlecha(380, 158, 420, 172, "#f2a600") + ixFlecha(400, 230, 360, 244, "#f2a600");
    o += ixPersona2(90, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N) o += `<path d="M500 200 H330" stroke="${IX_NOTA}" stroke-width="2" stroke-dasharray="6 5"/>` + ixRot(300, 204, "normal", {a:"end", fs:14, c:IX_NOTA}) + ixRot(400, 140, "rayo incidente", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 280, "rayo reflejado", {a:"middle", fs:14, c:IX_NOTA}) + `<path d="M466 188 A36 36 0 0 0 464 200 M466 212 A36 36 0 0 1 464 200" stroke="${IX_NOTA}" stroke-width="2" fill="none"/>` + ixRot(400, 340, "el ángulo de incidencia es igual al ángulo de reflexión", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(509, 66, "espejo", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  serieparalelo:{t:"Circuitos en serie y en paralelo", lugar:"aula", pizarron:false, hablan:[], dib:N => {
    let o = `<path d="M100 120 H340 V300 H100Z" stroke="${IX_TINTA}" stroke-width="3" fill="none"/>` + ixPila2(100, 210) + ixBombita(180, 120, true).replace('r="26"', 'r="16"') + ixBombita(270, 120, true).replace('r="26"', 'r="16"');
    o += `<path d="M460 120 H700 V300 H460Z M580 120 V300" stroke="${IX_TINTA}" stroke-width="3" fill="none"/>` + ixPila2(460, 210) + ixBombita(580, 200, true) + ixBombita(700, 200, true);
    o += `<text x="220" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="${IX_TINTA}">En serie</text><text x="580" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="${IX_TINTA}">En paralelo</text>`;
    if (N) o += ixRot(220, 330, "un solo camino: brillan menos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(220, 352, "si una se apaga, se apagan las dos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(580, 330, "dos caminos: brillan como si estuvieran solas", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(580, 352, "si una se apaga, la otra sigue", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  induccion:{t:"Un imán que entra en una bobina: inducción", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = ixMesa(200, 600);
    for (let i = 0; i < 9; i++) o += `<ellipse cx="${330 + i * 14}" cy="250" rx="8" ry="34" fill="none" stroke="#c4683f" stroke-width="4"/>`;
    o += `<path d="M330 284 V296 H520 V230 M442 284 V296" stroke="${IX_TINTA}" stroke-width="2" fill="none"/>` + ixBombita(520, 214, true);
    o += `<rect x="200" y="236" width="90" height="28" fill="${IX_BORDES[7]}"/><rect x="200" y="236" width="45" height="28" fill="#2f5fd0"/><text x="222" y="256" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">S</text><text x="268" y="256" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">N</text>` + ixFlecha(220, 220, 290, 220, IX_SUAVE);
    o += ixPersona2(90, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N) o += ixRot(245, 200, "imán en movimiento", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(386, 330, "bobina", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(540, 168, "corriente inducida: se enciende", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "así funcionan los generadores y el dínamo de la bicicleta", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  potencia:{t:"Subir la escalera rápido o despacio: potencia", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = ""; for (let i = 0; i < 7; i++) o += `<rect x="${260 + i * 40}" y="${332 - i * 28}" width="${300 - i * 40}" height="28" fill="#d9d2c4" stroke="#b9b2a4"/>`;
    o += ixEsc(520, 164, 0.7, ixCorredor(520, 164, 0)) + ixPersona2(250, G0, 1, 1) + ixReloj(140, 150, 30, -0.6) + ixReloj(680, 100, 30, 1.2);
    if (N) o += ixRot(140, 106, "20 s", {a:"middle", fs:16, c:IX_NOTA}) + ixRot(680, 56, "5 s", {a:"middle", fs:16, c:IX_NOTA}) + ixRot(30, 40, "mismo trabajo: suben la misma altura", {fs:14, c:IX_NOTA}) + ixRot(620, 170, "más rápido: más potencia", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "potencia = trabajo / tiempo (P = W / t)", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  conveccion:{t:"La olla en la hornalla: conducción, convección y radiación", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = ixMesa(250, 550) + `<rect x="300" y="276" width="200" height="24" rx="4" fill="#5b6762"/>` + [330, 370, 410, 450, 470].map(x => `<path d="M${x} 276 q6 -14 0 -22 q10 8 6 22z" fill="#2f6fb8"/>`).join("");
    o += `<path d="M320 150 H480 V252 Q480 266 466 266 H334 Q320 266 320 252Z" fill="#9ccfee" stroke="#5b6762" stroke-width="4"/><path d="M314 150 h172" stroke="#5b6762" stroke-width="6"/>`;
    o += `<path d="M400 250 V180" stroke="#ec4647" stroke-width="3"/>` + ixFlecha(400, 196, 400, 176, "#ec4647") + `<path d="M400 176 Q440 168 456 200 Q462 236 430 248" stroke="#2f5fd0" stroke-width="3" fill="none"/><path d="M400 176 Q360 168 344 200 Q338 236 370 248" stroke="#2f5fd0" stroke-width="3" fill="none"/>`;
    o += `<path d="M450 140 L560 70" stroke="#9aa5a0" stroke-width="7" stroke-linecap="round"/><path d="M530 88 L560 70" stroke="#ec4647" stroke-width="7" stroke-linecap="round" opacity="0.7"/>`;
    o += `<path d="M270 230 q-10 -10 0 -20 q10 -10 0 -20 M250 240 q-10 -10 0 -20 q10 -10 0 -20" stroke="#f47230" stroke-width="2.5" fill="none"/>` + ixPersona2(90, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N) o += ixRot(548, 56, "conducción: el mango se calienta", {a:"end", fs:14, c:IX_NOTA}) + ixRot(400, 126, "convección: el agua caliente sube", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(230, 176, "radiación: se siente", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(230, 194, "el calor sin tocar", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  accionreaccion:{t:"Dos patinetas que se empujan: acción y reacción", lugar:"afuera", hablan:[330, 470], dib:N => {
    let o = [330, 470].map(x => `<rect x="${x - 40}" y="344" width="80" height="10" rx="5" fill="#8a5a2b"/><circle cx="${x - 26}" cy="358" r="6" fill="#2b2b2b"/><circle cx="${x + 26}" cy="358" r="6" fill="#2b2b2b"/>`).join("");
    o += ixPersona2(330, 344, 0, 1, "empuja") + ixPersona2(470, 344, 1, -1, "empuja") + `<path d="M240 330 h-60 M240 310 h-40 M560 330 h60 M560 310 h40" stroke="${IX_SUAVE}" stroke-width="3" stroke-linecap="round"/>`;
    if (N) o += ixNota14(380, 150, 450, 150, "acción", 456, 155) + ixNota14(420, 170, 350, 170, "reacción", 344, 175, "end") + ixRot(400, 110, "fuerzas iguales y opuestas, en cuerpos distintos", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(400, 384, "por eso los dos se alejan", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  revfrancesa:{t:"La Revolución Francesa (1789)", lugar:"afuera", hablan:[], dib:N => {
    let o = `<rect x="40" y="130" width="230" height="230" fill="#a9a294" stroke="#8a8174" stroke-width="2"/>` + [40, 120, 200].map(x => `<rect x="${x}" y="100" width="70" height="260" fill="#b9b2a4" stroke="#8a8174" stroke-width="2"/>` + [0, 1, 2, 3].map(i => `<rect x="${x + i * 18}" y="90" width="12" height="12" fill="#b9b2a4"/>`).join("")).join("");
    o += ixGente(300, 6, G0, 0.6, 0) + `<path d="M470 260 v-60" stroke="#5b4a3a" stroke-width="3"/><rect x="470" y="200" width="12" height="24" fill="#0055a4"/><rect x="482" y="200" width="12" height="24" fill="#ffffff"/><rect x="494" y="200" width="12" height="24" fill="#ef4135"/>`;
    o += `<rect x="590" y="110" width="170" height="210" fill="#f3e6c4" stroke="#b9a58a" stroke-width="2"/><text x="675" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">DECLARACIÓN DE LOS</text><text x="675" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">DERECHOS DEL HOMBRE</text><text x="675" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">Y DEL CIUDADANO</text>` + [196, 212, 228, 244, 260, 276].map(y => `<path d="M608 ${y} h134" stroke="#8a7a6a" stroke-width="2"/>`).join("");
    if (N) o += ixRot(155, 74, "la Bastilla: 14 de julio de 1789", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(675, 92, "derechos para todos los ciudadanos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "libertad, igualdad, fraternidad: contra la monarquía absoluta", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  exodo:{t:"El Éxodo Jujeño (1812)", lugar:"afuera", hablan:[], dib:N => {
    let o = ixCasa(70, 360, 60, 50) + ixCasa(140, 360, 50, 44) + `<path d="M60 300 q-10 -30 10 -50 q20 -20 0 -50" stroke="#9aa5a0" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.6"/>`;
    [[280, 0], [470, 1]].forEach(([x, k]) => { o += `<path d="M${x - 50} 330 h100 v-40 h-100z" fill="#c9a27a" stroke="#8a5a2b" stroke-width="2"/><path d="M${x - 50} 290 q50 -40 100 0" fill="#f3efe3" stroke="#b9b2a4" stroke-width="2"/><circle cx="${x - 30}" cy="340" r="18" fill="none" stroke="#5b4a3a" stroke-width="5"/><circle cx="${x + 30}" cy="340" r="18" fill="none" stroke="#5b4a3a" stroke-width="5"/>` + ixMula(x + 90, 360); void k; });
    o += ixPersona2(370, G0, 0, 1, "normal", 0.6) + ixPersona2(600, G0, 1, 1, "normal", 0.6) + ixPersona2(650, G0, 2, 1, "normal", 0.5) + ixFlecha(690, 250, 770, 250, IX_SUAVE);
    if (N) o += ixRot(105, 230, "Jujuy queda vacía", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(730, 236, "hacia Tucumán", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 200, "23 de agosto de 1812: el pueblo se retira con Belgrano", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "no dejan nada que le sirva al ejército realista", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  batallatucuman:{t:"La Batalla de Tucumán (1812)", lugar:"afuera", hablan:[], dib:N => {
    let o = `<rect x="0" y="300" width="800" height="60" fill="#c9d9a4"/>` + ixCasa(720, 300, 60, 46) + ixCasa(660, 300, 50, 40);
    for (let i = 0; i < 6; i++) o += ixSoldado(80 + i * 36, 350, "#2f5fd0", 0.9);
    for (let i = 0; i < 6; i++) o += ixSoldado(420 + i * 36, 350, "#c4402f", 0.9);
    o += ixBandera(70, 290, ["#74acdf", "#ffffff", "#74acdf"], 70) + ixBandera(410, 290, ["#c4402f", "#f2c230", "#c4402f"], 70);
    if (N) o += ixRot(180, 180, "Ejército del Norte, con Belgrano", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(520, 180, "ejército realista", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 120, "24 de septiembre de 1812, en el Campo de las Carreras", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(400, 384, "la victoria frenó el avance realista hacia el sur", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(690, 230, "San Miguel de Tucumán", {a:"middle", fs:13});
    return o; }},
  cruceandes:{t:"El Cruce de los Andes (1817)", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M0 360 L160 120 L280 260 L420 70 L560 240 L680 140 L800 300 V360Z" fill="#9fb0a8"/><path d="M380 130 L420 70 L462 130 Q420 116 380 130Z M140 150 L160 120 L184 156Z M650 186 L680 140 L708 182Z" fill="#ffffff"/>`;
    o += `<path d="M40 350 Q200 300 300 320 T520 270 T760 240" stroke="#d9c6a4" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    [[120, 334], [230, 316], [340, 316], [460, 288], [580, 262], [690, 248]].forEach(([x, y], i) => { o += ixMula(x, y) + ixSoldado(x - 2, y - 14, "#2f5fd0", 0.55); void i; });
    if (N) o += ixRot(420, 40, "la cordillera de los Andes", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(220, 260, "Ejército de los Andes, con San Martín", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "enero de 1817: más de 5.000 hombres, con mulas y caballos · Chacabuco: 12 de febrero", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  ferrocarril:{t:"El ferrocarril y el modelo agroexportador", lugar:"afuera", hablan:[], dib:N => {
    let o = ""; for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) o += `<path d="M${30 + c * 18} ${352 - r * 14} v-16 m0 4 l-4 -6 m4 6 l4 -6" stroke="#d9b24a" stroke-width="2.5" fill="none"/>`;
    o += `<path d="M0 300 H800" stroke="#5b4a3a" stroke-width="5"/>` + [260, 340, 420].map(x => `<rect x="${x}" y="250" width="70" height="40" fill="#8a5a2b"/><path d="M${x + 6} 250 q29 -22 58 0" fill="#d9b24a"/><circle cx="${x + 16}" cy="294" r="8" fill="#2b2b2b"/><circle cx="${x + 54}" cy="294" r="8" fill="#2b2b2b"/>`).join("") + `<rect x="500" y="236" width="90" height="54" fill="#2b2b2b"/><rect x="560" y="210" width="30" height="30" fill="#2b2b2b"/><circle cx="520" cy="294" r="12" fill="#5b4a3a"/><circle cx="570" cy="294" r="12" fill="#5b4a3a"/>`;
    o += `<rect x="640" y="300" width="160" height="60" fill="#6fb3e0"/><path d="M660 296 h120 l-14 24 h-92z" fill="#5b6762"/><path d="M700 296 v-60 M740 296 v-50" stroke="#5b4a3a" stroke-width="4"/><path d="M700 240 l30 16 l-30 16z" fill="#f3efe3"/>`;
    if (N) o += ixRot(120, 290, "trigo y carne de la pampa", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(420, 200, "el ferrocarril lleva la producción al puerto", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(720, 220, "barcos a Europa", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "se exportan materias primas y se importan productos industriales", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  guerras:{t:"Las guerras mundiales: trincheras y alianzas", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect width="800" height="360" fill="#dcdfe0"/><path d="M0 280 H800 V360 H0Z" fill="#8a6a4a"/><path d="M0 280 Q200 250 400 280 T800 280" fill="#a9845f"/>`;
    o += `<path d="M40 250 l20 -20 l20 20 l20 -20 l20 20 l20 -20 l20 20 M560 250 l20 -20 l20 20 l20 -20 l20 20 l20 -20 l20 20" stroke="#5b6762" stroke-width="2" fill="none"/>`;
    [300, 360, 420, 480].forEach(x => { o += `<path d="M${x - 14} 292 a14 10 0 0 1 28 0z" fill="#5b6a4a"/><circle cx="${x}" cy="296" r="7" fill="${IX_PIEL[0]}"/>`; });
    o += `<rect x="30" y="60" width="300" height="110" rx="10" fill="#e6f0fb" stroke="#257de0" stroke-width="2"/><rect x="470" y="60" width="300" height="110" rx="10" fill="#fde8e8" stroke="#ec4647" stroke-width="2"/>`;
    o += `<text x="180" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="${IX_TINTA}">1914-1918</text><text x="620" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="${IX_TINTA}">1939-1945</text>`;
    if (N) o += ixRot(180, 122, "Primera Guerra Mundial:", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(180, 142, "guerra de trincheras", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(620, 122, "Segunda Guerra Mundial:", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(620, 142, "Aliados contra el Eje", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "millones de muertos: la paz y los derechos humanos se vuelven un reclamo mundial", {a:"middle", fs:13, c:IX_NOTA});
    return o; }}
});
Object.assign(IX_ESC_AREA, {mruv:"Física", horizontal:"Física", espejo:"Física", serieparalelo:"Física", induccion:"Física", potencia:"Física", conveccion:"Física", accionreaccion:"Física", revfrancesa:"Historia", exodo:"Historia", batallatucuman:"Historia", cruceandes:"Historia", ferrocarril:"Historia", guerras:"Historia"});
Object.keys(IX_ESCENAS).forEach(k => { IX_ESC_NOM[k] = IX_ESCENAS[k].t; });
IX_MINI = "";
const ixTx = (k, e, d1, d2, sit, q, esq, mapa, pasos, info, ideas, pal, error, ejemplo, tiempo, ejTit) => ({...ixT(k, e, d1, d2, sit, q, esq, mapa, pasos, info, ideas, pal), error, ejemplo, tiempo, ejTit});
ixAntes("mru", ixTx(/\bmruv\b|uniformemente variado|aceleracion|frenad|movimiento acelerado|desaceleracion/, "mruv", "", "Frena justo antes de la senda.", "Un auto que viene a 24 m/s (unos 86 km/h) frena al ver el semáforo en rojo y se detiene antes de la senda peatonal.", "¿Cómo cambia la distancia que recorre en cada segundo? ¿Qué significa que la aceleración sea negativa?",
  {forma:"comparacion", col1:"MRU", col2:"MRUV", items:"Velocidad | Constante | Cambia de manera pareja\nAceleración | Cero | Constante\nGráfico v-t | Recta horizontal | Recta inclinada"}, "MRUV | tiene | Aceleración constante\nAceleración | indica cuánto cambia la | Velocidad\nFrenado | es una | Aceleración negativa", "Medir la velocidad inicial\nMedir el tiempo de frenado\nCalcular la aceleración\nCalcular la distancia", "24 | m/s | Velocidad inicial.\n4 | s | Tarda en detenerse.\n6 | m/s² | Desaceleración: 24 / 4.", "En el MRUV la velocidad cambia de manera pareja\nLa aceleración mide ese cambio\nAl frenar, la aceleración es negativa", "aceleración, velocidad, frenado",
  "Creer que acelerar es solo ir más rápido: frenar también es acelerar (con aceleración negativa).", "Un auto pasa de 24 m/s a 0 en 4 s: a = (0 − 24) / 4 = −6 m/s². En cada segundo recorre 21, 15, 9 y 3 m.", "1638 | Galileo estudia el movimiento acelerado\n1687 | Newton relaciona fuerza y aceleración"));
ixAntes("refraccion", ixTx(/reflexion|espejos?|ley de (la )?reflexion|angulo de incidencia/, "espejo", "Si apunto acá, la luz rebota allá.", "Siempre con el mismo ángulo.", "En el aula oscura, el curso apunta una linterna a un espejo y marca en el piso por dónde va el rayo reflejado.", "¿Qué relación hay entre el ángulo con que llega la luz y el ángulo con que sale?",
  {forma:"partes", centro:"Reflexión de la luz", items:"Rayo incidente: el que llega\nRayo reflejado: el que sale\nNormal: perpendicular al espejo\nÁngulo de incidencia = ángulo de reflexión"}, "Reflexión | cambia la | Dirección de la luz\nÁngulo de incidencia | es igual al | Ángulo de reflexión\nEspejo plano | forma una | Imagen virtual", "Oscurecer el aula\nApuntar la linterna al espejo\nMarcar los rayos en el papel\nMedir los ángulos\nComparar", "30 | ° | Ángulo de incidencia del ejemplo.\n30 | ° | Ángulo de reflexión: el mismo.\n1 | normal | Línea perpendicular al espejo.", "La luz rebota en los espejos\nEl ángulo de incidencia es igual al de reflexión\nLos ángulos se miden desde la normal", "reflexión, normal, ángulo",
  "Creer que los ángulos se miden desde el espejo: se miden desde la normal.", "Si la luz llega con 40° respecto de la normal, sale con 40° del otro lado.", "1021 | Alhacén estudia la reflexión, aproximadamente\n1704 | Newton publica Óptica"));
ixAntes("circuito", ixTx(/\bserie\b|paralelo|asociacion de resistencias|resistencias en/, "serieparalelo", "", "", "El curso arma dos circuitos con dos lamparitas cada uno: uno en serie y otro en paralelo.", "¿En cuál brillan más las lámparas? ¿Qué pasa si se quema una?",
  {forma:"comparacion", col1:"Serie", col2:"Paralelo", items:"Caminos | Uno solo | Varios\nSi una se apaga | Se apagan todas | Las otras siguen\nEn casa | Casi no se usa | Así son las instalaciones"}, "Circuito en serie | tiene | Un solo camino\nCircuito en paralelo | tiene | Varios caminos\nCasas | usan circuitos en | Paralelo", "Armar el circuito en serie\nObservar el brillo\nArmar el circuito en paralelo\nComparar\nSacar una lámpara en cada uno", "2 | lámparas | En cada circuito del ejemplo.\n1 | camino | Tiene el circuito en serie.\n220 | V | Tensión de los enchufes de las casas.", "En serie, la corriente tiene un solo camino\nEn paralelo, cada lámpara tiene su camino\nLas casas tienen circuitos en paralelo", "serie, paralelo, resistencia",
  "Creer que en serie la primera lámpara «se lleva» toda la corriente: la corriente es la misma en todo el circuito.", "Dos resistencias de 2 Ω en serie dan 4 Ω; en paralelo, dan 1 Ω.", "1827 | Ohm publica su ley\n1845 | Kirchhoff enuncia sus leyes de los circuitos"));
ixAntes("imanes", ixTx(/induccion|electromagnetismo|generador|dinamo|faraday|corriente inducida|electroiman/, "induccion", "¡Se prendió sin pila!", "Porque el imán se mueve.", "En el laboratorio, el curso mueve un imán dentro de una bobina conectada a un LED.", "¿Por qué se enciende el LED si no hay pila? ¿Qué pasa si el imán queda quieto?",
  {forma:"causas", centro:"Inducción electromagnética", items:"Imán en movimiento\nBobina de cobre", items2:"Corriente inducida\nSe enciende el LED\nAsí funcionan los generadores"}, "Imán en movimiento | induce una | Corriente\nGenerador | transforma | Energía mecánica en eléctrica\nFaraday | descubrió la | Inducción", "Conectar la bobina al LED\nMeter el imán rápido\nObservar el LED\nDejar el imán quieto\nConcluir", "1831 | año | Faraday descubre la inducción.\n0 | corriente | Si el imán está quieto.\n3 | partes | Imán, bobina y circuito.", "Un imán en movimiento produce corriente en una bobina\nSi el imán está quieto, no hay corriente\nLos generadores funcionan así", "inducción, bobina, generador",
  "Creer que el imán quieto produce corriente: hace falta movimiento.", "Si el imán entra y sale 2 veces por segundo, el LED parpadea 4 veces por segundo.", "1820 | Oersted: la corriente produce magnetismo\n1831 | Faraday: el magnetismo en movimiento produce corriente\n1882 | Primeras centrales eléctricas"));
ixAntes("montana", ixTx(/potencia|trabajo mecanico|\bwatts?\b|trabajo y potencia/, "potencia", "", "", "Dos estudiantes suben la misma escalera: uno corriendo y otro caminando. Se toma el tiempo de cada uno.", "¿Quién hizo más trabajo? ¿Quién desarrolló más potencia?",
  {forma:"comparacion", col1:"Rápido", col2:"Despacio", items:"Trabajo | El mismo | El mismo\nTiempo | 5 s | 20 s\nPotencia | Mayor | Menor"}, "Trabajo | es | Fuerza por distancia\nPotencia | es | Trabajo por tiempo\nPotencia | se mide en | Watts", "Medir la altura de la escalera\nPesar a cada estudiante\nTomar el tiempo\nCalcular el trabajo\nCalcular la potencia", "600 | N | Peso de cada estudiante.\n4 | m | Altura de la escalera.\n480 | W | Potencia al subir en 5 s (2.400 J / 5 s).", "El trabajo depende de la fuerza y la distancia\nLa potencia indica qué tan rápido se hace el trabajo\nSe mide en watts", "trabajo, potencia, watt",
  "Creer que el que sube más rápido hace más trabajo: hacen el mismo trabajo, con distinta potencia.", "W = 600 N · 4 m = 2.400 J; en 20 s, P = 2.400 / 20 = 120 W.", "1782 | Watt define el caballo de fuerza\n1882 | El watt se adopta como unidad de potencia"));
ixAntes("calor", ixTx(/conduccion|conveccion|radiacion termica|propagacion del calor|transmision del calor|transferencia de calor/, "conveccion", "¡Me quemé con el mango!", "Es de metal: conduce el calor.", "En la cocina de la escuela, una olla con agua se calienta en la hornalla con una cuchara de metal adentro.", "¿Por qué se calienta el mango de la cuchara? ¿Cómo se calienta toda el agua si el fuego está abajo?",
  {forma:"comparacion", col1:"Forma", col2:"Ejemplo", items:"Conducción | Por contacto | El mango de la cuchara\nConvección | Por corrientes de líquido o gas | El agua que sube y baja\nRadiación | Sin contacto | El calor del Sol o del fuego"}, "Calor | se propaga por | Conducción\nCalor | se propaga por | Convección\nCalor | se propaga por | Radiación", "Poner la olla en la hornalla\nTocar el mango con cuidado\nObservar el agua con colorante\nAcercar la mano sin tocar\nClasificar", "3 | formas | De propagar el calor.\n100 | °C | Hierve el agua al nivel del mar.\n8 | minutos | Tarda en llegar el calor del Sol por radiación, aproximadamente.", "La conducción necesita contacto\nLa convección mueve el líquido o el gas\nLa radiación no necesita materia", "conducción, convección, radiación",
  "Creer que el frío «entra»: lo que pasa es que el calor sale.", "Un mango de metal se calienta más rápido que uno de madera porque el metal conduce mejor.", "1798 | Rumford: el calor no es una sustancia\n1822 | Fourier estudia la conducción del calor"));
ixAntes("fuerzas", ixTx(/tercera ley|accion y reaccion|principio de interaccion|pares de fuerzas/, "accionreaccion", "Yo te empujé a vos...", "¡Pero los dos nos movimos!", "En el patio, dos estudiantes en patineta se empujan con las manos y salen hacia lados opuestos.", "¿Por qué se mueven los dos si solo uno empujó? ¿Las fuerzas se anulan?",
  {forma:"partes", centro:"Tercera ley de Newton", items:"Acción: una fuerza\nReacción: igual y opuesta\nActúan en cuerpos distintos\nNo se anulan"}, "Tercera ley | dice que | Las fuerzas vienen de a pares\nAcción y reacción | actúan en | Cuerpos distintos\nCohete | avanza por | Reacción", "Subirse a las patinetas\nEmpujarse con las manos\nObservar hacia dónde van\nCambiar quién empuja\nConcluir", "2 | fuerzas | Forman el par acción-reacción.\n1687 | año | Newton publica sus leyes.\n0 | fuerzas | Se anulan: actúan en cuerpos distintos.", "Las fuerzas aparecen de a pares\nSon iguales y opuestas\nActúan en cuerpos distintos", "acción, reacción, interacción",
  "Creer que acción y reacción se anulan: actúan sobre cuerpos distintos.", "Si una persona empuja con 50 N, recibe 50 N en sentido contrario.", "1687 | Newton publica la tercera ley\n1926 | Goddard lanza el primer cohete de combustible líquido"));
IX_TEMAS.push(ixTx(/tiro horizontal|lanzamiento horizontal/, "horizontal", "Se fue derechito y después bajó.", "No: bajó desde el principio.", "Una pelota rueda por la mesa, llega al borde y cae al piso.", "¿Qué pasa con la velocidad horizontal mientras cae? ¿Qué cambia si la mesa es más alta?",
  {forma:"partes", centro:"Tiro horizontal", items:"Sale con velocidad horizontal\nHorizontal: MRU\nVertical: caída libre\nTrayectoria: media parábola"}, "Tiro horizontal | combina | MRU y caída libre\nVelocidad horizontal | es | Constante\nVelocidad vertical | aumenta por la | Gravedad", "Hacer rodar la pelota\nMarcar dónde cae\nMedir la altura de la mesa\nMedir el alcance\nCalcular el tiempo", "1 | s | Tarda en caer desde 5 m de altura.\n3 | m | Alcance si sale a 3 m/s.\n10 | m/s² | Valor de g en los ejercicios.", "La velocidad horizontal no cambia\nLa vertical aumenta como en la caída libre\nCae al mismo tiempo que una pelota soltada desde la misma altura", "alcance, componentes, parábola",
  "Creer que la pelota primero avanza derecho y después cae: cae desde el primer momento.", "Desde 5 m de altura tarda 1 s (5 = 5 · 1²); si sale a 3 m/s, llega a 3 m.", "1638 | Galileo: el movimiento horizontal y el vertical son independientes"));
/* Historia */
ixAntes("industrial", ixTx(/revolucion francesa|bastilla|derechos del hombre|\b1789\b|monarquia absoluta|absolutismo/, "revfrancesa", "", "", "El curso lee algunos artículos de la Declaración de los Derechos del Hombre y del Ciudadano de 1789.", "¿Contra qué se rebelaron los franceses? ¿Qué ideas de la Revolución llegaron al Río de la Plata?",
  {forma:"causas", centro:"Revolución Francesa", items:"Monarquía absoluta\nDesigualdad entre estamentos\nIdeas de la Ilustración", items2:"Declaración de derechos\nFin de los privilegios\nInfluencia en las revoluciones americanas"}, "Revolución Francesa | se inspiró en la | Ilustración\nRevolución Francesa | proclamó | Derechos\nIdeas revolucionarias | llegaron al | Río de la Plata", "Crisis de la monarquía\nToma de la Bastilla\nDeclaración de derechos\nRepública\nNapoleón", "1789 | año | Toma de la Bastilla, el 14 de julio.\n1792 | año | Se proclama la república.\n3 | lemas | Libertad, igualdad y fraternidad.", "La Revolución Francesa terminó con la monarquía absoluta en Francia\nProclamó derechos para los ciudadanos\nSus ideas inspiraron a los revolucionarios de Mayo", "Ilustración, derechos, república",
  "Creer que la Revolución dio derechos a todos: las mujeres y los esclavos de las colonias quedaron afuera al principio.", "Artículo 1: «Los hombres nacen y permanecen libres e iguales en derechos».", "1776 | Independencia de Estados Unidos\n1789 | Toma de la Bastilla\n1792 | República\n1799 | Napoleón toma el poder\n1810 | Revolución de Mayo", "Fuente para analizar"));
ixAntes("casahistorica", ixTx(/exodo jujeno|\bexodo\b/, "exodo", "", "", "En agosto de 1812, el pueblo de Jujuy abandona la ciudad junto al ejército de Belgrano.", "¿Por qué el pueblo se fue y no dejó nada? ¿Qué relación tiene el Éxodo con la Batalla de Tucumán?",
  {forma:"causas", centro:"Éxodo Jujeño", items:"Avance del ejército realista\nOrden de Belgrano", items2:"La ciudad queda vacía\nEl enemigo no encuentra recursos\nBatalla de Tucumán"}, "Éxodo Jujeño | ordenado por | Belgrano\nPueblo jujeño | se retiró hacia | Tucumán\nÉxodo | preparó la | Batalla de Tucumán", "Avanzan los realistas\nBelgrano ordena la retirada\nEl pueblo sale con todo\nLlegan a Tucumán", "1812 | año | Éxodo Jujeño, el 23 de agosto.\n1812 | año | Batalla de Tucumán, el 24 de septiembre.\n300 | km | Entre Jujuy y Tucumán, aproximadamente.", "El pueblo de Jujuy se retiró con el ejército\nNo dejaron nada que le sirviera al enemigo\nFue un gran sacrificio colectivo", "éxodo, retirada, sacrificio",
  "Creer que fue solo una retirada militar: participó todo el pueblo.", "El bando de Belgrano del 29 de julio de 1812 que ordenaba la retirada.", "1810 | Revolución de Mayo\n1812 | 23 de agosto: Éxodo Jujeño\n1812 | 24 de septiembre: Batalla de Tucumán\n1813 | Batalla de Salta", "Fuente para analizar"));
ixAntes("casahistorica", ixTx(/batalla de tucuman|campo de las carreras|belgrano|virgen de la merced|batalla de salta/, "batallatucuman", "", "", "El 24 de septiembre de 1812, el Ejército del Norte enfrenta a los realistas en las afueras de San Miguel de Tucumán.", "¿Por qué Belgrano decidió quedarse en Tucumán? ¿Qué importancia tuvo esta batalla?",
  {forma:"causas", centro:"Batalla de Tucumán", items:"Avance realista desde el Alto Perú\nApoyo del pueblo tucumano", items2:"Victoria del Ejército del Norte\nSe frena el avance realista\nBatalla de Salta en 1813"}, "Batalla de Tucumán | ganada por el | Ejército del Norte\nEjército del Norte | conducido por | Belgrano\nVictoria | frenó a los | Realistas", "Éxodo Jujeño\nBelgrano decide resistir\nBatalla en el Campo de las Carreras\nVictoria\nBatalla de Salta", "1812 | año | Batalla de Tucumán, el 24 de septiembre.\n1813 | año | Batalla de Salta, el 20 de febrero.\n24 | de septiembre | Se recuerda en Tucumán cada año.", "La batalla se dio en el Campo de las Carreras\nBelgrano desobedeció la orden de retirarse\nLa victoria salvó a la revolución en el norte", "Ejército del Norte, realistas, victoria",
  "Creer que la batalla fue en la plaza: fue en el Campo de las Carreras, en las afueras de la ciudad.", "El parte de batalla que Belgrano envió al gobierno.", "1812 | Éxodo Jujeño\n1812 | Batalla de Tucumán\n1813 | Batalla de Salta\n1816 | Independencia en Tucumán", "Fuente para analizar"));
ixAntes("casahistorica", ixTx(/cruce de los andes|san martin|ejercito de los andes|chacabuco|maipu|campana libertadora/, "cruceandes", "", "", "En enero de 1817, el Ejército de los Andes cruza la cordillera desde Mendoza hacia Chile.", "¿Por qué San Martín decidió cruzar los Andes? ¿Qué dificultades tuvieron que enfrentar?",
  {forma:"proceso", items:"Preparación en Mendoza\nCruce de la cordillera\nBatalla de Chacabuco\nBatalla de Maipú\nCampaña al Perú"}, "Ejército de los Andes | conducido por | San Martín\nCruce | se hizo desde | Mendoza\nChacabuco | liberó a | Chile", "Preparar el ejército en Mendoza\nCruzar por varios pasos\nVencer en Chacabuco\nVencer en Maipú\nLlegar al Perú", "1817 | año | Cruce de los Andes.\n5.000 | hombres | Formaban el ejército, aproximadamente.\n1818 | año | Batalla de Maipú.", "San Martín cruzó los Andes para liberar Chile y el Perú\nFue una gran hazaña de organización\nParticipó todo el pueblo de Cuyo", "Ejército de los Andes, cordillera, libertad",
  "Creer que cruzaron por un solo paso: lo hicieron por varios a la vez.", "Las cartas de San Martín sobre la preparación del ejército.", "1814 | San Martín gobernador de Cuyo\n1817 | Cruce de los Andes\n1817 | Chacabuco\n1818 | Maipú\n1821 | Independencia del Perú", "Fuente para analizar"));
ixAntes("inmigracion", ixTx(/ferrocarril|modelo agroexportador|granero del mundo|exportacion de cereales|generacion del 80|division internacional del trabajo/, "ferrocarril", "", "", "A fines del siglo XIX, el tren lleva el trigo y la carne de la pampa hasta el puerto de Buenos Aires.", "¿Qué exportaba la Argentina y qué importaba? ¿Por qué las vías iban hacia el puerto?",
  {forma:"causas", centro:"Modelo agroexportador", items:"Tierras fértiles de la pampa\nDemanda de alimentos en Europa\nInmigración y capitales", items2:"Ferrocarriles hacia el puerto\nCrecimiento económico\nDependencia de las exportaciones"}, "Modelo agroexportador | vendía | Materias primas\nFerrocarril | llevaba la producción al | Puerto\nArgentina | compraba | Productos industriales", "Producción en la pampa\nTransporte en tren\nPuerto de Buenos Aires\nBarcos a Europa\nImportación de manufacturas", "1857 | año | Primer ferrocarril argentino.\n1876 | año | El tren llega a Tucumán.\n1880 | año | Comienza el auge del modelo agroexportador.", "La Argentina exportaba materias primas e importaba manufacturas\nEl ferrocarril unía las zonas productoras con el puerto\nLa economía dependía de las ventas al exterior", "exportación, ferrocarril, materias primas",
  "Creer que el tren unía todas las provincias entre sí: casi todas las vías iban hacia el puerto de Buenos Aires.", "Un mapa de las líneas de ferrocarril en 1910.", "1857 | Primer ferrocarril\n1876 | El tren llega a Tucumán\n1880 | Federalización de Buenos Aires\n1910 | Centenario", "Fuente para analizar"));
ixAntes("crisis30", ixTx(/guerras? mundial|primera guerra|segunda guerra|trincheras|potencias del eje|\baliados\b|holocausto/, "guerras", "", "", "El curso compara las dos guerras mundiales del siglo XX y sus consecuencias.", "¿Qué tuvieron en común y en qué se diferenciaron las dos guerras mundiales? ¿Qué consecuencias dejaron?",
  {forma:"comparacion", col1:"Primera Guerra", col2:"Segunda Guerra", items:"Años | 1914-1918 | 1939-1945\nBandos | Triple Entente y Potencias Centrales | Aliados y Eje\nConsecuencias | Fin de imperios | ONU y Guerra Fría"}, "Guerras mundiales | enfrentaron a | Potencias\nSegunda Guerra | terminó en | 1945\nONU | se creó para | La paz", "1914: comienza la Primera Guerra\n1918: armisticio\n1939: comienza la Segunda\n1945: fin de la guerra y creación de la ONU", "1914 | año | Comienza la Primera Guerra Mundial.\n1939 | año | Comienza la Segunda Guerra Mundial.\n1945 | año | Termina la guerra y se crea la ONU.", "Las guerras mundiales involucraron a muchos países\nCausaron millones de muertes\nDespués se creó la ONU para mantener la paz", "guerra mundial, alianzas, paz",
  "Creer que la Argentina participó con soldados en las guerras mundiales: fue neutral casi hasta el final de la Segunda.", "Una foto de la firma de la Carta de las Naciones Unidas (1945).", "1914 | Primera Guerra Mundial\n1918 | Armisticio\n1939 | Segunda Guerra Mundial\n1945 | Fin de la guerra y creación de la ONU\n1948 | Declaración Universal de los Derechos Humanos", "Fuente para analizar"));

/* ---------- Error frecuente, ejemplo y línea de tiempo para los temas de antes ---------- */
const IX_EXTRA = {
  tiro:["Creer que en el punto más alto la aceleración es cero: la gravedad sigue actuando.", "Una pelota lanzada a 20 m/s tarda 2 s en llegar arriba (t = v / g = 20 / 10).", "1590 | Galileo estudia la caída de los cuerpos, aproximadamente\n1638 | Galileo publica sus estudios sobre el movimiento\n1687 | Newton publica los Principia"],
  caida:["Creer que los cuerpos más pesados caen más rápido.", "Una piedra que cae desde 20 m tarda 2 s (h = 5 · t², 20 = 5 · 4).", "1638 | Galileo: sin aire, todos los cuerpos caen igual\n1687 | Newton explica la gravedad\n1971 | En la Luna, un martillo y una pluma caen juntos"],
  mru:["Confundir rapidez con aceleración: en el MRU la velocidad no cambia.", "Un colectivo recorre 120 km en 2 h: v = 120 / 2 = 60 km/h.", "1638 | Galileo define el movimiento uniforme\n1687 | Newton enuncia el principio de inercia"],
  fuerzas:["Creer que si no hay fuerza el cuerpo se detiene: puede seguir con velocidad constante.", "Una fuerza de 20 N sobre una caja de 4 kg produce a = F / m = 5 m/s².", "1638 | Galileo y la inercia\n1687 | Newton publica sus tres leyes\n1798 | Cavendish mide la gravitación en el laboratorio"],
  plano:["Creer que la fuerza normal siempre es igual al peso.", "Sin rozamiento, en una rampa de 30° una caja acelera a 5 m/s² (10 · 1/2).", "1586 | Stevin estudia el plano inclinado\n1604 | Galileo usa planos inclinados para estudiar la caída, aproximadamente"],
  hamaca:["Creer que el período depende de cuánto se empuja: depende del largo.", "Un péndulo de 1 m tarda unos 2 s en ir y volver.", "1583 | Galileo observa una lámpara que oscila, según la tradición\n1656 | Huygens construye el reloj de péndulo\n1851 | Foucault muestra la rotación de la Tierra con un péndulo"],
  subeybaja:["Creer que siempre gana el más pesado: también importa la distancia al apoyo.", "300 N a 2 m equilibran 600 N a 1 m (300 · 2 = 600 · 1).", "250 a. C. | Arquímedes enuncia la ley de la palanca, aproximadamente\n1586 | Stevin estudia el equilibrio"],
  circuito:["Creer que la corriente se gasta en la lámpara: la misma corriente vuelve a la pila.", "Con 12 V y 4 Ω circulan 3 A (I = V / R).", "1800 | Volta inventa la pila\n1827 | Ohm publica su ley\n1879 | Edison presenta su lámpara incandescente"],
  calor:["Creer que calor y temperatura son lo mismo.", "Para calentar 1 kg de agua 10 °C hacen falta unas 10 kcal.", "1724 | Fahrenheit publica su escala\n1742 | Celsius propone su escala\n1845 | Joule mide el equivalente mecánico del calor"],
  estados:["Creer que las burbujas del agua que hierve son aire: son vapor de agua.", "El hielo se derrite a 0 °C y el agua hierve a 100 °C, al nivel del mar.", "1662 | Boyle estudia los gases\n1808 | Dalton propone su teoría atómica"],
  trueno:["Creer que el sonido viaja en el vacío.", "Si el trueno llega 3 s después del relámpago, la tormenta está a unos 1.000 m (340 · 3).", "1636 | Mersenne mide la velocidad del sonido, aproximadamente\n1877 | Edison inventa el fonógrafo"],
  sombra:["Creer que la sombra es un reflejo del objeto: es la zona a donde no llega la luz.", "Un palo de 1 m da 2 m de sombra; un árbol con 10 m de sombra mide 5 m.", "600 a. C. | Tales mide una pirámide con su sombra, según la tradición"],
  flotacion:["Creer que lo pesado siempre se hunde: un barco de acero flota.", "Un cuerpo que desaloja 2 litros de agua recibe un empuje de unos 20 N.", "250 a. C. | Arquímedes enuncia su principio, aproximadamente"],
  montana:["Creer que la energía se gasta y desaparece: se transforma.", "Un carrito de 100 kg a 20 m de altura tiene 20.000 J de energía potencial (100 · 10 · 20).", "1807 | Young usa la palabra «energía»\n1847 | Helmholtz enuncia la conservación de la energía"],
  imanes:["Creer que los imanes atraen todos los metales: el aluminio y el cobre no.", "Si cortás un imán por la mitad, obtenés dos imanes, cada uno con norte y sur.", "1269 | Peregrinus describe los polos del imán\n1600 | Gilbert: la Tierra es un gran imán\n1820 | Oersted: la corriente desvía la brújula"],
  dilatacion:["Creer que al dilatarse un cuerpo aumenta su masa: aumenta su volumen.", "Un riel de acero de 100 m se alarga unos 4 cm si se calienta 30 °C."],
  tirooblicuo:["Creer que en el punto más alto la velocidad es cero: queda la componente horizontal.", "Con 20 m/s a 45°, sin aire, la pelota llega a 40 m (v² / g = 400 / 10).", "1638 | Galileo: la trayectoria es una parábola"],
  refraccion:["Creer que el lápiz se dobla de verdad.", "La luz va a 300.000 km/s en el aire y a unos 225.000 km/s en el agua: por eso se desvía.", "1021 | Alhacén escribe su Libro de óptica, aproximadamente\n1621 | Snell encuentra la ley de la refracción\n1704 | Newton publica Óptica"],
  electrostatica:["Creer que al frotar se crean cargas: solo pasan electrones de un cuerpo a otro.", "El globo frotado con el pelo gana electrones y queda con carga negativa.", "600 a. C. | Tales observa que el ámbar frotado atrae objetos\n1785 | Coulomb mide la fuerza entre cargas\n1897 | Thomson descubre el electrón"],
  polea:["Creer que una polea fija reduce la fuerza: solo cambia su dirección.", "Con una polea móvil, para subir 200 N alcanza con 100 N, sin rozamiento.", "250 a. C. | Arquímedes usa poleas compuestas, según la tradición"],
  presion:["Creer que la presión es lo mismo que la fuerza.", "600 N sobre 200 cm² dan 3 N/cm²; sobre 1 cm², 600 N/cm².", "1643 | Torricelli mide la presión del aire\n1647 | Pascal estudia la presión"],
  calesita:["Creer que hay una fuerza que empuja hacia afuera: lo que hay es inercia.", "Si da una vuelta en 8 s con 4 m de radio, el borde va a unos 3 m/s (2 · 3 · 4 / 8).", "1673 | Huygens estudia la fuerza centrípeta\n1687 | Newton explica las órbitas"],
  lupa:["Creer que la lupa produce luz: solo concentra la que llega.", "Una lupa de 10 cm de distancia focal concentra la luz a 10 cm de la lente.", "1608 | Primeros telescopios con lentes\n1609 | Galileo apunta su telescopio al cielo"],
  ondas:["Creer que la onda lleva la soga: lleva energía.", "Con λ = 2 m y 3 ondas por segundo, v = λ · f = 6 m/s.", "1678 | Huygens: la luz como onda\n1801 | Young: experimento de la doble rendija\n1887 | Hertz produce ondas de radio"],
  referencia:["Creer que existe un reposo absoluto.", "Si caminás a 1 m/s hacia adelante en un tren que va a 20 m/s, para la estación vas a 21 m/s.", "1632 | Galileo: el ejemplo del barco\n1905 | Einstein: relatividad especial"],
  energiatrans:["Creer que la energía se gasta: se transforma y parte se degrada en calor.", "Una lámpara LED de 10 W usa 10 J por segundo.", "1847 | Helmholtz: conservación de la energía\n1882 | Primera central eléctrica de Edison"],
  pascal:["Creer que la presión depende de la forma del recipiente: depende de la profundidad.", "A 10 m de profundidad en el agua, la presión aumenta 1 atmósfera.", "1643 | Torricelli mide la presión atmosférica\n1648 | Pascal: experimento del Puy de Dôme\n1653 | Pascal enuncia su principio, aproximadamente"],
  maquinatermica:["Creer que una máquina puede convertir todo el calor en trabajo.", "Si un motor recibe 100 J de calor y entrega 30 J de trabajo, su rendimiento es 30 %.", "1712 | Newcomen construye su máquina de vapor\n1769 | Watt la mejora\n1824 | Carnot estudia el rendimiento"],
  atomo:["Creer que el átomo es una bolita maciza: casi todo es vacío.", "El oxígeno tiene 8 protones en el núcleo y 8 electrones.", "1897 | Thomson descubre el electrón\n1911 | Rutherford descubre el núcleo\n1913 | Modelo de Bohr\n1932 | Chadwick descubre el neutrón"],
  nuclear:["Creer que una central nuclear puede explotar como una bomba.", "Un gramo de uranio puede dar tanta energía como más de una tonelada de carbón.", "1896 | Becquerel descubre la radiactividad\n1938 | Se descubre la fisión nuclear\n1974 | Funciona Atucha I"],
  relatividad:["Creer que la relatividad dice que todo es relativo: la velocidad de la luz es la misma para todos.", "La luz tarda unos 8 minutos en llegar del Sol a la Tierra.", "1887 | Michelson y Morley no detectan el «éter»\n1905 | Einstein: relatividad especial\n1915 | Einstein: relatividad general"],
  matriz:["Creer que la electricidad es una fuente de energía: es una forma de transportarla.", "Si 54 de cada 100 unidades de energía vienen del gas, el gas es más de la mitad.", "1907 | Petróleo en Comodoro Rivadavia\n1922 | Se crea YPF\n1974 | Funciona Atucha I"],
  sistemasolar:["Creer que en verano la Tierra está más cerca del Sol: las estaciones se deben a la inclinación del eje.", "La luz del Sol tarda unos 8 minutos en llegar a la Tierra.", "1543 | Copérnico: el Sol en el centro\n1609 | Kepler y Galileo\n1969 | Llegada a la Luna"],
  cabildo:["Creer que el 25 de mayo de 1810 se declaró la independencia: se formó la Primera Junta.", "El acta del Cabildo del 25 de mayo de 1810.", "1806 | Primera invasión inglesa\n1808 | Napoleón invade España\n1810 | 22 de mayo: Cabildo abierto\n1810 | 25 de mayo: Primera Junta", 1],
  casahistorica:["Creer que la Independencia se declaró en Buenos Aires: fue en San Miguel de Tucumán.", "El Acta de la Independencia del 9 de julio de 1816.", "1812 | Batalla de Tucumán\n1813 | Asamblea del Año XIII\n1816 | 9 de julio: Independencia\n1817 | Cruce de los Andes", 1],
  inmigracion:["Creer que todos los inmigrantes fueron al campo: muchos se quedaron en las ciudades.", "Una foto de un conventillo de Buenos Aires.", "1876 | Ley de Inmigración\n1895 | Segundo censo nacional\n1914 | Tercer censo: 3 de cada 10 habitantes son extranjeros", 1],
  ingenio:["Creer que el azúcar fue solo una actividad económica: marcó la vida social de Tucumán.", "Testimonios de trabajadores de un ingenio cerrado.", "1876 | Llega el ferrocarril a Tucumán\n1966 | Cierran 11 ingenios", 1],
  quilmes:["Creer que los pueblos originarios desaparecieron: hoy hay comunidades en Tucumán.", "Los restos arqueológicos de la Ciudad Sagrada de Quilmes.", "1535 | Llegan los primeros españoles al noroeste, aproximadamente\n1630 | Gran alzamiento calchaquí\n1666 | Los quilmes son trasladados a Buenos Aires", 1],
  fuentes:["Creer que una sola fuente cuenta «toda la verdad».", "La entrevista a una vecina que fue alumna de la escuela.", "3000 a. C. | Aparece la escritura, aproximadamente\n476 | Fin de la Edad Antigua\n1453 | Fin de la Edad Media\n1789 | Comienza la Edad Contemporánea", 1],
  primeras:["Creer que los humanos convivieron con los dinosaurios.", "Una punta de flecha de piedra.", "10.000 a. C. | Comienza la agricultura, aproximadamente\n3000 a. C. | Aparece la escritura en Mesopotamia", 1],
  grecia:["Creer que en Atenas votaba todo el pueblo: solo los varones ciudadanos.", "El discurso fúnebre de Pericles, según Tucídides.", "509 a. C. | República romana\n508 a. C. | Reformas de Clístenes\n27 a. C. | Imperio romano\n476 | Cae el Imperio romano de Occidente", 1],
  feudal:["Creer que en la Edad Media no había ciudades ni comercio.", "Un contrato de vasallaje.", "476 | Comienza la Edad Media\n800 | Carlomagno, emperador\n1348 | Peste negra\n1453 | Fin de la Edad Media", 1],
  potosi:["Creer que la conquista fue solo militar: también fue económica y religiosa.", "Las cuentas de la plata enviada a España.", "1545 | Cerro Rico de Potosí\n1565 | Fundación de San Miguel de Tucumán en Ibatín\n1573 | El virrey Toledo organiza la mita\n1776 | Virreinato del Río de la Plata", 1],
  industrial:["Creer que la Revolución Industrial fue un hecho de un día: fue un proceso largo.", "Un grabado de niños trabajando en una fábrica textil inglesa.", "1769 | Máquina de vapor de Watt\n1825 | Primer ferrocarril de pasajeros\n1857 | Primer ferrocarril argentino", 1],
  rosas:["Creer que federales y unitarios eran partidos políticos como los de hoy.", "El texto del Pacto Federal de 1831.", "1820 | Caída del Directorio\n1829 | Rosas gobernador\n1831 | Pacto Federal\n1852 | Caseros", 1],
  constitucion:["Creer que la Constitución de 1853 nunca cambió: se reformó varias veces.", "El Preámbulo de la Constitución Nacional.", "1852 | Acuerdo de San Nicolás\n1853 | Sanción de la Constitución\n1860 | Reforma e incorporación de Buenos Aires\n1994 | Última reforma", 1],
  saenzpena:["Creer que desde 1912 votaban todos: las mujeres votaron desde 1951.", "El texto de la Ley 8.871.", "1890 | Revolución del Parque\n1912 | Ley Sáenz Peña\n1916 | Yrigoyen presidente\n1947 | Ley de voto femenino", 1],
  crisis30:["Creer que la crisis de 1929 solo afectó a Estados Unidos.", "Una foto de una olla popular en los años treinta.", "1929 | Crisis mundial\n1930 | Golpe de Estado\n1933 | Pacto Roca-Runciman\n1943 | Fin de la década infame", 1],
  peronismo:["Creer que el peronismo se explica con una sola mirada: hay interpretaciones diferentes.", "Fotos de la Plaza de Mayo el 17 de octubre de 1945.", "1943 | Golpe de Estado\n1945 | 17 de octubre\n1946 | Perón presidente\n1949 | Reforma constitucional\n1955 | Golpe de Estado", 1],
  cordobazo:["Creer que fue solo un hecho de Córdoba: hubo puebladas en otras provincias, como el Tucumanazo.", "Testimonios de obreros y estudiantes que participaron.", "1955 | Golpe y proscripción del peronismo\n1966 | Golpe de Onganía\n1969 | Cordobazo\n1970 | Tucumanazo\n1973 | Vuelven las elecciones", 1],
  guerrafria:["Creer que fue una guerra directa entre Estados Unidos y la Unión Soviética.", "Fotos del Muro de Berlín.", "1945 | Fin de la Segunda Guerra\n1959 | Revolución Cubana\n1961 | Muro de Berlín\n1969 | Llegada a la Luna\n1989 | Cae el Muro", 1],
  memoria:["Creer que la memoria es solo del pasado: es un compromiso con el presente.", "El informe Nunca Más (CONADEP, 1984).", "1976 | Golpe del 24 de marzo\n1977 | Rondas de las Madres\n1983 | Vuelve la democracia\n1984 | Nunca Más\n1985 | Juicio a las Juntas", 1],
  malvinas:["Creer que el reclamo por Malvinas empezó en 1982: empezó en 1833.", "Testimonios de veteranos de Malvinas.", "1833 | Ocupación británica\n1982 | 2 de abril: comienza la guerra\n1982 | 14 de junio: termina la guerra\n1994 | La Constitución incluye el reclamo de soberanía", 1],
  democracia83:["Creer que la democracia es solo votar.", "El discurso de asunción del 10 de diciembre de 1983.", "1983 | Elecciones\n1985 | Juicio a las Juntas\n1994 | Reforma constitucional\n2001 | Crisis\n2023 | 40 años de democracia", 1]
};
Object.entries(IX_EXTRA).forEach(([e, [error, ejemplo, tiempo, his]]) => { const T = IX_TEMAS.find(t => t.e === e); if (!T) return; T.error = T.error || error; T.ejemplo = T.ejemplo || ejemplo; if (tiempo) T.tiempo = T.tiempo || tiempo; if (his) T.ejTit = "Fuente para analizar"; });

/* ---------- Valores de partida con los datos nuevos ---------- */
function ixDefectoV103(tipo){
  const S = ixDefectoV101(tipo), T = ixTemaDatos();
  if (!T) return S;
  if (tipo === "lamina"){ if (T.error) S.error = T.error; if (T.ejemplo){ S.ejemplo = T.ejemplo; if (T.ejTit) S.ejTit = T.ejTit; } }
  if (tipo === "linea" && T.tiempo && IX_ESC_AREA[T.e] === "Historia" && !(typeof hisTemas === "function" && hisTemas()[0])){ S.modo = "tiempo"; S.items = T.tiempo; S.titulo = `Línea de tiempo: ${ixTema()}`; }
  return S;
}
function init115(){
  try {
    IX_MINI = "";
    document.addEventListener("change", e => {
      const t = e.target; if (!(t instanceof Element) || t.id !== "ixf-modo" || !IX.spec) return;
      const T = ixTemaDatos(); if (!T) return;
      const S = ixDesdeForm(), conFecha = /\|/.test(S.items || "");
      if ((S.modo === "tiempo" || S.modo === "periodos") && !conFecha && T.tiempo) S.items = T.tiempo;
      else if (S.modo === "pasos" && conFecha && T.pasos) S.items = T.pasos;
      else return;
      IX.spec = S; const c = $("ixf-campos"); if (c) c.innerHTML = ixCampos(S); ixPrevia();
    });
  } catch (err) { registrarError("init115", err, "aviso"); }
}

/* ============================================================
   Versión 103: escenas de Historia más fieles a cada época
   - Personajes con ropa de época: vecinos de 1810, ciudadanos de Atenas, campesinos y señor feudal,
     mitayos, inmigrantes, gauchos federales y unitarios, votantes de 1916, obreros, estudiantes,
     sans-culottes y soldados de las guerras mundiales.
   - Escenas rehechas para que la imagen muestre lo que dice la situación (Atenas, feudo, Potosí,
     unitarios y federales, Ley Sáenz Peña, crisis del 30, 17 de octubre, Cordobazo, guerras mundiales...).
   - Rótulos que ya no se pisan con el sol, las nubes ni los dibujos.
   ============================================================ */
const IX_EPOCA = {
  vecino:{tela:"#2c3e66", pant:"#3b3f4f", levita:1, camisa:"#ffffff", corbata:"#ffffff", som:"galera"},
  vecino2:{tela:"#5b3a2a", pant:"#3b3f4f", levita:1, camisa:"#ffffff", corbata:"#ffffff", som:"galera"},
  dama:{tela:"#8e4a5c", falda:"#8e4a5c", chal:"#2b2b2b", som:"peineta", pelo:"rodete"},
  dama2:{tela:"#3d6a7a", falda:"#3d6a7a", chal:"#f3efe3", som:"peineta", pelo:"rodete"},
  griego:{tela:"#f4efe2", manga:"piel", pant:"piel", chiton:"#c9b98f", pelo:"barba", sandalia:1},
  griego2:{tela:"#e7dcc0", manga:"piel", pant:"piel", chiton:"#9a7a4a", pelo:"barba", sandalia:1},
  meteco:{tela:"#9fb4c8", manga:"piel", pant:"piel", chiton:"#5b6f86", pelo:"barba", sandalia:1},
  griega:{tela:"#e9d6b8", manga:"piel", falda:"#e9d6b8", chal:"#b9573a", pelo:"rodete"},
  esclavo:{tela:"#b9a27a", manga:"piel", pant:"piel", tunica:"#8a7450", sandalia:1},
  campesino:{tela:"#8a6a44", pant:"#6b5a44", tunica:"#5b4a34", som:"capucha", somc:"#6b5038"},
  campesina:{tela:"#7a6a50", falda:"#7a6a50", som:"cofia", somc:"#efe6d2"},
  senor:{tela:"#3d5a99", pant:"#2f2f3f", capa:"#a83232", tunica:"#f2c230", som:"boina", somc:"#7a2a2a", botas:"#3b2a20", pelo:"barba"},
  mitayo:{tela:"#d8cfc0", pant:"#d8cfc0", poncho:"#a2412f", som:"chullo"},
  mitayo2:{tela:"#d8cfc0", pant:"#d8cfc0", poncho:"#5b6f86", guarda:"#f3efe3", som:"chullo"},
  capataz:{tela:"#5b3a2a", pant:"#3b3f4f", camisa:"#ffffff", som:"sombrero", somc:"#2b2b2b", botas:"#2b2b2b", pelo:"barba"},
  inmigrante:{tela:"#6b6255", manga:"#e9e4d8", pant:"#4a4438", chaleco:1, som:"gorra", somc:"#5b5b5b", pelo:"bigote"},
  inmigrante2:{tela:"#7a8a9a", falda:"#5b4a6a", chal:"#c9a27a", som:"panuelo", somc:"#c4402f"},
  obrero:{tela:"#c9c0ae", pant:"#3d5a80", tirantes:"#3d5a80", som:"gorra", somc:"#4a4a4a"},
  obrero2:{tela:"#e9e4d8", manga:"piel", pant:"#5b5040", som:"gorra", somc:"#6b5a44", pelo:"bigote"},
  descamisado:{tela:"#f3efe3", manga:"piel", pant:"#5b5040"},
  descamisado2:{tela:"#dfe8ee", manga:"piel", pant:"#3b3f4f", pelo:"bigote"},
  estudiante:{tela:"pal", pant:"#34495e", pelo:"largo"},
  senor1910:{tela:"#3b3b3b", pant:"#3b3b3b", camisa:"#ffffff", corbata:"#2b2b2b", som:"bombin", pelo:"bigote"},
  senor1910b:{tela:"#4a4438", pant:"#4a4438", camisa:"#ffffff", corbata:"#7a2a2a", som:"rancho", pelo:"bigote"},
  sanscul:{tela:"#2c4a7a", pant:"#f3efe3", rayas:"#c4202f", som:"frigio"},
  sansculotte:{tela:"#e9e4d8", falda:"#5b6f86", chal:"#c4202f", som:"cofia", somc:"#ffffff"},
  soldado1:{tela:"#8a7f5a", pant:"#8a7f5a", som:"casco1", somc:"#6b6448", botas:"#4a3a2a", fusil:1},
  soldado2:{tela:"#5b6a3a", pant:"#5b6a3a", som:"casco2", somc:"#4a5530", botas:"#3b2a20", fusil:1},
  realista:{tela:"#b03a2e", pant:"#f3efe3", cruz:"#ffffff", som:"shako", botas:"#1d1d1d"},
  patriota:{tela:"#1f3d7a", pant:"#f3efe3", cruz:"#ffffff", som:"bicornio", botas:"#1d1d1d"},
  gaucho:{tela:"#b03030", manga:"#f3efe3", pant:"#f3efe3", chiripa:"#2b2b3b", som:"sombrero", somc:"#3b2a20", cinta:"#c4202f", pelo:"bigote"},
  gaucho2:{tela:"#f3efe3", pant:"#f3efe3", chiripa:"#5b4a3a", poncho:"#7a4b2a", guarda:"#f2c230", som:"sombrero", somc:"#5b4a3a", pelo:"bigote"},
  unitario:{tela:"#2c3e66", pant:"#3b3f4f", levita:1, camisa:"#ffffff", corbata:"#74acdf", som:"galera"},
  zafrero:{tela:"#e9e4d8", pant:"#5b5040", som:"sombrero", somc:"#e3cf8f", cinta:"#5b4a3a"}
};
function ixEpocaV103(x, y, tipo, mira, pose, s, k){
  k = (k || 0) + IX_PVAR; s = s || 1;
  const D = IX_EPOCA[tipo] || IX_EPOCA.vecino, piel = IX_PIEL[k % 3], pelo = ["#3b2a20", "#1d1d1d", "#7a4b2a"][k % 3];
  const tela = D.tela === "pal" ? IX_BORDES[(k * 3 + 1) % 8] : D.tela;
  const manga = D.manga === "piel" ? piel : (D.manga || tela), pant = D.pant === "piel" ? piel : (D.pant || "#34495e");
  const P = pose || "normal";
  const brazo = {normal:"M22 -126 q26 18 34 44", arriba:"M20 -128 q8 -40 10 -78", empuja:"M20 -122 q30 4 52 4", senala:"M20 -124 q36 -12 62 -30"}[P] || "M22 -126 q26 18 34 44";
  const fin = {normal:[56, -82], arriba:[30, -206], empuja:[72, -118], senala:[82, -154]}[P] || [56, -82];
  const atras = P === "empuja" ? "M-18 -122 q36 14 70 6" : "M-22 -126 q-14 26 -10 52", finA = P === "empuja" ? [52, -116] : [-32, -74];
  let o = "";
  if (D.capa) o += `<path d="M-24 -138 L-44 -16 H12 L24 -138z" fill="${D.capa}"/>`;
  if (D.fusil) o += `<path d="M-40 -60 L-20 -214" stroke="#4a3a2a" stroke-width="6" stroke-linecap="round"/><path d="M-22 -200 L-19 -226" stroke="#7d7d7d" stroke-width="3"/>`;
  if (D.levita) o += `<path d="M-24 -72 L-36 -22 L-14 -30 L-6 -72z" fill="${tela}"/>`;
  if (D.pelo === "largo") o += `<path d="M-27 -172 q-6 40 2 54 h50 q8 -14 2 -54z" fill="${pelo}"/>`;
  if (D.som === "capucha") o += `<circle cx="0" cy="-166" r="32" fill="${D.somc}"/>`;
  if (D.chal && D.som === "peineta") o += `<path d="M-30 -176 Q-38 -120 -28 -104 H28 Q38 -120 30 -176z" fill="${D.chal}"/>`;
  if (D.falda) o += `<path d="M-16 -2 h10 M6 -2 h10" stroke="#3b2a20" stroke-width="6" stroke-linecap="round"/>`;
  else {
    o += `<path d="M-9 -2 l-6 -62 M9 -2 l6 -62" stroke="${pant}" stroke-width="12" stroke-linecap="round"/>`;
    if (D.rayas) o += `<path d="M-9 -2 l-6 -62 M9 -2 l6 -62" stroke="${D.rayas}" stroke-width="12" stroke-dasharray="3 6"/>`;
    if (D.botas) o += `<path d="M-9 -2 l-2 -22 M9 -2 l2 -22" stroke="${D.botas}" stroke-width="13" stroke-linecap="round"/>`;
    if (D.sandalia) o += `<path d="M-16 -2 h12 M4 -2 h12" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>`;
  }
  o += `<path d="${atras}" fill="none" stroke="${manga}" stroke-width="10" stroke-linecap="round"/><circle cx="${finA[0]}" cy="${finA[1]}" r="5.5" fill="${piel}"/>`;
  if (D.falda) o += `<path d="M-22 -100 L-44 -2 H44 L22 -100z" fill="${D.falda}"/>`;
  o += `<rect x="-26" y="-140" width="52" height="${D.falda ? 50 : 82}" rx="${D.falda ? 16 : 20}" fill="${tela}"/>`;
  if (D.chiton) o += `<path d="M-26 -76 L-30 -34 H30 L26 -76z" fill="${tela}"/><path d="M-22 -136 L22 -76" stroke="${D.chiton}" stroke-width="7"/><path d="M-12 -70 l-3 32 M0 -70 v32 M12 -70 l3 32" stroke="#00000022" stroke-width="1.5"/>`;
  if (D.tunica) o += `<path d="M-26 -76 L-32 -30 H32 L26 -76z" fill="${tela}"/><path d="M-26 -84 h52" stroke="${D.tunica}" stroke-width="4"/>`;
  if (D.chiripa) o += `<path d="M-28 -76 L-32 -34 H32 L28 -76z" fill="${D.chiripa}"/>`;
  if (D.chaleco) o += `<path d="M-26 -136 h14 v74 h-14z M26 -136 h-14 v74 h14z" fill="#3b3631"/>`;
  if (D.camisa) o += `<path d="M-11 -140 L0 -112 L11 -140z" fill="${D.camisa}"/>`;
  if (D.corbata) o += `<path d="M-7 -139 h14 l-7 11z" fill="${D.corbata}"/>`;
  if (D.levita) o += [-120, -104, -88].map(yy => `<circle cx="6" cy="${yy}" r="2.2" fill="#d9c27a"/>`).join("");
  if (D.tirantes) o += `<path d="M-13 -140 v42 M13 -140 v42" stroke="${D.tirantes}" stroke-width="5"/><rect x="-20" y="-106" width="40" height="48" rx="6" fill="${D.tirantes}"/>`;
  if (D.cruz) o += `<path d="M-20 -136 L20 -66 M20 -136 L-20 -66" stroke="${D.cruz}" stroke-width="5"/><rect x="-26" y="-142" width="52" height="10" rx="4" fill="#c4202f"/>`;
  if (D.poncho) o += `<path d="M-46 -90 L-8 -142 H8 L46 -90 Q0 -76 -46 -90z" fill="${D.poncho}"/><path d="M-38 -96 Q0 -84 38 -96" stroke="${D.guarda || "#f2c230"}" stroke-width="3" fill="none"/>`;
  if (D.chal && D.som !== "peineta") o += `<path d="M-26 -138 Q0 -104 26 -138 L24 -114 Q0 -94 -24 -114z" fill="${D.chal}"/>`;
  o += `<path d="${brazo}" fill="none" stroke="${manga}" stroke-width="10" stroke-linecap="round"/><circle cx="${fin[0]}" cy="${fin[1]}" r="5.5" fill="${piel}"/>`;
  o += `<circle cx="0" cy="-166" r="25" fill="${piel}"/><path d="M-25 -170 a25 25 0 0 1 50 0 q-6 -12 -25 -12 q-19 0 -25 12z" fill="${pelo}"/>`;
  if (D.pelo === "rodete") o += `<circle cx="-18" cy="-186" r="10" fill="${pelo}"/>`;
  o += `<circle cx="9" cy="-166" r="2.6" fill="#1d1d1d"/>`;
  if (D.pelo === "barba") o += `<path d="M-16 -160 Q-12 -130 6 -132 Q22 -136 24 -158 Q16 -148 6 -150 Q-6 -148 -16 -160z" fill="${pelo}"/>`;
  else o += `<path d="M4 -155 q6 4 12 0" fill="none" stroke="#1d1d1d" stroke-width="2" stroke-linecap="round"/>`;
  if (D.pelo === "bigote") o += `<path d="M3 -159 q7 -5 15 0" fill="none" stroke="${pelo}" stroke-width="3.5" stroke-linecap="round"/>`;
  const c = D.somc || "#1d1d1d";
  const som = {
    galera:`<rect x="-17" y="-226" width="34" height="38" rx="3" fill="#1d1d1d"/><rect x="-29" y="-193" width="58" height="7" rx="3" fill="#1d1d1d"/>`,
    bombin:`<path d="M-20 -186 a20 22 0 0 1 40 0z" fill="#2b2b2b"/><rect x="-28" y="-191" width="56" height="6" rx="3" fill="#2b2b2b"/>`,
    rancho:`<rect x="-20" y="-204" width="40" height="15" fill="#e3cf8f"/><rect x="-20" y="-195" width="40" height="5" fill="#2b2b2b"/><rect x="-31" y="-191" width="62" height="5" rx="2" fill="#e3cf8f"/>`,
    peineta:`<path d="M-20 -186 Q-2 -236 20 -188z" fill="#4a2f22"/>`,
    frigio:`<path d="M-26 -176 Q-26 -214 8 -212 Q34 -208 30 -186 Q24 -196 16 -192 Q22 -182 26 -176z" fill="#c4202f"/><circle cx="-14" cy="-184" r="5" fill="#0055a4" stroke="#ffffff" stroke-width="2"/>`,
    gorra:`<path d="M-26 -174 Q-24 -198 0 -199 Q24 -198 26 -178z" fill="${c}"/><path d="M14 -180 h24 q-4 7 -12 7 h-12z" fill="${c}"/>`,
    casco1:`<path d="M-36 -178 Q-30 -210 0 -211 Q30 -210 36 -178z" fill="${c}"/>`,
    casco2:`<path d="M-30 -164 Q-32 -208 0 -208 Q32 -208 30 -164 Q24 -176 0 -178 Q-24 -176 -30 -164z" fill="${c}"/>`,
    chullo:`<path d="M-26 -172 a26 26 0 0 1 52 0z" fill="#c4402f"/><path d="M-24 -184 h48" stroke="#f2c230" stroke-width="4"/><path d="M-26 -172 v22 l8 -4 v-18z M26 -172 v22 l-8 -4 v-18z" fill="#c4402f"/><circle cx="0" cy="-200" r="5" fill="#f2c230"/>`,
    sombrero:`<path d="M-18 -188 q2 -24 18 -24 q16 0 18 24z" fill="${c}"/><rect x="-36" y="-193" width="72" height="7" rx="3" fill="${c}"/>${D.cinta ? `<rect x="-18" y="-198" width="36" height="6" fill="${D.cinta}"/>` : ""}`,
    capucha:`<path d="M-25 -168 a25 25 0 0 1 50 0 q-25 -12 -50 0z" fill="${c}"/>`,
    cofia:`<path d="M-27 -162 Q-30 -200 0 -200 Q30 -200 27 -162 Q0 -186 -27 -162z" fill="${c}"/>`,
    panuelo:`<path d="M-28 -160 Q-30 -200 0 -200 Q30 -200 28 -160 Q0 -184 -28 -160z" fill="${c}"/><path d="M-24 -170 l-10 22 l12 -6z" fill="${c}"/>`,
    bicornio:`<path d="M-38 -186 Q0 -236 38 -186 Q0 -198 -38 -186z" fill="#1d1d1d"/><circle cx="0" cy="-202" r="5" fill="#74acdf" stroke="#ffffff" stroke-width="2"/>`,
    shako:`<rect x="-18" y="-224" width="36" height="36" rx="3" fill="#1d1d1d"/><rect x="-24" y="-192" width="48" height="6" rx="2" fill="#1d1d1d"/><circle cx="0" cy="-228" r="5" fill="#f2c230"/>`,
    boina:`<ellipse cx="2" cy="-190" rx="31" ry="10" fill="${c}"/><path d="M18 -196 q20 -22 28 -8" stroke="#f2c230" stroke-width="3" fill="none"/>`
  }[D.som] || "";
  o += som;
  return `<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${((mira < 0 ? -1 : 1) * s).toFixed(3)} ${s.toFixed(3)})">${o}</g>`;
}
const ixMula2 = (x, y, s, m, carga) => `<g transform="translate(${x} ${y}) scale(${(m < 0 ? -1 : 1) * (s || 1)} ${s || 1})"><path d="M-26 -2 v-26 M-14 -2 v-26 M14 -2 v-26 M26 -2 v-26" stroke="#5b4a3a" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-40" rx="36" ry="17" fill="#8a6a4a"/><path d="M28 -48 l16 -24 l10 4 l-10 26z" fill="#8a6a4a"/><path d="M44 -74 l2 -12 l5 10z" fill="#6b4a2a"/><circle cx="49" cy="-66" r="2" fill="#1d1d1d"/><path d="M-36 -42 q-10 6 -8 20" stroke="#6b4a2a" stroke-width="3" fill="none"/>${carga ? `<rect x="-22" y="-70" width="40" height="18" rx="3" fill="${carga}" stroke="#5b5b5b" stroke-width="1.5"/>` : ""}</g>`;
const ixParaguas = (x, m, s, col) => { const cx = x + 26 * m * s, cy = G0 - 238 * s, sx = x + 30 * m * s; return `<path d="M${(cx - 42 * s).toFixed(1)} ${cy.toFixed(1)} a${(42 * s).toFixed(1)} ${(24 * s).toFixed(1)} 0 0 1 ${(84 * s).toFixed(1)} 0z" fill="${col}"/><path d="M${sx.toFixed(1)} ${cy.toFixed(1)} V${(G0 - 200 * s).toFixed(1)}" stroke="#2b2b2b" stroke-width="3"/>`; };
const ixLlama = (x, y, m) => `<g transform="translate(${x} ${y}) scale(${m < 0 ? -1 : 1} 1)"><path d="M-14 -2 v-22 M-6 -2 v-22 M8 -2 v-22 M16 -2 v-22" stroke="#7a5a3a" stroke-width="4"/><ellipse cx="0" cy="-30" rx="22" ry="11" fill="#e9dcc0"/><path d="M14 -34 v-30 q0 -6 8 -6 h6 l-2 8 h-6 v28z" fill="#e9dcc0"/><path d="M20 -74 l2 -8 l3 8z" fill="#c9b98f"/><rect x="-12" y="-46" width="22" height="10" rx="2" fill="#c0c6cc" stroke="#7d7d7d"/></g>`;
const ixFuego = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-14 0 q-6 -20 6 -30 q0 12 8 14 q-2 -20 10 -30 q2 16 10 22 q8 10 0 24z" fill="#f47230"/><path d="M-6 0 q-2 -10 4 -16 q2 8 6 8 q2 -6 6 -10 q4 10 0 18z" fill="#f2d36b"/></g>`;
const ixAvion = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-46 0 q4 -8 20 -8 h50 q14 0 20 8 q-6 8 -20 8 h-50 q-16 0 -20 -8z" fill="#5b6762"/><path d="M-6 -6 l-16 -30 h12 l24 30z M-6 6 l-16 30 h12 l24 -30z" fill="#4a5550"/><path d="M-40 -4 l-10 -16 h8 l10 14z" fill="#4a5550"/></g>`;
const ixTanque = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-80" y="-30" width="160" height="30" rx="14" fill="#4a5530"/>${[-56, -28, 0, 28, 56].map(c => `<circle cx="${c}" cy="-15" r="10" fill="#2f3620"/>`).join("")}<rect x="-70" y="-58" width="140" height="30" rx="6" fill="#5b6a3a"/><rect x="-30" y="-82" width="60" height="26" rx="8" fill="#5b6a3a"/><rect x="28" y="-74" width="74" height="8" fill="#4a5530"/></g>`;
const ixAnfora = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-12 0 Q-24 -26 -10 -46 H10 Q24 -26 12 0Z" fill="#c0703a" stroke="#8a4a22" stroke-width="2"/><rect x="-6" y="-56" width="12" height="10" fill="#c0703a" stroke="#8a4a22" stroke-width="2"/><path d="M-10 -44 q-12 2 -10 -12 M10 -44 q12 2 10 -12" fill="none" stroke="#8a4a22" stroke-width="2.5"/></g>`;

Object.assign(IX_ESCENAS.cabildo, {dib:N => {
  let o = `<rect width="800" height="360" fill="#d7dde3"/>` + IX_OBJ.nube(80, 108) + IX_OBJ.nube(732, 108);
  o += `<rect x="220" y="170" width="360" height="190" fill="#f6f1e4" stroke="#b9a58a" stroke-width="2"/><rect x="370" y="90" width="60" height="80" fill="#f6f1e4" stroke="#b9a58a" stroke-width="2"/><path d="M362 90 h76 l-38 -30z" fill="#b9573a"/><path d="M212 172 h376 l-20 -18 h-336z" fill="#b9573a"/><rect x="392" y="110" width="16" height="24" rx="8" fill="#5b6762"/>`;
  for (let i = 0; i < 6; i++){ const x = 236 + i * 58; o += `<path d="M${x} 360 v-60 a20 20 0 0 1 40 0 v60" fill="#d9cdb7"/><rect x="${x + 6}" y="194" width="28" height="36" fill="#b8c7d4" stroke="#b9a58a" stroke-width="1.5"/>`; }
  o += ixEpoca(140, G0, "vecino", 1, "arriba", 1, 0) + ixParaguas(140, 1, 1, "#2b2b2b");
  o += ixEpoca(548, G0, "vecino2", -1, "arriba", 0.8, 2) + ixParaguas(548, -1, 0.8, "#1f3d5a");
  o += ixEpoca(680, G0, "dama", -1, "arriba", 1, 1) + ixParaguas(680, -1, 1, "#5b2a2a");
  if (N) o += ixRot(400, 384, "Cabildo de Buenos Aires", {a:"middle", fs:14}) + ixRot(400, 36, "22 al 25 de mayo de 1810: el pueblo quiere saber de qué se trata", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.inmigracion, {dib:N => {
  let o = `<rect x="0" y="250" width="380" height="110" fill="#7fb8d9"/><path d="M40 250 h300 l-30 50 h-240z" fill="#3c3c3c"/><rect x="80" y="196" width="200" height="54" fill="#f6f1e4"/><rect x="120" y="150" width="26" height="46" fill="#b9573a"/><rect x="190" y="150" width="26" height="46" fill="#b9573a"/><path d="M128 150 q-6 -24 10 -34 M198 150 q-6 -24 10 -34" fill="none" stroke="#9fb0a8" stroke-width="5"/>`;
  for (let i = 0; i < 5; i++) o += `<circle cx="${100 + i * 36}" cy="222" r="7" fill="#7fb8d9" stroke="#5b6762" stroke-width="1.5"/>`;
  o += `<rect x="380" y="300" width="420" height="60" fill="#b9a58a"/><path d="M380 300 h420" stroke="#8a7a5a" stroke-width="3"/>`;
  const valija = (x, c) => `<rect x="${x - 18}" y="330" width="36" height="28" rx="3" fill="${c}"/><path d="M${x - 6} 330 v-6 h12 v6" fill="none" stroke="#3b2a20" stroke-width="2.5"/><path d="M${x - 18} 344 h36" stroke="#3b2a20" stroke-width="2"/>`;
  const atado = (x) => `<path d="M${x - 20} 358 q-4 -26 20 -30 q24 4 20 30z" fill="#d9c6a4" stroke="#8a7a5a" stroke-width="2"/><path d="M${x} 328 l-6 -8 m6 8 l6 -8" stroke="#8a7a5a" stroke-width="2.5"/>`;
  o += ixEpoca(470, G0, "inmigrante", 1, "normal", 1, 0) + ixEpoca(560, G0, "inmigrante", 1, "normal", 0.58, 2) + ixEpoca(640, G0, "inmigrante2", -1, "normal", 1, 1) + valija(526, "#7a4b2a") + atado(708);
  if (N) o += ixRot(190, 110, "Europa → Argentina", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(590, 136, "Entre 1880 y 1914 llegaron millones de inmigrantes", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(590, 388, "puerto de Buenos Aires", {a:"middle", fs:14});
  return o; }});

Object.assign(IX_ESCENAS.ingenio, {dib:N => {
  let o = `<rect x="360" y="200" width="240" height="160" fill="#c9b28f" stroke="#8a5a2b" stroke-width="2"/><path d="M350 202 h260 l-30 -34 h-200z" fill="#8a5a2b"/><rect x="540" y="70" width="34" height="130" fill="#a2593d"/><path d="M556 70 q-20 -24 6 -40 q30 -14 18 -30" fill="none" stroke="#9fb0a8" stroke-width="10" stroke-linecap="round"/>`;
  for (let i = 0; i < 4; i++) o += `<rect x="${380 + i * 52}" y="230" width="30" height="40" fill="#dcecfb" stroke="#8a5a2b" stroke-width="1.5"/>`;
  o += `<rect x="400" y="300" width="60" height="60" fill="#7a4b2a"/>`;
  for (let i = 0; i < 7; i++) o += `<path d="M${16 + i * 20} 360 q4 -60 -4 -116 M${16 + i * 20} 300 l14 -14 M${16 + i * 20} 276 l-14 -14" stroke="#6aa84f" stroke-width="4" fill="none"/>`;
  o += ixEpoca(160, G0, "zafrero", 1, "arriba", 0.72, 2) + `<path d="M182 212 l18 -30" stroke="#9aa5a0" stroke-width="5" stroke-linecap="round"/><path d="M182 212 l-4 6" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/>`;
  o += `<rect x="186" y="292" width="110" height="40" fill="#8a5a2b"/>` + Array.from({length:10}, (_, i) => `<path d="M${190 + i * 10} 292 l${i % 2 ? 6 : -4} -26" stroke="${i % 3 ? "#8db86a" : "#c9b46a"}" stroke-width="5" stroke-linecap="round"/>`).join("");
  o += `<path d="M296 332 V284 h30 l18 22 v26z" fill="#c4402f"/><rect x="304" y="290" width="18" height="14" fill="#dcecfb"/><rect x="186" y="330" width="160" height="8" fill="#3b3b3b"/><circle cx="214" cy="344" r="13" fill="#2b2b2b"/><circle cx="318" cy="344" r="13" fill="#2b2b2b"/><circle cx="214" cy="344" r="5" fill="#9aa5a0"/><circle cx="318" cy="344" r="5" fill="#9aa5a0"/>`;
  o += ixPersona2(680, G0, 2, -1, "senala");
  if (N) o += ixRot(60, 226, "cañaveral", {a:"middle", fs:14}) + ixRot(266, 250, "camión con caña cortada", {a:"middle", fs:14}) + ixRot(530, 150, "ingenio: la caña se muele y se hace azúcar", {a:"end", fs:14, c:IX_NOTA}) + ixRot(400, 386, "zafra: de mayo a noviembre", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.grecia, {sol:false, dib:N => {
  let o = `<path d="M0 300 Q200 236 430 254 T800 262 V360 H0Z" fill="#dccca6"/><path d="M560 214 Q660 168 800 180 V262 Q700 250 560 262Z" fill="#cdbb93"/>`;
  o += `<path d="M606 146 L680 122 L754 146Z" fill="#f3efe3" stroke="#b9b2a4" stroke-width="1.5"/><rect x="604" y="146" width="152" height="7" fill="#e8e2d0" stroke="#b9b2a4"/>` + Array.from({length:7}, (_, i) => `<rect x="${612 + i * 22}" y="153" width="9" height="32" fill="#f3efe3" stroke="#b9b2a4"/>`).join("") + `<rect x="600" y="185" width="160" height="7" fill="#e8e2d0" stroke="#b9b2a4"/>`;
  o += `<path d="M320 360 v-58 h140 v58z" fill="#bfb39a" stroke="#8a8174" stroke-width="2"/><path d="M308 302 h164 v-12 h-164z" fill="#a99f88" stroke="#8a8174" stroke-width="2"/><path d="M340 330 h100 M340 345 h100" stroke="#8a8174" stroke-width="1.5"/>`;
  o += ixEpoca(390, 290, "griego2", -1, "senala", 0.72, 1);
  [[66, "griego", "arriba", 0], [128, "griego2", "normal", 2], [190, "griego", "arriba", 1], [252, "griego2", "arriba", 0]].forEach(([x, t, p, k]) => { o += ixEpoca(x, G0, t, 1, p, 0.7, k); });
  o += `<path d="M500 360 V248" stroke="#8a8174" stroke-width="3" stroke-dasharray="8 6"/>`;
  o += ixEpoca(570, G0, "griega", -1, "normal", 0.7, 1) + ixEpoca(650, G0, "esclavo", -1, "normal", 0.7, 2) + ixAnfora(612, 316, 0.8) + ixEpoca(730, G0, "meteco", -1, "normal", 0.7, 0);
  if (N) o += ixRot(400, 36, "Asamblea en la colina Pnyx (siglo V a. C.)", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(160, 196, "ciudadanos varones: votan a mano alzada", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(390, 128, "orador", {a:"middle", fs:13}) + ixRot(650, 82, "no votaban: mujeres,", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(650, 100, "extranjeros ni esclavos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(680, 210, "Acrópolis", {a:"middle", fs:12, n:1}) + ixRot(400, 384, "democracia directa: los ciudadanos deciden en persona", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.feudal, {sol:false, dib:N => {
  let o = `<path d="M430 360 Q540 150 800 176 V360Z" fill="#a9c58a"/>`;
  o += `<rect x="560" y="126" width="180" height="94" fill="#b9b2a4" stroke="#8a8174" stroke-width="2"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${562 + i * 23}" y="114" width="13" height="12" fill="#b9b2a4" stroke="#8a8174" stroke-width="1"/>`).join("");
  [540, 740].forEach(x => { o += `<rect x="${x - 24}" y="86" width="48" height="134" fill="#a9a294" stroke="#8a8174" stroke-width="2"/>` + [0, 1, 2].map(i => `<rect x="${x - 24 + i * 18}" y="74" width="12" height="12" fill="#a9a294" stroke="#8a8174" stroke-width="1"/>`).join("") + `<rect x="${x - 5}" y="120" width="10" height="20" rx="5" fill="#5b4a3a"/>`; });
  o += `<path d="M628 220 v-40 a22 22 0 0 1 44 0 v40z" fill="#5b4a3a"/><path d="M740 74 v-34 l26 9 l-26 9" fill="#c4402f" stroke="#5b4a3a" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) o += `<rect x="${i * 70}" y="314" width="66" height="46" fill="${i % 2 ? "#d9c47c" : "#b9cf8a"}"/>` + [0, 1, 2].map(j => `<path d="M${i * 70 + 4} ${326 + j * 12} h58" stroke="#00000018" stroke-width="2"/>`).join("");
  o += `<rect x="40" y="226" width="64" height="88" fill="#f3efe3" stroke="#8a8174" stroke-width="2"/><path d="M34 228 l38 -30 l38 30z" fill="#8a5a2b"/><rect x="104" y="196" width="30" height="118" fill="#f3efe3" stroke="#8a8174" stroke-width="2"/><path d="M100 198 l19 -24 l19 24z" fill="#8a5a2b"/><path d="M119 174 v-22 M110 160 h18" stroke="${IX_TINTA}" stroke-width="3"/><path d="M60 314 v-28 a12 12 0 0 1 24 0 v28z" fill="#6b4a2a"/>`;
  o += ixChoza(184, 314, 1) + ixChoza(250, 314, 0.9);
  o += ixEpoca(170, G0, "campesino", 1, "empuja", 0.66, 0) + `<path d="M218 282 l20 64 l14 -6" stroke="#6b4a2a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  o += ixEpoca(300, G0, "campesina", 1, "normal", 0.66, 1) + ixEpoca(370, G0, "campesino", 1, "empuja", 0.66, 2) + `<path d="M404 290 q4 -22 20 -22 q16 0 18 22 q-2 14 -18 14 q-18 0 -20 -14z" fill="#d9c6a4" stroke="#8a7a5a" stroke-width="2"/>`;
  o += `<path d="M444 360 q-2 -24 16 -24 q18 0 16 24z M470 360 q-2 -20 14 -20 q16 0 14 20z" fill="#d9c6a4" stroke="#8a7a5a" stroke-width="2"/>` + ixEpoca(530, G0, "senor", -1, "normal", 0.78, 0);
  if (N) o += ixRot(560, 46, "castillo: el señor protege a cambio de obediencia", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(530, 182, "señor feudal", {a:"middle", fs:13}) + ixRot(10, 140, "iglesia: cobraba el diezmo", {a:"start", fs:14, c:IX_NOTA}) + ixNota14(380, 230, 440, 290, "parte de la cosecha", 280, 222, "middle") + ixRot(400, 384, "campesinos (siervos): trabajan la tierra del señor y le entregan tributos", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.potosi, {dib:N => {
  let o = `<path d="M220 360 L410 90 L600 360Z" fill="#b9573a"/><path d="M372 144 L410 90 L450 144 Q410 130 372 144Z" fill="#8f3f2a"/><path d="M392 360 v-44 a22 22 0 0 1 44 0 v44z" fill="#3b2a20"/><path d="M300 360 l40 -40 M520 360 l-30 -50" stroke="#a24a32" stroke-width="3"/>`;
  o += ixCasa(50, 360, 50, 40) + ixCasa(108, 360, 44, 34) + `<rect x="144" y="282" width="44" height="78" fill="#f3efe3" stroke="${IX_TINTA}" stroke-width="1.5"/><path d="M140 284 l26 -22 l26 22z" fill="#b9573a"/><path d="M166 262 v-16 M159 254 h14" stroke="${IX_TINTA}" stroke-width="3"/>`;
  o += ixEpoca(330, G0, "mitayo", 1, "empuja", 0.6, 1) + `<path d="M296 300 q-14 -8 -8 -26 q14 -10 26 0 q6 18 -6 26z" fill="#9aa5a0" stroke="#5b6762" stroke-width="2"/>`;
  o += ixEpoca(372, G0, "mitayo2", 1, "normal", 0.56, 2) + ixEpoca(500, G0, "capataz", -1, "senala", 0.66, 0);
  o += ixMula2(640, G0, 0.7, 1, "#c0c6cc") + ixLlama(730, G0, 1) + ixFlecha(612, 250, 780, 250, IX_SUAVE);
  if (N) o += ixRot(410, 70, "Cerro Rico: plata", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(420, 384, "la mita: trabajo forzado de los pueblos originarios en las minas", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(110, 230, "Villa Imperial de Potosí", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(500, 210, "capataz", {a:"middle", fs:13}) + ixRot(696, 220, "la plata sale hacia España", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(696, 290, "Tucumán vende mulas,", {a:"middle", fs:13}) + ixRot(696, 306, "tejidos y alimentos", {a:"middle", fs:13});
  return o; }});

Object.assign(IX_ESCENAS.industrial, {dib:N => {
  let o = `<rect width="800" height="360" fill="#d8dcdf"/><path d="M60 300 V180 l60 -30 v30 l60 -30 v30 l60 -30 v30 l60 -30 V300Z" fill="#a9784f" stroke="#6b4a2a" stroke-width="2"/>`;
  [90, 170, 250].forEach(x => { o += `<rect x="${x}" y="200" width="30" height="40" fill="#f2d36b"/>`; });
  o += `<rect x="300" y="70" width="24" height="90" fill="#6b4a2a"/><rect x="340" y="90" width="20" height="70" fill="#6b4a2a"/><path d="M312 70 q-20 -20 10 -36 q30 -10 50 6 q20 14 60 0 M350 90 q-10 -24 20 -30 q30 0 40 12" stroke="#7d8a84" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.6"/>`;
  o += `<path d="M420 340 H800" stroke="#5b4a3a" stroke-width="6"/>` + [440, 480, 520, 560, 600, 640, 680, 720, 760].map(x => `<path d="M${x} 336 v12" stroke="#5b4a3a" stroke-width="4"/>`).join("") + `<rect x="520" y="270" width="140" height="56" fill="#2b2b2b"/><rect x="620" y="238" width="44" height="40" fill="#2b2b2b"/><rect x="540" y="246" width="22" height="26" fill="#2b2b2b"/><circle cx="550" cy="330" r="14" fill="#5b4a3a"/><circle cx="600" cy="330" r="14" fill="#5b4a3a"/><circle cx="645" cy="330" r="10" fill="#5b4a3a"/><path d="M551 246 q-10 -30 20 -40" stroke="#c9d3cf" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  o += `<path d="M260 360 v-36 h44 v36z" fill="#5b4a3a"/><path d="M262 324 q20 -14 40 0" fill="#2b2b2b"/>` + ixEpoca(340, G0, "obrero2", -1, "empuja", 0.62, 0) + ixEpoca(400, G0, "obrero", 1, "normal", 0.44, 1);
  if (N) o += ixRot(180, 130, "fábrica: producción en serie", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(330, 26, "carbón y máquinas de vapor", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(600, 220, "ferrocarril", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(282, 316, "carbón", {a:"middle", fs:12, n:1}) + ixRot(250, 384, "jornadas largas y trabajo infantil", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.rosas, {sol:false, hablan:[150, 650], dib:N => {
  let o = `<path d="M0 360 V250 L70 190 L130 260 L200 170 L290 280 L340 360Z" fill="#b9b2a4"/><path d="M182 196 L200 170 L218 196 Q200 188 182 196Z" fill="#ffffff"/>` + ixChoza(250, 360, 1.3) + ixMula2(300, G0, 0.6, -1);
  o += `<path d="M470 290 H800 V340 H470Z" fill="#6fb3e0"/><rect x="460" y="340" width="340" height="20" fill="#b9a58a"/>`;
  o += [560, 720].map(x => `<path d="M${x} 296 v-86" stroke="#6b4a2a" stroke-width="3"/><path d="M${x - 28} 226 h56 l-6 28 h-44z" fill="#f3efe3" stroke="#6b4a2a" stroke-width="2"/><path d="M${x - 40} 296 h80 l-10 16 h-60z" fill="#8a5a2b"/>`).join("");
  o += `<rect x="380" y="250" width="100" height="90" fill="#f3efe3" stroke="${IX_TINTA}" stroke-width="1.5"/><path d="M374 252 h112 l-12 -16 h-88z" fill="#b9573a"/><text x="430" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">ADUANA</text><path d="M410 340 v-34 a20 20 0 0 1 40 0 v34z" fill="#7a4b2a"/>`;
  o += ixEpoca(150, G0, "gaucho", 1, "senala", 1, 1) + ixEpoca(650, G0, "unitario", -1, "senala", 1, 0);
  if (N) o += ixRot(150, 44, "federales: autonomía de las provincias", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(150, 64, "(divisa punzó)", {a:"middle", fs:13}) + ixRot(650, 44, "unitarios: gobierno central", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(650, 64, "desde Buenos Aires", {a:"middle", fs:13}) + ixRot(430, 232, "puerto", {a:"middle", fs:13}) + ixRot(400, 384, "la disputa: el puerto y la aduana de Buenos Aires", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.constitucion, {dib:N => {
  let o = `<rect x="250" y="64" width="300" height="130" fill="#f3efe3" stroke="#b9b2a4" stroke-width="2"/>` + [276, 332, 388, 444, 500].map(x => `<rect x="${x}" y="80" width="20" height="114" fill="#e8e2d0" stroke="#b9b2a4"/>`).join("") + `<path d="M240 66 L400 26 L560 66Z" fill="#e8e2d0" stroke="#b9b2a4" stroke-width="2"/>`;
  o += ixMesa(220, 580) + `<path d="M280 296 L280 236 Q340 226 400 240 Q460 226 520 236 L520 296 Q460 286 400 300 Q340 286 280 296Z" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><path d="M400 240 V300" stroke="${IX_TINTA}" stroke-width="1.5"/>`;
  o += `<text x="340" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">CONSTITUCIÓN</text><text x="340" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">NACIONAL</text>` + [256, 268, 280].map(y => `<path d="M418 ${y} h84" stroke="#9fb0a8" stroke-width="2"/>`).join("");
  o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
  if (N) o += ixRot(400, 216, "Santa Fe, 1 de mayo de 1853", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 330, "república representativa y federal; derechos para todos los habitantes", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "división de poderes: ejecutivo, legislativo y judicial", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.saenzpena, {hablan:[700], dib:N => {
  let o = `<rect x="100" y="70" width="170" height="290" fill="#5b4a3a"/><path d="M100 70 h170 v20 h-170z" fill="#3b2a20"/><path d="M114 90 q20 120 0 270 M256 90 q-10 120 -30 270" stroke="#3b2a20" stroke-width="3" fill="none"/><path d="M226 90 q-30 130 -10 270 H270 V90z" fill="#4a3a2c"/>`;
  o += ixMesa(420, 590) + `<rect x="450" y="230" width="100" height="70" fill="#f3efe3" stroke="${IX_TINTA}" stroke-width="2"/><rect x="482" y="230" width="36" height="6" fill="${IX_TINTA}"/><rect x="560" y="286" width="26" height="14" fill="#7a2a2a"/><path d="M564 290 h18" stroke="#f3efe3" stroke-width="1.5"/>`;
  o += ixEpoca(330, G0, "senor1910", 1, "empuja", 0.9, 0) + `<rect x="386" y="242" width="28" height="18" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="1.5"/><path d="M386 242 l14 9 l14 -9" fill="none" stroke="${IX_TINTA}" stroke-width="1.2"/>`;
  o += ixEpoca(700, G0, "senor1910b", -1, "senala", 1, 1) + `<rect x="604" y="196" width="18" height="24" rx="2" fill="#2f5f3a" transform="rotate(-10 613 208)"/>`;
  if (N) o += ixRot(185, 54, "cuarto oscuro: voto secreto", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(500, 210, "urna", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 226, "sobre", {a:"middle", fs:12, n:1}) + ixRot(660, 150, "libreta de enrolamiento", {a:"end", fs:12, n:1}) + ixRot(573, 324, "padrón", {a:"middle", fs:12, n:1}) + ixRot(400, 384, "1912: secreto, obligatorio y universal (solo varones: las mujeres votaron desde 1951)", {a:"middle", fs:13, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.crisis30, {dib:N => {
  let o = `<rect width="800" height="360" fill="#dde2e4"/><rect x="40" y="130" width="240" height="230" fill="#b9b2a4" stroke="#8a8174" stroke-width="2"/><path d="M60 360 V250 H260 V360" fill="#8a8174"/><rect x="90" y="166" width="140" height="40" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2" transform="rotate(-4 160 186)"/><text x="160" y="194" text-anchor="middle" font-size="22" font-weight="700" fill="#c4402f" transform="rotate(-4 160 186)">CERRADO</text>`;
  o += `<rect x="176" y="214" width="84" height="32" fill="#f6f3ea" stroke="${IX_TINTA}" stroke-width="1.5"/><text x="218" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="${IX_TINTA}">CRAC EN</text><text x="218" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="${IX_TINTA}">NUEVA YORK</text>`;
  const fila = [["obrero", 0], ["obrero2", 1], ["descamisado2", 2], ["obrero", 1], ["obrero2", 0], ["inmigrante2", 2]];
  fila.forEach(([t, k], i) => { o += ixEpoca(330 + i * 46, G0, t, 1, "normal", 0.6, k); });
  o += `<path d="M630 360 l10 -60 h80 l10 60z" fill="#5b6762"/><path d="M640 300 q40 -20 80 0" stroke="${IX_TINTA}" stroke-width="3" fill="none"/>` + [650, 680, 710].map(x => `<path d="M${x} 290 q-8 -14 0 -28 q8 -14 0 -28" stroke="#c9d3cf" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("") + ixFuego(680, 362, 0.9) + ixEpoca(760, G0, "obrero2", -1, "normal", 0.6, 2);
  if (N) o += ixRot(160, 110, "fábricas que cierran", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(450, 196, "desocupados hacen fila", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(680, 210, "olla popular", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "1929: crisis mundial · 6 de septiembre de 1930: primer golpe de Estado", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.peronismo, {dib:N => {
  let o = `<rect x="490" y="130" width="290" height="190" fill="#f0b9b0" stroke="#b9736a" stroke-width="2"/>` + [520, 576, 632, 688, 744].map(x => `<path d="M${x - 16} 320 v-50 a16 16 0 0 1 32 0 v50z" fill="#d9958c"/><rect x="${x - 12}" y="160" width="24" height="34" fill="#fdf3dc"/>`).join("") + `<rect x="596" y="196" width="72" height="8" fill="#b9736a"/><path d="M600 204 v14 M612 204 v14 M624 204 v14 M636 204 v14 M648 204 v14 M660 204 v14" stroke="#b9736a" stroke-width="2"/><path d="M632 130 v-26 M624 112 h16" stroke="#74acdf" stroke-width="4"/>`;
  o += `<ellipse cx="140" cy="332" rx="100" ry="24" fill="#9ccfee" stroke="#8a9aa6" stroke-width="3"/><path d="M140 332 v-62" stroke="#8a9aa6" stroke-width="6"/><path d="M126 270 q14 -20 28 0" stroke="#9ccfee" stroke-width="4" fill="none"/>`;
  o += ixEpoca(96, 344, "descamisado", 1, "arriba", 0.5, 0) + ixEpoca(186, 344, "descamisado2", -1, "normal", 0.5, 2) + `<path d="M40 332 a100 24 0 0 0 200 0 a100 14 0 0 1 -200 0z" fill="#9ccfee" opacity="0.9"/>`;
  const T = ["descamisado", "obrero2", "descamisado2", "obrero", "descamisado", "obrero2", "descamisado2"];
  T.forEach((t, i) => { o += ixEpoca(284 + i * 30, 322, t, i % 2 ? -1 : 1, i % 3 ? "normal" : "arriba", 0.45, i); });
  o += `<rect x="270" y="196" width="190" height="32" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><text x="365" y="218" text-anchor="middle" font-size="14" font-weight="700" fill="${IX_TINTA}">OBREROS DE BERISSO</text><path d="M276 228 v40 M454 228 v40" stroke="#6b4a2a" stroke-width="3"/>`;
  T.forEach((t, i) => { o += ixEpoca(296 + i * 30, G0, t, i % 2 ? 1 : -1, i % 3 === 1 ? "arriba" : "normal", 0.5, i + 1); });
  if (N) o += ixRot(606, 100, "Casa Rosada", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(365, 180, "trabajadores en la plaza", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(140, 236, "«las patas en la fuente»", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "piden la libertad de Perón; en 1946 es elegido presidente", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.cordobazo, {sol:false, dib:N => {
  let o = `<rect x="20" y="170" width="190" height="190" fill="#b9b2a4" stroke="#8a8174"/><path d="M40 170 v-40 h24 v40 M90 170 v-60 h24 v60" fill="#8a8174"/><rect x="60" y="250" width="110" height="110" fill="#8a8174"/><rect x="590" y="150" width="190" height="210" fill="#f3efe3" stroke="#b9b2a4"/><path d="M580 152 L685 100 L790 152Z" fill="#e8e2d0" stroke="#b9b2a4"/>` + [620, 660, 700, 740].map(x => `<rect x="${x}" y="190" width="14" height="140" fill="#e8e2d0" stroke="#b9b2a4"/>`).join("");
  o += `<rect x="250" y="176" width="300" height="40" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><text x="400" y="203" text-anchor="middle" font-size="16" font-weight="700" fill="${IX_TINTA}">OBREROS Y ESTUDIANTES</text><path d="M260 216 v80 M540 216 v80" stroke="#6b4a2a" stroke-width="3"/>`;
  ["obrero", "estudiante", "obrero2", "estudiante", "obrero", "estudiante", "obrero2"].forEach((t, i) => { o += ixEpoca(250 + i * 44, G0, t, i % 2 ? -1 : 1, i % 3 === 0 ? "arriba" : "normal", 0.58, i); });
  o += `<path d="M538 360 h40 l-6 -18 h-28z" fill="#3b3b3b"/>` + ixFuego(558, 344, 0.8) + `<path d="M558 312 q-12 -20 6 -40 q16 -18 0 -40" stroke="#9aa5a0" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.6"/>`;
  if (N) o += ixRot(115, 96, "fábricas: obreros mecánicos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(685, 140, "universidad", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "Córdoba, mayo de 1969: protesta contra la dictadura de Onganía", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.revfrancesa, {sol:false, dib:N => {
  let o = `<rect x="40" y="130" width="230" height="230" fill="#a9a294" stroke="#8a8174" stroke-width="2"/>` + [40, 120, 200].map(x => `<rect x="${x}" y="100" width="70" height="260" fill="#b9b2a4" stroke="#8a8174" stroke-width="2"/>` + [0, 1, 2, 3].map(i => `<rect x="${x + i * 18}" y="90" width="12" height="12" fill="#b9b2a4"/>`).join("")).join("") + `<path d="M130 360 v-50 a25 25 0 0 1 50 0 v50z" fill="#5b4a3a"/>`;
  ["sanscul", "sansculotte", "sanscul", "sanscul", "sansculotte", "sanscul"].forEach((t, i) => { o += ixEpoca(310 + i * 46, G0, t, i % 2 ? 1 : -1, i % 3 === 0 ? "arriba" : "normal", 0.6, i); });
  o += `<path d="M470 236 v-62" stroke="#5b4a3a" stroke-width="3"/><rect x="470" y="174" width="14" height="26" fill="#0055a4"/><rect x="484" y="174" width="14" height="26" fill="#ffffff"/><rect x="498" y="174" width="14" height="26" fill="#ef4135"/>`;
  o += `<rect x="590" y="110" width="170" height="210" fill="#f3e6c4" stroke="#b9a58a" stroke-width="2"/><text x="675" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">DECLARACIÓN DE LOS</text><text x="675" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">DERECHOS DEL HOMBRE</text><text x="675" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">Y DEL CIUDADANO</text>` + [196, 212, 228, 244, 260, 276].map(y => `<path d="M608 ${y} h134" stroke="#8a7a6a" stroke-width="2"/>`).join("");
  if (N) o += ixRot(155, 70, "la Bastilla: 14 de julio de 1789", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(660, 92, "derechos para todos los ciudadanos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(430, 150, "gorro frigio: símbolo de libertad", {a:"middle", fs:13}) + ixRot(400, 384, "libertad, igualdad, fraternidad: contra la monarquía absoluta", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.exodo, {dib:N => {
  let o = ixCasa(46, 360, 56, 46) + ixCasa(108, 360, 48, 40) + `<rect x="138" y="346" width="84" height="14" fill="#c9b46a"/>` + ixFuego(156, 350, 0.7) + ixFuego(182, 352, 0.85) + ixFuego(208, 350, 0.7) + `<path d="M182 320 q-14 -30 8 -56 q22 -26 2 -60" stroke="#9aa5a0" stroke-width="12" fill="none" stroke-linecap="round" opacity="0.55"/>`;
  [[300, 0], [500, 1]].forEach(([x]) => { o += `<path d="M${x - 50} 330 h100 v-40 h-100z" fill="#c9a27a" stroke="#8a5a2b" stroke-width="2"/><path d="M${x - 50} 290 q50 -40 100 0" fill="#f3efe3" stroke="#b9b2a4" stroke-width="2"/><circle cx="${x - 30}" cy="340" r="18" fill="none" stroke="#5b4a3a" stroke-width="5"/><circle cx="${x + 30}" cy="340" r="18" fill="none" stroke="#5b4a3a" stroke-width="5"/><path d="M${x + 50} 318 h30" stroke="#5b4a3a" stroke-width="4"/>` + ixMula2(x + 104, G0, 0.62, 1); });
  o += ixEpoca(400, G0, "dama2", 1, "normal", 0.62, 1) + `<path d="M432 312 q-6 -22 10 -26 q18 2 14 26z" fill="#d9c6a4" stroke="#8a7a5a" stroke-width="2"/>`;
  o += ixEpoca(668, G0, "gaucho2", 1, "normal", 0.64, 2) + ixEpoca(712, G0, "campesina", 1, "normal", 0.46, 0) + ixEpoca(760, G0, "patriota", 1, "normal", 0.62, 0);
  o += ixFlecha(680, 196, 780, 196, IX_SUAVE);
  if (N) o += ixRot(78, 270, "Jujuy queda vacía", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(190, 236, "queman las cosechas", {a:"middle", fs:13}) + ixRot(730, 182, "hacia Tucumán", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(450, 196, "23 de agosto de 1812: el pueblo se retira con Belgrano", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "no dejan nada que le sirva al ejército realista", {a:"middle", fs:14, c:IX_NOTA});
  return o; }});

Object.assign(IX_ESCENAS.batallatucuman, {dib:N => {
  let o = `<rect x="0" y="300" width="800" height="60" fill="#c9d9a4"/>` + ixCasa(720, 300, 60, 46) + ixCasa(660, 300, 50, 40);
  o += ixBandera(70, 290, ["#74acdf", "#ffffff", "#74acdf"], 70) + ixBandera(410, 290, ["#c4402f", "#f2c230", "#c4402f"], 70);
  for (let i = 0; i < 6; i++) o += ixEpoca(96 + i * 40, 352, "patriota", 1, i === 2 ? "senala" : "normal", 0.4, i);
  for (let i = 0; i < 6; i++) o += ixEpoca(430 + i * 38, 352, "realista", -1, "normal", 0.4, i + 1);
  if (N) o += ixRot(180, 180, "Ejército del Norte, con Belgrano", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(540, 180, "ejército realista", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 120, "24 de septiembre de 1812, en el Campo de las Carreras", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(400, 384, "la victoria frenó el avance realista hacia el sur", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(690, 230, "San Miguel de Tucumán", {a:"middle", fs:13});
  return o; }});

Object.assign(IX_ESCENAS.guerras, {dib:N => {
  let o = `<rect width="800" height="360" fill="#dcdfe0"/><rect x="0" width="400" height="360" fill="#d9d6cc"/>`;
  o += `<path d="M0 250 H400 V360 H0Z" fill="#8a6a4a"/><path d="M50 250 V326 H310 V250Z" fill="#6b5038"/><path d="M50 326 H310" stroke="#a9845f" stroke-width="6"/>` + [70, 110, 150, 190, 230, 270, 300].map(x => `<path d="M${x} 252 v72" stroke="#5b4030" stroke-width="3"/>`).join("");
  [100, 170, 240].forEach((x, i) => { o += ixEpoca(x, 322, "soldado1", 1, "normal", 0.5, i); });
  o += [312, 330, 348, 321, 339].map((x, i) => `<ellipse cx="${x}" cy="${i < 3 ? 244 : 232}" rx="11" ry="7" fill="#c9b48a" stroke="#8a7a5a" stroke-width="1.5"/>`).join("");
  o += `<path d="M352 248 v-34 M392 248 v-34" stroke="#5b4a3a" stroke-width="3"/><path d="M352 222 l8 -6 l8 6 l8 -6 l8 6 l8 -6 M352 236 l8 -6 l8 6 l8 -6 l8 6 l8 -6" stroke="#4a4a4a" stroke-width="1.5" fill="none"/>`;
  o += `<path d="M400 0 V360" stroke="#9aa5a0" stroke-width="2" stroke-dasharray="8 6"/>`;
  o += `<path d="M410 360 V230 h50 v-30 l12 14 l10 -20 v36 h40 V180 l16 18 l14 -24 V360Z" fill="#9aa5a0"/><path d="M630 360 V210 h40 l8 -14 l10 18 h30 V160 l14 20 l12 -12 V360Z" fill="#8a9590"/>` + [430, 450, 540, 560, 650, 690, 744].map((x, i) => `<rect x="${x}" y="${250 + (i % 3) * 22}" width="12" height="14" fill="#5b6762"/>`).join("");
  o += `<path d="M724 164 q-16 -30 6 -52 q22 -22 0 -46" stroke="#7d8a84" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.5"/>` + ixFuego(722, 176, 0.9);
  o += `<rect x="400" y="344" width="400" height="16" fill="#7d8a84"/>` + ixTanque(560, 344) + ixAvion(520, 124, 0.8) + ixAvion(640, 96, 0.6);
  if (N) o += ixRot(200, 50, "1914-1918: Primera Guerra Mundial", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(200, 70, "guerra de trincheras", {a:"middle", fs:14}) + ixRot(330, 206, "alambre de púas", {a:"middle", fs:12, n:1}) + ixRot(600, 30, "1939-1945: Segunda Guerra Mundial", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(600, 52, "tanques, aviones y bombardeos a ciudades", {a:"middle", fs:14}) + ixRot(400, 384, "1945: se crea la ONU · 1948: Declaración Universal de los Derechos Humanos", {a:"middle", fs:13, c:IX_NOTA});
  return o; }});

(() => { const T = e => IX_TEMAS.find(t => t.e === e);
  const I = T("inmigracion"); if (I){ I.d1 = "¡Por fin llegamos a Buenos Aires!"; I.d2 = "Mañana vamos al Hotel de Inmigrantes."; }
  const N = T("industrial"); if (N) N.sit = "El curso analiza cómo cambió el trabajo con las fábricas y el ferrocarril en Inglaterra, entre fines del siglo XVIII y el siglo XIX.";
  const S = T("saenzpena"); if (S){ S.d2 = "Ahora nadie ve a quién voto."; S.sit = "En 1916 se elige presidente por primera vez con la Ley Sáenz Peña: el voto es secreto y obligatorio."; }
  const C = T("constitucion"); if (C) C.k = /constitucion (nacional|de 1853)|organizacion nacional|organizacion del estado|estado nacional|construccion del estado|\b1853\b|\bmitre\b|sarmiento|avellaneda|presidencias historicas/;
  const D = T("democracia83"); if (D) D.k = /recuperacion democratica|transicion democratica|retorno de la democracia|vuelta de la democracia|alfonsin|\b1983\b|argentina reciente|democracia,? neoliberalismo|construccion democratica|neoliberalismo|crisis de 2001|\bmenem\b/;
  const G = T("guerras"); if (G) G.k = /guerras? mundial|primera guerra|segunda guerra|trincheras|potencias del eje|\baliados\b|holocausto|revolucion rusa|entreguerras/;
  const F = T("feudal"); if (F) F.sit = "El curso analiza cómo era la vida en un feudo de Europa durante la Edad Media: el castillo, la iglesia y los campos.";
  const Gr = T("grecia"); if (Gr){ Gr.k = /antiguedad clasica|antiguedad|grecia|griegos|atenas|atenien|\broma\b|romanos|imperio romano|republica romana|democracia griega|\bpolis\b/; IX_TEMAS.splice(IX_TEMAS.indexOf(Gr), 1); ixAntes("votacion", Gr); }
  if (Gr) Gr.sit = "En el siglo V a. C., los ciudadanos de Atenas se reúnen en la colina Pnyx para decidir en asamblea.";
  const P = T("potosi"); if (P) P.sit = "En el Cerro Rico de Potosí, los mitayos sacan plata de las minas; desde Tucumán llegan mulas, tejidos y alimentos.";
  const R = T("crisis30"); if (R) R.sit = "En los años treinta, muchas fábricas cierran, aumenta la desocupación y en los barrios se organizan ollas populares.";
})();
IX_MINI = "";
function init116(){ IX_MINI = ""; }

