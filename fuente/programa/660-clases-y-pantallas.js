/* ============================================================
   Versión 107 (1/12/2026): actualización mensual de diciembre
   - Mi curso › «Clases»: clases previstas según el horario del curso, dadas, perdidas (con motivo) y sin registro,
     con las horas reloj y lo que queda hasta el cierre. Se guarda en el mismo curso (c.perdidas y c.clasesOk),
     así que viaja en la copia de seguridad sin claves nuevas. Contexto normativo: Res. CFE 529/26 (190 días, 900 horas
     reloj en secundaria, día efectivo con 4 horas reloj; medidas de recuperación del art. 6, que decide cada jurisdicción).
   - Libreto: frases para pasar de un momento al otro (libretoSecs → libretoSecsV106).
   - Plan de descanso: nota de pedido desde cada salida (htmlPlanRes → htmlPlanResV106).
   - Normativa: Res. CFE 529/26 y 530/26 en los criterios, en el PPI y en «Cierre del año»; feriado nacional del 9/11/2026
     (DNU 1103/2026) en el calendario.
   ============================================================ */
LP_ICS.clases = '<rect x="3.5" y="4.5" width="17" height="16" rx="2"/><path d="M3.5 9h17M8 2.5v4M16 2.5v4"/><path d="m8 14 2 2 3.5-3.5"/><path d="M15.5 16.5l3 3M18.5 16.5l-3 3"/>';
LP_IC_ID["btn-clases"] = "clases";
LP_GR.evaluar.push("btn-clases"); LP_GR_ID["btn-clases"] = "evaluar";
const CP_MOT = [["paro", "Paro o medida de fuerza"], ["jornada", "Jornada institucional o capacitación"], ["acto", "Acto, salida o evento de la escuela"], ["clima", "Clima, corte de luz o agua, edificio"], ["licencia", "Licencia o falta docente"], ["examen", "Mesa de examen o evaluación externa"], ["otro", "Otro motivo"]];
const CP_MOT_TXT = Object.fromEntries(CP_MOT);
const CP_F = {
  r529:["Res. CFE 529/26, calendario escolar 2027", "https://bnm.educacion.gob.ar/digital/normas/RCFE_529-26.pdf"],
  r530:["Res. CFE 530/26, Educación Especial", "https://bnm.educacion.gob.ar/digital/normas/RCFE_530-26.pdf"],
  dnu1103:["Decreto 1103/2026, feriado del 9/11/2026", "https://www.argentina.gob.ar/normativa/nacional/norma-430580/texto"]
};
const cpLink = k => { const f = CP_F[k]; return f ? `<a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a>` : ""; };
const cpRot = k => criChip(k);
function cpMinBloque(h){ const a = aMin(h.ini), b = aMin(h.fin); return a != null && b != null && b > a ? b - a : 40; }
function cpHoras(min){ const h = Math.floor(min / 60), m = min % 60; return h ? `${h} h${m ? ` ${m} min` : ""}` : `${m} min`; }
/* Todas las clases previstas del curso en el año del ciclo, según su horario. En «no», los días de su horario
   que cayeron en feriado o en un día sin clases de la escuela */
function cpPrevistas(c, year){
  const K = CAL[year], ps = c.periodos || [], z = (ps[ps.length - 1] || {}).fin || "", aprox = !!K && !K.inicio && !!K.inicioAprox;
  /* sin la resolución del calendario, el año va del comienzo anunciado al fin del último período del curso */
  const C = aprox ? {inicio:K.inicioAprox, fin:K.fin || (z.slice(0, 4) === String(year) ? z : finCiclo(year))} : K; if (!C || !C.inicio || !C.fin) return null;
  if (!horTiene(c)) return {sinHorario:true, L:[]};
  const L = [], no = [], de = clDesde(c);
  for (let iso = C.inicio; iso <= C.fin; iso = lcMas(iso, 1)){
    if (de && iso < de) continue;
    const d = fechaDe(iso);
    const bl = d.getDay() ? horDe(c, iso).filter(h => +h.dia === d.getDay()) : []; if (!bl.length) continue;
    const m = sinClases(d, c.escuela);
    if (m){ if (m !== "receso invernal") no.push({iso, m, esc:!estadoCal(d)}); continue; }
    L.push({iso, min:bl.reduce((s, h) => s + cpMinBloque(h), 0), n:bl.length});
  }
  return {L, no, inicio:de > C.inicio ? de : C.inicio, fin:C.fin, aprox};
}
/* Quien toma el curso con el año empezado cuenta desde su primera clase */
function clDesde(c){ return /^\d{4}-\d{2}-\d{2}$/.test(c.clDesde || "") ? c.clDesde : ""; }
/* De dónde sale que una clase se dio: asistencia, libro de temas o la marca del docente */
function clRegistro(c){
  const R = new Map(), de = f => { if (!R.has(f)) R.set(f, {}); return R.get(f); };
  Object.entries(c.asis || {}).forEach(([f, m]) => { if (m && Object.keys(m).length) de(f).asis = true; });
  (c.temas || []).forEach(t => { if (t && t.f) de(t.f).tema = t; });
  (c.clasesOk || []).forEach(f => { de(f).ok = true; });
  return R;
}
/* La clase de hoy se cuenta cuando ya tiene registro o se marcó como perdida; hasta entonces es de las que faltan */
/* ---------- Versión 284: la licencia, de punta a punta ----------
   Lo que figura en «Mi legajo» como licencia (salvo las rechazadas) vale en toda la aplicación: esos días no hay lista, tema ni notas
   para reclamar, y la clase cuenta como perdida por licencia si no tiene registro. No se escribe nada en los cursos: si la licencia
   cambia o se borra, las clases vuelven solas. x.escuela, optativa, dice que es de una sola escuela. */
const LIC_DA = ["lactancia", "horas"]; /* con estas igual se dan clases */
let LIC_C = {s:null, L:[]};
function licLista(){
  let s = ""; try { s = localStorage.getItem(LEG_KEY) || ""; } catch (e) { logSilencioso(e); }
  if (LIC_C.s === s) return LIC_C.L;
  let L = [];
  try {
    L = (leerLista(LEG_KEY, {}).licencias || []).filter(x => x && x.estado !== "Rechazada" && fechaDe(x.desde)).map(x => ({x, l:licTodas().find(l => norm(l.n) === norm(x.tipo || "")) || licDeNombre(x.tipo)}))
      .filter(({l}) => !l || !LIC_DA.includes(l.id)).map(({x, l}) => ({id:x.id, a:x.desde, b:finLic(x, l), e:x.escuela && x.escuela !== LIC_TODAS ? deN(x.escuela) : "", x, l})).sort((p, q) => p.a.localeCompare(q.a));
  } catch (e) { logSilencioso(e); }
  LIC_C = {s, L}; return L;
}
function licEn(iso, escuela){ return licLista().find(y => iso >= y.a && iso <= y.b && (!y.e || y.e === deN(escuela))) || null; }
/* La clase perdida de ese día: la que se marcó o, si no hay registro, la de la licencia (lic:1, no está guardada) */
function perDe(c, iso){
  const p = (c.perdidas || []).find(x => x && x.f === iso); if (p) return p;
  return licEn(iso, c.escuela) && !clRegistro(c).has(iso) ? {f:iso, mot:"licencia", lic:1} : null;
}
/* Si cambia el nombre de la escuela en el curso, la licencia lo sigue */
function licRenombrar(antes, c){
  const a = deN(antes), b = deN(c.escuela); if (!a || !b || a === b || cdatos().cursos.some(x => x !== c && deN(x.escuela) === a)) return;
  const L = leerLista(LEG_KEY, {}), T = (L.licencias || []).filter(x => x && deN(x.escuela) === a); if (!T.length) return;
  T.forEach(x => { x.escuela = c.escuela.trim(); }); guardarLista(LEG_KEY, L);
}
function cpEstado(c, hoyI){
  const hoy = hoyI || hoyIso(), year = +hoy.slice(0, 4);
  let y = cicloDe(c) || year; if (!cicloDe(c)) if (!CAL[y] || hoy < cicloIni(y)) y = CAL[year - 1] && CAL[year - 1].fin ? year - 1 : year;
  const P = cpPrevistas(c, y); if (!P) return {sinCal:true, year:y};
  if (P.sinHorario) return {sinHorario:true, year:y};
  const reg = clRegistro(c), per = new Map((c.perdidas || []).filter(x => x && x.f).map(x => [x.f, x])), est = new Map();
  const dadas = [], perdidas = [], sinReg = [], fut = [], futLic = []; let hoyC; /* futLic: las que vienen y caen en una licencia */
  P.L.forEach(x => {
    const r = x.iso > hoy ? null : reg.get(x.iso), li = !r && !per.has(x.iso) && licEn(x.iso, c.escuela), p = x.iso > hoy ? null : per.get(x.iso) || (li ? {f:x.iso, mot:"licencia", lic:1} : null);
    const k = p ? "per" : r ? "dada" : x.iso < hoy ? "sin" : x.iso === hoy ? "hoy" : "fut", z = p ? {...x, p, r} : r ? {...x, r} : li ? {...x, lic:1} : x;
    est.set(x.iso, {k, x:z});
    if (k === "hoy") hoyC = z; else if (k === "fut" && z.lic) futLic.push(z); else ({per:perdidas, dada:dadas, sin:sinReg, fut})[k].push(z);
  });
  P.no.forEach(x => est.set(x.iso, {k:"no", x}));
  const prev = dadas.concat(perdidas, sinReg), enAnio = f => f >= P.inicio && f <= P.fin && f <= hoy;
  /* pérdidas y clases con registro en días que no son del horario (cambio de horario, recuperación): se muestran igual */
  const suelto = f => enAnio(f) && !["per", "dada", "sin", "hoy"].includes((est.get(f) || {}).k);
  const extra = [...per.values()].filter(p => suelto(p.f)).map(p => ({iso:p.f, min:0, n:0, p}));
  const fuera = [...reg.keys()].filter(f => suelto(f) && !per.has(f)).sort().map(f => ({iso:f, r:reg.get(f)}));
  extra.forEach(x => est.set(x.iso, {k:"per", x, fuera:true})); fuera.forEach(x => est.set(x.iso, {k:"dada", x, fuera:true}));
  const sum = A => A.reduce((s, x) => s + x.min, 0);
  return {year:y, aprox:P.aprox, inicio:P.inicio, fin:P.fin, prev:prev.length, dadas, perdidas:[...perdidas, ...extra].sort((a, b) => a.iso.localeCompare(b.iso)), nPer:perdidas.length, sinReg, hoyC, fut, futLic, no:P.no, fuera, est, reg,
    minPrev:sum(prev), minDadas:sum(dadas), minPerd:sum(perdidas), minSin:sum(sinReg), minFut:sum(fut)};
}
/* ---------- Versión 255: el año del curso, clase por clase ----------
   Cada clase del horario es un botón en el renglón de su mes; al tocarla se abre abajo qué pasó ese día.
   CL guarda la clase abierta y si se están completando de a una: solo en memoria. */
const CL = {cid:"", sel:"", rev:false, junto:null};
const CL_COR = {paro:"Paro", jornada:"Jornada institucional", acto:"Acto o salida", clima:"Clima o edificio", licencia:"Licencia o falta mía", examen:"Mesa de examen", otro:"Otro motivo"};
const CL_EST = {dada:"se dio", per:"se perdió", sin:"sin registro", hoy:"es hoy", fut:"todavía no llegó", no:"no hubo clase"};
const clN = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const clMot = p => CP_MOT_TXT[p && p.mot] ? p.mot : "otro";
function clEnLic(iso, c){ return !!licEn(iso, c.escuela); }
/* Un paro o una licencia alcanza a todas las escuelas; un acto o una jornada, a la suya */
const clAlcanza = (mot, a, b) => mot === "paro" || mot === "licencia" || deN(a.escuela) === deN(b.escuela);
const clOtros = (c, y) => cursosDeAnio(y, true).filter(o => o.id !== c.id && horTiene(o));
/* El motivo que ya se puede saber, y por qué */
function clSugerido(c, iso){
  if (clEnLic(iso, c)) return {mot:"licencia", por:"En tu legajo figura una licencia ese día."};
  for (const o of clOtros(c, +iso.slice(0, 4))){ const p = (o.perdidas || []).find(x => x && x.f === iso); if (p && clMot(p) !== "otro" && clAlcanza(p.mot, c, o)) return {mot:p.mot, por:`Es el motivo que marcaste ese día en ${o.curso || "otro curso"}.`}; }
  if ((c.ausencias || []).some(a => a && iso >= a.f && iso <= (a.h || a.f))) return {mot:"licencia", por:"Para ese día dejaste actividades porque no ibas a estar."};
  return null;
}
/* Los otros cursos que tenían clase ese día y no tienen registro */
function clJuntos(c, iso, mot){
  return clOtros(c, +iso.slice(0, 4)).filter(o => clAlcanza(mot, c, o) && ["sin", "hoy"].includes(((cpEstado(o).est || new Map()).get(iso) || {}).k));
}
/* Lo que estaba planificado para esa clase */
function clPlan(c, iso, planes){
  try { const p = lsemPlan(c, iso, planes || clPlanes(c)); return p && p.t ? p.t + (p.d ? ` (${lcFirst(p.d)})` : "") : ""; } catch (e) { logSilencioso(e); return ""; }
}
function clPlanes(c){ const L = new Map(libLeer().map(e => [e.id, e])); return (c.planes || []).map(id => L.get(id)).filter(e => e && e.data); }
function clHora(c, iso){
  const H = horDe(c, iso).filter(h => +h.dia === fechaDe(iso).getDay() && h.ini).sort((a, b) => a.ini.localeCompare(b.ini));
  return listaNatural(H.map(h => h.ini + (h.fin ? ` a ${h.fin}` : "")));
}
/* Cambia varias clases juntas y deja deshacerlo. q: «ok», «nada» o un motivo */
function clPoner(pares, q, msg, nota){
  const C = [...new Set(pares.map(x => x[0]))], antes = C.map(c => [c, c.perdidas, c.clasesOk]);
  pares.forEach(([c, f]) => {
    const p = (c.perdidas || []).find(x => x && x.f === f);
    c.perdidas = (c.perdidas || []).filter(x => x && x.f !== f); c.clasesOk = (c.clasesOk || []).filter(x => x !== f);
    if (q === "ok"){ const r = clRegistro(c).get(f); if (!r) c.clasesOk = [...c.clasesOk, f].sort(); }
    else if (q !== "nada"){ const n = nota != null ? nota : (p && p.n) || ""; c.perdidas = [...c.perdidas, {f, mot:CP_MOT_TXT[q] ? q : "otro", ...(n ? {n} : {})}].sort((a, b) => a.f.localeCompare(b.f)); }
  });
  const volver = () => antes.forEach(([c, p, k]) => { if (p) c.perdidas = p; else delete c.perdidas; if (k) c.clasesOk = k; else delete c.clasesOk; });
  if (!cguardar()){ volver(); return false; }
  toast(msg, {label:"Deshacer", fn:() => { volver(); cguardar(); CL.junto = null; clVer(); try { renderTuDia(); } catch (e) { logSilencioso(e); } }});
  return true;
}
function clVer(foco){
  if (state.tabs.cur !== "clases" || !$("cur-panel")) return;
  renderCurTab("clases"); if (!foco) return;
  const e = $("cur-panel").querySelector(foco); if (e){ e.focus({preventScroll:true}); e.scrollIntoView({block:"nearest"}); }
}
function htmlClCelda(iso, e, foco){
  const d = fechaDe(iso), abre = CL.sel === iso, q = e.k === "per" ? `se perdió: ${lcFirst(CP_MOT_TXT[clMot(e.x.p)])}` : e.k === "no" ? `no hubo clase: ${e.x.m}` : e.x.lic ? "vas a estar de licencia" : CL_EST[e.k];
  return `<button type="button" class="cla-c cla-${e.k === "fut" && e.x.lic ? "flic" : e.k}" data-cla="ver:${iso}" tabindex="${iso === foco ? 0 : -1}" aria-expanded="${abre}" aria-label="${esc(`${DIAS_SEM[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}: ${q}${iso === hoyIso() && e.k !== "hoy" ? ", hoy" : ""}${e.fuera ? ", fuera del horario" : ""}`)}"><b>${d.getDate()}</b><small>${iso === hoyIso() ? "hoy" : esc(DIAS_SEM[d.getDay()].slice(0, 2))}</small></button>`;
}
function htmlClAnio(c, E){
  const F = [...E.est.keys()].sort(), meses = [...new Set(F.map(f => f.slice(0, 7)))], hoy = hoyIso();
  const foco = E.est.has(CL.sel) ? CL.sel : F.find(f => f >= hoy) || F[F.length - 1];
  return `<div class="cla-anio">${meses.map(m => {
    const L = F.filter(f => f.slice(0, 7) === m), sin = L.filter(f => E.est.get(f).k === "sin"), nom = MESES[+m.slice(5) - 1];
    return `<div class="cla-mes"><h4 id="cla-${m}">${esc(cap(nom))}</h4><div class="cla-dias" role="group" aria-labelledby="cla-${m}">${L.map(f => htmlClCelda(f, E.est.get(f), foco)).join("")}</div>${sin.length > 1 && sin.length < E.sinReg.length ? `<button type="button" class="linkbtn cla-todo" data-cla="mes:${m}">Se dieron las ${sin.length} sin registro de ${esc(nom)}</button>` : ""}</div>${CL.sel.slice(0, 7) === m && E.est.has(CL.sel) ? htmlClDia(c, E) : ""}`;
  }).join("")}</div>`;
}
function htmlClMotivos(p, sug){
  const L = CP_MOT.map(([k]) => k), O = sug ? [sug.mot, ...L.filter(k => k !== sug.mot)] : L;
  return `<div class="cla-mot" role="group" aria-label="Motivo">${O.map(k => `<button type="button" class="chip" data-cla="poner:${k}" aria-pressed="${!!p && clMot(p) === k}">${esc(CL_COR[k])}</button>`).join("")}</div>`;
}
/* La clase abierta: qué se sabe de ese día y qué se puede marcar */
function htmlClDia(c, E){
  const iso = CL.sel, {k, x, fuera} = E.est.get(iso), h = clHora(c, iso), plan = k === "no" ? "" : clPlan(c, iso), r = x.r || {}, t = r.tema && (r.tema.tema || "").trim();
  const cab = `<div class="cla-cab"><h4 tabindex="-1" id="cla-t">${esc(cap(DIAS_SEM[fechaDe(iso).getDay()]))} ${dm(fechaDe(iso))}${h ? `<span>, ${esc(h)}</span>` : ""}</h4><button type="button" class="linkbtn" data-cla="cerrar">Cerrar</button></div>`;
  const pl = plan ? `<p>Planificado: ${esc(plan)}</p>` : "", perd = (titulo, p, sug) => `<p class="cla-q">${titulo}</p>${htmlClMotivos(p, sug)}`;
  let b = "";
  if (k === "sin" || k === "hoy"){
    const s = clSugerido(c, iso);
    b = `${pl}${s ? `<p>${esc(s.por)}</p>` : ""}<div class="cur-bar"><button type="button" class="btn btn-sm${s ? "" : " btn-primary"}" data-cla="poner:ok">Se dio</button><button type="button" class="btn btn-sm" data-cla="tema">Se dio, anotar el tema</button></div>${perd("Se perdió por:", null, s)}`;
  } else if (k === "dada"){
    const de = [r.asis && "asistencia", r.tema && "tema en el libro"].filter(Boolean);
    b = `<p>${fuera ? "Día fuera de tu horario. " : ""}${de.length ? `Cuenta como dada porque tiene ${esc(listaNatural(de))}.` : "La marcaste como dada."}</p>${t ? `<p>Tema: ${esc(t)}</p>` : pl}
      <div class="cur-bar">${t ? "" : `<button type="button" class="btn btn-sm" data-cla="tema">Anotar el tema</button>`}${de.length ? "" : `<button type="button" class="btn btn-sm" data-cla="poner:nada">Dejar sin registro</button>`}</div>
      <details class="cla-d"><summary>En realidad se perdió</summary>${perd("Motivo:", null)}</details>`;
  } else if (k === "per"){
    const J = CL.junto && CL.junto.iso === iso ? [] : clJuntos(c, iso, clMot(x.p));
    if (x.p.lic) b = `<p>En tu legajo figura una licencia ese día: cuenta como perdida.</p>${pl}<div class="cur-bar"><button type="button" class="btn btn-sm" data-cla="poner:ok">Se dio</button><button type="button" class="btn btn-sm" data-cla="tema">Se dio, anotar el tema</button></div><details class="cla-d"><summary>Se perdió por otro motivo</summary>${perd("Motivo:", x.p)}</details>`;
    else b = `${fuera ? "<p>Día fuera de tu horario.</p>" : ""}${r.asis || r.tema ? `<p>Ese día tiene ${esc(listaNatural([r.asis && "asistencia", r.tema && "un tema en el libro"].filter(Boolean)))}. Si la clase se dio, tocá «Se dio».</p>` : ""}${pl}${perd("Se perdió por:", x.p)}
      <div class="f cla-nota"><label for="cla-n">Detalle (si hace falta)</label><input id="cla-n" maxlength="120" value="${esc(x.p.n || "")}" placeholder="Por ejemplo: corte de luz en el turno"></div>
      ${J.length ? `<p class="cla-j">Ese día también tenías clase en ${esc(listaNatural(J.map(o => o.curso || "otro curso")))}, sin registro. <button type="button" class="linkbtn" data-cla="juntos">Marcar${J.length === 1 ? "la" : "las"} igual</button></p>` : ""}
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-cla="poner:ok">Se dio</button><button type="button" class="btn btn-sm" data-cla="poner:nada">${fuera ? "Quitar" : "Dejar sin registro"}</button></div>`;
  } else if (k === "fut" && x.lic) b = `<p>Vas a estar de licencia ese día.</p>${pl}<p><button type="button" class="linkbtn" data-proxy="btn-ausencia">Dejar actividades</button></p>`;
  else if (k === "fut") b = `${pl || "<p>Todavía no hay una planificación para ese día.</p>"}<p>Si ya sabés que no vas a poder darla: <button type="button" class="linkbtn" data-proxy="btn-ausencia">dejá actividades</button> o, si la escuela no tiene clases, <button type="button" class="linkbtn" data-proxy="btn-diasesc">cargá el día</button>.</p>`;
  else b = `<p>No hubo clase: ${esc(x.m)}. No cuenta entre las previstas.</p>${x.esc ? `<p><button type="button" class="linkbtn" data-proxy="btn-diasesc">Cambiarlo en «Días sin clases de tu escuela»</button></p>` : ""}`;
  const i = CL.rev ? E.sinReg.findIndex(z => z.iso === iso) : -1;
  return `<section class="cla-det" aria-labelledby="cla-t">${cab}${i > -1 && E.sinReg.length > 1 ? `<p class="hint">${E.sinReg.length === 2 ? "Quedan 2 para completar" : `Quedan ${E.sinReg.length} para completar`}. <button type="button" class="linkbtn" data-cla="saltar">Saltear esta</button></p>` : ""}${b}</section>`;
}
/* Lo que conviene resolver: licencias del legajo, meses anteriores al primer registro y clases sin completar */
function htmlClPend(c, E){
  const S = E.sinReg; if (!S.length) return "";
  const pri = [...E.reg.keys()].filter(f => f >= E.inicio && f <= E.fin).sort()[0], antes = pri ? S.filter(x => x.iso < pri) : S;
  const tarde = !clDesde(c) && antes.length > 5;
  return `<div class="cla-pend"><p><b>${clN(S.length, "clase no tiene registro", "clases no tienen registro")}.</b> Falta decir si ${S.length === 1 ? "se dio" : "se dieron"} o por qué no.</p>
    ${tarde ? `<p>${pri ? `Antes del ${esc(lcDia(pri))} no hay nada cargado. Si tomaste el curso o empezaste a usar Lapacho en esa fecha:` : "Todavía no hay asistencia ni temas en este curso. Si lo tomaste con el año empezado, elegí más abajo desde cuándo contar."}</p>` : ""}
    <div class="cur-bar">${tarde && pri ? `<button type="button" class="btn btn-sm btn-primary" data-cla="desde:${pri}">Contar desde el ${esc(dm(fechaDe(pri)))}</button>` : ""}<button type="button" class="btn btn-sm${tarde && pri ? "" : " btn-primary"}" data-cla="rev">${S.length === 1 ? "Completarla" : "Completar de a una"}</button>${S.length > 1 ? `<button type="button" class="btn btn-sm" data-cla="todas">Se dieron todas</button>` : ""}</div></div>`;
}
/* Por qué se perdieron, con las fechas para abrirlas y lo que había planificado */
function clGrupos(E){ return CP_MOT.map(([k, t]) => ({k, t, L:E.perdidas.filter(x => clMot(x.p) === k)})).filter(g => g.L.length).sort((a, b) => b.L.length - a.L.length); }
function htmlClPerdidas(c, E){
  if (!E.perdidas.length) return `<h3>Clases perdidas</h3><p class="hint">${E.prev ? "No marcaste ninguna." : "Todavía no hay."}</p>`;
  const P = clPlanes(c), T = E.perdidas.map(x => [x.iso, clPlan(c, x.iso, P)]).filter(x => x[1]);
  return `<h3>Por qué se perdieron</h3><ul class="cla-por">${clGrupos(E).map(g => `<li><b>${esc(g.t)}</b><span>${clN(g.L.length, "clase", "clases")}${g.L.some(x => x.min) ? `, ${esc(cpHoras(g.L.reduce((s, x) => s + x.min, 0)))}` : ""}</span><p>${g.L.map(x => `<button type="button" class="linkbtn" data-cla="ver:${esc(x.iso)}">${dm(fechaDe(x.iso))}</button>${x.p.n ? ` <small>${esc(x.p.n)}</small>` : ""}`).join(" ")}</p></li>`).join("")}</ul>
    ${T.length ? `<h4>Lo que había planificado</h4><ul class="cla-tem">${T.map(([f, t]) => `<li>${dm(fechaDe(f))}: ${esc(t)}</li>`).join("")}</ul>` : ""}`;
}
function htmlClCursos(c, E){
  const L = clOtros(c, E.year).map(o => [o, cpEstado(o)]).filter(([, x]) => x.est);
  return L.length ? `<h3>Tus otros cursos</h3><ul class="cla-cur">${L.map(([o, x]) => `<li><button type="button" data-cla="curso:${esc(o.id)}"><b>${esc(o.curso || "Curso sin nombre")}</b><span>${esc(nombreMateria(o.materia) || "")}</span><small>${x.prev ? `${x.dadas.length} de ${x.prev} dadas${x.sinReg.length ? `, ${x.sinReg.length} sin registro` : ""}` : "Todavía no hubo clases"}</small></button></li>`).join("")}</ul>` : "";
}
function htmlClasesCurso(c){
  if (CL.cid !== c.id) Object.assign(CL, {cid:c.id, sel:"", rev:false, junto:null});
  const E = cpEstado(c);
  if (E.sinCal) return `<p class="hint">Todavía no está cargado el calendario escolar ${E.year} en Lapacho: cuando se publique, esta pestaña cuenta tus clases sola.</p>`;
  if (E.sinHorario) return `<div class="cp-vacio"><p><b>Cargá el horario del curso</b> para que Lapacho cuente las clases previstas, las dadas y las perdidas.</p><button type="button" class="btn btn-sm btn-primary" data-act="config">Cargar el horario</button></div>`;
  if (CL.sel && !E.est.has(CL.sel)){ CL.sel = ""; CL.rev = false; }
  const quedan = E.fut.length + (E.hoyC ? 1 : 0), minQ = E.minFut + (E.hoyC ? E.hoyC.min : 0), term = hoyIso() > E.fin, Et = horEtapas(c), pis = horPista(c, E), sinFin = Et.flatMap(x => x.L).some(h => h.ini && !(minDe(h.fin) > minDe(h.ini)));
  const ley = [["dada", E.dadas.length, "dada", "dadas"], ["per", E.nPer, "perdida", "perdidas"], ["sin", E.sinReg.length, "sin registro", "sin registro"], ["fut", quedan, "por delante", "por delante"], ["flic", E.futLic.length, "en tu licencia, por delante", "en tu licencia, por delante"], ["no", E.no.length, "feriado o día sin clases", "feriados o días sin clases"]].filter(x => x[1]);
  return `<div class="cla"><div class="cla-izq">
    <p class="cla-res">${E.prev ? `${E.dadas.length ? `Diste <b>${E.dadas.length} de las ${E.prev}</b> clases` : `Hubo <b>${clN(E.prev, "clase", "clases")}</b>`} ${term ? `del ciclo ${E.year}` : clDesde(c) ? `desde el ${esc(dm(fechaDe(E.inicio)))}` : E.dadas.length ? "que hubo hasta hoy" : "hasta hoy"}${E.dadas.length ? "." : E.prev === 1 ? " y todavía no figura como dada." : " y todavía ninguna figura como dada."}` : `Todavía no hubo clases en este curso.`}</p>
    <p class="hint">${E.dadas.length ? `Son ${esc(cpHoras(E.minDadas))} reloj con el curso. ` : ""}${term ? "El ciclo ya terminó." : quedan ? `${quedan === 1 ? "Queda 1" : `Quedan ${quedan}`} hasta el ${esc(lcDiaA(E.fin))} (${esc(cpHoras(minQ))}).${E.aprox ? ` El calendario ${E.year} de Tucumán todavía no se publicó completo${CAL[E.year].receso ? `: se cuenta con lo que cargaste (${calDice(E.year)}).` : ` y falta descontar el receso de invierno, así que es un número aproximado. <button type="button" class="linkbtn" data-calir="${E.year}">Cargar el receso</button>`}` : ""}` : `No quedan más hasta el ${esc(lcDiaA(E.fin))}.`}${E.fuera.length ? ` Además hay registro en ${clN(E.fuera.length, "día que no está", "días que no están")} en tu horario.` : ""}${Et.length > 1 ? ` El horario cambió el ${esc(listaNatural(Et.slice(1).map(x => dm(fechaDe(x.d)))))}: cada clase se cuenta con el que regía ese día.` : ""}</p>
    ${pis || (E.fuera.length > 3 && E.sinReg.length > 3) ? `<div class="cla-pend"><p>${pis ? `${pis.t} el ${esc(lcDiaA(pis.f))} anotaste clases los ${esc(listaNatural(pis.W.map(d => DIAS_SEM[d] + (d === 6 ? "s" : ""))))}, que no están en tu horario. ¿Cambió en esa fecha?` : "Anotaste clases en días que no están en tu horario, y otras figuran sin registro. ¿Cambió el horario durante el año?"}</p><div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-cla="horario">Cargar el cambio de horario</button></div></div>` : ""}
    ${htmlClPend(c, E)}
    <h3 id="cla-h" tabindex="-1">El año, clase por clase</h3>
    <p class="cla-ley">${ley.map(([k, n, a, b]) => `<span><i class="cla-c cla-${k}" aria-hidden="true"></i>${clN(n, a, b)}</span>`).join("")}</p>
    ${htmlClAnio(c, E)}
    <p class="hint">Tocá una clase para ver qué pasó o cambiarlo.${sinFin ? " Los bloques de tu horario sin hora de fin cuentan 40 minutos." : ""}</p>
  </div><div class="cla-der">
    ${htmlClPerdidas(c, E)}
    ${htmlClCursos(c, E)}
    <h3>Descargar el registro</h3>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-cla="baja:pdf">PDF</button><button type="button" class="btn btn-sm" data-cla="baja:docx">Word</button></div>
    ${clOtros(c, E.year).length ? `<label class="opt"><input type="checkbox" id="cla-todos"> Con el resumen de todos tus cursos</label>` : ""}
    <details class="cla-d"><summary>Desde cuándo contar</summary><div class="f"><label for="cla-de">Doy clases en este curso desde</label><input type="date" id="cla-de" value="${esc(clDesde(c))}" min="${E.year}-01-01" max="${E.year}-12-31"></div><p class="hint">Vacío: desde el comienzo del ciclo. Sirve si tomaste el curso con el año empezado.</p></details>
    <details class="cla-d"><summary>Agregar una clase perdida fuera del horario</summary><div class="cp-add"><div class="f"><label for="cp-f">Fecha</label><input type="date" id="cp-f" max="${esc(hoyIso())}"></div><div class="f"><label for="cp-mot">Motivo</label><select id="cp-mot">${CP_MOT.map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select></div><button type="button" class="btn btn-sm" data-cla="agregar">Agregar</button></div></details>
    ${E.perdidas.length ? `<details class="cla-d"><summary>Cómo recuperar lo que se perdió</summary><ul>
        <li>${cpRot("sug")} Repasá qué saberes quedaron sin trabajar y priorizá los que sostienen lo que viene; lo accesorio puede ir como lectura o actividad breve.</li>
        <li>${cpRot("sug")} Reacomodá la secuencia en «Planificar»: Lapacho saltea los días que cargues en <button type="button" class="linkbtn" data-proxy="btn-diasesc">Días sin clases de tu escuela</button>.</li>
        <li>${cpRot("norma")} El CFE prevé que cada jurisdicción recupere días u horas perdidas con medidas como extender la jornada, readecuar el receso, ampliar el ciclo, sumar días o usar medios tecnológicos. Las decide el Ministerio o la escuela, no cada docente. ${cpLink("r529")}, art. 6.</li></ul></details>` : ""}
    <details class="cla-d"><summary>Qué dice la norma sobre los días de clase</summary>
      <p>${cpRot("norma")} Para 2027 el Consejo Federal fijó calendarios de 190 días de clase o 900 horas reloj en secundaria, y cuenta como día efectivo el que tiene al menos 4 horas reloj de actividades con estudiantes. Es una meta para el calendario de cada jurisdicción y escuela, no un mínimo de cada docente. ${cpLink("r529")}, arts. 1 y 2.</p>
      <p>${cpRot("confirmar")} Si tu escuela te pide informar las clases perdidas, preguntá en qué formato. Este registro queda solo en tu dispositivo y en tu copia de seguridad.</p></details>
  </div></div>`;
}
/* Registro para guardar o presentar */
function modeloClasesCurso(c, todos){
  const E = cpEstado(c), fe = iso => `${lcDia(iso)}/${iso.slice(0, 4)}`, secs = [];
  const datos = [["Curso", nombreCurso(c)], ["Escuela", c.escuela || ""], ["Docente", c.docente || val("docente") || ""], ["Ciclo lectivo", String(E.year || "")]].filter(x => x[1]);
  if (!E.est) secs.push({h:"Resumen", body:E.sinHorario ? "Falta cargar el horario del curso." : "Falta el calendario escolar del año."});
  else {
    if (hoyIso() <= E.fin) datos.push(["Período", `Del ${fechaCarta(E.inicio)} al ${fechaCarta(hoyIso())}`]); else datos.push(["Período", `Del ${fechaCarta(E.inicio)} al ${fechaCarta(E.fin)}`]);
    const Et = horEtapas(c); if (Et.length > 1) Et.forEach((x, i) => datos.push([i ? "" : "Horario", `${horRango(Et, i)}: ${horTexto(x.L)}`]));
    const quedan = E.fut.length + (E.hoyC ? 1 : 0);
    secs.push({h:"Resumen", tableOnly:true, table:{head:["", "Clases", "Horas reloj"], w:[4070, 2500, 2500], rows:[
      ["Previstas hasta la fecha", String(E.prev), cpHoras(E.minPrev)], ["Dadas", String(E.dadas.length), cpHoras(E.minDadas)], ["Perdidas", String(E.nPer), cpHoras(E.minPerd)],
      ...(E.sinReg.length ? [["Sin registro", String(E.sinReg.length), cpHoras(E.minSin)]] : []), ...(quedan ? [["Hasta el cierre del ciclo", String(quedan), cpHoras(E.minFut + (E.hoyC ? E.hoyC.min : 0))]] : [])]}});
    if (E.perdidas.length){
      const P = clPlanes(c), T = E.perdidas.map(x => clPlan(c, x.iso, P)), hay = T.some(Boolean);
      secs.push({h:"Clases perdidas", tableOnly:true, table:{head:["Fecha", "Motivo", ...(hay ? ["Tema previsto"] : [])], w:hay ? [2100, 3700, 3270] : [2600, 6470], rows:E.perdidas.map((x, i) => [fe(x.iso) + (x.n ? "" : " (fuera del horario)"), CP_MOT_TXT[clMot(x.p)] + (x.p.n ? `: ${x.p.n}` : ""), ...(hay ? [T[i] || "—"] : [])])}});
    }
    const mes = L => { const o = {}; L.forEach(x => { (o[x.iso.slice(0, 7)] = o[x.iso.slice(0, 7)] || []).push(+x.iso.slice(8)); }); return Object.keys(o).sort().map(k => [cap(MESES[+k.slice(5) - 1]), o[k].join(", ")]); };
    if (E.dadas.length) secs.push({h:"Clases dadas", tableOnly:true, table:{head:["Mes", "Días"], w:[2200, 6870], rows:mes(E.dadas)}});
    if (E.fuera.length) secs.push({h:"Clases dadas en días fuera del horario", tableOnly:true, table:{head:["Mes", "Días"], w:[2200, 6870], rows:mes(E.fuera)}});
    if (E.sinReg.length) secs.push({h:"Clases sin registro", lead:"Días con clase según el horario, sin asistencia ni tema cargados.", tableOnly:true, table:{head:["Mes", "Días"], w:[2200, 6870], rows:mes(E.sinReg)}});
    if (E.no.length) secs.push({h:"Feriados y días sin clases", tableOnly:true, table:{head:["Fecha", "Motivo"], w:[2600, 6470], rows:E.no.filter(x => x.iso <= hoyIso()).map(x => [fe(x.iso), cap(x.m)])}});
    if (!((secs[secs.length - 1].table || {}).rows || [1]).length) secs.pop();
    if (todos){
      const R = [c, ...clOtros(c, E.year)].map(o => [o, cpEstado(o)]).filter(([, x]) => x.est);
      secs.push({h:"Todos los cursos", tableOnly:true, table:{head:["Curso", "Escuela", "Previstas", "Dadas", "Perdidas", "Sin registro"], w:[2500, 2570, 1000, 1000, 1000, 1000], rows:R.map(([o, x]) => [nombreCurso(o), o.escuela || "", String(x.prev), String(x.dadas.length), String(x.nPer), String(x.sinReg.length)])}});
    }
    secs.push({h:"Observaciones", body:`Registro del docente, según el horario del curso y el calendario escolar ${E.year}. Se cuentan como dadas las clases con asistencia o tema cargado y las que el docente marcó.${E.aprox ? ` El calendario ${E.year} todavía no se publicó completo: las clases que faltan son aproximadas.` : ""}`});
  }
  return {inst:c.escuela || val("institucion") || "", titulo:"Registro de clases dadas y perdidas", subtitulo:nombreCurso(c), faltaSub:"", datos, secs, firmas:null};
}
/* Después de completar una clase, la que sigue; si no queda ninguna, el foco vuelve al título */
function clSeguir(c, iso){
  const S = cpEstado(c).sinReg, n = S.find(x => x.iso > iso) || S[0];
  CL.sel = n ? n.iso : ""; if (!n) CL.rev = false;
}
function clClic(c, k, f){
  const E = cpEstado(c), iso = CL.sel, dia = lcDia(iso || hoyIso());
  if (k === "ver"){ const cerrar = CL.sel === f; CL.sel = cerrar ? "" : f; CL.rev = false; CL.junto = null; clVer(cerrar ? `[data-cla="ver:${f}"]` : "#cla-t"); }
  else if (k === "cerrar"){ CL.sel = ""; CL.rev = false; clVer(`[data-cla="ver:${iso}"]`); }
  else if (k === "rev"){ CL.rev = true; CL.sel = E.sinReg[0] ? E.sinReg[0].iso : ""; clVer("#cla-t"); }
  else if (k === "saltar"){ clSeguir(c, iso); clVer("#cla-t"); }
  else if (k === "poner" && iso){
    CL.junto = null;
    if (!clPoner([[c, iso]], f, f === "ok" ? `${cap(dia)}: se dio.` : f === "nada" ? `${cap(dia)}: sin registro.` : `${cap(dia)}: se perdió, ${lcFirst(CL_COR[f])}.`)) return;
    /* si ese día faltó registro en otro curso, no se pasa a la siguiente: queda a mano marcarlo igual */
    if (CL.rev && (f === "ok" || !clJuntos(c, iso, f).length)) clSeguir(c, iso);
    clVer(CL.sel && cpEstado(c).est.has(CL.sel) ? "#cla-t" : "#cla-h");
  }
  else if (k === "juntos"){
    const p = perDe(c, iso); if (!p) return;
    const J = clJuntos(c, iso, clMot(p)); CL.junto = {iso};
    if (clPoner(J.map(o => [o, iso]), clMot(p), `${cap(dia)}: también en ${listaNatural(J.map(o => o.curso || "otro curso"))}.`, p.n || "")){ if (CL.rev) clSeguir(c, iso); clVer(CL.sel ? "#cla-t" : "#cla-h"); }
  }
  else if (k === "todas" || k === "mes"){
    const L = E.sinReg.filter(x => k === "todas" || x.iso.slice(0, 7) === f); if (!L.length) return;
    CL.sel = ""; CL.rev = false;
    if (clPoner(L.map(x => [c, x.iso]), "ok", `${clN(L.length, "clase marcada", "clases marcadas")} como ${L.length === 1 ? "dada" : "dadas"}.`)) clVer("#cla-h");
  }
  else if (k === "desde") clDesdePoner(c, f);
  else if (k === "horario") horCargar(c);
  else if (k === "tema"){
    ltAbrir(c, iso);
  }
  else if (k === "curso"){ cdatos().sel = f; cguardar(); Object.assign(CUR, {per:null, cierreP:null, entP:null, entCols:null, condAid:"", famAid:"", editTema:""}); clVer("#cla-h"); }
  else if (k === "agregar"){
    const fi = $("cp-f"), m = $("cp-mot"), v = fi ? fi.value : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)){ toast("Elegí la fecha."); if (fi) fi.focus(); return; }
    if (v > hoyIso() || v < E.inicio || v > E.fin){ toast(v > hoyIso() ? "Cargá solo clases que ya pasaron." : `Elegí un día entre el ${lcDiaA(E.inicio)} y el ${lcDiaA(E.fin)}.`); fi.focus(); return; }
    CL.sel = v; CL.rev = false; if (clPoner([[c, v]], m ? m.value : "otro", `${cap(lcDia(v))}: clase perdida agregada.`)) clVer("#cla-t");
  }
  else if (k === "baja"){ const T = $("cla-todos"); bajarDoc(modeloClasesCurso(c, !!(T && T.checked)), `clases-dadas-y-perdidas-${slug(nombreCurso(c))}`, f, f === "pdf" ? "PDF descargado." : "Registro descargado."); }
}
function clDesdePoner(c, f){
  const antes = c.clDesde; if (f) c.clDesde = f; else delete c.clDesde;
  if (!cguardar()){ c.clDesde = antes; return; }
  CL.sel = ""; CL.rev = false; clVer();
  toast(f ? `Las clases se cuentan desde el ${lcDiaA(f)}.` : "Las clases se cuentan desde el comienzo del ciclo.", {label:"Deshacer", fn:() => { if (antes) c.clDesde = antes; else delete c.clDesde; cguardar(); clVer(); }});
}
/* Flechas para recorrer las clases: a los lados, una por una; arriba y abajo, de mes en mes */
function clTecla(e){
  const b = e.target.closest && e.target.closest("#cur-panel .cla-dias [data-cla]"); if (!b) return;
  const T = [...$("cur-panel").querySelectorAll(".cla-dias [data-cla]")], i = T.indexOf(b), v = {ArrowLeft:-1, ArrowRight:1}[e.key]; let n;
  if (v) n = T[i + v]; else if (e.key === "Home") n = T[0]; else if (e.key === "End") n = T[T.length - 1];
  else if (e.key === "ArrowUp" || e.key === "ArrowDown"){
    const G = [...$("cur-panel").querySelectorAll(".cla-dias")], g = G[G.indexOf(b.parentNode) + (e.key === "ArrowUp" ? -1 : 1)], dia = x => +x.dataset.cla.slice(-2);
    if (g) n = [...g.children].reduce((a, x) => Math.abs(dia(x) - dia(b)) < Math.abs(dia(a) - dia(b)) ? x : a);
  } else return;
  e.preventDefault(); if (!n) return;
  T.forEach(x => { x.tabIndex = x === n ? 0 : -1; }); n.focus();
}
function renderCurTab(t){
  if (t !== "clases") return renderCurTabV106(t);
  state.tabs.cur = t;
  const c = cursoSel(); renderCurTop();
  if (!c) return renderCurTabV106("config");
  $("cur-panel").innerHTML = htmlClasesCurso(c);
}
/* ---------- Libreto: frases para pasar de un momento al otro ---------- */
const LB_TRANS = {
  inicio:T => [`Bueno, ya tenemos en el pizarrón lo que piensan. Ahora vamos a ponerlo a prueba con ${T}: dejen anotadas esas ideas, que al final volvemos a mirarlas.`,
    `Guarden lo que respondieron, no lo borren. Lo vamos a necesitar al final. Ahora sí, arrancamos con ${T}.`],
  desarrollo:() => ["Dejen lo que están haciendo un minuto, aunque no hayan terminado. Vamos a juntar lo que encontraron y volver a la pregunta del principio.",
    "Último tramo: terminen la oración que están escribiendo y miren al frente. Vamos a ver qué nos llevamos de hoy."],
  cierre:() => ["Antes de irse: ¿qué cambió de lo que pensaban al principio? La próxima clase arrancamos desde acá."]
};
function libretoSecs(o){
  const secs = libretoSecsV106(o);
  try {
    const T = (() => { try { return temaArt(o.tema); } catch (e) { return o.tema; } })() || "el tema";
    const pp = secs.find(s => s.h === "Paso a paso");
    const ks = (o.momentos || []).map(m => m.k);
    if (pp && pp.sub) pp.sub.forEach((s, i) => {
      const k = ks[i]; if (!k || !LB_TRANS[k] || /Para pasar|Para despedirte/.test(s.body)) return;
      const ops = LB_TRANS[k](T), f = ops[(String(o.temaClase || o.tema || "").length + i) % ops.length];
      const sig = k === "inicio" ? "Para pasar al desarrollo, podés decir:" : k === "desarrollo" ? "Para pasar al cierre, podés decir:" : "Para despedirte:";
      if (k === "cierre" || i < ks.length - 1) s.body += `\n${sig}\n- ${f}`;
    });
  } catch (e) { logSilencioso(e); }
  return secs;
}
/* ---------- Plan de descanso: nota de pedido desde cada salida ---------- */
function htmlPlanRes(P, guardado){
  const h = htmlPlanResV106(P, guardado);
  return h.replace(/(<button type="button" class="linkbtn" data-plver="(\d+)">Ver en la calculadora<\/button>)/g, (m, b, i) => `${b}<button type="button" class="linkbtn" data-plnota="${i}">Nota de pedido</button>`);
}
function modeloNotaPlan(it){
  const notas = it.lic.map(x => { const l = licPorId(x.id); return l ? modeloNotaLic(calcLic(l, x.iso, 1)) : null; }).filter(Boolean);
  if (!notas.length) return null;
  const M = notas[0];
  if (notas.length > 1){
    M.titulo = "Notas de pedido de licencia"; M.subtitulo = "";
    notas.slice(1).forEach(N => { const s = N.secs.map((x, k) => k === 0 ? {...x, pageBreak:true} : x); M.secs.push(...s); });
  }
  return M;
}
/* ---------- Normativa nueva ---------- */
CRI_F.cfe529 = CP_F.r529; CRI_F.cfe530 = CP_F.r530;
CRI_NORMAS.push(
  {r:"norma", t:"Calendario 2027: 190 días de clase o 900 horas reloj en secundaria; un día es efectivo con al menos 4 horas reloj con estudiantes.", d:"Res. CFE 529/26 (4/11/2026), arts. 1 y 2. Las provincias debían informar su calendario antes del 30/11/2026 y el CFE los publica desde diciembre. «Mi curso › Clases» te muestra tus clases dadas y perdidas.", f:["cfe529"]},
  {r:"norma", t:"Desde la serie 2028 los títulos de la educación obligatoria ya no llevan la denominación «con PPI».", d:"Res. CFE 530/26 (4/11/2026), art. 2: la trayectoria con PPI podrá figurar en un campo de texto del certificado analítico. El marco promueve la coenseñanza y las configuraciones de apoyo; la Res. CFE 311/16 sigue como antecedente.", f:["cfe530"]}
);
CI_FUENTES.res529 = CP_F.r529;
(function(){ const x = CI_FIJAS.find(f => f.t === "Calendario escolar 2027"); if (x) x.fu = "res529"; })();
CT_RUTAS.push({id:"clases", t:"Clases dadas y perdidas", d:"Cuántas clases diste, cuántas se perdieron y por qué, curso por curso.", a:ctBtn("btn-clases"), p:[[/clases? perdid\w*|perd\w* (muchas |varias )?clases|no (pude dar|di) (la )?clase|paro\w*|se suspendi\w* (la|las) clases?|cuantas clases (di|dimos|llevo|van)|horas reloj|dias efectivos|recuperar (las )?clases/, 8]]});
function abrirClasesCurso(){
  const d = cdatos();
  if (!d.cursos.length){ toast("Primero creá un curso en Mi curso."); abrirMiCurso(); return; }
  abrirMiCurso("clases");
  setTimeout(() => { try { if (state.tabs.cur !== "clases") renderCurTab("clases"); } catch (e) { logSilencioso(e); } }, 60);
}
function init120(){
  try {
    const tabs = $("cur-tabs");
    if (tabs && !tabs.querySelector('[data-tab="clases"]')){ const ref = tabs.querySelector('[data-tab="temas"]'); (ref || tabs.lastElementChild).insertAdjacentHTML("afterend", `<button type="button" data-tab="clases" aria-pressed="false">Clases</button>`); }
    /* las pestañas que se suman después del arranque (Diagnóstico y Clases) no tenían el clic de las demás */
    if (tabs) tabs.addEventListener("click", e => { const tb = e.target.closest('[data-tab="clases"], [data-tab="diag"]'); if (tb) setTab("cur", tb.dataset.tab); });
    const b = $("btn-clases"); if (b) b.addEventListener("click", abrirClasesCurso);
    const pp = $("ppi-cfe157");
    if (pp) pp.innerHTML = `<b>Norma nueva (Res. CFE 530/26):</b> desde la serie de títulos 2028 ya no se usa la denominación «con PPI»; la trayectoria con PPI podrá figurar en un campo de texto del certificado analítico (art. 2). El marco promueve la coenseñanza y las configuraciones de apoyo. ${cpLink("r530")}`;
    document.addEventListener("click", e => {
      const t = e.target;
      const pn = t.closest("[data-plnota]");
      if (pn){ const it = PL.res && PL.res.items[+pn.dataset.plnota]; const M = it && modeloNotaPlan(it); if (!M){ toast("No se pudo armar la nota."); return; }
        bajarDoc(M, `nota-pedido-licencia-${it.b.desde}`, "docx", "Nota descargada. Revisala, firmala y presentala en la dirección."); return; }
      const a = t.closest("#cur-panel [data-cla]"); if (!a) return;
      const c = cursoSel(); if (!c) return;
      const i = a.dataset.cla.indexOf(":"), k = i < 0 ? a.dataset.cla : a.dataset.cla.slice(0, i);
      clClic(c, k, i < 0 ? "" : a.dataset.cla.slice(i + 1));
    });
    document.addEventListener("keydown", clTecla);
    document.addEventListener("change", e => {
      const s = e.target, c = cursoSel(); if (!c) return;
      if (s.id === "cla-n"){ const p = (c.perdidas || []).find(x => x.f === CL.sel); if (!p) return; const v = s.value.trim(); if (v) p.n = v; else delete p.n; if (cguardar()) toast("Detalle guardado."); }
      else if (s.id === "cla-de"){ if (s.value && !s.validity.valid){ toast("Elegí una fecha de este ciclo."); return; } clDesdePoner(c, s.value); }
    });
  } catch (e) { registrarError("init120", e, "aviso"); }
}

/* ============================================================
   Versión 129: Mi curso, Carrera y Más como pantallas en el celular
   - Antes se abrían como ventanas encima de todo y tapaban la barra de abajo: para cambiar de sección
     había que tocar «Cerrar». Ahora se abren sin bloquear la barra (dialog.show en vez de showModal),
     ocupan la pantalla hasta la barra, y tocar otra sección cambia directo. «Cerrar», «Atrás» y Esc
     siguen volviendo a la sección de antes. En la computadora no cambia nada.
   - Mientras está abierta una de estas pantallas, lo de abajo queda inerte (no se alcanza con el teclado
     ni con el lector de pantalla), como pasaba con la ventana.
   - Más: «Clase sin voz» pasa a «En el aula»; «Clases dadas y perdidas» y «Cierre del año» a «Gestión y
     convivencia»; los colectivos (TESA, Exprebus y líneas urbanas) salen de Carrera y van a «Viajes y colectivos».
   ============================================================ */
const PANEL_SEC_IDS = ["micurso", "hoja"];
function esPanelSec(id){ return PANEL_SEC_IDS.includes(id) && NAV_MQ.matches && !!document.querySelector(".app.nav-app"); }
function panelSecAbierto(){ return document.querySelector("dialog.panel-sec[open]"); }
function abrirPanelSec(dlg){
  document.querySelectorAll("dialog.panel-sec[open]").forEach(d => { if (d !== dlg) d.close(); });
  const app = $("app"), t = $("toast"); if (app && t && t.parentElement !== app) app.appendChild(t);
  medirBarraPanel(); dlg.classList.add("panel-sec");
  if (!dlg.dataset.panelSec){
    dlg.dataset.panelSec = "1";
    dlg.addEventListener("close", () => { if (!panelSecAbierto()){ dlg.classList.remove("panel-sec"); inertePanelSec(false); } else dlg.classList.remove("panel-sec"); marcarTabPanel(); });
  }
  if (!dlg.open){ if (dlg.show) dlg.show(); else dlg.setAttribute("open", ""); }
  const L = dlg.querySelector(".lib-in"); if (L) L.scrollTop = 0;
  inertePanelSec(true); marcarTabPanel();
}
/* La pantalla termina donde empieza la barra: se mide la barra real (cambia con el tamaño de letra y el zoom de la app) */
function medirBarraPanel(){
  const app = $("app"), tb = $("tabbar"); if (!app || !tb) return;
  const z = parseFloat(getComputedStyle(app).zoom) || 1, r = tb.getBoundingClientRect();
  if (r.height) app.style.setProperty("--panel-abajo", `${r.bottom >= innerHeight - 1 && r.width > r.height ? r.height / z : 0}px`);
  if (r.width) app.style.setProperty("--panel-izq", `${r.left <= 1 && r.height > r.width ? r.width / z : 0}px`);
}
function cerrarPanelesSec(){ document.querySelectorAll("dialog.panel-sec[open]").forEach(d => d.close()); }
/* Lo que queda debajo de la pantalla no se puede alcanzar; la barra, los avisos y las otras ventanas sí */
function inertePanelSec(on){
  const app = $("app"); if (!app) return;
  [...app.children].forEach(n => {
    if (n.tagName === "DIALOG" || n.id === "tabbar" || n.id === "toast") return;
    if (on && !n.inert){ n.inert = true; n.dataset.inertePanel = "1"; }
    else if (!on && n.dataset.inertePanel){ n.inert = false; delete n.dataset.inertePanel; }
  });
}
function marcarTabPanel(){
  const app = $("app"), d = panelSecAbierto();
  const go = d ? (d.id === "micurso" ? "curso" : d.dataset.tipo === "carrera" ? "carrera" : "mas") : "";
  document.querySelectorAll("#tabbar button").forEach(b => {
    const ok = go ? b.dataset.go === go : !!(b.dataset.sec && app && b.dataset.sec === app.dataset.sec);
    b.setAttribute("aria-current", ok ? "page" : "false");
  });
}
/* Los colectivos pasan de Carrera a Más (los botones y lo que hacen no cambian) */
function moverColectivos(){
  const menu = document.querySelector("#m-herr [role='menu']"), cole = $("btn-cole"); if (!menu || !cole) return;
  const lin = $("btn-lineas");
  if (cole.closest("#m-herr") && (!lin || lin.closest("#m-herr"))) return;
  let g = menu.querySelector(".menu-g[data-viajes]");
  if (!g){ g = document.createElement("span"); g.className = "menu-g"; g.dataset.viajes = "1"; g.textContent = "Viajes y colectivos"; menu.appendChild(g); }
  menu.appendChild(cole); if (lin) menu.appendChild(lin);
}
function bindPanelesSec(){
  moverColectivos();
  /* Tocar Hoy o Planificar cierra la pantalla abierta; Mi curso, Carrera y Más la cambian */
  $("tabbar").addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("button"); if (!b || !panelSecAbierto()) return;
    if (b.dataset.sec){ cerrarPanelesSec(); if (b.dataset.sec === ($("app") || {}).dataset.sec) setTimeout(marcarTabPanel, 0); }
  }, true);
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !panelSecAbierto() || document.querySelector("dialog[open]:not(.panel-sec)")) return;
    const d = panelSecAbierto(); if (d){ e.preventDefault(); d.close(); }
  });
  try { NAV_MQ.addEventListener("change", () => { if (!NAV_MQ.matches) cerrarPanelesSec(); }); } catch (e) { logSilencioso(e); }
  window.addEventListener("resize", () => { if (panelSecAbierto()) medirBarraPanel(); });
}
try { LP_IC_TXT.push([/^viajes/, "colectivo"], [/^para la escuela/, "escuela"]); LP_GR_TXT.push([/^viajes/, "carrera"]); } catch (e) { logSilencioso(e); }

/* === Versión 131: carga más liviana, saberes del año correcto, dónde se guardan los datos, una sección por vez y menos botones repetidos === */
/* Saberes: si lo único que coincide en este año es una palabra muy general del tema (como «revolución» en
   «Revolución de Mayo», que en 3.º marcaba «Revolución Mexicana»), falta el nombre propio del tema y otro año
   del mismo espacio coincide mejor,
   no se marca nada y la pista dice en qué año está. Si la coincidencia es específica (como «ecuaciones» en 3.º),
   se marca igual y la pista suma en qué año figura el tema completo. Entre saberes que empatan, queda el que
   comparte más palabras del tema y de sus equivalencias. */
const DF131 = {};
function df131(mat, w){
  const k = mat + "|" + w;
  if (DF131[k] == null) DF131[k] = Object.values(CURRICULUM[mat] || {}).flat().filter(it => norm(it).includes(w)).length;
  return DF131[k];
}
function autoSaberesV132(lista, tema){
  const r = autoSaberesV131(lista, tema);
  if (legado131(tema)) return r;
  try {
    const wt = temaWords(tema); if (!r.length || !wt.length) return r;
    const ex = aliasSaberes(tema), wa = ex ? temaWords(ex).filter(w => !wt.includes(w)) : [];
    const fz = it => score(it, wt) * 2 + score(it, wa);
    const mejor = Math.max(...r.map(i => fz(lista[i])));
    const r2 = r.filter(i => fz(lista[i]) === mejor);
    const mat = val("materia"), C = CURRICULUM[mat], propio = C && Object.keys(C).find(k => C[k] === lista);
    if (!propio) return r2;
    /* Palabras del tema escritas con mayúscula (salvo la primera): nombres propios como «Mayo» o «Industrial» */
    const propias = temaWords(String(tema).split(/\s+/).slice(1).filter(p => /^[A-ZÁÉÍÓÚÑ]/.test(p)).join(" "));
    const debil = it => { const n = norm(it), m = wt.filter(w => n.includes(w)); return m.length > 0 && m.length < wt.length && m.every(w => df131(mat, w) >= 4) && propias.some(w => !m.includes(w)); };
    const fuertes = r2.filter(i => !debil(lista[i]));
    if (fuertes.length) return fuertes;
    const aca = Math.max(...r2.map(i => fz(lista[i])));
    return Object.keys(C).some(k => k !== propio && Math.max(0, ...(C[k] || []).map(fz)) > aca) ? [] : r2;
  } catch (e) { logSilencioso(e); return r; }
}
function renderSaberes(lista, sel, autoSel){
  renderSaberesV131(lista, sel, autoSel);
  try {
    const hint = $("saberes-hint"); if (!hint || !autoSel.length || state.saberesSel) return;
    const an = val("anio"), C = CURRICULUM[val("materia")], wt = temaWords(val("tema")); if (!C || wt.length < 2) return;
    const completo = l => (l || []).some(it => score(it, wt) === wt.length);
    if (completo(lista)) return;
    const otros = Object.keys(C).filter(k => k !== an && completo(C[k])).sort((a, b) => +a - +b).map(a => anioSec(a)).filter(Boolean);
    if (otros.length) hint.textContent += ` El tema completo figura en ${otros.length > 1 ? otros.slice(0, -1).join(", ") + " y " + otros[otros.length - 1] : otros[0]}.`;
  } catch (e) { logSilencioso(e); }
}
try {
  /* Estos alias no cuentan para una planificación anterior a la 131 con su tema de siempre (ver legado131) */
  const nuevo131 = re => ({test: t => !legado131(t) && re.test(t)});
  SABER_ALIAS.push(
    [nuevo131(/\b(revolucion de mayo|semana de mayo|cabildo abierto|primera junta|25 de mayo)/), "revoluciones 1810 independencias"],
    [nuevo131(/\b(voley|voleibol|basquet|handball|handbol|futbol|hockey|rugby|softbol|atletismo|natacion)/), "deportes juegos deportivos reglados"],
    [nuevo131(/\b(clima|climas|bioma|biomas|ecorregion)/), "ambientes ambiental naturales diversidad"]
  );
} catch (e) { logSilencioso(e); }
/* Dónde quedan los datos: en este celular (o compu), y además en Drive si está conectado */
function ultDrive131(){ try { const st = gdEstado(); return !st.activo ? 0 : st.ultC || ((st.que || {}).respaldo !== false && st.ult) || 0; /* las planillas solas no son una copia para recuperar */ } catch (e) { return 0; } }
function donde131(){
  if (!matchMedia("(pointer: coarse)").matches) return "esta compu";
  return Math.min(screen.width, screen.height) < 600 ? "este celular" : "esta tablet";
}
function textoGuardadoV132(){
  const h = new Date().toLocaleTimeString("es-AR", {hour:"2-digit", minute:"2-digit"});
  return `Guardado en ${donde131()} a las ${h}${ultDrive131() ? ", con copia en Drive" : ""}`;
}
/* En el celular, con «Una sección por vez», al entrar y al armar la planificación queda abierta una sola sección */
function lpUnaAbierta131(){
  try {
    if (!lpPasoUno()) return;
    const secs = lpPasosVisibles(); if (!secs.length) return;
    const abiertas = [...document.querySelectorAll("#form-secs details.sec[open]")]; if (abiertas.length < 2) return;
    const cur = secs.find(d => d.id === lpPasoActual && d.open) || secs.find(d => d.open) || secs[0];
    abiertas.forEach(o => { if (o !== cur) o.open = false; });
    if (!cur.open) cur.open = true;
    lpPasoActual = cur.id; renderPasos();
  } catch (e) { registrarError("lpUnaAbierta131", e, "aviso"); }
}
function initV131(){
  try {
    setTimeout(lpUnaAbierta131, 0);
    const e = $("empezar"); if (e) e.addEventListener("click", () => setTimeout(lpUnaAbierta131, 700));
    /* Para quien recién empieza, «Nueva planificación» en Inicio abre la guía «Armá tu primera planificación»
       (el botón «Armar mi primera planificación» de «Para empezar» quedó oculto porque repetía este acceso) */
    window.addEventListener("click", ev => {
      const t = ev.target instanceof Element && ev.target.closest(".td-rap [data-proxy='btn-nueva'], .pn-acc [data-proxy='btn-nueva']"); if (!t) return;
      const pri = document.querySelector("[data-pn63='primera']"); if (!pri) return;
      ev.preventDefault(); ev.stopImmediatePropagation(); pri.click();
    }, true);
  } catch (e) { registrarError("initV131", e, "aviso"); }
}

/* Las planificaciones guardadas antes de la versión 131 conservan los saberes que tenían marcados:
   la regla nueva se aplica recién si cambian el tema, el espacio o el año */
function claveLeg131(m, a, t){ return [m || "", a || "", norm(t || "").trim()].join("|"); }
function legado131(tema){ return !!state.leg131 && state.leg131 === claveLeg131(val("materia"), val("anio"), tema); }
function fotoV132(){ const f = fotoV131(); f.r131 = 1; f.leg131 = state.leg131 || ""; return f; }
function aplicarV132(saved){
  state.leg131 = saved && saved.v ? (saved.r131 ? (saved.leg131 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV131(saved);
}
/* === Versión 132: saberes por palabra entera, «Guardado» recién cuando hay algo guardado y cuenta de días más clara === */
/* Saberes: una palabra del tema cuenta solo si una palabra del saber empieza igual («sistema» ya no coincide con
   «ecosistemas», ni «ríos» con «territorios»), y el nombre del espacio («químicos» en Química) no cuenta si el tema
   tiene otras palabras. Las planificaciones guardadas antes conservan lo que tenían (ver legado132). */
function scoreInicio132(text, words){
  const ws = norm(text).split(/[^a-z0-9ñ]+/).filter(Boolean);
  return words.reduce((acc, w) => acc + (ws.some(x => x.startsWith(w)) ? 1 : 0), 0);
}
function sinMateria132(tema){
  const ms = new Set(temaWords(labelOf("materia") || ""));
  if (!ms.size) return tema;
  const partes = String(tema || "").split(/\s+/), quedan = partes.filter(p => { const w = temaWords(p); return !(w.length && w.every(x => ms.has(x))); });
  return temaWords(quedan.join(" ")).length ? quedan.join(" ") : tema;
}
function legado132(tema){ return legado131(tema) || (!!state.leg132 && state.leg132 === claveLeg131(val("materia"), val("anio"), tema)); }
function autoSaberes(lista, tema){
  if (legado132(tema)) return autoSaberesV132(lista, tema);
  const sc = score; score = scoreInicio132;
  try { return autoSaberesV132(lista, sinMateria132(legado300(tema) ? tema : tema300(tema))); }
  catch (e) { logSilencioso(e); return []; }
  finally { score = sc; }
}
function fotoV136(){ const f = fotoV132(); f.r132 = 1; f.leg132 = state.leg132 || ""; return f; }
function aplicarV136(saved){
  state.leg132 = saved && saved.v ? (saved.r132 ? (saved.leg132 || "") : saved.r131 ? claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema) : "") : "";
  return aplicarV132(saved);
}
/* «Guardado en este celular…» aparece recién cuando hay algo tuyo guardado (no en la primera visita) */
const EDITO132 = {v:false};
document.addEventListener("input", ev => { if (ev.isTrusted !== false && ev.target instanceof Element && ev.target.closest("#app, dialog")) EDITO132.v = true; }, true);
function textoGuardado131(){
  try { if (!libLeer().length && !EDITO132.v && (state.example || (!val("materia") && !val("tema")))) return ""; } catch (e) { logSilencioso(e); }
  return textoGuardadoV132();
}
/* === Versión 133: un solo aviso por cierre de trimestre en Hoy === */
/* Si faltan notas de un período que cierra pronto, ese aviso ya lleva a Notas: el de «prepará la planilla»
   del mismo curso y la misma fecha vuelve a aparecer cuando las notas están completas */
function avisosDelDia(){
  let av = avisosDelDiaV133(); try { av = [...avisosReceso(), ...avisosSemana(), ...avisosNotas(), ...avisosCaidas(), ...av].slice(0, 7); } catch (e) { logSilencioso(e); }
  try {
    const cri = new Set(av.filter(a => a.act === "notas" && a.cid).map(a => a.cid + "|" + a.f));
    /* los cursos que están cerrando un período tienen sus pasos arriba, y las faltas no se repiten si ya las dice el aviso de riesgo */
    const cie = new Set(cieCursos().map(x => x.c.id)), T = cdatos().cursos;
    const dicho = a => { const c = a.act === "asis" && a.f === "9" && av.some(x => x.act === "semana" && x.cid === a.cid) && T.find(x => x.id === a.cid); if (!c) return false; const R = new Set(riesgoAlumnos(c).map(x => x.a.id)); return alumnosActivos(c).every(x => R.has(x.id) || !asisResumen(c, x.id, periodoActual(c)).alerta); };
    const ios = iosVer(); /* sus pasos ya piden la copia */
    return av.filter(a => !(ios && a.act === "respaldo") && !(a.act === "entregar" && cri.has(a.cid + "|" + a.f)) && !(/^(notas|entregar)$/.test(a.act) && cie.has(a.cid)) && !dicho(a));
  } catch (e) { logSilencioso(e); return av; }
}
/* === Versión 134: Gráficos de Mi curso, resumen de notas al día y tu última planificación al restaurar === */
/* La pestaña «Gráficos» se agrega después de conectar las pestañas, así que nunca respondía al toque */
function tabGraf134(){
  const b = document.querySelector('#cur-tabs [data-tab="graf"]');
  if (b && !b.dataset.v134){ b.dataset.v134 = "1"; b.addEventListener("click", () => setTab("cur", "graf")); }
}
/* Sin planificación abierta (por ejemplo, al restaurar una copia en otro celular), Planificar muestra la última
   guardada en lugar del ejemplo de Física */
function ultimaPlan134(){
  const s = load(), lib = libLeer();
  if (!state.example || !lib.length || (s && s.v && !s.example)) return;
  const e = [...lib].sort((a, b) => (b.upd || 0) - (a.upd || 0))[0]; if (!e || !e.data || !e.data.v) return;
  const app = document.querySelector(".app"), sec = app ? app.dataset.sec : "";
  cargarPlanBase(e, e.id);
  if (sec && sec !== "plan" && typeof irSeccion === "function") irSeccion(sec, true);
}
function initV134(){
  try { tabGraf134(); } catch (e) { registrarError("initV134.graf", e, "aviso"); }
  try { ultimaPlan134(); } catch (e) { registrarError("initV134.plan", e, "aviso"); }
}
/* === Versión 135: el estado del guardado en palabras simples === */
function ldbResumenTexto(){
  try {
    if (LDB.error && !LDB.ok) return "Este navegador no deja usar su guardado interno. Tus datos siguen guardados, pero conviene descargar una copia de seguridad.";
    if (!LDB.ok) return "Preparando el guardado…";
    const m = LDB.migracion, u = LDB.ult ? new Date(LDB.ult) : null;
    const hora = u ? `${String(u.getHours()).padStart(2, "0")}:${String(u.getMinutes()).padStart(2, "0")}` : "";
    return `Tus datos se guardan en ${donde131()}${hora ? `. Último guardado: ${hora}` : ""}.${m && m.estado !== "completa" ? " Algunas partes no se pudieron verificar: descargá una copia de seguridad." : ""}`;
  } catch (e) { logSilencioso(e); return ldbResumenTextoV135(); }
}
/* === Versión 136: en Física, la figura, las fórmulas, la situación de inicio, la simulación y los NAP coinciden con el tema ===
   Antes se comparaban las primeras cinco letras de cada palabra («fusión nuclear» traía la helada, «relatividad especial»
   la antena de radio, «potencia» la energía potencial) y varias situaciones tenían palabras muy generales («energía»,
   «movimiento», «velocidad»). Ahora, en Física, cuenta la palabra entera y cada situación tiene sus palabras propias.
   Las planificaciones guardadas antes conservan lo que tenían mientras no cambien el tema, el espacio o el año. */
function legado136(tema){
  try { return legado132(tema) || (!!state.leg136 && state.leg136 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV137(){ const f = fotoV136(); f.r136 = 1; f.leg136 = state.leg136 || ""; return f; }
function aplicarV137(saved){
  state.leg136 = saved && saved.v ? (saved.r136 ? (saved.leg136 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV136(saved);
}
function mat136(m){ if (m != null) return m; try { return (CTX_MAT && CTX_MAT.m != null) ? CTX_MAT.m : val("materia"); } catch (e) { return ""; } }
function fis136(m){ return mat136(m) === "fisica" && !legado136(val("tema")); }
/* Palabras enteras con su peso (tema × 3, saberes × 1), además de las raíces de siempre */
function pesosDe(textos){
  const m = pesosDeV136(textos);
  try { const w = new Map(); (textos || []).forEach(([txt, p]) => palabrasDe(txt).forEach(x => w.set(x, (w.get(x) || 0) + p))); m.pal136 = w; }
  catch (e) { logSilencioso(e); }
  return m;
}
function pal136(pesos, k, gen){
  const B = palabrasDe(k); let s = 0, c = 0;
  if (!pesos || !pesos.pal136) return {s, c};
  pesos.pal136.forEach((w, a) => { if (gen && gen.has(a)) return; if (B.some(b => mismaPalabra(a, b))) { s += w; c++; } });
  return {s, c};
}
/* ---------- Situación de inicio (contexto de Tucumán) ---------- */
const CTX136 = [
  [/frena de golpe|camión cargado de caña/, "fuerza fuerzas inercia newton dinamica frenado frenar frena"],
  [/central de \{dique\}/, "hidroelectrica hidroelectricas generador generadores generacion turbina turbinas represa represas dique diques electromagnetismo induccion matriz renovable renovables"],
  [/tanto vapor/, "vapor caldera calderas maquina maquinas termodinamica rendimiento combustion bagazo"],
  [/rayo antes de escuchar el trueno/, "rayo rayos trueno truenos sonido sonidos ondas onda acustica propagacion tormenta tormentas"],
  [/muchas más estrellas/, "estrellas estrella planetas planeta universo galaxia galaxias astronomia cielo solar", /energia|panel/],
  [/voz de la radio local/, "electromagneticas electromagnetica electromagnetico electromagneticos comunicacion comunicaciones senal radio antena antenas celular espectro"],
  [/mango de metal de la olla/, "calor conduccion conveccion radiacion temperatura transferencia propagacion"],
  [/pasto amanece blanco/, "cambios cambio estado estados solidificacion helada evaporacion condensacion fusion", /nuclear/],
  [/se corta la luz en el barrio/, "circuito circuitos corriente tension resistencia resistencias consumo electricidad electrica electricos ohm"],
  [/tanque de agua se pone arriba/, "presion fluidos tanque hidrostatica"]
];
function contextoLocalV143(area, pesos, I, tema, caso){
  if (!(fis136() || qui137() || bio139()) || !pesos || !pesos.pal136) return contextoLocalV136(area, pesos, I, tema, caso);
  try {
    const R = lugarRefs(I), tn = ftNorm(tema), T = palabrasDe(tema);
    /* la situación tiene que tocar alguna palabra del tema, no solo de los saberes elegidos */
    const delTema = c => palabrasDe(c.k136 || c.k).some(b => T.some(a => mismaPalabra(a, b)));
    const rc = new Set(raices(caso || "").filter(r => !LB_GEN.has(r)));
    const adelanta = c => rc.size && raices(ctxRellenar(c.ver + " " + c.q, R)).filter(r => rc.has(r)).length >= 2;
    const cand = CONTEXTOS.filter(c => c.a.includes(area) && ctxDiscOk(c) && (!c.z || c.z.includes(I.zona)) && (!c.sinZ || !c.sinZ.includes(I.zona)) && !adelanta(c) && !(c.no136 && c.no136.test(tn)))
      .filter(delTema).map(c => ({c, s:pal136(pesos, c.k136 || c.k).s})).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
    if (cand.length){ const c = cand[0].c; return {ver:contraer(ctxRellenar(c.ver, R)), q:contraer(ctxRellenar(c.q, R)), cts:contraer(ctxRellenar(c.cts, R))}; }
    return {ver:contraer(`una foto o un video corto de un lugar conocido de ${R.lugar} donde ${taVerbo(tema, "aparezca", "aparezcan")} ${temaArt(tema)}`), q:contraer(`¿Qué ven en esta imagen que tenga que ver con ${temaArt(tema)}?`), cts:""};
  } catch (e) { logSilencioso(e); return contextoLocalV136(area, pesos, I, tema, caso); }
}
/* ---------- Preguntas para anticipar propias de temas que no tenían ---------- */
const ANT136 = [
  {k:"aceleracion mruv acelera acelerado variado", q:"Un auto pasa de 0 a 100 km/h en 10 segundos y otro en 6. ¿Cuál tiene más aceleración? ¿Qué significa eso?", exp:"se suelta un autito por una tabla inclinada y se marca con tiza dónde está cada segundo, con el cronómetro del celular"},
  {k:"graficos grafico posicion mru rectilineo uniforme", q:"Dos compañeros caminan por el pasillo, uno más rápido que el otro. Si anotamos dónde está cada uno segundo a segundo, ¿cómo quedaría el gráfico de cada uno?", exp:"se marcan en el patio posiciones cada un metro y se cronometra a un compañero que camina a ritmo parejo; con los datos se arma el gráfico de posición en función del tiempo"},
  {k:"peso masa balanza", q:"Si un astronauta se lleva a la Luna una bolsa de 1 kg de azúcar, ¿sigue teniendo 1 kg? ¿Pesa lo mismo?", exp:"se cuelgan distintos objetos de un dinamómetro y se compara el peso con la masa medida en una balanza"},
  {k:"palanca palancas polea poleas maquinas simples", q:"¿Por qué con una barreta larga podemos levantar una piedra que con las manos no podemos mover?", exp:"con una regla, una goma de borrar como punto de apoyo y monedas, se busca dónde poner las monedas para equilibrar la regla"},
  {k:"medicion mediciones medir unidades magnitudes", q:"Si cinco compañeros miden con una regla el largo del mismo banco, ¿van a obtener todos el mismo número? ¿Por qué?", exp:"en grupos miden el largo del aula con pasos, con una cinta métrica y con una regla, y comparan los resultados y las unidades"},
  {k:"tiro oblicuo proyectil proyectiles parabolico lanzamiento alcance", q:"¿Con qué ángulo conviene patear una pelota para que llegue lo más lejos posible?", exp:"se lanza una bolita desde una rampa con distintas inclinaciones y se marca dónde cae cada vez"},
  {k:"plano inclinado rampa rampas", q:"¿Por qué cuesta menos subir una carretilla cargada por una rampa larga que por una corta y empinada?", exp:"con un dinamómetro se sube un autito de juguete por una tabla con distintas inclinaciones y se registra la fuerza"},
  {k:"circular mcu centripeta angular uniforme", q:"Si se suelta la piedra de una honda que gira, ¿sale hacia afuera, hacia adelante o sigue girando? ¿Por qué?", exp:"se hace girar una goma de borrar atada a un hilo y se suelta el hilo en distintos puntos para ver hacia dónde sale"},
  {k:"dilatacion dilata juntas", q:"¿Por qué las vías del tren y los puentes tienen pequeñas separaciones entre tramo y tramo?", exp:"se tensa un alambre entre dos sillas con una pesita colgada en el medio, se lo calienta con un secador de pelo y se observa cuánto baja la pesita"},
  {k:"gravitacion gravitatoria universal atraccion", q:"Si la Tierra atrae a la Luna, ¿por qué la Luna no se cae sobre la Tierra?", exp:"se hace girar una pelotita atada a un hilo y se discute qué pasaría si se corta el hilo, comparándolo con una órbita"},
  {k:"cantidad choque choques impulso colision", q:"¿Por qué es más peligroso que te choque un camión que una bicicleta, si van a la misma velocidad?", exp:"se hacen chocar dos autitos de juguete, uno quieto y otro en movimiento, sobre una mesa lisa y se registra cómo se mueven después"},
  {k:"pascal prensa hidraulica hidraulico hidraulicos frenos", q:"¿Cómo puede un gato hidráulico levantar un auto con la fuerza de una sola persona?", exp:"se unen dos jeringas de distinto tamaño con una manguerita llena de agua y se compara la fuerza que hay que hacer en cada una"},
  {k:"escalas escala termometricas termometro celsius kelvin fahrenheit", q:"En una película de Estados Unidos dicen que afuera hay 90 grados. ¿Es un día de calor insoportable o pasa algo con los números?", exp:"se mide con un termómetro el agua con hielo y el agua caliente, y se pasan los valores a kelvin y a grados Fahrenheit"},
  {k:"gases gas boyle", q:"¿Por qué una pelota inflada a la sombra queda más dura después de estar un rato al sol?", exp:"se pone un globo en el pico de una botella vacía y se la sumerge primero en agua caliente y después en agua fría"},
  {k:"nuclear nucleares fision fusion reactor reactores atucha", q:"¿De dónde saca su energía el Sol, y en qué se parece y en qué se diferencia de lo que pasa en la central nuclear de Atucha?", exp:"se arman fichas de dominó en forma de árbol para representar una reacción en cadena y se compara con una fila simple"},
  {k:"radiactividad radiactivo radiactivos radiactiva alfa beta gamma desintegracion", q:"¿Por qué en las radiografías el técnico sale de la sala o se protege con un delantal de plomo?", exp:"se tiran 100 monedas, se sacan las que salen cara y se repite, registrando cuántas quedan en cada tirada, como la desintegración de los núcleos"},
  {k:"fotoelectrico foton fotones cuantica dualidad moderna", q:"¿Cómo hace una calculadora solar para funcionar solo con la luz?", exp:"se tapa de a poco la celda de una calculadora solar y se prueba con luces de distinto color para ver cuándo deja de funcionar"},
  {k:"relatividad einstein gps", q:"¿Por qué los satélites del GPS tienen que corregir sus relojes para que el celular nos ubique bien?", exp:""},
  {k:"invernadero calentamiento global climatico", q:"¿Por qué un auto estacionado al sol con las ventanillas cerradas se calienta mucho más que el aire de afuera?", exp:"se ponen dos termómetros al sol, uno dentro de un frasco tapado y otro afuera, y se registra la temperatura cada cinco minutos"},
  {k:"modelos modelo atomicos atomico atomo bohr rutherford thomson", q:"Si nadie puede ver un átomo, ¿cómo saben los científicos cómo es por dentro?", exp:"se esconde un objeto dentro de una caja cerrada; los grupos tiran bolitas por un agujero y deducen su forma por cómo salen"},
  {k:"potencia watt watts", q:"Dos estudiantes suben la misma escalera, uno corriendo y otro caminando. ¿Quién hace más trabajo? ¿Quién desarrolla más potencia?", exp:"un voluntario sube la escalera de la escuela; se mide la altura, se cronometra el tiempo y se calcula la potencia con P = m · g · h / t"},
  {k:"electrostatica carga cargas electrizacion frotamiento", q:"¿Por qué después de peinarnos el peine atrae papelitos?", exp:"se frota un globo con el pelo o con lana y se lo acerca a papelitos, a un chorrito de agua y a otro globo frotado"}
];
function anticipaDeV142(terms, mat){
  const q137 = qui137(mat), b139 = bio139(mat);
  if (!fis136(mat) && !q137 && !b139) return anticipaDeV136(terms, mat);
  try {
    const NUE = b139 ? ANT139 : q137 ? ANT137 : ANT136, F = ANTICIPA.filter((x, i) => antDisc(x, i) === (b139 ? "bio" : q137 ? "qui" : "fis")), B = [...F, ...NUE];
    const T = (terms || []).filter(Boolean).map(t => q137 ? sinQuimica137(t) : t);
    /* primero lo que coincide con el tema (ante un empate, la pregunta escrita para ese tema); si nada coincide, con el tema y los saberes */
    return (T[0] && bancoOrden([...NUE, ...F], [T[0]])[0]) || bancoOrden(B, T)[0] || null;
  } catch (e) { logSilencioso(e); return anticipaDeV136(terms, mat); }
}
/* ---------- Simulaciones ---------- */
const SIM_GEN136 = new Set(["ley", "leyes", "simulacion", "simulador", "medicion", "mediciones", "unidades", "fisica", "fenomenos", "nociones", "basica", "basicas", "aplicaciones"]);
const SIM136 = [
  [/^Kit de construcción de circuitos/, " electricidad electrica electricos consumo potencia"],
  [/^Generador$/, "simulacion phet generador generadores induccion turbina iman energia electromagnetismo"],
  [/^Ley de Faraday/, " electromagnetismo imanes"],
  [/^Formas y cambios de energía/, " renovables renovable matriz sociedad"],
  [/^Energía en la pista de patinaje$/, " potencia"]
];
function simsDe(materia, terms){
  if (materia !== "fisica" || legado136(val("tema"))) return simsDeV136(materia, terms);
  try {
    const T = (terms || []).filter(Boolean).join(" "), nuc = /nuclear/.test(norm(T));
    const A = [...new Set(palabrasDe(T))].filter(w => !SIM_GEN136.has(w) && !(nuc && /^(fusion|fision)/.test(w)));
    return CATALOGO.filter(c => c.m.includes(materia) && !c.g && /simula|phet|interactiv|laboratorio virtual/i.test(c.t + " " + c.k))
      .map(c => {
        const tw = palabrasDe(c.t), kw = palabrasDe(c.t + " " + (c.k136 != null ? c.k136 : c.k));
        let s = 0;
        A.forEach(a => { if (kw.some(b => mismaPalabra(a, b))) s += /^energias?$/.test(a) ? 0.5 : 1; if (tw.some(b => mismaPalabra(a, b))) s += 0.5; });
        return {c, s};
      }).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.c);
  } catch (e) { logSilencioso(e); return simsDeV136(materia, terms); }
}
/* ---------- NAP: en Física cuentan las palabras clave de cada enunciado, enteras ---------- */
const NAPKK136 = new Map(), NAP_GEN136 = new Set(["fisica", "fisicas", "fisico", "fisicos", "fenomeno", "fenomenos", "sistema", "sistemas", "quimica", "quimicas", "quimico", "quimicos"]);
/* palabras que faltaban en enunciados amplios (sobre todo en el ciclo orientado) */
const NAPMAS136 = [
  [/^Modelos físicos para comprender/, "presion fluidos hidrostatica pascal arquimedes empuje gases tiro oblicuo circular inclinado gravitacion choques cantidad lentes luz sonido dilatacion calor temperatura induccion electromagnetismo"],
  [/^Nociones básicas de mecánica cuántica/, "fotoelectrico radiactividad radiactivo fision fusion atomicos modelos"],
  [/^Obtención, transporte, transformación/, "maquinas termicas consumo invernadero combustibles"],
  [/^Circulación de materiales entre atmósfera/, "invernadero"],
  [/^Efectos de las interacciones gravitatorias/, "astronomia cielo"],
  [/^Caracterización cualitativa del espectro/, "antena antenas radio microondas"]
];
function napClaves136(){
  try {
    Object.values(NAP_AREAS).forEach(A => Object.values(A || {}).forEach(v => {
      if (!Array.isArray(v)) return;
      v.forEach(g => { if (Array.isArray(g) && Array.isArray(g[1])) g[1].forEach(s => { if (typeof s === "string"){ const [t, kk] = s.split(" | "); const tt = t.trim(), mas = NAPMAS136.find(([re]) => re.test(tt)); NAPKK136.set(tt, (kk || "") + (mas ? " " + mas[1] : "")); } }); });
    }));
  } catch (e) { logSilencioso(e); }
}
function napSugeridosV142(materia, anio, pesos, max, anual){
  const nueva137 = (materia === "fisica" && !legado136(val("tema"))) || (materia === "quimica" && !legado137(val("tema"))) || (materia === "biologia" && !legado139(val("tema"))) || (materia === "matematica" && !legado141(val("tema")));
  if (!nueva137 || !pesos || !pesos.pal136) return napSugeridosV136(materia, anio, pesos, max, anual);
  try {
    if (!NAPKK136.size) napClaves136();
    const D = napDe(materia, anio);
    if (!D || !D.grupos.length) return [];
    const todos = [];
    D.grupos.forEach(g => g.items.forEach(it => { const kk = napKk141(materia, it.t), r = pal136(pesos, kk != null && kk !== "" ? kk : it.t, NAP_GEN136); todos.push({eje:g.eje, t:it.t, s:r.s, c:r.c, gen:g.eje === "Para toda el área"}); }));
    if (anual){
      const out = [];
      D.grupos.filter(g => g.eje !== "Para toda el área").forEach(g => {
        const L = todos.filter(x => x.eje === g.eje).sort((a, b) => b.s - a.s);
        L.filter(x => x.s > 0).slice(0, 2).forEach(x => out.push(x));
        if (!L.some(x => x.s > 0) && L[0]) out.push(L[0]);
      });
      return out.slice(0, max || 6);
    }
    const esp = todos.filter(x => !x.gen && x.s > 0).sort((a, b) => b.s - a.s);
    if (!esp.length) return [];
    const tope = esp[0].s * 0.25;
    const elegidos = esp.filter((x, i) => x.s >= tope && (i === 0 || x.c >= 2)).slice(0, max || 3);
    const gen = todos.filter(x => x.gen && x.c >= 2).sort((a, b) => b.s - a.s)[0];
    if (gen) elegidos.push(gen);
    return elegidos;
  } catch (e) { logSilencioso(e); return napSugeridosV136(materia, anio, pesos, max, anual); }
}
/* ---------- Fórmulas: sin repetidas y, si el tema nombra una figura, primero las de esa figura ---------- */
function fxDelTemaV142(){
  const L = fxDelTemaV136();
  try {
    const tn = ftNorm(val("tema")), ids = new Set(figurasTema().filter(f => { try { return f.k.test(tn); } catch (e) { return false; } }).map(f => f.id));
    const P = ids.size && L.some(x => ids.has(x.fig)) ? L.filter(x => ids.has(x.fig)) : L;
    const vistos = new Set();
    return P.filter(x => !vistos.has(x.f) && vistos.add(x.f));
  } catch (e) { logSilencioso(e); return L; }
}
/* ---------- Figuras nuevas ---------- */
function ft136Onda(x1, y1, x2, y2, c, amp, n){
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, P = [];
  const fin = 0.86;
  for (let i = 0; i <= 60; i++){ const t = i / 60 * fin, o = (amp || 8) * Math.sin(2 * Math.PI * (n || 5) * t) * Math.sin(Math.PI * t / fin); P.push(`${(x1 + dx * t + px * o).toFixed(1)} ${(y1 + dy * t + py * o).toFixed(1)}`); }
  return `<path d="M${P.join(" L")}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>${ftFlecha(x1 + dx * fin, y1 + dy * fin, x2, y2, c, 3)}`;
}
function ft136Nucleo(cx, cy, r, n){
  let s = "";
  for (let i = 0; i < n; i++){ const a = i * 2.39996, d = r * Math.sqrt((i + 0.5) / n) * 0.82; s += `<circle cx="${(cx + d * Math.cos(a)).toFixed(1)}" cy="${(cy + d * Math.sin(a)).toFixed(1)}" r="${Math.max(5, r / Math.sqrt(n) * 0.95).toFixed(1)}" fill="${i % 2 ? "#9aa3a0" : FT_ROJO}" stroke="#ffffff" stroke-width="1.2"/>`; }
  return s;
}
const FIG136 = [
  {id:"f136-presion", t:"Presión hidrostática: el agua sale con más fuerza por los agujeros de abajo", k:/\bpresion|hidrostatica|vasos comunicantes|profundidad/, svg:() => {
    const H = [[1, "9 800 Pa"], [2, "19 600 Pa"], [3, "29 400 Pa"]];
    return ftSvg(`<rect x="172" y="110" width="196" height="308" fill="#cfe2f3"/><path d="M170 70 V420 H370 V70" fill="none" stroke="${FT_TINTA}" stroke-width="3"/>
    <line x1="172" y1="110" x2="368" y2="110" stroke="${FT_AZUL}" stroke-width="2"/>${ftT(182, 102, "superficie", {fs:16, c:FT_SUAVE})}
    <line x1="140" y1="110" x2="140" y2="395" stroke="${FT_TINTA}" stroke-width="2"/>${[0, 1, 2, 3].map(m => `<line x1="132" y1="${110 + m * 90}" x2="148" y2="${110 + m * 90}" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(124, 116 + m * 90, m + " m", {a:"end", fs:17})}`).join("")}${ftT(60, 70, "profundidad", {fs:16, c:FT_SUAVE})}
    ${H.map(([h, p]) => { const y = 110 + h * 90, dx = +(130 * Math.sqrt(h)).toFixed(1); return `<line x1="172" y1="${y}" x2="366" y2="${y}" stroke="${FT_AZUL}" stroke-width="1" stroke-dasharray="4 5"/>${ftT(270, y - 8, p, {a:"middle", b:true, fs:17})}<path d="M370 ${y} Q${370 + dx / 2} ${y} ${370 + dx} ${y + 46}" fill="none" stroke="${FT_AZUL}" stroke-width="6" stroke-linecap="round"/>`; }).join("")}
    ${ftT(480, 90, "A más profundidad, más presión:", {b:true, fs:17})}${ftT(480, 116, "el agua sale más rápido", {fs:17, c:FT_AZUL})}${ftT(480, 140, "y llega más lejos en el mismo tiempo.", {fs:17, c:FT_AZUL})}
    ${ftT(400, 474, "p = ρ · g · h = 1 000 kg/m³ · 9,8 m/s² · h   (sin contar la presión del aire)", {a:"middle", c:FT_SUAVE, fs:16})}`);
  }},
  {id:"f136-pascal", t:"Prensa hidráulica: la presión se transmite a todo el líquido (principio de Pascal)", k:/pascal|prensa hidraulica|gatos? hidraulicos?|frenos? hidraulicos?/, svg:() => ftSvg(`
    <path d="M152 214 H208 V380 H482 V214 H678 V438 H152 Z" fill="#cfe2f3"/>
    <path d="M150 150 V440 H680 V150 M210 150 V378 H480 V150" fill="none" stroke="${FT_TINTA}" stroke-width="3"/>
    <rect x="152" y="200" width="56" height="14" fill="#9aa3a0" stroke="${FT_TINTA}" stroke-width="2"/><rect x="482" y="200" width="196" height="14" fill="#9aa3a0" stroke="${FT_TINTA}" stroke-width="2"/>
    <rect x="520" y="140" width="120" height="60" rx="6" fill="#efe7d8" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(580, 177, "carga", {a:"middle"})}
    ${ftFlecha(180, 90, 180, 196, FT_ROJO, 4)}${ftT(196, 110, "F₁ = 100 N", {c:FT_ROJO, b:true})}
    ${ftFlecha(700, 260, 700, 150, FT_VERDE, 5)}${ftT(700, 128, "F₂ = 1 000 N", {a:"middle", c:FT_VERDE, b:true})}
    ${ftT(180, 245, "A₁", {a:"middle", it:true})}${ftT(222, 245, "10 cm²", {fs:17, b:true})}${ftT(580, 240, "A₂ = 100 cm²", {a:"middle", b:true, fs:17})}
    ${ftT(415, 416, "la presión es la misma: 100 N / 10 cm² = 10 N/cm²", {a:"middle", b:true, fs:17, c:FT_AZUL})}${ftT(415, 475, "F₁ / A₁ = F₂ / A₂: con 10 veces más superficie, la fuerza es 10 veces mayor.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"f136-mcu", t:"Movimiento circular uniforme: velocidad tangencial y aceleración centrípeta", k:/circular|\bmcu\b|centripet|velocidad angular/, svg:() => ftSvg(`
    <circle cx="250" cy="240" r="150" fill="none" stroke="${FT_GRIS}" stroke-width="2" stroke-dasharray="7 6"/><circle cx="250" cy="240" r="5" fill="${FT_TINTA}"/>
    ${[[250, 390, -1, 0, 0, -1], [100, 240, 0, -1, 1, 0]].map(([x, y, a, b, c, d]) => `<g opacity=".45">${ftFlecha(x, y, x + a * 90, y + b * 90, FT_AZUL, 3)}${ftFlecha(x, y, x + c * 65, y + d * 65, FT_ROJO, 3)}<circle cx="${x}" cy="${y}" r="11" fill="${FT_VERDE}"/></g>`).join("")}
    <line x1="250" y1="240" x2="356" y2="134" stroke="${FT_SUAVE}" stroke-width="2" stroke-dasharray="5 4"/>${ftT(258, 216, "r = 2 m", {a:"end", fs:17, b:true})}
    ${ftFlecha(356, 134, 420, 198, FT_AZUL, 4)}${ftT(428, 206, "v", {c:FT_AZUL, b:true, it:true, fs:22})}
    ${ftFlecha(356, 134, 310, 180, FT_ROJO, 4)}${ftT(300, 170, "ac", {c:FT_ROJO, b:true, a:"end"})}<circle cx="356" cy="134" r="14" fill="${FT_VERDE}"/>
    <path d="M412 290 A170 170 0 0 1 372 358" fill="none" stroke="${FT_TINTA}" stroke-width="2"/><path d="M364 367 l4 -16 l11 10z" fill="${FT_TINTA}"/>${ftT(410, 350, "sentido de giro", {fs:16, c:FT_SUAVE})}
    ${ftT(510, 90, "Velocidad", {b:true, c:FT_AZUL})}${ftT(510, 117, "v = 4 m/s, tangente", {fs:17})}${ftT(510, 142, "a la circunferencia", {fs:17})}
    ${ftT(510, 192, "Aceleración centrípeta", {b:true, c:FT_ROJO})}${ftT(510, 219, "ac = v² / r = 16 / 2 = 8 m/s²", {fs:17})}
    ${ftT(510, 269, "Período", {b:true})}${ftT(510, 296, "T = 2 · π · r / v = 3,14 s", {fs:17})}
    ${ftT(400, 470, "La rapidez no cambia, pero sí la dirección: por eso hay aceleración, siempre hacia el centro.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"f136-dilatacion", t:"Dilatación térmica: una barra se alarga al calentarse", k:/dilatacion|dilata\b|juntas? de dilatacion/, svg:() => ftSvg(`
    <rect x="96" y="90" width="18" height="300" fill="#d9cbb3" stroke="${FT_TINTA}" stroke-width="2"/>
    ${ftT(120, 120, "Riel de hierro de 12 m, a 10 °C", {b:true})}
    <rect x="114" y="140" width="406" height="34" fill="#c9cfcc" stroke="${FT_TINTA}" stroke-width="2"/>
    <line x1="114" y1="196" x2="520" y2="196" stroke="${FT_SUAVE}" stroke-width="1.5"/>${ftT(317, 218, "L₀ = 12 m", {a:"middle", b:true, fs:17})}
    ${ftT(120, 270, "El mismo riel al sol, a 50 °C", {b:true, c:FT_ROJO})}
    <rect x="114" y="290" width="466" height="34" fill="#e7b9a8" stroke="${FT_TINTA}" stroke-width="2"/>
    <line x1="520" y1="140" x2="520" y2="420" stroke="${FT_SUAVE}" stroke-width="1.5" stroke-dasharray="5 4"/>
    ${ftFlecha(522, 345, 578, 345, FT_ROJO, 2.5)}${ftT(590, 351, "ΔL = 5,8 mm", {c:FT_ROJO, b:true})}${ftT(590, 376, "(dibujado mucho más grande)", {c:FT_SUAVE, fs:15})}
    ${ftT(400, 445, "ΔL = α · L₀ · ΔT = 0,000012 · 12 m · 40 °C = 0,0058 m", {a:"middle", b:true})}${ftT(400, 475, "Por eso las vías y los puentes tienen juntas de dilatación.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"f136-gravitacion", t:"Ley de gravitación universal: dos masas se atraen", k:/gravitacion|atraccion gravitatoria|interacciones gravitatorias/, svg:() => ftSvg(`
    <circle cx="220" cy="230" r="62" fill="#e9f2ed" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(220, 237, "m₁", {a:"middle", it:true, fs:24})}
    <circle cx="600" cy="230" r="36" fill="#efe7d8" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(600, 237, "m₂", {a:"middle", it:true, fs:22})}
    ${ftFlecha(284, 230, 380, 230, FT_ROJO, 4)}${ftT(330, 214, "F", {a:"middle", c:FT_ROJO, b:true})}
    ${ftFlecha(562, 230, 466, 230, FT_ROJO, 4)}${ftT(514, 214, "F", {a:"middle", c:FT_ROJO, b:true})}
    <line x1="220" y1="340" x2="600" y2="340" stroke="${FT_TINTA}" stroke-width="1.5"/><line x1="220" y1="330" x2="220" y2="350" stroke="${FT_TINTA}" stroke-width="1.5"/><line x1="600" y1="330" x2="600" y2="350" stroke="${FT_TINTA}" stroke-width="1.5"/>
    ${ftT(220, 146, "por ejemplo, la Tierra", {a:"middle", fs:16, c:FT_SUAVE})}${ftT(600, 146, "la Luna", {a:"middle", fs:16, c:FT_SUAVE})}${ftT(410, 370, "d (distancia entre los centros)", {a:"middle", fs:16})}
    ${ftT(400, 420, "Fuerzas iguales y opuestas: F = G · m₁ · m₂ / d²", {a:"middle", b:true})}
    ${ftT(400, 452, "Tierra y Luna: 5,97 · 10²⁴ kg, 7,35 · 10²² kg y 3,84 · 10⁸ m → F = 1,98 · 10²⁰ N", {a:"middle", fs:17})}${ftT(400, 482, "Si la distancia se duplica, la fuerza baja a la cuarta parte.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"f136-choque", t:"Cantidad de movimiento en un choque: antes y después", k:/cantidad de movimiento|\bchoques?\b|\bimpulso\b|colision|momento lineal/, svg:() => {
    const carro = (x, y, w, txt, c) => `<rect x="${x}" y="${y}" width="${w}" height="56" rx="6" fill="${c}" stroke="${FT_TINTA}" stroke-width="2"/><circle cx="${x + 24}" cy="${y + 64}" r="9" fill="${FT_TINTA}"/><circle cx="${x + w - 24}" cy="${y + 64}" r="9" fill="${FT_TINTA}"/>${ftT(x + w / 2, y + 35, txt, {a:"middle", it:true, fs:20})}`;
    return ftSvg(`${ftT(60, 50, "Antes del choque", {b:true})}<line x1="60" y1="203" x2="740" y2="203" stroke="${FT_TINTA}" stroke-width="2"/>
    ${carro(120, 130, 120, "2 kg", "#e9f2ed")}${ftFlecha(250, 158, 355, 158, FT_AZUL, 4)}${ftT(300, 143, "3 m/s", {a:"middle", c:FT_AZUL, b:true})}
    ${carro(500, 130, 100, "1 kg", "#efe7d8")}${ftT(550, 112, "quieto", {a:"middle", fs:16, c:FT_SUAVE})}
    ${ftT(740, 50, "p = 2 kg · 3 m/s = 6 kg·m/s", {a:"end", b:true, c:FT_VERDE})}
    ${ftT(60, 270, "Después: quedan unidos", {b:true})}<line x1="60" y1="423" x2="740" y2="423" stroke="${FT_TINTA}" stroke-width="2"/>
    ${carro(250, 350, 120, "2 kg", "#e9f2ed")}${carro(370, 350, 100, "1 kg", "#efe7d8")}${ftFlecha(480, 378, 550, 378, FT_AZUL, 4)}${ftT(515, 363, "2 m/s", {a:"middle", c:FT_AZUL, b:true})}
    ${ftT(740, 270, "p = 3 kg · 2 m/s = 6 kg·m/s", {a:"end", b:true, c:FT_VERDE})}
    ${ftT(400, 475, "La cantidad de movimiento total (p = m · v) es la misma antes y después del choque.", {a:"middle", c:FT_SUAVE, fs:16})}`);
  }},
  {id:"f136-nuclear", t:"Fisión y fusión nuclear", k:/fision|fusion nuclear|nuclear|reactor|atucha/, svg:() => ftSvg(`
    <line x1="400" y1="40" x2="400" y2="400" stroke="#d3dbd4" stroke-width="2"/>
    ${ftT(200, 50, "Fisión: un núcleo pesado se parte", {a:"middle", b:true, fs:17})}
    <circle cx="40" cy="230" r="8" fill="#9aa3a0"/>${ftFlecha(52, 230, 100, 230, FT_TINTA, 2.5)}${ftT(40, 262, "neutrón", {a:"middle", fs:14, c:FT_SUAVE})}
    ${ft136Nucleo(150, 230, 46, 30)}${ftT(150, 300, "uranio", {a:"middle", fs:15})}
    ${ftFlecha(200, 215, 248, 170, FT_TINTA, 2.5)}${ftFlecha(200, 245, 248, 290, FT_TINTA, 2.5)}
    ${ft136Nucleo(285, 150, 30, 14)}${ft136Nucleo(285, 310, 28, 12)}${ftT(285, 365, "núcleos más livianos", {a:"middle", fs:14, c:FT_SUAVE})}
    <circle cx="350" cy="215" r="7" fill="#9aa3a0"/><circle cx="362" cy="238" r="7" fill="#9aa3a0"/><circle cx="348" cy="260" r="7" fill="#9aa3a0"/>${ftT(360, 200, "+ energía", {fs:14, c:FT_NARANJA, b:true})}
    ${ftT(600, 50, "Fusión: núcleos livianos se unen", {a:"middle", b:true, fs:17})}
    ${ft136Nucleo(470, 170, 16, 2)}${ft136Nucleo(470, 290, 18, 3)}${ftT(470, 140, "hidrógeno", {a:"middle", fs:14, c:FT_SUAVE})}
    ${ftFlecha(492, 182, 572, 222, FT_TINTA, 2.5)}${ftFlecha(492, 278, 572, 240, FT_TINTA, 2.5)}
    ${ft136Nucleo(612, 230, 26, 4)}${ftT(612, 285, "helio", {a:"middle", fs:15})}${ftT(690, 225, "+ energía", {fs:14, c:FT_NARANJA, b:true})}
    ${ftT(600, 340, "Así brilla el Sol", {a:"middle", fs:15, c:FT_SUAVE})}
    ${ftT(400, 440, "En las dos se libera energía porque una parte de la masa se transforma: E = m · c²", {a:"middle", fs:16})}
    ${ftT(400, 470, "La fisión es la que se usa en las centrales nucleares, como Atucha y Embalse.", {a:"middle", fs:15, c:FT_SUAVE})}`)},
  {id:"f136-radiactividad", t:"Radiactividad: radiaciones alfa, beta y gamma y qué las frena", k:/radiactiv|desintegracion|radiacion(es)? (alfa|beta|gamma)|semidesintegracion/, svg:() => ftSvg(`
    ${ft136Nucleo(110, 250, 44, 26)}${ftT(110, 320, "núcleo inestable", {a:"middle", fs:14, c:FT_SUAVE})}
    <path d="M150 230 L185 150 M155 250 L185 250 M150 270 L185 350" stroke="${FT_GRIS}" stroke-width="2" fill="none"/>
    ${ftFlecha(185, 150, 394, 150, FT_ROJO, 4)}${ftT(195, 135, "α: 2 protones y 2 neutrones", {c:FT_ROJO, b:true, fs:14})}
    ${ftFlecha(185, 250, 540, 250, FT_AZUL, 3)}${ftT(195, 235, "β: un electrón", {c:FT_AZUL, b:true, fs:15})}
    ${ft136Onda(185, 350, 690, 350, FT_VIOLETA, 7, 10)}${ftT(195, 390, "γ: onda electromagnética", {c:FT_VIOLETA, b:true, fs:15})}
    <rect x="400" y="100" width="6" height="290" fill="#f4eed8" stroke="${FT_TINTA}" stroke-width="1"/>${ftT(403, 420, "papel", {a:"middle", fs:15})}
    <rect x="546" y="100" width="14" height="290" fill="#c9cfcc" stroke="${FT_TINTA}" stroke-width="1"/>${ftT(553, 420, "aluminio", {a:"middle", fs:15})}
    <rect x="696" y="100" width="36" height="290" fill="#5b6762" stroke="${FT_TINTA}" stroke-width="1"/>${ftT(714, 420, "plomo", {a:"middle", fs:15})}
    ${ftT(400, 470, "Cuanto más penetrante es la radiación, más material hace falta para frenarla.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"f136-invernadero", t:"Efecto invernadero: la atmósfera retiene parte del calor que emite la Tierra", k:/invernadero|calentamiento global|cambio climatico/, svg:() => ftSvg(`
    <circle cx="90" cy="80" r="46" fill="#f2b84b"/>${ftT(90, 150, "Sol", {a:"middle", b:true})}
    <rect x="0" y="180" width="800" height="56" fill="#dfe9f5"/>${ftT(250, 214, "gases de efecto invernadero (CO₂, metano, vapor de agua)", {fs:15, c:FT_AZUL})}
    <rect x="0" y="410" width="800" height="90" fill="#cfe3c4"/>${ftT(30, 470, "superficie de la Tierra", {fs:15, c:FT_VERDE, b:true})}
    ${ftFlecha(140, 120, 230, 405, FT_NARANJA, 4)}${ftT(178, 300, "luz del Sol", {a:"end", c:FT_NARANJA, b:true, fs:15})}${ftT(182, 320, "(atraviesa la atmósfera)", {a:"end", c:FT_NARANJA, fs:14})}
    ${ft136Onda(380, 405, 440, 240, FT_ROJO, 6, 4)}${ft136Onda(450, 240, 520, 405, FT_ROJO, 6, 4)}
    ${ftT(520, 300, "parte del calor", {c:FT_ROJO, fs:14})}${ftT(520, 318, "vuelve a la superficie", {c:FT_ROJO, fs:14})}
    ${ft136Onda(700, 405, 740, 60, FT_ROJO, 6, 6)}${ftT(722, 90, "otra parte se va al espacio", {a:"end", c:FT_ROJO, fs:14})}
    ${ftT(470, 445, "calor que emite la Tierra (infrarrojo)", {a:"middle", c:FT_ROJO, b:true, fs:14})}`)},
  {id:"f136-fotoelectrico", t:"Efecto fotoeléctrico: la luz arranca electrones de un metal", k:/fotoelectric|\bfoton|dualidad|cuantica|fisica moderna|planck/, svg:() => ftSvg(`
    <rect x="200" y="360" width="420" height="40" fill="#c9cfcc" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(410, 430, "metal (por ejemplo, zinc)", {a:"middle", fs:16})}
    ${ft136Onda(110, 80, 300, 355, FT_VIOLETA, 7, 7)}${ft136Onda(180, 60, 390, 355, FT_VIOLETA, 7, 7)}${ft136Onda(250, 40, 480, 355, FT_VIOLETA, 7, 7)}
    ${ftT(20, 250, "luz ultravioleta", {c:FT_VIOLETA, b:true, fs:16})}${ftT(20, 272, "(fotones, E = h · f)", {c:FT_VIOLETA, fs:15})}
    ${[[330, 230], [430, 210], [520, 250]].map(([x, y], i) => `${ftFlecha([340, 440, 530][i], 352, x + 40, y + 12, FT_AZUL, 2.5)}<circle cx="${x + 52}" cy="${y}" r="12" fill="${FT_AZUL}"/>${ftT(x + 52, y + 6, "−", {a:"middle", c:"#ffffff", b:true})}`).join("")}
    ${ftT(600, 200, "electrones arrancados", {c:FT_AZUL, b:true, fs:16})}
    ${ftT(400, 470, "Solo ocurre si la frecuencia de la luz supera un mínimo: con luz roja, aunque sea intensa, no pasa.", {a:"middle", c:FT_SUAVE, fs:15})}`)},
  {id:"f136-induccion", t:"Inducción electromagnética: un imán en movimiento genera corriente en una bobina", k:/induccion|faraday|generador|electromagnetismo|transformador|ley de lenz|corriente inducida/, svg:() => {
    let b = ""; for (let i = 0; i < 9; i++) b += `<ellipse cx="${440 + i * 20}" cy="250" rx="12" ry="58" fill="none" stroke="${FT_NARANJA}" stroke-width="3"/>`;
    return ftSvg(`<rect x="150" y="226" width="90" height="48" fill="${FT_AZUL}"/><rect x="240" y="226" width="90" height="48" fill="${FT_ROJO}"/>
    ${ftT(195, 258, "S", {a:"middle", c:"#ffffff", b:true, fs:22})}${ftT(285, 258, "N", {a:"middle", c:"#ffffff", b:true, fs:22})}
    ${ftFlecha(190, 196, 320, 196, FT_TINTA, 3)}${ftT(255, 182, "se acerca el imán", {a:"middle", fs:15})}
    ${b}${ftT(530, 172, "bobina", {a:"middle", fs:15, c:FT_NARANJA, b:true})}
    <path d="M440 308 V420 H486 M600 308 V420 H554" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/>
    <circle cx="520" cy="420" r="34" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2.5"/><line x1="520" y1="436" x2="540" y2="398" stroke="${FT_ROJO}" stroke-width="3"/>${ftT(520, 476, "galvanómetro", {a:"middle", fs:14, c:FT_SUAVE})}
    ${ftT(640, 300, "La aguja se mueve:", {fs:15})}${ftT(640, 320, "aparece una corriente", {fs:15})}${ftT(640, 340, "inducida.", {fs:15})}
    ${ftT(40, 440, "Con el imán quieto no hay corriente.", {fs:15, c:FT_SUAVE})}${ftT(40, 462, "Así funcionan los generadores.", {fs:15, c:FT_SUAVE})}`);
  }}
];
const FX136 = [
  ["f136-presion", "Presión", "p = F/A", "p: presión (Pa) · F: fuerza (N) · A: área (m²)"],
  ["f136-presion", "Presión hidrostática", "p = \\rho·g·h", "p: presión (Pa) · ρ: densidad (kg/m³) · g: 9,8 m/s² · h: profundidad (m)"],
  ["f136-pascal", "Principio de Pascal (prensa hidráulica)", "\\frac{F_1}{A_1} = \\frac{F_2}{A_2}", "F: fuerzas (N) · A: áreas de los émbolos (m²)"],
  ["f136-mcu", "Velocidad en el MCU", "v = \\frac{2·\\pi·r}{T}", "v: velocidad (m/s) · r: radio (m) · T: período (s)"],
  ["f136-mcu", "Aceleración centrípeta", "a_c = \\frac{v^2}{r}", "ac: aceleración centrípeta (m/s²) · v: velocidad (m/s) · r: radio (m)"],
  ["f136-dilatacion", "Dilatación lineal", "\\Delta L = \\alpha·L_0·\\Delta T", "ΔL: alargamiento (m) · α: coeficiente de dilatación (1/°C) · L₀: longitud inicial (m) · ΔT: cambio de temperatura (°C)"],
  ["f136-gravitacion", "Ley de gravitación universal", "F = G·\\frac{m_1·m_2}{d^2}", "F: fuerza (N) · G: 6,67·10⁻¹¹ N·m²/kg² · m: masas (kg) · d: distancia entre los centros (m)"],
  ["f136-choque", "Cantidad de movimiento", "p = m·v", "p: cantidad de movimiento (kg·m/s) · m: masa (kg) · v: velocidad (m/s)"],
  ["f136-choque", "Choque en el que quedan unidos", "m_1·v_1 + m_2·v_2 = (m_1 + m_2)·v", "v: velocidad de los dos juntos después del choque (m/s)"],
  ["f136-nuclear", "Equivalencia entre masa y energía", "E = m·c^2", "E: energía (J) · m: masa que se transforma (kg) · c: 3·10⁸ m/s"],
  ["f136-fotoelectrico", "Energía de un fotón", "E = h·f", "E: energía (J) · h: 6,63·10⁻³⁴ J·s · f: frecuencia de la luz (Hz)"],
  ["f136-induccion", "Transformador", "\\frac{V_1}{V_2} = \\frac{N_1}{N_2}", "V: tensiones (V) · N: cantidad de vueltas de cada bobina"]
];
function figuras136(){
  const kf = (id, re) => { const f = FIG_TEMA.find(x => x.id === id); if (f) f.k = re; };
  kf("energia", /energia (mecanica|cinetica|potencial)|\bcinetica|potencial gravitatoria|conservacion de la energia|pendulo|trabajo mecanico|trabajo y energia|\btrabajo,|^energia$|transformaciones? de (la )?energia|formas de energia|potencia mecanica/);
  kf("espectro", /espectro|ondas electromagneticas|radiacion electromagnetica|rayos x|infrarroj|ultraviolet|microondas|ondas de radio/);
  kf("estados", /estados de (la )?materia|cambios? de estado|fusion(?! nuclear)|evaporacion|vaporizacion|condensacion|solidificacion|sublimacion|modelo de particulas|particulas/);
  kf("m-fracciones", /\bfracci(on|ones)\b|numeros racionales|fracciones equivalentes|equivalencia de fracciones/);
  kf("mru", /\bmru\b|rectilineo uniforme|velocidad constante|cinematica|movimiento rectilineo|rapidez|velocidad media|graficos? de posicion|posicion en funcion del tiempo|^movimiento$|sistemas? de referencia|trayectoria/);
  kf("dcl", /\bnewton|fuerza|dinamica|rozamiento|friccion|cuerpo libre|inercia|segunda ley|primera ley|peso y masa|\bpeso\b/);
  const te = FIG_TEMA.find(x => x.id === "t-energias"); if (te) te.k = new RegExp(te.k.source + "|energia y sociedad");
  const ci = FIG_TEMA.find(x => x.id === "circuito"); if (ci) ci.k = new RegExp(ci.k.source + "|consumo electrico|potencia electrica|consumo y potencia");
  kf("arquimedes", /arquimedes|empuje|flotacion|\bflota|\bfluidos?\b|\bdensidad/);
  FIG136.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
  /* fórmulas */
  const tiro = FX_TEMA.find(x => x.fig === "tiro" && /alcance horizontal/.test(x.t));
  if (tiro){
    tiro.t = "Tiro oblicuo: posición horizontal";
    const i = FX_TEMA.indexOf(tiro);
    FX_TEMA.splice(i + 1, 0,
      {fig:"tiro", t:"Tiro oblicuo: posición vertical", f:"y = v_0·sen \\alpha·t - \\frac{1}{2}·g·t^2", vars:"y: altura (m) · v₀: velocidad inicial (m/s) · α: ángulo de lanzamiento · g: 9,8 m/s² · t: tiempo (s)"},
      {fig:"tiro", t:"Tiro oblicuo: alcance", f:"R = \\frac{v_0^2·sen(2\\alpha)}{g}", vars:"R: alcance (m) · v₀: velocidad inicial (m/s) · α: ángulo de lanzamiento · g: 9,8 m/s² (si sale y cae a la misma altura)"});
  }
  const son = FX_TEMA.find(x => x.fig === "sonido" && /velocidad del sonido/i.test(x.t));
  if (son){ son.t = "Distancia que recorre el sonido"; son.f = "d = v·t"; son.vars = "d: distancia (m) · v: velocidad del sonido (en el aire, a 20 °C, unos 343 m/s) · t: tiempo (s)"; }
  const snell = FX_TEMA.find(x => x.fig === "luz");
  if (snell && !FX_TEMA.some(x => x.fig === "luz" && /reflexi/.test(x.t))) FX_TEMA.splice(FX_TEMA.indexOf(snell), 0, {fig:"luz", t:"Ley de la reflexión", f:"\\theta_i = \\theta_r", vars:"θi: ángulo de incidencia · θr: ángulo de reflexión (los dos medidos desde la normal)"});
  FX136.forEach(([fig, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === fig && x.t === t)) FX_TEMA.push({fig, t, f, vars}); });
}
function initV136(){
  try { CTX136.forEach(([re, k, no]) => CONTEXTOS.filter(x => re.test(x.q) || re.test(x.ver)).forEach(c => { c.k136 = k; if (no) c.no136 = no; })); } catch (e) { registrarError("initV136-ctx", e, "aviso"); }
  try { SIM136.forEach(([re, k]) => CATALOGO.filter(c => c.m.includes("fisica") && re.test(c.t)).forEach(c => { c.k136 = k.startsWith(" ") ? c.k + k : k; })); } catch (e) { registrarError("initV136-sim", e, "aviso"); }
  try { figuras136(); } catch (e) { registrarError("initV136-fig", e, "aviso"); }
  try { napClaves136(); } catch (e) { registrarError("initV136-nap", e, "aviso"); }
  try { ftRender(); } catch (e) { logSilencioso(e); }
}
/* === Versión 137: figuras y fórmulas para los temas de Física que no tenían (gases, máquinas térmicas, relatividad y mediciones) === */
const FIG137 = [
  {id:"f137-gases", t:"Gas encerrado en un cilindro: presión, volumen y temperatura", k:/\bgases?\b(?! de efecto)|ley de boyle|boyle.?mariotte|ley de charles|gay.?lussac|gas ideal|gases ideales|teoria cinetica/, svg:() => {
    const P = (x0, y0, w, h, n, s) => { let o = "", r = s; for (let i = 0; i < n; i++){ r = (r * 9301 + 49297) % 233280; const x = x0 + 14 + (r / 233280) * (w - 28); r = (r * 9301 + 49297) % 233280; const y = y0 + 14 + (r / 233280) * (h - 28); o += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6" fill="${FT_AZUL}"/>`; } return o; };
    const cil = (x, top, lbl, sub, n, s) => `<path d="M${x} 110 V420 H${x + 200} V110" fill="none" stroke="${FT_TINTA}" stroke-width="3"/>
      <rect x="${x + 3}" y="${top}" width="194" height="16" fill="#9aa3a0" stroke="${FT_TINTA}" stroke-width="2"/><rect x="${x + 92}" y="${top - 70}" width="16" height="70" fill="#9aa3a0" stroke="${FT_TINTA}" stroke-width="1.5"/>
      <rect x="${x + 3}" y="${top + 16}" width="194" height="${420 - top - 19}" fill="#dfe9f5"/>${P(x + 3, top + 16, 194, 420 - top - 19, n, s)}
      ${ftT(x + 100, 455, lbl, {a:"middle", b:true, fs:17})}${ftT(x + 100, 478, sub, {a:"middle", fs:15, c:FT_SUAVE})}`;
    return ftSvg(`${cil(110, 160, "V = 2 L  y  p = 100 kPa", "las partículas chocan menos", 14, 7)}
      ${cil(490, 282, "V = 1 L  y  p = 200 kPa", "chocan más seguido: más presión", 14, 3)}
      ${ftFlecha(590, 150, 590, 206, FT_ROJO, 4)}${ftT(590, 135, "se empuja el émbolo", {a:"middle", c:FT_ROJO, fs:15})}
      ${ftT(400, 60, "A temperatura constante: p · V = constante (ley de Boyle-Mariotte)", {a:"middle", b:true, fs:17})}${ftT(400, 84, "100 kPa · 2 L = 200 kPa · 1 L", {a:"middle", fs:17, c:FT_AZUL, b:true})}`);
  }},
  {id:"f137-maquina", t:"Máquina térmica: toma calor de una fuente caliente, hace trabajo y cede calor a una fuente fría", k:/maquinas? termicas?|motor(es)? (termicos?|de combustion|a vapor)|rendimiento termico|segundo principio|termodinamica|ciclo de carnot|maquina de vapor/, svg:() => ftSvg(`
    <rect x="250" y="40" width="300" height="70" rx="10" fill="#f3d3c4" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(400, 72, "Fuente caliente (T₁)", {a:"middle", b:true})}${ftT(400, 96, "la caldera del ingenio, el combustible", {a:"middle", fs:15, c:FT_SUAVE})}
    ${ftFlecha(400, 112, 400, 196, FT_ROJO, 6)}${ftT(415, 160, "Q₁ = 1 000 J (calor que recibe)", {c:FT_ROJO, b:true, fs:16})}
    <circle cx="400" cy="250" r="52" fill="#e9f2ed" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(400, 256, "máquina", {a:"middle", b:true, fs:17})}
    ${ftFlecha(454, 250, 640, 250, FT_VERDE, 6)}${ftT(548, 236, "W = 300 J (trabajo útil)", {a:"middle", c:FT_VERDE, b:true, fs:16})}
    ${ftFlecha(400, 304, 400, 386, FT_NARANJA, 5)}${ftT(415, 350, "Q₂ = 700 J (calor que cede)", {c:FT_NARANJA, b:true, fs:16})}
    <rect x="250" y="390" width="300" height="60" rx="10" fill="#d6e4f0" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(400, 427, "Fuente fría (T₂): el aire, el agua", {a:"middle", b:true, fs:16})}
    ${ftT(400, 482, "Q₁ = W + Q₂.  Rendimiento: η = W / Q₁ = 300 J / 1 000 J = 0,3, o sea 30 %. Siempre es menor que 1.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"f137-relatividad", t:"Reloj de luz: el tiempo se dilata para un reloj en movimiento", k:/relatividad|einstein|dilatacion del tiempo|contraccion de la longitud|espacio.?tiempo/, svg:() => {
    const esp = (x, y) => `<rect x="${x - 40}" y="${y}" width="80" height="8" fill="#9aa3a0" stroke="${FT_TINTA}" stroke-width="1.5"/>`;
    return ftSvg(`${ftT(160, 48, "Reloj quieto", {a:"middle", b:true})}
      ${esp(160, 90)}${esp(160, 390)}${ftFlecha(160, 382, 160, 102, FT_NARANJA, 3)}${ftFlecha(172, 102, 172, 382, FT_NARANJA, 3)}
      ${ftT(200, 250, "la luz sube y baja:", {fs:15})}${ftT(200, 270, "un «tic» dura Δt₀", {fs:15})}
      ${ftT(560, 48, "El mismo reloj visto pasar en una nave rápida", {a:"middle", b:true})}
      ${esp(400, 90)}${esp(400, 390)}${esp(560, 90)}${esp(560, 390)}${esp(720, 90)}${esp(720, 390)}
      ${ftFlecha(400, 384, 556, 102, FT_NARANJA, 3)}${ftFlecha(564, 102, 716, 384, FT_NARANJA, 3)}
      ${ftFlecha(420, 425, 700, 425, FT_AZUL, 3)}${ftT(560, 415, "v", {a:"middle", c:FT_AZUL, b:true, it:true})}
      ${ftT(400, 470, "En la nave, la luz hace un camino más largo a la misma velocidad c,", {a:"middle", fs:15, c:FT_SUAVE})}${ftT(400, 492, "así que cada «tic» dura más: Δt = γ · Δt₀", {a:"middle", fs:15, c:FT_SUAVE})}`);
  }},
  {id:"f137-medicion", mat:"fisica", t:"Medir con una regla: lectura, apreciación e incerteza", k:/^mediciones?\b|mediciones? y unidades|unidades de medida|instrumentos de medicion|sistema internacional|sistema metrico|errores? de medicion|incerteza|apreciacion|magnitudes fisicas|^magnitudes/, svg:() => {
    let marcas = ""; for (let i = 0; i <= 60; i++){ const x = 100 + i * 10, h = i % 10 === 0 ? 34 : i % 5 === 0 ? 24 : 14; marcas += `<line x1="${x}" y1="250" x2="${x}" y2="${250 - h}" stroke="${FT_TINTA}" stroke-width="${i % 10 === 0 ? 2 : 1}"/>`; if (i % 10 === 0) marcas += ftT(x, 202, String(10 + i / 10), {a:"middle", fs:15}); }
    return ftSvg(`<rect x="90" y="150" width="620" height="100" fill="#f4eed8" stroke="${FT_TINTA}" stroke-width="2"/>${marcas}${ftT(700, 172, "cm", {a:"end", fs:15, c:FT_SUAVE})}
      <rect x="100" y="104" width="231" height="44" rx="4" fill="#cfe2f3" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(215, 132, "lápiz", {a:"middle", fs:16})}
      <line x1="100" y1="90" x2="100" y2="260" stroke="${FT_ROJO}" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="331" y1="90" x2="331" y2="260" stroke="${FT_ROJO}" stroke-width="1.5" stroke-dasharray="5 4"/>
      ${ftT(100, 80, "empieza en 10,0 cm", {a:"middle", c:FT_ROJO, fs:15})}${ftT(331, 80, "termina en 12,3 cm", {a:"middle", c:FT_ROJO, fs:15})}
      ${ftT(400, 310, "Largo del lápiz: L = (2,3 ± 0,1) cm", {a:"middle", b:true, fs:20})}
      ${ftT(400, 345, "± 0,1 cm es la apreciación de la regla: su menor división, 1 mm", {a:"middle", fs:16, c:FT_SUAVE})}
      ${ftT(400, 400, "Magnitud · unidad del Sistema Internacional · instrumento", {a:"middle", b:true, fs:16})}
      ${ftT(400, 428, "longitud: metro (m), regla · masa: kilogramo (kg), balanza", {a:"middle", fs:15})}
      ${ftT(400, 452, "tiempo: segundo (s), cronómetro · temperatura: kelvin (K), termómetro", {a:"middle", fs:15})}`);
  }}
];
const FX137 = [
  ["plano", "Peso en un plano inclinado: componente paralela", "P_x = P·sen \\alpha", "Px: parte del peso que lo hace bajar por el plano (N) · P: peso (N) · α: ángulo del plano"],
  ["plano", "Peso en un plano inclinado: componente perpendicular", "P_y = P·\\cos\\alpha", "Py: parte del peso que empuja contra el plano; sin otras fuerzas, la normal vale lo mismo (N)"],
  ["f137-gases", "Ley de Boyle-Mariotte (temperatura constante)", "p_1·V_1 = p_2·V_2", "p: presión (Pa o atm) · V: volumen (m³ o L)"],
  ["f137-gases", "Ley general de los gases", "\\frac{p_1·V_1}{T_1} = \\frac{p_2·V_2}{T_2}", "T: temperatura absoluta, en kelvin (K = °C + 273)"],
  ["f137-maquina", "Rendimiento de una máquina térmica", "\\eta = \\frac{W}{Q_1} = 1 - \\frac{Q_2}{Q_1}", "η: rendimiento (sin unidad) · W: trabajo (J) · Q₁: calor recibido (J) · Q₂: calor cedido (J)"],
  ["f137-relatividad", "Dilatación del tiempo", "\\Delta t = \\gamma·\\Delta t_0", "Δt₀: tiempo medido junto al reloj (s) · Δt: tiempo medido por quien lo ve pasar (s)"],
  ["f137-relatividad", "Factor de Lorentz", "\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}", "v: velocidad del reloj (m/s) · c: 3·10⁸ m/s"],
  ["f137-medicion", "Resultado de una medición", "L = L_0 ± \\Delta L", "L₀: valor leído · ΔL: incerteza (la apreciación del instrumento)"],
  ["f137-medicion", "Error relativo", "e_r = \\frac{\\Delta L}{L_0}", "sin unidad; multiplicado por 100 da el error porcentual"]
];
function initV137(){
  initV137Q();
  try {
    FIG137.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    FX137.forEach(([fig, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === fig && x.t === t)) FX_TEMA.push({fig, t, f, vars}); });
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV137", e, "aviso"); }
}
/* ---------- Química: la misma revisión de coherencia que Física (las planificaciones guardadas antes conservan lo que tenían) ---------- */
function legado137(tema){
  try { return legado136(tema) || (!!state.leg137 && state.leg137 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV139(){ const f = fotoV137(); f.r137 = 1; f.leg137 = state.leg137 || ""; return f; }
function aplicarV139(saved){
  state.leg137 = saved && saved.v ? (saved.r137 ? (saved.leg137 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV137(saved);
}
function qui137(m){ return mat136(m) === "quimica" && !legado137(val("tema")); }
const sinQuimica137 = t => String(t || "").replace(/\bqu[ií]mic[ao]s?\b/gi, " ").replace(/\s+/g, " ").trim() || t;
/* Preguntas de Biología que estaban anotadas como de Química */
const ANT_BIO137 = /circulatorio|biodiversidad|nervioso|inmunologico/;
function antDisc(x, i){
  const d = antDiscV137(x, i);
  try { if (d === "qui" && ANT_BIO137.test(x.k) && !legado137(val("tema"))) return "bio"; } catch (e) { logSilencioso(e); }
  return d;
}
/* Situaciones de Tucumán propias de Química */
const CTX137 = [
  {a:["cn"], solo137:"quimica", k:"soluciones solucion concentracion cristalizacion evaporacion azucar mezcla mezclas separacion sistemas materiales sustancias", ver:"una foto del trapiche y de los tachos donde se cocina el jugo de caña en {ingenio}", q:"¿Cómo se pasa del jugo de la caña al azúcar que compramos en el almacén?", cts:"los pasos para obtener azúcar del jugo de caña en {ingenio}: separar, concentrar y cristalizar"},
  {a:["cn"], solo137:"quimica", k:"ambiental ambiente contaminacion efluentes residuos agua rio vinaza", ver:"una foto de {rio} en plena zafra, aguas abajo de un ingenio", q:"¿Qué le pasa al agua del río cuando le llegan los residuos de la fabricación de azúcar y de alcohol?", cts:"la vinaza de los ingenios y las destilerías, y el cuidado de la cuenca Salí-Dulce"},
  {a:["cn"], solo137:"quimica", k:"industrial industria materiales bioetanol alcohol fermentacion combustibles produccion", ver:"una foto de la destilería de alcohol de {ingenio}", q:"¿Cómo se hace, a partir de la caña, el alcohol que se mezcla con la nafta?", cts:"la producción de bioetanol en Tucumán y su uso como combustible"},
  {a:["cn"], solo137:"quimica", k:"acido acidos base bases citrico limon neutralizacion", ver:"una foto de una plantación o de una planta de empaque de limones de Tucumán", q:"¿Por qué el limón tiene gusto agrio? ¿Qué otras cosas de la cocina son ácidas como él?", cts:"la producción de limón en Tucumán, la primera del país, y los productos que se obtienen de la fruta"}
];
function ctxDiscOkV142(c){
  if (c && c.solo137) return mat136() === c.solo137 && !(c.solo137 === "biologia" ? legado139 : legado137)(val("tema"));
  return ctxDiscOkV137(c);
}
/* Preguntas para anticipar de Química para temas que no tenían */
const ANT137 = [
  {k:"lewis octeto valencia enlace enlaces", q:"¿Por qué el sodio y el cloro forman la sal de mesa, y el hidrógeno y el oxígeno forman el agua? ¿Cómo se unen los átomos?", exp:"con círculos de cartulina que representan los electrones de valencia se arman las estructuras de Lewis del agua, del metano y de la sal"},
  {k:"tabla periodica elementos grupos periodos", q:"En la etiqueta del agua mineral aparecen el sodio, el calcio, el magnesio y el potasio. ¿Qué tienen en común y dónde están en la tabla periódica?", exp:"cada grupo recibe tarjetas con elementos que están en objetos de uso diario (el aluminio del papel, el cobre de los cables, el carbono de la mina del lápiz) y los ubica en una tabla periódica grande en el pizarrón buscando regularidades"},
  {k:"organica carbono hidrocarburos hidrocarburo grupos funcionales", q:"¿Qué tienen en común el gas de la garrafa, la nafta, el alcohol y el azúcar?", exp:"con plastilina y escarbadientes se arman modelos de metano, etano y etanol y se comparan sus fórmulas"},
  {k:"equilibrio reversible reversibles", q:"Cuando abrimos una gaseosa sale gas, pero si la cerramos enseguida deja de salir. ¿Por qué?", exp:"se comparan dos botellas de la misma gaseosa, una abierta y otra cerrada; con agua de repollo colorado se ve cómo cambia el color al soplar con un sorbete y al agregar bicarbonato"},
  {k:"endotermicos exotermicos endotermico exotermico endotermicas exotermicas", q:"Cuando mezclamos bicarbonato con vinagre, ¿el vaso se calienta o se enfría? ¿Y si mezclamos agua oxigenada con levadura?", exp:"con un termómetro se mide la temperatura del vinagre antes y después de agregar bicarbonato (baja) y la del agua oxigenada antes y después de agregar levadura (sube)"},
  {k:"biomoleculas hidratos lipidos proteinas nucleicos", q:"¿Qué tienen en común el azúcar de la caña, el aceite y la clara de huevo? ¿De qué está hecho lo que comemos?", exp:"se busca almidón con unas gotas de tintura de yodo (pan, papa, arroz) y grasas con la mancha que dejan en papel madera (aceite, manteca, galletitas)"},
  {k:"ambiental contaminacion aire suelo efluentes residuos", q:"¿Adónde va lo que se tira en la calle o lo que se fumiga en el campo cuando llueve?", exp:"con una bandeja, tierra y colorante como contaminante se arma un modelo de cuenca; se riega y se sigue el camino del colorante hasta el «río»"},
  {k:"industrial industria argentina", q:"¿Qué productos de la industria química se hacen en Tucumán a partir de la caña de azúcar?", exp:"se pone agua con azúcar y levadura en una botella con un globo en el pico y se observa el gas que se produce, como en la fermentación con la que se fabrica el bioetanol"}
];
/* Figuras de Química */
const FIG137Q = [
  {id:"q137-organica", mat:"quimica", t:"Compuestos del carbono: metano, etano y etanol", k:/organica|hidrocarburos?|compuestos? del carbono|\bcarbono\b|grupos? funcionales?|alcanos?|alcoholes/, svg:() => {
    const at = (x, y, s, c) => `<circle cx="${x}" cy="${y}" r="${s === "H" ? 17 : 22}" fill="${c}" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(x, y + 6, s, {a:"middle", b:true, fs:s === "H" ? 15 : 18, c:s === "H" ? FT_TINTA : "#ffffff"})}`;
    const li = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${FT_TINTA}" stroke-width="3"/>`;
    const C = "#3d4a45", O = FT_ROJO, H = "#f2f2ee";
    const ch = (x, y, arriba, abajo) => (arriba ? li(x, y, x, y - 70) + at(x, y - 70, "H", H) : "") + (abajo ? li(x, y, x, y + 70) + at(x, y + 70, "H", H) : "");
    return ftSvg(`${ftT(140, 70, "Metano: CH₄", {a:"middle", b:true})}
      ${li(140, 250, 70, 250)}${li(140, 250, 210, 250)}${ch(140, 250, 1, 1)}${at(70, 250, "H", H)}${at(210, 250, "H", H)}${at(140, 250, "C", C)}
      ${ftT(400, 70, "Etano: C₂H₆", {a:"middle", b:true})}
      ${li(290, 250, 510, 250)}${ch(360, 250, 1, 1)}${ch(440, 250, 1, 1)}${at(290, 250, "H", H)}${at(510, 250, "H", H)}${at(360, 250, "C", C)}${at(440, 250, "C", C)}
      ${ftT(670, 70, "Etanol: C₂H₅OH", {a:"middle", b:true})}
      ${li(570, 250, 750, 250)}${li(750, 250, 750, 320)}${ch(610, 250, 1, 1)}${ch(680, 250, 1, 1)}${at(570, 250, "H", H)}${at(610, 250, "C", C)}${at(680, 250, "C", C)}${at(750, 250, "O", O)}${at(750, 320, "H", H)}
      ${ftT(790, 370, "grupo OH: alcohol", {a:"end", fs:15, c:FT_ROJO})}
      ${ftT(400, 440, "El carbono forma cuatro enlaces y se une con otros carbonos en cadenas.", {a:"middle", fs:16})}
      ${ftT(400, 468, "El metano es el gas natural; el etanol es el alcohol que se hace con la caña.", {a:"middle", fs:15, c:FT_SUAVE})}`);
  }},
  {id:"q137-pila", mat:"quimica", t:"Pila de zinc y cobre: oxidación, reducción y corriente de electrones", k:/electroquimica|\bpilas?\b|oxido.?reduccion|redox|oxidacion|reduccion|corrosion|electrolisis|baterias?/, svg:() => ftSvg(`
    <path d="M110 230 V420 H330 V230 M470 230 V420 H690 V230" fill="none" stroke="${FT_TINTA}" stroke-width="3"/>
    <rect x="113" y="270" width="214" height="147" fill="#e4e8f0"/><rect x="473" y="270" width="214" height="147" fill="#d4e6f4"/>
    <rect x="200" y="170" width="30" height="210" fill="#a9b0b8" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(192, 215, "zinc (Zn)", {a:"end", b:true, fs:15})}
    <rect x="570" y="170" width="30" height="210" fill="#c8794a" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(608, 215, "cobre (Cu)", {b:true, fs:15})}
    <path d="M290 300 V250 Q400 200 510 250 V300" fill="none" stroke="#b9ad8f" stroke-width="22"/>${ftT(400, 196, "puente salino", {a:"middle", fs:14, c:FT_SUAVE})}
    <path d="M215 170 V90 H370 M430 90 H585 V170" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/>
    <circle cx="400" cy="90" r="30" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(400, 97, "V", {a:"middle", b:true, fs:20})}
    ${ftFlecha(250, 70, 350, 70, FT_AZUL, 3)}${ftFlecha(450, 70, 550, 70, FT_AZUL, 3)}${ftT(400, 40, "electrones (e⁻)", {a:"middle", c:FT_AZUL, b:true, fs:15})}
    ${ftT(220, 450, "Ánodo: oxidación", {a:"middle", b:true, fs:15})}${ftT(220, 472, "Zn → Zn²⁺ + 2 e⁻", {a:"middle", fs:15})}
    ${ftT(580, 450, "Cátodo: reducción", {a:"middle", b:true, fs:15})}${ftT(580, 472, "Cu²⁺ + 2 e⁻ → Cu", {a:"middle", fs:15})}`)},
  {id:"q137-energia", mat:"quimica", t:"Energía en las reacciones: exotérmicas y endotérmicas", k:/endotermic|exotermic|entalpia|energia (de|en) (las|una) reacci|calor de reaccion|procesos? endo/, svg:() => {
    const graf = (x0, ttl, yR, yP, col, lbl, sub) => `${ftT(x0 + 160, 50, ttl, {a:"middle", b:true})}
      <line x1="${x0}" y1="90" x2="${x0}" y2="400" stroke="${FT_TINTA}" stroke-width="2"/><line x1="${x0}" y1="400" x2="${x0 + 320}" y2="400" stroke="${FT_TINTA}" stroke-width="2"/>
      ${ftT(x0 - 8, 100, "energía", {a:"end", fs:14, c:FT_SUAVE})}${ftT(x0 + 320, 425, "avance de la reacción", {a:"end", fs:14, c:FT_SUAVE})}
      <path d="M${x0 + 10} ${yR} H${x0 + 90} C${x0 + 140} ${yR} ${x0 + 140} 130 ${x0 + 165} 130 C${x0 + 190} 130 ${x0 + 190} ${yP} ${x0 + 240} ${yP} H${x0 + 310}" fill="none" stroke="${col}" stroke-width="4"/>
      ${ftT(x0 + 50, yR - 12, "reactivos", {a:"middle", fs:14})}${ftT(x0 + 275, yP - 12, "productos", {a:"middle", fs:14})}
      <line x1="${x0 + 290}" y1="${yR}" x2="${x0 + 290}" y2="${yP}" stroke="${col}" stroke-width="2" stroke-dasharray="5 4"/>
      ${ftT(x0 + 160, 455, lbl, {a:"middle", b:true, fs:15, c:col})}${ftT(x0 + 160, 478, sub, {a:"middle", fs:14, c:FT_SUAVE})}`;
    return ftSvg(`${graf(60, "Exotérmica", 240, 340, FT_ROJO, "ΔH < 0: libera calor", "la combustión, el agua oxigenada con levadura")}
      ${graf(450, "Endotérmica", 340, 240, FT_AZUL, "ΔH > 0: absorbe calor", "el bicarbonato con vinagre, la fotosíntesis")}`);
  }},
  {id:"q137-equilibrio", mat:"quimica", t:"Equilibrio químico: las concentraciones dejan de cambiar", k:/equilibrio quimico|equilibrio dinamico|reacciones? reversibles?|le chatelier|constante de equilibrio|velocidad de (la )?reaccion|cinetica quimica/, svg:() => ftSvg(`
    <line x1="100" y1="80" x2="100" y2="400" stroke="${FT_TINTA}" stroke-width="2"/><line x1="100" y1="400" x2="720" y2="400" stroke="${FT_TINTA}" stroke-width="2"/>
    ${ftT(92, 90, "concentración", {a:"end", fs:14, c:FT_SUAVE})}${ftT(720, 425, "tiempo", {a:"end", fs:14, c:FT_SUAVE})}
    <path d="M100 110 C200 230 280 270 400 280 H710" fill="none" stroke="${FT_AZUL}" stroke-width="4"/>${ftT(150, 130, "reactivos", {c:FT_AZUL, b:true, fs:15})}
    <path d="M100 395 C200 270 280 230 400 220 H710" fill="none" stroke="${FT_ROJO}" stroke-width="4"/>${ftT(150, 375, "productos", {c:FT_ROJO, b:true, fs:15})}
    <line x1="400" y1="90" x2="400" y2="400" stroke="${FT_SUAVE}" stroke-width="1.5" stroke-dasharray="6 5"/>${ftT(560, 160, "equilibrio", {a:"middle", b:true})}
    ${ftT(560, 185, "las dos reacciones siguen,", {a:"middle", fs:14, c:FT_SUAVE})}${ftT(560, 205, "a la misma velocidad", {a:"middle", fs:14, c:FT_SUAVE})}
    ${ftT(400, 470, "Al principio la reacción directa es más rápida; con el tiempo las dos velocidades se igualan.", {a:"middle", fs:15, c:FT_SUAVE})}`)},
  {id:"q137-biomoleculas", mat:"quimica", t:"Biomoléculas: de qué está hecho lo que comemos", k:/biomoleculas?|hidratos de carbono|carbohidratos|lipidos|proteinas|acidos nucleicos|macromoleculas/, svg:() => {
    const caja = (x, y, c, ttl, l1, l2) => `<rect x="${x}" y="${y}" width="330" height="160" rx="12" fill="${c}" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(x + 165, y + 40, ttl, {a:"middle", b:true, fs:18})}${ftT(x + 165, y + 85, l1, {a:"middle", fs:15})}${ftT(x + 165, y + 115, l2, {a:"middle", fs:15, c:FT_SUAVE})}`;
    return ftSvg(`${caja(50, 50, "#f7ecd0", "Hidratos de carbono", "dan energía rápida", "azúcar de caña, almidón de la papa y el pan")}
      ${caja(420, 50, "#f6dccd", "Lípidos", "reserva de energía y membranas", "aceite, manteca, grasa de la carne")}
      ${caja(50, 250, "#dce9de", "Proteínas", "forman y reparan los tejidos", "huevo, carne, legumbres, leche")}
      ${caja(420, 250, "#dde4f1", "Ácidos nucleicos", "guardan la información genética", "ADN y ARN, en todas las células")}
      ${ftT(400, 470, "Están formadas sobre todo por carbono, hidrógeno y oxígeno; las proteínas también tienen nitrógeno.", {a:"middle", fs:15, c:FT_SUAVE})}`);
  }}
];
const FX137Q = [
  ["q137-organica", "Fórmula general de los alcanos", "C_{n}H_{2n+2}", "n: cantidad de átomos de carbono (para el metano, n = 1: CH₄)"],
  ["q137-pila", "Tensión de una pila", "E = E_{cátodo} - E_{ánodo}", "E: tensión de la pila (V); para la de zinc y cobre, unos 1,1 V"],
  ["q137-energia", "Variación de entalpía", "\\Delta H = H_{productos} - H_{reactivos}", "ΔH < 0: exotérmica (libera calor) · ΔH > 0: endotérmica (absorbe calor)"],
  ["q137-equilibrio", "Constante de equilibrio", "K_c = \\frac{[C]^c·[D]^d}{[A]^a·[B]^b}", "para a A + b B ⇄ c C + d D; [ ]: concentración molar en el equilibrio (mol/L)"]
];
/* palabras clave que faltaban en los NAP de Química */
const NAPMAS137 = [
  [/^Teoría atómico-molecular: moléculas/, "reaccion reacciones uniones enlace enlaces estructura"],
  [/^Modelo cinético corpuscular para explicar los cambios de estado/, "soluciones solucion"],
  [/^Teoría atómico-molecular para explicar la conservación/, "reacciones uniones enlace enlaces lewis"],
  [/^Reacciones químicas de la vida cotidiana/, "electroquimica pila pilas organica combustion"],
  [/^Aspectos materiales y energéticos/, "endotermicos exotermicos energia"],
  [/^Ventajas y desventajas de materiales sintéticos/, "industrial industria organica polimeros materiales"],
  [/^Posición crítica sobre temas controversiales/, "ambiental contaminacion"],
  [/^Propiedades de sustancias y materiales explicadas con modelos de enlace/, "uniones fuerzas soluciones"]
];
function initV137Q(){
  try { NAPMAS137.forEach(x => NAPMAS136.push(x)); NAPKK136.clear(); } catch (e) { logSilencioso(e); }
  try {
    CTX137.forEach(c => { if (!CONTEXTOS.some(x => x.q === c.q)) CONTEXTOS.push({...c, k136:c.k}); });
    FIG137Q.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    FX137Q.forEach(([fig, t, f, vars]) => { if (!FX_TEMA.some(x => x.fig === fig && x.t === t)) FX_TEMA.push({fig, t, f, vars}); });
    const kf = (id, fn) => { const f = FIG_TEMA.find(x => x.id === id); if (f) f.k = fn(f.k.source); };
    kf("dcl", s => new RegExp(s.replace("fuerza|", "fuerza(?!s? intermolecular)|")));
    kf("atomo", s => new RegExp(s + "|estructura atomica|atomic[ao]s?\\b"));
    kf("estados", s => new RegExp(s + "|estados de agregacion|propiedades de la materia"));
    kf("q-enlace", s => new RegExp(s + "|uniones? quimicas?|fuerzas intermoleculares"));
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV137Q", e, "aviso"); }
}
/* === Versión 138: «Buscar imágenes» junto al tema (traída del pull request #17 a la página fuente) ===
   Busca fotos y esquemas de uso libre en Wikimedia Commons y Openverse (APIs públicas, sin clave), deja elegir
   varias y las suma a la planificación como cualquier imagen subida, con autor y licencia en el epígrafe.
   Cada imagen se descarga, se achica y se guarda dentro de la planificación: se ve, se imprime y se exporta sin internet.
   Solo la búsqueda y la descarga necesitan conexión; el resto de Lapacho no cambia. El service worker no interviene
   (solo atiende pedidos al propio sitio). A esos dos sitios solo llega el texto que se busca. */
const IB = {res:[], sel:new Set(), tok:0, q:""};
const IB_POR_FUENTE = 10;
function ibTexto(html){
  if (!html) return "";
  try { return (new DOMParser().parseFromString(String(html), "text/html").body.textContent || "").replace(/\s+/g, " ").trim(); }
  catch (e) { return ""; }
}
function ibRecorta(s, n){ s = String(s || "").trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s; }
function ibHttps(u){ return /^https:\/\//i.test(u || "") ? u : ""; }
/* Desde la versión 304 la página solo se conecta con los sitios que declara (CONEXIONES, en herramientas/aligerar.js):
   las fotos salen de Wikimedia o de la miniatura que da Openverse, nunca del sitio de origen */
function ibFoto(u){ return /^https:\/\/(upload\.wikimedia\.org|api\.openverse\.org)\//i.test(u || "") ? u : ""; }
async function ibJson(url){
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 12000);
  try { const r = await fetch(url, {signal:ac.signal}); if (!r.ok) throw new Error("HTTP " + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
async function ibCommons(q){
  const u = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({action:"query", format:"json", origin:"*", generator:"search",
    gsrnamespace:"6", gsrlimit:String(IB_POR_FUENTE), gsrsearch:q + " filetype:bitmap|drawing", prop:"imageinfo", iiprop:"url|mime|extmetadata",
    iiurlwidth:"800", iiextmetadatafilter:"ObjectName|Artist|LicenseShortName|LicenseUrl"});
  const j = await ibJson(u);
  return Object.values((j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0)).map(p => {
    const ii = (p.imageinfo || [])[0];
    if (!ii || !/^image\/(jpeg|png|gif|webp|svg\+xml)$/.test(ii.mime || "")) return null;
    const m = ii.extmetadata || {}, g = k => ibTexto(m[k] && m[k].value), lic = g("LicenseShortName").replace(/^public domain$/i, "Dominio público"), img = ibFoto(ii.thumburl) || ibFoto(ii.url);
    if (!lic || !img) return null;
    const titulo = g("ObjectName") || String(p.title || "").replace(/^(Archivo|File):/i, "").replace(/\.[a-z0-9]+$/i, "").replace(/_/g, " ");
    return {fuente:"Wikimedia Commons", titulo:ibRecorta(titulo, 90), autor:ibRecorta(g("Artist"), 70) || "autor sin indicar", licencia:lic,
      licUrl:ibHttps(g("LicenseUrl") || (m.LicenseUrl && m.LicenseUrl.value)), pagina:ibHttps(ii.descriptionshorturl || ii.descriptionurl), img};
  }).filter(Boolean);
}
function ibLicenciaOv(r){
  const l = String(r.license || "").toLowerCase(), v = r.license_version || "";
  if (l === "cc0") return "CC0 1.0";
  if (l === "pdm") return "Dominio público";
  return l ? `CC ${l.toUpperCase()}${v ? " " + v : ""}` : "";
}
async function ibOpenverse(q){
  const j = await ibJson("https://api.openverse.org/v1/images/?" + new URLSearchParams({q, page_size:String(IB_POR_FUENTE), mature:"false"}));
  return (j.results || []).map(r => {
    const img = ibFoto(r.thumbnail) || (r.id ? ibFoto(`https://api.openverse.org/v1/images/${encodeURIComponent(r.id)}/thumb/`) : ""), lic = ibLicenciaOv(r);
    if (!img || !lic) return null;
    return {fuente:"Openverse" + (r.provider ? " · " + r.provider : ""), titulo:ibRecorta(ibTexto(r.title) || q, 90), autor:ibRecorta(ibTexto(r.creator), 70) || "autor sin indicar",
      licencia:lic, licUrl:ibHttps(r.license_url), pagina:ibHttps(r.foreign_landing_url), img};
  }).filter(Boolean);
}
function ibEstado(msg, tipo){
  const e = $("ib-est"); if (!e) return;
  e.textContent = msg || ""; e.className = "hint ib-est" + (tipo ? " ib-" + tipo : ""); e.hidden = !msg;
}
function ibRender(){
  const z = $("ib-res"); if (!z) return;
  z.innerHTML = IB.res.length ? `<ul class="ib-grid">${IB.res.map((r, i) => `<li class="ib-card">
    <label class="ib-sel"><input type="checkbox" data-ibsel="${i}"${IB.sel.has(i) ? " checked" : ""}><span class="sr-only">Elegir: ${esc(r.titulo)}</span>
      <img src="${esc(r.img)}" alt="${esc(r.titulo)}" loading="lazy" referrerpolicy="no-referrer"></label>
    <div class="ib-meta"><b>${esc(r.titulo)}</b><span>${esc(r.autor)}</span>
      <span>${r.licUrl ? `<a href="${esc(r.licUrl)}" target="_blank" rel="noopener">${esc(r.licencia)}</a>` : esc(r.licencia)}${r.pagina ? ` · <a href="${esc(r.pagina)}" target="_blank" rel="noopener">${esc(r.fuente)}</a>` : " · " + esc(r.fuente)}</span></div>
  </li>`).join("")}</ul>` : "";
  ibBoton();
}
function ibBoton(){
  const b = $("ib-add"); if (!b) return;
  const n = IB.sel.size;
  b.disabled = !n;
  b.textContent = n > 1 ? `Agregar ${n} imágenes a la planificación` : n === 1 ? "Agregar 1 imagen a la planificación" : "Agregar a la planificación";
}
async function ibBuscar(){
  const q = ($("ib-q").value || "").trim().slice(0, 100);
  if (q.length < 2){ ibEstado("Escribí qué imagen necesitás, por ejemplo el tema de la clase.", "aviso"); return; }
  const tok = ++IB.tok; IB.q = q; IB.res = []; IB.sel.clear(); ibRender();
  if (navigator.onLine === false){
    ibEstado("Sin conexión: para buscar imágenes hace falta internet. Tu planificación y el resto de Lapacho siguen funcionando; volvé a intentarlo cuando tengas señal.", "aviso"); return;
  }
  ibEstado("Buscando imágenes…", "carga");
  const [a, b] = await Promise.allSettled([ibCommons(q), ibOpenverse(q)]);
  if (tok !== IB.tok) return;
  const A = a.status === "fulfilled" ? a.value : [], B = b.status === "fulfilled" ? b.value : [];
  if (a.status === "rejected" && b.status === "rejected"){
    ibEstado(navigator.onLine === false || (a.reason instanceof TypeError && b.reason instanceof TypeError)
      ? "No se pudo conectar. Revisá tu conexión a internet y probá de nuevo; tu planificación no se tocó."
      : "Los sitios de imágenes no respondieron. Probá de nuevo en unos minutos.", "aviso"); return;
  }
  for (let i = 0; i < Math.max(A.length, B.length); i++){ if (A[i]) IB.res.push(A[i]); if (B[i]) IB.res.push(B[i]); }
  ibRender();
  if (!IB.res.length) ibEstado("No encontré imágenes de uso libre para «" + q + "». Probá con una palabra más simple o más general.", "aviso");
  else ibEstado(`${IB.res.length} imágenes de uso libre. Tocá las que quieras usar.` + (a.status === "rejected" || b.status === "rejected" ? ` Una de las dos fuentes (${a.status === "rejected" ? "Wikimedia Commons" : "Openverse"}) no respondió.` : ""));
}
function ibEpigrafe(r){ return `${r.titulo}. ${r.autor}, ${r.licencia}. Fuente: ${r.fuente}.`; }
async function ibImagen(r, momento){
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 20000);
  let blob;
  try { const res = await fetch(r.img, {signal:ac.signal}); if (!res.ok) throw new Error("HTTP " + res.status); blob = await res.blob(); }
  finally { clearTimeout(t); }
  if (!/^image\//.test(blob.type)) throw new Error("no es una imagen");
  const url = URL.createObjectURL(blob);
  try {
    const im = await loadImg(url);
    const max = 1200, k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
    const w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d"); ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); ctx.drawImage(im, 0, 0, w, h);
    const src = c.toDataURL("image/jpeg", 0.85);
    return {id:newId(), kind:"upload", web:{fuente:r.fuente, autor:r.autor, licencia:r.licencia, licUrl:r.licUrl, pagina:r.pagina}, src, png:src, w, h, caption:ibEpigrafe(r), alt:r.titulo, momento};
  } finally { URL.revokeObjectURL(url); }
}
async function ibAgregar(){
  const lista = [...IB.sel].sort((x, y) => x - y).map(i => IB.res[i]).filter(Boolean);
  if (!lista.length) return;
  const b = $("ib-add"), mom = $("ib-mom").value || "desarrollo", fallan = [];
  b.disabled = true; ibEstado(`Descargando ${lista.length === 1 ? "la imagen" : lista.length + " imágenes"}…`, "carga");
  let ok = 0;
  for (const r of lista){
    try { addImage(await ibImagen(r, mom)); ok++; } catch (e) { logSilencioso(e); fallan.push(r.titulo); }
  }
  if (ok){
    cerrarDialogo("imgbus");
    toast(ok === 1 ? "Imagen agregada, con su autor y licencia en el epígrafe." : `${ok} imágenes agregadas, con su autor y licencia en el epígrafe.`);
    if (fallan.length) setTimeout(() => toast(`No se pudo descargar: ${fallan.slice(0, 2).join(", ")}${fallan.length > 2 ? "…" : ""}.`), 3200);
  } else {
    ibEstado(navigator.onLine === false ? "Se cortó la conexión y no se pudo descargar. Probá de nuevo cuando tengas señal." : "No se pudo descargar la imagen elegida. Probá con otra.", "aviso");
    ibBoton();
  }
}
function ibDialogo(){
  if ($("imgbus")) return;
  document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="imgbus" aria-labelledby="ib-t"><div class="lib-in">
    <div class="lib-head"><h2 id="ib-t">Buscar imágenes</h2><button type="button" class="linkbtn" data-ibcerrar>Cerrar</button></div>
    <p class="hint">Fotos y esquemas de uso libre de Wikimedia Commons y Openverse. Cada imagen queda con su autor y su licencia en el epígrafe. A esos sitios solo les llega el texto que buscás.</p>
    <form class="ib-form" id="ib-form"><div class="f"><label for="ib-q">Qué buscar</label><input id="ib-q" type="search" autocomplete="off" maxlength="100"></div><button type="submit" class="btn btn-primary">Buscar</button></form>
    <p class="hint ib-est" id="ib-est" role="status" aria-live="polite" hidden></p>
    <div class="ib-res" id="ib-res"></div>
    <div class="lib-foot ib-foot"><div class="f"><label for="ib-mom">Dónde va en la clase</label><select id="ib-mom">${MOMENTOS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("")}</select></div>
      <button type="button" class="btn btn-primary" id="ib-add" disabled>Agregar a la planificación</button></div>
  </div></dialog>`);
  $("ib-form").addEventListener("submit", e => { e.preventDefault(); ibBuscar(); });
  $("ib-add").addEventListener("click", ibAgregar);
  document.querySelector("[data-ibcerrar]").addEventListener("click", () => cerrarDialogo("imgbus"));
  $("ib-res").addEventListener("change", e => {
    const c = e.target.closest("[data-ibsel]"); if (!c) return;
    if (c.checked) IB.sel.add(+c.dataset.ibsel); else IB.sel.delete(+c.dataset.ibsel);
    ibBoton();
  });
}
function abrirBuscarImagenes(){
  ibDialogo();
  const q = ((typeof temaVisible === "function" ? temaVisible() : val("tema")) || "").trim().slice(0, 100);
  $("ib-mom").value = val("img-momento") || "desarrollo";
  abrirDialogo("imgbus");
  if (q && q !== IB.q){ $("ib-q").value = q; ibBuscar(); }
  else if (!$("ib-q").value) $("ib-q").focus();
}
document.addEventListener("click", e => { if (e.target.closest("[data-imgbuscar]")) abrirBuscarImagenes(); });

