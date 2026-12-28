/* ============================================================
   Versión 91: más gráficos y fórmulas a tamaño de texto
   1. Las fórmulas salen en Word, PDF, A4 y la vista del documento a tamaño de texto (unos 14 pt),
      no al ancho de la hoja. Cada figura tiene «Tamaño en el documento» (automático, chico, mediano
      o ancho completo) en la galería.
   2. Cuadros y gráficos suma:
      - Gráfico de sectores (torta), con porcentajes y leyenda.
      - Fuerzas y vectores: diagrama de cuerpo libre con la resultante (módulo y ángulo).
      - En el gráfico de datos: segunda serie para comparar, barras agrupadas y tres ajustes
        (recta, recta por el origen y parábola).
      - «Preguntas para leer el gráfico»: las suma al desarrollo, con la respuesta esperada.
   3. Laboratorio: el protocolo trae ejes cuadriculados con las magnitudes de la práctica para
      graficar a mano, y «Agregar a la planificación» también los suma.
   Colores de series y sectores: paleta categórica validada (orden fijo, nunca se reciclan).
   ============================================================ */

/* ---------- 1. Tamaño de las figuras en los documentos ---------- */
const FIG_TAM = [["auto", "Tamaño automático"], ["chico", "Chico"], ["mediano", "Mediano"], ["grande", "Ancho completo"]];
/* Fracción del ancho útil. Fórmulas: unos 14 pt de letra (el SVG se dibuja con letra de 44 px). */
function figFrac(img){
  const t = img && img.tam;
  if (t === "chico") return 0.45;
  if (t === "mediano") return 0.7;
  if (t === "grande") return 1;
  if (img && img.kind === "formula") return Math.max(0.14, Math.min(0.9, (img.w || 300) * 0.34 / 425));
  return 1;
}

/* ---------- 2. Cuadros y gráficos ---------- */
const CG_PAL = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"];
CG_TIPOS.splice(CG_TIPOS.findIndex(x => x[0] === "datos") + 1, 0, ["sectores", "Gráfico de sectores (torta)"]);
CG_TIPOS.splice(CG_TIPOS.findIndex(x => x[0] === "funcion") + 1, 0, ["vectores", "Fuerzas y vectores (cuerpo libre)"]);
const CG_AJUSTES = [["recta", "Recta (pendiente y ordenada)"], ["origen", "Recta que pasa por el origen (y = k·x)"], ["parabola", "Parábola (y = a·x² + b·x + c)"], ["no", "Sin ajuste"]];
const cgSvgAbre = (W, H) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Arial, Helvetica, sans-serif">`;

/* Ajustes por cuadrados mínimos */
function cgAjusteOrigen(P){
  const sxx = P.reduce((a, p) => a + p.x * p.x, 0); if (!sxx) return null;
  const k = P.reduce((a, p) => a + p.x * p.y, 0) / sxx, my = P.reduce((a, p) => a + p.y, 0) / P.length;
  const sr = P.reduce((a, p) => a + (p.y - k * p.x) ** 2, 0), st = P.reduce((a, p) => a + (p.y - my) ** 2, 0);
  return {m:k, b:0, r2:st ? Math.max(0, 1 - sr / st) : 1, tipo:"origen"};
}
function cgAjusteParabola(P){
  if (P.length < 3) return null;
  const S = k => P.reduce((a, p) => a + p.x ** k, 0), T = k => P.reduce((a, p) => a + p.y * p.x ** k, 0);
  const M = [[S(4), S(3), S(2), T(2)], [S(3), S(2), S(1), T(1)], [S(2), S(1), P.length, T(0)]];
  for (let c = 0; c < 3; c++){
    let piv = c; for (let r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    if (Math.abs(M[piv][c]) < 1e-12) return null;
    [M[c], M[piv]] = [M[piv], M[c]];
    for (let r = 0; r < 3; r++) if (r !== c){ const f = M[r][c] / M[c][c]; for (let k = c; k < 4; k++) M[r][k] -= f * M[c][k]; }
  }
  const a = M[0][3] / M[0][0], b = M[1][3] / M[1][1], c = M[2][3] / M[2][2];
  const my = P.reduce((s, p) => s + p.y, 0) / P.length, f = x => a * x * x + b * x + c;
  const sr = P.reduce((s, p) => s + (p.y - f(p.x)) ** 2, 0), st = P.reduce((s, p) => s + (p.y - my) ** 2, 0);
  return {a, b, c, r2:st ? Math.max(0, 1 - sr / st) : 1, tipo:"parabola", f};
}
function cgAjustar(P, tipo){
  if (tipo === "no" || P.length < 2) return null;
  if (tipo === "origen") return cgAjusteOrigen(P);
  if (tipo === "parabola") return cgAjusteParabola(P);
  const r = cgAjuste(P); return r ? {...r, tipo:"recta"} : null;
}
const cgSigno = v => (v < 0 ? "− " : "+ ") + cgFmt(Math.abs(v));
function cgEcuacion(fit){
  if (!fit) return "";
  if (fit.tipo === "parabola") return `y = ${cgFmt(fit.a)}·x² ${cgSigno(fit.b)}·x ${cgSigno(fit.c)}`;
  if (fit.tipo === "origen") return `y = ${cgFmt(fit.m)}·x`;
  return `y = ${cgFmt(fit.m)}·x ${cgSigno(fit.b)}`;
}
const cgFitY = (fit, x) => fit.tipo === "parabola" ? fit.f(x) : fit.m * x + fit.b;
function cgMarcador(x, y, k, color){
  return k === 1 ? `<rect x="${(x - 5.5).toFixed(1)}" y="${(y - 5.5).toFixed(1)}" width="11" height="11" rx="1.5" fill="${color}" stroke="#ffffff" stroke-width="2"/>`
    : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${color}" stroke="#ffffff" stroke-width="2"/>`;
}
/* Gráfico de datos: una o dos series, tres ajustes y barras agrupadas */
function cgSvgDatos2(S){
  const aj = S.ajusteTipo || (S.ajuste === false ? "no" : "recta");
  if (S.estilo === "barras"){
    const D = S.puntos || [];
    if (!D.some(d => (d.ys || [d.y]).length > 1)) return cgSvgDatos(S);
    return cgSvgBarrasGrupos(S);
  }
  const series = [{P:S.puntos || [], n:S.s1 || ""}];
  if (S.puntos2 && S.puntos2.length) series.push({P:S.puntos2, n:S.s2 || ""});
  if (series.length === 1 && (aj === "recta" || aj === "no")) return cgSvgDatos({...S, ajuste:aj === "recta"});
  const todos = series.flatMap(s => s.P);
  if (!todos.length) throw new Error("Cargá al menos un par de valores: x e y por renglón.");
  const X = cgTicks(Math.min(...todos.map(p => p.x), S.desde0 || aj === "origen" ? 0 : Infinity), Math.max(...todos.map(p => p.x)), 7);
  series.forEach(s => { s.fit = cgAjustar(s.P, aj); });
  const ys = todos.map(p => p.y);
  series.forEach(s => { if (s.fit) for (let i = 0; i <= 20; i++) ys.push(cgFitY(s.fit, X.min + (X.max - X.min) * i / 20)); });
  const Y = cgTicks(Math.min(...ys, S.desde0 || aj === "origen" ? 0 : Infinity), Math.max(...ys), 6);
  const dos = series.length > 1;
  const F = cgMarco(dos ? {...S, titulo:" "} : S, X, Y); let o = F.o;
  series.forEach((s, k) => {
    const col = dos ? CG_PAL[k] : CG_SERIE, colFit = dos ? CG_PAL[k] : CG_AJUSTE;
    if (s.fit){
      const pts = []; for (let i = 0; i <= 60; i++){ const x = X.min + (X.max - X.min) * i / 60, y = cgFitY(s.fit, x); if (y >= Y.min - (Y.max - Y.min) * 0.05 && y <= Y.max + (Y.max - Y.min) * 0.05) pts.push(`${F.sx(x).toFixed(1)},${F.sy(y).toFixed(1)}`); }
      if (pts.length > 1) o += `<polyline points="${pts.join(" ")}" fill="none" stroke="${colFit}" stroke-width="2.2" stroke-dasharray="9 6"/>`;
    }
    if (S.estilo !== "puntos"){ const Q = [...s.P].sort((a, b) => a.x - b.x); o += `<polyline points="${Q.map(p => `${F.sx(p.x).toFixed(1)},${F.sy(p.y).toFixed(1)}`).join(" ")}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>`; }
    s.P.forEach(p => { o += cgMarcador(F.sx(p.x), F.sy(p.y), dos ? k : 0, col); });
  });
  /* Leyenda: texto en tinta, el color lo lleva la marca */
  const filas = series.map((s, k) => {
    const nom = dos ? (s.n || `Serie ${k + 1}`) : (aj === "parabola" ? "Ajuste cuadrático" : aj === "origen" ? "Recta por el origen" : "Recta de ajuste");
    const eq = s.fit ? `${cgEcuacion(s.fit)}   (R² = ${cgFmt(s.fit.r2, 3)})` : "";
    return {k, txt:dos ? `${nom}${eq ? ": " + eq : ""}` : `${nom}: ${eq}`};
  }).filter(f => dos || f.txt);
  if (filas.length){
    const ancho = Math.min(F.pw - 20, Math.max(...filas.map(f => f.txt.length)) * 8.4 + 56), alto = 12 + filas.length * 24;
    const top = dos ? 4 : F.T + 6;
    o += `<rect x="${F.L + 10}" y="${top}" width="${ancho}" height="${alto}" rx="6" fill="#ffffff" stroke="${CG_GRILLA}"/>`;
    filas.forEach((f, i) => {
      const y = top + 18 + i * 24, col = dos ? CG_PAL[f.k] : CG_AJUSTE;
      o += dos ? cgMarcador(F.L + 30, y - 5, f.k, col) + `<line x1="${F.L + 40}" y1="${y - 5}" x2="${F.L + 52}" y2="${y - 5}" stroke="${col}" stroke-width="2.2" stroke-dasharray="5 3"/>`
        : `<line x1="${F.L + 20}" y1="${y - 5}" x2="${F.L + 44}" y2="${y - 5}" stroke="${col}" stroke-width="2.2" stroke-dasharray="7 5"/>`;
      o += `<text x="${F.L + (dos ? 60 : 52)}" y="${y}" font-size="15" fill="${CG_TINTA}">${cgE(f.txt)}</text>`;
    });
  }
  const f0 = series[0].fit;
  return {svg:cgSvgAbre(F.W, F.H) + o + "</svg>", w:F.W, h:F.H, fit:f0 && f0.tipo !== "parabola" ? f0 : null, ajustes:series.map(s => s.fit)};
}
function cgSvgBarrasGrupos(S){
  const D = S.puntos.slice(0, 12), k = Math.min(4, Math.max(...D.map(d => d.ys.length)));
  const vals = D.flatMap(d => d.ys.slice(0, k)).filter(isFinite);
  const Y = cgTicks(Math.min(0, ...vals), Math.max(0, ...vals), 6), X = {min:0, max:D.length, step:1, ticks:[]};
  const F = cgMarco({...S, titulo:" "}, X, Y, {sinX:true}); let o = F.o;
  const bw = F.pw / D.length, gw = Math.min(150, bw * 0.78), w = (gw - (k - 1) * 2) / k, conNum = D.length * k <= 12;
  D.forEach((d, i) => {
    const x0 = F.L + bw * (i + 0.5) - gw / 2;
    d.ys.slice(0, k).forEach((v, j) => {
      if (!isFinite(v)) return;
      const x = x0 + j * (w + 2), y0 = F.sy(0), y1 = F.sy(v), top = Math.min(y0, y1), h = Math.max(1, Math.abs(y1 - y0));
      o += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${CG_PAL[j]}"/>`;
      if (conNum) o += `<text x="${(x + w / 2).toFixed(1)}" y="${(v >= 0 ? top - 6 : top + h + 16).toFixed(1)}" text-anchor="middle" font-size="13" fill="${CG_TINTA}">${cgFmt(v)}</text>`;
    });
    o += cgTextoMultilinea(F.L + bw * (i + 0.5), F.T + F.ph + 24, d.lab, Math.max(6, Math.floor(bw / 9)), 2, `text-anchor="middle" font-size="15" fill="${CG_SUAVE}"`);
  });
  const nombres = Array.from({length:k}, (_, j) => (S.grupos || [])[j] || `Serie ${j + 1}`);
  let lx = F.L + 10; const ly = 10;
  const anchoL = nombres.reduce((a, n) => a + n.length * 8.2 + 40, 12);
  o += `<rect x="${lx}" y="${ly}" width="${Math.min(F.pw - 20, anchoL)}" height="30" rx="6" fill="#ffffff" stroke="${CG_GRILLA}"/>`;
  lx += 12;
  nombres.forEach((n, j) => { o += `<rect x="${lx}" y="${ly + 8}" width="14" height="14" rx="3" fill="${CG_PAL[j]}"/><text x="${lx + 20}" y="${ly + 20}" font-size="15" fill="${CG_TINTA}">${cgE(n)}</text>`; lx += n.length * 8.2 + 40; });
  return {svg:cgSvgAbre(F.W, F.H) + o + "</svg>", w:F.W, h:F.H};
}
/* Sectores */
function cgSvgSectores(S){
  let D = (S.puntos || []).filter(d => isFinite(d.y) && d.y > 0);
  if (!D.length) throw new Error("Cargá al menos un sector: la categoría y su valor por renglón.");
  if (D.length > 8){ const r = D.slice(7).reduce((a, d) => a + d.y, 0); D = [...D.slice(0, 7), {lab:"Otros", y:r}]; }
  const tot = D.reduce((a, d) => a + d.y, 0), W = 800, H = 540, cx = 268, cy = 272, r = 205;
  let o = `<rect width="${W}" height="${H}" fill="#ffffff"/>`, a0 = -Math.PI / 2;
  const pt = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  D.forEach((d, i) => {
    const fr = d.y / tot, a1 = a0 + fr * 2 * Math.PI;
    o += D.length === 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${CG_PAL[i]}"/>`
      : `<path d="M${cx} ${cy} L${pt(a0, r)} A${r} ${r} 0 ${fr > 0.5 ? 1 : 0} 1 ${pt(a1, r)} Z" fill="${CG_PAL[i]}" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>`;
    d.fr = fr; d.am = (a0 + a1) / 2; a0 = a1;
  });
  if (S.pct !== false) D.forEach(d => {
    if (d.fr < 0.05) return;
    const x = cx + (r + 24) * Math.cos(d.am), y = cy + (r + 24) * Math.sin(d.am) + 6, an = Math.cos(d.am) > 0.25 ? "start" : Math.cos(d.am) < -0.25 ? "end" : "middle";
    o += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}" font-size="16" font-weight="700" fill="${CG_TINTA}">${cgFmt(d.fr * 100, d.fr < 0.1 ? 1 : 0)} %</text>`;
  });
  const lx = 528, alto = 58, y0 = Math.max(30, cy - D.length * alto / 2);
  D.forEach((d, i) => {
    const y = y0 + i * alto;
    o += `<rect x="${lx}" y="${y}" width="18" height="18" rx="4" fill="${CG_PAL[i]}"/>`;
    o += cgTextoMultilinea(lx + 28, y + 15, d.lab, 22, 1, `font-size="16" font-weight="600" fill="${CG_TINTA}"`);
    o += `<text x="${lx + 28}" y="${y + 36}" font-size="14" fill="${CG_SUAVE}">${cgE(`${cgFmt(d.y)} · ${cgFmt(d.fr * 100, 1)} %`)}</text>`;
  });
  return {svg:cgSvgAbre(W, H) + o + "</svg>", w:W, h:H, total:tot, sectores:D.map(d => ({lab:d.lab, y:d.y, pct:d.fr * 100}))};
}
/* Fuerzas y vectores */
function cgResultante(V){
  const rx = V.reduce((a, v) => a + v.m * Math.cos(v.a * Math.PI / 180), 0), ry = V.reduce((a, v) => a + v.m * Math.sin(v.a * Math.PI / 180), 0);
  const m = Math.hypot(rx, ry); let a = Math.atan2(ry, rx) * 180 / Math.PI; if (a < 0) a += 360;
  return {rx, ry, m, a};
}
function cgFlechaV(x1, y1, x2, y2, col, ancho, punteada){
  const ang = Math.atan2(y2 - y1, x2 - x1), L = 16, Wd = 7;
  const bx = x2 - L * Math.cos(ang), by = y2 - L * Math.sin(ang);
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${col}" stroke-width="${ancho}"${punteada ? ' stroke-dasharray="9 6"' : ""}/>` +
    `<path d="M${x2.toFixed(1)} ${y2.toFixed(1)} L${(bx + Wd * Math.sin(ang)).toFixed(1)} ${(by - Wd * Math.cos(ang)).toFixed(1)} L${(bx - Wd * Math.sin(ang)).toFixed(1)} ${(by + Wd * Math.cos(ang)).toFixed(1)} Z" fill="${col}"/>`;
}
function cgSvgVectores(S){
  const V = (S.vec || []).filter(v => isFinite(v.m) && isFinite(v.a) && v.m > 0).slice(0, 8);
  if (!V.length) throw new Error("Cargá al menos una fuerza: nombre, módulo y ángulo por renglón.");
  const W = 800, H = 540, cx = 400, cy = 262, u = S.unidad || "N", R = cgResultante(V);
  const max = Math.max(...V.map(v => v.m), S.resultante !== false ? R.m : 0), esc2 = m => Math.max(34, 185 * m / max);
  let o = `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
  o += `<line x1="150" y1="${cy}" x2="650" y2="${cy}" stroke="${CG_GRILLA}" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="${cx}" y1="40" x2="${cx}" y2="${cy + 220}" stroke="${CG_GRILLA}" stroke-width="1.5" stroke-dasharray="6 5"/>`;
  o += `<text x="655" y="${cy + 24}" font-size="16" fill="${CG_SUAVE}">x</text><text x="${cx - 10}" y="30" text-anchor="end" font-size="16" fill="${CG_SUAVE}">y</text>`;
  o += S.cuerpo === "punto" ? `<circle cx="${cx}" cy="${cy}" r="7" fill="${CG_TINTA}"/>` : `<rect x="${cx - 38}" y="${cy - 38}" width="76" height="76" rx="6" fill="${CG_FONDO}" stroke="${CG_TINTA}" stroke-width="1.8"/>`;
  const rot = (v, l) => [cx + l * Math.cos(v * Math.PI / 180), cy - l * Math.sin(v * Math.PI / 180)];
  const usadas = [];
  const etiqueta = (a, l, txt, col) => {
    const [x, y0] = rot(a, l + 22), c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
    const an = c > 0.3 ? "start" : c < -0.3 ? "end" : "middle", w = txt.length * 8.6;
    let y = y0 + (s > 0.3 ? -2 : s < -0.3 ? 14 : -8);
    const x1 = an === "start" ? x : an === "end" ? x - w : x - w / 2;
    for (let k = 0; k < 6 && usadas.some(b => x1 < b.x2 && x1 + w > b.x1 && y - 16 < b.y2 && y + 4 > b.y1); k++) y += s < -0.3 ? 20 : -20;
    usadas.push({x1, x2:x1 + w, y1:y - 16, y2:y + 4});
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}" font-size="16" font-weight="600" fill="${col}">${cgE(txt)}</text>`;
  };
  V.forEach(v => { const [x, y] = rot(v.a, esc2(v.m)); o += cgFlechaV(cx, cy, x, y, CG_SERIE, 3.2) + etiqueta(v.a, esc2(v.m), `${v.n || "F"} = ${cgFmt(v.m)} ${u}`, CG_TINTA); });
  const eq = R.m < max * 1e-3;
  if (S.resultante !== false){
    if (!eq){ const [x, y] = rot(R.a, esc2(R.m)); o += cgFlechaV(cx, cy, x, y, CG_AJUSTE, 2.6, true);
      const choca = V.some(v => Math.abs(((v.a - R.a + 540) % 360) - 180) > 165);
      o += choca ? (() => { const [mx, my] = rot(R.a, Math.max(esc2(R.m) - 10, 80)), sn = Math.sin(R.a * Math.PI / 180); return `<text x="${mx.toFixed(1)}" y="${(my + (Math.abs(sn) < 0.5 ? 26 : 0)).toFixed(1)}" dx="${Math.abs(sn) < 0.5 ? 0 : 12}" text-anchor="${Math.abs(sn) < 0.5 ? "middle" : "start"}" font-size="16" font-weight="600" fill="${CG_TINTA}">${cgE(`R = ${cgFmt(R.m)} ${u}`)}</text>`; })()
        : etiqueta(R.a, esc2(R.m), `R = ${cgFmt(R.m)} ${u}`, CG_TINTA); }
    const txt = eq ? "Las fuerzas se equilibran: R = 0" : `Resultante: R = ${cgFmt(R.m)} ${u}, a ${cgFmt(R.a, 0)}° del eje x`;
    o += `<rect x="20" y="${H - 52}" width="${txt.length * 8.6 + 52}" height="34" rx="6" fill="#ffffff" stroke="${CG_GRILLA}"/>`;
    o += (eq ? "" : `<line x1="32" y1="${H - 35}" x2="56" y2="${H - 35}" stroke="${CG_AJUSTE}" stroke-width="2.6" stroke-dasharray="7 4"/>`) + `<text x="${eq ? 34 : 64}" y="${H - 29}" font-size="16" fill="${CG_TINTA}">${cgE(txt)}</text>`;
  }
  return {svg:cgSvgAbre(W, H) + o + "</svg>", w:W, h:H, R, eq};
}
/* Lectura de los datos */
function cgNumsFinal(r){
  const t = [...r], ys = [];
  while (t.length && isFinite(cgNum(t[t.length - 1]))) ys.unshift(cgNum(t.pop()));
  return {lab:t.join(" "), ys};
}
function cgDesdeForm(){
  const v = id => ($("cgx-" + id) || {}).value || "", ch = id => !!($("cgx-" + id) || {}).checked, hay = id => !!$("cgx-" + id);
  const tipo = v("tipo") || "tabla";
  if (!["datos", "sectores", "vectores"].includes(tipo)) return cgDesdeFormV90();
  const S = {tipo, titulo:v("titulo").trim(), momento:v("momento") || "desarrollo"};
  if (tipo === "datos"){
    S.estilo = v("estilo") || "puntos"; S.xn = v("xn"); S.xu = v("xu"); S.yn = v("yn"); S.yu = v("yu"); S.desde0 = ch("desde0"); S.texto = v("pares");
    S.ajusteTipo = hay("ajtipo") ? v("ajtipo") : "recta"; S.ajuste = S.ajusteTipo !== "no" && S.estilo !== "barras";
    const L = cgLineas(S.texto).map(cgCampos);
    if (S.estilo === "barras"){
      S.puntos = L.map(cgNumsFinal).filter(d => d.ys.length).map(d => ({lab:d.lab || cgFmt(d.ys[0]), y:d.ys[0], ys:d.ys})).slice(0, 16);
      S.grupos = cgLista(v("grupos")); S.gruposTxt = v("grupos");
    } else {
      S.puntos = L.map(r => ({x:cgNum(r[0]), y:cgNum(r[1])})).filter(p => isFinite(p.x) && isFinite(p.y)).slice(0, 200);
      S.s1 = v("s1").trim(); S.s2 = v("s2").trim(); S.texto2 = v("pares2");
      S.puntos2 = cgLineas(S.texto2).map(cgCampos).map(r => ({x:cgNum(r[0]), y:cgNum(r[1])})).filter(p => isFinite(p.x) && isFinite(p.y)).slice(0, 200);
    }
    S.descartados = cgLineas(S.texto).length - S.puntos.length;
  } else if (tipo === "sectores"){
    S.texto = v("sec"); S.pct = hay("pct") ? ch("pct") : true;
    S.puntos = cgLineas(S.texto).map(cgCampos).map(cgNumsFinal).filter(d => d.ys.length).map(d => ({lab:d.lab || "Sin nombre", y:d.ys[0]}));
    S.descartados = cgLineas(S.texto).length - S.puntos.length;
  } else {
    S.texto = v("vec"); S.unidad = v("vu").trim() || "N"; S.resultante = hay("res") ? ch("res") : true; S.cuerpo = v("cuerpo") || "caja";
    S.vec = cgLineas(S.texto).map(cgCampos).map(r => { const t = [...r], a = cgNum(t.pop()), m = cgNum(t.pop()); return {n:t.join(" "), m, a}; }).filter(x => isFinite(x.m) && isFinite(x.a));
    S.descartados = cgLineas(S.texto).length - S.vec.length;
  }
  return S;
}
function cgArmar(S0){
  const S = {...S0, titulo:""};
  if (S.tipo === "datos") return cgSvgDatos2(S);
  if (S.tipo === "sectores") return cgSvgSectores(S);
  if (S.tipo === "vectores") return cgSvgVectores(S);
  return cgArmarV90(S0);
}
function cgCamposTipo(S){
  const t = S.tipo;
  if (t === "datos"){
    const barras = S.estilo === "barras";
    const aj = S.ajusteTipo || (S.ajuste === false ? "no" : "recta");
    return `${cgCampo("estilo", "Tipo de gráfico", `<select id="cgx-estilo">${[["puntos", "Puntos (dispersión)"], ["linea", "Puntos unidos por una línea"], ["barras", "Barras"]].map(([v, l]) => `<option value="${v}"${(S.estilo || "puntos") === v ? " selected" : ""}>${l}</option>`).join("")}</select>`)}
      ${barras ? `${cgCampo("pares", "Datos: un renglón por categoría con su valor. Para comparar grupos, poné un valor por grupo", `<textarea id="cgx-pares" rows="6" placeholder="Fútbol 12 9&#10;Vóley 7 11&#10;Básquet 5 4">${esc(S.texto ?? "")}</textarea>`)}
        ${cgCampo("grupos", "Nombres de los grupos, si hay más de un valor (separados por punto y coma)", cgIn("grupos", S.gruposTxt || "", ' placeholder="Varones; Mujeres"'))}`
      : `<div class="cgx-2">${cgCampo("s1", "Nombre de la serie (si comparás dos)", cgIn("s1", S.s1 || "", ' placeholder="Resistor de 100 Ω"'))}</div>
        ${cgCampo("pares", "Datos: un renglón por punto, x e y separados por espacio, tab o punto y coma", `<textarea id="cgx-pares" rows="6" placeholder="0  0&#10;1  2,1&#10;2  3,9&#10;3  6,2">${esc(S.texto ?? "0 0\n1 2,1\n2 3,9\n3 6,2\n4 7,8")}</textarea>`)}
        <details class="cgx-s2"${S.texto2 ? " open" : ""}><summary>Segunda serie para comparar (opcional)</summary>
          ${cgCampo("s2", "Nombre de la segunda serie", cgIn("s2", S.s2 || "", ' placeholder="Resistor de 220 Ω"'))}
          ${cgCampo("pares2", "Datos de la segunda serie", `<textarea id="cgx-pares2" rows="4">${esc(S.texto2 || "")}</textarea>`)}
        </details>`}
      ${cgEjesCampos(S, barras ? ["", ""] : ["Tiempo", "s"], barras ? ["Cantidad", ""] : ["Posición", "m"])}
      ${barras ? "" : cgCampo("ajtipo", "Ajuste", `<select id="cgx-ajtipo">${CG_AJUSTES.map(([v, l]) => `<option value="${v}"${aj === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`)}
      <label class="cond-check"><input type="checkbox" id="cgx-desde0"${S.desde0 ? " checked" : ""}> Que los ejes empiecen en cero</label>`;
  }
  if (t === "sectores") return `${cgCampo("sec", "Datos: un renglón por sector, la categoría y su valor (hasta 8; el resto se junta en «Otros»)", `<textarea id="cgx-sec" rows="6" placeholder="Gas natural 54&#10;Petróleo 31&#10;Hidráulica 4">${esc(S.texto ?? "Gas natural 54\nPetróleo 31\nCarbón 1\nHidráulica 4\nNuclear 3\nEólica y solar 7")}</textarea>`)}
    <label class="cond-check"><input type="checkbox" id="cgx-pct"${S.pct !== false ? " checked" : ""}> Mostrar los porcentajes en el gráfico</label>`;
  if (t === "vectores") return `${cgCampo("vec", "Fuerzas: un renglón por fuerza con nombre, módulo y ángulo en grados (0° a la derecha, 90° hacia arriba)", `<textarea id="cgx-vec" rows="5" placeholder="Peso 20 270&#10;Normal 20 90&#10;Fuerza aplicada 15 0">${esc(S.texto ?? "Peso 20 270\nNormal 20 90\nFuerza aplicada 15 0\nRozamiento 6 180")}</textarea>`)}
    <div class="cgx-2">${cgCampo("vu", "Unidad", cgIn("vu", S.unidad || "N"))}${cgCampo("cuerpo", "Cuerpo", `<select id="cgx-cuerpo"><option value="caja"${S.cuerpo !== "punto" ? " selected" : ""}>Caja</option><option value="punto"${S.cuerpo === "punto" ? " selected" : ""}>Punto</option></select>`)}</div>
    <label class="cond-check"><input type="checkbox" id="cgx-res"${S.resultante !== false ? " checked" : ""}> Dibujar la resultante</label>`;
  return cgCamposTipoV90(S);
}

/* ---------- Preguntas para leer el gráfico ---------- */
function cgPreguntas(S, R){
  const eje = (n, u) => n ? `${lcFirst(n)}${u ? ` (en ${u})` : ""}` : "";
  const xn = eje(S.xn, S.xu) || "la variable del eje horizontal", yn = eje(S.yn, S.yu) || "la variable del eje vertical";
  const Q = [];
  if (S.tipo === "datos" && S.estilo === "barras"){
    const D = S.puntos || []; if (!D.length) return Q;
    const may = D.reduce((a, d) => d.y > a.y ? d : a, D[0]), men = D.reduce((a, d) => d.y < a.y ? d : a, D[0]);
    Q.push(`¿Qué categoría tiene el valor más alto y cuál el más bajo? (Respuesta: ${may.lab} y ${men.lab}.)`);
    if (D.some(d => d.ys && d.ys.length > 1)) Q.push(`¿En qué categoría es mayor la diferencia entre los grupos? ¿A qué se puede deber?`);
    Q.push(`¿Cuánto suman entre todas las categorías? ¿Qué parte del total representa la mayor?`);
    return Q;
  }
  if (S.tipo === "datos"){
    const P = S.puntos || []; if (!P.length) return Q;
    Q.push(`¿Qué se representa en cada eje? ¿Qué magnitud depende de cuál?`);
    Q.push(`¿Cómo cambia ${yn} cuando aumenta ${xn}?`);
    const aj = R && R.ajustes ? R.ajustes[0] : R && R.fit;
    const fit = aj || (S.ajusteTipo !== "no" ? cgAjuste(P) : null);
    const u = cgUnidadPendiente(S);
    if (fit && fit.tipo === "parabola") Q.push(`Los puntos no forman una recta. ¿Qué tipo de relación muestran? (Respuesta: cuadrática; ${cgEcuacion(fit)}.)`);
    else if (fit){
      Q.push(`Calculá la pendiente con dos puntos de la recta. ¿En qué unidad queda y qué significa? (Respuesta: ${cgFmt(fit.m)}${u ? " " + u : ""}.)`);
      if (fit.tipo === "origen" || Math.abs(fit.b) < Math.abs(fit.m) * 0.05) Q.push(`¿La recta pasa por el origen? ¿Qué dice eso de la relación entre las dos magnitudes? (Respuesta: son directamente proporcionales.)`);
      const xs = P.map(p => p.x), xm = enterosOn() ? cgEnteroEn(Math.min(...xs), Math.max(...xs)) : (Math.min(...xs) + Math.max(...xs)) / 2;
      if (xm != null){ const ye = cgFitY({...fit, tipo:fit.tipo || "recta"}, xm);
        Q.push(`Usá la recta para estimar ${lcFirst(S.yn || "y")} cuando ${lcFirst(S.xn || "x")} vale ${cgFmt(xm)}${S.xu ? " " + S.xu : ""}. (Respuesta: unos ${enterosOn() ? cgFmt(Math.round(ye), 0) : cgFmt(ye)}${S.yu ? " " + S.yu : ""}.)`); }
    }
    if (S.puntos2 && S.puntos2.length) Q.push(`Compará las dos series: ¿cuál crece más rápido? ¿Por qué?`);
    Q.push(`¿Hay algún punto que se aleje de los demás? ¿Qué pudo haber pasado en esa medición?`);
    return Q;
  }
  if (S.tipo === "funcion"){
    Q.push(`¿Qué variable está en cada eje y en qué unidades?`);
    Q.push(`¿En qué intervalo crece la función y en cuál decrece?`);
    Q.push(`¿Dónde corta a cada eje? ¿Qué significa ese punto en la situación?`);
    const xl = enterosOn() ? cgEnteroEn(cgNum(S.desde), cgNum(S.hasta)) : (cgNum(S.desde) + cgNum(S.hasta)) / 2;
    if (xl != null) Q.push(`Leé en el gráfico el valor de ${lcFirst(S.yn || "y")} para ${lcFirst(S.xn || "x")} = ${cgFmt(xl)}${S.xu ? " " + S.xu : ""}.`);
    return Q;
  }
  if (S.tipo === "sectores"){
    const D = R && R.sectores || []; if (!D.length) return Q;
    const may = D.reduce((a, d) => d.pct > a.pct ? d : a, D[0]), men = D.reduce((a, d) => d.pct < a.pct ? d : a, D[0]);
    Q.push(`¿Qué sector es el más grande y cuál el más chico? (Respuesta: ${may.lab}, ${cgFmt(may.pct, 1)} %; ${men.lab}, ${cgFmt(men.pct, 1)} %.)`);
    if (D.length > 2) Q.push(`¿Qué porcentaje representan juntos ${D[0].lab} y ${D[1].lab}? (Respuesta: ${cgFmt(D[0].pct + D[1].pct, 1)} %.)`);
    Q.push(`¿Por qué todos los porcentajes suman 100 %? ¿Cuál es el total de los datos? (Respuesta: ${cgFmt(R.total)}.)`);
    Q.push(`¿Qué otro gráfico podrías usar para mostrar estos datos? ¿Qué ventaja tiene cada uno?`);
    return Q;
  }
  if (S.tipo === "vectores"){
    const V = S.vec || []; if (!V.length) return Q;
    Q.push(`¿Qué fuerzas actúan sobre el cuerpo? ¿Quién ejerce cada una?`);
    Q.push(R && R.eq ? `¿Las fuerzas se equilibran? ¿Qué podés decir del movimiento del cuerpo? (Respuesta: sí, la resultante es cero: está en reposo o se mueve con velocidad constante.)`
      : `Calculá la resultante sumando las componentes en x y en y. (Respuesta: R = ${cgFmt(R.R.m)} ${S.unidad || "N"}, a ${cgFmt(R.R.a, 0)}° del eje x.)`);
    if (R && !R.eq) Q.push(`¿Hacia dónde se acelera el cuerpo? ¿Qué fuerza habría que agregar para equilibrarlo?`);
    return Q;
  }
  if (S.tipo === "tabla") return [`Completá la tabla con los datos medidos, con las unidades en cada columna.`, `Con los datos de la tabla, armá el gráfico en papel milimetrado.`];
  if (S.tipo === "ejes") return [`Ubicá los datos en los ejes con una escala que aproveche toda la cuadrícula.`, `Trazá la recta o la curva que mejor pase por los puntos (no unas punto por punto).`, `¿Qué tipo de relación hay entre ${xn} y ${yn}?`];
  return Q;
}
function cgPreguntasAPlan(){
  const R = cgPrevia(); const S = CGQ.spec;
  if (!R){ toast("Revisá los datos: falta algo para armar el gráfico."); return; }
  const Q = cgPreguntas(S, R);
  if (!Q.length){ toast("Para este cuadro no hay preguntas de lectura."); return; }
  const tit = S.titulo || (CG_TIPOS.find(x => x[0] === S.tipo) || ["", "el gráfico"])[1];
  const r = hisCampo("desarrollo", `Para leer «${tit}»:\n${Q.map(q => "- " + q).join("\n")}`);
  if (r === "ok") toast(`Se sumaron ${Q.length} preguntas al desarrollo, con la respuesta esperada entre paréntesis.`);
  else if (r === "ya") toast("Esas preguntas ya estaban en el desarrollo.");
  else { try { navigator.clipboard.writeText(Q.map(q => "- " + q).join("\n")); } catch (e) { logSilencioso(e); } toast("Esta planificación no muestra el desarrollo: copié las preguntas para que las pegues."); }
}
function cgRender(){
  cgRenderV90();
  const f = document.querySelector("#cgx-panel .cgx-foot");
  if (f && !f.querySelector('[data-cg="preg"]')) f.insertAdjacentHTML("beforeend", `<button type="button" class="btn" data-cg="preg">Preguntas para leer el gráfico</button>`);
}

/* ---------- 3. Laboratorio: ejes para graficar ---------- */
const LAB_GRAF = {
  densidad:{xn:"Volumen", xu:"cm³", yn:"Masa", yu:"g", xmax:"60", ymax:"100", q:"La pendiente de la recta es la densidad del material."},
  pendulo:{xn:"Longitud", xu:"m", yn:"Período al cuadrado", yu:"s²", xmax:"1,2", ymax:"5", q:"Con la pendiente se calcula g = 4·π² / pendiente."},
  hooke:{xn:"Estiramiento", xu:"m", yn:"Fuerza", yu:"N", xmax:"0,2", ymax:"5", q:"La pendiente de la recta es la constante del resorte."},
  mruv:{xn:"Tiempo al cuadrado", xu:"s²", yn:"Distancia", yu:"m", xmax:"4", ymax:"2", q:"La pendiente es la mitad de la aceleración."},
  mru:{xn:"Tiempo", xu:"s", yn:"Posición", yu:"cm", xmax:"20", ymax:"100", q:"La pendiente es la velocidad de la burbuja."},
  ohm:{xn:"Intensidad", xu:"A", yn:"Tensión", yu:"V", xmax:"0,08", ymax:"8", q:"La pendiente de cada recta es la resistencia."},
  calor:{xn:"Tiempo", xu:"min", yn:"Temperatura del agua", yu:"°C", xmax:"5", ymax:"50", q:"La temperatura se estabiliza cuando se alcanza el equilibrio."},
  refraccion:{xn:"sen θ₂", xu:"", yn:"sen θ₁", yu:"", xmax:"1", ymax:"1", q:"La pendiente es el índice de refracción del acrílico."}
};
Object.assign(LAB_GRAF, {
  newton:{xn:"Aceleración", xu:"m/s²", yn:"Fuerza", yu:"N", xmax:"2", ymax:"1", q:"La pendiente de la recta es la masa de todo el conjunto."},
  electroiman:{xn:"Vueltas", xu:"", yn:"Clips", yu:"", xmax:"80", ymax:"20", q:"Si los puntos quedan cerca de una recta, la fuerza crece en proporción a las vueltas."},
  fotosintesis:{xn:"Distancia", xu:"cm", yn:"Burbujas por minuto", yu:"", xmax:"50", ymax:"50", q:"Si la curva baja, al alejar la luz la planta libera menos oxígeno."}
});
function labEjesImg(pid){
  const g = LAB_GRAF[pid]; if (!g) return null;
  const S = {tipo:"ejes", titulo:"", momento:"desarrollo", xn:g.xn, xu:g.xu, yn:g.yn, yu:g.yu, xmin:"0", xmax:g.xmax, ymin:"0", ymax:g.ymax, numeros:true};
  const R = cgSvgEjes(S);
  return {id:newId(), kind:"grafico", src:svgSrc(R.svg), w:R.w, h:R.h, caption:`Ejes para graficar ${lcFirst(g.yn)} en función de ${lcFirst(g.xn)}`, momento:"desarrollo", tam:"mediano", spec:{...S, titulo:`Ejes para graficar ${lcFirst(g.yn)} en función de ${lcFirst(g.xn)}`}};
}
async function modeloLab(){
  const M = await modeloLabV90();
  try {
    const p = labPractica(), c = labCtx();
    if (p && LAB_GRAF[p.id] && c.inc.proto){
      const img = labEjesImg(p.id); await rasterize(img);
      const i = M.secs.findIndex(s => s.h === "Registro de datos"), j = i >= 0 ? i + 1 : M.secs.findIndex(s => s.h === "Cuestionario");
      M.secs.splice(j < 0 ? M.secs.length : j, 0, {h:"Gráfico", lead:`Ubicar los datos de la tabla y trazar la recta o la curva que mejor los represente. ${LAB_GRAF[p.id].q}`, onlyFigs:true, figs:[{img, n:0}]});
    }
    /* numeración de las figuras en el orden en que aparecen */
    let n = 0; M.secs.forEach(s => { (s.figs || []).forEach(f => { f.n = ++n; }); (s.sub || []).forEach(sb => (sb.figs || []).forEach(f => { f.n = ++n; })); });
  } catch (e) { logSilencioso(e); }
  return M;
}
function labAPlan(){
  const c = labCtx(), p = c.p;
  if (!c.tit){ labFalta(); return; }
  const IDS = ["recursos", "desarrollo", "cierre", "instrumentos", "criterios", "bibliografia"], antes = IDS.map(id => ($(id) || {}).value), imgs = state.images.slice();
  const hechos = [], falta = [];
  const pone = (id, txt, nom) => { if (!txt) return; const r = hisCampo(id, txt); if (r === "ok") hechos.push(nom); else if (r === "no") falta.push(nom); };
  pone("recursos", c.mat.length ? `Laboratorio: ${c.mat.map(lcFirst).join(", ")}${c.rea.length ? `; reactivos: ${c.rea.map(lcFirst).join(", ")}` : ""}.` : "", "los materiales en recursos");
  pone("desarrollo", `Práctica de laboratorio${c.n ? " N.º " + c.n : ""}: ${c.tit}. Al empezar, cada grupo presenta el preinforme (identificación, marco teórico, materiales y equipos, procedimiento con diagrama de flujo y dibujo del montaje, nota de seguridad y bibliografía). Después realizan la experiencia según el protocolo y registran los datos en la tabla.`, "la práctica en el desarrollo");
  pone("cierre", `Puesta en común de los resultados de la práctica: comparación con ${p && LAB_SIN_REF.includes(p.id) ? "lo que esperaban" : "la teoría"} y posibles causas de error. El informe se entrega ${labEntrega(c.ent, c.fecha, c.cur)}.`, "la puesta en común en el cierre");
  pone("instrumentos", "Preinforme e informe de laboratorio, corregidos con rúbrica.", "los instrumentos");
  pone("criterios", ["- Presenta el preinforme completo al iniciar la práctica.", "- Respeta las normas de seguridad y trabaja en equipo.", `- Registra los datos en tablas${p && LAB_GRAF[p.id] ? " y gráficos" : ""} con título y unidades.`, "- Compara los resultados con la teoría y explica las diferencias."].join("\n"), "los criterios");
  pone("bibliografia", LAB_REF, "la referencia de Caamaño");
  const nuevas = labFormulas().filter(([, f]) => !fxYaEsta(f)).map(([t, f, vars]) => fxImagen(f, t, vars));
  if (nuevas.length) hechos.push(nuevas.length === 1 ? "una fórmula como imagen" : `${nuevas.length} fórmulas como imagen`);
  if (p && LAB_GRAF[p.id]){
    const img = labEjesImg(p.id);
    if (!state.images.some(im => im.kind === "grafico" && im.spec && im.spec.tipo === "ejes" && im.spec.xn === img.spec.xn && im.spec.yn === img.spec.yn)){ nuevas.push(img); hechos.push("los ejes para graficar"); }
  }
  nuevas.forEach(addImage);
  const txt = hechos.length ? `Listo: se sumaron ${listaNatural(hechos)}.` : falta.length ? "" : "Todo eso ya estaba en la planificación.";
  const msg = [txt, falta.length ? `Esta planificación no muestra ${listaNatural(falta)}.` : ""].filter(Boolean).join(" ");
  if (!hechos.length){ toast(msg); return; }
  toast(msg, {label:"Deshacer", fn:() => {
    IDS.forEach((id, i) => { const el = $(id); if (el && antes[i] !== undefined && el.value !== antes[i]){ el.value = antes[i]; el.dispatchEvent(new Event("input", {bubbles:true})); } });
    state.images.splice(0, state.images.length, ...imgs); imagesChanged();
  }});
}

/* ---------- Enganches ---------- */
function init104(){
  try {
    document.addEventListener("change", e => {
      const s = e.target.closest && e.target.closest("[data-imgtam]"); if (!s) return;
      const im = state.images.find(x => x.id === s.dataset.imgtam); if (!im) return;
      if (s.value === "auto") delete im.tam; else im.tam = s.value;
      renderDoc(); scheduleSave();
      toast(s.value === "auto" ? (im.kind === "formula" ? "La fórmula sale a tamaño de texto en el documento." : "La figura sale al ancho de la hoja.") : `Tamaño en el documento: ${lcFirst((FIG_TAM.find(x => x[0] === s.value) || ["", ""])[1])}.`);
    });
    document.addEventListener("click", e => { if (e.target.closest && e.target.closest('[data-cg="preg"]')) cgPreguntasAPlan(); });
    document.addEventListener("change", e => {
      const c = e.target.closest && e.target.closest("[data-enteros]"); if (!c) return;
      prefSet("decimalesOk", !c.checked);
      toast(c.checked ? "Listo: los ejercicios que se pidan a Claude van con números enteros." : "Los ejercicios pueden traer números decimales.");
    });
    renderGallery();
  } catch (e) { registrarError("init104", e, "aviso"); }
}
CT_RUTAS.push({id:"graficos", t:"Cuadros y gráficos", d:"Datos con ajuste, sectores, funciones, fuerzas y vectores, tablas y ejes para completar.", a:() => abrirCuadros(), p:[[/grafico de (torta|sectores|barras|datos|una funcion)|diagrama de cuerpo libre|cuerpo libre|suma de (fuerzas|vectores)|vectores|recta de ajuste|graficar (datos|una funcion)|cuadro comparativo|cuadro de doble entrada/, 6]]});

/* ---------- 4. Ejercicios con números enteros ----------
   Pedido del usuario: los ejercicios numéricos que propone Lapacho van con números enteros, sin decimales.
   - Todo pedido a Claude que pueda traer ejercicios lleva la regla (datos y resultados enteros; g = 10 m/s²).
   - Las preguntas para leer un gráfico estiman en valores enteros.
   - Se puede desactivar en Ajustes › Privacidad e IA (por ejemplo, para un tema de números decimales). */
const IA_ENTEROS = "Regla para los ejercicios: si proponés ejercicios, problemas o preguntas con cálculos, usá datos con números enteros y elegí los valores para que los resultados también den números enteros, sin decimales (por ejemplo, tomá g = 10 m/s² en lugar de 9,8). Usá decimales solo si el tema es justamente trabajar con números decimales.";
const enterosOn = () => !leerPref().decimalesOk;
function iaReglaEnteros(p){
  if (!enterosOn() || typeof p !== "string") return p;
  if (/\bsvg\b/i.test(p) || !/ejercici|problema|actividad|pregunta|evaluaci|prueba|examen|secuencia|planific|clase|consigna|trabajo pr[aá]ctico|cuestionario|libreto|tarea|diagn[oó]stic/i.test(p)) return p;
  return p.includes(IA_ENTEROS) ? p : `${p}\n\n${IA_ENTEROS}`;
}
function htmlPrivacidadIA(){
  const h = htmlPrivacidadIAV90();
  const lab = `<label class="cp-ck"><input type="checkbox" data-enteros="1"${enterosOn() ? " checked" : ""}> En los ejercicios con cálculos, pedir números enteros (sin decimales)</label>`;
  return h.replace(`<p class="hint"><b>El PIN no cifra los datos.</b>`, `${lab}\n    <p class="hint"><b>El PIN no cifra los datos.</b>`);
}
/* Valor entero «cómodo» dentro de un intervalo, o null si no hay ninguno adentro */
function cgEnteroEn(a, b){
  if (!(isFinite(a) && isFinite(b)) || a >= b) return null;
  const m = Math.round((a + b) / 2);
  if (m > a && m < b) return m;
  const c = Math.ceil(a + 1e-9); return c < b ? c : null;
}

