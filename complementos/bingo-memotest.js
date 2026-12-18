/* Lapacho: bingo y memotest con las palabras del tema (desde la versión 152 aligerada).
   Suma «Bingo y memotest» en Herramientas, junto a «Sopa de letras y crucigrama». Con las palabras del tema
   (y la pista después de dos puntos) arma:
   - Bingo: cartones distintos de 3×3 (dos por hoja A4), 4×4 o 5×5 (uno por hoja) para imprimir, la hoja del docente con el
     orden del llamado, el llamado para proyectar (una pista por vez, en letra grande) y «Revisar cartón», que
     marca en un cartón las palabras que ya salieron para confirmar un ¡bingo!
   - Memotest: cartas para recortar (palabra y pista, o la palabra dos veces), 24 por hoja, con la lista de pares.
   Los cartones llevan un número y un renglón en blanco para el nombre, que se completa a mano: no pide ni guarda
   datos de estudiantes. No guarda nada: lo escrito queda en memoria mientras la app está abierta y se comparte
   con «Sopa de letras y crucigrama» para no escribir las palabras dos veces.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && typeof cargarJsPDF === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const hacerSlug = t => { try { if (typeof slug === "function") return slug(t); } catch (e) {} return String(t || "actividad").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "actividad"; };
  const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const MAXP = 40, MAXL = 28;
  const LADO = {3: 9, 4: 16, 5: 24};

  /* Lo escrito se comparte con la sopa de letras, solo en memoria. */
  const T = window.lpPalabrasTema = window.lpPalabrasTema || {tit: "", pal: ""};
  const S = {tipo: "bingo", n: 4, cant: 30, leer: "pista", mem: "pista", cartones: null, orden: null, paso: -1, cartas: null};

  function leer(){
    const vistos = new Set(), lista = [], largas = [];
    T.pal.split("\n").forEach(l => {
      l = l.trim(); if (!l) return;
      const k = l.indexOf(":"), w = (k > 0 ? l.slice(0, k) : l).trim().replace(/\s+/g, " "), pista = k > 0 ? l.slice(k + 1).trim() : "";
      if (!w) return;
      if (w.length > MAXL){ largas.push(w); return; }
      const clave = w.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (vistos.has(clave)) return;
      vistos.add(clave); lista.push({w, pista});
    });
    return {lista: lista.slice(0, MAXP), sobran: Math.max(0, lista.length - MAXP), largas};
  }
  const llamado = p => S.leer === "pista" && p.pista ? p.pista : p.w;

  /* ---------- bingo ---------- */
  function armarBingo(lista){
    const n = S.n, celdas = LADO[n], libre = n === 5, cant = Math.max(1, Math.min(60, Math.round(+S.cant) || 30));
    if (lista.length < celdas) return {error: `Para cartones de ${n}×${n} hacen falta al menos ${celdas} palabras; escribiste ${lista.length}.`};
    const cartones = [], vistos = new Set();
    let repetidos = 0;
    for (let i = 0; i < cant; i++){
      let elegido = null;
      for (let t = 0; t < 60; t++){
        const sel = mezclar(lista.map((p, j) => j)).slice(0, celdas);
        const firma = sel.slice().sort((a, b) => a - b).join(",");
        if (!vistos.has(firma)){ vistos.add(firma); elegido = sel; break; }
        if (t === 59){ elegido = sel; repetidos++; }
      }
      const c = elegido.map(j => lista[j].w);
      if (libre) c.splice(12, 0, null);
      cartones.push(c);
    }
    S.orden = mezclar(lista);
    S.paso = -1;
    return {cartones, repetidos, sobrantes: lista.length === celdas};
  }

  /* ---------- memotest ---------- */
  function armarMemo(lista){
    const pares = lista.slice(0, 24);
    if (pares.length < 3) return {error: "Para el memotest escribí al menos 3 palabras."};
    const cartas = [];
    pares.forEach((p, i) => {
      cartas.push({t: p.w, par: i, palabra: true});
      cartas.push({t: S.mem === "pista" && p.pista ? p.pista : p.w, par: i, palabra: !(S.mem === "pista" && p.pista)});
    });
    return {cartas: mezclar(cartas), pares, sinPista: S.mem === "pista" ? pares.filter(p => !p.pista).map(p => p.w) : [], fuera: Math.max(0, lista.length - 24)};
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = $id("lp-bm");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-bm"; d.setAttribute("aria-labelledby", "lp-bm-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-bm-t">Bingo y memotest</h2><button type="button" class="linkbtn" data-lpbm="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Escribí las palabras del tema, una por renglón, con la pista después de dos puntos. En el bingo leés la pista y cada estudiante busca la palabra en su cartón. Se arma en el teléfono, sin internet.</p>
        <div class="f"><label for="lp-bm-tit">Título</label><input id="lp-bm-tit" data-lpbmv="tit" autocomplete="off" placeholder="Por ejemplo: Estados de la materia"></div>
        <div class="f"><label for="lp-bm-pal">Palabras</label><textarea id="lp-bm-pal" data-lpbmv="pal" rows="7" placeholder="Fusión: paso de sólido a líquido&#10;Evaporación: paso de líquido a gas&#10;Condensación: paso de gas a líquido&#10;Solidificación: paso de líquido a sólido"></textarea><small class="hint">Hasta ${MAXP} palabras o expresiones cortas. Son las mismas de «Sopa de letras y crucigrama» y de «Adiviná la palabra».</small></div>
        <div class="lp-bm-fila">
          <div class="f"><label for="lp-bm-tipo">Actividad</label><select id="lp-bm-tipo" data-lpbmv="tipo"><option value="bingo">Bingo</option><option value="memo">Memotest</option></select></div>
          <div class="f" data-lpbm-de="bingo"><label for="lp-bm-n">Cartones</label><select id="lp-bm-n" data-lpbmv="n"><option value="3">3×3 (9 palabras)</option><option value="4">4×4 (16 palabras)</option><option value="5">5×5 con centro libre (24)</option></select></div>
          <div class="f" data-lpbm-de="bingo"><label for="lp-bm-cant">Cuántos cartones</label><input id="lp-bm-cant" data-lpbmv="cant" type="number" inputmode="numeric" min="1" max="60"></div>
          <div class="f" data-lpbm-de="bingo"><label for="lp-bm-leer">En el llamado se lee</label><select id="lp-bm-leer" data-lpbmv="leer"><option value="pista">La pista</option><option value="palabra">La palabra</option></select></div>
          <div class="f" data-lpbm-de="memo" hidden><label for="lp-bm-mem">Cada par</label><select id="lp-bm-mem" data-lpbmv="mem"><option value="pista">Palabra y pista</option><option value="igual">La palabra dos veces</option></select></div>
        </div>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpbm="armar">Armar</button><button type="button" class="btn" data-lpbm="pdf" id="lp-bm-pdf" hidden>Descargar PDF</button></div>
        <div id="lp-bm-notas" class="lp-bm-notas" role="status"></div>
        <div id="lp-bm-res"></div>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", cambio); d.addEventListener("change", cambio);
    d.addEventListener("close", () => { salirPantalla(); const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function cambio(e){
    const k = e.target && e.target.dataset ? e.target.dataset.lpbmv : ""; if (!k) return;
    if (k === "tit" || k === "pal"){ T[k] = e.target.value; return; }
    S[k] = k === "n" ? +e.target.value : e.target.value;
    if (k === "tipo") mostrarOpciones();
  }
  function mostrarOpciones(){
    document.querySelectorAll("#lp-bm [data-lpbm-de]").forEach(x => { x.hidden = x.dataset.lpbmDe !== S.tipo; });
  }

  function cartonHtml(c, n, salieron){
    /* letra según la palabra más larga, para que no se corte al medio */
    const tam = w => { const L = Math.max(...String(w).split(/\s+/).map(x => x.length)); return Math.max(0.55, Math.min(0.85, 7.5 * (4 / n) / L)).toFixed(2); };
    return `<div class="lp-bm-carton" style="--n:${n}">${c.map(w => w === null ? `<span class="libre">LIBRE</span>` : `<span style="font-size:${tam(w)}rem"${salieron && salieron.has(w) ? ' class="on"' : ""}>${esc(w)}</span>`).join("")}</div>`;
  }
  function pintarBingo(){
    const R = $id("lp-bm-res"); if (!R || !S.cartones) return;
    const tot = S.orden.length, p = S.paso;
    const actual = p >= 0 ? S.orden[p] : null;
    const salieron = S.orden.slice(0, p + 1);
    R.innerHTML = `<h3 class="lp-bm-h">Llamado</h3>
      <div class="lp-bm-llamado" id="lp-bm-pantalla">
        <div class="lp-bm-cuenta">${p < 0 ? `${tot} palabras para llamar` : `${p + 1} de ${tot}`}</div>
        <div class="lp-bm-grande" aria-live="polite">${actual ? esc(llamado(actual)) : "Tocá «Sacar» para empezar"}</div>
        ${actual && S.leer === "pista" && actual.pista ? `<div class="lp-bm-resp">Respuesta: <b>${esc(actual.w)}</b></div>` : ""}
        <div class="cur-bar lp-bm-mandos">
          <button type="button" class="btn" data-lpbm="atras" ${p < 0 ? "disabled" : ""}>Anterior</button>
          <button type="button" class="btn btn-primary" data-lpbm="sacar" ${p >= tot - 1 ? "disabled" : ""}>${p < 0 ? "Sacar la primera" : "Sacar otra"}</button>
          <button type="button" class="btn" data-lpbm="pantalla">Pantalla completa</button>
        </div>
      </div>
      ${salieron.length ? `<p class="lp-bm-salieron"><b>Ya salieron (${salieron.length}):</b> ${salieron.map(x => esc(x.w)).join(" · ")}</p>` : ""}
      <h3 class="lp-bm-h">Revisar un cartón</h3>
      <div class="lp-bm-fila lp-bm-rev"><div class="f"><label for="lp-bm-num">Número de cartón (1 a ${S.cartones.length})</label><input id="lp-bm-num" type="number" inputmode="numeric" min="1" max="${S.cartones.length}"></div><button type="button" class="btn" data-lpbm="revisar">Revisar</button></div>
      <div id="lp-bm-revision"></div>`;
  }
  function revisar(){
    const k = Math.round(+($id("lp-bm-num") || {}).value);
    const out = $id("lp-bm-revision"); if (!out) return;
    if (!(k >= 1 && k <= S.cartones.length)){ out.innerHTML = `<p class="lp-bm-aviso">Escribí un número del 1 al ${S.cartones.length}.</p>`; return; }
    const c = S.cartones[k - 1], n = S.n, salieron = new Set(S.orden.slice(0, S.paso + 1).map(x => x.w));
    const tiene = c.filter(w => w !== null), marcadas = tiene.filter(w => salieron.has(w)).length;
    const lleno = marcadas === tiene.length;
    let linea = false;
    const ok = (i) => c[i] === null || salieron.has(c[i]);
    for (let r = 0; r < n; r++) if ([...Array(n).keys()].every(j => ok(r * n + j))) linea = true;
    for (let j = 0; j < n; j++) if ([...Array(n).keys()].every(r => ok(r * n + j))) linea = true;
    out.innerHTML = `<p class="${lleno ? "lp-bm-si" : ""}"><b>Cartón ${k}:</b> ${marcadas} de ${tiene.length} palabras ya salieron. ${lleno ? "¡Bingo! Está completo." : linea ? "Tiene una línea completa." : "Todavía no está completo."}</p>${cartonHtml(c, n, salieron)}`;
  }
  function pintarMemo(r){
    const R = $id("lp-bm-res"); if (!R) return;
    R.innerHTML = `<h3 class="lp-bm-h">${r.pares.length} pares, ${r.cartas.length} cartas</h3>
      <div class="lp-bm-cartas">${r.cartas.map(c => `<span class="${c.palabra ? "pal" : ""}">${esc(c.t)}</span>`).join("")}</div>
      <p class="hint">En el PDF las cartas tienen líneas de corte y van 24 por hoja, con la lista de pares al final para vos.</p>`;
  }

  function armar(){
    const L = leer(), notas = [];
    if (L.largas.length) notas.push(`Quedaron afuera por ser muy largas (más de ${MAXL} letras): ${L.largas.join(", ")}.`);
    if (L.sobran) notas.push(`Se usan las primeras ${MAXP} palabras; quedaron afuera ${L.sobran}.`);
    S.cartones = null; S.cartas = null; S.lista = L.lista;
    if (S.tipo === "bingo"){
      const r = armarBingo(L.lista);
      if (r.error) notas.unshift(r.error);
      else {
        S.cartones = r.cartones;
        if (r.repetidos) notas.push(`Con estas palabras no alcanzan las combinaciones: ${r.repetidos} cartones repiten palabras de otro (en otro orden). Sumá palabras o pedí menos cartones.`);
        else if (r.sobrantes) notas.push("Todos los cartones tienen las mismas palabras en otro orden, así que el bingo sale con la última. Conviene sumar más palabras que casillas.");
        if (S.leer === "pista"){ const sp = L.lista.filter(p => !p.pista); if (sp.length) notas.push(`Sin pista, en el llamado se lee la palabra: ${sp.map(p => p.w).join(", ")}.`); }
      }
    } else {
      const r = armarMemo(L.lista);
      if (r.error) notas.unshift(r.error);
      else {
        S.cartas = r.cartas; S.pares = r.pares;
        if (r.sinPista.length) notas.push(`Sin pista, su par es la misma palabra: ${r.sinPista.join(", ")}.`);
        if (r.fuera) notas.push(`El memotest usa hasta 24 pares; quedaron afuera ${r.fuera}.`);
        pintarMemo(r);
      }
    }
    $id("lp-bm-notas").innerHTML = notas.map(t => `<p>${esc(t)}</p>`).join("");
    const hay = !!(S.cartones || S.cartas);
    $id("lp-bm-pdf").hidden = !hay;
    if (!hay) $id("lp-bm-res").innerHTML = "";
    if (S.cartones) pintarBingo();
  }

  function pantalla(){
    const el = $id("lp-bm-pantalla"); if (!el) return;
    if (document.fullscreenElement){ salirPantalla(); return; }
    try { if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); } catch (e) {}
  }
  function salirPantalla(){ try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} }

  /* ---------- PDF ---------- */
  function ajustar(doc, t, ancho, alto, max, min){
    let s = max, l;
    const palabras = String(t).split(/\s+/);
    /* ninguna palabra se corta al medio: la más larga tiene que entrar entera en el renglón */
    for (; s > min; s -= 1){ doc.setFontSize(s); l = doc.splitTextToSize(t, ancho); if (l.length * s * 1.15 <= alto && palabras.every(x => doc.getTextWidth(x) <= ancho)) break; }
    doc.setFontSize(s); return doc.splitTextToSize(t, ancho);
  }
  function textoCentrado(doc, lineas, cx, cy){
    const s = doc.getFontSize(), alto = lineas.length * s * 1.15;
    lineas.forEach((l, i) => doc.text(l, cx, cy - alto / 2 + s * 0.85 + i * s * 1.15, {align: "center"}));
  }
  async function pdf(){
    if (!S.cartones && !S.cartas){ aviso("Primero tocá «Armar»."); return; }
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const doc = new J({unit: "pt", format: "a4"}), W = 595.28, H = 841.89, M = 40, tinta = [24, 24, 24], suave = [100, 100, 100];
    const tit = (T.tit || "").trim();
    let base;
    if (S.cartones){
      base = "bingo";
      /* 3×3: dos cartones por hoja; 4×4 y 5×5: uno por hoja, para que la letra se lea desde el banco */
      const n = S.n, porHoja = n === 3 ? 2 : 1, mitad = H / porHoja;
      const ladoG = Math.min(W - 2 * M, mitad - M - 50 - (porHoja === 1 ? M : 20)), celG = ladoG / n;
      /* una sola medida de letra para todas las casillas, la que deja entrar entera a la palabra más larga */
      doc.setFont("helvetica", "bold");
      const letra = Math.min(...S.lista.map(p => { ajustar(doc, p.w, celG - 10, celG - 10, Math.min(22, celG * 0.22), 7); return doc.getFontSize(); }));
      S.cartones.forEach((c, i) => {
        if (i && i % porHoja === 0) doc.addPage();
        const y0 = (i % porHoja) * mitad;
        if (i % porHoja){ doc.setDrawColor(170, 170, 170); doc.setLineDashPattern([4, 4], 0); doc.line(M / 2, mitad, W - M / 2, mitad); doc.setLineDashPattern([], 0); }
        doc.setFont("helvetica", "bold"); doc.setFontSize(18); doc.setTextColor(...tinta);
        doc.text(doc.splitTextToSize(tit ? `Bingo: ${tit}` : "Bingo", W - 2 * M - 90)[0], M, y0 + M + 6);
        doc.setFontSize(12); doc.text(`Cartón N.º ${i + 1}`, W - M, y0 + M + 6, {align: "right"});
        doc.setFont("helvetica", "normal"); doc.setFontSize(10.5); doc.setTextColor(...suave);
        doc.text("Nombre: __________________________________   Curso: ________", M, y0 + M + 26);
        const lado = ladoG, cel = celG, x0 = (W - lado) / 2, yG = y0 + M + 40;
        doc.setDrawColor(40, 40, 40); doc.setLineWidth(1.2);
        for (let r = 0; r < n; r++) for (let j = 0; j < n; j++){
          const x = x0 + j * cel, y = yG + r * cel, w = c[r * n + j];
          doc.rect(x, y, cel, cel, "S");
          if (w === null){ doc.setFont("helvetica", "bold"); doc.setFontSize(letra); doc.setTextColor(...suave); doc.text("LIBRE", x + cel / 2, y + cel / 2 + cel * 0.07, {align: "center"}); continue; }
          doc.setFont("helvetica", "bold"); doc.setTextColor(...tinta);
          doc.setFontSize(letra); textoCentrado(doc, doc.splitTextToSize(w, cel - 10), x + cel / 2, y + cel / 2);
        }
      });
      /* hoja del docente */
      doc.addPage();
      doc.setFont("helvetica", "bold"); doc.setFontSize(18); doc.setTextColor(...tinta);
      doc.text(tit ? `Bingo: ${tit}` : "Bingo", M, M + 6);
      doc.setFont("helvetica", "normal"); doc.setFontSize(11); doc.setTextColor(...suave);
      doc.text(`Para el docente. Orden del llamado; tachá cada una al leerla. ${S.cartones.length} cartones de ${n}×${n}.`, M, M + 26);
      let y = M + 52;
      doc.setTextColor(...tinta);
      S.orden.forEach((p, i) => {
        const txt = S.leer === "pista" && p.pista ? `${p.pista}  (${p.w})` : p.w;
        doc.setFontSize(11.5);
        const l = doc.splitTextToSize(`${i + 1}. ${txt}`, W - 2 * M - 18);
        if (y + l.length * 14 > H - M){ doc.addPage(); y = M + 10; }
        doc.setDrawColor(120, 120, 120); doc.setLineWidth(.8); doc.rect(M, y - 9, 10, 10, "S");
        doc.text(l, M + 18, y); y += l.length * 14 + 5;
      });
    } else {
      base = "memotest";
      const cols = 4, filas = 6, cw = (W - 2 * M) / cols, ch = (H - 2 * M - 24) / filas;
      S.cartas.forEach((c, i) => {
        const k = i % (cols * filas);
        if (i && k === 0) doc.addPage();
        if (k === 0){
          doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(...suave);
          doc.text(`${tit ? "Memotest: " + tit : "Memotest"} · recortá por las líneas`, M, M + 8);
        }
        const x = M + (k % cols) * cw, y = M + 24 + Math.floor(k / cols) * ch;
        doc.setDrawColor(150, 150, 150); doc.setLineWidth(.7); doc.setLineDashPattern([3, 3], 0); doc.rect(x, y, cw, ch, "S"); doc.setLineDashPattern([], 0);
        doc.setFont("helvetica", c.palabra ? "bold" : "normal"); doc.setTextColor(...tinta);
        textoCentrado(doc, ajustar(doc, c.t, cw - 16, ch - 16, c.palabra ? 18 : 13, 7), x + cw / 2, y + ch / 2);
      });
      doc.addPage();
      doc.setFont("helvetica", "bold"); doc.setFontSize(16); doc.setTextColor(...tinta);
      doc.text(tit ? `Memotest: ${tit}` : "Memotest", M, M + 6);
      doc.setFont("helvetica", "normal"); doc.setFontSize(11); doc.setTextColor(...suave);
      doc.text("Para el docente: los pares.", M, M + 24);
      doc.setTextColor(...tinta);
      let y = M + 48;
      S.pares.forEach((p, i) => {
        const l = doc.splitTextToSize(`${i + 1}. ${p.w}${S.mem === "pista" && p.pista ? " → " + p.pista : ""}`, W - 2 * M);
        if (y + l.length * 14 > H - M){ doc.addPage(); y = M + 10; }
        doc.text(l, M, y); y += l.length * 14 + 4;
      });
    }
    const nombre = `${base}${tit ? "-" + hacerSlug(tit) : ""}.pdf`, msg = "Descargado. Imprimilo en A4.";
    const blob = doc.output("blob");
    try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, blob, msg); return; } } catch (e) {}
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); aviso(msg);
  }

  function abrir(){
    dialogo();
    $id("lp-bm-tit").value = T.tit; $id("lp-bm-pal").value = T.pal;
    $id("lp-bm-tipo").value = S.tipo; $id("lp-bm-n").value = String(S.n); $id("lp-bm-cant").value = S.cant;
    $id("lp-bm-leer").value = S.leer; $id("lp-bm-mem").value = S.mem;
    mostrarOpciones();
    try { abrirDialogo("lp-bm"); } catch (e) { const d = $id("lp-bm"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpBingoMemotest = abrir;

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpbm]"); if (!b) return;
    const enfocar = sel => { const x = document.querySelector(sel); if (x && !x.disabled) x.focus(); };
    switch (b.dataset.lpbm){
      case "cerrar": try { cerrarDialogo("lp-bm"); } catch (err) { b.closest("dialog").close(); } return;
      case "armar": armar(); return;
      case "pdf": pdf(); return;
      case "sacar": if (S.orden && S.paso < S.orden.length - 1){ S.paso++; const fs = !!document.fullscreenElement; pintarBingo(); if (fs) mantenerPantalla(); enfocar('#lp-bm [data-lpbm="sacar"]'); } return;
      case "atras": if (S.paso >= 0){ S.paso--; const fs = !!document.fullscreenElement; pintarBingo(); if (fs) mantenerPantalla(); enfocar('#lp-bm [data-lpbm="atras"]'); } return;
      case "pantalla": pantalla(); return;
      case "revisar": revisar(); return;
    }
  });
  /* Al repintar, el bloque a pantalla completa se reemplaza: se vuelve a pedir sobre el nuevo. */
  function mantenerPantalla(){ const el = $id("lp-bm-pantalla"); try { if (el && el.requestFullscreen && document.fullscreenElement !== el) el.requestFullscreen().catch(() => {}); } catch (e) {} }
  document.addEventListener("keydown", e => {
    const d = $id("lp-bm"); if (!d || !d.open || !S.cartones) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown"){ const b = d.querySelector('[data-lpbm="sacar"]'); if (b && !b.disabled){ e.preventDefault(); b.click(); } }
    if (e.key === "ArrowLeft" || e.key === "PageUp"){ const b = d.querySelector('[data-lpbm="atras"]'); if (b && !b.disabled){ e.preventDefault(); b.click(); } }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target && e.target.id === "lp-bm-num"){ e.preventDefault(); revisar(); }
  });

  /* ---------- estilos ---------- */
  if (!$id("lp-bm-css")){
    const s = document.createElement("style"); s.id = "lp-bm-css";
    s.textContent = `#lp-bm textarea,#lp-bm input,#lp-bm select{width:100%}
.lp-bm-fila{display:flex;flex-wrap:wrap;gap:0 12px;align-items:flex-end}.lp-bm-fila .f{flex:1 1 150px;min-width:0}
.lp-bm-rev .btn{margin-bottom:12px}
.lp-bm-notas p{margin:6px 0;color:var(--warn);font-weight:600}
.lp-bm-h{font-size:1rem;margin:16px 0 6px}
.lp-bm-llamado{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface-2);padding:14px;text-align:center;color:var(--ink)}
.lp-bm-llamado:fullscreen{display:flex;flex-direction:column;justify-content:center;padding:6vh 6vw;background:var(--surface);border:0}
.lp-bm-cuenta{color:var(--muted);font-size:.9rem}
.lp-bm-grande{font-size:clamp(1.4rem,6vw,2.6rem);font-weight:700;line-height:1.25;margin:12px 0;overflow-wrap:anywhere}
.lp-bm-llamado:fullscreen .lp-bm-grande{font-size:clamp(2rem,7vw,5rem)}
.lp-bm-resp{color:var(--muted);margin-bottom:8px}
.lp-bm-mandos{justify-content:center}
.lp-bm-salieron{font-size:.9rem;color:var(--muted);margin:10px 0}
.lp-bm-carton{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));max-width:420px;margin:8px auto;border:2px solid var(--ink);background:var(--surface)}
.lp-bm-carton span{aspect-ratio:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:1px solid var(--line);font-weight:700;overflow-wrap:anywhere;color:var(--ink)}
.lp-bm-carton span.on{background:var(--accent);color:var(--on-accent)}
.lp-bm-carton span.libre{color:var(--muted);font-size:.7rem}
.lp-bm-si{color:var(--accent);font-size:1.05rem}
.lp-bm-aviso{color:var(--warn);font-weight:600}
.lp-bm-cartas{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px}
.lp-bm-cartas span{border:1px dashed var(--line);border-radius:8px;min-height:64px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;font-size:.8rem;overflow-wrap:anywhere;background:var(--surface);color:var(--ink)}
.lp-bm-cartas span.pal{font-weight:700}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos (después de Sopa de letras, o de Carteles, o de Actos) ---------- */
  const REF_IDS = ["btn-sopa", "btn-carteles", "btn-actos"];
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-bingo"] = LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-actos"]) LP_GR_ID["btn-bingo"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-bingo")){ const ref = REF_IDS.find(x => g[1].includes(x)); g[1].splice(g[1].indexOf(ref) + 1, 0, "btn-bingo"); } } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "bingo")) CT_RUTAS.push({id: "bingo", t: "Bingo y memotest", d: "Cartones distintos, llamado para proyectar y cartas para recortar, con las palabras del tema.", a: () => abrir(), p: [[/bingo|memotest\w*|memoria de pares|juego de memoria|loteria/, 6]]}); } catch (e) {}
  const ref = () => REF_IDS.map(x => $id(x)).find(Boolean);
  if (ref() && !$id("btn-bingo")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-bingo";
    m.innerHTML = `<b>Bingo y memotest</b><small>Cartones, llamado y cartas con las palabras del tema</small>`;
    ref().insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const SN = $id("sidenav"); if (!SN || SN.querySelector('[data-proxy="btn-bingo"]')) return;
    const a = REF_IDS.map(x => SN.querySelector(`[data-proxy="${x}"]`)).find(Boolean); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-bingo"; n.textContent = "Bingo y memotest";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
