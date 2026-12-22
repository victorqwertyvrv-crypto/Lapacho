/* Lapacho: simulaciones de física (desde la versión 153).
   Suma «Simulaciones de física» en Herramientas, para proyectar en el aula:
   - Caída libre: dos bolas de distinta masa y una pluma caen desde la misma altura, con aire o sin aire.
   - Choques: dos carritos con la masa y la velocidad que se elijan, en un choque elástico o plástico; muestra la
     cantidad de movimiento y la energía cinética antes y después.
   - Plano inclinado: un bloque con el ángulo y el rozamiento que se elijan; dice si se desliza y con qué aceleración.
   Usa matter.js (lib/matter-…, licencia MIT), que se carga al abrir la herramienta y anda sin conexión. Las escalas
   están en metros y segundos, con g = 9,8 m/s²; al lado de lo que mide la simulación se muestra la cuenta de la
   carpeta, para comparar. No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof window.lpAcceso === "function" && typeof abrirDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const n2 = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("es-AR", {minimumFractionDigits: d, maximumFractionDigits: d});
  const G = 9.8, DT = 1000 / 60, W = 800, H = 450;
  const SIMS = {caida: "Caída libre", choques: "Choques", plano: "Plano inclinado"};
  const S = {sim: "caida", alt: 20, aire: false, ma: 2, mb: 1, va: 3, vb: 0, tipo: "elastico", ang: 30, mu: 0.3, lento: false,
    corre: false, pausa: false, t: 0, acc: 0, ult: 0, raf: 0, eng: null, ren: null, cuerpos: {}, info: {}, umbral: null};

  function col(){
    const cs = getComputedStyle($id("lp-sim") || document.documentElement);
    const v = k => (cs.getPropertyValue(k) || "").trim();
    return {ink: v("--ink") || "#18211d", muted: v("--muted") || "#5a6761", line: v("--line") || "#d4dbd7", acc: v("--accent") || "#1f6b52", s2: v("--surface-2") || "#f5f7f6"};
  }

  /* ---------- la ventana ---------- */
  function dialogo(){
    let d = $id("lp-sim");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib lp-sim-dlg"; d.id = "lp-sim"; d.setAttribute("aria-labelledby", "lp-sim-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-sim-t">Simulaciones de física</h2><button type="button" class="linkbtn" data-lpsim="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <div class="seg lp-sim-tabs" role="group" aria-label="Simulación">${Object.entries(SIMS).map(([k, t]) => `<button type="button" data-lpsim="sim" data-lpsimk="${k}" aria-pressed="${k === S.sim}">${t}</button>`).join("")}</div>
        <div id="lp-sim-ctrl" class="lp-sim-ctrl"></div>
        <div class="lp-sim-panel" id="lp-sim-pantalla">
          <canvas id="lp-sim-cv" role="img" aria-label="Simulación"></canvas>
          <div class="cur-bar lp-sim-bot">
            <button type="button" class="btn btn-primary" data-lpsim="iniciar">Iniciar</button>
            <button type="button" class="btn" data-lpsim="pausa" disabled>Pausar</button>
            <button type="button" class="btn" data-lpsim="lento" aria-pressed="false">Cámara lenta</button>
            <button type="button" class="btn" data-lpsim="pantalla">Pantalla completa</button>
          </div>
          <div id="lp-sim-datos" class="lp-sim-datos"></div>
        </div>
        <p class="hint">Las simulaciones usan matter.js, una librería libre que trabaja en este teléfono. Son aproximadas: al lado de lo que mide la simulación va la cuenta de la carpeta.</p>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", e => {
      const k = e.target.dataset && e.target.dataset.lpsimv; if (!k) return;
      const v = e.target.type === "checkbox" ? e.target.checked : e.target.type === "range" || e.target.type === "number" ? parseFloat(String(e.target.value).replace(",", ".")) : e.target.value;
      if (typeof v === "number" && !isFinite(v)) return;
      S[k] = v;
      const o = $id("lp-sim-o-" + k); if (o) o.textContent = k === "mu" ? n2(v) : String(v);
      armar();
    });
    d.addEventListener("close", () => { parar(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
    return d;
  }
  function controles(){
    const C = $id("lp-sim-ctrl"); if (!C) return;
    const num = (k, t, min, max, paso) => `<div class="f"><label for="lp-sim-${k}">${t}</label><input id="lp-sim-${k}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${paso}" value="${S[k]}" data-lpsimv="${k}"></div>`;
    const rango = (k, t, min, max, paso, u) => `<div class="f"><label for="lp-sim-${k}">${t}: <b id="lp-sim-o-${k}">${k === "mu" ? n2(S[k]) : S[k]}</b>${u}</label><input id="lp-sim-${k}" type="range" min="${min}" max="${max}" step="${paso}" value="${S[k]}" data-lpsimv="${k}"></div>`;
    if (S.sim === "caida") C.innerHTML = `<div class="lp-sim-fila"><div class="f"><label for="lp-sim-alt">Altura</label><select id="lp-sim-alt" data-lpsimv="alt">${[5, 10, 20, 45].map(h => `<option value="${h}"${+S.alt === h ? " selected" : ""}>${h} m</option>`).join("")}</select></div>
      <label class="lp-sim-chk"><input type="checkbox" data-lpsimv="aire"${S.aire ? " checked" : ""}> Con aire</label></div>`;
    else if (S.sim === "choques") C.innerHTML = `<div class="lp-sim-grid">${num("ma", "Masa del carrito A (kg)", 0.5, 10, 0.5)}${num("va", "Velocidad de A (m/s)", -6, 6, 0.5)}${num("mb", "Masa del carrito B (kg)", 0.5, 10, 0.5)}${num("vb", "Velocidad de B (m/s)", -6, 6, 0.5)}</div>
      <div class="seg" role="group" aria-label="Tipo de choque"><button type="button" data-lpsim="tipo" data-lpsimk="elastico" aria-pressed="${S.tipo === "elastico"}">Elástico (rebotan)</button><button type="button" data-lpsim="tipo" data-lpsimk="plastico" aria-pressed="${S.tipo === "plastico"}">Plástico (siguen juntos)</button></div>
      <p class="hint">La velocidad es positiva hacia la derecha y negativa hacia la izquierda.</p>`;
    else C.innerHTML = `<div class="lp-sim-grid">${rango("ang", "Ángulo", 5, 60, 1, "°")}${rango("mu", "Rozamiento (μ)", 0, 0.8, 0.05, "")}</div>`;
  }

  /* ---------- motor ---------- */
  function parar(){ cancelAnimationFrame(S.raf); S.raf = 0; S.corre = false; S.pausa = false; }
  function limpiar(){
    parar();
    const M = window.Matter;
    if (S.eng && M){ try { M.Events.off(S.eng); M.Composite.clear(S.eng.world, false); M.Engine.clear(S.eng); } catch (e) {} }
    S.eng = null; S.cuerpos = {}; S.info = {}; S.t = 0; S.acc = 0;
  }
  function render(){
    const M = window.Matter, cv = $id("lp-sim-cv");
    if (S.ren && S.ren.canvas === cv){ S.ren.engine = S.eng; return; }
    S.ren = M.Render.create({canvas: cv, engine: S.eng, options: {width: W, height: H, wireframes: false, background: "transparent", pixelRatio: Math.min(2, window.devicePixelRatio || 1)}});
  }
  const pared = (x, y, w, h, o) => window.Matter.Bodies.rectangle(x, y, w, h, Object.assign({isStatic: true, render: {fillStyle: col().line}}, o || {}));

  function armar(){
    const M = window.Matter; if (!M || !$id("lp-sim-cv")) return;
    limpiar();
    const E = M.Engine.create(); S.eng = E;
    if (S.umbral == null) S.umbral = M.Resolver._restingThresh;
    M.Resolver._restingThresh = S.sim === "choques" ? 0.001 : S.umbral;
    const c = col();
    if (S.sim === "caida"){
      const h = +S.alt || 20, piso = 420, esc = 360 / h;
      E.gravity.y = 1; E.gravity.scale = G * esc / 1e6;
      const bola = (x, r, m, aire, color) => { const b = M.Bodies.circle(x, piso - h * esc - r, r, {restitution: 0.15, friction: 0.5, frictionAir: S.aire ? aire : 0, render: {fillStyle: color}}); M.Body.setMass(b, m); return b; };
      const b1 = bola(240, 12, 1, 0.004, "#2f86d1"), b2 = bola(420, 22, 5, 0.0015, "#d8579b");
      const p = M.Bodies.rectangle(600, piso - h * esc - 4, 44, 8, {restitution: 0, friction: 0.8, frictionAir: S.aire ? 0.05 : 0, render: {fillStyle: "#e0a10f"}});
      M.Body.setMass(p, 0.005); M.Body.setInertia(p, Infinity);
      M.Composite.add(E.world, [pared(W / 2, piso + 15, W, 30), b1, b2, p]);
      S.cuerpos = {lista: [{n: "Bola de 1 kg", c: "1 kg", b: b1, r: 12}, {n: "Bola de 5 kg", c: "5 kg", b: b2, r: 22}, {n: "Pluma", c: "Pluma", b: p, r: 4}]};
      S.info = {piso, esc, h};
    } else if (S.sim === "choques"){
      const esc = 40, y = 300;
      E.gravity.y = 0;
      const ma = Math.max(0.5, Math.min(10, +S.ma || 1)), mb = Math.max(0.5, Math.min(10, +S.mb || 1));
      const e = S.tipo === "elastico" ? 1 : 0;
      const o = col => ({friction: 0, frictionAir: 0, frictionStatic: 0, restitution: e, slop: 0.01, render: {fillStyle: col}});
      const ladoA = 30 + 14 * Math.cbrt(ma), ladoB = 30 + 14 * Math.cbrt(mb);
      const A = M.Bodies.rectangle(4 * esc, y - ladoA / 2, ladoA, ladoA, o("#2f86d1")), B = M.Bodies.rectangle(14 * esc, y - ladoB / 2, ladoB, ladoB, o("#d8579b"));
      M.Body.setMass(A, ma); M.Body.setMass(B, mb); M.Body.setInertia(A, Infinity); M.Body.setInertia(B, Infinity);
      M.Composite.add(E.world, [A, B]);
      const vel = v => ({x: (Math.max(-6, Math.min(6, +v || 0))) * esc * DT / 1000, y: 0});
      M.Body.setVelocity(A, vel(S.va)); M.Body.setVelocity(B, vel(S.vb));
      S.cuerpos = {A, B}; S.info = {esc, y, ma, mb, va: Math.max(-6, Math.min(6, +S.va || 0)), vb: Math.max(-6, Math.min(6, +S.vb || 0)), e, chocaron: false};
      M.Events.on(E, "collisionStart", () => { if (!S.info.chocaron){ S.info.chocaron = true; S.info.tc = S.t; } });
    } else {
      const esc = 50, th = Math.max(5, Math.min(60, +S.ang || 30)) * Math.PI / 180, mu = Math.max(0, Math.min(0.8, +S.mu || 0));
      E.gravity.y = 1; E.gravity.scale = G * esc / 1e6;
      const L = 8 * esc, T = 16, fin = {x: 640, y: 420};
      const u = {x: Math.cos(th), y: Math.sin(th)}, nn = {x: Math.sin(th), y: -Math.cos(th)};
      const cx = fin.x - u.x * L / 2, cy = fin.y - u.y * L / 2 - T / 2 * Math.cos(th);
      const rampa = M.Bodies.rectangle(cx, cy, L, T, {isStatic: true, angle: th, friction: 0, frictionStatic: 0, render: {fillStyle: c.muted}});
      const lado = 40, d = -L / 2 + 30, hh = T / 2 + lado / 2 + 0.5;
      const blk = M.Bodies.rectangle(cx + u.x * d + nn.x * hh, cy + u.y * d + nn.y * hh, lado, lado, {angle: th, friction: 0, frictionStatic: 0, frictionAir: 0, restitution: 0, render: {fillStyle: "#2f86d1"}});
      M.Body.setMass(blk, 2); M.Body.setInertia(blk, Infinity);
      const desliza = Math.tan(th) > mu + 1e-9;
      const ini = {x: blk.position.x, y: blk.position.y};
      M.Composite.add(E.world, [rampa, pared(W / 2, 445, W, 20), blk]);
      S.cuerpos = {blk, rampa}; S.info = {esc, th, mu, u, L, lado, desliza, ini, d, fin: false};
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
    render();
    dibujar(); datos();
    botones();
  }

  /* ---------- dibujo ---------- */
  function flecha(ctx, x, y, dx, color, txt, letra){
    if (Math.abs(dx) < 2){ ctx.fillStyle = color; ctx.font = letra; ctx.textAlign = "center"; ctx.fillText(txt, x, y - 6); return; }
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y); ctx.stroke();
    const s = Math.sign(dx);
    ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.lineTo(x + dx - s * 10, y - 6); ctx.lineTo(x + dx - s * 10, y + 6); ctx.closePath(); ctx.fill();
    ctx.font = letra; ctx.textAlign = "center"; ctx.fillText(txt, Math.max(40, Math.min(W - 40, x + dx / 2)), y - 8);
  }
  function dibujar(){
    const M = window.Matter, R = S.ren; if (!R || !S.eng) return;
    M.Render.world(R);
    const ctx = R.context, pr = R.options.pixelRatio || 1, c = col();
    ctx.setTransform(pr, 0, 0, pr, 0, 0);
    /* la letra se agranda cuando el lienzo se ve chico (en el celular), así se lee */
    const k = Math.max(1, W / (R.canvas.getBoundingClientRect().width || W)), fs = (n, b) => `${b ? "600 " : ""}${Math.round(n * k)}px system-ui,sans-serif`;
    ctx.font = fs(14); ctx.fillStyle = c.ink; ctx.textAlign = "left";
    if (S.sim === "caida"){
      const {piso, esc, h} = S.info;
      const xr = 120;
      ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xr, piso); ctx.lineTo(xr, piso - h * esc); ctx.stroke();
      ctx.fillStyle = c.muted; ctx.textAlign = "right"; ctx.font = fs(13);
      for (let q = 0; q <= 4; q++){ const yy = piso - q * h / 4 * esc; ctx.beginPath(); ctx.moveTo(xr - 6, yy); ctx.lineTo(xr + 6, yy); ctx.stroke(); ctx.fillText(`${n2(q * h / 4, 0)} m`, xr - 10, yy + 5 * k); }
      ctx.textAlign = "center"; ctx.fillStyle = c.ink; ctx.font = fs(14, 1);
      S.cuerpos.lista.forEach(o => ctx.fillText(o.c, o.b.position.x, Math.max(16 * k, o.b.position.y - o.r - 8)));
    } else if (S.sim === "choques"){
      const {esc, y} = S.info, {A, B} = S.cuerpos;
      ctx.strokeStyle = c.muted; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, y + 1); ctx.lineTo(W, y + 1); ctx.stroke();
      ctx.fillStyle = c.muted; ctx.textAlign = "center"; ctx.font = fs(13);
      for (let m = 2; m <= 18; m += 2){ ctx.beginPath(); ctx.moveTo(m * esc, y); ctx.lineTo(m * esc, y + 6); ctx.stroke(); ctx.fillText(String(m), m * esc, y + 8 + 14 * k); }
      ctx.textAlign = "right"; ctx.fillText("metros", W - 6, y + 8 + 30 * k);
      const v = b => b.velocity.x / DT * 1000 / esc;
      [[A, "A", S.info.ma, "#2f86d1"], [B, "B", S.info.mb, "#d8579b"]].forEach(([b, n, m, cc]) => {
        const lado = b.bounds.max.y - b.bounds.min.y;
        ctx.fillStyle = "#fff"; ctx.font = fs(16, 1); ctx.textAlign = "center"; ctx.fillText(n, b.position.x, b.position.y + 6 * Math.min(k, 1.6));
        ctx.fillStyle = c.ink; ctx.font = fs(14); ctx.fillText(`${n2(m, 1)} kg`, b.position.x, y + 8 + 52 * k);
        const vv = v(b); flecha(ctx, b.position.x, b.position.y - lado / 2 - 10 - 18 * k, vv * 18, cc, `${n2(vv, 1)} m/s`, fs(14, 1));
      });
    } else {
      const {th, u, desliza} = S.info, {blk} = S.cuerpos;
      const fx = 640, fy = 420;
      ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(fx, fy, 60, Math.PI, Math.PI + th); ctx.stroke();
      ctx.fillStyle = c.ink; ctx.font = fs(16, 1); ctx.textAlign = "right"; ctx.fillText(`${Math.round(th * 180 / Math.PI)}°`, fx - 66, fy - 10);
      if (!desliza){ ctx.textAlign = "center"; ctx.fillStyle = c.acc; ctx.fillText("Se queda quieto", Math.max(120, blk.position.x), Math.max(20 * k, blk.position.y - 40)); }
    }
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
        if (o.tl == null && y < 0.03 && S.t > 0) o.tl = t;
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
        <p class="lp-sim-cta">${!van ? "Con estas velocidades los carritos no se encuentran: probá con A más rápido que B." : S.tipo === "elastico" ? "En un choque elástico se conservan la cantidad de movimiento y la energía cinética." : `En un choque plástico se conserva la cantidad de movimiento, pero se pierde energía cinética: siguen juntos a v = p/(mA+mB) = ${n2(p0 / (ma + mb))} m/s.`}</p>`;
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
      while (S.acc >= DT && k < 6){ window.Matter.Engine.update(S.eng, DT); S.t += DT; S.acc -= DT; k++; }
      if (S.t > 15000 || (S.sim === "choques" && S.cuerpos.A && [S.cuerpos.A, S.cuerpos.B].every(b => b.position.x < -60 || b.position.x > W + 60)) || (S.sim === "plano" && S.info.fin) || (S.sim === "caida" && S.cuerpos.lista && S.cuerpos.lista.every(o => o.tl != null) && S.t > 600)){
        S.corre = false; botones();
      }
    }
    S.ult = ahora;
    dibujar(); datos();
  }
  function botones(){
    const i = document.querySelector('[data-lpsim="iniciar"]'), p = document.querySelector('[data-lpsim="pausa"]'), l = document.querySelector('[data-lpsim="lento"]');
    if (i) i.textContent = S.t > 0 || S.corre ? "Reiniciar" : "Iniciar";
    if (p){ p.disabled = !S.corre; p.textContent = S.pausa ? "Seguir" : "Pausar"; }
    if (l) l.setAttribute("aria-pressed", String(!!S.lento));
    const cv = $id("lp-sim-cv"); if (cv) cv.setAttribute("aria-label", `Simulación: ${SIMS[S.sim]}`);
  }
  async function preparar(){
    const D = $id("lp-sim-datos");
    try { await window.lpLib("matter"); } catch (e) { if (D) D.innerHTML = `<p class="lp-sim-err">No se pudieron cargar las simulaciones. Conectate a internet una vez y volvé a probar.</p>`; return false; }
    if (!S.ren || S.ren.canvas !== $id("lp-sim-cv")) S.ren = null;
    armar();
    return true;
  }
  async function iniciar(){
    if (!window.lpLibLista("matter") && !(await preparar())) return;
    armar();
    S.corre = true; S.pausa = false; S.ult = 0;
    cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(paso);
    botones();
  }
  function abrir(){
    dialogo(); controles();
    try { abrirDialogo("lp-sim"); } catch (e) { const d = $id("lp-sim"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    preparar();
  }
  window.lpSimulaciones = abrir;
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpsim]"); if (!b) return;
    switch (b.dataset.lpsim){
      case "cerrar": try { cerrarDialogo("lp-sim"); } catch (err) { b.closest("dialog").close(); } return;
      case "sim":
        S.sim = b.dataset.lpsimk;
        document.querySelectorAll('[data-lpsim="sim"]').forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        controles(); if (window.lpLibLista("matter")) armar(); return;
      case "tipo":
        S.tipo = b.dataset.lpsimk;
        document.querySelectorAll('[data-lpsim="tipo"]').forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        if (window.lpLibLista("matter")) armar(); return;
      case "iniciar": iniciar(); return;
      case "pausa": S.pausa = !S.pausa; S.ult = 0; botones(); return;
      case "lento": S.lento = !S.lento; botones(); return;
      case "pantalla": window.lpPantalla($id("lp-sim-pantalla")); return;
    }
  });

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
#lp-sim-cv{display:block;width:100%!important;height:auto!important;aspect-ratio:16/9;touch-action:pan-y}
.lp-sim-panel:fullscreen #lp-sim-cv{max-width:calc((100vh - 230px) * 16 / 9);margin:0 auto}
.lp-sim-bot{margin-top:6px}.lp-sim-bot .btn[aria-pressed=true]{background:var(--accent-soft);border-color:var(--accent)}
.lp-sim-ctrl .seg button,.lp-sim-tabs button{white-space:normal;flex-shrink:1;min-width:0}.lp-sim-t th,.lp-sim-t td{overflow-wrap:anywhere}
.lp-sim-datos{margin-top:8px;overflow-x:auto}.lp-sim-t{border-collapse:collapse;width:100%;font-size:14px}.lp-sim-t th,.lp-sim-t td{border-bottom:1px solid var(--line);padding:5px 6px;text-align:left;vertical-align:top}.lp-sim-t tbody th{font-weight:600}
.lp-sim-panel:fullscreen .lp-sim-t,.lp-sim-panel:fullscreen .lp-sim-cta{font-size:18px}
.lp-sim-cta{margin:8px 0 4px;font-size:14px}.lp-sim-err{color:var(--warn);font-weight:600}
@media (max-width:520px){.lp-sim-grid{grid-template-columns:minmax(0,1fr)}}`;
    document.head.appendChild(s);
  }

  window.lpAcceso({id: "btn-sim", nombre: "Simulaciones de física", sub: "Caída libre, choques y plano inclinado para proyectar", refs: ["btn-funciones", "btn-calc", "btn-ruido", "btn-dinam"], junto: "btn-ruido", abrir,
    ruta: {id: "simulaciones", d: "Simulaciones para proyectar: caída libre, choques y plano inclinado, con las cuentas al lado.", p: [[/simulac(ion|iones)|simulador|caida libre|plano inclinado|choques?( elastico| plastico)?|cantidad de movimiento|phet/, 6]]}});
})();
