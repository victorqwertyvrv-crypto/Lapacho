/* Lapacho: recomendar la app a colegas e instalarla (desde la versión 152 aligerada).
   Suma «Recomendar Lapacho» en Ajustes y junto a «Compartir con un colega»: un mensaje listo para
   mandar por WhatsApp o por cualquier app, el código QR para mostrar en pantalla grande y un cartel A4
   con el QR para la sala de profesores. Solo viaja el enlace a la aplicación: ningún dato del docente.
   Suma también «Instalar en el celular» cuando el navegador lo permite, y una bienvenida de una sola vez
   para quien abre por primera vez un enlace que le pasó un colega (una planificación o preguntas).
   Al pie de Ajustes suma el aviso de la licencia (GPL-3.0, Proyecto Lapacho) con enlaces al texto de la
   licencia y a las de las librerías.
   La práctica de estudiantes no muestra la bienvenida. No publica nada por su cuenta: cada envío lo
   hace el docente desde su teléfono. Guarda solo «lapacho-bienvenida» (si ya se mostró la bienvenida).
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && typeof qrSVG === "function" && document.getElementById("app");
  if (!listo()) return;
  const HASH0 = String(location.hash || "");
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = t => { try { toast(t); } catch (e) {} };
  const cerrar = id => { try { cerrarDialogo(id); } catch (e) { const d = $id(id); if (d && d.close) d.close(); } };
  const BASE_PUBLICA = "https://victorqwertyvrv-crypto.github.io/Lapacho/";
  const KEY_BIENV = "lapacho-bienvenida";

  function enlace(){
    let b = "";
    try { b = typeof cmpBaseUrl === "function" ? cmpBaseUrl() : ""; } catch (e) {}
    return b || BASE_PUBLICA;
  }
  const MENSAJE = () => `Te paso Lapacho, un planificador para docentes de secundaria de Tucumán. Arma planificaciones con el diseño curricular, lleva asistencia y notas, y trae herramientas para el aula. Es gratis, no pide cuenta y funciona sin internet: lo que guardás queda en tu celular.\n${enlace()}`;

  async function copiar(t){
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
    try { const ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove(); return ok; } catch (e) { return false; }
  }

  /* ---------- instalar ---------- */
  let pedido = null;
  const instalada = () => { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } };
  /* La página también reconoce los iPad que se presentan como una Mac, y no lo ofrece dentro de Claude */
  const esIOS = () => { try { return typeof iosSuelto === "function" ? !!iosSuelto() : /iPhone|iPad|iPod/i.test(navigator.userAgent || ""); } catch (e) { return false; } };
  const puedeInstalar = () => !instalada() && (!!pedido || esIOS());
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); pedido = e; pintarInstalar(); });
  window.addEventListener("appinstalled", () => { pedido = null; pintarInstalar(); aviso("Lapacho quedó instalada. La encontrás entre tus aplicaciones."); });
  async function instalar(){
    if (pedido){
      const p = pedido; pedido = null;
      try { await p.prompt(); const r = await p.userChoice; if (r && r.outcome !== "accepted") pedido = p; } catch (e) { pedido = p; }
      pintarInstalar(); return;
    }
    if (esIOS()){ try { if (typeof iosMostrar === "function" && iosMostrar()) return; } catch (e) {} aviso("En el iPhone o el iPad: tocá el botón Compartir de Safari y después «Agregar a inicio». Antes guardá una copia: ahí Lapacho arranca vacío."); return; }
    aviso("Este navegador no ofrece instalarla. Abrí Lapacho en Chrome y buscá «Instalar aplicación» en el menú de los tres puntos.");
  }
  function pintarInstalar(){
    const si = puedeInstalar();
    document.querySelectorAll("[data-lprec='instalar']").forEach(b => { b.hidden = !si; });
  }

  /* ---------- cartel A4 ---------- */
  async function cartel(){
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const link = enlace(), doc = new J({unit: "pt", format: "a4"}), W = 595.28, H = 841.89, M = 48;
    const verde = [31, 107, 82], tinta = [28, 29, 27], suave = [90, 96, 92];
    doc.setFillColor(...verde); doc.rect(0, 0, W, 10, "F"); doc.rect(0, H - 10, W, 10, "F");
    doc.setFont("helvetica", "bold"); doc.setTextColor(...verde); doc.setFontSize(64);
    doc.text("Lapacho", W / 2, M + 70, {align: "center"});
    doc.setFont("helvetica", "normal"); doc.setTextColor(...tinta); doc.setFontSize(20);
    doc.text(doc.splitTextToSize("Planificador para docentes de secundaria de Tucumán", W - 2 * M), W / 2, M + 108, {align: "center"});
    const items = ["Planificaciones con el diseño curricular", "Asistencia, notas y cierre del año", "Herramientas para el aula", "Gratis, sin cuenta y sin internet"];
    doc.setFontSize(17); let y = M + 160;
    items.forEach(t => { doc.setFillColor(...verde); doc.circle(M + 70, y - 6, 4, "F"); doc.text(t, M + 86, y); y += 28; });
    try {
      QR_LIB.stringToBytes = QR_LIB.stringToBytesFuncs["UTF-8"];
      const q = QR_LIB(0, "M"); q.addData(link, "Byte"); q.make();
      const n = q.getModuleCount(), lado = 300, c = lado / n, x0 = (W - lado) / 2, y0 = y + 20;
      doc.setFillColor(255, 255, 255); doc.rect(x0 - 16, y0 - 16, lado + 32, lado + 32, "F");
      doc.setFillColor(0, 0, 0);
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) doc.rect(x0 + k * c, y0 + r * c, c + .3, c + .3, "F");
      y = y0 + lado + 44;
    } catch (e) { aviso("No se pudo dibujar el código QR."); return; }
    doc.setFont("helvetica", "bold"); doc.setTextColor(...tinta); doc.setFontSize(22);
    doc.text("Escaneá con la cámara del celular", W / 2, y, {align: "center"});
    doc.setFont("helvetica", "normal"); doc.setTextColor(...suave); doc.setFontSize(13);
    doc.text(doc.splitTextToSize(link, W - 2 * M), W / 2, y + 26, {align: "center"});
    const blob = doc.output("blob");
    try { await guardarArchivo("cartel-lapacho.pdf", blob, "Cartel descargado. Imprimilo en A4."); }
    catch (e) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cartel-lapacho.pdf"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = $id("lp-rec");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-rec"; d.setAttribute("aria-labelledby", "lp-rec-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-rec-t">Recomendar Lapacho</h2><button type="button" class="linkbtn" data-lprec="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Mandale Lapacho a un colega. Solo viaja el enlace a la aplicación: nada de tus planificaciones, tus cursos ni tus datos.</p>
        <div class="f"><label for="lp-rec-msj">Mensaje</label><textarea id="lp-rec-msj" rows="6"></textarea></div>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lprec="whatsapp">Mandar por WhatsApp</button><button type="button" class="btn" data-lprec="enviar" id="lp-rec-env">Enviar…</button><button type="button" class="btn" data-lprec="copiar">Copiar el mensaje</button></div>
        <h3 class="lp-rec-h">En la sala de profesores o en una reunión</h3>
        <div class="qr-box lp-rec-qr" id="lp-rec-qr" role="img" aria-label="Código QR del enlace a Lapacho"></div>
        <div class="cur-bar"><button type="button" class="btn" data-lprec="grande">Mostrar el QR en pantalla grande</button><button type="button" class="btn" data-lprec="cartel">Cartel A4 con el QR</button></div>
        <div class="cur-bar"><button type="button" class="btn" data-lprec="instalar" hidden>Instalar Lapacho en este celular</button></div>
        <p class="lp-rec-est" id="lp-rec-est" role="status"></p>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    return d;
  }
  function abrir(){
    dialogo();
    $id("lp-rec-msj").value = MENSAJE();
    $id("lp-rec-env").hidden = typeof navigator.share !== "function";
    try { $id("lp-rec-qr").innerHTML = qrSVG(enlace()).svg; } catch (e) { $id("lp-rec-qr").innerHTML = ""; }
    $id("lp-rec-est").textContent = "";
    pintarInstalar();
    try { abrirDialogo("lp-rec"); } catch (e) { const d = $id("lp-rec"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpRecomendar = abrir;
  window.lpInstalar = instalar;
  window.lpPintarInstalar = pintarInstalar; /* «Tus primeros pasos» vuelve a dibujar su botón */

  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-lprec]"); if (!b) return;
    const msj = () => ($id("lp-rec-msj") || {}).value || MENSAJE();
    const est = t => { const x = $id("lp-rec-est"); if (x) x.textContent = t; else aviso(t); };
    switch (b.dataset.lprec){
      case "abrir": e.preventDefault(); abrir(); return;
      case "cerrar": cerrar("lp-rec"); return;
      case "copiar": est(await copiar(msj()) ? "Mensaje copiado. Pegalo en el chat o el grupo que quieras." : "No se pudo copiar. Seleccioná el mensaje y copialo a mano."); return;
      case "enviar": try { await navigator.share({title: "Lapacho", text: msj()}); } catch (err) {} return;
      case "whatsapp": {
        const w = window.open("https://wa.me/?text=" + encodeURIComponent(msj()), "_blank", "noopener");
        if (!w) est("El navegador no dejó abrir WhatsApp. Usá «Copiar el mensaje» y pegalo en el chat.");
        return;
      }
      case "grande": {
        let svg = ""; try { svg = qrSVG(enlace()).svg; } catch (err) {}
        if (!svg || typeof pantallaGrande !== "function") return;
        cerrar("lp-rec");
        pantallaGrande(`<div class="lp-rec-grande"><h2>Lapacho</h2><p>Planificador para docentes de secundaria de Tucumán. Gratis, sin cuenta y sin internet.</p><div class="lp-rec-qrg">${svg}</div><p class="pi-sub">Escaneá con la cámara del celular</p></div>`);
        return;
      }
      case "cartel": cartel(); return;
      case "instalar": instalar(); return;
      case "bienv-ayuda": quitarBienvenida(); try { const a = $id("btn-ayuda"); if (a) a.click(); } catch (err) {} return;
      case "bienv-cerrar": quitarBienvenida(); return;
    }
  });

  /* ---------- después de compartir una planificación ---------- */
  if (typeof renderCompartir === "function"){
    const orig = renderCompartir;
    renderCompartir = function(){
      orig.apply(this, arguments);
      try {
        const P = $id("cmp-panel");
        if (P && typeof CMP === "object" && CMP.modo === "enviar" && !P.querySelector("[data-lprec]"))
          P.insertAdjacentHTML("beforeend", `<p class="hint lp-rec-mas">¿Tu colega todavía no usa Lapacho? El enlace se lo abre igual. <button type="button" class="linkbtn" data-lprec="abrir">Recomendar Lapacho</button></p>`);
      } catch (e) {}
    };
  }

  /* ---------- bienvenida para quien llega por un enlace ---------- */
  function usaLapacho(){
    try {
      if (localStorage.getItem("planificador-cursos-v1")) return true;
      if (typeof libLeer === "function" && libLeer().length) return true;
    } catch (e) {}
    return false;
  }
  function quitarBienvenida(){ const s = $id("lp-bienv"); if (s) s.remove(); }
  function bienvenida(){
    const main = document.querySelector("main.layout") || $id("app"); if (!main || $id("lp-bienv")) return;
    main.insertAdjacentHTML("afterbegin", `<section class="lp-bienv" id="lp-bienv" aria-labelledby="lp-bienv-t">
      <h2 id="lp-bienv-t">Te lo compartió un colega desde Lapacho</h2>
      <p>Lapacho es un planificador para docentes de secundaria de Tucumán: planificaciones con el diseño curricular, asistencia, notas y herramientas para el aula. Es gratis, no pide cuenta y funciona sin internet. Lo que guardes queda en este celular.</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-lprec="instalar" hidden>Instalar en el celular</button><button type="button" class="btn btn-sm" data-lprec="bienv-ayuda">Ver cómo se usa</button><button type="button" class="btn btn-sm" data-lprec="bienv-cerrar">Cerrar</button></div>
    </section>`);
    pintarInstalar();
  }
  try {
    const visto = localStorage.getItem(KEY_BIENV);
    const deColega = /^#\/(abrir|preguntas)\//.test(HASH0);
    if (!visto){
      if (deColega && !usaLapacho()){ bienvenida(); localStorage.setItem(KEY_BIENV, "1"); }
      else if (!/^#\/practica\//.test(HASH0) && usaLapacho()) localStorage.setItem(KEY_BIENV, "1");
    }
  } catch (e) {}

  /* ---------- accesos ---------- */
  function boton(id, b, s, ref, clase, rol){
    if (!ref || $id(id)) return;
    const m = document.createElement("button");
    m.type = "button"; m.id = id; if (clase) m.className = clase; if (rol) m.setAttribute("role", rol);
    m.innerHTML = `<b>${b}</b><small>${s}</small>`;
    ref.insertAdjacentElement("afterend", m);
    return m;
  }
  const aj = $id("btn-offline") || $id("btn-respaldo");
  const r1 = boton("btn-recomendar", "Recomendar Lapacho", "Mandá el enlace a un colega o imprimí un cartel con QR", aj, "aj-item");
  if (r1) r1.addEventListener("click", () => abrir());
  const r2 = boton("btn-instalar", "Instalar en el celular", "Abrí Lapacho como una aplicación, también sin internet", $id("btn-recomendar"), "aj-item");
  if (r2){ r2.dataset.lprec = "instalar"; r2.hidden = true; }
  /* Aviso de la licencia al pie de Ajustes (GPL-3.0, sección 5 d: avisos legales en la interfaz). */
  const ajPop = aj && aj.parentElement;
  if (ajPop && !$id("aj-licencia")){
    ajPop.insertAdjacentHTML("beforeend", `<div class="aj-sep"></div><p class="hint aj-lic" id="aj-licencia">Lapacho es software libre, con licencia GPL-3.0. © 2026 Proyecto Lapacho. Se da sin garantía. <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener">Leer la licencia</a> · <a href="lib/LICENCIAS.txt" target="_blank" rel="noopener">Licencias de las librerías</a></p>`);
  }
  const cmp = $id("btn-compartir");
  const r3 = boton("btn-recomendar2", "Recomendar Lapacho", "Mandale la aplicación a un colega que no la usa", cmp, "", "menuitem");
  if (r3) r3.addEventListener("click", () => abrir());
  try { if (typeof LP_IC_ID === "object"){ LP_IC_ID["btn-recomendar2"] = LP_IC_ID["btn-compartir"] || "compartir"; } } catch (e) {}
  try { if (typeof lpIconizar === "function" && cmp) lpIconizar(cmp.parentElement); } catch (e) {}
  try { if (Array.isArray(CT_RUTAS)){
    if (!CT_RUTAS.some(r => r.id === "recomendar")) CT_RUTAS.push({id: "recomendar", t: "Recomendar Lapacho", d: "Mandá el enlace a un colega por WhatsApp, mostrá el QR o imprimí un cartel para la sala de profesores.", a: () => abrir(), p: [[/recomendar|compartir (la )?(app|aplicacion|lapacho)|pasar(le)? (la )?(app|lapacho)|cartel (con|del) qr|sala de profesores/, 6]]});
    if (!CT_RUTAS.some(r => r.id === "instalar")) CT_RUTAS.push({id: "instalar", t: "Instalar en el celular", d: "Abrí Lapacho como una aplicación del teléfono, también sin internet.", a: () => instalar(), p: [[/instalar|instalarla|instalarlo|como (una )?app|pantalla de inicio|acceso directo/, 6]]});
  } } catch (e) {}
  pintarInstalar();

  if (!$id("lp-rec-css")){
    const s = document.createElement("style"); s.id = "lp-rec-css";
    s.textContent = `#lp-rec textarea{width:100%}
.lp-rec-h{font-size:1em;margin:16px 0 6px}
.lp-rec-qr{max-width:240px;margin:6px auto}.lp-rec-qr svg{width:100%;height:auto;display:block;background:#fff;border-radius:8px}
.lp-rec-est{min-height:1.2em;color:var(--muted)}
.lp-rec-grande{text-align:center}.lp-rec-grande h2{font-size:2.4em;margin:0 0 .2em}
.lp-rec-qrg{width:min(70vmin,520px);margin:12px auto}.lp-rec-qrg svg{width:100%;height:auto;background:#fff;border-radius:12px}
.lp-bienv{margin:10px 12px 4px;padding:14px 16px;border-radius:12px;border:1px solid var(--line,#ccc);background:var(--card,transparent)}
.aj-lic{font-size:12px;line-height:1.45;overflow-wrap:break-word}.aj-lic a{color:inherit;text-decoration:underline}
.lp-bienv h2{font-size:1.1em;margin:0 0 6px}.lp-bienv p{margin:0 0 8px;overflow-wrap:break-word}`;
    document.head.appendChild(s);
  }
})();
