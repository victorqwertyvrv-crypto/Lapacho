/* Lapacho: arreglos para cuando el celular tiene la letra agrandada (desde la versión 152 aligerada).
   Con la letra grande de Android, Chrome agranda toda la página: en un celular de 360 px la página pasa a medir
   277 px de ancho al 130 %, 240 px al 150 % y 180 px al 200 %. Con eso se desarmaban algunas partes:
   - las grillas de tarjetas que piden un ancho mínimo fijo (noticias, figuras, biblioteca, planificaciones…) se
     salían por la derecha. Acá se ajusta cada grilla «repeat(auto-fill|auto-fit, minmax(N px, …))» para que su
     mínimo no pase del ancho disponible: en pantallas comunes no cambia nada;
   - los nombres de la barra de abajo se montaban o pasaban a dos renglones;
   - el aviso de abajo (con «Deshacer») cortaba el texto;
   - los accesos rápidos de «Hoy» quedaban en dos columnas demasiado angostas y el texto se salía del botón;
   - en la hoja de la planificación, palabras largas empujaban el ancho de toda la página.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. Solo agrega estilos. */
(function(){
  "use strict";
  const RE = /minmax\((\d+(?:\.\d+)?)px\s*,/g;
  const tocadas = new WeakSet(), vistas = new WeakMap();
  function ajustar(reglas){
    for (const r of reglas){
      try {
        if (r.cssRules && r.type !== 1) { ajustar(r.cssRules); continue; }
        if (!r.style || tocadas.has(r)) continue;
        const g = r.style.getPropertyValue("grid-template-columns");
        if (g && /repeat\(\s*auto-(fill|fit)/.test(g) && RE.test(g)){
          RE.lastIndex = 0;
          r.style.setProperty("grid-template-columns", g.replace(RE, "minmax(min($1px, 100%),"), r.style.getPropertyPriority("grid-template-columns"));
          tocadas.add(r);
        }
        RE.lastIndex = 0;
      } catch (e) {}
    }
  }
  function revisarHojas(){
    for (const h of document.styleSheets){
      let reglas = null;
      try { reglas = h.cssRules; } catch (e) { continue; }
      /* cada hoja se recorre una sola vez, salvo que le hayan agregado reglas: antes se releía todo el diseño
         cada vez que un complemento sumaba sus estilos, y eso demoraba la apertura */
      if (!reglas || vistas.get(h) === reglas.length) continue;
      vistas.set(h, reglas.length);
      ajustar(reglas);
    }
  }
  revisarHojas();
  /* los complementos que agregan estilos después también entran */
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; revisarHojas(); }); }).observe(document.head, {childList: true});

  const css = document.createElement("style");
  css.id = "lp-letra-grande";
  css.textContent = `
#tabbar button span{white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:clip}
@media (width<=320px){#tabbar button{font-size:11.5px;padding-left:0;padding-right:0}#tabbar svg{width:40px;padding:3px 9px}}
@media (width<=260px){#tabbar button{font-size:10.5px;letter-spacing:-.01em}}
@media (width<=215px){#tabbar button span{clip-path:inset(50%);position:absolute;width:1px;height:1px;overflow:hidden}#tabbar button{min-height:48px}}
#toast{flex-wrap:wrap;row-gap:4px}
#toast > span{min-width:0;overflow-wrap:anywhere}
@media (width<=300px){.lib-head{flex-wrap:wrap;gap:4px 10px}.lib-head h2{min-width:0;overflow-wrap:anywhere}}
.chip,.hoja-i b,.hoja-i small,.sn-i,.lib-txt b,.lib-txt small,.pn-l small,.td-rap button b,.td-rap button small{overflow-wrap:anywhere}
.td-rap button{min-width:0;overflow-wrap:anywhere}
@media (width<=300px){.app.nav-app[data-sec=hoy] .td-rap{grid-template-columns:minmax(0,1fr)}}
@media (width<=300px){.paper{overflow-wrap:anywhere}.doc-bar .btn{white-space:normal;min-width:0;max-width:100%;overflow-wrap:anywhere}}`;
  document.head.appendChild(css);
})();
