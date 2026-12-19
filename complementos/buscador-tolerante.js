/* Lapacho: el buscador de herramientas entiende errores de tipeo (desde la versión 152 aligerada).
   Cuando «Buscar herramienta» (en el menú lateral o en «Más») no encuentra nada con lo escrito, busca parecidos
   con Fuse.js (lib/fuse-…, licencia Apache 2.0) y muestra las que más se acercan: «abesedario» encuentra
   «Abecedario del tema», «sopa de letra» encuentra «Sopa de letras y crucigrama», «gravicos» los gráficos.
   Lo mismo en «Contame qué pasa», cuando la búsqueda exacta no trae ninguna herramienta.
   Fuse se carga la primera vez que se escribe en un buscador y anda sin conexión. No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function" || typeof filtrarHerramientasV45 !== "function") return;
  const sinTilde = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  const opciones = {includeScore: true, ignoreLocation: true, threshold: 0.42, minMatchCharLength: 2, keys: [{name: "t", weight: 0.75}, {name: "d", weight: 0.25}]};
  let ultimo = null;

  /* en el menú lateral y en «Más»: si no quedó ninguna, se muestran las parecidas */
  const orig = filtrarHerramientasV45;
  filtrarHerramientasV45 = function(cont, texto, est){
    orig.apply(this, arguments);
    try {
      const t = sinTilde(texto);
      if (!cont || t.length < 3) return;
      const items = [...cont.querySelectorAll(".sn-i, .hoja-i")];
      if (items.some(b => !b.hidden)) return;
      if (!window.lpLibLista("fuse")){
        ultimo = {cont, texto, est};
        window.lpLib("fuse").then(() => { if (ultimo && ultimo.texto === texto) filtrarHerramientasV45(ultimo.cont, ultimo.texto, ultimo.est); }).catch(() => {});
        return;
      }
      /* se compara con el nombre de la herramienta, no con su descripción, y quedan solo las que se acercan de verdad */
      const lista = items.map((b, i) => ({i, t: sinTilde((b.querySelector("b") || b).textContent)}));
      const r = new window.Fuse(lista, {includeScore: true, ignoreLocation: true, threshold: 0.42, minMatchCharLength: 2, keys: ["t"]}).search(t).filter((x, k, R) => x.score <= 0.5 && x.score <= R[0].score + 0.25).slice(0, 5);
      if (!r.length) return;
      r.forEach(x => { const b = items[x.item.i]; b.hidden = false; b.classList.add("lp-bt-parecida"); });
      /* que se vean aunque estén dentro de un grupo plegado */
      r.forEach(x => { const d = items[x.item.i].closest("details"); if (d) d.open = true; });
      if (est) est.textContent = `No hay herramientas con ese nombre. ${r.length === 1 ? "Hay una parecida" : `Hay ${r.length} parecidas`}: ${r.map(x => items[x.item.i].textContent.trim()).join(", ")}. Enter abre la primera.`;
      const vis = cont.querySelector(".lp-bt-aviso") || (() => { const p = document.createElement("p"); p.className = "lp-bt-aviso"; const ref = cont.querySelector(".sn-busca, .hoja-busca"); if (ref) ref.insertAdjacentElement("afterend", p); else cont.prepend(p); return p; })();
      vis.textContent = "No hay herramientas con ese nombre. Quizás buscabas:";
      vis.hidden = false;
    } catch (e) {}
  };
  /* al borrar o cambiar la búsqueda se saca la marca de «parecida» */
  document.addEventListener("input", e => {
    const t = e.target; if (!t || (t.id !== "sn-q" && t.id !== "hoja-q")) return;
    const cont = t.closest("#sidenav, #hoja-l") || document;
    cont.querySelectorAll(".lp-bt-parecida").forEach(b => b.classList.remove("lp-bt-parecida"));
    const a = cont.querySelector(".lp-bt-aviso"); if (a) a.hidden = true;
    if (!window.lpLibLista("fuse") && sinTilde(t.value).length >= 2) window.lpLib("fuse").catch(() => {});
  }, true);

  /* en «Contame qué pasa» y en las sugerencias: herramientas parecidas cuando la búsqueda exacta no trae ninguna */
  try {
    if (typeof buscarTodo === "function" && typeof usoNombre === "function" && typeof USO_SEL === "string"){
      const o = buscarTodo;
      buscarTodo = function(texto){
        const R = o.apply(this, arguments);
        try {
          const t = sinTilde(texto);
          if (!R || R.herr.length || t.length < 3 || !window.lpLibLista("fuse")) { if (!window.lpLibLista("fuse") && t.length >= 3) window.lpLib("fuse").catch(() => {}); return R; }
          const lista = [];
          document.querySelectorAll(USO_SEL).forEach(b => { const n = usoNombre(b.id); if (n) lista.push({id: b.id, t: sinTilde(n[0]), d: sinTilde(n[1]), n}); });
          new window.Fuse(lista, opciones).search(t).filter((x, k, L) => x.score <= 0.5 && x.score <= L[0].score + 0.25).slice(0, 3).forEach(x => R.herr.push({t: x.item.n[0], d: x.item.n[1], p: 0, n: 0, a: {k: "herr", id: x.item.id}}));
        } catch (e) {}
        return R;
      };
    }
  } catch (e) {}

  if (!document.getElementById("lp-bt-css")){
    const s = document.createElement("style"); s.id = "lp-bt-css";
    s.textContent = `.lp-bt-aviso{margin:6px 10px;color:var(--muted);font-size:.88rem}.lp-bt-aviso[hidden]{display:none}
.lp-bt-parecida{box-shadow:inset 3px 0 0 var(--accent)}`;
    document.head.appendChild(s);
  }
})();
