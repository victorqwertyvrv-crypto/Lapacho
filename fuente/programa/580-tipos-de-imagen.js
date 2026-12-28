/* ============================================================
   Versión 99: los seis tipos de imagen, más completos
   - Esquema: tres formas nuevas (clasificación, Venn y pirámide).
   - Mapa conceptual: disposición radial, con el concepto principal en el centro.
   - Línea de tiempo: «a escala» (los hechos separados según los años) y «períodos» (barras de un año a otro).
   - Infografía: tres diseños (lista, tarjetas, barras), íconos automáticos y cuatro colores.
   - Lámina: estilos cuaderno y afiche, más «Ejemplo» y «Para pensar».
   - En los seis tipos: rótulos y flechas propios (arrastrables) y versión en blanco y negro para fotocopiar.
   ============================================================ */
IX_FORMAS.push(["arbol", "Clasificación: categorías con ejemplos"], ["venn", "Semejanzas y diferencias (Venn)"], ["piramide", "Pirámide de niveles"]);
const IX_FORMAS_V99 = ["arbol", "venn", "piramide"];

/* ---------- Esquema: clasificación ---------- */
function ixArbol(S){
  const W = 800, cats = ixLineas(S.items).slice(0, 5).map(l => { const [a, ...r] = l.split(/:\s*/); return {c:a.trim(), e:r.join(":").split(/\s*[,;]\s*/).map(x => x.trim()).filter(Boolean).slice(0, 5)}; }).filter(c => c.c);
  if (!cats.length) throw new Error("Escribí las categorías, una por renglón: «categoría: ejemplo, ejemplo».");
  const n = cats.length, gap = 14, bw = Math.min(200, (W - 40 - (n - 1) * gap) / n), x0 = (W - (n * bw + (n - 1) * gap)) / 2;
  const raiz = ixCaja(W / 2, 56, 340, S.centro || "Clasificación", 0, {bold:true, fs:18, fondo:"#ffffff", borde:IX_VERDE, sw:2.5, maxL:2});
  const C = cats.map((c, i) => ixCaja(x0 + i * (bw + gap) + bw / 2, 190, bw, c.c, i, {bold:true, maxL:3}));
  let o = "", fondo = 0;
  C.forEach(c => { o += `<path d="M${W / 2} ${(raiz.y + raiz.h).toFixed(1)} V132 H${(c.x + c.w / 2).toFixed(1)} V${c.y.toFixed(1)}" fill="none" stroke="${IX_LINEA}" stroke-width="2"/>`; });
  cats.forEach((c, i) => {
    const cx = C[i].x + C[i].w / 2; let prev = C[i].y + C[i].h;
    c.e.forEach(e => { const k = ixCaja(cx, prev + 16 + 19, bw - 16, e, i, {maxL:2, fs:14, minH:38, fondo:"#ffffff", rx:19}); o += `<path d="M${cx.toFixed(1)} ${prev.toFixed(1)} V${k.y.toFixed(1)}" stroke="${IX_BORDES[i % 8]}" stroke-width="1.5"/>` + k.svg; prev = k.y + k.h; });
    fondo = Math.max(fondo, prev);
  });
  const H = Math.max(300, fondo + 30);
  o += raiz.svg + C.map(c => c.svg).join("");
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
/* ---------- Esquema: Venn ---------- */
function ixVenn(S){
  const W = 800, H = 520, A = ixLineas(S.items).slice(0, 5), B = ixLineas(S.items2).slice(0, 5), M = ixLineas(S.items3).slice(0, 5);
  if (!A.length && !B.length && !M.length) throw new Error("Escribí al menos una característica.");
  let o = `<ellipse cx="300" cy="294" rx="250" ry="196" fill="${IX_FONDOS[0]}" stroke="${IX_BORDES[0]}" stroke-width="3"/><ellipse cx="500" cy="294" rx="250" ry="196" fill="${IX_FONDOS[1]}" fill-opacity="0.55" stroke="${IX_BORDES[1]}" stroke-width="3"/><ellipse cx="300" cy="294" rx="250" ry="196" fill="none" stroke="${IX_BORDES[0]}" stroke-width="3"/>`;
  o += `<text x="170" y="74" text-anchor="middle" font-size="22" font-weight="700" fill="${IX_TINTA}">${ixE(S.col1 || "A")}</text><text x="630" y="74" text-anchor="middle" font-size="22" font-weight="700" fill="${IX_TINTA}">${ixE(S.col2 || "B")}</text><text x="400" y="158" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_SUAVE}">En común</text>`;
  const lista = (L, cx, max) => { let y = 196 - Math.max(0, L.length - 3) * 10, s = ""; L.forEach(t => { const T = ixTexto(cx, y, `• ${t}`, max, 2, `text-anchor="middle" font-size="15" fill="${IX_TINTA}"`, 18); s += T.svg; y += T.n * 18 + 12; }); return s; };
  o += lista(A, 165, 22) + lista(M, 400, 22) + lista(B, 635, 22);
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
/* ---------- Esquema: pirámide ---------- */
function ixPiramide(S){
  const W = 800, L = ixLineas(S.items).slice(0, 6);
  if (!L.length) throw new Error("Escribí los niveles, de la punta a la base.");
  const n = L.length, top = S.centro ? 80 : 40, alto = Math.min(78, 400 / n), base = 520, cx = 300, Ht = n * alto, hw = y => 52 + (base / 2 - 52) * (y - top) / Ht;
  let o = S.centro ? ixTexto(W / 2, 46, S.centro, 50, 1, `text-anchor="middle" font-size="22" font-weight="700" fill="${IX_TINTA}"`).svg : "";
  L.forEach((l, i) => {
    const [a, ...r] = l.split(/:\s+/), y0 = top + i * alto + (i ? 3 : 0), y1 = top + (i + 1) * alto - 3;
    o += `<path d="M${(cx - hw(y0)).toFixed(1)} ${y0.toFixed(1)} L${(cx + hw(y0)).toFixed(1)} ${y0.toFixed(1)} L${(cx + hw(y1)).toFixed(1)} ${y1.toFixed(1)} L${(cx - hw(y1)).toFixed(1)} ${y1.toFixed(1)}Z" fill="${IX_FONDOS[i % 8]}" stroke="${IX_BORDES[i % 8]}" stroke-width="2.5"/>`;
    const ym = (y0 + y1) / 2, ancho = hw(ym) * 2, chars = Math.max(6, Math.floor(ancho / 8.6)), T = wrapWords(a, chars, 2);
    T.forEach((t, j) => { o += `<text x="${cx}" y="${(ym + 6 - (T.length - 1) * 9 + j * 18).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">${ixE(t)}</text>`; });
    if (r.length){ const xd = cx + base / 2 + 26; o += `<path d="M${(cx + hw(ym) + 6).toFixed(1)} ${ym.toFixed(1)} H${xd - 8}" stroke="${IX_LINEA}" stroke-width="1.5" stroke-dasharray="4 4"/>` + ixTexto(xd, ym - 2, r.join(": "), 22, 2, `font-size="14" fill="${IX_SUAVE}"`, 17).svg; }
  });
  const H = Math.max(320, top + Ht + 30);
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixEsquemaV99(S){
  if (S.forma === "arbol") return ixArbol(S);
  if (S.forma === "venn") return ixVenn(S);
  if (S.forma === "piramide") return ixPiramide(S);
  return ixEsquemaV98(S);
}

/* ---------- Mapa conceptual radial ---------- */
function ixMapaV99(S){
  if (S.disp !== "radial") return ixMapaV98(S);
  const W = 800, H = 580, P = ixProposiciones(S.items, S.centro || "Tema");
  if (!P.length) throw new Error("Escribí al menos una relación: concepto | conector | concepto.");
  const ok = k => norm(k), nodos = new Map(), padre = new Map();
  P.forEach(p => { [p.a, p.b].forEach(n => { if (!nodos.has(ok(n))) nodos.set(ok(n), n); }); });
  const raiz = ok(P[0].a), nivel = new Map([[raiz, 0]]), orden = [raiz];
  for (let i = 0; i < orden.length; i++) P.filter(p => ok(p.a) === orden[i]).forEach(p => { const k = ok(p.b); if (!nivel.has(k)){ nivel.set(k, nivel.get(orden[i]) + 1); padre.set(k, orden[i]); orden.push(k); } });
  [...nodos.keys()].forEach(k => { if (!nivel.has(k)){ nivel.set(k, 1); padre.set(k, raiz); orden.push(k); } });
  const cx = W / 2, cy = H / 2, ang = new Map(), pos = new Map();
  const n1 = orden.filter(k => nivel.get(k) === 1);
  n1.forEach((k, i) => ang.set(k, -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, n1.length)));
  pos.set(raiz, ixCaja(cx, cy, 190, nodos.get(raiz), 0, {bold:true, fs:18, fondo:"#ffffff", borde:IX_VERDE, sw:2.5, maxL:3}));
  n1.forEach((k, i) => { const a = ang.get(k); pos.set(k, ixCaja(cx + 200 * Math.cos(a), cy + 140 * Math.sin(a), 140, nodos.get(k), IX_MAPA_NIV ? 1 : (i + 1) % 8, {maxL:3, fs:15})); });
  const resto = orden.filter(k => nivel.get(k) >= 2), porPadre = new Map();
  resto.forEach(k => { const p = padre.get(k); (porPadre.get(p) || porPadre.set(p, []).get(p)).push(k); });
  porPadre.forEach((hs, p) => {
    let base = ang.get(p); if (base == null) base = 0;
    hs.forEach((k, j) => { const a = base + (j - (hs.length - 1) / 2) * 0.5; ang.set(k, a); const pc = pos.get(p);
      let x = Math.max(66, Math.min(W - 66, cx + 335 * Math.cos(a))), y = Math.max(36, Math.min(H - 36, cy + 245 * Math.sin(a)));
      if (pc){ const px = pc.x + pc.w / 2, py = pc.y + pc.h / 2; if (Math.abs(x - px) < 140 && Math.abs(y - py) < 64){ x = Math.max(66, Math.min(W - 66, px + (j - (hs.length - 1) / 2) * 140)); y = py + (Math.sin(base) >= 0 ? 88 : -88); } }
      pos.set(k, ixCaja(x, y, 124, nodos.get(k), (IX_MAPA_NIV ? 2 : (orden.indexOf(k) + 2) % 8), {maxL:3, fs:14})); });
  });
  let o = ""; const etiquetas = [], ocup = [];
  P.forEach(p => {
    const A = pos.get(ok(p.a)), B = pos.get(ok(p.b)); if (!A || !B || A === B) return;
    o += ixFlechaCajas(A, B, IX_LINEA);
    if (p.c){ const dx = (B.x + B.w / 2) - (A.x + A.w / 2), dy = (B.y + B.h / 2) - (A.y + A.h / 2), my = (A.y + A.h / 2 + B.y + B.h / 2) / 2 - (Math.abs(dx) > Math.abs(dy) ? 38 : 0), w = p.c.length * 7.6 + 14; let mx = (A.x + A.w / 2 + B.x + B.w / 2) / 2;
      const choca = x => ocup.some(q => Math.abs(q[0] - x) < (q[1] + w) / 2 + 4 && Math.abs(q[2] - my) < 24);
      for (const d of [0, w / 2 + 8, -(w / 2 + 8), w + 16, -(w + 16)]) if (!choca(mx + d)){ mx += d; break; }
      ocup.push([mx, w, my]); etiquetas.push(`<rect x="${(mx - w / 2).toFixed(1)}" y="${(my - 12).toFixed(1)}" width="${w.toFixed(1)}" height="22" rx="6" fill="#ffffff"/><text x="${mx.toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle" font-size="14" font-style="italic" fill="${IX_SUAVE}">${ixE(p.c)}</text>`); }
  });
  o += [...pos.values()].map(c => c.svg).join("") + etiquetas.join("");
  return {svg:ixSvg(W, H, o), w:W, h:H};
}

/* ---------- Línea de tiempo: a escala y períodos ---------- */
const ixAnio = t => { const m = String(t || "").trim().match(/^(-?\d{1,4})$/); return m ? +m[1] : null; };
function ixPaso(min, max, n){ const r = Math.max(1, max - min); for (const s of [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000]) if (r / s <= n) return s; return 1000; }
function ixEje(o, a0, a1, X, y){
  const s = ixPaso(a0, a1, 9); let r = `<line x1="${X(a0).toFixed(1)}" y1="${y}" x2="${(X(a1) + 10).toFixed(1)}" y2="${y}" stroke="${IX_TINTA}" stroke-width="3"/>` + ixFlecha(X(a1) - 4, y, X(a1) + 22, y, IX_TINTA);
  for (let t = Math.ceil(a0 / s) * s; t <= a1; t += s) r += `<path d="M${X(t).toFixed(1)} ${y - 6} V${y + 6}" stroke="${IX_TINTA}" stroke-width="2"/><text x="${X(t).toFixed(1)}" y="${y + 24}" text-anchor="middle" font-size="13" fill="${IX_SUAVE}">${t}</text>`;
  return o + r;
}
function ixPeriodos(S){
  const W = 800, ev = ixLineas(S.items).slice(0, 10).map(l => {
    const p = l.split(/\s*\|\s*/), f = p[0] || "", t = p.slice(1).join(" ") || "", m = f.match(/^(-?\d{1,4})\s*(?:-|–|a|al|hasta)\s*(-?\d{1,4})$/);
    if (m) return {a:+m[1], b:+m[2], t, f:`${m[1]}–${m[2]}`};
    const y = ixAnio(f); return y == null ? null : {a:y, b:y, t, f:String(y), punto:true};
  }).filter(Boolean).map(e => e.a > e.b ? {...e, a:e.b, b:e.a} : e);
  if (!ev.length) throw new Error("Escribí períodos con años: «1810-1816 | Guerras de independencia», o hechos: «1816 | Independencia».");
  const a0 = Math.min(...ev.map(e => e.a)), a1 = Math.max(...ev.map(e => e.b)), pad = Math.max(1, Math.round((a1 - a0) * 0.04));
  const lo = a0 - pad, hi = a1 + pad, X = v => 50 + (v - lo) * (W - 120) / Math.max(1, hi - lo);
  const carriles = [], pon = (x0, x1) => { let i = carriles.findIndex(f => f < x0 - 10); if (i < 0){ carriles.push(0); i = carriles.length - 1; } carriles[i] = x1; return i; };
  const items = [...ev].sort((p, q) => p.a - q.a).map((e, k) => {
    const lab = `${e.t} (${e.f})`, wl = lab.length * 7.4 + 12, xa = X(e.a), xb = Math.max(X(e.b), xa + 8);
    const dentro = !e.punto && xb - xa >= wl, fin = (e.punto ? xa + 14 : xb + 6) + wl, izq = !dentro && fin > W - 10;
    const x0 = izq ? xa - wl - 10 : xa - (e.punto ? 10 : 0), x1 = dentro ? xb : izq ? xb : fin;
    return {...e, k, lab, xa, xb, dentro, izq, c:pon(x0, x1)};
  });
  const y0 = 50, fila = 50, ejeY = y0 + carriles.length * fila + 20, H = ejeY + 50;
  let o = ixEje("", lo, hi, X, ejeY);
  items.forEach(e => {
    const y = y0 + e.c * fila, col = IX_BORDES[e.k % 8];
    o += `<path d="M${e.xa.toFixed(1)} ${y + 26} V${ejeY}" stroke="${col}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
    if (e.punto){ o += `<circle cx="${e.xa.toFixed(1)}" cy="${y + 13}" r="9" fill="${col}" stroke="#ffffff" stroke-width="2"/><text x="${(e.izq ? e.xa - 16 : e.xa + 16).toFixed(1)}" y="${y + 18}"${e.izq ? ' text-anchor="end"' : ""} font-size="14" fill="${IX_TINTA}">${ixE(e.lab)}</text>`; return; }
    o += `<path d="M${e.xb.toFixed(1)} ${y + 26} V${ejeY}" stroke="${col}" stroke-width="1.2" stroke-dasharray="4 4"/><rect x="${e.xa.toFixed(1)}" y="${y}" width="${(e.xb - e.xa).toFixed(1)}" height="26" rx="6" fill="${IX_FONDOS[e.k % 8]}" stroke="${col}" stroke-width="2"/>`;
    o += `<text x="${(e.dentro ? e.xa + 8 : e.izq ? e.xa - 8 : e.xb + 8).toFixed(1)}" y="${y + 18}"${e.izq ? ' text-anchor="end"' : ""} font-size="14"${e.dentro ? ' font-weight="700"' : ""} fill="${IX_TINTA}">${ixE(e.lab)}</text>`;
  });
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixTiempoEscala(S){
  const W = 800, ev = ixLineas(S.items).slice(0, 10).map(l => { const p = l.split(/\s*\|\s*/); return {a:ixAnio(p[0]), f:p[0], h:p.slice(1).join(" ")}; });
  if (!ev.length || ev.some(e => e.a == null)) return ixLineaV98(S);
  const a0 = Math.min(...ev.map(e => e.a)), a1 = Math.max(...ev.map(e => e.a)), pad = Math.max(1, Math.round((a1 - a0) * 0.05)), lo = a0 - pad, hi = a1 + pad;
  const X = v => 50 + (v - lo) * (W - 120) / Math.max(1, hi - lo), y0 = 250;
  let o = ixEje("", lo, hi, X, y0); const ult = {up:[-1e9, -1e9, -1e9], dn:[-1e9, -1e9, -1e9]};
  [...ev].sort((p, q) => p.a - q.a).forEach((e, i) => {
    const x = X(e.a), lado = i % 2 ? "dn" : "up", U = ult[lado]; let lv = U.findIndex(v => x - v > 170); if (lv < 0) lv = U.indexOf(Math.min(...U)); U[lv] = x;
    const col = IX_BORDES[i % 8], d = 40 + lv * 62, yy = lado === "up" ? y0 - d : y0 + d + 26;
    o += `<line x1="${x.toFixed(1)}" y1="${y0}" x2="${x.toFixed(1)}" y2="${(lado === "up" ? yy + 8 : yy - 30).toFixed(1)}" stroke="${col}" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${y0}" r="8" fill="${col}" stroke="#ffffff" stroke-width="2"/>`;
    o += `<text x="${x.toFixed(1)}" y="${(lado === "up" ? yy - 18 : yy - 12).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${IX_TINTA}">${ixE(e.f)}</text>` + ixTexto(Math.max(70, Math.min(W - 70, x)), lado === "up" ? yy : yy + 6, e.h, 18, 2, `text-anchor="middle" font-size="13" fill="${IX_TINTA}"`, 16).svg;
  });
  const H = 520;
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixLineaV99(S){
  if (S.modo === "periodos") return ixPeriodos(S);
  if (S.modo === "tiempo" && S.escala) return ixTiempoEscala(S);
  return ixLineaV98(S);
}

/* ---------- Infografía: íconos, diseños y colores ---------- */
const IX_TONOS = {verde:["Verde", "#1f6b52"], azul:["Azul", "#1f5fbf"], naranja:["Naranja", "#b9531f"], violeta:["Violeta", "#5a3fb5"]};
const IX_ICONOS = [
  [/agua|lluvia|rio|litros?|\bml\b|liquid/, (x, y, c) => `<path d="M${x} ${y - 20} q16 20 16 30 a16 16 0 0 1 -32 0 q0 -10 16 -30z" fill="${c}"/>`],
  [/energia|electric|luz|\bw\b|watt|voltaje|corriente|rayo/, (x, y, c) => `<path d="M${x + 4} ${y - 22} l-16 26 h12 l-6 20 l18 -28 h-12z" fill="${c}"/>`],
  [/personas?|habitantes|estudiantes|poblacion|alumnos|gente|adult/, (x, y, c) => `<circle cx="${x}" cy="${y - 12}" r="9" fill="${c}"/><path d="M${x - 16} ${y + 20} q0 -20 16 -20 q16 0 16 20z" fill="${c}"/>`],
  [/tiempo|anos?\b|dias?\b|horas?|minutos?|segundos?|\bs\b|\bh\b|siglo|periodo/, (x, y, c) => `<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="${c}" stroke-width="4"/><path d="M${x} ${y - 10} V${y} l8 6" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`],
  [/\$|precio|dinero|pesos|costo|salario|cuota/, (x, y, c) => `<circle cx="${x}" cy="${y}" r="18" fill="${c}"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#ffffff">$</text>`],
  [/planta|hoja|arbol|cultivo|semilla|bosque|yunga|cana/, (x, y, c) => `<path d="M${x - 14} ${y + 16} q-4 -30 26 -36 q4 30 -26 36z" fill="${c}"/><path d="M${x - 14} ${y + 16} l18 -22" stroke="#ffffff" stroke-width="2"/>`],
  [/temperatura|°c|calor|grados|frio|termic/, (x, y, c) => `<rect x="${x - 5}" y="${y - 20}" width="10" height="28" rx="5" fill="none" stroke="${c}" stroke-width="3"/><circle cx="${x}" cy="${y + 12}" r="8" fill="${c}"/>`],
  [/distancia|\bkm\b|\bm\b|metros|altura|largo|longitud|\bcm\b/, (x, y, c) => `<rect x="${x - 20}" y="${y - 8}" width="40" height="16" rx="3" fill="none" stroke="${c}" stroke-width="3"/><path d="M${x - 10} ${y - 8} v6 M${x} ${y - 8} v8 M${x + 10} ${y - 8} v6" stroke="${c}" stroke-width="2.5"/>`],
  [/corazon|sangre|latidos|pulso|salud/, (x, y, c) => ixCorazon(x, y - 2, 0.6).replace(/fill="[^"]*"/, `fill="${c}"`)],
  [/planeta|sol\b|tierra|luna|espacio|estrella|orbita/, (x, y, c) => `<circle cx="${x}" cy="${y}" r="12" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="none" stroke="${c}" stroke-width="2.5"/>`],
  [/%|porcentaje|por ciento|parte/, (x, y, c) => `<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="${c}" stroke-width="4"/><path d="M${x} ${y} V${y - 18} A18 18 0 0 1 ${x + 17} ${y + 6}Z" fill="${c}"/>`]
];
const ixIcono = (txt, x, y, c) => { const n = norm(txt || ""); const I = IX_ICONOS.find(([re]) => re.test(n)); return I ? I[1](x, y, c) : `<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="${c}" stroke-width="3.5"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="${c}">i</text>`; };
const ixBloques = S => ixLineas(S.items).slice(0, 6).map(l => { const p = l.split(/\s*\|\s*/); return p.length >= 3 ? {d:p[0], t:p[1], x:p.slice(2).join(" ")} : p.length === 2 ? {d:"", t:p[0], x:p[1]} : {d:"", t:p[0], x:""}; });
const ixNumero = d => { const m = String(d || "").replace(/\s/g, "").match(/^-?[\d.]+(?:,\d+)?/); if (!m) return null; const v = parseFloat(m[0].replace(/\./g, "").replace(",", ".")); return Number.isFinite(v) ? v : null; };
function ixInfoCabeza(S, W, tono){
  let o = `<rect width="${W}" height="128" fill="${tono}"/>` + ixTexto(40, 62, S.titulo2 || "Infografía", 40, 2, `font-size="30" font-weight="700" fill="#ffffff"`, 34).svg;
  if (S.sub) o += ixTexto(40, 112, S.sub, 72, 1, `font-size="17" fill="#eef4f1"`).svg;
  return o;
}
function ixInfografiaV99(S){
  const tono = (IX_TONOS[S.tono] || IX_TONOS.verde)[1], dis = S.diseno || "lista";
  if (dis === "lista"){
    const R = ixInfografiaV98(S), B = ixBloques(S); let svg = R.svg.replace(`<rect width="800" height="128" fill="${IX_VERDE}"/>`, `<rect width="800" height="128" fill="${tono}"/>`);
    let y = 160, ic = ""; B.forEach((b, i) => { const h = Math.max(104, wrapWords(b.x, 58, 4).length * 20 + 64); ic += ixIcono(`${b.t} ${b.x} ${b.d}`, 728, y + h / 2, IX_BORDES[i % 8]); y += h + 16; });
    return {...R, svg:svg.replace(/<\/svg>\s*$/, ic + "</svg>")};
  }
  const W = 800, B = ixBloques(S);
  if (!B.length) throw new Error("Escribí al menos un bloque: dato | título | texto.");
  let o = ixInfoCabeza(S, W, tono), H;
  if (dis === "barras"){
    const V = B.map(b => ixNumero(b.d)), max = Math.max(...V.filter(v => v != null && v > 0), 0);
    if (!max) throw new Error("Para las barras, el primer dato de cada renglón tiene que ser un número (dato | unidad | texto).");
    let y = 168; const x0 = 300, ancho = 330;
    o += `<text x="40" y="${y}" font-size="14" fill="${IX_SUAVE}">Comparación de los datos (las barras son proporcionales)</text>`; y += 26;
    B.forEach((b, i) => {
      const v = V[i], col = IX_BORDES[i % 8], w = v != null && v > 0 ? Math.max(4, v / max * ancho) : 0, et = b.x || b.t;
      o += ixIcono(`${b.t} ${b.x} ${b.d}`, 62, y + 22, col) + ixTexto(96, y + 18, et, 24, 2, `font-size="15" fill="${IX_TINTA}"`, 18).svg;
      o += `<rect x="${x0}" y="${y + 6}" width="${ancho}" height="32" rx="6" fill="${IX_FONDOS[i % 8]}"/>` + (w ? `<rect x="${x0}" y="${y + 6}" width="${w.toFixed(1)}" height="32" rx="6" fill="${col}"/>` : "");
      o += `<text x="${(x0 + w + 10).toFixed(1)}" y="${y + 28}" font-size="16" font-weight="700" fill="${IX_TINTA}">${ixE(`${b.d} ${b.x ? b.t : ""}`.trim())}</text>`;
      y += 62;
    });
    H = y + (S.fuente ? 50 : 20);
  } else {
    const cw = (W - 80) / 2, alt = B.map(b => 120 + Math.min(5, wrapWords(b.x, 38, 5).length) * 19), filas = Math.ceil(B.length / 2);
    let y = 160;
    for (let f = 0; f < filas; f++){
      const h = Math.max(alt[f * 2], alt[f * 2 + 1] || 0);
      [0, 1].forEach(c => { const i = f * 2 + c, b = B[i]; if (!b) return; const x = 30 + c * (cw + 20), col = IX_BORDES[i % 8];
        o += `<rect x="${x}" y="${y}" width="${cw}" height="${h}" rx="16" fill="${IX_FONDOS[i % 8]}"/><rect x="${x}" y="${y}" width="${cw}" height="8" rx="4" fill="${col}"/>` + ixIcono(`${b.t} ${b.x} ${b.d}`, x + 40, y + 50, col);
        o += `<text x="${x + 76}" y="${y + 60}" font-size="${(b.d || "").length > 6 ? 24 : 32}" font-weight="700" fill="${col}">${ixE(b.d || String(i + 1))}</text>`;
        o += ixTexto(x + 20, y + 98, b.t, 30, 1, `font-size="18" font-weight="700" fill="${IX_TINTA}"`).svg + ixTexto(x + 20, y + 122, b.x, 38, 5, `font-size="15" fill="${IX_TINTA}"`, 19).svg; });
      y += h + 20;
    }
    H = y + (S.fuente ? 36 : 4);
  }
  if (S.fuente) o += ixTexto(30, H - 22, `Fuente: ${S.fuente}`, 90, 1, `font-size="13" fill="${IX_SUAVE}"`).svg;
  return {svg:ixSvg(W, H, o), w:W, h:H};
}

/* ---------- Lámina: estilos, ejemplo y pregunta para pensar ---------- */
const IX_ESTILOS_LAM = [["verde", "Pizarrón verde"], ["blanca", "Pizarra blanca (mejor para imprimir)"], ["cuaderno", "Hoja de carpeta"], ["afiche", "Afiche de colores"]];
function ixLamina(S){
  const W = 800, est = IX_ESTILOS_LAM.some(e => e[0] === S.estilo) ? S.estilo : "verde";
  const P0 = {verde:{tiza:"#f3f1e7", ac:"#f6d86b", lin:"#3f6b58"}, blanca:{tiza:IX_TINTA, ac:IX_VERDE, lin:"#dfe5e2"}, cuaderno:{tiza:"#1f3a7a", ac:"#c4402f", lin:"#c9d6ea"}, afiche:{tiza:IX_TINTA, ac:"#b9531f", lin:"#ead2b4"}}[est];
  const ideas = ixLineas(S.items).slice(0, 6), F = ixLineas(S.formulas).slice(0, 3), P = String(S.palabras || "").split(/[,;\n]/).map(x => x.trim()).filter(Boolean).slice(0, 6);
  const ej = String(S.ejemplo || "").trim(), pen = String(S.pensar || "").trim();
  if (!ideas.length && !F.length) throw new Error("Escribí al menos una idea clave o una fórmula.");
  let o = "", y = 130;
  const conF = F.length > 0, colW = conF ? 420 : W - 120;
  let cuerpo = `<text x="50" y="${y}" font-size="19" font-weight="700" fill="${P0.ac}">Ideas clave</text>`; y += 30;
  ideas.forEach(t => { const T = ixTexto(76, y, t, Math.floor(colW / 9.4), 3, `font-size="17" fill="${P0.tiza}"`, 22); cuerpo += `<circle cx="60" cy="${y - 6}" r="4" fill="${P0.ac}"/>` + T.svg; y += T.n * 22 + 10; });
  let fy = 130;
  if (conF){ const fx0 = 510, fw = W - fx0 - 40; cuerpo += `<text x="${fx0}" y="${fy}" font-size="19" font-weight="700" fill="${P0.ac}">Fórmulas</text>`; fy += 22; F.forEach(f => { const R = ixFormulaEn(f, fx0, fy, fw, P0.tiza); cuerpo += R.svg; fy += R.h + 22; }); cuerpo += `<line x1="485" y1="120" x2="485" y2="${Math.max(y, fy) - 6}" stroke="${P0.lin}" stroke-width="2"/>`; }
  y = Math.max(y, fy, est === "verde" || est === "blanca" ? 0 : 0) + 8;
  if (ej){ const L = wrapWords(ej, 78, 4), h = L.length * 22 + 46; cuerpo += `<rect x="44" y="${y}" width="${W - 88}" height="${h}" rx="10" fill="none" stroke="${P0.ac}" stroke-width="2" stroke-dasharray="8 5"/><text x="62" y="${y + 26}" font-size="16" font-weight="700" fill="${P0.ac}">${ixE(S.ejTit || "Ejemplo")}</text>`; L.forEach((l, i) => { cuerpo += `<text x="62" y="${y + 50 + i * 22}" font-size="16" fill="${P0.tiza}">${ixE(l)}</text>`; }); y += h + 16; }
  if (pen){ const L = wrapWords(pen, 70, 2); cuerpo += `<circle cx="62" cy="${y + 12}" r="15" fill="${P0.ac}"/><text x="62" y="${y + 19}" text-anchor="middle" font-size="19" font-weight="700" fill="${est === "verde" ? "#1f3d30" : "#ffffff"}">?</text><text x="88" y="${y + 18}" font-size="16" font-weight="700" fill="${P0.ac}">Para pensar:</text>`; L.forEach((l, i) => { cuerpo += `<text x="196" y="${y + 18 + i * 22}" font-size="16" font-style="italic" fill="${P0.tiza}">${ixE(l)}</text>`; }); y += L.length * 22 + 20; }
  if (String(S.error || "").trim()){ const L = wrapWords(String(S.error).trim(), 74, 3), h = L.length * 22 + 44, oscuro = est === "verde"; cuerpo += `<rect x="44" y="${y}" width="${W - 88}" height="${h}" rx="10" fill="${oscuro ? "#40302c" : "#fdecec"}" stroke="#c4402f" stroke-width="2"/><circle cx="66" cy="${y + 20}" r="11" fill="#c4402f"/><path d="M61 ${y + 15} l10 10 M71 ${y + 15} l-10 10" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/><text x="86" y="${y + 26}" font-size="16" font-weight="700" fill="${oscuro ? "#ff9b8f" : "#c4402f"}">Error frecuente</text>`; L.forEach((l, i) => { cuerpo += `<text x="62" y="${y + 52 + i * 22}" font-size="16" fill="${P0.tiza}">${ixE(l)}</text>`; }); y += h + 16; }
  if (P.length){ y += 6; cuerpo += `<text x="50" y="${y + 22}" font-size="17" font-weight="700" fill="${P0.ac}">Palabras clave:</text>`; let x = 190; P.forEach(p => { const w = p.length * 9.2 + 26; if (x + w > W - 40) return; cuerpo += `<rect x="${x}" y="${y}" width="${w}" height="32" rx="16" fill="none" stroke="${P0.tiza}" stroke-width="1.8"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="16" fill="${P0.tiza}">${ixE(p)}</text>`; x += w + 10; }); y += 40; }
  const H = Math.max(540, y + 40);
  if (est === "verde") o = `<rect x="0" y="0" width="${W}" height="${H}" fill="#8a5a2b"/><rect x="16" y="16" width="${W - 32}" height="${H - 32}" rx="4" fill="#1f3d30"/>`;
  else if (est === "blanca") o = `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="10" fill="#ffffff" stroke="#9aa5a0" stroke-width="6"/>`;
  else if (est === "cuaderno"){ o = `<rect width="${W}" height="${H}" fill="#ffffff"/>`; for (let ly = 104; ly < H - 10; ly += 28) o += `<line x1="0" y1="${ly}" x2="${W}" y2="${ly}" stroke="#d6e2f3" stroke-width="1.2"/>`; o += `<line x1="36" y1="0" x2="36" y2="${H}" stroke="#e8a0a0" stroke-width="2"/>`; [120, H / 2, H - 120].forEach(cy => { o += `<circle cx="16" cy="${cy}" r="7" fill="#f3f1e7" stroke="#c9d3cf"/>`; }); }
  else o = `<rect width="${W}" height="${H}" fill="#fdf3dc"/><rect width="${W}" height="96" fill="#f47230"/><circle cx="${W - 60}" cy="${H - 50}" r="90" fill="#f2a600" opacity="0.15"/>`;
  const tt = est === "afiche" ? "#ffffff" : P0.tiza;
  o += ixTexto(W / 2, est === "afiche" ? 62 : 70, S.titulo2 || "Síntesis", 44, 1, `text-anchor="middle" font-size="32" font-weight="700" fill="${tt}"`).svg;
  if (est !== "afiche") o += `<path d="M${W / 2 - 180} 86 q180 10 360 0" fill="none" stroke="${P0.ac}" stroke-width="3" stroke-linecap="round"/>`;
  return {svg:ixSvg(W, H, o + cuerpo, est === "verde" ? "#8a5a2b" : "#ffffff"), w:W, h:H};
}

/* ---------- Campos nuevos en el editor ---------- */
function ixCamposV99c(S){
  if (S.tipo === "esquema" && IX_FORMAS_V99.includes(S.forma)){
    const f = S.forma, sel = ixCampo("forma", "Forma", ixSel("forma", f, IX_FORMAS));
    if (f === "arbol") return sel + ixCampo("centro", "Qué se clasifica", ixIn("centro", S.centro, "Ej.: Los animales vertebrados")) + ixCampo("items", "Categorías, una por renglón: «categoría: ejemplo, ejemplo» (hasta 5)", ixTa("items", S.items, 6, "Mamíferos: perro, ballena, murciélago\nAves: hornero, cóndor, pingüino"));
    if (f === "venn") return sel + `<div class="cgx-2">${ixCampo("col1", "Primero", ixIn("col1", S.col1, "Ej.: Planta"))}${ixCampo("col2", "Segundo", ixIn("col2", S.col2, "Ej.: Animal"))}</div>` + ixCampo("items", "Solo del primero (una por renglón)", ixTa("items", S.items, 4)) + ixCampo("items3", "En común (una por renglón)", ixTa("items3", S.items3, 3)) + ixCampo("items2", "Solo del segundo (una por renglón)", ixTa("items2", S.items2, 4));
    return sel + ixCampo("centro", "Título (opcional)", ixIn("centro", S.centro)) + ixCampo("items", "Niveles, de la punta a la base (podés agregar «nivel: detalle»; hasta 6)", ixTa("items", S.items, 6, "Consumidores terciarios: pocos\nConsumidores secundarios\nConsumidores primarios\nProductores: la base"));
  }
  let h = ixCamposV92b(S);
  if (S.tipo === "mapa") h += ixCampo("disp", "Disposición", ixSel("disp", S.disp || "arbol", [["arbol", "De arriba hacia abajo"], ["radial", "Radial: el concepto principal en el centro"]])) + ixCampo("colores", "Colores", ixSel("colores", S.colores || "variados", [["variados", "Cada concepto de un color"], ["nivel", "Un color por nivel"]]));
  if (S.tipo === "linea"){
    h = h.replace(/(<select id="ixf-modo">[\s\S]*?)(<\/select>)/, `$1<option value="periodos"${S.modo === "periodos" ? " selected" : ""}>Períodos y hechos a escala (barras)</option>$2`);
    if (S.modo === "periodos") h = h.replace(/<label for="ixf-items">[^<]*<\/label>/, `<label for="ixf-items">Períodos: «1810-1816 | texto». También hechos sueltos: «1816 | texto» (hasta 10)</label>`).replace(/(<textarea id="ixf-items"[^>]*?)( placeholder="[^"]*")?>/, `$1 placeholder="1810-1816 | Guerras de independencia&#10;1816 | Declaración de la Independencia&#10;1820-1831 | Anarquía y guerras civiles">`);
    if (S.modo === "tiempo") h += `<label class="cond-check"><input type="checkbox" id="ixf-escala"${S.escala ? " checked" : ""}> A escala: separar los hechos según los años que pasaron entre ellos</label>`;
  }
  if (S.tipo === "infografia") h = ixCampo("diseno", "Diseño", ixSel("diseno", S.diseno || "lista", [["lista", "Bloques en lista"], ["grilla", "Tarjetas en dos columnas"], ["barras", "Barras para comparar los datos"], ["picto", "Pictograma: de cada 10…"]])) + ixCampo("tono", "Color", ixSel("tono", S.tono || "verde", Object.entries(IX_TONOS).map(([k, v]) => [k, v[0]]))) + h;
  if (S.tipo === "lamina"){
    h = h.replace(/<select id="ixf-estilo">[\s\S]*?<\/select>/, ixSel("estilo", S.estilo || "verde", IX_ESTILOS_LAM));
    h += ixCampo("ejemplo", "Ejemplo (opcional): un caso resuelto o un ejemplo de la vida diaria", ixTa("ejemplo", S.ejemplo, 2)) + ixCampo("pensar", "Para pensar (opcional): una pregunta para el cierre", ixIn("pensar", S.pensar)) + ixCampo("error", "Error frecuente (opcional): una idea equivocada que conviene aclarar", ixTa("error", S.error, 2));
  }
  return h;
}
function ixDesdeForm(){
  const S = ixDesdeFormV98(), v = id => ($("ixf-" + id) || {}).value, ch = id => { const e = $("ixf-" + id); return e ? e.checked : undefined; };
  ["items3", "disp", "diseno", "tono", "ejemplo", "pensar", "colores", "orient", "error"].forEach(k => { const x = v(k); if (x !== undefined) S[k] = x; });
  const e = ch("escala"); if (e !== undefined) S.escala = e;
  const b = ch("byn"); if (b !== undefined) S.byn = b;
  return S;
}
function ixCampos(S){
  return ixCamposV98(S) + `<label class="cond-check ix-byn"><input type="checkbox" id="ixf-byn"${S.byn ? " checked" : ""}> En blanco y negro, para fotocopiar</label>`;
}

/* ---------- Para completar: las formas nuevas ---------- */
function ixParaCompletarV99(S){
  const banco = [];
  if (S.tipo === "esquema" && S.forma === "arbol"){
    let k = 0; const items = ixLineas(S.items).map(l => { const [a, ...r] = l.split(/:\s*/); const E = r.join(":").split(/\s*[,;]\s*/).filter(Boolean).map(e => (k++ % 2) ? (banco.push(e), IX_BLANCO.slice(0, 10)) : e); return E.length ? `${a}: ${E.join(", ")}` : a; });
    return {S2:{...S, items:items.join("\n")}, banco};
  }
  if (S.tipo === "esquema" && (S.forma === "venn" || S.forma === "piramide")){
    const tapa = (t, i) => { if (i % 2 === 0) return t; const [a, ...r] = t.split(/:\s+/); banco.push(a); return r.length ? `${IX_BLANCO.slice(0, 10)}: ${r.join(": ")}` : IX_BLANCO.slice(0, 10); };
    const f = k => ixLineas(S[k]).map(tapa).join("\n");
    return {S2:{...S, items:f("items"), items2:f("items2"), items3:f("items3")}, banco};
  }
  if (S.tipo === "linea" && S.modo === "periodos"){
    const L = ixLineas(S.items).map((l, i) => { const p = l.split(/\s*\|\s*/); if (i % 2 && p[1]){ banco.push(p.slice(1).join(" ")); return `${p[0]} | ${IX_BLANCO.slice(0, 10)}`; } return l; });
    return {S2:{...S, items:L.join("\n")}, banco};
  }
  return ixParaCompletarV98(S);
}

/* ---------- Rótulos propios en todos los tipos, y blanco y negro ---------- */
function ixArmar(S){
  let R = ixArmarV98(S);
  if (S.tipo !== "ilustracion" && (S.extra || []).length) R = {...R, svg:R.svg.replace(/<\/svg>\s*$/, ixExtrasSvg(S.extra, R.w, R.h) + "</svg>")};
  if (S.byn) R = {...R, svg:R.svg.replace(/^(<svg[^>]*>)/, `$1<defs><filter id="ix-byn"><feColorMatrix type="saturate" values="0"/></filter></defs><g filter="url(#ix-byn)">`).replace(/<\/svg>\s*$/, "</g></svg>")};
  return R;
}
function ixAltV99(S){
  let a = ixAltV98(S);
  if (S.tipo === "esquema" && S.forma === "arbol") a = `Clasificación de ${S.centro || "un tema"}: ${ixLineas(S.items).join("; ")}.`;
  else if (S.tipo === "esquema" && S.forma === "venn") a = `Diagrama de Venn que compara ${S.col1 || "A"} y ${S.col2 || "B"}. Solo ${S.col1 || "A"}: ${ixLineas(S.items).join("; ") || "—"}. En común: ${ixLineas(S.items3).join("; ") || "—"}. Solo ${S.col2 || "B"}: ${ixLineas(S.items2).join("; ") || "—"}.`;
  else if (S.tipo === "esquema" && S.forma === "piramide") a = `Pirámide${S.centro ? ` de ${S.centro}` : ""}, de la punta a la base: ${ixLineas(S.items).join("; ")}.`;
  else if (S.tipo === "linea" && S.modo === "periodos") a = `Línea de tiempo con períodos: ${ixLineas(S.items).map(x => x.replace(/\s*\|\s*/, ": ")).join("; ")}.`;
  if (S.tipo !== "ilustracion"){ const L = (S.extra || []).map(r => String(r.t || "").trim()).filter(Boolean); if (L.length) a += ` Rótulos agregados: ${L.join("; ")}.`; }
  return a;
}
function ixRender(){
  ixRenderV98();
  const v = document.querySelector("#ixf-panel .cgx-vista");
  if (v && IX.spec && !$("ix-rp")){ v.insertAdjacentHTML("beforeend", `<div class="ix-rp" id="ix-rp"><p class="ix-rp-t">Rótulos y flechas propios</p><p class="hint" id="ix-rp-h" aria-live="polite"></p><ol class="ix-rp-l"></ol><button type="button" class="btn btn-sm" data-ixrp="add">Agregar un rótulo</button></div>`); ixRpPintar(); }
}
CT_RUTAS.push({id:"imagen-byn", t:"Imagen en blanco y negro para fotocopiar", d:"Cualquier imagen armada en Lapacho, en escala de grises.", a:() => abrirImagenLapacho(), p:[[/blanco y negro|fotocopia|escala de grises|para imprimir sin color/, 6]]});
CT_RUTAS.push({id:"esquema-formas", t:"Clasificación, Venn o pirámide", d:"Esquemas para clasificar, comparar semejanzas y diferencias o mostrar niveles.", a:() => abrirImagenLapacho("esquema"), p:[[/diagrama de venn|\bvenn\b|semejanzas y diferencias|clasificacion|cuadro de clasificacion|piramide/, 6]]});
function init112(){
  try {
    document.addEventListener("change", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.id === "ixf-forma" && IX_FORMAS_V99.includes(t.value) && IX.spec){
        const S = ixDesdeForm(), tema = ixTema();
        if (t.value === "arbol" && !/:/.test(S.items || "")) S.items = ixLineas(S.items).slice(0, 4).map(x => `${x}: ejemplo 1, ejemplo 2`).join("\n");
        if (t.value === "venn" && !S.items3){ S.col1 = S.col1 || "Primero"; S.col2 = S.col2 || "Segundo"; S.items3 = "Algo que comparten"; }
        if (t.value === "piramide" && !S.centro) S.centro = tema;
        IX.spec = S; const c = $("ixf-campos"); if (c) c.innerHTML = ixCampos(S); ixPrevia();
      }
    });
  } catch (err) { registrarError("init112", err, "aviso"); }
}

/* ============================================================
   Versión 100: sinóptico, tabla, pictograma, línea vertical y más
   - Esquema: cuadro sinóptico con llaves y cuadro de doble entrada (tabla).
   - Mapa conceptual: un color por nivel.
   - Línea de tiempo y secuencia: orientación vertical.
   - Infografía: pictograma («7 de cada 10»).
   - Lámina: recuadro de «error frecuente».
   - Galería: «Duplicar» una imagen armada en Lapacho (por ejemplo, para tener la versión completa y la de completar).
   ============================================================ */
IX_FORMAS.push(["sinoptico", "Cuadro sinóptico (con llaves)"], ["tabla", "Cuadro de doble entrada (tabla)"]);
var IX_MAPA_NIV = false;

/* ---------- Cuadro sinóptico ---------- */
function ixLlave(x, y0, y1, col){
  const w = Math.min(14, (y1 - y0) / 4), ym = (y0 + y1) / 2, xm = x + w / 2;
  return `<path d="M${x + w} ${y0} Q${xm} ${y0} ${xm} ${y0 + w} V${ym - w} Q${xm} ${ym} ${x} ${ym} Q${xm} ${ym} ${xm} ${ym + w} V${y1 - w} Q${xm} ${y1} ${x + w} ${y1}" fill="none" stroke="${col || IX_TINTA}" stroke-width="2.5" stroke-linecap="round"/>`;
}
function ixSinoptico(S){
  const W = 800, G = ixLineas(S.items).slice(0, 6).map(l => { const [a, ...r] = l.split(/:\s*/); return {c:a.trim(), d:r.join(":").split(/\s*[,;]\s*/).map(x => x.trim()).filter(Boolean).slice(0, 6)}; }).filter(g => g.c);
  if (!G.length) throw new Error("Escribí las partes, una por renglón: «parte: detalle, detalle».");
  const alto = G.map(g => Math.max(46, g.d.reduce((s, d) => s + wrapWords(d, 40, 2).length * 18 + 8, 0) + 8));
  const top = 30, gap = 18, tot = alto.reduce((a, b) => a + b, 0) + gap * (G.length - 1), H = Math.max(200, top * 2 + tot);
  let o = "", y = top + (H - top * 2 - tot) / 2;
  const raiz = ixCaja(95, H / 2, 160, S.centro || "Tema", 0, {bold:true, fs:17, fondo:"#ffffff", borde:IX_VERDE, sw:2.5, maxL:5});
  o += ixLlave(184, y, y + tot, IX_TINTA);
  G.forEach((g, i) => {
    const h = alto[i], cy = y + h / 2, col = IX_BORDES[i % 8];
    o += ixCaja(290, cy, 170, g.c, i, {bold:true, maxL:3, fs:15}).svg;
    if (g.d.length){
      o += ixLlave(386, y + 2, y + h - 2, col);
      let yy = y + (h - g.d.reduce((s, d) => s + wrapWords(d, 40, 2).length * 18 + 8, 0) + 8) / 2 + 14;
      g.d.forEach(d => { const T = ixTexto(410, yy, d, 40, 2, `font-size="15" fill="${IX_TINTA}"`, 18); o += T.svg; yy += T.n * 18 + 8; });
    }
    y += h + gap;
  });
  return {svg:ixSvg(W, H, raiz.svg + o), w:W, h:H};
}
/* ---------- Cuadro de doble entrada ---------- */
function ixTabla(S){
  const W = 800, F = ixLineas(S.items).slice(0, 11).map(l => l.split(/\s*\|\s*/));
  if (!F.length) throw new Error("Escribí las filas, separando las columnas con |. La primera fila es el encabezado.");
  const nc = Math.min(5, Math.max(...F.map(f => f.length))), x0 = 24, wt = W - 48, w0 = nc > 1 ? Math.min(220, wt * 0.3) : wt, wc = nc > 1 ? (wt - w0) / (nc - 1) : 0;
  const ancho = j => j === 0 ? w0 : wc, xs = j => x0 + (j === 0 ? 0 : w0 + (j - 1) * wc), car = j => Math.max(8, Math.floor((ancho(j) - 16) / 8.2));
  const alto = F.map(f => Math.max(44, Math.max(...Array.from({length:nc}, (_, j) => wrapWords(f[j] || "", car(j), 4).length)) * 19 + 22));
  let o = "", y = 20;
  F.forEach((f, i) => {
    const h = alto[i], enc = i === 0;
    for (let j = 0; j < nc; j++){
      const fondo = enc ? (j === 0 ? "#ffffff" : IX_FONDOS[(j - 1) % 8]) : j === 0 ? "#f4f7f5" : i % 2 ? "#ffffff" : "#fbfcfb";
      o += `<rect x="${xs(j).toFixed(1)}" y="${y}" width="${ancho(j).toFixed(1)}" height="${h}" fill="${fondo}" stroke="${enc && j ? IX_BORDES[(j - 1) % 8] : "#c9d3cf"}" stroke-width="${enc && j ? 2 : 1}"/>`;
      const T = wrapWords(f[j] || "", car(j), 4);
      T.forEach((t, k) => { o += `<text x="${(xs(j) + (enc ? ancho(j) / 2 : 10)).toFixed(1)}" y="${(y + h / 2 - (T.length - 1) * 9.5 + k * 19 + 5).toFixed(1)}"${enc ? ' text-anchor="middle"' : ""} font-size="${enc ? 16 : 15}"${enc || j === 0 ? ' font-weight="700"' : ""} fill="${IX_TINTA}">${ixE(t)}</text>`; });
    }
    y += h;
  });
  const H = y + 20;
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixEsquema(S){
  if (S.forma === "sinoptico") return ixSinoptico(S);
  if (S.forma === "tabla") return ixTabla(S);
  return ixEsquemaV99(S);
}

/* ---------- Mapa: un color por nivel ---------- */
function ixMapa(S){ IX_MAPA_NIV = S.colores === "nivel"; try { return ixMapaV99(S); } finally { IX_MAPA_NIV = false; } }

/* ---------- Línea vertical ---------- */
function ixLineaVertical(S){
  const W = 800, L = ixLineas(S.items).slice(0, 12), tiempo = S.modo === "tiempo";
  if (!L.length) throw new Error(tiempo ? "Escribí los hechos: fecha | hecho." : "Escribí los pasos, uno por renglón.");
  const ev = L.map(l => { const p = l.split(/\s*\|\s*/); return tiempo && p.length > 1 ? {f:p[0], h:p.slice(1).join(" ")} : {f:"", h:p.join(" ")}; });
  const xl = tiempo ? 190 : 80, xt = xl + 32, max = Math.floor((W - xt - 30) / 8.4);
  const alto = ev.map(e => Math.max(52, wrapWords(e.h, max, 4).length * 21 + 26));
  const H = 40 + alto.reduce((a, b) => a + b, 0) + 30;
  let o = `<line x1="${xl}" y1="30" x2="${xl}" y2="${H - 30}" stroke="${IX_LINEA}" stroke-width="4" stroke-linecap="round"/>` + ixFlecha(xl, H - 46, xl, H - 18, IX_LINEA), y = 40;
  ev.forEach((e, i) => {
    const h = alto[i], cy = y + 20, col = IX_BORDES[i % 8];
    if (tiempo){ o += `<circle cx="${xl}" cy="${cy}" r="11" fill="${col}" stroke="#ffffff" stroke-width="3"/>` + (e.f ? ixTexto(xl - 24, cy + 6, e.f, 16, 2, `text-anchor="end" font-size="18" font-weight="700" fill="${IX_TINTA}"`, 20).svg : ""); }
    else o += `<circle cx="${xl}" cy="${cy}" r="20" fill="${col}"/><text x="${xl}" y="${cy + 7}" text-anchor="middle" font-size="18" font-weight="700" fill="#ffffff">${i + 1}</text>`;
    o += `<rect x="${xt - 10}" y="${y}" width="${W - xt - 10}" height="${h - 12}" rx="10" fill="${IX_FONDOS[i % 8]}"/>` + ixTexto(xt + 6, y + 26, e.h, max, 4, `font-size="16" fill="${IX_TINTA}"`, 21).svg;
    y += h;
  });
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixLinea(S){
  if (S.orient === "vertical" && (S.modo === "pasos" || (S.modo === "tiempo" && !S.escala))) return ixLineaVertical(S);
  return ixLineaV99(S);
}

/* ---------- Infografía: pictograma ---------- */
function ixProporcion(d){
  const s = String(d || "").replace(/\s/g, "");
  let m = s.match(/^(\d+(?:,\d+)?)%$/); if (m) return parseFloat(m[1].replace(",", ".")) / 100;
  m = s.match(/^(\d+)(?:de|\/)(\d+)$/i); if (m && +m[2] > 0) return +m[1] / +m[2];
  return null;
}
function ixPictograma(S, tono){
  const W = 800, B = ixBloques(S);
  if (!B.length) throw new Error("Escribí al menos un bloque: dato | título | texto.");
  const P = B.map(b => ixProporcion(b.d) ?? ixProporcion(`${b.d}${b.t}`));
  if (P.some(p => p == null)) throw new Error("Para el pictograma, cada dato tiene que ser un porcentaje (70 %) o «3 de 10».");
  let o = ixInfoCabeza(S, W, tono), y = 160;
  B.forEach((b, i) => {
    const n = Math.max(0, Math.min(10, Math.round(P[i] * 10))), col = IX_BORDES[i % 8], txt = `${b.t} ${b.x}`, pct = /%$/.test(String(b.d).replace(/\s/g, "")) ? b.d : b.t === "%" ? `${b.d} %` : b.d;
    o += `<rect x="30" y="${y}" width="${W - 60}" height="124" rx="14" fill="${IX_FONDOS[i % 8]}"/>`;
    o += `<text x="54" y="${y + 46}" font-size="30" font-weight="700" fill="${col}">${ixE(pct)}</text>` + ixTexto(54, y + 74, b.x || b.t, 30, 2, `font-size="15" fill="${IX_TINTA}"`, 19).svg;
    for (let k = 0; k < 10; k++) o += `<g transform="translate(${360 + k * 40} ${y + 62}) scale(0.8)"${k < n ? "" : ' opacity="0.22"'}>${ixIcono(/agua|planta|energia|dinero|temperatura|corazon|planeta/.test(norm(txt)) ? txt : "personas", 0, 0, k < n ? col : "#7d8a84")}</g>`;
    o += `<text x="560" y="${y + 112}" text-anchor="middle" font-size="13" fill="${IX_SUAVE}">${n} de cada 10</text>`;
    y += 140;
  });
  const H = y + (S.fuente ? 40 : 10);
  if (S.fuente) o += ixTexto(30, H - 22, `Fuente: ${S.fuente}`, 90, 1, `font-size="13" fill="${IX_SUAVE}"`).svg;
  return {svg:ixSvg(W, H, o), w:W, h:H};
}
function ixInfografia(S){
  if (S.diseno === "picto") return ixPictograma(S, (IX_TONOS[S.tono] || IX_TONOS.verde)[1]);
  return ixInfografiaV99(S);
}

/* ---------- Campos nuevos ---------- */
function ixCamposV92(S){
  if (S.tipo === "esquema" && (S.forma === "sinoptico" || S.forma === "tabla")){
    const sel = ixCampo("forma", "Forma", ixSel("forma", S.forma, IX_FORMAS));
    if (S.forma === "sinoptico") return sel + ixCampo("centro", "Tema (a la izquierda de la llave)", ixIn("centro", S.centro)) + ixCampo("items", "Partes, una por renglón: «parte: detalle, detalle» (hasta 6)", ixTa("items", S.items, 6, "Estados de la materia\nSólido: forma propia, volumen propio\nLíquido: forma del recipiente, volumen propio"));
    return sel + ixCampo("items", "Filas: separá las columnas con |. La primera fila es el encabezado (hasta 5 columnas y 10 filas).", ixTa("items", S.items, 7, "Planeta | Tipo | Lunas\nTierra | Rocoso | 1\nMarte | Rocoso | 2\nJúpiter | Gaseoso | Muchas"));
  }
  let h = ixCamposV99c(S);
  if (S.tipo === "linea" && S.modo !== "periodos") h += ixCampo("orient", "Orientación", ixSel("orient", S.orient || "horizontal", [["horizontal", "Horizontal"], ["vertical", "Vertical (mejor para el celular o una hoja A4)"]]));
  return h;
}
function ixParaCompletar(S){
  if (S.tipo === "esquema" && S.forma === "sinoptico"){
    const banco = []; let k = 0;
    const items = ixLineas(S.items).map(l => { const [a, ...r] = l.split(/:\s*/); const D = r.join(":").split(/\s*[,;]\s*/).filter(Boolean).map(d => (k++ % 2) ? (banco.push(d), IX_BLANCO.slice(0, 10)) : d); return D.length ? `${a}: ${D.join(", ")}` : a; });
    return {S2:{...S, items:items.join("\n")}, banco};
  }
  if (S.tipo === "esquema" && S.forma === "tabla"){
    const banco = []; let k = 0;
    const items = ixLineas(S.items).map((l, i) => i === 0 ? l : l.split(/\s*\|\s*/).map((c, j) => j === 0 || !c ? c : (k++ % 2 ? (banco.push(c), IX_BLANCO.slice(0, 8)) : c)).join(" | "));
    return {S2:{...S, items:items.join("\n")}, banco};
  }
  return ixParaCompletarV99(S);
}
function ixAlt(S){
  let a = ixAltV99(S);
  if (S.tipo === "esquema" && S.forma === "sinoptico") a = `Cuadro sinóptico de ${S.centro || "un tema"}: ${ixLineas(S.items).join("; ")}.`;
  if (S.tipo === "esquema" && S.forma === "tabla"){ const F = ixLineas(S.items); a = `Cuadro de doble entrada. Columnas: ${(F[0] || "").split(/\s*\|\s*/).join(", ")}. ${F.slice(1).map(f => f.split(/\s*\|\s*/).join(": ")).join("; ")}.`; }
  if (S.tipo === "infografia" && S.diseno === "picto") a = `Pictograma «${S.titulo2 || ""}»: ${ixBloques(S).map(b => `${b.d} ${b.t} ${b.x}`.trim()).join("; ")}.`;
  if (S.tipo === "lamina" && String(S.error || "").trim()) a += ` Error frecuente: ${S.error}.`;
  return a;
}

/* ---------- Galería: duplicar una imagen armada ---------- */
