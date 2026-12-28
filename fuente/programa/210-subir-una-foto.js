/* ============================================================
   Subir una foto: la app reconoce qué es y lo lleva a su lugar (rediseñado en la versión 276)
   Las fotos se leen en el dispositivo. Solo el programa de la materia, la captura del SIME y
   el flyer de un curso (que no tienen datos de estudiantes) se pueden leer con Claude, donde está
   disponible, y la pantalla lo dice antes. Las evaluaciones y los documentos nunca salen del dispositivo.
   ============================================================ */
/* clave: [nombre, qué hace, título al reconocerla] */
const FI_T = {
  programa:["Programa de la materia", "Arma la planificación anual con sus unidades", "Parece el programa de una materia."],
  libreto:["Libreto o cuadernillo", "Arma las clases con sus capítulos y actividades", "Parece un libreto o cuadernillo."],
  texto:["Un texto o el pizarrón", "Pasa la foto a texto para copiarlo", "Este es el texto de la foto."],
  lista:["Lista del curso", "Carga los nombres y arma la planilla de asistencia", "Parece la lista de un curso."],
  hojas:["Hojas de respuestas de Lapacho", "Las corrige y pone la nota", "Parece una hoja de respuestas de Lapacho."],
  evaluacion:["Evaluaciones resueltas", "Guarda cada una en la carpeta de su estudiante", "Parece una evaluación resuelta."],
  curso:["Aviso de una capacitación", "Dice si suma puntaje y cuánto", "Parece el aviso de una capacitación."],
  sime:["Captura del SIME", "Carga las vacantes en «Cargos disponibles»", "Parece una captura del SIME."],
  documento:["Un documento tuyo", "Lo guarda en «Mi carpeta digital»", "Parece un documento tuyo."]
};
const FI_GRUPOS = [["Para tus clases", ["programa", "libreto", "texto"]], ["De tus estudiantes", ["lista", "hojas", "evaluacion"]], ["Para tu carrera", ["curso", "sime", "documento"]]];
/* Las que necesitan todas las fotos leídas; a las demás les alcanza con la primera */
const FI_TODAS = new Set(["programa", "libreto", "texto", "evaluacion", "sime"]);
const FI_MAX = 40;
/* La lista de palabras de antes va en el archivo de datos, que así no cambia; lo corregido en la versión 276 la reemplaza en FI_PAL */
const PALABRAS_FOTO = {
  libreto:[["libreto", 3], ["cuadernillo", 3], ["capitulo", 2], ["para pensar", 2], ["sabias que", 3], ["experiencia", 2], ["experimento", 2], ["glosario", 2], ["leemos", 2], ["actividades", 1], ["manos a la obra", 3], ["para resolver", 2]],
  programa:[["programa", 3], ["unidad", 2], ["contenidos", 2], ["fundamentacion", 2], ["objetivos", 1], ["bibliografia", 2], ["expectativas de logro", 2], ["espacio curricular", 1], ["eje", 1], ["saberes", 1], ["ciclo lectivo", 1]],
  curso:[["puntaje", 3], ["capacitacion", 2], ["inscripcion", 2], ["horas reloj", 2], ["destinatarios", 2], ["certificado", 1], ["cupos", 2], ["modalidad virtual", 2], ["infod", 3], ["res ", 1], ["docentes de", 1], ["webinar", 2]],
  lista:[["apellido y nombre", 4], ["apellidos y nombres", 4], ["nomina", 3], ["listado", 2], ["alumnos", 2], ["asistencia", 2], ["division", 1], ["dni", 1], ["preceptor", 2]],
  evaluacion:[["evaluacion", 2], ["nombre", 2], ["apellido", 2], ["division", 1], ["consigna", 2], ["resolve", 2], ["responde", 2], ["calificacion", 2], ["trabajo practico", 2], ["ejercicio", 1], ["prueba", 2], ["alumno", 1], ["nota", 1]],
  sime:[["vacante", 3], ["horas catedra", 2], ["establecimiento", 1], ["revista", 2], ["suplente", 2], ["interino", 2], ["sime", 3], ["postula", 2], ["cierre", 1]],
  documento:[["republica argentina", 2], ["documento nacional de identidad", 4], ["registro nacional de las personas", 4], ["cuil", 3], ["titulo de", 2], ["otorga", 2], ["obra social", 3], ["apto", 2], ["aptitud", 2], ["certifica que", 2], ["analitico", 2]]
};
const FI_PAL = Object.assign({}, PALABRAS_FOTO, {
  libreto:[["libreto", 3], ["cuadernillo", 3], ["capitulo", 2], ["para pensar", 2], ["sabias que", 3], ["experiencia", 1], ["experimento", 2], ["glosario", 2], ["leemos", 2], ["actividad", 1], ["manos a la obra", 3], ["para resolver", 2]],
  programa:[["programa", 3], ["unidad", 2], ["contenido", 2], ["fundamentacion", 2], ["objetivo", 1], ["bibliografia", 2], ["expectativas de logro", 2], ["espacio curricular", 2], ["eje", 1], ["saber", 1], ["ciclo lectivo", 1]],
  curso:[["puntaje", 3], ["capacitacion", 2], ["inscripcion", 2], ["horas reloj", 2], ["destinatario", 2], ["cupo", 2], ["modalidad virtual", 2], ["infod", 3], ["resolucion", 1], ["webinar", 2]],
  lista:[["apellido y nombre", 4], ["apellidos y nombres", 4], ["nomina", 3], ["listado", 2], ["alumno", 1], ["estudiante", 1], ["asistencia", 2], ["division", 1], ["dni", 1], ["preceptor", 2]],
  evaluacion:[["evaluacion", 2], ["nombre y apellido", 2], ["nombre", 1], ["apellido", 1], ["consigna", 2], ["resolve", 2], ["responde", 2], ["explica", 1], ["calificacion", 2], ["trabajo practico", 2], ["ejercicio", 1], ["prueba", 1], ["nota", 1], ["tema a", 1], ["tema b", 1]],
  documento:[["republica argentina", 2], ["documento nacional de identidad", 4], ["registro nacional de las personas", 4], ["cuil", 3], ["titulo de", 2], ["otorga", 1], ["obra social", 3], ["apto", 2], ["aptitud", 2], ["certifica que", 5], ["certificado", 1], ["constancia", 3], ["aprobo", 2], ["analitico", 3]],
  hojas:[["lapacho", 3], ["numero de lista", 4], ["decenas", 2], ["rellena el circulo", 4], ["desarrollo en hoja aparte", 2]]
});
const FI_RX = {};
function fiRx(p){ return FI_RX[p] || (FI_RX[p] = new RegExp(`(?:^|[^a-z0-9])${p}(?:es|s)?(?![a-z0-9])`, "g")); }
const fiN = t => " " + norm(t || "").replace(/[^a-z0-9]+/g, " ").trim() + " ";
function clasificarTexto(t){
  const n = fiN(t), sc = {};
  Object.entries(FI_PAL).forEach(([k, ps]) => { sc[k] = ps.reduce((s, [p, w]) => s + w * Math.min(3, (n.match(fiRx(p)) || []).length), 0); });
  const o = Object.entries(sc).sort((a, b) => b[1] - a[1]);
  return {tipo:o[0][1] >= 3 && o[0][1] > o[1][1] ? o[0][0] : "", sc};
}
function docDeTexto(t){
  const n = fiN(t);
  if (/ analitico /.test(n)) return "analitico";
  if (/ certificacion(es)? de servicios? /.test(n)) return "servicios";
  if (/ (apto|aptitud) /.test(n)) return "aptitud";
  if (/ obra social /.test(n)) return "obra";
  if (/ registro nacional de las personas /.test(n)) return "dni";
  if (/ (curso|capacitacion|jornada|seminario|congreso|taller) /.test(n) && / (certifica|certificado|constancia|aprobo|asistio|participo) /.test(n)) return "cursos";
  if (/ constancia de cuil | codigo unico de identificacion /.test(n)) return "cuil";
  if (/ titulo de | (otorga|expide)\b.* titulo /.test(n)) return "titulo";
  if (/ documento nacional de identidad /.test(n)) return "dni";
  if (/ cuil /.test(n)) return "cuil";
  return "otros";
}
/* De quién es la evaluación: primero en el renglón del nombre, tolerando una letra mal leída; si no, arriba de todo, con nombre y apellido */
function alumnoDeTexto(c, t){
  const L = String(t || "").split("\n").map(l => l.trim()).filter(Boolean), i = L.findIndex(l => /\b(nombre|apellido|alumn[oa]|estudiante)\b/i.test(l));
  const busca = (txt, flojo, min) => {
    const W = fiN(txt).trim().split(" ").filter(w => w.length > 2);
    const R = alumnosActivos(c).map(a => {
      const partes = s => fiN(s).trim().split(" ").filter(p => p.length > 2 && !LS_MIN.has(p)), ap = partes(String(a.n).split(",")[0]);
      const s = partes(a.n).reduce((x, p) => { const v = W.includes(p) ? 1 : flojo && p.length > 4 && W.some(w => Math.abs(w.length - p.length) < 2 && difLetras(w, p) < 2) ? 0.8 : 0; return x + v * (ap.includes(p) ? 2 : 1); }, 0);
      return {a, s};
    }).sort((x, y) => y.s - x.s);
    return R[0] && R[0].s >= min && (!R[1] || R[0].s > R[1].s) ? R[0].a.id : "";
  };
  return (i >= 0 && (busca(L[i], true, 1.6) || busca(L.slice(i, i + 2).join(" "), true, 1.6))) || busca(L.slice(0, 8).join(" "), false, 3) || "";
}
/* La nota escrita en la hoja: en el mismo renglón que «Nota», para no tomar el número de la primera consigna */
function notaDeTexto(t, max){
  const m = /(?:^|[^a-záéíóúñ])(?:nota(?: final)?|calificaci[oó]n|puntaje final)[ \t]*[:=.]?[ \t]*(\d{1,3}(?:[.,]\d{1,2})?)(?![\d)°º]|[.,]?\d|[ \t]*[).\-]|\/\d{1,2}\/)/i.exec(String(t || ""));
  if (!m) return null;
  const n = parseFloat(m[1].replace(",", "."));
  return n >= 0 && n <= (max || 10) ? n : null;
}
/* Programa: unidades a partir del texto */
const FI_NUM = {uno:1, una:1, primera:1, primero:1, primer:1, dos:2, segunda:2, segundo:2, tres:3, tercera:3, tercero:3, tercer:3, cuatro:4, cuarta:4, cuarto:4, cinco:5, quinta:5, quinto:5, seis:6, sexta:6, sexto:6, siete:7, septima:7, ocho:8, octava:8};
const FI_ROM = {i:1, l:1, ii:2, iii:3, iv:4, v:5, vi:6, vii:7, viii:8, ix:9, x:10};
const FI_CORTE = /^(bibliografia|evaluacion|criterios|metodologia|fundamentacion|objetivos?|propositos|recursos|cronograma|estrategias|expectativas|acuerdos|capacidades|actividades|firma)((?: (?:de|del|la|el|los|las|y|para|general(?:es)?|especific[oa]s?|didactic[oa]s?|obligatoria|complementaria|consultada|sugerida|evaluacion|metodologic[oa]s?|acreditacion|logro|alumno|docente|estudiantes?|unidad|\d))*)(?::| \d|\.?$)/;
function fiUnidad(l){
  const n = norm(l).replace(/^[^a-z0-9]+/, "");
  let m = /^(unidad|eje|bloque|modulo|nucleo)(?: (?:tematic|didactic|curricular|organizador)[a-z]*)?(?=[^a-z]|$)/.exec(n);
  if (m){
    const r = n.slice(m[0].length), k = /^\s*(?:n(?:ro|um(?:ero)?)?(?![a-z]))?[\s.°º*'"?#:&-]*(\d{1,2}|[ivxl]{1,4}|[a-z]{3,6})(?![a-z0-9])/.exec(r), v = k ? +k[1] || FI_ROM[k[1]] || FI_NUM[k[1]] : 0;
    if (v) return {n:v, t:l.slice(l.length - (r.length - k[0].length))};
    /* A veces la lectura se saltea el número: «UNIDAD   EL MOVIMIENTO» */
    if (/^\W*(UNIDAD|EJE|BLOQUE|M[OÓ]DULO)\b/.test(l) && l.length < 90) return {n:0, t:l.slice(l.length - r.length)};
    return null;
  }
  m = /^(primera|segunda|tercera|cuarta|quinta|sexta|septima|octava) unidad(?![a-z])/.exec(n);
  return m ? {n:FI_NUM[m[1]], t:l.slice(l.length - (n.length - m[0].length))} : null;
}
function unidadesDeTexto(t){
  const L = String(t || "").split(/\n+/).map(l => l.trim()).filter(Boolean), out = [];
  const limpio = s => s.replace(/^[\s.:,;|\-–—*•·)°º"'“”«»]+|[\s:;,|\-–—*"'“”«»]+$/g, "").replace(/\s+/g, " ");
  let cur = null, bib = false, ancho = 60;
  L.forEach(l => { ancho = Math.max(ancho, Math.min(110, l.length)); });
  L.forEach(l => {
    const u = fiUnidad(l);
    if (u){
      const num = u.n || out.length + 1, ya = out.find(x => x.n === num);
      if (bib && (ya || out.length)){ cur = null; return; }   /* «Unidad 1: …» dentro de la bibliografía */
      const [ti, ...re] = limpio(u.t).split(/\s+(?=contenidos?\s*:)/i);
      if (ya && !ya.l.length){ cur = ya; if (ti && !ya.titulo) ya.titulo = ti; }  /* antes figuraba en un índice */
      else if (ya){ cur = null; return; }
      else { cur = {n:num, titulo:ti || "", l:[]}; out.push(cur); }
      if (re.length) cur.l.push(re.join(" "));
      return;
    }
    const c = norm(l).replace(/^[^a-z]+/, "").replace(/\s+/g, " ");
    if (/^(contenidos?|saberes|temas)( [a-z]+){0,2} ?(:|$)/.test(c)){ bib = false; cur = cur || out[out.length - 1] || null; const r = l.replace(/^[^:]*(:|$)\s*/, ""); if (cur && r) cur.l.push("\u0001" + r); return; }
    if (FI_CORTE.test(c)){ if (/^bibliografia/.test(c)) bib = true; cur = null; return; }
    if (!cur) return;
    if (!cur.titulo && !cur.l.length && l.length < 90 && !/^[-–—*•·▪]/.test(l)){ cur.titulo = limpio(l); return; }
    cur.l.push(l);
  });
  /* Los nombres propios de un título en mayúsculas se reconocen porque en el texto van con mayúscula en medio de una oración */
  const prop = {}; String(t || "").replace(/[a-záéíóúñ,] ([A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,})/g, (m, w) => { prop[w.toLowerCase()] = w; return m; });
  const titulo = s => { const le = s.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, ""); if (le && le.replace(/[^A-ZÁÉÍÓÚÜÑ]/g, "").length / le.length > 0.7) s = s.toLowerCase().replace(/[a-záéíóúüñ]+/g, w => prop[w] || w); return s.replace(/\.$/, "").replace(/^[a-záéíóúñ]/, x => x.toUpperCase()); };
  return out.sort((a, b) => a.n - b.n).filter(u => u.titulo || u.l.length).slice(0, 8).map((u, i) => {
    /* Un renglón cortado por el ancho de la hoja sigue al anterior; un guion, un número o un renglón corto seguido de mayúscula empiezan otro contenido */
    const it = [];
    u.l.forEach(l0 => {
      const nuevo = l0[0] === "\u0001", l = nuevo ? l0.slice(1) : l0, vi = /^\s*(?:[-–—*•·▪»]|\d{1,2}(?:\.\d{1,2})*[.)]?)\s+/.exec(l), x = vi ? l.slice(vi[0].length) : l, p = it[it.length - 1];
      if (p == null || nuevo || vi || /[.;:]$/.test(p.t) || (/^[A-ZÁÉÍÓÚÑ]/.test(x) && p.u < ancho * 0.7)) it.push({t:x, u:l.length});
      else { p.t = /[a-záéíóúñ]-$/.test(p.t) ? p.t.slice(0, -1) + x : p.t + " " + x; p.u = l.length; }
    });
    const cont = it.flatMap(x => x.t.split(/\s*[;•·]\s*|\.\s+(?=[A-ZÁÉÍÓÚÑ¿])|\s+[–—]\s+/)).map(limpio).map(x => x.replace(/\.$/, "")).filter(x => /[a-záéíóúñ]{3}/i.test(x)).map(x => x.replace(/^[a-záéíóúñ]/, y => y.toUpperCase()));
    return {titulo:titulo(u.titulo) || `Unidad ${i + 1}`, contenidos:cont.filter((x, j) => cont.indexOf(x) === j).slice(0, 20)};
  });
}
/* Materia y año: valen más el renglón «Espacio curricular» y el encabezado que una mención suelta */
function materiaDeTexto(t){
  const L = String(t || "").split("\n").map(l => norm(l).trim()).filter(Boolean), pt = {};
  const M = MATERIAS.map(([k, l]) => [k, [norm(l).replace(/\s*\(.*\)\s*/g, " ").trim(), k.replace(/_/g, " ")]]).concat([["ingles", ["ingles"]], ["lengua", ["literatura"]], ["etica", ["formacion etica", "ciudadania"]], ["tecnologia", ["tecnologia"]], ["artistica", ["musica", "teatro", "artes visuales"]]])
    .flatMap(([k, ns]) => ns.map(n => [k, n])).sort((a, b) => b[1].length - a[1].length);
  L.forEach((l, i) => {
    let r = " " + l.replace(/[^a-z ]+/g, " ") + " ";
    const w = /^\W*(espacio curricular|asignatura|materia|catedra|area|disciplina)\b/.test(l) ? 20 : i < 10 && l.length < 60 ? 4 : 1;
    M.forEach(([k, n]) => { const x = r.split(` ${n} `); if (x.length > 1){ pt[k] = (pt[k] || 0) + (w > 1 ? w : Math.min(2, x.length - 1)); r = x.join(" # "); } });
  });
  const m = Object.entries(pt).sort((a, b) => b[1] - a[1]), todo = L.join(" \n ");
  const pal = Object.keys(FI_NUM).filter(k => /^(prim|segundo|terc|cuarto|quinto|sexto)/.test(k)).join("|");
  let a = 0, x = /(?:^|[^\d.,])([1-9])\s?[.,]?\s?[°ºo*'"/?]{0,2}(?:er|ro|do|to|r|d)?\.?\s?(?:ano)(?![a-z])/.exec(todo); if (x) a = +x[1];
  if (!a && (x = new RegExp(`(?:^|[^a-z])(${pal}) ano(?![a-z])`).exec(todo))) a = FI_NUM[x[1]];
  if (!a && (x = /(?:^|\n| )(?:curso|ano)\s?:?\s?([1-9])(?!\d)/.exec(todo))) a = +x[1];
  return {materia:m[0] && (!m[1] || m[0][1] > m[1][1]) ? m[0][0] : "", anio:a ? String(a < 7 ? a + 6 : a) : ""};
}
/* El texto corrido: junta los renglones que cortó el ancho de la hoja */
function fiParrafos(t){
  return String(t || "").split("\n").map(l => l.replace(/[ \t]+/g, " ").trim()).filter(Boolean).reduce((o, l) => {
    const p = o[o.length - 1];
    if (p && /[a-záéíóúñ,]$/.test(p) && /^[a-záéíóúñ(¿«]/.test(l)) o[o.length - 1] = `${p} ${l}`;
    else if (p && /[a-záéíóúñ]-$/.test(p) && /^[a-záéíóúñ]/.test(l)) o[o.length - 1] = p.slice(0, -1) + l;
    else o.push(l);
    return o;
  }, []).join("\n");
}
const PROMPT_PROGRAMA = `Estas imágenes son el programa de una materia de escuela secundaria (Tucumán, Argentina). Devolvé solo un objeto JSON con: "materia" (nombre del espacio curricular), "anio" (año del curso, por ejemplo "2.º año"), "unidades" (lista de objetos con "titulo" y "contenidos", una lista de los contenidos o saberes de esa unidad, tal como aparecen). No inventes contenidos que no estén en el programa.`;

/* Todo queda en memoria. n cambia cada vez que lo que se estaba leyendo deja de servir */
const FI = {n:0, fotos:[], i:0, grande:false, tipo:"", sug:"", pide:"", lee:false, corto:false, falla:false, aviso:"", prog:null, eval:null, doc:null, pend:null, esc:true, pags:null, txt:null, cid:"", lim:null, w:null};
const fiSel = () => FI.fotos[FI.i] || FI.fotos[0];
const fiPl = (n, u, v) => `${n} ${n === 1 ? u : v}`;
function fiOlvidar(){ Object.assign(FI, {prog:null, eval:null, doc:null, txt:null, aviso:""}); }
async function fiSoltar(){ const w = FI.w; FI.w = null; if (w) try { await (await w).terminate(); } catch (e) { logSilencioso(e); } }
function fiVaciar(){
  FI.n++; FI.fotos.forEach(x => URL.revokeObjectURL(x.url)); fiSoltar(); fiOlvidar();
  Object.assign(FI, {fotos:[], i:0, grande:false, tipo:"", sug:"", pide:"", lee:false, corto:false, falla:false, cid:"", pend:null});
}
function abrirFotoIA(tipo){
  /* Si se cerró sin terminar, sigue donde estaba */
  const sigue = (FI.fotos.length || FI.pend) && (!tipo || FI.tipo === tipo);
  if (!sigue){ fiVaciar(); FI.pide = tipo || ""; }
  abrirDialogo("fotoia");
  if (sigue && FI.pend){ const p = FI.pend; FI.fotos.splice(p.antes).forEach(x => URL.revokeObjectURL(x.url)); fiTraer(p.files, FI.pide); }
  else if (sigue && FI.corto) fiReconocer(++FI.n); else renderFotoIA();
  puedeVerImagenes().then(l => { FI.lim = l; if (l && !FI.lee) renderFotoIA(); });
}

/* ---------- Leer ---------- */
async function fiNormal(f, giro){
  let im, W, H;
  try { im = await createImageBitmap(f); W = im.width; H = im.height; }
  catch (e) { const u = URL.createObjectURL(f); try { im = await loadImg(u); W = im.naturalWidth; H = im.naturalHeight; } finally { URL.revokeObjectURL(u); } }
  if (!W || !H) throw new Error("imagen");
  const k = Math.min(1, 2400 / Math.max(W, H)), g = ((giro || 0) % 4 + 4) % 4, w = Math.round(W * k), h = Math.round(H * k), cv = document.createElement("canvas"), cx = cv.getContext("2d");
  cv.width = g % 2 ? h : w; cv.height = g % 2 ? w : h;
  cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); cx.translate(cv.width / 2, cv.height / 2); cx.rotate(g * Math.PI / 2); cx.drawImage(im, -w / 2, -h / 2, w, h);
  const b = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.92)); if (!b) throw new Error("imagen");
  const nf = new File([b], (f.name || "foto").replace(/\.\w+$/, "") + ".jpg", {type:"image/jpeg"});
  return {f:nf, url:URL.createObjectURL(nf), W:cv.width, H:cv.height};
}
function fiCambiar(x, y){ URL.revokeObjectURL(x.url); Object.assign(x, y, {txt:null, pal:[], conf:0, scan:""}); }
function fiMotor(){
  return FI.w || (FI.w = (async () => {
    const RT = await rutasTesseract();
    if (!window.Tesseract) await cargarScript(RT.script);
    const w = await window.Tesseract.createWorker("spa", 1, {langPath:RT.langPath, workerPath:RT.workerPath, corePath:RT.corePath, logger:m => { if (m.status === "recognizing text") fiAvance(m.progress); }});
    try { await w.setParameters({tessedit_pageseg_mode:"3", preserve_interword_spaces:"1"}); } catch (e) { logSilencioso(e); }
    return w;
  })());
}
async function fiLeerUna(x, n){
  const w = await fiMotor(); if (n !== FI.n) return;
  /* el archivo se abre acá: si lo abre la librería y mientras tanto se para o se cierra, le habla a un lector ya apagado */
  const b = new Uint8Array(await x.f.arrayBuffer()); if (n !== FI.n) return;
  const r = await w.recognize(b), d = r.data || {};
  x.txt = d.text || ""; x.conf = d.confidence || 0;
  x.pal = (d.words || []).filter(w => w.bbox && /[a-z0-9]/i.test(norm(w.text))).map(w => ({t:w.text, b:w.bbox}));
}
/* Foto acostada o cabeza abajo: se endereza sola */
function fiAcostada(x){
  const L = x.pal.filter(p => norm(p.t).replace(/[^a-z]/g, "").length > 3), alto = p => p.b.y1 - p.b.y0, an = p => p.b.x1 - p.b.x0;
  if (L.length < 6 || L.filter(p => alto(p) > an(p) * 1.3).length < L.length * 0.6) return 0;
  let s = 0; L.forEach((p, i) => { const q = L[i + 1]; if (q && Math.abs(q.b.x0 - p.b.x0) < an(p)) s += Math.sign(q.b.y0 - p.b.y0); });
  return s >= 0 ? 3 : 1;
}
async function fiLeer(x, n){
  await fiLeerUna(x, n); if (n !== FI.n) return;
  let g = fiAcostada(x);
  if (!g && x === FI.fotos[0] && x.conf < 45) g = 2;
  if (!g) return;
  const antes = {conf:x.conf, txt:x.txt, pal:x.pal, f:x.f, url:x.url, W:x.W, H:x.H}, y = {...x, ...(await fiNormal(x.f, g))};
  await fiLeerUna(y, n);
  if (n !== FI.n){ URL.revokeObjectURL(y.url); return; }
  if (g === 2 && y.conf < antes.conf + 15){ URL.revokeObjectURL(y.url); return; }
  URL.revokeObjectURL(x.url); Object.assign(x, y, {scan:""});
}
function fiAvance(p){ const b = $("fi-barra"); if (b){ const L = FI.cola || [0], i = L.indexOf(FI.va); b.value = Math.max(b.value, Math.round(((Math.max(0, i) + (p || 0)) / L.length) * 100)); } }
async function fiLeerLo(L, n){
  L = L.filter(i => FI.fotos[i] && FI.fotos[i].txt == null); FI.cola = L;
  for (const i of L){
    if (n !== FI.n) return false;
    FI.va = FI.i = i; if (!FI.lee){ FI.lee = true; renderFotoIA(); } else fiPintarFoto();
    const e = $("fi-est"), t = L.length > 1 ? `Leyendo la foto ${L.indexOf(i) + 1} de ${L.length}…` : "Leyendo la foto…"; if (e) e.textContent = t;
    try { await fiLeer(FI.fotos[i], n); }
    catch (err) { if (n !== FI.n) return false; logSilencioso(err); FI.fotos[i].txt = ""; FI.falla = true; if (!window.Tesseract || !FI.w) break; fiSoltar(); }
  }
  return n === FI.n;
}
async function fiReconocer(n){
  FI.corto = false; FI.falla = false; FI.cola = [0]; FI.va = 0;
  try {
    if (!FI.tipo && FI.pide) FI.tipo = FI.pide;
    if (!FI.tipo){
      for (let i = 0; i < Math.min(2, FI.fotos.length) && !FI.sug; i++){ if (!await fiLeerLo([i], n) && n !== FI.n) return; FI.sug = clasificarTexto(FI.fotos.slice(0, i + 1).map(x => x.txt || "").join("\n")).tipo; }
      FI.tipo = FI.sug;
    }
    if (FI.tipo !== "lista" && FI.tipo !== "hojas" && !(await fiLeerLo(FI_TODAS.has(FI.tipo) ? FI.fotos.map((x, i) => i) : [0], n)) && n !== FI.n) return;
    await fiPreparar();
  } catch (e) { registrarError("subir-foto", e, "aviso"); }
  finally { if (n === FI.n){ FI.lee = false; FI.i = 0; fiSoltar(); if ($("fotoia").open){ renderFotoIA(); const h = $("fi-t0"); if (h) h.focus({preventScroll:true}); } } }
}
async function fiTraer(files, tipo){
  const n = ++FI.n, antes = FI.fotos.length; if (tipo) FI.pide = FI.tipo = tipo; FI.pend = {files:[...files], antes};
  Object.assign(FI, {lee:true, aviso:"", cola:[0], va:0}); renderFotoIA();
  const e0 = $("fi-est"); if (e0) e0.textContent = "Abriendo…";
  const L = await expandirPDFs([...files], FI_MAX), mal = [];
  for (const f of L.slice(0, Math.max(0, FI_MAX - antes))){
    if (n !== FI.n) return;
    try { FI.fotos.push({...(await fiNormal(f)), o:f, txt:null, pal:[], conf:0}); } catch (e) { mal.push(f.name || "una foto"); }
  }
  if (n !== FI.n) return;
  FI.pend = null; if (antes) fiOlvidar();
  if (mal.length) FI.aviso = `No se pudo abrir ${mal.length === 1 ? `«${mal[0]}»` : `${mal.length} archivos`}. Tienen que ser fotos (JPG o PNG) o un PDF. Si tu celular saca fotos en formato HEIC, mandátela por WhatsApp y usá esa copia.`;
  else if (antes + L.length > FI_MAX) FI.aviso = `Se cargan hasta ${FI_MAX} fotos por vez: quedaron las primeras. Las demás subilas después.`;
  if (!FI.fotos.length){ FI.lee = false; renderFotoIA(); return; }
  if (FI.fotos.length === antes){ FI.lee = false; await fiPreparar(); renderFotoIA(); return; }
  await fiReconocer(n);
}
async function fiElegir(tipo){ fiOlvidar(); FI.tipo = tipo; FI.lee = false; await fiReconocer(++FI.n); }
/* Lo que se muestra de cada tipo sale de lo leído, una sola vez, para no pisar lo que se corrige */
async function fiPreparar(){
  const T = FI.fotos.map(x => x.txt || ""), todo = T.join("\n");
  if (FI.tipo === "programa" && !FI.prog) FI.prog = {...materiaDeTexto(todo), unidades:unidadesDeTexto(todo).map(u => ({t:u.titulo, c:u.contenidos.join("\n")}))};
  if (FI.tipo === "texto" && FI.txt == null) FI.txt = T.map(fiParrafos).join("\n\n").trim();
  if (FI.tipo === "documento" && FI.doc == null){ FI.doc = docDeTexto(todo); FI.pags = await carpPaginas(); }
  if (FI.tipo === "evaluacion" && !FI.eval){
    const D = cdatos(), V = cursosVigentes(), L = V.length ? V : D.cursos; if (!L.length) return;
    /* El curso: el que está elegido o, si se reconocen más nombres en otro, ese */
    const c0 = L.includes(cursoSel()) ? cursoSel() : L[0], cu = c => T.filter(t => alumnoDeTexto(c, t)).length;
    const c = FI.pide ? c0 : L.map(c => [c, cu(c) + (c === c0 ? 0.5 : 0)]).sort((a, b) => b[1] - a[1])[0][0];
    const ti = T[0].split("\n").map(l => l.trim()).find(l => l.length > 7 && l.length < 80 && /\b(evaluaci[oó]n|prueba|examen|parcial|trabajo pr[aá]ctico|recuperatorio)\b/i.test(l) && !/nombre|fecha|curso|escuela|colegio|instituto/i.test(l)) || "";
    const fe = /\b(\d{1,2})\s?[/.-]\s?(\d{1,2})\s?[/.-]\s?(20\d\d|\d\d)\b/.exec(T[0]); let f = hoyIso();
    if (fe){ const x = `${fe[3].length === 2 ? "20" + fe[3] : fe[3]}-${pad2(+fe[2])}-${pad2(+fe[1])}`, d = fechaDe(x); if (+fe[2] < 13 && d.getDate() === +fe[1] && x <= hoyIso() && x.slice(0, 4) >= String(+hoyIso().slice(0, 4) - 1)) f = x; }
    FI.eval = {t:ti.replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ]+/, ""), f, eid:"", quien:[], nota:[]}; fiCurso(c);
  }
}
function fiCurso(c){
  const E = FI.eval; E.cid = c.id; E.eid = "";
  E.quien = FI.fotos.map(x => alumnoDeTexto(c, x.txt || ""));
  /* La segunda hoja de una misma evaluación no suele llevar nombre */
  E.leidos = E.quien.filter(Boolean).length;
  E.nota = FI.fotos.map(x => { const v = notaDeTexto(x.txt, maxC(c)); return v == null ? "" : String(v).replace(".", ","); });
  E.sacada = E.nota.map(Boolean);
}

/* ---------- Mostrar ---------- */
/* Las palabras que hicieron reconocer la foto, resaltadas en la foto */
function fiPistas(x){
  const P = FI.tipo === "evaluacion" && FI.eval ? [["nombre y apellido"], ["apellido y nombre"], ["nota"]] : FI_PAL[FI.tipo] || [], W = x.pal.map(p => fiN(p.t).trim()), out = [];
  if (FI.tipo === "evaluacion" && FI.eval){ const c = cdatos().cursos.find(c => c.id === FI.eval.cid), a = c && alumnosActivos(c).find(a => a.id === FI.eval.quien[FI.fotos.indexOf(x)]); if (a) fiN(a.n).trim().split(" ").filter(p => p.length > 2).forEach(p => P.push([p])); }
  P.slice().sort((a, b) => b[0].length - a[0].length).forEach(([p]) => {
    const T = p.split(" ");
    for (let i = 0; i + T.length <= W.length; i++) if (T.every((t, j) => W[i + j] === t || W[i + j] === t + "s" || W[i + j] === t + "es") && !out.some(o => i >= o.i && i < o.i + o.n)) out.push({i, n:T.length, p});
  });
  return out.map(o => { const B = x.pal.slice(o.i, o.i + o.n); return {p:o.p, t:B.map(b => b.t).join(" ").replace(/^[^\wáéíóúñÁÉÍÓÚÑ]+|[^\wáéíóúñÁÉÍÓÚÑ]+$/g, ""), b:B.map(z => z.b)}; });
}
function fiMarcas(x){
  if (!x.pal.length || FI.lee || !["programa", "libreto", "curso", "sime", "documento", "evaluacion"].includes(FI.tipo) || (FI.tipo === "documento" && FI.esc)) return "";
  const pc = (a, b) => (a / b * 100).toFixed(2) + "%";
  return fiPistas(x).flatMap(m => m.b).slice(0, 60).map(b => { const m = (b.y1 - b.y0) * 0.14; return `<i style="left:${pc(b.x0 - m, x.W)};top:${pc(b.y0 - m, x.H)};width:${pc(b.x1 - b.x0 + 2 * m, x.W)};height:${pc(b.y1 - b.y0 + 2 * m, x.H)}"></i>`; }).join("");
}
function fiHtmlFoto(){
  const x = fiSel(), n = FI.fotos.length; if (!x) return "";
  const scan = FI.tipo === "documento" && FI.esc && !FI.lee;
  return `<div class="sbf-hoja${FI.grande ? " sbf-gr" : ""}"><span class="sbf-im"><img src="${esc(scan && x.scan ? x.scan : x.url)}" alt="${n > 1 ? `Foto ${FI.i + 1} de ${n}` : "La foto elegida"}">${fiMarcas(x)}</span></div>
    ${n > 1 ? `<div class="sbf-tira" role="group" aria-label="Fotos">${FI.fotos.map((f, i) => `<button type="button" data-fi="ver" data-i="${i}" aria-label="Ver la foto ${i + 1}"${i === FI.i ? ' aria-current="true"' : ""}><img src="${esc(f.url)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
    ${FI.lee ? "" : `<div class="sbf-her"><button type="button" class="linkbtn" data-fi="grande" aria-pressed="${FI.grande}">${FI.grande ? "Achicar" : "Agrandar"}</button><button type="button" class="linkbtn" data-fi="girar">Girar</button>${window.lpRecortarFotos ? `<button type="button" class="linkbtn" data-fi="recortar">Recortar</button>` : ""}<button type="button" class="linkbtn" data-fi="quitar">Quitar</button><label class="linkbtn foto-btn">Sumar fotos<input type="file" accept="image/*,application/pdf" multiple hidden id="fi-mas"></label></div>`}`;
}
async function fiPintarFoto(){
  const F = $("fi-foto"); if (!F) return;
  const a = document.activeElement, b = a && F.contains(a) ? a.closest("[data-fi]") : null, tira = F.querySelector(".sbf-tira"), sl = tira ? tira.scrollLeft : 0;
  F.innerHTML = fiHtmlFoto();
  const t2 = F.querySelector(".sbf-tira"), cu = t2 && t2.querySelector("[aria-current]"); if (t2){ t2.scrollLeft = sl; if (cu && (cu.offsetLeft < t2.scrollLeft || cu.offsetLeft + cu.offsetWidth > t2.scrollLeft + t2.clientWidth)) t2.scrollLeft = cu.offsetLeft - t2.clientWidth / 2; }
  if (b){ const q = F.querySelector(`[data-fi="${b.dataset.fi}"]${b.dataset.i ? `[data-i="${b.dataset.i}"]` : ""}`); if (q) q.focus({preventScroll:true}); }
  fiEscaner();
}
/* La vista previa del documento se muestra como se va a guardar */
async function fiEscaner(){
  const x = fiSel(); if (!x || FI.tipo !== "documento" || !FI.esc || FI.lee || x.scan) return;
  try { x.scan = await procesarEscaner(x.f, true); } catch (e) { logSilencioso(e); return; }
  const im = document.querySelector("#fi-foto .sbf-im img"); if (im && fiSel() === x && FI.esc) im.src = x.scan;
}
function fiHtmlElegir(){
  return `<div class="sbf-gs">${FI_GRUPOS.map(([g, ks]) => `<div><h3>${g}</h3><ul>${ks.map(k => `<li><button type="button" data-fitipo="${k}"${k === FI.tipo ? ' aria-current="true"' : ""}><b>${FI_T[k][0]}</b><small>${FI_T[k][1]}</small></button></li>`).join("")}</ul></div>`).join("")}</div>`;
}
function fiHtmlInicio(){
  const T = FI.pide && FI_T[FI.pide], cam = window.matchMedia && matchMedia("(pointer:coarse)").matches;
  return `<p class="cla-res" id="fi-t0" tabindex="-1">${T ? `${T[0]}: ${T[1].charAt(0).toLowerCase()}${T[1].slice(1)}.` : "Sacale una foto a un papel y Lapacho lo lleva a su lugar."}</p>
    ${FI.aviso ? `<p class="sbf-av" role="alert">${esc(FI.aviso)}</p>` : ""}
    <div class="cur-bar">${cam ? `<label class="btn btn-primary foto-btn">Sacar una foto<input type="file" accept="image/*" capture="environment" hidden id="fi-cam"></label>` : ""}<label class="btn${cam ? "" : " btn-primary"} foto-btn">Elegir fotos o un PDF<input type="file" accept="image/*,application/pdf" multiple hidden id="fi-file"></label></div>
    ${cam ? "" : `<p class="hint">También podés arrastrarlas hasta acá o pegar una captura.</p>`}
    ${T ? "" : `<h3>Qué puede ser</h3><p class="hint">Lo reconoce por lo que dice. Si ya sabés qué es, tocalo y elegí las fotos.</p>
    <div class="sbf-gs">${FI_GRUPOS.map(([g, ks]) => `<div><h4>${g}</h4><ul>${ks.map(k => `<li><label class="foto-btn"><b>${FI_T[k][0]}</b><small>${FI_T[k][1]}</small><input type="file" accept="image/*,application/pdf" multiple hidden data-fipide="${k}" aria-label="${FI_T[k][0]}: elegir fotos"></label></li>`).join("")}</ul></div>`).join("")}</div>`}
    <p class="hint sbf-pie">Las fotos se leen en este dispositivo. ${FI.lim ? "El aviso de una capacitación y la captura del SIME los lee Claude con tu cuenta. Las listas, las evaluaciones y tus documentos nunca salen de acá." : "No se mandan a ningún lado."}</p>`;
}
function fiHtmlLee(){
  return `<p class="cla-res" id="fi-est" role="status" tabindex="-1">Leyendo la foto…</p><progress id="fi-barra" max="100" value="0" aria-label="Avance de la lectura"></progress>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-fi="parar">Parar</button></div><p class="hint">La primera vez tarda un poco más.</p>`;
}
function fiTitulo(){
  const k = FI.tipo; if (!k) return FI.falla ? "No se pudo leer la foto. Decime qué es." : "No reconocí qué es. Elegilo vos.";
  if (k === "programa" && FI.prog){
    const P = FI.prog, U = P.unidades.length, a = P.anio && (/^(\d)/.exec(fiAnio(P.anio)) || [])[1];
    return `Programa${P.materia ? ` de ${nombreMateria(P.materia)}` : ""}${a ? ` de ${a}.º año` : ""}${U ? `, con ${fiPl(U, "unidad", "unidades")}` : ""}.`;
  }
  if (k === "evaluacion" && FI.eval){ const n = FI.fotos.length; return n === 1 ? "Una evaluación para guardar." : `${n} fotos de evaluaciones para guardar.`; }
  if (k === "documento" && FI.doc) return FI.doc === "otros" ? "Un documento para tu carpeta." : `${carpNom(FI.doc)}, para tu carpeta.`;
  return FI.sug === k || k === "texto" ? FI_T[k][2] : `${FI_T[k][0]}.`;
}
const fiAnio = a => ({7:"1", 8:"2", 9:"3", 10:"4", 11:"5", 12:"6"})[a] || "";
function fiPorque(){
  if (!FI.tipo || FI.sug !== FI.tipo) return "";
  const v = [], ya = new Set(); FI.fotos.slice(0, 2).forEach(x => { const f = FI.eval; FI.eval = null; try { fiPistas(x).forEach(m => { if (!ya.has(m.p)){ ya.add(m.p); v.push([m.t.toLowerCase(), (FI_PAL[FI.tipo].find(q => q[0] === m.p) || [0, 0])[1]]); } }); } finally { FI.eval = f; } });
  const L = v.sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => `«${esc(x[0])}»`);
  return L.length ? `<p class="hint">Lo reconocí porque dice ${listaNatural(L)}.</p>` : "";
}
function fiHtmlDetalle(){
  const k = FI.tipo, n = FI.fotos.length, T = FI.fotos.map(x => x.txt || "").join("\n"), pri = (a, t, d) => `<div class="cur-bar"><button type="button" class="btn btn-primary" data-fi="${a}"${d ? " disabled" : ""}>${t}</button></div>`;
  if (k === "programa" && FI.prog) return fiHtmlPrograma();
  if (k === "evaluacion") return fiHtmlEval();
  if (k === "documento" && FI.doc != null){
    const ya = (FI.pags || []).filter(p => p.carpeta === FI.doc).length;
    return `<div class="f"><label for="fi-doc">Qué documento es</label><select id="fi-doc">${DOCS_CARP.map(d => `<option value="${esc(d.id)}"${FI.doc === d.id ? " selected" : ""}>${esc(d.n)}</option>`).join("")}</select></div>
      <label class="cond-check"><input type="checkbox" id="fi-esc"${FI.esc ? " checked" : ""}> Como escaneado, en blanco y negro</label>
      <p class="hint" id="fi-ya">${fiYa(ya)}</p>${pri("guardar-doc", "Guardar en mi carpeta")}`;
  }
  if (k === "texto") return FI.txt ? `<label class="sr-only" for="fi-txt">Texto leído de la foto</label><textarea id="fi-txt" class="lp-crece" rows="8">${esc(FI.txt)}</textarea>
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-fi="copiar">Copiar el texto</button>${window.lpLectura ? `<button type="button" class="btn" data-fi="dificultad">Ver si es difícil de leer</button>` : ""}</div>` : `<p>No encontré letras que pueda leer. Probá de nuevo con más luz y la hoja derecha, o recortá la foto para dejar solo el texto. La letra a mano casi nunca se lee bien.</p>`;
  if (k === "lista"){
    const V = cursosVigentes();
    return `<p>Leo los nombres, los revisás y los corregís antes de guardar. Las listas impresas se leen mucho mejor que las escritas a mano.</p>
      <div class="f"><label for="fi-cid">En qué curso</label><select id="fi-cid"><option value="">Un curso nuevo</option>${V.map(c => `<option value="${esc(c.id)}"${FI.cid === c.id ? " selected" : ""}>${esc(nombreCurso(c))}, ${alumnosActivos(c).length ? fiPl(alumnosActivos(c).length, "estudiante", "estudiantes") : "sin lista"}</option>`).join("")}</select></div>${pri("ir", "Leer los nombres")}`;
  }
  if (k === "hojas"){
    const hs = leerLista(HOJA_KEY, []), H = fiHoja(hs);
    return hs.length ? `<p>${H ? `Es de «${esc(H.titulo)}». ` : ""}${n === 1 ? "Leo el número de lista y las respuestas" : `Leo el número de lista y las respuestas de las ${n} hojas`}, y revisás la nota antes de cargarla.</p>${pri("ir", "Corregir")}` : `<p>Todavía no hay ninguna hoja de respuestas hecha en este dispositivo. Se arman en «Preguntas y pruebas»: elegís las preguntas y tocás «Hoja de respuestas».</p><div class="cur-bar"><button type="button" class="btn btn-primary" data-fi="preguntas">Abrir «Preguntas y pruebas»</button></div>`;
  }
  if (k === "curso"){
    const d = datosDeTexto(T), v = [d.horas && `${d.horas} horas`, d.res && `la resolución ${d.res}`, d.infod && "que es del INFoD"].filter(Boolean);
    return `<p>${v.length ? `Leí ${esc(listaNatural(v))}. ` : ""}Lapacho mira si es de tu nivel y si tiene resolución, y te dice cuánto suma.</p>${FI.lim ? `<p class="hint">La imagen la lee Claude con tu cuenta.</p>` : ""}${pri("ir", "Ver si suma puntaje")}`;
  }
  if (k === "sime"){
    let c = 0; try { c = parsearVacantes(T).length; } catch (e) { logSilencioso(e); }
    return `<p>${c && !FI.lim ? `Encontré ${fiPl(c, "cargo", "cargos")}. ` : ""}Los revisás antes de sumarlos a «Cargos disponibles».</p>${FI.lim ? `<p class="hint">Las capturas las lee Claude con tu cuenta.</p>` : ""}${pri("ir", "Cargar las vacantes")}`;
  }
  if (k === "libreto") return `<p>Con lo que dice ${n === 1 ? "la página" : `en las ${n} páginas`} se arma una clase o una secuencia, con los NAP de tu materia. Elegís la materia y el año en la pantalla que sigue.</p>${pri("ir", "Armar las clases", !T.trim())}`;
  return "";
}
function fiYa(n){ return n ? `Ya tenés ${fiPl(n, "página cargada", "páginas cargadas")} de este documento. ${FI.fotos.length === 1 ? "Esta se suma" : "Estas se suman"} al final.` : "Queda solo en este dispositivo y en tus copias de seguridad."; }
function fiHoja(hs){ const n = fiN(FI.fotos.map(x => x.txt || "").join(" ")), T = hs.filter(h => fiN(h.titulo).trim().length > 5 && n.includes(fiN(h.titulo))); return hs.find(h => n.toUpperCase().includes(` ${codHoja(h)} `)) || (T.length === 1 ? T[0] : null); }
function fiHtmlPrograma(){
  const P = FI.prog;
  return `<div class="cfg-grid"><div class="f"><label for="fi-mat">Espacio curricular</label><select id="fi-mat">${opcMaterias(P.materia)}</select></div><div class="f"><label for="fi-anio">Año</label><select id="fi-anio">${opcAnios(P.anio)}</select></div></div>
    ${P.unidades.length ? `<p class="hint">Revisá las unidades: corregí lo que se haya leído mal. Cada contenido va en un renglón.</p><ol class="sbf-un">${P.unidades.map((u, i) => `<li><div class="sbf-ut"><input data-fiu="${i}" value="${esc(u.t)}" aria-label="Título de la unidad ${i + 1}"><button type="button" class="linkbtn" data-fi="quitar-u" data-i="${i}" aria-label="Quitar la unidad ${i + 1}">Quitar</button></div><textarea data-fic="${i}" class="lp-crece" rows="${Math.min(8, Math.max(2, u.c.split("\n").length))}" aria-label="Contenidos de la unidad ${i + 1}" placeholder="Sin contenidos, se completan con el diseño curricular">${esc(u.c)}</textarea></li>`).join("")}</ol>`
    : `<p>No encontré las unidades. Las busco por títulos como «Unidad 1» o «Eje 2». Si la foto está cortada u oscura, sacá otra; también podés escribirlas acá o armar la planificación con los saberes del diseño curricular.</p>`}
    ${P.unidades.length < 8 ? `<button type="button" class="linkbtn" data-fi="sumar-u">Agregar una unidad</button>` : ""}
    <div class="cur-bar"><button type="button" class="btn btn-primary" data-fi="armar-anual">Armar la planificación anual</button>${FI.lim ? `<button type="button" class="btn" data-fi="claude">Leerlo de nuevo con Claude</button>` : ""}</div>
    <p class="hint">Empieza una planificación nueva: la que tenés abierta queda guardada. Después, cada unidad se abre como secuencia, con sus clases.${FI.lim ? " Con Claude, la foto se manda con tu cuenta." : ""}</p>`;
}
function fiEvPrev(c, aid){ const E = FI.eval, v = E.eid && E.eid !== "nueva" && aid ? ((c.notas || {})[aid] || {})[E.eid] : ""; return v == null ? "" : String(v); }
/* Lo que se dice de cada evaluación: si falta el nombre, si la nota está mal o si ya hay otra cargada */
function fiEvAviso(c, i){
  const E = FI.eval, a = E.quien[i], v = (E.nota[i] || "").trim(), p = fiEvPrev(c, a);
  if (E.eid && v && !notaOk(c, v)) return ["mal", `La nota tiene que estar entre 0 y ${coma(maxC(c))}.`];
  if (!a) return ["mal", "Elegí de quién es."];
  if (a === "no") return ["", "No se guarda."];
  if (E.eid && v){
    const j = E.quien.findIndex((q, z) => q === a && (E.nota[z] || "").trim());
    if (j < i) return ["", "La nota va una sola vez: queda la de la primera foto."];
    if (p !== "" && aNumC(p) !== aNumC(v)) return ["mal", `Ya tiene ${esc(p)} en Notas y no se cambia.`];
    if (E.sacada[i]) return ["", "La nota se leyó de la foto: revisala."];
  }
  return ["", ""];
}
function fiHtmlEval(){
  const D = cdatos(), E = FI.eval;
  if (!D.cursos.length || !E) return `<p>Para guardar cada evaluación en la carpeta de su estudiante hace falta el curso con su lista.</p><div class="cur-bar"><button type="button" class="btn btn-primary" data-fi="crear-curso">Crear el curso</button></div>`;
  const c = D.cursos.find(x => x.id === E.cid) || cursoSel(), al = alumnosActivos(c), n = FI.fotos.length, V = cursosVigentes(), cs = V.includes(c) ? V : D.cursos, ps = c.periodos.map((_, p) => [p, evalsDe(c, p)]).filter(x => x[1].length);
  if (!al.length) return `<div class="f"><label for="fi-cur">Curso</label><select id="fi-cur">${cs.map(x => `<option value="${esc(x.id)}"${x.id === c.id ? " selected" : ""}>${esc(nombreCurso(x))}</option>`).join("")}</select></div><p>Este curso todavía no tiene la lista de estudiantes. Cargala y después volvé: las fotos te esperan acá mientras no cierres Lapacho.</p><div class="cur-bar"><button type="button" class="btn btn-primary" data-fi="crear-curso">Cargar la lista</button></div>`;
  return `<div class="cfg-grid"><div class="f"><label for="fi-cur">Curso</label><select id="fi-cur">${cs.map(x => `<option value="${esc(x.id)}"${x.id === c.id ? " selected" : ""}>${esc(nombreCurso(x))}</option>`).join("")}</select></div>
    <div class="f"><label for="fi-eid">Notas</label><select id="fi-eid"><option value="">No cargar notas</option><option value="nueva"${E.eid === "nueva" ? " selected" : ""}>Cargarlas en una evaluación nueva</option>${ps.map(([p, L]) => `<optgroup label="${esc(cap(nombrePeriodo(c, p)))}">${L.map(e => `<option value="${esc(e.id)}"${E.eid === e.id ? " selected" : ""}>${esc(e.t)}${e.f ? `, ${dm(fechaDe(e.f))}` : ""}</option>`).join("")}</optgroup>`).join("")}</select></div>
    <div class="f"><label for="fi-t">Nombre de la evaluación</label><input id="fi-t" placeholder="Ej.: Evaluación de cinemática" value="${esc(E.t)}" autocomplete="off"></div>
    <div class="f"><label for="fi-f">Fecha</label><input id="fi-f" type="date" value="${esc(E.f)}"></div></div>
    <p>${E.leidos === n ? (n === 1 ? "Leí el nombre. Fijate que sea quien corresponde." : "Leí el nombre en todas. Fijate que cada una sea de quien corresponde.") : E.leidos ? `Leí el nombre en ${E.leidos} de ${n}. Completá las que faltan.` : "No pude leer los nombres: escritos a mano, casi nunca se leen."}</p>
    ${n > 1 ? `<div class="cur-bar"><button type="button" class="btn btn-sm" data-fi="orden">${E.leidos ? "Completar por orden de lista" : "Asignar por orden de lista"}</button></div>` : ""}
    <ol class="sbf-ev">${FI.fotos.map((x, i) => `<li data-fie="${i}"><button type="button" class="sbf-mi" data-fi="ver" data-i="${i}" aria-label="Ver la foto ${i + 1}"><img src="${esc(x.url)}" alt="" loading="lazy"></button>
      <div class="sbf-q${E.eid ? " sbf-qn" : ""}"><select data-fia="${i}" aria-label="De quién es la foto ${i + 1}" aria-describedby="fi-av${i}"><option value="">Elegí</option>${i ? `<option value="igual">Es otra hoja de la anterior</option>` : ""}${al.map(a => `<option value="${esc(a.id)}"${E.quien[i] === a.id ? " selected" : ""}>${esc(a.n)}</option>`).join("")}<option value="no"${E.quien[i] === "no" ? " selected" : ""}>No guardar esta foto</option></select>
      ${E.eid ? `<input data-fin="${i}" inputmode="decimal" value="${esc(E.nota[i])}" placeholder="Nota" aria-label="Nota de la foto ${i + 1}" aria-describedby="fi-av${i}" autocomplete="off">` : ""}<small id="fi-av${i}"></small></div></li>`).join("")}</ol>
    <p id="fi-ev-pie" role="status"></p>
    <div class="cur-bar"><button type="button" class="btn btn-primary" data-fi="guardar-ev">Guardar</button></div>
    <p class="hint">Quedan en Mi curso, en «Familias», en la página de cada estudiante. Solo en este dispositivo.</p>`;
}
function fiPintarEval(){
  const E = FI.eval; if (!E || !$("fi-ev-pie")) return;
  const c = cdatos().cursos.find(x => x.id === E.cid); if (!c) return;
  FI.fotos.forEach((x, i) => { const [k, t] = fiEvAviso(c, i), s = $(`fi-av${i}`); if (s){ s.innerHTML = t; s.className = k ? "mal" : ""; } });
  const g = E.quien.filter(q => q && q !== "no").length, falta = E.quien.filter(q => !q).length;
  $("fi-ev-pie").textContent = falta ? `${falta === 1 ? "Falta elegir de quién es 1 foto" : `Falta elegir de quién son ${falta} fotos`}.` : g ? `Se ${g === 1 ? "guarda 1 foto" : `guardan ${g} fotos`}, de ${fiPl(new Set(E.quien.filter(q => q !== "no")).size, "estudiante", "estudiantes")}.` : "No hay ninguna para guardar.";
}
function renderFotoIA(){
  const P = $("fi-panel");
  if (!FI.fotos.length){ P.innerHTML = FI.lee ? fiHtmlLee() : fiHtmlInicio(); return; }
  P.innerHTML = `<div class="sbf"><div class="sbf-f" id="fi-foto">${fiHtmlFoto()}</div><div class="sbf-d">${FI.lee ? fiHtmlLee() : `
    <p class="cla-res" id="fi-t0" tabindex="-1">${esc(fiTitulo())}</p>${fiPorque()}${FI.aviso ? `<p class="sbf-av" role="alert">${esc(FI.aviso)}</p>` : ""}
    ${FI.falla ? `<p class="sbf-av">No se pudo leer el texto de ${FI.fotos.length === 1 ? "la foto" : "alguna foto"}. ${navigator.onLine === false ? "La primera vez hace falta conexión para bajar el lector." : "Probá de nuevo con «Girar» o «Recortar», o completá a mano."}</p>` : ""}
    ${FI.tipo ? `${fiHtmlDetalle()}<details class="sbf-otra"><summary>Es otra cosa</summary>${fiHtmlElegir()}</details>` : fiHtmlElegir()}
    <button type="button" class="linkbtn" data-fi="otra">Empezar con otras fotos</button>`}</div></div>`;
  if (!FI.lee){ fiPintarEval(); fiEscaner(); }
}

/* ---------- Guardar y llevar a su lugar ---------- */
function fiCerrar(){ const f = FI.fotos.map(x => x.f), t = FI.fotos.map(x => x.txt || ""); fiVaciar(); cerrarDialogo("fotoia"); return {f, t}; }
async function fiIr(){
  const k = FI.tipo;
  if (k === "lista"){ const cid = FI.cid, {f} = fiCerrar(); await listaDesdeSubirFoto(f, cid); return; }
  if (k === "hojas"){ const H = fiHoja(leerLista(HOJA_KEY, [])); if (H && !CR.res.length) CR.hoja = H.id; const {f} = fiCerrar(); abrirCorregir(); if ($("corregir").open) await procesarHojas(f); return; }
  if (k === "libreto"){
    const n = FI.fotos.length, nom = (FI.fotos[0].o || {}).name || "", {t} = fiCerrar();
    if (!LB.cfg) LB.cfg = lbCfgInicial();
    abrirDialogo("libreto"); await lbCargar(lbLineasTexto(t.join("\n")), n > 1 ? "fotos del libreto" : nom, "foto"); return;
  }
  if (k === "sime"){ const {f, t} = fiCerrar(); await abrirCargos(); await procesarCapturas(f, t.join("\n").trim()); return; }
  if (k === "curso"){
    const {f, t} = fiCerrar(); abrirCapac("suma"); let r = {txt:t.join("\n").trim()};
    try { if (await puedeVerImagenes()) r = await leerCursoCaptura(f.slice(0, 3)); } catch (e) { logSilencioso(e); }
    CP.chk = {...r, ...datosDeTexto(r.txt), nombre:r.nombre || "", inst:r.inst || "", cierre:r.cierre || "", url:r.url || ""}; renderCapac();
  }
}
async function fiClaude(){
  const n = ++FI.n, e = $("fi-panel").querySelector('[data-fi="claude"]'); if (e){ e.disabled = true; e.textContent = "Claude está leyendo…"; }
  let r = null; try { r = await caps.sample.json(PROMPT_PROGRAMA, {images:FI.fotos.slice(0, (FI.lim || {}).maxCount || 5).map(x => x.f), modelTier:"default", cache:false}); } catch (err) { logSilencioso(err); }
  if (n !== FI.n) return;
  if (r && Array.isArray(r.unidades) && r.unidades.length){
    const m = materiaDeTexto(`Materia: ${r.materia || ""}\n${r.anio || ""}`);
    FI.prog = {materia:m.materia || FI.prog.materia, anio:m.anio || FI.prog.anio, unidades:r.unidades.slice(0, 8).map((u, i) => ({t:String((u || {}).titulo || `Unidad ${i + 1}`), c:[].concat((u || {}).contenidos || []).map(String).slice(0, 20).join("\n")}))};
  } else toast("Claude no pudo leer el programa ahora. Quedó lo que leyó Lapacho.");
  renderFotoIA();
}
function armarAnualDesdePrograma(){
  const P = FI.prog, U = P.unidades.filter(u => u.t.trim() || u.c.trim());
  if (!P.materia || !P.anio){ const s = $(P.materia ? "fi-anio" : "fi-mat"); toast(P.materia ? "Elegí el año." : "Elegí el espacio curricular."); s.focus(); return; }
  fiCerrar();
  $("btn-nueva").click(); setModo("anual"); state.edited = {};
  lbSet("materia", P.materia); lbSet("anio", P.anio);
  /* El curso, solo si hay uno que corresponda: antes quedaba el de la planificación abierta */
  const C = cursosVigentes().filter(c => c.materia === P.materia && String(c.anio) === P.anio);
  lbSet("curso", C.length === 1 ? C[0].curso || "" : ""); if (C.length === 1 && C[0].escuela) lbSet("institucion", C[0].escuela);
  if (U.length){
    lbSet("nunidades", String(Math.max(2, Math.min(8, U.length))), true);
    U.slice(0, 8).forEach((u, i) => {
      const L = u.c.split("\n").map(x => x.replace(/^[\s\-•*]+/, "").trim()).filter(Boolean);
      lbSet(`an${i + 1}_t`, `Unidad ${i + 1}: ${u.t.replace(/^unidad\s*\d+\s*:?\s*/i, "").trim() || "sin título"}`, true);
      if (L.length) lbSet(`an${i + 1}_s`, L.map(x => "• " + x).join("\n"), true);
    });
  }
  refresh(); save();
  if (document.querySelector(".app.nav-app")) irSeccion("plan"); else irDesk("plan");
  setView("form"); window.scrollTo({top:0});
  toast("La planificación anual quedó armada con el programa. Cada unidad se abre como secuencia, con sus clases.", {label:"Abrir la unidad 1", fn:() => abrirUnidad(1)});
}
async function guardarEvalFotos(){
  const E = FI.eval, c = cdatos().cursos.find(x => x.id === E.cid); if (!c) return;
  const falta = E.quien.findIndex(q => !q);
  if (falta >= 0){ toast(`Elegí de quién es la foto ${falta + 1}, o «No guardar esta foto».`); const s = document.querySelector(`[data-fia="${falta}"]`); if (s) s.focus(); return; }
  const mala = E.eid ? E.nota.findIndex((v, i) => E.quien[i] !== "no" && v.trim() && !notaOk(c, v)) : -1;
  if (mala >= 0){ toast(`Revisá la nota de la foto ${mala + 1}.`); const s = document.querySelector(`[data-fin="${mala}"]`); if (s) s.focus(); return; }
  const L = E.quien.map((q, i) => i).filter(i => E.quien[i] !== "no"); if (!L.length){ toast("No hay ninguna foto para guardar."); return; }
  const f = /^\d{4}-\d\d-\d\d$/.test(E.f) ? E.f : hoyIso(), t = E.t.trim() || "Evaluación", nueva = E.eid === "nueva", eid = nueva ? nuevoIdC("e") : E.eid, ids = [], mal = [], cid = c.id;
  for (const i of L){
    const id = nuevoIdC("f");
    try { await fotoPut({id, cid, f, data:await achicarFoto(FI.fotos[i].f), ts:Date.now() + i, aid:E.quien[i], cat:"prueba", t, ...(eid ? {eid} : {})}); ids.push(id); } catch (e) { logSilencioso(e); mal.push(i); }
  }
  const puestas = [];
  if (eid && ids.length){
    if (nueva) c.evals = [...(c.evals || []), {id:eid, t, f, p:periodoDe(c, f)}];
    c.notas = c.notas || {};
    L.forEach(i => { const a = E.quien[i], v = E.nota[i].trim(); if (!v || mal.includes(i)) return; const N = c.notas[a] = c.notas[a] || {}; if (N[eid] == null || N[eid] === ""){ N[eid] = v.replace(".", ","); puestas.push([a, N[eid]]); } });
    cguardar();
  }
  const deshacer = {label:"Deshacer", fn:async () => {
    for (const id of ids) try { await fotoDel(id); } catch (e) { logSilencioso(e); }
    const k = cdatos().cursos.find(x => x.id === cid);
    if (k && eid){ puestas.forEach(([a, v]) => { if (k.notas[a] && k.notas[a][eid] === v) delete k.notas[a][eid]; }); if (nueva && !Object.values(k.notas || {}).some(N => N && N[eid] != null && N[eid] !== "")) k.evals = k.evals.filter(e => e.id !== eid); cguardar(); }
    if ($("micurso").open) reCur(); toast("Listo: se sacaron las fotos y las notas que se habían guardado.");
  }};
  const msj = `${fiPl(ids.length, "foto guardada", "fotos guardadas")}${puestas.length ? ` y ${fiPl(puestas.length, "nota cargada", "notas cargadas")}` : ""} en ${nombreCurso(c)}.`;
  if (mal.length){
    /* Las que no entraron quedan en pantalla; las demás ya no se repiten */
    if (nueva && ids.length) E.eid = eid;
    const q = new Set(mal); FI.fotos.forEach((x, i) => { if (!q.has(i)) URL.revokeObjectURL(x.url); });
    ["quien", "nota", "sacada"].forEach(k => { E[k] = E[k].filter((_, i) => q.has(i)); }); FI.fotos = FI.fotos.filter((_, i) => q.has(i)); FI.i = 0; E.leidos = E.quien.length;
    FI.aviso = `No se ${mal.length === 1 ? "pudo guardar 1 foto" : `pudieron guardar ${mal.length} fotos`}: puede que no quede espacio en el dispositivo. ${mal.length === 1 ? "Es la que sigue" : "Son las que siguen"} acá.`;
    renderFotoIA(); if (ids.length) toast(msj, deshacer); return;
  }
  fiCerrar(); if ($("micurso").open) reCur();
  toast(msj, deshacer);
}
async function guardarDocFotos(){
  const id = FI.doc, ids = [], n = FI.fotos.length;
  try { for (let i = 0; i < n; i++){ const k = nuevoIdC("cp"); await fotoPut({id:k, carpeta:id, data:await procesarEscaner(FI.fotos[i].f, FI.esc), f:hoyIso(), ts:Date.now() + i}); ids.push(k); } }
  catch (e) {
    for (const k of ids) try { await fotoDel(k); } catch (err) { logSilencioso(err); }
    FI.aviso = "No se pudo guardar: puede que no quede espacio en el dispositivo. No se guardó ninguna página."; renderFotoIA(); return;
  }
  fiCerrar(); CP2.tab = "docs"; await abrirCarpeta(); renderTuDia();
  toast(`${carpNom(id)}: ${fiPl(n, "página guardada", "páginas guardadas")}.`, {label:"Deshacer", fn:async () => { for (const k of ids) try { await fotoDel(k); } catch (e) { logSilencioso(e); } if ($("carpeta").open) renderCarpeta(); renderTuDia(); toast("Listo: se sacó de tu carpeta."); }});
}
/* Después de girar o recortar, se vuelve a leer esa foto; lo que ya se corrigió de las demás queda */
async function fiReleer(x){
  const n = ++FI.n, i = FI.fotos.indexOf(x), E = FI.eval;
  const lee = !["lista", "hojas", "documento"].includes(FI.tipo); if (!lee && FI.tipo) { fiPintarFoto(); return; }
  if (!FI.tipo){ await fiReconocer(n); return; }
  FI.lee = true; renderFotoIA(); await fiLeerLo([i], n); if (n !== FI.n) return;
  FI.lee = false; FI.i = i; fiSoltar();
  if (E){ const c = cdatos().cursos.find(q => q.id === E.cid); if (c){ if (!E.quien[i]) E.quien[i] = alumnoDeTexto(c, x.txt || ""); if (!E.nota[i]){ const v = notaDeTexto(x.txt, maxC(c)); if (v != null){ E.nota[i] = String(v).replace(".", ","); E.sacada[i] = true; } } E.leidos = E.quien.filter(q => q && q !== "no").length; } }
  else { fiOlvidar(); await fiPreparar(); }
  renderFotoIA(); const h = $("fi-t0"); if (h) h.focus({preventScroll:true});
}
async function fiAccion(a){
  const k = a.dataset.fi, i = +a.dataset.i;
  if (k === "otra"){ fiVaciar(); renderFotoIA(); $("fi-t0").focus(); return; }
  if (k === "parar"){ FI.n++; FI.pend = null; FI.lee = false; fiSoltar(); if (FI.fotos.length){ FI.fotos.forEach(x => { if (x.txt == null) x.txt = ""; }); if (FI.tipo) await fiPreparar(); FI.i = 0; } renderFotoIA(); const h = $("fi-t0"); if (h) h.focus(); return; }
  if (k === "ver"){ FI.i = i; await fiPintarFoto(); if (a.classList.contains("sbf-mi")){ FI.grande = true; fiPintarFoto(); $("fi-foto").scrollIntoView({block:"start"}); } return; }
  if (k === "grande"){ FI.grande = !FI.grande; fiPintarFoto(); return; }
  if (k === "girar"){ const x = fiSel(); try { fiCambiar(x, await fiNormal(x.f, 1)); } catch (e) { logSilencioso(e); return; } if (FI.tipo === "evaluacion") { x.txt = ""; fiPintarFoto(); const m = document.querySelector(`.sbf-mi[data-i="${FI.i}"] img`); if (m) m.src = x.url; } else await fiReleer(x); return; }
  if (k === "recortar"){ const x = fiSel(), [f] = await window.lpRecortarFotos([x.f], true); if (!f || f === x.f || !FI.fotos.includes(x)) return; try { fiCambiar(x, await fiNormal(f)); } catch (e) { logSilencioso(e); return; } await fiReleer(x); return; }
  if (k === "quitar"){
    const z = FI.i, x = fiSel(), E = FI.eval, g = E && ["quien", "nota", "sacada"].map(q => E[q][z]); FI.fotos.splice(z, 1); if (E) ["quien", "nota", "sacada"].forEach(q => E[q].splice(z, 1));
    FI.i = Math.max(0, Math.min(z, FI.fotos.length - 1)); const p = FI.prog, t = FI.txt; if (FI.tipo === "texto") FI.txt = null; if (FI.fotos.length) await fiPreparar(); renderFotoIA();
    const n = FI.n; toast("Foto quitada.", {label:"Deshacer", fn:() => { if (n !== FI.n) return; FI.fotos.splice(z, 0, x); if (E && FI.eval === E) ["quien", "nota", "sacada"].forEach((q, j) => E[q].splice(z, 0, g[j])); FI.prog = p; FI.txt = t; FI.i = z; renderFotoIA(); }}); return;
  }
  if (k === "quitar-u"){ const u = FI.prog.unidades.splice(i, 1)[0], P = FI.prog; renderFotoIA(); const s = $("fi-panel").querySelector(`[data-fiu="${Math.min(i, P.unidades.length - 1)}"]`) || $("fi-t0"); s.focus(); toast("Unidad quitada.", {label:"Deshacer", fn:() => { if (FI.prog === P){ P.unidades.splice(i, 0, u); renderFotoIA(); } }}); return; }
  if (k === "sumar-u"){ FI.prog.unidades.push({t:"", c:""}); renderFotoIA(); $("fi-panel").querySelector(`[data-fiu="${FI.prog.unidades.length - 1}"]`).focus(); return; }
  if (k === "orden"){
    const c = cdatos().cursos.find(x => x.id === FI.eval.cid), E = FI.eval, ya = new Set(E.quien), L = alumnosActivos(c).map(q => q.id).filter(q => !ya.has(q)); let puso = 0;
    E.quien = E.quien.map(q => q || (L.length ? (puso++, L.shift()) : "")); renderFotoIA(); const b = $("fi-panel").querySelector('[data-fi="orden"]'); if (b) b.focus();
    toast(puso ? "Asignadas en el orden de la lista. Fijate que cada una sea de quien corresponde." : "No quedaba ninguna por asignar."); return;
  }
  if (k === "copiar"){ const t = $("fi-txt").value; try { await navigator.clipboard.writeText(t); toast("Texto copiado."); } catch (e) { toast(copyTextFallback(t) ? "Texto copiado." : "No se pudo copiar. Seleccioná el texto y copialo a mano."); } return; }
  if (k === "dificultad"){ const t = $("fi-txt").value; cerrarDialogo("fotoia"); window.lpLectura(t); return; }
  if (k === "crear-curso"){ const c = FI.eval && cdatos().cursos.find(x => x.id === FI.eval.cid); FI.eval = null; cerrarDialogo("fotoia"); if (c) cdatos().sel = c.id; await abrirMiCurso("config"); if (c && $("micurso").open) cfdAbrir("lista"); return; }
  if (k === "preguntas"){ cerrarDialogo("fotoia"); $("btn-preg").click(); return; }
  if (k === "armar-anual"){ armarAnualDesdePrograma(); return; }
  a.disabled = true;
  try { if (k === "ir") await fiIr(); else if (k === "claude") await fiClaude(); else if (k === "guardar-ev") await guardarEvalFotos(); else if (k === "guardar-doc") await guardarDocFotos(); }
  finally { a.disabled = false; }
}
function bindFotoIA(){
  const D = $("fotoia");
  D.addEventListener("change", async e => {
    const t = e.target, E = FI.eval;
    if (t.type === "file"){ const fs = [...(t.files || [])], p = t.dataset.fipide || ""; t.value = ""; if (fs.length) await fiTraer(fs, p); return; }
    if (t.id === "fi-mat"){ FI.prog.materia = t.value; $("fi-t0").textContent = fiTitulo(); return; }
    if (t.id === "fi-anio"){ FI.prog.anio = t.value; $("fi-t0").textContent = fiTitulo(); return; }
    if (t.id === "fi-doc"){ FI.doc = t.value; $("fi-t0").textContent = fiTitulo(); $("fi-ya").textContent = fiYa((FI.pags || []).filter(p => p.carpeta === FI.doc).length); return; }
    if (t.id === "fi-esc"){ FI.esc = t.checked; fiPintarFoto(); return; }
    if (t.id === "fi-cid"){ FI.cid = t.value; return; }
    if (!E) return;
    if (t.id === "fi-cur"){ const c = cdatos().cursos.find(x => x.id === t.value); if (c){ fiCurso(c); renderFotoIA(); $("fi-cur").focus(); } return; }
    if (t.id === "fi-eid"){ E.eid = t.value; const c = cdatos().cursos.find(x => x.id === E.cid), v = c && (c.evals || []).find(x => x.id === E.eid); if (v){ E.t = v.t; if (v.f) E.f = v.f; } renderFotoIA(); $("fi-eid").focus(); return; }
    if (t.id === "fi-f"){ E.f = t.value; return; }
    if (t.dataset.fia != null){ const i = +t.dataset.fia; if (t.value === "igual"){ E.quien[i] = E.quien[i - 1] && E.quien[i - 1] !== "no" ? E.quien[i - 1] : ""; t.value = E.quien[i]; if (!t.value) toast("Primero elegí de quién es la foto anterior."); } else E.quien[i] = t.value; if (FI.i !== i){ FI.i = i; } fiPintarFoto(); fiPintarEval(); }
  });
  D.addEventListener("input", e => {
    const t = e.target, P = FI.prog, E = FI.eval;
    if (t.dataset.fiu != null && P) P.unidades[+t.dataset.fiu].t = t.value;
    else if (t.dataset.fic != null && P) P.unidades[+t.dataset.fic].c = t.value;
    else if (t.id === "fi-txt") FI.txt = t.value;
    else if (t.id === "fi-t" && E) E.t = t.value;
    else if (t.dataset.fin != null && E){ E.nota[+t.dataset.fin] = t.value; E.sacada[+t.dataset.fin] = false; fiPintarEval(); }
  });
  D.addEventListener("click", async e => {
    const tp = e.target.closest("[data-fitipo]"); if (tp){ await fiElegir(tp.dataset.fitipo); return; }
    const a = e.target.closest("[data-fi]"); if (a) await fiAccion(a);
  });
  /* En la compu: arrastrar las fotos o pegar una captura */
  const suelta = fs => { fs = [...(fs || [])].filter(f => /^image\/|pdf$/i.test(f.type)); if (fs.length && !FI.lee) fiTraer(fs); return fs.length; };
  D.addEventListener("dragover", e => { if (e.dataTransfer && [...e.dataTransfer.types].includes("Files")){ e.preventDefault(); D.classList.add("sbf-cae"); } });
  D.addEventListener("dragleave", e => { if (!D.contains(e.relatedTarget)) D.classList.remove("sbf-cae"); });
  D.addEventListener("drop", e => { D.classList.remove("sbf-cae"); if (e.dataTransfer && e.dataTransfer.files.length){ e.preventDefault(); suelta(e.dataTransfer.files); } });
  D.addEventListener("paste", e => { if (e.clipboardData && e.clipboardData.files.length && suelta(e.clipboardData.files)) e.preventDefault(); });
  /* Al cerrar se deja de leer, pero las fotos quedan en memoria para seguir */
  D.addEventListener("close", () => { if (FI.lee){ FI.n++; FI.lee = false; FI.corto = true; fiSoltar(); }
    /* Si se abrió otra pantalla en su lugar («Mi carpeta digital»…), el aviso con «Deshacer» va con ella y no queda tapado */
    setTimeout(avisoArriba, 0); });
  $("btn-fotoia").addEventListener("click", async () => { if (!(await exigirPIN())) return; abrirFotoIA(); });
  $("cur-panel").addEventListener("click", e => { if (e.target.closest("[data-fiev]")) abrirFotoIA("evaluacion"); });
}

