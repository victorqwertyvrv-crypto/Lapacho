/* Lapacho: leer un QR con la cámara (desde la versión 152 aligerada).
   Suma «Leer un QR con la cámara» en «Abrir preguntas de un colega» y en Herramientas. La cámara se usa dentro
   de la app con jsQR (lib/jsqr-…, licencia Apache 2.0): la imagen no se guarda ni se manda a ningún lado.
   - Si el QR es un enlace de Lapacho (preguntas o planificación de un colega, práctica de preguntas o de
     palabras), se abre ahí mismo, sin copiar ni pegar.
   - Si es un código de preguntas, se pega en «Abrir preguntas de un colega».
   - Si es otra dirección o un texto, se muestra para copiarlo; Lapacho no abre sitios de afuera por su cuenta.
   No guarda nada. Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function" || typeof abrirDialogo !== "function") return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const Q = {stream: null, raf: 0, cv: null, fin: null, destino: ""};

  function dialogo(){
    let d = $id("lp-lqr");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "lp-lqr"; d.className = "lp-lqr"; d.setAttribute("aria-labelledby", "lp-lqr-t");
    d.innerHTML = `<div class="lp-lqr-in"><div class="lp-lqr-top"><h2 id="lp-lqr-t">Leer un QR</h2><button type="button" class="btn btn-sm" data-lqr="cerrar">Cerrar</button></div>
      <div class="lp-lqr-c" id="lp-lqr-c"></div></div>`;
    document.body.appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("close", parar);
    d.addEventListener("cancel", () => parar());
    return d;
  }
  function pintarCamara(){
    $id("lp-lqr-c").innerHTML = `<div class="lp-lqr-vid"><video id="lp-lqr-v" playsinline muted></video><div class="lp-lqr-marco" aria-hidden="true"></div></div>
      <p class="lp-lqr-est" id="lp-lqr-est" role="status">Abriendo la cámara…</p>
      <p class="hint">Apuntá al QR y mantené el celular quieto. La imagen no se guarda ni se envía.</p>`;
  }
  async function abrir(destino){
    Q.destino = destino || "";
    const d = dialogo(); pintarCamara();
    if (!d.open){ try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ error("Este navegador no deja usar la cámara. Probá con Chrome."); return; }
    try { await window.lpLib("jsqr"); } catch (e) { error("No se pudo cargar el lector de QR. Conectate a internet una vez y volvé a probar."); return; }
    try {
      Q.stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: "environment"}, width: {ideal: 1280}, height: {ideal: 720}}, audio: false});
    } catch (e) {
      error(e && e.name === "NotAllowedError" ? "Lapacho no tiene permiso para usar la cámara. Activalo en los permisos del sitio y volvé a probar." : "No se pudo abrir la cámara.");
      return;
    }
    if (!d.open){ parar(); return; }
    const v = $id("lp-lqr-v"); if (!v){ parar(); return; }
    v.srcObject = Q.stream;
    try { await v.play(); } catch (e) {}
    const est = $id("lp-lqr-est"); if (est) est.textContent = "Buscando un QR…";
    Q.cv = Q.cv || document.createElement("canvas");
    const ctx = Q.cv.getContext("2d", {willReadFrequently: true});
    const paso = () => {
      if (!Q.stream) return;
      if (v.readyState >= 2 && v.videoWidth){
        /* se analiza a un tamaño moderado: alcanza para leer y no calienta el celular */
        const k = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight));
        const w = Math.round(v.videoWidth * k), h = Math.round(v.videoHeight * k);
        Q.cv.width = w; Q.cv.height = h;
        ctx.drawImage(v, 0, 0, w, h);
        const img = ctx.getImageData(0, 0, w, h);
        const r = window.jsQR(img.data, w, h, {inversionAttempts: "dontInvert"});
        if (r && r.data){ leido(r.data); return; }
      }
      Q.raf = requestAnimationFrame(paso);
    };
    Q.raf = requestAnimationFrame(paso);
  }
  function parar(){
    if (Q.raf) cancelAnimationFrame(Q.raf); Q.raf = 0;
    if (Q.stream){ Q.stream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} }); Q.stream = null; }
    const v = $id("lp-lqr-v"); if (v) v.srcObject = null;
  }
  function error(msg){
    parar();
    const c = $id("lp-lqr-c"); if (!c) return;
    c.innerHTML = `<p class="lp-lqr-err" role="alert">${esc(msg)}</p><div class="cur-bar"><button type="button" class="btn btn-primary" data-lqr="otra">Probar de nuevo</button></div>`;
  }
  /* qué es lo que se leyó */
  function esLapacho(t){
    try {
      const u = new URL(t, location.href);
      const aca = new URL(location.href);
      if (u.origin !== aca.origin || u.pathname.replace(/index\.html$/, "") !== aca.pathname.replace(/index\.html$/, "")) return "";
      return /^#\//.test(u.hash) ? u.hash : "";
    } catch (e) { return ""; }
  }
  function leido(t){
    parar();
    t = String(t).trim();
    if (navigator.vibrate) try { navigator.vibrate(60); } catch (e) {}
    const hash = esLapacho(t);
    if (hash){
      cerrar();
      if (location.hash === hash){ try { history.replaceState(history.state, "", location.pathname + location.search); } catch (e) {} }
      location.hash = hash;
      return;
    }
    const cod = /^(?:.*#\/(?:preguntas|practica)\/)?(P[01]\.[A-Za-z0-9_-]{4,})$/.exec(t);
    if (cod){
      cerrar();
      if (typeof window.lpBancoCompartir === "function"){
        window.lpBancoCompartir("recibir");
        setTimeout(() => { const ta = $id("lp-bco-txt"); if (ta){ ta.value = cod[1]; const b = document.querySelector('#lp-bco [data-bco="leer"]'); if (b) b.click(); } }, 80);
      }
      return;
    }
    const url = /^https?:\/\//i.test(t);
    $id("lp-lqr-c").innerHTML = `<p>${url ? "El QR tiene una dirección que no es de Lapacho:" : "El QR dice:"}</p>
      <p class="lp-lqr-txt">${esc(t)}</p>
      ${url ? `<p class="hint">Lapacho no abre sitios de afuera por su cuenta. Si confiás en quien te lo dio, copiala y abrila en el navegador.</p>` : ""}
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-lqr="copiar">Copiar</button><button type="button" class="btn" data-lqr="otra">Leer otro QR</button></div>`;
    Q.fin = t;
  }
  function cerrar(){ parar(); const d = $id("lp-lqr"); if (d && d.open) d.close(); }
  async function clic(e){
    const b = e.target.closest("[data-lqr]"); if (!b) return;
    switch (b.dataset.lqr){
      case "cerrar": cerrar(); return;
      case "otra": abrir(Q.destino); return;
      case "copiar": {
        let ok = false;
        try { if (navigator.clipboard && window.isSecureContext){ await navigator.clipboard.writeText(Q.fin || ""); ok = true; } } catch (err) {}
        if (!ok) try { ok = typeof copyTextFallback === "function" && !!copyTextFallback(Q.fin || ""); } catch (err) {}
        aviso(ok ? "Copiado." : "No se pudo copiar.");
        return;
      }
    }
  }
  window.lpLeerQR = abrir;

  /* botón en «Abrir preguntas de un colega» */
  function enRecibir(){
    const ta = $id("lp-bco-txt"); if (!ta) return;
    const bar = ta.parentElement && ta.parentElement.querySelector('[data-bco="leer"]');
    if (!bar || bar.parentElement.querySelector("[data-lqr-abrir]")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-sm"; b.dataset.lqrAbrir = "1"; b.textContent = "Leer el QR con la cámara";
    bar.parentElement.appendChild(b);
    b.addEventListener("click", () => abrir("banco"));
  }
  let pend = false;
  new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; enRecibir(); }); }).observe(document.body, {childList: true, subtree: true});

  /* acceso en Herramientas, junto a «Compartir» del banco o a «Recomendar» */
  const REF = ["btn-actos", "btn-recomendar", "btn-qr"];
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-leerqr"] = LP_IC_ID["btn-qr"] || LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object"){ const r = REF.find(x => LP_GR_ID[x]); if (r) LP_GR_ID["btn-leerqr"] = LP_GR_ID[r]; } } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => REF.some(x => ids.includes(x))); if (g && !g[1].includes("btn-leerqr")){ const r = REF.find(x => g[1].includes(x)); g[1].splice(g[1].indexOf(r) + 1, 0, "btn-leerqr"); } } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "leerqr")) CT_RUTAS.push({id: "leerqr", t: "Leer un QR con la cámara", d: "Abre en Lapacho las preguntas, planificaciones o prácticas que te pasan por QR, sin copiar ni pegar.", a: () => abrir(), p: [[/(leer|escanear|abrir) (un |el )?(codigo )?qr|qr con la camara|camara.*qr/, 6]]}); } catch (e) {}
  /* va en el menú de Herramientas (de ahí sale «Más» en el celular), no en el menú «Copiar» de la hoja */
  const refBtn = () => REF.map(x => $id(x)).find(b => b && b.getAttribute("role") === "menuitem" && b.closest("#m-herr"));
  if (refBtn() && !$id("btn-leerqr")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-leerqr";
    m.innerHTML = `<b>Leer un QR</b><small>Abrí con la cámara lo que te pasan por QR</small>`;
    refBtn().insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const SN = $id("sidenav"); if (!SN || SN.querySelector('[data-proxy="btn-leerqr"]') || !$id("btn-leerqr")) return;
    const a = REF.map(x => SN.querySelector(`[data-proxy="${x}"]`)).find(Boolean); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-leerqr"; n.textContent = "Leer un QR";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  new MutationObserver(() => sidenav()).observe($id("app") || document.body, {childList: true});

  if (!$id("lp-lqr-css")){
    const s = document.createElement("style"); s.id = "lp-lqr-css";
    s.textContent = `dialog.lp-lqr{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:var(--surface,#fff);color:var(--ink,#111)}
dialog.lp-lqr::backdrop{background:#000}
.lp-lqr-in{display:flex;flex-direction:column;height:100%}
.lp-lqr-top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line,#ccc)}.lp-lqr-top h2{font-size:1.1rem;margin:0}
.lp-lqr-c{flex:1;overflow:auto;padding:14px;max-width:40em;width:100%;margin:0 auto;box-sizing:border-box}
.lp-lqr-vid{position:relative;width:100%;max-width:520px;margin:0 auto;aspect-ratio:3/4;background:#000;border-radius:14px;overflow:hidden}
.lp-lqr-vid video{width:100%;height:100%;object-fit:cover;display:block}
.lp-lqr-marco{position:absolute;inset:18%;border:4px solid rgba(255,255,255,.9);border-radius:16px;box-shadow:0 0 0 999px rgba(0,0,0,.35)}
.lp-lqr-est{font-weight:700;text-align:center;margin:10px 0 4px}
.lp-lqr-err{color:var(--warn);font-weight:700}
.lp-lqr-txt{font-family:ui-monospace,monospace;background:var(--surface-2);border:1px solid var(--line);border-radius:8px;padding:8px 10px;overflow-wrap:anywhere;word-break:break-all}`;
    document.head.appendChild(s);
  }
})();
