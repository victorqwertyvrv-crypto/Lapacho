/* ============================================================
   Presentación para el aula: diapositivas, proyección y PowerPoint
   ============================================================ */
const ACC_HEX = {verde:"1F6B52", azul:"2F55A4", bordo:"8C2F39"};
function vamosA(o){ const s = sinPunto(o); return lcFirst(s); }
function modeloSlides(){
  const v = val, tema = temaVisible() || "Tema de la clase";
  const sub = [labelOf("materia"), v("curso") || anioSec(v("anio")), v("institucion")].filter(Boolean).join(" · ");
  const S = [{tipo:"portada", t:tema, sub}];
  const objs = itemsLista(v("objetivos")).slice(0, 4);
  const imgs = state.images.map((img, i) => ({img, n:i + 1}));
  if (state.modo === "proyecto"){
    if (v("pregunta")) S.push({t:"El desafío", texto:v("pregunta")});
    if (v("producto")) S.push({t:"Producto final", texto:v("producto")});
    S.push({t:"Cómo vamos a trabajar", puntos:ETAPAS.map((e, i) => `${i + 1}. ${e.t}`)});
    S.push({t:"Roles del equipo", puntos:["Facilitador: organiza y cuida los tiempos.", "Secretario: registra en el diario de equipo.", "Portavoz: comunica los avances.", "Investigador: busca y verifica la información."]});
    const crit = parseRubrica(v("rubrica")).rows.map(r => r[0]).slice(0, 6);
    if (crit.length) S.push({t:"Cómo nos van a evaluar", puntos:crit});
  } else if (state.modo === "secuencia"){
    if (objs.length) S.push({t:"¿Qué vamos a aprender?", lead:"Vamos a:", puntos:objs.map(vamosA)});
    const N = +v("nclases") || 5;
    S.push({t:"Recorrido", puntos:Array.from({length:N}, (_, i) => `Clase ${i + 1}: ${v(`sc${i + 1}_t`) || "…"}`)});
    for (let n = 1; n <= N; n++){
      S.push({t:`Clase ${n}` + (v(`sc${n}_t`) ? `: ${v(`sc${n}_t`)}` : ""), puntos:consignasClase({t:v(`sc${n}_t`), e:v(`sc${n}_e`)}, n, N, v("tema") || "el tema")});
    }
  } else {
    if (objs.length) S.push({t:"¿Qué vamos a aprender?", lead:"Vamos a:", puntos:objs.map(vamosA)});
    const qs = consignasDe(v("ficha"));
    if (qs.length) S.push({t:"Para empezar", texto:qs[0].replace(/^Para empezar:\s*/i, "").replace(/^./, c => c.toUpperCase())});
    for (let i = 1; i < Math.max(1, qs.length - 1); i += 2) S.push({t:"Actividades", puntos:qs.slice(i, Math.min(i + 2, qs.length - 1)), num:i});
    if (qs.length > 1) S.push({t:"Para cerrar", texto:qs[qs.length - 1].replace(/^Para cerrar:\s*/i, "").replace(/^./, c => c.toUpperCase())});
  }
  imgs.forEach(f => S.splice(Math.min(S.length, 2), 0, {t:f.img.caption || `Figura ${f.n}`, img:f.img}));
  const tk = consignasDe(v("ticket"));
  if (state.modo !== "proyecto" && listaCSV("instsel", INST_DEF).includes("ticket") && tk.length) S.push({t:"Ticket de salida", puntos:tk});
  return S;
}
function slideHTML(s, i, total){
  const body = s.tipo === "portada" ? `<div class="sl-portada"><h3>${esc(s.t)}</h3>${s.sub ? `<p>${esc(s.sub)}</p>` : ""}</div>`
    : `<h3>${esc(s.t)}</h3>` + (s.img ? `<div class="sl-img"><img src="${esc(s.img.src)}" alt="${esc(s.t)}"></div>`
      : (s.lead ? `<p class="sl-lead">${esc(s.lead)}</p>` : "") + (s.texto ? `<p class="sl-texto">${esc(s.texto)}</p>` : "") +
        (s.puntos ? `<ul>${s.puntos.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""));
  return `<div class="slide" data-n="${i + 1}"><div class="sl-in">${body}</div><span class="sl-num">${i + 1} / ${total}</span></div>`;
}
function slidesHTML(){
  const S = modeloSlides();
  return `<div class="slides">${S.map((s, i) => slideHTML(s, i, S.length)).join("")}</div>`;
}
let proyI = 0;
function proyectar(){
  const S = modeloSlides();
  const ov = $("proy");
  proyI = 0;
  const pintar = () => { $("proy-slide").innerHTML = slideHTML(S[proyI], proyI, S.length); $("proy-prev").disabled = proyI === 0; $("proy-next").disabled = proyI === S.length - 1; };
  ov._pintar = pintar; ov._total = S.length;
  ov.hidden = false;
  pintar();
  try { if (ov.requestFullscreen) ov.requestFullscreen().catch(() => {}); } catch (e) { logSilencioso(e); }
  $("proy-next").focus();
}
function moverProy(d){
  const ov = $("proy");
  if (ov.hidden) return;
  proyI = Math.max(0, Math.min(ov._total - 1, proyI + d));
  ov._pintar();
}
function cerrarProy(){
  const ov = $("proy");
  ov.hidden = true;
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { logSilencioso(e); }
}
async function pptxArchivos(){
  const S = modeloSlides();
  const acc = ACC_HEX[state.accent] || ACC_HEX.verde;
  const NS = `xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"`;
  const R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const x = t => xmlEsc(String(t)).replace(/'/g, "&apos;");
  const CX = 12192000, CY = 6858000;
  const grp = `<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>`;
  let sid = 10;
  const rect = (x0, y0, w, h, color) => `<p:sp><p:nvSpPr><p:cNvPr id="${++sid}" name="Forma ${sid}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x0}" y="${y0}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${color}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr></p:sp>`;
  const run = (t, sz, o = {}) => `<a:r><a:rPr lang="es-AR" sz="${sz}"${o.b ? ' b="1"' : ""}${o.i ? ' i="1"' : ""} dirty="0"><a:solidFill><a:srgbClr val="${o.color || "1C1D1B"}"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${x(t)}</a:t></a:r>`;
  const par = (t, sz, o = {}) => `<a:p><a:pPr${o.bullet ? ' marL="342900" indent="-342900"' : ""}${o.algn ? ` algn="${o.algn}"` : ""}><a:spcBef><a:spcPts val="${o.bullet ? 900 : 0}"/></a:spcBef>${o.bullet ? `<a:buClr><a:srgbClr val="${esc(acc)}"/></a:buClr><a:buFont typeface="Arial"/><a:buChar char="•"/>` : "<a:buNone/>"}</a:pPr>${run(t, sz, o)}</a:p>`;
  const caja = (x0, y0, w, h, paras, anchor = "t") => `<p:sp><p:nvSpPr><p:cNvPr id="${++sid}" name="Texto ${sid}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x0}" y="${y0}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr><p:txBody><a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0" anchor="${anchor}"><a:normAutofit/></a:bodyPr><a:lstStyle/>${paras}</p:txBody></p:sp>`;
  const media = [], slides = [];
  for (let i = 0; i < S.length; i++){
    const s = S[i];
    sid = 10;
    let sp = "", rels = `<Relationship Id="rId1" Type="${R}/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>`;
    if (s.tipo === "portada"){
      sp += rect(0, 0, CX, CY, "F4F6F5") + rect(0, 0, 300000, CY, acc);
      sp += caja(1000000, 2000000, 10200000, 1900000, par(s.t, s.t.length > 60 ? 4000 : 4800, {b:true}), "b");
      if (s.sub) sp += caja(1000000, 4100000, 10200000, 900000, par(s.sub, 2200, {color:"555555"}));
    } else {
      sp += rect(0, 0, CX, 180000, acc);
      sp += caja(700000, 480000, 10800000, 1000000, par(s.t, s.t.length > 50 ? 3000 : 3600, {b:true}), "b");
      if (s.img){
        const d = await imgBytes(s.img);
        if (d){
          const n = media.length + 1;
          media.push({name:`ppt/media/imagen${n}.${d.ext}`, data:d.bytes});
          rels += `<Relationship Id="rId2" Type="${R}/image" Target="../media/imagen${n}.${d.ext}"/>`;
          const maxW = 10800000, maxH = 4900000, ratio = (s.img.w || 4) / (s.img.h || 3);
          let w = maxW, h = Math.round(w / ratio); if (h > maxH){ h = maxH; w = Math.round(h * ratio); }
          sp += `<p:pic><p:nvPicPr><p:cNvPr id="${++sid}" name="Imagen"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="${Math.round((CX - w) / 2)}" y="1650000"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
        }
      } else {
        let paras = "";
        const total = (s.texto || "").length + (s.puntos || []).join(" ").length;
        const sz = total > 420 ? 2000 : total > 260 ? 2400 : 2800;
        if (s.lead) paras += par(s.lead, sz, {i:true, color:"555555"});
        if (s.texto) paras += par(s.texto, total > 200 ? 2800 : 3200);
        (s.puntos || []).forEach(p => { paras += par(p, sz, {bullet:true}); });
        sp += caja(700000, 1700000, 10800000, 4700000, paras || par(" ", 2000));
      }
    }
    sp += caja(10600000, 6400000, 1000000, 300000, par(`${i + 1}`, 1200, {color:"888888", algn:"r"}));
    slides.push({xml:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sld ${NS}><p:cSld><p:spTree>${grp}${sp}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`,
      rels:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}</Relationships>`});
  }
  const tema = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Planificador"><a:themeElements><a:clrScheme name="Planificador"><a:dk1><a:srgbClr val="1C1D1B"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="2B3A33"/></a:dk2><a:lt2><a:srgbClr val="EEF2F0"/></a:lt2><a:accent1><a:srgbClr val="${esc(acc)}"/></a:accent1><a:accent2><a:srgbClr val="2F55A4"/></a:accent2><a:accent3><a:srgbClr val="8C2F39"/></a:accent3><a:accent4><a:srgbClr val="B8860B"/></a:accent4><a:accent5><a:srgbClr val="5A6761"/></a:accent5><a:accent6><a:srgbClr val="3D7D9A"/></a:accent6><a:hlink><a:srgbClr val="2F55A4"/></a:hlink><a:folHlink><a:srgbClr val="6B4C9A"/></a:folHlink></a:clrScheme><a:fontScheme name="Planificador"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Planificador"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`;
  const master = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sldMaster ${NS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>${grp}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr><a:defRPr sz="3600"/></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr><a:defRPr sz="2400"/></a:lvl1pPr></p:bodyStyle><p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>`;
  const layout = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sldLayout ${NS} type="blank" preserve="1"><p:cSld name="En blanco"><p:spTree>${grp}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
  const pres = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:presentation ${NS} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rIdS${i + 1}"/>`).join("")}</p:sldIdLst><p:sldSz cx="${CX}" cy="${CY}"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:defaultTextStyle></p:presentation>`;
  const presRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/slideMaster" Target="slideMasters/slideMaster1.xml"/>${slides.map((_, i) => `<Relationship Id="rIdS${i + 1}" Type="${R}/slide" Target="slides/slide${i + 1}.xml"/>`).join("")}<Relationship Id="rIdT" Type="${R}/theme" Target="theme/theme1.xml"/><Relationship Id="rIdP" Type="${R}/presProps" Target="presProps.xml"/><Relationship Id="rIdV" Type="${R}/viewProps" Target="viewProps.xml"/><Relationship Id="rIdTS" Type="${R}/tableStyles" Target="tableStyles.xml"/></Relationships>`;
  const CT = "application/vnd.openxmlformats-officedocument.presentationml";
  const tipos = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/ppt/presentation.xml" ContentType="${CT}.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="${CT}.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="${CT}.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/ppt/presProps.xml" ContentType="${CT}.presProps+xml"/><Override PartName="/ppt/viewProps.xml" ContentType="${CT}.viewProps+xml"/><Override PartName="/ppt/tableStyles.xml" ContentType="${CT}.tableStyles+xml"/>${slides.map((_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="${CT}.slide+xml"/>`).join("")}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`;
  const core = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${x(S[0].t)}</dc:title><dc:creator>${x(val("docente") || "")}</dc:creator><dc:language>es-AR</dc:language></cp:coreProperties>`;
  const rel1 = (target, type) => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${target}</Relationships>`;
  return [
    {name:"[Content_Types].xml", data:tipos},
    {name:"_rels/.rels", data:rel1(`<Relationship Id="rId1" Type="${R}/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>`)},
    {name:"docProps/core.xml", data:core},
    {name:"ppt/presentation.xml", data:pres},
    {name:"ppt/_rels/presentation.xml.rels", data:presRels},
    {name:"ppt/presProps.xml", data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:presentationPr ${NS}/>`},
    {name:"ppt/viewProps.xml", data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:viewPr ${NS}><p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr><p:gridSpacing cx="76200" cy="76200"/></p:viewPr>`},
    {name:"ppt/tableStyles.xml", data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>`},
    {name:"ppt/slideMasters/slideMaster1.xml", data:master},
    {name:"ppt/slideMasters/_rels/slideMaster1.xml.rels", data:rel1(`<Relationship Id="rId1" Type="${R}/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="${R}/theme" Target="../theme/theme1.xml"/>`)},
    {name:"ppt/slideLayouts/slideLayout1.xml", data:layout},
    {name:"ppt/slideLayouts/_rels/slideLayout1.xml.rels", data:rel1(`<Relationship Id="rId1" Type="${R}/slideMaster" Target="../slideMasters/slideMaster1.xml"/>`)},
    {name:"ppt/theme/theme1.xml", data:tema},
    ...slides.flatMap((s, i) => [{name:`ppt/slides/slide${i + 1}.xml`, data:s.xml}, {name:`ppt/slides/_rels/slide${i + 1}.xml.rels`, data:s.rels}]),
    ...media
  ];
}

/* ============================================================
   PDF (jsPDF, se carga solo cuando se pide)
   ============================================================ */
let jsPDFCarga = null;
function cargarJsPDF(){
  if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
  /* Si la librería viene incluida en la página (versión sin conexión), se activa acá, sin red */
  try {
    const inc = document.getElementById("jspdf-lib");
    if (inc && inc.textContent.length > 1000){
      const sc = document.createElement("script"); sc.textContent = inc.textContent;
      document.head.appendChild(sc); sc.remove();
      if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
    }
  } catch (e) { logSilencioso(e); }
  if (!jsPDFCarga) jsPDFCarga = new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = urlLib131("jspdf-lib") || "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    sc.onload = () => (window.jspdf && window.jspdf.jsPDF) ? res(window.jspdf.jsPDF) : rej(new Error("jspdf"));
    sc.onerror = () => { jsPDFCarga = null; rej(new Error("red")); };
    document.head.appendChild(sc);
  });
  return jsPDFCarga;
}
const PDF_MAP = {"≥":">=", "≤":"<=", "−":"–", "→":"->", "↑":"", "↓":"", "☐":"[  ]", "☑":"[x]", "☒":"[x]", "✓":"[x]"};
const pdfTxt = s => pdfTxt2(s);
async function jpegDe(src){
  try {
    const im = await loadImg(src);
    const c = document.createElement("canvas");
    c.width = im.naturalWidth || 1200; c.height = im.naturalHeight || 900;
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
    return {data:c.toDataURL("image/jpeg", 0.88), w:c.width, h:c.height};
  } catch (e) { return null; }
}
/* renglones de opciones («a) …», «B) …»): van en la misma hoja que su pregunta */
const RX_OPCION = /^\s*(?:[-•*]\s+)?(?:[a-hA-H]\)|☐|☑)\s/;
function lineasOps(body){
  const L = String(body || "").split("\n").map(l => l.trim()).filter(Boolean);
  return L.length >= 2 && L.length <= 9 && L.filter(l => RX_OPCION.test(l)).length >= L.length - 1 ? L : null;
}
async function pdfDeV121(M, forzarEn){
  const J = await cargarJsPDF();
  const APA = !!M.apaisado;
  const doc = new J({unit:"pt", format:"a4", orientation:APA ? "landscape" : "portrait"});
  const W = APA ? 841.89 : 595.28, H = APA ? 595.28 : 841.89, MX = 64, MY = 60, CW = W - 2 * MX;
  const ACC = accRgb147(), ACC_T = tinte147(ACC, 0.88);
  const F = state.docFont === "sans" ? "helvetica" : "times";
  let y = MY, U = 0, orfana = false, uFirmas = 0, uPag = 0;
  { const ap = doc.addPage.bind(doc); doc.addPage = (...a) => { uPag = U; return ap(...a); }; }
  const UH = new Set();
  const need = h => { if (y + h > H - MY){ doc.addPage(); y = MY; } };
  const txt = (s, o = {}) => {
    const size = o.size || 10.5, lh = size * (o.lh || 1.38), ind = o.ind || 0;
    doc.setFont(F, o.style || "normal"); doc.setFontSize(size);
    const col = o.color || [28, 29, 27]; doc.setTextColor(col[0], col[1], col[2]);
    const lines = doc.splitTextToSize(pdfTxt(s), CW - ind);
    lines.forEach((ln, i) => {
      U++; if (forzarEn && U === forzarEn && y > MY){ doc.addPage(); y = MY; }
      if (lines.length >= 2 && (i === 0 || i === lines.length - 2) && y > MY && y + 2 * lh > H - MY){ doc.addPage(); y = MY; }
      need(lh);
      if (i === 0 && o.bullet){ doc.setFillColor(ACC[0], ACC[1], ACC[2]); doc.circle(MX + ind - 8, y + size * 0.62, 1.4, "F"); }
      if (o.align === "center") doc.text(ln, MX + CW / 2, y + size * 0.85, {align:"center"});
      else if (o.align === "right") doc.text(ln, MX + CW, y + size * 0.85, {align:"right"});
      else doc.text(ln, MX + ind, y + size * 0.85);
      y += lh;
    });
    y += o.after == null ? 3 : o.after;
  };
  /* alto que va a ocupar un texto, para no separar un título de lo que sigue */
  const alto = (s, size, style) => { doc.setFont(F, style || "normal"); doc.setFontSize(size || 10.5); return doc.splitTextToSize(pdfTxt(s), CW).length * (size || 10.5) * 1.38 + 3; };
  const altoOps = body => { const L = lineasOps(body); return L ? L.reduce((a, l) => a + alto(l), 0) : 0; };
  /* un bloque que entra en media hoja no se parte: pasa entero a la siguiente */
  const junto = (h, min) => need(h <= (H - 2 * MY) * 0.5 ? h : min);
  const bloque = (body, falta) => {
    if (!body){ txt(`[${falta || "Completar"}]`, {color:[150, 110, 0]}); return; }
    const LB = body.split("\n").map(l => l.trim()).filter(Boolean);
    LB.forEach((l, li) => {
      if (li < LB.length - 1){ const e0 = etiquetaDoc(l); if (e0 && !e0[1]) need(48); }
      const m = l.match(/^(?:[-•*·]|\d+[.)])\s+(.*)$/);
      const nm = l.match(/^(\d+)[.)]\s+/);
      if (m) txt(nm ? `${nm[1]}. ${m[1]}` : m[1], {ind:14, bullet:!nm, after:2}); else { const et = etiquetaDoc(l); txt(l, et && !et[1] ? {style:"bold", after:2} : {}); }
    });
  };
  const tabla = (head, rows, wIn, medir) => {
    const n = head.length;
    const base = wIn && wIn.length === n ? wIn : n === 2 ? [1500, 7570] : n === 3 ? [3500, 1500, 4070] : [n >= 5 ? 2470 : 1900, ...Array(n - 1).fill(1)];
    const sum = base.reduce((a, b) => a + b, 0);
    let ws = base.map(b => b / sum * CW);
    if (!(wIn && wIn.length === n) && n > 3){ const f = (n >= 5 ? 2470 : 1900) / 9070 * CW; ws = [f, ...Array(n - 1).fill((CW - f) / (n - 1))]; }
    const size = n >= 8 ? 8.2 : 8.8, lh = size * 1.3, pad = 4;
    const fila = (cells, hdr) => {
      doc.setFont(F, hdr ? "bold" : "normal"); doc.setFontSize(size);
      const ls = cells.map((c, i) => doc.splitTextToSize(pdfTxt(c || ""), ws[i] - 2 * pad));
      const h = Math.max(...ls.map(l => l.length), 1) * lh + 2 * pad;
      return {ls, h, hdr};
    };
    const dibujar = (f) => {
      let x0 = MX;
      if (f.hdr){ doc.setFillColor(ACC_T[0], ACC_T[1], ACC_T[2]); doc.rect(MX, y, CW, f.h, "F"); }
      else if (f.z){ doc.setFillColor(246, 248, 247); doc.rect(MX, y, ws.reduce((a, b) => a + b, 0), f.h, "F"); }
      doc.setDrawColor(191, 199, 195); doc.setLineWidth(0.5);
      f.ls.forEach((l, i) => {
        doc.rect(x0, y, ws[i], f.h);
        doc.setTextColor(28, 29, 27); doc.setFont(F, f.hdr ? "bold" : "normal"); doc.setFontSize(size);
        l.forEach((ln, k) => doc.text(ln, x0 + pad, y + pad + size * 0.85 + k * lh));
        x0 += ws[i];
      });
      y += f.h;
    };
    const fh = fila(head, true);
    const filas = rows.map((r, ri) => { const f = fila(head.map((_, i) => r[i] || ""), false); f.z = ri % 2 === 1; return f; });
    const alto = fh.h + filas.reduce((a, f) => a + f.h, 0);
    if (medir) return {alto, n:filas.length, fh:fh.h};
    if (filas.length <= 15 && alto <= (H - 2 * MY) * 0.55 && y + alto > H - MY && y > MY + 60){ doc.addPage(); y = MY; }
    need(fh.h + 20); dibujar(fh);
    filas.forEach(f => { U++; if ((forzarEn && U === forzarEn && y > MY) || y + f.h > H - MY){ doc.addPage(); y = MY; dibujar(fh); } dibujar(f); });
    y += 8;
  };
  const figura = async ({img, n}) => {
    if (!img.png && state.images.includes(img)) await rasterize(img);
    const j = await jpegDe(img.png || img.src);
    const cap = `Figura ${n}. ${img.caption || ""}`.trim();
    if (!j){ txt(`[${cap}]`); return; }
    let w = Math.min(CW * 0.8, 380) * figFrac(img), h = w * j.h / j.w;
    if (h > 300){ h = 300; w = h * j.w / j.h; }
    need(h + 24);
    doc.addImage(j.data, "JPEG", MX + (CW - w) / 2, y, w, h);
    y += h + 4;
    txt(cap, {size:8.8, color:[90, 90, 90], align:"center", after:8});
  };
  const lineas = n => { doc.setDrawColor(160, 160, 160); doc.setLineWidth(0.5); for (let i = 0; i < n; i++){ need(22); y += 20; doc.line(MX, y, MX + CW, y); } y += 10; };
  // encabezado
  const E = state.enc || {};
  if (E.logo || E.texto){
    let tx = MX;
    if (E.logo){ const j = await jpegDe(E.logo); if (j){ const h = 40, w = h * j.w / j.h; doc.addImage(j.data, "JPEG", MX, y, w, h); tx = MX + w + 10; } }
    doc.setFont(F, "normal"); doc.setFontSize(8.8); doc.setTextColor(90, 90, 90);
    (E.texto || "").split("\n").filter(Boolean).forEach((l, i) => doc.text(pdfTxt(l), tx, y + 14 + i * 12));
    y += 48; doc.setDrawColor(210, 215, 212); doc.line(MX, y, MX + CW, y); y += 12;
  }
  txt((M.inst || "[Institución]").toUpperCase(), {size:8.5, color:[90, 90, 90], after:4});
  txt(M.titulo, {size:18, style:"bold", after:2});
  txt(M.subtitulo || `[${M.faltaSub}]`, {size:12.5, after:8});
  doc.setDrawColor(ACC[0], ACC[1], ACC[2]); doc.setLineWidth(1.6); doc.line(MX, y, MX + CW, y); y += 6;
  doc.setDrawColor(210, 215, 212); doc.setLineWidth(0.5);
  M.datos.forEach(([k, v]) => {
    doc.setFontSize(9.5);
    const ls = doc.splitTextToSize(pdfTxt(v || "[Completar]"), CW * 0.62);
    const h = ls.length * 13 + 8;
    need(h);
    doc.setFont(F, "bold"); doc.setTextColor(90, 90, 90); doc.text(pdfTxt(k), MX, y + 12);
    doc.setFont(F, "normal"); doc.setTextColor(28, 29, 27); ls.forEach((l, i) => doc.text(l, MX + CW * 0.36, y + 12 + i * 13));
    y += h; doc.line(MX, y, MX + CW, y);
  });
  y += 14;
  for (const sec of M.secs){
    if (sec.pageBreak){ doc.addPage(); y = MY; }
    need(sec.sinH ? 16 : 58);
    if (sec.h && !sec.sinH && !sec.sub && !sec.table && (lineasOps(sec.body) || sec.lineas)) junto(alto(sec.h, 11.8, "bold") + 4 + (sec.lineas && sec.body ? alto(sec.body) : altoOps(sec.body)) + (sec.lineas ? sec.lineas * 20 + 10 : 0), 58);
    if (sec.table && sec.h && !sec.sinH){ const m = tabla(sec.table.head, sec.table.rows, sec.table.w, true); const corta = m.n <= 15 && m.alto <= (H - 2 * MY) * 0.55; need(24 + (sec.lead ? 18 : 0) + (corta ? m.alto : m.fh + 40)); }
    if (sec.h && !sec.sinH){ UH.add(U + 1); txt(sec.h, {size:11.8, style:"bold", color:ACC, after:4}); }
    if (sec.sub && sec.sub[0] && sec.sub[0].lineas && sec.lead){ const s0 = sec.sub[0]; if (y + alto(sec.lead) + alto(s0.h, 10.5, "bold") + (s0.body ? alto(s0.body) : 0) + s0.lineas * 20 + 10 > H - MY && y > MY + 60){ doc.addPage(); y = MY; } }
    if (sec.lead) txt(sec.lead, {style:"italic"});
    if (sec.table) tabla(sec.table.head, sec.table.rows, sec.table.w);
    if (sec.onlyFigs){ for (const f of sec.figs || []) await figura(f); }
    else if (sec.tableOnly) {}
    else if (sec.quote) txt(sec.body || "[Completar]", {size:12, style:"italic", after:8});
    else if (sec.sub){
      for (const sb of sec.sub){
        const hT = sb.h ? alto(sb.h, 10.5, "bold") : 0;
        if (sb.lineas) junto(hT + (sb.body ? alto(sb.body) + 6 : 0) + sb.lineas * 20 + 10, hT + 70);
        else if (lineasOps(sb.body)) junto(hT + altoOps(sb.body), hT + 30);
        else if (sb.sigue){ const q = sec.sub[sec.sub.indexOf(sb) + 1]; if (q) junto(hT + alto(sb.body || "") + 6 + alto(q.h || "", 10.5, "bold") + (q.body ? alto(q.body) + 6 : 0) + (q.lineas || 0) * 20 + 14, hT + 90); }
        else need(sb.h ? hT + 30 : 16);
        if (sb.h){ UH.add(U + 1); txt(sb.h, {size:10.5, style:"bold", after:3}); }
        if ("rubrica" in sb){ const {head, rows} = parseRubrica(sb.rubrica); if (rows.length) tabla(head, rows); else txt("[Completar la rúbrica]"); }
        else {
          if (sb.body || (!sb.lineas && sb.h)) bloque(sb.body, sb.falta);
          if (sb.lineas) lineas(sb.lineas);
          for (const f of sb.figs || []) await figura(f);
        }
      }
    } else if (sec.der || sec.ref){
      (sec.body || "").split("\n").filter(l => l.trim()).forEach(l => txt(l, sec.der ? {align:"right"} : {style:"bold"}));
    } else {
      if (sec.body || !(sec.lineas || sec.links && sec.links.length)) bloque(sec.body, sec.falta);
      if (sec.lineas) lineas(sec.lineas);
      (sec.links || []).forEach(c => txt(`${c.f}. ${c.t}. ${c.u}`, {ind:14, bullet:true, after:2}));
    }
    y += sec.sinH ? 4 : 6;
  }
  if (M.firmas){
    const wf = CW / 2 - 20;
    M.firmas.forEach(([n, r], j) => {
      const i = j % 2;
      if (i === 0){ const pg0 = doc.getNumberOfPages(); if (j === 0) uFirmas = U; need(j === 0 ? 90 + 80 * (Math.ceil(M.firmas.length / 2) - 1) : 90); if (j === 0 && doc.getNumberOfPages() > pg0) orfana = true; y += j ? 50 : 60; }
      const x0 = MX + i * (wf + 40);
      doc.setDrawColor(40, 40, 40); doc.line(x0, y, x0 + wf, y);
      doc.setFont(F, "normal"); doc.setFontSize(9.5); doc.setTextColor(28, 29, 27);
      doc.text(pdfTxt(n || ""), x0 + wf / 2, y + 13, {align:"center"});
      doc.setTextColor(90, 90, 90); doc.setFontSize(8.5); doc.text(pdfTxt(r), x0 + wf / 2, y + 25, {align:"center"});
    });
  }
  if (orfana && !forzarEn && uFirmas > 2){ let k = uFirmas - 1; while (k > 2 && UH.has(k - 1)) k--; return pdfDeV121(M, k); }
  if (!M.firmas && !forzarEn && doc.getNumberOfPages() > 1 && uPag > 3 && U - uPag + 1 <= 1){ let k = U - 1; while (k > 2 && UH.has(k - 1)) k--; return pdfDeV121(M, k); }
  pdfDeV121.info = {orfana, forzado:forzarEn || 0, solaUltima:!M.firmas && doc.getNumberOfPages() > 1 && U - uPag + 1 <= 1};
  const np = doc.getNumberOfPages();
  const pieT = pdfTxt(piePdf(M));
  for (let i = 1; i <= np; i++){ doc.setPage(i); doc.setDrawColor(210, 215, 212); doc.setLineWidth(0.5); doc.line(MX, H - 46, MX + CW, H - 46); doc.setFont(F, "normal"); doc.setFontSize(8); doc.setTextColor(120, 120, 120); doc.text(doc.splitTextToSize(pieT, CW - 90)[0] || "", MX, H - 32); doc.text(`Página ${i} de ${np}`, W - MX, H - 32, {align:"right"}); }
  return doc.output("blob");
}
async function descargarPDFV64(){
  const btn = $("btn-pdf");
  if (btn.disabled) return;
  btn.disabled = true; const t0 = btn.textContent; btn.textContent = "Preparando…";
  try {
    await Promise.all(state.images.map(rasterize));
    const M = modeloActual();
    const blob = await pdfDe(M);
    const pref = {ficha:"ficha", inst:"instrumentos", registro:"registro", libreto:"libreto"}[vistaEfectiva()] || state.modo;
    await guardarArchivo(`${pref}-${slug(M.subtitulo || "planificacion")}.pdf`, blob, "PDF descargado.");
  } catch (e) {
    toast(e && e.message === "red" ? "No se pudo cargar el generador de PDF (hace falta conexión). Probá con «Descargar Word»." : "No se pudo armar el PDF. Probá con «Descargar Word».");
  } finally { btn.disabled = false; btn.textContent = t0; }
}
async function descargarPPTX(){
  const btn = $("btn-docx");
  btn.disabled = true; const t0 = btn.textContent; btn.textContent = "Preparando…";
  try {
    await Promise.all(state.images.map(rasterize));
    const blob = zipStore(await pptxArchivos());
    const b2 = new Blob([blob], {type:"application/vnd.openxmlformats-officedocument.presentationml.presentation"});
    await guardarArchivo(`presentacion-${slug(temaVisible() || "clase")}.pptx`, b2, "Presentación descargada.");
  } catch (e) { toast("No se pudo armar la presentación."); }
  finally { btn.disabled = false; btn.textContent = t0; }
}

/* ============================================================
   Planilla de seguimiento del curso (local, por planificación)
   ============================================================ */
const esNum = v => v !== "" && v != null && !isNaN(parseFloat(String(v).replace(",", ".")));
const state = {tabs:{}, condSel:0, infSel:0, ppiSel:"", rutFiltro:"todas", opcAbiertas:false, edited:{}, saberesSel:null, saberesKey:"", lastAuto:[], lista:[], accent:"verde", docFont:"serif", example:false, images:[], recursos:[], catAll:false, modo:"clase", integra:[], planea:"", plAll:false, plNombre:"", plTema:"", planId:"", libBorrados:{}, vista:"plan", zoom:1, contraste:false, enc:{logo:"", texto:"", w:0, h:0}};
const caps = {sample:null, downloads:null, inClaude: !!(window.claude && window.claude.use)};

/* ============================================================
   Construcción del formulario
   ============================================================ */
function fieldHTML(f){
  if (f.type === "saberes"){
    return `<div class="f full">
      <div class="f-head"><span class="lbl" id="saberes-lbl">Saberes del diseño curricular</span></div>
      <p class="hint" id="saberes-hint"></p>
      <div class="chips" id="saberes" role="group" aria-labelledby="saberes-lbl"></div>
    </div>`;
  }
  if (f.type === "timehint") return `<p class="timehint" id="timehint" hidden></p>`;
  if (f.type === "napsel") return `<div class="f full"><div class="f-head"><span class="lbl" id="nap-lbl">Núcleos de Aprendizajes Prioritarios (NAP)</span></div><div id="nap-box" role="group" aria-labelledby="nap-lbl"></div></div>`;
  if (f.type === "libreto") return `<div class="f full lb-entrada" data-solo="${esc(f.solo)}"><button type="button" class="btn btn-sm" data-abrirlb>¿Tenés un libreto o cuadernillo? Armá las clases desde el texto</button></div>`;
  if (f.type === "etapahint") return `<p class="timehint" id="etapahint"></p>`;
  if (f.type === "sechint") return `<p class="timehint" id="sechint"></p>`;
  const soloA = f.solo ? ` data-solo="${esc(f.solo)}"` : "";
  if (f.type === "nota"){
    return `<div class="nota full"${soloA}><p class="timehint" id="${esc(f.id)}"></p>${f.vista ? `<button type="button" class="btn btn-sm" data-vervista="${esc(f.vista)}">Ver en el documento</button>` : ""}</div>`;
  }
  if (f.type === "dias"){
    return `<div class="f full"${soloA}><div class="f-head"><span class="lbl" id="dias-lbl">${esc(f.label)}</span></div><input type="hidden" id="dias">
      <div class="chips chips-row" role="group" aria-labelledby="dias-lbl">${[[1,"Lunes"],[2,"Martes"],[3,"Miércoles"],[4,"Jueves"],[5,"Viernes"]].map(([n, l]) => `<button type="button" class="chip chip-sm" data-dia="${n}" aria-pressed="false">${l}</button>`).join("")}</div>
      <p class="hint">Con la fecha de inicio y los días de clase se calcula la fecha de cada clase, salteando feriados y el receso.</p></div>`;
  }
  if (f.type === "instsel" || f.type === "transv"){
    const ops = f.type === "instsel" ? [["rubrica","Rúbrica"],["rubricaest","Rúbrica para estudiantes"],["cotejo","Lista de cotejo"],["escala","Escala de valoración"],["obs","Registro de observación"],["ticket","Ticket de salida"]] : [["esi","Educación Sexual Integral"],["eai","Educación Ambiental Integral"],["edig","Educación digital e IA"]];
    const lbl = f.type === "instsel" ? "Instrumentos que vas a usar" : "Ejes que se trabajan en esta planificación";
    return `<div class="f full"><div class="f-head"><span class="lbl" id="${esc(f.id)}-lbl">${lbl}</span></div><input type="hidden" id="${esc(f.id)}">
      <div class="chips chips-row" role="group" aria-labelledby="${esc(f.id)}-lbl">${ops.map(([v, l]) => `<button type="button" class="chip chip-sm" data-${f.type}="${v}" aria-pressed="false">${l}</button>`).join("")}</div></div>`;
  }
  if (f.type === "claude"){
    return `<div class="f full claude-row" data-claude-box${soloA} hidden><div class="claude-in"><button type="button" class="btn btn-sm" data-claude="${esc(f.acc)}">${esc(f.label)}</button><span class="hint" id="cl-st-${esc(f.acc)}" role="status"></span></div></div>`;
  }
  if (f.type === "unidad"){
    return `<div class="scl" data-uni="${esc(f.n)}"><div class="scl-head"><b>Unidad ${f.n}</b><button type="button" class="linkbtn" data-uniabrir="${esc(f.n)}" id="uni-b-${esc(f.n)}">Planificar esta unidad</button></div><div class="sec-body sub-grid">${f.sub.map(fieldHTML).join("")}</div></div>`;
  }
  if (f.type === "formato"){
    return `<div class="f full"><p class="hint">Elegí qué secciones van en la planificación de <b id="fmt-modo"></b> y en qué orden. Queda guardado en este navegador como plantilla para tus próximas planificaciones de ese tipo.</p>
      <div class="fmt-list" id="fmt-list"></div><div><button type="button" class="linkbtn" id="fmt-reset">Volver al formato original</button></div></div>`;
  }
  if (f.type === "encabezado"){
    return `<div class="f full enc"><div class="f-head"><span class="lbl">Encabezado institucional (opcional)</span><span class="tag">Se guarda para todas tus planificaciones</span></div>
      <div class="enc-row"><div class="enc-logo" id="enc-logo-box"></div><div class="enc-btns"><button type="button" class="btn btn-sm" id="enc-subir">Subir logo</button><button type="button" class="linkbtn" id="enc-quitar" hidden>Quitar logo</button><input type="file" id="enc-file" accept="image/*" hidden></div></div>
      <label class="sr-only" for="enc-texto">Texto del encabezado</label><textarea id="enc-texto" class="ta-sm" rows="2" placeholder="Ej.: Ministerio de Educación · Provincia de Tucumán"></textarea></div>`;
  }
  if (f.type === "clasesec"){
    return `<div class="scl" data-scl="${esc(f.n)}"><div class="scl-head"><b id="scl-h-${esc(f.n)}">Clase ${f.n}</b><button type="button" class="linkbtn" data-sclabrir="${esc(f.n)}">Planificar esta clase en detalle</button></div>${f.sub.map(fieldHTML).join("")}</div>`;
  }
  if (f.type === "planea"){
    return `<div class="f full">
      <div class="f-head"><span class="lbl" id="pl-lbl">Proyectos PLaNEA para usar como base</span><span class="tag" id="pl-count"></span></div>
      <p class="hint" id="pl-hint"></p>
      <div class="pl-list" id="pl-list" role="group" aria-labelledby="pl-lbl"></div>
      <button type="button" class="linkbtn" id="pl-more" hidden></button>
    </div>`;
  }
  if (f.type === "integra2"){
    return `<div class="f full"><div class="f-head"><span class="lbl" id="integra-b-lbl">Espacios curriculares con los que trabajás</span></div>
      <p class="hint">Elegí los espacios: se sugieren los aportes de cada uno y los acuerdos, y se suma una sección al documento. Es la propuesta de aprendizaje integrado de Secundaria Federal 2030.</p>
      <div class="chips chips-row" id="integra-b" role="group" aria-labelledby="integra-b-lbl"></div></div>`;
  }
  if (f.type === "integra"){
    return `<div class="f full" data-solo="proyecto">
      <div class="f-head"><span class="lbl" id="integra-lbl">Espacios curriculares que se integran (opcional)</span></div>
      <div class="chips chips-row" id="integra" role="group" aria-labelledby="integra-lbl"></div>
    </div>`;
  }
  if (f.type === "catalogo"){
    return `<div class="f full">
      <div class="f-head"><span class="lbl" id="cat-lbl">Recursos oficiales y normativa (Educ.ar, INFoD, CONAE)</span><span class="tag" id="cat-count"></span></div>
      <p class="hint" id="cat-hint"></p>
      <label class="sr-only" for="cat-q">Buscar en el catálogo</label>
      <input id="cat-q" type="search" autocomplete="off" placeholder="Buscar en el catálogo: circuitos, Revolución de Mayo, poesía…">
      <div class="chips" id="cat-list" role="group" aria-labelledby="cat-lbl"></div>
      <div class="cat-links"><button type="button" class="linkbtn" id="cat-more" hidden></button><button type="button" class="linkbtn" id="cat-norma">Ver normativa vigente</button></div>
    </div>`;
  }
  if (f.type === "imagenes"){
    return `<div class="f full img-tools">
      <div id="gallery"></div>
      <details class="igm-mas" id="ig-mas"><summary>Agregar una imagen</summary><div class="igm-ad">
        <div class="f"><label for="img-donde">Dónde va</label><select id="img-donde"></select></div>
        <select id="img-momento" hidden aria-hidden="true" tabindex="-1">${MOMENTOS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("")}</select>
        <div class="ft-sug-img" id="ft-sug-img" hidden></div>
        <div><h2 id="ix-tipos-lbl">Lapacho la dibuja con tu tema</h2><div class="ix-tipos" id="ix-tipos" role="group" aria-labelledby="ix-tipos-lbl"></div></div>
        <div><h2>Otras formas</h2><ul class="igm-o">
          <li><button type="button" id="img-subir"><b>Subir fotos o imágenes</b><small>Desde el dispositivo, una o varias</small></button><input type="file" id="img-file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden></li>
          <li><button type="button" data-imgbuscar><b>Buscar en internet</b><small>Fotos y esquemas de uso libre, con su autor y licencia</small></button></li>
          <li><button type="button" id="img-cg"><b>Cuadro o gráfico</b><small>Tabla de datos, comparación, gráfico o ejes para completar</small></button></li>
          <li><button type="button" id="img-fx"><b>Fórmula</b><small>Queda como imagen en Word y en el PDF</small></button></li>
          <li><button type="button" id="img-serie"><b>Varias de una vez</b><small>Una para cada momento, con el tema</small></button></li></ul></div>
        <div class="igm-cl" data-claude-box hidden><h2>Pedírsela a Claude</h2>
          <div class="f"><label for="img-tipo">Tipo de imagen</label><select id="img-tipo">${TIPOS_IMG.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("")}</select></div>
          <div class="f"><label for="img-detalle">Qué tiene que mostrar (optativo)</label><input id="img-detalle" type="text" autocomplete="off" placeholder="Ej.: un bloque sobre una mesa con las fuerzas que actúan"></div>
          <div><button type="button" class="btn btn-primary" id="img-gen" hidden>Generar con Claude</button></div>
          <div class="img-status" id="img-status" role="status" hidden><i class="spinner" aria-hidden="true"></i><span id="img-status-txt"></span><button type="button" class="linkbtn" id="img-stop">Detener</button></div>
          <p class="hint" id="img-hint"></p></div>
      </div></details>
      <div class="ix-cuad" id="ix-cuad" hidden><p><b>Fichas para estudiantes</b>Una hoja por imagen, con su consigna y renglones para responder.</p><button type="button" class="btn" data-ixcelegir="1">Armar el cuadernillo</button></div>
    </div>`;
  }
  const tag = (f.auto ? `<span class="tag" id="tag-${esc(f.id)}"></span>` : "") + (f.banco ? `<button type="button" class="linkbtn banco-btn" data-banco="${esc(f.id)}">Guardar en el banco</button>` : "") + (f.id === "tema" ? `<button type="button" class="linkbtn banco-btn" data-imgbuscar>Buscar imágenes</button>` : "");
  let control;
  if (f.type === "select"){
    control = `<select id="${esc(f.id)}">${f.empty ? `<option value="">${esc(f.empty)}</option>` : ""}${f.opts.map(([v, l]) => `<option value="${v}"${f.def === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
  } else if (f.auto || f.rows){
    control = `<textarea id="${esc(f.id)}" rows="${f.rows || 4}"${f.small ? ' class="ta-sm"' : ""}${f.ph ? ` placeholder="${esc(f.ph)}"` : ""}></textarea>`;
  } else {
    const list = f.list ? ` list="dl-${esc(f.id)}"` : "";
    control = `<input id="${esc(f.id)}" type="${f.type || "text"}" autocomplete="off"${f.ph ? ` placeholder="${esc(f.ph)}"` : ""}${f.def ? ` value="${esc(f.def)}"` : ""}${list}>`;
    if (f.list) control += `<datalist id="dl-${esc(f.id)}">${f.list.map(o => `<option value="${esc(o)}">`).join("")}</datalist>`;
  }
  const attrs = f.attr ? Object.entries(f.attr).map(([k, v]) => ` data-${k}="${v}"`).join("") : "";
  return `<div class="f${f.full ? " full" : ""}"${f.solo ? ` data-solo="${esc(f.solo)}"` : ""}${attrs}><div class="f-head"><label for="${esc(f.id)}">${esc(f.label)}</label>${tag}</div>${control}</div>`;
}
function buildForm(){
  let opcPuesto = false;
  $("form-secs").innerHTML = FORM.map((s, i) => {
    let pre = "";
    if (s.opc && !opcPuesto){
      opcPuesto = true;
      pre = `<div class="opc-head" id="opc-head"><div><b>Más opciones</b><p class="hint">Capacidades, imágenes, diversidad, trabajo con otras materias, instrumentos, ficha, ejes transversales, registro, y el formato del documento con el logo de tu escuela. Lo que hace falta ya está sugerido en el documento: abrilas solo si querés cambiar algo.</p></div><button type="button" class="btn btn-sm" id="opc-toggle" aria-expanded="false" aria-controls="form-secs"><span>Mostrar las opciones</span></button></div>`;
    }
    return pre + `
    <details class="sec ${s.opc ? "opc" : "esen"}" id="sec-${i}"${s.open ? " open" : ""}${s.solo ? ` data-solo="${esc(s.solo)}"` : ""}>
      <summary><span class="sec-tt"><span class="sec-t">${esc(s.t)}</span>${s.d ? `<small class="sec-d">${esc(s.d)}</small>` : ""}</span><span class="sum-hint" id="sumh-${i}"></span><span class="chev" aria-hidden="true"></span></summary>
      <div class="sec-body">${s.fields.map(fieldHTML).join("")}</div>
    </details>`;
  }).join("");
}

