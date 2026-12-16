/* Lapacho: medidor de ruido del aula (desde la versión 152 aligerada).
   Suma «Medidor de ruido» en Herramientas, en «En el aula», y en las herramientas del modo aula.
   Es la idea de Bouncy Balls, Too Noisy o el medidor de ClassDojo, hecha dentro de Lapacho: el celular o la
   computadora escucha el volumen del aula y lo muestra en pantalla completa en verde, amarillo o rojo,
   con un límite que el docente ajusta y un contador del tiempo en calma.
   Usa el micrófono solo para medir el volumen en el momento: no graba, no guarda y no envía audio
   (no hay MediaRecorder ni conexión a ningún servidor). Al cerrar, apaga el micrófono.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && document.getElementById("btn-preg");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const PREF = "lapacho-ruido-limite";
  const R = {stream: null, ctx: null, raf: 0, nivel: 0, limite: 60, calma: 0, ultimo: 0, lock: null, estado: ""};
  try { const l = +localStorage.getItem(PREF); if (l >= 20 && l <= 95) R.limite = l; } catch (e) {}
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function dialogo(){
    let d = $id("lp-ruido");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "lp-ruido"; d.className = "lp-ruido"; d.setAttribute("aria-labelledby", "lp-ruido-t");
    d.innerHTML = `<div class="lp-ruido-in">
      <div class="lp-ruido-top"><h2 id="lp-ruido-t">Ruido del aula</h2><button type="button" class="btn btn-sm" data-ruido="cerrar">Cerrar</button></div>
      <div class="lp-ruido-c" id="lp-ruido-c" data-e="">
        <div class="lp-ruido-medidor" aria-hidden="true"><i id="lp-ruido-bar"></i><b id="lp-ruido-lim"></b></div>
        <p class="lp-ruido-msg" id="lp-ruido-msg" aria-live="polite">Preparando el micrófono…</p>
        <p class="lp-ruido-calma">Tiempo en calma: <b id="lp-ruido-calma">0:00</b></p>
      </div>
      <div class="lp-ruido-aj"><label for="lp-ruido-r">Límite</label><input type="range" id="lp-ruido-r" min="20" max="95" step="5" value="${R.limite}"><span class="hint">Más a la derecha, permite más ruido.</span></div>
      <p class="hint lp-ruido-priv">Lapacho solo mide el volumen en este momento. No graba, no guarda y no envía audio. Al cerrar, apaga el micrófono.</p>
    </div>`;
    /* va en body y no en #app: se redibuja muchas veces por segundo y no tiene que despertar a los observadores de la app */
    document.body.appendChild(d);
    d.addEventListener("click", e => { const b = e.target.closest("[data-ruido]"); if (b && b.dataset.ruido === "cerrar") d.close(); });
    d.addEventListener("input", e => { if (e.target.id === "lp-ruido-r"){ R.limite = +e.target.value; try { localStorage.setItem(PREF, String(R.limite)); } catch (err) {} dibujar(); } });
    d.addEventListener("close", parar);
    return d;
  }

  function parar(){
    cancelAnimationFrame(R.raf); R.raf = 0;
    try { if (R.stream) R.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    try { if (R.ctx) R.ctx.close(); } catch (e) {}
    try { if (R.lock) R.lock.release(); } catch (e) {}
    R.stream = R.ctx = R.lock = null; R.estado = "";
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  }

  function dibujar(){
    const bar = $id("lp-ruido-bar"), lim = $id("lp-ruido-lim"), c = $id("lp-ruido-c"), msg = $id("lp-ruido-msg"), ca = $id("lp-ruido-calma");
    if (!bar) return;
    const n = Math.round(R.nivel), e = n >= R.limite ? "rojo" : n >= R.limite * 0.8 ? "amarillo" : "verde";
    bar.style.height = Math.max(2, n) + "%";
    lim.style.bottom = R.limite + "%";
    if (c.dataset.e !== e){
      c.dataset.e = e;
      msg.textContent = e === "rojo" ? "Demasiado ruido" : e === "amarillo" ? "Bajemos un poco" : "Muy bien";
    }
    const t = mmss(R.calma); if (ca.textContent !== t) ca.textContent = t;
  }

  async function empezar(){
    const msg = $id("lp-ruido-msg");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !(window.AudioContext || window.webkitAudioContext)){
      msg.textContent = "Este navegador no permite usar el micrófono. Probá con Chrome."; return;
    }
    try {
      R.stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}, video: false});
    } catch (e) {
      msg.textContent = "No se pudo usar el micrófono. Revisá que Lapacho tenga permiso en el navegador (el candado junto a la dirección) y volvé a abrirlo.";
      return;
    }
    if (!$id("lp-ruido").open){ parar(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    R.ctx = new AC();
    const src = R.ctx.createMediaStreamSource(R.stream), an = R.ctx.createAnalyser();
    an.fftSize = 1024; src.connect(an);
    const buf = new Float32Array(an.fftSize);
    try { if (navigator.wakeLock) R.lock = await navigator.wakeLock.request("screen"); } catch (e) {}
    R.estado = "midiendo"; R.calma = 0; R.ultimo = performance.now();
    const paso = ahora => {
      if (!R.ctx) return;
      if (an.getFloatTimeDomainData) an.getFloatTimeDomainData(buf);
      else { const b8 = new Uint8Array(an.fftSize); an.getByteTimeDomainData(b8); for (let i = 0; i < b8.length; i++) buf[i] = (b8[i] - 128) / 128; }
      let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
      const db = 20 * Math.log10(Math.sqrt(s / buf.length) || 1e-8);
      const v = Math.max(0, Math.min(100, (db + 65) / 55 * 100));
      R.nivel = R.nivel * 0.85 + v * 0.15;
      const dt = (ahora - R.ultimo) / 1000; R.ultimo = ahora;
      if (R.nivel < R.limite * 0.8) R.calma += Math.min(dt, 0.5);
      dibujar();
      R.raf = requestAnimationFrame(paso);
    };
    R.raf = requestAnimationFrame(paso);
  }

  function abrir(){
    const d = dialogo();
    R.nivel = 0; R.calma = 0;
    $id("lp-ruido-c").dataset.e = ""; $id("lp-ruido-msg").textContent = "Preparando el micrófono…";
    dibujar();
    if (!d.open){ if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    try { if (d.requestFullscreen) d.requestFullscreen().catch(() => {}); } catch (e) {}
    empezar();
  }
  window.lpRuido = abrir;
  window.lpRuidoEstado = () => ({midiendo: R.estado === "midiendo", nivel: R.nivel, limite: R.limite, pistas: R.stream ? R.stream.getTracks().filter(t => t.readyState === "live").length : 0});

  if (!$id("lp-ruido-css")){
    const s = document.createElement("style"); s.id = "lp-ruido-css";
    s.textContent = `dialog.lp-ruido{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--bg,#fff);color:var(--text,#111)}
dialog.lp-ruido::backdrop{background:rgba(0,0,0,.6)}
.lp-ruido-in{display:flex;flex-direction:column;height:100%;padding:max(12px,env(safe-area-inset-top)) 16px max(12px,env(safe-area-inset-bottom));box-sizing:border-box;gap:8px;overflow:auto}
.lp-ruido-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.lp-ruido-top h2{margin:0;font-size:1.1em}
.lp-ruido-c{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-radius:18px;min-height:220px;transition:background .3s;background:var(--accent-soft,#e8f2ec)}
.lp-ruido-c[data-e=verde]{background:#d9f0e1;color:#0f3d24}.lp-ruido-c[data-e=amarillo]{background:#fff1bf;color:#4d3800}.lp-ruido-c[data-e=rojo]{background:#ffd5cc;color:#5c1405}
.lp-ruido-medidor{position:relative;width:min(34vw,120px);height:min(46dvh,340px);border-radius:16px;border:3px solid currentColor;overflow:hidden;background:rgba(255,255,255,.55)}
.lp-ruido-medidor i{position:absolute;left:0;right:0;bottom:0;background:currentColor;opacity:.75;transition:height .1s linear}
.lp-ruido-medidor b{position:absolute;left:-2px;right:-2px;height:0;border-top:4px dashed currentColor}
.lp-ruido-msg{font-size:clamp(1.6em,7vw,3.2em);font-weight:700;margin:0;text-align:center;overflow-wrap:anywhere}
.lp-ruido-calma{margin:0;font-size:1.2em}
.lp-ruido-aj{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}.lp-ruido-aj input{flex:1 1 160px;min-height:44px}
.lp-ruido-priv{margin:0}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos ---------- */
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-ruido"] = LP_IC_ID["btn-sinvoz"] || LP_IC_ID["btn-dinam"] || "aula"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-dinam"]) LP_GR_ID["btn-ruido"] = LP_GR_ID["btn-dinam"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-dinam")); if (g && !g[1].includes("btn-ruido")) g[1].splice(g[1].indexOf("btn-dinam") + 1, 0, "btn-ruido"); } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "ruido")) CT_RUTAS.push({id: "ruido", t: "Medidor de ruido", d: "El volumen del aula en pantalla completa, en verde, amarillo o rojo. No graba.", a: () => abrir(), p: [[/ruido|bullicio|gritan|mucho (lio|barullo)|volumen del aula|silencio|semaforo de(l)? (ruido|voz)/, 6]]}); } catch (e) {}

  const ref = $id("btn-dinam");
  if (ref && !$id("btn-ruido")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-ruido";
    m.innerHTML = `<b>Medidor de ruido</b><small>Verde, amarillo o rojo en pantalla completa. No graba</small>`;
    ref.insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const S = $id("sidenav"); if (!S || S.querySelector('[data-proxy="btn-ruido"]')) return;
    const a = S.querySelector('[data-proxy="btn-dinam"]'); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-ruido"; n.textContent = "Medidor de ruido";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(S); } catch (e) {}
  }
  /* en el modo aula, junto a «Elegir al azar» */
  function enAula(){
    const az = document.querySelector('[data-aact="azar"]'); if (!az) return;
    const sec = az.closest("section.herr"); if (!sec || !sec.parentElement || sec.parentElement.querySelector(".lp-ruido-sec")) return;
    sec.parentElement.insertAdjacentHTML("beforeend", `<section class="herr lp-ruido-sec"><h3>Medidor de ruido</h3><p class="hint">Verde, amarillo o rojo en pantalla completa. No graba ni envía audio.</p><button type="button" class="btn" data-lpruido>Medir el ruido</button></section>`);
  }
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-lpruido]")) abrir(); });
  sidenav(); enAula();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); enAula(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
