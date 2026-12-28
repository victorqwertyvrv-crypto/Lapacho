/* Lapacho: práctica por QR con las palabras del tema (desde la versión 152 aligerada).
   Suma «Práctica por QR» en «Sopa de letras y crucigrama», «Bingo y memotest», «Adiviná la palabra» y
   «Abecedario del tema». Con las palabras del tema y sus pistas arma un enlace y un QR. Cada estudiante lo abre
   en su celular y repasa a su ritmo de dos maneras:
   - Tarjetas: lee la pista, piensa la palabra, la da vuelta y marca si la sabía.
   - Escribir: lee la pista y escribe la palabra; las tildes y las mayúsculas no cuentan.
   Al final ve cuántas salieron y puede repasar solo las que faltaron.
   Todo viaja dentro del enlace, comprimido como en la práctica por QR del banco de preguntas: no hay servidor.
   Lo que responde cada estudiante queda solo en la memoria de su celular mientras practica: no se guarda ni se
   envía, y el docente no recibe nada. Antes de armar el enlace, las palabras y pistas pasan por iaAnonimizar.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  /* el enlace se lee antes de que la app cambie la dirección */
  const HASH0 = String(location.hash || "");
  const listo = () => typeof cmpB64 === "function" && typeof cmpDeB64 === "function" && typeof cmpFlujo === "function" && typeof abrirDialogo === "function";
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const may = t => t ? t.charAt(0).toLocaleUpperCase("es") + t.slice(1) : t;
  const esLetra = ch => /\p{L}/u.test(ch);
  const nLetras = w => [...w].filter(esLetra).length;
  /* para comparar lo que escribe el estudiante: sin tildes, mayúsculas, espacios ni signos */
  const comparar = t => String(t || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]/gu, "");
  const MAXP = 40, MAXL = 28, MINP = 2, QR_MAX = 1800, COD_MAX = 60000, JSON_MAX = 100000;
  const RE_HASH = /^#\/palabras\/(P[01]\.[A-Za-z0-9_-]{4,})$/;
  const DLG_JUEGOS = {"lp-sc": "lpsc", "lp-bm": "lpbm", "lp-ad": "lpad", "lp-ab": "lpab"};

  /* ================= armar y leer el código ================= */
  const T = window.lpPalabrasTema = window.lpPalabrasTema || {tit: "", pal: ""};
  function leer(){
    const vistos = new Set(), lista = [];
    String(T.pal || "").split("\n").forEach(l => {
      l = l.trim(); if (!l) return;
      const k = l.indexOf(":"), w = (k > 0 ? l.slice(0, k) : l).trim().replace(/\s+/g, " "), pista = k > 0 ? l.slice(k + 1).trim() : "";
      if (!w || !nLetras(w) || w.length > MAXL) return;
      const c = comparar(w); if (vistos.has(c)) return;
      vistos.add(c); lista.push({w, p: pista.slice(0, 300)});
    });
    return lista.slice(0, MAXP);
  }
  function paquete(){
    const anon = {nombres: 0, salud: 0, otros: 0, dudas: [], quien: new Map()};
    const limpio = t => {
      if (!t) return t;
      const r = iaAnonimizar(t, {quien: anon.quien}); anon.nombres += r.nombres; anon.salud += r.salud; anon.otros += r.otros; anon.dudas.push(...r.dudas); return r.texto;
    };
    /* una palabra del juego que resulta ser de un estudiante no se puede cambiar por otra cosa: no va */
    const p = leer().map(x => [limpio(x.w) === x.w ? x.w : "", limpio(x.p)]).filter(x => x[0]);
    const tit = limpio(String(T.tit || "").trim().slice(0, 120));
    return {datos: {t: "pal", n: 1, tit, p}, anon};
  }
  async function codificar(obj){
    const u8 = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === "function"){ try { return "P1." + cmpB64(await cmpFlujo(u8, CompressionStream)); } catch (e) {} }
    return "P0." + cmpB64(u8);
  }
  function validar(d){
    if (!d || typeof d !== "object" || d.t !== "pal" || !Array.isArray(d.p)) throw new Error("formato");
    const txt = (t, n) => typeof t === "string" ? t.slice(0, n).trim() : "";
    const p = d.p.slice(0, MAXP).map(x => Array.isArray(x) ? {w: txt(x[0], MAXL), p: txt(x[1], 300)} : null).filter(x => x && x.w && nLetras(x.w));
    if (p.length < 1) throw new Error("vacio");
    return {tit: txt(d.tit, 120), p};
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
  const MSJ_ERR = {grande: "El enlace es demasiado largo.", navegador: "Este navegador no puede abrir el enlace. Probá con Chrome o actualizalo.", vacio: "El enlace no trae palabras para practicar."};
  const msjError = e => MSJ_ERR[e && e.message] || "No se pudo abrir. Revisá que el enlace esté completo.";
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
  async function copiar(t){
    try { if (navigator.clipboard && window.isSecureContext){ await navigator.clipboard.writeText(t); return true; } } catch (e) {}
    try { if (typeof copyTextFallback === "function") return !!copyTextFallback(t); } catch (e) {}
    return false;
  }

  /* ================= la ventana del docente ================= */
  const D = {n: 0, sp: 0, cod: "", link: "", anon: null, tit: "", datos: null};
  function dialogo(){
    let d = $id("lp-pqr");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-pqr"; d.setAttribute("aria-labelledby", "lp-pqr-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-pqr-t">Práctica por QR con las palabras</h2><button type="button" class="linkbtn" data-pqr="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll" id="lp-pqr-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("close", () => { const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function notaAnon(){
    const a = D.anon; if (!a) return "";
    const p = [];
    if (a.nombres) p.push(plural(a.nombres, "nombre de estudiante", "nombres de estudiantes"));
    if (a.salud) p.push(plural(a.salud, "dato de salud", "datos de salud"));
    if (a.otros) p.push(plural(a.otros, "dato de contacto o documento", "datos de contacto o documentos"));
    return p.length ? `<p class="lp-bco-ojo">Antes de armar el enlace saqué ${p.join(", ")}. Revisá las pistas por si algo quedó raro.</p>` : "";
  }
  function pintar(){
    const P = $id("lp-pqr-panel"); if (!P) return;
    if (D.n < MINP){ P.innerHTML = `<p>Primero escribí al menos ${MINP} palabras del tema, con la pista después de dos puntos, en el juego que tenías abierto. Después volvé a tocar «Práctica por QR».</p>`; return; }
    if (!D.cod){ P.innerHTML = `<p class="hint">Armando el enlace con ${plural(D.n, "palabra", "palabras")}…</p>`; return; }
    if (!D.link){ P.innerHTML = `<p>Para la práctica por QR hace falta abrir Lapacho desde su dirección de internet, no desde un archivo guardado.</p>`; return; }
    const svg = qr(D.link), share = typeof navigator.share === "function";
    P.innerHTML = `<p class="hint">Van ${plural(D.n, "palabra", "palabras")}${D.tit ? ` de «${esc(D.tit)}»` : ""}. Cada estudiante escanea el QR o abre el enlace y repasa a su ritmo: con tarjetas (lee la pista y piensa la palabra) o escribiendo la palabra.</p>
      ${svg ? `<div class="lp-bco-qr">${svg}</div>` : `<p class="lp-bco-ojo">Son muchas palabras o pistas largas para un QR. Usá menos palabras o mandá el enlace por el grupo del curso.</p>`}
      <div class="cur-bar">${svg ? `<button type="button" class="btn btn-sm btn-primary" data-pqr="proyectar">Proyectar el QR</button>` : ""}<button type="button" class="btn btn-sm${svg ? "" : " btn-primary"}" data-pqr="copiar">Copiar el enlace</button>${share ? `<button type="button" class="btn btn-sm" data-pqr="compartir">Mandar por WhatsApp u otra app</button>` : ""}<button type="button" class="btn btn-sm" data-pqr="probar">Probarla yo</button></div>
      <ul class="lp-bco-lista">
        <li>No hace falta cuenta, nombre ni instalar nada. Necesitan internet solo para abrir el enlace.</li>
        <li>Lo que responde cada estudiante queda solo en su celular mientras practica. No se guarda ni se envía, así que vos no recibís nada.</li>
        ${D.sp ? `<li>${D.sp === 1 ? "Una palabra no tiene pista: se muestra" : `${D.sp} palabras no tienen pista: se muestra`} cuántas letras tiene y con cuál empieza.</li>` : ""}
      </ul>${notaAnon()}`;
  }
  async function abrir(){
    const arma = () => { try { return paquete(); } catch (e) { aviso(IA_FALLA); return null; } };
    let R = arma(); if (!R) return;
    if (R.anon.dudas.length){ if (!(await new Promise(ok => iaPreguntar(R.anon.dudas, () => ok(true), () => ok(false))))) return; R = arma(); if (!R) return; }
    const {datos, anon} = R;
    D.n = datos.p.length; D.sp = datos.p.filter(x => !x[1]).length; D.anon = anon; D.tit = datos.tit; D.datos = datos; D.cod = ""; D.link = "";
    dialogo(); pintar();
    const d = $id("lp-pqr");
    if (!d.open){ try { abrirDialogo("lp-pqr"); } catch (e) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); } }
    if (D.n < MINP) return;
    try { D.cod = await codificar(datos); } catch (e) { aviso("No se pudo armar el enlace en este navegador."); return; }
    if (D.cod.length > COD_MAX){ D.cod = ""; const P = $id("lp-pqr-panel"); if (P) P.innerHTML = `<p>Son demasiadas palabras para un enlace. Usá menos y probá de nuevo.</p>`; return; }
    const b = base();
    D.link = b ? `${b}#/palabras/${D.cod}` : "";
    pintar();
  }
  window.lpPalabrasQR = abrir;
  async function clic(e){
    const b = e.target.closest("[data-pqr]"); if (!b) return;
    switch (b.dataset.pqr){
      case "cerrar": try { cerrarDialogo("lp-pqr"); } catch (err) { $id("lp-pqr").close(); } return;
      case "copiar": aviso(await copiar(D.link) ? "Enlace copiado." : "No se pudo copiar. Mantené apretado el QR o compartilo con otra app."); return;
      case "compartir": try { await navigator.share({title: "Palabras para repasar", text: "Palabras del tema para repasar a tu ritmo. Tus respuestas no se guardan ni se envían:", url: D.link}); } catch (err) {} return;
      case "proyectar": {
        const svg = qr(D.link); if (!svg || typeof pantallaGrande !== "function") return;
        try { cerrarDialogo("lp-pqr"); } catch (err) { $id("lp-pqr").close(); }
        pantallaGrande(`<div class="lp-bco-grande"><h2>Escaneá para repasar</h2><div class="lp-bco-qrg">${svg}</div><p>${esc(D.tit || "Palabras del tema")} · ${plural(D.n, "palabra", "palabras")}</p><p class="pi-sub">Tus respuestas no se guardan ni se envían a nadie.</p></div>`);
        return;
      }
      case "probar": { try { const d = await decodificar(D.cod); try { cerrarDialogo("lp-pqr"); } catch (err) { $id("lp-pqr").close(); } practicar(d, false); } catch (err) { aviso(msjError(err)); } return; }
    }
  }

  /* botón «Práctica por QR» en los juegos de palabras, al lado de «Armar» */
  function botones(){
    Object.keys(DLG_JUEGOS).forEach(id => {
      const d = $id(id); if (!d || d.querySelector("[data-pqr-abrir]")) return;
      const armar = d.querySelector(`[data-${DLG_JUEGOS[id]}="armar"]`); if (!armar || !armar.parentElement) return;
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn"; b.dataset.pqrAbrir = id; b.textContent = "Práctica por QR";
      b.title = "Un QR para que cada estudiante repase estas palabras en su celular";
      armar.parentElement.appendChild(b);
      b.addEventListener("click", () => { const sal = () => { try { cerrarDialogo(id); } catch (err) { if (d.open) d.close(); } }; sal(); abrir(); });
    });
  }

  /* ================= la práctica del estudiante ================= */
  /* todo vive en esta variable: no se escribe en el celular ni se manda a ningún lado */
  const P = {ps: [], orden: [], i: 0, res: [], tit: "", modo: "tarjetas", fase: "inicio", vio: false, resp: null};
  function dlgPractica(){
    let d = $id("lp-ppal");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "lp-ppal"; d.className = "lp-prac"; d.setAttribute("aria-labelledby", "lp-ppal-t");
    d.innerHTML = `<div class="lp-prac-in"><div class="lp-prac-top"><span id="lp-ppal-t" class="lp-prac-tit"></span><button type="button" class="btn btn-sm" data-ppal="salir">Salir</button></div><div id="lp-ppal-c" class="lp-prac-c" aria-live="polite"></div></div>`;
    document.body.appendChild(d);
    d.addEventListener("click", clicPractica);
    d.addEventListener("submit", ev => { ev.preventDefault(); comprobar(); });
    d.addEventListener("cancel", ev => { ev.preventDefault(); salirPractica(); });
    return d;
  }
  function practicar(datos, alumno){
    P.ps = datos.p; P.tit = datos.tit || "Palabras para repasar"; P.alumno = !!alumno;
    P.orden = mezclar(P.ps.map((_, i) => i)); P.i = 0; P.res = []; P.fase = "inicio"; P.vio = false; P.resp = null;
    const d = dlgPractica();
    pintarPractica();
    if (!d.open){ try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
    const b = d.querySelector('[data-ppal="tarjetas"]'); if (b) b.focus();
  }
  const pistaDe = x => x.p ? esc(may(x.p)) : `<span class="lp-ppal-sin">Tiene ${nLetras(x.w)} letras y empieza con ${esc([...x.w].find(esLetra).toLocaleUpperCase("es"))}.</span>`;
  function pintarPractica(){
    const t = $id("lp-ppal-t"), C = $id("lp-ppal-c"); if (!C) return;
    const N = P.orden.length;
    if (P.fase === "inicio"){
      if (t) t.textContent = "Repaso";
      C.innerHTML = `<h2>${esc(P.tit)}</h2><p>${plural(P.ps.length, "palabra", "palabras")} para repasar a tu ritmo. Elegí cómo:</p>
        <div class="lp-ppal-modos">
          <button type="button" class="lp-prac-o" data-ppal="tarjetas"><b>1</b><span><strong>Tarjetas</strong><br>Leé la pista, pensá la palabra y dala vuelta para ver si la sabías.</span></button>
          <button type="button" class="lp-prac-o" data-ppal="escribir"><b>2</b><span><strong>Escribir la palabra</strong><br>Leé la pista y escribí la palabra. Las tildes no cuentan.</span></button>
        </div>
        <p class="lp-prac-nota">Tus respuestas quedan solo en este celular mientras practicás. No se guardan ni se envían a nadie, tampoco a tu docente.</p>`;
      return;
    }
    if (P.fase === "fin"){
      if (t) t.textContent = "Terminaste";
      const ok = P.res.filter(r => r.ok).length, mal = P.res.filter(r => !r.ok);
      C.innerHTML = `<h2>¡Terminaste!</h2><p class="lp-prac-res"><b>${ok}</b> de ${P.res.length} ${P.modo === "tarjetas" ? "las sabías" : "bien"}</p>
        ${mal.length ? `<p>Para repasar:</p><ol class="lp-prac-rep">${mal.map(r => { const x = P.ps[r.i]; return `<li><b>${esc(x.w)}</b>${x.p ? `: ${esc(x.p)}` : ""}</li>`; }).join("")}</ol>` : `<p>Te salieron todas.</p>`}
        <div class="lp-prac-bar">${mal.length ? `<button type="button" class="btn btn-primary" data-ppal="repasar">${mal.length === 1 ? "Repasar la que faltó" : `Repasar las ${mal.length} que faltaron`}</button>` : ""}<button type="button" class="btn" data-ppal="otra">Empezar de nuevo</button><button type="button" class="btn" data-ppal="cambiar">${P.modo === "tarjetas" ? "Probar escribiéndolas" : "Probar con tarjetas"}</button><button type="button" class="btn" data-ppal="salir">Salir</button></div>
        <p class="lp-prac-nota">Esto no se guardó ni se envió. Si cerrás la página, se borra.</p>`;
      return;
    }
    const x = P.ps[P.orden[P.i]];
    if (t) t.textContent = `Palabra ${P.i + 1} de ${N}`;
    let h = `<p class="lp-ppal-lbl">Pista</p><p class="lp-prac-e lp-ppal-pista">${pistaDe(x)}</p>`;
    if (P.modo === "tarjetas"){
      if (!P.vio) h += `<div class="lp-prac-bar"><button type="button" class="btn btn-primary lp-prac-big" data-ppal="ver">Ver la palabra</button></div>`;
      else h += `<p class="lp-ppal-w">${esc(x.w)}</p><p>¿La sabías?</p><div class="lp-prac-bar"><button type="button" class="btn btn-primary lp-prac-big" data-ppal="auto" data-ppalv="si">Sí, la sabía</button><button type="button" class="btn lp-prac-big" data-ppal="auto" data-ppalv="no">Todavía no</button></div>`;
    } else if (P.resp == null){
      h += `<form class="lp-ppal-form"><label for="lp-ppal-in" class="lp-ppal-lbl">Tu respuesta</label><input id="lp-ppal-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" enterkeyhint="done">
        <div class="lp-prac-bar"><button type="submit" class="btn btn-primary lp-prac-big">Comprobar</button><button type="button" class="btn" data-ppal="nose">No sé</button></div></form>`;
    } else {
      const bien = P.resp === true;
      h += `<p class="lp-prac-fb ${bien ? "bien" : "mal"}" role="status">${bien ? `¡Bien! Es <b>${esc(x.w)}</b>.` : `Era <b>${esc(x.w)}</b>.`}</p>
        <div class="lp-prac-bar"><button type="button" class="btn btn-primary lp-prac-big" data-ppal="sig">${P.i + 1 < N ? "Siguiente" : "Ver cómo me fue"}</button></div>`;
    }
    C.innerHTML = h;
  }
  function comprobar(){
    if (P.modo !== "escribir" || P.resp != null || P.fase !== "palabra") return;
    const inp = $id("lp-ppal-in"), x = P.ps[P.orden[P.i]];
    const v = inp ? inp.value : "";
    if (!comparar(v)){ if (inp) inp.focus(); return; }
    P.resp = comparar(v) === comparar(x.w);
    P.res.push({i: P.orden[P.i], ok: P.resp});
    pintarPractica(); enfocar("sig");
  }
  const enfocar = k => { const b = document.querySelector(`#lp-ppal [data-ppal="${k}"]`) || document.querySelector("#lp-ppal-in"); if (b) b.focus({preventScroll: true}); };
  function avanzar(){
    P.vio = false; P.resp = null; P.i++;
    if (P.i >= P.orden.length) P.fase = "fin";
    pintarPractica();
    const C = $id("lp-ppal-c"); if (C) C.scrollTop = 0;
    if (P.fase === "fin") return;
    if (P.modo === "escribir"){ const i = $id("lp-ppal-in"); if (i) i.focus(); } else enfocar("ver");
  }
  function empezar(modo, orden){
    P.modo = modo; P.orden = orden; P.i = 0; P.res = []; P.vio = false; P.resp = null; P.fase = "palabra";
    pintarPractica();
    if (modo === "escribir"){ const i = $id("lp-ppal-in"); if (i) i.focus(); } else enfocar("ver");
  }
  function clicPractica(e){
    const b = e.target.closest("[data-ppal]"); if (!b) return;
    const todas = () => mezclar(P.ps.map((_, i) => i));
    switch (b.dataset.ppal){
      case "salir": salirPractica(); return;
      case "tarjetas": empezar("tarjetas", todas()); return;
      case "escribir": empezar("escribir", todas()); return;
      case "ver": P.vio = true; pintarPractica(); enfocar("auto"); return;
      case "auto": P.res.push({i: P.orden[P.i], ok: b.dataset.ppalv === "si"}); avanzar(); return;
      case "nose": if (P.resp != null) return; P.resp = false; P.res.push({i: P.orden[P.i], ok: false}); pintarPractica(); enfocar("sig"); return;
      case "sig": avanzar(); return;
      case "repasar": empezar(P.modo, mezclar(P.res.filter(r => !r.ok).map(r => r.i))); return;
      case "otra": empezar(P.modo, todas()); return;
      case "cambiar": empezar(P.modo === "tarjetas" ? "escribir" : "tarjetas", todas()); return;
    }
  }
  function salirPractica(){
    const d = $id("lp-ppal");
    P.ps = []; P.res = []; P.orden = [];
    if (d && d.open) d.close();
    if (RE_HASH.test(location.hash || "")) quitarHash();
    /* así, si vuelve a tocar el mismo enlace, se abre de nuevo */
    ultimo = "";
  }

  /* ================= abrir desde un enlace ================= */
  let ultimo = "";
  function desdeHash(h){
    const m = RE_HASH.exec(h || "");
    if (!m) return false;
    if (h === ultimo) return true;
    ultimo = h;
    decodificar(m[1]).then(d => { setTimeout(() => practicar(d, true), 350); }).catch(err => { quitarHash(); aviso(msjError(err)); });
    return true;
  }
  /* el enrutador de la app conoce solo sus propias direcciones: se le enseña esta */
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
  if (!$id("lp-pqr-css")){
    const s = document.createElement("style"); s.id = "lp-pqr-css";
    /* la práctica usa los estilos de la práctica del banco de preguntas (lp-prac-*); acá van solo los propios */
    s.textContent = `.lp-ppal-modos{display:flex;flex-direction:column;gap:12px;margin:14px 0}
.lp-ppal-modos .lp-prac-o strong{font-size:1.05em}
.lp-ppal-lbl{color:var(--muted,#555);font-size:.85em;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin:.4em 0 .2em;display:block}
.lp-ppal-pista{font-size:1.3em;line-height:1.35}
.lp-ppal-sin{color:var(--muted,#555)}
.lp-ppal-w{font-size:clamp(28px,9vw,56px);font-weight:800;color:#d8579b;margin:.3em 0;overflow-wrap:anywhere;hyphens:auto}
.lp-ppal-form input{width:100%;box-sizing:border-box;font-size:1.2em;padding:12px 14px;border:2px solid var(--line,#ccc);border-radius:12px;background:var(--surface-2,#f5f5f5);color:inherit}
.lp-ppal-form input:focus{outline:3px solid var(--accent,#1f6b52);outline-offset:1px}
.lp-prac-rep b{color:inherit}`;
    document.head.appendChild(s);
  }
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "palabras-qr")) CT_RUTAS.push({id: "palabras-qr", t: "Práctica por QR con las palabras del tema", d: "Un QR para que cada estudiante repase las palabras del tema en su celular, con tarjetas o escribiéndolas. No se guarda ni se envía nada.", a: () => abrir(), p: [[/palabras? (por|con) qr|repas\w* (las )?palabras|tarjetas de (estudio|repaso)|flashcards?|vocabulario (por|con) (qr|celular)/, 6]]}); } catch (e) {}
  botones();
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; botones(); }); }).observe($id("app") || document.body, {childList: true});
})();
