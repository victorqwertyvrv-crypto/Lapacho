/* Lapacho: calculadora con unidades (desde la versión 153).
   Suma «Calculadora con unidades» en Herramientas. Hace cuentas y pasajes de unidades como en la carpeta:
   «90 km/h a m/s», «1500 J a cal», «25 °C a K», «0,5 · 2 kg · (3 m/s)^2». Usa math.js (lib/mathjs-…,
   licencia Apache 2.0), que se carga al abrir la herramienta y anda sin conexión.
   - Acepta coma o punto para los decimales, «a» o «en» para pasar de unidad, °C, ·, ×, ², ³, √ y π.
   - Muestra el resultado con coma decimal y potencias de diez, listo para copiar en la pizarra.
   - Las últimas cuentas quedan en la ventana mientras la app está abierta; no se guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof window.lpAcceso === "function" && typeof abrirDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const EJEMPLOS = ["90 km/h a m/s", "1500 J a cal", "25 °C a K", "0,5 · 2 kg · (3 m/s)^2", "2 h + 35 min a min", "760 mmHg a Pa", "100 g · 9,8 m/s^2", "√(3^2 + 4^2)"];
  const C = {hist: [], ult: "", unidades: false};

  /* ---------- de lo que se escribe a math.js ---------- */
  function traducir(t){
    let s = String(t || "").trim();
    s = s.replace(/[·×∙⋅]/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi")
      .replace(/√\s*\(/g, "sqrt(").replace(/√\s*([0-9.,]+)/g, "sqrt($1)")
      .replace(/²/g, "^2").replace(/³/g, "^3")
      .replace(/[°º]\s*C\b/g, "degC").replace(/[°º]\s*F\b/g, "degF").replace(/[°º]\s*K\b/g, "K");
    s = s.replace(/(\d),(\d)/g, "$1.$2");
    /* nombres en castellano y abreviaturas de la escuela */
    s = s.replace(/\b(horas?|hs|hr)\b/gi, "h").replace(/\b(segundos?|seg)\b/gi, "s").replace(/\b(minutos?|min)\b(?!\s*\()/g, "minute")
      .replace(/\bkmh\b/gi, "km/h").replace(/\blitros?\b/gi, "L").replace(/\bmetros?\b/gi, "m").replace(/\bkil[oó]metros?\b/gi, "km")
      .replace(/\bgramos?\b/gi, "g").replace(/\bkilos?\b|\bkilogramos?\b/gi, "kg").replace(/\bjoules?\b/gi, "J").replace(/\bnewtons?\b/gi, "N")
      .replace(/\bcalor[ií]as?\b/gi, "cal").replace(/\bkilocalor[ií]as?\b/gi, "kcal").replace(/\bvatios?\b|\bwatts?\b/gi, "W");
    s = s.replace(/\b(a[nñ]os?)\b/gi, "year").replace(/\bd[ií]as?\b/gi, "day").replace(/\bsemanas?\b/gi, "week").replace(/\bmes(es)?\b/gi, "month");
    /* «3 por 4» y «3 x 4» entre números: multiplicar */
    s = s.replace(/([0-9.)])\s+(?:por|x)\s+(?=[0-9.(])/gi, "$1 * ");
    /* porcentajes: «12 % de 250» */
    s = s.replace(/([0-9.]+)\s*%\s*(?:de|del)\s+/gi, "($1/100) * ");
    /* funciones como en la carpeta: sen, tg y ángulos en grados (30°) */
    s = s.replace(/\bsen\s*\(/gi, "sin(").replace(/\btg\s*\(/gi, "tan(").replace(/\bra[ií]z\s*\(/gi, "sqrt(")
      .replace(/([0-9.]+)\s*[°º](?!\s*[CFK]\b)/g, "$1 deg");
    /* «100 km en 2 h»: si después de «en» viene un número, es una división, no un pasaje de unidad */
    s = s.replace(/^(.+?)\s+en\s+([0-9.]+\s*[^\s].*)$/i, "($1) / ($2)");
    /* «a» o «en» al final: pasar de unidad */
    s = s.replace(/\s+(?:pasado\s+a|a|en|->|→)\s+([^\s].*)$/i, " to $1");
    return s;
  }
  const SUP = {"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻","+":""};
  function lindo(math, r){
    let s;
    try { s = math.format(r, {precision: 8, lowerExp: -4, upperExp: 9}); } catch (e) { s = String(r); }
    s = s.replace(/(-?\d+(?:\.\d+)?)e([+-]?\d+)/g, (m, a, b) => `${a} × 10${String(+b).split("").map(c => SUP[c] || c).join("")}`)
      .replace(/(?<![.\d])\d{5,}(?=(?:\.\d+)?\b(?! ×))/g, m => m.replace(/\B(?=(\d{3})+(?!\d))/g, " "))
      .replace(/(\d)\.(\d)/g, "$1,$2")
      .replace(/\bdegC\b/g, "°C").replace(/\bdegF\b/g, "°F").replace(/\bminute\b/g, "min")
      .replace(/\bdays?\b/g, "días").replace(/\bweeks?\b/g, "semanas").replace(/\bmonths?\b/g, "meses").replace(/\byears?\b/g, "años").replace(/\bdeg\b/g, "°")
      .replace(/\s*\/\s*/g, "/").replace(/\^2\b/g, "²").replace(/\^3\b/g, "³")
      .replace(/\btrue\b/g, "verdadero").replace(/\bfalse\b/g, "falso");
    return s;
  }
  function unidades(math){
    if (C.unidades) return;
    try { math.createUnit("cal", {definition: "4.184 J", prefixes: "short", aliases: ["calorie", "calories"]}); } catch (e) {}
    C.unidades = true;
  }
  async function calcular(texto){
    const R = $id("lp-calc-res");
    const t = String(texto || "").trim();
    if (!t){ R.innerHTML = ""; return; }
    R.innerHTML = `<p class="hint">Calculando…</p>`;
    try { await window.lpLib("mathjs"); } catch (e) { R.innerHTML = `<p class="lp-calc-err">No se pudo cargar la calculadora. Conectate a internet una vez y volvé a probar.</p>`; return; }
    const math = window.math;
    unidades(math);
    let r;
    try { r = math.evaluate(traducir(t)); }
    catch (e) {
      const m = String(e && e.message || "");
      const sim = /Undefined symbol (\S+)/.exec(m);
      const por = sim ? `No conozco «${esc(sim[1].replace("minute", "min"))}». Probá con el símbolo de la unidad (m, s, kg, N, J, km/h, °C).` : /do not match|Units do not match/.test(m) ? "Esas unidades no se pueden pasar una a la otra (por ejemplo, metros a segundos)." : "Revisá la cuenta: cada paréntesis cerrado, y las unidades con su símbolo.";
      R.innerHTML = `<p class="lp-calc-err">No pude hacer la cuenta. ${por}</p>`;
      return;
    }
    if (typeof r === "function" || r == null || (typeof r === "object" && r.type === "ResultSet" && !r.entries.length)){ R.innerHTML = `<p class="lp-calc-err">Revisá la cuenta: falta un número o una unidad.</p>`; return; }
    /* «cal» es una unidad agregada: math.js la elige sola para energías; si no se pidió, se muestra en joules */
    try { if (r && r.type === "Unit" && !/\bcal\b|kcal/.test(traducir(t)) && /cal\b/.test(r.toString())) r = r.to("J"); } catch (e) {}
    const res = lindo(math, r);
    C.ult = res;
    R.innerHTML = `<p class="lp-calc-cuenta">${esc(t)} =</p><p class="lp-calc-num" aria-live="polite">${esc(res)}</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-lpcalc="copiar">Copiar el resultado</button><button type="button" class="btn btn-sm" data-lpcalc="grande">Ver en grande</button></div>`;
    C.hist = [{t, res}, ...C.hist.filter(h => h.t !== t)].slice(0, 10);
    historial();
  }
  /* ---------- controlar las cuentas de un texto (desde la versión 303) ----------
     Lo usa «Pegar preguntas de la IA». Busca igualdades como «7 · 8 = 56» o «90 km/h = 25 m/s» y dice cuáles no dan.
     Ante la duda no dice nada: con letras (v = 2 · t), palabras que cambian la cuenta (raíz de, mitad de) o unidades
     que no se corresponden, la igualdad no cuenta ni como bien ni como mal. */
  const UNI = {m: "m", cm: "cm", mm: "mm", km: "km", s: "s", seg: "s", min: "minute", h: "h", g: "g", kg: "kg", mg: "mg", N: "N", J: "J", kJ: "kJ", cal: "cal", kcal: "kcal", W: "W", kW: "kW", kWh: "kWh", Pa: "Pa", hPa: "hPa", kPa: "kPa", atm: "atm", L: "L", l: "L", mL: "mL", ml: "mL", V: "V", A: "A", "Ω": "ohm", Hz: "Hz", K: "K", "°C": "degC"};
  const ANTES_OK = /^(es|son|da|dan|queda|quedan|hacemos|haciendo|calculamos|porque|entonces|cuenta|que|resulta|como|si|sería|luego|tenemos)$/i;
  const DESPUES_MAL = /^(por|más|mas|menos|entre|sobre|veces|elevad[oa]|al|mil|mill[oó]n|millones|billones|cientos|docenas?|décimos|tercios?|cuartos?|medios?)$/i;
  const EXP = {"⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9, "⁻": "-"};
  function partes(t){
    const out = [], re = /(\d+(?:[.,]\d+)*)|([⁰¹²³⁴-⁹⁻]+)|([=≈])|(°\s?C(?!\p{L}))|(\p{L}+)|([+\-−–*·×∙⋅\/÷^()√%:])|(\S)/gu;
    let m;
    while ((m = re.exec(t))){
      const s = m[0], a = m.index, b = a + s.length, u = out[out.length - 1];
      const pegado = u && u.b === a;
      let k = m[1] ? "num" : m[2] ? "sup" : m[3] ? "eq" : m[4] ? "uni" : m[5] ? "pal" : m[6] ? "op" : "otro", c = s;
      if (k === "uni") c = "°C";
      if (k === "pal"){
        const tras = u && (u.k === "num" || u.k === "uni" || u.k === "sup" || (u.k === "op" && u.uni));
        if (/^x$/i.test(s) && u && /num|uni|sup/.test(u.k) && /^\s*\d/.test(t.slice(b))){ k = "op"; c = "*"; }
        else if (tras && Object.prototype.hasOwnProperty.call(UNI, s)) k = "uni";
        else if (pegado && u.k === "num") k = "mal";
      }
      if (k === "op" && s === ":" ) k = u && u.k !== "pal" && !pegado && /^\s+[\d(]/.test(t.slice(b)) ? "op" : pegado && /^\d/.test(t.slice(b)) ? "mal" : "otro";
      const o = {k, s, c, a, b, pegado};
      if (k === "op" && /[\/*·∙⋅)]/.test(s) && u && (u.k === "uni" || u.k === "sup")) o.uni = 1;
      out.push(o);
    }
    return out;
  }
  const DENTRO = /^(num|sup|uni|op)$/;
  function ladoIzq(T, desde, hasta){
    let i = hasta; while (i > desde && DENTRO.test(T[i - 1].k)) i--;
    /* un paréntesis que se abre y no se cierra es del texto, no de la cuenta */
    let n = 0, abre = -1; for (let j = hasta - 1; j >= i; j--){ if (T[j].s === ")") n++; else if (T[j].s === "("){ if (n) n--; else { abre = j; break; } } }
    if (n) return null;
    const freno = abre < 0 && i > desde ? T[i - 1] : null;
    if (abre >= 0){ if (abre > desde && T[abre - 1].k !== "pal" && DENTRO.test(T[abre - 1].k)) return null; i = abre + 1; }
    if (freno && (freno.k === "mal" || (freno.k === "pal" && !ANTES_OK.test(freno.s)))) return null;
    const L = T.slice(i, hasta); if (!L.length) return null;
    if (L[0].k !== "num" && !(L[0].k === "op" && /[(√\-−]/.test(L[0].s))) return null;
    return L;
  }
  function ladoDer(T, desde, hasta){
    let i = desde, n = 0;
    while (i < hasta && DENTRO.test(T[i].k)){ if (T[i].s === "(") n++; else if (T[i].s === ")"){ if (!n) break; n--; } i++; }
    if (n) return null;
    const freno = i < hasta && T[i].s !== ")" ? T[i] : null;
    if (freno && (freno.k === "mal" || (freno.k === "pal" && (DESPUES_MAL.test(freno.s) || (freno.s.length <= 2 && !/^(y|o|a|es|en|de|la|el|se|no)$/i.test(freno.s)))))) return null;
    const L = T.slice(desde, i); if (!L.length || (L[0].k !== "num" && !(L[0].k === "op" && /[(√\-−]/.test(L[0].s)))) return null;
    const u = L[L.length - 1]; if (u.k === "op" && !/[)%]/.test(u.s)) return null;
    return L;
  }
  /* «1.500» puede ser mil quinientos o uno y medio: se prueban las dos lecturas */
  function numero(s, miles){
    const p = s.lastIndexOf("."), c = s.lastIndexOf(",");
    if (p >= 0 && c >= 0) return p > c ? s.replace(/,/g, "") : s.replace(/\./g, "").replace(",", ".");
    if (/^[1-9]\d{0,2}([.,]\d{3})+$/.test(s) && (miles || /[.,].*[.,]/.test(s))) return s.replace(/[.,]/g, "");
    return s.replace(",", ".");
  }
  function expresion(L, miles, sinUni){
    let o = "";
    for (let i = 0; i < L.length; i++){
      const x = L[i], p = L[i - 1];
      if (x.k === "num"){ if (p && /num|uni|sup/.test(p.k)) return null; o += " " + numero(x.s, miles); }
      else if (x.k === "sup") o += `^(${[...x.s].map(c => EXP[c]).join("")})`;
      else if (x.k === "uni"){ if (sinUni) return null; o += " " + UNI[x.c]; }
      else if (x.s === "√"){ const q = L[i + 1]; if (!q) return null; if (q.s === "(") o += " sqrt"; else if (q.k === "num"){ o += ` sqrt(${numero(q.s, miles)})`; i++; } else return null; }
      else if (x.s === "%") o += "/100";
      else o += /[·×∙⋅*]/.test(x.c) ? "*" : /[÷:]/.test(x.c) ? "/" : /[−–]/.test(x.c) ? "-" : x.c;
    }
    return o;
  }
  const val1 = (math, e) => { if (!e) return null; try { return math.evaluate(e); } catch (x) { return null; } };
  function comparar(math, A, B, aprox){
    const uniA = A.filter(x => x.k === "uni"), k = B.findIndex(x => x.k === "uni"), num = k < 0 ? B : B.slice(0, k), uni = k < 0 ? [] : B.slice(k);
    if (uni.some(x => x.k === "num" || x.s === "+" || x.s === "-")) return null;
    if (A.concat(B).some(x => x.c === "°C") && (A.some(x => x.k === "op") || B.some(x => x.k === "op"))) return null;
    const cuentaA = A.some(x => (x.k === "op" && !/[()]/.test(x.s) && !x.uni) || (x.k === "sup" && !uniA.length));
    if (!cuentaA && !(uniA.length && uni.length && A.map(x => x.s).join("") !== B.map(x => x.s).join(""))) return null;
    if (uniA.length && !uni.length) return null;
    const porc = num.some(x => x.s === "%"), num2 = num.filter(x => x.s !== "%");
    const solo = num2.length === 1 || (num2.length === 2 && /[-−]/.test(num2[0].s)), diez = num2.length > 2 && num2[0].k === "num" && /^10$/.test((num2[2] || {}).s) && /[·×*x]/i.test(num2[1].s);
    const enteros = !uniA.length && A.every(x => (x.k === "num" && !/[.,]/.test(x.s)) || (x.k === "op" && /[+\-−–*·×∙⋅x()]/i.test(x.s)));
    const u = uni.length ? expresion([{k: "num", s: "1"}, ...uni], false) : "";
    let peor = null;
    for (const ma of [true, false]) for (const mb of [true, false]){
      let a = val1(math, expresion(A, ma)); const b = val1(math, expresion(num2, mb, true));
      if (a == null || typeof b !== "number" || !isFinite(b)) return null;
      if (uniA.length){
        if (typeof a !== "object" || !a.toNumber) return null;
        const base = val1(math, u); if (!base) return null;
        try { a = a.toNumber(base.toString().replace(/^1\s*/, "")); } catch (e) { return null; }
      }
      if (typeof a !== "number" || !isFinite(a)) return null;
      const n1 = num2.find(x => x.k === "num"), ds = n1 ? numero(n1.s, mb).split(".")[1] : "", v1 = n1 ? Math.abs(+numero(n1.s, mb)) : 0;
      /* sin decimales, un número chico se toma como exacto: 10/4 no es 2 */
      const paso = (solo || diez) && (ds || diez || Math.abs(a) >= 100) ? 0.51 * Math.pow(10, -(ds || "").length) * (diez && v1 ? Math.abs(b) / v1 : 1) : 0;
      const tol = Math.max(enteros && solo && !aprox ? 1e-9 : Math.max(paso, Math.abs(a) * (aprox ? 0.03 : 0.002)), Math.abs(a) * 1e-9);
      if ([a, ...(porc ? [a * 100] : [])].some(z => Math.abs(z - b) <= tol)) return {ok: true};
      if (peor == null) peor = porc && Math.abs(a) <= 1 ? a * 100 : a;
    }
    const r = lindo(math, +(+peor).toPrecision(6));
    return {ok: false, da: r + (uni.length ? " " + uni.map(x => x.s).join("") : porc ? " %" : "")};
  }
  window.lpRevisarCuentas = async function(texto){
    const R = {bien: 0, mal: []}; if (!/\d[^\n]*[=≈]/.test(String(texto || ""))) return R;
    await window.lpLib("mathjs");
    const math = window.math; unidades(math);
    String(texto).replace(/\\(?:cdot|times)\b/g, "·").replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)").replace(/\{,\}/g, ",").replace(/\\text\{\s*([^{}]*)\}/g, " $1").replace(/\\approx\b/g, "≈").replace(/\\[,;]/g, " ").replace(/\$/g, " ").split("\n").forEach(l => {
      const T = partes(l), E = T.map((x, i) => x.k === "eq" ? i : -1).filter(i => i >= 0);
      E.forEach((e, j) => {
        const A = ladoIzq(T, j ? E[j - 1] + 1 : 0, e), B = ladoDer(T, e + 1, j + 1 < E.length ? E[j + 1] : T.length); if (!A || !B) return;
        let r = null; try { r = comparar(math, A, B, T[e].s === "≈"); } catch (x) {}
        if (!r) return;
        if (r.ok) R.bien++; else R.mal.push({cuenta: l.slice(A[0].a, B[B.length - 1].b).trim(), da: r.da});
      });
    });
    return R;
  };
  function historial(){
    const H = $id("lp-calc-hist"); if (!H) return;
    H.innerHTML = C.hist.length > 1 ? `<h3 class="lp-calc-h">Cuentas anteriores</h3><ul class="lp-calc-lista">${C.hist.slice(1).map((h, i) => `<li><button type="button" class="linkbtn" data-lpcalc="usar" data-lpcalci="${i + 1}">${esc(h.t)}</button> = ${esc(h.res)}</li>`).join("")}</ul>` : "";
  }

  /* ---------- la ventana ---------- */
  function dialogo(){
    let d = $id("lp-calc");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-calc"; d.setAttribute("aria-labelledby", "lp-calc-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-calc-t">Calculadora con unidades</h2><button type="button" class="linkbtn" data-lpcalc="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Escribí la cuenta con sus unidades. Para pasar de una unidad a otra, terminá con «a» y la unidad nueva: «90 km/h a m/s».</p>
        <form class="lp-calc-form" data-lpcalcf="1"><div class="f"><label for="lp-calc-in">Cuenta</label><input id="lp-calc-in" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" placeholder="Por ejemplo: 90 km/h a m/s"></div><button type="submit" class="btn btn-primary">Calcular</button></form>
        <div class="lp-calc-ej" aria-label="Ejemplos">${EJEMPLOS.map(x => `<button type="button" class="cchip" data-lpcalc="ej">${esc(x)}</button>`).join("")}</div>
        <div id="lp-calc-res" class="lp-calc-res"></div>
        <div id="lp-calc-hist"></div>
        <details class="lp-calc-ayuda"><summary>Qué unidades entiende</summary>
          <p class="hint">Longitud: m, cm, mm, km, in, ft. Tiempo: s, min, h, día. Masa: g, kg, t. Fuerza: N. Energía: J, kJ, cal, kcal, kWh. Potencia: W, kW. Presión: Pa, kPa, atm, mmHg, bar. Temperatura: °C, K, °F. Volumen: L, mL, m^3, cm^3. Velocidad: m/s, km/h. También sqrt( ), sin( ), cos( ), log( ), pi y potencias con ^.</p>
          <p class="hint">Hace las cuentas con math.js, una librería libre que trabaja en este teléfono.</p></details>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("submit", e => { if (e.target.dataset.lpcalcf){ e.preventDefault(); calcular($id("lp-calc-in").value); } });
    return d;
  }
  function abrir(){
    dialogo();
    try { abrirDialogo("lp-calc"); } catch (e) { const d = $id("lp-calc"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    historial();
    window.lpLib("mathjs").catch(() => {});
    setTimeout(() => { const i = $id("lp-calc-in"); if (i && matchMedia("(pointer:fine)").matches) i.focus(); }, 60);
  }
  window.lpCalculadora = abrir;
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpcalc]"); if (!b) return;
    switch (b.dataset.lpcalc){
      case "cerrar": try { cerrarDialogo("lp-calc"); } catch (err) { b.closest("dialog").close(); } return;
      case "ej": $id("lp-calc-in").value = b.textContent; calcular(b.textContent); return;
      case "usar": { const h = C.hist[+b.dataset.lpcalci]; if (h){ $id("lp-calc-in").value = h.t; calcular(h.t); } return; }
      case "copiar":
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(C.ult).then(() => aviso("Resultado copiado."), () => { try { copyTextFallback(C.ult); aviso("Resultado copiado."); } catch (err) {} });
        else { try { copyTextFallback(C.ult); aviso("Resultado copiado."); } catch (err) {} }
        return;
      case "grande": {
        const t = ($id("lp-calc-in").value || "").trim();
        if (typeof pantallaGrande === "function"){ try { pantallaGrande(`<p style="font-size:.55em;margin:0 0 .3em">${esc(t)} =</p><p style="margin:0;font-weight:700">${esc(C.ult)}</p>`); return; } catch (err) {} }
        window.lpPantalla($id("lp-calc-res"));
        return;
      }
    }
  });

  if (!$id("lp-calc-css")){
    const s = document.createElement("style"); s.id = "lp-calc-css";
    s.textContent = `.lp-calc-form{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap}.lp-calc-form .f{flex:1 1 220px}
@media (max-width:760px),(pointer:coarse){.lp-calc-ej .cchip{min-height:44px}}
.lp-calc-ej{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.lp-calc-res{margin-top:12px}.lp-calc-res:fullscreen{background:var(--surface);display:flex;flex-direction:column;justify-content:center;padding:5vw}
.lp-calc-cuenta{margin:0;color:var(--muted);overflow-wrap:anywhere}.lp-calc-num{margin:2px 0 8px;font-size:28px;font-weight:700;color:var(--accent);overflow-wrap:anywhere;line-height:1.2}
.lp-calc-res:fullscreen .lp-calc-num{font-size:9vw}.lp-calc-res:fullscreen .lp-calc-cuenta{font-size:4vw}.lp-calc-res:fullscreen .cur-bar{display:none}
.lp-calc-err{color:var(--warn);font-weight:600}
.lp-calc-h{font-size:14px;margin:14px 0 4px}.lp-calc-lista{margin:0;padding-left:18px;font-size:14px}.lp-calc-lista li{margin:0 0 4px;overflow-wrap:anywhere}
.lp-calc-ayuda{margin-top:12px}.lp-calc-ayuda summary{cursor:pointer;font-weight:600;font-size:14px}.lp-calc-ayuda p{margin-top:6px}`;
    document.head.appendChild(s);
  }

  window.lpAcceso({id: "btn-calc", nombre: "Calculadora con unidades", sub: "Cuentas y pasajes: km/h a m/s, J a cal, °C a K", refs: ["btn-ruido", "btn-dinam", "btn-rutinas"], junto: "btn-ruido", abrir,
    ruta: {id: "calculadora", d: "Hace cuentas con unidades y pasa de una unidad a otra, como en la carpeta.", p: [[/calculadora|pasaje de unidades|pasar (de )?unidades|convertir unidades|conversion(es)? de unidades|km\/h a m\/s|equivalencias?/, 6]]}});
})();
