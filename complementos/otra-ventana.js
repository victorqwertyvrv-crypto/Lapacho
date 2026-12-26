/* Lapacho: aviso cuando la aplicación está abierta en dos ventanas (desde la versión 152 aligerada).
   Lapacho guarda todo en el celular y cada ventana trabaja con su propia copia en memoria: si está abierta
   en dos pestañas, o en la aplicación instalada y en el navegador a la vez, la ventana que guarda último
   borra lo que se hizo en la otra. Este complemento se da cuenta cuando otra ventana cambió los datos,
   muestra un aviso con «Recargar» y, hasta recargar, no deja que esta ventana escriba encima.
   No guarda nada propio ni manda nada: solo compara lo que hay guardado en el celular.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (!document.getElementById("app")) return;
  let ls;
  try { ls = window.localStorage; ls.getItem("x"); } catch (e) { return; }

  /* Claves con datos del docente. Quedan afuera las que la app toca sola al abrir (preferencias,
     registro de errores, contadores de uso, avisos vistos) y las de la cuenta opcional (lapacho-cuenta…): la sesión se renueva sola y no tiene
     datos de la planificación ni de los cursos, así que no avisan sin motivo. */
  const FUERA = new Set([
    "planificador-preferencias-v1", "planificador-errores-v1", "planificador-uso-v1",
    "planificador-pin-intentos", "planificador-novedades-visto", "planificador-version-datos",
    "planificador-bienvenida-v1", "planificador-prueba", "lapacho-actividad-v1", "lapacho-bienvenida",
    "lapacho-ruido-limite"
  ]);
  const vigilada = k => typeof k === "string" && /^(planificador|lapacho)-/.test(k) && !FUERA.has(k) && !/^lapacho-cuenta(-|$)/.test(k);

  /* Huella corta de cada valor (FNV-1a), para no tener copias enteras en memoria. */
  function huella(s){
    if (s == null) return "-";
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(36) + ":" + s.length;
  }
  const conocidas = new Map();
  function leerTodo(){
    const m = new Map();
    for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (vigilada(k)) m.set(k, huella(ls.getItem(k))); }
    return m;
  }
  leerTodo().forEach((v, k) => conocidas.set(k, v));

  let vieja = false, avisada = false, bloqueos = 0, ultToast = 0;

  /* Las escrituras de esta ventana actualizan la huella; con datos viejos, no se escriben. */
  const proto = Storage.prototype;
  const setOrig = proto.setItem, removeOrig = proto.removeItem, clearOrig = proto.clear;
  proto.setItem = function(k, v){
    if (this === ls && vigilada(String(k))) {
      if (vieja) { bloqueos++; mostrar(true); return; }
      setOrig.call(this, k, v);
      conocidas.set(String(k), huella(String(v)));
      return;
    }
    return setOrig.call(this, k, v);
  };
  proto.removeItem = function(k){
    if (this === ls && vigilada(String(k))) {
      if (vieja) { bloqueos++; mostrar(true); return; }
      removeOrig.call(this, k);
      conocidas.delete(String(k));
      return;
    }
    return removeOrig.call(this, k);
  };
  proto.clear = function(){
    if (this === ls) { clearOrig.call(this); conocidas.clear(); return; }
    return clearOrig.call(this);
  };

  function marcar(){
    if (vieja) return;
    vieja = true;
    mostrar(false);
  }

  /* Otra ventana guardó: el navegador avisa con el evento «storage». */
  window.addEventListener("storage", e => {
    if (e.storageArea && e.storageArea !== ls) return;
    if (e.key === null) { marcar(); return; }
    if (!vigilada(e.key) || e.oldValue === e.newValue) return;
    marcar();
  });

  /* Si el celular congeló esta ventana mientras se usaba la otra, el aviso puede no llegar:
     al volver se comparan las huellas. */
  function revisar(){
    if (vieja || document.visibilityState === "hidden") return;
    const ahora = leerTodo();
    let distinto = false;
    ahora.forEach((v, k) => { if (conocidas.get(k) !== v) distinto = true; });
    conocidas.forEach((v, k) => { if (!ahora.has(k)) distinto = true; });
    if (distinto) marcar();
  }
  document.addEventListener("visibilitychange", revisar);
  window.addEventListener("focus", revisar);
  window.addEventListener("pageshow", e => { if (e.persisted) revisar(); });

  /* ---------- aviso ---------- */
  const css = document.createElement("style");
  css.id = "lp-ov-css";
  css.textContent = `
#lp-ov{position:fixed;left:12px;right:12px;top:12px;z-index:2147483000;max-width:560px;margin:0 auto;
  background:var(--surface,#fff);color:var(--ink,#18211d);border:2px solid #b45309;border-radius:14px;
  box-shadow:0 8px 28px rgba(0,0,0,.28);padding:14px 16px;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;font-size:1rem;line-height:1.45}
#lp-ov h2{margin:0 0 6px;font-size:1.08rem;line-height:1.3}
#lp-ov p{margin:0 0 10px}
#lp-ov .lp-ov-acc{display:flex;flex-wrap:wrap;gap:8px}
#lp-ov button{min-height:44px;padding:8px 16px;border-radius:10px;font:inherit;font-weight:700;cursor:pointer}
#lp-ov .lp-ov-si{background:#b45309;color:#fff;border:0}
#lp-ov .lp-ov-no{background:transparent;color:inherit;border:1px solid currentColor}
#lp-ov.lp-ov-pulso{animation:lpOvPulso .5s ease 2}
@keyframes lpOvPulso{50%{transform:scale(1.02)}}
@media (prefers-reduced-motion:reduce){#lp-ov.lp-ov-pulso{animation:none}}
`;
  document.head.appendChild(css);

  function mostrar(porBloqueo){
    let d = document.getElementById("lp-ov");
    if (!d) {
      d = document.createElement("div");
      d.id = "lp-ov";
      d.setAttribute("role", "alertdialog");
      d.setAttribute("aria-labelledby", "lp-ov-t");
      d.setAttribute("aria-describedby", "lp-ov-d");
      d.innerHTML = `<h2 id="lp-ov-t">Lapacho está abierto en otra ventana</h2>
<p id="lp-ov-d">Ahí se guardaron cambios. Recargá esta para verlos. Hasta que recargues, lo que hagas acá no se guarda, así no se pierde lo de la otra.</p>
<div class="lp-ov-acc"><button type="button" class="lp-ov-si" data-lpov="recargar">Recargar</button><button type="button" class="lp-ov-no" data-lpov="despues">Más tarde</button></div>`;
      d.addEventListener("click", e => {
        const b = e.target.closest("[data-lpov]");
        if (!b) return;
        if (b.dataset.lpov === "recargar") { location.reload(); return; }
        d.hidden = true;
      });
      document.body.appendChild(d);
    }
    if (porBloqueo && d.hidden === false && avisada) {
      d.classList.remove("lp-ov-pulso"); void d.offsetWidth; d.classList.add("lp-ov-pulso");
    }
    /* con un diálogo abierto, lo de afuera queda tapado y no se puede tocar: el aviso va adentro */
    const dm = [...document.querySelectorAll("dialog[open]")].filter(x => x.matches(":modal")).pop() || document.body;
    if (d.parentNode !== dm) dm.appendChild(d);
    d.hidden = false;
    if (!avisada) { avisada = true; try { d.querySelector(".lp-ov-si").focus({preventScroll: true}); } catch (e) {} }
    else if (porBloqueo && Date.now() - ultToast > 8000) { ultToast = Date.now(); try { toast("No se guardó: recargá Lapacho para seguir sin pisar los cambios de la otra ventana."); } catch (e) {} }
  }

  /* «reconocer»: Lapacho recuperó datos de su base interna; no fue otra ventana. */
  window.lpOtraVentana = { reconocer: () => { if (!vieja) { conocidas.clear(); leerTodo().forEach((v, k) => conocidas.set(k, v)); } }, estado: () => ({ vieja, bloqueos, vigiladas: conocidas.size }) };
})();
