/* Lapacho: graficar funciones (desde la versión 153).
   Suma «Graficar funciones» en Herramientas. Se escribe una, dos o tres funciones, f(x) o x(t), y Lapacho las dibuja
   para proyectar: rectas, parábolas, MRU, MRUV y funciones trigonométricas. Usa function-plot (lib/function-plot-…,
   licencia MIT), que se carga al abrir la herramienta y anda sin conexión.
   - Acepta coma o punto para los decimales, ·, ×, ² y ³; la variable puede ser x o t.
   - Ejemplos listos de MRU, MRUV, recta, parábola y seno, con los nombres de los ejes.
   - Se mueve y se agranda con los dedos, va a pantalla completa y se baja como imagen para la ficha.
   No guarda nada: lo escrito queda en la ventana mientras la app está abierta.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof window.lpAcceso === "function" && typeof abrirDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const COL = ["#1f6b52", "#c26000", "#2f7fc4"], COL_OSC = ["#4fcf9f", "#f2a65a", "#6db3f2"];
  const oscuro = () => { const t = document.documentElement.dataset.theme; return t === "dark" || (t !== "light" && matchMedia("(prefers-color-scheme:dark)").matches); };
  const colores = () => oscuro() ? COL_OSC : COL;
  const EJ = [
    {n: "MRU", f: ["2 + 3·t"], x: [0, 10], ex: "t (s)", ey: "x (m)", nota: "Posición en un MRU: parte de 2 m y avanza 3 m por segundo."},
    {n: "MRUV", f: ["2·t + 0,75·t²", "2 + 1,5·t"], x: [0, 8], ex: "t (s)", ey: "x (m) y v (m/s)", nota: "Posición (verde) y velocidad (naranja) en un MRUV con v₀ = 2 m/s y a = 1,5 m/s²."},
    {n: "Encuentro", f: ["2 + 3·t", "20 − 2·t"], x: [0, 8], ex: "t (s)", ey: "x (m)", nota: "Dos móviles en MRU que van uno hacia el otro: se encuentran donde se cortan las rectas, a los 3,6 s y a 12,8 m."},
    {n: "Caída libre", f: ["80 − 4,9·t²"], x: [0, 4.04], ex: "t (s)", ey: "altura (m)", nota: "Un objeto que cae desde 80 m, sin aire (g = 9,8 m/s²)."},
    {n: "Tiro vertical", f: ["15·t − 4,9·t²", "15 − 9,8·t"], x: [0, 3.06], ex: "t (s)", ey: "altura (m) y v (m/s)", nota: "Altura (verde) y velocidad (naranja) de una pelota lanzada hacia arriba a 15 m/s: en el punto más alto la velocidad es cero."},
    {n: "Ley de Ohm", f: ["x/100", "x/220"], x: [0, 12], ex: "V (V)", ey: "I (A)", nota: "Corriente según el voltaje en una resistencia de 100 Ω (verde) y en una de 220 Ω (naranja): a mayor resistencia, menos corriente."},
    {n: "Recta", f: ["2x + 1", "−x + 4"], x: [-5, 5], ex: "x", ey: "y", nota: "Dos rectas: dónde se cortan es la solución del sistema."},
    {n: "Parábola", f: ["x² − 4"], x: [-5, 5], ex: "x", ey: "y", nota: "Corta al eje x en −2 y en 2."},
    {n: "Seno y coseno", f: ["sen(x)", "cos(x)"], x: [-7, 7], ex: "x (rad)", ey: "y", nota: "Seno (verde) y coseno (naranja): repiten su forma cada 2π, unos 6,28 rad."}
  ];
  const F = {f: ["", "", ""], x0: "-5", x1: "5", ex: "x", ey: "y", nota: "", plot: null};

  /* «2,5·t²» → «2.5*x^2» */
  function traducir(t){
    let s = String(t || "").trim().replace(/^\s*(?:[a-zA-Z]\s*\(\s*[a-z]\s*\)|[a-zA-Z])\s*=\s*/, "");
    s = s.replace(/[·×∙⋅]/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "PI").replace(/²/g, "^2").replace(/³/g, "^3")
      .replace(/√\s*\(/g, "sqrt(").replace(/(\d),(\d)/g, "$1.$2").replace(/\bt\b/g, "x").replace(/\bsen\b/g, "sin").replace(/\bpi\b/gi, "PI")
      .replace(/(\d)\s*([a-zA-Z(])/g, "$1*$2").replace(/\)\s*([a-zA-Z0-9(])/g, ")*$1");
    /* «sqrt*(» o «sin*(» por la regla anterior no pasa: las letras no se separan entre sí */
    return s;
  }
  /* el eje vertical se ajusta a los valores que toman las funciones en el intervalo (sin esto, una caída desde
     80 m se veía entre −1,4 y 1,4); si el mínimo queda cerca del cero, el eje arranca en cero */
  function rangoY(datos, a, b){
    let lo = Infinity, hi = -Infinity;
    try {
      const ev = window.functionPlot.$eval.builtIn;
      datos.forEach(dd => { for (let k = 0; k <= 240; k++){ const y = ev(dd, "fn", {x: a + (b - a) * k / 240}); if (typeof y === "number" && isFinite(y) && Math.abs(y) < 1e9){ if (y < lo) lo = y; if (y > hi) hi = y; } } });
    } catch (e) { return undefined; }
    if (!isFinite(lo) || !isFinite(hi)) return undefined;
    if (lo > 0 && lo < (hi - lo) * 0.6) lo = 0;
    if (hi < 0 && -hi < (hi - lo) * 0.6) hi = 0;
    if (hi - lo < 1e-9){ lo -= 1; hi += 1; }
    const m = (hi - lo) * 0.08;
    return [lo - m, hi + m];
  }
  const num = v => { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : null; };

  function dialogo(){
    let d = $id("lp-fp");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-fp"; d.setAttribute("aria-labelledby", "lp-fp-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-fp-t">Graficar funciones</h2><button type="button" class="linkbtn" data-lpfp="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <div class="lp-fp-ej" aria-label="Ejemplos">${EJ.map((e, i) => `<button type="button" class="cchip" data-lpfp="ej" data-lpfpi="${i}" aria-pressed="false">${esc(e.n)}</button>`).join("")}</div>
        <div id="lp-fp-notas" class="lp-fp-notas" role="status"></div>
        <div id="lp-fp-res"></div>
        <div class="lp-fp-fs">${[0, 1, 2].map(i => `<div class="f"${i ? " hidden" : ""} id="lp-fp-c${i}"><label for="lp-fp-f${i}"><span class="lp-fp-dot lp-fp-d${i}"></span>Función${i ? " " + (i + 1) : ""}</label><input id="lp-fp-f${i}" data-lpfpv="f${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${i ? "" : "Por ejemplo: 2x + 1  o  2 + 3·t"}"></div>`).join("")}</div>
        <button type="button" class="linkbtn" id="lp-fp-mas" data-lpfp="mas">Agregar otra función</button>
        <details class="lp-fp-int"><summary>Intervalo y nombres de los ejes</summary><div class="lp-fp-rango">
          <div class="f"><label for="lp-fp-x0">Desde</label><input id="lp-fp-x0" data-lpfpv="x0" inputmode="decimal"></div>
          <div class="f"><label for="lp-fp-x1">Hasta</label><input id="lp-fp-x1" data-lpfpv="x1" inputmode="decimal"></div>
          <div class="f"><label for="lp-fp-ex">Eje horizontal</label><input id="lp-fp-ex" data-lpfpv="ex" autocomplete="off"></div>
          <div class="f"><label for="lp-fp-ey">Eje vertical</label><input id="lp-fp-ey" data-lpfpv="ey" autocomplete="off"></div>
        </div></details>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpfp="graficar">Graficar</button></div>
        <p class="hint">Se escribe como en la carpeta: 2x + 1, x², 3·t, √(x), sen(x). La variable puede ser x o t. Dibuja con function-plot, una librería libre que trabaja en este teléfono.</p>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.lpfpv; if (!k) return; if (/^f\d$/.test(k)) F.f[+k[1]] = e.target.value; else F[k] = e.target.value; F.nota = ""; F.ej = -1; marcarEj(); clearTimeout(F.esp); F.esp = setTimeout(() => { if (d.open && F.f.some(x => x.trim())) graficar(); }, 700); });
    d.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset && e.target.dataset.lpfpv){ e.preventDefault(); graficar(); } });
    d.addEventListener("close", () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); const r = $id("lp-fp-res"); if (r) r.innerHTML = ""; F.plot = null; });
    return d;
  }
  const marcarEj = () => document.querySelectorAll('[data-lpfp="ej"]').forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.lpfpi === F.ej)));
  function volcar(){
    F.ver = Math.max(1, F.f[2] ? 3 : F.f[1] ? 2 : 1); verFunciones(); marcarEj();
    [0, 1, 2].forEach(i => { $id("lp-fp-f" + i).value = F.f[i]; });
    ["x0", "x1", "ex", "ey"].forEach(k => { $id("lp-fp-" + k).value = F[k]; });
  }
  function verFunciones(){ [1, 2].forEach(i => { $id("lp-fp-c" + i).hidden = i >= F.ver; }); $id("lp-fp-mas").hidden = F.ver > 2; }
  async function graficar(){
    const R = $id("lp-fp-res"), N = $id("lp-fp-notas");
    const fs = F.f.map((t, i) => ({t: String(t || "").trim(), i})).filter(x => x.t);
    if (!fs.length){ N.textContent = "Escribí al menos una función."; R.innerHTML = ""; return; }
    let a = num(F.x0), b = num(F.x1);
    if (a == null) a = -5; if (b == null) b = 5; if (a === b) b = a + 1; if (a > b) [a, b] = [b, a];
    N.textContent = "";
    const grande = document.fullscreenElement && document.fullscreenElement.id === "lp-fp-pantalla";
    if (!$id("lp-fp-pantalla")){
      R.innerHTML = `<div class="lp-fp-panel" id="lp-fp-pantalla"><div id="lp-fp-graf" class="lp-fp-graf"></div><p class="lp-fp-pie" id="lp-fp-pie"></p></div>
        <div class="cur-bar"><button type="button" class="btn btn-sm" data-lpfp="pantalla">Pantalla completa</button><button type="button" class="btn btn-sm" data-lpfp="png">Descargar imagen</button></div>
        <p class="hint">En pantalla completa lo agrandás con dos dedos o con la rueda del mouse, y lo movés arrastrando.</p>`;
    }
    try { await window.lpLib("functionplot"); } catch (e) { R.innerHTML = `<p class="lp-fp-notas">No se pudo cargar el dibujo. Conectate a internet una vez y volvé a probar.</p>`; return; }
    const G = $id("lp-fp-graf"); if (!G) return;
    const ancho = Math.max(260, Math.floor(G.clientWidth || 320));
    const alto = grande ? Math.max(240, window.innerHeight - 80) : Math.round(Math.min(Math.max(ancho * 0.72, 240), 460));
    const malas = [];
    const data = fs.map(x => ({fn: traducir(x.t), color: colores()[x.i], graphType: "polyline", nSamples: 400}));
    /* se prueba cada una por separado, así una mal escrita no borra las otras */
    const buenas = data.filter((dd, k) => {
      try { const div = document.createElement("div"); window.functionPlot({target: div, width: 200, height: 150, xAxis: {domain: [a, b]}, data: [dd], disableZoom: true}); return true; }
      catch (e) { malas.push(fs[k].t); return false; }
    });
    G.innerHTML = "";
    if (!buenas.length){ N.textContent = `No pude entender ${malas.length > 1 ? "las funciones" : "la función"}. Revisá los paréntesis y la multiplicación (2·x o 2x).`; return; }
    try {
      F.plot = window.functionPlot({target: G, width: ancho, height: alto, grid: true, disableZoom: !grande, xAxis: {domain: [a, b], label: F.ex || "x"}, yAxis: {label: F.ey || "y", domain: rangoY(buenas, a, b)}, data: buenas, tip: {xLine: true, yLine: true}});
    } catch (e) { N.textContent = "No pude dibujar el gráfico. Revisá lo escrito."; return; }
    /* los números de los ejes con coma decimal y signo menos tipográfico, como en la carpeta (también al hacer zoom) */
    const ejes = () => {
      G.querySelectorAll(".tick text").forEach(t => { const v = t.textContent, n = v.replace(/^[-\u2212]/, "\u2212").replace(/(\d)\.(\d)/, "$1,$2"); if (n !== v) t.textContent = n; });
      /* en pantallas angostas los números del eje se encimaban: se muestra uno de cada dos (o de cada cuatro) */
      const X = [...G.querySelectorAll(".x.axis .tick text")]; if (X.length < 2) return;
      const largo = Math.max(...X.map(t => t.textContent.length)), cada = Math.max(1, 2 ** Math.ceil(Math.log2(Math.max(1, X.length * (largo * 7.5 + 8) / (ancho - 60)))));
      X.forEach((t, i) => { const o = i % cada ? "0" : "1"; if (t.style.opacity !== o) t.style.opacity = o; });
    };
    ejes();
    /* el nombre del eje vertical va arriba y derecho, sin girar la cabeza ni tapar la curva */
    const ly = G.querySelector("text.y.axis-label"); if (ly){ ly.removeAttribute("dy"); ly.setAttribute("transform", "translate(-34,-7)"); ly.setAttribute("x", 0); ly.setAttribute("y", 0); ly.setAttribute("text-anchor", "start"); ly.style.textAnchor = "start"; }
    try { if (F.obs) F.obs.disconnect(); F.obs = new MutationObserver(ejes); F.obs.observe(G, {childList: true, subtree: true, characterData: true}); } catch (e) {}
    if (malas.length) N.textContent = `No pude entender: ${malas.join(" · ")}. Las demás están dibujadas.`;
    const pie = $id("lp-fp-pie");
    if (pie) pie.innerHTML = fs.filter(x => !malas.includes(x.t)).map(x => `<span><span class="lp-fp-dot lp-fp-d${x.i}"></span>${esc(x.t)}</span>`).join("") + (F.nota ? `<small>${esc(F.nota)}</small>` : "");
  }
  function ejemplo(i){
    const e = EJ[i]; if (!e) return;
    F.f = [e.f[0] || "", e.f[1] || "", e.f[2] || ""]; F.x0 = String(e.x[0]).replace(".", ","); F.x1 = String(e.x[1]).replace(".", ","); F.ex = e.ex; F.ey = e.ey; F.nota = e.nota; F.ej = i;
    volcar(); graficar();
  }
  async function png(){
    const svg = document.querySelector("#lp-fp-graf svg"); if (!svg) return;
    const w = +svg.getAttribute("width") || svg.clientWidth, h = +svg.getAttribute("height") || svg.clientHeight, k = 3;
    const copia = svg.cloneNode(true);
    copia.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copia.setAttribute("width", w * k); copia.setAttribute("height", h * k); copia.setAttribute("viewBox", `0 0 ${w} ${h}`);
    copia.querySelectorAll(".tip, .top-right-legend").forEach(n => n.remove());
    if (oscuro()) copia.querySelectorAll("path.line").forEach(l => { const i = COL_OSC.findIndex(c => c === (l.getAttribute("stroke") || "").toLowerCase()); if (i > -1) l.setAttribute("stroke", COL[i]); });
    copia.insertAdjacentHTML("afterbegin", `<style>text{fill:#1c2520;font:12px system-ui,sans-serif}.axis path,.axis line{stroke:#55605a;fill:none}.grid .tick line{stroke:#d4dbd7}.line{fill:none;stroke-width:3}</style><rect width="${w}" height="${h}" fill="#fff"/>`);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copia)], {type: "image/svg+xml"}));
    const img = new Image();
    img.onload = async () => {
      const cv = document.createElement("canvas"); cv.width = w * k; cv.height = h * k;
      const ctx = cv.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height); ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      cv.toBlob(b => { if (!b){ aviso("No se pudo armar la imagen en este teléfono."); return; } window.lpGuardar("grafico-funcion.png", b, "Imagen descargada."); }, "image/png");
    };
    img.onerror = () => { URL.revokeObjectURL(url); aviso("No se pudo armar la imagen en este teléfono."); };
    img.src = url;
  }
  function abrir(){
    dialogo(); volcar();
    try { abrirDialogo("lp-fp"); } catch (e) { const d = $id("lp-fp"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    window.lpLib("functionplot").catch(() => {});
    if (F.f.some(Boolean)) graficar(); else ejemplo(0);
  }
  window.lpGraficarFunciones = abrir;
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpfp]"); if (!b) return;
    switch (b.dataset.lpfp){
      case "cerrar": try { cerrarDialogo("lp-fp"); } catch (err) { b.closest("dialog").close(); } return;
      case "graficar": clearTimeout(F.esp); graficar(); return;
      case "mas": F.ver = Math.min(3, F.ver + 1); verFunciones(); $id("lp-fp-f" + (F.ver - 1)).focus(); return;
      case "ej": ejemplo(+b.dataset.lpfpi); return;
      case "pantalla": window.lpPantalla($id("lp-fp-pantalla")); return;
      case "png": png(); return;
    }
  });
  document.addEventListener("fullscreenchange", () => { if ($id("lp-fp-graf") && $id("lp-fp") && $id("lp-fp").open) setTimeout(graficar, 120); });
  let ult = 0;
  window.addEventListener("resize", () => { const d = $id("lp-fp"); if (!d || !d.open || !F.plot) return; clearTimeout(ult); ult = setTimeout(graficar, 200); });

  if (!$id("lp-fp-css")){
    const s = document.createElement("style"); s.id = "lp-fp-css";
    s.textContent = `.lp-fp-ej{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.lp-fp-fs label{display:flex;align-items:center;gap:6px}.lp-fp-fs .f{margin-bottom:6px}
.lp-fp-dot{display:inline-block;width:12px;height:12px;border-radius:50%;flex:none;margin-right:4px;vertical-align:-1px}
.lp-fp-rango{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:4px 0 8px}
.lp-fp-notas{color:var(--warn);font-weight:600}.lp-fp-notas:empty{display:none}
.lp-fp-panel{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface-2);margin-top:2px;padding:6px}.lp-fp-panel+.cur-bar{margin-top:8px}
.lp-fp-d0{background:#1f6b52}.lp-fp-d1{background:#c26000}.lp-fp-d2{background:#2f7fc4}
:root[data-theme=dark] .lp-fp-d0{background:#4fcf9f}:root[data-theme=dark] .lp-fp-d1{background:#f2a65a}:root[data-theme=dark] .lp-fp-d2{background:#6db3f2}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lp-fp-d0{background:#4fcf9f}:root:not([data-theme=light]) .lp-fp-d1{background:#f2a65a}:root:not([data-theme=light]) .lp-fp-d2{background:#6db3f2}}
.lp-fp-panel:fullscreen{touch-action:none;background:var(--surface);border:0;border-radius:0;padding:12px}
.lp-fp-graf{width:100%;overflow:hidden}
.lp-fp-ej .cchip{min-height:36px;background:var(--surface-2);color:var(--ink);border:1px solid var(--line)}.lp-fp-ej .cchip[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.lp-fp-fs{margin-top:12px}.lp-fp-fs .f[hidden]{display:none}.lp-fp-int{margin:8px 0}.lp-fp-int summary{cursor:pointer;min-height:40px;display:flex;align-items:center;font-size:15px}
.lp-fp-graf .function-plot .line,.lp-fp-graf path.line{stroke-width:3}.lp-fp-graf .tick text{font-size:13px}.lp-fp-graf .axis-label,.lp-fp-graf .x.axis-label,.lp-fp-graf .y.axis-label{font-size:14px;font-weight:600}
.lp-fp-graf text{fill:var(--ink)}.lp-fp-graf .axis path,.lp-fp-graf .axis line{stroke:var(--muted)}.lp-fp-graf .grid .tick line{stroke:var(--line)}
.lp-fp-graf .function-plot .tip text{fill:var(--ink)}.lp-fp-graf .tip .inner-tip{fill:var(--ink)}
.lp-fp-pie{display:flex;flex-wrap:wrap;gap:4px 14px;margin:6px 4px 0;font-size:14px;align-items:center}.lp-fp-pie small{flex-basis:100%;color:var(--muted);font-size:13px}
.lp-fp-panel:fullscreen .lp-fp-pie{font-size:20px}`;
    document.head.appendChild(s);
  }

  window.lpAcceso({id: "btn-funciones", nombre: "Graficar funciones", sub: "Rectas, parábolas, MRU y MRUV para proyectar", refs: ["btn-calc", "btn-ruido", "btn-dinam"], junto: "btn-ruido", abrir,
    ruta: {id: "funciones", d: "Dibuja funciones para proyectar: rectas, parábolas, MRU y MRUV.", p: [[/grafic(ar|o de) (una )?funci(on|ones)|funcion lineal|funcion cuadratica|parabola|graficar (mru|mruv|recta)|grafico (posicion|velocidad)|x en funcion de t/, 6]]}});
})();
