/* ============================================================
   Versión 73: evolución gráfica
   - Un color por grupo de herramientas: planificar (verde), la clase (azul), evaluar y acompañar (violeta),
     la escuela (rosa lapacho) y la carrera (ocre). Se aplica a los íconos del menú lateral, de «Más», de los menús
     desplegables y de los accesos del inicio (atributo data-gr). Los colores están en p87.css, para claro y oscuro.
   - Cada ventana muestra en el título su ícono dentro de un círculo de su color (CSS con máscaras SVG).
   - Animaciones suaves al abrir ventanas y pestañas, y tarjetas que se elevan al pasar el mouse.
     Con «reducir movimiento» del sistema no se anima nada.
   Solo capa visual: no cambia datos ni funciones.
   ============================================================ */
const LP_GR = {
  plan:["btn-nueva", "btn-lib", "btn-libreto", "btn-banco", "btn-biblio", "btn-coher", "btn-contame", "btn-fotoia", "btn-devol", "btn-formato", "btn-texto", "btn-a4m", "btn-compartir", "btn-ayuda"],
  clase:["btn-repaso", "btn-ausencia", "btn-sinvoz", "btn-rutinas", "btn-dinam", "btn-ia", "btn-qr", "btn-imprimir", "btn-suplente", "btn-sintec"],
  evaluar:["btn-curso", "btn-preg", "btn-ppi"],
  escuela:["btn-feria", "btn-muestra", "btn-conv", "btn-derechos", "btn-diasesc", "btn-cierre", "btn-salidas", "btn-actos", "btn-actas", "btn-entregas"],
  carrera:["btn-cargos", "btn-capac", "btn-legajo", "btn-tramites", "btn-licalc", "btn-carpeta", "btn-cole", "btn-lineas"]
};
const LP_GR_ID = Object.fromEntries(Object.entries(LP_GR).flatMap(([g, L]) => L.map(id => [id, g])));
const LP_GR_TXT = [[/^preparar|^para la clase/, "plan"], [/^en el aula/, "clase"], [/^proyectos|^gestion|^para la escuela/, "escuela"], [/^tu carrera|^carrera/, "carrera"]];
function lpIconizar(raiz){
  lpIconizarV72(raiz);
  try {
    (raiz || document).querySelectorAll("[data-proxy]:not([data-gr]), .menu-pop [role='menuitem'][id]:not([data-gr])").forEach(b => {
      const g = LP_GR_ID[b.dataset.proxy || b.id]; b.dataset.gr = g || "";
    });
    (raiz || document).querySelectorAll("#sidenav .sn-d > summary:not([data-gr]), .hoja-d > summary:not([data-gr]), .menu-pop .menu-g:not([data-gr])").forEach(s => {
      const n = norm(((s.querySelector(".hoja-dn") || s).textContent || "").trim()), m = LP_GR_TXT.find(([re]) => re.test(n)); s.dataset.gr = m ? m[1] : "";
    });
  } catch (e) { logSilencioso(e); }
}

/* ============================================================
   Versión 74: avisos con ícono
   Los avisos breves (toast) muestran un ícono: un tilde verde cuando algo salió bien y un signo naranja cuando
   falta algo o no se pudo. Entran con un movimiento suave (salvo con «reducir movimiento»). Solo capa visual.
   ============================================================ */
const LP_TOAST_AVISO = /^escrib[ií] |no se pudo|error|no hay |eleg[ií] |\bfaltan?\b|revis[aá]|primero|todav[ií]a no|no se encontr|inv[aá]lid|no coincide|demasiado|no tiene|no es /i;
let DESHACER_N = 0; /* cuántas veces se ofreció «Deshacer» */
/* El aviso va dentro de la pantalla que está delante; si no, queda tapado y no se puede tocar «Deshacer» */
function avisoArriba(){
  const D = [...document.querySelectorAll("dialog[open]")].filter(x => x.matches(":modal")), a = $("toast"); if (!a) return;
  /* al cerrar una ventana armada después del arranque, el aviso quedaba adentro y no se veía */
  if (!D.length){ const c = a.closest("dialog"); if (c && !c.open) $("app").appendChild(a); return; }
  const f = document.activeElement && document.activeElement.closest("dialog[open]"), d = D.includes(f) ? f : D[D.length - 1];
  if (!d.contains(a)) d.appendChild(a);
}
function toast(msg, action){
  avisoArriba();
  if (arguments[1] && arguments[1].label === "Deshacer") DESHACER_N++;
  toastV73(msg, action);
  try {
    const t = $("toast"); if (!t) return;
    t.dataset.tono = LP_TOAST_AVISO.test(String(msg || "")) ? "aviso" : "ok";
    t.classList.remove("lp-toast-in"); void t.offsetWidth; t.classList.add("lp-toast-in");
  } catch (e) { logSilencioso(e); }
}

/* Recorrido de bienvenida: un dibujo por paso, con los colores de cada grupo */
const LP_BV_ILUS = [
  () => `<svg class="bv-ilus" viewBox="0 0 180 100" aria-hidden="true" focusable="false">
    <circle cx="140" cy="28" r="13" fill="#f2b84b" opacity=".9"/><g stroke="#f2b84b" stroke-width="2.4" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0-19v-5" transform="translate(140 28) rotate(${a})"/>`).join("")}</g>
    <rect x="40" y="20" width="76" height="66" rx="8" fill="var(--surface)" stroke="var(--g-plan)" stroke-width="2"/>
    <path d="M40 28a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v8H40z" fill="var(--g-plan)"/>
    <text x="78" y="70" text-anchor="middle" font-family="Georgia,serif" font-size="26" font-weight="700" fill="var(--g-plan)">21</text>
    <path d="M58 16v10M98 16v10" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
    <path d="M6 94c14-4 24-12 32-24" fill="none" stroke="var(--acc-verde,var(--accent))" stroke-width="2" stroke-linecap="round" opacity=".6"/>${lpFlor(22, 84, 4.5)}${lpFlor(34, 76, 3.6)}</svg>`,
  () => `<svg class="bv-ilus" viewBox="0 0 180 100" aria-hidden="true" focusable="false">
    <rect x="104" y="12" width="60" height="78" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>
    <path d="M114 28h40M114 38h32M114 48h38M114 58h26M114 68h36" stroke="var(--muted)" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>
    ${[[24, 30, "1"], [44, 52, "2"], [64, 74, "3"]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="11" fill="color-mix(in srgb,var(--g-plan) 16%,var(--surface))" stroke="var(--g-plan)" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="var(--g-plan)">${n}</text>`).join("")}
    <path d="M78 74h14m-5-5 5 5-5 5" fill="none" stroke="var(--g-plan)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>${lpFlor(160, 16, 4.5)}</svg>`,
  () => `<svg class="bv-ilus" viewBox="0 0 180 100" aria-hidden="true" focusable="false">
    ${[[30, 0.85], [58, 1], [86, 0.85]].map(([x, s]) => `<g transform="translate(${x} 58) scale(${s})" fill="color-mix(in srgb,var(--g-evaluar) 18%,var(--surface))" stroke="var(--g-evaluar)" stroke-width="2"><circle cx="0" cy="-20" r="10"/><path d="M-17 22v-8a17 17 0 0 1 34 0v8z"/></g>`).join("")}
    <g transform="translate(122 40)" stroke="var(--g-carrera)" stroke-width="2" fill="color-mix(in srgb,var(--g-carrera) 16%,var(--surface))"><rect x="0" y="10" width="46" height="34" rx="5"/><path d="M14 10V4h18v6" fill="none"/><path d="M0 24h46" fill="none"/></g>
    ${lpFlor(150, 18, 4.5)}${lpFlor(162, 26, 3.4)}</svg>`
];
function renderBienv(){
  renderBienvV74();
  try { const p = $("bienv-panel"), f = LP_BV_ILUS[bienvPaso]; if (p && f && !p.querySelector(".bv-ilus")) p.insertAdjacentHTML("afterbegin", f()); } catch (e) { logSilencioso(e); }
}

/* ============================================================
   Versión 76: más fácil en el celular
   - Lista: tocar el nombre de un estudiante pasa al estado siguiente (P → A → T → R → P). Los botones P, A, T y R
     siguen igual; es un atajo más para pasar lista con una mano.
   - Atajos del ícono: la app instalada abre directo «Pasar lista», «Modo aula» o «Nueva planificación»
     (?abrir=lista | aula | nueva | hoy; los define manifest.json). Sin el parámetro, todo igual.
   - Modo aula: un aviso «Pantalla encendida» cuando el celular no se va a apagar solo.
   - Consejo para dictar con el micrófono del teclado en los campos largos (solo pantallas táctiles, se puede cerrar).
   - Tirar hacia abajo ya no recarga la página por accidente (overscroll-behavior en p90.css).
   ============================================================ */
const LP_ASIS_CICLO = ["P", "A", "T", "R"];
const LP_TIP_DICTAR = "lapacho-tip-dictar-v1";
function lpAsisSiguiente(li){
  const bs = [...li.querySelectorAll(".asis-btns [data-asis]")]; if (!bs.length) return;
  const act = bs.find(b => b.getAttribute("aria-pressed") === "true"), k = act ? act.dataset.asis.split(":")[1] : "";
  const sig = LP_ASIS_CICLO[(LP_ASIS_CICLO.indexOf(k) + 1) % LP_ASIS_CICLO.length];
  const b = bs.find(x => x.dataset.asis.endsWith(":" + sig)); if (b) b.click();
}
async function pantallaEncendida(on){
  await pantallaEncendidaV75(on);
  lpChipPantalla();
}
function lpChipPantalla(){
  try {
    const tt = document.querySelector("#aula .aula-tt"); if (!tt) return;
    let ch = $("aula-pantalla");
    if (!ch){ tt.insertAdjacentHTML("beforeend", `<span class="aula-pant" id="aula-pantalla" hidden>${lpSvg("sol", "lp-ic")}Pantalla encendida</span>`); ch = $("aula-pantalla"); }
    ch.hidden = !(typeof wakeAula !== "undefined" && wakeAula && !wakeAula.released && !$("aula").hidden);
  } catch (e) { logSilencioso(e); }
}
function lpTipDictar(){
  try {
    if (!matchMedia("(pointer:coarse)").matches) return;
    let visto = false; try { visto = !!localStorage.getItem(LP_TIP_DICTAR); } catch (e) { visto = true; }
    const F = $("form-secs"); if (visto || !F || $("lp-dicta")) return;
    F.insertAdjacentHTML("afterbegin", `<p class="lp-dicta" id="lp-dicta">${lpSvg("chat", "lp-ic")}<span>En los campos largos podés dictar: tocá el micrófono del teclado y hablá.</span><button type="button" class="linkbtn" data-dicta="ok">Entendido</button></p>`);
  } catch (e) { logSilencioso(e); }
}
function lpAbrirAtajo(){
  let q = ""; try { q = new URLSearchParams(location.search).get("abrir") || ""; } catch (e) { return; }
  if (!/^(lista|aula|nueva|hoy)$/.test(q)) return;
  try { const p = new URLSearchParams(location.search); p.delete("abrir"); const s = p.toString(); history.replaceState(history.state, "", location.pathname + (s ? "?" + s : "") + location.hash); } catch (e) { logSilencioso(e); }
  setTimeout(async () => {
    try {
      if (q === "hoy"){ try { irSeccion("inicio"); } catch (e) { logSilencioso(e); } return; }
      if (q === "nueva"){ const b = $("btn-nueva"); if (b) b.click(); return; }
      const c = cursoSel();
      if (q === "aula" && c && typeof abrirAula === "function"){ abrirAula(); return; }
      await abrirMiCurso(c ? "asis" : undefined);
      if (!c) toast("Primero creá tu curso para pasar lista.");
    } catch (e) { registrarError("lpAbrirAtajo", e, "aviso"); }
  }, 450);
}
/* «Modo aula» y la pantalla para proyectar no son <dialog>: el foco quedaba atrás y con el teclado no se llegaba a
   sus botones. Acá entra al abrir, no se sale con Tab y vuelve al botón de origen al cerrar. Además, si un botón
   apretado con el teclado se vuelve a dibujar (por ejemplo «Siguiente» en un juego), el foco sigue en el nuevo. */
const FOCO_VUELTA = {};
const FOCO_SEL = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';
function cajaAbierta(){
  if (document.querySelector("dialog[open]")) return null;
  return ["grande", "aula"].map($).find(x => x && !x.hidden) || null;
}
function focoCajas(){
  for (const id of ["aula", "grande"]){
    const o = $(id); if (!o || o.dataset.foco) continue;
    o.dataset.foco = "1"; o.tabIndex = -1;
    let antes = o.hidden;
    new MutationObserver(() => {
      if (o.hidden === antes) return;
      antes = o.hidden;
      if (!o.hidden){
        const a = document.activeElement;
        if (!o.contains(a)){ FOCO_VUELTA[id] = a && a !== document.body ? a : null; o.focus({preventScroll:true}); }
      } else {
        const v = FOCO_VUELTA[id]; FOCO_VUELTA[id] = null;
        const volver = () => {
          const a = document.activeElement;
          if (!o.hidden || (a && a !== document.body && !o.contains(a))) return;
          if (v && v.isConnected && v.getClientRects().length) v.focus({preventScroll:true});
          else { const c = cajaAbierta(); if (c) c.focus({preventScroll:true}); }
        };
        /* mientras dura la pantalla completa el navegador no deja enfocar lo de atrás */
        if (document.fullscreenElement) document.addEventListener("fullscreenchange", volver, {once:true}); else volver();
      }
    }).observe(o, {attributes:true, attributeFilter:["hidden"]});
  }
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented) return;
    const o = cajaAbierta(); if (!o) return;
    if (e.key === "Escape" && o.id === "aula"){ if (/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "")) o.focus({preventScroll:true}); else cerrarAula(); return; }
    if (e.key !== "Tab") return;
    const L = [...o.querySelectorAll(FOCO_SEL)].filter(x => x.getClientRects().length && !x.closest("[inert]"));
    if (!L.length){ e.preventDefault(); return; }
    const a = document.activeElement, dentro = o.contains(a) && a !== o;
    if (!dentro || (e.shiftKey ? a === L[0] : a === L[L.length - 1])){ e.preventDefault(); (e.shiftKey ? L[L.length - 1] : L[0]).focus(); }
  });
  /* lo que se vuelve a dibujar después de apretarlo con Enter, con la barra o al cambiar un valor con el teclado */
  let tecla = 0;
  document.addEventListener("keydown", () => { tecla = Date.now(); }, true);
  document.addEventListener("pointerdown", () => { tecla = 0; }, true);
  const firma = x => x.tagName + "|" + x.id + "|" + JSON.stringify(x.dataset) + "|" + (x.getAttribute("name") || "");
  const seguir = e => {
    const b = e.target.closest && e.target.closest("button,summary,select,input,a[href]");
    if (!b || Date.now() - tecla > 1500 || (e.type === "click" && e.detail > 0)) return;
    const caja = b.closest("dialog,#aula,#grande"); if (!caja || document.activeElement !== b) return;
    const f = firma(b), txt = b.textContent, i = [...caja.querySelectorAll(b.tagName)].filter(x => firma(x) === f).indexOf(b);
    setTimeout(() => {
      const a = document.activeElement;
      if (b.isConnected || (a && a !== document.body && a !== caja)) return;
      if (caja.tagName === "DIALOG" ? !caja.open : caja.hidden) return;
      const L = [...caja.querySelectorAll(b.tagName)].filter(x => firma(x) === f && x.getClientRects().length && !x.disabled);
      const n = L.find(x => x.textContent === txt) || L[i] || L[0];
      if (n) n.focus({preventScroll:true}); else if (caja.id === "grande" || caja.id === "aula") caja.focus({preventScroll:true});
    }, 60);
  };
  document.addEventListener("click", seguir, true); document.addEventListener("change", seguir, true);
}
function init90(){
  try { focoCajas(); } catch (e) { registrarError("focoCajas", e, "aviso"); }
  try {
    document.addEventListener("click", e => {
      const n = e.target.closest && e.target.closest("li[data-aid] .la-nom");
      if (n && n.closest(".lista-asis, #aula")){ const li = n.closest("li[data-aid]"); if (li && li.querySelector(".asis-btns")) lpAsisSiguiente(li); return; }
      const d = e.target.closest && e.target.closest('[data-dicta="ok"]');
      if (d){ try { localStorage.setItem(LP_TIP_DICTAR, "1"); } catch (er) { logSilencioso(er); } const p = $("lp-dicta"); if (p) p.remove(); }
    });
    lpTipDictar();
    document.addEventListener("visibilitychange", () => setTimeout(lpChipPantalla, 300));
    const au = $("aula"); if (au) new MutationObserver(() => setTimeout(lpChipPantalla, 300)).observe(au, {attributes:true, attributeFilter:["hidden"]});
    lpAbrirAtajo();
  } catch (e) { registrarError("init90", e, "aviso"); }
}

/* ============================================================
   Versión 77: más rápida al abrir y más cómoda en el celular
   - Arranque: las librerías de PDF incluidas (1,8 MB de texto) van al final de la página, después del programa,
     así Lapacho empieza a funcionar antes (se usan recién al pedir un PDF). La fecha de «Tu día» se arma sin Intl.
     Los cuadros de texto se ajustan todos juntos (growLote), con un solo cálculo de diseño.
   - Lista: un pie fijo abajo con cuántos hay presentes, ausentes y sin marcar, y «Siguiente sin marcar».
   - Compartir: Lapacho aparece en el menú «Compartir» de Android (app instalada). Lo que llega (texto o enlace)
     se puede sumar a «Recursos» o «Bibliografía» de la planificación, o buscar con «Contame qué pasa».
   ============================================================ */
const LP_DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const LP_MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
function cabTuDiaBase(){
  const d = new Date();
  return `<div class="td-head" role="group" aria-label="Tu día, ${esc(fechaLarga(hoyIso()))}"><span class="td-num" aria-hidden="true">${d.getDate()}</span><span class="td-fecha" aria-hidden="true"><b>${esc(cap(LP_DIAS[d.getDay()]))}</b><small>de ${esc(LP_MESES[d.getMonth()])}${(n => n ? `, ${n} ${n === 1 ? "clase" : "clases"}` : "")(clasesDeHoy().length)}</small></span></div>`;
}
/* ---- pie de la lista ---- */
function lpPieAsis(){
  try {
    const c = cursoSel();
    [["cur-panel", () => CUR.asisF || hoyIso()], ["aula-panel", () => AULA.f]].forEach(([pid, fecha]) => {
      const P = $(pid); if (!P) return;
      const L = P.querySelector("ul.lista-asis"); let pie = P.querySelector(".lp-asis-pie");
      if (!L || !c){ if (pie) pie.remove(); return; }
      const f = fecha(), m = (c.asis || {})[f] || {}, als = alumnosActivos(c);
      const n = k => als.filter(a => m[a.id] === k).length, sin = als.filter(a => !m[a.id]).length;
      const pl = (k, uno, var_) => `<b>${n(k)}</b> ${n(k) === 1 ? uno : var_}`;
      const partes = [pl("P", "presente", "presentes"), pl("A", "ausente", "ausentes")]; if (n("T")) partes.push(pl("T", "tarde", "tarde")); if (n("R")) partes.push(pl("R", "retiro", "retiros"));
      const html = `<span class="lp-pie-t" aria-live="polite">${partes.join(", ")}${sin ? ` y <b>${sin}</b> sin marcar` : ". Lista completa"}</span>${sin ? `<button type="button" class="btn btn-sm" data-lpsig="${esc(pid)}">Siguiente sin marcar</button>` : ""}`;
      if (!pie){ L.insertAdjacentHTML("afterend", `<div class="lp-asis-pie${sin ? "" : " completa"}">${html}</div>`); return; }
      pie.classList.toggle("completa", !sin);
      if (pie.innerHTML !== html) pie.innerHTML = html;
    });
  } catch (e) { logSilencioso(e); }
}
function lpSiguienteSinMarcar(pid){
  const P = $(pid), c = cursoSel(); if (!P || !c) return;
  const f = pid === "aula-panel" ? AULA.f : (CUR.asisF || hoyIso()), m = (c.asis || {})[f] || {};
  const li = [...P.querySelectorAll("ul.lista-asis li[data-aid]")].find(x => !m[x.dataset.aid]); if (!li) return;
  li.scrollIntoView({block:"center", behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"});
  li.classList.remove("lp-flash"); void li.offsetWidth; li.classList.add("lp-flash");
  const b = li.querySelector('[data-asis$=":P"]'); if (b) b.focus({preventScroll:true});
}
function marcarAsis(c, f, aid, k, root){ marcarAsisV76(c, f, aid, k, root); lpPieAsis(); if (root === $("aula-panel")) aulaPintarLista(c); if (root === $("cur-panel")) asqPintar(c); }
/* ---- recibir lo que se comparte desde otra app ---- */
const LP_COMP = {t:""};
function lpLeerCompartido(){
  let p; try { p = new URLSearchParams(location.search); } catch (e) { return; }
  if (!["lp_titulo", "lp_texto", "lp_url"].some(k => p.has(k))) return;
  const partes = [p.get("lp_titulo"), p.get("lp_texto"), p.get("lp_url")].map(x => (x || "").trim()).filter(Boolean);
  const t = [...new Set(partes)].join("\n").slice(0, 4000);
  try { ["lp_titulo", "lp_texto", "lp_url"].forEach(k => p.delete(k)); const s = p.toString(); history.replaceState(history.state, "", location.pathname + (s ? "?" + s : "") + location.hash); } catch (e) { logSilencioso(e); }
  if (!t) return;
  LP_COMP.t = t;
  setTimeout(lpAbrirCompartido, 500);
}
function lpAbrirCompartido(){
  let D = $("compartido");
  if (!D){
    document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="compartido" aria-labelledby="compartido-t"><div class="lib-in"><div class="lib-head"><h2 id="compartido-t">Llegó algo para Lapacho</h2><button type="button" class="linkbtn" data-cerrar="compartido">Cerrar</button></div><div id="comp-panel" class="cp-panel"></div></div></dialog>`);
    D = $("compartido");
    D.addEventListener("click", e => { const b = e.target.closest("[data-comp]"); if (b) lpUsarCompartido(b.dataset.comp); });
  }
  const esUrl = /^https?:\/\/\S+$/i.test(LP_COMP.t);
  $("comp-panel").innerHTML = `<p class="hint">Esto llegó desde otra aplicación. Elegí qué hacer con lo que llegó.</p><blockquote class="comp-txt">${esc(LP_COMP.t)}</blockquote>
    <div class="comp-acc"><button type="button" class="btn btn-primary" data-comp="recursos">Sumar a «Recursos» de la planificación</button><button type="button" class="btn" data-comp="bibliografia">Sumar a «Bibliografía»</button>${esUrl ? "" : `<button type="button" class="btn" data-comp="contame">Buscar con «Contame qué pasa»</button>`}<button type="button" class="btn" data-comp="copiar">Copiar el texto</button></div>`;
  abrirDialogo("compartido");
}
async function lpUsarCompartido(que){
  const t = LP_COMP.t; if (!t) return;
  if (que === "copiar"){ try { await navigator.clipboard.writeText(t); toast("Texto copiado."); } catch (e) { toast("No se pudo copiar: seleccioná el texto y copialo a mano."); } return; }
  cerrarDialogo("compartido");
  if (que === "contame"){ abrirContame(t); return; }
  const el = $(que); if (!el){ toast("No se encontró ese campo."); return; }
  try { irSeccion("plan"); } catch (e) { logSilencioso(e); }
  el.value = el.value.trim() ? el.value.replace(/\s+$/, "") + "\n" + t : t;
  state.edited[que] = true; refresh(); growLote([el]);
  toast(`Sumado a «${que === "recursos" ? "Recursos" : "Bibliografía"}» de la planificación.`);
}
function init91(){
  try {
    document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-lpsig]"); if (b) lpSiguienteSinMarcar(b.dataset.lpsig); });
    ["cur-panel", "aula-panel"].forEach(id => { const P = $(id); if (P) new MutationObserver(() => { if (P.querySelector("ul.lista-asis") && !P.querySelector(".lp-asis-pie")) lpPieAsis(); }).observe(P, {childList:true}); });
    lpLeerCompartido();
  } catch (e) { registrarError("init91", e, "aviso"); }
}

/* ============================================================
   Versión 79: qué preguntas costaron más
   Al proyectar preguntas conceptuales (instrucción entre pares o juego por equipos), Lapacho guarda cómo le fue al
   curso con cada pregunta, sin nombres: «costó» (menos de un tercio acertó), «a medias» o «salió bien». En el juego,
   sale de cuántos equipos acertaron. Al terminar muestra cuáles costaron más, y en «Dinámicas» junta todas las clases
   para ver qué ideas hay que retomar. Se guarda en lapacho-votos-v1 (entra en la copia de seguridad) y se puede borrar.
   ============================================================ */
const VOT_KEY = "lapacho-votos-v1", VOT_MAX = 200;
const VOT_PESO = {bajo:2, medio:1, alto:0}, VOT_TXT = {bajo:"Costó", medio:"A medias", alto:"Salió bien"};
try { if (!CLAVES_RESPALDO.includes(VOT_KEY)) CLAVES_RESPALDO.push(VOT_KEY); if (typeof LDB_CLAVES !== "undefined") LDB_CLAVES.add(VOT_KEY); } catch (e) { logSilencioso(e); }
function votLeer(){ try { const a = JSON.parse(localStorage.getItem(VOT_KEY) || "[]"); return Array.isArray(a) ? a.filter(x => x && x.r && typeof x.r === "object") : []; } catch (e) { return []; } }
function votGuardar(L){ try { localStorage.setItem(VOT_KEY, JSON.stringify(L.slice(-VOT_MAX))); } catch (e) { logSilencioso(e); } }
function piSumar(){
  if (PI.modo === "juego" && PI.pts.length && PI.qs[PI.i] != null && PI.res[PI.i] == null){
    const fr = PI.ac.size / PI.pts.length; PI.res[PI.i] = fr < 1 / 3 ? "bajo" : fr < 2 / 3 ? "medio" : "alto";
  }
  piSumarV78();
}
function piAbrir(modo){ PI.guardado = false; return piAbrirV78(modo); }
function votRegistrarSesion(){
  if (PI.guardado) return; PI.guardado = true;
  const r = {}; PI.qs.forEach((id, i) => { const v = PI.res[i]; if (v && VOT_PESO[v] != null) r[id] = v; });
  if (!Object.keys(r).length) return;
  let curso = ""; try { const c = cursoSel(); curso = c ? (c.curso || "") : (val("curso") || ""); } catch (e) { logSilencioso(e); }
  const L = votLeer(); L.push({f:hoyIso(), ts:Date.now(), modo:PI.modo, curso, r}); votGuardar(L);
}
function votResumen(L){
  const m = new Map();
  (L || votLeer()).forEach(s => Object.entries(s.r).forEach(([id, v]) => { const x = m.get(id) || {id, n:0, bajo:0, medio:0, alto:0, ult:""}; x.n++; x[v]++; if ((s.f || "") > x.ult) x.ult = s.f || ""; m.set(id, x); }));
  return [...m.values()].map(x => ({...x, dif:(x.bajo * 2 + x.medio) / (2 * x.n)})).sort((a, b) => b.dif - a.dif || b.n - a.n);
}
function piHTML(){
  const h = piHTMLV78();
  if (PI.fase !== "fin") return h;
  try {
    votRegistrarSesion();
    const dif = PI.qs.map((id, i) => ({p:pcPorId(id), v:PI.res[i]})).filter(x => x.p && x.v && x.v !== "alto").sort((a, b) => VOT_PESO[b.v] - VOT_PESO[a.v]).slice(0, 3);
    const bloque = dif.length ? `<div class="pi-costo"><h3>Para retomar</h3><ul>${dif.map(x => `<li><span class="vot-chip vot-${x.v}">${VOT_TXT[x.v]}</span> ${esc(x.p.q)}</li>`).join("")}</ul><p class="pi-sub">Quedó guardado, sin nombres, en «Dinámicas › Lo que más costó».</p></div>`
      : (PI.res.some(Boolean) ? `<p class="pi-sub">Todas salieron bien. Quedó guardado en «Dinámicas › Lo que más costó».</p>` : "");
    return h.replace(/(<div class="pi-ctrl">)(?![\s\S]*<div class="pi-ctrl">)/, bloque + "$1");
  } catch (e) { logSilencioso(e); return h; }
}
function renderDinam(){
  renderDinamV78();
  try {
    const box = $("dinam-panel"); if (!box) return;
    const R = votResumen(), L = votLeer();
    const filas = R.filter(x => x.dif > 0).slice(0, 8).map(x => { const p = pcPorId(x.id); if (!p) return "";
      const ult = x.ult ? fechaCortaIso(x.ult) : "";
      return `<li><div class="vot-q">${esc(p.q)}<small>${esc(p.g || "")}${ult ? ` · última vez ${esc(ult)}` : ""}</small></div><div class="vot-bar" role="img" aria-label="${x.bajo} veces costó, ${x.medio} a medias y ${x.alto} salió bien, en ${x.n} ${x.n === 1 ? "clase" : "clases"}">${["bajo", "medio", "alto"].map(k => x[k] ? `<span class="vot-${k}" style="flex:${x[k]}">${x[k]}</span>` : "").join("")}</div></li>`; }).join("");
    const html = `<h3 class="lic-h" id="vot-h">Lo que más costó</h3>
      <p class="hint">Cada vez que proyectás preguntas, Lapacho anota cómo le fue al curso con cada una, sin nombres. ${L.length ? `Hay ${L.length} ${L.length === 1 ? "clase registrada" : "clases registradas"}.` : ""}</p>
      ${filas ? `<div class="vot-ley" aria-hidden="true"><span class="vot-chip vot-bajo">Costó</span><span class="vot-chip vot-medio">A medias</span><span class="vot-chip vot-alto">Salió bien</span></div><ol class="vot-list">${filas}</ol>`
        : `<p class="lib-empty">${L.length ? "Hasta ahora todas las preguntas salieron bien." : "Todavía no proyectaste preguntas. Al terminar una proyección, acá vas a ver cuáles costaron más."}</p>`}
      ${L.length ? `<div class="cur-bar"><button type="button" class="btn btn-sm" data-votsel="1"${filas ? "" : " disabled"}>Elegir las que costaron para volver a proyectar</button><button type="button" class="linkbtn" data-votborrar="1">Borrar este registro</button></div>` : ""}`;
    const fuente = box.querySelector(".dn-fuente");
    if (fuente) fuente.insertAdjacentHTML("beforebegin", html); else box.insertAdjacentHTML("beforeend", html);
  } catch (e) { registrarError("renderDinam", e, "aviso"); }
}
function init93(){
  try {
    document.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-votborrar], [data-votsel]"); if (!b) return;
      if (b.dataset.votborrar){ if (!confirm("¿Borrar el registro de cómo le fue al curso con cada pregunta?")) return; try { localStorage.removeItem(VOT_KEY); } catch (er) { logSilencioso(er); } renderDinam(); toast("Registro borrado."); return; }
      const ids = votResumen().filter(x => x.dif > 0).slice(0, 8).map(x => x.id).filter(id => pcPorId(id));
      if (!ids.length) return;
      const g = pcPorId(ids[0]).g; if (g && PC_GRUPOS.includes(g)) DN.g = g;
      DN.sel = new Set(ids); renderDinam();
      const lista = pcLista().map(p => p.id), fuera = ids.filter(id => !lista.includes(id)).length;
      toast(fuera ? `Elegidas las del tema «${g}». Las de otros temas están en su propia lista.` : "Elegidas las preguntas que costaron. Ya podés proyectarlas.");
      const h = $("pc-h"); if (h && h.scrollIntoView) h.scrollIntoView({block:"start"});
    });
  } catch (e) { registrarError("init93", e, "aviso"); }
}

/* ============================================================
   Versión 80: el libreto desde el modo aula
   En «La clase» del modo aula, «Ver el libreto» muestra qué hacer y qué decir minuto a minuto, sin salir del aula.
   Si la planificación elegida en el aula no es la que está abierta en «Planificar», primero se abre (lo escrito
   antes queda guardado, como al abrir una desde «Mis planificaciones»). Se lee con su propio estilo (docHTML de
   exportación) en una ventana encima del aula.
   Arreglo: el botón «Cerrar» de «Llegó algo para Lapacho» (versión 77) no cerraba, porque la ventana se crea después
   del arranque; ahora las dos ventanas nuevas se cierran con su botón.
   ============================================================ */
function htmlAulaClase(c){
  const h = htmlAulaClaseV79(c);
  try {
    const d = planAula();
    if (!d || !(d.modo === "clase" || d.modo === "secuencia")) return h;
    return h + `<button type="button" class="btn btn-sm aula-libb" data-aulalib="1">${lpSvg("libro", "lp-ic")}Ver el libreto: qué hacer y qué decir</button>`;
  } catch (e) { logSilencioso(e); return h; }
}
function aulaVerLibreto(){
  try {
    if (AULA.planId && AULA.planId !== state.planId){
      const e = libLeer().find(x => x.id === AULA.planId);
      if (!e){ toast("No se encontró esa planificación."); return; }
      try { save(); } catch (er) { logSilencioso(er); }
      cargarPlanBase(e, e.id);
    }
    if (!(state.modo === "clase" || state.modo === "secuencia")){ toast("El libreto se arma para una clase o una secuencia didáctica."); return; }
    let D = $("aula-lib");
    if (!D){
      document.body.insertAdjacentHTML("beforeend", `<dialog class="lib aulalibdlg" id="aula-lib" aria-labelledby="aula-lib-t"><div class="lib-in"><div class="lib-head"><h2 id="aula-lib-t">Libreto de la clase</h2><button type="button" class="linkbtn" data-cerrar="aula-lib">Volver al aula</button></div><div class="aula-lib-doc" id="aula-lib-doc"></div></div></dialog>`);
      D = $("aula-lib");
    }
    const M = modeloLibreto();
    $("aula-lib-t").textContent = "Libreto" + (M.subtitulo ? `: ${M.subtitulo}` : "");
    $("aula-lib-doc").innerHTML = docHTML(true, M);
    abrirDialogo("aula-lib");
    const s = D.querySelector(".lib-in"); if (s) s.scrollTop = 0;
  } catch (e) { registrarError("aulaVerLibreto", e, "aviso"); toast("No se pudo armar el libreto."); }
}
function init94(){
  try {
    document.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-aulalib]"); if (b){ aulaVerLibreto(); return; }
      /* «Cerrar» de las ventanas que se crean después del arranque (el enlace de data-cerrar se hace al iniciar) */
      const x = e.target.closest && e.target.closest('[data-cerrar="aula-lib"], [data-cerrar="compartido"]'); if (x) cerrarDialogo(x.dataset.cerrar);
    });
  }
  catch (e) { registrarError("init94", e, "aviso"); }
}

/* ============================================================
   Versión 81: cuadros y gráficos para las planificaciones
   En la sección «Imágenes» del formulario, «Cuadro o gráfico» arma, sin conexión y sin IA:
   - Tabla de datos (para registrar mediciones, vacía o con datos),
   - Cuadro comparativo o de doble entrada (filas y columnas con encabezados, celdas para completar o con texto),
   - Gráfico de datos (puntos, línea o barras), con recta de ajuste opcional (pendiente, ordenada y R²),
   - Gráfico de una función (fórmula libre o modelos de Física y Matemática: MRU, MRUV, proporcionalidad...),
   - Ejes y cuadrícula vacíos para que los estudiantes grafiquen a mano.
   Cada uno es una figura más (SVG que se pasa a PNG): sale en la vista previa, la ficha, Word, PDF y A4, con su
   epígrafe y el momento de la clase. Guarda sus datos (img.spec), así se puede volver a editar.
   La fórmula se lee con un intérprete propio (sin eval): números, x o t, + − · / ^, paréntesis, π, e y
   sen, cos, tan, raíz, abs, ln, log, exp. Acepta coma decimal.
   ============================================================ */
const CG_TIPOS = [["tabla", "Tabla de datos"], ["cuadro", "Cuadro comparativo o de doble entrada"], ["datos", "Gráfico de datos"], ["funcion", "Gráfico de una función"], ["ejes", "Ejes y cuadrícula para completar"]];
const CG_MODELOS = {
  libre:{t:"Fórmula libre", f:"", p:[], x:["x", ""], y:["y", ""]},
  lineal:{t:"Función lineal: y = m·x + b", f:"m*x+b", p:[["m", "Pendiente (m)", "2"], ["b", "Ordenada al origen (b)", "1"]], x:["x", ""], y:["y", ""]},
  cuadratica:{t:"Función cuadrática: y = a·x² + b·x + c", f:"a*x^2+b*x+c", p:[["a", "a", "1"], ["b", "b", "0"], ["c", "c", "0"]], x:["x", ""], y:["y", ""]},
  directa:{t:"Proporcionalidad directa: y = k·x", f:"k*x", p:[["k", "Constante (k)", "3"]], x:["x", ""], y:["y", ""]},
  inversa:{t:"Proporcionalidad inversa: y = k / x", f:"k/x", p:[["k", "Constante (k)", "12"]], x:["x", ""], y:["y", ""]},
  mru:{t:"MRU: x(t) = x₀ + v·t", f:"x0+v*x", p:[["x0", "Posición inicial x₀ (m)", "0"], ["v", "Velocidad v (m/s)", "5"]], x:["Tiempo", "s"], y:["Posición", "m"]},
  mruvx:{t:"MRUV: x(t) = x₀ + v₀·t + ½·a·t²", f:"x0+v0*x+a*x^2/2", p:[["x0", "Posición inicial x₀ (m)", "0"], ["v0", "Velocidad inicial v₀ (m/s)", "0"], ["a", "Aceleración a (m/s²)", "2"]], x:["Tiempo", "s"], y:["Posición", "m"]},
  mruvv:{t:"MRUV: v(t) = v₀ + a·t", f:"v0+a*x", p:[["v0", "Velocidad inicial v₀ (m/s)", "0"], ["a", "Aceleración a (m/s²)", "2"]], x:["Tiempo", "s"], y:["Velocidad", "m/s"]},
  caida:{t:"Caída libre: y(t) = h − ½·g·t²", f:"h-g*x^2/2", p:[["h", "Altura inicial h (m)", "20"], ["g", "g (m/s²)", "9,8"]], x:["Tiempo", "s"], y:["Altura", "m"]},
  ohm:{t:"Ley de Ohm: I = V / R", f:"x/R", p:[["R", "Resistencia R (Ω)", "100"]], x:["Tensión", "V"], y:["Corriente", "A"]}
};
const CGQ = {spec:null, editId:""};
const CG_TINTA = "#1d2a24", CG_SUAVE = "#5b6762", CG_GRILLA = "#dfe5e2", CG_SERIE = "#1f6b52", CG_AJUSTE = "#b83c74", CG_FONDO = "#e9f2ed";
/* ---------- números ---------- */
function cgNum(s){
  let t = String(s == null ? "" : s).trim().replace(/\s+/g, "").replace(/−/g, "-");
  if (!t) return NaN;
  if (t.includes(",") && t.includes(".")) t = t.replace(/\./g, "").replace(",", ".");
  else t = t.replace(",", ".");
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? parseFloat(t) : NaN;
}
function cgFmt(v, dec){
  if (!isFinite(v)) return "";
  const a = Math.abs(v), d = dec != null ? dec : a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 2 : a >= 0.01 ? 3 : 4;
  return (Math.round(v * 10 ** d) / 10 ** d).toLocaleString("es-AR", {maximumFractionDigits:d, useGrouping:false}).replace(/^-/, "−");
}
/* separa una línea de datos: tab, punto y coma o espacios; si queda un solo trozo con comas, separa por comas */
function cgCampos(l){
  let p = l.split(/\t|;/).map(x => x.trim()).filter(x => x !== "");
  if (p.length < 2) p = l.trim().split(/\s+/).filter(Boolean);
  if (p.length < 2 && /,/.test(l)) p = l.split(",").map(x => x.trim()).filter(Boolean);
  return p;
}
function cgLineas(t){ return String(t || "").split(/\r?\n/).map(x => x.trim()).filter(Boolean); }
/* ---------- intérprete de fórmulas (sin eval) ---------- */
const CG_FUN = {sen:Math.sin, sin:Math.sin, cos:Math.cos, tan:Math.tan, tg:Math.tan, raiz:Math.sqrt, sqrt:Math.sqrt, abs:Math.abs, ln:Math.log, log:Math.log10, exp:Math.exp};
function cgCompilar(src, params){
  const s = String(src || "").toLowerCase().replace(/\s+/g, "").replace(/·|×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√/g, "raiz").replace(/²/g, "^2").replace(/³/g, "^3").replace(/,/g, ".");
  if (!s) throw new Error("Escribí la fórmula.");
  if (s.length > 200) throw new Error("La fórmula es demasiado larga.");
  const P = Object.fromEntries(Object.entries(params || {}).map(([k, v]) => [k.toLowerCase(), v]));
  const tk = []; let i = 0;
  while (i < s.length){
    const c = s[i];
    if (/[0-9.]/.test(c)){ let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; const n = parseFloat(s.slice(i, j)); if (!isFinite(n)) throw new Error("Hay un número mal escrito."); tk.push({t:"n", v:n}); i = j; continue; }
    if (/[a-z]/.test(c)){ let j = i; while (j < s.length && /[a-z0-9]/.test(s[j])) j++; let w = s.slice(i, j);
      /* nombres pegados (2x, ab) se separan si no son una función o un parámetro conocido */
      while (w){
        const k = [...Object.keys(CG_FUN), ...Object.keys(P), "pi", "x", "t", "e"].filter(n => w.startsWith(n)).sort((a, b) => b.length - a.length)[0];
        if (!k) throw new Error(`No conozco «${w}». Usá x o t, números y funciones como sen, cos o raiz.`);
        tk.push({t:"id", v:k}); w = w.slice(k.length);
      }
      i = j; continue; }
    if ("+-*/^()".includes(c)){ tk.push({t:c}); i++; continue; }
    throw new Error(`No entiendo el signo «${c}».`);
  }
  /* multiplicación implícita: 2x, 2(x+1), )(, x(… */
  const T = [];
  tk.forEach((a, k) => { const b = T[T.length - 1]; if (b && (b.t === "n" || (b.t === "id" && !CG_FUN[b.v]) || b.t === ")") && (a.t === "n" || a.t === "id" || a.t === "(")) T.push({t:"*"}); T.push(a); });
  let p = 0;
  const ver = () => T[p], toma = t => { if (T[p] && T[p].t === t){ p++; return true; } return false; };
  const expr = () => { let f = term(); for (;;){ if (toma("+")){ const a = f, b = term(); f = x => a(x) + b(x); } else if (toma("-")){ const a = f, b = term(); f = x => a(x) - b(x); } else return f; } };
  const term = () => { let f = unario(); for (;;){ if (toma("*")){ const a = f, b = unario(); f = x => a(x) * b(x); } else if (toma("/")){ const a = f, b = unario(); f = x => a(x) / b(x); } else return f; } };
  const unario = () => { if (toma("-")){ const a = unario(); return x => -a(x); } if (toma("+")) return unario(); return potencia(); };
  const potencia = () => { const a = primario(); if (toma("^")){ const b = unario(); return x => Math.pow(a(x), b(x)); } return a; };
  const primario = () => {
    const a = ver(); if (!a) throw new Error("La fórmula está incompleta.");
    if (a.t === "n"){ p++; return () => a.v; }
    if (a.t === "("){ p++; const f = expr(); if (!toma(")")) throw new Error("Falta cerrar un paréntesis."); return f; }
    if (a.t === "id"){
      p++;
      if (CG_FUN[a.v]){ const fn = CG_FUN[a.v]; if (!toma("(")) throw new Error(`Después de ${a.v} van paréntesis: ${a.v}(x).`); const f = expr(); if (!toma(")")) throw new Error("Falta cerrar un paréntesis."); return x => fn(f(x)); }
      if (a.v === "x" || a.v === "t") return x => x;
      if (a.v === "pi") return () => Math.PI;
      if (a.v === "e" && !(a.v in P)) return () => Math.E;
      if (a.v in P){ const v = P[a.v]; return () => v; }
    }
    throw new Error("La fórmula tiene un error.");
  };
  const f = expr(); if (p < T.length) throw new Error("Sobra algo al final de la fórmula.");
  return f;
}
/* ---------- escalas ---------- */
function cgTicks(a, b, n){
  if (!(isFinite(a) && isFinite(b))) return {min:0, max:1, step:0.2, ticks:[0, 0.2, 0.4, 0.6, 0.8, 1]};
  if (a === b){ const d = Math.abs(a) || 1; a -= d / 2; b += d / 2; }
  const raw = (b - a) / (n || 6), m = 10 ** Math.floor(Math.log10(raw)), f = raw / m, step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * m;
  const min = Math.floor(a / step + 1e-9) * step, max = Math.ceil(b / step - 1e-9) * step, ticks = [];
  for (let v = min; v <= max + step / 2; v += step) ticks.push(Math.abs(v) < step / 1e6 ? 0 : +v.toPrecision(12));
  return {min, max, step, ticks};
}
const cgE = s => esc(String(s == null ? "" : s));
const cgEje = (n, u) => (n || "") + (u ? ` (${u})` : "");
function cgTextoMultilinea(x, y, txt, max, maxL, attrs){
  const L = wrapWords(txt, max, maxL); return L.map((l, i) => `<text x="${x}" y="${y + i * 20}" ${attrs}>${cgE(l)}</text>`).join("");
}
/* ---------- tablas y cuadros ---------- */
function cgSvgTabla(S){
  const W = 800, pad = 24, cols = S.cols.length ? S.cols : ["Columna 1", "Columna 2"], nc = cols.length;
  const first = S.tipo === "cuadro" ? Math.min(0.34, Math.max(0.22, 1 / (nc + 1))) : 0, wFirst = (W - 2 * pad) * first;
  const wCol = (W - 2 * pad - wFirst) / nc;
  const filas = S.filas;
  const chars = w => Math.max(6, Math.floor(w / 9));
  const altoCelda = (txt, w) => Math.max(1, wrapWords(String(txt || " "), chars(w), 6).length);
  const headH = 18 + 20 * Math.max(...cols.map(c => altoCelda(c, wCol)), S.tipo === "cuadro" ? altoCelda(S.esquina || "", wFirst) : 1);
  const rowH = filas.map(r => Math.max(S.alto || 40, 16 + 20 * Math.max(S.tipo === "cuadro" ? altoCelda(r.h, wFirst) : 1, ...r.c.map(v => altoCelda(v, wCol)))));
  const top = S.titulo ? 56 : 20, H = top + headH + rowH.reduce((a, b) => a + b, 0) + pad;
  let y = top, out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
  if (S.titulo) out += `<text x="${W / 2}" y="34" text-anchor="middle" font-size="21" font-weight="700" fill="${CG_TINTA}">${cgE(S.titulo)}</text>`;
  const x0 = pad, xs = [x0, ...(first ? [x0 + wFirst] : []), ...cols.map((_, j) => x0 + wFirst + wCol * (j + 1))];
  out += `<rect x="${x0}" y="${y}" width="${W - 2 * pad}" height="${headH}" fill="${CG_FONDO}"/>`;
  if (first) out += cgTextoMultilinea(x0 + 10, y + 26, S.esquina || "", chars(wFirst), 6, `font-size="16" font-weight="700" fill="${CG_TINTA}"`);
  cols.forEach((c, j) => { out += cgTextoMultilinea(x0 + wFirst + wCol * j + wCol / 2, y + 26, c, chars(wCol), 6, `font-size="16" font-weight="700" text-anchor="middle" fill="${CG_TINTA}"`); });
  y += headH;
  filas.forEach((r, i) => {
    if (first){ out += `<rect x="${x0}" y="${y}" width="${wFirst}" height="${rowH[i]}" fill="${CG_FONDO}"/>`; out += cgTextoMultilinea(x0 + 10, y + 26, r.h, chars(wFirst), 6, `font-size="16" font-weight="700" fill="${CG_TINTA}"`); }
    r.c.forEach((v, j) => { if (String(v || "").trim()) out += cgTextoMultilinea(x0 + wFirst + wCol * j + (S.tipo === "tabla" ? wCol / 2 : 10), y + 26, v, chars(wCol), 6, `font-size="16" fill="${CG_TINTA}"${S.tipo === "tabla" ? ' text-anchor="middle"' : ""}`); });
    y += rowH[i];
  });
  /* bordes */
  const yTop = top, yBot = y;
  out += `<rect x="${x0}" y="${yTop}" width="${W - 2 * pad}" height="${yBot - yTop}" fill="none" stroke="#3c4a44" stroke-width="1.6"/>`;
  xs.slice(1, -1).forEach(x => { out += `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="#3c4a44" stroke-width="1.2"/>`; });
  let yy = yTop + headH; out += `<line x1="${x0}" y1="${yy}" x2="${W - pad}" y2="${yy}" stroke="#3c4a44" stroke-width="1.6"/>`;
  rowH.slice(0, -1).forEach(h => { yy += h; out += `<line x1="${x0}" y1="${yy}" x2="${W - pad}" y2="${yy}" stroke="#3c4a44" stroke-width="1"/>`; });
  return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Arial, Helvetica, sans-serif">${out}</svg>`, w:W, h:H};
}
/* ---------- gráficos ---------- */
function cgMarco(S, X, Y, extra){
  const W = 800, H = 540, L = 92, R = 34, T = S.titulo ? 62 : 28, B = 78, pw = W - L - R, ph = H - T - B;
  const sx = v => L + (v - X.min) / (X.max - X.min) * pw, sy = v => T + ph - (v - Y.min) / (Y.max - Y.min) * ph;
  let o = `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
  if (S.titulo) o += `<text x="${W / 2}" y="36" text-anchor="middle" font-size="21" font-weight="700" fill="${CG_TINTA}">${cgE(S.titulo)}</text>`;
  if (!extra || !extra.sinGrilla){
    (extra && extra.fina ? (() => { const a = []; for (let v = X.min; v <= X.max + 1e-9; v += X.step / 5) a.push(v); return a; })() : []).forEach(v => { o += `<line x1="${sx(v)}" y1="${T}" x2="${sx(v)}" y2="${T + ph}" stroke="${CG_GRILLA}" stroke-width="0.6"/>`; });
    (extra && extra.fina ? (() => { const a = []; for (let v = Y.min; v <= Y.max + 1e-9; v += Y.step / 5) a.push(v); return a; })() : []).forEach(v => { o += `<line x1="${L}" y1="${sy(v)}" x2="${L + pw}" y2="${sy(v)}" stroke="${CG_GRILLA}" stroke-width="0.6"/>`; });
    if (!(extra && extra.sinX)) X.ticks.forEach(v => { o += `<line x1="${sx(v)}" y1="${T}" x2="${sx(v)}" y2="${T + ph}" stroke="${extra && extra.fina ? "#b9c4bf" : CG_GRILLA}" stroke-width="1"/>`; });
    Y.ticks.forEach(v => { o += `<line x1="${L}" y1="${sy(v)}" x2="${L + pw}" y2="${sy(v)}" stroke="${extra && extra.fina ? "#b9c4bf" : CG_GRILLA}" stroke-width="1"/>`; });
  }
  /* ejes: pasan por el cero si está a la vista; si no, por el borde */
  const ex = Y.min <= 0 && Y.max >= 0 ? sy(0) : T + ph, ey = X.min <= 0 && X.max >= 0 && !(extra && extra.sinX) ? sx(0) : L;
  o += `<line x1="${L}" y1="${ex}" x2="${L + pw + 8}" y2="${ex}" stroke="${CG_TINTA}" stroke-width="1.8"/><path d="M${L + pw + 14} ${ex} l-9 -5 v10 z" fill="${CG_TINTA}"/>`;
  o += `<line x1="${ey}" y1="${T + ph}" x2="${ey}" y2="${T - 8}" stroke="${CG_TINTA}" stroke-width="1.8"/><path d="M${ey} ${T - 14} l-5 9 h10 z" fill="${CG_TINTA}"/>`;
  if (!(extra && extra.sinNumeros)){
    if (!(extra && extra.sinX)) X.ticks.forEach(v => { o += `<text x="${sx(v)}" y="${T + ph + 24}" text-anchor="middle" font-size="16" fill="${CG_SUAVE}">${cgFmt(v)}</text>`; });
    Y.ticks.forEach(v => { o += `<text x="${L - 10}" y="${sy(v) + 5}" text-anchor="end" font-size="16" fill="${CG_SUAVE}">${cgFmt(v)}</text>`; });
  }
  o += `<text x="${L + pw / 2}" y="${H - 22}" text-anchor="middle" font-size="18" font-weight="600" fill="${CG_TINTA}">${cgE(cgEje(S.xn, S.xu))}</text>`;
  o += `<text transform="translate(26 ${T + ph / 2}) rotate(-90)" text-anchor="middle" font-size="18" font-weight="600" fill="${CG_TINTA}">${cgE(cgEje(S.yn, S.yu))}</text>`;
  return {W, H, L, R, T, B, pw, ph, sx, sy, o};
}
function cgAjuste(P){
  const n = P.length; if (n < 2) return null;
  const mx = P.reduce((a, p) => a + p.x, 0) / n, my = P.reduce((a, p) => a + p.y, 0) / n;
  const sxx = P.reduce((a, p) => a + (p.x - mx) ** 2, 0), sxy = P.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0), syy = P.reduce((a, p) => a + (p.y - my) ** 2, 0);
  if (!sxx) return null;
  const m = sxy / sxx, b = my - m * mx, r2 = syy ? (sxy * sxy) / (sxx * syy) : 1;
  return {m, b, r2};
}
function cgUnidadPendiente(S){ return S.yu && S.xu ? `${S.yu}/${S.xu}` : S.yu || ""; }
function cgSvgDatos(S){
  if (S.estilo === "barras"){
    const D = S.puntos; if (!D.length) throw new Error("Cargá al menos un dato: una categoría y su valor por renglón.");
    const vmax = Math.max(0, ...D.map(d => d.y)), vmin = Math.min(0, ...D.map(d => d.y)), Y = cgTicks(vmin, vmax, 6);
    const X = {min:0, max:D.length, step:1, ticks:[]};
    const F = cgMarco(S, X, Y, {sinX:true});
    let o = F.o; const bw = F.pw / D.length, w = Math.min(90, bw * 0.62);
    D.forEach((d, i) => {
      const cx = F.L + bw * (i + 0.5), y0 = F.sy(0), y1 = F.sy(d.y), top = Math.min(y0, y1), h = Math.max(1, Math.abs(y1 - y0));
      o += `<rect x="${cx - w / 2}" y="${top}" width="${w}" height="${h}" rx="4" fill="${CG_SERIE}"/>`;
      o += `<text x="${cx}" y="${(d.y >= 0 ? top - 8 : top + h + 20)}" text-anchor="middle" font-size="16" font-weight="600" fill="${CG_TINTA}">${cgFmt(d.y)}</text>`;
      o += cgTextoMultilinea(cx, F.T + F.ph + 24, d.lab, Math.max(6, Math.floor(bw / 9)), 2, `text-anchor="middle" font-size="15" fill="${CG_SUAVE}"`);
    });
    return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${F.W} ${F.H}" font-family="Arial, Helvetica, sans-serif">${o}</svg>`, w:F.W, h:F.H};
  }
  const P = S.puntos; if (P.length < 1) throw new Error("Cargá al menos un par de valores: x e y por renglón.");
  const X = cgTicks(Math.min(...P.map(p => p.x), S.desde0 ? 0 : Infinity), Math.max(...P.map(p => p.x)), 7);
  const fit = S.ajuste ? cgAjuste(P) : null;
  const ys = P.map(p => p.y); if (fit) ys.push(fit.m * X.min + fit.b, fit.m * X.max + fit.b);
  const Y = cgTicks(Math.min(...ys, S.desde0 ? 0 : Infinity), Math.max(...ys), 6);
  const F = cgMarco(S, X, Y); let o = F.o;
  if (fit){ o += `<line x1="${F.sx(X.min)}" y1="${F.sy(fit.m * X.min + fit.b)}" x2="${F.sx(X.max)}" y2="${F.sy(fit.m * X.max + fit.b)}" stroke="${CG_AJUSTE}" stroke-width="2.2" stroke-dasharray="9 6"/>`; }
  if (S.estilo !== "puntos"){ const Q = [...P].sort((a, b) => a.x - b.x); o += `<polyline points="${Q.map(p => `${F.sx(p.x).toFixed(1)},${F.sy(p.y).toFixed(1)}`).join(" ")}" fill="none" stroke="${CG_SERIE}" stroke-width="2.4" stroke-linejoin="round"/>`; }
  P.forEach(p => { o += `<circle cx="${F.sx(p.x).toFixed(1)}" cy="${F.sy(p.y).toFixed(1)}" r="5.5" fill="${CG_SERIE}" stroke="#ffffff" stroke-width="2"/>`; });
  if (fit){
    const u = cgUnidadPendiente(S), eq = `y = ${cgFmt(fit.m)}·x ${fit.b < 0 ? "−" : "+"} ${cgFmt(Math.abs(fit.b))}   (R² = ${cgFmt(fit.r2, 3)})`;
    const lab = `Recta de ajuste: ${eq}${u ? ` · pendiente ${cgFmt(fit.m)} ${u}` : ""}`;
    o += `<rect x="${F.L + 10}" y="${F.T + 6}" width="${Math.min(F.pw - 20, lab.length * 8.6 + 40)}" height="30" rx="6" fill="#ffffff" stroke="${CG_GRILLA}"/><line x1="${F.L + 20}" y1="${F.T + 21}" x2="${F.L + 44}" y2="${F.T + 21}" stroke="${CG_AJUSTE}" stroke-width="2.2" stroke-dasharray="7 5"/><text x="${F.L + 52}" y="${F.T + 27}" font-size="15" fill="${CG_TINTA}">${cgE(lab)}</text>`;
  }
  return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${F.W} ${F.H}" font-family="Arial, Helvetica, sans-serif">${o}</svg>`, w:F.W, h:F.H, fit};
}
function cgSvgFuncion(S){
  const M = CG_MODELOS[S.modelo] || CG_MODELOS.libre, params = {};
  (M.p || []).forEach(([k]) => { const v = cgNum((S.params || {})[k]); if (!isFinite(v)) throw new Error(`Falta el valor de ${k}.`); params[k] = v; });
  const f = cgCompilar(S.modelo === "libre" ? S.formula : M.f, params);
  const a = cgNum(S.desde), b = cgNum(S.hasta);
  if (!(isFinite(a) && isFinite(b)) || a >= b) throw new Error("Revisá el intervalo: «desde» tiene que ser menor que «hasta».");
  const N = 240, pts = [];
  for (let i = 0; i <= N; i++){ const x = a + (b - a) * i / N; let y; try { y = f(x); } catch (e) { y = NaN; } pts.push({x, y}); }
  const ok = pts.filter(p => isFinite(p.y));
  if (ok.length < 2) throw new Error("La función no tiene valores en ese intervalo.");
  /* recorte de extremos muy grandes (asíntotas) */
  const ord = ok.map(p => p.y).sort((u, v) => u - v), q = k => ord[Math.min(ord.length - 1, Math.max(0, Math.round(k * (ord.length - 1))))];
  let ymin = Math.min(q(0.02), 0 <= q(0.98) && 0 >= q(0.02) ? 0 : q(0.02)), ymax = q(0.98);
  if (S.desde0) ymin = Math.min(ymin, 0);
  const X = cgTicks(a, b, 7), Y = cgTicks(ymin, ymax, 6);
  const F = cgMarco(S, X, Y); let o = F.o, d = "", sigue = false;
  pts.forEach((p, i) => {
    const dentro = isFinite(p.y) && p.y >= Y.min - (Y.max - Y.min) * 0.5 && p.y <= Y.max + (Y.max - Y.min) * 0.5;
    const salto = i && isFinite(pts[i - 1].y) && isFinite(p.y) && Math.abs(p.y - pts[i - 1].y) > (Y.max - Y.min) * 2;
    if (!dentro || salto){ sigue = false; if (!dentro) return; }
    const yy = Math.max(F.T - 2, Math.min(F.T + F.ph + 2, F.sy(p.y)));
    d += `${sigue ? "L" : "M"}${F.sx(p.x).toFixed(1)} ${yy.toFixed(1)} `; sigue = true;
  });
  o += `<clipPath id="cgc"><rect x="${F.L}" y="${F.T}" width="${F.pw}" height="${F.ph}"/></clipPath><path d="${d}" fill="none" stroke="${CG_SERIE}" stroke-width="2.6" stroke-linejoin="round" clip-path="url(#cgc)"/>`;
  const lindo = f => String(f || "").replace(/\s*\^\s*2\b/g, "²").replace(/\s*\^\s*3\b/g, "³").replace(/\*/g, "·").replace(/-/g, "−");
  const etiqueta = S.etiqueta || (S.modelo === "libre" ? `y = ${lindo(S.formula)}` : M.t.replace(/^[^:]*:\s*/, ""));
  if (etiqueta) o += `<rect x="${F.L + 10}" y="${F.T + 6}" width="${Math.min(F.pw - 20, etiqueta.length * 9 + 24)}" height="30" rx="6" fill="#ffffff" stroke="${CG_GRILLA}"/><text x="${F.L + 22}" y="${F.T + 27}" font-size="16" font-weight="600" fill="${CG_SERIE}">${cgE(etiqueta)}</text>`;
  return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${F.W} ${F.H}" font-family="Arial, Helvetica, sans-serif">${o}</svg>`, w:F.W, h:F.H};
}
function cgSvgEjes(S){
  const x0 = cgNum(S.xmin), x1 = cgNum(S.xmax), y0 = cgNum(S.ymin), y1 = cgNum(S.ymax);
  const X = cgTicks(isFinite(x0) ? x0 : 0, isFinite(x1) ? x1 : 10, 10), Y = cgTicks(isFinite(y0) ? y0 : 0, isFinite(y1) ? y1 : 10, 8);
  const F = cgMarco(S, X, Y, {fina:true, sinNumeros:!S.numeros});
  return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${F.W} ${F.H}" font-family="Arial, Helvetica, sans-serif">${F.o}</svg>`, w:F.W, h:F.H};
}
/* ---------- de lo que escribe el docente a la especificación ---------- */
function cgLista(t){ return String(t || "").split(/\n|;|\|/).map(x => x.trim()).filter(Boolean).slice(0, 12); }
function cgDesdeFormV90(){
  const v = id => ($("cgx-" + id) || {}).value || "", ch = id => !!($("cgx-" + id) || {}).checked;
  const S = {tipo:v("tipo") || "tabla", titulo:v("titulo").trim(), momento:v("momento") || "desarrollo"};
  if (S.tipo === "tabla"){
    S.cols = cgLista(v("cols").replace(/,(?=\s*[^\d\s])/g, ";"));
    const datos = cgLineas(v("datos")).map(cgCampos);
    const n = Math.max(0, Math.min(30, parseInt(v("nfilas"), 10) || 0));
    S.filas = datos.map(r => ({c:S.cols.map((_, j) => r[j] || "")}));
    while (S.filas.length < n) S.filas.push({c:S.cols.map(() => "")});
    if (!S.filas.length) S.filas = Array.from({length:6}, () => ({c:S.cols.map(() => "")}));
    S.texto = v("datos"); S.nfilas = n;
  } else if (S.tipo === "cuadro"){
    S.cols = cgLista(v("ccols")); S.esquina = v("esquina").trim();
    const fs = cgLista(v("cfilas"));
    S.filas = fs.map(h => ({h, c:S.cols.map(() => "")}));
    S.alto = Math.max(40, Math.min(160, (parseInt(v("calto"), 10) || 2) * 30));
    S.ccols = v("ccols"); S.cfilas = v("cfilas"); S.calto = v("calto");
  } else if (S.tipo === "datos"){
    S.estilo = v("estilo") || "puntos"; S.xn = v("xn"); S.xu = v("xu"); S.yn = v("yn"); S.yu = v("yu"); S.ajuste = ch("ajuste") && S.estilo !== "barras"; S.desde0 = ch("desde0"); S.texto = v("pares");
    const L = cgLineas(S.texto).map(cgCampos);
    if (S.estilo === "barras") S.puntos = L.map(r => ({lab:r.slice(0, -1).join(" ") || r[0], y:cgNum(r[r.length - 1])})).filter(d => isFinite(d.y)).slice(0, 16);
    else S.puntos = L.map(r => ({x:cgNum(r[0]), y:cgNum(r[1])})).filter(p => isFinite(p.x) && isFinite(p.y)).slice(0, 200);
    S.descartados = cgLineas(S.texto).length - S.puntos.length;
  } else if (S.tipo === "funcion"){
    S.modelo = v("modelo") || "libre"; S.formula = v("formula"); S.desde = v("desde"); S.hasta = v("hasta"); S.desde0 = ch("desde0");
    S.xn = v("xn"); S.xu = v("xu"); S.yn = v("yn"); S.yu = v("yu"); S.params = {};
    (CG_MODELOS[S.modelo].p || []).forEach(([k]) => { S.params[k] = v("p-" + k); });
  } else {
    S.xn = v("xn"); S.xu = v("xu"); S.yn = v("yn"); S.yu = v("yu"); S.xmin = v("xmin"); S.xmax = v("xmax"); S.ymin = v("ymin"); S.ymax = v("ymax"); S.numeros = ch("numeros");
  }
  return S;
}
/* el título va como epígrafe de la figura (abajo, «Figura N. …»), así que no se repite dentro del dibujo */
function cgArmarV90(S0){
  const S = {...S0, titulo:""};
  if (S.tipo === "tabla" || S.tipo === "cuadro"){
    if (!S.cols.length) throw new Error(S.tipo === "tabla" ? "Escribí las columnas de la tabla (por ejemplo: Tiempo (s); Posición (m))." : "Escribí las columnas del cuadro.");
    if (S.tipo === "cuadro" && !S.filas.length) throw new Error("Escribí las filas del cuadro, una por renglón.");
    return cgSvgTabla(S);
  }
  if (S.tipo === "datos") return cgSvgDatos(S);
  if (S.tipo === "funcion") return cgSvgFuncion(S);
  return cgSvgEjes(S);
}
/* ---------- ventana ---------- */
function cgCampo(id, label, html, cls){ return `<div class="f${cls ? " " + cls : ""}"><label for="cgx-${esc(id)}">${label}</label>${html}</div>`; }
const cgIn = (id, val, attrs) => `<input id="cgx-${esc(id)}" type="text" autocomplete="off" value="${esc(val || "")}"${attrs || ""}>`;
const cgNumIn = (id, val) => `<input id="cgx-${esc(id)}" type="text" inputmode="decimal" autocomplete="off" value="${esc(val == null ? "" : val)}">`;
function cgEjesCampos(S, dx, dy){
  return `<div class="cgx-2">${cgCampo("xn", "Eje horizontal: magnitud", cgIn("xn", S.xn ?? dx[0]))}${cgCampo("xu", "Unidad", cgIn("xu", S.xu ?? dx[1], ' placeholder="s"'))}</div>
    <div class="cgx-2">${cgCampo("yn", "Eje vertical: magnitud", cgIn("yn", S.yn ?? dy[0]))}${cgCampo("yu", "Unidad", cgIn("yu", S.yu ?? dy[1], ' placeholder="m"'))}</div>`;
}
function cgCamposTipoV90(S){
  const t = S.tipo;
  if (t === "tabla") return `${cgCampo("cols", "Columnas (separadas por punto y coma)", cgIn("cols", (S.cols || ["Tiempo (s)", "Posición (m)"]).join("; ")))}
    ${cgCampo("datos", "Datos (opcional): un renglón por fila, valores separados por espacio, tab o punto y coma", `<textarea id="cgx-datos" rows="4" placeholder="0  0&#10;1  2,1&#10;2  3,9">${esc(S.texto || "")}</textarea>`)}
    ${cgCampo("nfilas", "Filas en total (las que falten quedan vacías para completar)", `<input id="cgx-nfilas" type="number" min="0" max="30" inputmode="numeric" value="${esc(S.nfilas ?? 8)}">`)}`;
  if (t === "cuadro") return `${cgCampo("ccols", "Columnas (separadas por punto y coma)", cgIn("ccols", S.ccols ?? "Conductores; Aislantes"))}
    ${cgCampo("cfilas", "Filas: una por renglón", `<textarea id="cgx-cfilas" rows="4">${esc(S.cfilas ?? "Qué son\nEjemplos\nUsos")}</textarea>`)}
    <div class="cgx-2">${cgCampo("esquina", "Texto de la esquina (opcional)", cgIn("esquina", S.esquina || ""))}${cgCampo("calto", "Renglones para escribir en cada celda", `<input id="cgx-calto" type="number" min="1" max="5" inputmode="numeric" value="${esc(S.calto ?? "2")}">`)}</div>`;
  if (t === "datos") return `${cgCampo("estilo", "Tipo de gráfico", `<select id="cgx-estilo">${[["puntos", "Puntos (dispersión)"], ["linea", "Puntos unidos por una línea"], ["barras", "Barras"]].map(([v, l]) => `<option value="${v}"${S.estilo === v ? " selected" : ""}>${l}</option>`).join("")}</select>`)}
    ${cgCampo("pares", S.estilo === "barras" ? "Datos: un renglón por barra, la categoría y su valor" : "Datos: un renglón por punto, x e y separados por espacio, tab o punto y coma", `<textarea id="cgx-pares" rows="6" placeholder="${S.estilo === "barras" ? "Fútbol 12&#10;Vóley 7&#10;Básquet 5" : "0  0&#10;1  2,1&#10;2  3,9&#10;3  6,2"}">${esc(S.texto ?? (S.estilo === "barras" ? "" : "0 0\n1 2,1\n2 3,9\n3 6,2\n4 7,8"))}</textarea>`)}
    ${cgEjesCampos(S, ["Tiempo", "s"], ["Posición", "m"])}
    <label class="cond-check"><input type="checkbox" id="cgx-ajuste"${S.ajuste !== false ? " checked" : ""}${S.estilo === "barras" ? " disabled" : ""}> Recta de ajuste (pendiente, ordenada y R²)</label>
    <label class="cond-check"><input type="checkbox" id="cgx-desde0"${S.desde0 ? " checked" : ""}> Que los ejes empiecen en cero</label>`;
  if (t === "funcion"){
    const M = CG_MODELOS[S.modelo || "mru"] || CG_MODELOS.libre;
    return `${cgCampo("modelo", "Modelo", `<select id="cgx-modelo">${Object.entries(CG_MODELOS).map(([k, m]) => `<option value="${k}"${(S.modelo || "mru") === k ? " selected" : ""}>${esc(m.t)}</option>`).join("")}</select>`)}
      ${(S.modelo || "mru") === "libre" ? cgCampo("formula", "Fórmula: y = (usá x; también sen, cos, raiz, ^ para potencias)", cgIn("formula", S.formula ?? "x^2 - 4", ' placeholder="2x + 1"')) : `<div class="cgx-params">${M.p.map(([k, l, d]) => cgCampo("p-" + k, esc(l), cgNumIn("p-" + k, (S.params || {})[k] ?? d))).join("")}</div>`}
      <div class="cgx-2">${cgCampo("desde", "Desde", cgNumIn("desde", S.desde ?? (M.x[1] === "s" ? "0" : "-5")))}${cgCampo("hasta", "Hasta", cgNumIn("hasta", S.hasta ?? (M.x[1] === "s" ? "10" : "5")))}</div>
      ${cgEjesCampos(S, M.x, M.y)}
      <label class="cond-check"><input type="checkbox" id="cgx-desde0"${S.desde0 ? " checked" : ""}> Que el eje vertical incluya el cero</label>`;
  }
  return `${cgEjesCampos(S, ["Tiempo", "s"], ["Posición", "m"])}
    <div class="cgx-2">${cgCampo("xmin", "Eje horizontal desde", cgNumIn("xmin", S.xmin ?? "0"))}${cgCampo("xmax", "hasta", cgNumIn("xmax", S.xmax ?? "10"))}</div>
    <div class="cgx-2">${cgCampo("ymin", "Eje vertical desde", cgNumIn("ymin", S.ymin ?? "0"))}${cgCampo("ymax", "hasta", cgNumIn("ymax", S.ymax ?? "50"))}</div>
    <label class="cond-check"><input type="checkbox" id="cgx-numeros"${S.numeros !== false ? " checked" : ""}> Con números en los ejes</label>`;
}
function cgRenderV90(){
  const S = CGQ.spec, P = $("cgx-panel"); if (!P) return;
  const momOpts = MOMENTOS.map(([v]) => `<option value="${v}"${(S.momento || "desarrollo") === v ? " selected" : ""}>${esc(momLabel(v))}</option>`).join("");
  P.innerHTML = `<div class="cgx-grid"><div class="cgx-form">
      ${cgCampo("tipo", "Qué querés armar", `<select id="cgx-tipo">${CG_TIPOS.map(([v, l]) => `<option value="${v}"${S.tipo === v ? " selected" : ""}>${l}</option>`).join("")}</select>`)}
      ${cgCampo("titulo", "Título (también es el epígrafe de la figura)", cgIn("titulo", S.titulo ?? ""))}
      ${cgCampo("momento", "Dónde va en la clase", `<select id="cgx-momento">${momOpts}</select>`)}
      <div id="cgx-campos">${cgCamposTipo(S)}</div>
    </div><div class="cgx-vista"><p class="cgx-vt">Vista previa</p><div class="cgx-prev" id="cgx-prev" role="img" aria-label="Vista previa"></div><p class="cgx-cap" id="cgx-cap"></p><p class="cgx-msg" id="cgx-msg" role="status" aria-live="polite"></p></div></div>
    <div class="lib-foot cgx-foot"><button type="button" class="btn btn-primary" data-cg="guardar">${CGQ.editId ? "Guardar cambios" : "Agregar a la planificación"}</button><button type="button" class="btn" data-cerrar-cg="1">Cancelar</button></div>`;
  cgPrevia();
}
function cgPrevia(){
  const S = cgDesdeForm(); CGQ.spec = {...CGQ.spec, ...S};
  const box = $("cgx-prev"), msg = $("cgx-msg"); if (!box) return null;
  try {
    const R = cgArmar(S);
    box.innerHTML = R.svg; const cap = $("cgx-cap"); if (cap) cap.textContent = "Figura: " + (S.titulo || (CG_TIPOS.find(x => x[0] === S.tipo) || ["", ""])[1]);
    box.setAttribute("aria-label", "Vista previa: " + (S.titulo || CG_TIPOS.find(x => x[0] === S.tipo)[1]));
    let m = "";
    if (S.tipo === "datos" && S.descartados > 0) m = `${S.descartados} ${S.descartados === 1 ? "renglón no se pudo leer y quedó afuera" : "renglones no se pudieron leer y quedaron afuera"}.`;
    if (R.fit){ const u = cgUnidadPendiente(S); m = (m ? m + " " : "") + `Pendiente: ${cgFmt(R.fit.m)}${u ? " " + u : ""}. Ordenada: ${cgFmt(R.fit.b)}${S.yu ? " " + S.yu : ""}. R² = ${cgFmt(R.fit.r2, 3)}.`; }
    msg.textContent = m; msg.classList.remove("cgx-err");
    return R;
  } catch (e) { box.innerHTML = ""; msg.textContent = e.message || "No se pudo armar."; msg.classList.add("cgx-err"); return null; }
}
function abrirCuadros(id, mom){
  let D = $("cuadros");
  if (!D){
    document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="cuadros" aria-labelledby="cuadros-t"><div class="lib-in"><div class="lib-head"><h2 id="cuadros-t">Cuadros y gráficos</h2><button type="button" class="linkbtn" data-cerrar-cg="1">Cerrar</button></div><p class="hint">Se arman en el momento, sin conexión. Salen en la planificación, la ficha, Word, PDF y A4, con su título como epígrafe.</p><div id="cgx-panel"></div></div></dialog>`);
    D = $("cuadros");
    let tm = 0;
    D.addEventListener("input", e => { if (e.target.id === "cgx-tipo" || e.target.id === "cgx-modelo" || e.target.id === "cgx-estilo") return; clearTimeout(tm); tm = setTimeout(cgPrevia, 150); });
    D.addEventListener("change", e => {
      const id2 = e.target.id;
      if (id2 === "cgx-tipo" || id2 === "cgx-modelo" || id2 === "cgx-estilo"){
        let S = cgDesdeForm();
        if (id2 === "cgx-modelo"){ const M = CG_MODELOS[S.modelo]; S = {tipo:"funcion", titulo:S.titulo, momento:S.momento, modelo:S.modelo, xn:M.x[0], xu:M.x[1], yn:M.y[0], yu:M.y[1], desde0:S.desde0}; }
        if (id2 === "cgx-tipo") S = {tipo:S.tipo, titulo:S.titulo, momento:S.momento};
        if (id2 === "cgx-estilo") S = {tipo:"datos", titulo:S.titulo, momento:S.momento, estilo:S.estilo, xn:S.xn, xu:S.xu, yn:S.yn, yu:S.yu, ajuste:S.estilo !== "barras", desde0:S.desde0 || S.estilo === "barras"};
        CGQ.spec = S; const c = $("cgx-campos"); if (c) c.innerHTML = cgCamposTipo(S); cgPrevia();
      } else cgPrevia();
    });
    D.addEventListener("click", e => {
      if (e.target.closest("[data-cerrar-cg]")){ cerrarDialogo("cuadros"); return; }
      if (e.target.closest('[data-cg="guardar"]')) cgGuardar();
    });
  }
  const img = id ? state.images.find(x => x.id === id) : null;
  CGQ.editId = img && img.spec ? img.id : "";
  CGQ.spec = img && img.spec ? igSpec(img) : {tipo:"datos", titulo:"", momento:mom || "desarrollo", estilo:"puntos", ajuste:true};
  $("cuadros-t").textContent = CGQ.editId ? "Editar cuadro o gráfico" : "Cuadros y gráficos";
  cgRender();
  abrirDialogo("cuadros");
}
function cgGuardar(){
  const R = cgPrevia(); if (!R){ toast("Revisá los datos: falta algo para armarlo."); return; }
  const S = CGQ.spec, tipoT = (CG_TIPOS.find(x => x[0] === S.tipo) || ["", ""])[1];
  const img = {id:CGQ.editId || newId(), kind:S.tipo === "tabla" || S.tipo === "cuadro" ? "cuadro" : "grafico", src:svgSrc(R.svg), w:R.w, h:R.h, caption:S.titulo || tipoT, momento:S.momento || "desarrollo", spec:JSON.parse(JSON.stringify(S))};
  if (CGQ.editId){ const prev = state.images.find(x => x.id === CGQ.editId); replaceImage(CGQ.editId, img); const nu = state.images.find(x => x.id === CGQ.editId); if (nu){ nu.momento = S.momento || (prev && prev.momento) || "desarrollo"; nu.caption = img.caption; imagesChanged(); } }
  else addImage(img);
  cerrarDialogo("cuadros");
  toast(CGQ.editId ? "Cambios guardados." : `${img.kind === "cuadro" ? "Cuadro agregado" : "Gráfico agregado"} a la planificación.`);
}
function kindLabelV81(img){
  if (img && img.kind === "grafico") return "Gráfico";
  if (img && img.kind === "cuadro") return "Cuadro";
  return kindLabelV80(img);
}
function init95(){
  try {
    document.addEventListener("click", e => {
      if (e.target.closest && e.target.closest("#img-cg")){ abrirCuadros("", val("img-momento")); return; }
      const ed = e.target.closest && e.target.closest("[data-cgedit]"); if (ed) abrirCuadros(ed.dataset.cgedit);
    });
    renderGallery();
  } catch (e) { registrarError("init95", e, "aviso"); }
}

