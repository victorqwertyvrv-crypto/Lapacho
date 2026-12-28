/* ============================================================
   Devolución didáctica: evalúa cada producción (planificación, ficha o instrumentos)
   con criterios de didáctica, y arma el prompt para corregirla
   ============================================================ */
const raiz5 = w => norm(w).slice(0, 5);
const VERBOS_OBS = new Set("identificar explicar resolver comparar calcular describir clasificar argumentar diseñar interpretar representar aplicar analizar relacionar elaborar formular justificar predecir anticipar medir construir comunicar reconocer distinguir producir planificar evaluar organizar registrar graficar modelizar demostrar fundamentar caracterizar diferenciar seleccionar leer escribir narrar debatir investigar experimentar realizar usar utilizar plantear contrastar sintetizar ordenar ubicar localizar operar estimar verificar validar conjeturar transformar traducir redactar exponer interpretar resumir indagar observar proponer defender opinar analizar inferir deducir crear componer dibujar recrear participar".split(" ").map(raiz5));
const RX_VAGO = /^(conoc|conozc|saber|sepan|sabe|entend|entiend|comprend|aprend|internaliz|apropi|incorpor|adquir|asimil|familiariz)/;
const RX_DOC = /^(promov|promuev|favorec|propici|gener|ofrec|ofrezc|brind|propon|posibilit|facilit|acompa|garantiz|estimul|foment|orient|habilit|present|organiz|disen|diseñ|plante)/;
const esVago = o => RX_VAGO.test(primerVerbo(o)), esDoc = o => RX_DOC.test(primerVerbo(o));
function primerVerbo(l){
  const s = norm(l).replace(/^[-•*\d.)\s]+/, "").replace(/^(que\s+(los|las|el|la)\s+(estudiantes|alumnos|alumnas|chicos)\s+(logren\s+|puedan\s+)?|lograr que (los )?estudiantes\s+|se espera que (los )?estudiantes\s+(logren\s+)?)/, "");
  return (s.match(/^[a-zñ]+/) || [""])[0];
}
const RX_PREVIAS = /ideas previas|saberes previos|conocimientos previos|qu[eé] saben|qu[eé] sab[eé]s|diagn[oó]stic|lluvia de ideas|veo, pienso|qu[eé] recordamos|recuperaci[oó]n/i;
const RX_CONFLICTO = /anticip|predic|hip[oó]tesis|qu[eé] creen que|qu[eé] cre[eé]s que|conflicto|contrast|situaci[oó]n problem|desaf[ií]o|¿por qu[eé]|problematiz/i;
const RX_ACTIVO = /equipo|carpeta|anot|escrib|anticip|compart|defiende|discut|cuadro|esquema|gu[ií]a|problemas|informe|evaluaci[oó]n|preguntas escritas|individual|recorrido por el libreto|lectura (individual|compartida)|los estudiantes|en grupos|en parejas|en pequeños grupos|resuelven|realizan|elaboran|comparan|debaten|investigan|registran|construyen|experimentan|exponen|dibujan|miden|escriben|arman|cada grupo|cada estudiante|cada pareja|resoluci[oó]n|actividad del libreto|experiencia|simulaci[oó]n|mapa conceptual|puesta en com[uú]n|ticket|lectura en grupos|lectura en parejas|rutina/i;
const RX_PASIVO = /el docente explica|explicaci[oó]n del docente|exposici[oó]n del docente|clase expositiva|dicta |dictado|copian del pizarr[oó]n|toman nota de lo que|el profesor explica/i;
const RX_HACEN = /an[aá]li[sz]|exploraci|circuito|jueg|programaci|elabora|identifica|localiza|representa|pr[aá]ctica guiada|di[aá]logo|planteo|selecci[oó]n|observaci[oó]n de|le(en|er|ctura)|debat|producci[oó]n|b[uú]squeda|resolver|resuelv|entre todos|compar|practican|juegan|completan|revisi[oó]n|repaso|prueba|boceto|plan de trabajo|presentaci[oó]n del producto|metaaprend|cooperativ|saberes previos|recuperaci[oó]n|productos intermedios|se corrigen|conversa|se retoman|contrast|hip[oó]tesis|se pregunta/i;
const RX_CIERRE = /qu[eé] sabemos ahora|vuelta al afiche|informe|s[ií]ntesis|sintetiz|puesta en com[uú]n|ticket|reflex|metacogn|qu[eé] aprend|autoevalu|conclusi|repaso|antes pensaba|para la salida|con lo aprendido|lo que aprendi|bit[aá]cora/i;
const RX_PEDAG = /\b(estudiantes?|alumn[oa]s?|enseñ|aprendizaje|clases\b|did[aá]ctic|docentes?|secuencia did)/i;
const RX_CTS = /tecnolog|sociedad|social|hist[oó]ri|construcci[oó]n humana|cient[ií]fic|siglo|cts/i;
/* Lo que no es una actividad: fórmulas, qué significa cada letra, resultados y preguntas para el docente */
const RX_NOACT = /^[-•*\s]*(\$|Donde\b.*\bes\b|F[oó]rmulas?\b.*:\s*$|Resultado para controlar|Preguntas para)/i;
/* Verbos en voseo dentro de la consigna: «Antes de irte, respondé…», «Inventá…» */
const RX_VOSEO = /(^|[\s«(:,;])(?!qu[eé]\b)[a-zñ]{2,}(á|é|í)(l[oae]s?|me|nos)?(?=[\s,.:;»]|$)/i;
const DV_CIENCIAS = new Set(["fisica", "quimica", "biologia"]);
const dvVarias = (L, uno, mas) => `${L.length === 1 ? uno : mas} ${listaNatural(L.map(String))}`;
/* «Comprender textos» sí se puede evaluar en Inglés y en Lengua: es una de sus prácticas */
const dvLee = t => /^(ingles|lengua)$/.test(val("materia")) && /comprende[rn]?\b.*\b(textos?|mensajes?|audios?|relatos?|cuentos?|di[aá]logos?)/i.test(t);
const NIVEL_CONS = {
  bajo:"identific complet mencion nombr subray marc uni une unan copi lee lean ubic enumer defin señal".split(" "),
  medio:"explic compar resolv resuel calcul clasific describ relacion interpret grafic aplic orden represent analiz medi mide midan complet".split(" "),
  alto:"justific argument diseñ disen propon elabor evalu predec anticip investig cre opin fundament imagin escrib plante debat conclu"
    .split(" ")
};
function nivelConsigna(c){
  const w = norm(lbSinMarca(c)).replace(/^[¿¡"«(]+/, "").split(/\s+/)[0] || "";
  if (NIVEL_CONS.alto.some(v => w.startsWith(v))) return 3;
  if (NIVEL_CONS.medio.some(v => w.startsWith(v))) return 2;
  if (NIVEL_CONS.bajo.some(v => w.startsWith(v))) return 1;
  return /^¿/.test(c.trim()) ? 2 : 0;
}
function clasesSec(){
  const N = +val("nclases") || 5;
  return Array.from({length:N}, (_, i) => ({n:i + 1, t:val(`sc${i + 1}_t`), a:val(`sc${i + 1}_a`), e:val(`sc${i + 1}_e`)}));
}
function actividadesTexto(){
  const m = state.modo;
  if (m === "secuencia") return clasesSec().map(c => c.t + "\n" + c.a).join("\n");
  if (m === "proyecto") return [...ETAPAS.map(e => val(e.id)), val("semanal"), val("organizacion")].join("\n");
  if (m === "anual") return Array.from({length:8}, (_, i) => val(`an${i + 1}_t`) + " " + val(`an${i + 1}_s`)).join("\n");
  return [val("inicio"), val("desarrollo"), val("cierre")].join("\n");
}
function lineasAct(txt){
  const out = []; let enPreg = false;
  txt.split("\n").forEach(l0 => { const l = l0.trim(); if (!l) return; const n = norm(l).replace(/^[-•*]\s+/, "");
    if (/^preguntas para/.test(n)){ enPreg = true; return; }
    if (/^(inicio|desarrollo|cierre)\b/.test(n)){ enPreg = false; return; }
    if (/^(intencion docente|recursos)\b/.test(n) || enPreg || RX_NOACT.test(l)) return;
    out.push(l); });
  return out;
}
function bloqueMomento(a, k){
  const L = String(a || "").split("\n"); let dentro = false; const out = [];
  L.forEach(l => { const t = l.trim(); if (/^(Inicio|Desarrollo|Cierre)(\s*\(\d+\s*min\))?\s*:/i.test(t)){ dentro = new RegExp("^" + k, "i").test(t); const r = t.replace(/^[^:]+:\s*/, ""); if (dentro && r) out.push(r); return; } if (/^(Preguntas|Recursos|Intención)/i.test(t)){ dentro = false; return; } if (dentro && t) out.push(t); });
  return out;
}

/* ---------- Evaluación ---------- */
function evaluarDidactica(ver){
  const vista = ver || vistaEfectiva(), m = state.modo, it = [];
  const add = (id, t, estado, msg, sug, campo, cita) => it.push({id, t, estado, msg, sug:sug || "", campo:campo || "", cita:cita || []});
  if (!val("materia")) return {vista, items:[], ok:0, total:0, vacio:true};
  if (vista === "ficha"){ evalFicha(add); return cerrarEval(vista, it); }
  if (vista === "inst"){ evalInstrumentos(add); return cerrarEval(vista, it); }
  if (vista !== "plan") return {vista, items:[], ok:0, total:0, vacio:true};
  const act = actividadesTexto(), objs = itemsLista(val("objetivos")), props = itemsLista(val("propositos"));
  const evalTxt = [val("criterios"), val("instrumentos"), val("sumativa"), val("formativa"), val("rubrica")].join("\n");
  /* objetivos */
  if (!objs.length) add("obj", "Objetivos de aprendizaje", "falta", "No hay objetivos.", "Escribí entre 3 y 5 objetivos que empiecen con un verbo que se pueda observar (explicar, resolver, comparar).", "objetivos");
  else {
    const vagos = objs.filter(o => esVago(o) && !dvLee(o)), docs = objs.filter(o => esDoc(o) && !/^(organiz|disen|diseñ|plante|present|propon)/.test(primerVerbo(o)));
    if (vagos.length || docs.length) add("obj", "Objetivos de aprendizaje", "mejorar",
      [vagos.length ? `${vagos.length} de ${objs.length} ${vagos.length === 1 ? "empieza" : "empiezan"} con verbos que no se pueden observar (${[...new Set(vagos.map(primerVerbo))].join(", ")})` : "", docs.length ? `${docs.length === 1 ? "uno está escrito" : docs.length + " están escritos"} como propósito del docente («${primerVerbo(docs[0])}…»)` : ""].filter(Boolean).join("; ") + ".",
      "Reemplazá esos verbos por acciones que se puedan ver y evaluar: explicar, resolver, comparar, justificar, representar. Lo que hace el docente va en «Propósitos».", "objetivos", [...new Set([...vagos, ...docs])]);
    else add("obj", "Objetivos de aprendizaje", "ok", `${objs.length} objetivos con verbos que se pueden observar.`);
  }
  if (m === "secuencia") add("objgen", "Objetivo general", val("objgen") ? "ok" : "falta", val("objgen") ? "Está el objetivo general." : "Falta el objetivo general.", "Escribí un objetivo general que diga qué van a comprender y para qué lo van a usar.", "objgen");
  /* propósitos */
  if (m !== "anual"){
    if (!props.length) add("prop", "Propósitos del docente", "falta", "No hay propósitos.", "Escribí qué te proponés como docente (promover, ofrecer, generar…).", "propositos");
    else {
      const alumno = props.filter(p => VERBOS_OBS.has(raiz5(primerVerbo(p))) && primerVerbo(p) !== "crear" && !esDoc(p));
      add("prop", "Propósitos del docente", alumno.length ? "mejorar" : "ok", alumno.length ? `${alumno.length} propósito${alumno.length > 1 ? "s están escritos" : " está escrito"} como objetivo del estudiante («${primerVerbo(alumno[0])}…»).` : "Los propósitos describen la intención del docente.", "Los propósitos dicen qué hace el docente: «Proponer…», «Ofrecer…», «Promover…».", "propositos", alumno);
    }
  }
  /* coherencia */
  if (objs.length && m !== "anual"){
    /* la misma cuenta que «Revisar la coherencia» */
    const H = cohHilos(), sinAct = H.filter(h => !h.act.length && !h.siAct).map(h => h.o);
    add("coh-act", "Coherencia entre objetivos y actividades", sinAct.length ? "mejorar" : "ok", sinAct.length ? `${sinAct.length === 1 ? "Un objetivo no tiene" : sinAct.length + " objetivos no tienen"} una actividad que lo trabaje.` : "Cada objetivo tiene actividades que lo trabajan.", "Sumá una actividad para cada objetivo o reformulá el objetivo según lo que realmente se hace en clase.", "objetivos", sinAct);
    const sinEv = H.filter(h => !h.ev.length && !h.siEv).map(h => h.o);
    add("coh-ev", "Coherencia entre objetivos y evaluación", !evalTxt.trim() ? "falta" : sinEv.length > objs.length / 2 ? "mejorar" : "ok", !evalTxt.trim() ? "No hay criterios ni instrumentos de evaluación." : sinEv.length > objs.length / 2 ? `Los criterios de evaluación no retoman ${sinEv.length} de los ${objs.length} objetivos.` : "Los criterios de evaluación retoman los objetivos.", "Escribí un criterio por cada objetivo, con lo que tiene que poder hacer el estudiante para mostrar que lo logró.", "criterios", []);
  }
  /* curricular */
  const napD = napDe(val("materia"), val("anio")), conNap = napD && napD.grupos.length;
  const sab = m === "anual" ? [] : (state.saberesSel || state.lastAuto || []);
  const faltas = [conNap && !val("nap") ? "los NAP" : "", m !== "anual" && !sab.length && (CURRICULUM[val("materia")] || {})[val("anio")] ? "los saberes del diseño" : "", m !== "anual" && !val("contenidos") ? "los contenidos" : ""].filter(Boolean);
  add("curr", "Alineación curricular (NAP, saberes y contenidos)", faltas.length ? (faltas.length > 1 ? "falta" : "mejorar") : "ok", faltas.length ? `Faltan ${listaNatural(faltas)}.` : "Tiene NAP, saberes del diseño de Tucumán y contenidos.", "Marcá los NAP y los saberes que corresponden al año y revisá que los contenidos los concreten.", faltas[0] === "los NAP" ? "nap" : faltas[0] === "los contenidos" ? "contenidos" : "saberes");
  /* ideas previas y conflicto */
  const aperturaTxt = m === "secuencia" ? val("sc1_a") : m === "proyecto" ? val("etapa1") + "\n" + val("etapa2") : m === "anual" ? val("diagnostica") : val("inicio");
  add("previas", "Ideas previas", RX_PREVIAS.test(aperturaTxt + "\n" + val("diagnostica")) ? "ok" : "mejorar", RX_PREVIAS.test(aperturaTxt + "\n" + val("diagnostica")) ? "Se relevan las ideas previas al comenzar." : "El comienzo no recupera las ideas previas del grupo.", "Empezá con una pregunta o una situación que haga aparecer lo que el grupo ya piensa, y registralo para volver al final.", m === "secuencia" ? "sc1_a" : m === "proyecto" ? "etapa2" : m === "anual" ? "diagnostica" : "inicio");
  const okConf = RX_CONFLICTO.test(act) || /espera(n|ban)? que pase|lo que esperaban|se compara con lo que|verdadero o falso|error(es)? (m[aá]s )?frecuente|depuraci|an[aá]lisis de casos|analizan (el|un) caso|debaten|problema t[eé]cnico/i.test(act) || (val("materia") === "matematica" && /estrategias? del? |estrategias? de l|error(es)? frecuente|resoluci[oó]n incorrecta|c[oó]mo saben/i.test(act));
  if (m !== "anual") add("conflicto", "Problematización y conflicto cognitivo", okConf ? "ok" : "mejorar", okConf ? "Hay momentos de anticipar, contrastar o resolver un problema." : "Las actividades no ponen a prueba lo que los estudiantes piensan.", "Proponé que anticipen un resultado antes de una experiencia o simulación, y que lo contrasten con lo que pasa.", m === "secuencia" ? "sc2_a" : m === "proyecto" ? "etapa1" : "desarrollo");
  /* protagonismo */
  if (m !== "anual"){
    /* Cada desarrollo por separado: un buen inicio no compensa una clase de pura explicación */
    const mirar = ids => { const L = lineasAct(ids.map(id => val(id)).join("\n")).filter(l => m === "clase" || /^[-•*]/.test(l)), pas = L.filter(l => RX_PASIVO.test(l)), qui = L.filter(l => !pas.includes(l) && !RX_ACTIVO.test(l) && !RX_HACEN.test(l)), act = L.length - pas.length - qui.length; return {ids, n:L.length, act, pas:pas.length, malas:[...pas, ...qui], mal:L.length > 0 && (act < L.length * 0.5 || pas.length > act / 3)}; };
    const G = (m === "secuencia" ? clasesSec().map(c => [`sc${c.n}_a`]) : m === "proyecto" ? [ETAPAS.map(e => e.id)] : [["desarrollo"]]).map(mirar), hay = G.reduce((a, g) => a + g.n, 0), hacen = G.reduce((a, g) => a + g.act, 0), F = G.filter(g => g.mal), g = F[0];
    const campoP = !g ? (m === "secuencia" ? "sc2_a" : m === "proyecto" ? "etapa4" : "desarrollo") : g.ids.reduce((a, id) => { const q = x => g.malas.filter(l => val(x).includes(l)).length; return q(id) > q(a) ? id : a; }, g.ids[0]);
    add("prota", "Protagonismo de los estudiantes", !hay ? "falta" : g ? "mejorar" : "ok", !hay ? "No hay actividades." : !g ? `En ${hacen} de ${hay} actividades los estudiantes hacen, discuten o producen algo.` : `${m === "secuencia" ? `En ${dvVarias(F.map(z => /\d+/.exec(z.ids[0])[0]), "la clase", "las clases")} hay poco para hacer: en la ${/\d+/.exec(g.ids[0])[0]}, ` : m === "clase" ? "En el desarrollo, " : "En las fases, "}los estudiantes hacen algo en ${g.act} de ${g.n} ${g.n === 1 ? "actividad" : "actividades"}${g.pas ? ` y ${g.pas === 1 ? "una se basa" : `${g.pas} se basan`} en la explicación del docente` : ""}.`, "Convertí las explicaciones en tareas: que resuelvan, comparen, midan o expliquen ellos, y el docente sistematiza después.", campoP, g ? g.malas.filter(l => val(campoP).includes(l)) : []);
  }
  /* cierre */
  if (m === "clase") add("cierre", "Cierre con síntesis y metacognición", RX_CIERRE.test(val("cierre")) ? "ok" : val("cierre") ? "mejorar" : "falta", RX_CIERRE.test(val("cierre")) ? "El cierre sintetiza lo trabajado." : "El cierre no tiene síntesis ni reflexión sobre lo aprendido.", "Cerrá con una puesta en común, un ticket de salida o la pregunta «¿qué aprendí hoy y qué me costó?».", "cierre");
  if (m === "secuencia"){
    const C = clasesSec(), sinC = C.filter(c => !RX_CIERRE.test(bloqueMomento(c.a, "Cierre").join(" ") || c.a));
    add("cierre", "Cierre de cada clase", sinC.length ? "mejorar" : "ok", sinC.length ? `${sinC.length === 1 ? "La clase" : "Las clases"} ${listaNatural(sinC.map(c => String(c.n)))} no ${sinC.length === 1 ? "tiene" : "tienen"} síntesis ni reflexión al cierre.` : "Todas las clases cierran con síntesis, ticket o reflexión.", "Sumá al cierre una puesta en común o un ticket de salida con la pregunta clave de la clase.", sinC.length ? `sc${sinC[0].n}_a` : "");
    const sinE = C.filter(c => !c.e);
    add("evid", "Evidencias de aprendizaje", sinE.length ? "mejorar" : "ok", sinE.length ? `Falta la evidencia en ${sinE.length === 1 ? "la clase" : "las clases"} ${listaNatural(sinE.map(c => String(c.n)))}.` : "Cada clase dice qué producción muestra lo aprendido.", "Indicá qué producto concreto deja cada clase (ticket, guía resuelta, informe, mapa).", sinE.length ? `sc${sinE[0].n}_e` : "");
  }
  /* tiempo */
  if (m === "clase" || m === "secuencia"){
    const min = minutos(val("tiempo")), rep = reparto(min);
    if (!min) add("tiempo", "Tiempo realista", "falta", "No está la duración de la clase.", "Indicá la duración (por ejemplo, 80 minutos) para repartir inicio, desarrollo y cierre.", "tiempo");
    else {
      const des = m === "clase" ? itemsLista(val("desarrollo")).filter(l => !RX_NOACT.test(l)).length : 0;
      const cargadas = m === "secuencia" ? clasesSec().filter(c => bloqueMomento(c.a, "Desarrollo").filter(l => !RX_NOACT.test(l)).length > Math.max(3, Math.round((rep ? rep.des : min * 0.6) / 10))) : [];
      const exceso = m === "clase" ? des > Math.max(3, Math.round((rep ? rep.des : min * 0.6) / 9)) : cargadas.length > 0;
      add("tiempo", "Tiempo realista", exceso ? "mejorar" : "ok", exceso ? (m === "clase" ? `El desarrollo tiene ${des} actividades para ${rep ? rep.des : "pocos"} minutos.` : `${cargadas.length === 1 ? "La clase" : "Las clases"} ${listaNatural(cargadas.map(c => String(c.n)))} ${cargadas.length === 1 ? "tiene" : "tienen"} más actividades de las que entran en ${rep ? rep.des : ""} minutos de desarrollo.`) : "La cantidad de actividades entra en el tiempo de la clase.", "Dejá las actividades centrales y pasá las demás a la clase siguiente o a la tarea.", m === "clase" ? "desarrollo" : cargadas.length ? `sc${cargadas[0].n}_a` : "");
    }
  }
  /* evaluación */
  const ev = [["diagnóstica", val("diagnostica")], ["formativa", val("formativa")], ["sumativa", m === "clase" ? "x" : val("sumativa")], ["criterios", itemsLista(val("criterios")).length >= 3 ? "x" : ""], ["instrumentos", val("instrumentos")]].filter(x => !x[1]).map(x => x[0]);
  const rubricaVacia = /r[uú]brica/i.test(val("instrumentos")) && !val("rubrica");
  add("eval", "Evaluación completa", ev.length > 1 ? "falta" : ev.length || rubricaVacia ? "mejorar" : "ok", ev.length ? `${ev.length > 1 ? "Faltan" : ev[0] === "criterios" || ev[0] === "instrumentos" ? "Faltan" : "Falta"} ${listaNatural(ev.map(k => k === "criterios" ? "al menos tres criterios" : k === "instrumentos" ? "los instrumentos" : `la evaluación ${k}`))}.` : rubricaVacia ? "Se nombra una rúbrica en los instrumentos, pero no está armada." : "Tiene evaluación diagnóstica, formativa y sumativa, con criterios e instrumentos.", ev.length ? "Completá lo que falta: cada instrumento tiene que servir para ver los criterios." : "Armá la rúbrica en «Instrumentos de evaluación» con los mismos criterios.", ev.length ? ({diagnóstica:"diagnostica", formativa:"formativa", sumativa:"sumativa", criterios:"criterios", instrumentos:"instrumentos"})[ev[0]] : "rubrica");
  /* diversidad */
  if (m !== "anual"){
    const ids = ["apoyo", "general", "avanzada", "adecuaciones"], llenos = ids.filter(id => val(id)), editados = ids.filter(id => state.edited[id]);
    add("div", "Atención a la diversidad", !llenos.length ? "falta" : editados.length ? "ok" : "mejorar", !llenos.length ? "No hay propuestas para la diversidad del grupo." : editados.length ? "Hay propuestas pensadas para el grupo." : "Están las sugerencias generales de Lapacho, sin adaptar a tu grupo.", "Adaptá el acompañamiento a tu curso: quiénes necesitan apoyo, quiénes tienen PPI y qué ajustes concretos vas a hacer.", "apoyo");
  }
  /* contexto */
  const lug = lugarInfo(val("lugar") || val("institucion")).lugar;
  const ctxOk = (lug && norm(act).includes(norm(lug).split(" ").pop())) || /cotidian|barrio|ciudad|provincia|tucum|zona|local|ruta|ingenio|r[ií]o |dique|zafra|campo/i.test(act);
  if (m !== "anual") add("ctx", "Contextualización", ctxOk ? "ok" : "mejorar", ctxOk ? "Las actividades se apoyan en situaciones cercanas a los estudiantes." : "Las actividades no se apoyan en situaciones del lugar ni de la vida cotidiana del grupo.", "Usá ejemplos del lugar: una situación del barrio, de la ruta o de la producción de la zona.", m === "secuencia" ? "sc1_a" : m === "proyecto" ? "pregunta" : "inicio");
  /* personalización */
  const centrales = (m === "secuencia" ? ["objetivos", "propositos", ...clasesSec().map(c => `sc${c.n}_a`)] : m === "proyecto" ? ["objetivos", "propositos", ...ETAPAS.map(e => e.id)] : m === "anual" ? ["propositos", "objetivos", "fundanual"] : ["objetivos", "propositos", "inicio", "desarrollo", "cierre"]).filter(id => val(id));
  const auto = centrales.filter(id => !state.edited[id]);
  add("pers", "Personalización", centrales.length && auto.length / centrales.length >= 0.8 ? "mejorar" : "ok", centrales.length && auto.length / centrales.length >= 0.8 ? "Casi todo el texto es el que sugirió Lapacho." : "La planificación tiene decisiones propias del docente.", "Revisá cada sección y ajustala a tu grupo, a tu escuela y a lo que ya trabajaron; cambiá las frases generales por situaciones concretas.", centrales[0] || "objetivos");
  add("biblio", "Bibliografía", val("bibliografia") ? "ok" : "falta", val("bibliografia") ? "Está la bibliografía." : "Falta la bibliografía.", "Citá el material que usás (autor, año, título y editorial) y el diseño curricular.", "bibliografia");
  /* criterios propios de la secuencia */
  if (m === "secuencia") evalSecuencia(add);
  if (m === "proyecto") evalProyecto(add);
  if (m === "anual") evalAnual(add);
  return cerrarEval(vista, it);
}
function evalSecuencia(add){
  const C = clasesSec(), N = C.length, cien = DV_CIENCIAS.has(val("materia"));
  const fe = val("fundepi");
  if (!fe) add("fepi", "Fundamentación epistemológica", "falta", "Falta la fundamentación epistemológica.", `Explicá el saber a enseñar desde la disciplina, ${cien ? "con enfoque CTS y mostrando la ciencia como construcción humana" : "cómo se construyó y para qué sirve"}.`, "fundepi");
  else {
    const ped = (fe.match(new RegExp(RX_PEDAG.source, "gi")) || []).length, cts = RX_CTS.test(fe);
    add("fepi", "Fundamentación epistemológica", ped || (cien && !cts) ? "mejorar" : "ok", ped ? `Mezcla el saber con la pedagogía (${ped} menciones a estudiantes, clases o enseñanza).` : cien && !cts ? "No muestra la relación entre ciencia, tecnología y sociedad ni la historia del conocimiento." : cien ? "Habla solo del saber, con enfoque CTS." : "Habla solo del saber que se enseña.", ped ? "Dejá solo el saber disciplinar; lo de cómo se enseña va en la fundamentación didáctica." : "Sumá cómo se construyó este conocimiento y dónde aparece en la tecnología y la sociedad.", "fundepi", ped ? fe.split(/\n|\. /).filter(o => RX_PEDAG.test(o)) : []);
  }
  const fd = val("fundsec"), okFd = RX_PREVIAS.test(fd) && /conflicto|contrast|no coincid|pon\w+ a prueba|contradic|se compar|despu[eé]s de la explicaci|antes de la explicaci|vuelven? a (mirar|revisar|leer|probar)|revisan|se compara|\b(antes de|primero)\b[\s\S]{0,260}\bdespu[eé]s/i.test(fd);
  add("fdid", "Fundamentación didáctica", !fd ? "falta" : okFd ? "ok" : "mejorar", !fd ? "Falta la fundamentación didáctica." : okFd ? "Explica cómo se pasa de las ideas previas al conflicto cognitivo." : "No explica la estrategia para pasar de las ideas previas al conflicto cognitivo.", "Contá cómo se relevan las ideas previas y en qué momento se ponen en conflicto con la experiencia.", "fundsec");
  const sinInt = C.filter(c => !/Intención docente\s*:/i.test(c.a));
  add("int", "Intención docente en cada clase", sinInt.length ? "mejorar" : "ok", sinInt.length ? `Falta la intención docente en ${sinInt.length === 1 ? "la clase" : "las clases"} ${listaNatural(sinInt.map(c => String(c.n)))}.` : "Cada clase empieza con la intención docente.", "Empezá cada clase con «Intención docente: que los estudiantes…».", sinInt.length ? `sc${sinInt[0].n}_a` : "");
  const c1 = C[0] ? C[0].a : "", lug = lugarInfo(val("lugar") || val("institucion")).lugar;
  const visual = /disparador|foto|video|imagen/i.test(c1), local = (lug && norm(c1).includes(norm(lug).split(" ").pop())) || /ruta|ingenio|r[ií]o |dique|zafra|barrio|ciudad|pueblo|cerros|campo/i.test(c1);
  add("disp", "Disparador visual y local en la clase 1", visual && local ? "ok" : "mejorar", visual && local ? "La clase 1 abre con una imagen o un video de una situación del lugar." : !visual ? "La clase 1 no tiene un disparador visual." : "El disparador no está anclado en el lugar.", "Abrí la secuencia con una foto o un video de una situación conocida de la localidad, con una pregunta concreta.", "sc1_a");
  const inter = C.slice(1, -1).filter(c => !/^(Integración|Aplicación|Más práctica|Evaluación)/i.test(c.t)), rxRec = cien ? /experiencia|simulaci|analog|experimento|laboratorio/i : /fuente|lectura|leen|texto|imagen|foto|mapa|video|canci|problema|juego|debat|dramatiz|escrib|escritura|producci|entrevist|encuesta|tabla|gr[aá]fico|circuito|pr[aá]ctica/i, sinRec = inter.filter(c => !rxRec.test(c.a));
  if (inter.length) add("medios", cien ? "Experiencias, simulaciones o analogías" : "Materiales y producciones", sinRec.length ? "mejorar" : "ok", sinRec.length ? `${sinRec.length === 1 ? "La clase" : "Las clases"} ${listaNatural(sinRec.map(c => String(c.n)))} no ${sinRec.length === 1 ? "tiene" : "tienen"} ${cien ? "experiencia, simulación ni analogía" : "un material para trabajar ni una producción"}.` : cien ? "Las clases intermedias trabajan los conceptos con experiencias, simulaciones o analogías." : "Las clases intermedias se apoyan en materiales concretos y en lo que producen los estudiantes.", cien ? "Sumá una experiencia sencilla, una simulación o una analogía (con sus límites) para cada concepto." : "Sumá una fuente, un texto, una imagen, un problema o una producción para cada concepto.", sinRec.length ? `sc${sinRec[0].n}_a` : "");
  const caso = val("caso");
  if (!caso) add("caso", "Caso o problema de cierre", "falta", "No hay un caso de cierre.", "Escribí un caso real (un fenómeno, un accidente o un invento) para analizar en la última clase.", "caso");
  else {
    const rc = [...new Set(raices(caso))].filter(r => !LB_GEN.has(r));
    const antes = C.slice(0, -1).filter(c => rc.filter(r => raices(c.a).includes(r)).length >= Math.max(2, Math.ceil(rc.length * 0.6)));
    const ult = C[N - 1] ? C[N - 1].a : "";
    const separa = !cien || /otros factores|decisiones humanas|dise[ñn]o/i.test(ult);
    const enUlt = rc.filter(r => raices(ult + " " + (C[N - 1] || {}).t).includes(r)).length >= Math.min(2, rc.length);
    add("caso", "Caso o problema de cierre", antes.length || !enUlt || !separa ? "mejorar" : "ok",
      antes.length ? `El caso aparece antes de la última clase (clase ${antes[0].n}): deja de ser un problema de cierre.` : !enUlt ? "La última clase no analiza el caso." : !separa ? "La última clase no separa lo que explica la ciencia de los otros factores del caso." : "El caso se analiza en la última clase.",
      antes.length ? "Cambiá el disparador o las actividades previas para que no adelanten el caso." : cien ? "En la última clase, analizá el caso con un cuadro: lo que explica la ciencia y los otros factores (diseño, decisiones humanas)." : "En la última clase, analizá el caso con lo que trabajaron en la secuencia.", antes.length ? `sc${antes[0].n}_a` : `sc${N}_a`);
  }
  const sinPR = C.filter(c => !/Preguntas para el docente/i.test(c.a) || !/Recursos\s*:/i.test(c.a));
  add("pr", "Preguntas para el docente y recursos", sinPR.length ? "mejorar" : "ok", sinPR.length ? `Faltan preguntas o recursos en ${sinPR.length === 1 ? "la clase" : "las clases"} ${listaNatural(sinPR.map(c => String(c.n)))}.` : "Cada clase trae preguntas exactas y recursos concretos.", "Escribí dos o tres preguntas textuales para guiar la clase y los recursos concretos que vas a usar.", sinPR.length ? `sc${sinPR[0].n}_a` : "");
}
function evalProyecto(add){
  const req = [["pregunta", "el desafío"], ["producto", "el producto final"], ["difusion", "la audiencia"], ["intermedios", "los productos intermedios"], ["organizacion", "la organización y los roles"]].filter(([id]) => !val(id)).map(x => x[1]);
  add("abp", "Estructura del proyecto (ABP)", req.length ? "mejorar" : "ok", req.length ? `Falta ${listaNatural(req)}.` : "Tiene desafío, producto final con audiencia real, productos intermedios y organización.", "Completá lo que falta: el proyecto necesita un producto que se muestre a alguien fuera del aula.", "pregunta");
  const meta = /metaaprend|metacogn|reflex|autoevalu/i.test(ETAPAS.map(e => val(e.id)).join(" "));
  add("meta", "Metaaprendizaje", meta ? "ok" : "mejorar", meta ? "Hay momentos de reflexión sobre cómo aprendieron." : "No hay momentos de reflexión sobre el proceso.", "Sumá una reflexión al final de cada fase: qué aprendimos, cómo trabajamos y qué cambiaríamos.", "etapa6");
}
function evalAnual(add){
  const lista = (CURRICULUM[val("materia")] || {})[val("anio")] || [];
  const U = nUnidades(), txt = Array.from({length:U}, (_, i) => val(`an${i + 1}_t`) + " " + val(`an${i + 1}_s`)).join(" "), R = new Set(raices(txt));
  const fuera = lista.filter(s => { const r = raices(s.split(":")[0]); return r.length && !r.some(x => R.has(x)); });
  add("cob", "Cobertura del diseño curricular", fuera.length ? "mejorar" : "ok", fuera.length ? `${fuera.length} saber${fuera.length > 1 ? "es" : ""} del año no aparece${fuera.length > 1 ? "n" : ""} en ninguna unidad: ${lcFirst(sinPunto(fuera[0]).split(":")[0])}${fuera.length > 1 ? "…" : ""}.` : "Todos los saberes del año están repartidos en las unidades.", "Ubicá cada saber del diseño en una unidad o explicá en la fundamentación por qué se deja para otro año.", "an1_s");
  const sinP = Array.from({length:U}, (_, i) => i + 1).filter(n => !val(`an${n}_p`));
  add("per", "Períodos de cada unidad", sinP.length ? "mejorar" : "ok", sinP.length ? `Falta el período de ${sinP.length === 1 ? "la unidad" : "las unidades"} ${listaNatural(sinP.map(String))}.` : "Cada unidad tiene su período.", "Indicá en qué meses se trabaja cada unidad, según el calendario escolar.", sinP.length ? `an${sinP[0]}_p` : "");
}
function consignasVista(){
  if (state.modo === "secuencia") return modeloFicha().secs.flatMap(s => (s.sub || []).map(x => x.h.replace(/^\d+\.\s*/, "")));
  return itemsLista(val("ficha"));
}
consignasVista.clase = q => { const s = modeloFicha().secs.find(s => (s.sub || []).some(x => x.h.replace(/^\d+\.\s*/, "") === q)), m = s && /Clase (\d+)/i.exec(s.h || ""); return m ? +m[1] : 0; };
function evalFicha(add){
  const Q = consignasVista(), it = [];
  const a = (id, t, e, msj, sug, campo, cita) => { const c = (cita || [])[0], n = c && state.modo === "secuencia" ? (Q.find(q => q === c) && consignasVista.clase(c)) : 0; add(id, t, e, msj, sug, state.modo !== "secuencia" ? campo : n && $(`sc${n}_a`) ? `sc${n}_a` : "", cita); };
  if (!Q.length){ a("cant", "Consignas", "falta", "La ficha no tiene consignas.", "Escribí entre 4 y 6 consignas, una por línea.", "ficha"); return; }
  const porClase = state.modo === "secuencia" ? Q.length / (+val("nclases") || 5) : Q.length;
  a("cant", "Cantidad de consignas", porClase < 3 ? "mejorar" : porClase > 8 ? "mejorar" : "ok", porClase < 3 ? "Hay pocas consignas para una clase." : porClase > 8 ? "Hay demasiadas consignas para una clase." : `${Q.length} consignas, una cantidad que entra en la clase.`, "Entre 4 y 6 consignas por clase, de dificultad creciente.", "ficha");
  const sinVerbo = Q.filter(q => !lbEsConsigna(q) && !RX_VOSEO.test(q) && !/¿/.test(q));
  a("verbo", "Consignas que dicen qué hacer", sinVerbo.length ? "mejorar" : "ok", sinVerbo.length ? `${sinVerbo.length} consigna${sinVerbo.length > 1 ? "s no dicen" : " no dice"} qué hay que hacer.` : "Cada consigna dice qué hay que hacer.", "Empezá cada consigna con un verbo en voseo: «Leé», «Explicá», «Resolvé», «Justificá».", "ficha", sinVerbo);
  const niv = Q.map(q => /justific|¿es cierto|por qu[eé]|invent[aá]|dise[ñn][aá]|qu[eé] pasar[ií]a|qu[eé] esper|est[aá]s de acuerdo|opin[aá]/i.test(q) ? 3 : RX_VOSEO.test(q) ? Math.max(2, nivelConsigna(q)) : nivelConsigna(q)), alto = niv.filter(n => n === 3).length, medio = niv.filter(n => n === 2).length;
  a("nivel", "Demanda cognitiva", alto && medio ? "ok" : "mejorar", alto && medio ? "Combina consignas de comprensión con otras que piden justificar, crear o anticipar." : !alto ? "Ninguna consigna pide justificar, anticipar, diseñar u opinar con fundamentos." : "Faltan consignas de comprensión y aplicación.", "Sumá al menos una consigna que pida justificar, anticipar o proponer, después de las de comprensión.", "ficha");
  const largas = Q.filter(q => { const s = q.replace(/\([^)]*\)/g, ""), n = (s.match(/\?/g) || []).length; return s.length > (/\d/.test(s) ? 420 : 300) || n > 3; });
  a("clar", "Claridad", largas.length ? "mejorar" : "ok", largas.length ? `${largas.length} consigna${largas.length > 1 ? "s son" : " es"} demasiado larga${largas.length > 1 ? "s" : ""} o tiene${largas.length > 1 ? "n" : ""} varias preguntas juntas.` : "Las consignas son claras y piden una cosa por vez.", "Dividí las consignas largas: una tarea por consigna.", "ficha", largas);
  const meta = Q.some(q => /aprendiste|te cost|reflex|qu[eé] cambi|antes pensaba|pregunta que te qued/i.test(q));
  a("meta", "Metacognición", meta ? "ok" : "mejorar", meta ? "Hay una consigna para pensar sobre lo aprendido." : "Ninguna consigna invita a pensar sobre lo aprendido.", "Cerrá con «¿Qué aprendiste hoy? ¿Qué te costó?».", "ficha");
}
function evalInstrumentos(add){
  const sel = listaCSV("instsel", INST_DEF);
  if (!sel.length){ add("sel", "Instrumentos elegidos", "falta", "No hay instrumentos elegidos.", "Elegí al menos una rúbrica o una lista de cotejo.", "instsel"); return; }
  if (sel.includes("rubrica")){
    const {head, rows} = parseRubrica(val("rubrica"));
    const vacios = rows.reduce((a, r) => a + r.filter(c => !String(c).trim()).length, 0);
    const ok = rows.length >= 3 && head.length >= 4 && !vacios;
    add("rub", "Rúbrica", ok ? "ok" : "mejorar", ok ? `${rows.length} criterios con ${head.length - 1} niveles descritos.` : rows.length < 3 ? "La rúbrica tiene menos de tres criterios." : head.length < 4 ? "La rúbrica tiene menos de tres niveles." : `Hay ${vacios} celdas sin descripción.`, "Usá entre 3 y 5 criterios, con al menos tres niveles descritos con conductas observables.", "rubrica");
    const objR = new Set(raices([val("objetivos"), val("criterios"), val("tema"), val("producto")].join(" "))), crit = rows.map(r => r[0]).filter(Boolean);
    const sueltos = crit.filter(c => !raices(c).some(x => objR.has(x)));
    add("rub-obj", "Rúbrica alineada con los objetivos", sueltos.length > crit.length / 2 ? "mejorar" : "ok", sueltos.length > crit.length / 2 ? "La mayoría de los criterios de la rúbrica no retoman los objetivos." : "Los criterios de la rúbrica retoman los objetivos.", "Armá un criterio por objetivo, con las mismas palabras.", "rubrica", sueltos.length > crit.length / 2 ? sueltos : []);
  }
  if (sel.includes("cotejo")){
    const ind = itemsLista(val("cotejo")), vagos = ind.filter(i => /\b(comprende|entiende|sabe|conoce|aprende)\b/i.test(i) && !dvLee(i));
    add("cot", "Lista de cotejo", !ind.length ? "falta" : vagos.length ? "mejorar" : "ok", !ind.length ? "La lista de cotejo está vacía." : vagos.length ? `${vagos.length} indicador${vagos.length > 1 ? "es no se pueden" : " no se puede"} observar.` : "Los indicadores describen conductas observables.", "Escribí indicadores que se vean: «Explica…», «Resuelve…», «Registra…».", "cotejo", vagos);
  }
  if (sel.includes("ticket")) add("tic", "Ticket de salida", itemsLista(val("ticket")).length ? "ok" : "falta", itemsLista(val("ticket")).length ? "Está el ticket de salida." : "El ticket de salida está vacío.", "Una o dos preguntas cortas sobre lo central de la clase.", "ticket");
}
function cerrarEval(vista, items){
  items = items || [];
  return {vista, items, ok:items.filter(x => x.estado === "ok").length, total:items.length};
}

/* ---------- Prompt para corregir ---------- */
const TIPO_PROD = {clase:"planificación de clase", secuencia:"secuencia didáctica", proyecto:"planificación de proyecto (aprendizaje basado en proyectos)", anual:"planificación anual"};
function camposPrompt(vista){
  const m = state.modo;
  if (vista === "ficha") return m === "secuencia" ? clasesSec().flatMap(c => [`sc${c.n}_t`, `sc${c.n}_a`]) : ["ficha"];
  if (vista === "inst") return ["criterios", "instrumentos", "rubrica", "rubrica_est", "cotejo", "escala", "ticket"];
  const base = ["tema", "contenidos", "nap", "propositos", "objetivos"];
  const ev = ["diagnostica", "formativa", "sumativa", "instrumentos", "criterios", "apoyo", "general", "avanzada", "adecuaciones", "recursos", "bibliografia"];
  if (m === "secuencia") return ["fundepi", "fundsec", ...base, "objgen", "caso", ...clasesSec().flatMap(c => [`sc${c.n}_t`, `sc${c.n}_a`, `sc${c.n}_e`]), ...ev];
  if (m === "proyecto") return ["nombre", "pregunta", "fundamentacion", "producto", "intermedios", "difusion", ...base, ...ETAPAS.map(e => e.id), "semanal", "organizacion", ...ev];
  if (m === "anual") return ["fundanual", "propositos", "objetivos", ...Array.from({length:nUnidades()}, (_, i) => [`an${i + 1}_t`, `an${i + 1}_p`, `an${i + 1}_s`]).flat(), "diagnostica", "formativa", "sumativa", "criterios", "bibliografia"];
  return [...base, "inicio", "desarrollo", "cierre", ...ev];
}
/* Los campos con nombres, datos de salud o de contacto no se mandan ni se reciben: volverían con los nombres borrados */
function dvPrivados(ids){
  const hay = t => { const a = iaAnonimizar(t); return a.nombres + a.salud + a.otros > 0; }, L = ids.filter(id => $(id) && val(id));
  return hay(L.map(val).join("\n\n")) ? L.filter(id => hay(val(id))) : [];
}
function promptCorreccion(R){
  const m = state.modo, vista = R.vista, disc = disciplinaDe(val("materia"));
  const prod = vista === "ficha" ? "ficha de trabajo para estudiantes" : vista === "inst" ? "conjunto de instrumentos de evaluación" : TIPO_PROD[m];
  const prob = R.items.filter(x => x.estado !== "ok"), bien = R.items.filter(x => x.estado === "ok");
  const con = camposPrompt(vista).filter(id => $(id) && val(id)), fuera = dvPrivados(con), ids = con.filter(id => !fuera.includes(id));
  const L = [];
  L.push(`Actuá como especialista en didáctica de ${disc} y en formación docente de la provincia de Tucumán (Argentina). Revisá y mejorá esta ${prod} de ${nombreMateria(val("materia"))}${val("anio") ? `, ${anioSec(val("anio"))}` : ""}${val("tema") ? `, sobre «${val("tema")}»` : ""}.`);
  L.push("");
  if (prob.length){ L.push("Problemas que hay que corregir:"); prob.forEach((x, i) => L.push(`${i + 1}. ${x.t}: ${x.msg} ${x.sug}`)); }
  else L.push("No se detectaron problemas en la revisión automática: revisala igual como lo haría un profesor de práctica y mejorá la redacción y la precisión disciplinar.");
  if (bien.length){ L.push(""); L.push(`Lo que está bien y hay que conservar: ${bien.map(x => x.t.toLowerCase()).join("; ")}.`); }
  L.push("");
  L.push("Criterios generales: objetivos con verbos observables y coherentes con las actividades y la evaluación; NAP y saberes del diseño curricular de Tucumán; ideas previas y conflicto cognitivo; estudiantes como protagonistas; cierre con síntesis y metacognición; tiempos realistas; evaluación diagnóstica, formativa y sumativa con criterios e instrumentos coherentes; atención a la diversidad; situaciones del lugar. Precisión disciplinar: corregí cualquier error conceptual.");
  if (m === "secuencia" && vista === "plan" && DV_CIENCIAS.has(val("materia"))) L.push("Criterios de la secuencia: fundamentación epistemológica que explique solo el saber a enseñar, sin pedagogía, con enfoque CTS y la ciencia como construcción humana; fundamentación didáctica que explique cómo se pasa de las ideas previas al conflicto cognitivo; un objetivo general y objetivos específicos; en cada clase, «Intención docente:», inicio, desarrollo y cierre, «Preguntas para el docente:» con preguntas textuales y «Recursos:» concretos; la clase 1 empieza con un disparador visual y local; las clases intermedias trabajan los conceptos con experiencias, simulaciones o analogías; la última clase analiza el caso de cierre separando los fenómenos físicos de otros factores de contexto (diseño, decisiones humanas), y el caso nunca aparece antes.");
  L.push("Redacción profesional en español rioplatense, concreta, sin frases hechas ni adjetivos vacíos, que no parezca escrita por una inteligencia artificial. No inventes datos de la escuela, del grupo ni de los estudiantes.");
  L.push("");
  L.push("Contenido actual (cada campo empieza con «=== id» y su nombre):");
  ids.forEach(id => { L.push(`=== ${id} (${etiquetaDe(id)})`); L.push(val(id)); });
  L.push("");
  L.push("Respondé así: primero una línea que empiece con «DEVOLUCION:» y, en un párrafo, qué cambiaste y por qué, como lo diría un profesor de práctica. Después, solo los campos que cambies, cada uno empezando con una línea «=== id» (el mismo id) y debajo su texto completo corregido, con el mismo formato (listas con «- », momentos como «Inicio (15 min):»). No agregues nada más.");
  return {texto:L.join("\n"), ids, fuera};
}
function parseCorreccion(text, ids){
  const T = String(text || "").replace(/\r/g, "").replace(/^\s*```\w*\s*$/gm, "").replace(/^[\s*#>`]*===\s*[`*]*([a-z0-9_]+)[`*]*/gim, "=== $1").replace(/\*\*(DEVOLUCI[OÓ]N[^*\n]*)\*\*/gi, "$1");
  const dev = (/DEVOLUCI[OÓ]N\s*:\s*([\s\S]*?)(?=\n===|$)/i.exec(T) || [])[1] || "";
  const campos = {};
  [...T.matchAll(/(?:^|\n)===\s*([a-z0-9_]+)[^\n]*\n([\s\S]*?)(?=\n===\s*[a-z0-9_]+|$)/gi)].forEach(mm => { const id = mm[1]; if (ids.includes(id) && mm[2].trim()) campos[id] = mm[2].trim(); });
  if (!Object.keys(campos).length && !dev.trim()) throw {code:"formato"};
  return {dev:dev.trim(), campos};
}

/* ---------- Ventana ----------
   Una hoja corregida al margen: lo escrito a la izquierda y la nota al lado. Todo lo de DV queda solo en memoria. */
const DV = {R:null, vista:"plan", ed:"", bor:"", pega:"", prop:null, de:"", ocupado:false, msg:"", ok:false, ped:false};
const DV_CAMPO = {tema:"Tema", contenidos:"Contenidos", nap:"NAP", saberes:"Saberes", propositos:"Propósitos", objetivos:"Objetivos", objgen:"Objetivo general", caso:"Caso de cierre", tiempo:"Duración de la clase", fundepi:"Fundamentación epistemológica", fundsec:"Fundamentación didáctica", fundamentacion:"Fundamentación", fundanual:"Fundamentación", diagnostica:"Evaluación diagnóstica", formativa:"Evaluación formativa", sumativa:"Evaluación sumativa", instrumentos:"Instrumentos", criterios:"Criterios de evaluación", apoyo:"Más acompañamiento", general:"Propuesta para el grupo", avanzada:"Profundización", adecuaciones:"Adecuaciones de acceso", recursos:"Recursos", bibliografia:"Bibliografía", nombre:"Título del proyecto", pregunta:"Desafío", producto:"Producto final", intermedios:"Productos intermedios", difusion:"Audiencia y difusión", semanal:"Preguntas de cada semana", organizacion:"Organización", rubrica:"Rúbrica", rubrica_est:"Rúbrica para estudiantes", cotejo:"Lista de cotejo", escala:"Escala de valoración", ticket:"Ticket de salida", instsel:"Instrumentos elegidos"};
function etiquetaDe(id){
  const s = /^sc(\d+)_([te])$/.exec(id), a = /^an(\d+)_([tps])$/.exec(id);
  if (s) return `Clase ${s[1]}: ${s[2] === "t" ? "título" : "evidencia"}`;
  if (a) return `Unidad ${a[1]}: ${{t:"nombre", p:"período", s:"saberes y contenidos"}[a[2]]}`;
  if (DV_CAMPO[id]) return DV_CAMPO[id];
  try { return etiquetaCampo(id); } catch (e) { return id; }
}
const dvSinIA = () => { try { return !!leerPref().iaOff; } catch (e) { return false; } };
const dvVistas = () => state.modo === "anual" ? ["plan", "inst"] : ["plan", "ficha", "inst"];
const DV_VISTA = {plan:"Planificación", ficha:"Ficha", inst:"Instrumentos"};
const dvClave = () => [state.modo, val("materia"), val("anio"), val("tema"), val("nombre")].join("|");
/* La rúbrica y las listas para elegir se cambian en su lugar; lo demás se puede escribir acá */
const dvEditable = id => { const e = $(id); return !!e && id !== "rubrica" && e.matches("textarea,input[type=text]"); };
function resumenDevolucion(){
  const R = evaluarDidactica(); if (R.vacio || !R.total) return "";
  const n = R.total - R.ok;
  return `<p class="dev-res"><span>Devolución didáctica: <b>${n ? `${n} ${n === 1 ? "cosa" : "cosas"} para revisar` : "todo logrado"}</b></span><button type="button" class="linkbtn" data-devol>Ver la devolución</button></p>`;
}
function abrirDevolucion(){
  const v = vistaEfectiva(), k = dvClave();
  if (DV.de !== k) Object.assign(DV, {de:k, pega:"", prop:null, msg:"", ped:false});
  DV.vista = dvVistas().includes(v) ? v : "plan"; DV.ed = ""; DV.bor = "";
  renderDevolucion(); abrirDialogo("devol");
}
/* Lo que se muestra a la izquierda: los renglones observados o el comienzo del campo */
function dvPasaje(x){
  const id = x.campo, h = `<p class="dvm-h">${esc(id ? etiquetaDe(id) : DV_VISTA[DV.vista])}</p>`;
  if (x.cita && x.cita.length){ const n = x.cita.length - 4; return h + x.cita.slice(0, n > 1 ? 4 : 5).map(c => `<p><mark>${esc(lbCorta(c.replace(/^[-•*]\s*/, ""), 220))}</mark></p>`).join("") + (n > 1 ? `<p>Y ${n} más.</p>` : ""); }
  const t = id && $(id) && $(id).matches("textarea,input") && id !== "instsel" ? val(id) : "";
  if (!t) return h + `<p class="vac">${id === "saberes" ? "Sin saberes marcados." : id ? "Todavía no hay nada escrito." : ""}</p>`;
  const L = t.split("\n").filter(l => l.trim()), c = L.slice(0, 3).map(l => lbCorta(l.replace(/^[-•*]\s*/, ""), 180));
  return h + c.map(l => `<p>${esc(l)}</p>`).join("") + (L.length > 3 ? `<p class="vac">Y ${L.length - 3} ${L.length === 4 ? "renglón" : "renglones"} más.</p>` : "");
}
function dvNota(x){
  const ed = DV.ed === x.id, id = x.campo, hay = id && $(id);
  return `<li data-dvi="${esc(x.id)}"><div class="dvm-p">${dvPasaje(x)}</div><div class="dvm-m"><h3 tabindex="-1">${esc(x.t)}</h3><p>${esc(x.msg)}</p>${x.sug ? `<p>${esc(x.sug)}</p>` : ""}
    ${hay ? `<div class="dvm-b">${dvEditable(id) && !ed ? `<button type="button" class="linkbtn" data-dve="${esc(x.id)}" aria-label="Cambiar acá: ${esc(etiquetaDe(id))}">Cambiarlo acá</button>` : ""}<button type="button" class="linkbtn" data-dvir="${esc(id)}" aria-label="Ir al campo: ${esc(etiquetaDe(id))}">Ir al campo</button></div>` : ""}</div>
    ${ed ? `<div class="dvm-e"><label class="sr-only" for="dv-txt">${esc(etiquetaDe(id))}</label><textarea id="dv-txt" rows="7">${esc(DV.bor)}</textarea><div class="cur-bar"><button type="button" class="btn btn-primary" data-dv="guardar">Guardar el cambio</button><button type="button" class="btn" data-dv="cancelar">Cancelar</button></div></div>` : ""}</li>`;
}
function renderDevolucion(){
  const P = $("dv-panel"); if (!P) return;
  const R = DV.R = evaluarDidactica(DV.vista);
  if (R.vacio || !R.total){ P.innerHTML = `<p>Elegí el espacio curricular y completá la planificación. Después, acá vas a ver qué está logrado y qué conviene revisar.</p>`; return; }
  const O = {falta:0, mejorar:1}, L = R.items.filter(x => x.estado !== "ok").sort((a, b) => O[a.estado] - O[b.estado]), B = R.items.filter(x => x.estado === "ok"), n = L.length;
  P.innerHTML = `<div class="dvm-t" role="group" aria-label="Qué revisar">${dvVistas().map(v => `<button type="button" data-dvv="${v}" aria-pressed="${v === DV.vista}">${DV_VISTA[v]}</button>`).join("")}</div>
    <div><p class="dvm-n" id="dv-n">${n ? `${n} ${n === 1 ? "cosa" : "cosas"} para revisar` : "No hay nada para corregir"}</p><p class="hint">${n ? "Es una revisión automática: si algo no va con tu curso, dejalo como está." : `Cumple los ${R.total} criterios de esta revisión. Que la lea también un colega.`}</p></div>
    ${n ? `<ol class="dvm-l">${L.map(dvNota).join("")}</ol>` : ""}
    ${B.length ? `<details class="cur-sub" data-dvok${DV.ok ? " open" : ""}><summary>Lo que está logrado (${B.length} de ${R.total})</summary><ul class="dvm-ok">${B.map(x => `<li><b>${esc(x.t)}.</b> ${esc(x.msg)}</li>`).join("")}</ul></details>` : ""}
    <div id="dv-ia">${dvIA()}</div><p class="sr-only" role="status" id="dv-voz"></p>`;
}
/* ---------- La IA: pedir, pegar la respuesta y elegir qué cambiar ---------- */
function dvIA(){
  if (dvSinIA()) return "";
  if (DV.prop) return dvPropuesta();
  return `<div class="dvm-ia"><h3 id="dv-ia-t" tabindex="-1">Corregirla con ayuda de una IA</h3>
    <p>El pedido lleva estas observaciones y tu texto. Cuando te conteste, copiá la respuesta y pegala acá: vas a ver cada cambio antes de aceptarlo.</p>
    ${caps.sample ? `<div class="cur-bar"><button type="button" class="btn btn-primary" data-dv="claude"${DV.ocupado ? " disabled" : ""}>${DV.ocupado ? "Claude está revisando…" : "Corregir con Claude"}</button></div>` : ""}
    <div class="cur-bar" role="group" aria-labelledby="dv-abrir"><span id="dv-abrir">Copiar el pedido y abrir</span><button type="button" class="btn" data-dvs="claude">Claude</button><button type="button" class="btn" data-dvs="gemini">Gemini</button><button type="button" class="btn" data-dvs="chatgpt">ChatGPT</button><button type="button" class="btn" data-dv="copiar">Solo copiarlo</button></div>
    <p class="hint" id="dv-st" role="status">${esc(DV.msg)}</p>
    <label class="f" for="dv-pega">La respuesta</label><textarea id="dv-pega" rows="4" placeholder="Pegala entera, desde «DEVOLUCION»">${esc(DV.pega)}</textarea>
    <div class="cur-bar"><button type="button" class="btn" data-dv="ver">Ver los cambios</button></div>
    <details class="cur-sub" data-dvped><summary>Leer el pedido</summary><label class="sr-only" for="dv-prompt">Pedido</label><textarea id="dv-prompt" rows="10" readonly></textarea></details></div>`;
}
/* Renglones que salen y renglones que entran, sin repetir los que quedan igual */
function dvDif(a, b){
  const A = a.split("\n").filter(l => l.trim()), B = b.split("\n").filter(l => l.trim()), n = A.length, m = B.length, T = Array.from({length:n + 1}, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = A[i].trim() === B[j].trim() ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const o = []; let i = 0, j = 0, ig = 0;
  while (i < n || j < m){ if (i < n && j < m && A[i].trim() === B[j].trim()){ ig++; i++; j++; } else if (i < n && (j >= m || T[i + 1][j] >= T[i][j + 1])) o.push(["del", A[i++]]); else o.push(["ins", B[j++]]); }
  return {o, ig};
}
function dvPropuesta(){
  const E = Object.entries(DV.prop.campos), n = E.filter(([id]) => !DV.prop.no[id]).length;
  return `<div class="dvm-ia"><h3 id="dv-ia-t" tabindex="-1">${E.length ? `Propone cambiar ${E.length} ${E.length === 1 ? "campo" : "campos"}` : "No propone cambios"}</h3>
    ${DV.prop.dev ? `<p>${esc(DV.prop.dev)}</p>` : ""}${E.length ? `<p class="hint">Leé cada uno: una IA puede equivocarse. Lo tachado sale y lo marcado entra.</p>` : ""}
    <ul class="dvm-c">${E.map(([id, v]) => { const D = dvDif(val(id), v); return `<li><label class="cond-check"><input type="checkbox" data-dvc="${esc(id)}"${DV.prop.no[id] ? "" : " checked"}> ${esc(etiquetaDe(id))}</label><div class="dvm-d">${D.o.map(([k, l]) => `<p>${k === "ins" ? `<span class="sr-only">Entra: </span>` : `<span class="sr-only">Sale: </span>`}<${k}>${esc(l.replace(/^[-•*]\s*/, ""))}</${k}></p>`).join("")}${D.ig ? `<p class="hint">${D.ig === 1 ? "Un renglón queda" : `${D.ig} renglones quedan`} igual.</p>` : ""}</div></li>`; }).join("")}</ul>
    <div class="cur-bar">${E.length ? `<button type="button" class="btn btn-primary" data-dv="aplicar"${n ? "" : " disabled"}>${dvBoton(n)}</button>` : ""}<button type="button" class="btn" data-dv="descartar">${E.length ? "Descartar todo" : "Volver"}</button></div></div>`;
}
const dvBoton = n => n ? `Pasar ${n === 1 ? "1 cambio" : `${n} cambios`} a la planificación` : "Elegí al menos un cambio";
const dvFoco = s => { const f = $("dv-panel").querySelector(s); if (f) f.focus({preventScroll:true}); };
function dvPintarIA(s){ $("dv-ia").innerHTML = dvIA(); if (s) dvFoco(s); }
/* Escribe los campos, deja deshacer y vuelve a revisar */
function dvEscribir(C, msj){
  const antes = foto(), n0 = DV.R.total - DV.R.ok;
  Object.entries(C).forEach(([id, v]) => { $(id).value = v; if (AUTO_IDS.includes(id)) state.edited[id] = true; });
  refresh(); growAll(); renderDevolucion();
  const n = DV.R.total - DV.R.ok;
  $("dv-voz").textContent = n ? `Quedan ${n} para revisar.` : "No queda nada para revisar.";
  toast(`${msj}${n < n0 ? ` ${n ? `Quedan ${n} para revisar.` : "No queda nada para revisar."}` : ""}`, {label:"Deshacer", fn:() => { aplicar(antes); refresh(); if ($("devol").open) renderDevolucion(); toast("Listo: quedó como estaba."); }});
}
function dvPedido(){
  const P = promptCorreccion(evaluarDidactica(DV.vista)), a = iaAnonimizar(P.texto);
  return {...P, texto:a.texto, nota:P.fuera.length ? `No va «${P.fuera.map(etiquetaDe).join("», «")}», porque tiene datos de estudiantes.` : ""};
}
function dvRecibir(texto){
  /* Vale para cualquier campo de la planificación abierta, aunque se haya cambiado de pestaña */
  const ids = [...new Set(dvVistas().flatMap(camposPrompt))].filter(id => $(id)), fuera = new Set(dvPrivados(ids)), r = parseCorreccion(texto, ids.filter(id => !fuera.has(id)));
  Object.keys(r.campos).forEach(id => { if (!dvDif(val(id), r.campos[id]).o.length) delete r.campos[id]; });
  DV.prop = {...r, no:{}}; DV.msg = ""; dvPintarIA("#dv-ia-t");
  const h = $("dv-ia-t"); if (h) h.scrollIntoView({block:"start"});
}
function corregirConClaude(){ if (caps.sample && !DV.ocupado) iaSalida(dvTextos(), corregirYa, m => { if (m){ DV.msg = m; dvPintarIA(); } }); }
async function corregirYa(){
  if (!caps.sample || DV.ocupado) return;
  const P = dvPedido(), k = dvClave(); DV.ocupado = true; DV.msg = P.nota; dvPintarIA();
  let r = null;
  try { r = (await caps.sample(P.texto, {cache:false})).text; }
  catch (e) {
    const code = e && e.code;
    if (GEN_OFF.has(code)){ caps.sample = null; toast("Esta página no tiene permiso para usar Claude."); }
    else DV.msg = GEN_ERR[code] || "Hubo un problema de conexión. Probá de nuevo.";
  }
  DV.ocupado = false;
  if (r != null && k === dvClave()){ try { dvRecibir(r); return; } catch (e) { DV.msg = "La respuesta no vino en el formato esperado. Probá de nuevo."; } }
  if ($("devol").open) dvPintarIA('[data-dv="claude"]');
}
/* Lo dudoso se pregunta campo por campo: el que tenga algo de un estudiante queda afuera del pedido */
const dvTextos = () => { const L = camposPrompt(DV.vista).filter(id => $(id) && val(id)); return [...L.map(val), promptCorreccion(evaluarDidactica(DV.vista)).texto]; };
function dvCopiar(sitio){ iaSalida(dvTextos(), () => dvCopiarYa(sitio), m => { DV.msg = m || "No se copió nada."; const s = $("dv-st"); if (s) s.textContent = DV.msg; }); }
function dvCopiarYa(sitio){
  const P = dvPedido(), st = $("dv-st"), U = {claude:"https://claude.ai/new", gemini:"https://gemini.google.com/app", chatgpt:"https://chatgpt.com/"}[sitio];
  /* Sin esperar antes de abrir la pestaña: algunos navegadores la bloquean */
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(P.texto).catch(() => copyTextFallback(P.texto)); else copyTextFallback(P.texto); } catch (e) { copyTextFallback(P.texto); }
  const red = navigator.onLine; if (U && red) window.open(U, "_blank", "noopener");
  DV.msg = `Pedido copiado${U && !red ? " para cuando tengas conexión" : ""}. ${P.nota}`.trim(); if (st) st.textContent = DV.msg;
}
function bindDevolucion(){
  const D = $("devol");
  document.addEventListener("click", e => { if (e.target.closest("[data-devol]")) abrirDevolucion(); });
  D.addEventListener("input", e => { if (e.target.id === "dv-txt") DV.bor = e.target.value; if (e.target.id === "dv-pega") DV.pega = e.target.value; });
  D.addEventListener("toggle", e => { const t = e.target; if (t.matches("[data-dvok]")) DV.ok = t.open; if (t.matches("[data-dvped]") && t.open) $("dv-prompt").value = dvPedido().texto; }, true);
  D.addEventListener("change", e => {
    const id = e.target.dataset.dvc; if (!id) return;
    DV.prop.no[id] = !e.target.checked; const n = Object.keys(DV.prop.campos).filter(k => !DV.prop.no[k]).length, b = D.querySelector('[data-dv="aplicar"]'); b.disabled = !n; b.textContent = dvBoton(n);
  });
  D.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.dvir){ cerrarDialogo("devol"); irACampo(d.dvir); return; }
    if (d.dvv){ DV.vista = d.dvv; DV.ed = ""; renderDevolucion(); dvFoco(`[data-dvv="${d.dvv}"]`); return; }
    if (d.dve){ const x = DV.R.items.find(y => y.id === d.dve); if (!x) return; DV.ed = x.id; DV.bor = val(x.campo); renderDevolucion(); dvFoco("#dv-txt"); return; }
    if (d.dvs){ dvCopiar(d.dvs); return; }
    switch (d.dv){
      case "copiar": dvCopiar(); return;
      case "claude": corregirConClaude(); return;
      case "cancelar": { const id = DV.ed; DV.ed = ""; renderDevolucion(); dvFoco(`[data-dve="${id}"]`); return; }
      case "guardar": {
        const x = DV.R.items.find(y => y.id === DV.ed); if (!x) return;
        const v = DV.bor.trim(); DV.ed = "";
        if (v === val(x.campo)){ renderDevolucion(); dvFoco(`[data-dve="${x.id}"]`); toast("No cambiaste nada."); return; }
        dvEscribir({[x.campo]:v}, `Guardado en «${etiquetaDe(x.campo)}».`);
        const h = D.querySelector(`[data-dvi="${x.id}"] h3`) || D.querySelector(".dvm-l h3"); if (h) h.focus({preventScroll:true}); else dvFoco('[aria-pressed="true"]'); return;
      }
      case "ver": try { dvRecibir(DV.pega); } catch (err) { DV.msg = DV.pega.trim() ? "Esa respuesta no trae los campos. Pegala entera, con los renglones que empiezan con «===»." : "Primero pegá la respuesta."; $("dv-st").textContent = DV.msg; dvFoco("#dv-pega"); } return;
      case "descartar": DV.prop = null; dvPintarIA("#dv-ia-t"); return;
      case "aplicar": {
        const C = Object.fromEntries(Object.entries(DV.prop.campos).filter(([id]) => !DV.prop.no[id])), n = Object.keys(C).length; if (!n) return;
        DV.prop = null; DV.pega = ""; dvEscribir(C, `${n === 1 ? "Un campo cambiado" : `${n} campos cambiados`}.`); $("dv-panel").scrollIntoView({block:"start"}); dvFoco('[aria-pressed="true"]');
      }
    }
  });
  const m = $("btn-devol"); if (m) m.addEventListener("click", abrirDevolucion);
}

