/* Lapacho: simulaciones de física (desde la versión 153).
   Suma «Simulaciones de física» en Herramientas, para proyectar en el aula:
   - Caída libre: dos bolas de distinta masa y una pluma caen desde la misma altura, con aire o sin aire.
   - Choques: dos carritos con la masa y la velocidad que se elijan, en un choque elástico o plástico; muestra la
     cantidad de movimiento y la energía cinética antes y después.
   - Plano inclinado: un bloque con el ángulo y el rozamiento que se elijan; dice si se desliza y con qué aceleración.
   Usa matter.js (lib/matter-…, licencia MIT), que se carga al abrir la herramienta y anda sin conexión. Las escalas
   están en metros y segundos, con g = 9,8 m/s²; al lado de lo que mide la simulación se muestra la cuenta de la
   carpeta, para comparar. No guarda nada.
   Desde la versión 219 la escena se dibuja acá y no con el dibujante de matter.js: posiciones anteriores a intervalos
   iguales de tiempo, flechas de velocidad y de fuerzas, y al lado el gráfico de la velocidad en función del tiempo,
   con la recta de la cuenta en línea cortada. Los colores de las fuerzas son los mismos que en las figuras.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof window.lpAcceso === "function" && typeof abrirDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const n2 = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("es-AR", {minimumFractionDigits: d, maximumFractionDigits: d});
  const G = 9.8, DT = 1000 / 60;
  const SIMS = {caida: "Caída libre", choques: "Choques", plano: "Plano inclinado", tiro: "Tiro oblicuo", pendulo: "Péndulo", ondas: "Ondas", circuito: "Circuito", luz: "Luz", flota: "Flotación", equil: "Equilibrio térmico", calent: "Calentar agua", iman: "Imán y bobina", nucleos: "Semidesintegración", orbita: "Órbitas", rusa: "Montaña rusa", foto: "Efecto fotoeléctrico", relat: "Reloj de luz"};
  const SIN_MOTOR = ["tiro", "pendulo", "ondas", "circuito", "luz", "flota", "equil", "calent", "iman", "nucleos", "orbita", "rusa", "foto", "relat"];
  /* trabajo de extracción (eV), de tabla y redondeado */
  const METAL = {cesio: ["Cesio", 2.1], sodio: ["Sodio", 2.3], calcio: ["Calcio", 2.9], cinc: ["Cinc", 4.3]};
  /* montaña rusa: la salida está en x = 0, el valle en 35 m, la loma en 55 m y el final plano desde los 75 m */
  const pista = (h1, h2) => x => x < 35 ? [h1 * (1 - Math.sin(Math.PI * x / 70)), -h1 * Math.PI / 70 * Math.cos(Math.PI * x / 70)] : x < 75 ? [h2 * (1 - Math.cos(Math.PI * (x - 35) / 20)) / 2, h2 * Math.PI / 40 * Math.sin(Math.PI * (x - 35) / 20)] : [0, 0];
  /* color aproximado de cada longitud de onda, para el dibujo */
  const colorLuz = l => l < 380 ? "#c79bff" : l < 430 ? "#a06bff" : l < 490 ? "#4f8dff" : l < 570 ? "#4fdc6b" : l < 590 ? "#ffe14d" : l < 625 ? "#ffa53d" : "#ff5a4a";
  const nombreLuz = l => l < 380 ? "ultravioleta" : l < 430 ? "violeta" : l < 490 ? "azul" : l < 570 ? "verde" : l < 590 ? "amarilla" : l < 625 ? "naranja" : "roja";
  /* períodos de semidesintegración; el tercer dato es la unidad en la que se muestra el tiempo */
  const ISO = {yodo: ["Yodo-131", 8, "días"], tecnecio: ["Tecnecio-99m", 6, "horas"], cesio: ["Cesio-137", 30, "años"], carbono: ["Carbono-14", 5730, "años"], uranio: ["Uranio-238", 4.5, "miles de millones de años"]};
  /* distancia media al Sol (UA) y excentricidad */
  const ASTRO = {mercurio: ["Mercurio", 0.387, 0.206], venus: ["Venus", 0.723, 0.007], marte: ["Marte", 1.524, 0.093], jupiter: ["Júpiter", 5.203, 0.048], encke: ["Cometa Encke", 2.22, 0.85], propio: ["Uno inventado", 2, 0.5]};
  /* calor específico, J/(kg·°C) */
  const CESP = {agua: ["Agua", 4186], aluminio: ["Aluminio", 900], hierro: ["Hierro", 450], cobre: ["Cobre", 385]};
  const AGUA = {ch: 2100, ca: 4186, lf: 334000, lv: 2260000};
  /* imán chico de neodimio (1 A·m²) que pasa por el eje de una bobina corta de 2,5 cm de radio: flujo de un dipolo por una espira */
  const IMAN = {fm: 4 * Math.PI * 1e-7 / 0.05, R: 0.025, L: 0.11, A: 0.06};
  /* índices de refracción y densidades (kg/m³) de tabla, redondeados */
  const MEDIO = {aire: ["Aire", 1], agua: ["Agua", 1.33], vidrio: ["Vidrio", 1.5], diamante: ["Diamante", 2.42]};
  const CUERPO = {corcho: ["Corcho", 240], madera: ["Madera", 600], hielo: ["Hielo", 917], papa: ["Papa", 1080], aluminio: ["Aluminio", 2700], hierro: ["Hierro", 7870]};
  const LIQ = {agua: ["Agua", 1000], salada: ["Agua con mucha sal", 1200], aceite: ["Aceite", 900], alcohol: ["Alcohol", 790]};
  const mil = x => Math.round(x).toLocaleString("es-AR", {useGrouping: "always"}).replace(/\./g, "\u00a0");
  const GR = {tierra: ["Tierra", 9.8], luna: ["Luna", 1.6], marte: ["Marte", 3.7]};
  const S = {W: 560, k: 1, hist: [], marcas: [], sim: "caida", alt: 20, aire: false, ma: 2, mb: 1, va: 3, vb: 0, tipo: "elastico", ang: 30, mu: 0.3, v0: 20, angt: 45, larg: 1, amp: 30, gr: "tierra", ante: null, am: 0.3, fr: 1, ve: 2, con: "serie", vo: 6, r1: 20, r2: 40, cerr: false, m1: "aire", m2: "agua", inc: 45, laser: true, h1: 30, h2: 20, mr: 500, roz: false, met: "sodio", lon: 400, inten: 2, prend: false, vr: 0.8, iso: "yodo", pla: "marte", ua: 2, exc: 0.5, mf: 0.5, tf: 20, cal: "agua", mc: 0.5, tc: 80, mh: 0.5, pot: 2000, t0: -20, mov: "pasa", polo: "norte", vi: 1, nv: 300, cpo: "madera", liq: "agua", vol: 1, lento: false,
    corre: false, pausa: false, t: 0, acc: 0, ult: 0, raf: 0, eng: null, cuerpos: {}, info: {}, umbral: null};

  function oscuro(){ const t = document.documentElement.dataset.theme; return t === "dark" || (t !== "light" && matchMedia("(prefers-color-scheme:dark)").matches); }
  function col(){
    const cs = getComputedStyle($id("lp-sim") || document.documentElement);
    const v = k => (cs.getPropertyValue(k) || "").trim();
    return Object.assign({ink: v("--ink") || "#18211d", muted: v("--muted") || "#5a6761", line: v("--line") || "#d4dbd7", acc: v("--accent") || "#1f6b52", sup: v("--surface") || "#fff"},
      oscuro() ? {azul: "#6db3f2", nar: "#f2a65a", verde: "#4fcf9f", rojo: "#ff8a7a", fondo: v("--surface-2") || "#17201c", dentro: "#10201a", suelo: "#34413b"} : {azul: "#1f6fb5", nar: "#b85c00", verde: "#1f6b52", rojo: "#b3261e", fondo: v("--surface-2") || "#f4f7f5", dentro: "#fff", suelo: "#d9cbb3"});
  }

  /* ---------- la ventana ---------- */
  function dialogo(){
    let d = $id("lp-sim");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib lp-sim-dlg"; d.id = "lp-sim"; d.setAttribute("aria-labelledby", "lp-sim-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-sim-t">Simulaciones de física</h2><button type="button" class="linkbtn" data-lpsim="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <div class="f lp-sim-elige"><label for="lp-sim-cual">Simulación</label><select id="lp-sim-cual">${[["Movimiento y energía", ["caida", "plano", "tiro", "pendulo", "rusa", "choques"]], ["Ondas y luz", ["ondas", "luz"]], ["Fluidos y calor", ["flota", "equil", "calent"]], ["Electricidad y magnetismo", ["circuito", "iman"]], ["Núcleo y Universo", ["nucleos", "orbita"]], ["Física moderna", ["foto", "relat"]]].map(([g, L]) => `<optgroup label="${g}">${L.map(k => `<option value="${k}"${k === S.sim ? " selected" : ""}>${SIMS[k]}</option>`).join("")}</optgroup>`).join("")}</select></div>
        <div class="seg lp-sim-tabs" role="group" aria-label="Simulación">${Object.entries(SIMS).map(([k, t]) => `<button type="button" data-lpsim="sim" data-lpsimk="${k}" aria-pressed="${k === S.sim}">${t}</button>`).join("")}</div>
        <div id="lp-sim-ctrl" class="lp-sim-ctrl"></div>
        <div class="lp-sim-panel" id="lp-sim-pantalla">
          <div class="lp-sim-cvs" id="lp-sim-cvs"><canvas id="lp-sim-cv" role="img" aria-label="Simulación"></canvas><canvas id="lp-sim-gr" role="img" aria-label="Gráfico de la velocidad en función del tiempo"></canvas></div>
          <div class="cur-bar lp-sim-bot">
            <button type="button" class="btn btn-primary" data-lpsim="iniciar">Iniciar</button>
            <button type="button" class="btn" data-lpsim="pausa" disabled>Pausar</button>
            <button type="button" class="btn" data-lpsim="lento" aria-pressed="false">Cámara lenta</button>
            <button type="button" class="btn" data-lpsim="pantalla">Pantalla completa</button>
          </div>
          <p id="lp-sim-marca" class="lp-sim-marca"></p>
          <div id="lp-sim-datos" class="lp-sim-datos"></div>
        </div>
        <p class="hint">Las simulaciones se calculan en este dispositivo. Son aproximadas: al lado de lo que mide la simulación va la cuenta de la carpeta.</p>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", e => {
      const k = e.target.dataset && e.target.dataset.lpsimv; if (!k) return;
      const v = e.target.type === "checkbox" ? e.target.checked : e.target.type === "range" || e.target.type === "number" ? parseFloat(String(e.target.value).replace(",", ".")) : e.target.value;
      if (typeof v === "number" && !isFinite(v)) return;
      S[k] = v;
      const o = $id("lp-sim-o-" + k); if (o) o.textContent = k === "mu" ? n2(v) : String(v).replace(".", ",").replace("-", "\u2212");
      if (k === "pla"){ controles(); const x = $id("lp-sim-pla"); if (x) x.focus(); }
      armar();
    });
    /* en el celular se elige de una lista: las pestañas ocupaban media pantalla */
    $id("lp-sim-cual") && $id("lp-sim-cual").addEventListener("change", e => { const b = d.querySelector(`[data-lpsim="sim"][data-lpsimk="${e.target.value}"]`); if (b) b.click(); });
    d.addEventListener("close", () => { parar(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
    return d;
  }
  function controles(){
    const C = $id("lp-sim-ctrl"); if (!C) return;
    const num = (k, t, min, max, paso) => `<div class="f"><label for="lp-sim-${k}">${t}</label><input id="lp-sim-${k}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${paso}" value="${S[k]}" data-lpsimv="${k}"></div>`;
    const rango = (k, t, min, max, paso, u) => `<div class="f"><label for="lp-sim-${k}">${t}: <b id="lp-sim-o-${k}">${k === "mu" ? n2(S[k]) : String(S[k]).replace(".", ",").replace("-", "\u2212")}</b>${u}</label><input id="lp-sim-${k}" type="range" min="${min}" max="${max}" step="${paso}" value="${S[k]}" data-lpsimv="${k}"></div>`;
    const sel = (k, t, L) => `<div class="f"><label for="lp-sim-${k}">${t}</label><select id="lp-sim-${k}" data-lpsimv="${k}">${L.map(([v, n]) => `<option value="${v}"${S[k] === v ? " selected" : ""}>${n}</option>`).join("")}</select></div>`;
    if (S.sim === "caida") C.innerHTML = `<div class="lp-sim-fila"><div class="f"><label for="lp-sim-alt">Altura</label><select id="lp-sim-alt" data-lpsimv="alt">${[5, 10, 20, 45].map(h => `<option value="${h}"${+S.alt === h ? " selected" : ""}>${h} m</option>`).join("")}</select></div>
      <label class="lp-sim-chk"><input type="checkbox" data-lpsimv="aire"${S.aire ? " checked" : ""}> Con aire</label></div>`;
    else if (S.sim === "choques") C.innerHTML = `<div class="lp-sim-grid">${num("ma", "Masa del carrito A (kg)", 0.5, 10, 0.5)}${num("va", "Velocidad de A (m/s)", -6, 6, 0.5)}${num("mb", "Masa del carrito B (kg)", 0.5, 10, 0.5)}${num("vb", "Velocidad de B (m/s)", -6, 6, 0.5)}</div>
      <div class="seg" role="group" aria-label="Tipo de choque"><button type="button" data-lpsim="tipo" data-lpsimk="elastico" aria-pressed="${S.tipo === "elastico"}">Elástico (rebotan)</button><button type="button" data-lpsim="tipo" data-lpsimk="plastico" aria-pressed="${S.tipo === "plastico"}">Plástico (siguen juntos)</button></div>
      <p class="hint">La velocidad es positiva hacia la derecha y negativa hacia la izquierda.</p>`;
    else if (S.sim === "tiro") C.innerHTML = `<div class="lp-sim-grid">${rango("v0", "Velocidad inicial", 5, 40, 1, " m/s")}${rango("angt", "Ángulo", 15, 85, 1, "°")}</div>`;
    else if (S.sim === "pendulo") C.innerHTML = `<div class="lp-sim-grid">${rango("larg", "Largo del hilo", 0.5, 2.5, 0.25, " m")}${rango("amp", "Ángulo inicial", 5, 60, 1, "°")}</div>
      <div class="lp-sim-fila"><div class="f"><label for="lp-sim-gr-s">Lugar</label><select id="lp-sim-gr-s" data-lpsimv="gr">${Object.entries(GR).map(([k, [n, g]]) => `<option value="${k}"${S.gr === k ? " selected" : ""}>${n} (g = ${n2(g, 1)} m/s²)</option>`).join("")}</select></div></div>`;
    else if (S.sim === "ondas") C.innerHTML = `<div class="lp-sim-grid">${rango("am", "Amplitud", 0.1, 0.5, 0.1, " m")}${rango("fr", "Frecuencia", 0.5, 2, 0.25, " Hz")}</div>
      <div class="lp-sim-fila"><div class="f"><label for="lp-sim-ve">Soga</label><select id="lp-sim-ve" data-lpsimv="ve">${[[1, "Floja"], [2, "Tensa"], [4, "Muy tensa"]].map(([v, n]) => `<option value="${v}"${+S.ve === v ? " selected" : ""}>${n} (la onda va a ${v} m/s)</option>`).join("")}</select></div></div>`;
    else if (S.sim === "circuito") C.innerHTML = `<div class="seg" role="group" aria-label="Conexión de las lámparas"><button type="button" data-lpsim="con" data-lpsimk="serie" aria-pressed="${S.con === "serie"}">En serie</button><button type="button" data-lpsim="con" data-lpsimk="paralelo" aria-pressed="${S.con === "paralelo"}">En paralelo</button></div>
      <div class="lp-sim-grid">${rango("vo", "Tensión de la pila", 1.5, 12, 1.5, " V")}${rango("r1", "Lámpara 1", 10, 100, 10, " Ω")}${rango("r2", "Lámpara 2", 10, 100, 10, " Ω")}</div>`;
    else if (S.sim === "luz") C.innerHTML = `${rango("inc", "Ángulo de incidencia", 0, 85, 1, "°")}<div class="lp-sim-fila">${[["m1", "La luz viene por"], ["m2", "y llega a"]].map(([k, t]) => sel(k, t, Object.entries(MEDIO).map(([v, [n, i]]) => [v, `${n} (n = ${n2(i)})`]))).join("")}</div>`;
    else if (S.sim === "flota") C.innerHTML = `<div class="lp-sim-fila">${sel("cpo", "Cuerpo", Object.entries(CUERPO).map(([v, [n, d]]) => [v, `${n} (${mil(d)} kg/m³)`]))}${sel("liq", "Líquido", Object.entries(LIQ).map(([v, [n, d]]) => [v, `${n} (${mil(d)} kg/m³)`]))}</div>${rango("vol", "Volumen del cuerpo", 0.25, 2, 0.25, " L")}`;
    else if (S.sim === "equil") C.innerHTML = `<div class="lp-sim-grid">${rango("mf", "Agua fría", 0.1, 1, 0.1, " kg")}${rango("tf", "Temperatura del agua fría", 0, 30, 1, " °C")}</div>${sel("cal", "Lo caliente", Object.entries(CESP).map(([v, [n, x]]) => [v, `${n} (c = ${mil(x)} J/(kg·°C))`]))}<div class="lp-sim-grid">${rango("mc", "Masa caliente", 0.1, 1, 0.1, " kg")}${rango("tc", "Temperatura de lo caliente", 40, 100, 1, " °C")}</div>`;
    else if (S.sim === "calent") C.innerHTML = `<div class="lp-sim-grid">${rango("mh", "Masa de agua", 0.25, 1, 0.25, " kg")}${rango("pot", "Potencia del calentador", 1000, 2500, 250, " W")}${rango("t0", "Temperatura inicial", -30, 60, 5, " °C")}</div>`;
    else if (S.sim === "iman") C.innerHTML = `<div class="lp-sim-fila">${sel("mov", "Movimiento del imán", [["pasa", "Pasa por la bobina"], ["vaiven", "Va y viene"], ["quieto", "Quieto adentro"]])}${sel("polo", "Polo de la derecha", [["norte", "Norte"], ["sur", "Sur"]])}</div>
      <div class="lp-sim-grid">${rango("vi", "Rapidez del imán", 0.5, 2, 0.25, " m/s")}${rango("nv", "Vueltas de la bobina", 100, 600, 100, "")}</div>`;
    else if (S.sim === "rusa") C.innerHTML = `<div class="lp-sim-grid">${rango("h1", "Altura de la salida", 10, 40, 1, " m")}${rango("h2", "Altura de la loma", 5, 35, 1, " m")}${rango("mr", "Masa del carro con pasajeros", 300, 900, 100, " kg")}</div><label class="lp-sim-chk"><input type="checkbox" data-lpsimv="roz"${S.roz ? " checked" : ""}> Con rozamiento (μ = 0,15)</label>`;
    else if (S.sim === "foto") C.innerHTML = `${rango("lon", "Longitud de onda de la luz", 200, 700, 10, " nm")}<div class="lp-sim-fila">${sel("met", "Metal de la placa", Object.entries(METAL).map(([v, [n, w]]) => [v, `${n} (hacen falta ${n2(w, 1)} eV)`]))}<div class="f"><label for="lp-sim-inten">Intensidad de la luz</label><select id="lp-sim-inten" data-lpsimv="inten">${[[1, "Poca"], [2, "Media"], [3, "Mucha"]].map(([v, n]) => `<option value="${v}"${+S.inten === v ? " selected" : ""}>${n}</option>`).join("")}</select></div></div>`;
    else if (S.sim === "relat") C.innerHTML = rango("vr", "Velocidad de la nave", 0, 0.95, 0.05, " de la velocidad de la luz");
    else if (S.sim === "nucleos") C.innerHTML = sel("iso", "Sustancia radiactiva", Object.entries(ISO).map(([v, [n, T, u]]) => [v, `${n} (período: ${T >= 1000 ? mil(T) : String(T).replace(".", ",")} ${u})`]));
    else if (S.sim === "orbita") C.innerHTML = `${sel("pla", "Astro que gira alrededor del Sol", Object.entries(ASTRO).map(([v, [n]]) => [v, n]))}${S.pla === "propio" ? `<div class="lp-sim-grid">${rango("ua", "Distancia media al Sol", 0.4, 5, 0.1, " UA")}${rango("exc", "Excentricidad (0 es un círculo)", 0, 0.8, 0.1, "")}</div>` : ""}`;
    else C.innerHTML = `<div class="lp-sim-grid">${rango("ang", "Ángulo", 5, 60, 1, "°")}${rango("mu", "Rozamiento (μ)", 0, 0.8, 0.05, "")}</div>`;
  }

  /* ---------- motor ---------- */
  function parar(){ cancelAnimationFrame(S.raf); S.raf = 0; S.corre = false; S.pausa = false; }
  function limpiar(){
    parar();
    const M = window.Matter;
    if (S.eng && M){ try { M.Events.off(S.eng); M.Composite.clear(S.eng.world, false); M.Engine.clear(S.eng); } catch (e) {} }
    S.eng = null; S.cuerpos = {}; S.info = {}; S.t = 0; S.acc = 0; S.hist = []; S.marcas = [];
  }
  const pared = (x, y, w, h, o) => window.Matter.Bodies.rectangle(x, y, w, h, Object.assign({isStatic: true}, o || {}));

  /* tiro oblicuo: la cuenta de la carpeta, sin aire (desde la versión 220) */
  function enTiro(o, t){ const r = o.ang * Math.PI / 180, vx = o.v * Math.cos(r), v0y = o.v * Math.sin(r); return {x: vx * t, y: Math.max(0, v0y * t - G * t * t / 2), vx, vy: v0y - G * t}; }
  function deTiro(o){ const r = o.ang * Math.PI / 180, T = 2 * o.v * Math.sin(r) / G; return {T, R: o.v * Math.cos(r) * T, H: (o.v * Math.sin(r)) ** 2 / (2 * G)}; }
  function armar(){
    const M = window.Matter; if (!M || !$id("lp-sim-cv")) return;
    limpiar();
    const E = M.Engine.create(); S.eng = E;
    if (S.umbral == null) S.umbral = M.Resolver._restingThresh;
    M.Resolver._restingThresh = S.sim === "choques" ? 0.001 : S.umbral;
    S.W = S.sim === "choques" ? 800 : 560;
    if (S.sim === "caida"){
      const h = +S.alt || 20, piso = 420, esc = 330 / h;
      E.gravity.y = 1; E.gravity.scale = G * esc / 1e6;
      const bola = (x, r, m, aire) => { const b = M.Bodies.circle(x, piso - h * esc - r, r, {restitution: 0.15, friction: 0.5, frictionAir: S.aire ? aire : 0}); M.Body.setMass(b, m); return b; };
      const b1 = bola(190, 13, 1, 0.004), b2 = bola(330, 22, 5, 0.0015);
      const p = M.Bodies.rectangle(470, piso - h * esc - 4, 44, 8, {restitution: 0, friction: 0.8, frictionAir: S.aire ? 0.05 : 0});
      M.Body.setMass(p, 0.005); M.Body.setInertia(p, Infinity);
      M.Composite.add(E.world, [pared(S.W / 2, piso + 15, S.W + 200, 30), b1, b2, p]);
      S.cuerpos = {lista: [{n: "Bola de 1 kg", c: "1 kg", b: b1, r: 13, co: "azul"}, {n: "Bola de 5 kg", c: "5 kg", b: b2, r: 22, co: "nar"}, {n: "Pluma", c: "Pluma", b: p, r: 4, co: "verde"}]};
      S.info = {piso, esc, h, cada: h >= 20 ? 0.5 : 0.25};
    } else if (S.sim === "choques"){
      const esc = 40, y = 300;
      E.gravity.y = 0;
      const ma = Math.max(0.5, Math.min(10, +S.ma || 1)), mb = Math.max(0.5, Math.min(10, +S.mb || 1));
      const e = S.tipo === "elastico" ? 1 : 0;
      const o = {friction: 0, frictionAir: 0, frictionStatic: 0, restitution: e, slop: 0.01};
      const ladoA = 48 + 24 * Math.cbrt(ma), ladoB = 48 + 24 * Math.cbrt(mb);
      const A = M.Bodies.rectangle(4 * esc, y - ladoA / 2, ladoA, ladoA, Object.assign({}, o)), B = M.Bodies.rectangle(14 * esc, y - ladoB / 2, ladoB, ladoB, Object.assign({}, o));
      M.Body.setMass(A, ma); M.Body.setMass(B, mb); M.Body.setInertia(A, Infinity); M.Body.setInertia(B, Infinity);
      M.Composite.add(E.world, [A, B]);
      const vel = v => ({x: (Math.max(-6, Math.min(6, +v || 0))) * esc * DT / 1000, y: 0});
      M.Body.setVelocity(A, vel(S.va)); M.Body.setVelocity(B, vel(S.vb));
      S.cuerpos = {A, B}; S.info = {esc, y, ma, mb, va: Math.max(-6, Math.min(6, +S.va || 0)), vb: Math.max(-6, Math.min(6, +S.vb || 0)), e, chocaron: false, cada: 0.5};
      M.Events.on(E, "collisionStart", () => { if (!S.info.chocaron){ S.info.chocaron = true; S.info.tc = S.t; } });
    } else if (S.sim === "tiro"){
      const o = {v: Math.max(5, Math.min(40, +S.v0 || 20)), ang: Math.max(15, Math.min(85, +S.angt || 45))}, d = deTiro(o), H = S.hecho;
      if (H && (H.v !== o.v || H.ang !== o.ang)) S.ante = H;
      /* la escala depende solo de la velocidad: así, al cambiar el ángulo se comparan los dos tiros */
      S.info = Object.assign({o, piso: 330, x0: 50, esc: 480 / (o.v * o.v / G), fin: false, cada: d.T > 2.4 ? 0.5 : 0.25}, d);
      S.cuerpos = {p: enTiro(o, 0)};
    } else if (S.sim === "pendulo"){
      const L = Math.max(0.5, Math.min(2.5, +S.larg || 1)), a0 = Math.max(5, Math.min(60, +S.amp || 30)) * Math.PI / 180, g = (GR[S.gr] || GR.tierra)[1];
      S.info = {L, a0, g, esc: 104, T: 2 * Math.PI * Math.sqrt(L / g), E: g * L * (1 - Math.cos(a0)), cruces: [], fin: false};
      S.cuerpos = {a: a0, w: 0};
    } else if (S.sim === "ondas"){
      const A = Math.max(0.1, Math.min(0.5, +S.am || 0.3)), f = Math.max(0.5, Math.min(2, +S.fr || 1)), v = +S.ve || 2;
      S.info = {A, f, v, la: v / f, xb: 2, x0: 40, esc: 62, tm: Math.max(8 / v, 2 / v + 3 / f), fin: false};
      S.cuerpos = {y: 0};
    } else if (S.sim === "circuito"){
      const V = Math.max(1.5, Math.min(12, +S.vo || 6)), r1 = Math.max(10, Math.min(100, +S.r1 || 20)), r2 = Math.max(10, Math.min(100, +S.r2 || 40)), se = S.con === "serie";
      const calc = V => { const i1 = se ? V / (r1 + r2) : V / r1, i2 = se ? i1 : V / r2; return {i1, i2, it: se ? i1 : i1 + i2, v1: i1 * r1, v2: i2 * r2}; };
      S.info = {V, r1, r2, se, calc, off: [0, 0, 0], fin: false}; S.cuerpos = calc(S.cerr ? V : 0);
      const m = calc(V); S.hist = S.cerr ? [[0, 0, 0, 0], [V, m.i1, m.i2, m.it]] : [];
    } else if (S.sim === "luz"){
      const i = Math.max(0, Math.min(85, +S.inc || 0)) * Math.PI / 180, n1 = (MEDIO[S.m1] || MEDIO.aire)[1], n2r = (MEDIO[S.m2] || MEDIO.agua)[1], se = n1 / n2r * Math.sin(i), total = se > 1;
      const r = total ? null : Math.asin(se), a = Math.cos(i), b = total ? 0 : Math.cos(r);
      /* parte de la luz que se refleja (ecuaciones de Fresnel, luz sin polarizar) */
      const R = total ? 1 : (((n1 * a - n2r * b) / (n1 * a + n2r * b)) ** 2 + ((n1 * b - n2r * a) / (n1 * b + n2r * a)) ** 2) / 2;
      S.info = {i, n1, nr: n2r, r, total, R, lim: n1 > n2r ? Math.asin(n2r / n1) : null, fin: false};
      const gr = x => x * 180 / Math.PI; S.hist = S.laser && !total ? [[gr(i), gr(r)]] : [];
    } else if (S.sim === "flota"){
      const [cn, d] = CUERPO[S.cpo] || CUERPO.madera, [ln, dl] = LIQ[S.liq] || LIQ.agua, V = Math.max(0.25, Math.min(2, +S.vol || 1)), lado = Math.cbrt(V) * 90, m = d * V / 1000;
      S.info = {cn, ln, d, dl, V, lado, m, P: m * G, y0: 176, piso: 400, fin: false};
      S.cuerpos = {b: 176, v: 0, vs: 0, E: 0, N: 0};
    } else if (S.sim === "equil"){
      const lim = (x, a, b) => Math.max(a, Math.min(b, +x)), [cn, c2] = CESP[S.cal] || CESP.agua, m1 = lim(S.mf, 0.1, 1), m2 = lim(S.mc, 0.1, 1), T1 = lim(S.tf, 0, 30), T2 = lim(S.tc, 40, 100), C1 = m1 * CESP.agua[1], C2 = m2 * c2, Tf = (C1 * T1 + C2 * T2) / (C1 + C2);
      /* entre los dos pasan 17 W por cada grado de diferencia; tau en minutos */
      const tau = C1 * C2 / (C1 + C2) / 17 / 60;
      S.info = {cn, c2, m1, m2, T1, T2, C1, C2, Tf, tau, tm: Math.max(2, tau * 5), fin: false}; S.cuerpos = {a: T1, b: T2}; S.hist = [[0, T1, T2]];
    } else if (S.sim === "calent"){
      const m = Math.max(0.25, Math.min(1, +S.mh || 0.5)), P = Math.max(1000, Math.min(2500, +S.pot || 2000)), T0 = Math.max(-30, Math.min(60, +S.t0 || 0));
      const et = []; if (T0 < 0) et.push({n: "Calentar el hielo", f: "m·c·ΔT", Q: m * AGUA.ch * -T0, a: T0, b: 0, e: "Hielo"});
      if (T0 <= 0) et.push({n: "Derretir el hielo", f: "m·L", Q: m * AGUA.lf, a: 0, b: 0, e: "Hielo y agua"});
      et.push({n: "Calentar el agua", f: "m·c·ΔT", Q: m * AGUA.ca * (100 - Math.max(0, T0)), a: Math.max(0, T0), b: 100, e: "Agua líquida"}, {n: "Evaporar el agua", f: "m·L", Q: m * AGUA.lv, a: 100, b: 100, e: "Agua que hierve y vapor"});
      const Qt = et.reduce((x, y) => x + y.Q, 0), en = Q => { let r = Q; for (let i = 0; i < et.length; i++){ if (r < et[i].Q || i === et.length - 1){ const f = Math.min(1, r / et[i].Q); return {i, f, T: et[i].a + (et[i].b - et[i].a) * f}; } r -= et[i].Q; } };
      S.info = {m, P, T0, et, Qt, en, tm: Qt / P / 60, fin: false}; S.cuerpos = Object.assign({Q: 0}, en(0)); S.hist = [[0, T0]];
    } else if (S.sim === "iman"){
      const v = Math.max(0.5, Math.min(2, +S.vi || 1)), N = Math.max(100, Math.min(600, +S.nv || 300)), s = S.polo === "sur" ? -1 : 1, {fm, R, L, A} = IMAN;
      const pos = t => S.mov === "quieto" ? [0, 0] : S.mov === "vaiven" ? [-A * Math.cos(v / A * t), v * Math.sin(v / A * t)] : [-L + v * t, v];
      const en = t => { const [x, u] = pos(t), z = 1 + (x / R) ** 2; return {x, u, fl: s * fm / z ** 1.5, e: s * N * fm * 3 * x / R ** 2 * u / z ** 2.5}; };
      let top = 0; for (let i = 0; i <= 2000; i++) top = Math.max(top, Math.abs(en(i / 2000 * 0.46).e));
      S.info = {v, N, s, en, top, tm: S.mov === "vaiven" ? 0.8 : 0.46, hi: [0.05, 0.1, 0.15, 0.3, 0.6, 1.1].find(h => h >= top) || 1.2, fin: false}; S.cuerpos = en(0);
    } else if (S.sim === "rusa"){
      const lim = (v, a, b, d) => Math.max(a, Math.min(b, isFinite(+v) ? +v : d)), h1 = lim(S.h1, 10, 40, 30), h2 = lim(S.h2, 5, 35, 20), m = lim(S.mr, 300, 900, 500), mu = S.roz ? 0.15 : 0;
      S.info = {h1, h2, m, mu, f: pista(h1, h2), E: m * G * h1 / 1000, tm: 12, fin: false};
      S.cuerpos = {x: 0, v: 0, d: 0, y: h1, vv: null, vl: null, Ep: S.info.E, Ec: 0, Q: 0}; S.hist = [[0, S.info.E, 0, 0]];
    } else if (S.sim === "foto"){
      const [n, W] = METAL[S.met] || METAL.sodio, l = Math.max(200, Math.min(700, +S.lon || 400)), E = 1239.8 / l, Ec = E - W, f = 2998 / l;
      S.info = {n, W, l, E, Ec: Ec > 0 ? Ec : 0, sale: Ec > 0, f, f0: W / 0.41357, cada: 0, off: 4, fin: false}; S.cuerpos = {}; S.hist = S.prend ? [[f, Math.max(0, Ec)]] : [];
    } else if (S.sim === "relat"){
      const b = Math.max(0, Math.min(0.95, +S.vr || 0)); S.info = {b, g: 1 / Math.sqrt(1 - b * b), tm: 10, fin: false}; S.cuerpos = {t: 0}; S.hist = [[b, S.info.g]];
    } else if (S.sim === "nucleos"){
      const [n, T, u] = ISO[S.iso] || ISO.yodo;
      /* cada núcleo se desintegra al azar, con 1/2 de probabilidad en cada período: nunca sale dos veces igual */
      S.info = {n, T, u, N: 400, r: Array.from({length: 400}, () => -Math.log2(1 - Math.random())), pm: 5, fin: false};
      S.cuerpos = {p: 0, q: 400, tras: []}; S.hist = [[0, 400]];
    } else if (S.sim === "orbita"){
      const [n, a0, e0] = ASTRO[S.pla] || ASTRO.marte, pr = S.pla === "propio", a = pr ? Math.max(0.4, Math.min(5, +S.ua)) : a0, e = pr ? Math.max(0, Math.min(0.8, +S.exc)) : e0, T = Math.sqrt(a ** 3), b = a * Math.sqrt(1 - e * e);
      const en = t => { const M = 2 * Math.PI * t / T; let E = M + e * Math.sin(M); for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); const r = a * (1 - e * Math.cos(E)); return {x: a * (Math.cos(E) - e), y: b * Math.sin(E), r, v: 29.8 * Math.sqrt(2 / r - 1 / a), dx: -a * Math.sin(E), dy: b * Math.cos(E)}; };
      S.info = {n: pr ? "Tu astro" : n, a, e, b, T, en, fin: false}; S.cuerpos = Object.assign({t: 0}, en(0)); S.hist = [[0, S.cuerpos.v]];
    } else {
      const esc = 50, th = Math.max(5, Math.min(60, +S.ang || 30)) * Math.PI / 180, mu = Math.max(0, Math.min(0.8, +S.mu || 0));
      E.gravity.y = 1; E.gravity.scale = G * esc / 1e6;
      const L = 8 * esc, T = 16, pie = {x: 440, y: 434};
      const u = {x: Math.cos(th), y: Math.sin(th)}, nn = {x: Math.sin(th), y: -Math.cos(th)};
      const cx = pie.x - u.x * L / 2 - nn.x * T / 2, cy = pie.y - u.y * L / 2 - nn.y * T / 2;
      const rampa = M.Bodies.rectangle(cx, cy, L, T, {isStatic: true, angle: th, friction: 0, frictionStatic: 0});
      const lado = 56, d = -L / 2 + 30, hh = T / 2 + lado / 2 + 0.5;
      const blk = M.Bodies.rectangle(cx + u.x * d + nn.x * hh, cy + u.y * d + nn.y * hh, lado, lado, {angle: th, friction: 0, frictionStatic: 0, frictionAir: 0, restitution: 0});
      M.Body.setMass(blk, 2); M.Body.setInertia(blk, Infinity);
      const desliza = Math.tan(th) > mu + 1e-9;
      const ini = {x: blk.position.x, y: blk.position.y};
      M.Composite.add(E.world, [rampa, pared(S.W / 2, 445, S.W + 200, 20), blk]);
      S.cuerpos = {blk, rampa}; S.info = {esc, th, mu, u, L, lado, desliza, ini, d, fin: false, pie, cada: 0.5};
      /* el rozamiento se calcula como en la carpeta: F = μ · N, opuesto al movimiento */
      M.Events.on(E, "beforeUpdate", () => {
        if (blk.isStatic) return;
        const s = ((blk.position.x - ini.x) * u.x + (blk.position.y - ini.y) * u.y);
        if (s >= L - 30 - lado / 2 - 4){ S.info.fin = true; S.info.tf = S.t; M.Body.setStatic(blk, true); return; }
        const N = blk.mass * E.gravity.scale * Math.cos(th);
        M.Body.applyForce(blk, blk.position, {x: -u.x * mu * N, y: -u.y * mu * N});
      });
      if (!desliza) M.Body.setStatic(blk, true);
    }
    dibujar(); datos();
    /* el circuito cerrado sigue andando al cambiar una resistencia: se ve el efecto en el momento */
    if ((S.sim === "circuito" && S.cerr) || (S.sim === "foto" && S.prend)){ S.corre = true; S.ult = 0; S.raf = requestAnimationFrame(paso); }
    botones();
  }

  /* ---------- dibujo ---------- */
  function flecha(ctx, x1, y1, x2, y2, color, g){
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
    const a = Math.atan2(y2 - y1, x2 - x1), p = Math.min(L * 0.6, 6 + g * 2.6);
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = g; ctx.lineCap = "butt";
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - p * 0.8 * Math.cos(a), y2 - p * 0.8 * Math.sin(a)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - p * Math.cos(a - 0.42), y2 - p * Math.sin(a - 0.42)); ctx.lineTo(x2 - p * Math.cos(a + 0.42), y2 - p * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill();
  }
  /* prepara un lienzo con ancho lógico w y desde y0 hasta y0 + alto; k agranda la letra cuando se ve chico */
  function lienzo(cv, w, medidas){
    const an = cv.getBoundingClientRect().width || cv.clientWidth || 340, k = Math.max(1, w / an), {y0, alto} = medidas(k), pr = Math.min(2, window.devicePixelRatio || 1), z = an * pr / w;
    const cw = Math.round(w * z), ch = Math.round(alto * z);
    if (cv.width !== cw || cv.height !== ch){ cv.width = cw; cv.height = ch; }
    const asp = `${w} / ${Math.round(alto)}`; if (cv.dataset.asp !== asp){ cv.dataset.asp = asp; cv.style.aspectRatio = asp; }
    const ctx = cv.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cw, ch); ctx.setTransform(z, 0, 0, z, 0, -y0 * z);
    return {ctx, k, y0, alto, fs: (n, b) => `${b ? "600 " : ""}${Math.round(n * k)}px Figtree,system-ui,sans-serif`};
  }
  const vel = (b, eje) => b.velocity[eje] / DT * 1000 / S.info.esc;
  function carro(ctx, x, y, lado, color, sombra){
    ctx.globalAlpha = sombra ? 0.22 : 1; ctx.fillStyle = color;
    const r = 9; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - lado / 2, y - lado / 2, lado, lado - r, 5); else ctx.rect(x - lado / 2, y - lado / 2, lado, lado - r);
    if (sombra){ ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1; return; }
    ctx.fill();
    const c = col(); [-0.28, 0.28].forEach(q => { ctx.beginPath(); ctx.arc(x + q * lado, y + lado / 2 - r, r, 0, 7); ctx.fillStyle = c.ink; ctx.fill(); ctx.beginPath(); ctx.arc(x + q * lado, y + lado / 2 - r, 3, 0, 7); ctx.fillStyle = c.sup; ctx.fill(); });
  }
  function cuerpoCaida(ctx, o, y, color, sombra){
    const x = o.b.position.x; ctx.beginPath();
    if (o.r === 4){ ctx.moveTo(x - 26, y + 3); ctx.quadraticCurveTo(x - 4, y - 15, x + 24, y - 5); ctx.quadraticCurveTo(x + 4, y + 9, x - 16, y + 3); ctx.closePath(); } else ctx.arc(x, y, o.r, 0, 7);
    if (sombra){ ctx.globalAlpha = 0.5; ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1; } else { ctx.fillStyle = color; ctx.fill(); }
  }
  function dibujar(){
    const cv = $id("lp-sim-cv"); if (!cv || !S.eng) return;
    const c = col(), I = S.info, W = S.W;
    const V = lienzo(cv, W, k => S.sim === "choques" ? {y0: I.y - 122 - 66 * k, alto: 134 + 118 * k} : S.sim === "tiro" ? {y0: 62 - 22 * k, alto: 286 + 60 * k} : S.sim === "pendulo" ? {y0: 0, alto: 330 + 28 * k} : S.sim === "ondas" ? {y0: 0, alto: 118 + 62 * (I.A < 0.35 ? 0.8 : 1) + 78 * k} : S.sim === "circuito" ? {y0: 60 - 26 * k, alto: 296 + 26 * k} : S.sim === "luz" ? {y0: 0, alto: 380} : S.sim === "flota" ? {y0: 74, alto: 374} : S.sim === "equil" ? {y0: 0, alto: 262 + 50 * k} : S.sim === "calent" ? {y0: 0, alto: 330 + 20 * k} : S.sim === "rusa" ? {y0: 40 - 20 * k, alto: 236 + 82 * k} : S.sim === "foto" ? {y0: 0, alto: 330} : S.sim === "relat" ? {y0: 0, alto: 262 + 56 * k} : S.sim === "nucleos" ? {y0: 0, alto: 352 + 24 * k} : S.sim === "orbita" ? {y0: 0, alto: 370 + 22 * k} : S.sim === "iman" ? {y0: 14 - 8 * k, alto: 326 + 32 * k} : {y0: 0, alto: 450}), {ctx, k, fs} = V;
    const sg = `${n2(I.cada, I.cada === 0.5 ? 1 : 2)} s`;
    if (S.sim === "caida"){
      const {piso, esc, h} = I, xr = 84;
      ctx.fillStyle = c.suelo; ctx.fillRect(0, piso, W, 30);
      ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xr, piso); ctx.lineTo(xr, piso - h * esc); ctx.stroke();
      ctx.textAlign = "right"; ctx.font = fs(13);
      for (let q = 0; q <= 4; q++){
        const m = q * h / 4, yy = piso - m * esc;
        ctx.strokeStyle = c.line; ctx.lineWidth = 1; if (q){ ctx.beginPath(); ctx.moveTo(xr, yy); ctx.lineTo(W, yy); ctx.stroke(); }
        ctx.fillStyle = c.muted; ctx.fillText(`${n2(m, m % 1 ? (m * 10 % 1 ? 2 : 1) : 0)} m`, xr - 8, yy + (q ? 5 * k : -4));
      }
      const vm = Math.sqrt(2 * G * h);
      S.cuerpos.lista.forEach((o, i) => {
        const cc = c[o.co], x = o.b.position.x, y = o.b.position.y;
        ctx.textAlign = "center"; ctx.fillStyle = cc; ctx.font = fs(15, 1); ctx.fillText(o.c, x, 17 * k);
        S.marcas.forEach(m => { if (m[i] != null) cuerpoCaida(ctx, o, m[i], cc, true); });
        cuerpoCaida(ctx, o, y, cc);
        if (S.t && o.tl == null) flecha(ctx, x + 38, y, x + 38, y + Math.max(0, vel(o.b, "y")) / vm * 110, cc, 4);
      });
    } else if (S.sim === "choques"){
      const {esc, y} = I, {A, B} = S.cuerpos;
      ctx.fillStyle = c.suelo; ctx.fillRect(0, y, W, 8);
      ctx.fillStyle = c.muted; ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.textAlign = "center"; ctx.font = fs(13);
      for (let m = k > 1.8 ? 4 : 2; m <= 18; m += k > 1.8 ? 4 : 2){ ctx.beginPath(); ctx.moveTo(m * esc, y + 8); ctx.lineTo(m * esc, y + 14); ctx.stroke(); ctx.fillText(m + " m", m * esc, y + 14 + 14 * k); }
      [[A, "A", I.ma, c.azul, 0], [B, "B", I.mb, c.nar, 1]].forEach(([b, n, m, cc, i]) => {
        const lado = b.bounds.max.y - b.bounds.min.y, x = b.position.x;
        S.marcas.forEach(q => carro(ctx, q[i], b.position.y, lado, cc, true));
        b.lpLado = lado;
        ctx.textAlign = "left"; ctx.font = fs(14, 1); ctx.fillStyle = cc; ctx.fillText(`${n}: ${n2(m, 1)} kg`, 10 + i * 130 * k, y + 14 + 38 * k);
      });
      [[A, "A", c.azul, 0], [B, "B", c.nar, 1]].forEach(([b, n, cc, i]) => {
        const x = b.position.x, vv = vel(b, "x"), ya = y - 122 - (i ? 30 : 4) * k;
        carro(ctx, x, b.position.y, b.lpLado, cc);
        ctx.fillStyle = c.dentro; ctx.font = fs(18, 1); ctx.textAlign = "center"; ctx.fillText(n, x, b.position.y + 2 * k);
        ctx.fillStyle = cc; ctx.font = fs(14, 1);
        if (Math.abs(vv) < 0.05){ if (x > -20 && x < W + 20) ctx.fillText("quieto", Math.max(34 * k, Math.min(W - 34 * k, x)), ya + 5 * k); }
        else if (x > -40 && x < W + 40){ const d = vv * 22; flecha(ctx, x, ya, x + d, ya, cc, 4); ctx.textAlign = vv > 0 ? "right" : "left"; ctx.fillText(`${n2(Math.abs(vv), 1)} m/s`, Math.max(vv > 0 ? 58 * k : 4, Math.min(W - (vv > 0 ? 4 : 58 * k), x - Math.sign(vv) * 6)), ya + 5 * k); }
      });
    } else if (S.sim === "tiro") dibujarTiro(ctx, c, k, fs);
    else if (S.sim === "pendulo") dibujarPendulo(ctx, c, k, fs);
    else if (S.sim === "ondas") dibujarOnda(ctx, c, k, fs);
    else if (S.sim === "circuito") dibujarCircuito(ctx, c, k, fs);
    else if (S.sim === "luz") dibujarLuz(ctx, c, k, fs);
    else if (S.sim === "flota") dibujarFlota(ctx, c, k, fs);
    else if (S.sim === "equil") dibujarEquil(ctx, c, k, fs);
    else if (S.sim === "calent") dibujarCalent(ctx, c, k, fs);
    else if (S.sim === "iman") dibujarIman(ctx, c, k, fs);
    else if (S.sim === "nucleos") dibujarNucleos(ctx, c, k, fs);
    else if (S.sim === "rusa") dibujarRusa(ctx, c, k, fs);
    else if (S.sim === "foto") dibujarFoto(ctx, c, k, fs);
    else if (S.sim === "relat") dibujarRelat(ctx, c, k, fs);
    else if (S.sim === "orbita") dibujarOrbita(ctx, c, k, fs);
    else {
      const {th, u, desliza, pie, L, lado, mu} = I, {blk} = S.cuerpos, nn = {x: Math.sin(th), y: -Math.cos(th)};
      const p1 = {x: pie.x - u.x * L, y: pie.y - u.y * L};
      ctx.fillStyle = c.suelo; ctx.fillRect(0, 435, W, 15);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(pie.x, pie.y); ctx.lineTo(p1.x, 435); ctx.closePath(); ctx.globalAlpha = 0.6; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = c.muted; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = c.ink; ctx.beginPath(); ctx.arc(pie.x, pie.y, 62, Math.PI, Math.PI + th); ctx.stroke();
      ctx.fillStyle = c.ink; ctx.font = fs(17, 1); ctx.textAlign = "left"; ctx.fillText(`θ = ${Math.round(th * 180 / Math.PI)}°`, Math.min(pie.x + 6, W - 72 * k), pie.y - 12);
      const caja = (x, y, fan) => { ctx.save(); ctx.translate(x, y); ctx.rotate(th); ctx.beginPath(); ctx.rect(-lado / 2, -lado / 2, lado, lado); if (fan){ ctx.globalAlpha = 0.45; ctx.strokeStyle = c.muted; ctx.lineWidth = 2; ctx.stroke(); } else { ctx.fillStyle = c.sup; ctx.fill(); ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.stroke(); } ctx.restore(); };
      S.marcas.forEach(m => caja(m[0], m[1], true));
      const {x, y} = blk.position, P = 108, N = P * Math.cos(th), R = desliza ? mu * N : P * Math.sin(th);
      caja(x, y);
      const F = [["P", 0, P, c.rojo], ["N", nn.x * N, nn.y * N, c.azul]]; if (R > 3) F.push(["Fr", -u.x * R, -u.y * R, c.nar]);
      ctx.font = fs(16, 1); ctx.textAlign = "center";
      F.forEach(([n, dx, dy, cc]) => { flecha(ctx, x, y, x + dx, y + dy, cc, 4); const l = Math.hypot(dx, dy) || 1, e = (n === "P" ? 0 : 13 * k), lat = n === "P" ? 13 * k : 0; ctx.fillStyle = cc; const tl = Math.max(l, n === "Fr" ? lado / 2 + 2 : 0); ctx.fillText(n, Math.max(12 * k, x + dx / l * (tl + e) + lat), Math.max(13 * k, y + dy / l * (tl + e) + (n === "P" ? -4 : 6 * k))); });
      ctx.fillStyle = c.acc; ctx.font = fs(15, 1); ctx.textAlign = "right"; if (!desliza) ctx.fillText("Se queda quieto", W - 8, 20 * k);
    }
    grafico(c);
    const p = $id("lp-sim-marca"), txt = S.sim === "foto" ? "Las ondas cortas son fotones y las bolitas celestes, electrones. Los tamaños no están a escala. La línea cortada del gráfico es la cuenta." : S.sim === "relat" ? "Es una experiencia de pensamiento: la luz va muchísimo más lento que en la realidad para que se pueda ver." : S.sim === "nucleos" ? `Hay 400 núcleos. Naranja: todavía no se desintegró. Círculo vacío: ya se desintegró. La línea cortada es la cuenta.` : S.sim === "orbita" ? "Las distancias están a escala; los tamaños del Sol y de los planetas, no. La línea verde es la órbita de la Tierra." : S.sim === "equil" ? "Cada segundo de la simulación es un minuto." : S.sim === "calent" ? "Cada segundo de la simulación son dos minutos. Se supone que todo el calor va al agua." : S.sim === "iman" ? "Va diez veces más lento que en la realidad. Las flechas verdes son la corriente en la parte de adelante de la bobina." : S.sim === "circuito" ? "Los puntos muestran el sentido convencional de la corriente: cuanto más rápido van, más corriente circula." : S.marcas.length ? `Las siluetas marcan la posición cada ${sg}.` : ""; if (p && p.textContent !== txt) p.textContent = txt;
  }
  function dibujarTiro(ctx, c, k, fs){
    const I = S.info, W = S.W, X = m => I.x0 + m * I.esc, Y = m => I.piso - m * I.esc, p = S.cuerpos.p, rm = I.o.v ** 2 / G;
    const curva = (o, hasta) => { ctx.beginPath(); for (let i = 0; i <= 60; i++){ const q = enTiro(o, hasta * i / 60); if (i) ctx.lineTo(X(q.x), Y(q.y)); else ctx.moveTo(X(q.x), Y(q.y)); } ctx.stroke(); };
    ctx.fillStyle = c.suelo; ctx.fillRect(0, I.piso, W, 10);
    const d = pasoLindo(rm, k > 1.4 ? 4 : 6); ctx.font = fs(13); ctx.textAlign = "center"; ctx.lineWidth = 1.5; ctx.strokeStyle = ctx.fillStyle = c.muted;
    for (let m = 0; m <= rm * 1.02; m += d){ ctx.beginPath(); ctx.moveTo(X(m), I.piso + 10); ctx.lineTo(X(m), I.piso + 16); ctx.stroke(); ctx.fillText(`${n2(m, d < 1 ? 1 : 0)} m`, X(m), I.piso + 16 + 14 * k); }
    ctx.save(); ctx.setLineDash([3, 7]); ctx.lineWidth = 2;
    const A = S.ante; if (A && (A.v !== I.o.v || A.ang !== I.o.ang)){ ctx.save(); ctx.beginPath(); ctx.rect(0, -400, W, I.piso + 400); ctx.clip(); curva(A, deTiro(A).T); ctx.restore(); }
    ctx.restore();
    if (S.t){ ctx.strokeStyle = c.verde; ctx.lineWidth = 2.5; curva(I.o, Math.min(S.t / 1000, I.T)); }
    S.marcas.forEach(m => { ctx.beginPath(); ctx.arc(X(m[0]), Y(m[1]), 7, 0, 7); ctx.fillStyle = c.sup; ctx.fill(); ctx.strokeStyle = c.verde; ctx.lineWidth = 2; ctx.stroke(); });
    if (I.fin){
      ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(I.R / 2), Y(I.H)); ctx.lineTo(X(I.R / 2), I.piso); ctx.stroke(); ctx.restore();
      ctx.fillStyle = c.ink; ctx.font = fs(14, 1); ctx.textAlign = "center"; ctx.fillText(`altura máxima ${n2(I.H, 1)} m`, Math.max(80 * k, Math.min(W - 80 * k, X(I.R / 2))), Y(I.H) - 14);
      ctx.fillText(`alcance ${n2(I.R, 1)} m`, Math.max(58 * k, Math.min(W - 58 * k, X(I.R))), I.piso + 16 + 32 * k);
    }
    const x = X(p.x), y = Y(p.y); ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fillStyle = c.verde; ctx.fill();
    if (!I.fin){
      const z = 90 / I.o.v, ax = p.vx * z, ay = -p.vy * z;
      flecha(ctx, x, y, x + ax, y, c.azul, 4); flecha(ctx, x, y, x, y + ay, c.rojo, 4);
      ctx.font = fs(15, 1); ctx.fillStyle = c.azul; ctx.textAlign = "left"; if (ax > 12) ctx.fillText("vₓ", Math.min(W - 18 * k, x + ax + 4), y + 5 * k);
      ctx.fillStyle = c.rojo; ctx.textAlign = "right"; if (Math.abs(ay) > 14) ctx.fillText("vᵧ", x - 8, y + ay * 0.8 + 5 * k);
    }
  }
  function dibujarPendulo(ctx, c, k, fs){
    const I = S.info, W = S.W, l = I.L * I.esc, ox = W / 2, oy = 36, {a, w} = S.cuerpos, x = ox + l * Math.sin(a), y = oy + l * Math.cos(a), yb = oy + l;
    ctx.fillStyle = c.suelo; ctx.fillRect(ox - 90, oy - 12, 180, 12);
    ctx.save(); ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(ox, oy, l, Math.PI / 2 - I.a0, Math.PI / 2 + I.a0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, yb); ctx.stroke();
    const xh = Math.min(W - 14, ox + l * Math.sin(I.a0) + 40); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(xh + 6, y); ctx.moveTo(ox, yb); ctx.lineTo(xh + 6, yb); ctx.stroke(); ctx.restore();
    const h = I.L * (1 - Math.cos(a));
    if (yb - y > 5){ ctx.strokeStyle = c.azul; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xh, y); ctx.lineTo(xh, yb); ctx.stroke(); }
    ctx.fillStyle = c.azul; ctx.font = fs(14, 1); ctx.textAlign = "right"; ctx.fillText(`h = ${n2(h)} m`, xh + 8, yb + 18 * k);
    ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = c.verde; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill();
    const v = I.L * w, vm = Math.sqrt(2 * I.E), z = v / (vm || 1) * 95;
    if (Math.abs(z) > 8){ flecha(ctx, x, y, x + z * Math.cos(a), y - z * Math.sin(a), c.nar, 4); }
    ctx.fillStyle = c.nar; ctx.font = fs(14, 1); ctx.textAlign = "left"; ctx.fillText(`v = ${n2(Math.abs(v))} m/s`, 10, 22 * k);
  }
  const enOnda = (I, x, t) => t * I.v > x ? I.A * Math.sin(2 * Math.PI * I.f * (t - x / I.v)) : 0;
  function dibujarOnda(ctx, c, k, fs){
    const I = S.info, W = S.W, t = Math.min(S.t / 1000, I.tm), ez = 130, ym = 34 * k + 16 + I.A * ez, X = m => I.x0 + m * I.esc, Y = m => ym - m * ez, frente = Math.min(8, I.v * t);
    ctx.strokeStyle = c.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(I.x0, ym); ctx.lineTo(X(8), ym); ctx.stroke();
    ctx.strokeStyle = c.azul; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.beginPath();
    for (let i = 0; i <= 320; i++){ const x = i / 40, y = Y(enOnda(I, x, t)); if (i) ctx.lineTo(X(x), y); else ctx.moveTo(X(x), y); } ctx.stroke();
    ctx.fillStyle = c.muted; ctx.beginPath(); ctx.arc(X(0), Y(enOnda(I, 0, t)), 7, 0, 7); ctx.fill();
    /* longitud de onda entre las dos últimas crestas que entraron */
    const cr = []; for (let n = 0; ; n++){ const x = I.v * (t - (n + 0.25) / I.f); if (x < 0) break; if (x <= 8) cr.push(x); }
    ctx.textAlign = "center"; ctx.font = fs(15, 1);
    if (cr.length > 1){
      const [b, a] = cr, y = Y(I.A) - 12; ctx.fillStyle = c.rojo; flecha(ctx, X((a + b) / 2), y, X(a), y, c.rojo, 2.5); flecha(ctx, X((a + b) / 2), y, X(b), y, c.rojo, 2.5);
      ctx.fillStyle = c.rojo; ctx.fillText(`λ = ${n2(I.la)} m`, Math.max(50 * k, Math.min(W - 50 * k, X((a + b) / 2))), y - 8);
    }
    const yb = Y(enOnda(I, I.xb, t)), base = Y(-I.A) + 14;
    ctx.save(); ctx.setLineDash([4, 5]); ctx.strokeStyle = c.nar; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(I.xb), Y(I.A)); ctx.lineTo(X(I.xb), Y(-I.A)); ctx.stroke(); ctx.restore();
    ctx.fillStyle = c.nar; ctx.beginPath(); ctx.arc(X(I.xb), yb, 10, 0, 7); ctx.fill();
    ctx.fillStyle = c.muted; ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.font = fs(13);
    for (let m = 0; m <= 8; m += k > 1.4 ? 2 : 1){ ctx.beginPath(); ctx.moveTo(X(m), base); ctx.lineTo(X(m), base + 6); ctx.stroke(); ctx.fillText(m + " m", X(m), base + 6 + 14 * k); }
    ctx.font = fs(14, 1); ctx.fillStyle = c.nar; ctx.textAlign = "left"; ctx.fillText("La cinta solo sube y baja", 10, base + 6 + 34 * k);
    if (frente > 0 && frente < 8) flecha(ctx, X(frente), ym - 26, X(frente) + 44, ym - 26, c.azul, 4);
  }
  function dibujarLuz(ctx, c, k, fs){
    const I = S.info, W = S.W, ox = W / 2, oy = 190, L = 172, tinte = n => { ctx.globalAlpha = Math.min(0.5, (n - 1) * 0.36); ctx.fillStyle = c.azul; }, gr = x => `${n2(x * 180 / Math.PI, 0)}°`;
    tinte(I.n1); ctx.fillRect(0, 0, W, oy); tinte(I.nr); ctx.fillRect(0, oy, W, 200); ctx.globalAlpha = 1;
    ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.stroke();
    ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = c.muted; ctx.beginPath(); ctx.moveTo(ox, 12); ctx.lineTo(ox, I.total && S.laser ? oy + 44 : 368); ctx.stroke(); ctx.restore();
    ctx.font = fs(14, 1); ctx.fillStyle = c.ink; ctx.textAlign = "left"; ctx.fillText((MEDIO[S.m1] || MEDIO.aire)[0], 10, 20 * k); ctx.fillText((MEDIO[S.m2] || MEDIO.agua)[0], 10, 370);
    if (!S.laser) return;
    const s = Math.sin(I.i), o = Math.cos(I.i), rayo = (x1, y1, x2, y2, col, a) => { ctx.globalAlpha = a; flecha(ctx, x1, y1, x2, y2, col, 5); ctx.globalAlpha = 1; };
    const arco = (a, b, R) => { ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, R, Math.min(a, b), Math.max(a, b)); ctx.stroke(); };
    const rot = (ang, abajo, izq, col, R) => { const m = Math.max(ang / 2, 0.13 * k), x = ox + (izq ? -1 : 1) * Math.sin(m) * R, y = oy + (abajo ? 1 : -1) * Math.cos(m) * R; ctx.fillStyle = col; ctx.font = fs(15, 1); ctx.textAlign = "center"; ctx.fillText(gr(ang), x, y + 5 * k); };
    /* el rayo que entra se dibuja en dos partes, para que la punta de la flecha quede a mitad de camino */
    ctx.strokeStyle = c.nar; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ox - s * L, oy - o * L); ctx.lineTo(ox, oy); ctx.stroke(); rayo(ox - s * L, oy - o * L, ox - s * L * 0.42, oy - o * L * 0.42, c.nar, 1);
    rayo(ox, oy, ox + s * L, oy - o * L, c.nar, 0.3 + 0.7 * Math.sqrt(I.R));
    if (!I.total) rayo(ox, oy, ox + Math.sin(I.r) * L, oy + Math.cos(I.r) * L, c.azul, 1);
    if (I.i > 0.03){ arco(-Math.PI / 2 - I.i, -Math.PI / 2, 46); arco(-Math.PI / 2, -Math.PI / 2 + I.i, 46); rot(I.i, false, true, c.nar, 46 + 18 * k); rot(I.i, false, false, c.nar, 46 + 18 * k); if (!I.total){ arco(Math.PI / 2 - I.r, Math.PI / 2, 56); rot(I.r, true, false, c.azul, 56 + 18 * k); } }
    if (I.total){ ctx.fillStyle = c.rojo; ctx.font = fs(16, 1); ctx.textAlign = "center"; ctx.fillText("Reflexión total: la luz no pasa", ox, oy + 80); }
  }
  /* lo que está bajo el nivel; al hundirse, el cuerpo desaloja líquido y el nivel sube */
  const nivel = I => I.y0 - S.cuerpos.vs / 6.4 * 90;
  function dibujarFlota(ctx, c, k, fs){
    const I = S.info, C = S.cuerpos, x1 = 24, x2 = 330, ys = nivel(I), cx = (x1 + x2) / 2 - 20, y = C.b - I.lado / 2;
    ctx.fillStyle = c.azul; ctx.globalAlpha = 0.24; ctx.fillRect(x1, ys, x2 - x1, I.piso - ys); ctx.globalAlpha = 1;
    ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x1, I.y0); ctx.lineTo(x2 + 14, I.y0); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = c.azul; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x1, ys); ctx.lineTo(x2, ys); ctx.stroke();
    ctx.fillStyle = c.suelo; ctx.fillRect(cx - I.lado / 2, y - I.lado / 2, I.lado, I.lado); ctx.fillStyle = c.azul; ctx.globalAlpha = 0.2; const t0 = Math.max(y - I.lado / 2, ys); if (C.b > t0) ctx.fillRect(cx - I.lado / 2, t0, I.lado, C.b - t0); ctx.globalAlpha = 1;
    ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.strokeRect(cx - I.lado / 2, y - I.lado / 2, I.lado, I.lado);
    ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1, 110); ctx.lineTo(x1, I.piso + 2); ctx.lineTo(x2, I.piso + 2); ctx.lineTo(x2, 110); ctx.stroke();
    const z = 92 / Math.max(I.P, I.dl * I.V / 1000 * G), eq = (v, dy, col, n, dx) => { if (v * z < 3) return; flecha(ctx, cx + dx, y, cx + dx, y + dy * v * z, col, 5); ctx.fillStyle = col; ctx.font = fs(16, 1); ctx.textAlign = dx < 0 ? "right" : "left"; ctx.fillText(n, cx + dx + (dx < 0 ? -13 : 13), y + dy * v * z + (dy < 0 ? 12 * k : -2)); };
    eq(I.P, 1, c.rojo, "P", 0); eq(C.E, -1, c.azul, "E", C.N ? -9 : 0); if (C.N) eq(C.N, -1, c.verde, "N", 9);
    ctx.textAlign = "left"; const xt = 350; let yt = 130; const tx = (t, col, b) => { ctx.fillStyle = col; ctx.font = fs(14, b); ctx.fillText(t, xt, yt); yt += 19 * k; };
    tx(I.cn, c.ink, 1); tx(`${mil(I.d)} kg/m³`, c.ink); yt += 12; tx(I.ln === "Agua con mucha sal" ? "Agua salada" : I.ln, c.azul, 1); tx(`${mil(I.dl)} kg/m³`, c.azul); yt += 12;
    if (I.fin) tx(I.d < I.dl ? "Flota" : "Se hunde", c.verde, 1);
  }
  /* de azul (0 °C) a rojo (100 °C) */
  const tono = T => { const f = Math.max(0, Math.min(1, T / 100)); return `rgb(${[[70, 215], [140, 75], [215, 60]].map(([a, b]) => Math.round(a + (b - a) * f)).join(",")})`; };
  function dibujarEquil(ctx, c, k, fs){
    const I = S.info, C = S.cuerpos, t = S.t / 1000, base = 236, alto = 150;
    ctx.fillStyle = c.suelo; ctx.fillRect(24, 56, 512, 196); ctx.fillStyle = c.fondo; ctx.fillRect(40, 72, 480, 164);
    const w = m => 70 + 160 * m, bl = (x, an, T, n, m, sem) => {
      ctx.globalAlpha = 0.34; ctx.fillStyle = tono(T); ctx.fillRect(x, base - alto, an, alto); ctx.globalAlpha = 1; ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.strokeRect(x, base - alto, an, alto);
      /* partículas que vibran más cuanto mayor es la temperatura */
      const q = Math.floor(an / 26), dx = an / q; ctx.fillStyle = tono(T);
      for (let i = 0; i < q; i++) for (let j = 0; j < 3; j++){ const A = 1 + T * 0.065, f = sem + i * 2.1 + j * 3.7; ctx.beginPath(); ctx.arc(x + dx * (i + 0.5) + A * Math.sin(t * 17 + f), base - 20 - j * 24 + A * Math.cos(t * 14.3 + f * 1.7), 5, 0, 7); ctx.fill(); }
      const cx = x + an / 2; ctx.fillStyle = c.ink; ctx.textAlign = "center"; ctx.font = fs(17, 1); ctx.fillText(`${n2(T, 1)} °C`, cx, base - alto + 14 + 14 * k); 
      ctx.font = fs(14, 1); ctx.textAlign = sem ? "left" : "right"; ctx.fillText(`${n2(m, 1)} kg de ${n.toLowerCase()}`, sem ? 288 : 272, 46);
    };
    const a = w(I.m1), b = w(I.m2); bl(280 - a, a, C.a, "Agua", I.m1, 0); bl(280, b, C.b, I.cn, I.m2, 5);
    const d = (C.b - C.a) / 100; if (d > 0.004){ const g = 3 + 11 * d, L = 26 + 60 * d; flecha(ctx, 280 + L / 2, 148, 280 - L / 2, 148, c.rojo, g); }
    ctx.textAlign = "center"; ctx.font = fs(15, 1); ctx.fillStyle = I.fin ? c.verde : c.rojo; ctx.fillText(I.fin ? `Equilibrio: los dos a ${n2(I.Tf, 1)} °C` : "El calor pasa de lo caliente a lo frío", 280, 258 + 20 * k);
    ctx.fillStyle = c.muted; ctx.font = fs(13); ctx.fillText("Caja aislada: el calor no sale", 280, 258 + 40 * k);
  }
  function dibujarCalent(ctx, c, k, fs){
    const I = S.info, C = S.cuerpos, t = S.t / 1000, et = I.et[C.i], x1 = 60, x2 = 330, piso = 262, lleno = 60 + 100 * I.m;
    const evap = et.n.startsWith("Evap") ? C.f : 0, der = et.n.startsWith("Derr") ? C.f : et.n === "Calentar el hielo" ? 0 : 1, hAgua = lleno * (1 - evap), y = piso - hAgua;
    if (der > 0 && hAgua > 1){ ctx.globalAlpha = 0.4; ctx.fillStyle = tono(C.T * 0.6); ctx.fillRect(x1, piso - hAgua * (der < 1 ? 0.25 + 0.75 * der : 1), x2 - x1, hAgua * (der < 1 ? 0.25 + 0.75 * der : 1)); ctx.globalAlpha = 1; }
    if (der < 1){
      const n = 6, q = 1 - der, la = Math.min(74, hAgua * 0.62) * Math.sqrt(q);
      for (let i = 0; i < n; i++){ const cx = x1 + 45 + (i % 3) * 90, cy = piso - la / 2 - 3 - (i > 2 ? (hAgua - la) * (der ? 0.9 : 0.62) : (der ? (hAgua - la) * der * 0.7 : 0)); ctx.save(); ctx.translate(cx, cy); ctx.rotate((i % 2 ? 1 : -1) * 0.1); ctx.fillStyle = c.dentro; ctx.strokeStyle = c.azul; ctx.lineWidth = 2.5; ctx.fillRect(-la / 2, -la / 2, la, la); ctx.strokeRect(-la / 2, -la / 2, la, la); ctx.restore(); }
    }
    if (C.i === I.et.length - 1 && hAgua > 6){
      ctx.strokeStyle = c.azul; ctx.lineWidth = 2; for (let i = 0; i < 14; i++){ const f = (t * 0.9 + i * 0.37) % 1, x = x1 + 16 + (i * 71) % (x2 - x1 - 32); ctx.beginPath(); ctx.arc(x + 4 * Math.sin(t * 6 + i), piso - 6 - f * (hAgua - 8), 2 + 5 * f, 0, 7); ctx.stroke(); }
      ctx.strokeStyle = c.muted; ctx.lineWidth = 4; ctx.lineCap = "round"; for (let i = 0; i < 4; i++){ const f = (t * 0.5 + i * 0.25) % 1, x = x1 + 45 + i * 60, yy = Math.min(y - 14, 84) - f * 40; ctx.globalAlpha = 0.6 * Math.sin(Math.PI * f); ctx.beginPath(); for (let j = 0; j <= 12; j++) ctx.lineTo(x + 7 * Math.sin(j * 0.7 + i), yy + j * 3); ctx.stroke(); } ctx.globalAlpha = 1; ctx.lineCap = "butt";
    }
    ctx.strokeStyle = c.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, 84); ctx.lineTo(x1, piso + 2); ctx.lineTo(x2, piso + 2); ctx.lineTo(x2, 84); ctx.stroke();
    /* calentador */
    ctx.fillStyle = S.corre ? c.rojo : c.muted; ctx.fillRect(x1 + 10, piso + 12, x2 - x1 - 20, 12);
    if (S.corre) for (let i = 0; i < 5; i++) flecha(ctx, x1 + 35 + i * 50, piso + 11, x1 + 35 + i * 50, piso - 14, c.rojo, 3.5);
    ctx.textAlign = "center"; ctx.font = fs(14, 1); ctx.fillStyle = c.rojo; ctx.fillText(`${mil(I.P)} W`, (x1 + x2) / 2, piso + 30 + 16 * k);
    /* termómetro */
    const tx = 420, ya = 60, yb = 232, Y = T => yb - (T + 30) / 140 * (yb - ya);
    ctx.lineWidth = 2.5; ctx.strokeStyle = c.ink; ctx.fillStyle = c.dentro; ctx.beginPath(); ctx.arc(tx, ya, 10, Math.PI, 0); ctx.lineTo(tx + 10, yb); ctx.arc(tx, yb + 14, 18, -0.95, Math.PI + 0.95); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c.rojo; ctx.beginPath(); ctx.arc(tx, yb + 14, 12, 0, 7); ctx.fill(); ctx.fillRect(tx - 4.5, Y(C.T), 9, yb + 8 - Y(C.T));
    ctx.strokeStyle = ctx.fillStyle = c.muted; ctx.lineWidth = 1.5; ctx.font = fs(13); ctx.textAlign = "left"; [0, 50, 100].forEach(T => { ctx.beginPath(); ctx.moveTo(tx + 12, Y(T)); ctx.lineTo(tx + 20, Y(T)); ctx.stroke(); ctx.fillText(T, tx + 25, Y(T) + 4 * k); });
    ctx.textAlign = "center"; ctx.fillStyle = c.ink; ctx.font = fs(17, 1); ctx.fillText(`${n2(C.T, 0).replace("-", "\u2212")} °C`, tx + 10, piso + 30 + 16 * k);
    ctx.textAlign = "left"; ctx.font = fs(15, 1); ctx.fillStyle = c.azul; ctx.fillText(I.fin ? "Todo es vapor" : et.e, 12, 24 * k);
  }
  function dibujarIman(ctx, c, k, fs){
    const I = S.info, C = S.cuerpos, cx = 280, cy = 112, Z = 1800, rx = 13, ry = 62, n = 7, X = i => cx - 48 + i * 16, on = Math.abs(C.e) > 0.02 * I.top && I.top > 0;
    const media = (i, der) => { ctx.beginPath(); ctx.ellipse(X(i), cy, rx, ry, 0, der ? -Math.PI / 2 : Math.PI / 2, der ? Math.PI / 2 : Math.PI * 1.5); ctx.stroke(); };
    ctx.strokeStyle = c.nar; ctx.lineWidth = 3.5; ctx.globalAlpha = 0.45; for (let i = 0; i < n; i++) media(i, false); ctx.globalAlpha = 1;
    const mx = cx + C.x * Z, l = 54, h = 24, nd = I.s > 0;
    [[-1, !nd], [1, nd]].forEach(([d, norte]) => { ctx.fillStyle = norte ? c.rojo : c.azul; ctx.fillRect(d < 0 ? mx - l : mx, cy - h, l, 2 * h); ctx.fillStyle = c.dentro; ctx.font = fs(19, 1); ctx.textAlign = "center"; ctx.fillText(norte ? "N" : "S", mx + d * l * 0.62, cy + 7 * k); });
    ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.strokeRect(mx - l, cy - h, 2 * l, 2 * h);
    ctx.strokeStyle = c.nar; ctx.lineWidth = 3.5; for (let i = 0; i < n; i++) media(i, true);
    /* sentido de la corriente en la parte de adelante; ε > 0 empuja el campo hacia la derecha */
    if (on) [1, 3, 5].forEach(i => { const x = X(i) + rx, d = C.e > 0 ? 1 : -1, g = 3 + 3 * Math.abs(C.e) / I.top; flecha(ctx, x, cy - d * 20, x, cy + d * 20, c.verde, g); });
    if (Math.abs(C.u) > 0.03){ const d = Math.sign(C.u), y = cy - ry - 20; flecha(ctx, mx - d * 26, y, mx + d * 26, y, c.azul, 4); ctx.fillStyle = c.azul; ctx.font = fs(15, 1); ctx.textAlign = "center"; ctx.fillText("v", mx + d * 40, y + 5 * k); }
    if (on){ const pol = C.e > 0 ? ["S", "N"] : ["N", "S"]; ctx.font = fs(17, 1); [[X(0) - rx - 14, pol[0]], [X(n - 1) + rx + 14, pol[1]]].forEach(([x, p]) => { ctx.fillStyle = p === "N" ? c.rojo : c.azul; ctx.textAlign = "center"; ctx.fillText(p, x, cy + ry + 14 * k); }); }
    /* cables y medidor con el cero en el medio */
    const my = 292, r = 74; ctx.strokeStyle = c.nar; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(0), cy + ry); ctx.lineTo(X(0), my - 8); ctx.moveTo(X(n - 1), cy + ry); ctx.lineTo(X(n - 1), my - 8); ctx.stroke();
    ctx.fillStyle = c.dentro; ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, my, r, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 2; for (let i = -4; i <= 4; i++){ const a = i / 4 * 1.15, R2 = r - 8, R1 = r - (i % 4 ? 15 : 21); ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * R1, my - Math.cos(a) * R1); ctx.lineTo(cx + Math.sin(a) * R2, my - Math.cos(a) * R2); ctx.stroke(); }
    const a = Math.max(-1, Math.min(1, C.e / I.hi)) * 1.15; ctx.strokeStyle = c.rojo; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(cx + Math.sin(a) * (r - 20), my - Math.cos(a) * (r - 20)); ctx.stroke(); ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(cx, my, 6, 0, 7); ctx.fill();
    ctx.font = fs(15, 1); ctx.textAlign = "center"; ctx.fillText(`${sg(C.e, 3)} V`, cx, my + 6 + 16 * k);
    ctx.font = fs(14, 1); ctx.fillStyle = c.nar; ctx.textAlign = "left"; ctx.fillText(`${I.N} vueltas`, X(n - 1) + 28, my - 30);
    const fr = Math.abs(C.x) > 0.004 && on ? (C.x * C.u < 0 ? "La bobina lo rechaza" : "La bobina lo atrae") : ""; if (fr){ ctx.fillStyle = c.verde; ctx.textAlign = "center"; ctx.fillText(fr, cx, 324 + 19 * k); }
  }
  function dibujarRusa(ctx, c, k, fs){
    const I = S.info, C = S.cuerpos, z = 5, X = x => 24 + x * z, Y = y => 246 - y * z;
    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), Y(I.h1)); ctx.lineTo(548, Y(I.h1)); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(X(0), 262); for (let x = 0; x <= 104; x++) ctx.lineTo(X(x), Y(I.f(x)[0])); ctx.lineTo(X(104), 262); ctx.closePath(); ctx.fillStyle = c.suelo; ctx.fill();
    ctx.beginPath(); for (let x = 0; x <= 104; x++) ctx[x ? "lineTo" : "moveTo"](X(x), Y(I.f(x)[0])); ctx.strokeStyle = c.ink; ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.stroke();
    ctx.font = fs(13, 1); ctx.fillStyle = c.ink; ctx.textAlign = "right"; ctx.fillText(`altura de salida: ${n2(I.h1, 0)} m`, 548, Y(I.h1) - 7); ctx.textAlign = "center"; ctx.fillText(`${n2(I.h2, 0)} m`, X(55), Math.max(Y(I.h2) + 26 * k, Y(I.h2) + 22));
    const p = I.f(C.x); ctx.save(); ctx.translate(X(C.x), Y(p[0])); ctx.rotate(-Math.atan(p[1]));
    ctx.fillStyle = c.nar; [-9, 5].forEach(q => { ctx.beginPath(); ctx.arc(q, -24, 5, 0, 7); ctx.fill(); });
    ctx.fillStyle = c.azul; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-20, -20, 40, 14, 4); else ctx.rect(-20, -20, 40, 14); ctx.fill();
    ctx.fillStyle = c.ink; [-12, 12].forEach(q => { ctx.beginPath(); ctx.arc(q, -5, 5, 0, 7); ctx.fill(); }); ctx.restore();
    /* la barra entera es la energía de la salida: solo cambia cómo se reparte */
    const yb = 262 + 24 * k, al = 16 * k; let x = 12; ctx.font = fs(13, 1); ctx.textAlign = "left"; ctx.fillStyle = c.ink; ctx.fillText("Cómo se reparte la energía", 12, yb - 7 * k);
    [[C.Ep, c.azul], [C.Ec, c.nar], [C.Q, c.rojo]].forEach(([e, co]) => { const w = 536 * e / I.E; ctx.fillStyle = co; ctx.fillRect(x, yb, w, al); x += w; });
    let xl = 12; [["potencial", c.azul], ["cinética", c.nar]].concat(I.mu ? [["calor", c.rojo]] : []).forEach(([t, co]) => { ctx.fillStyle = co; ctx.fillText(t, xl, yb + al + 15 * k); xl += ctx.measureText(t).width + 18 * k; });
  }
  function dibujarFoto(ctx, c, k, fs){
    const I = S.info, t = S.t / 1000 + I.off, lx = 470, ly = 46, px = 92, vf = 270, N = [2, 5, 11][+S.inten - 1] || 5, co = colorLuz(I.l), claro = "#e8f0ec";
    /* fondo oscuro en los dos temas, para que se vean los colores de la luz */
    ctx.fillStyle = "#13201b"; ctx.fillRect(0, 0, S.W, 330);
    ctx.fillStyle = "#9aa9a2"; ctx.fillRect(px - 18, 84, 18, 222); ctx.fillStyle = "#5d6b65"; ctx.fillRect(px - 26, 84, 8, 222);
    ctx.font = fs(14, 1); ctx.fillStyle = claro; ctx.textAlign = "left"; ctx.fillText(I.n, 10, 74);
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(-0.38); ctx.fillStyle = "#5d6b65"; ctx.fillRect(0, -20, 62, 40); ctx.fillStyle = S.prend ? co : "#34413b"; ctx.fillRect(-10, -24, 12, 48); ctx.restore();
    if (S.prend){
      const desde = Math.max(0, Math.floor((t - 12) * N));
      for (let i = desde; i / N <= t; i++){
        const yh = 104 + (i * 73 % 184), dx = px - lx, dy = yh - ly, L = Math.hypot(dx, dy), d = (t - i / N) * vf;
        if (d < L){
          const a = Math.atan2(dy, dx); ctx.save(); ctx.translate(lx + dx * d / L, ly + dy * d / L); ctx.rotate(a); ctx.strokeStyle = co; ctx.lineWidth = 2.5; ctx.beginPath();
          for (let u = -22; u <= 0; u++){ const w = 7 * Math.sin(Math.PI * (u + 22) / 22) * Math.sin(u * 2 * Math.PI * 55 / I.l); if (u > -22) ctx.lineTo(u, w); else ctx.moveTo(u, w); } ctx.stroke(); ctx.restore();
        } else if (I.sale){
          const e = px + 8 + (d - L) / vf * (30 + 110 * Math.sqrt(I.Ec)); if (e < S.W + 8){ ctx.fillStyle = "#6db3f2"; ctx.beginPath(); ctx.arc(e, yh, 7, 0, 7); ctx.fill(); ctx.strokeStyle = "#0b1512"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(e - 3.5, yh); ctx.lineTo(e + 3.5, yh); ctx.stroke(); }
        } else if (d - L < 40){ ctx.globalAlpha = 1 - (d - L) / 40; ctx.strokeStyle = co; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, yh, 4 + (d - L) / 4, -1.5, 1.5); ctx.stroke(); ctx.globalAlpha = 1; }
      }
    }
    ctx.textAlign = "left"; ctx.fillStyle = claro; ctx.fillText(`Luz ${nombreLuz(I.l)}`, 10, 22 * k); 
    if (S.prend){ ctx.textAlign = "right"; ctx.fillStyle = I.sale ? "#6db3f2" : "#ffb3a8"; ctx.fillText(I.sale ? "Salen electrones" : "No sale ningún electrón", 550, 320); }
  }
  function dibujarRelat(ctx, c, k, fs){
    const I = S.info, t = S.cuerpos.t, H = 100, C = 50, y1 = 14 + 22 * k, y2 = y1 + H + 34 + 26 * k, tri = f => { const m = f % 2; return m < 1 ? m : 2 - m; };
    const reloj = (x, y, f, co, camino) => {
      if (camino.length > 1){ ctx.globalAlpha = 0.55; ctx.strokeStyle = co; ctx.lineWidth = 2.5; ctx.beginPath(); camino.forEach(([a, b], i) => ctx[i ? "lineTo" : "moveTo"](a, y + H - b * H)); ctx.stroke(); ctx.globalAlpha = 1; }
      ctx.fillStyle = c.ink; ctx.fillRect(x - 24, y - 8, 48, 8); ctx.fillRect(x - 24, y + H, 48, 8); ctx.fillStyle = co; ctx.beginPath(); ctx.arc(x, y + H - tri(f) * H, 8, 0, 7); ctx.fill();
    };
    const traza = (f, x0, v) => { const L = []; for (let i = 0; i < f; i++) L.push([x0 + v * i, tri(i)]); L.push([x0 + v * f, tri(f)]); return L; };
    const fq = t * C / H, fm = fq / I.g, x0 = 42, xm = x0 + I.b * C * t, g = f => { const n = Math.floor(f + 1e-6); return `${n} ${n === 1 ? "golpe" : "golpes"}`; };
    ctx.textAlign = "left"; ctx.font = fs(14, 1); ctx.fillStyle = c.nar; ctx.fillText(`Reloj quieto: ${g(fq)}`, 12, y1 - 14); ctx.fillStyle = c.azul; ctx.fillText(`Reloj de la nave, visto desde afuera: ${g(fm)}`, 12, y2 - 26);
    reloj(x0, y1, fq, c.nar, traza(fq, x0, 0));
    ctx.fillStyle = c.azul; ctx.globalAlpha = 0.13; ctx.beginPath(); ctx.moveTo(xm - 34, y2 - 16); ctx.lineTo(xm + 28, y2 - 16); ctx.quadraticCurveTo(xm + 62, y2 + H / 2, xm + 28, y2 + H + 16); ctx.lineTo(xm - 34, y2 + H + 16); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = c.azul; ctx.lineWidth = 2; ctx.stroke();
    reloj(xm, y2, fm, c.azul, traza(fm, x0, I.b * H * I.g));
  }
  function dibujarNucleos(ctx, c, k, fs){
    const I = S.info, p = S.cuerpos.p, y0 = 8 + 24 * k;
    ctx.font = fs(15, 1); ctx.textAlign = "left"; ctx.fillStyle = c.nar; ctx.fillText(`Quedan ${S.cuerpos.q} de 400`, 14, 18 * k);
    ctx.textAlign = "right"; ctx.fillStyle = c.ink; ctx.fillText(`${n2(p, 1)} ${Math.abs(p - 1) < 0.05 ? "período" : "períodos"}`, 546, 18 * k);
    I.r.forEach((r, i) => {
      const x = 25 + (i % 25) * 21.25, y = y0 + 12 + Math.floor(i / 25) * 21, d = p - r;
      ctx.beginPath();
      if (d < 0){ ctx.arc(x, y, 7.5, 0, 7); ctx.fillStyle = c.nar; ctx.fill(); }
      else { ctx.arc(x, y, 5.5, 0, 7); ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.stroke(); if (d < 0.16 && p > 0){ ctx.globalAlpha = 1 - d / 0.16; ctx.strokeStyle = c.rojo; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 7 + d * 70, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; } }
    });
  }
  function dibujarOrbita(ctx, c, k, fs){
    const I = S.info, C = S.cuerpos, x1 = Math.min(-I.a * (1 + I.e), -1), x2 = Math.max(I.a * (1 - I.e), 1), al = 2 * Math.max(I.b, 1), z = Math.min(480 / (x2 - x1), 300 / al), ox = 280 - (x1 + x2) / 2 * z, oy = 185, X = x => ox + x * z, Y = y => oy - y * z;
    /* áreas barridas en doce partes iguales de tiempo: todas miden lo mismo (segunda ley de Kepler) */
    const hasta = Math.min(C.t, I.T), pt = I.T / 12;
    for (let i = 0; i < 12 && i * pt < hasta; i++){ const a = i * pt, b = Math.min(hasta, a + pt), n = Math.max(2, Math.ceil(24 * (b - a) / pt)); ctx.globalAlpha = i % 2 ? 0.16 : 0.36; ctx.fillStyle = c.azul; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); for (let j = 0; j <= n; j++){ const q = I.en(a + (b - a) * j / n); ctx.lineTo(X(q.x), Y(q.y)); } ctx.closePath(); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.lineWidth = 2; ctx.strokeStyle = c.azul; ctx.beginPath(); ctx.ellipse(X(-I.a * I.e), oy, I.a * z, I.b * z, 0, 0, 7); ctx.stroke();
    ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = c.verde; ctx.beginPath(); ctx.arc(ox, oy, z, 0, 7); ctx.stroke(); ctx.restore();
    ctx.fillStyle = c.nar; ctx.beginPath(); ctx.arc(ox, oy, Math.min(13, z * 0.3), 0, 7); ctx.fill();
    const ta = 2 * Math.PI * C.t, tx = X(Math.cos(ta)), ty = Y(Math.sin(ta)); ctx.fillStyle = c.verde; ctx.beginPath(); ctx.arc(tx, ty, 7, 0, 7); ctx.fill();
    const px = X(C.x), py = Y(C.y), m = Math.hypot(C.dx, C.dy) || 1, L = 14 + C.v * 1.1; flecha(ctx, px, py, px + C.dx / m * L, py - C.dy / m * L, c.rojo, 4);
    ctx.fillStyle = c.azul; ctx.strokeStyle = c.sup; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 10, 0, 7); ctx.fill(); ctx.stroke();
    ctx.font = fs(14, 1); ctx.textAlign = "left"; const yl = 372 + 12 * k; let xl = 10; [[c.nar, "Sol"], [c.verde, "Tierra"], [c.azul, I.n], [c.rojo, "velocidad"]].forEach(([co, t]) => { ctx.fillStyle = co; ctx.beginPath(); ctx.arc(xl + 5 * k, yl - 5 * k, 4.5 * k, 0, 7); ctx.fill(); ctx.fillText(t, xl + 13 * k, yl); xl += 13 * k + ctx.measureText(t).width + 12 * k; });
  }
  const tie = x => x >= 1000 ? mil(x) : n2(x, x % 1 ? 1 : 0);
  const sg = (x, d) => n2(Math.abs(x) < 0.5 / 10 ** d ? 0 : x, d).replace("-", "\u2212");
  const CAMINOS = {serie: [[[70, 330], [70, 80], [490, 80], [490, 330], [70, 330]]], paralelo: [[[330, 330], [70, 330], [70, 80], [330, 80]], [[330, 80], [330, 330]], [[330, 80], [490, 80], [490, 330], [330, 330]]]};
  function dibujarCircuito(ctx, c, k, fs){
    const I = S.info, C = S.cuerpos, cam = CAMINOS[I.se ? "serie" : "paralelo"], cor = I.se ? [C.it] : [C.it, C.i1, C.i2];
    ctx.strokeStyle = c.ink; ctx.lineWidth = 4; ctx.lineJoin = "round";
    cam.forEach(P => { ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); });
    if (S.cerr) cam.forEach((P, j) => {
      let d = I.off[j] % 40, a = 0; ctx.fillStyle = c.rojo;
      for (let i = 1; i < P.length; i++){ const [x1, y1] = P[i - 1], [x2, y2] = P[i], L = Math.hypot(x2 - x1, y2 - y1); while (d <= a + L){ const f = (d - a) / L; ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 5, 0, 7); ctx.fill(); d += 40; } a += L; }
    });
    const fondo = c.fondo;
    ctx.fillStyle = fondo; ctx.fillRect(40, 192, 60, 26);
    ctx.strokeStyle = c.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(44, 192); ctx.lineTo(96, 192); ctx.stroke(); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(55, 216); ctx.lineTo(85, 216); ctx.stroke();
    ctx.fillStyle = c.ink; ctx.font = fs(17, 1); ctx.textAlign = "center"; ctx.fillText("+", 28, 190); ctx.fillText("−", 28, 216 + 12 * k); ctx.textAlign = "left"; ctx.font = fs(15, 1); ctx.fillText(`${n2(I.V, 1)} V`, 104, 204 + 6 * k);
    if (!S.cerr){ ctx.fillStyle = fondo; ctx.fillRect(130, 72, 64, 16); }
    ctx.fillStyle = c.ink; [130, 194].forEach(x => { ctx.beginPath(); ctx.arc(x, 80, 7, 0, 7); ctx.fill(); });
    ctx.strokeStyle = c.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(130, 80); if (S.cerr) ctx.lineTo(194, 80); else ctx.lineTo(186, 46); ctx.stroke();
    const luz = (x, y, n, r, i, lx, ly, al) => {
      const b = Math.min(1, Math.sqrt(i * i * r / 5)), R = 27;
      if (b > 0.02){ const g = ctx.createRadialGradient(x, y, R * 0.6, x, y, R + 12 + 44 * b); g.addColorStop(0, `rgba(255,190,40,${(0.25 + 0.6 * b).toFixed(2)})`); g.addColorStop(1, "rgba(255,190,40,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R + 12 + 44 * b, 0, 7); ctx.fill(); }
      ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fillStyle = fondo; ctx.fill(); if (b > 0.02){ ctx.globalAlpha = 0.25 + 0.75 * b; ctx.fillStyle = "#ffd84d"; ctx.fill(); ctx.globalAlpha = 1; }
      ctx.strokeStyle = c.ink; ctx.lineWidth = 3; ctx.stroke(); const q = R * 0.7; ctx.beginPath(); ctx.moveTo(x - q, y - q); ctx.lineTo(x + q, y + q); ctx.moveTo(x + q, y - q); ctx.lineTo(x - q, y + q); ctx.stroke();
      ctx.textAlign = al; ctx.fillStyle = n === 1 ? c.azul : c.nar; ctx.font = fs(14, 1); ctx.fillText(`${r} Ω`, lx, ly); ctx.fillText(`${n2(i)} A`, lx, ly + 18 * k);
    };
    if (I.se) luz(330, 80, 1, I.r1, C.i1, 330, 112 + 16 * k, "center"); else luz(330, 205, 1, I.r1, C.i1, 292, 198, "right");
    luz(490, 205, 2, I.r2, C.i2, 452, 198, "right");
  }
  /* velocidad en función del tiempo: lo que mide la simulación (línea llena) y la cuenta (línea cortada) */
  const pasoLindo = (r, n) => { const b = r / n, p = 10 ** Math.floor(Math.log10(b)), m = b / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
  function grafico(c){
    const cv = $id("lp-sim-gr"); if (!cv) return;
    const ancho = S.sim === "choques" ? 800 : 400, I = S.info, t = S.t / 1000;
    let ser = [], teo = null, tm = 1, lo = 0, hi = 1, tit = "Velocidad (m/s)", ejx = "Tiempo (s)";
    if (S.sim === "caida"){
      const tt = Math.sqrt(2 * I.h / G); tm = Math.max(tt * 1.12, Math.min(t, 15)); hi = G * tt * 1.08; teo = {f: x => G * x, t: tt, n: "v = g·t"};
      ser = [[2, "nar", "5 kg", 9], [1, "azul", "1 kg", 5], [3, "verde", "pluma", 2]];
    } else if (S.sim === "choques"){
      const {ma, mb, va, vb, e} = I, vc = (ma * va + mb * vb) / (ma + mb), fa = vc + e * mb * (vb - va) / (ma + mb), fb = vc + e * ma * (va - vb) / (ma + mb), L = va > vb ? [va, vb, fa, fb, 0] : [va, vb, 0];
      lo = Math.min(...L); hi = Math.max(...L); const m = (hi - lo || 1) * 0.12; hi += m; if (lo < 0) lo -= m; tm = Math.max(4, Math.min(t, 15));
      ser = [[1, "azul", "A", 6], [2, "nar", "B", 3]];
    } else if (S.sim === "tiro"){
      const q = enTiro(I.o, 0); tm = I.T * 1.12; lo = -q.vy * 1.1; hi = Math.max(q.vx, q.vy) * 1.12;
      ser = [[1, "azul", "vₓ", 4], [2, "rojo", "vᵧ", 4]];
    } else if (S.sim === "pendulo"){
      tit = "Energía por kg de masa (J)"; tm = I.T * 2.3; hi = I.E * 1.25; teo = {f: () => I.E, t: tm, n: "Ep + Ec"};
      ser = [[1, "azul", "Ep", 4], [2, "nar", "Ec", 4]];
    } else if (S.sim === "ondas"){
      tit = "Altura de la cinta (m)"; tm = I.tm * 1.03; hi = I.A * 1.35; lo = -hi; ser = [[1, "nar", "", 4]];
    } else if (S.sim === "circuito"){
      const m = I.calc(12); tit = "Corriente (A)"; ejx = "Tensión de la pila (V)"; tm = 12.6; hi = m.it * 1.12; teo = {f: v => I.calc(v).it, t: 12, n: ""};
      ser = I.se ? [[3, "verde", "las dos", 4]] : [[3, "verde", "total", 4], [1, "azul", "1", 4], [2, "nar", "2", 4]];
    } else if (S.sim === "luz"){
      tit = "Ángulo de refracción (°)"; ejx = "Ángulo de incidencia (°)"; tm = 92; hi = 95; const lim = I.lim ? I.lim * 180 / Math.PI : 90;
      teo = {f: x => Math.asin(Math.min(1, I.n1 / I.nr * Math.sin(Math.min(x, lim) * Math.PI / 180))) * 180 / Math.PI, t: lim, n: I.lim ? `ángulo límite: ${n2(lim, 0)}°` : "", al: true}; ser = [[1, "azul", I.r == null ? "" : `${n2(I.r * 180 / Math.PI, 0)}°`, 4]];
    } else if (S.sim === "rusa"){
      tit = "Energía (kJ)"; tm = Math.max(I.tm, t * 1.38); hi = I.E * 1.22; teo = {f: () => I.E, t: tm, n: "total"}; ser = [[1, "azul", "Ep", 4], [2, "nar", "Ec", 4]].concat(I.mu ? [[3, "rojo", "calor", 4]] : []);
    } else if (S.sim === "foto"){
      tit = "Energía de los electrones (eV)"; ejx = "Frecuencia de la luz (10¹⁴ Hz)"; tm = 15.5; hi = 4.5; teo = {f: x => Math.max(0, 0.41357 * x - I.W), t: 15.4, n: ""}; ser = [[1, "azul", I.sale ? `${n2(I.Ec, 1)} eV` : "", 4]];
    } else if (S.sim === "relat"){
      tit = "Cuánto se estira el tiempo (γ)"; ejx = "Velocidad (fracción de c)"; tm = 1; hi = 3.6; teo = {f: x => 1 / Math.sqrt(1 - x * x), t: 0.96, n: ""}; ser = [[1, "azul", `γ = ${n2(I.g)}`, 4]];
    } else if (S.sim === "nucleos"){
      tit = "Núcleos sin desintegrar"; ejx = `Tiempo (${I.u})`; tm = I.T * I.pm * 1.03; hi = 430; teo = {f: x => I.N * 2 ** (-x / I.T), t: I.T * I.pm, n: ""}; ser = [[1, "nar", String(S.cuerpos.q), 4]];
    } else if (S.sim === "orbita"){
      const vp = I.en(0).v; tit = "Velocidad (km/s)"; ejx = "Tiempo (años)"; tm = I.T * 1.03; hi = Math.max(vp, 30) * 1.15; teo = {f: () => 29.8, t: I.T, n: "Tierra"}; ser = [[1, "azul", "", 4]];
    } else if (S.sim === "equil"){
      tit = "Temperatura (°C)"; ejx = "Tiempo (min)"; tm = I.tm * 1.05; hi = I.T2 * 1.12; if (S.t) teo = {f: () => I.Tf, t: I.tm, n: ""}; ser = I.fin ? [[2, "rojo", `${n2(I.Tf, 1)} °C`, 4], [1, "azul", "", 4]] : [[1, "azul", "frío", 4], [2, "rojo", "caliente", 4]];
    } else if (S.sim === "calent"){
      tit = "Temperatura (°C)"; ejx = "Tiempo (min)"; tm = I.tm * 1.03; lo = I.T0 < 0 ? I.T0 - 6 : 0; hi = 116; ser = [[1, "rojo", "", 4]];
    } else if (S.sim === "iman"){
      tit = "Tensión inducida (V)"; tm = I.tm * 1.04; hi = I.hi * 1.08; lo = -hi; ser = [[1, "verde", "", 4]];
    } else if (S.sim === "flota"){
      tit = "Fuerza (N)"; tm = Math.max(3, Math.min(t, 15)); hi = Math.max(I.P, Math.min(I.dl * I.V / 1000 * G, I.P * 4)) * 1.18; ser = I.fin && I.d < I.dl ? [[1, "rojo", "", 4], [2, "azul", "E = P", 4]] : [[1, "rojo", "P", 4], [2, "azul", "E", 4]];
    } else {
      const a = Math.max(0, G * (Math.sin(I.th) - I.mu * Math.cos(I.th))), s = (I.L - 34 - I.lado / 2) / I.esc, tf = a > 0.02 ? Math.min(15, Math.sqrt(2 * s / a)) : 4;
      tm = tf * 1.12; hi = Math.max(1, a * tf * 1.1); teo = {f: x => a * x, t: tf, n: I.desliza ? "v = a·t" : "v = 0"};
      ser = [[1, "azul", "bloque", 4]];
    }
    const {ctx, k, alto, fs} = lienzo(cv, ancho, k => ({y0: 0, alto: S.sim === "choques" ? 110 + 85 * k : 322}));
    const x0 = 34 * k + 6, x1 = ancho - 12, y1 = 30 * k, y2 = alto - 38 * k, X = q => x0 + q / tm * (x1 - x0), Y = q => y2 - (q - lo) / (hi - lo) * (y2 - y1);
    const px = S.sim === "luz" ? 15 : S.sim === "nucleos" ? I.T : pasoLindo(tm, 6.5), py = S.sim === "luz" ? 15 : pasoLindo(hi - lo, 5), dec = p => p >= 1 ? 0 : p >= 0.1 ? 1 : p >= 0.01 ? 2 : 3;
    ctx.lineWidth = 1; ctx.strokeStyle = c.line; ctx.fillStyle = c.muted; ctx.font = fs(12);
    ctx.textAlign = "right"; for (let q = Math.ceil(lo / py - 1e-9) * py; q <= hi + 1e-9; q += py){ ctx.beginPath(); ctx.moveTo(x0, Y(q)); ctx.lineTo(x1, Y(q)); ctx.stroke(); ctx.fillText(n2(q, dec(py)).replace(/^-/, "\u2212").replace(/^\u2212(0(,0+)?)$/, "$1"), x0 - 5, Y(q) + 4 * k); }
    ctx.textAlign = "center"; for (let q = 0; q <= tm + 1e-9; q += px){ ctx.beginPath(); ctx.moveTo(X(q), y1); ctx.lineTo(X(q), y2); ctx.stroke(); { const tx = q >= 1000 ? mil(q) : n2(q, dec(px) || (px % 1 ? 1 : 0)); ctx.fillText(tx, Math.min(X(q), ancho - 2 - ctx.measureText(tx).width / 2), y2 + 15 * k); } }
    ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0, y1 - 6); ctx.lineTo(x0, y2); ctx.moveTo(x0, Y(0)); ctx.lineTo(x1, Y(0)); ctx.stroke();
    ctx.fillStyle = c.ink; ctx.font = fs(13, 1); ctx.textAlign = "left"; ctx.fillText(tit, 4, 15 * k); ctx.textAlign = "right"; ctx.fillText(ejx, x1, alto - 6 * k);
    if (teo){
      ctx.strokeStyle = c.muted; ctx.lineWidth = 2; ctx.setLineDash([7, 6]); ctx.beginPath(); for (let i = 0; i <= 60; i++){ const v = teo.t * i / 60; if (i) ctx.lineTo(X(v), Y(teo.f(v))); else ctx.moveTo(X(v), Y(teo.f(v))); } ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = c.muted; ctx.font = fs(13); ctx.textAlign = "right"; if (teo.al) ctx.fillText(teo.n, x1, y2 - 10); else ctx.fillText(teo.n, X(teo.t * 0.74) - 8, Y(teo.f(teo.t * 0.74)) - 4 * k);
    }
    const fin = [];
    ser.forEach(([i, cc, n, g]) => {
      let u = null; ctx.strokeStyle = c[cc]; ctx.lineWidth = g; ctx.lineJoin = "round"; ctx.beginPath();
      S.hist.forEach(p => { if (p[i] == null || p[0] > tm) return; if (u) ctx.lineTo(X(p[0]), Y(p[i])); else ctx.moveTo(X(p[0]), Y(p[i])); u = p; });
      if (!u) return; ctx.stroke(); fin.push({x: X(u[0]), y: Y(u[i]), n, cc});
    });
    /* el nombre va en la punta de cada línea; si dos quedan juntas, se corren */
    fin.sort((a, b) => a.y - b.y); let ant = -99;
    ctx.font = fs(13, 1); fin.forEach(f => { ctx.fillStyle = c[f.cc]; ctx.beginPath(); ctx.arc(f.x, f.y, 4 * Math.min(k, 1.4), 0, 7); ctx.fill(); if (!f.n) return; let y = Math.max(f.y + 4 * k, ant + 15 * k); if (f.y > y2 - 3 && y > y2 - 6 * k) y = y2 - 6 * k; ant = y; const der = f.x < x1 - 56 * k; ctx.textAlign = der ? "left" : "right"; ctx.fillText(f.n, f.x + (der ? 8 : 4), der ? y : y - 4 * k - 9); });
  }
  /* una muestra por paso del motor: velocidades para el gráfico y posiciones para las siluetas */
  function registrar(){
    const t = S.t / 1000, I = S.info, toca = I.cada && Math.floor(t / I.cada + 1e-6) > Math.floor((t - DT / 1000) / I.cada + 1e-6);
    if (S.sim === "caida"){
      const L = S.cuerpos.lista; L.forEach(o => { if (o.tl == null && (I.piso - o.b.position.y - o.r) / I.esc < 0.03) o.tl = t; });
      S.hist.push([t].concat(L.map(o => o.tl == null ? vel(o.b, "y") : null)));
      if (toca) S.marcas.push(L.map(o => o.tl == null ? o.b.position.y : null));
    } else if (S.sim === "choques"){
      const {A, B} = S.cuerpos; S.hist.push([t, vel(A, "x"), vel(B, "x")]);
      if (toca && t < 8) S.marcas.push([A.position.x, B.position.x]);
    } else if (S.sim === "tiro"){
      if (I.fin) return;
      const tt = Math.min(t, I.T), p = S.cuerpos.p = enTiro(I.o, tt); S.hist.push([tt, p.vx, p.vy]);
      if (toca && t < I.T) S.marcas.push([p.x, p.y]);
      if (t >= I.T){ I.fin = true; S.hecho = Object.assign({}, I.o); }
    } else if (S.sim === "pendulo"){
      if (I.fin) return;
      const b = S.cuerpos, N = 8, h = DT / 1000 / N, a1 = b.a;
      /* primero la velocidad y después el ángulo, en pasos cortos: así la energía no se pierde ni crece */
      for (let i = 0; i < N; i++){ b.w -= I.g / I.L * Math.sin(b.a) * h; b.a += b.w * h; }
      if (a1 > 0 && b.a <= 0) I.cruces.push(t - DT / 1000 * (b.a / (b.a - a1)));
      S.hist.push([t, I.g * I.L * (1 - Math.cos(b.a)), 0.5 * (I.L * b.w) ** 2]);
      if (t >= I.T * 2.3) I.fin = true;
    } else if (S.sim === "ondas"){
      if (I.fin) return;
      S.hist.push([t, S.cuerpos.y = enOnda(I, I.xb, t)]); if (t >= I.tm) I.fin = true;
    } else if (S.sim === "rusa"){
      if (I.fin) return;
      const C = S.cuerpos, N = 20, h = DT / 1000 / N, ac = () => { const y = I.f(C.x)[1], q = Math.hypot(1, y); return (-G * y - I.mu * G * Math.sign(C.v)) / q; };
      for (let i = 0; i < N && !I.fin; i++){
        const va = C.v, xa = C.x; C.v += ac() * h / 2; C.x += C.v * h / Math.hypot(1, I.f(C.x)[1]); C.v += ac() * h / 2;
        if (C.x < 0){ C.x = 0; C.v = 0; }
        C.d += Math.abs(C.x - xa);
        /* si se frena donde la pendiente no alcanza para vencer al rozamiento, queda quieto */
        if (I.mu && va * C.v <= 0 && va && Math.abs(I.f(C.x)[1]) <= I.mu){ C.v = 0; I.fin = true; }
        if (C.vv == null && C.x >= 35) C.vv = C.v; if (C.vl == null && C.x >= 55) C.vl = C.v;
        if (C.x >= 100){ C.x = 100; I.fin = I.llega = true; }
      }
      C.y = I.f(C.x)[0];
      /* sin rozamiento, la velocidad se ajusta a la energía para que no se corra con el paso del tiempo */
      if (!I.mu && I.h1 - C.y > 0.05) C.v = Math.sign(C.v) * Math.sqrt(2 * G * (I.h1 - C.y));
      C.Ep = I.m * G * C.y / 1000; C.Ec = I.m * C.v * C.v / 2000; C.Q = I.mu * I.m * G * C.d / 1000;
      S.hist.push([t, C.Ep, C.Ec, C.Q]); if (t >= (I.mu ? 45 : 25)) I.fin = true;
    } else if (S.sim === "foto"){
      /* el dibujo sale del tiempo: no hay nada para guardar */
    } else if (S.sim === "relat"){
      if (I.fin) return; S.cuerpos.t = Math.min(I.tm, t); if (t >= I.tm) I.fin = true;
    } else if (S.sim === "nucleos"){
      if (I.fin) return;
      const p = Math.min(I.pm, t / 2.4), C = S.cuerpos; C.p = p; C.q = I.r.filter(r => r >= p).length; S.hist.push([p * I.T, C.q]);
      while (C.tras.length < Math.floor(p + 1e-9)) C.tras.push(C.q);
      if (p >= I.pm) I.fin = true;
    } else if (S.sim === "orbita"){
      if (I.fin) return;
      const q = Math.min(I.T, t / 10 * I.T); S.cuerpos = Object.assign({t: q}, I.en(q)); S.hist.push([q, S.cuerpos.v]); if (q >= I.T) I.fin = true;
    } else if (S.sim === "equil"){
      if (I.fin) return;
      const d = (I.T2 - I.T1) * Math.exp(-t / I.tau), C = S.cuerpos; C.a = I.Tf - d * I.C2 / (I.C1 + I.C2); C.b = I.Tf + d * I.C1 / (I.C1 + I.C2);
      if (t >= I.tm){ I.fin = true; C.a = C.b = I.Tf; } S.hist.push([t, C.a, C.b]);
    } else if (S.sim === "calent"){
      if (I.fin) return;
      const m = Math.min(I.tm, t * 2), Q = m * 60 * I.P; Object.assign(S.cuerpos, {Q}, I.en(Q)); S.hist.push([m, S.cuerpos.T]); if (m >= I.tm) I.fin = true;
    } else if (S.sim === "iman"){
      if (I.fin) return;
      const r = Math.min(I.tm, t / 10); S.cuerpos = I.en(r); S.hist.push([r, S.cuerpos.e]); if (r >= I.tm || S.cuerpos.x > IMAN.L) I.fin = true;
    } else if (S.sim === "flota"){
      if (I.fin) return;
      const C = S.cuerpos, N = 10, h = DT / 1000 / N;
      for (let i = 0; i < N; i++){
        const hund = Math.max(0, Math.min(1, (C.b - nivel(I)) / I.lado)); C.vs = I.V * hund; C.E = I.dl * C.vs / 1000 * G;
        /* el líquido que acompaña al cuerpo suma inercia y lo frena: valores aproximados, solo para que el movimiento sea creíble */
        C.v += ((I.P - C.E) / (I.m + 0.5 * I.dl * C.vs / 1000) - (hund ? 5 : 0) * C.v) * h; C.b += C.v * h * 900; C.N = 0;
        if (C.b >= I.piso){ C.b = I.piso; C.v = 0; C.N = Math.max(0, I.P - C.E); }
      }
      if (t >= 14 || (t > 2.5 && Math.abs(C.v) < 0.001 && (C.N > 0 || Math.abs(I.P - C.E) < 0.004 * I.P))) I.fin = true;
      /* al quedar quieto se acomoda en el equilibrio justo, así lo medido es igual a la cuenta */
      if (I.fin && I.d < I.dl){ C.v = 0; C.E = I.P; C.vs = I.V * I.d / I.dl; C.b = nivel(I) + I.lado * I.d / I.dl; }
      S.hist.push([t, I.P, C.E]);
    } else if (S.sim === "circuito"){
      const C = S.cuerpos; (I.se ? [C.it] : [C.it, C.i1, C.i2]).forEach((i, j) => { I.off[j] += 220 * i ** 0.6 * DT / 1000; });
    } else {
      const b = S.cuerpos.blk; if (I.fin) return;
      S.hist.push([t, b.isStatic ? 0 : (b.velocity.x * I.u.x + b.velocity.y * I.u.y) / DT * 1000 / I.esc]);
      if (toca && !b.isStatic) S.marcas.push([b.position.x, b.position.y]);
    }
  }
  function barras(a0, b0, a1, b1){
    const tot = a0 + b0; if (tot < 0.01) return "";
    const f = (n, a, b) => `<div class="lp-sim-bf"><span>${n}</span><div class="lp-sim-b">${a == null ? "" : `<i style="width:${a / tot * 100}%;background:${col().azul}"></i><i style="width:${b / tot * 100}%;background:${col().nar}"></i>`}</div><span>${a == null ? "—" : n2(a + b) + " J"}</span></div>`;
    return `<div class="lp-sim-bs" aria-hidden="true"><p>Energía cinética de A y de B</p>${f("Antes", a0, b0)}${f("Después", a1, b1)}</div>`;
  }
  function datos(){
    const D = $id("lp-sim-datos"); if (!D || !S.eng) return;
    const t = S.t / 1000;
    let h = "";
    if (S.sim === "caida"){
      const {piso, esc, h: alt} = S.info;
      const tt = Math.sqrt(2 * alt / G);
      h = `<table class="lp-sim-t"><thead><tr><th><span class="sr-only">Cuerpo</span></th><th>Altura</th><th>Velocidad</th><th>Llegó al piso</th></tr></thead><tbody>${S.cuerpos.lista.map(o => {
        const y = Math.max(0, (piso - o.b.position.y - o.r) / esc), v = Math.abs(o.b.velocity.y) / DT * 1000 / esc;
        return `<tr><th>${o.n}</th><td>${n2(y, 1)} m</td><td>${o.tl != null ? "—" : n2(v, 1) + " m/s"}</td><td>${o.tl != null ? n2(o.tl) + " s" : "todavía no"}</td></tr>`;
      }).join("")}</tbody></table>
      <p class="lp-sim-cta">Tiempo: <b>${n2(t)} s</b>. ${S.aire ? "Con aire, la pluma frena mucho y la bola liviana un poco más que la pesada." : `Sin aire todo cae con g = 9,8 m/s² y llega a la vez: t = √(2h/g) = ${n2(tt)} s, con v = g·t = ${n2(G * tt, 1)} m/s.`}</p>`;
    } else if (S.sim === "choques"){
      const {esc, ma, mb, va, vb, chocaron} = S.info, {A, B} = S.cuerpos;
      const ua = A.velocity.x / DT * 1000 / esc, ub = B.velocity.x / DT * 1000 / esc;
      const p0 = ma * va + mb * vb, e0 = 0.5 * ma * va * va + 0.5 * mb * vb * vb;
      const des = chocaron && S.t - S.info.tc > 150;
      const p1 = ma * ua + mb * ub, e1 = 0.5 * ma * ua * ua + 0.5 * mb * ub * ub;
      const van = (va - vb) > 0 ? true : false;
      h = `<table class="lp-sim-t"><thead><tr><th><span class="sr-only">Magnitud</span></th><th>Antes</th><th>Después</th></tr></thead><tbody>
        <tr><th>Velocidad de A</th><td>${n2(va, 1)} m/s</td><td>${des ? n2(ua, 2) + " m/s" : "—"}</td></tr>
        <tr><th>Velocidad de B</th><td>${n2(vb, 1)} m/s</td><td>${des ? n2(ub, 2) + " m/s" : "—"}</td></tr>
        <tr><th>Cantidad de movimiento (p = m·v)</th><td>${n2(p0)} kg·m/s</td><td>${des ? n2(p1) + " kg·m/s" : "—"}</td></tr>
        <tr><th>Energía cinética (½·m·v²)</th><td>${n2(e0)} J</td><td>${des ? n2(e1) + " J" : "—"}</td></tr></tbody></table>
        ${van ? barras(0.5 * ma * va * va, 0.5 * mb * vb * vb, des ? 0.5 * ma * ua * ua : null, 0.5 * mb * ub * ub) : ""}
        <p class="lp-sim-cta">${!van ? "Con estas velocidades los carritos no se encuentran: probá con A más rápido que B." : S.tipo === "elastico" ? "En un choque elástico se conservan la cantidad de movimiento y la energía cinética." : `En un choque plástico se conserva la cantidad de movimiento, pero se pierde energía cinética: siguen juntos a v = p/(mA+mB) = ${n2(p0 / (ma + mb))} m/s.`}</p>`;
    } else if (S.sim === "tiro"){
      const I = S.info, p = S.cuerpos.p, r = I.o.ang, comp = 90 - r, A = S.ante;
      h = `<table class="lp-sim-t"><thead><tr><th><span class="sr-only">Magnitud</span></th><th>Ahora</th><th>La cuenta</th></tr></thead><tbody>
        <tr><th>Tiempo</th><td>${n2(Math.min(t, I.T))} s</td><td>de vuelo: 2·v₀·sen θ / g = ${n2(I.T)} s</td></tr>
        <tr><th>Distancia horizontal</th><td>${n2(p.x, 1)} m</td><td>alcance: v₀ₓ·t = ${n2(I.R, 1)} m</td></tr>
        <tr><th>Altura</th><td>${n2(p.y, 1)} m</td><td>máxima: v₀ᵧ² / (2·g) = ${n2(I.H, 1)} m</td></tr>
        <tr><th>Velocidad horizontal vₓ</th><td>${n2(p.vx, 1)} m/s</td><td>v₀·cos θ, no cambia</td></tr>
        <tr><th>Velocidad vertical vᵧ</th><td>${n2(p.vy, 1).replace("-", "\u2212")} m/s</td><td>v₀·sen θ − g·t</td></tr></tbody></table>
        <p class="lp-sim-cta">${r === 45 ? "Con 45° se logra el mayor alcance para esta velocidad." : comp >= 15 ? `Probá después con ${comp}°: ¿llega más lejos, más cerca o al mismo lugar?` : "Casi vertical: sube mucho y avanza poco."}${A && (A.v !== I.o.v || A.ang !== I.o.ang) ? ` La línea de puntos es el tiro anterior (${n2(A.v, 0)} m/s, ${n2(A.ang, 0)}°).` : ""} No se tiene en cuenta el aire.</p>`;
    } else if (S.sim === "pendulo"){
      const I = S.info, b = S.cuerpos, ep = I.g * I.L * (1 - Math.cos(b.a)), ec = 0.5 * (I.L * b.w) ** 2, C = I.cruces, med = C.length > 1 ? (C[C.length - 1] - C[0]) / (C.length - 1) : null;
      h = `<div class="lp-sim-bs" aria-hidden="true"><p>Energía del péndulo por cada kg de masa</p><div class="lp-sim-bf"><span>Ep y Ec</span><div class="lp-sim-b"><i style="width:${ep / (ep + ec) * 100}%;background:${col().azul}"></i><i style="width:${ec / (ep + ec) * 100}%;background:${col().nar}"></i></div><span>${n2(ep + ec)} J</span></div></div>
        <table class="lp-sim-t"><tbody>
        <tr><th>Energía potencial Ep = m·g·h</th><td>${n2(ep)} J</td></tr>
        <tr><th>Energía cinética Ec = ½·m·v²</th><td>${n2(ec)} J</td></tr>
        <tr><th>Período medido</th><td>${med ? n2(med) + " s" : "falta una oscilación completa"}</td></tr>
        <tr><th>Período (cuenta)</th><td>T = 2π·√(L/g) = ${n2(I.T)} s</td></tr></tbody></table>
        <p class="lp-sim-cta">${I.a0 > 0.36 ? "La cuenta del período vale para ángulos chicos: con más de 20° el medido da un poco más largo." : "El período depende del largo del hilo y de la gravedad, no de la masa."} Sin rozamiento, la suma de las dos energías no cambia.</p>`;
    } else if (S.sim === "ondas"){
      const I = S.info, tt = Math.min(t, I.tm);
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Tiempo</th><td>${n2(tt)} s</td></tr>
        <tr><th>La onda llegó hasta</th><td>${tt * I.v >= 8 ? "el final de la soga" : `x = v·t = ${n2(I.v * tt)} m`}</td></tr>
        <tr><th>Longitud de onda (cuenta)</th><td>λ = v / f = ${n2(I.v, 0)} m/s / ${n2(I.f)} Hz = ${n2(I.la)} m</td></tr>
        <tr><th>Período</th><td>T = 1 / f = ${n2(1 / I.f)} s: lo que tarda la cinta en subir, bajar y volver</td></tr></tbody></table>
        <p class="lp-sim-cta">Cambiá la frecuencia: la onda no va más rápido, se acorta. La velocidad depende de la soga, no de quien la mueve.</p>`;
    } else if (S.sim === "circuito"){
      const I = S.info, C = S.cuerpos, f = (n, r, v, i) => `<tr><th>${n}</th><td>${n2(r, r % 1 ? 1 : 0)} Ω</td><td>${n2(v)} V</td><td>${n2(i, 3)} A</td><td>${n2(v * i)} W</td></tr>`, rt = I.se ? I.r1 + I.r2 : I.r1 * I.r2 / (I.r1 + I.r2);
      const mas = I.r1 === I.r2 ? "Las dos brillan igual." : `Brilla más la lámpara ${I.se === (I.r1 > I.r2) ? 1 : 2}: recibe más potencia.`;
      h = `<table class="lp-sim-t"><thead><tr><th><span class="sr-only">Parte</span></th><th>R</th><th>V</th><th>I</th><th>P = V·I</th></tr></thead><tbody>${f("Lámpara 1", I.r1, C.v1, C.i1)}${f("Lámpara 2", I.r2, C.v2, C.i2)}${f("Todo", rt, S.cerr ? I.V : 0, C.it)}</tbody></table>
        <p class="lp-sim-cta">${!S.cerr ? "Con el interruptor abierto no circula corriente. " : mas + " "}${I.se ? `En serie la corriente es la misma y las tensiones se suman: R = R₁ + R₂ = ${n2(rt, 0)} Ω.` : `En paralelo cada lámpara recibe toda la tensión y las corrientes se suman: 1/R = 1/R₁ + 1/R₂, R = ${n2(rt, 1)} Ω.`}</p>`;
    } else if (S.sim === "luz"){
      const I = S.info, gr = x => n2(x * 180 / Math.PI, 0), a = (MEDIO[S.m1] || MEDIO.aire), b = (MEDIO[S.m2] || MEDIO.agua);
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Reflexión</th><td>El ángulo del rayo reflejado es igual al de incidencia: ${gr(I.i)}°</td></tr>
        <tr><th>Refracción (ley de Snell)</th><td>n₁·sen θ₁ = n₂·sen θ₂<br>${n2(I.n1)} · sen ${gr(I.i)}° = ${n2(I.nr)} · sen θ₂<br>${I.total ? `sen θ₂ = ${n2(I.n1 / I.nr * Math.sin(I.i))}, que no puede ser mayor que 1: no hay rayo refractado` : `θ₂ = ${n2(I.r * 180 / Math.PI, 1)}°`}</td></tr>
        <tr><th>Se refleja</th><td>${I.n1 === I.nr ? "nada" : `${I.R > 0.0995 ? n2(I.R * 100, 0) : n2(I.R * 100, 1)} % de la luz`}</td></tr>
        ${I.lim ? `<tr><th>Ángulo límite</th><td>sen θ = n₂ / n₁ = ${n2(I.nr / I.n1)}, θ = ${gr(I.lim)}°</td></tr>` : ""}</tbody></table>
        <p class="lp-sim-cta">${I.n1 === I.nr ? "Es el mismo material: la luz sigue derecho." : I.total ? "Pasado el ángulo límite, toda la luz se refleja. Así viaja la luz por la fibra óptica." : I.i < 0.01 ? "De frente, la luz pasa sin desviarse." : I.nr > I.n1 ? `En el ${b[0].toLowerCase()} la luz va más lento que en el ${a[0].toLowerCase()}: el rayo se acerca a la normal.` : `En el ${b[0].toLowerCase()} la luz va más rápido que en el ${a[0].toLowerCase()}: el rayo se aleja de la normal. Probá aumentar el ángulo.`}</p>`;
    } else if (S.sim === "rusa"){
      const I = S.info, C = S.cuerpos, kh = v => `${n2(v, 1)} m/s (${n2(v * 3.6, 0)} km/h)`, hv = I.h1 - I.mu * 35, hl = I.h1 - I.h2 - I.mu * 55, med = v => v == null ? "…" : kh(v);
      h = `<table class="lp-sim-t"><thead><tr><th>Lugar</th><th>La cuenta: v = √(2·g·Δh)</th><th>En la simulación</th></tr></thead><tbody>
        <tr><th>En el valle</th><td>Δh = ${n2(I.h1, 0)} m${I.mu ? ` − ${n2(I.mu * 35)} m` : ""}<br>v = ${kh(Math.sqrt(2 * G * hv))}</td><td>${med(C.vv)}</td></tr>
        <tr><th>Arriba de la loma</th><td>Δh = ${n2(I.h1, 0)} m − ${n2(I.h2, 0)} m${I.mu ? ` − ${n2(I.mu * 55)} m` : ""} = ${n2(hl, I.mu ? 2 : 0).replace("-", "\u2212")} m<br>${hl > 0 ? `v = ${kh(Math.sqrt(2 * G * hl))}` : hl < 0 ? "No llega: le falta energía" : "Está justo en el límite: necesita un poco más de altura para pasar"}</td><td>${C.vl == null ? (I.fin ? "No llegó" : "…") : kh(C.vl)}</td></tr>
        <tr><th>Ahora</th><td colspan="2">a ${n2(C.y, 1)} m de altura, va a ${kh(Math.abs(C.v))}</td></tr></tbody></table>
        <p class="lp-sim-cta">${!S.t ? "Antes de iniciar, anticipen: ¿el carro pasa la loma? ¿Y si lleva más pasajeros?" : I.mu ? `El rozamiento pasa parte de la energía a calor: es como perder 0,15 m de altura por cada metro que avanza.${I.fin && !I.llega ? " Al final el carro queda quieto y toda la energía que tenía de más terminó en calor." : ""}` : "Sin rozamiento la suma de las dos energías no cambia: el carro nunca puede subir más alto que la salida. La masa cambia la energía, pero no la velocidad."}</p>`;
    } else if (S.sim === "foto"){
      const I = S.info;
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Energía de cada fotón</th><td>E = h·f = h·c / λ = 1240 / ${n2(I.l, 0)} = ${n2(I.E)} eV</td></tr>
        <tr><th>Para arrancar un electrón (${esc(I.n.toLowerCase())})</th><td>${n2(I.W, 1)} eV: alcanza con luz de hasta ${n2(1240 / I.W, 0)} nm</td></tr>
        <tr><th>Energía con la que sale el electrón</th><td>${I.sale ? `Ec = ${n2(I.E)} − ${n2(I.W)} = ${n2(I.E - I.W)} eV, a unos ${mil(Math.round(593 * Math.sqrt(I.E - I.W) / 10) * 10)} km/s` : "No sale: a cada fotón no le alcanza la energía"}</td></tr></tbody></table>
        <p class="lp-sim-cta">${!S.prend ? "Antes de encender, anticipen: ¿salen electrones? ¿Cambia algo si la luz es más intensa?" : I.sale ? "Más intensidad son más fotones: salen más electrones, pero no más rápidos. Para que salgan más rápido hay que bajar la longitud de onda." : "Aunque pongas mucha intensidad no sale ninguno: cada electrón recibe un solo fotón, y ese fotón no tiene energía suficiente. Bajá la longitud de onda."} 1 eV es la energía de un electrón que pasa por 1 V: 1,6 · 10⁻¹⁹ J.</p>`;
    } else if (S.sim === "relat"){
      const I = S.info;
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Velocidad de la nave</th><td>${n2(I.b)}·c = ${mil(I.b * 300000)} km/s</td></tr>
        <tr><th>Cuánto se estira el tiempo</th><td>γ = 1 / √(1 − v²/c²) = 1 / √(1 − ${n2(I.b)}²) = ${n2(I.g)}</td></tr>
        <tr><th>Si en la nave pasan 6 minutos</th><td>afuera pasan 6 · ${n2(I.g)} = ${n2(6 * I.g, 1)} minutos</td></tr>
        <tr><th>Si el viaje dura 10 años para la Tierra</th><td>quien viaja envejece 10 / ${n2(I.g)} = ${n2(10 / I.g, 1)} años</td></tr></tbody></table>
        <p class="lp-sim-cta">${I.b === 0 ? "Con la nave quieta los dos relojes van iguales. Subí la velocidad." : "La luz va igual de rápido en los dos relojes, pero en la nave recorre un camino más largo, en diagonal: por eso tarda más entre golpe y golpe. Quien viaja no nota nada raro en su reloj."} ${I.b > 0 && I.b <= 0.3 ? "A esta velocidad la diferencia es muy chica, y a la de un auto o un avión no se nota." : ""}</p>`;
    } else if (S.sim === "nucleos"){
      const I = S.info, C = S.cuerpos;
      h = `<table class="lp-sim-t"><thead><tr><th>Períodos</th><th>Tiempo (${I.u})</th><th>Quedan</th><th>La cuenta: 400 · (½)ⁿ</th></tr></thead><tbody>${[1, 2, 3, 4, 5].map(i => `<tr><th>${i}</th><td>${tie(I.T * i)}</td><td>${C.tras[i - 1] == null ? "…" : C.tras[i - 1]}</td><td>${C.tras[i - 1] == null ? "…" : n2(400 / 2 ** i, i > 4 ? 1 : 0)}</td></tr>`).join("")}</tbody></table>
        <p class="lp-sim-cta">${!S.t ? "Antes de empezar, anticipen: ¿cuántos quedan después de dos períodos?" : "En cada período se desintegra cerca de la mitad de los que quedaban, no siempre la misma cantidad. No se puede saber qué núcleo sigue: reiniciá y el dibujo cambia, pero los números quedan cerca de la cuenta."}</p>`;
    } else if (S.sim === "orbita"){
      const I = S.info, C = S.cuerpos, p = I.en(0), f = I.en(I.T / 2);
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Año ${S.pla === "encke" ? "del cometa Encke" : S.pla === "propio" ? "de tu astro" : "de " + esc(I.n)} (3.ª ley de Kepler)</th><td>T = √a³ = √(${n2(I.a)}³) = ${n2(I.T)} años de la Tierra${I.T < 2 ? `, unos ${n2(I.T * 365.25, 0)} días` : ""}</td></tr>
        <tr><th>Ahora</th><td>a ${n2(C.r)} UA del Sol, va a ${n2(C.v, 1)} km/s</td></tr>
        <tr><th>Más cerca del Sol</th><td>${n2(p.r)} UA, a ${n2(p.v, 1)} km/s</td></tr><tr><th>Más lejos del Sol</th><td>${n2(f.r)} UA, a ${n2(f.v, 1)} km/s</td></tr></tbody></table>
        <p class="lp-sim-cta">${I.e < 0.02 ? "La órbita es casi un círculo: la velocidad casi no cambia." : "Cada franja pintada tarda lo mismo y tiene la misma área: cerca del Sol va más rápido, y lejos, más lento (2.ª ley de Kepler)."} ${I.a > 1 ? "Está más lejos que la Tierra: tarda más porque el camino es más largo y, además, va más lento en promedio." : I.a < 1 ? "Está más cerca que la Tierra: su año es más corto porque el camino es menor y, además, va más rápido en promedio." : "A la misma distancia media, tarda lo mismo que la Tierra."} 1 UA es la distancia de la Tierra al Sol: 150 millones de km.</p>`;
    } else if (S.sim === "equil"){
      const I = S.info, C = S.cuerpos, n = I.cn.toLowerCase(), kj = x => `${n2(x / 1000, 1)} kJ`, f = (r, m, ce, Ta, T) => `<tr><th>${r}</th><td>${n2(m, 1)} kg · ${mil(ce)} J/(kg·°C) · ${n2(Math.abs(T - Ta), 1)} °C = ${kj(m * ce * Math.abs(T - Ta))}</td></tr>`;
      const da = I.Tf - I.T1, db = I.T2 - I.Tf, ig = Math.abs(da - db) < 0.05;
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Tiempo</th><td>${n2(Math.min(t, I.tm), 1)} min</td></tr>
        ${f("Calor que recibió el agua fría", I.m1, CESP.agua[1], I.T1, C.a)}${f(`Calor que entregó ${n === "agua" ? "el agua caliente" : "el " + n}`, I.m2, I.c2, I.T2, C.b)}
        ${S.t ? `<tr><th>Temperatura final (cuenta)</th><td>T = (m₁·c₁·T₁ + m₂·c₂·T₂) / (m₁·c₁ + m₂·c₂) = ${n2(I.Tf, 1)} °C</td></tr>` : ""}</tbody></table>
        <p class="lp-sim-cta">${!S.t ? "Antes de empezar, anticipen a qué temperatura van a quedar los dos." : `Lo que uno entrega, el otro lo recibe. ${ig ? "Como m·c es igual en los dos, la temperatura final queda justo en el medio." : `Cambia más la temperatura ${da > db ? "del agua fría" : n === "agua" ? "del agua caliente" : "del " + n}, porque su m·c es menor.`}`}</p>`;
    } else if (S.sim === "calent"){
      const I = S.info, C = S.cuerpos, kj = x => `${mil(x / 1000)} kJ`;
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Tiempo</th><td>${n2(C.Q / I.P / 60, 1)} min</td></tr><tr><th>Calor entregado</th><td>Q = P·t = ${kj(C.Q)}</td></tr>
        ${I.et.map((e, i) => `<tr${i === C.i ? ' class="lp-sim-ya" aria-current="step"' : ""}><th>${e.n}</th><td>Q = ${e.f} = ${kj(e.Q)}, en ${n2(e.Q / I.P / 60, 1)} min</td></tr>`).join("")}</tbody></table>
        <p class="lp-sim-cta">${!S.t ? "Antes de empezar, anticipen: ¿la temperatura va a subir todo el tiempo?" : C.i < I.et.length && I.et[C.i].a === I.et[C.i].b && !I.fin ? "Sigue entrando calor y la temperatura no sube: toda esa energía se usa en el cambio de estado." : "Mientras no cambia de estado, la temperatura sube con el calor que recibe."}${S.t ? " Con más potencia tarda menos, pero hierve igual a 100 °C." : ""}</p>`;
    } else if (S.sim === "iman"){
      const I = S.info, C = S.cuerpos, um = x => sg(x * 1e6, 1), dm = 0.8587 * IMAN.fm * I.v / IMAN.R / 1000;
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Flujo por cada vuelta</th><td>φ = ${um(C.fl)} µWb</td></tr><tr><th>Tensión inducida</th><td>ε = −N·Δφ/Δt = ${sg(C.e, 3)} V</td></tr>
        <tr><th>Tensión máxima (cuenta)</th><td>${S.mov === "quieto" ? "El flujo no cambia: Δφ = 0 y ε = 0" : S.mov === "vaiven" ? `${n2(I.top, 3)} V, cuando el flujo cambia más rápido` : `el flujo cambia hasta ${n2(dm * 1e6)} µWb en 0,001 s: ${I.N} · ${n2(dm * 1e6)} µWb / 0,001 s = ${n2(I.N * dm * 1000, 3)} V`}</td></tr></tbody></table>
        <p class="lp-sim-cta">${S.mov === "quieto" ? "Hay un imán adentro y mucho flujo, pero no hay tensión: hace falta que el flujo cambie." : "La tensión aparece solo mientras el flujo cambia, y cambia de signo cuando el imán sale. La bobina se opone siempre: rechaza al imán que entra y atrae al que se va (ley de Lenz)."}</p>`;
    } else if (S.sim === "flota"){
      const I = S.info, C = S.cuerpos, fr = I.d / I.dl, fl = I.d < I.dl, Emax = I.dl * I.V / 1000 * G;
      h = `<table class="lp-sim-t"><tbody>
        <tr><th>Peso P = m·g</th><td>${n2(I.m)} kg · 9,8 m/s² = ${n2(I.P, 1)} N</td></tr>
        <tr><th>Empuje E = ρ·g·V sumergido</th><td>${n2(C.E, 1)} N, con ${n2(C.vs)} L bajo el líquido</td></tr>
        <tr><th>Empuje con todo sumergido</th><td>${mil(I.dl)} kg/m³ · 9,8 m/s² · ${n2(I.V / 1000, 5).replace(/0+$/, "")} m³ = ${n2(Emax, 1)} N</td></tr>
        <tr><th>Parte sumergida</th><td>${n2(C.vs / I.V * 100, 0)} %${fl ? ` (la cuenta: ${mil(I.d)} / ${mil(I.dl)} = ${n2(fr * 100, 0)} %)` : ""}</td></tr></tbody></table>
        <p class="lp-sim-cta">${!S.t ? "Antes de soltarlo, anticipen: ¿flota o se hunde?" : fl ? "Flota: se hunde hasta que el empuje iguala al peso." : "Se hunde: aun con todo el cuerpo sumergido, el empuje es menor que el peso. En el fondo, el piso hace la fuerza que falta (N)."} Lo que decide es la densidad, no el tamaño: probá cambiar el volumen.</p>`;
    } else {
      const {esc, th, mu, u, desliza, ini, fin} = S.info, {blk} = S.cuerpos;
      const a = Math.max(0, G * (Math.sin(th) - mu * Math.cos(th)));
      const s = Math.max(0, ((blk.position.x - ini.x) * u.x + (blk.position.y - ini.y) * u.y) / esc);
      const v = blk.isStatic ? 0 : Math.max(0, (blk.velocity.x * u.x + blk.velocity.y * u.y) / DT * 1000 / esc);
      const tan = Math.tan(th);
      h = `<p class="lp-sim-cta">tg ${Math.round(th * 180 / Math.PI)}° = ${n2(tan)} ${desliza ? ">" : "≤"} μ = ${n2(mu)}: <b>${desliza ? "el bloque se desliza" : "el rozamiento lo sostiene y se queda quieto"}</b>.</p>
        <table class="lp-sim-t"><tbody>
        <tr><th>Aceleración (cuenta)</th><td>a = g·(sen θ − μ·cos θ) = ${n2(a)} m/s²</td></tr>
        <tr><th>Tiempo</th><td>${n2(fin ? S.info.tf / 1000 : t)} s</td></tr>
        <tr><th>Distancia recorrida</th><td>${n2(s)} m</td></tr>
        <tr><th>Velocidad</th><td>${fin ? `${n2(a * S.info.tf / 1000)} m/s al llegar al final de la rampa (v = a·t)` : n2(v) + " m/s"}${!fin && t > 0.2 && desliza ? ` (la cuenta da a·t = ${n2(a * t)} m/s)` : ""}</td></tr></tbody></table>
        <p class="hint">La masa del bloque no cambia la aceleración: la fuerza peso y el rozamiento crecen los dos con la masa.</p>`;
    }
    D.innerHTML = h;
  }

  /* ---------- reloj ---------- */
  function paso(ahora){
    S.raf = requestAnimationFrame(paso);
    if (!S.eng) return;
    if (S.corre && !S.pausa){
      S.acc += Math.min(100, ahora - (S.ult || ahora)) * (S.lento ? 0.25 : 1);
      let k = 0;
      while (S.acc >= DT && k < 6){ if (!SIN_MOTOR.includes(S.sim)) window.Matter.Engine.update(S.eng, DT); S.t += DT; S.acc -= DT; k++; registrar(); }
      if ((S.t > 15000 && !SIN_MOTOR.includes(S.sim)) || (S.sim === "choques" && S.cuerpos.A && [S.cuerpos.A, S.cuerpos.B].every(b => b.position.x < -60 || b.position.x > S.W + 60)) || (S.sim !== "caida" && S.info.fin) || (S.sim === "caida" && S.cuerpos.lista && S.cuerpos.lista.every(o => o.tl != null) && S.t > 600)){
        S.corre = false; botones();
      }
    }
    S.ult = ahora;
    dibujar(); datos();
  }
  function botones(){
    const i = document.querySelector('[data-lpsim="iniciar"]'), p = document.querySelector('[data-lpsim="pausa"]'), l = document.querySelector('[data-lpsim="lento"]');
    if (i) i.textContent = S.sim === "foto" ? (S.prend ? "Apagar la luz" : "Encender la luz") : S.sim === "circuito" ? (S.cerr ? "Abrir el interruptor" : "Cerrar el interruptor") : S.sim === "luz" ? (S.laser ? "Apagar el láser" : "Encender el láser") : S.sim === "flota" && !S.t && !S.corre ? "Soltar el cuerpo" : S.sim === "calent" && !S.t && !S.corre ? "Encender" : S.t > 0 || S.corre ? "Reiniciar" : "Iniciar";
    if (l) l.hidden = S.sim === "circuito" || S.sim === "luz";
    if (p) p.hidden = S.sim === "luz";
    if (p){ p.disabled = !S.corre; p.textContent = S.pausa ? "Seguir" : "Pausar"; }
    if (l) l.setAttribute("aria-pressed", String(!!S.lento));
    const cv = $id("lp-sim-cv"); if (cv) cv.setAttribute("aria-label", `Simulación: ${SIMS[S.sim]}. Los valores están en la tabla de abajo.`);
    const gr = $id("lp-sim-gr"); if (gr) gr.setAttribute("aria-label", S.sim === "pendulo" ? "Gráfico de la energía potencial y cinética en función del tiempo" : S.sim === "ondas" ? "Gráfico de la altura de la cinta en función del tiempo" : S.sim === "circuito" ? "Gráfico de la corriente en función de la tensión de la pila" : S.sim === "luz" ? "Gráfico del ángulo de refracción en función del ángulo de incidencia" : S.sim === "flota" ? "Gráfico del peso y del empuje en función del tiempo" : S.sim === "equil" ? "Gráfico de las dos temperaturas en función del tiempo" : S.sim === "calent" ? "Gráfico de la temperatura del agua en función del tiempo" : S.sim === "rusa" ? "Gráfico de las energías potencial y cinética en función del tiempo" : S.sim === "foto" ? "Gráfico de la energía de los electrones en función de la frecuencia de la luz" : S.sim === "relat" ? "Gráfico de cuánto se estira el tiempo en función de la velocidad" : S.sim === "nucleos" ? "Gráfico de los núcleos sin desintegrar en función del tiempo" : S.sim === "orbita" ? "Gráfico de la velocidad en función del tiempo, comparada con la de la Tierra" : S.sim === "iman" ? "Gráfico de la tensión inducida en función del tiempo" : "Gráfico de la velocidad en función del tiempo");
    const cs = $id("lp-sim-cvs"); if (cs) cs.dataset.sim = S.sim;
  }
  async function preparar(){
    const D = $id("lp-sim-datos");
    try { await window.lpLib("matter"); } catch (e) { if (D) D.innerHTML = `<p class="lp-sim-err">No se pudieron cargar las simulaciones. Conectate a internet una vez y volvé a probar.</p>`; return false; }
    armar();
    return true;
  }
  async function iniciar(){
    if (!window.lpLibLista("matter") && !(await preparar())) return;
    if (S.sim === "circuito"){ S.cerr = !S.cerr; armar(); return; }
    if (S.sim === "foto"){ S.prend = !S.prend; armar(); S.info.off = 0; return; }
    if (S.sim === "luz"){ S.laser = !S.laser; armar(); return; }
    armar();
    S.corre = true; S.pausa = false; S.ult = 0;
    cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(paso);
    botones();
  }
  function abrir(cual){
    dialogo(); controles();
    /* desde el modo aula se abre directo en la simulación que nombra el paso */
    if (typeof cual === "string" && SIMS[cual]){ const b = document.querySelector(`#lp-sim [data-lpsim="sim"][data-lpsimk="${cual}"]`); if (b) b.click(); }
    try { abrirDialogo("lp-sim"); } catch (e) { const d = $id("lp-sim"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    preparar();
  }
  window.lpSimulaciones = abrir;
  /* ---------- modo aula: un botón debajo de cada paso que nombra una herramienta para proyectar ---------- */
  const PASO_SIM = [[/\(circuito\)/, "circuito"], [/\(ondas\)/, "ondas"], [/\(luz\)/, "luz"], [/\(flotaci[oó]n\)/, "flota"], [/\(equilibrio t[eé]rmico\)/, "equil"], [/«Calentar agua»/, "calent"], [/\(im[aá]n y bobina\)/, "iman"], [/\(semidesintegraci[oó]n\)/, "nucleos"], [/\([oó]rbitas\)/, "orbita"], [/\(montaña rusa\)/, "rusa"], [/\(efecto fotoel[eé]ctrico\)/, "foto"], [/\(reloj de luz\)/, "relat"], [/\(plano inclinado/, "plano"], [/ca[ií]da libre/, "caida"], [/tiro oblicuo/, "tiro"], [/p[eé]ndulo/, "pendulo"]];
  const PASO_HERR = [[/«Graficar funciones»/, "Graficar funciones", "lpGraficarFunciones"], [/«Tabla periódica»/, "Tabla periódica", "lpTablaPeriodica"]];
  function enAula(){
    const P = $id("aula-panel"); if (!P) return;
    P.querySelectorAll(".mom-p > li > .paso").forEach(b => {
      if (b.parentNode.querySelector(".lp-paso-ab")) return;
      const t = b.textContent, L = /«Simulaciones de física»/.test(t) ? PASO_SIM.filter(([re]) => re.test(t)).map(([, k]) => [`Abrir la simulación: ${SIMS[k]}`, "sim", k]) : [];
      if (/«Simulaciones de física»/.test(t) && !L.length) L.push(["Abrir las simulaciones", "sim", ""]);
      PASO_HERR.forEach(([re, n, f]) => { if (re.test(t) && typeof window[f] === "function") L.push([`Abrir: ${n}`, "herr", f]); });
      if (!L.length) return;
      const d = document.createElement("div"); d.className = "lp-paso-ab";
      L.forEach(([n, q, k]) => { const x = document.createElement("button"); x.type = "button"; x.className = "btn btn-sm"; x.textContent = n; x.dataset.lppaso = q; x.dataset.lppasok = k; d.appendChild(x); });
      b.parentNode.appendChild(d);
    });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lppaso]"); if (!b) return;
    const k = b.dataset.lppasok;
    if (b.dataset.lppaso === "sim") abrir(k); else { const h = PASO_HERR.find(x => x[2] === k); if (h) window[h[2]](); }
  });
  { const P = $id("aula-panel"); if (P){ new MutationObserver(enAula).observe(P, {childList: true}); enAula(); } }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpsim]"); if (!b) return;
    switch (b.dataset.lpsim){
      case "cerrar": try { cerrarDialogo("lp-sim"); } catch (err) { b.closest("dialog").close(); } return;
      case "sim":
        S.sim = b.dataset.lpsimk; { const e2 = $id("lp-sim-cual"); if (e2) e2.value = S.sim; }
        document.querySelectorAll('[data-lpsim="sim"]').forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        controles(); if (window.lpLibLista("matter")) armar(); return;
      case "tipo":
        S.tipo = b.dataset.lpsimk;
        document.querySelectorAll('[data-lpsim="tipo"]').forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        if (window.lpLibLista("matter")) armar(); return;
      case "con":
        S.con = b.dataset.lpsimk;
        document.querySelectorAll('[data-lpsim="con"]').forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        if (window.lpLibLista("matter")) armar(); return;
      case "iniciar": iniciar(); return;
      case "pausa": S.pausa = !S.pausa; S.ult = 0; botones(); return;
      case "lento": S.lento = !S.lento; botones(); return;
      case "pantalla": window.lpPantalla($id("lp-sim-pantalla")); return;
    }
  });

  let tr = 0;
  window.addEventListener("resize", () => { const d = $id("lp-sim"); if (!d || !d.open || !S.eng) return; clearTimeout(tr); tr = setTimeout(dibujar, 80); });
  document.addEventListener("fullscreenchange", () => { const d = $id("lp-sim"); if (d && d.open && S.eng) setTimeout(dibujar, 120); });

  if (!$id("lp-sim-css")){
    const s = document.createElement("style"); s.id = "lp-sim-css";
    s.textContent = `dialog.lp-sim-dlg{width:min(900px,100vw - 24px);max-height:94vh}
.lp-sim-tabs{flex-wrap:wrap;margin-bottom:10px}.lp-sim-tabs button{padding:8px 12px;font-size:14px}
.lp-sim-ctrl{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.lp-sim-ctrl .seg{flex-wrap:wrap;align-self:flex-start;max-width:100%}
.lp-sim-fila{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:flex-end}.lp-sim-fila .f{min-width:0;flex:1 1 140px}
.lp-sim-chk{display:flex;gap:8px;align-items:center;font-size:15px;padding-bottom:10px}.lp-sim-chk input{width:auto;width:22px;height:22px}
.lp-sim-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.lp-sim-ctrl input[type=range]{padding:0;margin:0;border:0;background:none;accent-color:var(--accent);height:32px;width:100%}
.lp-sim-panel{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface-2);padding:8px}
.lp-sim-panel:fullscreen{background:var(--surface);border:0;border-radius:0;padding:12px;overflow:auto}
.lp-sim-cvs{display:grid;gap:8px;align-items:end}.lp-sim-cvs canvas{display:block;width:100%;height:auto;min-width:0;touch-action:pan-y}
@media (min-width:640px){.lp-sim-cvs:not([data-sim=choques]){grid-template-columns:minmax(0,7fr) minmax(0,5fr)}}
.lp-sim-panel:fullscreen .lp-sim-cvs{max-width:calc((100vh - 230px) * 2.1);margin:0 auto}.lp-sim-panel:fullscreen .lp-sim-cvs[data-sim=choques]{max-width:calc((100vh - 230px) * 1.6)}
.lp-sim-marca{margin:6px 2px 0;font-size:13px;color:var(--muted)}.lp-sim-marca:empty{display:none}
.lp-sim-bs{margin:10px 0 2px;font-size:14px}.lp-sim-bs p{margin:0 0 4px;font-weight:600}.lp-sim-bf{display:grid;grid-template-columns:62px minmax(0,1fr) 72px;gap:8px;align-items:center;margin:3px 0}.lp-sim-bf>:last-child{text-align:right;font-variant-numeric:tabular-nums}
.lp-sim-b{height:18px;display:flex;background:var(--line);border-radius:3px;overflow:hidden}.lp-sim-b i{display:block;height:100%}
.lp-sim-bot{margin-top:6px}.lp-sim-bot .btn[aria-pressed=true]{background:var(--accent-soft);border-color:var(--accent)}
.lp-sim-ctrl .seg button,.lp-sim-tabs button{white-space:normal;flex-shrink:1;min-width:0}.lp-sim-t th,.lp-sim-t td{overflow-wrap:break-word;font-variant-numeric:tabular-nums}
.lp-sim-datos{margin-top:8px;overflow-x:auto}.lp-sim-t{border-collapse:collapse;width:100%;font-size:14px}.lp-sim-t th,.lp-sim-t td{border-bottom:1px solid var(--line);padding:5px 6px;text-align:left;vertical-align:top}.lp-sim-t tbody th{font-weight:600}.lp-sim-ya{background:var(--accent-soft)}
.lp-sim-panel:fullscreen .lp-sim-t,.lp-sim-panel:fullscreen .lp-sim-cta{font-size:18px}
.lp-sim-cta{margin:8px 0 4px;font-size:14px}.lp-sim-err{color:var(--warn);font-weight:600}
.lp-paso-ab{display:flex;flex-wrap:wrap;gap:8px;padding:2px 6px 8px 34px}.lp-paso-ab .btn{white-space:normal;text-align:left;min-height:40px}
.lp-sim-elige{display:none;margin-bottom:10px}@media (max-width:560px){.lp-sim-elige{display:block}.lp-sim-tabs{display:none}}
@media (max-width:520px){.lp-sim-grid{grid-template-columns:minmax(0,1fr)}}`;
    document.head.appendChild(s);
  }

  window.lpAcceso({id: "btn-sim", nombre: "Simulaciones de física", sub: "Movimiento, ondas, luz, calor, circuitos, imanes, núcleos, órbitas y física moderna", refs: ["btn-funciones", "btn-calc", "btn-ruido", "btn-dinam"], junto: "btn-ruido", abrir,
    ruta: {id: "simulaciones", d: "Simulaciones para proyectar: caída libre, choques, plano inclinado, tiro oblicuo, péndulo, ondas, circuitos, luz, flotación, calor, imanes, semidesintegración, órbitas, montaña rusa, efecto fotoeléctrico y reloj de luz, con las cuentas al lado.", p: [[/simulac(ion|iones)|simulador|caida libre|plano inclinado|tiro oblicuo|pendulo|\bondas?\b|circuitos?|refraccion|reflexion|flotacion|\bflota|montana rusa|fotoelectric|foton(es)?\b|relatividad|dilatacion del tiempo|semidesintegracion|radiactiv|\borbitas?\b|kepler|equilibrio termico|calorimetr|cambios? de estado|induccion|\bbobina|\biman(es)?\b|empuje|en serie|en paralelo|choques?( elastico| plastico)?|cantidad de movimiento|phet/, 6]]}});
})();
