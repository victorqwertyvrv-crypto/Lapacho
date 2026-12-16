/* Lapacho: tarjetas A, B, C y D para imprimir (desde la versión 152 aligerada).
   Suma «Tarjetas A, B, C y D» en «Preguntas y pruebas › Jugar y compartir» y en Herramientas, junto a
   «Carteles para el aula». Es la idea de las tarjetas de Plickers o de las tarjetas de respuesta de ClassDojo,
   sin cámara ni cuentas: cada estudiante levanta la letra que elige en el juego de preguntas, en una votación
   entre pares o en una pregunta oral, y el docente ve de un vistazo cómo respondió el curso.
   Cada letra tiene su color y su forma (triángulo, círculo, cuadrado y rombo), así se distinguen también en
   blanco y negro o si alguien no distingue colores. Se pueden sumar tarjetas de Verdadero y Falso.
   El PDF se arma en el teléfono con cargarJsPDF y funciona sin conexión. No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && typeof cargarJsPDF === "function" && document.getElementById("btn-preg");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };

  const T = {forma: "cuatro", vf: "no", tinta: "color"};
  const CARTAS = [
    {l: "A", c: [198, 40, 40], f: "tri", n: "triángulo"},
    {l: "B", c: [21, 101, 192], f: "cir", n: "círculo"},
    {l: "C", c: [46, 125, 50], f: "cua", n: "cuadrado"},
    {l: "D", c: [176, 118, 0], f: "rom", n: "rombo"}
  ];
  const VF = [{l: "V", c: [46, 125, 50], f: "cir", n: "Verdadero"}, {l: "F", c: [198, 40, 40], f: "tri", n: "Falso"}];

  function dialogo(){
    let d = $id("lp-tar");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-tar"; d.setAttribute("aria-labelledby", "lp-tar-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-tar-t">Tarjetas A, B, C y D</h2><button type="button" class="linkbtn" data-tar="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll" id="lp-tar-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", e => {
      const b = e.target.closest("[data-tar]"); if (!b) return;
      if (b.dataset.tar === "cerrar"){ try { cerrarDialogo("lp-tar"); } catch (err) { d.close(); } }
      else if (b.dataset.tar === "pdf") pdf();
    });
    d.addEventListener("change", e => { const k = e.target.dataset && e.target.dataset.tarv; if (!k || e.target.tagName !== "SELECT") return; T[k] = e.target.value; const id = e.target.id; pintar(); const x = $id(id); if (x) x.focus(); });
    d.addEventListener("close", () => { const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  const opt = (a, b, v) => `<option value="${a}"${a === v ? " selected" : ""}>${esc(b)}</option>`;
  function pintar(){
    const P = $id("lp-tar-panel"); if (!P) return;
    const bn = T.tinta === "bn", lista = CARTAS.concat(T.vf === "si" ? VF : []);
    const paginas = T.forma === "cuatro" ? 1 + (T.vf === "si" ? 1 : 0) : lista.length;
    P.innerHTML = `<p class="hint">Cada estudiante levanta la letra que elige: en el juego de preguntas, en una votación entre compañeros o en una pregunta oral. Así ves de un vistazo cómo respondió el curso, sin celulares ni cuentas.</p>
      <div class="lp-tar-fila">
        <div class="f"><label for="lp-tar-forma">Cómo se imprimen</label><select id="lp-tar-forma" data-tarv="forma">${opt("cuatro", "Las cuatro en una hoja, para recortar (un juego por estudiante)", T.forma)}${opt("una", "Una letra por hoja (para el pizarrón o las esquinas del aula)", T.forma)}</select></div>
        <div class="f"><label for="lp-tar-vf">Verdadero y Falso</label><select id="lp-tar-vf" data-tarv="vf">${opt("no", "Solo A, B, C y D", T.vf)}${opt("si", "Sumar tarjetas V y F", T.vf)}</select></div>
        <div class="f"><label for="lp-tar-tinta">Impresión</label><select id="lp-tar-tinta" data-tarv="tinta">${opt("color", "En color", T.tinta)}${opt("bn", "Blanco y negro", T.tinta)}</select></div>
      </div>
      <p class="pi-lbl">Vista previa</p>
      <div class="lp-tar-prev${bn ? " bn" : ""}" aria-hidden="true">${lista.map(x => `<div class="lp-tar-c" style="--c:rgb(${x.c.join(",")})"><b>${x.l}</b><i class="lp-tar-${x.f}"></i></div>`).join("")}</div>
      <p class="hint">Cada letra tiene también una forma (A triángulo, B círculo, C cuadrado, D rombo), para que se distingan en blanco y negro o si alguien no distingue los colores.</p>
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-tar="pdf">Descargar PDF (${paginas} ${paginas === 1 ? "hoja" : "hojas"})</button></div>
      <p class="hint">Imprimí tantas copias como estudiantes tengas. Si las pegás sobre cartulina, duran todo el año.</p>`;
  }

  function forma(doc, f, cx, cy, r, relleno){
    const modo = relleno ? "F" : "S";
    if (f === "tri") doc.triangle(cx, cy - r, cx - r * 1.05, cy + r * 0.8, cx + r * 1.05, cy + r * 0.8, modo);
    else if (f === "cir") doc.circle(cx, cy, r * 0.9, modo);
    else if (f === "cua") doc.rect(cx - r * 0.82, cy - r * 0.82, r * 1.64, r * 1.64, modo);
    else doc.lines([[r, r], [-r, r], [-r, -r], [r, -r]], cx, cy - r, [1, 1], modo, true);
  }
  function carta(doc, x, y, w, h, c, bn){
    const col = bn ? [0, 0, 0] : c.c;
    doc.setLineDashPattern([], 0);
    doc.setDrawColor(...col); doc.setLineWidth(bn ? 4 : 8);
    doc.roundedRect(x + 14, y + 14, w - 28, h - 28, 16, 16, "S");
    const base = Math.min(w, h);
    /* la letra, enorme */
    doc.setFont("helvetica", "bold"); doc.setTextColor(...col);
    const s = base * (c.l.length > 1 ? 0.5 : 0.62);
    doc.setFontSize(s);
    doc.text(c.l, x + w / 2, y + h * 0.5 + s * 0.2, {align: "center"});
    /* la forma, abajo */
    const r = base * 0.075;
    doc.setFillColor(...col); doc.setLineWidth(3);
    forma(doc, c.f, x + w / 2, y + h - 28 - r * 1.6, r, !bn);
    if (c.l === "V" || c.l === "F"){ doc.setFont("helvetica", "normal"); doc.setFontSize(base * 0.06); doc.text(c.n, x + w / 2, y + 28 + base * 0.08, {align: "center"}); }
  }
  async function pdf(){
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const bn = T.tinta === "bn";
    let doc;
    if (T.forma === "cuatro"){
      doc = new J({unit: "pt", format: "a4", orientation: "portrait"});
      const W = 595.28, H = 841.89, M = 20, cw = (W - 2 * M) / 2, ch = (H - 2 * M) / 2;
      const hoja = (cs) => {
        cs.forEach((c, i) => carta(doc, M + (i % 2) * cw, M + Math.floor(i / 2) * ch, cw, ch, c, bn));
        doc.setDrawColor(150, 150, 150); doc.setLineWidth(0.8); doc.setLineDashPattern([6, 5], 0);
        doc.line(W / 2, M, W / 2, H - M);
        if (cs.length > 2) doc.line(M, H / 2, W - M, H / 2);
        doc.setLineDashPattern([], 0);
      };
      hoja(CARTAS);
      if (T.vf === "si"){
        doc.addPage();
        VF.forEach((c, i) => carta(doc, M + i * cw, M, cw, H - 2 * M, c, bn));
        doc.setDrawColor(150, 150, 150); doc.setLineWidth(0.8); doc.setLineDashPattern([6, 5], 0); doc.line(W / 2, M, W / 2, H - M); doc.setLineDashPattern([], 0);
      }
    } else {
      doc = new J({unit: "pt", format: "a4", orientation: "landscape"});
      const W = 841.89, H = 595.28;
      CARTAS.concat(T.vf === "si" ? VF : []).forEach((c, i) => { if (i) doc.addPage(); carta(doc, 18, 18, W - 36, H - 36, c, bn); });
    }
    const nombre = "tarjetas-a-b-c-d.pdf", msg = "Tarjetas descargadas. Imprimí una copia por estudiante.";
    try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, doc.output("blob"), msg); return; } } catch (e) {}
    const a = document.createElement("a"); a.href = URL.createObjectURL(doc.output("blob")); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); aviso(msg);
  }

  function abrir(){
    dialogo(); pintar();
    try { abrirDialogo("lp-tar"); } catch (e) { const d = $id("lp-tar"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpTarjetas = abrir;

  if (!$id("lp-tar-css")){
    const s = document.createElement("style"); s.id = "lp-tar-css";
    s.textContent = `.lp-tar-fila{display:flex;flex-wrap:wrap;gap:0 12px}.lp-tar-fila .f{flex:1 1 180px;min-width:0}#lp-tar select{width:100%}
.lp-tar-prev{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:8px;max-width:420px;margin:6px 0 10px}
.lp-tar-c{aspect-ratio:3/4;border:4px solid var(--c);border-radius:10px;background:#fff;color:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.lp-tar-prev.bn .lp-tar-c{--c:#000!important;border-width:2px}
.lp-tar-c b{font:700 40px/1 Helvetica,Arial,sans-serif}
.lp-tar-c i{display:block;width:16px;height:16px;background:var(--c)}
.lp-tar-prev.bn .lp-tar-c i{background:transparent;border:2px solid #000}
.lp-tar-tri{clip-path:polygon(50% 0,100% 100%,0 100%)}.lp-tar-prev.bn .lp-tar-tri{background:#000!important;clip-path:polygon(50% 0,100% 100%,0 100%,0 92%,50% 12%,100% 92%,100% 100%,0 100%)}
.lp-tar-cir{border-radius:50%}.lp-tar-rom{transform:rotate(45deg) scale(.8)}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos ---------- */
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "tarjetas")) CT_RUTAS.push({id: "tarjetas", t: "Tarjetas A, B, C y D", d: "Tarjetas de respuesta para imprimir, con color y forma, para el juego de preguntas o la votación entre pares.", a: () => abrir(), p: [[/tarjetas? (de respuesta|a b c d|abcd|de colores|para votar)|plickers|levant\w+ (la|una) (letra|tarjeta)/, 6]]}); } catch (e) {}
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-tarjetas"] = LP_IC_ID["btn-carteles"] || LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-preg"]) LP_GR_ID["btn-tarjetas"] = LP_GR_ID["btn-preg"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-preg")); if (g && !g[1].includes("btn-tarjetas")) g[1].push("btn-tarjetas"); } } catch (e) {}
  const ref = $id("btn-lectura") || $id("btn-coher") || $id("btn-preg");
  if (ref && !$id("btn-tarjetas")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-tarjetas";
    m.innerHTML = `<b>Tarjetas A, B, C y D</b><small>Para que el curso responda levantando una letra</small>`;
    ref.insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const S = $id("sidenav"); if (!S || S.querySelector('[data-proxy="btn-tarjetas"]')) return;
    const a = S.querySelector('[data-proxy="btn-lectura"]') || S.querySelector('[data-proxy="btn-preg"]'); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-tarjetas"; n.textContent = "Tarjetas A, B, C y D";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(S); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
