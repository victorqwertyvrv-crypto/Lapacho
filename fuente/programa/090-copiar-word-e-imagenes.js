/* ============================================================
   Copiar
   ============================================================ */
let toastTimer;
function toastV73(msg, action){
  const t = $("toast");
  t.textContent = "";
  const sp = document.createElement("span");
  sp.textContent = msg;
  t.appendChild(sp);
  if (action){
    const b = document.createElement("button");
    b.type = "button"; b.className = "toast-act"; b.textContent = action.label;
    b.addEventListener("click", () => { t.hidden = true; action.fn(); });
    t.appendChild(b);
  }
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, action ? 8000 : 3200);
}
function copyRichFallback(html){
  const box = document.createElement("div");
  box.contentEditable = "true";
  box.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
  box.innerHTML = html;
  document.body.appendChild(box);
  const r = document.createRange(); r.selectNodeContents(box);
  const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { logSilencioso(e); }
  sel.removeAllRanges(); box.remove();
  return ok;
}
function copyTextFallback(text){
  const ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { logSilencioso(e); }
  ta.remove();
  return ok;
}
function copiarFormato(){
  const html = docHTML(true), text = docText();
  const okMsg = "Copiado con formato. Pegalo en Word o Google Docs.";
  const failMsg = "No se pudo copiar. Seleccioná el documento a mano y copialo.";
  try {
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write){
      navigator.clipboard.write([new ClipboardItem({
        "text/html": new Blob([html], {type:"text/html"}),
        "text/plain": new Blob([text], {type:"text/plain"})
      })]).then(() => toast(okMsg), () => toast(copyRichFallback(html) ? okMsg : failMsg));
      return;
    }
  } catch (e) { logSilencioso(e); }
  toast(copyRichFallback(html) ? okMsg : failMsg);
}

/* ============================================================
   Exportación a Word (.docx), sin librerías externas
   ============================================================ */
const CRC_T = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++){ let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(u8){
  let c = 0xFFFFFFFF;
  for (let i = 0; i < u8.length; i++) c = CRC_T[(c ^ u8[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(files){
  const enc = new TextEncoder();
  const parts = [], central = [];
  let off = 0;
  files.forEach(f => {
    const name = enc.encode(f.name);
    const data = typeof f.data === "string" ? enc.encode(f.data) : f.data;
    const crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
    lh.setUint16(10, 0, true); lh.setUint16(12, 0x21, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true);
    lh.setUint16(26, name.length, true);
    parts.push(new Uint8Array(lh.buffer), name, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
    ch.setUint16(12, 0, true); ch.setUint16(14, 0x21, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
    ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
    central.push(new Uint8Array(ch.buffer), name);
    off += 30 + name.length + data.length;
  });
  const csize = central.reduce((a, b) => a + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, csize, true); end.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], {type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
async function imgBytes(img){
  if (!img.png && state.images.includes(img)) await rasterize(img);
  let src = img.png || img.src || "";
  let mime = (src.match(/^data:([^;,]+)/) || [])[1] || "";
  if (!/^image\/(png|jpeg)$/.test(mime)){
    try {
      const im = await loadImg(src);
      const c = document.createElement("canvas");
      c.width = im.naturalWidth || 1600; c.height = im.naturalHeight || 1200;
      const x = c.getContext("2d");
      x.fillStyle = "#ffffff"; x.fillRect(0, 0, c.width, c.height);
      x.drawImage(im, 0, 0, c.width, c.height);
      src = c.toDataURL("image/png"); mime = "image/png";
    } catch (e) { return null; }
  }
  const bin = atob(src.slice(src.indexOf(",") + 1));
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return {bytes:u, ext: mime === "image/jpeg" ? "jpeg" : "png"};
}

async function docxArchivosV121(M){
  M = M || modeloActual();
  NUMDOCX.n = 0;
  const W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const font = state.docFont === "sans" ? "Calibri" : "Georgia";
  const TW = M.apaisado ? ANCHO_APAISADO : 9070;
  const x = t => xmlEsc(t).replace(/'/g, "&apos;");
  const run = (t, o = {}) => {
    const pr = (o.b ? "<w:b/>" : "") + (o.i ? "<w:i/>" : "") + (o.caps ? "<w:caps/>" : "") +
      (o.color ? `<w:color w:val="${o.color}"/>` : "") + (o.sp ? `<w:spacing w:val="${o.sp}"/>` : "") +
      (o.sz ? `<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>` : "") + (o.hl ? '<w:highlight w:val="yellow"/>' : "");
    return `<w:r>${pr ? `<w:rPr>${pr}</w:rPr>` : ""}<w:t xml:space="preserve">${x(t).replace(/\r?\n/g, '</w:t><w:br/><w:t xml:space="preserve">')}</w:t></w:r>`;
  };
  const para = (runs, o = {}) => {
    const sp = (o.before != null ? ` w:before="${o.before}"` : "") + (o.after != null ? ` w:after="${o.after}"` : "");
    const pr = (o.style ? `<w:pStyle w:val="${o.style}"/>` : "") + (o.keep ? "<w:keepNext/>" : "") +
      (o.numId ? `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${o.numId}"/></w:numPr>` : o.num ? '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>' : "") +
      (o.top ? '<w:pBdr><w:top w:val="single" w:sz="6" w:space="4" w:color="333333"/></w:pBdr>' : "") +
      (sp ? `<w:spacing${sp}/>` : "") + (o.jc ? `<w:jc w:val="${o.jc}"/>` : "");
    return `<w:p>${pr ? `<w:pPr>${pr}</w:pPr>` : ""}${runs}</w:p>`;
  };
  const falta = t => run(`[${t}]`, {hl:true});
  const bloque = (body, faltaTxt) => {
    if (!body) return para(falta(faltaTxt || "Completar"));
    let prevNum = false;
    const OPS = lineasOps(body);
    return body.split("\n").map(l => l.trim()).filter(Boolean).map((l, li) => {
      const m = l.match(/^(?:[-•*·]|\d+[.)])\s+(.*)$/), esNum = /^\d+[.)]\s/.test(l);
      if (esNum && !prevNum) NUMDOCX.n++;
      prevNum = esNum;
      if (m) return esNum ? para(run(m[1]), {numId:100 + NUMDOCX.n, after:40}) : para(run(m[1]), {num:true, after:40});
      const et = etiquetaDoc(l);
      if (et) return et[1] ? para(run(et[0] + ":", {b:true}) + run(" " + et[1])) : para(run(et[0] + ":", {b:true}), {keep:true, before:120, after:40});
      return para(run(l), OPS && li < OPS.length - 1 ? {keep:true} : {});
    }).join("");
  };
  const borde = (lados, color) => `<w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(b =>
    lados.includes(b) ? `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="${color}"/>` : `<w:${b} w:val="nil"/>`).join("")}</w:tblBorders>`;
  const celda = (contenido, w, fill) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${fill}"/>` : ""}</w:tcPr>${contenido}</w:tc>`;
  const tabla = (head, rows, wIn) => {
    const n = head.length;
    const ws = wIn && wIn.length === n ? wIn : n === 2 ? [1500, TW - 1500] : n === 3 ? [3500, 1500, TW - 5000] : (() => { const f = n >= 5 ? 2470 : 1900; return [f, ...Array(n - 1).fill(Math.floor((TW - f) / (n - 1)))]; })();
    const c = (t, i, hdr, z) => celda(para(run(t || "", {b:hdr, sz:20}), {after:0}), ws[i], hdr ? "EEF2F0" : z ? "F6F8F7" : "");
    return `<w:tbl><w:tblPr><w:tblW w:w="${ws.reduce((a, b) => a + b, 0)}" w:type="dxa"/>${borde(["top","left","bottom","right","insideH","insideV"], "BFC7C3")}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr>` +
      `<w:tblGrid>${ws.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>` +
      `<w:tr><w:trPr><w:tblHeader/></w:trPr>${head.map((h, i) => c(h, i, true)).join("")}</w:tr>` +
      rows.map((r, ri) => `<w:tr><w:trPr><w:cantSplit/></w:trPr>${head.map((_, i) => c(r[i], i, false, ri % 2 === 1)).join("")}</w:tr>`).join("") +
      `</w:tbl>` + para("", {after:60});
  };

  const rels = [], media = [];
  let nImg = 0;
  const figura = async ({img, n}) => {
    const cap = para(run(`Figura ${n}. ${img.caption || ""}`.trim(), {sz:18, color:"555555"}), {jc:"center", after:200});
    const d = await imgBytes(img);
    if (!d) return para(run(`[Figura ${n}]`), {jc:"center"}) + cap;
    const id = ++nImg;
    media.push({name:`word/media/imagen${id}.${d.ext}`, data:d.bytes});
    rels.push(`<Relationship Id="rIdImg${esc(id)}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/imagen${esc(id)}.${d.ext}"/>`);
    let cx = Math.round(5400000 * figFrac(img)), cy = Math.round(cx * (img.h || 3) / (img.w || 4));
    if (cy > 6000000){ cx = Math.round(cx * 6000000 / cy); cy = 6000000; }
    const A = "http://schemas.openxmlformats.org/drawingml/2006/main";
    const dr = `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${esc(id)}" name="Figura ${n}" descr="${x(img.alt || img.caption || "")}"/>` +
      `<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="${A}" noChangeAspect="1"/></wp:cNvGraphicFramePr>` +
      `<a:graphic xmlns:a="${A}"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
      `<pic:nvPicPr><pic:cNvPr id="${esc(id)}" name="imagen${esc(id)}.${d.ext}"/><pic:cNvPicPr/></pic:nvPicPr>` +
      `<pic:blipFill><a:blip r:embed="rIdImg${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>` +
      `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>` +
      `</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
    return para(dr, {jc:"center", after:60, keep:true}) + cap;
  };
  const figuras = async list => { let o = ""; for (const f of (list || [])) o += await figura(f); return o; };
  const dibujo = (d, cx, cy, nombre) => {
    const id = ++nImg;
    media.push({name:`word/media/imagen${id}.${d.ext}`, data:d.bytes});
    rels.push(`<Relationship Id="rIdImg${esc(id)}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/imagen${esc(id)}.${d.ext}"/>`);
    const A = "http://schemas.openxmlformats.org/drawingml/2006/main";
    return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${esc(id)}" name="${x(nombre)}"/>` +
      `<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="${A}" noChangeAspect="1"/></wp:cNvGraphicFramePr>` +
      `<a:graphic xmlns:a="${A}"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
      `<pic:nvPicPr><pic:cNvPr id="${esc(id)}" name="imagen${esc(id)}.${d.ext}"/><pic:cNvPicPr/></pic:nvPicPr>` +
      `<pic:blipFill><a:blip r:embed="rIdImg${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>` +
      `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>` +
      `</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  };
  const lineasDocx = n => `<w:tbl><w:tblPr><w:tblW w:w="${TW}" w:type="dxa"/>${borde(["bottom","insideH"], "A0A0A0")}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid><w:gridCol w:w="${TW}"/></w:tblGrid>` +
    Array.from({length:n}, (_, i) => `<w:tr><w:trPr><w:trHeight w:val="440" w:hRule="atLeast"/></w:trPr>${celda(para("", {after:0, keep:i < n - 1}), TW)}</w:tr>`).join("") + `</w:tbl>` + para("", {after:60});
  const saltoPagina = `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;

  let b = "";
  const E = state.enc || {};
  if (E.logo || E.texto){
    const lineasE = (E.texto || "").split("\n").map(l => l.trim()).filter(Boolean);
    const textoE = lineasE.map(l => para(run(l, {sz:18, color:"555555"}), {after:0})).join("") || para("");
    if (E.logo){
      const d = await imgBytes({png:E.logo});
      const cy = 640000, cx = E.w ? Math.round(cy * E.w / E.h) : cy;
      b += `<w:tbl><w:tblPr><w:tblW w:w="${TW}" w:type="dxa"/>${borde(["bottom"], "D2D7D4")}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:bottom w:w="100" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="1500"/><w:gridCol w:w="${TW - 1500}"/></w:tblGrid><w:tr>` +
        celda(d ? para(dibujo(d, Math.min(cx, 900000), Math.round(Math.min(cx, 900000) * cy / cx), "Logo"), {after:0}) : para(""), 1500) +
        celda(textoE, TW - 1500) + `</w:tr></w:tbl>` + para("", {after:120});
    } else b += textoE + para("", {after:120});
  }
  b += para(M.inst ? run(M.inst.toUpperCase(), {sz:18, color:"555555", sp:20}) : falta("Institución"), {after:60});
  b += para(run(M.titulo), {style:"Title"});
  b += para(M.subtitulo ? run(M.subtitulo, {sz:28}) : falta(M.faltaSub), {after:240});
  const wk = 3000;
  if (M.datos.length) b += `<w:tbl><w:tblPr><w:tblW w:w="${TW}" w:type="dxa"/>${borde(["top","bottom","insideH"], "D2D7D4")}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="${wk}"/><w:gridCol w:w="${TW - wk}"/></w:tblGrid>` +
    M.datos.map(([k, v]) => `<w:tr>${celda(para(run(k, {b:true, color:"555555", sz:20}), {after:0}), wk)}${celda(para(v ? run(v, {sz:20}) : falta("Completar"), {after:0}), TW - wk)}</w:tr>`).join("") +
    `</w:tbl>` + para("", {after:60});

  for (const sec of M.secs){
    if (sec.pageBreak) b += saltoPagina;
    if (sec.h && !sec.sinH) b += para(run(sec.h), {style:"Heading1"});
    if (sec.der || sec.ref){ b += (sec.body || "").split("\n").filter(l => l.trim()).map(l => para(run(l, sec.ref ? {b:true} : {}), sec.der ? {jc:"right"} : {})).join(""); continue; }
    if (sec.lead) b += para(run(sec.lead, {i:true}), {keep:!!(sec.table || sec.sub)});
    if (sec.table) b += tabla(sec.table.head, sec.table.rows, sec.table.w);
    if (sec.onlyFigs) b += await figuras(sec.figs);
    else if (sec.tableOnly) {}
    else if (sec.quote) b += sec.body ? para(run(sec.body, {i:true, sz:25}), {after:160}) : para(falta("Completar"));
    else if (sec.sub){
      for (const sb of sec.sub){
        if (sb.h) b += para(run(sb.h), {style:"Heading2"});
        if ("rubrica" in sb){
          const {head, rows} = parseRubrica(sb.rubrica);
          b += rows.length ? tabla(head, rows) : para(falta("Completar la rúbrica"));
        } else {
          if (sb.body || (!sb.lineas && sb.h)) b += sb.lineas || sb.sigue ? bloque(sb.body, sb.falta).replace(RX_PAR, conKeepNext) : bloque(sb.body, sb.falta);
          if (sb.lineas) b += lineasDocx(sb.lineas);
          b += await figuras(sb.figs);
        }
      }
    } else {
      if (sec.body || !(sec.lineas || sec.links && sec.links.length)) b += sec.lineas ? bloque(sec.body, sec.falta).replace(RX_PAR, conKeepNext) : bloque(sec.body, sec.falta);
      if (sec.lineas) b += lineasDocx(sec.lineas);
      (sec.links || []).forEach(c => { b += para(run(`${c.f}. `) + run(c.t, {i:true}) + run(`. ${c.u}`), {num:true, after:40}); });
    }
  }
  if (M.firmas){
    const wf = Math.floor(TW / 2);
    for (let k = 0; k < M.firmas.length; k += 2){
    const fila = M.firmas.slice(k, k + 2);
    if (fila.length < 2) fila.push(["", ""]);
    b += para("", {before: k ? 700 : 1200});
    b += `<w:tbl><w:tblPr><w:tblW w:w="${wf * 2}" w:type="dxa"/>${borde([], "FFFFFF")}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="340" w:type="dxa"/><w:right w:w="340" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="${wf}"/><w:gridCol w:w="${wf}"/></w:tblGrid><w:tr>` +
      fila.map(([n, r]) => r ? celda(para(run(n || " ", {sz:20}), {top:true, jc:"center", after:0}) + para(run(r, {sz:18, color:"555555"}), {jc:"center", after:0}), wf) : celda(para(""), wf)).join("") +
      `</w:tr></w:tbl>` + para("");
    }
  }

  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="${W}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${b}<w:sectPr><w:footerReference w:type="default" r:id="rIdPie"/>${M.apaisado ? '<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>' : '<w:pgSz w:w="11906" w:h="16838"/>'}<w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="${W}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}" w:eastAsia="${font}"/><w:color w:val="1C1D1B"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="es-AR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="40" w:after="20"/></w:pPr><w:rPr><w:b/><w:sz w:val="36"/><w:szCs w:val="36"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="320" w:after="100"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:caps/><w:spacing w:val="10"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="180" w:after="60"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>
</w:styles>`;
  const numbering = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering xmlns:w="${W}"><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`;
  const pieTxt = [M.titulo, M.subtitulo, ((M.datos || []).find(d => d[0] === "Curso") || [])[1]].filter(Boolean).join(" · ").slice(0, 110);
  const rp = `<w:rPr><w:color w:val="777777"/><w:sz w:val="16"/><w:szCs w:val="16"/></w:rPr>`;
  const fld = c => `<w:r>${rp}<w:fldChar w:fldCharType="begin"/></w:r><w:r>${rp}<w:instrText xml:space="preserve"> ${c} </w:instrText></w:r><w:r>${rp}<w:fldChar w:fldCharType="separate"/></w:r><w:r>${rp}<w:t>1</w:t></w:r><w:r>${rp}<w:fldChar w:fldCharType="end"/></w:r>`;
  const pie = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr xmlns:w="${W}"><w:p><w:pPr><w:pBdr><w:top w:val="single" w:sz="4" w:space="6" w:color="D2D7D4"/></w:pBdr><w:tabs><w:tab w:val="right" w:pos="${TW}"/></w:tabs><w:spacing w:after="0"/></w:pPr><w:r>${rp}<w:t xml:space="preserve">${x(pieTxt)}</w:t></w:r><w:r>${rp}<w:tab/></w:r><w:r>${rp}<w:t xml:space="preserve">Página </w:t></w:r>${fld("PAGE")}<w:r>${rp}<w:t xml:space="preserve"> de </w:t></w:r>${fld("NUMPAGES")}</w:p></w:ftr>`;
  const R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdEstilos" Type="${R}/styles" Target="styles.xml"/><Relationship Id="rIdNum" Type="${R}/numbering" Target="numbering.xml"/><Relationship Id="rIdPie" Type="${R}/footer" Target="footer1.xml"/>${rels.join("")}</Relationships>`;
  const tipos = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`;
  const core = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${x(M.titulo + (M.subtitulo ? ": " + M.subtitulo : ""))}</dc:title><dc:creator>${x(val("docente") || "")}</dc:creator><dc:language>es-AR</dc:language></cp:coreProperties>`;
  const raiz = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`;
  return [
    {name:"[Content_Types].xml", data:tipos},
    {name:"_rels/.rels", data:raiz},
    {name:"docProps/core.xml", data:core},
    {name:"word/document.xml", data:doc},
    {name:"word/styles.xml", data:styles},
    {name:"word/numbering.xml", data:numeracionDocx(numbering)},
    {name:"word/footer1.xml", data:pie},
    {name:"word/_rels/document.xml.rels", data:docRels},
    ...media
  ];
}
async function descargarWordV64(){
  if (vistaEfectiva() === "slides") return descargarPPTX();
  const btn = $("btn-docx");
  if (btn.disabled) return;
  btn.disabled = true;
  const txt = btn.textContent;
  btn.textContent = "Preparando…";
  try {
    await Promise.all(state.images.map(rasterize));
    const M = modeloActual();
    const blob = zipStore(await docxArchivos(M));
    const pref = {ficha:"ficha", inst:"instrumentos", registro:"registro", libreto:"libreto"}[vistaEfectiva()] || state.modo;
    const nombre = `${pref}-${slug(M.subtitulo || "planificacion")}.docx`;
    await guardarArchivo(nombre, blob, "Documento de Word descargado.");
  } catch (e) {
    toast("No se pudo armar el archivo de Word. Probá con «Copiar con formato».");
  } finally {
    btn.disabled = false;
    btn.textContent = txt;
  }
}

/* ============================================================
   Imágenes
   ============================================================ */
const svgSrc = svg => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
const newId = () => "im" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
/* saca los caracteres que no pueden ir en un archivo de Word o Excel (por ejemplo, el salto manual que se pega desde Word): dejaban el archivo sin poder abrirse */
const xmlEsc = s => String(s).replace(/[\x0B\x0C]/g, " ").replace(/[\x00-\x08\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "$1").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "imagen";

function sanitizeSVG(raw){
  const m = String(raw).match(/<svg[\s\S]*<\/svg>/i);
  if (!m) return null;
  let s = m[0];
  if (!/^<svg[^>]*\sxmlns=/i.test(s)) s = s.replace(/^<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  if (/xlink:/i.test(s) && !/xmlns:xlink=/i.test(s)) s = s.replace(/^<svg/i, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');
  const doc = new DOMParser().parseFromString(s, "image/svg+xml");
  if (doc.getElementsByTagName("parsererror").length) return null;
  const svg = doc.documentElement;
  if (!svg || svg.localName !== "svg") return null;
  ["script","foreignObject","foreignobject","image","iframe","object","embed","audio","video","a"].forEach(tag => {
    Array.from(doc.getElementsByTagName(tag)).forEach(n => n.remove());
  });
  Array.from(doc.getElementsByTagName("style")).forEach(st => {
    if (/@import|url\(\s*['"]?(?!#)/i.test(st.textContent)) st.remove();
  });
  Array.from(svg.querySelectorAll("*")).concat(svg).forEach(el => {
    Array.from(el.attributes).forEach(a => {
      const n = a.name.toLowerCase(), v = a.value;
      if (n.startsWith("on")) el.removeAttribute(a.name);
      else if ((n === "href" || n === "xlink:href") && !v.trim().startsWith("#")) el.removeAttribute(a.name);
      else if (/javascript:/i.test(v)) el.removeAttribute(a.name);
      else if (/url\(\s*['"]?(?!#)/i.test(v)) el.removeAttribute(a.name);
    });
  });
  let vb = svg.getAttribute("viewBox");
  if (!vb){
    const w = parseFloat(svg.getAttribute("width")) || 800, h = parseFloat(svg.getAttribute("height")) || 500;
    vb = `0 0 ${w} ${h}`;
    svg.setAttribute("viewBox", vb);
  }
  const parts = vb.trim().split(/[\s,]+/).map(Number);
  const vw = parts[2], vh = parts[3];
  if (!(vw > 0 && vh > 0)) return null;
  svg.setAttribute("width", String(vw));
  svg.setAttribute("height", String(vh));
  return {svg: new XMLSerializer().serializeToString(svg), w: vw, h: vh};
}

function loadImg(src){
  return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
}
/* Pasa una figura a PNG. Se hace recién al descargar o copiar (versión 212): antes se dibujaban todas al abrir. */
async function rasterize(img){
  if (img.png || !img.src) return;
  if (img.kind === "upload"){ img.png = img.src; return; }
  try {
    const im = await loadImg(img.src);
    const W = 1600, H = Math.round(W * (img.h || im.naturalHeight || 3) / (img.w || im.naturalWidth || 4));
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(im, 0, 0, W, H);
    img.png = c.toDataURL("image/png");
  } catch (e) { /* queda la versión SVG */ }
}

function wrapWords(text, max, maxLines){
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  words.forEach(w => {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= max) cur += " " + w;
    else { lines.push(cur); cur = w; }
  });
  if (cur) lines.push(cur);
  if (lines.length > maxLines){
    const keep = lines.slice(0, maxLines);
    keep[maxLines - 1] = keep[maxLines - 1].replace(/\s*\S*$/, "") + "…";
    return keep;
  }
  return lines;
}
function mapaSVG(tema, items){
  const W = 800, H = 540, cx = 400, cy = 270;
  const font = 'font-family="Arial, Helvetica, sans-serif"';
  const tl = wrapWords(tema, 18, 3);
  const rx = Math.max(110, Math.max(...tl.map(l => l.length)) * 6.6 + 34), ry = 30 + tl.length * 12;
  let edges = "", nodes = "";
  const n = items.length;
  items.forEach((it, i) => {
    const ang = (-90 + i * 360 / n) * Math.PI / 180;
    let x = cx + 290 * Math.cos(ang), y = cy + 185 * Math.sin(ang);
    const lines = wrapWords(it, 20, 3);
    const bw = 190, bh = 20 + lines.length * 20;
    x = Math.min(W - bw / 2 - 10, Math.max(bw / 2 + 10, x));
    y = Math.min(H - bh / 2 - 10, Math.max(bh / 2 + 10, y));
    edges += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#93ad9f" stroke-width="2.5"/>`;
    nodes += `<rect x="${(x - bw / 2).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${bw}" height="${bh}" rx="10" fill="#eaf2ed" stroke="#1f6b52" stroke-width="2"/>`;
    lines.forEach((l, k) => {
      const ty = y - (lines.length - 1) * 10 + k * 20 + 6;
      nodes += `<text x="${x.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" ${font} font-size="16" fill="#17201c">${xmlEsc(l)}</text>`;
    });
  });
  let center = `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${ry}" fill="#1f6b52"/>`;
  tl.forEach((l, k) => {
    const ty = cy - (tl.length - 1) * 12 + k * 24 + 7;
    center += `<text x="${cx}" y="${ty}" text-anchor="middle" ${font} font-size="20" font-weight="bold" fill="#ffffff">${xmlEsc(l)}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${edges}${nodes}${center}</svg>`;
}
function itemsDeContenidos(){
  return val("contenidos").split("\n").map(l => l.replace(/^\s*(?:[-•*·]|\d+[.)])\s+/, "").replace(/\.$/, "").trim()).filter(Boolean).slice(0, 6);
}
function crearMapa(silencioso){
  const tema = val("tema");
  const items = itemsDeContenidos();
  if (!tema || items.length < 2){
    if (!silencioso) toast("Para el mapa conceptual hacen falta el tema y al menos dos contenidos.");
    return null;
  }
  const svg = mapaSVG(tema, items);
  return {id:newId(), kind:"mapa", src:svgSrc(svg), w:800, h:540, caption:"Mapa conceptual: " + tema, momento:val("img-momento") || "cierre"};
}

function kindLabelV80(img){
  if (img.kind === "ai") return "Generada con Claude: " + (TIPOS_IMG.find(t => t[0] === img.tipo) || ["", "Imagen"])[1];
  if (img.kind === "mapa") return "Mapa conceptual automático";
  return "Imagen subida";
}
function canDownload(){ return !!caps.downloads || !caps.inClaude; }
function imagesChangedV81(){ renderGallery(); renderDoc(); scheduleSave(); }
function addImage(img){
  if (IG.deMas && IG.cl && state.modo === "secuencia" && img.momento === "desarrollo" && !img.cl) img.cl = IG.cl;
  state.images.push(img);
  imagesChanged();
}
function replaceImage(id, img){
  const i = state.images.findIndex(x => x.id === id);
  if (i < 0) return addImage(img);
  img.id = id;
  img.momento = state.images[i].momento;
  if (state.images[i].tam && !img.tam) img.tam = state.images[i].tam;
  if (state.images[i].cl && !img.cl) img.cl = state.images[i].cl;
  if (state.images[i].alt && !img.alt && img.kind === state.images[i].kind) img.alt = state.images[i].alt;
  state.images[i] = img;
  imagesChanged();
}

/* Generación con Claude */
let genCtl = null;
function setGenerating(on, txt){
  $("img-status").hidden = !on;
  if (txt) $("img-status-txt").textContent = txt;
  ["img-gen"].forEach(id => { $(id).disabled = on; });
  document.querySelectorAll("[data-imgregen]").forEach(b => { b.disabled = on; });
}
/* la edad de cada año: también la usa complementos/ia-rapida.js */
function edadDeAnio(anio){ return {7:"12 a 13", 8:"13 a 14", 9:"14 a 15", 10:"15 a 16", 11:"16 a 17", 12:"17 a 18"}[anio] || ""; }
function promptImagen(tipo, detalle, momento){
  const anio = val("anio");
  const edades = edadDeAnio(anio) || "12 a 18";
  const cont = itemsDeContenidos().join("; ");
  return `Sos ilustrador de material didáctico para escuelas secundarias de Argentina. Dibujá una imagen en SVG para usar en una clase.

Datos de la clase:
- Espacio curricular: ${labelOf("materia") || "sin especificar"}
- Año: ${anio ? anioSec(anio) + " de secundaria" : "Ciclo Básico"} (estudiantes de ${edades} años)
- Tema: ${val("tema") || "sin especificar"}
${cont ? "- Contenidos: " + cont + "\n" : ""}- Tipo de imagen: ${TIPOS_DESC[tipo]}
- Qué tiene que mostrar: ${detalle || "elegí lo más útil para enseñar este tema a este grupo."}
- ${(state.modo === "proyecto" ? MOMENTO_DESC_P : MOMENTO_DESC)[momento]}

Requisitos del SVG:
- Un único elemento <svg> con xmlns="http://www.w3.org/2000/svg" y viewBox="0 0 800 500" (podés usar 800 x 600 si necesitás más alto).
- El primer elemento es un <rect> blanco que cubre todo el fondo.
- Estilo plano y limpio, como una lámina escolar: trazos de 2 a 4 px, 4 o 5 colores sobrios, contraste alto, sin degradados recargados.
- Todo el texto en español rioplatense neutro, con font-family="Arial, Helvetica, sans-serif" y tamaño mínimo 16. Ningún texto se superpone con otro ni se sale del dibujo.
- El contenido tiene que ser conceptualmente correcto para el nivel: nombres, unidades, fechas y sentido de las flechas.
- Sin <script>, <foreignObject>, <image>, enlaces, fuentes externas ni @import.

Formato de la respuesta: la primera línea es "TITULO: " seguido de un epígrafe breve para la figura (máximo 12 palabras, sin punto final). Después va el código SVG completo. No escribas nada más.`;
}
const GEN_ERR = {
  rate_limited:"Se alcanzó el límite de pedidos a Claude. Probá de nuevo en unos minutos.",
  session_expired:"Tu sesión de Claude venció. Volvé a iniciar sesión y probá de nuevo.",
  refused:"Claude no pudo dibujar esa imagen. Probá describiéndola de otra forma.",
  empty_completion:"La respuesta llegó vacía. Probá con una descripción más concreta.",
  sin_svg:"La respuesta no trajo una imagen válida. Probá de nuevo o pedí algo más simple.",
  incompleta:"La imagen salió incompleta. Pedí algo más simple."
};
const GEN_OFF = new Set(["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed"]);

async function generarConClaude(replaceId){
  if (!caps.sample || genCtl) return;
  if (!val("materia") || !val("tema")){ toast("Elegí el espacio curricular y escribí el tema antes de generar."); return; }
  const prev = replaceId ? state.images.find(x => x.id === replaceId) : null;
  const tipo = prev ? prev.tipo : val("img-tipo");
  const detalle = prev ? prev.detalle : val("img-detalle");
  const momento = prev ? prev.momento : val("img-momento");
  genCtl = new AbortController();
  setGenerating(true, "Claude está pensando la imagen. Puede tardar hasta un minuto.");
  try {
    const {text, truncated} = await caps.sample(promptImagen(tipo, detalle, momento), {
      signal: genCtl.signal,
      cache: false,
      onText: ({text}) => { $("img-status-txt").textContent = `Dibujando… (${(text.length / 1024).toFixed(1)} kB)`; }
    });
    if (truncated && !/<\/svg>/i.test(text)) throw {code:"incompleta"};
    const clean = sanitizeSVG(text);
    if (!clean) throw {code:"sin_svg"};
    const t = (text.match(/TITULO:\s*(.+)/i) || [])[1];
    const caption = (t || TIPOS_IMG.find(x => x[0] === tipo)[1] + ": " + val("tema")).replace(/<svg[\s\S]*/i, "").trim().replace(/\.$/, "");
    const img = {id:newId(), kind:"ai", tipo, detalle, momento, caption, src:svgSrc(clean.svg), w:clean.w, h:clean.h};
    if (replaceId) replaceImage(replaceId, img); else addImage(img);
    toast(replaceId ? "Listo, reemplacé la imagen." : "Imagen agregada al documento.");
  } catch (e) {
    const code = e && e.code;
    if (code === "cancelled") toast("Generación detenida.");
    else if (GEN_OFF.has(code)){
      caps.sample = null;
      updateImgHint();
      renderGallery();
      toast("Esta página no tiene permiso para usar Claude.");
    } else toast(GEN_ERR[code] || "Hubo un problema de conexión. Probá de nuevo.");
  } finally {
    genCtl = null;
    setGenerating(false);
  }
}

/* Subir */

/* Descargar */
async function descargarImagen(id){
  const img = state.images.find(x => x.id === id);
  if (!img) return;
  await rasterize(img);
  const dataUrl = img.png;
  if (!dataUrl){ toast("No se pudo preparar la imagen para descargar."); return; }
  const n = state.images.indexOf(img) + 1;
  const ext = img.kind === "upload" ? "jpg" : "png";
  const filename = `figura-${n}-${slug(img.caption)}.${ext}`;
  const [meta, b64] = dataUrl.split(",");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const blob = new Blob([bytes], {type:(meta.match(/data:([^;]+)/) || [])[1] || "image/png"});
  await guardarArchivo(filename, blob, "Imagen descargada.");
}
async function guardarArchivo(filename, blob, okMsg){
  if (caps.downloads){
    try { await caps.downloads.save({filename, data:blob}); toast(okMsg); lpDescargaOk(); return true; }
    catch (e) {
      if (e && e.code === "declined") return false;
      if (e && e.code === "rate_limited") toast("Ya hay una descarga esperando confirmación.");
      else toast("No se pudo descargar en esta vista. Probá con «Copiar con formato».");
    }
    return false;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast(okMsg);
  lpDescargaOk();
  return true;
}

function updateImgHintV91(){
  document.querySelectorAll("[data-claude-box]").forEach(el => { el.hidden = !caps.sample; });
  const gen = $("img-gen"), hint = $("img-hint");
  if (!gen) return;
  gen.hidden = !caps.sample;
  if (caps.pending) hint.textContent = "";
  else if (caps.sample) hint.textContent = "Claude dibuja la imagen a partir del tema, el año y lo que escribas. La primera vez te pide permiso; cada imagen usa tu cuota de Claude.";
  else if (caps.inClaude) hint.textContent = "Generar con Claude no está disponible en esta vista. Podés usar el mapa conceptual automático o subir tus imágenes.";
  else hint.textContent = "Para generar imágenes con Claude, usá la versión publicada en claude.ai. Acá podés hacer el mapa conceptual automático o subir tus imágenes.";
}
async function initCaps(){
  if (!caps.inClaude){ updateImgHint(); return; }
  caps.pending = true;
  updateImgHint();
  const [s, d] = await Promise.all([
    Promise.resolve().then(() => window.claude.use("sample")).catch(() => null),
    Promise.resolve().then(() => window.claude.use("downloads")).catch(() => null)
  ]);
  caps.sample = leerPref().iaOff ? null : iaEnvolver(s); caps.downloads = d; caps.pending = false;
  updateImgHint();
  renderGallery();
}

