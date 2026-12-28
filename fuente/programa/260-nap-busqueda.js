/* ============================================================
   NAP: búsqueda de los enunciados que corresponden a cada planificación
   ============================================================ */
const NAP_STOP = new Set(("para como entre desde sobre segun donde cuando cada este esta estos estas esto otro otra otros otras todas todos tiene tienen puede pueden hace hacer hacen tambien porque sino pero aunque mismo misma mismos mismas forma formas manera ejemplo ejemplos caso casos parte partes tipo tipos distintos distintas diferentes algunos algunas mucho mucha muchos muchas cual cuales quien cuyo cuya dentro fuera hacia hasta luego antes despues siempre nunca ahora bien solo nuestro nuestra nuestros ellos ellas usted ustedes vamos vemos tenemos podemos hacemos llamamos llama llaman decir dice dicen siguiente siguientes anterior anteriores primero primera segundo segunda tercer tercera tambien ademas mientras durante traves segun mayor menor mejor peor gran grande grandes nueva nuevo nuevos nuevas cosas cosa veces sera seran estan estar esta esos esas aquel aquella sobre tanto tanta tantos poco pocos poca pocas cada misma sean tener cuanto cuanta cuantos donde actividad actividades figura figuras imagen imagenes pagina paginas texto capitulo unidad tema temas clase clases alumnos estudiantes docente respuesta respuestas pregunta preguntas cuadro observa responde importante general vida dia dias año años").split(" "));
function raices(txt){ return norm(txt || "").split(/[^a-z0-9ñ]+/).filter(w => w.length >= 4 && !NAP_STOP.has(w)).map(w => w.slice(0, 5)); }
function napTramo(A, anio){
  const y = +anio || 0;
  if (!y) return {k:null, nota:""};
  if (y >= 10){
    for (let i = y - 9; i >= 1; i--) if (A["co" + i]) return {k:"co" + i, nota:""};
    if (A.co) return {k:"co", nota:""};
    if (A.cb2) return {k:"cb2", nota:"Este espacio no tiene NAP propios del Ciclo Orientado: se toman los del último tramo del Ciclo Básico como referencia."};
    return {k:null, nota:""};
  }
  if (A.cb1) return {k:y >= 9 ? "cb2" : "cb1", nota:y === 7 ? "Para 1.º año (7.º) la referencia son los NAP de 7.º año. Se muestran los del primer tramo del Ciclo Básico, que continúan esos saberes." : ""};
  return {k:null, nota:""};
}
/* Grupos de NAP (eje + enunciados) para un espacio y un año */
function napDe(materia, anio){
  const M = NAP_MATERIA[materia], solo = NAP_SOLO_FUENTE[materia];
  if (!M) return solo ? {grupos:[], fuente:solo, nota:""} : null;
  const A = NAP_AREAS[M.a];
  const {k, nota} = napTramo(A, anio);
  if (!k) return solo ? {grupos:[], fuente:solo, nota:""} : (+anio ? {grupos:[], fuente:A.fco || A.fcb, nota:""} : null);
  const co = k.startsWith("co"), ejes = co ? M.co : M.cb;
  let grupos = A[k].map(([eje, items]) => ({eje, items:items.map(s => { const [t, kk] = s.split(" | "); return {t:t.trim(), r:[...new Set(raices(t + " " + (kk || "")))]}; })}));
  if (ejes) grupos = ejes.map(e => grupos.find(g => g.eje === e)).filter(Boolean);
  return {grupos, fuente:(co ? A.fco : A.fcb) || A.fco || A.fcb, nota};
}
function napPuntaje(it, pesos){ let s = 0; it.r.forEach(r => { s += pesos.get(r) || 0; }); return s; }
function napCoinciden(it, pesos){ return it.r.filter(r => pesos.has(r)).length; }
function pesosDeV136(textos){
  const m = new Map();
  textos.forEach(([txt, w]) => raices(txt).forEach(r => m.set(r, (m.get(r) || 0) + w)));
  return m;
}
const napLinea = (eje, t) => `${eje}: ${t}`;
/* Sugerencia automática: los enunciados que más se relacionan con el tema y los saberes elegidos */
function napSugeridosV136(materia, anio, pesos, max, anual){
  const D = napDe(materia, anio);
  if (!D || !D.grupos.length) return [];
  const todos = [];
  D.grupos.forEach(g => g.items.forEach(it => todos.push({eje:g.eje, t:it.t, s:napPuntaje(it, pesos), c:napCoinciden(it, pesos), gen:g.eje === "Para toda el área"})));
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
}
function napAuto(ctx, contTxt){
  if (!ctx.materia) return "";
  const anual = state.modo === "anual";
  const pesos = pesosDe([[ctx.tema, 3], [(anual ? ((CURRICULUM[ctx.materia] || {})[ctx.anio] || []) : (ctx.saberes || [])).join(" "), 1], [contTxt || "", 1]]);
  if (!pesos.size && state.modo !== "anual") return "";
  const L = napSugeridos(ctx.materia, ctx.anio, pesos, state.modo === "anual" ? 6 : 3, state.modo === "anual");
  return toList(L.map(x => napLinea(x.eje, x.t)));
}
function napEnTexto(txt, t){ return norm(txt).includes(norm(t).slice(0, 60)); }
function renderNapV43(){
  const box = $("nap-box"); if (!box) return;
  const materia = val("materia"), anio = val("anio");
  if (!materia || !anio){ box.innerHTML = `<p class="hint">Elegí el espacio curricular y el año para ver los NAP.</p>`; return; }
  const D = napDe(materia, anio);
  if (!D){ box.innerHTML = `<p class="hint">Este espacio no tiene NAP nacionales propios. Si tu escuela trabaja con otro marco, escribilo abajo.</p>`; return; }
  const fuente = D.fuente ? `<p class="hint nap-f">Fuente: <a href="${esc(D.fuente[1])}" target="_blank" rel="noopener">${esc(D.fuente[0])}</a>. Los enunciados son una síntesis; el texto oficial está en ese documento.</p>` : "";
  if (!D.grupos.length){ box.innerHTML = `<p class="hint">Todavía no tengo cargados los enunciados de estos NAP. Copialos del documento oficial en el recuadro de abajo.</p>${fuente}`; return; }
  const txt = val("nap");
  let k = 0;
  const plano = []; D.grupos.forEach(g => g.items.forEach(it => plano.push({eje:g.eje, t:it.t, i:k++})));
  const on = plano.filter(x => napEnTexto(txt, x.t)), total = plano.length;
  const chip = x => `<button type="button" class="chip chip-sm" data-nap="${esc(x.i)}" aria-pressed="${napEnTexto(txt, x.t)}">${esc(x.t)}</button>`;
  box.innerHTML = `${D.nota ? `<p class="hint">${esc(D.nota)}</p>` : ""}<p class="hint">${on.length ? (state.edited.nap ? "Elegidos a mano." : "Marcados según el tema y los saberes.") + " Tocá para quitar." : "Escribí el tema o elegí los NAP de la lista."}</p>
    ${on.length ? `<div class="chips">${on.map(chip).join("")}</div>` : ""}
    <details class="cur-sub nap-todos"${NAP_ABIERTO ? " open" : ""}><summary>Ver los ${total} NAP de ${esc(anioSec(anio) || "este año")}</summary>${D.grupos.map(g => `<div class="nap-g"><span class="nap-eje">${esc(g.eje)}</span><div class="chips">${plano.filter(x => x.eje === g.eje).map(chip).join("")}</div></div>`).join("")}</details>${fuente}`;
  box.querySelector(".nap-todos").addEventListener("toggle", e => { NAP_ABIERTO = e.target.open; });
}
let NAP_ABIERTO = false;
function napToggle(i){
  const D = napDe(val("materia"), val("anio")); if (!D) return;
  const plano = []; D.grupos.forEach(g => g.items.forEach(it => plano.push({eje:g.eje, t:it.t})));
  const x = plano[i]; if (!x) return;
  let L = itemsLista(val("nap"));
  if (L.some(l => napEnTexto(l, x.t))) L = L.filter(l => !napEnTexto(l, x.t));
  else {
    L.push(napLinea(x.eje, x.t));
    const pos = l => { const j = plano.findIndex(p => napEnTexto(l, p.t)); return j < 0 ? 999 : j; };
    L.sort((a, b) => pos(a) - pos(b));
  }
  $("nap").value = L.length ? toList(L) : "";
  state.edited.nap = true;
  refresh(); grow($("nap"));
}

/* ============================================================
   Desde un libreto: lectura del texto (pegado, PDF, Word, foto)
   ============================================================ */
const LB = {lineas:null, nombre:"", origen:"", an:null, cfg:null, gen:null, leyendo:false, estado:"", excl:new Set(), napSel:null, sabSel:null, claude:null, abierta:-1};
function lbLineasTexto(txt){ return String(txt || "").replace(/\r/g, "").split("\n").map(t => ({t, h:false, pg:0})); }
async function lbPdf(file){
  if (!window.pdfjsLib) await cargarScript(urlLocal("pdfjs-lib") || PDFJS_URL);
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = urlLocal("pdfjs-worker") || PDFJS_WORKER;
  const doc = await window.pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer()), isEvalSupported:false}).promise;
  const L = [], n = Math.min(doc.numPages, 80);
  for (let p = 1; p <= n; p++){
    const pg = await doc.getPage(p), tc = await pg.getTextContent(), filas = lbFilasPagina(tc, pg.getViewport({scale:1}).width);
    filas.forEach(f => {
      f.it.sort((a, b) => a.x - b.x);
      let t = "", fin = null;
      f.it.forEach(i => { if (t && fin != null && i.x - fin > 1.2 && !/\s$/.test(t) && !/^\s/.test(i.s)) t += " "; t += i.s; fin = i.x + i.w; });
      t = t.replace(/\s+/g, " ").trim();
      if (t) L.push({t, fs:Math.max(...f.it.map(i => i.h)), pg:p, b:f.it.filter(i => i.s.trim()).every(i => i.b)});
    });
  }
  /* tamaño del cuerpo: el más frecuente, contado por caracteres */
  const cuenta = {};
  L.forEach(l => { const k = Math.round(l.fs * 2) / 2; cuenta[k] = (cuenta[k] || 0) + l.t.length; });
  const cuerpo = +Object.entries(cuenta).sort((a, b) => b[1] - a[1])[0]?.[0] || 10;
  /* encabezados y pies que se repiten en varias páginas */
  const rep = {};
  L.forEach(l => { const k = norm(l.t).replace(/\d+/g, "#"); (rep[k] = rep[k] || new Set()).add(l.pg); });
  const minRep = n <= 4 ? 2 : 3;
  return L.filter(l => !(rep[norm(l.t).replace(/\d+/g, "#")].size >= minRep && l.t.length < 90) && !/^(p[aá]g(ina)?\.?\s*)?\d{1,3}$/i.test(l.t))
    .map(l => ({t:l.t, pg:l.pg, h:l.fs >= cuerpo * 1.15 && l.t.length <= 100 && !/[.;,]$/.test(l.t), b:l.b && l.t.length <= 90 && !/[.;,]$/.test(l.t)}));
}
async function lbUnzip(buf, nombre){
  const dv = new DataView(buf), u8 = new Uint8Array(buf);
  let e = buf.byteLength - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error("zip");
  const n = dv.getUint16(e + 10, true);
  let off = dv.getUint32(e + 16, true);
  for (let i = 0; i < n; i++){
    if (dv.getUint32(off, true) !== 0x02014b50) break;
    const met = dv.getUint16(off + 10, true), csz = dv.getUint32(off + 20, true), nl = dv.getUint16(off + 28, true), xl = dv.getUint16(off + 30, true), cl = dv.getUint16(off + 32, true), loc = dv.getUint32(off + 42, true);
    const nom = new TextDecoder().decode(u8.subarray(off + 46, off + 46 + nl));
    if (nom === nombre){
      const ini = loc + 30 + dv.getUint16(loc + 26, true) + dv.getUint16(loc + 28, true), datos = u8.subarray(ini, ini + csz);
      if (met === 0) return new TextDecoder().decode(datos);
      if (met !== 8 || typeof DecompressionStream === "undefined") throw new Error("deflate");
      return await new Response(new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    }
    off += 46 + nl + xl + cl;
  }
  throw new Error("nofile");
}
async function lbDocx(file){
  const xml = await lbUnzip(await file.arrayBuffer(), "word/document.xml");
  const doc = new DOMParser().parseFromString(xml, "application/xml"), W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const at = (el, n) => el ? (el.getAttributeNS(W, n) || el.getAttribute("w:" + n) || "") : "";
  const L = [];
  [...doc.getElementsByTagNameNS(W, "p")].forEach(p => {
    let t = "", runs = 0, negr = 0;
    const tw = doc.createTreeWalker(p, NodeFilter.SHOW_ELEMENT);
    for (let nd = tw.currentNode; nd; nd = tw.nextNode()){
      if (nd.namespaceURI !== W) continue;
      if (nd.localName === "t") t += nd.textContent;
      else if (nd.localName === "tab") t += " ";
      else if (nd.localName === "br") t += " ";
      else if (nd.localName === "r"){
        const tx = [...nd.getElementsByTagNameNS(W, "t")].map(x => x.textContent).join("");
        if (tx.trim()){ runs++; const b = nd.getElementsByTagNameNS(W, "b")[0]; if (b && !/^(0|false)$/.test(at(b, "val"))) negr++; }
      }
    }
    const sv = at(p.getElementsByTagNameNS(W, "pStyle")[0], "val");
    const h = /^(heading|ttulo|titulo|title|subtitle|encabezado|t[ií]tulo)/i.test(sv) || !!p.getElementsByTagNameNS(W, "outlineLvl")[0];
    const lista = !!p.getElementsByTagNameNS(W, "numPr")[0];
    t = t.replace(/\s+/g, " ").trim();
    L.push({t:t && lista && !/^([-•*]|\d+[.)])\s/.test(t) ? "- " + t : t, h:h && !!t, pg:0, b:runs > 0 && negr === runs && t.length <= 90 && !/[.;,]$/.test(t)});
  });
  return L;
}

/* ---------- Estructura: títulos, párrafos y listas ---------- */
const LB_ITEM = /^\s*(?:[-•*·▪●○►✓]|\d{1,2}[.)]|[a-hA-H][.)])\s+/;
const LB_TIT_RX = /^(cap[ií]tulo|unidad|tema|bloque|m[oó]dulo|secci[oó]n|parte|eje|clase|semana)\s+([\dIVXLC]+|[a-z])\b/i;
function lbFormas(){
  if (lbFormas.rx) return lbFormas.rx;
  const ar = "calcul explic complet indic observ investig busc realiz dibuj compar identific analiz justific elabor arm clasific marc grafic determin relacion orden mencion nombr senal subray debat averigu anot registr disen expres verific comprob ubic enumer ejemplific traz imagin sac contest copi pint recort aplic plante explor experiment mir escuch consult seleccion interpret organiz us cit sintetiz resum esquematiz estim reflexion coloc arrastr prepar llen agreg".split(" ");
  const F = [];
  ar.forEach(s => {
    const sub = s.endsWith("c") ? s.slice(0, -1) + "qu" : s.endsWith("g") ? s + "u" : s.endsWith("z") ? s.slice(0, -1) + "c" : s;
    F.push(s + "a", sub + "en", s + "ar", sub + "e");
  });
  F.push("piensa", "piensen", "pensa", "pensar", "resolve", "resuelve", "resuelvan", "resolver", "lee", "lean", "leer", "escribi", "escribe", "escriban", "escribir", "describi", "describe", "describan", "describir", "uni", "une", "unan", "unir", "medi", "mide", "midan", "medir", "discuti", "discute", "discutan", "discutir", "propone", "propongan", "proponer", "construi", "construye", "construyan", "construir", "converti", "convierte", "conviertan", "convertir", "responde", "respondan", "responder", "hagan", "haga", "defini", "define", "definan", "definir", "elegi", "elige", "elijan", "elegir", "deci", "digan", "comparti", "comparte", "compartan", "compartir", "distingui", "distingue", "distingan", "distinguir", "produci", "produzcan", "deduci", "deduzcan", "inferi", "infieran", "conclui", "concluyan", "volve", "vuelvan", "revisa", "revisen", "repasa", "repasen", "copia", "copien", "suelten", "suelta", "calienten", "calienta");
  return (lbFormas.rx = new RegExp(`^(?:${F.join("|")})\\b`));
}
const lbSinMarca = s => s.replace(LB_ITEM, "").trim();
function lbEsConsigna(s){ const t = norm(lbSinMarca(s)).replace(/^[¿¡"«(]+/, ""); return lbFormas().test(t); }
function lbEsTitulo(t, sig, ant){
  if (!t || t.length > 95 || t.split(" ").length > 14) return false;
  if (/^\d{1,2}(\.\d{1,2}){0,2}\.?\s+¿/.test(t) && t.length <= 55 && !lbEsConsigna(t.replace(/^[\d.\s]+¿?/, "")) && sig && sig.t && sig.t.length > 70 && !LB_ITEM.test(sig.t)) return true;
  if (/^(experiencia|experimento|actividad experimental|laboratorio|actividades|ejercicios|ejercitación|problemas|para pensar|para resolver|trabajo práctico|manos a la obra|actividades de integración|repaso|autoevaluación|glosario)\b[^.?]{0,60}$/i.test(t)) return true;
  if (/[?]$/.test(t) || lbEsConsigna(t)) return false;
  if (/^(veamos|observemos|pensemos|recordemos|analicemos|como vimos|por ejemplo|en resumen|es decir|ahora bien|entonces)\b/i.test(t)) return false;
  if (/^#{1,4}\s/.test(t)) return true;
  if (LB_TIT_RX.test(t)) return true;
  if (/^\d{1,2}(\.\d{1,2}){0,3}\.?\s+[A-ZÁÉÍÓÚÑ¿]/.test(t) && t.length <= 70 && !/[.;,]$/.test(t)) return true;
  const letras = t.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, "");
  if (letras.length >= 4 && letras.replace(/[^A-ZÁÉÍÓÚÑ]/g, "").length / letras.length > 0.75 && !/[.;,]$/.test(t)) return true;
  const antCierra = !ant || ant.vacio || ant.h || /[.:!?»"]$/.test(ant.t);
  if (antCierra && /^[A-ZÁÉÍÓÚÑ¿]/.test(t) && t.length <= 60 && !/[.;,:]$/.test(t) && sig && sig.t && sig.t.length > 70 && !LB_ITEM.test(t)) return true;
  return false;
}
function lbEstructurar(L){
  const out = [];
  for (let i = 0; i < L.length; i++){
    let t = (L[i].t || "").replace(/\u00ad/g, "").replace(/[ \t\u00a0]+/g, " ").trim(), h = !!L[i].h;
    const pg = L[i].pg || 0;
    if (!t){ if (out.length && !out[out.length - 1].vacio) out.push({vacio:true}); continue; }
    if (/^#{1,4}\s+/.test(t)){ t = t.replace(/^#+\s+/, ""); h = true; }
    if (h && (lbEsConsigna(t) || (/\?$/.test(t) && /^\d{1,2}[.)]\s/.test(t) && t.length > 55))) h = false;
    const prev = out[out.length - 1], esIt = LB_ITEM.test(t);
    if (!h && !esIt && prev && !prev.vacio && !prev.h){
      if (/[a-záéíóúñ]-$/.test(prev.t) && /^[a-záéíóúñ]/.test(t)){ prev.t = prev.t.slice(0, -1) + t; continue; }
      if (!/[.:?!»";]$/.test(prev.t) && /^[a-záéíóúñ(0-9,]/.test(t)){ prev.t += " " + t; continue; }
    }
    if (!h){
      const sig = L.slice(i + 1).find(x => (x.t || "").trim());
      h = (L[i].b && !esIt && !lbEsConsigna(t) && !/[?]$/.test(t) && t.length <= 80) || lbEsTitulo(t, sig ? {t:sig.t.trim()} : null, prev);
    }
    out.push({t, h, pg, it:esIt});
  }
  return out.filter(x => !x.vacio);
}

/* ---------- Análisis: apartados, actividades, definiciones, fórmulas ---------- */
const LB_GEN = new Set(raices("ejemplo ejemplos figura figuras imagen imagenes pagina paginas texto siguiente tabla capitulo unidad tema clase alumnos estudiantes docente respuesta pregunta cuadro observa observar responde decir tambien manera forma caso tipo parte veces cosa mismo general importante actividad libro libreto cuadernillo mide miden opone depende dependen afirma explica relaciona funciona produce actua actuan ejerce existe permite significa representa necesaria necesario mayor menor hace hacen indicar describirla medirla calcula calcular llamamos podemos sabemos vemos tenemos utiliza utilizan sirve sirven aparece aparecen vale valen cotidiana cotidiano"));
const lbForma = w => w.split(" ").map(x => LB.propios && LB.propios.has(x) ? x.charAt(0).toUpperCase() + x.slice(1) : x).join(" ");
function lbTipoSec(t){
  const s = norm(t).replace(/^[\d.)\s-]+/, "");
  if (/^(indice|contenidos?$|sumario)/.test(s)) return "ind";
  if (/^(bibliografia|referencias|fuentes consultadas|creditos|autoridades|ministerio|staff)/.test(s)) return "bib";
  if (/^(glosario|vocabulario)/.test(s)) return "glos";
  if (/^(presentacion|introduccion|prologo|a los docentes|a las y los|a los estudiantes|querido|queridas|para empezar|antes de empezar)/.test(s)) return "intro";
  if (/(integracion|repaso|autoevaluacion|actividades finales|actividades de cierre|para repasar|revisamos lo aprendido|integradora|evaluacion)/.test(s)) return "int";
  if (/(experiencia|experimento|laboratorio|experimental|hace la prueba|a experimentar|construccion de un|armamos un|construimos)/.test(s)) return "exp";
  if (/^(actividad|actividades|ejercicio|ejercitacion|ejercicios|problemas?\b|trabajo practico|tp\b|para resolver|para pensar|a trabajar|manos a la obra|te toca|desafio|practica|cuestionario|preguntas|consignas|guia de)/.test(s)) return "act";
  return "cont";
}
function lbLimpiarTitulo(t){
  let s = String(t || "").replace(/^#+\s*/, "").replace(LB_TIT_RX, "").replace(/^\s*[:.–—-]\s*/, "").replace(/^\d{1,2}(\.\d{1,2}){0,3}\.?\s+/, "").replace(/^[IVX]{1,4}[.)-]\s+/, "").trim();
  if (!s) s = String(t || "").trim();
  const letras = s.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, "");
  if (letras.length >= 4 && letras.replace(/[^A-ZÁÉÍÓÚÑ]/g, "").length / letras.length > 0.6){
    s = s.toLowerCase();
    s = s.replace(/\b([a-záéíóúñ]+)\b/g, w => LB.propios && LB.propios.has(w) ? w.charAt(0).toUpperCase() + w.slice(1) : w);
  }
  s = s.replace(/[.:]$/, "").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
function lbOraciones(p){ return p.split(/(?<=[.!?])\s+(?=[¿¡"«(]?[A-ZÁÉÍÓÚÑ0-9])/).map(x => x.trim()).filter(Boolean); }
const LB_DEF1 = /^(?:(?:el|la|los|las|un|una)\s+)?([a-záéíóúñü][a-záéíóúñü\s-]{2,45}?)\s+(?:es|son|se define como|se denomina|se llama|se conoce como|consiste en)\s+(?:el|la|los|las|un|una|toda|todo|aquel|aquella|aquello|cualquier|la magnitud|una magnitud)\b/i;
const LB_DEF2 = /\bse (?:denomina|llama|conoce como|define como)\s+[«"“]?([a-záéíóúñü][a-záéíóúñü\s-]{2,40}?)[»"”]?(?:\s+(?:a|al)\b|[,.;:])/i;
const LB_NODEF = /^(esto|este|esta|eso|esa|ese|lo que|que|cuando|donde|como|aqui|alli|asi|tambien|ademas|otra|otro|el resultado|la respuesta|la idea|la pregunta|el objetivo|nuestro|nuestra|mi|tu|su|sus|lo|ello)\b/i;
function lbDefinicion(o){
  const s = o.replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ]+/, "");
  let m = LB_DEF2.exec(s), term = m ? m[1] : null;
  if (!term){ m = LB_DEF1.exec(s); term = m ? m[1] : null; }
  if (!term) return null;
  term = term.trim().replace(/\s+/g, " ");
  if (term.split(" ").length > 4 || LB_NODEF.test(term) || term.length < 3) return null;
  if (norm(term).split(" ").some(w => NAP_STOP.has(w) || ["no", "si", "ya", "muy", "mas", "menos", "tan", "ser", "esta"].includes(w))) return null;
  return {term:term.toLowerCase(), frase:o.length > 240 ? o.slice(0, 237).replace(/\s+\S*$/, "") + "…" : o};
}
function lbFormulas(s){
  const out = [], rx = /(?:^|[\s(:;,])((?:Δ\s?[a-zA-Z]|[A-Za-zΔ][a-zA-Z]{0,2}[0-9]?(?:_[a-z0-9]+)?)\s*=\s*[-+*/·×÷^()A-Za-z0-9Δ.,\s²³√πρμλωθ]{1,32})/g;
  let m;
  while ((m = rx.exec(s))){
    let f = m[1].replace(/\s+/g, " ").trim();
    const izq = f.split("=")[0].trim();
    let der = f.split("=").slice(1).join("=").replace(/\s+(?:[a-záéíóúñ]{3,}|y|e|o|en|es|la|el|de|si)\b.*$/i, "").replace(/[\s.,;:]+$/, "").trim();
    f = `${izq} = ${der}`;
    if (!der || /[a-záéíóúñ]{5,}/i.test(der.replace(/\b(sen|cos|tan|log|sqrt)\b/g, "")) || !/[A-Za-z0-9]/.test(der)) continue;
    if (f.length < 3 || f.length > 40) continue;
    out.push(f);
  }
  return out;
}
function lbAnalizar(L0, nombre){
  const P = lbEstructurar(L0);
  /* nombres propios: palabras que aparecen con mayúscula en medio de una oración */
  LB.propios = new Set();
  P.filter(p => !p.h).forEach(p => (p.t.match(/[^.!?¿¡:]\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,})/g) || []).forEach(x => LB.propios.add(x.trim().split(/\s+/).pop().toLowerCase())));
  const secs = [];
  let cur = null, modoMat = false;
  const nueva = (t, pg) => { cur = {tit:t, t:lbLimpiarTitulo(t), pg:[pg, pg], tipo:t ? lbTipoSec(t) : "cont", lvl:(String(t).match(/^(\d{1,2}(?:\.\d{1,2})*)/) || [, ""])[1].split(".").filter(Boolean).length || 1, par:[], preg:[], cons:[], form:[], def:[], mat:[], exp:[], pal:0}; secs.push(cur); modoMat = false; };
  P.forEach(p => {
    if (p.h){ nueva(p.t, p.pg); return; }
    if (!cur) nueva("", p.pg);
    if (p.pg){ cur.pg[0] = cur.pg[0] || p.pg; cur.pg[1] = Math.max(cur.pg[1], p.pg); }
    const s = lbSinMarca(p.t);
    if (/^materiales\s*(y\s+herramientas)?\s*:?\s*$/i.test(s)){ modoMat = true; return; }
    const mm = /^materiales\s*:\s*(.+)$/i.exec(s);
    if (mm){ cur.mat.push(...mm[1].split(/[,;]\s*/).filter(Boolean)); return; }
    if (modoMat && (p.it || (s.length < 80 && !/\.$/.test(s) && !lbEsConsigna(s)))){ cur.mat.push(s); return; }
    modoMat = false;
    if (lbEsConsigna(s) || (p.it && /\?\s*$/.test(s) && cur.tipo !== "cont")){ cur.cons.push(s); return; }
    if (/\?\s*$/.test(s) && s.length < 220){ (cur.tipo === "act" || cur.tipo === "int" ? cur.cons : cur.preg).push(s); return; }
    if (/^[A-Za-zΔ][\w]{0,3}\s*=/.test(s) && s.length <= 60){ cur.form.push(...lbFormulas(" " + s)); return; }
    cur.par.push(s);
    cur.pal += s.split(/\s+/).length;
    lbOraciones(s).forEach(o => {
      const d = lbDefinicion(o); if (d) cur.def.push(d);
      cur.form.push(...lbFormulas(" " + o));
      if (/\?$/.test(o) && o.length < 200 && /^[¿]/.test(o)) cur.preg.push(o);
    });
  });
  secs.forEach(s => { s.form = [...new Set(s.form)]; });
  if (secs.length > 1 && !secs[0].tit && secs[0].pal < 15 && !secs[0].cons.length) secs.shift();
  /* título del libreto */
  let titulo = "", autor = "";
  const primero = secs[0];
  if (primero && primero.tit && primero.pal < 40 && secs.length > 1){ titulo = primero.t; if (!primero.cons.length && !primero.def.length) primero.tipo = "intro"; }
  else if (primero && primero.tit) titulo = primero.t;
  if (!titulo) titulo = String(nombre || "").replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim();
  L0.slice(0, 25).forEach(l => { const m = /^(autor(?:a|as|es)?|por|elaborado por|equipo)\s*[:-]\s*(.{3,80})$/i.exec((l.t || "").trim()); if (m && !autor) autor = m[2].trim(); });
  /* actividades y experiencias se suman al apartado de contenido anterior */
  const units = [], integ = [], glos = [], intro = {par:[], preg:[]};
  let ultimo = null;
  const pendientes = [];
  secs.forEach(s => {
    if (s.tipo === "ind" || s.tipo === "bib") return;
    if (s.tipo === "glos"){ glos.push(...s.def); s.par.forEach(p => { const m = /^([^:–—-]{3,40})\s*[:–—-]\s*(.{10,})$/.exec(p); if (m) glos.push({term:m[1].trim().toLowerCase(), frase:p}); }); return; }
    if (s.tipo === "intro"){ intro.par.push(...s.par); intro.preg.push(...s.preg); return; }
    if (s.tipo === "int"){ integ.push(...s.cons, ...s.preg); return; }
    if (s.tipo === "act" || s.tipo === "exp"){
      const destino = ultimo;
      if (s.tipo === "exp"){
        const e = {t:cap(s.t.replace(/^(experiencia|experimento|actividad experimental|laboratorio)\s*[:.–—-]\s*/i, "")) || s.t, mat:s.mat, cons:s.cons, pasos:s.par.slice(0, 4)};
        if (destino) destino.exp.push(e); else pendientes.push(["exp", e]);
      } else {
        if (destino){ destino.cons.push(...s.cons); destino.preg.push(...s.preg); destino.form.push(...s.form.filter(f => !destino.form.includes(f))); }
        else pendientes.push(["act", s]);
      }
      return;
    }
    if (!s.pal && !s.cons.length && !s.def.length && !s.form.length && !s.exp.length) return;
    ultimo = s; units.push(s);
    while (pendientes.length){ const [k, x] = pendientes.shift(); if (k === "exp") s.exp.push(x); else { s.cons.push(...x.cons); s.preg.push(...x.preg); } }
  });
  /* una experiencia que habla del apartado siguiente pasa a ese apartado */
  units.forEach((u, i) => {
    const sig = units[i + 1]; if (!sig || !u.exp.length) return;
    const rt = x => new Set(raices(x));
    u.exp = u.exp.filter(e => { const re = rt(e.t), a = [...re].filter(x => rt(u.t).has(x)).length, b = [...re].filter(x => rt(sig.t).has(x)).length; if (b > a){ sig.exp.unshift(e); return false; } return true; });
  });
  if (!units.length && pendientes.length){
    const s = {t:titulo, tit:"", pg:[0, 0], tipo:"cont", lvl:1, par:intro.par.slice(), preg:[], cons:[], form:[], def:[], mat:[], exp:[], pal:intro.par.join(" ").split(/\s+/).length};
    pendientes.forEach(([k, x]) => { if (k === "exp") s.exp.push(x); else s.cons.push(...x.cons); });
    units.push(s);
  }
  /* sin títulos: el texto se reparte en bloques parecidos */
  if (units.length === 1 && units[0].pal > 280 && !units[0].tit){
    const u = units[0], obj = Math.max(150, Math.round(u.pal / 5)), bloques = [];
    let b = null;
    const piezas = u.par.length >= 4 ? u.par : u.par.flatMap(lbOraciones);
    piezas.forEach(p => { if (!b || b.pal >= obj){ b = {tit:"", t:"", pg:u.pg, tipo:"cont", lvl:1, par:[], preg:[], cons:[], form:[], def:[], mat:[], exp:[], pal:0}; bloques.push(b); } b.par.push(p); b.pal += p.split(/\s+/).length; });
    bloques.forEach(x => { x.def = u.def.filter(d => x.par.some(p => p.includes(d.frase.slice(0, 40)))); x.form = u.form.filter(f => x.par.some(p => p.includes(f))); });
    if (bloques.length){ bloques[bloques.length - 1].cons = u.cons; bloques[bloques.length - 1].exp = u.exp; bloques[0].preg = u.preg; }
    units.splice(0, 1, ...bloques);
  }
  /* términos clave de cada apartado */
  const df = new Map();
  units.forEach(u => { u.r = raices([u.t, ...u.par].join(" ")); new Set(u.r).forEach(r => df.set(r, (df.get(r) || 0) + 1)); });
  units.forEach(u => { u.terms = lbTerminos(u, df, units.length); if (!u.t) u.t = cap(listaNatural(u.terms.slice(0, 2))); });
  if (!titulo) titulo = cap(listaNatural([...new Set(units.flatMap(u => u.terms.slice(0, 1)))].slice(0, 2))) || "Libreto";
  const kw = pesosDe([[titulo, 3], ...units.map(u => [u.t, 3]), ...units.map(u => [u.par.join(" "), 1]), ...units.map(u => [u.def.map(d => d.term).join(" "), 3]), ...units.map(u => [u.terms.join(" "), 2])]);
  const stats = {apartados:units.length, cons:units.reduce((a, u) => a + u.cons.length, 0) + integ.length, form:units.reduce((a, u) => a + u.form.length, 0), def:units.reduce((a, u) => a + u.def.length, 0) + glos.length, exp:units.reduce((a, u) => a + u.exp.length, 0), pal:units.reduce((a, u) => a + u.pal, 0), pg:Math.max(0, ...units.map(u => u.pg[1] || 0))};
  return {titulo:lbLimpiarTitulo(titulo), autor, units, integ, glos, intro, kw, stats};
}
function lbTerminos(u, df, S){
  const txt = [u.t, u.t, u.t, ...u.par, ...u.def.map(d => d.term + " " + d.term)].join(" . ");
  const palabras = txt.split(/[^A-Za-zÁÉÍÓÚÑáéíóúñü0-9]+/).filter(Boolean);
  const forma = new Map(), tf = new Map();
  palabras.forEach(w => {
    const n = norm(w); if (n.length < 4 || NAP_STOP.has(n)) return;
    const r = n.slice(0, 5); if (LB_GEN.has(r)) return;
    tf.set(r, (tf.get(r) || 0) + 1);
    const f = forma.get(r) || {}; const lw = w.toLowerCase(); f[lw] = (f[lw] || 0) + 1; forma.set(r, f);
  });
  /* frases de dos palabras (o «x de y») que se repiten */
  const fr = new Map();
  txt.split(/[.;:,()?!¿¡]+/).forEach(seg => {
    const w = seg.trim().split(/\s+/).filter(Boolean);
    for (let i = 0; i < w.length - 1; i++){
      const a = norm(w[i]), b = norm(w[i + 1]), c = w[i + 2] ? norm(w[i + 2]) : "";
      const ok = x => x.length >= 4 && !NAP_STOP.has(x) && !LB_GEN.has(x.slice(0, 5));
      if (ok(a) && ok(b)) { const k = `${w[i]} ${w[i + 1]}`.toLowerCase(); fr.set(k, (fr.get(k) || 0) + 1); }
      if (ok(a) && /^(de|del)$/.test(b) && c && ok(c)){ const k = `${w[i]} ${w[i + 1]} ${w[i + 2]}`.toLowerCase(); fr.set(k, (fr.get(k) || 0) + 1); }
    }
  });
  const idf = r => Math.log((S + 1) / ((df.get(r) || 0) + 0.5)) + 0.3;
  const cand = [];
  const sust = w => /(cion|sion|dad|miento|ncia|ismo|ura|aje|or|ez)$/.test(norm(w)) ? 1.3 : /(ar|er|ir|ando|iendo|aba|ia|amos|emos|imos|arla|erla|irla)$/.test(norm(w)) ? 0.6 : 1;
  tf.forEach((n, r) => { const f = forma.get(r); const w = Object.entries(f).sort((a, b) => b[1] - a[1])[0][0]; cand.push({w:lbForma(w), r:[r], s:n * idf(r) * sust(w)}); });
  const frases = [];
  fr.forEach((n, k) => { if (n < 2) return; const rs = raices(k); frases.push({w:lbForma(k), r:rs, s:n * 1.6 * rs.reduce((a, r) => a + idf(r), 0) / Math.max(1, rs.length)}); });
  frases.sort((a, b) => b.s - a.s); cand.sort((a, b) => b.s - a.s);
  /* una frase que se repite gana sobre sus palabras sueltas */
  const tope = cand.length ? cand[0].s : 0;
  cand.unshift(...frases.filter(f => f.s >= tope * 0.45).slice(0, 2));
  const out = [], usadas = new Set();
  for (const c of cand){
    if (out.length >= 6) break;
    if (c.r.every(r => usadas.has(r))) continue;
    if (/^\d/.test(c.w)) continue;
    out.push(c.w); c.r.forEach(r => usadas.add(r));
  }
  return out;
}

/* ---------- Reparto en clases ---------- */
function lbPeso(u){ return u.pal + 35 * u.cons.length + 50 * u.form.length + 90 * u.exp.length + 20; }
function lbParticion(units, D){
  const n = units.length, w = units.map(lbPeso), pre = [0];
  w.forEach((x, i) => pre.push(pre[i] + x));
  const suma = (i, j) => pre[j] - pre[i], prom = pre[n] / D;
  const C = Array.from({length:D + 1}, () => new Array(n + 1).fill(Infinity)), B = Array.from({length:D + 1}, () => new Array(n + 1).fill(0));
  C[0][0] = 0;
  for (let k = 1; k <= D; k++) for (let j = k; j <= n; j++) for (let i = k - 1; i < j; i++){
    const c = C[k - 1][i] + Math.pow(suma(i, j) - prom, 2) + (units[i].lvl > 1 && i > 0 && units[i - 1].lvl > 1 ? prom * prom * 0.15 : 0);
    if (c < C[k][j]){ C[k][j] = c; B[k][j] = i; }
  }
  const cortes = []; let j = n;
  for (let k = D; k >= 1; k--){ const i = B[k][j]; cortes.unshift([i, j]); j = i; }
  return cortes.map(([i, j]) => units.slice(i, j));
}
/* Si hay menos apartados que clases de desarrollo, los que tienen más práctica suman una clase de aplicación */
function lbGrupos(units, D){
  if (units.length >= D) return lbParticion(units, D).map(us => ({us, prac:false}));
  const G = units.map(u => ({us:[u], prac:false}));
  const orden = units.map((u, i) => ({i, s:u.cons.length * 3 + u.form.length * 4 + u.exp.length * 3 + u.pal / 120})).sort((a, b) => b.s - a.s);
  let extra = D - units.length, k = 0;
  const veces = {};
  while (extra > 0){
    const i = orden[k % orden.length].i; veces[i] = (veces[i] || 0) + 1; extra--; k++;
  }
  const out = [];
  G.forEach((g, i) => { out.push(g); for (let v = 0; v < (veces[i] || 0); v++) out.push({us:g.us, prac:true, parte:v + 1}); });
  return out;
}
/* Momentos de una clase con sus actividades en lista */
const lbMomentos = (c, rep) => [["Inicio", c.ini, rep && rep.ini], ["Desarrollo", c.des, rep && rep.des], ["Cierre", c.cie, rep && rep.cie]].filter(x => x[1] && x[1].length).map(([k, L, m]) => ({k:`${k}${m ? ` (${m} min)` : ""}`, L:L.map(lbPunto)}));
const lbPunto = x => { x = String(x || "").trim(); return /[.?!…]$/.test(x) ? x : x + "."; };
const lbCorta = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
const lbCita = s => `«${lbCorta(lbSinMarca(s), 170).replace(/[«»]/g, "").replace(/[.;:]$/, "")}»`;
function lbPaginas(us){ const a = Math.min(...us.map(u => u.pg[0] || 99)), b = Math.max(...us.map(u => u.pg[1] || 0)); return a && b && a < 99 ? (a === b ? ` (pág. ${a})` : ` (págs. ${a} a ${b})`) : ""; }
function lbTituloGrupo(us){
  const ts = us.map(u => u.t).filter(Boolean);
  if (ts.length === 1) return ts[0];
  if (ts.some(t => /^¿/.test(t))) return cap(listaNatural([...new Set(us.flatMap(u => u.terms.slice(0, 2)))].slice(0, 3)));
  const j = ts.length === 2 ? `${ts[0]} y ${lcFirst(ts[1])}` : `${ts.slice(0, -1).join(", ")} y ${lcFirst(ts[ts.length - 1])}`;
  if (j.length <= 90) return j;
  const terms = [...new Set(us.flatMap(u => u.terms.slice(0, 2)))].slice(0, 3);
  return cap(listaNatural(terms));
}
const LB_AREA = m => ({fisica:"cn", quimica:"cn", biologia:"cn", matematica:"mat", lengua:"lengua", historia:"cs", geografia:"cs", economia:"cs", sociologia:"cs"})[m] || "";
/* ---------- Propuesta completa (NAP, saberes, control de estructura) ---------- */
function lbNapPlano(cfg){ const D = napDe(cfg.materia, cfg.anio); const P = []; if (D) D.grupos.forEach(g => g.items.forEach(it => P.push({eje:g.eje, t:it.t, r:it.r}))); return {D, P}; }
function lbPropuesta(soloMeta){
  const an = LB.an, cfg = LB.cfg;
  if (!an || !cfg || !cfg.materia){ LB.gen = null; return; }
  const g = soloMeta && LB.gen ? LB.gen : lbGenerar(an, cfg);
  if (!g){ LB.gen = null; return; }
  /* NAP: si no se eligieron a mano, los que más se relacionan con el libreto */
  const {D, P} = lbNapPlano(cfg);
  if (!LB.napSel){
    const kw = new Map(an.kw);
    if (an.stats.form) ["formu", "ecuac", "matem", "model", "magni"].forEach(r => kw.set(r, (kw.get(r) || 0) + 4 + an.stats.form));
    if (an.stats.exp) ["exper", "labor", "mater"].forEach(r => kw.set(r, (kw.get(r) || 0) + 4));
    const sug = napSugeridos(cfg.materia, cfg.anio, kw, 4, false);
    LB.napSel = new Set(sug.map(x => x.t));
  }
  g.nap = P.filter(x => LB.napSel.has(x.t));
  g.napD = D;
  const lista = (CURRICULUM[cfg.materia] || {})[cfg.anio] || [];
  if (!LB.sabSel){
    const sc = lista.map((s, i) => ({i, s:napPuntaje({r:[...new Set(raices(s))]}, an.kw)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
    const tope = sc.length ? sc[0].s * 0.4 : 0;
    LB.sabSel = new Set(sc.filter(x => x.s >= tope).slice(0, 3).map(x => x.i));
  }
  g.sab = [...LB.sabSel].filter(i => i < lista.length).sort((a, b) => a - b);
  g.sabL = g.sab.map(i => lista[i]);
  if (!(soloMeta && LB.claude)) g.fund = lbFundamentacion(g, cfg, g.nap, g.sabL);
  g.control = lbControl(g, cfg);
  LB.gen = g;
}
function lbControl(g, cfg){
  const C = [], ok = (b, t, aviso) => C.push({ok:!!b, t:b ? t : (aviso || t)});
  const nLib = g.clases.reduce((a, c) => a + c.des.filter(d => /del libreto/.test(d)).length, 0), nCons = LB.an.stats.cons;
  if (g.napD && g.napD.grupos.length) ok(g.nap.length, `NAP vinculados: ${g.nap.length}`, "No hay NAP marcados: elegí al menos uno");
  else C.push({ok:true, t:"Este espacio no tiene NAP cargados: completalos en la planificación si tu escuela los pide", info:true});
  ok(g.sab.length, `Saberes del diseño curricular de Tucumán: ${g.sab.length}`, "Ningún saber del diseño coincide con el libreto: marcalos después en el formulario");
  ok(g.fundepi && g.fund, "Fundamentación epistemológica (el saber, con enfoque CTS) y didáctica (de las ideas previas al conflicto cognitivo)");
  ok(g.objgen && g.objetivos.length >= 3, `Objetivo general y ${g.objetivos.length} objetivos específicos`);
  ok(g.clases.every(c => c.intencion), "Intención docente explícita en cada clase");
  ok(g.clases.every(c => c.preg && c.preg.length && c.rec && c.rec.length), "Preguntas para el docente y recursos concretos en cada clase");
  if (g.N > 1){
    ok(g.lugar, `Clase 1 con un disparador visual y local de ${g.lugar}`, "Clase 1 con un disparador visual: indicá el lugar para que sea local");
    ok(g.caso, "El caso de cierre se analiza en la última clase, nunca al comienzo", "Falta el problema de cierre: escribí un caso real (un fenómeno, un accidente o un invento) para la última clase");
  }
  ok(g.clases.every(c => c.ini.length && c.des.length && c.cie.length), g.N === 1 ? "La clase tiene inicio, desarrollo y cierre" : "Cada clase tiene inicio, desarrollo y cierre");
  ok(g.clases.every(c => c.e), "Evidencia de aprendizaje en cada clase");
  if (g.N > 1) ok(true, `Evaluación diagnóstica (clase 1), formativa (cada clase) y sumativa (clase ${g.N}${g.caso ? ", con el informe del caso" : ""})`);
  ok(nLib > 0 || !nCons, nCons ? `Actividades tomadas del libreto: ${nLib} de ${nCons}` : "El libreto no trae actividades: se propusieron actividades para cada clase", "No se usaron actividades del libreto");
  if (nCons > nLib + 2) C.push({ok:true, info:true, t:`Quedaron ${nCons - nLib} actividades del libreto sin usar: sumá clases o agregalas en la ficha`});
  const sinAct = g.clases.filter(c => c.tipo === "des" && !c.des.some(d => /del libreto/.test(d))).length;
  if (sinAct && nCons) C.push({ok:true, info:true, t:`${sinAct === 1 ? "Una clase usa" : sinAct + " clases usan"} actividades propuestas por la app, porque ese apartado del libreto no trae: revisalas`});
  if (!minutos(cfg.tiempo)) C.push({ok:false, t:"Indicá la duración de la clase para repartir los minutos de inicio, desarrollo y cierre"});
  return C;
}

/* ---------- Ventana ---------- */
function lbCfgInicial(){
  const c = (cdatos().cursos || []).find(x => x.id === cdatos().sel) || null;
  const desdeCurso = c && !val("materia");
  const lug = lugarInfo(val("lugar") || val("institucion") || (c ? c.escuela : "")).lugar;
  return {cid:"", materia:val("materia") || (desdeCurso ? c.materia : ""), anio:val("anio") || (desdeCurso ? c.anio : ""), tema:"", que:"secuencia", N:"", tiempo:val("tiempo") || "80 minutos", fecha:val("fecha") || hoyIso(), lugar:lug, caso:""};
}
function abrirLibreto(){
  if (!LB.cfg) LB.cfg = lbCfgInicial();
  renderLibreto();
  abrirDialogo("libreto");
}
function lbSugerirN(an){ const u = an.units.filter((x, i) => !LB.excl.has(i)).length; return String(Math.max(3, Math.min(10, u + (u >= 2 ? 3 : 2)))); }
async function lbCargar(lineas, nombre, origen){
  LB.lineas = lineas; LB.nombre = nombre; LB.origen = origen;
  LB.excl = new Set(); LB.napSel = null; LB.sabSel = null; LB.claude = null; LB.abierta = -1;
  const an = lbAnalizar(lineas, nombre);
  if (!an.units.length || an.stats.pal + an.stats.cons * 10 < 40){ LB.an = null; LB.estado = "El texto es muy corto o no pude encontrar contenido. Probá con más páginas o pegá el texto."; renderLibreto(); return; }
  LB.an = an; LB.estado = "";
  LB.cfg = LB.cfg || lbCfgInicial();
  LB.cfg.tema = an.titulo; LB.cfg.N = lbSugerirN(an);
  lbPropuesta(); renderLibreto();
}
async function lbArchivos(files){
  files = [...(files || [])]; if (!files.length) return;
  LB.leyendo = true; LB.estado = "Leyendo el archivo en este dispositivo…"; renderLibreto();
  try {
    const f = files[0], n = f.name || "", tipo = f.type || "";
    if (tipo === "application/pdf" || /\.pdf$/i.test(n)){
      const L = await lbPdf(f);
      if (L.filter(l => l.t.length > 3).length < 5){
        LB.estado = "El PDF parece escaneado (sin texto). Lo leo como foto, puede tardar un poco…"; renderLibreto();
        const imgs = await pdfAImagenes(f, 12);
        const t = await leerConTesseract(imgs, p => { LB.estado = `Leyendo las páginas escaneadas… ${Math.round(p * 100)} %`; const e = $("lb-est"); if (e) e.textContent = LB.estado; });
        LB.leyendo = false; await lbCargar(lbLineasTexto(t), n, "foto"); return;
      }
      LB.leyendo = false; await lbCargar(L, n, "pdf"); return;
    }
    if (/\.docx$/i.test(n) || /wordprocessingml/.test(tipo)){ const L = await lbDocx(f); LB.leyendo = false; await lbCargar(L, n, "word"); return; }
    if (/\.doc$/i.test(n)){ LB.leyendo = false; LB.estado = "Los archivos .doc viejos no se pueden leer. Abrilo en Word y guardalo como .docx o PDF."; renderLibreto(); return; }
    if (/^image\//.test(tipo) || /\.(jpe?g|png|webp|heic)$/i.test(n)){
      const t = await leerConTesseract(files, p => { LB.estado = `Leyendo ${files.length > 1 ? "las fotos" : "la foto"} en este dispositivo… ${Math.round(p * 100)} %`; const e = $("lb-est"); if (e) e.textContent = LB.estado; });
      LB.leyendo = false; await lbCargar(lbLineasTexto(t), files.length > 1 ? "fotos del libreto" : n, "foto"); return;
    }
    const t = await f.text(); LB.leyendo = false; await lbCargar(lbLineasTexto(t), n, "texto");
  } catch (e) {
    LB.leyendo = false;
    LB.estado = /deflate|zip|nofile/.test(String(e && e.message)) ? "No pude abrir ese Word en este navegador. Guardalo como PDF o copiá y pegá el texto." : "No pude leer el archivo. Hace falta conexión la primera vez que se abre un PDF o una foto; también podés pegar el texto.";
    renderLibreto();
  }
}
function lbHtmlCursoSel(){
  const cs = cdatos().cursos || [];
  if (!cs.length) return "";
  return `<div class="f"><label class="lbl" for="lb-curso">Curso (opcional)</label><select id="lb-curso"><option value="">Sin vincular a un curso</option>${cs.map(c => `<option value="${esc(c.id)}"${LB.cfg.cid === c.id ? " selected" : ""}>${esc(nombreCurso(c))}</option>`).join("")}</select></div>`;
}
function renderLibreto(){
  const P = $("lb-panel"); if (!P) return;
  const an = LB.an, cfg = LB.cfg || lbCfgInicial();
  if (LB.leyendo){ P.innerHTML = `<p class="aviso-c" role="status" id="lb-est">${esc(LB.estado)}</p>`; return; }
  if (!an){
    P.innerHTML = `<p class="hint">Pegá el texto del libreto o cuadernillo, o subilo como PDF, Word o fotos. La app arma las clases con sus apartados, actividades, definiciones y fórmulas, y las vincula con los NAP y el diseño curricular.</p>
      ${LB.estado ? `<p class="aviso-c" role="status" id="lb-est">${esc(LB.estado)}</p>` : ""}
      <label class="sr-only" for="lb-txt">Texto del libreto</label><textarea id="lb-txt" rows="8" placeholder="Pegá acá el texto del libreto…"></textarea>
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-lb="usar">Usar este texto</button>
        <button type="button" class="btn" data-lb="archivo">Subir PDF, Word o texto</button><button type="button" class="btn" data-lb="foto">Fotos del libreto</button></div>
      <input type="file" id="lb-file" accept=".pdf,.docx,.txt,.md,application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden>
      <input type="file" id="lb-fotos" accept="image/*" multiple hidden>
      <p class="hint">Se lee en este dispositivo: el libreto no se guarda ni se envía a ningún lado.</p>`;
    return;
  }
  const S = an.stats, g = LB.gen;
  const partes = [`${S.apartados} ${S.apartados === 1 ? "apartado" : "apartados"}`, S.cons ? `${S.cons} ${S.cons === 1 ? "actividad" : "actividades"}` : "", S.def ? `${S.def} ${S.def === 1 ? "definición" : "definiciones"}` : "", S.form ? `${S.form} ${S.form === 1 ? "fórmula" : "fórmulas"}` : "", S.exp ? `${S.exp} ${S.exp === 1 ? "experiencia" : "experiencias"}` : "", S.pg ? `${S.pg} páginas` : ""].filter(Boolean);
  const unis = an.units.map((u, i) => `<label class="lb-u"><input type="checkbox" data-lbex="${i}"${LB.excl.has(i) ? "" : " checked"}> <span><b>${esc(u.t || "Sin título")}</b><small>${[u.pal ? `${u.pal} palabras` : "", u.cons.length ? `${u.cons.length} ${u.cons.length === 1 ? "actividad" : "actividades"}` : "", u.form.length ? `${u.form.length} ${u.form.length === 1 ? "fórmula" : "fórmulas"}` : "", u.exp.length ? (u.exp.length === 1 ? "1 experiencia" : `${u.exp.length} experiencias`) : ""].filter(Boolean).join(" · ")}</small></span></label>`).join("");
  const anios = [["7","1.º año (7.º)"],["8","2.º año (8.º)"],["9","3.º año (9.º)"],["10","4.º año"],["11","5.º año"],["12","6.º año"]];
  const ques = [["secuencia", "Secuencia didáctica"], ["sueltas", "Secuencia y cada clase aparte"], ["una", "Una sola clase"]];
  let html = `<div class="lb-res"><b>${esc(an.titulo || "Libreto")}</b><span>${esc(partes.join(" · "))}</span><button type="button" class="linkbtn" data-lb="otro">Cambiar el libreto</button></div>
    <details class="cur-sub"${an.units.length <= 8 ? " open" : ""}><summary>Apartados que entran (${an.units.length - LB.excl.size} de ${an.units.length})</summary><div class="lb-us">${unis}</div></details>
    <h3 class="lb-h">Para qué curso</h3>
    <div class="lb-grid">${lbHtmlCursoSel()}
      <div class="f"><label class="lbl" for="lb-mat">Espacio curricular</label><select id="lb-mat"><option value="">Elegí un espacio</option>${MATERIAS.map(([v, l]) => `<option value="${v}"${cfg.materia === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></div>
      <div class="f"><label class="lbl" for="lb-anio">Año</label><select id="lb-anio"><option value="">Elegí el año</option>${anios.map(([v, l]) => `<option value="${v}"${String(cfg.anio) === v ? " selected" : ""}>${l}</option>`).join("")}</select></div>
      <div class="f full"><label class="lbl" for="lb-tema">Tema</label><input id="lb-tema" value="${esc(cfg.tema)}"></div>
    </div>
    <div class="f full"><span class="lbl" id="lb-que-l">Qué querés armar</span><div class="seg lb-seg" role="group" aria-labelledby="lb-que-l">${ques.map(([v, l]) => `<button type="button" data-lbque="${v}" aria-pressed="${cfg.que === v}">${l}</button>`).join("")}</div></div>
    <div class="lb-grid">
      ${cfg.que === "una" ? "" : `<div class="f"><label class="lbl" for="lb-n">Cantidad de clases</label><select id="lb-n">${[3,4,5,6,7,8,9,10].map(n => `<option value="${n}"${String(cfg.N) === String(n) ? " selected" : ""}>${n} clases</option>`).join("")}</select></div>`}
      <div class="f"><label class="lbl" for="lb-tiempo">Duración de cada clase</label><input id="lb-tiempo" value="${esc(cfg.tiempo)}" placeholder="Ej.: 80 minutos"></div>
      <div class="f"><label class="lbl" for="lb-fecha">${cfg.que === "una" ? "Fecha" : "Fecha de inicio"}</label><input type="date" id="lb-fecha" value="${esc(cfg.fecha)}"></div>
      ${cfg.que === "una" ? "" : `<div class="f"><label class="lbl" for="lb-lugar">Lugar para el disparador de la clase 1</label><input id="lb-lugar" value="${esc(cfg.lugar || "")}" placeholder="Ej.: Juan Bautista Alberdi"></div>
      <div class="f full"><label class="lbl" for="lb-caso">Problema o caso de cierre (se analiza en la última clase, nunca al empezar)</label><textarea id="lb-caso" rows="2" placeholder="Ej.: un camión cañero que se quedó sin frenos en la bajada de la ruta 38">${esc(cfg.caso || "")}</textarea></div>`}
    </div>`;
  if (!cfg.materia || !cfg.anio){ P.innerHTML = html + `<p class="aviso-c">Elegí el espacio curricular y el año para armar la propuesta con los NAP y los saberes del diseño.</p>`; return; }
  if (!g){ P.innerHTML = html + `<p class="aviso-c">Marcá al menos un apartado del libreto.</p>`; return; }
  const {D, P:plano} = lbNapPlano(cfg);
  const napChips = D && D.grupos.length ? `<div class="chips">${plano.map((x, i) => LB.napSel.has(x.t) ? `<button type="button" class="chip chip-sm" data-lbnap="${i}" aria-pressed="true">${esc(x.t)}</button>` : "").join("")}</div>
      <details class="cur-sub"><summary>Ver todos los NAP de ${esc(anioSec(cfg.anio) || "este año")}</summary>${D.nota ? `<p class="hint">${esc(D.nota)}</p>` : ""}${D.grupos.map(gr => `<div class="nap-g"><span class="nap-eje">${esc(gr.eje)}</span><div class="chips">${gr.items.map(it => { const i = plano.findIndex(p => p.t === it.t); return `<button type="button" class="chip chip-sm" data-lbnap="${i}" aria-pressed="${LB.napSel.has(it.t)}">${esc(it.t)}</button>`; }).join("")}</div></div>`).join("")}</details>
      ${D.fuente ? `<p class="hint">Fuente: <a href="${esc(D.fuente[1])}" target="_blank" rel="noopener">${esc(D.fuente[0])}</a> (síntesis de los enunciados).</p>` : ""}`
    : `<p class="hint">${D && D.fuente ? `No tengo cargados los enunciados de estos NAP: copialos de <a href="${esc(D.fuente[1])}" target="_blank" rel="noopener">${esc(D.fuente[0])}</a> en la planificación.` : "Este espacio no tiene NAP nacionales propios."}</p>`;
  const lista = (CURRICULUM[cfg.materia] || {})[cfg.anio] || [];
  const sabChips = lista.length ? `<div class="chips">${lista.map((s, i) => `<button type="button" class="chip chip-sm" data-lbsab="${i}" aria-pressed="${LB.sabSel.has(i)}">${esc(s)}</button>`).join("")}</div>` : `<p class="hint">No hay saberes cargados para este espacio y año.</p>`;
  const fechas = g.N > 1 && cfg.fecha ? fechasClases(cfg.fecha, lbDias(cfg), g.N, lbEscuela(cfg), lbCurso(cfg)).fechas : [];
  const clasesH = g.clases.map((c, i) => `<li><details${LB.abierta === i ? " open" : ""} data-lbdet="${i}"><summary><span class="lb-n">${g.N === 1 ? "Clase" : `Clase ${i + 1}`}${fechas[i] ? ` · ${esc(diaCorto(fechas[i]))}` : ""}</span> <b>${esc(c.t)}</b></summary>
      ${c.intencion ? `<p class="lb-int"><b>Intención docente:</b> ${esc(lbPunto(c.intencion))}</p>` : ""}${lbMomentos(c, reparto(minutos(cfg.tiempo))).map(m => `<p class="lb-m">${esc(m.k)}</p><ul class="lb-a">${m.L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
      ${c.preg && c.preg.length ? `<p class="lb-m">Preguntas para el docente</p><ul class="lb-a">${c.preg.map(q => `<li>${esc(lbComillas(q))}</li>`).join("")}</ul>` : ""}${c.rec && c.rec.length ? `<p class="lb-e"><b>Recursos:</b> ${esc(c.rec.join("; "))}</p>` : ""}<p class="lb-e"><b>Evidencia:</b> ${esc(c.e)}</p></details></li>`).join("");
  const ctrl = g.control.map(x => `<li class="${x.ok ? (x.info ? "lb-i" : "lb-ok") : "lb-no"}">${esc(x.t)}</li>`).join("");
  const que = cfg.que === "una" ? "Crear la clase" : cfg.que === "sueltas" ? `Crear la secuencia y las ${g.N} clases` : "Crear la secuencia";
  html += `<h3 class="lb-h">NAP que se trabajan</h3>${napChips}
    <h3 class="lb-h">Saberes del diseño curricular</h3>${sabChips}
    <h3 class="lb-h">Fundamentación y objetivo general</h3>
    <details class="cur-sub"><summary>Ver la fundamentación epistemológica, la didáctica y el objetivo general</summary><p class="lb-m">Fundamentación epistemológica</p>${g.fundepi.split("\n").map(p => `<p class="lb-p">${esc(p)}</p>`).join("")}<p class="lb-m">Fundamentación didáctica</p>${g.fund.split("\n").map(p => `<p class="lb-p">${esc(p)}</p>`).join("")}<p class="lb-m">Objetivo general</p><p class="lb-p">${esc(g.objgen)}</p></details>
    <h3 class="lb-h">${g.N === 1 ? "La clase" : `Las ${g.N} clases`}${LB.claude ? " · actividades revisadas con Claude" : ""}</h3><ol class="lb-cl">${clasesH}</ol>
    <h3 class="lb-h">Control de estructura</h3><ul class="lb-ctrl">${ctrl}</ul>
    <div class="cur-bar lb-bar"><button type="button" class="btn btn-primary" data-lb="crear">${que}</button>${caps.sample ? `<button type="button" class="btn" data-lb="claude"${LB.claudeOcupado ? " disabled" : ""}>Redactar con Claude, con estos criterios</button>` : ""}</div>
    <p class="hint" id="lb-cl-st" role="status">${LB.claudeOcupado ? "Claude está revisando las actividades…" : LB.claudeMsg || ""}</p>
    <p class="hint">Todo queda editable en el formulario. Revisá las actividades antes de darlas: son una propuesta armada con tu libreto.</p>`;
  P.innerHTML = html;
}
const lbCurso = cfg => (cfg.cid && (cdatos().cursos || []).find(x => x.id === cfg.cid)) || null;
function lbEscuela(cfg){ const c = lbCurso(cfg); return c ? c.escuela || "" : deEscPlan(); }
function lbDias(cfg){
  const c = cfg.cid ? (cdatos().cursos || []).find(x => x.id === cfg.cid) : null;
  const d = c ? [...new Set(horDe(c, cfg.fecha || hoyIso()).map(h => +h.dia).filter(n => n >= 1 && n <= 5))].sort() : [];
  return d.length ? d : diasDeClase().length ? diasDeClase() : [1, 3];
}
function lbTiempoCurso(c){
  const h = horDe(c, hoyIso()).find(x => aMin(x.ini) != null && aMin(x.fin) != null);
  return h ? `${aMin(h.fin) - aMin(h.ini)} minutos` : "";
}
function lbReproponer(reset){ if (reset){ LB.napSel = null; LB.sabSel = null; } LB.claude = null; LB.claudeMsg = ""; lbPropuesta(); renderLibreto(); }
function bindLibreto(){
  const P = $("lb-panel"); if (!P) return;
  P.addEventListener("click", e => {
    const b = e.target.closest("[data-lb]");
    if (b){
      const a = b.dataset.lb;
      if (a === "usar"){ const t = $("lb-txt").value; if (t.trim().length < 40){ toast("Pegá un texto más largo para armar las clases."); return; } lbCargar(lbLineasTexto(t), "", "texto"); }
      else if (a === "archivo") $("lb-file").click();
      else if (a === "foto") $("lb-fotos").click();
      else if (a === "otro"){ LB.an = null; LB.gen = null; LB.estado = ""; renderLibreto(); }
      else if (a === "crear") lbCrear();
      else if (a === "claude") lbClaude();
      return;
    }
    const q = e.target.closest("[data-lbque]");
    if (q){ LB.cfg.que = q.dataset.lbque; if (LB.cfg.que !== "una" && !LB.cfg.N) LB.cfg.N = lbSugerirN(LB.an); lbReproponer(false); return; }
    const n = e.target.closest("[data-lbnap]");
    if (n){ const {P:pl} = lbNapPlano(LB.cfg), x = pl[+n.dataset.lbnap]; if (!x) return; if (LB.napSel.has(x.t)) LB.napSel.delete(x.t); else LB.napSel.add(x.t); const ab = n.closest("details") && n.closest("details").open; lbPropuesta(true); renderLibreto(); if (ab){ const d = $("lb-panel").querySelector(".cur-sub:nth-of-type(2)"); if (d) d.open = true; } return; }
    const s = e.target.closest("[data-lbsab]");
    if (s){ const i = +s.dataset.lbsab; if (LB.sabSel.has(i)) LB.sabSel.delete(i); else LB.sabSel.add(i); lbPropuesta(true); renderLibreto(); return; }
  });
  P.addEventListener("toggle", e => { const d = e.target.closest && e.target.closest("[data-lbdet]"); if (d && d.open) LB.abierta = +d.dataset.lbdet; }, true);
  P.addEventListener("change", e => {
    const t = e.target;
    if (t.id === "lb-file" || t.id === "lb-fotos"){ lbArchivos(t.files); t.value = ""; return; }
    if (t.dataset.lbex != null){ const i = +t.dataset.lbex; if (t.checked) LB.excl.delete(i); else LB.excl.add(i); lbReproponer(false); return; }
    const cfg = LB.cfg;
    if (t.id === "lb-curso"){
      cfg.cid = t.value;
      const c = (cdatos().cursos || []).find(x => x.id === t.value);
      if (c){ cfg.materia = c.materia || cfg.materia; cfg.anio = c.anio || cfg.anio; const tc = lbTiempoCurso(c); if (tc) cfg.tiempo = tc; const lu = lugarInfo(c.escuela).lugar; if (lu) cfg.lugar = lu; }
      lbReproponer(true); return;
    }
    if (t.id === "lb-mat"){ cfg.materia = t.value; lbReproponer(true); return; }
    if (t.id === "lb-anio"){ cfg.anio = t.value; lbReproponer(true); return; }
    if (t.id === "lb-n"){ cfg.N = t.value; lbReproponer(false); return; }
    if (t.id === "lb-tiempo"){ cfg.tiempo = t.value; lbReproponer(false); return; }
    if (t.id === "lb-fecha"){ cfg.fecha = t.value; renderLibreto(); return; }
    if (t.id === "lb-lugar"){ cfg.lugar = t.value.trim(); lbReproponer(false); return; }
    if (t.id === "lb-caso"){ cfg.caso = t.value.trim(); lbReproponer(false); return; }
    if (t.id === "lb-tema"){ cfg.tema = t.value.trim() || (LB.an && LB.an.titulo) || ""; lbReproponer(false); return; }
  });
}

/* ---------- Crear la planificación ---------- */
function lbLimpiarForm(){
  ALL_IDS.forEach(id => { if (!KEEP_ON_NEW.includes(id)) $(id).value = ""; }); cicloAlDia();
  state.edited = {}; state.saberesSel = null; state.example = false; state.images = []; state.recursos = []; state.catAll = false; state.integra = [];
  state.planea = ""; state.plNombre = ""; state.plTema = ""; state.plAll = false;
  $("example-note").hidden = true;
  renderGallery();
}
function lbSet(id, v, edit){ const el = $(id); if (!el) return; el.value = v; if (edit) state.edited[id] = true; }
function lbCrear(){
  const g = LB.gen, cfg = LB.cfg, an = LB.an;
  if (!g) return;
  save();
  state.planId = nuevoPlanId();
  lbLimpiarForm();
  const una = g.N === 1;
  setModo(una ? "clase" : "secuencia");
  const c = cfg.cid ? (cdatos().cursos || []).find(x => x.id === cfg.cid) : null;
  lbSet("materia", cfg.materia); lbSet("anio", cfg.anio); lbSet("tema", g.tema);
  if (c){ if (c.curso) lbSet("curso", c.curso); if (c.escuela) lbSet("institucion", c.escuela); if (c.docente) lbSet("docente", c.docente); if (c.ciclo) lbSet("ciclo", c.ciclo); }
  lbSet("tiempo", cfg.tiempo || "");
  lbSet("fecha", cfg.fecha || "");
  state.saberesKey = cfg.materia + "|" + cfg.anio;
  state.saberesSel = g.sab.length ? [...g.sab] : null;
  lbSet("contenidos", toList(g.contenidos), true);
  lbSet("objetivos", toList(g.objetivos), true);
  if (g.objgen) lbSet("objgen", g.objgen, true);
  if (g.fundepi) lbSet("fundepi", g.fundepi, true);
  if (cfg.lugar) lbSet("lugar", cfg.lugar);
  lbSet("caso", g.caso || "");
  if (g.nap.length) lbSet("nap", toList(g.nap.map(x => napLinea(x.eje, x.t))), true);
  const ref = `${an.autor ? an.autor + ". " : ""}${an.titulo}${LB.origen === "pdf" || LB.origen === "word" ? ` [${LB.nombre}]` : ""}.`;
  lbSet("bibliografia", `- ${ref}`);
  if (una){
    const k = g.clases[0];
    lbSet("inicio", toList(k.ini.map(lbPunto)), true);
    lbSet("desarrollo", toList(k.des.map(lbPunto)), true);
    lbSet("cierre", toList(k.cie.map(lbPunto)), true);
    lbSet("caracter", "Desarrollo");
  } else {
    lbSet("nclases", String(g.N));
    lbSet("dias", lbDias(cfg).join(","));
    const cps = Math.min(5, Math.max(1, lbDias(cfg).length));
    lbSet("clasesSemana", String(cps));
    lbSet("fundsec", g.fund, true);
    for (let n = 1; n <= 10; n++){
      const k = g.clases[n - 1];
      lbSet(`sc${n}_t`, k ? k.t : "", !!k); lbSet(`sc${n}_a`, k ? k.a : "", !!k); lbSet(`sc${n}_e`, k ? k.e : "", !!k);
    }
    if (g.caso) lbSet("sumativa", toList([`Informe grupal del problema de cierre (clase ${g.N}): ${lcFirst(sinPunto(g.caso))}, evaluado con rúbrica.`, "Se consideran además las evidencias de aprendizaje registradas en cada clase."]), true);
    lbSet("diagnostica", toList([`En la clase 1: preguntas sobre ${listaNatural(g.todosTerm.slice(0, 3))} para conocer las ideas previas, sin calificación.`, "Registro de las preguntas del grupo para retomarlas durante la secuencia."]), true);
  }
  refresh();
  save();
  const secId = state.planId;
  let creadas = 0;
  if (cfg.que === "sueltas" && !una) creadas = lbCrearSueltas(g, cfg, secId);
  if (c){ const ids = [secId, ...(LB.sueltasIds || [])]; c.planes = [...new Set([...(c.planes || []), ...ids])]; cguardar(); }
  cerrarDialogo("libreto");
  setView("form");
  if (typeof irSeccion === "function" && typeof NAV_MQ !== "undefined" && NAV_MQ.matches) irSeccion("plan", true);
  window.scrollTo({top:0});
  growAll();
  toast(una ? "Clase creada a partir del libreto. Revisala: todo se puede editar." : creadas ? `Secuencia de ${g.N} clases creada, y cada clase quedó aparte en «Mis planificaciones».` : `Secuencia de ${g.N} clases creada a partir del libreto. Revisala: todo se puede editar.`);
}
function lbCrearSueltas(g, cfg, secId){
  const base = foto(), lib = libLeer(), fechas = cfg.fecha ? fechasClases(cfg.fecha, lbDias(cfg), g.N, lbEscuela(cfg), lbCurso(cfg)).fechas : [];
  LB.sueltasIds = [];
  g.clases.forEach((k, i) => {
    const d = JSON.parse(JSON.stringify(base));
    d.modo = "clase";
    const n = i + 1;
    d.v.tema = k.t; d.v.fecha = fechas[i] ? isoDe(fechas[i]) : ""; d.v.caracter = n === 1 ? "Inicio de tema" : n === g.N ? "Evaluación" : k.tipo === "int" ? "Integración" : "Desarrollo";
    d.v.inicio = toList(k.ini.map(lbPunto)); d.v.desarrollo = toList(k.des.map(lbPunto)); d.v.cierre = toList(k.cie.map(lbPunto));
    d.v.formativa = toList([`Evidencia de aprendizaje: ${k.e}.`, "Observación del trabajo en clase y devoluciones durante las actividades."]);
    if (k.intencion){ d.v.propositos = toList([lbPunto(k.intencion)]); d.edited.propositos = true; }
    if (k.rec && k.rec.length){ d.v.recursos = toList(k.rec); d.edited.recursos = true; }
    if (k.preg && k.preg.length) d.v.desarrollo += "\n" + toList([`Preguntas para orientar: ${k.preg.map(lbComillas).join(" ")}`]);
    d.v.ficha = toList(k.des.filter(x => /del libreto: «/.test(x)).map(x => lbPunto(x.split(": «")[1].replace(/»\.?$/, "").replace(/…$/, ""))).slice(0, 5));
    d.edited = {...d.edited, inicio:true, desarrollo:true, cierre:true, formativa:true, tema:true};
    if (d.v.ficha) d.edited.ficha = true;
    for (let m = 1; m <= 10; m++){ ["t", "a", "e"].forEach(s => { d.v[`sc${m}_${s}`] = ""; delete d.edited[`sc${m}_${s}`]; }); }
    delete d.edited.fundsec; d.v.fundsec = "";
    d.images = []; d.example = false;
    const id = nuevoPlanId() + n;
    lib.unshift({id, upd:Date.now() - n, data:d, deSec:secId});
    LB.sueltasIds.push(id);
  });
  libGuardar(lib);
  return g.clases.length;
}

/* ---------- Mejorar con Claude (solo dentro de claude.ai) ---------- */
async function lbClaude(){
  const g = LB.gen, cfg = LB.cfg; if (!g || !caps.sample || LB.claudeOcupado) return;
  LB.claudeOcupado = true; LB.claudeMsg = ""; renderLibreto();
  const resumen = g.clases.map((c, i) => {
    const us = c.us || [];
    const extracto = lbCorta(us.flatMap(u => u.par).join(" "), 500);
    const acts = us.flatMap(u => u.cons).slice(0, 3).map(x => lbCorta(x, 140));
    return `Clase ${i + 1}: ${c.t}${c.tipo === "inicio" ? " (disparador local e ideas previas)" : c.tipo === "int" ? " (integración)" : c.tipo === "eval" ? " (evaluación sumativa)" : c.tipo === "caso" ? " (problema de cierre)" : c.tipo === "prac" ? " (aplicación y práctica)" : ""}${extracto ? `\nTexto del libreto: ${extracto}` : ""}${acts.length ? `\nActividades del libreto: ${acts.join(" | ")}` : ""}`;
  }).join("\n\n");
  const prompt = promptSecuencia({materia:cfg.materia, anio:cfg.anio, tema:g.tema, N:g.N, tiempo:cfg.tiempo, inst:(cfg.cid && ((cdatos().cursos || []).find(x => x.id === cfg.cid) || {}).escuela) || val("institucion"), lugar:g.lugar, caso:g.caso,
    conceptos:g.units.map(u => u.t).filter(Boolean), nap:g.nap.map(x => x.t), libreto:resumen});
  try {
    const {text} = await caps.sample(prompt, {cache:false});
    const r = parseSecuenciaClaude(text, g.clases.length), rep = reparto(minutos(cfg.tiempo));
    r.clases.forEach((rc, i) => { const c = g.clases[i]; Object.assign(c, {t:rc.t || c.t, intencion:rc.intencion || c.intencion, ini:rc.ini, des:rc.des, cie:rc.cie, preg:rc.preg.length ? rc.preg : c.preg, rec:rc.rec.length ? rc.rec : c.rec, e:rc.e || c.e}); c.a = lbTextoClase(c, rep); });
    g.fundepi = r.fundepi; if (r.fundsec) g.fund = r.fundsec; g.objgen = r.objgen; if (r.objetivos.length) g.objetivos = r.objetivos.map(lbPunto);
    if (!g.caso && r.caso){ g.caso = r.caso; cfg.caso = r.caso; }
    LB.claude = true; LB.claudeMsg = "Listo: Claude revisó la secuencia con tus criterios. Leela antes de crear.";
    g.control = lbControl(g, cfg);
  } catch (e) {
    const code = e && e.code;
    if (GEN_OFF.has(code)){ caps.sample = null; LB.claudeMsg = ""; toast("Esta página no tiene permiso para usar Claude."); }
    else LB.claudeMsg = code === "formato" ? "La respuesta no vino en el formato esperado. Probá de nuevo." : (GEN_ERR[code] || "Hubo un problema de conexión. Probá de nuevo.");
  } finally {
    LB.claudeOcupado = false; renderLibreto();
  }
}

function bindNap29(){
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-nap]"); if (c){ napToggle(+c.dataset.nap); return; }
    const l = e.target.closest("[data-abrirlb]"); if (l){ abrirLibreto(); }
  });
  const b = $("btn-libreto"); if (b) b.addEventListener("click", abrirLibreto);
}

