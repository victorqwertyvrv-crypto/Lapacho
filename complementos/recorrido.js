/* Lapacho: recorrido guiado por la app (desde la versión 290).
   Suma «Recorrido» en «Tus primeros pasos» (pantalla Hoy). Al tocarlo, una ventanita va señalando las
   secciones de abajo (Hoy, Planificar, Mi curso, Carrera y Más) y al final recuerda que todo queda en el celular,
   con «Siguiente», «Anterior» y «Cerrar». Sirve para el docente que abre Lapacho por primera vez.
   Usa Driver.js (lib/driver-…, licencia MIT), que se carga recién al tocar el botón y anda sin conexión.
   No guarda nada ni manda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function") return;
  const visible = el => !!(el && el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");
  /* el mismo botón puede estar en la barra de abajo (celular) o en el menú del costado (computadora) */
  const buscar = sel => () => [...document.querySelectorAll("#tabbar " + sel + ", #sidenav " + sel)].find(visible) || document.body;
  const PASOS = [
    {el: buscar('[data-sec="hoy"]'), t: "Hoy", d: "Tu día: la fecha, los próximos días importantes y los accesos rápidos a lo que más usás."},
    {el: buscar('[data-sec="plan"]'), t: "Planificar", d: "Armás planificaciones de clase, secuencia, proyecto o anual. Con materia, año y tema, Lapacho sugiere el resto."},
    {el: buscar('[data-go="curso"]'), t: "Mi curso", d: "La lista de cada curso: asistencia, notas, libro de temas y lo que tenés que entregar."},
    {el: buscar('[data-go="carrera"]'), t: "Carrera", d: "Tu carrera docente: cargos disponibles, capacitaciones con puntaje, tu legajo, trámites y licencias."},
    {el: buscar('[data-go="mas"]'), t: "Más", d: "Todas las herramientas: juegos para el aula, carteles, fórmulas, cuadros y más. Arriba tenés un buscador."},
    {t: "Todo queda en tu celular",
      d: "Lo que cargás se guarda solo en este celular. Hacé una copia de seguridad de vez en cuando desde «Mis planificaciones»."}
  ];
  async function recorrer(){
    try { await window.lpLib("driver"); } catch (e) { return; }
    const crear = window.driver && window.driver.js && window.driver.js.driver;
    if (typeof crear !== "function") return;
    const quieto = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
    crear({
      animate: !quieto, showProgress: true, allowClose: true, overlayOpacity: 0.55, stagePadding: 6,
      progressText: "{{current}} de {{total}}", nextBtnText: "Siguiente", prevBtnText: "Anterior", doneBtnText: "Listo",
      popoverClass: "lp-rec",
      steps: PASOS.map(p => Object.assign(p.el ? {element: p.el} : {}, {popover: {title: p.t, description: p.d}}))
    }).drive();
  }
  function poner(){
    const cab = document.querySelector("#pri .pri-cab");
    if (!cab || cab.querySelector(".lp-rec-b")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "linkbtn lp-rec-b"; b.textContent = "Recorrido";
    b.addEventListener("click", recorrer);
    const ocultar = cab.querySelector("[data-pri]");
    cab.insertBefore(b, ocultar || null);
  }
  const est = document.createElement("style");
  est.textContent = ".pri-cab .lp-rec-b{margin-left:auto;margin-right:14px;white-space:nowrap}" +
    ".driver-popover.lp-rec{font-family:inherit;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:12px;max-width:300px}" +
    ".driver-popover.lp-rec .driver-popover-title{font-size:17px;font-weight:700}" +
    ".driver-popover.lp-rec .driver-popover-description{font-size:15px;line-height:1.45;color:var(--ink)}" +
    ".driver-popover.lp-rec .driver-popover-progress-text{color:var(--muted)}" +
    ".driver-popover.lp-rec .driver-popover-arrow{border-color:var(--surface)}" +
    ".driver-popover.lp-rec .driver-popover-footer button{min-height:40px;padding:6px 12px;font-size:15px;text-shadow:none;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}" +
    ".driver-popover.lp-rec .driver-popover-footer .driver-popover-next-btn{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}" +
    ".driver-popover.lp-rec .driver-popover-close-btn{width:40px;height:40px;color:var(--muted)}";
  document.head.appendChild(est);
  poner();
  new MutationObserver(poner).observe(document.body, {childList: true, subtree: true});
})();
