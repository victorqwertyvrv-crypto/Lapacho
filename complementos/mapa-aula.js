/* Lapacho: mapa del aula en Asistencia (desde la versión 152 aligerada).
   Suma a la pestaña Asistencia de cada curso una vista «Mapa del aula»: los bancos dibujados como en el
   aula, con el pizarrón arriba. Se toma lista tocando cada banco (sin marcar → P → A → T → R → sin marcar),
   con la misma asistencia de siempre: el mapa no guarda otra cosa que el lugar de cada estudiante.
   «Acomodar bancos» deja elegir filas y columnas, ubicar por orden de lista o al azar y cambiar de lugar
   tocando dos bancos. «Mapa en PDF» arma una hoja A4 para dejarle al suplente o pegar en el libro de temas.
   Los datos quedan en el curso, en el celular, como la lista: c.mapa = {ver, fi, co, pos:{id: banco}}.
   No usa internet ni manda nada a ningún lado.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof htmlAsis === "function" && typeof marcarAsis === "function" && typeof cursoSel === "function" &&
    typeof alumnosActivos === "function" && typeof cguardar === "function" && typeof reCur === "function";
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = t => { try { toast(t); } catch (e) {} };
  const CICLO = ["P", "A", "T", "R"];
  const NOMBRE = {P: "presente", A: "ausente", T: "tarde", R: "retiro"};
  const MAX = 10;
  const lim = (n, d) => { n = parseInt(n, 10); return isNaN(n) ? d : Math.min(MAX, Math.max(1, n)); };
  const fechaAsis = () => { try { return (CUR && CUR.asisF) || hoyIso(); } catch (e) { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; } };
  /* «Pérez, Ana Laura» se ve como «Pérez» y «Ana» en dos renglones; el nombre completo queda en la etiqueta. */
  const partes = n => {
    const t = String(n || "").trim(), i = t.indexOf(",");
    if (i > 0) return [t.slice(0, i).trim(), t.slice(i + 1).trim().split(/\s+/)[0] || ""];
    const w = t.split(/\s+/); return w.length > 1 ? [w[0], w.slice(1).join(" ")] : [t, ""];
  };
  const nombreBanco = n => partes(n).filter(Boolean).map(x => `<span class="lpm-l">${esc(x)}</span>`).join("");
  const fechaTexto = f => { const p = String(f || "").split("-"); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : String(f || ""); };

  /* ---------- datos ---------- */
  /* Ubica a quien no tenga banco en el primer lugar libre, en orden de lista. No guarda: guarda quien cambia algo. */
  function ordenar(als, fi, co, pos){
    const n = fi * co, ids = new Set(als.map(a => a.id)), usados = new Set(), out = {};
    Object.keys(pos || {}).forEach(id => {
      const i = pos[id];
      if (ids.has(id) && Number.isInteger(i) && i >= 0 && i < n && !usados.has(i)){ out[id] = i; usados.add(i); }
    });
    let libre = 0;
    als.forEach(a => {
      if (a.id in out) return;
      while (libre < n && usados.has(libre)) libre++;
      if (libre < n){ out[a.id] = libre; usados.add(libre); }
    });
    return out;
  }
  function mapa(c){
    const m = c.mapa && typeof c.mapa === "object" ? c.mapa : {};
    const fi = lim(m.fi, 5), co = lim(m.co, 6);
    return {ver: !!m.ver, fi, co, pos: ordenar(alumnosActivos(c), fi, co, m.pos)};
  }
  function guardarMapa(c, m){
    c.mapa = {ver: !!m.ver, fi: m.fi, co: m.co, pos: Object.assign({}, m.pos)};
    cguardar();
  }

  /* ---------- vista en Asistencia ---------- */
  function celda(c, a, num, est){
    const k = NOMBRE[est] ? est : "";
    const lbl = `${num}. ${a.n}: ${k ? NOMBRE[k] : "sin marcar"}`;
    return `<button type="button" class="lpm-b lpm-k${k || "0"}" data-lpm="marcar" data-aid="${esc(a.id)}" aria-label="${esc(lbl)}" title="${esc(lbl)}"><span class="lpm-num">${num}</span><span class="lpm-n">${nombreBanco(a.n)}</span><span class="lpm-e" aria-hidden="true">${k || "·"}</span></button>`;
  }
  function htmlMapa(c){
    const M = mapa(c), als = alumnosActivos(c), f = fechaAsis(), marc = (c.asis || {})[f] || {};
    const num = new Map(als.map((a, i) => [a.id, i + 1]));
    const porBanco = new Array(M.fi * M.co).fill(null);
    Object.keys(M.pos).forEach(id => { porBanco[M.pos[id]] = als.find(a => a.id === id); });
    const sin = als.filter(a => !(a.id in M.pos));
    const bancos = porBanco.map(a => a ? celda(c, a, num.get(a.id), marc[a.id]) : `<span class="lpm-b lpm-vacio" aria-hidden="true"></span>`).join("");
    return `<div class="lpm" id="lpm-vista">
      <p class="hint lpm-ayuda">Tocá cada banco para pasar al estado siguiente: P, A, T, R y otra vez sin marcar.</p>
      <div class="lpm-scroll"><div class="lpm-aula"><div class="lpm-piz">Pizarrón</div>
      <div class="lpm-grid" style="--lpm-co:${M.co}" role="group" aria-label="Bancos del aula">${bancos}</div></div></div>
      ${sin.length ? `<p class="lpm-sinh">Sin banco (${sin.length}): sumá filas o columnas en «Acomodar bancos».</p><div class="lpm-sin" role="group" aria-label="Estudiantes sin banco">${sin.map(a => celda(c, a, num.get(a.id), marc[a.id])).join("")}</div>` : ""}
      <div class="cur-bar lpm-acc"><button type="button" class="btn btn-sm" data-lpm="acomodar">Acomodar bancos</button><button type="button" class="btn btn-sm" data-lpm="pdf">Mapa en PDF</button></div>
    </div>`;
  }
  const htmlAsisLista = htmlAsis;
  htmlAsis = function(c){
    const h = htmlAsisLista(c);
    try {
      if (!c || !alumnosActivos(c).length || h.indexOf('<ul class="lista-asis">') < 0) return h;
      const ver = !!(c.mapa && c.mapa.ver);
      const sw = `<div class="lpm-sw" role="group" aria-label="Cómo ver la asistencia"><button type="button" data-lpm="ver-lista" aria-pressed="${!ver}">Lista</button><button type="button" data-lpm="ver-mapa" aria-pressed="${ver}">Mapa del aula</button></div>`;
      if (!ver) return sw + h;
      const h2 = h.replace("Tocá P, A, T o R, o tocá el nombre para pasar al estado siguiente.", "Tocá cada banco para tomar lista.");
      const conMapa = h2.replace(/<ul class="lista-asis">[\s\S]*?<\/ul>\s*<p class="hint">[\s\S]*?<\/p>/, () => htmlMapa(c));
      return sw + (conMapa === h2 ? h2.replace(/<ul class="lista-asis">[\s\S]*?<\/ul>/, () => htmlMapa(c)) : conMapa);
    } catch (e) { return h; }
  };

  function repintar(c, aid){
    const P = $id("cur-panel"); if (!P) return;
    const als = alumnosActivos(c), a = als.find(x => x.id === aid); if (!a) return;
    const k = ((c.asis || {})[fechaAsis()] || {})[aid] || "";
    const n = als.indexOf(a) + 1;
    P.querySelectorAll(`.lpm [data-lpm="marcar"][data-aid="${CSS.escape(aid)}"]`).forEach(b => {
      const tmp = document.createElement("div"); tmp.innerHTML = celda(c, a, n, k);
      const nb = tmp.firstElementChild; b.replaceWith(nb);
      if (document.activeElement === document.body || !document.activeElement) nb.focus({preventScroll: true});
    });
  }
  function marcar(aid){
    const c = cursoSel(), P = $id("cur-panel"); if (!c || !P) return;
    const f = fechaAsis(), act = ((c.asis || {})[f] || {})[aid] || "";
    const i = CICLO.indexOf(act), sig = i < 0 ? "P" : CICLO[i + 1] || "";
    /* marcarAsis alterna: marcar la misma letra la borra. */
    marcarAsis(c, f, aid, sig || act, P);
    const foco = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.aid === aid;
    repintar(c, aid);
    if (foco){ const nb = P.querySelector(`.lpm [data-lpm="marcar"][data-aid="${CSS.escape(aid)}"]`); if (nb) nb.focus({preventScroll: true}); }
  }

  /* ---------- acomodar bancos ---------- */
  let borrador = null, elegido = -1;
  function dialogo(){
    let d = $id("lp-mapa");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-mapa"; d.setAttribute("aria-labelledby", "lp-mapa-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-mapa-t">Acomodar bancos</h2><button type="button" class="linkbtn" data-lpm="cancelar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <div class="cur-bar lpm-tam"><div class="f fx"><label for="lpm-fi">Filas</label><input type="number" id="lpm-fi" min="1" max="${MAX}" inputmode="numeric"></div><div class="f fx"><label for="lpm-co">Columnas</label><input type="number" id="lpm-co" min="1" max="${MAX}" inputmode="numeric"></div></div>
        <p class="hint" id="lpm-cuenta" role="status"></p>
        <div class="cur-bar"><button type="button" class="btn btn-sm" data-lpm="orden">Por orden de lista</button><button type="button" class="btn btn-sm" data-lpm="azar">Al azar</button></div>
        <p class="hint" id="lpm-instr">Tocá un banco y después otro para cambiarlos de lugar. También sirve para pasar a alguien a un banco vacío.</p>
        <div class="lpm-scroll"><div class="lpm-aula"><div class="lpm-piz">Pizarrón</div><div class="lpm-grid lpm-ed" id="lpm-ed" role="group" aria-label="Bancos para acomodar"></div></div></div>
        <div class="cur-bar lpm-fin"><button type="button" class="btn btn-primary" data-lpm="guardar">Guardar</button><button type="button" class="btn" data-lpm="cancelar">Cancelar</button></div>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    /* Se aplica mientras se escribe, así el primer toque en un banco no se pierde al salir del campo. */
    const tam = normalizar => {
      if (!borrador) return;
      const fi = lim($id("lpm-fi").value, borrador.fi), co = lim($id("lpm-co").value, borrador.co);
      if (normalizar){ $id("lpm-fi").value = fi; $id("lpm-co").value = co; }
      if (fi === borrador.fi && co === borrador.co) return;
      borrador.fi = fi; borrador.co = co;
      const c = cursoSel(); if (c) borrador.pos = ordenar(alumnosActivos(c), fi, co, borrador.pos);
      elegido = -1; pintarEditor();
    };
    d.addEventListener("input", e => { if (e.target.matches("#lpm-fi, #lpm-co")) tam(false); });
    d.addEventListener("change", e => { if (e.target.matches("#lpm-fi, #lpm-co")) tam(true); });
    return d;
  }
  function pintarEditor(){
    const c = cursoSel(), g = $id("lpm-ed"); if (!c || !g || !borrador) return;
    const als = alumnosActivos(c), n = borrador.fi * borrador.co, porBanco = new Array(n).fill(null);
    Object.keys(borrador.pos).forEach(id => { porBanco[borrador.pos[id]] = als.find(a => a.id === id); });
    g.style.setProperty("--lpm-co", borrador.co);
    g.innerHTML = porBanco.map((a, i) => {
      const fila = Math.floor(i / borrador.co) + 1, col = i % borrador.co + 1;
      const lbl = a ? `${a.n}, fila ${fila}, columna ${col}` : `Banco vacío, fila ${fila}, columna ${col}`;
      return `<button type="button" class="lpm-b${a ? "" : " lpm-libre"}${i === elegido ? " lpm-sel" : ""}" data-lpm="banco" data-i="${i}" aria-pressed="${i === elegido}" aria-label="${esc(lbl)}">${a ? `<span class="lpm-num">${als.indexOf(a) + 1}</span><span class="lpm-n">${nombreBanco(a.n)}</span>` : `<span class="lpm-n">libre</span>`}</button>`;
    }).join("");
    const ubic = Object.keys(borrador.pos).length, falta = als.length - ubic;
    $id("lpm-cuenta").textContent = falta > 0
      ? `Hay ${als.length} estudiantes y ${n} bancos: ${falta === 1 ? "1 queda" : falta + " quedan"} sin banco. Sumá filas o columnas.`
      : `${als.length} estudiantes en ${n} bancos.`;
    $id("lpm-cuenta").classList.toggle("lpm-alerta", falta > 0);
    $id("lpm-instr").textContent = elegido >= 0 ? "Ahora tocá el banco al que lo querés pasar. Tocá el mismo para soltarlo." : "Tocá un banco y después otro para cambiarlos de lugar. También sirve para pasar a alguien a un banco vacío.";
  }
  function abrirAcomodar(){
    const c = cursoSel(); if (!c) return;
    const M = mapa(c);
    borrador = {fi: M.fi, co: M.co, pos: Object.assign({}, M.pos)}; elegido = -1;
    dialogo();
    $id("lpm-fi").value = borrador.fi; $id("lpm-co").value = borrador.co;
    pintarEditor();
    try { abrirDialogo("lp-mapa"); } catch (e) { const d = $id("lp-mapa"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  function tocarBanco(i){
    if (!borrador) return;
    if (elegido < 0){
      const ocupado = Object.keys(borrador.pos).some(id => borrador.pos[id] === i);
      if (!ocupado){ aviso("Ese banco está libre. Tocá primero a un estudiante."); return; }
      elegido = i; pintarEditor(); return;
    }
    if (elegido === i){ elegido = -1; pintarEditor(); return; }
    const a = Object.keys(borrador.pos).find(id => borrador.pos[id] === elegido);
    const b = Object.keys(borrador.pos).find(id => borrador.pos[id] === i);
    if (a) borrador.pos[a] = i;
    if (b) borrador.pos[b] = elegido;
    elegido = -1; pintarEditor();
    const nb = document.querySelector(`#lpm-ed [data-i="${i}"]`); if (nb) nb.focus({preventScroll: true});
  }
  function acomodarTodos(azar){
    const c = cursoSel(); if (!c || !borrador) return;
    const als = alumnosActivos(c).slice();
    if (azar) for (let i = als.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [als[i], als[j]] = [als[j], als[i]]; }
    const n = borrador.fi * borrador.co, pos = {};
    als.slice(0, n).forEach((a, i) => { pos[a.id] = i; });
    borrador.pos = pos; elegido = -1; pintarEditor();
  }
  function guardarAcomodo(){
    const c = cursoSel(); if (!c || !borrador) return;
    guardarMapa(c, {ver: true, fi: borrador.fi, co: borrador.co, pos: borrador.pos});
    borrador = null; elegido = -1;
    try { cerrarDialogo("lp-mapa"); } catch (e) { const d = $id("lp-mapa"); if (d && d.close) d.close(); }
    reCur();
    aviso("Bancos guardados.");
  }

  /* ---------- PDF ---------- */
  async function pdf(){
    const c = cursoSel(); if (!c) return;
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const M = mapa(c), als = alumnosActivos(c), num = new Map(als.map((a, i) => [a.id, i + 1]));
    const doc = new J({unit: "pt", format: "a4", orientation: "landscape"});
    const W = 841.89, H = 595.28, MG = 36, tinta = [28, 29, 27], suave = [90, 96, 92], verde = [31, 107, 82], linea = [180, 188, 184];
    let nombreC = c.curso || "Curso";
    try { nombreC = nombreCurso(c); } catch (e) {}
    doc.setFont("helvetica", "bold"); doc.setTextColor(...tinta); doc.setFontSize(18);
    doc.text(doc.splitTextToSize(`Mapa del aula · ${nombreC}`, W - 2 * MG)[0], MG, MG + 6);
    doc.setFont("helvetica", "normal"); doc.setTextColor(...suave); doc.setFontSize(11);
    let hoy = ""; try { hoy = hoyIso(); } catch (e) { const d = new Date(); hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
    doc.text(`Armado el ${fechaTexto(hoy)}. El número es el orden en la lista.`, MG, MG + 24);
    const pizY = MG + 38;
    doc.setFillColor(...verde); doc.roundedRect(W / 2 - 150, pizY, 300, 24, 4, 4, "F");
    doc.setFont("helvetica", "bold"); doc.setTextColor(255, 255, 255); doc.setFontSize(12);
    doc.text("PIZARRÓN", W / 2, pizY + 16, {align: "center"});
    const sin = als.filter(a => !(a.id in M.pos));
    const gap = 8, top = pizY + 40, abajo = H - MG - (sin.length ? 34 : 0);
    const cw = (W - 2 * MG - gap * (M.co - 1)) / M.co, ch = Math.min(70, (abajo - top - gap * (M.fi - 1)) / M.fi);
    const gx = MG + (W - 2 * MG - (cw * M.co + gap * (M.co - 1))) / 2;
    const porBanco = new Array(M.fi * M.co).fill(null);
    Object.keys(M.pos).forEach(id => { porBanco[M.pos[id]] = als.find(a => a.id === id); });
    const fs = Math.max(7, Math.min(12, cw / 7));
    porBanco.forEach((a, i) => {
      const x = gx + (i % M.co) * (cw + gap), y = top + Math.floor(i / M.co) * (ch + gap);
      doc.setDrawColor(...linea); doc.setLineWidth(a ? 1 : .5);
      if (a) doc.setLineDashPattern([], 0); else doc.setLineDashPattern([3, 3], 0);
      doc.roundedRect(x, y, cw, ch, 4, 4, "S");
      doc.setLineDashPattern([], 0);
      if (!a) return;
      doc.setFont("helvetica", "normal"); doc.setTextColor(...suave); doc.setFontSize(Math.max(6, fs - 3));
      doc.text(String(num.get(a.id)), x + 4, y + fs - 1);
      doc.setFont("helvetica", "bold"); doc.setTextColor(...tinta); doc.setFontSize(fs);
      const lineas = doc.splitTextToSize(a.n, cw - 8).slice(0, Math.max(1, Math.floor((ch - 10) / (fs * 1.15))));
      const alto = lineas.length * fs * 1.15;
      doc.text(lineas, x + cw / 2, y + ch / 2 - alto / 2 + fs * .85, {align: "center"});
    });
    if (sin.length){
      doc.setFont("helvetica", "normal"); doc.setTextColor(...tinta); doc.setFontSize(10);
      doc.text(doc.splitTextToSize(`Sin banco: ${sin.map(a => a.n).join(", ")}`, W - 2 * MG).slice(0, 2), MG, H - MG - 18);
    }
    const blob = doc.output("blob");
    let base = "curso";
    try { base = slug(c.curso || "curso"); } catch (e) {}
    const nombre = `mapa-aula-${base}.pdf`;
    try { await guardarArchivo(nombre, blob, "Mapa del aula descargado."); }
    catch (e) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpm]"); if (!b) return;
    const c = cursoSel();
    switch (b.dataset.lpm){
      case "ver-lista": case "ver-mapa": {
        if (!c) return;
        const ver = b.dataset.lpm === "ver-mapa";
        if (!!(c.mapa && c.mapa.ver) === ver) return;
        const M = mapa(c); M.ver = ver; guardarMapa(c, M); reCur();
        const nb = document.querySelector(`.lpm-sw [data-lpm="${b.dataset.lpm}"]`); if (nb) nb.focus({preventScroll: true});
        return;
      }
      case "marcar": if (b.dataset.aid) marcar(b.dataset.aid); return;
      case "acomodar": abrirAcomodar(); return;
      case "pdf": pdf(); return;
      case "banco": tocarBanco(+b.dataset.i); return;
      case "orden": acomodarTodos(false); return;
      case "azar": acomodarTodos(true); return;
      case "guardar": guardarAcomodo(); return;
      case "cancelar": borrador = null; elegido = -1; try { cerrarDialogo("lp-mapa"); } catch (err) { const d = $id("lp-mapa"); if (d && d.close) d.close(); } return;
    }
  });

  /* ---------- estilos ---------- */
  if (!$id("lp-mapa-css")){
    const st = document.createElement("style"); st.id = "lp-mapa-css";
    st.textContent = `
.lpm-sw{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden;margin:0 0 10px;background:var(--surface)}
.lpm-sw button{font:inherit;font-size:.9rem;font-weight:600;min-height:40px;padding:6px 16px;border:0;background:transparent;color:var(--ink);cursor:pointer}
.lpm-sw button+button{border-left:1px solid var(--line)}
.lpm-sw button[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}
.lpm-ayuda{margin:8px 0}
.lpm-scroll{overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch}
.lpm-aula{min-width:min-content;border:1px solid var(--line);border-radius:var(--radius,12px);background:var(--surface);padding:10px}
.lpm-piz{background:var(--accent);color:var(--on-accent);font-weight:700;font-size:.85rem;letter-spacing:.06em;text-transform:uppercase;text-align:center;border-radius:6px;padding:6px;margin:0 auto 12px;max-width:60%}
.lpm-grid{display:grid;grid-template-columns:repeat(var(--lpm-co,6),minmax(72px,1fr));gap:6px}
.lpm-sin{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:6px;margin:6px 0 8px}
.lpm-sinh{margin:10px 0 0;font-size:.9rem;color:var(--warn)}
.lpm-b{position:relative;font:inherit;min-height:58px;padding:16px 4px 6px;border-radius:8px;border:2px solid var(--line);background:var(--surface-2);color:var(--ink);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-align:center;line-height:1.15}
.lpm-vacio{border-style:dashed;background:transparent;cursor:default;min-height:58px}
.lpm-num{position:absolute;top:2px;left:5px;font-size:.68rem;opacity:.8}
.lpm-n{font-size:.78rem;font-weight:600;display:flex;flex-direction:column;max-width:100%;min-width:0}
.lpm-l{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.lpm-l+.lpm-l{font-weight:400}
.lpm-e{font-weight:800;font-size:.95rem}
.lpm-k0 .lpm-e{opacity:.5}
.lpm-kP{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.lpm-kA{background:var(--warn);border-color:var(--warn);color:var(--surface)}
.lpm-kT{background:var(--flag);border-color:#b8902a;color:var(--flag-ink,var(--ink))}
.lpm-kR{background:var(--accent-soft);border-color:var(--accent);color:var(--ink)}
.lpm-b:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.lpm-acc{margin-top:10px}
.lpm-tam .f{min-width:110px}
.lpm-tam input{max-width:110px}
.lpm-alerta{color:var(--warn);font-weight:600}
.lpm-ed .lpm-b{padding-top:16px}
.lpm-libre{border-style:dashed;background:transparent}
.lpm-libre .lpm-n{font-weight:400;opacity:.6}
.lpm-sel{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent);background:var(--accent-soft)}
.lpm-fin{margin-top:12px}
@media print{.lpm-sw,.lpm-acc{display:none}}`;
    document.head.appendChild(st);
  }

  window.lpMapaAula = {mapa: c => mapa(c || cursoSel())};
})();
