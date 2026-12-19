/* Lapacho: juntar PDFs (desde la versión 153).
   Suma «Juntar PDFs» en Herramientas. Arma un solo PDF con varios: la planificación, la prueba, su clave, la ficha
   o cualquier PDF del teléfono, en el orden que se elija. Sirve para entregar todo junto a dirección o subirlo de
   una vez al aula virtual. Usa pdf-lib (lib/pdf-lib-…, licencia MIT), que se carga al abrir la herramienta y anda
   sin conexión.
   - Los PDF no salen del teléfono: se juntan acá mismo y se descarga el archivo nuevo.
   - Los PDF protegidos con contraseña no se pueden juntar; Lapacho avisa cuál es.
   No guarda nada: la lista vive en la ventana mientras la app está abierta.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof window.lpAcceso === "function" && typeof abrirDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const J = {items: [], nombre: "", ocupado: false, sig: 1};
  const VISTAS = {plan: "Planificación", ficha: "Ficha para estudiantes", inst: "Instrumentos de evaluación", registro: "Registro de clase", libreto: "Libreto", slides: "Planificación"};

  function dialogo(){
    let d = $id("lp-jp");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-jp"; d.setAttribute("aria-labelledby", "lp-jp-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-jp-t">Juntar PDFs</h2><button type="button" class="linkbtn" data-lpjp="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <p class="hint">Sumá los documentos en el orden en que van. Se juntan en este teléfono: los PDF no se mandan a ningún lado.</p>
        <div class="lp-jp-sumar">
          <button type="button" class="btn" data-lpjp="vista">Lo que está abierto</button>
          <button type="button" class="btn" data-lpjp="prueba">La prueba armada</button>
          <button type="button" class="btn" data-lpjp="clave">La clave de la prueba</button>
          <label class="btn lp-jp-archivo">PDF del teléfono<input type="file" accept="application/pdf,.pdf" multiple data-lpjpf="1"></label>
        </div>
        <div id="lp-jp-est" class="lp-jp-est" role="status"></div>
        <ol id="lp-jp-lista" class="lp-jp-lista"></ol>
        <div class="f"><label for="lp-jp-nom">Nombre del archivo</label><input id="lp-jp-nom" autocomplete="off" placeholder="documentos-juntos"></div>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpjp="juntar">Juntar y descargar</button><button type="button" class="btn" data-lpjp="vaciar">Empezar de nuevo</button></div>
        <p class="hint">Junta los PDF con pdf-lib, una librería libre que trabaja en este teléfono.</p>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("change", e => { if (e.target.dataset && e.target.dataset.lpjpf){ archivos([...e.target.files]); e.target.value = ""; } });
    d.addEventListener("input", e => { if (e.target.id === "lp-jp-nom") J.nombre = e.target.value; });
    return d;
  }
  const est = (t, mal) => { const e = $id("lp-jp-est"); if (e){ e.textContent = t || ""; e.classList.toggle("mal", !!mal); } };
  function lista(){
    const L = $id("lp-jp-lista"); if (!L) return;
    L.innerHTML = J.items.length ? J.items.map((it, i) => `<li class="lp-jp-it"><span class="lp-jp-txt"><b>${esc(it.nombre)}</b><small>${plural(it.pags, "página", "páginas")}</small></span>
      <span class="lp-jp-acc"><button type="button" class="btn btn-sm" data-lpjp="sube" data-lpjpi="${i}" aria-label="Subir ${esc(it.nombre)}"${i ? "" : " disabled"}>↑</button><button type="button" class="btn btn-sm" data-lpjp="baja" data-lpjpi="${i}" aria-label="Bajar ${esc(it.nombre)}"${i < J.items.length - 1 ? "" : " disabled"}>↓</button><button type="button" class="btn btn-sm" data-lpjp="quitar" data-lpjpi="${i}">Quitar</button></span></li>`).join("")
      : `<li class="lp-jp-vacio">Todavía no sumaste documentos.</li>`;
    const tot = J.items.reduce((a, x) => a + x.pags, 0);
    const b = document.querySelector('[data-lpjp="juntar"]'); if (b) b.disabled = J.items.length < 1 || J.ocupado;
    if (J.items.length) est(`${plural(J.items.length, "documento", "documentos")}, ${plural(tot, "página", "páginas")} en total.`);
    const hayPrueba = (() => { try { return typeof PRUEBA === "object" && PRUEBA.sel && PRUEBA.sel.length > 0 && typeof modeloPrueba === "function"; } catch (e) { return false; } })();
    document.querySelectorAll('[data-lpjp="prueba"], [data-lpjp="clave"]').forEach(x => { x.hidden = !hayPrueba; });
  }
  async function sumar(nombre, bytes){
    await window.lpLib("pdflib");
    let pags = 0;
    try { const doc = await window.PDFLib.PDFDocument.load(bytes, {ignoreEncryption: false, updateMetadata: false}); pags = doc.getPageCount(); }
    catch (e) {
      const m = String(e && e.message || "");
      est(/encrypt/i.test(m) ? `«${nombre}» tiene contraseña y no se puede juntar. Abrilo, guardalo sin contraseña y volvé a sumarlo.` : `«${nombre}» no parece un PDF que se pueda leer.`, true);
      return false;
    }
    J.items.push({id: J.sig++, nombre, bytes, pags});
    lista();
    return true;
  }
  async function archivos(fs){
    if (!fs.length) return;
    try { await window.lpLib("pdflib"); } catch (e) { est("No se pudo cargar la herramienta para juntar. Conectate a internet una vez y volvé a probar.", true); return; }
    for (const f of fs){
      if (!/pdf$/i.test(f.type || "") && !/\.pdf$/i.test(f.name || "")){ est(`«${f.name}» no es un PDF.`, true); continue; }
      const ok = await sumar(f.name.replace(/\.pdf$/i, ""), new Uint8Array(await f.arrayBuffer()));
      if (!ok) return;
    }
  }
  /* si se toca otro botón mientras se arma un PDF, espera su turno en lugar de perderse */
  function deLapacho(que){
    J.cola = (J.cola || Promise.resolve()).then(() => armarDeLapacho(que)).catch(() => {});
    return J.cola;
  }
  async function armarDeLapacho(que){
    J.ocupado = true; est("Preparando el PDF…");
    try {
      await window.lpLib("pdflib");
      let M, nombre;
      if (que === "vista"){
        const v = (() => { try { return vistaEfectiva(); } catch (e) { return "plan"; } })();
        let tema = ""; try { tema = typeof temaVisible === "function" ? String(temaVisible() || "").trim() : ""; } catch (e) {}
        M = modeloActual(); nombre = (VISTAS[v] || "Documento") + (tema ? ` · ${tema}` : "");
      } else {
        const tit = ($id("pr-tit") && $id("pr-tit").value.trim()) || "Prueba";
        M = modeloPrueba(que === "clave"); nombre = que === "clave" ? `Clave · ${tit}` : tit;
      }
      const blob = await pdfDe(M);
      await sumar(nombre.slice(0, 80), new Uint8Array(await blob.arrayBuffer()));
      J.ocupado = false; lista();
    } catch (e) { J.ocupado = false; lista(); est("No se pudo armar ese PDF. Probá descargarlo con su botón y sumarlo desde «PDF del teléfono».", true); }
  }
  async function juntar(){
    if (J.cola) await J.cola; /* primero terminan de sumarse los que estaban en camino */
    if (!J.items.length || J.ocupado) return;
    J.ocupado = true; lista(); est("Juntando…");
    try {
      await window.lpLib("pdflib");
      const {PDFDocument} = window.PDFLib;
      const out = await PDFDocument.create();
      for (const it of J.items){
        const src = await PDFDocument.load(it.bytes);
        const pags = await out.copyPages(src, src.getPageIndices());
        pags.forEach(p => out.addPage(p));
      }
      try { out.setTitle((J.nombre || "Documentos juntos").trim()); out.setCreator("Lapacho"); out.setProducer("Lapacho"); } catch (e) {}
      const bytes = await out.save();
      const slug = String(J.nombre || "documentos-juntos").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "documentos-juntos";
      await window.lpGuardar(slug + ".pdf", new Blob([bytes], {type: "application/pdf"}), "PDF descargado.");
      J.ocupado = false; lista();
      est(`Listo: ${plural(out.getPageCount(), "página", "páginas")} en «${slug}.pdf».`);
    } catch (e) { J.ocupado = false; lista(); est("No se pudieron juntar. Si alguno de los PDF viene de otro lado, probá sacarlo de la lista.", true); }
  }
  function abrir(){
    dialogo();
    $id("lp-jp-nom").value = J.nombre;
    try { abrirDialogo("lp-jp"); } catch (e) { const d = $id("lp-jp"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    est(""); lista();
    window.lpLib("pdflib").catch(() => {});
  }
  window.lpJuntarPdf = abrir;
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpjp]"); if (!b) return;
    const i = +b.dataset.lpjpi;
    switch (b.dataset.lpjp){
      case "cerrar": try { cerrarDialogo("lp-jp"); } catch (err) { b.closest("dialog").close(); } return;
      case "vista": case "prueba": case "clave": deLapacho(b.dataset.lpjp); return;
      case "sube": if (i > 0){ [J.items[i - 1], J.items[i]] = [J.items[i], J.items[i - 1]]; lista(); const x = document.querySelector(`[data-lpjp="sube"][data-lpjpi="${i - 1}"]`); if (x && !x.disabled) x.focus(); } return;
      case "baja": if (i < J.items.length - 1){ [J.items[i + 1], J.items[i]] = [J.items[i], J.items[i + 1]]; lista(); const x = document.querySelector(`[data-lpjp="baja"][data-lpjpi="${i + 1}"]`); if (x && !x.disabled) x.focus(); } return;
      case "quitar": J.items.splice(i, 1); lista(); if (!J.items.length) est(""); return;
      case "vaciar": J.items = []; lista(); est(""); return;
      case "juntar": juntar(); return;
    }
  });

  if (!$id("lp-jp-css")){
    const s = document.createElement("style"); s.id = "lp-jp-css";
    s.textContent = `.lp-jp-sumar{display:flex;flex-wrap:wrap;gap:8px}
.lp-jp-archivo{position:relative;overflow:hidden;display:inline-flex;align-items:center}.lp-jp-archivo input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;padding:0}
.lp-jp-est{margin:10px 0 0;font-size:14px}.lp-jp-est:empty{display:none}.lp-jp-est.mal{color:var(--warn);font-weight:600}
.lp-jp-lista{list-style:none;margin:10px 0;padding:0;display:flex;flex-direction:column;gap:6px;counter-reset:jp}
.lp-jp-it{counter-increment:jp;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2);padding:8px 10px}
.lp-jp-txt{display:flex;flex-direction:column;min-width:0;flex:1 1 200px}.lp-jp-txt b{overflow-wrap:anywhere}.lp-jp-txt b:before{content:counter(jp) ". ";color:var(--accent)}.lp-jp-txt small{color:var(--muted)}
.lp-jp-acc{display:flex;gap:6px;flex-wrap:wrap}.lp-jp-acc .btn{min-width:40px}
.lp-jp-vacio{color:var(--muted);font-size:14px}`;
    document.head.appendChild(s);
  }

  window.lpAcceso({id: "btn-juntarpdf", nombre: "Juntar PDFs", sub: "Planificación, prueba y ficha en un solo archivo", refs: ["btn-tarjetas", "btn-lectura", "btn-coher", "btn-preg"], junto: "btn-tarjetas", abrir,
    ruta: {id: "juntarpdf", d: "Arma un solo PDF con la planificación, la prueba, la ficha o PDFs del teléfono.", p: [[/juntar (los )?pdfs?|unir (los )?pdfs?|combinar (los )?pdfs?|un solo pdf|todo en un pdf|pdf (unico|junto)/, 6]]}});
})();
