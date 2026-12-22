/* Lapacho: línea de tiempo a escala en «Cuadros y diagramas» (desde la versión 210).
   Suma el tipo «Línea de tiempo con años a escala»: los hechos se ubican según su fecha real, con períodos como
   barras, y la línea se acerca y se aleja con los dedos (vis-timeline, lib/vis-timeline-…, licencias Apache 2.0 o MIT,
   cargada cuando hace falta y sin conexión). Acepta años antes de Cristo («300 a. C.»), períodos («1810 - 1816») y
   fechas completas («25/05/1810»). La imagen y el Word o PDF llevan un dibujo propio de la línea y una tabla con las
   fechas. No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (!window.lpCuadros || typeof window.lpLib !== "function") return;
  const COL = ["#1f6b52", "#d8579b", "#2f86d1", "#e0a10f", "#8a5cd1", "#e0602f", "#2f9e63"];
  /* «300 a. C.», «1810», «25/05/1810», «mayo de 1810» → {d: Date, anio} */
  const MES = {ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, set: 8, oct: 9, nov: 10, dic: 11};
  function fecha(t){
    let s = String(t).trim().toLowerCase().replace(/\s+/g, " ");
    const ac = /\ba\.?\s?c\.?$|\bantes de cristo$|\baec$/.test(s);
    s = s.replace(/\s*(a\.?\s?c\.?|antes de cristo|aec|d\.?\s?c\.?|después de cristo)$/, "").trim();
    let y, m = 0, d = 1, r;
    if ((r = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](-?\d{1,4})$/.exec(s))){ d = +r[1]; m = +r[2] - 1; y = +r[3]; }
    else if ((r = /^(?:(\d{1,2}) de )?([a-zé]{3,})\.? (?:de )?(-?\d{1,4})$/.exec(s)) && MES[r[2].slice(0, 3)] != null){ d = r[1] ? +r[1] : 1; m = MES[r[2].slice(0, 3)]; y = +r[3]; }
    else if ((r = /^siglo ([ivxlc]+)$/.exec(s))){ const R = {i: 1, v: 5, x: 10, l: 50, c: 100}; let n = 0; const c = r[1]; for (let i = 0; i < c.length; i++){ const a = R[c[i]], b = R[c[i + 1]] || 0; n += a < b ? -a : a; } y = (n - 1) * 100 + 1; }
    else if ((r = /^(-?\d{1,4})$/.exec(s))) y = +r[1];
    else return null;
    if (ac) y = 1 - Math.abs(y);
    const D = new Date(2000, m, d); D.setFullYear(y);
    return {d: D, anio: y};
  }
  const anioTxt = y => y <= 0 ? `${1 - y} a. C.` : String(y);
  function hechos(txt){
    const L = window.lpCuadros.renglones(txt).map(x => x.t), out = [], malas = [];
    L.forEach(l => {
      const m = /^(.+?)\s*:\s*(.+)$/.exec(l); if (!m){ malas.push(l); return; }
      const p = m[1].split(/\s+(?:-|–|a|al|hasta)\s+|\s*[–]\s*|(?<=\d)\s*-\s*(?=\d)/);
      const a = fecha(p[0]), b = p[1] ? fecha(p[1]) : null;
      if (!a || (p[1] && !b)){ malas.push(l); return; }
      out.push({t: m[2].trim().slice(0, 120), a, b, f: m[1].trim()});
    });
    out.sort((x, y) => x.a.d - y.a.d);
    return {H: out.slice(0, 60), malas};
  }
  function lienzo(H, tit){
    const W = 1400, k = 2, top = tit ? 60 : 24, eje = top + 170, alto = eje + 190;
    const cv = document.createElement("canvas"); cv.width = W * k; cv.height = alto * k;
    const g = cv.getContext("2d"); g.scale(k, k); g.fillStyle = "#fff"; g.fillRect(0, 0, W, alto);
    if (tit){ g.fillStyle = "#18211d"; g.font = "700 20px system-ui, sans-serif"; g.fillText(tit, 20, 34); }
    const t0 = Math.min(...H.map(h => h.a.d.getTime())), t1 = Math.max(...H.map(h => (h.b || h.a).d.getTime()));
    const pad = (t1 - t0) * 0.04 || 3e10, a0 = t0 - pad, a1 = t1 + pad, X = t => 40 + (t - a0) / (a1 - a0) * (W - 80);
    g.strokeStyle = "#3c4a43"; g.lineWidth = 3; g.beginPath(); g.moveTo(30, eje); g.lineTo(W - 30, eje); g.stroke();
    const y0 = new Date(a0).getFullYear(), y1 = new Date(a1).getFullYear(), span = Math.max(1, y1 - y0);
    const paso = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000].find(p => span / p <= 12) || 5000;
    g.fillStyle = "#5a6761"; g.font = "13px system-ui, sans-serif"; g.textAlign = "center";
    for (let y = Math.ceil(y0 / paso) * paso; y <= y1; y += paso){ const D = new Date(2000, 0, 1); D.setFullYear(y); const x = X(D.getTime()); g.beginPath(); g.moveTo(x, eje - 6); g.lineTo(x, eje + 6); g.lineWidth = 1.5; g.stroke(); g.fillText(anioTxt(y), x, eje + 22); }
    const med = (t, n) => { g.font = "14px system-ui, sans-serif"; const w = String(t).split(/\s+/), out = []; let l = ""; w.forEach(p => { const q = l ? l + " " + p : p; if (l && g.measureText(q).width > n){ out.push(l); l = p; } else l = q; }); if (l) out.push(l); return out.slice(0, 3); };
    H.forEach((h, i) => {
      const c = COL[i % COL.length], arriba = i % 2 === 0, nivel = Math.floor(i / 2) % 2;
      const xa = X(h.a.d.getTime()), xb = h.b ? X(h.b.d.getTime()) : xa;
      g.fillStyle = c; g.strokeStyle = c;
      if (h.b){ g.globalAlpha = .35; g.fillRect(xa, eje - 7, Math.max(4, xb - xa), 14); g.globalAlpha = 1; }
      g.beginPath(); g.arc(xa, eje, 6, 0, 7); g.fill();
      const ly = arriba ? eje - 40 - nivel * 60 : eje + 50 + nivel * 60;
      g.lineWidth = 1.5; g.beginPath(); g.moveTo(xa, eje); g.lineTo(xa, arriba ? ly + 6 : ly - 16); g.stroke();
      g.textAlign = xa > W - 160 ? "right" : xa < 160 ? "left" : "center";
      g.font = "700 14px system-ui, sans-serif"; g.fillText(h.f, xa, arriba ? ly - 36 : ly);
      g.fillStyle = "#18211d"; med(h.t, 220).forEach((ln, j) => { g.font = "14px system-ui, sans-serif"; g.fillText(ln, xa, (arriba ? ly - 36 : ly) + 18 * (j + 1)); });
    });
    return {cv, w: W * k, h: alto * k};
  }
  window.lpCuadros.registrar({
    id: "escala", nombre: "Línea de tiempo con años a escala", grupo: "Tiempo",
    ayuda: "Un renglón por hecho: «fecha: hecho». La fecha puede ser un año (1816), un período (1810 - 1816), un año antes de Cristo (300 a. C.) o una fecha completa (25/05/1810). La línea se acerca y se aleja con dos dedos.",
    ejemplo: "1492: Llegada de Colón a América\n1536: Primera fundación de Buenos Aires\n1565: Fundación de San Miguel de Tucumán\n1776 - 1810: Virreinato del Río de la Plata\n1810: Revolución de Mayo\n1812: Batalla de Tucumán\n09/07/1816: Declaración de la Independencia",
    formato: "un renglón por hecho con el formato «fecha: hecho»; la fecha puede ser un año (1816), un período (1810 - 1816), un año antes de Cristo (300 a. C.) o una fecha completa (dd/mm/aaaa); de 8 a 15 hechos",
    dibujar: async (tit, txt) => {
      const {H, malas} = hechos(txt);
      if (!H.length) return {error: "Escribí al menos un hecho: «1816: Declaración de la Independencia»."};
      await window.lpLib("vistimeline");
      const nodo = document.createElement("div"); nodo.className = "lp-esc";
      return {
        nodo, nota: malas.length ? `No entendí la fecha de: ${malas.slice(0, 3).join(" · ")}.` : "Con dos dedos se acerca o se aleja; arrastrando se mueve.",
        png: async () => lienzo(H, tit),
        filasDoc: {head: ["Fecha", "Hecho"], w: [2400, 6670], rows: H.map(h => [h.f, h.t])},
        montar: async () => {
          try {
            const items = new window.vis.DataSet(H.map((h, i) => Object.assign({id: i, content: `<b>${h.f.replace(/[<>&]/g, "")}</b><br>${h.t.replace(/[<>&]/g, "")}`, start: h.a.d, className: "lp-esc-" + (i % 7)}, h.b ? {end: h.b.d, type: "range"} : {type: "box"})));
            const lab = (date, scale) => { const y = date.year(); const M = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]; if (scale === "month") return M[date.month()]; if (scale === "day" || scale === "weekday") return String(date.date()); return anioTxt(y); };
            const tl = new window.vis.Timeline(nodo, items, {minHeight: "300px", maxHeight: "460px", verticalScroll: true, zoomMin: 864e5 * 30, stack: true, selectable: false, showCurrentTime: false, orientation: "bottom", margin: {item: 8},
              format: {minorLabels: lab, majorLabels: (date, scale) => scale === "month" || scale === "day" || scale === "weekday" ? anioTxt(date.year()) : ""}});
            tl.fit({animation: false});
          } catch (e) { nodo.textContent = "No se pudo dibujar la línea en este teléfono."; }
        }
      };
    }
  });
  if (!document.getElementById("lp-esc-css")){
    const s = document.createElement("style"); s.id = "lp-esc-css";
    s.textContent = `.lp-esc{text-align:left;color:#18211d;font:14px system-ui,sans-serif}.lp-esc .vis-item{border-radius:6px;color:#18211d;font-size:13px}.lp-esc .vis-item .vis-item-content{white-space:normal;max-width:200px}.lp-esc .vis-item.vis-range .vis-item-overflow{overflow:visible}.lp-esc .vis-item.vis-range .vis-item-content{width:max-content;max-width:200px}
${COL.map((c, i) => `.lp-esc .lp-esc-${i}{border-color:${c};background:color-mix(in srgb,${c} 18%,#fff)}.lp-esc .vis-item.vis-range.lp-esc-${i}{background:color-mix(in srgb,${c} 30%,#fff)}`).join("")}
.lp-cd-panel:fullscreen .lp-esc .vis-timeline{height:calc(100vh - 14vh)!important}`;
    document.head.appendChild(s);
  }
})();
