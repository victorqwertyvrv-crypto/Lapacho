/* Lapacho: versión accesible de fichas y pruebas (desde la versión 152 aligerada).
   Suma «Versión accesible» en Word y en PDF junto a los botones de la prueba («Preguntas y pruebas») y,
   cuando se ve la ficha para estudiantes, en el menú «Más» del documento. Es la idea de las versiones de
   lectura fácil de Microsoft Lector, Wayground o Book Creator: el mismo contenido con letra sin serifa de
   14 puntos o más, más espacio entre líneas, sin cursiva, sin texto justificado y con renglones más altos
   para escribir. Sirve para estudiantes con baja visión, dislexia o dificultades de lectura.
   El Word sale del mismo armado que el resto de la app, con la letra y el interlineado cambiados; el PDF se
   arma acá con jsPDF (cargarJsPDF), así que funciona sin conexión. No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof bajarDoc === "function" && typeof docxArchivos === "function" && typeof pdfDe === "function" && typeof cargarJsPDF === "function";
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const limpio = s => { try { return typeof pdfTxt === "function" ? pdfTxt(s) : String(s || ""); } catch (e) { return String(s || ""); } };

  /* ---------- Word: el mismo documento con otra letra ---------- */
  function xmlAccesible(x, pie){
    x = x.replace(/<w:i\/>|<w:iCs\/>|<w:i w:val="(?:1|true|on)"\/>|<w:iCs w:val="(?:1|true|on)"\/>/g, "");
    x = x.replace(/w:(ascii|hAnsi|cs|eastAsia)="[^"]*"/g, (m, k) => `w:${k}="Arial"`);
    x = x.replace(/<w:(sz|szCs) w:val="(\d+)"\/>/g, (m, k, n) => `<w:${k} w:val="${Math.max(pie ? 20 : 28, Math.round(+n * 1.35))}"/>`);
    x = x.replace(/w:line="(\d+)"/g, (m, n) => `w:line="${Math.max(360, +n)}"`);
    x = x.replace(/<w:jc w:val="both"\/>/g, '<w:jc w:val="left"/>');
    return x;
  }
  function estilosAccesibles(x){
    x = xmlAccesible(x, false);
    /* interlineado de 1,5 por defecto y letra de 14 si el documento no la fija */
    x = x.replace(/<w:pPrDefault>([\s\S]*?)<\/w:pPrDefault>/, (m, dentro) => {
      if (/<w:spacing\b/.test(dentro)) dentro = dentro.replace(/<w:spacing\b([^>]*?)\/>/, (s, at) => /w:line=/.test(at) ? s : `<w:spacing${at} w:line="360" w:lineRule="auto"/>`);
      else if (/<w:pPr>/.test(dentro)) dentro = dentro.replace("<w:pPr>", '<w:pPr><w:spacing w:line="360" w:lineRule="auto"/>');
      else dentro = '<w:pPr><w:spacing w:line="360" w:lineRule="auto"/></w:pPr>' + dentro;
      return `<w:pPrDefault>${dentro}</w:pPrDefault>`;
    });
    if (!/<w:rPrDefault>[\s\S]*?<w:sz\b[\s\S]*?<\/w:rPrDefault>/.test(x)) x = x.replace(/<w:rPrDefault><w:rPr>/, '<w:rPrDefault><w:rPr><w:sz w:val="28"/><w:szCs w:val="28"/>');
    return x;
  }
  const docxOriginal = docxArchivos;
  docxArchivos = async function(M){
    const A = await docxOriginal(M);
    if (!M || !M._acc) return A;
    try {
      A.forEach(a => {
        if (typeof a.data !== "string") return;
        if (a.name === "word/styles.xml") a.data = estilosAccesibles(a.data);
        else if (a.name === "word/document.xml") a.data = xmlAccesible(a.data, false);
        else if (/^word\/(footer|header)\d*\.xml$/.test(a.name)) a.data = xmlAccesible(a.data, true);
        else if (a.name === "word/numbering.xml") a.data = xmlAccesible(a.data, false);
      });
    } catch (e) { try { registrarError("accesible-docx", e, "aviso"); } catch (er) {} }
    return A;
  };

  /* ---------- PDF: armado propio con letra grande ---------- */
  async function pdfAccesible(M){
    const J = await cargarJsPDF();
    const doc = new J({unit: "pt", format: "a4"});
    const W = 595.28, H = 841.89, MX = 56, MY = 56, CW = W - 2 * MX, PIE = 40;
    const F = "helvetica", NEGRO = [17, 17, 17], GRIS = [70, 70, 70];
    let y = MY;
    const need = h => { if (y + h > H - MY - PIE){ doc.addPage(); y = MY; } };
    const txt = (s, o = {}) => {
      const size = o.size || 14, lh = size * (o.lh || 1.55), ind = o.ind || 0;
      doc.setFont(F, o.bold ? "bold" : "normal"); doc.setFontSize(size);
      const c = o.color || NEGRO; doc.setTextColor(c[0], c[1], c[2]);
      const lines = doc.splitTextToSize(limpio(s), CW - ind);
      lines.forEach((ln, i) => {
        need(lh);
        if (i === 0 && o.bullet){ doc.setFillColor(c[0], c[1], c[2]); doc.circle(MX + ind - 10, y + size * 0.55, 2.2, "F"); }
        doc.text(ln, MX + ind, y + size * 0.9); y += lh;
      });
      y += o.after == null ? 6 : o.after;
    };
    const bloque = body => {
      String(body || "").split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
        const m = l.match(/^(?:[-•*·])\s+(.*)$/), nm = l.match(/^(\d+)[.)]\s+(.*)$/);
        if (nm) txt(`${nm[1]}. ${nm[2]}`, {ind: 6, after: 4});
        else if (m) txt(m[1], {ind: 20, bullet: true, after: 4});
        else txt(l, {after: 6});
      });
    };
    const renglones = n => { doc.setDrawColor(120, 120, 120); doc.setLineWidth(0.7); for (let i = 0; i < n; i++){ need(36); y += 34; doc.line(MX, y, MX + CW, y); } y += 14; };
    const tabla = (head, rows) => {
      const n = head.length, size = 12.5, lh = size * 1.45, pad = 6;
      const ws = n === 1 ? [CW] : n === 2 ? [CW * 0.3, CW * 0.7] : [CW * 0.28, ...Array(n - 1).fill(CW * 0.72 / (n - 1))];
      const fila = (cells, hdr) => { doc.setFont(F, hdr ? "bold" : "normal"); doc.setFontSize(size); const ls = cells.map((c, i) => doc.splitTextToSize(limpio(c || ""), ws[i] - 2 * pad)); return {ls, h: Math.max(1, ...ls.map(l => l.length)) * lh + 2 * pad, hdr}; };
      const dib = f => {
        let x0 = MX;
        if (f.hdr){ doc.setFillColor(232, 232, 232); doc.rect(MX, y, CW, f.h, "F"); }
        doc.setDrawColor(90, 90, 90); doc.setLineWidth(0.7);
        f.ls.forEach((l, i) => { doc.rect(x0, y, ws[i], f.h); doc.setFont(F, f.hdr ? "bold" : "normal"); doc.setFontSize(size); doc.setTextColor(17, 17, 17); l.forEach((ln, k) => doc.text(ln, x0 + pad, y + pad + size * 0.9 + k * lh)); x0 += ws[i]; });
        y += f.h;
      };
      const fh = fila(head, true); need(fh.h + 30); dib(fh);
      rows.forEach(r => { const f = fila(head.map((_, i) => r[i] || ""), false); if (y + f.h > H - MY - PIE){ doc.addPage(); y = MY; dib(fh); } dib(f); });
      y += 12;
    };
    const figura = async ({img, n}) => {
      let j = null; try { if (typeof jpegDe === "function") j = await jpegDe(img.png || img.src); } catch (e) {}
      const cap = `Figura ${n}. ${img.caption || ""}`.trim();
      if (!j){ txt(`[${cap}]`); return; }
      let w = Math.min(CW * 0.9, 420), h = w * j.h / j.w; if (h > 330){ h = 330; w = h * j.w / j.h; }
      need(h + 30); doc.addImage(j.data, "JPEG", MX + (CW - w) / 2, y, w, h); y += h + 6; txt(cap, {size: 12, color: GRIS, after: 10});
    };

    if (M.inst) txt(String(M.inst), {size: 12, color: GRIS, after: 4});
    txt(M.titulo || "Documento", {size: 22, bold: true, lh: 1.3, after: 4});
    if (M.subtitulo) txt(M.subtitulo, {size: 16, lh: 1.4, after: 10});
    doc.setDrawColor(17, 17, 17); doc.setLineWidth(1.5); doc.line(MX, y, MX + CW, y); y += 14;
    (M.datos || []).forEach(([k, v]) => { const val = String(v || "").trim(); txt(`${k}: ${val ? val : "______________________"}`, {after: 4}); });
    y += 10;
    for (const sec of M.secs || []){
      if (sec.pageBreak && y > MY){ doc.addPage(); y = MY; }
      if (sec.h && !sec.sinH){ need(60); txt(sec.h, {size: 17, bold: true, lh: 1.35, after: 6}); }
      if (sec.lead) txt(sec.lead, {after: 8});
      if (sec.table) tabla(sec.table.head, sec.table.rows);
      if (sec.onlyFigs){ for (const f of sec.figs || []) await figura(f); }
      else if (sec.tableOnly){}
      else if (sec.sub){
        for (const sb of sec.sub){
          need(50); txt(sb.h, {bold: true, after: 6});
          if ("rubrica" in sb){ try { const r = parseRubrica(sb.rubrica); if (r.rows.length) tabla(r.head, r.rows); } catch (e) {} }
          else {
            if (sb.body) bloque(sb.body);
            if (sb.table) tabla(sb.table.head, sb.table.rows);
            if (sb.lineas) renglones(sb.lineas);
            for (const f of sb.figs || []) await figura(f);
          }
        }
      } else if (sec.body) bloque(sec.body);
      y += 10;
    }
    if (M.firmas){ M.firmas.forEach(([nom, rol]) => { need(90); y += 56; doc.setDrawColor(17, 17, 17); doc.line(MX, y, MX + CW * 0.6, y); y += 6; txt(`${nom ? nom + " · " : ""}${rol || ""}`, {size: 12, after: 4}); }); }
    const np = doc.getNumberOfPages();
    for (let i = 1; i <= np; i++){ doc.setPage(i); doc.setFont(F, "normal"); doc.setFontSize(11); doc.setTextColor(70, 70, 70); doc.text(`Página ${i} de ${np}`, W - MX, H - 30, {align: "right"}); }
    return doc.output("blob");
  }
  const pdfOriginal = pdfDe;
  pdfDe = async function(M){
    if (!M || !M._acc) return pdfOriginal(M);
    let P = M; try { if (typeof pulirModelo === "function") P = pulirModelo(M); } catch (e) {}
    return pdfAccesible(P);
  };
  window.lpPdfAccesible = pdfAccesible;

  /* ---------- botones ---------- */
  const nombre = t => { try { return typeof slug === "function" ? slug(t) : t; } catch (e) { return t; } };
  async function prueba(fmt){
    try {
      if (!PRUEBA.sel.length){ aviso("Marcá las preguntas que van en la prueba."); return; }
      const M = modeloPrueba(false); M._acc = true;
      const tit = ($id("pr-tit") && $id("pr-tit").value) || "prueba";
      await bajarDoc(M, `${nombre(tit)}-accesible`, fmt, fmt === "pdf" ? "PDF accesible descargado." : "Word accesible descargado.");
    } catch (e) { try { registrarError("accesible-prueba", e, "aviso"); } catch (er) {} aviso("No se pudo armar la versión accesible."); }
  }
  async function ficha(fmt){
    try {
      try { if (state && Array.isArray(state.images) && typeof rasterize === "function") await Promise.all(state.images.map(rasterize)); } catch (e) {}
      const M = modeloFicha(); M._acc = true;
      let t = ""; try { t = typeof temaVisible === "function" ? temaVisible() : ""; } catch (e) {}
      await bajarDoc(M, `ficha-${nombre(t || "estudiantes")}-accesible`, fmt, fmt === "pdf" ? "PDF accesible descargado." : "Word accesible descargado.");
    } catch (e) { try { registrarError("accesible-ficha", e, "aviso"); } catch (er) {} aviso("No se pudo armar la versión accesible."); }
  }
  window.lpAccesible = {prueba, ficha};

  function enPrueba(){
    const clave = $id("pr-clave"); if (!clave || document.querySelector(".lp-acc-pr")) return;
    const bar = clave.parentElement;
    bar.insertAdjacentHTML("afterend", `<div class="lp-acc-pr" role="group" aria-label="Versión accesible de la prueba"><span>Versión accesible (letra grande, sin cursiva):</span><button type="button" class="btn btn-sm" data-lpacc="pr-docx">Word</button><button type="button" class="btn btn-sm" data-lpacc="pr-pdf">PDF</button></div>`);
  }
  function enMenu(){
    const pop = document.querySelector("#m-copiar .menu-pop"); if (!pop) return;
    if (!pop.querySelector("[data-lpacc]")){
      pop.insertAdjacentHTML("beforeend", `<button type="button" role="menuitem" data-lpacc="fi-docx" class="lp-acc-mi">Ficha accesible en Word<small>Letra grande, más interlineado, sin cursiva</small></button><button type="button" role="menuitem" data-lpacc="fi-pdf" class="lp-acc-mi">Ficha accesible en PDF<small>Letra grande, más interlineado, sin cursiva</small></button>`);
    }
    let esFicha = false; try { esFicha = typeof vistaEfectiva === "function" && vistaEfectiva() === "ficha"; } catch (e) {}
    pop.querySelectorAll(".lp-acc-mi").forEach(b => { if (b.hidden === esFicha) b.hidden = !esFicha; });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpacc]"); if (!b) return;
    const k = b.dataset.lpacc;
    if (k === "pr-docx") prueba("docx"); else if (k === "pr-pdf") prueba("pdf");
    else if (k === "fi-docx") ficha("docx"); else if (k === "fi-pdf") ficha("pdf");
  });
  document.addEventListener("change", e => { if (e.target && e.target.id === "vista") setTimeout(enMenu, 0); });
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#m-copiar [data-menu]")) enMenu(); }, true);

  if (!$id("lp-acc-css")){
    const s = document.createElement("style"); s.id = "lp-acc-css";
    s.textContent = `.lp-acc-pr{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:6px 0}.lp-acc-pr span{color:var(--muted);flex:1 1 220px;min-width:0}
.lp-acc-mi small{display:block}`;
    document.head.appendChild(s);
  }
  enPrueba(); enMenu();
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; enPrueba(); enMenu(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
