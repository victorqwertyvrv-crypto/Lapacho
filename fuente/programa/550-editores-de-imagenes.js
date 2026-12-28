/* ============================================================
   Versión 92: «Imágenes» completa, sin conexión y sin IA
   Cada tipo de imagen se arma en Lapacho con los datos de la planificación y se edita después:
   - Esquema o diagrama: proceso con flechas, partes de un todo, causas y consecuencias, ciclo o comparación.
   - Ilustración de una situación: viñeta con personas y objetos dibujados, lo que dicen, la situación y la pregunta.
   - Mapa conceptual: conceptos unidos por conectores (proposiciones), en niveles.
   - Línea de tiempo (fechas) o secuencia de pasos numerados.
   - Infografía: título, datos destacados y fuente, en formato vertical.
   - Lámina de síntesis para el pizarrón: ideas clave, fórmulas y palabras clave, en pizarrón verde o pizarra blanca.
   Con Claude disponible (en claude.ai) se puede seguir generando con IA; si no, todo funciona igual.
   ============================================================ */
const IX = {spec:null, editId:""};
const IX_TINTA = "#1d2a24", IX_SUAVE = "#5b6762", IX_LINEA = "#9fb0a8", IX_VERDE = "#1f6b52";
/* Fondos suaves y bordes de la paleta categórica, en orden fijo */
const IX_FONDOS = ["#e6f0fb", "#fdeee6", "#e3f6f1", "#fdf3dc", "#fbe9f1", "#e5f3e7", "#ece8fb", "#fde8e8"];
const IX_BORDES = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"];
const ixE = s => esc(String(s == null ? "" : s));
const ixLineas = t => String(t || "").split(/\r?\n/).map(l => l.replace(/^\s*(?:[-*·•]|\d+[.)](?!\d))\s*/, "").trim()).filter(Boolean);
const ixSvg = (W, H, cuerpo, fondo) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Arial, Helvetica, sans-serif"><rect width="${W}" height="${H}" fill="${fondo || "#ffffff"}"/>${cuerpo}</svg>`;
function ixTexto(x, y, txt, max, maxL, attrs, lh){
  const L = wrapWords(txt, max, maxL);
  return {svg:L.map((l, i) => `<text x="${x.toFixed(1)}" y="${(y + i * (lh || 20)).toFixed(1)}" ${attrs}>${ixE(l)}</text>`).join(""), n:L.length};
}
/* Caja con texto centrado, que crece en alto según las líneas */
function ixCaja(cx, cy, w, txt, k, o){
  o = o || {};
  let fs = o.fs || 16, max = 0, L = [];
  for (;;){ max = Math.max(8, Math.floor((w - 20) / (fs * 0.55))); L = wrapWords(txt, max, o.maxL || 4); if (fs <= 12 || !/…$/.test(L[L.length - 1] || "")) break; fs--; }
  const lh = fs + 4, h = Math.max(o.minH || 46, L.length * lh + 22);
  const x = cx - w / 2, y = cy - h / 2;
  const fondo = o.fondo || IX_FONDOS[k % IX_FONDOS.length], borde = o.borde || IX_BORDES[k % IX_BORDES.length];
  let s = `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${o.rx ?? 12}" fill="${fondo}" stroke="${borde}" stroke-width="${o.sw || 2}"/>`;
  L.forEach((l, i) => { s += `<text x="${cx.toFixed(1)}" y="${(cy - (L.length - 1) * lh / 2 + i * lh + fs * 0.35).toFixed(1)}" text-anchor="middle" font-size="${fs}"${o.bold ? ' font-weight="700"' : ""} fill="${o.tinta || IX_TINTA}">${ixE(l)}</text>`; });
  return {svg:s, x, y, w, h};
}
function ixFlecha(x1, y1, x2, y2, col, dash){
  const a = Math.atan2(y2 - y1, x2 - x1), L = 12, Wd = 6, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${col || IX_SUAVE}" stroke-width="2.2"${dash ? ' stroke-dasharray="7 5"' : ""}/><path d="M${x2.toFixed(1)} ${y2.toFixed(1)} L${(bx + Wd * Math.sin(a)).toFixed(1)} ${(by - Wd * Math.cos(a)).toFixed(1)} L${(bx - Wd * Math.sin(a)).toFixed(1)} ${(by + Wd * Math.cos(a)).toFixed(1)} Z" fill="${col || IX_SUAVE}"/>`;
}
/* Punto del borde de una caja hacia (tx, ty) */
function ixBorde(b, tx, ty){
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, dx = tx - cx, dy = ty - cy;
  if (!dx && !dy) return [cx, cy];
  const t = Math.min(dx ? (b.w / 2) / Math.abs(dx) : Infinity, dy ? (b.h / 2) / Math.abs(dy) : Infinity);
  return [cx + dx * t, cy + dy * t];
}
const ixFlechaCajas = (a, b, col, dash) => { const [x1, y1] = ixBorde(a, b.x + b.w / 2, b.y + b.h / 2), [x2, y2] = ixBorde(b, a.x + a.w / 2, a.y + a.h / 2); return ixFlecha(x1, y1, x2, y2, col, dash); };

/* ---------- 1. Esquema o diagrama ---------- */
const IX_FORMAS = [["proceso", "Proceso: pasos unidos por flechas"], ["partes", "Partes de un todo"], ["causas", "Causas y consecuencias"], ["ciclo", "Ciclo"], ["comparacion", "Comparación en dos columnas"]];
function ixEsquemaV98(S){
  const W = 800, it = ixLineas(S.items).slice(0, 8);
  if (S.forma === "comparacion") return ixComparacion(S);
  if (S.forma === "causas") return ixCausas(S);
  if (!it.length) throw new Error("Escribí al menos un elemento, uno por renglón.");
  let o = "", H = 540;
  if (S.forma === "proceso"){
    const filas = it.length > 4 ? 2 : 1, porFila = Math.ceil(it.length / filas), bw = Math.min(190, (W - 60 - (porFila - 1) * 46) / porFila);
    H = filas === 1 ? 300 : 500;
    const cajas = it.map((t, i) => {
      const f = Math.floor(i / porFila), j = i % porFila, jj = f % 2 ? porFila - 1 - j : j;
      const tot = porFila * bw + (porFila - 1) * 46, x0 = (W - tot) / 2;
      return ixCaja(x0 + jj * (bw + 46) + bw / 2, filas === 1 ? H / 2 : 130 + f * 240, bw, `${i + 1}. ${t}`, i, {maxL:5});
    });
    cajas.forEach((c, i) => { if (i) o += ixFlechaCajas(cajas[i - 1], c, IX_SUAVE); });
    o += cajas.map(c => c.svg).join("");
  } else if (S.forma === "partes"){
    const raiz = ixCaja(W / 2, 70, 300, S.centro || "Tema", 0, {bold:true, fs:18, fondo:"#ffffff", borde:IX_VERDE, sw:2.5});
    const n = it.length, bw = Math.min(180, (W - 40 - (n - 1) * 14) / n), x0 = (W - (n * bw + (n - 1) * 14)) / 2;
    const hijos = it.map((t, i) => { const [a, ...r] = t.split(/:\s+/); return ixCaja(x0 + i * (bw + 14) + bw / 2, 300, bw, r.length ? a : t, i, {bold:!!r.length, maxL:4}); });
    hijos.forEach((c, i) => { const [a, ...r] = it[i].split(/:\s+/); if (r.length){ const T = ixTexto(c.x + c.w / 2, c.y + c.h + 24, r.join(": "), Math.max(10, Math.floor(bw / 8.4)), 6, `text-anchor="middle" font-size="14" fill="${IX_SUAVE}"`, 18); o += T.svg; } });
    hijos.forEach(c => { o += `<path d="M${W / 2} ${(raiz.y + raiz.h).toFixed(1)} V190 H${(c.x + c.w / 2).toFixed(1)} V${c.y.toFixed(1)}" fill="none" stroke="${IX_LINEA}" stroke-width="2"/>`; });
    o += raiz.svg + hijos.map(c => c.svg).join("");
    H = 520;
  } else {
    const n = Math.min(it.length, 8), cx = W / 2, cy = 270, rx = 270, ry = 185;
    if (S.centro) o += ixCaja(cx, cy, 200, S.centro, 0, {bold:true, fs:17, fondo:"#ffffff", borde:IX_VERDE}).svg;
    const pos = it.slice(0, n).map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), a]; });
    const cajas = it.slice(0, n).map((t, i) => ixCaja(pos[i][0], pos[i][1], 170, t, i, {maxL:3}));
    for (let i = 0; i < n; i++){
      const a1 = pos[i][2] + 0.32, a2 = pos[i][2] + 2 * Math.PI / n - 0.32;
      if (n < 2) break;
      const p1 = [cx + rx * 0.78 * Math.cos(a1), cy + ry * 0.78 * Math.sin(a1)], p2 = [cx + rx * 0.78 * Math.cos(a2), cy + ry * 0.78 * Math.sin(a2)];
      o += `<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${(rx * 0.78).toFixed(1)} ${(ry * 0.78).toFixed(1)} 0 0 1 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="${IX_SUAVE}" stroke-width="2.2"/>`;
      const ux = -rx * Math.sin(a2), uy = ry * Math.cos(a2), m = Math.hypot(ux, uy);
      o += ixFlecha(p2[0] - ux / m * 10, p2[1] - uy / m * 10, p2[0] + ux / m * 2, p2[1] + uy / m * 2, IX_SUAVE);
    }
    o += cajas.map(c => c.svg).join("");
    H = 540;
  }
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixCausas(S){
  const W = 800, ca = ixLineas(S.items).slice(0, 5), co = ixLineas(S.items2).slice(0, 5);
  if (!ca.length && !co.length) throw new Error("Escribí al menos una causa o una consecuencia.");
  const H = Math.max(360, Math.max(ca.length, co.length) * 92 + 110);
  let o = `<text x="130" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="${IX_TINTA}">Causas</text><text x="670" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="${IX_TINTA}">Consecuencias</text>`;
  const centro = ixCaja(W / 2, H / 2 + 14, 210, S.centro || "Hecho", 0, {bold:true, fs:18, fondo:"#ffffff", borde:IX_VERDE, sw:2.5, maxL:5});
  const col = (L, x, k0) => L.map((t, i) => ixCaja(x, 60 + (H - 60) * (i + 0.5) / L.length + 8, 220, t, k0, {maxL:3}));
  const A = col(ca, 130, 1), B = col(co, 670, 2);
  A.forEach(c => { o += ixFlechaCajas(c, centro, IX_SUAVE); });
  B.forEach(c => { o += ixFlechaCajas(centro, c, IX_SUAVE); });
  o += [...A, centro, ...B].map(c => c.svg).join("");
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixComparacion(S){
  const W = 800, filas = ixLineas(S.items).slice(0, 8).map(l => l.split(/\s*[|;]\s*/));
  if (!filas.length) throw new Error("Escribí las filas: el aspecto y lo de cada columna, separados por |.");
  const c1 = S.col1 || "A", c2 = S.col2 || "B", x0 = 30, wa = 190, wc = (W - 60 - wa) / 2;
  const alto = filas.map(f => Math.max(54, Math.max(...[f[1] || "", f[2] || ""].map(t => wrapWords(t, Math.floor(wc / 8.6), 4).length)) * 20 + 22));
  const H = 92 + alto.reduce((a, b) => a + b, 0) + 20;
  let o = `<rect x="${x0 + wa}" y="24" width="${wc - 6}" height="52" rx="10" fill="${IX_FONDOS[0]}" stroke="${IX_BORDES[0]}" stroke-width="2"/><rect x="${x0 + wa + wc + 6}" y="24" width="${wc - 6}" height="52" rx="10" fill="${IX_FONDOS[1]}" stroke="${IX_BORDES[1]}" stroke-width="2"/>`;
  o += `<text x="${x0 + wa + wc / 2 - 3}" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="${IX_TINTA}">${ixE(c1)}</text><text x="${x0 + wa + wc * 1.5 + 3}" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="${IX_TINTA}">${ixE(c2)}</text>`;
  let y = 92;
  filas.forEach((f, i) => {
    const h = alto[i];
    o += `<line x1="${x0}" y1="${y - 6}" x2="${W - x0}" y2="${y - 6}" stroke="#dfe5e2" stroke-width="1.5"/>`;
    o += ixTexto(x0 + 6, y + 18, f[0] || "", 20, 3, `font-size="16" font-weight="700" fill="${IX_TINTA}"`).svg;
    o += ixTexto(x0 + wa + 12, y + 18, f[1] || "", Math.floor(wc / 8.6), 4, `font-size="15" fill="${IX_TINTA}"`).svg;
    o += ixTexto(x0 + wa + wc + 18, y + 18, f[2] || "", Math.floor(wc / 8.6), 4, `font-size="15" fill="${IX_TINTA}"`).svg;
    y += h;
  });
  return {svg:ixSvg(W, H, o), w:W, h:H};
}

/* ---------- 2. Ilustración de una situación ---------- */
const IX_PIEL = ["#f1c7a3", "#c98e63", "#8d5a3b"];
function ixPersona(x, y, k, mira){
  const piel = IX_PIEL[k % 3], ropa = IX_BORDES[(k * 3 + 1) % 8], pelo = ["#3b2a20", "#1d1d1d", "#7a4b2a"][k % 3];
  const s = mira < 0 ? -1 : 1;
  return `<g>
    <path d="M${x - 9} ${y - 2} l-6 -62 M${x + 9} ${y - 2} l6 -62" stroke="#34495e" stroke-width="12" stroke-linecap="round"/>
    <rect x="${x - 26}" y="${y - 140}" width="52" height="82" rx="20" fill="${ropa}"/>
    <path d="M${x + s * 22} ${y - 126} q${s * 26} 18 ${s * 34} 44" fill="none" stroke="${piel}" stroke-width="10" stroke-linecap="round"/>
    <path d="M${x - s * 22} ${y - 126} q${-s * 14} 26 ${-s * 10} 52" fill="none" stroke="${piel}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y - 166}" r="25" fill="${piel}"/>
    <path d="M${x - 25} ${y - 170} a25 25 0 0 1 50 0 q-6 -12 -25 -12 q-19 0 -25 12z" fill="${pelo}"/>
    <circle cx="${x + s * 9}" cy="${y - 166}" r="2.6" fill="#1d1d1d"/>
    <path d="M${x + s * 4} ${y - 155} q${s * 6} 4 ${s * 12} 0" fill="none" stroke="#1d1d1d" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}
/* Objetos: cada uno se dibuja apoyado en (x, y) */
const IX_OBJ = {
  pelota:(x, y) => `<circle cx="${x}" cy="${y - 30}" r="30" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M${x} ${y - 44} l12 9 -5 14 h-14 l-5 -14z" fill="${IX_TINTA}"/><path d="M${x} ${y - 44} v-16 M${x + 12} ${y - 35} l16 -6 M${x - 12} ${y - 35} l-16 -6 M${x + 7} ${y - 21} l10 13 M${x - 7} ${y - 21} l-10 13" stroke="${IX_TINTA}" stroke-width="2"/>`,
  auto:(x, y) => `<path d="M${x - 80} ${y - 22} v-26 q0 -8 8 -10 l26 -4 l22 -24 h52 l24 24 l18 4 q10 2 10 12 v24z" fill="${IX_BORDES[0]}"/><path d="M${x - 30} ${y - 64} l16 -18 h38 l16 18z" fill="#dcecfb"/><circle cx="${x - 44}" cy="${y - 18}" r="17" fill="#2b2b2b"/><circle cx="${x + 46}" cy="${y - 18}" r="17" fill="#2b2b2b"/><circle cx="${x - 44}" cy="${y - 18}" r="6" fill="#bbb"/><circle cx="${x + 46}" cy="${y - 18}" r="6" fill="#bbb"/>`,
  colectivo:(x, y) => `<rect x="${x - 95}" y="${y - 108}" width="190" height="86" rx="12" fill="${IX_BORDES[3]}"/><rect x="${x - 84}" y="${y - 96}" width="168" height="30" rx="4" fill="#dcecfb"/><path d="M${x - 40} ${y - 96} v30 M${x + 2} ${y - 96} v30 M${x + 44} ${y - 96} v30" stroke="${IX_BORDES[3]}" stroke-width="4"/><circle cx="${x - 55}" cy="${y - 20}" r="18" fill="#2b2b2b"/><circle cx="${x + 55}" cy="${y - 20}" r="18" fill="#2b2b2b"/>`,
  bicicleta:(x, y) => `<circle cx="${x - 40}" cy="${y - 30}" r="28" fill="none" stroke="${IX_TINTA}" stroke-width="4"/><circle cx="${x + 40}" cy="${y - 30}" r="28" fill="none" stroke="${IX_TINTA}" stroke-width="4"/><path d="M${x - 40} ${y - 30} l26 -40 h40 l14 40 M${x - 14} ${y - 70} l14 40 l24 -40 M${x - 22} ${y - 78} h18 M${x + 26} ${y - 70} l4 -14 h12" fill="none" stroke="${IX_BORDES[7]}" stroke-width="4" stroke-linejoin="round"/>`,
  foco:(x, y) => `<path d="M${x} ${y - 128} a34 34 0 0 1 20 62 v14 h-40 v-14 a34 34 0 0 1 20 -62z" fill="#fff4c4" stroke="${IX_TINTA}" stroke-width="2.5"/><rect x="${x - 18}" y="${y - 52}" width="36" height="22" rx="4" fill="#9aa5a0"/><path d="M${x - 10} ${y - 82} q10 -20 20 0" fill="none" stroke="${IX_BORDES[3]}" stroke-width="2.5"/><path d="M${x - 48} ${y - 120} l-12 -8 M${x + 48} ${y - 120} l12 -8 M${x} ${y - 140} v-14" stroke="${IX_BORDES[3]}" stroke-width="3" stroke-linecap="round"/><rect x="${x - 6}" y="${y - 30}" width="12" height="30" fill="#9aa5a0"/>`,
  pila:(x, y) => `<rect x="${x - 22}" y="${y - 96}" width="44" height="96" rx="6" fill="#2b2b2b"/><rect x="${x - 22}" y="${y - 96}" width="44" height="34" rx="6" fill="${IX_BORDES[1]}"/><rect x="${x - 8}" y="${y - 104}" width="16" height="9" rx="2" fill="#9aa5a0"/><text x="${x}" y="${y - 40}" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">+</text>`,
  termometro:(x, y) => `<rect x="${x - 10}" y="${y - 150}" width="20" height="118" rx="10" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2.5"/><circle cx="${x}" cy="${y - 26}" r="18" fill="${IX_BORDES[7]}" stroke="${IX_TINTA}" stroke-width="2.5"/><rect x="${x - 4}" y="${y - 110}" width="8" height="80" fill="${IX_BORDES[7]}"/><path d="M${x + 12} ${y - 130} h8 M${x + 12} ${y - 110} h8 M${x + 12} ${y - 90} h8 M${x + 12} ${y - 70} h8" stroke="${IX_TINTA}" stroke-width="2"/>`,
  pava:(x, y) => `<path d="M${x - 46} ${y} q-6 -70 18 -88 h56 q24 18 18 88z" fill="#c9d3cf" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M${x + 44} ${y - 60} l30 -24" stroke="${IX_TINTA}" stroke-width="7" stroke-linecap="round"/><path d="M${x - 30} ${y - 88} q30 -40 60 0" fill="none" stroke="${IX_TINTA}" stroke-width="5"/><path d="M${x + 76} ${y - 96} q-8 -12 0 -22 q8 -10 0 -22" fill="none" stroke="#9fb0a8" stroke-width="3"/>`,
  planta:(x, y) => `<path d="M${x - 30} ${y - 50} h60 l-8 50 h-44z" fill="${IX_BORDES[1]}"/><path d="M${x} ${y - 50} v-60" stroke="${IX_BORDES[5]}" stroke-width="4"/><path d="M${x} ${y - 80} q-38 -6 -42 -34 q34 2 42 34z M${x} ${y - 96} q36 -8 40 -36 q-32 4 -40 36z M${x} ${y - 110} q-12 -26 0 -44 q12 18 0 44z" fill="${IX_BORDES[5]}"/>`,
  arbol:(x, y) => `<rect x="${x - 12}" y="${y - 90}" width="24" height="90" fill="#8a5a2b"/><circle cx="${x}" cy="${y - 140}" r="58" fill="${IX_BORDES[5]}"/><circle cx="${x - 40}" cy="${y - 110}" r="34" fill="${IX_BORDES[5]}"/><circle cx="${x + 40}" cy="${y - 110}" r="34" fill="${IX_BORDES[5]}"/><circle cx="${x + 16}" cy="${y - 150}" r="7" fill="${IX_BORDES[4]}"/><circle cx="${x - 22}" cy="${y - 128}" r="7" fill="${IX_BORDES[4]}"/>`,
  escuela:(x, y) => `<rect x="${x - 90}" y="${y - 110}" width="180" height="110" fill="#fdf3dc" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M${x - 104} ${y - 108} l104 -54 l104 54z" fill="${IX_BORDES[7]}"/><rect x="${x - 18}" y="${y - 56}" width="36" height="56" fill="#8a5a2b"/><rect x="${x - 72}" y="${y - 86}" width="34" height="26" fill="#dcecfb" stroke="${IX_TINTA}" stroke-width="2"/><rect x="${x + 38}" y="${y - 86}" width="34" height="26" fill="#dcecfb" stroke="${IX_TINTA}" stroke-width="2"/><path d="M${x} ${y - 162} v-34" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M${x} ${y - 196} h30 v8 h-30 M${x} ${y - 188} h30 v8 h-30" fill="#75aadb"/><path d="M${x} ${y - 188} h30 v8 h-30" fill="#ffffff"/>`,
  iman:(x, y) => `<path d="M${x - 44} ${y - 120} v60 a44 44 0 0 0 88 0 v-60 h-26 v60 a18 18 0 0 1 -36 0 v-60z" fill="${IX_BORDES[7]}"/><rect x="${x - 44}" y="${y - 120}" width="26" height="22" fill="#d9dfdc"/><rect x="${x + 18}" y="${y - 120}" width="26" height="22" fill="#d9dfdc"/><path d="M${x - 70} ${y - 6} l10 -6 M${x + 60} ${y - 8} l12 -4 M${x - 10} ${y - 4} l8 -6" stroke="#5b6762" stroke-width="3"/>`,
  balanza:(x, y) => `<path d="M${x} ${y} v-110 M${x - 30} ${y} h60 M${x - 70} ${y - 100} h140" stroke="${IX_TINTA}" stroke-width="4"/><path d="M${x - 70} ${y - 100} l-22 44 h44z M${x + 70} ${y - 100} l-22 44 h44z" fill="none" stroke="${IX_TINTA}" stroke-width="2"/><path d="M${x - 96} ${y - 56} q26 18 52 0 M${x + 44} ${y - 56} q26 18 52 0" fill="#f2a600"/><circle cx="${x}" cy="${y - 112}" r="7" fill="${IX_TINTA}"/>`,
  libro:(x, y) => `<path d="M${x - 70} ${y - 16} v-70 q35 -14 70 4 q35 -18 70 -4 v70 q-35 -14 -70 4 q-35 -18 -70 -4z" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M${x} ${y - 82} v70" stroke="${IX_TINTA}" stroke-width="2"/><path d="M${x - 56} ${y - 66} q24 -8 46 2 M${x - 56} ${y - 50} q24 -8 46 2 M${x + 10} ${y - 64} q24 -10 46 -2 M${x + 10} ${y - 48} q24 -10 46 -2" fill="none" stroke="#9fb0a8" stroke-width="2"/>`,
  celular:(x, y) => `<rect x="${x - 30}" y="${y - 120}" width="60" height="110" rx="10" fill="#2b2b2b"/><rect x="${x - 24}" y="${y - 108}" width="48" height="84" rx="3" fill="#dcecfb"/><circle cx="${x}" cy="${y - 17}" r="4" fill="#9aa5a0"/>`,
  vaso:(x, y) => `<path d="M${x - 30} ${y - 100} h60 l-8 100 h-44z" fill="#e6f4fb" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M${x - 26} ${y - 62} h52 l-5 62 h-42z" fill="#9ed0ee"/><rect x="${x - 14}" y="${y - 76}" width="18" height="18" rx="3" fill="#ffffff" stroke="#9fb0a8" stroke-width="1.5" transform="rotate(12 ${x - 5} ${y - 67})"/>`,
  montana:(x, y) => `<path d="M${x - 130} ${y} l90 -150 l50 70 l30 -40 l90 120z" fill="#9fb0a8"/><path d="M${x - 40} ${y - 150} l-22 36 l14 -6 l10 10 l12 -14 z" fill="#ffffff"/>`,
  sol:(x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="#f2a600"/>${Array.from({length:8}, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(x + 38 * Math.cos(a)).toFixed(1)} ${(y + 38 * Math.sin(a)).toFixed(1)} L${(x + 52 * Math.cos(a)).toFixed(1)} ${(y + 52 * Math.sin(a)).toFixed(1)}" stroke="#f2a600" stroke-width="4" stroke-linecap="round"/>`; }).join("")}`,
  nube:(x, y) => `<path d="M${x - 60} ${y} a26 26 0 0 1 10 -50 a34 34 0 0 1 64 -8 a28 28 0 0 1 36 58z" fill="#ffffff" stroke="#9fb0a8" stroke-width="2.5"/><path d="M${x - 34} ${y + 14} l-6 16 M${x} ${y + 14} l-6 16 M${x + 34} ${y + 14} l-6 16" stroke="#257de0" stroke-width="3" stroke-linecap="round"/>`,
  caja:(x, y) => `<rect x="${x - 50}" y="${y - 80}" width="100" height="80" fill="#e9c9a0" stroke="#8a5a2b" stroke-width="2.5"/><path d="M${x - 50} ${y - 54} h100" stroke="#8a5a2b" stroke-width="2"/>`,
  computadora:(x, y) => `<rect x="${x - 70}" y="${y - 120}" width="140" height="90" rx="6" fill="#2b2b2b"/><rect x="${x - 62}" y="${y - 112}" width="124" height="72" fill="#dcecfb"/><path d="M${x - 90} ${y - 20} h180 l-10 20 h-160z" fill="#9aa5a0"/>`
};
const IX_OBJ_NOM = {pelota:"Pelota", auto:"Auto", colectivo:"Colectivo", bicicleta:"Bicicleta", foco:"Lámpara", pila:"Pila", termometro:"Termómetro", pava:"Pava", planta:"Planta", arbol:"Árbol", escuela:"Escuela", iman:"Imán", balanza:"Balanza", libro:"Libro", celular:"Celular", vaso:"Vaso con hielo", montana:"Cerro", caja:"Caja", computadora:"Computadora"};
const IX_OBJ_CLAVES = [
  [/pelota|tiro|lanz|caida|rebote|futbol|deporte|educacion fisica/, "pelota"], [/auto|velocidad|mru|aceler|transito|vial|movimiento/, "auto"], [/colectivo|transporte|viaje/, "colectivo"],
  [/bici|rueda|engranaje|palanca/, "bicicleta"], [/circuito|electric|corriente|ohm|lampara|luz|energia electrica|foco/, "foco"], [/pila|bateria|electroquim/, "pila"],
  [/temperatura|calor|termometro|clima|dilatacion/, "termometro"], [/hervir|ebullicion|evapor|cambio de estado|mate|pava/, "pava"], [/fusion|hielo|solidific|estados? de la materia/, "vaso"],
  [/planta|fotosintesis|celula vegetal|germin|semilla|huerta/, "planta"], [/ecosistema|ambiente|arbol|forest|yunga|biodivers/, "arbol"], [/escuela|convivencia|derecho|ciudadan|norma/, "escuela"],
  [/iman|magnet/, "iman"], [/masa|peso|balanza|densidad|medicion/, "balanza"], [/lectura|cuento|poesia|literatura|texto|historia|biblioteca/, "libro"],
  [/celular|tecnologia|internet|redes|digital|comunicacion/, "celular"], [/informatica|program|computadora|algoritmo/, "computadora"], [/montana|cerro|relieve|geografia|aconquija|sismo/, "montana"],
  [/fuerza|empuj|rozamiento|newton|plano inclinado|caja/, "caja"], [/lluvia|nube|agua|ciclo del agua/, "vaso"]
];
function ixObjetosPorTema(t){
  const n = norm(t || ""), out = [];
  IX_OBJ_CLAVES.forEach(([re, k]) => { if (re.test(n) && !out.includes(k)) out.push(k); });
  return out.slice(0, 2);
}
function ixIlustracionV92(S){
  const W = 800, H = 560, objs = (S.objetos || []).filter(k => IX_OBJ[k]).slice(0, 3), nper = Math.max(0, Math.min(2, +S.personas || 0));
  const afuera = S.lugar !== "aula";
  let o = afuera ? `<rect width="${W}" height="360" fill="#eaf4fb"/><rect y="360" width="${W}" height="200" fill="#e3efdc"/>` : `<rect width="${W}" height="360" fill="#f7f1e6"/><rect y="360" width="${W}" height="200" fill="#e8dccb"/><rect x="250" y="60" width="300" height="160" rx="6" fill="#1f3d30" stroke="#8a5a2b" stroke-width="8"/>`;
  if (afuera && S.sol !== false) o += IX_OBJ.sol(nper === 2 ? 400 : 700, 70);
  if (S.nubes) o += IX_OBJ.nube(160, 90);
  const xs = nper === 2 ? [140, 660] : nper === 1 ? [140] : [];
  const libres = nper === 2 ? [320, 480] : nper === 1 ? [330, 470, 610] : [220, 400, 580];
  objs.forEach((k, i) => { o += `<g>${IX_OBJ[k](libres[i % libres.length], 360)}</g>`; });
  xs.forEach((x, i) => { o += ixPersona(x, 362, i, i === 0 ? 1 : -1); });
  const dichos = [S.dice1, S.dice2];
  xs.forEach((x, i) => {
    const t = (dichos[i] || "").trim(); if (!t) return;
    const L = wrapWords(t, 24, 3), w = Math.max(...L.map(l => l.length)) * 8.6 + 30, h = L.length * 20 + 18;
    const bx = Math.min(W - w - 10, Math.max(10, i === 0 ? x - 10 : x - w + 10)), by = 18 + (i ? 40 : 0);
    o += `<rect x="${bx.toFixed(1)}" y="${by}" width="${w.toFixed(1)}" height="${h}" rx="14" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><path d="M${x - 8} ${by + h - 1} l${i === 0 ? 4 : -4} 24 l${i === 0 ? 12 : -12} -24" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2" stroke-linejoin="round"/><rect x="${x - 7}" y="${by + h - 3}" width="14" height="5" fill="#ffffff"/>`;
    L.forEach((l, j) => { o += `<text x="${(bx + 15).toFixed(1)}" y="${by + 26 + j * 20}" font-size="16" fill="${IX_TINTA}">${ixE(l)}</text>`; });
  });
  /* Recuadro con la situación y la pregunta */
  const sit = ixTexto(40, 420, S.situacion || "", 84, 3, `font-size="16" fill="${IX_TINTA}"`, 20), pre = (S.pregunta || "").trim();
  const preL = pre ? wrapWords(pre, 80, 2) : [];
  const hb = 26 + sit.n * 20 + (preL.length ? preL.length * 22 + 8 : 0);
  o += `<rect x="20" y="${396}" width="${W - 40}" height="${hb}" rx="12" fill="#ffffff" stroke="#c9d3cf" stroke-width="1.5"/>` + sit.svg;
  preL.forEach((l, j) => { o += `<text x="40" y="${420 + sit.n * 20 + 8 + j * 22}" font-size="17" font-weight="700" fill="${IX_VERDE}">${ixE(l)}</text>`; });
  return {svg:ixSvg(W, Math.max(H, 396 + hb + 20), o), w:W, h:Math.max(H, 396 + hb + 20)};
}

/* ---------- 3. Mapa conceptual por proposiciones ---------- */
function ixProposiciones(t, raiz){
  return ixLineas(t).map(l => { const p = l.split(/\s*\|\s*/); return p.length >= 3 ? {a:p[0], c:p[1], b:p.slice(2).join(" ")} : {a:raiz, c:"", b:p.join(" ")}; }).filter(x => x.a && x.b).slice(0, 14);
}
function ixMapaV98(S){
  const W = 800, P = ixProposiciones(S.items, S.centro || "Tema");
  if (!P.length) throw new Error("Escribí al menos una relación: concepto | conector | concepto.");
  const nodos = new Map(), hijos = new Map(), ok = k => norm(k);
  P.forEach(p => { [p.a, p.b].forEach(n => { if (!nodos.has(ok(n))) nodos.set(ok(n), n); }); const k = ok(p.a); if (!hijos.has(k)) hijos.set(k, []); if (!hijos.get(k).some(x => ok(x.b) === ok(p.b))) hijos.get(k).push(p); });
  const raiz = ok(P[0].a), nivel = new Map([[raiz, 0]]), orden = [raiz];
  for (let i = 0; i < orden.length; i++){ (hijos.get(orden[i]) || []).forEach(p => { const k = ok(p.b); if (!nivel.has(k)){ nivel.set(k, nivel.get(orden[i]) + 1); orden.push(k); } }); }
  [...nodos.keys()].forEach(k => { if (!nivel.has(k)){ nivel.set(k, 1); orden.push(k); } });
  const niveles = []; orden.forEach(k => { const n = Math.min(3, nivel.get(k)); (niveles[n] = niveles[n] || []).push(k); });
  const H = 90 + (niveles.length - 1) * 150 + 70, pos = new Map();
  let o = "";
  niveles.forEach((L, n) => {
    const bw = Math.min(200, (W - 30 - (L.length - 1) * 12) / L.length);
    L.forEach((k, i) => { const c = ixCaja(15 + bw / 2 + i * (bw + 12) + (W - 30 - (L.length * bw + (L.length - 1) * 12)) / 2, 60 + n * 150, bw, nodos.get(k), n === 0 ? 0 : (IX_MAPA_NIV ? n : (n + i) % 8), n === 0 ? {bold:true, fs:18, fondo:"#ffffff", borde:IX_VERDE, sw:2.5, maxL:3} : {maxL:3, fs:15}); pos.set(k, c); });
  });
  const etiquetas = [];
  P.forEach(p => {
    const A = pos.get(ok(p.a)), B = pos.get(ok(p.b)); if (!A || !B || A === B) return;
    o += ixFlechaCajas(A, B, IX_LINEA);
    if (p.c){ const mx = (A.x + A.w / 2 + B.x + B.w / 2) / 2, my = (A.y + A.h / 2 + B.y + B.h / 2) / 2, w = p.c.length * 7.6 + 14; etiquetas.push(`<rect x="${(mx - w / 2).toFixed(1)}" y="${(my - 12).toFixed(1)}" width="${w.toFixed(1)}" height="22" rx="6" fill="#ffffff"/><text x="${mx.toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle" font-size="14" font-style="italic" fill="${IX_SUAVE}">${ixE(p.c)}</text>`); }
  });
  o += [...pos.values()].map(c => c.svg).join("") + etiquetas.join("");
  return {svg:ixSvg(W, H, o), w:W, h:H};
}

/* ---------- 4. Línea de tiempo o secuencia ---------- */
function ixLineaV98(S){
  const W = 800, L = ixLineas(S.items).slice(0, 10);
  if (!L.length) throw new Error(S.modo === "pasos" ? "Escribí los pasos, uno por renglón." : "Escribí los hechos: la fecha y el hecho separados por |, uno por renglón.");
  let o = "", H;
  if (S.modo === "pasos"){
    const filas = L.length > 5 ? 2 : 1, porFila = Math.ceil(L.length / filas), paso = (W - 80) / porFila;
    H = filas * 200 + 30;
    L.forEach((t, i) => {
      const f = Math.floor(i / porFila), j = i % porFila, cx = 40 + paso * (j + 0.5), cy = 60 + f * 200;
      if (j < porFila - 1 && i < L.length - 1) o += ixFlecha(cx + 30, cy, cx + paso - 30, cy, IX_LINEA);
      o += `<circle cx="${cx}" cy="${cy}" r="24" fill="${IX_BORDES[i % 8]}"/><text x="${cx}" y="${cy + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#ffffff">${i + 1}</text>`;
      o += ixTexto(cx, cy + 52, t, Math.max(10, Math.floor(paso / 8.4)), 5, `text-anchor="middle" font-size="15" fill="${IX_TINTA}"`, 19).svg;
    });
    if (filas === 2) o += `<path d="M${W - 40 - paso / 2} ${60 + 30} v60 H${40 + paso / 2} v50" fill="none" stroke="${IX_LINEA}" stroke-width="2" stroke-dasharray="6 5"/>`;
  } else {
    const ev = L.map(l => { const p = l.split(/\s*\|\s*/); return p.length > 1 ? {f:p[0], h:p.slice(1).join(" ")} : {f:"", h:p[0]}; });
    H = 460; const y0 = 230, paso = (W - 80) / ev.length;
    o += `<line x1="30" y1="${y0}" x2="${W - 30}" y2="${y0}" stroke="${IX_TINTA}" stroke-width="3"/>` + ixFlecha(W - 50, y0, W - 20, y0, IX_TINTA);
    ev.forEach((e, i) => {
      const x = 40 + paso * (i + 0.5), arriba = i % 2 === 0, col = IX_BORDES[i % 8];
      o += `<circle cx="${x.toFixed(1)}" cy="${y0}" r="9" fill="${col}" stroke="#ffffff" stroke-width="2.5"/><line x1="${x.toFixed(1)}" y1="${y0 + (arriba ? -12 : 12)}" x2="${x.toFixed(1)}" y2="${y0 + (arriba ? -46 : 46)}" stroke="${col}" stroke-width="2"/>`;
      if (e.f) o += `<text x="${x.toFixed(1)}" y="${arriba ? y0 - 56 : y0 + 72}" text-anchor="middle" font-size="17" font-weight="700" fill="${IX_TINTA}">${ixE(e.f)}</text>`;
      const T = ixTexto(x, arriba ? y0 - 80 : y0 + 96, e.h, Math.max(10, Math.floor(paso * 1.7 / 8.4)), 4, `text-anchor="middle" font-size="14" fill="${IX_TINTA}"`, 18);
      o += arriba ? ixTexto(x, y0 - 80 - (T.n - 1) * 18, e.h, Math.max(10, Math.floor(paso * 1.7 / 8.4)), 4, `text-anchor="middle" font-size="14" fill="${IX_TINTA}"`, 18).svg : T.svg;
    });
  }
  return {svg:ixSvg(W, H, o), w:W, h:H};
}

/* ---------- 5. Infografía ---------- */
function ixInfografiaV98(S){
  const W = 800, B = ixLineas(S.items).slice(0, 6).map(l => { const p = l.split(/\s*\|\s*/); return p.length >= 3 ? {d:p[0], t:p[1], x:p.slice(2).join(" ")} : p.length === 2 ? {d:"", t:p[0], x:p[1]} : {d:"", t:p[0], x:""}; });
  if (!B.length) throw new Error("Escribí al menos un bloque: dato | título | texto.");
  const alto = B.map(b => Math.max(104, wrapWords(b.x, 58, 4).length * 20 + 64));
  const top = 160, H = top + alto.reduce((a, b) => a + b + 16, 0) + (S.fuente ? 56 : 24);
  let o = `<rect width="${W}" height="128" fill="${IX_VERDE}"/>` + ixTexto(40, 62, S.titulo2 || "Infografía", 40, 2, `font-size="30" font-weight="700" fill="#ffffff"`, 34).svg;
  if (S.sub) o += ixTexto(40, 112, S.sub, 72, 1, `font-size="17" fill="#e3f0ea"`).svg;
  let y = top;
  B.forEach((b, i) => {
    const h = alto[i], col = IX_BORDES[i % 8], fondo = IX_FONDOS[i % 8];
    o += `<rect x="30" y="${y}" width="${W - 60}" height="${h}" rx="14" fill="${fondo}"/><rect x="30" y="${y}" width="8" height="${h}" rx="4" fill="${col}"/>`;
    const d = b.d || String(i + 1), fsd = d.length > 4 ? 22 : 30;
    o += `<circle cx="112" cy="${y + h / 2}" r="46" fill="#ffffff" stroke="${col}" stroke-width="3"/><text x="112" y="${y + h / 2 + fsd * 0.35}" text-anchor="middle" font-size="${fsd}" font-weight="700" fill="${IX_TINTA}">${ixE(d.slice(0, 7))}</text>`;
    o += ixTexto(180, y + 36, b.t, 44, 2, `font-size="19" font-weight="700" fill="${IX_TINTA}"`, 22).svg;
    o += ixTexto(180, y + 36 + Math.min(2, wrapWords(b.t, 44, 2).length) * 22 + 4, b.x, 58, 4, `font-size="15" fill="${IX_TINTA}"`, 20).svg;
    y += h + 16;
  });
  if (S.fuente) o += ixTexto(30, H - 26, `Fuente: ${S.fuente}`, 90, 1, `font-size="13" fill="${IX_SUAVE}"`).svg;
  return {svg:ixSvg(W, H, o), w:W, h:H};
}

/* ---------- 6. Lámina para el pizarrón ---------- */
function ixFormulaEn(f, x, y, maxW, col){
  let fs = 30, C = fxCaja(fxParse(f), fs);
  if (C.w > maxW){ fs = Math.max(16, fs * maxW / C.w); C = fxCaja(fxParse(f), fs); }
  return {svg:`<g font-family="${FX_FONT.replace(/'/g, "&apos;")}" fill="${col}">${C.dib(x, y + C.a).replace(/#111/g, col)}</g>`, h:C.a + C.d};
}

/* ---------- Valores iniciales desde la planificación ---------- */
function ixTema(){ return temaVisible() || "Tema de la clase"; }
function ixItemsPlan(){ const c = itemsDeContenidos(); return c.length ? c : itemsLista(val("objetivos")).slice(0, 5); }
function ixDefectoV92(tipo){
  const tema = ixTema(), it = ixItemsPlan(), det = val("img-detalle");
  const S = {tipo, titulo:"", momento:val("img-momento") || "desarrollo"};
  if (tipo === "esquema"){ Object.assign(S, {forma:"proceso", centro:tema, items:(it.length ? it : ["Primer paso", "Segundo paso", "Tercer paso"]).join("\n"), items2:"", col1:"", col2:""}); S.titulo = `Esquema: ${tema}`; }
  else if (tipo === "ilustracion"){
    let objs = ixObjetosPorTema(`${tema} ${det}`); if (!objs.length) objs = ixObjetosPorTema(val("contenidos"));
    Object.assign(S, {lugar:/escuela|aula|clase/.test(norm(det)) ? "aula" : "afuera", personas:2, objetos:objs.length ? objs : ["libro"], dice1:"", dice2:"", sol:true, nubes:false,
      situacion:det || `Dos estudiantes conversan sobre ${lcFirst(tema)} a partir de algo que les pasó en el barrio.`, pregunta:val("pregunta") || `¿Qué explicación le darías a lo que pasa? ¿Qué tiene que ver con ${lcFirst(tema)}?`});
    S.titulo = `Situación: ${tema}`;
  }
  else if (tipo === "mapa"){ Object.assign(S, {centro:tema, items:(it.length ? it : ["Concepto 1", "Concepto 2", "Concepto 3"]).map(x => `${tema} | incluye | ${x}`).join("\n")}); S.titulo = `Mapa conceptual: ${tema}`; }
  else if (tipo === "linea"){
    const H = typeof hisTemas === "function" ? hisTemas()[0] : null;
    Object.assign(S, H ? {modo:"tiempo", items:H.fechas.slice(0, 8).map(([a, h]) => `${a} | ${h}`).join("\n")} : {modo:"pasos", items:(it.length ? it : ["Observar", "Preguntar", "Probar", "Concluir"]).join("\n")});
    S.titulo = H ? `Línea de tiempo: ${H.t}` : `Secuencia: ${tema}`;
  }
  else if (tipo === "infografia"){ Object.assign(S, {titulo2:tema, sub:labelOf("materia") || "", items:(it.length ? it : ["Qué es", "Para qué sirve", "Un ejemplo"]).slice(0, 5).map((x, i) => `${i + 1} | ${x} | `).join("\n"), fuente:""}); S.titulo = `Infografía: ${tema}`; }
  else if (tipo === "lamina"){
    const fx = typeof fxDelTema === "function" ? fxDelTema().slice(0, 3).map(x => x.f) : [];
    Object.assign(S, {titulo2:tema, estilo:"verde", items:(it.length ? it : ["Idea 1", "Idea 2", "Idea 3"]).join("\n"), formulas:fx.join("\n"), palabras:""}); S.titulo = `Lámina de síntesis: ${tema}`;
  }
  return S;
}
function ixArmarV93(S){
  if (S.tipo === "esquema") return ixEsquema(S);
  if (S.tipo === "ilustracion") return ixIlustracion(S);
  if (S.tipo === "mapa") return ixMapa(S);
  if (S.tipo === "linea") return ixLinea(S);
  if (S.tipo === "infografia") return ixInfografia(S);
  return ixLamina(S);
}

/* ---------- Ventana para armar y editar ---------- */
function ixCampo(id, label, html){ return `<div class="f"><label for="ixf-${esc(id)}">${label}</label>${html}</div>`; }
const ixIn = (id, v, ph) => `<input id="ixf-${esc(id)}" type="text" autocomplete="off" value="${esc(v || "")}"${ph ? ` placeholder="${esc(ph)}"` : ""}>`;
const ixTa = (id, v, rows, ph) => `<textarea id="ixf-${esc(id)}" rows="${rows || 5}"${ph ? ` placeholder="${esc(ph)}"` : ""}>${esc(v || "")}</textarea>`;
const ixSel = (id, v, opts) => `<select id="ixf-${esc(id)}">${opts.map(([k, l]) => `<option value="${k}"${v === k ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
function ixCamposV92b(S){
  const t = S.tipo;
  if (t === "esquema"){
    const f = S.forma || "proceso";
    return ixCampo("forma", "Forma", ixSel("forma", f, IX_FORMAS)) +
      (f === "comparacion" ? `<div class="cgx-2">${ixCampo("col1", "Columna 1", ixIn("col1", S.col1, "Ej.: Conductores"))}${ixCampo("col2", "Columna 2", ixIn("col2", S.col2, "Ej.: Aislantes"))}</div>` + ixCampo("items", "Filas: el aspecto y lo de cada columna, separados por |", ixTa("items", S.items, 6, "Qué son | Dejan pasar la corriente | No la dejan pasar"))
       : (f === "proceso" ? "" : ixCampo("centro", f === "causas" ? "Hecho o fenómeno del centro" : "Idea central", ixIn("centro", S.centro))) +
         ixCampo("items", f === "causas" ? "Causas, una por renglón" : f === "partes" ? "Partes, una por renglón (podés agregar «parte: detalle»)" : f === "ciclo" ? "Etapas del ciclo, en orden" : "Pasos, en orden", ixTa("items", S.items, 6)) +
         (f === "causas" ? ixCampo("items2", "Consecuencias, una por renglón", ixTa("items2", S.items2, 4)) : ""));
  }
  if (t === "ilustracion"){
    const objs = S.objetos || [];
    return `<div class="cgx-2">${ixCampo("lugar", "Dónde pasa", ixSel("lugar", S.lugar || "afuera", [["afuera", "Al aire libre"], ["aula", "En el aula"]]))}${ixCampo("personas", "Personas", ixSel("personas", String(S.personas ?? 2), [["0", "Ninguna"], ["1", "Una"], ["2", "Dos"]]))}</div>
      <fieldset class="ix-objs"><legend>Objetos (hasta 3)</legend>${Object.keys(IX_OBJ).filter(k => !["sol", "nube"].includes(k)).map(k => `<label><input type="checkbox" data-ixobj="${k}"${objs.includes(k) ? " checked" : ""}> ${esc(IX_OBJ_NOM[k] || k)}</label>`).join("")}</fieldset>
      ${ixCampo("dice1", "Lo que dice la primera persona (opcional)", ixIn("dice1", S.dice1, "¿Por qué la pelota vuelve a bajar?"))}
      ${ixCampo("dice2", "Lo que dice la segunda (opcional)", ixIn("dice2", S.dice2))}
      ${ixCampo("situacion", "La situación", ixTa("situacion", S.situacion, 3))}
      ${ixCampo("pregunta", "La pregunta para el curso", ixIn("pregunta", S.pregunta))}
      <label class="cond-check"><input type="checkbox" id="ixf-sol"${S.sol !== false ? " checked" : ""}> Con sol</label> <label class="cond-check"><input type="checkbox" id="ixf-nubes"${S.nubes ? " checked" : ""}> Con nube y lluvia</label>`;
  }
  if (t === "mapa") return ixCampo("centro", "Concepto principal", ixIn("centro", S.centro)) + ixCampo("items", "Relaciones: concepto | conector | concepto (un renglón cada una). Si escribís solo un concepto, se une al principal.", ixTa("items", S.items, 7, "Energía | puede ser | Cinética\nEnergía | puede ser | Potencial\nCinética | depende de | Velocidad"));
  if (t === "linea") return ixCampo("modo", "Qué es", ixSel("modo", S.modo || "pasos", [["pasos", "Secuencia de pasos numerados"], ["tiempo", "Línea de tiempo con fechas"]])) +
    ixCampo("items", S.modo === "tiempo" ? "Hechos: fecha | hecho (uno por renglón, hasta 10)" : "Pasos, en orden (hasta 10)", ixTa("items", S.items, 7, S.modo === "tiempo" ? "1810 | Revolución de Mayo\n1816 | Independencia" : ""));
  if (t === "infografia") return ixCampo("titulo2", "Título de la infografía", ixIn("titulo2", S.titulo2)) + ixCampo("sub", "Bajada (opcional)", ixIn("sub", S.sub)) +
    ixCampo("items", "Bloques: dato | título | texto (hasta 6). El dato puede ser un número, un porcentaje o una fecha.", ixTa("items", S.items, 7, "70 % | Agua en el planeta | La mayor parte es salada.")) + ixCampo("fuente", "Fuente (opcional)", ixIn("fuente", S.fuente));
  return ixCampo("titulo2", "Título de la lámina", ixIn("titulo2", S.titulo2)) + ixCampo("estilo", "Estilo", ixSel("estilo", S.estilo || "verde", [["verde", "Pizarrón verde"], ["blanca", "Pizarra blanca (mejor para imprimir)"]])) +
    ixCampo("items", "Ideas clave, una por renglón (hasta 6)", ixTa("items", S.items, 5)) + ixCampo("formulas", "Fórmulas (opcional, una por renglón, como en «Fórmula»)", ixTa("formulas", S.formulas, 3, "v = d/t")) + ixCampo("palabras", "Palabras clave (separadas por coma)", ixIn("palabras", S.palabras));
}
function ixDesdeFormV92(){
  const v = id => ($("ixf-" + id) || {}).value, ch = id => { const e = $("ixf-" + id); return e ? e.checked : undefined; };
  const S = {...IX.spec, tipo:$("ixf-tipo").value, titulo:($("ixf-titulo").value || "").trim(), momento:$("ixf-momento").value};
  ["forma", "centro", "items", "items2", "col1", "col2", "lugar", "personas", "dice1", "dice2", "situacion", "pregunta", "modo", "titulo2", "sub", "fuente", "estilo", "formulas", "palabras"].forEach(k => { const x = v(k); if (x !== undefined) S[k] = x; });
  if (S.tipo === "ilustracion"){ const o = [...document.querySelectorAll("#imgx [data-ixobj]:checked")].map(e => e.dataset.ixobj); S.objetos = o.slice(0, 3); S.sol = ch("sol"); S.nubes = ch("nubes"); }
  return S;
}
function ixPreviaV96(){
  const S = ixDesdeForm(); IX.spec = S;
  const box = $("ixf-prev"), msg = $("ixf-msg"); if (!box) return null;
  try {
    const R = ixArmar(S); box.innerHTML = R.svg; box.setAttribute("aria-label", "Vista previa: " + (S.titulo || ixTipoNombre(S.tipo)));
    msg.textContent = S.tipo === "ilustracion" && (S.objetos || []).length >= 3 && document.querySelectorAll("#imgx [data-ixobj]:checked").length > 3 ? "Se dibujan hasta 3 objetos." : "";
    msg.classList.remove("cgx-err"); return R;
  } catch (e) { box.innerHTML = ""; msg.textContent = e.message || "No se pudo armar."; msg.classList.add("cgx-err"); return null; }
}
const ixTipoNombre = t => (TIPOS_IMG.find(x => x[0] === t) || ["", "Imagen"])[1];
function ixRenderV93(){
  const S = IX.spec, P = $("ixf-panel"); if (!P) return;
  const momOpts = MOMENTOS.map(([v]) => `<option value="${v}"${(S.momento || "desarrollo") === v ? " selected" : ""}>${esc(momLabel(v))}</option>`).join("");
  P.innerHTML = `<div class="cgx-grid"><div class="cgx-form">
      ${ixCampo("tipo", "Tipo de imagen", `<select id="ixf-tipo">${TIPOS_IMG.map(([v, l]) => `<option value="${v}"${S.tipo === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`)}
      ${ixCampo("titulo", "Epígrafe (sale debajo, como «Figura N.»)", ixIn("titulo", S.titulo))}
      ${ixCampo("momento", "Dónde va en la clase", `<select id="ixf-momento">${momOpts}</select>`)}
      <div id="ixf-campos">${ixCampos(S)}</div>
    </div><div class="cgx-vista"><p class="cgx-vt">Vista previa</p><div class="cgx-prev ix-prev" id="ixf-prev" role="img" aria-label="Vista previa"></div><p class="cgx-msg" id="ixf-msg" role="status" aria-live="polite"></p></div></div>
    <div class="lib-foot cgx-foot"><button type="button" class="btn btn-primary" data-ix="guardar">${IX.editId ? "Guardar cambios" : "Agregar a la planificación"}</button><button type="button" class="btn" data-ix="cerrar">Cancelar</button></div>`;
  ixPrevia();
}
function abrirImagenLapacho(tipo, id){
  let D = $("imgx");
  if (!D){
    document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="imgx" aria-labelledby="imgx-t"><div class="lib-in"><div class="lib-head"><h2 id="imgx-t">Armar la imagen</h2><button type="button" class="linkbtn" data-ix="cerrar">Cerrar</button></div><p class="hint">Se dibuja al instante con los datos de tu planificación, sin conexión y sin IA. Cambiá lo que quieras: la vista previa se actualiza sola.</p><div id="ixf-panel"></div></div></dialog>`);
    D = $("imgx"); let tm = 0;
    D.addEventListener("input", e => { if (["ixf-tipo", "ixf-forma", "ixf-modo"].includes(e.target.id)) return; clearTimeout(tm); tm = setTimeout(ixPrevia, 150); });
    D.addEventListener("change", e => {
      const k = e.target.id;
      if (k === "ixf-tipo"){ const t = e.target.value, cur = ixDesdeForm(); IX.spec = {...ixDefecto(t), momento:cur.momento}; ixRender(); return; }
      if (k === "ixf-forma" || k === "ixf-modo"){ IX.spec = ixDesdeForm(); const c = $("ixf-campos"); if (c) c.innerHTML = ixCampos(IX.spec); ixPrevia(); return; }
      if (e.target.dataset && e.target.dataset.ixobj){ const marc = [...D.querySelectorAll("[data-ixobj]:checked")]; if (marc.length > 3){ e.target.checked = false; toast("Se pueden dibujar hasta 3 objetos."); } }
      ixPrevia();
    });
    D.addEventListener("click", e => {
      if (e.target.closest('[data-ix="cerrar"]')){ cerrarDialogo("imgx"); return; }
      if (e.target.closest('[data-ix="guardar"]')) ixGuardar();
    });
  }
  const img = id ? state.images.find(x => x.id === id) : null;
  IX.editId = img && img.spec ? img.id : "";
  IX.spec = img && img.spec ? igSpec(img) : ixDefecto(tipo || val("img-tipo") || "esquema");
  $("imgx-t").textContent = IX.editId ? "Editar la imagen" : "Armar la imagen";
  ixRender();
  abrirDialogo("imgx");
}
function ixGuardarV92(){
  const R = ixPrevia(); if (!R){ toast("Revisá los datos: falta algo para armar la imagen."); return; }
  const S = IX.spec;
  const img = {id:IX.editId || newId(), kind:"dibujo", src:svgSrc(R.svg), w:R.w, h:R.h, caption:S.titulo || ixTipoNombre(S.tipo), momento:S.momento || "desarrollo", spec:JSON.parse(JSON.stringify(S))};
  if (IX.editId){ replaceImage(IX.editId, img); const nu = state.images.find(x => x.id === IX.editId); if (nu){ nu.momento = img.momento; nu.caption = img.caption; imagesChanged(); } }
  else addImage(img);
  cerrarDialogo("imgx");
  toast(IX.editId ? "Cambios guardados." : `${ixTipoNombre(S.tipo)} agregada a la planificación.`);
}

/* ---------- Enganches con la sección «Imágenes» ---------- */
function kindLabel(img){ if (img && img.web) return `Imagen de internet (${img.web.licencia})`; return img && img.kind === "dibujo" && img.spec ? ixTipoNombre(img.spec.tipo) : kindLabelV91(img); }
function updateImgHint(){
  updateImgHintV91();
  const h = $("img-hint"); if (h) h.textContent = caps.sample ? "La dibuja con el tema, el año y lo que escribas. Usa tu cuota de Claude; revisala antes de llevarla al curso." : "";
}
function init105(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      const ed = t.closest("[data-ixedit]"); if (ed) abrirImagenLapacho("", ed.dataset.ixedit);
    });
    updateImgHint(); renderGallery();
  } catch (e) { registrarError("init105", e, "aviso"); }
}
CT_RUTAS.push({id:"imagenes", t:"Armar una imagen", d:"Esquema, ilustración, mapa conceptual, línea de tiempo, infografía o lámina, sin conexión.", a:() => abrirImagenLapacho(), p:[[/infografia|lamina|linea de tiempo|mapa conceptual|esquema|diagrama|ilustracion|vineta|secuencia de pasos|imagen para (la|mi) clase/, 6]]});

/* ============================================================
   Versión 93: imágenes a medida de cada situación
   - 20 escenas dibujadas para los temas más comunes (tiro vertical, caída libre, MRU, fuerzas, plano
     inclinado, hamaca, sube y baja, circuito, calor, cambios de estado, trueno, sombras, flotación,
     montaña rusa, fotosíntesis, ciclo del agua, cadena alimentaria, mezclas, escalera y empanadas),
     con flechas y rótulos que explican el fenómeno. En el inicio salen sin rótulos, para no dar la respuesta.
   - Contenido por tema para los seis tipos: diálogo, situación y pregunta; esquema; mapa con conectores;
     pasos; infografía (con números enteros) e ideas y palabras clave para la lámina.
   - En el editor: el tipo que conviene según el momento de la clase, con un botón para usarlo.
   - Texto alternativo descriptivo (Word, PDF, vista) para lectores de pantalla.
   - Las cajas achican la letra antes de cortar el texto.
   ============================================================ */
const IX_NOTA = "#b83c74";
const ixRot = (x, y, t, o) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}"${o && o.a ? ` text-anchor="${o.a}"` : ""} font-size="${(o && o.fs) || 16}" font-weight="${o && o.n ? 400 : 700}" fill="${(o && o.c) || IX_TINTA}" stroke="#ffffff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${ixE(t)}</text>`;
const ixNota = (x1, y1, x2, y2, t, lx, ly, a) => ixFlecha(x1, y1, x2, y2, IX_NOTA) + (t ? ixRot(lx ?? x2 + 8, ly ?? y2 + 5, t, {a:a || "start", c:IX_NOTA}) : "");
const ixFant = (svg, op) => `<g opacity="${op || 0.38}">${svg}</g>`;
const ixEsc = (x, y, s, svg) => `<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${svg}</g>`;
/* Persona con poses: normal, arriba (brazo levantado), empuja, señala. mira: 1 derecha, −1 izquierda */
function ixPersona2V93(x, y, k, mira, pose, s){
  const piel = IX_PIEL[k % 3], ropa = IX_BORDES[(k * 3 + 1) % 8], pelo = ["#3b2a20", "#1d1d1d", "#7a4b2a"][k % 3];
  const brazo = {normal:"M22 -126 q26 18 34 44", arriba:"M20 -128 q8 -40 10 -78", empuja:"M20 -122 q30 4 52 4", senala:"M20 -124 q36 -12 62 -30"}[pose || "normal"];
  const atras = pose === "empuja" ? "M-18 -122 q36 14 70 6" : "M-22 -126 q-14 26 -10 52";
  return `<g transform="translate(${x} ${y}) scale(${(mira < 0 ? -1 : 1) * (s || 1)} ${s || 1})">
    <path d="M-9 -2 l-6 -62 M9 -2 l6 -62" stroke="#34495e" stroke-width="12" stroke-linecap="round"/>
    <path d="${atras}" fill="none" stroke="${piel}" stroke-width="10" stroke-linecap="round"/>
    <rect x="-26" y="-140" width="52" height="82" rx="20" fill="${ropa}"/>
    <path d="${brazo}" fill="none" stroke="${piel}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="0" cy="-166" r="25" fill="${piel}"/><path d="M-25 -170 a25 25 0 0 1 50 0 q-6 -12 -25 -12 q-19 0 -25 12z" fill="${pelo}"/>
    <circle cx="9" cy="-166" r="2.6" fill="#1d1d1d"/><path d="M4 -155 q6 4 12 0" fill="none" stroke="#1d1d1d" stroke-width="2" stroke-linecap="round"/></g>`;
}
const ixPelota = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 15}" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2.2"/><path d="M${x} ${y - (r || 15) * 0.45} l${(r || 15) * 0.4} ${(r || 15) * 0.3} -${(r || 15) * 0.15} ${(r || 15) * 0.45} h-${(r || 15) * 0.5} l-${(r || 15) * 0.15} -${(r || 15) * 0.45}z" fill="${IX_TINTA}"/>`;
const G0 = 360;

/* ---------- Escenas ---------- */
const IX_ESCENAS = {
  tiro:{t:"Tiro vertical: una pelota lanzada hacia arriba", lugar:"afuera", hablan:[300, 620], dib:N => {
    let o = ixPersona2(300, G0, 0, 1, "arriba") + ixPersona2(620, G0, 1, -1);
    o += `<path d="M330 150 V70" stroke="${IX_SUAVE}" stroke-width="2" stroke-dasharray="6 6"/>` + ixFant(ixPelota(330, 118)) + ixPelota(330, 60);
    if (N) o += ixNota(380, 160, 380, 92, "v", 388, 132) + ixNota(420, 110, 420, 82, "v más chica", 428, 100) + ixRot(356, 48, "Altura máxima: v = 0", {fs:15}) + ixNota(290, 64, 290, 110, "g", 270, 96, "end");
    return o; }},
  caida:{t:"Caída libre desde un balcón", lugar:"afuera", hablan:[630], dib:N => {
    let o = `<rect x="60" y="40" width="170" height="320" fill="#e9dcc9" stroke="#b9a58a" stroke-width="2"/>`;
    for (let f = 0; f < 4; f++) for (let c = 0; c < 2; c++) o += `<rect x="${84 + c * 76}" y="${62 + f * 72}" width="46" height="40" fill="#dcecfb" stroke="#b9a58a" stroke-width="2"/>`;
    o += `<rect x="200" y="150" width="70" height="8" fill="#8a5a2b"/>` + ixPersona2(235, 150, 2, 1, "senala", 0.55);
    const ys = [168, 196, 246, 322];
    ys.forEach((y, i) => { o += i < 3 ? ixFant(ixPelota(300, y, 13)) : ixPelota(300, y, 13); });
    o += ixPersona2(630, G0, 0, -1);
    if (N){ o += ixNota(330, 168, 330, 184, "", 0, 0) + ixNota(330, 196, 330, 222, "", 0, 0) + ixNota(330, 246, 330, 290, "", 0, 0) + ixNota(330, 300, 330, 356, "v cada vez mayor", 340, 330); o += ixRot(352, 120, "En tiempos iguales, recorre cada vez más", {fs:14, n:1}); }
    return o; }},
  mru:{t:"Un auto a velocidad constante", lugar:"afuera", hablan:[720], dib:N => {
    let o = `<rect x="0" y="300" width="800" height="52" fill="#9aa5a0"/><path d="M0 326 H800" stroke="#ffffff" stroke-width="3" stroke-dasharray="22 16"/>`;
    [100, 250, 400, 550].forEach((x, i) => { o += `<path d="M${x} 300 v-34" stroke="${IX_TINTA}" stroke-width="3"/><rect x="${x - 26}" y="250" width="52" height="20" rx="3" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="1.5"/><text x="${x}" y="265" text-anchor="middle" font-size="13" font-weight="700" fill="${IX_TINTA}">${i * 30} m</text>`; });
    o += ixFant(ixEsc(100, 346, 0.8, IX_OBJ.auto(100, 346)), 0.3) + ixFant(ixEsc(250, 346, 0.8, IX_OBJ.auto(250, 346)), 0.3) + ixEsc(400, 346, 0.8, IX_OBJ.auto(400, 346));
    o += ixPersona2(720, G0, 1, -1);
    if (N){ ["0 s", "2 s", "4 s"].forEach((t, i) => { o += ixRot(100 + i * 150, 226, "t = " + t, {a:"middle", fs:14}); }); o += ixNota(440, 200, 540, 200, "v constante", 440, 190); o += ixRot(400, 140, "Distancias iguales en tiempos iguales", {a:"middle", fs:15, n:1}); }
    return o; }},
  fuerzas:{t:"Empujar una caja por el piso", lugar:"aula", pizarron:false, hablan:[250, 680], dib:N => {
    let o = ixPersona2(250, G0, 0, 1, "empuja") + `<rect x="325" y="250" width="140" height="110" fill="#e9c9a0" stroke="#8a5a2b" stroke-width="2.5"/><path d="M325 282 h140" stroke="#8a5a2b" stroke-width="2"/>` + ixPersona2(680, G0, 1, -1);
    if (N) o += ixNota(395, 300, 520, 300, "F aplicada", 470, 290) + ixNota(395, 354, 300, 354, "", 0, 0) + ixRot(290, 384, "rozamiento", {a:"middle", fs:14, c:IX_NOTA}) + ixNota(395, 250, 395, 190, "N", 404, 210) + ixNota(420, 300, 420, 420 - 60, "", 0, 0) + ixRot(430, 352, "P", {c:IX_NOTA});
    return o; }},
  plano:{t:"Una caja sobre una rampa", lugar:"afuera", hablan:[710], dib:N => {
    const a = Math.atan2(180, 450), u = [Math.cos(a), -Math.sin(a)], n = [-Math.sin(a), -Math.cos(a)], c0 = [150 + 450 * 0.5, 360 - 180 * 0.5], c = [c0[0] + n[0] * 32, c0[1] + n[1] * 32];
    let o = `<path d="M150 360 L600 360 L600 180 Z" fill="#d9cbb4" stroke="#8a5a2b" stroke-width="2.5"/>`;
    o += `<g transform="translate(${c0[0].toFixed(1)} ${c0[1].toFixed(1)}) rotate(${(-a * 180 / Math.PI).toFixed(2)})"><rect x="-44" y="-64" width="88" height="64" fill="#e9c9a0" stroke="#8a5a2b" stroke-width="2.5"/></g>`;
    o += ixPersona2(710, G0, 2, -1);
    if (N){ o += ixNota(c[0], c[1], c[0], c[1] + 95, "P", c[0] + 8, c[1] + 90) + ixNota(c[0], c[1], c[0] + n[0] * 90, c[1] + n[1] * 90, "N", c[0] + n[0] * 90 - 8, c[1] + n[1] * 90 - 6, "end") + ixNota(c[0], c[1], c[0] + u[0] * 90, c[1] + u[1] * 90, "rozamiento", c[0] + u[0] * 90 + 8, c[1] + u[1] * 90);
      o += `<path d="M215 360 A65 65 0 0 0 210 336" fill="none" stroke="${IX_TINTA}" stroke-width="2"/>` + ixRot(226, 352, "α", {fs:16}); }
    return o; }},
  hamaca:{t:"Una hamaca en la plaza (péndulo)", lugar:"afuera", hablan:[130, 680], dib:N => {
    let o = `<path d="M290 360 L330 70 L370 360 M430 360 L470 70 L510 360 M320 76 H480" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round" fill="none"/>`;
    const P = [400, 80], L = 210, ang = [-32, 0, 32];
    ang.forEach((g, i) => { const r = g * Math.PI / 180, x = P[0] + L * Math.sin(r), y = P[1] + L * Math.cos(r), sw = `<path d="M${P[0] - 16} ${P[1]} L${(x - 16).toFixed(1)} ${y.toFixed(1)} M${P[0] + 16} ${P[1]} L${(x + 16).toFixed(1)} ${y.toFixed(1)}" stroke="${IX_SUAVE}" stroke-width="2.5"/><rect x="${(x - 26).toFixed(1)}" y="${y.toFixed(1)}" width="52" height="10" rx="3" fill="${IX_BORDES[0]}"/>`; o += i === 2 ? sw : ixFant(sw, 0.3); });
    o += `<path d="M${(P[0] + L * Math.sin(-0.56)).toFixed(1)} ${(P[1] + L * Math.cos(-0.56) + 18).toFixed(1)} A${L} ${L} 0 0 0 ${(P[0] + L * Math.sin(0.56)).toFixed(1)} ${(P[1] + L * Math.cos(0.56) + 18).toFixed(1)}" fill="none" stroke="${IX_SUAVE}" stroke-width="2" stroke-dasharray="6 6"/>`;
    o += ixPersona2(130, G0, 0, 1) + ixPersona2(680, G0, 1, -1);
    if (N) o += ixRot(408, 190, "L (largo de las cadenas)", {fs:14}) + ixRot(400, 336, "Una ida y vuelta = un período", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  subeybaja:{t:"Un sube y baja (palanca)", lugar:"afuera", hablan:[215, 585], dib:N => {
    let o = `<path d="M400 300 L370 360 H430 Z" fill="#8a5a2b"/><rect x="160" y="292" width="480" height="12" rx="4" fill="${IX_BORDES[3]}"/>`;
    o += ixPersona2(215, 292, 0, 1, "normal", 0.62) + ixPersona2(585, 292, 1, -1, "normal", 0.62);
    if (N) o += `<path d="M215 322 H395 M405 322 H585" stroke="${IX_NOTA}" stroke-width="2"/><path d="M215 314 v16 M395 314 v16 M405 314 v16 M585 314 v16" stroke="${IX_NOTA}" stroke-width="2"/>` + ixRot(305, 344, "d₁", {a:"middle", c:IX_NOTA}) + ixRot(495, 344, "d₂", {a:"middle", c:IX_NOTA}) + ixRot(400, 386, "punto de apoyo", {a:"middle", fs:14});
    return o; }},
  circuito:{t:"Un circuito con pila, interruptor y lámpara", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = `<rect x="150" y="300" width="500" height="12" fill="#8a5a2b"/><path d="M175 312 v48 M625 312 v48" stroke="#8a5a2b" stroke-width="10"/>`;
    o += ixEsc(260, 300, 0.85, IX_OBJ.pila(260, 300)) + ixEsc(530, 300, 0.7, IX_OBJ.foco(530, 300));
    o += `<path d="M260 210 V140 H372 M418 140 H530 V206 M530 300 V292 H262 V300" fill="none" stroke="${IX_TINTA}" stroke-width="3.5"/><circle cx="372" cy="140" r="5" fill="${IX_TINTA}"/><circle cx="418" cy="140" r="5" fill="${IX_TINTA}"/><path d="M372 140 L414 134" stroke="${IX_TINTA}" stroke-width="4" stroke-linecap="round"/>`;
    o += ixPersona2(90, G0, 2, 1, "senala") + ixPersona2(720, G0, 0, -1);
    if (N) o += ixNota(290, 124, 350, 124, "I", 300, 116) + ixNota(440, 124, 500, 124, "", 0, 0) + ixRot(395, 112, "interruptor cerrado", {a:"middle", fs:14}) + ixRot(260, 330, "pila", {a:"middle", fs:14}) + ixRot(530, 330, "lámpara", {a:"middle", fs:14});
    return o; }},
  calor:{t:"Calentar agua en la cocina", lugar:"aula", pizarron:false, hablan:[120, 690], dib:N => {
    let o = `<rect x="290" y="300" width="220" height="60" fill="#d9dfdc" stroke="${IX_TINTA}" stroke-width="2"/><rect x="310" y="316" width="40" height="22" rx="4" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="1.5"/>`;
    o += `<path d="M350 300 q8 -16 0 -26 q14 10 10 26 M400 300 q10 -20 0 -32 q16 12 12 32 M450 300 q8 -16 0 -26 q14 10 10 26" fill="#f47230"/>`;
    o += `<path d="M320 270 h160 v-80 q0 -8 -8 -8 h-144 q-8 0 -8 8z" fill="#9aa5a0" stroke="${IX_TINTA}" stroke-width="2.5"/><rect x="326" y="200" width="148" height="64" fill="#9ed0ee"/><path d="M300 190 h20 M480 190 h20" stroke="${IX_TINTA}" stroke-width="5" stroke-linecap="round"/>`;
    o += `<g transform="rotate(-18 440 220)"><rect x="434" y="128" width="12" height="110" rx="6" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><rect x="437" y="170" width="6" height="64" fill="${IX_BORDES[7]}"/></g>`;
    o += `<path d="M360 180 q-8 -14 0 -26 q8 -12 0 -24 M400 176 q-8 -14 0 -26 q8 -12 0 -24" fill="none" stroke="#9fb0a8" stroke-width="3"/>`;
    o += ixPersona2(120, G0, 1, 1, "senala") + ixPersona2(690, G0, 0, -1);
    if (N) o += ixNota(560, 300, 500, 250, "calor", 566, 306) + ixRot(400, 110, "La temperatura del agua sube", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  estados:{t:"Un cubito de hielo que se derrite al sol", lugar:"afuera", hablan:[110, 690], dib:N => {
    let o = `<rect x="230" y="300" width="340" height="12" fill="#8a5a2b"/>` + IX_OBJ.vaso(300, 300);
    o += `<path d="M470 200 h60 l-8 100 h-44z" fill="#e6f4fb" stroke="${IX_TINTA}" stroke-width="2.5"/><path d="M474 236 h52 l-5 64 h-42z" fill="#9ed0ee"/>`;
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(690, G0, 2, -1);
    if (N) o += ixNota(350, 250, 450, 250, "fusión", 372, 238) + ixRot(300, 330, "sólido + líquido", {a:"middle", fs:14}) + ixRot(500, 330, "líquido", {a:"middle", fs:14}) + ixRot(400, 140, "El hielo recibe calor del ambiente", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  trueno:{t:"Una tormenta: primero el relámpago, después el trueno", lugar:"afuera", sol:false, hablan:[650], dib:N => {
    let o = `<rect width="800" height="360" fill="#c9d3dc"/>` + IX_OBJ.nube(220, 120) + `<path d="M240 140 l-34 70 h26 l-22 70 l60 -92 h-28 l26 -48z" fill="#f2a600" stroke="#c78a00" stroke-width="1.5"/>`;
    o += ixPersona2(650, G0, 1, -1, "senala");
    if (N) o += `<path d="M300 150 L610 180" stroke="#f2a600" stroke-width="3" stroke-dasharray="10 6"/>` + ixRot(450, 150, "la luz llega casi al instante", {a:"middle", fs:14}) + `<path d="M300 220 q80 -16 160 0 t150 0" fill="none" stroke="${IX_NOTA}" stroke-width="3"/>` + ixRot(450, 254, "el sonido: unos 340 metros por segundo", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  sombra:{t:"Sombras al sol de la tarde", lugar:"afuera", sol:false, hablan:[90], dib:N => {
    let o = IX_OBJ.sol(150, 70) + `<path d="M330 360 v-100" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M330 360 L480 360 L480 366 L330 366z" fill="#5b6762" opacity="0.6"/>` + IX_OBJ.arbol(560, 360) + `<path d="M560 360 L760 360 L760 368 L560 368z" fill="#5b6762" opacity="0.6"/>`;
    o += ixPersona2(90, G0, 0, 1, "senala");
    if (N) o += `<path d="M150 70 L480 360" stroke="#f2a600" stroke-width="2" stroke-dasharray="8 6"/>` + ixRot(342, 300, "varilla: 2 m", {fs:14}) + ixRot(405, 388, "sombra: 3 m", {a:"middle", fs:14}) + ixRot(660, 388, "sombra: 12 m", {a:"middle", fs:14}) + ixRot(620, 150, "árbol: ¿?", {fs:14, c:IX_NOTA});
    return o; }},
  flotacion:{t:"Un barquito que flota y una piedra que se hunde", lugar:"afuera", hablan:[100, 710], dib:N => {
    let o = `<rect x="200" y="190" width="400" height="170" fill="#9ed0ee" stroke="#5b6762" stroke-width="3"/><path d="M200 190 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#257de0" stroke-width="2"/>`;
    o += `<path d="M262 190 h96 l-14 24 h-68z" fill="#c78a50" stroke="#8a5a2b" stroke-width="2"/><path d="M310 190 v-44 l26 30 z" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="1.5"/><path d="M470 352 q-18 -2 -16 -18 q4 -14 22 -12 q18 4 14 20 q-4 12 -20 10z" fill="#7d7d7d"/>`;
    o += ixPersona2(100, G0, 2, 1, "senala") + ixPersona2(710, G0, 0, -1);
    if (N) o += ixNota(300, 230, 300, 280, "P", 308, 274) + ixNota(320, 230, 320, 180, "E", 328, 176) + ixNota(474, 338, 474, 300, "E", 482, 304) + ixNota(474, 338, 474, 410 - 30, "", 0, 0) + ixRot(482, 376, "P mayor que E", {fs:14, c:IX_NOTA}) + ixRot(372, 176, "E = P: flota", {fs:14, c:IX_NOTA});
    return o; }},
  montana:{t:"Una montaña rusa: energía potencial y cinética", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M40 110 C200 110 230 330 340 330 C450 330 470 170 560 170 C650 170 680 300 780 300" fill="none" stroke="#8a5a2b" stroke-width="6"/>`;
    [[110, 330], [250, 330], [450, 330], [610, 330]].forEach(([x]) => { o += `<path d="M${x} 360 V${x < 200 ? 120 : x < 300 ? 250 : x < 500 ? 230 : 190}" stroke="#b9a58a" stroke-width="5"/>`; });
    const car = (x, y, op) => { const s = `<rect x="${x - 24}" y="${y - 30}" width="48" height="24" rx="6" fill="${IX_BORDES[7]}"/><circle cx="${x - 13}" cy="${y - 4}" r="6" fill="#2b2b2b"/><circle cx="${x + 13}" cy="${y - 4}" r="6" fill="#2b2b2b"/>`; return op ? ixFant(s, op) : s; };
    o += car(80, 110) + car(340, 330, 0.4) + car(560, 170, 0.4);
    if (N) o += ixRot(80, 60, "Ep máxima, v = 0", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(340, 290, "Ec máxima", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(560, 130, "Ep y Ec", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 40, "Sin rozamiento, Ep + Ec se mantiene", {a:"middle", fs:15});
    return o; }},
  fotosintesis:{t:"Una planta al sol: fotosíntesis", lugar:"afuera", sol:false, hablan:[90], dib:N => {
    let o = IX_OBJ.sol(690, 70) + `<path d="M400 360 v-150" stroke="${IX_BORDES[5]}" stroke-width="7"/><path d="M400 260 q-80 -10 -96 -64 q74 4 96 64z M400 230 q80 -16 92 -70 q-72 6 -92 70z M400 214 q-20 -50 0 -90 q20 40 0 90z" fill="${IX_BORDES[5]}"/><path d="M400 360 q-24 20 -48 22 M400 360 q4 26 -6 40 M400 360 q26 18 50 16" stroke="#8a5a2b" stroke-width="3" fill="none"/>`;
    o += ixPersona2(90, G0, 1, 1, "senala");
    if (N) o += `<path d="M650 100 L470 190" stroke="#f2a600" stroke-width="3" stroke-dasharray="10 6"/>` + ixRot(590, 160, "luz", {fs:15}) + ixNota(210, 190, 300, 210, "CO₂ del aire", 210, 178, "start") + ixNota(440, 140, 515, 72, "O₂ sale al aire", 522, 72) + ixNota(400, 352, 400, 290, "agua", 410, 330) + ixRot(400, 110, "Fabrica glucosa (su alimento)", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  aguaciclo:{t:"El ciclo del agua cerca del Aconquija", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = IX_OBJ.sol(720, 64) + IX_OBJ.montana(560, 360) + `<rect x="30" y="318" width="260" height="42" fill="#9ed0ee"/><path d="M520 300 q-80 20 -120 30 q-60 14 -110 14" fill="none" stroke="#257de0" stroke-width="6"/>` + IX_OBJ.nube(190, 110) + IX_OBJ.nube(470, 90);
    if (N) o += ixNota(120, 310, 120, 170, "evaporación", 130, 240) + ixRot(330, 60, "condensación", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(530, 150, "precipitación", {fs:14, c:IX_NOTA}) + ixRot(380, 322, "escurrimiento", {a:"middle", fs:14, c:IX_NOTA}) + ixNota(250, 90, 410, 80, "", 0, 0);
    return o; }},
  cadena:{t:"Una cadena alimentaria", lugar:"afuera", hablan:[], dib:N => {
    let o = "";
    for (let i = 0; i < 9; i++) o += `<path d="M${110 + i * 10} 360 q4 -30 ${i % 2 ? 10 : -8} -46" stroke="${IX_BORDES[5]}" stroke-width="4" fill="none"/>`;
    o += `<ellipse cx="330" cy="330" rx="40" ry="26" fill="#b9b2a6"/><circle cx="366" cy="306" r="19" fill="#b9b2a6"/><ellipse cx="360" cy="276" rx="6" ry="18" fill="#b9b2a6"/><ellipse cx="374" cy="278" rx="6" ry="18" fill="#b9b2a6"/><circle cx="372" cy="304" r="2.5" fill="#1d1d1d"/><circle cx="290" cy="322" r="9" fill="#ffffff"/>`;
    o += `<ellipse cx="530" cy="326" rx="52" ry="24" fill="#e07b39"/><path d="M478 322 q-46 -6 -56 -30 q30 2 58 18z" fill="#e07b39"/><path d="M576 316 l34 -10 l-8 22 z" fill="#e07b39"/><path d="M584 310 l4 -18 l10 14z M596 306 l8 -16 l6 16z" fill="#c45f1f"/><circle cx="596" cy="314" r="2.5" fill="#1d1d1d"/><path d="M500 346 v14 M520 348 v12 M545 348 v12 M565 346 v14" stroke="#c45f1f" stroke-width="5"/>`;
    o += `<ellipse cx="660" cy="110" rx="26" ry="14" fill="#7a4b2a"/><path d="M640 106 q-50 -40 -90 -20 q40 4 60 30z M680 106 q50 -40 90 -20 q-40 4 -60 30z" fill="#7a4b2a"/><circle cx="684" cy="104" r="9" fill="#ffffff"/><path d="M690 104 l10 4 -10 2z" fill="#f2a600"/>`;
    if (N) o += ixNota(170, 300, 280, 310, "", 0, 0) + ixNota(380, 290, 470, 300, "", 0, 0) + ixNota(560, 290, 640, 136, "", 0, 0) + ixRot(140, 386, "pasto (productor)", {a:"middle", fs:14}) + ixRot(330, 386, "conejo", {a:"middle", fs:14}) + ixRot(530, 386, "zorro", {a:"middle", fs:14}) + ixRot(660, 160, "águila", {a:"middle", fs:14}) + ixRot(400, 230, "La flecha va del que es comido al que come", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  mezclas:{t:"Tres mezclas en el laboratorio", lugar:"aula", pizarron:false, hablan:[90, 720], dib:N => {
    let o = `<rect x="180" y="300" width="440" height="12" fill="#8a5a2b"/>`;
    const vaso = (x, capas) => { let s = `<path d="M${x - 40} 180 h80 l-8 120 h-64z" fill="#f4fbff" stroke="${IX_TINTA}" stroke-width="2.5"/>`; let y = 300; capas.forEach(([h, col]) => { s += `<path d="M${x - 36 + (300 - y) * 0.06} ${y - h} h${72 - (300 - y + h) * 0.12} l-${h * 0.06} ${h} h-${72 - (300 - y) * 0.12 - h * 0.12}z" fill="${col}"/>`; y -= h; }); return s; };
    o += vaso(270, [[60, "#9ed0ee"], [30, "#f2d36b"]]) + vaso(400, [[22, "#d9b77c"], [66, "#9ed0ee"]]) + vaso(530, [[88, "#bfe3f5"]]);
    o += ixPersona2(90, G0, 0, 1, "senala") + ixPersona2(720, G0, 1, -1);
    if (N) o += ixRot(270, 336, "agua y aceite", {a:"middle", fs:14}) + ixRot(400, 336, "agua y arena", {a:"middle", fs:14}) + ixRot(530, 336, "agua con sal", {a:"middle", fs:14}) + ixRot(270, 164, "2 fases", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(400, 164, "2 fases", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(530, 164, "1 fase", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  escalera:{t:"Una escalera apoyada en la pared", lugar:"afuera", hablan:[120], dib:N => {
    let o = `<rect x="520" y="60" width="90" height="300" fill="#d98c6c" stroke="#a2593d" stroke-width="2"/><rect x="540" y="120" width="50" height="40" fill="#dcecfb" stroke="#a2593d" stroke-width="2"/>`;
    o += `<path d="M370 360 L520 160 M392 360 L536 168" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`;
    for (let i = 1; i < 8; i++){ const t = i / 8; o += `<path d="M${(370 + 150 * t).toFixed(1)} ${(360 - 200 * t).toFixed(1)} L${(392 + 144 * t).toFixed(1)} ${(360 - 192 * t).toFixed(1)}" stroke="#8a5a2b" stroke-width="4"/>`; }
    o += ixPersona2(120, G0, 2, 1, "senala");
    if (N) o += `<path d="M370 380 H520 M370 372 v16 M520 372 v16" stroke="${IX_NOTA}" stroke-width="2"/>` + ixRot(445, 376, "3 m", {a:"middle", c:IX_NOTA}) + `<path d="M630 160 V360 M622 160 h16 M622 360 h16" stroke="${IX_NOTA}" stroke-width="2"/>` + ixRot(640, 266, "4 m", {c:IX_NOTA}) + ixRot(420, 250, "¿largo?", {a:"end", c:IX_NOTA});
    return o; }},
  empanadas:{t:"Un puesto de empanadas", lugar:"afuera", hablan:[150, 650], dib:N => {
    let o = `<rect x="300" y="270" width="200" height="90" fill="#f4e3c8" stroke="#8a5a2b" stroke-width="2.5"/><rect x="290" y="262" width="220" height="12" fill="#8a5a2b"/><path d="M300 262 V150 M500 262 V150" stroke="#8a5a2b" stroke-width="6"/><path d="M290 150 h220 l-14 -34 h-192z" fill="${IX_BORDES[7]}"/>`;
    o += `<rect x="336" y="170" width="128" height="52" rx="6" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><text x="400" y="192" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">EMPANADAS</text><text x="400" y="213" text-anchor="middle" font-size="15" fill="${IX_TINTA}">3 por $1.800</text>`;
    for (let i = 0; i < 4; i++) o += `<path d="M${330 + i * 40} 258 a16 12 0 0 1 32 0z" fill="#e0b46c" stroke="#b9853f" stroke-width="1.5"/>`;
    o += ixPersona2(150, G0, 0, 1, "senala") + ixPersona2(650, G0, 1, -1);
    if (N) o += ixRot(400, 100, "¿Cuánto cuestan 12 empanadas?", {a:"middle", fs:15, c:IX_NOTA});
    return o; }}
};
const IX_ESC_NOM = Object.fromEntries(Object.entries(IX_ESCENAS).map(([k, v]) => [k, v.t]));

/* ---------- Contenido por tema para los seis tipos ---------- */
const IX_TEMAS = [
  {k:/tiro vertical|lanzamiento vertical/, e:"tiro", d1:"Tiré la pelota para arriba y volvió a mis manos.", d2:"¿Por qué no sigue subiendo?", sit:"En el recreo, una estudiante lanza una pelota hacia arriba. La pelota sube, se frena y vuelve a caer.", q:"¿Qué le pasa a la velocidad de la pelota mientras sube y mientras baja?",
    esq:{forma:"proceso", items:"Sale de la mano con velocidad hacia arriba\nLa gravedad la frena\nEn la altura máxima, v = 0\nCae cada vez más rápido\nVuelve a la mano"}, mapa:"Tiro vertical | es un | Movimiento con aceleración\nTiro vertical | tiene | Subida\nTiro vertical | tiene | Bajada\nSubida | la velocidad | Disminuye\nBajada | la velocidad | Aumenta\nMovimiento con aceleración | causado por | Gravedad",
    pasos:"Lanzar hacia arriba\nSubida: se frena\nAltura máxima: se detiene un instante\nBajada: se acelera\nLlega con la misma rapidez", info:"10 | m/s² | Es la gravedad que usamos en los ejercicios.\n0 | m/s | Es la velocidad en la altura máxima.\n2 | tramos | Subida y bajada tardan lo mismo si no hay aire.", ideas:"La gravedad frena la subida y acelera la bajada\nEn la altura máxima la velocidad es cero\nSin aire, subir y bajar tardan lo mismo", pal:"gravedad, velocidad, altura máxima"},
  {k:/caida libre|caida de los cuerpos/, e:"caida", d1:"¿Llega primero la pelota o la hoja?", d2:"Depende del aire.", sit:"Desde un balcón se deja caer una pelota. Abajo, un compañero mira cuánto tarda en llegar.", q:"¿Por qué la pelota recorre cada vez más distancia en el mismo tiempo?",
    esq:{forma:"proceso", items:"Se suelta sin empujar\nLa gravedad la acelera\nCada segundo gana 10 m/s\nLlega al piso con más velocidad"}, mapa:"Caída libre | es un | MRUV\nMRUV | tiene | Aceleración constante\nAceleración constante | vale | 10 m/s²\nCaída libre | no depende de | La masa",
    pasos:"Soltar la pelota\nEmpieza a caer desde el reposo\nSu velocidad aumenta\nLlega al piso", info:"10 | m/s² | Aceleración de la gravedad en los ejercicios.\n20 | m/s | Velocidad después de 2 segundos de caída.\n0 | m/s | Velocidad al soltarla.", ideas:"Todos los cuerpos caen con la misma aceleración si no hay aire\nLa velocidad aumenta 10 m/s por segundo\nLa masa no cambia el tiempo de caída", pal:"gravedad, aceleración, caída libre"},
  {k:/\bmru\b|movimiento rectilineo uniforme|velocidad constante/, e:"mru", d1:"El auto va siempre a la misma velocidad.", d2:"Entonces recorre lo mismo cada 2 segundos.", sit:"Un auto avanza por la avenida Mate de Luna sin acelerar ni frenar. Cada 2 segundos pasa un cartel que marca 30 metros más.", q:"¿Cuál es la velocidad del auto? ¿Dónde va a estar a los 8 segundos?",
    esq:{forma:"proceso", items:"Se mide la distancia\nSe mide el tiempo\nSe divide: v = d/t\nSe usa la velocidad para predecir"}, mapa:"MRU | tiene | Velocidad constante\nVelocidad constante | se calcula con | v = d/t\nMRU | se representa en | Gráfico posición-tiempo\nGráfico posición-tiempo | es una | Recta",
    pasos:"Marcar distancias iguales\nTomar los tiempos\nArmar la tabla\nGraficar\nCalcular la velocidad", info:"15 | m/s | Velocidad del auto del ejemplo.\n30 | m | Lo que recorre cada 2 segundos.\n120 | m | Lo que recorre en 8 segundos.", ideas:"La velocidad no cambia\nRecorre distancias iguales en tiempos iguales\nEl gráfico de posición es una recta", pal:"velocidad, distancia, tiempo"},
  {k:/fuerza|leyes de newton|rozamiento|dinamica/, e:"fuerzas", d1:"Si empujo más fuerte, se mueve más rápido.", d2:"¿Y por qué al soltarla se frena?", sit:"Dos estudiantes corren una caja con libros por el piso del aula para hacer lugar.", q:"¿Qué fuerzas actúan sobre la caja? ¿Por qué se detiene cuando dejan de empujar?",
    esq:{forma:"partes", centro:"Fuerzas sobre la caja", items:"Peso: la Tierra la atrae\nNormal: el piso la sostiene\nAplicada: la empuja la persona\nRozamiento: el piso se opone"}, mapa:"Fuerza | puede | Cambiar el movimiento\nFuerza | se mide en | Newton\nRozamiento | se opone al | Movimiento\nPeso | depende de la | Masa",
    pasos:"Identificar el cuerpo\nMarcar las fuerzas\nDibujar el diagrama de cuerpo libre\nSumar las fuerzas\nPredecir el movimiento", info:"4 | fuerzas | Peso, normal, aplicada y rozamiento.\n1 | N | Fuerza para acelerar 1 kg a 1 m/s².\n0 | N | Fuerza neta si se mueve a velocidad constante.", ideas:"Una fuerza neta cambia el movimiento\nEl rozamiento se opone al movimiento\nF = m·a", pal:"fuerza, rozamiento, newton"},
  {k:/plano inclinado|rampa/, e:"plano", d1:"La caja baja sola por la rampa.", d2:"Si la rampa es más empinada, baja más rápido.", sit:"En la entrada de la escuela hay una rampa. Alguien deja una caja arriba y la caja empieza a bajar.", q:"¿Qué fuerzas actúan sobre la caja? ¿Qué cambia si la rampa es más empinada?",
    esq:{forma:"partes", centro:"Caja en la rampa", items:"Peso: hacia abajo\nNormal: perpendicular a la rampa\nRozamiento: rampa arriba"}, mapa:"Plano inclinado | tiene | Ángulo\nÁngulo | cambia | La aceleración\nPeso | se descompone en | Dos componentes",
    pasos:"Medir el ángulo\nDibujar las fuerzas\nDescomponer el peso\nComparar con el rozamiento", info:"30 | ° | Un ángulo cómodo para los cálculos.\n3 | fuerzas | Peso, normal y rozamiento.\n10 | m/s² | g en los ejercicios.", ideas:"El peso siempre apunta hacia abajo\nLa normal es perpendicular a la rampa\nMás ángulo, más aceleración", pal:"plano inclinado, normal, ángulo"},
  {k:/pendulo|oscilac|periodo/, e:"hamaca", d1:"Si me hamaco más alto, ¿tardo más en ir y volver?", d2:"Probemos con el cronómetro.", sit:"En la plaza, dos chicos se hamacan y cuentan cuánto tardan en ir y volver.", q:"¿De qué depende el tiempo de una ida y vuelta: de la altura, del peso o del largo de las cadenas?",
    esq:{forma:"ciclo", centro:"Una oscilación", items:"Punto más alto (izquierda)\nPasa por abajo\nPunto más alto (derecha)\nVuelve a pasar por abajo"}, mapa:"Péndulo | tiene | Período\nPeríodo | depende del | Largo\nPeríodo | no depende de la | Masa",
    pasos:"Medir el largo\nContar 10 oscilaciones\nDividir el tiempo por 10\nCambiar el largo y repetir", info:"10 | oscilaciones | Se cuentan para medir mejor.\n2 | s | Período aproximado de un péndulo de 1 m.\n4 | veces | Hay que alargarlo para duplicar el período.", ideas:"El período depende del largo\nNo depende de la masa\nMás largo, más lento", pal:"período, oscilación, largo"},
  {k:/palanca|maquinas simples|momento de una fuerza|torque/, e:"subeybaja", d1:"Yo peso más, siempre quedo abajo.", d2:"Correte más cerca del medio.", sit:"Dos amigos de distinto peso juegan en el sube y baja de la plaza.", q:"¿Dónde tiene que sentarse cada uno para que el sube y baja quede equilibrado?",
    esq:{forma:"partes", centro:"Palanca", items:"Punto de apoyo\nPotencia: la fuerza que aplicamos\nResistencia: la fuerza a vencer\nBrazos: las distancias al apoyo"}, mapa:"Palanca | tiene | Punto de apoyo\nPalanca | equilibra | Fuerzas\nEquilibrio | se cumple si | F₁·d₁ = F₂·d₂",
    pasos:"Ubicar el punto de apoyo\nMedir las distancias\nComparar los pesos\nMover hasta equilibrar", info:"2 | veces | Si uno pesa el doble, se sienta a la mitad de distancia.\n3 | clases | Hay palancas de primer, segundo y tercer género.\n1 | apoyo | Toda palanca gira alrededor de un punto.", ideas:"F₁·d₁ = F₂·d₂\nMás distancia, menos fuerza\nEl punto de apoyo es el eje de giro", pal:"palanca, punto de apoyo, equilibrio"},
  {k:/circuito|corriente electrica|electricidad|ley de ohm|tension electrica/, e:"circuito", d1:"Si abro el interruptor, se apaga.", d2:"¿Por dónde va la corriente?", sit:"En la clase arman un circuito con una pila, cables, un interruptor y una lámpara.", q:"¿Por qué la lámpara se apaga cuando se abre el interruptor?",
    esq:{forma:"ciclo", centro:"Circuito cerrado", items:"La pila da la energía\nLa corriente sale por el cable\nPasa por el interruptor\nEnciende la lámpara\nVuelve a la pila"}, mapa:"Circuito | tiene | Generador\nCircuito | tiene | Conductores\nCircuito | tiene | Receptor\nGenerador | por ejemplo | Pila\nReceptor | por ejemplo | Lámpara",
    pasos:"Conectar la pila\nUnir con cables\nIntercalar el interruptor\nConectar la lámpara\nCerrar el circuito", info:"220 | V | Tensión de los enchufes de casa.\n3 | partes | Generador, conductores y receptor.\n0 | A | Corriente con el circuito abierto.", ideas:"La corriente circula solo si el circuito está cerrado\nLa pila es el generador\nLa lámpara transforma la energía eléctrica en luz", pal:"corriente, tensión, circuito"},
  {k:/calor|temperatura|termometr|equilibrio termico/, e:"calor", d1:"El agua ya está caliente.", d2:"¿Cuánto falta para que hierva?", sit:"Para el mate, se pone a calentar agua en una olla. Un termómetro marca cómo sube la temperatura.", q:"¿De dónde sale el calor que recibe el agua? ¿Qué diferencia hay entre calor y temperatura?",
    esq:{forma:"proceso", items:"La hornalla está más caliente\nEl calor pasa a la olla\nLa olla calienta el agua\nSube la temperatura"}, mapa:"Calor | es | Energía en tránsito\nCalor | pasa del | Cuerpo más caliente\nTemperatura | se mide con | Termómetro\nTemperatura | se mide en | Grados Celsius",
    pasos:"Encender la hornalla\nMedir la temperatura inicial\nMedir cada minuto\nArmar la tabla\nGraficar", info:"100 | °C | El agua hierve a nivel del mar.\n20 | °C | Temperatura del agua de la canilla.\n80 | °C | Lo que tiene que subir para hervir.", ideas:"El calor pasa del cuerpo más caliente al más frío\nLa temperatura se mide con un termómetro\nCalor y temperatura no son lo mismo", pal:"calor, temperatura, equilibrio"},
  {k:/cambios? de estado|estados de (la )?materia|fusion|evaporacion|solidificacion/, e:"estados", d1:"El cubito se volvió agua.", d2:"¿Y adónde se va el agua del charco?", sit:"En un día de verano, un vaso con cubitos queda al sol sobre la mesa del patio.", q:"¿Qué le pasa al hielo? ¿De dónde recibe el calor?",
    esq:{forma:"ciclo", centro:"Cambios de estado", items:"Sólido\nFusión\nLíquido\nVaporización\nGaseoso\nCondensación"}, mapa:"Materia | tiene | Tres estados\nSólido | por fusión pasa a | Líquido\nLíquido | por vaporización pasa a | Gaseoso\nGaseoso | por condensación pasa a | Líquido",
    pasos:"Hielo a 0 °C\nRecibe calor\nSe funde\nEl agua se calienta\nHierve a 100 °C", info:"0 | °C | Temperatura de fusión del hielo.\n100 | °C | Temperatura de ebullición del agua.\n3 | estados | Sólido, líquido y gaseoso.", ideas:"Para cambiar de estado hace falta calor\nDurante el cambio, la temperatura no varía\nEl agua puede estar en los tres estados", pal:"fusión, evaporación, estado"},
  {k:/sonido|ondas sonoras|trueno|eco/, e:"trueno", d1:"Conté 3 segundos entre el rayo y el trueno.", d2:"Entonces la tormenta está a unos 1.000 metros.", sit:"Durante una tormenta de verano en Tucumán, primero se ve el relámpago y unos segundos después se escucha el trueno.", q:"¿Por qué el trueno llega después que el relámpago si se producen al mismo tiempo?",
    esq:{forma:"comparacion", col1:"Luz", col2:"Sonido", items:"Velocidad | 300.000 km por segundo | 340 m por segundo\nNecesita un medio | No | Sí\nEn la tormenta | Llega primero | Llega después"}, mapa:"Sonido | es una | Onda mecánica\nOnda mecánica | necesita un | Medio\nSonido | viaja a | 340 m/s",
    pasos:"Ver el relámpago\nContar los segundos\nMultiplicar por 340\nObtener la distancia", info:"340 | m/s | Velocidad del sonido en el aire.\n3 | s | Unos 1.000 metros de distancia.\n300.000 | km/s | Velocidad de la luz.", ideas:"El sonido necesita un medio para propagarse\nLa luz es mucho más rápida que el sonido\nContando segundos se estima la distancia", pal:"sonido, onda, velocidad"},
  {k:/sombra|luz y sombra|propagacion de la luz|semejanza|thales/, e:"sombra", d1:"¿Cómo medimos el árbol sin subirnos?", d2:"Con las sombras.", sit:"A la tarde, en el patio, una varilla de 2 m da una sombra de 3 m y el lapacho da una sombra de 12 m.", q:"¿Qué altura tiene el lapacho? ¿Por qué sirve comparar las sombras?",
    esq:{forma:"proceso", items:"Medir la varilla\nMedir su sombra\nMedir la sombra del árbol\nPlantear la proporción\nCalcular la altura"}, mapa:"Luz | viaja en | Línea recta\nLínea recta | forma | Sombras\nSombras | forman | Triángulos semejantes",
    pasos:"Clavar la varilla\nMedir las dos sombras a la misma hora\nArmar la proporción\nCalcular", info:"2 | m | Altura de la varilla.\n3 | m | Sombra de la varilla.\n8 | m | Altura del lapacho (sombra de 12 m).", ideas:"La luz viaja en línea recta\nA la misma hora, las sombras son proporcionales a las alturas\nLos triángulos son semejantes", pal:"sombra, proporción, semejanza"},
  {k:/flotacion|densidad|arquimedes|empuje|flota/, e:"flotacion", d1:"¿Por qué el barco flota y la piedra no?", d2:"La piedra es más chica…", sit:"En una pileta se ponen un barquito de madera y una piedra chica.", q:"¿Por qué un barco enorme flota y una piedra chiquita se hunde?",
    esq:{forma:"comparacion", col1:"Flota", col2:"Se hunde", items:"Empuje y peso | El empuje iguala al peso | El peso es mayor\nDensidad | Menor que la del agua | Mayor que la del agua\nEjemplos | Madera, corcho | Piedra, clavo"}, mapa:"Cuerpo en un líquido | recibe | Empuje\nEmpuje | es igual al | Peso del líquido desalojado\nFlota | si su densidad es | Menor que la del líquido",
    pasos:"Poner el cuerpo en el agua\nObservar si flota\nComparar densidades\nExplicar con el empuje", info:"1 | g/cm³ | Densidad del agua.\n3 | g/cm³ | Densidad aproximada de una piedra.\n1 | kg | Masa de 1 litro de agua.", ideas:"Todo cuerpo en un líquido recibe empuje\nFlota si su densidad es menor que la del líquido\nEl empuje es el peso del líquido desalojado", pal:"empuje, densidad, flotación"},
  {k:/energia mecanica|energia potencial|energia cinetica|conservacion de la energia/, e:"montana", d1:"", d2:"", sit:"Un carrito de montaña rusa arranca desde lo más alto, baja y vuelve a subir.", q:"¿Dónde va más rápido el carrito? ¿Por qué no puede subir más alto que el punto de partida?",
    esq:{forma:"proceso", items:"Arriba: Ep máxima\nBajando: Ep se transforma en Ec\nAbajo: Ec máxima\nSubiendo: Ec vuelve a ser Ep"}, mapa:"Energía mecánica | es la suma de | Ep y Ec\nEp | depende de la | Altura\nEc | depende de la | Velocidad\nEnergía mecánica | sin rozamiento | Se conserva",
    pasos:"Medir la altura inicial\nCalcular la Ep\nIgualar Ep y Ec abajo\nCalcular la velocidad", info:"20 | m | Altura de partida del ejemplo.\n20 | m/s | Velocidad abajo, con g = 10 m/s².\n0 | J | Ec al arrancar.", ideas:"Ep = m·g·h\nEc = ½·m·v²\nSin rozamiento, Ep + Ec se mantiene", pal:"energía potencial, energía cinética, conservación"},
  {k:/fotosintesis|nutricion de las plantas|nutricion vegetal/, e:"fotosintesis", d1:"Las plantas comen tierra.", d2:"¿Y entonces para qué necesitan sol?", sit:"En la huerta de la escuela, una planta crece al sol. La regamos todos los días.", q:"¿De dónde saca la planta el material para crecer?",
    esq:{forma:"causas", centro:"Fotosíntesis", items:"Luz del sol\nDióxido de carbono del aire\nAgua del suelo", items2:"Glucosa (alimento)\nOxígeno al aire"}, mapa:"Fotosíntesis | usa | Luz\nFotosíntesis | usa | Agua y CO₂\nFotosíntesis | produce | Glucosa\nFotosíntesis | libera | Oxígeno",
    pasos:"La raíz absorbe agua\nLa hoja toma CO₂\nLa clorofila capta la luz\nSe fabrica glucosa\nSe libera oxígeno", info:"6 | moléculas | De CO₂ por cada glucosa.\n1 | glucosa | Alimento que fabrica la planta.\n2 | productos | Glucosa y oxígeno.", ideas:"Las plantas fabrican su alimento\nUsan luz, agua y dióxido de carbono\nLiberan oxígeno", pal:"fotosíntesis, clorofila, glucosa"},
  {k:/ciclo del agua|ciclo hidrologico/, e:"aguaciclo", d1:"", d2:"", sit:"Después de una lluvia en las Yungas, el agua corre por los ríos hasta el dique y vuelve a evaporarse.", q:"¿De dónde viene el agua de la lluvia? ¿Adónde va después?",
    esq:{forma:"ciclo", centro:"Ciclo del agua", items:"Evaporación\nCondensación\nPrecipitación\nEscurrimiento"}, mapa:"Ciclo del agua | empieza con | Evaporación\nEvaporación | forma | Nubes\nNubes | producen | Precipitación\nPrecipitación | vuelve por | Escurrimiento",
    pasos:"El sol calienta el agua\nEl vapor sube\nSe forman las nubes\nLlueve\nEl agua vuelve al río", info:"97 | % | Del agua del planeta es salada.\n3 | % | Es agua dulce.\n4 | etapas | Evaporación, condensación, precipitación y escurrimiento.", ideas:"El sol mueve el ciclo del agua\nEl agua cambia de estado\nEl agua no se pierde: circula", pal:"evaporación, condensación, precipitación"},
  {k:/cadenas? alimentarias?|cadenas? troficas?|redes? troficas?|ecosistema/, e:"cadena", d1:"", d2:"", sit:"En un campo cerca de Trancas, el pasto, los conejos, los zorros y las águilas forman parte del mismo ecosistema.", q:"¿Qué pasaría con los zorros si desaparecieran los conejos?",
    esq:{forma:"proceso", items:"Pasto (productor)\nConejo (consumidor primario)\nZorro (consumidor secundario)\nÁguila (consumidor terciario)"}, mapa:"Cadena alimentaria | empieza con | Productores\nProductores | son comidos por | Consumidores\nConsumidores | al morir los transforman los | Descomponedores",
    pasos:"Identificar el productor\nVer quién lo come\nSeguir la cadena\nUbicar a los descomponedores", info:"4 | eslabones | En la cadena del ejemplo.\n10 | % | De la energía pasa al eslabón siguiente.\n1 | productor | Siempre está al principio.", ideas:"Los productores fabrican su alimento\nLas flechas indican quién es comido por quién\nLa energía disminuye en cada eslabón", pal:"productor, consumidor, descomponedor"},
  {k:/mezclas|sistemas? materiales?|separacion de (fases|mezclas)|soluciones/, e:"mezclas", d1:"El agua con sal parece agua sola.", d2:"Pero la sal está ahí.", sit:"En el laboratorio se preparan tres mezclas: agua con aceite, agua con arena y agua con sal.", q:"¿Cuáles de estas mezclas se ven como una sola sustancia? ¿Cómo separarías cada una?",
    esq:{forma:"comparacion", col1:"Heterogéneo", col2:"Homogéneo", items:"Fases | Dos o más | Una sola\nSe ve | A simple vista | Parece una sola sustancia\nEjemplos | Agua y aceite, agua y arena | Agua con sal"}, mapa:"Sistema material | puede ser | Homogéneo\nSistema material | puede ser | Heterogéneo\nHeterogéneo | tiene | Varias fases\nHomogéneo | tiene | Una fase",
    pasos:"Observar el sistema\nContar las fases\nElegir el método\nSeparar los componentes", info:"2 | fases | Agua y aceite.\n1 | fase | Agua con sal.\n3 | métodos | Filtración, decantación y evaporación.", ideas:"Un sistema heterogéneo tiene varias fases\nUna solución es un sistema homogéneo\nLos componentes se separan con métodos físicos", pal:"fase, mezcla, solución"},
  {k:/pitagoras|triangulo rectangulo/, e:"escalera", d1:"¿Qué largo tiene que tener la escalera?", d2:"Medí cuánto la separamos de la pared.", sit:"Para limpiar una ventana a 4 m de altura, se apoya una escalera con la base a 3 m de la pared.", q:"¿Cuánto tiene que medir la escalera?",
    esq:{forma:"partes", centro:"Triángulo rectángulo", items:"Cateto: la pared (4 m)\nCateto: el piso (3 m)\nHipotenusa: la escalera"}, mapa:"Triángulo rectángulo | tiene | Dos catetos\nTriángulo rectángulo | tiene | Hipotenusa\nHipotenusa | se calcula con | Teorema de Pitágoras",
    pasos:"Identificar los catetos\nElevar al cuadrado\nSumar\nSacar la raíz cuadrada", info:"3 | m | Un cateto.\n4 | m | El otro cateto.\n5 | m | La escalera (hipotenusa).", ideas:"a² + b² = c²\nLa hipotenusa es el lado más largo\nSolo vale en triángulos rectángulos", pal:"cateto, hipotenusa, Pitágoras"},
  {k:/proporcionalidad|regla de tres|porcentaje|razon y proporcion/, e:"empanadas", d1:"Necesitamos 12 empanadas para el curso.", d2:"¿Nos alcanza con $8.000?", sit:"Para el día del estudiante, el curso compra empanadas en un puesto que vende 3 por $1.800.", q:"¿Cuánto cuestan 12 empanadas? ¿Y 30?",
    esq:{forma:"proceso", items:"Ver el precio de 3\nCalcular el precio de 1\nMultiplicar por la cantidad\nComprobar con una tabla"}, mapa:"Proporcionalidad directa | tiene | Constante\nConstante | es el | Precio por unidad\nProporcionalidad directa | se grafica con una | Recta por el origen",
    pasos:"Precio de 3: $1.800\nPrecio de 1: $600\nPrecio de 12: $7.200\nPrecio de 30: $18.000", info:"600 | $ | Precio de una empanada.\n7.200 | $ | Precio de 12 empanadas.\n18.000 | $ | Precio de 30 empanadas.", ideas:"Si una cantidad se duplica, la otra también\nEl cociente es constante\nEl gráfico es una recta que pasa por el origen", pal:"proporción, constante, tabla"}
];
function ixTemaDatos(){
  const t = norm(`${temaVisible()} ${val("img-detalle")}`), c = norm(val("contenidos"));
  return IX_TEMAS.find(x => x.k.test(t)) || IX_TEMAS.find(x => x.k.test(c)) || null;
}
/* Tipo de imagen que conviene según el momento */
const IX_MOMENTO = {inicio:["ilustracion", "Para el inicio conviene una situación: abre preguntas sin dar la respuesta."], desarrollo:["esquema", "Para el desarrollo conviene un esquema o un mapa conceptual que explique el fenómeno."], cierre:["lamina", "Para el cierre conviene una lámina de síntesis con las ideas y las fórmulas."], anexo:["infografia", "Como anexo funciona bien una infografía para leer en casa."]};

/* ---------- Valores iniciales con el contenido del tema ---------- */
function ixDefectoV101(tipo){
  const S = ixDefectoV92(tipo), T = ixTemaDatos(), tema = ixTema();
  S.notas = S.momento !== "inicio";
  if (!T) return S;
  if (tipo === "ilustracion") Object.assign(S, {escena:T.e, dice1:T.d1 || "", dice2:T.d2 || "", situacion:val("img-detalle") || T.sit, pregunta:val("pregunta") || T.q});
  else if (tipo === "esquema") Object.assign(S, {forma:T.esq.forma, centro:T.esq.centro || tema, items:T.esq.items, items2:T.esq.items2 || "", col1:T.esq.col1 || "", col2:T.esq.col2 || ""});
  else if (tipo === "mapa") Object.assign(S, {centro:T.mapa.split("|")[0].trim(), items:T.mapa});
  else if (tipo === "linea" && S.modo === "pasos") S.items = T.pasos;
  else if (tipo === "infografia") S.items = T.info;
  else if (tipo === "lamina") Object.assign(S, {items:T.ideas, palabras:T.pal});
  return S;
}

/* ---------- Ilustración: escena dibujada o composición libre ---------- */
function ixIlustracionV96(S){
  const E = S.escena && IX_ESCENAS[S.escena];
  if (!E) return ixIlustracionV92(S);
  const W = 800, afuera = (S.lugar || E.lugar) !== "aula";
  let o = afuera ? `<rect width="${W}" height="360" fill="#eaf4fb"/><rect y="360" width="${W}" height="200" fill="#e3efdc"/>` : `<rect width="${W}" height="360" fill="#f7f1e6"/><rect y="360" width="${W}" height="200" fill="#e8dccb"/>${E.pizarron === false ? "" : `<rect x="250" y="60" width="300" height="160" rx="6" fill="#1f3d30" stroke="#8a5a2b" stroke-width="8"/>`}`;
  if (afuera && E.sol !== false && S.sol !== false) o += IX_OBJ.sol(720, 60);
  o += E.dib(S.notas !== false);
  /* El diálogo va en el recuadro de abajo, como en una historieta: así no tapa la escena */
  const dichos = E.hablan.length ? [S.dice1, S.dice2].slice(0, E.hablan.length).map(t => (t || "").trim()).filter(Boolean) : [];
  let y = 422, card = "";
  dichos.forEach((t, i) => {
    const L = wrapWords(`«${t}»`, 76, 2);
    card += `<path d="M40 ${y - 14} h22 a6 6 0 0 1 6 6 v10 a6 6 0 0 1 -6 6 h-12 l-6 6 v-6 h-4 a6 6 0 0 1 -6 -6 v-10 a6 6 0 0 1 6 -6z" fill="${IX_BORDES[i ? 4 : 1]}"/>`;
    L.forEach((l, j) => { card += `<text x="78" y="${y + j * 20}" font-size="16" font-style="italic" fill="${IX_TINTA}">${ixE(l)}</text>`; });
    y += L.length * 20 + 8;
  });
  const sit = ixTexto(40, y, S.situacion || "", 84, 3, `font-size="16" fill="${IX_TINTA}"`, 20); card += sit.svg; y += sit.n * 20 + (sit.n ? 8 : 0);
  const pre = (S.pregunta || "").trim(), preL = pre ? wrapWords(pre, 80, 2) : [];
  preL.forEach((l, j) => { card += `<text x="40" y="${y + j * 22}" font-size="17" font-weight="700" fill="${IX_VERDE}">${ixE(l)}</text>`; });
  y += preL.length * 22;
  const hb = Math.max(48, y - 396);
  o += `<rect x="20" y="396" width="${W - 40}" height="${hb}" rx="12" fill="#ffffff" stroke="#c9d3cf" stroke-width="1.5"/>` + card;
  const H = Math.max(560, 396 + hb + 20);
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixCamposV93(S){
  const h = ixCamposV92(S);
  const mom = IX_MOMENTO[S.momento || "desarrollo"] || IX_MOMENTO.desarrollo;
  const sug = mom[0] !== S.tipo ? `<p class="hint ix-sug">${esc(mom[1])} <button type="button" class="linkbtn" data-ixsug="${mom[0]}">Usar ${esc(lcFirst(ixTipoNombre(mom[0])))}</button></p>` : `<p class="hint ix-sug">${esc(mom[1])}</p>`;
  const notas = ["ilustracion"].includes(S.tipo) ? `<label class="cond-check"><input type="checkbox" id="ixf-notas"${S.notas !== false ? " checked" : ""}> Con flechas y rótulos que explican (en el inicio conviene sacarlos, para no dar la respuesta)</label>` : "";
  if (S.tipo !== "ilustracion") return sug + h;
  const esc1 = ixCampo("escena", "Escena", `<select id="ixf-escena"><option value=""${!S.escena ? " selected" : ""}>Armarla yo (lugar, personas y objetos)</option>${Object.entries(IX_ESC_NOM).map(([k, n]) => `<option value="${k}"${S.escena === k ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>`);
  if (S.escena){
    /* con escena: no hacen falta lugar, personas ni objetos */
    const E = IX_ESCENAS[S.escena];
    return sug + esc1 + notas + (E && E.hablan.length ? ixCampo("dice1", "Lo que dice la primera persona (opcional)", ixIn("dice1", S.dice1)) + (E.hablan.length > 1 ? ixCampo("dice2", "Lo que dice la segunda (opcional)", ixIn("dice2", S.dice2)) : "") : "") +
      ixCampo("situacion", "La situación", ixTa("situacion", S.situacion, 3)) + ixCampo("pregunta", "La pregunta para el curso", ixIn("pregunta", S.pregunta));
  }
  return sug + esc1 + h;
}
function ixDesdeFormV93(){
  const S = ixDesdeFormV92();
  const e = $("ixf-escena"); if (e) S.escena = e.value;
  const n = $("ixf-notas"); if (n) S.notas = n.checked;
  return S;
}

/* ---------- Texto alternativo ---------- */
function ixAltV96(S){
  const L = t => ixLineas(t);
  if (S.tipo === "ilustracion"){
    const E = S.escena && IX_ESCENAS[S.escena];
    return [E ? `Ilustración: ${lcFirst(E.t)}${S.notas !== false ? ", con flechas y rótulos" : ""}.` : `Ilustración ${S.lugar === "aula" ? "en el aula" : "al aire libre"}${(S.objetos || []).length ? ` con ${listaNatural((S.objetos || []).map(k => lcFirst(IX_OBJ_NOM[k] || k)))}` : ""}.`,
      S.dice1 ? `Una persona dice: «${S.dice1}».` : "", S.dice2 ? `Otra responde: «${S.dice2}».` : "", S.situacion || "", S.pregunta ? `Pregunta: ${S.pregunta}` : ""].filter(Boolean).join(" ");
  }
  if (S.tipo === "esquema"){
    const f = (IX_FORMAS.find(x => x[0] === S.forma) || ["", "Esquema"])[1];
    return S.forma === "causas" ? `Esquema de causas y consecuencias de ${S.centro}. Causas: ${L(S.items).join("; ")}. Consecuencias: ${L(S.items2).join("; ")}.` : `Esquema (${lcFirst(f)})${S.centro && S.forma !== "proceso" ? ` sobre ${S.centro}` : ""}: ${L(S.items).join("; ")}.`;
  }
  if (S.tipo === "mapa") return `Mapa conceptual: ${ixProposiciones(S.items, S.centro).map(p => `${p.a} ${p.c || "se relaciona con"} ${p.b}`).join("; ")}.`;
  if (S.tipo === "linea") return `${S.modo === "tiempo" ? "Línea de tiempo" : "Secuencia de pasos"}: ${L(S.items).map(x => x.replace(/\s*\|\s*/, ": ")).join("; ")}.`;
  if (S.tipo === "infografia") return `Infografía «${S.titulo2 || ""}»: ${L(S.items).map(x => x.split(/\s*\|\s*/).filter(Boolean).join(" ")).join("; ")}.`;
  return `Lámina de síntesis «${S.titulo2 || ""}». Ideas clave: ${L(S.items).join("; ")}.${L(S.formulas).length ? ` Fórmulas: ${L(S.formulas).join("; ")}.` : ""}${S.palabras ? ` Palabras clave: ${S.palabras}.` : ""}`;
}
function ixGuardar(){
  const antes = state.images.length, ed = IX.editId;
  ixGuardarV92();
  try { const im = ed ? state.images.find(x => x.id === ed) : state.images.length > antes ? state.images[state.images.length - 1] : null; if (im && im.kind === "dibujo" && im.spec){ im.alt = ixAlt(im.spec); scheduleSave(); renderDoc(); } } catch (e) { logSilencioso(e); }
}
function init106(){
  try {
    document.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-ixsug]"); if (!b) return;
      const cur = ixDesdeForm(); IX.spec = {...ixDefecto(b.dataset.ixsug), momento:cur.momento, titulo:""}; IX.spec.titulo = ixDefecto(b.dataset.ixsug).titulo; ixRender();
    });
    document.addEventListener("change", e => {
      if (!e.target || !["ixf-escena", "ixf-momento"].includes(e.target.id)) return;
      const S = ixDesdeForm();
      if (e.target.id === "ixf-momento" && S.tipo === "ilustracion") S.notas = S.momento !== "inicio";
      if (e.target.id === "ixf-escena" && S.escena){ const T = IX_TEMAS.find(x => x.e === S.escena); if (T && !S.situacion) S.situacion = T.sit; }
      IX.spec = S; const c = $("ixf-campos"); if (c) c.innerHTML = ixCampos(S); ixPrevia();
    });
  } catch (err) { registrarError("init106", err, "aviso"); }
}

