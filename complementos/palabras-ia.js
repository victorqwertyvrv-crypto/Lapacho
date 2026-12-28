/* Lapacho: pedir las palabras del tema a la IA y pegarlas limpias (desde la versión 152 aligerada).
   En «Sopa de letras y crucigrama», «Bingo y memotest», «Adiviná la palabra» y «Abecedario del tema», debajo
   de las palabras, suma «Pedir las palabras a la IA». Arma un pedido con el espacio curricular, el curso, el tema
   y los contenidos de la planificación abierta (o el título que escribiste), lo copia y abre Claude, Gemini o
   ChatGPT en otra pestaña, como «Pedidos a la IA». La respuesta se pega en el mismo cuadro.
   Al pegar en ese cuadro, cualquier lista se ordena sola: se quitan números, viñetas, negritas, comillas y
   renglones de explicación, y «Palabra - pista» o «Palabra – pista» pasa a «Palabra: pista».
   Lapacho no manda nada por su cuenta. Antes de copiar, el pedido pasa por iaSalida. Si en Ajustes está
   activado «Usar Lapacho sin IA», el botón no aparece (pegar y ordenar sigue andando).
   No guarda nada. Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function";
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const v = id => { try { return typeof val === "function" ? String(val(id) || "").trim() : ""; } catch (e) { return ""; } };
  const sinIA = () => { try { return typeof leerPref === "function" && !!leerPref().iaOff; } catch (e) { return false; } };
  const corto = (t, n) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t; };
  const SITIOS = [["claude", "Claude", "https://claude.ai/new"], ["gemini", "Gemini", "https://gemini.google.com/app"], ["chatgpt", "ChatGPT", "https://chatgpt.com/"]];
  /* cada juego: su cuadro de palabras, su título y para qué sirven las palabras */
  const JUEGOS = {
    "lp-sc": {pal: "lp-sc-pal", tit: "lp-sc-tit", para: "una sopa de letras y un crucigrama", n: 15},
    "lp-bm": {pal: "lp-bm-pal", tit: "lp-bm-tit", para: "un bingo y un memotest", n: 20},
    "lp-ad": {pal: "lp-ad-pal", tit: "lp-ad-tit", para: "adivinar la palabra a partir de la pista (como el ahorcado)", n: 15},
    "lp-ab": {pal: "lp-ab-pal", tit: "lp-ab-tit", para: "un abecedario (una palabra por letra, con su pista)", n: 27}
  };

  /* ---------- el pedido ---------- */
  function contexto(id){
    let materia = "", curso = "", tema = "";
    try { materia = typeof labelOf === "function" ? labelOf("materia") : ""; } catch (e) {}
    try { curso = v("curso") || (typeof anioSec === "function" ? anioSec(v("anio")) : ""); } catch (e) { curso = v("curso"); }
    try { tema = typeof temaVisible === "function" ? String(temaVisible() || "").trim() : v("tema"); } catch (e) { tema = v("tema"); }
    const t = $id(JUEGOS[id].tit), tit = t ? t.value.trim() : "";
    return {materia: /elegí|seleccion/i.test(materia) ? "" : materia, curso, tema: tit || tema, contenidos: corto(v("contenidos"), 600)};
  }
  function pedido(id){
    const J = JUEGOS[id], c = contexto(id);
    const sobre = [c.tema && `el tema «${c.tema}»`, c.materia && `de ${c.materia}`, c.curso && `para ${c.curso} de la escuela secundaria en Tucumán, Argentina`].filter(Boolean).join(" ") || "el tema que estoy dando en clase";
    const lineas = [
      `Soy docente de secundaria. Necesito unas ${J.n} palabras clave sobre ${sobre}, para ${J.para}.`,
      c.contenidos ? `Contenidos de la clase: ${c.contenidos}` : "",
      "",
      "Para cada palabra escribí una pista corta (de 6 a 14 palabras) que la defina sin nombrarla, en español rioplatense y con un vocabulario adecuado para la edad.",
      "Que sean palabras importantes del tema, de no más de 20 letras, y que no se repitan.",
      J.n >= 27 ? "Tratá de que empiecen con letras distintas, para cubrir la mayor cantidad posible de letras del abecedario (incluida la Ñ)." : "",
      "",
      "Respondé solo con la lista, una palabra por renglón, con este formato exacto y sin numerar ni agregar nada más:",
      "Palabra: pista"
    ];
    return lineas.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  function copiarYa(t){
    /* sin await antes de abrir la pestaña: algunos navegadores bloquean la ventana si se pierde el toque */
    let ok = true;
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(() => { try { copyTextFallback(t); } catch (e) {} }); else copyTextFallback(t); }
    catch (e) { try { copyTextFallback(t); } catch (e2) { ok = false; } }
    return ok;
  }

  /* ---------- ordenar lo que se pega ---------- */
  function ordenar(texto){
    const out = [];
    String(texto || "").replace(/\r/g, "").split("\n").forEach(l => {
      l = l.replace(/[*_`#]+/g, "").replace(/^\s*(?:[-–—•·●▪◦>]+|\(?\d{1,3}[.)\-:]|\(?[a-zA-Z][.)])\s+/, "").replace(/^["“”«»']+|["“”«»']+$/g, "").trim();
      if (!l) return;
      /* separador: los dos puntos, o un guion con espacios */
      let k = l.indexOf(":");
      if (k < 0){ const m = /\s[-–—]\s/.exec(l); if (m) k = m.index; }
      let w, p;
      if (k > 0){ w = l.slice(0, k); p = l.slice(k + 1).replace(/^[\s\-–—:]+/, ""); }
      else { w = l; p = ""; }
      w = w.replace(/["“”«»']/g, "").replace(/\s+/g, " ").trim();
      p = p.replace(/^["“”«»']+|["“”«»']+$/g, "").trim();
      /* un renglón largo sin separador es explicación, no una palabra */
      if (!w || w.split(" ").length > 4 || w.length > 30 || /[.?!]$/.test(w)) return;
      if (/^(palabra|pista)$/i.test(w)) return;
      out.push(p ? `${w}: ${p}` : w);
    });
    return out.join("\n");
  }
  /* desde la versión 303: qué conviene mirar en lo que mandó la IA */
  function avisos(F){
    const N = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u0302\u0304-\u036f]/g, "").normalize("NFC").trim(), W = F.map(f => N(f[0])), A = [];
    const sin = F.filter(f => !f[1]).length, rep = [...new Set(F.filter((f, i) => W.indexOf(W[i]) < i).map(f => f[0]))], dice = F.filter((f, i) => f[1] && ` ${N(f[1]).replace(/[^\p{L}\d]+/gu, " ")} `.includes(` ${W[i]} `)).map(f => f[0]);
    const lista = L => L.slice(0, 3).map(x => `«${x}»`).join(", ") + (L.length > 3 ? ` y ${L.length - 3} más` : "");
    if (sin && sin < F.length) A.push(sin === 1 ? "Una no tiene pista." : `${sin} no tienen pista.`);
    if (rep.length) A.push(rep.length === 1 ? `Está repetida ${lista(rep)}.` : `Están repetidas ${lista(rep)}.`);
    if (dice.length) A.push(dice.length === 1 ? `La pista de ${lista(dice)} dice la misma palabra.` : `Las pistas de ${lista(dice)} dicen la misma palabra.`);
    return A.length ? A.join(" ") + " " : "";
  }
  function alPegar(e){
    const ta = e.target; if (!ta || ta.tagName !== "TEXTAREA") return;
    const d = ta.closest("dialog"); if (!d || !JUEGOS[d.id] || JUEGOS[d.id].pal !== ta.id) return;
    const txt = e.clipboardData && e.clipboardData.getData("text/plain"); if (!txt) return;
    const limpio = ordenar(txt);
    /* si no cambia nada, que el navegador pegue como siempre */
    if (!limpio || limpio === txt.replace(/\r/g, "").trim()) return;
    e.preventDefault();
    const a = ta.selectionStart, b = ta.selectionEnd, antes = ta.value.slice(0, a), despues = ta.value.slice(b);
    const pre = antes && !antes.endsWith("\n") ? "\n" : "", post = despues && !despues.startsWith("\n") ? "\n" : "";
    ta.value = antes + pre + limpio + post + despues;
    const pos = (antes + pre + limpio).length;
    try { ta.setSelectionRange(pos, pos); } catch (err) {}
    ta.dispatchEvent(new Event("input", {bubbles: true}));
    const F = limpio.split("\n").map(l => { const k = l.indexOf(":"); return k < 0 ? [l, ""] : [l.slice(0, k), l.slice(k + 1).trim()]; }), n = F.length, nota = d.querySelector(".lp-pia-nota");
    if (nota) nota.textContent = `Se pegaron ${n} ${n === 1 ? "palabra" : "palabras"}, ya ordenadas como «Palabra: pista». ${avisos(F)}Revisalas antes de armar: Lapacho no sabe si las pistas son correctas.`;
  }
  document.addEventListener("paste", alPegar, true);

  /* ---------- el botón en cada juego ---------- */
  function poner(){
    Object.keys(JUEGOS).forEach(id => {
      const d = $id(id); if (!d) return;
      const ta = $id(JUEGOS[id].pal); if (!ta) return;
      let caja = d.querySelector(".lp-pia");
      if (!caja){
        caja = document.createElement("div"); caja.className = "lp-pia";
        caja.innerHTML = `<details><summary>Pedir las palabras a la IA</summary>
          <p class="hint">Lapacho arma el pedido con el tema de tu planificación (o el título de arriba), lo copia y abre la IA en otra pestaña. Pegalo, envialo y copiá la lista que te devuelva. Al pegarla en el cuadro de palabras se ordena sola.</p>
          <div class="cur-bar">${SITIOS.map(s => `<button type="button" class="btn btn-sm" data-pia="ir" data-pias="${s[0]}">Abrir ${s[1]}</button>`).join("")}<button type="button" class="btn btn-sm" data-pia="copiar">Solo copiar el pedido</button></div>
          <details class="lp-pia-ver"><summary>Ver el pedido</summary><pre class="lp-pia-pre"></pre></details>
        </details><p class="lp-pia-nota" role="status"></p>`;
        const f = d.querySelector(".lp-pj-t") || ta.closest(".f") || ta;
        f.insertAdjacentElement("afterend", caja);
        caja.addEventListener("toggle", () => { const pre = caja.querySelector(".lp-pia-pre"); if (pre) pre.textContent = iaMostrar(pedido(id)); }, true);
      }
      caja.querySelector("details").hidden = sinIA();
    });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-pia]"); if (!b) return;
    const d = b.closest("dialog"); if (!d || !JUEGOS[d.id]) return;
    if (sinIA()) return;
    const nota = d.querySelector(".lp-pia-nota");
    iaSalida(pedido(d.id), a => {
    const ok = copiarYa(a.texto);
    const q = [];
    if (a.nombres) q.push(`${a.nombres} ${a.nombres === 1 ? "nombre" : "nombres"} de estudiantes`);
    if (a.salud) q.push(`${a.salud} ${a.salud === 1 ? "dato" : "datos"} de salud`);
    if (a.otros) q.push(`${a.otros} ${a.otros === 1 ? "dato personal" : "datos personales"}`);
    const quito = q.length ? `Antes de copiar, Lapacho quitó ${q.join(", ")}. ` : "";
    const pre = d.querySelector(".lp-pia-pre"); if (pre) pre.textContent = a.texto;
    if (b.dataset.pia === "ir"){
      const s = SITIOS.find(x => x[0] === b.dataset.pias); if (!s) return;
      if (!navigator.onLine){ if (nota) nota.textContent = `${quito}Sin conexión: el pedido quedó copiado para cuando tengas internet.`; return; }
      window.open(s[2], "_blank", "noopener");
      if (nota) nota.textContent = `${quito}${ok ? `El pedido quedó copiado: en ${s[1]}, pegalo en el chat y envialo. Después copiá la lista y pegala en el cuadro de palabras.` : "No se pudo copiar: abrí «Ver el pedido» y copialo a mano."}`;
    } else if (nota) nota.textContent = `${quito}${ok ? "Pedido copiado." : "No se pudo copiar: abrí «Ver el pedido» y copialo a mano."}`;
    }, m => { if (nota) nota.textContent = m || "No se copió nada."; });
  });

  if (!$id("lp-pia-css")){
    const s = document.createElement("style"); s.id = "lp-pia-css";
    s.textContent = `.lp-pia{margin:-4px 0 10px}
.lp-pia>details>summary{cursor:pointer;color:var(--accent);font-weight:700;padding:6px 0;min-height:32px}
.lp-pia .cur-bar .btn{white-space:normal;max-width:100%}
.lp-pia-ver summary{cursor:pointer;color:var(--muted);font-size:.9rem;padding:4px 0}
.lp-pia-pre{font-family:inherit;white-space:pre-wrap;overflow-wrap:anywhere;font-size:.85rem;background:var(--surface-2);border:1px solid var(--line);border-radius:8px;padding:8px;max-height:30vh;overflow:auto;margin:4px 0}
.lp-pia-nota{color:var(--accent);font-weight:600;margin:4px 0;overflow-wrap:anywhere}.lp-pia-nota:empty{display:none}`;
    document.head.appendChild(s);
  }
  poner();
  /* los juegos arman su ventana la primera vez que se abren; al abrirse se pone el botón y se revisa el ajuste de IA */
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; poner(); }); }).observe($id("app") || document.body, {childList: true});
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#btn-sopa,#btn-bingo,#btn-adivina,#btn-abecedario,[data-proxy]")) setTimeout(poner, 50); }, true);
  window.lpPalabrasIA = {pedido, ordenar};
})();
