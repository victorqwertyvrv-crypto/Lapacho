/* Lapacho: dificultad de un texto, sin conexión (desde la versión 152 aligerada).
   Suma «Dificultad de un texto» en Herramientas, en «Preparar la clase». Se pega un texto (de un manual,
   una ficha o una consigna) y Lapacho calcula en el teléfono cuánto cuesta leerlo con la escala INFLESZ
   (Barrio-Cantalejo y otros, 2008, sobre la fórmula de Szigriszt-Pazos para el español), además de las
   oraciones muy largas y las palabras de cuatro sílabas o más, que son lo primero que conviene revisar.
   Es la idea de los medidores de lectura de Wayground, Readable o Microsoft Lector, hecha sin internet.
   Con un toque se abre el pedido «Adaptar un texto» de los pedidos a la IA con ese texto, si la IA no está apagada.
   No guarda ni manda el texto a ningún lado. Este archivo no depende de la página fuente:
   lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && document.getElementById("btn-preg");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const sinIA = () => { try { return typeof leerPref === "function" && !!leerPref().iaOff; } catch (e) { return false; } };
  const fmt = n => String(Math.round(n * 10) / 10).replace(".", ",");

  /* ---------- sílabas en español ---------- */
  const FUERTE = "aeoáéóíú", VOC = "aeiouáéíóúü";
  function silabas(pal){
    let w = pal.toLowerCase().replace(/[^a-záéíóúüñ]/g, "");
    if (!w) return 0;
    w = w.replace(/qu(?=[eiéí])/g, "q").replace(/gu(?=[eiéí])/g, "g");
    if (/[aeiouáéíóú]y$/.test(w)) w = w.slice(0, -1) + "i";
    w = w.replace(/y(?=[aeiouáéíóú])/g, "j").replace(/y/g, "i");
    let n = 0, prev = "";
    for (const ch of w){
      if (VOC.includes(ch)){
        if (!prev) n++;
        else if (FUERTE.includes(ch) && FUERTE.includes(prev)) n++;
        prev = ch;
      } else prev = "";
    }
    return Math.max(1, n);
  }

  function analizar(texto){
    const t = String(texto || "").replace(/\r/g, "");
    const oraciones = t.split(/(?<=[.!?…])\s+|\n+/).map(x => x.trim()).filter(x => /[a-záéíóúüñ]/i.test(x));
    const palabrasDe = o => (o.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []);
    let P = 0, S = 0;
    const largas = new Map(), O = [];
    oraciones.forEach(o => {
      const ws = palabrasDe(o); P += ws.length;
      ws.forEach(w => { const s = silabas(w); S += s; if (s >= 4){ const k = w.toLowerCase(); largas.set(k, (largas.get(k) || 0) + 1); } });
      O.push({o, n: ws.length});
    });
    const F = O.filter(x => x.n).length;
    if (P < 1 || F < 1) return null;
    const inflesz = 206.835 - 62.3 * (S / P) - (P / F);
    const nLargas = [...largas.values()].reduce((a, b) => a + b, 0);
    return {P, F, S, inflesz, porOracion: P / F, silPal: S / P, pctLargas: nLargas / P * 100, largas: [...largas.entries()].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).slice(0, 14).map(x => x[0]), oLargas: O.filter(x => x.n > 25)};
  }

  const ESCALA = [
    [80, "Muy fácil", "Como un cuento para los primeros grados de la primaria.", "ok"],
    [65, "Bastante fácil", "Como un libro de los últimos grados de la primaria. Lo pueden leer casi todos en el Ciclo Básico.", "ok"],
    [55, "Normal", "Como un manual de secundaria o un diario. Adecuado para el Ciclo Básico, con algo de acompañamiento.", "ok"],
    [40, "Algo difícil", "Como un texto de divulgación o de los últimos años de la secundaria. Conviene acompañar la lectura o adaptarlo.", "warn"],
    [-1e9, "Muy difícil", "Como un texto universitario o técnico. Para el Ciclo Básico conviene adaptarlo.", "warn"]
  ];
  const nivel = v => ESCALA.find(x => v >= x[0]);

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = $id("lp-lec");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-lec"; d.setAttribute("aria-labelledby", "lp-lec-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-lec-t">Dificultad de un texto</h2><button type="button" class="linkbtn" data-lec="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Pegá un texto de un manual, una ficha o una consigna. Lapacho calcula en este teléfono cuánto cuesta leerlo, sin conexión. No se guarda ni se manda a ningún lado.</p>
        <div class="f"><label for="lp-lec-tx">Texto</label><textarea id="lp-lec-tx" rows="8" placeholder="Pegá acá el texto (mejor si tiene más de 100 palabras)"></textarea></div>
        <div id="lp-lec-res" aria-live="polite"></div>
        <div class="cur-bar"><button type="button" class="btn btn-sm" data-lec="ia" id="lp-lec-ia">Pedir a la IA que lo adapte</button><button type="button" class="btn btn-sm" data-lec="borrar">Borrar el texto</button></div>
        <details class="lp-lec-como"><summary>Cómo se calcula</summary><p class="hint">Se usa la escala INFLESZ (Barrio-Cantalejo y otros, 2008), basada en la fórmula de Szigriszt-Pazos para el español: cuantas más sílabas por palabra y más palabras por oración, más difícil es el texto. Va de 0 (muy difícil) a 100 (muy fácil). Es una guía: no mide si el tema es conocido ni si el vocabulario es técnico, así que conviene leerlo igual con los ojos de tus estudiantes.</p></details>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    let tm = 0;
    d.addEventListener("input", e => { if (e.target.id === "lp-lec-tx"){ clearTimeout(tm); tm = setTimeout(pintar, 250); } });
    d.addEventListener("click", e => {
      const b = e.target.closest("[data-lec]"); if (!b) return;
      const ta = $id("lp-lec-tx");
      if (b.dataset.lec === "cerrar"){ try { cerrarDialogo("lp-lec"); } catch (err) { d.close(); } }
      else if (b.dataset.lec === "borrar"){ ta.value = ""; pintar(); ta.focus(); }
      else if (b.dataset.lec === "ia"){
        const t = ta.value.trim();
        if (!t){ try { toast("Pegá primero el texto."); } catch (err) {} return; }
        try { cerrarDialogo("lp-lec"); } catch (err) { d.close(); }
        setTimeout(() => window.lpPedidosIA("adaptar", t), 50);
      }
    });
    return d;
  }

  function pintar(){
    const box = $id("lp-lec-res"), ta = $id("lp-lec-tx"); if (!box || !ta) return;
    const iaB = $id("lp-lec-ia"); if (iaB) iaB.hidden = sinIA() || typeof window.lpPedidosIA !== "function";
    const R = analizar(ta.value);
    if (!R){ box.innerHTML = ""; return; }
    const v = Math.max(0, Math.min(100, R.inflesz)), N = nivel(R.inflesz);
    const pocas = R.P < 100 ? `<p class="hint">El texto tiene ${R.P} ${R.P === 1 ? "palabra" : "palabras"}. Con menos de 100 el resultado es menos confiable.</p>` : "";
    const cons = [];
    if (R.porOracion > 20) cons.push(`Las oraciones tienen ${fmt(R.porOracion)} palabras en promedio. Para el Ciclo Básico conviene que no pasen de 15 a 20: partí las más largas.`);
    if (R.pctLargas > 12) cons.push(`El ${fmt(R.pctLargas)} % de las palabras tiene cuatro sílabas o más. Explicá las técnicas entre paréntesis o en un glosario, y cambiá las otras por palabras de uso común.`);
    if (!cons.length) cons.push("Las oraciones y las palabras tienen un largo razonable para el Ciclo Básico.");
    box.innerHTML = `<div class="lp-lec-n ${N[3]}"><span class="lp-lec-num">${Math.round(v)}</span><span><b>${N[1]}</b><small>${esc(N[2])}</small></span></div>
      <div class="lp-lec-barra" role="img" aria-label="${Math.round(v)} sobre 100 en la escala INFLESZ"><i style="left:${v}%"></i></div>
      <ul class="lp-lec-dat"><li><b>${R.P}</b> palabras</li><li><b>${R.F}</b> ${R.F === 1 ? "oración" : "oraciones"}</li><li><b>${fmt(R.porOracion)}</b> palabras por oración</li><li><b>${fmt(R.pctLargas)} %</b> palabras de 4 sílabas o más</li></ul>
      ${pocas}
      <h3 class="lp-lec-h">Qué revisar</h3><ul class="lp-lec-l">${cons.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
      ${R.largas.length ? `<h3 class="lp-lec-h">Palabras largas</h3><p class="lp-lec-pal">${R.largas.map(w => `<span>${esc(w)}</span>`).join("")}</p>` : ""}
      ${R.oLargas.length ? `<h3 class="lp-lec-h">Oraciones de más de 25 palabras</h3><ol class="lp-lec-l">${R.oLargas.slice(0, 6).map(x => `<li>${esc(x.o.length > 260 ? x.o.slice(0, 260) + "…" : x.o)} <small>(${x.n} palabras)</small></li>`).join("")}</ol>` : ""}`;
  }

  function abrir(txt){
    dialogo();
    if (typeof txt === "string" && txt.trim()) $id("lp-lec-tx").value = txt.trim();
    pintar();
    try { abrirDialogo("lp-lec"); } catch (e) { const d = $id("lp-lec"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpLectura = abrir;
  window.lpLecturaAnalizar = analizar;

  if (!$id("lp-lec-css")){
    const s = document.createElement("style"); s.id = "lp-lec-css";
    s.textContent = `#lp-lec textarea{width:100%}
.lp-lec-n{display:flex;align-items:center;gap:12px;margin:10px 0 6px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#ccc)}
.lp-lec-n span{display:flex;flex-direction:column;min-width:0;overflow-wrap:anywhere}.lp-lec-n small{color:var(--muted)}
.lp-lec-num{font-size:2.2em;font-weight:700;line-height:1;flex:0 0 auto;color:var(--accent)}
.lp-lec-n.warn .lp-lec-num{color:var(--warn,#9a6700)}
.lp-lec-barra{position:relative;height:10px;border-radius:6px;margin:4px 0 12px;background:linear-gradient(90deg,#b4452f 0 40%,#d9a400 40% 55%,#3f8f5f 55% 100%)}
.lp-lec-barra i{position:absolute;top:-4px;width:4px;height:18px;margin-left:-2px;border-radius:2px;background:var(--text,#111);box-shadow:0 0 0 2px var(--bg,#fff)}
.lp-lec-dat{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(150px,100%),1fr));gap:6px;list-style:none;padding:0;margin:0 0 6px}
.lp-lec-dat li{border:1px solid var(--line,#ccc);border-radius:10px;padding:6px 10px;overflow-wrap:anywhere}
.lp-lec-h{font-size:1em;margin:12px 0 4px}.lp-lec-l{margin:0;padding-left:1.3em}.lp-lec-l li{margin:3px 0;overflow-wrap:anywhere}.lp-lec-l small{color:var(--muted)}
.lp-lec-pal{display:flex;flex-wrap:wrap;gap:6px;margin:0}.lp-lec-pal span{border:1px solid var(--line,#ccc);border-radius:999px;padding:2px 10px;overflow-wrap:anywhere}
.lp-lec-como{margin-top:10px}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos ---------- */
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-lectura"] = LP_IC_ID["btn-biblio"] || LP_IC_ID["btn-preg"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-preg"]) LP_GR_ID["btn-lectura"] = LP_GR_ID["btn-preg"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-preg")); if (g && !g[1].includes("btn-lectura")) g[1].push("btn-lectura"); } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "lectura")) CT_RUTAS.push({id: "lectura", t: "Dificultad de un texto", d: "Cuánto cuesta leer un texto (escala INFLESZ), oraciones largas y palabras difíciles, sin conexión.", a: () => abrir(), p: [[/dificultad (de|del) (un |el )?texto|legibilidad|lecturabilidad|inflesz|(que tan|cuan) dificil|texto (muy )?(dificil|complejo|largo)|nivel de lectura/, 6]]}); } catch (e) {}

  const ref = $id("btn-coher") || $id("btn-preg");
  if (ref && !$id("btn-lectura")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-lectura";
    m.innerHTML = `<b>Dificultad de un texto</b><small>Cuánto cuesta leerlo y qué conviene cambiar, sin conexión</small>`;
    ref.insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const S = $id("sidenav"); if (!S || S.querySelector('[data-proxy="btn-lectura"]')) return;
    const a = S.querySelector('[data-proxy="btn-coher"]') || S.querySelector('[data-proxy="btn-preg"]'); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-lectura"; n.textContent = "Dificultad de un texto";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(S); } catch (e) {}
  }
  sidenav();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
