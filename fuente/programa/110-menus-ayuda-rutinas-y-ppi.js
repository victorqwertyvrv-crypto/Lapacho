/* ============================================================
   Menús, pestañas y ayuda
   ============================================================ */
const MODO_DESC = {
  clase:"Una clase con inicio, desarrollo y cierre.",
  secuencia:"De 3 a 10 clases sobre un mismo tema, con la fecha de cada una.",
  proyecto:"Aprendizaje basado en proyectos, con fases y producto final. Podés partir de un proyecto PLaNEA.",
  anual:"Los saberes del año repartidos en unidades según el calendario escolar."
};
function cerrarMenus(enfocar){
  document.querySelectorAll(".menu-pop").forEach(p => {
    if (p.hidden) return;
    p.hidden = true;
    const b = p.previousElementSibling;
    if (b){ b.setAttribute("aria-expanded", "false"); if (enfocar) b.focus(); }
  });
}
function initMenus(){
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-menu]");
    if (b){
      const pop = b.nextElementSibling, abrir = pop.hidden;
      cerrarMenus();
      if (abrir){
        pop.hidden = false; b.setAttribute("aria-expanded", "true");
        pop.classList.remove("izq");
        if (pop.getBoundingClientRect().right > document.documentElement.clientWidth - 8) pop.classList.add("izq");
        const f = pop.querySelector("button"); if (f) f.focus();
      }
      return;
    }
    if (!e.target.closest(".menu-pop") || e.target.closest('[role="menuitem"]')) cerrarMenus();
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (document.querySelector(".menu-pop:not([hidden])")){ e.preventDefault(); cerrarMenus(true); }
  });
}
function setTab(grupo, valor){
  document.querySelectorAll(`[data-tabs="${grupo}"] [data-tab]`).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === valor)));
  document.querySelectorAll(`[data-panel^="${grupo}:"]`).forEach(p => { p.hidden = p.dataset.panel !== `${grupo}:${valor}`; });
  state.tabs[grupo] = valor;
  try { const act = document.querySelector(`[data-tabs="${grupo}"] [data-tab="${valor}"]`); if (act && act.parentElement.scrollWidth > act.parentElement.clientWidth) act.scrollIntoView({block:"nearest", inline:"nearest"}); } catch (e) { logSilencioso(e); }
  if (grupo === "cur") renderCurTab(valor);
  if (grupo === "aula") renderAula(valor);
  if (grupo === "banco"){ $("ru-tema-f").hidden = valor === "mias"; ruTemaPintar(); if (valor === "rutinas") renderRutinas(); else if (valor === "dinam") renderDinam(); else if (valor === "ia") renderIA(); else renderBanco(); }
}
function abrirBanco(tab){ abrirDialogo("banco"); setTab("banco", tab || state.tabs.banco || "mias"); }

/* ============================================================
   Rutinas de pensamiento y evaluación formativa
   Fuente de las rutinas: Proyecto Cero (Harvard), «Visible Thinking».
   ============================================================ */
const RUTINAS = [
  {id:"vpp", n:"Veo, pienso, me pregunto", m:"inicio", min:"10 a 15 min", pz:true,
   para:"Explorar una imagen, un objeto, un video breve o un fenómeno antes de explicar.",
   pasos:["¿Qué ves?", "¿Qué pensás que está pasando?", "¿Qué te preguntás?"],
   c:"Rutina «Veo, pienso, me pregunto» sobre {t}: en parejas observan la imagen o el fenómeno que se presenta y anotan qué ven, qué piensan que está pasando y qué se preguntan. Se comparten algunas respuestas y las preguntas quedan en el pizarrón para retomarlas al cierre."},
  {id:"pmi", n:"Pienso, me interesa, investigo", m:"inicio", min:"15 min", pz:true,
   para:"Recuperar ideas previas y abrir preguntas al empezar un tema.",
   pasos:["¿Qué creés que sabés sobre el tema?", "¿Qué preguntas o dudas te genera?", "¿Cómo podrías averiguarlo?"],
   c:"Rutina «Pienso, me interesa, investigo»: cada estudiante escribe qué cree que sabe sobre {t}, qué le genera dudas y cómo podría averiguarlo. Se arma entre todos una lista de preguntas para investigar durante la clase."},
  {id:"puente", n:"Puente 3-2-1", m:"inicio", min:"10 min al inicio y 10 al cierre", pz:true,
   para:"Ver cómo cambian las ideas entre el principio y el final de un tema.",
   pasos:["3 ideas", "2 preguntas", "1 comparación o metáfora", "Al final: repetir y comparar"],
   c:"Puente 3-2-1 sobre {t}: al empezar, cada estudiante escribe 3 ideas, 2 preguntas y 1 comparación. Al cierre repite el ejercicio y explica en una oración qué cambió en lo que pensaba."},
  {id:"porque", n:"¿Qué te hace decir eso?", m:"desarrollo", min:"durante la clase", pz:true,
   para:"Pedir que fundamenten lo que dicen con evidencias.",
   pasos:["¿Qué está pasando?", "¿Qué te hace decir eso?"],
   c:"Durante la puesta en común sobre {t}, ante cada afirmación se pregunta «¿qué te hace decir eso?» para que los estudiantes fundamenten con datos, observaciones o el texto."},
  {id:"cac", n:"Afirmar, apoyar, cuestionar", m:"desarrollo", min:"15 a 20 min", pz:true,
   para:"Analizar una afirmación o una explicación con argumentos.",
   pasos:["Hacé una afirmación", "Buscá evidencias que la apoyen", "Planteá una pregunta que la cuestione"],
   c:"Rutina «Afirmar, apoyar, cuestionar»: en grupos formulan una afirmación sobre {t}, buscan evidencias que la apoyen y escriben una pregunta que la ponga en duda. Cada grupo comparte su afirmación y el resto la discute."},
  {id:"cav", n:"Círculo de puntos de vista", m:"desarrollo", min:"15 a 20 min", pz:true,
   para:"Considerar distintas perspectivas sobre un tema o un problema.",
   pasos:["Elegí un punto de vista", "Pienso que… (desde ese punto de vista)", "Una pregunta que tengo desde ese punto de vista es…"],
   c:"Círculo de puntos de vista sobre {t}: cada grupo asume la mirada de un actor distinto, explica qué piensa desde ese lugar y qué se pregunta. Se comparan las perspectivas en una puesta en común."},
  {id:"pjc", n:"Pensar, juntarse, compartir", m:"desarrollo", min:"5 a 10 min", pz:false,
   para:"Que todos piensen antes de que respondan los de siempre.",
   pasos:["Pensar solo un minuto", "Comparar con un compañero", "Compartir con el grupo"],
   c:"Ante una pregunta sobre {t}, cada estudiante piensa solo un minuto, después compara su respuesta con un compañero y algunas parejas la comparten con el grupo."},
  {id:"cad", n:"Conectar, ampliar, desafiar", m:"cierre", min:"10 min", pz:true,
   para:"Relacionar lo nuevo con lo que ya sabían.",
   pasos:["¿Cómo se conecta con lo que ya sabías?", "¿Qué ideas nuevas amplían lo que pensabas?", "¿Qué te sigue desafiando?"],
   c:"Rutina «Conectar, ampliar, desafiar»: cada estudiante escribe cómo se conecta {t} con lo que ya sabía, qué idea nueva amplió lo que pensaba y qué le sigue costando."},
  {id:"antes", n:"Antes pensaba, ahora pienso", m:"cierre", min:"10 min", pz:true,
   para:"Hacer visible qué cambió en las ideas después de la clase o la secuencia.",
   pasos:["Antes pensaba…", "Ahora pienso…"],
   c:"Para cerrar, cada estudiante completa: «Antes pensaba… sobre {t}. Ahora pienso…». Se leen algunas respuestas en voz alta."},
  {id:"titular", n:"Titular", m:"cierre", min:"5 a 10 min", pz:true,
   para:"Sintetizar la idea central en pocas palabras.",
   pasos:["Escribí un titular que resuma lo más importante", "¿Cambió tu titular respecto del principio?"],
   c:"Cierre con «Titular»: en parejas escriben un titular de diario que resuma lo más importante de {t} y lo comparten. Se elige entre todos el que mejor sintetiza la clase."},
  {id:"csi", n:"Color, símbolo, imagen", m:"cierre", min:"10 a 15 min", pz:true,
   para:"Sintetizar de forma no verbal, útil para quienes se expresan mejor así.",
   pasos:["Un color que represente la idea", "Un símbolo", "Una imagen", "Explicar por qué"],
   c:"Rutina «Color, símbolo, imagen»: cada estudiante elige un color, un símbolo y una imagen que representen lo que aprendió sobre {t} y explica brevemente por qué."},
  {id:"semaforo", n:"Semáforo de comprensión", m:"desarrollo", min:"2 min", pz:false,
   para:"Saber en el momento quiénes entendieron y quiénes necesitan ayuda.",
   pasos:["Verde: lo entiendo y lo puedo explicar", "Amarillo: tengo dudas", "Rojo: necesito ayuda"],
   c:"Semáforo de comprensión: después de explicar {t}, cada estudiante muestra verde, amarillo o rojo (tarjeta o marca en la carpeta). Los verdes ayudan a los amarillos y el docente trabaja con los rojos."},
  {id:"confuso", n:"Lo más confuso", m:"cierre", min:"3 a 5 min", pz:false,
   para:"Detectar qué conviene retomar en la clase siguiente.",
   pasos:["¿Qué fue lo más confuso de hoy?", "¿Qué necesitarías para entenderlo mejor?"],
   c:"Antes de salir, cada estudiante escribe en un papel qué fue lo más confuso de la clase sobre {t}. El docente lee las respuestas y empieza la próxima clase retomando las dudas más repetidas."},
  {id:"abcd", n:"Tarjetas de respuesta (A, B, C, D)", m:"desarrollo", min:"5 min", pz:false,
   para:"Que todos respondan a la vez y el docente vea los errores frecuentes.",
   pasos:["Pregunta de opción múltiple", "Todos levantan su tarjeta al mismo tiempo", "Se discuten las respuestas distintas"],
   c:"Tarjetas de respuesta: el docente plantea dos o tres preguntas de opción múltiple sobre {t} y todos levantan su tarjeta (A, B, C o D) al mismo tiempo. Se discuten las respuestas en las que hubo diferencias."}
];
const MOM_RUT = {inicio:"Para empezar", desarrollo:"Durante la clase", cierre:"Para cerrar"};
function destinoSugerido(m){
  const d = destinosBanco();
  if (!d.length) return "";
  if (state.modo === "clase") return d.includes(m) ? m : d[0];
  if (state.modo === "secuencia") return m === "inicio" ? d[0] : m === "cierre" ? d[d.length - 1] : d[Math.min(1, d.length - 1)];
  if (state.modo === "proyecto") return m === "inicio" ? "etapa1" : m === "cierre" ? "etapa6" : "etapa4";
  return d[0];
}
function selDestino(id, m){
  const d = destinosBanco(), sug = d.includes(RUT.dest[id]) ? RUT.dest[id] : destinoSugerido(m);
  if (!d.length) return "";
  return `<label class="sr-only" for="${esc(id)}">Agregar a</label><select id="${esc(id)}" class="banco-dest">${d.map(x => `<option value="${x}"${x === sug ? " selected" : ""}>${esc(etiquetaCampo(x))}</option>`).join("")}</select>`;
}
function agregarEnCampo(dest, texto){
  const el = $(dest);
  if (!el) return false;
  el.value = el.value.trim() ? el.value.replace(/\s+$/, "") + "\n" + texto : texto;
  state.edited[dest] = true; refresh(); grow(el);
  return true;
}
/* ---------- Rutinas y dinámicas: lo que ven los estudiantes, para proyectar o en una hoja ----------
   p: «consigna|minutos|cómo trabajan»; mm: cuánto lleva como mucho (0: mientras dura la clase);
   d: qué hacer con lo que responden; f: las consignas van todas a la vez; h: tiene hoja para completar. */
const RU = Object.assign({}, {
  vpp:{mm:15, h:1, p:["¿Qué ves? Escribí solo lo que se ve, sin explicar todavía.|3|En parejas", "¿Qué pensás que está pasando?|4|En parejas", "¿Qué te preguntás?|3|En parejas", "Compartimos algunas respuestas.|4|Entre todos"],
    d:"Anotá las preguntas en el pizarrón con las palabras de ellos y volvé a leerlas al cierre: ¿cuáles ya pueden responder?"},
  pmi:{mm:15, h:1, p:["¿Qué creés que sabés sobre {t}?|4|Solos", "¿Qué preguntas o dudas te genera?|4|Solos", "¿Cómo podrías averiguarlo?|3|En parejas", "Armamos la lista de preguntas del curso.|4|Entre todos"],
    d:"Pedí que digan «creo que sé», así se animan a escribir ideas que quizá no son correctas. Son las que conviene retomar."},
  puente:{mm:20, h:1, p:["Escribí 3 ideas sobre {t}.|4|Solos", "Escribí 2 preguntas.|3|Solos", "Escribí 1 comparación: «Es como… porque…».|3|Solos", "Al terminar el tema: hacelo de nuevo y contá en una oración qué cambió.|10|Solos"],
    d:"Guardá las hojas del principio. Sin ellas no hay con qué comparar al final."},
  porque:{mm:0, f:1, p:["¿Qué está pasando?||", "¿Qué te hace decir eso?||"],
    d:"Preguntalo también cuando la respuesta es correcta. Si solo lo hacés ante un error, enseguida se dan cuenta."},
  cac:{mm:20, h:1, g:1, p:["Escriban una afirmación sobre {t}.|4|En grupos", "¿Qué datos o ejemplos la apoyan?|6|En grupos", "¿Qué pregunta la pone en duda?|4|En grupos", "Cada grupo lee la suya y el resto la discute.|6|Entre todos"],
    d:"Si un grupo no encuentra nada que ponga en duda su afirmación, pedile que piense en qué caso no se cumpliría."},
  cav:{mm:20, h:1, g:1, p:["Elijan quiénes van a ser: una persona, un grupo o una institución que tenga que ver con {t}.|2|En grupos", "Desde ese lugar, ¿qué piensan?|6|En grupos", "Desde ese lugar, ¿qué se preguntan?|4|En grupos", "Comparamos las miradas: ¿en qué coinciden y en qué no?|6|Entre todos"],
    d:"Llevá pensados cuatro o cinco actores por si los grupos eligen todos el mismo."},
  pjc:{mm:10, p:["Pensá tu respuesta, sin hablar.|1|Solos", "Compará con tu compañero. ¿Pensaron lo mismo?|3|En parejas", "Compartimos lo que conversaron.|4|Entre todos"],
    d:"Pediles que cuenten lo que pensó el compañero: así todos escuchan."},
  cad:{mm:10, h:1, p:["¿Cómo se conecta {t} con lo que ya sabías?|3|Solos", "¿Qué idea nueva amplió lo que pensabas?|3|Solos", "¿Qué te sigue costando?|2|Solos", "Compartimos algunas respuestas.|2|Entre todos"],
    d:"Lo que escriben en la tercera pregunta sirve para empezar la clase que viene."},
  antes:{mm:10, h:1, p:["Antes pensaba…|3|Solos", "Ahora pienso…|4|Solos", "Leemos algunas en voz alta.|3|Entre todos"],
    d:"Aclará que cambiar de idea es lo que se espera. Quien no cambió puede escribir de qué está más seguro y por qué."},
  titular:{mm:10, h:1, p:["Escriban un titular de diario con lo más importante sobre {t}.|4|En parejas", "Los leemos en voz alta.|2|Entre todos", "¿Cuál resume mejor la clase? ¿Por qué?|2|Entre todos"],
    d:"Un titular dice algo: «El calor pasa solo del cuerpo caliente al frío» sirve; «El calor», no."},
  csi:{mm:15, p:["Elegí un color que represente la idea principal sobre {t}.|2|Solos", "Dibujá un símbolo.|3|Solos", "Dibujá o describí una imagen.|4|Solos", "Explicá por qué elegiste cada uno.|4|En parejas"],
    d:"Lo que muestra si entendieron es la explicación, no el dibujo."},
  semaforo:{mm:2, f:1, p:["Verde: lo entiendo y lo puedo explicar.||", "Amarillo: tengo dudas.||", "Rojo: necesito ayuda.||"],
    d:"Mejor en la carpeta o con la tarjeta contra el pecho: en público, muchos muestran verde para no quedar expuestos."},
  confuso:{mm:5, p:["¿Qué fue lo más confuso de hoy?|2|Solos, en un papel sin nombre", "¿Qué necesitarías para entenderlo mejor?|2|Solos"],
    d:"Contá al empezar la clase siguiente qué leíste y qué vas a retomar. Si no ven que sirve, dejan de escribir."},
  abcd:{mm:5, f:1, preg:1, p:["Leé la pregunta sin hablar.||", "Elegí tu respuesta: A, B, C o D.||", "Levantá la tarjeta cuando se indique, todos a la vez.||"],
    d:"Preguntá primero a alguien que eligió una opción equivocada por qué le pareció correcta. Las tarjetas para imprimir están en «Tarjetas A, B, C y D»."},
  recu:{mm:8, h:1}, poe:{mm:20, h:1},
  vaciado:{mm:5, h:1, p:["Sin mirar la carpeta, escribí todo lo que recordás sobre {t}: ideas, ejemplos, dibujos, fórmulas.|3|Solos", "Abrí la carpeta y marcá con otro color lo que te habías olvidado.|2|Solos"]},
  meta:{mm:0, f:1, h:1, p:["Antes: ¿qué me piden?, ¿qué datos tengo?, ¿qué sé que me sirve?||", "Durante: ¿tienen sentido los pasos y las unidades?||", "Después: ¿el resultado es razonable?, ¿dónde me trabé?||"]}
});
/* El tema: el de la planificación, salvo que se escriba otro (solo en memoria, hasta cambiar de planificación) */
const RUT = {t:null, de:"", ab:{}, dest:{}, min:0, img:0};
function rutPlan(){ return state.modo === "proyecto" ? (valPlan("nombre") || valPlan("tema")) : valPlan("tema"); }
function temaBanco(){ const p = rutPlan(); return RUT.t !== null && RUT.de === p ? RUT.t.trim() : p; }
function temaParaRutina(){ return temaBanco() || "el tema"; }
function ruDe(id){ return RUTINAS.find(r => r.id === id) || DINAM.find(d => d.id === id) || IA_ACT.find(a => a.id === id); }
function ruPasos(id, t, dest){
  if (id === "recu") return [...recuPreguntas(dest).map(x => ({t:x, m:2, q:"Solos, sin mirar la carpeta"})), {t:"Corregimos. Marcá con otro color lo que no recordabas.", m:2, q:"Entre todos"}];
  if (id === "poe"){
    const A = poeDato(t);
    return [{t:`${A ? A.q + " " : ""}Escribí qué creés que va a pasar y por qué.`, m:4, q:"Solos, sin hablar"}, {t:"Observamos. Anotá lo que pasó.", m:6, q:"Entre todos"}, {t:"Compará lo que pasó con lo que habías escrito. ¿Cómo explicás la diferencia?", m:6, q:"Solos"}];
  }
  return ((RU[id] || {}).p || []).map(x => { const [s, m, q] = x.split("|"); return {t:fill([s], t || "el tema")[0], m:+m || 0, q:q || ""}; });
}
const ruMin = m => m === 1 ? "1 minuto" : `${m} minutos`;
/* En qué parte de la planificación ya está */
function ruEsta(n, texto){
  if (state.example) return "";
  const a = norm(`«${n}»`), b = norm(texto).slice(0, 45), c = n.length > 14 ? norm(n) : "";
  const L = destinosBanco().filter(d => { const v = norm(val(d)); return v && (v.includes(a) || v.includes(b) || (c && v.includes(c))); }).map(etiquetaCampo);
  return L.length ? `Ya está en ${listaNatural(L.map(x => `«${x}»`))}.` : "";
}
function ruImgs(){ return state.example ? [] : state.images.filter(x => x.src && x.kind !== "formula" && x.kind !== "grafico"); }
function htmlRu(r, texto, pre, add, bank){
  const R = RU[r.id] || {}, P = ruPasos(r.id, temaParaRutina(), RUT.dest[pre + r.id] || destinoSugerido(r.m)), sin = !destinosBanco().length, esta = ruEsta(r.n, texto), I = r.id === "vpp" ? ruImgs() : [];
  const preg = R.preg || r.proy;
  return `<li><details class="tra-abre ru" data-ru="${esc(r.id)}"${RUT.ab[r.id] ? " open" : ""}><summary><b>${esc(r.n)}</b><small>${esc(r.para)}${esta ? ` <span class="ru-ya">${esc(esta)}</span>` : ""}</small><span class="ru-min">${esc(r.min)}</span></summary><div class="tra-mas">
    ${r.ev ? `<ol class="ru-como">${r.pasos.map(p => `<li>${esc(p)}</li>`).join("")}</ol>` : ""}
    ${P.length ? `<p class="ru-h" id="ru-h-${esc(r.id)}">Lo que ven los estudiantes</p><ol class="ru-hoja${R.f ? " ru-junto" : ""}" aria-labelledby="ru-h-${esc(r.id)}">${P.map(p => `<li>${esc(p.t)}${p.q || p.m ? ` <small>${esc([p.q, p.m ? ruMin(p.m) : ""].filter(Boolean).join(", "))}</small>` : ""}</li>`).join("")}</ol>` : ""}
    ${I.length ? `<label class="ru-img">Imagen para mostrar<select data-ruimg><option value="0">Ninguna: la muestro aparte</option>${I.map((x, i) => `<option value="${i + 1}"${RUT.img === i + 1 ? " selected" : ""}>${esc(lbCorto(x.caption || `Figura ${i + 1}`, 60))}</option>`).join("")}</select></label>` : ""}
    <div class="cur-bar">${P.length && !preg ? `<button type="button" class="btn btn-sm btn-primary" data-ruver="${esc(r.id)}">Proyectar</button>` : ""}${preg ? `<button type="button" class="btn btn-sm btn-primary" data-piabrir="${r.id === "juego" ? "juego" : "pares"}">Proyectar preguntas</button>` : ""}${R.h ? `<button type="button" class="btn btn-sm" data-rudoc="docx" data-ruid="${esc(r.id)}">Hoja en Word</button><button type="button" class="btn btn-sm" data-rudoc="pdf" data-ruid="${esc(r.id)}">Hoja en PDF</button>` : ""}</div>${htmlIaPedido(r.id)}
    ${R.d ? `<p><b>Para que salga bien.</b> ${esc(R.d)}</p>` : ""}${r.ev ? `<p><b>Por qué funciona.</b> ${esc(r.ev)}</p>` : ""}
    <p class="ru-h">Para tu planificación</p><p class="ru-txt" id="ru-x-${esc(r.id)}">${esc(texto)}</p>
    <div class="ru-act">${selDestino(pre + r.id, r.m)}${sin ? "" : `<button type="button" class="btn btn-sm" ${add}="${esc(r.id)}">Agregar a la planificación</button>`}<button type="button" class="linkbtn" ${bank}="${esc(r.id)}">Guardar en mi banco</button></div></div></details></li>`;
}
const RU_SIN = "La planificación anual no tiene actividades por clase. Para agregar una, abrí una unidad como secuencia.";
/* Agrega la consigna y deja volver atrás */
function ruAgregar(dest, texto, alFin){
  const el = $(dest); if (!el) return;
  if (norm(el.value).includes(norm(texto))){ toast(`Esa consigna ya está en «${etiquetaCampo(dest)}».`); return; }
  const antes = el.value, ed = state.edited[dest];
  if (!agregarEnCampo(dest, texto)) return;
  alFin();
  toast(`Agregada en «${etiquetaCampo(dest)}».`, {label:"Deshacer", fn:() => { el.value = antes; if (ed) state.edited[dest] = ed; else delete state.edited[dest]; refresh(); grow(el); alFin(); }});
}
function ruAlBanco(texto, n){
  const b = bancoLeer();
  if (b.some(x => x.texto.trim() === texto.trim())){ toast("Ya está en tu banco."); return; }
  b.unshift({id:"b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), texto, tema:temaBanco(), materia:valPlan("materia"), origen:n, fecha:Date.now()});
  if (bancoGuardar(b)) toast("Guardada en tu banco de actividades.");
}
function ruFoco(sel){ const x = document.querySelector("#banco " + sel); if (x) x.focus({preventScroll:true}); }
function ruTemaPintar(){
  const p = rutPlan(), t = temaBanco(), i = $("ru-tema"); if (!i) return;
  if (document.activeElement !== i) i.value = t;
  $("ru-tema-plan").hidden = !p || t === p;
}
function ruRepintar(){ const v = state.tabs.banco; ruTemaPintar(); if (v === "rutinas") renderRutinas(); else if (v === "dinam") renderDinam(); else if (v === "ia") renderIA(); }
function renderRutinas(){
  const f = state.rutFiltro || "todas", t = temaParaRutina();
  document.querySelectorAll("[data-rutf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.rutf === f)));
  $("rut-min").value = String(RUT.min);
  const L = RUTINAS.filter(r => (f === "todas" || r.m === f) && (!RUT.min || (RU[r.id] || {}).mm <= RUT.min));
  const otras = RUTINAS.filter(r => !r.pz).map(r => `«${r.n}»`);
  $("rut-list").innerHTML = (destinosBanco().length ? "" : `<p class="hint">${RU_SIN}</p>`) +
    (L.length ? Object.keys(MOM_RUT).map(m => { const G = L.filter(r => r.m === m); return G.length ? `<h3 class="ru-g">${MOM_RUT[m]}</h3><ul class="tra-filas">${G.map(r => htmlRu(r, fill([r.c], t)[0], "rd-", "data-rutadd", "data-rutbanco")).join("")}</ul>` : ""; }).join("")
      : `<p class="hint">No hay rutinas tan cortas para ese momento de la clase.</p><button type="button" class="btn btn-sm" data-rutodas>Ver todas</button>`) +
    `<p class="hint">Son rutinas del Proyecto Cero de Harvard («Visible Thinking»), salvo ${esc(listaNatural(otras))}, que son estrategias de evaluación formativa.</p>`;
}
/* ---------- Hoja para completar ---------- */
function modeloRu(id){
  const r = ruDe(id), R = RU[id] || {}, P = ruPasos(id, temaParaRutina(), RUT.dest["dd-" + id] || destinoSugerido(r.m)).filter(p => p.q !== "Entre todos" || id === "poe");
  const mat = valPlan("materia") ? labelOf("materia") : "";
  return {inst:valPlan("institucion") || " ", titulo:r.n, subtitulo:temaBanco(), faltaSub:"", datos:[...(mat ? [["Espacio curricular", mat]] : []), [R.g ? "Integrantes" : "Nombre y apellido", BLANCO], ["Curso", valPlan("curso") || BLANCO], ["Fecha", BLANCO]],
    secs:[{h:"Para completar", sub:P.map((p, i) => ({h:R.f ? p.t : `${i + 1}. ${p.t}`, lineas:id === "vaciado" ? (i ? 4 : 16) : P.length > 3 ? 3 : 5}))}], firmas:null};
}
/* ---------- Proyección: una consigna por vez, con reloj ---------- */
const RP = {id:"", n:"", t:"", P:[], i:0, f:false, img:"", tm:null, fin:0, resta:0, va:false, usa:false};
function ruProyectar(id, tema, sinImg){
  const r = ruDe(id), P = r ? ruPasos(id, tema, RUT.dest["dd-" + id] || destinoSugerido(r.m)) : []; if (!P.length) return;
  const im = id === "vpp" && RUT.img && !sinImg ? ruImgs()[RUT.img - 1] : null;
  clearInterval(RP.tm);
  Object.assign(RP, {id, n:r.n, t:tema === "el tema" ? "" : tema || "", P, i:0, f:!!(RU[id] || {}).f, img:im ? im.src : "", alt:im ? im.caption || "" : "", va:false, usa:false, resta:P[0].m * 60});
  if ($("banco").open) cerrarDialogo("banco");
  pantallaGrande(ruHTML());
}
const ruHM = s => `${Math.floor(s / 60)}:${pad2(s % 60)}`;
function ruHTML(){
  const p = RP.P[RP.i], ult = RP.i + 1 >= RP.P.length;
  const cab = `<p class="ru-p-n">${esc(RP.n)}${RP.t ? `<span>${esc(cap(RP.t))}</span>` : ""}</p>`;
  if (RP.f) return `<div class="ru-p">${cab}<ol class="ru-p-l ru-junto">${RP.P.map(x => `<li class="ya">${esc(x.t)}</li>`).join("")}</ol></div>`;
  return `<div class="ru-p${RP.img ? " ru-con" : ""}">${cab}${RP.img ? `<img src="${esc(RP.img)}" alt="${esc(RP.alt)}">` : ""}
    <ol class="ru-p-l">${RP.P.map((x, i) => `<li${i === RP.i ? ` class="ya" aria-current="step"` : ""}>${esc(x.t)}${i === RP.i && x.q ? ` <small>${esc(x.q)}</small>` : ""}</li>`).join("")}</ol>
    ${p.m ? `<p class="pi-reloj${RP.resta ? "" : " pi-cero"}" id="ru-reloj" role="timer" aria-live="off">${ruHM(RP.resta)}</p><p class="sr-only" id="ru-voz" role="status"></p>` : ""}
    <div class="pi-ctrl">${RP.i ? `<button type="button" class="btn" data-rup="ant">Anterior</button>` : ""}${p.m ? `<button type="button" class="btn" data-rup="reloj">${RP.va ? "Pausar" : RP.resta === p.m * 60 ? `Empezar: ${ruMin(p.m)}` : RP.resta ? "Seguir" : "Otra vez"}</button><button type="button" class="btn" data-rup="mas">Un minuto más</button>` : ""}${ult ? `<button type="button" class="btn btn-primary" data-gcerrar>Terminar</button>` : `<button type="button" class="btn btn-primary" data-rup="sig">Siguiente</button>`}</div></div>`;
}
function ruTic(){
  if ($("grande").hidden || !$("ru-reloj")){ clearInterval(RP.tm); RP.va = false; return; }
  RP.resta = Math.max(0, Math.ceil((RP.fin - Date.now()) / 1000)); $("ru-reloj").textContent = ruHM(RP.resta);
  if (!RP.resta){ ruReloj(false); $("ru-voz").textContent = "Se terminó el tiempo."; }
}
function ruReloj(on){ clearInterval(RP.tm); RP.va = on; if (on){ RP.usa = true; RP.fin = Date.now() + RP.resta * 1000; RP.tm = setInterval(ruTic, 250); } $("grande-in").innerHTML = ruHTML(); }
function ruPaso(k){
  const j = RP.i + k; if (RP.f || j < 0 || j >= RP.P.length) return;
  RP.i = j; RP.resta = RP.P[j].m * 60; ruReloj(RP.usa && RP.resta > 0);
}
function ruMando(k){
  const foco = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.rup : "";
  if (k === "ant") ruPaso(-1); else if (k === "sig") ruPaso(1);
  else if (k === "mas"){ if (RP.va) RP.fin += 6e4; RP.resta += 60; ruReloj(RP.va || RP.usa); }
  else { if (!RP.va && !RP.resta) RP.resta = RP.P[RP.i].m * 60; ruReloj(!RP.va); }
  if (foco){ const x = document.querySelector(`#grande [data-rup="${foco}"]`) || document.querySelector("#grande .btn-primary"); if (x) x.focus(); }
}
/* Modo aula: un botón debajo del paso que nombra una rutina */
function ruEnPaso(x){
  const n = norm(x), r = [...RUTINAS, ...DINAM, ...IA_ACT].find(r => (RU[r.id] || {}).p && (n.includes(norm(`«${r.n}»`)) || (IA_X[r.id] && n.startsWith(norm(r.n)))));
  return r ? `<div class="ru-ab"><button type="button" class="btn btn-sm" data-rupaso="${esc(r.id)}">Proyectar «${esc(r.n)}»</button></div>` : "";
}
function bindRu(){
  const B = $("banco");
  $("ru-tema").addEventListener("input", e => { RUT.t = e.target.value; RUT.de = rutPlan(); DN.sel = null; ruRepintar(); });
  $("ru-tema-plan").addEventListener("click", () => { RUT.t = null; DN.sel = null; ruRepintar(); $("ru-tema").value = temaBanco(); $("ru-tema").focus(); });
  $("rut-min").addEventListener("change", e => { RUT.min = +e.target.value; renderRutinas(); });
  B.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.ru; if (k && e.target.isConnected) RUT.ab[k] = e.target.open; }, true);
  B.addEventListener("change", e => {
    if (e.target.matches("[data-ruimg]")){ RUT.img = +e.target.value; return; }
    if (!e.target.matches(".banco-dest")) return;
    RUT.dest[e.target.id] = e.target.value;
    /* Las preguntas para recordar dependen de la clase en la que van */
    if (e.target.id === "dd-recu"){ renderDinam(); ruFoco("#dd-recu"); }
  });
  B.addEventListener("click", e => {
    const v = e.target.closest("[data-ruver]"); if (v){ ruProyectar(v.dataset.ruver, temaParaRutina()); return; }
    const d = e.target.closest("[data-rudoc]"); if (d){ const id = d.dataset.ruid; bajarDoc(modeloRu(id), `hoja-${slug(ruDe(id).n)}`, d.dataset.rudoc, "Hoja descargada."); return; }
    if (e.target.closest("[data-rutodas]")){ RUT.min = 0; state.rutFiltro = "todas"; renderRutinas(); $("rut-min").focus(); }
  });
  $("rut-list").addEventListener("click", e => { const p = e.target.closest("[data-piabrir]"); if (p) piAbrir(p.dataset.piabrir); });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-rup],[data-rupaso]"); if (!b) return;
    if (b.dataset.rup){ ruMando(b.dataset.rup); return; }
    const d = planAula(); ruProyectar(b.dataset.rupaso, d ? (d.modo === "proyecto" && d.v.nombre) || d.v.tema || "" : "", AULA.planId !== state.planId);
  });
  document.addEventListener("keydown", e => {
    if ($("grande").hidden || !document.querySelector("#grande .ru-p") || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = {ArrowRight:1, PageDown:1, ArrowLeft:-1, PageUp:-1}[e.key]; if (k){ e.preventDefault(); ruPaso(k); }
  });
}

/* ============================================================
   Inteligencia artificial en el aula
   ============================================================ */
const IA_CRITERIOS = [
  ["Revisá las condiciones de uso", "Cada herramienta fija una edad mínima y pide, en algunos casos, autorización de un adulto. Si los estudiantes no pueden tener cuenta, la usa el docente frente al grupo."],
  ["No cargues datos personales", "Ni nombres, ni fotos, ni notas, ni informes de estudiantes. Tampoco producciones de otras personas sin permiso."],
  ["Verificá siempre", "La IA puede dar respuestas equivocadas con mucha seguridad. Todo dato se contrasta con el libro, Educ.ar u otra fuente confiable."],
  ["Pedí que declaren el uso", "En los trabajos, que indiquen qué herramienta usaron, para qué, qué cambiaron y cómo verificaron la información."],
  ["Evaluá el proceso", "Borradores, explicaciones orales y preguntas en clase muestran lo que cada estudiante aprendió, más allá del producto final."]
];
const IA_ACT = [
  {id:"ia-errores", n:"Cazar errores", m:"desarrollo",
   c:"Cazar errores: el docente presenta una explicación sobre {t} generada con IA que tiene errores. En grupos los encuentran, los corrigen con el libro o con Educ.ar y explican cómo se dieron cuenta."},
  {id:"ia-pregunta", n:"La mejor pregunta", m:"desarrollo",
   c:"La mejor pregunta: en parejas escriben dos preguntas sobre {t} para una IA, una vaga y una precisa. El docente muestra las respuestas y el grupo concluye qué hace que una pregunta sea buena."},
  {id:"ia-fuentes", n:"Comparar fuentes", m:"desarrollo",
   c:"Comparar fuentes: se compara una explicación de IA sobre {t} con un texto del libro o de Educ.ar. Completan un cuadro con qué coincide, qué falta y qué no se puede verificar."},
  {id:"ia-declaracion", n:"Declaración de uso", m:"cierre",
   c:"Declaración de uso de IA: al entregar el trabajo sobre {t}, cada estudiante completa qué herramienta usó, para qué la usó, qué cambió de lo que le dio y cómo verificó la información."},
  {id:"ia-borrador", n:"De borrador a versión propia", m:"cierre",
   c:"De borrador a versión propia: a partir de un texto sobre {t} generado con IA, los estudiantes lo reescriben con sus palabras, agregan un ejemplo propio y marcan qué datos verificaron y dónde."}
];
/* ---------- Actividades para aprender a usar la IA: se muestran como las rutinas ----------
   ped: el pedido para que la IA arme el material; nunca lleva datos de estudiantes */
const IA_X = Object.assign({}, {
  "ia-real":{min:"15 min", para:"Buscar pistas antes de creer o compartir algo que circula en las redes.", ped:(t, c) => `Soy docente de secundaria. Escribí dos textos breves sobre ${t} para estudiantes de ${c}, de unas 60 palabras cada uno, como si fueran publicaciones de una red social. En los dos incluí un dato que se pueda comprobar en un libro. Al final, aparte, decime qué dato conviene verificar en cada uno y si es correcto.`},
  "ia-errores":{min:"20 a 25 min", para:"Leer con desconfianza una explicación que suena bien.", ped:(t, c) => `Soy docente de secundaria. Escribí una explicación sobre ${t} para estudiantes de ${c}, de unas 150 palabras, con tres errores de concepto puestos a propósito, de los que cometen los estudiantes. No marques los errores en el texto. Al final, aparte, hacé la lista de los tres con su corrección, solo para mí.`},
  "ia-pregunta":{min:"15 min", para:"Ver cuánto cambia la respuesta según cómo se pregunta.", ped:(t, c) => `Contame sobre ${t}.\n\n(Después, en otro chat, la precisa.)\n\nExplicame ${t} para un estudiante de ${c}, en cinco renglones, con un ejemplo de la vida diaria en Tucumán y un error frecuente que tenga que evitar.`},
  "ia-fuentes":{min:"20 a 25 min", para:"Contrastar lo que dice la IA con el libro.", ped:(t, c) => `Explicá ${t} para estudiantes de ${c}, en unas 150 palabras, con definiciones, un ejemplo y dos datos concretos.`},
  "ia-declaracion":{min:"5 min", para:"Que el uso de IA se cuente en lugar de esconderse."},
  "ia-borrador":{min:"25 a 30 min", para:"Pasar de un texto ajeno a uno propio y verificado.", ped:(t, c) => `Escribí un texto expositivo sobre ${t} para estudiantes de ${c}, de unas 120 palabras, sin subtítulos ni listas.`}
});
Object.assign(RU, {
  "ia-real":{mm:15, h:1, g:1, p:["Miren los tres ejemplos sobre {t}. ¿Cuál hizo una IA?|3|En grupos", "¿Qué pistas los hicieron decidir?|4|En grupos", "¿Cómo lo podrían comprobar?|4|En grupos", "¿Alcanzó con mirar? ¿Qué harían antes de compartirlo?|4|Entre todos"],
    d:"Elegí ejemplos difíciles. Lo que tiene que quedar es que a simple vista muchas veces no se puede saber y hay que buscar de dónde salió."},
  "ia-errores":{mm:25, h:1, g:1, p:["Lean la explicación sobre {t}. Tiene errores puestos a propósito.|3|En grupos", "Escriban qué les parece mal.|6|En grupos", "Corríjanlo con el libro o con Educ.ar y anoten dónde lo encontraron.|8|En grupos", "¿Cómo se dieron cuenta de cada error?|5|Entre todos"],
    d:"Resolvela vos antes. A veces la IA pone un error que no le pediste, o dice que hay tres y hay dos."},
  "ia-pregunta":{mm:15, h:1, p:["Escriban una pregunta corta y vaga sobre {t}.|2|En parejas", "Ahora una precisa: para quién es, qué tiene que incluir y qué largo tiene.|4|En parejas", "Miramos las dos respuestas. ¿Qué cambió?|5|Entre todos", "Anoten qué tiene una buena pregunta.|3|En parejas"],
    d:"Con un solo celular o la compu del docente alcanza: ellos dictan la pregunta y todos ven la respuesta."},
  "ia-fuentes":{mm:25, h:1, g:1, p:["¿En qué coinciden la explicación de la IA y el libro?|6|En grupos", "¿Qué le falta a la de la IA?|5|En grupos", "¿Qué dato no pueden comprobar?|5|En grupos", "¿Para qué les sirvió cada una?|5|Entre todos"],
    d:"Llevá impresas las dos explicaciones de {t}, así comparan lo mismo y no dependen de la conexión."},
  "ia-declaracion":{mm:5, f:1, h:1, p:["¿Qué herramienta usaste? Si no usaste ninguna, escribilo.||", "¿Para qué parte del trabajo?||", "¿Qué cambiaste de lo que te dio?||", "¿Cómo verificaste la información?||"],
    d:"Avisá que declararlo no baja la nota. Si declarar tiene castigo, nadie declara."},
  "ia-borrador":{mm:30, h:1, p:["Leé el texto sobre {t} que hizo la IA y subrayá los datos.|4|Solos", "Guardalo y escribí el tuyo, con tus palabras y un ejemplo propio.|12|Solos", "Verificá dos datos y anotá dónde los encontraste.|8|Solos", "Intercambien los textos: ¿se nota quién lo escribió?|4|En parejas"],
    d:"Que escriban con el original dado vuelta. Si lo tienen a la vista, cambian palabras sueltas y no lo piensan."}
});
IA_ACT.unshift({id:"ia-real", n:"¿Lo hizo una IA?", m:"inicio",
  c:"¿Lo hizo una IA?: en grupos miran tres ejemplos sobre {t} (textos o imágenes), algunos hechos con IA. Deciden cuáles, anotan qué pistas usaron y cómo lo comprobarían antes de compartirlo en una red."});
function iaPedido(id){
  const x = IA_X[id]; if (!x || !x.ped) return "";
  const c = valPlan("anio") ? anioSec(valPlan("anio")) : "", t = fill([x.ped("{t}", c || "la escuela secundaria")], temaParaRutina())[0];
  try { return iaAnonimizar(t).texto; } catch (e) { logSilencioso(e); return t; }
}
const IA_SITIOS = [["Claude", "https://claude.ai/new"], ["Gemini", "https://gemini.google.com/app"], ["ChatGPT", "https://chatgpt.com/"]];
function htmlIaPedido(id){
  if (leerPref().iaOff || !(IA_X[id] || {}).ped) return "";
  return `<details class="ia-ped" data-ru="ped-${id}"${RUT.ab["ped-" + id] ? " open" : ""}><summary>${id === "ia-pregunta" ? "Ver dos preguntas de ejemplo" : "Pedirle el material a la IA"}</summary><p class="ia-ped-t">${esc(iaPedido(id))}</p>
    <div class="ru-act"><button type="button" class="btn btn-sm" data-iaped="${id}">Copiar</button>${IA_SITIOS.map(s => `<a class="btn btn-sm" href="${s[1]}" target="_blank" rel="noopener" data-iaped="${id}">Copiar y abrir ${s[0]}</a>`).join("")}</div>
    <p class="hint">Lapacho lo copia y vos lo pegás. Leé la respuesta entera antes de llevarla al aula.</p></details>`;
}
function rutinaPorId(id){ return RUTINAS.find(r => r.id === id) || IA_ACT.find(r => r.id === id); }

/* ============================================================
   Proyecto Pedagógico para la Inclusión (PPI)
   Ejes según el Anexo II de la Res. CFE N.º 311/16.
   ============================================================ */
const PPI_KEY = "planificador-ppi-v1";
const PPI_CONFIG = ["Atención", "Asesoramiento y orientación", "Capacitación", "Provisión de recursos", "Cooperación y acción coordinada", "Seguimiento", "Investigación"];
const PPI_GRUPOS = [
  {t:"Datos generales", open:true, c:[
    ["est", "Estudiante (nombre o iniciales)", "in"], ["curso", "Año y división", "in"], ["ciclo", "Ciclo lectivo", "in"], ["escuela", "Escuela", "in"],
    ["docentes", "Docentes de los espacios curriculares", "ta"], ["apoyo", "Docente de apoyo a la inclusión", "in"],
    ["equipo", "Equipo interdisciplinario o profesionales que acompañan", "ta"], ["familia", "Familia o responsable", "in"],
    ["vigencia", "Vigencia y fechas de revisión", "in", "Ej.: marzo a julio; revisión en junio"]]},
  {t:"Punto de partida", c:[
    ["fortalezas", "Fortalezas, intereses y formas de aprender", "ta", "Qué le gusta, qué hace bien, cómo aprende mejor…"],
    ["barreras", "Barreras para el aprendizaje y la participación", "ta", "Físicas, académicas o comunicacionales que hay en la escuela (no hace falta consignar diagnósticos)"]]},
  {t:"Propuesta curricular", c:[
    ["espacios", "Espacios curriculares que abarca", "in"], ["saberes", "Saberes y contenidos priorizados", "ta"],
    ["config", "Configuraciones de apoyo", "chips"], ["ajustes", "Apoyos y ajustes razonables", "ta"],
    ["organizacion", "Organización del trabajo en el aula", "ta"], ["acuerdos", "Acuerdos con la docente de apoyo, la familia y el equipo", "ta", "Quién hace qué, cuándo se reúnen, cómo se comunican"]]},
  {t:"Evaluación y acreditación", c:[
    ["criterios", "Criterios de evaluación", "ta"], ["instrumentos", "Instrumentos y tiempos", "ta"], ["acreditacion", "Promoción y acreditación", "ta"]]}
];
function ppiLeer(){ try { const l = JSON.parse(localStorage.getItem(PPI_KEY) || "[]"); return Array.isArray(l) ? l.filter(x => x && x.id && x.v) : []; } catch (e) { return []; } }
function ppiGuardar(l){ try { localStorage.setItem(PPI_KEY, JSON.stringify(l)); return true; } catch (e) { toast("No se pudo guardar el PPI en este navegador."); return false; } }
function ppiNuevo(){
  const mat = val("materia") ? labelOf("materia") : "";
  return {id:"i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), upd:Date.now(), config:["Atención", "Seguimiento"], v:{
    est:"", curso:val("curso") || anioSec(val("anio")), ciclo:val("ciclo"), escuela:val("institucion"),
    docentes: val("docente") ? `${val("docente")}${mat ? ` (${mat})` : ""}` : "", apoyo:"", equipo:"", familia:"", vigencia:"",
    fortalezas:"", barreras:"", espacios:mat, saberes:val("contenidos"),
    ajustes:toList(["Consignas breves y desagregadas en pasos, con un ejemplo resuelto.", "Material en formato accesible según lo que necesite: letra ampliada, apoyos visuales o lectura en voz alta.",
      "Más tiempo para las actividades y las evaluaciones.", "Ubicación en el aula que favorezca la atención y la participación."]),
    organizacion:toList(["Trabajo en parejas o en grupos pequeños con roles definidos.", "Anticipación de la agenda de cada clase.", "Momentos de trabajo con la docente de apoyo dentro del aula."]),
    acuerdos:"",
    criterios:toList(["Se evalúa el proceso en relación con los saberes priorizados en este PPI.", "Se tienen en cuenta los apoyos y ajustes acordados.", "Se valoran los avances respecto del punto de partida."]),
    instrumentos:toList(["Registro de observación de clase.", "Producciones con los ajustes acordados (formato, extensión y tiempo).", "Instancias orales o con apoyos visuales cuando haga falta."]),
    acreditacion:"La promoción y la acreditación se definen según los saberes priorizados en este PPI, en acuerdo con el equipo de apoyo y la conducción de la escuela."}};
}
function ppiActual(){ const l = ppiLeer(); return l.find(x => x.id === state.ppiSel) || l[0] || null; }
function modeloPPI(p){
  const v = p.v;
  return {inst:v.escuela, titulo:"Proyecto Pedagógico para la Inclusión", subtitulo: v.est ? `Estudiante: ${v.est}` : "", faltaSub:"Estudiante",
    datos:[["Año y división", v.curso], ["Ciclo lectivo", v.ciclo], ["Docentes", v.docentes], ["Docente de apoyo", v.apoyo], ["Equipo que acompaña", v.equipo], ["Familia o responsable", v.familia], ["Vigencia y revisión", v.vigencia]],
    secs:[
      {h:"Fortalezas e intereses", body:v.fortalezas, falta:"Completar"},
      {h:"Barreras para el aprendizaje y la participación", body:v.barreras, falta:"Completar"},
      {h:"Propuesta curricular", sub:[
        {h:"Espacios curriculares", body:v.espacios, falta:"Completar"},
        {h:"Saberes priorizados", body:v.saberes, falta:"Completar"},
        {h:"Configuraciones de apoyo", body:toList(p.config || []), falta:"Elegir"},
        {h:"Apoyos y ajustes razonables", body:v.ajustes, falta:"Completar"},
        {h:"Organización del trabajo en el aula", body:v.organizacion, falta:"Completar"},
        {h:"Acuerdos de trabajo", body:v.acuerdos, falta:"Completar"}]},
      {h:"Proceso de evaluación", sub:[
        {h:"Criterios", body:v.criterios, falta:"Completar"},
        {h:"Instrumentos y tiempos", body:v.instrumentos, falta:"Completar"}]},
      {h:"Promoción y acreditación", body:v.acreditacion, falta:"Completar"},
      {h:"Marco normativo", body:"Resolución CFE N.º 311/16: promoción, acreditación, certificación y titulación de estudiantes con discapacidad. Ley de Educación Nacional N.º 26.206."}
    ],
    firmas:[["", "Docente del espacio curricular"], ["", "Docente de apoyo a la inclusión"], ["", "Equipo directivo"], ["", "Familia o responsable"]]};
}
const PPI_FALTA = [{est:"el nombre", escuela:"la escuela", apoyo:"la docente de apoyo", familia:"la familia", vigencia:"la vigencia"}, {fortalezas:"las fortalezas", barreras:"las barreras"}, {saberes:"los saberes", ajustes:"los apoyos y ajustes", acuerdos:"los acuerdos"}, {criterios:"los criterios", instrumentos:"los instrumentos", acreditacion:"la acreditación"}];
const ppiNombre = p => nombreNatural(p.v.est || "") || "PPI sin nombre";
/* El encabezado y los resúmenes, sin tocar lo que se está escribiendo */
function ppiPintar(){
  const p = ppiActual(); if (!p || !$("ppi-cab")) return;
  const c = p.ctrl && typeof p.ctrl === "object" ? p.ctrl : {}, rev = /^20\d\d-\d\d-\d\d$/.test(String(c.rev || "")) ? c.rev : "";
  $("ppi-cab").innerHTML = `<h3 class="sal-t" tabindex="-1">${esc(ppiNombre(p))}</h3>${p.v.curso || rev ? `<p class="sal-cu">${esc([p.v.curso ? `${p.v.curso}.` : "", rev ? (rev < hoyIso() ? `La revisión era el ${fechaCortaIso(rev)}.` : `Revisión: ${diaCorto(fechaDe(rev))}. ${ntFalta(rev)}.`) : ""].filter(Boolean).join(" "))}</p>` : ""}`;
  PPI_FALTA.forEach((F, i) => { const f = Object.keys(F).filter(k => !String(p.v[k] || "").trim()).map(k => F[k]), x = $(`ppi-r-${i}`); if (x) x.textContent = f.length ? `Falta poner ${listaNatural(f)}.` : "Completo."; });
  const x = $("ppi-r-311"); if (x){ const n = PPI_311.filter(([k]) => c[k] === true).length; x.textContent = `${n === PPI_311.length ? "Controlado." : `${n} de ${PPI_311.length} controles.`}${rev ? "" : " Falta la fecha de revisión."}`; }
}
function renderPPIV60(){
  const l = ppiLeer();
  if (!l.some(x => x.id === state.ppiSel)) state.ppiSel = l[0] ? l[0].id : "";
  $("ppi-vacio").hidden = !!l.length; $("ppi-cuerpo").hidden = !l.length;
  (l.length ? $("ppi-cuerpo") : $("ppi-cuerpo").parentElement).append($("ppi-norma"));
  if (!l.length) return;
  const p = ppiActual();
  $("ppi-form").innerHTML = PPI_GRUPOS.map((g, i) => `<li><details class="tra-abre" data-ppig="${i}"${PRUI.ab[i] ? " open" : ""}><summary><b>${esc(g.t)}</b><small id="ppi-r-${i}"></small></summary><div class="tra-mas cfg-grid">` +
    g.c.map(([k, l2, tipo, ph]) => tipo === "chips"
      ? `<div class="f full"><span class="lbl" id="ppi-cfg-lbl">${esc(l2)}</span><div class="chips chips-row" role="group" aria-labelledby="ppi-cfg-lbl">${PPI_CONFIG.map(c => `<button type="button" class="chip chip-sm" data-ppicfg="${esc(c)}" aria-pressed="${(p.config || []).includes(c)}">${esc(c)}</button>`).join("")}</div></div>`
      : `<div class="f${tipo === "ta" || ph ? " full" : ""}"><label for="ppi-${k}">${esc(l2)}</label>` +
        (tipo === "ta" ? `<textarea id="ppi-${k}" data-ppik="${k}" rows="3"${ph ? ` aria-describedby="ppi-${k}-h"` : ""}>${esc(p.v[k] || "")}</textarea>` : `<input id="ppi-${k}" data-ppik="${k}" autocomplete="off" value="${esc(p.v[k] || "")}"${ph ? ` aria-describedby="ppi-${k}-h"` : ""}>`) +
        `${ph ? `<small class="hint" id="ppi-${k}-h">${esc(ph)}</small>` : ""}${k === "saberes" ? `<button type="button" class="linkbtn" id="ppi-traer">Traer los contenidos de la planificación abierta</button>` : ""}</div>`).join("") +
    `</div></details></li>`).join("");
  const o = l.filter(x => x.id !== p.id);
  $("ppi-otros").innerHTML = o.length ? `<h3 class="ent-h">Otros PPI</h3><ul class="tra-filas">${o.map(x => { const u = ppiRegs(x)[0]; return `<li><button type="button" class="tra-fila" data-ppiver="${esc(x.id)}"><b>${esc(ppiNombre(x))}</b><small>${esc([x.v.curso, u ? `último registro: ${diaCorto(fechaDe(u.f))}` : "sin registros"].filter(Boolean).join(", "))}</small></button></li>`; }).join("")}</ul>` : "";
  requestAnimationFrame(() => growAll($("ppi-form")));
  renderPPIPrev();
  renderPPIReg();
}
function renderPPIPrev(){
  const box = $("ppi-prev");
  if (box.hidden) return;
  const p = ppiActual();
  box.innerHTML = p ? `<article class="paper">${docHTML(false, modeloPPI(p)).replace(/ data-goto="[^"]*"/g, "").replace(/ class="goto"/g, "")}</article>` : "";
}
let ppiTimer;
function ppiCambio(k, valor){
  const l = ppiLeer(), p = l.find(x => x.id === state.ppiSel);
  if (!p) return;
  if (k === "config"){ p.config = valor; } else p.v[k] = valor;
  p.upd = Date.now();
  clearTimeout(ppiTimer);
  ppiGuardar(l);
  ppiPintar(); if (k === "config") renderPPIReg();
  renderPPIPrev();
}
async function descargarPPI(formato){
  const p = ppiActual();
  if (!p) return;
  const M = modeloPPI(p), nombre = `ppi-${slug(p.v.est || "estudiante")}`;
  try {
    if (formato === "pdf"){ const blob = await pdfDe(M); await guardarArchivo(nombre + ".pdf", blob, "PPI descargado en PDF."); }
    else { const blob = zipStore(await docxArchivos(M)); await guardarArchivo(nombre + ".docx", blob, "PPI descargado en Word."); }
  } catch (e) {
    toast(e && e.message === "red" ? "No se pudo cargar el generador de PDF (hace falta conexión). Probá con Word." : "No se pudo armar el documento.");
  }
}

