/* ============================================================
   Versión 113: documentos, segunda vuelta
   - Clave de corrección: los problemas de Física de la ficha traen su resolución esperada, y el
     documento de Instrumentos suma «Clave de corrección de la ficha» (para el docente).
   - Ficha de la secuencia: cada clase usa su propia situación para anticipar («¿Cómo podríamos saber…?»)
     en lugar de «Realizá la actividad propuesta en clase».
   - Rúbrica: también evalúa los criterios que salen de los objetivos (hasta seis filas).
   ============================================================ */
const FIS_RESP = [
  ["v = g · t = 10 m/s² · 3 s = 30 m/s. h = ½ · g · t² = ½ · 10 m/s² · 9 s² = 45 m.", "t = v₀ ÷ g = 20 m/s ÷ 10 m/s² = 2 s. h = v₀² ÷ (2 · g) = 400 ÷ 20 = 20 m."],
  ["a = Δv ÷ t = 24 m/s ÷ 8 s = 3 m/s². d = ½ · a · t² = ½ · 3 · 64 = 96 m.", "a = (0 − 20 m/s) ÷ 5 s = −4 m/s² (frena). d = velocidad media · t = 10 m/s · 5 s = 50 m."],
  ["F neta = 150 N − 90 N = 60 N. a = F ÷ m = 60 N ÷ 30 kg = 2 m/s².", "Fr = 120 N: a velocidad constante la fuerza neta es cero, así que el rozamiento equilibra la fuerza aplicada."],
  ["Antes: p = 2 kg · 6 m/s = 12 kg·m/s. Después se mueven juntos: v = 12 ÷ (2 + 2) = 3 m/s.", "Δp = 1 kg · 8 m/s − 1 kg · (−8 m/s) = 16 kg·m/s (cambia de sentido)."],
  ["Desaloja 2 dm³ de agua, es decir 2 kg: E = 2 kg · 10 m/s² = 20 N.", "E = 50 N − 30 N = 20 N. Agua desalojada: 2 kg, entonces V = 2 dm³."],
  ["P = F ÷ A = 400 N ÷ 2 m² = 200 Pa.", "P = ρ · g · h = 1000 · 10 · 3 = 30 000 Pa."],
  ["ρ = m ÷ V = 600 g ÷ 200 cm³ = 3 g/cm³. No flota: es más denso que el agua.", "Agua: 2 L · 1 kg/L = 2 kg. Aceite: 2 L · 900 g/L = 1800 g."],
  ["6 min por día durante 30 días = 180 min = 3 h. E = 2 kW · 3 h = 6 kWh.", "P = V · I = 220 V · 5 A = 1100 W."],
  ["I = V ÷ R = 12 V ÷ 4 Ω = 3 A.", "R total = 6 Ω + 4 Ω = 10 Ω. I = 20 V ÷ 10 Ω = 2 A."],
  ["La aguja se desvía: la corriente crea un campo magnético alrededor del cable (experiencia de Oersted). Si se invierte la corriente, se desvía al revés.", "V salida = 220 V · 50 ÷ 200 = 55 V."],
  ["W = m · g · h = 50 · 10 · 12 = 6000 J. P = 6000 J ÷ 20 s = 300 W.", "W = 60 · 10 · 3 = 1800 J. P = 1800 J ÷ 6 s = 300 W."],
  ["Ep = m · g · h = 4 · 10 · 5 = 200 J. Abajo toda es cinética: 200 J = ½ · 4 · v², v = 10 m/s.", "W = F · d = 50 N · 8 m = 400 J. 400 J = ½ · 8 kg · v², v = 10 m/s."],
  ["Q = m · c · ΔT = 500 g · 1 cal/(g·°C) · 60 °C = 30 000 cal.", "25 °C = 298 K y 100 °C = 373 K (se suma 273). Aumenta 75 K."],
  ["V₂ = V₁ · T₂ ÷ T₁ = 2 L · 450 K ÷ 300 K = 3 L.", "V₂ = P₁ · V₁ ÷ P₂ = 2 atm · 6 L ÷ 3 atm = 4 L."],
  ["v = λ · f = 2 m · 5 Hz = 10 m/s.", "d = v · t = 340 m/s · 3 s = 1020 m."],
  ["35°: el ángulo de reflexión es igual al de incidencia.", "La imagen se forma 2 m detrás del espejo: a 4 m de vos. Si te acercás 1 m, queda a 2 m."],
  ["100 N · 200 cm = R · 50 cm, entonces R = 400 N.", "Con polea móvil la fuerza es la mitad: 600 N ÷ 2 = 300 N."],
  ["d = c · t = 300 000 km/s · 500 s = 150 000 000 km.", "600 N ÷ 6 = 100 N."],
  ["a = F ÷ m = 60 N ÷ 20 kg = 3 m/s².", "F = m · a = 1200 kg · 5 m/s² = 6000 N. La ejerce el piso sobre las ruedas (rozamiento al frenar)."],
  ["30 min es media hora: v = 72 km/h. En m/s: 72 000 m ÷ 3600 s = 20 m/s.", "d = 5 m/s · 120 s = 600 m. t = 1500 m ÷ 5 m/s = 300 s (5 minutos)."],
  ["72 km/h = 72 000 m ÷ 3600 s = 20 m/s. 15 m/s = 15 · 3600 ÷ 1000 = 54 km/h.", "Respuesta abierta: el promedio de las tres medidas; se informa con su incertidumbre (por ejemplo, la mitad de la diferencia entre la mayor y la menor)."]
];
try { FIS_PROB.forEach((e, i) => { e.r = FIS_RESP[i] || []; }); } catch (e) {}
function respuestaDe(txt){
  const t = String(txt || "");
  for (const e of FIS_PROB) for (let k = 0; k < e.p.length; k++) if (t.includes(e.p[k])) return e.r[k] || "";
  return "";
}
function claveFicha(){
  const filas = [];
  if (state.modo === "secuencia"){
    const F = modeloFicha();
    F.secs.forEach(s => (s.sub || []).forEach(x => { const r = respuestaDe(x.h); if (r) filas.push([`${s.h.split(":")[0]}, actividad ${parseInt(x.h, 10)}`, r]); }));
  } else consignasDe(val("ficha")).forEach((q, k) => { const r = respuestaDe(q); if (r) filas.push([`Actividad ${k + 1}`, r]); });
  return filas;
}

/* Rúbrica: también los criterios que salen de los objetivos */
function sugerenciasV147(ctx){
  const o = sugerenciasV112(ctx);
  if (!o) return o;
  try {
    if (o.rubrica && o.criterios && o.objetivos){
      const lineas = o.rubrica.split("\n").filter(l => l.trim()), en = new Set(lineas.slice(1).map(l => norm(l.split("|")[0].trim())));
      const derivados = lineasCoh(o.objetivos).map(criterioDeObjetivo).filter(Boolean).map(sinPunto);
      const crit = lineasCoh(o.criterios).map(sinPunto).filter(c => derivados.some(d => norm(d) === norm(c)) && !en.has(norm(c)));
      const libres = Math.max(0, 7 - lineas.length);
      crit.slice(0, libres).forEach(c => lineas.push(`${c} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`));
      o.rubrica = lineas.join("\n");
    }
  } catch (e) { registrarError("sug113", e, "aviso"); }
  return o;
}

/* Ficha de la secuencia: la situación para anticipar de cada clase */
function modeloFicha(){
  const M = modeloFichaV112();
  try {
    if (state.modo === "secuencia"){
      const usadas = new Set();
      M.secs.forEach(s => {
        const n = (s.h.match(/^Clase (\d+)/) || [])[1]; if (!n || !s.sub) return;
        const a = val(`sc${n}_a`), x = s.sub.find(y => /Realizá la actividad propuesta en clase/.test(y.h)); if (!x) return;
        const sit0 = (a.match(/Situación para anticipar:\s*«([^»]{10,260}\?)»/) || [])[1], sit = sit0 && !usadas.has(norm(sit0)) ? sit0 : "";
        const otra = [...a.matchAll(/«\s*(¿[^»?]{8,170}\?)\s*»/g)].map(m => m[1]).find(q => !usadas.has(norm(q)));
        const q = sit || otra; if (!q) return;
        usadas.add(norm(q));
        x.h = x.h.replace(/Realizá la actividad propuesta en clase[^.]*\./, sit ? `Antes de la actividad, respondé: «${q}» Después anotá qué observaron y si coincidió con lo que pensabas.` : `Respondé: «${q}» Justificá con lo trabajado en clase.`);
      });
    }
  } catch (e) { registrarError("ficha113", e, "aviso"); }
  return M;
}

/* Instrumentos: clave de corrección de la ficha (para el docente) */
function modeloInstrumentos(){
  const M = modeloInstrumentosV112();
  try {
    const filas = claveFicha();
    if (filas.length) M.secs.push({h:"Clave de corrección de la ficha", lead:"Para el docente. La numeración es la de la ficha de trabajo.", tableOnly:true, pageBreak:true,
      table:{head:["Actividad", "Resolución esperada"], w:[2200, 6870], rows:filas}});
  } catch (e) { registrarError("inst113", e, "aviso"); }
  return M;
}

/* ============================================================
   Versión 114: todos los documentos (Word, PDF y vista previa)
   - Listas numeradas de verdad: las líneas «1.», «2.»… salen numeradas en Word, en el PDF y en la
     vista previa (antes se convertían en viñetas y se perdía el orden: orden del acto, pasos, etc.).
     Cada lista arranca de 1.
   - Tablas con filas alternadas en gris muy claro (Word, PDF y vista previa): se leen mejor.
   - PDF con el mismo pie que el Word: título · tema · curso y «Página X de Y».
   - Guía para el suplente sin el cuadro de coherencia ni el DUA (es para dar la clase, no para analizarla).
   - Clave de corrección de la prueba con las preguntas completas.
   ============================================================ */
const NUMDOCX = {n:0};
function numeracionDocx(xml){
  try {
    if (!NUMDOCX.n) return xml;
    const abs = `<w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="567" w:hanging="340"/></w:pPr></w:lvl></w:abstractNum>`;
    const nums = Array.from({length:NUMDOCX.n}, (_, k) => `<w:num w:numId="${101 + k}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join("");
    const i = xml.indexOf("</w:abstractNum>");
    if (i < 0) return xml;
    xml = xml.slice(0, i + 16) + abs + xml.slice(i + 16);
    return xml.replace("</w:numbering>", nums + "</w:numbering>");
  } catch (e) { logSilencioso(e); return xml; }
}
/* Vista previa: viñetas y listas numeradas, con los rótulos en negrita */
function blockHTML(body, falta, S, F){
  if (!body) return `<p${S("p")}>${F(falta || "Completar")}</p>`;
  let out = "", lista = "";
  const cerrar = () => { if (lista){ out += `</${lista}>`; lista = ""; } };
  body.split("\n").forEach(line => {
    const tr = line.trim();
    if (!tr){ cerrar(); return; }
    const m = tr.match(/^(?:[-•*·]|\d+[.)])\s+(.*)$/);
    if (m){
      const tipo = /^\d+[.)]\s/.test(tr) ? "ol" : "ul";
      if (lista !== tipo){ cerrar(); out += `<${tipo}${S("ul")}>`; lista = tipo; }
      out += `<li${S("li")}>${esc(m[1])}</li>`;
    } else {
      cerrar();
      const et = etiquetaDoc(tr);
      out += et ? (et[1] ? `<p${S("p")}><b>${esc(et[0])}:</b> ${esc(et[1])}</p>` : `<p class="d-etq"${S("p")}><b>${esc(et[0])}:</b></p>`) : `<p${S("p")}>${esc(tr)}</p>`;
    }
  });
  cerrar();
  return out;
}
function piePdfV121(M){ return [M.titulo, M.subtitulo, ((M.datos || []).find(d => d[0] === "Curso") || [])[1]].filter(Boolean).join(" · ").slice(0, 110); }
function modeloSuplente(sinTec){
  const M = modeloSuplenteV113(sinTec);
  try { if (!sinTec) M.secs = M.secs.map(s => s.sub ? {...s, sub:s.sub.filter(x => !/^DUA · /.test(x.h || ""))} : s).filter(s => !(s.sub && !s.sub.length && !s.body)); } catch (e) { logSilencioso(e); }
  return M;
}

/* ============================================================
   Versión 115: evolución integral — lo nuevo de los documentos llega al resto de la app
   - Preguntas y pruebas: «Sumar problemas de Física» trae del banco los problemas del tema (con
     números enteros) como preguntas de tipo «Problema», con su resolución. La clave de corrección de
     la prueba muestra esas resoluciones.
   - Libreto de la clase: «Problemas de la ficha: resolución esperada», para tenerla a mano en el aula.
   - Planificar: si el tema no figura en los saberes del año elegido, avisa en qué año del Diseño
     Curricular aparece.
   - Inicio: la tarjeta de noticias muestra las próximas fechas (cobros, fin de clases).
   - «Contame qué pasa» encuentra los problemas de Física y la clave de corrección.
   ============================================================ */
const FIS_TEMAS = ["Caída libre y tiro vertical", "MRUV y aceleración", "Rozamiento", "Cantidad de movimiento y choques", "Empuje (Arquímedes)", "Presión", "Densidad", "Consumo y potencia eléctrica", "Circuitos y ley de Ohm", "Magnetismo y transformadores", "Potencia mecánica", "Trabajo y energía", "Calor y temperatura", "Gases", "Ondas y sonido", "Luz y espejos", "Palancas y poleas", "Astronomía", "Leyes de Newton", "Movimiento rectilíneo uniforme", "Mediciones y unidades"];
function fisTemaIdx(tema){
  const t = norm(tema || ""); if (!t) return -1;
  return FIS_PROB.findIndex(x => x.k.test(t));
}
function prepararProbFis(){
  const bar = $("pq-traer") && $("pq-traer").parentElement; if (!bar || $("pq-fis")) return;
  $("pq-form").insertAdjacentHTML("afterend", `<details class="cur-sub pq-fis" id="pq-fis"><summary>Problemas de Física con su resolución</summary><label class="sr-only" for="pq-fis-t">Tema de los problemas</label><div class="pq-fis-row"><select id="pq-fis-t">${FIS_TEMAS.map((n, i) => `<option value="${i}">${esc(n)}</option>`).join("")}</select><button type="button" class="btn btn-sm" id="pq-fis-add">Sumar al banco</button></div><p class="hint">Con números enteros (g = 10 m/s²). Se guardan como «Problema» y la clave de corrección muestra la resolución.</p></details>`);
  $("pq-fis-add").addEventListener("click", sumarProblemasFisica);
}
function syncProbFis(){ const s = $("pq-fis-t"), i = fisTemaIdx(val("tema")); if (s && i > -1 && !s.dataset.tocado) s.value = String(i); }
function sumarProblemasFisica(){
  const i = +($("pq-fis-t") || {}).value, e = FIS_PROB[i]; if (!e) return;
  const l = leerLista(PREG_KEY, []);
  const nuevas = e.p.map((p, k) => ({id:nuevoIdC("q"), tipo:"prob", e:p, op:[], ok:"", pts:"", r:(e.r || [])[k] || "", tema:FIS_TEMAS[i], materia:val("materia") || "fisica"})).filter(q => !l.some(x => x.e === q.e));
  if (!nuevas.length){ toast("Esos problemas ya están en el banco."); return; }
  if (guardarLista(PREG_KEY, [...nuevas, ...l])){
    PRUEBA.sel = [...new Set([...PRUEBA.sel, ...nuevas.map(q => q.id)])];
    renderPreg(); toast(`Se sumaron ${nuevas.length} problemas de «${FIS_TEMAS[i]}» y quedaron marcados para la prueba.`);
  }
}
/* Clave de la prueba: resolución de los problemas que la tienen */
function modeloPrueba(clave){
  const M = modeloPruebaV114(clave);
  try {
    if (!clave) return M;
    const l = leerLista(PREG_KEY, []), qs = PRUEBA.sel.map(id => l.find(x => x.id === id)).filter(Boolean);
    const vB = $("pr-ver").value === "2" ? versionPrueba(qs, "B") : null, conR = qs.map((q, i) => ({q, n:vB ? `${i + 1} (B: ${vB.findIndex(x => x.id === q.id) + 1})` : i + 1})).filter(x => x.q.r);
    if (!conR.length) return M;
    const T = (M.secs[0] || {}).table;
    if (T) T.rows.forEach((row, i) => { if (qs[i] && qs[i].r) for (let k = 2; k < row.length - 1; k++) if (row[k] === "Desarrollo: ver criterios") row[k] = "Ver «Resoluciones»"; });
    M.secs.push({h:"Resoluciones", lead:vB ? "El primer número es el de la versión A; entre paréntesis, el de la versión B." : "", tableOnly:true, table:{head:["N.º", "Resolución esperada"], w:vB ? [1200, 7870] : [700, 8370], rows:conR.map(x => [String(x.n), x.q.r])}});
  } catch (e) { registrarError("prueba115", e, "aviso"); }
  return M;
}
/* Libreto: resolución de los problemas de la ficha */
function modeloLibreto(){
  const M = modeloLibretoV114();
  try {
    const filas = claveFicha();
    if (filas.length) M.secs.push({h:"Problemas de la ficha: resolución esperada", tableOnly:true, table:{head:["Actividad", "Resolución"], w:[2200, 6870], rows:filas}});
  } catch (e) { registrarError("libreto115", e, "aviso"); }
  return M;
}
/* Planificar: el tema figura en otro año */
function temaEnOtroAnio(){
  const mat = val("materia"), an = val("anio"), tema = val("tema");
  if (!mat || !an || !tema || !CURRICULUM[mat]) return [];
  const propio = (CURRICULUM[mat][an] || []);
  if (propio.length && autoSaberes(propio, tema).length) return [];
  return Object.keys(CURRICULUM[mat]).filter(k => k !== an && autoSaberes(CURRICULUM[mat][k] || [], tema).length).sort((a, b) => +a - +b);
}
function renderSaberesV131(lista, sel, autoSel){
  renderSaberesV114(lista, sel, autoSel);
  try {
    const hint = $("saberes-hint"); if (!hint || state.saberesSel || autoSel.length || !lista.length) return;
    const otros = temaEnOtroAnio(); if (!otros.length) return;
    const nombres = otros.map(a => anioSec(a)).filter(Boolean);
    if (nombres.length) hint.textContent = `El tema no figura en los saberes de ${anioSec(val("anio")) || "este año"}: aparece en ${nombres.length > 1 ? nombres.slice(0, -1).join(", ") + " y " + nombres[nombres.length - 1] : nombres[0]}. Igual podés planificarlo: marcá los saberes de este año con los que se relaciona.`;
  } catch (e) { logSilencioso(e); }
}
/* Inicio: próximas fechas en la tarjeta de noticias */
function htmlNtPanel(){
  let h = htmlNtPanelV114();
  try {
    const pr = ntProximas().slice(0, 3); if (!pr.length) return h;
    const tira = `<ul class="nt-tira" aria-label="Próximas fechas">${pr.map(x => `<li><b>${esc(cap(ntDiaSemana(x.f)))} ${esc(ntFechaCorta(x.f))}</b> ${esc(x.t)}</li>`).join("")}</ul>`;
    h = h.replace('<ul class="nt-tit">', tira + '<ul class="nt-tit">');
  } catch (e) { logSilencioso(e); }
  return h;
}
try {
  CT_RUTAS.push({id:"probfis", t:"Problemas de Física con su resolución", d:"Sumarlos al banco de preguntas para la prueba, con la clave de corrección.", a:() => { ctBtn("btn-preg")(); setTimeout(() => { const s = $("pq-fis-t"); if (s){ s.closest("details").open = true; s.focus(); } }, 300); }, p:[[/problemas? de fisica|ejercicios? de fisica|clave de correccion|resolucion de (los )?problemas|problemas resueltos/, 7]]});
} catch (e) { logSilencioso(e); }
function init128(){
  try {
    prepararProbFis(); syncProbFis();
    document.addEventListener("change", e => { const t = e.target; if (!(t instanceof Element)) return; if (t.id === "pq-fis-t") t.dataset.tocado = "1"; if (t.id === "tema" || t.id === "materia") syncProbFis(); });
    const b = $("btn-preg"); if (b) b.addEventListener("click", () => setTimeout(syncProbFis, 50));
  } catch (e) { registrarError("init128", e, "aviso"); }
}

/* ============================================================
   Versión 116: evolución integral, segunda vuelta
   - Licencias › «Guía para el suplente»: arma un Word con TODAS las clases que se pierden en la licencia
     (día, hora, curso) y, para cada una, la planificación guardada de ese curso para ese día (inicio,
     desarrollo y cierre), o la última planificación del curso si no hay una con esa fecha. Antes usaba
     solo la planificación abierta.
   - Noticias: «Agregar al calendario» baja un .ics con las próximas fechas (cobros, fin de clases), con
     aviso el día antes, para Google Calendar o el calendario del celular.
   - «Tu día»: avisa las fechas de las noticias de los próximos 3 días («Mañana: último día de clases»).
   ============================================================ */
function planesSuplCurso(c){
  const curso = norm(c.curso || ""), mat = c.materia || "", ok = d => d && d.v && d.modo !== "anual";
  const vinc = planesDelCurso(c), ids = new Set(vinc.map(e => e.id));
  const otros = libLeer().filter(e => !ids.has(e.id)).map(e => e.data).filter(d => ok(d) && (norm(d.v.curso || "") === curso || (!d.v.curso && d.v.materia === mat)) && (!mat || !d.v.materia || d.v.materia === mat));
  return vinc.map(e => e.data).filter(ok).concat(otros);
}
function planParaClase(c, iso){
  const P = planesSuplCurso(c);
  const exacto = P.find(d => d.modo === "clase" && d.v.fecha === iso);
  if (exacto) return {d:exacto, exacto:true};
  const sec = P.filter(d => d.modo === "secuencia" && d.v.fecha && d.v.fecha <= iso).sort((a, b) => b.v.fecha.localeCompare(a.v.fecha))[0];
  if (sec) return {d:sec, exacto:false};
  const ult = P.filter(d => d.v.fecha && d.v.fecha <= iso).sort((a, b) => b.v.fecha.localeCompare(a.v.fecha))[0] || P[0];
  return ult ? {d:ult, exacto:false} : null;
}
function modeloSuplenteLic(r, nom){
  const E = lcEscuelas(r), escuela = nom || E[0], P = lcClasesPerdidas(r).filter(x => E.length < 2 || deN(x.c.escuela) === deN(escuela)), doc = nombreDocente() || val("docente") || "";
  const periodo = r.ini === r.hasta ? fechaCortaIso(r.ini) : `del ${fechaCortaIso(r.ini)} al ${fechaCortaIso(r.hasta)}`;
  const filas = [], detalle = [];
  P.forEach(x => {
    const pl = planParaClase(x.c, x.iso), v = pl ? pl.d.v : null;
    const que = !pl ? "Seguir con lo que venían trabajando en la carpeta."
      : pl.exacto ? `Planificación del día: «${v.tema || "sin tema"}» (detalle abajo).`
      : pl.d.modo === "secuencia" ? `Seguir la secuencia «${v.tema || "sin tema"}», en la clase que corresponda.`
      : `Continuar con «${v.tema || "sin tema"}» (última planificación del curso).`;
    filas.push([lcDia(x.iso), x.h.ini || "", `${x.c.curso}${x.c.materia ? ", " + nombreMateria(x.c.materia) : ""}`, que]);
    if (pl && pl.exacto && !detalle.some(s => s.k === `${x.iso}|${x.c.id}`)){
      const sub = [["Inicio", v.inicio], ["Desarrollo", v.desarrollo], ["Cierre", v.cierre], ["Recursos", v.recursos]].filter(([, t]) => t && t.trim()).map(([h, t]) => ({h, body:t}));
      if (v.ficha && v.ficha.trim()) sub.push({h:"Consignas de la ficha para los estudiantes", body:consignasDe(v.ficha).map((q, k) => `${k + 1}. ${q}`).join("\n")});
      detalle.push({k:`${x.iso}|${x.c.id}`, h:`${cap(lcDia(x.iso))}, ${x.c.curso}: ${v.tema || "clase"}`, sub:sub.length ? sub : [{h:"Planificación", body:"", falta:"La planificación guardada no tiene actividades"}]});
    }
  });
  const secs = [
    {h:"Para quien me reemplaza", body:`Gracias por cubrir mis clases ${r.ini === r.hasta ? "del " + fechaCortaIso(r.ini) : periodo}. Abajo están los días, los cursos y lo que está planificado para cada uno. Al terminar cada clase, te pido que dejes anotado en preceptoría o en el libro de temas qué se llegó a hacer y quiénes estuvieron ausentes.`},
    filas.length ? {h:"Clases de la licencia", tableOnly:true, table:{head:["Día", "Hora", "Curso", "Qué hacer"], w:[1300, 900, 2200, 4670], rows:filas}}
      : {h:"Clases de la licencia", body:"Según el horario de Mi curso, en esos días no hay clases."},
    ...detalle.map(({k, ...s}) => ({...s, pageBreak:false})),
    {h:"Al terminar cada clase", body:toList(["Anotar en preceptoría o en el libro de temas qué se llegó a hacer.", "Registrar quiénes estuvieron ausentes.", "Dejar las producciones en preceptoría, en un sobre con el nombre del curso.", "Si algo quedó pendiente, anotarlo para retomarlo cuando vuelva."])}
  ];
  return {inst:escuela, titulo:"Guía para el suplente", subtitulo:`Licencia ${periodo}`, faltaSub:"", datos:[["Docente", doc], ["Período", periodo], ["Cursos", [...new Set(P.map(x => x.c.curso))].join(", ")]], secs, firmas:null};
}
async function bajarSuplenteLic(nom){
  const r = LC.r; if (!r){ toast("Primero calculá la licencia."); return; }
  await bajarDoc(modeloSuplenteLic(r, nom), `guia-suplente-${lcEscuelas(r).length > 1 ? slug(nom) + "-" : ""}licencia-${r.ini}`, "docx", "Guía para el suplente descargada. Compartila con la escuela o imprimila.");
}
/* Noticias: calendario y avisos */
async function ntIcs(){
  const pr = ntProximas(); if (!pr.length){ toast("No hay fechas próximas en las noticias."); return; }
  const ev = pr.map(x => ({uid:`noticia-${x.f}-${norm(x.t).replace(/[^a-z0-9]+/g, "-").slice(0, 30)}`, f:x.f, t:x.t, desc:"Noticias para docentes (Lapacho). Confirmá en la fuente.", aviso:true}));
  await guardarArchivo("fechas-docentes.ics", new Blob([icsArchivo(ev)], {type:"text/calendar"}), "Fechas descargadas. Abrilas con Google Calendar o el calendario del celular: traen un aviso el día antes.");
}
function htmlNoticias(){
  let h = htmlNoticiasV115();
  try { if (ntProximas().length) h = h.replace('</ul></section>', '</ul><button type="button" class="btn btn-sm nt-ics" data-ntics>Agregar al calendario</button></section>'); } catch (e) { logSilencioso(e); }
  return h;
}
function avisosNoticias(){
  const hoy = hoyIso(), lim = lcMas(hoy, 3);
  return ntProximas().filter(x => x.f >= hoy && x.f <= lim).map(x => {
    const dif = Math.round((fechaDe(x.f) - fechaDe(hoy)) / 864e5);
    return {f:x.f, act:"noticias", t:`${dif === 0 ? "Hoy" : dif === 1 ? "Mañana" : cap(diaCorto(fechaDe(x.f)))}: ${lcFirst(x.t)}.`};
  });
}
function avisosLegajo(){
  const av = avisosLegajoV115();
  try { av.push(...avisosNoticias()); } catch (e) { logSilencioso(e); }
  return av;
}
function init129(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (t.closest("[data-ntics]")) ntIcs();
      const n = t.closest('[data-tdact="noticias"]'); if (n){ e.stopImmediatePropagation(); abrirNoticias(); }
    }, true);
  } catch (e) { registrarError("init129", e, "aviso"); }
}

/* ============================================================
   Versión 118: documentos de Mi curso
   - Trabajo de recuperación: las consignas nombran el tema sin el detalle largo del saber, y en Física
     cada «Resolvé un ejercicio que te indique tu docente» pasa a ser un problema concreto del tema, con
     números enteros (del banco de la 112), con 7 renglones.
   - Memoria del año: suma «Balance del año» (aprobados, a diciembre y a febrero, asistencia),
     «Rendimiento por período» (promedio, aprobados y asistencia de cada trimestre) y «Temas del año».
   - Registro de intervenciones: toma el docente del curso (antes podía decir «Completar»).
   ============================================================ */
function modeloRecup(c, aids){
  const M = modeloRecupV117(c, aids);
  try {
    const fis = /fisic/.test(norm(c.materia || "")) || /fisic/.test(norm(nombreMateria(c.materia) || "")), usados = new Set();
    M.secs.forEach(s => {
      if (s.h !== "Actividades" || !s.sub) return;
      s.sub.forEach(x => {
        x.h = x.h.replace(/^(\d+\. Explicá con tus palabras en qué consisten? [^:]+?): .*? y da un ejemplo\.$/, "$1 y da un ejemplo.");
        const m = x.h.match(/^(\d+)\. Resolvé una situación o un ejercicio sobre (.+?) que te indique tu docente, mostrando el procedimiento\.$/);
        if (!m) return;
        const tema = m[2], corto = tema.split(":")[0];
        const P = fis ? (problemasFisica(tema) || []).filter(p => !usados.has(p)) : [];
        if (P.length){ usados.add(P[0]); x.h = `${m[1]}. ${PROB_PREF} ${P[0]}`; x.lineas = Math.max(x.lineas || 4, 7); }
        else x.h = `${m[1]}. Resolvé una situación o un ejercicio sobre ${corto} que te indique tu docente, mostrando el procedimiento.`;
      });
    });
  } catch (e) { registrarError("recup118", e, "aviso"); }
  return M;
}
function modeloMemoria(c){
  const M = modeloMemoriaV117(c);
  try {
    const als = alumnosActivos(c), ap = aprobC(c), stA = estadisticas(c, "anual");
    const cond = als.map(a => condicion(c, a.id).k), cuenta = ks => cond.filter(k => ks.includes(k)).length;
    const bal = [];
    if (stA.conNota) bal.push(`Aprobaron el año ${stA.aprob} de ${stA.conNota} estudiantes con nota final (${Math.round(stA.aprob / stA.conNota * 100)} %), con un promedio de ${fmtN(Math.round(stA.prom * 10) / 10)}.`);
    const dic = cuenta(["dic", "dic-ok"]), feb = cuenta(["feb", "feb-ok"]), prev = cuenta(["previa"]), curso = cuenta(["curso"]);
    if (dic || feb || prev) bal.push(`Van a la instancia de diciembre: ${dic}. A febrero: ${feb}.${prev ? ` Con la materia previa: ${prev}.` : ""}`);
    if (curso) bal.push(`Todavía sin nota final: ${curso}.`);
    if (stA.asis != null) bal.push(`Asistencia media del curso: ${stA.asis} %${stA.asis < 85 ? ", por debajo de lo esperable: conviene revisar el seguimiento de las inasistencias" : ""}.`);
    const filas = (c.periodos || []).map((_, p) => { const st = estadisticas(c, p); return st.conNota || st.asis != null ? [cap(st.nombre), st.prom != null ? fmtN(Math.round(st.prom * 10) / 10) : "—", st.conNota ? `${st.aprob} de ${st.conNota} (${Math.round(st.aprob / st.conNota * 100)} %)` : "—", st.asis != null ? `${st.asis} %` : "—"] : null; }).filter(Boolean);
    const temas = [...new Set((c.temas || []).slice().sort((a, b) => (a.f || "").localeCompare(b.f || "")).map(t => sinPunto(String(t.tema || "").trim())).filter(Boolean))];
    const extra = [];
    if (bal.length) extra.push({h:"Balance del año", body:toList(bal)});
    if (filas.length > 1) extra.push({h:"Rendimiento por período", tableOnly:true, table:{head:["Período", "Promedio", "Aprobados", "Asistencia"], w:[2600, 1800, 2600, 2070], rows:filas}});
    if (temas.length) extra.push({h:"Temas del año", body:toList(temas.slice(0, 40))});
    const i = M.secs.findIndex(s => s.h === "Resultados del curso");
    if (i > -1) M.secs.splice(i, 1, ...extra); else M.secs.splice(1, 0, ...extra);
  } catch (e) { registrarError("memoria118", e, "aviso"); }
  return M;
}
function modeloIntervV118(c, aid){
  const M = modeloIntervV117(c, aid);
  try {
    const doc = c.docente || val("docente") || "";
    M.datos = M.datos.map(d => d[0] === "Docente" ? ["Docente", doc] : d);
    if (M.firmas && M.firmas[0]) M.firmas[0][0] = doc;
  } catch (e) { logSilencioso(e); }
  return M;
}

/* ============================================================
   Versión 119: seguimiento del curso
   - Ficha del estudiante: todo de un estudiante en una sola pantalla. Asistencia (año y período, faltas
     seguidas), notas de cada período con un gráfico de su evolución, situación al cierre, conducta,
     intervenciones con su próxima revisión, una línea de tiempo de las últimas semanas y accesos
     directos (intervención, mensaje, nota a la familia, ficha de trayectoria, recuperación).
     Se abre desde «Esta semana» (elegir estudiante), desde las señales de riesgo y desde las listas.
   - Faltas seguidas: «Esta semana» avisa quién faltó 3 clases o más seguidas (protocolo habitual para
     llamar a la familia) y las señales de riesgo lo cuentan.
   - Registro de intervenciones (Word): columna «Seguimiento» con la fecha para volver a ver o «Hecho».
   ============================================================ */
function faltasSeguidas(c, aid){
  const fs = Object.keys(c.asis || {}).filter(f => (c.asis[f] || {})[aid]).sort();
  let n = 0, desde = "";
  for (let i = fs.length - 1; i >= 0; i--){ if (c.asis[fs[i]][aid] === "A"){ n++; desde = fs[i]; } else break; }
  return {n, desde};
}
function riesgoAlumnosV125(c){
  const R = riesgoAlumnosV118(c);
  try {
    alumnosActivos(c).forEach(a => {
      const s = faltasSeguidas(c, a.id); if (s.n < 3) return;
      const x = R.find(r => r.a.id === a.id), txt = `${s.n} faltas seguidas`;
      if (x){ if (!x.m.includes(txt)) x.m.unshift(txt); }
      else { const r = asisResumen(c, a.id, perVer(c)), pr = promPeriodo(c, a.id, perVer(c)); const m = [txt]; if (r.clases >= 4 && r.faltas > 1 && r.pct >= 15) m.push(`${r.pct} % de faltas`); if (bajoC(c, a.id, perVer(c))) m.push(`promedio ${fmtN(pr)}`); if (m.length >= 2) R.push({a, m}); }
    });
  } catch (e) { logSilencioso(e); }
  return R;
}
/* ---------- Ficha del estudiante ----------
   Versión 266: el año entero en un dibujo (notas, asistencia y registros sobre las mismas fechas) y, debajo, lo que hay para hacer. FIC guarda lo escrito sin anotar, solo en memoria. */
const FIC = {bor:{}};
function ficAnio(c, aid){
  const hoy = hoyIso(), ps = c.periodos || [], ap = aprobC(c), mx = maxC(c), ini0 = ps.length ? ps[0].ini : "";
  const N = (c.evals || []).map(e => ({e, f:e.f || "", v:notaEval(c, aid, e.id), cu:promCursoEval(c, e.id)})).filter(x => x.f && x.v != null).sort((a, b) => a.f.localeCompare(b.f));
  const A = Object.keys(c.asis || {}).filter(f => (c.asis[f] || {})[aid]).sort().map(f => ({f, k:c.asis[f][aid]}));
  const R = [...(c.cond || []).filter(k => k && k.aid === aid && k.f).map(k => ({f:k.f, k:k.tipo === "+" ? "pos" : "neg"})), ...(c.interv || []).filter(x => x && x.aid === aid && x.f).map(x => ({f:x.f, k:"int"}))].filter(x => x.f <= hoy);
  const T = [...N, ...A, ...R].map(x => x.f).sort(); if (T.length < 2) return "";
  const d0 = ini0 && ini0 < T[0] ? ini0 : T[0], finP = (ps[periodoDe(c, hoy < T[T.length - 1] ? T[T.length - 1] : hoy)] || {}).fin || "", d1 = [T[T.length - 1], finP].sort().pop();
  const t0 = +fechaDe(d0), tot = Math.max(1, fechaDe(d1) - t0), X = f => (Math.max(0, Math.min(1, (fechaDe(f) - t0) / tot)) * 100).toFixed(1), Y = v => ((Math.max(1, Math.min(mx, v)) - 1) / (mx - 1) * 100).toFixed(1);
  const M = []; for (let d = fechaDe(d0), i = 0; i < 14 && d <= fechaDe(d1); i++, d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) M.push({x:+X(isoDe(d)), t:MESES[d.getMonth()].slice(0, 3)});
  const mes = M.filter((m, i) => (i === M.length - 1 || M[i + 1].x - m.x > 7) && m.x < 95), cor = ps.slice(1).filter(p => p.ini > d0 && p.ini <= d1).map(p => `<s style="left:${X(p.ini)}%"></s>`).join("");
  const c1 = q => R.filter(x => x.k === q).length, r = asisResumen(c, aid, null), cant = (n, u, v) => `${n} ${n === 1 ? u : v}`;
  let ant = -99; const eti = x => { const p = +X(x.f), si = p - ant > 8; if (si) ant = p; return si ? `<em${x.cu != null && x.cu > x.v ? ' class="fic-ab"' : ""}>${fmtN(x.v)}</em>` : ""; };
  const reg = listaNatural([c1("pos") && cant(c1("pos"), "positivo", "positivos"), c1("neg") && `${c1("neg")} a mejorar`, c1("int") && cant(c1("int"), "intervención", "intervenciones")].filter(Boolean));
  return `<section class="fic-y" aria-labelledby="fic-yt"><h3 id="fic-yt">El año en un dibujo</h3>
    ${N.length ? `<p class="fic-r"><b>Notas</b> ${N.filter(x => x.v >= ap).length} de ${N.length} con ${fmtN(ap)} o más</p><div class="fic-n" role="img" aria-label="${esc(`Notas en orden: ${N.map(x => `${x.e.t || "Evaluación"} ${fmtN(x.v)}`).join(", ")}.`)}" style="--ap:${Y(ap)}%">${cor}<u><span>${fmtN(ap)}</span></u>${N.map(x => `<i class="${x.v < ap ? "no" : ""}" style="left:${X(x.f)}%;bottom:${Y(x.v)}%">${eti(x)}</i>${x.cu != null ? `<b style="left:${X(x.f)}%;bottom:${Y(x.cu)}%"></b>` : ""}`).join("")}</div>` : ""}
    ${A.length ? `<p class="fic-r"><b>Asistencia</b> ${r.A ? `Faltó a ${r.A} de ${cant(r.clases, "clase", "clases")}` : `Vino a ${r.clases === 1 ? "la única clase" : `las ${r.clases} clases`}`}${r.T + r.R ? ` y ${cant(r.T + r.R, "vez llegó tarde o se retiró", "veces llegó tarde o se retiró")}` : ""}</p><div class="fic-a" aria-hidden="true">${cor}${A.map(x => `<i class="${/^[PATR]$/.test(x.k) ? x.k : "P"}" style="left:${X(x.f)}%"></i>`).join("")}</div>` : ""}
    ${R.length ? `<p class="fic-r"><b>Registros</b> ${cap(reg)}</p><div class="fic-c" aria-hidden="true">${cor}${R.map(x => `<i class="${x.k}" style="left:${X(x.f)}%"></i>`).join("")}</div>` : ""}
    <div class="fic-x" aria-hidden="true">${mes.map(m => `<span style="left:${m.x}%">${m.t}</span>`).join("")}</div>
    <p class="fic-ley" aria-hidden="true">${N.length ? `<span class="n">Su nota</span><span class="cu">Promedio del curso</span>` : ""}${A.some(x => x.k === "A") ? `<span class="a">Faltó</span>` : ""}${c1("pos") ? `<span class="pos">Positivo</span>` : ""}${c1("neg") ? `<span class="neg">A mejorar</span>` : ""}${c1("int") ? `<span class="int">Intervención</span>` : ""}</p></section>`;
}
/* Faltas, conducta e intervenciones, de lo último a lo primero. Las faltas seguidas van en un solo renglón. */
function ficHechos(c, aid){
  const L = [], hoy = hoyIso(); let g = null;
  Object.keys(c.asis || {}).filter(f => (c.asis[f] || {})[aid]).sort().forEach(f => { const k = c.asis[f][aid]; if (k === "A"){ if (g){ g.n++; g.f = f; } else L.push(g = {f, de:f, n:1, k:"falta"}); return; } g = null; if (k === "T" || k === "R") L.push({f, k:"tarde", t:k === "T" ? "Llegó tarde" : "Se retiró antes"}); });
  L.forEach(x => { if (x.k === "falta") x.t = x.n === 1 ? "Faltó" : `Faltó a ${x.n} clases seguidas, desde el ${dm(fechaDe(x.de))}`; });
  (c.cond || []).forEach(k => { if (k && k.aid === aid && k.f && k.f <= hoy) L.push({f:k.f, k:k.tipo === "+" ? "pos" : "neg", t:k.t, q:k.tipo === "+" ? "Registro positivo" : "Registro a mejorar", ts:k.ts}); });
  (c.interv || []).forEach(x => { if (x && x.aid === aid && x.f && x.f <= hoy) L.push({f:x.f, k:"int", t:x.que || "Intervención", q:`Intervención${x.con ? ` con ${lcFirst(x.con)}` : ""}${x.acu ? `. Acuerdo: ${x.acu}` : ""}`}); });
  return L.sort((a, b) => b.f.localeCompare(a.f) || (b.ts || 0) - (a.ts || 0));
}
const ficHecho = x => `<li><time datetime="${esc(x.f)}">${esc(dm(fechaDe(x.f)))}</time><div><b>${esc(x.t)}</b>${x.q ? `<span>${esc(x.q)}</span>` : ""}</div></li>`;
/* Período por período, y qué hace falta para aprobar el año */
function ficPeriodos(c, aid, co){
  const ap = aprobC(c), F = (c.periodos || []).map((_, k) => ({k, r:asisResumen(c, aid, k), pr:promPeriodo(c, aid, k), ef:notaEfectiva(c, aid, k)})).filter(x => x.r.clases || x.pr != null || x.ef != null);
  if (!F.length) return "";
  const N = co.anual == null && co.ps.some(x => x != null) ? cerNecesita(c, aid) : null, cu = N && N.m.length ? N.m.length === 1 ? `en el ${nombrePeriodo(c, N.m[0])}` : `en cada uno de los ${N.m.length} períodos que faltan` : "";
  const t = co.anual != null ? `Nota anual ${fmtN(co.anual)}. ${co.t}.` : !cu ? "" : N.n == null ? "Con las notas que ya tiene no llega a aprobar el año: le queda diciembre." : N.n <= 1 ? "Con las notas que ya tiene, aprueba el año." : `Para aprobar el año necesita ${fmtN(N.n)} o más ${cu}.`;
  return `<h3>Período por período</h3><table class="grf-p"><thead><tr><th scope="col">Período</th><th scope="col">Asistencia</th><th scope="col">Nota</th></tr></thead><tbody>${F.map(x => { const v = x.ef ?? x.pr, rec = ((((c.per || {})[aid] || {})["p" + x.k]) || {}).rec; return `<tr><th scope="row">${esc(perCorto(c, x.k))}</th><td>${x.r.clases ? `${100 - x.r.pct} %` : "Sin tomar"}</td><td>${v == null ? "Sin notas" : `${fmtN(v)}${v < ap ? `, por debajo de ${fmtN(ap)}` : notaOk(c, rec) && aNumC(rec) === v ? ", en el recuperatorio" : x.pr != null && x.pr < ap ? ` (promedio ${fmtN(x.pr)})` : ""}`}</td></tr>`; }).join("")}</tbody></table>${t ? `<p class="fic-nec">${esc(t)}</p>` : ""}`;
}
function ficEvals(c, aid){
  const ap = aprobC(c), hoy = hoyIso(), n = alumnosActivos(c).length, L = (c.evals || []).map(e => ({e, v:notaEval(c, aid, e.id), cu:promCursoEval(c, e.id)})).filter(x => x.v != null || (x.cu != null && (!x.e.f || x.e.f <= hoy))).sort((a, b) => (b.e.f || "").localeCompare(a.e.f || ""));
  if (!L.length) return "";
  const it = x => `<li><div><button type="button" class="linkbtn" data-ficev="${esc(x.e.id)}">${esc(x.e.t || "Evaluación")}</button><span>${[x.e.f ? esc(dm(fechaDe(x.e.f))) : "", x.cu != null && n > 1 ? `Promedio del curso: ${fmtN(Math.round(x.cu * 10) / 10)}` : ""].filter(Boolean).join(". ")}</span></div><b class="${x.v == null ? "sin" : x.v < ap ? "no" : ""}">${x.v == null ? "Sin nota" : fmtN(x.v)}</b></li>`;
  const sin = L.filter(x => x.v == null).length;
  return `<h3>Evaluaciones</h3>${sin ? `<p class="hint">${sin === 1 ? "Hay una sin nota" : `Hay ${sin} sin nota`}. Tocá el nombre para cargarla.</p>` : ""}<ul class="fic-e">${L.slice(0, 6).map(it).join("")}</ul>${L.length > 6 ? `<details class="fic-mas"><summary>Ver ${L.length - 6} más</summary><ul class="fic-e">${L.slice(6).map(it).join("")}</ul></details>` : ""}`;
}
function ficAcuerdos(c, aid){
  const hoy = hoyIso(), P = (c.interv || []).filter(x => x && x.aid === aid && x.rev && !x.hecho).sort((x, y) => x.rev.localeCompare(y.rev));
  return P.length ? `<section class="fic-p"><h3>Para retomar</h3><ul>${P.map(x => `<li><div><b>${esc(x.acu || x.que || "")}</b><span>${x.rev < hoy ? `Quedó pendiente desde el ${esc(dm(fechaDe(x.rev)))}` : x.rev === hoy ? "Es para hoy" : `Para el ${esc(agFechaL(x.rev))}`}. Se acordó el ${esc(dm(fechaDe(x.f)))}${x.con ? ` con ${esc(lcFirst(x.con))}` : ""}.</span></div><button type="button" class="btn btn-sm" data-estok="${esc(x.id)}" data-aid="${esc(aid)}">Ya lo retomé</button></li>`).join("")}</ul></section>` : "";
}
function htmlFichaEst(c, aid){
  const a = alumnosActivos(c).find(x => x.id === aid); if (!a) return "<p class='hint'>No encontré a ese estudiante.</p>";
  const p = perVer(c), id = esc(aid), r = asisResumen(c, aid, p), pr = promPeriodo(c, aid, p) ?? notaEfectiva(c, aid, p), co = condicion(c, aid), F = (c.fichas || {})[aid] || {};
  let R = []; try { R = riesgoAlumnos(c); } catch (e) { logSilencioso(e); }
  const S = smnSenales(c, a, R, isoDe(lunesDe(new Date()))), m = S.m.filter(t => !/^Quedaste en retomarlo/.test(t)), fo = fortalezasEst(c, aid), H = ficHechos(c, aid), W = hay => hay ? "btn-primary" : "";
  const est = [r.clases ? `asistencia del ${100 - r.pct} %` : "", pr != null ? `promedio ${fmtN(pr)}` : ""].filter(Boolean).join(" y "), ef = est ? `${cap(est)} en el ${nombrePeriodo(c, p)}.` : `Todavía no hay notas ni asistencia en el ${nombrePeriodo(c, p)}.`;
  const dato = [c.curso, nombreMateria(c.materia), F.ppi === "si" ? "Tiene PPI" : F.ppi === "consultar" ? "PPI a consultar" : ""].filter(Boolean).join(", ");
  const doc = (k, t) => `<li><button type="button" class="linkbtn" data-estacc="${k}" data-aid="${id}">${t}</button></li>`;
  return `<div class="cla fic"><div><p class="cla-res">${esc(m.length ? m.length === 1 ? "Hay un motivo para mirar de cerca." : `Hay ${m.length} motivos para mirar de cerca.` : ef)}</p><p class="fic-s">${esc(`${m.length ? `${ef} ` : ""}${dato}.`)}</p>
    ${m.length ? `<ul class="smn-m">${m.map(t => `<li>${esc(sinPunto(t))}</li>`).join("")}</ul>` : ""}${fo.length ? `<p class="fic-fo"><b>A favor:</b> ${esc(listaNatural(fo))}.</p>` : ""}
    <div class="cur-bar"><button type="button" class="btn btn-sm ${W(m.length)}" data-estacc="wa" data-aid="${id}">Escribir a la familia</button><button type="button" class="btn btn-sm" data-estacc="interv" data-aid="${id}">Registrar una intervención</button></div>
    ${ficAcuerdos(c, aid)}${ficAnio(c, aid)}${ficPeriodos(c, aid, co)}${ficEvals(c, aid)}</div>
    <div class="cla-der"><h3><label for="est-cond-t">Anotar algo de hoy</label></h3><input id="est-cond-t" type="text" maxlength="120" autocomplete="off" placeholder="Ayudó a un compañero" value="${esc(FIC.bor[aid] || "")}"><div class="cur-bar"><button type="button" class="btn btn-sm" data-estcond="+" data-aid="${id}">Positivo</button><button type="button" class="btn btn-sm" data-estcond="-" data-aid="${id}">A mejorar</button></div>
    <h3>Lo que pasó</h3>${H.length ? `<ul class="fic-h">${H.slice(0, 6).map(ficHecho).join("")}</ul>${H.length > 6 ? `<details class="fic-mas"><summary>Ver ${H.length - 6} más</summary><ul class="fic-h">${H.slice(6).map(ficHecho).join("")}</ul></details>` : ""}` : `<p class="hint">Sin faltas, registros de conducta ni intervenciones.</p>`}
    <h3>La familia</h3><p class="fic-fam">${F.aviso || F.tel ? esc([F.aviso, F.tel].filter(Boolean).join(", ")) : "Sin contacto cargado."}${S.ult ? `<br>${esc(S.ult)}.` : ""}</p><ul class="fic-d">${doc("nota", "Nota para la familia")}${doc("informe", "Informe del período")}${doc("ficha", F.aviso || F.tel ? "Cambiar los datos" : "Cargar los datos")}</ul>
    <h3>Documentos en Word</h3><ul class="fic-d">${doc("plan", "Plan de acompañamiento")}<li><button type="button" class="linkbtn" data-trayec="${id}">Ficha de trayectoria</button></li>${/dic|feb|previa/.test(co.k || "") || (c.periodos || []).some((_, k) => bajoC(c, aid, k)) ? doc("recup", "Trabajo de recuperación") : ""}</ul></div></div>`;
}
function prepararFichaEst(){
  if ($("est-dlg")) return;
  const cont = $("micurso") || document.body;
  cont.insertAdjacentHTML("beforeend", `<dialog class="lib est-dlg" id="est-dlg" aria-labelledby="est-dlg-t"><div class="lib-in"><div class="lib-head"><h2 id="est-dlg-t" tabindex="-1" aria-live="polite">Ficha del estudiante</h2><button type="button" class="linkbtn" data-estcerrar>Cerrar</button></div><div class="est-nav"><button type="button" class="btn btn-sm" data-estmov="-1" aria-label="Estudiante anterior">Anterior</button><select id="est-dlg-sel" aria-label="Ir a otro estudiante"></select><button type="button" class="btn btn-sm" data-estmov="1" aria-label="Estudiante siguiente">Siguiente</button></div><div id="est-dlg-body"></div></div></dialog>`);
  $("est-dlg").addEventListener("input", e => { if (e.target.id === "est-cond-t") FIC.bor[$("est-dlg-sel").value] = e.target.value; });
}
function abrirFichaEst(aid){
  const c = cursoSel(); if (!c) return;
  prepararFichaEst();
  const al = alumnosActivos(c); if (!al.length) return;
  if (!al.some(a => a.id === aid)) aid = al[0].id;
  const s = $("est-dlg-sel"); s.innerHTML = al.map(a => `<option value="${esc(a.id)}"${a.id === aid ? " selected" : ""}>${esc(a.n)}</option>`).join("");
  $("est-dlg-t").textContent = al.find(a => a.id === aid).n;
  $("est-dlg-body").innerHTML = htmlFichaEst(c, aid);
  const d = $("est-dlg"); if (!d.open){ try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } const l = d.querySelector(".lib-in"); if (l) l.scrollTop = 0; d.scrollTop = 0; $("est-dlg-t").focus({preventScroll:true}); }
}
function cerrarFichaEst(){ const d = $("est-dlg"); if (d && d.open) d.close(); }
function accionFichaEstV125(acc, aid){
  const c = cursoSel(); if (!c) return;
  if (acc === "recup"){ bajarDoc(modeloRecup(c, [aid]), `recuperacion-${slug((alumnosActivos(c).find(a => a.id === aid) || {}).n || "estudiante")}`, "docx", "Trabajo de recuperación descargado."); return; }
  cerrarFichaEst();
  famAbrir(aid, acc);
}
function init131(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      const f = t.closest("[data-estf]"); if (f){ e.preventDefault(); abrirFichaEst(f.dataset.estf); return; }
      if (t.closest("[data-estver]")){ const s = $("est-sel"); if (s) abrirFichaEst(s.value); return; }
      const w = t.closest("[data-estwa]"); if (w){ accionFichaEst("wa", w.dataset.estwa); return; }
      const a = t.closest("[data-estacc]"); if (a){ accionFichaEst(a.dataset.estacc, a.dataset.aid); return; }
      const m = t.closest("[data-estmov]"); if (m){ const s = $("est-dlg-sel"), n = s.options.length, i = (s.selectedIndex + (+m.dataset.estmov) + n) % n; s.selectedIndex = i; abrirFichaEst(s.value); return; }
      const v = t.closest("[data-ficev]"); if (v){ const c = cursoSel(); cerrarFichaEst(); if (c){ PNT.cid = c.id; setTab("cur", "notas"); pntIr(c, v.dataset.ficev); } return; }
      if (t.closest("[data-estcerrar]")) cerrarFichaEst();
    });
    document.addEventListener("change", e => { if (e.target instanceof Element && e.target.id === "est-dlg-sel") abrirFichaEst(e.target.value); });
  } catch (e) { registrarError("init131", e, "aviso"); }
}
/* Registro de intervenciones: seguimiento */
function modeloInterv(c, aid){
  const M = modeloIntervV118(c, aid);
  try {
    const L = (c.interv || []).filter(x => x.aid === aid).sort((p, q) => (p.f || "").localeCompare(q.f || ""));
    const T = (M.secs[0] || {}).table;
    if (T && T.rows.length === L.length){ T.head = [...T.head, "Seguimiento"]; T.w = [1200, 1500, 2900, 2370, 1100]; T.rows = T.rows.map((r, i) => [...r, L[i].hecho ? "Hecho" : L[i].rev ? `Volver a ver el ${fechaCortaIso(L[i].rev)}` : ""]); }
  } catch (e) { logSilencioso(e); }
  return M;
}

