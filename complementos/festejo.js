/* Lapacho: festejo en los juegos (desde la versión 153).
   Cuando un equipo gana en el «Juego de preguntas» o en la «Ruleta de temas», cuando completan el «Abecedario del
   tema», adivinan en «Adiviná la palabra» o un cartón hace bingo, caen papelitos de colores sobre la pantalla.
   Usa canvas-confetti (lib/confetti-…, licencia ISC), que se carga cuando hace falta y anda sin conexión.
   - Si el teléfono tiene pedido «reducir movimiento», no hay papelitos.
   - Se puede apagar con el botón «Sin papelitos» que aparece en el festejo; vale mientras la app está abierta.
   No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function") return;
  const $id = id => document.getElementById(id);
  /* textos que ponen los juegos cuando alguien gana */
  const GANA = /¡Ganó el|Ganó el equipo|¡Completaron el abecedario|¡Adivinaron!|¡Bingo! Está completo/;
  const vistos = new WeakSet();
  let apagado = false, ultimo = 0, ultTexto = "";
  const quieto = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };

  async function festejar(dentro){
    if (apagado || quieto() || Date.now() - ultimo < 2500) return;
    ultimo = Date.now();
    try { await window.lpLib("confetti"); } catch (e) { return; }
    /* el lienzo va adentro de lo que esté a pantalla completa, o del diálogo abierto, así se ve encima */
    const cont = document.fullscreenElement || (dentro && dentro.closest("dialog[open]")) || document.querySelector("dialog[open]") || document.body;
    const cv = document.createElement("canvas");
    cv.className = "lp-fes-cv"; cv.setAttribute("aria-hidden", "true");
    cont.appendChild(cv);
    const tiro = window.confetti.create(cv, {resize: true, useWorker: false, disableForReducedMotion: true});
    const COL = ["#1f6b52", "#d8579b", "#2f86d1", "#e0a10f", "#8a5cd1", "#62bf98"];
    const fin = Date.now() + 1800;
    (function rafaga(){
      tiro({particleCount: 6, angle: 60, spread: 60, origin: {x: 0, y: 0.75}, colors: COL, ticks: 260});
      tiro({particleCount: 6, angle: 120, spread: 60, origin: {x: 1, y: 0.75}, colors: COL, ticks: 260});
      if (Date.now() < fin) requestAnimationFrame(rafaga);
    })();
    tiro({particleCount: 90, spread: 100, startVelocity: 45, origin: {x: 0.5, y: 0.55}, colors: COL, ticks: 300});
    const b = boton(cont);
    /* si el juego se repinta y se lleva el lienzo o el botón, se vuelven a poner donde se vean */
    const vigila = setInterval(() => {
      const donde = document.fullscreenElement || document.querySelector("dialog[open]") || document.body;
      if (!cv.isConnected && !apagado) donde.appendChild(cv);
      if (b && !b.isConnected && !apagado) donde.appendChild(b);
    }, 250);
    setTimeout(() => { clearInterval(vigila); try { tiro.reset(); } catch (e) {} cv.remove(); if (b) b.remove(); }, 6000);
  }
  function boton(cont){
    if ($id("lp-fes-off")) return $id("lp-fes-off");
    const b = document.createElement("button");
    b.type = "button"; b.id = "lp-fes-off"; b.className = "btn btn-sm lp-fes-off"; b.textContent = "Sin papelitos";
    b.addEventListener("click", () => { apagado = true; document.querySelectorAll(".lp-fes-cv").forEach(c => c.remove()); b.remove(); try { if (typeof toast === "function") toast("Listo, sin papelitos mientras la app esté abierta."); } catch (e) {} });
    cont.appendChild(b);
    return b;
  }
  window.lpFestejar = festejar;
  window.lpFestejoApagado = () => apagado;

  function revisar(nodos){
    for (const n of nodos){
      if (!n || n.nodeType !== 1) continue;
      if (n.closest && n.closest("#lp-fes-off, .lp-fes-cv")) continue;
      const t = n.textContent || "";
      if (!GANA.test(t)) continue;
      /* el elemento más chico que tiene el texto, para no festejar dos veces lo mismo */
      let el = n;
      const hijos = () => [...el.children].filter(c => GANA.test(c.textContent || ""));
      for (let h = hijos(); h.length === 1; h = hijos()) el = h[0];
      if (vistos.has(el)) continue;
      vistos.add(el);
      /* el mismo resultado repintado (por ejemplo al pasar a pantalla completa) no se festeja otra vez */
      const clave = (el.textContent || "").trim().slice(0, 160);
      if (clave === ultTexto && Date.now() - ultimo < 90000) continue;
      ultTexto = clave;
      if (!el.getClientRects().length) continue;
      festejar(el);
      return;
    }
  }
  let cola = [], pend = false;
  new MutationObserver(ms => {
    ms.forEach(m => m.addedNodes.forEach(n => cola.push(n.nodeType === 3 ? n.parentElement : n)));
    if (pend) return; pend = true;
    requestAnimationFrame(() => { pend = false; const c = cola; cola = []; revisar(c); });
  }).observe(document.body, {childList: true, subtree: true});

  if (!$id("lp-fes-css")){
    const s = document.createElement("style"); s.id = "lp-fes-css";
    s.textContent = `.lp-fes-cv{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000}
.lp-fes-off{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483001;box-shadow:0 4px 14px #0003}`;
    document.head.appendChild(s);
  }
})();
