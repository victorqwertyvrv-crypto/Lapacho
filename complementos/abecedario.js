/* Lapacho: abecedario del tema, con las palabras del tema (desde la versión 152 aligerada).
   Suma «Abecedario del tema» en Herramientas, junto a «Adiviná la palabra». Con las palabras del tema (y la pista
   después de dos puntos) arma:
   - Juego para proyectar: una rueda con las letras del abecedario. A cada letra le toca una palabra que empieza
     con esa letra (o que la contiene, si no hay ninguna que empiece así). Se lee la pista, la clase o el equipo
     responde y el docente marca «Acertó», «No» o «Pasar». Las letras pasadas vuelven en la vuelta siguiente.
     Con reloj (2, 3, 5 u 8 minutos) o sin reloj. Al final quedan las palabras para repasar.
   - Ficha para imprimir: cada letra con su pista y un renglón; hoja de soluciones al final. En PDF A4.
   Las tildes no cuentan: «Átomo» va en la A. La Ñ es una letra aparte.
   No guarda nada: lo escrito queda en memoria mientras la app está abierta y se comparte con «Sopa de letras y
   crucigrama», «Bingo y memotest» y «Adiviná la palabra». No pide datos de estudiantes.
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
  const MAXP = 40, MAXL = 28, MINP = 3;
  const ABC = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
  const esLetra = ch => /\p{L}/u.test(ch);
  /* letra base para comparar: sin tilde ni diéresis, pero la Ñ queda como Ñ */
  const base = ch => { const u = ch.toLocaleUpperCase("es"); return u === "Ñ" ? "Ñ" : u.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
  const letrasDe = w => new Set([...w].filter(esLetra).map(base));
  const primera = w => { const c = [...w].find(esLetra); return c ? base(c) : ""; };
  const may = t => t ? t.charAt(0).toLocaleUpperCase("es") + t.slice(1) : t;
  const nLetras = w => [...w].filter(esLetra).length;

  /* Lo escrito se comparte con la sopa de letras, el bingo y adiviná la palabra, solo en memoria. */
  const T = window.lpPalabrasTema = window.lpPalabrasTema || {tit: "", pal: ""};
  const S = {tipo: "juego", reloj: 300, fase: "", items: null, sin: [], i: 0, vuelta: 1, resto: 0, corre: false, ultimo: "", motivo: "", rondas: 0, timer: 0};

  function leer(){
    const vistos = new Set(), lista = [], largas = [];
    T.pal.split("\n").forEach(l => {
      l = l.trim(); if (!l) return;
      const k = l.indexOf(":"), w = (k > 0 ? l.slice(0, k) : l).trim().replace(/\s+/g, " "), pista = k > 0 ? l.slice(k + 1).trim() : "";
      if (!w || !nLetras(w)) return;
      if (w.length > MAXL){ largas.push(w); return; }
      const clave = w.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (vistos.has(clave)) return;
      vistos.add(clave); lista.push({w, pista});
    });
    return {lista: lista.slice(0, MAXP), sobran: Math.max(0, lista.length - MAXP), largas};
  }

  /* Reparte una palabra por letra: primero las que empiezan con la letra, después las que la contienen.
     Busca cubrir la mayor cantidad de letras (si hace falta, cambia una palabra de letra para hacer lugar). */
  function repartir(lista){
    const words = mezclar(lista);
    const emp = {}, con = {};
    ABC.forEach(L => {
      emp[L] = words.map((p, j) => primera(p.w) === L ? j : -1).filter(j => j >= 0);
      con[L] = words.map((p, j) => primera(p.w) !== L && letrasDe(p.w).has(L) ? j : -1).filter(j => j >= 0);
    });
    let duenio = new Array(words.length).fill(null), toca = {};
    const probar = (L, visto, soloEmp) => {
      for (const j of soloEmp ? emp[L] : [...emp[L], ...con[L]]){
        if (visto.has(j)) continue;
        visto.add(j);
        if (duenio[j] === null || probar(duenio[j], visto, false)){ duenio[j] = L; toca[L] = j; return true; }
      }
      return false;
    };
    /* primero cubrir la mayor cantidad de letras, empezando por las que tienen menos opciones */
    const orden = ABC.slice().sort((a, b) => (emp[a].length + con[a].length) - (emp[b].length + con[b].length));
    orden.forEach(L => { if (emp[L].length + con[L].length) probar(L, new Set(), false); });
    /* después, sin perder letras, que más palabras empiecen con su letra en vez de solo contenerla */
    const cuentaEmp = () => ABC.filter(L => toca[L] != null && duenio[toca[L]] === L && primera(words[toca[L]].w) === L).length;
    for (let vuelta = 0; vuelta < 3; vuelta++){
      let mejoro = false;
      ABC.forEach(L => {
        if (toca[L] == null || duenio[toca[L]] !== L || primera(words[toca[L]].w) === L || !emp[L].length) return;
        const antes = {d: duenio.slice(), t: Object.assign({}, toca)}, n0 = cuentaEmp();
        duenio[toca[L]] = null; delete toca[L];
        const visto = new Set();
        if (probar(L, visto, true) && cuentaEmp() > n0 && ABC.every(x => antes.t[x] == null || (toca[x] != null && duenio[toca[x]] === x))) mejoro = true;
        else { duenio = antes.d; toca = antes.t; }
      });
      if (!mejoro) break;
    }
    const items = [], sin = [];
    ABC.forEach(L => {
      const j = Object.prototype.hasOwnProperty.call(toca, L) && duenio[toca[L]] === L ? toca[L] : null;
      if (j === null){ sin.push(L); return; }
      const p = words[j];
      items.push({L, w: p.w, pista: p.pista, modo: primera(p.w) === L ? "emp" : "con", est: "pend"});
    });
    return {items, sin};
  }

  /* ---------- juego ---------- */
  const actual = () => S.items && S.items[S.i];
  const abiertas = () => S.items.filter(it => it.est === "pend" || it.est === "pasa");
  function siguiente(){
    const n = S.items.length;
    for (let k = 1; k <= n; k++){
      const j = (S.i + k) % n, it = S.items[j];
      if (it.est === "pend" || it.est === "pasa"){
        if (j <= S.i) S.vuelta++;
        S.i = j; return true;
      }
    }
    return false;
  }
  function marcar(que){
    const it = actual(); if (!it || S.fase !== "juego") return;
    if (que === "ok"){ it.est = "ok"; S.ultimo = `<span class="si">¡Bien! ${esc(it.L)}: ${esc(it.w)}.</span>`; }
    else if (que === "no"){ it.est = "no"; S.ultimo = `<span class="no">${esc(it.L)}: era <b>${esc(it.w)}</b>.</span>`; }
    else { it.est = "pasa"; S.ultimo = `${esc(it.L)} queda para la vuelta siguiente.`; }
    if (!abiertas().length){ terminar(""); return; }
    siguiente();
    if (que === "pasa" && abiertas().length === 1 && actual() === it) S.ultimo = `${esc(it.L)} es la última letra que queda.`;
    pintar();
  }
  function terminar(motivo){
    S.fase = "fin"; S.motivo = motivo; pararReloj(); pintar();
  }

  function tic(){
    if (!S.corre || S.fase !== "juego") return;
    S.resto = Math.max(0, S.resto - 1);
    const r = $id("lp-ab-reloj");
    if (r){ r.textContent = mmss(S.resto); r.classList.toggle("poco", S.resto <= 20); }
    if (S.resto === 0) terminar("Se terminó el tiempo.");
  }
  function arrancarReloj(){ pararReloj(); if (S.reloj > 0){ S.corre = true; S.timer = setInterval(tic, 1000); } }
  function pararReloj(){ S.corre = false; if (S.timer){ clearInterval(S.timer); S.timer = 0; } }
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  function rueda(){
    const n = ABC.length, R = 172, c = 200, porL = {};
    S.items.forEach((it, k) => { porL[it.L] = {it, k}; });
    const cur = actual();
    const bolas = ABC.map((L, k) => {
      const a = -Math.PI / 2 + k * 2 * Math.PI / n, x = c + R * Math.cos(a), y = c + R * Math.sin(a);
      const e = porL[L], cls = !e ? "sin" : e.it.est + (S.fase === "juego" && e.it === cur ? " act" : "");
      const lbl = !e ? `${L}: sin palabra` : `${L}: ${({pend: "sin responder", pasa: "pasada", ok: "acertada", no: "errada"})[e.it.est]}`;
      return `<g class="b ${cls}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><title>${esc(lbl)}</title><circle r="18"/><text dy=".35em">${L}</text></g>`;
    }).join("");
    let centro = "";
    if (S.fase === "juego" && cur){
      centro = `<text class="cl" x="${c}" y="${c + 42}">${cur.L}</text>`;
    } else {
      const ok = S.items.filter(it => it.est === "ok").length;
      centro = `<text class="cl fin" x="${c}" y="${c + 4}">${ok}</text><text class="cm" x="${c}" y="${c + 52}">${ok === 1 ? "acierto" : "aciertos"}</text>`;
    }
    return `<svg viewBox="0 0 400 400" class="lp-ab-rueda" role="img" aria-label="Abecedario: ${S.items.filter(it => it.est === "ok").length} acertadas, ${S.items.filter(it => it.est === "no").length} erradas, ${abiertas().length} por responder">${bolas}${centro}</svg>`;
  }

  function cuenta(){
    const ok = S.items.filter(it => it.est === "ok").length, no = S.items.filter(it => it.est === "no").length, q = abiertas().length;
    return `<span class="ok">Acertadas: ${ok}</span><span class="no">Erradas: ${no}</span><span>${S.fase === "fin" ? "Sin responder" : "Quedan"}: ${q}</span>`;
  }

  function pintar(){
    const R = $id("lp-ab-res"); if (!R || !S.items) return;
    let P = $id("lp-ab-pantalla");
    if (!P){
      R.innerHTML = `<div class="lp-ab-panel" id="lp-ab-pantalla"></div><p class="hint">Leé la pista en voz alta. Si responden bien tocá «Acertó»; si no saben, «Pasar», y esa letra vuelve en la vuelta siguiente.</p>`;
      P = $id("lp-ab-pantalla");
    }
    const cur = actual(), tit = (T.tit || "").trim();
    const cab = `<div class="lp-ab-cab"><span>${tit ? esc(tit) : "Abecedario del tema"}${S.fase === "juego" && S.vuelta > 1 ? ` · Vuelta ${S.vuelta}` : ""}</span>${S.reloj > 0 && S.fase === "juego" ? `<span class="lp-ab-reloj${S.resto <= 20 ? " poco" : ""}" id="lp-ab-reloj" aria-label="Tiempo que queda">${mmss(S.resto)}</span>` : ""}</div>`;
    let der = "";
    if (S.fase === "juego" && cur){
      der = `<div class="lp-ab-modo">${cur.modo === "emp" ? "Empieza con" : "Contiene la"} <b>${esc(cur.L)}</b></div>
        <div class="lp-ab-pista" aria-live="polite">${cur.pista ? esc(may(cur.pista)) : `<span class="sin">Sin pista: ${nLetras(cur.w)} letras</span>`}</div>
        <div class="lp-ab-ult" role="status">${S.ultimo}</div>
        <div class="lp-ab-cuenta">${cuenta()}</div>
        <div class="cur-bar lp-ab-mandos">
          <button type="button" class="btn btn-primary" data-lpab="ok">Acertó</button>
          <button type="button" class="btn" data-lpab="no">No</button>
          <button type="button" class="btn" data-lpab="pasa">Pasar</button>
        </div>
        <div class="cur-bar lp-ab-mandos2">
          ${S.reloj > 0 ? `<button type="button" class="btn btn-sm" data-lpab="pausa">${S.corre ? "Pausar el reloj" : "Seguir el reloj"}</button>` : ""}
          <button type="button" class="btn btn-sm" data-lpab="terminar">Terminar</button>
          <button type="button" class="btn btn-sm" data-lpab="pantalla">${document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa"}</button>
        </div>`;
    } else {
      const ok = S.items.filter(it => it.est === "ok").length, tot = S.items.length;
      const repaso = S.items.filter(it => it.est !== "ok");
      const frase = ok === tot ? `¡Completaron el abecedario! Acertaron las ${tot} letras.` : `Acertaron ${ok} de ${tot} letras.`;
      der = `<p class="lp-ab-fin">${S.motivo ? esc(S.motivo) + " " : ""}${frase}</p>
        <div class="lp-ab-cuenta">${cuenta()}</div>
        ${repaso.length ? `<h3 class="lp-ab-h">Para repasar</h3><ul class="lp-ab-repaso">${repaso.map(it => `<li><b>${esc(it.L)}</b> ${esc(it.w)}${it.pista ? `<small>${esc(may(it.pista))}</small>` : ""}</li>`).join("")}</ul>` : ""}
        <div class="cur-bar lp-ab-mandos">
          <button type="button" class="btn btn-primary" data-lpab="otra">Otra ronda</button>
          <button type="button" class="btn" data-lpab="pantalla">${document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa"}</button>
        </div>`;
    }
    P.innerHTML = `${cab}<div class="lp-ab-medio">${rueda()}<div class="lp-ab-der">${der}</div></div>`;
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = $id("lp-ab");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-ab"; d.setAttribute("aria-labelledby", "lp-ab-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-ab-t">Abecedario del tema</h2><button type="button" class="linkbtn" data-lpab="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Escribí las palabras del tema, una por renglón, con la pista después de dos puntos. A cada letra le toca una palabra que empieza con ella, o que la contiene si no hay otra. Se arma en el teléfono, sin internet.</p>
        <div class="f"><label for="lp-ab-tit">Título</label><input id="lp-ab-tit" data-lpabv="tit" autocomplete="off" placeholder="Por ejemplo: La célula"></div>
        <div class="f"><label for="lp-ab-pal">Palabras</label><textarea id="lp-ab-pal" data-lpabv="pal" rows="7" placeholder="Célula: unidad básica de los seres vivos&#10;Núcleo: guarda el material genético&#10;Membrana: rodea la célula y la separa del medio&#10;Mitocondria: produce energía para la célula"></textarea><small class="hint">Hasta ${MAXP} palabras o expresiones cortas. Son las mismas de «Sopa de letras y crucigrama», «Bingo y memotest» y «Adiviná la palabra». Con más palabras se completan más letras.</small></div>
        <div class="lp-ab-fila">
          <div class="f"><label for="lp-ab-tipo">Actividad</label><select id="lp-ab-tipo" data-lpabv="tipo"><option value="juego">Juego para proyectar</option><option value="ficha">Ficha para imprimir</option></select></div>
          <div class="f" data-lpab-de="juego"><label for="lp-ab-reloj-sel">Reloj</label><select id="lp-ab-reloj-sel" data-lpabv="reloj"><option value="0">Sin reloj</option><option value="120">2 minutos</option><option value="180">3 minutos</option><option value="300">5 minutos</option><option value="480">8 minutos</option></select></div>
        </div>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpab="armar">Armar</button><button type="button" class="btn" data-lpab="pdf" id="lp-ab-pdf" hidden>Descargar PDF</button></div>
        <div id="lp-ab-notas" class="lp-ab-notas" role="status"></div>
        <div id="lp-ab-res"></div>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", cambio); d.addEventListener("change", cambio);
    d.addEventListener("close", () => { pararReloj(); salirPantalla(); const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function cambio(e){
    const k = e.target && e.target.dataset ? e.target.dataset.lpabv : ""; if (!k) return;
    if (k === "tit" || k === "pal"){ T[k] = e.target.value; return; }
    S[k] = k === "reloj" ? +e.target.value : e.target.value;
    if (k === "tipo") mostrarOpciones();
  }
  function mostrarOpciones(){
    document.querySelectorAll("#lp-ab [data-lpab-de]").forEach(x => { x.hidden = x.dataset.lpabDe !== S.tipo; });
  }

  function armar(){
    salirPantalla(); pararReloj();
    const L = leer(), notas = [];
    if (L.largas.length) notas.push(`Quedaron afuera por ser muy largas (más de ${MAXL} letras): ${L.largas.join(", ")}.`);
    if (L.sobran) notas.push(`Se usan las primeras ${MAXP} palabras; quedaron afuera ${L.sobran}.`);
    S.items = null; S.fase = "";
    $id("lp-ab-res").innerHTML = "";
    if (L.lista.length < MINP) notas.unshift(`Escribí al menos ${MINP} palabras.`);
    else {
      const r = repartir(L.lista);
      if (S.tipo === "ficha") r.items.forEach(it => { it.est = "pend"; });
      S.items = r.items; S.sin = r.sin;
      const usadas = new Set(r.items.map(it => it.w)), fuera = L.lista.filter(p => !usadas.has(p.w)).map(p => p.w);
      if (r.sin.length) notas.push(`Sin palabra para ${r.sin.join(", ")}: esas letras se saltean. Con más palabras se completan más.`);
      if (fuera.length) notas.push(`No entraron porque sus letras ya tenían palabra: ${fuera.join(", ")}.`);
      const sp = r.items.filter(it => !it.pista);
      if (sp.length) notas.push(`Sin pista se muestra solo cuántas letras tiene: ${sp.map(it => it.w).join(", ")}.`);
      if (S.tipo === "juego") empezar();
      else pintarFicha();
    }
    $id("lp-ab-notas").innerHTML = notas.map(t => `<p>${esc(t)}</p>`).join("");
    $id("lp-ab-pdf").hidden = !(S.items && S.tipo === "ficha");
  }
  function empezar(){
    S.items.forEach(it => { it.est = "pend"; });
    S.i = 0; S.vuelta = 1; S.ultimo = ""; S.motivo = ""; S.fase = "juego"; S.resto = S.reloj; S.rondas++;
    arrancarReloj(); pintar();
    const b = document.querySelector('#lp-ab [data-lpab="ok"]'); if (b) b.focus({preventScroll: true});
  }
  function otra(){
    /* reparte otra vez, así a algunas letras les toca otra palabra */
    const L = leer();
    if (L.lista.length >= MINP){ const r = repartir(L.lista); S.items = r.items; S.sin = r.sin; }
    empezar();
  }

  function pintarFicha(){
    const R = $id("lp-ab-res"); if (!R || !S.items) return;
    R.innerHTML = `<h3 class="lp-ab-h">${S.items.length} letras con su pista</h3>
      <ol class="lp-ab-ficha">${S.items.map(it => `<li><b>${esc(it.L)}</b> <span class="md">${it.modo === "emp" ? "Empieza con" : "Contiene la"} ${esc(it.L)}.</span> ${it.pista ? esc(may(it.pista)) : `<span class="md">(${nLetras(it.w)} letras)</span>`}<span class="sol">${esc(it.w)}</span></li>`).join("")}</ol>
      <p class="hint">En el PDF cada letra tiene un renglón para escribir, y al final va la hoja de soluciones para vos. «Armar» otra vez reparte de nuevo.</p>`;
  }

  function pantalla(){
    const el = $id("lp-ab-pantalla"); if (!el) return;
    if (document.fullscreenElement){ salirPantalla(); return; }
    try { if (el.requestFullscreen) el.requestFullscreen().then(() => pintar()).catch(() => {}); } catch (e) {}
  }
  function salirPantalla(){ try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} }
  document.addEventListener("fullscreenchange", () => { if (S.items && S.tipo === "juego" && $id("lp-ab-pantalla")) pintar(); });

  /* ---------- PDF ---------- */
  async function pdf(){
    if (!S.items || S.tipo !== "ficha"){ aviso("Primero tocá «Armar»."); return; }
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const doc = new J({unit: "pt", format: "a4"}), W = 595.28, H = 841.89, M = 48, tinta = [24, 24, 24], suave = [100, 100, 100];
    const tit = (T.tit || "").trim();
    doc.setTextColor(...tinta); doc.setFont("helvetica", "bold"); doc.setFontSize(17);
    doc.text(doc.splitTextToSize(tit ? `Abecedario: ${tit}` : "Abecedario del tema", W - 2 * M)[0], M, M + 4);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10.5); doc.setTextColor(...suave);
    doc.splitTextToSize("Leé cada pista y escribí la palabra. Empieza con la letra indicada, salvo cuando dice «Contiene»: ahí la letra está en otro lugar de la palabra.", W - 2 * M).forEach((l, i) => doc.text(l, M, M + 22 + i * 13));
    doc.setTextColor(...tinta); doc.setFontSize(11);
    doc.text("Nombre: ____________________________________   Curso: ____________", M, M + 58);
    let y = M + 86;
    S.items.forEach(it => {
      doc.setFont("helvetica", "normal"); doc.setFontSize(11);
      const txt = `${it.modo === "emp" ? "Empieza con" : "Contiene la"} ${it.L}. ${it.pista ? may(it.pista) : `(${nLetras(it.w)} letras)`}`;
      const l = doc.splitTextToSize(txt, W - 2 * M - 34);
      const alto = l.length * 14 + 30;
      if (y + alto > H - M){ doc.addPage(); y = M + 10; }
      doc.setFont("helvetica", "bold"); doc.setFontSize(16);
      doc.text(it.L, M + 4, y + 13);
      doc.setFont("helvetica", "normal"); doc.setFontSize(11);
      l.forEach((x, i) => doc.text(x, M + 34, y + 12 + i * 14));
      const yy = y + 12 + (l.length - 1) * 14 + 22;
      doc.setDrawColor(150, 150, 150); doc.setLineWidth(0.6); doc.line(M + 34, yy, W - M, yy);
      y = yy + 12;
    });
    doc.addPage();
    doc.setTextColor(...tinta); doc.setFont("helvetica", "bold"); doc.setFontSize(15);
    doc.text(`Soluciones${tit ? ": " + doc.splitTextToSize(tit, W - 2 * M - 90)[0] : ""}`, M, M + 4);
    doc.setFont("helvetica", "normal"); doc.setFontSize(11.5);
    y = M + 32;
    S.items.forEach(it => {
      const l = doc.splitTextToSize(`${it.L}. ${it.w}`, W - 2 * M);
      if (y + l.length * 16 > H - M){ doc.addPage(); y = M + 10; }
      l.forEach((x, i) => doc.text(x, M, y + i * 16));
      y += l.length * 16 + 4;
    });
    const nombre = `abecedario${tit ? "-" + hacerSlug(tit) : ""}.pdf`, msg = "Descargado. Imprimilo en A4.";
    const blob = doc.output("blob");
    try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, blob, msg); return; } } catch (e) {}
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); aviso(msg);
  }

  function abrir(){
    dialogo();
    $id("lp-ab-tit").value = T.tit; $id("lp-ab-pal").value = T.pal;
    $id("lp-ab-tipo").value = S.tipo; $id("lp-ab-reloj-sel").value = String(S.reloj);
    mostrarOpciones();
    try { abrirDialogo("lp-ab"); } catch (e) { const d = $id("lp-ab"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpAbecedario = abrir;

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpab]"); if (!b) return;
    switch (b.dataset.lpab){
      case "cerrar": try { cerrarDialogo("lp-ab"); } catch (err) { b.closest("dialog").close(); } return;
      case "armar": armar(); return;
      case "pdf": pdf(); return;
      case "ok": case "no": case "pasa": marcar(b.dataset.lpab); { const x = document.querySelector(`#lp-ab [data-lpab="${b.dataset.lpab}"]`) || document.querySelector('#lp-ab [data-lpab="otra"]'); if (x) x.focus({preventScroll: true}); } return;
      case "pausa": if (S.corre) pararReloj(); else arrancarReloj(); pintar(); return;
      case "terminar": terminar("Terminaron antes."); return;
      case "otra": otra(); return;
      case "pantalla": pantalla(); return;
    }
  });

  /* ---------- estilos ---------- */
  if (!$id("lp-ab-css")){
    const s = document.createElement("style"); s.id = "lp-ab-css";
    s.textContent = `#lp-ab textarea,#lp-ab input,#lp-ab select{width:100%}
.lp-ab-fila{display:flex;flex-wrap:wrap;gap:0 12px;align-items:flex-end}.lp-ab-fila .f{flex:1 1 150px;min-width:0}
.lp-ab-notas p{margin:6px 0;color:var(--warn);font-weight:600;overflow-wrap:anywhere}
.lp-ab-h{font-size:1rem;margin:16px 0 6px}
.lp-ab-panel{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface-2);padding:12px;color:var(--ink);margin-top:10px}
.lp-ab-panel:fullscreen{display:flex;flex-direction:column;justify-content:center;gap:2vh;padding:3vh 4vw;background:var(--surface);border:0;overflow:auto}
.lp-ab-cab{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px 12px;color:var(--muted);font-size:.95rem}.lp-ab-cab>span:first-child{overflow-wrap:anywhere;min-width:0}
.lp-ab-reloj{font-variant-numeric:tabular-nums;font-weight:800;font-size:1.5rem;color:var(--ink)}
.lp-ab-panel:fullscreen .lp-ab-reloj{font-size:3rem}
.lp-ab-reloj.poco{color:var(--warn)}
.lp-ab-medio{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 24px;margin:8px 0}
.lp-ab-rueda{width:min(100%,52vh,420px);flex:0 1 auto;height:auto}
.lp-ab-panel:fullscreen .lp-ab-rueda{width:min(48vw,78vh)}
.lp-ab-rueda .b circle{fill:var(--surface);stroke:var(--line);stroke-width:2}
.lp-ab-rueda .b text{text-anchor:middle;font-weight:800;font-size:17px;fill:var(--ink);font-family:inherit}
.lp-ab-rueda .b.pasa circle{fill:#e0a10f;stroke:#e0a10f}.lp-ab-rueda .b.pasa text{fill:#1d1600}
.lp-ab-rueda .b.ok circle{fill:#2f9e63;stroke:#2f9e63}.lp-ab-rueda .b.ok text{fill:#fff}
.lp-ab-rueda .b.no circle{fill:#d1495b;stroke:#d1495b}.lp-ab-rueda .b.no text{fill:#fff}
.lp-ab-rueda .b.sin{opacity:.35}.lp-ab-rueda .b.sin circle{stroke-dasharray:3 3;fill:none}
.lp-ab-rueda .b.act circle{stroke:var(--accent);stroke-width:5}
.lp-ab-rueda .cl{text-anchor:middle;font-weight:800;font-size:130px;fill:#d8579b;font-family:inherit}
.lp-ab-rueda .cl.fin{font-size:96px;fill:var(--accent)}
.lp-ab-rueda .cm{text-anchor:middle;font-weight:700;font-size:20px;fill:var(--muted);font-family:inherit}
.lp-ab-der{flex:1 1 260px;min-width:0;max-width:640px}
.lp-ab-modo{font-size:clamp(1rem,3.6vw,1.3rem);color:var(--muted);margin-bottom:4px}.lp-ab-modo b{color:var(--ink)}
.lp-ab-panel:fullscreen .lp-ab-modo{font-size:clamp(1.2rem,2.4vw,2rem)}
.lp-ab-pista{font-size:clamp(1.15rem,4.6vw,1.7rem);font-weight:700;line-height:1.3;margin-bottom:10px;overflow-wrap:anywhere;hyphens:auto}
.lp-ab-panel:fullscreen .lp-ab-pista{font-size:clamp(1.5rem,3.6vw,3rem)}
.lp-ab-pista .sin{color:var(--muted);font-weight:600;font-size:.9em}
.lp-ab-ult{min-height:1.4em;margin:4px 0 8px;overflow-wrap:anywhere}.lp-ab-ult .si{color:var(--accent);font-weight:700}.lp-ab-ult .no{color:var(--warn)}
.lp-ab-cuenta{display:flex;flex-wrap:wrap;gap:4px 14px;color:var(--muted);font-weight:600;margin:6px 0}
.lp-ab-cuenta .ok{color:#2f9e63}.lp-ab-cuenta .no{color:#d1495b}
.lp-ab-mandos .btn{min-height:48px;min-width:6.5em;font-size:1.05rem}
.lp-ab-panel:fullscreen .lp-ab-mandos .btn{min-height:60px;font-size:1.3rem}
.lp-ab-mandos2{margin-top:4px}
.lp-ab-fin{font-size:clamp(1.15rem,4.4vw,1.6rem);font-weight:700;margin:6px 0;overflow-wrap:anywhere}
.lp-ab-repaso{padding-left:1.1em;margin:4px 0 10px;max-height:40vh;overflow:auto}
.lp-ab-panel:fullscreen .lp-ab-repaso{max-height:none}
.lp-ab-repaso li{margin:4px 0;overflow-wrap:anywhere}.lp-ab-repaso b{color:#d8579b;margin-right:4px}.lp-ab-repaso small{display:block;color:var(--muted)}
.lp-ab-ficha{padding-left:1.4em}.lp-ab-ficha li{margin:8px 0;overflow-wrap:anywhere}
.lp-ab-ficha b{color:#d8579b}.lp-ab-ficha .md{color:var(--muted)}
.lp-ab-ficha .sol{display:block;color:var(--accent);font-size:.85rem}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lp-ab-cuenta .ok{color:#5cc98d}:root:not([data-theme=light]) .lp-ab-cuenta .no{color:#ef7d8c}}
:root[data-theme=dark] .lp-ab-cuenta .ok{color:#5cc98d}:root[data-theme=dark] .lp-ab-cuenta .no{color:#ef7d8c}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos (después de Adiviná la palabra, o de Bingo, o de Sopa de letras, o de Carteles, o de Actos) ---------- */
  const REF_IDS = ["btn-adivina", "btn-bingo", "btn-sopa", "btn-carteles", "btn-actos"];
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-abecedario"] = LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-actos"]) LP_GR_ID["btn-abecedario"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-abecedario")){ const ref = REF_IDS.find(x => g[1].includes(x)); g[1].splice(g[1].indexOf(ref) + 1, 0, "btn-abecedario"); } } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "abecedario")) CT_RUTAS.push({id: "abecedario", t: "Abecedario del tema", d: "Una rueda con las letras: a cada una le toca una palabra del tema con su pista. Para proyectar, con reloj, o como ficha para imprimir.", a: () => abrir(), p: [[/abecedario|rosco|pasapalabra|una palabra (por|para cada) letra|letra por letra|palabras de la a a la z/, 6]]}); } catch (e) {}
  const ref = () => REF_IDS.map(x => $id(x)).find(Boolean);
  if (ref() && !$id("btn-abecedario")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-abecedario";
    m.innerHTML = `<b>Abecedario del tema</b><small>Una palabra por letra, con su pista, para proyectar o imprimir</small>`;
    ref().insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const SN = $id("sidenav"); if (!SN || SN.querySelector('[data-proxy="btn-abecedario"]')) return;
    const a = REF_IDS.map(x => SN.querySelector(`[data-proxy="${x}"]`)).find(Boolean); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-abecedario"; n.textContent = "Abecedario del tema";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(SN); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
