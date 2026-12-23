/* Lapacho: ordenar arrastrando con el dedo (desde la versión 152 aligerada).
   Usa SortableJS (lib/sortable-…, licencia MIT), que se carga solo cuando hace falta y anda sin conexión.
   - «Preguntas y pruebas › Armar la prueba» suma «Orden de las preguntas»: las preguntas marcadas aparecen en el
     orden en que van a salir en la prueba, y se acomodan arrastrando desde la manija (⠿) o con las flechas.
     Ese orden es el que usan la prueba en Word y en PDF, la clave y la hoja de respuestas.
   - En «Acto de egresados › Orden», cada momento suma una manija para moverlo arrastrando, además de las flechas.
   Las flechas siguen estando para quien prefiere tocar o usa teclado o lector de pantalla. No guarda nada nuevo:
   el orden de la prueba vive donde ya vivía, y el del acto se guarda como siempre en el acto.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function") return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const corto = (t, n) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; };
  const OPC = {animation: 150, handle: ".lp-arr-asa", ghostClass: "lp-arr-fantasma", chosenClass: "lp-arr-elegido", forceFallback: true, fallbackTolerance: 4, delayOnTouchOnly: true, delay: 80};

  /* ---------- el orden de la prueba ---------- */
  const okPrueba = () => typeof PRUEBA === "object" && Array.isArray(PRUEBA.sel) && typeof leerLista === "function" && typeof PREG_KEY === "string";
  let sortPrueba = null;
  function pintarPrueba(){
    if (!okPrueba()) return;
    const ref = $id("pr-tit"); if (!ref) return;
    const grid = ref.closest(".cfg-grid") || ref.closest(".f"); if (!grid) return;
    let box = $id("lp-arr-prueba");
    if (!box){
      box = document.createElement("div"); box.id = "lp-arr-prueba"; box.className = "lp-arr-prueba";
      grid.insertAdjacentElement("afterend", box);
    }
    const l = leerLista(PREG_KEY, []), qs = PRUEBA.sel.map(id => l.find(x => x.id === id)).filter(Boolean);
    if (qs.length < 2){ box.hidden = true; box.innerHTML = ""; return; }
    box.hidden = false;
    const tipo = {mc: "Opción múltiple", vf: "V o F", des: "Desarrollo", prob: "Problema"};
    box.innerHTML = `<p class="lp-arr-tit">Orden de las preguntas <small>(arrastrá desde ⠿ o usá las flechas)</small></p>
      <ol class="lp-arr-lista" id="lp-arr-lista">${qs.map((q, i) => `<li class="lp-arr-item" data-id="${esc(q.id)}"><span class="lp-arr-asa" aria-hidden="true" title="Arrastrar">⠿</span><span class="lp-arr-n">${i + 1}.</span><span class="lp-arr-txt">${esc(corto(typeof pregCorta === "function" ? pregCorta(q) : q.e, 110))}<small>${esc(tipo[q.tipo] || "")}${q.pts ? ` · ${esc(q.pts)} pts` : ""}</small></span>
        <span class="lp-arr-fl"><button type="button" class="btn btn-sm" data-lparr="sube" data-i="${i}" aria-label="Subir la pregunta ${i + 1}"${i === 0 ? " disabled" : ""}>↑</button><button type="button" class="btn btn-sm" data-lparr="baja" data-i="${i}" aria-label="Bajar la pregunta ${i + 1}"${i === qs.length - 1 ? " disabled" : ""}>↓</button></span></li>`).join("")}</ol>`;
    const ol = $id("lp-arr-lista");
    window.lpLib("sortable").then(() => {
      if (!ol.isConnected) return;
      try { if (sortPrueba) sortPrueba.destroy(); } catch (e) {}
      sortPrueba = window.Sortable.create(ol, Object.assign({}, OPC, {onEnd: () => {
        const ids = [...ol.querySelectorAll(".lp-arr-item")].map(li => li.dataset.id);
        ordenarSel(ids);
      }}));
    }).catch(() => {});
  }
  function ordenarSel(ids){
    /* se reordenan solo las marcadas que se ven; cualquier otra queda al final, como estaba */
    const resto = PRUEBA.sel.filter(id => !ids.includes(id));
    PRUEBA.sel.splice(0, PRUEBA.sel.length, ...ids, ...resto);
    try { if (typeof pregNumeros === "function") pregNumeros(); } catch (e) {}
    pintarPrueba();
  }
  function moverPrueba(i, k){
    const l = leerLista(PREG_KEY, []), ids = PRUEBA.sel.filter(id => l.some(x => x.id === id)), j = i + k;
    if (j < 0 || j >= ids.length) return;
    const [x] = ids.splice(i, 1); ids.splice(j, 0, x);
    ordenarSel(ids);
    const b = document.querySelector(`#lp-arr-lista [data-lparr="${k < 0 ? "sube" : "baja"}"][data-i="${j}"]`);
    if (b && !b.disabled) b.focus(); else { const o = document.querySelector(`#lp-arr-lista [data-i="${j}"]:not([disabled])`); if (o) o.focus(); }
  }
  try { if (typeof renderPreg === "function"){ const o = renderPreg; renderPreg = function(){ const r = o.apply(this, arguments); try { pintarPrueba(); } catch (e) {} return r; }; } } catch (e) {}
  document.addEventListener("change", e => { if (e.target && e.target.matches && e.target.matches("[data-psel]")) setTimeout(pintarPrueba, 0); });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lparr]"); if (!b) return;
    if (b.dataset.lparr === "sube") moverPrueba(+b.dataset.i, -1);
    else if (b.dataset.lparr === "baja") moverPrueba(+b.dataset.i, 1);
  });
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#btn-preg")) setTimeout(pintarPrueba, 80); }, true);

  /* ---------- el orden del acto de egresados ---------- */
  let sortActo = null;
  function acto(){
    const P = $id("lp-egr-panel"); if (!P || typeof window.lpEgrMover !== "function") return;
    const moms = P.querySelectorAll(".lp-egr-mom");
    if (!moms.length) return;
    moms.forEach(m => { const cab = m.querySelector(".lp-egr-cab"); if (cab && !cab.querySelector(".lp-arr-asa")) cab.insertAdjacentHTML("afterbegin", `<span class="lp-arr-asa" aria-hidden="true" title="Arrastrar">⠿</span>`); });
    if (sortActo && sortActo.el === moms[0].parentElement) return;
    window.lpLib("sortable").then(() => {
      const cont = moms[0].parentElement; if (!cont || !cont.isConnected) return;
      try { if (sortActo) sortActo.destroy(); } catch (e) {}
      sortActo = window.Sortable.create(cont, Object.assign({}, OPC, {draggable: ".lp-egr-mom", onEnd: ev => {
        if (ev.oldDraggableIndex == null || ev.newDraggableIndex == null || ev.oldDraggableIndex === ev.newDraggableIndex) return;
        window.lpEgrMover(ev.oldDraggableIndex, ev.newDraggableIndex);
      }}));
    }).catch(() => {});
  }
  let pend = false;
  new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; acto(); }); }).observe(document.body, {childList: true, subtree: true});

  if (!$id("lp-arr-css")){
    const s = document.createElement("style"); s.id = "lp-arr-css";
    s.textContent = `.lp-arr-prueba{margin:10px 0}.lp-arr-prueba[hidden]{display:none}
.lp-arr-tit{font-weight:700;margin:4px 0}.lp-arr-tit small{font-weight:400;color:var(--muted)}
.lp-arr-lista{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px}
.lp-arr-item{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:6px 8px}
.lp-arr-n{font-weight:700;min-width:1.6em}
.lp-arr-txt{flex:1 1 8em;min-width:0;overflow-wrap:anywhere}.lp-arr-txt small{display:block;color:var(--muted);font-size:.82em}
.lp-arr-fl{display:flex;gap:4px;flex:0 0 auto;margin-left:auto}
.lp-arr-asa{cursor:grab;touch-action:none;user-select:none;font-size:1.3rem;line-height:1;color:var(--muted);padding:8px 4px;flex:0 0 auto}
.lp-arr-fantasma{opacity:.45}.lp-arr-elegido{box-shadow:0 4px 14px rgba(0,0,0,.18)}
.lp-egr-cab .lp-arr-asa{margin-right:2px}`;
    document.head.appendChild(s);
  }
})();
