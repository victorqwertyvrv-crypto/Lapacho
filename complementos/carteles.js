/* Lapacho: carteles para el aula en hoja A4 (desde la versión 152 aligerada).
   Suma «Carteles para el aula» en Herramientas, junto a «Actos y efemérides», y un botón «Cartel A4» en cada
   efeméride del calendario de actos. Es la idea de las plantillas de Canva para docentes, hecha sin cuenta
   y sin conexión: cuatro modelos (efeméride, aviso, palabras del tema para la pared y cartel libre), letra
   grande que se ajusta sola a la hoja, vertical o apaisado, en color o en blanco y negro para gastar menos tinta.
   El PDF se arma en el teléfono con la misma librería que usa el resto de la app (cargarJsPDF).
   No guarda nada ni pone datos de nadie: el pie lo escribe el docente si lo quiere.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && typeof cargarJsPDF === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const EF = () => { try { return Array.isArray(EFEMERIDES) ? EFEMERIDES : []; } catch (e) { return []; } };
  const fechaLarga = md => { const m = /^(\d{2})-(\d{2})$/.exec(md || ""); return m ? `${+m[2]} de ${MESES[+m[1] - 1]}` : ""; };
  const hacerSlug = t => { try { if (typeof slug === "function") return slug(t); } catch (e) {} return String(t || "cartel").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "cartel"; };

  const MODELOS = [
    ["efe", "Efeméride", "La fecha, el nombre y una frase, para la cartelera o el acto."],
    ["aviso", "Aviso", "Un título grande y un texto corto: reunión, cambio de aula, materiales."],
    ["palabras", "Palabras del tema", "Una hoja por palabra, para la pared del aula. Con dos puntos sumás la definición."],
    ["libre", "Cartel libre", "Bienvenida, normas de convivencia, el nombre del aula o lo que necesites."]
  ];
  const C = {m: "efe", efe: 0, tit: "", txt: "", pie: "", pal: "", hoja: "v", tinta: "color"};

  /* la efeméride más cercana desde hoy, para abrir con algo útil */
  function proxima(){
    const L = EF(); if (!L.length) return 0;
    const d = new Date(), hoy = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const i = L.findIndex(x => x[0] >= hoy);
    return i < 0 ? 0 : i;
  }
  function datos(){
    if (C.m === "efe"){
      const e = EF()[C.efe] || [];
      return [{arriba: fechaLarga(e[0]), tit: C.tit || e[1] || "", txt: C.txt, pie: C.pie}];
    }
    if (C.m === "palabras"){
      return C.pal.split("\n").map(l => l.trim()).filter(Boolean).slice(0, 60).map(l => {
        const k = l.indexOf(":");
        return k > 0 ? {arriba: "", tit: l.slice(0, k).trim(), txt: l.slice(k + 1).trim(), pie: C.pie} : {arriba: "", tit: l, txt: "", pie: C.pie};
      });
    }
    return [{arriba: "", tit: C.tit, txt: C.txt, pie: C.pie}];
  }

  /* ---------- ventana ---------- */
  function dialogo(){
    let d = $id("lp-car");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-car"; d.setAttribute("aria-labelledby", "lp-car-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-car-t">Carteles para el aula</h2><button type="button" class="linkbtn" data-car="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll" id="lp-car-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("input", cambio);
    d.addEventListener("change", cambio);
    d.addEventListener("close", () => { const app = $id("app"), t = $id("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }
  const opt = (a, b, v) => `<option value="${esc(a)}"${String(a) === String(v) ? " selected" : ""}>${esc(b)}</option>`;
  function pintar(){
    const P = $id("lp-car-panel"); if (!P) return;
    let campos = "";
    if (C.m === "efe"){
      const L = EF();
      campos += `<div class="f"><label for="lp-car-efe">Efeméride</label><select id="lp-car-efe" data-carv="efe">${L.map((e, i) => opt(i, `${fechaLarga(e[0])} · ${e[1]}`, C.efe)).join("")}</select></div>`;
      campos += `<div class="f"><label for="lp-car-tit">Título (si querés otro)</label><input id="lp-car-tit" data-carv="tit" value="${esc(C.tit)}" placeholder="${esc((L[C.efe] || [])[1] || "")}" autocomplete="off"></div>`;
      campos += `<div class="f"><label for="lp-car-txt">Frase o texto corto (opcional)</label><textarea id="lp-car-txt" data-carv="txt" rows="3">${esc(C.txt)}</textarea></div>`;
    } else if (C.m === "palabras"){
      campos += `<div class="f"><label for="lp-car-pal">Una palabra o frase por línea</label><textarea id="lp-car-pal" data-carv="pal" rows="6" placeholder="Relieve&#10;Llanura: terreno plano y extenso&#10;Yunga">${esc(C.pal)}</textarea><small class="hint">Sale una hoja por línea. Si escribís dos puntos, lo que sigue va abajo, más chico.</small></div>`;
    } else {
      campos += `<div class="f"><label for="lp-car-tit">Título</label><input id="lp-car-tit" data-carv="tit" value="${esc(C.tit)}" autocomplete="off"></div>`;
      campos += `<div class="f"><label for="lp-car-txt">Texto (opcional)</label><textarea id="lp-car-txt" data-carv="txt" rows="4">${esc(C.txt)}</textarea></div>`;
    }
    const D = datos(), d0 = D[0] || {arriba: "", tit: "", txt: ""};
    P.innerHTML = `<p class="hint">Elegí un modelo, escribí el texto y descargá el PDF para imprimir. La letra se ajusta sola para que se lea desde el fondo del aula.</p>
      <div class="lp-car-mod" role="group" aria-label="Modelo">${MODELOS.map(([k, t, d]) => `<button type="button" class="lp-car-b" data-car="modelo" data-cark="${k}" aria-pressed="${k === C.m}"><b>${esc(t)}</b><small>${esc(d)}</small></button>`).join("")}</div>
      ${campos}
      <div class="f"><label for="lp-car-pie">Pie (opcional)</label><input id="lp-car-pie" data-carv="pie" value="${esc(C.pie)}" placeholder="Por ejemplo: 2.º A · Ciencias Sociales" autocomplete="off"></div>
      <div class="lp-car-fila">
        <div class="f"><label for="lp-car-hoja">Hoja</label><select id="lp-car-hoja" data-carv="hoja">${opt("v", "Vertical", C.hoja)}${opt("h", "Apaisada", C.hoja)}</select></div>
        <div class="f"><label for="lp-car-tinta">Impresión</label><select id="lp-car-tinta" data-carv="tinta">${opt("color", "En color", C.tinta)}${opt("bn", "Blanco y negro", C.tinta)}</select></div>
      </div>
      <p class="pi-lbl">Vista previa${D.length > 1 ? ` (1 de ${D.length} hojas)` : ""}</p>
      <div class="lp-car-prev${C.hoja === "h" ? " h" : ""}${C.tinta === "bn" ? " bn" : ""}" aria-hidden="true"><div class="lp-car-hj">${d0.arriba ? `<p class="a">${esc(d0.arriba)}</p>` : ""}<p class="t">${esc(d0.tit || "Título")}</p>${d0.txt ? `<p class="x">${esc(d0.txt)}</p>` : ""}${C.pie ? `<p class="p">${esc(C.pie)}</p>` : ""}</div></div>
      <div class="cur-bar"><button type="button" class="btn btn-primary" data-car="pdf">Descargar PDF${D.length > 1 ? ` (${D.length} hojas)` : ""}</button></div>`;
  }
  function clic(e){
    const b = e.target.closest("[data-car]"); if (!b) return;
    switch (b.dataset.car){
      case "cerrar": try { cerrarDialogo("lp-car"); } catch (err) { b.closest("dialog").close(); } return;
      case "modelo": C.m = b.dataset.cark; pintar(); { const x = document.querySelector(`#lp-car [data-cark="${C.m}"]`); if (x) x.focus(); } return;
      case "pdf": pdf(); return;
    }
  }
  function cambio(e){
    const k = e.target && e.target.dataset ? e.target.dataset.carv : ""; if (!k) return;
    C[k] = k === "efe" ? +e.target.value : e.target.value;
    if (k === "efe") C.tit = "";
    /* un campo de texto avisa «change» al salir de él: si se repinta ahí, el botón que se tocaba desaparece */
    if (e.type === "change" && e.target.tagName !== "SELECT") return;
    if (e.type === "change" || k === "pal"){ const id = e.target.id, pos = e.target.selectionStart; pintar(); const x = $id(id); if (x){ x.focus(); try { if (pos != null && x.setSelectionRange) x.setSelectionRange(pos, pos); } catch (er) {} } return; }
    /* mientras se escribe, solo se actualiza la vista previa */
    const pv = document.querySelector("#lp-car .lp-car-hj"); if (!pv) return;
    const d0 = datos()[0] || {}, set = (c, t) => { let p = pv.querySelector("." + c); if (!t){ if (p) p.remove(); return; } if (!p){ p = document.createElement("p"); p.className = c; if (c === "x" && pv.querySelector(".p")) pv.insertBefore(p, pv.querySelector(".p")); else pv.appendChild(p); } p.textContent = t; };
    set("t", d0.tit || "Título"); set("x", d0.txt); set("p", C.pie);
  }

  /* ---------- PDF ---------- */
  function ajustar(doc, t, ancho, alto, max, min){
    let s = max, l;
    /* la palabra más larga tiene que entrar entera: si no, salía cortada («Inte-rnacional») */
    const pals = String(t).split(/\s+/).filter(Boolean);
    for (; s > min; s -= 4){ doc.setFontSize(s); l = doc.splitTextToSize(t, ancho); if (l.length * s * 1.15 <= alto && pals.every(x => doc.getTextWidth(x) <= ancho)) break; }
    doc.setFontSize(s); return {s, l: doc.splitTextToSize(t, ancho)};
  }
  async function pdf(){
    const D = datos().filter(x => x.tit);
    if (!D.length){ aviso(C.m === "palabras" ? "Escribí al menos una palabra." : "Escribí el título del cartel."); return; }
    let J;
    try { J = await cargarJsPDF(); } catch (e) { aviso("No se pudo armar el PDF en este teléfono."); return; }
    const h = C.hoja === "h", doc = new J({unit: "pt", format: "a4", orientation: h ? "landscape" : "portrait"});
    const W = h ? 841.89 : 595.28, H = h ? 595.28 : 841.89, M = 36, CW = W - 2 * M - 48;
    const col = C.tinta === "bn" ? [0, 0, 0] : [31, 102, 74], suave = C.tinta === "bn" ? [60, 60, 60] : [70, 70, 70];
    D.forEach((d, i) => {
      if (i) doc.addPage();
      doc.setDrawColor(...col); doc.setLineWidth(C.tinta === "bn" ? 3 : 6); doc.roundedRect(M, M, W - 2 * M, H - 2 * M, 18, 18, "S");
      if (C.tinta !== "bn"){ doc.setFillColor(...col); doc.rect(M + 24, M + 24, W - 2 * M - 48, 10, "F"); }
      let y = M + 60, abajo = H - M - (d.pie ? 70 : 36);
      doc.setFont("helvetica", "bold");
      if (d.arriba){ doc.setTextColor(...col); doc.setFontSize(h ? 40 : 36); doc.text(d.arriba, W / 2, y + 20, {align: "center"}); y += 60; }
      /* título: hasta la mitad del espacio si hay texto, todo si no */
      const libre = abajo - y, altoT = d.txt ? libre * 0.55 : libre;
      doc.setTextColor(20, 20, 20);
      const T = ajustar(doc, d.tit, CW, altoT, h ? 150 : 120, 28);
      const altoUsado = T.l.length * T.s * 1.15;
      let yT = d.txt ? y + T.s : y + (libre - altoUsado) / 2 + T.s * 0.9;
      T.l.forEach(l => { doc.text(l, W / 2, yT, {align: "center"}); yT += T.s * 1.15; });
      if (d.txt){
        doc.setFont("helvetica", "normal"); doc.setTextColor(...suave);
        const X = ajustar(doc, d.txt, CW, abajo - yT - 10, h ? 44 : 40, 16);
        let yX = yT + 10 + X.s * 0.4;
        X.l.forEach(l => { if (yX < abajo){ doc.text(l, W / 2, yX, {align: "center"}); yX += X.s * 1.25; } });
      }
      if (d.pie){ doc.setFont("helvetica", "normal"); doc.setTextColor(...suave); doc.setFontSize(20); doc.text(doc.splitTextToSize(d.pie, CW)[0], W / 2, H - M - 32, {align: "center"}); }
    });
    const nombre = `cartel-${hacerSlug(C.m === "palabras" ? "palabras " + (D[0].tit || "") : D[0].tit)}.pdf`, msg = D.length > 1 ? `Carteles descargados: ${D.length} hojas A4.` : "Cartel descargado.";
    try { if (typeof guardarArchivo === "function"){ await guardarArchivo(nombre, doc.output("blob"), msg); return; } } catch (e) {}
    const a = document.createElement("a"); a.href = URL.createObjectURL(doc.output("blob")); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); aviso(msg);
  }

  function abrir(o){
    if (o && typeof o.efe === "number"){ C.m = "efe"; C.efe = o.efe; C.tit = ""; }
    else if (!C._ini){ C.efe = proxima(); }
    C._ini = true;
    dialogo(); pintar();
    try { abrirDialogo("lp-car"); } catch (e) { const d = $id("lp-car"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpCarteles = abrir;

  /* ---------- estilos ---------- */
  if (!$id("lp-car-css")){
    const s = document.createElement("style"); s.id = "lp-car-css";
    s.textContent = `.lp-car-mod{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(200px,100%),1fr));gap:8px;margin:10px 0}
.lp-car-b{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;min-height:48px;padding:10px 12px;border:1px solid var(--line,#ccc);border-radius:10px;background:var(--card,transparent);color:inherit;font:inherit;cursor:pointer;min-width:0;overflow-wrap:anywhere}
.lp-car-b small{color:var(--muted)}
.lp-car-b[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
#lp-car textarea,#lp-car input,#lp-car select{width:100%}
.lp-car-fila{display:flex;flex-wrap:wrap;gap:0 12px}.lp-car-fila .f{flex:1 1 140px;min-width:0}
.lp-car-prev{max-width:min(100%,260px);margin:6px auto 12px}.lp-car-prev.h{max-width:min(100%,360px)}
.lp-car-hj{aspect-ratio:210/297;background:#fff;color:#141414;border:4px solid #1f664a;border-radius:10px;padding:8% 7%;display:flex;flex-direction:column;justify-content:center;text-align:center;overflow:hidden;font-family:Helvetica,Arial,sans-serif}
.lp-car-prev.h .lp-car-hj{aspect-ratio:297/210}.lp-car-prev.bn .lp-car-hj{border-color:#000;border-width:2px}
.lp-car-hj p{margin:4px 0;overflow-wrap:anywhere}.lp-car-hj .a{color:#1f664a;font-weight:700;font-size:15px}.lp-car-prev.bn .lp-car-hj .a{color:#000}
.lp-car-hj .t{font-weight:700;font-size:26px;line-height:1.1}.lp-car-hj .x{font-size:13px;color:#464646}.lp-car-hj .p{font-size:11px;color:#464646;margin-top:auto}
.lp-car-acto{margin-left:4px}`;
    document.head.appendChild(s);
  }

  /* ---------- accesos ---------- */
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-carteles"] = LP_IC_ID["btn-actos"] || "doc"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object" && LP_GR_ID["btn-actos"]) LP_GR_ID["btn-carteles"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-carteles")) g[1].splice(g[1].indexOf("btn-actos") + 1, 0, "btn-carteles"); } } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "carteles")) CT_RUTAS.push({id: "carteles", t: "Carteles para el aula", d: "Efeméride, aviso, palabras del tema o cartel libre, en A4 con letra grande.", a: () => abrir(), p: [[/cartel\w*|cartelera|afiche\w*|poster|pared de palabras|palabras? (del tema|para la pared)/, 6]]}); } catch (e) {}

  const ac = $id("btn-actos");
  if (ac && !$id("btn-carteles")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-carteles";
    m.innerHTML = `<b>Carteles para el aula</b><small>Efemérides, avisos y palabras en A4, letra grande</small>`;
    ac.insertAdjacentElement("afterend", m);
    m.addEventListener("click", () => abrir());
  }
  function sidenav(){
    const S = $id("sidenav"); if (!S || S.querySelector('[data-proxy="btn-carteles"]')) return;
    const a = S.querySelector('[data-proxy="btn-actos"]'); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-carteles"; n.textContent = "Carteles para el aula";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(S); } catch (e) {}
  }
  /* un botón «Cartel A4» en cada efeméride del calendario de actos */
  function enActos(){
    const L = $id("actos-list"); if (!L) return;
    L.querySelectorAll("[data-efe]").forEach(g => {
      const box = g.parentElement; if (!box || box.querySelector(".lp-car-acto")) return;
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-sm lp-car-acto"; b.textContent = "Cartel A4"; b.dataset.lpcar = g.dataset.efe;
      b.addEventListener("click", e => { e.stopPropagation(); abrir({efe: +b.dataset.lpcar}); });
      g.insertAdjacentElement("afterend", b);
    });
  }
  sidenav(); enActos();
  try { if (typeof lpIconizar === "function") lpIconizar($id("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); enActos(); }); }).observe($id("app") || document.body, {childList: true, subtree: true});
})();
