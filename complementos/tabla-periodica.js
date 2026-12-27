/* Lapacho: tabla periódica interactiva (desde la versión 153).
   Suma «Tabla periódica» en Herramientas: los 118 elementos con colores por familia o por estado, un buscador y la
   ficha de cada uno (masa, configuración electrónica, capas, electronegatividad, puntos de fusión y ebullición,
   densidad). Va a pantalla completa para proyectar.
   Los datos están en lib/tabla-periodica-2026-12.json, armado a partir de Periodic-Table-JSON (Bowserinator y
   colaboradores, con datos de Wikipedia), licencia CC BY-SA 3.0: la fuente se cita al pie de la tabla y el archivo
   de datos se comparte con la misma licencia (ver lib/tabla-periodica-LICENCIA.txt). Anda sin conexión.
   No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpAcceso === "function" && typeof abrirDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const sinTilde = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const nf = (x, d) => Number(x).toLocaleString("es-AR", {maximumFractionDigits: d});
  const DATOS = "lib/tabla-periodica-2026-12.json";
  const CAT = {
    alc: ["Metales alcalinos", "#e8775a"], alct: ["Metales alcalinotérreos", "#e8a64a"], tran: ["Metales de transición", "#d9b86c"],
    otros: ["Otros metales", "#8fb6a0"], metaloide: ["Metaloides", "#6fb3b8"], nometal: ["No metales", "#7fb26b"],
    noble: ["Gases nobles", "#8f8fd8"], lant: ["Lantánidos", "#d98bb3"], act: ["Actínidos", "#c08bd9"]
  };
  const FASE = {s: ["Sólido", "#6f8796"], l: ["Líquido", "#2f86d1"], g: ["Gas", "#e0a10f"]};
  const T = {els: null, sel: null, color: "cat", foco: "", busca: "", cargando: null};

  function cargar(){
    if (T.els) return Promise.resolve(T.els);
    if (T.cargando) return T.cargando;
    T.cargando = fetch(DATOS).then(r => { if (!r.ok) throw new Error("datos"); return r.json(); }).then(d => { T.els = d.elementos; return T.els; }).catch(e => { T.cargando = null; throw e; });
    return T.cargando;
  }
  const colorDe = e => T.color === "fase" ? (FASE[e.f] || FASE.s)[1] : (CAT[e.cat] || CAT.tran)[1];

  function dialogo(){
    let d = $id("lp-tp");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib lp-tp-dlg"; d.id = "lp-tp"; d.setAttribute("aria-labelledby", "lp-tp-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-tp-t">Tabla periódica</h2><button type="button" class="linkbtn" data-lptp="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <div class="lp-tp-bar">
          <div class="f lp-tp-busca"><label for="lp-tp-q">Buscar</label><input id="lp-tp-q" type="search" autocomplete="off" placeholder="Nombre, símbolo o número"></div>
          <div class="seg" role="group" aria-label="Colores"><button type="button" data-lptp="color" data-lptpk="cat" aria-pressed="true">Por familia</button><button type="button" data-lptp="color" data-lptpk="fase" aria-pressed="false">Por estado</button></div>
          <button type="button" class="btn btn-sm" data-lptp="pantalla">Pantalla completa</button>
        </div>
        <div id="lp-tp-pantalla" class="lp-tp-panel">
          <div id="lp-tp-ficha" class="lp-tp-ficha" aria-live="polite"></div>
          <div class="lp-tp-scroll"><div id="lp-tp-grilla" class="lp-tp-grilla" role="group" aria-label="Tabla periódica de los elementos"></div></div>
          <div id="lp-tp-ref" class="lp-tp-ref"></div>
        </div>
        <p class="lp-tp-fuente">Datos: <a href="https://github.com/Bowserinator/Periodic-Table-JSON" target="_blank" rel="noopener">Periodic-Table-JSON</a>, de Bowserinator y colaboradores, con datos de Wikipedia. Licencia <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es" target="_blank" rel="noopener">CC BY-SA 3.0</a>. Lapacho tradujo los nombres y las categorías; el archivo de datos se comparte con la misma licencia.</p>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", e => { if (e.target.id === "lp-tp-q"){ T.busca = e.target.value; buscar(); } });
    d.addEventListener("keydown", e => {
      if (e.target.id === "lp-tp-q" && e.key === "Enter"){ e.preventDefault(); const m = coincidencias(); if (m.length) elegir(m[0].n); return; }
      const c = e.target.closest && e.target.closest(".lp-tp-el"); if (!c || !T.els) return;
      const mov = {ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1]}[e.key]; if (!mov) return;
      e.preventDefault();
      const a = T.els.find(x => x.n === +c.dataset.lptpn); if (!a) return;
      let best = null, bd = 1e9;
      T.els.forEach(x => { const dx = x.x - a.x, dy = x.y - a.y; if ((mov[0] && Math.sign(dx) === mov[0] && Math.abs(dy) <= (mov[0] ? 0 : 9)) || (mov[1] && Math.sign(dy) === mov[1])){ const dd = Math.abs(dx) * (mov[0] ? 1 : 3) + Math.abs(dy) * (mov[1] ? 1 : 3); if (dd < bd){ bd = dd; best = x; } } });
      if (best){ const b = document.querySelector(`.lp-tp-el[data-lptpn="${best.n}"]`); if (b) b.focus(); }
    });
    return d;
  }
  function grilla(){
    const G = $id("lp-tp-grilla"); if (!G || !T.els) return;
    let h = T.els.map(e => `<button type="button" class="lp-tp-el${T.sel === e.n ? " sel" : ""}" style="grid-column:${e.x};grid-row:${e.y};--c:${colorDe(e)}" data-lptp="el" data-lptpn="${e.n}" data-cat="${e.cat}" data-f="${e.f}" aria-label="${e.n} ${esc(e.s)} ${esc(e.nom)}"><small>${e.n}</small> <b>${esc(e.s)}</b> <span>${esc(e.nom)}</span></button>`).join("");
    h += `<div class="lp-tp-hueco" style="grid-column:3;grid-row:6;--c:${T.color === "cat" ? CAT.lant[1] : "transparent"}">57–71</div><div class="lp-tp-hueco" style="grid-column:3;grid-row:7;--c:${T.color === "cat" ? CAT.act[1] : "transparent"}">89–103</div>`;
    for (let g = 1; g <= 18; g++) h += `<div class="lp-tp-gr" style="grid-column:${g};grid-row:1/2" aria-hidden="true"></div>`;
    G.innerHTML = h;
    referencias(); buscar();
  }
  function referencias(){
    const R = $id("lp-tp-ref"); if (!R) return;
    const src = T.color === "fase" ? FASE : CAT;
    R.innerHTML = Object.entries(src).map(([k, [t, c]]) => `<button type="button" class="lp-tp-chip${T.foco === k ? " on" : ""}" data-lptp="foco" data-lptpk="${k}" style="--c:${c}" aria-pressed="${T.foco === k}">${esc(t)}</button>`).join("") + (T.color === "fase" ? `<span class="hint">Estado a temperatura ambiente.</span>` : "");
  }
  function coincidencias(){
    const q = sinTilde(T.busca).trim(); if (!q || !T.els) return [];
    return T.els.filter(e => String(e.n) === q || sinTilde(e.s) === q || sinTilde(e.nom).startsWith(q)).concat(T.els.filter(e => q.length > 2 && sinTilde(e.nom).includes(q) && !sinTilde(e.nom).startsWith(q)));
  }
  function buscar(){
    const q = sinTilde(T.busca).trim();
    const m = new Set(coincidencias().map(e => e.n));
    document.querySelectorAll(".lp-tp-el").forEach(b => {
      const n = +b.dataset.lptpn;
      const apaga = (q && !m.has(n)) || (T.foco && (T.color === "fase" ? b.dataset.f : b.dataset.cat) !== T.foco);
      b.classList.toggle("apagado", !!apaga);
    });
    if (q && m.size === 1) elegir([...m][0], true);
  }
  function grados(k){ return k == null ? "" : `${nf(k - 273.15, 1)} °C`; }
  function elegir(n, sinMover){
    const e = T.els && T.els.find(x => x.n === n); if (!e) return;
    T.sel = n;
    document.querySelectorAll(".lp-tp-el.sel").forEach(b => b.classList.remove("sel"));
    const b = document.querySelector(`.lp-tp-el[data-lptpn="${n}"]`); if (b){ b.classList.add("sel"); if (!sinMover) b.scrollIntoView({block: "nearest", inline: "nearest"}); }
    const cat = (CAT[e.cat] || CAT.tran)[0], fase = (FASE[e.f] || FASE.s)[0];
    const filas = [
      ["Masa atómica", `${nf(e.m, 3)} u`],
      ["Grupo y período", `${e.y >= 9 ? (e.cat === "lant" ? "Lantánido" : "Actínido") : "Grupo " + e.gr}, período ${e.per}`],
      ["Familia", cat + (e.prev ? " (se predice; no se conocen bien sus propiedades)" : "")],
      ["Estado", e.prev && e.n > 103 ? "Se predice " + fase.toLowerCase() : fase],
      ["Configuración electrónica", e.conf ? esc(e.conf).replace(/([spdf])(\d+)/g, "$1<sup>$2</sup>") : ""],
      ["Electrones por capa", (e.capas || []).join(", ")],
      ["Electronegatividad", e.en != null ? nf(e.en, 2) : ""],
      [e.fus != null && e.ebu != null && Math.abs(e.fus - e.ebu) < 0.01 ? "Sublima a" : "Punto de fusión", grados(e.fus)],
      [e.fus != null && e.ebu != null && Math.abs(e.fus - e.ebu) < 0.01 ? "" : "Punto de ebullición", e.fus != null && e.ebu != null && Math.abs(e.fus - e.ebu) < 0.01 ? "" : grados(e.ebu)],
      ["Densidad", e.d != null ? `${nf(e.d, 4)} ${String(e.du || "").replace("cm3", "cm³")}` : ""]
    ].filter(x => x[0] && x[1]);
    $id("lp-tp-ficha").innerHTML = `<div class="lp-tp-fcab" style="--c:${colorDe(e)}"><div class="lp-tp-fsim"><small>${e.n}</small><b>${esc(e.s)}</b></div><div><h3>${esc(e.nom)}</h3><p>${esc(cat)}</p></div></div>
      <dl class="lp-tp-dl">${filas.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  }
  async function abrir(){
    dialogo();
    try { abrirDialogo("lp-tp"); } catch (e) { const d = $id("lp-tp"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    const F = $id("lp-tp-ficha");
    if (!T.els){
      F.innerHTML = `<p class="hint">Cargando la tabla…</p>`;
      try { await cargar(); } catch (e) { F.innerHTML = `<p class="lp-tp-err">No se pudo cargar la tabla. Conectate a internet una vez y volvé a probar.</p>`; return; }
    }
    grilla();
    if (T.sel) elegir(T.sel, true); else F.innerHTML = `<p class="hint">Tocá un elemento para ver su ficha.</p>`;
  }
  window.lpTablaPeriodica = abrir;
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lptp]"); if (!b) return;
    switch (b.dataset.lptp){
      case "cerrar": try { cerrarDialogo("lp-tp"); } catch (err) { b.closest("dialog").close(); } return;
      case "el": { elegir(+b.dataset.lptpn, true); const f = $id("lp-tp-ficha"); if (f && f.getBoundingClientRect().top < 0) f.scrollIntoView({block: "start", behavior: "smooth"}); return; }
      case "color":
        T.color = b.dataset.lptpk; T.foco = "";
        document.querySelectorAll('[data-lptp="color"]').forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        grilla(); if (T.sel) elegir(T.sel, true); return;
      case "foco": T.foco = T.foco === b.dataset.lptpk ? "" : b.dataset.lptpk; referencias(); buscar(); return;
      case "pantalla": window.lpPantalla($id("lp-tp-pantalla")); return;
    }
  });
  document.addEventListener("fullscreenchange", () => { const p = $id("lp-tp-pantalla"); if (p) p.classList.toggle("lleno", document.fullscreenElement === p); });

  if (!$id("lp-tp-css")){
    const s = document.createElement("style"); s.id = "lp-tp-css";
    s.textContent = `dialog.lp-tp-dlg{width:min(1180px,100vw - 16px);max-height:96vh}
.lp-tp-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:flex-end;margin-bottom:8px}.lp-tp-bar .seg{flex-wrap:wrap}.lp-tp-bar .seg button{white-space:normal;flex-shrink:1;min-width:0}.lp-tp-busca{flex:1 1 200px}
.lp-tp-panel{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface-2);padding:8px}
.lp-tp-panel:fullscreen{background:var(--surface);border:0;border-radius:0;padding:12px;overflow:auto;display:flex;flex-direction:column;gap:8px}
.lp-tp-scroll{overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch}
.lp-tp-grilla{display:grid;grid-template-columns:repeat(18,minmax(44px,1fr));grid-template-rows:repeat(7,auto) 10px repeat(2,auto);gap:3px;min-width:830px}
.lp-tp-el{font:inherit;border:1px solid var(--c);background:color-mix(in srgb,var(--c) 32%,var(--surface));color:var(--ink);border-radius:5px;padding:3px 2px;cursor:pointer;display:flex;flex-direction:column;align-items:center;line-height:1.05;min-height:50px;min-width:0}
.lp-tp-el small{font-size:10px;align-self:flex-start;padding-left:2px}.lp-tp-el b{font-size:17px}.lp-tp-el span{font-size:8.5px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lp-tp-el:hover{filter:brightness(1.08)}.lp-tp-el.sel{outline:3px solid var(--ink);outline-offset:1px;z-index:1}.lp-tp-el.apagado{opacity:.22}
.lp-tp-hueco{border:1px dashed var(--line);border-radius:5px;background:color-mix(in srgb,var(--c) 22%,transparent);font-size:10px;display:grid;place-items:center;color:var(--muted)}
.lp-tp-gr{pointer-events:none}
.lp-tp-ref{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}
@media (max-width:760px),(pointer:coarse){button.lp-tp-chip{min-height:44px}}
.lp-tp-chip{font:inherit;font-size:13px;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:99px;padding:4px 10px 4px 8px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.lp-tp-chip:before{content:"";width:12px;height:12px;border-radius:3px;background:var(--c)}.lp-tp-chip.on{border-color:var(--ink);font-weight:600}
.lp-tp-ficha{margin-bottom:8px}.lp-tp-fcab{display:flex;gap:12px;align-items:center}
.lp-tp-fsim{width:72px;height:72px;border-radius:8px;background:color-mix(in srgb,var(--c) 40%,var(--surface));border:2px solid var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none}
.lp-tp-fsim small{font-size:13px}.lp-tp-fsim b{font-size:30px;line-height:1}
.lp-tp-fcab h3{margin:0;font-size:20px}.lp-tp-fcab p{margin:0;color:var(--muted)}
.lp-tp-dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:4px 14px;margin:8px 0 0}.lp-tp-dl div{border-bottom:1px solid var(--line);padding:3px 0}.lp-tp-dl dt{font-size:12px;color:var(--muted)}.lp-tp-dl dd{margin:0;font-size:15px}
.lp-tp-panel:fullscreen .lp-tp-grilla{min-width:0;grid-template-columns:repeat(18,minmax(0,1fr))}.lp-tp-panel:fullscreen .lp-tp-el{min-height:min(8.5vh,70px)}.lp-tp-panel:fullscreen .lp-tp-el b{font-size:min(3.2vh,26px)}.lp-tp-panel:fullscreen .lp-tp-el span{font-size:min(1.3vh,11px)}
.lp-tp-panel:fullscreen .lp-tp-ficha{order:2}.lp-tp-panel:fullscreen .lp-tp-dl dd{font-size:18px}
.lp-tp-fuente{font-size:12px;color:var(--muted);margin:8px 0 0}.lp-tp-fuente a{color:var(--accent)}
.lp-tp-err{color:var(--warn);font-weight:600}`;
    document.head.appendChild(s);
  }

  window.lpAcceso({id: "btn-tabla", nombre: "Tabla periódica", sub: "Los 118 elementos con su ficha, para proyectar", refs: ["btn-sim", "btn-funciones", "btn-calc", "btn-ruido", "btn-dinam"], junto: "btn-ruido", abrir,
    ruta: {id: "tablaperiodica", d: "La tabla periódica interactiva con la ficha de cada elemento.", p: [[/tabla periodica|elementos quimicos|configuracion electronica|electronegatividad|masa atomica|numero atomico/, 6]]}});
})();
