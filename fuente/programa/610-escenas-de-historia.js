/* ============================================================
   Versión 104: escena para los totalitarismos (nazismo y fascismo)
   - Escena nueva «totalitarismos»: propaganda y culto al líder, masas uniformadas,
     comercios atacados y quema de libros. Sin símbolos nazis ni retratos de personas reales.
   - Tema completo: situación, pregunta, esquema, mapa, pasos, datos, ideas, error frecuente,
     fuente para analizar y línea de tiempo. Lo encuentran nazismo, fascismo, Hitler, Mussolini,
     estalinismo, Holocausto, Shoá, antisemitismo y entreguerras.
   - «Período de entreguerras» ya no cae en la hamaca (el péndulo).
   - Historia sin escena propia: la situación de entrada ya no habla de «algo que pasó en el barrio».
   ============================================================ */
Object.assign(IX_EPOCA, {
  uniformado:{tela:"#6b5a3a", pant:"#3b3b30", som:"gorra", somc:"#4a3e2a", botas:"#1d1d1d"},
  jerarca:{tela:"#4a4a3a", pant:"#3b3b30", som:"gorra", somc:"#2f2f26", botas:"#1d1d1d", camisa:"#e9e4d8", corbata:"#2b2b2b"},
  vecino30:{tela:"#4a4438", pant:"#4a4438", camisa:"#ffffff", corbata:"#5b3a2a", som:"bombin"},
  vecina30:{tela:"#5b6f86", falda:"#5b6f86", chal:"#c9a27a", som:"panuelo", somc:"#3b3631"}
});
IX_ESCENAS.totalitarismos = {t:"Los totalitarismos: propaganda y persecución (1933-1945)", lugar:"afuera", sol:false, hablan:[], dib:N => {
  let o = `<rect width="800" height="360" fill="#dedbd2"/><rect x="0" y="340" width="800" height="20" fill="#a9a294"/>`;
  o += `<rect x="20" y="70" width="240" height="290" fill="#cfc6b4" stroke="#8a8174" stroke-width="2"/><path d="M12 72 h256 l-10 -14 h-236z" fill="#8a8174"/>`;
  o += [[40, 104], [196, 104]].map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="170" fill="#b0302a"/><path d="M${x} ${y + 170} l22 14 l22 -14" fill="#b0302a"/>`).join("");
  o += `<rect x="98" y="300" width="84" height="60" fill="#5b4a3a"/><rect x="92" y="200" width="96" height="8" fill="#8a8174"/>` + [100, 112, 124, 136, 148, 160, 172, 184].map(x => `<path d="M${x} 208 v20" stroke="#8a8174" stroke-width="2.5"/>`).join("") + `<path d="M92 228 h96" stroke="#8a8174" stroke-width="3"/>`;
  o += ixEpoca(140, 202, "jerarca", 1, "senala", 0.5, 0) + `<path d="M158 174 v28" stroke="#2b2b2b" stroke-width="2"/><circle cx="158" cy="172" r="4" fill="#2b2b2b"/>`;
  o += `<path d="M260 132 h14" stroke="#5b5b5b" stroke-width="4"/><path d="M274 124 l26 -12 v40 l-26 -12z" fill="#7d7d7d" stroke="#4a4a4a" stroke-width="2"/><path d="M308 120 q8 12 0 24 M316 112 q14 20 0 40" fill="none" stroke="#7d7d7d" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) o += ixEpoca(296 + i * 26, 332, "uniformado", -1, "normal", 0.36, i);
  for (let i = 0; i < 6; i++) o += ixEpoca(284 + i * 28, 360, "uniformado", -1, "normal", 0.4, i + 1);
  o += `<rect x="460" y="196" width="150" height="164" fill="#e9dcc0" stroke="#8a7a5a" stroke-width="2"/><rect x="452" y="186" width="166" height="14" fill="#8a7a5a"/><rect x="476" y="226" width="80" height="74" fill="#bcd3e2" stroke="#5b4a3a" stroke-width="3"/><path d="M500 226 l8 30 l-20 18 M508 256 l30 -10 l10 40 M538 246 l18 -12" fill="none" stroke="#5b6762" stroke-width="2"/><rect x="568" y="250" width="30" height="110" fill="#7a4b2a"/>`;
  o += `<path d="M472 356 l10 -6 l6 8z M500 358 l12 -10 l4 10z M530 356 l8 -4 l2 6z" fill="#bcd3e2" stroke="#5b6762" stroke-width="1.5"/>`;
  const libros = [[650, 340, "#3d5a80"], [672, 340, "#a2412f"], [694, 340, "#5b6a3a"], [716, 340, "#7a4b2a"], [660, 326, "#c9a24a"], [684, 326, "#3d5a80"], [706, 326, "#a2412f"], [672, 312, "#5b6f86"], [696, 312, "#c9a24a"]];
  o += libros.map(([x, y, c]) => `<rect x="${x}" y="${y}" width="22" height="14" rx="2" fill="${c}" stroke="#2b2b2b" stroke-width="1"/>`).join("");
  o += ixFuego(684, 312, 1.5) + ixFuego(664, 330, 0.9) + ixFuego(708, 330, 0.9) + `<path d="M690 262 q-18 -30 6 -56 q24 -26 4 -60" stroke="#7d8a84" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.5"/>`;
  o += ixEpoca(764, G0, "vecina30", -1, "normal", 0.56, 1) + ixEpoca(626, G0, "vecino30", 1, "normal", 0.52, 2);
  if (N) o += ixRot(140, 44, "propaganda y culto al líder", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(360, 236, "masas uniformadas", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(535, 172, "1938: atacan comercios de judíos", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(700, 120, "1933: quema de libros", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "partido único, propaganda y persecución: el Holocausto asesinó a seis millones de judíos", {a:"middle", fs:13, c:IX_NOTA});
  return o; }};
IX_ESC_AREA.totalitarismos = "Historia"; IX_ESC_NOM.totalitarismos = IX_ESCENAS.totalitarismos.t;
(() => {
  const T = ixT(/nazismo|\bnazis?\b|totalitarism|fascismo|fascista|estalinismo|\bstalin\b|\bhitler\b|mussolini|holocausto|\bshoa\b|antisemitismo|entreguerras|republica de weimar|genocidio judio/, "totalitarismos", "", "",
    "En 1933 el partido nazi llega al gobierno de Alemania: prohíbe los demás partidos, controla la prensa con propaganda y persigue a judíos y opositores.",
    "¿Cómo consiguieron los totalitarismos el apoyo de tanta gente? ¿Qué derechos se perdieron?",
    {forma:"partes", centro:"Totalitarismos", items:"Partido único\nCulto al líder\nPropaganda y censura\nPersecución de opositores y minorías\nEl Estado controla todo"},
    "Totalitarismo | se basa en un | Partido único\nTotalitarismo | usa | Propaganda y censura\nPropaganda | busca el | Apoyo de las masas\nNazismo | persiguió a | Judíos, gitanos y opositores\nPersecución | terminó en el | Holocausto",
    "Crisis de 1929 y desocupación\nEl partido nazi suma votos\n1933: Hitler llega al gobierno\nSe prohíben los otros partidos y la prensa libre\nPersecución, guerra y Holocausto",
    "1922 | año | Mussolini llega al poder en Italia.\n1933 | año | Hitler llega al gobierno en Alemania.\n6 | millones | Judíos asesinados en el Holocausto.",
    "Un solo partido controla el Estado y la vida de las personas\nLa propaganda y la censura deciden qué se puede pensar y decir\nSe persigue a quien es distinto o piensa distinto\nRecordar el Holocausto ayuda a defender los derechos humanos",
    "totalitarismo, propaganda, partido único, antisemitismo, Holocausto");
  T.error = "Creer que los nazis llegaron al poder con un golpe: Hitler asumió en 1933 de forma legal y desde el gobierno destruyó la democracia.";
  T.ejemplo = "Un afiche de propaganda de los años treinta muestra a una familia sonriente y, detrás, la figura enorme del líder. Para analizarlo: ¿quién lo hizo y para quién?, ¿qué quiere que sienta quien lo mira?, ¿qué deja afuera?";
  T.ejTit = "Fuente para analizar";
  T.tiempo = "1919 | Tratado de Versalles\n1922 | Mussolini llega al poder en Italia\n1929 | Crisis mundial\n1933 | Hitler llega al gobierno en Alemania\n1935 | Leyes de Núremberg contra los judíos\n1938 | Noche de los Cristales Rotos\n1939 | Comienza la Segunda Guerra Mundial\n1945 | Termina la guerra y se liberan los campos";
  ixAntes("hamaca", T);
  const H = IX_TEMAS.find(t => t.e === "hamaca"); if (H) H.k = /pendulo|oscilac|\bperiodo\b(?! (de entreguerras|colonial|historico|independiente|hispanico|precolombino|de la historia))/;
})();
IX_MINI = "";
function ixDefecto(tipo){
  const S = ixDefectoV103(tipo);
  if (tipo === "ilustracion" && !S.escena && !val("img-detalle") && typeof hisTemas === "function"){
    const H = hisTemas()[0];
    if (H){ S.lugar = "aula"; S.situacion = `El curso estudia ${lcFirst(ixTema())} con fuentes de la época: qué pasó, por qué pasó y qué consecuencias tuvo.`; if (!val("pregunta")) S.pregunta = (H.preg && H.preg[0]) || "¿Qué pasó y por qué? ¿Qué consecuencias tuvo?"; }
  }
  return S;
}

/* ============================================================
   Versión 105: siete escenas nuevas de Historia con su tema completo
   - Roma (Senado, legión y Coliseo), la conquista de América (1492), la Revolución Rusa (1917),
     el imperialismo (reparto de África), la Campaña del Desierto (1879), el cierre de los ingenios
     de Tucumán (1966) y el acto escolar (efemérides).
   - Personajes de época nuevos: senadores, legionarios, conquistadores, frailes, pueblos originarios,
     marineros, funcionarios coloniales, soldados de 1879 y estudiantes con guardapolvo y escarapela.
   ============================================================ */
Object.assign(IX_EPOCA, {
  senador:{tela:"#f4efe2", manga:"piel", pant:"piel", chiton:"#7a2a5a", sandalia:1},
  plebeyo:{tela:"#b9a27a", manga:"piel", pant:"piel", tunica:"#8a7450", sandalia:1, pelo:"barba"},
  legionario:{tela:"#a83232", manga:"piel", pant:"piel", tunica:"#c9a24a", botas:"#8a5a2b", som2:"galea"},
  conquistador:{tela:"#9aa5a0", pant:"#5b3a2a", botas:"#3b2a20", pelo:"barba", som2:"morrion"},
  fraile:{tela:"#6b5038", falda:"#6b5038", som:"capucha", somc:"#5b4030"},
  originario:{tela:"#c9a27a", manga:"piel", pant:"piel", tunica:"#a2412f", pelo:"largo", som2:"vincha"},
  originaria:{tela:"#d9b77c", manga:"piel", falda:"#a2412f", pelo:"largo"},
  originario2:{tela:"#d8cfc0", pant:"#5b4a3a", poncho:"#8a3a2a", guarda:"#f3efe3", pelo:"largo", som2:"vincha"},
  originaria2:{tela:"#5b4a3a", falda:"#5b4a3a", chal:"#a2412f", pelo:"largo"},
  marinero:{tela:"#1f2f4a", pant:"#1f2f4a", som2:"marinero", fusil:1},
  soldadorojo:{tela:"#6b6448", pant:"#4a4438", botas:"#2b2b2b", som:"gorra", somc:"#5b5640", fusil:1},
  colono:{tela:"#efe9da", pant:"#efe9da", botas:"#5b3a2a", som2:"salacot", pelo:"bigote"},
  cargador:{tela:"#e9dcc0", manga:"piel", pant:"piel", tunica:"#c9a27a"},
  soldado1879:{tela:"#2c3e66", pant:"#5b5b6b", botas:"#1d1d1d", som2:"kepi", fusil:1, pelo:"bigote"},
  mujer66:{tela:"#b5654a", falda:"#5b6f86", pelo:"rodete"},
  guardapolvo:{tela:"#ffffff", pant:"#34495e", escarapela:1},
  guardapolvo2:{tela:"#ffffff", falda:"#ffffff", pelo:"largo", escarapela:1}
});
const IX_SOM2 = {
  galea:`<path d="M-27 -170 a27 30 0 0 1 54 0z" fill="#c9a24a"/><path d="M-20 -194 q20 -36 40 0 q-20 -14 -40 0z" fill="#c4202f"/><rect x="-28" y="-172" width="9" height="22" rx="3" fill="#c9a24a"/>`,
  morrion:`<path d="M-36 -182 q36 8 72 0 q-10 -8 -16 -8 q-2 -30 -20 -38 q-18 8 -20 38 q-6 0 -16 8z" fill="#9aa5a0" stroke="#5b6762" stroke-width="1.5"/>`,
  kepi:`<path d="M-22 -178 L-18 -212 H18 L22 -178z" fill="#2c3e66"/><path d="M10 -180 h26 q-4 6 -12 6 h-14z" fill="#1d1d1d"/><rect x="-22" y="-183" width="44" height="5" fill="#c9a24a"/>`,
  salacot:`<path d="M-38 -184 Q0 -232 38 -184 Q0 -194 -38 -184z" fill="#efe9da" stroke="#b9b2a4" stroke-width="1.5"/>`,
  vincha:`<path d="M-25 -178 h50" stroke="#c4202f" stroke-width="5"/>`,
  marinero:`<rect x="-24" y="-198" width="48" height="16" rx="5" fill="#1f2f4a"/><rect x="-24" y="-187" width="48" height="4" fill="#ffffff"/>`
};
function ixEpoca(x, y, tipo, mira, pose, s, k){
  const g = ixEpocaV103(x, y, tipo, mira, pose, s, k), D = IX_EPOCA[tipo] || {};
  let extra = "";
  if (D.escarapela) extra += `<circle cx="12" cy="-122" r="6.5" fill="#74acdf"/><circle cx="12" cy="-122" r="3" fill="#ffffff"/>`;
  if (D.som2 && IX_SOM2[D.som2]) extra += IX_SOM2[D.som2];
  return extra ? g.replace(/<\/g>$/, extra + "</g>") : g;
}
const ixCarabela = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-52 0 h104 l-14 26 h-78z" fill="#7a4b2a" stroke="#4a2f1a" stroke-width="2"/><path d="M-52 0 l-8 -14 h20z M52 0 l10 -16 h-22z" fill="#7a4b2a"/><path d="M-20 0 v-86 M18 0 v-70" stroke="#4a2f1a" stroke-width="4"/><path d="M-42 -78 h44 v40 h-44z M2 -64 h34 v32 h-34z" fill="#f3efe3" stroke="#b9b2a4" stroke-width="1.5"/><path d="M-20 -72 v28 M-34 -58 h28 M19 -60 v24 M8 -48 h22" stroke="#c4202f" stroke-width="4"/></g>`;
const ixPalmera = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M0 0 q-6 -60 6 -120" stroke="#8a6a44" stroke-width="10" fill="none"/><path d="M6 -120 q-40 -10 -56 14 M6 -120 q40 -14 56 10 M6 -120 q-24 -30 -50 -24 M6 -120 q26 -30 50 -20 M6 -120 q2 -30 -6 -40" stroke="#3d9a5a" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
const ixToldo = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-46 0 Q-44 -56 0 -60 Q44 -56 46 0z" fill="${c || "#a8875a"}" stroke="#6b4a2a" stroke-width="2"/><path d="M-10 0 v-30 a10 10 0 0 1 20 0 v30z" fill="#4a3424"/><path d="M-20 -58 l-6 -14 M18 -58 l6 -14" stroke="#6b4a2a" stroke-width="3"/></g>`;
const ixBanderaArg = (x, y, h) => `<path d="M${x} ${y} V${y - h}" stroke="#7d7d7d" stroke-width="4"/><rect x="${x + 2}" y="${y - h}" width="60" height="13" fill="#75aadb"/><rect x="${x + 2}" y="${y - h + 13}" width="60" height="13" fill="#ffffff"/><rect x="${x + 2}" y="${y - h + 26}" width="60" height="13" fill="#75aadb"/><circle cx="${x + 32}" cy="${y - h + 19.5}" r="4.5" fill="#f2a600"/>`;

Object.assign(IX_ESCENAS, {
  roma:{t:"Roma: el Senado, la legión y el Coliseo", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M20 92 L140 56 L260 92Z" fill="#efe6d2" stroke="#b9b2a4" stroke-width="2"/><rect x="24" y="92" width="232" height="12" fill="#e3d9c0" stroke="#b9b2a4"/>` + [36, 74, 112, 150, 188, 226].map(x => `<rect x="${x}" y="104" width="18" height="170" fill="#f3ecdc" stroke="#b9b2a4" stroke-width="1.5"/>`).join("") + `<rect x="14" y="274" width="252" height="14" fill="#e3d9c0" stroke="#b9b2a4"/><rect x="4" y="288" width="272" height="14" fill="#d9cdb2" stroke="#b9b2a4"/>`;
    o += `<rect x="470" y="150" width="330" height="210" fill="#d9c39a"/><rect x="470" y="150" width="330" height="12" fill="#c4ad84"/>` + Array.from({length:7}, (_, i) => `<rect x="${486 + i * 46}" y="168" width="14" height="18" fill="#a8875a"/><path d="M${480 + i * 46} 250 v-36 a14 14 0 0 1 28 0 v36z M${480 + i * 46} 340 v-50 a14 14 0 0 1 28 0 v50z" fill="#8a6a44"/>`).join("") + `<path d="M470 196 h330 M470 260 h330" stroke="#b9a27a" stroke-width="4"/>`;
    o += ixEpoca(70, 302, "senador", 1, "senala", 0.62, 0) + ixEpoca(140, 302, "senador", -1, "normal", 0.62, 2) + ixEpoca(210, 302, "senador", -1, "arriba", 0.62, 1);
    o += ixEpoca(320, G0, "plebeyo", 1, "normal", 0.7, 1);
    o += `<path d="M444 360 L420 130" stroke="#6b4a2a" stroke-width="4"/><path d="M420 130 l-4 -16 l10 14z" fill="#9aa5a0"/>` + ixEpoca(400, G0, "legionario", -1, "normal", 0.78, 0) + `<rect x="358" y="246" width="30" height="58" rx="6" fill="#a83232" stroke="#c9a24a" stroke-width="4"/><circle cx="373" cy="275" r="5" fill="#c9a24a"/>`;
    if (N) o += ixRot(140, 40, "Senado: la República (desde 509 a. C.)", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 172, "legionario", {a:"middle", fs:13}) + ixRot(320, 204, "plebeyo", {a:"middle", fs:13}) + ixRot(600, 138, "Coliseo (año 80)", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "de la República al Imperio (27 a. C.): leyes, caminos, acueductos y el latín", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  conquista:{t:"La llegada de los europeos a América (1492)", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M0 250 H380 Q400 300 360 360 H0Z" fill="#7fb8d9"/><path d="M380 250 Q420 300 360 360 H800 V300 Q600 280 380 250Z" fill="#ead9a8"/>`;
    o += ixCarabela(80, 262, 0.9) + ixCarabela(210, 250, 0.75) + ixCarabela(320, 272, 0.95);
    o += `<path d="M300 300 q20 10 46 4" stroke="#ffffff" stroke-width="2" fill="none"/>`;
    o += ixEpoca(420, G0, "conquistador", 1, "arriba", 0.78, 0) + `<path d="M444 200 V158" stroke="#5b4a3a" stroke-width="3"/><rect x="444" y="158" width="30" height="22" fill="#f3efe3" stroke="#5b4a3a"/><path d="M459 160 v18 M447 169 h24" stroke="#c4202f" stroke-width="3"/>`;
    o += ixEpoca(488, G0, "fraile", 1, "senala", 0.74, 1) + `<path d="M552 228 v-30 M544 208 h16" stroke="#5b4a3a" stroke-width="3"/>` + ixEpoca(550, G0, "conquistador", 1, "normal", 0.72, 2);
    o += ixPalmera(640, G0, 1) + ixPalmera(780, G0, 0.9) + ixEpoca(690, G0, "originario", -1, "normal", 0.78, 2) + ixEpoca(746, G0, "originaria", -1, "normal", 0.72, 1);
    if (N) o += ixRot(360, 40, "12 de octubre de 1492: llegan los europeos", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(200, 140, "carabelas", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(486, 140, "conquistadores y un fraile", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(712, 180, "pueblos originarios", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "la conquista: búsqueda de oro, evangelización y sometimiento de los pueblos originarios", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  revrusa:{t:"La Revolución Rusa (1917)", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect width="800" height="360" fill="#d9dde2"/><rect x="0" y="330" width="800" height="30" fill="#f3f5f7"/>`;
    o += `<rect x="20" y="104" width="760" height="190" fill="#7fae9a"/><rect x="14" y="96" width="772" height="12" fill="#e9ece6"/>` + Array.from({length:18}, (_, i) => `<rect x="${36 + i * 42}" y="124" width="16" height="30" fill="#f3f5f7"/><rect x="${36 + i * 42}" y="196" width="16" height="34" fill="#f3f5f7"/><path d="M${30 + i * 42} 110 v180 M${58 + i * 42} 110 v180" stroke="#e9ece6" stroke-width="3"/>`).join("");
    o += `<rect x="20" y="290" width="760" height="40" fill="#e9ece6"/>`;
    const tipos = ["obrero", "soldadorojo", "obrero2", "marinero", "obrero", "soldadorojo", "obrero2", "marinero", "obrero", "soldadorojo", "obrero2", "marinero"];
    tipos.forEach((t, i) => { o += ixEpoca(76 + i * 56, G0, t, i % 2 ? -1 : 1, i % 4 === 1 ? "arriba" : "normal", 0.5, i); });
    o += [[160, 250], [600, 250]].map(([x, y]) => `<path d="M${x} ${y + 100} V${y - 40}" stroke="#5b4a3a" stroke-width="3"/><path d="M${x} ${y - 40} h46 l-6 14 l6 14 h-46z" fill="#c4202f"/>`).join("");
    o += `<rect x="270" y="218" width="240" height="32" fill="#c4202f"/><text x="390" y="240" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">PAZ, PAN Y TIERRA</text><path d="M276 250 v40 M504 250 v40" stroke="#5b4a3a" stroke-width="3"/>`;
    if (N) o += ixRot(400, 82, "Palacio de Invierno, Petrogrado", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 40, "octubre de 1917: obreros, soldados y marineros", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(400, 384, "los bolcheviques toman el poder · 1922: nace la Unión Soviética", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  imperialismo:{t:"El imperialismo: el reparto de África", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M460 250 H800 V360 H430Z" fill="#7fb8d9"/><rect x="380" y="300" width="110" height="20" fill="#8a6a44"/><path d="M392 320 v40 M478 320 v40" stroke="#6b4a2a" stroke-width="6"/>`;
    o += `<path d="M540 300 h240 l-20 34 h-200z" fill="#3c3c3c"/><rect x="580" y="262" width="150" height="38" fill="#f3efe3"/><rect x="610" y="214" width="22" height="48" fill="#a2412f"/><rect x="660" y="214" width="22" height="48" fill="#a2412f"/><path d="M620 214 q-14 -26 6 -44 M670 214 q-14 -26 6 -44" stroke="#9fb0a8" stroke-width="8" fill="none" stroke-linecap="round"/>` + [596, 626, 656, 686, 716].map(x => `<circle cx="${x}" cy="281" r="5" fill="#7fb8d9"/>`).join("");
    o += ixPalmera(40, G0, 0.9) + `<rect x="60" y="250" width="110" height="110" fill="#d9c39a" stroke="#8a6a44" stroke-width="2"/><path d="M54 252 l61 -30 l61 30z" fill="#a2412f"/>`;
    o += [[196, 0], [262, 1], [328, 2]].map(([x, k]) => ixEpoca(x, G0, "cargador", 1, "arriba", 0.66, k) + `<ellipse cx="${x + 6}" cy="${G0 - 146}" rx="22" ry="12" fill="#a8875a" stroke="#6b4a2a" stroke-width="2"/>`).join("");
    o += `<ellipse cx="420" cy="292" rx="24" ry="10" fill="#a8875a" stroke="#6b4a2a" stroke-width="2"/><ellipse cx="452" cy="292" rx="24" ry="10" fill="#8a6a44" stroke="#6b4a2a" stroke-width="2"/><ellipse cx="436" cy="280" rx="24" ry="10" fill="#a8875a" stroke="#6b4a2a" stroke-width="2"/>`;
    o += ixEpoca(140, G0, "colono", 1, "senala", 0.7, 0) + `<rect x="160" y="250" width="16" height="20" fill="#f3efe3" stroke="#5b4a3a"/>`;
    o += ixFlecha(560, 236, 780, 236, IX_SUAVE);
    if (N) o += ixRot(262, 160, "caucho, cacao, marfil y minerales", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(120, 210, "funcionario colonial", {a:"middle", fs:13}) + ixRot(670, 254, "barcos hacia Europa", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "1884-1885: Conferencia de Berlín · las potencias europeas se reparten África", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  desierto:{t:"La Campaña del Desierto (1879)", lugar:"afuera", hablan:[], dib:N => {
    let o = `<rect x="0" y="320" width="800" height="40" fill="#d9cf9a"/>` + Array.from({length:26}, (_, i) => `<path d="M${10 + i * 31} 360 l4 -18 m2 18 l-4 -16" stroke="#b9a46a" stroke-width="2"/>`).join("");
    o += Array.from({length:12}, (_, i) => `<rect x="${24 + i * 12}" y="268" width="10" height="92" fill="#8a6a44"/><path d="M${24 + i * 12} 268 l5 -10 l5 10z" fill="#8a6a44"/>`).join("") + `<rect x="62" y="186" width="46" height="82" fill="#a8875a" stroke="#6b4a2a" stroke-width="2"/><path d="M56 188 l29 -18 l29 18z" fill="#6b4a2a"/>` + ixBanderaArg(85, 170, 60);
    o += [200, 330, 460].map(x => `<path d="M${x} 360 V200 M${x - 12} 210 h24" stroke="#6b4a2a" stroke-width="4"/>`).join("") + `<path d="M110 212 Q155 222 200 210 Q265 222 330 210 Q395 222 460 210" stroke="#3b3b3b" stroke-width="1.5" fill="none"/>`;
    o += [[230, 0], [290, 1], [350, 2]].map(([x, k]) => ixEpoca(x, G0, "soldado1879", 1, "normal", 0.66, k)).join("");
    o += ixFlecha(400, 250, 520, 250, IX_SUAVE);
    o += ixToldo(620, G0, 1.1) + ixToldo(740, G0, 1, "#94764e") + ixEpoca(560, G0, "originario2", -1, "normal", 0.7, 2) + ixEpoca(690, G0, "originaria2", 1, "normal", 0.64, 1) + ixEpoca(726, G0, "originario", 1, "normal", 0.46, 0);
    if (N) o += ixRot(85, 96, "fortín y telégrafo", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(300, 190, "Ejército de línea", {a:"middle", fs:13}) + ixRot(460, 240, "avance", {a:"middle", fs:13}) + ixRot(660, 200, "toldos de los pueblos originarios", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "1878-1885: el Estado ocupa la Pampa y la Patagonia; miles de indígenas muertos, presos o desplazados", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  cierreingenios:{t:"El cierre de los ingenios en Tucumán (1966)", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect width="800" height="360" fill="#dde2e4"/><rect x="20" y="170" width="280" height="190" fill="#c9b28f" stroke="#8a5a2b" stroke-width="2"/><path d="M12 172 h296 l-28 -30 h-240z" fill="#8a5a2b"/><rect x="236" y="60" width="30" height="84" fill="#a2593d"/><rect x="80" y="190" width="160" height="26" fill="#f3efe3" stroke="#5b4a3a"/><text x="160" y="209" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">INGENIO</text>`;
    o += `<rect x="96" y="250" width="128" height="110" fill="#5b4a3a"/>` + [108, 128, 148, 168, 188, 208].map(x => `<path d="M${x} 252 v108" stroke="#2b2b2b" stroke-width="4"/>`).join("") + `<path d="M150 300 q10 12 20 0" stroke="#9aa5a0" stroke-width="5" fill="none"/><rect x="118" y="268" width="84" height="22" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="1.5" transform="rotate(-5 160 279)"/><text x="160" y="284" text-anchor="middle" font-size="14" font-weight="700" fill="#c4402f" transform="rotate(-5 160 279)">CERRADO</text>`;
    o += `<path d="M330 360 l8 -44 h56 l8 44z" fill="#5b6762"/><path d="M338 316 q28 -14 56 0" stroke="${IX_TINTA}" stroke-width="3" fill="none"/>` + ixFuego(366, 362, 0.7) + [350, 378].map(x => `<path d="M${x} 306 q-6 -12 0 -24 q6 -12 0 -24" stroke="#c9d3cf" stroke-width="4" fill="none"/>`).join("") + ixEpoca(424, G0, "obrero", -1, "normal", 0.6, 0);
    const valija = (x, c) => `<rect x="${x - 14}" y="330" width="28" height="22" rx="3" fill="${c}"/><path d="M${x - 5} 330 v-5 h10 v5" fill="none" stroke="#3b2a20" stroke-width="2"/>`;
    o += ixEpoca(490, G0, "obrero2", 1, "normal", 0.62, 1) + valija(534, "#7a4b2a") + ixEpoca(560, G0, "mujer66", 1, "normal", 0.6, 2) + ixEpoca(598, G0, "obrero", 1, "normal", 0.42, 1);
    o += `<rect x="630" y="250" width="166" height="80" rx="10" fill="#d9a441" stroke="#8a6a2a" stroke-width="2"/>` + [646, 680, 714, 748].map(x => `<rect x="${x}" y="262" width="26" height="24" fill="#dcecfb"/>`).join("") + `<rect x="646" y="294" width="134" height="18" fill="#ffffff" stroke="#8a6a2a"/><text x="713" y="308" text-anchor="middle" font-size="11" font-weight="700" fill="${IX_TINTA}">A BUENOS AIRES</text><circle cx="664" cy="334" r="12" fill="#2b2b2b"/><circle cx="764" cy="334" r="12" fill="#2b2b2b"/>`;
    if (N) o += ixRot(400, 40, "1966: la dictadura de Onganía interviene los ingenios; cierran 11 de los 27", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(366, 240, "olla popular", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(560, 220, "muchas familias se van", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(274, 104, "chimenea sin humo", {a:"start", fs:12, n:1}) + ixRot(400, 384, "desocupación y migración en los pueblos azucareros de Tucumán", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  actoescolar:{t:"El acto escolar: recordar una efeméride", lugar:"afuera", hablan:[560, 660], dib:N => {
    let o = `<rect x="180" y="110" width="600" height="190" fill="#f3efe3" stroke="#b9a58a" stroke-width="2"/><path d="M170 112 h620 l-20 -18 h-580z" fill="#b9573a"/>` + [210, 290, 370, 610, 690].map(x => `<rect x="${x}" y="140" width="48" height="50" fill="#dcecfb" stroke="#b9a58a" stroke-width="1.5"/>`).join("") + `<path d="M470 300 v-96 a30 30 0 0 1 60 0 v96z" fill="#7a4b2a"/><rect x="430" y="122" width="140" height="26" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="1.5"/><text x="500" y="141" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">ESCUELA</text>`;
    o += `<rect x="0" y="300" width="800" height="60" fill="#c9c2b2"/>` + ixBanderaArg(100, G0, 300);
    o += `<path d="M200 214 Q450 240 780 214" stroke="#5b5b5b" stroke-width="1.5" fill="none"/>` + Array.from({length:14}, (_, i) => { const x = 214 + i * 40, y = 216 + Math.sin((i + 0.5) / 14 * Math.PI) * 10; return `<path d="M${x} ${y} h22 l-11 18z" fill="${i % 2 ? "#ffffff" : "#75aadb"}" stroke="#9fb0a8" stroke-width="1"/>`; }).join("");
    [["guardapolvo", 0], ["guardapolvo2", 1], ["guardapolvo", 2], ["guardapolvo2", 0], ["guardapolvo", 1], ["guardapolvo2", 2]].forEach(([t, k], i) => { o += ixEpoca(210 + i * 48, G0, t, 1, "normal", 0.5, k); });
    o += ixEpoca(560, G0, "guardapolvo2", 1, "normal", 0.6, 1) + ixEpoca(660, G0, "guardapolvo", -1, "senala", 0.62, 2) + `<path d="M618 360 v-110" stroke="#2b2b2b" stroke-width="3"/><rect x="613" y="240" width="10" height="16" rx="4" fill="#2b2b2b"/>`;
    if (N) o += ixRot(100, 40, "izamiento de la bandera", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(330, 200, "guardapolvos y escarapelas", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(610, 196, "cuentan la efeméride", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "el acto recuerda un hecho y pregunta qué significa hoy", {a:"middle", fs:14, c:IX_NOTA});
    return o; }}
});
["roma", "conquista", "revrusa", "imperialismo", "desierto", "cierreingenios", "actoescolar"].forEach(k => { IX_ESC_AREA[k] = "Historia"; IX_ESC_NOM[k] = IX_ESCENAS[k].t; });
(() => {
  const nuevo = (antes, k, e, d1, d2, sit, q, esq, mapa, pasos, info, ideas, pal, error, ejemplo, tiempo) => { const T = ixT(k, e, d1, d2, sit, q, esq, mapa, pasos, info, ideas, pal); Object.assign(T, {error, ejemplo, tiempo, ejTit:"Fuente para analizar"}); ixAntes(antes, T); };
  const fuente = "Leer la fuente\nUbicarla en el tiempo\nIdentificar quién la hizo y para qué\nComparar con otra fuente\nConcluir";
  nuevo("grecia", /\broma\b|romanos?\b|imperio romano|republica romana|senado romano|antigua roma|legiones? romanas?/, "roma", "", "",
    "En el Foro de Roma, los senadores discuten una ley mientras un legionario vuelve de una campaña.",
    "¿Cómo se gobernaba Roma en la República y en el Imperio? ¿Qué nos dejaron los romanos?",
    {forma:"proceso", items:"Monarquía (753-509 a. C.)\nRepública: Senado y cónsules\nConquistas en el Mediterráneo\nImperio (desde 27 a. C.)\nCae el Imperio de Occidente (476)"},
    "Roma | fue una | República\nRepública | gobernada por | Senado y cónsules\nRoma | pasó a ser un | Imperio\nImperio | gobernado por un | Emperador\nRoma | nos dejó | Derecho, caminos y el latín", fuente,
    "509 | a. C. | Comienza la República.\n27 | a. C. | Augusto, primer emperador.\n476 | año | Cae el Imperio romano de Occidente.",
    "En la República gobernaban el Senado y los cónsules\nEn el Imperio el poder quedó en manos del emperador\nLos ciudadanos tenían derechos que los esclavos y los extranjeros no tenían\nDel latín vienen el castellano y otras lenguas",
    "república, Senado, imperio, legión, ciudadanía",
    "Creer que Roma siempre fue un imperio: antes fue una monarquía y durante casi cinco siglos una república.",
    "Una inscripción en un acueducto dice quién lo mandó construir. Para analizarla: ¿quién la hizo poner?, ¿qué quería mostrar?, ¿qué nos dice del poder en Roma?",
    "753 a. C. | Fundación de Roma, según la tradición\n509 a. C. | Comienza la República\n264 a. C. | Guerras Púnicas contra Cartago\n27 a. C. | Augusto, primer emperador\n80 | Se inaugura el Coliseo\n313 | Se permite el cristianismo\n395 | El Imperio se divide\n476 | Cae el Imperio de Occidente");
  nuevo("potosi", /conquista (espanola|de america)|descubrimiento de america|cristobal colon|\b1492\b|encuentro de dos mundos|expansion (europea|ultramarina)|conquistadores|pizarro|carabelas|\b12 de octubre\b|diversidad cultural/, "conquista", "", "",
    "El 12 de octubre de 1492, las carabelas de Colón llegan a una isla del Caribe habitada por los taínos.",
    "¿Qué buscaban los europeos? ¿Qué cambió para los pueblos que ya vivían en América?",
    {forma:"proceso", items:"Búsqueda de una ruta a Asia\nLlegada de Colón (1492)\nConquista de los grandes imperios\nOrganización colonial\nSometimiento y caída de la población originaria"},
    "Conquista | buscaba | Oro y plata\nConquista | impuso la | Evangelización\nConquista | provocó la | Caída de la población originaria\nEpidemias | causaron | Millones de muertes\nPueblos originarios | ofrecieron | Resistencia", fuente,
    "1492 | año | Colón llega al Caribe.\n1521 | año | Cae Tenochtitlan, la capital mexica.\n1533 | año | Pizarro entra en Cuzco, la capital inca.",
    "Los europeos buscaban riquezas y una ruta hacia Asia\nLa conquista impuso la religión, la lengua y el trabajo forzado\nLas epidemias y la violencia hicieron caer la población originaria\nLos pueblos originarios también resistieron",
    "conquista, carabela, evangelización, encomienda, resistencia",
    "Creer que América estaba vacía o «sin historia»: vivían millones de personas en pueblos y en grandes imperios como el mexica y el inca.",
    "En su diario, Colón describe a los taínos y anota si llevan oro. Para analizarlo: ¿quién escribe y para quién?, ¿qué le interesa mirar?, ¿qué voces faltan?",
    "1492 | Colón llega al Caribe\n1494 | Tratado de Tordesillas\n1516 | Solís llega al Río de la Plata\n1521 | Cae Tenochtitlan\n1533 | Pizarro entra en Cuzco\n1536 | Primera fundación de Buenos Aires\n1565 | Se funda San Miguel de Tucumán");
  nuevo("totalitarismos", /revolucion rusa|revolucion de octubre|bolcheviques?|\blenin\b|\bzar\b|zarismo|union sovietica|\burss\b|revolucion de 1917/, "revrusa", "", "",
    "En octubre de 1917, obreros, soldados y marineros de Petrogrado rodean el Palacio de Invierno.",
    "¿Por qué los rusos se levantaron contra el zar y después contra el gobierno provisional? ¿Qué cambió con la revolución?",
    {forma:"proceso", items:"Guerra, hambre y descontento\nFebrero de 1917: cae el zar\nGobierno provisional\nOctubre de 1917: los bolcheviques toman el poder\n1922: nace la Unión Soviética"},
    "Revolución Rusa | derribó al | Zar\nBolcheviques | prometían | Paz, pan y tierra\nSoviets | reunían a | Obreros, soldados y campesinos\nRevolución | creó la | Unión Soviética", fuente,
    "1917 | año | Cae el zar y los bolcheviques toman el poder.\n1922 | año | Se crea la Unión Soviética.\n1991 | año | Se disuelve la Unión Soviética.",
    "La guerra y el hambre hicieron estallar la revolución\nLos soviets eran consejos de obreros, soldados y campesinos\nLos bolcheviques, con Lenin, tomaron el poder en octubre\nNació el primer Estado socialista",
    "zar, soviet, bolcheviques, revolución, socialismo",
    "Confundir las dos revoluciones de 1917: en febrero cae el zar y en octubre los bolcheviques derrocan al gobierno provisional.",
    "Un afiche bolchevique de 1917 promete «paz, pan y tierra». Para analizarlo: ¿a quiénes les habla?, ¿qué necesidades nombra?, ¿por qué esa promesa convencía a tanta gente?",
    "1905 | Primera revolución en Rusia\n1914 | Rusia entra en la Primera Guerra Mundial\n1917 | Febrero: cae el zar\n1917 | Octubre: los bolcheviques toman el poder\n1918 | Rusia sale de la guerra\n1922 | Nace la Unión Soviética\n1924 | Muere Lenin");
  nuevo("industrial", /imperialismo|reparto de africa|colonialismo|conferencia de berlin|colonias (europeas|en africa)|neocolonialismo|expansion imperialista/, "imperialismo", "", "",
    "A fines del siglo XIX, en un puerto de África, trabajadores cargan caucho y cacao en barcos que van a Europa.",
    "¿Por qué las potencias europeas se repartieron África y Asia? ¿Qué consecuencias tuvo para los pueblos colonizados?",
    {forma:"proceso", items:"Industrias que necesitan materias primas\nBúsqueda de mercados\nConferencia de Berlín (1884-1885)\nReparto de África y Asia\nExplotación y resistencia"},
    "Imperialismo | buscaba | Materias primas\nImperialismo | buscaba | Mercados\nPotencias | se repartieron | África y Asia\nColonias | sufrieron | Explotación\nColonias | lograron la | Independencia en el siglo XX", fuente,
    "1884 | año | Empieza la Conferencia de Berlín.\n14 | países | Participaron de la conferencia.\n90 | % | De África era colonia europea hacia 1914.",
    "La industria europea necesitaba materias primas y mercados\nLas potencias se repartieron territorios sin consultar a sus habitantes\nMuchas fronteras trazadas en Europa siguen marcando conflictos\nAmérica Latina quedó como proveedora de materias primas",
    "imperialismo, colonia, potencia, materia prima, metrópoli",
    "Creer que las fronteras de África las trazaron sus pueblos: muchas se dibujaron en Europa, con regla, sin tener en cuenta a quienes vivían allí.",
    "Un mapa de África de 1914 pinta cada colonia con el color de su potencia. Para analizarlo: ¿quién lo hizo?, ¿qué muestra y qué no?, ¿dónde están los pueblos africanos en ese mapa?",
    "1870 | Las potencias industriales buscan colonias\n1884 | Conferencia de Berlín\n1885 | Reparto de África\n1899 | Guerra de los bóers\n1914 | Casi toda África es colonia europea\n1960 | Año de la independencia de África");
  nuevo("constitucion", /campana del desierto|conquista del desierto|julio (argentino )?roca|general roca|frontera (sur|interior)|zanja de alsina|mapuches?|ranqueles?|tehuelches?|malones?|fortines?/, "desierto", "", "",
    "En 1879, el Ejército avanza con fortines, telégrafo y fusiles sobre las tierras de los pueblos originarios de la Pampa y la Patagonia.",
    "¿Por qué el Estado quería esas tierras? ¿Qué pasó con los pueblos que vivían allí?",
    {forma:"proceso", items:"Frontera con fortines y malones\nZanja de Alsina (1876)\nCampaña de Roca (1879)\nReparto de las tierras\nPueblos originarios muertos, presos o desplazados"},
    "Campaña del Desierto | ocupó | Pampa y Patagonia\nCampaña | usó | Fusiles, telégrafo y ferrocarril\nTierras | quedaron en manos de | Pocos propietarios\nPueblos originarios | fueron | Muertos, presos o desplazados", fuente,
    "1878 | año | Ley que financia la campaña con la venta de tierras.\n1879 | año | Campaña de Roca hasta el río Negro.\n1885 | año | Se rinde Sayhueque, el último cacique en resistir.",
    "Se la llamó «desierto», pero allí vivían pueblos originarios\nEl Estado quería tierras para la ganadería y la agricultura\nLas tierras quedaron en manos de pocos propietarios\nHoy se discute cómo nombrarla y cómo reparar el daño",
    "frontera, fortín, malón, pueblos originarios, latifundio",
    "Creer que el «desierto» estaba vacío: allí vivían mapuches, tehuelches, ranqueles y otros pueblos.",
    "Una fotografía de 1879 muestra a los soldados junto al río Negro. Para analizarla: ¿quién la tomó y para qué?, ¿quiénes aparecen y quiénes no?, ¿qué historia cuenta y cuál calla?",
    "1833 | Campaña de Rosas al sur\n1876 | Zanja de Alsina\n1878 | Ley que financia la campaña\n1879 | Campaña de Roca al río Negro\n1884 | Campañas al Chaco\n1885 | Se rinde Sayhueque en la Patagonia");
  nuevo("ingenio", /cierre de (los )?ingenios|ingenios cerrados|16\.?926|crisis azucarera|crisis del azucar/, "cierreingenios", "", "",
    "En 1966, en Tucumán, cierran varios ingenios: miles de trabajadores quedan sin empleo y muchas familias se van de la provincia.",
    "¿Por qué cerraron los ingenios? ¿Cómo cambió la vida en los pueblos azucareros?",
    {forma:"proceso", items:"Crisis del precio del azúcar\nDecreto-ley 16.926 (1966)\nCierran 11 ingenios\nDesocupación\nMigración a otras provincias"},
    "Cierre de ingenios | provocó | Desocupación\nDesocupación | llevó a la | Migración\nTrabajadores | organizaron | Ollas populares y protestas\nPueblos azucareros | perdieron | Su principal fuente de trabajo", fuente,
    "1966 | año | Decreto-ley 16.926 de la dictadura de Onganía.\n27 | ingenios | Funcionaban en Tucumán antes del cierre.\n11 | ingenios | Cerraron en pocos años.",
    "La economía de Tucumán dependía del azúcar\nEl cierre dejó a miles de familias sin trabajo\nMuchos tucumanos se fueron a Buenos Aires y a otras provincias\nLos pueblos azucareros todavía recuerdan ese tiempo",
    "ingenio, zafra, desocupación, migración, olla popular",
    "Creer que los ingenios cerraron solo por una mala cosecha: fue una decisión política del gobierno de facto de 1966.",
    "Un vecino que trabajó en un ingenio cuenta cómo era el pueblo antes y después del cierre. Para analizar el testimonio: ¿qué recuerda?, ¿qué siente?, ¿qué datos se pueden comprobar con otras fuentes?",
    "1876 | Llega el ferrocarril a Tucumán\n1966 | Golpe de Onganía\n1966 | Decreto-ley 16.926: intervención de los ingenios\n1966 | Empiezan los cierres: once ingenios en pocos años\n1969 | Ollas populares y protestas\n1970 | Primer Tucumanazo");
  nuevo("cabildo", /efemerides|actos? (escolar|patrio)|acto del|calendario escolar|fechas patrias|izamiento|escarapela|dia de la bandera/, "actoescolar", "¿Qué recordamos hoy?", "Lo contamos en el acto, con fuentes.",
    "La escuela prepara el acto: el curso tiene que contar la efeméride al resto de la escuela.",
    "¿Qué pasó ese día? ¿Por qué lo seguimos recordando?",
    {forma:"proceso", items:"Elegir la efeméride\nBuscar fuentes\nArmar el relato\nPensar qué significa hoy\nPresentarlo en el acto"},
    "Acto escolar | recuerda | Un hecho histórico\nHecho histórico | se estudia con | Fuentes\nActo | invita a | Pensar el presente", "Elegir la efeméride\nBuscar fuentes\nArmar el relato\nPensar qué significa hoy\nPresentarlo en el acto",
    "25 | de mayo | Revolución de Mayo (1810).\n20 | de junio | Día de la Bandera.\n9 | de julio | Declaración de la Independencia (1816).",
    "Una efeméride recuerda un hecho y su fecha\nEl acto cuenta qué pasó y por qué importa\nSe puede contar con fuentes, imágenes y testimonios\nRecordar también es preguntarse qué significa hoy",
    "efeméride, acto, bandera, escarapela, memoria",
    "Contar la efeméride como un cuento sin conflictos: los hechos tuvieron protagonistas con ideas distintas que discutían.",
    "Una foto de un acto escolar de hace cincuenta años. Para analizarla: ¿qué se recordaba?, ¿cómo estaban vestidos y ubicados los chicos?, ¿qué cambió en los actos de hoy?",
    "24 de marzo | Día de la Memoria\n2 de abril | Malvinas\n25 de mayo | Revolución de Mayo\n20 de junio | Día de la Bandera\n9 de julio | Independencia\n17 de agosto | San Martín\n11 de septiembre | Día del Maestro\n12 de octubre | Diversidad cultural");
})();
IX_MINI = "";

/* ============================================================
   Versión 106: elegir el tipo de imagen viendo cómo queda
   - «Tipo de imagen» deja de ser una lista desplegable: son seis tarjetas con la vista previa de cada tipo
     armada con el tema de la planificación, una línea que dice para qué sirve y avisos:
     «Sugerida para el inicio/desarrollo/cierre», «Escena del tema» y «Con fechas».
   - Las vistas previas se arman solas cuando la sección está a la vista y se actualizan al cambiar
     el tema, los contenidos, el momento o el detalle.
   - App instalada: busca una versión nueva al abrir (version.json) y ofrece «Actualizar» aunque el celular
     haya mostrado la copia guardada.
   ============================================================ */
const IX_NOM = Object.assign({}, {esquema:"Esquema", ilustracion:"Situación", mapa:"Mapa conceptual", linea:"Línea de tiempo o pasos", infografia:"Infografía", lamina:"Lámina para el pizarrón"});
const IX_TIPO_ICONO = {
  esquema:`<rect x="6" y="14" width="18" height="14" rx="3"/><rect x="46" y="4" width="18" height="14" rx="3"/><rect x="46" y="26" width="18" height="14" rx="3"/><path d="M24 21 L44 11 M24 21 L44 33" fill="none"/>`,
  ilustracion:`<circle cx="18" cy="12" r="5"/><path d="M18 17 v14 M18 31 l-5 9 M18 31 l5 9 M11 22 h14" fill="none"/><circle cx="52" cy="12" r="5"/><path d="M52 17 v14 M52 31 l-5 9 M52 31 l5 9 M45 22 h14" fill="none"/><path d="M28 6 h14 v8 h-10 l-4 4z"/>`,
  mapa:`<rect x="24" y="2" width="22" height="12" rx="6"/><rect x="2" y="30" width="22" height="12" rx="6"/><rect x="46" y="30" width="22" height="12" rx="6"/><path d="M30 14 L14 30 M40 14 L56 30" fill="none"/>`,
  linea:`<path d="M4 22 H66" fill="none"/><circle cx="12" cy="22" r="4"/><circle cx="30" cy="22" r="4"/><circle cx="48" cy="22" r="4"/><circle cx="62" cy="22" r="4"/><path d="M12 10 v6 M30 28 v6 M48 10 v6 M62 28 v6" fill="none"/>`,
  infografia:`<rect x="4" y="4" width="28" height="16" rx="3"/><rect x="38" y="4" width="28" height="16" rx="3"/><rect x="4" y="26" width="28" height="16" rx="3"/><rect x="38" y="26" width="28" height="16" rx="3"/>`,
  lamina:`<rect x="4" y="4" width="62" height="38" rx="3"/><path d="M12 14 h30 M12 22 h40 M12 30 h24" fill="none"/>`
};
const IXT = {firma:"", vistas:{}, timer:0, visible:false, obs:null, manual:false, avisada:0};
/* Tocar un dibujo abre el editor con ese tipo */
function ixTiposPintar(){
  const box = $("ix-tipos"); if (!box) return;
  if (!IXT.obs && "IntersectionObserver" in window){
    IXT.obs = new IntersectionObserver(es => { IXT.visible = es.some(e => e.isIntersecting); if (IXT.visible) ixTiposVistas(); });
    IXT.obs.observe(box);
  } else if (!IXT.obs) IXT.visible = true;
  const rec = (IX_MOMENTO[val("img-momento")] || IX_MOMENTO.desarrollo)[0], foco = box.contains(document.activeElement) ? document.activeElement.dataset.ixtipo : "";
  box.innerHTML = TIPOS_IMG.map(([t]) => `<button type="button" class="ixt" data-ixtipo="${t}"><span class="ixt-prev">${IXT.vistas[t] ? `<img src="${esc(IXT.vistas[t])}" alt="" decoding="async">` : `<svg viewBox="0 0 70 44" aria-hidden="true" class="ixt-ico">${IX_TIPO_ICONO[t] || ""}</svg>`}</span><span class="ixt-nom">${esc(IX_NOM[t])}</span>${t === rec ? `<span class="ixt-av">Sugerida</span>` : ""}</button>`).join("");
  if (foco) box.querySelector(`[data-ixtipo="${foco}"]`).focus({preventScroll:true});
}
function ixTiposFirma(){ return [val("tema"), val("contenidos"), val("img-momento"), val("img-detalle"), val("espacio") || "", IX_ESC_AREA ? Object.keys(IX_ESCENAS).length : 0].join("¦"); }
function ixTiposVistas(forzar){
  if (!$("ix-tipos") || (!IXT.visible && !forzar)) return;
  const f = ixTiposFirma(); if (f === IXT.firma && !forzar) return;
  IXT.firma = f;
  const tipos = TIPOS_IMG.map(x => x[0]); let i = 0;
  const paso = () => {
    if (IXT.firma !== f) return;
    const t = tipos[i++]; if (!t){ ixTiposPintar(); return; }
    try { const R = ixArmar(ixDefecto(t)); IXT.vistas[t] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(R.svg); }
    catch (e) { delete IXT.vistas[t]; }
    (window.requestIdleCallback || (fn => setTimeout(fn, 16)))(paso);
  };
  paso();
}
const ixTiposProgramar = () => { clearTimeout(IXT.timer); IXT.timer = setTimeout(() => { ixTiposPintar(); ixTiposVistas(); }, 700); };

/* App instalada: ¿hay una versión más nueva publicada? */
async function lpBuscarVersion(){
  try {
    if (location.protocol !== "https:" || !("serviceWorker" in navigator) || !navigator.serviceWorker.controller) return;
    const r = await fetch("version.json", {cache:"no-store"}); if (!r.ok) return;
    const j = await r.json(), nueva = parseInt(j.version, 10), esta = parseInt(LAPACHO_VERSION, 10);
    if (!(nueva > esta) || IXT.avisada === nueva) return;
    IXT.avisada = nueva;
    toast(`Hay una versión nueva de Lapacho (${nueva}). Tus datos no cambian.`, {label:"Actualizar", fn:lpActualizarYa});
  } catch (e) { logSilencioso(e); }
}
async function lpActualizarYa(){
  /* El service worker baja la página nueva con su programa y recién entonces la deja lista: si se corta internet, sigue la de ahora */
  let ok = false;
  try {
    toast("Bajando la versión nueva…");
    const reg = await navigator.serviceWorker.getRegistration(); if (reg) await reg.update().catch(() => {});
    const w = navigator.serviceWorker.controller;
    ok = await new Promise(res => { const c = new MessageChannel(); c.port1.onmessage = e => res(e.data === true); setTimeout(() => res(false), 90000); w.postMessage("actualizar", [c.port2]); });
  } catch (e) { logSilencioso(e); }
  if (ok) location.reload();
  else toast("No se pudo bajar la versión nueva: revisá la conexión. Mientras tanto seguís con esta.", {label:"Reintentar", fn:lpActualizarYa});
}
function init119(){
  try {
    ixTiposPintar();
    igInit();
    document.addEventListener("click", e => { const t = e.target; if (!(t instanceof Element)) return; const b = t.closest("[data-ixtipo]"); if (b) abrirImagenLapacho(b.dataset.ixtipo); });
    document.addEventListener("input", e => { if (e.target instanceof Element && /^(tema|contenidos|img-detalle)$/.test(e.target.id)) ixTiposProgramar(); });
    document.addEventListener("change", e => { if (e.target instanceof Element && e.target.id === "img-momento"){ const r = (IX_MOMENTO[e.target.value] || [])[0]; if (r) $("img-tipo").value = r; ixTiposPintar(); } if (e.target instanceof Element && /^(tema|contenidos|img-momento|img-detalle|espacio|anio)$/.test(e.target.id)) ixTiposProgramar(); });
    setTimeout(lpBuscarVersion, 6000);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "visible") return; lpBuscarVersion(); if (TD_DIA && TD_DIA !== hoyIso()) try { renderTuDia(); } catch (e) { logSilencioso(e); } });
  } catch (e) { registrarError("init119", e, "aviso"); }
}

/* ============================================================
   Versión 107: todas las escuelas de Tucumán, las cuatro Juntas y los gremios
   - Catálogo de escuelas: el Padrón Oficial de Establecimientos Educativos de septiembre de 2026, todos los
     niveles y modalidades (antes solo secundarias de 2022). Niveles de cada escuela y Junta que la cubre.
   - Ubicación: punto de OpenStreetMap cargado con el CUE (coincide con Google Maps en la muestra revisada);
     si no hay, el centro de la localidad, marcado como aproximado. Botones para abrirla en Google Maps.
   - Trámites docentes: pestaña «Escuelas» con buscador y filtros; «Juntas y gremios» con las cuatro Juntas
     (con sus nombres anteriores), la Junta de Disciplina, los gremios, la tabla de zonas y qué Junta te toca.
   ============================================================ */
const ESC_NIV = {M:"Jardín maternal", I:"Inicial", P:"Primario", S:"Secundario", T:"Técnica", U:"Superior", E:"Especial", A:"Jóvenes y adultos", F:"Formación profesional", H:"Hospitalaria y domiciliaria", R:"Artística (talleres)"};
const JUNTAS = [
  {id:"inicial", n:"Junta de Clasificación de Educación Inicial y Primaria", antes:["Junta de Educación Inicial, Primaria y de Adultos (así la nombra la Ley 3470)"], cod:"MIP",
    clas:"Maestros de nivel inicial y primario, maestros especiales de primaria (también Educación Física) y cargos de ascenso del nivel.",
    dir:"Córdoba 757", tel:"(381) 497-7000", mail:"juntaprimaria@educaciontuc.gov.ar", hor:"", nota:"Los llamados abiertos se hicieron en Av. Colón 451. Tiene su propio cronograma de inscripción."},
  {id:"secundaria", n:"Junta de Clasificación de Educación Secundaria", antes:[], cod:"S",
    clas:"Horas cátedra y cargos de la secundaria común y orientada.",
    dir:"Av. Colón 451 (Centro de Atención al Docente)", tel:"", mail:"juntasecundaria@educaciontuc.gov.ar", hor:"", nota:"Educación Física en secundaria: todo indica que es esta Junta, pero no encontramos la norma. Confirmalo."},
  {id:"tecnica", n:"Junta de Clasificación de Educación Técnica, Agrotécnica y de Formación Profesional de Jóvenes y Adultos", antes:["Junta de Educación Técnica, Agrotécnica y Educación No Formal"], cod:"TFA",
    clas:"Escuelas técnicas y agrotécnicas, formación profesional y toda la modalidad de jóvenes y adultos (primaria, secundaria y formación profesional), con padrones por circuito.",
    dir:"Av. Colón 451 (Centro de Atención al Docente)", tel:"", mail:"juntatecnica@educaciontuc.gov.ar", hor:"", nota:"Adultos ya no va a la Junta de Primaria: va a esta."},
  {id:"superior", n:"Junta de Clasificación de Educación Superior, Especial, Artística y de Organismos de Apoyo", antes:["Junta de Educación Superior, Especial y Artística"], cod:"UERH",
    clas:"Institutos de formación docente y técnica superior, educación especial (también domiciliaria y hospitalaria), escuelas artísticas (también talleres) y gabinetes y equipos de apoyo.",
    dir:"Av. Colón 451 (Centro de Atención al Docente)", tel:"", mail:"juntasuperior@educaciontuc.gov.ar", hor:"En la tacha 2026: de 8:30 a 12:30 y de 13:30 a 17:30", nota:"Un blog viejo todavía da la dirección anterior (Av. República del Líbano 943): ya no es ahí."},
  {id:"disciplina", n:"Junta de Disciplina", antes:[], cod:"", clas:"No clasifica docentes: dictamina en los sumarios y las sanciones.",
    dir:"Av. Santa Fe 850", tel:"(381) 421-3562", mail:"disciplina@educaciontuc.gov.ar", hor:"", nota:"Datos de 2013: confirmalos antes de ir."}
];
const GREMIOS = [
  {s:"ATEP", n:"Agremiación Tucumana de Educadores Provinciales", quien:"Docentes estatales de todos los niveles y modalidades.", dir:"San Lorenzo 434", tel:"(381) 421-3090 · (381) 431-0614", mail:"atep.prensa1@gmail.com", web:"https://campus.atep.ar/", nota:"Integra el Frente Gremial Docente y adhiere a CTERA."},
  {s:"APEMyS", n:"Agremiación del Personal de Enseñanza Media y Superior", quien:"Docentes estatales de secundaria y superior.", dir:"La Rioja 259", tel:"(381) 430-5203 · (381) 446-4826", mail:"", web:"https://www.instagram.com/apemtucoficial/", nota:"Integra el Frente Gremial Docente."},
  {s:"AMET", n:"Asociación del Magisterio de Enseñanza Técnica (Regional Tucumán)", quien:"Docentes de escuelas técnicas, agrotécnicas y de formación profesional.", dir:"Batalla de Suipacha 777", tel:"(381) 257-6773", mail:"amettucumanregional9@gmail.com", web:"", nota:"Integra el Frente Gremial Docente."},
  {s:"UDT", n:"Unión Docentes Tucumanos", quien:"Docentes estatales provinciales.", dir:"", tel:"(381) 431-9176", mail:"", web:"https://uniondedocentestuc.com/", nota:"Integra el Frente Gremial Docente. La sede no está clara (aparecen Salta 460 y Catamarca 98): llamá antes de ir."},
  {s:"SADOP", n:"Sindicato Argentino de Docentes Privados (Seccional Tucumán)", quien:"Docentes de escuelas de gestión privada.", dir:"Combate de Las Piedras 786", tel:"(381) 497-5570 · (381) 422-6057", mail:"sadopseccionaltucuman@gmail.com", web:"https://tucuman.sadop.net/", nota:"Delegaciones en Concepción (Lamadrid 348) y Yerba Buena (Lobo de la Vega 249). Negocia aparte del Frente Gremial."},
  {s:"ADIUNT", n:"Asociación de Docentes e Investigadores de la UNT", quien:"Docentes de la Universidad Nacional de Tucumán y de sus escuelas preuniversitarias.", dir:"", tel:"", mail:"", web:"", nota:"Solo para las escuelas que dependen de la UNT."},
  {s:"CTERA", n:"Confederación de Trabajadores de la Educación de la República Argentina", quien:"Confederación nacional: no se afilia directamente; ATEP es parte.", dir:"", tel:"", mail:"", web:"https://www.ctera.org.ar/", nota:"Convoca los paros nacionales."}
];
const ZONAS_TUC = [["A", 20, "0,10"], ["B", 25, "0,20"], ["C", 35, "0,40"], ["D", 60, "0,40"], ["E", 80, "0,60"], ["F", 110, "0,60"], ["G", 130, "0,60"], ["H", 150, "0,60"], ["I", 180, "0,60"]];
const ESCX = {q:"", niv:"", sec:"", dep:"", lim:30};
const gmBuscar = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const gmIr = q => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q);
function escDestino(e){ return e[7] != null && e[9] === 1 ? `${e[7]},${e[8]}` : [e[1], e[3], e[4], "Tucumán"].filter(Boolean).join(", "); }
function juntasDeEscuela(e){
  const n = e[11] || ""; if (!n) return [];
  return JUNTAS.filter(j => j.cod && [...j.cod].some(c => n.includes(c)));
}
function escBuscarCatalogo(){
  const q = normEsc(ESCX.q || ""), ws = q.split(" ").filter(w => w && !GENERICAS.has(w));
  let L = escIdx().filter(x => {
    const e = x.e;
    if (ESCX.niv && !(e[11] || "").includes(ESCX.niv)) return false;
    if (ESCX.sec && e[2] !== ESCX.sec) return false;
    if (ESCX.dep !== "" && ESCX.dep != null && String(e[5]) !== String(ESCX.dep)) return false;
    if (!ws.length) return true;
    const hay = `${x.t} ${x.loc} ${norm(DEPTOS[e[5]] || "")} ${norm(e[3] || "")} ${e[0]}`;
    return ws.every(w => /^\d+$/.test(w) ? (x.num === w || (w.length >= 5 && e[0].includes(w)) || new RegExp(`\\b${w}\\b`).test(x.t)) : hay.includes(w));
  });
  const nq = ws.find(w => /^\d+$/.test(w));
  L.sort((a, b) => ((nq && b.num === nq) - (nq && a.num === nq)) || ((b.e[13] ? 0 : 1) - (a.e[13] ? 0 : 1)) || a.t.localeCompare(b.t));
  return L;
}
function htmlEscCard(e){
  const niv = [...(e[11] || "")].map(c => ESC_NIV[c]).filter(Boolean);
  const J = juntasDeEscuela(e), dest = escDestino(e);
  const tel = e[6] ? `<a href="tel:${esc(e[6].replace(/[^\d+]/g, ""))}">${esc(e[6])}</a>` : "";
  const mail = e[12] ? `<a href="mailto:${esc(e[12])}">${esc(e[12])}</a>` : "";
  return `<li class="escx-card"><div>
    <b>${esc(e[1])}</b>
    <span>${esc([e[3], e[4], DEPTOS[e[5]]].filter((x, i, a) => x && a.indexOf(x) === i).join(", "))}</span>
    <small>${esc([niv.join(", "), [e[2] === "P" ? "Gestión privada" : "Estatal", (e[10] || "").toLowerCase()].filter(Boolean).join(", ")].filter(Boolean).join(". "))}. CUE ${esc(e[0])}${e[13] ? `. <span class="escx-viejo">Según el padrón de ${e[13]}: no figura en el de 2026</span>` : ""}</small>
    ${J.length ? `<small class="escx-junta">Junta de ${J.map(j => esc(j.n.replace("Junta de Clasificación de ", ""))).join("; ")}</small>` : ""}
    ${tel || mail ? `<span class="escx-con">${tel}${mail}</span>` : ""}</div>
    <div class="escx-acc"><a href="${esc(gmIr(dest))}" target="_blank" rel="noopener" aria-label="Cómo llegar a ${esc(e[1])}">Cómo llegar</a><a href="${esc(gmBuscar(dest))}" target="_blank" rel="noopener" aria-label="Ver en Google Maps: ${esc(e[1])}">Ver en Google Maps</a>
    <small class="escx-ubic">${e[7] == null ? "Sin ubicación cargada" : e[9] === 1 ? "Ubicación exacta" : e[9] === 2 ? "Ubicación probable" : "Ubicación aproximada"}</small></div>
  </li>`;
}
function htmlTraEscuelas(){
  const L = escBuscarCatalogo(), tot = ESC_TUC.filter(e => !e[13]).length;
  const opNiv = [["", "Todos los niveles"], ...Object.entries(ESC_NIV).filter(([k]) => k !== "M")].map(([k, n]) => `<option value="${k}"${k === ESCX.niv ? " selected" : ""}>${esc(n)}</option>`).join("");
  const opDep = `<option value="">Todos los departamentos</option>` + DEPTOS.map((d, i) => `<option value="${i}"${String(i) === String(ESCX.dep) ? " selected" : ""}>${esc(d)}</option>`).join("");
  const opSec = [["", "Estatales y privadas"], ["E", "Estatales"], ["P", "Privadas"]].map(([k, n]) => `<option value="${k}"${k === ESCX.sec ? " selected" : ""}>${n}</option>`).join("");
  return `<div class="escx-filtros">
      <label class="escx-q"><span>Nombre, número, CUE o localidad</span><input type="search" id="escx-q" value="${esc(ESCX.q)}" placeholder="Ej.: escuela 64, Lola Mora, Famaillá" autocomplete="off"></label>
      <label><span>Nivel</span><select id="escx-niv">${opNiv}</select></label>
      <label><span>Gestión</span><select id="escx-sec">${opSec}</select></label>
      <label><span>Departamento</span><select id="escx-dep">${opDep}</select></label>
    </div>
    <p class="escx-n" id="escx-n" aria-live="polite">${L.length ? `${L.length.toLocaleString("es-AR")} ${L.length === 1 ? "escuela" : "escuelas"}${L.length > ESCX.lim ? `: se muestran ${ESCX.lim}` : ""}` : "No encontramos esa escuela. Probá con menos palabras, solo el número o la localidad."}</p>
    <ul class="escx-lista">${L.slice(0, ESCX.lim).map(x => htmlEscCard(x.e)).join("")}</ul>
    ${L.length > ESCX.lim ? `<button type="button" class="btn" data-escx-mas="1">Ver ${Math.min(30, L.length - ESCX.lim)} más</button>` : ""}
    <p class="hint">Son las ${tot.toLocaleString("es-AR")} escuelas del ${esc(ESC_FUENTE)}, de todos los niveles y modalidades, más algunas que solo figuran en padrones anteriores.</p>
    <p class="hint">La zona (A a I) y la categoría (1.ª, 2.ª o 3.ª) de cada escuela no están en un listado público: figuran en la resolución de la escuela y en tu recibo de sueldo. Ubicaciones: OpenStreetMap con el CUE; cuando falta, por el nombre o el centro de la localidad. «Ver en Google Maps» abre el lugar exacto o lo busca por nombre.</p>`;
}
function htmlTraOficinas(){
  const ofi = (o, t, s) => `<li>${htmlTraAbre(t, s, `${s === o.n || !o.s ? "" : `<p>${esc(o.n)}</p>`}<p>${esc(o.clas || o.para || o.quien || "")}</p><ul class="tra-dat">${o.dir ? `<li>${esc(o.dir)}, San Miguel de Tucumán <a href="${esc(gmBuscar(o.dir.replace(/\s*\(.*\)/, "") + ", San Miguel de Tucumán, Tucumán"))}" target="_blank" rel="noopener">Ver en Google Maps</a></li>` : ""}${o.hor ? `<li>${esc(o.hor)}</li>` : ""}${o.tel ? o.tel.split(" · ").map(t => `<li>Tel. <a href="tel:${esc(t.replace(/[^\d+]/g, ""))}">${esc(t)}</a></li>`).join("") : ""}${o.mail ? o.mail.split(" · ").map(m => `<li><a href="mailto:${esc(m)}">${esc(m)}</a></li>`).join("") : ""}${o.web ? `<li><a href="${esc(o.web)}" target="_blank" rel="noopener">${esc(o.web.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a></li>` : ""}</ul>${o.nota ? `<p class="hint">${esc(o.nota)}</p>` : ""}${o.antes && o.antes.length ? `<p class="hint">Antes: ${o.antes.map(esc).join("; ")}.</p>` : ""}`)}</li>`;
  return `<h3 class="der-h">Juntas</h3>
    <ul class="tra-filas">${JUNTAS.map(o => ofi(o, o.n.replace("Junta de Clasificación de ", ""), o.dir)).join("")}</ul>
    <p class="hint">Las de Clasificación son cuatro (Ley 3470, art. 46), cada una con 7 miembros: 3 elegidos por los docentes y 4 por el Poder Ejecutivo. Inscripción en el <a href="https://sime.educaciontuc.gov.ar/" target="_blank" rel="noopener">SIME</a>; padrones, comunicados y llamados abiertos en <a href="https://padrones.educaciontuc.gov.ar/" target="_blank" rel="noopener">padrones.educaciontuc.gov.ar</a>.</p>
    <h3 class="der-h">Gremios docentes</h3>
    <ul class="tra-filas">${GREMIOS.map(g => ofi(g, g.s, g.n)).join("")}</ul>
    <p class="hint">En la paritaria estatal negocia el Frente Gremial Docente (ATEP, APEMyS, AMET y UDT); SADOP negocia por los docentes de escuelas privadas.</p>
    <h3 class="der-h">Otras oficinas del Ministerio</h3>
    <ul class="tra-filas">${TRA_OFI.filter(o => !/^Juntas de Clasificación/.test(o.n)).map(o => ofi(o, o.n, o.dir || (o.tel ? `Tel. ${o.tel}` : ""))).join("")}</ul>
    <h3 class="der-h">Bonificación por zona</h3>
    ${htmlTraAbre("Porcentaje de cada zona, de la A a la I", "Entre 20 % y 180 % según la ubicación de la escuela", `<table class="tra-zonas"><caption>Ley 3470, art. 73 (texto consolidado). El puntaje por año de servicio venía de los decretos 2600/5 y 2925/5; el Decreto 292/5 de 2026 dejó sin efecto el 2925/5, así que confirmá en la Junta si se mantiene.</caption><thead><tr><th scope="col">Zona</th><th scope="col">Bonificación</th><th scope="col">Puntaje por año (a confirmar)</th></tr></thead>
    <tbody>${ZONAS_TUC.map(([z, p, pt]) => `<tr><th scope="row">${z}</th><td>${p} %</td><td>${pt}</td></tr>`).join("")}</tbody></table>
    <p class="hint">Confirmá el porcentaje con un recibo de una escuela de esa zona: la tabla sale de un texto escaneado. Con los decretos anteriores, alta montaña o difícil acceso sumaba 0,20 por año.</p>`)}
    <p class="hint">Datos de la Guía de Trámites del Gobierno de Tucumán, de los comunicados del Ministerio y de los gremios (diciembre de 2026). Antes de ir, confirmá el horario por teléfono.</p>`;
}
function init121(){
  try {
    const D = $("tramites"); if (!D) return;
    let t = 0;
    D.addEventListener("input", e => {
      if (!(e.target instanceof Element) || e.target.id !== "escx-q") return;
      ESCX.q = e.target.value; ESCX.lim = 30; clearTimeout(t);
      t = setTimeout(() => { const P = $("tra-panel"); const pos = e.target.selectionStart; renderTramites(); const q = $("escx-q"); if (q){ q.focus(); try { q.setSelectionRange(pos, pos); } catch (er) { /* sin cursor */ } } }, 250);
    });
    D.addEventListener("change", e => {
      if (!(e.target instanceof Element)) return;
      const k = {"escx-niv":"niv", "escx-sec":"sec", "escx-dep":"dep"}[e.target.id]; if (!k) return;
      ESCX[k] = e.target.value; ESCX.lim = 30; renderTramites(); const s = $(e.target.id); if (s) s.focus();
    });
    D.addEventListener("click", e => {
      const b = e.target instanceof Element && e.target.closest("[data-escx-mas]"); if (!b) return;
      ESCX.lim += 30; renderTramites(); const l = document.querySelectorAll(".escx-lista li")[ESCX.lim - 30]; if (l){ l.setAttribute("tabindex", "-1"); l.focus(); }
    });
    const h = D.querySelector(".lib-in > .hint"); if (h) h.textContent = "Si te corresponde, qué papeles llevar y adónde ir.";
    const P = $("tra-panel");
    if (P) new MutationObserver(() => { const b = D.querySelector('[data-tabs="tra"] [aria-pressed="true"]'); if (b && b.scrollIntoView) b.scrollIntoView({block:"nearest", inline:"nearest"}); }).observe(P, {childList:true});
    const m = $("btn-tramites"); if (m){ const s = m.querySelector("small"); if (s) s.textContent = "Escuelas, Juntas, gremios y papeles: si te corresponde y adónde ir"; }
  } catch (e) { registrarError("init121", e, "aviso"); }
}

