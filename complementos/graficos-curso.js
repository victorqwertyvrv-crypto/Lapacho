/* Lapacho: gráficos de notas y asistencia del curso (desde la versión 152 aligerada).
   En Cursos › Asistencia y en Cursos › Notas suma «Ver gráficos del curso». Arma, con lo que ya está cargado:
   - Asistencia por clase: qué porcentaje del curso estuvo presente cada día (llegar tarde o retirarse antes cuenta como presente).
   - Notas por evaluación: el promedio del curso en cada evaluación y qué porcentaje aprobó.
   - Promedios del período: cuántos estudiantes hay en cada franja de nota, con la línea de aprobación.
   Se elige el período o todo el año. Cada gráfico tiene debajo los datos en una tabla, para leerlos sin mirar
   el dibujo. Usa uPlot (lib/uplot-…, licencia MIT), que se carga solo al abrir los gráficos y anda sin conexión.
   Los gráficos se arman en el celular con los datos del curso: no se guardan ni se envían, y no muestran nombres.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof cursoSel === "function" && typeof alumnosActivos === "function" &&
    typeof evalsDe === "function" && typeof notaEval === "function" && typeof promPeriodo === "function" && typeof abrirDialogo === "function";
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const fmt = (n, d) => n == null || !isFinite(n) ? "–" : String(Math.round(n * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).replace(".", ",");
  const aprob = c => { try { return typeof aprobC === "function" ? aprobC(c) : 6; } catch (e) { return 6; } };
  const maxN = c => { try { return typeof maxC === "function" ? maxC(c) : 10; } catch (e) { return 10; } };
  const perNombre = (c, p) => { try { return typeof perCorto === "function" ? perCorto(c, p) : `Período ${p + 1}`; } catch (e) { return `Período ${p + 1}`; } };
  const perDe = (c, f) => { try { return typeof periodoDe === "function" ? periodoDe(c, f) : 0; } catch (e) { return 0; } };
  const fechaCorta = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); return m ? `${+m[3]}/${+m[2]}` : iso || ""; };
  const G = {per: "todo", graficos: []};

  /* ---------- los datos ---------- */
  function datosAsis(c){
    const als = alumnosActivos(c).map(a => a.id), fs = Object.keys(c.asis || {}).filter(f => G.per === "todo" || perDe(c, f) === G.per).sort();
    const filas = [];
    fs.forEach(f => {
      const m = c.asis[f] || {}; let pres = 0, marc = 0, aus = 0;
      als.forEach(id => { const v = m[id]; if (!v) return; marc++; if (v === "P" || v === "T" || v === "R") pres++; else if (v === "A") aus++; });
      if (marc) filas.push({f, pres, aus, marc, pct: pres / marc * 100});
    });
    return filas;
  }
  function evalsPer(c){
    const n = (c.periodos || []).length || 1;
    const ps = G.per === "todo" ? [...Array(n).keys()] : [G.per];
    const L = []; ps.forEach(p => evalsDe(c, p).forEach(e => L.push(e)));
    return L;
  }
  function datosNotas(c){
    const als = alumnosActivos(c), ap = aprob(c);
    return evalsPer(c).map(e => {
      const ns = als.map(a => notaEval(c, a.id, e.id)).filter(x => x != null);
      const prom = ns.length ? ns.reduce((s, x) => s + x, 0) / ns.length : null;
      return {t: e.t || "Evaluación", f: e.f || "", n: ns.length, prom, pctAp: ns.length ? ns.filter(x => x >= ap).length / ns.length * 100 : null};
    }).filter(x => x.n);
  }
  function datosPromedios(c){
    const als = alumnosActivos(c), n = (c.periodos || []).length || 1;
    const ps = G.per === "todo" ? [...Array(n).keys()] : [G.per];
    const proms = als.map(a => {
      const v = ps.map(p => promPeriodo(c, a.id, p)).filter(x => x != null);
      return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null;
    }).filter(x => x != null);
    const mx = maxN(c), franjas = [];
    const paso = mx > 20 ? Math.ceil(mx / 10) : 1, lo = paso === 1 ? 1 : 0; /* escalas largas (de 100), en diez franjas */
    for (let k = 0; k < Math.ceil(mx / paso); k++) franjas.push({desde: lo + k * paso, hasta: lo + (k + 1) * paso, n: 0});
    proms.forEach(x => { const i = Math.min(franjas.length - 1, Math.max(0, Math.floor((x - lo) / paso))); franjas[i].n++; });
    return {proms, franjas};
  }

  /* ---------- la ventana ---------- */
  function dialogo(){
    let d = $id("lp-gc");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-gc"; d.setAttribute("aria-labelledby", "lp-gc-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-gc-t">Gráficos del curso</h2><button type="button" class="linkbtn" data-lpgc="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll" id="lp-gc-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("close", () => { borrar(); const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  function borrar(){ G.graficos.forEach(u => { try { u.destroy(); } catch (e) {} }); G.graficos = []; }
  function colores(){
    const cs = getComputedStyle(document.querySelector(".app") || document.body);
    const v = (k, d) => (cs.getPropertyValue(k) || "").trim() || d;
    return {ink: v("--ink", "#1c2520"), muted: v("--muted", "#5b6660"), line: v("--line", "#d5dbd7"), acc: v("--accent", "#1f6b52"), rosa: "#d8579b", ambar: "#e0a10f", warn: v("--warn", "#9c3b22")};
  }
  function pintar(){
    const P = $id("lp-gc-panel"); if (!P) return;
    borrar();
    const c = cursoSel();
    if (!c || !alumnosActivos(c).length){ P.innerHTML = `<p>Este curso todavía no tiene estudiantes cargados.</p>`; return; }
    const nP = (c.periodos || []).length;
    const chips = `<div class="seg" role="group" aria-label="Período">${[...Array(nP).keys()].map(p => `<button type="button" data-lpgc="per" data-p="${p}" aria-pressed="${G.per === p}">${esc(perNombre(c, p))}</button>`).join("")}<button type="button" data-lpgc="per" data-p="todo" aria-pressed="${G.per === "todo"}">Todo el año</button></div>`;
    const A = datosAsis(c), N = datosNotas(c), R = datosPromedios(c), ap = aprob(c);
    const promAsis = A.length ? A.reduce((s, x) => s + x.pct, 0) / A.length : null;
    const debajo = R.proms.filter(x => x < ap).length;
    P.innerHTML = `${chips}
      <p class="hint">${esc(typeof nombreCurso === "function" ? nombreCurso(c) : (c.curso || ""))}. Los gráficos se arman en tu celular con lo que cargaste y no muestran nombres.</p>
      <section class="lp-gc-sec"><h3>Asistencia por clase</h3>
        ${A.length ? `<p class="lp-gc-res">Asistencia promedio: <b>${fmt(promAsis)} %</b> en ${A.length} ${A.length === 1 ? "clase" : "clases"}.</p><div class="lp-gc-g" id="lp-gc-asis"></div>
        <details><summary>Ver los datos</summary><table class="lp-gc-tab"><thead><tr><th>Día</th><th>Presentes</th><th>Ausentes</th><th>%</th></tr></thead><tbody>${A.map(x => `<tr><td>${fechaCorta(x.f)}</td><td>${x.pres} de ${x.marc}</td><td>${x.aus}</td><td>${fmt(x.pct)} %</td></tr>`).join("")}</tbody></table></details>` : `<p class="hint">Todavía no hay asistencia tomada en este período.</p>`}
      </section>
      <section class="lp-gc-sec"><h3>Notas por evaluación</h3>
        ${N.length ? `<p class="lp-gc-res">Barras: promedio del curso. Línea: porcentaje que aprobó (${fmt(ap, 1)} o más).</p><div class="lp-gc-g" id="lp-gc-notas"></div>
        <details><summary>Ver los datos</summary><table class="lp-gc-tab"><thead><tr><th>Evaluación</th><th>Promedio</th><th>Aprobó</th><th>Con nota</th></tr></thead><tbody>${N.map(x => `<tr><td>${esc(x.t)}${x.f ? ` <small>${fechaCorta(x.f)}</small>` : ""}</td><td>${fmt(x.prom, 1)}</td><td>${fmt(x.pctAp)} %</td><td>${x.n}</td></tr>`).join("")}</tbody></table></details>` : `<p class="hint">Todavía no hay notas cargadas en este período.</p>`}
      </section>
      <section class="lp-gc-sec"><h3>Promedios ${G.per === "todo" ? "del año" : "del período"}</h3>
        ${R.proms.length ? `<p class="lp-gc-res">${debajo ? `<b>${debajo}</b> de ${R.proms.length} estudiantes ${debajo === 1 ? "tiene" : "tienen"} promedio por debajo de ${fmt(ap, 1)}.` : `Los ${R.proms.length} estudiantes con nota tienen ${fmt(ap, 1)} o más.`}</p><div class="lp-gc-g" id="lp-gc-prom"></div>
        <details><summary>Ver los datos</summary><table class="lp-gc-tab"><thead><tr><th>Promedio</th><th>Estudiantes</th></tr></thead><tbody>${R.franjas.map(x => `<tr><td>${x.desde} a ${x.hasta === maxN(c) + 1 ? x.desde : x.hasta >= maxN(c) ? maxN(c) : "menos de " + x.hasta}</td><td>${x.n}</td></tr>`).join("")}</tbody></table></details>` : `<p class="hint">Todavía no hay promedios en este período.</p>`}
      </section>`;
    window.lpLib("uplot").then(() => dibujar(c, A, N, R)).catch(() => {
      P.querySelectorAll(".lp-gc-g").forEach(g => { g.innerHTML = `<p class="hint">No se pudo cargar el dibujo del gráfico. Los datos están en «Ver los datos».</p>`; });
    });
  }
  function ancho(el){ return Math.max(240, Math.min(760, el.clientWidth || 300)); }
  function eje(col, extra){ return Object.assign({stroke: col.muted, grid: {stroke: col.line, width: 1}, ticks: {stroke: col.line, width: 1}, font: "12px system-ui, sans-serif"}, extra || {}); }
  function dibujar(c, A, N, R){
    const d = $id("lp-gc"); if (!d || !d.open) return;
    const col = colores(), U = window.uPlot, bars = U.paths && U.paths.bars ? U.paths.bars({size: [0.6, 60]}) : null;
    const base = (el, h) => ({width: ancho(el), height: h, legend: {show: false}, cursor: {drag: {x: false, y: false}, points: {size: 8}}, padding: [10, 10, 0, 0]});
    const g1 = $id("lp-gc-asis");
    if (g1 && A.length){
      const xs = A.map(x => { const [y, m, dd] = x.f.split("-").map(Number); return new Date(y, m - 1, dd, 12).getTime() / 1000; });
      G.graficos.push(new U(Object.assign(base(g1, 200), {
        /* el eje marca días en que hubo clase (salteando algunos si no entran), no fechas cualquiera */
        scales: {x: {time: true, range: () => [xs[0] - 129600, xs[xs.length - 1] + 129600]}, y: {range: [0, 100]}},
        axes: [eje(col, {splits: u => { const k = Math.max(1, Math.ceil(xs.length / Math.max(2, Math.floor(u.width / 58)))); return xs.filter((x, i) => i % k === 0); },
          values: (u, v) => v.map(s => { const f = new Date(s * 1000); return `${f.getDate()}/${f.getMonth() + 1}`; })}), eje(col, {values: (u, v) => v.map(x => x + " %"), size: 50})],
        series: [{}, {label: "Presentes", stroke: col.acc, width: 2.5, fill: col.acc + "22", points: {show: A.length < 40, size: 6, fill: col.acc}}]
      }), [xs, A.map(x => Math.round(x.pct))], g1));
    }
    const g2 = $id("lp-gc-notas");
    if (g2 && N.length){
      const xs = N.map((_, i) => i + 1), mx = maxN(c);
      /* nombres cortos para que no se pisen debajo de las barras */
      const lim = Math.max(5, Math.floor((ancho(g2) - 100) / N.length / 8));
      const rot = t => t.length > lim ? t.slice(0, lim - 1).trim() + "…" : t;
      G.graficos.push(new U(Object.assign(base(g2, 220), {
        scales: {x: {time: false, range: [0.4, N.length + 0.6]}, y: {range: [0, mx]}, pct: {range: [0, 100]}},
        axes: [eje(col, {values: (u, v) => v.map(i => Number.isInteger(i) && N[i - 1] ? rot(N[i - 1].t) : ""), splits: () => xs, grid: {show: false}}),
          eje(col, {size: 34}), eje(col, {scale: "pct", side: 1, grid: {show: false}, values: (u, v) => v.map(x => x + " %"), size: 50})],
        series: [{}, {label: "Promedio", stroke: col.acc, fill: col.acc + "99", width: 1, paths: bars || undefined, points: {show: !bars}},
          {label: "Aprobó", scale: "pct", stroke: col.rosa, width: 2.5, points: {show: true, size: 7, fill: col.rosa}}]
      }), [xs, N.map(x => x.prom == null ? null : Math.round(x.prom * 10) / 10), N.map(x => x.pctAp == null ? null : Math.round(x.pctAp))], g2));
    }
    const g3 = $id("lp-gc-prom");
    if (g3 && R.proms.length){
      const ap = aprob(c), xs = R.franjas.map(x => (x.desde + x.hasta) / 2), lo = R.franjas[0].desde, tope = R.franjas[R.franjas.length - 1].hasta;
      const linea = {hooks: {draw: [u => { const ctx = u.ctx, x = u.valToPos(ap, "x", true); ctx.save(); ctx.strokeStyle = col.warn; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, u.bbox.top); ctx.lineTo(x, u.bbox.top + u.bbox.height); ctx.stroke(); ctx.restore(); }]}};
      G.graficos.push(new U(Object.assign(base(g3, 200), {
        scales: {x: {time: false, range: [lo, tope]}, y: {range: (u, a, b) => [0, Math.max(3, b + 1)]}},
        axes: [eje(col, {splits: () => R.franjas.map(x => x.desde).concat(tope), values: (u, v) => v.map(x => x > maxN(c) ? "" : String(x)), grid: {show: false}}), eje(col, {size: 34, values: (u, v) => v.map(x => Number.isInteger(x) ? String(x) : "")})],
        series: [{}, {label: "Estudiantes", stroke: col.ambar, fill: col.ambar + "aa", width: 1, paths: bars || undefined, points: {show: !bars}}],
        plugins: [linea]
      }), [xs, R.franjas.map(x => x.n)], g3));
    }
  }
  let tm = 0;
  window.addEventListener("resize", () => { clearTimeout(tm); tm = setTimeout(() => { const d = $id("lp-gc"); if (d && d.open) G.graficos.forEach(u => { const el = u.root.parentElement; if (el) u.setSize({width: ancho(el), height: u.height}); }); }, 150); });
  function abrir(){
    const c = cursoSel();
    try { if (G.per !== "todo"){ const nP = (c && c.periodos || []).length; if (G.per >= nP) G.per = "todo"; } } catch (e) {}
    try { if (c && typeof CUR === "object" && CUR.per != null && !CUR.notasAnual && G.per === "todo" && !G.elegido) G.per = CUR.per; } catch (e) {}
    dialogo();
    try { abrirDialogo("lp-gc"); } catch (e) { const d = $id("lp-gc"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    pintar();
  }
  window.lpGraficosCurso = abrir;
  function clic(e){
    const b = e.target.closest("[data-lpgc]"); if (!b) return;
    if (b.dataset.lpgc === "cerrar"){ try { cerrarDialogo("lp-gc"); } catch (err) { $id("lp-gc").close(); } return; }
    if (b.dataset.lpgc === "per"){ G.per = b.dataset.p === "todo" ? "todo" : +b.dataset.p; G.elegido = true; pintar(); const x = document.querySelector(`#lp-gc [data-lpgc="per"][data-p="${b.dataset.p}"]`); if (x) x.focus(); }
  }
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest('[data-lpgc="abrir"]'); if (b) abrir(); });

  /* ---------- el botón en Asistencia y en Notas ---------- */
  const boton = `<div class="cur-bar lp-gc-bar"><button type="button" class="btn btn-sm" data-lpgc="abrir">Ver gráficos del curso</button></div>`;
  const conBoton = h => typeof h === "string" && !/cur-vacio/.test(h) && h.indexOf('data-lpgc="abrir"') < 0 ? h + boton : h;
  try { if (typeof htmlNotas === "function"){ const o = htmlNotas; htmlNotas = function(c){ return conBoton(o.apply(this, arguments)); }; } } catch (e) {}
  try { if (typeof htmlAsis === "function"){ const o = htmlAsis; htmlAsis = function(c){ return conBoton(o.apply(this, arguments)); }; } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "graficos-curso")) CT_RUTAS.push({id: "graficos-curso", t: "Gráficos del curso", d: "Asistencia por clase, promedio de cada evaluación y cuántos están por debajo de la nota de aprobación.", a: () => abrir(), p: [[/grafic\w* (del curso|de (las )?notas|de (la )?asistencia)|como viene el curso|estadisticas? del curso|promedio del curso/, 6]]}); } catch (e) {}

  if (!$id("lp-gc-css")){
    const s = document.createElement("style"); s.id = "lp-gc-css";
    s.textContent = `.lp-gc-sec{margin:12px 0 8px}
#lp-gc .seg{flex-wrap:wrap;overflow:visible}.lp-gc-sec h3{font-size:1.05rem;margin:0 0 4px}
.lp-gc-res{margin:4px 0 8px}
.lp-gc-g{width:100%;overflow:hidden;min-height:40px}
.lp-gc-g .uplot{font-family:inherit}.lp-gc-g .u-title{display:none}
.lp-gc-tab{width:100%;border-collapse:collapse;font-size:.92rem;margin:6px 0}.lp-gc-tab th,.lp-gc-tab td{border-bottom:1px solid var(--line);padding:4px 6px;text-align:left}
.lp-gc-tab small{color:var(--muted)}
#lp-gc details summary{cursor:pointer;color:var(--accent);font-weight:600;padding:4px 0}
.lp-gc-bar{margin-top:10px}`;
    document.head.appendChild(s);
  }
})();
