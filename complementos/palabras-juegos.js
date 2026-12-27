/* Lapacho: pasar de un juego de palabras a otro y traer las palabras de la planificación (desde la versión 291).
   En «Sopa de letras y crucigrama», «Bingo y memotest», «Adiviná la palabra» y «Abecedario del tema» suma, arriba,
   un selector para cambiar de juego sin volver a «Más»: el título y las palabras ya se comparten por
   window.lpPalabrasTema. Debajo de las palabras suma «Traer de la planificación», que agrega al final lo que falta:
   las «Palabras para el juego» que trae la secuencia de Física (o las pistas del tema, con window.lpPistasTema) y,
   en las demás materias, los contenidos como palabras, para completar la pista. No pisa lo escrito y se deshace.
   La planificación de ejemplo no cuenta. No guarda ni manda nada.
   Un juego nuevo que use esas palabras va en JUEGOS. Este archivo lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof abrirDialogo !== "function" || typeof cerrarDialogo !== "function") return;
  const $id = id => document.getElementById(id);
  const JUEGOS = [
    ["lp-sc", "Sopa", "Sopa de letras y crucigrama", () => window.lpSopaCrucigrama],
    ["lp-bm", "Bingo", "Bingo y memotest", () => window.lpBingoMemotest],
    ["lp-ad", "Adiviná", "Adiviná la palabra", () => window.lpAdivina],
    ["lp-ab", "Abecedario", "Abecedario del tema", () => window.lpAbecedario]
  ];
  const ANTES = {};
  const clave = t => String(t || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
  const v = id => { try { return String(valPlan(id) || "").trim(); } catch (e) { return ""; } };

  /* ---------- las palabras de la planificación ---------- */
  function conPista(){
    const out = [];
    let campos = []; try { campos = camposPrompt("plan"); } catch (e) {}
    campos.forEach(id => {
      const m = /Palabras para el juego[^\n]*?renglón\):[ \t]*([^\n]+)/.exec(v(id));
      if (m) m[1].replace(/\.\s*$/, "").split(" / ").forEach(x => { const k = x.indexOf(":"); if (k > 0) out.push([x.slice(0, k).trim(), x.slice(k + 1).trim()]); });
    });
    if (!out.length && v("materia") === "fisica" && typeof window.lpPistasTema === "function"){
      try { out.push(...window.lpPistasTema(v("tema"), v("anio"))); } catch (e) {}
    }
    return out;
  }
  function deContenidos(){
    const out = [];
    v("contenidos").split("\n").forEach(l => {
      l = l.replace(/^\s*[-•*]\s*/, "").trim();
      if (!l || /^procedimientos\b/i.test(l)) return;
      l.replace(/\([^)]*\)/g, "").replace(/\$[^$]*\$/g, "").split(/[,;:.]|\s+(?:y|e)\s+/).forEach(x => {
        x = x.replace(/["“”«»]/g, "").trim().replace(/^(?:el|la|los|las|un|una)\s+/i, "").trim();
        if (x.length > 2 && x.length <= 30 && x.split(/\s+/).length <= 4) out.push([x, ""]);
      });
    });
    return out;
  }
  function traer(d){
    const ta = $id(d.id + "-pal"), ti = $id(d.id + "-tit"), nota = d.querySelector(".lp-pj-nota"), des = d.querySelector("[data-pj='des']");
    const di = t => { nota.textContent = t; };
    des.hidden = true;
    if (state.example){ di("Está abierta la planificación de ejemplo. Abrí una tuya o escribí las palabras acá."); return; }
    let L = conPista(); if (!L.length) L = deContenidos();
    if (!L.length){ di("La planificación abierta no tiene tema ni contenidos. Completalos o escribí las palabras acá."); return; }
    const ya = new Set(ta.value.split("\n").map(l => clave(l.split(":")[0])).filter(Boolean));
    const N = L.filter(([w]) => { const k = clave(w); if (!k || ya.has(k)) return false; ya.add(k); return true; }).slice(0, 20);
    if (!N.length){ di("Las palabras de la planificación ya están en la lista."); return; }
    ANTES[d.id] = {pal: ta.value, tit: ti.value};
    const previo = ta.value.replace(/\s+$/, "");
    ta.value = (previo ? previo + "\n" : "") + N.map(([w, p]) => `${w.charAt(0).toUpperCase()}${w.slice(1)}:${p ? " " + p : ""}`).join("\n");
    ta.dispatchEvent(new Event("input", {bubbles: true}));
    if (!ti.value.trim() && v("tema")){ ti.value = v("tema"); ti.dispatchEvent(new Event("input", {bubbles: true})); }
    ANTES[d.id].puesto = ta.value; ANTES[d.id].puestoT = ti.value;
    const n = N.length, s = N.filter(x => !x[1]).length;
    di(`${n === 1 ? "Se sumó 1 palabra" : `Se sumaron ${n} palabras`}.${s ? " Escribí la pista después de los dos puntos." : " Cada una ya tiene su pista."}`);
    des.hidden = false;
  }
  function deshacer(d){
    const a = ANTES[d.id]; if (!a) return;
    const ta = $id(d.id + "-pal"), ti = $id(d.id + "-tit"), nota = d.querySelector(".lp-pj-nota");
    /* si después se cambió algo a mano, no se pisa */
    if (ta.value !== a.puesto){ nota.textContent = "Ya cambiaste la lista: borrá a mano lo que no quieras."; d.querySelector("[data-pj='des']").hidden = true; return; }
    ta.value = a.pal; ta.dispatchEvent(new Event("input", {bubbles: true}));
    if (ti.value === a.puestoT){ ti.value = a.tit; ti.dispatchEvent(new Event("input", {bubbles: true})); }
    delete ANTES[d.id]; nota.textContent = "Listo, la lista quedó como estaba.";
    d.querySelector("[data-pj='des']").hidden = true; ta.focus();
  }

  /* ---------- cambiar de juego ---------- */
  function cambiar(d, id){
    const J = JUEGOS.find(x => x[0] === id), abrir = J && J[3](); if (typeof abrir !== "function" || d.id === id) return;
    const vuelta = d._focoPrevio;
    d._focoPrevio = null; cerrarDialogo(d.id); abrir(); poner();
    /* al cerrar, el foco vuelve adonde estaba antes del primer juego, no a la pestaña que quedó oculta */
    const n = $id(id); if (n){ n._focoPrevio = vuelta || null; n.scrollTop = 0; }
  }

  function poner(){
    JUEGOS.forEach(([id]) => {
      const d = $id(id); if (!d) return;
      if (d.querySelector(".lp-pj")){ if (!d.open){ d.querySelector(".lp-pj-nota").textContent = ""; d.querySelector("[data-pj='des']").hidden = true; } return; }
      const caja = d.querySelector(".lib-in-scroll"), ta = $id(id + "-pal"); if (!caja || !ta) return;
      caja.insertAdjacentHTML("afterbegin", `<div class="lp-pj" role="group" aria-label="Juego con estas palabras">${JUEGOS.map(j => `<button type="button" data-pjir="${j[0]}" aria-pressed="${j[0] === id}" title="${j[2]}">${j[1]}</button>`).join("")}</div>`);
      (ta.closest(".f") || ta).insertAdjacentHTML("afterend", `<div class="lp-pj-t"><button type="button" class="btn btn-sm" data-pj="traer">Traer de la planificación</button><p class="lp-pj-nota" role="status"></p><button type="button" class="linkbtn" data-pj="des" hidden>Deshacer</button></div>`);
      d.addEventListener("click", e => {
        const b = e.target.closest("[data-pjir],[data-pj]"); if (!b) return;
        if (b.dataset.pjir) cambiar(d, b.dataset.pjir);
        else if (b.dataset.pj === "traer") traer(d);
        else deshacer(d);
      });
      d.addEventListener("close", poner);
    });
  }

  const s = document.createElement("style"); s.id = "lp-pj-css";
  s.textContent = `.lp-pj{display:flex;flex-wrap:wrap;border:1px solid var(--line);border-radius:var(--radius-s);overflow:hidden;margin:0 0 12px}
.lp-pj button{flex:1 1 auto;min-height:44px;padding:6px 8px;border:0;background:var(--surface);color:var(--ink);font:inherit;font-size:14px;cursor:pointer}
.lp-pj button[aria-pressed="true"]{background:var(--accent-soft);font-weight:700}
.lp-pj button:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
.lp-pj-t{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:0 0 8px}
.lp-pj-t .btn{min-height:44px}
.lp-pj-nota{margin:0;flex:0 1 auto;min-width:0;font-size:14px;line-height:1.4;overflow-wrap:anywhere}.lp-pj-nota:empty{display:none}
.lp-pj-t .linkbtn{min-height:44px}
@media (max-width:760px){
  /* «Armar» queda a la vista mientras se completan los datos */
  dialog:is(#lp-sc,#lp-bm,#lp-ad,#lp-ab){scroll-padding-bottom:76px}
  dialog:is(#lp-sc,#lp-bm,#lp-ad,#lp-ab)[open] .lib-in{max-height:none}
  dialog:is(#lp-sc,#lp-bm,#lp-ad,#lp-ab) .lib-in-scroll{overflow:visible}
  dialog:is(#lp-sc,#lp-bm,#lp-ad,#lp-ab) .lib-in-scroll>.cur-bar{position:sticky;bottom:0;z-index:2;margin:0;padding:8px 0;background:var(--surface);border-top:1px solid var(--line)}
}`;
  document.head.appendChild(s);

  /* los juegos arman su ventana la primera vez que se abren */
  poner();
  let pend = false;
  new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; poner(); }); }).observe($id("app") || document.body, {childList: true});
  window.lpPalabrasJuegos = {conPista, deContenidos};
})();
