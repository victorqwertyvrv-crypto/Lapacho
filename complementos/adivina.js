/* Lapacho: adiviná la palabra y letras mezcladas, con las palabras del tema (desde la versión 152 aligerada).
   Suma «Adiviná la palabra» en Herramientas, junto a «Bingo y memotest». Con las palabras del tema (y la pista
   después de dos puntos) arma:
   - Adiviná la palabra: el juego del ahorcado para proyectar, sin horca. Se ve la pista y un casillero por letra;
     la clase dice letras y el docente las toca en el teclado de la pantalla (o en el del equipo). Cada error hace
     caer una flor del lapacho. Las tildes no cuentan: la A destapa también la Á. La Ñ es una letra aparte.
   - Ficha para imprimir: cada palabra con las letras mezcladas, o con letras que faltan, la pista y un renglón
     para escribir; hoja de soluciones al final. En PDF A4.
   No guarda nada: lo escrito queda en memoria mientras la app está abierta y se comparte con «Sopa de letras y
   crucigrama» y «Bingo y memotest» para no escribir las palabras dos veces. No pide datos de estudiantes.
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
  const ABC = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
  const esLetra = ch => /\p{L}/u.test(ch);
  /* letra base para comparar: sin tilde ni diéresis, pero la Ñ queda como Ñ */
  const base = ch => { const u = ch.toLocaleUpperCase("es"); return u === "Ñ" ? "Ñ" : u.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };

  /* Lo escrito se comparte con la sopa de letras y el bingo, solo en memoria. */
  const T = window.lpPalabrasTema = window.lpPalabrasTema || {tit: "", pal: ""};
  const S = {tipo: "juego", vidas: 7, ficha: "mezcla", orden: null, i: 0, usadas: null, errores: 0, fin: "", ganadas: 0, jugadas: 0, items: null};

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

  /* ---------- juego ---------- */
  const actual = () => S.orden && S.orden[S.i];
  const letrasDe = w => new Set([...w].filter(esLetra).map(base));
  function nueva(){
    S.usadas = new Set(); S.errores = 0; S.fin = "";
  }
  function probar(L){
    const p = actual(); if (!p || S.fin || S.usadas.has(L)) return;
    S.usadas.add(L);
    if (!letrasDe(p.w).has(L)) S.errores++;
    const faltan = [...letrasDe(p.w)].some(x => !S.usadas.has(x));
    if (!faltan){ S.fin = "gano"; S.ganadas++; S.jugadas++; }
    else if (S.errores >= S.vidas){ S.fin = "perdio"; S.jugadas++; }
    pintarJuego();
  }

  function arbol(vidas, errores){
    /* lapacho con una flor por vida: con cada error cae una */
    const pos = [[60, 52], [92, 38], [128, 34], [162, 44], [184, 70], [40, 80], [76, 78], [112, 66], [148, 74], [172, 100], [58, 108], [100, 100], [138, 104], [30, 112], [190, 120]];
    const fl = pos.slice(0, vidas);
    const caidas = Math.min(errores, vidas);
    const flor = (x, y, on) => `<g transform="translate(${x} ${y})" class="${on ? "fl" : "fl caida"}">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="6" ry="9" transform="rotate(${a}) translate(0 -7)"/>`).join("")}<circle r="4" class="c"/></g>`;
    let suelo = "";
    for (let k = 0; k < caidas; k++) suelo += `<g transform="translate(${28 + (k + 0.5) * 164 / vidas} ${k % 2 ? 182 : 189}) scale(.7)">${flor(0, 0, false)}</g>`;
    return `<svg viewBox="0 0 220 200" class="lp-ad-arbol" role="img" aria-label="${vidas - caidas} de ${vidas} flores en el lapacho">
      <path class="tr" d="M108 196 C106 170 112 150 110 128 M110 150 C92 136 74 120 60 104 M110 140 C130 124 150 112 170 100 M110 128 C108 108 116 84 126 62 M122 92 C104 78 90 64 80 50 M124 80 C140 70 156 62 170 56"/>
      <line class="suelo" x1="20" y1="196" x2="200" y2="196"/>
      ${fl.map(([x, y], k) => k < vidas - caidas ? flor(x, y, true) : "").join("")}${suelo}
    </svg>`;
  }

  function casilleros(p, mostrar){
    /* cada palabra va entera en su renglón: se corta solo entre palabras */
    const letra = ch => {
      if (!esLetra(ch)) return `<span class="sg">${esc(ch)}</span>`;
      const ve = mostrar || S.usadas.has(base(ch));
      return `<span class="le${ve ? "" : " vacio"}${mostrar && !S.usadas.has(base(ch)) ? " falto" : ""}">${ve ? esc(ch.toLocaleUpperCase("es")) : ""}</span>`;
    };
    return p.w.split(" ").map(x => `<span class="pw">${[...x].map(letra).join("")}</span>`).join("");
  }
  const masLarga = w => Math.max(...w.split(" ").map(x => [...x].length));

  function pintarJuego(){
    const R = $id("lp-ad-res"); if (!R || !S.orden) return;
    let P = $id("lp-ad-pantalla");
    if (!P){
      R.innerHTML = `<div class="lp-ad-panel" id="lp-ad-pantalla"></div><p class="hint">También podés tocar las letras en el teclado del equipo. Las tildes no cuentan: la A destapa también la Á.</p>`;
      P = $id("lp-ad-pantalla");
    }
    const p = actual(), tot = S.orden.length;
    const errores = [...S.usadas].filter(L => !letrasDe(p.w).has(L));
    const quedan = S.vidas - S.errores;
    const msg = S.fin === "gano" ? `<p class="lp-ad-msg si">¡Adivinaron! Era <b>${esc(p.w)}</b>.</p>` : S.fin === "perdio" ? `<p class="lp-ad-msg no">Se cayeron todas las flores. Era <b>${esc(p.w)}</b>.</p>` : S.fin === "mostro" ? `<p class="lp-ad-msg">La palabra era <b>${esc(p.w)}</b>.</p>` : "";
    /* se repinta adentro del panel, así no se pierde la pantalla completa */
    P.innerHTML = `<div class="lp-ad-cab"><span>Palabra ${S.i + 1} de ${tot}</span><span>Adivinadas: ${S.ganadas} de ${S.jugadas}</span></div>
      <div class="lp-ad-medio">
        ${arbol(S.vidas, S.errores)}
        <div class="lp-ad-der">
          <div class="lp-ad-pista">${p.pista ? esc(p.pista) : `<span class="sin">Sin pista: ${[...p.w].filter(esLetra).length} letras</span>`}</div>
          <div class="lp-ad-cas" aria-live="polite" style="--L:${Math.max(4, masLarga(p.w))}">${casilleros(p, !!S.fin)}</div>
          <div class="lp-ad-vidas">${[S.fin ? "" : `Quedan ${quedan} ${quedan === 1 ? "flor" : "flores"}`, errores.length ? `No están: ${errores.join(" ")}` : ""].filter(Boolean).join(" · ")}</div>
        </div>
      </div>
      ${msg}
      <div class="lp-ad-teclado" role="group" aria-label="Letras">${ABC.map(L => { const u = S.usadas.has(L), ok = u && letrasDe(p.w).has(L); return `<button type="button" class="lp-ad-k${u ? (ok ? " ok" : " mal") : ""}" data-lpad="letra" data-l="${L}" ${u || S.fin ? "disabled" : ""} aria-label="Letra ${L}">${L}</button>`; }).join("")}</div>
      <div class="cur-bar lp-ad-mandos">
        ${S.fin ? "" : `<button type="button" class="btn" data-lpad="mostrar">Mostrar la palabra</button>`}
        <button type="button" class="btn btn-primary" data-lpad="siguiente" ${S.i >= tot - 1 ? "disabled" : ""}>${S.i >= tot - 1 ? "No quedan más" : "Siguiente palabra"}</button>
        <button type="button" class="btn" data-lpad="pantalla">${document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa"}</button>
      </div>`;
  }

  /* ---------- ficha ---------- */
  function mezclarPalabra(w){
    /* mezcla las letras de cada palabra por separado; si sale igual, prueba otra vez */
    return w.split(" ").map(x => {
      const up = x.toLocaleUpperCase("es"), letras = [...up];
      if (letras.length < 3) return letras.join(" ");
      let m = letras;
      for (let t = 0; t < 20; t++){ m = mezclar(letras); if (m.join("") !== up) break; }
      return m.join(" ");
    }).join("   /   ");
  }
  function conHuecos(w){
    const up = [...w.toLocaleUpperCase("es")];
    const idx = up.map((c, i) => esLetra(c) && i > 0 && up[i - 1] !== " " ? i : -1).filter(i => i >= 0);
    const tapar = new Set(mezclar(idx).slice(0, Math.max(1, Math.round(idx.length * 0.45))));
    return up.map((c, i) => c === " " ? "  " : tapar.has(i) ? "_" : c).join(" ");
  }
  function armarFicha(lista){
    if (lista.length < 1) return {error: "Escribí al menos una palabra."};
    const items = mezclar(lista).map(p => ({w: p.w, pista: p.pista, mezcla: mezclarPalabra(p.w), huecos: conHuecos(p.w)}));
    return {items};
  }
  const muestra = it => S.ficha === "faltan" ? it.huecos : it.mezcla;
  function pintarFicha(){
    const R = $id("lp-ad-res"); if (!R || !S.items) return;
    R.innerHTML = `<h3 class="lp-ad-h">${S.items.length} palabras, ${S.ficha === "faltan" ? "con letras que faltan" : "con las letras mezcladas"}</h3>
      <ol class="lp-ad-ficha">${S.items.map(it => `<li><span class="m">${esc(muestra(it))}</span>${it.pista ? `<small>${esc(it.pista)}</small>` : ""}<span class="sol">${esc(it.w)}</span></li>`).join("")}</ol>
      <p class="hint">En el PDF cada palabra tiene un renglón para escribir, y al final va la hoja de soluciones para vos. «Armar» otra vez mezcla de nuevo.</p>`;
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = $id("lp-ad");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-ad"; d.setAttribute("aria-labelledby", "lp-ad-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-ad-t">Adiviná la palabra</h2><button type="button" class="linkbtn" data-lpad="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Escribí las palabras del tema, una por renglón, con la pista después de dos puntos. El juego es el ahorcado, pero sin horca: con cada letra que no está cae una flor del lapacho. Se arma en el teléfono, sin internet.</p>
        <div class="f"><label for="lp-ad-tit">Título</label><input id="lp-ad-tit" data-lpadv="tit" autocomplete="off" placeholder="Por ejemplo: Estados de la materia"></div>
        <div class="f"><label for="lp-ad-pal">Palabras</label><textarea id="lp-ad-pal" data-lpadv="pal" rows="7" placeholder="Fusión: paso de sólido a líquido&#10;Evaporación: paso de líquido a gas&#10;Condensación: paso de gas a líquido&#10;Solidificación: paso de líquido a sólido"></textarea><small class="hint">Hasta ${MAXP} palabras o expresiones cortas. Son las mismas de «Sopa de letras y crucigrama» y de «Bingo y memotest».</small></div>
        <div class="lp-ad-fila">
          <div class="f"><label for="lp-ad-tipo">Actividad</label><select id="lp-ad-tipo" data-lpadv="tipo"><option value="juego">Juego para proyectar</option><option value="ficha">Ficha para imprimir</option></select></div>
          <div class="f" data-lpad-de="juego"><label for="lp-ad-vidas">Flores (errores permitidos)</label><select id="lp-ad-vidas" data-lpadv="vidas"><option value="5">5</option><option value="7">7</option><option value="10">10</option></select></div>
          <div class="f" data-lpad-de="ficha" hidden><label for="lp-ad-ficha">Cada palabra va</label><select id="lp-ad-ficha" data-lpadv="ficha"><option value="mezcla">Con las letras mezcladas</option><option value="faltan">Con letras que faltan</option></select></div>
        </div>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpad="armar">Armar</button><button type="button" class="btn" data-lpad="pdf" id="lp-ad-pdf" hidden>Descargar PDF</button></div>
        <div id="lp-ad-notas" class="lp-ad-notas" role="status"></div>
        <div id="lp-ad-res"></div>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", cambio); d.addEventListener("change", cambio);
    d.addEventListener("close", () => { salirPantalla(); const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function cambio(e){
    const k = e.target && e.target.dataset ? e.target.dataset.lpadv : ""; if (!k) return;
    if (k === "tit" || k === "pal"){ T[k] = e.target.value; return; }
    S[k] = k === "vidas" ? +e.target.value : e.target.value;
    if (k === "tipo") mostrarOpciones();
    if (k === "ficha" && S.items && S.tipo === "ficha") pintarFicha();
    if (k === "vidas" && S.orden && $id("lp-ad-pantalla")){ if (!S.fin && S.errores >= S.vidas){ S.fin = "perdio"; S.jugadas++; } pintarJuego(); }
  }
  function mostrarOpciones(){
    document.querySelectorAll("#lp-ad [data-lpad-de]").forEach(x => { x.hidden = x.dataset.lpadDe !== S.tipo; });
  }

  function armar(){
    salirPantalla();
    const L = leer(), notas = [];
    if (L.largas.length) notas.push(`Quedaron afuera por ser muy largas (más de ${MAXL} letras): ${L.largas.join(", ")}.`);
    if (L.sobran) notas.push(`Se usan las primeras ${MAXP} palabras; quedaron afuera ${L.sobran}.`);
    S.orden = null; S.items = null;
    $id("lp-ad-res").innerHTML = "";
    if (!L.lista.length) notas.unshift("Escribí al menos una palabra.");
    else if (S.tipo === "juego"){
      S.orden = mezclar(L.lista); S.i = 0; S.ganadas = 0; S.jugadas = 0; nueva();
      const sp = L.lista.filter(p => !p.pista);
      if (sp.length) notas.push(`Sin pista se muestra solo cuántas letras tiene: ${sp.map(p => p.w).join(", ")}.`);
      pintarJuego();
    } else {
      const r = armarFicha(L.lista);
      S.items = r.items; pintarFicha();
    }
    $id("lp-ad-notas").innerHTML = notas.map(t => `<p>${esc(t)}</p>`).join("");
    $id("lp-ad-pdf").hidden = !S.items;
  }

  function pantalla(){
    const el = $id("lp-ad-pantalla"); if (!el) return;
    if (document.fullscreenElement){ salirPantalla(); return; }
    try { if (el.requestFullscreen) el.requestFullscreen().then(() => pintarJuego()).catch(() => {}); } catch (e) {}
  }
  function salirPantalla(){ try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} }
  document.addEventListener("fullscreenchange", () => { if (S.orden && $id("lp-ad-pantalla")) pintarJuego(); });

  /* ---------- PDF ---------- */
  async function pdf(){
    if (!S.items){ aviso("Primero tocá «Armar»."); return; }
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const doc = new J({unit: "pt", format: "a4"}), W = 595.28, H = 841.89, M = 48, tinta = [24, 24, 24], suave = [100, 100, 100];
    const tit = (T.tit || "").trim(), faltan = S.ficha === "faltan";
    const encabezado = (sub) => {
      doc.setTextColor(...tinta); doc.setFont("helvetica", "bold"); doc.setFontSize(17);
      doc.text(doc.splitTextToSize(tit || (faltan ? "Completá las letras que faltan" : "Ordená las letras"), W - 2 * M)[0], M, M + 4);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10.5); doc.setTextColor(...suave);
      doc.text(sub, M, M + 22);
    };
    encabezado(faltan ? "Completá cada palabra con las letras que faltan. La pista te ayuda." : "Las letras de cada palabra están mezcladas. Ordenalas y escribí la palabra. La pista te ayuda.");
    doc.setTextColor(...tinta); doc.setFontSize(11);
    doc.text("Nombre: ____________________________________   Curso: ____________", M, M + 46);
    let y = M + 78;
    S.items.forEach((it, k) => {
      doc.setFont("helvetica", "bold"); doc.setFontSize(15);
      const m = doc.splitTextToSize(muestra(it), W - 2 * M - 26);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      const pl = it.pista ? doc.splitTextToSize(`Pista: ${it.pista}`, W - 2 * M - 26) : [];
      const alto = m.length * 19 + pl.length * 13 + 34;
      if (y + alto > H - M){ doc.addPage(); y = M + 10; }
      doc.setTextColor(...tinta); doc.setFont("helvetica", "bold"); doc.setFontSize(12);
      doc.text(`${k + 1}.`, M, y + 13);
      doc.setFontSize(15);
      m.forEach((l, i) => doc.text(l, M + 26, y + 14 + i * 19));
      let yy = y + 14 + (m.length - 1) * 19;
      doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(...suave);
      pl.forEach((l, i) => doc.text(l, M + 26, yy + 16 + i * 13));
      yy += 16 + Math.max(0, pl.length - 1) * 13 + 20;
      doc.setDrawColor(150, 150, 150); doc.setLineWidth(0.6); doc.line(M + 26, yy, W - M, yy);
      y = yy + 14;
    });
    /* soluciones */
    doc.addPage();
    doc.setTextColor(...tinta); doc.setFont("helvetica", "bold"); doc.setFontSize(15);
    doc.text(`Soluciones${tit ? ": " + doc.splitTextToSize(tit, W - 2 * M - 90)[0] : ""}`, M, M + 4);
    doc.setFont("helvetica", "normal"); doc.setFontSize(11.5);
    y = M + 32;
    S.items.forEach((it, k) => {
      const l = doc.splitTextToSize(`${k + 1}. ${it.w}`, W - 2 * M);
      if (y + l.length * 16 > H - M){ doc.addPage(); y = M + 10; }
      l.forEach((x, i) => doc.text(x, M, y + i * 16));
      y += l.length * 16 + 4;
    });
    const nombre = `${faltan ? "letras-que-faltan" : "letras-mezcladas"}${tit ? "-" + hacerSlug(tit) : ""}.pdf`, msg = "Descargado. Imprimilo en A4.";
    const blob = doc.output("blob");
    try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, blob, msg); return; } } catch (e) {}
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); aviso(msg);
  }

  function abrir(){
    dialogo();
    $id("lp-ad-tit").value = T.tit; $id("lp-ad-pal").value = T.pal;
    $id("lp-ad-tipo").value = S.tipo; $id("lp-ad-vidas").value = String(S.vidas); $id("lp-ad-ficha").value = S.ficha;
    mostrarOpciones();
    try { abrirDialogo("lp-ad"); } catch (e) { const d = $id("lp-ad"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpAdivina = abrir;

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpad]"); if (!b) return;
    switch (b.dataset.lpad){
      case "cerrar": try { cerrarDialogo("lp-ad"); } catch (err) { b.closest("dialog").close(); } return;
      case "armar": armar(); return;
      case "pdf": pdf(); return;
      case "letra": probar(b.dataset.l); return;
      case "mostrar": if (actual() && !S.fin){ S.fin = "mostro"; S.jugadas++; pintarJuego(); } return;
      case "siguiente": if (S.orden && S.i < S.orden.length - 1){ S.i++; nueva(); pintarJuego(); const x = document.querySelector('#lp-ad [data-lpad="letra"]'); if (x) x.focus(); } return;
      case "pantalla": pantalla(); return;
    }
  });
  document.addEventListener("keydown", e => {
    const d = $id("lp-ad"); if (!d || !d.open || !S.orden || S.tipo !== "juego" || !$id("lp-ad-pantalla")) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key && e.key.length === 1 && esLetra(e.key)){ const L = base(e.key); if (ABC.includes(L)){ e.preventDefault(); probar(L); } }
    else if (e.key === "Enter" && S.fin){ const b = d.querySelector('[data-lpad="siguiente"]'); if (b && !b.disabled){ e.preventDefault(); b.click(); } }
  });

  /* ---------- estilos ---------- */
  if (!$id("lp-ad-css")){
    const s = document.createElement("style"); s.id = "lp-ad-css";
    s.textContent = `#lp-ad textarea,#lp-ad input,#lp-ad select{width:100%}
.lp-ad-fila{display:flex;flex-wrap:wrap;gap:0 12px;align-items:flex-end}.lp-ad-fila .f{flex:1 1 150px;min-width:0}
.lp-ad-notas p{margin:6px 0;color:var(--warn);font-weight:600}
.lp-ad-h{font-size:1rem;margin:16px 0 6px}
.lp-ad-panel{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface-2);padding:12px;color:var(--ink);margin-top:10px}
.lp-ad-panel:fullscreen{display:flex;flex-direction:column;justify-content:center;gap:2vh;padding:4vh 5vw;background:var(--surface);border:0;overflow:auto}
.lp-ad-cab{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 12px;color:var(--muted);font-size:.9rem}.lp-ad-cab span{white-space:nowrap}
.lp-ad-medio{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin:8px 0}
.lp-ad-arbol{width:150px;max-width:40%;flex:0 0 auto}
.lp-ad-panel:fullscreen .lp-ad-arbol{width:min(30vw,38vh);max-width:none}
.lp-ad-arbol .tr{fill:none;stroke:var(--muted);stroke-width:7;stroke-linecap:round}
.lp-ad-arbol .suelo{stroke:var(--line);stroke-width:2}
.lp-ad-arbol .fl ellipse{fill:#d8579b}.lp-ad-arbol .fl .c{fill:#f2c94c}
.lp-ad-arbol .fl.caida{opacity:.45}.lp-ad-arbol .fl.caida ellipse{fill:var(--muted)}
.lp-ad-der{flex:1 1 200px;min-width:0}
.lp-ad-pista{font-size:clamp(1.05rem,4.5vw,1.6rem);font-weight:700;line-height:1.3;margin-bottom:10px;overflow-wrap:anywhere}
.lp-ad-panel:fullscreen .lp-ad-pista{font-size:clamp(1.4rem,4vw,3rem)}
.lp-ad-pista .sin{color:var(--muted);font-weight:600;font-size:.9em}
.lp-ad-cas{container-type:inline-size;display:flex;flex-wrap:wrap;gap:10px 1.1em;align-items:flex-end}
.lp-ad-cas .pw{display:inline-flex;flex-wrap:nowrap;gap:3px;font-weight:700;line-height:1;font-size:min(1.7rem,calc(100cqw / (var(--L) * 1.5)))}
.lp-ad-panel:fullscreen .lp-ad-cas .pw{font-size:min(4rem,calc(100cqw / (var(--L) * 1.5)))}
.lp-ad-cas .pw span{min-width:1.15em;height:1.5em;display:inline-flex;align-items:flex-end;justify-content:center}
.lp-ad-cas .le{border-bottom:3px solid var(--ink);padding-bottom:3px}
.lp-ad-cas .falto{color:var(--warn)}
.lp-ad-vidas{color:var(--muted);font-size:.9rem;margin-top:10px;overflow-wrap:anywhere}
.lp-ad-msg{font-size:1.1rem;margin:6px 0;text-align:center}.lp-ad-msg.si{color:var(--accent)}.lp-ad-msg.no{color:var(--warn)}
.lp-ad-teclado{display:grid;grid-template-columns:repeat(auto-fill,minmax(42px,1fr));gap:6px;margin:10px 0}
.lp-ad-panel:fullscreen .lp-ad-teclado{grid-template-columns:repeat(9,1fr);max-width:900px;width:100%;margin:0 auto}
.lp-ad-k{min-height:44px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font-weight:700;font-size:1.05rem;cursor:pointer}
.lp-ad-k:disabled{cursor:default}
.lp-ad-k.ok{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.lp-ad-k.mal{opacity:.4;text-decoration:line-through}
.lp-ad-mandos{justify-content:center}
.lp-ad-ficha{padding-left:1.4em}.lp-ad-ficha li{margin:8px 0}
.lp-ad-ficha .m{display:block;font-weight:700;letter-spacing:.04em;overflow-wrap:anywhere}
.lp-ad-ficha small{display:block;color:var(--muted)}
.lp-ad-ficha .sol{display:block;color:var(--accent);font-size:.85rem}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos (después de Bingo, o de Sopa de letras, o de Carteles, o de Actos) ---------- */
  const REF_IDS = ["btn-bingo", "btn-sopa", "btn-carteles", "btn-actos"];
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-adivina"] = LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-actos"]) LP_GR_ID["btn-adivina"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-adivina")){ const ref = REF_IDS.find(x => g[1].includes(x)); g[1].splice(g[1].indexOf(ref) + 1, 0, "btn-adivina"); } } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "adivina")) CT_RUTAS.push({id: "adivina", t: "Adiviná la palabra", d: "El ahorcado sin horca para proyectar, y una ficha con letras mezcladas o que faltan, con las palabras del tema.", a: () => abrir(), p: [[/ahorcado|adivina(r)? la palabra|letras (mezcladas|desordenadas)|palabras? (mezcladas|desordenadas)|anagramas?|letras que faltan|completar (las )?letras/, 6]]}); } catch (e) {}
  const ref = () => REF_IDS.map(x => $id(x)).find(Boolean);
  if (ref() && !$id("btn-adivina")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-adivina";
    m.innerHTML = `<b>Adiviná la palabra</b><small>Ahorcado para proyectar y ficha con letras mezcladas</small>`;
    ref().insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const SN = $id("sidenav"); if (!SN || SN.querySelector('[data-proxy="btn-adivina"]')) return;
    const a = REF_IDS.map(x => SN.querySelector(`[data-proxy="${x}"]`)).find(Boolean); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-adivina"; n.textContent = "Adiviná la palabra";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
