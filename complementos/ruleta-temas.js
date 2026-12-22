/* Lapacho: ruleta de temas, un juego de preguntas por equipos para proyectar (desde la versión 152 aligerada).
   Usa el banco de «Preguntas y pruebas» (las preguntas marcadas o, si no hay ninguna marcada, todo el banco) y las
   agrupa por el tema de cada pregunta, o por tipo de pregunta. Cada tema tiene un color y un número.
   - Por turnos, cada equipo gira la ruleta. Sale un tema y el equipo responde una pregunta de ese tema.
     La porción «Comodín» deja que el equipo elija el tema.
   - El docente muestra la respuesta y marca si el equipo acertó. Cada acierto le da la flor de ese tema.
   - Gana el primer equipo que junta una flor de cada tema. Si se terminan las preguntas, o el docente termina el
     juego, gana el que tiene más flores (y, si empatan, más aciertos).
   - Al final muestra las preguntas que no salieron bien, para retomarlas en la clase siguiente.
   Las preguntas no se repiten. Se abre desde «Preguntas y pruebas», junto a «Jugar en el aula», y desde Herramientas.
   No guarda nada nuevo ni pide datos de estudiantes: los equipos son «Equipo 1», «Equipo 2»… Funciona sin conexión.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. Si la app cambia y no
   encuentra lo que usa (PRUEBA, PREG_KEY, pantallaGrande…), no muestra nada. */
(function(){
  "use strict";
  const listo = () => typeof PRUEBA === "object" && typeof PREG_KEY === "string" && typeof leerLista === "function" && typeof pantallaGrande === "function" && document.getElementById("grande-in");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clave = t => String(t || "").trim().toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
  const mayus = t => { t = String(t || "").trim().replace(/\s+/g, " "); return t ? t[0].toLocaleUpperCase("es") + t.slice(1) : t; };
  const LETRAS = "ABCDEFGH";
  const MAXC = 6;
  /* colores de las flores: se distinguen también por el número de cada tema */
  const COL = ["#d8579b", "#e0a10f", "#2f86d1", "#2f9e63", "#8a5cd1", "#e0602f"];
  const TIEMPOS = [[30, "30 segundos"], [60, "1 minuto"], [120, "2 minutos"], [0, "Sin reloj"]];
  const opciones = q => q.tipo === "mc" ? (q.op || []) : q.tipo === "vf" ? ["Verdadero", "Falso"] : [];
  const correcta = q => q.tipo === "mc" ? +q.ok : q.tipo === "vf" ? (q.ok === "F" ? 1 : 0) : -1;
  const lento = () => { try { return !matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return true; } };

  const R = {agrupa: "", eq: 4, seg: 60, fase: "config", qs: [], todas: false, cats: [], equipos: [], turno: 0, rot: 0, sale: null, q: null, cq: -1, fallos: [], msg: "", meta: true, origen: "", tm: 0, fin: 0};

  /* ---------- preguntas y temas ---------- */
  function elegidas(){
    try { if (typeof window.lpPreguntasElegidas === "function") return window.lpPreguntasElegidas(); } catch (e) {}
    const l = leerLista(PREG_KEY, []);
    const sel = (PRUEBA.sel || []).map(id => l.find(x => x.id === id)).filter(Boolean);
    return {qs: sel.length ? sel : l, todas: !sel.length, total: l.length};
  }
  function materia(q){
    try { const o = q.materia && [...document.querySelectorAll("#materia option")].find(x => x.value === q.materia); return o ? o.textContent.trim() : ""; } catch (e) { return ""; }
  }
  function tipoDe(q){ return q.tipo === "mc" ? "Opción múltiple" : q.tipo === "vf" ? "Verdadero o falso" : "Para responder con palabras"; }
  function grupos(qs, modo){
    const m = new Map();
    qs.forEach(q => {
      const nombre = modo === "tipo" ? tipoDe(q) : (mayus(q.tema) || materia(q) || "Sin tema");
      const k = clave(nombre);
      if (!m.has(k)) m.set(k, {nombre, qs: []});
      m.get(k).qs.push(q);
    });
    let g = [...m.values()].sort((a, b) => b.qs.length - a.qs.length);
    if (g.length > MAXC){
      const resto = g.slice(MAXC - 1);
      g = g.slice(0, MAXC - 1).concat({nombre: modo === "tipo" ? "Otras preguntas" : "Otros temas", qs: resto.flatMap(x => x.qs), juntos: resto.map(x => x.nombre)});
    }
    return g.map((x, i) => ({...x, color: COL[i], n: x.qs.length}));
  }
  function cuantosTemas(qs){ return new Set(qs.map(q => clave(mayus(q.tema) || materia(q) || "Sin tema"))).size; }

  /* ---------- dibujos ---------- */
  function flor(color, on, num, tam){
    const p = [0, 72, 144, 216, 288].map(a => `<ellipse rx="6" ry="9.5" transform="rotate(${a}) translate(0 -8)"/>`).join("");
    return `<svg class="lp-rt-flor${on ? "" : " no"}" viewBox="-20 -20 40 40" width="${tam || 30}" height="${tam || 30}" aria-hidden="true" style="--c:${color}"><g>${p}</g><circle r="6.5"/>${num ? `<text y="0.5" text-anchor="middle" dominant-baseline="middle">${num}</text>` : ""}</svg>`;
  }
  function porciones(){
    /* las porciones son los temas que todavía tienen preguntas, más el comodín si quedan dos o más */
    const p = R.cats.map((c, i) => c.qs.length ? i : -2).filter(i => i >= 0);
    if (p.length >= 2) p.push(-1);
    return p;
  }
  function ruleta(){
    const P = porciones(), n = P.length, a = 360 / n, r = 100;
    const pto = g => { const t = (g - 90) * Math.PI / 180; return [Math.cos(t) * r, Math.sin(t) * r]; };
    const fs = n <= 3 ? 34 : n <= 5 ? 28 : 24;
    const sl = P.map((ci, k) => {
      const [x1, y1] = pto(k * a), [x2, y2] = pto((k + 1) * a), med = (k + 0.5) * a, t = (med - 90) * Math.PI / 180, tx = Math.cos(t) * 62, ty = Math.sin(t) * 62;
      const forma = n === 1 ? `<circle r="${r}"/>` : `<path d="M0 0 L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${a > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z"/>`;
      if (ci === -1) return `<g class="cm">${forma}<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${med.toFixed(1)})"><polygon points="0,-15 4.4,-4.6 15,-4.6 6.6,2 9.8,13 0,6.6 -9.8,13 -6.6,2 -15,-4.6 -4.4,-4.6"/></g></g>`;
      return `<g style="--c:${R.cats[ci].color}">${forma}<text transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${med.toFixed(1)})" text-anchor="middle" dominant-baseline="central" font-size="${fs}">${ci + 1}</text></g>`;
    }).join("");
    return `<svg class="lp-rt-rueda" viewBox="-112 -124 224 236" role="img" aria-label="Ruleta con ${n} porciones">
      <g class="lp-rt-giro" id="lprt-giro" style="transform:rotate(${R.rot}deg)">${sl}</g>
      <circle class="eje" r="15"/>
      <polygon class="aguja" points="-11,-122 11,-122 0,-96"/>
    </svg>`;
  }
  function leyenda(conteo){
    return `<ul class="lp-rt-ley">${R.cats.map((c, i) => `<li class="${c.qs.length ? "" : "agot"}">${flor(c.color, true, i + 1, 26)}<span>${esc(c.nombre)}${conteo ? ` <small>(${c.qs.length} ${c.qs.length === 1 ? "pregunta" : "preguntas"})</small>` : c.qs.length ? "" : " (sin preguntas)"}</span></li>`).join("")}${!conteo && porciones().includes(-1) ? `<li class="cm"><svg class="lp-rt-flor" viewBox="-20 -20 40 40" width="26" height="26" aria-hidden="true"><polygon points="0,-15 4.4,-4.6 15,-4.6 6.6,2 9.8,13 0,6.6 -9.8,13 -6.6,2 -15,-4.6 -4.4,-4.6"/></svg><span>Comodín: el equipo elige el tema</span></li>` : ""}</ul>`;
  }
  function tablero(){
    return `<ul class="lp-rt-tab">${R.equipos.map((e, k) => `<li class="${k === R.turno && R.fase !== "fin" ? "es" : ""}"><b>Equipo ${k + 1}</b><span class="fl">${R.cats.map((c, i) => flor(c.color, e.flores.has(i), i + 1, 24)).join("")}</span><span class="ac">${e.ac} ${e.ac === 1 ? "acierto" : "aciertos"}</span></li>`).join("")}</ul>`;
  }
  const quedan = () => R.cats.reduce((s, c) => s + c.qs.length, 0);

  /* ---------- pantallas ---------- */
  function html(){
    const E = `Equipo ${R.turno + 1}`;
    if (R.fase === "config"){
      const N = R.qs.length, k = R.cats.length;
      const reglas = k > 1 ? `Cada equipo gira la ruleta y responde una pregunta del tema que sale. Cada acierto gana la flor de ese tema. Gana el primer equipo que junta las ${k} flores.` : `Todas las preguntas quedaron en un solo grupo, así que gana el equipo con más aciertos. Si las preguntas tienen tema, probá agrupar por tema; si no, por tipo de pregunta.`;
      const bot = (attr, val, txt, on) => `<button type="button" class="btn" data-lprt="${attr}" data-v="${val}" aria-pressed="${on}">${txt}</button>`;
      return `<h2>Ruleta de temas</h2>
        <p class="pi-sub">${N} ${N === 1 ? "pregunta" : "preguntas"}${R.todas ? " (todo el banco)" : " marcadas"} en ${k} ${k === 1 ? "grupo" : "temas"}. ${reglas}</p>
        ${leyenda(true)}${R.cats.some(c => c.juntos) ? `<p class="pi-sub">«${esc(R.cats[R.cats.length - 1].nombre)}» junta: ${esc(R.cats[R.cats.length - 1].juntos.join(", "))}.</p>` : ""}
        <div class="pi-ctrl"><span class="pi-lbl">Agrupar por</span>${bot("agrupa", "tema", "Tema de la pregunta", R.agrupa === "tema")}${bot("agrupa", "tipo", "Tipo de pregunta", R.agrupa === "tipo")}</div>
        <div class="pi-ctrl"><span class="pi-lbl">Equipos</span>${[2, 3, 4, 5, 6].map(n => bot("eq", n, n, R.eq === n)).join("")}</div>
        <div class="pi-ctrl"><span class="pi-lbl">Tiempo por pregunta</span>${TIEMPOS.map(([s, t]) => bot("seg", s, t, R.seg === s)).join("")}</div>
        <div class="pi-ctrl"><button type="button" class="btn btn-primary" data-lprt="empezar">Empezar</button></div>`;
    }
    if (R.fase === "turno" || R.fase === "gira"){
      return `<p class="pi-n">Turno del ${E} · ${quedan() === 1 ? "Queda 1 pregunta" : `Quedan ${quedan()} preguntas`}</p>
        ${R.msg ? `<p class="lp-rt-msg">${R.msg}</p>` : ""}
        <h2>${R.fase === "gira" ? "Girando…" : `${E}, giren la ruleta`}</h2>
        <div class="lp-rt-medio">${ruleta()}${leyenda()}</div>
        <div class="pi-ctrl"><button type="button" class="btn btn-primary" data-lprt="girar" ${R.fase === "gira" ? "disabled" : ""}>Girar la ruleta</button><button type="button" class="btn" data-lprt="terminar" ${R.fase === "gira" ? "disabled" : ""}>Terminar el juego</button></div>
        ${tablero()}`;
    }
    if (R.fase === "elige"){
      return `<p class="pi-n">Turno del ${E}</p><h2>¡Comodín! El ${E} elige el tema</h2>
        <div class="pi-ctrl lp-rt-elige">${R.cats.map((c, i) => c.qs.length ? `<button type="button" class="btn" data-lprt="tema" data-v="${i}" style="--c:${c.color}">${flor(c.color, true, i + 1, 26)}<span>${esc(c.nombre)}</span></button>` : "").join("")}</div>
        ${tablero()}`;
    }
    if (R.fase === "pregunta" || R.fase === "revela"){
      const q = R.q, c = R.cats[R.cq], rev = R.fase === "revela", op = opciones(q), ok = correcta(q);
      let h = `<p class="lp-rt-tema" style="--c:${c.color}">${flor(c.color, true, R.cq + 1, 30)}<span>${esc(c.nombre)}</span></p>
        <p class="pi-n">Responde el ${E}</p>
        <h2 class="pi-q">${esc(q.e)}</h2>`;
      if (op.length) h += `<ol class="pi-op">${op.map((o, j) => `<li class="${rev ? (j === ok ? "pi-ok" : "pi-no") : ""}"><b>${LETRAS[j] || j + 1}</b><span>${esc(o)}</span></li>`).join("")}</ol>`;
      if (!rev){
        h += `${R.seg ? `<p class="pi-reloj" id="lprt-reloj" aria-live="off">${Math.floor(R.seg / 60)}:${String(R.seg % 60).padStart(2, "0")}</p>` : ""}
          <div class="pi-ctrl"><button type="button" class="btn btn-primary" data-lprt="revela">${op.length ? "Mostrar la respuesta" : "Ya respondieron"}</button></div>`;
      } else {
        h += op.length ? `<p class="pi-sub">Respuesta correcta: <b>${LETRAS[ok] || ""}</b> ${esc(op[ok] || "")}</p>` : `<p class="pi-sub">Es una pregunta para responder con palabras: vos decidís si la respuesta del equipo está bien.</p>`;
        if (typeof window.lpExplicacion === "function") h += window.lpExplicacion(q);
        h += `<div class="pi-ctrl"><span class="pi-lbl">¿Acertó el ${E}?</span><button type="button" class="btn btn-primary" data-lprt="si">Sí, acertó</button><button type="button" class="btn" data-lprt="no">No</button></div>`;
      }
      return h;
    }
    /* fin */
    const orden = R.equipos.map((e, k) => ({k, f: e.flores.size, ac: e.ac})).sort((a, b) => b.f - a.f || b.ac - a.ac || a.k - b.k);
    const top = orden[0], emp = orden.filter(x => x.f === top.f && x.ac === top.ac);
    const completo = R.meta && R.cats.length > 1 && top.f === R.cats.length;
    const lista = n => n.length > 1 ? n.slice(0, -1).join(", ") + " y " + n[n.length - 1] : n.join("");
    const cuenta = x => R.meta ? `${x.f} ${x.f === 1 ? "flor" : "flores"}` : `${x.ac} ${x.ac === 1 ? "acierto" : "aciertos"}`;
    const motivo = completo ? "" : !quedan() ? "Se terminaron las preguntas. " : "";
    const gana = !top.f && !top.ac ? `${motivo}Ningún equipo sumó aciertos esta vez.` : emp.length > 1 ? `${motivo}Empate entre los equipos ${lista(emp.map(x => x.k + 1))}, con ${cuenta(top)} cada uno.` : completo ? `¡Ganó el Equipo ${top.k + 1}, que juntó las ${R.cats.length} flores!` : `${motivo}Ganó el Equipo ${top.k + 1}, con ${cuenta(top)}${R.meta && orden[1] && orden[1].f === top.f ? ` y ${top.ac} ${top.ac === 1 ? "acierto" : "aciertos"}` : ""}.`;
    const fl = R.fallos.slice(0, 5);
    return `<h2>Resultados</h2><p>${gana}</p>${tablero()}
      ${fl.length ? `<p class="pi-lbl">Para retomar en la próxima clase</p><ul class="lpj-cost lp-rt-cost">${fl.map(x => `<li><b>${esc(R.cats[x.c].nombre)}</b>: ${esc(String(x.q.e || "").slice(0, 120))}${String(x.q.e || "").length > 120 ? "…" : ""}</li>`).join("")}</ul>${R.fallos.length > fl.length ? `<p class="pi-sub">Y ${R.fallos.length - fl.length} más.</p>` : ""}` : `<p class="pi-sub">No hubo preguntas sin acertar.</p>`}
      <div class="pi-ctrl"><button type="button" class="btn btn-primary" data-lprt="otra">Jugar otra vez</button><button type="button" class="btn" data-lprt="salir">Salir</button></div>`;
  }

  function pintar(foco){
    const b = $id("grande-in"); if (!b) return;
    b.innerHTML = `<div class="lp-rt-en">${html()}</div>`;
    reloj();
    if (foco !== false){ const f = b.querySelector("[data-lprt]:not([disabled])"); if (f) try { f.focus({preventScroll: true}); } catch (e) {} }
    try { b.scrollTop = 0; } catch (e) {}
  }
  function reloj(){
    clearInterval(R.tm);
    if (R.fase !== "pregunta" || !R.seg) return;
    R.fin = Date.now() + R.seg * 1000;
    const tick = () => {
      const el = $id("lprt-reloj"), g = $id("grande");
      if (!el || !g || g.hidden){ clearInterval(R.tm); return; }
      const r = Math.max(0, Math.ceil((R.fin - Date.now()) / 1000));
      el.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
      if (!r){ clearInterval(R.tm); el.classList.add("pi-cero"); }
    };
    tick(); R.tm = setInterval(tick, 250);
  }

  /* ---------- juego ---------- */
  function armarCats(){
    R.cats = grupos(R.qs, R.agrupa).map(c => ({...c, qs: mezclar(c.qs)}));
  }
  function empezar(){
    armarCats();
    R.equipos = Array.from({length: R.eq}, () => ({flores: new Set(), ac: 0}));
    R.meta = R.cats.length > 1;
    Object.assign(R, {turno: 0, fase: "turno", sale: null, q: null, cq: -1, fallos: [], msg: ""});
    pintar();
  }
  function girar(){
    if (R.fase !== "turno") return;
    const P = porciones();
    if (!P.length){ R.fase = "fin"; pintar(); return; }
    const k = Math.floor(Math.random() * P.length), a = 360 / P.length;
    const centro = (k + 0.5) * a + (Math.random() - 0.5) * a * 0.6;
    const vueltas = lento() ? 4 : 0;
    const actual = ((R.rot % 360) + 360) % 360;
    const destino = R.rot + vueltas * 360 + (((-centro - actual) % 360) + 360) % 360;
    R.fase = "gira"; R.msg = "";
    pintar(false);
    const g = $id("lprt-giro"), dur = 3200;
    let hecho = false;
    const listo2 = () => {
      if (hecho) return; hecho = true;
      R.rot = destino; R.sale = P[k];
      setTimeout(() => {
        if (R.fase !== "gira" || $id("grande").hidden) return;
        if (R.sale === -1){ R.fase = "elige"; pintar(); }
        else elegirTema(R.sale);
      }, lento() ? 700 : 150);
    };
    if (!g || !lento()){ if (g) g.style.transform = `rotate(${destino}deg)`; listo2(); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      g.style.transition = `transform ${dur}ms cubic-bezier(.17,.67,.2,1)`;
      g.style.transform = `rotate(${destino}deg)`;
    }));
    g.addEventListener("transitionend", listo2, {once: true});
    setTimeout(listo2, dur + 400);
  }
  function elegirTema(i){
    const c = R.cats[i]; if (!c || !c.qs.length) return;
    R.cq = i; R.q = c.qs.shift(); R.fase = "pregunta";
    pintar();
  }
  function responder(bien){
    const e = R.equipos[R.turno], c = R.cats[R.cq], E = `Equipo ${R.turno + 1}`;
    if (bien){
      e.ac++;
      const nueva = !e.flores.has(R.cq);
      e.flores.add(R.cq);
      R.msg = nueva ? `El ${E} ganó la flor de «${esc(c.nombre)}».` : `El ${E} acertó, y ya tenía la flor de «${esc(c.nombre)}».`;
      if (R.meta && e.flores.size === R.cats.length){ R.fase = "fin"; pintar(); return; }
    } else {
      R.fallos.push({q: R.q, c: R.cq});
      R.msg = `El ${E} no acertó.`;
    }
    if (!quedan()){ R.fase = "fin"; pintar(); return; }
    R.turno = (R.turno + 1) % R.equipos.length;
    R.fase = "turno"; R.q = null;
    pintar();
  }
  function salir(){
    clearInterval(R.tm);
    try { if (typeof cerrarGrande === "function") cerrarGrande(); else $id("grande").hidden = true; } catch (e) {}
    if (R.origen === "preg"){ const b = $id("btn-preg"); if (b) try { b.click(); } catch (e) {} }
  }

  function abrir(origen){
    const E = elegidas();
    if (!E.qs.length){
      aviso("Todavía no hay preguntas en el banco. Escribilas en «Preguntas y pruebas» y después jugá.");
      if (origen !== "preg"){ const b = $id("btn-preg"); if (b) try { b.click(); } catch (e) {} }
      return;
    }
    R.qs = E.qs.slice(); R.todas = E.todas; R.origen = origen || "";
    if (!R.agrupa) R.agrupa = cuantosTemas(R.qs) >= 2 ? "tema" : "tipo";
    R.fase = "config"; R.rot = 0;
    armarCats();
    try { if (typeof cerrarDialogo === "function" && $id("preg") && $id("preg").open) cerrarDialogo("preg"); } catch (e) {}
    pantallaGrande(`<div class="lp-rt-en">${html()}</div>`);
    pintar();
    const g = $id("grande");
    if (g && !g.dataset.lprt){
      g.dataset.lprt = "1";
      g.addEventListener("click", e => {
        const b = e.target.closest("[data-lprt]"); if (!b) return;
        /* otros juegos escuchan los clics de esta pantalla: este se queda con los suyos */
        e.stopPropagation();
        if (b.disabled) return;
        const v = b.dataset.v;
        switch (b.dataset.lprt){
          case "agrupa": R.agrupa = v; armarCats(); pintar(false); { const x = $id("grande-in").querySelector(`[data-lprt="agrupa"][data-v="${v}"]`); if (x) x.focus({preventScroll: true}); } return;
          case "eq": R.eq = +v; break;
          case "seg": R.seg = +v; break;
          case "empezar": empezar(); return;
          case "girar": girar(); return;
          case "tema": elegirTema(+v); return;
          case "revela": clearInterval(R.tm); R.fase = "revela"; pintar(); return;
          case "si": responder(true); return;
          case "no": responder(false); return;
          case "terminar": R.fase = "fin"; pintar(); return;
          case "otra": R.fase = "config"; R.rot = 0; armarCats(); pintar(); return;
          case "salir": salir(); return;
          default: return;
        }
        /* equipos y tiempo: se marca la opción sin mover el foco */
        $id("grande-in").querySelectorAll(`[data-lprt="${b.dataset.lprt}"]`).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      }, true);
    }
  }
  window.lpRuletaTemas = abrir;

  /* ---------- estilos ---------- */
  if (!$id("lp-rt-css")){
    const s = document.createElement("style"); s.id = "lp-rt-css";
    s.textContent = `.lp-rt-en{width:100%;padding-top:34px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:16px}
.lp-rt-en h2,.lp-rt-en p,.lp-rt-en li{overflow-wrap:anywhere;hyphens:auto}
.lp-rt-en .pi-op{max-width:100%}.lp-rt-en .pi-op li{min-width:0}.lp-rt-en .pi-op li span{min-width:0}
.lp-rt-medio{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 28px;width:100%}
.lp-rt-rueda{width:min(100%,46vh,420px);height:auto;flex:0 0 auto}
.lp-rt-giro{transform-origin:0 0}
.lp-rt-rueda path,.lp-rt-rueda g>circle{fill:var(--c);stroke:var(--surface);stroke-width:2.5}
.lp-rt-rueda text{fill:#fff;font-weight:800;paint-order:stroke;stroke:rgba(0,0,0,.35);stroke-width:3px}
.lp-rt-rueda .cm path,.lp-rt-rueda .cm>circle{fill:var(--surface-2);stroke:var(--line)}
.lp-rt-rueda .cm polygon{fill:var(--ink)}
.lp-rt-rueda .eje{fill:var(--surface);stroke:var(--ink);stroke-width:3}
.lp-rt-rueda .aguja{fill:var(--ink)}
.lp-rt-flor{flex:0 0 auto;vertical-align:middle}
.lp-rt-flor ellipse{fill:var(--c);stroke:rgba(0,0,0,.18);stroke-width:1}
.lp-rt-flor circle{fill:#fff6d6;stroke:rgba(0,0,0,.25);stroke-width:1}
.lp-rt-flor text{font-size:10px;font-weight:800;fill:#222}
.lp-rt-flor.no ellipse{fill:none;stroke:var(--muted);stroke-width:1.4;opacity:.7}
.lp-rt-flor.no circle{fill:none;stroke:var(--muted);opacity:.7}
.lp-rt-flor.no text{fill:var(--muted)}
.lp-rt-ley{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;text-align:left;max-width:min(100%,420px)}
.lp-rt-ley li{display:flex;align-items:center;gap:8px;font-size:clamp(15px,2.2vw,22px);overflow-wrap:anywhere;min-width:0}
.lp-rt-ley li.agot{opacity:.5}
.lp-rt-ley .cm polygon{fill:var(--ink)}
.lp-rt-tab{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%}
.lp-rt-tab li{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px;border:2px solid var(--line);border-radius:calc(var(--radius) + 2px);padding:6px 12px;font-size:clamp(15px,2vw,20px);max-width:100%}
.lp-rt-tab li.es{border-color:var(--accent);background:var(--accent-soft)}
.lp-rt-tab .fl{display:inline-flex;flex-wrap:wrap;gap:2px}
.lp-rt-tab .ac{color:var(--muted);font-size:.85em;white-space:nowrap}
.lp-rt-tema{display:inline-flex;align-items:center;gap:10px;border:3px solid var(--c);border-radius:22px;padding:4px 16px 4px 8px;font-weight:700;max-width:100%;box-sizing:border-box;text-align:left;width:max-content}
.lp-rt-tema span{min-width:0;flex:1 1 auto}
.grande-in .lp-rt-en .lp-rt-tema{font-size:clamp(16px,2.8vw,28px);padding:4px 14px 4px 6px;gap:6px}
.grande-in .lp-rt-en h2.pi-q{font-size:clamp(20px,4vw,44px)}
.lp-rt-en .pi-op li{font-size:clamp(15px,2.6vw,26px);padding:8px 12px;gap:10px}
.lp-rt-msg{color:var(--accent);font-weight:700}
.lp-rt-elige .btn{display:inline-flex;align-items:center;gap:8px;border:2px solid var(--c);white-space:normal;max-width:100%}
.lp-rt-en .pi-ctrl .btn{white-space:normal;max-width:100%}
.lp-rt-cost{max-width:min(44em,100%)}
#lp-pqa [data-lprt-abrir]{white-space:normal;max-width:100%}
@media (prefers-reduced-motion:reduce){.lp-rt-giro{transition:none!important}}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos ---------- */
  /* 1. En «Preguntas y pruebas», junto a «Jugar en el aula» */
  function enPreguntas(){
    const j = document.querySelector('#lp-pqa [data-pqa="jugar"]');
    if (!j || j.parentElement.querySelector("[data-lprt-abrir]")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-sm"; b.dataset.lprtAbrir = "1"; b.textContent = "Ruleta de temas";
    j.insertAdjacentElement("afterend", b);
    b.addEventListener("click", () => abrir("preg"));
  }
  enPreguntas();
  if ($id("preg")){
    let p = false;
    new MutationObserver(() => { if (p) return; p = true; requestAnimationFrame(() => { p = false; enPreguntas(); }); }).observe($id("preg"), {childList: true, subtree: true});
  }
  /* 2. En Herramientas, después de «Adiviná la palabra» (o de Bingo, Sopa, Carteles o Actos) */
  const REF_IDS = ["btn-adivina", "btn-bingo", "btn-sopa", "btn-carteles", "btn-actos"];
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-ruleta"] = LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-actos"]) LP_GR_ID["btn-ruleta"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-ruleta")){ const ref = REF_IDS.find(x => g[1].includes(x)); g[1].splice(g[1].indexOf(ref) + 1, 0, "btn-ruleta"); } } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "ruleta")) CT_RUTAS.push({id: "ruleta", t: "Ruleta de temas", d: "Juego de preguntas por equipos para proyectar: gira la ruleta, sale un tema y el equipo responde. Usa el banco de preguntas.", a: () => abrir(), p: [[/preguntados|ruleta( de (temas|preguntas|categorias))?|trivia|juego de preguntas (por|con) (temas|categorias|ruleta)|girar la ruleta|preguntas por temas/, 6]]}); } catch (e) {}
  const ref = () => REF_IDS.map(x => $id(x)).find(Boolean);
  if (ref() && !$id("btn-ruleta")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-ruleta";
    m.innerHTML = `<b>Ruleta de temas</b><small>Juego de preguntas por equipos con el banco</small>`;
    ref().insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const SN = $id("sidenav"); if (!SN || SN.querySelector('[data-proxy="btn-ruleta"]')) return;
    const a = REF_IDS.map(x => SN.querySelector(`[data-proxy="${x}"]`)).find(Boolean); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-ruleta"; n.textContent = "Ruleta de temas";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
