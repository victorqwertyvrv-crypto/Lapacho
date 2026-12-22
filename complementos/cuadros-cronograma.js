/* Lapacho: cronograma en «Cuadros y diagramas» (desde la versión 210).
   Suma el tipo «Cronograma» a «Cuadros y diagramas»: las etapas de un proyecto o de la planificación anual en
   barras por semana, con Frappe Gantt (lib/frappe-gantt-…, licencia MIT), que se carga cuando hace falta y anda sin
   conexión. Las barras se pueden correr y estirar con el dedo, y el texto se actualiza con las fechas nuevas.
   «Traer de la planificación» arma las seis etapas del proyecto abierto con las semanas que la página les da
   (etapasSemanas) desde la fecha de inicio. La imagen y el Word o PDF llevan un dibujo propio del cronograma y una
   tabla con las fechas. No guarda nada.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (!window.lpCuadros || typeof window.lpLib !== "function") return;
  const v = id => { try { return typeof val === "function" ? String(val(id) || "").trim() : ""; } catch (e) { return ""; } };
  const DIA = 864e5;
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dm = d => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
  const dma = d => `${dm(d)}/${d.getFullYear()}`;
  const sumar = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const lunes = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); const k = (x.getDay() + 6) % 7; return sumar(x, -k); };
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const COL = ["#1f6b52", "#d8579b", "#2f86d1", "#e0a10f", "#8a5cd1", "#e0602f", "#2f9e63"];
  function fecha(t, anio){
    const m = /^(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?$/.exec(String(t).trim()); if (!m) return null;
    let y = m[3] ? +m[3] : anio; if (y < 100) y += 2000;
    const d = new Date(y, +m[2] - 1, +m[1]);
    return d.getMonth() === +m[2] - 1 ? d : null;
  }
  function inicioDefecto(){
    const f = v("fecha"); const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f);
    if (m) return lunes(new Date(+m[1], +m[2] - 1, +m[3]));
    const hoy = new Date(); return lunes(sumar(hoy, 7));
  }
  /* del texto a tareas: {nombre, ini, fin} */
  function tareas(txt){
    const L = window.lpCuadros.renglones(txt).map(x => x.t);
    let ini = inicioDefecto(), cur = null; const out = [], malas = [];
    L.forEach(l => {
      const ii = /^(?:inicio|empieza|comienza|desde)\s*[:\-]?\s*(\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?)$/i.exec(l);
      if (ii){ const d = fecha(ii[1], new Date().getFullYear()); if (d){ ini = d; cur = d; } else malas.push(l); return; }
      if (!cur) cur = ini;
      const m = /^(.+?)\s*:\s*(.+)$/.exec(l), nombre = (m ? m[1] : l).trim(), q = m ? m[2].trim() : "";
      let a = null, b = null;
      let r;
      if (!q){ a = cur; b = sumar(cur, 4); }
      else if ((r = /^(\d+)\s*(semanas?|d[ií]as?)$/i.exec(q))){ const n = +r[1]; if (/^s/i.test(r[2])){ a = cur; b = sumar(cur, 7 * n - 3); } else { a = cur; b = sumar(cur, n - 1); } }
      else if ((r = /^semanas?\s+(\d+)(?:\s*(?:a|al|-|–|y)\s*(\d+))?$/i.exec(q))){ const s = +r[1], e = r[2] ? +r[2] : s; const L0 = lunes(ini); a = sumar(L0, 7 * (s - 1)); b = sumar(L0, 7 * (Math.max(s, e) - 1) + 4); }
      else if ((r = /^(\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?)\s*(?:a|al|-|–|hasta)\s*(\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?)$/i.exec(q))){ a = fecha(r[1], ini.getFullYear()); b = fecha(r[2], (a || ini).getFullYear()); if (a && b && b < a) b = new Date(b.getFullYear() + 1, b.getMonth(), b.getDate()); }
      else if ((r = /^(\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?)$/.exec(q))){ a = fecha(r[1], ini.getFullYear()); b = a; }
      if (!a || !b){ malas.push(l); return; }
      out.push({nombre: nombre.slice(0, 80), ini: a, fin: b});
      cur = lunes(sumar(b, 3)) > b ? lunes(sumar(b, 3)) : sumar(b, 1);
    });
    return {T: out.slice(0, 30), malas};
  }
  const texto = T => T.map(t => `${t.nombre}: ${dma(t.ini)} - ${dma(t.fin)}`).join("\n");
  /* dibujo propio, para la imagen y el documento */
  function lienzo(T, tit){
    const med = document.createElement("canvas").getContext("2d"); med.font = "15px system-ui, sans-serif";
    const izq = Math.min(300, Math.max(140, ...T.map(t => med.measureText(t.nombre).width + 24)));
    const d0 = lunes(new Date(Math.min(...T.map(t => t.ini)))), d1 = sumar(lunes(new Date(Math.max(...T.map(t => t.fin)))), 7);
    const sem = Math.max(1, Math.round((d1 - d0) / (7 * DIA))), cw = Math.max(36, Math.min(90, Math.floor(900 / sem)));
    const top = tit ? 70 : 40, fila = 38, W = izq + sem * cw + 20, H = top + T.length * fila + 30, k = 2;
    const cv = document.createElement("canvas"); cv.width = W * k; cv.height = H * k;
    const g = cv.getContext("2d"); g.scale(k, k);
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#18211d"; g.textBaseline = "middle";
    if (tit){ g.font = "700 18px system-ui, sans-serif"; g.fillText(tit, 12, 22); }
    g.font = "12px system-ui, sans-serif"; g.fillStyle = "#5a6761";
    for (let i = 0; i < sem; i++){
      const d = sumar(d0, 7 * i), x = izq + i * cw;
      g.strokeStyle = "#d4dbd7"; g.lineWidth = 1; g.beginPath(); g.moveTo(x + .5, top - 14); g.lineTo(x + .5, H - 20); g.stroke();
      if (cw >= 44 || i % 2 === 0) g.fillText(`${d.getDate()} ${MESES[d.getMonth()]}`, x + 3, top - 22);
    }
    T.forEach((t, i) => {
      const y = top + i * fila;
      g.fillStyle = "#18211d"; g.font = "15px system-ui, sans-serif"; g.textAlign = "left";
      let nm = t.nombre; while (nm.length > 3 && g.measureText(nm).width > izq - 20) nm = nm.slice(0, -2);
      g.fillText(nm === t.nombre ? nm : nm + "…", 12, y + fila / 2);
      const x0 = izq + (t.ini - d0) / (7 * DIA) * cw, x1 = izq + (sumar(t.fin, 1) - d0) / (7 * DIA) * cw;
      g.fillStyle = COL[i % COL.length]; const r = 6, bw = Math.max(8, x1 - x0), by = y + 8, bh = fila - 16;
      g.beginPath(); g.moveTo(x0 + r, by); g.lineTo(x0 + bw - r, by); g.quadraticCurveTo(x0 + bw, by, x0 + bw, by + r); g.lineTo(x0 + bw, by + bh - r); g.quadraticCurveTo(x0 + bw, by + bh, x0 + bw - r, by + bh); g.lineTo(x0 + r, by + bh); g.quadraticCurveTo(x0, by + bh, x0, by + bh - r); g.lineTo(x0, by + r); g.quadraticCurveTo(x0, by, x0 + r, by); g.fill();
    });
    return {cv, w: W * k, h: H * k};
  }

  const C = {gantt: null};
  window.lpCuadros.registrar({
    id: "cronograma", nombre: "Cronograma", grupo: "Tiempo",
    ayuda: "Un renglón por etapa: «Etapa: 2 semanas» (una después de la otra), «Etapa: semanas 2 a 3» o «Etapa: 15/03 - 26/03». Arriba podés poner «Inicio: 01/03/2027». En el dibujo, las barras se corren y se estiran con el dedo.",
    ejemplo: "Inicio: 01/03/2027\nPresentación del desafío: 1 semana\nInvestigación en equipos: 2 semanas\nDiseño del producto: 1 semana\nConstrucción y prueba: 2 semanas\nPresentación a las familias: 1 semana",
    formato: "en el primer renglón «Inicio: dd/mm/aaaa» con la fecha de comienzo; después, una etapa por renglón con el formato «Etapa: N semanas» (las etapas van una después de la otra)",
    plan: () => {
      let modo = ""; try { modo = state.modo; } catch (e) {}
      if (modo !== "proyecto") return {error: "Para traer las etapas, abrí una planificación de tipo Proyecto. También podés escribirlas o tocar «Ver un ejemplo»."};
      const N = +v("semanas") || 6; let E = [], S = [];
      try { E = ETAPAS.map(x => x.t); S = etapasSemanas(N); } catch (e) {}
      if (!E.length) return null;
      const ini = inicioDefecto();
      return {tit: v("nombre") || v("tema"), txt: [`Inicio: ${dma(ini)}`, ...E.map((t, i) => `${t}: ${S[i] && S[i][0] !== S[i][1] ? `semanas ${S[i][0]} a ${S[i][1]}` : `semana ${(S[i] || [i + 1])[0]}`}`)].join("\n")};
    },
    dibujar: async (tit, txt) => {
      const {T, malas} = tareas(txt);
      if (!T.length) return {error: "Escribí al menos una etapa: «Etapa: 2 semanas»."};
      await window.lpLib("gantt");
      const nodo = document.createElement("div"); nodo.className = "lp-cg";
      const r = {
        nodo, nota: malas.length ? `No entendí: ${malas.slice(0, 3).join(" · ")}.` : "Tocá una barra para ver sus fechas. Corriéndola o estirándola cambian las fechas del texto.",
        png: async () => lienzo(T, tit),
        filasDoc: {head: ["Etapa", "Desde", "Hasta", "Semanas"], w: [4270, 1600, 1600, 1600], rows: T.map(t => [t.nombre, dma(t.ini), dma(t.fin), String(Math.max(1, Math.round((sumar(t.fin, 1) - t.ini) / (7 * DIA))))])},
        montar: async () => {
          try {
            C.gantt = new window.Gantt(nodo, T.map((t, i) => ({id: "t" + i, name: t.nombre, start: iso(t.ini), end: iso(t.fin), progress: 0, custom_class: "lp-cg-" + (i % 7)})), {
              view_mode: "Week", language: "es", readonly_progress: true, today_button: false, scroll_to: iso(sumar(lunes(T.reduce((m, t) => t.ini < m ? t.ini : m, T[0].ini)), -7)), bar_height: 28, padding: 14, column_width: 100, view_mode_select: false, infinite_padding: false, upper_header_height: 40, lower_header_height: 28,
              popup: p => { p.get_title().textContent = p.task.name; p.get_subtitle().textContent = ""; const a = p.task._start, b = new Date(p.task._end.getTime() - 1000); p.set_details(`Del ${dma(a)} al ${dma(b)}`); },
              on_date_change: (task, a, b) => {
                const i = +String(task.id).slice(1); if (!T[i]) return;
                T[i].ini = new Date(a.getFullYear(), a.getMonth(), a.getDate()); const e = new Date(b.getTime() - 1000); T[i].fin = new Date(e.getFullYear(), e.getMonth(), e.getDate());
                const ta = document.getElementById("lp-cd-txt"); if (ta){ ta.value = texto(T); ta.dispatchEvent(new Event("input", {bubbles: true})); }
                r.filasDoc.rows[i] = [T[i].nombre, dma(T[i].ini), dma(T[i].fin), String(Math.max(1, Math.round((sumar(T[i].fin, 1) - T[i].ini) / (7 * DIA))))];
              }
            });
          } catch (e) { nodo.textContent = "No se pudo dibujar el cronograma en este teléfono."; }
        }
      };
      return r;
    }
  });
  if (!document.getElementById("lp-cg-css")){
    const s = document.createElement("style"); s.id = "lp-cg-css";
    s.textContent = `.lp-cg{text-align:left;overflow:auto;max-width:100%}.lp-cg .gantt-container{max-width:100%}
${COL.map((c, i) => `.lp-cg .gantt .bar-wrapper.lp-cg-${i} .bar,.lp-cg .gantt .lp-cg-${i} .bar-progress{fill:${c}}`).join("")}
.lp-cg .gantt .bar-label{fill:#fff;font-weight:600}.lp-cg .gantt .bar-label.big{fill:#18211d}`;
    document.head.appendChild(s);
  }
})();
