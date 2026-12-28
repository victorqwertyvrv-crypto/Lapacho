/* ============================================================
   Archivos PDF como fotos, recorte automático, notas leídas y viaje por horario
   ============================================================ */
/* pdf.js pasado a script común por herramientas/preparar_pdfjs.js. Si la página no lo trae, se pide al sitio de Lapacho:
   los servidores de librerías solo tienen el módulo original */
const PDFJS_VER = "4.10.38", PDFJS_SITIO = "https://victorqwertyvrv-crypto.github.io/Lapacho/lib/";
const PDFJS_URL = `${PDFJS_SITIO}pdf-${PDFJS_VER}.min.js`, PDFJS_WORKER = `${PDFJS_SITIO}pdf.worker-${PDFJS_VER}.min.js`;
/* En la versión sin conexión, pdf.js viaja dentro del archivo como texto y se carga recién cuando hace falta */
const pdfLocal = {};
/* En la app instalada (versión 131) las librerías van en archivos aparte (lib/…), que el service worker guarda */
function urlLib131(id){ const el = document.getElementById(id); return el && el.dataset && el.dataset.src ? new URL(el.dataset.src, location.href).href : null; }
function urlLocal(id){ if (pdfLocal[id]) return pdfLocal[id]; const lib = urlLib131(id); if (lib) return (pdfLocal[id] = lib); const el = document.getElementById(id); if (!el || !el.textContent.trim()) return null; return (pdfLocal[id] = URL.createObjectURL(new Blob([el.textContent], {type:"text/javascript"}))); }
/* Todo PDF del docente se abre acá, y nunca se ejecuta código que venga en el archivo */
async function abrirPdf(file){
  if (!window.pdfjsLib) await cargarScript(urlLocal("pdfjs-lib") || PDFJS_URL);
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = urlLocal("pdfjs-worker") || PDFJS_WORKER;
  return window.pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer()), isEvalSupported:false}).promise;
}
async function pdfAImagenes(file, max){
  const doc = await abrirPdf(file), out = [];
  for (let i = 1; i <= Math.min(doc.numPages, max || 8); i++){
    const pg = await doc.getPage(i), vp0 = pg.getViewport({scale:1}), esc = Math.min(2.2, 1700 / Math.max(vp0.width, vp0.height)), vp = pg.getViewport({scale:esc});
    const cv = document.createElement("canvas"); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
    const cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height);
    await pg.render({canvasContext:cx, viewport:vp}).promise;
    const blob = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.85));
    out.push(new File([blob], `${(file.name || "documento").replace(/\.pdf$/i, "")}-p${i}.jpg`, {type:"image/jpeg"}));
  }
  return out;
}
/* Convierte los PDF de una lista en imágenes (una por página) */
async function expandirPDFs(files, max){
  const out = [];
  for (const f of files){
    if (f.type === "application/pdf" || /\.pdf$/i.test(f.name || "")){
      try { out.push(...await pdfAImagenes(f, max)); }
      catch (e) { toast("No se pudo abrir el PDF. Hace falta conexión la primera vez, o probá con una foto."); }
    } else out.push(f);
  }
  return out;
}
/* Recorte automático de los bordes: busca la zona clara de la hoja sobre un fondo más oscuro */
function recortarHoja(cv){
  const w = cv.width, h = cv.height, cx = cv.getContext("2d"), d = cx.getImageData(0, 0, w, h).data;
  const lum = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  const paso = Math.max(1, Math.round(Math.max(w, h) / 400));
  const filas = [], cols = [];
  for (let y = 0; y < h; y += paso){ let s = 0, n = 0; for (let x = 0; x < w; x += paso){ s += lum(x, y); n++; } filas.push([y, s / n]); }
  for (let x = 0; x < w; x += paso){ let s = 0, n = 0; for (let y = 0; y < h; y += paso){ s += lum(x, y); n++; } cols.push([x, s / n]); }
  const corte = arr => { const mx = Math.max(...arr.map(a => a[1])), um = mx * 0.78; let a = arr.findIndex(z => z[1] >= um), b = arr.length - 1 - [...arr].reverse().findIndex(z => z[1] >= um); return a < 0 ? null : [arr[a][0], arr[b][0] + paso]; };
  const fy = corte(filas), fx = corte(cols);
  if (!fy || !fx) return cv;
  const nw = fx[1] - fx[0], nh = fy[1] - fy[0], frac = nw * nh / (w * h);
  if (frac < 0.35 || frac > 0.95) return cv;
  const m = Math.round(Math.min(nw, nh) * 0.01), c2 = document.createElement("canvas");
  c2.width = nw - 2 * m; c2.height = nh - 2 * m;
  c2.getContext("2d").drawImage(cv, fx[0] + m, fy[0] + m, c2.width, c2.height, 0, 0, c2.width, c2.height);
  return c2;
}
/* Viaje medido: se prefieren las mediciones hechas cerca del horario de entrada del cargo */
function horaEntrada(v, j){
  const s = segDe(j, v), hs = ((s && s.horario) || []).map(h => aMin(h.ini)).filter(x => x != null);
  if (hs.length) return Math.floor(Math.min(...hs) / 60);
  return {"manana":7, "mañana":7, "tarde":13, "noche":19, "vespertino":17, "intermedio":11}[norm(v.turno || "")] ?? null;
}

/* ============================================================
   Hoja de respuestas y corrección con una foto (se lee en el dispositivo)
   ============================================================ */
const HOJA_KEY = "planificador-hojas-v1";
const HG = {fid:[[14, 14], [196, 14], [14, 283], [196, 283]], fs:8, r:2.6, decY:60, uniY:68, numX:72, numDx:9, verY:78, q0:96, dy:7.4, porCol:24, colX:[24, 114], opDx:9};
const HOJA_PAG = HG.porCol * HG.colX.length, HOJA_MAX = HOJA_PAG * 3, PAG_X = 150, PAG_Y = HG.decY - 8;
function hojaPos(i){ const j = i % HOJA_PAG, col = Math.floor(j / HG.porCol), fila = j % HG.porCol; return {x:HG.colX[col], y:HG.q0 + fila * HG.dy}; }
function paginasHoja(H){ return Math.max(1, Math.ceil(H.qs.length / HOJA_PAG)); }
const huellaOp = s => { let x = 7; for (const ch of norm(String(s || ""))) x = (x * 31 + ch.charCodeAt(0)) >>> 0; return x.toString(36); };
function hojaDesdePrueba(){
  const qs = preguntasElegidas();
  if (!qs.length) return null;
  /* r207: orden nuevo de los temas; fx son las opciones que no se mueven y h, la huella de cada opción (para reconocer una respuesta corregida después) */
  /* cs: los cursos a los que se les toma, con su fecha */
  const cu = prCur();
  return {id:nuevoIdC("h"), r207:1, ...(cu ? {cs:[{cid:cu.id, fe:$("pr-fecha").value || ""}]} : {}), titulo:$("pr-tit").value.trim() || `Evaluación${val("tema") ? " de " + val("tema") : ""}`, f:hoyIso(), vs:$("pr-ver").value === "2" ? ["A", "B"] : ["A"],
    qs:qs.slice(0, HOJA_MAX).map(q => ({id:q.id, tipo:q.tipo, ok:q.tipo === "mc" ? +q.ok : q.ok, op:(q.op || []).map(() => ""), pts:q.pts || "", ...(q.tipo === "mc" ? {fx:opsFijas(q.op), h:q.op.map(huellaOp)} : {})}))};
}
function versionDeHoja(H, v){ return versionPrueba(H.qs, v, !H.r207); }
const codHoja = H => H.id.slice(-5).toUpperCase();
/* Si se vuelve a bajar la misma hoja, reemplaza a la anterior; si la prueba cambió, quedan las dos: puede haber copias impresas de cada una */
function guardarHoja(H){
  const l = leerLista(HOJA_KEY, []), igual = x => x.titulo === H.titulo && !!x.r207 === !!H.r207 && JSON.stringify([x.vs, x.qs]) === JSON.stringify([H.vs, H.qs]);
  const ya = l.find(igual);
  if (ya){ H.id = ya.id; H.f = ya.f; const cs = [...(H.cs || []), ...(ya.cs || []).filter(x => !(H.cs || []).some(y => y.cid === x.cid))]; if (cs.length) H.cs = cs; }
  return guardarLista(HOJA_KEY, [H, ...l.filter(x => x !== ya)].slice(0, 40));
}
/* Preguntas a las que se les corrigió la respuesta en el banco después de imprimir la hoja */
function claveCorregida(H){
  const l = leerLista(PREG_KEY, []);
  return H.qs.map((q, i) => {
    const b = l.find(x => x.id === q.id); if (!b || b.tipo !== q.tipo) return null;
    if (q.tipo === "vf") return b.ok !== q.ok ? {i, ok:b.ok} : null;
    if (q.tipo !== "mc" || !q.h) return null;
    const k = q.h.indexOf(huellaOp((b.op || [])[+b.ok]));
    return k >= 0 && k !== q.ok ? {i, ok:k} : null;
  }).filter(Boolean);
}
function opcionesHoja(q){ return q.tipo === "mc" ? q.op.map((_, k) => String.fromCharCode(97 + k)) : q.tipo === "vf" ? ["V", "F"] : []; }
async function pdfHoja(H){
  const JS = await cargarJsPDF(), doc = new JS({unit:"mm", format:"a4"});
  const NP = paginasHoja(H);
  H.vs.forEach((v, n) => { for (let pg = 0; pg < NP; pg++){
    if (n || pg) doc.addPage();
    doc.setFillColor(0, 0, 0); HG.fid.forEach(([x, y]) => doc.rect(x - HG.fs / 2, y - HG.fs / 2, HG.fs, HG.fs, "F"));
    doc.setFont("helvetica", "bold"); doc.setFontSize(13); { const T = doc.splitTextToSize(pdfTxt2(H.titulo), 150); doc.text(T.length > 2 ? [T[0], T[1].replace(/\s*\S*$/, "…")] : T, 30, T.length > 1 ? 23 : 25); }
    doc.setFont("helvetica", "normal"); doc.setFontSize(10.5);
    doc.text("Nombre y apellido: ________________________________   Curso: ________", 30, 37);
    doc.setFontSize(8.5); doc.setTextColor(90); doc.text("Rellená el círculo por completo con birome o lápiz negro. Si te equivocás, avisale a tu docente.", 30, 44); doc.setTextColor(0);
    doc.setFontSize(9.5); doc.text("Número de lista", 30, HG.decY - 7); doc.text("Decenas", 30, HG.decY + 1); doc.text("Unidades", 30, HG.uniY + 1);
    const burbuja = (x, y, t, llena) => { doc.setDrawColor(0); doc.setLineWidth(0.35); if (llena){ doc.setFillColor(0, 0, 0); doc.circle(x, y, HG.r, "FD"); } else { doc.circle(x, y, HG.r, "S"); doc.setTextColor(185); doc.setFontSize(7); doc.text(t, x, y + 0.9, {align:"center"}); doc.setTextColor(0); } };
    for (let d = 0; d < 5; d++) burbuja(HG.numX + d * HG.numDx, HG.decY, String(d));
    for (let u = 0; u < 10; u++) burbuja(HG.numX + u * HG.numDx, HG.uniY, String(u));
    doc.setFontSize(9.5); doc.text("Versión", 30, HG.verY + 1);
    ["A", "B"].forEach((x, k) => burbuja(HG.numX + k * HG.numDx, HG.verY, x, H.vs.length > 1 ? x === v : x === "A"));
    if (H.vs.length > 1){ doc.setFontSize(9); doc.text(`Hoja para la versión ${v}`, HG.numX + 22, HG.verY + 1); }
    if (NP > 1){ doc.setFontSize(9.5); doc.text("Página", PAG_X - 16, PAG_Y + 1); for (let k = 0; k < NP; k++) burbuja(PAG_X + k * HG.numDx, PAG_Y, String(k + 1), k === pg); }
    doc.setLineWidth(0.2); doc.line(24, HG.q0 - 7, 186, HG.q0 - 7);
    const ver = versionDeHoja(H, v);
    ver.forEach((q, i) => {
      if (Math.floor(i / HOJA_PAG) !== pg) return;
      const p = hojaPos(i); doc.setFontSize(9.5); doc.setTextColor(0); doc.text(String(i + 1).padStart(2, " "), p.x, p.y + 1.2);
      const ops = opcionesHoja(q);
      if (ops.length) ops.forEach((t, k) => burbuja(p.x + 12 + k * HG.opDx, p.y, t));
      else { doc.setFontSize(8); doc.setTextColor(110); doc.text("Desarrollo: en hoja aparte", p.x + 9, p.y + 1); doc.setTextColor(0); }
    });
    doc.setFontSize(7.5); doc.setTextColor(140); doc.text(`Hoja ${codHoja(H)} · ${fechaCortaIso(H.f)} · Lapacho${NP > 1 ? ` · página ${pg + 1} de ${NP} · completá el número de lista en todas las páginas` : ""}`, 30, 289); doc.setTextColor(0);
  } });
  return doc.output("blob");
}
/* Lectura: marcas de las esquinas, perspectiva y relleno de cada círculo */
function otsu(g){ const h = new Array(256).fill(0); g.forEach(v => h[v]++); const n = g.length; let sum = 0; for (let i = 0; i < 256; i++) sum += i * h[i]; let sB = 0, wB = 0, best = 0, t = 128; for (let i = 0; i < 256; i++){ wB += h[i]; if (!wB) continue; const wF = n - wB; if (!wF) break; sB += i * h[i]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) ** 2; if (v > best){ best = v; t = i; } } return t; }
function homografia(src, dst){
  const A = [], b = [];
  for (let i = 0; i < 4; i++){ const [x, y] = src[i], [u, v] = dst[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v); }
  for (let c = 0; c < 8; c++){ let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]]; for (let r = 0; r < 8; r++){ if (r === c) continue; const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; } }
  const h = b.map((x, i) => x / A[i][i]);
  return (x, y) => { const w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
}
async function leerHoja(file, H, op = {}){
  const url = URL.createObjectURL(file), im = await loadImg(url); URL.revokeObjectURL(url);
  const k = Math.min(1, 1500 / Math.max(im.naturalWidth, im.naturalHeight)), W = Math.round(im.naturalWidth * k), Hh = Math.round(im.naturalHeight * k);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = Hh; const cx = cv.getContext("2d"); cx.drawImage(im, 0, 0, W, Hh);
  const d = cx.getImageData(0, 0, W, Hh).data, g = new Uint8Array(W * Hh);
  for (let i = 0; i < g.length; i++) g[i] = Math.round(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
  const NP = paginasHoja(H), clamp = (x, m) => x < 0 ? 0 : x > m ? m : x;
  /* cuatro marcas negras: se buscan con un corte de luz general y, si hay sombras, con uno que sigue la luz de cada zona */
  const s = Math.max(1, Math.round(Math.max(W, Hh) / 500)), w2 = Math.floor(W / s), h2 = Math.floor(Hh / s);
  const esquinas = oscuro => {
    const bin = new Uint8Array(w2 * h2);
    for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) bin[y * w2 + x] = oscuro(x * s, y * s) ? 1 : 0;
    const lab = new Uint8Array(w2 * h2), comps = [];
    for (let i = 0; i < bin.length; i++){
      if (!bin[i] || lab[i]) continue;
      const st = [i]; lab[i] = 1; let n = 0, sx = 0, sy = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
      while (st.length){ const p = st.pop(), x = p % w2, y = (p - x) / w2; n++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (const q of [p - 1, p + 1, p - w2, p + w2]){ if (q < 0 || q >= bin.length) continue; if ((q === p - 1 && x === 0) || (q === p + 1 && x === w2 - 1)) continue; if (bin[q] && !lab[q]){ lab[q] = 1; st.push(q); } } }
      comps.push({n, cx:sx / n * s, cy:sy / n * s, bw:x1 - x0 + 1, bh:y1 - y0 + 1, borde:x0 === 0 || y0 === 0 || x1 === w2 - 1 || y1 === h2 - 1});
    }
    const cand = comps.filter(c => !c.borde && c.n > 12 && c.n < w2 * h2 * 0.02 && c.n / (c.bw * c.bh) > 0.72 && c.bw / c.bh > 0.6 && c.bw / c.bh < 1.6);
    const esquina = (fx, fy) => { const L = cand.filter(c => (fx ? c.cx > W * 0.5 : c.cx < W * 0.5) && (fy ? c.cy > Hh * 0.5 : c.cy < Hh * 0.5)); if (!L.length) return null; const mx = Math.max(...L.map(c => c.n)); return L.filter(c => c.n > mx * 0.6).sort((a, b) => Math.hypot(fx ? W - a.cx : a.cx, fy ? Hh - a.cy : a.cy) - Math.hypot(fx ? W - b.cx : b.cx, fy ? Hh - b.cy : b.cy))[0]; };
    const E = [esquina(0, 0), esquina(1, 0), esquina(0, 1), esquina(1, 1)];
    return E.some(e => !e) ? null : E.map(e => [e.cx, e.cy]);
  };
  const luzZona = () => { /* papel más claro alrededor de cada punto */
    const L = Math.max(8, Math.round(Math.max(W, Hh) / 60)), nx = Math.ceil(W / L), ny = Math.ceil(Hh / L), m = new Uint8Array(nx * ny);
    for (let y = 0; y < Hh; y += 2) for (let x = 0; x < W; x += 2){ const k = ((y / L) | 0) * nx + ((x / L) | 0), v = g[y * W + x]; if (v > m[k]) m[k] = v; }
    return (x, y) => { const bx = (x / L) | 0, by = (y / L) | 0; let v = 0; for (let j = by - 1; j <= by + 1; j++) for (let i = bx - 1; i <= bx + 1; i++) if (i >= 0 && j >= 0 && i < nx && j < ny && m[j * nx + i] > v) v = m[j * nx + i]; return v; };
  };
  /* cada círculo se compara con el papel que lo rodea, así una sombra no cuenta como marca */
  const lector = P => {
    const map = homografia(HG.fid, P), px = (x, y) => g[clamp(Math.round(y), Hh - 1) * W + clamp(Math.round(x), W - 1)];
    const papel = (xm, ym) => { const v = []; for (let a = 0; a < 24; a++){ const t = a * Math.PI / 12, [x, y] = map(xm + Math.cos(t) * HG.r * 1.4, ym + Math.sin(t) * HG.r * 1.4); v.push(px(x, y)); } v.sort((a, b) => a - b); return Math.max(1, v[15]); };
    const relleno = (xm, ym) => {
      const ref = papel(xm, ym); let mejor = {f:0, o:0};
      for (const [dx, dy] of [[0, 0], [0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6]]){
        let n = 0, k = 0, sum = 0;
        for (let a = -1.6; a <= 1.61; a += 0.2) for (let b = -1.6; b <= 1.61; b += 0.2){ if (a * a + b * b > 2.6) continue; const [x, y] = map(xm + dx + a, ym + dy + b), v = px(x, y) / ref; n++; sum += Math.min(1, v); if (v < 0.78) k++; }
        if (k / n > mejor.f) mejor = {f:k / n, o:1 - sum / n};
      }
      return mejor;
    };
    /* qué parte de la circunferencia impresa se ve: dice si en ese lugar hay un círculo */
    const aro = (xm, ym) => {
      const ref = papel(xm, ym); let k = 0;
      for (let a = 0; a < 20; a++){ const t = a * Math.PI / 10; let v = 255; for (const q of [0.88, 0.96, 1.04, 1.12]){ const [x, y] = map(xm + Math.cos(t) * HG.r * q, ym + Math.sin(t) * HG.r * q); v = Math.min(v, px(x, y)); } if (v < ref * 0.8) k++; }
      return k / 20;
    };
    return {relleno, aro};
  };
  const fijos = [...[0, 1, 2, 3, 4].map(i => [HG.numX + i * HG.numDx, HG.decY]), ...[...Array(10).keys()].map(i => [HG.numX + i * HG.numDx, HG.uniY]), ...[0, 1].map(i => [HG.numX + i * HG.numDx, HG.verY]), ...(NP > 1 ? Array.from({length:NP}, (_, k) => [PAG_X + k * HG.numDx, PAG_Y]) : [])];
  /* las cuatro marcas son iguales: se prueban las cuatro posiciones de la hoja y queda la que muestra los círculos donde van */
  let L0 = null, puntaje = 0, vistas = false;
  const probar = E => { if (!E) return; vistas = true; [[0, 1, 2, 3], [2, 0, 3, 1], [3, 2, 1, 0], [1, 3, 0, 2]].forEach(o => { const L = lector(o.map(i => E[i])), p = fijos.reduce((a, [x, y]) => a + L.aro(x, y), 0) / fijos.length; if (p > puntaje){ puntaje = p; L0 = L; } }); };
  const t = otsu(g); probar(esquinas((x, y) => g[y * W + x] < t));
  if (puntaje < 0.7){ const luz = luzZona(); for (const c of [0.55, 0.35]){ if (puntaje < 0.7) probar(esquinas((x, y) => g[y * W + x] < luz(x, y) * c)); } }
  if (!vistas) return {error:"No encontré las cuatro marcas negras de las esquinas. Sacá la foto con la hoja entera y bien iluminada."};
  if (puntaje < 0.45) return {error:"No se distinguen los círculos de la hoja. Sacá la foto de frente, enfocada y con las cuatro esquinas a la vista."};
  const {relleno, aro} = L0;
  const elegir = ps => {
    const o = ps.map(([x, y], i) => ({...relleno(x, y), i})).filter(x => x.f >= 0.38).sort((a, b) => b.o - a.o);
    if (!o.length) return null;
    return o[1] && o[1].o > o[0].o * 0.6 ? "doble" : o[0].i; /* una marca borrada queda bastante más clara que la que vale */
  };
  const dec = elegir(fijos.slice(0, 5)), uni = elegir(fijos.slice(5, 15)), aviso = [];
  let version = "A", dudosa = false;
  if (H.vs.length > 1){
    const vI = elegir(fijos.slice(15, 17));
    if (op.version) version = op.version;
    else if (typeof vI === "number") version = vI === 1 ? "B" : "A";
    else dudosa = true;
  }
  let pag = 0; if (NP > 1){ const pI = elegir(fijos.slice(17)); pag = typeof pI === "number" ? pI : -1; }
  if (pag < 0) return {error:"No se pudo leer qué página de la hoja es. Revisá que se vea la parte de arriba completa."};
  /* la hoja tiene que tener los círculos de esta prueba, ni más ni menos */
  const filasDe = v => versionDeHoja(H, v).map((q, i) => ({q, i})).filter(x => Math.floor(x.i / HOJA_PAG) === pag);
  const calza = v => {
    const F = filasDe(v); let mal = 0;
    F.forEach(({q, i}) => { const n = opcionesHoja(q).length, p = hojaPos(i); if ((n && aro(p.x + 12 + (n - 1) * HG.opDx, p.y) < 0.4) || (n < 8 && aro(p.x + 12 + n * HG.opDx, p.y) > 0.75)) mal++; });
    const sig = H.qs.length % HOJA_PAG, u = pag === NP - 1 && sig ? hojaPos(sig) : null;
    return !(u && aro(u.x + 12, u.y) > 0.75 && aro(u.x + 12 + HG.opDx, u.y) > 0.75) && mal <= Math.max(1, F.length * 0.2) ? mal + 1 : 0;
  };
  if (dudosa){ /* no se leyó la versión: si los temas tienen distinta forma, la hoja misma lo dice */
    const cA = calza("A"), cB = calza("B");
    if (cA && cB && cA === cB) aviso.push("No se pudo leer si es la versión A o la B: elegila en «Revisar las respuestas».");
    else version = cB && (!cA || cB < cA) ? "B" : "A";
  }
  if (!calza(version)) return {error:"Los círculos de esta hoja no coinciden con la prueba elegida. Fijate en el código que está al pie de la hoja («Hoja …») y elegí arriba la prueba que corresponde."};
  const filas = filasDe(version);
  const resp = filas.map(({q, i}) => { const ops = opcionesHoja(q); if (!ops.length) return {q, n:i + 1, r:null, des:true}; const p = hojaPos(i); return {q, n:i + 1, r:elegir(ops.map((_, k) => [p.x + 12 + k * HG.opDx, p.y]))}; });
  if (dec === "doble" || uni === "doble") aviso.push("Hay dos números de lista marcados: elegí el estudiante.");
  const lista = typeof uni === "number" && dec !== "doble" ? (dec || 0) * 10 + uni : null;
  return {lista, version, resp, pag, NP, aviso:aviso.join(" ")};
}
/* Junta en A la página que trae R (el mismo estudiante, la misma versión y una página que faltaba) */
const paginasFaltan = R => R.pags ? Array.from({length:R.NP}, (_, k) => k).filter(k => !R.pags.includes(k)).map(k => k + 1) : [];
function fundirHojas(A, R){
  A.pags = [...A.pags, ...R.pags]; A.files = [...A.files, ...R.files]; A.resp = [...A.resp, ...R.resp].sort((a, b) => a.n - b.n);
  A.falta = paginasFaltan(A); A.aviso = [...new Set([A.aviso, R.aviso].filter(Boolean))].join(" ");
  return A;
}
/* Suma hojas leídas a las que ya están: las páginas se juntan aunque se saque una foto por vez */
function sumarHojas(L, nuevas){
  nuevas.forEach(R => {
    if (R.error || !R.NP || R.NP < 2){ L.push(R); return; }
    if (!R.pags){ R.pags = [R.pag]; R.files = [R.file]; R.falta = paginasFaltan(R); }
    const mism = R.lista == null ? [] : L.filter(A => !A.error && A.pags && A.lista === R.lista && A.version === R.version);
    const A = mism.find(x => !x.pags.includes(R.pag));
    if (A) fundirHojas(A, R);
    else if (mism.length) L.push({...R, dup:true});
    else L.push(R);
  });
  return L;
}
/* R.dp: los puntos que puso el docente en cada pregunta de desarrollo, por id */
function puntuarHoja(R, c){
  let tot = 0, ok = 0, des = 0; const mal = [], nada = [], doble = [], dp = R.dp || {};
  R.resp.forEach((x, i) => {
    const pts = ptsNum(x.q), n = x.n || i + 1;
    if (x.des){ if (dp[x.q.id] == null) des += pts; else { tot += pts; ok += dp[x.q.id]; } return; }
    tot += pts;
    if (x.r === crBien(x)) ok += pts; else (x.r === null ? nada : x.r === "doble" ? doble : mal).push(n);
  });
  tot = +tot.toFixed(6); ok = +ok.toFixed(6);
  const max = c ? maxC(c) : 10, n = tot ? Math.max(1, ok / tot * max) : 0;
  const nota = tot && !des ? (c ? redondear(c, n) : Math.round(n * 2) / 2) : null; /* con la escala y el redondeo del curso */
  return {tot, ok, des, nota, mal, nada, doble};
}
/* El lugar de la respuesta correcta en esa versión de la hoja */
const crBien = x => x.q.tipo === "mc" ? x.q.perm.indexOf(+x.q.ok) : x.q.ok === "V" ? 0 : 1;
/* por: lo leído de cada prueba, para no perderlo al cambiar de prueba o cerrar. Solo en memoria */
const CR = {hoja:"", cid:"", eid:"", res:[], leyendo:false, parar:false, fotos:true, por:{}, msj:""};
const crHoja = () => { const hs = leerLista(HOJA_KEY, []); return hs.find(h => h.id === CR.hoja) || hs[0]; };
/* El curso de esa prueba: el que se pidió si está entre los suyos; si no, el que la tomó y todavía no tiene las notas */
function crCursoDe(H, c){
  const C = cdatos().cursos, L = ((H && H.cs) || []).filter(x => C.some(y => y.id === x.cid)), hoy = hoyIso(); if (c && (!L.length || L.some(x => x.cid === c.id))) return c.id;
  if (!L.length) return (cursoSel() || {}).id || "";
  const sin = L.filter(x => !(C.find(y => y.id === x.cid).evals || []).some(e => e.hoja === H.id)), P = sin.length ? sin : L;
  return (P.filter(x => x.fe && x.fe <= hoy).sort((a, b) => b.fe.localeCompare(a.fe))[0] || P[0]).cid;
}
/* Con curso: desde «Notas» de ese curso. Con hid: una hoja en particular */
function abrirCorregir(c, hid){
  const hs = leerLista(HOJA_KEY, []);
  if (!hs.length){ toast("Primero armá una prueba en «Preguntas y pruebas» y descargá su hoja de respuestas."); return; }
  if (!CR.leyendo){
    const sigue = CR.res.length && hs.some(h => h.id === CR.hoja) && cursoCR() && crFaltan().length;
    const suya = c && hs.find(h => (h.cs || []).some(x => x.cid === c.id)), id = hid && hs.some(h => h.id === hid) ? hid : suya && !(sigue && CR.cid === c.id) ? suya.id : hs.some(h => h.id === CR.hoja) ? CR.hoja : hs[0].id;
    if (!sigue){ CR.res.forEach(crSoltar); Object.assign(CR, {hoja:id, res:[], msj:""}); const H = hs.find(h => h.id === id); CR.cid = c ? c.id : crCursoDe(H); crEval(); }
    else { if (id !== CR.hoja) crCambiarHoja(id); CR.res.forEach(recalcularHoja); }
  }
  abrirDialogo("corregir"); renderCorregir();
}
/* La fecha en que se tomó (de la hoja o de la agenda; si no se sabe, hoy) y la evaluación donde van las notas */
function crEval(){
  const H = crHoja(), c = cursoCR(), hoy = hoyIso(), x = c && ((H && H.cs) || []).find(y => y.cid === c.id), g = c && H && (c.agenda || []).find(y => y.tipo === "evaluacion" && y.f && y.f <= hoy && y.f >= H.f && norm(y.t || "") === norm(H.titulo || ""));
  const f = (x && x.fe) || (g && g.f) || hoy; CR.fe = f > hoy ? hoy : f; CR.eid = evalDeHoja();
}
/* El día de la evaluación elegida, o el que se va a poner en la nueva */
const crDia = () => { const c = cursoCR(), e = c && CR.eid && (c.evals || []).find(x => x.id === CR.eid); return (e && e.f) || CR.fe || hoyIso(); };
const cursoCR = () => cdatos().cursos.find(x => x.id === CR.cid) || null;
/* la evaluación que ya se creó con esta hoja, para que una segunda tanda de fotos no abra otra */
function evalDeHoja(){ const c = cursoCR(), H = crHoja(), x = c && H && (H.cs || []).find(y => y.cid === c.id), e = c && CR.hoja && ((c.evals || []).find(x => x.hoja === CR.hoja) || (x && x.fe && (c.evals || []).find(e => e.f === x.fe && !e.hoja))); return e ? e.id : ""; }
function recalcularHoja(r){ if (r.error) return; const c = cursoCR(); r.p = puntuarHoja(r, c); if (r.falta && r.falta.length) r.p.nota = null; if (!r.man) r.nota = r.p.nota; }
/* La nota que ya tiene esa persona en la evaluación elegida */
function crPrevia(r){ const c = cursoCR(), v = c && CR.eid && r.aid ? ((c.notas || {})[r.aid] || {})[CR.eid] : ""; return v == null ? "" : String(v); }
const crCargada = r => r.nota != null && crPrevia(r) !== "" && numAR(crPrevia(r)) === r.nota;
const crRepe = r => !!r.aid && CR.res.some(x => x !== r && !x.error && x.aid === r.aid);
const crLista = r => !r.error && r.aid && r.nota != null && !crRepe(r) && !crCargada(r) && (crPrevia(r) === "" || r.pisa);
/* Lo que todavía no terminó de usarse: mientras haya algo, se conserva al cerrar */
const crFaltan = () => CR.res.filter(r => !r.error && !crCargada(r));
function crSoltar(r){ (r.url || []).forEach(u => URL.revokeObjectURL(u)); r.url = null; }
const crY = L => L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} y ${L[L.length - 1]}`;
/* ---------- Lo que costó más ---------- */
function crCosto(H){
  const T = {}, B = leerLista(PREG_KEY, []);
  CR.res.forEach(r => { if (!r.error) r.resp.forEach(x => { if (x.des) return; const t = T[x.q.id] || (T[x.q.id] = {n:0, ok:0, op:{}}); t.n++; if (x.r === crBien(x)) t.ok++; else if (typeof x.r === "number"){ const k = x.q.tipo === "mc" ? x.q.perm[x.r] : x.r; t.op[k] = (t.op[k] || 0) + 1; } }); });
  return H.qs.map((q, i) => {
    const t = T[q.id]; if (!t) return null;
    const b = B.find(x => x.id === q.id), m = Object.entries(t.op).sort((a, z) => z[1] - a[1])[0];
    /* el texto de la opción sale del banco por su huella: puede haber cambiado de lugar */
    const tx = !m ? "" : q.tipo === "vf" ? (m[0] === "0" ? "Verdadero" : "Falso") : b && q.h ? (b.op || []).find(o => huellaOp(o) === q.h[+m[0]]) || "" : "";
    return {i:i + 1, n:t.n, ok:t.ok, e:b ? pregCorta(b) : "", err:m ? m[1] : 0, tx, l:m && q.tipo === "mc" ? String.fromCharCode(97 + +m[0]) : ""};
  }).filter(Boolean);
}
function crHtmlCosto(H){
  const L = crCosto(H), C = L.filter(x => x.n >= 3 && x.ok / x.n < 0.6).sort((a, b) => a.ok / a.n - b.ok / b.n || a.i - b.i).slice(0, 5);
  if (!C.length) return L.some(x => x.n >= 3) ? `<p class="hint">Más de la mitad acertó cada pregunta.</p>` : "";
  return `<h3>Para retomar en clase</h3><ul class="crr-cos">${C.map(x => `<li><b>${x.ok}<span class="sr-only"> aciertos</span> de ${x.n}</b><div>Pregunta ${x.i}${x.e ? `. <span class="crr-e">${esc(x.e)}</span>` : ""}${x.err >= 2 ? `<small>${x.err} marcaron ${x.tx ? `«${esc(x.tx)}»` : `la opción ${x.l}`}</small>` : ""}</div></li>`).join("")}</ul>${H.vs.length > 1 ? `<p class="hint">Los números son los de la versión A.</p>` : ""}`;
}
/* ---------- Pantalla ---------- */
function crHtmlRes(){
  const H = crHoja(), c = cursoCR(), L = CR.res.filter(r => !r.error), E = CR.res.length - L.length; if (!CR.res.length || !H) return "";
  const N = L.filter(r => r.nota != null), car = L.filter(crCargada).length, rev = L.filter(r => !r.aid || crRepe(r) || r.nota == null || r.aviso || r.p.doble.length).length;
  const con = new Set(L.map(r => r.aid)), fe = crDia(), m = c ? (c.asis || {})[fe] || {} : {}, S = c ? alumnosActivos(c).filter(a => !con.has(a.id)) : [], F = S.filter(a => m[a.id] === "A"), P = S.filter(a => m[a.id] !== "A"), nom = l => l.map(a => gpNombre(a.n)).map(esc).join("; ");
  const k = claveCorregida(H), D = [N.length ? `Promedio ${coma(+(N.reduce((a, r) => a + r.nota, 0) / N.length).toFixed(1))}.` : "", rev ? `${rev === 1 ? "Hay una para revisar" : `Hay ${rev} para revisar`}.` : "", car ? `${car === 1 ? "Una ya está cargada" : `${car} ya están cargadas`} en «Notas».` : ""].filter(Boolean).join(" ");
  return `<p class="crr-tot">${L.length === 1 ? "1 hoja leída" : `${L.length} hojas leídas`}${E ? ` y ${E} ${E === 1 ? "foto que no sirvió" : "fotos que no sirvieron"}` : ""}</p>${D ? `<p class="hint">${D}</p>` : ""}
    ${k.length ? `<p class="aviso-c">Después de imprimir esta hoja cambiaste la respuesta correcta de ${k.length === 1 ? `la pregunta ${k[0].i + 1}` : `las preguntas ${crY(k.map(x => x.i + 1))}`} (numeración de la versión A). <button type="button" class="linkbtn" data-cr="clave">Corregir con la respuesta nueva</button></p>` : ""}
    ${L.length && P.length ? `<p class="hint">Sin hoja: ${nom(P)}.</p>` : ""}${L.length && F.length ? `<p class="hint">${fe === hoyIso() ? "Hoy" : `El ${dm(fechaDe(fe))}`} ${F.length === 1 ? "faltó" : "faltaron"}: ${nom(F)}.</p>` : ""}
    ${crHtmlCosto(H)}`;
}
function crHtmlHoja(r, i){
  const H = crHoja(), c = cursoCR(), al = c ? alumnosActivos(c) : [];
  const foto = `<details class="crr-foto" data-crfoto="${i}"><summary data-crsf="${i}">Ver la foto</summary></details>`, quitar = `<button type="button" class="linkbtn" data-crx="${i}">Quitar</button>`;
  if (r.error) return `<p><b>No se pudo usar${r.file && r.file.name ? ` ${esc(r.file.name)}` : " una foto"}.</b> ${esc(r.error)}</p>${r.file ? foto : ""}<div>${quitar}</div>`;
  const pre = crPrevia(r), a = al.find(x => x.id === r.aid), quien = a ? gpNombre(a.n) : `la hoja ${i + 1}`, p = r.p, U = (L, uno, mas) => L.length ? `${L.length === 1 ? uno : mas} ${crY(L)}` : "";
  const E = [U(p.mal, "mal la", "mal las"), U(p.nada, "sin marcar la", "sin marcar las"), U(p.doble, "con dos marcas la", "con dos marcas las")].filter(Boolean).join("; ");
  const av = [r.aviso || "", crRepe(r) ? "Hay otra hoja con el mismo nombre. Elegí de quién es cada una o quitá la que sobra." : "", !r.aid && !/dos números/.test(r.aviso || "") ? (r.lista ? `La hoja dice número de lista ${r.lista}, y el curso tiene ${al.length}.` : "No tiene número de lista marcado: elegí de quién es.") : "", r.falta && r.falta.length ? `Falta la foto de la página ${crY(r.falta)}.` : ""].filter(Boolean);
  const des = r.resp.filter(x => x.des), dp = r.dp || {}, S = r.sel != null ? r.resp[r.sel] : null;
  return `<div class="crr-c"><label>De quién es<select data-cra="${i}"><option value="">Elegí</option>${al.map((x, n) => `<option value="${esc(x.id)}"${r.aid === x.id ? " selected" : ""}>${n + 1}. ${esc(x.n)}</option>`).join("")}</select></label><label>Nota<input data-crn="${i}" inputmode="decimal" autocomplete="off" aria-label="Nota de ${esc(quien)}" value="${r.nota != null ? coma(r.nota) : ""}"${c && r.nota != null ? malNota(c, coma(r.nota)) : ""}></label></div>
    <div class="crr-pt"><p>${coma(p.ok)} de ${coma(p.tot)} ${p.tot === 1 ? "punto" : "puntos"}${E ? `: ${E}` : p.des ? "" : ", todo bien"}.${p.des ? ` Falta corregir el desarrollo.` : ""}${r.man && p.nota != null && p.nota !== r.nota ? ` Por los puntos sería ${coma(p.nota)}.` : ""}</p>${quitar.replace(">Quitar", ` aria-label="Quitar ${a ? "la hoja de " : ""}${esc(quien)}">Quitar`)}</div>
    ${av.map(t => `<p class="aviso-c">${esc(t)}</p>`).join("")}
    ${des.length ? `<div class="crr-des">${des.map(x => `<label>Desarrollo, pregunta ${x.n}<input data-crd="${i}:${esc(x.q.id)}" inputmode="decimal" autocomplete="off" value="${dp[x.q.id] != null ? coma(dp[x.q.id]) : ""}"> de ${coma(ptsNum(x.q))}</label>`).join("")}</div>` : ""}
    ${crCargada(r) ? `<p class="crr-ok">Cargada en «Notas»</p>` : pre !== "" && r.nota != null ? `<label class="cond-check"><input type="checkbox" data-crp="${i}"${r.pisa ? " checked" : ""}> Ya tiene ${esc(pre)} en esa evaluación. Reemplazarla por ${coma(r.nota)}</label>` : ""}
    <details class="cur-sub" data-crab="${i}"${r.ab ? " open" : ""}><summary data-crsu="${i}">Revisar las respuestas</summary><div class="crr-hoja">
      ${H.vs.length > 1 ? `<label>Versión <select data-crv="${i}">${H.vs.map(v => `<option value="${v}"${v === r.version ? " selected" : ""}>${v}</option>`).join("")}</select></label>` : ""}
      <p class="hint">Si algún círculo se leyó mal, tocalo y corregilo.</p>
      <ol class="crr-q">${r.resp.map((x, j) => { if (x.des) return `<li><button type="button" class="des" disabled><span class="sr-only">Pregunta </span>${x.n}<i aria-hidden="true">D</i><span class="sr-only">, desarrollo</span></button></li>`; const O = opcionesHoja(x.q), b = crBien(x), k = x.r === b ? "" : typeof x.r === "number" ? "mal" : "nada"; return `<li><button type="button"${k ? ` class="${k}"` : ""} data-crq="${i}:${j}" aria-expanded="${r.sel === j}"><span class="sr-only">Pregunta </span>${x.n}<i aria-hidden="true">${x.r === null ? "" : x.r === "doble" ? "?" : O[x.r]}</i><span class="sr-only">, ${x.r === null ? "sin marcar" : x.r === "doble" ? "dos marcas" : `marcó ${O[x.r]}`}, ${k ? `era ${O[b]}` : "bien"}</span></button></li>`; }).join("")}</ol>
      ${S ? `<div class="crr-op" role="group" aria-label="Pregunta ${S.n}"><p>Pregunta ${S.n}: ¿qué marcó? La correcta es ${opcionesHoja(S.q)[crBien(S)]}.</p>${opcionesHoja(S.q).map((o, z) => `<button type="button" class="btn btn-sm" data-cro="${i}:${z}" aria-pressed="${S.r === z}">${o}</button>`).join("")}<button type="button" class="btn btn-sm" data-cro="${i}:n" aria-pressed="${S.r === null}">Nada</button></div>` : ""}
      ${foto}</div></details>`;
}
function crHtmlPie(){
  if (!CR.res.some(r => !r.error)) return "";
  const n = CR.res.filter(crLista).length;
  return `<label class="cond-check"><input type="checkbox" id="cr-fotos"${CR.fotos ? " checked" : ""}> Guardar la foto de cada hoja en la carpeta de cada estudiante</label>
    <div class="cur-bar"><button type="button" class="btn btn-primary" data-cr="cargar">${n ? `Cargar ${n === 1 ? "1 nota" : `${n} notas`} en «Notas»` : "Guardar las fotos"}</button>${CR.res.some(r => !r.error && crCargada(r)) ? `<button type="button" class="btn" data-cr="ver">Ver en «Notas»</button>` : ""}</div>`;
}
/* La prueba se armó para otro curso: se avisa antes de cargar */
function crOtroCurso(){
  const H = crHoja(), c = cursoCR(), L = ((H && H.cs) || []).map(x => cdatos().cursos.find(y => y.id === x.cid)).filter(Boolean);
  return c && L.length && !L.includes(c) ? `<p class="aviso-c">Esta prueba la armaste para ${esc(listaNatural(L.map(x => x.curso || "otro curso")))}. Fijate si el curso es el correcto antes de cargar las notas.</p>` : "";
}
function renderCorregir(){
  const hs = leerLista(HOJA_KEY, []), H = crHoja(), D = cdatos(), c = cursoCR(), no = CR.leyendo ? " disabled" : "";
  $("cr-panel").innerHTML = `<div class="cfg-grid"><div class="f"><label for="cr-h">Prueba</label><select id="cr-h"${no}>${hs.map(h => `<option value="${esc(h.id)}"${h.id === (H || {}).id ? " selected" : ""}>${esc(h.titulo)}, ${fechaCortaIso(h.f)} (hoja ${codHoja(h)})</option>`).join("")}</select></div>
    <div class="f"><label for="cr-c">Curso</label><select id="cr-c"${no}>${c ? "" : `<option value="">${D.cursos.length ? "Elegí" : "Sin cursos"}</option>`}${D.cursos.map(x => `<option value="${esc(x.id)}"${c && x.id === c.id ? " selected" : ""}>${esc(nombreCurso(x))}</option>`).join("")}</select></div>
    <div class="f"><label for="cr-e">Cargar las notas en</label><select id="cr-e"${no}><option value="">Una evaluación nueva</option>${c ? (c.evals || []).map(e => `<option value="${esc(e.id)}"${CR.eid === e.id ? " selected" : ""}>${esc(e.t)}${e.f ? `, ${dm(fechaDe(e.f))}` : ""}</option>`).join("") : ""}</select></div><div class="f" id="cr-f-f"${CR.eid ? " hidden" : ""}><label for="cr-f">Qué día la tomaste</label><input type="date" id="cr-f" max="${hoyIso()}" value="${esc(CR.fe || hoyIso())}"${no}></div></div>
    <div id="cr-av">${crOtroCurso()}</div>
    ${CR.leyendo ? `<div class="crr-lee"><p id="cr-est">Leyendo las hojas…</p><button type="button" class="btn btn-sm" data-cr="parar">Parar</button></div>` : `<label class="btn${CR.res.length ? "" : " btn-primary"} foto-btn fi-btn">${CR.res.length ? "Sumar más hojas" : "Sacar o elegir fotos de las hojas"}<input type="file" accept="image/*,application/pdf" multiple hidden id="cr-file"></label>`}
    ${CR.res.length ? "" : `<p class="hint">Sacá una foto por hoja, con la hoja entera y las cuatro marcas negras de las esquinas a la vista. Se leen en tu dispositivo: nada sale de ahí.</p>`}
    <div id="cr-res"></div><ol class="crr-l">${CR.res.map((r, i) => `<li class="crr" data-cri="${i}">${crHtmlHoja(r, i)}</li>`).join("")}</ol><div id="cr-pie"></div><p class="sr-only" role="status" id="cr-voz"></p>`;
  crPintar();
}
/* Lo que depende de cada hoja, sin tocar la lista. Con i, vuelve a dibujar esa hoja y las que comparten el nombre */
function crPintar(i){
  $("cr-res").innerHTML = crHtmlRes(); $("cr-pie").innerHTML = crHtmlPie();
  if (i != null){ const li = $("cr-panel").querySelector(`[data-cri="${i}"]`); if (li) li.innerHTML = crHtmlHoja(CR.res[i], i); }
}
function crTodas(){ CR.res.forEach((_, i) => crPintar(i)); }
const crFoco = s => { const f = $("cr-panel").querySelector(s); if (f) f.focus({preventScroll:true}); };
async function procesarHojas(files){
  const H = crHoja(); if (!H || CR.leyendo) return;
  const c = cursoCR(), al = c ? alumnosActivos(c) : [];
  CR.leyendo = true; CR.parar = false; renderCorregir(); crFoco('[data-cr="parar"]');
  const crudos = []; let fs2 = [];
  try {
    fs2 = await expandirPDFs([...files], 40);
    for (let i = 0; i < fs2.length && !CR.parar; i++){
      const t = `Leyendo la hoja ${i + 1} de ${fs2.length}…`, e = $("cr-est"); if (e) e.textContent = t; if (!i || (i + 1) % 5 === 0) $("cr-voz").textContent = t;
      try { const R = await leerHoja(fs2[i], H); crudos.push({...R, file:fs2[i]}); }
      catch (err) { crudos.push({error:"No se pudo leer esta foto.", file:fs2[i]}); }
    }
  } finally { CR.leyendo = false; }
  sumarHojas(CR.res, crudos);
  CR.res = CR.res.map(R => R.dup ? {error:`La página ${R.pag + 1} de la lista número ${R.lista} está repetida. Se usó la primera foto.`, file:R.file} : R);
  CR.res.forEach(R => { if (R.error) return; if (R.aid === undefined){ const a = R.lista && al[R.lista - 1]; R.aid = a ? a.id : ""; if (/versión A o la B/.test(R.aviso || "")) R.ab = true; } recalcularHoja(R); });
  renderCorregir(); crFoco("#cr-file"); const T = document.querySelector("#cr-res .crr-tot"); if (T) $("cr-voz").textContent = T.textContent;
  if (CR.parar) toast(`Se leyeron ${crudos.length} de ${fs2.length}.`);
}
async function cargarNotasHojas(){
  const D = cdatos(), c = cursoCR(), H = crHoja(); if (!c){ toast("Elegí el curso."); return; }
  const V = CR.res.filter(r => !r.error), fuera = V.find(r => crLista(r) && !notaOk(c, coma(r.nota))), U = V.filter(r => r.aid && !crRepe(r)), L = U.filter(crLista);
  if (fuera){ avisarNota(c, coma(fuera.nota)); crFoco(`[data-crn="${CR.res.indexOf(fuera)}"]`); return; }
  if (!U.length){ toast(V.some(r => r.aid) ? "Hay hojas con el mismo nombre: revisá de quién es cada una." : "Elegí de quién es cada hoja antes de cargar."); return; }
  let nueva = false;
  if (L.length && !(CR.eid && (c.evals || []).some(e => e.id === CR.eid))){ CR.eid = nuevoIdC("e"); nueva = true; c.evals = [...(c.evals || []), {id:CR.eid, hoja:H.id, t:H.titulo || "Evaluación", p:periodoDe(c, crDia()), f:crDia()}]; }
  const eid = CR.eid, antes = L.map(r => [r, crPrevia(r)]), ids = []; let mal = 0;
  c.notas = c.notas || {};
  L.forEach(r => { (c.notas[r.aid] = c.notas[r.aid] || {})[eid] = coma(r.nota); });
  cguardar();
  if (CR.fotos) for (const r of U){ if (r.fot) continue; r.fot = true; for (const fl of (r.files || [r.file]).filter(Boolean)){ try { const id = nuevoIdC("f"); await fotoPut({id, cid:c.id, f:hoyIso(), data:await achicarFoto(fl), ts:Date.now(), aid:r.aid, cat:"prueba", t:H.titulo || "Evaluación", eid}); ids.push([r, id]); } catch (e) { mal++; logSilencioso(e); } } }
  renderTuDia(); if ($("corregir").open){ renderCorregir(); crFoco('[data-cr="ver"]'); }
  const pend = V.filter(r => !crCargada(r)).length, n = L.length;
  toast(`${n ? `${n} ${n === 1 ? "nota cargada" : "notas cargadas"} en ${c.curso || "el curso"}` : ids.length ? "Fotos guardadas" : "No había nada nuevo para guardar"}${pend ? `. ${pend === 1 ? "Queda 1 hoja" : `Quedan ${pend} hojas`} sin cargar` : ""}${mal ? ". No se pudieron guardar todas las fotos" : ""}.`, n || ids.length ? {label:"Deshacer", fn:() => {
    antes.forEach(([r, v]) => { const m = c.notas[r.aid]; if (!m) return; if (v === "") delete m[eid]; else m[eid] = v; });
    if (nueva && !Object.values(c.notas).some(m => m && m[eid] != null && m[eid] !== "")){ c.evals = c.evals.filter(e => e.id !== eid); if (CR.eid === eid) CR.eid = ""; }
    ids.forEach(([r, id]) => { r.fot = false; fotoDel(id).catch(logSilencioso); }); cguardar(); renderTuDia(); if ($("corregir").open) renderCorregir(); toast("Listo: quedó como estaba.");
  }} : undefined);
}
function crCambiarHoja(id){
  CR.por[CR.hoja] = {res:CR.res, cid:CR.cid, eid:CR.eid, fe:CR.fe}; const p = CR.por[id];
  CR.hoja = id; CR.res = p ? p.res : []; if (p && p.res.length && cdatos().cursos.some(x => x.id === p.cid)) CR.cid = p.cid; else CR.cid = crCursoDe(crHoja(), cursoCR());
  crEval(); if (p && p.res.length){ CR.eid = p.eid; CR.fe = p.fe || CR.fe; }
}
function bindCorregir(){
  const D = $("corregir");
  D.addEventListener("toggle", e => {
    const t = e.target; if (t.dataset.crab != null){ const r = CR.res[+t.dataset.crab]; if (r) r.ab = t.open; }
    if (t.dataset.crfoto != null && t.open && !t.querySelector("img")){
      const r = CR.res[+t.dataset.crfoto]; if (!r) return;
      if (!r.url) r.url = (r.files || [r.file]).filter(Boolean).map(f => URL.createObjectURL(f));
      r.url.forEach(u => { const im = new Image(); im.alt = "Foto de la hoja"; im.src = u; t.appendChild(im); });
    }
  }, true);
  D.addEventListener("change", async e => {
    const t = e.target;
    if (t.id === "cr-file"){ const f = [...(t.files || [])]; t.value = ""; if (f.length) await procesarHojas(f); return; }
    if (t.id === "cr-h"){ crCambiarHoja(t.value); renderCorregir(); crFoco("#cr-h"); return; }
    if (t.id === "cr-c"){ CR.cid = t.value; crEval(); const c = cursoCR(), al = c ? alumnosActivos(c) : []; CR.res.forEach(r => { if (r.error) return; r.aid = r.lista && al[r.lista - 1] ? al[r.lista - 1].id : ""; r.fot = false; r.pisa = false; recalcularHoja(r); }); renderCorregir(); crFoco("#cr-c"); return; }
    if (t.id === "cr-f"){ CR.fe = t.value && t.value <= hoyIso() ? t.value : hoyIso(); t.value = CR.fe; crPintar(); return; }
    if (t.id === "cr-e"){ CR.eid = t.value; $("cr-f-f").hidden = !!CR.eid; CR.res.forEach(r => { r.pisa = false; }); crTodas(); return; }
    if (t.id === "cr-fotos"){ CR.fotos = t.checked; return; }
    if (t.dataset.crp != null){ CR.res[+t.dataset.crp].pisa = t.checked; crPintar(); return; }
    if (t.dataset.cra != null){
      let i = +t.dataset.cra; const r = CR.res[i]; r.aid = t.value; if (r.aid) r.aviso = (r.aviso || "").replace(/Hay dos números de lista[^.]*\./, "").trim(); r.pisa = false; r.fot = false;
      const o = r.aid && r.pags ? CR.res.findIndex(x => x !== r && !x.error && x.pags && x.aid === r.aid && x.version === r.version && !x.pags.some(k => r.pags.includes(k))) : -1;
      if (o >= 0){ const A = fundirHojas(CR.res[o], r); A.dp = {...(r.dp || {}), ...(A.dp || {})}; A.sel = null; crSoltar(A); crSoltar(r); recalcularHoja(A); CR.res = CR.res.filter(x => x !== r); i = CR.res.indexOf(A); renderCorregir(); } else crTodas();
      crFoco(`[data-cra="${i}"]`); return;
    }
    if (t.dataset.crv != null){
      const i = +t.dataset.crv, r = CR.res[i], H = crHoja(), v = t.value, L = [];
      for (const fl of r.files || [r.file]){ try { L.push({...await leerHoja(fl, H, {version:v}), file:fl}); } catch (err) { L.push({error:"x"}); } }
      if (L.some(x => x.error)) toast("Con esa versión los círculos no coinciden con la foto.");
      else { const N = L.map(x => ({...x, pags:x.NP > 1 ? [x.pag] : undefined, files:x.NP > 1 ? [x.file] : undefined})).reduce((A, R) => fundirHojas(A, R)); if (N.pags) N.falta = paginasFaltan(N); Object.assign(r, {version:v, resp:N.resp, aviso:N.aviso, sel:null}); recalcularHoja(r); }
      const j = CR.res.indexOf(r); if (j >= 0){ crPintar(j); crFoco(`[data-crv="${j}"]`); } return;
    }
    if (t.dataset.crd != null){
      const s = t.dataset.crd, i = +s.split(":")[0], id = s.slice(s.indexOf(":") + 1), r = CR.res[i], x = r.resp.find(y => y.q.id === id), n = numAR(t.value), mx = ptsNum(x.q);
      r.dp = r.dp || {};
      if (!t.value.trim()) delete r.dp[id]; else if (!isFinite(n) || n < 0 || n > mx){ t.setAttribute("aria-invalid", "true"); toast(`Escribí los puntos de 0 a ${coma(mx)}.`); return; } else r.dp[id] = n;
      t.removeAttribute("aria-invalid"); recalcularHoja(r); crDespues(i); return;
    }
    if (t.dataset.crn != null){
      const i = +t.dataset.crn, r = CR.res[i], c = cursoCR(), n = numAR(t.value);
      r.man = !!t.value.trim(); r.nota = isFinite(n) && n >= 0 ? n : null; if (r.man && r.nota == null){ r.man = false; toast("Escribí la nota con números."); }
      if (!r.man) recalcularHoja(r);
      if (r.nota != null && c) avisarNota(c, coma(r.nota));
      crDespues(i);
    }
  });
  /* Se espera a que el foco pase al campo siguiente, para no perderlo al volver a dibujar la hoja */
  function crDespues(i){ setTimeout(() => { const a = document.activeElement, d = a && $("cr-panel").contains(a) ? Object.entries(a.dataset).find(([k]) => /^cr/.test(k)) : null, tx = a && a.matches("input:not([type=checkbox])") ? a.value : null; crPintar(i); if (d){ const f = [...$("cr-panel").querySelectorAll(`[data-${d[0]}]`)].find(x => x.dataset[d[0]] === d[1]); if (f && f !== a){ f.focus({preventScroll:true}); if (tx != null && f.matches("input")){ f.value = tx; f.select(); } } } }, 0); }
  D.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.crx != null){ const i = +d.crx, [r] = CR.res.splice(i, 1); renderCorregir(); crFoco(CR.res.length ? `[data-crx="${Math.min(i, CR.res.length - 1)}"]` : "#cr-file"); const res = CR.res; toast("Hoja quitada.", {label:"Deshacer", fn:() => { res.splice(Math.min(i, res.length), 0, r); if ($("corregir").open) renderCorregir(); }}); return; }
    if (d.crq){ const [i, j] = d.crq.split(":").map(Number), r = CR.res[i]; r.sel = r.sel === j ? null : j; crPintar(i); crFoco(`[data-crq="${i}:${j}"]`); return; }
    if (d.cro){ const [i, v] = d.cro.split(":"), r = CR.res[+i], x = r.resp[r.sel], j = r.sel; x.r = v === "n" ? null : +v; r.sel = null; recalcularHoja(r); crPintar(+i); crFoco(`[data-crq="${i}:${j}"]`); $("cr-voz").textContent = `Pregunta ${x.n} corregida.${r.nota != null ? ` Nota ${coma(r.nota)}.` : ""}`; return; }
    if (d.cr === "parar"){ CR.parar = true; b.disabled = true; return; }
    if (d.cr === "ver"){ const c = cursoCR(); if (!c) return; cdatos().sel = c.id; cerrarDialogo("corregir"); PNT.ev = ""; abrirMiCurso("notas"); return; }
    if (d.cr === "cargar"){ b.disabled = true; try { await cargarNotasHojas(); } finally { b.disabled = false; } return; }
    if (d.cr !== "clave") return;
    const l = leerLista(HOJA_KEY, []), H = l.find(h => h.id === CR.hoja); if (!H) return;
    claveCorregida(H).forEach(z => { H.qs[z.i].ok = z.ok; CR.res.forEach(r => { if (!r.error) r.resp.forEach(y => { if (y.q.id === H.qs[z.i].id) y.q.ok = z.ok; }); }); });
    guardarLista(HOJA_KEY, l); CR.res.forEach(recalcularHoja); renderCorregir(); crFoco("#cr-file"); toast("Listo: se corrige con la respuesta nueva. Las notas que ya cargaste no cambian hasta que las reemplaces.");
  });
  $("pr-hoja").addEventListener("click", async () => {
    const H = hojaDesdePrueba(); if (!H){ toast("Marcá las preguntas de la prueba."); return; }
    if (!H.qs.some(q => opcionesHoja(q).length)){ toast("La hoja de respuestas sirve para preguntas de opción múltiple o verdadero o falso."); return; }
    if (preguntasElegidas().length > HOJA_MAX){ toast(`La hoja de respuestas admite hasta ${HOJA_MAX} preguntas.`); return; }
    if (H.qs.some(q => q.op.length > 8)){ toast("Hay una pregunta con más de ocho opciones: no entran en la hoja de respuestas."); return; }
    try { if (!guardarHoja(H)) return; const b = await pdfHoja(H); await guardarArchivo(`hoja-de-respuestas-${slug(H.titulo)}.pdf`, b, "Hoja de respuestas descargada. Imprimila junto con la prueba."); prUsada(); }
    catch (err) { toast(err && err.message === "red" ? "Para armar el PDF hace falta conexión la primera vez." : "No se pudo armar la hoja."); }
  });
  $("pr-corregir").addEventListener("click", () => abrirCorregir());
  $("cur-panel").addEventListener("click", e => { if (e.target.closest("[data-crabrir]")) abrirCorregir(cursoSel()); });
}

