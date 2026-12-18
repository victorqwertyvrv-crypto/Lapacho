/* Lapacho: sopa de letras y crucigrama para imprimir (desde la versión 152 aligerada).
   Suma «Sopa de letras y crucigrama» en Herramientas, junto a «Carteles para el aula». El docente escribe
   las palabras del tema (y la pista después de dos puntos para el crucigrama), elige la dificultad y baja un
   PDF A4 con la actividad y, si quiere, una hoja de soluciones. Todo se arma en el teléfono, sin conexión.
   La hoja trae renglones en blanco para el nombre y el curso, que se completan a mano: no pide ni guarda datos
   de estudiantes. No guarda nada: lo escrito queda en memoria mientras la app está abierta y se comparte con
   «Bingo y memotest».
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && typeof cargarJsPDF === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const hacerSlug = t => { try { if (typeof slug === "function") return slug(t); } catch (e) {} return String(t || "actividad").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "actividad"; };
  const MAXP = 20, MAXL = 15;

  /* Lo escrito se comparte con «Bingo y memotest», solo en memoria. */
  const T = window.lpPalabrasTema = window.lpPalabrasTema || {tit: "", pal: ""};
  const S = {tipo: "sopa", dif: "media", sol: true, sopa: null, cruci: null, ver: false};

  /* ---------- palabras ---------- */
  /* Mayúsculas sin tildes, pero la Ñ queda: «Ñandú» → «ÑANDU». Se sacan espacios, guiones y signos. */
  function limpiar(t){
    return String(t || "").toUpperCase().replace(/Ñ/g, "\u0001").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\u0001/g, "Ñ").replace(/[^A-ZÑ]/g, "");
  }
  function leer(){
    const vistos = new Set(), lista = [], largas = [], cortas = [];
    T.pal.split("\n").forEach(l => {
      l = l.trim(); if (!l) return;
      const k = l.indexOf(":"), orig = (k > 0 ? l.slice(0, k) : l).trim(), pista = k > 0 ? l.slice(k + 1).trim() : "";
      const w = limpiar(orig);
      if (w.length < 2){ if (orig) cortas.push(orig); return; }
      if (w.length > MAXL){ largas.push(orig); return; }
      if (vistos.has(w)) return;
      vistos.add(w); lista.push({w, orig, pista});
    });
    return {lista: lista.slice(0, MAXP), sobran: Math.max(0, lista.length - MAXP), largas, cortas};
  }

  /* ---------- sopa de letras ---------- */
  const DIRS = {facil: [[0, 1], [1, 0]], media: [[0, 1], [1, 0], [1, 1], [-1, 1]], dificil: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]]};
  const RELLENO = "AAAAAAAEEEEEEEEOOOOOOIIIIIUUUSSSSRRRRNNNNLLLDDDTTTCCCMMPPBGVYQHFZJÑX";
  function armarSopa(lista, dif){
    const largo = Math.max(...lista.map(p => p.w.length)), letras = lista.reduce((s, p) => s + p.w.length, 0);
    let n = Math.max(10, largo + 1, Math.ceil(Math.sqrt(letras * 2.2)));
    n = Math.min(18, n);
    const dirs = DIRS[dif] || DIRS.media;
    for (let intento = 0; intento < 40; intento++){
      const G = Array.from({length: n}, () => new Array(n).fill("")), pos = [];
      const orden = lista.slice().sort((a, b) => b.w.length - a.w.length);
      let ok = true;
      for (const p of orden){
        let puesto = false;
        for (let t = 0; t < 300 && !puesto; t++){
          const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
          const L = p.w.length;
          const r0 = Math.floor(Math.random() * n), c0 = Math.floor(Math.random() * n);
          const r1 = r0 + dr * (L - 1), c1 = c0 + dc * (L - 1);
          if (r1 < 0 || r1 >= n || c1 < 0 || c1 >= n) continue;
          let cabe = true;
          for (let i = 0; i < L; i++){ const x = G[r0 + dr * i][c0 + dc * i]; if (x && x !== p.w[i]){ cabe = false; break; } }
          if (!cabe) continue;
          for (let i = 0; i < L; i++) G[r0 + dr * i][c0 + dc * i] = p.w[i];
          pos.push({w: p.w, r: r0, c: c0, dr, dc}); puesto = true;
        }
        if (!puesto){ ok = false; break; }
      }
      if (!ok){ if (intento % 8 === 7 && n < 18) n++; continue; }
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!G[r][c]) G[r][c] = RELLENO[Math.floor(Math.random() * RELLENO.length)];
      return {n, G, pos};
    }
    return null;
  }

  /* ---------- crucigrama ---------- */
  function armarCruci(lista){
    const conPista = lista.filter(p => p.pista);
    if (!conPista.length) return null;
    let mejor = null;
    for (let intento = 0; intento < 30; intento++){
      const orden = conPista.slice().sort((a, b) => b.w.length - a.w.length);
      if (intento) for (let i = orden.length - 1; i > 1; i--){ const j = 1 + Math.floor(Math.random() * i); [orden[i], orden[j]] = [orden[j], orden[i]]; }
      const L = intentoCruci(orden);
      const area = (L.maxR - L.minR + 1) * (L.maxC - L.minC + 1);
      if (!mejor || L.puestas.length > mejor.puestas.length || (L.puestas.length === mejor.puestas.length && area < mejor.area)) mejor = Object.assign(L, {area});
      if (mejor.puestas.length === orden.length && intento > 10) break;
    }
    /* números: de arriba hacia abajo y de izquierda a derecha */
    const ps = mejor.puestas.map(p => Object.assign({}, p, {r: p.r - mejor.minR, c: p.c - mejor.minC}));
    const inicios = [...new Set(ps.map(p => p.r * 1000 + p.c))].sort((a, b) => a - b);
    ps.forEach(p => { p.num = inicios.indexOf(p.r * 1000 + p.c) + 1; });
    const filas = mejor.maxR - mejor.minR + 1, cols = mejor.maxC - mejor.minC + 1;
    const G = Array.from({length: filas}, () => new Array(cols).fill(""));
    ps.forEach(p => { for (let i = 0; i < p.w.length; i++) G[p.r + (p.d === "v" ? i : 0)][p.c + (p.d === "h" ? i : 0)] = p.w[i]; });
    const fuera = conPista.filter(p => !ps.some(q => q.w === p.w));
    return {filas, cols, G, ps, fuera, sinPista: lista.filter(p => !p.pista)};
  }
  function intentoCruci(orden){
    const celda = new Map(), dirEn = new Map(), puestas = [];
    let minR = 0, maxR = 0, minC = 0, maxC = 0;
    const k = (r, c) => r + "," + c;
    const poner = (p, r, c, d) => {
      for (let i = 0; i < p.w.length; i++){
        const rr = r + (d === "v" ? i : 0), cc = c + (d === "h" ? i : 0), kk = k(rr, cc);
        celda.set(kk, p.w[i]); dirEn.set(kk, (dirEn.get(kk) || "") + d);
        minR = Math.min(minR, rr); maxR = Math.max(maxR, rr); minC = Math.min(minC, cc); maxC = Math.max(maxC, cc);
      }
      puestas.push({w: p.w, orig: p.orig, pista: p.pista, r, c, d});
    };
    const vale = (w, r, c, d) => {
      const dr = d === "v" ? 1 : 0, dc = d === "h" ? 1 : 0;
      if (celda.has(k(r - dr, c - dc)) || celda.has(k(r + dr * w.length, c + dc * w.length))) return -1;
      let cruces = 0;
      for (let i = 0; i < w.length; i++){
        const rr = r + dr * i, cc = c + dc * i, x = celda.get(k(rr, cc));
        if (x){
          if (x !== w[i] || (dirEn.get(k(rr, cc)) || "").includes(d)) return -1;
          cruces++;
        } else if (celda.has(k(rr + dc, cc + dr)) || celda.has(k(rr - dc, cc - dr))) return -1;
      }
      return cruces;
    };
    orden.forEach((p, idx) => {
      if (!idx){ poner(p, 0, 0, "h"); return; }
      let elegido = null;
      celda.forEach((letra, kk) => {
        const [r, c] = kk.split(",").map(Number), dirs = dirEn.get(kk);
        if (dirs.length > 1) return;
        const d = dirs === "h" ? "v" : "h";
        for (let i = 0; i < p.w.length; i++){
          if (p.w[i] !== letra) continue;
          const r0 = d === "v" ? r - i : r, c0 = d === "h" ? c - i : c;
          const cr = vale(p.w, r0, c0, d); if (cr < 1) continue;
          const nMinR = Math.min(minR, r0), nMaxR = Math.max(maxR, r0 + (d === "v" ? p.w.length - 1 : 0));
          const nMinC = Math.min(minC, c0), nMaxC = Math.max(maxC, c0 + (d === "h" ? p.w.length - 1 : 0));
          const alto = nMaxR - nMinR + 1, ancho = nMaxC - nMinC + 1;
          /* más cruces y una forma que entre bien en la hoja (no demasiado ancha) */
          const pts = cr * 40 - alto * ancho - Math.max(0, ancho - 18) * 60 - Math.max(0, alto - 22) * 60 + Math.random();
          if (!elegido || pts > elegido.pts) elegido = {r: r0, c: c0, d, pts};
        }
      });
      if (elegido) poner(p, elegido.r, elegido.c, elegido.d);
    });
    return {puestas, minR, maxR, minC, maxC};
  }

  /* ---------- armar y avisos ---------- */
  function armar(){
    const L = leer();
    S.sopa = null; S.cruci = null;
    const notas = [];
    if (L.largas.length) notas.push(`Quedaron afuera por tener más de ${MAXL} letras: ${L.largas.join(", ")}.`);
    if (L.sobran) notas.push(`Se usan las primeras ${MAXP} palabras; quedaron afuera ${L.sobran}.`);
    if (L.lista.length < 2){ return {notas: ["Escribí al menos dos palabras, una por renglón."].concat(notas), vacio: true}; }
    if (S.tipo !== "cruci"){
      S.sopa = armarSopa(L.lista, S.dif);
      if (!S.sopa) notas.push("No se pudieron ubicar todas las palabras en la sopa. Probá con menos palabras o más cortas.");
    }
    if (S.tipo !== "sopa"){
      S.cruci = armarCruci(L.lista);
      if (!S.cruci) notas.push("Para el crucigrama, escribí la pista después de dos puntos. Por ejemplo: Célula: unidad básica de los seres vivos.");
      else {
        if (S.cruci.sinPista.length) notas.push(`Sin pista, no van en el crucigrama: ${S.cruci.sinPista.map(p => p.orig).join(", ")}.`);
        if (S.cruci.fuera.length) notas.push(`No se cruzan con las otras y quedaron afuera del crucigrama: ${S.cruci.fuera.map(p => p.orig).join(", ")}. Tocá «Otra versión» o cambiá alguna palabra.`);
      }
    }
    S.lista = L.lista;
    return {notas, vacio: false};
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = $id("lp-sc");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-sc"; d.setAttribute("aria-labelledby", "lp-sc-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-sc-t">Sopa de letras y crucigrama</h2><button type="button" class="linkbtn" data-lpsc="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Escribí las palabras del tema, una por renglón. Para el crucigrama, poné la pista después de dos puntos. Se arma en el teléfono, sin internet.</p>
        <div class="f"><label for="lp-sc-tit">Título de la hoja</label><input id="lp-sc-tit" data-lpscv="tit" autocomplete="off" placeholder="Por ejemplo: La célula"></div>
        <div class="f"><label for="lp-sc-pal">Palabras</label><textarea id="lp-sc-pal" data-lpscv="pal" rows="7" placeholder="Célula: unidad básica de los seres vivos&#10;Núcleo: guarda la información genética&#10;Membrana: rodea la célula y regula lo que entra y sale&#10;Citoplasma: medio donde están las organelas"></textarea><small class="hint">Hasta ${MAXP} palabras de ${MAXL} letras como máximo. Las tildes no van en la grilla; la Ñ sí.</small></div>
        <div class="lp-sc-fila">
          <div class="f"><label for="lp-sc-tipo">Actividad</label><select id="lp-sc-tipo" data-lpscv="tipo"><option value="sopa">Sopa de letras</option><option value="cruci">Crucigrama</option><option value="dos">Las dos</option></select></div>
          <div class="f" id="lp-sc-dif-f"><label for="lp-sc-dif">Sopa de letras</label><select id="lp-sc-dif" data-lpscv="dif"><option value="facil">Fácil: → y ↓</option><option value="media">Media: con diagonales</option><option value="dificil">Difícil: también al revés</option></select></div>
        </div>
        <label class="lp-sc-chk"><input type="checkbox" id="lp-sc-sol" data-lpscv="sol"> Sumar una hoja con las soluciones</label>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpsc="armar">Armar</button><button type="button" class="btn" data-lpsc="otra" id="lp-sc-otra" hidden>Otra versión</button><button type="button" class="btn" data-lpsc="pdf" id="lp-sc-pdf" hidden>Descargar PDF</button></div>
        <div id="lp-sc-notas" class="lp-sc-notas" role="status"></div>
        <div id="lp-sc-prev"></div>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", cambio); d.addEventListener("change", cambio);
    d.addEventListener("close", () => { const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function cambio(e){
    const k = e.target && e.target.dataset ? e.target.dataset.lpscv : ""; if (!k) return;
    if (k === "sol"){ S.sol = e.target.checked; return; }
    if (k === "tit" || k === "pal"){ T[k] = e.target.value; return; }
    S[k] = e.target.value;
    if (k === "tipo") $id("lp-sc-dif-f").hidden = S.tipo === "cruci";
  }
  function vistaSopa(sp, sol){
    const marcadas = new Set();
    if (sol) sp.pos.forEach(p => { for (let i = 0; i < p.w.length; i++) marcadas.add((p.r + p.dr * i) * 100 + p.c + p.dc * i); });
    return `<div class="lp-sc-g" style="--n:${sp.n}">${sp.G.map((f, r) => f.map((x, c) => `<span${marcadas.has(r * 100 + c) ? ' class="on"' : ""}>${x}</span>`).join("")).join("")}</div>
      <p class="lp-sc-lista">${S.lista.filter(p => sp.pos.some(q => q.w === p.w)).map(p => esc(p.w)).join(" · ")}</p>`;
  }
  function vistaCruci(cr, sol){
    const num = new Map(); cr.ps.forEach(p => num.set(p.r * 1000 + p.c, p.num));
    const celdas = [];
    for (let r = 0; r < cr.filas; r++) for (let c = 0; c < cr.cols; c++){
      const x = cr.G[r][c];
      celdas.push(x ? `<span class="b">${num.has(r * 1000 + c) ? `<i>${num.get(r * 1000 + c)}</i>` : ""}${sol ? x : ""}</span>` : `<span class="n"></span>`);
    }
    const pistas = d => cr.ps.filter(p => p.d === d).sort((a, b) => a.num - b.num).map(p => `<li><b>${p.num}.</b> ${esc(p.pista)} <small>(${p.w.length})</small></li>`).join("");
    return `<div class="lp-sc-g lp-sc-c" style="--n:${cr.cols}">${celdas.join("")}</div>
      <div class="lp-sc-pistas"><div><b>Horizontales</b><ul>${pistas("h")}</ul></div><div><b>Verticales</b><ul>${pistas("v")}</ul></div></div>`;
  }
  function pintarVista(){
    const P = $id("lp-sc-prev"); if (!P) return;
    let h = "";
    if (S.sopa) h += `<h3 class="lp-sc-h">Sopa de letras</h3><div class="lp-sc-scroll">${vistaSopa(S.sopa, S.ver)}</div>`;
    if (S.cruci) h += `<h3 class="lp-sc-h">Crucigrama</h3><div class="lp-sc-scroll">${vistaCruci(S.cruci, S.ver)}</div>`;
    if (h) h = `<div class="cur-bar"><button type="button" class="btn btn-sm" data-lpsc="ver" aria-pressed="${S.ver}">${S.ver ? "Ocultar soluciones" : "Ver soluciones"}</button></div>` + h;
    P.innerHTML = h;
  }
  function hacer(){
    const R = armar();
    $id("lp-sc-notas").innerHTML = R.notas.map(t => `<p>${esc(t)}</p>`).join("");
    const hay = !!(S.sopa || S.cruci);
    $id("lp-sc-otra").hidden = !hay; $id("lp-sc-pdf").hidden = !hay;
    pintarVista();
  }

  /* ---------- PDF ---------- */
  async function pdf(){
    if (!S.sopa && !S.cruci){ aviso("Primero tocá «Armar»."); return; }
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const doc = new J({unit: "pt", format: "a4"}), W = 595.28, H = 841.89, M = 44, tinta = [24, 24, 24], suave = [90, 90, 90], verde = [31, 102, 74];
    const tit = (T.tit || "").trim();
    let pagina = 0;
    const cabeza = (subt, sol) => {
      if (pagina++) doc.addPage();
      doc.setFont("helvetica", "bold"); doc.setTextColor(...tinta); doc.setFontSize(20);
      doc.text(doc.splitTextToSize(tit || subt, W - 2 * M)[0], M, M + 10);
      doc.setFont("helvetica", "normal"); doc.setFontSize(12); doc.setTextColor(...suave);
      if (sol){ doc.text(`${subt}: soluciones`, M, M + 30); return M + 50; }
      if (tit) doc.text(subt, M, M + 30);
      doc.setTextColor(...tinta); doc.setFontSize(11);
      doc.text("Nombre: ______________________________   Curso: ________   Fecha: ___________", M, M + 54);
      return M + 76;
    };
    const sopa = (sol) => {
      const sp = S.sopa;
      let y = cabeza("Sopa de letras", sol);
      if (!sol){ doc.setFontSize(11); doc.setTextColor(...suave); doc.text(doc.splitTextToSize(S.dif === "facil" ? "Buscá las palabras de la lista. Están de izquierda a derecha o de arriba hacia abajo." : S.dif === "media" ? "Buscá las palabras de la lista. Están en horizontal, en vertical o en diagonal." : "Buscá las palabras de la lista. Pueden estar en cualquier dirección, también al revés.", W - 2 * M), M, y); y += 22; }
      const cel = Math.min(30, (W - 2 * M) / sp.n), x0 = (W - cel * sp.n) / 2;
      if (sol){
        doc.setDrawColor(...verde); doc.setLineWidth(cel * 0.62); doc.setLineCap("round");
        doc.setDrawColor(190, 224, 205);
        sp.pos.forEach(p => {
          const L = p.w.length - 1;
          doc.line(x0 + (p.c + .5) * cel, y + (p.r + .5) * cel, x0 + (p.c + p.dc * L + .5) * cel, y + (p.r + p.dr * L + .5) * cel);
        });
        doc.setLineCap("butt");
      }
      doc.setDrawColor(160, 160, 160); doc.setLineWidth(.8); doc.rect(x0, y, cel * sp.n, cel * sp.n, "S");
      doc.setFont("helvetica", "bold"); doc.setTextColor(...tinta); doc.setFontSize(cel * 0.55);
      for (let r = 0; r < sp.n; r++) for (let c = 0; c < sp.n; c++) doc.text(sp.G[r][c], x0 + (c + .5) * cel, y + (r + .5) * cel + cel * 0.19, {align: "center"});
      y += cel * sp.n + 26;
      const pal = S.lista.filter(p => sp.pos.some(q => q.w === p.w)).map(p => p.w);
      doc.setFont("helvetica", "normal"); doc.setFontSize(12);
      const cols = 3, ancho = (W - 2 * M) / cols, filas = Math.ceil(pal.length / cols);
      pal.forEach((w, i) => { const c = Math.floor(i / filas), r = i % filas; doc.rect(M + c * ancho, y + r * 20 - 9, 9, 9, "S"); doc.text(w, M + c * ancho + 16, y + r * 20); });
    };
    const cruci = (sol) => {
      const cr = S.cruci;
      let y = cabeza("Crucigrama", sol);
      if (!sol){ doc.setFontSize(11); doc.setTextColor(...suave); doc.text("Completá con las pistas. El número entre paréntesis es la cantidad de letras.", M, y); y += 18; }
      const anchoP = (W - 2 * M - 20) / 2;
      doc.setFont("helvetica", "normal"); doc.setFontSize(10.5);
      const altoCol = d => cr.ps.filter(p => p.d === d).reduce((s, p) => s + doc.splitTextToSize(`${p.num}. ${p.pista} (${p.w.length})`, anchoP).length * 13 + 3, 16);
      const altoMax = sol ? H - y - M : Math.max(220, H - y - M - 26 - Math.max(altoCol("h"), altoCol("v")));
      const cel = Math.min(34, (W - 2 * M) / cr.cols, altoMax / cr.filas), x0 = (W - cel * cr.cols) / 2;
      const num = new Map(); cr.ps.forEach(p => num.set(p.r * 1000 + p.c, p.num));
      doc.setDrawColor(70, 70, 70); doc.setLineWidth(.8);
      for (let r = 0; r < cr.filas; r++) for (let c = 0; c < cr.cols; c++){
        const x = cr.G[r][c]; if (!x) continue;
        const cx = x0 + c * cel, cy = y + r * cel;
        doc.rect(cx, cy, cel, cel, "S");
        const n = num.get(r * 1000 + c);
        if (n){ doc.setFont("helvetica", "normal"); doc.setFontSize(Math.max(5, cel * 0.3)); doc.setTextColor(...suave); doc.text(String(n), cx + 1.8, cy + cel * 0.3); }
        if (sol){ doc.setFont("helvetica", "bold"); doc.setFontSize(cel * 0.55); doc.setTextColor(...tinta); doc.text(x, cx + cel / 2, cy + cel * 0.7, {align: "center"}); }
      }
      if (sol) return;
      y += cel * cr.filas + 26;
      const bloque = (t, d, x, ancho) => {
        let yy = y;
        doc.setFont("helvetica", "bold"); doc.setFontSize(12); doc.setTextColor(...tinta); doc.text(t, x, yy); yy += 16;
        doc.setFont("helvetica", "normal"); doc.setFontSize(10.5);
        cr.ps.filter(p => p.d === d).sort((a, b) => a.num - b.num).forEach(p => {
          const l = doc.splitTextToSize(`${p.num}. ${p.pista} (${p.w.length})`, ancho);
          if (yy + l.length * 13 > H - M){ doc.addPage(); yy = M + 10; }
          doc.text(l, x, yy); yy += l.length * 13 + 3;
        });
      };
      bloque("Horizontales", "h", M, anchoP);
      bloque("Verticales", "v", M + anchoP + 20, anchoP);
    };
    if (S.sopa) sopa(false);
    if (S.cruci) cruci(false);
    if (S.sol){ if (S.sopa) sopa(true); if (S.cruci) cruci(true); }
    const base = S.cruci && !S.sopa ? "crucigrama" : S.sopa && !S.cruci ? "sopa-de-letras" : "sopa-y-crucigrama";
    const nombre = `${base}${tit ? "-" + hacerSlug(tit) : ""}.pdf`, msg = "Actividad descargada. Imprimila en A4.";
    const blob = doc.output("blob");
    try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, blob, msg); return; } } catch (e) {}
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); aviso(msg);
  }

  function abrir(){
    dialogo();
    $id("lp-sc-tit").value = T.tit; $id("lp-sc-pal").value = T.pal;
    $id("lp-sc-tipo").value = S.tipo; $id("lp-sc-dif").value = S.dif; $id("lp-sc-sol").checked = S.sol;
    $id("lp-sc-dif-f").hidden = S.tipo === "cruci";
    try { abrirDialogo("lp-sc"); } catch (e) { const d = $id("lp-sc"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpSopaCrucigrama = abrir;

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpsc]"); if (!b) return;
    switch (b.dataset.lpsc){
      case "cerrar": try { cerrarDialogo("lp-sc"); } catch (err) { b.closest("dialog").close(); } return;
      case "armar": case "otra": hacer(); return;
      case "ver": S.ver = !S.ver; pintarVista(); { const x = document.querySelector('#lp-sc [data-lpsc="ver"]'); if (x) x.focus(); } return;
      case "pdf": pdf(); return;
    }
  });

  /* ---------- estilos ---------- */
  if (!$id("lp-sc-css")){
    const s = document.createElement("style"); s.id = "lp-sc-css";
    s.textContent = `#lp-sc textarea,#lp-sc input:not([type=checkbox]),#lp-sc select{width:100%}
.lp-sc-fila{display:flex;flex-wrap:wrap;gap:0 12px}.lp-sc-fila .f{flex:1 1 150px;min-width:0}
.lp-sc-chk{display:flex;align-items:center;gap:8px;margin:6px 0 10px;min-height:40px}
.lp-sc-chk input{width:22px;height:22px}
.lp-sc-notas p{margin:6px 0;color:var(--warn);font-weight:600}
.lp-sc-h{font-size:1rem;margin:14px 0 6px}
.lp-sc-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:4px}
.lp-sc-g{display:grid;grid-template-columns:repeat(var(--n),minmax(20px,1fr));width:100%;max-width:calc(var(--n) * 1.9em);margin:0 auto;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-weight:700;font-size:.85rem}
.lp-sc-g span{display:flex;align-items:center;justify-content:center;position:relative;aspect-ratio:1;min-width:0}
.lp-sc-g span.on{background:var(--accent-soft);color:var(--accent);border-radius:4px}
.lp-sc-c{border:0;background:transparent}
.lp-sc-c .b{border:1px solid var(--ink);margin:-.5px;background:var(--surface)}
.lp-sc-c .b i{position:absolute;top:0;left:2px;font-size:.55rem;font-style:normal;font-weight:400;color:var(--muted)}
.lp-sc-lista{text-align:center;font-size:.85rem;color:var(--muted);margin:8px 0}
.lp-sc-pistas{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:4px 16px;font-size:.9rem}
.lp-sc-pistas ul{margin:4px 0;padding-left:0;list-style:none}.lp-sc-pistas li{margin:3px 0}.lp-sc-pistas small{color:var(--muted)}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos (junto a Carteles, o a Actos si Carteles no está) ---------- */
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-sopa"] = LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-actos"]) LP_GR_ID["btn-sopa"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-sopa")){ const ref = g[1].includes("btn-carteles") ? "btn-carteles" : "btn-actos"; g[1].splice(g[1].indexOf(ref) + 1, 0, "btn-sopa"); } } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "sopa")) CT_RUTAS.push({id: "sopa", t: "Sopa de letras y crucigrama", d: "Con las palabras del tema, en PDF A4 con soluciones.", a: () => abrir(), p: [[/sopas? de letras|crucigrama\w*|palabras cruzadas|pupiletras|palabras escondidas/, 6]]}); } catch (e) {}
  const ref = () => $id("btn-carteles") || $id("btn-actos");
  if (ref() && !$id("btn-sopa")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-sopa";
    m.innerHTML = `<b>Sopa de letras y crucigrama</b><small>Con las palabras del tema, para imprimir</small>`;
    ref().insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const SN = $id("sidenav"); if (!SN || SN.querySelector('[data-proxy="btn-sopa"]')) return;
    const a = SN.querySelector('[data-proxy="btn-carteles"]') || SN.querySelector('[data-proxy="btn-actos"]'); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-sopa"; n.textContent = "Sopa de letras y crucigrama";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
