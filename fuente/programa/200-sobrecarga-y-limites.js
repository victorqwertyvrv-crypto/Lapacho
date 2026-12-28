/* ============================================================
   Protegerme para que no me saquen un cargo
   ============================================================ */
/* Cada vez que una vacante vuelve a aparecer después de no estar, o con un cierre nuevo, cuenta como nueva publicación */
function registrarPubs(j, prev, nuevos){
  const hoy = hoyIso(), ayer = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return isoDe(d); })();
  const prevMap = new Map(prev.map(v => [v.k || claveVac(v), v]));
  j.pubs = j.pubs || {};
  nuevos.forEach(n => {
    const k = n.k, P = j.pubs[k];
    if (!P){ j.pubs[k] = {f:[hoy], ult:hoy}; return; }
    const estaba = prevMap.get(k);
    const reaparece = (!estaba && P.ult < ayer) || (estaba && n.cierre && estaba.cierre && n.cierre > estaba.cierre);
    if (reaparece && P.f[P.f.length - 1] !== hoy){ P.f.push(hoy); P.rep = hoy; }
    P.ult = hoy;
  });
  const ks = Object.keys(j.pubs);
  if (ks.length > 1500) ks.sort((a, b) => (j.pubs[a].ult || "").localeCompare(j.pubs[b].ult || "")).slice(0, ks.length - 1500).forEach(k => delete j.pubs[k]);
}
function vecesPub(v, j){ const P = (j.pubs || {})[kDe(v)]; return P ? P.f.length : 1; }
/* Señal de posible «pantalla»: te postulaste, el cargo se asignó o cerró, y volvió a publicarse */
function alertaPantalla(v, j){
  const P = (j.pubs || {})[kDe(v)], s = segDe(j, v);
  if (!P || P.f.length < 2 || !s || !s.f) return null;
  const despues = P.f.filter(f => f > s.f);
  if (!despues.length) return null;
  if (s.estado === "no") return {f:despues[despues.length - 1], t:"Te postulaste, el cargo se asignó a otra persona y ahora volvió a publicarse."};
  if (s.estado === "postulado") return {f:despues[despues.length - 1], t:"Te postulaste y el cargo volvió a publicarse antes de que supieras el resultado."};
  return null;
}
function htmlProteccion(v, j){
  const k = kDe(v), P = (j.pubs || {})[k], n = P ? P.f.length : 1, A = alertaPantalla(v, j);
  const out = [];
  if (n >= 2) out.push(`<details class="cg-rep"><summary><b>Volvió a publicarse</b> (${n}.ª vez)</summary><p>Fechas en que lo cargaste: ${P.f.map(f => dm(fechaDe(f))).join(", ")}.</p><p class="hint">Un cargo que se ofrece varias veces suele tener menos interesados: puede que los de adelante no lo quieran o no lo hayan tomado. Postulate de nuevo cada vez que aparezca.</p></details>`);
  if (A) out.push(`<div class="cg-alerta" role="note"><b>Posible irregularidad.</b> ${A.t} Postulate otra vez y guardá el comprobante del SIME. Si creés que te correspondía por orden de mérito, podés pedirle explicaciones a la Junta de Clasificación.<div class="cur-bar"><button type="button" class="btn btn-sm" data-reclamo="${esc(k)}">Armar la nota de reclamo</button></div></div>`);
  return out.join("");
}
function htmlSeguir(v, j){
  const k = kDe(v), sig = (j.sigue || []).includes(k);
  return `<button type="button" class="linkbtn cg-sig" data-cgsig="${esc(k)}" aria-pressed="${sig}">${sig ? "Dejar de seguir este cargo" : "Avisarme si se vuelve a publicar"}</button>`;
}
/* Trámites para no perder un cargo asignado (formulario F.546 del Ministerio y guía oficial para el docente) */
const TRAMITES_CARGO = [
  ["prop", "Retirar la propuesta de designación original de la Junta de Clasificación"],
  ["dni", "Formulario 501 original, con firma y sello de la Junta, del directivo y tuyo"],
  ["posesion", "Tomar posesión y pedir copia autenticada del acta de toma de posesión (preguntá el plazo y no lo dejes para después)"],
  ["novedades", "Formulario de novedades: dos originales firmados y sellados por el directivo"],
  ["causal", "Comprobante de la causal de la vacante (y las licencias médicas del período, si las hubo)"],
  ["ddjj", "Declaración jurada de cargos original, con todos tus cargos"],
  ["incomp", "Si tenés una incompatibilidad, regularizarla dentro de las 48 horas"],
  ["cuil", "Copia autenticada de la constancia de CUIL"],
  ["obra", "Constancia de obra social (declaración jurada o carnet)"],
  ["privados", "Si tenés horas en escuelas privadas: certificación de servicios intervenida por la Dirección de Privados"],
  ["ingreso", "Si es tu primer cargo: formulario F.503 de División Legajos y certificado de aptitud física (también si estuviste 18 meses sin trabajar)"],
  ["copia", "Guardar copia de todo lo que firmaste y presentaste, con fecha"]
];
function htmlTramites(k, s){
  const t = s.tram || {}, hechos = TRAMITES_CARGO.filter(([id]) => t[id]).length;
  return `<details class="cg-tram"${hechos < TRAMITES_CARGO.length ? " open" : ""}><summary>Para no perder el cargo · ${hechos} de ${TRAMITES_CARGO.length}</summary>
    <ul>${TRAMITES_CARGO.map(([id, l]) => `<li><label><input type="checkbox" data-tram="${esc(k)}" data-tid="${esc(id)}"${t[id] ? " checked" : ""}> ${esc(l)}</label></li>`).join("")}</ul>
    <p class="hint">Según la guía de trámites del SIME (nombramiento interino o suplente, Dirección de Novedades Salariales) y el formulario F.546. El plazo para tomar posesión confirmalo en la escuela o en la Junta.</p></details>`;
}
function htmlComprobante(k, s){
  return `<label class="cg-comp"><input type="checkbox" data-segcomp="${esc(k)}"${s.comp ? " checked" : ""}> Guardé el comprobante del SIME (captura con fecha y hora)</label>`;
}
function avisosProteccion(){
  const j = juntaLeer(), hoy = hoyIso(), d3 = (() => { const d = new Date(); d.setDate(d.getDate() - 3); return isoDe(d); })(), av = [];
  (j.vac || []).forEach(v => {
    const k = kDe(v), P = (j.pubs || {})[k], s = segDe(j, v);
    if (!P || !P.rep || P.rep < d3 || (v.cierre && v.cierre < hoy)) return;
    const mio = (j.sigue || []).includes(k) || (s && ["postulado", "no", "descartado"].includes(s.estado));
    if (mio) av.push({f:"0", t:`Volvió a publicarse ${v.materia || v.cargo} en ${v.escOficial || v.escuela}${v.cierre ? ` (cierra el ${dm(fechaDe(v.cierre))})` : ""}: postulate de nuevo.`, act:"cargos"});
  });
  Object.values(j.seg || {}).forEach(s => {
    if (s.estado !== "asignado" || (s.tram || {}).posesion) return;
    av.push({f:"0", t:`Te asignaron ${s.snap.materia || s.snap.cargo || "un cargo"} en ${s.snap.escOficial || s.snap.escuela || ""}: tomá posesión cuanto antes y completá los trámites para no perderlo.`, act:"cargos"});
  });
  const m = new Date().getMonth() + 1, L = leerLista(LEG_KEY, {});
  if ((m === 7 || m === 8) && !(L.juntaf || []).some(x => /revisi|tacha/i.test(x.que || "")) && (L.junta || []).length)
    av.push({f:"6", t:"Entre julio y septiembre la Junta suele abrir la revisión de antecedentes (tacha): controlá tu puntaje y tu orden en el padrón.", act:"legajo"});
  return av.slice(0, 3);
}
/* Nota de reclamo para la Junta */
function modeloReclamoBase(k){
  const j = juntaLeer(), s = (j.seg || {})[k] || {}, v = (j.vac || []).find(x => kDe(x) === k) || {}, sn = {...(s.snap || {}), ...v};
  const P = (j.pubs || {})[k] || {f:[]}, m = materiaJuntaDe(sn), filas = [];
  P.f.forEach((f, i) => filas.push([fechaCortaIso(f), i === 0 ? "Primera publicación del cargo en el SIME que registré." : `El cargo vuelve a publicarse (${i + 1}.ª vez).`]));
  if (s.f) filas.push([fechaCortaIso(s.f), `Me postulé por el SIME${s.ch ? `, en el puesto ${s.ch.a + 1} del listado de ${m ? m.materia : "la materia"}` : ""}${s.ch && isFinite(s.ch.puntaje) ? ` con ${coma(s.ch.puntaje)} puntos` : ""}.`]);
  const clave = f => f.split("/").reverse().join("");
  filas.sort((a, b) => clave(a[0]).localeCompare(clave(b[0])));
  if (s.estado === "no"){ const i = filas.findIndex(r => /^Me postulé/.test(r[1])); filas.splice(i >= 0 ? i + 1 : filas.length, 0, ["", `El cargo se asignó a otra persona${s.corte ? ` con ${s.corte} puntos` : ""}.`]); }
  const cargo = [["Espacio curricular o cargo", sn.materia || sn.cargo || ""], ["Escuela", sn.escOficial || sn.escuela || ""], ["Localidad y departamento", [sn.localidad, sn.dep].filter(Boolean).join(", ")], ["Horas cátedra", String(sn.horas || "")], ["Turno", sn.turno || ""], ["Situación de revista", sn.revista || ""]].filter(r => r[1]);
  return {inst:"Junta de Clasificación de Educación Secundaria", titulo:"Nota de reclamo", subtitulo:"Solicitud de información y revisión de la cobertura de un cargo", faltaSub:"",
    datos:[["Docente", val("docente") || ""], ["DNI", ""], ["Fecha", fechaCortaIso(hoyIso())]],
    secs:[
      {h:"Objeto", body:`Me dirijo a esa Junta de Clasificación para solicitar información sobre la cobertura del cargo que se detalla, al que me postulé por el SIME, y, si corresponde, su revisión de acuerdo con el orden de mérito.`},
      {h:"Cargo", tableOnly:true, table:{head:["Dato", "Detalle"], w:[3000, 6070], rows:cargo}},
      {h:"Cronología", tableOnly:true, table:{head:["Fecha", "Hecho"], w:[1600, 7470], rows:filas.length ? filas : [["", ""]]}},
      {h:"Solicito", body:["Que se me informe a quién se asignó el cargo, con qué puntaje y lugar en el orden de mérito, y si tomó posesión.", "Si el cargo quedó vacante por renuncia o por falta de toma de posesión, que se lo ofrezca respetando el orden de mérito y se me considere según mi lugar en el listado.", "Que lo resuelto se me notifique por escrito."].map((t, i) => `${i + 1}. ${t}`).join("\n")},
      {h:"Documentación que adjunto", body:"Comprobante de postulación del SIME (captura con fecha y hora).\nCopia de mi lugar en el padrón vigente.\nOtra: ______________________________"},
      {h:"Antes de presentarla", body:"Completá tu DNI, revisá las fechas y guardá una copia con el sello de recepción. Los plazos para reclamar son cortos: presentala cuanto antes y, si podés, con el acompañamiento de tu gremio."}],
    firmas:[[val("docente") || "", "Firma y aclaración"]]};
}
function bindNuevas18(){
  const P = $("cg-panel");
  P.addEventListener("click", e => {
    const sg = e.target.closest("[data-cgsig]");
    if (sg){ const j = juntaLeer(), k = sg.dataset.cgsig; j.sigue = j.sigue || []; j.sigue = j.sigue.includes(k) ? j.sigue.filter(x => x !== k) : [...j.sigue, k]; juntaGuardar(j); renderCargos(); toast(j.sigue.includes(k) ? "Te avisamos en «Tu día» si este cargo se vuelve a publicar." : "Dejaste de seguir este cargo."); return; }
    const rc = e.target.closest("[data-reclamo]");
    if (rc) bajarDoc(modeloReclamo(rc.dataset.reclamo), "nota-junta-de-clasificacion", "docx", "Nota descargada. Completá tu DNI a mano, revisala y presentala por mesa de entradas con una copia para que te la sellen. Los plazos son cortos: si podés, hacelo con el acompañamiento de tu gremio.");
  });
  P.addEventListener("change", e => {
    const t = e.target, j = juntaLeer();
    if (t.dataset.tram){ const s = (j.seg || {})[t.dataset.tram]; if (!s) return; s.tram = {...(s.tram || {}), [t.dataset.tid]:t.checked}; juntaGuardar(j); renderCargos(); renderTuDia(); return; }
    if (t.dataset.segcomp){ const s = (j.seg || {})[t.dataset.segcomp]; if (!s) return; s.comp = t.checked; juntaGuardar(j); }
  });
}

/* ============================================================
   Mi carpeta digital: documentos en el celular e impresión en dos toques
   Documentación según el formulario F.546 (nombramiento interino o suplente)
   y la guía de trámites del SIME. Las imágenes quedan solo en el dispositivo.
   ============================================================ */
const DOCS_CARP = [
  {id:"titulo", n:"Título docente", leg:"Para la Junta o la toma de posesión suelen pedir copia legalizada o certificada: la impresión sola no alcanza."},
  {id:"analitico", n:"Certificado analítico", leg:"Puede pedirse copia legalizada."},
  {id:"dni", n:"DNI (frente y dorso)", leg:""},
  {id:"cuil", n:"Constancia de CUIL", leg:""},
  {id:"obra", n:"Constancia de obra social", leg:""},
  {id:"aptitud", n:"Certificado de aptitud física", leg:"Va el original. Lo piden para el primer cargo o después de 18 meses sin actividad.", vence:true},
  {id:"cursos", n:"Certificados de capacitaciones", leg:"Para la Junta, original o copia certificada.", vence:true},
  {id:"servicios", n:"Certificación de servicios en escuelas privadas", leg:"Va el original firmado por el establecimiento.", vence:true},
  {id:"otros", n:"Otros documentos", leg:"", vence:true}
];
const TRAMITES_CARP = [
  {id:"posesion", n:"Tomar posesión", docs:[["dni"], ["cuil"], ["obra"], ["titulo"], ["aptitud", "solo si es tu primer cargo"], ["servicios", "solo si trabajás en escuelas privadas"]], ddjj:2,
    nota:"La propuesta de designación, el acta de toma de posesión, el formulario F.501 y el parte de novedades (tres copias) te los dan en la Junta o en la escuela."},
  {id:"junta", n:"Inscripción en la Junta", docs:[["dni"], ["titulo"], ["analitico"], ["cursos"]], nota:"La inscripción y la reinscripción se hacen por el SIME: esto es para tener las copias a mano si te las piden."},
  {id:"tacha", n:"Revisión de antecedentes", docs:[["titulo"], ["cursos"], ["servicios", "si tenés servicios en privadas"]], nota:"Llevá también tu lugar en el padrón provisorio para comparar el puntaje."},
  {id:"cv", n:"Mandar mi CV", docs:[["titulo"], ["cursos", "opcional"]], cv:true, nota:"El CV se arma con lo que cargaste en «Mi legajo»."}
];
const CP2 = {tab:"docs", tram:"", escaner:true, q:"", ab:{}};
/* los que pide algún trámite sin condición; el resto se carga solo si hace falta */
const CARP_PEDIDOS = new Set(TRAMITES_CARP.flatMap(t => t.docs.filter(d => !d[1]).map(d => d[0])));
const carpNom = id => (DOCS_CARP.find(x => x.id === id) || {}).n || "";
function carpMeta(){ return leerLista(LEG_KEY, {}).carpetaMeta || []; }
async function carpPaginas(){ try { return (await fotosTodas()).filter(x => x.carpeta).sort((a, b) => (a.ts || 0) - (b.ts || 0)); } catch (e) { return []; } }
async function procesarEscaner(file, escaner){
  const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  const im = await loadImg(url), k = Math.min(1, 1700 / Math.max(im.naturalWidth, im.naturalHeight));
  const cv = document.createElement("canvas"); cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k);
  cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
  const c2 = escaner ? recortarHoja(cv) : cv, cx = c2.getContext("2d");
  if (escaner){
    const d = cx.getImageData(0, 0, c2.width, c2.height), p = d.data, hist = new Uint32Array(256), n = p.length / 4;
    for (let i = 0; i < p.length; i += 4){ const g = Math.round(0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]); p[i] = g; hist[g]++; }
    let acc = 0, lo = 0, hi = 255;
    for (let g = 0; g < 256; g++){ acc += hist[g]; if (acc > n * 0.04){ lo = g; break; } }
    acc = 0; for (let g = 255; g >= 0; g--){ acc += hist[g]; if (acc > n * 0.25){ hi = g; break; } }
    /* Una hoja con poco texto es casi toda papel: sin este piso, el blanco del papel se tomaba como negro */
    lo = Math.min(lo, hi - 90); const rango = hi - lo;
    for (let i = 0; i < p.length; i += 4){ let v = (p[i] - lo) / rango; v = Math.max(0, Math.min(1, v)); v = Math.pow(v, 1.6); const g = Math.round(v * 255); p[i] = p[i + 1] = p[i + 2] = g; }
    cx.putImageData(d, 0, 0);
  }
  return c2.toDataURL("image/jpeg", escaner ? 0.72 : 0.8);
}
async function rotarPagina(pg){
  const im = await loadImg(pg.data), cv = document.createElement("canvas");
  cv.width = im.naturalHeight; cv.height = im.naturalWidth;
  const cx = cv.getContext("2d"); cx.translate(cv.width, 0); cx.rotate(Math.PI / 2); cx.drawImage(im, 0, 0);
  pg.data = cv.toDataURL("image/jpeg", 0.75); await fotoPut(pg);
}
function docVencido(id, pags){ const m = carpMeta().find(x => x.id === id); return m && m.vence && m.vence < hoyIso() && !docFalta(id, pags) ? m.vence : ""; }
function docFalta(id, pags){ return !pags.some(p => p.carpeta === id); }
async function renderCarpeta(){
  document.querySelectorAll('[data-tabs="carp"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === CP2.tab)));
  const P = $("carp-panel"), pags = await carpPaginas(), meta = carpMeta();
  if (CP2.tab === "docs"){
    const act = document.activeElement, foco = act && P.contains(act) && (act.closest("[data-cdoc]") || {dataset:{}}).dataset.cdoc;
    P.innerHTML = `<p class="carp-estado">${esc(estadoCarp(pags))}</p>
      <div class="carp-dos"><section aria-labelledby="carp-t1"><h3 class="ent-h" id="carp-t1">Llevar a un trámite</h3>
      <ul class="tra-filas">${TRAMITES_CARP.map(t => { const f = t.docs.filter(([d, cond]) => !cond && docFalta(d, pags)).map(([d]) => carpNom(d)), vn = t.docs.filter(([d]) => docVencido(d, pags)).map(([d]) => carpNom(d));
        return `<li><details class="tra-abre" data-ctram="${esc(t.id)}"${CP2.tram === t.id ? " open" : ""}><summary><b>${esc(t.n)}</b><small>${[vn.length ? `<span class="carp-mal">Vencido: ${esc(vn.join(", "))}.</span>` : "", f.length ? `Falta: ${esc(f.join(", "))}.` : "", f.length || vn.length ? "" : "Tenés todo listo."].filter(Boolean).join(" ")}</small></summary>${htmlTramiteCarp(t, pags)}</details></li>`; }).join("")}</ul></section>
      <section aria-labelledby="carp-t2"><h3 class="ent-h" id="carp-t2">Mis documentos</h3>
      <ul class="carp-docs">${DOCS_CARP.map(d => htmlDocCarp(d, pags.filter(p => p.carpeta === d.id), (meta.find(x => x.id === d.id) || {}).vence || "")).join("")}</ul>
      <label class="cp-ck carp-esc"><input type="checkbox" id="carp-esc"${CP2.escaner ? " checked" : ""}><span>Pasar las fotos nuevas a blanco y negro, como un escáner</span></label></section></div>
      <p class="hint tra-aviso">Tus documentos se guardan solo en este dispositivo y entran en tu copia de seguridad, con las fotos. Salen únicamente cuando tocás «Compartir», «Imprimir» o «Descargar».${leerPref().pin ? "" : " Te conviene activar un PIN en «Ajustes»."}</p>`;
    if (foco){ const n = P.querySelector(`[data-cdoc="${foco}"] :is(summary, input)`); if (n) n.focus({preventScroll:true}); }
    return;
  }
  if (CP2.tab === "cv") { P.innerHTML = htmlCVPrivadas(); return; }
}
function estadoCarp(pags){
  const ped = DOCS_CARP.filter(d => CARP_PEDIDOS.has(d.id)), tengo = ped.filter(d => !docFalta(d.id, pags)).length, venc = DOCS_CARP.filter(d => docVencido(d.id, pags));
  return venc.length ? `${venc.length === 1 ? "Se venció" : "Se vencieron"} ${listaNatural(venc.map(d => `«${d.n}»`))}.` : tengo === ped.length ? "Tenés todo lo que suelen pedir." : tengo ? `Tenés ${tengo} de los ${ped.length} documentos que suelen pedir.` : "Cargá tus documentos una vez y tenelos a mano para cada trámite.";
}
/* un documento: su primera página como hoja, o una hoja vacía que se toca para cargarlo */
function htmlDocCarp(d, ps, vence){
  const mal = vence && vence < hoyIso(), v = vence ? `<span${mal ? ` class="carp-mal"` : ""}>${mal ? "Venció" : "Vence"} el ${fechaCortaIso(vence)}.</span>` : "";
  const pide = `<input type="file" accept="image/*,application/pdf" multiple hidden data-cfile="${esc(d.id)}">`, leg = d.leg ? `<p>${esc(d.leg)}</p>` : "";
  const fecha = d.vence ? `<label class="carp-vin">Vence <input type="date" data-cvence="${esc(d.id)}" value="${esc(vence)}"></label>` : "";
  if (!ps.length) return `<li data-cdoc="${esc(d.id)}"><label class="carp-fila foto-btn"><span class="carp-hoja" aria-hidden="true"></span><span class="carp-tx"><b>${esc(d.n)}</b><small>${CARP_PEDIDOS.has(d.id) ? "Falta." : "Solo si te lo piden."} ${v}</small></span><span class="carp-cargar">Cargar</span>${pide}</label></li>`;
  return `<li data-cdoc="${esc(d.id)}"><details class="tra-abre" data-cab="${esc(d.id)}"${CP2.ab[d.id] || (mal && CP2.ab[d.id] == null) ? " open" : ""}><summary class="carp-fila"><span class="carp-hoja"><img src="${esc(ps[0].data)}" alt=""></span><span class="carp-tx"><b>${esc(d.n)}</b><small>${ps.length === 1 ? "Una página." : `${ps.length} páginas.`} ${v}</small></span></summary>
    <div class="carp-mas"><ol class="carp-th">${ps.map((p, i) => `<li><button type="button" class="carp-pag" data-cver="${esc(p.id)}" aria-label="Ver en grande la página ${i + 1} de ${esc(d.n)}"><img src="${esc(p.data)}" alt=""></button><span><button type="button" class="linkbtn" data-crot="${esc(p.id)}" aria-label="Girar la página ${i + 1}">Girar</button><button type="button" class="linkbtn" data-cdel="${esc(p.id)}" aria-label="Borrar la página ${i + 1}">Borrar</button></span></li>`).join("")}</ol>
    ${leg}<div class="cur-bar"><label class="btn btn-sm foto-btn">Agregar una página${pide}</label>${fecha}</div></div></details></li>`;
}
/* ver una página en grande, para mostrarla o revisar que se lea */
async function verPagina(id){
  const todas = await carpPaginas(), p = todas.find(x => x.id === id); if (!p) return;
  const L = todas.filter(x => x.carpeta === p.carpeta), i = L.indexOf(p); let d = $("carp-ver");
  if (!d){
    $("app").insertAdjacentHTML("beforeend", `<dialog class="lib" id="carp-ver" aria-labelledby="carp-ver-t"><div class="lib-in"><div class="lib-head"><h2 id="carp-ver-t" tabindex="-1"></h2><button type="button" class="linkbtn" data-cver-x>Cerrar</button></div><div id="carp-ver-p"></div></div></dialog>`);
    d = $("carp-ver");
    d.addEventListener("click", e => { if (e.target.closest("[data-cver-x]")){ d.close(); return; } const b = e.target.closest("[data-cver]"); if (b) verPagina(b.dataset.cver); });
    d.addEventListener("close", () => { $("carp-ver-p").innerHTML = ""; const b = document.querySelector(`#carp-panel [data-cver="${d.dataset.pag}"]`); if (b) b.focus(); });
  }
  d.dataset.pag = id; $("carp-ver-t").textContent = carpNom(p.carpeta);
  const paso = (q, t) => `<button type="button" class="btn btn-sm" ${q ? `data-cver="${esc(q.id)}"` : "disabled"}>${t}</button>`;
  $("carp-ver-p").innerHTML = `${L.length > 1 ? `<div class="cur-bar carp-paso">${paso(L[i - 1], "Anterior")}<span role="status">Página ${i + 1} de ${L.length}</span>${paso(L[i + 1], "Siguiente")}</div>` : ""}<img src="${esc(p.data)}" alt="${esc(carpNom(p.carpeta))}, página ${i + 1}">`;
  if (!d.open) d.showModal();
  $("carp-ver-t").focus({preventScroll:true});
}
function htmlTramiteCarp(T, pags){
  const L = leerLista(LEG_KEY, {}), cargos = (L.cargos || []).filter(x => !x.baja || x.baja >= hoyIso());
  const marca = (k, t) => `<span aria-hidden="true">${k}</span><div><span class="sr-only">${t}: </span>`;
  const filas = T.docs.map(([d, cond]) => { const D = DOCS_CARP.find(x => x.id === d), ok = !docFalta(d, pags), vn = docVencido(d, pags); return `<li class="${vn ? "no" : ok ? "ok" : cond ? "opc" : "no"}">${vn ? marca("!", "Vencido") : ok ? marca("✓", "Cargado") : cond ? marca("–", "Optativo") : marca("✗", "Falta")}<b>${esc(D.n)}</b>${cond ? `, ${esc(cond)}` : ""}${vn ? `<small class="carp-mal">Venció el ${fechaCortaIso(vn)}: cargá el nuevo.</small>` : ""}${D.leg ? `<small>${esc(D.leg)}</small>` : ""}</div></li>`; });
  if (T.ddjj) filas.push(`<li class="ok">${marca("✓", "Incluido")}<b>Declaración jurada de cargos (borrador para firmar)</b><small>Sale con ${cargos.length === 1 ? "tu cargo" : cargos.length ? `tus ${cargos.length} cargos` : "los cargos que cargues"} de «Mi legajo», ${T.ddjj} copias. Si la escuela te da el formulario oficial, usá ese.</small></div></li>`);
  if (T.cv) filas.push(`<li class="ok">${marca("✓", "Incluido")}<b>Currículum</b><small>Armado con tus títulos, capacitaciones y cargos.</small></div></li>`);
  const puedeCompartir = !!(navigator.canShare && window.File && (() => { try { return navigator.canShare({files:[new File(["x"], "x.pdf", {type:"application/pdf"})]}); } catch (e) { return false; } })());
  return `<div class="tra-mas"><ul class="carp-lista">${filas.join("")}</ul>
    ${T.nota ? `<p>${esc(T.nota)}</p>` : ""}
    <div class="cur-bar">${puedeCompartir ? `<button type="button" class="btn btn-sm btn-primary" data-cact="compartir">Compartir</button>` : ""}<button type="button" class="btn btn-sm${puedeCompartir ? "" : " btn-primary"}" data-cact="pdf">Descargar PDF</button><button type="button" class="btn btn-sm" data-cact="imprimir">Imprimir</button></div>
    <small class="carp-pie">Sale todo en un PDF, con una hoja adelante que le dice a la fotocopiadora qué copiar.</small></div>`;
}
/* Arma el PDF del trámite: hoja para la fotocopiadora, declaración jurada, CV y documentos */
async function pdfTramite(T){
  const JS = await cargarJsPDF(), doc = new JS({unit:"mm", format:"a4"}), W = 210, H = 297, M = 16;
  const pags = await carpPaginas(), L = leerLista(LEG_KEY, {}), nombre = val("docente") || "";
  const txt = (s, x, y, o = {}) => { doc.setFont("helvetica", o.b ? "bold" : "normal"); doc.setFontSize(o.size || 11); const ls = doc.splitTextToSize(String(s), o.w || W - 2 * M); doc.text(ls, x, y); return y + ls.length * (o.size || 11) * 0.45 + (o.after || 2); };
  const items = [];
  T.docs.forEach(([d]) => { const ps = pags.filter(p => p.carpeta === d); if (ps.length) items.push({d, n:DOCS_CARP.find(x => x.id === d).n, ps, copias:1}); });
  /* La hoja 1, para la fotocopiadora, se escribe al final, cuando ya se sabe cuántas páginas ocupa cada cosa */
  let y = M + 4; const lista = [];
  const desdeHoja = () => { doc.addPage(); y = M + 4; return doc.getNumberOfPages(); };
  const anotar = (n, ini, cop) => lista.push([n, ini, doc.getNumberOfPages(), cop]);
  const salto = alto => { if (y > H - (alto || 26)){ doc.addPage(); y = M + 4; } };
  /* Declaración jurada de cargos */
  if (T.ddjj){
    const ini = desdeHoja();
    y = txt("DECLARACIÓN JURADA DE CARGOS PÚBLICOS Y PRIVADOS", M, y, {b:true, size:13, after:2});
    y = txt("Borrador para completar y firmar. Si la escuela o la Junta te dan el formulario oficial, usá ese.", M, y, {size:9, after:6});
    y = txt(`Apellido y nombre: ${nombre || "______________________________"}`, M, y, {size:11});
    y = txt("DNI: ____________________   CUIL: ____________________", M, y, {size:11, after:6});
    y = txt("Cargos y horas cátedra que desempeño:", M, y, {b:true, size:11, after:3});
    const cargos = (L.cargos || []).filter(x => !x.baja || x.baja >= hoyIso());
    doc.setFontSize(10); doc.setFont("helvetica", "bold");
    const cols = [M, M + 70, M + 120, M + 140, M + 162];
    ["Establecimiento", "Cargo o espacio", "Horas", "Revista", "Desde"].forEach((h, i) => doc.text(h, cols[i], y));
    y += 2; doc.line(M, y, W - M, y); y += 5; doc.setFont("helvetica", "normal");
    const filas = cargos.length ? cargos : [];
    filas.forEach(c => { salto(); const a = doc.splitTextToSize(c.escuela || "", 66), b = doc.splitTextToSize(c.cargo || "", 46); doc.text(a, cols[0], y); doc.text(b, cols[1], y); doc.text(String(c.horas || ""), cols[2], y); doc.text(c.revista || "", cols[3], y); doc.text(c.alta ? fechaCortaIso(c.alta) : "", cols[4], y); y += Math.max(a.length, b.length) * 4.5 + 2; });
    for (let i = 0; i < Math.max(2, 6 - filas.length); i++){ doc.line(M, y, W - M, y); y += 8; }
    y += 4; salto(60);
    y = txt("Declaro bajo juramento que los datos consignados son correctos y completos.", M, y, {size:11, after:24});
    doc.line(W - M - 70, y, W - M, y); txt("Firma y aclaración", W - M - 70, y + 5, {size:9});
    txt("Lugar y fecha: ______________________________", M, y + 5, {size:10});
    anotar("Declaración jurada de cargos (borrador)", ini, T.ddjj);
  }
  /* Currículum */
  if (T.cv){
    const ini = desdeHoja();
    y = txt(nombre || "Apellido y nombre", M, y, {b:true, size:18, after:1});
    y = txt("Currículum docente", M, y, {size:11, after:6});
    const sec = (t) => { salto(36); y = txt(t.toUpperCase(), M, y + 2, {b:true, size:11, after:1}); doc.line(M, y - 1, W - M, y - 1); y += 3; };
    const tit = L.titulos || [], cur = L.cursos || [], car = (L.cargos || []).slice().sort((a, b) => (b.alta || "").localeCompare(a.alta || "")), jun = L.junta || [];
    sec("Formación"); (tit.length ? tit : [{titulo:"[Completar]"}]).forEach(t => { salto(); y = txt(`${t.titulo}${t.inst ? `, ${t.inst}` : ""}${t.anio ? ` (${t.anio})` : ""}`, M, y, {size:11}); });
    if (car.length){ sec("Experiencia docente"); car.forEach(c => { salto(); y = txt(`${[c.cargo, c.escuela].filter(Boolean).join(", ")}${c.horas ? `, ${c.horas} horas cátedra` : ""}${c.alta ? `, desde ${fechaCortaIso(c.alta)}` : ""}${c.baja ? ` hasta ${fechaCortaIso(c.baja)}` : ""}`, M, y, {size:11}); }); }
    if (cur.length){ sec("Capacitaciones"); cur.forEach(c => { salto(); y = txt(`${c.nombre}${c.inst ? `, ${c.inst}` : ""}${c.horas ? `, ${c.horas} h` : ""}${c.fecha ? ` (${c.fecha.slice(0, 4)})` : ""}`, M, y, {size:10.5}); }); }
    if (jun.length){ sec("Espacios curriculares"); y = txt(jun.map(x => x.materia).join(", "), M, y, {size:11}); }
    sec("Contacto"); y = txt("Teléfono: ____________________   Correo: ______________________________", M, y, {size:11});
    anotar("Currículum", ini, 1);
  }
  /* Documentos */
  for (const it of items){
    const ini = doc.getNumberOfPages() + 1;
    for (const p of it.ps){
      doc.addPage();
      const im = await loadImg(p.data), r = Math.min((W - 2 * M) / im.naturalWidth, (H - 2 * M - 8) / im.naturalHeight);
      const w = im.naturalWidth * r, h = im.naturalHeight * r;
      doc.addImage(p.data, "JPEG", (W - w) / 2, M + 6, w, h);
      doc.setFontSize(8); doc.setTextColor(120); doc.text(it.n, M, M); doc.setTextColor(0);
    }
    anotar(it.n, ini, 1);
  }
  /* Hoja para la fotocopiadora */
  doc.setPage(1); y = M + 4;
  y = txt(`${T.n}: copias para imprimir`, M, y, {b:true, size:16, after:4});
  y = txt(`${nombre ? nombre + ", " : ""}${fechaCortaIso(hoyIso())}`, M, y, {size:10, after:6});
  lista.forEach(([n, a, b, cop]) => { y = txt(`• ${n}: ${a === b ? `página ${a}` : `páginas ${a} a ${b}`}, ${cop} ${cop === 1 ? "copia" : "copias"}`, M, y, {size:12}); });
  y = txt("Imprimir en A4, una sola cara. Gracias.", M, y + 4, {size:11, after:4});
  const nomDoc = d => DOCS_CARP.find(x => x.id === d).n, faltan = T.docs.filter(([d, c]) => !c && docFalta(d, pags)).map(([d]) => nomDoc(d)), venc = T.docs.filter(([d]) => docVencido(d, pags)).map(([d]) => nomDoc(d));
  if (faltan.length) y = txt(`Falta cargar: ${faltan.join(", ")}.`, M, y, {size:10});
  if (venc.length) txt(`Vencido: ${venc.join(", ")}.`, M, y, {size:10});
  return doc.output("blob");
}
async function accionTramite(accion, id){
  const T = TRAMITES_CARP.find(t => t.id === (id || CP2.tram)); if (!T) return;
  const nombre = `${slug(T.n)}-${hoyIso()}.pdf`;
  if (accion === "imprimir"){ await imprimirTramite(T); return; }
  let blob;
  try { blob = await pdfTramite(T); }
  catch (e) { toast(e && e.message === "red" ? "Para armar el PDF hace falta conexión la primera vez. Probá con «Imprimir»." : "No se pudo armar el PDF."); return; }
  if (accion === "compartir"){
    try { await navigator.share({files:[new File([blob], nombre, {type:"application/pdf"})], title:T.n}); return; }
    catch (e) { if (e && e.name === "AbortError") return; }
  }
  await guardarArchivo(nombre, blob, "PDF descargado. Abrilo y compartilo o imprimilo desde el celular.");
}
async function imprimirTramite(T){
  const pags = await carpPaginas(), box = $("carp-print");
  const imgs = [];
  T.docs.forEach(([d]) => pags.filter(p => p.carpeta === d).forEach(p => imgs.push(`<div class="cpp"><img src="${esc(p.data)}" alt=""></div>`)));
  if (!imgs.length){ toast(T.ddjj || T.cv ? `Todavía no cargaste documentos. ${T.ddjj ? "La declaración jurada" : "El CV"} sale en «Descargar PDF».` : "Todavía no cargaste documentos para este trámite."); return; }
  box.innerHTML = imgs.join("");
  document.body.classList.add("imp-carp");
  setTimeout(() => { try { window.print(); } catch (e) { toast("Este navegador no permite imprimir desde acá. Usá «Descargar PDF»."); } setTimeout(() => { document.body.classList.remove("imp-carp"); box.innerHTML = ""; }, 600); }, 80);
  if (T.ddjj || T.cv) toast(`Se imprimen tus documentos. ${T.ddjj ? "La declaración jurada" : "El CV"} sale en «Descargar PDF».`);
}
function avisosCarpeta(){
  const hoy = hoyIso(), d30 = (() => { const d = new Date(); d.setDate(d.getDate() + 30); return isoDe(d); })(), av = [];
  carpMeta().forEach(m => { const D = DOCS_CARP.find(x => x.id === m.id); if (D && m.vence && m.vence <= d30) av.push({f:m.vence, t:m.vence < hoy ? `En tu carpeta, «${D.n}» venció el ${dm(fechaDe(m.vence))}: cargá lo nuevo.` : `En tu carpeta, «${D.n}» vence el ${dm(fechaDe(m.vence))}.`, act:"carpeta"}); });
  const L = leerLista(LEG_KEY, {}), d = new Date(), m = d.getMonth() + 1, dia = d.getDate();
  if ((m === 11 || (m === 2 && dia >= 15) || (m === 3 && dia <= 15)) && ((L.junta || []).length || (L.titulos || []).length))
    av.push({f:"5", t:"Fijate en «Comunicados y padrones» si la Junta abrió la inscripción por el SIME (en 2026 abrió en febrero y en noviembre). Revisá que estés en todas las materias y modalidades que habilita tu título.", act:"legajo"});
  const hace30 = (() => { const x = new Date(); x.setDate(x.getDate() - 30); return isoDe(x); })();
  (L.privadas || []).filter(p => p.estado === "enviado" && p.f && p.f <= hace30).slice(0, 1).forEach(p => { const e = escPorCue(p.id); if (e) av.push({f:"7", t:`Hace un mes mandaste tu CV a ${e[1]}: volvé a escribir o llamá.`, act:"carpeta"}); });
  return av.slice(0, 2);
}

/* ---------- CV, carta y escuelas privadas ---------- */
function modeloCVV122(){
  const L = leerLista(LEG_KEY, {}), tit = L.titulos || [], cur = L.cursos || [], car = L.cargos || [], jun = L.junta || [];
  return {inst:"Currículum docente", titulo:val("docente") || "", subtitulo:"Profesor/a de educación secundaria", faltaSub:"Apellido y nombre",
    datos:[["Teléfono", ""], ["Correo electrónico", ""], ["Localidad", (origenActual(juntaLeer()) || {}).loc || ""]],
    secs:[
      {h:"Formación", tableOnly:true, table:{head:["Título", "Institución", "Año"], w:[4500, 3200, 1370], rows:tit.length ? tit.map(t => [t.titulo || "", t.inst || "", t.anio || ""]) : [["", "", ""]]}},
      car.length ? {h:"Experiencia docente", tableOnly:true, table:{head:["Escuela", "Cargo o espacio", "Horas", "Período"], w:[3400, 3000, 900, 1770], rows:car.map(c => [c.escuela || "", c.cargo || "", String(c.horas || ""), [c.alta ? fechaCortaIso(c.alta) : "", c.baja ? fechaCortaIso(c.baja) : "actual"].filter(Boolean).join(" a ")])}} : {h:"Experiencia docente", body:"", falta:"Prácticas, residencias, suplencias y otros trabajos docentes"},
      cur.length ? {h:"Capacitaciones", tableOnly:true, table:{head:["Curso", "Institución", "Horas", "Año"], w:[4300, 2900, 900, 970], rows:cur.map(c => [c.nombre || "", c.inst || "", String(c.horas || ""), (c.fecha || "").slice(0, 4)])}} : null,
      jun.length ? {h:"Espacios curriculares", body:jun.map(x => x.materia).join(", ")} : null,
      {h:"Disponibilidad", body:"", falta:"Turnos y días disponibles"}].filter(Boolean),
    firmas:null};
}
function privadasCercanas(){
  const j = juntaLeer(), o = origenActual(j), q = norm(CP2.q || "");
  let lista = ESC_TUC.filter(e => e[2] === "P" && !e[13] && (!e[11] || /[STU]/.test(e[11]))).map(e => ({e, min:o && e[7] != null ? viajeEntre(o, {lat:e[7], lon:e[8]}, j.medio || "auto").min : null}));
  if (q) lista = lista.filter(x => norm(`${x.e[1]} ${x.e[4]} ${DEPTOS[x.e[5]]}`).includes(q));
  /* las que ya tienen seguimiento van siempre, aunque queden lejos */
  const seg = new Set((leerLista(LEG_KEY, {}).privadas || []).filter(p => p.estado).map(p => String(p.id))), con = x => seg.has(String(x.e[0]));
  lista.sort((a, b) => (a.min ?? 1e9) - (b.min ?? 1e9));
  return [...lista.filter(con), ...lista.filter(x => !con(x)).slice(0, q ? 30 : 15)];
}
const ESTADOS_PRIV = [["", "Sin mandar"], ["enviado", "Mandé el CV"], ["respondio", "Me respondieron"], ["entrevista", "Tengo entrevista"], ["no", "No hay vacantes"]];
function htmlCVPrivadas(){
  const L = leerLista(LEG_KEY, {}), seg = L.privadas || [], o = origenActual(juntaLeer());
  const lista = privadasCercanas(), est = id => (seg.find(x => String(x.id) === String(id)) || {}), con = lista.filter(x => est(x.e[0]).estado), sin = lista.filter(x => !est(x.e[0]).estado);
  const fila = ({e, min}) => { const s = est(e[0]); return `<li><b>${esc(e[1])}</b><small>${esc(e[3])}, ${esc(e[4])}${e[10] === "Rural" ? " (rural)" : ""}.${min != null ? ` A ${fmtMin(min)} de viaje.` : ""}</small>
      <div class="pv-acc"><label class="sr-only" for="pv-${esc(e[0])}">Cómo va con ${esc(e[1])}</label><select id="pv-${esc(e[0])}" data-pvest="${esc(e[0])}">${ESTADOS_PRIV.map(([v, l]) => `<option value="${v}"${(s.estado || "") === v ? " selected" : ""}>${l}</option>`).join("")}</select>${s.estado && s.f ? `<small>Desde el ${fechaCortaIso(s.f)}</small>` : ""}
      <button type="button" class="linkbtn" data-cvcarta="${esc(e[0])}" aria-label="Carta para ${esc(e[1])}">Carta</button>${e[6] ? `<a href="tel:${esc(e[6].replace(/[^\d+]/g, "").slice(0, 13))}" aria-label="Llamar a ${esc(e[1])}">Llamar</a>` : ""}</div></li>`; };
  return `<p>Las escuelas privadas contratan directamente, sin la Junta. Tu CV se arma con lo que cargaste en «Mi legajo». Antes de mandarlo, completá en Word el teléfono, el correo y la disponibilidad.</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-cvdoc="docx">Mi CV (Word)</button><button type="button" class="btn btn-sm" data-cvdoc="pdf">Mi CV (PDF)</button><button type="button" class="btn btn-sm" data-cvcarta="">Carta de presentación</button></div>
    <label class="pv-busca" for="pv-q">Buscar una escuela privada<input id="pv-q" type="search" placeholder="Nombre o localidad" value="${esc(CP2.q || "")}"></label>
    ${con.length ? `<h3 class="ent-h">Las que ya contactaste</h3><ul class="en-l pv-list">${con.map(fila).join("")}</ul>` : ""}
    ${sin.length || !con.length ? `<h3 class="ent-h">${CP2.q ? "Otras que coinciden" : o ? `Más cerca de ${esc(o.nombre)}` : "Escuelas privadas"}</h3>
    ${o ? "" : `<p class="hint">Elegí tu lugar de partida en «Cargos disponibles» para ordenarlas por cercanía.</p>`}
    ${sin.length ? `<ul class="en-l pv-list">${sin.map(fila).join("")}</ul>` : `<p>No encontré escuelas privadas con esa búsqueda. Probá con parte del nombre o con la localidad.</p>`}` : ""}
    <p class="hint tra-aviso">Datos del ${ESC_FUENTE}. Lapacho no manda nada por su cuenta: la carta y el CV los enviás vos.</p>`;
}
function bindCarpeta(){
  const D = $("carpeta");
  D.addEventListener("click", async e => {
    const t = e.target;
    const tb = t.closest('[data-tabs="carp"] [data-tab]'); if (tb){ CP2.tab = tb.dataset.tab; renderCarpeta(); return; }
    const vr = t.closest("[data-cver]"); if (vr){ verPagina(vr.dataset.cver); return; }
    const ac = t.closest("[data-cact]"); if (ac){ ac.disabled = true; try { await accionTramite(ac.dataset.cact, (ac.closest("[data-ctram]") || {dataset:{}}).dataset.ctram); } finally { ac.disabled = false; ac.focus({preventScroll:true}); } return; }
    const rt = t.closest("[data-crot]"); if (rt){ const p = (await carpPaginas()).find(x => x.id === rt.dataset.crot); if (p){ await rotarPagina(p); await renderCarpeta(); const b = D.querySelector(`[data-crot="${p.id}"]`); if (b) b.focus(); } return; }
    const dl = t.closest("[data-cdel]"); if (dl){ const pg = (await carpPaginas()).find(x => x.id === dl.dataset.cdel); await fotoDel(dl.dataset.cdel); await renderCarpeta(); if (pg) toast("Página borrada.", {label:"Deshacer", fn:async () => { try { await fotoPut(pg); renderCarpeta(); } catch (err) { toast("No se pudo recuperar la página."); } }}); return; }
    const cv = t.closest("[data-cvdoc]"); if (cv){ bajarDoc(modeloCV(), "curriculum-docente", cv.dataset.cvdoc, cv.dataset.cvdoc === "pdf" ? "CV en PDF descargado." : "CV descargado: completá teléfono, correo y disponibilidad."); return; }
    const ca = t.closest("[data-cvcarta]"); if (ca){ const e2 = ca.dataset.cvcarta ? escPorCue(ca.dataset.cvcarta) : null; bajarDoc(modeloCarta(e2), `carta-presentacion${e2 ? "-" + slug(e2[1]) : ""}`, "docx", "Carta descargada. Revisala y firmala."); return; }
  });
  D.addEventListener("change", async e => {
    const t = e.target;
    if (t.id === "carp-esc"){ CP2.escaner = t.checked; return; }
    if (t.dataset.cfile){
      const id = t.dataset.cfile, files = await expandirPDFs([...(t.files || [])], 10); t.value = ""; if (!files.length) return;
      toast(files.length === 1 ? "Procesando la imagen…" : `Procesando ${files.length} imágenes…`);
      try { for (const f of files){ const data = await procesarEscaner(f, CP2.escaner); await fotoPut({id:nuevoIdC("cp"), carpeta:id, data, f:hoyIso(), ts:Date.now()}); } await renderCarpeta(); renderTuDia(); toast(`«${carpNom(id)}» quedó en tu carpeta.`); }
      catch (err) { toast("No se pudo guardar la imagen. Puede que no quede espacio en este navegador."); }
      return;
    }
    /* se guarda al escribir; la lista se dibuja de nuevo al salir del campo, para no cortar a quien escribe la fecha */
    if (t.dataset.cvence){ const L = leerLista(LEG_KEY, {}); const m = (L.carpetaMeta || []).filter(x => x.id !== t.dataset.cvence); if (t.value) m.push({id:t.dataset.cvence, vence:t.value}); L.carpetaMeta = m; guardarLista(LEG_KEY, L); CP2.ab[t.dataset.cvence] = true;
      const pags = await carpPaginas(), id = t.dataset.cvence, x = document.createElement("div"), li = t.closest("[data-cdoc]"), viejo = li && li.querySelector("summary small"), est = D.querySelector(".carp-estado");
      x.innerHTML = htmlDocCarp(DOCS_CARP.find(d => d.id === id), pags.filter(p => p.carpeta === id), t.value); const nuevo = x.querySelector("summary small");
      if (viejo && nuevo) viejo.replaceWith(nuevo); if (est) est.textContent = estadoCarp(pags);
      if (document.activeElement !== t) renderCarpeta(); else t.addEventListener("blur", () => setTimeout(renderCarpeta, 0), {once:true}); renderTuDia(); return; }
    if (t.dataset.pvest != null){ const L = leerLista(LEG_KEY, {}), id = t.dataset.pvest; const p = (L.privadas || []).filter(x => x.id !== id); if (t.value) p.push({id, estado:t.value, f:hoyIso()}); L.privadas = p; guardarLista(LEG_KEY, L); await renderCarpeta(); const s = $(`pv-${id}`); if (s) s.focus(); renderTuDia(); }
  });
  D.addEventListener("toggle", e => { const x = e.target; if (!x.dataset || !x.isConnected) return; if (x.dataset.cab) CP2.ab[x.dataset.cab] = x.open; else if (x.dataset.ctram){ if (x.open) CP2.tram = x.dataset.ctram; else if (CP2.tram === x.dataset.ctram) CP2.tram = ""; } }, true);
  D.addEventListener("input", e => { if (e.target.id === "pv-q"){ CP2.q = e.target.value; clearTimeout(CP2.tq); CP2.tq = setTimeout(async () => { await renderCarpeta(); const q = $("pv-q"); if (q){ q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250); } });
}
async function abrirCarpeta(tab){
  if (!(await exigirPIN())) return;
  abrirDialogo("carpeta");
  if (tab) CP2.tab = tab;
  renderCarpeta();
}

/* ============================================================
   ¿Me conviene viajar por este cargo?
   ============================================================ */
function medidoDe(v, j){
  const o = origenActual(j); if (!o || !v.cue) return null;
  const all = ((j.medidos || {})[v.cue] || []).filter(x => x.o === o.id && x.m === (j.medio || "auto")), he = horaEntrada(v, j);
  const cerca = he != null ? all.filter(x => x.h != null && Math.abs(x.h - he) <= 1.5) : [];
  const l = (cerca.length ? cerca : all).map(x => x.min).sort((a, b) => a - b);
  return l.length ? l[Math.floor(l.length / 2)] : null;
}
function fueraDeLimites(v, j){
  const L = j.lim || {}, out = [], m = minutosIda(v, j);
  if (+L.maxMin && m != null && m > +L.maxMin) out.push(`más de ${L.maxMin} min de viaje`);
  if (+L.minHora){ const R = rindeDe(v, j); if (R && R.porHora && R.porHora < +L.minHora) out.push(`menos de ${pesos(+L.minHora)} por hora dedicada`); }
  if (L.noche && /noche|vespertin/.test(norm(v.turno || "")) && m != null && m > 20) out.push("vuelta de noche desde lejos");
  return out;
}
function htmlViajeExtra(v, j){
  const out = [], e = v.cue ? escPorCue(v.cue) : null, k = kDe(v), med = (j.midiendo || {}).k === k;
  if (e && e[10] === "Rural") out.push(`<p class="cg-rural">Escuela rural: puede corresponder un adicional por zona o ruralidad. Confirmá el porcentaje en la escuela o en tu gremio.</p>`);
  /* combinar con otro cargo cercano */
  if (v.lat != null){
    const otros = [...(j.vac || []).filter(x => x !== v && x.lat != null && kDe(x) !== k), ...Object.values(j.seg || {}).filter(s => s.estado === "asignado" && s.snap.lat != null).map(s => s.snap)];
    const cerca = otros.map(x => ({x, km:kmEntre(v, x)})).filter(z => z.km < 6 && norm(z.x.escuela || "") !== norm(v.escuela || "")).sort((a, b) => a.km - b.km)[0];
    if (cerca) out.push(`<p class="cg-comb">Cerca hay otro cargo: ${esc(cerca.x.materia || cerca.x.cargo || "")} en ${esc(cerca.x.escOficial || cerca.x.escuela || "")} (a ${fmtKm(cerca.km)} km). Si coinciden los días, podés combinarlos en un solo viaje.</p>`);
  }
  /* esperar o tomarlo */
  const H = j.hist || {}, meses = Object.keys(H).sort().slice(-12), mias = misMateriasJunta(), mi = minutosIda(v, j);
  if (meses.length >= 2 && mi != null && mias.length){
    const porMes = meses.reduce((s, m) => s + Object.entries(H[m]).filter(([mk]) => esMiMateria({materia:mk}, mias)).reduce((a, [, n]) => a + n, 0), 0) / meses.length;
    const conViaje = (j.vac || []).filter(x => esMiMateria(x, mias) && minutosIda(x, j) != null);
    const share = conViaje.length ? conViaje.filter(x => minutosIda(x, j) < mi - 10).length / conViaje.length : 0;
    const p = 1 - Math.exp(-porMes * share);
    if (porMes > 0) out.push(`<p class="cg-esp">${esc(textoEsperar(p, meses.length))}</p>`);
  }
  /* colectivo y viaje medido */
  if (v.cue && origenActual(j)){
    const col = (j.colect || {})[v.cue] || {};
    if ((j.medio || "auto") === "colectivo"){
      const s = segDe(j, v), fin = Math.max(...((s && s.horario) || []).map(h => aMin(h.fin) || 0), 0), ult = aMin(col.ultimo);
      out.push(htmlPlanCole(v, j));
      out.push(`<label class="cg-col">Último colectivo de vuelta <input type="time" data-colult="${esc(v.cue)}" value="${esc(col.ultimo || "")}"></label>${ult != null && fin && fin + 10 > ult ? `<p class="cg-sup">Salís a las ${deMin(fin)} y el último colectivo pasa a las ${col.ultimo}: no te da el tiempo.</p>` : ult != null && /noche/.test(norm(v.turno || "")) && !fin ? `<p class="hint">Cargá el horario del cargo para saber si llegás al último colectivo.</p>` : ""}`);
    }
    const ms = (j.medidos || {})[v.cue] || [], md = ms.length;
    const franja = x => x.h == null ? "" : x.h < 12 ? "a la mañana" : x.h < 18 ? "a la tarde" : "a la noche", grupos = {};
    ms.forEach(x => { const f = franja(x); if (f) (grupos[f] = grupos[f] || []).push(x.min); });
    const mediana = a => a.sort((p, q) => p - q)[Math.floor(a.length / 2)];
    if (Object.keys(grupos).length >= 2) out.push(`<p class="cg-esp">Tus viajes medidos: ${Object.entries(grupos).map(([f, a]) => `${fmtMin(mediana(a))} ${f}`).join(", ")}. Se usa el de la franja del cargo.</p>`);
    out.push(med ? `<div class="cg-med"><b>Midiendo el viaje desde las ${new Date(j.midiendo.t0).toLocaleTimeString("es-AR", {hour:"2-digit", minute:"2-digit"})}…</b><button type="button" class="btn btn-sm btn-primary" data-medfin="${esc(k)}">Llegué</button><button type="button" class="linkbtn" data-medcancel>Cancelar</button></div>`
      : `<button type="button" class="linkbtn cg-medbtn" data-medini="${esc(k)}">Medir mi viaje real${md ? ` (${md} ${md === 1 ? "medición" : "mediciones"})` : ""}</button>`);
  }
  return out.join("");
}
/* Mapa de cargos con anillos de 30, 45 y 60 minutos */
function htmlMapaCargos(j){
  const o = origenActual(j); if (!o || o.lat == null) return "";
  const pts = (j.vac || []).filter(v => v.lat != null).map(v => ({v, km:kmEntre(o, v), dx:(v.lon - o.lon) * 111.32 * Math.cos(o.lat * Math.PI / 180), dy:(v.lat - o.lat) * 110.57, m:minutosIda(v, j), C:chanceDe(v, j)}));
  if (!pts.length) return "";
  const kmDe = min => { let lo = 0, hi = 200; for (let i = 0; i < 30; i++){ const mid = (lo + hi) / 2; if (minutosViaje(mid / 1.25, j.medio || "auto").min < min) lo = mid; else hi = mid; } return lo / 1.25; };
  const anillos = [30, 45, 60].map(m => [m, kmDe(m)]), R = Math.max(anillos[2][1], ...pts.map(p => Math.hypot(p.dx, p.dy))) * 1.08, S = 150 / R;
  const color = p => p.C ? (p.C.k === "alta" ? "var(--accent)" : p.C.k === "media" ? "#c08a1e" : "var(--warn)") : "var(--muted)";
  return `<details class="cur-sub cg-mapa"><summary>Mapa de cargos desde ${esc(o.nombre)}</summary>
    <svg viewBox="-160 -160 320 320" role="img" aria-label="Mapa de cargos con zonas de 30, 45 y 60 minutos de viaje">
      ${anillos.map(([m, km]) => `<circle cx="0" cy="0" r="${(km * S).toFixed(1)}" class="cg-ring"/><text x="${(km * S * 0.71).toFixed(1)}" y="${(-km * S * 0.71).toFixed(1)}" class="cg-rt">${m} min</text>`).join("")}
      <circle cx="0" cy="0" r="5" class="cg-home"/>
      ${pts.map(p => `<circle cx="${(p.dx * S).toFixed(1)}" cy="${(-p.dy * S).toFixed(1)}" r="5" fill="${color(p)}" stroke="var(--surface)" stroke-width="1.5"><title>${esc(p.v.materia || "")} · ${esc(p.v.escOficial || p.v.escuela || "")}${p.m != null ? ` · ${fmtMin(p.m)}` : ""}</title></circle>`).join("")}
    </svg>
    <p class="hint">Cada punto es un cargo: verde, escenario favorable; ocre, intermedio; rojo, desfavorable; gris, sin dato. Son escenarios orientativos, no probabilidades. Los anillos marcan unos 30, 45 y 60 minutos de viaje en ${esc(MEDIOS[j.medio || "auto"].t.toLowerCase())}, sin contar los caminos de montaña.</p></details>`;
}
/* Horas invisibles: clase, viaje, planificación y corrección */
function htmlHorasInvisibles(j, F){
  const L = j.lim || {}, clase = horasActuales() * HORA_CATEDRA_MIN / 60, plan = +L.hPlan || 0, corr = +L.hCorr || 0;
  if (!clase && !plan && !corr) return "";
  const fuera = F ? F.h : clase, tot = Math.max(fuera, clase) + plan + corr;
  return `<p class="cg-inv"><b>Tu semana real: ${coma(Math.round(tot * 10) / 10)} horas.</b> Clase y viaje ${coma(Math.round(Math.max(fuera, clase) * 10) / 10)} h${plan ? ` · planificación ${coma(plan)} h` : ""}${corr ? ` · corrección ${coma(corr)} h` : ""}.${plan || corr ? "" : " Sumá lo que dedicás a planificar y corregir para ver tus horas invisibles."}</p>`;
}
/* Horas por semana fuera de casa y límites personales */
function horasFueraSemana(j){
  const bl = bloquesSemana(j), o = origenActual(j); if (!bl.length) return null;
  let min = 0; const dias = [...new Set(bl.map(b => b.dia))];
  dias.forEach(d => { const b = bl.filter(x => x.dia === d).sort((p, q) => p.a - q.a); const u = b.reduce((m, y) => y.b >= m.b ? y : m); min += u.b - b[0].a; [b[0].lugar, u.lugar].forEach(l => { if (o && l && l.lat != null) min += viajeEntre(o, l, j.medio || "auto").min; }); });
  return {h:min / 60, dias:dias.length};
}
function htmlLimites(j){
  const L = j.lim || {}, F = horasFueraSemana(j);
  return `<details class="cur-sub cg-lims"><summary>Mis límites para viajar${F ? ` · hoy: ${coma(Math.round(F.h * 10) / 10)} h por semana fuera de casa` : ""}</summary>
    <div class="cg-cfg"><p class="hint">Fijá tus reglas y te marcamos los cargos que no las cumplen.</p>
    <div class="cfg-grid"><div class="f"><label for="lim-min">Máximo de minutos de viaje (ida)</label><input id="lim-min" type="number" min="0" data-lim="maxMin" value="${esc(L.maxMin || "")}"></div>
    <div class="f"><label for="lim-h">Mínimo por hora dedicada ($)</label><input id="lim-h" inputmode="decimal" data-lim="minHora" value="${esc(L.minHora || "")}"></div>
    <div class="f"><label for="lim-sem">Máximo de horas por semana fuera de casa</label><input id="lim-sem" type="number" min="0" data-lim="maxSem" value="${esc(L.maxSem || "")}"></div>
    <div class="f"><label for="lim-plan">Horas por semana que planificás</label><input id="lim-plan" inputmode="decimal" data-lim="hPlan" value="${esc(L.hPlan || "")}"></div>
    <div class="f"><label for="lim-corr">Horas por semana que corregís</label><input id="lim-corr" inputmode="decimal" data-lim="hCorr" value="${esc(L.hCorr || "")}"></div></div>
    ${htmlHorasInvisibles(j, F)}
    <label class="cp-ck"><input type="checkbox" data-lim="noche"${L.noche ? " checked" : ""}> No volver de noche desde lejos</label>
    ${F && +L.maxSem && F.h > +L.maxSem ? `<p class="cg-sup">Con tus cargos actuales ya pasás tu límite de ${L.maxSem} horas por semana fuera de casa.</p>` : ""}
    ${F ? `<p class="hint">Contamos tus clases de «Mi curso» y los cargos asignados (${F.dias} ${F.dias === 1 ? "día" : "días"}), más el viaje de ida y vuelta.</p>` : ""}
    <label class="cp-ck"><input type="checkbox" data-cglim${CG.soloLim ? " checked" : ""}> Ocultar los cargos que no cumplen mis límites</label></div></details>`;
}
function bindViaje(){
  const P = $("cg-panel");
  P.addEventListener("click", e => {
    const t = e.target, j = juntaLeer();
    const mi = t.closest("[data-medini]"); if (mi){ const v = (j.vac || []).find(x => kDe(x) === mi.dataset.medini); if (!v) return; j.midiendo = {k:mi.dataset.medini, cue:v.cue, t0:Date.now()}; juntaGuardar(j); renderCargos(); toast("Empezó la medición. Cuando llegues a la escuela, tocá «Llegué»."); return; }
    const mf = t.closest("[data-medfin]"); if (mf && j.midiendo){ const min = Math.round((Date.now() - j.midiendo.t0) / 60000), o = origenActual(j); if (min < 2 || min > 300){ toast("La medición no parece un viaje (menos de 2 minutos o más de 5 horas). No se guardó."); } else { j.medidos = j.medidos || {}; const l = j.medidos[j.midiendo.cue] || []; l.push({min, o:o ? o.id : "", m:j.medio || "auto", f:hoyIso(), d:new Date().getDay(), h:new Date(j.midiendo.t0).getHours()}); j.medidos[j.midiendo.cue] = l.slice(-10); toast(`Guardado: tardaste ${fmtMin(min)}. Desde ahora se usa tu tiempo real.`); } delete j.midiendo; juntaGuardar(j); renderCargos(); return; }
    if (t.closest("[data-medcancel]")){ delete j.midiendo; juntaGuardar(j); renderCargos(); }
  });
  P.addEventListener("change", e => {
    const t = e.target, j = juntaLeer();
    if (t.dataset.colult){ j.colect = {...(j.colect || {}), [t.dataset.colult]:{ultimo:t.value}}; juntaGuardar(j); renderCargos(); return; }
    if (t.dataset.lim){ j.lim = {...(j.lim || {}), [t.dataset.lim]:t.type === "checkbox" ? t.checked : (numAR(t.value) || "")}; juntaGuardar(j); renderCargos(); return; }
    if (t.dataset.cglim != null){ CG.soloLim = t.checked; renderCargos(); }
  });
}
function bindNuevas19(){
  bindCarpeta(); bindViaje();
  $("btn-carpeta").addEventListener("click", () => abrirCarpeta());
  $("leg-panel").addEventListener("click", e => { if (e.target.closest("[data-legcarp]")) abrirCarpeta(e.target.closest("[data-legcarp]").dataset.legcarp || "docs"); });
}

