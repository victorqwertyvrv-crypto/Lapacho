/* ============================================================
   Versión 89 (28/11/2026)
   1. Fórmulas como imagen: un editor sencillo (con botones para fracción, potencia, subíndice, raíz y letras
      griegas) que dibuja la fórmula como imagen. Así se copia a Word y al PDF sin errores, como hace falta en un trabajo práctico. Debajo del tema, «Fórmulas para este tema» sugiere las de Física, Química y Matemática.
   2. Bibliografía en APA: «Ordenar (APA)» saca duplicados y ordena alfabéticamente; en el documento, Word y
      PDF la bibliografía sale con sangría francesa.
   3. Figuras para Formación Ética y Ciudadana, Educación Tecnológica y Educación Física.
   ============================================================ */

/* ---------- 1. Motor de fórmulas ---------- */
const FX_GRIEGAS = {alpha:"α", beta:"β", gamma:"γ", delta:"δ", Delta:"Δ", epsilon:"ε", theta:"θ", lambda:"λ", mu:"μ", pi:"π", rho:"ρ", sigma:"σ", Sigma:"Σ", tau:"τ", phi:"φ", omega:"ω", Omega:"Ω", eta:"η"};
const FX_SIMB = {cdot:"·", times:"×", div:"÷", pm:"±", to:"→", approx:"≈", leq:"≤", geq:"≥", neq:"≠", infty:"∞", deg:"°"};
const FX_FUN = new Set(["sen", "sin", "cos", "tg", "tan", "log", "ln", "pH"]);
const FX_FONT = "'Times New Roman', 'Liberation Serif', 'Noto Serif', serif";
let FX_CTX = null;
function fxMedir(t, fs, it){
  try { if (!FX_CTX) FX_CTX = document.createElement("canvas").getContext("2d"); FX_CTX.font = `${it ? "italic " : ""}${fs}px ${FX_FONT}`; return FX_CTX.measureText(t).width; }
  catch (e) { return t.length * fs * 0.55; }
}
/* Lector: devuelve una lista de nodos */
function fxParse(src){
  let i = 0; const s = String(src || "");
  const grupo = cierre => { const out = []; while (i < s.length && s[i] !== cierre) out.push(...unidad()); if (s[i] === cierre) i++; return out; };
  const arg = () => { while (s[i] === " ") i++; if (s[i] === "{"){ i++; return grupo("}"); } if (s[i] === "("){ i++; return grupo(")"); } return unidad(); };
  const script = () => { while (s[i] === " ") i++; if (s[i] === "{"){ i++; return grupo("}"); } if (s[i] === "("){ i++; return grupo(")"); }
    if (i >= s.length) return []; const m = /^(\\[A-Za-z]+|[0-9]+|[A-Za-zÁÉÍÓÚáéíóúñ]+|.)/.exec(s.slice(i)); i += m[0].length; return fxParse(m[0]); };
  function unidad(){
    const r = s.slice(i);
    let m;
    if ((m = /^\s+/.exec(r))){ i += m[0].length; return []; }
    if (r.startsWith("\\frac")){ i += 5; const a = arg(), b = arg(); return [{t:"frac", a, b}]; }
    if (r.startsWith("\\sqrt") || r[0] === "√"){ i += r[0] === "√" ? 1 : 5; return [{t:"sqrt", a:arg()}]; }
    if ((m = /^\\([A-Za-z]+)/.exec(r))){ i += m[0].length; const n = m[1];
      if (FX_GRIEGAS[n]) return [{t:"txt", v:FX_GRIEGAS[n], it:n === n.toLowerCase() && n !== "pi"}];
      if (FX_SIMB[n]) return [{t:"op", v:FX_SIMB[n]}];
      return [{t:"txt", v:n === "sin" ? "sen" : n === "tan" ? "tg" : n, it:false, fun:true}]; }
    if (r[0] === "{"){ i++; return [{t:"grp", a:grupo("}")}]; }
    if (r[0] === "("){ i++; return [{t:"par", a:grupo(")"), o:"(", c:")"}]; }
    if (r[0] === "["){ i++; return [{t:"par", a:grupo("]"), o:"[", c:"]"}]; }
    if (r[0] === "^"){ i++; return [{t:"sup", a:script()}]; }
    if (r[0] === "_"){ i++; return [{t:"sub", a:script()}]; }
    if (r[0] === "/"){ i++; return [{t:"slash"}]; }
    if ((m = /^[0-9]+(?:[.,][0-9]+)?/.exec(r))){ i += m[0].length; return [{t:"txt", v:m[0].replace(".", ","), it:false}]; }
    if ((m = /^[A-Za-zÁÉÍÓÚáéíóúñ]+/.exec(r))){ i += m[0].length; const w = m[0];
      if (FX_FUN.has(w)) return [{t:"txt", v:w, it:false, fun:true}];
      if (w.length >= 3 || FX_PALABRAS.has(w)) return [{t:"txt", v:w, it:false, fun:true}];
      return w.length === 1 ? [{t:"txt", v:w, it:true}] : w.split("").map(ch => ({t:"txt", v:ch, it:true})); }
    if ((m = /^(->|<=|>=|\+-|\*)/.exec(r))){ i += m[0].length; return [{t:"op", v:{"->":"→", "<=":"≤", ">=":"≥", "+-":"±", "*":"·"}[m[0]]}]; }
    if ("=+-−·×÷→±≈<>≤≥≠".includes(r[0])){ i++; return [{t:"op", v:r[0] === "-" ? "−" : r[0]}]; }
    i++; return [{t:"txt", v:r[0], it:/[α-ωΑ-Ω]/.test(r[0]) && !/[ΔΣΩπ]/.test(r[0])}];
  }
  const out = []; while (i < s.length) out.push(...unidad());
  return fxFracciones(out);
}
/* «a/b» con un elemento a cada lado (o un paréntesis) se vuelve fracción */
function fxFracciones(L){
  L.forEach(n => { if (n.a) n.a = fxFracciones(n.a); if (n.b) n.b = fxFracciones(n.b); });
  const out = [];
  for (let k = 0; k < L.length; k++){
    if (L[k].t === "slash" && out.length && L[k + 1]){
      let izq = [out.pop()]; while (out.length && (izq[0].t === "sup" || izq[0].t === "sub")) izq.unshift(out.pop());
      if (out.length && out[out.length - 1].t === "txt" && out[out.length - 1].v === "Δ") izq.unshift(out.pop());
      let der = [L[++k]]; if (der[0].t === "txt" && der[0].v === "Δ" && L[k + 1]) der.push(L[++k]);
      while (L[k + 1] && (L[k + 1].t === "sup" || L[k + 1].t === "sub")) der.push(L[++k]);
      const sin = g => g.length === 1 && g[0].t === "par" && g[0].o === "(" ? g[0].a : g;
      out.push({t:"frac", a:sin(izq), b:sin(der)});
    } else out.push(L[k]);
  }
  return out.map(n => n.t === "slash" ? {t:"op", v:"/"} : n);
}
/* Diagramación: cada caja tiene ancho, altura sobre la base (a) y debajo (d), y una función que dibuja */
function fxCaja(L, fs){
  const items = []; let x = 0, a = fs * 0.72, d = fs * 0.24;
  const add = (bx, sep) => { if (sep) x += sep; items.push({bx, x}); x += bx.w; if (sep) x += sep; a = Math.max(a, bx.a); d = Math.max(d, bx.d); };
  L.forEach((n, k) => {
    if (n.t === "txt"){ const w = fxMedir(n.v, fs, n.it); const sep = n.fun ? fs * 0.12 : 0; add({w, a:fs * 0.72, d:fs * 0.24, dib:(X, Y) => `<text x="${X.toFixed(1)}" y="${Y.toFixed(1)}" font-size="${fs.toFixed(1)}"${n.it ? ' font-style="italic"' : ""} textLength="${w.toFixed(1)}" lengthAdjust="spacingAndGlyphs">${esc(n.v)}</text>`}, sep); }
    else if (n.t === "op"){ const unario = "−+".includes(n.v) && (k === 0 || L[k - 1].t === "op"); const w = fxMedir(n.v, fs), sep = n.v === "·" ? fs * 0.08 : n.v === "/" || unario ? fs * 0.02 : fs * 0.22; add({w, a:fs * 0.72, d:fs * 0.24, dib:(X, Y) => `<text x="${X.toFixed(1)}" y="${Y.toFixed(1)}" font-size="${fs.toFixed(1)}">${esc(n.v)}</text>`}, sep); }
    else if (n.t === "grp"){ add(fxCaja(n.a, fs)); }
    else if (n.t === "sup" || n.t === "sub"){
      const c = fxCaja(n.a.map(z => z.fun ? {...z, fun:false} : z), fs * 0.7), base = items[items.length - 1], up = n.t === "sup";
      const dy = up ? -fs * 0.42 : fs * 0.2;
      add({w:c.w + fs * 0.04, a:up ? c.a - dy : fs * 0.4, d:up ? 0 : c.d + dy, dib:(X, Y) => c.dib(X + fs * 0.02, Y + dy)});
      if (base) a = Math.max(a, up ? c.a - dy : a);
    }
    else if (n.t === "frac"){
      const fs2 = fs * 0.92, A = fxCaja(n.a, fs2), B = fxCaja(n.b, fs2), w = Math.max(A.w, B.w) + fs * 0.24, eje = fs * 0.3, g = fs * 0.14, gr = Math.max(1.2, fs * 0.05);
      add({w, a:eje + g + A.d + A.a, d:-eje + g + B.a + B.d, dib:(X, Y) => `<rect x="${X.toFixed(1)}" y="${(Y - eje - gr / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${gr.toFixed(1)}" fill="#111"/>` + A.dib(X + (w - A.w) / 2, Y - eje - g - A.d) + B.dib(X + (w - B.w) / 2, Y - eje + g + B.a)}, fs * 0.06);
    }
    else if (n.t === "sqrt"){
      const C = fxCaja(n.a, fs), r = fs * 0.62, t = fs * 0.08, w = C.w + r + fs * 0.12, top = C.a + t + fs * 0.04;
      add({w, a:top + fs * 0.04, d:C.d, dib:(X, Y) => `<path d="M${X.toFixed(1)} ${(Y - fs * 0.28).toFixed(1)} l${(fs * 0.12).toFixed(1)} -${(fs * 0.06).toFixed(1)} l${(fs * 0.18).toFixed(1)} ${(fs * 0.28 + C.d).toFixed(1)} l${(r - fs * 0.3).toFixed(1)} -${(top + C.d).toFixed(1)} h${(C.w + fs * 0.12).toFixed(1)}" fill="none" stroke="#111" stroke-width="${Math.max(1.2, fs * 0.045).toFixed(1)}" stroke-linejoin="round"/>` + C.dib(X + r, Y)});
    }
    else if (n.t === "par"){
      const C = fxCaja(n.a, fs), h = Math.max(C.a + C.d, fs * 0.96), pw = fs * 0.3, sw = Math.max(1.2, fs * 0.05);
      const curva = (X0, Y, izq) => { const top = Y - C.a, bot = Y + C.d, mid = (top + bot) / 2, bx = izq ? X0 + pw * 0.85 : X0 + pw * 0.15, cx = izq ? X0 + pw * 0.1 : X0 + pw * 0.9;
        const vx = izq ? X0 + pw * 0.3 : X0 + pw * 0.7, sx = izq ? X0 + pw * 0.85 : X0 + pw * 0.15;
        return n.o === "[" ? `<path d="M${sx.toFixed(1)} ${top.toFixed(1)} H${vx.toFixed(1)} V${bot.toFixed(1)} H${sx.toFixed(1)}" fill="none" stroke="#111" stroke-width="${sw.toFixed(1)}"/>`
          : `<path d="M${bx.toFixed(1)} ${top.toFixed(1)} Q${cx.toFixed(1)} ${mid.toFixed(1)} ${bx.toFixed(1)} ${bot.toFixed(1)}" fill="none" stroke="#111" stroke-width="${sw.toFixed(1)}"/>`; };
      add({w:C.w + 2 * pw, a:Math.max(C.a, h * 0.7), d:Math.max(C.d, h * 0.3), dib:(X, Y) => curva(X, Y, true) + C.dib(X + pw, Y) + curva(X + pw + C.w, Y, false)});
    }
  });
  return {w:x, a, d, dib:(X, Y) => items.map(it => it.bx.dib(X + it.x, Y)).join("")};
}
function fxSvgV142(src, fs){
  fs = fs || 44;
  const C = fxCaja(fxParse(src), fs), pad = fs * 0.4, h = C.a + C.d + 2 * pad, wf = C.w + 2 * pad, W = Math.max(wf, h * 4.2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(0)} ${h.toFixed(0)}" font-family="${FX_FONT.replace(/'/g, "&apos;")}" fill="#111"><rect width="${W.toFixed(0)}" height="${h.toFixed(0)}" fill="#ffffff"/>${C.dib((W - C.w) / 2, pad + C.a)}</svg>`;
  return {svg, w:Math.round(W), h:Math.round(h)};
}
/* ---------- Fórmulas sugeridas por tema ---------- */
const FX_TEMA = [
  ["mru", "Velocidad en el MRU", "v = d/t", "v: velocidad (m/s) · d: distancia (m) · t: tiempo (s)"],
  ["mru", "Posición en el MRU", "x = x_0 + v·t", "x: posición (m) · x₀: posición inicial (m) · v: velocidad (m/s) · t: tiempo (s)"],
  ["mruv", "Aceleración media", "a = \\Delta v/\\Delta t", "a: aceleración (m/s²) · Δv: cambio de velocidad (m/s) · Δt: intervalo de tiempo (s)"],
  ["mruv", "Velocidad en el MRUV", "v_f = v_i + a·t", "vf: velocidad final · vi: velocidad inicial (m/s) · a: aceleración (m/s²) · t: tiempo (s)"],
  ["mruv", "Desplazamiento en el MRUV", "d = v_i·t + \\frac{1}{2}·a·t^2", "d: desplazamiento (m) · vi: velocidad inicial (m/s) · a: aceleración (m/s²) · t: tiempo (s)"],
  ["caida", "Caída libre: altura", "h = \\frac{1}{2}·g·t^2", "h: altura (m) · g: aceleración de la gravedad (9,8 m/s²) · t: tiempo (s)"],
  ["caida", "Caída libre: velocidad", "v = g·t", "v: velocidad (m/s) · g: 9,8 m/s² · t: tiempo (s)"],
  ["tiro", "Tiro oblicuo: alcance horizontal", "x = v_0·\\cos\\alpha·t", "x: distancia horizontal (m) · v₀: velocidad inicial (m/s) · α: ángulo de lanzamiento · t: tiempo (s)"],
  ["dcl", "Segunda ley de Newton", "F = m·a", "F: fuerza neta (N) · m: masa (kg) · a: aceleración (m/s²)"],
  ["dcl", "Peso", "P = m·g", "P: peso (N) · m: masa (kg) · g: 9,8 m/s²"],
  ["dcl", "Fuerza de rozamiento", "F_r = \\mu·N", "Fr: rozamiento (N) · μ: coeficiente de rozamiento · N: fuerza normal (N)"],
  ["energia", "Energía cinética", "E_c = \\frac{1}{2}·m·v^2", "Ec: energía cinética (J) · m: masa (kg) · v: velocidad (m/s)"],
  ["energia", "Energía potencial gravitatoria", "E_p = m·g·h", "Ep: energía potencial (J) · m: masa (kg) · g: 9,8 m/s² · h: altura (m)"],
  ["energia", "Energía mecánica", "E_m = E_c + E_p", "Em: energía mecánica (J)"],
  ["energia", "Trabajo mecánico", "W = F·d·\\cos\\alpha", "W: trabajo (J) · F: fuerza (N) · d: desplazamiento (m) · α: ángulo entre F y d"],
  ["energia", "Potencia", "P = W/t", "P: potencia (W) · W: trabajo (J) · t: tiempo (s)"],
  ["palanca", "Ley de la palanca", "F_1·d_1 = F_2·d_2", "F: fuerzas (N) · d: distancias al punto de apoyo (m)"],
  ["arquimedes", "Presión", "p = F/A", "p: presión (Pa) · F: fuerza (N) · A: área (m²)"],
  ["arquimedes", "Densidad", "\\rho = m/V", "ρ: densidad (kg/m³) · m: masa (kg) · V: volumen (m³)"],
  ["arquimedes", "Empuje (principio de Arquímedes)", "E = \\rho_l·g·V_s", "E: empuje (N) · ρl: densidad del líquido · g: 9,8 m/s² · Vs: volumen sumergido (m³)"],
  ["arquimedes", "Presión hidrostática", "p = \\rho·g·h", "p: presión (Pa) · ρ: densidad (kg/m³) · h: profundidad (m)"],
  ["calor", "Calor sensible", "Q = m·c·\\Delta T", "Q: calor (J o cal) · m: masa · c: calor específico · ΔT: cambio de temperatura"],
  ["termometro", "Celsius a Kelvin", "T_K = T_C + 273", "TK: temperatura en kelvin · TC: temperatura en grados Celsius"],
  ["termometro", "Celsius a Fahrenheit", "T_F = \\frac{9}{5}·T_C + 32", "TF: grados Fahrenheit · TC: grados Celsius"],
  ["circuito", "Ley de Ohm", "V = I·R", "V: tensión (V) · I: intensidad (A) · R: resistencia (Ω)"],
  ["circuito", "Potencia eléctrica", "P = V·I", "P: potencia (W) · V: tensión (V) · I: intensidad (A)"],
  ["seriepar", "Resistencias en serie", "R_T = R_1 + R_2 + R_3", "RT: resistencia total (Ω)"],
  ["seriepar", "Resistencias en paralelo", "1/R_T = 1/R_1 + 1/R_2", "RT: resistencia total (Ω)"],
  ["cargas", "Ley de Coulomb", "F = k·\\frac{q_1·q_2}{d^2}", "F: fuerza (N) · k: 9·10⁹ N·m²/C² · q: cargas (C) · d: distancia (m)"],
  ["onda", "Velocidad de una onda", "v = \\lambda·f", "v: velocidad (m/s) · λ: longitud de onda (m) · f: frecuencia (Hz)"],
  ["onda", "Período y frecuencia", "T = 1/f", "T: período (s) · f: frecuencia (Hz)"],
  ["sonido", "Velocidad del sonido", "v = \\lambda·f", "En el aire, a 20 °C, v ≈ 343 m/s"],
  ["luz", "Ley de Snell", "n_1·sen \\theta_1 = n_2·sen \\theta_2", "n: índices de refracción · θ: ángulos con la normal"],
  ["luz", "Índice de refracción", "n = c/v", "n: índice de refracción · c: velocidad de la luz en el vacío · v: velocidad en el medio"],
  ["lentes", "Ecuación de las lentes", "1/f = 1/d_o + 1/d_i", "f: distancia focal · do: distancia al objeto · di: distancia a la imagen"],
  ["q-sistemas", "Concentración en masa", "C = m_{soluto}/V_{solución}", "C: concentración (g/L) · m: masa de soluto (g) · V: volumen de solución (L)"],
  ["q-reaccion", "Cantidad de sustancia", "n = m/M", "n: moles · m: masa (g) · M: masa molar (g/mol)"],
  ["q-ph", "pH", "pH = −log[H^+]", "[H⁺]: concentración de iones hidrógeno (mol/L)"],
  ["m-pitagoras", "Teorema de Pitágoras", "a^2 + b^2 = c^2", "a, b: catetos · c: hipotenusa"],
  ["m-cuadratica", "Fórmula resolvente", "x = \\frac{−b \\pm \\sqrt{b^2 − 4·a·c}}{2·a}", "para a·x² + b·x + c = 0"],
  ["m-lineal", "Función lineal", "y = m·x + b", "m: pendiente · b: ordenada al origen"],
  ["m-trigo", "Seno de un ángulo", "sen \\alpha = \\frac{cateto opuesto}{hipotenusa}", ""],
  ["m-tendencia", "Media aritmética", "media = \\frac{x_1 + x_2 + … + x_n}{n}", "n: cantidad de datos"]
].map(([fig, t, f, vars]) => ({fig, t, f, vars}));
function fxDelTemaV136(){
  const ids = figurasTema().map(f => f.id);
  return FX_TEMA.filter(x => ids.includes(x.fig)).sort((a, b) => ids.indexOf(a.fig) - ids.indexOf(b.fig));
}
function fxYaEsta(src){ return state.images.some(im => im.kind === "formula" && im.spec && im.spec.f === src); }
function fxImagen(f, titulo, vars, momento, id){
  const R = fxSvg(f);
  return {id:id || newId(), kind:"formula", src:svgSrc(R.svg), w:R.w, h:R.h, caption:[titulo || "Fórmula", vars].filter(Boolean).join(". "), momento:momento || "desarrollo", spec:{f, titulo:titulo || "", vars:vars || ""}};
}
function fxAgregarTema(k){
  const x = FX_TEMA[k]; if (!x || fxYaEsta(x.f)) return;
  addImage(fxImagen(x.f, x.t, x.vars)); toast("Fórmula agregada como imagen: se copia a Word y al PDF sin errores."); fxRender();
}
let FX_PEND = 0;
function fxRender(){
  clearTimeout(FX_PEND);
  FX_PEND = setTimeout(() => {
    try {
      const L = fxDelTema(), tema = $("tema"); if (!tema) return;
      let box = $("fx-sug");
      if (!L.length || state.modo === "anual"){ if (box) box.remove(); return; }
      const html = `<p class="ft-h">${lpSvg("imagen", "lp-ic")}Fórmulas para este tema</p><p class="hint">Se agregan como imagen: en Word y en el PDF se ven igual que acá.</p><ul class="fx-l">${L.slice(0, 6).map(x => { const k = FX_TEMA.indexOf(x), R = fxSvg(x.f, 30); return `<li class="fx-it"><img src="${svgSrc(R.svg)}" alt="${esc(x.t + ": " + x.f)}" width="${R.w}" height="${R.h}"><span class="ft-t">${esc(x.t)}</span>${fxYaEsta(x.f) ? `<span class="ft-ya">Agregada</span>` : `<button type="button" class="btn btn-sm" data-fxadd="${k}" aria-label="Agregar la fórmula: ${esc(x.t)}">Agregar</button>`}</li>`; }).join("")}</ul>
        <button type="button" class="linkbtn" data-fxnueva="1">Escribir otra fórmula</button>`;
      if (!box){ const ref = $("his-sug") || $("ft-sug") || tema.closest(".f") || tema.parentElement; ref.insertAdjacentHTML("afterend", `<div class="ft-sug fx-sug f full" id="fx-sug" role="region" aria-label="Fórmulas para este tema"></div>`); box = $("fx-sug"); }
      else { const ref = $("his-sug") || $("ft-sug"); if (ref && box.previousElementSibling !== ref) ref.insertAdjacentElement("afterend", box); }
      if (box.innerHTML !== html) box.innerHTML = html;
    } catch (e) { logSilencioso(e); }
  }, 220);
}
/* ---------- Editor de fórmulas ---------- */
const FX_BOTONES = [["Fracción", "\\frac{a}{b}"], ["Potencia", "^2"], ["Subíndice", "_0"], ["Raíz", "\\sqrt{x}"], ["·", "·"], ["Δ", "\\Delta "], ["α", "\\alpha "], ["θ", "\\theta "], ["λ", "\\lambda "], ["ρ", "\\rho "], ["μ", "\\mu "], ["π", "\\pi "], ["±", "\\pm "], ["→", "\\to "], ["≈", "\\approx "]];
const FXQ = {editId:""};
function abrirFormula(id, mom){
  let D = $("formula");
  if (!D){
    document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="formula" aria-labelledby="formula-t"><div class="lib-in">
      <div class="lib-head"><h2 id="formula-t">Fórmula como imagen</h2><button type="button" class="linkbtn" data-cerrar-fx="1">Cerrar</button></div>
      <p class="hint">Escribila como en el pizarrón. <b>a/b</b> o el botón «Fracción» hacen una fracción; <b>^</b> sube (v^2) y <b>_</b> baja (v_0). Se guarda como imagen, así se copia a Word y al PDF sin errores.</p>
      <div class="f"><label for="fx-src">Fórmula</label><input id="fx-src" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ej.: E_c = \\frac{1}{2}·m·v^2"></div>
      <div class="fx-bar" role="group" aria-label="Insertar símbolos">${FX_BOTONES.map(([n, v], k) => `<button type="button" class="btn btn-sm" data-fxins="${k}">${esc(n)}</button>`).join("")}</div>
      <div class="fx-prev" id="fx-prev" aria-live="polite"></div>
      <div class="cfg-grid"><div class="f"><label for="fx-tit">Nombre (sale en el epígrafe)</label><input id="fx-tit" type="text" autocomplete="off" placeholder="Ej.: Energía cinética"></div>
        <div class="f"><label for="fx-mom">Momento de la clase</label><select id="fx-mom"></select></div></div>
      <div class="f"><label for="fx-vars">Qué es cada letra (opcional)</label><input id="fx-vars" type="text" autocomplete="off" placeholder="Ej.: m: masa (kg) · v: velocidad (m/s)"></div>
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-fx="guardar">Agregar a la planificación</button><button type="button" class="btn" data-fx="png">Descargar imagen</button></div>
    </div></dialog>`);
    D = $("formula");
    D.addEventListener("input", e => { if (e.target.id === "fx-src") fxPrevia(); });
    D.addEventListener("click", e => {
      const t = e.target;
      if (t.closest("[data-cerrar-fx]")){ cerrarDialogo("formula"); return; }
      const b = t.closest("[data-fxins]"); if (b){ const v = FX_BOTONES[+b.dataset.fxins][1], el = $("fx-src"), a = el.selectionStart ?? el.value.length, z = el.selectionEnd ?? a; el.value = el.value.slice(0, a) + v + el.value.slice(z); el.focus(); const p = a + v.length; try { el.setSelectionRange(p, p); } catch (er) {} fxPrevia(); return; }
      if (t.closest('[data-fx="guardar"]')) fxGuardar();
      if (t.closest('[data-fx="png"]')) fxPng();
    });
  }
  const img = id ? state.images.find(x => x.id === id && x.kind === "formula") : null;
  FXQ.editId = img ? img.id : "";
  $("formula-t").textContent = img ? "Editar fórmula" : "Fórmula como imagen";
  const S = img ? {...img.spec} : {f:"", titulo:"", vars:""}, c = img ? img.caption || "" : "";
  /* si el epígrafe se cambió en la lista, vale ese */
  if (img && c !== [S.titulo || "Fórmula", S.vars].filter(Boolean).join(". ")){ if (S.vars && c.endsWith(". " + S.vars)) S.titulo = c.slice(0, -S.vars.length - 2); else { S.titulo = c; S.vars = ""; } }
  $("fx-mom").innerHTML = MOMENTOS.map(([v]) => `<option value="${v}">${esc(momLabel(v))}</option>`).join("");
  $("fx-src").value = S.f; $("fx-tit").value = S.titulo; $("fx-vars").value = S.vars; $("fx-mom").value = img ? img.momento : mom || "desarrollo";
  fxPrevia(); abrirDialogo("formula");
  setTimeout(() => { try { $("fx-src").focus(); } catch (e) {} }, 60);
}
function fxPrevia(){ const P = $("fx-prev"), v = $("fx-src").value.trim(); if (!P) return; if (!v){ P.innerHTML = `<p class="hint">Acá vas a ver la fórmula.</p>`; return; } const R = fxSvg(v, 40); P.innerHTML = `<img src="${svgSrc(R.svg)}" alt="Vista previa de la fórmula" width="${R.w}" height="${R.h}">`; }
function fxGuardar(){
  const f = $("fx-src").value.trim(); if (!f){ toast("Escribí la fórmula."); $("fx-src").focus(); return; }
  const img = fxImagen(f, $("fx-tit").value.trim(), $("fx-vars").value.trim(), $("fx-mom").value, FXQ.editId || undefined);
  if (FXQ.editId) replaceImage(FXQ.editId, img); else addImage(img);
  const nu = state.images.find(x => x.id === img.id); if (nu){ nu.momento = img.momento; imagesChanged(); }
  cerrarDialogo("formula"); toast(FXQ.editId ? "Fórmula actualizada." : "Fórmula agregada como imagen a la planificación."); fxRender();
}
async function fxPng(){
  const f = $("fx-src").value.trim(); if (!f){ toast("Escribí la fórmula."); return; }
  try {
    const R = fxSvg(f, 88), im = new Image(); im.src = svgSrc(R.svg); await im.decode();
    const c = document.createElement("canvas"); c.width = R.w; c.height = R.h; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, R.w, R.h); g.drawImage(im, 0, 0);
    const bl = await new Promise(r => c.toBlob(r, "image/png")), a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "formula.png"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast("Imagen de la fórmula descargada.");
  } catch (e) { logSilencioso(e); toast("No pude armar la imagen en este navegador."); }
}

/* ---------- 2. Bibliografía en APA ---------- */
function bibOrdenarTexto(t){
  const vistos = new Set();
  return String(t || "").split("\n").map(l => l.replace(/^\s*(?:[-*·•]|\d+[.)])\s+/, "").trim()).filter(Boolean)
    .filter(l => { const k = norm(l).replace(/[^a-z0-9]/g, ""); if (vistos.has(k)) return false; vistos.add(k); return true; })
    .sort((a, b) => a.localeCompare(b, "es", {sensitivity:"base"})).join("\n");
}
function bibOrdenar(){
  const el = $("bibliografia"); if (!el) return;
  const antes = el.value, nuevo = bibOrdenarTexto(antes);
  if (!nuevo){ toast("La bibliografía está vacía."); return; }
  if (nuevo === antes.trim()){ toast("Ya estaba ordenada."); return; }
  const n0 = antes.split("\n").filter(l => l.trim()).length, n1 = nuevo.split("\n").length;
  el.value = nuevo; el.dispatchEvent(new Event("input", {bubbles:true}));
  toast(`Bibliografía ordenada alfabéticamente${n0 > n1 ? `; saqué ${n0 - n1 === 1 ? "una repetida" : `${n0 - n1} repetidas`}` : ""}.`, {label:"Deshacer", fn:() => { el.value = antes; el.dispatchEvent(new Event("input", {bubbles:true})); }});
}
function docHTMLV121(exp, M){
  let h = docHTMLV88(exp, M);
  try {
    const i = h.search(/<h2[^>]*>Bibliografía<\/h2>/); if (i < 0) return h;
    const fin = h.indexOf("<h2", i + 10), j = fin < 0 ? h.length : fin;
    let seg = h.slice(i, j);
    const sang = "padding-left:1.27cm;text-indent:-1.27cm";
    seg = seg.replace(/<ul(\s+class="[^"]*")?(\s+style="([^"]*)")?/g, (m, cl, _s, st) => `<ul${cl || ""} style="${st ? st + ";" : ""}list-style:none;padding-left:0;margin-left:0"`)
      .replace(/<(li|p)(\s+class="[^"]*")?(\s+style="([^"]*)")?(?=[\s>])/g, (m, tag, cl, _s, st) => `<${tag}${cl || ""} style="${st ? st + ";" : ""}${sang}"`);
    seg = seg.replace(/(<li[^>]*>)\s*(?:[-•·]\s+)/g, "$1");
    h = h.slice(0, i) + seg + h.slice(j);
  } catch (e) { logSilencioso(e); }
  return h;
}

/* ---------- 3. Figuras de Formación Ética, Tecnología y Educación Física ---------- */
const FIG_MAS2 = [
  {id:"e-poderes", mat:"etica", t:"División de poderes en la Argentina (Constitución Nacional)", k:/division de poderes|poderes del estado|poder (ejecutivo|legislativo|judicial)|republica representativa|forma de gobierno|constitucion nacional/, svg:() => {
    let o = ftT(400, 38, "División de poderes", {a:"middle", fs:24, b:true});
    o += hisCaja(250, 62, 300, 56, HIS_CLARO.gris, FT_SUAVE, ["Constitución Nacional", "república representativa y federal"], {fs:15, b1:1});
    o += NF.l(400, 118, 400, 140) + NF.l(140, 140, 660, 140) + [140, 400, 660].map(x => ftFlecha(x, 140, x, 166, FT_TINTA, 2)).join("");
    const P = [["Legislativo", "hace las leyes", "Congreso: Diputados y Senado", HIS_CLARO.azul, FT_AZUL], ["Ejecutivo", "administra y aplica las leyes", "Presidente o presidenta", HIS_CLARO.naranja, FT_NARANJA], ["Judicial", "resuelve conflictos según las leyes", "Corte Suprema y tribunales", HIS_CLARO.verde, FT_VERDE]];
    P.forEach(([n, q, quien, f, c], i) => { const x = 25 + i * 260; o += NF.r(x, 170, 230, 190, f, c, 12) + ftT(x + 115, 204, n, {a:"middle", fs:20, b:true}) + hisTxtLineas(x + 115, 240, hisWrap(q, 24), {a:"middle", fs:15, lh:20}) + hisTxtLineas(x + 115, 310, hisWrap(quien, 24), {a:"middle", fs:14, lh:19, c:FT_SUAVE}); });
    o += ftT(400, 400, "Cada poder controla a los otros: ninguno concentra todo el poder.", {a:"middle", fs:16, b:true});
    o += ftT(400, 428, "En Tucumán hay la misma división: gobernador, Legislatura y Poder Judicial provincial.", {a:"middle", fs:14, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"e-federal", mat:"etica", t:"Organización federal: Nación, provincias y municipios", k:/federalismo|organizacion federal|sistema federal|autonomia (provincial|municipal)|niveles de gobierno|municipios?/, svg:() => {
    let o = ftT(400, 38, "Tres niveles de gobierno", {a:"middle", fs:24, b:true});
    const N = [["Nación", "defensa, moneda, relaciones exteriores", 170, HIS_CLARO.azul, FT_AZUL], ["Provincias (23 y la Ciudad Autónoma)", "educación, salud, seguridad, justicia propia", 290, HIS_CLARO.verde, FT_VERDE], ["Municipios y comunas", "calles, alumbrado, residuos, servicios del barrio", 410, HIS_CLARO.naranja, FT_NARANJA]];
    N.forEach(([n, d, w, f, c], i) => { const y = 70 + i * 120, x = 400 - (w + 200) / 2; o += NF.r(x, y, w + 200, 96, f, c, 12) + ftT(400, y + 36, n, {a:"middle", fs:18, b:true}) + ftT(400, y + 66, d, {a:"middle", fs:15}); });
    o += ftT(400, 452, "Ejemplo: Argentina → Tucumán → San Miguel de Tucumán", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    return ftSvg(o + NF.pie("Figura de Lapacho. Ejemplos de competencias, no la lista completa.")); }},
  {id:"t-sistema", mat:"tecnologia", t:"Sistema: entradas, proceso y salidas", k:/sistemas? (tecnologicos?|de control)|entradas?,? procesos?|caja negra|procesos? tecnologicos?|analisis de productos|automatizacion/, svg:() => {
    let o = ftT(400, 40, "Un sistema: entrada, proceso y salida", {a:"middle", fs:23, b:true});
    o += hisCaja(30, 150, 190, 110, HIS_CLARO.azul, FT_AZUL, ["Entradas", "materia, energía,", "información"], {fs:16, b1:1});
    o += hisCaja(305, 130, 190, 150, HIS_CLARO.gris, FT_SUAVE, ["Proceso", "lo que el sistema", "transforma"], {fs:17, b1:1});
    o += hisCaja(580, 150, 190, 110, HIS_CLARO.verde, FT_VERDE, ["Salidas", "productos, energía,", "información"], {fs:16, b1:1});
    o += ftFlecha(222, 205, 300, 205, FT_TINTA, 4) + ftFlecha(497, 205, 576, 205, FT_TINTA, 4);
    o += `<path d="M675 262 C675 340 400 345 400 285" fill="none" stroke="${FT_NARANJA}" stroke-width="3" stroke-dasharray="7 5"/><path d="M400 282 l-8 15 h16z" fill="${FT_NARANJA}"/>` + ftT(540, 345, "control (realimentación)", {a:"middle", fs:15, b:true, c:FT_NARANJA});
    o += hisCaja(130, 380, 540, 70, HIS_CLARO.naranja, FT_NARANJA, ["Ejemplo: una pava eléctrica", "agua y electricidad → calentar → agua caliente; el termostato la corta"], {fs:15, b1:1});
    return ftSvg(o + NF.pie()); }},
  {id:"t-energias", mat:"tecnologia", t:"Fuentes de energía renovables y no renovables", k:/fuentes de energia|energias? renovables?|no renovables?|energia (solar|eolica|hidraulica)|combustibles fosiles|matriz energetica/, svg:() => {
    let o = ftT(400, 40, "Fuentes de energía", {a:"middle", fs:24, b:true});
    o += NF.r(30, 70, 360, 330, HIS_CLARO.verde, FT_VERDE, 14) + ftT(210, 104, "Renovables", {a:"middle", fs:20, b:true, c:FT_VERDE}) + ftT(210, 128, "se reponen en poco tiempo", {a:"middle", fs:14, c:FT_SUAVE});
    o += NF.r(410, 70, 360, 330, HIS_CLARO.rojo, FT_ROJO, 14) + ftT(590, 104, "No renovables", {a:"middle", fs:20, b:true, c:FT_ROJO}) + ftT(590, 128, "se agotan: tardaron millones de años", {a:"middle", fs:14, c:FT_SUAVE});
    ["Solar (paneles)", "Eólica (viento)", "Hidráulica (diques)", "Biomasa (bagazo de caña)", "Geotérmica"].forEach((s, i) => { o += NF.c(60, 166 + i * 46, 6, FT_VERDE, FT_VERDE) + ftT(76, 172 + i * 46, s, {fs:16}); });
    ["Petróleo", "Gas natural", "Carbón", "Uranio (nuclear)"].forEach((s, i) => { o += NF.c(440, 166 + i * 46, 6, FT_ROJO, FT_ROJO) + ftT(456, 172 + i * 46, s, {fs:16}); });
    o += ftT(400, 440, "En Tucumán, los ingenios queman bagazo para generar energía.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o + NF.pie()); }},
  {id:"ef-fc", mat:"educacion_fisica", t:"Zonas de frecuencia cardíaca para el entrenamiento", k:/frecuencia cardiaca|pulsaciones|zonas de (entrenamiento|esfuerzo)|resistencia aerobica|capacidades condicionales|intensidad del esfuerzo/, svg:() => {
    let o = ftT(400, 38, "Zonas de frecuencia cardíaca", {a:"middle", fs:24, b:true});
    o += ftT(400, 70, "Frecuencia cardíaca máxima estimada: FC máx ≈ 220 − edad (ej.: 15 años → 205)", {a:"middle", fs:15});
    const Z = [["50-60 %", "Muy suave", "entrada en calor, vuelta a la calma", "103-123", "#9fd0b4"], ["60-70 %", "Suave", "resistencia aeróbica básica", "123-144", "#c5e1a5"], ["70-80 %", "Moderada", "mejora de la resistencia", "144-164", "#ffe082"], ["80-90 %", "Intensa", "trabajos cortos con pausas", "164-185", "#ffb74d"], ["90-100 %", "Máxima", "esfuerzos muy breves", "185-205", "#e57373"]];
    Z.forEach(([p, n, d, lpm, c], i) => { const y = 100 + (4 - i) * 66; o += `<rect x="60" y="${y}" width="${380 + i * 70}" height="56" rx="8" fill="${c}" stroke="#7a8a82"/>` + ftT(76, y + 24, `${p} · ${n}`, {fs:16, b:true}) + ftT(76, y + 45, d, {fs:13}) + ftT(60 + 380 + i * 70 - 12, y + 35, `${lpm} lpm`, {a:"end", fs:14, b:true}); });
    o += ftT(400, 452, "Se mide el pulso 15 segundos y se multiplica por 4. Valores orientativos, no reemplazan un control médico.", {a:"middle", fs:12, c:FT_SUAVE});
    return ftSvg(o + NF.pie("Figura de Lapacho. lpm: latidos por minuto, con el ejemplo de 15 años.")); }},
  {id:"ef-clase", mat:"educacion_fisica", t:"Momentos de una clase de Educación Física", k:/entrada en calor|vuelta a la calma|calentamiento|momentos de la clase de educacion fisica|estiramiento/, svg:() => {
    let o = ftT(400, 40, "Momentos de la clase", {a:"middle", fs:24, b:true});
    const M = [["Entrada en calor", "10 a 15 min", "movilidad articular, trote suave, juegos de activación", HIS_CLARO.naranja, FT_NARANJA], ["Parte central", "25 a 40 min", "contenido de la clase: técnica, juego, deporte, capacidades", HIS_CLARO.azul, FT_AZUL], ["Vuelta a la calma", "5 a 10 min", "caminata, respiración, estiramientos, cierre grupal", HIS_CLARO.verde, FT_VERDE]];
    M.forEach(([n, t, d, f, c], i) => { const x = 25 + i * 260; o += NF.r(x, 80, 230, 280, f, c, 14) + ftT(x + 115, 118, n, {a:"middle", fs:19, b:true}) + ftT(x + 115, 148, t, {a:"middle", fs:15, c:FT_SUAVE}) + hisTxtLineas(x + 115, 196, hisWrap(d, 22), {a:"middle", fs:15, lh:22}); if (i < 2) o += ftFlecha(x + 232, 220, x + 258, 220, FT_TINTA, 3); });
    o += ftT(400, 410, "La intensidad sube en la parte central y baja al final.", {a:"middle", fs:16, b:true});
    o += `<path d="M60 465 C200 465 250 425 400 422 C550 420 600 465 740 465" fill="none" stroke="${FT_ROJO}" stroke-width="3"/>`;
    return ftSvg(o + NF.pie("Figura de Lapacho. Tiempos orientativos para un módulo de 80 minutos.")); }}
];
FIG_MAS2.forEach(f => FIG_TEMA.push(f));

/* «frecuencia» sola también es de Educación Física: la figura de ondas pide ondas */
(() => { const f = FIG_TEMA.find(x => x.id === "onda"); if (f) f.k = /\bondas?\b|amplitud|longitud de onda|frecuencia de (una |la )?onda|periodo de una onda|transversal/; })();
/* Si el tema coincide con figuras de varias materias, primero las de la materia de la planificación */
function figurasTemaV139(){
  const L = figurasTemaV88(), m = val("materia"), tema = ftNorm(val("tema"));
  const prop = f => !m ? true : f.mat ? f.mat === m : f.his ? m === "historia" || m === "etica" : !f.bib && (m === "fisica" || m === "quimica");
  /* Si el tema nombra la figura con más palabras (p. ej. «fuentes de energía» frente a «energía»), va primero */
  const largo = f => { try { const r = f.k && f.k.exec(tema); return r ? r[0].length : 0; } catch (e) { return 0; } };
  const espec = f => largo(f) >= 12 ? largo(f) : 0;
  return L.map((f, i) => { const e = espec(f); return {f, i, e, p:e ? 0 : prop(f) ? 1 : 2}; }).sort((a, b) => a.p - b.p || b.e - a.e || a.i - b.i).map(x => x.f);
}
/* ---------- Enganches ---------- */
function ftRenderV89(){ ftRenderV88(); fxRender(); }
function kindLabelV91(img){ return img && img.kind === "formula" ? "Fórmula" : kindLabelV88(img); }
function bibPonerBoton(){
  const el = $("bibliografia"), lab = el && el.closest(".f") && el.closest(".f").querySelector("label");
  if (lab && !lab.parentElement.querySelector("[data-bib-apa]")) lab.insertAdjacentHTML("afterend", `<button type="button" class="linkbtn bib-btn" data-bib-apa="1">Ordenar (APA)</button>`);
}
function init102(){
  try {
    bibPonerBoton();
    if (init102.ok) return; init102.ok = true;
    new MutationObserver(() => { if ($("bibliografia") && !document.querySelector("[data-bib-apa]")) bibPonerBoton(); }).observe(document.body, {childList:true, subtree:true});
    document.addEventListener("click", e => {
      const t = e.target; if (!t.closest) return;
      if (t.closest("#img-fx") || t.closest("[data-fxnueva]")){ abrirFormula("", t.closest("#img-fx") ? val("img-momento") : ""); return; }
      const ed = t.closest("[data-fxedit]"); if (ed){ abrirFormula(ed.dataset.fxedit); return; }
      const ad = t.closest("[data-fxadd]"); if (ad){ fxAgregarTema(+ad.dataset.fxadd); return; }
      if (t.closest("[data-bib-apa]")) bibOrdenar();
    });
    fxRender();
  } catch (e) { registrarError("init102", e, "aviso"); }
}

/* ============================================================
   Versión 90: Laboratorio — preinforme, informe, protocolo, seguridad y rúbrica
   - Estructura del preinforme (6 partes) y del informe (8 partes) tal como la pide
     la cátedra de Laboratorio II del profesorado, para entregarla a los estudiantes.
   - 12 prácticas de Física, Química y Biología con objetivos, materiales, procedimiento,
     tabla de datos, cuestionario, cuidados y fórmulas (como imagen, igual que en la v89).
   - Rúbricas para corregir, normas de seguridad y una guía para diseñar la práctica
     (tipos de trabajos prácticos según Caamaño, 2003).
   - Todo se descarga en Word o PDF y se puede sumar a la planificación.
   ============================================================ */
LP_ICS.probeta = '<path d="M9 3.5h6M10 3.5V17a2 2 0 0 0 4 0V3.5"/><path d="M10 11h4"/><path d="M4.5 20.5h5M17 7.5h3M18.5 7.5v9.5a1.5 1.5 0 0 1-3 0"/>';
LP_IC_ID["btn-lab"] = "probeta";
try { LP_GR.escuela.splice(LP_GR.escuela.indexOf("btn-feria") + 1, 0, "btn-lab"); LP_GR_ID["btn-lab"] = "escuela"; } catch (e) { logSilencioso(e); }
try { const g = HOJA_GRUPOS.find(x => x[0] === "Proyectos y eventos"); if (g && !g[1].includes("btn-lab")) g[1].splice(g[1].indexOf("btn-feria") + 1, 0, "btn-lab"); } catch (e) { logSilencioso(e); }

/* Palabras cortas que van derechas dentro de una fórmula («valor de referencia») */
const FX_PALABRAS = new Set(["de", "del", "la", "el", "en", "al", "por"]);

/* ---------- 1. Formato de la cátedra ---------- */
const LAB_PRE = [
  ["Identificación", "Número y nombre de la práctica (un título corto que deje claro qué se estudia), fecha, integrantes con nombre y apellido, unidad, grupo y docente."],
  ["Marco teórico", "Las leyes, principios y teorías en que se basa la práctica. Con palabras propias y citando de dónde se sacó."],
  ["Materiales y equipos", "Todo lo que se va a usar, con la cantidad y, si corresponde, el alcance y la apreciación de cada instrumento."],
  ["Procedimiento (montaje y ejecución)", "Un resumen de cómo se arma y cómo se hace la experiencia: diagrama de flujo, mapa conceptual y dibujo del montaje."],
  ["Nota de seguridad", "Los cuidados con los equipos y materiales de esta práctica (calor, vidrio, reactivos, tensiones y corrientes)."],
  ["Referencias bibliográficas", "Autor, título, edición, lugar, editorial, año y páginas."]
];
const LAB_INF = [
  ["Identificación", "Los mismos datos que en el preinforme."],
  ["Resumen", "Entre 5 y 10 renglones: para qué se hizo el experimento y en qué consistió, con análisis y argumentos propios."],
  ["Tablas de datos y gráficas", "Los resultados obtenidos, numerados y con título, con unidades en cada columna. Se prefieren los gráficos. Los datos propios se distinguen de los tomados de otras fuentes. Si no hubo mediciones, se anotan las observaciones."],
  ["Evaluación y cálculos", "Las respuestas al cuestionario, con las ecuaciones y los cálculos. Cada símbolo se define la primera vez que aparece."],
  ["Análisis de resultados y de gráficas", "Se compara lo obtenido con la teoría. Si hay diferencias, se explican las causas y se proponen mejoras para el método. Se mencionan las dificultades y si las aproximaciones son válidas."],
  ["Observaciones", "Detalles que se notaron durante la experiencia y que pudieron influir en los resultados."],
  ["Conclusiones", "Una síntesis breve de lo que se comprobó y se aprendió, según los objetivos. Con palabras propias, sin copiar fragmentos de textos."],
  ["Referencias bibliográficas", "Con el mismo formato que en el preinforme."]
];
const LAB_DESEMP = ["Puntualidad", "Trabajo en equipo", "Comportamiento en el laboratorio", "Cumplimiento de las normas de seguridad", "Destreza en los montajes"];
/* En dos partes: una tabla larga y fija pasa al archivo de datos y el celular tendría que bajarlo de nuevo */
const LAB_SEG = [...[
  "Trabajar con guardapolvo y, cuando haga falta, con guantes y antiparras. El pelo largo, atado.",
  "No comer, no beber y no correr en el laboratorio. Mantener la mesa limpia y ordenada.",
  "Leer el protocolo antes de empezar y preguntar si algo no se entiende.",
  "Usar cada instrumento como se explicó. Si algo se rompe o se derrama, avisar enseguida.",
  "Todos los frascos con reactivos van etiquetados. Conocer los pictogramas de peligro.",
  "Los reactivos peligrosos y los experimentos de riesgo los maneja o supervisa el docente.",
  "No oler directamente: acercar el olor abanicando con la mano. Nunca probar sustancias.",
  "No pipetear con la boca: usar propipeta o jeringa.",
  "Siempre ácido sobre agua, de a poco y revolviendo; nunca al revés."
], ...[
  "No calentar sustancias inflamables a la llama directa ni trabajar con ellas cerca de una llama.",
  "Al calentar un tubo de ensayo, llenarlo hasta un tercio como máximo y no apuntar la boca hacia nadie.",
  "Usar vidrio resistente al calor (pyrex) y recordar que el vidrio caliente se ve igual que el frío.",
  "No tocar equipos eléctricos con las manos mojadas. Si se derrama líquido, desconectar primero.",
  "Si una sustancia toca la piel, lavar con abundante agua y jabón y avisar al docente. Si salta a los ojos, lavarlos con agua durante 15 minutos y pedir ayuda médica.",
  "Los residuos van donde indica el docente: no todo va a la pileta. El vidrio roto, a un recipiente aparte.",
  "Al terminar, dejar todo limpio y guardado, y lavarse las manos."
]];
const LAB_MAT_CAT = [
  ["Vidrio y plástico", "probetas, vasos de precipitados, matraces, pipetas, buretas, tubos de ensayo, embudos, embudo de decantación, cajas de Petri"],
  ["Instrumentos de medida", "balanza, termómetro, regla y calibre, cronómetro, multímetro, dinamómetro"],
  ["Material metálico", "soporte universal, pinzas y nueces, aro, tela metálica, trípode"],
  ["Microscopía", "microscopio, lupa, portaobjetos y cubreobjetos, pinzas, agujas de disección"],
  ["Calor", "mechero de gas o de alcohol, cápsulas de porcelana, crisoles"],
  ["Otros", "gradillas, frascos lavadores (piseta), goteros, propipeta"],
  ["Reactivos de uso escolar", "indicadores (fenolftaleína, indicador universal), colorantes (azul de metileno, lugol), ácidos diluidos, alcohol"]
];
const LAB_TIPOS = [
  ["Experiencias", "Para tomar contacto con un fenómeno (por ejemplo, observar un cambio de estado).", false],
  ["Experimentos ilustrativos", "Muestran un concepto o una ley ya vista en clase.", false],
  ["Ejercicios prácticos", "Para aprender a medir y a usar aparatos (por ejemplo, la balanza o el microscopio).", true],
  ["Experimentos para contrastar hipótesis", "Ponen a prueba una hipótesis de los estudiantes o del docente (por ejemplo, calcular el calor específico del agua).", true],
  ["Investigaciones", "Resolver un problema teórico o práctico diseñando la propia indagación.", false]
];
const LAB_DISENO = ["Planteamiento de cuestiones", "Formulación de hipótesis", "Objetivos que se quieren lograr", "Diseño del experimento", "Montaje de aparatos", "Obtención de datos", "Puesta en común: análisis de datos y discusión"];
const LAB_AL_DISENAR = [
  "Ser realista con los materiales que hay en la escuela.",
  "Tener en cuenta el nivel del curso y los contenidos ya vistos.",
  "Definir qué conceptos, procedimientos y actitudes se quieren trabajar.",
  "Probar la práctica antes de hacerla con los estudiantes.",
  "Entre dos protocolos posibles, elegir el más simple y el menos peligroso."
];
const LAB_REF = "Caamaño, A. (2003). Los trabajos prácticos en ciencias. En M. P. Jiménez Aleixandre (Coord.), Enseñar ciencias (pp. 95-118). Graó.";
const LAB_ERROR = ["Error relativo porcentual", "e_{%} = \\frac{|valor medido − valor de referencia|}{valor de referencia}·100", "Sirve para comparar el resultado con el valor de tablas en el análisis de resultados."];

/* ---------- 2. Prácticas ---------- */
const LAB_PRACTICAS = [
  {id:"medicion", area:"fisica", tipo:2, t:"Medir y calcular el error", k:/medicion|mediciones|errores? de medicion|incertez\w*|instrumentos de medicion|magnitudes|unidades de medida|calibre|apreciacion/,
    fund:"Toda medición tiene una incerteza. La apreciación del instrumento es la menor división que se puede leer, y repetir la medición permite calcular un valor más confiable.",
    hip:"Si medimos varias veces el mismo objeto, ¿obtenemos siempre el mismo valor? ¿Qué instrumento da un resultado más preciso?",
    obj:["Usar la regla, el calibre y la balanza indicando la apreciación de cada uno.", "Expresar una medición con su valor más probable y su incerteza."],
    mat:["Regla de 30 cm", "Calibre", "Balanza", "Cronómetro o celular", "Objetos para medir (moneda, cubo de madera, tornillo)"], rea:[],
    proc:["Anotar el alcance y la apreciación de cada instrumento.", "Cada integrante mide el largo, el ancho y el espesor del objeto con la regla y después con el calibre.", "Medir la masa tres veces con la balanza.", "Calcular el valor promedio de cada medida y su error relativo."],
    tabla:["Medida", "Instrumento", "Valor 1", "Valor 2", "Valor 3", "Promedio"], filas:["Largo | regla", "Largo | calibre", "Ancho | regla", "Ancho | calibre", "Espesor | regla", "Espesor | calibre", "Masa | balanza"],
    preg:["¿Cuál es la apreciación de cada instrumento?", "¿Por qué los valores no coinciden exactamente?", "¿Qué instrumento conviene para medir el espesor de una moneda? ¿Por qué?"],
    seg:["Manipular el calibre con cuidado: las puntas pueden lastimar."],
    fx:[["Valor promedio", "x_{prom} = \\frac{x_1 + x_2 + x_3}{3}", "x₁, x₂, x₃: mediciones"]]},
  {id:"densidad", area:"fisica", tipo:2, t:"Densidad de sólidos y líquidos", k:/densidad(?! (de )?(la )?poblac)|arquimedes|flotacion|empuje|\bflota|se hunde|masa y volumen|hidrostatica|\bfluidos/,
    fund:"La densidad relaciona la masa de un cuerpo con el volumen que ocupa. Es una propiedad de cada material: no depende de la cantidad.",
    hip:"¿Por qué algunos cuerpos flotan y otros se hunden? ¿Un trozo grande de un material tiene más densidad que uno chico?",
    obj:["Medir masas y volúmenes con la balanza y la probeta.", "Calcular la densidad de sólidos y líquidos y compararla con la de tablas."],
    mat:["Balanza", "Probeta graduada de 100 mL", "Vaso de precipitados", "Regla o calibre", "Cuerpos sólidos regulares e irregulares (cubo de madera, tornillos, piedras)", "Agua y otro líquido (aceite o alcohol)"], rea:[],
    proc:["Medir la masa de cada sólido con la balanza.", "Sólidos regulares: medir sus lados y calcular el volumen. Sólidos irregulares: medir el volumen por desplazamiento de agua en la probeta.", "Líquidos: pesar la probeta vacía, agregar 50 mL del líquido y volver a pesar.", "Calcular la densidad de cada material y buscar el valor de tablas."],
    tabla:["Material", "m (g)", "V (cm³)", "ρ (g/cm³)", "ρ de tablas"],
    preg:["¿Qué materiales flotarían en agua? Justificá con tus datos.", "Si partimos el cuerpo por la mitad, ¿qué pasa con su densidad?", "¿Por qué un barco de hierro flota y un clavo se hunde?"],
    seg:["El alcohol se mantiene lejos de cualquier llama.", "Secar enseguida el agua que se derrame sobre la mesa o cerca de la balanza."],
    fx:[["Densidad", "\\rho = m/V", "ρ: densidad · m: masa · V: volumen"]]},
  {id:"pendulo", area:"fisica", tipo:3, t:"Péndulo simple: período y longitud", k:/pendulo|oscilacion\w*|movimiento oscilatorio|movimiento armonico|periodo de un pendulo/,
    fund:"Un péndulo simple es una masa colgada de un hilo. Para oscilaciones pequeñas, el tiempo de una oscilación (período) depende de la longitud del hilo y de la gravedad.",
    hip:"El período depende de la longitud del hilo y no de la masa que cuelga.",
    obj:["Medir el período de un péndulo para distintas longitudes y masas.", "Graficar T² en función de L y calcular la aceleración de la gravedad."],
    mat:["Soporte universal con nuez y pinza", "Hilo que no se estire (1,5 m)", "Dos masas distintas (plomadas o tuercas)", "Cinta métrica", "Cronómetro o celular", "Transportador"], rea:[],
    proc:["Atar la masa y medir la longitud desde el punto de apoyo hasta el centro de la masa.", "Separar el péndulo unos 10° y soltarlo sin empujar.", "Medir el tiempo de 10 oscilaciones y dividirlo por 10. Repetir tres veces.", "Hacer lo mismo con cuatro longitudes distintas y, para una de ellas, con la otra masa."],
    tabla:["L (m)", "t de 10 oscilaciones (s)", "T (s)", "T² (s²)"], filas:["0,25", "0,50", "0,75", "1,00", "1,00 (otra masa)"],
    preg:["¿Cambió el período al cambiar la masa? ¿Se cumplió la hipótesis?", "¿Qué forma tiene el gráfico de T² en función de L?", "Calculá g con tus datos y comparalo con 9,8 m/s²."],
    seg:["Dejar espacio libre alrededor del péndulo para no golpear a nadie."],
    fx:[["Período del péndulo", "T = 2·\\pi·\\sqrt{L/g}", "T: período (s) · L: longitud (m) · g: gravedad (m/s²)"], ["Gravedad a partir del período", "g = \\frac{4·\\pi^2·L}{T^2}", ""]]},
  {id:"hooke", area:"fisica", tipo:3, t:"Ley de Hooke: el estiramiento de un resorte", k:/hooke|resortes?|(fuerza|energia|energia potencial) elastica|dinamometro|deformacion elastica/,
    fund:"Mientras no se supere su límite elástico, un resorte se estira en proporción a la fuerza que se le aplica. La constante del resorte indica cuánto cuesta estirarlo.",
    hip:"Si duplicamos el peso que cuelga del resorte, el estiramiento también se duplica.",
    obj:["Medir el estiramiento de un resorte para distintas fuerzas.", "Obtener la constante elástica a partir del gráfico F en función de Δx."],
    mat:["Soporte universal", "Resorte", "Portapesas y pesas de masa conocida", "Regla", "Balanza"], rea:[],
    proc:["Colgar el resorte y marcar la posición de su extremo sin carga.", "Agregar pesas de a una y medir el estiramiento cada vez.", "Calcular el peso de cada carga (P = m·g).", "Graficar F en función de Δx y calcular la pendiente."],
    tabla:["m (kg)", "F = P (N)", "Δx (m)", "F/Δx (N/m)"],
    preg:["¿Qué forma tiene el gráfico? ¿Qué representa la pendiente?", "¿Se cumplió la hipótesis?", "¿Qué pasaría si colgáramos una carga muy grande?"],
    seg:["No colgar más peso del que el resorte aguanta: si no vuelve a su largo original, ya se deformó.", "Usar antiparras."],
    fx:[["Ley de Hooke", "F = k·\\Delta x", "F: fuerza (N) · k: constante elástica (N/m) · Δx: estiramiento (m)"], ["Peso", "P = m·g", "P: peso (N) · m: masa (kg) · g: 9,8 m/s²"]]},
  {id:"mruv", area:"fisica", tipo:3, t:"Movimiento en un plano inclinado", k:/mruv|uniformemente (variado|acelerado)|plano inclinado|aceleracion|cinematica/,
    fund:"Una bolita que rueda por un plano inclinado aumenta su velocidad de manera uniforme: recorre distancias proporcionales al cuadrado del tiempo.",
    hip:"Si la bolita tarda el doble de tiempo, recorre cuatro veces la distancia.",
    obj:["Medir tiempos y distancias en un plano inclinado.", "Calcular la aceleración y reconocer el MRUV en el gráfico."],
    mat:["Tabla o riel de 1,5 a 2 m", "Bolita o carrito", "Tacos para inclinar", "Cinta métrica", "Cronómetro o celular (sirve filmar en cámara lenta)"], rea:[],
    proc:["Inclinar el riel y marcar distancias cada 30 cm desde la largada.", "Soltar la bolita desde el reposo y medir el tiempo hasta cada marca, tres veces.", "Calcular el promedio y t².", "Graficar d en función de t y d en función de t²."],
    tabla:["d (m)", "t₁ (s)", "t₂ (s)", "t₃ (s)", "t promedio (s)", "t² (s²)"], filas:["0,30", "0,60", "0,90", "1,20", "1,50"],
    preg:["¿Qué forma tiene cada gráfico?", "Calculá la aceleración con tus datos.", "¿Qué pasaría con la aceleración si se inclina más el riel?"],
    seg:["Atajar la bolita al final del riel para que no caiga al piso."],
    fx:[["Desplazamiento desde el reposo", "d = \\frac{1}{2}·a·t^2", "d: distancia (m) · a: aceleración (m/s²) · t: tiempo (s)"], ["Aceleración a partir de los datos", "a = \\frac{2·d}{t^2}", ""]]},
  {id:"mru", area:"fisica", tipo:2, t:"Movimiento rectilíneo uniforme: la burbuja", k:/\bmru\b|movimiento rectilineo uniforme|velocidad constante|rapidez/,
    fund:"En un tubo con agua, una burbuja sube con velocidad constante: recorre distancias iguales en tiempos iguales.",
    hip:"La burbuja recorre distancias iguales en tiempos iguales.",
    obj:["Medir posiciones y tiempos de un móvil.", "Construir el gráfico de posición en función del tiempo y calcular la velocidad."],
    mat:["Tubo transparente de 1 m cerrado, con agua y una burbuja", "Cinta métrica o marcas cada 10 cm", "Cronómetro o celular", "Soporte para inclinarlo"], rea:[],
    proc:["Inclinar el tubo siempre con el mismo ángulo.", "Medir el tiempo que tarda la burbuja en llegar a cada marca, tres veces.", "Calcular el promedio y graficar la posición en función del tiempo.", "Repetir con otra inclinación."],
    tabla:["x (cm)", "t₁ (s)", "t₂ (s)", "t₃ (s)", "t promedio (s)"], filas:["10", "20", "30", "40", "50", "60", "70", "80"],
    preg:["¿Qué forma tiene el gráfico? ¿Qué indica la pendiente?", "¿Cambió la velocidad con otra inclinación?"],
    seg:["Revisar que el tubo esté bien cerrado antes de moverlo."],
    fx:[["Velocidad en el MRU", "v = \\Delta x/\\Delta t", "v: velocidad · Δx: desplazamiento · Δt: intervalo de tiempo"]]},
  {id:"ohm", area:"fisica", tipo:3, t:"Ley de Ohm", k:/ley de ohm|circuitos?|resistencia electrica|corriente electrica|tension electrica|electricidad|electrodinamica|multimetro/,
    fund:"En un resistor, la intensidad de la corriente es proporcional a la tensión aplicada. El cociente entre ambas es la resistencia.",
    hip:"Si duplicamos la tensión, la intensidad también se duplica.",
    obj:["Armar un circuito en serie y medir tensión e intensidad con el multímetro.", "Comprobar la ley de Ohm y comparar R con el valor del código de colores."],
    mat:["Fuente de baja tensión o pilas de 1,5 V con portapilas", "Dos resistores (por ejemplo, 100 Ω y 220 Ω)", "Multímetro (o un voltímetro y un amperímetro)", "Cables con pinzas cocodrilo", "Interruptor"], rea:[],
    proc:["Leer el código de colores de cada resistor.", "Armar el circuito con el amperímetro en serie y el voltímetro en paralelo con el resistor. El docente lo revisa antes de conectar.", "Medir la intensidad para 1,5 V, 3 V, 4,5 V y 6 V.", "Repetir con el otro resistor y graficar V en función de I."],
    tabla:["Resistor", "V (V)", "I (A)", "V/I (Ω)"], filas:["R₁ | 1,5", "R₁ | 3", "R₁ | 4,5", "R₁ | 6", "R₂ | 1,5", "R₂ | 3", "R₂ | 4,5", "R₂ | 6"],
    preg:["¿El cociente V/I se mantuvo? ¿Qué representa?", "¿Coincide con el valor del código de colores? Calculá el error relativo.", "¿Qué resistor tiene la recta más inclinada?"],
    seg:["Trabajar solo con baja tensión (pilas o fuente de hasta 12 V). Nunca conectar a la red de 220 V.", "Desconectar antes de cambiar algo del circuito.", "No tocar los resistores después de usarlos: pueden estar calientes."],
    fx:[["Ley de Ohm", "V = I·R", "V: tensión (V) · I: intensidad (A) · R: resistencia (Ω)"], ["Potencia eléctrica", "P = V·I", "P: potencia (W)"]]},
  {id:"calor", area:"fisica", tipo:3, t:"Calor específico y equilibrio térmico", k:/calor y (la )?temperatura|temperatura|energia termica|calor especifico|calorimetr\w*|equilibrio termico|calor sensible|temperatura y calor|cantidad de calor|transferencia de calor/,
    fund:"Cuando se mezclan cuerpos a distinta temperatura, el calor que cede el más caliente lo absorbe el más frío hasta que llegan a la misma temperatura. El calor específico indica cuánto calor hace falta para calentar 1 g de un material en 1 °C.",
    hip:"La temperatura final de la mezcla queda más cerca de la temperatura del cuerpo que tiene más masa.",
    obj:["Medir temperaturas y masas para estudiar el equilibrio térmico.", "Calcular el calor específico de un metal con el calorímetro."],
    mat:["Calorímetro (sirve un termo o un vaso de telgopor con tapa)", "Termómetro", "Balanza", "Pava eléctrica o mechero con trípode y tela metálica", "Vaso de precipitados", "Cilindro metálico (aluminio o bronce) con hilo", "Pinza"], rea:[],
    proc:["Pesar el agua fría del calorímetro y medir su temperatura.", "Calentar el metal en agua hirviendo durante unos minutos (queda a unos 100 °C).", "Pasarlo rápido al calorímetro, tapar y revolver suavemente.", "Anotar la temperatura del agua cada 30 segundos hasta que deje de subir: ese valor es la temperatura final.", "Calcular el calor específico del metal."],
    tabla:["Cuerpo", "m (g)", "T inicial (°C)", "T final (°C)", "ΔT (°C)"], filas:["Agua fría", "Metal"],
    preg:["¿Qué cuerpo cedió calor y cuál lo absorbió?", "Calculá el calor específico del metal y comparalo con el de tablas.", "¿Por dónde se pudo perder calor? ¿Cómo mejorarías el método?"],
    seg:["El agua hirviendo y el metal caliente queman: usar pinza y guantes térmicos.", "Si se usa mechero: pelo atado, mangas recogidas y nada inflamable cerca."],
    fx:[["Calor sensible", "Q = m·c·\\Delta T", "Q: calor (cal o J) · m: masa · c: calor específico · ΔT: cambio de temperatura"], ["Equilibrio térmico", "Q_{cedido} + Q_{absorbido} = 0", ""]]},
  {id:"refraccion", area:"fisica", tipo:1, t:"Refracción de la luz", k:/refraccion|ley de snell|indice de refraccion|\boptica\b(?! del)|reflexion y refraccion|reflexion de la luz|propagacion de la luz/,
    fund:"Cuando la luz pasa de un medio a otro cambia de dirección. La relación entre los ángulos de incidencia y de refracción depende de los índices de refracción de cada medio.",
    hip:"Cuanto mayor es el ángulo de incidencia, mayor es el ángulo de refracción, pero no en la misma proporción.",
    obj:["Medir ángulos de incidencia y de refracción.", "Calcular el índice de refracción del acrílico o del agua."],
    mat:["Puntero láser de baja potencia o caja de luz con ranura", "Bloque semicircular de acrílico o recipiente transparente con agua", "Transportador o círculo graduado impreso", "Hoja blanca"], rea:[],
    proc:["Apoyar el bloque sobre el círculo graduado, con la cara plana sobre el diámetro.", "Hacer incidir el rayo en el centro con ángulos de 10°, 20°, 30°, 40° y 50°.", "Medir el ángulo de refracción en cada caso.", "Calcular el cociente entre los senos."],
    tabla:["θ₁ (°)", "θ₂ (°)", "sen θ₁", "sen θ₂", "sen θ₁ / sen θ₂"], filas:["10", "20", "30", "40", "50"],
    preg:["¿El cociente de los senos se mantuvo? ¿Qué representa?", "¿El rayo se acerca o se aleja de la normal al entrar al acrílico?", "Buscá el índice de refracción de tablas y calculá el error relativo."],
    seg:["Nunca apuntar el láser a los ojos de nadie ni mirarlo de frente.", "Cuidar que el reflejo no vaya hacia la cara de los compañeros."],
    fx:[["Ley de Snell", "n_1·sen \\theta_1 = n_2·sen \\theta_2", "n: índices de refracción · θ: ángulos con la normal"]]},
  {id:"separacion", area:"quimica", tipo:2, t:"Separación de los componentes de una mezcla", k:/separacion de (mezclas|fases|componentes)|metodos de separacion|sistemas? materiales?|mezclas|soluciones|filtracion|decantacion|evaporacion/,
    fund:"Los componentes de una mezcla conservan sus propiedades, y por eso se pueden separar con métodos físicos: tamización, imantación, filtración, decantación y evaporación.",
    hip:"Con métodos físicos podemos recuperar cada componente de una mezcla de arena, sal, limaduras de hierro y agua.",
    obj:["Reconocer las fases y los componentes de un sistema material.", "Elegir y aplicar el método de separación adecuado para cada caso."],
    mat:["Imán envuelto en una bolsa", "Vaso de precipitados", "Embudo y papel de filtro", "Varilla de vidrio", "Cápsula de porcelana", "Mechero, trípode y tela metálica", "Embudo de decantación", "Arena, sal fina, limaduras de hierro, agua y aceite"], rea:[],
    proc:["Separar las limaduras de hierro con el imán.", "Agregar agua, revolver para disolver la sal y filtrar: la arena queda en el papel.", "Evaporar el agua del filtrado en la cápsula para recuperar la sal.", "En otro sistema, separar agua y aceite con el embudo de decantación."],
    tabla:["Componente", "Propiedad que se aprovechó", "Método de separación"], filas:["Limaduras de hierro", "Arena", "Sal", "Aceite"],
    preg:["¿Cuántas fases y cuántos componentes tenía el sistema al principio?", "¿Por qué la sal no queda en el papel de filtro?", "Armá un diagrama de flujo con el orden de los métodos."],
    seg:["La cápsula y la tela metálica quedan calientes: usar pinza.", "Antiparras durante la evaporación (puede saltar).", "El aceite no va a la pileta: se junta en una botella cerrada."],
    fx:[["Concentración en masa", "C = m_{soluto}/V_{solución}", "C: concentración (g/L)"]]},
  {id:"acidobase", area:"quimica", tipo:1, t:"Ácidos y bases con un indicador casero", k:/acidos? y bases|acidez|\bph\b|indicador(es)? (acido|de ph|natural|casero)\w*|neutralizacion|repollo colorado/,
    fund:"Algunas sustancias cambian de color según el medio sea ácido o básico. El jugo de repollo colorado es un indicador natural: toma colores distintos a lo largo de la escala de pH.",
    hip:"Los productos de limpieza son básicos y los alimentos ácidos cambian el indicador hacia el rojo.",
    obj:["Preparar un indicador natural.", "Clasificar sustancias de uso cotidiano en ácidas, neutras o básicas."],
    mat:["Repollo colorado", "Agua caliente", "Colador", "Tubos de ensayo y gradilla", "Goteros", "Tiras de pH (opcional)"], rea:["Vinagre", "Jugo de limón", "Bicarbonato de sodio en agua", "Agua jabonosa", "Leche de magnesia", "Agua de la canilla"],
    proc:["Cortar el repollo, dejarlo en agua caliente 10 minutos y colar: ese líquido es el indicador.", "Poner 2 mL de cada sustancia en un tubo rotulado.", "Agregar 10 gotas de indicador y anotar el color.", "Ordenar las sustancias según el color y, si hay, comprobar con tiras de pH."],
    tabla:["Sustancia", "Color con el indicador", "Ácida, neutra o básica", "pH aproximado"], filas:["Vinagre", "Jugo de limón", "Bicarbonato de sodio en agua", "Agua jabonosa", "Leche de magnesia", "Agua de la canilla"],
    preg:["¿Qué sustancias resultaron ácidas y cuáles básicas?", "¿Qué pasa si a un tubo con vinagre le agregamos bicarbonato de a poco?", "¿Para qué sirve conocer el pH en la vida cotidiana?"],
    seg:["No probar ninguna sustancia, aunque sea de uso cotidiano.", "Usar antiparras y lavar las manos al terminar."],
    fx:[["pH", "pH = −log[H^+]", "[H⁺]: concentración de iones hidrógeno (mol/L)"]]},
  {id:"celulas", area:"biologia", tipo:2, t:"Observación de células al microscopio", k:/\bcelulas?\b(?! (solar|foto|de combust|electro|galvan|de carga))|microscopi\w*|tejido vegetal|epitelio|celula vegetal|celula animal|niveles de organizacion/,
    fund:"Todos los seres vivos están formados por células. Con el microscopio óptico se pueden distinguir la pared celular y el núcleo en células vegetales y la membrana y el núcleo en células animales.",
    hip:"Las células de la cebolla y las de la mucosa bucal tienen partes en común y diferencias que se pueden ver al microscopio.",
    obj:["Usar el microscopio óptico enfocando de menor a mayor aumento.", "Preparar muestras y dibujar células vegetales y animales."],
    mat:["Microscopio óptico", "Portaobjetos y cubreobjetos", "Cebolla", "Hisopo", "Gotero", "Pinza fina", "Papel absorbente"], rea:["Lugol o azul de metileno"],
    proc:["Sacar con la pinza la tela fina de la cara interna de una capa de cebolla y extenderla sobre el portaobjetos.", "Agregar una gota de lugol y apoyar el cubreobjetos en ángulo para que no queden burbujas.", "Raspar suavemente el interior de la mejilla con el hisopo, extenderlo en otro portaobjetos y teñir con azul de metileno.", "Observar con el menor aumento, enfocar y después pasar al mayor. Dibujar lo que se ve e indicar el aumento."],
    tabla:["Muestra", "Aumento", "Partes que se observan", "Forma de las células"], filas:["Piel de cebolla | menor", "Piel de cebolla | mayor", "Mucosa bucal | menor", "Mucosa bucal | mayor"],
    preg:["¿Qué estructuras viste en cada tipo de célula?", "¿Por qué hay que teñir las muestras?", "¿Cómo se calcula el aumento total del microscopio?"],
    seg:["El corte de la cebolla lo hace el docente si se usa bisturí.", "El hisopo se tira después de usarlo; cada estudiante usa el suyo.", "Los colorantes manchan: guardapolvo y guantes."],
    fx:[["Aumento total", "A = A_{ocular}·A_{objetivo}", "A: aumento"]]},
  {id:"newton", area:"fisica", tipo:3, t:"Segunda ley de Newton: el carrito y las pesas", k:/leyes? de newton|segunda ley|principio de masa|\bdinamica(?! de (la )?poblac)|fuerza y aceleracion|fuerzas? neta/,
    fund:"La aceleración de un cuerpo es proporcional a la fuerza neta que recibe. Acá el peso que cuelga tira de todo el conjunto: el carrito, las pesas que lleva encima y las que cuelgan.",
    hip:"Si la masa del conjunto no cambia y duplicamos el peso que cuelga, la aceleración también se duplica.",
    obj:["Medir la aceleración de un carrito para distintas fuerzas.", "Reconocer en el gráfico F en función de a la masa del conjunto."],
    mat:["Carrito que ruede bien", "Hilo", "Seis pesas iguales de masa conocida (o tuercas)", "Polea, o un borde de mesa liso", "Cinta métrica", "Balanza", "Celular para filmar en cámara lenta"], rea:[],
    proc:["Medir la masa del conjunto: carrito, hilo y todas las pesas.", "Marcar 1 m de recorrido sobre la mesa y poner un tope antes del borde.", "Colgar una pesa del hilo y dejar las otras sobre el carrito. Soltar desde el reposo y medir el tiempo que tarda en recorrer 1 m, tres veces.", "Pasar de a una las pesas del carrito al hilo, así la masa del conjunto no cambia, y repetir.", "Calcular la aceleración con el tiempo promedio y graficar F en función de a."],
    tabla:["m que cuelga (kg)", "F = P (N)", "t promedio (s)", "t² (s²)", "a (m/s²)", "F/a (kg)"], filas:[],
    preg:["¿Qué forma tiene el gráfico? ¿Qué representa la pendiente?", "¿Se parece F/a a la masa que midieron con la balanza? ¿Qué puede explicar la diferencia?", "¿Por qué las pesas se pasan del carrito al hilo en lugar de agregar pesas nuevas?"],
    seg:["Poner un tope antes del borde para que el carrito no caiga.", "Dejar un trapo o una caja debajo de las pesas y no poner los pies ahí."],
    fx:[["Segunda ley de Newton", "F = m·a", "F: fuerza neta (N) · m: masa del conjunto (kg) · a: aceleración (m/s²)"], ["Aceleración desde el reposo", "a = \\frac{2·d}{t^2}", "d: distancia (m) · t: tiempo (s)"]]},
  {id:"electroiman", area:"fisica", tipo:3, t:"Electroimán: más vueltas, más fuerza", k:/electroiman|electromagnet\w*|campo magnetico|magnetismo|imanes?\b|\bbobinas?\b|induccion/,
    fund:"Una corriente eléctrica produce un campo magnético a su alrededor. Si el alambre se enrolla, los campos de cada vuelta se suman, y el hierro del centro los refuerza.",
    hip:"Con el doble de vueltas, el electroimán levanta más clips.",
    obj:["Construir un electroimán y comprobar que funciona solo con corriente.", "Estudiar cómo cambia su fuerza con la cantidad de vueltas."],
    mat:["Clavo grande o tornillo de hierro", "3 m de alambre de cobre esmaltado", "Pila grande de 1,5 V (tipo D)", "Lija fina", "Clips de metal", "Brújula (opcional)"], rea:[],
    proc:["Lijar las dos puntas del alambre hasta que se vea el cobre.", "Enrollar 20 vueltas en el clavo, siempre para el mismo lado, sin cortar el alambre que sobra: así la corriente es casi la misma en todos los casos.", "Conectar las puntas a la pila unos segundos, contar cuántos clips levanta y desconectar. Repetir tres veces.", "Hacer lo mismo con 40 y con 60 vueltas.", "Acercar la brújula, dar vuelta la pila y anotar qué cambia."],
    tabla:["Vueltas", "Clips 1", "Clips 2", "Clips 3", "Promedio"], filas:["20", "40", "60"],
    preg:["¿Qué pasa con los clips al desconectar la pila?", "¿Se cumplió la hipótesis? ¿Qué muestran los datos?", "¿Qué cambió en la brújula al dar vuelta la pila?", "¿Dónde se usan electroimanes en la vida cotidiana?"],
    seg:["No dejar el alambre conectado más de cinco segundos: el alambre y la pila se calientan.", "Usar solo pilas comunes de 1,5 V: nunca la red de 220 V, ni baterías de auto o de celular."],
    fx:[["Campo magnético de una bobina larga", "B = \\mu_0·N·I/L", "N: número de vueltas · I: intensidad (A) · L: largo de la bobina (m); sin el núcleo de hierro"]]},
  {id:"masa", area:"quimica", tipo:3, t:"Conservación de la masa en una reacción", k:/conservacion de la masa|lavoisier|reaccion(es)? quimicas?|cambios? quimicos?|transformaciones quimicas|ecuacion(es)? quimicas?|estequiometr\w*/,
    fund:"En una reacción química los átomos se reacomodan, pero no aparecen ni desaparecen. Por eso, si nada puede entrar ni salir, la masa total es la misma antes y después.",
    hip:"Si la botella está tapada, la masa no cambia aunque se forme un gas.",
    obj:["Comparar la masa antes y después de una reacción, en un sistema cerrado y en uno abierto.", "Reconocer que el gas que se forma también tiene masa."],
    mat:["Botella de gaseosa de plástico de 500 mL, con tapa", "Balanza que mida décimas de gramo", "Vasito de plástico chico", "Jeringa sin aguja o probeta"], rea:["20 mL de vinagre", "1 g de bicarbonato de sodio"],
    proc:["Poner el vinagre en la botella y el bicarbonato en el vasito.", "Pesar todo junto: botella con vinagre, tapa y vasito con bicarbonato.", "Volcar el bicarbonato, tapar enseguida y dejar el vasito vacío en la balanza.", "Cuando deje de burbujear, volver a pesar todo.", "Aflojar la tapa despacio, esperar un minuto y pesar por última vez con la tapa puesta."],
    tabla:["Momento", "Masa total (g)", "Qué se observa"], filas:["Antes de mezclar", "Después, con la tapa puesta", "Después de abrir"],
    preg:["¿Cambió la masa mientras la botella estuvo tapada? ¿Se cumplió la hipótesis?", "¿Qué pasó al abrirla? ¿Adónde fue la masa que falta?", "Si se escapó algo de gas antes de tapar, ¿cómo se nota en los datos?"],
    seg:["No usar más de 1 g de bicarbonato ni una botella de vidrio: el gas hace presión adentro.", "Abrir despacio, con la boca de la botella lejos de la cara. Usar antiparras."],
    fx:[["Conservación de la masa", "m_{antes} = m_{después}", "en un sistema cerrado"]]},
  {id:"osmosis", area:"biologia", tipo:3, t:"Ósmosis en la papa", k:/osmosis|transporte (celular|pasivo|a traves)|membrana (plasmatica|celular)|permeabilidad|turgencia/,
    fund:"La membrana de las células deja pasar el agua con más facilidad que la sal. El agua se mueve hacia donde hay más sales disueltas: por eso un trozo de papa gana o pierde agua según la solución en la que está.",
    hip:"En agua sola la papa gana masa; en agua con mucha sal, la pierde.",
    obj:["Medir cómo cambia la masa de la papa en soluciones con distinta cantidad de sal.", "Explicar el cambio con el movimiento de agua a través de la membrana."],
    mat:["Papa cruda", "Cuchillo y tabla", "Balanza que mida décimas de gramo", "Cuatro vasos iguales", "Papel absorbente", "Reloj"], rea:["Sal fina", "Agua"],
    proc:["Preparar cuatro vasos con la misma cantidad de agua: uno sin sal y tres con 10, 20 y 40 gramos de sal por litro.", "Cortar cuatro bastones de papa iguales, sin cáscara. Secarlos y pesarlos.", "Dejar un bastón en cada vaso durante 40 minutos.", "Sacarlos, secarlos con papel sin apretar y volver a pesarlos.", "Calcular el cambio porcentual de cada uno."],
    tabla:["Solución", "m inicial (g)", "m final (g)", "Cambio (%)", "Firme o blanda"], filas:["Agua sola", "10 g/L", "20 g/L", "40 g/L"],
    preg:["¿Qué bastones ganaron masa y cuáles perdieron? ¿Para dónde se movió el agua?", "¿Con cuánta sal la masa casi no cambiaría?", "¿Por qué se conserva la carne en sal? ¿Qué le pasa a una planta si el suelo es muy salado?"],
    seg:["Los cortes los hace el docente, o se llevan los bastones ya cortados.", "No comer la papa ni probar las soluciones."],
    fx:[["Cambio porcentual de la masa", "cambio = \\frac{m_{final} − m_{inicial}}{m_{inicial}}·100", "Da negativo si la papa perdió agua"]]},
  {id:"fotosintesis", area:"biologia", tipo:3, t:"Fotosíntesis: burbujas de oxígeno y luz", k:/fotosintesis|autotrof\w*|cloroplastos?|clorofila/,
    fund:"Con la energía de la luz, las plantas usan dióxido de carbono y agua para fabricar su alimento, y liberan oxígeno. En una planta acuática ese oxígeno sale en burbujas que se pueden contar.",
    hip:"Cuanto más cerca está la lámpara, más burbujas por minuto salen de la planta.",
    obj:["Contar las burbujas que libera una planta acuática con distinta luz.", "Relacionar la cantidad de luz con la fotosíntesis."],
    mat:["Planta acuática fresca (elodea u otra de acuario)", "Vaso de precipitados grande", "Embudo transparente", "Tubo de ensayo", "Lámpara led", "Regla", "Cronómetro o celular"], rea:["Bicarbonato de sodio, una pizca"],
    proc:["Llenar el vaso con agua, disolver la pizca de bicarbonato (aporta dióxido de carbono) y poner la planta debajo del embudo.", "Llenar el tubo con agua, taparlo con el dedo y darlo vuelta sobre el embudo sin que entre aire.", "Oscurecer el aula y poner la lámpara a 10 cm. Esperar tres minutos.", "Contar las burbujas que salen en un minuto, tres veces.", "Repetir a 20, 30 y 40 cm, esperando tres minutos cada vez."],
    tabla:["Distancia (cm)", "Burbujas 1", "Burbujas 2", "Burbujas 3", "Promedio"], filas:["10", "20", "30", "40"],
    preg:["¿Qué pasó con las burbujas al alejar la lámpara?", "¿Cómo podrías comprobar que el gas es oxígeno y no aire?", "¿Por qué conviene una lámpara led, que calienta poco?", "¿Qué hace la planta de noche?"],
    seg:["Mantener la lámpara, el cable y el enchufe lejos del agua, y no tocarlos con las manos mojadas."],
    fx:[]},
  {id:"adn", area:"biologia", tipo:0, t:"Extracción de ADN de una fruta", k:/\badn\b|acidos nucleicos|material genetico|genetica|\bgen(es)?\b|cromosomas?|herencia/,
    fund:"El ADN está en el núcleo de las células. El detergente rompe las membranas, la sal ayuda a que las moléculas de ADN se junten y, como no se disuelve en alcohol frío, el ADN aparece como una hebra blanca. Sale mezclado con otras sustancias de la célula.",
    hip:"¿Se puede ver el ADN sin microscopio?",
    obj:["Extraer ADN de células vegetales con materiales de cocina.", "Explicar para qué sirve cada paso."],
    mat:["Media banana o tres frutillas", "Bolsa con cierre", "Colador o filtro de café", "Vaso y tubo de ensayo", "Cuchara", "Palillo largo"], rea:["Agua, 100 mL", "Sal fina, una cucharadita", "Detergente, dos cucharadas", "Alcohol fino enfriado en el congelador"],
    proc:["Disolver la sal y el detergente en el agua, revolviendo despacio para no hacer espuma.", "Poner la fruta en la bolsa con seis cucharadas de esa solución, cerrarla sin aire y pisarla con los dedos dos minutos.", "Colar y pasar un poco del líquido al tubo.", "Inclinar el tubo y agregar por la pared, muy despacio, la misma cantidad de alcohol frío.", "Esperar cinco minutos sin moverlo y levantar las hebras con el palillo."],
    tabla:["Paso", "Qué se observa", "Para qué sirve"], filas:["Pisar la fruta con la solución", "Colar", "Agregar el alcohol frío"],
    preg:["¿Qué hace el detergente con las membranas de las células?", "¿Dónde aparece el ADN, en el jugo, en el alcohol o en el límite entre los dos?", "¿Por qué se ve, si una molécula de ADN es demasiado fina para verla?"],
    seg:["El alcohol se enciende con facilidad: ninguna llama cerca, y el docente lo reparte.", "No comer la fruta ni probar la solución."],
    fx:[]}
];
/* Dibujo del montaje de cada práctica (hoja blanca de 480 × 300, como las demás figuras) */
const labTx = (x, y, s, a) => `<text x="${x}" y="${y}" font-size="17"${a ? ` text-anchor="${a}"` : ""} fill="${FT_TINTA}">${s}</text>`;
const labLn = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c || FT_TINTA}" stroke-width="${w || 2.5}" stroke-linecap="round" stroke-linejoin="round"${x || ""}/>`;
const labRc = (x, y, w, h, f, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 3}" fill="${f}" stroke="${FT_TINTA}" stroke-width="2"/>`;
const labCi = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${FT_TINTA}" stroke-width="2"/>`;
const labMesa = () => `<rect x="0" y="262" width="480" height="10" fill="#d9cbb3"/>${labLn("M0 262 H480")}`;
/* vaso: x, y de la boca, ancho, alto, altura del líquido y su color */
const labVaso = (x, y, w, h, l, c) => `${l ? `<rect x="${x + 2}" y="${y + h - l}" width="${w - 4}" height="${l - 2}" fill="${c || "#cfe3f5"}"/>` : ""}${labLn(`M${x} ${y} V${y + h} H${x + w} V${y}`)}`;
const labSop = (x, y, b) => `${labRc(x - 24, 252, 78, 10, FT_GRIS)}${labLn(`M${x} 252 V${y}`, FT_TINTA, 5)}${labLn(`M${x} ${y + 12} H${b}`, FT_TINTA, 5)}`;
const labRegla = (x, y, h, n) => labRc(x, y, 18, h, "#f6e7a8") + Array.from({length:n || 9}, (_, i) => labLn(`M${x} ${(y + (i + 1) * h / ((n || 9) + 1)).toFixed(1)} h${i % 2 ? 9 : 6}`, FT_TINTA, 1.5)).join("");
const labFl = (d, c) => labLn(d, c || FT_AZUL, 2.5);
const LAB_DIB = {
  medicion:() => labMesa() + labRc(40, 222, 200, 22, "#f6e7a8") + Array.from({length:19}, (_, i) => labLn(`M${50 + i * 10} 222 v${i % 5 ? 6 : 11}`, FT_TINTA, 1.4)).join("") + labRc(60, 182, 70, 40, "#d9b98a") + labTx(40, 170, "objeto") + labTx(250, 240, "regla")
    + labRc(60, 78, 200, 14, "#dfe5e2") + labLn("M60 78 V130 L74 104 V92 M150 92 V130 L136 104 V92") + labRc(136, 72, 62, 26, "#c3cdc8") + labCi(105, 111, 15, "#e0b84c") + labTx(270, 92, "calibre") + labRc(340, 206, 110, 56, "#e9f2ed", 8) + labRc(352, 196, 86, 10, FT_GRIS) + labRc(376, 224, 40, 22, "#ffffff") + labTx(395, 184, "balanza", "middle"),
  densidad:() => labMesa() + labRc(30, 206, 110, 56, "#e9f2ed", 8) + labRc(42, 196, 86, 10, FT_GRIS) + labRc(66, 224, 40, 22, "#ffffff") + labRc(66, 158, 38, 38, "#d9b98a") + labTx(85, 146, "masa", "middle")
    + [[210, 110, 0], [330, 140, 1]].map(([x, n, p]) => labVaso(x, 60, 56, 202, n) + [90, 120, 150, 180, 210].map(y => labLn(`M${x} ${y} h12`, FT_TINTA, 1.5)).join("") + (p ? `<path d="M${x + 14} 256 q-4 -22 14 -26 q22 2 18 26 z" fill="#8f7d67" stroke="${FT_TINTA}" stroke-width="2"/>` : "")).join("")
    + labTx(238, 46, "antes", "middle") + labTx(358, 46, "después", "middle") + labLn("M268 152 H326", FT_AZUL, 1.8, ' stroke-dasharray="5 5"') + ftFlecha(410, 152, 410, 124, FT_AZUL, 2.5) + labLn("M392 122 H418", FT_AZUL, 1.8) + labTx(422, 144, "V"),
  pendulo:() => labMesa() + labSop(110, 24, 270) + labLn("M262 36 V212", FT_GRIS, 1.8, ' stroke-dasharray="6 5"') + labLn("M262 36 L300 206") + labCi(302, 218, 14, FT_AZUL) + labLn("M262 100 A64 64 0 0 0 276 98", FT_ROJO, 2.5) + labTx(292, 100, "10° como mucho") + labFl("M228 36 V212") + labFl("M220 36 h16 M220 212 h16") + labTx(208, 130, "L", "end") + labTx(326, 224, "masa") + labTx(302, 252, "medí L hasta el centro", "middle") + labRc(372, 34, 78, 44, "#ffffff", 8) + labTx(411, 62, "10 osc.", "middle"),
  hooke:() => labMesa() + [[90, 90], [270, 134]].map(([x, l], i) => labSop(x, 24, x + 74) + labLn(`M${x + 64} 36 v10 ` + Array.from({length:9}, (_, k) => `l${k % 2 ? -22 : 22} ${(l / 10).toFixed(1)}`).join(" ").replace("l22", "l11") + ` L${x + 64} ${46 + l} v8`) + (i ? labRc(x + 48, 54 + l, 32, 34, FT_AZUL) : "")).join("")
    + labLn("M150 144 H440", FT_GRIS, 1.8, ' stroke-dasharray="6 5"') + labLn("M320 188 H440", FT_GRIS, 1.8, ' stroke-dasharray="6 5"') + ftFlecha(410, 146, 410, 186, FT_ROJO, 2.5) + labTx(422, 172, "Δx") + labTx(154, 246, "sin carga", "middle") + labTx(334, 244, "pesa", "middle") + labRegla(376, 44, 180, 11),
  mruv:() => labMesa() + `<path d="M30 118 L430 250 V262 H30 Z" fill="#f4f0e6"/>` + labRc(40, 134, 44, 128, "#d9b98a") + labLn("M24 122 L440 252", FT_TINTA, 7) + labCi(56, 114, 15, FT_AZUL) + [0, 1, 2, 3].map(i => labLn(`M${76 + i * 95} ${134 + i * 30} l6 -20`, FT_ROJO, 2.5) + labTx(88 + i * 95, 106 + i * 30, ["0", "30 cm", "60 cm", "90 cm"][i])).join("") + labRc(436, 226, 16, 36, FT_GRIS) + labTx(94, 186, "taco") + labTx(450, 214, "tope", "end") + labTx(24, 40, "Soltala desde el 0, sin empujar"),
  mru:() => labMesa() + `<g transform="rotate(-16 240 170)">${labRc(40, 156, 400, 28, "#cfe3f5", 14)}${labRc(34, 152, 14, 36, FT_GRIS)}${labRc(432, 152, 14, 36, FT_GRIS)}<ellipse cx="250" cy="167" rx="20" ry="9" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => labLn(`M${80 + i * 45} 184 v10`, FT_ROJO, 2.5)).join("")}${ftFlecha(280, 140, 340, 140, FT_AZUL, 3)}</g>` + labRc(398, 142, 40, 120, "#d9b98a") + labTx(226, 118, "burbuja", "end") + labTx(250, 244, "marcas cada 10 cm", "middle") + labTx(24, 40, "Siempre la misma inclinación"),
  ohm:() => labLn("M70 80 H410 V230 H70 Z", FT_TINTA, 3) + `<rect x="52" y="140" width="36" height="30" fill="#ffffff"/>` + labLn("M50 144 H90", FT_TINTA, 3) + labLn("M60 164 H80", FT_TINTA, 7) + labTx(44, 160, "pila", "end") + `` + labRc(186, 218, 110, 24, "#efe0c4", 10) + ["#8b4a2b", "#1d2a24", "#8b4a2b"].map((c, i) => `<rect x="${210 + i * 20}" y="219" width="8" height="22" fill="${c}"/>`).join("") + labTx(241, 270, "resistor", "middle") + labLn("M160 230 V170 H222 M260 170 H322 V230", FT_AZUL, 2.5) + labCi(241, 170, 21, "#ffffff") + labTx(241, 176, "V", "middle") + labTx(241, 138, "en paralelo", "middle") + labCi(410, 150, 21, "#ffffff") + labTx(410, 156, "A", "middle") + labTx(382, 156, "en serie", "end") + `<rect x="200" y="72" width="70" height="16" fill="#ffffff"/>` + labCi(200, 80, 5, FT_TINTA) + labCi(270, 80, 5, FT_TINTA) + labLn("M200 80 L262 54", FT_TINTA, 3) + labTx(236, 40, "interruptor", "middle"),
  calor:() => labMesa() + labVaso(50, 130, 92, 132, 96, "#f7d9cf") + labLn("M96 70 V176") + labRc(82, 176, 28, 46, FT_GRIS) + [66, 118].map(x => labLn(`M${x} 118 q8 -10 0 -20 q-8 -10 0 -20`, FT_GRIS, 2)).join("") + labTx(96, 58, "agua hirviendo", "middle") + ftFlecha(160, 150, 246, 150, FT_ROJO, 3) + labTx(203, 136, "rápido", "middle") + labRc(270, 116, 124, 146, "#f1f1ee", 10) + labVaso(288, 130, 88, 118, 74) + labRc(262, 104, 140, 16, "#dcdcd6", 5) + labRc(300, 204, 28, 40, FT_GRIS) + labLn("M356 40 V214", FT_ROJO, 5) + labCi(356, 218, 8, FT_ROJO) + labTx(368, 56, "termómetro") + labTx(404, 190, "termo o") + labTx(404, 210, "telgopor"),
  refraccion:() => `<circle cx="240" cy="150" r="128" fill="#fbfbf8" stroke="${FT_GRIS}" stroke-width="2"/>` + Array.from({length:36}, (_, i) => { const a = i * Math.PI / 18, c = Math.cos(a), s = Math.sin(a); return labLn(`M${(240 + 128 * c).toFixed(1)} ${(150 + 128 * s).toFixed(1)} L${(240 + 118 * c).toFixed(1)} ${(150 + 118 * s).toFixed(1)}`, FT_GRIS, 1.5); }).join("") + `<path d="M150 150 A90 90 0 0 0 330 150 Z" fill="#cfe3f5" stroke="${FT_TINTA}" stroke-width="2.5"/>` + labLn("M240 24 V276", FT_GRIS, 1.8, ' stroke-dasharray="6 5"') + labLn("M144 36 L240 150", FT_ROJO, 3.5) + ftFlecha(168, 64, 200, 102, FT_ROJO, 3.5) + ftFlecha(240, 150, 303, 268, FT_ROJO, 3.5) + labLn("M208 112 A50 50 0 0 1 240 100") + labLn("M240 206 A56 56 0 0 0 266 199") + labTx(214, 90, "θ₁") + labTx(250, 226, "θ₂") + labTx(378, 124, "aire") + labTx(378, 190, "acrílico") + labTx(20, 40, "láser") + labTx(240, 16, "normal", "middle"),
  separacion:() => labMesa() + `<path d="M30 236 q34 -40 68 0 v26 h-68 z" fill="#e3cf9d" stroke="${FT_TINTA}" stroke-width="2"/>` + labLn("M44 150 V126 A20 20 0 0 1 84 126 V150", FT_ROJO, 11) + [[46, 172], [56, 182], [72, 170], [82, 184], [62, 166]].map(([x, y]) => labLn(`M${x} ${y} l5 -7`, FT_TINTA, 2)).join("") + labTx(64, 88, "1. Imán", "middle") + labLn("M176 100 L214 150 V184 M252 100 L218 150") + `<path d="M184 104 L214 146 L244 104 Z" fill="#e3cf9d" stroke="${FT_TINTA}" stroke-width="2"/>` + labVaso(182, 190, 64, 72, 40) + labTx(214, 88, "2. Filtrar", "middle") + labLn("M326 206 L314 262 M426 206 L438 262 M318 206 H434") + `<path d="M334 178 H418 Q412 204 376 204 Q340 204 334 178 Z" fill="#cfe3f5" stroke="${FT_TINTA}" stroke-width="2.5"/>` + `<path d="M376 212 q-14 22 0 36 q14 -14 0 -36 z" fill="${FT_NARANJA}"/>` + [356, 376, 396].map(x => labLn(`M${x} 166 q7 -9 0 -18 q-7 -9 0 -18`, FT_GRIS, 2)).join("") + labTx(376, 88, "3. Evaporar", "middle") + labTx(64, 40, "hierro", "middle") + labTx(214, 40, "arena", "middle") + labTx(376, 40, "sal", "middle") + [64, 214, 376].map(x => ftFlecha(x, 68, x, 48, FT_AZUL, 2)).join(""),
  acidobase:() => labMesa() + labRc(40, 150, 400, 14, "#d9b98a") + ["#c62f4b", "#d9709b", "#8a5fb5", "#5b78c2", "#3f9c8f", "#7fae3a"].map((c, i) => `<path d="M${60 + i * 62} 84 V226 a17 17 0 0 0 34 0 V84" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M${62 + i * 62} 168 V226 a15 15 0 0 0 30 0 V168 z" fill="${c}"/>`).join("") + labRc(40, 246, 400, 12, "#d9b98a") + labTx(60, 60, "ácido") + labTx(404, 60, "básico", "end") + ftFlecha(180, 54, 124, 54, FT_ROJO, 2.5) + ftFlecha(276, 54, 332, 54, FT_VERDE, 2.5) + labTx(228, 60, "neutro", "middle") + labTx(240, 292, "jugo de repollo en cada tubo", "middle"),
  celulas:() => labMesa() + labRc(40, 244, 130, 18, FT_GRIS, 6) + labLn("M150 244 Q176 150 118 96", "#56635d", 14) + `<g transform="rotate(-24 104 100)">${labRc(90, 38, 26, 92, "#e9f2ed", 5)}${labRc(94, 22, 18, 18, "#c3cdc8")}${labRc(95, 130, 16, 24, FT_GRIS)}</g>` + labRc(60, 190, 100, 9, "#c3cdc8") + labLn("M76 187 H140", FT_AZUL, 4) + labTx(20, 222, "muestra") + `<circle cx="336" cy="140" r="104" fill="#f7f3e2" stroke="${FT_TINTA}" stroke-width="2.5"/>` + [[-82, -34, 58], [-20, -34, 62], [46, -34, 42], [-88, 0, 42], [-42, 0, 66], [28, 0, 62], [-78, 34, 58], [-16, 34, 62], [-50, -68, 58], [12, -68, 40]].map(([x, y, w], i) => labRc(336 + x, 140 + y, w, 30, "#ead9a0", 8) + `<circle cx="${336 + x + w * (i % 2 ? 0.3 : 0.66)}" cy="${140 + y + 14}" r="5" fill="#8b5a2b"/>`).join("") + labTx(336, 292, "lo que se ve: piel de cebolla", "middle"),
  newton:() => `<rect x="0" y="150" width="372" height="12" fill="#d9cbb3"/>` + labLn("M0 150 H372 V290") + labRc(70, 104, 104, 32, "#e9f2ed", 6) + labCi(92, 140, 10, FT_GRIS) + labCi(152, 140, 10, FT_GRIS) + labRc(84, 84, 22, 20, FT_AZUL) + labRc(110, 84, 22, 20, FT_AZUL) + labLn("M174 120 H384") + labCi(384, 134, 14, "#ffffff") + labLn("M398 134 V212") + labRc(384, 212, 28, 34, FT_AZUL) + ftFlecha(398, 250, 398, 290, FT_ROJO, 3) + labTx(412, 286, "P") + ftFlecha(196, 96, 262, 96, FT_VERDE, 3) + labTx(222, 84, "a") + labTx(20, 66, "carrito con pesas") + labTx(390, 100, "borde liso", "middle") + labFl("M70 184 H300 M70 176 v16 M300 176 v16") + labTx(185, 208, "1 m", "middle") + labTx(20, 262, "Las pesas pasan del carrito al hilo"),
  electroiman:() => labMesa() + labRc(120, 100, 26, 90, FT_GRIS) + labRc(108, 88, 50, 14, FT_GRIS) + [0, 1, 2, 3, 4, 5, 6].map(i => labLn(`M116 ${176 - i * 10} L150 ${170 - i * 10}`, FT_NARANJA, 5)).join("") + labLn("M150 110 C200 90 230 150 262 153 M116 176 C40 250 440 270 410 190 C404 160 390 153 368 153", FT_NARANJA, 3) + labRc(262, 114, 96, 78, "#e0b84c", 8) + labRc(358, 138, 10, 30, FT_GRIS) + labTx(310, 160, "1,5 V", "middle") + [[118, 194], [134, 204], [146, 194], [128, 222], [144, 226]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 37})">${labLn("M0 0 h14 a4 4 0 0 1 0 8 h-12 a3 3 0 0 1 0 -6 h10", FT_AZUL, 1.8)}</g>`).join("") + labTx(20, 76, "clavo con alambre esmaltado") + labTx(20, 36, "Conectá solo unos segundos") + labTx(172, 214, "clips"),
  masa:() => labMesa() + [[70, 1], [250, 0]].map(([x, t]) => labRc(x, 214, 150, 48, "#e9f2ed", 8) + labRc(x + 16, 204, 118, 10, FT_GRIS) + labRc(x + 48, 226, 54, 24, "#ffffff") + `<path d="M${x + 48} 120 Q${x + 48} 104 ${x + 64} 92 V76 H${x + 86} V92 Q${x + 102} 104 ${x + 102} 120 V204 H${x + 48} Z" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2.5"/><rect x="${x + 50}" y="${t ? 172 : 172}" width="50" height="30" fill="#f0e2b6"/>` + (t ? labRc(x + 108, 178, 20, 26, "#ffffff") + labRc(x + 24, 192, 20, 12, FT_AZUL) : labRc(x + 60, 62, 30, 16, FT_AZUL) + [[60, 160], [78, 150], [90, 164], [70, 134], [86, 122]].map(([a, b]) => labCi(x + a, b, 5, "#ffffff")).join(""))).join("") + labTx(145, 244, "? g", "middle") + labTx(325, 244, "? g", "middle") + labTx(145, 40, "antes, todo junto", "middle") + labTx(330, 40, "después, con tapa", "middle") + labTx(150, 292, "bicarbonato", "middle") + labLn("M188 206 V276", FT_GRIS, 1.5),
  osmosis:() => labMesa() + [[40, "agua"], [186, "10 g/L"], [332, "40 g/L"]].map(([x, t], i) => labVaso(x, 110, 104, 152, 120, ["#e4f0fa", "#cfe3f5", "#a9cbe8"][i]) + `<g transform="rotate(${[-8, 6, 12][i]} ${x + 52} 200)">${labRc(x + 42 + i * 2, 154, 22 - i * 4, 96, "#f0d98c")}</g>` + labTx(x + 52, 98, t, "middle")).join("") + labTx(240, 44, "Bastones de papa iguales, en agua con distinta sal", "middle"),
  fotosintesis:() => labMesa() + labVaso(60, 80, 150, 182, 156) + `<path d="M84 246 L128 176 V96 a9 9 0 0 1 18 0 V176 L190 246" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/>` + labLn("M137 246 V196 M137 238 q-18 -4 -22 -16 M137 230 q18 -4 22 -16 M137 216 q-14 -4 -16 -14 M137 208 q12 -4 16 -12", FT_VERDE, 5) + [[134, 184], [140, 166], [135, 148], [140, 130]].map(([x, y]) => labCi(x, y, 4, "#ffffff")).join("") + labTx(24, 60, "burbujas en el tubo") + labRc(376, 230, 56, 32, FT_GRIS, 6) + labLn("M404 230 V170", FT_TINTA, 5) + `<path d="M404 150 L372 134 V206 Z" fill="#e0b84c" stroke="${FT_TINTA}" stroke-width="2"/>` + [[150, 128], [170, 170], [190, 212]].map(([a, b]) => labLn(`M360 ${a} L300 ${b}`, FT_NARANJA, 2, ' stroke-dasharray="7 6"')).join("") + labTx(404, 122, "lámpara", "middle") + labFl("M212 285 H372 M212 278 v14 M372 278 v14") + labTx(292, 256, "distancia", "middle"),
  adn:() => labMesa() + `<path d="M50 140 H130 L122 250 Q90 262 58 250 Z" fill="#fdf6e0" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M58 200 H126 L122 248 Q90 258 60 248 Z" fill="#e9c98a"/>` + labLn("M46 140 H134", FT_AZUL, 5) + labTx(90, 120, "1. Pisar", "middle") + `<path d="M186 120 H274 L236 166 H224 Z" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M200 130 H260 L234 160 H226 Z" fill="#e9c98a"/>` + labLn("M230 170 V192", "#c89b4a", 3) + labVaso(198, 190, 64, 72, 36, "#f3dfb4") + labTx(230, 108, "2. Colar", "middle") + `<path d="M330 90 V236 a24 24 0 0 0 48 0 V90" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M332 190 V236 a22 22 0 0 0 44 0 V190 z" fill="#f3dfb4"/><rect x="332" y="124" width="44" height="66" fill="#e4f0fa"/>` + labLn("M340 182 q8 -14 14 -2 q6 -20 12 -4 q6 -8 6 6 M344 166 q8 -10 12 0 q6 -10 10 2", "#7c8f88", 3) + labTx(354, 72, "3. Alcohol frío", "middle") + labTx(390, 176, "ADN") + labTx(390, 226, "jugo")
};
const labDibSvg = id => LAB_DIB[id] ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" font-family="Arial, Helvetica, sans-serif"><rect width="480" height="300" fill="#ffffff"/>${LAB_DIB[id]()}</svg>` : "";
const LAB_TIPO_TXT = ["Experiencia", "Experimento ilustrativo", "Ejercicio práctico", "Experimento para contrastar hipótesis", "Investigación"];

/* Elige la práctica por el tema (y los contenidos) */
function labPorTema(tema, contenidos, materia){
  /* en Física no va una de Biología, ni al revés («células solares», «dinámica de poblaciones») */
  const otra = {fisica:"biologia", biologia:"fisica"}[materia] || "";
  const t = norm(`${tema || ""} ${contenidos || ""}`);
  if (!t.trim()) return null;
  const pref = materia && ["fisica", "quimica", "biologia"].includes(materia) ? materia : "";
  const L = LAB_PRACTICAS.map((p, i) => { const r = p.k.exec(norm(tema || "")); const r2 = r ? null : p.k.exec(t); return {p, i, e:r ? 2 + r[0].length / 100 : r2 ? 1 : 0}; }).filter(x => x.e > 0 && x.p.area !== otra);
  if (!L.length) return null;
  L.sort((a, b) => (b.p.area === pref) - (a.p.area === pref) || b.e - a.e || a.i - b.i);
  return L[0].p;
}
const LAB = {pid:"", ed:{}, ok:new Set(), dib:null, auto:false};
const labG = id => { const el = $(id); return el ? el.value.trim() : ""; };
const labLista = t => String(t || "").split("\n").map(l => l.replace(/^\s*(?:[-*·•]|\d+[.)])\s*/, "").trim()).filter(Boolean);
function labPractica(){ return LAB_PRACTICAS.find(p => p.id === LAB.pid) || null; }

/* ---------- 3. Diálogo ---------- */
function labOpciones(){
  const grupos = [["fisica", "Física"], ["quimica", "Química"], ["biologia", "Biología"]];
  return `<option value="">Otra práctica (la completo yo)</option>` + grupos.map(([m, n]) => `<optgroup label="${n}">${LAB_PRACTICAS.filter(p => p.area === m).map(p => `<option value="${esc(p.id)}">${esc(p.t)}</option>`).join("")}</optgroup>`).join("");
}
function labBase(p){
  const vi = L => (L || []).map(x => "- " + x).join("\n"), tema = labTema();
  return {tit:p ? p.t : tema ? `Práctica sobre ${lcFirst(tema)}` : "", hip:p ? p.hip : "", fund:p ? p.fund : "", obj:p ? vi(p.obj) : state.example ? "" : vi(itemsLista(val("objetivos"))),
    mat:p ? vi(p.mat) : "", rea:p ? vi(p.rea) : "", seg:p ? vi(p.seg) : "", proc:p ? p.proc.map((x, i) => `${i + 1}. ${x}`).join("\n") : "", preg:p ? vi(p.preg) : "",
    tabla:p ? p.tabla.join(" | ") : "Medición | Valor | Unidad | Observaciones", filas:p ? (p.filas || []).join("\n") : ""};
}
const labValores = () => Object.fromEntries(LAB_CAMPOS.map(k => [k, ($("lab-" + k) || {}).value || ""]));
/* Los cambios de cada práctica quedan en LAB.ed (en memoria) hasta que se cierra Lapacho */
function labLlenar(p){
  const v = LAB.ed[LAB.pid] || labBase(p), tema = labTema();
  LAB_CAMPOS.forEach(k => { const el = $("lab-" + k); if (el) el.value = v[k] || ""; });
  $("lab-porque").textContent = p && LAB.auto && tema ? `Es la que va con tu tema: ${sinPunto(tema)}.` : !p && tema && !LAB.auto ? `Para «${sinPunto(tema)}» no hay una práctica armada: elegí la más parecida o completá la tuya.` : p ? "" : "Elegí una de la lista o completá la tuya.";
  labFx(); labPintar();
}
function labFormulas(){
  const p = labPractica();
  return [...(p ? p.fx : []), ...(p && LAB_SIN_REF.includes(p.id) ? [] : [LAB_ERROR])];
}
function labFx(){
  const box = $("lab-fx"); if (!box) return;
  const F = labFormulas();
  box.innerHTML = F.length ? `<ul class="fx-l lab-fx">${F.map(([t, f]) => { const R = fxSvg(f, 26); return `<li class="fx-it"><img src="${svgSrc(R.svg)}" alt="${esc(t + ": " + f)}" width="${R.w}" height="${R.h}"><span class="ft-t">${esc(t)}</span></li>`; }).join("")}</ul>` : `<p class="hint">Esta práctica no lleva fórmulas.</p>`;
}

function labPanelHTML(){
  const ca = (id, t, h) => `<div class="f full"><label for="lab-${id}">${t}</label>${h}</div>`, ta = (id, n) => `<textarea id="lab-${id}" class="lp-crece" rows="${n}"></textarea>`;
  const abre = (id, t, h) => `<details class="tra-abre"><summary><b>${t}</b><small id="lab-s-${id}"></small></summary><div class="tra-mas"><div class="lab-dat">${h}</div></div></details>`;
  const ck = (k, n, on) => `<label class="chk"><input type="checkbox" id="lab-i-${k}"${on ? " checked" : ""}><span>${n}</span></label>`;
  return `<div class="f lab-elige"><label for="lab-pr">Práctica</label><select id="lab-pr">${labOpciones()}</select></div>
    <p class="hint" id="lab-porque"></p>
    <div class="lab-hoja"><div class="lab-dib" id="lab-dib"></div><div class="lab-cab" id="lab-cab"></div></div>
    <section class="lab-tengo" aria-labelledby="lab-tengo-t"><h4 id="lab-tengo-t">¿Qué hay en la escuela?</h4><p class="hint" id="lab-cuenta" aria-live="polite"></p><ul id="lab-lista"></ul>
      <button type="button" class="linkbtn" id="lab-copiar">Copiar lo que falta conseguir</button></section>
    <h4>Para adaptarla a tu curso</h4>
    ${abre("dat", "Curso, fecha y entrega", `
      <div class="f"><label for="lab-cur">Curso</label><input id="lab-cur" autocomplete="off" placeholder="Ej.: 3.º B" list="lab-curs"><datalist id="lab-curs"></datalist></div>
      <div class="f"><label for="lab-n">Práctica N.º</label><input id="lab-n" inputmode="numeric" autocomplete="off" placeholder="Ej.: 3"></div>
      <div class="f"><label for="lab-fecha">Fecha</label><input id="lab-fecha" type="date"></div>
      <div class="f"><label for="lab-dur">Tiempo</label><input id="lab-dur" autocomplete="off" placeholder="Ej.: 80 minutos"></div>
      <div class="f"><label for="lab-ent">Entrega del informe</label><select id="lab-ent"><option>Una semana después de la práctica</option><option>Dos semanas después de la práctica</option><option>Al terminar la clase</option></select></div>
      <div class="f"><label for="lab-forma">El preinforme y el informe se escriben</label><select id="lab-forma"><option value="a mano">A mano</option><option value="en computadora">En computadora</option><option value="a mano o en computadora">A mano o en computadora</option></select></div>`)}
    ${abre("ide", "Nombre, pregunta y objetivos", ca("tit", "Nombre de la práctica", `<input id="lab-tit" autocomplete="off">`) + ca("hip", "Pregunta o hipótesis", ta("hip", 2)) + ca("fund", "Fundamento", ta("fund", 3)) + ca("obj", "Objetivos, uno por renglón", ta("obj", 2)))}
    ${abre("mat", "Materiales y cuidados", ca("mat", "Materiales y equipos, uno por renglón", ta("mat", 4)) + ca("rea", "Reactivos, si hay", ta("rea", 2)) + ca("seg", "Cuidados de esta práctica", ta("seg", 2)))}
    ${abre("pro", "Procedimiento, tabla y cuestionario", ca("proc", "Procedimiento, un paso por renglón", ta("proc", 4)) + ca("tabla", "Columnas de la tabla de datos, separadas por |", `<input id="lab-tabla" autocomplete="off">`) + ca("filas", "Lo que ya va escrito en cada fila de la tabla (vacío: seis filas en blanco)", ta("filas", 2)) + ca("preg", "Cuestionario, una pregunta por renglón", ta("preg", 3)))}
    ${abre("fx", "Fórmulas", `<div class="full" id="lab-fx"></div>`)}
    <button type="button" class="linkbtn" id="lab-volver" hidden>Volver al texto original de esta práctica</button>
    <h4>Qué descargar</h4>
    <div class="lab-dos"><fieldset class="lab-inc"><legend>Para los estudiantes</legend>
      ${ck("proto", "Protocolo de la práctica", 1)}${ck("dib", "Dibujo del montaje <small>Sin tildar, lo hace cada grupo en el preinforme</small>", 0)}${ck("seg", "Normas de seguridad", 1)}${ck("pre", "Guía del preinforme", 1)}${ck("inf", "Guía del informe", 1)}
    </fieldset><fieldset class="lab-inc"><legend>Para vos</legend>
      ${ck("rub", "Rúbricas para corregir", 1)}${ck("doc", "Guía para el docente, con el montaje", 0)}
    </fieldset></div>
    <div class="mu-bts"><button type="button" class="btn btn-primary" data-lab="docx">Descargar en Word</button><button type="button" class="btn" data-lab="pdf">Descargar en PDF</button><button type="button" class="btn" data-lab="plan">Agregar a la planificación</button></div>
    ${htmlTraAbre("Cómo diseñar una práctica propia", "Tipos de trabajos prácticos, pasos y materiales", `
      <p class="bib-h">Tipos de trabajos prácticos</p>
      <ul>${LAB_TIPOS.map(([n, d, req]) => `<li><b>${esc(n)}.</b> ${esc(d)}${req ? " <small class=\"bib-d\">Necesita laboratorio.</small>" : ""}</li>`).join("")}</ul>
      <p class="bib-h">Pasos para elaborar la práctica</p><ol>${LAB_DISENO.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <p class="bib-h">Al diseñarla</p><ul>${LAB_AL_DISENAR.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="bib-h">Materiales del laboratorio</p><ul>${LAB_MAT_CAT.map(([c, l]) => `<li><b>${esc(c)}:</b> ${esc(l)}.</li>`).join("")}</ul>
      <p class="hint">${esc(LAB_REF)}</p>`)}`;
}
/* Actualiza el dibujo, el encabezado, la lista de materiales y los resúmenes, sin tocar los campos */
function labPintar(){
  const c = labCtx(), p = c.p, h = (id, x) => { const el = $(id); if (el && el.innerHTML !== x) el.innerHTML = x; };
  const svg = p ? labDibSvg(p.id) : "", dib = svg ? `<img src="${svgSrc(svg)}" width="480" height="300" alt="${esc(`Dibujo del montaje: ${p.t}`)}">` : "";
  if (LAB.dib !== LAB.pid || !$("lab-dib").innerHTML){ h("lab-dib", dib); LAB.dib = LAB.pid; }
  $("lab-dib").hidden = !svg;
  const d = c.fecha ? fechaDe(c.fecha) : null, cu = [c.cur, d ? labDia(d) : "", c.dur].filter(Boolean).join(", ");
  h("lab-cab", `<h3 class="sal-t">${esc(c.tit || "Práctica sin nombre")}</h3>${p ? `<p class="sal-cu">${esc(nombreMateria(p.area))}: ${esc(lcFirst(LAB_TIPO_TXT[p.tipo]))}</p>` : ""}${cu ? `<p class="sal-cu">${esc(cap(cu))}</p>` : ""}${labAvisos(c).map(x => `<p class="sal-av">${esc(x)}</p>`).join("")}${c.hip ? `<p class="lab-hip">${esc(c.hip)}</p>` : ""}`);
  const L = [...c.mat, ...c.rea];
  h("lab-lista", L.map((x, i) => { const k = LAB_CASERO.find(([re]) => re.test(norm(x))); return `<li><label><input type="checkbox" data-labm="${i}"${LAB.ok.has(norm(x)) ? " checked" : ""}><span>${esc(x)}${k && !/\bo (celular|un |una )|sirve/.test(x) ? `<small>Si no hay: ${esc(k[1])}.</small>` : ""}</span></label></li>`; }).join(""));
  labCuenta();
  const s = (id, x) => { const el = $("lab-s-" + id); if (el) el.textContent = x; }, n = (k, u, v) => k ? `${k} ${k === 1 ? u : v}` : "", j = a => a.filter(Boolean).join(", ");
  s("dat", c.fecha ? `Informe ${labEntrega(c.ent, c.fecha, c.cur)}, ${c.forma}` : `Sin fecha. Informe ${labEntrega(c.ent)}, ${c.forma}`);
  s("ide", j([n(c.obj.length, "objetivo", "objetivos"), c.hip ? "" : "sin pregunta"]) || "Sin completar");
  s("mat", j([n(c.mat.length, "material", "materiales"), n(c.rea.length, "reactivo", "reactivos"), n(c.seg.length, "cuidado", "cuidados")]) || "Sin completar");
  s("pro", j([n(c.proc.length, "paso", "pasos"), n(c.tabla.length, "columna en la tabla", "columnas en la tabla"), n(c.preg.length, "pregunta", "preguntas")]) || "Sin completar");
  s("fx", (F => F.length ? `${F.map(x => x[0]).join(", ")}. Van como imagen` : "Esta práctica no lleva")(labFormulas()));
  $("lab-volver").hidden = !(LAB.pid && LAB.ed[LAB.pid]);
}
function labCuenta(){
  const c = labCtx(), L = [...c.mat, ...c.rea], f = L.filter(x => !LAB.ok.has(norm(x)));
  $("lab-cuenta").textContent = !L.length ? "Escribí los materiales en «Materiales y cuidados» y aparecen acá." : f.length === L.length ? "Tildá lo que ya tenés." : f.length ? `${f.length === 1 ? "Falta" : "Faltan"} ${f.length} de ${L.length}.` : "Está todo.";
  $("lab-copiar").hidden = !f.length;
}
const LAB_CAMPOS = ["tit", "hip", "fund", "obj", "mat", "rea", "seg", "proc", "tabla", "filas", "preg"];
/* Prácticas sin un valor de referencia con el que comparar: no llevan el error relativo */
const LAB_SIN_REF = ["mru", "electroiman", "separacion", "acidobase", "celulas", "osmosis", "fotosintesis", "adn"];
/* Con qué reemplazar lo que falta en la escuela */
const LAB_CASERO = [
  [/^soporte universal/, "un palo de escoba apoyado en dos sillas"],
  [/^probeta/, "una jeringa grande sin aguja o una mamadera graduada"],
  [/^balanza que mida decimas/, "una balanza de joyero o de cocina que marque 0,1 g; con una de 1 g el cambio no se nota"],
  [/^balanza/, "una balanza de cocina; si marca de a 1 g, conviene medir cantidades grandes"],
  [/^vaso de precipitados/, "un frasco transparente, siempre que no haya que calentarlo"],
  [/^embudo de decantacion/, "una bolsa transparente: se corta la punta y sale primero el agua"],
  [/^embudo y papel/, "media botella de plástico cortada y un filtro de café"],
  [/^embudo transparente/, "la parte de arriba de una botella de plástico"],
  [/^portapesas/, "bolsitas con monedas o arena, pesadas antes"],
  [/^calibre/, "la regla: medí diez objetos iguales juntos y dividí por diez"],
  [/^transportador/, "uno impreso en papel"],
  [/^multimetro/, "uno de ferretería, de los más simples"],
  [/^tubo transparente/, "una manguera transparente atada a una tabla, con un tapón en cada punta"],
  [/^tubos? de ensayo/, "vasitos transparentes o frascos de remedio bien lavados"],
  [/^goteros?/, "una jeringa sin aguja o un sorbete"],
  [/^capsula de porcelana/, "un plato ancho al sol: tarda un par de días"],
  [/^mechero/, "el sol, si alcanza con evaporar"],
  [/^varilla/, "una cuchara"],
  [/^resorte/, "uno de ferretería, blando"],
  [/^microscopio/, "fotos de preparados, o pedirlo prestado a otra escuela"],
  [/^carrito/, "un autito de juguete o un skate chico"],
  [/^colador/, "una media de nailon limpia"],
  [/^bloque semicircular/, "un táper semicircular o un frasco con agua"],
  [/^lampara/, "la linterna de un celular"]
];
/* El tema de tu planificación, sin tomar el del ejemplo */
const labTema = () => state.example && !valPlan("tema") ? "" : temaVisible();
const labCursoDe = n => n ? cursosVigentes().find(c => norm(c.curso || "") === norm(n)) || null : null;
const labDia = d => `${d.toLocaleDateString("es-AR", {weekday:"long"})} ${d.getDate()}/${d.getMonth() + 1}`;
const labEsc = cur => { const c = labCursoDe(cur); return (c && c.escuela) || valPlan("institucion") || ""; };
/* «el viernes 21/5» si hay fecha; pasa a la semana siguiente si ese día no hay clases */
function labEntrega(ent, fecha, cur){
  const n = /^Una/.test(ent) ? 7 : /^Dos/.test(ent) ? 14 : 0, d = fecha && n ? fechaDe(fecha) : null;
  if (!d) return lcFirst(ent);
  d.setDate(d.getDate() + n);
  for (let i = 0; i < 8 && sinClases(d, labEsc(cur)); i++) d.setDate(d.getDate() + 7);
  return `el ${labDia(d)}`;
}
function labAvisos(c){
  const d = c.fecha ? fechaDe(c.fecha) : null; if (!d) return [];
  const m = sinClases(d, labEsc(c.cur)), k = labCursoDe(c.cur), H = horDe(k, c.fecha);
  if (m) return [`El ${labDia(d)} no hay clases: ${m}.`];
  return H.length && !H.some(h => +h.dia === d.getDay()) ? [`${k.curso} no tiene clase los ${d.toLocaleDateString("es-AR", {weekday:"long"}).replace(/o$/, "os")}, según tu horario.`] : [];
}
function abrirLab(pid){
  const D = $("lab"); if (!D) return;
  const P = $("lab-panel"), tema = labTema();
  if (P && !P.dataset.ok){
    P.innerHTML = labPanelHTML(); P.dataset.ok = "1";
    $("lab-pr").addEventListener("change", e => { LAB.pid = e.target.value; LAB.auto = false; labLlenar(labPractica()); });
    P.addEventListener("input", e => {
      const id = String(e.target.id || "").replace(/^lab-/, "");
      if (LAB_CAMPOS.includes(id)){
        const v = labValores(), b = labBase(labPractica());
        if (LAB.pid && LAB_CAMPOS.every(k => v[k] === b[k])) delete LAB.ed[LAB.pid]; else LAB.ed[LAB.pid] = v;
      }
      if (/^(cur|n|fecha|dur|ent|forma)$/.test(id) || LAB_CAMPOS.includes(id)) labPintar();
    });
    P.addEventListener("change", e => {
      const m = e.target.closest("[data-labm]"); if (!m) return;
      const c = labCtx(), x = norm([...c.mat, ...c.rea][+m.dataset.labm] || "");
      if (m.checked) LAB.ok.add(x); else LAB.ok.delete(x);
      labCuenta();
    });
    $("lab-copiar").addEventListener("click", () => {
      const c = labCtx(), d = c.fecha ? labDia(fechaDe(c.fecha)) : "", q = [c.cur, d].filter(Boolean).join(", ");
      copiarTexto(`Para la práctica «${c.tit}»${q ? ` (${q})` : ""} falta conseguir:\n${[...c.mat, ...c.rea].filter(x => !LAB.ok.has(norm(x))).map(x => "- " + x).join("\n")}`, "Copiado: pegalo en un mensaje o en una nota.");
    });
    $("lab-volver").addEventListener("click", () => {
      const id = LAB.pid, antes = LAB.ed[id]; delete LAB.ed[id];
      labLlenar(labPractica()); $("lab-pr").focus();
      toast("Volvió el texto original de la práctica.", {label:"Deshacer", fn:() => { LAB.ed[id] = antes; if (LAB.pid === id) labLlenar(labPractica()); }});
    });
  }
  /* si volvés con el mismo tema, sigue la práctica que tenías abierta, con tus cambios */
  if (pid) { LAB.pid = pid; LAB.auto = true; }
  else if (LAB.tema !== tema || LAB.tema === undefined){ const p = labPorTema(tema, state.example ? "" : val("contenidos"), valPlan("materia")); LAB.pid = p ? p.id : ""; LAB.auto = !!p; }
  LAB.tema = tema;
  $("lab-pr").value = LAB.pid;
  $("lab-curs").innerHTML = [...new Set(cursosVigentes().map(c => c.curso).filter(Boolean))].map(x => `<option value="${esc(x)}"></option>`).join("");
  if (!$("lab-cur").value) $("lab-cur").value = valPlan("curso") || anioSec(valPlan("anio")) || "";
  if (!$("lab-dur").value) $("lab-dur").value = valPlan("tiempo") || "";
  labLlenar(labPractica());
  abrirDialogo("lab");
}
function labCtx(){
  const ch = k => { const el = $("lab-i-" + k); return !!(el && el.checked); };
  const tabla = labG("lab-tabla").split("|").map(x => x.trim()); while (tabla.length && !tabla[tabla.length - 1]) tabla.pop();
  return {p:labPractica(), n:labG("lab-n"), tit:labG("lab-tit"), cur:labG("lab-cur"), fecha:labG("lab-fecha"), dur:labG("lab-dur"), ent:labG("lab-ent") || LAB_ENT0, forma:labG("lab-forma") || "a mano",
    hip:labG("lab-hip"), fund:labG("lab-fund"), obj:labLista(labG("lab-obj")), mat:labLista(labG("lab-mat")), rea:labLista(labG("lab-rea")), seg:labLista(labG("lab-seg")), proc:labLista(labG("lab-proc")), preg:labLista(labG("lab-preg")),
    tabla, filas:labG("lab-filas").split("\n").map(l => l.trim()).filter(Boolean).map(l => l.split("|").map(x => x.trim())),
    inc:{proto:ch("proto"), dib:ch("dib"), seg:ch("seg"), pre:ch("pre"), inf:ch("inf"), rub:ch("rub"), doc:ch("doc")}};
}
/* El dibujo del montaje, listo para el documento */
async function labMontaje(p){
  const img = {id:newId(), kind:"tema", fig:"lab-" + p.id, src:svgSrc(labDibSvg(p.id)), w:480, h:300, caption:`Montaje de la práctica «${p.t}»`, momento:"desarrollo", tam:"mediano"};
  try { await rasterize(img); } catch (e) { logSilencioso(e); }
  return img;
}
const LAB_ENT0 = "Una semana después de la práctica";

/* ---------- 4. Documento ---------- */
async function labFiguras(F, n0){
  const out = [];
  for (const [t, f, vars] of F){
    const img = fxImagen(f, t, vars);
    try { await rasterize(img); } catch (e) { logSilencioso(e); }
    out.push({img, n:n0 + out.length + 1});
  }
  return out;
}
async function modeloLabV90(){
  const c = labCtx(), p = c.p, I = c.inc;
  const nombre = c.tit || "Práctica de laboratorio";
  const lista = L => L.map(x => `- ${x}`).join("\n");
  const num = L => L.map((x, i) => `${i + 1}. ${x}`).join("\n");
  const secs = [], entrega = labEntrega(c.ent, c.fecha, c.cur);
  const reemplazos = c.mat.map(x => { const k = LAB_CASERO.find(([re]) => re.test(norm(x))); return k ? `${x}: ${k[1]}.` : ""; }).filter(Boolean);
  let nFig = 0;
  if (I.proto){
    const figs = await labFiguras(p ? p.fx : [], nFig); nFig += figs.length;
    const sub = [];
    sub.push({h:"Fundamento", body:c.fund, lineas:c.fund ? 0 : 4, figs});
    if (c.hip) sub.push({h:p && p.tipo === 3 ? "Hipótesis" : "Pregunta", body:c.hip});
    sub.push({h:"Objetivos", body:lista(c.obj), lineas:c.obj.length ? 0 : 3});
    sub.push({h:"Tiempo y entrega", body:[c.dur ? `${cap(c.dur)} de clase.` : "", I.pre ? "El preinforme se presenta al iniciar la práctica." : "", `El informe se entrega ${entrega}.`].filter(Boolean).join(" ")});
    sub.push({h:"Materiales y equipos", body:lista(c.mat), lineas:c.mat.length ? 0 : 4});
    if (c.rea.length) sub.push({h:"Reactivos", body:lista(c.rea)});
    sub.push({h:"Procedimiento", body:num(c.proc), lineas:c.proc.length ? 0 : 5});
    if (I.dib && p) sub.push({h:"Montaje", body:"Así queda armada la experiencia.", figs:[{img:await labMontaje(p), n:++nFig}]});
    secs.push({h:"Protocolo de la práctica", sub});
    if (c.tabla.length) secs.push({h:"Registro de datos", lead:"Tabla 1. Completar con los valores medidos, con las unidades en cada columna.", table:{head:c.tabla, rows:(c.filas.length ? c.filas : Array.from({length:6}, () => [])).map(f => c.tabla.map((_, i) => f[i] || ""))}, tableOnly:true});
    secs.push({h:"Cuestionario", body:num(c.preg), lineas:c.preg.length ? 0 : 5});
  }
  if (I.seg){
    secs.push({h:"Normas de seguridad", pageBreak:secs.length > 0, sub:[
      {h:"En todas las prácticas", body:lista(LAB_SEG)},
      ...(c.seg.length ? [{h:"En esta práctica", body:lista(c.seg)}] : [])
    ]});
  }
  if (I.pre){
    secs.push({h:"Guía para el preinforme", pageBreak:secs.length > 0, lead:`Se escribe ${c.forma} y se presenta al iniciar la práctica. Muestra que el grupo sabe qué va a hacer, con qué y por qué.`,
      sub:[...LAB_PRE.map(([h, d], i) => ({h:`${i + 1}. ${h}`, body:d})), {h:"También cuenta para la nota", body:lista(LAB_DESEMP)}]});
  }
  if (I.inf){
    const ferr = p && LAB_SIN_REF.includes(p.id) ? [] : await labFiguras([LAB_ERROR], nFig); nFig += ferr.length;
    secs.push({h:"Guía para el informe", pageBreak:secs.length > 0, lead:`Se escribe ${c.forma} y se entrega ${entrega}. Presenta, analiza y concluye a partir de los datos que midió el grupo.`,
      sub:LAB_INF.map(([h, d], i) => ({h:`${i + 1}. ${h}`, body:d, figs:i === 4 && ferr.length ? ferr : undefined}))});
  }
  if (I.rub){
    const col = ["Logrado", "En proceso", "Falta"];
    secs.push({h:"Rúbrica del preinforme", pageBreak:secs.length > 0, lead:"Una por grupo. Integrantes: ______________________________\nMarcar con una cruz. Las últimas filas corresponden al trabajo durante la práctica.", table:{head:["Aspecto", "Qué se mira", ...col], rows:[
      ...LAB_PRE.map(([h, d]) => [h, d.split(". ")[0].replace(/\.$/, ""), "", "", ""]),
      ...LAB_DESEMP.map(x => [x, "Durante la práctica", "", "", ""])], w:[2100, 4170, 930, 930, 930]}, tableOnly:true});
    secs.push({h:"Rúbrica del informe", table:{head:["Aspecto", "Qué se mira", ...col], rows:[
      ...LAB_INF.map(([h, d]) => [h, d.split(". ")[0].replace(/\.$/, ""), "", "", ""]),
      ["Presentación", "Prolijidad, ortografía y entrega en fecha", "", "", ""]], w:[2100, 4170, 930, 930, 930]}, tableOnly:true});
  }
  if (I.doc){
    secs.push({h:"Guía para el docente", pageBreak:secs.length > 0, sub:[
      ...(p && !(I.dib && I.proto) ? [{h:"Montaje", body:"Así queda armada la experiencia.", figs:[{img:await labMontaje(p), n:++nFig}]}] : []),
      ...(reemplazos.length ? [{h:"Si falta algún material", body:lista(reemplazos)}] : []),
      {h:"Tipos de trabajos prácticos", body:LAB_TIPOS.map(([n, d, r]) => `- ${n}: ${lcFirst(d)}${r ? " Necesita laboratorio." : ""}`).join("\n") + (p ? `\nEsta práctica es ${/^E?(Experiencia|Investigación)/.test(LAB_TIPO_TXT[p.tipo]) ? "una" : "un"} ${lcFirst(LAB_TIPO_TXT[p.tipo])}.` : "")},
      {h:"Pasos para elaborar la práctica", body:num(LAB_DISENO)},
      {h:"Al diseñarla", body:lista(LAB_AL_DISENAR)},
      {h:"Materiales del laboratorio", body:LAB_MAT_CAT.map(([k, l]) => `- ${k}: ${l}.`).join("\n")}
    ]});
    secs.push({h:"Bibliografía", body:LAB_REF});
  }
  /* la materia de tu planificación, salvo que la práctica sea de otra de las tres */
  const mp = valPlan("materia"), materia = nombreMateria(!p || (mp && !["fisica", "quimica", "biologia"].includes(mp)) ? mp : p.area);
  const datos = [["Docente", valPlan("docente")], ["Espacio curricular", materia], ["Curso", c.cur], ...(c.n ? [["Práctica N.º", c.n]] : []), ["Fecha", c.fecha ? fechaCortaIso(c.fecha) : ""]];
  return {inst:labEsc(c.cur), titulo:"Práctica de laboratorio", subtitulo:nombre, faltaSub:"Nombre de la práctica", datos, secs};
}
function labFalta(){ $("lab-s-ide").closest("details").open = true; $("lab-tit").focus(); toast("Escribí el nombre de la práctica."); }
async function bajarLab(formato){
  const c = labCtx();
  if (!Object.values(c.inc).some(Boolean)){ toast("Elegí al menos una parte para el documento."); return; }
  if (!c.tit){ labFalta(); return; }
  const M = await modeloLab();
  const nombre = `Laboratorio${c.n ? " " + c.n : ""} - ${c.tit}`.replace(/[\\/:*?"<>|]+/g, " ").slice(0, 80);
  await bajarDoc(M, nombre, formato, formato === "pdf" ? "PDF de la práctica descargado." : "Práctica de laboratorio descargada en Word.");
}

/* ---------- 6. Sugerencia debajo del tema ---------- */
function labSugRender(){
  try {
    const tema = $("tema"); if (!tema) return;
    const m = val("materia");
    const p = !m || ["fisica", "quimica", "biologia"].includes(m) ? labPorTema(temaVisible(), "", m) : null;
    let box = $("lab-sug");
    if (!p){ if (box) box.remove(); return; }
    const html = `<p class="ft-h">${lpSvg("probeta", "lp-ic")}Práctica de laboratorio para este tema</p><p class="lab-sug-t"><b>${esc(p.t)}</b> <small class="bib-d">${esc(LAB_TIPO_TXT[p.tipo])}</small></p><button type="button" class="btn btn-sm" data-labsug="${esc(p.id)}">Armar protocolo, preinforme e informe</button>`;
    if (!box){
      const ref = $("fx-sug") || $("his-sug") || $("ft-sug") || tema.closest(".f") || tema.parentElement;
      ref.insertAdjacentHTML("afterend", `<div class="ft-sug lab-sug f full" id="lab-sug" role="region" aria-label="Práctica de laboratorio para este tema"></div>`);
      box = $("lab-sug");
    } else {
      const ref = $("fx-sug") || $("his-sug") || $("ft-sug");
      if (ref && ref.nextElementSibling !== box) ref.insertAdjacentElement("afterend", box);
    }
    if (box.dataset.p !== p.id){ box.innerHTML = html; box.dataset.p = p.id; }
  } catch (e) { logSilencioso(e); }
}
function ftRender(){ ftRenderV89(); labSugRender(); }

/* ---------- Enganches ---------- */
function init103(){
  try {
    document.addEventListener("click", e => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest("#btn-lab")){ abrirLab(); return; }
      const s = t.closest("[data-labsug]"); if (s){ abrirLab(s.dataset.labsug); return; }
      const b = t.closest("[data-lab]"); if (b){ const k = b.dataset.lab; if (k === "plan") labAPlan(); else bajarLab(k); }
    });
    ["tema", "materia"].forEach(id => { const el = $(id); if (el) el.addEventListener("input", () => setTimeout(labSugRender, 50)); });
    labSugRender();
  } catch (e) { registrarError("init103", e, "aviso"); }
}
CT_RUTAS.push({id:"laboratorio", t:"Práctica de laboratorio", d:"Montaje, materiales, protocolo, preinforme, informe y rúbricas.", a:ctBtn("btn-lab"), p:[[/laboratorio|preinforme|pre informe|pre-informe|informe de laboratorio|practica de laboratorio|trabajo practico experimental|normas de seguridad|protocolo de (la )?practica/, 7]]});

