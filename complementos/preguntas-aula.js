/* Lapacho: jugar y compartir las preguntas del banco (desde la versión 152 aligerada).
   Suma en «Preguntas y pruebas» una parte «Jugar y compartir» con tres cosas:
   - Jugar en el aula: un juego por equipos para proyectar, con las preguntas del banco del docente.
     El docente elige cuántos equipos juegan y cuánto tiempo hay por pregunta; los estudiantes no
     necesitan cuentas ni celulares. Funciona sin conexión.
   - Llevar a Google Forms o Classroom: Google Forms no importa archivos de preguntas, así que Lapacho ofrece
     (1) un script de Google Apps Script que arma el cuestionario con las respuestas correctas y los puntajes
     (FormApp, documentación oficial de Google), que después se adjunta a una tarea de Classroom;
     (2) el texto de las preguntas, para pegar o para «Ayudame a crear» de Gemini en Forms; y
     (3) una planilla CSV.
   - Pegar preguntas de la IA: lee preguntas escritas con el formato que pide «Pedidos a la IA»
     (1. Enunciado / a) Opción / Respuesta: b) y las suma al banco.
   Usa las preguntas marcadas; si no hay ninguna marcada, usa todo el banco.
   No guarda datos nuevos: el banco sigue en planificador-preguntas-v1.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. Si la app cambia y no
   encuentra lo que usa (PRUEBA, PREG_KEY, pantallaGrande…), no muestra nada. */
(function(){
  "use strict";
  const listo = () => typeof PRUEBA === "object" && typeof PREG_KEY === "string" && typeof leerLista === "function" && typeof guardarLista === "function" && typeof pantallaGrande === "function" && document.getElementById("preg");
  if (!listo()) return;
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = (m, a) => { try { if (typeof toast === "function") toast(m, a); } catch (e) {} };
  const v = id => { try { return typeof val === "function" ? String(val(id) || "").trim() : ""; } catch (e) { return ""; } };
  const $id = id => document.getElementById(id);
  const LETRAS = "ABCDEFGH";

  /* ---------- qué preguntas se usan ---------- */
  function elegidas(){
    const l = leerLista(PREG_KEY, []);
    const sel = (PRUEBA.sel || []).map(id => l.find(x => x.id === id)).filter(Boolean);
    return {qs: sel.length ? sel : l, todas: !sel.length, total: l.length};
  }
  window.lpPreguntasElegidas = elegidas;
  const puntos = q => { const n = parseFloat(String(q.pts || "").replace(",", ".")); return n > 0 ? n : 1; };
  const opciones = q => q.tipo === "mc" ? (q.op || []) : q.tipo === "vf" ? ["Verdadero", "Falso"] : [];
  const correcta = q => q.tipo === "mc" ? +q.ok : q.tipo === "vf" ? (q.ok === "F" ? 1 : 0) : -1;
  /* La explicación de la pregunta (campo `r` del banco), sin repetir la respuesta correcta que ya se muestra. La usa también la ruleta. */
  function explicacion(q){
    let r = String(q && q.r || "").trim();
    if (!r) return "";
    const op = opciones(q)[correcta(q)];
    if (q.tipo === "mc" && op && r.startsWith(`${op}. `)) r = r.slice(String(op).length + 2);
    else if (q.tipo === "vf") r = r.replace(/^(es )?(falsa|falso|verdadera|verdadero)[.:]\s+/i, "");
    return r.trim();
  }
  window.lpExplicacion = q => {
    const r = explicacion(q);
    return r ? `<div class="lp-porque"><p><b>${opciones(q).length ? "Por qué:" : "Resolución esperada:"}</b> ${esc(r)}</p></div>` : "";
  };
  const tituloPrueba = () => { const t = $id("pr-tit") ? $id("pr-tit").value.trim() : ""; return t || `Preguntas${v("tema") ? " de " + v("tema") : ""}`; };

  /* ================= juego por equipos ================= */
  const J = {qs: [], i: 0, pts: [], ac: new Set(), res: [], seg: 60, fase: "equipos", fin: 0, tm: 0};
  const TIEMPOS = [[30, "30 segundos"], [60, "1 minuto"], [120, "2 minutos"], [0, "Sin reloj"]];

  function tablero(){ return J.pts.length ? `<ul class="pi-tab">${J.pts.map((p, k) => `<li>Equipo ${k + 1}: <b>${String(p).replace(".", ",")}</b></li>`).join("")}</ul>` : ""; }
  function html(){
    const N = J.qs.length;
    if (J.fase === "equipos") return `<h2>Juego de preguntas</h2><p>¿Cuántos equipos juegan?</p><div class="pi-ctrl">${[2, 3, 4, 5, 6].map(n => `<button type="button" class="btn" data-lpj="eq" data-lpjn="${n}">${n} equipos</button>`).join("")}</div>`;
    if (J.fase === "tiempo") return `<h2>Juego de preguntas</h2><p>¿Cuánto tiempo tienen para cada pregunta?</p><div class="pi-ctrl">${TIEMPOS.map(([s, t]) => `<button type="button" class="btn" data-lpj="tiempo" data-lpjs="${s}">${t}</button>`).join("")}</div><p class="pi-sub">${N} ${N === 1 ? "pregunta" : "preguntas"}. Cada respuesta correcta suma los puntos de la pregunta, o 1 si no tiene puntaje.</p>`;
    if (J.fase === "fin"){
      const max = Math.max(...J.pts), gan = J.pts.map((p, k) => p === max ? k + 1 : 0).filter(Boolean);
      return `<h2>Resultados</h2>${tablero()}<p>${!max ? "Ningún equipo sumó puntos esta vez." : gan.length > 1 ? `Empate entre los equipos ${gan.slice(0, -1).join(", ")} y ${gan[gan.length - 1]}.` : `Ganó el equipo ${gan[0]}.`}</p>${costaron()}<div class="pi-ctrl"><button type="button" class="btn btn-primary" data-lpj="salir">Salir</button></div>`;
    }
    const q = J.qs[J.i], rev = J.fase === "revela", op = opciones(q), ok = correcta(q);
    let h = `<p class="pi-n">Pregunta ${J.i + 1} de ${N}${q.pts ? ` · ${esc(q.pts)} ${puntos(q) === 1 ? "punto" : "puntos"}` : ""}</p>${tablero()}<h2 class="pi-q">${esc(q.e)}</h2>`;
    if (op.length) h += `<ol class="pi-op">${op.map((o, j) => `<li class="${rev ? (j === ok ? "pi-ok" : "pi-no") : ""}"><b>${LETRAS[j] || j + 1}</b><span>${esc(o)}</span></li>`).join("")}</ol>`;
    if (!rev){
      h += `<p>Cada equipo discute y anota su respuesta.</p>${J.seg ? `<p class="pi-reloj" id="lpj-reloj" aria-live="off">${Math.floor(J.seg / 60)}:${String(J.seg % 60).padStart(2, "0")}</p>` : ""}<div class="pi-ctrl"><button type="button" class="btn btn-primary" data-lpj="revela">${op.length ? "Mostrar la respuesta" : "Terminar la ronda"}</button></div>`;
    } else {
      if (op.length) h += `<p class="pi-sub">Respuesta correcta: <b>${LETRAS[ok] || ""}</b> ${esc(op[ok] || "")}</p>`;
      else h += `<p class="pi-sub">Es una pregunta abierta: escuchá a cada equipo y marcá los que respondieron bien.</p>`;
      h += window.lpExplicacion(q);
      h += `<div class="pi-ctrl"><span class="pi-lbl">¿Qué equipos acertaron?</span>${J.pts.map((_, k) => `<button type="button" class="btn" data-lpj="acerto" data-lpjk="${k}" aria-pressed="${J.ac.has(k)}">Equipo ${k + 1}</button>`).join("")}</div>`;
      h += `<div class="pi-ctrl">${J.i + 1 < N ? `<button type="button" class="btn btn-primary" data-lpj="sig">Siguiente pregunta</button>` : `<button type="button" class="btn btn-primary" data-lpj="fin">Ver resultados</button>`}</div>`;
    }
    return h;
  }
  /* Como el informe de Kahoot: las preguntas con menos aciertos, para retomarlas en la clase siguiente. */
  function costaron(){
    const E = J.pts.length, m = J.res.map((n, i) => ({i, n})).filter(x => x.n < E).sort((a, b) => a.n - b.n || a.i - b.i).slice(0, 3);
    if (!m.length) return `<p class="pi-sub">Todos los equipos acertaron todas las preguntas.</p>`;
    return `<p class="pi-lbl">Para retomar en la próxima clase</p><ul class="lpj-cost">${m.map(x => `<li><b>Pregunta ${x.i + 1}</b>: ${esc(String(J.qs[x.i].e || "").slice(0, 120))}${String(J.qs[x.i].e || "").length > 120 ? "…" : ""} <span class="pi-sub">(${x.n ? `acertaron ${x.n} de ${E} equipos` : "no acertó ningún equipo"})</span></li>`).join("")}</ul>`;
  }
  function reloj(){
    clearInterval(J.tm);
    if (J.fase !== "pregunta" || !J.seg) return;
    J.fin = Date.now() + J.seg * 1000;
    const tick = () => {
      const el = $id("lpj-reloj"), g = $id("grande");
      if (!el || !g || g.hidden){ clearInterval(J.tm); return; }
      const r = Math.max(0, Math.ceil((J.fin - Date.now()) / 1000));
      el.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
      if (!r){ clearInterval(J.tm); el.classList.add("pi-cero"); }
    };
    tick(); J.tm = setInterval(tick, 250);
  }
  function pintarJuego(){ const b = $id("grande-in"); if (b) b.innerHTML = html(); reloj(); const f = b && b.querySelector("[data-lpj]"); if (f) try { f.focus({preventScroll: true}); } catch (e) {} }
  function sumar(){ const q = J.qs[J.i]; J.res[J.i] = J.ac.size; J.ac.forEach(k => { J.pts[k] = Math.round(((J.pts[k] || 0) + puntos(q)) * 100) / 100; }); J.ac = new Set(); }
  function salir(){
    clearInterval(J.tm);
    try { if (typeof cerrarGrande === "function") cerrarGrande(); else $id("grande").hidden = true; } catch (e) {}
    const b = $id("btn-preg"); if (b) try { b.click(); } catch (e) {}
  }
  function jugar(){
    const E = elegidas();
    if (!E.qs.length){ aviso("Todavía no hay preguntas en el banco. Escribí algunas o pegalas desde la IA."); return; }
    Object.assign(J, {qs: E.qs.slice(), i: 0, pts: [], ac: new Set(), res: [], fase: "equipos"});
    if (E.todas && E.total > 1) aviso(`Se juega con todo el banco (${E.total} preguntas). Si querés elegir, marcalas antes.`);
    try { if (typeof cerrarDialogo === "function") cerrarDialogo("preg"); } catch (e) {}
    pantallaGrande(html());
    const g = $id("grande");
    if (g && !g.dataset.lpj){
      g.dataset.lpj = "1";
      g.addEventListener("click", e => {
        const b = e.target.closest("[data-lpj]"); if (!b) return;
        /* El juego de «Dinámicas» escucha todos los clics de esta pantalla: este se queda con los suyos. */
        e.stopPropagation();
        switch (b.dataset.lpj){
          case "eq": J.pts = Array(+b.dataset.lpjn).fill(0); J.fase = "tiempo"; break;
          case "tiempo": J.seg = +b.dataset.lpjs; J.fase = "pregunta"; break;
          case "revela": clearInterval(J.tm); J.fase = "revela"; break;
          case "acerto": { const k = +b.dataset.lpjk; if (J.ac.has(k)) J.ac.delete(k); else J.ac.add(k); b.setAttribute("aria-pressed", String(J.ac.has(k))); return; }
          case "sig": sumar(); J.i++; J.fase = "pregunta"; break;
          case "fin": sumar(); J.fase = "fin"; break;
          case "salir": salir(); return;
          default: return;
        }
        pintarJuego();
      }, true);
    }
  }

  /* ================= Google Forms y Classroom ================= */
  function scriptForms(qs){
    const datos = qs.map(q => ({tipo: q.tipo === "mc" || q.tipo === "vf" ? "opcion" : "texto", e: String(q.e || ""), op: opciones(q).map(String), ok: correcta(q), pts: Math.max(1, Math.round(puntos(q))), por: explicacion(q)}));
    return `/* Lapacho: arma un cuestionario de Google Forms con las respuestas correctas y los puntajes.
   1. Entrá a https://script.google.com con la cuenta donde querés el formulario y tocá «Nuevo proyecto».
   2. Borrá lo que aparece y pegá todo este texto.
   3. Tocá «Ejecutar» y aceptá el permiso para crear formularios en tu Drive.
   4. En el «Registro de ejecución» aparecen el enlace para editar el formulario y el enlace para estudiantes.
   Revisá el formulario antes de compartirlo. */
var TITULO = ${JSON.stringify(tituloPrueba())};
var PREGUNTAS = ${JSON.stringify(datos, null, 1)};

function crearCuestionario() {
  var form = FormApp.create(TITULO);
  form.setIsQuiz(true);
  PREGUNTAS.forEach(function (p) {
    if (p.tipo === 'opcion') {
      var item = form.addMultipleChoiceItem();
      item.setTitle(p.e).setPoints(p.pts).setRequired(true);
      item.setChoices(p.op.map(function (o, i) { return item.createChoice(o, i === p.ok); }));
      if (p.por) {
        item.setFeedbackForCorrect(FormApp.createFeedback().setText(p.por).build());
        item.setFeedbackForIncorrect(FormApp.createFeedback().setText(p.por).build());
      }
    } else {
      var abierta = form.addParagraphTextItem();
      abierta.setTitle(p.e).setPoints(p.pts);
      if (p.por) abierta.setGeneralFeedback(FormApp.createFeedback().setText(p.por).build());
    }
  });
  Logger.log('Para editar: ' + form.getEditUrl());
  Logger.log('Para estudiantes: ' + form.getPublishedUrl());
}
`;
  }
  function textoPlano(qs){
    return `${tituloPrueba()}\n\n` + qs.map((q, i) => {
      const op = opciones(q), ok = correcta(q);
      let t = `${i + 1}. ${q.e}`;
      if (q.tipo === "mc") t += "\n" + op.map((o, j) => `${String.fromCharCode(97 + j)}) ${o}`).join("\n") + `\nRespuesta: ${String.fromCharCode(97 + ok)}`;
      else if (q.tipo === "vf") t += `\nVerdadero o falso\nRespuesta: ${q.ok === "F" ? "F" : "V"}`;
      else t += "\nRespuesta abierta";
      const por = explicacion(q);
      if (por) t += `\n${op.length ? "Explicación" : "Resolución"}: ${por.replace(/\s*\n\s*/g, " ")}`;
      if (q.pts) t += `\nPuntaje: ${q.pts}`;
      return t;
    }).join("\n\n") + "\n";
  }
  function csv(qs){
    const max = Math.max(4, ...qs.map(q => opciones(q).length));
    const c = x => { const s = String(x == null ? "" : x); return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    const tipo = {mc: "Opción múltiple", vf: "Verdadero o falso", des: "Desarrollo", prob: "Problema"};
    const filas = [["N.º", "Tipo", "Pregunta", ...Array.from({length: max}, (_, j) => `Opción ${LETRAS[j]}`), "Respuesta correcta", "Puntaje", "Explicación"]];
    qs.forEach((q, i) => { const op = opciones(q), ok = correcta(q); filas.push([i + 1, tipo[q.tipo] || "", q.e, ...Array.from({length: max}, (_, j) => op[j] || ""), ok >= 0 ? `${LETRAS[ok]}) ${op[ok] || ""}` : "", q.pts || "", explicacion(q)]); });
    return "﻿" + filas.map(f => f.map(c).join(";")).join("\r\n") + "\r\n";
  }
  function bajar(texto, nombre, tipo){
    try {
      const u = URL.createObjectURL(new Blob([texto], {type: tipo}));
      const a = document.createElement("a"); a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 4000);
      return true;
    } catch (e) { return false; }
  }
  async function copiar(t){
    try { await navigator.clipboard.writeText(t); return true; }
    catch (e) { try { if (typeof copyTextFallback === "function"){ copyTextFallback(t); return true; } } catch (e2) {} return false; }
  }
  const archivo = ext => (tituloPrueba().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "preguntas") + ext;

  function panelForms(){
    const E = elegidas(), n = E.qs.length;
    if (!n) return `<p class="hint">Todavía no hay preguntas en el banco.</p>`;
    const abiertas = E.qs.filter(q => q.tipo !== "mc" && q.tipo !== "vf").length;
    return `<p class="hint">${E.todas ? `Se usan todas las preguntas del banco (${n}).` : `Se usan las ${n} ${n === 1 ? "pregunta marcada" : "preguntas marcadas"}.`} Google Forms no importa archivos de preguntas: estas son las formas que funcionan. Los cuestionarios de Classroom son formularios de Forms.</p>
      <h3 class="lb-h">1. Cuestionario armado con un script de Google</h3>
      <p class="lb-p">Crea en tu Drive un formulario de tipo cuestionario, con la respuesta correcta, el puntaje y la explicación (si la tiene) de cada pregunta${abiertas ? ` (las ${abiertas} de desarrollo o problema quedan como respuesta larga, para corregir a mano)` : ""}. Se hace desde una computadora, con internet.</p>
      <ol class="lp-pqa-pasos"><li>Copiá el script.</li><li>Entrá a script.google.com con la cuenta de la escuela y tocá «Nuevo proyecto».</li><li>Borrá lo que aparece, pegá el script y tocá «Ejecutar». Google te pide permiso para crear formularios en tu Drive.</li><li>En «Registro de ejecución» aparece el enlace del formulario. Revisalo y, en Classroom, creá una tarea y adjuntalo desde Drive.</li></ol>
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-pqa="script">Copiar el script</button><button type="button" class="btn btn-sm" data-pqa="scriptbajar">Bajar el script</button></div>
      <h3 class="lb-h">2. Texto de las preguntas</h3>
      <p class="lb-p">Las preguntas con sus opciones y la respuesta correcta. Sirve para pegarlas en Forms o en una pregunta de Classroom, o para pedirle a Gemini en Forms («Ayudame a crear») que arme el cuestionario, si tu cuenta tiene esa función.</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-pqa="texto">Copiar el texto</button></div>
      <h3 class="lb-h">3. Planilla</h3>
      <p class="lb-p">Un archivo CSV para abrir en Excel o en Hojas de cálculo de Google, con una fila por pregunta.</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-pqa="csv">Bajar la planilla</button></div>`;
  }

  /* ================= pegar preguntas de la IA ================= */
  function leerTexto(t){
    const out = [], L = String(t || "").replace(/\r/g, "").split("\n");
    let q = null;
    const cerrar = () => { if (q && q.e.trim()) out.push(q); q = null; };
    const limpiar = s => s.replace(/\*\*|__/g, "").replace(/^\s*[-•*]\s+/, "").trim();
    L.forEach(raw => {
      const s = limpiar(raw); if (!s) return;
      let m;
      if ((m = /^(?:pregunta\s*)?\d{1,3}\s*[.)\-:]\s*(.+)$/i.exec(s))){ cerrar(); q = {e: m[1].trim(), op: [], ok: null, r: "", rt: ""}; return; }
      if (!q) return;
      if (/^(verdadero o falso|respuesta abierta|puntaje\s*:.*)$/i.test(s)) return;
      if ((m = /^(?:explicaci[oó]n|resoluci[oó]n(?:\s+esperada)?|justificaci[oó]n)\s*:\s*(.+)$/i.exec(s))){ q.r = m[1].trim(); return; }
      if ((m = /^(?:respuesta(?:\s+correcta)?|clave|correcta)\s*[:\-]\s*(.+)$/i.exec(s))){
        const r = q.rt = m[1].trim(), l = /^\(?([a-h])\s*[).]?(?:\s|$)/i.exec(r);
        if (/^(v|verdadero|verdadera)\b/i.test(r) && !q.op.length) q.ok = "V";
        else if (/^(f|falso|falsa)\b/i.test(r) && !q.op.length) q.ok = "F";
        else if (l) q.ok = l[1].toLowerCase().charCodeAt(0) - 97;
        else { const i = q.op.findIndex(o => o.toLowerCase() === r.toLowerCase()); if (i >= 0) q.ok = i; }
        return;
      }
      if ((m = /^\(?([a-h])\s*[).:\-]\s*(.+)$/i.exec(s)) && m[1].toLowerCase().charCodeAt(0) - 97 === q.op.length){ q.op.push(m[2].trim()); return; }
      if (q.r) q.r += " " + s;
      else if (!q.op.length) q.e += " " + s;
    });
    cerrar();
    const listas = [];
    out.forEach(q => {
      q.e = q.e.replace(/^(verdadero o falso|v o f)\s*[:\-]\s*/i, "").trim();
      if (q.op.length >= 2) listas.push({tipo: "mc", e: q.e, op: q.op, ok: typeof q.ok === "number" && q.ok < q.op.length ? q.ok : null, r: q.r, rt: q.rt});
      else if (q.ok === "V" || q.ok === "F") listas.push({tipo: "vf", e: q.e, op: [], ok: q.ok, r: q.r});
      /* en una de desarrollo, la respuesta que trae es la resolución esperada */
      else listas.push({tipo: "des", e: q.e, op: q.op, ok: "", r: q.r || q.rt});
    });
    return {todas: listas};
  }
  /* ---------- revisar una por una lo que se pegó (desde la versión 303) ----------
     Nada entra al banco sin que el docente lo vea. Lapacho controla el formato, que esté la respuesta, las opciones
     repetidas y las cuentas (window.lpRevisarCuentas, de calculadora.js); si el contenido es cierto no lo puede saber, y lo dice.
     G queda solo en memoria. si: lo que se marcó o desmarcó a mano; ok: la respuesta elegida acá (las dos, por enunciado). */
  const G = {txt: "", its: [], si: {}, ok: {}, cta: null, vez: 0, tm: 0};
  const TIPO = {mc: "Opción múltiple", vf: "Verdadero o falso", des: "Desarrollo"};
  const igual = t => String(t || "").normalize("NFC").toLowerCase().replace(/[\s.;:¿?¡!«»"“”]+/g, " ").trim();
  function alertas(q){
    const A = [], letra = i => String.fromCharCode(97 + i);
    if (q.ya) A.push(q.ya);
    if (q.tipo === "mc"){
      if (q.ok == null) A.push(q.rt ? `La respuesta que trae («${q.rt.slice(0, 60)}») no coincide con ninguna opción. Elegí la correcta para poder sumarla.` : "Falta la respuesta. Elegí la correcta para poder sumarla.");
      const N = q.op.map(igual), rep = N.map((o, i) => N.indexOf(o) < i ? [N.indexOf(o), i] : null).filter(Boolean);
      rep.forEach(([a, b]) => A.push(`Las opciones ${letra(a)} y ${letra(b)} son iguales.`));
      const m = /(?:^|[^n])correcta\s+es\s+(?:la\s+)?(?:opci[oó]n\s+)?\(?([a-h])(?=[).,;:]|\s+porque|\s*$)/i.exec(q.r) || /opci[oó]n\s+\(?([a-h])\)?\s+es\s+(?:la\s+)?correcta/i.exec(q.r);
      if (m && q.ok != null && letra(q.ok) !== m[1].toLowerCase()) A.push(`La explicación habla de la opción ${m[1].toLowerCase()} y la respuesta marcada es la ${letra(q.ok)}.`);
    }
    if (q.tipo === "vf"){
      const m = /^(?:es\s+)?(verdader[oa]|fals[oa])\b/i.exec(q.r);
      if (m && (/^v/i.test(m[1]) ? "V" : "F") !== q.ok) A.push(`La explicación dice «${m[1].toLowerCase()}» y la respuesta es la contraria.`);
    }
    if (q.tipo === "des" && q.op.length === 1) A.push("Trae una sola opción: quedó como pregunta de desarrollo.");
    (q.cta || []).forEach(c => A.push(`La cuenta «${c.cuenta}» no da: el resultado es ${c.da}.`));
    return [...new Set(A)];
  }
  /* las cuentas que tienen que dar: la explicación, la respuesta correcta y el enunciado, salvo que sea una afirmación falsa */
  function cuentasDe(q){
    const L = [q.r], c = q.tipo === "mc" && q.ok != null ? q.op[q.ok] : "";
    if (!(q.tipo === "vf" && q.ok === "F")) L.push(q.e);
    if (c){ L.push(c); const m = /cu[aá]nto\s+(?:es|da|vale)\s+([^?]*\d[^?]*?)\s*\??\s*$/i.exec(q.e) || /([^:.¿?]*\d)\s*=\s*\??\s*$/.exec(q.e); if (m && !/=/.test(c)) L.push(`${m[1]} = ${c}`); }
    return L.filter(Boolean).join("\n");
  }
  const puede = q => !q.fuera && (q.tipo !== "mc" || q.ok != null);
  const va = q => puede(q) && (G.si[q.e] != null ? G.si[q.e] : !alertas(q).length);
  function leerPegado(){
    const banco = new Set(leerLista(PREG_KEY, []).map(x => igual(x.e))), vistas = new Set();
    G.its = leerTexto(G.txt).todas.map(q => {
      const k = igual(q.e), ya = banco.has(k) ? "Ya está en tu banco." : vistas.has(k) ? "Está repetida en lo que pegaste." : ""; vistas.add(k);
      return {...q, ok: G.ok[q.e] != null && q.tipo !== "des" ? G.ok[q.e] : q.ok, ya, fuera: !!ya, cta: []};
    });
  }
  function controlarCuentas(){
    clearTimeout(G.tm); const vez = ++G.vez; G.cta = null;
    G.tm = setTimeout(async () => {
      let n = 0, falla = false;
      const its = G.its;
      for (const q of its){
        if (vez !== G.vez) return;
        try { const r = typeof window.lpRevisarCuentas === "function" ? await window.lpRevisarCuentas(cuentasDe(q)) : null; if (!r){ falla = true; break; } q.cta = r.mal; n += r.bien + r.mal.length; }
        catch (e) { falla = true; break; }
      }
      if (vez !== G.vez) return;
      G.cta = falla ? "falla" : n; pintarRev();
    }, 250);
  }
  function panelPegar(){
    return `<p class="hint">Pegá las preguntas que te dio la IA, con este formato: «1. Enunciado», una opción por línea («a) …») y «Respuesta: b» (o «Respuesta: V» para verdadero o falso). Si trae «Explicación: …», se guarda y aparece después de responder. Las preguntas sin opciones ni respuesta se guardan como de desarrollo.</p>
      <div class="f"><label for="lp-pqa-txt">Preguntas</label><textarea id="lp-pqa-txt" rows="8">${esc(G.txt)}</textarea></div>
      <p class="hint" id="lp-pqa-prev" aria-live="polite"></p>
      <ol class="lp-rev" id="lp-pqa-rev"></ol>
      <p class="hint" id="lp-pqa-ctrl" hidden></p>
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-pqa="sumar">Sumar al banco</button>${typeof window.lpPedidosIA === "function" ? `<button type="button" class="btn btn-sm" data-pqa="pedir">Pedirle preguntas a la IA</button>` : ""}</div>`;
  }
  function htmlRev(q, i){
    const ops = q.tipo === "mc" ? q.op.map((o, k) => [k, `${String.fromCharCode(97 + k)}) ${o}`]) : q.tipo === "vf" ? [["V", "Verdadero"], ["F", "Falso"]] : [];
    return `<li data-rev="${i}"><label class="lp-rev-c"><input type="checkbox" data-revsi="${i}"><span><b>Pregunta ${i + 1}</b> ${TIPO[q.tipo]}</span></label>
      <p class="lp-rev-e">${esc(q.e)}</p>
      ${ops.length ? `<fieldset><legend class="sr-only">Respuesta correcta de la pregunta ${i + 1}</legend>${ops.map(([k, t]) => `<label><input type="radio" name="lp-rev-${i}" data-revok="${i}" value="${k}"${q.ok === k ? " checked" : ""}><span>${esc(t)}</span></label>`).join("")}</fieldset>` : ""}
      ${q.r ? `<p class="hint">Explicación: ${esc(q.r)}</p>` : ""}
      <ul class="lp-rev-a" hidden></ul></li>`;
  }
  /* actualiza los avisos, las marcas y el botón sin volver a dibujar las preguntas, así no se pierde el foco */
  function pintarRev(){
    const R = $id("lp-pqa-rev"), p = $id("lp-pqa-prev"), c = $id("lp-pqa-ctrl"), b = document.querySelector("#lp-pqa-panel [data-pqa=sumar]"); if (!R) return;
    const n = G.its.filter(va).length, T = k => G.its.filter(x => x.tipo === k).length, con = G.its.filter(q => alertas(q).length).length;
    G.its.forEach((q, i) => {
      const li = R.children[i]; if (!li) return;
      const A = alertas(q), ul = li.querySelector(".lp-rev-a"), ch = li.querySelector("[data-revsi]"), h = A.map(a => `<li>${esc(a)}</li>`).join("");
      ch.checked = va(q); ch.disabled = !puede(q); ul.hidden = !A.length; if (ul.innerHTML !== h) ul.innerHTML = h;
      li.classList.toggle("no", !va(q));
    });
    p.textContent = !G.txt.trim() ? "" : !G.its.length ? "No se encontraron preguntas. Revisá que empiecen con un número («1.»)."
      : `Lapacho encontró ${G.its.length} ${G.its.length === 1 ? "pregunta" : "preguntas"}: ${T("mc")} de opción múltiple, ${T("vf")} de verdadero o falso y ${T("des")} de desarrollo.${con ? ` ${con === 1 ? "Una tiene" : con + " tienen"} algo para revisar.` : ""}`;
    c.hidden = !G.its.length;
    c.textContent = `${G.cta === "falla" ? "No se pudieron comprobar las cuentas: conectate a internet una vez y volvé a pegar." : G.cta ? `Lapacho comprobó ${G.cta === 1 ? "una cuenta" : G.cta + " cuentas"}.` : ""} Lapacho mira el formato, las opciones repetidas y las cuentas que puede leer. No sabe si lo que dicen es correcto: leelas antes de sumarlas y confirmá los datos con una fuente.`.trim();
    if (b) b.textContent = n ? `Sumar ${n} al banco` : "Sumar al banco";
  }
  function previa(){
    const t = $id("lp-pqa-txt"), R = $id("lp-pqa-rev"); if (!t || !R) return;
    G.txt = t.value; leerPegado();
    R.innerHTML = G.its.map(htmlRev).join(""); pintarRev();
    if (G.its.length) controlarCuentas(); else { clearTimeout(G.tm); G.vez++; }
  }
  /* lo que no se sumó queda en el cuadro para corregirlo */
  const aTexto = (q, i) => [`${i + 1}. ${q.e}`, ...q.op.map((o, k) => `${String.fromCharCode(97 + k)}) ${o}`), q.tipo === "mc" && q.ok != null ? `Respuesta: ${String.fromCharCode(97 + q.ok)}` : q.tipo === "vf" ? `Respuesta: ${q.ok}` : "", q.r ? `Explicación: ${q.r}` : ""].filter(Boolean).join("\n");
  function sumarAlBanco(){
    const t = $id("lp-pqa-txt"); if (!t || !t.value.trim()){ aviso("Pegá las preguntas primero."); return; }
    if (!G.its.length){ aviso("No se encontraron preguntas. Revisá que empiecen con un número («1.»)."); return; }
    const van = G.its.filter(va), quedan = G.its.filter(q => !va(q) && !q.fuera), antes = G.txt;
    if (!van.length){ aviso(G.its.every(q => q.fuera) ? "Esas preguntas ya están en el banco." : "Marcá al menos una pregunta para sumarla."); return; }
    const l = leerLista(PREG_KEY, []), tema = v("tema"), materia = v("materia");
    const nuevas = van.map(q => { const o = {id: typeof nuevoIdC === "function" ? nuevoIdC("q") : "q" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), tipo: q.tipo, e: q.e, op: q.tipo === "mc" ? q.op : [], ok: q.tipo === "des" ? "" : q.ok, pts: "", tema, materia}; if (q.r) o.r = q.r.slice(0, 1500); return o; });
    if (!guardarLista(PREG_KEY, [...nuevas, ...l])) return;
    const ids = nuevas.map(x => x.id);
    PRUEBA.sel = [...new Set([...(PRUEBA.sel || []), ...ids])];
    t.value = quedan.map(aTexto).join("\n\n"); previa();
    try { if (typeof renderPreg === "function") renderPreg(); } catch (e) {}
    aviso(`Se ${nuevas.length === 1 ? "sumó 1 pregunta" : `sumaron ${nuevas.length} preguntas`} al banco, ya ${nuevas.length === 1 ? "marcada" : "marcadas"} para la prueba.${quedan.length ? ` ${quedan.length === 1 ? "Quedó 1" : `Quedaron ${quedan.length}`} sin sumar en el cuadro.` : ""}`, {label: "Deshacer", fn: () => { guardarLista(PREG_KEY, leerLista(PREG_KEY, []).filter(x => !ids.includes(x.id))); PRUEBA.sel = PRUEBA.sel.filter(x => !ids.includes(x)); G.txt = antes; const c = $id("lp-pqa-txt"); if (c){ c.value = antes; previa(); } try { renderPreg(); } catch (e) {} }});
  }

  /* ================= la parte nueva en «Preguntas y pruebas» ================= */
  let vista = "";
  function pintarPanel(){
    const p = $id("lp-pqa-panel"); if (!p) return;
    p.hidden = !vista;
    p.innerHTML = vista === "forms" ? panelForms() : vista === "pegar" ? panelPegar() : "";
    document.querySelectorAll("#lp-pqa [data-pqa=forms],#lp-pqa [data-pqa=pegar]").forEach(b => b.setAttribute("aria-expanded", String(b.dataset.pqa === vista)));
  }
  async function clic(e){
    const b = e.target.closest("[data-pqa]"); if (!b) return;
    const E = elegidas();
    switch (b.dataset.pqa){
      case "jugar": jugar(); return;
      case "forms": case "pegar": vista = vista === b.dataset.pqa ? "" : b.dataset.pqa; pintarPanel(); if (vista === "pegar"){ previa(); const t = $id("lp-pqa-txt"); if (t) t.focus(); } return;
      case "script": aviso(await copiar(scriptForms(E.qs)) ? "Script copiado. Pegalo en un proyecto nuevo de script.google.com." : "No se pudo copiar. Bajá el script."); return;
      case "scriptbajar": if (!bajar(scriptForms(E.qs), archivo(".gs.txt"), "text/plain;charset=utf-8")) aviso("No se pudo bajar el archivo."); return;
      case "texto": aviso(await copiar(textoPlano(E.qs)) ? "Preguntas copiadas como texto." : "No se pudo copiar."); return;
      case "csv": if (!bajar(csv(E.qs), archivo(".csv"), "text/csv;charset=utf-8")) aviso("No se pudo bajar el archivo."); return;
      case "sumar": sumarAlBanco(); return;
      case "pedir": try { window.lpPedidosIA("preguntas"); } catch (err) {} return;
      case "tarjetas": if (typeof window.lpTarjetas === "function") window.lpTarjetas(); return;
      case "colegas": case "practica": case "recibir": if (typeof window.lpBancoCompartir === "function") window.lpBancoCompartir(b.dataset.pqa); return;
    }
  }
  function montar(){
    const prueba = $id("pr-word"), det = prueba && prueba.closest("details");
    if (!det || $id("lp-pqa")) return;
    const d = document.createElement("details");
    d.className = "cur-sub"; d.id = "lp-pqa"; d.open = true;
    d.innerHTML = `<summary>Jugar y compartir</summary>
      <p class="hint">Usa las preguntas marcadas. Si no marcás ninguna, usa todo el banco.</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-pqa="jugar">Jugar en el aula</button><button type="button" class="btn btn-sm" data-pqa="forms" aria-expanded="false" aria-controls="lp-pqa-panel">Llevar a Google Forms o Classroom</button><button type="button" class="btn btn-sm" data-pqa="pegar" aria-expanded="false" aria-controls="lp-pqa-panel">Pegar preguntas de la IA</button></div>
      <p class="hint">El juego es para proyectar: los equipos discuten, vos mostrás la respuesta y marcás quién acertó. No hace falta que los estudiantes tengan cuentas ni celulares.</p>
      <div class="cur-bar lp-pqa-mas"><button type="button" class="btn btn-sm" data-pqa="tarjetas">Tarjetas A, B, C y D</button><button type="button" class="btn btn-sm" data-pqa="practica">Práctica por QR para estudiantes</button><button type="button" class="btn btn-sm" data-pqa="colegas">Compartir con colegas</button><button type="button" class="btn btn-sm" data-pqa="recibir">Abrir preguntas de un colega</button></div>
      <div id="lp-pqa-panel" class="lp-pqa-panel" hidden></div>`;
    det.insertAdjacentElement("afterend", d);
    d.addEventListener("click", clic);
    d.addEventListener("input", e => { if (e.target.id === "lp-pqa-txt") previa(); });
    d.addEventListener("change", e => {
      const x = e.target.dataset, q = G.its[+(x.revsi != null ? x.revsi : x.revok)]; if (!q) return;
      if (x.revsi != null){ G.si[q.e] = e.target.checked; pintarRev(); return; }
      const falta = q.ok == null; q.ok = q.tipo === "mc" ? +e.target.value : e.target.value; G.ok[q.e] = q.ok; q.cta = [];
      if (falta) delete G.si[q.e];
      pintarRev(); controlarCuentas();
    });
  }
  if (!$id("lp-pqa-css")){
    const s = document.createElement("style"); s.id = "lp-pqa-css";
    s.textContent = `.lp-porque{box-sizing:border-box;width:100%;max-width:900px;margin:4px auto 10px;padding:10px 16px;background:var(--accent-soft,#f4eef1);border-radius:8px;text-align:left;overflow-wrap:anywhere}
.grande-in .lp-porque p{margin:0;max-width:none;white-space:pre-wrap;line-height:1.4;font-size:clamp(16px,2.2vw,22px)}
@media (min-width:700px) and (max-height:820px){.grande-in:has(.lp-porque) .pi-op{gap:6px;margin-block:8px}.grande-in:has(.lp-porque) .pi-op li{padding-block:6px}.grande-in:has(.lp-porque) .pi-q{font-size:clamp(22px,3vw,34px);margin-block:6px}.grande-in:has(.lp-porque) .pi-ctrl{margin-block:6px}}
.lp-pqa-panel{margin-top:8px;padding:10px 12px;border:1px solid var(--line,#ccc);border-radius:10px}
.lp-pqa-panel textarea{width:100%}
.lp-rev{list-style:none;margin:8px 0;padding:0;display:grid;gap:8px}
.lp-rev>li{padding:10px 12px;background:var(--surface-2);border-radius:var(--radius-s,8px);overflow-wrap:anywhere}
.lp-rev label{display:flex;gap:10px;align-items:flex-start;min-height:28px;padding:4px 0;cursor:pointer}
.lp-rev input{accent-color:var(--accent);flex:none;width:20px;height:20px;margin:1px 0 0}
.lp-rev fieldset{border:0;margin:0;padding:0;min-width:0;display:grid;justify-items:start}
.lp-rev-e{margin:4px 0;font-weight:600}
.lp-rev-a{margin:8px 0 0;padding:8px 10px 8px 26px;background:var(--warn-soft);color:var(--ink);border-radius:var(--radius-xs,6px)}
.lp-pqa-pasos{margin:6px 0 8px;padding-left:1.3em}
.lp-pqa-pasos li{margin:2px 0}
#lp-pqa .btn{white-space:normal;max-width:100%}
.lpj-cost{text-align:left;max-width:44em;margin:4px auto 12px;padding-left:1.2em;overflow-wrap:anywhere}
.lpj-cost li{margin:6px 0}`;
    document.head.appendChild(s);
  }
  montar();
  /* los botones de la segunda fila dependen de otros complementos: se ocultan si alguno no cargó */
  function botones(){ document.querySelectorAll("#lp-pqa .lp-pqa-mas [data-pqa]").forEach(b => { const k = b.dataset.pqa, f = k === "tarjetas" ? window.lpTarjetas : window.lpBancoCompartir; b.hidden = typeof f !== "function"; }); }
  setTimeout(botones, 0); window.addEventListener("load", botones);
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; montar(); botones(); }); }).observe($id("preg"), {childList: true, subtree: true});
})();
