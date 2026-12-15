/* Lapacho: arreglos para usar la app en el celular (desde la versión 152).
   - Pestañas a la vista: en pantallas como Biblioteca, Banco de actividades, Capacitaciones, Trámites, Carpeta,
     Derechos y Entregas, las secciones que no entraban quedaban escondidas a la derecha. Ahora pasan a otra fila,
     como ya pasaba en Mi legajo. En Cierre del año, la tabla de fechas se corría a la derecha y la columna
     «Estado» quedaba cortada: ahora se desliza de costado.
   - Hoja A4 en modo oscuro: la hoja es blanca, pero los títulos tomaban el verde claro del modo oscuro y casi no se
     leían. Ahora usan el mismo color oscurecido, en pantalla y al imprimir.
   - Botones chicos: el «Ir» de Mi legajo y de Cierre del año, y los avisos de dato faltante, tienen más lugar
     para tocarlos con el dedo.
   Solo agrega reglas de diseño: no toca datos ni planificaciones. Este archivo no depende de la página fuente: lo
   suma herramientas/aligerar.js al publicar. Si la app cambia los nombres de las clases, no hace nada. */
(function(){
  "use strict";
  const OSCURO = ":root[data-theme=dark] .a4-pag, :root[data-estilo=high-density] .a4-pag";
  const css = document.createElement("style");
  css.id = "lp-celular";
  css.textContent = `
.seg.tabs{flex-wrap:wrap;overflow:visible}
@media (width<=560px){.seg.tabs button{flex:1 1 auto;min-height:40px}#ci-panel .gr-tw{overflow-x:auto}}
${OSCURO}{--lp-a4-acento:color-mix(in srgb,var(--accent) 48%,#000)}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .a4-pag{--lp-a4-acento:color-mix(in srgb,var(--accent) 48%,#000)}}
.a4-pag .paper h2{color:var(--lp-a4-acento,var(--accent))}
.a4-pag .paper .d-tema{border-bottom-color:var(--lp-a4-acento,var(--accent))}
.a4-pag .d-table thead th{background:color-mix(in srgb,var(--lp-a4-acento,var(--accent)) 11%,#fff)}
#legajo .linkbtn[data-legir]{min-width:44px;padding:0 10px;margin-left:-10px;text-align:left}
#cierreanio .linkbtn[data-ciir]{min-width:44px;padding:3px 8px;text-align:center;flex:none}
@media screen and (pointer:coarse){button.falta{display:inline-block;min-height:24px;min-width:24px;padding:2px 6px}}`;
  document.head.appendChild(css);
})();
