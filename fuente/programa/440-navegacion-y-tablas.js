/* ============================================================
   Versión 57: «Atrás» también cierra el modo aula; tablas anchas alcanzables con el teclado
   ============================================================ */
function rtEstaAbierta(id){ if (id === "aula"){ const a = $("aula"); return !!a && !a.hidden; } const d = $(id); return !!(d && d.open); }
function rtCerrarUna(id){
  try { if (id === "aula") cerrarAula(); else cerrarDialogo(id); }
  catch (e) { const d = $(id); if (d && d.open && d.close) d.close(); }
}
function init67(){
  try {
    const a = $("aula"); if (!a || RT.off) return;
    new MutationObserver(() => { if (!a.hidden) rtAbrio("aula"); else rtCerro(); }).observe(a, {attributes:true, attributeFilter:["hidden"]});
  } catch (e) { registrarError("init67", e, "aviso"); }
}

/* ============================================================
   Versión 59: Entregas y constancias
   Lo que la escuela te pide entregar, con constancia de cuándo y a quién; notas formales modelo;
   bitácora de comunicaciones y lista para una visita de supervisión.
   Todo queda en el dispositivo. Nada de esto afirma qué exige la norma: lo carga cada docente.
   ============================================================ */
const ENT_KEY = "planificador-entregas-v1";
try { if (!CLAVES_RESPALDO.includes(ENT_KEY)) CLAVES_RESPALDO.push(ENT_KEY); } catch (e) { logSilencioso(e); }
try { const g = HOJA_GRUPOS.find(x => x[0] === "Gestión y convivencia"); if (g && !g[1].includes("btn-entregas")) g[1].push("btn-entregas"); } catch (e) { logSilencioso(e); }
const ENT_TABS = [["lista", "Entregas"], ["notas", "Notas"], ["bitacora", "Bitácora"], ["super", "Supervisión"]];
const ENT_TIPICAS = ["Planificación anual", "Diagnóstico inicial del grupo", "Planificación de la primera unidad", "Programa de examen", "Calificaciones del primer trimestre", "Calificaciones del segundo trimestre", "Calificaciones del tercer trimestre", "Informe de trayectorias", "PPI y adecuaciones", "Libro de temas al día"];
const ENT_CANALES = ["En persona", "WhatsApp", "Nota escrita", "Correo", "Teléfono", "Reunión"];
const ENT_BL = "__________";
const ENTUI = {tab:"lista", abierta:"", edita:false, agrega:null, hechas:false, nota:"elev", campos:{}, bor:{}}; /* bor: lo que se está escribiendo en la bitácora, solo en memoria */
const entTxt = (x, n) => typeof x === "string" ? x.slice(0, n) : "";
const entFecha = x => /^\d{4}-\d{2}-\d{2}$/.test(String(x || "")) ? String(x) : "";
const entId = () => "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function entLeer(){
  const r = leerLista(ENT_KEY, {}), o = r && typeof r === "object" && !Array.isArray(r) ? r : {};
  const items = (Array.isArray(o.items) ? o.items : []).filter(x => x && typeof x === "object" && entTxt(x.t, 160).trim()).slice(0, 300)
    .map(x => ({id:entTxt(x.id, 30) || entId(), t:entTxt(x.t, 160).trim(), esc:entTxt(x.esc, 120), vence:entFecha(x.vence), ent:entFecha(x.ent), a:entTxt(x.a, 120), obs:entTxt(x.obs, 400)}));
  const bit = (Array.isArray(o.bit) ? o.bit : []).filter(x => x && typeof x === "object" && (entTxt(x.dijo, 10) || entTxt(x.hice, 10))).slice(0, 500)
    .map(x => ({id:entTxt(x.id, 30) || entId(), f:entFecha(x.f) || hoyIso(), con:entTxt(x.con, 120), canal:ENT_CANALES.includes(x.canal) ? x.canal : ENT_CANALES[0], dijo:entTxt(x.dijo, 2000), hice:entTxt(x.hice, 2000)}));
  const sup = {}; if (o.sup && typeof o.sup === "object") ENT_SUP.forEach(s => { if (o.sup[s.k] === true) sup[s.k] = true; });
  const c = o.cfg && typeof o.cfg === "object" ? o.cfg : {};
  return {items, bit, sup, cfg:{dest:entTxt(c.dest, 160), esc:entTxt(c.esc, 160), lugar:entTxt(c.lugar, 80), cargo:entTxt(c.cargo, 120)}};
}
function entGuardar(E){ return guardarLista(ENT_KEY, E); }
function entEscuelas(){
  const s = new Set();
  try { (leerLista(LEG_KEY, {}).cargos || []).forEach(x => { if (x && x.escuela && (!x.baja || x.baja >= hoyIso())) s.add(String(x.escuela).trim()); }); } catch (e) { logSilencioso(e); }
  try { (cdatos().cursos || []).forEach(c => { if (c.escuela) s.add(String(c.escuela).trim()); }); } catch (e) { logSilencioso(e); }
  const i = val("institucion"); if (i) s.add(i.trim());
  return [...s].filter(Boolean).slice(0, 12);
}
function entDocente(){ return nombreDocente() || val("docente") || ""; }
function entHoyLargo(){ return new Date().toLocaleDateString("es-AR", {day:"numeric", month:"long", year:"numeric"}); }
function entDias(iso){ return Math.round((Date.parse(iso + "T12:00:00") - Date.parse(hoyIso() + "T12:00:00")) / 864e5); }
function entEstado(x){
  if (!x.vence) return ["Sin fecha", "dep"];
  const d = entDias(x.vence);
  if (d < 0) return [`Venció hace ${-d} ${d === -1 ? "día" : "días"}`, "no"];
  if (d === 0) return ["Vence hoy", "no"];
  return [d === 1 ? "Vence mañana" : `Vence en ${d} días`, d <= 7 ? "dep" : "si"];
}

/* «Planificación anual» → «la planificación anual»; las siglas quedan como están */
const ENT_ART = {planilla:"la", planificacion:"la", planificaciones:"las", calificaciones:"las", notas:"las", evaluacion:"la", evaluaciones:"las", secuencia:"la", diagnostico:"el", programa:"el", informe:"el", informes:"los", libro:"el", proyecto:"el", acta:"el", actas:"las", criterios:"los", ppi:"los"};
function entConArticulo(t){
  const p = t.split(" ")[0], sigla = p.length > 1 && p === p.toUpperCase(), a = ENT_ART[norm(p)];
  const s = sigla ? t : t.charAt(0).toLowerCase() + t.slice(1);
  return a ? `${a} ${s}` : `el siguiente documento: ${t}`;
}
/* En los datos del Word ya dice «A»: «A la Sra. Directora» va como «la Sra. Directora» */
function entDestino(E){ return E.cfg.dest.trim().replace(/^(a|al)\s+/i, "") || "la Dirección"; }

/* ---------- Documentos ---------- */
function entRecepcion(){ return "Recibido el ____ /____ /________\n\nFirma, aclaración y sello de quien recibe:\n\n\n______________________________"; }
function modeloElevacion(x, E){
  const doc = entDocente(), dest = entDestino(E);
  return {inst:x.esc || E.cfg.esc || val("institucion") || "", titulo:"Nota de elevación", subtitulo:x.t, faltaSub:"",
    datos:[["Lugar y fecha", `${E.cfg.lugar || "San Miguel de Tucumán"}, ${entHoyLargo()}`], ["A", dest], ["De", doc || BLANCO]],
    secs:[{h:"Nota", body:`De mi mayor consideración:\n\nMe dirijo a Ud. a fin de elevar ${entConArticulo(x.t)}${x.esc ? `, correspondiente a ${x.esc}` : ""}, para su consideración y visado.\n\nSin otro particular, saludo a Ud. atentamente.`},
      {h:"Constancia de recepción", body:entRecepcion()}], firmas:[[doc, "Firma y aclaración del docente"]]};
}
function modeloConstancia(x){
  const doc = entDocente();
  return {inst:x.esc || val("institucion") || "", titulo:"Constancia de entrega", subtitulo:x.t, faltaSub:"",
    datos:[["Documento", x.t], ["Escuela", x.esc || BLANCO], ["Docente", doc || BLANCO], ["Entregado el", x.ent ? fechaCortaIso(x.ent) : BLANCO], ["Recibió", x.a || BLANCO], ...(x.obs ? [["Observaciones", x.obs]] : [])],
    secs:[{h:"Recepción", body:"Se deja constancia de que el documento indicado fue recibido en la fecha señalada.\n\n" + entRecepcion()}], firmas:[[doc, "Docente"], ["", "Quien recibe"]]};
}
const ENT_NOTAS = [
  {k:"elev", t:"Elevar una planificación u otro documento", c:[["doc", "Qué elevás", "Ej.: la planificación anual de Física de 3.º B"]],
    f:c => `a fin de elevar ${c.doc}, para su consideración y visado.`},
  {k:"lic", t:"Pedir una licencia", c:[["motivo", "Motivo", "Ej.: razones de salud"], ["desde", "Desde", "", "date"], ["hasta", "Hasta", "", "date"], ["art", "Artículo o norma en que se encuadra (si lo sabés)", "Ej.: art. … del régimen de licencias"], ["adj", "Qué adjuntás", "Ej.: certificado médico"]],
    f:c => `a fin de solicitar licencia por ${c.motivo}, desde el ${c.desde} hasta el ${c.hasta} inclusive${c._art ? `, encuadrada en ${c._art}` : ""}.${c._adj ? ` Adjunto ${c._adj}.` : ""} Dejo a disposición las actividades previstas para los cursos a mi cargo.`},
  {k:"inas", t:"Justificar una inasistencia", c:[["fecha", "Día de la inasistencia", "", "date"], ["motivo", "Motivo", "Ej.: un problema de salud"], ["adj", "Qué adjuntás", "Ej.: certificado médico"]],
    f:c => `a fin de justificar mi inasistencia del día ${c.fecha}, debida a ${c.motivo}.${c._adj ? ` Adjunto ${c._adj}.` : ""}`},
  {k:"rec", t:"Pedir materiales, un espacio o un equipo", c:[["que", "Qué pedís", "Ej.: el laboratorio y diez multímetros"], ["para", "Para qué actividad", "Ej.: la práctica de circuitos con 4.º A"], ["cuando", "Cuándo", "Ej.: el jueves 19, en la 3.ª y 4.ª hora"]],
    f:c => `a fin de solicitar ${c.que} para ${c.para}, prevista para ${c.cuando}.`},
  {k:"reun", t:"Pedir una reunión o entrevista", c:[["tema", "Tema a tratar", "Ej.: la situación de un estudiante de 2.º B"], ["dispon", "Tu disponibilidad", "Ej.: los martes y jueves después de las 11"]],
    f:c => `a fin de solicitar una entrevista para tratar ${c.tema}. Tengo disponibilidad ${c.dispon}.`},
  {k:"desc", t:"Presentar un descargo", c:[["hecho", "Qué te observaron y cuándo", "Ej.: la observación del 5 de noviembre sobre la entrega de notas"], ["version", "Tu versión de los hechos", "Contalo con fechas y sin adjetivos", "area"], ["pido", "Qué pedís", "Ej.: que se agregue este descargo a mi legajo"]],
    f:c => `en relación con ${c.hecho}, a fin de presentar mi descargo.\n\n${c.version}\n\nPor lo expuesto, solicito ${c._pido || "que se tenga presente este descargo y se lo agregue a mi legajo"}.`},
  {k:"const", t:"Pedir una constancia", c:[["tipo", "Qué constancia", "Ej.: una constancia de servicios"], ["para", "Ante quién la vas a presentar", "Ej.: la Junta de Clasificación"]],
    f:c => `a fin de solicitar ${c.tipo}, para ser presentada ante ${c.para}.`},
  {k:"conv", t:"Informar una situación de convivencia", c:[["fecha", "Cuándo ocurrió", "", "date"], ["hecho", "Qué pasó", "Solo hechos: quiénes, dónde, qué viste u oíste", "area"], ["hice", "Qué hiciste", "Ej.: separé a los estudiantes y avisé a preceptoría", "area"]],
    f:c => `a fin de informar una situación ocurrida el ${c.fecha}.\n\n${c.hecho}\n\nAnte lo ocurrido, ${c.hice}\n\nQuedo a disposición para lo que la institución disponga según los acuerdos escolares de convivencia.`}
];
function entValoresNota(N){
  const c = {};
  N.c.forEach(([k, , , tipo]) => { const v = String(ENTUI.campos[N.k + ":" + k] || "").trim(); c["_" + k] = v; c[k] = v ? (tipo === "date" && entFecha(v) ? fechaCortaIso(v) : v) : ENT_BL; });
  return c;
}
/* Datos sin completar que la nota necesita: los optativos no dejan un renglón en blanco */
function entFaltan(N){
  const V = entValoresNota(N), lleno = Object.fromEntries(Object.keys(V).map(k => [k, "x"]));
  return N.c.filter(([k]) => !V["_" + k] && N.f({...lleno, [k]:ENT_BL, ["_" + k]:""}).includes(ENT_BL)).map(c => c[1]);
}
function entFaltaTxt(N){ const f = entFaltan(N); return f.length ? `Te falta completar: ${f.join("; ")}.` : ""; }
function entCuerpoNota(N){ return `De mi mayor consideración:\n\nMe dirijo a Ud. ${N.f(entValoresNota(N))}\n\nSin otro particular, saludo a Ud. atentamente.`; }
function entTextoNota(N, E){
  const doc = entDocente();
  return `${E.cfg.lugar || "San Miguel de Tucumán"}, ${entHoyLargo()}\n\n${E.cfg.dest || "A la Dirección"}\n${E.cfg.esc || ENT_BL}\nS / D\n\n${entCuerpoNota(N)}\n\n\n${doc || "Firma y aclaración"}\n${E.cfg.cargo || "Docente"}\nDNI: ____________\n\nRecibido el ____ /____ /________   Firma y sello: ______________`;
}
function modeloNota(N, E){
  const doc = entDocente();
  return {inst:E.cfg.esc || val("institucion") || "", titulo:"Nota", subtitulo:N.t, faltaSub:"",
    datos:[["Lugar y fecha", `${E.cfg.lugar || "San Miguel de Tucumán"}, ${entHoyLargo()}`], ["A", entDestino(E)], ["De", `${doc || BLANCO}${E.cfg.cargo ? `, ${E.cfg.cargo}` : ""}`]],
    secs:[{h:"Nota", body:entCuerpoNota(N)}, {h:"Constancia de recepción", body:entRecepcion()}], firmas:[[doc, "Firma, aclaración y DNI"]]};
}
const ENT_SUP = [
  {k:"anual", t:"Planificación anual de cada espacio", d:"Con el visado de dirección, si tu escuela lo pide.", ir:"btn-lib"},
  {k:"clases", t:"Planificaciones de unidad, secuencia o clase al día", d:"Las del período en curso.", ir:"btn-lib"},
  {k:"temas", t:"Libro de temas completo y firmado", d:"Sin días en blanco hasta la última clase dada."},
  {k:"notas", t:"Registro de calificaciones y de asistencia", d:"Coincide con lo que entregaste a preceptoría.", ir:"btn-curso"},
  {k:"diag", t:"Diagnóstico del grupo e informes", d:"El inicial y los de seguimiento."},
  {k:"ppi", t:"PPI y adecuaciones, con las firmas", d:"De cada estudiante que lo tiene.", ir:"btn-ppi"},
  {k:"eval", t:"Evaluaciones tomadas, con sus criterios", d:"Consignas, criterios o rúbricas y una muestra corregida.", ir:"btn-preg"},
  {k:"actas", t:"Actas de reuniones y de acuerdos con familias", d:"Firmadas por quienes participaron.", ir:"btn-actas"},
  {k:"carp", t:"Tu documentación: título, designación y declaración jurada", d:"Copias a mano.", ir:"btn-carpeta"}
];
function modeloSuper(E){
  return {inst:E.cfg.esc || val("institucion") || "Documento personal", titulo:"Lista para una visita de supervisión", subtitulo:"Orientativa: cada supervisión y cada escuela pueden pedir otra cosa", faltaSub:"",
    datos:[["Docente", entDocente() || BLANCO], ["Fecha", fechaCortaIso(hoyIso())]], secs:[{h:"Qué tener a mano", body:ENT_SUP.map(s => `- ${E.sup[s.k] ? "[listo] " : "[ ] "}${s.t}. ${s.d}`).join("\n")}], firmas:null};
}
function modeloBitacora(E){
  return {inst:"Documento personal", titulo:"Bitácora de comunicaciones", subtitulo:entDocente(), faltaSub:"", datos:[["Descargada el", fechaCortaIso(hoyIso())], ["Registros", String(E.bit.length)]],
    secs:E.bit.map(b => ({h:`${fechaCortaIso(b.f)} · ${b.con || "Sin nombre"} · ${b.canal}`, body:`${b.dijo ? `Me pidieron o me dijeron: ${b.dijo}` : ""}${b.dijo && b.hice ? "\n\n" : ""}${b.hice ? `Respondí o hice: ${b.hice}` : ""}`})), firmas:null};
}

/* ---------- Interfaz ---------- */
function htmlEntLista(E){
  const pend = E.items.filter(x => !x.ent).sort((a, b) => (a.vence || "9999").localeCompare(b.vence || "9999")), hechas = E.items.filter(x => x.ent).sort((a, b) => b.ent.localeCompare(a.ent));
  const escs = entEscuelas();
  const op = (k, x, t, cl) => `<button type="button" class="${cl || "linkbtn"}" data-ent="${k}" data-id="${esc(x.id)}">${t}</button>`;
  const abierta = x => ENTUI.edita ? `<form class="ent-form" data-entform="edit" data-id="${esc(x.id)}" aria-label="Cambiar ${esc(x.t)}">${htmlEntCampos("ed", x, escs)}
      <div class="cur-bar ent-ancho"><button type="submit" class="btn btn-primary btn-sm">Guardar los cambios</button><button type="button" class="btn btn-sm" data-ent="cancelar">Cancelar</button></div></form>`
    : `<div class="ent-form" role="group" aria-label="Registrar la entrega de ${esc(x.t)}"><div class="f"><label for="ent-f">Fecha de entrega</label><input type="date" id="ent-f" value="${esc(hoyIso())}" max="${esc(hoyIso())}"></div><div class="f"><label for="ent-a">A quién se la entregaste</label><input id="ent-a" maxlength="120" placeholder="Ej.: Vicedirectora Prof. Díaz"></div><div class="f ent-ancho"><label for="ent-o">Observaciones (opcional)</label><input id="ent-o" maxlength="400" placeholder="Ej.: en papel y por correo"></div>
      <div class="ent-ancho"><button type="button" class="btn btn-primary btn-sm" data-ent="guardar" data-id="${esc(x.id)}">Marcar como entregada</button></div></div>
      <div class="en-ops">${op("elevacion", x, "Descargar nota de elevación")}${op("editar", x, "Cambiar")}${op("borrar", x, "Borrar")}</div>`;
  const fila = x => {
    const [et, ek] = entEstado(x), ab = ENTUI.abierta === x.id;
    return `<li class="en-i${ab ? " en-ab" : ""}"><button type="button" class="en-b" data-ent="abrir" data-id="${esc(x.id)}" aria-expanded="${ab}">${x.vence ? htmlEntDia(x.vence) : ""}<span class="en-t"><b>${esc(x.t)}</b>${x.esc ? `<small>${esc(x.esc)}</small>` : ""}${x.vence ? `<small class="en-e en-${ek}">${esc(et)}</small>` : ""}</span></button>
      ${!x.vence && !ab ? `<div class="en-pon"><label for="env-${esc(x.id)}">Vence<span class="sr-only"> (${esc(x.t)})</span></label><input type="date" id="env-${esc(x.id)}" data-entv="${esc(x.id)}"></div>` : ""}${ab ? `<div class="en-mas">${abierta(x)}</div>` : ""}</li>`;
  };
  const d = x => entDias(x.vence), grupos = [["Vencidas", x => x.vence && d(x) < 0], ["Vencen en los próximos 7 días", x => x.vence && d(x) >= 0 && d(x) <= 7], ["Más adelante", x => x.vence && d(x) > 7], ["Sin fecha límite", x => !x.vence]];
  const alta = `<form class="ent-form" data-entform="add">${htmlEntCampos("ent", {t:"", esc:escs.length === 1 ? escs[0] : "", vence:""}, escs)}
      <div class="cur-bar ent-ancho"><button type="submit" class="btn btn-primary btn-sm">Agregar</button></div></form>`;
  const vacia = `<p>Anotá lo que cada escuela te pide y para cuándo. Al entregarlo, guardás la fecha y quién lo recibió: si después hay dudas, tenés la constancia.</p>
    <div class="en-tip"><button type="button" class="btn btn-sm btn-primary" data-ent="tipica">Cargar la lista típica del año</button><p class="hint">Son ${ENT_TIPICAS.length} entregas que suelen pedir las escuelas. Después les ponés la fecha y borrás las que no correspondan.</p></div>
    <h3 class="ent-h">Agregar una entrega</h3>${alta}`;
  if (!E.items.length) return vacia;
  return `${pend.length ? grupos.map(([t, f]) => { const L = pend.filter(f); return L.length ? `<section class="en-g"><h3 class="ent-h">${t}</h3><ul class="en-l">${L.map(fila).join("")}</ul></section>` : ""; }).join("") : `<p>No tenés entregas pendientes.</p>`}
    <details class="en-alta" data-entdet="agrega"${ENTUI.agrega ? " open" : ""}><summary>Agregar una entrega</summary>${alta}</details>
    ${hechas.length ? `<details class="ent-hechas" data-entdet="hechas"${ENTUI.hechas || !pend.length ? " open" : ""}><summary>Entregadas (${hechas.length})</summary><ul class="en-l">${hechas.map(x => `<li class="en-h"><div><b>${esc(x.t)}</b>${x.esc ? `<small>${esc(x.esc)}</small>` : ""}${x.obs ? `<small>${esc(x.obs)}</small>` : ""}
      <div class="en-ops">${op("constancia", x, "Constancia en Word")}${op("deshacer", x, "Volver a pendiente")}</div></div><p class="en-sello">${x.a ? "Recibido" : "Entregado"} <b>${esc(fechaCortaIso(x.ent))}</b>${x.a ? ` <span>${esc(x.a)}</span>` : ""}</p></li>`).join("")}</ul></details>` : ""}`;
}
/* Campos de una entrega: los mismos al agregarla (p = «ent») y al cambiarla (p = «ed») */
function htmlEntCampos(p, x, escs){
  return `<div class="f ent-ancho"><label for="${p}-t">Qué hay que entregar</label><input id="${p}-t" list="${p}-tl" maxlength="160" placeholder="Ej.: Planificación anual" value="${esc(x.t)}" required><datalist id="${p}-tl">${ENT_TIPICAS.map(t => `<option value="${esc(t)}">`).join("")}</datalist></div>
    <div class="f"><label for="${p}-e">Escuela</label><input id="${p}-e" list="${p}-el" maxlength="120" value="${esc(x.esc)}"><datalist id="${p}-el">${escs.map(t => `<option value="${esc(t)}">`).join("")}</datalist></div>
    <div class="f"><label for="${p}-v">Fecha límite</label><input type="date" id="${p}-v" value="${esc(x.vence)}"></div>`;
}
function htmlEntDia(iso){
  const f = new Date(iso + "T12:00:00"), otro = Math.abs(entDias(iso)) > 300;
  return `<span class="en-d"><b>${f.getDate()}</b> ${esc(f.toLocaleDateString("es-AR", {month:"short"}).replace(".", ""))}${otro ? ` ${f.getFullYear()}` : ""}</span>`;
}
function htmlEntNotas(E){
  const N = ENT_NOTAS.find(n => n.k === ENTUI.nota) || ENT_NOTAS[0];
  const campo = ([k, l, ph, tipo]) => { const id = `ntc-${k}`, v = ENTUI.campos[N.k + ":" + k] || ""; return `<div class="f${tipo === "area" ? " ent-ancho" : ""}"><label for="${esc(id)}">${esc(l)}</label>${tipo === "area" ? `<textarea id="${esc(id)}" rows="3" maxlength="1500" data-ntc="${k}" placeholder="${esc(ph)}">${esc(v)}</textarea>` : `<input id="${esc(id)}"${tipo === "date" ? ' type="date"' : ` maxlength="300" placeholder="${esc(ph)}"`} data-ntc="${k}" value="${esc(v)}">`}</div>`; };
  const quien = [E.cfg.dest, E.cfg.esc].filter(Boolean).join(", ");
  return `<div class="nt-dos"><div><div class="f"><label for="nt-tipo">Qué nota necesitás</label><select id="nt-tipo">${ENT_NOTAS.map(n => `<option value="${esc(n.k)}"${n.k === N.k ? " selected" : ""}>${esc(n.t)}</option>`).join("")}</select></div>
    <div class="nt-campos">${N.c.map(campo).join("")}</div>
    <details class="en-alta" data-entdet="cfg"${ENTUI.cfg == null ? (E.cfg.dest && E.cfg.esc ? "" : " open") : ENTUI.cfg ? " open" : ""}><summary><span>A quién va y quién firma${quien ? `<small id="nt-quien">${esc(quien)}</small>` : ""}</span></summary><div class="nt-campos">
      <div class="f"><label for="nt-dest">Destinatario</label><input id="nt-dest" maxlength="160" data-ntcfg="dest" value="${esc(E.cfg.dest)}" placeholder="Ej.: A la Sra. Directora Prof. Ana Ruiz"></div>
      <div class="f"><label for="nt-esc">Escuela</label><input id="nt-esc" maxlength="160" data-ntcfg="esc" list="ent-el2" value="${esc(E.cfg.esc)}"><datalist id="ent-el2">${entEscuelas().map(t => `<option value="${esc(t)}">`).join("")}</datalist></div>
      <div class="f"><label for="nt-lugar">Lugar</label><input id="nt-lugar" maxlength="80" data-ntcfg="lugar" value="${esc(E.cfg.lugar)}" placeholder="San Miguel de Tucumán"></div>
      <div class="f"><label for="nt-cargo">Tu cargo</label><input id="nt-cargo" maxlength="120" data-ntcfg="cargo" value="${esc(E.cfg.cargo)}" placeholder="Ej.: Profesor de Física, 3.º B"></div></div></details></div>
    <div><h3 class="ent-h" id="nt-prev-t">Así queda</h3><pre class="nt-prev" id="nt-prev" tabindex="0" aria-labelledby="nt-prev-t">${esc(entTextoNota(N, E))}</pre>
    <p class="nt-falta" id="nt-falta">${esc(entFaltaTxt(N))}</p>
    <div class="cur-bar"><button type="button" class="btn btn-primary btn-sm" data-ent="nota-word">Descargar en Word</button><button type="button" class="btn btn-sm" data-ent="nota-copiar">Copiar el texto</button></div><p class="cmp-est" id="nt-est" role="status"></p>
    <p class="hint">Llevá dos copias: pedí que te firmen el «Recibido» en la tuya.</p></div></div>`;
}
function htmlEntBitacora(E){
  const L = [...E.bit].sort((a, b) => b.f.localeCompare(a.f));
  const B = ENTUI.bor, form = `<form class="ent-form" data-entform="bit"><div class="f ent-ancho"><label for="bt-dijo">Qué te pidieron o te dijeron</label><textarea id="bt-dijo" rows="3" maxlength="2000">${esc(B["bt-dijo"] || "")}</textarea></div>
      <div class="f ent-ancho"><label for="bt-hice">Qué respondiste o hiciste</label><textarea id="bt-hice" rows="2" maxlength="2000">${esc(B["bt-hice"] || "")}</textarea></div>
      <div class="f"><label for="bt-con">Con quién</label><input id="bt-con" maxlength="120" placeholder="Ej.: Vicedirectora" value="${esc(B["bt-con"] || "")}"></div>
      <div class="f"><label for="bt-canal">Cómo</label><select id="bt-canal">${ENT_CANALES.map(c => `<option${c === B["bt-canal"] ? " selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
      <div class="f"><label for="bt-f">Fecha</label><input type="date" id="bt-f" value="${esc(entFecha(B["bt-f"]) || hoyIso())}" max="${esc(hoyIso())}" required></div>
      <div class="cur-bar ent-ancho"><button type="submit" class="btn btn-primary btn-sm">Guardar el registro</button></div><p class="cmp-est ent-ancho" id="bt-est" role="alert"></p></form>`;
  const nota = `<p class="hint">Escribí hechos, con fecha. Queda solo en este dispositivo y entra en tu copia de seguridad.</p>`;
  if (!L.length) return `<p>Un registro privado de lo que te piden o te dicen directivos, preceptores y familias, y de lo que respondiste.</p>${form}${nota}`;
  return `<details class="en-alta" data-entdet="bit"${ENTUI.bit || B["bt-dijo"] || B["bt-hice"] ? " open" : ""}><summary>Anotar algo nuevo</summary>${form}</details>
    <ul class="en-l en-bit">${L.map(b => `<li class="en-r">${htmlEntDia(b.f)}<div><b>${esc(b.con || "Sin nombre")}</b><small>${esc(b.canal)}</small>
      ${b.dijo ? `<p class="bt-p">${esc(b.dijo)}</p>` : ""}${b.hice ? `<p class="bt-p"><span>Tu respuesta:</span> ${esc(b.hice)}</p>` : ""}
      <div class="en-ops"><button type="button" class="linkbtn" data-ent="bit-borrar" data-id="${esc(b.id)}" aria-label="Borrar el registro del ${esc(fechaCortaIso(b.f))}${b.con ? `, ${esc(b.con)}` : ""}">Borrar</button></div></div></li>`).join("")}</ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-ent="bit-word">Descargar todo en Word</button></div>${nota}`;
}
function htmlEntSuper(E){
  let nAn = 0, nCl = 0, nCu = 0;
  try { const lib = libLeer(); nAn = lib.filter(e => e.data.modo === "anual").length; nCl = lib.length - nAn; nCu = (cdatos().cursos || []).length; } catch (e) { logSilencioso(e); }
  const dato = {anual:nAn ? `Tenés ${nAn} en Lapacho` : "En Lapacho no tenés ninguna", clases:nCl ? `Tenés ${nCl} en Lapacho` : "En Lapacho no tenés ninguna", notas:!nCu ? "En Lapacho no cargaste cursos" : "Tenés " + `${nCu} ${nCu === 1 ? "curso cargado" : "cursos cargados"}`};
  const listos = ENT_SUP.filter(s => E.sup[s.k]).length;
  return `<p class="ent-cont" role="status">${entListos(listos)}</p>
    <ul class="en-l">${ENT_SUP.map(s => `<li class="en-s"><label class="ent-chk"><input type="checkbox" data-sup="${esc(s.k)}"${E.sup[s.k] ? " checked" : ""}><span><b>${esc(s.t)}</b><small>${esc(s.d)}${dato[s.k] ? ` ${esc(dato[s.k])}.` : ""}</small></span></label>${s.ir && $(s.ir) ? `<button type="button" class="linkbtn" data-ent="ir" data-id="${esc(s.ir)}" aria-label="Abrir: ${esc(s.t)}">Abrir</button>` : ""}</li>`).join("")}</ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-ent="sup-word">Descargar la lista en Word</button><button type="button" class="btn btn-sm" data-ent="sup-limpiar">Destildar todo</button></div>
    <p class="hint tra-aviso">Lista orientativa, armada con lo que suelen pedir. No reemplaza lo que indiquen tu supervisión o tu escuela: si te avisaron qué van a mirar, guiate por eso.</p>`;
}
function entListos(n){ return n === ENT_SUP.length ? "<b>Tenés todo listo</b>" : `Tenés listas <b>${n} de ${ENT_SUP.length}</b> cosas`; }
function renderEntregasV60(){
  const P = $("ent-panel"); if (!P) return;
  const E = entLeer();
  document.querySelectorAll('[data-tabs="ent"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === ENTUI.tab)));
  /* El campo que se está escribiendo se suelta antes de redibujar: si no, avisa su cambio en medio del reemplazo y falla */
  const act = document.activeElement; if (act && P.contains(act) && act.matches("input,textarea")) act.blur();
  P.innerHTML = ENTUI.tab === "notas" ? htmlEntNotas(E) : ENTUI.tab === "bitacora" ? htmlEntBitacora(E) : ENTUI.tab === "super" ? htmlEntSuper(E) : htmlEntLista(E);
}
async function abrirEntregas(tab){
  if (!(await exigirPIN())) return;
  if (tab && ENT_TABS.some(([k]) => k === tab)) ENTUI.tab = tab;
  ENTUI.abierta = ""; ENTUI.edita = false; ENTUI.agrega = false; ENTUI.bit = tab === "bitacora"; renderEntregas(); abrirDialogo("entregas");
}
function prepararEntregas(){
  if (!$("entregas")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="entregas" aria-labelledby="entregas-t"><div class="lib-in">
    <div class="lib-head"><h2 id="entregas-t">Entregas y constancias</h2><button type="button" class="linkbtn" data-cerrar="entregas">Cerrar</button></div>
    <div class="seg tabs" role="group" aria-label="Sección" data-tabs="ent">${ENT_TABS.map(([k, n]) => `<button type="button" data-tab="${k}" aria-pressed="${k === ENTUI.tab}">${n}</button>`).join("")}</div>
    <div class="cp-panel" id="ent-panel"></div></div></dialog>`);
  const a = $("btn-actas");
  if (a && !$("btn-entregas")) a.insertAdjacentHTML("afterend", `<button type="button" role="menuitem" id="btn-entregas"><b>Entregas y constancias</b><small>Lo que te pide la escuela, con constancia; notas formales, bitácora y supervisión</small></button>`);
}
try { prepararEntregas(); } catch (e) { logSilencioso(e); }
function bindEntregas(){
  const b = $("btn-entregas"); if (b && !b.dataset.ok){ b.dataset.ok = "1"; b.addEventListener("click", () => abrirEntregas()); }
  const D = $("entregas"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  const foco = sel => { const el = D.querySelector(sel); if (el) el.focus(); };
  D.addEventListener("click", async e => {
    const tb = e.target.closest('[data-tabs="ent"] [data-tab]'); if (tb){ ENTUI.tab = tb.dataset.tab; ENTUI.abierta = ""; ENTUI.edita = false; renderEntregas(); return; }
    const a = e.target.closest("[data-ent]"); if (!a) return;
    const k = a.dataset.ent, id = a.dataset.id, E = entLeer(), x = E.items.find(i => i.id === id);
    if (k === "tipica"){ const es = entEscuelas(); ENT_TIPICAS.forEach(t => E.items.push({id:entId(), t, esc:es.length === 1 ? es[0].slice(0, 120) : "", vence:"", ent:"", a:"", obs:""})); entGuardar(E); renderEntregas(); foco("[data-entv]"); }
    else if (k === "abrir" && x){ ENTUI.abierta = ENTUI.abierta === id ? "" : id; ENTUI.edita = false; renderEntregas(); foco(`[data-ent="abrir"][data-id="${CSS.escape(id)}"]`); }
    else if (k === "editar" && x){ ENTUI.edita = true; renderEntregas(); foco("#ed-t"); }
    else if (k === "cancelar"){ ENTUI.edita = false; renderEntregas(); foco('[data-ent="editar"]'); }
    else if (k === "guardar" && x){ const f = entFecha($("ent-f").value); if (!f || f > hoyIso()){ toast("Revisá la fecha de entrega."); return; } x.ent = f; x.a = $("ent-a").value.trim().slice(0, 120); x.obs = $("ent-o").value.trim().slice(0, 400); entGuardar(E); ENTUI.abierta = ""; ENTUI.hechas = true; renderEntregas(); try { renderTuDia(); } catch (err) { logSilencioso(err); } foco(`[data-ent="constancia"][data-id="${CSS.escape(id)}"]`); toast("Entrega registrada. Podés descargar la constancia para hacerla firmar."); }
    else if (k === "deshacer" && x){
      const dato = {ent:x.ent, a:x.a, obs:x.obs}; x.ent = ""; x.a = ""; x.obs = ""; entGuardar(E); renderEntregas(); try { renderTuDia(); } catch (err) { logSilencioso(err); } foco(`[data-ent="abrir"][data-id="${CSS.escape(id)}"]`);
      toast("Volvió a pendientes.", {label:"Deshacer", fn:() => { const E2 = entLeer(), y = E2.items.find(i => i.id === id); if (!y) return; Object.assign(y, dato); entGuardar(E2); renderEntregas(); try { renderTuDia(); } catch (err) { logSilencioso(err); } }});
    }
    else if (k === "borrar" && x){ E.items = E.items.filter(i => i.id !== id); ENTUI.abierta = ""; entGuardar(E); renderEntregas(); try { renderTuDia(); } catch (err) { logSilencioso(err); } toast("Entrega borrada.", {label:"Deshacer", fn:() => { const E2 = entLeer(); E2.items.push(x); entGuardar(E2); renderEntregas(); try { renderTuDia(); } catch (err) { logSilencioso(err); } }}); const s = D.querySelector('#ent-panel .en-b, #ent-panel summary, #ent-t'); if (s) s.focus(); }
    else if (k === "elevacion" && x) bajarDoc(modeloElevacion(x, E), `nota-de-elevacion-${slug(x.t)}`, "docx", "Nota de elevación descargada.");
    else if (k === "constancia" && x) bajarDoc(modeloConstancia(x), `constancia-de-entrega-${slug(x.t)}`, "docx", "Constancia descargada.");
    else if (k === "nota-word"){ const N = ENT_NOTAS.find(n => n.k === ENTUI.nota) || ENT_NOTAS[0]; bajarDoc(modeloNota(N, E), `nota-${N.k}-${hoyIso()}`, "docx", "Nota descargada."); }
    else if (k === "nota-copiar"){ const t = $("nt-prev").textContent, s = $("nt-est"); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (err) { ok = false; } if (s) s.textContent = ok ? "Texto copiado." : "No se pudo copiar solo: seleccioná el texto y copialo."; }
    else if (k === "bit-borrar"){ const y = E.bit.find(i => i.id === id); if (!y) return; E.bit = E.bit.filter(i => i.id !== id); entGuardar(E); renderEntregas(); toast("Registro borrado.", {label:"Deshacer", fn:() => { const E2 = entLeer(); E2.bit.push(y); entGuardar(E2); renderEntregas(); }}); foco(E.bit.length ? "#ent-panel summary" : "#bt-dijo"); }
    else if (k === "bit-word") bajarDoc(modeloBitacora(E), `bitacora-${hoyIso()}`, "docx", "Bitácora descargada.");
    else if (k === "sup-word") bajarDoc(modeloSuper(E), `lista-supervision-${hoyIso()}`, "docx", "Lista descargada.");
    else if (k === "sup-limpiar"){ E.sup = {}; entGuardar(E); renderEntregas(); foco("[data-sup]"); }
    else if (k === "ir"){ const t = $(id); if (t && t.matches(USO_SEL)){ cerrarDialogo("entregas"); t.click(); } }
  });
  D.addEventListener("submit", e => {
    const f = e.target.closest("[data-entform]"); if (!f) return; e.preventDefault();
    const E = entLeer();
    if (f.dataset.entform === "add"){
      const t = $("ent-t").value.trim().slice(0, 160); if (!t){ foco("#ent-t"); return; }
      E.items.push({id:entId(), t, esc:$("ent-e").value.trim().slice(0, 120), vence:entFecha($("ent-v").value), ent:"", a:"", obs:""});
      ENTUI.agrega = true; entGuardar(E); renderEntregas(); try { renderTuDia(); } catch (err) { logSilencioso(err); } foco("#ent-t"); toast(`Agregada: ${t}.`);
    } else if (f.dataset.entform === "edit"){
      const x = E.items.find(i => i.id === f.dataset.id), t = $("ed-t").value.trim().slice(0, 160); if (!x) return; if (!t){ foco("#ed-t"); return; }
      x.t = t; x.esc = $("ed-e").value.trim().slice(0, 120); x.vence = entFecha($("ed-v").value);
      entGuardar(E); ENTUI.edita = false; renderEntregas(); try { renderTuDia(); } catch (err) { logSilencioso(err); } foco(`[data-ent="abrir"][data-id="${CSS.escape(x.id)}"]`); toast("Cambios guardados.");
    } else {
      const dijo = $("bt-dijo").value.trim(), hice = $("bt-hice").value.trim(), fch = entFecha($("bt-f").value);
      if (!dijo && !hice){ $("bt-est").textContent = "Escribí qué te pidieron o qué hiciste."; foco("#bt-dijo"); return; }
      if (!fch || fch > hoyIso()){ $("bt-est").textContent = "Revisá la fecha."; foco("#bt-f"); return; }
      E.bit.push({id:entId(), f:fch, con:$("bt-con").value.trim().slice(0, 120), canal:$("bt-canal").value, dijo:dijo.slice(0, 2000), hice:hice.slice(0, 2000)});
      ENTUI.bor = {}; ENTUI.bit = false; entGuardar(E); renderEntregas(); foco("#ent-panel summary"); toast("Registro guardado.");
    }
  });
  const cambio = e => {
    const t = e.target;
    if (t.id === "nt-tipo"){ if (ENTUI.nota === t.value) return; ENTUI.nota = t.value; renderEntregas(); foco("#nt-tipo"); return; }
    if (/^bt-/.test(t.id)){ ENTUI.bor[t.id] = t.value; return; }
    /* La fecha de la lista se guarda mientras se escribe; la entrega cambia de grupo recién al salir del campo */
    if (t.dataset.entv){ const v = entFecha(t.value); if (v && v < "2020-01-01") return; const E = entLeer(), x = E.items.find(i => i.id === t.dataset.entv); if (x && x.vence !== v){ x.vence = v; entGuardar(E); } return; }
    if (t.dataset.ntc){ ENTUI.campos[ENTUI.nota + ":" + t.dataset.ntc] = t.value; const N = ENT_NOTAS.find(n => n.k === ENTUI.nota) || ENT_NOTAS[0]; $("nt-prev").textContent = entTextoNota(N, entLeer()); $("nt-falta").textContent = entFaltaTxt(N); return; }
    if (t.dataset.ntcfg){ const E = entLeer(); E.cfg[t.dataset.ntcfg] = t.value.slice(0, 160); entGuardar(E); const N = ENT_NOTAS.find(n => n.k === ENTUI.nota) || ENT_NOTAS[0]; $("nt-prev").textContent = entTextoNota(N, entLeer()); return; }
    if (t.dataset.sup && e.type === "change"){ const E = entLeer(); if (t.checked) E.sup[t.dataset.sup] = true; else delete E.sup[t.dataset.sup]; entGuardar(E); const c = D.querySelector(".ent-cont"); if (c) c.innerHTML = entListos(ENT_SUP.filter(s => E.sup[s.k]).length); }
  };
  D.addEventListener("input", cambio); D.addEventListener("change", cambio);
  D.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.entdet; if (k) ENTUI[k] = e.target.open; }, true);
  D.addEventListener("focusout", e => {
    const t = e.target; if (!t.dataset || !t.dataset.entv || !t.value) return;
    const id = t.dataset.entv;
    setTimeout(() => {
      if (!t.isConnected || document.activeElement === t || ENTUI.tab !== "lista") return;
      const x = entLeer().items.find(i => i.id === id); if (!x || !x.vence) return;
      const a = document.activeElement, sel = !a || !D.contains(a) ? "" : a.id ? `#${CSS.escape(a.id)}` : a.dataset.ent ? `[data-ent="${a.dataset.ent}"]${a.dataset.id ? `[data-id="${CSS.escape(a.dataset.id)}"]` : ""}` : a.tagName === "SUMMARY" ? `[data-entdet="${a.parentNode.dataset.entdet}"]>summary` : "";
      const esc1 = {}; D.querySelectorAll('[data-entform="add"] input').forEach(i => { esc1[i.id] = i.value; });
      renderEntregas(); Object.entries(esc1).forEach(([k, v]) => { const i = $(k); if (i) i.value = v; });
      if (sel) foco(sel); try { renderTuDia(); } catch (err) { logSilencioso(err); }
    }, 200);
  });
  const T = $("tudia");
  if (T) T.addEventListener("click", e => { const x = e.target.closest('[data-tdact="entregas"]'); if (!x) return; e.stopPropagation(); abrirEntregas("lista"); }, true);
}
function avisosEntregas(){
  return entLeer().items.filter(x => !x.ent && x.vence && entDias(x.vence) <= 7).sort((a, b) => a.vence.localeCompare(b.vence)).slice(0, 3)
    .map(x => { const d = entDias(x.vence); return {f:x.vence, t:`Entrega${x.esc ? ` en ${x.esc}` : ""}: «${x.t}» ${d < 0 ? `venció el ${fechaCortaIso(x.vence)}` : d === 0 ? "vence hoy" : `vence el ${fechaCortaIso(x.vence)}`}.`, act:"entregas"}; });
}
function avisosDelDiaV60(){
  const av = avisosDelDiaV58();
  try { const m = avisosEntregas(); if (m.length) return [...m, ...av].slice(0, 7); } catch (e) { logSilencioso(e); }
  return av;
}
function init69(){
  try { bindEntregas(); } catch (e) { registrarError("init69", e, "aviso"); }
  try {
    const ir = tab => () => abrirEntregas(tab);
    CT_RUTAS.push(
      {id:"ent-lista", t:"Lo que tenés que entregar a la escuela", d:"Fechas límite y constancia de cada entrega.", a:ir("lista"), p:[[/(me piden|tengo que|debo) (entregar|presentar|elevar)|fecha (limite|de entrega)|entreg\w* (la |mi )?planificacion|constancia de entrega/, 8], [/(dicen|dice|dijeron) que no (la |lo )?(entregue|presente)|no (figura|consta) (que|la entrega)/, 12]]},
      {id:"ent-notas", t:"Escribir una nota formal a dirección", d:"Elevación, licencia, inasistencia, pedido de recursos, descargo.", a:ir("notas"), p:[[/nota (de elevacion|formal|a (la )?direccion|al director|a la directora)|como (escribo|redacto|hago) (una |la )?nota|descargo|llamado de atencion|me (observaron|sancionaron|apercibieron)/, 8]]},
      {id:"ent-bit", t:"Dejar registro de lo que te dijeron", d:"Bitácora privada de comunicaciones con directivos y familias.", a:ir("bitacora"), p:[[/dejar (registro|constancia|asentado)|me (dijo|dijeron|pidio|pidieron) (de palabra|verbalmente|por whatsapp)|bitacora|quedar cubiert\w*/, 7]]},
      {id:"ent-super", t:"Viene la supervisión", d:"Lista de lo que conviene tener a mano.", a:ir("super"), p:[[/supervis\w*|inspecci\w*|visita de (la )?direccion|me van a (observar|visitar)/, 7]]}
    );
  } catch (e) { logSilencioso(e); }
}

/* ============================================================
   Versión 60: selector de estilo de vista y color de acento
   Solo pone o quita dos atributos en la raíz y guarda la elección. No toca datos ni lógica.
   ============================================================ */
const EST_KEY = "planificador-estilo-v1";
const EST_ESTILOS = [["", "Lapacho (verde)"], ["minimal", "Minimalismo funcional"], ["enterprise", "Tabular empresarial"], ["bento", "Bento analítico"], ["high-density", "Alta densidad, oscuro"]];
const EST_ACENTOS = [["", "El de la planificación"], ["blue", "Azul"], ["emerald", "Esmeralda"], ["violet", "Violeta"], ["amber", "Ámbar"]];
try { if (!CLAVES_RESPALDO.includes(EST_KEY)) CLAVES_RESPALDO.push(EST_KEY); } catch (e) { logSilencioso(e); }
function estLeer(){
  let o = {};
  try { o = JSON.parse(localStorage.getItem(EST_KEY) || "{}") || {}; } catch (e) { o = {}; }
  return {estilo:EST_ESTILOS.some(([k]) => k === o.estilo) ? o.estilo : "", acento:EST_ACENTOS.some(([k]) => k === o.acento) ? o.acento : ""};
}
function estAplicar(e){
  const r = document.documentElement;
  if (e.estilo) r.setAttribute("data-estilo", e.estilo); else r.removeAttribute("data-estilo");
  if (e.acento) r.setAttribute("data-acento", e.acento); else r.removeAttribute("data-acento");
  const a = document.getElementById("aj-estilo"), b = document.getElementById("aj-acento");
  if (a) a.value = e.estilo; if (b) b.value = e.acento;
}
function estGuardar(e){ try { localStorage.setItem(EST_KEY, JSON.stringify(e)); } catch (err) { logSilencioso(err); } }
try { estAplicar(estLeer()); } catch (e) { logSilencioso(e); }
function prepararEstilos(){
  const M = document.querySelector(".menu-aj"); if (!M || document.getElementById("aj-estilo")) return;
  const tema = [...M.querySelectorAll(".aj-row")].find(x => x.querySelector("[data-tema]")) || M.querySelector(".aj-row:last-of-type");
  const op = L => L.map(([k, n]) => `<option value="${k}">${n}</option>`).join("");
  const html = `<div class="aj-row"><label for="aj-estilo">Estilo de vista</label><select id="aj-estilo">${op(EST_ESTILOS)}</select></div>
    <div class="aj-row"><label for="aj-acento"><span class="aj-acento-m" aria-hidden="true"></span>Color de acento</label><select id="aj-acento">${op(EST_ACENTOS)}</select></div>`;
  if (tema) tema.insertAdjacentHTML("afterend", html); else M.insertAdjacentHTML("beforeend", html);
}
try { prepararEstilos(); estAplicar(estLeer()); } catch (e) { logSilencioso(e); }
function init70(){
  try {
    document.addEventListener("change", ev => {
      const t = ev.target; if (!t || (t.id !== "aj-estilo" && t.id !== "aj-acento")) return;
      const e = estLeer();
      if (t.id === "aj-estilo") e.estilo = EST_ESTILOS.some(([k]) => k === t.value) ? t.value : "";
      else e.acento = EST_ACENTOS.some(([k]) => k === t.value) ? t.value : "";
      estGuardar(e); estAplicar(e);
    });
    estAplicar(estLeer());
  } catch (e) { registrarError("init70", e, "aviso"); }
}

/* ============================================================
   Versión 61: criterios del informe del 10/11/2026
   Cada regla nueva dice de dónde sale, con uno de tres rótulos:
     norma     = verificada en una fuente oficial
     confirmar = aparece en copias o en prensa: confirmala con tu escuela
     sug       = sugerencia didáctica (fuente académica)
   Ninguna bloquea: son avisos.
   ============================================================ */
const CRI_REVISION = "2026-11-10";
const CRI_ROT = {norma:["Norma verificada", "si"], confirmar:["A confirmar con tu escuela", "dep"], sug:["Sugerencia didáctica", "sug"]};
const CRI_F = {
  dc:["Diseño Curricular de Tucumán, Ciencias Naturales (Marco General)", "https://ciidept.edu.ar/rimet/archivos/disenio_y_desarrollo_curricular/05-cienciasnaturales_108pags.pdf"],
  des:["Dirección de Educación Secundaria de Tucumán", "http://www.educaciontuc.gov.ar/a/direcciones/educacion-secundaria/"],
  cal:["Calendario escolar 2026 (RM 0030/5 MEd)", "https://www.educaciontuc.gov.ar/2026/01/22/conoce-el-calendario-escolar-2026-de-tucuman/"],
  cfe311:["Res. CFE 311/16", "https://www.bnm.me.gov.ar/giga1/normas/RCFE_311-16.pdf"],
  cfe93:["Res. CFE 93/09", "https://www.bnm.me.gov.ar/giga1/normas/14505.pdf"],
  guia:["Guía de situaciones escolares complejas (RM 2452/5, 2025)", "https://www.educaciontuc.gov.ar/wp-content/uploads/2025/10/Guia-de-Orientacion-para-el-abordaje-de-Situaciones-Escolares-Complejas_Res-M-2452_5.pdf"],
  apoyo:["Ministerio de Educación de Tucumán, 04/02/2026", "https://www.educaciontuc.gov.ar/2026/02/04/educacion-ofrece-clases-de-apoyo-gratuitas-para-acreditar-materias-pendientes/"],
  gaceta:["La Gaceta, 17/12/2024", "https://www.lagaceta.com.ar/nota/1064131/politica/tucuman-restringira-celulares-escuelas-en-casos-podran-ser-utilizados.html"]
};
const CRI_NORMAS = [
  {r:"norma", t:"La nota del trimestre sale de al menos tres calificaciones y una instancia integradora.", d:"Lo establece el Régimen Académico (Res. 1224/5 MEd, Anexo II, apartado sexto), tal como lo cita el Diseño Curricular, pp. 24 y 25. «Mi curso › Notas» te avisa si a un período le faltan.", f:["dc"]},
  {r:"norma", t:"Los criterios de evaluación, calificación y acreditación se explicitan a los estudiantes en el Taller Inicial.", d:"Diseño Curricular, p. 19. Conviene dejar constancia de la fecha: podés anotarlo en «Entregas».", f:["dc"]},
  {r:"norma", t:"La nota de una propuesta multidisciplinar cuenta como una de las tres del trimestre en cada espacio que participa.", d:"Diseño Curricular, pp. 20 y 25. Los seminarios y jornadas multidisciplinares son de cursado obligatorio.", f:["dc"]},
  {r:"norma", t:"La evaluación incluye devoluciones que reconozcan avances y nuevas actividades para superar dificultades.", d:"Diseño Curricular, p. 25.", f:["dc"]},
  {r:"norma", t:"Seminarios temáticos intensivos: una semana por trimestre, obligatorios.", d:"Sobre educación ambiental, salud, derechos humanos, educación sexual y memoria. Diseño Curricular, p. 19.", f:["dc"]},
  {r:"norma", t:"Diciembre y febrero-marzo son instancias de apoyo y de evaluación en proceso.", d:"Las expectativas, los criterios y las fechas se comunican con claridad a estudiantes y familias (Res. CFE 93/09). En febrero de 2026 el Ministerio dictó clases de apoyo para acreditar espacios pendientes.", f:["cfe93", "apoyo"]},
  {r:"norma", t:"El PPI se acuerda con la familia y el equipo, se apoya en el diseño curricular, se revisa periódicamente y se escribe en lenguaje claro.", d:"Res. CFE 311/16, art. 17. No es un currículum paralelo. «PPI» tiene una lista para controlarlo.", f:["cfe311"]},
  {r:"norma", t:"Calendario 2026: clases del 3 de marzo al 18 de diciembre; receso de invierno del 13 al 24 de julio.", d:"RM 0030/5 y 409/5 (MEd). Es el que usa Lapacho para contar tus clases. El calendario 2027 todavía no está publicado.", f:["cal"]},
  {r:"norma", t:"El Régimen Académico de secundaria son las resoluciones 1222/5, 1223/5 y 1224/5 (MEd), de 2011.", d:"La 1224/5 regula evaluación, calificación, acreditación y promoción. Hay una rectificación (0534/5) y una ampliación sobre promoción (2642/5). Pedí los textos completos en la secretaría de tu escuela.", f:["des"]},
  {r:"norma", t:"Los acuerdos escolares de convivencia se socializan y se reajustan en el Taller Inicial.", d:"Diseño Curricular, p. 19. Para situaciones complejas hay una guía oficial del Gabinete Pedagógico Interdisciplinario.", f:["dc", "guia"]},
  {r:"confirmar", t:"Escala de 1 a 10 y aprobación con 6.", d:"Figura en una copia no oficial de la Res. 1224/5. En Lapacho la escala y la nota de aprobación se cambian en «Mi curso › Datos del curso».", f:[]},
  {r:"confirmar", t:"Un mismo curso no puede tener más de dos evaluaciones el mismo día.", d:"Figura en una copia no oficial de la Res. 1224/5. Antes de fijar una fecha, consultá el calendario de evaluaciones del curso en preceptoría.", f:[]},
  {r:"confirmar", t:"Si faltás, avisá a tu superior dentro de las dos primeras horas y presentá el formulario dentro de las 24 horas.", d:"Figura en compilaciones del régimen de licencias (Decreto 505/14 y modificatorias), no en un texto oficial que hayamos podido leer. No encontramos el plazo general para presentar certificados.", f:[]},
  {r:"confirmar", t:"Celulares: se permiten como herramienta pedagógica, por salud o discapacidad, o ante una emergencia.", d:"Ley provincial 9.852 (2024), según la prensa. Cada escuela lo regula en sus acuerdos de convivencia: si una actividad usa el celular, que figure ahí.", f:["gaceta"]},
  {r:"confirmar", t:"Cuántos espacios pendientes permiten promocionar y qué asistencia mínima se exige.", d:"No lo encontramos en ningún texto oficial. Lapacho no fija esos topes: pedí el Régimen Académico vigente en secretaría.", f:[]},
  {r:"confirmar", t:"Formato, apartados y plazo de entrega de la planificación.", d:"No encontramos ninguna norma provincial que los fije: los define cada escuela. Anotá los plazos de la tuya en «Entregas».", f:[]}
];
function criChip(r){ const R = CRI_ROT[r]; return R ? `<span class="der-k cri-k ${R[1]}">${R[0]}</span>` : ""; }
function criFuentes(ids){ return ids.length ? `<small class="cri-f">Fuente: ${ids.map(i => `<a href="${esc(CRI_F[i][1])}" target="_blank" rel="noopener">${esc(CRI_F[i][0])}</a>`).join(" · ")}</small>` : ""; }

/* ---------- 1. Entregas y constancias › Normas ---------- */
try { if (!ENT_TABS.some(([k]) => k === "normas")) ENT_TABS.push(["normas", "Normas"]); } catch (e) { logSilencioso(e); }
try { const t = "Criterios de evaluación comunicados a los estudiantes (Taller Inicial)"; if (!ENT_TIPICAS.includes(t)) ENT_TIPICAS.splice(1, 0, t); } catch (e) { logSilencioso(e); }
try { const s = document.querySelector('[data-tabs="ent"]'); if (s && !s.querySelector('[data-tab="normas"]')) s.insertAdjacentHTML("beforeend", `<button type="button" data-tab="normas" aria-pressed="false">Normas</button>`); } catch (e) { logSilencioso(e); }
function htmlEntNormas(){
  const grupo = (r, tit, intro) => `<h3 class="ent-h">${tit}</h3><p class="hint">${intro}</p><ul class="tra-filas">${CRI_NORMAS.filter(n => n.r === r).map(n => `<li>${htmlTraAbre(n.t, "", `<p>${esc(n.d)}</p>${criFuentes(n.f)}`)}</li>`).join("")}</ul>`;
  return `${grupo("norma", "Comprobado en fuente oficial", "Podés citarlo ante la dirección con la fuente que figura en cada caso.")}
    ${grupo("confirmar", "A confirmar con tu escuela", "Aparece en copias no oficiales o en la prensa, o directamente no lo encontramos. No lo des por cierto sin preguntar.")}
    <p class="hint tra-aviso">Es lo que pudimos comprobar sobre evaluación y gestión en la secundaria de Tucumán. Lapacho no presenta como obligatorio nada que no haya leído en una fuente oficial. Revisado el ${esc(fechaCortaIso(CRI_REVISION))}.</p>`;
}
function renderEntregas(){
  if (ENTUI.tab !== "normas") return renderEntregasV60();
  const P = $("ent-panel"); if (!P) return;
  document.querySelectorAll('[data-tabs="ent"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === ENTUI.tab)));
  P.innerHTML = htmlEntNormas();
}

/* ---------- 2. Mi curso › Notas: tres calificaciones y una integradora por período ---------- */
function criEstadoPeriodo(c, p){
  const evs = evalsDe(c, p), integ = evs.some(e => /integrador/.test(norm(e.t || "")));
  const comunes = evs.length - (integ ? 1 : 0);
  return {n:evs.length, integ, ok:comunes >= 3 && integ, comunes};
}
function htmlAvisoNotas(c, p){
  const E = criEstadoPeriodo(c, p); if (E.ok) return "";
  const falta = E.comunes < 3 ? `Este período tiene ${E.comunes} ${E.comunes === 1 ? "calificación" : "calificaciones"}${E.integ ? " y la integradora" : ""}.` : "Este período ya tiene tres calificaciones, pero falta la instancia integradora.";
  return `<details class="cri-nota cri-pl"${CUR.criAb ? " open" : ""}><summary>${criChip("norma")}<b>${falta}</b></summary><p>El Régimen Académico pide que la nota del trimestre salga de al menos tres calificaciones y una instancia integradora (Res. 1224/5 MEd, Anexo II, citada en el Diseño Curricular). ${E.integ ? "" : "Cuando la cargues, poné «Integradora» en el nombre para que Lapacho la reconozca. "}Es un aviso: podés cerrar el período igual.</p></details>`;
}
function htmlNotas(c){
  const h = htmlNotasV60(c); let av = "";
  try { if (h.includes("<!--cri-->")) av = htmlAvisoNotas(c, CUR.per); } catch (e) { logSilencioso(e); }
  return h.replace("<!--cri-->", () => av);
}
function avisosCriterios(){
  const hoy = hoyIso(), d = new Date(); d.setDate(d.getDate() + 10); const lim = isoDe(d), av = [];
  (cdatos().cursos || []).forEach(c => (c.periodos || []).forEach((p, k) => {
    if (!p || !p.fin || p.fin < hoy || p.fin > lim || !alumnosActivos(c).length) return;
    const E = criEstadoPeriodo(c, k); if (E.ok) return;
    av.push({f:p.fin, t:`${c.curso}: el ${nombrePeriodo(c, k)} cierra el ${fechaCortaIso(p.fin)} y tiene ${E.comunes} ${E.comunes === 1 ? "calificación" : "calificaciones"}${E.integ ? "" : ", sin integradora"}. Se piden tres y una integradora.`, act:"notas", cid:c.id});
  }));
  return av.slice(0, 2);
}
function avisosDelDiaV133(){
  const av = avisosDelDiaV60();
  try { const m = [...avisosCriterios(), ...avisosPPI311()]; if (m.length) return [...m, ...av].slice(0, 7); } catch (e) { logSilencioso(e); }
  return av;
}

document.addEventListener("click", e => { const s = e.target.closest && e.target.closest(".cri-pl summary"); if (s) CUR.criAb = !s.parentElement.open; });

/* ---------- 3. PPI: lo que pide la Res. CFE 311/16, art. 17 ---------- */
const PPI_311 = [["fam", "Lo acordé con la familia y, si corresponde, con el estudiante"], ["equipo", "Lo trabajé con el equipo de apoyo o de orientación"], ["dc", "Los saberes se apoyan en el diseño curricular del año: no es un programa aparte"], ["claro", "Está escrito en lenguaje claro, sin siglas ni términos clínicos"]];
function htmlPPI311(p){
  const c = p.ctrl && typeof p.ctrl === "object" ? p.ctrl : {};
  return `<fieldset class="ppi-311" id="ppi-311"><legend class="sr-only">Antes de darlo por terminado</legend>
    <p class="hint">Lo que pide la Res. CFE 311/16, art. 17. No sale en el documento: es para tu control. ${criChip("norma")}</p>
    ${PPI_311.map(([k, t]) => `<label class="ent-chk"><input type="checkbox" data-ppi311="${k}"${c[k] === true ? " checked" : ""}><span>${esc(t)}</span></label>`).join("")}
    <div class="f ppi-311-f"><label for="ppi-311-rev">Próxima revisión del PPI</label><input type="date" id="ppi-311-rev" data-ppi311="rev" value="${esc(/^\d{4}-\d{2}-\d{2}$/.test(String(c.rev || "")) ? c.rev : "")}"></div></fieldset>`;
}
function renderPPI(){
  renderPPIV60();
  try { const p = ppiActual(), F = $("ppi-form"); if (p && F && !$("ppi-311")) F.insertAdjacentHTML("beforeend", `<li><details class="tra-abre" data-ppig="311"${PRUI.ab[311] ? " open" : ""}><summary><b>Antes de darlo por terminado</b><small id="ppi-r-311"></small></summary><div class="tra-mas">${htmlPPI311(p)}</div></details></li>`); ppiPintar(); } catch (e) { logSilencioso(e); }
}
function avisosPPI311(){
  const hoy = hoyIso(), d = new Date(); d.setDate(d.getDate() + 7); const lim = isoDe(d);
  return ppiLeer().filter(p => p.ctrl && /^\d{4}-\d{2}-\d{2}$/.test(String(p.ctrl.rev || "")) && p.ctrl.rev <= lim && p.ctrl.rev >= adSuma(hoy, 0, -1)).slice(0, 2)
    .map(p => ({f:p.ctrl.rev, t:`Toca revisar un PPI${p.v.curso ? ` de ${p.v.curso}` : ""} (${fechaCortaIso(p.ctrl.rev)}).`, act:"ppi311"}));
}

/* ---------- 4. Revisar la coherencia: reglas nuevas ---------- */
function revisarCoherenciaV124(){
  const R = revisarCoherenciaV60();
  try {
    const A = (rot, n, t, id) => R.av.push({n, t, id, rot});
    const modo = state.modo || "clase", act = norm(textoActividades()), ev = norm(textoEvaluacion()), todo = norm(ALL_IDS.map(val).join("\n"));
    const crit = itemsLista(val("criterios")), hayPlan = !!(act.trim() || ev.trim());
    if (!hayPlan && modo !== "anual") return R;
    /* Normas verificadas (Diseño Curricular de Tucumán) */
    if (modo === "anual"){
      if (val("criterios").trim() && !/(taller inicial|se comunica|se explicita|se informan?|se dan a conocer|se presentan? a los estudiantes)/.test(norm(val("criterios") + "\n" + val("taller")))) A("norma", "info", "El Diseño Curricular (p. 19) pide explicitar a los estudiantes, en el Taller Inicial, los criterios de evaluación, calificación y acreditación. Agregá una línea que diga cuándo y cómo se los comunicás.", $("taller") ? "taller" : "criterios");
      if (!/(educacion sexual|\besi\b|ambient|memoria|derechos humanos|seminario|educacion vial|malvinas|salud)/.test(todo)) A("norma", "info", "La planificación anual no menciona ningún eje transversal. El Diseño Curricular (p. 19) prevé seminarios temáticos intensivos por trimestre: educación ambiental, salud, derechos humanos, educación sexual y memoria.", $("transv") ? "transv" : "contenidos");
    }
    if (ev.trim() && !/(devoluc|retroaliment|reajust|recuper|rehacer|reescrib|corrig|revis(an|en|ar|ion)|mejor(an|en|ar))/.test(ev + " " + act)) A("norma", "info", "No se prevé una devolución ni una actividad para quienes no lleguen. El Diseño Curricular (p. 25) pide que la evaluación incluya devoluciones que reconozcan avances y nuevas actividades para superar dificultades.", "formativa");
    if (modo === "proyecto" && Array.isArray(state.integra) && state.integra.length) A("norma", "info", "Este proyecto integra otros espacios. Según el Diseño Curricular (pp. 20 y 25), la nota de una propuesta multidisciplinar cuenta como una de las tres del trimestre en cada espacio que participa: acordá con tus colegas cómo se califica.", "aportes");
    if (/(fisic|quimic|biolog|natural)/.test(norm(val("materia"))) && modo !== "clase" && modo !== "anual" && act.trim()){
      const falta = [[/(hipotes|anticip|predic|que creen que|que pasaria)/, "una hipótesis o anticipación"], [/(medi|registr|dato|tabla|observ)/, "el registro de datos u observaciones"], [/(model|analog|esquema|represent|simula|grafic)/, "el uso de un modelo o una representación"], [/(argument|justific|fundament|debat|conclu|evidencia)/, "una instancia para argumentar con evidencia"]].filter(([re]) => !re.test(act + " " + ev)).map(x => x[1]);
      if (falta.length >= 2) A("norma", "info", `Para Ciencias Naturales el Diseño Curricular (pp. 32 a 51) propone trabajar con preguntas investigables, hipótesis, datos, modelos y argumentación. Acá no aparece: ${falta.join("; ")}.`, "desarrollo");
    }
    /* Sugerencias didácticas */
    if (modo !== "clase" && modo !== "anual" && hayPlan && !/(autoevalu|coevalu|entre pares|evaluan? (a|el trabajo de) (un|sus) compa|se evaluan entre)/.test(act + " " + ev)) A("sug", "info", "No hay una instancia de autoevaluación ni de evaluación entre pares. Son dos de las cinco estrategias de evaluación formativa de Dylan Wiliam: que los estudiantes sean recurso para sus compañeros y dueños de su aprendizaje.", "formativa");
    crit.forEach(c => { const n = norm(c);
      if (/^(-\s*)?(entrega|entregar|presenta|presentar|trae|traer|completa|completar|tiene|tener)\b.{0,40}(carpeta|trabajo|tarea|cuaderno|practico|material)/.test(n)) A("sug", "info", `«${recorte(c)}» es una tarea, no un criterio. Un criterio dice qué cualidad del trabajo valorás (por ejemplo, «explica el procedimiento con el vocabulario de la unidad»). Fuente: Brookhart; Popham.`, "criterios");
      else if (/(puntualidad|conducta|comportamiento|asistencia a clase)/.test(n)) A("sug", "info", `«${recorte(c)}» valora la conducta, no el aprendizaje. Si va a contar para la nota, decilo de manera explícita y por separado. Fuente: Anijovich; Ravela.`, "criterios");
      else if (n.length > 110 && !/:/.test(c) && (norm(c).match(/(?:[;,]| y| e) (\w+)/g) || []).filter(x => bloomDeVerbo(x.replace(/^\W+(?:[ye] )?/, ""))).length > 1) A("sug", "info", `«${recorte(c)}» junta varias cualidades en un solo criterio. Separalas: cada criterio se valora por sí solo. Fuente: Brookhart.`, "criterios");
    });
    const rub = norm([val("rubrica"), val("rubrica_est")].join("\n"));
    if (rub.trim().length > 40){
      const adj = (rub.match(/\b(excelente|muy bueno|muy bien|bueno|regular|insuficiente|logrado|en proceso|no logrado|destacado|basico)\b/g) || []).length, palabras = rub.split(/\s+/).length;
      if (adj >= 4 && palabras / adj < 6) A("sug", "info", "En la rúbrica los niveles casi no cambian más que el adjetivo. Describí qué se observa en el trabajo en cada nivel, para que el estudiante sepa qué le falta. Fuente: Brookhart, How to Create and Use Rubrics.", "rubrica");
    }
    if (modo !== "anual" && act.trim().length > 120 && !/(justific|argument|fundament|disen|compar|por que|formul|investig|evalu(a|ar|en) (la|el|si)|predic|model|propon|elabor(a|ar|en) (un|una) (conclusi|explicaci|hipotes))/.test(act)) A("sug", "info", "Ninguna consigna pide justificar, comparar, diseñar o argumentar. Sumá al menos una de mayor demanda cognitiva, donde no alcance con recordar o aplicar un procedimiento. Fuente: Webb (niveles de profundidad); Stein y Smith.", "desarrollo");
    if (modo === "proyecto"){
      const t = todo, falta = [];
      if (!/(comunidad|barrio|escuela|familia|real|local|tucuman|vecin|municip)/.test(t)) falta.push("un vínculo con un problema real o cercano");
      if (!/(elig|eleg|decid|propon|opcion|votan|acuerdan)/.test(t)) falta.push("decisiones a cargo de los estudiantes");
      if (!/(borrador|devoluc|critica|revis(an|en|ar|ion)|mejor(an|en|ar)|retroaliment|ensayo)/.test(t)) falta.push("crítica y revisión antes de la entrega");
      if (falta.length) A("sug", "info", `Según el estándar de PBLWorks para el aprendizaje basado en proyectos, a este proyecto le ${falta.length > 1 ? "faltan" : "falta"} ${listaNatural(falta)}. Decilo en alguna de las etapas.`, "etapa3");
    }
    if (modo !== "clase" && hayPlan){
      const d = [["dua_imp", "implicarse (intereses, elección, colaboración)"], ["dua_rep", "acceder a la información (más de un formato)"], ["dua_acc", "mostrar lo aprendido (más de un modo de expresión)"]].filter(([id]) => $(id) && !val(id).trim());
      if (d.length && d.length < 3) A("sug", "info", `Diseño Universal para el Aprendizaje (CAST, versión 3.0): falta prever opciones para ${d.map(x => x[1]).join(" y para ")}.`, d[0][0]);
    }
  } catch (e) { registrarError("revisarCoherencia61", e, "aviso"); }
  return R;
}
function init71(){
  try {
    const D = $("ppi");
    if (D) D.addEventListener("change", e => {
      const t = e.target; if (!t || !t.dataset || !t.dataset.ppi311) return;
      const l = ppiLeer(), p = l.find(x => x.id === state.ppiSel); if (!p) return;
      p.ctrl = p.ctrl && typeof p.ctrl === "object" ? p.ctrl : {};
      if (t.dataset.ppi311 === "rev") p.ctrl.rev = /^\d{4}-\d{2}-\d{2}$/.test(t.value) ? t.value : ""; else p.ctrl[t.dataset.ppi311] = !!t.checked;
      ppiGuardar(l); ppiPintar(); try { renderTuDia(); } catch (err) { logSilencioso(err); }
    });
    const T = $("tudia");
    if (T) T.addEventListener("click", e => { const x = e.target.closest('[data-tdact="ppi311"]'); if (!x) return; e.stopPropagation(); const b = $("btn-ppi"); if (b) b.click(); }, true);
  } catch (e) { registrarError("init71", e, "aviso"); }
}

