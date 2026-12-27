/* Lapacho: ordenar arrastrando con el dedo (desde la versión 152 aligerada).
   Usa SortableJS (lib/sortable-…, licencia MIT), que se carga solo cuando hace falta y anda sin conexión.
   - «Preguntas y pruebas › Armar la prueba» suma «Orden de las preguntas»: las preguntas marcadas aparecen en el
     orden en que van a salir en la prueba, y se acomodan arrastrando desde la manija (⠿) o con las flechas.
     Ese orden es el que usan la prueba en Word y en PDF, la clave y la hoja de respuestas.
   - En «Acto de egresados › Orden», cada momento suma una manija para moverlo arrastrando, además de las flechas.
   Las flechas siguen estando para quien prefiere tocar o usa teclado o lector de pantalla. Los puntajes son los del banco. No guarda nada nuevo:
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
      <ol class="lp-arr-lista" id="lp-arr-lista">${qs.map((q, i) => `<li class="lp-arr-item" data-id="${esc(q.id)}"><span class="lp-arr-asa" aria-hidden="true" title="Arrastrar">⠿</span><span class="lp-arr-n">${i + 1}.</span><span class="lp-arr-txt">${esc(corto(typeof pregCorta === "function" ? pregCorta(q) : q.e, 110))}<small>${esc(tipo[q.tipo] || "")}</small></span>
        <span class="lp-arr-fl"><label class="lp-arr-pt"><input data-lppt="${esc(q.id)}" inputmode="decimal" autocomplete="off" value="${esc(q.pts || "")}" aria-label="Puntaje de la pregunta ${i + 1}"><span aria-hidden="true">pts</span></label><button type="button" class="btn btn-sm" data-lparr="sube" data-i="${i}" aria-label="Subir la pregunta ${i + 1}"${i === 0 ? " disabled" : ""}>↑</button><button type="button" class="btn btn-sm" data-lparr="baja" data-i="${i}" aria-label="Bajar la pregunta ${i + 1}"${i === qs.length - 1 ? " disabled" : ""}>↓</button></span></li>`).join("")}</ol>${pieHtml(qs)}`;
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
  /* ---------- puntajes (son los de cada pregunta en el banco) ---------- */
  const num = q => { const n = numAR(q.pts); return String(q.pts || "").trim() && isFinite(n) ? n : null; };
  const n2 = x => String(+x.toFixed(2)).replace(".", ",");
  const tope = () => { try { const c = (typeof prCur === "function" && prCur()) || cursoSel(); return c ? maxC(c) : 10; } catch (e) { return 10; } };
  function pieHtml(qs){
    const con = qs.filter(q => num(q) != null), sin = qs.length - con.length, t = con.reduce((a, q) => a + num(q), 0);
    const tx = !con.length ? "Sin puntaje, cada pregunta vale lo mismo." : sin ? `${sin === 1 ? "Falta el puntaje de una pregunta" : `Falta el puntaje de ${sin} preguntas`}. El resto suma ${n2(t)}.` : `Suma ${n2(t)} ${t === 1 ? "punto" : "puntos"}.`;
    return `<div class="lp-arr-pie"><p>${tx}</p>${sin || +t.toFixed(4) !== tope() ? `<button type="button" class="btn btn-sm" data-lppr="1">Repartir ${n2(tope())} puntos</button>` : ""}</div>`;
  }
  /* las de desarrollo y los problemas valen el doble; se reparte de a medio punto (o menos, si son muchas) y el total siempre da justo */
  function repartir(qs, total){
    const p = qs.map(q => q.tipo === "des" || q.tipo === "prob" ? 2 : 1), S = p.reduce((a, b) => a + b, 0);
    const paso = [0.5, 0.25, 0.1, 0.05].find(x => total / S >= x) || 0.05, u = Math.round(total / paso);
    const e = p.map(x => u * x / S), v = e.map(Math.floor); let r = u - v.reduce((a, b) => a + b, 0);
    e.map((x, i) => [x - v[i], p[i], i]).sort((a, b) => b[0] - a[0] || b[1] - a[1] || a[2] - b[2]).forEach(x => { if (r > 0){ v[x[2]]++; r--; } });
    return v.map(x => n2(x * paso));
  }
  function ponerPts(M){ const l = leerLista(PREG_KEY, []); l.forEach(q => { if (q.id in M) q.pts = M[q.id]; }); return guardarLista(PREG_KEY, l); }
  document.addEventListener("change", e => {
    const t = e.target; if (!t || !t.dataset || t.dataset.lppt == null) return;
    const v = t.value.trim(), n = numAR(v); if (v && !(/^\d+([.,]\d+)?$/.test(v) && isFinite(n))){ t.setAttribute("aria-invalid", "true"); toast("Escribí el puntaje con números, por ejemplo 1,5."); return; }
    ponerPts({[t.dataset.lppt]: v.replace(".", ",")});
    /* se espera a que el foco pase al campo siguiente, para no perderlo al dibujar de nuevo */
    setTimeout(() => { const a = document.activeElement, d = a && a.closest && a.closest("#lp-arr-prueba") ? (a.dataset.lppt != null ? `[data-lppt="${CSS.escape(a.dataset.lppt)}"]` : a.dataset.lppr ? "[data-lppr]" : a.dataset.lparr ? `[data-lparr="${a.dataset.lparr}"][data-i="${a.dataset.i}"]` : "") : ""; renderPreg(); const f = d && document.querySelector("#lp-arr-prueba " + d); if (f){ f.focus({preventScroll: true}); if (f.select) f.select(); } }, 0);
  });
  document.addEventListener("click", e => {
    if (!(e.target.closest && e.target.closest("[data-lppr]"))) return;
    const qs = preguntasElegidas(), antes = {}, M = {}, v = repartir(qs, tope()); qs.forEach((q, i) => { antes[q.id] = q.pts || ""; M[q.id] = v[i]; });
    if (!ponerPts(M)) return; renderPreg(); const f = document.querySelector("#lp-arr-prueba [data-lppt]"); if (f) f.focus({preventScroll: true});
    toast("Puntos repartidos. Cambiá los que quieras.", {label: "Deshacer", fn: () => { ponerPts(antes); renderPreg(); }});
  });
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
.lp-arr-txt{flex:1 1 14em;min-width:0;overflow-wrap:anywhere}.lp-arr-txt small{display:block;color:var(--muted);font-size:.82em}
.lp-arr-pt{display:flex;align-items:center;gap:8px;margin:0 8px 0 0;font-weight:400;font-size:13px;color:var(--muted)}
.lp-arr-pt input{width:3.6em;min-height:36px;padding:4px 6px;text-align:center}
.lp-arr-pie{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;margin-top:8px}.lp-arr-pie p{margin:0}
.lp-arr-fl{display:flex;align-items:center;gap:4px;flex:0 0 auto;margin-left:auto}
.lp-arr-asa{cursor:grab;touch-action:none;user-select:none;font-size:1.3rem;line-height:1;color:var(--muted);padding:8px 4px;flex:0 0 auto}
.lp-arr-fantasma{opacity:.45}.lp-arr-elegido{box-shadow:0 4px 14px rgba(0,0,0,.18)}
.lp-egr-cab .lp-arr-asa{margin-right:2px}`;
    document.head.appendChild(s);
  }
})();
