/* ============================================================
   Versión 109: planificaciones y documentos más completos
   - Pregunta guía en la clase y la secuencia (diseño inverso).
   - Evaluación: devolución (hacia dónde vamos, cómo vamos y qué sigue) y actividad de reajuste,
     como pide el Diseño Curricular de Tucumán (p. 25).
   - Planificación anual con los apartados del Diseño Curricular: estrategias de enseñanza, seminarios
     temáticos intensivos por trimestre, acuerdos de calificación (al menos tres notas y una integradora,
     Res. 1224/5) y criterios comunicados en el Taller Inicial.
   - Cuadro «Coherencia entre objetivos, actividades y evaluación» (alineamiento constructivo).
   - Proyecto: «Elementos del proyecto», los siete del ABP con lo que dice la planificación.
   - Instrumentos: grilla de devolución por criterio. Si una actividad usa el celular, Recursos lo aclara.
   ============================================================ */
const BLOOM_V = [
  ["Recordar", "nombrar identificar reconocer definir enumerar listar mencionar localizar señalar recordar"],
  ["Comprender", "explicar describir interpretar comparar clasificar resumir ejemplificar caracterizar distinguir parafrasear"],
  ["Aplicar", "aplicar resolver calcular usar utilizar medir representar graficar operar emplear ejecutar realizar"],
  ["Analizar", "analizar relacionar diferenciar organizar inferir vincular contrastar examinar descomponer establecer"],
  ["Evaluar", "evaluar argumentar justificar fundamentar valorar criticar juzgar debatir defender verificar"],
  ["Crear", "diseñar crear elaborar producir proponer planificar formular investigar construir modelizar redactar componer"]
];
const STOP_COH = new Set("para sobre desde hasta entre contra durante mediante según como cada otros otras este esta estos estas ese esos esas aquel donde cuando porque aunque tambien también todos todas puede pueden partir través traves forma formas manera través situación situaciones vida cotidiana estudiantes grupo clase clases trabajo actividad actividades".split(" "));
const RAIZ_GEN = new Set(["vincu", "relac", "espec", "usand", "situa", "cotid", "corre", "adecu", "difer", "punto", "parti"]);
const raicesCoh = t => [...new Set(norm(t).split(" ").filter(w => w.length > 4 && !STOP_COH.has(w)).map(w => w.slice(0, 5)).filter(r => !RAIZ_GEN.has(r)))];
const lineasCoh = t => (t || "").split("\n").map(l => l.replace(/^\s*(?:[-•*·]|\d+[.)])\s+/, "").trim()).filter(Boolean);
function fuentesActividad(){
  const v = val;
  if (state.modo === "secuencia"){ const N = +v("nclases") || 5; return Array.from({length:N}, (_, i) => [`Clase ${i + 1}`, `${v(`sc${i + 1}_t`)} ${v(`sc${i + 1}_a`)}`]); }
  if (state.modo === "proyecto") return [...ETAPAS.map((e, i) => [`Fase ${i + 1}`, v(e.id)]), ["Secuencia semanal", v("semanal")]];
  return [["Inicio", v("inicio")], ["Desarrollo", v("desarrollo")], ["Cierre", v("cierre")]];
}
function cuadroCoherencia(){
  const objs = lineasCoh(val("objetivos")); if (!objs.length) return null;
  /* Desde la versión 277 sale de los mismos hilos que muestra «Revisar la coherencia» */
  const fase = k => { const i = state.modo === "proyecto" ? ETAPAS.findIndex(e => e.t === k) : -1; return i >= 0 ? `Fase ${i + 1}` : k; };
  const rows = cohHilos().slice(0, 8).map(h => [sinPunto(h.o), (BLOOM[bloomLinea(h.o).i] || {n:"—"}).n, h.act.length ? h.act.map(x => fase(x.k)).join(", ") : h.siAct ? "En toda la clase" : "A definir: ninguna actividad lo nombra", h.ev.length ? cap(sinPunto(h.ev[0].t)) : h.siEv ? "Durante el proceso" : "A definir: ningún criterio lo evalúa"]);
  return {h:"Coherencia entre objetivos, actividades y evaluación", lead:"Cada objetivo, dónde se trabaja y con qué evidencia se evalúa.", tableOnly:true,
    table:{head:["Objetivo", "Nivel (Bloom)", "Dónde se trabaja", "Cómo se evalúa"], w:[3100, 1300, 2000, 2670], rows}};
}
function elementosProyecto(){
  const v = val, corta = s => { s = lineasCoh(s)[0] || ""; return s; };
  const busca = (re, ...ids) => { for (const id of ids){ const l = lineasCoh(v(id)).find(x => re.test(norm(x))); if (l) return corta(l); } return ""; };
  const rows = [
    ["Pregunta o problema desafiante", corta(v("pregunta")) || (/\?/.test(v("nombre")) ? v("nombre") : "")],
    ["Indagación sostenida", parseSemanal(v("semanal")).length ? `${parseSemanal(v("semanal")).length} preguntas guía, una por semana` : corta(v("etapa4"))],
    ["Autenticidad", corta(v("fundamentacion"))],
    ["Voz y elección de los estudiantes", busca(/elig|eleg|eleccion|decid|propon|acuerd/, "organizacion", "etapa3", "dua_imp")],
    ["Reflexión", busca(/reflex|autoevalu|diario|bitacora|metacogn/, "formativa", "organizacion", "etapa6")],
    ["Crítica y revisión", busca(/revis|borrador|devoluc|coevalu|retroaliment/, "formativa", "etapa5", "intermedios") || corta(v("intermedios"))],
    ["Producto público", [corta(v("producto")), corta(v("difusion"))].filter(Boolean).join(" · ")]
  ].map(([e, t]) => [e, t || "A definir"]);
  return {h:"Elementos del proyecto", lead:"Los siete elementos de un proyecto de aprendizaje (Gold Standard PBL) y dónde aparecen en esta planificación.", tableOnly:true,
    table:{head:["Elemento", "En esta planificación"], w:[2600, 6470], rows}};
}
/* v148: el celular se usa en la actividad, no solo se nombra («el uso del celular» como tema de debate o de encuesta no cuenta) */
const USA_CELULAR = /\b(con|desde|en|usan|usar|usando|graban|grabar|filman|fotografian|buscan|investigan|consultan|descargan|abren|instalan) (el|los|sus|su|un|una|tu) (propio )?(celular(es)?|telefonos?|smartphones?)\b|\b(celular(es)?|telefonos?|smartphones?) (para|como|uno por grupo|o computadoras?|y computadoras?)\b|\b(computadoras|tablets?) o celulares\b|\bcelulares, uno por grupo\b|\bla del celular\b/;
function modeloV111(opts){
  const M = modeloV108({...(opts || {}), crudo:true}), v = val, modo = state.modo;
  let secs = M.secs;
  const idx = h => secs.findIndex(s => s.h === h);
  const ins = (h, sec, despues) => { const i = idx(h); secs.splice(i > -1 ? i + (despues ? 1 : 0) : secs.length, 0, sec); };
  try {
    if (v("pregunta_g") && (modo === "clase" || modo === "secuencia")){
      const s = {h:"Pregunta guía", body:v("pregunta_g").trim(), quote:true};
      if (modo === "secuencia") ins("Fundamentación didáctica", s, true); else secs.unshift(s);
    }
    if (modo === "anual"){
      if (v("metodologia")) ins("Saberes por unidad", {h:"Estrategias de enseñanza", body:v("metodologia")}, true);
      if (v("seminarios")) ins(v("metodologia") ? "Estrategias de enseñanza" : "Saberes por unidad", {h:"Seminarios temáticos intensivos", lead:"Una semana por trimestre, de cursado obligatorio (Diseño Curricular de Tucumán).", body:v("seminarios")}, true);
    }
    const ev = secs.find(s => s.h === "Evaluación");
    if (ev && ev.sub){
      if (modo === "anual"){
        if (v("calificacion")) ev.sub.push({h:"Acuerdos de calificación", body:v("calificacion")});
        if (v("taller")) ev.sub.push({h:"Criterios comunicados en el Taller Inicial", body:v("taller")});
      }
      if (v("devolucion")) ev.sub.push({h:"Devolución", body:v("devolucion")});
      if (v("reajuste")) ev.sub.push({h:"Actividad de reajuste", body:v("reajuste")});
    }
    if (modo !== "anual"){ const c = cuadroCoherencia(); if (c) ins("Evaluación", c, true); }
    if (modo === "proyecto") ins("Organización del trabajo", elementosProyecto(), true);
    const rec = secs.find(s => s.h === "Recursos");
    const actTxt = norm(fuentesActividad().map(a => a[1]).join(" ") + " " + v("recursos"));
    if (rec && USA_CELULAR.test(actTxt) && !/9\.?852/.test(rec.body || "")) rec.body = (rec.body ? rec.body + "\n" : "") + "- Celular como herramienta pedagógica, según el acuerdo de convivencia de la escuela (Ley provincial 9.852).";
  } catch (e) { registrarError("modelo109", e, "aviso"); }
  if (!(opts && opts.crudo)) secs = aplicarFormato(secs);
  return {...M, secs};
}
function modeloInstrumentosV111(){
  const M = modeloInstrumentosV108();
  try {
    const crit = lineasCoh(val("criterios")).map(sinPunto).slice(0, 6);
    if (crit.length) M.secs.push({h:"Devolución al estudiante", lead:"Para escribir en la producción: qué ya lográs y cuál es el paso siguiente en cada criterio.", tableOnly:true,
      table:{head:["Criterio", "Lo que ya lográs", "Lo que sigue"], w:[3600, 2735, 2735], rows:crit.map(c => [c, "", ""])}});
  } catch (e) { registrarError("inst109", e, "aviso"); }
  return M;
}
function sugerenciasV111(ctx){
  const o = sugerenciasV108(ctx);
  if (!o) return o;
  try {
    const t = ctx.tema ? temaArt(ctx.tema) : "el tema", gr = grupoDe(ctx.materia), mat = nombreMateria(ctx.materia) || "el espacio";
    const T = ctx.tema && typeof IX_TEMAS !== "undefined" ? IX_TEMAS.find(x => x.k.test(norm(ctx.tema))) : null;
    o.pregunta_g = T && T.q ? preguntaAntes302(T).split("?")[0] + "?" : `¿Qué nos permite explicar ${t} de lo que pasa a nuestro alrededor?`;
    o.devolucion = toList(["Devolución escrita con los criterios de evaluación: qué está logrado, qué falta y cuál es el paso siguiente.", "Tiempo en clase para revisar la producción con esa devolución antes de la nota.", "Autoevaluación breve al terminar: «qué aprendí, qué me costó, qué voy a hacer distinto»."]);
    o.reajuste = toList([`Nueva consigna sobre ${t} para quien no alcanzó los criterios, con un ejemplo resuelto y los pasos separados.`, "Nueva fecha de entrega acordada y registrada; se evalúa con los mismos criterios."]);
    o.metodologia = toList(gr === "cn" ? ["Indagación a partir de preguntas investigables, con hipótesis y registro de datos.", "Trabajo experimental que no termina en la comprobación: se discuten los resultados y sus límites.", "Modelización con esquemas, analogías y simulaciones.", "Argumentación con evidencia en debates y estudios de caso."]
      : gr === "mat" ? ["Resolución de problemas antes de formalizar el procedimiento.", "Puesta en común de distintas estrategias y discusión de errores.", "Uso de representaciones gráficas, tablas y software (GeoGebra).", "Producción escrita de justificaciones."]
      : gr === "cs" ? ["Trabajo con fuentes de distinto tipo (escritas, imágenes, mapas, testimonios).", "Preguntas problematizadoras y estudio de casos.", "Línea de tiempo y relación entre escalas (local, nacional, mundial).", "Debate y producción de textos argumentativos."]
      : gr === "len" ? ["Lectura compartida y comentada.", "Escritura en borradores con devoluciones.", "Exposiciones orales con guion.", "Reflexión sobre el lenguaje a partir de los textos leídos."]
      : ["Exposición dialogada con recuperación de ideas previas.", "Resolución de problemas y estudio de casos.", "Trabajo en grupos con roles.", "Producción con borradores y devoluciones."]);
    o.seminarios = toList([`Primer trimestre · Memoria, Verdad y Justicia (24 de marzo): aporte de ${mat}.`, `Segundo trimestre · Educación Ambiental Integral: aporte de ${mat}.`, `Tercer trimestre · Educación Sexual Integral: aporte de ${mat}.`]);
    o.calificacion = toList(["La nota de cada trimestre surge de al menos tres calificaciones y una instancia integradora (Res. 1224/5 MEd, Anexo II, citada en el Diseño Curricular de Tucumán).", "Al menos una de las calificaciones sale de un trabajo no escrito: exposición, experimento, debate o producción grupal.", "Escala, nota de aprobación y fechas de integración: según el acuerdo institucional de la escuela."]);
    o.taller = toList(["En el Taller Inicial se comunican por escrito los criterios de evaluación, las formas de calificación y las condiciones de acreditación.", "Quedan pegados en la carpeta, firmados por el estudiante y la familia.", "Fecha en que se comunicaron: ____"]);
  } catch (e) { registrarError("sug109", e, "aviso"); }
  return o;
}
Object.assign(GOTO_H, {"Pregunta guía":"pregunta_g", "Estrategias de enseñanza":"metodologia", "Seminarios temáticos intensivos":"seminarios", "Acuerdos de calificación":"calificacion", "Criterios comunicados en el Taller Inicial":"taller", "Devolución":"devolucion", "Actividad de reajuste":"reajuste", "Coherencia entre objetivos, actividades y evaluación":"objetivos", "Elementos del proyecto":"pregunta"});

/* ============================================================
   Versión 111: Noticias para docentes
   - Sección «Noticias para docentes» (menú Tu carrera y tarjeta en el Inicio): acuerdos gremiales,
     fechas de cobro, calendario escolar y normas, cada una con fecha, una descripción breve y un
     ícono que abre la fuente (sin mostrar la dirección).
   - «Próximas fechas» arriba: lo que viene (cobros, fin de clases…) sacado de las noticias.
   - Las noticias vienen con la app y, en la versión publicada, se actualizan solas desde
     noticias.json (mismo sitio, sin pedir permisos). Si no hay internet, queda la última copia.
   ============================================================ */
const NT_CATS = {pagos:["Sueldos y pagos", "pagos"], gremios:["Gremios y paritarias", "gremios"], calendario:["Calendario escolar", "calendario"], normativa:["Normas y proyectos", "normativa"]};
const NOTICIAS_BASE = {act:"2026-12-22", items:[
  {f:"2026-12-15", cat:"calendario", t:"Confirmado: las clases de 2027 empiezan el lunes 1 de marzo", d:"Lo dijo la ministra de Educación. Supervisores y directivos vuelven en febrero. Todavía no se publicó la resolución con el calendario completo: faltan el receso de invierno y la fecha de cierre.", fu:"Contexto Tucumán", u:"https://www.contextotucuman.com/nota/431404/susana-montaldo-confirmo-cuando-comenzaran-las-clases-en-2027.html", fechas:[{f:"2027-03-01", t:"Inicio de clases 2027"}]},
  {f:"2026-12-14", cat:"pagos", t:"Aguinaldo: se pagó en tandas del 16 al 19 de diciembre", d:"El orden fue por repartición. Si no te llegó, consultá en la escuela o en tu gremio. El medio aguinaldo equivale al 50 % del mejor sueldo cobrado entre julio y diciembre, o la parte proporcional si no trabajaste todo el semestre.", fu:"Los Primeros", u:"https://www.losprimeros.tv/economia/aguinaldo-en-tucuman--el-pago-comienza-este-miercoles-y-se-completa-en-cuatro-jornadas_a6b21a8cad642ae6fefc4c868"},
  {f:"2026-12-10", cat:"pagos", t:"Sueldo de diciembre: se termina de pagar el 9 de enero", d:"Según el anuncio del Gobierno para los estatales, incluye la actualización trimestral del 6,1 %. También se anunció una ayuda de $200.000 por única vez, con pago el 18 y el 19 de diciembre. No encontramos si alcanza a la educación privada.", fu:"Contexto Tucumán", u:"https://www.contextotucuman.com/nota/430838/confirmaron-las-fechas-de-pago-del-aguinaldo-y-la-ayuda-social-de-$-200-000-a-los-estatales-tucumanos.html", fechas:[{f:"2027-01-09", t:"Último día de pago del sueldo de diciembre"}]},
  {f:"2026-11-27", cat:"gremios", t:"ATEP había pedido un aumento extraordinario o un bono", d:"Pidió que la actualización de septiembre a noviembre se calculara con la inflación y no con la recaudación, o un bono en diciembre. Después, el Gobierno anunció la ayuda de $200.000. La negociación salarial se reabre en febrero de 2027.", fu:"Contexto Tucumán", u:"https://www.contextotucuman.com/nota/429624/atep-pidio-un-aumento-salarial-extraordinario-o-un-bono-para-los-docentes-de-tucuman.html"},
  {f:"2026-10-08", cat:"normativa", t:"Permutas entre docentes interinos: Ley 10.007", d:"Régimen por única vez para que dos interinos intercambien cargos u horas cátedra. Los pedidos se presentaron en las Juntas de Clasificación hasta el 30 de noviembre, se evalúan en diciembre y las permutas aprobadas se hacen en febrero de 2027.", fu:"La Gaceta", u:"https://www.lagaceta.com.ar/nota/1157180/politica/dimes-diretes-chahla-admitio-baja-consumo-retrasa-activacion-mercados-municipales.html"},
  {f:"2026-03-25", cat:"gremios", t:"Acuerdo salarial 2026: mínimo de $970.000 y revisiones trimestrales", d:"Decreto N.º 487/3 (Boletín Oficial del 25/3/2026). Punto índice de $1.272,14 desde febrero. En junio, septiembre y diciembre se actualizan el punto, el mínimo y las sumas fijas según el IPC, con tope en lo que crezca la recaudación provincial.", fu:"Contexto Tucumán", u:"https://www.contextotucuman.com/nota/377949/el-gobierno-de-tucuman-oficializo-el-acuerdo-salarial-docente-con-un-minimo-de-$-970-000-desde-marzo.html"}
], fuentes:[
  {n:"Ministerio de Educación", d:"Novedades y circulares", u:"https://www.educaciontuc.gov.ar/"},
  {n:"Comunicados y padrones", d:"Juntas de Clasificación", u:"https://padrones.educaciontuc.gov.ar/"},
  {n:"Boletín Oficial", d:"Decretos y leyes", u:"https://boletin.tucuman.gob.ar/"}
]};
const NT = {cat:"", datos:null, pidio:false, ab:{}, antes:null}; /* ab: titulares que se abrieron o cerraron; antes: hasta dónde se había leído al abrir */
const NT_FECHA_RE = /^\d{4}-\d{2}-\d{2}$/;
function ntValidas(j){
  try {
    if (!j || typeof j !== "object" || !NT_FECHA_RE.test(j.act || "") || !Array.isArray(j.items)) return null;
    const txt = (x, n) => typeof x === "string" && x.trim() && x.length <= n;
    const url = x => typeof x === "string" && /^https:\/\/[^\s"'<>]+$/.test(x) && x.length <= 400;
    const items = j.items.filter(i => i && NT_FECHA_RE.test(i.f || "") && NT_CATS[i.cat] && txt(i.t, 160) && txt(i.d, 600) && txt(i.fu, 60) && url(i.u)).slice(0, 40)
      .map(i => ({f:i.f, cat:i.cat, t:i.t, d:i.d, fu:i.fu, u:i.u, fechas:(Array.isArray(i.fechas) ? i.fechas : []).filter(x => x && NT_FECHA_RE.test(x.f || "") && txt(x.t, 90)).slice(0, 4).map(x => ({f:x.f, t:x.t}))}));
    const fuentes = (Array.isArray(j.fuentes) ? j.fuentes : []).filter(x => x && txt(x.n, 50) && url(x.u)).slice(0, 8).map(x => ({n:x.n, d:typeof x.d === "string" ? x.d.slice(0, 60) : "", u:x.u}));
    return items.length ? {act:j.act, items, fuentes:fuentes.length ? fuentes : NOTICIAS_BASE.fuentes} : null;
  } catch (e) { return null; }
}
function ntDatos(){
  if (NT.datos) return NT.datos;
  let d = NOTICIAS_BASE;
  try { const g = ntValidas(JSON.parse(localStorage.getItem("lp-noticias") || "null")); if (g && g.act > d.act) d = g; } catch (e) {}
  NT.datos = d; return d;
}
/* En la versión publicada busca noticias.json del mismo sitio (no hace falta pedir permisos). */
async function ntActualizar(){
  if (NT.pidio) return; NT.pidio = true;
  try {
    if (location.protocol !== "https:" || /claude\.(ai|site)|claudeusercontent/.test(location.hostname) || !navigator.onLine) return;
    const r = await fetch("noticias.json", {cache:"no-cache"}); if (!r.ok) return;
    const j = ntValidas(await r.json()); if (!j || j.act <= ntDatos().act) return;
    try { localStorage.setItem("lp-noticias", JSON.stringify(j)); } catch (e) {}
    NT.datos = j;
    ntPintar(); ntPanel();
  } catch (e) { logSilencioso(e); }
}
function ntHoy(){ const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function ntFechaLarga(f){ const [y, m, d] = f.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("es-AR", {day:"numeric", month:"long", year:"numeric"}); }
/* un solo formateador para todas las noticias: crear uno por fecha era lo más lento del panel */
const NT_DM = new Intl.DateTimeFormat("es-AR", {day:"numeric", month:"short"}), NT_DS = new Intl.DateTimeFormat("es-AR", {weekday:"short"});
function ntFechaCorta(f){ const [y, m, d] = f.split("-").map(Number); return NT_DM.format(new Date(y, m - 1, d)).replace(".", ""); }
function ntDiaSemana(f){ const [y, m, d] = f.split("-").map(Number); return NT_DS.format(new Date(y, m - 1, d)).replace(".", ""); }
function ntEsNueva(i){ const v = NT.antes == null ? ntVista() : NT.antes; return !!v && i.f > v; }
function ntVista(){ return (leerPref().noticias || {}).vista || ""; }
function ntNuevas(){ const v = ntVista(); return v ? ntDatos().items.filter(i => i.f > v).length : 0; }
function ntLink(u, t){ return `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}<span class="sr-only"> (se abre en otra pestaña)</span></a>`; }
function ntFalta(f){ const d = Math.round((fechaDe(f) - fechaDe(ntHoy())) / 864e5); return d <= 0 ? "Es hoy" : d === 1 ? "Es mañana" : `Faltan ${d} días`; }
function ntProximas(){
  const hoy = ntHoy(), out = [];
  ntDatos().items.forEach(i => (i.fechas || []).forEach(x => { if (x.f >= hoy) out.push({f:x.f, t:x.t, cat:i.cat}); }));
  return out.sort((a, b) => a.f.localeCompare(b.f)).slice(0, 6);
}
function htmlNoticiasV115(){
  const D = ntDatos(), prox = ntProximas(), todas = D.items.slice().sort((a, b) => b.f.localeCompare(a.f));
  const lista = todas.filter(i => !NT.cat || i.cat === NT.cat), hay = k => todas.some(i => i.cat === k);
  const chips = [["", "Todas"]].concat(Object.entries(NT_CATS).filter(([k]) => hay(k) || k === NT.cat).map(([k, [n]]) => [k, n]));
  const vieja = (fechaDe(ntHoy()) - fechaDe(D.act)) / 864e5 > 30;
  return `${vieja ? `<p class="nt-vieja"><b>Este resumen tiene más de un mes.</b> Puede haber novedades: miralas en los sitios oficiales, al final.</p>` : ""}${prox.length ? `<section class="nt-prox" aria-labelledby="nt-prox-t"><h3 id="nt-prox-t">Próximas fechas</h3><ul class="en-l">${prox.map(x => `<li class="nt-f">${htmlEntDia(x.f)}<span><b>${esc(x.t)}</b><small>${esc(cap(fechaDe(x.f).toLocaleDateString("es-AR", {weekday:"long"})))}. ${ntFalta(x.f)}.</small></span></li>`).join("")}</ul></section>` : ""}
    <h3 class="nt-h">Últimas noticias</h3>
    <div class="seg tabs nt-filtros" role="group" aria-label="Tema">${chips.map(([k, n]) => `<button type="button" data-ntcat="${k}" aria-pressed="${k === NT.cat}">${esc(n)}</button>`).join("")}</div>
    ${lista.length ? `<ul class="tra-filas">${lista.map((i, k) => `<li><details class="tra-abre nt-i" data-ntu="${esc(i.u)}"${(i.u in NT.ab ? NT.ab[i.u] : k === 0) ? " open" : ""}><summary><b>${esc(i.t)}</b><small>${ntEsNueva(i) ? `<span class="nt-nueva">Nueva</span> ` : ""}<time datetime="${esc(i.f)}">${esc(ntFechaLarga(i.f))}</time>${NT.cat ? "" : `, ${esc(lcFirst(NT_CATS[i.cat][0]))}`}</small></summary><div class="tra-mas"><p>${esc(i.d)}</p>
      <p class="nt-ops">${ntLink(i.u, `Leer en ${i.fu}`)}${ntLink(`https://wa.me/?text=${encodeURIComponent(`${i.t}\n\n${i.d}\n\nFuente: ${i.fu}\n${i.u}`)}`, "Mandar por WhatsApp")}</p></div></details></li>`).join("")}</ul>` : `<p class="hint">No hay noticias de este tema por ahora.</p>`}
    <section class="nt-of" aria-labelledby="nt-of-t"><h3 id="nt-of-t">Dónde mirar lo oficial</h3><ul>${D.fuentes.map(x => `<li>${ntLink(x.u, x.n)}${x.d ? `<small>${esc(x.d)}</small>` : ""}</li>`).join("")}</ul></section>
    <p class="hint tra-aviso">Es un resumen de medios y organismos públicos, actualizado al ${esc(ntFechaLarga(D.act))}. Ante cualquier duda, abrí la fuente.</p>`;
}
function ntPintar(){ const P = $("nt-panel"); if (P) P.innerHTML = htmlNoticias(); ntMenu(); }
function ntMenu(){
  const b = $("btn-noticias"); if (!b) return;
  const n = ntNuevas(), s = b.querySelector(".nt-badge");
  if (s) s.remove();
  if (n) b.querySelector("b").insertAdjacentHTML("beforeend", ` <span class="nt-badge">${n} ${n === 1 ? "nueva" : "nuevas"}</span>`);
}
function prepararNoticias(){
  if (!$("noticias")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="noticias" aria-labelledby="noticias-t"><div class="lib-in">
    <div class="lib-head"><h2 id="noticias-t">Noticias para docentes</h2><button type="button" class="linkbtn" data-cerrar="noticias">Cerrar</button></div>
    <div class="cp-panel" id="nt-panel"></div></div></dialog>`);
  const ref = $("btn-tramites") || $("btn-legajo");
  if (ref && !$("btn-noticias")) ref.insertAdjacentHTML("afterend", `<button type="button" role="menuitem" id="btn-noticias"><b>Noticias para docentes</b><small>Paritarias, fechas de cobro y calendario escolar</small></button>`);
  const D = $("noticias");
  if (D && !D.dataset.ok){
    D.dataset.ok = "1";
    const cer = D.querySelector("[data-cerrar]"); if (cer) cer.addEventListener("click", () => cerrarDialogo("noticias"));
    D.addEventListener("click", e => {
      const s = e.target.closest(".nt-i>summary"); if (s){ NT.ab[s.parentNode.dataset.ntu] = !s.parentNode.open; return; }
      const c = e.target.closest("[data-ntcat]"); if (!c) return;
      NT.cat = c.dataset.ntcat; ntPintar();
      const n = D.querySelector(`[data-ntcat="${NT.cat}"]`); if (n) n.focus();
    });
  }
  const b = $("btn-noticias"); if (b && !b.dataset.ok){ b.dataset.ok = "1"; b.addEventListener("click", () => abrirNoticias()); }
  ntMenu();
}
function abrirNoticias(cat, u){
  prepararNoticias();
  if (typeof cat === "string" && (cat === "" || NT_CATS[cat])) NT.cat = cat;
  NT.antes = ntVista(); NT.ab = {}; if (u){ NT.cat = ""; ntDatos().items.forEach(i => { NT.ab[i.u] = i.u === u; }); }
  ntPintar(); abrirDialogo("noticias");
  if (u) setTimeout(() => { const d = [...document.querySelectorAll("#nt-panel .nt-i")].find(x => x.dataset.ntu === u); if (d){ d.scrollIntoView({block:"center"}); d.querySelector("summary").focus({preventScroll:true}); } }, 60);
  try { const p = leerPref().noticias || {}; const ult = ntDatos().items.reduce((m, i) => i.f > m ? i.f : m, ""); setTimeout(() => { prefSet("noticias", Object.assign({}, p, {vista:ult})); ntMenu(); }, 1500); } catch (e) { logSilencioso(e); }
  ntActualizar();
}
function htmlNtPanelV114(){
  const top = ntDatos().items.slice().sort((a, b) => b.f.localeCompare(a.f)).slice(0, 3), v = ntVista();
  return `<section class="pn-card nt-card" aria-labelledby="nt-card-t"><h3 id="nt-card-t">Noticias para docentes</h3>
    <ul class="nt-tit">${top.map(i => `<li><button type="button" class="tra-fila" data-ntabrir="${esc(i.u)}"><b>${esc(i.t)}</b><small>${v && i.f > v ? `<span class="nt-nueva">Nueva</span> ` : ""}${esc(ntFechaLarga(i.f))}</small></button></li>`).join("")}</ul>
    <button type="button" class="btn btn-sm" data-ntabrir>Ver todas las noticias</button></section>`;
}
function ntPanel(){
  try {
    const P = $("panel"); if (!P) return;
    const viejo = P.querySelector(".nt-card"); if (viejo) viejo.remove();
    const g = P.querySelector(".pn-grid"); if (!g) return;
    g.insertAdjacentHTML("afterbegin", htmlNtPanel());
  } catch (e) { logSilencioso(e); }
}
function renderPanel(){ renderPanelV110(); ntPanel(); }
try {
  LP_ICS.diario = '<path d="M4.5 5h11v14H6a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M15.5 9h4v8.5a1.5 1.5 0 0 1-3 0V9"/><path d="M7.5 8.5h5M7.5 12h5M7.5 15.5h3"/>';
  LP_IC_ID["btn-noticias"] = "diario"; LP_GR.carrera.push("btn-noticias"); LP_GR_ID["btn-noticias"] = "carrera";
} catch (e) { logSilencioso(e); }
try { prepararNoticias(); } catch (e) { logSilencioso(e); }
try {
  CT_RUTAS.push({id:"noticias", t:"Noticias para docentes", d:"Paritarias, aumentos, aguinaldo, fechas de cobro y calendario escolar.", a:() => abrirNoticias(), p:[[/\bnoticias?\b|paritaria\w*|aumento (salarial|de sueldo)|\baguinaldo\b|cuando (cobr|pag)\w*|fecha de (cobro|pago)|cronograma de pago\w*|\bbono\b|acuerdo (salarial|gremial)|novedades (docentes|salariales)/, 7]]});
} catch (e) { logSilencioso(e); }
function init124(){
  try {
    prepararNoticias(); ntPanel();
    document.addEventListener("click", e => { const t = e.target; const a = t instanceof Element && t.closest("[data-ntabrir]"); if (a) abrirNoticias("", a.dataset.ntabrir); });
    setTimeout(ntActualizar, 5000);
  } catch (e) { registrarError("init124", e, "aviso"); }
}

/* ============================================================
   Versión 112: documentos más completos y prolijos
   - Pregunta guía: sale de la pregunta del disparador del inicio, para que el documento cuente
     una sola historia (antes podía ser la de la imagen y no coincidir con la clase).
   - Criterios: si un objetivo no tenía criterio que lo evalúe, se agrega uno derivado del objetivo
     («Identificar…» → «Identifica…»). El cuadro de coherencia deja de decir «A definir» con lo sugerido
     y muestra los textos completos.
   - Ficha de trabajo de Física: problemas concretos del tema con números enteros (g = 10 m/s²),
     en lugar de «la situación problemática que te propone tu docente».
   - Instrumentos: la rúbrica suma puntos por nivel y trae la tabla «Del puntaje a la nota»;
     nuevo instrumento «Registro de observación»; la lista de cotejo viene marcada de entrada.
   - Word: pie con el título, el tema y el curso a la izquierda y «Página X de Y» a la derecha;
     rótulos en negrita («Intención docente:», «Inicio (15 min):», «Recursos:»…); firmas al final
     (docente y Vº Bº de Dirección o Coordinación), que se pueden quitar en «Formato del documento».
   - Arreglos: duración «80 min», columna «Semana» del cronograma anual y el reajuste de la anual
     ya no nombra el tema de una clase.
   ============================================================ */
try { BLOOM_V[1][1] += " comunicar exponer expresar"; } catch (e) {}
try { if (!INST_DEF.includes("cotejo")) INST_DEF.splice(1, 0, "cotejo"); } catch (e) {}

/* «Etiqueta: texto» o «Etiqueta:» sola en una línea de un bloque del documento */
function etiquetaDoc(l){
  const m = String(l).match(/^([A-ZÁÉÍÓÚÑ][^:.;!?«»"“”()]{1,40}(?:\([^)]{1,20}\))?):(?:\s+(.+))?$/);
  if (!m || m[1].trim().split(/\s+/).length > 4) return null;
  return [m[1].trim(), (m[2] || "").trim()];
}

/* Verbo del objetivo (infinitivo) → criterio en tercera persona */
const CONJ_IRREG = {medir:"mide", construir:"construye", distinguir:"distingue", producir:"produce", resolver:"resuelve", reconocer:"reconoce", describir:"describe", seguir:"sigue", elegir:"elige", concluir:"concluye", traducir:"traduce", proponer:"propone", componer:"compone", exponer:"expone", obtener:"obtiene", sostener:"sostiene", deducir:"deduce", inferir:"infiere", interpretar:"interpreta"};
function criterioDeObjetivo(o){
  const t = sinPunto(String(o).trim()), m = t.match(/^(\S+?)(r)(se)?(\s.*)$/i);
  if (!m) return "";
  const inf = (m[1] + m[2]).toLowerCase(), fin = m[1].slice(-1).toLowerCase();
  let v = CONJ_IRREG[norm(inf)] || (fin === "a" ? m[1] : (fin === "e" || fin === "i") ? m[1].slice(0, -1) + "e" : "");
  if (!v) return "";
  return cap(v) + m[4] + ".";
}
function objetivoCubierto(o, crit, temaR){
  const r = raicesCoh(o.split(" ").slice(1).join(" ")).filter(k => !temaR.includes(k));
  const vr = norm(o).split(" ")[0].slice(0, 5);
  return crit.some(c => r.filter(k => norm(c).includes(k)).length >= 1 || norm(c).split(" ")[0].slice(0, 5) === vr);
}

/* Problemas de Física con números enteros, por tema (se usan en la ficha de trabajo) */
const FIS_PROB = [
  {k:/caida libre|tiro vertical|lanzamiento vertical/, p:["Desde un puente se deja caer una piedra que tarda 3 s en llegar al agua. Usá g = 10 m/s². ¿Con qué velocidad llega? ¿Qué altura tiene el puente?", "Se lanza una pelota hacia arriba a 20 m/s. Usá g = 10 m/s². ¿Cuánto tarda en llegar al punto más alto? ¿Qué altura alcanza?"]},
  {k:/mruv|uniformemente (acelerado|variado)|aceleracion/, p:["Un auto parte del reposo y en 8 s alcanza una velocidad de 24 m/s. ¿Cuál es su aceleración? ¿Qué distancia recorrió en ese tiempo?", "Una moto que va a 20 m/s frena de manera uniforme y se detiene en 5 s. ¿Cuál es su aceleración? ¿Qué distancia recorre hasta detenerse?"]},
  {k:/rozamiento|friccion/, p:["Se arrastra una caja de 30 kg con una fuerza de 150 N y la fuerza de rozamiento es de 90 N. ¿Cuál es la fuerza neta? ¿Qué aceleración adquiere la caja?", "Un mueble se arrastra a velocidad constante haciendo una fuerza de 120 N. ¿Cuánto vale la fuerza de rozamiento? Explicá por qué."]},
  {k:/cantidad de movimiento|impulso|choque|colision/, p:["Un carrito de 2 kg que va a 6 m/s choca con otro de 2 kg que está quieto y quedan unidos. ¿Con qué velocidad se mueven juntos?", "Una pelota de 1 kg llega a una pared a 8 m/s y rebota a 8 m/s en sentido contrario. ¿Cuánto cambió su cantidad de movimiento?"]},
  {k:/arquimedes|empuje|flota/, p:["Un objeto de 2 dm³ se sumerge por completo en agua (densidad 1000 kg/m³). Usá g = 10 m/s². ¿Cuánto vale el empuje?", "Un bloque pesa 50 N fuera del agua y 30 N sumergido. ¿Cuánto vale el empuje? ¿Qué volumen tiene, en dm³? Usá g = 10 m/s² y densidad del agua 1000 kg/m³."]},
  {k:/presion|hidrostatica|pascal/, p:["Una caja de 40 kg apoyada en el piso ocupa una superficie de 2 m². Usá g = 10 m/s². ¿Qué presión ejerce sobre el piso?", "¿Qué presión ejerce el agua sobre un buzo a 3 m de profundidad? Densidad del agua: 1000 kg/m³; g = 10 m/s²."]},
  {k:/densidad/, p:["Un bloque de 600 g ocupa 200 cm³. ¿Cuál es su densidad? ¿Flota en el agua (densidad 1 g/cm³)? ¿Por qué?", "Una botella tiene 2 L de agua. ¿Qué masa de agua contiene si su densidad es 1 kg/L? ¿Y si fuera aceite, de densidad 900 g/L?"]},
  {k:/potencia electrica|consumo|kwh|energia electrica/, p:["Una pava eléctrica de 2000 W se usa 6 minutos por día. ¿Cuánta energía consume en 30 días, en kWh?", "Una plancha funciona a 220 V y por ella circula una corriente de 5 A. ¿Qué potencia tiene?"]},
  {k:/electric|ohm|circuito|corriente|resistencia|tension|voltaje/, p:["Una lámpara de 4 Ω se conecta a una batería de 12 V. ¿Qué corriente circula?", "Dos resistencias de 6 Ω y 4 Ω se conectan en serie a 20 V. ¿Cuál es la resistencia total? ¿Qué corriente circula?"]},
  {k:/magnet|iman|brujula|induccion|transformador/, p:["Acercá una brújula a un cable por el que circula corriente (o mirá la simulación). Describí qué le pasa a la aguja y explicá por qué.", "Un transformador tiene 200 vueltas en la bobina de entrada y 50 en la de salida. Si entran 220 V, ¿qué tensión sale?"]},
  {k:/potencia/, p:["Un motor eleva una carga de 50 kg a 12 m de altura en 20 s. Usá g = 10 m/s². ¿Qué trabajo realiza? ¿Qué potencia desarrolla?", "Una estudiante de 60 kg sube una escalera de 3 m de altura en 6 s. Usá g = 10 m/s². ¿Qué potencia desarrolla?"]},
  {k:/energia|trabajo mecanico|cinetica|potencial|conservacion/, p:["Se suelta un carrito de 4 kg desde 5 m de altura por una rampa sin rozamiento. Usá g = 10 m/s². ¿Cuánta energía potencial tiene arriba? ¿Con qué velocidad llega abajo?", "Se empuja una caja con una fuerza de 50 N a lo largo de 8 m, en la dirección del movimiento. ¿Qué trabajo se realiza? Si la caja tiene 8 kg y partió del reposo, ¿con qué velocidad termina, sin rozamiento?"]},
  {k:/calor|temperatura|termic|calorimetr|dilatacion/, p:["¿Cuánto calor hay que darle a 500 g de agua para calentarla de 20 °C a 80 °C? Calor específico del agua: 1 cal/(g·°C).", "Pasá a kelvin: 25 °C y 100 °C. ¿Cuántos kelvin aumenta la temperatura entre una y otra?"]},
  {k:/gases|gas ideal|boyle|charles/, p:["Un gas ocupa 2 L a 300 K. Si se calienta a presión constante hasta 450 K, ¿qué volumen ocupa?", "Un gas a temperatura constante ocupa 6 L a 2 atm. ¿Qué volumen ocupa a 3 atm?"]},
  {k:/onda|sonido|acustica|frecuencia|vibracion/, p:["Una onda en una cuerda tiene una longitud de onda de 2 m y una frecuencia de 5 Hz. ¿Con qué velocidad se propaga?", "Ves un relámpago y escuchás el trueno 3 s después. Si el sonido viaja a 340 m/s, ¿a qué distancia cayó el rayo?"]},
  {k:/luz|optica|reflexion|refraccion|espejo|lente/, p:["Un rayo de luz llega a un espejo plano formando 35° con la normal. ¿Qué ángulo forma el rayo reflejado con la normal? Dibujá la situación.", "Estás parado a 2 m de un espejo plano. ¿A qué distancia de vos se forma tu imagen? Si te acercás 1 m al espejo, ¿a qué distancia queda?"]},
  {k:/palanca|polea|maquinas? simples?/, p:["Con una palanca, una fuerza de 100 N aplicada a 2 m del punto de apoyo equilibra una carga ubicada a 50 cm del apoyo. ¿Cuánto pesa la carga?", "Con una polea móvil se levanta una carga de 600 N. ¿Qué fuerza hay que hacer, sin contar el rozamiento ni el peso de la polea?"]},
  {k:/astronom|universo|sistema solar|planeta|gravitacion|luna|\bsol\b/, p:["La luz del Sol tarda unos 500 s en llegar a la Tierra y viaja a 300 000 km/s. ¿A qué distancia está el Sol?", "En la Luna la gravedad es unas seis veces menor que en la Tierra. ¿Cuánto pesaría allá una persona que en la Tierra pesa 600 N?"]},
  {k:/newton|dinamica|fuerza|inercia|accion y reaccion|peso/, p:["Empujan un carrito de supermercado de 20 kg con una fuerza neta de 60 N. ¿Qué aceleración adquiere?", "Un auto de 1200 kg frena con una aceleración de 5 m/s². ¿Qué fuerza neta actúa sobre el auto? ¿Quién la ejerce?"]},
  {k:/cinematica|movimiento|\bmru\b|velocidad|rapidez|trayectoria|desplazamiento/, p:["Un colectivo interurbano recorre 36 km en 30 minutos. ¿Cuál es su velocidad media en km/h? ¿Y en m/s?", "Una ciclista avanza con velocidad constante de 5 m/s. ¿Qué distancia recorre en 2 minutos? ¿Cuánto tarda en recorrer 1500 m?"]},
  {k:/medicion|medida|unidades|magnitud|error/, p:["Pasá 72 km/h a m/s y 15 m/s a km/h. Mostrá cómo lo hiciste.", "Medí tres veces el largo de tu banco con una regla y calculá el promedio. ¿Por qué no dan siempre igual? ¿Cómo informarías el resultado?"]}
];
const PROB_PREF = "Resolvé (datos, incógnita, planteo y resultado con unidades):";
function problemasFisica(tema, contenidos){
  const t = norm(`${tema || ""} ${contenidos || ""}`);
  const e = FIS_PROB.find(x => x.k.test(norm(tema || ""))) || FIS_PROB.find(x => x.k.test(t));
  return e ? e.p : [];
}

function sugerenciasV112V144(ctx){
  const o = sugerenciasV111(ctx);
  if (!o) return o;
  try {
    const modo = state.modo;
    /* Pregunta guía = la del disparador del inicio */
    const fuente = modo === "secuencia" ? o.sc1_a : modo === "proyecto" ? o.etapa1 : o.inicio;
    const disp = String(fuente || "").match(/«\s*(¿[^»?]{8,170}\?)\s*»/);
    if (disp && modo !== "anual") o.pregunta_g = disp[1].trim();
    /* Un criterio para cada objetivo que no tenía */
    if (o.objetivos && o.criterios){
      const objs = lineasCoh(o.objetivos), crit = lineasCoh(o.criterios);
      const temaR = raicesCoh(`${ctx.tema || ""} ${val("nombre")} ${nombreMateria(ctx.materia)}`);
      const nuevos = objs.filter(x => !objetivoCubierto(x, crit, temaR)).map(criterioDeObjetivo).filter(Boolean).filter(c => !crit.some(k => norm(k) === norm(c)));
      if (nuevos.length) o.criterios = toList([...crit.map(c => /[.?!]$/.test(c) ? c : c + "."), ...nuevos].slice(0, 8));
    }
    /* Proyecto: que las fases trabajen todos los objetivos sugeridos */
    if (modo === "proyecto" && o.objetivos){
      const tt = ctx.tema ? temaArt(ctx.tema) : "el tema", fases = [1, 2, 3, 4, 5, 6].map(n => norm(o["etapa" + n] || "")).join(" ");
      const objs = norm(o.objetivos);
      if (/\bresolver\b/.test(objs) && o.etapa4 && !/problemat/.test(fases)) o.etapa4 += `\n- Resolución de situaciones problemáticas sobre ${tt} que el producto necesita, con datos, cálculos y unidades.`;
      if (/\bexplicar\b/.test(objs) && o.etapa6 && !/explic/.test(norm(o.etapa6))) o.etapa6 += "\n- Cada equipo explica ante la audiencia el fenómeno con el vocabulario específico y responde preguntas.";
    }
    /* La anual no tiene el tema de una clase */
    if (modo === "anual" && o.reajuste && ctx.tema){ const t = temaArt(ctx.tema); o.reajuste = o.reajuste.split(`sobre ${t}`).join("sobre los saberes de la unidad"); }
    /* Ficha: la situación del inicio puede ser un video o una imagen */
    if (o.ficha) o.ficha = o.ficha.replace("Observá la imagen que muestra tu docente y respondé:", "Pensá en la situación que se presentó al comienzo de la clase y respondé:");
    /* Física: problemas concretos en la ficha */
    if (o.ficha && /fisic/.test(norm(ctx.materia || "")) && o.ficha.includes(FICHA_PRACTICA.cn)){
      const P = problemasFisica(ctx.tema, val("contenidos"));
      if (P.length) o.ficha = o.ficha.replace(FICHA_PRACTICA.cn, P.map(p => `${PROB_PREF} ${p}`).join("\n"));
    }
  } catch (e) { registrarError("sug112", e, "aviso"); }
  return o;
}

/* Firmas al final de las planificaciones (se pueden quitar en «Formato del documento») */
function firmasDocOn(modo){ try { return ((leerPref().docFirmas || {})[modo || state.modo]) !== false; } catch (e) { return true; } }
function modelo(opts){
  const M = modeloV111(opts);
  try {
    if (!M.firmas && !(opts && opts.crudo) && ["clase", "secuencia", "proyecto", "anual"].includes(state.modo) && firmasDocOn())
      M.firmas = [[val("docente") || "", "Docente"], ["", "Vº Bº Dirección o Coordinación"]];
  } catch (e) { registrarError("firmas112", e, "aviso"); }
  return M;
}
function renderFormato(){
  renderFormatoV111();
  try {
    const box = $("fmt-list"); if (!box || box.querySelector("[data-fmtfirmas]")) return;
    box.insertAdjacentHTML("beforeend", `<div class="fmt-row fmt-firmas"><label><input type="checkbox" data-fmtfirmas${firmasDocOn() ? " checked" : ""}> Firmas al final (docente y Vº Bº de Dirección o Coordinación)</label></div>`);
  } catch (e) { logSilencioso(e); }
}

/* Instrumentos: puntaje de la rúbrica, tabla de conversión y registro de observación */
function notaDePuntaje(p, n){ return Math.max(1, Math.min(10, Math.round(1 + 9 * (p - n) / (3 * n)))); }
function tablaPuntajeNota(n){
  const por = {};
  for (let p = n; p <= 4 * n; p++){ const k = notaDePuntaje(p, n); (por[k] = por[k] || []).push(p); }
  return Object.keys(por).map(Number).sort((a, b) => b - a).map(k => { const ps = por[k]; return [ps.length > 1 ? `${ps[0]} a ${ps[ps.length - 1]}` : String(ps[0]), String(k)]; });
}
function modeloInstrumentosV112(){
  const M = modeloInstrumentosV111();
  try {
    const i = M.secs.findIndex(s => s.h === "Rúbrica" && s.table);
    if (i > -1){
      const T = M.secs[i].table, nombres = ["Destacado", "Logrado", "En proceso", "Inicial"];
      if (T.head.length === 5 && nombres.every((x, k) => norm(T.head[k + 1]) === norm(x)) && T.rows.length){
        T.head = ["Criterio", "Destacado (4)", "Logrado (3)", "En proceso (2)", "Inicial (1)"];
        const n = T.rows.length;
        M.secs.splice(i + 1, 0, {h:"Del puntaje a la nota", lead:`Cada criterio suma de 1 a 4 puntos: con ${n} criterios, el puntaje va de ${n} a ${4 * n}. Tabla orientativa; ajustala al acuerdo institucional de calificación.`, tableOnly:true,
          table:{head:["Puntaje", "Nota"], w:[2600, 2600], rows:tablaPuntajeNota(n)}});
      }
    }
    if (listaCSV("instsel", INST_DEF).includes("obs")){
      const j = M.secs.findIndex(s => s.h === "Ticket de salida"), crit = lineasCoh(val("criterios")).length;
      const sec = {h:"Registro de observación", lead:"Fecha: ____________   Actividad: ________________________________", tableOnly:true,
        table:{head:["Estudiante", "Qué hizo o dijo", crit ? "Criterio con el que se relaciona" : "Aspecto observado", "Próximo paso"], w:[2100, 3170, 2000, 1800], rows:Array.from({length:12}, () => ["", "", "", ""])}};
      if (j > -1) M.secs.splice(j, 0, sec); else M.secs.push(sec);
      const k = M.secs.findIndex(s => s.h === "Instrumentos" && s.falta); if (k > -1) M.secs.splice(k, 1);
    }
  } catch (e) { registrarError("inst112", e, "aviso"); }
  return M;
}

/* Ficha: más renglones para los problemas; en la secuencia de Física, problemas en la clase de integración */
function modeloFichaV112(){
  const M = modeloFichaV111();
  try {
    if (state.modo === "secuencia" && /fisic/.test(norm(val("materia") || ""))){
      const P = problemasFisica(val("tema"), val("contenidos")), cl = M.secs.filter(s => /^Clase \d/.test(s.h) && s.sub);
      const dest = cl.find(s => /integra|cuantitativ|problema|aplicac/.test(norm(s.h))) || cl[Math.max(0, cl.length - 2)];
      if (P.length && dest && !dest.sub.some(x => x.h.includes(PROB_PREF))){
        let at = dest.sub.findIndex(x => /ticket de salida/i.test(x.h)); if (at < 0) at = dest.sub.length;
        dest.sub.splice(at, 0, ...P.map(p => ({h:`${PROB_PREF} ${p}`, lineas:7})));
        dest.sub.forEach((x, k) => { x.h = `${k + 1}. ` + x.h.replace(/^\d+\.\s+/, ""); });
      }
    }
    M.secs.forEach(s => (s.sub || []).forEach(x => { if (/Resolv[eé]/.test(x.h) && x.lineas) x.lineas = Math.max(x.lineas, 7); }));
  } catch (e) { registrarError("ficha112", e, "aviso"); }
  return M;
}

function init125(){
  try {
    document.addEventListener("change", e => {
      const t = e.target; if (!(t instanceof Element) || !t.matches("[data-fmtfirmas]")) return;
      const p = leerPref().docFirmas || {}; p[state.modo] = t.checked; prefSet("docFirmas", Object.assign({}, p));
      try { renderDoc(); } catch (er) { logSilencioso(er); }
    });
  } catch (e) { registrarError("init125", e, "aviso"); }
}

