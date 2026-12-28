/* Lapacho: pedidos a la IA de un toque (desde la versión 152 aligerada).
   Suma «Pedidos a la IA» en Herramientas, junto a «IA en el aula», y un acceso en «Preguntas y pruebas».
   Son los cinco pedidos que más usan los docentes en las apps de IA para el aula (adaptar un texto a otro
   nivel, preguntas para una prueba, ficha de trabajo, devolución sobre un escrito y una secuencia de clases),
   más otros tres que ofrecen Gemini en Classroom, Khanmigo y Teachy: rúbrica, una actividad en tres niveles
   y el guion de unas diapositivas. Las preguntas pueden salir de un texto pegado, como en Wayground.
   Desde la versión 153 suma cinco más: disparador para abrir la clase, ejemplos de la vida real,
   errores frecuentes, vocabulario del tema y un tablero de opciones para que cada estudiante elija.
   Cada pedido se arma con el espacio curricular, el curso, el tema, los contenidos
   y los NAP de la planificación abierta, y se puede editar antes de usarlo.
   Lapacho no manda nada por su cuenta: copia el pedido y abre Claude, Gemini o ChatGPT en otra pestaña,
   donde el docente lo pega y lo envía. Antes de copiar, quita nombres de estudiantes de sus cursos,
   documentos, correos, teléfonos y datos de salud (iaSalida), igual que el resto de la app.
   Si en Ajustes está activado «Usar Lapacho sin IA», el acceso no se muestra.
   No guarda nada. Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && document.getElementById("btn-ia");
  if (!listo()) return;
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const v = id => { try { return typeof val === "function" ? String(val(id) || "").trim() : ""; } catch (e) { return ""; } };
  const sinIA = () => { try { return typeof leerPref === "function" && !!leerPref().iaOff; } catch (e) { return false; } };
  const corto = (t, n) => { t = String(t || "").replace(/\n{3,}/g, "\n\n").trim(); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t; };

  const SITIOS = [
    ["claude", "Claude", "https://claude.ai/new"],
    ["gemini", "Gemini", "https://gemini.google.com/app"],
    ["chatgpt", "ChatGPT", "https://chatgpt.com/"]
  ];

  /* ---------- lo que se toma de la planificación abierta ---------- */
  function contexto(){
    let materia = "", curso = "";
    try { materia = typeof labelOf === "function" ? labelOf("materia") : ""; } catch (e) {}
    try { curso = v("curso") || (typeof anioSec === "function" ? anioSec(v("anio")) : ""); } catch (e) { curso = v("curso"); }
    let tema = "";
    try { tema = typeof temaVisible === "function" ? String(temaVisible() || "").trim() : v("tema"); } catch (e) { tema = v("tema"); }
    return {materia, curso, tema, anio: v("anio"), contenidos: corto(v("contenidos"), 700), nap: corto(v("nap"), 700), criterios: corto(v("criterios"), 500)};
  }

  /* ---------- los cinco pedidos ---------- */
  const NIVELES = [["simple", "Más simple, para quienes leen con dificultad"], ["curso", "Para el nivel del curso"], ["exigente", "Más exigente, para quienes van adelante"]];
  const PEDIDOS = [
    {k: "preguntas", t: "Preguntas para una prueba", d: "Opción múltiple y verdadero o falso, listas para pegar en tu banco.", texto: "Texto base (opcional): si lo pegás, las preguntas salen de ese texto"},
    {k: "ficha", t: "Ficha de trabajo", d: "Consignas graduadas para resolver en clase.", texto: false},
    {k: "adaptar", t: "Adaptar un texto", d: "El mismo texto, más simple o más exigente.", texto: "El texto que querés adaptar"},
    {k: "devolucion", t: "Devolución sobre un escrito", d: "Comentarios para un trabajo de un estudiante, sin nota.", texto: "El escrito del estudiante"},
    {k: "secuencia", t: "Secuencia de clases", d: "Clases con inicio, desarrollo, cierre y evaluación.", texto: false},
    {k: "rubrica", t: "Rúbrica", d: "Criterios y cuatro niveles de logro, con puntaje.", texto: false},
    {k: "niveles", t: "Una actividad en tres niveles", d: "La misma consigna con más apoyo, para el curso y con más desafío.", texto: "La actividad que querés diferenciar (opcional)"},
    {k: "diapositivas", t: "Diapositivas para la clase", d: "Guion de una presentación corta, para armar en Slides o PowerPoint.", texto: false},
    {k: "disparador", t: "Disparador para abrir la clase", d: "Una pregunta, un caso o un desafío para empezar.", texto: false},
    {k: "ejemplos", t: "Ejemplos de la vida real", d: "Situaciones cotidianas y de Tucumán donde aparece el tema.", texto: false},
    {k: "errores", t: "Errores frecuentes", d: "Las confusiones típicas del tema y cómo trabajarlas.", texto: false},
    {k: "vocabulario", t: "Vocabulario del tema", d: "Glosario con definiciones simples y una actividad.", texto: "Texto del que sacar las palabras (opcional)"},
    {k: "tablero", t: "Tablero de opciones", d: "Nueve actividades para que cada estudiante elija cuáles hacer.", texto: false}
  ];
  let P = {k: "preguntas", nivel: "simple", cant: "10", clases: "4", dur: "80", diapos: "8", texto: "", texto2: "", editado: null};

  function encabezado(c){
    const L = [`Soy docente de una escuela secundaria de Tucumán, Argentina${+c.anio >= 10 ? " (Ciclo Orientado)" : +c.anio >= 7 ? " (Ciclo Básico)" : ""}.`];
    if (c.materia) L.push(`Espacio curricular: ${c.materia}.`);
    if (c.curso) L.push(`Curso: ${c.curso}.`);
    if (c.tema) L.push(`Tema: ${c.tema}.`);
    if (c.contenidos) L.push(`Contenidos que estoy trabajando:\n${c.contenidos}`);
    if (c.nap) L.push(`NAP y aprendizajes del Diseño Curricular de Tucumán:\n${c.nap}`);
    return L.join("\n");
  }
  const tema = c => c.tema || "el tema que estoy trabajando";
  const curso = c => c.curso || "el curso";

  function armar(){
    const c = contexto(), h = encabezado(c), ed = typeof edadDeAnio === "function" ? edadDeAnio(c.anio) : "", cierre = `Escribí en español de Argentina, con un lenguaje claro para estudiantes de ${ed ? ed + " años" : "secundaria"}. No inventes datos: si algo no es seguro, decilo.`;
    switch (P.k){
      case "preguntas": return `${h}\n\nEscribí ${P.cant} preguntas sobre ${tema(c)} para una prueba de ${curso(c)}: la mayoría de opción múltiple con cuatro opciones y una sola correcta, y algunas de verdadero o falso. Que evalúen comprensión y no solo memoria, y que las opciones incorrectas sean errores comunes de los estudiantes.${P.texto ? " Basalas solo en el texto que va al final." : ""}\n\nUsá exactamente este formato, sin títulos ni comentarios, para poder pegarlas en mi banco de preguntas:\n\n1. Enunciado de la pregunta\na) Opción\nb) Opción\nc) Opción\nd) Opción\nRespuesta: b\nExplicación: por qué es la correcta, en una oración\n\n2. Afirmación para verdadero o falso\nRespuesta: V\nExplicación: por qué, en una oración\n\n${cierre}${P.texto ? `\n\nTexto:\n${P.texto}` : ""}`;
      case "ficha": return `${h}\n\nArmá una ficha de trabajo sobre ${tema(c)} para ${curso(c)}, para resolver en una clase de ${P.dur} minutos. Que tenga un título, una explicación breve o un texto corto para leer, y entre 4 y 6 consignas que vayan de lo más simple a lo más complejo (reconocer, relacionar, explicar, aplicar a un caso de Tucumán). Agregá al final una consigna de cierre para revisar lo aprendido. Que entre en una hoja A4 y se pueda imprimir en blanco y negro.\n\n${cierre}`;
      case "adaptar": {
        const n = {simple: "más simple, para estudiantes de " + curso(c) + " que leen con dificultad: oraciones cortas, palabras de uso común y las palabras técnicas explicadas entre paréntesis", curso: "adecuado para estudiantes de " + curso(c), exigente: "más exigente, para estudiantes de " + curso(c) + " que van adelante: con más vocabulario específico y relaciones entre ideas"}[P.nivel];
        return `${h}\n\nAdaptá el texto que va al final a un nivel ${n}. Mantené los conceptos importantes y no agregues información que no esté en el original. Después del texto adaptado, sumá tres preguntas de comprensión.\n\n${cierre}\n\nTexto:\n${P.texto || "[pegá acá el texto]"}`;
      }
      case "devolucion": return `${h}\n\nEscribí una devolución para el escrito de un estudiante que va al final.${c.criterios ? `\nLos criterios de evaluación son:\n${c.criterios}` : ""}\nQue hable de vos al estudiante, que sea breve y amable: dos cosas que logró, con un ejemplo de su texto, dos cosas para mejorar, con una sugerencia concreta para cada una, y una pregunta que lo haga pensar. No pongas nota.\n\n${cierre}\n\nEscrito del estudiante:\n${P.texto || "[pegá acá el escrito]"}`;
      case "rubrica": return `${h}\n\nArmá una rúbrica para evaluar ${P.texto2 || "el trabajo final"} sobre ${tema(c)} en ${curso(c)}.${c.criterios ? `\nMis criterios de evaluación son:\n${c.criterios}` : ""}\nUsá entre 3 y 5 criterios y cuatro niveles (Logrado, En proceso avanzado, En proceso, Inicial), con una descripción observable de cada nivel. Asigná puntos a cada nivel de modo que el total sea 10, y explicá cómo pasar el puntaje a una nota de 1 a 10. Presentala como tabla.\n\n${cierre}`;
      case "niveles": return `${h}\n\n${P.texto ? "Tomá la actividad que va al final y armala" : `Proponé una actividad sobre ${tema(c)} para ${curso(c)} y armala`} en tres versiones con el mismo propósito: una con más apoyo (consignas cortas, de a una, con un ejemplo resuelto y vocabulario explicado), una para el nivel del curso y una con más desafío (que pida relacionar, justificar o crear). Las tres tienen que poder trabajarse a la vez en la misma clase, sin que se note quién recibe cuál.\n\n${cierre}${P.texto ? `\n\nActividad:\n${P.texto}` : ""}`;
      case "diapositivas": return `${h}\n\nArmá el guion de una presentación de ${P.diapos} diapositivas sobre ${tema(c)} para ${curso(c)}. Para cada diapositiva: título, de 2 a 4 líneas cortas de texto (no párrafos) y una sugerencia de imagen o esquema. Incluí una diapositiva con una pregunta para abrir la clase y una con una actividad para el cierre. Que se pueda proyectar y leer desde el fondo del aula.\n\n${cierre}`;
      case "disparador": return `${h}\n\nProponé tres disparadores distintos para abrir una clase de ${P.dur} minutos sobre ${tema(c)} en ${curso(c)}: una pregunta que genere debate, una situación o caso cercano a la vida de los estudiantes de Tucumán y un desafío corto o una imagen para observar (describila, no la inventes como si existiera). Para cada uno: qué decir o mostrar, qué respuestas pueden aparecer y cómo usarlas para entrar en el tema. Que cada disparador lleve menos de 10 minutos y no necesite internet.\n\n${cierre}`;
      case "ejemplos": return `${h}\n\nDame ${P.cant === "15" ? "10" : P.cant === "5" ? "5" : "8"} ejemplos de la vida real donde aparece ${tema(c)}, pensados para estudiantes de ${curso(c)} de Tucumán: situaciones de la casa, el barrio, la escuela, el trabajo, la producción de la provincia (caña de azúcar, limón, arándanos, industria), el clima o la geografía del lugar. Para cada ejemplo: la situación en dos o tres oraciones, qué parte del tema muestra y una pregunta para hacer en clase. Si un dato numérico no es seguro, no lo pongas.\n\n${cierre}`;
      case "errores": return `${h}\n\nListá los errores y las ideas previas más frecuentes de los estudiantes de ${curso(c)} sobre ${tema(c)}. Para cada uno: cómo se nota en una respuesta o en un ejercicio, por qué suele aparecer, una pregunta o actividad corta para detectarlo al principio de la clase y una forma de trabajarlo sin dejar en evidencia a nadie. Ordenalos del más común al menos común.\n\n${cierre}`;
      case "vocabulario": return `${h}\n\n${P.texto ? "Tomá el texto que va al final y armá" : "Armá"} un glosario con las ${P.cant === "5" ? "8" : P.cant === "15" ? "15" : "12"} palabras más importantes ${P.texto ? "de ese texto" : `para entender ${tema(c)}`} en ${curso(c)}. Para cada palabra: una definición corta con palabras simples, un ejemplo de uso en una oración y, si ayuda, una palabra de la misma familia. Ordenalas en el orden en que conviene enseñarlas. Al final, proponé una actividad breve para practicar el vocabulario (por ejemplo, unir palabra y definición o completar oraciones).\n\n${cierre}${P.texto ? `\n\nTexto:\n${P.texto}` : ""}`;
      case "tablero": return `${h}\n\nArmá un tablero de opciones de 3 por 3 (nueve actividades) sobre ${tema(c)} para ${curso(c)}, para que cada estudiante elija tres actividades que formen una línea, como en el ta-te-ti. Que las actividades sean variadas (escribir, dibujar o hacer un esquema, resolver, investigar en el libro o la carpeta, explicar oralmente, crear algo) y de distinta dificultad, y que la del centro sea la más importante del tema. Para cada actividad: una consigna clara y qué tienen que entregar. Que se pueda hacer sin internet y con materiales de la escuela. Al final, sumá una rúbrica breve que sirva para cualquiera de las nueve.\n\n${cierre}`;
      case "secuencia": return `${h}\n\nProponé una secuencia de ${P.clases} clases de ${P.dur} minutos sobre ${tema(c)} para ${curso(c)}, de acuerdo con el Diseño Curricular de Tucumán y los NAP. Para cada clase: propósito, inicio (con recuperación de ideas previas), desarrollo con actividades en las que los estudiantes sean protagonistas, cierre y una forma de evaluación formativa. Al final, una propuesta de evaluación de la secuencia con criterios. Tené en cuenta que en el aula puede no haber internet.\n\n${cierre}`;
    }
    return h;
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = document.getElementById("lp-iar");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-iar"; d.setAttribute("aria-labelledby", "lp-iar-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-iar-t">Pedidos a la IA</h2><button type="button" class="linkbtn" data-iar="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll" id="lp-iar-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("input", cambio);
    d.addEventListener("change", cambio);
    d.addEventListener("close", () => { const app = document.getElementById("app"), t = document.getElementById("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }

  const sel = (k, l, opts, val) => `<div class="f"><label for="lp-iar-${k}">${l}</label><select id="lp-iar-${k}" data-iar-v="${k}">${opts.map(([a, b]) => `<option value="${a}"${a === val ? " selected" : ""}>${esc(b)}</option>`).join("")}</select></div>`;

  function pintar(){
    const panel = document.getElementById("lp-iar-panel"); if (!panel) return;
    const c = contexto(), p = PEDIDOS.find(x => x.k === P.k);
    const datos = [c.materia, c.curso, c.tema].filter(Boolean).join(" · ");
    let extra = "";
    if (P.k === "preguntas") extra = sel("cant", "Cantidad", [["5", "5 preguntas"], ["10", "10 preguntas"], ["15", "15 preguntas"]], P.cant);
    if (P.k === "ejemplos" || P.k === "vocabulario") extra = sel("cant", "Cantidad", P.k === "ejemplos" ? [["5", "5 ejemplos"], ["10", "8 ejemplos"], ["15", "10 ejemplos"]] : [["5", "8 palabras"], ["10", "12 palabras"], ["15", "15 palabras"]], P.cant);
    if (P.k === "disparador") extra = sel("dur", "Duración de la clase", [["40", "40 minutos"], ["80", "80 minutos"], ["120", "120 minutos"]], P.dur);
    if (P.k === "ficha") extra = sel("dur", "Duración de la clase", [["40", "40 minutos"], ["80", "80 minutos"], ["120", "120 minutos"]], P.dur);
    if (P.k === "secuencia") extra = sel("clases", "Clases", [["3", "3 clases"], ["4", "4 clases"], ["6", "6 clases"], ["8", "8 clases"]], P.clases) + sel("dur", "Duración de cada clase", [["40", "40 minutos"], ["80", "80 minutos"], ["120", "120 minutos"]], P.dur);
    if (P.k === "adaptar") extra = sel("nivel", "Nivel", NIVELES, P.nivel);
    if (P.k === "diapositivas") extra = sel("diapos", "Diapositivas", [["6", "6 diapositivas"], ["8", "8 diapositivas"], ["12", "12 diapositivas"]], P.diapos);
    if (P.k === "rubrica") extra = `<div class="f"><label for="lp-iar-texto2">Qué se evalúa</label><input id="lp-iar-texto2" data-iar-v="texto2" value="${esc(P.texto2)}" placeholder="El trabajo final, una exposición, un informe…" autocomplete="off"></div>`;
    const pedido = P.editado != null ? P.editado : armar();
    panel.innerHTML = `<p class="hint">Elegí un pedido. Lapacho lo arma con ${datos ? `<b>${esc(datos)}</b>` : "la planificación abierta"}, lo copia y abre la IA que uses: ahí lo pegás y lo enviás. Lapacho no manda nada por su cuenta.</p>
      ${datos ? "" : `<p class="hint">No hay espacio curricular ni tema en la planificación abierta: completalos o escribilos en el pedido.</p>`}
      <div class="lp-iar-ped" role="group" aria-label="Pedido">${PEDIDOS.map(x => `<button type="button" class="lp-iar-b" data-iar="pedido" data-iark="${x.k}" aria-pressed="${x.k === P.k}"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></button>`).join("")}</div>
      ${extra ? `<div class="cfg-grid">${extra}</div>` : ""}
      ${p.texto ? `<div class="f"><label for="lp-iar-texto">${esc(p.texto)}</label><textarea id="lp-iar-texto" data-iar-v="texto" rows="5">${esc(P.texto)}</textarea><small class="hint">Al copiar, Lapacho quita los nombres de tus estudiantes y otros datos personales, y te pregunta por lo dudoso. Puede escaparse alguno: revisá el texto antes.</small></div>` : ""}
      <div class="f"><label for="lp-iar-pedido">El pedido (podés cambiarlo)</label><textarea id="lp-iar-pedido" data-iar-v="pedido" rows="9">${esc(pedido)}</textarea>${P.editado != null ? `<button type="button" class="linkbtn" data-iar="rehacer">Volver al pedido armado por Lapacho</button>` : ""}</div>
      <div class="cur-bar lp-iar-ir">${SITIOS.map(([k, n], i) => `<button type="button" class="btn btn-sm${i ? "" : " btn-primary"}" data-iar="ir" data-iars="${k}">Abrir en ${n}</button>`).join("")}<button type="button" class="btn btn-sm" data-iar="copiar">Solo copiar</button></div>
      <p class="hint" id="lp-iar-nota" aria-live="polite"></p>
      ${P.k === "preguntas" ? `<p class="hint">Cuando la IA responda, copiá las preguntas y pegalas en «Preguntas y pruebas», en «Pegar preguntas de la IA». Revisalas antes de usarlas.</p>` : `<p class="hint">Revisá siempre lo que responda la IA antes de usarlo en clase.</p>`}`;
  }

  function texto(){
    const ta = document.getElementById("lp-iar-pedido");
    const t = ta ? ta.value : armar();
    return t;
  }
  function nota(a){
    const q = [];
    if (a.nombres) q.push(`${a.nombres} ${a.nombres === 1 ? "nombre" : "nombres"} de estudiantes`);
    if (a.salud) q.push(`${a.salud} ${a.salud === 1 ? "dato" : "datos"} de salud`);
    if (a.otros) q.push(`${a.otros} ${a.otros === 1 ? "dato personal" : "datos personales"}`);
    return q.length ? `Antes de copiar, Lapacho quitó ${q.join(", ")}.` : "";
  }
  function copiarYa(t){
    /* Sin await antes de abrir la pestaña: algunos navegadores bloquean la ventana si se pierde el toque. */
    let ok = true;
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(() => { try { copyTextFallback(t); } catch (e) {} }); else copyTextFallback(t); }
    catch (e) { try { copyTextFallback(t); } catch (e2) { ok = false; } }
    return ok;
  }

  function clic(e){
    const b = e.target.closest("[data-iar]"); if (!b) return;
    switch (b.dataset.iar){
      case "cerrar": try { cerrarDialogo("lp-iar"); } catch (err) { b.closest("dialog").close(); } return;
      case "pedido": if (P.k !== b.dataset.iark) P.texto = ""; P.k = b.dataset.iark; P.editado = null; pintar(); { const x = document.querySelector(`#lp-iar [data-iark="${P.k}"]`); if (x) x.focus(); } return;
      case "rehacer": P.editado = null; pintar(); return;
      case "copiar": case "ir": {
        const el = document.getElementById("lp-iar-nota");
        iaSalida(texto(), a => {
        const ok = copiarYa(a.texto), n = nota(a);
        if (b.dataset.iar === "ir"){
          const s = SITIOS.find(x => x[0] === b.dataset.iars);
          if (!navigator.onLine){ if (el) el.textContent = `${n} Sin conexión: el pedido quedó copiado para cuando tengas internet.`.trim(); return; }
          window.open(s[2], "_blank", "noopener");
          if (el) el.textContent = `${n} ${ok ? `El pedido quedó copiado: en ${s[1]}, pegalo en el chat y envialo.` : "No se pudo copiar: seleccioná el pedido y copialo a mano."}`.trim();
        } else if (el) el.textContent = `${n} ${ok ? "Pedido copiado." : "No se pudo copiar: seleccioná el pedido y copialo a mano."}`.trim();
        }, m => { if (el) el.textContent = m || "No se copió nada."; });
        return;
      }
    }
  }
  function cambio(e){
    const t = e.target, k = t.dataset && t.dataset.iarV; if (!k) return;
    if (k === "pedido"){ P.editado = t.value; return; }
    P[k] = t.value;
    if (k === "texto" || k === "texto2"){ if (P.editado == null){ const ta = document.getElementById("lp-iar-pedido"); if (ta) ta.value = armar(); } return; }
    if (e.type === "change"){ P.editado = null; pintar(); const x = document.getElementById(`lp-iar-${k}`); if (x) x.focus(); }
  }

  function abrir(k, txt){
    if (sinIA()){ aviso("Activaste «Usar Lapacho sin IA» en Ajustes. Desactivalo para usar los pedidos."); return; }
    if (typeof k === "string" && PEDIDOS.some(x => x.k === k)){ P.k = k; P.editado = null; }
    if (typeof txt === "string" && txt.trim()) P.texto = txt.trim().slice(0, 12000);
    dialogo(); pintar();
    try { abrirDialogo("lp-iar"); } catch (e) { const d = document.getElementById("lp-iar"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpPedidosIA = abrir;

  /* ---------- estilos ---------- */
  if (!document.getElementById("lp-iar-css")){
    const s = document.createElement("style"); s.id = "lp-iar-css";
    s.textContent = `.lp-iar-ped{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(200px,100%),1fr));gap:8px;margin:10px 0}
.lp-iar-b{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;min-height:48px;padding:10px 12px;border:1px solid var(--line,#ccc);border-radius:10px;background:var(--card,transparent);color:inherit;font:inherit;cursor:pointer;min-width:0;overflow-wrap:anywhere}
.lp-iar-b small{color:var(--muted)}
.lp-iar-b[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
#lp-iar textarea{width:100%}
.lp-iar-ir .btn{white-space:normal;max-width:100%}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos ---------- */
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-iarapida"] = "ia"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object") LP_GR_ID["btn-iarapida"] = LP_GR_ID["btn-preg"] || LP_GR_ID["btn-ia"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-preg")); if (g && !g[1].includes("btn-iarapida")) g[1].splice(g[1].indexOf("btn-preg") + 1, 0, "btn-iarapida"); } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "iarapida")) CT_RUTAS.push({id: "iarapida", t: "Pedidos a la IA", d: "Preguntas, ficha, texto adaptado, devolución, secuencia, rúbrica, tres niveles, diapositivas, disparador, ejemplos, errores frecuentes, vocabulario o tablero de opciones, para pegar en Claude, Gemini o ChatGPT.", a: () => abrir(), p: [[/pedido\w* (a|para) (la )?ia|prompt\w*|chatgpt|gemini|adaptar (un |el )?texto|texto (mas )?simple|devolucion (de|para|sobre) (un |el )?(escrito|trabajo)|rubrica|diapositivas?|presentacion|tres niveles|diferenciad\w*|disparador\w*|ejemplos? (de la )?vida (real|cotidiana)|errores (frecuentes|comunes|tipicos)|ideas previas|vocabulario|glosario|tablero de (opciones|eleccion)|menu de actividades/, 6]]}); } catch (e) {}

  const ia = document.getElementById("btn-ia");
  if (ia && !document.getElementById("btn-iarapida")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-iarapida";
    m.innerHTML = `<b>Pedidos a la IA</b><small>Preguntas, fichas y más, para Claude, Gemini o ChatGPT</small>`;
    ia.insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const S = document.getElementById("sidenav"); if (!S) return;
    let n = S.querySelector('[data-proxy="btn-iarapida"]');
    if (!n){
      const a = S.querySelector('[data-proxy="btn-ia"]'); if (!a) return;
      n = document.createElement("button");
      n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-iarapida"; n.textContent = "Pedidos a la IA";
      a.insertAdjacentElement("afterend", n);
      try { if (typeof lpIconizar === "function") lpIconizar(S); } catch (e) {}
    }
  }
  function visibles(){
    const off = sinIA();
    document.querySelectorAll('#btn-iarapida,[data-proxy="btn-iarapida"],.lp-iar-acceso').forEach(x => {
      /* solo se destapa lo que tapó este ajuste: así no se pisa el filtro del buscador de herramientas */
      if (off){ if (!x.hidden){ x.hidden = true; x.dataset.lpIarOff = "1"; } }
      else if (x.dataset.lpIarOff){ x.hidden = false; delete x.dataset.lpIarOff; }
    });
  }
  function accesoPreg(){
    const box = document.getElementById("pq-traer"); if (!box || document.querySelector("#preg .lp-iar-acceso")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-sm lp-iar-acceso"; b.textContent = "Pedir preguntas a la IA";
    b.addEventListener("click", () => abrir("preguntas"));
    box.insertAdjacentElement("afterend", b);
  }
  sidenav(); accesoPreg(); visibles();
  try { if (typeof lpIconizar === "function") lpIconizar(document.getElementById("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); accesoPreg(); visibles(); }); }).observe(document.getElementById("app") || document.body, {childList: true, subtree: true});
  document.addEventListener("change", e => { if (e.target && e.target.dataset && e.target.dataset.iapref) setTimeout(visibles, 0); });
})();
