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
  async function calcular(texto){
    const R = $id("lp-calc-res");
    const t = String(texto || "").trim();
    if (!t){ R.innerHTML = ""; return; }
    R.innerHTML = `<p class="hint">Calculando…</p>`;
    try { await window.lpLib("mathjs"); } catch (e) { R.innerHTML = `<p class="lp-calc-err">No se pudo cargar la calculadora. Conectate a internet una vez y volvé a probar.</p>`; return; }
    const math = window.math;
    if (!C.unidades){
      try { math.createUnit("cal", {definition: "4.184 J", prefixes: "short", aliases: ["calorie", "calories"]}); } catch (e) {}
      C.unidades = true;
    }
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
