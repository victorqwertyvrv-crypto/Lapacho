/* Lapacho: carga de librerías de terceros cuando hacen falta (desde la versión 152 aligerada).
   Las librerías nuevas viven en lib/ (fórmulas, lector de QR, gráficos, búsqueda, ordenar arrastrando y mapas
   mentales) y no se cargan al abrir la app: cada complemento las pide recién cuando se usan, así Lapacho abre igual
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
    markmap: {js: ["lib/d3-7.9.2.min.js", "lib/markmap-view-0.18.13.min.js"], listo: () => !!(window.markmap && window.markmap.Markmap)}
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
})();
