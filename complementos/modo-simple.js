/* Lapacho: modo simple (desde la versión 148).
   Cada docente elige qué grupos de herramientas ve en «Más» (y en el menú lateral de la computadora). Lo que oculta
   sigue a mano: el buscador de herramientas lo muestra todo mientras escribís, y «Mostrar todo» lo vuelve atrás.
   La elección se guarda en este navegador (lp-simple-v1) y no toca las planificaciones ni los datos del curso.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. Usa los grupos que
   define la app (HOJA_GRUPOS); si la app cambia y no los encuentra, no hace nada. */
(function(){
  "use strict";
  const CLAVE = "lp-simple-v1";
  const grupos = () => typeof HOJA_GRUPOS !== "undefined" && Array.isArray(HOJA_GRUPOS) ? HOJA_GRUPOS : [];
  const leer = () => { try { const p = JSON.parse(localStorage.getItem(CLAVE) || "null"); return p && typeof p === "object" ? {ocultos: Array.isArray(p.ocultos) ? p.ocultos.filter(x => typeof x === "string") : [], visto: !!p.visto} : {ocultos: [], visto: false}; } catch (e) { return {ocultos: [], visto: false}; } };
  const guardar = p => { try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch (e) {} };
  const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  let pref = leer(), eligiendo = false;

  const css = document.createElement("style");
  css.textContent = `
#hoja-l:not(.buscando) .hoja-d.lp-oculto{display:none}
html:not(.lp-sn-buscando) .sn-i.lp-oculto{display:none}
.lp-simple{margin:8px 0 12px;padding:12px 14px;border:1px solid var(--line);border-radius:var(--radius-m,12px);background:var(--surface);color:var(--ink);font-size:14px}
.lp-simple p{margin:0 0 8px}
.lp-simple b{font-weight:600}
.lp-simple .lp-acc{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-top:8px}
.lp-simple .lp-acc:first-child{margin-top:0}
.lp-simple.lp-solo{padding:0 14px;border:0;background:none}
.lp-simple .lp-op{display:block;width:100%}
.lp-simple .lp-op label{display:flex;width:100%;margin:0;align-items:center;gap:10px;min-height:44px;font-size:15px;cursor:pointer}
.lp-simple .lp-op input{width:20px;height:20px;flex:none;margin:0;accent-color:var(--accent)}
.lp-simple small{color:var(--muted)}
#hoja-l.buscando .lp-simple{display:none}`;
  document.head.appendChild(css);

  function marcar(){
    const ocultos = new Set(pref.ocultos), idsOcultos = new Set();
    grupos().forEach(([nom, ids]) => { if (ocultos.has(nom)) (ids || []).forEach(i => idsOcultos.add(i)); });
    document.querySelectorAll("#hoja-l .hoja-d[data-g]").forEach(d => d.classList.toggle("lp-oculto", ocultos.has(d.dataset.g) && !d.classList.contains("hoja-daj")));
    document.querySelectorAll(".sn-i[data-proxy]").forEach(b => b.classList.toggle("lp-oculto", idsOcultos.has(b.dataset.proxy)));
  }

  function bloque(){
    const nombres = grupos().map(g => g[0]), n = pref.ocultos.filter(x => nombres.includes(x)).length;
    if (eligiendo) return `<p><b>¿Qué herramientas querés ver en «Más»?</b></p>` +
      nombres.map(nom => `<div class="lp-op"><label><input type="checkbox" data-lp-g="${esc(nom)}"${pref.ocultos.includes(nom) ? "" : " checked"}>${esc(nom)}</label></div>`).join("") +
      `<p><small>Lo que destildes no se borra: lo encontrás con el buscador de arriba.</small></p><div class="lp-acc"><button type="button" class="btn btn-sm" data-lp="listo">Listo</button></div>`;
    if (!pref.visto && !n) return `<p><b>¿Querés ver solo lo que usás?</b></p><p>Elegí los grupos de herramientas que aparecen acá. Lo demás queda a mano en el buscador.</p><div class="lp-acc"><button type="button" class="btn btn-sm" data-lp="elegir">Elegir</button><button type="button" class="linkbtn" data-lp="no">Ahora no</button></div>`;
    if (n) return `<p>Estás viendo una parte de las herramientas (${n} ${n === 1 ? "grupo oculto" : "grupos ocultos"}).</p><div class="lp-acc"><button type="button" class="linkbtn" data-lp="elegir">Cambiar qué veo</button><button type="button" class="linkbtn" data-lp="todo">Mostrar todas las herramientas</button></div>`;
    return `<div class="lp-acc"><button type="button" class="linkbtn" data-lp="elegir">Elegir qué herramientas ver</button></div>`;
  }

  function pintar(L){
    let B = L.querySelector(":scope > .lp-simple");
    const conGrupos = L.querySelector(".hoja-d[data-g]") && grupos().length;
    if (!conGrupos){ if (B) B.remove(); return; }
    const html = bloque(), arriba = eligiendo || (!pref.visto && !pref.ocultos.length);
    if (!B){ B = document.createElement("div"); B.className = "lp-simple"; }
    if (B.dataset.html !== html){ B.innerHTML = html; B.dataset.html = html; }
    /* cuando solo queda el enlace para elegir, va sin recuadro */
    B.classList.toggle("lp-solo", html.startsWith('<div class="lp-acc">'));
    /* la propuesta y la elección van arriba, debajo del buscador; el resto, antes de Ajustes */
    const busca = L.querySelector(":scope > .hoja-busca"), aj = L.querySelector(":scope > .hoja-daj");
    if (arriba){ const ref = busca ? busca.nextSibling : L.firstChild; if (B !== ref && B.previousSibling !== busca) L.insertBefore(B, ref); }
    else if (aj){ if (B.nextSibling !== aj) L.insertBefore(B, aj); }
    else if (B.parentNode !== L || L.lastChild !== B) L.appendChild(B);
  }

  function actualizar(){
    try { marcar(); const L = document.getElementById("hoja-l"), h = document.getElementById("hoja"); if (L && (!h || h.dataset.tipo !== "carrera")) pintar(L); }
    catch (e) { console.warn("modo simple", e); }
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lp]"); if (!b || !b.closest(".lp-simple")) return;
    const a = b.dataset.lp;
    if (a === "elegir") eligiendo = true;
    if (a === "listo"){ eligiendo = false; pref.visto = true; }
    if (a === "no") pref.visto = true;
    if (a === "todo"){ pref.ocultos = []; pref.visto = true; }
    guardar(pref); actualizar();
    if (a === "listo"){ const L = document.getElementById("hoja-l"); if (L) L.scrollTop = 0; }
  });
  document.addEventListener("change", e => {
    const c = e.target.closest("input[data-lp-g]"); if (!c) return;
    const nom = c.dataset.lpG, s = new Set(pref.ocultos);
    if (c.checked) s.delete(nom); else s.add(nom);
    pref.ocultos = [...s]; pref.visto = true; guardar(pref); marcar();
  });
  /* buscador del menú lateral: mientras hay texto, se ve todo */
  document.addEventListener("input", e => { if (e.target && e.target.id === "sn-q") document.documentElement.classList.toggle("lp-sn-buscando", !!e.target.value.trim()); });
  document.addEventListener("keydown", e => { if (e.target && e.target.id === "sn-q" && (e.key === "Enter" || e.key === "Escape")) setTimeout(() => document.documentElement.classList.toggle("lp-sn-buscando", !!e.target.value.trim()), 0); });

  /* la hoja «Más» y el menú lateral se arman cuando hacen falta: se vuelve a marcar cada vez que cambian */
  let pend = false;
  const obs = new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; actualizar(); }); });
  function vigilar(){
    const h = document.getElementById("hoja"), sn = document.getElementById("sidenav");
    if (h) obs.observe(h, {childList: true, subtree: true});
    if (sn) obs.observe(sn, {childList: true, subtree: true});
    actualizar();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", vigilar); else vigilar();
  /* el menú lateral puede crearse después: un vistazo más al terminar de cargar */
  window.addEventListener("load", () => { const sn = document.getElementById("sidenav"); if (sn) obs.observe(sn, {childList: true, subtree: true}); actualizar(); });
  window.LAPACHO_SIMPLE = {mostrarTodo(){ pref.ocultos = []; guardar(pref); actualizar(); }};
})();
