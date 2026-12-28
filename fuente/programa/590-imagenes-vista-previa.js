/* ============================================================
   Versión 278: «Imágenes» como va a quedar en la planificación
   - Las figuras se ven en su lugar (inicio, desarrollo, cierre, o la clase que corresponda en una secuencia), con el
     mismo número que en la vista de la planificación y a la medida que van a ocupar en la hoja.
   - state.images se guarda siempre en ese orden, así la ficha, la presentación y el documento numeran igual.
   - im.cl, optativo, es la clase de una secuencia (solo con momento «desarrollo»).
   ============================================================ */
const IG = {ab:new Set(), cl:0, deMas:false, foco:""};
const igNc = () => Math.max(1, +val("nclases") || 5);
/* Lugar de una figura: 1 a N en una secuencia, 0 a 2 en lo demás, y 99 el anexo */
function igPos(im){
  const m = im.momento;
  if (m === "anexo") return 99;
  if (state.modo !== "secuencia") return m === "inicio" ? 0 : m === "cierre" ? 2 : 1;
  const N = igNc();
  if (m === "inicio") return 1;
  if (m === "cierre") return N;
  return Math.min(N, +im.cl > 0 ? +im.cl : Math.floor((N - 1) / 2) + 1);
}
function igOrdenar(){
  const L = state.images;
  L.forEach(im => { if (!MOMENTOS.some(m => m[0] === im.momento)) im.momento = "desarrollo"; });
  if (L.some((im, i) => i && igPos(L[i - 1]) > igPos(im))) L.sort((a, b) => igPos(a) - igPos(b));
}
function igLugares(){
  if (state.modo !== "secuencia") return [[0, momLabel("inicio")], [1, momLabel("desarrollo")], [2, momLabel("cierre")], [99, momLabel("anexo")]];
  return [...Array.from({length:igNc()}, (_, i) => { const t = val(`sc${i + 1}_t`).trim(); return [i + 1, `Clase ${i + 1}${t ? `: ${t}` : ""}`]; }), [99, "Anexo"]];
}
/* De un lugar de la lista a lo que se guarda en la figura */
function igDe(pos){
  pos = +pos;
  if (pos === 99) return {m:"anexo", cl:0};
  if (state.modo !== "secuencia") return {m:["inicio", "desarrollo", "cierre"][pos] || "desarrollo", cl:0};
  return pos <= 1 ? {m:"inicio", cl:0} : pos >= igNc() ? {m:"cierre", cl:0} : {m:"desarrollo", cl:pos};
}
function igMover(im, pos){ const D = igDe(pos); im.momento = D.m; if (D.cl) im.cl = D.cl; else delete im.cl; }
const igOpts = pos => igLugares().map(([p, t]) => `<option value="${p}"${p === pos ? " selected" : ""}>${esc(lbCorta(t, 60))}</option>`).join("");
function igTipo(im){
  if (im.web) return `De internet, ${im.web.licencia || "uso libre"}`;
  if (im.kind === "upload") return "La subiste vos";
  if (im.kind === "ai") return "Dibujada por Claude: revisala antes de usarla";
  if (im.kind === "tema") return "Figura de Lapacho";
  if (im.kind === "formula") return "Fórmula";
  if (im.kind === "cuadro") return "Cuadro";
  if (im.kind === "grafico") return "Gráfico";
  return im.spec ? ixTipoNombre(im.spec.tipo) : "Mapa conceptual";
}
const igCap = im => im.caption ? esc(im.caption) : `<span class="igm-sin">Sin epígrafe</span>`;
function igItem(im, n, k, tot){
  const id = esc(im.id), nom = esc(im.caption || "Figura " + n), ed = !im.spec ? "" : im.kind === "dibujo" ? "ixedit" : im.kind === "formula" ? "fxedit" : "cgedit";
  const b = (d, t, x) => `<button type="button" class="btn btn-sm" data-${d}="${id}"${x || ""}>${t}</button>`;
  return `<li><details class="igm-i" data-igd="${id}"${IG.ab.has(im.id) ? " open" : ""}><summary>
      <span class="igm-hoja" aria-hidden="true"><img src="${esc(im.src)}" alt="" style="width:${Math.round(figFrac(im) * 100)}%" loading="lazy" decoding="async"></span>
      <span class="igm-t"><b>Figura ${n}</b><span data-igcap="${id}">${igCap(im)}</span><small>${esc(igTipo(im))}</small></span></summary>
    <div class="igm-c">
      <div class="f"><label for="img-cap-${id}">Epígrafe</label><input id="img-cap-${id}" type="text" autocomplete="off" data-imgcap="${id}" value="${esc(im.caption || "")}" placeholder="Qué muestra la figura"></div>
      ${["upload", "ai", "tema"].includes(im.kind) ? `<div class="f"><label for="img-alt-${id}">Descripción para quien no puede verla (optativa)</label><input id="img-alt-${id}" type="text" autocomplete="off" data-igalt="${id}" value="${esc(im.alt || "")}" placeholder="Si queda vacía, se lee el epígrafe"></div>` : ""}
      <div class="igm-2"><div class="f"><label for="img-mom-${id}">Dónde va</label><select id="img-mom-${id}" data-igmom="${id}">${igOpts(igPos(im))}</select></div>
        <div class="f"><label for="img-tam-${id}">Tamaño en la hoja</label><select id="img-tam-${id}" data-imgtam="${id}">${FIG_TAM.map(([v, l]) => `<option value="${v}"${(im.tam || "auto") === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></div></div>
      <div class="igm-b">${ed ? b(ed, "Editar", ` aria-label="Editar: ${nom}"`) : ""}${im.kind === "ai" && caps.sample ? b("imgregen", "Otra versión") : ""}${im.kind === "mapa" ? b("imgmapa", "Actualizar con los contenidos") : ""}
        ${im.kind === "upload" && !im.web && window.lpRecortarFotos ? b("igrec", "Recortar o girar") : ""}
        ${b("iggr", "Mostrar en grande")}${im.kind === "dibujo" && im.spec ? b("ixdup", "Duplicar", ` aria-label="Duplicar: ${nom}"`) : ""}
        ${tot > 1 ? b("igsub", "Poner antes", k ? "" : " disabled") + b("igbaj", "Poner después", k < tot - 1 ? "" : " disabled") : ""}
        ${canDownload() ? b("imgdl", "Descargar", ` aria-label="Descargar: ${nom}"`) : ""}${b("imgdel", "Quitar", ` aria-label="Quitar: ${nom}"`)}</div>
    </div></details></li>`;
}
function renderGallery(){
  const g = $("gallery"); if (!g) return;
  try {
    igOrdenar();
    const foco = document.activeElement && g.contains(document.activeElement) ? document.activeElement.id : "";
    const L = state.images; let n = 0;
    g.innerHTML = !L.length ? `<p class="hint igm-0">Todavía no hay imágenes. Una figura en el inicio ayuda a plantear la pregunta; un esquema en el desarrollo, a ordenar la explicación.</p>`
      : igLugares().map(([p, t]) => {
        const X = L.filter(im => igPos(im) === p);
        return `<section class="igm-g${X.length ? "" : " va"}"><div class="igm-h"><h2>${esc(t)}</h2><button type="button" class="linkbtn" data-igmas="${p}" aria-label="Agregar una imagen en ${esc(t)}">Agregar</button></div>${X.length ? `<ul>${X.map((im, k) => igItem(im, ++n, k, X.length)).join("")}</ul>` : ""}</section>`;
      }).join("");
    const f = $("ix-cuad"); if (f) f.hidden = !L.length;
    igDonde();
    const m = $("ig-mas"); if (m && m.dataset.visto !== igVisto()) m.open = !L.length;
    if (foco && $(foco)) $(foco).focus({preventScroll:true});
  } catch (e) { logSilencioso(e); }
}
/* «Dónde va» del bloque para agregar: maneja también #img-momento, que es el que leen los demás */
function igDonde(pos){
  const s = $("img-donde"); if (!s) return;
  const h = igLugares(), v = pos != null ? +pos : s.value === "" ? h[0][0] : +s.value;
  s.innerHTML = igOpts(h.some(x => x[0] === v) ? v : h[0][0]);
  igPonerDonde();
}
function igPonerDonde(){
  const D = igDe($("img-donde").value), m = $("img-momento"); IG.cl = D.cl;
  if (m && m.value !== D.m){ m.value = D.m; m.dispatchEvent(new Event("change", {bubbles:true})); }
}
function igAbrirMas(pos){
  const m = $("ig-mas"); if (!m) return;
  m.dataset.visto = igVisto(); m.open = true; if (pos != null) igDonde(pos);
  const s = m.querySelector("summary"); s.focus({preventScroll:true});
  s.scrollIntoView({block:"start", behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
}
/* Si en esta planificación ya se abrió, se cerró o se usó «Agregar una imagen», queda como la dejó el docente */
const igVisto = () => state.planId || "1";
const igBuscar = id => state.images.find(x => x.id === id);
function igVer(id, campo){
  IG.ab.add(id); renderGallery();
  const d = document.querySelector(`#gallery [data-igd="${id}"]`); if (!d) return;
  const el = campo ? $(campo + id) : d.querySelector("summary");
  if (el){ el.scrollIntoView({block:"center"}); el.focus({preventScroll:true}); }
}
function igQuitar(id){
  const antes = state.images.slice(), i = antes.findIndex(x => x.id === id); if (i < 0) return;
  state.images = antes.filter(x => x.id !== id); imagesChanged();
  const v = state.images[i] || state.images[i - 1], el = v ? document.querySelector(`#gallery [data-igd="${v.id}"] summary`) : document.querySelector("#ig-mas summary");
  if (el) el.focus({preventScroll:true});
  toast("Imagen quitada.", {label:"Deshacer", fn:() => { state.images = antes; imagesChanged(); }});
}
function igCorrer(id, d){
  const i = state.images.findIndex(x => x.id === id), j = i + d, L = state.images;
  if (i < 0 || !L[j] || igPos(L[j]) !== igPos(L[i])) return;
  [L[i], L[j]] = [L[j], L[i]]; imagesChanged();
  const B = [...document.querySelectorAll(`#gallery [data-igd="${id}"] [data-igsub], #gallery [data-igd="${id}"] [data-igbaj]`)], b = B[d < 0 ? 0 : 1];
  const el = b && !b.disabled ? b : B.find(x => !x.disabled); if (el) el.focus({preventScroll:true});
}
/* Subir: varias a la vez. El nombre que pone la cámara («IMG_2027…», «WhatsApp Image…») no sirve de epígrafe */
const IG_CAMARA = /^(img|image|imagen|dscn?|pxl|photo|foto|screenshot|captura|whatsapp|scan|escaneo|descarga|download|unnamed|signal|\d)[\s\d]*(\b.*\d.*)?$/i;
function igLeer(file){
  return new Promise((ok, mal) => { const r = new FileReader(); r.onload = () => loadImg(r.result).then(ok, mal); r.onerror = mal; r.readAsDataURL(file); }).then(im => {
    const k = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"); x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
    const src = c.toDataURL("image/jpeg", 0.85); return {src, png:src, w, h};
  });
}
async function igSubir(files){
  const D = igDe($("img-donde").value), L = [...(files || [])], ids = []; let mal = 0;
  for (const f of L){
    try {
      if (!/^image\/(png|jpe?g|webp|gif)$/.test(f.type)) throw 0;
      const R = await igLeer(f), n = f.name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ").trim();
      const im = {id:newId(), kind:"upload", ...R, caption:IG_CAMARA.test(n) ? "" : n, momento:D.m, ...(D.cl ? {cl:D.cl} : {})};
      state.images.push(im); ids.push(im.id);
    } catch (e) { mal++; }
  }
  if (ids.length){ imagesChanged(); igVer(ids[0], "img-cap-"); }
  const nm = mal ? `${mal === 1 ? "Una imagen no se pudo leer" : `${mal} imágenes no se pudieron leer`}: tiene que ser JPG, PNG, WebP o GIF.` : "";
  toast(!ids.length ? nm : `${ids.length === 1 ? "Imagen agregada. Escribile qué muestra." : `${ids.length} imágenes agregadas. Escribiles qué muestran.`}${nm ? " " + nm : ""}`);
}
async function igRecortar(id){
  const im = igBuscar(id); if (!im) return;
  try {
    const [m, b] = im.src.split(","), t = (m.match(/data:([^;]+)/) || [])[1] || "image/jpeg";
    const f = new File([Uint8Array.from(atob(b), c => c.charCodeAt(0))], "imagen.jpg", {type:t}), R = (await lpRecortarFotos([f], true))[0];
    if (!R || R === f) return;
    const N = await igLeer(R), i = state.images.findIndex(x => x.id === id); if (i < 0) return;
    const antes = state.images[i]; state.images[i] = {...antes, ...N}; imagesChanged(); igVer(id);
    toast("Imagen recortada.", {label:"Deshacer", fn:() => { const j = state.images.findIndex(x => x.id === id); if (j >= 0){ state.images[j] = antes; imagesChanged(); } }});
  } catch (e) { logSilencioso(e); toast("No se pudo recortar esta imagen."); }
}
function igGrande(id){ const im = igBuscar(id); if (im) pantallaGrande(`<img class="igm-gr" src="${esc(im.src)}" alt="${esc(im.alt || im.caption || "")}">${im.caption ? `<p>${esc(im.caption)}</p>` : ""}`); }
/* Al volver a editar vale el epígrafe y el lugar que se ven en la lista, no los que tenía al armarla */
function igSpec(img){ return {...figuraSana(JSON.parse(JSON.stringify(img.spec))), titulo:img.caption || "", momento:img.momento}; }
function igInit(){
  try {
    document.addEventListener("click", e => {
      const t = e.target; if (!(t instanceof Element)) return;
      if (!t.closest("dialog")) { IG.deMas = !!t.closest("#ig-mas"); if (IG.deMas) $("ig-mas").dataset.visto = igVisto(); }
    }, true);
    document.addEventListener("click", e => {
      const t = e.target instanceof Element && e.target.closest("[data-igmas],[data-igsub],[data-igbaj],[data-iggr],[data-igrec]"); if (!t) return;
      const d = t.dataset;
      if (d.igmas != null) igAbrirMas(d.igmas);
      else if (d.igsub) igCorrer(d.igsub, -1);
      else if (d.igbaj) igCorrer(d.igbaj, 1);
      else if (d.iggr) igGrande(d.iggr);
      else igRecortar(d.igrec);
    });
    document.addEventListener("toggle", e => {
      const d = e.target; if (!(d instanceof Element)) return;
      if (d.id === "ig-mas"){ if (d.open) ixTiposVistas(); return; }
      if (!d.dataset.igd || !d.isConnected) return;
      if (d.open) IG.ab.add(d.dataset.igd); else IG.ab.delete(d.dataset.igd);
    }, true);
    document.addEventListener("input", e => {
      const t = e.target, d = t.dataset || {};
      if (d.imgcap){ const s = document.querySelector(`#gallery [data-igcap="${d.imgcap}"]`), im = igBuscar(d.imgcap); if (s && im) s.innerHTML = igCap(im); }
      if (d.igalt){ const im = igBuscar(d.igalt); if (im){ if (t.value.trim()) im.alt = t.value.trim(); else delete im.alt; renderDoc(); scheduleSave(); } }
    });
    document.addEventListener("change", e => {
      const t = e.target, d = t.dataset || {};
      if (t.id === "img-donde"){ igPonerDonde(); return; }
      if (d.igmom){ const im = igBuscar(d.igmom); if (im){ igMover(im, t.value); imagesChanged(); const s = $(t.id); if (s){ s.focus({preventScroll:true}); s.scrollIntoView({block:"nearest"}); } } return; }
      if (d.imgtam){ const im = igBuscar(d.imgtam), i = document.querySelector(`#gallery [data-igd="${d.imgtam}"] .igm-hoja img`); if (im && i) i.style.width = Math.round(figFrac(im) * 100) + "%"; return; }
      if (/^(nclases|sc\d+_t)$/.test(t.id)) renderGallery();
    });
  } catch (e) { registrarError("igInit", e, "aviso"); }
}
function ixDuplicar(id){
  const im = state.images.find(x => x.id === id); if (!im || !im.spec) return;
  const S = figuraSana(JSON.parse(JSON.stringify(im.spec))); S.titulo = `${im.caption || ixTipoNombre(S.tipo)} (copia)`;
  const R = ixArmar(S);
  const nu = {id:newId(), kind:"dibujo", src:svgSrc(R.svg), w:R.w, h:R.h, caption:S.titulo, momento:im.momento || S.momento || "desarrollo", spec:S, alt:ixAlt(S), tam:im.tam};
  if (im.cl) nu.cl = im.cl;
  IG.ab.add(nu.id); addImage(nu);
  try { scheduleSave(); renderDoc(); } catch (e) { logSilencioso(e); }
  toast("Copia agregada: cambiala con «Editar» (por ejemplo, para hacer la versión para completar).");
  setTimeout(() => { const b = document.querySelector(`#gallery [data-ixedit="${nu.id}"]`); if (b) b.focus(); }, 300);
}
CT_RUTAS.push({id:"esquema-sinoptico", t:"Cuadro sinóptico o de doble entrada", d:"Esquemas con llaves o en forma de tabla.", a:() => abrirImagenLapacho("esquema"), p:[[/cuadro sinoptico|sinoptico|llaves|doble entrada|cuadro comparativo/, 6]]});
CT_RUTAS.push({id:"pictograma", t:"Pictograma: de cada 10…", d:"Infografía con íconos para mostrar porcentajes.", a:() => abrirImagenLapacho("infografia"), p:[[/pictograma|de cada 10|porcentajes? con iconos/, 6]]});
function init113(){
  try {
    document.addEventListener("click", e => { const b = e.target instanceof Element && e.target.closest("[data-ixdup]"); if (b) ixDuplicar(b.dataset.ixdup); });
    document.addEventListener("change", e => {
      const t = e.target; if (!(t instanceof Element) || !IX.spec) return;
      if (t.id === "ixf-forma" && (t.value === "sinoptico" || t.value === "tabla")){
        const S = ixDesdeForm(), tema = ixTema();
        if (t.value === "sinoptico" && !/:/.test(S.items || "")) S.items = ixLineas(S.items).slice(0, 4).map(x => `${x}: detalle 1, detalle 2`).join("\n");
        if (t.value === "tabla" && !/\|/.test(S.items || "")) S.items = [`${tema} | Característica | Ejemplo`, ...ixLineas(S.items).slice(0, 4).map(x => `${x} |  | `)].join("\n");
        IX.spec = S; const c = $("ixf-campos"); if (c) c.innerHTML = ixCampos(S); ixPrevia();
      }
    });
    renderGallery();
  } catch (err) { registrarError("init113", err, "aviso"); }
}

/* ============================================================
   Versión 101: Física e Historia completas
   - 8 escenas de Física: sistemas de referencia, transformaciones de la energía, presión en los líquidos,
     máquinas térmicas, modelos atómicos, fisión nuclear, relatividad y matriz energética argentina.
   - 15 escenas de Historia: fuentes históricas, primeras sociedades, Atenas, el feudo, Potosí y la mita,
     Revolución Industrial, unitarios y federales, Constitución de 1853, Ley Sáenz Peña, crisis de 1930,
     17 de octubre de 1945, Cordobazo, Guerra Fría, Memoria, verdad y justicia, y Malvinas.
   - Correcciones al elegir la escena: «termodinámica» ya no lleva a fuerzas, «fusión nuclear» ya no lleva a
     cambios de estado y «económico» ya no lleva al trueno.
   ============================================================ */
const ixChoza = (x, y, s) => `<path d="M${x - 26 * s} ${y} v${-26 * s} a${26 * s} ${20 * s} 0 0 1 ${52 * s} 0 v${26 * s}z" fill="#d9b77c" stroke="#8a5a2b" stroke-width="2"/><rect x="${x - 7 * s}" y="${y - 18 * s}" width="${14 * s}" height="${18 * s}" fill="#6b4a2a"/>`;
const ixCasa = (x, y, w, h, c, t) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${c || "#fdf3dc"}" stroke="${IX_TINTA}" stroke-width="1.5"/><path d="M${x - w / 2 - 6} ${y - h + 2} l${w / 2 + 6} ${-(t || 22)} l${w / 2 + 6} ${t || 22}z" fill="#b9573a"/>`;
const ixReloj = (x, y, r, h) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="3"/><path d="M${x} ${y} V${y - r * 0.7} M${x} ${y} L${(x + r * 0.55 * Math.cos(h)).toFixed(1)} ${(y + r * 0.55 * Math.sin(h)).toFixed(1)}" stroke="${IX_TINTA}" stroke-width="3" stroke-linecap="round"/>`;
const ixTorre = x => `<path d="M${x - 22} 360 L${x} 200 L${x + 22} 360 M${x - 30} 216 h60 M${x - 16} 260 h32 M${x - 18} 300 L${x + 14} 240 M${x + 18} 300 L${x - 14} 240" stroke="#7d8a84" stroke-width="3" fill="none"/>`;
const ixGente = (x0, n, y, s, k0) => Array.from({length:n}, (_, i) => ixPersona2(x0 + i * 46 * s, y, (k0 || 0) + i, i % 2 ? -1 : 1, i % 3 === 0 ? "arriba" : "normal", s)).join("");
Object.assign(IX_ESCENAS, {
  referencia:{t:"¿Se mueve o está quieto? Sistemas de referencia", lugar:"afuera", hablan:[680], dib:N => {
    let o = `<rect x="0" y="330" width="800" height="30" fill="#7a8288"/><path d="M0 345 H800" stroke="#ffffff" stroke-width="2" stroke-dasharray="18 14"/>` + IX_OBJ.colectivo(300, 334);
    o += `<circle cx="318" cy="252" r="11" fill="#f1c7a3"/><path d="M307 249 a11 11 0 0 1 22 0z" fill="#3b2a20"/><circle cx="278" cy="252" r="11" fill="#c98e63"/><path d="M267 249 a11 11 0 0 1 22 0z" fill="#1d1d1d"/>`;
    o += `<path d="M150 260 h-40 M150 280 h-60 M150 300 h-40" stroke="${IX_SUAVE}" stroke-width="3" stroke-linecap="round"/><path d="M600 360 V214" stroke="#5b6762" stroke-width="5"/><rect x="574" y="196" width="52" height="30" rx="4" fill="${IX_BORDES[0]}"/><text x="600" y="217" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">PARADA</text>`;
    o += ixPersona2(680, G0, 1, -1);
    if (N) o += ixNota14(400, 222, 470, 222, "v = 60 km/h", 476, 227) + ixRot(300, 140, "para el chico de la parada, el pasajero se mueve", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(300, 164, "para su compañero de asiento, está quieto", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "el movimiento depende del sistema de referencia", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  energiatrans:{t:"Del dique a la lámpara: transformaciones de la energía", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M0 140 H150 L150 360 H0Z" fill="#6fb3e0"/><path d="M140 120 L200 120 L230 360 L140 360Z" fill="#b9b2a4" stroke="#8a8174" stroke-width="2"/>`;
    o += `<path d="M150 320 Q210 330 250 330" stroke="#2f6fb8" stroke-width="12" fill="none"/><rect x="246" y="290" width="96" height="70" fill="#dfe6e3" stroke="#8a9aa6" stroke-width="2"/><circle cx="276" cy="330" r="18" fill="#9fb0a8" stroke="#5b6762" stroke-width="3"/><path d="M276 312 v36 M258 330 h36" stroke="#5b6762" stroke-width="3"/><rect x="304" y="312" width="28" height="36" rx="4" fill="#f2a600"/>`;
    o += ixTorre(440) + ixTorre(580) + `<path d="M342 300 Q390 230 418 216 M462 216 Q510 240 558 216 M602 216 Q650 236 690 250" stroke="#3b3b3b" stroke-width="2" fill="none"/>` + ixCasa(720, 330, 90, 80) + `<path d="M710 286 a10 10 0 1 1 20 0 v8 h-20z" fill="#fff4a8" stroke="${IX_TINTA}" stroke-width="1.5"/><circle cx="720" cy="282" r="22" fill="#f2d36b" opacity="0.35"/>`;
    if (N) o += ixRot(70, 120, "energía potencial", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(70, 104, "el agua en altura:", {a:"middle", fs:13}) + ixRot(250, 274, "cinética → eléctrica", {fs:14, c:IX_NOTA}) + ixRot(510, 190, "energía eléctrica", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(720, 214, "luz y calor", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "en cada paso, parte de la energía se pierde como calor: degradación", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  pascal:{t:"Una botella con agujeros: presión en los líquidos", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = ixMesa(230, 570) + `<rect x="300" y="280" width="200" height="20" rx="4" fill="#9fb0a8"/><rect x="340" y="100" width="80" height="180" rx="12" fill="#eef7fd" stroke="#7aa6c2" stroke-width="3"/><rect x="344" y="124" width="72" height="152" rx="9" fill="#9ccfee"/><rect x="364" y="88" width="32" height="16" rx="3" fill="#7aa6c2"/>`;
    [[160, 34], [208, 62], [256, 92]].forEach(([y, d]) => { o += `<circle cx="420" cy="${y}" r="4" fill="#2f6fb8"/><path d="M420 ${y} Q${420 + d * 0.7} ${y} ${420 + d} ${Math.min(278, y + 30 + d * 0.5)}" stroke="#4a90c2" stroke-width="5" fill="none" stroke-linecap="round"/>`; });
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += `<path d="M326 124 V276" stroke="${IX_NOTA}" stroke-width="2"/>` + ixFlecha(326, 200, 326, 276, IX_NOTA) + ixRot(318, 200, "profundidad", {a:"end", fs:14, c:IX_NOTA}) + ixRot(530, 150, "más abajo, más presión:", {fs:14, c:IX_NOTA}) + ixRot(530, 170, "el chorro sale con más fuerza", {fs:14, c:IX_NOTA}) + ixRot(400, 340, "p = d · g · h", {a:"middle", fs:16, c:IX_NOTA});
    return o; }},
  maquinatermica:{t:"La pava y el molinete: el calor produce trabajo", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = ixMesa(220, 580) + `<rect x="250" y="270" width="110" height="30" rx="4" fill="#5b6762"/>` + [262, 284, 306, 328].map(x => `<path d="M${x} 270 q6 -14 0 -22 q10 8 6 22z" fill="#f47230"/>`).join("") + IX_OBJ.pava(300, 262);
    o += `<path d="M376 176 q20 -20 40 -6 q20 14 40 -10" stroke="#c9d3cf" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.9"/><path d="M500 300 V150" stroke="#8a5a2b" stroke-width="5"/>`;
    [0, 1, 2, 3].forEach(i => { o += `<path d="M500 140 l${[[30, -6], [6, 30], [-30, 6], [-6, -30]][i].join(" ")} l${[[-10, 20], [-20, -10], [10, -20], [20, 10]][i].join(" ")}z" fill="${IX_BORDES[i * 2]}"/>`; });
    o += `<circle cx="500" cy="140" r="5" fill="${IX_TINTA}"/>` + ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(305, 326, "fuente de calor", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(430, 140, "vapor", {a:"middle", fs:14, c:IX_NOTA}) + ixNota14(560, 96, 520, 126, "el vapor lo hace girar: trabajo", 470, 88) + ixRot(400, 384, "parte del calor se pierde en el ambiente: ninguna máquina aprovecha todo", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  atomo:{t:"Los modelos atómicos: Thomson, Rutherford y Bohr", lugar:"aula", pizarron:false, hablan:[], dib:N => {
    let o = `<circle cx="150" cy="190" r="72" fill="#f6c1cf" stroke="#ee7fac" stroke-width="3"/>` + [[120, 160], [170, 150], [140, 205], [190, 200], [110, 225], [160, 235], [195, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#2f5fd0"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">−</text>`).join("");
    o += [0, 60, 120].map(r => `<ellipse cx="400" cy="190" rx="78" ry="26" fill="none" stroke="#9fb0a8" stroke-width="2" transform="rotate(${r} 400 190)"/>`).join("") + `<circle cx="400" cy="190" r="9" fill="#ec4647"/>` + [[478, 190], [361, 123], [361, 257]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2f5fd0"/>`).join("");
    o += [30, 52, 74].map(r => `<circle cx="650" cy="190" r="${r}" fill="none" stroke="#9fb0a8" stroke-width="2"/>`).join("") + `<circle cx="650" cy="190" r="11" fill="#ec4647"/>` + [[680, 190], [650, 138], [598, 190], [702, 242], [598, 242]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2f5fd0"/>`).join("");
    o += ixFlecha(236, 190, 300, 190, IX_SUAVE) + ixFlecha(494, 190, 558, 190, IX_SUAVE);
    [["Thomson (1904)", 150], ["Rutherford (1911)", 400], ["Bohr (1913)", 650]].forEach(([t, x]) => { o += `<text x="${x}" y="300" text-anchor="middle" font-size="17" font-weight="700" fill="${IX_TINTA}">${t}</text>`; });
    if (N) o += ixRot(150, 330, "electrones en una masa positiva", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 330, "núcleo positivo; casi todo es vacío", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(650, 330, "órbitas con energía definida", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 70, "cada modelo corrige al anterior con nuevos experimentos", {a:"middle", fs:15, c:IX_NOTA});
    return o; }},
  nuclear:{t:"La fisión nuclear y una central nuclear", lugar:"afuera", hablan:[], dib:N => {
    let o = `<circle cx="70" cy="190" r="10" fill="#9aa5a0"/>` + ixFlecha(84, 190, 170, 190, IX_SUAVE);
    for (let i = 0; i < 18; i++){ const a = i * 2.4, r = 6 + i * 2.2; o += `<circle cx="${(230 + r * Math.cos(a)).toFixed(1)}" cy="${(190 + r * Math.sin(a)).toFixed(1)}" r="10" fill="${i % 2 ? "#ec4647" : "#9aa5a0"}"/>`; }
    o += ixFlecha(296, 190, 346, 190, IX_SUAVE) + `<circle cx="390" cy="140" r="30" fill="#f6c1cf" stroke="#ec4647" stroke-width="3"/><circle cx="390" cy="240" r="28" fill="#f6c1cf" stroke="#ec4647" stroke-width="3"/>` + [[440, 160], [450, 200], [440, 236]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#9aa5a0"/>` + ixFlecha(x + 10, y, x + 40, y + (y - 200) * 0.4, IX_SUAVE)).join("");
    o += `<path d="M350 190 l10 -8 l4 8 l10 -6 l-4 10 l10 4 l-12 4 l2 10 l-10 -6 l-6 8 l-2 -10 l-10 -2z" fill="#f2a600"/>`;
    o += `<rect x="560" y="250" width="160" height="110" fill="#dfe6e3" stroke="#8a9aa6" stroke-width="2"/><path d="M590 250 a50 50 0 0 1 100 0z" fill="#c9d3cf" stroke="#8a9aa6" stroke-width="2"/><rect x="730" y="200" width="20" height="160" fill="#b9b2a4"/>`;
    if (N) o += ixRot(70, 170, "neutrón", {a:"middle", fs:13, c:IX_NOTA}) + ixRot(230, 250, "núcleo de uranio", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(390, 92, "se parte en dos: fisión", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(470, 290, "libera energía y más neutrones", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(640, 230, "central nuclear", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "el calor de la fisión mueve turbinas que generan electricidad", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  relatividad:{t:"Relatividad: el viaje de los gemelos", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = ixCielo() + `<circle cx="110" cy="330" r="110" fill="#2f6fb8"/><path d="M40 260 q40 -20 70 10 q20 30 70 10" stroke="#4f9b5a" stroke-width="18" fill="none"/>`;
    o += `<path d="M380 170 h150 q40 0 60 20 q-20 20 -60 20 h-150z" fill="#f3f1e7" stroke="#9fb0a8" stroke-width="2"/><path d="M380 170 l-30 -24 v34z M380 210 l-30 24 v-34z" fill="#ec4647"/><circle cx="520" cy="190" r="10" fill="#9ccfee" stroke="#5b6762" stroke-width="2"/><path d="M350 182 h-60 M350 198 h-90 M350 190 h-40" stroke="#f2a600" stroke-width="4" stroke-linecap="round"/>`;
    o += ixReloj(140, 150, 30, 2.2) + ixReloj(640, 120, 30, -0.6);
    if (N) o += ixRotOsc(140, 106, "en la Tierra pasan 10 años", {a:"middle", fs:14}) + ixRotOsc(640, 76, "en la nave pasan menos", {a:"middle", fs:14}) + ixRotOsc(470, 260, "cerca de la velocidad de la luz, el tiempo pasa más lento", {a:"middle", fs:14}) + ixRotOsc(470, 290, "la velocidad de la luz es la misma para todos: 300.000 km/s", {a:"middle", fs:14});
    return o; }},
  matriz:{t:"La matriz energética argentina", lugar:"afuera", hablan:[], dib:N => {
    const seg = [["Gas", 54, "#f2a600"], ["Petróleo", 31, "#8a5a2b"], ["Hidráulica", 4, "#2f6fb8"], ["Nuclear", 3, "#6a4ce2"], ["Otras", 8, "#00b894"]];
    let o = "", x = 80;
    seg.forEach(([n, p, c]) => { const w = p / 100 * 640; o += `<rect x="${x.toFixed(1)}" y="110" width="${w.toFixed(1)}" height="50" fill="${c}" stroke="#ffffff" stroke-width="2"/>`; if (N && w > 80) o += `<text x="${(x + w / 2).toFixed(1)}" y="141" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">${n} ${p} %</text>`; x += w; });
    o += `<path d="M130 330 l40 -40 M150 310 l30 30 M118 300 l60 -24" stroke="${IX_TINTA}" stroke-width="6" stroke-linecap="round"/><rect x="100" y="330" width="90" height="10" fill="#5b6762"/>`;
    o += `<path d="M300 360 L320 260 L380 260 L400 360Z" fill="#b9b2a4"/><path d="M380 300 Q420 310 440 360" stroke="#6fb3e0" stroke-width="10" fill="none"/>`;
    o += `<rect x="470" y="300" width="70" height="60" fill="#dfe6e3" stroke="#8a9aa6"/><path d="M480 300 a25 25 0 0 1 50 0z" fill="#c9d3cf" stroke="#8a9aa6"/>`;
    o += `<path d="M620 360 V230" stroke="#9fb0a8" stroke-width="6"/><path d="M620 230 l-6 -50 l12 0z M620 230 l44 24 l-6 10z M620 230 l-40 28 l-6 -10z" fill="#e8eef0" stroke="#9fb0a8"/><path d="M690 360 l20 -40 h60 l-20 40z" fill="#2f5fd0"/>`;
    if (N) o += ixRot(400, 92, "de dónde viene la energía que usamos (aproximado)", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(145, 384, "pozos de gas y petróleo", {a:"middle", fs:13, c:IX_NOTA}) + ixRot(350, 384, "represa", {a:"middle", fs:13, c:IX_NOTA}) + ixRot(505, 384, "central nuclear", {a:"middle", fs:13, c:IX_NOTA}) + ixRot(690, 384, "eólica y solar", {a:"middle", fs:13, c:IX_NOTA}) + `<path d="M80 172 V180 H690 V172" stroke="${IX_NOTA}" stroke-width="2" fill="none"/>` + ixRot(385, 198, "no renovables: casi 9 de cada 10", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  fuentes:{t:"El trabajo del historiador: las fuentes", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = ixMesa(200, 600) + `<rect x="230" y="210" width="90" height="88" fill="#f3e6c4" stroke="#b9a58a" stroke-width="2" transform="rotate(-6 275 254)"/>` + [228, 242, 256, 270].map(y => `<path d="M244 ${y} h56" stroke="#8a7a6a" stroke-width="2" transform="rotate(-6 275 254)"/>`).join("") + `<circle cx="296" cy="286" r="9" fill="#c4402f"/>`;
    o += `<rect x="350" y="214" width="84" height="70" fill="#ffffff" stroke="#8a7a6a" stroke-width="3"/><rect x="358" y="222" width="68" height="54" fill="#c9b28f"/><circle cx="380" cy="244" r="8" fill="#8a6a4a"/><circle cx="404" cy="244" r="8" fill="#8a6a4a"/><path d="M368 276 q12 -20 24 0 q12 -20 24 0" fill="#8a6a4a"/>`;
    o += `<path d="M470 298 q-24 0 -26 -30 q-2 -26 16 -38 h20 q18 12 16 38 q-2 30 -26 30z" fill="#c4683f" stroke="#8a4a2a" stroke-width="2"/><path d="M452 262 h36 M454 276 h32" stroke="#f3e6c4" stroke-width="3"/>`;
    o += `<path d="M520 230 h60 v60 h-60z" fill="#f3e6c4" stroke="#b9a58a" stroke-width="2"/><path d="M528 250 q10 -10 20 4 q10 14 24 -2" stroke="#2f6fb8" stroke-width="2" fill="none"/><path d="M530 274 l14 -8 l10 6 l16 -10" stroke="#8a5a2b" stroke-width="2" fill="none"/>`;
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 2, -1);
    if (N) o += ixRot(275, 190, "escrita", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(392, 190, "iconográfica", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(468, 216, "material", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(550, 216, "cartográfica", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(700, 130, "oral: el testimonio", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 340, "el historiador interroga las fuentes para reconstruir el pasado", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  primeras:{t:"Del nomadismo al sedentarismo", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M110 360 l40 -70 l40 70z" fill="#c9a27a" stroke="#8a5a2b" stroke-width="2"/><path d="M150 290 v-14" stroke="#8a5a2b" stroke-width="3"/>` + ixPersona2(60, G0, 0, 1, "arriba", 0.7) + ixPersona2(230, G0, 1, 1, "normal", 0.7);
    o += `<path d="M270 330 q10 -24 40 -24 h30 q10 -14 18 -4 l-6 10 q6 10 0 20 l-4 26 h-6 l-2 -20 h-30 l-4 22 h-6 l-2 -24 q-14 -2 -14 -10z" fill="#b9885a"/><path d="M90 300 l40 -60" stroke="#6b4a2a" stroke-width="3"/>`;
    o += `<path d="M396 120 V360" stroke="#c9d3cf" stroke-width="3" stroke-dasharray="8 6"/>` + ixFlecha(360, 90, 440, 90, IX_SUAVE);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) o += `<path d="M${470 + c * 16} ${352 - r * 14} v-14 m0 4 l-5 -6 m5 6 l5 -6" stroke="#3d9a5a" stroke-width="2.5" fill="none"/>`;
    o += ixChoza(660, 360, 1.2) + ixChoza(740, 360, 1) + `<path d="M600 360 q-18 0 -18 -24 q0 -24 18 -26 q18 2 18 26 q0 24 -18 24z" fill="#d9b77c" stroke="#8a5a2b" stroke-width="2"/>` + ixPersona2(440, G0, 2, 1, "normal", 0.7);
    if (N) o += ixRot(400, 74, "hace unos 10.000 años", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(190, 160, "nómadas: cazan y recolectan", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(610, 160, "sedentarios: cultivan y crían animales", {a:"middle", fs:14, c:IX_NOTA}) + ixNota14(560, 292, 594, 314, "excedente guardado", 476, 286);
    return o; }},
  grecia:{t:"La asamblea en Atenas: la democracia griega", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M230 120 L400 60 L570 120Z" fill="#f3efe3" stroke="#b9b2a4" stroke-width="2"/><rect x="230" y="120" width="340" height="16" fill="#e8e2d0" stroke="#b9b2a4"/>`;
    for (let i = 0; i < 6; i++) o += `<rect x="${246 + i * 58}" y="136" width="24" height="134" fill="#f3efe3" stroke="#b9b2a4" stroke-width="2"/>`;
    o += `<rect x="210" y="270" width="380" height="16" fill="#e8e2d0" stroke="#b9b2a4"/><rect x="190" y="286" width="420" height="16" fill="#ded7c2" stroke="#b9b2a4"/>` + ixGente(100, 4, G0, 0.62, 0) + ixGente(560, 4, G0, 0.62, 2);
    if (N) o += ixRot(400, 40, "asamblea de ciudadanos (siglo V a. C.)", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(170, 210, "votaban a mano alzada", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 330, "no votaban las mujeres, los extranjeros ni los esclavos", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  feudal:{t:"Un feudo en la Edad Media", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M440 360 Q560 160 760 200 L800 360Z" fill="#a9c58a"/><rect x="560" y="140" width="140" height="80" fill="#b9b2a4" stroke="#8a8174" stroke-width="2"/>`;
    [560, 680].forEach(x => { o += `<rect x="${x - 10}" y="100" width="40" height="120" fill="#a9a294" stroke="#8a8174" stroke-width="2"/>` + [0, 1, 2].map(i => `<rect x="${x - 10 + i * 15}" y="92" width="10" height="10" fill="#a9a294"/>`).join(""); });
    o += `<path d="M614 220 v-30 a16 16 0 0 1 32 0 v30z" fill="#5b4a3a"/><path d="M700 98 v-30 l24 8 l-24 8" fill="#c4402f" stroke="#5b4a3a" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) o += `<rect x="${20 + i * 66}" y="300" width="60" height="56" fill="${i % 2 ? "#d9c47c" : "#b9cf8a"}"/>`;
    o += ixChoza(80, 290, 0.9) + ixChoza(150, 290, 0.9) + `<rect x="230" y="230" width="50" height="60" fill="#f3efe3" stroke="#8a8174"/><path d="M226 232 l29 -26 l29 26z" fill="#8a5a2b"/><path d="M255 196 v-20 M247 184 h16" stroke="${IX_TINTA}" stroke-width="3"/>` + ixPersona2(330, G0, 0, 1, "empuja", 0.55) + ixPersona2(400, G0, 1, -1, "normal", 0.55);
    if (N) o += ixRot(630, 60, "castillo del señor feudal", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(200, 384, "campesinos: trabajan la tierra y pagan tributos", {a:"middle", fs:14, c:IX_NOTA}) + ixNota14(160, 190, 236, 214, "iglesia: cobraba el diezmo", 40, 186) + ixRot(620, 384, "el feudo: las tierras del señor", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  potosi:{t:"Potosí y la mita: la plata colonial", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M240 360 L420 90 L620 360Z" fill="#b9573a"/><path d="M380 150 L420 90 L462 150 Q420 136 380 150Z" fill="#8f3f2a"/><path d="M400 360 v-40 a20 20 0 0 1 40 0 v40z" fill="#3b2a20"/>`;
    o += ixPersona2(360, G0, 0, 1, "empuja", 0.55) + ixPersona2(480, G0, 1, -1, "normal", 0.55) + `<rect x="340" y="296" width="22" height="18" rx="4" fill="#d9d2c4"/>`;
    o += `<path d="M640 330 q4 -20 20 -22 h24 q6 -18 14 -20 l4 4 l-4 20 v28 h-6 v-16 h-28 v16 h-6z" fill="#d9c6a4" stroke="#8a7a5a"/><rect x="654" y="300" width="22" height="12" fill="#c4402f"/>`;
    o += ixCasa(90, 360, 50, 40) + ixCasa(150, 360, 40, 34) + `<rect x="190" y="290" width="44" height="70" fill="#f3efe3" stroke="${IX_TINTA}" stroke-width="1.5"/><path d="M186 292 l26 -22 l26 22z" fill="#b9573a"/><path d="M212 270 v-16 M205 262 h14" stroke="${IX_TINTA}" stroke-width="3"/>`;
    if (N) o += ixRot(420, 70, "Cerro Rico: plata", {a:"middle", fs:15, c:IX_NOTA}) + ixRot(420, 384, "la mita: trabajo forzado de los pueblos originarios", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(150, 250, "Villa Imperial de Potosí", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(690, 270, "la plata viajaba a España", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  industrial:{t:"La Revolución Industrial: la fábrica y el ferrocarril", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect width="800" height="360" fill="#d8dcdf"/><path d="M60 300 V180 l60 -30 v30 l60 -30 v30 l60 -30 v30 l60 -30 V300Z" fill="#a9784f" stroke="#6b4a2a" stroke-width="2"/>`;
    [90, 170, 250].forEach(x => { o += `<rect x="${x}" y="200" width="30" height="40" fill="#f2d36b"/>`; });
    o += `<rect x="300" y="70" width="24" height="90" fill="#6b4a2a"/><rect x="340" y="90" width="20" height="70" fill="#6b4a2a"/><path d="M312 70 q-20 -20 10 -36 q30 -10 50 6 q20 14 60 0 M350 90 q-10 -24 20 -30 q30 0 40 12" stroke="#7d8a84" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.6"/>`;
    o += `<path d="M420 340 H800" stroke="#5b4a3a" stroke-width="6"/>` + [440, 480, 520, 560, 600, 640, 680, 720, 760].map(x => `<path d="M${x} 336 v12" stroke="#5b4a3a" stroke-width="4"/>`).join("") + `<rect x="520" y="270" width="140" height="56" fill="#2b2b2b"/><rect x="620" y="238" width="44" height="40" fill="#2b2b2b"/><rect x="540" y="246" width="22" height="26" fill="#2b2b2b"/><circle cx="550" cy="330" r="14" fill="#5b4a3a"/><circle cx="600" cy="330" r="14" fill="#5b4a3a"/><circle cx="645" cy="330" r="10" fill="#5b4a3a"/><path d="M551 246 q-10 -30 20 -40" stroke="#c9d3cf" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    o += ixPersona2(330, G0, 0, 1, "empuja", 0.6) + ixPersona2(380, G0, 1, 1, "normal", 0.42);
    if (N) o += ixRot(180, 130, "fábrica: producción en serie", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(330, 26, "carbón y máquinas de vapor", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(600, 220, "ferrocarril", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(250, 384, "jornadas largas y trabajo infantil", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  rosas:{t:"Unitarios y federales", lugar:"afuera", hablan:[150, 650], dib:N => {
    let o = `<path d="M0 300 H300 V360 H0Z" fill="#6fb3e0"/>` + [60, 140, 220].map(x => `<path d="M${x} 300 v-90 M${x - 30} 230 h60 l-6 30 h-48z" stroke="#6b4a2a" stroke-width="3" fill="#f3efe3"/><path d="M${x - 40} 300 h80 l-10 18 h-60z" fill="#8a5a2b"/>`).join("");
    o += `<path d="M480 360 L600 180 L680 280 L740 220 L800 300 V360Z" fill="#b9b2a4"/>` + ixCasa(560, 360, 70, 50);
    o += ixPersona2(150, G0, 0, 1, "senala") + `<rect x="138" y="232" width="24" height="12" rx="3" fill="#c4202f"/>` + ixPersona2(650, G0, 1, -1, "senala") + `<rect x="638" y="232" width="24" height="12" rx="3" fill="#74acdf"/>`;
    if (N) o += ixRot(150, 120, "federales: autonomía de las provincias", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(150, 140, "(divisa punzó)", {a:"middle", fs:13}) + ixRot(650, 120, "unitarios: gobierno central", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(650, 140, "desde Buenos Aires", {a:"middle", fs:13}) + ixRot(400, 384, "la disputa: el puerto y la aduana de Buenos Aires", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  constitucion:{t:"La Constitución Nacional de 1853", lugar:"aula", pizarron:false, hablan:[110, 700], dib:N => {
    let o = `<rect x="240" y="60" width="320" height="150" fill="#f3efe3" stroke="#b9b2a4" stroke-width="2"/>` + [270, 330, 390, 450, 510].map(x => `<rect x="${x}" y="80" width="20" height="130" fill="#e8e2d0" stroke="#b9b2a4"/>`).join("") + `<path d="M230 62 L400 20 L570 62Z" fill="#e8e2d0" stroke="#b9b2a4" stroke-width="2"/>`;
    o += ixMesa(220, 580) + `<path d="M280 296 L280 236 Q340 226 400 240 Q460 226 520 236 L520 296 Q460 286 400 300 Q340 286 280 296Z" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><path d="M400 240 V300" stroke="${IX_TINTA}" stroke-width="1.5"/>`;
    o += `<text x="340" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">CONSTITUCIÓN</text><text x="340" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="${IX_TINTA}">NACIONAL</text>` + [256, 268, 280].map(y => `<path d="M418 ${y} h84" stroke="#9fb0a8" stroke-width="2"/>`).join("");
    o += ixPersona2(110, G0, 0, 1, "senala") + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(400, 230, "Santa Fe, 1 de mayo de 1853", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 340, "república representativa y federal; derechos para todos los habitantes", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "división de poderes: ejecutivo, legislativo y judicial", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  saenzpena:{t:"La Ley Sáenz Peña: voto secreto y obligatorio", lugar:"aula", pizarron:false, hablan:[700], dib:N => {
    let o = `<rect x="160" y="70" width="190" height="290" fill="#5b4a3a"/><path d="M160 70 h190 v20 h-190z" fill="#3b2a20"/><path d="M175 90 q20 120 0 270 M335 90 q-20 120 0 270" stroke="#3b2a20" stroke-width="3" fill="none"/>`;
    o += `<rect x="440" y="230" width="110" height="80" fill="#f3efe3" stroke="${IX_TINTA}" stroke-width="2"/><rect x="474" y="230" width="42" height="6" fill="${IX_TINTA}"/><path d="M495 160 v66" stroke="${IX_TINTA}" stroke-width="2" stroke-dasharray="4 4"/><rect x="480" y="180" width="30" height="20" fill="#ffffff" stroke="${IX_TINTA}" transform="rotate(-10 495 190)"/>` + ixMesa(420, 570);
    o += ixPersona2(400, G0, 0, 1, "arriba", 0.9) + ixPersona2(700, G0, 1, -1);
    if (N) o += ixRot(255, 54, "cuarto oscuro: voto secreto", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(495, 150, "urna", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "1912: secreto, obligatorio y universal (solo varones: las mujeres votaron desde 1951)", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  crisis30:{t:"La crisis de 1930: desocupación y olla popular", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect width="800" height="360" fill="#dde2e4"/><rect x="40" y="130" width="240" height="230" fill="#b9b2a4" stroke="#8a8174" stroke-width="2"/><path d="M60 360 V250 H260 V360" fill="#8a8174"/><rect x="90" y="170" width="140" height="40" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2" transform="rotate(-4 160 190)"/><text x="160" y="198" text-anchor="middle" font-size="22" font-weight="700" fill="#c4402f" transform="rotate(-4 160 190)">CERRADO</text>`;
    o += ixGente(330, 6, G0, 0.62, 0) + `<path d="M630 360 l10 -60 h80 l10 60z" fill="#5b6762"/><path d="M640 300 q40 -20 80 0" stroke="${IX_TINTA}" stroke-width="3" fill="none"/>` + [650, 680, 710].map(x => `<path d="M${x} 290 q-8 -14 0 -28 q8 -14 0 -28" stroke="#c9d3cf" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("") + `<path d="M640 360 l-6 -16 h12z M716 360 l-6 -16 h12z" fill="#f47230"/>`;
    if (N) o += ixRot(160, 110, "fábricas que cierran", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(470, 160, "desocupación", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(680, 210, "olla popular", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "1929: crisis mundial · 6 de septiembre de 1930: primer golpe de Estado", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  peronismo:{t:"El 17 de octubre de 1945 en Plaza de Mayo", lugar:"afuera", hablan:[], dib:N => {
    let o = `<rect x="470" y="130" width="300" height="190" fill="#f0b9b0" stroke="#b9736a" stroke-width="2"/>` + [500, 560, 620, 680, 740].map(x => `<path d="M${x - 16} 320 v-50 a16 16 0 0 1 32 0 v50z" fill="#d9958c"/><rect x="${x - 12}" y="160" width="24" height="34" fill="#fdf3dc"/>`).join("") + `<path d="M620 130 v-26 M612 112 h16" stroke="#74acdf" stroke-width="4"/>`;
    o += `<ellipse cx="160" cy="330" rx="90" ry="22" fill="#9ccfee" stroke="#8a9aa6" stroke-width="3"/><path d="M160 330 v-60" stroke="#8a9aa6" stroke-width="6"/><path d="M146 270 q14 -20 28 0" stroke="#9ccfee" stroke-width="4" fill="none"/>`;
    for (let i = 0; i < 22; i++){ const x = 250 + (i % 11) * 20, y = 300 + Math.floor(i / 11) * 26; o += `<circle cx="${x}" cy="${y}" r="9" fill="${IX_PIEL[i % 3]}"/><rect x="${x - 9}" y="${y + 9}" width="18" height="16" rx="5" fill="${IX_BORDES[i % 8]}"/>`; }
    o += `<rect x="250" y="236" width="140" height="30" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><path d="M256 266 v40 M384 266 v40" stroke="#6b4a2a" stroke-width="3"/>`;
    if (N) o += ixRot(620, 100, "Casa Rosada", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(320, 220, "trabajadores en la plaza", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(160, 264, "la fuente", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "piden la libertad de Perón; en 1946 es elegido presidente", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  cordobazo:{t:"El Cordobazo (1969): obreros y estudiantes", lugar:"afuera", hablan:[], dib:N => {
    let o = `<rect x="20" y="170" width="190" height="190" fill="#b9b2a4" stroke="#8a8174"/><path d="M40 170 v-40 h24 v40 M90 170 v-60 h24 v60" fill="#8a8174"/><rect x="590" y="150" width="190" height="210" fill="#f3efe3" stroke="#b9b2a4"/><path d="M580 152 L685 100 L790 152Z" fill="#e8e2d0" stroke="#b9b2a4"/>` + [620, 660, 700, 740].map(x => `<rect x="${x}" y="190" width="14" height="140" fill="#e8e2d0" stroke="#b9b2a4"/>`).join("");
    o += `<rect x="250" y="210" width="300" height="40" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><text x="400" y="237" text-anchor="middle" font-size="16" font-weight="700" fill="${IX_TINTA}">OBREROS Y ESTUDIANTES</text><path d="M260 250 v60 M540 250 v60" stroke="#6b4a2a" stroke-width="3"/>`;
    o += ixGente(250, 7, G0, 0.6, 0);
    if (N) o += ixRot(115, 150, "fábricas", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(685, 84, "universidad", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "Córdoba, mayo de 1969: protesta contra la dictadura de Onganía", {a:"middle", fs:14, c:IX_NOTA});
    return o; }},
  guerrafria:{t:"La Guerra Fría: un mundo dividido", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect x="0" y="0" width="400" height="360" fill="#dbe8f6"/><rect x="400" y="0" width="400" height="360" fill="#f6dcdc"/>`;
    for (let y = 150; y < 360; y += 30) for (let x = 370; x < 430; x += 30) o += `<rect x="${x + ((y / 30) % 2) * 15}" y="${y}" width="28" height="28" fill="#9aa5a0" stroke="#7d8a84"/>`;
    o += `<rect x="380" y="90" width="40" height="60" fill="#7d8a84"/><rect x="372" y="80" width="56" height="14" fill="#5b6762"/>`;
    o += `<path d="M140 250 v-80 l14 -24 l14 24 v80z" fill="#ffffff" stroke="#1f5fbf" stroke-width="2"/><path d="M140 250 l-10 14 h48 l-10 -14" fill="#1f5fbf"/><path d="M630 250 v-80 l14 -24 l14 24 v80z" fill="#ffffff" stroke="#c4202f" stroke-width="2"/><path d="M630 250 l-10 14 h48 l-10 -14" fill="#c4202f"/>`;
    o += ixPersona2(250, G0, 0, 1, "normal", 0.8) + ixPersona2(560, G0, 1, -1, "normal", 0.8);
    if (N) o += ixRot(200, 60, "Estados Unidos y aliados: capitalismo", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(600, 60, "Unión Soviética y aliados: comunismo", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "Muro de Berlín (1961-1989) · carrera armamentista y espacial", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(154, 290, "carrera espacial", {a:"middle", fs:13});
    return o; }},
  memoria:{t:"Memoria, verdad y justicia: la Plaza de Mayo", lugar:"afuera", hablan:[], dib:N => {
    let o = `<path d="M380 360 V170 L400 140 L420 170 V360Z" fill="#f3efe3" stroke="#b9b2a4" stroke-width="2"/><rect x="360" y="340" width="80" height="20" fill="#e8e2d0" stroke="#b9b2a4"/><circle cx="400" cy="128" r="10" fill="#d9d2c4"/>`;
    o += `<ellipse cx="400" cy="352" rx="250" ry="26" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 12"/>`;
    [[180, 352], [260, 372], [540, 372], [620, 352], [400, 380]].forEach(([x, y]) => { o += `<path d="M${x - 12} ${y} q12 -16 24 0 q-12 8 -24 0z" fill="#ffffff" stroke="#c9d3cf"/>`; });
    o += ixPersona2(220, G0, 0, 1, "normal", 0.7) + ixPersona2(580, G0, 1, -1, "normal", 0.7) + [220, 580].map(x => `<path d="M${x - 14} ${G0 - 132} q14 -18 28 0 l-4 10 h-20z" fill="#ffffff" stroke="#c9d3cf"/>`).join("");
    o += `<rect x="470" y="190" width="170" height="44" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><text x="555" y="220" text-anchor="middle" font-size="20" font-weight="700" fill="${IX_TINTA}">NUNCA MÁS</text><path d="M478 234 v54 M632 234 v54" stroke="#6b4a2a" stroke-width="3"/>`;
    if (N) o += ixRot(200, 120, "Madres de Plaza de Mayo:", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(200, 140, "rondas desde 1977", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 104, "Pirámide de Mayo", {a:"middle", fs:13}) + ixRot(555, 176, "informe de la CONADEP (1984)", {a:"middle", fs:13, c:IX_NOTA}) + ixRot(400, 384, "24 de marzo: Día Nacional de la Memoria por la Verdad y la Justicia", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  democracia83:{t:"1983: vuelve la democracia", lugar:"afuera", hablan:[], dib:N => {
    let o = IX_OBJ.escuela(180, 360) + `<path d="M330 360 V150" stroke="#5b6762" stroke-width="4"/><rect x="332" y="150" width="60" height="40" fill="#74acdf"/><rect x="332" y="163.3" width="60" height="13.4" fill="#ffffff"/><circle cx="362" cy="170" r="4" fill="#f2a600"/>`;
    o += ixGente(420, 6, G0, 0.62, 0) + `<rect x="420" y="100" width="300" height="40" fill="#ffffff" stroke="${IX_TINTA}" stroke-width="2"/><text x="570" y="127" text-anchor="middle" font-size="18" font-weight="700" fill="${IX_TINTA}">ELECCIONES 1983</text>`;
    if (N) o += ixRot(180, 230, "escuela: lugar de votación", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(570, 170, "fila para votar", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(400, 384, "30 de octubre de 1983: elecciones · 10 de diciembre: asume el gobierno elegido", {a:"middle", fs:13, c:IX_NOTA});
    return o; }},
  malvinas:{t:"Las islas Malvinas", lugar:"afuera", sol:false, hablan:[], dib:N => {
    let o = `<rect width="800" height="396" fill="#8fc3e8"/><path d="M0 0 H170 Q150 60 190 110 Q160 170 210 230 Q170 290 220 340 L240 396 H0Z" fill="#cfe3c4" stroke="#8aa07a" stroke-width="2"/>`;
    o += `<path d="M470 170 q20 -24 50 -14 q16 -10 30 6 l-6 20 q14 12 -4 26 q-24 10 -40 0 q-24 6 -32 -14 q-10 -12 2 -24z" fill="#cfe3c4" stroke="#8aa07a" stroke-width="2"/><path d="M570 150 q30 -20 70 -6 q30 0 40 20 q10 24 -14 40 q-20 22 -50 12 q-30 10 -46 -16 q-10 -22 0 -50z" fill="#cfe3c4" stroke="#8aa07a" stroke-width="2"/><circle cx="656" cy="182" r="5" fill="${IX_TINTA}"/>`;
    o += `<rect x="600" y="140" width="30" height="20" fill="#74acdf"/><rect x="600" y="146.7" width="30" height="6.6" fill="#ffffff"/><path d="M600 140 v44" stroke="#5b6762" stroke-width="2"/>`;
    if (N) o += ixRot(565, 110, "Islas Malvinas", {a:"middle", fs:16, c:IX_NOTA}) + ixRot(505, 248, "Gran Malvina", {a:"middle", fs:13}) + ixRot(612, 200, "Soledad", {a:"middle", fs:13}) + ixNota14(700, 246, 662, 190, "Puerto Argentino", 700, 264, "middle") + ixRot(330, 300, "Mar Argentino", {a:"middle", fs:15}) + `<path d="M230 200 H460" stroke="${IX_NOTA}" stroke-width="2" stroke-dasharray="6 5"/>` + ixRot(345, 190, "unos 500 km", {a:"middle", fs:14, c:IX_NOTA}) + ixRot(100, 60, "Patagonia", {a:"middle", fs:14}) + ixRot(560, 340, "2 de abril: Día del Veterano y de los Caídos en la Guerra de Malvinas", {a:"middle", fs:13, c:IX_NOTA});
    return o; }}
});
Object.assign(IX_ESC_AREA, {referencia:"Física", energiatrans:"Física", pascal:"Física", maquinatermica:"Física", atomo:"Física", nuclear:"Física", relatividad:"Física", matriz:"Física",
  fuentes:"Historia", primeras:"Historia", grecia:"Historia", feudal:"Historia", potosi:"Historia", industrial:"Historia", rosas:"Historia", constitucion:"Historia", saenzpena:"Historia", crisis30:"Historia", peronismo:"Historia", cordobazo:"Historia", guerrafria:"Historia", memoria:"Historia", malvinas:"Historia", democracia83:"Historia"});
Object.keys(IX_ESCENAS).forEach(k => { IX_ESC_NOM[k] = IX_ESCENAS[k].t; });
IX_MINI = "";

/* ---------- Correcciones al elegir la escena ---------- */
(() => { const T = e => IX_TEMAS.find(t => t.e === e);
  if (T("fuerzas")) T("fuerzas").k = /fuerza|leyes de newton|rozamiento|(?<!termo)dinamica/;
  if (T("estados")) T("estados").k = /cambios? de estado|estados de (la )?materia|fusion(?! nuclear)|evaporacion|solidificacion/;
  if (T("trueno")) T("trueno").k = /sonido|ondas sonoras|trueno|\beco\b/;
  if (T("mru")) T("mru").k = /\bmru\b|movimiento rectilineo|velocidad constante|cinematica/;
})();
const ixT = (k, e, d1, d2, sit, q, esq, mapa, pasos, info, ideas, pal) => ({k, e, d1, d2, sit, q, esq, mapa, pasos, info, ideas, pal});
/* Física */
ixAntes("fuerzas", ixT(/maquinas? termicas?|termodinamica|primer principio|calor y trabajo|motor(es)? termic/, "maquinatermica", "¡Mirá cómo gira el molinete!", "Lo mueve el vapor de la pava.", "En el laboratorio, el curso pone un molinete de papel cerca del pico de una pava con agua hirviendo.", "¿De dónde sale la energía que mueve el molinete? ¿Se aprovecha todo el calor?",
  {forma:"proceso", items:"Fuente de calor\nEl agua se evapora\nEl vapor empuja\nEl molinete gira: trabajo\nParte del calor se pierde"}, "Máquina térmica | transforma | Calor\nCalor | se convierte en | Trabajo\nParte del calor | se pierde en el | Ambiente", "Calentar el agua\nObservar el vapor\nAcercar el molinete\nMedir cuántas vueltas da\nConcluir", "1769 | año | Watt mejora la máquina de vapor.\n100 | °C | Hierve el agua al nivel del mar.\n30 | % | Rendimiento aproximado del motor de un auto: el resto se pierde como calor.", "Una máquina térmica transforma calor en trabajo\nNinguna máquina aprovecha todo el calor\nLa máquina de vapor impulsó la Revolución Industrial", "calor, trabajo, rendimiento"));
ixAntes("flotacion", ixT(/presion hidrostatica|hidrostatica|pascal|prensa hidraulica|presion en (los )?liquidos|fluidos/, "pascal", "¿Por qué el chorro de abajo sale más lejos?", "Porque abajo hay más agua empujando.", "El curso hace tres agujeros en una botella llena de agua, a distintas alturas, y la apoya en una bandeja.", "¿Por qué los chorros salen distinto? ¿Qué pasa con la presión a más profundidad?",
  {forma:"causas", centro:"Chorros distintos", items:"Más profundidad\nMás líquido encima", items2:"Más presión\nEl chorro sale con más fuerza"}, "Presión hidrostática | aumenta con la | Profundidad\nPresión hidrostática | depende de la | Densidad del líquido\nPrincipio de Pascal | explica la | Prensa hidráulica", "Hacer tres agujeros en la botella\nLlenarla de agua\nDestaparlos a la vez\nComparar los chorros\nRelacionar con la profundidad", "10 | m | De agua: la presión aumenta 1 atmósfera, aproximadamente.\n1 | atm | Presión del aire al nivel del mar.\n3 | agujeros | Tiene la botella del ejemplo.", "La presión en un líquido aumenta con la profundidad\nDepende de la densidad del líquido\nPor eso las represas son más anchas abajo", "presión, profundidad, densidad"));
ixAntes("ondas", ixT(/modelos? atomicos?|\batomo|bohr|rutherford|thomson|estructura atomica|fisica moderna|efecto fotoelectrico|dualidad/, "atomo", "", "", "El curso compara tres modelos del átomo y los experimentos que llevaron a cambiarlos.", "¿Por qué los científicos cambiaron de modelo? ¿Qué descubrió Rutherford?",
  {forma:"comparacion", col1:"Thomson", col2:"Bohr", items:"Año | 1904 | 1913\nCómo es | Electrones en una masa positiva | Electrones en órbitas fijas\nQué explica | Que el átomo tiene cargas | Los colores de la luz que emiten los gases"}, "Modelo atómico | se corrige con | Experimentos\nRutherford | descubrió el | Núcleo\nBohr | propuso | Órbitas con energía definida", "Thomson: el budín de pasas\nRutherford: el núcleo\nBohr: las órbitas\nModelo actual: los orbitales", "1904 | año | Modelo de Thomson.\n1911 | año | Modelo de Rutherford.\n1913 | año | Modelo de Bohr.", "Los modelos atómicos cambian con nuevos experimentos\nEl átomo tiene un núcleo positivo muy chico\nLos electrones ocupan niveles de energía", "núcleo, electrón, modelo"));
ixAntes("estados", ixT(/fisica nuclear|fision|radiactividad|energia nuclear|centrales? nucleares?|atucha/, "nuclear", "", "", "El curso investiga cómo funciona una central nuclear argentina como Atucha o Embalse.", "¿Qué pasa en el núcleo del átomo durante la fisión? ¿Cómo se obtiene electricidad?",
  {forma:"proceso", items:"Un neutrón choca un núcleo de uranio\nEl núcleo se parte: fisión\nSe libera energía y más neutrones\nEl calor produce vapor\nEl vapor mueve turbinas"}, "Fisión | parte el | Núcleo\nFisión | libera | Energía\nCentral nuclear | genera | Electricidad\nResiduos radiactivos | se guardan con | Seguridad", "Choque del neutrón\nFisión del uranio\nReacción en cadena controlada\nCalor y vapor\nElectricidad", "1974 | año | Atucha I: primera central nuclear de América Latina.\n3 | centrales | Nucleares en la Argentina: Atucha I, Atucha II y Embalse.\n2 | núcleos | Más chicos se forman en cada fisión.", "En la fisión un núcleo pesado se parte en dos\nSe libera mucha energía\nLas centrales nucleares controlan la reacción en cadena", "fisión, núcleo, reacción en cadena"));
ixAntes("dilatacion", ixT(/relatividad|einstein|paradoja de los gemelos|dilatacion del tiempo/, "relatividad", "", "", "El curso imagina un viaje en una nave que va casi a la velocidad de la luz y vuelve a la Tierra.", "¿Por qué el viajero vuelve más joven que su hermano? ¿Qué es lo que no cambia para nadie?",
  {forma:"partes", centro:"Relatividad especial", items:"La velocidad de la luz es igual para todos\nEl tiempo depende de la velocidad\nNada viaja más rápido que la luz\nE = m · c²"}, "Relatividad | propuesta por | Einstein\nVelocidad de la luz | es | Constante\nTiempo | depende de la | Velocidad", "La nave parte\nViaja cerca de la luz\nSu reloj marcha más lento\nVuelve a la Tierra\nComparan los relojes", "1905 | año | Einstein publica la relatividad especial.\n300.000 | km/s | Velocidad de la luz, aproximadamente.\n8 | minutos | Tarda la luz del Sol en llegar a la Tierra, aproximadamente.", "La velocidad de la luz es la misma para todos los observadores\nA gran velocidad, el tiempo pasa más lento\nNada con masa puede alcanzar la velocidad de la luz", "relatividad, tiempo, velocidad de la luz"));
ixAntes("solar", ixT(/matriz energetica|energia y sociedad|recursos energeticos|petroleo|gas natural|vaca muerta|hidrocarburos/, "matriz", "", "", "El curso averigua de dónde viene la energía que se usa en la Argentina y la compara con las fuentes renovables.", "¿Qué fuentes de energía usamos más? ¿Por qué conviene sumar fuentes renovables?",
  {forma:"comparacion", col1:"No renovables", col2:"Renovables", items:"Ejemplos | Gas, petróleo, carbón | Hidráulica, solar, eólica\nSe agotan | Sí | No\nContaminan | Más | Menos"}, "Matriz energética | muestra | Las fuentes de energía\nGas y petróleo | son | No renovables\nSol y viento | son | Renovables", "Buscar los datos de la matriz\nClasificar las fuentes\nArmar un gráfico\nProponer cambios", "54 | % | De la energía viene del gas natural, aproximadamente.\n31 | % | Viene del petróleo, aproximadamente.\n2 | grupos | De fuentes: renovables y no renovables.", "La Argentina depende mucho del gas y el petróleo\nLas fuentes renovables no se agotan\nDiversificar la matriz cuida el ambiente", "matriz energética, renovable, no renovable"));
IX_TEMAS.push(
  ixT(/sistemas? de referencia|reposo y movimiento|trayectoria|desplazamiento|rapidez/, "referencia", "Para mí, mi amigo se mueve con el colectivo.", "", "Un estudiante espera en la parada y ve pasar el colectivo donde viaja su amigo, sentado al lado de otra persona.", "¿El pasajero se mueve o está quieto? ¿De qué depende la respuesta?",
    {forma:"comparacion", col1:"Desde la parada", col2:"Desde el asiento", items:"El pasajero | Se mueve | Está quieto\nSu velocidad | 60 km/h | 0 km/h\nLa parada | Está quieta | Se aleja"}, "Movimiento | depende del | Sistema de referencia\nTrayectoria | es el | Camino recorrido\nDesplazamiento | une el | Punto inicial y final", "Elegir un sistema de referencia\nDescribir la posición\nObservar el cambio de posición\nComparar con otro observador", "60 | km/h | Velocidad del colectivo respecto de la parada.\n0 | km/h | Velocidad del pasajero respecto de su asiento.\n2 | observadores | En el ejemplo.", "El movimiento es relativo al sistema de referencia\nLa trayectoria es el camino recorrido\nEl desplazamiento une la posición inicial y la final", "sistema de referencia, trayectoria, desplazamiento"),
  ixT(/formas de energia|transformaciones? de (la )?energia|degradacion de la energia|energia: formas|conservacion y degradacion|central hidroelectrica/, "energiatrans", "", "", "En el dique El Cadillal, el agua cae y mueve una turbina que genera electricidad para las casas.", "¿Qué transformaciones sufre la energía desde el dique hasta la lámpara? ¿Se pierde energía en el camino?",
    {forma:"proceso", items:"Potencial del agua\nCinética del agua que cae\nEléctrica en el generador\nLuz y calor en la lámpara"}, "Energía | se | Transforma\nEnergía | se | Conserva\nEn cada transformación | parte se pierde como | Calor", "El agua se acumula en el dique\nCae y mueve la turbina\nEl generador produce electricidad\nLos cables la llevan a las casas\nLa lámpara da luz y calor", "4 | transformaciones | En el ejemplo, del dique a la lámpara.\n1 | ley | La energía no se crea ni se destruye: se transforma.\n100 | % | De la energía se conserva, aunque parte se degrada en calor.", "La energía se transforma de una forma en otra\nLa energía total se conserva\nEn cada paso parte se degrada en calor", "transformación, conservación, degradación")
);
/* Historia */
ixAntes("cabildo", ixT(/fuentes historicas|tiempo historico|periodizacion|historiador|interpretacion del pasado|que es la historia|introduccion a la historia/, "fuentes", "Esta carta tiene más de cien años.", "Mi abuela también se acuerda de esa época.", "El curso arma una muestra con objetos y documentos de la escuela y entrevista a una vecina que fue alumna.", "¿Qué tipos de fuentes hay? ¿Qué nos puede contar cada una del pasado?",
  {forma:"partes", centro:"Fuentes históricas", items:"Escritas: cartas, diarios, leyes\nMateriales: objetos, vasijas, edificios\nIconográficas: fotos, pinturas\nOrales: testimonios\nCartográficas: mapas"}, "Historia | estudia el | Pasado\nHistoriador | usa | Fuentes\nFuentes | pueden ser | Escritas, materiales u orales", "Elegir una pregunta\nBuscar fuentes\nAnalizarlas\nCompararlas\nEscribir una explicación", "5 | tipos | De fuentes en el ejemplo.\n100 | años | Tiene la carta del ejemplo.\n1 | pregunta | Guía toda investigación histórica.", "La historia se construye a partir de fuentes\nCada fuente da una mirada parcial\nEl historiador compara y explica", "fuente, testimonio, período"));
ixAntes("cabildo", ixT(/primeras sociedades|nomad|sedentari|neolitico|paleolitico|prehistoria|revolucion agricola/, "primeras", "", "", "El curso compara cómo vivían los primeros grupos humanos antes y después de la agricultura.", "¿Qué cambió con la agricultura? ¿Por qué apareció el excedente?",
  {forma:"comparacion", col1:"Nómadas", col2:"Sedentarios", items:"Alimento | Caza y recolección | Agricultura y ganadería\nVivienda | Refugios móviles | Aldeas permanentes\nExcedente | No | Sí: se guarda y se intercambia"}, "Agricultura | permitió el | Sedentarismo\nSedentarismo | generó | Excedente\nExcedente | permitió la | División del trabajo", "Caza y recolección\nDomesticación de plantas\nPrimeras aldeas\nExcedente y comercio", "10.000 | años | Hace que comenzó la agricultura, aproximadamente.\n2 | formas de vida | Nómada y sedentaria.\n1 | cambio | La revolución agrícola transformó la vida humana.", "Los primeros grupos eran nómadas\nCon la agricultura aparecieron las aldeas\nEl excedente permitió nuevos oficios", "nomadismo, sedentarismo, excedente"));
ixAntes("votacion", ixT(/antiguedad clasica|antiguedad|grecia|griegos|atenas|\broma\b|romanos|imperio romano|republica romana|democracia griega/, "grecia", "", "", "El curso estudia cómo se tomaban las decisiones en la asamblea de Atenas.", "¿Quiénes podían votar en Atenas? ¿En qué se parece y en qué se diferencia de nuestra democracia?",
  {forma:"comparacion", col1:"Atenas", col2:"Argentina hoy", items:"Quiénes votan | Varones libres nacidos en Atenas | Ciudadanos y ciudadanas desde los 16\nCómo | A mano alzada, en asamblea | Voto secreto en el cuarto oscuro\nTipo | Democracia directa | Democracia representativa"}, "Democracia ateniense | se reunía en la | Asamblea\nCiudadanos | eran | Varones libres\nExcluidos | mujeres, extranjeros y | Esclavos", "Reformas de Clístenes\nAsamblea de ciudadanos\nVotación a mano alzada\nDecisiones de la ciudad", "508 | a. C. | Reformas de Clístenes en Atenas.\n509 | a. C. | Comienza la República romana.\n27 | a. C. | Comienza el Imperio romano.", "En Atenas surgió la democracia directa\nSolo votaban los varones libres\nRoma fue república y después imperio", "democracia, ciudadano, república"));
ixAntes("cabildo", ixT(/feudal|feudalismo|edad media|medieval|senor feudal|siervos/, "feudal", "", "", "El curso analiza cómo era la vida en un feudo de Europa durante la Edad Media.", "¿Qué relación había entre el señor y los campesinos? ¿Qué papel tenía la Iglesia?",
  {forma:"piramide", centro:"Sociedad feudal", items:"Rey\nNobles y clero: tierras y poder\nCaballeros\nCampesinos y siervos: trabajaban la tierra"}, "Feudo | pertenecía al | Señor\nCampesinos | pagaban | Tributos\nIglesia | cobraba el | Diezmo", "Caída del Imperio romano\nInvasiones y miedo\nProtección a cambio de trabajo\nFeudos y castillos\nRenacimiento de las ciudades", "476 | año | Cae el Imperio romano de Occidente: empieza la Edad Media.\n1453 | año | Cae Constantinopla: fin de la Edad Media, según una periodización.\n10 | % | De la cosecha iba a la Iglesia: el diezmo.", "La tierra era la principal riqueza\nLos campesinos trabajaban para el señor a cambio de protección\nLa Iglesia tenía mucho poder", "feudo, señor, campesino"));
ixAntes("cabildo", ixT(/potosi|\bmita\b|encomienda|dominacion colonial|ciudad colonial|sociedad colonial|epoca colonial|conquista de america|expansion europea|descubrimiento de america/, "potosi", "", "", "El curso estudia por qué la plata de Potosí fue tan importante para la economía colonial.", "¿Quiénes trabajaban en las minas? ¿Qué relación tenía Potosí con Tucumán?",
  {forma:"causas", centro:"Potosí", items:"Mucha plata en el Cerro Rico\nTrabajo forzado: la mita", items2:"Riqueza para España\nMuerte y sufrimiento indígena\nTucumán vendía mulas y tejidos"}, "Potosí | producía | Plata\nMita | era | Trabajo forzado\nTucumán | abastecía a | Potosí", "Descubrimiento del Cerro Rico\nOrganización de la mita\nExtracción de plata\nEnvío a España", "1545 | año | Comienza la explotación del Cerro Rico.\n4.000 | m | Altura aproximada de Potosí, una de las ciudades más altas del mundo.\n1 | de cada 7 | Varones adultos de cada pueblo debía ir por turnos a la mita, aproximadamente.", "La plata de Potosí sostuvo la economía colonial\nLa mita obligaba a trabajar a los pueblos originarios\nTucumán y otras regiones abastecían a Potosí", "mita, plata, colonia"));
[
  ixT(/revolucion industrial|maquina de vapor|imperialismo|revolucion francesa|ilustracion|reformas borbonicas/, "industrial", "", "", "El curso analiza cómo cambió el trabajo con las fábricas y el ferrocarril en la Inglaterra del siglo XVIII.", "¿Qué cambió con las máquinas? ¿Cómo eran las condiciones de trabajo?",
    {forma:"causas", centro:"Revolución Industrial", items:"Máquina de vapor\nCarbón y hierro\nCapital para invertir", items2:"Fábricas y producción en serie\nCrecimiento de las ciudades\nNuevos obreros y conflictos"}, "Revolución Industrial | comenzó en | Inglaterra\nMáquina de vapor | movía las | Fábricas\nObreros | se organizaron en | Sindicatos", "Taller artesanal\nMáquinas de vapor\nFábricas\nFerrocarril\nCiudades industriales", "1760 | año | Comienza en Inglaterra, aproximadamente.\n1769 | año | Watt patenta su máquina de vapor mejorada.\n14 | horas | Podía durar la jornada de trabajo en las fábricas.", "Las máquinas cambiaron la forma de producir\nCrecieron las ciudades y los obreros\nLas condiciones de trabajo eran muy duras", "fábrica, máquina de vapor, obrero"),
  ixT(/unitarios|federales|\brosas\b|caudillos|pacto federal|caseros|confederacion argentina|guerras civiles/, "rosas", "Que cada provincia decida lo suyo.", "Hace falta un gobierno fuerte en Buenos Aires.", "Después de la independencia, unitarios y federales discutían cómo organizar el país.", "¿Qué querían los federales y qué los unitarios? ¿Por qué el puerto de Buenos Aires era tan importante?",
    {forma:"comparacion", col1:"Federales", col2:"Unitarios", items:"Gobierno | Provincias autónomas | Centralizado en Buenos Aires\nAduana | Repartir sus ingresos | Para Buenos Aires\nFiguras | Rosas, Quiroga, López | Rivadavia, Lavalle, Paz"}, "Federales | defendían la | Autonomía provincial\nUnitarios | querían un | Gobierno central\nAduana de Buenos Aires | generaba | Conflictos", "1820: caída del gobierno central\nGuerras civiles\n1831: Pacto Federal\nGobierno de Rosas\n1852: Caseros", "1829 | año | Rosas asume como gobernador de Buenos Aires.\n1831 | año | Se firma el Pacto Federal.\n1852 | año | Batalla de Caseros: cae Rosas.", "Unitarios y federales discutían la organización del país\nLa aduana del puerto era la gran disputa\nRosas gobernó Buenos Aires hasta 1852", "federal, unitario, aduana"),
  ixT(/constitucion (nacional|de 1853)|organizacion nacional|organizacion del estado|estado nacional|construccion del estado|\b1853\b/, "constitucion", "Acá dice que todos somos iguales ante la ley.", "¿Desde cuándo rige?", "El curso lee algunos artículos de la Constitución Nacional sancionada en 1853.", "¿Qué forma de gobierno establece la Constitución? ¿Qué derechos garantiza?",
    {forma:"partes", centro:"Constitución Nacional", items:"Forma de gobierno: representativa, republicana y federal\nDerechos y garantías\nPoder Ejecutivo\nPoder Legislativo\nPoder Judicial"}, "Constitución | establece la | Forma de gobierno\nConstitución | garantiza | Derechos\nGobierno | se divide en | Tres poderes", "Caseros (1852)\nAcuerdo de San Nicolás\nCongreso en Santa Fe\nSanción (1853)\nIncorporación de Buenos Aires (1860)", "1853 | año | Se sanciona en Santa Fe, el 1 de mayo.\n1860 | año | Buenos Aires se incorpora tras una reforma.\n1994 | año | Última reforma de la Constitución.", "La Constitución organiza el Estado argentino\nEstablece una república representativa y federal\nGarantiza derechos a todos los habitantes", "constitución, república, división de poderes"),
  ixT(/saenz pena|ley de voto|voto secreto|\byrigoyen|radicalismo|gobiernos? radicales?|\bucr\b|\b1916\b|sufragio/, "saenzpena", "", "Ahora nadie ve a quién voto.", "En 1916 se vota por primera vez con la Ley Sáenz Peña: secreta y obligatoria.", "¿Qué cambió con el voto secreto? ¿Quiénes todavía no podían votar?",
    {forma:"causas", centro:"Ley Sáenz Peña (1912)", items:"Fraude electoral\nReclamos de la UCR", items2:"Voto secreto y obligatorio\nYrigoyen presidente en 1916\nMás participación"}, "Ley Sáenz Peña | estableció el | Voto secreto\nVoto | era | Obligatorio\nMujeres | votaron desde | 1951", "Fraude y voto cantado\nReclamos y revoluciones radicales\nLey de 1912\nElecciones de 1916", "1912 | año | Se sanciona la Ley Sáenz Peña.\n1916 | año | Yrigoyen gana la primera elección con esta ley.\n1951 | año | Votan las mujeres por primera vez en elecciones nacionales.", "La Ley Sáenz Peña terminó con el voto cantado\nEl voto pasó a ser secreto y obligatorio\nLas mujeres recién votaron desde 1951", "voto secreto, sufragio, ciudadanía"),
  ixT(/crisis de 19(29|30)|crisis del (29|30)|decada infame|golpe de 1930|guerras? mundial|primera guerra|segunda guerra|primera mitad del siglo xx|siglo xx/, "crisis30", "", "", "En los años treinta, muchas fábricas cierran y aumenta la desocupación en las ciudades argentinas.", "¿Cómo llegó a la Argentina la crisis de 1929? ¿Qué pasó con la democracia en 1930?",
    {forma:"causas", centro:"Crisis de 1930", items:"Caída de la Bolsa de Nueva York\nBaja de las exportaciones", items2:"Desocupación\nGolpe de Estado de 1930\nIndustria para reemplazar importaciones"}, "Crisis de 1929 | afectó a la | Argentina\nCrisis | provocó | Desocupación\nGolpe de 1930 | inició la | Década infame", "Crac de 1929\nCaen las exportaciones\nGolpe de Estado\nFraude electoral\nIndustrialización", "1929 | año | Crisis en la Bolsa de Nueva York.\n1930 | año | Primer golpe de Estado en la Argentina, el 6 de septiembre.\n13 | años | Duró la llamada década infame (1930-1943).", "La crisis mundial golpeó a la economía argentina\nEn 1930 hubo el primer golpe de Estado\nCreció la industria para sustituir importaciones", "crisis, desocupación, golpe de Estado"),
  ixT(/peronismo|\bperon\b|\bevita\b|17 de octubre|justicialismo|estado benefactor|voto femenino/, "peronismo", "", "", "El 17 de octubre de 1945, miles de trabajadores llegan a Plaza de Mayo.", "¿Por qué se movilizaron los trabajadores? ¿Qué cambios hubo en los derechos laborales?",
    {forma:"causas", centro:"17 de octubre de 1945", items:"Detención de Perón\nNuevos derechos laborales", items2:"Movilización a Plaza de Mayo\nPerón es liberado\nElecciones de 1946"}, "Peronismo | amplió los | Derechos laborales\nEstado | intervino en la | Economía\nLey de 1947 | estableció el | Voto femenino", "Secretaría de Trabajo\n17 de octubre de 1945\nElecciones de 1946\nVoto femenino (1947)\nGolpe de 1955", "1945 | año | 17 de octubre: movilización a Plaza de Mayo.\n1947 | año | Se sanciona la ley de voto femenino.\n1955 | año | Un golpe de Estado derroca a Perón.", "El peronismo amplió los derechos de los trabajadores\nEl Estado tuvo un papel central en la economía\nLas mujeres obtuvieron el derecho al voto", "derechos laborales, movilización, Estado"),
  ixT(/cordobazo|tucumanazo|proscripcion|resistencia peronista|onganiato|ongania|revolucion argentina|movilizacion social/, "cordobazo", "", "", "En mayo de 1969, obreros y estudiantes de Córdoba se movilizan juntos contra el gobierno de facto.", "¿Por qué se unieron obreros y estudiantes? ¿Qué consecuencias tuvo el Cordobazo?",
    {forma:"causas", centro:"Cordobazo", items:"Dictadura de Onganía\nProscripción del peronismo\nRebajas salariales", items2:"Protesta de obreros y estudiantes\nDebilitamiento del gobierno de facto\nOtras puebladas, como el Tucumanazo"}, "Cordobazo | unió a | Obreros y estudiantes\nProtesta | fue contra la | Dictadura\nProscripción | impedía votar al | Peronismo", "Golpe de 1966\nProtestas en Córdoba\n29 de mayo de 1969\nCrisis del gobierno de facto", "1966 | año | Golpe de Estado de Onganía.\n1969 | año | Cordobazo, el 29 y 30 de mayo.\n1970 | año | Tucumanazo, en noviembre.", "El Cordobazo unió a obreros y estudiantes\nFue una protesta contra la dictadura\nDebilitó al gobierno de Onganía", "movilización, proscripción, dictadura"),
  ixT(/guerra fria|descolonizacion|muro de berlin|revolucion cubana|bloques?|carrera espacial|carrera armamentista/, "guerrafria", "", "", "El curso estudia cómo el mundo quedó dividido en dos bloques después de la Segunda Guerra Mundial.", "¿Qué dividía a los dos bloques? ¿Por qué se la llamó Guerra «Fría»?",
    {forma:"comparacion", col1:"Bloque occidental", col2:"Bloque soviético", items:"Líder | Estados Unidos | Unión Soviética\nSistema | Capitalismo | Comunismo\nAlianza militar | OTAN | Pacto de Varsovia"}, "Guerra Fría | enfrentó a | Dos bloques\nBloques | competían en la | Carrera espacial\nMuro de Berlín | dividía | Alemania", "Fin de la Segunda Guerra\nFormación de los bloques\nMuro de Berlín\nCrisis de los misiles\nCaída del Muro", "1947 | año | Comienza la Guerra Fría, aproximadamente.\n1961 | año | Se construye el Muro de Berlín.\n1989 | año | Cae el Muro de Berlín.", "El mundo se dividió en dos bloques\nNo hubo guerra directa entre las potencias\nCompitieron en armas, ideas y el espacio", "bloque, Guerra Fría, carrera espacial"),
  ixT(/memoria,? verdad|ultima dictadura|terrorismo de estado|dictadura (civico.)?militar|golpe de 1976|24 de marzo|desaparecidos|madres de plaza|abuelas de plaza|nunca mas|juicio a las juntas|1955 y 1983/, "memoria", "", "", "El curso visita la Plaza de Mayo y conoce la historia de las Madres de Plaza de Mayo.", "¿Por qué es importante la memoria? ¿Qué reclamaban las Madres y las Abuelas?",
    {forma:"proceso", items:"Golpe del 24 de marzo de 1976\nTerrorismo de Estado\nRondas de las Madres de Plaza de Mayo\nRecuperación de la democracia (1983)\nNunca Más y Juicio a las Juntas"}, "Última dictadura | aplicó el | Terrorismo de Estado\nMadres y Abuelas | reclaman | Memoria, verdad y justicia\nJuicio a las Juntas | juzgó a los | Comandantes", "Golpe de 1976\nRondas de las Madres (1977)\nGuerra de Malvinas (1982)\nRetorno democrático (1983)\nJuicio a las Juntas (1985)", "1976 | año | Golpe de Estado del 24 de marzo.\n1977 | año | Las Madres de Plaza de Mayo comienzan sus rondas.\n1985 | año | Juicio a las Juntas militares.", "La última dictadura aplicó el terrorismo de Estado\nLas Madres y Abuelas buscan verdad y justicia\nRecordar es un compromiso con la democracia", "memoria, verdad, justicia"),
  ixT(/malvinas|atlantico sur|2 de abril|veteranos? de guerra|islas del atlantico/, "malvinas", "", "", "El 2 de abril, el curso prepara el acto por el Día del Veterano y de los Caídos en la Guerra de Malvinas.", "¿Por qué la Argentina reclama las islas? ¿Cómo recordamos a los veteranos y a los caídos?",
    {forma:"proceso", items:"Ocupación británica (1833)\nReclamo argentino\nGuerra (1982)\nRecuperación de la democracia\nReclamo por vía diplomática"}, "Malvinas | son reclamadas por la | Argentina\nGuerra de 1982 | dejó | Caídos y veteranos\nReclamo | sigue por la | Vía diplomática", "1833: ocupación británica\n2 de abril de 1982\n14 de junio de 1982\nMemoria y reclamo pacífico", "1833 | año | Gran Bretaña ocupa las islas.\n649 | soldados | Argentinos murieron en la guerra de 1982.\n500 | km | Separan las islas del continente, aproximadamente.", "La Argentina reclama la soberanía de las islas\nLa guerra de 1982 dejó caídos y veteranos\nEl reclamo sigue por la vía diplomática", "soberanía, veteranos, memoria"),
  ixT(/recuperacion democratica|transicion democratica|retorno de la democracia|vuelta de la democracia|alfonsin|\b1983\b|argentina reciente|democracia,? neoliberalismo|construccion democratica/, "democracia83", "", "", "El 30 de octubre de 1983, después de la última dictadura, la ciudadanía vuelve a votar.", "¿Qué significó volver a votar en 1983? ¿Qué desafíos tuvo la democracia desde entonces?",
    {forma:"proceso", items:"Fin de la dictadura\nElecciones de 1983\nNunca Más y Juicio a las Juntas\nReformas y crisis económicas\nDemocracia ininterrumpida"}, "Democracia | volvió en | 1983\nCiudadanía | elige por | Voto secreto\nDemocracia | enfrentó | Crisis económicas", "Elecciones (30 de octubre de 1983)\nAsume el gobierno elegido (10 de diciembre)\nJuicio a las Juntas (1985)\nCrisis de 2001\n40 años de democracia (2023)", "1983 | año | Elecciones del 30 de octubre: vuelve la democracia.\n2001 | año | Crisis económica, social y política.\n40 | años | De democracia ininterrumpida, cumplidos en 2023.", "En 1983 la Argentina recuperó la democracia\nLa democracia permitió juzgar los crímenes de la dictadura\nAtravesó crisis sin interrumpirse", "democracia, elecciones, ciudadanía")
].forEach(T => ixAntes("votacion", T));
function init114(){ try { IX_MINI = ""; } catch (err) { registrarError("init114", err, "aviso"); } }

