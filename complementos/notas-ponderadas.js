/* Lapacho: notas ponderadas por curso (desde la versión 152 aligerada).
   En Cursos > Notas suma el botón «Pesos de las notas». Ahí el docente elige, para cada curso,
   si las evaluaciones valen distinto (por ejemplo, la prueba escrita 2 y el trabajo práctico 1,
   o 60 y 40 si prefiere pensarlo en porcentajes). Con los pesos activados, el promedio del
   período es ponderado: cada nota cuenta según su peso, y una evaluación sin nota sigue sin
   contar como cero. Peso 0 deja la nota a la vista sin que entre en el promedio.
   Si no se activan los pesos, todo se calcula igual que antes: este archivo no cambia nada.
   Los pesos se guardan dentro del curso (c.ponderar y e.w en cada evaluación), así viajan en la
   copia de seguridad como el resto. Todo lo que usa el promedio del período (nota del período,
   cierre, condición, planilla del SGE, documentos y avisos) toma el ponderado, porque pasa por
   promPeriodo. El promedio anual sigue siendo el promedio de los períodos.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof promPeriodo === "function" && typeof evalsDe === "function" && typeof notaEval === "function" &&
    typeof htmlNotas === "function" && typeof cursoSel === "function" && typeof cguardar === "function" && typeof abrirDialogo === "function";
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const fmt = n => String(Math.round(n * 10) / 10).replace(".", ",");
  const soloLectura = () => { try { return typeof SOLO_LECTURA !== "undefined" && !!SOLO_LECTURA; } catch (e) { return false; } };

  const usa = c => !!(c && c.ponderar);
  function peso(e){
    const w = e && e.w;
    if (w == null || w === "") return 1;
    const n = typeof w === "number" ? w : parseFloat(String(w).replace(",", "."));
    return isFinite(n) && n >= 0 ? Math.min(n, 1000) : 1;
  }
  function leerPeso(t){
    const s = String(t == null ? "" : t).trim().replace(",", ".").replace(/%$/, "").trim();
    if (s === "") return 1;
    const n = parseFloat(s);
    return isFinite(n) && n >= 0 && n <= 1000 ? Math.round(n * 100) / 100 : null;
  }

  /* ---------- el cálculo ---------- */
  const promOriginal = promPeriodo;
  function promPonderado(c, aid, p){
    let s = 0, sw = 0;
    evalsDe(c, p).forEach(e => {
      const n = notaEval(c, aid, e.id); if (n == null) return;
      const w = peso(e); if (!(w > 0)) return;
      s += w * n; sw += w;
    });
    return sw > 0 ? s / sw : null;
  }
  promPeriodo = function(c, aid, p){ return usa(c) ? promPonderado(c, aid, p) : promOriginal(c, aid, p); };
  window.lpPromPonderado = promPonderado;

  /* porcentaje que vale cada evaluación dentro de su período, si todas tienen nota */
  function porcentajes(evs, pesoDe){
    const tot = evs.reduce((a, e) => a + pesoDe(e), 0);
    const m = {};
    evs.forEach(e => { m[e.id] = tot > 0 ? pesoDe(e) / tot * 100 : 0; });
    return m;
  }

  /* ---------- la tabla de notas ---------- */
  const htmlNotasOriginal = htmlNotas;
  htmlNotas = function(c){
    let h = htmlNotasOriginal(c);
    try {
      if (!c || CUR.notasAnual || !h.includes('data-act="grupos-notas"')) return h;
      const on = usa(c);
      const btn = `<button type="button" class="btn btn-sm" data-lppond="abrir">${on ? "Pesos de las notas: activados" : "Pesos de las notas"}</button>`;
      h = h.replace(/(data-act="grupos-notas"[^>]*>[^<]*<\/button>)/, "$1" + btn);
      if (!on) return h;
      const evs = evalsDe(c, CUR.per), pc = porcentajes(evs, peso);
      evs.forEach(e => {
        const tag = `<small class="lp-pond-w">${peso(e) > 0 ? `cuenta ${fmt(pc[e.id])} %` : "no cuenta"}</small>`;
        h = h.replace(`<button type="button" class="seg-x" data-act="eval-del" data-eid="${esc(e.id)}"`, tag + `<button type="button" class="seg-x" data-act="eval-del" data-eid="${esc(e.id)}"`);
      });
      h = h.replace("<th>Promedio</th>", "<th>Promedio ponderado</th>");
    } catch (e) { try { logSilencioso(e); } catch (err) {} }
    return h;
  };

  /* ---------- «Cómo se calcula la nota» ---------- */
  if (typeof explicarNota === "function"){
    const explicarOriginal = explicarNota;
    explicarNota = function(){
      explicarOriginal.apply(this, arguments);
      try {
        const c = cursoSel(), d = $id("nota-explica");
        if (!d || !usa(c) || d.dataset.lppond) return;
        const p = d.querySelector("p"); if (!p) return;
        d.dataset.lppond = "1";
        p.textContent = p.textContent.replace("La nota del período es el promedio de las notas cargadas en ese período. Una evaluación sin nota no cuenta como cero: no entra en el promedio.",
          "En este curso la nota del período es un promedio ponderado: cada nota cuenta según el peso que le diste en «Pesos de las notas». Una evaluación sin nota no cuenta como cero: no entra en el promedio, y las que sí tienen nota se reparten su lugar. Una evaluación con peso 0 no entra en el promedio.");
      } catch (e) { try { logSilencioso(e); } catch (err) {} }
    };
  }

  /* ---------- ventana para elegir los pesos ---------- */
  function dialogo(){
    let d = $id("lp-pond");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-pond"; d.setAttribute("aria-labelledby", "lp-pond-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-pond-t">Pesos de las notas</h2><button type="button" class="linkbtn" data-lppond="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll" id="lp-pond-cuerpo"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("input", e => { if (e.target.matches("[data-lppw]") || e.target.id === "lp-pond-on") pintarPorcentajes(); });
    d.addEventListener("change", e => { if (e.target.id === "lp-pond-on") pintarPorcentajes(); });
    return d;
  }

  function pesosDelFormulario(){
    const m = {};
    document.querySelectorAll("#lp-pond [data-lppw]").forEach(inp => { m[inp.dataset.lppw] = leerPeso(inp.value); });
    return m;
  }

  function pintarPorcentajes(){
    const c = cursoSel(); if (!c) return;
    const on = !!($id("lp-pond-on") || {}).checked, m = pesosDelFormulario();
    const lista = $id("lp-pond-lista"); if (lista) lista.classList.toggle("apagada", !on);
    let malos = 0;
    (c.periodos || []).forEach((_, p) => {
      const evs = evalsDe(c, p); if (!evs.length) return;
      const pc = porcentajes(evs, e => m[e.id] == null ? 0 : m[e.id]);
      evs.forEach(e => {
        const out = document.querySelector(`#lp-pond [data-lppc="${e.id}"]`); if (!out) return;
        if (m[e.id] == null){ malos++; out.textContent = "Escribí un número de 0 a 1000"; out.classList.add("mal"); return; }
        out.classList.remove("mal");
        out.textContent = m[e.id] > 0 ? `cuenta ${fmt(pc[e.id])} % del período` : "no cuenta en el promedio";
      });
    });
    const err = $id("lp-pond-err"); if (err) err.hidden = !malos;
  }

  function pintar(){
    const c = cursoSel(), box = $id("lp-pond-cuerpo"); if (!box) return;
    if (!c){ box.innerHTML = `<p class="hint">Primero elegí un curso.</p>`; return; }
    const grupos = (c.periodos || []).map((_, p) => ({p, evs: evalsDe(c, p)})).filter(g => g.evs.length);
    const nomPer = p => { try { return nombrePeriodo(c, p); } catch (e) { return `Período ${p + 1}`; } };
    box.innerHTML = `<p class="hint">Elegí si en <b>${esc(c.curso || "este curso")}</b> las evaluaciones valen distinto. Podés poner veces (la prueba 2 y el trabajo práctico 1) o porcentajes (60 y 40): Lapacho los usa como proporción dentro de cada período.</p>
      <label class="lp-pond-sw"><input type="checkbox" id="lp-pond-on"${usa(c) ? " checked" : ""}> Usar pesos en este curso</label>
      <p class="hint">Si no lo marcás, cada nota vale lo mismo y el promedio se calcula como siempre.</p>
      ${grupos.length ? `<div id="lp-pond-lista">${grupos.map(g => `<h3 class="lp-pond-h">${esc(nomPer(g.p))}</h3>
        <ul class="lp-pond-l">${g.evs.map(e => `<li><label for="lp-pw-${esc(e.id)}"><span>${esc(e.t)}</span>${e.f ? `<small>${esc(typeof fechaCortaIso === "function" ? fechaCortaIso(e.f) : e.f)}</small>` : ""}</label>
          <input id="lp-pw-${esc(e.id)}" data-lppw="${esc(e.id)}" inputmode="decimal" value="${esc(String(peso(e)).replace(".", ","))}" aria-describedby="lp-pc-${esc(e.id)}">
          <output id="lp-pc-${esc(e.id)}" data-lppc="${esc(e.id)}" aria-live="polite"></output></li>`).join("")}</ul>`).join("")}</div>
        <p class="hint">Los porcentajes valen para quien tiene todas las notas. Si a alguien le falta una, esa evaluación no cuenta como cero: las otras se reparten su lugar. Con peso 0 la nota queda a la vista pero no entra en el promedio.</p>`
        : `<p class="hint">Este curso todavía no tiene evaluaciones. Agregalas en Notas y después volvé acá para darles un peso. Las evaluaciones nuevas empiezan con peso 1.</p>`}
      <p class="hint lp-pond-err" id="lp-pond-err" role="alert" hidden>Hay un peso que no es un número de 0 a 1000. Corregilo para guardar.</p>
      <div class="cur-bar">${soloLectura() ? `<span class="hint">Lapacho está en modo de solo lectura: no se pueden guardar cambios.</span>` : `<button type="button" class="btn btn-sm btn-primary" data-lppond="guardar">Guardar</button>${grupos.length ? `<button type="button" class="btn btn-sm" data-lppond="iguales">Todas valen lo mismo</button>` : ""}`}<button type="button" class="btn btn-sm" data-lppond="cerrar">Cancelar</button></div>`;
    pintarPorcentajes();
  }

  function guardar(){
    const c = cursoSel(); if (!c || soloLectura()) return;
    const m = pesosDelFormulario();
    if (Object.values(m).some(v => v == null)){ pintarPorcentajes(); const x = document.querySelector("#lp-pond [data-lppc].mal"); if (x) { const i = $id("lp-pw-" + x.dataset.lppc); if (i) i.focus(); } return; }
    const on = !!($id("lp-pond-on") || {}).checked;
    (c.evals || []).forEach(e => {
      if (!(e.id in m)) return;
      if (m[e.id] === 1) delete e.w; else e.w = m[e.id];
    });
    if (on) c.ponderar = true; else delete c.ponderar;
    const ok = cguardar();
    try { cerrarDialogo("lp-pond"); } catch (e) { const d = $id("lp-pond"); if (d) d.close(); }
    if (ok === false) return;
    try { const d = $id("nota-explica"); if (d) d.remove(); } catch (e) {}
    try { reCur(); } catch (e) {}
    try { toast(on ? "Listo: las notas de este curso se promedian con los pesos." : "Listo: en este curso todas las notas valen lo mismo."); } catch (e) {}
  }

  function abrir(){
    dialogo(); pintar();
    try { abrirDialogo("lp-pond"); } catch (e) { const d = $id("lp-pond"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpPesosNotas = abrir;

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lppond]"); if (!b) return;
    const k = b.dataset.lppond;
    if (k === "abrir"){ e.preventDefault(); abrir(); }
    else if (k === "cerrar"){ try { cerrarDialogo("lp-pond"); } catch (err) { const d = $id("lp-pond"); if (d) d.close(); } }
    else if (k === "guardar") guardar();
    else if (k === "iguales"){ document.querySelectorAll("#lp-pond [data-lppw]").forEach(i => { i.value = "1"; }); pintarPorcentajes(); }
  });

  if (!$id("lp-pond-css")){
    const s = document.createElement("style"); s.id = "lp-pond-css";
    s.textContent = `.lp-pond-w{display:block;font-weight:600;color:var(--accent)}
.lp-pond-sw{display:flex;align-items:center;gap:10px;font-weight:600;margin:10px 0 2px;min-height:44px}
.lp-pond-sw input{width:22px;height:22px;flex:0 0 auto}
.lp-pond-h{font-size:1em;margin:14px 0 4px}
.lp-pond-l{list-style:none;padding:0;margin:0}
.lp-pond-l li{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line,#ccc)}
.lp-pond-l label{flex:1 1 9em;display:flex;flex-direction:column;min-width:0;overflow-wrap:break-word}
.lp-pond-l label small{color:var(--muted)}
.lp-pond-l input{flex:0 0 5.5em;width:5.5em;min-height:44px;text-align:center;font-size:1.05em}
.lp-pond-l output{flex:1 0 100%;color:var(--muted);font-size:.95em}
.lp-pond-l output.mal,.lp-pond-err{color:var(--danger,#b4452f)}
#lp-pond-lista.apagada{opacity:.55}`;
    document.head.appendChild(s);
  }
})();
