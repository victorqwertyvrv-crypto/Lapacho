/* Lapacho: carga de librerías de terceros cuando hacen falta (desde la versión 152 aligerada).
   Las librerías nuevas viven en lib/ (fórmulas, lector de QR, gráficos, búsqueda, ordenar arrastrando, mapas
   mentales, calculadora con unidades, gráficos de funciones, simulaciones, recorte de fotos, festejo y juntar PDFs) y no se cargan al abrir la app: cada complemento las pide recién cuando se usan, así Lapacho abre igual
   de rápido. sw.js las guarda al instalar, así andan sin conexión. Las licencias están en lib/LICENCIAS.txt.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const LIBS = {
    katex: {js: ["lib/katex-0.19.1/katex.min.js"], css: ["lib/katex-0.19.1/katex.min.css"], listo: () => typeof window.katex === "object"},
    jsqr: {js: ["lib/jsqr-1.4.0.min.js"], listo: () => typeof window.jsQR === "function"},
    uplot: {js: ["lib/uplot-1.6.32.min.js"], css: ["lib/uplot-1.6.32.min.css"], listo: () => typeof window.uPlot === "function"},
    fuse: {js: ["lib/fuse-7.5.0.min.js"], listo: () => typeof window.Fuse === "function"},
    sortable: {js: ["lib/sortable-1.15.7.min.js"], listo: () => typeof window.Sortable === "function"},
    markmap: {js: ["lib/d3-7.9.2.min.js", "lib/markmap-view-0.18.13.min.js"], listo: () => !!(window.markmap && window.markmap.Markmap)},
    mathjs: {js: ["lib/mathjs-15.3.0.min.js"], listo: () => !!(window.math && typeof window.math.evaluate === "function")},
    functionplot: {js: ["lib/function-plot-1.26.1.min.js"], listo: () => typeof window.functionPlot === "function"},
    matter: {js: ["lib/matter-0.20.0.min.js"], listo: () => !!(window.Matter && window.Matter.Engine)},
    cropper: {js: ["lib/cropper-1.7.0.min.js"], css: ["lib/cropper-1.7.0.min.css"], listo: () => typeof window.Cropper === "function"},
    confetti: {js: ["lib/confetti-1.9.4.min.js"], listo: () => typeof window.confetti === "function"},
    driver: {js: ["lib/driver-1.14.0.min.js"], css: ["lib/driver-1.14.0.css"], listo: () => !!(window.driver && window.driver.js && typeof window.driver.js.driver === "function")},
    pdflib: {js: ["lib/pdf-lib-1.17.1.min.js"], listo: () => !!(window.PDFLib && window.PDFLib.PDFDocument)},
    mermaid: {js: ["lib/mermaid-13.0.0.min.js"], listo: () => !!(window.mermaid && typeof window.mermaid.render === "function")},
    gantt: {js: ["lib/frappe-gantt-1.4.2.umd.js"], css: ["lib/frappe-gantt-1.4.2.css"], listo: () => typeof window.Gantt === "function"},
    jsmind: {js: ["lib/jsmind-0.9.1.js", "lib/jsmind-0.9.1.draggable-node.js"], css: ["lib/jsmind-0.9.1.css"], listo: () => typeof window.jsMind === "function"},
    vistimeline: {js: ["lib/vis-timeline-8.6.5.min.js"], css: ["lib/vis-timeline-8.6.5.min.css"], listo: () => !!(window.vis && window.vis.Timeline)},
    griego: {js: ["lib/griego-dejavu-2.37b.js"], listo: () => !!(window.LP_GRIEGO && window.LP_GRIEGO.sans)}
  };
  const pedidas = {};
  function script(src){
    return new Promise((ok, mal) => {
      const s = document.createElement("script");
      s.src = src; s.async = false;
      s.onload = () => ok(); s.onerror = () => { s.remove(); mal(new Error("No se pudo cargar " + src)); };
      document.head.appendChild(s);
    });
  }
  function estilo(href){
    if (document.querySelector(`link[data-lplib="${href}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = href; l.dataset.lplib = href;
    document.head.appendChild(l);
  }
  /* Devuelve una promesa que se cumple cuando la librería está lista. Si falla (sin conexión la primera vez),
     la próxima llamada lo vuelve a intentar. */
  window.lpLib = function(nombre){
    const L = LIBS[nombre];
    if (!L) return Promise.reject(new Error("librería desconocida"));
    if (L.listo()) return Promise.resolve();
    if (pedidas[nombre]) return pedidas[nombre];
    (L.css || []).forEach(estilo);
    pedidas[nombre] = L.js.reduce((p, src) => p.then(() => script(src)), Promise.resolve())
      .then(() => { if (!L.listo()) throw new Error("La librería no quedó lista"); })
      .catch(e => { delete pedidas[nombre]; throw e; });
    return pedidas[nombre];
  };
  window.lpLibLista = nombre => !!(LIBS[nombre] && LIBS[nombre].listo());

  /* Acceso de una herramienta nueva en Herramientas, en el menú lateral y en «Contame qué necesitás».
     o = {id, nombre, sub, refs: [ids de referencia, el primero que exista], junto, ruta: {id, d, p}, abrir}
     junto: una herramienta del grupo donde va la nueva (por ejemplo «btn-ruido» para «En el aula»); sin junto va
     con «Actos y efemérides», en «Proyectos y eventos». */
  window.lpAcceso = function(o){
    const $id = id => document.getElementById(id);
    const base = o.junto || "btn-actos";
    try { if (typeof LP_IC_ID === "object") LP_IC_ID[o.id] = LP_IC_ID[o.icono] || LP_IC_ID["btn-carteles"] || LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
    try { if (typeof LP_GR_ID === "object"){ const gr = LP_GR_ID[base] || o.refs.map(x => LP_GR_ID[x]).find(Boolean) || LP_GR_ID["btn-actos"]; if (gr) LP_GR_ID[o.id] = gr; } } catch (e) {}
    try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes(base)) || HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes(o.id)){ const r = o.refs.find(x => g[1].includes(x)); g[1].splice(r ? g[1].indexOf(r) + 1 : g[1].length, 0, o.id); } } } catch (e) {}
    try { if (o.ruta && Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === o.ruta.id)) CT_RUTAS.push({id: o.ruta.id, t: o.nombre, d: o.ruta.d, a: () => o.abrir(), p: o.ruta.p}); } catch (e) {}
    const ref = () => o.refs.map(x => $id(x)).find(Boolean);
    if (ref() && !$id(o.id)){
      const m = document.createElement("button");
      m.type = "button"; m.setAttribute("role", "menuitem"); m.id = o.id;
      const b = document.createElement("b"), sm = document.createElement("small");
      b.textContent = o.nombre; sm.textContent = o.sub; m.append(b, sm);
      ref().insertAdjacentElement("afterend", m);
      m.addEventListener("click", () => o.abrir());
    }
    function sidenav(){
      const SN = $id("sidenav"); if (!SN || SN.querySelector(`[data-proxy="${o.id}"]`)) return;
      const a = o.refs.map(x => SN.querySelector(`[data-proxy="${x}"]`)).find(Boolean); if (!a) return;
      const n = document.createElement("button");
      n.type = "button"; n.className = "sn-i"; n.dataset.proxy = o.id; n.textContent = o.nombre;
      a.insertAdjacentElement("afterend", n);
      try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
    }
    sidenav();
    try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
    let pendiente = false;
    new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
  };
  /* Pantalla completa de un bloque, con salida si ya estaba */
  window.lpPantalla = function(el){
    if (!el) return;
    try {
      if (document.fullscreenElement){ document.exitFullscreen().catch(() => {}); return; }
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    } catch (e) {}
  };
  /* Guardar un archivo con la función de la app, o con un enlace si no está */
  window.lpGuardar = async function(nombre, blob, msg){
    try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, blob, msg); return; } } catch (e) {}
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    try { if (typeof toast === "function") toast(msg); } catch (e) {}
  };
})();
