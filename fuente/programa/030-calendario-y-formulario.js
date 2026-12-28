/* ============================================================
   Calendario escolar de Tucumán y feriados
   Fuentes: Ministerio de Educación de Tucumán (Res. 0030/5 MEd: receso y cierre 2026; Res. 409/5 MEd del 27/02/2026:
   inicio el martes 3 de marzo) y feriados nacionales 2026 (BCRA, Com. "C" 101352).
   El 24 de septiembre es feriado provincial (Batalla de Tucumán).
   ============================================================ */
const CAL = {
  2026: {
    inicio:"2026-03-03", fin:"2026-12-18", receso:["2026-07-13", "2026-07-24"],
    feriados:{
      "2026-01-01":"Año Nuevo", "2026-02-16":"Carnaval", "2026-02-17":"Carnaval",
      "2026-03-23":"día no laborable", "2026-03-24":"Día Nacional de la Memoria por la Verdad y la Justicia",
      "2026-04-02":"Día del Veterano y de los Caídos en la Guerra de Malvinas", "2026-04-03":"Viernes Santo",
      "2026-05-01":"Día del Trabajador", "2026-05-25":"Día de la Revolución de Mayo",
      "2026-06-15":"Paso a la Inmortalidad del General Güemes", "2026-07-09":"Día de la Independencia",
      "2026-07-10":"día no laborable", "2026-08-17":"Paso a la Inmortalidad del General San Martín",
      "2026-09-24":"Batalla de Tucumán (feriado provincial)", "2026-10-12":"Día del Respeto a la Diversidad Cultural", "2026-11-09":"feriado nacional por la visita del papa (Decreto 1103/2026)",
      "2026-11-23":"Día de la Soberanía Nacional", "2026-12-07":"día no laborable",
      "2026-12-08":"Inmaculada Concepción de María", "2026-12-25":"Navidad"
    }
  },
  /* 2027: el Ministerio de Educación de Tucumán todavía no publicó el calendario escolar (inicio, receso y cierre).
     Feriados nacionales según la Ley 27.399 (inamovibles y trasladables con su regla de traslado) y el 24/9 provincial.
     Faltan los días no laborables con fines turísticos, que fija una resolución (sin publicar al 13/12/2026, según la prensa).
     El 20/11/2027 cae sábado: el Decreto 614/2025 permite trasladarlo; todavía no se decidió. */
  2027: {
    inicioAprox:"2027-03-01", /* confirmado por la ministra en la prensa (mediados de diciembre de 2026): falta la resolución con el receso y el cierre */
    provisorio:true,
    feriados:{
      "2027-01-01":"Año Nuevo", "2027-02-08":"Carnaval", "2027-02-09":"Carnaval",
      "2027-03-24":"Día Nacional de la Memoria por la Verdad y la Justicia", "2027-03-26":"Viernes Santo",
      "2027-04-02":"Día del Veterano y de los Caídos en la Guerra de Malvinas", "2027-05-01":"Día del Trabajador",
      "2027-05-25":"Día de la Revolución de Mayo", "2027-06-20":"Paso a la Inmortalidad del General Belgrano",
      "2027-06-21":"Paso a la Inmortalidad del General Güemes (trasladado)", "2027-07-09":"Día de la Independencia",
      "2027-08-16":"Paso a la Inmortalidad del General San Martín (trasladado)", "2027-09-24":"Batalla de Tucumán (feriado provincial)",
      "2027-10-11":"Día del Respeto a la Diversidad Cultural (trasladado)", "2027-11-20":"Día de la Soberanía Nacional",
      "2027-12-08":"Inmaculada Concepción de María", "2027-12-25":"Navidad"
    }
  }
};
/* Versión 289: en un año sin calendario oficial (provisorio), el receso y el último día son los que cargó el docente (calMio, en las preferencias).
   Al sacar «provisorio» de CAL y cargar las fechas publicadas, lo cargado deja de usarse. */
var calCache;
function calLimpio(o){
  const S = {}, ok = x => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x) && isoDe(fechaDe(x)) === x;
  Object.keys(o && typeof o === "object" ? o : {}).forEach(y => {
    const x = o[y] || {}, R = x.receso, z = {}; if (!/^20\d\d$/.test(y)) return;
    if (Array.isArray(R) && ok(R[0]) && ok(R[1]) && !calMal(+y, R[0], R[1], "")) z.receso = [R[0], R[1]];
    if (ok(x.fin) && !calMal(+y, "", "", x.fin)) z.fin = x.fin;
    if (z.receso || z.fin) S[y] = z;
  });
  return S;
}
/* Qué está mal en las fechas: [campo, mensaje], o null */
function calMal(y, a, b, f){
  if (a && !b) return ["b", "Falta el último día del receso."];
  if (b && !a) return ["a", "Falta el primer día del receso."];
  if (a && (a < `${y}-06-01` || a > `${y}-08-31`)) return ["a", `El receso de invierno tiene que empezar entre junio y agosto de ${y}.`];
  if (a && b < a) return ["b", "El receso termina antes de empezar."];
  if (a && Math.round((fechaDe(b) - fechaDe(a)) / 864e5) > 34) return ["b", "Son más de cinco semanas de receso: revisá las fechas."];
  if (f && (f < `${y}-11-01` || f > `${y}-12-31`)) return ["f", `El último día de clases tiene que ser de noviembre o diciembre de ${y}.`];
  return null;
}
function calLeer(){
  let raw = null; try { raw = localStorage.getItem(PREF_KEY); } catch (e) { return {}; }
  if (calCache && calCache.raw === raw) return calCache.o;
  let o = {}; try { o = calLimpio(JSON.parse(raw || "{}").calMio); } catch (e) { logSilencioso(e); }
  calCache = {raw, o}; return o;
}
Object.keys(CAL).forEach(y => { const c = CAL[y]; if (c.provisorio) ["receso", "fin"].forEach(k => { if (!(k in c)) Object.defineProperty(c, k, {enumerable:true, configurable:true, get:() => (calLeer()[y] || {})[k]}); }); });
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIAS_SEM = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const pad2 = n => String(n).padStart(2, "0");
const isoDe = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const fechaDe = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const dm = d => `${d.getDate()}/${d.getMonth() + 1}`;
const diaCorto = d => `${DIAS_SEM[d.getDay()]} ${dm(d)}`;
function estadoDiaBase(d){
  return d.getDay() === 0 || d.getDay() === 6 ? "fin de semana" : estadoCal(d);
}
/* Motivo por el que no hay clases, sin mirar si es sábado o domingo */
function estadoCal(d){
  const y = d.getFullYear(), c = CAL[y];
  if (!c) return null;
  const iso = isoDe(d);
  if (c.feriados[iso]) return c.feriados[iso];
  if (c.receso && iso >= c.receso[0] && iso <= c.receso[1]) return "receso invernal";
  if (iso < (c.inicio || c.inicioAprox || `${y}-03-01`)) return "antes del inicio de clases";
  if (iso > finCiclo(y)) return "después del cierre del ciclo lectivo";
  return null;
}
const finCiclo = y => (CAL[y] && CAL[y].fin) || `${y}-12-18`;
/* Como estadoDia, pero el sábado cuenta: hay escuelas con clases ese día. Las dos reciben la escuela; sin escuela, cuentan solo los días que valen para todas */
function sinClases(d, escuela){ if (d.getDay() === 0) return "domingo"; const b = estadoCal(d); if (b) return b; const x = deDelDia(isoDe(d), escuela); return x ? deTexto(x) : ""; }
function diasDeClase(){ return val("dias").split(",").map(Number).filter(n => n >= 1 && n <= 5); }
/* Con el curso, las clases que vienen después de un cambio de horario caen en los días nuevos (horDiasSec); «cambio» es la primera */
function fechasClases(inicioIso, dias, N, escuela, curso){
  const d0 = fechaDe(inicioIso);
  const res = {fechas:[], salteadas:[]};
  if (!d0 || !dias.length) return res;
  const d = new Date(d0), van = horDiasSec(curso, inicioIso, dias), k0 = [...dias].sort().join();
  for (let i = 0; i < 420 && res.fechas.length < N; i++){
    const v = van(isoDe(d));
    if (v.includes(d.getDay()) && !(curso && curso.salta && curso.salta.includes(isoDe(d)))){
      const e = estadoDia(d, escuela);
      if (!e){ res.fechas.push(new Date(d)); if (!res.cambio && [...v].sort().join() !== k0) res.cambio = new Date(d); }
      else if (e !== "fin de semana" && !/^(antes|después) del /.test(e)) res.salteadas.push([new Date(d), e]);
    }
    d.setDate(d.getDate() + 1);
  }
  return res;
}
function lunesDe(d){ const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function semanasLectivas(year, escuela){
  const c = CAL[year];
  const ini = fechaDe(c && c.inicio ? c.inicio : `${(c && c.inicioAprox) || `${year}-03-02`}`), fin = fechaDe(c && c.fin ? c.fin : `${year}-12-15`);
  const out = [];
  for (const w = lunesDe(ini); w <= fin; w.setDate(w.getDate() + 7)){
    let ok = false;
    for (let k = 0; k < 5 && !ok; k++){
      const d = new Date(w); d.setDate(d.getDate() + k);
      if (d >= ini && d <= fin && !estadoDia(d, escuela)) ok = true;
    }
    if (ok) out.push(new Date(w));
  }
  return out;
}
/* Lunes de cada semana de un proyecto: las semanas enteras de receso no cuentan */
function lunesProyecto(d0, N){
  const out = [], w = lunesDe(d0);
  for (let i = 0; i < 60 && out.length < N; i++, w.setDate(w.getDate() + 7)){
    const E = [0, 1, 2, 3, 4].map(k => { const d = new Date(w); d.setDate(d.getDate() + k); return String(estadoDia(d) || ""); });
    if (!(E.every(Boolean) && E.some(x => /receso/i.test(x)))) out.push(new Date(w));
  }
  return out;
}
function rangoSemanas(fechaIni, s, e){
  const d0 = fechaDe(fechaIni);
  if (!d0) return "";
  const L = lunesProyecto(d0, e);
  const a = new Date(L[s - 1]);
  const b = new Date(L[e - 1]); b.setDate(b.getDate() + 4);
  if (s === 1 && d0 > a) a.setTime(d0.getTime());
  return `${dm(a)} al ${dm(b)}`;
}
function avisosCalendario(){
  const out = [];
  if (state.modo === "anual"){
    const y = +val("ciclo");
    if (y && !CAL[y]) out.push(`No hay calendario escolar cargado para ${y}: los períodos de las unidades son aproximados.`);
    else if (y && CAL[y].provisorio) out.push(`El calendario escolar ${y} de Tucumán todavía no se publicó: ${CAL[y].receso || CAL[y].fin ? `los períodos salen de los feriados y de lo que cargaste en «Días sin clases» (${calDice(y)}).` : "se tienen en cuenta los feriados, y los períodos son aproximados (marzo a diciembre, sin receso)."}`);
    return out;
  }
  const f = val("fecha"), d = fechaDe(f);
  if (!d) return out;
  if (!CAL[d.getFullYear()]){ out.push(`No hay calendario escolar cargado para ${d.getFullYear()}: las fechas no se controlan.`); return out; }
  if (CAL[d.getFullYear()].provisorio) out.push(`El calendario escolar ${d.getFullYear()} de Tucumán todavía no se publicó: por ahora se controlan ${CAL[d.getFullYear()].receso || CAL[d.getFullYear()].fin ? `los feriados y lo que cargaste en «Días sin clases» (${calDice(d.getFullYear())})` : "solo los feriados"}.`);
  const E = deEscPlan(), e = estadoDia(d, E);
  const motivo = e => e === "fin de semana" ? "un fin de semana" : e === "receso invernal" ? "el receso invernal" : /^(antes|después)/.test(e) ? `un día sin clases (${e})` : `un feriado (${e})`;
  if (e && state.modo === "clase") out.push(`La fecha elegida, ${diaCorto(d)}, cae en ${motivo(e)}.`);
  if (state.modo === "secuencia"){
    const dias = diasDeClase();
    if (!dias.length) out.push("Marcá los días de clase para calcular la fecha de cada clase.");
    else {
      const r = fechasClases(f, dias, +val("nclases") || 5, E, cursoDelPlan());
      if (r.cambio) out.push(`Desde el ${diaCorto(r.cambio)}, las clases siguen el horario nuevo de ${cursoDelPlan().curso}.`);
      if (r.salteadas.length) out.push("Sin clases en esas fechas: " + r.salteadas.map(([x, m]) => `${dm(x)} (${m})`).join(", ") + ". Ya están salteadas.");
      const sig = r.fechas.filter(x => x.getFullYear() > d.getFullYear()).length;
      if (sig) out.push(`${sig === 1 ? "Una clase no entra" : `${sig} clases no entran`} antes del cierre del ${dm(fechaDe(finCiclo(d.getFullYear())))}: ${sig === 1 ? "pasa" : "pasan"} al ciclo siguiente.`);
      if (r.fechas.length) out.push(`La secuencia va del ${diaCorto(r.fechas[0])} al ${diaCorto(r.fechas[r.fechas.length - 1])}.`);
    }
  }
  if (state.modo === "proyecto"){
    const c = CAL[d.getFullYear()], N = +val("semanas") || 6;
    const LP = lunesProyecto(d, N), ini = LP[0], fin = new Date(LP[N - 1]); fin.setDate(fin.getDate() + 4);
    if (c && c.receso && isoDe(ini) <= c.receso[1] && isoDe(fin) >= c.receso[0]) out.push(`El proyecto cruza el receso invernal (${dm(fechaDe(c.receso[0]))} al ${dm(fechaDe(c.receso[1]))}): esas semanas no cuentan y el cronograma sigue a la vuelta, hasta el ${dm(fin)}.`);
    const fer = Object.entries(c ? c.feriados : {}).filter(([iso]) => iso >= isoDe(ini) && iso <= isoDe(fin) && fechaDe(iso).getDay() % 6 !== 0);
    if (fer.length) out.push("Feriados durante el proyecto: " + fer.map(([iso, n]) => `${dm(fechaDe(iso))} (${n})`).join(", ") + ".");
  }
  return out;
}


/* ============================================================
   Estructura del formulario
   ============================================================ */
const FORM = [
  {t:"Datos generales", d:"Escuela, espacio curricular, curso y fechas", open:true, fields:[
    {id:"institucion", label:"Institución", ph:"Ej.: Escuela Normal Superior …", full:true},
    {id:"materia", label:"Espacio curricular", type:"select", opts:MATERIAS, empty:"Elegí un espacio"},
    {id:"anio", label:"Año", type:"select", opts:[["7","1.º año (7.º)"],["8","2.º año (8.º)"],["9","3.º año (9.º)"],["10","4.º año (Ciclo Orientado)"],["11","5.º año (Ciclo Orientado)"],["12","6.º año (Ciclo Orientado)"]], empty:"Elegí el año"},
    {id:"curso", label:"Curso y división", ph:"Ej.: 8.º A"},
    {id:"fecha", label:"Fecha", type:"date", solo:"clase secuencia proyecto"},
    {id:"docente", label:"Docente / practicante", ph:"Apellido y nombre"},
    {id:"coformador", label:"Docente co-formador (opcional)", ph:"Nombre y apellido"},
    {id:"tiempo", label:"Duración de cada clase", ph:"Ej.: 80 minutos o 2 módulos de 40", solo:"clase secuencia proyecto"},
    {id:"horas", label:"Horas cátedra semanales", ph:"Ej.: 4", solo:"anual"},
    {id:"nunidades", label:"Cantidad de unidades", type:"select", opts:[2,3,4,5,6,7,8].map(n => [String(n), n + " unidades"]), empty:"Según los saberes", solo:"anual"},
    {id:"nclases", label:"Cantidad de clases", type:"select", opts:[3,4,5,6,7,8,9,10].map(n => [String(n), n + " clases"]), def:"5", solo:"secuencia"},
    {id:"caracter", label:"Carácter de la clase", ph:"Ej.: Desarrollo", list:["Inicio de tema","Desarrollo","Integración","Repaso","Evaluación"], solo:"clase"},
    {id:"semanas", label:"Duración del proyecto (PLaNEA: hasta 6 semanas)", type:"select", opts:[2,3,4,5,6,7,8,10,12].map(n => [String(n), n + " semanas"]), def:"6", solo:"proyecto"},
    {id:"clasesSemana", label:"Clases por semana", type:"select", opts:[1,2,3,4,5].map(n => [String(n), n === 1 ? "1 clase" : n + " clases"]), def:"2", solo:"proyecto secuencia"},
    {id:"dias", type:"dias", label:"Días de clase", solo:"secuencia"},
    {id:"ciclo", label:"Ciclo lectivo", def:String(new Date().getFullYear())},
    {type:"integra", solo:"proyecto"}
  ]},
  {t:"Tema y contenidos", d:"Con el tema se sugieren los saberes y los contenidos", open:true, solo:"clase secuencia proyecto", fields:[
    {type:"libreto", solo:"clase secuencia"},
    {id:"tema", label:"Tema", ph:"Ej.: Leyes de Newton, Revolución Francesa, la célula…", full:true},
    {id:"pregunta_g", label:"Pregunta guía (la que la clase o la secuencia ayuda a responder)", auto:true, full:true, rows:2, solo:"clase secuencia"},
    {type:"saberes"},
    {id:"contenidos", label:"Contenidos", auto:true, full:true, rows:5}
  ]},
  {t:"El proyecto", d:"Partí de un proyecto PLaNEA o armalo desde cero", open:true, solo:"proyecto", fields:[
    {type:"planea"},
    {id:"nombre", label:"Título del proyecto (en forma de pregunta)", ph:"Ej.: ¿El azúcar me hace más veloz?", full:true},
    {id:"pregunta", label:"Desafío", auto:true, full:true, rows:3},
    {id:"fundamentacion", label:"Fundamentación", auto:true, full:true, rows:4},
    {id:"producto", label:"Producto final", auto:true, full:true, rows:2},
    {id:"intermedios", label:"Productos intermedios", auto:true, full:true, rows:3},
    {id:"difusion", label:"Audiencia y difusión", auto:true, full:true, rows:3},
    {id:"aportes", label:"Aportes de cada espacio curricular", auto:true, full:true, rows:3}
  ]},
  {t:"NAP, propósitos y objetivos", d:"Núcleos de aprendizaje, qué buscás como docente y qué van a aprender", fields:[
    {type:"napsel"},
    {id:"nap", label:"NAP que se trabajan (se citan en la planificación)", auto:true, full:true, rows:3},
    {id:"propositos", label:"Propósitos (del docente)", auto:true, full:true, rows:4},
    {id:"objgen", label:"Objetivo general", auto:true, full:true, rows:2, solo:"secuencia"},
    {id:"objetivos", label:"Objetivos / metas de aprendizaje (de los estudiantes)", auto:true, full:true, rows:5}
  ]},
  {t:"Secuencia didáctica", d:"Inicio, desarrollo y cierre de la clase", solo:"clase", fields:[
    {type:"timehint"},
    {type:"claude", acc:"actividades", label:"Proponer actividades con Claude"},
    {id:"inicio", label:"Inicio", auto:true, full:true, rows:4},
    {id:"desarrollo", label:"Desarrollo", auto:true, full:true, rows:6},
    {id:"cierre", label:"Cierre", auto:true, full:true, rows:4}
  ]},
  {t:"Clases de la secuencia", d:"Eje, actividades y evidencia de cada clase", solo:"secuencia", fields:[
    {id:"lugar", label:"Lugar para el disparador de la clase 1", ph:"Ej.: Juan Bautista Alberdi"},
    {id:"caso", label:"Problema o caso de cierre (se analiza en la última clase, nunca al empezar)", ph:"Ej.: un camión cañero que se quedó sin frenos en la bajada de la ruta 38", full:true, rows:2},
    {type:"claude", acc:"secuencia", label:"Redactar la secuencia con Claude"},
    {id:"fundepi", label:"Fundamentación epistemológica (el saber a enseñar, con enfoque CTS)", auto:true, full:true, rows:5},
    {id:"fundsec", label:"Fundamentación didáctica (de las ideas previas al conflicto cognitivo)", auto:true, full:true, rows:5},
    {type:"sechint"},
    ...Array.from({length:10}, (_, i) => ({type:"clasesec", n:i + 1, sub:[
      {id:`sc${i + 1}_t`, label:"Eje de la clase", auto:true, full:true, rows:1, small:true},
      {id:`sc${i + 1}_a`, label:"Actividades", auto:true, full:true, rows:4},
      {id:`sc${i + 1}_e`, label:"Evidencia de aprendizaje", auto:true, full:true, rows:1, small:true}
    ]}))
  ]},
  {t:"Fases y secuencia semanal", d:"Las seis fases del proyecto, semana a semana", solo:"proyecto", fields:[
    {type:"etapahint"},
    ...ETAPAS.map((e, i) => ({id:e.id, label:`${i + 1}. ${e.t}`, auto:true, full:true, rows:4})),
    {id:"semanal", label:"Secuencia semanal: una pregunta guía por semana (Semana 1: …)", auto:true, full:true, rows:6},
    {id:"organizacion", label:"Organización del trabajo", auto:true, full:true, rows:4}
  ]},
  {t:"Organización anual", d:"Unidades, períodos y saberes del año", open:true, solo:"anual", fields:[
    {id:"fundanual", label:"Fundamentación", auto:true, full:true, rows:4},
    {type:"nota", id:"anhint"},
    ...Array.from({length:8}, (_, i) => ({type:"unidad", n:i + 1, sub:[
      {id:`an${i + 1}_t`, label:"Nombre de la unidad", auto:true, full:true, rows:1, small:true},
      {id:`an${i + 1}_p`, label:"Período", auto:true, rows:1, small:true},
      {id:`an${i + 1}_m`, label:"Modalidad", type:"select", auto:true, opts:[["secuencia","Secuencia didáctica"],["proyecto","Proyecto (ABP)"]]},
      {id:`an${i + 1}_s`, label:"Saberes y contenidos", auto:true, full:true, rows:3}
    ]})),
    {id:"metodologia", label:"Estrategias de enseñanza", auto:true, full:true, rows:4},
    {id:"seminarios", label:"Seminarios temáticos intensivos: tema de cada trimestre y aporte del espacio", auto:true, full:true, rows:3}
  ]},
  {t:"Evaluación", d:"Diagnóstica, formativa y sumativa, con criterios", fields:[
    {id:"diagnostica", label:"Diagnóstica", auto:true, rows:4},
    {id:"formativa", label:"Formativa", auto:true, rows:4},
    {id:"sumativa", label:"Sumativa", auto:true, full:true, rows:3},
    {id:"instrumentos", label:"Instrumentos", auto:true, rows:5},
    {id:"criterios", label:"Criterios", auto:true, rows:5},
    {id:"devolucion", label:"Devolución: hacia dónde vamos, cómo vamos y qué sigue", auto:true, rows:4},
    {id:"reajuste", label:"Actividad de reajuste para quien no alcanzó los criterios", auto:true, rows:4},
    {id:"calificacion", label:"Acuerdos de calificación", auto:true, full:true, rows:3, solo:"anual"},
    {id:"taller", label:"Criterios comunicados en el Taller Inicial", auto:true, full:true, rows:3, solo:"anual"}
  ]},
  {t:"Recursos y bibliografía", d:"Materiales de Educ.ar, normativa y bibliografía", fields:[
    {type:"catalogo"},
    {id:"recursos", label:"Recursos", auto:true, full:true, rows:4},
    {id:"bibliografia", label:"Bibliografía", full:true, rows:3, auto:true, ph:"Autor (año). Título. Editorial."},
    {id:"fuentes", label:"Fuentes y recursos digitales (opcional)", full:true, rows:2, ph:"Simuladores, sitios, videos…"}
  ]},
  {t:"Capacidades y competencias", d:"Ya sugeridas según el espacio curricular", opc:true, fields:[
    {id:"capacidades", label:"Capacidades", auto:true, full:true, rows:5},
    {id:"competencias", label:"Competencias", auto:true, full:true, rows:2}
  ]},
  {t:"Imágenes", d:"Figuras, esquemas, fórmulas y fotos, cada una en su momento", opc:true, solo:"clase secuencia proyecto", fields:[{type:"imagenes"}]},
  {t:"Atención a la diversidad", d:"Acompañamiento, profundización y DUA", opc:true, fields:[
    {id:"apoyo", label:"Más acompañamiento", auto:true, rows:5},
    {id:"general", label:"Propuesta para el grupo", auto:true, rows:5},
    {id:"avanzada", label:"Profundización", auto:true, rows:5},
    {id:"adecuaciones", label:"Adecuaciones de acceso", auto:true, rows:5},
    {id:"dua_rep", label:"DUA · Representación: formas de presentar el contenido", auto:true, full:true, rows:3},
    {id:"dua_acc", label:"DUA · Acción y expresión: formas de mostrar lo aprendido", auto:true, full:true, rows:3},
    {id:"dua_imp", label:"DUA · Implicación: formas de motivar y sostener el interés", auto:true, full:true, rows:3}
  ]},
  {t:"Trabajo integrado con otros espacios", d:"Para planificar junto con docentes de otras materias", opc:true, solo:"clase secuencia", fields:[
    {type:"integra2"},
    {id:"int_docentes", label:"Docentes que participan", ph:"Ej.: Prof. Gómez (Matemática)", full:true},
    {id:"int_aportes", label:"Aporte de cada espacio", auto:true, full:true, rows:3},
    {id:"int_acuerdos", label:"Acuerdos de trabajo conjunto", auto:true, full:true, rows:4}
  ]},
  {t:"Instrumentos de evaluación", d:"Rúbricas, listas de cotejo y ticket de salida para imprimir", opc:true, fields:[
    {type:"instsel", id:"instsel"},
    {id:"rubrica", label:"Rúbrica (primera fila: Criterio | niveles; después una fila por criterio)", auto:true, full:true, rows:6, attr:{instf:"rubrica"}},
    {id:"rubrica_est", label:"Rúbrica para estudiantes: un criterio por línea, en primera persona", auto:true, full:true, rows:4, attr:{instf:"rubricaest"}},
    {id:"cotejo", label:"Lista de cotejo: un indicador por línea", auto:true, full:true, rows:5, attr:{instf:"cotejo"}},
    {id:"escala", label:"Escala de valoración: un indicador por línea", auto:true, full:true, rows:4, attr:{instf:"escala"}},
    {id:"ticket", label:"Ticket de salida: una pregunta por línea", auto:true, full:true, rows:3, attr:{instf:"ticket"}},
    {type:"nota", id:"insthint", vista:"inst"}
  ]},
  {t:"Ficha para estudiantes", d:"Consignas con renglones para responder", opc:true, solo:"clase secuencia proyecto", fields:[
    {type:"nota", id:"fichahint", vista:"ficha"},
    {id:"ficha", label:"Consignas: una por línea", auto:true, full:true, rows:6, solo:"clase proyecto"},
    {type:"claude", acc:"consignas", label:"Proponer consignas con Claude", solo:"clase proyecto"},
    {id:"ficha_img", label:"Imágenes en la ficha", type:"select", opts:[["si","Incluir las imágenes de la planificación"],["no","Sin imágenes"]], def:"si", solo:"clase proyecto"}
  ]},
  {t:"Ejes transversales", d:"ESI, Educación Ambiental y educación digital", opc:true, fields:[
    {type:"transv", id:"transv"},
    {id:"esi", label:"Educación Sexual Integral (Ley 26.150)", auto:true, full:true, rows:3, attr:{transf:"esi"}},
    {id:"eai", label:"Educación Ambiental Integral (Ley 27.621)", auto:true, full:true, rows:3, attr:{transf:"eai"}},
    {id:"edig", label:"Educación digital e inteligencia artificial", auto:true, full:true, rows:3, attr:{transf:"edig"}}
  ]},
  {t:"Registro después de la clase", d:"Qué funcionó y qué cambiarías", opc:true, solo:"clase secuencia proyecto", fields:[
    {type:"nota", id:"reghint", vista:"registro"},
    {id:"reg_fecha", label:"Fecha en que se dio", type:"date"},
    {id:"reg_tiempo", label:"Tiempo real usado", ph:"Ej.: 70 minutos"},
    {id:"reg_bien", label:"Qué funcionó", full:true, rows:3, ph:"Actividades que resultaron, participación del grupo, logros…"},
    {id:"reg_cambiar", label:"Qué cambiaría", full:true, rows:3, ph:"Tiempos, consignas, materiales…"},
    {id:"reg_notas", label:"Ajustes para la próxima clase", full:true, rows:3, ph:"Qué retomar, qué reforzar, a qué prestar atención…"}
  ]},
  {t:"Formato del documento", d:"Encabezado con el logo de la escuela, secciones y orden", opc:true, fields:[{type:"encabezado"}, {type:"formato"}]}
];

FORM.forEach(sec => sec.fields.forEach(f => (f.sub || [f]).forEach(g => { if (/^(inicio|desarrollo|cierre|ficha|etapa\d|sc\d+_a)$/.test(g.id || "")) g.banco = true; })));
const AUTO_IDS = [];
const ALL_IDS = [];
FORM.forEach(s => s.fields.forEach(f => (f.sub || [f]).forEach(g => { if (g.id) { ALL_IDS.push(g.id); if (g.auto) AUTO_IDS.push(g.id); } })));
const KEEP_ON_NEW = ["institucion","docente","coformador","ciclo","lugar","semanas","clasesSemana","nclases","tiempo","dias","horas"];
const STORE_KEY = "planificador-clases-v2";

const EXAMPLE = {materia:"fisica", anio:"8", curso:"8.º A", tema:"Leyes de Newton", tiempo:"80 minutos", caracter:"Desarrollo"};
/* Versión 128: un dato de la planificación para llenar otro formulario. Mientras se ve el ejemplo, lo que sigue
   igual al ejemplo no se copia (el curso nuevo no arranca con «8.º A» ni Física); lo que escribió el docente, sí. */
function valPlan(id){ const v = val(id); return state.example && Object.prototype.hasOwnProperty.call(EXAMPLE, id) && v === EXAMPLE[id] ? "" : v; }

/* ============================================================
   Utilidades
   ============================================================ */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const val = id => ($(id)?.value || "").trim();
const fill = (arr, t) => arr.map(s => gramFill(s, t));
const toList = arr => arr.map(s => "- " + s).join("\n");
const STOP = new Set(["para","sobre","entre","desde","como","clase","tema","unidad","introduccion","nocion","nociones","concepto","conceptos","primera","segunda","tercera","parte","cual","cuales"]);

function temaWords(tema){
  return norm(tema).split(/[^a-z0-9ñ]+/).filter(w => w.length > 3 && !STOP.has(w)).map(w => w.length > 5 ? w.slice(0, 5) : w);
}
function score(text, words){
  const n = norm(text);
  return words.reduce((acc, w) => acc + (n.includes(w) ? 1 : 0), 0);
}
function labelOf(id){
  const el = $(id);
  return el && el.value ? el.options[el.selectedIndex].text : "";
}
function fmtFecha(v){
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
}
function minutos(txt){
  const s = norm(txt);
  if (!s) return null;
  let m = s.match(/(\d+)\s*(?:modulos?|horas? catedra|hs? catedra)\s*(?:de)?\s*(\d+)/);
  if (m) return (+m[1]) * (+m[2]);
  /* «7:30 a 8:50»: lo que va de una hora a la otra */
  m = s.match(/\b(\d{1,2})[:.]([0-5]\d)\s*(?:hs?)?\s*(?:a|-|hasta)\s*(?:las\s*)?(\d{1,2})[:.]([0-5]\d)/);
  if (m && (+m[3]) * 60 + (+m[4]) > (+m[1]) * 60 + (+m[2])) return (+m[3]) * 60 + (+m[4]) - (+m[1]) * 60 - (+m[2]);
  /* «1 hora 20 minutos», «1 h 20», «1:20 h», «2 módulos» (de 40 minutos), «una hora y media» */
  m = s.match(/(\d+)\s*(?:h|hs|horas?)\s*(?:y|con)?\s*(\d+)\s*(?:m|min|minutos?)?\b/) || s.match(/\b(\d):([0-5]\d)\b/);
  if (m) return (+m[1]) * 60 + (+m[2]);
  m = s.match(/\b(\d+|un|una|dos|tres|cuatro)\s*(?:modulos?|horas? catedra|hs? catedra)\b/);
  if (m) return (+m[1] || ({un:1, una:1, dos:2, tres:3, cuatro:4})[m[1]]) * 40;
  m = s.match(/\b(\d+|una|dos|tres)\s*(?:h|hs|horas?)\s*y media\b/);
  if (m) return (+m[1] || ({una:1, dos:2, tres:3})[m[1]]) * 60 + 30;
  m = s.match(/(\d+(?:[.,]\d+)?)\s*(?:h|hs|hora|horas)\b/);
  if (m) return Math.round(parseFloat(m[1].replace(",", ".")) * 60);
  m = s.match(/(\d+)/);
  return m ? +m[1] : null;
}
function reparto(total){
  if (!total || total < 20) return null;
  const r5 = x => Math.max(5, Math.round(x / 5) * 5);
  const ini = r5(total * 0.2), cie = r5(total * 0.2);
  const des = total - ini - cie;
  return des > 0 ? {ini, des, cie} : null;
}

/* ============================================================
   Saberes y contenidos
   ============================================================ */
function autoSaberesBase(lista, tema){
  const words = temaWords(tema);
  if (!words.length) return [];
  const pun = lista.map((item, i) => { const c = item.indexOf(":"); return {i, s: score(item, words) + (c > 0 ? score(item.slice(0, c), words) : 0)}; });
  const mejor = Math.max(0, ...pun.map(x => x.s));
  return pun
    .filter(x => x.s > 0 && (x.s === mejor || (mejor < 3 && x.s >= mejor - 1 && words.length === 1)))
    .sort((a, b) => b.s - a.s)
    .slice(0, 2)
    .map(x => x.i)
    .sort((a, b) => a - b);
}
function contenidosDesdeBase(saberes, tema){
  const items = [];
  saberes.forEach(line => {
    line.replace(/\.\s*$/, "").split(/\.\s+/).forEach(sent => {
      const c = sent.indexOf(":");
      const body = c > -1 ? sent.slice(c + 1) : sent;
      const parts = body.split(",").map(s => s.trim()).filter(Boolean);
      const last = parts.pop();
      if (last){
        const yy = last.split(/\s+(?:y|e)\s+/);
        if (yy.length === 2 && yy[0].trim().split(/\s+/).length === 2 && /^[a-záéíóúñ]+(al|ico|ica|ivo|iva|ado|ada|ar|ino|ina|ano|ana|ente|ante)$/.test(yy[1].trim())) yy[1] = yy[0].trim().split(/\s+/)[0] + " " + yy[1].trim();
        parts.push(...yy);
      }
      items.push(...parts.map(p => p.trim()).filter(Boolean));
    });
  });
  const seen = new Set();
  const unicos = items.filter(x => { const k = norm(x); if (seen.has(k)) return false; seen.add(k); return true; });
  const words = temaWords(tema);
  const ordenados = unicos.map((x, i) => ({x, i, s: score(x, words)}))
    .sort((a, b) => (b.s > 0) - (a.s > 0) || a.i - b.i)
    .map(o => o.x);
  let lista = ordenados.slice(0, 7).map(cap);
  if (tema && words.length && !unicos.some(x => score(x, words) > 0)) lista = [cap(tema), ...lista.slice(0, 6)];
  return lista.length ? toList(lista) : "";
}

/* ============================================================
   Utilidades de proyecto (rúbrica, secuencia semanal, PLaNEA)
   ============================================================ */
function parseRubrica(txt){
  let rows = (txt || "").split("\n").map(l => l.trim()).filter(l => l.includes("|")).map(l => l.split("|").map(c => c.trim()));
  let head = null;
  if (rows.length && norm(rows[0][0]) === "criterio"){ head = rows[0]; rows = rows.slice(1); }
  rows = rows.filter(r => norm(r[0]) !== "criterio");
  if (!head){
    const n = Math.max(0, ...rows.map(r => r.length));
    head = n >= 5 ? ["Criterio", "Experto", "Avanzado", "Logrado", "En camino"] : ["Criterio", "Logrado", "En proceso", "Inicial"];
  }
  return {head, rows};
}
function parseSemanal(txt){
  return (txt || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => {
    const m = l.match(/^Semanas?\s*([0-9][0-9\sya,-]*?)\s*[:|.–-]\s*(.+)$/i);
    return m ? [m[1].trim(), m[2].trim()] : ["", l.replace(/^[-•*·]\s*/, "")];
  });
}
function semanalGenerica(N, t){
  const Q = ["¿De qué se va a tratar nuestro proyecto?",
    `¿Qué sabemos sobre ${t} y qué necesitamos averiguar?`,
    "¿Cómo nos organizamos para resolver el desafío?",
    `¿Qué información encontramos sobre ${t}?`,
    "¿Cómo construimos el producto final?",
    "¿Cómo comunicamos lo que aprendimos?"];
  const Qb = [Q[0], Q[1], Q[2],
    `¿Qué preguntas sobre ${t} nos faltan responder y cómo sintetizamos lo encontrado?`,
    "¿Qué ajustes necesita el producto antes de presentarlo?", Q[5]];
  const sem = etapasSemanas(N), out = [];
  for (let w = 1; w <= N; w++){
    const cub = sem.map((r, i) => i).filter(i => sem[i][0] <= w && w <= sem[i][1]);
    const ini = cub.filter(i => sem[i][0] === w);
    out.push(`Semana ${w}: ` + (ini.length ? ini.map(i => Q[i]).join(" ") : Qb[cub[cub.length - 1]]));
  }
  return out.join("\n");
}
const sinPunto = x => (x || "").trim().replace(/\.$/, "");
function contItems(c){
  const txt = (c || "").replace(/•/g, " ").replace(/\s+/g, " ").trim();
  const parts = txt.split(/\.\s+/).map(sinPunto).filter(Boolean);
  if (parts.length > 1 && !/\.$/.test(txt)) parts.pop();
  return parts;
}
const lcFirst = x => x ? x[0].toLowerCase() + x.slice(1) : x;
function planeaSel(){ return state.planea ? PLANEA.find(p => p.k === state.planea) || null : null; }
const planeaCita = p => `«${p.t}», PLaNEA ${PLANEA_AREAS[p.a]}, ${p.y}.º año`;

