/* Lapacho: mapas mentales (desde la versión 152 aligerada).
   Suma «Mapa mental» en Herramientas. Se escribe una lista, una idea por renglón, con sangría (espacios, tabulación
   o guiones) para las ideas que cuelgan de otra; el título va en el centro. Lapacho arma el mapa con markmap
   (lib/markmap-view-… y lib/d3-…, licencias MIT e ISC), que se cargan al abrir la herramienta y andan sin conexión.
   - «Traer de la planificación» arma la lista con el tema y los contenidos de la planificación abierta.
   - Las ramas se pliegan y despliegan tocando el círculo; el mapa se mueve y se agranda con los dedos.
   - Pantalla completa para proyectar, y «Descargar imagen» en PNG para imprimir o mandar por WhatsApp.
   - Las fórmulas entre signos $ se ven como texto legible (v = d/t).
   No guarda nada: lo escrito queda en memoria mientras la app está abierta.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const v = id => { try { return typeof val === "function" ? String(val(id) || "").trim() : ""; } catch (e) { return ""; } };
  const texto = t => { try { return typeof window.lpFormulaTexto === "function" ? window.lpFormulaTexto(t) : t; } catch (e) { return t; } };
  const COL = ["#1f6b52", "#d8579b", "#2f86d1", "#e0a10f", "#8a5cd1", "#e0602f", "#2f9e63"];
  const M = {tit: "", txt: "", mm: null, raiz: null};

  /* ---------- de la lista al árbol ---------- */
  function arbol(tit, txt){
    const lineas = String(txt || "").replace(/\r/g, "").split("\n").map(l => {
      const m = /^([ \t]*)(?:[-*•·+]\s+|\d{1,2}[.)]\s+)?(.*)$/.exec(l.replace(/\t/g, "    "));
      return {n: m[1].length, t: m[2].replace(/\*\*/g, "").trim()};
    }).filter(x => x.t);
    let titulo = String(tit || "").trim();
    /* sin título: si la primera línea es la única del nivel más alto, va al centro */
    if (!titulo && lineas.length){
      const min = Math.min(...lineas.map(x => x.n));
      if (lineas.filter(x => x.n === min).length === 1 && lineas[0].n === min) titulo = lineas.shift().t;
    }
    const raiz = {content: esc(texto(titulo || "Mapa mental")), children: []};
    const pila = [{n: -1, nodo: raiz}];
    lineas.slice(0, 200).forEach(x => {
      while (pila.length > 1 && pila[pila.length - 1].n >= x.n) pila.pop();
      const nodo = {content: esc(texto(x.t.slice(0, 160))), children: []};
      pila[pila.length - 1].nodo.children.push(nodo);
      pila.push({n: x.n, nodo});
    });
    return {raiz, n: lineas.length};
  }

  /* ---------- la ventana ---------- */
  function dialogo(){
    let d = $id("lp-mm");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-mm"; d.setAttribute("aria-labelledby", "lp-mm-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-mm-t">Mapa mental</h2><button type="button" class="linkbtn" data-lpmm="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Escribí una idea por renglón. Para que una idea cuelgue de otra, empezala con dos espacios más (o con un guion). El título va en el centro del mapa.</p>
        <div class="f"><label for="lp-mm-tit">Título</label><input id="lp-mm-tit" data-lpmmv="tit" autocomplete="off" placeholder="Por ejemplo: Estados de la materia"></div>
        <div class="f"><label for="lp-mm-txt">Ideas</label><textarea id="lp-mm-txt" data-lpmmv="txt" rows="8" placeholder="Sólido&#10;  Forma propia&#10;  Volumen propio&#10;Líquido&#10;  Toma la forma del recipiente&#10;Gas&#10;  Ocupa todo el espacio&#10;Cambios de estado&#10;  Fusión&#10;  Evaporación"></textarea></div>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpmm="armar">Armar el mapa</button><button type="button" class="btn" data-lpmm="plan">Traer de la planificación</button></div>
        <div id="lp-mm-notas" class="lp-mm-notas" role="status"></div>
        <div id="lp-mm-res"></div>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.lpmmv; if (k) M[k] = e.target.value; });
    d.addEventListener("close", () => { salirPantalla(); try { if (M.mm) M.mm.destroy(); } catch (e) {} M.mm = null; const r = $id("lp-mm-res"); if (r) r.innerHTML = ""; const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function deLaPlanificacion(){
    let tema = "";
    try { tema = typeof temaVisible === "function" ? String(temaVisible() || "").trim() : v("tema"); } catch (e) { tema = v("tema"); }
    const cont = v("contenidos");
    if (!tema && !cont){ aviso("Abrí una planificación con tema y contenidos para traerlos."); return; }
    /* cada contenido en su renglón; lo que viene después de dos puntos cuelga de él */
    const items = cont.split(/\n|•|;|(?:\s-\s)/).map(x => x.replace(/^[\s\-–*]+/, "").trim()).filter(Boolean).slice(0, 40);
    const lineas = [];
    items.forEach(x => {
      const k = x.indexOf(":");
      if (k > 0 && k < 60){ lineas.push(x.slice(0, k).trim()); x.slice(k + 1).split(/,\s*(?![^()]*\))/).map(y => y.replace(/[.]$/, "").trim()).filter(Boolean).slice(0, 8).forEach(y => lineas.push("  " + y)); }
      else lineas.push(x.replace(/[.]$/, ""));
    });
    M.tit = tema; M.txt = lineas.join("\n");
    $id("lp-mm-tit").value = M.tit; $id("lp-mm-txt").value = M.txt;
    armar();
  }
  async function armar(){
    const R = $id("lp-mm-res"), N = $id("lp-mm-notas");
    const {raiz, n} = arbol(M.tit, M.txt);
    if (!n){ N.textContent = "Escribí al menos una idea."; R.innerHTML = ""; return; }
    N.textContent = n > 200 ? "Se usan las primeras 200 ideas." : "";
    R.innerHTML = `<div class="lp-mm-panel" id="lp-mm-pantalla"><svg id="lp-mm-svg" role="img" aria-label="Mapa mental: ${esc(M.tit || "sin título")}"></svg></div>
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-lpmm="ajustar">Ver todo</button><button type="button" class="btn btn-sm" data-lpmm="pantalla">Pantalla completa</button><button type="button" class="btn btn-sm" data-lpmm="png">Descargar imagen</button></div>
      <p class="hint">Tocá el círculo de una idea para plegar o desplegar sus ramas. Con dos dedos lo agrandás o lo achicás.</p>`;
    const vez = M.vez = (M.vez || 0) + 1;
    try { await window.lpLib("markmap"); } catch (e) { R.innerHTML = `<p class="lp-mm-notas">No se pudo cargar el dibujo del mapa. Conectate a internet una vez y volvé a probar.</p>`; return; }
    const {Markmap} = window.markmap;
    /* se cerró la ventana o se volvió a armar mientras cargaba */
    const svg = $id("lp-mm-svg"); if (!svg || vez !== M.vez || !$id("lp-mm").open) return;
    M.raiz = raiz;
    try { if (M.mm) M.mm.destroy(); } catch (e) {}
    const lento = (() => { try { return !matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return true; } })();
    M.mm = Markmap.create(svg, {
      autoFit: true, duration: lento ? 400 : 0, maxWidth: 240, paddingX: 10, spacingVertical: 8, spacingHorizontal: 70, initialExpandLevel: -1,
      color: node => { const p = String((node.state && node.state.path) || "").split("."); return p.length < 2 ? COL[0] : COL[(+p[1] || 0) % COL.length]; }
    }, raiz);
    /* sin esto, el dibujo pide el ancho del SVG después de cerrar y falla, porque está en porcentaje */
    M.mm.zoom.extent(() => [[0, 0], [svg.clientWidth || (svg.parentNode && svg.parentNode.clientWidth) || 1, svg.clientHeight || (svg.parentNode && svg.parentNode.clientHeight) || 1]]);
  }
  function pantalla(){
    const el = $id("lp-mm-pantalla"); if (!el) return;
    if (document.fullscreenElement){ salirPantalla(); return; }
    try { if (el.requestFullscreen) el.requestFullscreen().then(() => setTimeout(() => { try { M.mm.fit(); } catch (e) {} }, 150)).catch(() => {}); } catch (e) {}
  }
  function salirPantalla(){ try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} }
  document.addEventListener("fullscreenchange", () => { if (M.mm && $id("lp-mm-svg")) setTimeout(() => { try { M.mm.fit(); } catch (e) {} }, 150); });

  /* PNG: el SVG ya trae su estilo adentro; se dibuja sobre fondo blanco, a buen tamaño para imprimir */
  async function png(){
    const svg = $id("lp-mm-svg"); if (!svg || !M.mm) return;
    try { await M.mm.fit(); } catch (e) {}
    const g = svg.querySelector("g"); if (!g) return;
    const bb = g.getBBox(), pad = 24, k = Math.min(4, Math.max(1.5, 2400 / Math.max(bb.width, bb.height)));
    const copia = svg.cloneNode(true);
    copia.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copia.setAttribute("width", Math.round((bb.width + 2 * pad) * k)); copia.setAttribute("height", Math.round((bb.height + 2 * pad) * k));
    copia.setAttribute("viewBox", `${bb.x - pad} ${bb.y - pad} ${bb.width + 2 * pad} ${bb.height + 2 * pad}`);
    copia.style.cssText = "background:#fff;color:#1c2520";
    copia.querySelector("g").removeAttribute("transform");
    /* el texto de cada idea va en HTML (foreignObject), que el navegador no deja pasar a imagen:
       se cambia por texto de SVG, cortado en renglones como se ve en pantalla */
    const med = document.createElement("canvas").getContext("2d");
    const vivos = [...svg.querySelectorAll("foreignObject")];
    [...copia.querySelectorAll("foreignObject")].forEach((fo, i) => {
      const vivo = vivos[i], div = vivo && vivo.querySelector("div div, div");
      const cs = div ? getComputedStyle(div) : null, fs = cs ? parseFloat(cs.fontSize) || 15 : 15, peso = cs ? cs.fontWeight : "400";
      med.font = `${peso} ${fs}px system-ui, sans-serif`;
      const ancho = 240, alto = fs * 1.25; /* el mismo ancho máximo que en pantalla */
      const lineas = []; let l = "";
      String(fo.textContent || "").trim().split(/\s+/).forEach(w => { const t = l ? l + " " + w : w; if (l && med.measureText(t).width > ancho + 2){ lineas.push(l); l = w; } else l = t; });
      if (l) lineas.push(l);
      const x = parseFloat(fo.getAttribute("x")) || 0, y = parseFloat(fo.getAttribute("y")) || 0;
      const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
      t.setAttribute("x", x); t.setAttribute("y", y + fs); t.setAttribute("font-size", fs); t.setAttribute("font-weight", peso);
      t.setAttribute("font-family", "system-ui, sans-serif"); t.setAttribute("fill", "#1c2520");
      lineas.forEach((ln, k) => { const sp = document.createElementNS("http://www.w3.org/2000/svg", "tspan"); sp.setAttribute("x", x); if (k) sp.setAttribute("dy", alto); sp.textContent = ln; t.appendChild(sp); });
      fo.replaceWith(t);
    });
    copia.insertAdjacentHTML("afterbegin", `<style>.markmap{color:#1c2520;font:16px system-ui,sans-serif}.markmap-foreign{color:#1c2520}</style><rect x="${bb.x - pad}" y="${bb.y - pad}" width="${bb.width + 2 * pad}" height="${bb.height + 2 * pad}" fill="#fff"/>`);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copia)], {type: "image/svg+xml"}));
    const img = new Image();
    img.onload = async () => {
      const cv = document.createElement("canvas"); cv.width = +copia.getAttribute("width"); cv.height = +copia.getAttribute("height");
      const ctx = cv.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height); ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      let blob;
      try { blob = await new Promise((ok, mal) => cv.toBlob(b => b ? ok(b) : mal(new Error("png")), "image/png")); } catch (e) { aviso("No se pudo armar la imagen en este teléfono."); return; }
      const slug = String(M.tit || "mapa-mental").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "mapa-mental";
      const nombre = slug === "mapa-mental" ? "mapa-mental.png" : `mapa-${slug}.png`;
      try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, blob, "Imagen descargada."); return; } } catch (e) {}
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); aviso("Imagen descargada.");
    };
    img.onerror = () => { URL.revokeObjectURL(url); aviso("No se pudo armar la imagen en este teléfono."); };
    img.src = url;
  }

  function abrir(){
    dialogo();
    $id("lp-mm-tit").value = M.tit; $id("lp-mm-txt").value = M.txt;
    try { abrirDialogo("lp-mm"); } catch (e) { const d = $id("lp-mm"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    if (M.txt && !$id("lp-mm-svg")) armar();
  }
  window.lpMapaMental = abrir;
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpmm]"); if (!b) return;
    switch (b.dataset.lpmm){
      case "cerrar": try { cerrarDialogo("lp-mm"); } catch (err) { b.closest("dialog").close(); } return;
      case "armar": armar(); return;
      case "plan": deLaPlanificacion(); return;
      case "ajustar": try { M.mm && M.mm.fit(); } catch (err) {} return;
      case "pantalla": pantalla(); return;
      case "png": png(); return;
    }
  });

  if (!$id("lp-mm-css")){
    const s = document.createElement("style"); s.id = "lp-mm-css";
    s.textContent = `#lp-mm textarea,#lp-mm input{width:100%}
.lp-mm-notas{color:var(--warn);font-weight:600}.lp-mm-notas:empty{display:none}
.lp-mm-panel{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface-2);margin-top:10px;height:min(62vh,520px);overflow:hidden;touch-action:none}
.lp-mm-panel:fullscreen{height:100vh;background:var(--surface);border:0;border-radius:0}
.lp-mm-panel svg{width:100%;height:100%;display:block;color:var(--ink)}
.lp-mm-panel .markmap{--markmap-text-color:var(--ink);--markmap-code-bg:var(--surface-2);--markmap-circle-open-bg:var(--surface);font-size:15px}
.lp-mm-panel:fullscreen .markmap{font-size:22px}
.lp-mm-panel .markmap-foreign{color:var(--ink)}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos (después de Carteles para el aula, o de Actos) ---------- */
  const REF_IDS = ["btn-carteles", "btn-actos"];
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-mapamental"] = LP_IC_ID["btn-carteles"] || LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-actos"]) LP_GR_ID["btn-mapamental"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-mapamental")){ const ref = REF_IDS.find(x => g[1].includes(x)); g[1].splice(g[1].indexOf(ref) + 1, 0, "btn-mapamental"); } } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "mapamental")) CT_RUTAS.push({id: "mapamental", t: "Mapa mental", d: "Una lista con sangrías se vuelve un mapa mental para proyectar o imprimir.", a: () => abrir(), p: [[/mapa (mental|de ideas|conceptual)|mapas mentales|esquema de ideas|organizador grafico|red conceptual/, 6]]}); } catch (e) {}
  const ref = () => REF_IDS.map(x => $id(x)).find(Boolean);
  if (ref() && !$id("btn-mapamental")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-mapamental";
    m.innerHTML = `<b>Mapa mental</b><small>De una lista con sangrías a un mapa para proyectar</small>`;
    ref().insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const SN = $id("sidenav"); if (!SN || SN.querySelector('[data-proxy="btn-mapamental"]')) return;
    const a = REF_IDS.map(x => SN.querySelector(`[data-proxy="${x}"]`)).find(Boolean); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-mapamental"; n.textContent = "Mapa mental";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
