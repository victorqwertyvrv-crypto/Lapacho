/* Lapacho: mapa mental que se edita tocando (desde la versión 210).
   Suma «Editar tocando» en «Mapa mental». Con jsMind (lib/jsmind-…, licencia BSD de 3 cláusulas, cargado cuando hace
   falta y sin conexión) el mapa se arma con lo escrito en la lista y se edita directamente: tocar una idea la elige,
   dos toques cambian su texto, y los botones agregan una idea que cuelga de la elegida o al lado, la borran o pliegan
   sus ramas. Una idea se arrastra con el dedo para colgarla de otra.
   «Pasar a la lista» vuelve a escribir la lista con sangrías en «Mapa mental», así el mapa se ve, se proyecta y se
   baja como imagen como siempre. No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function") return;
  const $id = id => document.getElementById(id);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const E = {jm: null, n: 0};

  function arbolDeLista(tit, txt){
    const L = String(txt || "").replace(/\r/g, "").split("\n").map(l => { const m = /^([ \t]*)(?:[-*•·+]\s+|\d{1,2}[.)]\s+)?(.*)$/.exec(l.replace(/\t/g, "    ")); return {n: m[1].length, t: m[2].replace(/\*\*/g, "").trim()}; }).filter(x => x.t);
    let titulo = String(tit || "").trim();
    if (!titulo && L.length){ const min = Math.min(...L.map(x => x.n)); if (L.filter(x => x.n === min).length === 1 && L[0].n === min) titulo = L.shift().t; }
    const raiz = {id: "root", topic: titulo || "Tema central", children: []}, pila = [{n: -1, nodo: raiz}];
    L.slice(0, 200).forEach(x => {
      while (pila.length > 1 && pila[pila.length - 1].n >= x.n) pila.pop();
      const nodo = {id: "i" + (++E.n), topic: x.t.slice(0, 160), children: []};
      pila[pila.length - 1].nodo.children.push(nodo); pila.push({n: x.n, nodo});
    });
    return raiz;
  }
  function listaDeArbol(d){
    const out = [];
    const ir = (n, nivel) => (n.children || []).forEach(h => { out.push("  ".repeat(nivel) + String(h.topic || "").replace(/\s+/g, " ").trim()); ir(h, nivel + 1); });
    ir(d, 0);
    return {tit: String(d.topic || "").trim(), txt: out.join("\n")};
  }
  function panel(){
    const d = $id("lp-mm"); if (!d) return null;
    let p = $id("lp-me");
    if (p) return p;
    p = document.createElement("div"); p.id = "lp-me"; p.className = "lp-me"; p.hidden = true;
    p.innerHTML = `<div class="lp-me-bar" role="toolbar" aria-label="Editar el mapa">
        <button type="button" class="btn btn-sm" data-lpme="hijo">Agregar idea</button>
        <button type="button" class="btn btn-sm" data-lpme="hermano">Agregar al lado</button>
        <button type="button" class="btn btn-sm" data-lpme="texto">Cambiar el texto</button>
        <button type="button" class="btn btn-sm" data-lpme="plegar">Plegar o abrir</button>
        <button type="button" class="btn btn-sm" data-lpme="borrar">Borrar</button>
        <button type="button" class="btn btn-sm" data-lpme="mas" aria-label="Agrandar">+</button><button type="button" class="btn btn-sm" data-lpme="menos" aria-label="Achicar">−</button>
      </div>
      <div class="lp-me-lienzo" id="lp-me-lienzo"></div>
      <p class="hint">Tocá una idea para elegirla y tocala dos veces para cambiar el texto. Arrastrá una idea sobre otra para que cuelgue de ella.</p>
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpme="lista">Pasar a la lista y ver el mapa</button><button type="button" class="btn" data-lpme="salir">Salir sin cambios</button></div>`;
    const res = $id("lp-mm-res");
    (res || d.querySelector(".lib-in-scroll")).insertAdjacentElement("beforebegin", p);
    return p;
  }
  function boton(){
    const d = $id("lp-mm"); if (!d || d.querySelector('[data-lpme="abrir"]')) return;
    const armar = d.querySelector('[data-lpmm="armar"]'); if (!armar) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.dataset.lpme = "abrir"; b.textContent = "Editar tocando";
    armar.insertAdjacentElement("afterend", b);
  }
  async function abrir(){
    const p = panel(); if (!p) return;
    try { await window.lpLib("jsmind"); } catch (e) { aviso("No se pudo cargar el editor. Conectate a internet una vez y volvé a probar."); return; }
    const tit = ($id("lp-mm-tit") || {}).value || "", txt = ($id("lp-mm-txt") || {}).value || "";
    p.hidden = false;
    const res = $id("lp-mm-res"); if (res) res.hidden = true;
    const L = $id("lp-me-lienzo"); L.innerHTML = "";
    const data = arbolDeLista(tit, txt);
    try {
      E.jm = new window.jsMind({container: L, editable: true, support_html: false, theme: "greensea", mode: "full", view: {engine: "svg", hmargin: 60, vmargin: 40, line_width: 2, line_color: "#3c4a43", draggable: true, hide_scrollbars_when_draggable: true}, layout: {hspace: 30, vspace: 14, pspace: 13}, shortcut: {enable: true}});
      E.jm.show({meta: {name: "mapa", author: "Lapacho", version: "1"}, format: "node_tree", data});
      E.jm.select_node("root");
    } catch (e) { L.textContent = "No se pudo abrir el editor en este teléfono."; return; }
    p.scrollIntoView({block: "start", behavior: "smooth"});
  }
  function cerrar(volcar){
    const p = $id("lp-me"); if (!p) return;
    if (volcar && E.jm){
      const d = E.jm.get_data("node_tree"); const r = listaDeArbol(d.data);
      const T = $id("lp-mm-tit"), X = $id("lp-mm-txt");
      if (T){ T.value = r.tit; T.dispatchEvent(new Event("input", {bubbles: true})); }
      if (X){ X.value = r.txt; X.dispatchEvent(new Event("input", {bubbles: true})); }
    }
    p.hidden = true; E.jm = null; $id("lp-me-lienzo").innerHTML = "";
    const res = $id("lp-mm-res"); if (res) res.hidden = false;
    if (volcar){ const b = document.querySelector('#lp-mm [data-lpmm="armar"]'); if (b) b.click(); }
  }
  const elegido = () => { const n = E.jm && E.jm.get_selected_node(); if (!n) aviso("Tocá primero una idea del mapa."); return n; };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpme]"); if (!b) return;
    const jm = E.jm;
    switch (b.dataset.lpme){
      case "abrir": abrir(); return;
      case "lista": cerrar(true); return;
      case "salir": cerrar(false); return;
    }
    if (!jm) return;
    switch (b.dataset.lpme){
      case "hijo": { const n = elegido(); if (!n) return; const id = "i" + (++E.n); jm.add_node(n, id, "Idea nueva"); jm.select_node(id); jm.begin_edit(id); return; }
      case "hermano": { const n = elegido(); if (!n) return; if (n.isroot){ aviso("El tema central no tiene ideas al lado: usá «Agregar idea»."); return; } const id = "i" + (++E.n); jm.add_node(n.parent, id, "Idea nueva"); jm.select_node(id); jm.begin_edit(id); return; }
      case "texto": { const n = elegido(); if (n) jm.begin_edit(n); return; }
      case "plegar": { const n = elegido(); if (n && !n.isroot) jm.toggle_node(n); return; }
      case "borrar": { const n = elegido(); if (!n) return; if (n.isroot){ aviso("El tema central no se borra: cambiale el texto."); return; } const p = n.parent; jm.remove_node(n); if (p) jm.select_node(p); return; }
      case "mas": try { jm.view.zoom_in(); } catch (err) {} return;
      case "menos": try { jm.view.zoom_out(); } catch (err) {} return;
    }
  });
  /* el botón se pone cuando «Mapa mental» arma su ventana */
  boton();
  new MutationObserver(() => boton()).observe(document.getElementById("app") || document.body, {childList: true});
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#btn-mapamental,[data-proxy='btn-mapamental']")) setTimeout(boton, 60); }, true);
  document.addEventListener("close", e => { if (e.target && e.target.id === "lp-mm" && E.jm) cerrar(false); }, true);

  if (!$id("lp-me-css")){
    const s = document.createElement("style"); s.id = "lp-me-css";
    s.textContent = `.lp-me{margin-top:10px}.lp-me-bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.lp-me-bar .btn{min-width:40px}
.lp-me-lienzo{height:min(60vh,520px);border:1px solid var(--line);border-radius:var(--radius);background:#fff;position:relative;overflow:hidden}
.lp-me-lienzo jmnode{font:15px system-ui,sans-serif;padding:8px 12px;border-radius:8px;max-width:220px;white-space:normal}
.lp-me-lienzo jmnode.selected{outline:3px solid #d8579b;outline-offset:1px}`;
    document.head.appendChild(s);
  }
})();
