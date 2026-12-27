/* Lapacho: recortar y enderezar la foto antes de leer el texto (desde la versión 153).
   Cada vez que Lapacho lee el texto de una foto en el teléfono (una foto del pizarrón, de una página del libro, de
   la lista del curso o una captura), antes de leerla ofrece recortarla y girarla. Recortar solo la parte con letras
   y dejarla derecha hace que se lea mucho mejor. Usa Cropper.js (lib/cropper-…, licencia MIT), que se carga cuando
   hace falta y anda sin conexión.
   - «Leer esta parte» usa el recorte; «Leer la foto entera» sigue como antes.
   - Con varias fotos, «Leer todas enteras» saltea el recorte de las que faltan.
   - «Subir una foto» (versión 276) no lo ofrece antes de leer: tiene su botón «Recortar», que llama a
     lpRecortarFotos([foto], true).
   - La foto no sale del teléfono y no se guarda: el recorte vive solo mientras se lee.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function") return;
  const $id = id => document.getElementById(id);
  const esImagen = f => f && typeof Blob !== "undefined" && f instanceof Blob && (/^image\//.test(f.type || "") || /\.(jpe?g|png|webp|heic|heif|gif|bmp)$/i.test(f.name || "")) && !/^image\/(svg|gif)/.test(f.type || "");
  let saltear = 0; /* hasta cuándo no preguntar («Leer todas enteras») */

  function dialogo(){
    let d = $id("lp-rf");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib lp-rf-dlg"; d.id = "lp-rf"; d.setAttribute("aria-labelledby", "lp-rf-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-rf-t">Recortar la foto</h2><span class="lp-rf-n" id="lp-rf-n"></span></div>
      <p class="hint">Mové el recuadro para dejar solo la parte con letras. Si la foto está torcida, girala. Así se lee mucho mejor.</p>
      <div class="lp-rf-marco"><img id="lp-rf-img" alt="Foto para recortar"></div>
      <div class="cur-bar lp-rf-giro">
        <button type="button" class="btn btn-sm" data-lprf="izq" aria-label="Girar a la izquierda">↺ 90°</button>
        <button type="button" class="btn btn-sm" data-lprf="der" aria-label="Girar a la derecha">↻ 90°</button>
        <label class="lp-rf-fino">Enderezar <input type="range" min="-15" max="15" step="0.5" value="0" id="lp-rf-fino" aria-label="Enderezar de a poco"></label>
      </div>
      <div class="lib-foot">
        <button type="button" class="btn btn-primary" data-lprf="usar">Leer esta parte</button>
        <button type="button" class="btn" data-lprf="entera">Leer la foto entera</button>
        <button type="button" class="btn" data-lprf="todas" hidden>Leer todas enteras</button>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    return d;
  }

  /* Muestra la ventana y devuelve la foto recortada (o la misma si se elige leerla entera) */
  function pedirRecorte(f, i, n){
    return new Promise(async ok => {
      try { await window.lpLib("cropper"); } catch (e) { ok({f}); return; }
      const d = dialogo(), img = $id("lp-rf-img"), fino = $id("lp-rf-fino");
      $id("lp-rf-n").textContent = n > 1 ? `Foto ${i + 1} de ${n}` : "";
      d.querySelector('[data-lprf="todas"]').hidden = !(n > 1 && i < n - 1);
      const url = URL.createObjectURL(f);
      let cr = null, base = 0, listo = false;
      const fin = r => {
        if (listo) return; listo = true;
        d.removeEventListener("click", clic); d.removeEventListener("cancel", cancelar); fino.oninput = null;
        try { if (cr) cr.destroy(); } catch (e) {}
        img.removeAttribute("src"); URL.revokeObjectURL(url);
        if (d.open) d.close();
        ok(r);
      };
      const cancelar = e => { e.preventDefault(); fin({f}); };
      const clic = e => {
        const b = e.target.closest("[data-lprf]"); if (!b || !cr) return;
        switch (b.dataset.lprf){
          case "izq": base -= 90; cr.rotateTo(base + (+fino.value || 0)); encuadrar(cr); return;
          case "der": base += 90; cr.rotateTo(base + (+fino.value || 0)); encuadrar(cr); return;
          case "entera": fin({f}); return;
          case "todas": fin({f, todas: true}); return;
          case "usar": {
            let cv = null;
            try { cv = cr.getCroppedCanvas({maxWidth: 3200, maxHeight: 3200, fillColor: "#fff", imageSmoothingQuality: "high"}); } catch (err) {}
            if (!cv){ fin({f}); return; }
            cv.toBlob(b2 => {
              if (!b2){ fin({f}); return; }
              let nf; try { nf = new File([b2], (f.name || "foto").replace(/\.\w+$/, "") + "-recorte.jpg", {type: "image/jpeg"}); } catch (err) { nf = b2; }
              fin({f: nf});
            }, "image/jpeg", 0.92);
            return;
          }
        }
      };
      d.addEventListener("click", clic); d.addEventListener("cancel", cancelar);
      fino.value = "0";
      fino.oninput = () => { if (cr) cr.rotateTo(base + (+fino.value || 0)); };
      img.onload = () => {
        img.onload = null;
        try { cr = new window.Cropper(img, {viewMode: 1, autoCropArea: 0.96, background: false, responsive: true, dragMode: "move", toggleDragModeOnDblclick: false, checkOrientation: true}); }
        catch (e) { fin({f}); }
      };
      img.onerror = () => fin({f});
      img.src = url;
      try { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); } catch (e) { d.setAttribute("open", ""); }
    });
  }
  /* Al girar un cuarto de vuelta, el marco quedaba con la forma anterior y cortaba la foto: se vuelve a poner sobre la foto entera */
  function encuadrar(cr){
    try {
      cr.clear();
      const m = cr.getContainerData(), c = cr.getCanvasData(), k = Math.min(m.width / c.width, m.height / c.height), w = c.width * k, h = c.height * k;
      cr.setCanvasData({left: (m.width - w) / 2, top: (m.height - h) / 2, width: w});
      cr.crop();
      cr.setCropBoxData({left: (m.width - w) / 2, top: (m.height - h) / 2, width: w, height: h});
    } catch (e) {}
  }
  async function recortar(files, siempre){
    const lista = [...(files || [])];
    const fotos = lista.filter(esImagen);
    if (!fotos.length || (!siempre && Date.now() < saltear)) return lista;
    const out = [];
    let k = 0, todas = false;
    for (const f of lista){
      if (!esImagen(f) || todas){ out.push(f); continue; }
      const r = await pedirRecorte(f, k++, fotos.length);
      out.push(r.f);
      if (r.todas){ todas = true; saltear = Date.now() + 120000; }
    }
    return out;
  }
  window.lpRecortarFotos = recortar;

  /* Se envuelve la lectura de fotos de la app: primero el recorte, después lo de siempre */
  function envolver(nombre){
    try {
      const o = window[nombre];
      if (typeof o !== "function" || o.lpRecorte) return;
      const nuevo = async function(files, ...resto){ return o.call(this, await recortar(files), ...resto); };
      nuevo.lpRecorte = true;
      window[nombre] = nuevo;
    } catch (e) {}
  }
  envolver("leerConTesseract");
  envolver("leerListaTesseract");

  if (!$id("lp-rf-css")){
    const s = document.createElement("style"); s.id = "lp-rf-css";
    s.textContent = `dialog.lp-rf-dlg{width:min(760px,100% - 16px);max-height:96vh}
.lp-rf-dlg .lib-in{gap:8px;padding:14px;overflow:auto}
.lp-rf-n{color:var(--muted);font-size:14px}
.lp-rf-marco{height:min(46vh,500px);background:#222;border-radius:var(--radius-s);overflow:hidden}
.lp-rf-marco img{display:block;max-width:100%}
.lp-rf-giro{align-items:center}.lp-rf-fino{display:flex;align-items:center;gap:8px;font-size:14px;flex:1 1 200px}.lp-rf-fino input{flex:1;padding:0;accent-color:var(--accent);height:32px}`;
    document.head.appendChild(s);
  }
})();
