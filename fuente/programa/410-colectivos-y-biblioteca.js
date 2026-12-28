/* ============================================================
   Versión 50: Líneas de colectivo de Tucumán (02/11/2026)
   Recorridos, barrios, localidades y frecuencias de 63 líneas (206 ramales).
   Fuente: colectucus.com.ar (sitio no oficial), consultado el 2/11/2026.
   ============================================================ */
const COL_FUENTE = "Fuente: colectucus.com.ar, un sitio no oficial, consultado el 5/12/2026. Las frecuencias las calcula ese sitio con el GPS de los colectivos (datos del 7/10 al 5/12/2026). Los recorridos cambian: confirmalos antes de viajar.";
/* Normaliza nombres de calles para comparar la dirección de una escuela con los recorridos */
const COL_TIT = /\b(avenida|avda|av|diagonal|calle|pasaje|pje|boulevard|bulevar|bv|general|gral|doctor|dr|dra|coronel|cnel|presidente|pte|ingeniero|ing|teniente|tte|capitan|comandante|monsenor|mons|padre|pbro|perito|maestro|profesor|prof)\b\.?/g;
function colNorm(s){
  return " " + norm(s || "").replace(/[.,;:()«»"'/\-]/g, " ").replace(/\birigoyen\b/g, "yrigoyen").replace(/\bruta (provincial|prov|nacional|nac)\b/g, "ruta").replace(/\b(rp|rn)\s*(\d+)/g, "ruta $2")
    .replace(COL_TIT, " ").replace(/\s+/g, " ").trim() + " ";
}
/* Quita alturas: deja «24 de septiembre», «9 de julio» y «ruta 305» */
const colSinAltura = t => (" " + t + " ").replace(/ de \d{4}\b/g, " ").replace(/\bs n\b/g, " ").replace(/\bruta (\d+)/g, "ruta_$1").replace(/ \d+(?! de )\b/g, " ").replace(/ruta_(\d+)/g, "ruta $1").replace(/ (de|del|y)\s*$/, " ").replace(/\s+/g, " ");
/* Líneas, ramales y calles: se arman la primera vez que se usan (versión 212), porque demoraban la apertura */
let COL_LISTO = null;
function colX(){
  if (COL_LISTO) return COL_LISTO;
const COL_LINEAS = COL_DATA.map(([n, tipo, emp, gal, url, nota, rs]) => {
  const L = {n, tipo:tipo.replace(/ \(.*\)$/, ""), gps:/GPS en vivo/.test(tipo) && !/sin GPS/.test(tipo), emp, gal, url, nota, num:(/\d+/.exec(n) || [""])[0]};
  L.r = rs.map(([nom, km, par, loc, b, r, t, h], i) => ({L, i, nom, km, par, loc, b, r, t, h, txt:colNorm(`${r} ${t}`), locs:String(loc || "").split(/,| y /).map(x => colNorm(x).trim()).filter(Boolean), hay:colNorm(`${n} ${nom} ${emp} ${loc} ${b} ${r} ${t}`)}));
  return L;
});
const COL_RAMALES = COL_LINEAS.flatMap(L => L.r);
/* Vocabulario de calles: sale de los recorridos detallados de las líneas urbanas */
const COL_CALLES = (() => {
  const set = new Set();
  COL_RAMALES.forEach(R => String(R.r || "").replace(/\.$/, "").split(/,| y (?:vuelve |regresa )?(?:por )?/).forEach(p => {
    const c = colSinAltura(colNorm(p.replace(/^\s*(desde|por|luego por|hasta)\s+/i, ""))).trim();
    if (c.length >= 3 && !/sin nombre|^(desde|por|vuelve|regresa)\b|^s n$/.test(c)) set.add(c);
  }));
  return [...set].sort((a, b) => b.length - a.length);
})();
/* Formas cortas de las calles: «Alberdi» por «Juan Bautista Alberdi», «Alem» por «Leandro N. Alem» */
const COL_ALIAS = (() => {
  const m = new Map([["congreso", "congreso de tucuman"]]), ult = {};
  COL_CALLES.forEach(c => { const w = c.split(" "); if (w.length > 1 && !/ (de|del) /.test(" " + c + " ")) { const u = w[w.length - 1]; ult[u] = (ult[u] || []).concat(c); } });
  Object.entries(ult).forEach(([u, cs]) => { if (cs.length === 1 && u.length >= 4 && !COL_CALLES.includes(u)) m.set(u, cs[0]); });
  return m;
})();
const COL_FORMAS = [...COL_CALLES.map(c => [c, c]), ...[...COL_ALIAS].map(([a, c]) => [a, c])].sort((x, y) => y[0].length - x[0].length);
  return COL_LISTO = {lineas:COL_LINEAS, ramales:COL_RAMALES, alias:COL_ALIAS, formas:COL_FORMAS};
}
const colTiene = (txt, c) => txt.includes(" " + c + " ");
const colPasa = (txt, c) => colTiene(txt, c) || [...colX().alias].some(([a, x]) => x === c && colTiene(txt, a));
/* Calles de una dirección (del padrón o escrita a mano) */
function colCallesDe(dir){
  let t = colSinAltura(colNorm(dir)); const out = [];
  colX().formas.forEach(([f, c]) => { if (colTiene(t, f)){ if (!out.includes(c)) out.push(c); t = t.replace(" " + f + " ", " | "); } });
  return out;
}
const colEsCapital = loc => /san miguel de tucuman|^\s*capital\s*$/.test(norm(loc || ""));
/* Ramales para una escuela: por la calle y, fuera de la Capital, por la localidad */
function colParaEscuela(dir, loc){
  const calles = colCallesDe(dir || "");
  const calle = colX().ramales.filter(R => calles.some(c => colPasa(R.txt, c)));
  const ln = colNorm(loc || "").trim(), local = !ln || colEsCapital(loc) || ln.length < 4 ? [] : colX().ramales.filter(R => !calle.includes(R) && R.locs.includes(ln));
  return {calles, calle, local};
}
function colBuscar(q){
  const t = String(q || "").trim(); if (!t) return [];
  if (/^\d{1,3}$/.test(t)) return colX().ramales.filter(R => R.L.num === t);
  const ws = colNorm(t).split(" ").filter(w => w.length > 2 && !/^(de|del|la|las|los|el|por|en|y)$/.test(w));
  if (!ws.length) return [];
  return colX().ramales.filter(R => ws.every(w => R.hay.includes(" " + w) ));
}
const colNombre = R => `${R.L.n}${R.L.r.length > 1 || norm(R.nom) !== norm(R.L.n) ? ` · ${R.nom}` : ""}`;
const colFrase = R => { const l = /^Línea/.test(R.L.n) ? `la ${R.L.n}` : R.L.n; return R.L.r.length > 1 || norm(R.nom) !== norm(R.L.n) ? `el ramal ${R.nom} de ${l}` : l; };
function colAgrupar(rs){
  const m = new Map(); rs.forEach(R => { if (!m.has(R.L)) m.set(R.L, []); m.get(R.L).push(R); });
  return [...m].map(([L, v]) => `${L.n}${L.r.length > 1 ? ` (${v.map(R => R.nom).join(", ")})` : ""}`);
}
/* Cada cuántos minutos pasa, si la fuente lo dice */
function colFrecuencia(h){ const m = /cada (\d+)(?: a (\d+))? min/.exec(h || ""); return m ? {min:+m[1], max:+(m[2] || m[1])} : null; }
const colKm = R => parseFloat(String(R.km).replace(",", ".")) || 0;
function colProblemas(R){
  const km = colKm(R), par = +R.par || 0, f = colFrecuencia(R.h), out = [];
  if (km && par > 1) out.push([`${cap(colFrase(R))} recorre ${R.km} km y tiene ${par} paradas. ¿Cuántos metros hay, en promedio, entre una parada y la siguiente?`, `Unos ${Math.round(km * 1000 / par / 10) * 10} m (${R.km} km ÷ ${par} paradas, tomando la vuelta completa).`]);
  if (km) out.push([`Si la vuelta completa tarda 1 h 30 min, ¿cuál es la velocidad media del colectivo? ¿Por qué es menor que la velocidad máxima permitida en la ciudad?`, `${coma(Math.round(km / 1.5 * 10) / 10)} km/h. Las paradas, los semáforos y el tránsito bajan el promedio. Mejor todavía: que el curso mida el tiempo real y recalcule.`]);
  if (f) out.push([`En algunos horarios pasa cada ${f.min} minutos${f.max !== f.min ? ` y en otros cada ${f.max}` : ""}. ¿Cuántos colectivos pasan por la misma parada en una hora${f.max !== f.min ? " en cada caso" : ""}?`, f.max !== f.min ? `Entre ${Math.floor(60 / f.max)} y ${Math.floor(60 / f.min)} por hora.` : `${Math.floor(60 / f.min)} por hora.`]);
  if (km) out.push([`Un colectivo gasta unos 35 litros de gasoil cada 100 km. ¿Cuánto gasta en una vuelta? ¿Y en un día de 15 vueltas?`, `${coma(Math.round(km * 0.35 * 10) / 10)} litros por vuelta y ${coma(Math.round(km * 0.35 * 15))} litros por día. El consumo de 35 L/100 km es un valor de referencia: conviene que el curso lo investigue.`]);
  return out;
}
function htmlRamal(R, abierto){
  const P = colProblemas(R);
  return `<li><details class="lin-r"${abierto ? " open" : ""}><summary><b>${esc(colNombre(R))}</b> <span class="der-k">${esc(R.L.tipo)}</span>${R.L.gps ? `<span class="der-k si">Con GPS</span>` : ""}<small>${esc(R.km)} km · ${esc(R.par)} paradas${R.loc ? ` · ${esc(R.loc)}` : ""}</small></summary>
    <div class="lin-b">
      ${R.b ? `<p><b>Barrios:</b> ${esc(R.b)}</p>` : ""}
      ${R.r ? `<p><b>Recorrido:</b> ${esc(R.r)}</p>` : R.t ? `<p><b>Recorrido:</b> ${esc(R.t)}</p>` : `<p class="hint">La fuente no detalla las calles de este ramal.</p>`}
      ${R.h ? `<p><b>Horarios:</b> ${esc(R.h)}</p>` : ""}
      ${R.L.nota && R.i === R.L.r.length - 1 ? `<p class="hint">${esc(R.L.nota)}</p>` : ""}
      <p class="hint">Empresa: ${esc(R.L.emp)}${R.L.url ? ` · <a href="${esc(R.L.url)}" target="_blank" rel="noopener">Ficha de la línea<span class="sr-only"> (abre en otra pestaña)</span></a>` : ""}</p>
      ${P.length ? `<details class="lin-cl"><summary>Para usar en clase: ${P.length} problemas con datos reales</summary><ol>${P.map(([q, a]) => `<li>${esc(q)}<br><small><b>Respuesta:</b> ${esc(a)}</small></li>`).join("")}</ol>
        <button type="button" class="btn btn-sm" data-lin-copiar="${colX().ramales.indexOf(R)}">Copiar los problemas</button></details>` : ""}
    </div></details></li>`;
}
function htmlListaRamales(rs, max){
  if (!rs.length) return "";
  const v = rs.slice(0, max || 30);
  return `<ul class="lin-l">${v.map(R => htmlRamal(R, rs.length === 1)).join("")}</ul>${rs.length > v.length ? `<p class="hint">Se muestran ${v.length} de ${rs.length}. Escribí algo más para achicar la lista.</p>` : ""}`;
}
const LIN = {tab:"buscar", q:"", esc:"", escQ:""};
const LIN_TABS = [["buscar", "Buscar"], ["viaje", "De un lugar a otro"], ["escuela", "Por escuela"]];
function linPref(){ const p = leerPref().lineas; return p && typeof p === "object" ? p : {}; }
function htmlLineas(){
  const p = linPref();
  if (LIN.tab === "viaje"){
    const a = colBuscar(p.a), b = colBuscar(p.b), ambos = p.a && p.b ? a.filter(R => b.includes(R)) : [];
    return `<div class="cfg-grid"><div class="f"><label for="lin-a">Desde</label><input id="lin-a" type="search" autocomplete="off" placeholder="Tu calle, barrio o localidad" value="${esc(p.a || "")}"></div>
      <div class="f"><label for="lin-b">Hasta</label><input id="lin-b" type="search" autocomplete="off" placeholder="Calle, barrio o localidad de la escuela" value="${esc(p.b || "")}"></div></div>
      <p class="hint">Busca los ramales que pasan por los dos lugares, sin trasbordo. Sirve con nombres de calles («Mate de Luna», «Avenida Roca»), barrios («Ciudadela») o localidades («Yerba Buena»). Fijate el sentido: muchos recorridos son circulares.</p>
      <div id="lin-res" aria-live="polite">${!p.a || !p.b ? `<p class="hint">Completá los dos lugares.</p>` : ambos.length ? `<p class="lin-n">${ambos.length === 1 ? "Un ramal pasa" : `${ambos.length} ramales pasan`} por los dos lugares.</p>${htmlListaRamales(ambos)}` : `<p class="lin-n">Ningún ramal pasa por los dos lugares${!a.length ? `: no encontré «${esc(p.a)}»` : !b.length ? `: no encontré «${esc(p.b)}»` : ". Hay que combinar dos colectivos"}.</p>`}</div>`;
  }
  if (LIN.tab === "escuela"){
    const e = LIN.esc ? escPorCue(LIN.esc) : null;
    let res = "";
    if (e){
      const {calles, calle, local} = colParaEscuela(e[3], e[4]);
      res = `<p class="lin-n"><b>${esc(e[1])}</b><br><small>${esc(e[3])}, ${esc(e[4])}</small></p>
        ${calles.length ? `<p>Calles que reconozco en la dirección: ${calles.map(c => `<span class="der-k">${esc(cap(c))}</span>`).join(" ")}</p>` : `<p class="hint">No reconozco la calle de esta dirección en los recorridos con detalle de calles.</p>`}
        ${calle.length ? `<h3 class="lic-h">Pasan por esa calle</h3>${htmlListaRamales(calle)}<p class="hint">El recorrido dice la calle, no la cuadra: en una avenida larga el colectivo puede pasar lejos de la escuela.</p>` : calles.length ? `<p class="hint">Ningún ramal informa que pase por esa calle.</p>` : ""}
        ${local.length ? `<h3 class="lic-h">Llegan a ${esc(e[4])}</h3>${htmlListaRamales(local)}` : ""}
        ${!calle.length && !local.length ? `<p class="hint">No encontré líneas para esta escuela. Si es rural, probá con «Colectivos TESA y Exprebus» o buscá la localidad en «Buscar».</p>` : ""}`;
    }
    return `<div class="f"><label for="lin-eq">Escuela</label><input id="lin-eq" type="search" autocomplete="off" placeholder="Nombre, número o localidad" value="${esc(LIN.escQ)}"></div>
      <ul class="cg-bres" id="lin-eres">${LIN.escQ && !e ? htmlEscLin(LIN.escQ) : ""}</ul><div id="lin-res" aria-live="polite">${res}</div>`;
  }
  const rs = colBuscar(LIN.q);
  return `<div class="f"><label for="lin-q">Número de línea, calle, barrio o localidad</label><input id="lin-q" type="search" autocomplete="off" placeholder="Por ejemplo: 7, Mate de Luna, Ciudadela o Tafí Viejo" value="${esc(LIN.q)}"></div>
    <div id="lin-res" aria-live="polite">${!LIN.q ? `<p class="hint">Hay ${colX().lineas.length} líneas y ${colX().ramales.length} ramales: urbanas, interurbanas y rurales.</p>` : rs.length ? `<p class="lin-n">${rs.length === 1 ? "1 ramal" : `${rs.length} ramales`}</p>${htmlListaRamales(rs)}` : `<p class="lin-n">No encontré ramales con «${esc(LIN.q)}».</p>`}</div>`;
}
function htmlEscLin(q){
  const t = normEsc(q), ws = t.split(" ").filter(w => w.length > 1 && !GENERICAS.has(w));
  if (!ws.length) return "";
  const res = escIdx().filter(x => ws.every(w => (x.t + " " + x.loc).includes(w))).slice(0, 8);
  return res.length ? res.map(x => `<li><button type="button" data-lin-esc="${x.e[0]}"><b>${esc(x.e[1])}</b><small>${esc(x.e[3])}, ${esc(x.e[4])}</small></button></li>`).join("") : `<li class="hint">No encontré escuelas con esas palabras.</li>`;
}
function renderLineas(foco){
  const P = $("lin-panel"); if (!P) return;
  document.querySelectorAll('[data-tabs="lin"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === LIN.tab)));
  P.innerHTML = htmlLineas();
  if (foco){ const n = $(foco); if (n){ n.focus(); if (n.setSelectionRange && typeof n.value === "string") n.setSelectionRange(n.value.length, n.value.length); } }
}
/* Solo actualiza los resultados mientras se escribe, sin perder el foco */
function renderLineasRes(){
  const tmp = document.createElement("div"); tmp.innerHTML = htmlLineas();
  const n = tmp.querySelector("#lin-res"), d = $("lin-res"); if (n && d) d.innerHTML = n.innerHTML;
  const er = tmp.querySelector("#lin-eres"), de = $("lin-eres"); if (er && de) de.innerHTML = er.innerHTML;
}
function abrirLineas(tab, q){
  if (tab) LIN.tab = tab;
  if (tab === "buscar" && q != null) LIN.q = q;
  if (tab === "escuela" && q){ LIN.esc = q; const e = escPorCue(q); LIN.escQ = e ? e[1] : ""; }
  renderLineas(); abrirDialogo("lineas");
}
function prepararLineas(){
  if (!$("lineas")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="lineas" aria-labelledby="lineas-t"><div class="lib-in">
    <div class="lib-head"><h2 id="lineas-t">Líneas de colectivo de Tucumán</h2><button type="button" class="linkbtn" data-cerrar="lineas">Cerrar</button></div>
    <p class="hint">Qué línea pasa por una calle, un barrio, una localidad o una escuela, con sus barrios, su recorrido y sus horarios.</p>
    <div class="seg tabs" role="group" aria-label="Sección" data-tabs="lin">${LIN_TABS.map(([k, n]) => `<button type="button" data-tab="${k}" aria-pressed="${k === LIN.tab}">${n}</button>`).join("")}</div>
    <div class="cp-panel" id="lin-panel"></div>
    <p class="hint lin-f">${esc(COL_FUENTE)}</p></div></dialog>`);
  const cole = $("btn-cole");
  if (cole && !$("btn-lineas")) cole.insertAdjacentHTML("afterend", `<button type="button" role="menuitem" id="btn-lineas"><b>Líneas de colectivo de Tucumán</b><small>Qué línea pasa por una calle, un barrio o una escuela, y sus horarios</small></button>`);
}
try { prepararLineas(); } catch (e) { logSilencioso(e); }
function bindLineas(){
  const b = $("btn-lineas"); if (b && !b.dataset.ok){ b.dataset.ok = "1"; b.addEventListener("click", () => abrirLineas()); }
  const D = $("lineas"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  const tm = {};
  D.addEventListener("input", e => {
    const id = e.target.id; if (!["lin-q", "lin-a", "lin-b", "lin-eq"].includes(id)) return;
    clearTimeout(tm[id]);
    tm[id] = setTimeout(() => {
      if (id === "lin-q") LIN.q = e.target.value;
      else if (id === "lin-eq"){ LIN.escQ = e.target.value; LIN.esc = ""; }
      else { const p = linPref(); p[id === "lin-a" ? "a" : "b"] = e.target.value.trim(); prefSet("lineas", p); }
      renderLineasRes();
    }, 180);
  });
  D.addEventListener("click", async e => {
    const tb = e.target.closest('[data-tabs="lin"] [data-tab]');
    if (tb){ LIN.tab = tb.dataset.tab; renderLineas(); tb.focus(); return; }
    const pe = e.target.closest("[data-lin-esc]");
    if (pe){ LIN.esc = pe.dataset.linEsc; const x = escPorCue(LIN.esc); LIN.escQ = x ? x[1] : ""; renderLineas(); const r = $("lin-res"); if (r){ r.setAttribute("tabindex", "-1"); r.focus(); } return; }
    const cp = e.target.closest("[data-lin-copiar]");
    if (cp){
      const R = colX().ramales[+cp.dataset.linCopiar]; if (!R) return;
      const txt = [`Problemas con ${colFrase(R)} (Tucumán)`, ...colProblemas(R).map(([q], i) => `${i + 1}. ${q}`), "", `Datos: ${R.km} km, ${R.par} paradas. ${COL_FUENTE}`].join("\n");
      try { await navigator.clipboard.writeText(txt); toast("Problemas copiados. Pegalos en tu planificación o en la guía."); } catch (err) { toast("No se pudo copiar. Seleccioná el texto y copialo a mano."); }
    }
  });
}
/* En «Cargos disponibles», cada escuela muestra las líneas que pasan por su calle */
function htmlEscuelaViaje(v, j){ return htmlEscuelaViajeV48(v, j); }
function htmlLineasEsc(v){
  let h = "";
  if (v.cue && (v.dir || v.localidad)){
    try {
      const {calle, local} = colParaEscuela(v.dir, v.localidad);
      const g1 = colAgrupar(calle), g2 = colAgrupar(local);
      if (g1.length || g2.length) h += `<div class="cg-lin"><b>Colectivos de línea:</b> ${g1.length ? `por su calle pasan ${esc(g1.slice(0, 6).join("; "))}${g1.length > 6 ? ` y ${g1.length - 6} más` : ""}.` : ""}${g2.length ? ` ${g1.length ? "Además llegan" : "Llegan"} a ${esc(v.localidad)}: ${esc(g2.slice(0, 6).join("; "))}${g2.length > 6 ? ` y ${g2.length - 6} más` : ""}.` : ""} <button type="button" class="linkbtn" data-lin-cue="${esc(v.cue)}">Ver recorridos y horarios</button></div>`;
    } catch (e) { logSilencioso(e); }
  }
  return h;
}
function init60(){
  try {
    bindLineas();
    if (!init60.ok){ init60.ok = true; document.addEventListener("click", e => { const b = e.target.closest("button[data-lin-cue]"); if (b) abrirLineas("escuela", b.dataset.linCue); }); }
  } catch (e) { registrarError("init60", e); }
}
CT_RUTAS.push({id:"lineas", t:"Líneas de colectivo de Tucumán", d:"Qué línea pasa por una calle, un barrio o una escuela.", a:ctBtn("btn-lineas"), p:[[/\blinea \d+|\bque (colectivo|linea|cole)s? (me )?(lleva|deja|pasa|tomo|agarro|va)|colectivo\w* (urbano|de linea|de la ciudad)|recorrido\w* de(l| los| la)? (colectivo|linea|cole)|por donde pasa (el|la) (colectivo|linea|cole)|como llego (a|hasta) la escuela/, 8]]});

/* ============================================================
   Biblioteca del docente (versión 51)
   Fichas de libros para docentes,
   leídas el 05/11/2026. Cada ficha dice qué contiene el archivo y qué se pudo leer.
   ============================================================ */
const BIB_DRIVE = "https://drive.google.com/drive/my-drive";
const BIB_TIPOS = {did:"Aprendizaje y didáctica", fis:"Física para el aula", epi:"Naturaleza de la ciencia", div:"Divulgación", inv:"Investigación en didáctica"};
const BIB_LIBROS = [
  {id:"driver", tipo:"did", t:"Ideas científicas en la infancia y la adolescencia", a:"Rosalind Driver, Edith Guesne y Andrée Tiberghien (comps.)",
    ref:"Driver, R., Guesne, E. y Tiberghien, A. (1992). Ideas científicas en la infancia y la adolescencia (2.ª ed.). Madrid: Morata y Ministerio de Educación y Ciencia.",
    url:"",
    arch:"Libro completo.", lect:"Leí los capítulos 1 a 5 (luz, electricidad, calor y temperatura, fuerza y movimiento). Del 6 al 10 tomé lo que dice el índice.",
    porque:"Es el libro más útil de la carpeta para planificar Física: dice, tema por tema, qué piensan los chicos antes de que se lo enseñes y qué pasa cuando se les enseña.",
    ideas:[
      ["Los alumnos llegan con ideas propias sobre los fenómenos, aunque nunca se los hayan enseñado. Salen de la experiencia diaria, de lo que conversan y de los medios.", "cap. 1, pp. 19-20"],
      ["Esas ideas son personales, pueden parecer incoherentes y son estables: siguen ahí aunque el experimento o la explicación digan otra cosa.", "cap. 1, pp. 20-23"],
      ["Un mismo alumno usa explicaciones distintas según el contexto. Que acierte un ejercicio no prueba que haya cambiado la idea.", "cap. 10, p. 296 (según el índice)"],
      ["En fuerza y movimiento, el conflicto no alcanza solo: hace falta discusión. La idea nueva tiene que resultar inteligible, plausible y provechosa (Hewson).", "cap. 5, pp. 156-163"],
      ["Rasgos que se repiten en todos los temas: pensamiento guiado por lo que se ve, foco en una parte del sistema, causa lineal (una causa, un efecto) y conceptos sin diferenciar, como calor y temperatura.", "cap. 10, pp. 291-296 (según el índice)"]],
    aula:["Antes de cada unidad, una pregunta diagnóstica que haga aparecer la idea previa del tema (en «Ideas previas» tenés una por tema).", "Predecir, observar y explicar: que escriban qué va a pasar antes de mostrarlo, y que después discutan por qué falló la predicción.", "Volver sobre la misma idea en otro contexto días después: la idea previa reaparece si se trabajó una sola vez."],
    ojo:"Los estudios son de los años 80, con alumnos de 10 a 16 años de Europa, Estados Unidos e Israel. Las ideas se repiten en todos lados, pero conviene comprobarlas con tu curso.",
    tags:"ideas previas concepciones alternativas luz vision sombra electricidad circuito corriente calor temperatura fuerza movimiento inercia aire gas presion particulas materia disolucion combustion tierra gravedad",
    anios:["7", "8", "9", "10", "11", "12"]},
  {id:"ausubel78", tipo:"did", t:"Psicología educativa. Un punto de vista cognoscitivo (fragmento)", a:"David P. Ausubel",
    ref:"Ausubel, D. P. (1978). Psicología educativa. Un punto de vista cognoscitivo. México: Trillas.",
    url:"",
    arch:"No es el libro entero: son las páginas 36 y 37 del capítulo 1, el apartado «Tipos de aprendizaje». El nombre del archivo menciona a Novak y Hanesian, pero la portada escaneada es la edición de Trillas de 1978 firmada solo por Ausubel.", lect:"Leí el fragmento completo.",
    porque:"Separa dos preguntas que se suelen mezclar: cómo le llega el contenido al alumno (se lo dan o lo descubre) y cómo lo aprende (de memoria o con significado).",
    ideas:[
      ["Hay dos distinciones independientes: aprendizaje por recepción o por descubrimiento, y aprendizaje mecánico (por repetición) o significativo.", "cap. 1, p. 37"],
      ["La mayor parte de lo que un alumno sabe no lo descubrió: se lo enseñaron, casi siempre con palabras.", "cap. 1, p. 37"],
      ["Recibir una explicación no obliga a aprender de memoria. Una exposición puede dar aprendizaje significativo.", "cap. 1, p. 37"],
      ["Lo que caracteriza al aprendizaje significativo es que lo nuevo se relaciona con lo que el alumno ya sabe.", "cap. 1, p. 36"]],
    aula:["No hace falta que todo sea «por descubrimiento». Una explicación tuya puede ser la mejor opción si la apoyás en algo que ya saben.", "Al planificar, preguntate dos cosas por separado: cómo les llega el contenido y qué hacen con él para darle sentido."],
    ojo:"Es un fragmento de dos páginas. Para fundamentar con más detalle usá la ficha de «Adquisición y retención del conocimiento».",
    tags:"aprendizaje significativo recepcion descubrimiento memoria repeticion exposicion explicacion conocimientos previos", anios:[]},
  {id:"ausubel02", tipo:"did", t:"Adquisición y retención del conocimiento. Una perspectiva cognitiva", a:"David P. Ausubel",
    ref:"Ausubel, D. P. (2002). Adquisición y retención del conocimiento. Una perspectiva cognitiva. Barcelona: Paidós. (Original de 2000).",
    url:"",
    arch:"Libro completo, escaneado con reconocimiento de texto de calidad irregular.", lect:"Leí el prólogo y los primeros capítulos. El resto, por el sumario.",
    porque:"Es la versión madura de la teoría de la asimilación. Sirve para justificar por qué empezás por las ideas generales y por qué volvés a relacionar los temas al cerrar.",
    ideas:[
      ["Para que haya aprendizaje significativo hacen falta dos cosas: un material que se pueda relacionar de manera no arbitraria con lo que el alumno sabe, y una disposición del alumno a relacionarlo.", "cap. 1, pp. 25-30"],
      ["Lo nuevo se ancla en ideas que ya están en la estructura cognitiva. Si no hay dónde anclarlo, se aprende de memoria y se olvida pronto.", "cap. 1"],
      ["Diferenciación progresiva: se presenta primero lo más general e inclusivo y después se va a los detalles.", "cap. 1, p. 33"],
      ["Reconciliación integradora: hay que mostrar en qué se parecen y en qué se diferencian las ideas nuevas de las que ya se conocían.", "cap. 1, p. 33"],
      ["El organizador previo es un recurso concreto: un texto o esquema breve, más general que el contenido, que se da antes para preparar el anclaje.", "cap. 1 (lo presenta) y capítulos siguientes"]],
    aula:["Abrí la unidad con un esquema general (un mapa del tema) y volvé a él al cerrar cada clase.", "En el cierre, una consigna de comparación: «¿En qué se parece y en qué se diferencia esto de lo que vimos antes?».", "Si notás que no hay conocimientos previos donde anclar, dedicá la primera clase a construirlos, no a definir."],
    ojo:"El texto escaneado tiene errores de lectura. Verificá las citas textuales en el PDF antes de copiarlas.",
    tags:"aprendizaje significativo asimilacion anclaje organizador previo diferenciacion progresiva reconciliacion integradora estructura cognitiva conocimientos previos", anios:[]},
  {id:"vygotsky", tipo:"did", t:"Pensamiento y lenguaje", a:"Lev S. Vygotsky",
    ref:"Vygotsky, L. S. (1995). Pensamiento y lenguaje. Buenos Aires: Fausto. (Original de 1934).",
    url:"",
    arch:"Libro completo, con prólogo de José Itzigsohn y los comentarios de Piaget.", lect:"Leí el índice y los capítulos 1 y 6.",
    porque:"El capítulo 6 trata justamente de cómo aprenden los chicos los conceptos científicos en la escuela.",
    ideas:[
      ["Los conceptos espontáneos (los de la vida diaria) y los científicos (los de la escuela) siguen caminos distintos: unos van de lo concreto a lo general y los otros al revés. Se apoyan entre sí.", "cap. 6, pp. 119-123"],
      ["La enseñanza sirve cuando se adelanta al desarrollo: hay que trabajar en la zona de desarrollo próximo, lo que el alumno todavía no hace solo pero sí con ayuda.", "cap. 6"],
      ["Dar solo problemas que el chico ya resuelve sin ayuda es enseñar hacia su debilidad y no hacia su fortaleza.", "cap. 6"],
      ["Pensamiento y palabra están unidos: el significado de una palabra cambia a medida que el concepto se desarrolla.", "cap. 7, p. 159"]],
    aula:["Planificá una tarea que no puedan resolver solos y prevé la ayuda: pares, preguntas guía, un ejemplo resuelto a medias.", "Partí del concepto cotidiano («pesado», «calor», «fuerza» en la calle) y mostrá dónde coincide y dónde no con el de la física.", "Pedí que expliquen con sus palabras y por escrito: hablar el concepto es parte de aprenderlo."],
    ojo:"Es un libro teórico y denso. Para la fundamentación alcanza con el capítulo 6.",
    tags:"zona de desarrollo proximo andamiaje ayuda pares lenguaje palabra concepto cientifico cotidiano espontaneo interaccion", anios:[]},
  {id:"pssc", tipo:"inv", t:"PSSC: Physical Science Study Committee (presentación)", a:"Danilo Reis, Monalisa Rodrigues, Mário Oliveira y André Borges",
    ref:"Reis, D., Rodrigues, M., Oliveira, M. y Borges, A. (s. f.). PSSC: Physical Science Study Committee [presentación de diapositivas, en portugués].",
    url:"",
    arch:"No es el libro del PSSC: es una presentación en portugués, hecha por estudiantes brasileños, sobre la historia del proyecto.", lect:"Leí la presentación completa.",
    porque:"Sirve como caso para pensar qué pasa cuando un curso de Física pone el experimento en el centro y deja afuera la vida cotidiana.",
    ideas:[
      ["El PSSC nació en 1956 en el MIT (Zacharias y Friedman), con científicos, profesores, psicólogos y técnicos. Incluía libro, guías de laboratorio, guías del profesor, películas, pruebas y equipos.", "presentación"],
      ["Trataba la óptica con un enfoque ondulatorio y prácticas de laboratorio en grupo con espejos y lentes.", "presentación"],
      ["En Brasil casi no se adoptó, pero cambió la práctica: más laboratorio, más discusión en clase y más cuidado al elegir el libro.", "presentación"],
      ["Críticas: casi nada de aplicaciones tecnológicas ni sociales, textos largos y lejanos al alumno, matemática pesada y el experimento convertido en fin en sí mismo.", "presentación"]],
    aula:["Usá el experimento para responder una pregunta, no como espectáculo: decí antes qué se quiere averiguar.", "Sumá siempre una aplicación cotidiana o social del tema (el enfoque CTS que pide Lapacho en la fundamentación epistemológica)."],
    ojo:"No reemplaza al material original del PSSC. Si querés citar el proyecto, hacelo como antecedente histórico.",
    tags:"laboratorio experimento practica optica ondas espejos lentes historia de la ensenanza cts", anios:["10", "11", "12"]},
  {id:"actas", tipo:"inv", t:"27 Encuentros de Didáctica de las Ciencias Experimentales (Actas)", a:"José Luis Bravo Galán (ed.)",
    ref:"Bravo Galán, J. L. (Ed.). (2016). Actas de los 27 Encuentros de Didáctica de las Ciencias Experimentales. Badajoz: Universidad de Extremadura.",
    url:"",
    arch:"Actas completas del congreso de septiembre de 2016 en Badajoz (más de 1200 páginas).", lect:"Leí el índice y las primeras comunicaciones.",
    porque:"Son trabajos cortos y recientes de profesores e investigadores. Sirven para encontrar una secuencia ya probada sobre un tema.",
    ideas:[
      ["Concepciones alternativas y diseño de clases para el contenido de concentración (Herrera, Morales y Jara).", "p. 41"],
      ["Ideas del alumnado de primaria sobre la energía de las máquinas (Molina, Martínez y Naranjo).", "p. 81"],
      ["Qué incluyen los maestros en formación sobre la energía en sus propuestas de enseñanza.", "p. 311"],
      ["Análisis de guiones de laboratorio elaborados por docentes en formación.", "p. 495"],
      ["El efecto Sísifo: dificultades para transferir la resolución de problemas de la ciencia a la vida diaria.", "p. 757"],
      ["Evolución de la competencia en el uso del concepto de densidad.", "p. 805"],
      ["«Control de velocidad: ¿cómo detectar la velocidad de un coche en movimiento?»", "p. 1179"],
      ["Persistencia de concepciones alternativas.", "p. 1223"]],
    aula:["Buscá en el índice el tema que vas a dar: muchas comunicaciones traen la secuencia y el instrumento con que evaluaron.", "Para tu Trabajo Final o la residencia, citá estas comunicaciones como antecedentes."],
    ojo:"Son comunicaciones de congreso: muestras chicas y resultados preliminares. Sirven como idea, no como prueba.",
    tags:"energia densidad velocidad concepciones alternativas laboratorio resolucion de problemas indagacion naturaleza de la ciencia evaluacion", anios:[]},
  {id:"hewitt", tipo:"fis", t:"Física conceptual (10.ª edición)", a:"Paul G. Hewitt",
    ref:"Hewitt, P. G. (2007). Física conceptual (10.ª ed.). México: Pearson Educación.",
    url:"",
    arch:"Libro completo escaneado como imágenes (821 páginas). No tiene texto que se pueda leer ni buscar.", lect:"No pude leer el contenido. Esta ficha se basa en lo que se sabe del libro, no en tu archivo.",
    porque:"Explica primero la idea física con palabras y ejemplos cotidianos y deja las fórmulas para después. Es ideal para el Ciclo Básico.",
    ideas:[
      ["Enfoque conceptual: la física se entiende antes de calcularse.", "prefacio"],
      ["Cada capítulo trae preguntas cortas de comprobación dentro del texto y, al final, preguntas de razonamiento y ejercicios ordenados por dificultad.", "todos los capítulos"],
      ["Recorre mecánica, materia, calor, sonido, electricidad y magnetismo, luz y física atómica y nuclear.", "índice general"]],
    aula:["Usá sus preguntas de razonamiento como ticket de salida o como pregunta inicial.", "Para 1.º a 3.º año es más adecuado que Giancoli; en 5.º y 6.º combinalo con problemas numéricos."],
    ojo:"Como el PDF es una imagen, si querés citarlo con página tenés que buscarla vos en el archivo. Se puede pasar por reconocimiento de texto si lo necesitás.",
    tags:"fisica mecanica movimiento fuerza energia calor temperatura sonido ondas electricidad magnetismo luz optica atomo nuclear", anios:["7", "8", "9", "10", "11", "12"]},
  {id:"giancoli", tipo:"fis", t:"Física. Principios con aplicaciones, volumen 1 (6.ª edición)", a:"Douglas C. Giancoli",
    ref:"Giancoli, D. C. (2006). Física. Principios con aplicaciones (6.ª ed., Vol. 1). México: Pearson Educación.",
    url:"",
    arch:"Volumen 1. Solo se puede leer la portada, las constantes y el índice; el resto está escaneado como imagen.", lect:"Leí el índice completo.",
    porque:"Tiene muchas aplicaciones reales y problemas resueltos paso a paso. Sirve para preparar problemas de 4.º a 6.º año.",
    ideas:[
      ["Estimación rápida de órdenes de magnitud (por ejemplo, el volumen de un lago o la altura de un edificio).", "sección 1-7, p. 12"],
      ["Resolución de problemas de cinemática y caída libre.", "secciones 2-6 y 2-7, pp. 28-36"],
      ["Diagramas de cuerpo libre para aplicar las leyes de Newton.", "sección 4-7, p. 84"],
      ["Conservación de la energía mecánica y con fuerzas disipativas.", "secciones 6-6 a 6-9, pp. 149-158"],
      ["Equilibrio aplicado a músculos y articulaciones.", "sección 9-3, p. 234"]],
    aula:["Tomá un problema resuelto del libro y dalo incompleto: que los alumnos completen el paso que falta.", "Las estimaciones de la sección 1-7 son un buen inicio de clase para 4.º año."],
    ojo:"Está pensado para el primer año universitario. En secundaria hay que elegir y simplificar.",
    tags:"fisica medicion unidades estimacion cinematica movimiento caida libre vectores proyectiles newton fuerza rozamiento plano inclinado circular gravitacion trabajo energia potencia cantidad de movimiento choques rotacion torque equilibrio", anios:["10", "11", "12"]},
  {id:"alvarenga", tipo:"fis", t:"Física general", a:"Beatriz Alvarenga y Antônio Máximo",
    ref:"Alvarenga, B. y Máximo, A. (s. f.). Física general. [Completá año y editorial con la portada de tu PDF].",
    url:"",
    arch:"Libro escaneado como imágenes (unos 145 MB). No tiene texto que se pueda leer.", lect:"No pude leer el contenido. Esta ficha se basa en lo que se sabe del libro, no en tu archivo.",
    porque:"Es un texto pensado para el nivel medio, con explicaciones claras y experimentos sencillos con materiales comunes.",
    ideas:[
      ["Cada tema va acompañado de experimentos que se pueden hacer en el aula sin laboratorio.", "todo el libro"],
      ["Trae lecturas de aplicación y problemas graduados.", "todo el libro"]],
    aula:["Buscá el experimento sencillo del tema que vas a dar y usalo como disparador en el inicio.", "Cruzalo con las reglas de seguridad de Lapacho antes de llevarlo al aula."],
    ojo:"Revisá en la portada del PDF qué edición es: hay varias, y la bibliografía tiene que decir la que usaste.",
    tags:"fisica experimentos sencillos mecanica calor optica electricidad", anios:["9", "10", "11", "12"]},
  {id:"maiztegui", tipo:"fis", t:"Introducción a la física I", a:"Alberto P. Maiztegui y Jorge A. Sabato",
    ref:"Maiztegui, A. P. y Sabato, J. A. (s. f.). Introducción a la física I. Buenos Aires: Kapelusz. [Completá el año con la portada de tu PDF].",
    url:"",
    arch:"Libro escaneado como imágenes (unos 153 MB). No tiene texto que se pueda leer.", lect:"No pude leer el contenido. Esta ficha se basa en lo que se sabe del libro, no en tu archivo.",
    porque:"Es un clásico argentino de la secundaria: lenguaje cercano, ejemplos locales y muchos problemas.",
    ideas:[
      ["Desarrolla la mecánica con mucho trabajo de unidades y problemas numéricos.", "todo el libro"],
      ["Incluye referencias históricas sobre cómo se llegó a cada ley.", "todo el libro"]],
    aula:["Sus problemas sirven para practicar en 4.º y 5.º año; adaptá los datos a situaciones de Tucumán.", "Usá las referencias históricas para la fundamentación epistemológica."],
    ojo:"Según la edición, puede usar unidades del sistema técnico (kilogramo fuerza). Pasá los datos al SI antes de dar los problemas.",
    tags:"fisica mecanica unidades medicion cinematica dinamica fuerza estatica trabajo energia historia de la fisica", anios:["10", "11", "12"]},
  {id:"kapelusz", tipo:"fis", t:"Fisicoquímica 2 (Fisicoquímica en la vida cotidiana)", a:"Editorial Kapelusz",
    ref:"Kapelusz (s. f.). Fisicoquímica 2. Buenos Aires: Kapelusz. [Completá autores y año con la portada de tu PDF].",
    url:"",
    arch:"Libro escolar escaneado como imágenes (160 páginas). Solo se lee el encabezado «FISQUIM 2 KAPELUSZ».", lect:"No pude leer el contenido. La ficha se basa en el tipo de libro.",
    porque:"Es un libro escolar argentino del Ciclo Básico: sirve para ver cómo se presentan los temas a la edad de tus alumnos.",
    ideas:[
      ["Libro de texto para el segundo año de Fisicoquímica, con temas de la vida cotidiana.", "portada"]],
    aula:["Usalo para calibrar el nivel de lenguaje y de profundidad en 1.º a 3.º año.", "Sus actividades pueden ir directo a la ficha de trabajo, citando el libro."],
    ojo:"Abrí el PDF y anotá el índice en «Mis notas» de esta ficha: así Lapacho te lo va a sugerir por tema.",
    tags:"fisicoquimica materia estados de agregacion mezclas energia calor electricidad luz sonido fuerza movimiento", anios:["7", "8", "9"]},
  {id:"perelman1", tipo:"fis", t:"Física recreativa (libro 1)", a:"Yakov Perelman",
    ref:"Perelman, Y. (s. f.). Física recreativa (Libro 1, 13.ª ed. rusa). Versión digital de librosmaravillosos.com.",
    url:"",
    arch:"Libro completo en versión digital.", lect:"Leí las primeras 80 páginas (capítulos 1 a 4).",
    porque:"Cada apartado es una pregunta sorprendente sobre algo cotidiano. Son disparadores listos para el inicio de la clase.",
    ideas:[
      ["El autor no busca dar conocimientos nuevos sino ayudar a «conocer lo que ya se sabe»: aplicar la física a situaciones inesperadas.", "prólogo"],
      ["Capítulo 1: velocidad y suma de movimientos (la rueda, la barca, cuándo vamos más rápido alrededor del Sol).", "cap. 1"],
      ["Capítulo 2: gravedad, peso, palanca y presión (pararse de una silla, la báscula, por qué pinchan los objetos afilados).", "cap. 2"],
      ["Capítulo 3: la resistencia del aire (la bala, la cometa, el paracaidista, el boomerang).", "cap. 3"],
      ["Capítulo 4: la rotación y los falsos motores de movimiento continuo.", "cap. 4"]],
    aula:["Abrí la clase con una de sus preguntas (las tenés en «Problemas para empezar»), dejá que apuesten y resolvé al final.", "Los motores de «movimiento continuo» del capítulo 4 sirven para discutir conservación de la energía."],
    ojo:"Es de mediados del siglo XX: algunos ejemplos (trenes, aviones, unidades) hay que actualizarlos.",
    tags:"velocidad movimiento relativo suma de movimientos rueda gravedad peso palanca presion equilibrio centro de gravedad inercia rozamiento aire resistencia paracaidas rotacion energia movimiento continuo plano inclinado", anios:["8", "9", "10", "11"]},
  {id:"perelman2", tipo:"fis", t:"Física recreativa (libro 2)", a:"Yakov Perelman",
    ref:"Perelman, Y. (s. f.). Física recreativa (Libro 2, 17.ª ed. rusa). Versión digital de librosmaravillosos.com.",
    url:"",
    arch:"Libro completo en versión digital.", lect:"Leí las primeras 80 páginas (capítulos 1 a 3).",
    porque:"Sigue la misma idea que el libro 1, centrado en las leyes de Newton, el rozamiento y el movimiento circular.",
    ideas:[
      ["Capítulo 1: leyes fundamentales de la mecánica (viajar aprovechando la rotación de la Tierra, la carta desde un avión, por qué vuelan los cohetes, cómo se mueve el calamar).", "cap. 1"],
      ["Capítulo 2: fuerza, trabajo y rozamiento (el cisne, el cangrejo y el lucio; navegar contra el viento; si no existiera el rozamiento).", "cap. 2"],
      ["Capítulo 3: movimiento circular (el trompo, el rizo de la muerte, la falta de peso).", "cap. 3"]],
    aula:["«El cisne, el cangrejo y el lucio» es un buen problema de suma de fuerzas para 3.º y 4.º año.", "«¿Por qué vuelan los cohetes?» sirve para introducir acción y reacción y conservación de la cantidad de movimiento."],
    ojo:"Igual que el libro 1, conviene actualizar los ejemplos de época.",
    tags:"newton inercia accion y reaccion tercera ley cohete cantidad de movimiento tiro horizontal proyectil fuerza resultante suma de fuerzas rozamiento trabajo palanca movimiento circular fuerza centripeta ingravidez rotacion", anios:["9", "10", "11", "12"]},
  {id:"bunge", tipo:"epi", t:"La investigación científica", a:"Mario Bunge",
    ref:"Bunge, M. (1969). La investigación científica. Su estrategia y su filosofía. Barcelona: Ariel.",
    url:"",
    arch:"Solo el capítulo 1, «El planteamiento científico», con sus problemas.", lect:"Leí el capítulo completo.",
    porque:"Describe la investigación como un ciclo de preguntas y conjeturas que se ponen a prueba. Sirve para armar una indagación en el aula sin caer en «el método científico» de cinco pasos.",
    ideas:[
      ["La investigación empieza cuando lo que se sabe no alcanza para un problema. Siempre parte de un conocimiento previo.", "1.1"],
      ["El ciclo: formular preguntas bien planteadas, proponer conjeturas contrastables, deducir consecuencias, diseñar cómo ponerlas a prueba, probar esas técnicas, contrastar, evaluar y marcar los límites de lo que vale.", "1.2"],
      ["Diferencia entre conocimiento ordinario y científico: el científico se puede volver a poner a prueba y se corrige.", "1.1"],
      ["Criterios para reconocer una pseudociencia. Los problemas del final la discuten con casos como la homeopatía.", "1.6 y problemas"]],
    aula:["Usá el ciclo para una indagación: que el curso formule la pregunta y la conjetura antes de medir.", "Una clase sobre pseudociencia con sus problemas del final, adaptados (horóscopo, pulseras «de energía»)."],
    ojo:"La escritura es exigente. Para los alumnos, traducilo a preguntas.",
    tags:"metodo cientifico investigacion indagacion pregunta hipotesis conjetura experimento contrastacion pseudociencia naturaleza de la ciencia", anios:["10", "11", "12"]},
  {id:"chalmers", tipo:"epi", t:"¿Qué es esa cosa llamada ciencia?", a:"Alan F. Chalmers",
    ref:"Chalmers, A. F. (1982). ¿Qué es esa cosa llamada ciencia? Madrid: Siglo XXI. [Verificá la edición en la portada de tu PDF].",
    url:"",
    arch:"Libro escaneado como imágenes. No tiene texto que se pueda leer.", lect:"No pude leer el contenido. Esta ficha se basa en lo que se sabe del libro, no en tu archivo.",
    porque:"Es la introducción más clara a la epistemología: sirve para Epistemología de la Física y para no presentar la ciencia como receta.",
    ideas:[
      ["Critica el inductivismo ingenuo: muchas observaciones no prueban una ley general.", "primeros capítulos"],
      ["La observación depende de la teoría: lo que se ve está guiado por lo que se sabe y se busca.", "primeros capítulos"],
      ["Presenta el falsacionismo de Popper y sus límites, y después a Kuhn, Lakatos y Feyerabend.", "capítulos centrales"]],
    aula:["Mostrá un mismo gráfico o experimento y pedí que expliquen qué ven: aparecen lecturas distintas según lo que cada uno sabe.", "En la fundamentación epistemológica, explicá que el saber de la física es provisorio y se revisa."],
    ojo:"Si lo necesitás para el final de Epistemología, conviene pasarlo por reconocimiento de texto para poder citar páginas.",
    tags:"epistemologia inductivismo falsacionismo popper kuhn lakatos feyerabend observacion teoria naturaleza de la ciencia", anios:["11", "12"]},
  {id:"kuhn", tipo:"epi", t:"La estructura de las revoluciones científicas (ensayo sobre el libro)", a:"Ensayo de un estudiante sobre Thomas S. Kuhn",
    ref:"Kuhn, T. S. (1971). La estructura de las revoluciones científicas. México: Fondo de Cultura Económica. (Citá el libro solo si lo leíste; tu archivo es un ensayo sobre él).",
    url:"",
    arch:"No es el libro de Kuhn: es un ensayo de un estudiante (Esmeraldas, diciembre de 2021) que resume sus ideas.", lect:"Leí el ensayo completo.",
    porque:"Resume bien los conceptos de Kuhn para la historia de la física en el aula.",
    ideas:[
      ["La ciencia normal trabaja dentro de un paradigma y resuelve «enigmas».", "desarrollo del ensayo"],
      ["Cuando aparecen anomalías que el paradigma no resuelve, llega la crisis y puede haber una revolución científica.", "desarrollo y conclusión"],
      ["Los libros de texto cuentan la ciencia como un progreso sin sobresaltos; los trabajos originales muestran conflicto.", "desarrollo del ensayo"]],
    aula:["Contá el paso de Ptolomeo a Copérnico o de Newton a Einstein como cambio de paradigma, con la anomalía que lo provocó.", "Discutí con el curso por qué el libro de texto presenta la física como si no hubiera habido peleas."],
    ojo:"El ensayo tiene errores: da como fechas de Kuhn 1922-1966, pero Kuhn murió en 1996. No lo cites como fuente académica.",
    tags:"kuhn paradigma revolucion cientifica ciencia normal anomalia crisis historia de la ciencia copernico einstein epistemologia", anios:["11", "12"]},
  {id:"wagensberg", tipo:"epi", t:"Ideas sobre la complejidad del mundo", a:"Jorge Wagensberg",
    ref:"Wagensberg, J. (2003). Ideas sobre la complejidad del mundo. Barcelona: Tusquets. (1.ª ed. 1985).",
    url:"",
    arch:"El libro completo y, a partir de la mitad del PDF, un texto distinto sobre la historia de la industria en Colombia que quedó pegado en el mismo archivo.", lect:"Leí el índice y los capítulos 1 y 2.",
    porque:"Plantea que la ciencia prefirió siempre lo simple y que lo complejo (la vida, el azar) pide otras formas de conocer.",
    ideas:[
      ["Desde Galileo, Descartes y Newton la física eligió objetos y leyes simples. Ese «amor por lo simple» explica su prestigio y sus límites.", "cap. 1, p. 11"],
      ["El cambio, la adaptación y la autoorganización son claves para entender lo complejo.", "cap. 2, p. 21"],
      ["Hay un azar que es solo ignorancia y otro que sería absoluto.", "cap. 3, p. 51 (según el índice)"],
      ["Ver, mirar, observar, experimentar y simular son maneras distintas de conocer.", "cap. 5, p. 89 (según el índice)"]],
    aula:["Para 5.º y 6.º: un debate sobre si todo se puede predecir (el clima, una moneda, un péndulo doble).", "La distinción entre observar, experimentar y simular sirve para justificar el uso de simuladores como PhET."],
    ojo:"El texto colombiano que viene pegado no es de Wagensberg: no lo cites como parte del libro.",
    tags:"complejidad azar caos determinismo simulacion simulador observacion experimento ciencia y arte", anios:["11", "12"]},
  {id:"cosmos", tipo:"div", t:"Cosmos", a:"Carl Sagan",
    ref:"Sagan, C. (1982). Cosmos. Barcelona: Planeta. (Original de 1980; versión digital de librosmaravillosos.com).",
    url:"",
    arch:"Libro completo en versión digital.", lect:"Leí las primeras 80 páginas (capítulos 1 y 2, y el comienzo del 3).",
    porque:"Cuenta la ciencia como una aventura humana. El relato de Eratóstenes es una clase lista.",
    ideas:[
      ["Eratóstenes notó que un mismo día, al mediodía, un palo no daba sombra en Siena y sí en Alejandría. De esa diferencia sacó que la Tierra es curva y estimó su tamaño.", "cap. 1, pp. 27-28 de la versión digital"],
      ["Una observación cotidiana (palos, sombras, el reflejo en un pozo) puede cambiar lo que sabemos si alguien se pregunta por qué.", "cap. 1"],
      ["El capítulo 3, «La armonía de los mundos», cuenta la historia de Kepler.", "cap. 3"]],
    aula:["Repetí la medición de Eratóstenes con la sombra de un palo en el patio, coordinada con una escuela de otra latitud (Salta, Córdoba).", "Leé en voz alta el relato de Eratóstenes como inicio de una unidad de astronomía o de medición."],
    ojo:"Es divulgación de 1980: algunos datos astronómicos están desactualizados. Usalo para motivar, no como fuente de datos.",
    tags:"astronomia universo tierra sol sombra eratostenes medicion kepler planetas sistema solar estrellas historia de la ciencia", anios:["7", "8", "9", "10", "11", "12"]},
  {id:"hawking", tipo:"div", t:"Historia del tiempo (resumen de estudiantes)", a:"Resumen de estudiantes sobre Stephen W. Hawking",
    ref:"Hawking, S. W. (1988). Historia del tiempo. Del big bang a los agujeros negros. Barcelona: Crítica. (Citá el libro solo si lo leíste; tu archivo es un resumen).",
    url:"",
    arch:"No es el libro: es un trabajo en formato de artículo, hecho por estudiantes de Licenciatura de la Universidad del Tolima (Colombia), que resume los 11 capítulos.", lect:"Leí el resumen completo.",
    porque:"Sirve como guía rápida de qué trata cada capítulo antes de ir al libro.",
    ideas:[
      ["De Aristóteles y Ptolomeo a Copérnico, Galileo, Kepler y Newton: cómo cambió la imagen del universo.", "cap. 1"],
      ["Espacio y tiempo dejan de ser absolutos con la relatividad; aparece el cono de luz.", "cap. 2"],
      ["El corrimiento al rojo de las galaxias muestra que el universo se expande.", "cap. 3"],
      ["El principio de incertidumbre, las partículas y las fuerzas, los agujeros negros y la flecha del tiempo.", "caps. 4 a 9"]],
    aula:["Para 6.º año: preguntas abiertas sobre el origen del universo para iniciar una unidad de física moderna.", "El cono de luz es un buen esquema para la Teoría de la Relatividad."],
    ojo:"El resumen tiene errores y mezcla opiniones de los autores con las de Hawking (por ejemplo, defiende la idea aristotélica de que un cuerpo solo se mueve si lo empujan). No lo uses como fuente.",
    tags:"universo big bang expansion agujeros negros relatividad espacio tiempo incertidumbre cuantica particulas cosmologia", anios:["11", "12"]},
  {id:"greene", tipo:"div", t:"El universo elegante (apuntes del capítulo 1)", a:"Apuntes de un lector sobre Brian Greene",
    ref:"Greene, B. (2001). El universo elegante. Barcelona: Crítica. (Citá el libro solo si lo leíste; tu archivo son apuntes).",
    url:"",
    arch:"No es el libro: son apuntes de una persona sobre el capítulo 1, con párrafos copiados y comentarios propios.", lect:"Leí los apuntes completos.",
    porque:"Tiene datos claros sobre partículas y fuerzas que sirven para física moderna.",
    ideas:[
      ["La física se apoya en dos teorías, la relatividad general y la mecánica cuántica, que no son compatibles entre sí.", "cap. 1"],
      ["Toda la materia conocida está formada por electrones y quarks arriba y abajo; hay además neutrinos, muones y partículas más pesadas.", "cap. 1"],
      ["Cuatro fuerzas fundamentales, cada una con su partícula: gluón, fotón, bosones débiles y el gravitón (no detectado).", "cap. 1"],
      ["Entre dos electrones, la repulsión eléctrica es unas 10⁴² veces más fuerte que la atracción gravitatoria.", "cap. 1"]],
    aula:["El dato de 10⁴² es un buen problema de órdenes de magnitud para 5.º año: que lo calculen con las leyes de Coulomb y de Newton.", "Para 6.º: el modelo estándar en una tabla de partículas y fuerzas."],
    ojo:"La teoría de cuerdas no tiene confirmación experimental. Si la mencionás, presentala como hipótesis.",
    tags:"particulas quarks electron neutrino fuerzas fundamentales gravedad electromagnetica nuclear foton modelo estandar relatividad cuantica cuerdas coulomb", anios:["11", "12"]}
];

/* Ideas previas por tema (Driver, Guesne y Tiberghien, 1992) */
const BIB_IP = [
  {id:"luz", tema:"Luz y visión", cap:"cap. 2 (E. Guesne), pp. 31-61", leido:true,
    kw:["luz", "vision", "ver", "ojo", "sombra", "optica", "espejo", "reflexion", "refraccion", "lente", "lupa", "rayo", "propagacion", "eclipse", "color"],
    ideas:["La luz se identifica con su fuente (la lámpara, el Sol) o con sus efectos (la claridad), no como algo que viaja por el espacio.", "Para ver un objeto, la mayoría no piensa en nada que vaya del objeto al ojo: el objeto «está ahí» y la luz solo «ilumina». El ojo no se ve como receptor.", "Se cree que la luz llega más lejos de noche o que se queda cerca de la fuente según su intensidad."],
    preg:"¿Cómo hacés para ver este cuaderno? Dibujá qué pasa entre la lámpara, el cuaderno y tu ojo.",
    trab:"Pedí el dibujo antes de explicar. Después, una caja oscura con un agujero y un objeto adentro: si no entra luz, no se ve. Construí con el curso el esquema fuente → objeto → ojo."},
  {id:"elec", tema:"Circuitos eléctricos", cap:"cap. 3 (D. Shipstone), pp. 62-87", leido:true,
    kw:["electricidad", "electrico", "circuito", "corriente", "pila", "bateria", "lampara", "foco", "serie", "paralelo", "tension", "voltaje", "resistencia", "ohm", "amperimetro"],
    ideas:["Modelo unipolar: alcanza un solo cable entre la pila y la lámpara.", "Corrientes que chocan: sale corriente de los dos bornes y se encuentra en la lámpara.", "Atenuación: la corriente se «gasta» en cada lámpara y vuelve menos a la pila.", "Corriente compartida: lámparas iguales brillan igual, pero se sigue creyendo que la corriente no se conserva.", "Razonamiento secuencial: un cambio en el circuito afecta solo a lo que viene «después»."],
    preg:"Una pila y una lámpara: ¿la corriente que sale de la pila es mayor, igual o menor que la que vuelve? ¿Por qué?",
    trab:"Que voten el modelo antes de medir. Con un tester, medí la corriente antes y después de la lámpara: es la misma. Discutí qué se «gasta» entonces (la energía) y qué no (la corriente)."},
  {id:"calor", tema:"Calor y temperatura", cap:"cap. 4 (G. Erickson y A. Tiberghien), pp. 89-136", leido:true,
    kw:["calor", "temperatura", "termico", "termometro", "frio", "caliente", "dilatacion", "conduccion", "conveccion", "radiacion", "equilibrio termico", "cambio de estado", "fusion", "ebullicion", "calorimetria", "termodinamica", "energia interna"],
    ideas:["El calor y la temperatura se usan como lo mismo; el calor se piensa como una sustancia que entra y sale.", "El «frío» es otra cosa que también pasa de un cuerpo a otro.", "La temperatura depende del material: el metal «es más frío» que la madera aunque estén en la misma habitación.", "No esperan que objetos en contacto lleguen a la misma temperatura.", "Les cuesta aceptar que la temperatura no cambia mientras el agua hierve o el hielo se derrite."],
    preg:"Una cuchara de metal y una de madera pasaron la noche en el mismo cajón. ¿Cuál está más fría? ¿Por qué la sentís así?",
    trab:"Que toquen y predigan; después medí las dos con un termómetro: tienen la misma temperatura. Explicá la sensación por la rapidez con que pasa la energía de la mano al objeto. Hacé la curva de calentamiento del hielo y mirá el tramo horizontal."},
  {id:"fuerza", tema:"Fuerza y movimiento", cap:"cap. 5 (R. Gunstone y M. Watts), pp. 137-166", leido:true,
    kw:["fuerza", "movimiento", "inercia", "newton", "dinamica", "velocidad", "aceleracion", "rozamiento", "friccion", "caida", "peso", "masa", "gravedad", "empuje", "tiro", "proyectil", "mru", "mruv", "cinematica"],
    ideas:["Las fuerzas son cosa de seres vivos: una mesa no puede «hacer fuerza» sobre un libro.", "Para que algo se mueva a velocidad constante hace falta una fuerza constante.", "Cuanta más fuerza, más movimiento (velocidad, no aceleración).", "Si un cuerpo está quieto, no actúa ninguna fuerza sobre él.", "Si un cuerpo se mueve, hay una fuerza en la dirección del movimiento (la pelota que sube «lleva» la fuerza de la mano)."],
    preg:"Tirás una pelota hacia arriba. Dibujá las fuerzas sobre la pelota cuando va subiendo, arriba de todo y cuando baja.",
    trab:"El capítulo propone debate: formá grupos según la predicción y que intenten convencerse (como en los Diálogos de Galileo). La idea nueva tiene que ser inteligible, plausible y útil para ellos; si no, la dejan de lado como «excepción»."},
  {id:"gas", tema:"El aire y los gases", cap:"cap. 6 (M. G. Séré), pp. 168-195", leido:false,
    kw:["aire", "gas", "gases", "presion", "atmosferica", "viento", "globo", "jeringa", "comprimido", "neumatico", "ley de boyle", "volumen"],
    ideas:["Imágenes que los chicos asocian con el aire.", "Qué propiedades de la materia le atribuyen al aire y al gas.", "Cuándo creen que un gas ejerce fuerza: aire comprimido y aire atmosférico.", "Cómo construyen la noción de presión."],
    preg:"¿El aire pesa? ¿Empuja? ¿Cuándo?",
    trab:"Con una jeringa tapada, que sientan cómo empuja el aire comprimido. Después discutí si el aire de la habitación, quieto, también empuja."},
  {id:"part", tema:"La materia como partículas", cap:"cap. 7 (J. Nussbaum), pp. 196-224", leido:false,
    kw:["particula", "particulas", "molecula", "atomo", "modelo cinetico", "materia", "estados de agregacion", "solido", "liquido", "difusion", "vacio"],
    ideas:["Estudios con alumnos de Israel, Estados Unidos e Inglaterra sobre cómo imaginan un gas formado por partículas.", "De dónde vienen las dificultades: conceptos, construcciones teóricas y supuestos sobre la materia.", "Una estrategia de enseñanza para el cambio conceptual."],
    preg:"Si pudieras mirar el aire de un frasco con un microscopio muy potente, ¿qué verías? Dibujalo.",
    trab:"Compará los dibujos: aparece la idea de materia continua o de partículas con «algo» entre ellas. Discutí qué hay entre las partículas."},
  {id:"conserv", tema:"Conservación de la materia", cap:"cap. 8 (R. Driver), pp. 225-258", leido:false,
    kw:["disolucion", "disolver", "combustion", "quemar", "conservacion de la masa", "cambio quimico", "transformacion", "mezcla", "solucion", "lavoisier", "evaporacion"],
    ideas:["Qué pasa con la materia en los cambios de estado.", "Qué creen que pasa con lo que se disuelve.", "Ideas sobre la combustión y el papel del aire.", "Si la masa se conserva o no al quemar algo."],
    preg:"Disolvés azúcar en agua y ya no se ve. ¿El vaso pesa lo mismo, más o menos que antes?",
    trab:"Que predigan y después pesá en una balanza de cocina. Discutí adónde «fue» el azúcar."},
  {id:"tierra", tema:"La Tierra en el espacio", cap:"cap. 9 (J. Nussbaum), pp. 259-290", leido:false,
    kw:["tierra", "planeta", "gravedad", "gravitacion", "astronomia", "sistema solar", "esfera", "caida", "arriba", "abajo", "satelite", "orbita"],
    ideas:["Cinco nociones sobre la Tierra que van de una Tierra plana a una esfera con gravedad hacia el centro.", "Cómo cambian con la edad y con la enseñanza habitual.", "El efecto de una enseñanza diseñada para esas ideas."],
    preg:"Si hicieras un pozo que atraviese la Tierra y soltaras una piedra, ¿adónde iría? Dibujalo.",
    trab:"Dibujar personas en distintos lugares del globo tirando una piedra hace aparecer la idea de un «abajo» absoluto."}
];

/* Problemas para empezar la clase (Perelman, Física recreativa). Preguntas reescritas para el aula. */
const BIB_PROB = [
  {l:1, cap:1, t:"¿A qué velocidad nos movemos?", kw:["velocidad", "rapidez", "movimiento", "cinematica", "unidades"], q:"Compará la velocidad de una persona caminando, un auto, el sonido, la Tierra alrededor del Sol. ¿Cuál es la más rápida que conocés?"},
  {l:1, cap:1, t:"¿Cuándo nos movemos más deprisa alrededor del Sol, de día o de noche?", kw:["movimiento relativo", "rotacion", "traslacion", "tierra", "sistema de referencia", "velocidad"], q:"La Tierra gira y a la vez da la vuelta al Sol. ¿A qué hora del día vamos más rápido respecto del Sol?"},
  {l:1, cap:1, t:"El enigma de la rueda del carro", kw:["rueda", "rotacion", "movimiento relativo", "velocidad", "rodadura"], q:"En una bicicleta en marcha, ¿todos los puntos de la rueda van igual de rápido respecto del piso? ¿Cuál va más lento?"},
  {l:1, cap:1, t:"¿De dónde partió la barca?", kw:["suma de movimientos", "composicion", "vectores", "velocidad relativa", "rio", "corriente"], q:"Una barca cruza un río con corriente. ¿Llega justo enfrente? ¿Qué velocidad tiene para alguien en la orilla?"},
  {l:1, cap:2, t:"¡Levántese!", kw:["equilibrio", "centro de gravedad", "palanca", "estatica", "peso"], q:"Sentate derecho, con los brazos cruzados y los pies adelante. ¿Podés pararte sin inclinarte? ¿Por qué no?"},
  {l:1, cap:2, t:"¿Cómo hay que saltar de un vagón en marcha?", kw:["inercia", "primera ley", "newton", "movimiento relativo"], q:"Si saltás de un colectivo en movimiento (no lo hagas), ¿conviene caer mirando hacia adelante o hacia atrás? ¿Por qué?"},
  {l:1, cap:2, t:"¡Coger con la mano una bala disparada!", kw:["velocidad relativa", "sistema de referencia", "movimiento relativo"], q:"Un piloto dice que agarró una bala con la mano en pleno vuelo. ¿Es posible? ¿Qué tiene que pasar?"},
  {l:1, cap:2, t:"En la plataforma de la báscula", kw:["peso", "fuerza normal", "balanza", "accion y reaccion", "aceleracion"], q:"Si estás parado en una balanza y te agachás de golpe, ¿qué marca la balanza mientras bajás?"},
  {l:1, cap:2, t:"¿Dónde son los cuerpos más pesados?", kw:["peso", "masa", "gravedad", "gravitacion", "aceleracion de la gravedad"], q:"¿Pesás lo mismo en el ecuador que en un polo? ¿Y en la cima del Aconquija?"},
  {l:1, cap:2, t:"¿Cuánto pesa un cuerpo cuando cae?", kw:["caida libre", "peso", "ingravidez", "gravedad"], q:"Si soltás una balanza con una pesa encima, ¿qué marca mientras caen juntas?"},
  {l:1, cap:2, t:"¿Cómo pesar bien en balanzas inexactas?", kw:["medicion", "balanza", "palanca", "error", "equilibrio"], q:"Tenés una balanza de dos platos con brazos desiguales. ¿Cómo hacés para pesar bien igual?"},
  {l:1, cap:2, t:"¿Por qué pinchan los objetos afilados?", kw:["presion", "fuerza", "superficie", "area"], q:"¿Por qué una aguja atraviesa la tela con poca fuerza y el dedo no?"},
  {l:1, cap:2, t:"Como Leviatán", kw:["presion", "superficie", "peso", "cama de clavos"], q:"¿Por qué un faquir se puede acostar en una cama de clavos y no sobre un solo clavo?"},
  {l:1, cap:3, t:"La bala y el aire", kw:["rozamiento", "resistencia del aire", "proyectil", "tiro oblicuo"], q:"Sin aire, una bala llegaría mucho más lejos. ¿Cuánto más creés? ¿Qué hace el aire?"},
  {l:1, cap:3, t:"¿Por qué se remontan las cometas?", kw:["fuerzas", "aire", "presion", "descomposicion de fuerzas", "vuelo"], q:"¿Qué fuerzas actúan sobre un barrilete? ¿Por qué sube cuando tirás del hilo?"},
  {l:1, cap:3, t:"El salto retardado del paracaidista", kw:["caida", "resistencia del aire", "velocidad limite", "rozamiento", "aceleracion"], q:"Un paracaidista cae varios segundos antes de abrir el paracaídas. ¿Su velocidad aumenta todo el tiempo?"},
  {l:1, cap:4, t:"¿Cómo distinguir un huevo cocido de otro crudo?", kw:["rotacion", "inercia", "momento de inercia"], q:"Hacé girar un huevo cocido y uno crudo sobre la mesa. ¿Cuál se detiene antes? ¿Por qué?"},
  {l:1, cap:4, t:"El «movimiento continuo»", kw:["energia", "conservacion de la energia", "trabajo", "maquinas", "rozamiento"], q:"Este dibujo es una rueda que gira sola para siempre. ¿Dónde está la trampa?"},
  {l:1, cap:4, t:"Un prodigio que no lo es (Stevin y el plano inclinado)", kw:["plano inclinado", "equilibrio", "fuerzas", "descomposicion de fuerzas"], q:"Una cadena cuelga sobre dos planos inclinados distintos. ¿Se mueve hacia algún lado?"},
  {l:2, cap:1, t:"El procedimiento más barato de viajar", kw:["inercia", "rotacion de la tierra", "sistema de referencia", "movimiento relativo"], q:"Si te quedaras quieto en un globo mientras la Tierra gira abajo, ¿podrías viajar gratis? ¿Por qué no funciona?"},
  {l:2, cap:1, t:"Una carta desde un avión", kw:["tiro horizontal", "proyectil", "inercia", "caida", "cinematica"], q:"Desde un avión sueltan un paquete justo encima de una casa. ¿Cae sobre la casa, antes o después?"},
  {l:2, cap:1, t:"Una ley difícil de comprender", kw:["accion y reaccion", "tercera ley", "newton", "fuerza"], q:"Si el caballo tira del carro y el carro tira del caballo con la misma fuerza, ¿cómo es que avanzan?"},
  {l:2, cap:1, t:"¿Por qué vuelan los cohetes?", kw:["accion y reaccion", "tercera ley", "cohete", "cantidad de movimiento", "impulso"], q:"En el espacio no hay aire para «empujar». ¿Entonces cómo avanza un cohete?"},
  {l:2, cap:1, t:"¿Cómo se mueve la jibia?", kw:["accion y reaccion", "propulsion", "cantidad de movimiento", "fluidos"], q:"El calamar se mueve largando agua hacia atrás. ¿Qué tiene en común con un cohete?"},
  {l:2, cap:2, t:"El problema del cisne, el cangrejo y el lucio", kw:["suma de fuerzas", "fuerza resultante", "vectores", "equilibrio", "dinamica"], q:"Tres animales tiran de un carro: uno hacia arriba, otro hacia atrás, otro hacia el agua. ¿El carro se mueve?"},
  {l:2, cap:2, t:"¿Es fácil romper el cascarón de un huevo?", kw:["presion", "fuerza", "estructuras", "arco"], q:"¿Por qué es tan difícil romper un huevo apretándolo por las puntas con una mano?"},
  {l:2, cap:2, t:"A vela contra el viento", kw:["descomposicion de fuerzas", "vectores", "fuerza resultante", "rozamiento"], q:"¿Cómo puede un velero avanzar en contra del viento?"},
  {l:2, cap:2, t:"¿Hubiera podido Arquímedes levantar la Tierra?", kw:["palanca", "maquinas simples", "trabajo", "orden de magnitud", "estimacion"], q:"«Dadme un punto de apoyo y moveré el mundo.» Calculá qué tan largo tendría que ser el brazo de la palanca."},
  {l:2, cap:2, t:"Si no existiera el rozamiento", kw:["rozamiento", "friccion", "fuerza", "caminar"], q:"Imaginá un día sin rozamiento. ¿Podrías caminar, escribir, atarte los cordones?"},
  {l:2, cap:2, t:"Un palo que se autoequilibra", kw:["rozamiento", "centro de gravedad", "equilibrio"], q:"Apoyá una regla sobre tus dos índices y acercalos. ¿Dónde se juntan siempre? ¿Por qué?"},
  {l:2, cap:3, t:"¿Por qué no se cae la peonza mientras está girando?", kw:["rotacion", "trompo", "estabilidad", "momento angular"], q:"¿Por qué un trompo se queda parado mientras gira y se cae cuando se frena?"},
  {l:2, cap:3, t:"El «rizo de la muerte»", kw:["movimiento circular", "fuerza centripeta", "energia", "montaña rusa"], q:"En la montaña rusa, ¿por qué no te caés cuando estás cabeza abajo en el rulo?"},
  {l:2, cap:3, t:"Falta de peso", kw:["ingravidez", "caida libre", "orbita", "peso", "satelite"], q:"¿Los astronautas flotan porque allá arriba no hay gravedad?"}
];

/* Criterios para planificar, tomados de los libros de tu biblioteca */
const BIB_CRIT = [
  {t:"Empezá por lo que ya saben", d:"Una pregunta diagnóstica al principio de la unidad que haga aparecer lo que piensan. Lo nuevo se aprende con sentido solo si se puede anclar en algo que ya está.", f:["ausubel02", "driver"], campo:"diagnostica"},
  {t:"Contá con que las ideas previas vuelven", d:"Son estables y dependen del contexto: una explicación no las cambia. Planificá al menos dos situaciones distintas donde la idea previa vuelva a aparecer.", f:["driver"], campo:"desarrollo"},
  {t:"Hacé predecir antes de mostrar", d:"Que escriban qué va a pasar y por qué. Sin predicción, el experimento confirma lo que cada uno ya pensaba.", f:["driver"], campo:"inicio"},
  {t:"El conflicto necesita discusión", d:"Que lo observado contradiga la idea no alcanza: los alumnos lo toman como excepción. La explicación nueva tiene que ser entendible, creíble y útil para ellos, y eso se logra discutiendo.", f:["driver"], campo:"desarrollo"},
  {t:"Explicar también vale", d:"Recepción no es lo mismo que memoria. Una buena exposición, que va de lo general a lo particular y relaciona con lo anterior, puede dar aprendizaje significativo.", f:["ausubel78", "ausubel02"], campo:"desarrollo"},
  {t:"Cerrá relacionando", d:"En el cierre, pedí que comparen lo nuevo con lo que ya sabían: en qué se parece, en qué se diferencia, dónde se aplica.", f:["ausubel02"], campo:"cierre"},
  {t:"Proponé algo un poco más difícil, con ayuda", d:"La tarea central tiene que ser algo que no resuelvan solos todavía, con la ayuda prevista: trabajo en pares, preguntas guía, un ejemplo a medias.", f:["vygotsky"], campo:"desarrollo"},
  {t:"Partí del concepto cotidiano", d:"«Fuerza», «calor» o «pesado» significan algo en la calle. Usalo como punto de partida y mostrá dónde coincide y dónde no con el de la física.", f:["vygotsky", "driver"], campo:"inicio"},
  {t:"El experimento responde una pregunta", d:"Antes de medir, que quede claro qué se quiere averiguar y qué se espera. Y sumá una aplicación cotidiana o social: el laboratorio solo no alcanza.", f:["pssc", "bunge"], campo:"desarrollo"},
  {t:"Mostrá la ciencia como investigación", d:"Preguntas, conjeturas que se ponen a prueba y resultados que se revisan. Sin un «método científico» de pasos fijos, y con la historia de cómo cambiaron las ideas.", f:["bunge", "chalmers", "kuhn"], campo:"fundepi"},
  {t:"Abrí con una pregunta que sorprenda", d:"Un problema curioso sobre algo cotidiano despierta interés y hace que usen lo que ya saben.", f:["perelman1", "perelman2", "cosmos"], campo:"inicio"},
  {t:"Distinguí divulgación de fuente", d:"Los libros de divulgación (y los resúmenes) sirven para motivar y para hacer preguntas. Para fundamentar, citá el original que leíste.", f:["hawking", "greene", "kuhn"], campo:"bibliografia"}
];

/* ---------- Biblioteca: interfaz (versión 275) ----------
   Un estante por tipo de libro, con los lomos a la vista: tocar un lomo saca la ficha.
   BBM dice de dónde sale cada ficha: n es «todo», «parte», «indice», «resumen» o «sin» (sin haber leído el libro).
   cit son las ideas que se pueden citar; las demás dicen qué trae el libro y no llevan «Copiar cita».
   BIB queda solo en memoria. En las preferencias van las notas y los libros sumados por el docente. */
const BIB = {tab:"clase", q:"", ip:"", lb:"", det:{}, ed:"", nuevo:false};
const BIB_TABS = [["clase", "Tu planificación"], ["libros", "Libros"], ["ip", "Ideas previas"], ["prob", "Problemas"], ["his", "Historia"], ["esq", "Esquemas"], ["crit", "Criterios"]];
/* Object.assign evita que pase al archivo de datos, que así no hay que volver a bajar */
const BBM = Object.assign({}, {
  driver:{n:"parte", d:"La ficha sale de los capítulos 1 a 5 (luz, electricidad, calor y temperatura, fuerza y movimiento). Del 6 al 10, solo del índice.", porque:"Es el más útil para planificar ciencias naturales: dice, tema por tema, qué piensan los chicos antes de que se lo enseñes y qué pasa cuando se les enseña.", cit:1},
  ausubel78:{n:"parte", d:"La ficha sale de dos páginas del capítulo 1, la 36 y la 37, no del libro entero.", ojo:"Para fundamentar con más detalle, usá la ficha de «Adquisición y retención del conocimiento».", cit:1},
  ausubel02:{n:"parte", d:"La ficha sale del prólogo y el capítulo 1. Del resto, solo los conceptos centrales.", ojo:"", cit:1},
  vygotsky:{n:"parte", d:"La ficha sale del índice y los capítulos 1 y 6. En esta edición, el 6 va de la página 119 a la 158.", cit:1},
  pssc:{n:"todo", d:"No es el libro del PSSC: es una presentación en portugués, hecha por estudiantes de Brasil, sobre la historia del proyecto.", cit:1},
  actas:{n:"indice", d:"La ficha sale del índice y las primeras comunicaciones de las actas, que tienen más de 1200 páginas."},
  hewitt:{n:"indice", d:"La ficha sale del índice y de la cronología de la física que trae al comienzo.", ojo:"Las páginas salen del índice: revisalas en el libro antes de anotarlas."},
  giancoli:{n:"indice", d:"La ficha sale del índice del volumen 1."},
  alvarenga:{n:"sin", d:"La ficha está hecha con lo que se sabe del libro, sin haberlo leído.", ref:"Alvarenga, B. y Máximo, A. (s. f.). Física general. [completar año y editorial].", ojo:"Hay varias ediciones: mirá en la portada cuál usás y completá el año y la editorial."},
  maiztegui:{n:"sin", d:"La ficha está hecha con lo que se sabe del libro, sin haberlo leído.", ref:"Maiztegui, A. P. y Sabato, J. A. (s. f.). Introducción a la física I. Kapelusz. [completar año].", ojo:"Completá el año con la portada de tu ejemplar. Según la edición, puede usar unidades del sistema técnico (kilogramo fuerza): pasá los datos al SI antes de dar los problemas."},
  kapelusz:{n:"indice", d:"La ficha sale del índice y de la presentación «Cómo es este libro». Es la 1.ª edición, de 2012."},
  perelman1:{tc:"Física recreativa 1", n:"parte", d:"La ficha sale de los capítulos 1 a 4.", cit:[0]},
  perelman2:{tc:"Física recreativa 2", n:"parte", d:"La ficha sale de los capítulos 1 a 3."},
  bunge:{n:"parte", d:"La ficha sale del capítulo 1, «El planteamiento científico».", cit:1},
  chalmers:{n:"sin", d:"La ficha está hecha con lo que se sabe del libro, sin haberlo leído.", ojo:"Hay varias ediciones: comprobá el año en la portada de la que uses."},
  kuhn:{n:"resumen", d:"La ficha sale de un ensayo de un estudiante sobre el libro, no del libro.", t:"La estructura de las revoluciones científicas", a:"Thomas S. Kuhn", ojo:"Para citar a Kuhn, leé el libro: el ensayo del que sale esta ficha tiene errores y no es una fuente académica."},
  wagensberg:{n:"parte", d:"La ficha sale del capítulo 1 (pp. 11-17) y del índice.", ojo:"", cit:1},
  cosmos:{n:"parte", d:"La ficha sale de los capítulos 1 y 2 y del comienzo del 3, en versión digital.", cit:[0, 1]},
  hawking:{n:"resumen", d:"La ficha sale de un resumen hecho por estudiantes universitarios, no del libro.", t:"Historia del tiempo", a:"Stephen W. Hawking", ojo:"Para citar a Hawking, leé el libro: el resumen del que sale esta ficha tiene errores y mezcla opiniones de quienes lo escribieron."},
  greene:{n:"resumen", d:"La ficha sale de apuntes de un lector sobre el capítulo 1, no del libro.", t:"El universo elegante", a:"Brian Greene", ojo:"Para citar a Greene, leé el libro. La teoría de cuerdas no tiene confirmación experimental: si la mencionás, presentala como hipótesis."},
  "his-min":{n:"todo", d:"La ficha sale del libro completo."},
  "his-aique":{n:"todo", d:"La ficha sale del libro completo.", porque:"El más completo de los de Historia para lo reciente. Cada capítulo trae «voces» de historiadores y una sección de fuentes para trabajar en clase."},
  "his-kap":{n:"indice", d:"La ficha sale del índice. Por eso los temas van por capítulo y no por página.", ojo:""},
  "his-egg":{n:"indice", d:"La ficha sale del índice. Las páginas son aproximadas."},
  "his-santi":{n:"indice", d:"La ficha sale del índice. Las páginas son aproximadas y no figura el año de edición.", ojo:"Antes de anotar una página, revisala en el libro."},
  "his-bravo":{n:"parte", d:"La ficha sale de la introducción y de los datos principales de los cuatro capítulos.", cit:1},
  funes:{n:"todo", d:"La ficha sale del artículo completo, que no dice en qué revista se publicó.", cit:1},
  efemerides:{n:"parte", d:"La ficha sale del capítulo 1, «Algunas premisas de trabajo» (pp. 17-24). No figura el año de edición.", cit:1}
});
const BBM_N = {todo:"leído entero", parte:"leído en parte", indice:"solo el índice", resumen:"de un resumen", sin:"sin leer", mio:"sumado por vos"};
const BBM_CIEN = ["fisica", "quimica", "biologia", "tecnologia", ""];
function bibPref(){ const p = leerPref().biblio; return p && typeof p === "object" ? {notas:p.notas || {}, propios:Array.isArray(p.propios) ? p.propios : []} : {notas:{}, propios:[]}; }
function bibGuardar(p){ prefSet("biblio", p); }
function bibTodos(){ return [...BIB_LIBROS, ...bibPref().propios.map(x => ({...x, tipo:"mio", propio:true}))]; }
const bibPorId = id => bibTodos().find(x => x.id === id);

/* ---------- Dónde va cada cosa según el tipo de planificación ---------- */
const BBM_VA = {bib:["bibliografia"], diag:["diagnostica"], ini:["inicio", "sc1_a", "etapa1"], des:["desarrollo", "sc2_a", "etapa4"], did:["fundsec", "fundamentacion", "fundanual"], epi:["fundepi", "fundamentacion", "fundanual"]};
/* Se mira el tipo de planificación y no si el campo se ve: en el celular, desde «Hoy» o «Más», no se ve ninguno */
function bbmDest(k){ const C = camposPrompt("plan"); return BBM_VA[k].find(id => C.includes(id) && $(id)) || ""; }
const bbmHay = (id, t) => !!id && norm(val(id)).includes(norm(t).trim().slice(0, 60));
/* L.cl es el comienzo de la referencia, igual en las de antes y en las de ahora */
const bbmCitado = L => bbmHay("bibliografia", L.cl || L.ref || L.t);
/* P: lista de [parte, texto, libro]. Escribe lo que falta, avisa dónde quedó y permite deshacerlo */
function bbmPoner(P, msj){
  const antes = foto(), en = [], no = []; let ya = "";
  P.forEach(([k, t, L]) => {
    const id = bbmDest(k); if (!id){ no.push(t); return; }
    if (L ? bbmCitado(L) : bbmHay(id, t)){ if (!ya) ya = etiquetaDe(id); return; }
    const el = $(id), v = el.value.trim(), g = id === "bibliografia" && /^- /m.test(v) && !/^- /.test(t) ? "- " : "";
    /* Lo que abre la clase va primero en la clase 1 y en el proyecto, donde el campo tiene toda la clase */
    el.value = !v ? g + t : k === "ini" && id !== "inicio" ? `${t}\n${v}` : `${v}\n${g}${t}`;
    el.dispatchEvent(new Event("input", {bubbles:true}));
    if (!en.includes(etiquetaDe(id))) en.push(etiquetaDe(id));
  });
  if (en.length) toast(msj ? msj(en) : `Quedó en ${listaNatural(en.map(x => `«${x}»`))}.`, {label:"Deshacer", fn:() => { aplicar(antes); refresh(); hisRender(); bibRefrescarVista(); hisRefrescarFicha(); }});
  else if (no.length) copiarTexto(no.join("\n\n"), "Este tipo de planificación no tiene dónde ponerlo. Lo copié para que lo pegues donde quieras.");
  else toast(`Ya está en «${ya}».`);
  hisRender(); bibRefrescarVista(); hisRefrescarFicha();
  return en.length > 0;
}

/* ---------- Qué corresponde a la planificación abierta ---------- */
const BBM_VACIAS = new Set("a al ante con de del desde e el en entre es la las lo los o para por que se si sin su sus tu tus u un una uno unos y ya".split(" "));
function bibTxt(){
  if (state.example) return "";
  const sab = Array.from(document.querySelectorAll('#saberes .chip[aria-pressed="true"]')).map(b => b.textContent).join(" ");
  /* Solo lo que escribió o eligió el docente: el texto sugerido automáticamente repite palabras genéricas */
  const propio = id => state.edited && state.edited[id] ? val(id) : "";
  const uni = state.modo === "anual" ? Array.from({length:nUnidades()}, (_, i) => val(`an${i + 1}_t`)) : [];
  return norm([val("tema"), val("nombre"), propio("contenidos"), propio("objetivos"), sab, ...uni].join(" ")).trim();
}
/* Cuenta cuántas palabras clave aparecen como palabra entera en el texto */
function bibPuntos(kws, txt){
  if (!txt) return 0;
  return kws.reduce((n, k) => { const w = norm(k).trim(); return w && new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(e?s)?($|[^a-z0-9])`).test(txt) ? n + 1 : n; }, 0);
}
const bibKw = L => [...new Set(norm(String(L.tags || "")).split(/[^a-z0-9ñ]+/))].filter(w => w.length > 2 && !BBM_VACIAS.has(w));
function bibSugerencias(){
  const txt = bibTxt(), mat = val("materia"), an = String(val("anio") || ""), cien = BBM_CIEN.includes(mat);
  const mejores = (L, n) => L.map(x => ({x, p:bibPuntos(x.kw, txt)})).filter(o => o.p > 0).sort((a, b) => b.p - a.p).slice(0, n).map(o => o.x);
  const pt = L => bibPuntos(bibKw(L), txt);
  /* Los de aprendizaje sirven para cualquier tema: van siempre. El de Driver es de ciencias naturales */
  const did = (cien ? ["driver", "ausubel02", "vygotsky", "ausubel78"] : ["ausubel02", "vygotsky", "ausubel78"]).map(bibPorId).map((L, i) => ({L, p:pt(L) * 2 - i * 0.1})).sort((a, b) => b.p - a.p).slice(0, 3).map(o => o.L);
  const tema = bibTodos().filter(L => L.tipo !== "did").map(L => {
    let p = pt(L) * 2;
    if (!p) return {L, p:0};
    if (L.propio) return {L, p:p + 2};
    if (L.tipo === "his" ? cien && mat : !cien && !(L.tipo === "epi" && /filosof/.test(mat))) return {L, p:0};
    /* Los de Física, en otra ciencia, solo si coincide más de una palabra */
    if (L.tipo === "fis"){ if (mat === "fisica") p += 1; else if (mat && L.id !== "kapelusz" && p < 4) return {L, p:0}; }
    if (an && L.anios && L.anios.length && !L.anios.includes(an)) p -= 2;
    return {L, p};
  }).filter(o => o.p > 0).sort((a, b) => b.p - a.p).slice(0, 4).map(o => o.L);
  return {txt, mat, ip:cien ? mejores(BIB_IP, 6) : [], prob:["fisica", "tecnologia", ""].includes(mat) ? mejores(BIB_PROB, 5) : [], did, tema};
}
/* Tres cosas que los libros piden y se pueden comprobar en la planificación */
function bibRevision(){
  const r = [], ini = bbmDest("ini"), bib = norm(val("bibliografia"));
  if (bbmDest("diag") && !val("diagnostica")) r.push("Falta la evaluación diagnóstica: sin ella no sabés en qué anclar lo nuevo.");
  if (ini && val(ini) && !/\?/.test(val(ini))) r.push(`En «${etiquetaDe(ini)}» no hay ninguna pregunta. Una pregunta para predecir hace aparecer las ideas previas.`);
  if (!["driver", "ausubel", "vygotsky", "vigotsky", "funes", "guralnik"].some(a => bib.includes(a))) r.push("La bibliografía no tiene ningún libro sobre cómo se aprende. Abajo hay tres para elegir.");
  return r;
}

/* ---------- Piezas ---------- */
const bbmOjo = L => { const m = BBM[L.id]; return m && m.ojo !== undefined ? m.ojo : L.ojo || ""; };
const bbmNivel = L => L.propio ? "mio" : (BBM[L.id] || {}).n || "parte";
/* Como en el lomo: el apellido, y el título sin el subtítulo */
const bbmApe = L => L.ref ? bibAutores(L).replace(/ et al\.$/, "").replace(/ de la Nación$/, "") : L.a || "Sin autor";
const bbmTit = L => (BBM[L.id] || {}).tc || L.t.replace(/\s*\([^)]*\)\s*$/, "").split(/(?:\.|:) /)[0];
const bbmQuien = L => { const a = String(L.a || "").replace(/\s*\([^)]*\)\s*$/, ""); return a.length > 90 ? bibAutores(L) : a; };
function bbmDet(k, tit, sub, cuerpo, ab){
  const o = BIB.det[k] === undefined ? ab : BIB.det[k];
  return `<details class="bbm-d" data-bbm-det="${esc(k)}"${o ? " open" : ""}><summary><b>${tit}</b>${sub ? `<small>${sub}</small>` : ""}</summary><div class="bbm-b">${cuerpo}</div></details>`;
}
function bibBotonesRef(L){
  const ya = bbmCitado(L);
  return `<button type="button" class="btn btn-sm${ya ? " bbm-ya" : ""}" data-bib-ref="${esc(L.id)}"${ya ? ` aria-label="${esc(L.t)}: ya está en la bibliografía"` : ""}>${ya ? "Está en la bibliografía" : "Agregar a la bibliografía"}</button>`;
}
/* Un libro en una lista: el título abre la ficha ahí mismo */
function bbmFila(L){
  const ab = BIB.lb === L.id;
  return `<li class="bbm-li"><div class="bbm-f"><button type="button" class="bbm-v" data-bbm-ver="${esc(L.id)}" aria-expanded="${ab}"><b>${esc(bbmTit(L))}</b><small>${esc(bbmQuien(L) || "Sin autor")}</small></button>${L.ref && !ab ? bibBotonesRef(L) : ""}</div>${ab ? htmlBibFicha(L) : ""}</li>`;
}
/* Una idea de un libro propio puede terminar con la página: «… p. 45» */
function bbmIdea(L, i){
  const x = L.ideas[i]; if (Array.isArray(x)) return x;
  const m = /^(.*?)[\s,(]+(pp?\.\s?\d+(?:-\d+)?)\)?\.?$/.exec(String(x)); return m && m[1] ? [m[1], m[2]] : [String(x), ""];
}
function bbmCitable(L, i){ if (L.propio) return !!L.ref; const c = (BBM[L.id] || {}).cit; return c === 1 || (Array.isArray(c) && c.includes(i)); }
function htmlBibFicha(L){
  const n = bibPref().notas[L.id] || "", m = BBM[L.id] || {}, es = L.propio ? [] : bibEsqDe(L.id), I = L.ideas || [], hayCit = I.some((_, i) => bbmCitable(L, i));
  const fund = bbmDest(L.tipo === "epi" ? "epi" : "did"), nar = L.ref ? bibCitaNarr(L) : "";
  return `<article class="bbm-fi" aria-label="Ficha de ${esc(bbmTit(L))}">
    <h4>${esc(L.t)}</h4>${L.a ? `<p class="bbm-a">${esc(L.a)}</p>` : ""}
    ${m.porque || L.porque ? `<p>${esc(m.porque || L.porque)}</p>` : ""}
    ${m.d ? `<p class="bbm-de"><i class="bbm-m bbm-${esc(m.n)}" aria-hidden="true"></i><span>${esc(m.d)}</span></p>` : ""}
    ${bbmOjo(L) ? `<p class="bbm-ojo">${esc(bbmOjo(L))}</p>` : ""}
    ${I.length ? `<h5>${hayCit || L.propio ? "Ideas para citar" : "Qué trae"}</h5>${hayCit && !L.propio ? `<p class="hint">Están contadas con palabras de Lapacho: van sin comillas.</p>` : ""}<ul class="bbm-id">${I.map((_, k) => { const [t, p] = bbmIdea(L, k); return `<li><span>${esc(t)}${p ? ` <small>${esc(p)}</small>` : ""}</span>${bbmCitable(L, k) ? `<span class="bbm-ib"><button type="button" class="linkbtn" data-bib-cita="${esc(L.id)}|${k}" aria-label="Copiar la cita: ${esc(t.slice(0, 60))}">Copiar cita</button>${fund ? `<button type="button" class="linkbtn" data-bib-fundi="${esc(L.id)}|${k}" aria-label="Sumar a la fundamentación: ${esc(t.slice(0, 60))}">A la fundamentación</button>` : ""}</span>` : ""}</li>`; }).join("")}</ul>` : ""}
    ${L.aula && L.aula.length ? `<h5>En clase</h5><ul class="bbm-au">${L.aula.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
    ${es.length ? `<h5>Esquemas</h5><ul class="ft-l bib-esql">${es.map(htmlBibEsq).join("")}</ul>` : ""}
    ${L.ref ? `<h5>Cómo se cita</h5><p class="bbm-ref">${esc(L.ref)}</p><p class="hint">En el texto: ${esc(bibCita(L))}, o «${esc(nar)} ${/ y | et al\./.test(bibAutores(L)) ? "sostienen" : "sostiene"} que…».${L.propio ? "" : " Con las normas APA, séptima edición."}</p>` : ""}
    <div class="f"><label for="bib-n-${esc(L.id)}">Tus notas</label><textarea id="bib-n-${esc(L.id)}" data-bib-nota="${esc(L.id)}" rows="2" placeholder="Qué te sirvió, en qué página, con qué curso lo usaste">${esc(n)}</textarea></div>
    <div class="cur-bar">${L.ref ? bibBotonesRef(L) + `<button type="button" class="btn btn-sm" data-bib-copref="${esc(L.id)}">Copiar la referencia</button>` : ""}${L.url ? `<a class="btn btn-sm" href="${esc(L.url)}" target="_blank" rel="noopener">${/^https:\/\/(?:drive|docs)\.google\.com\//.test(L.url) ? "Abrir en Drive" : "Abrir el enlace"}</a>` : ""}${L.propio ? `<button type="button" class="btn btn-sm" data-bbm-editar="${esc(L.id)}">Cambiar los datos</button><button type="button" class="btn btn-sm" data-bib-borrar="${esc(L.id)}">Quitar</button>` : ""}</div>
  </article>`;
}
function htmlBibIP(x, ab){
  const ya = bbmHay("diagnostica", `Pregunta para predecir: ${x.preg}`), fund = x.leido && bbmDest("did"), yaF = fund && bbmHay(fund, bibFundTexto(x));
  return bbmDet("ip-" + x.id, esc(x.tema), `${esc(x.cap)}${x.leido ? "" : ", según el índice"}`, `<p class="bbm-q">${esc(x.preg)}</p>
    <p>${esc(x.trab)}</p>
    <p class="bib-h">${x.leido ? "Lo que suelen pensar" : "Qué estudia el capítulo"}</p><ul class="bbm-au">${x.ideas.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm${ya ? " bbm-ya" : ""}" data-bib-diag="${esc(x.id)}">${ya ? "La pregunta está en la diagnóstica" : "Usar la pregunta en la diagnóstica"}</button>${fund ? `<button type="button" class="btn btn-sm${yaF ? " bbm-ya" : ""}" data-bib-fund="${esc(x.id)}">${yaF ? "Está en la fundamentación" : "Sumar a la fundamentación"}</button>` : ""}</div>`, ab);
}
const bbmProbTxt = x => `- Problema para empezar: ${x.q} (Perelman, Física recreativa, libro ${x.l}). Que cada uno escriba su respuesta antes de discutirla.`;
function htmlBibProb(x){
  const ya = bbmHay(bbmDest("ini"), bbmProbTxt(x));
  return `<li class="bbm-p"><p class="bbm-q">${esc(x.q)}</p><div><small>${esc(x.t)}${/[?!.]$/.test(x.t) ? "" : "."} Libro ${x.l}, cap. ${x.cap}</small><button type="button" class="btn btn-sm${ya ? " bbm-ya" : ""}" data-bib-prob="${BIB_PROB.indexOf(x)}" aria-label="${ya ? "Ya está en la planificación" : "Agregar para empezar la clase"}: ${esc(x.t)}">${ya ? "Está en tu planificación" : "Agregar"}</button></div></li>`;
}

/* ---------- Los estantes ---------- */
function bbmBusca(L, q){ return norm([L.t, L.a, L.tags, L.porque, bibPref().notas[L.id], ...(L.ideas || []).flat()].join(" ")).includes(q); }
function bbmLomo(L){
  const ab = BIB.lb === L.id, n = bbmNivel(L);
  return `<li><button type="button" class="bbm-lo" data-tp="${esc(L.tipo)}" data-bbm-ver="${esc(L.id)}" aria-expanded="${ab}" aria-label="${esc(`${L.t}, ${bbmQuien(L) || "sin autor"}, ${BBM_N[n]}`)}" title="${esc(L.t)}"><span class="bbm-lt"><b>${esc(bbmApe(L))}</b><span>${esc(bbmTit(L))}</span></span><i class="bbm-m bbm-${n}"></i></button></li>`;
}
function bbmEstantes(){
  const q = norm(BIB.q).trim(), T = bibTodos();
  if (q){
    const L = T.filter(x => bbmBusca(x, q));
    return `<h3 class="bbm-n">${L.length === 1 ? "1 libro" : L.length ? `${L.length} libros` : `Ningún libro nombra «${esc(BIB.q.trim())}». Probá con el apellido o con una sola palabra del tema.`}</h3>${L.length ? `<ul class="bbm-l">${L.map(bbmFila).join("")}</ul>` : ""}`;
  }
  const cien = BBM_CIEN.includes(val("materia")), K = ["did", "epi", "fis", "div", "inv", "his"], orden = ["mio", ...(cien ? K : [...K].sort((a, b) => (b === "his") - (a === "his")))];
  return `<p class="bbm-ley">La marca al pie del lomo dice de dónde sale la ficha: <span><i class="bbm-m bbm-todo" aria-hidden="true"></i>el libro entero</span> <span><i class="bbm-m bbm-parte" aria-hidden="true"></i>una parte</span> <span><i class="bbm-m bbm-indice" aria-hidden="true"></i>el índice, un resumen o lo que se sabe de él</span></p>
    <div class="bbm-ess">${orden.map(k => { const L = T.filter(x => x.tipo === k); if (!L.length) return ""; const s = L.find(x => x.id === BIB.lb);
      return `<section class="bbm-es${L.length > 6 ? " bbm-an" : ""}"><h3>${esc(k === "mio" ? "Tus libros" : BIB_TIPOS[k])}</h3><ul class="bbm-lm">${L.map(bbmLomo).join("")}</ul>${s ? htmlBibFicha(s) : ""}</section>`; }).join("")}</div>`;
}
function bbmForm(){
  const x = BIB.ed ? bibPref().propios.find(o => o.id === BIB.ed) : null, v = k => x ? esc(x[k] || "") : "";
  return `<details class="bbm-d" id="bbm-nuevo"${BIB.nuevo || x ? " open" : ""}><summary><b>${x ? "Cambiar los datos del libro" : "Sumar un libro tuyo"}</b>${x ? "" : "<small>Con sus ideas, cómo se cita y un enlace</small>"}</summary><div class="bbm-b">
    <div class="cfg-grid"><div class="f"><label for="bib-nt">Título</label><input id="bib-nt" type="text" autocomplete="off" value="${v("t")}"></div><div class="f"><label for="bib-na">Autor o autores</label><input id="bib-na" type="text" autocomplete="off" value="${v("a")}"></div></div>
    <div class="f"><label for="bib-nr">Cómo se cita</label><input id="bib-nr" type="text" autocomplete="off" placeholder="Apellido, N. (año). Título. Editorial." value="${v("ref")}"></div>
    <div class="f"><label for="bib-ni">Ideas que te sirven, una por renglón</label><textarea id="bib-ni" rows="3" aria-describedby="bib-ni-a">${x ? esc((x.ideas || []).join("\n")) : ""}</textarea><p class="hint" id="bib-ni-a">Si terminás el renglón con la página (p. 45), sale en la cita.</p></div>
    <div class="cfg-grid"><div class="f"><label for="bib-nk">De qué temas habla</label><input id="bib-nk" type="text" autocomplete="off" placeholder="energía, calor, termodinámica" value="${v("tags")}"></div><div class="f"><label for="bib-nu">Enlace, si tiene</label><input id="bib-nu" type="url" autocomplete="off" placeholder="https://" value="${v("url")}"></div></div>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" id="bib-nadd">${x ? "Guardar los cambios" : "Sumar a la biblioteca"}</button>${x ? `<button type="button" class="btn btn-sm" id="bbm-ncan">Cancelar</button>` : ""}</div></div></details>`;
}

/* ---------- Las pestañas ---------- */
function bbmHtmlClase(){
  const S = bibSugerencias(), t = val("tema") || val("nombre");
  if (!S.txt) return `<div class="bbm-vac"><p>${state.example ? "Lo que está abierto es la planificación de ejemplo." : "Todavía no escribiste el tema."} Cuando la tuya tenga tema, acá van a estar las ideas previas, los problemas para empezar y los libros que le corresponden.</p><div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-bbm-ir>${state.example ? "Ir a «Planificar»" : "Escribir el tema"}</button></div></div>
    <h3 class="bbm-h">Para fundamentar cómo enseñás</h3><ul class="bbm-l">${S.did.map(bbmFila).join("")}</ul>`;
  const rev = bibRevision(), H = hisTemas();
  return `${t ? `<p class="bbm-tema">${esc(t)}</p>` : ""}
    ${rev.length ? `<ul class="bbm-rev">${rev.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="hint">Tu planificación ya tiene diagnóstica, una pregunta para empezar y un libro sobre cómo se aprende.</p>`}
    ${H.length ? `<h3 class="bbm-h">Fichas de Historia</h3>${H.slice(0, 2).map((T, i) => bbmDet("hc-" + T.id, esc(T.t), esc(T.per), htmlHisFicha(T), i === 0)).join("")}` : ""}
    ${S.ip.length ? `<h3 class="bbm-h">Lo que ya piensan sobre el tema</h3>${S.ip.map((x, i) => htmlBibIP(x, i === 0)).join("")}` : ""}
    ${S.prob.length ? `<h3 class="bbm-h">Problemas para empezar</h3><ul class="bbm-pl">${S.prob.map(htmlBibProb).join("")}</ul>` : ""}
    ${S.tema.length ? `<h3 class="bbm-h">Libros sobre el tema</h3><ul class="bbm-l">${S.tema.map(bbmFila).join("")}</ul>` : !H.length && !S.ip.length ? `<p class="hint">La biblioteca no tiene libros sobre este tema. Podés sumar los tuyos en «Libros»: aparecen acá cuando el tema coincide.</p>` : ""}
    <h3 class="bbm-h">Para fundamentar cómo enseñás</h3><ul class="bbm-l">${S.did.map(bbmFila).join("")}</ul>`;
}
function bbmHtmlIP(){
  const S = bibSugerencias().ip, R = BIB_IP.filter(x => !S.includes(x));
  return `<p class="hint">Qué suelen pensar los estudiantes de 10 a 16 años antes de que se les enseñe cada tema, según el libro de Driver, Guesne y Tiberghien. Cada una trae una pregunta para hacerlo aparecer.</p>
    ${S.length ? `<h3 class="bbm-h">Para tu planificación</h3>${S.map((x, i) => htmlBibIP(x, x.id === BIB.ip || (!BIB.ip && i === 0))).join("")}<h3 class="bbm-h">Otros temas</h3>` : ""}${R.map(x => htmlBibIP(x, x.id === BIB.ip)).join("")}`;
}
function bbmHtmlProb(){
  const S = bibSugerencias().prob, G = {};
  BIB_PROB.filter(x => !S.includes(x)).forEach(x => { (G[`${x.l}-${x.cap}`] = G[`${x.l}-${x.cap}`] || []).push(x); });
  const DE = {"1-1":"Velocidad y suma de movimientos", "1-2":"Gravedad, peso, palanca y presión", "1-3":"La resistencia del aire", "1-4":"Rotación y movimiento continuo", "2-1":"Las leyes de la mecánica", "2-2":"Fuerza, trabajo y rozamiento", "2-3":"Movimiento circular"};
  return `<p class="hint">Preguntas de los dos libros de Física recreativa de Perelman, escritas para abrir la clase. Que cada uno apueste una respuesta, y resolvela al final.</p>
    ${S.length ? `<h3 class="bbm-h">Para tu planificación</h3><ul class="bbm-pl">${S.map(htmlBibProb).join("")}</ul><h3 class="bbm-h">Los demás</h3>` : ""}
    ${Object.entries(G).map(([k, L], i) => bbmDet("pr-" + k, DE[k] || `Libro ${k[0]}, cap. ${k.slice(2)}`, L.length === 1 ? "1 problema" : `${L.length} problemas`, `<ul class="bbm-pl">${L.map(htmlBibProb).join("")}</ul>`, !S.length && i === 0)).join("")}`;
}
const bbmHtmlCrit = () => `<p class="hint">Qué piden los libros a la hora de planificar, y cuál lo dice.</p><ol class="bbm-cr">${BIB_CRIT.map(c => `<li><b>${esc(c.t)}</b><p>${esc(c.d)}</p><p class="bbm-crf">${[...new Map(c.f.map(id => bibPorId(id)).filter(Boolean).map(L => [bbmApe(L), L])).values()].map(L => `<button type="button" class="linkbtn" data-bbm-libro="${esc(L.id)}" aria-label="Ver la ficha de ${esc(bbmTit(L))}">${esc(bbmApe(L))}</button>`).join("")}</p></li>`).join("")}</ol>`;
function htmlBiblio(){
  if (BIB.tab === "libros") return `<div class="f bbm-bu"><label for="bib-q">Buscar un libro</label><input id="bib-q" type="search" autocomplete="off" placeholder="Autor, título o tema" value="${esc(BIB.q)}"></div>
    <div id="bib-res">${bbmEstantes()}</div>${bbmForm()}${/folders\//.test(BIB_DRIVE) ? `<p class="hint"><a href="${esc(BIB_DRIVE)}" target="_blank" rel="noopener">Abrir la carpeta de libros en Drive</a></p>` : ""}`;
  if (BIB.tab === "ip") return bbmHtmlIP();
  if (BIB.tab === "prob") return bbmHtmlProb();
  if (BIB.tab === "crit") return bbmHtmlCrit();
  if (BIB.tab === "his") return bbmHtmlHis();
  if (BIB.tab === "esq") return bbmHtmlEsq();
  return bbmHtmlClase();
}
function renderBiblio(){
  const P = $("bib-panel"); if (!P) return;
  document.querySelectorAll('[data-tabs="bib"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === BIB.tab)));
  P.innerHTML = htmlBiblio();
}
/* Vuelve a dibujar sin mover la pantalla. En «Libros» no toca el buscador ni el formulario, para no perder lo escrito */
function bibRefrescarVista(){
  const D = $("biblio"); if (!D || !D.open) return;
  const S = [D, ...D.querySelectorAll(".lib-in,.cp-panel")].map(e => [e, e.scrollTop]);
  if (BIB.tab === "libros" && $("bib-res")) $("bib-res").innerHTML = bbmEstantes(); else renderBiblio();
  S.forEach(([e, y]) => { if (e.scrollTop !== y) e.scrollTop = y; });
}
function abrirBiblio(tab, sub){
  if (tab) BIB.tab = tab;
  if (tab === "ip" && sub) BIB.ip = sub;
  if (tab === "libros" && sub){ BIB.lb = sub; BIB.q = ""; }
  renderBiblio(); abrirDialogo("biblio");
}
function bibFundTexto(x){
  const m = /cap\. \d+ \(([^)]+)\), pp\. ([\d-]+)/.exec(x.cap);
  const cita = m ? `El capítulo de ${m[1]} en Driver, Guesne y Tiberghien (1992, pp. ${m[2]})` : `Driver, Guesne y Tiberghien (1992, ${x.cap})`;
  const que = {secuencia:"la secuencia empieza", proyecto:"el proyecto empieza", anual:"cada unidad empieza"}[state.modo] || "la clase empieza";
  return `${cita} muestra que muchos estudiantes llegan a clase con ideas propias sobre ${x.tema.toLowerCase()}. ${x.ideas.slice(0, 2).join(" ")} Por eso ${que} con una pregunta para predecir y deja tiempo para discutir lo que se observa: el conflicto entre la predicción y el resultado solo modifica la idea si se trabaja en clase.`;
}
function prepararBiblio(){
  if (!$("biblio")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="biblio" aria-labelledby="biblio-t"><div class="lib-in">
    <div class="lib-head"><h2 id="biblio-t">Biblioteca</h2><button type="button" class="linkbtn" data-cerrar="biblio">Cerrar</button></div>
    <div class="seg tabs" role="group" aria-label="Sección" data-tabs="bib">${BIB_TABS.map(([k, n]) => `<button type="button" data-tab="${k}" aria-pressed="${k === BIB.tab}">${n}</button>`).join("")}</div>
    <div class="cp-panel" id="bib-panel"></div></div></dialog>`);
  const banco = $("btn-banco");
  if (banco && !$("btn-biblio")) banco.insertAdjacentHTML("afterend", `<button type="button" role="menuitem" id="btn-biblio"><b>Biblioteca</b><small>Libros para planificar y citar, ideas previas por tema y problemas para empezar</small></button>`);
  [["bibliografia", "Libros de la Biblioteca"], ["fundsec", "Ideas previas de la Biblioteca"]].forEach(([id, txt]) => {
    const el = $(id), lab = el && el.closest(".f") && el.closest(".f").querySelector("label");
    if (lab && !lab.parentElement.querySelector(`[data-bib-abrir="${id}"]`)) lab.insertAdjacentHTML("afterend", `<button type="button" class="linkbtn bib-btn" data-bib-abrir="${esc(id)}">${txt}</button>`);
  });
}
try { prepararBiblio(); } catch (e) { logSilencioso(e); }
function bbmNota(t){ const p = bibPref(), k = t.dataset.bibNota, v = t.value.trim(); if ((p.notas[k] || "") === v) return; if (v) p.notas[k] = v; else delete p.notas[k]; bibGuardar(p); }
function bbmGuardarLibro(){
  const t = val("bib-nt"); if (!t){ toast("Escribí al menos el título."); $("bib-nt").focus(); return; }
  const u = val("bib-nu"), a = val("bib-na"), p = bibPref(), ed = BIB.ed && p.propios.find(x => x.id === BIB.ed);
  if (u && !/^https?:\/\//.test(u)){ toast("El enlace tiene que empezar con https://"); $("bib-nu").focus(); return; }
  const x = {t, a, ref:val("bib-nr") || `${a ? `${a} (s. f.). ${t}` : `${t} (s. f.)`}.`, url:u, ideas:val("bib-ni").split("\n").map(s => s.trim()).filter(Boolean), tags:val("bib-nk")};
  if (ed) Object.assign(ed, x); else p.propios.push({id:"mio-" + Date.now().toString(36), ...x});
  bibGuardar(p); BIB.lb = ed ? ed.id : p.propios[p.propios.length - 1].id; BIB.nuevo = false; BIB.ed = ""; BIB.q = ""; renderBiblio(); bbmFoco(BIB.lb);
  toast(ed ? "Los cambios quedaron guardados." : "El libro quedó en «Tus libros». Aparece solo cuando el tema coincide.");
}
function bbmFoco(id){ const b = [...document.querySelectorAll("#biblio [data-bbm-ver]")].find(x => x.dataset.bbmVer === id); if (b){ b.focus({preventScroll:true}); b.scrollIntoView({block:"nearest"}); } }
function bindBiblio(){
  const b = $("btn-biblio"); if (b && !b.dataset.ok){ b.dataset.ok = "1"; b.addEventListener("click", () => abrirBiblio()); }
  const D = $("biblio"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  const tm = {};
  D.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.bibNota){ clearTimeout(tm.n); tm.n = setTimeout(() => bbmNota(t), 300); return; }
    if (t.id === "bib-q"){ clearTimeout(tm.q); tm.q = setTimeout(() => { BIB.q = t.value; BIB.lb = ""; bibRefrescarVista(); const n = $("bib-res").querySelector(".bbm-n"); $("bbm-voz").textContent = n ? n.textContent : ""; }, 180); }
  });
  /* Al salir de la nota se guarda en el momento: tocar otro libro vuelve a dibujar la ficha */
  D.addEventListener("change", e => { if (e.target.dataset.bibNota){ clearTimeout(tm.n); bbmNota(e.target); } });
  D.addEventListener("toggle", e => { const d = e.target; if (d.dataset && d.dataset.bbmDet) BIB.det[d.dataset.bbmDet] = d.open; if (d.id === "bbm-nuevo" && !BIB.ed) BIB.nuevo = d.open; }, true);
  D.querySelector(".lib-in").insertAdjacentHTML("beforeend", `<span class="sr-only" id="bbm-voz" role="status"></span>`);
  D.addEventListener("click", e => {
    const q = s => e.target.closest(s), tb = q('[data-tabs="bib"] [data-tab]');
    if (tb){ BIB.tab = tb.dataset.tab; BIB.lb = ""; renderBiblio(); tb.focus(); return; }
    const ve = q("[data-bbm-ver]");
    if (ve){
      const id = ve.dataset.bbmVer; BIB.lb = BIB.lb === id ? "" : id; bibRefrescarVista(); bbmFoco(id);
      const f = BIB.lb && $("bib-panel").querySelector(".bbm-fi"); if (f) f.scrollIntoView({block:"nearest"}); if (f && f.getBoundingClientRect().height > innerHeight * .7) bbmFocoArriba(id);
      return;
    }
    const li = q("[data-bbm-libro]"); if (li){ BIB.tab = "libros"; BIB.lb = li.dataset.bbmLibro; BIB.q = ""; renderBiblio(); bbmFoco(BIB.lb); bbmFocoArriba(BIB.lb); return; }
    if (q("[data-bbm-ir]")){ cerrarDialogo("biblio"); irSeccion("plan"); setTimeout(() => { const t = $("tema"); if (t && t.getClientRects().length) t.focus(); }, 60); return; }
    const r = q("[data-bib-ref]"); if (r){ const L = bibPorId(r.dataset.bibRef); if (L && L.ref) bbmPoner([["bib", L.ref, L]], /\[completar/.test(L.ref) ? () => "Quedó en «Bibliografía». Completá lo que falta con la portada de tu ejemplar." : null); return; }
    const dg = q("[data-bib-diag]"); if (dg){ const x = BIB_IP.find(y => y.id === dg.dataset.bibDiag); if (x) bbmPoner([["diag", `Pregunta para predecir: ${x.preg}`]]); return; }
    const fd = q("[data-bib-fund]"); if (fd){ const x = BIB_IP.find(y => y.id === fd.dataset.bibFund), L = bibPorId("driver"); if (x) bbmPoner([["did", bibFundTexto(x)], ["bib", L.ref, L]]); return; }
    const pr = q("[data-bib-prob]"); if (pr){ const x = BIB_PROB[+pr.dataset.bibProb]; if (x) bbmPoner([["ini", bbmProbTxt(x)]]); return; }
    const ed = q("[data-bbm-editar]"); if (ed){ BIB.ed = ed.dataset.bbmEditar; renderBiblio(); $("bib-nt").focus(); $("bbm-nuevo").scrollIntoView({block:"start"}); return; }
    if (q("#bbm-ncan")){ const id = BIB.ed; BIB.ed = ""; BIB.nuevo = false; renderBiblio(); bbmFoco(id); return; }
    const bo = q("[data-bib-borrar]");
    if (bo){
      const id = bo.dataset.bibBorrar, p = bibPref(), i = p.propios.findIndex(x => x.id === id); if (i < 0) return;
      const [x] = p.propios.splice(i, 1), nota = p.notas[id]; delete p.notas[id]; bibGuardar(p); BIB.lb = ""; if (BIB.ed === id) BIB.ed = ""; renderBiblio(); $("bib-q").focus({preventScroll:true});
      toast(`Se quitó «${x.t}».`, {label:"Deshacer", fn:() => { const q = bibPref(); if (!q.propios.some(o => o.id === id)) q.propios.splice(i, 0, x); if (nota) q.notas[id] = nota; bibGuardar(q); BIB.lb = id; if ($("biblio").open && BIB.tab === "libros"){ bibRefrescarVista(); bbmFoco(id); } }});
      return;
    }
    if (q("#bib-nadd")) bbmGuardarLibro();
  });
}
/* Una ficha más alta que la pantalla se muestra desde el lomo, no desde el final */
function bbmFocoArriba(id){ const b = [...document.querySelectorAll("#biblio [data-bbm-ver]")].find(x => x.dataset.bbmVer === id); if (b) (b.closest(".bbm-es") || b).scrollIntoView({block:"start"}); }
function init61(){
  try {
    prepararBiblio(); bindBiblio();
    if (!init61.ok){ init61.ok = true; document.addEventListener("click", e => { const b = e.target.closest("button[data-bib-abrir]"); if (b) abrirBiblio("clase"); }); }
  } catch (e) { registrarError("init61", e); }
}
CT_RUTAS.push({id:"biblio", t:"Biblioteca", d:"Libros para planificar y citar, ideas previas por tema y problemas para empezar.", a:ctBtn("btn-biblio"), p:[[/\b(mi biblioteca|mis libros|biblioteca del docente|ideas previas|concepciones alternativas|ausubel|vygotsky|vigotsky|driver|perelman|fisica recreativa|que libro (uso|cito|leo)|libros? para (fundamentar|planificar|citar))\b/, 8]]});

