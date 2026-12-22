/* Lapacho: carga de notas en SInIDE-SGE, de a una y con control del orden (desde la versión 151 aligerada).
   En «Mi curso › Para entregar», junto a «Copiar las notas en orden», suma «Cargar de a una». Abre una ventana que:
   - muestra un estudiante por vez, en grande, con su nota del período elegido y un botón para copiarla y pasar al
     siguiente, para cargar fila por fila sin perder la cuenta;
   - compara la lista de Lapacho con la lista copiada de SGE y marca dónde el orden no coincide, antes de cargar;
   - copia todas las notas con el separador decimal que pida el sistema (coma o punto).
   La nota es la misma que copia «Copiar las notas en orden»: si hubo recuperatorio, la más alta. La única preferencia que guarda es el separador
   (lp-sge-v1); los nombres que se pegan no se guardan.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. Si la app cambia y no
   encuentra lo que usa (cursoSel, alumnosActivos, notaEfectiva…), no muestra el botón. */
(function(){
  "use strict";
  const CLAVE = "lp-sge-v1";
  const listo = () => typeof cursoSel === "function" && typeof alumnosActivos === "function" && typeof notaEfectiva === "function" && typeof notaAnual === "function" && typeof condicion === "function" && typeof fmtN === "function" && typeof perCorto === "function" && typeof CUR === "object";
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const leer = () => { try { const p = JSON.parse(localStorage.getItem(CLAVE) || "null"); return {sep: p && p.sep === "punto" ? "punto" : "coma"}; } catch (e) { return {sep: "coma"}; } };
  const guardar = p => { try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch (e) {} };
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  let pref = leer(), pos = 0, comparacion = null, pegado = "";

  const css = document.createElement("style");
  css.textContent = `
#lp-sge .lp-sge-fila{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:10px 0}
#lp-sge .lp-sge-tarjeta{border:1px solid var(--line);border-radius:var(--radius-m,12px);background:var(--surface);padding:16px;margin:12px 0;text-align:center}
#lp-sge .lp-sge-n{font-size:14px;color:var(--muted);margin:0}
#lp-sge .lp-sge-nombre{font-size:20px;font-weight:600;margin:6px 0 2px;overflow-wrap:anywhere}
#lp-sge .lp-sge-nota{font-size:44px;font-weight:700;line-height:1.1;margin:8px 0;font-variant-numeric:tabular-nums}
#lp-sge .lp-sge-nota.vacia{font-size:18px;font-weight:400;color:var(--muted)}
#lp-sge .lp-sge-botones{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
#lp-sge .lp-sge-botones .btn{min-height:44px}
#lp-sge textarea{width:100%;min-height:110px;font:inherit;font-size:15px}
#lp-sge table{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}
#lp-sge th,#lp-sge td{border-bottom:1px solid var(--line);padding:6px 4px;text-align:left;vertical-align:top}
#lp-sge tr.mal td{background:color-mix(in srgb,#c0392b 12%,transparent)}
#lp-sge .lp-sge-ok{color:var(--accent);font-weight:600}
#lp-sge .lp-sge-mal{color:#b03a2e;font-weight:600}
#lp-sge fieldset{border:0;padding:0;margin:0}
#lp-sge fieldset label{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-right:20px;white-space:nowrap;width:auto}
#lp-sge fieldset input{width:20px;height:20px;flex:none;margin:0;accent-color:var(--accent)}`;
  document.head.appendChild(css);

  /* ---------- datos ---------- */
  function curso(){ try { return cursoSel(); } catch (e) { return null; } }
  function periodo(c){ return CUR.entP == null ? null : CUR.entP; }
  function nombrePeriodo(c){ const p = periodo(c); try { return p === "anual" ? "nota anual" : p == null ? "" : perCorto(c, p); } catch (e) { return ""; } }
  function nota(c, a){
    const p = periodo(c);
    let v = null;
    try { v = p === "anual" ? (condicion(c, a.id).def ?? notaAnual(c, a.id).anual) : notaEfectiva(c, a.id, p); } catch (e) { v = null; }
    if (v == null) return "";
    const t = fmtN(v);
    return pref.sep === "punto" ? t.replace(",", ".") : t.replace(".", ",");
  }
  function filas(){ const c = curso(); if (!c) return []; return alumnosActivos(c).map(a => ({n: a.n || "", nota: nota(c, a)})); }

  /* ---------- comparación de nombres ---------- */
  const normal = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-zñ\s]/g, " ").replace(/\s+/g, " ").trim();
  const palabras = t => normal(t).split(" ").filter(w => w.length > 1);
  function coinciden(a, b){
    const A = palabras(a), B = palabras(b);
    if (!A.length || !B.length) return false;
    if (A.join(" ") === B.join(" ")) return true;
    const enB = A.filter(w => B.includes(w)).length;
    /* mismo apellido (primera palabra de alguno) y al menos dos palabras en común, o todas las de la más corta */
    return (enB >= 2 || enB === Math.min(A.length, B.length)) && (B.includes(A[0]) || A.includes(B[0]));
  }
  /* cuánto se parecen, para no confundir hermanos: palabras en común sobre las de los dos */
  const parecido = (a, b) => { const A = palabras(a), B = palabras(b); return 2 * A.filter(w => B.includes(w)).length / Math.max(1, A.length + B.length); };
  const encabezado = l => /^(n|nro|no|orden)? ?(apellidos?|nombres?|estudiantes?|alumnos?)( (y|e|de|del|completo|nombres?|apellidos?|estudiantes?|alumnos?|documento|dni|condicion|estado))*$/.test(normal(l));
  function comparar(texto){
    const sge = String(texto || "").split(/\r?\n/).map(l => l.replace(/\t/g, " ").trim()).filter(l => palabras(l).length && !encabezado(l));
    const L = filas(), n = Math.max(L.length, sge.length), res = [];
    for (let i = 0; i < n; i++){
      const a = L[i] ? L[i].n : "", b = sge[i] || "";
      res.push({i, a, b, ok: !!a && !!b && coinciden(a, b) && !L.some((x, j) => j !== i && parecido(x.n, b) > parecido(a, b))});
    }
    return {res, mal: res.filter(r => !r.ok).length, nL: L.length, nS: sge.length};
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = document.getElementById("lp-sge");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-sge"; d.setAttribute("aria-labelledby", "lp-sge-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-sge-t">Cargar las notas en SInIDE-SGE</h2><button type="button" class="linkbtn" data-lp-sge="cerrar">Cerrar</button></div><div class="cp-panel" id="lp-sge-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("change", e => { const r = e.target.closest("[name=lp-sge-sep]"); if (r){ pref.sep = r.value === "punto" ? "punto" : "coma"; guardar(pref); pintar(); } });
    d.addEventListener("input", e => { if (e.target.id === "lp-sge-lista") pegado = e.target.value; });
    d.addEventListener("keydown", e => {
      if (e.target.closest("textarea, input")) return;
      if (e.key === "ArrowRight"){ mover(1); e.preventDefault(); }
      else if (e.key === "ArrowLeft"){ mover(-1); e.preventDefault(); }
    });
    d.addEventListener("close", () => { const app = document.getElementById("app"), t = document.getElementById("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function mover(k){ const L = filas(); if (!L.length) return; pos = Math.max(0, Math.min(L.length - 1, pos + k)); pintar(); const b = document.querySelector("#lp-sge [data-lp-sge=copiar]"); if (b) b.focus(); }

  function pintar(){
    const P = document.getElementById("lp-sge-panel"); if (!P) return;
    const c = curso(), L = filas();
    if (!c || !L.length){ P.innerHTML = `<p class="hint">Este curso todavía no tiene estudiantes en la lista.</p>`; return; }
    if (pos >= L.length) pos = L.length - 1;
    const f = L[pos], conNota = L.filter(x => x.nota !== "").length;
    const tabla = comparacion ? `<p class="${comparacion.mal ? "lp-sge-mal" : "lp-sge-ok"}" role="status">${comparacion.mal ? `Hay ${comparacion.mal} ${comparacion.mal === 1 ? "fila que no coincide" : "filas que no coinciden"}. Ordená la lista de Lapacho como la de SGE (o al revés) antes de cargar.` : "El orden coincide en todas las filas."}${comparacion.nL !== comparacion.nS ? ` Lapacho tiene ${comparacion.nL} estudiantes y la lista pegada, ${comparacion.nS}.` : ""}</p>
      <div class="seg-wrap"><table><thead><tr><th>N.º</th><th>Lapacho</th><th>SGE</th><th><span class="sr-only">¿Coincide?</span></th></tr></thead><tbody>${comparacion.res.map(r => `<tr class="${r.ok ? "" : "mal"}"><td>${r.i + 1}</td><td>${esc(r.a) || "—"}</td><td>${esc(r.b) || "—"}</td><td>${r.ok ? "Coincide" : "Revisar"}</td></tr>`).join("")}</tbody></table></div>` : "";
    P.innerHTML = `<p class="hint">${esc(c.curso || "")}${nombrePeriodo(c) ? ` · ${esc(nombrePeriodo(c))}` : ""} · ${conNota} de ${L.length} con nota. Para otro período, cerrá esta ventana y elegilo en «Para entregar».</p>
      <fieldset><legend class="hint">El sistema escribe los decimales con</legend><label><input type="radio" name="lp-sge-sep" value="coma"${pref.sep === "coma" ? " checked" : ""}> coma (7,5)</label><label><input type="radio" name="lp-sge-sep" value="punto"${pref.sep === "punto" ? " checked" : ""}> punto (7.5)</label></fieldset>
      <section class="lp-sge-tarjeta" aria-live="polite"><p class="lp-sge-n">Fila ${pos + 1} de ${L.length}</p><p class="lp-sge-nombre">${esc(f.n)}</p><p class="lp-sge-nota${f.nota === "" ? " vacia" : ""}">${f.nota === "" ? "Sin nota en este período" : esc(f.nota)}</p>
        <div class="lp-sge-botones"><button type="button" class="btn btn-sm" data-lp-sge="ant"${pos === 0 ? " disabled" : ""}>Anterior</button><button type="button" class="btn btn-sm btn-primary" data-lp-sge="copiar">${pos < L.length - 1 ? "Copiar y pasar a la siguiente" : "Copiar la nota"}</button><button type="button" class="btn btn-sm" data-lp-sge="sig"${pos >= L.length - 1 ? " disabled" : ""}>Siguiente</button></div></section>
      <h3>Antes de cargar: revisá el orden</h3>
      <p class="hint">En SGE, seleccioná la lista de estudiantes del curso, copiala y pegala acá. Lapacho la compara fila por fila con su lista. Lo que pegues no se guarda.</p>
      <textarea id="lp-sge-lista" aria-label="Lista de estudiantes copiada de SGE" placeholder="Un estudiante por línea, como aparece en SGE">${esc(pegado)}</textarea>
      <div class="lp-sge-fila"><button type="button" class="btn btn-sm" data-lp-sge="comparar">Comparar con Lapacho</button>${comparacion ? `<button type="button" class="linkbtn" data-lp-sge="borrar">Borrar la comparación</button>` : ""}</div>
      ${tabla}
      <h3>Todas juntas</h3>
      <div class="lp-sge-fila"><button type="button" class="btn btn-sm" data-lp-sge="todas">Copiar todas, una por línea</button></div>`;
  }

  async function copiar(t){
    try { await navigator.clipboard.writeText(t); return true; }
    catch (e) { try { if (typeof copyTextFallback === "function"){ copyTextFallback(t); return true; } } catch (e2) {} return false; }
  }

  async function clic(e){
    const b = e.target.closest("[data-lp-sge]"); if (!b) return;
    const L = filas();
    switch (b.dataset.lpSge){
      case "cerrar": try { cerrarDialogo("lp-sge"); } catch (err) { b.closest("dialog").close(); } return;
      case "ant": mover(-1); return;
      case "sig": mover(1); return;
      case "copiar": {
        const f = L[pos]; if (!f) return;
        if (await copiar(f.nota)) aviso(f.nota === "" ? `Fila ${pos + 1}: sin nota, se copió vacío.` : `Copiada la nota de la fila ${pos + 1}: ${f.nota}.`);
        if (pos < L.length - 1) mover(1);
        return;
      }
      case "todas": if (await copiar(L.map(f => f.nota).join("\n"))) aviso(`Copiadas ${L.length} notas, una por línea, con ${pref.sep}.`); return;
      case "comparar": {
        const t = (document.getElementById("lp-sge-lista") || {}).value || "";
        if (!t.trim()){ aviso("Pegá primero la lista copiada de SGE."); return; }
        pegado = t; comparacion = comparar(t); pintar(); return;
      }
      case "borrar": comparacion = null; pegado = ""; pintar(); return;
    }
  }

  function abrir(){
    const d = dialogo(); pos = 0; comparacion = null; pegado = ""; pintar();
    try { abrirDialogo("lp-sge"); } catch (e) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }

  /* ---------- botón en «Para entregar» ---------- */
  function sumarBoton(){
    if (!listo()) return;
    document.querySelectorAll('[data-act="prec-copiar"]').forEach(b => {
      if (b.parentNode.querySelector("[data-lp-sge-abrir]")) return;
      const n = document.createElement("button");
      n.type = "button"; n.className = "btn btn-sm"; n.dataset.lpSgeAbrir = "1"; n.textContent = "Cargar de a una";
      n.addEventListener("click", abrir);
      b.insertAdjacentElement("afterend", n);
      const hint = b.parentNode.nextElementSibling;
      if (hint && hint.classList.contains("hint") && !hint.dataset.lpSge){ hint.dataset.lpSge = "1"; hint.insertAdjacentHTML("beforeend", " «Cargar de a una» muestra cada estudiante con su nota y antes te deja comparar el orden con la lista de SGE."); }
    });
  }
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sumarBoton(); }); }).observe(document.documentElement, {childList: true, subtree: true});
  sumarBoton();
})();
