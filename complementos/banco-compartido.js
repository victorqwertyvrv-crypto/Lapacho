/* Lapacho: compartir el banco de preguntas y práctica a ritmo propio por QR (desde la versión 152 aligerada).
   Suma en «Preguntas y pruebas › Jugar y compartir» tres cosas, con las preguntas marcadas (o todo el banco):
   1. «Compartir con colegas»: un enlace, un QR o un código con las preguntas. El colega lo abre en su Lapacho
      y elige si las suma a su banco. Es la idea de compartir bancos de Quizizz o de Kahoot, sin cuentas.
   2. «Práctica por QR para estudiantes»: un QR para proyectar o un enlace para el grupo del curso. Cada estudiante
      practica en su celular, a su ritmo, y ve enseguida si acertó y cuál era la respuesta. Es la idea de los modos
      de tarea de Quizizz o de Blooket, pero las respuestas quedan solo en la memoria del celular del chico mientras
      practica: no se guardan, no se envían y el docente no recibe notas. No hace falta cuenta ni nombre.
   3. «Abrir preguntas de un colega»: pegar un enlace o un código que llegó por WhatsApp o por correo.
   Todo viaja dentro del enlace, comprimido como el «Compartir con un colega» de la planificación: no hay servidor.
   Viajan solo el enunciado, las opciones, la respuesta, el puntaje, el tema, la materia y la resolución esperada.
   Antes de armar el enlace se pasan por iaAnonimizar y se pregunta por lo dudoso (nombres de estudiantes del curso, datos de salud, correos y
   teléfonos), y nunca viajan ids, nombres del docente, cursos ni notas.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  /* el enlace se lee antes de que la app cambie la dirección */
  const HASH0 = String(location.hash || "");
  const listo = () => typeof leerLista === "function" && typeof guardarLista === "function" && typeof PREG_KEY === "string" && typeof cmpB64 === "function" && typeof cmpDeB64 === "function" && typeof cmpFlujo === "function" && typeof abrirDialogo === "function";
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = (m, a) => { try { if (typeof toast === "function") toast(m, a); } catch (e) {} };
  const LETRAS = "ABCDEFGH";
  const TIPOS = ["mc", "vf", "des", "prob"];
  const QR_MAX = 1800, COD_MAX = 120000, JSON_MAX = 400000;
  const RE_HASH = /^#\/(preguntas|practica)\/(P[01]\.[A-Za-z0-9_-]{4,})$/;
  const RE_COD = /(?:#\/(preguntas|practica)\/)?(P[01]\.[A-Za-z0-9_-]{4,})/;

  /* ================= armar y leer el código ================= */
  const corta = (t, n) => String(t == null ? "" : t).replace(/\s+$/, "").slice(0, n);
  function preguntaLimpia(q, anon){
    const limpio = t => {
      const s = corta(t, 2000).trim(); if (!s) return "";
      const r = iaAnonimizar(s, {quien: anon.quien}); anon.nombres += r.nombres; anon.salud += r.salud; anon.otros += r.otros; anon.dudas.push(...r.dudas); return r.texto;
    };
    const tipo = TIPOS.includes(q.tipo) ? q.tipo : "des";
    const o = {e: limpio(q.e), tipo};
    if (tipo === "mc"){ o.op = (Array.isArray(q.op) ? q.op : []).slice(0, 8).map(x => corta(limpio(x), 500)); o.ok = Math.min(Math.max(0, parseInt(q.ok, 10) || 0), Math.max(0, o.op.length - 1)); }
    else if (tipo === "vf") o.ok = q.ok === "F" ? "F" : "V";
    const pts = corta(q.pts, 10).trim(); if (pts) o.pts = pts;
    const tema = corta(limpio(q.tema), 200); if (tema) o.tema = tema;
    const mat = String(q.materia || "").toLowerCase(); if (/^[a-z0-9_-]{1,40}$/.test(mat)) o.mat = mat;
    const r = corta(limpio(q.r), 1500); if (r) o.r = r;
    return o;
  }
  function paquete(qs, titulo){
    const anon = {nombres: 0, salud: 0, otros: 0, dudas: [], quien: new Map()};
    const q = qs.filter(x => x && String(x.e || "").trim()).slice(0, 200).map(x => preguntaLimpia(x, anon)).filter(x => x.e && (x.tipo !== "mc" || x.op.length >= 2));
    let tit = corta(titulo, 120).trim();
    if (tit){ const r = iaAnonimizar(tit, {quien: anon.quien}); anon.nombres += r.nombres; anon.salud += r.salud; anon.otros += r.otros; anon.dudas.push(...r.dudas); tit = r.texto; }
    return {datos: {t: "preg", n: 1, tit, q}, anon};
  }
  async function codificar(obj){
    const u8 = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === "function"){ try { return "P1." + cmpB64(await cmpFlujo(u8, CompressionStream)); } catch (e) {} }
    return "P0." + cmpB64(u8);
  }
  function validar(d){
    if (!d || typeof d !== "object" || d.t !== "preg" || !Array.isArray(d.q)) throw new Error("formato");
    const txt = (t, n) => typeof t === "string" ? t.slice(0, n) : "";
    const q = d.q.slice(0, 200).map(x => {
      if (!x || typeof x !== "object") return null;
      const tipo = TIPOS.includes(x.tipo) ? x.tipo : "", e = txt(x.e, 2000).trim();
      if (!tipo || !e) return null;
      const o = {tipo, e};
      if (tipo === "mc"){
        o.op = (Array.isArray(x.op) ? x.op : []).slice(0, 8).map(y => txt(y, 500));
        const ok = Number.isInteger(x.ok) ? x.ok : -1;
        if (o.op.length < 2 || ok < 0 || ok >= o.op.length) return null;
        o.ok = ok;
      } else if (tipo === "vf"){ if (x.ok !== "V" && x.ok !== "F") return null; o.ok = x.ok; }
      const pts = txt(x.pts, 10).trim(); if (pts) o.pts = pts;
      const tema = txt(x.tema, 200).trim(); if (tema) o.tema = tema;
      if (typeof x.mat === "string" && /^[a-z0-9_-]{1,40}$/.test(x.mat)) o.mat = x.mat;
      const r = txt(x.r, 1500).trim(); if (r) o.r = r;
      return o;
    }).filter(Boolean);
    if (!q.length) throw new Error("vacio");
    return {tit: txt(d.tit, 120).trim(), q};
  }
  async function decodificar(cod){
    const m = /^P([01])\.([A-Za-z0-9_-]{4,})$/.exec(cod || "");
    if (!m) throw new Error("codigo");
    if (cod.length > COD_MAX) throw new Error("grande");
    let u8 = cmpDeB64(m[2]);
    if (m[1] === "1"){
      if (typeof DecompressionStream !== "function") throw new Error("navegador");
      u8 = await cmpFlujo(u8, DecompressionStream, JSON_MAX);
    }
    if (u8.length > JSON_MAX) throw new Error("grande");
    return validar(JSON.parse(new TextDecoder().decode(u8)));
  }
  const MSJ_ERR = {codigo: "Ese texto no parece un enlace ni un código de preguntas de Lapacho.", grande: "El código es demasiado largo.", navegador: "Este navegador no puede abrir el código. Probá con Chrome o actualizalo.", vacio: "El código no trae preguntas que se puedan usar."};
  const msjError = e => MSJ_ERR[e && e.message] || "No se pudo leer. Revisá que el enlace o el código estén completos.";
  function base(){
    let b = "";
    try { if (typeof cmpBaseUrl === "function") b = cmpBaseUrl(); } catch (e) {}
    if (!b && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) b = location.origin + location.pathname;
    return b;
  }
  function qr(texto){
    if (!texto || texto.length > QR_MAX || typeof qrSVG !== "function") return "";
    try { return qrSVG(texto).svg; } catch (e) { return ""; }
  }
  const quitarHash = () => { try { history.replaceState(history.state, "", location.pathname + location.search); } catch (e) {} };

  /* ================= el diálogo del docente ================= */
  const B = {modo: "colegas", n: 0, cod: "", anon: null, link: "", rec: null, recErr: "", recTxt: "", total: 0, todas: true};
  function dialogo(){
    let d = $id("lp-bco");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-bco"; d.setAttribute("aria-labelledby", "lp-bco-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-bco-t">Compartir preguntas</h2><button type="button" class="linkbtn" data-bco="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll" id="lp-bco-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("close", () => { const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  function notaAnon(){
    const a = B.anon; if (!a) return "";
    const p = [];
    if (a.nombres) p.push(plural(a.nombres, "nombre de estudiante", "nombres de estudiantes"));
    if (a.salud) p.push(plural(a.salud, "dato de salud", "datos de salud"));
    if (a.otros) p.push(plural(a.otros, "dato de contacto o documento", "datos de contacto o documentos"));
    return p.length ? `<p class="lp-bco-ojo">Antes de armar el enlace saqué ${p.join(", ")}. Revisá las preguntas por si algo quedó raro.</p>` : "";
  }
  function pintar(){
    const P = $id("lp-bco-panel"); if (!P) return;
    const t = $id("lp-bco-t");
    if (B.modo === "recibir"){ if (t) t.textContent = "Abrir preguntas de un colega"; P.innerHTML = panelRecibir(); return; }
    if (t) t.textContent = B.modo === "practica" ? "Práctica por QR para estudiantes" : "Compartir preguntas con colegas";
    if (!B.n){ P.innerHTML = `<p>Tu banco de preguntas está vacío. Escribí o pegá algunas preguntas y volvé acá.</p>`; return; }
    const cuales = B.todas ? `todo el banco (${plural(B.n, "pregunta", "preguntas")})` : plural(B.n, "pregunta marcada", "preguntas marcadas");
    if (!B.cod){ P.innerHTML = `<p class="hint">Armando el enlace con ${cuales}…</p>`; return; }
    const svg = B.link ? qr(B.link) : "";
    const share = typeof navigator.share === "function";
    if (B.modo === "practica"){
      if (!B.link){ P.innerHTML = `<p>Para la práctica por QR hace falta abrir Lapacho desde su dirección de internet, no desde un archivo guardado.</p>`; return; }
      P.innerHTML = `<p class="hint">Va ${cuales}. Cada estudiante escanea el QR o abre el enlace y practica a su ritmo: ve enseguida si acertó y cuál era la respuesta.</p>
        ${svg ? `<div class="lp-bco-qr">${svg}</div>` : `<p class="lp-bco-ojo">Son muchas preguntas para un QR. Marcá menos (unas 10 suelen entrar) o mandá el enlace por el grupo del curso.</p>`}
        <div class="cur-bar">${svg ? `<button type="button" class="btn btn-sm btn-primary" data-bco="proyectar">Proyectar el QR</button>` : ""}<button type="button" class="btn btn-sm${svg ? "" : " btn-primary"}" data-bco="copiar">Copiar el enlace</button>${share ? `<button type="button" class="btn btn-sm" data-bco="compartir">Mandar por WhatsApp u otra app</button>` : ""}<button type="button" class="btn btn-sm" data-bco="probar">Probarla yo</button></div>
        <ul class="lp-bco-lista">
          <li>No hace falta cuenta, nombre ni instalar nada. Necesitan internet solo para abrir el enlace.</li>
          <li>Las respuestas quedan solo en el celular de cada estudiante mientras practica. No se guardan ni se envían, así que vos no recibís notas.</li>
          <li>Las preguntas de desarrollo se responden en la carpeta y cada uno compara con la resolución esperada, si la cargaste.</li>
        </ul>${notaAnon()}`;
      return;
    }
    P.innerHTML = `<p class="hint">Va ${cuales}. Tu colega abre el enlace en su teléfono o computadora, mira las preguntas y elige si las suma a su banco de Lapacho.</p>
      ${B.link ? `${svg ? `<div class="lp-bco-qr">${svg}</div>` : ""}
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-bco="copiar">Copiar el enlace</button>${share ? `<button type="button" class="btn btn-sm" data-bco="compartir">Mandar por WhatsApp u otra app</button>` : ""}</div>` : ""}
      <details class="lp-bco-cod"${B.link ? "" : " open"}><summary>Copiar como código</summary>
        <p class="hint">Si el enlace no abre, tu colega puede pegar este código en «Abrir preguntas de un colega».</p>
        <textarea readonly rows="3" aria-label="Código de las preguntas">${esc(B.cod)}</textarea>
        <div class="cur-bar"><button type="button" class="btn btn-sm" data-bco="copiarcod">Copiar el código</button></div></details>
      <p class="hint">Viajan solo el enunciado, las opciones, la respuesta correcta, el puntaje, el tema, la materia y la resolución esperada. No viajan tus datos, tus cursos ni notas.</p>${notaAnon()}`;
  }
  function listaPrevia(qs){
    const tipo = {mc: "Opción múltiple", vf: "Verdadero o falso", des: "Desarrollo", prob: "Problema"};
    return `<ol class="lp-bco-prev">${qs.slice(0, 50).map(q => `<li><span class="lp-bco-tipo">${tipo[q.tipo]}</span> ${esc(q.e.length > 160 ? q.e.slice(0, 157) + "…" : q.e)}</li>`).join("")}</ol>${qs.length > 50 ? `<p class="hint">Y ${qs.length - 50} más.</p>` : ""}`;
  }
  function panelRecibir(){
    if (B.rec){
      const R = B.rec, nuevas = cuantasNuevas(R.q);
      return `<p><b>${esc(R.tit || "Preguntas de un colega")}</b>: ${plural(R.q.length, "pregunta", "preguntas")}${nuevas < R.q.length ? `, ${plural(R.q.length - nuevas, "ya está", "ya están")} en tu banco` : ""}.</p>
        ${listaPrevia(R.q)}
        <div class="cur-bar">${nuevas ? `<button type="button" class="btn btn-sm btn-primary" data-bco="sumar">Sumar ${plural(nuevas, "pregunta", "preguntas")} a mi banco</button>` : ""}<button type="button" class="btn btn-sm" data-bco="probarrec">Practicarlas</button><button type="button" class="btn btn-sm" data-bco="otro">Abrir otro</button></div>
        <p class="hint">Revisalas antes de usarlas en una prueba: las escribió otra persona.</p>`;
    }
    return `<p class="hint">Pegá el enlace o el código que te mandó tu colega.</p>
      <textarea id="lp-bco-txt" rows="4" aria-label="Enlace o código de preguntas">${esc(B.recTxt)}</textarea>
      ${B.recErr ? `<p class="lp-bco-ojo" role="alert">${esc(B.recErr)}</p>` : ""}
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-bco="leer">Abrir</button></div>`;
  }
  const clave = t => String(t || "").toLowerCase().replace(/\s+/g, " ").trim();
  function cuantasNuevas(qs){ const l = leerLista(PREG_KEY, []), v = new Set(l.map(x => clave(x.e))); return qs.filter(q => !v.has(clave(q.e))).length; }
  function sumar(){
    const R = B.rec; if (!R) return;
    const l = leerLista(PREG_KEY, []), vistos = new Set(l.map(x => clave(x.e)));
    const nuevas = [];
    R.q.forEach(q => {
      const k = clave(q.e); if (vistos.has(k)) return; vistos.add(k);
      const id = typeof nuevoIdC === "function" ? nuevoIdC("q") : "q" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const n = {id, tipo: q.tipo, e: q.e, op: q.tipo === "mc" ? q.op.slice() : [], ok: q.tipo === "mc" || q.tipo === "vf" ? q.ok : "", pts: q.pts || "", tema: q.tema || "", materia: q.mat || ""};
      if (q.r) n.r = q.r;
      nuevas.push(n);
    });
    if (!nuevas.length){ aviso("Esas preguntas ya están en tu banco."); return; }
    if (!guardarLista(PREG_KEY, [...nuevas, ...l])) return;
    const ids = nuevas.map(x => x.id);
    try { PRUEBA.sel = [...new Set([...(PRUEBA.sel || []), ...ids])]; } catch (e) {}
    try { if (typeof renderPreg === "function") renderPreg(); } catch (e) {}
    B.rec = null; B.recTxt = "";
    try { cerrarDialogo("lp-bco"); } catch (e) { const d = $id("lp-bco"); if (d && d.open) d.close(); }
    aviso(`Se sumaron ${plural(nuevas.length, "pregunta", "preguntas")} a tu banco y quedaron marcadas.`, {label: "Deshacer", fn: () => { guardarLista(PREG_KEY, leerLista(PREG_KEY, []).filter(x => !ids.includes(x.id))); try { PRUEBA.sel = (PRUEBA.sel || []).filter(x => !ids.includes(x)); renderPreg(); } catch (e) {} }});
  }
  async function copiar(t){
    try { if (navigator.clipboard && window.isSecureContext){ await navigator.clipboard.writeText(t); return true; } } catch (e) {}
    try { if (typeof copyTextFallback === "function") return !!copyTextFallback(t); } catch (e) {}
    return false;
  }
  async function clic(e){
    const b = e.target.closest("[data-bco]"); if (!b) return;
    switch (b.dataset.bco){
      case "cerrar": try { cerrarDialogo("lp-bco"); } catch (err) { $id("lp-bco").close(); } return;
      case "copiar": aviso(await copiar(B.link) ? "Enlace copiado." : "No se pudo copiar. Mantené apretado el QR o usá el código."); return;
      case "copiarcod": aviso(await copiar(B.cod) ? "Código copiado." : "No se pudo copiar. Seleccioná el código y copialo a mano."); return;
      case "compartir": {
        const texto = B.modo === "practica" ? "Preguntas para practicar a tu ritmo. Tus respuestas no se guardan ni se envían:" : "Te paso preguntas para tu banco de Lapacho:";
        try { await navigator.share({title: "Preguntas de Lapacho", text: texto, url: B.link}); } catch (err) {}
        return;
      }
      case "proyectar": {
        const svg = qr(B.link); if (!svg || typeof pantallaGrande !== "function") return;
        try { cerrarDialogo("lp-bco"); } catch (err) { $id("lp-bco").close(); }
        pantallaGrande(`<div class="lp-bco-grande"><h2>Escaneá para practicar</h2><div class="lp-bco-qrg">${svg}</div><p>${esc(B.tit || "Preguntas")} · ${plural(B.n, "pregunta", "preguntas")}</p><p class="pi-sub">Tus respuestas no se guardan ni se envían a nadie.</p></div>`);
        return;
      }
      case "probar": { try { const d = await decodificar(B.cod); try { cerrarDialogo("lp-bco"); } catch (err) { $id("lp-bco").close(); } practicar(d, false); } catch (err) { aviso(msjError(err)); } return; }
      case "leer": {
        const t = $id("lp-bco-txt"); B.recTxt = t ? t.value : "";
        const m = RE_COD.exec(B.recTxt.replace(/\s+/g, ""));
        if (!m){ B.recErr = MSJ_ERR.codigo; pintar(); return; }
        try { B.rec = await decodificar(m[2]); B.recErr = ""; } catch (err) { B.rec = null; B.recErr = msjError(err); }
        pintar(); return;
      }
      case "otro": B.rec = null; B.recTxt = ""; B.recErr = ""; pintar(); { const t = $id("lp-bco-txt"); if (t) t.focus(); } return;
      case "sumar": sumar(); return;
      case "probarrec": { const R = B.rec; if (!R) return; try { cerrarDialogo("lp-bco"); } catch (err) { $id("lp-bco").close(); } practicar(R, false); return; }
    }
  }
  function abrirDlg(){
    dialogo(); pintar();
    const d = $id("lp-bco");
    if (!d.open){ try { abrirDialogo("lp-bco"); } catch (e) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); } }
  }
  async function abrir(modo){
    B.modo = modo === "practica" || modo === "recibir" ? modo : "colegas";
    if (B.modo === "recibir"){ B.recErr = ""; abrirDlg(); const t = $id("lp-bco-txt"); if (t) t.focus(); return; }
    let E;
    try { E = typeof window.lpPreguntasElegidas === "function" ? window.lpPreguntasElegidas() : null; } catch (e) {}
    if (!E){ const l = leerLista(PREG_KEY, []), sel = ((typeof PRUEBA === "object" && PRUEBA.sel) || []).map(id => l.find(x => x.id === id)).filter(Boolean); E = {qs: sel.length ? sel : l, todas: !sel.length}; }
    let tit = "";
    try { tit = ($id("pr-tit") && $id("pr-tit").value.trim()) || (typeof val === "function" ? String(val("tema") || "").trim() : ""); } catch (e) {}
    /* si no se pudo revisar los datos personales, no se arma ningún enlace */
    const arma = () => { try { return paquete(E.qs, tit); } catch (e) { aviso(IA_FALLA); return null; } };
    let R = arma(); if (!R) return;
    if (R.anon.dudas.length){ if (!(await new Promise(ok => iaPreguntar(R.anon.dudas, () => ok(true), () => ok(false))))) return; R = arma(); if (!R) return; }
    const {datos, anon} = R;
    B.n = datos.q.length; B.todas = E.todas; B.tit = datos.tit; B.anon = anon; B.cod = ""; B.link = "";
    abrirDlg();
    if (!B.n) return;
    try { B.cod = await codificar(datos); } catch (e) { aviso("No se pudo armar el enlace en este navegador."); return; }
    if (B.cod.length > COD_MAX){ B.cod = ""; const P = $id("lp-bco-panel"); if (P) P.innerHTML = `<p>Son demasiadas preguntas para un enlace. Marcá menos y probá de nuevo.</p>`; return; }
    const b = base();
    B.link = b ? `${b}#/${B.modo === "practica" ? "practica" : "preguntas"}/${B.cod}` : "";
    pintar();
  }
  window.lpBancoCompartir = abrir;

  /* ================= la práctica del estudiante ================= */
  /* todo vive en esta variable: no se escribe en el celular ni se manda a ningún lado */
  const P = {qs: [], orden: [], i: 0, res: [], tit: "", fase: "inicio", resp: null, vio: false, alumno: false};
  const mezclar = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  function dlgPractica(){
    let d = $id("lp-prac");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "lp-prac"; d.className = "lp-prac"; d.setAttribute("aria-labelledby", "lp-prac-t");
    d.innerHTML = `<div class="lp-prac-in"><div class="lp-prac-top"><span id="lp-prac-t" class="lp-prac-tit"></span><button type="button" class="btn btn-sm" data-prac="salir">Salir</button></div><div id="lp-prac-c" class="lp-prac-c" aria-live="polite"></div></div>`;
    document.body.appendChild(d);
    d.addEventListener("click", clicPractica);
    d.addEventListener("cancel", ev => { ev.preventDefault(); salirPractica(); });
    return d;
  }
  function practicar(datos, alumno){
    P.qs = datos.q; P.tit = datos.tit || "Preguntas para practicar"; P.alumno = !!alumno;
    P.orden = P.qs.map((_, i) => i); P.i = 0; P.res = []; P.fase = "inicio"; P.resp = null; P.vio = false;
    const d = dlgPractica();
    pintarPractica();
    if (!d.open){ try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
    const b = d.querySelector('[data-prac="empezar"]'); if (b) b.focus();
  }
  const opcionesDe = q => q.tipo === "mc" ? q.op : q.tipo === "vf" ? ["Verdadero", "Falso"] : [];
  const correctaDe = q => q.tipo === "mc" ? q.ok : q.tipo === "vf" ? (q.ok === "F" ? 1 : 0) : -1;
  function pintarPractica(){
    const t = $id("lp-prac-t"), C = $id("lp-prac-c"); if (!C) return;
    const N = P.orden.length;
    if (P.fase === "inicio"){
      if (t) t.textContent = "Práctica";
      C.innerHTML = `<h2>${esc(P.tit)}</h2><p>${plural(N, "pregunta", "preguntas")}. Respondé a tu ritmo: después de cada una vas a ver si acertaste y cuál era la respuesta.</p>
        <p class="lp-prac-nota">Tus respuestas quedan solo en este celular mientras practicás. No se guardan ni se envían a nadie, tampoco a tu docente.</p>
        <div class="lp-prac-bar"><button type="button" class="btn btn-primary lp-prac-big" data-prac="empezar">Empezar</button><button type="button" class="btn" data-prac="mezclar">Empezar en otro orden</button></div>`;
      return;
    }
    if (P.fase === "fin"){
      if (t) t.textContent = "Terminaste";
      const ok = P.res.filter(r => r.ok === true).length, mal = P.res.filter(r => r.ok === false), dudas = P.res.filter(r => r.ok === "medio");
      C.innerHTML = `<h2>¡Terminaste!</h2><p class="lp-prac-res"><b>${ok}</b> de ${P.res.length} bien</p>
        ${mal.length || dudas.length ? `<p>Para repasar:</p><ol class="lp-prac-rep">${mal.concat(dudas).map(r => `<li>${esc(P.qs[r.i].e)}</li>`).join("")}</ol>` : `<p>Respondiste todo bien.</p>`}
        <div class="lp-prac-bar">${mal.length || dudas.length ? `<button type="button" class="btn btn-primary" data-prac="repasar">${mal.length + dudas.length === 1 ? "Repasar la que no salió" : `Repasar las ${mal.length + dudas.length} que no salieron`}</button>` : ""}<button type="button" class="btn" data-prac="otra">Volver a empezar en otro orden</button><button type="button" class="btn" data-prac="salir">Salir</button></div>
        <p class="lp-prac-nota">Esto no se guardó ni se envió. Si cerrás la página, se borra.</p>`;
      return;
    }
    const q = P.qs[P.orden[P.i]], op = opcionesDe(q), ok = correctaDe(q);
    if (t) t.textContent = `Pregunta ${P.i + 1} de ${N}`;
    let h = `<p class="lp-prac-e">${esc(q.e)}</p>`;
    if (op.length){
      const resp = P.resp;
      h += `<div class="lp-prac-op">${op.map((o, j) => {
        const cls = resp == null ? "" : j === ok ? " ok" : j === resp ? " no" : " apagada";
        const marca = resp == null ? "" : j === ok ? `<span class="lp-prac-m">Correcta</span>` : j === resp ? `<span class="lp-prac-m">Tu respuesta</span>` : "";
        return `<button type="button" class="lp-prac-o${cls}" data-prac="elegir" data-pracj="${j}"${resp != null ? " disabled" : ""}><b>${q.tipo === "mc" ? LETRAS[j] : o[0]}</b><span>${esc(o)}</span>${marca}</button>`;
      }).join("")}</div>`;
      if (resp != null){
        h += `<p class="lp-prac-fb ${resp === ok ? "bien" : "mal"}" role="status">${resp === ok ? "¡Bien!" : `No. La respuesta correcta es ${q.tipo === "mc" ? LETRAS[ok] + ": " : ""}${esc(op[ok])}.`}</p>`;
        if (q.r) h += `<details class="lp-prac-r"><summary>Ver la explicación</summary><p>${esc(q.r)}</p></details>`;
        h += `<div class="lp-prac-bar"><button type="button" class="btn btn-primary lp-prac-big" data-prac="sig">${P.i + 1 < N ? "Siguiente" : "Ver cómo me fue"}</button></div>`;
      }
    } else {
      h += `<p class="lp-prac-nota">Respondé en tu carpeta o en una hoja.</p>`;
      if (!P.vio) h += `<div class="lp-prac-bar"><button type="button" class="btn btn-primary lp-prac-big" data-prac="ver">${q.r ? "Ver la resolución esperada" : "Ya respondí"}</button></div>`;
      else {
        if (q.r) h += `<div class="lp-prac-rbox"><p class="pi-lbl">Resolución esperada</p><p>${esc(q.r)}</p></div>`;
        h += `<p>¿Cómo te fue?</p><div class="lp-prac-bar"><button type="button" class="btn" data-prac="auto" data-pracv="si">Me salió</button><button type="button" class="btn" data-prac="auto" data-pracv="medio">Más o menos</button><button type="button" class="btn" data-prac="auto" data-pracv="no">No me salió</button></div>`;
      }
    }
    C.innerHTML = h;
  }
  function avanzar(){ P.resp = null; P.vio = false; P.i++; if (P.i >= P.orden.length) P.fase = "fin"; pintarPractica(); const C = $id("lp-prac-c"); if (C) C.scrollTop = 0; }
  function clicPractica(e){
    const b = e.target.closest("[data-prac]"); if (!b) return;
    const q = P.qs[P.orden[P.i]];
    switch (b.dataset.prac){
      case "salir": salirPractica(); return;
      case "empezar": P.fase = "pregunta"; break;
      case "mezclar": P.orden = mezclar(P.orden); P.fase = "pregunta"; break;
      case "elegir": if (P.resp != null) return; P.resp = +b.dataset.pracj; P.res.push({i: P.orden[P.i], ok: P.resp === correctaDe(q)}); break;
      case "sig": avanzar(); return;
      case "ver": P.vio = true; break;
      case "auto": { const v = b.dataset.pracv; P.res.push({i: P.orden[P.i], ok: v === "si" ? true : v === "medio" ? "medio" : false}); avanzar(); return; }
      case "repasar": P.orden = mezclar(P.res.filter(r => r.ok !== true).map(r => r.i)); P.i = 0; P.res = []; P.fase = "pregunta"; break;
      case "otra": P.orden = mezclar(P.qs.map((_, i) => i)); P.i = 0; P.res = []; P.fase = "pregunta"; break;
      default: return;
    }
    pintarPractica();
  }
  function salirPractica(){
    const d = $id("lp-prac");
    P.qs = []; P.res = []; P.orden = [];
    if (d && d.open) d.close();
    if (RE_HASH.test(location.hash || "")) quitarHash();
    /* así, si vuelve a tocar el mismo enlace, se abre de nuevo */
    ultimo = "";
  }
  window.lpPracticaAbrir = practicar;

  /* ================= abrir desde un enlace ================= */
  let ultimo = "";
  function desdeHash(h){
    const m = RE_HASH.exec(h || "");
    if (!m) return false;
    if (h === ultimo) return true;
    ultimo = h;
    const tipo = m[1], cod = m[2];
    decodificar(cod).then(d => {
      if (tipo === "practica"){
        /* se abre encima de cualquier bienvenida de la app */
        setTimeout(() => practicar(d, true), 350);
      } else {
        quitarHash();
        B.modo = "recibir"; B.rec = d; B.recErr = ""; B.recTxt = "";
        setTimeout(() => { const x = $id("lp-bco"); if (x && x.open) x.close(); abrirDlg(); }, 350);
      }
    }).catch(err => { quitarHash(); aviso(msjError(err)); });
    return true;
  }
  /* el enrutador de la app conoce solo sus propias direcciones: se le enseñan estas dos */
  try {
    if (typeof rtAbrirHash === "function"){
      const orig = rtAbrirHash;
      rtAbrirHash = function(){ if (desdeHash(location.hash || "")) return true; return orig.apply(this, arguments); };
    }
  } catch (e) {}
  window.addEventListener("hashchange", () => { desdeHash(location.hash || ""); });
  if (RE_HASH.test(HASH0)){
    if (location.hash !== HASH0){ try { history.replaceState(history.state, "", location.pathname + location.search + HASH0); } catch (e) {} }
    const ir = () => desdeHash(HASH0);
    if (document.readyState === "complete") setTimeout(ir, 0); else window.addEventListener("load", ir, {once: true});
  }

  /* ================= estilos y accesos ================= */
  if (!$id("lp-bco-css")){
    const s = document.createElement("style"); s.id = "lp-bco-css";
    s.textContent = `.lp-bco-qr{max-width:260px;margin:8px 0;background:#fff;padding:6px;border-radius:8px}.lp-bco-qr svg{width:100%;height:auto;display:block}
.lp-bco-qrg{width:min(70vh,80vw);background:#fff;padding:10px;border-radius:12px}.lp-bco-qrg svg{width:100%;height:auto;display:block}
.lp-bco-grande h2{font-size:clamp(28px,5vw,56px);margin:0}.lp-bco-grande{display:flex;flex-direction:column;align-items:center;gap:12px}
.lp-bco-ojo{background:var(--flag,#fff1bd);color:var(--flag-ink,#5f4a00);padding:8px 10px;border-radius:8px}
.lp-bco-lista{padding-left:1.2em}.lp-bco-lista li{margin:4px 0}
#lp-bco textarea{width:100%;font-family:ui-monospace,monospace;font-size:13px;word-break:break-all}#lp-bco .btn{white-space:normal;max-width:100%}
.lp-bco-prev{padding-left:1.4em;max-height:46vh;overflow:auto}.lp-bco-prev li{margin:5px 0;overflow-wrap:anywhere}
.lp-bco-tipo{font-size:.8em;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:0 5px;margin-right:4px;white-space:nowrap}
dialog.lp-prac{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:var(--surface,#fff);color:var(--ink,#111)}
dialog.lp-prac::backdrop{background:var(--surface,#fff)}
.lp-prac-in{display:flex;flex-direction:column;height:100%}
.lp-prac-top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line,#ccc);font-weight:600}
.lp-prac-c{flex:1;overflow:auto;padding:16px 16px 40px;max-width:44em;width:100%;margin:0 auto;box-sizing:border-box;font-size:clamp(17px,2.4vw,22px);line-height:1.45}
.lp-prac-c h2{font-size:1.4em;margin:.2em 0 .5em;overflow-wrap:anywhere}
.lp-prac-e{font-size:1.15em;font-weight:600;white-space:pre-wrap;overflow-wrap:anywhere}
.lp-prac-op{display:flex;flex-direction:column;gap:10px;margin:12px 0}
.lp-prac-o{display:flex;align-items:center;gap:12px;text-align:left;font:inherit;color:inherit;background:var(--surface-2,#f5f5f5);border:2px solid var(--line,#ccc);border-radius:12px;padding:12px 14px;min-height:56px;cursor:pointer;flex-wrap:wrap}
.lp-prac-o b{display:inline-flex;align-items:center;justify-content:center;min-width:2em;height:2em;border-radius:50%;background:var(--surface,#fff);border:2px solid var(--line,#ccc)}
.lp-prac-o span{flex:1;min-width:8em;overflow-wrap:anywhere}
.lp-prac-o.ok{border-color:var(--acc-verde,#1f6b52);background:var(--soft-verde,#e2eee8)}
.lp-prac-o.no{border-color:var(--warn,#9c3b22);background:var(--warn-soft,#fbe9e2)}
dialog.lp-prac .lp-prac-o:disabled{cursor:default;color:inherit;opacity:1}dialog.lp-prac .lp-prac-o.apagada{opacity:.55}
.lp-prac-m{flex:0 0 auto;font-size:.8em;font-weight:700}
.lp-prac-fb{font-weight:700;padding:10px 12px;border-radius:10px}.lp-prac-fb.bien{background:var(--soft-verde,#e2eee8);color:var(--acc-verde,#1f6b52)}.lp-prac-fb.mal{background:var(--warn-soft,#fbe9e2);color:var(--warn,#9c3b22)}
.lp-prac-bar{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.lp-prac-bar .btn{white-space:normal;max-width:100%;font-size:inherit}
.lp-prac-big{min-height:52px;padding-left:24px;padding-right:24px}
.lp-prac-nota{color:var(--muted,#555);font-size:.9em}
.lp-prac-res{font-size:1.6em}.lp-prac-rep li{margin:6px 0;overflow-wrap:anywhere}
.lp-prac-rbox{border:1px solid var(--line,#ccc);border-radius:10px;padding:8px 12px;white-space:pre-wrap;overflow-wrap:anywhere}
.lp-prac-r p{white-space:pre-wrap;overflow-wrap:anywhere}`;
    document.head.appendChild(s);
  }
  try {
    if (Array.isArray(CT_RUTAS)){
      if (!CT_RUTAS.some(r => r.id === "preg-colegas")) CT_RUTAS.push({id: "preg-colegas", t: "Compartir preguntas con colegas", d: "Un enlace o un QR con las preguntas marcadas, para que un colega las sume a su banco.", a: () => abrir("colegas"), p: [[/compart\w* (el |mi |las )?(banco|preguntas)|pasar\w* (las )?preguntas|preguntas de un colega|abrir preguntas/, 6]]});
      if (!CT_RUTAS.some(r => r.id === "preg-practica")) CT_RUTAS.push({id: "preg-practica", t: "Práctica por QR para estudiantes", d: "Cada estudiante practica las preguntas en su celular. No se guarda ni se envía nada.", a: () => abrir("practica"), p: [[/practica\w* (por|con) (qr|celular)|autoevaluaci\w*|repaso (en|por) (el )?celular|tarea interactiva|quizizz|blooket/, 6]]});
    }
  } catch (e) {}
})();
