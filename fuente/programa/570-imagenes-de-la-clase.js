/* ============================================================
   Versión 97: imágenes a medida de la clase
   - 10 escenas nuevas (60): refracción, electrostática, polea, presión, digestión, disolución,
     ciudad y campo, Quilmes, fracciones y agua potable.
   - Rótulos y flechas propios: se ubican tocando el dibujo (o con las flechas del teclado).
   - Cambiar el texto de los rótulos de cada escena (o sacarlos).
   - Buscador de escenas por palabra.
   - «Imágenes para toda la clase»: inicio, desarrollo y cierre de una vez.
   - El cuadernillo a medida se guarda con la planificación.
   ============================================================ */
const ixNota14 = (x1, y1, x2, y2, t, lx, ly, a) => ixFlecha(x1, y1, x2, y2, IX_NOTA) + (t ? ixRot(lx, ly, t, {a:a || "start", c:IX_NOTA, fs:14}) : "");
const ixMesa = (x1, x2) => `<rect x="${x1}" y="300" width="${x2 - x1}" height="14" fill="#a8743f"/><path d="M${x1 + 20} 314 v46 M${x2 - 20} 314 v46" stroke="#8a5a2b" stroke-width="8"/>`;
const ixVaso = (x, agua, col) => `<path d="M${x - 40} 150 L${x - 30} 300 H${x + 30} L${x + 40} 150" fill="#f4fbff" stroke="#7aa6c2" stroke-width="3"/>` + (agua ? `<path d="M${x - 40 + 10 * (agua - 150) / 150} ${agua} L${x - 30} 300 H${x + 30} L${x + 40 - 10 * (agua - 150) / 150} ${agua}Z" fill="${col || "#9ccfee"}" opacity="0.8"/>` : "");
const ixCardon = (x, y, s) => `<path d="M${x} ${y} v${-64 * s} M${x} ${y - 30 * s} h${-16 * s} v${-20 * s} M${x} ${y - 40 * s} h${16 * s} v${-18 * s}" stroke="#2e7d4a" stroke-width="${9 * s}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
Object.assign(IX_ESCENAS, {
  refraccion:{t:"Un lápiz en un vaso de agua que parece quebrado", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = ixMesa(250, 550) + ixVaso(400, 196);
    o += `<path d="M361 196 H439" stroke="#4a90c2" stroke-width="2"/>`;
    o += `<line x1="374" y1="86" x2="406" y2="196" stroke="#f2a600" stroke-width="11" stroke-linecap="round"/><line x1="372" y1="80" x2="377" y2="96" stroke="#ee7fac" stroke-width="11" stroke-linecap="round"/>`;
    o += `<line x1="418" y1="198" x2="430" y2="270" stroke="#f2a600" stroke-width="11" stroke-linecap="round" opacity="0.85"/><path d="M424 268 L436 268 L432 286Z" fill="#3b2a20"/>`;
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(400, 46, "el lápiz parece quebrado en la superficie", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(462, 172, "aire", {fs:14}) + ixRot(462, 250, "agua", {fs:14}) + ixNota14(540, 196, 446, 196, "superficie", 546, 201) + ixRot(400, 340, "la luz cambia de dirección al pasar del agua al aire: refracción", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  electrostatica:{t:"Un globo frotado que levanta papelitos", lugar:"aula", pizarron:false, hablan:[150, 740], dib:N => {
    let o = ixMesa(280, 560);
    o += `<path d="M400 230 Q320 252 234 206" stroke="${IX_SUAVE}" stroke-width="1.5" fill="none"/><ellipse cx="400" cy="172" rx="44" ry="52" fill="#ec4647"/><path d="M394 222 l6 8 l6 -8z" fill="#c4302f"/><ellipse cx="384" cy="150" rx="8" ry="14" fill="#ffffff" opacity="0.35"/>`;
    [[386, 160], [414, 150], [396, 190], [420, 184], [404, 214]].forEach(([x, y]) => { o += `<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="700" fill="#ffffff">−</text>`; });
    [[372, 294, 10], [398, 292, -20], [436, 294, 30], [462, 292, -10], [384, 266, 25], [420, 254, -35], [404, 242, 15]].forEach(([x, y, r]) => { o += `<rect x="${x - 7}" y="${y - 4}" width="14" height="8" fill="#ffffff" stroke="#9fb0a8" stroke-width="1" transform="rotate(${r} ${x} ${y})"/>`; });
    o += ixPersona2(150, G0, 0, 1, "senala") + ixPersona2(740, G0, 1, -1);
    if (N) o += ixRot(460, 112, "globo frotado con el pelo: quedó con carga", {fs:14, c:IX_NOTA}) + ixNota14(500, 262, 436, 254, "los papelitos son atraídos", 506, 267) + ixRot(420, 340, "se cargó por frotamiento: electrización", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  polea:{t:"Subir un balde con una polea", lugar:"afuera", hablan:[110, 560], dib:N => {
    let o = `<path d="M300 360 V70 M500 360 V70" stroke="#8a5a2b" stroke-width="10"/><rect x="290" y="60" width="220" height="14" fill="#8a5a2b"/>`;
    o += `<path d="M400 74 v14" stroke="#5b6762" stroke-width="4"/><path d="M376 110 A24 24 0 0 1 424 110" stroke="#c9a27a" stroke-width="4" fill="none"/><circle cx="400" cy="110" r="22" fill="#9fb0a8" stroke="#5b6762" stroke-width="4"/><circle cx="400" cy="110" r="5" fill="#5b6762"/>`;
    o += `<path d="M376 110 V236 M424 110 L544 142" stroke="#c9a27a" stroke-width="4" fill="none"/><path d="M356 250 q20 -26 40 0" stroke="#5b6762" stroke-width="3" fill="none"/><path d="M352 250 h48 l-6 52 h-36z" fill="${IX_BORDES[0]}"/><ellipse cx="376" cy="252" rx="22" ry="5" fill="#8a7a6a"/>`;
    o += ixPersona2(110, G0, 0, 1) + ixPersona2(560, G0, 1, -1, "arriba");
    if (N) o += ixRot(400, 40, "polea fija: cambia la dirección de la fuerza", {a:"middle", fs:15, c:IX_NOTA}) + ixNota14(452, 130, 506, 144, "F", 474, 124) + ixNota14(334, 300, 334, 244, "sube", 326, 240, "end") + ixNota14(376, 306, 376, 352, "P", 384, 348);
    return o; }},
  presion:{t:"Zapatilla y taco en la arena: la presión", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect x="0" y="250" width="800" height="146" fill="#ead7a8"/>`;
    for (let i = 0; i < 40; i++) o += `<circle cx="${(i * 97) % 790 + 5}" cy="${262 + (i * 53) % 120}" r="1.6" fill="#c9b07a"/>`;
    o += `<path d="M150 250 Q250 266 350 250" fill="#cdb27c"/><rect x="160" y="238" width="182" height="14" rx="6" fill="#ffffff" stroke="#9fb0a8" stroke-width="2"/><path d="M168 238 Q168 194 220 188 L270 182 Q302 158 332 176 L342 238Z" fill="${IX_BORDES[0]}"/><path d="M236 196 l12 18 M252 192 l12 18 M268 188 l12 18" stroke="#ffffff" stroke-width="3"/>`;
    o += `<path d="M476 250 l6 36 h12 l6 -36z" fill="#b99a5f"/><path d="M480 196 Q470 232 498 236 L640 250 Q652 236 620 226 L542 198Z" fill="#ec4647"/><rect x="483" y="236" width="9" height="48" fill="#8f2a2a"/>`;
    if (N) o += ixNota14(254, 110, 254, 176, "peso: 600 N", 266, 132) + ixNota14(560, 110, 560, 186, "peso: 600 N", 572, 132) + ixRot(250, 312, "superficie grande: se hunde poco", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(560, 312, "superficie chica: se hunde mucho", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 54, "misma fuerza, distinta superficie: distinta presión (p = F / A)", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  digestion:{t:"El recorrido de los alimentos: la digestión", lugar:"aula", pizarron:false, hablan:[], dib:N => {
    let o = `<circle cx="400" cy="68" r="34" fill="#f3c9a5"/><rect x="388" y="98" width="24" height="16" fill="#f3c9a5"/><path d="M330 124 Q330 110 350 108 H450 Q470 110 470 124 L482 336 Q482 354 462 354 H338 Q318 354 318 336Z" fill="#fde3cf" stroke="#e0b48f" stroke-width="2"/><path d="M388 82 q12 8 24 0" stroke="#b9573a" stroke-width="3" fill="none"/>`;
    o += `<path d="M400 96 C400 128 404 150 414 168" stroke="#e07a5f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M410 166 C452 148 472 192 448 216 C430 234 398 224 392 208 C386 194 400 196 410 190Z" fill="#ee7fac"/>`;
    o += `<path d="M352 314 V238 H452 V314" stroke="#c4683f" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M392 214 q-28 8 -18 22 q30 6 48 -2 q18 10 -4 22 q-38 4 -44 -6 q-18 14 10 24 q38 2 54 -4 q12 14 -16 22 q-28 4 -38 -6" stroke="#f2a600" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if (N) o += ixNota14(290, 82, 384, 82, "boca", 284, 87, "end") + ixNota14(290, 134, 398, 134, "esófago", 284, 139, "end") + ixNota14(290, 300, 344, 296, "intestino grueso: absorbe agua", 284, 305, "end") + ixNota14(520, 186, 466, 190, "estómago", 526, 191) + ixNota14(520, 262, 440, 262, "intestino delgado: absorbe nutrientes", 526, 267);
    return o; }},
  disolucion:{t:"Azúcar en agua: soluto y solvente", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = ixMesa(230, 570) + ixVaso(320, 200) + ixVaso(490, 200, "#cfe8f7");
    for (let i = 0; i < 14; i++) o += `<rect x="${296 + (i * 7) % 46}" y="${288 - (i % 3) * 5}" width="5" height="5" fill="#ffffff" stroke="#c9d3cf" stroke-width="0.8"/>`;
    o += `<path d="M262 108 L320 128" stroke="#9fb0a8" stroke-width="5" stroke-linecap="round"/><ellipse cx="330" cy="132" rx="16" ry="7" fill="#c9d3cf"/>`;
    [[328, 152], [334, 168], [326, 184], [332, 196]].forEach(([x, y]) => { o += `<rect x="${x}" y="${y}" width="5" height="5" fill="#ffffff" stroke="#c9d3cf" stroke-width="0.8"/>`; });
    o += `<path d="M512 112 L478 266" stroke="#9fb0a8" stroke-width="5" stroke-linecap="round"/><path d="M462 236 q28 14 56 0 M466 262 q24 12 48 0" stroke="#7aa6c2" stroke-width="2" fill="none"/>`;
    o += ixFlecha(374, 240, 430, 240, IX_SUAVE) + ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixNota14(250, 140, 318, 150, "soluto: azúcar", 244, 145, "end") + ixNota14(250, 272, 292, 266, "solvente: agua", 244, 277, "end") + ixRot(490, 96, "solución: el azúcar no se ve, pero está", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(402, 228, "revolver", {a:"middle", fs:13});
    return o; }},
  ciudad:{t:"La ciudad y el campo", lugar:"afuera", hablan:[], dib:N => {
    let o = "";
    [[30, 160, 70], [110, 110, 60], [180, 190, 70], [260, 140, 60], [330, 210, 50]].forEach(([x, top, w], i) => {
      o += `<rect x="${x}" y="${top}" width="${w}" height="${330 - top}" fill="${["#c9d3cf", "#b9c6d6", "#d9cdb7", "#c4cfd8", "#e0d4c0"][i]}" stroke="#8a9aa6" stroke-width="1.5"/>`;
      for (let y = top + 14; y < 316; y += 26) for (let c = 0; c < Math.floor(w / 22); c++) o += `<rect x="${x + 8 + c * 22}" y="${y}" width="12" height="14" fill="#fdf3dc"/>`;
    });
    o += `<rect x="0" y="330" width="800" height="28" fill="#7a8288"/><path d="M0 344 H800" stroke="#ffffff" stroke-width="2" stroke-dasharray="18 14"/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) { const x = 460 + c * 22, y = 318 - r * 18; o += `<path d="M${x} ${y} v-30 M${x} ${y - 22} l-8 -10 M${x} ${y - 16} l8 -10" stroke="${["#2e7d4a", "#3d9a5a"][(r + c) % 2]}" stroke-width="3" stroke-linecap="round" fill="none"/>`; }
    o += `<rect x="690" y="180" width="80" height="60" fill="#fdf3dc" stroke="${IX_TINTA}" stroke-width="2"/><path d="M682 182 l48 -34 l48 34z" fill="#b9573a"/>`;
    o += `<rect x="384" y="304" width="60" height="26" rx="3" fill="${IX_BORDES[1]}"/><rect x="444" y="296" width="70" height="34" fill="#5b6762"/><path d="M448 296 q30 -18 62 0" fill="#3d9a5a"/><circle cx="400" cy="332" r="7" fill="#1d1d1d"/><circle cx="490" cy="332" r="7" fill="#1d1d1d"/>`;
    if (N) o += ixRot(200, 70, "espacio urbano", {a:"middle", fs:16, c:IX_NOTA}) + ixRot(200, 92, "mucha población, comercios y servicios", {a:"middle", fs:13}) + ixRot(600, 140, "espacio rural", {a:"middle", fs:16, c:IX_NOTA}) + ixRot(600, 162, "cultivos y poca población", {a:"middle", fs:13}) + ixRot(400, 384, "la ruta une el campo y la ciudad", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  quilmes:{t:"La Ciudad Sagrada de Quilmes", lugar:"afuera", hablan:[110, 700], dib:N => {
    let o = `<path d="M420 360 L620 130 L800 300 V360Z" fill="#a9784f"/><path d="M150 360 L340 76 L560 360Z" fill="#b9885a"/>`;
    [[300, 330, 190], [282, 290, 156], [264, 250, 120], [246, 210, 84]].forEach(([x, y, w]) => { o += `<path d="M${x - w / 2 + 40} ${y} h${w}" stroke="#e3d2b4" stroke-width="9" stroke-dasharray="11 3"/>`; });
    [[250, 344], [420, 336], [300, 270], [380, 230]].forEach(([x, y]) => { o += `<path d="M${x - 18} ${y} a18 10 0 1 1 36 0" stroke="#e3d2b4" stroke-width="7" fill="none" stroke-dasharray="9 3"/>`; });
    o += ixCardon(200, 354, 1) + ixCardon(500, 330, 0.8) + ixCardon(610, 350, 1.1);
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(340, 40, "Valles Calchaquíes (Tucumán)", {a:"middle", fs:15, c:IX_NOTA}) + ixNota14(470, 200, 386, 248, "pircas: muros de piedra", 476, 196) + ixNota14(560, 270, 506, 290, "cardón", 566, 268) + ixNota14(170, 128, 252, 246, "terrazas de cultivo", 40, 124);
    return o; }},
  fracciones:{t:"Repartir en partes iguales: fracciones", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = ixMesa(220, 580);
    const cx = 320, cy = 210, r = 72, P = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    for (let i = 0; i < 8; i++){ const [x0, y0] = P(-90 + i * 45), [x1, y1] = P(-45 + i * 45); o += `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${i < 3 ? "#f5a35c" : "#f9dcb0"}" stroke="#b9733a" stroke-width="2.5"/>`; }
    o += `<ellipse cx="${cx}" cy="296" rx="96" ry="6" fill="#d9cdb7"/>`;
    for (let i = 0; i < 4; i++) o += `<rect x="${430 + (i % 2) * 64}" y="${170 + Math.floor(i / 2) * 50}" width="60" height="46" rx="4" fill="${i === 0 ? "#8a4b2a" : "#5a3020"}" stroke="#3b2a20" stroke-width="2"/>`;
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(320, 124, "3/8 de la tarta", {a:"middle", fs:16, c:IX_NOTA}) + ixRot(492, 158, "1/4 del chocolate", {a:"middle", fs:16, c:IX_NOTA}) + ixRot(400, 340, "denominador: partes iguales del entero; numerador: partes que se toman", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  agua:{t:"Del río a la canilla: el agua potable", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M0 300 Q80 282 160 300 T320 300 V396 H0Z" fill="#6fb3e0"/><path d="M40 330 q20 -6 40 0 M180 350 q20 -6 40 0" stroke="#ffffff" stroke-width="2" fill="none"/>`;
    o += `<path d="M150 304 V250 H262" stroke="#5b6762" stroke-width="8" fill="none"/><rect x="262" y="196" width="208" height="104" rx="6" fill="#dfe6e3" stroke="#8a9aa6" stroke-width="2"/>`;
    [300, 366, 432].forEach((x, i) => { o += `<circle cx="${x}" cy="238" r="24" fill="${["#b9a58a", "#9ccfee", "#cfe8f7"][i]}" stroke="#5b6762" stroke-width="2"/><text x="${x}" y="244" text-anchor="middle" font-size="16" font-weight="700" fill="${IX_TINTA}">${i + 1}</text>`; });
    o += ixFlecha(326, 238, 340, 238, IX_SUAVE) + ixFlecha(392, 238, 406, 238, IX_SUAVE);
    o += `<path d="M470 250 H540 V152" stroke="#5b6762" stroke-width="8" fill="none"/><path d="M522 300 L534 152 M578 300 L566 152" stroke="#5b6762" stroke-width="6"/><rect x="514" y="108" width="72" height="46" rx="8" fill="#9fb0a8" stroke="#5b6762" stroke-width="2"/>`;
    o += `<path d="M586 130 H650 V230" stroke="#5b6762" stroke-width="8" fill="none"/><rect x="640" y="230" width="120" height="70" fill="#fdf3dc" stroke="${IX_TINTA}" stroke-width="2"/><path d="M630 232 l70 -44 l70 44z" fill="#b9573a"/><path d="M700 258 h22 v10" stroke="#5b6762" stroke-width="5" fill="none"/><path d="M722 274 q-4 8 0 12 q4 -4 0 -12z" fill="#6fb3e0"/>`;
    if (N) o += ixRot(70, 372, "río", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(366, 184, "planta potabilizadora", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(366, 322, "1 decantación · 2 filtración · 3 cloración", {a:"middle", fs:13, c:IX_NOTA}) + ixRot(550, 96, "tanque de reserva", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(700, 320, "agua potable", {a:"middle", fs:14, c:IX_NOTA});
    return o; }}
});
Object.assign(IX_ESC_AREA, {refraccion:"Física", electrostatica:"Física", polea:"Física", presion:"Física", digestion:"Biología", disolucion:"Química", ciudad:"Geografía", quilmes:"Historia", fracciones:"Matemática", agua:"Tecnología y ambiente"});
Object.keys(IX_ESCENAS).forEach(k => { IX_ESC_NOM[k] = IX_ESCENAS[k].t; });
IX_MINI = "";

const ixAntes = (e, T) => { const i = IX_TEMAS.findIndex(t => t.e === e); IX_TEMAS.splice(i < 0 ? IX_TEMAS.length : i, 0, T); };
ixAntes("circuito", {k:/electrostatica|cargas? electricas?|electrizacion|frotamiento|electricidad estatica/, e:"electrostatica", d1:"¡Mirá cómo levanta los papelitos!", d2:"¿Y si no lo frotás?", sit:"En el aula, un estudiante frota un globo contra su pelo y lo acerca a unos papelitos sobre la mesa.", q:"¿Por qué el globo atrae los papelitos? ¿Qué cambió al frotarlo?",
  esq:{forma:"causas", centro:"Globo que atrae papelitos", items:"Se frota el globo con el pelo\nPasan electrones al globo", items2:"El globo queda cargado\nAtrae objetos livianos"}, mapa:"Electrización | puede ser por | Frotamiento\nFrotamiento | transfiere | Electrones\nCargas iguales | se | Repelen\nCargas distintas | se | Atraen",
  pasos:"Frotar el globo con el pelo\nAcercarlo a los papelitos\nObservar qué pasa\nProbar sin frotar\nComparar", info:"2 | tipos | De carga: positiva y negativa.\n3 | formas | De electrizar: frotamiento, contacto e inducción.\n10 | papelitos | Alcanzan para probar en el aula.", ideas:"Al frotar, los cuerpos se cargan\nCargas iguales se repelen y distintas se atraen\nUn cuerpo cargado atrae objetos livianos", pal:"carga, electrización, atracción"});
ixAntes("mezclas", {k:/disolucion|soluto|solvente|solubilidad|disolver/, e:"disolucion", d1:"¿Dónde está el azúcar?", d2:"Sigue ahí: probalo.", sit:"En la merienda, una estudiante pone azúcar en un vaso con agua y revuelve hasta que no se ve más.", q:"¿Desapareció el azúcar? ¿Cómo podríamos comprobar que sigue en el agua?",
  esq:{forma:"comparacion", col1:"Soluto", col2:"Solvente", items:"Qué es | Lo que se disuelve | Lo que disuelve\nEn el ejemplo | Azúcar | Agua\nCantidad | Menor | Mayor"}, mapa:"Solución | está formada por | Soluto\nSolución | está formada por | Solvente\nAgua | es un | Solvente\nAzúcar | es un | Soluto",
  pasos:"Poner agua en un vaso\nAgregar una cucharada de azúcar\nRevolver\nObservar\nProbar el sabor", info:"200 | g | De azúcar se disuelven en 100 g de agua a 20 °C, aproximadamente.\n250 | mL | De agua tiene un vaso común.\n2 | componentes | Tiene la solución del ejemplo.", ideas:"Una solución es una mezcla homogénea\nEl soluto se disuelve en el solvente\nEl azúcar no desaparece: se mezcla con el agua", pal:"soluto, solvente, solución"});
ixAntes("reciclaje", {k:/agua potable|potabilizacion|potabilizadora|contaminacion del agua|cuidado del agua|uso responsable del agua/, e:"agua", d1:"", d2:"", sit:"El agua que sale de la canilla de la escuela viene de un río o de una perforación y pasa por una planta potabilizadora.", q:"¿Qué le hacen al agua antes de que llegue a la canilla? ¿Por qué no conviene tomar agua del río?",
  esq:{forma:"proceso", items:"Captación del río\nDecantación\nFiltración\nCloración\nTanque de reserva\nCanilla"}, mapa:"Agua potable | es apta para | Consumo\nPotabilización | incluye | Filtración\nPotabilización | incluye | Cloración\nAgua contaminada | puede causar | Enfermedades",
  pasos:"Tomar el agua del río\nDejar que decanten las partículas\nFiltrar\nAgregar cloro\nGuardar en el tanque\nLlevar por cañerías a las casas", info:"3 | etapas | Decantación, filtración y cloración.\n1 | % | Del agua del planeta es dulce y accesible, aproximadamente.\n150 | litros | Usa por día una persona en la ciudad, aproximadamente.", ideas:"El agua del río no es segura para tomar\nLa planta potabilizadora la limpia y la desinfecta\nHay que cuidar el agua potable", pal:"potabilización, filtración, cloración"});
IX_TEMAS.push(
  {k:/refraccion|reflexion de la luz|optica|indice de refraccion|\blentes?\b|espejos?/, e:"refraccion", d1:"¡El lápiz está quebrado!", d2:"Sacalo y fijate.", sit:"En el laboratorio, una estudiante pone un lápiz en un vaso con agua y lo mira de costado.", q:"¿Por qué el lápiz parece quebrado? ¿Qué le pasa a la luz al pasar del agua al aire?",
    esq:{forma:"comparacion", col1:"Reflexión", col2:"Refracción", items:"Qué pasa | La luz rebota | La luz cambia de dirección\nDónde | En una superficie, como un espejo | Al pasar de un medio a otro\nEjemplo | Vernos en el espejo | El lápiz quebrado en el agua"}, mapa:"Luz | puede sufrir | Refracción\nRefracción | ocurre al cambiar de | Medio\nMedio | cambia la | Velocidad de la luz\nLuz | puede sufrir | Reflexión",
    pasos:"La luz sale del lápiz bajo el agua\nLlega a la superficie\nCambia de dirección al pasar al aire\nLlega a nuestros ojos\nVemos el lápiz en otro lugar", info:"300.000 | km/s | Velocidad de la luz en el vacío, aproximadamente.\n225.000 | km/s | Velocidad de la luz en el agua, aproximadamente.\n2 | medios | Aire y agua, en el ejemplo.", ideas:"La luz cambia de dirección al pasar de un medio a otro\nEse fenómeno se llama refracción\nPor eso el lápiz parece quebrado", pal:"refracción, medio, rayo de luz"},
  {k:/poleas?|aparejos?|\btorno\b/, e:"polea", d1:"Así no tengo que subir la escalera.", d2:"¿Y pesa menos?", sit:"En una obra cerca de la escuela, un albañil sube un balde con mezcla usando una polea.", q:"¿Para qué sirve la polea fija? ¿Hace falta menos fuerza o solo cambia la dirección?",
    esq:{forma:"partes", centro:"Polea fija", items:"Rueda con un canal\nCuerda que pasa por el canal\nCarga: el balde\nFuerza: la persona que tira"}, mapa:"Polea fija | es una | Máquina simple\nPolea fija | cambia la | Dirección de la fuerza\nPolea móvil | reduce la | Fuerza necesaria",
    pasos:"Atar el balde a la cuerda\nPasar la cuerda por la polea\nTirar hacia abajo\nEl balde sube", info:"200 | N | Pesa el balde con mezcla.\n200 | N | Hacen falta con una polea fija.\n100 | N | Con una polea móvil, sin contar el rozamiento.", ideas:"La polea es una máquina simple\nLa polea fija cambia la dirección de la fuerza\nLa polea móvil reduce la fuerza a la mitad", pal:"polea, fuerza, máquina simple"},
  {k:/\bpresion\b|fuerza y superficie/, e:"presion", d1:"", d2:"", sit:"Dos personas que pesan lo mismo caminan por la arena: una con zapatillas y otra con zapatos de taco.", q:"¿Por qué el taco se hunde más si las dos personas pesan lo mismo?",
    esq:{forma:"comparacion", col1:"Zapatilla", col2:"Taco", items:"Fuerza (peso) | 600 N | 600 N\nSuperficie de apoyo | Grande | Chica\nPresión | Poca | Mucha\nSe hunde | Poco | Mucho"}, mapa:"Presión | depende de la | Fuerza\nPresión | depende de la | Superficie\nMás superficie | da | Menos presión",
    pasos:"Medir el peso\nMedir la superficie de apoyo\nDividir la fuerza por la superficie\nComparar las presiones", info:"600 | N | Pesa cada persona.\n200 | cm² | Apoya una zapatilla, aproximadamente.\n1 | cm² | Apoya un taco fino, aproximadamente.", ideas:"La presión es la fuerza por unidad de superficie\nCon la misma fuerza, menos superficie da más presión\nPor eso los cuchillos tienen filo", pal:"presión, fuerza, superficie"},
  {k:/digestion|sistema digestivo|aparato digestivo|nutricion humana/, e:"digestion", d1:"", d2:"", sit:"Después del almuerzo en el comedor de la escuela, el curso se pregunta adónde van los alimentos.", q:"¿Qué recorrido hacen los alimentos? ¿Dónde se absorben los nutrientes?",
    esq:{forma:"proceso", items:"Boca: masticación\nEsófago\nEstómago\nIntestino delgado: absorbe nutrientes\nIntestino grueso: absorbe agua"}, mapa:"Sistema digestivo | transforma los | Alimentos\nAlimentos | se convierten en | Nutrientes\nNutrientes | se absorben en el | Intestino delgado\nIntestino grueso | absorbe | Agua",
    pasos:"Masticar en la boca\nTragar por el esófago\nDigerir en el estómago\nAbsorber en el intestino delgado\nAbsorber agua en el intestino grueso", info:"7 | m | Mide el intestino delgado, aproximadamente.\n32 | dientes | Tiene una persona adulta.\n4 | horas | Puede tardar el estómago en vaciarse, aproximadamente.", ideas:"La digestión transforma los alimentos en nutrientes\nLos nutrientes se absorben en el intestino delgado\nEl intestino grueso absorbe agua", pal:"digestión, nutrientes, absorción"},
  {k:/quilmes|pueblos originarios|diaguitas?|calchaquies|valles calchaquies|\bincas?\b/, e:"quilmes", d1:"Estas paredes las hicieron sin cemento.", d2:"Son pircas: piedra sobre piedra.", sit:"El curso visita la Ciudad Sagrada de Quilmes, en los Valles Calchaquíes de Tucumán, y recorre los muros de piedra.", q:"¿Cómo vivían los quilmes? ¿Qué nos cuentan las construcciones que dejaron?",
    esq:{forma:"partes", centro:"Pueblo quilmes", items:"Vivienda: casas de piedra (pircas)\nCultivo: terrazas en las laderas\nDefensa: construcciones en el cerro\nOrigen: pueblo diaguita-calchaquí"}, mapa:"Quilmes | eran un pueblo | Diaguita-calchaquí\nQuilmes | construían con | Piedra\nQuilmes | cultivaban en | Terrazas\nQuilmes | resistieron a los | Españoles",
    pasos:"Se asientan en el valle\nConstruyen la ciudad en el cerro\nResisten a los españoles\nSon derrotados en el siglo XVII\nSon trasladados a la fuerza a Buenos Aires", info:"3 | guerras | Calchaquíes contra los españoles.\n1.200 | km | Hasta Buenos Aires, adonde fueron trasladados a la fuerza, aproximadamente.\n2.000 | m | Sobre el nivel del mar está el sitio, aproximadamente.", ideas:"Los quilmes eran un pueblo diaguita-calchaquí\nConstruían con piedra y cultivaban en terrazas\nResistieron a los españoles hasta el siglo XVII", pal:"pircas, diaguitas, resistencia"},
  {k:/espacios? urbanos?|espacios? rurales?|ciudad y (el )?campo|urbano y rural|urbanizacion/, e:"ciudad", d1:"", d2:"", sit:"Un camión lleva caña de azúcar desde el campo hasta un ingenio cerca de la ciudad.", q:"¿Qué diferencias hay entre el espacio urbano y el rural? ¿Cómo se relacionan?",
    esq:{forma:"comparacion", col1:"Urbano", col2:"Rural", items:"Población | Mucha, concentrada | Poca, dispersa\nActividades | Comercio, servicios e industria | Agricultura y ganadería\nEjemplo en Tucumán | San Miguel de Tucumán | Zonas cañeras del sur"}, mapa:"Espacio geográfico | puede ser | Urbano\nEspacio geográfico | puede ser | Rural\nRural | produce | Materias primas\nUrbano | ofrece | Servicios",
    pasos:"La caña crece en el campo\nSe cosecha en la zafra\nViaja en camión por la ruta\nSe procesa en el ingenio\nEl azúcar llega a la ciudad", info:"900.000 | habitantes | Tiene el Gran San Miguel de Tucumán, aproximadamente.\n2 | espacios | Urbano y rural.\n1 | ruta | Une el campo y la ciudad, en el ejemplo.", ideas:"El espacio urbano concentra población y servicios\nEl espacio rural produce materias primas\nLa ciudad y el campo se necesitan", pal:"urbano, rural, circulación"},
  {k:/fraccion(es)?|numeros racionales|fracciones equivalentes|partes iguales/, e:"fracciones", d1:"Yo me como 3 porciones.", d2:"Entonces comés 3/8 de la tarta.", sit:"En el cumpleaños de una compañera, cortan una tarta en 8 porciones iguales y un chocolate en 4.", q:"¿Qué fracción de la tarta se comieron? ¿Qué es más: 3/8 de tarta o 1/4?",
    esq:{forma:"partes", centro:"Fracción", items:"Numerador: cuántas partes se toman\nDenominador: en cuántas partes iguales se divide\nEntero: la tarta completa\nEjemplo: 3/8"}, mapa:"Fracción | tiene | Numerador\nFracción | tiene | Denominador\nDenominador | indica las | Partes iguales\nNumerador | indica las | Partes tomadas",
    pasos:"Dividir el entero en partes iguales\nContar las partes\nTomar algunas\nEscribir la fracción", info:"8 | porciones | Tiene la tarta.\n3 | porciones | Se comieron.\n5 | porciones | Quedan: 5/8 de la tarta.", ideas:"Una fracción representa partes iguales de un entero\nEl denominador indica en cuántas partes se divide\nEl numerador indica cuántas se toman", pal:"numerador, denominador, entero"}
);

/* ---------- Rótulos propios y cambios de texto ---------- */
const ixDes = t => String(t).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const ixLim = (v, a, b) => Math.max(a, Math.min(b, Number.isFinite(+v) ? +v : a));
function ixConCambios(svg, C){
  if (!C || !Object.keys(C).length) return svg;
  return svg.replace(/(<text[^>]*paint-order="stroke"[^>]*>)([^<]*)(<\/text>)/g, (m, a, t, c) => {
    const k = ixDes(t).trim(); if (!Object.prototype.hasOwnProperty.call(C, k)) return m;
    const n = String(C[k] ?? "").trim(); return n ? a + ixE(n) + c : "";
  });
}
const ixVeExtras = S => S.tipo !== "ilustracion" || S.notas !== false || !S.escena;
function ixIlustracion(S){
  const R = ixIlustracionV96(S);
  let svg = S.escena ? ixConCambios(R.svg, S.cambios) : R.svg;
  if (ixVeExtras(S) && (S.extra || []).length) svg = svg.replace(/<\/svg>\s*$/, ixExtrasSvg(S.extra, R.w, R.h) + "</svg>");
  return {...R, svg};
}
function ixAltV98(S){
  let a = ixAltV96(S);
  if (S.tipo === "ilustracion" && ixVeExtras(S)){ const L = (S.extra || []).map(r => String(r.t || "").trim()).filter(Boolean); if (L.length) a += ` Rótulos agregados: ${L.join("; ")}.`; }
  return a;
}

/* ---------- Editor: rótulos propios sobre la vista previa ---------- */
const IXR = {modo:null, cx:400, cy:200};
function ixRpMarcaV97(){
  const box = $("ixf-prev"), svg = box && box.querySelector("svg"); if (!svg) return;
  const old = svg.querySelector("#ix-rp-marca"); if (old) old.remove();
  if (!IXR.modo) return;
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("id", "ix-rp-marca");
  g.innerHTML = `<circle cx="${IXR.cx}" cy="${IXR.cy}" r="14" fill="none" stroke="#b83c74" stroke-width="3"/><path d="M${IXR.cx - 24} ${IXR.cy} h48 M${IXR.cx} ${IXR.cy - 24} v48" stroke="#b83c74" stroke-width="2"/>`;
  svg.appendChild(g);
}
function ixRpPintarV97(){
  const P = $("ix-rp"); if (!P) return;
  P.querySelector(".ix-rp-l").innerHTML = ixRpLista();
  const m = IXR.modo, h = $("ix-rp-h"), n = ((IX.spec && IX.spec.extra) || []).length;
  h.textContent = m ? (m.que === "pos" ? `Tocá en el dibujo dónde va el rótulo ${m.i + 1}. Con el teclado: flechas para moverlo y Enter para dejarlo.` : `Tocá en el dibujo adónde apunta la flecha del rótulo ${m.i + 1}. Con el teclado: flechas y Enter.`)
    : n ? "Escribí el texto de cada rótulo. «Ubicar» y «Flecha» se eligen tocando el dibujo." : "Sumá tus propios rótulos y flechas al dibujo: tocá «Agregar un rótulo» y después tocá dónde va.";
  const add = P.querySelector('[data-ixrp="add"]'); if (add) add.disabled = n >= 12;
  const box = $("ixf-prev");
  if (box){ box.classList.toggle("ix-apuntar", !!m); if (m){ box.setAttribute("tabindex", "0"); box.setAttribute("role", "application"); box.setAttribute("aria-label", h.textContent); } else { box.removeAttribute("tabindex"); box.setAttribute("role", "img"); } }
  ixRpMarca();
}
function ixRpPunto(e){
  const svg = $("ixf-prev").querySelector("svg"), M = svg && svg.getScreenCTM(); if (!M) return null;
  const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(M.inverse());
  return [Math.round(q.x), Math.round(q.y)];
}
function ixRpFijarV97(x, y){
  const m = IXR.modo; if (!m) return;
  const S = ixDesdeForm(); S.extra = (S.extra || []).map(o => ({...o})); IX.spec = S;
  const r = S.extra[m.i]; IXR.modo = null;
  if (r){ if (m.que === "pos"){ r.x = x; r.y = y; } else { r.ax = x; r.ay = y; } }
  ixPrevia(); ixRpPintar();
  const f = m.que === "pos" && m.nuevo ? document.querySelector(`[data-ixrpt="${m.i}"]`) : document.querySelector(`[data-ixrp="${m.que}|${m.i}"]`);
  if (f){ f.focus(); if (f.select) f.select(); }
  toast(m.que === "pos" ? "Rótulo ubicado." : "Flecha ubicada.");
}
function ixRpAccionV97(a){
  const [que, si] = a.split("|"), i = +si;
  const S = ixDesdeForm(); S.extra = (S.extra || []).map(o => ({...o})); IX.spec = S;
  if (que === "add"){
    if (S.extra.length >= 12){ toast("Se pueden agregar hasta 12 rótulos."); return; }
    S.extra.push({t:"Rótulo", x:400, y:60 + 34 * (S.extra.length % 8)});
    if (S.escena && S.notas === false){ S.notas = true; const c = $("ixf-notas"); if (c) c.checked = true; }
    ixPrevia(); ixRpModo(S.extra.length - 1, "pos", true); return;
  }
  if (que === "pos" || que === "fl"){ if (IXR.modo && IXR.modo.i === i && IXR.modo.que === que){ IXR.modo = null; ixRpPintar(); return; } ixRpModo(i, que); return; }
  if (que === "sinfl" && S.extra[i]){ delete S.extra[i].ax; delete S.extra[i].ay; IXR.modo = null; ixPrevia(); ixRpPintar(); const b = document.querySelector(`[data-ixrp="fl|${i}"]`); if (b) b.focus(); return; }
  if (que === "del"){ S.extra.splice(i, 1); IXR.modo = null; ixPrevia(); ixRpPintar(); const b = document.querySelector(`[data-ixrpt="${Math.min(i, S.extra.length - 1)}"]`) || document.querySelector('[data-ixrp="add"]'); if (b) b.focus(); }
}
function ixPrevia(){ const R = ixPreviaV96(); try { ixRpMarca(); } catch (e) { logSilencioso(e); } return R; }
function ixRenderV98(){
  IXR.modo = null;
  ixRenderV96();
  const v = document.querySelector("#ixf-panel .cgx-vista");
  if (v && IX.spec && IX.spec.tipo === "ilustracion" && !$("ix-rp")) v.insertAdjacentHTML("beforeend", `<div class="ix-rp" id="ix-rp"><p class="ix-rp-t">Rótulos y flechas propios</p><p class="hint" id="ix-rp-h" aria-live="polite"></p><ol class="ix-rp-l"></ol><button type="button" class="btn btn-sm" data-ixrp="add">Agregar un rótulo</button></div>`);
  ixRpPintar();
}

/* ---------- Buscador de escenas y cambio de rótulos ---------- */
function ixBuscarEscenas(q){
  const n = norm(q || "").trim(); if (n.length < 2) return [];
  const P = n.split(/\s+/);
  return Object.keys(IX_ESCENAS).map(k => {
    const E = IX_ESCENAS[k], T = IX_TEMAS.find(t => t.e === k) || {};
    const txt = norm([E.t, IX_ESC_AREA[k], T.sit, T.pal, T.ideas, T.q, T.esq && T.esq.items].join(" "));
    let p = 0; if (norm(E.t).includes(n)) p += 5; if (T.k && T.k.test(n)) p += 4; else if (T.k && T.k.source.includes(n)) p += 3; if (norm(IX_ESC_AREA[k] || "").includes(n)) p += 3; if (norm([T.pal, T.ideas, T.esq && T.esq.centro].join(" ")).includes(n)) p += 4; if (P.every(w => txt.includes(w))) p += 2;
    return [k, p];
  }).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 8).map(x => x[0]);
}
function ixBuscarPintar(q){
  const R = $("ix-busca-r"), N = $("ix-busca-n"); if (!R) return;
  const L = ixBuscarEscenas(q), larga = norm(q || "").trim().length >= 2;
  R.innerHTML = L.map(k => `<button type="button" class="ix-busca-b" data-ixmini="${k}">${esc(IX_ESCENAS[k].t)} <span>${esc(IX_ESC_AREA[k] || "")}</span></button>`).join("");
  N.textContent = !larga ? "" : L.length ? `${L.length} ${L.length === 1 ? "escena" : "escenas"}: tocá una para usarla.` : "No hay escenas con esa palabra. Probá con otra o armala vos con lugar, personas y objetos.";
}
function ixCamposV98(S){
  let h = ixCamposV96(S);
  if (S.tipo !== "ilustracion") return h;
  h = h.replace(/(<div class="f"><label for="ixf-escena">)/, `<div class="f ix-busca"><label for="ix-busca">Buscar una escena</label><input id="ix-busca" type="search" autocomplete="off" placeholder="Ej.: luz, fracciones, Quilmes"><p class="ix-busca-n" id="ix-busca-n" aria-live="polite"></p><div class="ix-busca-r" id="ix-busca-r"></div></div>$1`);
  if (S.escena && IX_ESCENAS[S.escena]){
    const rot = ixRotulos(ixIlustracionV96({...S, notas:true}).svg), C = S.cambios || {};
    if (rot.length) h += `<details class="ix-cam"${Object.keys(C).length ? " open" : ""}><summary>Cambiar el texto de los rótulos (${rot.length})</summary><p class="hint">Adaptá cada rótulo a tu clase. Si lo borrás, ese rótulo no sale.</p>${rot.map((r, i) => `<div class="f"><label for="ixcam-${i}">${esc(r)}</label><input id="ixcam-${i}" type="text" data-ixcam="${esc(r)}" value="${esc(C[r] ?? r)}" autocomplete="off"></div>`).join("")}<button type="button" class="linkbtn" data-ixcamreset="1">Volver a los rótulos originales</button></details>`;
  }
  return h;
}

/* ---------- Imágenes para toda la clase ---------- */
const IX_SERIE = [
  {id:"ini", mom:"inicio", tipo:"ilustracion", t:"La situación, sin rótulos, para que el curso piense", f:S => ({...S, notas:false}), cap:(S, tema) => `Situación inicial: ${tema}`, si:true},
  {id:"des", mom:"desarrollo", tipo:"ilustracion", t:"La misma escena con flechas y rótulos que explican", f:S => ({...S, notas:true}), cap:(S, tema) => `${tema}: la escena explicada`, si:true, escena:true},
  {id:"esq", mom:"desarrollo", tipo:"esquema", t:"Esquema del tema"},
  {id:"lin", mom:"desarrollo", tipo:"linea", t:"Pasos en orden"},
  {id:"map", mom:"cierre", tipo:"mapa", t:"Mapa conceptual para completar, con banco de palabras", f:S => ({...S, completar:true}), si:true},
  {id:"lam", mom:"cierre", tipo:"lamina", t:"Lámina de síntesis para el pizarrón"}
];
let IXS = [];
function abrirSerie(){
  const tema = (val("tema") || "").trim();
  if (!tema){ toast("Escribí primero el tema de la clase."); const t = $("tema"); if (t) t.focus(); return; }
  IXS = [];
  const ya = S => state.images.some(im => im.spec && im.kind === "dibujo" && im.spec.tipo === S.tipo && im.caption === S.titulo);
  IX_SERIE.forEach(o => {
    try {
      let S = {...ixDefecto(o.tipo), momento:o.mom}; if (o.f) S = o.f(S);
      if (o.escena && !S.escena) return;
      if (o.cap) S.titulo = o.cap(S, tema);
      const R = ixArmar(S); IXS.push({o, S, R, ya:ya(S)});
    } catch (e) { logSilencioso(e); }
  });
  let D = $("ixserie");
  if (!D){
    document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="ixserie" aria-labelledby="ixserie-t"><div class="lib-in"><div class="lib-head"><h2 id="ixserie-t">Imágenes para toda la clase</h2><button type="button" class="linkbtn" data-ixs="cerrar">Cerrar</button></div><p class="hint" id="ixserie-h"></p><ul class="ixs-l" id="ixserie-l"></ul><div class="lib-foot cgx-foot"><button type="button" class="btn btn-primary" data-ixs="ok">Agregar las elegidas</button><button type="button" class="btn" data-ixs="cerrar">Cancelar</button></div></div></dialog>`);
    D = $("ixserie");
    D.addEventListener("click", e => { const b = e.target.closest("[data-ixs]"); if (!b) return; if (b.dataset.ixs === "cerrar") cerrarDialogo("ixserie"); else ixSerieAgregar(); });
    D.addEventListener("change", ixSerieContar);
  }
  $("ixserie-h").textContent = `Para «${tema}». Elegí cuáles querés: cada una queda en su momento de la clase y después la podés editar.`;
  $("ixserie-l").innerHTML = IXS.map(({o, R, ya}, i) => `<li class="ixs-it"><label class="ixs-ck"><input type="checkbox" data-ixsel="${i}"${o.si && !ya ? " checked" : ""}> <span><strong>${esc(momLabel(o.mom))}:</strong> ${esc(o.t)}${ya ? " (ya está en la planificación)" : ""}</span></label><div class="ixs-prev" aria-hidden="true">${R.svg.replace("<svg ", '<svg focusable="false" ')}</div></li>`).join("");
  ixSerieContar();
  abrirDialogo("ixserie");
}
function ixSerieContar(){
  const n = document.querySelectorAll("#ixserie [data-ixsel]:checked").length, b = document.querySelector('#ixserie [data-ixs="ok"]');
  if (b){ b.textContent = n ? `Agregar ${n === 1 ? "la imagen elegida" : `las ${n} imágenes elegidas`}` : "Elegí al menos una"; b.disabled = !n; }
}
function ixSerieAgregar(){
  const sel = [...document.querySelectorAll("#ixserie [data-ixsel]:checked")].map(c => IXS[+c.dataset.ixsel]).filter(Boolean);
  if (!sel.length) return;
  IG.deMas = false;
  sel.forEach(({S, R}) => { addImage({id:newId(), kind:"dibujo", src:svgSrc(R.svg), w:R.w, h:R.h, caption:S.titulo || ixTipoNombre(S.tipo), momento:S.momento, spec:JSON.parse(JSON.stringify(S)), alt:ixAlt(S)}); });
  cerrarDialogo("ixserie");
  try { scheduleSave(); renderDoc(); } catch (e) { logSilencioso(e); }
  toast(sel.length === 1 ? "Imagen agregada a la planificación." : `${sel.length} imágenes agregadas a la planificación.`);
}

/* ---------- El cuadernillo se guarda con la planificación ---------- */
function ixcGuardarEstado(){
  try {
    if (!$("ixcuad")) return;
    state.cuad = {titulo:($("ixc-tit").value || "").trim(), orden:[...IXC.orden], fuera:[...IXC.fuera], indice:$("ixc-indice").checked, clave:$("ixc-clave2").checked};
    scheduleSave();
  } catch (e) { logSilencioso(e); }
}
function abrirCuadernillo(){
  const C = state.cuad;
  if (C){ IXC.orden = Array.isArray(C.orden) ? [...C.orden] : []; IXC.fuera = new Set(Array.isArray(C.fuera) ? C.fuera : []); }
  abrirCuadernilloV96();
  const D = $("ixcuad"); if (!D) return;
  $("ixc-tit").value = (C && C.titulo) || "Cuadernillo de actividades";
  $("ixc-indice").checked = !C || C.indice !== false; $("ixc-clave2").checked = !C || C.clave !== false;
  if (!D.dataset.guarda){
    D.dataset.guarda = "1";
    ["input", "change", "click"].forEach(ev => D.addEventListener(ev, () => setTimeout(ixcGuardarEstado, 0)));
    const h = D.querySelector(".hint"); if (h) h.textContent += " Lo que elijas queda guardado con la planificación.";
  }
}
function fotoV131(){ const f = fotoV96(); if (state.cuad) f.cuad = JSON.parse(JSON.stringify(state.cuad)); return f; }
function aplicarV131(saved){
  const r = aplicarV96(saved);
  state.cuad = saved && saved.cuad && typeof saved.cuad === "object" ? JSON.parse(JSON.stringify(saved.cuad)) : null;
  IXC.orden = []; IXC.fuera = new Set();
  return r;
}

CT_RUTAS.push({id:"serie-imagenes", t:"Imágenes para toda la clase", d:"Inicio, desarrollo y cierre de una vez, con el tema de la clase.", a:() => abrirSerie(), p:[[/imagenes para toda la clase|serie de imagenes|imagenes para (el inicio|cada momento)|varias imagenes/, 6]]});
CT_RUTAS.push({id:"rotulos-propios", t:"Agregar rótulos y flechas a una escena", d:"Tocá el dibujo para ubicar tus rótulos, o cambiá el texto de los que trae.", a:() => abrirImagenLapacho("ilustracion"), p:[[/rotulos? propios|agregar (un )?rotulo|agregar flechas?|cambiar (los )?rotulos|buscar (una )?escena/, 6]]});

function init110(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.closest("#img-serie")){ abrirSerie(); return; }
      if (t.closest("#btn-nueva")){ state.cuad = null; IXC.orden = []; IXC.fuera = new Set(); return; }
      const rp = t.closest("[data-ixrp]"); if (rp){ ixRpAccion(rp.dataset.ixrp); return; }
      if (IXR.modo && t.closest("#ixf-prev")){ const p = ixRpPunto(e); if (p) ixRpFijar(p[0], p[1]); return; }
      if (t.closest("[data-ixcamreset]")){ const S = ixDesdeForm(); S.cambios = {}; IX.spec = S; const c = $("ixf-campos"); if (c) c.innerHTML = ixCampos(S); ixPrevia(); const d = document.querySelector("#imgx details.ix-cam"); if (d){ d.open = true; const s = d.querySelector("summary"); if (s) s.focus(); } toast("Rótulos originales."); }
    });
    document.addEventListener("input", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.id === "ix-busca"){ ixBuscarPintar(t.value); return; }
      if (t.dataset.ixrpt != null && IX.spec){ const L = (IX.spec.extra || []).map(o => ({...o})); const r = L[+t.dataset.ixrpt]; if (r){ r.t = t.value; IX.spec = {...IX.spec, extra:L}; } return; }
      if (t.dataset.ixcam != null && IX.spec){ const C = {...(IX.spec.cambios || {})}, k = t.dataset.ixcam; if (t.value === k) delete C[k]; else C[k] = t.value; IX.spec = {...IX.spec, cambios:C}; }
    });
    document.addEventListener("keydown", e => {
      if (!IXR.modo || !e.target || e.target.id !== "ixf-prev") return;
      const d = e.shiftKey ? 2 : 10, mv = {ArrowLeft:[-d, 0], ArrowRight:[d, 0], ArrowUp:[0, -d], ArrowDown:[0, d]}[e.key];
      if (mv){ e.preventDefault(); const svg = $("ixf-prev").querySelector("svg"), vb = svg && svg.viewBox.baseVal; IXR.cx = ixLim(IXR.cx + mv[0], 0, vb ? vb.width : 800); IXR.cy = ixLim(IXR.cy + mv[1], 0, vb ? vb.height : 560); ixRpMarca(); return; }
      if (e.key === "Enter" || e.key === " "){ e.preventDefault(); ixRpFijar(IXR.cx, IXR.cy); return; }
      if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); const m = IXR.modo; IXR.modo = null; ixRpPintar(); const b = document.querySelector(`[data-ixrp="${m.que}|${m.i}"]`); if (b) b.focus(); }
    });
  } catch (err) { registrarError("init110", err, "aviso"); }
}

/* ============================================================
   Versión 98: rótulos con forma, color y tamaño, arrastrar y deshacer
   - Cada rótulo propio puede ser: rótulo (con flecha opcional), rótulo con recuadro,
     medida entre dos puntos (cota) o zona resaltada (óvalo).
   - Color (magenta, azul, verde o negro) y tamaño (chico, normal o grande).
   - Los rótulos, las puntas de las flechas y los extremos se arrastran con el dedo o el mouse.
   - «Deshacer» los últimos cambios de los rótulos.
   - 8 escenas nuevas (68): movimiento circular, lupa, ondas en una soga, sistema circulatorio,
     salto en largo, partes de la noticia, sistema solar y puntos cardinales.
   ============================================================ */
Object.assign(IX_ESCENAS, {
  calesita:{t:"La calesita vista desde arriba: movimiento circular", lugar:"afuera", hablan:[100, 720], dib:N => {
    const cx = 400, cy = 196, r = 128, a = -35 * Math.PI / 180, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
    let o = `<circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="#f2e3c4" stroke="#b9733a" stroke-width="4"/>`;
    for (let i = 0; i < 8; i++){ const b = i * Math.PI / 4; o += `<path d="M${cx} ${cy} L${(cx + (r + 14) * Math.cos(b)).toFixed(1)} ${(cy + (r + 14) * Math.sin(b)).toFixed(1)}" stroke="#d9b27c" stroke-width="2"/>`; }
    o += `<circle cx="${cx}" cy="${cy}" r="18" fill="#b9573a"/>`;
    [0, 2, 4, 6].forEach(i => { const b = -35 * Math.PI / 180 + i * Math.PI / 4; o += `<circle cx="${(cx + r * Math.cos(b)).toFixed(1)}" cy="${(cy + r * Math.sin(b)).toFixed(1)}" r="13" fill="${IX_BORDES[i]}" stroke="#ffffff" stroke-width="2"/>`; });
    o += `<path d="M${cx - 60} ${cy + 152} A160 160 0 0 0 ${cx + 60} ${cy + 152}" fill="none" stroke="${IX_SUAVE}" stroke-width="2" stroke-dasharray="6 5"/>` + ixFlecha(cx + 40, cy + 156, cx + 62, cy + 150, IX_SUAVE);
    o += ixPersona2(100, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N){ const tx = Math.sin(a), ty = -Math.cos(a);
      o += ixFlecha(px, py, px + 70 * tx, py + 70 * ty, IX_NOTA) + ixRot(px + 70 * tx + 10, py + 70 * ty - 2, "v (tangente)", {fs:14, c:IX_NOTA});
      o += ixFlecha(px, py, px + (cx - px) * 0.42, py + (cy - py) * 0.42, IX_NOTA) + ixRot(cx + 30, cy + 36, "aceleración hacia el centro", {fs:14, c:IX_NOTA});
      o += ixRot(cx - 70, cy + 40, "radio", {a:"middle", fs:14, c:IX_NOTA}) + `<path d="M${cx} ${cy} L${(cx + r * Math.cos(Math.PI * 0.75)).toFixed(1)} ${(cy + r * Math.sin(Math.PI * 0.75)).toFixed(1)}" stroke="${IX_NOTA}" stroke-width="2" stroke-dasharray="5 4"/>`;
      o += ixRot(400, 384, "da una vuelta en un período (T)", {a:"middle", fs:14, c:IX_NOTA}); }
    return o; }},
  lupa:{t:"Una lupa que concentra la luz del Sol", lugar:"afuera", sol:false, hablan:[110, 700], dib:N => {
    let o = IX_OBJ.sol(400, 34);
    [340, 370, 400, 430, 460].forEach(x => { o += `<path d="M${x} 92 V168" stroke="#f2c230" stroke-width="2.5"/><path d="M${x} 176 L400 300" stroke="#f2c230" stroke-width="2.5"/>`; });
    o += `<ellipse cx="400" cy="172" rx="78" ry="12" fill="#cfe8f7" stroke="#5b6762" stroke-width="4"/><path d="M478 172 L560 150" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>`;
    o += `<path d="M330 300 L470 300 L456 318 L316 318Z" fill="#fdf3dc" stroke="#c9b28f" stroke-width="2"/><circle cx="400" cy="304" r="6" fill="#f47230"/><circle cx="400" cy="304" r="12" fill="#f2a600" opacity="0.35"/>`;
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixNota14(500, 216, 468, 182, "lente convergente", 478, 234) + ixRot(476, 124, "rayos paralelos del Sol", {fs:14, c:IX_NOTA}) + ixNota14(500, 296, 410, 302, "foco: se concentra la luz", 506, 300) + `<path d="M300 176 V296" stroke="${IX_NOTA}" stroke-width="2"/>` + ixFlecha(300, 236, 300, 178, IX_NOTA) + ixFlecha(300, 236, 300, 294, IX_NOTA) + ixRot(292, 240, "distancia focal", {a:"end", fs:14, c:IX_NOTA});
    return o; }},
  ondas:{t:"Una onda en una soga", lugar:"afuera", hablan:[150, 650], dib:N => {
    const x0 = 230, x1 = 570, A = 44, L = 136, y0 = 206;
    let d = ""; for (let x = x0; x <= x1; x += 4) d += `${x === x0 ? "M" : "L"}${x} ${(y0 - A * Math.sin((x - x0) * 2 * Math.PI / L)).toFixed(1)} `;
    let o = `<path d="M${x0} ${y0} H${x1}" stroke="#9fb0a8" stroke-width="1.5" stroke-dasharray="6 5"/><path d="${d}" stroke="#c4683f" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    o += ixPersona2(150, G0, 0, 1, "senala") + ixPersona2(650, G0, 1, -1, "senala");
    if (N){ const c1 = x0 + L / 4, c2 = c1 + L, v1 = x0 + 3 * L / 4;
      o += `<path d="M${c1} ${y0 - A - 26} V${y0 - A - 10} M${c2} ${y0 - A - 26} V${y0 - A - 10}" stroke="${IX_NOTA}" stroke-width="2"/>` + ixFlecha((c1 + c2) / 2, y0 - A - 18, c1, y0 - A - 18, IX_NOTA) + ixFlecha((c1 + c2) / 2, y0 - A - 18, c2, y0 - A - 18, IX_NOTA) + ixRot((c1 + c2) / 2, y0 - A - 30, "longitud de onda (λ)", {a:"middle", fs:14, c:IX_NOTA});
      o += ixFlecha(c1, y0, c1, y0 - A + 2, IX_NOTA) + ixRot(c1 - 8, y0 + 20, "amplitud", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(c2 + L, y0 - A - 6, "cresta", {a:"middle", fs:13}) + ixRot(v1, y0 + A + 20, "valle", {a:"middle", fs:13});
      o += ixRot(400, 300, "la onda lleva energía, no la soga", {a:"middle", fs:14, c:IX_NOTA}); }
    return o; }},
  circulatorio:{t:"El corazón y la circulación de la sangre", lugar:"aula", pizarron:false, hablan:[], dib:N => {
    let o = `<circle cx="400" cy="62" r="32" fill="#f3c9a5"/><rect x="388" y="90" width="24" height="16" fill="#f3c9a5"/><path d="M330 118 Q330 104 350 102 H450 Q470 104 470 118 L482 300 Q482 318 462 318 H338 Q318 318 318 300Z" fill="#fde3cf" stroke="#e0b48f" stroke-width="2"/><path d="M350 318 V370 M450 318 V370" stroke="#f3c9a5" stroke-width="34"/>`;
    o += `<ellipse cx="368" cy="168" rx="26" ry="42" fill="#f6c1cf"/><ellipse cx="434" cy="168" rx="26" ry="42" fill="#f6c1cf"/>`;
    o += `<path d="M414 200 C414 184 432 184 432 198 C432 184 450 184 450 200 C450 218 432 228 432 236 C432 228 414 218 414 200Z" fill="#ec4647" transform="translate(-30 -6) scale(1.15) translate(-3 -18)"/>`;
    o += `<path d="M410 186 C404 130 404 100 404 70" stroke="#ec4647" stroke-width="5" fill="none"/><path d="M416 210 C440 260 452 300 452 360" stroke="#ec4647" stroke-width="5" fill="none"/>`;
    o += `<path d="M396 70 C396 100 394 130 392 182" stroke="#2f5fd0" stroke-width="5" fill="none"/><path d="M348 360 C348 300 360 260 392 214" stroke="#2f5fd0" stroke-width="5" fill="none"/>`;
    if (N) o += ixNota14(530, 200, 432, 202, "corazón: bombea la sangre", 536, 205) + ixNota14(530, 120, 406, 120, "arterias: salen del corazón", 536, 125) + ixNota14(270, 120, 394, 120, "venas: vuelven al corazón", 264, 125, "end") + ixNota14(270, 200, 348, 180, "pulmones: la sangre toma oxígeno", 264, 205, "end");
    return o; }},
  salto:{t:"Salto en largo: carrera, batida, vuelo y caída", lugar:"afuera", hablan:[720], dib:N => {
    let o = `<rect x="0" y="334" width="420" height="26" fill="#c4683f"/><rect x="404" y="334" width="16" height="26" fill="#ffffff"/><rect x="420" y="330" width="320" height="30" rx="6" fill="#ead7a8"/><path d="M630 344 q10 -8 20 0" stroke="#b99a5f" stroke-width="3" fill="none"/>`;
    o += `<path d="M412 300 Q520 120 636 300" stroke="${IX_SUAVE}" stroke-width="2" stroke-dasharray="6 6" fill="none"/>` + ixFant(ixCorredor(250, 334, 0), 0.35) + ixCorredor(520, 260, 0) + ixPersona2(720, G0, 1, -1, "senala");
    if (N) o += ixRot(110, 316, "carrera de impulso", {a:"middle", fs:14, c:IX_NOTA}) + ixNota14(398, 378, 410, 362, "tabla de batida", 392, 392, "end") + ixRot(440, 186, "vuelo", {a:"end", fs:14, c:IX_NOTA}) + `<path d="M412 376 H640" stroke="${IX_NOTA}" stroke-width="2"/>` + ixFlecha(526, 376, 412, 376, IX_NOTA) + ixFlecha(526, 376, 640, 376, IX_NOTA) + ixRot(526, 392, "distancia: 4 m", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  noticia:{t:"Las partes de una noticia", lugar:"aula", pizarron:false, hablan:[], dib:N => {
    let o = `<rect x="270" y="36" width="260" height="320" fill="#ffffff" stroke="#9fb0a8" stroke-width="2"/><text x="400" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="${IX_SUAVE}">DIARIO DE LA ESCUELA</text><path d="M286 68 H514" stroke="${IX_TINTA}" stroke-width="2"/>`;
    o += `<text x="290" y="88" font-size="11" fill="${IX_BORDES[7]}" font-weight="700">FERIA DE CIENCIAS</text><text x="290" y="114" font-size="19" font-weight="700" fill="${IX_TINTA}">La escuela ganó la</text><text x="290" y="136" font-size="19" font-weight="700" fill="${IX_TINTA}">Feria de Ciencias</text>`;
    o += `<text x="290" y="158" font-size="12" font-style="italic" fill="${IX_SUAVE}">El proyecto sobre el agua potable</text><text x="290" y="173" font-size="12" font-style="italic" fill="${IX_SUAVE}">obtuvo el primer premio provincial.</text>`;
    o += `<rect x="290" y="184" width="220" height="86" fill="#dcecfb"/><path d="M300 262 l50 -50 l34 30 l26 -20 l90 40z" fill="#8fbf8a"/><circle cx="470" cy="206" r="12" fill="#f2a600"/><text x="290" y="284" font-size="10" fill="${IX_SUAVE}">El equipo, con su maqueta.</text>`;
    for (let i = 0; i < 5; i++) o += `<path d="M290 ${300 + i * 11} H${i === 4 ? 420 : 510}" stroke="#c9d3cf" stroke-width="5"/>`;
    if (N) o += ixNota14(200, 84, 286, 84, "volanta", 194, 89, "end") + ixNota14(200, 124, 286, 124, "título", 194, 129, "end") + ixNota14(200, 165, 286, 165, "copete", 194, 170, "end") + ixNota14(600, 230, 514, 230, "foto", 606, 235) + ixNota14(600, 282, 514, 282, "epígrafe", 606, 287) + ixNota14(600, 322, 514, 318, "cuerpo", 606, 327) + ixRot(400, 384, "qué, quién, cuándo, dónde, cómo y por qué", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  sistemasolar:{t:"El sistema solar (sin escala)", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = ixCielo() + `<circle cx="-120" cy="200" r="190" fill="#f2a600"/><circle cx="-120" cy="200" r="210" fill="#f2a600" opacity="0.25"/>`;
    const P = [["Mercurio", 112, 5, "#b9a58a"], ["Venus", 150, 8, "#e6c27a"], ["Tierra", 194, 9, "#2f6fb8"], ["Marte", 236, 7, "#c4683f"], ["Júpiter", 330, 30, "#d9a066"], ["Saturno", 460, 24, "#e6cc8a"], ["Urano", 588, 14, "#8fd3d9"], ["Neptuno", 700, 13, "#3e6fd8"]];
    P.forEach(([n, x, r, c]) => { o += `<path d="M${x} 40 Q${x + 26} 200 ${x} 360" stroke="#5f6f94" stroke-width="1" fill="none" stroke-dasharray="4 6"/><circle cx="${x + 13}" cy="200" r="${r}" fill="${c}"/>`; if (n === "Saturno") o += `<ellipse cx="${x + 13}" cy="200" rx="40" ry="9" fill="none" stroke="#f3e2b0" stroke-width="3"/>`; if (n === "Tierra") o += `<circle cx="${x + 26}" cy="186" r="3" fill="#dddddd"/>`; });
    if (N){ P.forEach(([n, x, r], i) => { o += ixRotOsc(x + 13, i % 2 ? 200 - r - 14 : 200 + r + 22, n, {a:"middle", fs:13}); });
      o += `<path d="M108 270 V280 H262 V270 M330 270 V280 H726 V270" stroke="#ffffff" stroke-width="2" fill="none"/>` + ixRotOsc(185, 300, "planetas rocosos", {a:"middle", fs:14}) + ixRotOsc(528, 300, "planetas gaseosos", {a:"middle", fs:14}) + ixRotOsc(40, 380, "Sol", {fs:15}); }
    return o; }},
  cardinales:{t:"Los puntos cardinales y el Sol", lugar:"afuera", sol:false, hablan:[100, 230], dib:N => {
    let o = `<path d="M560 360 a80 80 0 0 1 160 0z" fill="#f2a600"/><path d="M0 360 Q200 330 400 352 T800 344 V360 H0z" fill="#cfe3c4"/>`;
    const cx = 450, cy = 190, r = 96;
    o += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#9fb0a8" stroke-width="2"/>`;
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy], i) => { o += `<path d="M${cx} ${cy} L${cx + dx * r * 0.9 - dy * 14} ${cy + dy * r * 0.9 + dx * 14} L${cx + dx * r} ${cy + dy * r} L${cx + dx * r * 0.9 + dy * 14} ${cy + dy * r * 0.9 - dx * 14}Z" fill="${i === 0 ? "#c4402f" : "#1f3d30"}"/>`; });
    [["N", cx, cy - r - 10], ["E", cx + r + 16, cy + 7], ["S", cx, cy + r + 24], ["O", cx - r - 16, cy + 7]].forEach(([t, x, y]) => { o += `<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="700" fill="${IX_TINTA}">${t}</text>`; });
    o += ixPersona2(100, G0, 0, 1, "senala") + ixPersona2(230, G0, 1, 1);
    if (N) o += ixRot(640, 268, "el Sol sale por el Este", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(346, 108, "se pone por el Oeste", {a:"end", fs:14, c:IX_NOTA}) + ixRot(620, 120, "al mediodía, en Tucumán,", {fs:14, c:IX_NOTA}) + ixRot(620, 140, "el Sol está hacia el Norte", {fs:14, c:IX_NOTA});
    return o; }}
});
Object.assign(IX_ESC_AREA, {calesita:"Física", lupa:"Física", ondas:"Física", circulatorio:"Biología", salto:"Educación Física", noticia:"Lengua y Filosofía", sistemasolar:"Ciencias de la Tierra y el espacio", cardinales:"Geografía"});
Object.keys(IX_ESCENAS).forEach(k => { IX_ESC_NOM[k] = IX_ESCENAS[k].t; });
IX_MINI = "";

ixAntes("fuerzas", {k:/movimiento circular|\bmcu\b|circular uniforme|velocidad angular|aceleracion centripeta|fuerza centripeta/, e:"calesita", d1:"¡Si me suelto salgo para afuera!", d2:"Saldrías derecho, por la tangente.", sit:"En la plaza, un estudiante da vueltas en la calesita mientras otro lo mira y cuenta cuánto tarda cada vuelta.", q:"¿Hacia dónde apunta la velocidad en cada momento? ¿Por qué cambia de dirección si la calesita gira siempre igual?",
  esq:{forma:"partes", centro:"Movimiento circular uniforme", items:"Trayectoria: una circunferencia\nVelocidad: tangente a la circunferencia\nAceleración: hacia el centro\nPeríodo: tiempo de una vuelta"}, mapa:"MCU | tiene trayectoria | Circular\nVelocidad | es | Tangente\nAceleración centrípeta | apunta hacia el | Centro\nPeríodo | es el tiempo de una | Vuelta",
  pasos:"Medir el radio de la calesita\nContar 5 vueltas con el cronómetro\nCalcular el período\nCalcular la velocidad", info:"4 | m | Radio de la calesita del ejemplo.\n8 | s | Tarda en dar una vuelta.\n3 | m/s | Velocidad aproximada del borde.", ideas:"En el MCU la velocidad cambia de dirección\nLa velocidad es tangente a la trayectoria\nLa aceleración apunta hacia el centro", pal:"período, radio, aceleración centrípeta"});
ixAntes("refraccion", {k:/\blentes?\b|\blupa|convergente|divergente|distancia focal|\bfoco\b/, e:"lupa", d1:"¡Mirá cómo brilla el punto en el papel!", d2:"Ahí se junta toda la luz.", sit:"En el patio, la profesora usa una lupa para concentrar la luz del Sol sobre un papel, sin mirar nunca el Sol a través de ella.", q:"¿Qué les pasa a los rayos de luz al atravesar la lupa? ¿Por qué el papel se calienta en un solo punto?",
  esq:{forma:"comparacion", col1:"Convergente", col2:"Divergente", items:"Forma | Más gruesa en el centro | Más fina en el centro\nRayos | Se juntan en el foco | Se separan\nEjemplo | Lupa | Anteojos para miopía"}, mapa:"Lente | puede ser | Convergente\nLente | puede ser | Divergente\nConvergente | junta los rayos en el | Foco\nFoco | está a la | Distancia focal",
  pasos:"Poner la lupa entre el Sol y el papel\nSubirla o bajarla despacio\nBuscar el punto más chico\nMedir la distancia focal", info:"10 | cm | Distancia focal de una lupa común, aproximadamente.\n2 | tipos | De lentes: convergentes y divergentes.\n1 | foco | Donde se juntan los rayos.", ideas:"Una lente convergente junta los rayos en el foco\nLa distancia focal va de la lente al foco\nNunca se mira el Sol a través de una lupa", pal:"lente, foco, distancia focal"});
ixAntes("hamaca", {k:/^(?!.*(sonido|sonora|electromagnetic))(?=.*(\bondas?\b|amplitud|longitud de onda|cresta))/, e:"ondas", d1:"Si muevo la mano más rápido, salen más ondas.", d2:"Y la soga no viene hacia acá.", sit:"En el patio, dos estudiantes sacuden una soga larga y observan cómo se forman las ondas.", q:"¿Qué se mueve de una punta a la otra: la soga o la energía? ¿Qué cambia si sacudo más rápido?",
  esq:{forma:"partes", centro:"Onda", items:"Cresta: el punto más alto\nValle: el punto más bajo\nAmplitud: la altura de la cresta\nLongitud de onda: de cresta a cresta"}, mapa:"Onda | transporta | Energía\nOnda | no transporta | Materia\nOnda | tiene | Amplitud\nOnda | tiene | Longitud de onda",
  pasos:"Atar una punta de la soga\nSacudir la otra punta\nObservar crestas y valles\nSacudir más rápido\nComparar la longitud de onda", info:"2 | m | Longitud de onda en la soga del ejemplo.\n3 | ondas | Por segundo: frecuencia de 3 Hz.\n6 | m/s | Velocidad de la onda (2 m por 3 Hz).", ideas:"Una onda transporta energía, no materia\nLa amplitud es la altura de la cresta\nLa longitud de onda va de cresta a cresta", pal:"amplitud, longitud de onda, frecuencia"});
IX_TEMAS.push(
  {k:/sistema circulatorio|aparato circulatorio|corazon|sangre|arterias?|\bvenas?\b|circulacion sanguinea/, e:"circulatorio", d1:"", d2:"", sit:"Después de correr, el curso siente el corazón latir fuerte y se pregunta adónde lleva la sangre.", q:"¿Qué hace el corazón? ¿Qué diferencia hay entre arterias y venas?",
    esq:{forma:"ciclo", items:"El corazón bombea la sangre\nLas arterias la llevan al cuerpo\nLas células toman oxígeno y nutrientes\nLas venas la traen de vuelta\nEn los pulmones toma oxígeno"}, mapa:"Sistema circulatorio | tiene un | Corazón\nCorazón | bombea la | Sangre\nArterias | salen del | Corazón\nVenas | vuelven al | Corazón",
    pasos:"El corazón bombea\nLa sangre sale por las arterias\nLlega a todo el cuerpo\nVuelve por las venas\nPasa por los pulmones", info:"5 | litros | De sangre tiene una persona adulta, aproximadamente.\n70 | latidos | Por minuto en reposo, aproximadamente.\n4 | cavidades | Tiene el corazón.", ideas:"El corazón bombea la sangre\nLas arterias salen del corazón y las venas vuelven\nLa sangre lleva oxígeno y nutrientes", pal:"corazón, arterias, venas"},
  {k:/salto en largo|atletismo|\bsaltos?\b|pista de atletismo|carrera de velocidad/, e:"salto", d1:"¡Batí justo en la tabla!", d2:"", sit:"En la clase de Educación Física, el curso practica salto en largo y mide cada salto con una cinta.", q:"¿Qué fases tiene el salto en largo? ¿Qué ayuda a saltar más lejos?",
    esq:{forma:"proceso", items:"Carrera de impulso\nBatida en la tabla\nVuelo\nCaída en la arena\nMedición"}, mapa:"Salto en largo | es una prueba de | Atletismo\nSalto en largo | tiene una | Carrera de impulso\nBatida | se hace en la | Tabla\nDistancia | se mide desde la | Tabla",
    pasos:"Tomar carrera\nPicar en la tabla con un pie\nVolar llevando las piernas adelante\nCaer en la arena\nMedir desde la tabla", info:"4 | m | Salto del ejemplo.\n20 | m | De carrera de impulso, aproximadamente.\n1 | pie | Se usa para la batida.", ideas:"El salto tiene carrera, batida, vuelo y caída\nLa velocidad de la carrera ayuda a saltar más lejos\nSe mide desde la tabla hasta la marca más cercana", pal:"batida, vuelo, impulso"},
  {k:/noticias?|texto periodistico|cronica periodistica|\bdiarios?\b|periodismo|medios de comunicacion/, e:"noticia", d1:"", d2:"", sit:"El curso arma el diario de la escuela y escribe una noticia sobre la Feria de Ciencias.", q:"¿Qué partes tiene una noticia? ¿Qué preguntas tiene que responder el primer párrafo?",
    esq:{forma:"partes", centro:"La noticia", items:"Volanta: el tema\nTítulo: lo más importante\nCopete: el resumen\nFoto y epígrafe\nCuerpo: los detalles"}, mapa:"Noticia | es un | Texto periodístico\nNoticia | tiene | Título\nNoticia | tiene | Copete\nCuerpo | responde | Qué, quién, cuándo, dónde",
    pasos:"Elegir el hecho\nResponder las seis preguntas\nEscribir el título\nEscribir el copete\nDesarrollar el cuerpo\nElegir la foto y el epígrafe", info:"6 | preguntas | Qué, quién, cuándo, dónde, cómo y por qué.\n5 | partes | Volanta, título, copete, foto y cuerpo.\n1 | hecho | Real y actual.", ideas:"La noticia informa un hecho real y actual\nVa de lo más importante a los detalles\nEl copete resume la noticia", pal:"volanta, copete, cuerpo"},
  {k:/sistema solar|planetas?|astronomia|\bastros?\b/, e:"sistemasolar", d1:"", d2:"", sit:"El curso arma una maqueta del sistema solar para la feria y discute cómo ordenar los planetas.", q:"¿En qué orden están los planetas? ¿Qué diferencia hay entre los rocosos y los gaseosos?",
    esq:{forma:"comparacion", col1:"Rocosos", col2:"Gaseosos", items:"Cuáles | Mercurio, Venus, Tierra, Marte | Júpiter, Saturno, Urano, Neptuno\nTamaño | Chicos | Grandes\nDistancia al Sol | Más cerca | Más lejos"}, mapa:"Sistema solar | tiene en el centro al | Sol\nSistema solar | tiene | Planetas rocosos\nSistema solar | tiene | Planetas gaseosos\nTierra | es un planeta | Rocoso",
    pasos:"Mercurio\nVenus\nTierra\nMarte\nJúpiter\nSaturno\nUrano\nNeptuno", info:"8 | planetas | Giran alrededor del Sol.\n150 | millones de km | Distancia de la Tierra al Sol, aproximadamente.\n365 | días | Tarda la Tierra en dar una vuelta al Sol.", ideas:"El Sol es una estrella\nHay 8 planetas: 4 rocosos y 4 gaseosos\nLa maqueta no está a escala", pal:"planeta, órbita, estrella"},
  {k:/puntos cardinales|orientacion|rosa de los vientos|brujula|norte y sur/, e:"cardinales", d1:"El Sol sale por allá: ese es el Este.", d2:"Entonces atrás nuestro está el Oeste.", sit:"Temprano a la mañana, en el patio, el curso busca el Este mirando por dónde sale el Sol.", q:"¿Cómo podemos encontrar el Norte sin brújula? ¿Hacia dónde está el Sol al mediodía en Tucumán?",
    esq:{forma:"partes", centro:"Puntos cardinales", items:"Norte: el Sol al mediodía, en Tucumán\nSur: la Cruz del Sur, de noche\nEste: por donde sale el Sol\nOeste: por donde se pone el Sol"}, mapa:"Puntos cardinales | son | Norte, Sur, Este y Oeste\nSol | sale por el | Este\nSol | se pone por el | Oeste\nBrújula | señala el | Norte",
    pasos:"Mirar por dónde sale el Sol\nSeñalar el Este con la mano derecha\nA la izquierda queda el Oeste\nAdelante queda el Norte\nAtrás queda el Sur", info:"4 | puntos | Cardinales.\n90 | ° | Entre un punto cardinal y el siguiente.\n12 | h | Al mediodía el Sol está hacia el Norte en Tucumán.", ideas:"El Sol sale por el Este y se pone por el Oeste\nEn Tucumán, al mediodía, el Sol está hacia el Norte\nLa brújula señala el Norte", pal:"norte, rosa de los vientos, orientación"}
);

/* ---------- Rótulos con forma, color y tamaño ---------- */
const IXR_COL = {m:["Magenta", "#b83c74"], a:["Azul", "#1f5fbf"], v:["Verde", "#1f7a4d"], n:["Negro", "#1d2a24"]};
const IXR_TAM = {ch:["Chico", 13], no:["Normal", 15], gr:["Grande", 19]};
const IXR_FORMA = {rot:"Rótulo", caja:"Recuadro", cota:"Medida", zona:"Zona"};
function ixExtrasSvg(L, W, H){
  return (L || []).filter(r => r && String(r.t || "").trim()).map(r => {
    const t = String(r.t).trim(), col = (IXR_COL[r.col] || IXR_COL.m)[1], fs = (IXR_TAM[r.tam] || IXR_TAM.no)[1], f = IXR_FORMA[r.f] ? r.f : "rot";
    const w = t.length * fs * 0.52, x = ixLim(r.x, 6, W - 6), y = ixLim(r.y, 8, H - 6);
    const ax = r.ax != null ? ixLim(r.ax, 4, W - 4) : null, ay = r.ay != null ? ixLim(r.ay, 4, H - 4) : null;
    const texto = (tx, ty, a) => ixRot(tx, ty, t, {a:a || "middle", fs, c:col});
    if (f === "cota"){
      const bx = ax ?? x + 120, by = ay ?? y, mx = (x + bx) / 2, my = (y + by) / 2, d = Math.hypot(bx - x, by - y) || 1, nx = -(by - y) / d, ny = (bx - x) / d, tk = 8;
      const lado = Math.abs(nx) > Math.abs(ny) ? (nx > 0 ? -1 : 1) : (ny > 0 ? -1 : 1);
      const tx = mx + nx * lado * (Math.abs(nx) * (w / 2 + 10)), ty = my + ny * lado * (Math.abs(ny) * (fs * 0.7 + 6)) + fs / 3;
      return `<path d="M${(x + nx * tk).toFixed(1)} ${(y + ny * tk).toFixed(1)} L${(x - nx * tk).toFixed(1)} ${(y - ny * tk).toFixed(1)} M${(bx + nx * tk).toFixed(1)} ${(by + ny * tk).toFixed(1)} L${(bx - nx * tk).toFixed(1)} ${(by - ny * tk).toFixed(1)}" stroke="${col}" stroke-width="2"/>` + ixFlecha(mx, my, x, y, col) + ixFlecha(mx, my, bx, by, col) + texto(ixLim(tx, 10 + w / 2, W - 10 - w / 2), ixLim(ty, fs + 4, H - 6));
    }
    if (f === "zona"){
      const rr = ax != null ? Math.max(14, Math.hypot(ax - x, ay - y)) : 40;
      return `<ellipse cx="${x}" cy="${y}" rx="${rr.toFixed(1)}" ry="${(rr * 0.8).toFixed(1)}" fill="${col}" fill-opacity="0.08" stroke="${col}" stroke-width="3" stroke-dasharray="9 5"/>` + texto(ixLim(x, 10 + w / 2, W - 10 - w / 2), y - rr * 0.8 - 8 < fs + 4 ? y + rr * 0.8 + fs + 6 : y - rr * 0.8 - 8);
    }
    const cx = ixLim(x, 10 + w / 2, W - 10 - w / 2), cy = ixLim(y, fs + 6, H - 8);
    let s = "";
    if (ax != null && ay != null){
      let sx = cx, sy = cy - fs / 3;
      if (Math.abs(ay - cy) > Math.abs(ax - cx) * 0.5) sy = ay > cy ? cy + 6 + (f === "caja" ? 4 : 0) : cy - fs - 4 - (f === "caja" ? 4 : 0); else sx = cx + (ax > cx ? 1 : -1) * (w / 2 + (f === "caja" ? 12 : 4));
      if (Math.hypot(ax - sx, ay - sy) > 16) s += ixFlecha(sx, sy, ax, ay, col);
    }
    if (f === "caja") s += `<rect x="${(cx - w / 2 - 8).toFixed(1)}" y="${(cy - fs - 3).toFixed(1)}" width="${(w + 16).toFixed(1)}" height="${fs + 12}" rx="6" fill="#ffffff" stroke="${col}" stroke-width="2"/>`;
    return s + texto(cx, cy);
  }).join("");
}

/* ---------- Editor: lista con forma, color y tamaño; deshacer; arrastrar ---------- */
IXR.hist = [];
function ixRpHist(){ try { IXR.hist.push(JSON.stringify((IX.spec && IX.spec.extra) || [])); if (IXR.hist.length > 30) IXR.hist.shift(); } catch (e) { logSilencioso(e); } }
const ixSelR = (attr, i, v, O, lab) => `<select ${attr}="${i}" aria-label="${lab} del rótulo ${i + 1}">${Object.entries(O).map(([k, x]) => `<option value="${k}"${v === k ? " selected" : ""}>${esc(Array.isArray(x) ? x[0] : x)}</option>`).join("")}</select>`;
function ixRpLista(){
  const L = (IX.spec && IX.spec.extra) || [], m = IXR.modo;
  return L.map((r, i) => {
    const f = IXR_FORMA[r.f] ? r.f : "rot", pr = q => !!(m && m.i === i && m.que === q);
    const segundo = f === "cota" ? "Otro extremo" : f === "zona" ? "Tamaño de la zona" : r.ax != null ? "Mover la flecha" : "Agregar flecha";
    return `<li class="ix-rp-it"><input type="text" data-ixrpt="${i}" value="${esc(r.t || "")}" aria-label="Texto del rótulo ${i + 1}" autocomplete="off" maxlength="60"><span class="ix-rp-o">${ixSelR("data-ixrpf", i, f, IXR_FORMA, "Forma")}${ixSelR("data-ixrpc", i, IXR_COL[r.col] ? r.col : "m", IXR_COL, "Color")}${ixSelR("data-ixrps", i, IXR_TAM[r.tam] ? r.tam : "no", IXR_TAM, "Tamaño")}</span><span class="ix-rp-b"><button type="button" class="btn btn-sm" data-ixrp="pos|${i}" aria-pressed="${pr("pos")}">${f === "cota" ? "Un extremo" : f === "zona" ? "Centro" : "Ubicar"}</button><button type="button" class="btn btn-sm" data-ixrp="fl|${i}" aria-pressed="${pr("fl")}">${segundo}</button>${(f === "rot" || f === "caja") && r.ax != null ? `<button type="button" class="btn btn-sm" data-ixrp="sinfl|${i}">Sin flecha</button>` : ""}<button type="button" class="btn btn-sm" data-ixrp="del|${i}" aria-label="Quitar el rótulo ${i + 1}">Quitar</button></span></li>`;
  }).join("");
}
function ixRpPintar(){
  ixRpPintarV97();
  const P = $("ix-rp"); if (!P) return;
  if (!P.querySelector("[data-ixrpundo]")){ const add = P.querySelector('[data-ixrp="add"]'); if (add) add.insertAdjacentHTML("afterend", ` <button type="button" class="btn btn-sm" data-ixrpundo="1">Deshacer</button>`); }
  const u = P.querySelector("[data-ixrpundo]"); if (u) u.disabled = !IXR.hist.length;
  const h = $("ix-rp-h"), n = ((IX.spec && IX.spec.extra) || []).length;
  if (h && !IXR.modo && n) h.textContent = "Arrastrá los rótulos y las puntas de las flechas sobre el dibujo, o usá los botones. Cada uno puede tener otra forma, color y tamaño.";
}
function ixRpModo(i, que, nuevo){
  const r = ((IX.spec && IX.spec.extra) || [])[i]; if (!r) return;
  IXR.modo = {i, que, nuevo:!!nuevo};
  if (que === "pos"){ IXR.cx = Math.round(r.x); IXR.cy = Math.round(r.y); }
  else { IXR.cx = Math.round(r.ax ?? (r.f === "cota" ? r.x + 120 : r.f === "zona" ? r.x + 40 : r.x)); IXR.cy = Math.round(r.ay ?? (r.f === "cota" || r.f === "zona" ? r.y : r.y + 60)); }
  ixRpPintar(); const box = $("ixf-prev"); if (box) box.focus();
}
function ixRpFijar(x, y){ if (IXR.modo) ixRpHist(); ixRpFijarV97(x, y); }
function ixRpAccion(a){
  if (!/^(pos|fl)\|/.test(a)) ixRpHist();
  ixRpAccionV97(a);
}
function ixRpDeshacer(){
  if (!IXR.hist.length) return;
  const L = JSON.parse(IXR.hist.pop()); IXR.modo = null;
  const S = ixDesdeForm(); S.extra = L; IX.spec = S; ixPrevia(); ixRpPintar();
  const u = document.querySelector("[data-ixrpundo]"); if (u && !u.disabled) u.focus(); else { const a = document.querySelector('[data-ixrp="add"]'); if (a) a.focus(); }
  toast("Se deshizo el último cambio de los rótulos.");
}
function ixRpCambiar(i, campo, v){
  ixRpHist();
  const S = ixDesdeForm(); S.extra = (S.extra || []).map(o => ({...o})); IX.spec = S; const r = S.extra[i]; if (!r) return;
  r[campo] = v;
  if (campo === "f" && (v === "cota" || v === "zona") && r.ax == null){ r.ax = r.x + (v === "cota" ? 120 : 40); r.ay = r.y; }
  if (campo === "f" && v === "cota" && r.t === "Rótulo") r.t = "medida";
  ixPrevia(); ixRpPintar();
  const s = document.querySelector(`[data-ixrp${campo === "f" ? "f" : campo === "col" ? "c" : "s"}="${i}"]`); if (s) s.focus();
}
/* Arrastrar: qué rótulo (o extremo) queda debajo del dedo */
function ixRpTocado(px, py){
  const svg = $("ixf-prev") && $("ixf-prev").querySelector("svg"), M = svg && svg.getScreenCTM(); if (!M) return null;
  const tol = 22 / (M.a || 1), L = (IX.spec && IX.spec.extra) || [];
  for (let i = L.length - 1; i >= 0; i--){ const r = L[i]; if (r.ax != null && Math.hypot(px - r.ax, py - r.ay) < tol) return {i, que:"a"}; }
  for (let i = L.length - 1; i >= 0; i--){
    const r = L[i], fs = (IXR_TAM[r.tam] || IXR_TAM.no)[1], w = String(r.t || "").length * fs * 0.52;
    if (r.f === "cota" || r.f === "zona"){ if (Math.hypot(px - r.x, py - r.y) < tol) return {i, que:"p"}; continue; }
    if (Math.abs(px - r.x) < w / 2 + tol / 2 && py > r.y - fs - tol / 2 && py < r.y + tol / 2) return {i, que:"p"};
  }
  return null;
}
const IXD = {act:null, raf:0};
function ixRpMarca(){
  ixRpMarcaV97();
  const svg = $("ixf-prev") && $("ixf-prev").querySelector("svg"); if (!svg || IXR.modo) return;
  const old = svg.querySelector("#ix-rp-asas"); if (old) old.remove();
  const L = ((IX.spec && IX.spec.extra) || []).filter(r => r && ixVeExtras(IX.spec)); if (!L.length) return;
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("id", "ix-rp-asas");
  g.innerHTML = L.map(r => [r.ax != null ? `<circle cx="${+r.ax || 0}" cy="${+r.ay || 0}" r="6" fill="#ffffff" stroke="#b83c74" stroke-width="2"/>` : "", (r.f === "cota" || r.f === "zona") ? `<circle cx="${+r.x || 0}" cy="${+r.y || 0}" r="6" fill="#ffffff" stroke="#b83c74" stroke-width="2"/>` : ""].join("")).join("");
  svg.appendChild(g);
}


function init111(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.closest("[data-ixrpundo]")) ixRpDeshacer();
    });
    document.addEventListener("change", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.dataset.ixrpt != null && IXR.pend){ IXR.hist.push(IXR.pend); IXR.pend = ""; const u = document.querySelector("[data-ixrpundo]"); if (u) u.disabled = false; }
      else if (t.dataset.ixrpf != null) ixRpCambiar(+t.dataset.ixrpf, "f", t.value);
      else if (t.dataset.ixrpc != null) ixRpCambiar(+t.dataset.ixrpc, "col", t.value);
      else if (t.dataset.ixrps != null) ixRpCambiar(+t.dataset.ixrps, "tam", t.value);
    });
    document.addEventListener("focusin", e => { const t = e.target; if (t instanceof Element && t.dataset && t.dataset.ixrpt != null) IXR.pend = JSON.stringify((IX.spec && IX.spec.extra) || []); });
    document.addEventListener("pointerdown", e => {
      if (IXR.modo || !(e.target instanceof Element) || !e.target.closest("#ixf-prev") || !IX.spec || !ixVeExtras(IX.spec)) return;
      const p = ixRpPunto(e); if (!p) return; const h = ixRpTocado(p[0], p[1]); if (!h) return;
      e.preventDefault(); ixRpHist();
      IX.spec = {...IX.spec, extra:IX.spec.extra.map(o => ({...o}))};
      IXD.act = {...h, id:e.pointerId, movio:false};
      try { $("ixf-prev").setPointerCapture(e.pointerId); } catch (err) { logSilencioso(err); }
    });
    document.addEventListener("touchstart", e => {
      if (IXR.modo || !(e.target instanceof Element) || !e.target.closest("#ixf-prev") || !IX.spec || !(IX.spec.extra || []).length || e.touches.length !== 1) return;
      const p = ixRpPunto(e.touches[0]); if (p && ixRpTocado(p[0], p[1])) e.preventDefault();
    }, {passive:false});
    document.addEventListener("pointermove", e => {
      const A = IXD.act; if (!A || e.pointerId !== A.id) return;
      const p = ixRpPunto(e); if (!p) return; const r = IX.spec.extra[A.i]; if (!r) return;
      if (A.que === "a"){ r.ax = p[0]; r.ay = p[1]; }
      else { const dx = p[0] - r.x, dy = p[1] - r.y; r.x = p[0]; r.y = p[1]; if (r.f === "zona" && r.ax != null){ r.ax += dx; r.ay += dy; } }
      A.movio = true;
      if (!IXD.raf) IXD.raf = requestAnimationFrame(() => { IXD.raf = 0; ixPrevia(); });
    });
    const fin = e => {
      const A = IXD.act; if (!A || e.pointerId !== A.id) return;
      IXD.act = null; if (IXD.raf){ cancelAnimationFrame(IXD.raf); IXD.raf = 0; }
      if (A.movio){ ixPrevia(); ixRpPintar(); } else IXR.hist.pop();
    };
    document.addEventListener("pointerup", fin); document.addEventListener("pointercancel", fin);
  } catch (err) { registrarError("init111", err, "aviso"); }
}

