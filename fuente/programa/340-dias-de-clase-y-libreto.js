/* ============================================================
   Versión 41.2: cuántos días de clase quedan, en «Tu día».
   Cuenta los días hábiles del ciclo lectivo (sin fines de semana,
   feriados ni receso) desde hoy hasta el cierre; con horario cargado,
   también los días con clases propias. Seis caritas, del mismo trazo
   que los íconos de la app, que se ponen más contentas al acercarse
   el final.
   ============================================================ */
const CARA_OJOS = '<circle cx="9" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.1" fill="currentColor" stroke="none"/>';
const CARAS = [
  /* 1. tranquila: queda mucho año */
  {k:"tranquila", svg:`<circle cx="12" cy="12" r="9"/>${CARA_OJOS}<path d="M9 15.5h6"/>`},
  /* 2. sonrisa leve */
  {k:"leve", svg:`<circle cx="12" cy="12" r="9"/>${CARA_OJOS}<path d="M9.4 15.2q2.6 1.2 5.2 0"/>`},
  /* 3. sonrisa */
  {k:"sonrisa", svg:`<circle cx="12" cy="12" r="9"/>${CARA_OJOS}<path d="M8 14q4 3.6 8 0"/><path d="M5.9 12.6h1.6M16.5 12.6h1.6" stroke-width="1.4" opacity=".7"/>`},
  /* 4. sonrisa abierta */
  {k:"abierta", svg:`<circle cx="12" cy="12" r="9"/>${CARA_OJOS}<path d="M7.8 13.4h8.4a4.2 4.2 0 0 1-8.4 0z"/>`},
  /* 5. riendo, con los ojos cerrados */
  {k:"riendo", svg:'<circle cx="12" cy="12" r="9"/><path d="M7.4 10.4l1.6-1.6 1.6 1.6M13.4 10.4l1.6-1.6 1.6 1.6"/><path d="M7.6 13.2h8.8a4.4 4.4 0 0 1-8.8 0z"/><path d="M10 16.2q2 1 4 0"/>'},
  /* 6. festejo: anteojos de sol y destellos */
  {k:"festejo", svg:'<circle cx="12" cy="12.5" r="8.5"/><path d="M5.6 10.2h12.8"/><rect x="6.6" y="10.2" width="4.4" height="2.8" rx="1.2" fill="currentColor"/><rect x="13" y="10.2" width="4.4" height="2.8" rx="1.2" fill="currentColor"/><path d="M8.6 15.4q3.4 2.8 6.8 0"/><path d="M20.5 2.5v2.6M19.2 3.8h2.6M3.5 2.8v1.8M2.6 3.7h1.8"/>'}
];
const caraSvg = (i, cls) => `<svg class="ico cara${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true">${CARAS[i].svg}</svg>`;
/* Días de clase del ciclo: hábiles, sin feriados ni receso */
function diasDeClaseRestantes(hoyI){
  const hoy = hoyI || hoyIso(), y = +hoy.slice(0, 4), c = CAL[y];
  /* sin calendario oficial, con las fechas que cargó el docente y las clases ya empezadas */
  const ini = c && (c.inicio || (c.receso && c.fin && c.inicioAprox && hoy >= c.inicioAprox ? c.inicioAprox : ""));
  if (!ini || !c.fin) return null;
  let hor = null; try { hor = lcDiasConClase(); } catch (e) { logSilencioso(e); }
  let total = 0, n = 0, mios = 0, prox = "";
  for (let iso = ini; iso <= c.fin; iso = lcMas(iso, 1)){
    const d = fechaDe(iso);
    if (lcFinde(d) || lcFeriado(iso) || lcReceso(iso)) continue;
    total++;
    if (iso >= hoy){ n++; if (!prox) prox = iso; if (hor && hor.has(d.getDay())) mios++; }
  }
  return {n, total, hechos:total - n, mios:hor ? mios : null, inicio:ini, fin:c.fin, antes:hoy < ini, despues:hoy > c.fin, receso:lcReceso(hoy)};
}
function nivelCuenta(n){ return n <= 0 ? 5 : n <= 5 ? 4 : n <= 20 ? 3 : n <= 50 ? 2 : n <= 100 ? 1 : 0; }
const CUENTA_TXT = ["Todavía queda mucho año", "Vamos por buen camino", "Ya se siente el final", "Último tramo", "¡Ya casi!", "¡Terminaron las clases!"];
function htmlCuentaClases(){
  const R = diasDeClaseRestantes();
  if (!R){ /* calendario todavía sin publicar: solo en enero y febrero, con la fecha anunciada */
    const c = CAL[new Date().getFullYear()], f = c && !c.inicio && c.inicioAprox; if (!f || hoyIso() >= f) return "";
    return `<div class="td-cuenta td-c5">${caraSvg(5)}<span><b>${new Date().getMonth() ? "Todavía sin clases" : "Vacaciones"}</b><small>Inicio de clases anunciado: ${esc(lcDia(f))}, a confirmar</small></span></div>`;
  }
  if (R.antes){
    const f = Math.round((fechaDe(R.inicio) - fechaDe(hoyIso())) / 864e5);
    return `<div class="td-cuenta td-c5" role="group" aria-label="Faltan ${f} días para el inicio de clases">${caraSvg(5)}<span><b>Vacaciones</b><small>Las clases empiezan el ${esc(lcDia(R.inicio))}</small></span></div>`;
  }
  const i = R.despues ? 5 : nivelCuenta(R.n), pct = Math.round(R.hechos / R.total * 100);
  if (i === 5) return `<div class="td-cuenta td-c5" role="group" aria-label="${esc(CUENTA_TXT[5])}">${caraSvg(5)}<span><b>${esc(CUENTA_TXT[5])}</b><small>Buen descanso</small></span></div>`;
  const tit = `Quedan ${R.n} días de clase hasta el ${lcDia(R.fin)}${R.mios != null ? `, ${R.mios} con tus cursos` : ""}. Se cuentan los días hábiles del ciclo lectivo, sin fines de semana, feriados ni receso.`;
  return `<div class="td-cuenta td-c${i}" role="group" aria-label="${esc(tit)}" title="${esc(tit)}">${caraSvg(i)}<span><b>${R.n === 1 ? "Queda" : "Quedan"} <span class="td-cn">${R.n}</span> ${R.n === 1 ? "día de clase" : "días de clase"}</b><small>hasta el ${esc(lcDia(R.fin))}${R.mios != null ? `, ${R.mios} con tus cursos` : ""}</small><span class="td-cbar" aria-hidden="true"><i style="width:${pct}%"></i></span></span></div>`;
}
function cabTuDia45(){
  let c = "";
  try { c = htmlCuentaClases(); } catch (e) { logSilencioso(e); }
  const h = cabTuDiaBase();
  return c ? h.replace(/<\/div>$/, c + "</div>") : h;
}

/* ============================================================
   Versión 41.3: libreto de la clase para repasar antes de darla.
   Se arma solo, en paralelo con la planificación (clase o secuencia):
   qué hacer y qué decir en cada momento, con los minutos y la hora,
   las preguntas, las ideas previas que suelen aparecer y cómo
   retomarlas, el pizarrón, qué mirar mientras trabajan y qué hacer si
   sobra o falta tiempo. Es un documento personal del docente.
   ============================================================ */
const IDEAS_PREVIAS = [
  {k:"fuerza fuerzas movimiento newton dinamica primera ley", idea:"«Si algo se mueve, tiene que haber una fuerza empujándolo en ese sentido.»", ret:"Retomá el caso de una pelota que rueda por el piso: se frena por el rozamiento, no porque «se le acaba la fuerza». La fuerza cambia el movimiento; no hace falta para mantenerlo."},
  {k:"inercia newton primera ley", idea:"«Los objetos se detienen solos cuando dejan de empujarlos.»", ret:"Compará la misma moneda deslizando sobre una mesa áspera y sobre una superficie lisa: cuanto menos rozamiento, más tarda en frenar."},
  {k:"caida libre gravedad aceleracion peso", idea:"«Los objetos más pesados caen más rápido.»", ret:"Soltá al mismo tiempo una hoja abollada y un cuaderno: llegan casi juntos. La diferencia que se ve con la hoja abierta es por el aire, no por el peso."},
  {k:"masa peso", idea:"«La masa y el peso son lo mismo.»", ret:"Preguntá cuánto pesaría y cuánta masa tendría la misma persona en la Luna: la masa no cambia, el peso sí."},
  {k:"energia conservacion transformacion cinetica potencial", idea:"«La energía se gasta y desaparece.»", ret:"Seguí el recorrido de la energía en un ejemplo (una pelota que rebota hasta quedarse quieta): se transforma y una parte se disipa como calor y sonido, pero no desaparece."},
  {k:"calor temperatura termica termodinamica", idea:"«Calor y temperatura son lo mismo.»", ret:"Compará una taza y una olla de agua a la misma temperatura: ¿cuál derrite más hielo? La temperatura es la misma; la energía que pueden transferir, no."},
  {k:"calor abrigo aislante conductor", idea:"«El abrigo da calor.»", ret:"Preguntá si una campera puesta a una botella con hielo la calentaría: el abrigo no produce calor, frena la pérdida."},
  {k:"corriente electrica circuito electricidad", idea:"«La corriente se gasta en la lámpara y vuelve menos.»", ret:"Medí con el amperímetro antes y después de la lámpara (o mostralo en la simulación): la corriente es la misma; lo que se transforma es la energía."},
  {k:"luz vision optica ojo", idea:"«Vemos porque los ojos lanzan algo hacia los objetos.»", ret:"Preguntá por qué no vemos nada en una habitación totalmente oscura: la luz tiene que llegar desde el objeto a nuestros ojos."},
  {k:"sonido ondas vacio propagacion", idea:"«El sonido viaja por el vacío, como la luz.»", ret:"Usá el ejemplo del espacio: en la Luna los astronautas se comunican por radio porque no hay aire que transmita el sonido."},
  {k:"densidad flotacion hundimiento empuje", idea:"«Lo pesado se hunde y lo liviano flota.»", ret:"Compará un barco de acero con un clavo: lo que importa es la densidad, no el peso."},
  {k:"presion atmosferica", idea:"«El aire no pesa ni hace fuerza.»", ret:"Hacé la experiencia del vaso con agua tapado con un cartón y dado vuelta: el cartón no se cae por la presión del aire."},
  {k:"estados agregacion cambio ebullicion evaporacion", idea:"«Las burbujas del agua que hierve son aire.»", ret:"Preguntá de dónde saldría tanto aire. Son vapor de agua: el agua cambió de estado."},
  {k:"atomo atomos particulas materia modelo", idea:"«Los átomos tienen las propiedades del material: los átomos de cobre son color cobre.»", ret:"Diferenciá lo que se observa (color, brillo) de lo que explica el modelo: las propiedades aparecen por cómo se ordenan muchísimas partículas juntas."},
  {k:"reaccion quimica combustion conservacion masa", idea:"«En una combustión la materia desaparece.»", ret:"Pesá antes y después una reacción en un recipiente cerrado (o mostrá la de la vela con un frasco): la masa se conserva; se forman gases que no vemos."},
  {k:"mezcla solucion disolucion soluto", idea:"«Cuando el azúcar se disuelve, desaparece.»", ret:"Pedí que prueben el agua (si es seguro) o que pesen antes y después: el azúcar sigue ahí, repartido en partículas que no se ven."},
  {k:"fotosintesis plantas nutricion vegetal", idea:"«Las plantas sacan el alimento del suelo.»", ret:"Contá el experimento de Van Helmont: el árbol creció muchísimo y la tierra casi no cambió de peso. El alimento lo fabrican con agua, dióxido de carbono y luz."},
  {k:"celula celulas seres vivos", idea:"«Solo los animales están formados por células.»", ret:"Mostrá en el microscopio o en una imagen células de cebolla y de mucosa: plantas, hongos y bacterias también."},
  {k:"evolucion seleccion natural adaptacion", idea:"«Los seres vivos cambian porque lo necesitan.»", ret:"Trabajá con una población: los individuos no cambian a propósito; los que ya tienen una variante favorable dejan más descendencia."},
  {k:"respiracion respiratorio", idea:"«Respirar es solo meter y sacar aire de los pulmones.»", ret:"Diferenciá la ventilación de la respiración celular: el oxígeno llega a cada célula para obtener energía."},
  {k:"fracciones fraccion", idea:"«1/8 es más grande que 1/4 porque 8 es más grande que 4.»", ret:"Repartí una pizza en 4 y otra igual en 8: cuantas más partes, más chica cada una."},
  {k:"multiplicacion division decimales", idea:"«Multiplicar siempre agranda y dividir siempre achica.»", ret:"Probá con 8 × 0,5 y 8 ÷ 0,5 y pedí que expliquen qué pasó."},
  {k:"ecuacion ecuaciones igualdad algebra", idea:"«El signo igual quiere decir ‘da como resultado’.»", ret:"Usá la balanza: el igual indica que los dos lados valen lo mismo, por eso lo que se hace de un lado se hace del otro."},
  {k:"probabilidad azar", idea:"«Si salió cara tres veces, ahora tiene que salir ceca.»", ret:"Tirá una moneda muchas veces y registren: cada tiro es independiente del anterior."},
  {k:"revolucion mayo 1810 independencia", idea:"«En 1810 se declaró la independencia.»", ret:"Ubicá en una línea de tiempo 1810 y 1816: en Mayo se formó un gobierno propio; la independencia se declaró en Tucumán seis años después."},
  {k:"clima tiempo atmosferico", idea:"«El clima y el tiempo son lo mismo.»", ret:"Compará «hoy llueve en Alberdi» con «en el sur de Tucumán llueve sobre todo en verano»: uno es un día, el otro es un promedio de muchos años."}
];
function ideasPreviasDe(terms, max){
  return IDEAS_PREVIAS.map(x => ({x, s:puntajePalabras(terms, x.k)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, max || 2).map(x => x.x);
}
/* Busca en un banco (ANTICIPA, ANALOGIAS) por palabras únicas del título; las palabras genéricas no cuentan */
const LBQ_GEN = new Set(["energia", "materia", "sistema", "sistemas", "cambio", "cambios", "propiedades", "tipos", "estudio", "relacion", "relaciones", "concepto", "nocion"]);
function lbBuscar(banco, textos){
  for (const t of textos){
    const W = [...new Set(palabrasDe(String(t || "")))].filter(w => !LBQ_GEN.has(w)); if (!W.length) continue;
    const r = banco.map(x => ({x, s:W.filter(a => palabrasDe(x.k).some(b => mismaPalabra(a, b))).length})).filter(x => x.s > 0).sort((a, b) => b.s - a.s)[0];
    if (r) return r.x;
  }
  return null;
}
const lbSinVineta = l => String(l || "").replace(/^\s*(?:[-•*·]|\d+[.)])\s+/, "").trim();
const lbPreguntas = t => (String(t || "").match(/¿[^?¿]+\?/g) || []).map(q => q.trim());
/* Recorta en una palabra entera */
const lbCorto = (t, n) => { t = sinPunto(String(t || "")).replace(/\s+/g, " "); if (t.length <= n) return t; const c = t.slice(0, n); if (t[n] === " ") return c.replace(/[,;:]$/, "") + "…"; return c.slice(0, c.lastIndexOf(" ") > 20 ? c.lastIndexOf(" ") : n).replace(/[,;:]$/, "") + "…"; };
const lbEsGuiaPreg = x => /^preguntas para (orientar|el docente)/i.test(x);
const lbHM = m => `${pad2(Math.floor(m / 60) % 24)}:${pad2(m % 60)}`;
const lbMin = s => { const m = /^(\d{1,2}):(\d{2})/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : null; };
/* Hora de inicio: el horario del curso con ese nombre, el día de la fecha planificada */
function lbHoraInicio(fecha){
  try {
    const d = fechaDe(fecha || ""); if (!d) return null;
    const c = cdatos().cursos.find(x => norm(x.curso || "") === norm(val("curso") || "")); if (!c) return null;
    const h = horDe(c, isoDe(d)).find(x => +x.dia === d.getDay()); return h ? {ini:lbMin(h.ini), fin:lbMin(h.fin), alumnos:(c.alumnos || []).length} : null;
  } catch (e) { logSilencioso(e); return null; }
}
function lbCantidadAlumnos(){ try { const c = cdatos().cursos.find(x => norm(x.curso || "") === norm(val("curso") || "")); return c ? (c.alumnos || []).length : 0; } catch (e) { logSilencioso(e); return 0; } }
/* Una clase de secuencia guardada como texto: intención, momentos con minutos, preguntas y recursos */
function lbParseSecuencia(txt){
  const out = {intencion:"", momentos:[], preguntas:[], recursos:"", casa:[]};
  let cur = null, modo = "";
  String(txt || "").split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
    let m;
    if ((m = /^intenci[oó]n docente\s*:\s*(.*)$/i.exec(l))){ out.intencion = m[1]; modo = ""; return; }
    if ((m = /^(inicio|desarrollo|cierre)\s*(?:\((\d+)\s*min\))?\s*:?\s*$/i.exec(l))){ cur = {k:norm(m[1]), min:m[2] ? +m[2] : null, items:[]}; out.momentos.push(cur); modo = "mom"; return; }
    if (/^preguntas para el docente\s*:?\s*$/i.test(l)){ modo = "preg"; return; }
    if ((m = /^recursos\s*:\s*(.*)$/i.exec(l))){ out.recursos = m[1]; modo = ""; return; }
    if (/^para la casa\s*:?\s*$/i.test(l)){ modo = "casa"; return; }
    const x = lbSinVineta(l).replace(/^«|»$/g, "");
    if (modo === "preg") out.preguntas.push(...(lbPreguntas(x).length ? lbPreguntas(x) : [x]));
    else if (modo === "casa") out.casa.push(x);
    else if (modo === "mom" && cur) cur.items.push(x);
  });
  return out;
}
const LB_DECIR = {
  inicio:(t, q) => q ? `«${q}» Escuchá varias respuestas antes de explicar y anotalas en el pizarrón, sin corregirlas todavía.` : `«Hoy vamos a trabajar ${t}. Antes de explicar nada, quiero saber qué piensan ustedes.»`,
  desarrollo:(t, exp) => exp ? "«Ahora vamos a poner a prueba lo que dijeron. Antes de hacerlo, cada uno anote qué cree que va a pasar.»" : `«Ahora vamos a trabajar con ${t}. Vayan anotando las dudas: las retomamos al final.»`,
  cierre:() => "«Antes de irnos, armemos entre todos lo que aprendimos hoy. ¿Qué cambió de lo que pensaban al principio?»"
};
const LB_TIT = {inicio:"Inicio", desarrollo:"Desarrollo", cierre:"Cierre"};
/* Arma las secciones del libreto de una clase */
function libretoSecsV106(o){
  const C = ctxClase({materia:o.materia, tema:o.temaClase || o.tema}, o.terms) || {}, ideas = ideasPreviasDe([o.tema, o.temaClase || "", ...(o.terms || [])], 2);
  const fuentes = [o.temaClase || "", o.tema || "", (o.terms || []).join(" ")];
  const exp = C.area === "cn" ? ((lbBuscar(ANTICIPA, fuentes) || {}).exp || "") : "", an = (lbBuscar(ANALOGIAS, fuentes) || {}).t || "", T = (() => { try { return temaArt(o.tema); } catch (e) { return o.tema; } })() || "el tema";
  const todosItems = o.momentos.flatMap(m => m.items).join(" ");
  const usaTec = /simulaci|phet|video|proyector|enlace|internet|celular|computadora|geogebra|https?:/i.test(todosItems + " " + o.recursos);
  const usaExp = exp && /experien|experiment|medir|midan|soltar|observ/i.test(todosItems);
  const secs = [];
  const frase = [o.intencion ? o.intencion : "", o.pregunta ? `Pregunta que guía la clase: ${o.pregunta}` : ""].filter(Boolean).join("\n");
  secs.push({h:"La clase en una frase", body:frase, falta:"Completá los objetivos o la intención docente"});
  const antes = [];
  String(o.recursos || "").split(/[;\n]+/).map(s => lbSinVineta(s).replace(/:?\s*https?:\/\/\S+/g, "").trim()).filter(s => s.length > 2).slice(0, 6)
    .forEach(r => antes.push(/simulaci|phet|educ\.ar|video|https?|software|aplicaci/i.test(r) ? `Abrir y dejar cargado: ${lcFirst(sinPunto(r))}.` : `Tener a mano: ${lcFirst(sinPunto(r))}.`));
  if (o.ficha) antes.push(`Imprimir la ficha${o.alumnos ? ` (${o.alumnos + 2} copias: ${o.alumnos} estudiantes y 2 de reserva)` : ""}.`);
  if (usaExp) antes.push(`Probar la experiencia antes de la clase: ${exp}.`);
  if (usaTec) antes.push("Probar el proyector, los enlaces o la simulación antes de entrar, y tener el plan B a mano (ver «Si algo falla»).");
  antes.push("Escribir en el pizarrón la fecha, el tema y la pregunta de la clase.");
  secs.push({h:"Antes de entrar al aula", body:toList(antes)});
  /* Momentos */
  let t0 = 0;
  const sub = o.momentos.map(m => {
    const desde = t0, hasta = m.min ? t0 + m.min : null; if (m.min) t0 += m.min;
    const reloj = m.min ? ` · minutos ${desde} a ${hasta}${o.hora != null ? ` (${lbHM(o.hora + desde)} a ${lbHM(o.hora + hasta)})` : ""}` : "";
    const preg = [...new Set([...lbPreguntas(m.items.join(" ")), ...(m.k === "inicio" ? o.preguntas.slice(0, 1) : m.k === "desarrollo" ? o.preguntas.slice(1, 2) : o.preguntas.slice(2, 3))])];
    const hace = m.items.filter(x => x.length > 3 && !lbEsGuiaPreg(x));
    const L = [];
    if (hace.length) L.push("Qué hacés:", toList(hace));
    L.push("Qué podés decir:", "- " + (m.k === "inicio" ? LB_DECIR.inicio(T, preg[0] || "") : m.k === "desarrollo" ? LB_DECIR.desarrollo(T, usaExp) : LB_DECIR.cierre()));
    const pregRest = m.k === "inicio" ? preg.slice(1) : preg;
    if (pregRest.length) L.push("Preguntas para hacer:", toList(pregRest));
    if (m.k === "inicio" && ideas.length) L.push("Ideas que suelen aparecer:", toList(ideas.map(i => `${i.idea} ${i.ret}`)));
    if (m.k === "desarrollo" && an) L.push("Si cuesta entenderlo, una analogía:", `- ${cap(an)}.`);
    if (m.k === "desarrollo" && usaExp) L.push("La experiencia:", `- ${cap(exp)}. Pedí que anticipen el resultado por escrito antes de hacerla.`);
    if (m.k === "cierre" && o.ticket.length) L.push("Ticket de salida:", toList(o.ticket));
    if (hasta && m.k !== "cierre") L.push(`Mirá el reloj: a los ${hasta} minutos${o.hora != null ? ` (${lbHM(o.hora + hasta)})` : ""} tendrías que estar empezando ${m.k === "inicio" ? "el desarrollo" : "el cierre"}.`);
    return {h:(LB_TIT[m.k] || cap(m.k)) + reloj, body:L.join("\n")};
  });
  secs.push({h:"Paso a paso", sub});
  /* Pizarrón */
  const piz = [`Fecha y tema: ${o.temaClase || o.tema || "____"}`];
  if (o.pregunta) piz.push(`Pregunta de la clase: ${o.pregunta}`);
  const conc = (o.terms || []).filter(x => norm(x) !== norm(o.tema || "")).slice(0, 5);
  if (conc.length) piz.push(`Palabras clave: ${conc.join(", ")}`);
  piz.push("Un espacio para anotar las ideas del inicio y otro para la síntesis del cierre");
  secs.push({h:"El pizarrón", body:toList(piz)});
  if (o.mirar.length) secs.push({h:"Qué mirar mientras trabajan", body:toList(o.mirar)});
  /* Imprevistos */
  const desa = (o.momentos.find(m => m.k === "desarrollo") || {items:[]}).items.filter(x => !/^¿/.test(x) && !lbEsGuiaPreg(x));
  const plan = [];
  plan.push(`Si sobra tiempo: ${o.casa.length ? `adelantá «${sinPunto(o.casa[0])}».` : "pedí que cada uno escriba un ejemplo de la vida cotidiana relacionado con lo que vieron y compártanlo."}`);
  plan.push(`Si falta tiempo: ${desa.length > 1 ? `priorizá lo central (${lbCorto(lcFirst(desa[0]), 90)}) y dejá para la próxima clase lo último del desarrollo (${lbCorto(lcFirst(desa[desa.length - 1]), 90)}). ` : ""}No saltees el cierre: aunque sean cinco minutos, volvé a la pregunta del inicio.`);
  if (usaTec) plan.push(`Si no anda la tecnología: ${usaExp ? "hacé la experiencia en el escritorio o describila" : "dibujá en el pizarrón la situación o el gráfico"} y seguí con las mismas preguntas.`);
  plan.push("Si el grupo está disperso: proponé trabajo en parejas con una consigna corta y un tiempo visible en el pizarrón.");
  secs.push({h:"Si algo falla", body:toList(plan)});
  if (o.apoyo) secs.push({h:"Apoyos previstos", body:o.apoyo});
  return secs;
}
function lbTicket(){ return consignasDe(val("ticket")).slice(0, 3); }
function lbMirar(evid){
  const c = consignasDe(val("criterios")).slice(0, 4);
  if (c.length) return c;
  const f = consignasDe(val("formativa")).slice(0, 3);
  if (f.length) return f;
  return evid ? [evid] : [];
}
function lbApoyo(){ return [val("adecuaciones"), val("dua_rep"), val("dua_acc"), val("dua_imp")].map(x => String(x || "").trim()).filter(Boolean).slice(0, 2).join("\n"); }
function modeloLibretoV114(){
  const v = val, secu = state.modo === "secuencia", tema = temaVisible(), mat = v("materia");
  const terms = consignasDe(v("contenidos")).map(x => lcFirst(sinPunto(x))).filter(x => !esProced(x)).slice(0, 8);
  const datos = [["Espacio curricular", labelOf("materia")], ["Curso", v("curso") || anioSec(v("anio"))]];
  let secs = [];
  if (secu){
    const N = +v("nclases") || 5, base = lbHoraInicio(v("fecha"));
    datos.push(["Duración de cada clase", v("tiempo")]);
    for (let n = 1; n <= N; n++){
      const P = lbParseSecuencia(v(`sc${n}_a`));
      if (!P.momentos.length && v(`sc${n}_a`)) P.momentos = [{k:"desarrollo", min:minutos(v("tiempo")), items:consignasDe(v(`sc${n}_a`))}];
      const s = libretoSecs({materia:mat, tema, temaClase:v(`sc${n}_t`), terms, momentos:P.momentos, preguntas:P.preguntas, recursos:P.recursos, intencion:P.intencion || (n === 1 ? v("objgen") : ""), pregunta:"", ficha:false, alumnos:0, hora:base ? base.ini : null, ticket:n === N ? lbTicket() : [], mirar:lbMirar(v(`sc${n}_e`)), casa:P.casa, apoyo:n === 1 ? lbApoyo() : ""});
      s[0] = {h:`Clase ${n}${v(`sc${n}_t`) ? `: ${v(`sc${n}_t`)}` : ""}`, pageBreak:n > 1, body:s[0].body, falta:v(`sc${n}_a`) ? "Completar la intención docente de la clase" : `Completar las actividades de la clase ${n}`};
      secs.push(...s);
    }
  } else {
    const rep = reparto(minutos(v("tiempo"))), hi = lbHoraInicio(v("fecha"));
    datos.push(["Fecha", fmtFecha(v("fecha"))]);
    if (hi && hi.ini != null) datos.push(["Horario", `${lbHM(hi.ini)}${hi.fin != null ? ` a ${lbHM(hi.fin)}` : ""}`]);
    datos.push(["Duración", v("tiempo")]);
    const mk = k => ({k, min:rep ? {inicio:rep.ini, desarrollo:rep.des, cierre:rep.cie}[k] : null, items:consignasDe(v(k))});
    const objs = consignasDe(v("objetivos")), preg = lbPreguntas(v("pregunta"))[0] || "";
    const o1 = objs.length ? sinPunto(objs[0]) : "";
    const intencion = !o1 ? (consignasDe(v("propositos"))[0] || "") : /^que\s/i.test(o1) ? `${cap(o1)}.` : `Que al terminar la clase puedan ${lcFirst(o1)}.`;
    secs = libretoSecs({materia:mat, tema, terms, momentos:["inicio", "desarrollo", "cierre"].map(mk).filter(m => m.items.length), preguntas:[], recursos:v("recursos"), intencion, pregunta:preg, ficha:consignasDe(v("ficha")).length > 0, alumnos:lbCantidadAlumnos(), hora:hi ? hi.ini : null, ticket:lbTicket(), mirar:lbMirar(""), casa:[], apoyo:lbApoyo()});
    if (!secs.find(s => s.h === "Paso a paso").sub.length) secs.find(s => s.h === "Paso a paso").falta = "Completá el inicio, el desarrollo y el cierre de la clase";
  }
  return {inst:v("docente") || "Documento personal", datos, secs, firmas:null, titulo:"Libreto de la clase", subtitulo:tema, faltaSub:"Tema"};
}
function irALibreto(){
  if (state.modo === "anual" || state.modo === "proyecto"){ toast("El libreto se arma para una clase o una secuencia didáctica."); return; }
  $("vista").value = "libreto"; $("vista").dispatchEvent(new Event("change"));
  try { if ($("app").dataset.view === "form" && getComputedStyle(document.querySelector(".viewswitch")).display !== "none") setView("doc"); } catch (e) { logSilencioso(e); }
}
function init46(){ try { const b = $("btn-repaso"); if (b) b.addEventListener("click", irALibreto); } catch (e) { registrarError("init46", e, "aviso"); } }

/* ============================================================
   Versión 41.4: la lista del curso desde una foto.
   La foto se lee solo en el dispositivo (Tesseract), porque tiene
   nombres de estudiantes: nunca se manda a Claude ni a ningún servidor.
   Se mejora la imagen (escala de grises, contraste, tamaño), se leen
   los nombres, se descartan encabezados, números de orden, DNI y
   fechas, y el docente revisa la lista antes de usarla. Con la lista,
   «Crear curso» arma la planilla de asistencia.
   ============================================================ */
const LS = {nombres:null, leyendo:false};
const LS_ENC = /^(apellidos?( y nombres?)?|nombres?( y apellidos?)?|n[°º]|nro\b|orden\b|nomina|listado|lista\b|alumnos?\b|estudiantes?\b|curso\b|division\b|ano\b|turno\b|escuela\b|colegio\b|instituto\b|profesora?\b|docente\b|preceptora?\b|asistencia|observaciones|firma\b|fecha\b|total\b|dni\b|d n i|ciclo lectivo|materia\b|espacio curricular|pagina\b|hoja\b)/;
const LS_MIN = new Set(["de", "del", "la", "las", "los", "y", "da", "dos", "van", "von"]);
function lsCapitalizar(s){
  const letras = s.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, ""), may = letras.replace(/[^A-ZÁÉÍÓÚÜÑ]/g, "").length;
  if (!letras || may / letras.length < 0.6) return s;
  return s.toLowerCase().split(" ").map((w, i) => (i > 0 && LS_MIN.has(w.replace(/,$/, ""))) ? w : w.replace(/(^|[-'])([a-záéíóúüñ])/g, (m, a, b) => a + b.toUpperCase())).join(" ");
}
/* Del texto leído a una lista de nombres */
function nombresDeTexto(t){
  const out = [], vistos = new Set();
  String(t || "").split(/\n/).forEach(l0 => {
    const l = l0.replace(/[|_¦]+/g, "  ").replace(/\t/g, "  ");
    const cols = l.split(/\s{2,}/).map(s => s.trim()).filter(Boolean);
    const ci = cols.findIndex(s => /[a-záéíóúñ]{2,}/i.test(s.replace(/^\d+\s*[.)\-°º:]?\s*/, "")));
    let c = ci < 0 ? "" : cols[ci];
    /* Si el apellido y el nombre quedaron en columnas separadas, se juntan */
    if (ci >= 0 && !/[\s,]/.test(c.replace(/^\d+\s*[.)\-°º:]?\s*/, "").trim()) && cols[ci + 1] && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{2,}$/.test(cols[ci + 1])) c = c + " " + cols[ci + 1];
    c = c.replace(/^\s*\d+\s*[.)\-°º:]?\s*/, "")
      .replace(/\b\d{1,2}\.?\d{3}\.?\d{3}\b/g, " ")
      .replace(/\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/g, " ")
      .replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ,.' -]/g, " ").replace(/\s+/g, " ").trim()
      .replace(/^[,.\-' ]+|[,.\-' ]+$/g, "").replace(/\s+,/g, ",");
    if (!c || LS_ENC.test(norm(c))) return;
    const pal = c.split(/[ ,]+/).filter(w => w.replace(/[.'-]/g, "").length > 1);
    if (pal.length < 2 || pal.length > 6 || c.length < 5 || c.length > 60) return;
    const letras = c.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "").length;
    if (letras / c.replace(/\s/g, "").length < 0.85) return;
    const n = lsCapitalizar(c), k = norm(n).replace(/[^a-zñ]/g, "");
    if (vistos.has(k)) return; vistos.add(k); out.push(n);
  });
  return out;
}
/* Mejora la foto antes de leerla: más grande, en grises, derecha, en blanco y negro y sin las líneas de la tabla */
function lsOtsu(gris){
  const h = new Array(256).fill(0); for (let i = 0; i < gris.length; i++) h[gris[i] | 0]++;
  let sum = 0; for (let t = 0; t < 256; t++) sum += t * h[t];
  let sB = 0, wB = 0, best = 0, th = 128; const tot = gris.length;
  for (let t = 0; t < 256; t++){ wB += h[t]; if (!wB) continue; const wF = tot - wB; if (!wF) break; sB += t * h[t]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > best){ best = v; th = t; } }
  return th;
}
function lsInclinacion(gris, W, H, th){
  /* Busca el ángulo (de -6° a 6°) en que los renglones quedan más marcados */
  const pts = [], paso = Math.max(1, Math.round(Math.sqrt(W * H / 400000)));
  for (let y = 0; y < H; y += paso) for (let x = 0; x < W; x += paso) if (gris[y * W + x] < th) pts.push(x, y);
  if (pts.length < 200) return 0;
  let mejor = 0, mejorS = -1;
  for (let a = -6; a <= 6.001; a += 0.2){
    const t = Math.tan(a * Math.PI / 180), hist = new Float64Array(H + W + 2);
    for (let k = 0; k < pts.length; k += 2){ const yy = Math.round(pts[k + 1] - pts[k] * t) + W; if (yy >= 0 && yy < hist.length) hist[yy]++; }
    let sc = 0; for (let k = 0; k < hist.length; k++) sc += hist[k] * hist[k];
    if (sc > mejorS){ mejorS = sc; mejor = a; }
  }
  return mejor;
}
async function lsPreparar(file){
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(3, Math.max(1, 2000 / Math.max(bmp.width, 1))), W = Math.min(4000, Math.round(bmp.width * k)), H = Math.round(bmp.height * (W / bmp.width));
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    let g = cv.getContext("2d", {willReadFrequently:true}); g.drawImage(bmp, 0, 0, W, H);
    const gris = imd => { const d = imd.data, out = new Uint8ClampedArray(imd.width * imd.height); for (let i = 0, j = 0; i < d.length; i += 4, j++) out[j] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; return out; };
    let G = gris(g.getImageData(0, 0, W, H)), th = lsOtsu(G);
    /* Enderezar */
    const ang = lsInclinacion(G, W, H, th);
    if (Math.abs(ang) >= 0.3){
      const cv2 = document.createElement("canvas"); cv2.width = W; cv2.height = H;
      const g2 = cv2.getContext("2d", {willReadFrequently:true}); g2.fillStyle = "#fff"; g2.fillRect(0, 0, W, H);
      g2.translate(W / 2, H / 2); g2.rotate(-ang * Math.PI / 180); g2.drawImage(cv, -W / 2, -H / 2);
      g = g2; G = gris(g2.getImageData(0, 0, W, H)); th = lsOtsu(G);
    }
    /* Blanco y negro */
    const neg = new Uint8Array(W * H); for (let i = 0; i < G.length; i++) neg[i] = G[i] < th ? 1 : 0;
    /* Borrar líneas largas (bordes de la tabla); las letras son más cortas */
    const LH = Math.round(W * 0.12), LV = Math.round(Math.min(H * 0.06, W * 0.06));
    const borrar = new Uint8Array(W * H);
    for (let y = 0; y < H; y++){ let x0 = -1; for (let x = 0; x <= W; x++){ const on = x < W && neg[y * W + x]; if (on && x0 < 0) x0 = x; if (!on && x0 >= 0){ if (x - x0 >= LH) for (let z = x0; z < x; z++){ borrar[y * W + z] = 1; if (y > 0) borrar[(y - 1) * W + z] = 1; if (y < H - 1) borrar[(y + 1) * W + z] = 1; } x0 = -1; } } }
    for (let x = 0; x < W; x++){ let y0 = -1; for (let y = 0; y <= H; y++){ const on = y < H && neg[y * W + x]; if (on && y0 < 0) y0 = y; if (!on && y0 >= 0){ if (y - y0 >= LV) for (let z = y0; z < y; z++){ borrar[z * W + x] = 1; if (x > 0) borrar[z * W + x - 1] = 1; if (x < W - 1) borrar[z * W + x + 1] = 1; } y0 = -1; } } }
    const out = g.createImageData(W, H), d = out.data;
    for (let i = 0, j = 0; j < neg.length; i += 4, j++){ const v = neg[j] && !borrar[j] ? 0 : 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(out, 0, 0);
    return g.canvas;
  } catch (e) { logSilencioso(e); return file; }
}
async function leerListaTesseract(files, avance){
  const RT = await rutasTesseract();
  if (!window.Tesseract) await cargarScript(RT.script);
  const w = await window.Tesseract.createWorker("spa", 1, {langPath:RT.langPath, workerPath:RT.workerPath, corePath:RT.corePath, logger:m => { if (m.status === "recognizing text" && avance) avance(m.progress); }});
  try {
    try { await w.setParameters({tessedit_pageseg_mode:"4", preserve_interword_spaces:"1"}); } catch (e) { logSilencioso(e); }
    let texto = "";
    for (let i = 0; i < files.length; i++){ if (avance) avance(0, i, files.length); const r = await w.recognize(await lsPreparar(files[i])); texto += "\n" + ((r.data && r.data.text) || ""); }
    return texto;
  } finally { try { await w.terminate(); } catch (e) { logSilencioso(e); } }
}
function lsBox(html){ const b = $("cf-foto-box"); if (!b) return; b.innerHTML = html; if (html && b.scrollIntoView) b.scrollIntoView({block:"nearest", behavior:"smooth"}); }
async function procesarListaFotos(files){
  if (!files || !files.length || LS.leyendo) return;
  LS.leyendo = true; LS.nombres = null;
  lsBox(`<p class="aviso-c" role="status"><span id="cf-foto-est">Preparando la foto…</span></p>`);
  try {
    const fs = (await expandirPDFs([...files], 6)).slice(0, 6);
    const t = await leerListaTesseract(fs, (p, i, n) => { const e = $("cf-foto-est"); if (e) e.textContent = `Leyendo ${n > 1 ? `la foto ${(i || 0) + 1} de ${n}` : "la foto"}… ${Math.round((p || 0) * 100)} %`; });
    LS.nombres = nombresDeTexto(t);
  } catch (e) { registrarError("lista-foto", e, "aviso"); LS.nombres = []; }
  finally { LS.leyendo = false; }
  renderListaFoto();
}
function renderListaFoto(){
  const N = LS.nombres || [];
  if (!N.length){ lsBox(`<div class="ls-rev"><p><b>No encontré nombres en la foto.</b></p><p class="hint">Probá con otra foto: la hoja derecha, con buena luz y sin sombras, que se vea la lista entera. Las listas impresas se leen mucho mejor que las escritas a mano.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-ls="otra">Elegir otra foto</button><button type="button" class="btn btn-sm" data-ls="cerrar">Cerrar</button></div></div>`); return; }
  const hay = !!$("cf-lista").value.trim();
  lsBox(`<div class="ls-rev"><p><b>Leí ${N.length} ${N.length === 1 ? "nombre" : "nombres"}.</b> Revisalos antes de usarlos: corregí lo que se haya leído mal, borrá lo que no sea un nombre y agregá a quien falte.</p>
    <label class="sr-only" for="cf-foto-lista">Nombres leídos de la foto</label><textarea id="cf-foto-lista" rows="${Math.min(14, N.length + 1)}">${esc(N.join("\n"))}</textarea>
    <p class="hint">La foto se leyó en este dispositivo: ni la imagen ni los nombres salieron de tu celular.</p>
    <div class="cur-bar">${hay ? `<button type="button" class="btn btn-sm btn-primary" data-ls="agregar">Agregar a la lista</button><button type="button" class="btn btn-sm" data-ls="reemplazar">Reemplazar la lista</button>` : `<button type="button" class="btn btn-sm btn-primary" data-ls="usar">Usar esta lista</button>`}<button type="button" class="btn btn-sm" data-ls="otra">Otra foto</button><button type="button" class="btn btn-sm" data-ls="cerrar">Descartar</button></div></div>`);
}
function usarListaFoto(modo){
  const nuevos = $("cf-foto-lista").value.split("\n").map(x => x.trim()).filter(Boolean);
  if (!nuevos.length){ toast("La lista está vacía."); return; }
  const ta = $("cf-lista"), prev = ta.value.split("\n").map(x => x.trim()).filter(Boolean);
  const vistos = new Set(modo === "agregar" ? prev.map(x => norm(x)) : []);
  const sum = nuevos.filter(x => { const k = norm(x); if (vistos.has(k)) return false; vistos.add(k); return true; });
  ta.value = (modo === "agregar" ? [...prev, ...sum] : sum).join("\n");
  ta.dispatchEvent(new Event("input", {bubbles:true}));
  LS.nombres = null; lsBox("");
  const total = ta.value.split("\n").filter(x => x.trim()).length;
  toast(CUR.creando || !cursoSel() ? `Lista cargada: ${total} estudiantes. Completá el curso y tocá «Crear curso» para tener la planilla de asistencia.` : `Lista cargada: ${total} estudiantes. Tocá «Guardar cambios».`);
  ta.focus();
}
function bindListaFoto(){
  document.addEventListener("click", e => {
    const b = e.target.closest('[data-act="lista-foto"]');
    if (b){ e.stopImmediatePropagation(); const i = $("cf-foto"); if (i){ i.value = ""; i.click(); } return; }
    const a = e.target.closest("[data-ls]"); if (!a) return;
    const k = a.dataset.ls;
    if (k === "otra"){ const i = $("cf-foto"); if (i){ i.value = ""; i.click(); } }
    else if (k === "cerrar"){ LS.nombres = null; lsBox(""); }
    else usarListaFoto(k === "usar" ? "reemplazar" : k);
  }, true);
  document.addEventListener("change", e => { if (e.target && e.target.id === "cf-foto" && e.target.files && e.target.files.length) procesarListaFotos(e.target.files); });
}
/* Desde «Subir una foto»: abre un curso nuevo, o el elegido, y lee la lista */
async function listaDesdeSubirFoto(files, cid){
  cerrarDialogo("fotoia");
  if (cid) cdatos().sel = cid;
  await abrirMiCurso("config"); if (!$("micurso").open) return;
  CUR.creando = !cid; renderCurTab("config"); cfdAbrir("lista");
  await procesarListaFotos(files);
}
function init47(){ try { bindListaFoto(); } catch (e) { registrarError("init47", e, "aviso"); } }

/* ============================================================
   Versión 41.5: grupos para acompañarse, armados con las notas.
   El curso se ordena por la nota elegida y se dobla al medio: cada
   grupo junta un tramo de la mitad alta con el tramo correspondiente de
   la mitad baja. Quien acompaña sabe un poco más, pero no tanto: el
   mejor promedio queda con estudiantes del medio, nunca con el más
   bajo. Las notas y quién acompaña a quién solo los ve el docente; lo
   que se proyecta o se imprime para el curso no las muestra.
   ============================================================ */
const GP = {cid:"", est:"trabajo", base:"per", k:4, partes:"", pres:true, roles:true, ver:false, var:0, grupos:null, avisos:[], sel:null, prev:null, hist:null, deHoy:false, sorteo:"", salio:new Set()};
const GP_ROLES = ["Coordina", "Comunica", "Registra", "Cuida los tiempos", "Consigue los materiales"];
/* Nota de cada estudiante según la base elegida */
function gpNota(c, aid, base){
  if (base.startsWith("ev:")) return notaEval(c, aid, base.slice(3));
  if (base === "anual"){ const v = c.periodos.map((_, p) => notaEfectiva(c, aid, p)).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; }
  const p = periodoActual(c);
  for (let q = p; q >= 0; q--){ const n = notaEfectiva(c, aid, q); if (n != null) return n; const pr = promPeriodo(c, aid, q); if (pr != null) return pr; }
  return null;
}
/* El armado: lista ordenada, doblada al medio, tramos correspondientes */
function armarAcompanamiento(al, k, variante, cuantos){
  const v = a => a.k ?? a.nota;
  const conN = al.filter(a => a.nota != null).sort((a, b) => v(b) - v(a) || a.n.localeCompare(b.n, "es"));
  const sinN = al.filter(a => a.nota == null).sort((a, b) => (a.az || 0) - (b.az || 0) || a.n.localeCompare(b.n, "es"));
  const mid = Math.ceil(conN.length / 2), ord = [...conN.slice(0, mid), ...sinN, ...conN.slice(mid)];
  const n = ord.length; if (!n) return [];
  const G = cuantos || cuantosGrupos(n, k), m = Math.ceil(n / 2), U = ord.slice(0, m), L = ord.slice(m);
  /* Tamaño de cada grupo (difieren en uno como mucho) y cuántos van de cada mitad */
  const T = Array.from({length:G}, (_, g) => Math.floor(n / G) + (g < n % G ? 1 : 0));
  const us = T.map(t => Math.floor(t / 2));
  let rest = m - us.reduce((a, b) => a + b, 0);
  for (let g = 0; rest > 0 && g < 4 * G; g++){ const q = g % G; if (us[q] < T[q] && (g >= G || T[q] % 2)){ us[q]++; rest--; } }
  for (let g = G - 1; rest < 0 && g >= 0; g--) if (us[g] > 0){ us[g]--; rest++; }
  const ls = T.map((t, g) => t - us[g]);
  /* Otras combinaciones: corren los tramos de abajo uno o dos lugares, sin juntar nunca los extremos */
  const offs = G >= 5 ? [0, 1, 2] : G >= 3 ? [0, 1] : [0], off = offs[(variante || 0) % offs.length];
  const corta = (arr, tam) => { const out = []; let i = 0; tam.forEach(sz => { out.push(arr.slice(i, i + sz)); i += sz; }); return out; };
  const TU = corta(U, us), TL = corta(L, Array.from({length:G}, (_, jj) => ls[(jj - off + G) % G]));
  return TU.map((u, g) => {
    const l = TL[(g + off) % G];
    const pares = u.map((x, j) => ({de:x, a:l[j] ? [l[j]] : []}));
    l.slice(u.length).forEach((x, j) => (pares[j % Math.max(1, pares.length)] || {a:[]}).a.push(x));
    return {acomp:u, acompanados:l, pares};
  });
}
function gpConRoles(g){
  const orden = [g.acomp[0], g.acompanados[0], g.acomp[1], g.acompanados[1], g.acomp[2], g.acompanados[2]].filter(Boolean);
  const r = {};
  if (orden.length <= 2) return r;
  /* Coordina quien acompaña; comunica alguien acompañado, para que tenga voz en la puesta en común */
  orden.forEach((a, i) => { r[a.id] = GP_ROLES[i] || ""; });
  return r;
}
const gpAsis = c => (c.asis || {})[hoyIso()] || {};
/* Quienes vinieron hoy, o null si no se tomó lista */
function gpVinieron(c){ const m = gpAsis(c), p = alumnosActivos(c).filter(a => m[a.id] === "P" || m[a.id] === "T" || m[a.id] === "R"); return p.length ? p : null; }
function gpAlumnos(c){
  const al = (GP.pres && gpVinieron(c)) || alumnosActivos(c);
  return al.map(a => ({id:a.id, n:a.n, nota:gpNotaX(c, a.id, GP.base)}));
}
const gpNum = v => v == null ? "sin nota" : coma(Math.round(v * 10) / 10);
function gpNombre(n){ try { return nombreNatural(n); } catch (e) { return n; } }
/* Quién acompaña a quién dentro del grupo: por orden, y si sobran, se reparten */
function gpPares(g){
  g.pares = g.acomp.map((x, j) => ({de:x, a:g.acompanados[j] ? [g.acompanados[j]] : []}));
  g.acompanados.slice(g.acomp.length).forEach((x, j) => (g.pares[j % Math.max(1, g.pares.length)] || {a:[]}).a.push(x));
}
const gpIds = g => [...g.acomp, ...g.acompanados].map(a => a.id);
function init48(){ try { bindGrupos(); } catch (e) { registrarError("init48", e, "aviso"); } }

