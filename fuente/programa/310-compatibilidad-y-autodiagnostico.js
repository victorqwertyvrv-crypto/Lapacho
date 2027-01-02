/* ============================================================
   Versión 37.1: fusión con la versión publicada el 23/10
   ============================================================ */
/* Revisión de la coherencia didáctica */
const VERBOS_VAGOS = ["comprender", "comprendan", "comprenda", "conocer", "conozcan", "conozca", "saber", "sepan", "sepa", "entender", "entiendan", "entienda", "aprender", "aprendan", "aprenda", "valorar", "valoren", "valore", "apreciar", "aprecien", "tomar conciencia", "tomen conciencia", "familiarizarse", "se familiaricen", "interiorizarse", "internalizar", "internalicen", "reflexionar sobre", "reflexionen sobre"];
const VACIAS = new Set("que los las estudiantes alumnos alumnas logren puedan para sobre entre desde hasta como cuando donde porque segun mediante traves tambien ademas cada este esta estos estas otros otras partir respecto cotidianos cotidianas situaciones distintos distintas diferentes".split(" "));
function recorte(t){ return lbCorta(t, 80); }
function sinSujeto(o){ return norm(o).replace(/^que\s+(los|las|el|la)?\s*(estudiantes|alumnos|alumnas|alumno|alumna|estudiante|chicos|chicas)?\s*(logren|puedan|sean capaces de)?\s*/, "").trim(); }
function enClase(){ return !state.modo || state.modo === "clase"; }
/* Solo lo del tipo de planificación abierto: los campos de los otros tipos pueden tener texto de antes */
function textoActividades(){
  const m = state.modo;
  return (m === "secuencia" ? clasesSec().map(c => `${c.t}\n${c.a}`) : m === "proyecto" ? [...ETAPAS.map(e => val(e.id)), ...["semanal", "producto", "intermedios", "difusion"].map(val)] : m === "anual" ? cohMomentos().map(x => x.l.join("\n")) : ["inicio", "desarrollo", "cierre", "caso"].map(val)).join("\n");
}
function textoEvaluacion(){ return ["diagnostica", "formativa", "sumativa", "instrumentos", "criterios", "rubrica", "rubrica_est", "cotejo", "escala", "ticket"].map(val).concat(state.modo === "secuencia" ? clasesSec().map(c => c.e) : []).join("\n"); }
function revisarCoherenciaBase(){
  const av = [], A = (n, t, id) => av.push({n, t, id});
  const gen = state.modo === "secuencia" ? itemsLista(val("objgen")) : [], esp = itemsLista(val("objetivos")), todos = [...gen.map(o => ({o, id:"objgen"})), ...esp.map(o => ({o, id:"objetivos"}))];
  const act = norm(textoActividades()), ev = norm(textoEvaluacion());
  if (!todos.length) A("alto", "No hay objetivos cargados. Sin objetivos no se puede revisar si las actividades y la evaluación apuntan a algo.", "objetivos");
  if (!act.trim()) A("alto", state.modo === "secuencia" ? "Faltan las actividades de las clases." : state.modo === "proyecto" ? "Faltan las actividades de cada etapa." : state.modo === "anual" ? "Faltan las unidades del año." : "Faltan las actividades: inicio, desarrollo y cierre.", state.modo === "secuencia" ? "sc1_a" : state.modo === "proyecto" ? "etapa1" : state.modo === "anual" ? "an1_t" : "inicio");
  else if (state.modo === "secuencia"){ const v = clasesSec().filter(c => !c.a.trim()).map(c => c.n); if (v.length) A("alto", v.length === 1 ? `La clase ${v[0]} no tiene actividades.` : `Las clases ${listaNatural(v.map(String))} no tienen actividades.`, `sc${v[0]}_a`); }
  if (!ev.trim()) A("alto", "No hay criterios ni instrumentos de evaluación: no queda claro cómo se va a saber si se lograron los objetivos.", "criterios");
  todos.forEach(({o, id}) => {
    const s = sinSujeto(o), primera = s.split(/[,.;:]/)[0];
    const vago = !dvLee(o) && VERBOS_VAGOS.find(v => new RegExp("(^|\\s)" + norm(v) + "(\\s|$)").test(primera));
    if (vago) A("medio", `«${recorte(o)}» usa «${vago}», que no se puede observar. Reemplazalo por lo que el estudiante hace para demostrarlo: explicar, describir, resolver, dibujar, comparar, argumentar.`, id);
    const n = s.split(/\s+/).length;
    if (n > 42) A("info", `«${recorte(o)}» es largo (${n} palabras). Un objetivo claro tiene un verbo principal y una sola idea.`, id);
  });
  const exO = /(experiment|medir|midan|mida |registren datos|hipotesis|indag|laboratorio|disenen un dispositivo|construyan un dispositivo)/, exA = /(experiment|medi|registr|hipotesis|laboratorio|simulad|simulacion|phet|dispositivo|procedimiento|materiales)/;
  if (todos.some(x => exO.test(norm(x.o)))){
    if (act.trim() && !exA.test(act)) A("alto", "Hay un objetivo experimental (medir, experimentar, formular hipótesis), pero ninguna actividad incluye una experiencia, una medición o un simulador.", "desarrollo");
    if (ev.trim() && !/(procedimiento|registro|datos|hipotesis|informe|experien|medici)/.test(ev)) A("medio", "Hay un objetivo experimental, pero la evaluación no dice cómo se valora esa habilidad: registro de datos, procedimiento, informe.", "criterios");
  }
  if (todos.some(x => /(argument|justifiqu|justificar|fundament)/.test(norm(x.o))) && act.trim() && !COH_ACC[0][1].test(act)) A("medio", "Hay un objetivo de argumentación, pero ninguna actividad pide argumentar, justificar o debatir. Sumá un debate corto o una pregunta que haya que justificar.", "desarrollo");
  if (/(phet|simulador|simulacion)/.test(act) && !/(predic|anticip|que creen|hipotesis|antes de)/.test(act)) A("info", "Se usa un simulador sin una consigna de predicción. Pedir que anticipen el resultado antes de usarlo lo convierte en una actividad de indagación.", "desarrollo");
  const mm = enClase() ? ["inicio", "desarrollo", "cierre"].map(minutosMomento).filter(x => x != null) : [];
  const dur = minutos(val("tiempo"));
  if (dur && mm.length >= 2){ const tot = mm.reduce((a, b) => a + b, 0); if (tot > dur + 5) A("medio", `Los tiempos de las actividades suman ${tot} minutos y la clase dura ${dur}.`, "desarrollo"); }
  if (!["adecuaciones", "apoyo", "general", "avanzada", "dua_rep", "dua_acc", "dua_imp"].some(id => val(id))) A("info", "No hay adecuaciones ni alternativas para la diversidad del grupo. Aunque no haya estudiantes con PPI, conviene prever otra forma de presentar la información o de mostrar lo aprendido.", "adecuaciones");
  return {av};
}

/* ---------- Compatibilidad con la versión del 23/10 ---------- */
/* Copias cifradas de esa versión: {tipo:"respaldo-cifrado", cifrado:{alg, kdf, iter, salt, iv, datos}} sin datos adicionales */
async function descifrarLegado(c, pass){
  if (!c || c.alg !== "AES-GCM-256" || c.kdf !== "PBKDF2-SHA256" || !(c.iter >= 100000 && c.iter <= 10000000)) throw new Error("formato");
  const sal = B64.a(c.salt), iv = B64.a(c.iv);
  if (sal.length < 16 || iv.length !== 12) throw new Error("formato");
  const key = await derivarClaveResp(pass, sal, c.iter);
  return new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM", iv}, key, B64.a(c.datos)));
}
/* Copias automáticas que esa versión guardó en la base «planificador-seguridad»: se suman a las de ahora sin borrar las originales */
function migrarPreviasLegado(){
  if (!window.indexedDB || LPCIF.cerrada || leerPref().previasMigradas) return;
  let nueva = false;
  try {
    const r = indexedDB.open("planificador-seguridad", 1);
    r.onupgradeneeded = () => { nueva = true; try { r.transaction.abort(); } catch (e) { logSilencioso(e); } };
    r.onerror = () => { if (nueva) prefSet("previasMigradas", true); };
    r.onsuccess = () => {
      const db = r.result;
      try {
        if (!db.objectStoreNames.contains("previas")){ db.close(); prefSet("previasMigradas", true); return; }
        const q = db.transaction("previas").objectStore("previas").getAll();
        q.onsuccess = async () => {
          try {
            for (const p of (q.result || []).map(LPCIF.abrirFila)){
              if (!p || !p.o || !p.o.datos) continue;
              const fecha = new Date(p.id).toISOString();
              if (!(await idbGet("previas", fecha))) await idbPut("previas", fecha, {fecha, datos:p.o.datos, origen:"versión del 23/10"});
            }
            prefSet("previasMigradas", true);
          } catch (e) { registrarError("migrarPrevias", e, "aviso"); }
          db.close();
        };
        q.onerror = () => { registrarError("migrarPrevias", q.error, "aviso"); db.close(); };
      } catch (e) { registrarError("migrarPrevias", e, "aviso"); db.close(); }
    };
  } catch (e) { registrarError("migrarPrevias", e, "aviso"); }
}
/* Registro de errores escrito por esa versión ({f, m, s, v}) */
function errNormalizar(L){
  return L.map(x => x && !x.msg && x.m ? {k:`anterior|${x.m}`, f:x.f || new Date().toISOString(), mod:String(x.s || "versión anterior").slice(0, 60), nivel:"error", msg:errLimpiarTexto(x.m), stack:"", n:1} : x).filter(x => x && x.f && x.msg);
}

/* ---------- Autodiagnóstico (no modifica los datos) ---------- */
async function autodiagnostico(){
  const out = [], ok = (b, t, d) => out.push({b, t, d});
  try { localStorage.setItem("planificador-prueba", "1"); ok(localStorage.getItem("planificador-prueba") === "1", "Guardado en el navegador", "Lapacho puede guardar y leer datos."); localStorage.removeItem("planificador-prueba"); }
  catch (e) { ok(false, "Guardado en el navegador", "El navegador no deja guardar: puede estar lleno o en modo privado."); }
  const malos = [];
  Object.entries(datosLocales()).forEach(([k, v]) => { if (k !== NOV_KEY) try { JSON.parse(v); } catch (e) { malos.push(k.replace("planificador-", "")); } });
  ok(!malos.length, "Integridad de los datos", malos.length ? `Hay datos dañados en: ${malos.join(", ")}. Recuperá una copia de seguridad.` : "Todos los registros se leen sin errores.");
  { const m = esqMarca(), f = esqAca(); ok(f === ESQ.n, "Formato de los datos", f === ESQ.n ? `Formato ${f}, el de esta versión${m && m.app ? ` (${numVersion(m.app)})` : ""}.` : "Los datos están guardados de otra forma que la de esta versión: no se guardan cambios."); }
  try { await fotosTodas(); ok(true, "Base de fotos", "Las fotos se pueden leer."); } catch (e) { ok(false, "Base de fotos", "No se pudo abrir la base de fotos de este navegador."); }
  try { const e = await idbGet("espejo", "ultimo"); ok(true, "Copia interna", e && e.fecha ? `Última copia interna: ${new Date(e.fecha).toLocaleString("es-AR", {dateStyle:"short", timeStyle:"short"})}.` : "Todavía no hay copia interna: se guarda sola al minuto de usar Lapacho."); }
  catch (e) { ok(false, "Copia interna", "El navegador no permite la copia interna (IndexedDB)."); }
  try {
    const muestra = JSON.stringify({prueba:"áéíóú ñ 25 °C · σ = F/A"}), pass = "prueba-lapacho";
    const sal = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await derivarClaveResp(pass, sal, 100000);
    const ct = new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM", iv, additionalData:RESP_AAD}, key, new TextEncoder().encode(muestra)));
    const o = {kdf:{nombre:"PBKDF2", hash:"SHA-256", iteraciones:100000, sal:B64.de(sal)}, cifra:{nombre:"AES-GCM", bits:256, iv:B64.de(iv)}, datos_cifrados:B64.de(ct)};
    let rechaza = false; try { await descifrarRespaldo(o, "otra-clave"); } catch (e) { rechaza = true; }
    ok((await descifrarRespaldo(o, pass)) === muestra && rechaza, "Copias protegidas", "El cifrado funciona y una contraseña equivocada se rechaza.");
  } catch (e) { ok(false, "Copias protegidas", "Este navegador no permite cifrar copias (abrí Lapacho desde https o desde el archivo descargado)."); }
  try {
    const c = await armarContenidoRespaldo(false), txt = JSON.stringify(c), v = validarContenidoResp(JSON.parse(txt));
    ok(v.ok, "Copia de seguridad", v.ok ? `Una copia de ahora tendría ${tamLegible(txt.length)} de datos.` : v.motivo);
  } catch (e) { ok(false, "Copia de seguridad", "No se pudo armar una copia de prueba."); }
  const pdfIn = !!(window.jspdf || window.jsPDF || document.getElementById("jspdf-lib"));
  ok(pdfIn || navigator.onLine, "Descarga en PDF", pdfIn ? "La librería de PDF está disponible." : navigator.onLine ? "Se descarga al pedir el primer PDF." : "Sin internet y sin la librería de PDF: usá Word o «Imprimir».");
  ok(true, "Conexión", navigator.onLine ? (esAppInstalada() ? "Hay conexión. La aplicación instalada también funciona sin internet." : "Hay conexión. Para usar Lapacho sin internet, descargalo desde «Ajustes › Usar sin internet».") : "Sin conexión: funcionan la planificación, Mi curso, Word y las copias.");
  const L = $("dg-auto"), M = $("dg-est"), mal = out.filter(x => !x.b), li = x => `<li class="${x.b ? "dg-ok" : "dg-mal"}"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></li>`;
  if (L) L.innerHTML = out.filter(x => x.b).map(li).join("");
  if (M) M.innerHTML = mal.length ? `<b>${mal.length === 1 ? "Hay una cosa para revisar" : `Hay ${mal.length} cosas para revisar`}</b><ul class="en-l">${mal.map(li).join("")}</ul>` : `<b>${errLeer().some(x => x.nivel === "error") ? "El guardado y las copias funcionan" : "Todo anda bien"}</b>`;
  const S = $("dg-que"); if (S){ S.hidden = false; S.querySelector("summary").textContent = `Qué funciona (${out.length - mal.length})`; }
  if (out.some(x => !x.b)) registrarError("autodiagnóstico", "Fallas: " + out.filter(x => !x.b).map(x => x.t).join(", "), "aviso");
  return out;
}
async function renderDiag(){
  await renderDiagBase();
  const P = $("diag-panel"); if (!P || $("dg-auto")) return;
  P.insertAdjacentHTML("afterbegin", `<section class="dg-rev"><div class="dg-est" id="dg-est" role="status">Revisando…</div>
    <details class="en-alta" id="dg-que" hidden><summary>Qué funciona</summary><ul class="en-l dg-l" id="dg-auto"></ul></details>
    <button type="button" class="btn btn-sm" data-dg="auto">Revisar de nuevo</button></section>`);
  autodiagnostico().catch(e => { logSilencioso(e); const M = $("dg-est"); if (M) M.textContent = "No se pudo completar la revisión."; });
}

function init371(){
  try { const p = $("aj-gris"); if (p){ p.checked = !!leerPref().impGris; p.addEventListener("change", e => prefSet("impGris", e.target.checked)); } } catch (e) { registrarError("init371.gris", e); }
  try { const b = $("btn-coher"); if (b) b.addEventListener("click", abrirCoherencia); } catch (e) { registrarError("init371.coher", e); }
  try { $("diag").addEventListener("click", e => { const b = e.target.closest('[data-dg="auto"]'); if (!b) return; b.disabled = true; autodiagnostico().finally(() => { b.disabled = false; }); }); } catch (e) { registrarError("init371.diag", e); }
  window.addEventListener("pagehide", () => { try { if (saveTimer){ clearTimeout(saveTimer); save(); } } catch (e) { logSilencioso(e); } });
  setTimeout(migrarPreviasLegado, 2500);
}

/* ============================================================
   Versión 38: pendientes de la hoja de ruta que no dependen del
   usuario (24/10/2026)
   ============================================================ */

/* ---------- Rótulo del docente según el contexto ---------- */
/* Con docente co-formador se trata de una residencia: «Docente practicante». Si no, «Docente». */
function rotuloDocente(){ return val("coformador") ? "Docente practicante" : "Docente"; }

/* ---------- Saberes: géneros y temas habituales que el diseño nombra de forma general ---------- */
const SABER_ALIAS = [
  [/\b(cuento|cuentos|policial|policiales|fantastic|ciencia ficcion|leyenda|leyendas|mito|mitos|fabula|fabulas|novela|novelas|relato|relatos|microrrelato|terror|realista|maravillos)/, "narrativa literatura relato textos literarios lectura"],
  [/\b(poesia|poema|poemas|verso|versos|soneto|copla|coplas|rima|haiku)/, "poesia literatura textos literarios lectura"],
  [/\b(teatro|teatral|dramatic|obra de teatro|dialogo teatral)/, "teatro literatura textos literarios"],
  [/\b(noticia|noticias|cronica|cronicas|entrevista|periodis)/, "periodisticos textos lectura"],
  [/\b(argument|opinion|debate|tesis|editorial|resena)/, "argumentativos argumentacion discursos"],
  [/\b(informe|monografia|exposit|explicativ|divulgacion|enciclopedi)/, "expositivos textos"],
  [/\b(carta|cartas|nota formal|solicitud|curriculum)/, "produccion escrita"],
  [/\b(ortografia|tilde|tildes|acentuacion|puntuacion|coma|comas)/, "ortografia gramatica"],
  [/\b(sustantivo|adjetivo|verbo|verbos|adverbio|pronombre|morfolog|clases de palabras)/, "morfologia gramatica"],
  [/\b(oracion|sujeto|predicado|sintaxis|subordinad|coordinad)/, "sintaxis oracion gramatica"],
  [/\b(exposicion oral|oralidad|debate oral|entrevista oral)/, "oral oralidad"],
  [/\b(cohesion|conectores|referencia|sinonimo)/, "cohesion coherencia"]
];
function aliasSaberes(tema){
  const t = norm(tema || ""), extra = [];
  SABER_ALIAS.forEach(([re, w]) => { if (re.test(t)) extra.push(w); });
  return extra.join(" ");
}
function autoSaberesV131(lista, tema){
  const r = autoSaberesBase(lista, tema);
  if (r.length) return r;
  const ex = aliasSaberes(tema);
  return ex ? autoSaberesBase(lista, `${tema} ${ex}`) : r;
}

/* ---------- Situaciones para anticipar y experiencias: Química y Biología ---------- */
ANTICIPA.push(
  {k:"mezcla mezclas separacion metodos filtracion decantacion tamizado", q:"Si se nos cae sal en la arena del patio, ¿cómo podríamos recuperar la sal?", exp:"se mezcla arena con sal, se agrega agua, se filtra con un filtro de café y se deja evaporar el líquido en un plato al sol"},
  {k:"solucion soluciones disolucion soluto solvente concentracion solubilidad", q:"¿Por qué el azúcar se disuelve más rápido en el té caliente que en el jugo frío?", exp:"se pone la misma cantidad de azúcar en vasos con agua fría, tibia y caliente, sin revolver, y se cronometra cuánto tarda en disolverse"},
  {k:"reaccion reacciones cambio cambios quimico quimicos fisico", q:"Cuando se quema un papel y cuando se rompe, ¿en cuál de los dos casos aparece una sustancia nueva? ¿Cómo lo sabemos?", exp:"se mezcla bicarbonato de sodio con vinagre en una botella con un globo en el pico y se observa qué pasa con el globo"},
  {k:"acido acidos base bases ph neutralizacion indicador indicadores", q:"¿Por qué el limón y el vinagre tienen gusto agrio y el jabón no? ¿Tendrán algo en común?", exp:"se prepara un indicador con el agua de hervir hojas de repollo colorado y se agregan unas gotas a vasos con limón, vinagre, agua, bicarbonato y agua jabonosa para comparar los colores"},
  {k:"conservacion masa lavoisier estequiometria ecuacion ecuaciones quimicas", q:"Si una vela se consume, ¿la materia de la vela desaparece o va a parar a otro lado?", exp:"se pesa una bolsa con cierre que tiene vinagre y un sobrecito de bicarbonato, se mezclan sin abrirla y se vuelve a pesar"},
  {k:"atomo atomos modelo modelos atomico atomicos estructura particula particulas", q:"Si pudiéramos cortar un pedazo de papel de aluminio por la mitad una y otra vez, ¿llegaríamos a algo que ya no se pueda cortar?", exp:"se pone una gota de colorante en un vaso con agua fría y otra en uno con agua caliente, sin revolver, y se compara cómo se reparte el color"},
  {k:"tabla periodica elemento elementos metal metales propiedades periodicas", q:"¿Por qué las ollas se hacen de metal y los mangos, de plástico o de madera?", exp:"con una pila, una lamparita y cables se prueba si conducen la electricidad un clavo, la mina de un lápiz, una goma, papel de aluminio y un trozo de plástico"},
  {k:"union uniones enlace enlaces ionico covalente intermoleculares polaridad", q:"¿Por qué la sal se disuelve en el agua y el aceite no?", exp:"se intenta disolver sal, azúcar y aceite en agua y después se prueba con un circuito sencillo cuál de las mezclas conduce la electricidad"},
  {k:"estados agregacion materia gas gases liquido solido cinetico", q:"¿Por qué el olor de un perfume llega a todo el aula aunque nadie lo mueva?", exp:"se pone un globo en el pico de una botella vacía y se sumerge la botella primero en agua caliente y después en agua fría"},
  {k:"velocidad reaccion catalizador catalizadores cinetica quimica factores", q:"¿Por qué la comida dura más en la heladera?", exp:"se ponen pastillas efervescentes enteras y molidas en agua fría y en agua caliente y se cronometra cuánto tarda cada una en disolverse"},
  {k:"oxidacion reduccion redox corrosion electroquimica pila pilas", q:"¿Por qué la manzana cortada se pone marrón y los clavos que quedan afuera se oxidan?", exp:"se dejan clavos en tres frascos (seco, con agua y con agua salada) durante una semana y se comparan; en paralelo se observa una manzana cortada con y sin jugo de limón"},
  {k:"combustion combustible combustibles hidrocarburo hidrocarburos organica carbono", q:"Si tapamos una vela encendida con un vaso, ¿por qué se apaga al rato?", exp:"se tapan velas iguales con frascos de distinto tamaño y se cronometra cuánto tarda en apagarse cada una"},
  {k:"agua sustancia pura sustancias contaminacion ambiental", q:"El agua que sale de la canilla, ¿es una sustancia pura?", exp:"se dejan evaporar en platos oscuros unas cucharadas de agua de la canilla, agua de lluvia y agua con sal, y se comparan los restos"},
  {k:"celula celulas celular microscopio tejido tejidos", q:"Una capa de cebolla, ¿es una sola cosa o está formada por muchas partes?", exp:"se observa al microscopio, o con una lupa potente, la piel fina de una cebolla teñida con unas gotas de yodo"},
  {k:"fotosintesis planta plantas clorofila nutricion autotrofa vegetal", q:"Una planta crece y gana masa. ¿De dónde saca el material para crecer: de la tierra, del agua o del aire?", exp:"se ponen hojas de una planta acuática en agua con un poco de bicarbonato bajo una lámpara y se cuentan las burbujas con más y con menos luz"},
  {k:"respiracion celular levadura levaduras fermentacion metabolismo energia", q:"¿Por qué la masa del pan se infla si se deja tapada en un lugar tibio?", exp:"se mezclan levadura, azúcar y agua tibia en una botella con un globo en el pico y se compara con otra botella igual sin azúcar"},
  {k:"germinacion semilla semillas crecimiento reproduccion vegetal", q:"¿Qué necesita una semilla para germinar: luz, agua, tierra?", exp:"se ponen porotos sobre algodón en cuatro frascos (con agua y luz, con agua y a oscuras, sin agua y en la heladera) y se registra durante una semana qué pasa en cada uno"},
  {k:"digestion digestivo enzima enzimas alimento alimentos almidon nutricion", q:"¿Por qué el pan, si se mastica un buen rato, empieza a tener gusto dulce?", exp:"se pone una gota de yodo sobre una papa cortada y sobre un pedazo de pan para reconocer el almidón, y se discute qué le pasa al almidón en la boca"},
  {k:"respiratorio pulmon pulmones respiracion humana diafragma", q:"¿Por qué después de correr respiramos más rápido?", exp:"se arma un modelo de pulmones con una botella cortada, dos globos y un globo estirado como diafragma; después se cuentan las respiraciones por minuto en reposo y después de saltar"},
  {k:"circulatorio circulacion corazon sangre pulso", q:"¿Por qué el corazón late más rápido cuando hacemos ejercicio?", exp:"se toma el pulso en la muñeca en reposo, después de caminar y después de saltar un minuto, y se registran los datos en una tabla"},
  {k:"ecosistema ecosistemas cadena cadenas red redes trofica troficas ecologia poblaciones comunidades", q:"Si en el monte desaparecieran los zorros, ¿qué les pasaría a las liebres? ¿Y a las plantas?", exp:"se arma una red trófica del monte tucumano con tarjetas e hilos: cada estudiante es un ser vivo y se observa qué hilos se aflojan cuando uno se retira"},
  {k:"biodiversidad clasificacion seres vivos reino reinos", q:"¿Cómo ordenarían en grupos los seres vivos que hay en el patio de la escuela?", exp:"se recorre el patio con una lupa, se registran los seres vivos que se encuentran y se acuerda un criterio para clasificarlos"},
  {k:"herencia genetica adn gen genes mendel mendeliana cromosomas", q:"¿Por qué los hijos se parecen a los padres pero no son iguales?", exp:"se extrae ADN de una frutilla aplastándola con agua, sal y detergente, filtrando y agregando alcohol frío por el costado del vaso"},
  {k:"evolucion seleccion natural adaptacion adaptaciones darwin", q:"¿Por qué algunos insectos ya no mueren con el insecticida que antes los mataba?", exp:"se simula la selección natural: se reparten papelitos de colores sobre una tela estampada, un compañero junta en 15 segundos los que ve y se cuentan los que quedan de cada color durante varias rondas"},
  {k:"microorganismo microorganismos bacteria bacterias hongo hongos moho", q:"¿Por qué el pan se llena de moho si se guarda en una bolsa cerrada?", exp:"se dejan rodajas de pan en bolsas cerradas en distintas condiciones (seca, húmeda y en la heladera) y se registra durante una semana dónde aparece moho, sin abrir las bolsas"},
  {k:"nervioso sentidos reflejo reflejos neurona neuronas", q:"¿Por qué sacamos la mano de algo caliente antes de pensarlo?", exp:"se mide el tiempo de reacción atrapando una regla que suelta un compañero, con aviso y sin aviso previo"},
  {k:"inmunologico inmunidad defensas vacuna vacunas salud enfermedades contagio", q:"¿Por qué una vacuna nos protege de una enfermedad que nunca tuvimos?", exp:"se simula un contagio con vasos de agua: uno tiene bicarbonato escondido, cada estudiante mezcla su líquido con el de otros tres y al final unas gotas de indicador de repollo colorado muestran cuántos se contagiaron; se repite con algunos vasos vacunados que no intercambian"}
);

/* ---------- Problemas de entrada de Matemática ---------- */
MAT_PROB.push(
  {k:"funcion cuadratica cuadraticas parabola segundo grado", q:"Con 40 metros de alambre queremos cercar una huerta rectangular contra la pared de la escuela (la pared no necesita alambre). ¿Qué medidas conviene darle para que tenga la mayor superficie posible?"},
  {k:"polinomio polinomios expresiones algebraicas", q:"Una caja sin tapa se arma con una cartulina de 30 cm por 20 cm cortando un cuadrado igual en cada esquina. ¿Cómo depende el volumen de la caja del lado del cuadrado que se corta?"},
  {k:"funcion logaritmo logaritmos exponencial crecimiento", q:"Una publicación del grupo del curso se comparte y cada día la ve el triple de personas que el día anterior. Si el lunes la vieron 5, ¿qué día la verán más de 10.000 personas?"},
  {k:"combinatoria combinaciones permutaciones conteo", q:"El centro de estudiantes tiene 6 candidatos y hay que elegir presidente, secretario y tesorero. ¿De cuántas maneras distintas se puede formar la comisión?"},
  {k:"sucesion sucesiones patron regularidad", q:"Con fósforos se arman cuadrados en fila: con 1 cuadrado se usan 4 fósforos, con 2 cuadrados, 7. ¿Cuántos fósforos hacen falta para 50 cuadrados? ¿Y para cualquier cantidad?"},
  {k:"interes simple compuesto financiera prestamo cuotas", q:"Un comercio ofrece una heladera a $900.000 de contado o en 12 cuotas de $90.000. ¿Cuánto más se paga en cuotas? ¿Qué porcentaje es eso del precio de contado?"},
  {k:"volumen capacidad cuerpos prisma cilindro", q:"El tanque de agua de la escuela tiene forma de prisma: 2 m de largo, 1 m de ancho y 1 m de alto. Si un curso usa 40 litros por día, ¿para cuántos días alcanza el tanque lleno? (1 m³ = 1.000 litros)"},
  {k:"angulo angulos rectas paralelas", q:"Las calles de un barrio se cruzan formando ángulos. Si una esquina mide 65°, ¿cuánto miden las otras tres esquinas del mismo cruce? ¿Cómo lo saben sin medir?"},
  {k:"semejanza thales sombra escala", q:"A las 16 h, una varilla de 2 m da una sombra de 3 m y el lapacho del patio, una de 12 m. ¿Qué altura tiene el lapacho?"},
  {k:"divisibilidad multiplo multiplos divisor divisores mcm mcd primos", q:"Un colectivo pasa por la plaza cada 12 minutos y otro cada 18. Si a las 7:00 pasaron juntos, ¿a qué hora vuelven a coincidir?"},
  {k:"notacion cientifica", q:"La distancia de la Tierra al Sol es de unos 150 millones de kilómetros. ¿Cuántos segundos tarda la luz del Sol en llegar, si recorre unos 300.000 km por segundo?"},
  {k:"inecuacion inecuaciones desigualdad", q:"Un remís cobra $1.800 la bajada de bandera y $600 por kilómetro. Si tenemos $9.000, ¿hasta cuántos kilómetros podemos viajar?"}
);

/* ---------- Lengua: fragmentos escritos para la clase, para anticipar ---------- */
const LEN_ANT = [
  {k:"policial policiales detective enigma misterio", f:"Cuando el comisario entró a la biblioteca, la ventana estaba cerrada por dentro, la lámpara seguía encendida y sobre el escritorio había una taza de café todavía tibia.", q:"¿Qué tipo de historia empieza así? ¿Qué pistas da el texto y qué creen que pasó?"},
  {k:"fantastico fantastica fantasticos fantasticas", f:"Desde el martes, el reloj de la cocina de mi abuela marca la hora de mañana. Hoy, a las siete, dio las siete del miércoles, y en la radio ya hablaban del partido que todavía no se jugó.", q:"¿Qué tiene de raro este comienzo? ¿Podría pasar en la realidad? ¿Cómo creen que sigue?"},
  {k:"ciencia ficcion futuro", f:"El último colectivo de la noche ya no tenía chofer: se detenía solo en cada parada y una voz amable pedía a los pasajeros que apoyaran la palma de la mano en la puerta.", q:"¿En qué época podría ocurrir? ¿Qué elementos de la ciencia o la tecnología aparecen?"},
  {k:"leyenda leyendas mito mitos tradicion oral", f:"Dicen los viejos del lugar que en las noches sin luna, cerca del río, se oye un silbido largo, y que quien lo sigue no vuelve a encontrar el camino a su casa.", q:"¿Quién cuenta esta historia? ¿Por qué se transmite de generación en generación? ¿Conocen relatos parecidos de la zona?"},
  {k:"fabula fabulas moraleja", f:"Un zorro que había comido de más se burlaba de una hormiga que cargaba granos bajo el sol. Llegaron las lluvias de marzo y…", q:"¿Cómo creen que termina? ¿Qué enseñanza va a dejar?"},
  {k:"poesia poema poemas verso versos rima recursos poeticos", f:"En la siesta de enero / el cañaveral no duerme: / cruje, respira, espera / el agua que no viene.", q:"¿Qué imágenes aparecen? ¿Qué sensación transmite? ¿Por qué está escrito en versos?"},
  {k:"teatro teatral dramatico obra dialogo acotaciones", f:"MADRE. —¿Otra vez llegás a esta hora? / HIJO. —(Deja la mochila en una silla). El colectivo no pasó. / MADRE. —El colectivo. Siempre el colectivo.", q:"¿En qué se diferencia de un cuento? ¿Para qué sirven las palabras entre paréntesis?"},
  {k:"noticia noticias cronica periodistico periodisticos periodismo", f:"Vecinos del barrio norte reclamaron ayer por la falta de agua, que ya lleva tres días. La empresa prestadora informó que…", q:"¿Qué preguntas responde el comienzo de una noticia? ¿Qué información falta todavía?"},
  {k:"argumentativo argumentativos argumentacion opinion tesis argumentos debate", f:"Prohibir el celular en el aula no resuelve el problema: lo esconde. Lo que hace falta es aprender a usarlo para estudiar.", q:"¿Qué piensa quien escribió esto? ¿Qué razones da? ¿Están de acuerdo? ¿Por qué?"},
  {k:"expositivo expositivos explicativo informe divulgacion", f:"La caña de azúcar se cosecha en Tucumán entre mayo y octubre. Después del corte tiene que llegar al ingenio en pocas horas, porque…", q:"¿Para qué se escribe un texto así? ¿Cómo sigue la explicación?"},
  {k:"carta cartas nota formal solicitud", f:"Señora Directora: / Me dirijo a usted a fin de solicitarle…", q:"¿A quién se le escribe así y a quién no? ¿Qué cambiaría si le escribiéramos a un amigo?"},
  {k:"novela novelas capitulo narrador", f:"Aquel invierno, mi familia decidió mudarse a la casa del tío Ernesto, que llevaba diez años cerrada. La primera noche descubrí que alguien había seguido viviendo allí.", q:"¿Quién narra? ¿Qué podría pasar en los capítulos siguientes?"},
  {k:"descripcion descriptivo descriptivos", f:"El patio de la escuela es largo y angosto, con un lapacho en el centro que en septiembre se vuelve rosado y deja el piso cubierto de flores.", q:"¿Qué recursos usa para que podamos imaginar el lugar? ¿Cómo describirían el patio de su escuela?"},
  {k:"gramatica sustantivo sustantivos adjetivo adjetivos verbo verbos oracion sintaxis morfologia", f:"El viejo colectivo amarillo frenó de golpe frente a la escuela.", q:"¿Qué palabras nos dicen quién hace la acción, qué hace y cómo es? ¿Qué pasa si cambiamos el orden?"},
  {k:"ortografia tilde tildes acentuacion puntuacion coma comas", f:"Mañana vamos a comer, abuela. / Mañana vamos a comer abuela.", q:"¿Qué cambia entre las dos oraciones? ¿Para qué sirve la coma?"},
  {gen:true, k:"cuento cuentos relato relatos narrativa narracion", f:"Esa mañana, Lucía encontró en el buzón una carta sin remitente. Adentro había una sola frase: “No vuelvas por el camino del río”.", q:"¿Qué tipo de texto creen que es? ¿Quién pudo haber escrito la carta? ¿Cómo sigue la historia?"}
];
function lenAntDe(terms){
  /* primero el tema; los saberes solo desempatan o sirven si el tema no coincide con nada */
  const tema = terms.slice(0, 1), resto = terms.slice(1);
  const a = LEN_ANT.map(x => ({x, s:puntajePalabras(tema, x.k) * (x.gen ? 5 : 10) + puntajePalabras(resto, x.k)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s)[0];
  return a ? a.x : null;
}

/* ---------- Planificación de clase: Química, Biología y Lengua ---------- */
function mejorarClase(o, ctx){
  o = mejorarClaseBase(o, ctx);
  try {
    if (!o || state.modo !== "clase") return o;
    const C = ctxClase(ctx, itemsLista(o.contenidos || ""));
    if (!C) return o;
    const punto = x => /»$/.test(x) ? x : lbPunto(x);
    if (C.area === "cn" && ctx.materia !== "fisica" && C.antic && C.antic.exp){
      const des = itemsLista(o.desarrollo || "");
      if (!des.some(d => /^Experiencia:/i.test(d))){
        des[0] = `Experiencia: ${C.antic.exp}. Antes de hacerla, cada grupo anota qué espera que pase; después lo compara con lo observado`;
        o.desarrollo = toList(des.map(contraer).map(punto));
      }
    }
    if (C.area === "lengua"){
      const F = lenAntDe([ctx.tema || "", ...C.terms]);
      if (F){
        const ini = itemsLista(o.inicio || "");
        ini[0] = `Se lee en voz alta este fragmento, escrito para la clase: ${lbComillas(F.f)} Se pregunta: ${F.q}`;
        if (ini.length > 1) ini[1] = "Las respuestas se anotan en el pizarrón como anticipaciones, para retomarlas después de leer el texto completo";
        o.inicio = toList(ini.map(contraer).map(punto));
      }
    }
    /* Que cada contenido tenga una actividad y que los objetivos de argumentación tengan su momento */
    if (["mat", "cs", "lengua"].includes(C.area)){
      const des = itemsLista(o.desarrollo || ""), actTxt = norm([o.inicio, des.join("\n"), o.cierre].join("\n"));
      const conts = itemsLista(o.contenidos || "").filter(x => !esProced(x));
      const falta = conts.filter(c => { const k = palabrasClave(c); return k.length && !k.some(x => actTxt.includes(x)); });
      const objs = norm([o.objgen || val("objgen"), o.objetivos || val("objetivos")].join(" "));
      const add = [];
      if (falta.length){
        /* sin repetir un contenido que ya está dentro de otro («los números naturales» dentro de «los números naturales, los enteros…») */
        const F3 = falta.slice(0, 3).map(x => lcFirst(sinPunto(x))), nF = F3.map(norm);
        const T2 = taLista(F3.filter((x, i) => !nF.some((y, j) => j !== i && (y === nF[i] ? j < i : y.includes(nF[i])))));
        if (C.area === "lengua") add.push(`Leen el texto completo y analizan ${T2}: quién narra o quién habla, qué recursos usa y cómo se organiza`);
        else if (C.area === "mat") add.push(`Se sistematiza en el pizarrón lo trabajado sobre ${T2}, a partir de las estrategias de los grupos, con el vocabulario y la notación correspondientes`);
        else add.push(`Se sistematiza en un cuadro lo trabajado sobre ${T2}, con las causas, los actores y las consecuencias que surgen de las fuentes`);
      }
      if (/(argument|justifiqu|justificar|fundament)/.test(objs) && !/(argument|justific|fundament|debate|defiend)/.test(actTxt)) add.push(C.area === "mat" ? "En la puesta en común, cada grupo justifica su procedimiento y lo compara con el de otro grupo" : "Debaten en pequeños grupos y argumentan su postura con información del texto o de las fuentes");
      if (add.length){ des.splice(Math.max(1, des.length - 1), 0, ...add); o.desarrollo = toList(des.map(contraer).map(punto)); }
    }
  } catch (e) { registrarError("mejorarClase", e, "aviso"); }
  return o;
}
function mejorarExtra(o, ctx, t, items, crit){
  o = mejorarExtraBase(o, ctx, t, items, crit);
  try {
    if (!o || !o.ficha || LB_AREA(ctx.materia) !== "lengua") return o;
    const F = lenAntDe([ctx.tema || "", ...(items || [])]);
    if (!F) return o;
    const L = o.ficha.split("\n");
    L[0] = `Leé este fragmento: ${lbComillas(F.f)} ${F.q}`;
    o.ficha = L.join("\n");
  } catch (e) { registrarError("mejorarExtra", e, "aviso"); }
  return o;
}

/* ---------- Libretos en PDF: páginas a dos columnas ---------- */
/* Busca un corte vertical entre el 35 % y el 65 % del ancho que casi ningún texto cruce y que tenga
   renglones a los dos lados a la misma altura. Si lo encuentra, lee primero la columna izquierda y
   después la derecha; los títulos que ocupan todo el ancho quedan en su lugar. */
function lbCorteColumnas(its, ancho){
  const T = its.filter(i => i.s.trim() && i.w > 0);
  if (!ancho || T.length < 12) return null;
  let mejor = null, min = Infinity;
  for (let c = ancho * 0.35; c <= ancho * 0.65; c += ancho / 120){
    const n = T.filter(i => i.x < c - 2 && i.x + i.w > c + 2).length;
    if (n < min){ min = n; mejor = c; }
  }
  /* renglones con texto a los dos lados del corte, a la misma altura */
  const filas = {};
  T.forEach(i => { const k = Math.round(i.y / 3), f = filas[k] = filas[k] || {iz:[], de:[], cruza:false};
    if (i.x < mejor - 2 && i.x + i.w > mejor + 2) f.cruza = true; else (i.x + i.w / 2 < mejor ? f.iz : f.de).push(i.s.trim()); });
  const F = Object.values(filas), dos = F.filter(f => !f.cruza && f.iz.length && f.de.length), cruzan = F.filter(f => f.cruza).length;
  if (dos.length < 6 || cruzan >= dos.length) return null;
  /* las tablas tienen celdas cortas; las columnas de texto, renglones largos */
  const prom = k => dos.reduce((a, f) => a + f[k].join(" ").length, 0) / dos.length;
  return prom("iz") >= 18 && prom("de") >= 18 ? mejor : null;
}
function lbFilasPagina(tc, ancho){
  const its = [];
  tc.items.forEach(it => {
    if (!it.str) return;
    const y = it.transform[5], x = it.transform[4], h = Math.abs(it.transform[3]) || it.height || 0;
    its.push({x, y, s:it.str, h, w:it.width || 0, b:/bold|black|heavy|semibold/i.test(it.fontName || "") || /bold|black|heavy/i.test(((tc.styles || {})[it.fontName] || {}).fontFamily || "")});
  });
  const agrupar = L => {
    const filas = [];
    L.forEach(i => { let f = filas.find(r => Math.abs(r.y - i.y) < Math.max(2, i.h * 0.45)); if (!f){ f = {y:i.y, it:[]}; filas.push(f); } f.it.push(i); });
    return filas.sort((a, b) => b.y - a.y);
  };
  const corte = lbCorteColumnas(its, ancho);
  if (corte == null) return agrupar(its);
  const cruza = i => i.x < corte - 2 && i.x + i.w > corte + 2;
  const out = []; let izq = [], der = [];
  const volcar = () => { out.push(...agrupar(izq), ...agrupar(der)); izq = []; der = []; };
  agrupar(its).forEach(f => {
    if (f.it.some(cruza)){ volcar(); out.push(f); }
    else f.it.forEach(i => (i.x + i.w / 2 < corte ? izq : der).push(i));
  });
  volcar();
  return out;
}

/* ---------- Lectura de fotos sin conexión (aplicación instalada) ---------- */
/* El paquete de Android trae Tesseract y el modelo en español en la carpeta ocr/. Si están, se usan
   esos archivos y la lectura funciona sin internet; si no, se descargan como antes. */
let OCR_LOCAL = null;
async function ocrLocal(){
  if (OCR_LOCAL !== null) return OCR_LOCAL;
  OCR_LOCAL = false;
  if (!/^https?:$/.test(location.protocol)) return false;
  try { const r = await fetch("ocr/tesseract.min.js"); OCR_LOCAL = r.ok && /javascript/.test(r.headers.get("content-type") || "javascript"); }
  catch (e) { logSilencioso(e); }
  return OCR_LOCAL;
}
async function rutasTesseract(){
  if (await ocrLocal()){
    const base = new URL("ocr/", location.href).href;
    return {script:base + "tesseract.min.js", workerPath:base + "worker.min.js", corePath:base + "core", langPath:base + "lang"};
  }
  return {script:TESS_URL, workerPath:TESS_WORKER, corePath:TESS_CORE, langPath:TESS_LANG};
}

/* ============================================================
   Versión 39: rediseño, panel con accesos reales, búsqueda de
   herramientas, coherencia didáctica ampliada, nota explicada y
   protección de los datos (24/10/2026)
   ============================================================ */

/* ---------- Íconos (trazo, mismo estilo que la barra inferior) ---------- */
const ICO = {
  inicio:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/><path d="M10 15h4"/>',
  plan:'<path d="M6 3.5h9.5L19 7v13.5H6z"/><path d="M15 3.5V7h4M9 11h7M9 14.5h7M9 18h4"/>',
  curso:'<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.5" r="2.3"/><path d="M15.8 14a4.5 4.5 0 0 1 4.9 5"/>',
  carpeta:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  herr:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  carrera:'<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2M3.5 12.5h17"/>',
  ayuda:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.7"/><path d="M12 17h.01"/>',
  buscar:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  clase:'<path d="M6 3.5h9.5L19 7v13.5H6z"/><path d="M15 3.5V7h4M9 12h7M9 16h5"/>',
  secuencia:'<rect x="4" y="4" width="11" height="13" rx="1.5"/><path d="M8 20.5h10.5a1.5 1.5 0 0 0 1.5-1.5V8"/><path d="M7 8.5h5M7 12h5"/>',
  proyecto:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  anual:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M8.5 13.5h1M11.5 13.5h1M14.5 13.5h1M8.5 16.5h1M11.5 16.5h1"/>',
  asis:'<path d="M5 12.5l3 3 6-7"/><path d="M13.5 15.5l1.5 1.5 4.5-6"/>',
  notas:'<path d="M4 19.5h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 16.5z"/><path d="M14 7.5l3 3"/>',
  escudo:'<path d="M12 3.5l7 3v5.2c0 4.3-3 7.4-7 8.8-4-1.4-7-4.5-7-8.8V6.5z"/><path d="M9 12l2 2 4-4"/>',
  seguir:'<path d="M5 12h12M13 7l5 5-5 5"/>',
  check:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-5"/>'
};
const ico = (k, cls) => `<svg class="ico${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ""}</svg>`;

/* ---------- Menú lateral: íconos y búsqueda de herramientas ---------- */
function mejorarSidenav(){
  const S = $("sidenav"); if (!S || S.dataset.v39) return;
  S.dataset.v39 = "1";
  const mapa = {"inicio":"inicio", "plan":"plan", "btn-curso":"curso", "btn-lib":"carpeta", "btn-ayuda":"ayuda"};
  S.querySelectorAll(".sn-p, [data-proxy='btn-ayuda']").forEach(b => { const k = mapa[b.dataset.dnav || b.dataset.proxy]; if (k && !b.querySelector("svg")) b.insertAdjacentHTML("afterbegin", ico(k)); });
  S.querySelectorAll(".sn-d > summary").forEach(s => { const k = /carrera/i.test(s.textContent) ? "carrera" : "herr"; if (!s.querySelector("svg")) s.insertAdjacentHTML("afterbegin", ico(k)); });
  const nav = S.querySelector("nav");
  if (nav) nav.insertAdjacentHTML("beforebegin", `<div class="sn-busca" role="search"><label class="sr-only" for="sn-q">Buscar una herramienta</label>${ico("buscar")}<input id="sn-q" type="search" placeholder="Buscar herramienta" autocomplete="off"><p class="sr-only" id="sn-q-est" aria-live="polite"></p></div>`);
  const q = $("sn-q");
  q.addEventListener("input", () => filtrarHerramientas(S, q.value, $("sn-q-est")));
  q.addEventListener("keydown", e => {
    if (e.key === "Enter"){ const b = [...S.querySelectorAll("nav .sn-i")].find(x => !x.hidden); if (b){ e.preventDefault(); b.click(); q.value = ""; filtrarHerramientas(S, "", $("sn-q-est")); } }
    if (e.key === "Escape"){ q.value = ""; filtrarHerramientas(S, "", $("sn-q-est")); }
  });
  /* estado del guardado, visible en la computadora */
  const pie = S.querySelector(".sn-pie");
  if (pie && !$("sn-guardado")) pie.insertAdjacentHTML("beforebegin", `<p class="sn-guardado" id="sn-guardado" aria-live="polite"></p>`);
}
function filtrarHerramientasV45(cont, texto, est){
  const t = norm(texto || "").trim();
  let n = 0;
  cont.querySelectorAll(".sn-i, .hoja-i").forEach(b => { const ok = !t || norm(b.textContent).includes(t); b.hidden = !ok; if (ok && t) n++; });
  cont.querySelectorAll(".sn-g, .hoja-g").forEach(g => { g.hidden = !!t; });
  cont.querySelectorAll(".sn-d").forEach(d => { if (t) d.open = true; });
  if (est) est.textContent = t ? (n ? `${n} ${n === 1 ? "herramienta encontrada" : "herramientas encontradas"}. Enter abre la primera.` : "No hay herramientas con ese nombre.") : "";
}
/* Hoja «Más» del celular: la misma búsqueda */
function abrirHojaV52(tipo){
  abrirHojaBase(tipo);
  try {
    if (tipo === "carrera") return;
    const L = $("hoja-l"); if (!L || $("hoja-q")) return;
    L.insertAdjacentHTML("afterbegin", `<div class="sn-busca hoja-busca" role="search"><label class="sr-only" for="hoja-q">Buscar una herramienta</label>${ico("buscar")}<input id="hoja-q" type="search" placeholder="Buscar herramienta" autocomplete="off"><p class="sr-only" id="hoja-q-est" aria-live="polite"></p></div>`);
    $("hoja-q").addEventListener("input", e => filtrarHerramientas(L, e.target.value, $("hoja-q-est")));
  } catch (e) { registrarError("abrirHoja", e, "aviso"); }
}

/* ---------- Estado del guardado en la cabecera de escritorio ---------- */
function espejarEstado(){
  const st = $("status"); if (!st) return;
  const copiar = () => {
    const t = st.textContent || "", G = $("sn-guardado"), H = $("sec-guardado");
    const mal = /Sin guardado|no se guardan|Solo lectura/i.test(t);
    [G, H].forEach(el => { if (el){ el.textContent = t; el.classList.toggle("mal", mal); } });
  };
  new MutationObserver(copiar).observe(st, {childList:true, characterData:true, subtree:true});
  const sm = document.querySelector(".sec-ctx");
  if (sm && !$("sec-guardado")) sm.insertAdjacentHTML("beforeend", `<span class="sec-guardado" id="sec-guardado" aria-hidden="true"></span>`);
  copiar();
}

/* ---------- Panel de inicio: accesos rápidos y pendientes ---------- */
function renderPanelV43(){
  renderPanelBase();
  try {
    const P = $("panel"); if (!P) return;
    const tema = val("tema"), modo = state.modo || "clase";
    const nModo = {clase:"clase", secuencia:"secuencia", proyecto:"proyecto", anual:"planificación anual"}[modo];
    const D = cdatos(), hayCurso = D.cursos.length > 0;
    const tile = (k, t, s, attrs) => `<button type="button" class="pn-tile" ${attrs}>${ico(k)}<span><b>${esc(t)}</b><small>${esc(s)}</small></span></button>`;
    const seguir = tema && !state.example ? `<button type="button" class="pn-seguir" data-pnir="plan">${ico("seguir")}<span><small>Continuar</small><b>${esc(tema)}</b><small>${esc(nombreMateria(val("materia")) || "")}${nombreMateria(val("materia")) ? " · " : ""}${esc(nModo)}</small></span></button>` : "";
    const pend = [];
    if (tema && !state.example){
      const faltan = [...document.querySelectorAll("#pend button")].map(b => b.textContent.trim()).filter(Boolean);
      if (faltan.length) pend.push(`<li><span><b>Faltan datos en «${esc(tema)}»</b><small>${esc(faltan.slice(0, 4).join(", "))}${faltan.length > 4 ? "…" : ""}</small></span><button type="button" class="btn btn-sm" data-pnir="plan">Completar</button></li>`);
      const imp = cohRevision().n;
      if (imp) pend.push(`<li><span><b>${imp === 1 ? "1 cosa" : `${imp} cosas`} para revisar en la coherencia</b><small>Objetivos, actividades y evaluación de la planificación abierta.</small></span><button type="button" class="btn btn-sm" data-proxy="btn-coher">Revisar</button></li>`);
    }
    if (!leerPref().respaldo && (hayCurso || libLeer().length)) pend.push(`<li><span><b>Todavía no hay una copia de seguridad descargada</b><small>Si se borran los datos del navegador, la copia es la forma de recuperarlos.</small></span><button type="button" class="btn btn-sm" data-proxy="btn-respaldo">Descargar</button></li>`);
    const html = `<section class="pn-empezar" aria-labelledby="pn-emp-t"><h2 class="pn-t" id="pn-emp-t">${hayCurso || libLeer().length ? "Empezar" : "Bienvenida: por dónde empezar"}</h2>
      ${seguir}
      <div class="pn-tiles">
        ${tile("clase", "Nueva clase", "Inicio, desarrollo y cierre", 'data-pnnueva="clase"')}
        ${tile("secuencia", "Secuencia didáctica", "Varias clases con evaluación", 'data-pnnueva="secuencia"')}
        ${tile("proyecto", "Proyecto", "Aprendizaje basado en proyectos", 'data-pnnueva="proyecto"')}
        ${tile("anual", "Planificación anual", "Unidades y cronograma", 'data-pnnueva="anual"')}
        ${tile("asis", "Tomar asistencia", hayCurso ? "Del curso que elijas" : "Primero cargá un curso", 'data-rap="asis"')}
        ${tile("notas", "Notas y evaluaciones", hayCurso ? "Cargar notas del período" : "Primero cargá un curso", 'data-pncurso="notas"')}
        ${tile("curso", "Mi curso", hayCurso ? "Lista, informes y documentos" : "Cargá tu primer curso", 'data-proxy="btn-curso"')}
        ${tile("carpeta", "Mis planificaciones", "Abrir, duplicar o exportar", 'data-proxy="btn-lib"')}
        <button type="button" class="pn-tile pn-ancho" data-proxy="btn-feria">${ico("proyecto")}<span><b>Feria de ciencias</b><small>El proyecto completo en dos toques: informe, carpeta de campo, registro pedagógico, stand y video</small></span></button>
      </div>
      ${hayCurso || libLeer().length ? "" : `<ol class="pn-pasos"><li>Cargá tu curso en «Mi curso»: lista, horario y períodos.</li><li>Elegí qué querés planificar: clase, secuencia, proyecto o anual.</li><li>Revisá la sugerencia, editala y descargala en Word o PDF.</li></ol>`}
    </section>
    ${pend.length ? `<section class="pn-card pn-pend" aria-labelledby="pn-pend-t"><h3 id="pn-pend-t">Pendientes</h3><ul class="pn-l pn-datos">${pend.join("")}</ul></section>` : ""}`;
    P.insertAdjacentHTML("afterbegin", html);
  } catch (e) { registrarError("renderPanel", e, "aviso"); }
}
function bindPanel39(){
  const P = $("panel"); if (!P) return;
  P.addEventListener("click", e => {
    const n = e.target.closest("[data-pnnueva]");
    if (n){
      const m = n.dataset.pnnueva, hay = val("tema") || val("objetivos");
      if (hay || state.example) $("btn-nueva").click();
      const b = document.querySelector(`.modo-bar [data-modo="${m}"]`); if (b) b.click();
      if (document.querySelector(".app.nav-desk")) irDesk("plan");
      else if (typeof irSeccion === "function") irSeccion("plan", true);
      setTimeout(() => { const t = $("materia"); if (t) t.focus(); }, 80);
      return;
    }
    const c = e.target.closest("[data-pncurso]");
    if (c){ abrirMiCurso(cdatos().cursos.length ? c.dataset.pncurso : "config"); }
  });
}

/* ---------- Formulario: campos necesarios, validación y progreso ---------- */
const NECESARIOS = {materia:"Elegí el espacio curricular.", anio:"Elegí el año.", tema:"Escribí el tema para que Lapacho arme la planificación."};
function marcarNecesarios(){
  Object.keys(NECESARIOS).forEach(id => {
    const el = $(id); if (!el || el.dataset.req) return;
    el.dataset.req = "1"; el.setAttribute("aria-required", "true");
    const lb = document.querySelector(`label[for="${id}"]`);
    if (lb && !lb.querySelector(".req")) lb.insertAdjacentHTML("beforeend", ` <span class="req">necesario</span>`);
    const err = document.createElement("p"); err.className = "f-err"; err.id = "err-" + id; err.hidden = true; err.setAttribute("role", "alert");
    el.insertAdjacentElement("afterend", err);
    el.setAttribute("aria-describedby", [el.getAttribute("aria-describedby"), err.id].filter(Boolean).join(" "));
    const validar = () => { const mal = !String(el.value || "").trim(); el.setAttribute("aria-invalid", String(mal)); err.hidden = !mal; err.textContent = mal ? NECESARIOS[id] : ""; };
    el.addEventListener("blur", validar);
    el.addEventListener("change", validar);
    el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") validar(); });
  });
}
function progresoFormularioV63(){
  const secs = [...document.querySelectorAll("#form-secs details.sec.esen")].filter(d => !d.dataset.solo || d.dataset.solo.split(/\s+/).includes(state.modo || "clase"));
  if (!secs.length) return;
  const ok = secs.filter(d => { const h = d.querySelector(".sum-hint"); return !h || !h.textContent.trim(); }).length;
  let bar = $("prog-form");
  if (!bar){
    const ref = $("form-secs"); if (!ref) return;
    ref.insertAdjacentHTML("beforebegin", `<div class="prog-form" id="prog-form"><div class="pf-top"><span id="pf-txt"></span><button type="button" class="linkbtn" data-proxy="btn-coher">Revisar la coherencia</button></div><div class="pf-bar" role="progressbar" aria-labelledby="pf-txt" aria-valuemin="0"><span></span></div></div>`);
    bar = $("prog-form");
  }
  const pb = bar.querySelector(".pf-bar");
  pb.setAttribute("aria-valuemax", String(secs.length)); pb.setAttribute("aria-valuenow", String(ok));
  pb.querySelector("span").style.width = `${Math.round(ok / secs.length * 100)}%`;
  $("pf-txt").textContent = ok === secs.length ? `Las ${secs.length} secciones esenciales están completas` : `${ok} de ${secs.length} secciones esenciales completas`;
}

/* ---------- Revisión de la coherencia, ampliada ---------- */
const VAGO_A = {comprender:"explicar", comprendan:"expliquen", comprenda:"explique", conocer:"identificar", conozcan:"identifiquen", conozca:"identifique",
  saber:"describir", sepan:"describan", sepa:"describa", entender:"explicar", entiendan:"expliquen", entienda:"explique", aprender:"aplicar", aprendan:"apliquen", aprenda:"aplique",
  valorar:"argumentar sobre", valoren:"argumenten sobre", valore:"argumente sobre", apreciar:"reconocer", aprecien:"reconozcan", aprecie:"reconozca", internalizar:"aplicar", internalicen:"apliquen"};
const RECURSO_COMUN = /^(pizarr|fibron|tiza|marcador|carpeta|cuaderno|hoja|lapiz|lapice|birome|util|aula|banco)/;
/* Solo se controlan los recursos puntuales (simulaciones, videos, enlaces, materiales con nombre propio); los útiles y materiales de siempre no */
const RECURSO_ESPECIFICO = /(simula|phet|video|https?:|«|aplicaci|software|juego|pelicula|documental|cortometraje|podcast|cancion|laboratorio virtual)/;
/* Palabras de los criterios transversales (participación, revisión, comunicación), que no dependen del tema */
const CRIT_GENERICO = /^(estudi|alumno|correc|adecua|pertin|claram|utiliz|partic|trabaj|grupal|respet|compro|revisa|mejora|produc|devolu|consig|entreg|tiempo|propia|palabr|vocabu|especi|fundam|comuni|expres|escrit|oralme|respon|colabo|organi|presen|autono|activi|tareas|cumpli|interp|respue|explic|resuel|resolu|identi|recono|analiz|aplica|descri|compar|calcul|justif|argume|relaci|establ|formul|regist|observ|proble|situac|concep|conten|ejerci|ejempl|cotidi|import|distin|difere|propie|caract|interv|seleci|selecc|estrat|proced|result|razona|valida|apropi|decisi|tomada|accion|motric|ajusta|posici|lengua|matema|cienti|fisica|quimic|biolog)/;
function palabrasClave(t){ return norm(t).replace(/[^a-zñ0-9\s]/g, " ").split(/\s+/).filter(x => x.length >= 6 && !VACIAS.has(x)).map(x => x.slice(0, 6)); }
function revisarCoherenciaV60(){
  const R = revisarCoherenciaBase(), A = (n, t, id, fix) => R.av.push({n, t, id, fix});
  try {
    const act = norm(textoActividades()), ev = norm(textoEvaluacion());
    const objs = norm([val("objgen"), val("objetivos")].join("\n"));
    /* sugerencias aplicables para los verbos que no se pueden observar */
    R.av.forEach(a => {
      const m = /«(.+?)» usa «(.+?)»/.exec(a.t); if (!m || a.fix) return;
      const vago = m[2], alt = VAGO_A[norm(vago)]; if (!alt) return;
      const linea = itemsLista(val(a.id)).find(l => new RegExp("(^|\\s)" + norm(vago) + "(\\s|$)").test(norm(l)));
      if (linea) a.fix = {id:a.id, linea, de:vago, a:alt};
    });
    /* contenidos sin actividad */
    const cont = itemsLista(val("contenidos")).filter(x => !esProced(x)), actR = new Set(raicesCoh(act)), temaR = raicesCoh(val("tema"));
    if (act.trim() && state.modo !== "anual" && !/conceptos que el proyecto necesita/.test(act)){
      /* una sola palabra es un título, y lo que nombra el tema se trabaja en toda la clase */
      const sinAct = cont.filter(c => { const k = raicesCoh(c); return k.length > 1 && !k.some(x => actR.has(x) || temaR.includes(x)); });
      if (sinAct.length) A("medio", sinAct.length === 1 ? `El contenido «${recorte(sinAct[0])}» no aparece en ninguna actividad. Sumá una consigna que lo trabaje o sacalo de esta planificación.` : `Estos contenidos no aparecen en ninguna actividad: ${sinAct.slice(0, 5).map(c => `«${recorte(c)}»`).join(", ")}${sinAct.length > 5 ? " y otros" : ""}. Sumá consignas que los trabajen o dejá solo los que vas a enseñar en esta clase.`, "contenidos");
    }
    /* criterios que evalúan algo que no se enseñó */
    const crit = itemsLista(val("criterios"));
    if (act.trim()) crit.map(cohSinRotulo).forEach(c => { if (COH_ACC.some(([v, l]) => v.test(primerVerbo(c)) && l.test(act))) return; const k = palabrasClave(c).filter(x => !CRIT_GENERICO.test(x)); if (k.length && !k.some(x => act.includes(x) || objs.includes(x) || norm(val("contenidos")).includes(x))) A("medio", `El criterio «${recorte(c)}» evalúa algo que no aparece en los objetivos, los contenidos ni las actividades. Sacalo, o sumá una actividad donde lo aprendan.`, "criterios"); });
    /* criterios vagos */
    crit.forEach(c => { if (/^(la |el |buena |su )?(participacion|predisposicion|interes|actitud|compromiso|prolijidad|presentacion prolija|cumplimiento|esfuerzo)\b/.test(norm(c)) && !/(cuando|al |explica|resuelve|argumenta|identifica|registra|propone|formula)/.test(norm(c))) A("info", `«${recorte(c)}» es un criterio difícil de observar. Conviene decir qué tiene que hacer el estudiante para mostrarlo (por ejemplo, «aporta una explicación con evidencia en la puesta en común»).`, "criterios"); });
    /* evidencias de aprendizaje */
    if (act.trim() && !/(entreg|present|resuelv|resolu|registr|informe|ticket|ficha|producc|escrib|elabor|expon|explic|dibuj|grafic|esquema|mapa)/.test(act + " " + ev)) A("medio", "No se ve qué producen los estudiantes para mostrar lo aprendido (una resolución, un registro, un texto, un esquema, un ticket de salida). Sin evidencia no hay qué evaluar.", "cierre");
    /* recursos que no se usan */
    if (act.trim() && state.modo !== "anual") itemsLista(val("recursos")).filter(r => RECURSO_ESPECIFICO.test(norm(r)) && !/lapacho/i.test(r) && /[«"]|https?:|phet/i.test(r) && !/\bu otr/i.test(r)).forEach(r => { const k = palabrasClave(r).filter(x => !RECURSO_COMUN.test(x) && !/^(simula|digita|interac|virtua)/.test(x)); if (k.length && !k.some(x => act.includes(x))) A("info", `El recurso «${recorte(r).replace(/«/g, "“").replace(/»/g, "”")}» está en la lista, pero ninguna actividad dice cuándo se usa. Nombralo en la actividad donde haga falta o sacalo.`, "recursos"); });
    /* secuencia: evaluación de cierre */
    const actSec = norm(ALL_IDS.filter(id => /^sc\d+_[tae]$/.test(id)).map(val).join("\n"));
    if (state.modo === "secuencia" && !val("sumativa").trim() && !/(evaluac|prueba|integrador|sumativ)/.test(actSec)) A("alto", "La secuencia no tiene una evaluación de cierre: falta la evaluación sumativa o una actividad integradora en la última clase.", "sumativa");
    /* diversidad: barreras y apoyos, no etiquetas */
    const div = norm(["adecuaciones", "apoyo", "general", "avanzada"].map(val).join("\n"));
    if (/(\btea\b|tdah|discapacidad|sindrome|dislexia|diagnostic|autis)/.test(div) && !/(barrera|apoyo|ajuste|anticip|accesib|alternativ|tiempo|organiz)/.test(div)) A("info", "En atención a la diversidad aparece una etiqueta o un diagnóstico, pero no qué barreras hay ni qué apoyos se prevén. Describí barreras y apoyos concretos; los objetivos no se reducen solo por la etiqueta: esa decisión es del equipo docente, con el estudiante y su familia.", "adecuaciones");
    /* diagnóstico y conocimientos previos */
    if (state.modo === "clase" && act.trim() && !/(previ|anticip|que creen|que saben|diagnost|hipotes)/.test(act + " " + norm(val("diagnostica")))) A("info", "No se recuperan los conocimientos previos. Una pregunta o una situación para anticipar al inicio ayuda a saber de dónde parte el grupo.", "inicio");
  } catch (e) { registrarError("revisarCoherencia", e, "aviso"); }
  return R;
}
/* Aviso discreto junto al documento */
function cohMini(){
  const pend = $("pend"); if (!pend) return;
  let b = $("coh-mini");
  if (!b){ pend.insertAdjacentHTML("afterend", `<button type="button" class="coh-mini" id="coh-mini" hidden></button>`); b = $("coh-mini"); b.addEventListener("click", abrirCoherencia); }
  if (!val("tema") || state.example){ b.hidden = true; return; }
  const R = cohRevision(), imp = R.n, su = R.av.length;
  b.hidden = !imp && !su;
  b.textContent = imp ? `Coherencia: ${imp} para revisar` : `Coherencia: ${su} ${su === 1 ? "sugerencia" : "sugerencias"}`;
  b.classList.toggle("hay", imp > 0);
}

/* ---------- Contenidos de una clase: los del saber que corresponde al tema ---------- */
function contenidosDesde(saberes, tema){
  if ((state.modo || "clase") !== "clase" || !tema || !saberes || !saberes.length) return contenidosDesdeBase(saberes, tema);
  /* Para una clase: solo lo que el tema comparte con el saber (dos palabras si el tema tiene dos o más);
     si no coincide nada, el tema solo, sin sumar contenidos de otros temas */
  const tw = temaWords(tema), aw = temaWords(aliasSaberes(tema)).filter(w => !/^(texto|lectu|liter|grama|escri|produ)/.test(w)), min = Math.min(2, tw.length || 1);
  const items = [...new Set(saberes.flatMap(l => itemsLista(contenidosDesdeBase([l], ""))))];
  let hits = items.filter(x => score(x, tw) >= min);
  if (!hits.length && aw.length) hits = items.filter(x => score(x, aw) > 0).slice(0, 2);
  const cubre = hits.some(x => tw.length && tw.every(w => norm(x).includes(w)));
  return toList([...new Set([...(cubre ? [] : [cap(tema)]), ...hits])].slice(0, 5));
}

/* ---------- Saberes: origen claro ---------- */
function notaOrigenSaberes(){
  const h = $("saberes-hint"); if (!h) return;
  const an = +val("anio");
  let o = $("saberes-origen");
  if (!o){ h.insertAdjacentHTML("afterend", `<p class="hint saberes-origen" id="saberes-origen"></p>`); o = $("saberes-origen"); }
  o.textContent = !val("materia") || !an ? "" : an >= 10
    ? "Origen: propuesta orientativa de Lapacho basada en los NAP. No es un texto oficial: ajustala al diseño de tu orientación."
    : "Origen: síntesis de los saberes del diseño curricular de Tucumán cargada en Lapacho. No es el texto oficial: compará con el documento vigente de tu escuela antes de entregar.";
}

/* ---------- Notas: cómo se calcula y qué falta ---------- */
function explicarNota(){
  const box = document.querySelector("#cur-panel .pnt-todo"); if (!box || $("nota-explica")) return;
  const c = cursoSel(); if (!c) return;
  const g = condCfgC(c), r = (c.escala || {}).redondeo || "entero";
  const txt = `La nota del período es el promedio de las notas cargadas en ese período. Una evaluación sin nota no cuenta como cero: no entra en el promedio.${g.usar ? ` Después se suma o resta el ajuste por conducta (${fmtN(g.mas)} por cada registro positivo y ${fmtN(g.menos)} por cada negativo, hasta ${fmtN(g.tope)} en total); se puede desactivar en la configuración del curso.` : ""} El resultado se redondea ${r === "medio" ? "al medio punto" : r === "decimal" ? "a un decimal" : "al entero"} y queda entre 1 y ${maxC(c)}. Si escribís la nota del período a mano, vale la tuya; con recuperatorio, se toma la mayor.`;
  box.insertAdjacentHTML("afterend", `<details class="nota-explica" id="nota-explica"><summary>Cómo se calcula la nota</summary><p>${esc(txt)}</p></details>`);
}

/* ---------- Protección de los datos ---------- */
const DATOS_VER_KEY = "planificador-version-datos";
let SOLO_LECTURA = false;
function numVersion(s){ const m = /(\d+)(?:\.(\d+))?/.exec(String(s || "")); return m ? +m[1] + (+m[2] || 0) / 100 : 0; }
function revisarVersionDatos(){
  const r = esqMarca();
  if (r && (numVersion(r.app) > numVersion(LAPACHO_VERSION) || esqDe(r) !== ESQ.n)){ activarSoloLectura(r.app); return; }
  try { esqMarcar(); } catch (e) { logSilencioso(e); }
}
/* Si los datos los guardó una versión más nueva, esta versión no escribe nada hasta que la docente lo decida */
function activarSoloLectura(vNueva){
  if (SOLO_LECTURA) return;
  SOLO_LECTURA = true; congelado = true;
  const orig = Storage.prototype.setItem;
  Storage.prototype.setItem = function(k, v){
    if (SOLO_LECTURA && this === window.localStorage && /^(planificador|lapacho)-/.test(String(k)) && k !== "planificador-errores-v1") return;
    return orig.call(this, k, v);
  };
  const st = $("status"); if (st) st.textContent = "Solo lectura: los cambios no se guardan";
  document.body.insertAdjacentHTML("afterbegin", `<div class="aviso-version" id="aviso-version" role="alert"><p>${ESQ.falla ? `<b>No se pudieron pasar tus datos a la forma de guardar de esta versión.</b> Están todos, como los dejaste. Para no perder información, Lapacho no guarda cambios por ahora: recargá la página y, si sigue igual, descargá una copia de seguridad.` : `<b>Estos datos los guardó una versión más nueva de Lapacho (${esc(String(vNueva))}).</b> Esta es la ${esc(LAPACHO_VERSION)}. Para no perder información, Lapacho no guarda cambios desde esta versión. Abrí la versión más nueva o descargá una copia de seguridad antes de seguir.`}</p><div><button type="button" class="btn btn-sm" id="av-copia">Descargar una copia</button>${esqAca() === ESQ.n ? `<button type="button" class="btn btn-sm" id="av-seguir">Guardar igual con esta versión</button>` : "" /* con otro formato se mezclarían los datos */}</div></div>`);
  $("av-copia").addEventListener("click", () => { const b = $("btn-respaldo"); if (b) b.click(); });
  if ($("av-seguir")) $("av-seguir").addEventListener("click", () => {
    if (!window.confirm("Si guardás con esta versión, los datos nuevos que esta versión no conoce pueden perderse. ¿Seguimos?")) return;
    SOLO_LECTURA = false; congelado = false;
    try { esqMarcar(); } catch (e) { logSilencioso(e); }
    $("aviso-version").remove(); save();
  });
}
/* Antes de cerrar: se guarda lo pendiente y, si no se pudo guardar, el navegador avisa */
function avisoAlCerrar(){
  window.addEventListener("beforeunload", e => {
    try { if (saveTimer && !congelado){ clearTimeout(saveTimer); save(); } } catch (err) { logSilencioso(err); }
    const t = ($("status") || {}).textContent || "";
    if (SOLO_LECTURA || /Sin guardado/i.test(t)){ e.preventDefault(); e.returnValue = ""; }
  });
}

function init39(){
  try { revisarVersionDatos(); } catch (e) { registrarError("init39.version", e); }
  try { mejorarSidenav(); } catch (e) { registrarError("init39.sidenav", e); }
  try { espejarEstado(); } catch (e) { registrarError("init39.estado", e); }
  try { bindPanel39(); renderPanel(); } catch (e) { registrarError("init39.panel", e); }
  try { marcarNecesarios(); } catch (e) { registrarError("init39.necesarios", e); }
  try { avisoAlCerrar(); } catch (e) { registrarError("init39.cerrar", e); }
  try {
  } catch (e) { registrarError("init39.coher", e); }
  let tmr = null;
  const tarde = () => { clearTimeout(tmr); tmr = setTimeout(() => { try { progresoFormulario(); cohMini(); notaOrigenSaberes(); } catch (err) { registrarError("init39.tarde", err, "aviso"); } }, 500); };
  document.addEventListener("input", tarde); document.addEventListener("change", tarde); document.addEventListener("click", tarde);
  tarde();
  try {
    const cp = $("cur-panel");
    if (cp) new MutationObserver(() => { try { explicarNota(); } catch (err) { registrarError("explicarNota", err, "aviso"); } }).observe(cp, {childList:true, subtree:true});
  } catch (e) { registrarError("init39.notas", e); }
}

