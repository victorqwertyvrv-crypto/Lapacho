/* Lapacho: letras griegas y símbolos en los PDF (desde la versión 169).
   jsPDF escribe con las letras de base del PDF (Helvetica o Times), que no tienen λ, θ, Δ, Ω, √ ni subíndices:
   pdfTxt2 los cambiaba por su nombre («lambda la longitud de onda», «theta1»). Desde la versión 208 suma ≥ ≤ → ↑ ↓ ☐ ☑ ☒ ✓. Con este complemento, al armar un
   PDF se carga lib/griego-dejavu-2.37b.js (DejaVu recortada a esos signos) y cada renglón que los tiene se escribe
   por tramos: el texto común con la letra del documento y los signos con DejaVu, sans o serif y en negrita
   cuando corresponde. Si la letra no se puede cargar (sin conexión la primera vez), el PDF sale como antes.
   No guarda nada. */
(function(){
  "use strict";
  /* tramos que se escriben con DejaVu: griegas, símbolos, subíndices y superíndices que Helvetica no tiene
     (¹ ² ³ sí están: solo se suman si van pegados a uno que no está, como en 10⁻¹²) */
  const TRAMO = /[\u0391-\u03A9\u03B1-\u03C9\u03D1\u03D5\u221A\u221E\u221D\u2248\u2260\u2264\u2265\u2206\u21D2\u2190-\u2194]+|[\u2610-\u2612\u2713]+|[\u2080-\u208B]+|[\u2070\u00B9\u00B2\u00B3\u2074-\u207B\u207F]+/g;
  /* los casilleros (☐ ☑ ☒ ✓) solo están en la letra sans; se escriben con ella en cualquier documento */
  const CASILLA = /[\u2610-\u2612\u2713]/;
  const SOLO_LATIN = /^[\u00B9\u00B2\u00B3]+$/;
  const HAY = /[\u0391-\u03A9\u03B1-\u03C9\u03D1\u03D5\u221A\u221E\u221D\u2248\u2260\u2264\u2265\u2206\u21D2\u2190-\u2194\u2610-\u2612\u2713\u2080-\u208B\u2070\u2074-\u207B\u207F]/;
  let listo = false, parcheado = null;

  const partes = s => {
    const out = []; let i = 0;
    String(s).replace(TRAMO, (m, k) => {
      if (SOLO_LATIN.test(m)) return m;
      if (k > i) out.push([0, s.slice(i, k)]);
      out.push([1, m]); i = k + m.length; return m;
    });
    if (i < s.length) out.push([0, s.slice(i)]);
    return out;
  };

  /* pdfTxt2 deja pasar los tramos; el resto lo limpia como siempre */
  const origTxt = window.pdfTxt2;
  if (typeof origTxt === "function"){
    window.pdfTxt2 = function(s){
      s = String(s || "");
      if (!listo || !HAY.test(s)) return origTxt(s);
      return partes(s).map(([g, t]) => g ? t : origTxt(t)).join("");
    };
  }

  function registrar(doc){
    if (doc.__lpGriego) return;
    const G = window.LP_GRIEGO;
    [["sans", "LpGrSans", "normal"], ["sansB", "LpGrSans", "bold"], ["serif", "LpGrSerif", "normal"], ["serifB", "LpGrSerif", "bold"]].forEach(([k, n, st]) => {
      doc.addFileToVFS(n + "-" + st + ".ttf", G[k]);
      doc.addFont(n + "-" + st + ".ttf", n, st);
    });
    doc.__lpGriego = true;
  }

  function parchear(J){
    if (!J || !J.API || parcheado === J) return;
    /* jsPDF arma las funciones de cada documento al crearlo: se reemplazan ahí, con el evento «initialized» */
    if (!Array.isArray(J.API.events)) return;
    J.API.events.push(["initialized", function(){ try { enDocumento(this); } catch (e) {} }]);
    parcheado = J;
  }
  function enDocumento(doc){
    if (doc.__lpGrParche || typeof doc.text !== "function") return;
    doc.__lpGrParche = true;
    const origText = doc.text;
    doc.text = function(text, x, y, options){
      const lineas = Array.isArray(text) ? text : [text];
      if (!listo || typeof text === "number" || !lineas.some(l => typeof l === "string" && HAY.test(l))) return origText.apply(this, arguments);
      const op = options || {};
      const raras = Object.keys(op).filter(k => k !== "align" && op[k] != null);
      if (raras.length || (op.align && !/^(left|center|right)$/.test(op.align))) return origText.apply(this, arguments);
      try {
        registrar(this);
        const f = this.getFont(), base = f.fontName, estilo = f.fontStyle;
        const fam = /times|serif/i.test(base) ? "LpGrSerif" : "LpGrSans";
        const est = /bold/i.test(estilo) ? "bold" : "normal";
        const lh = this.getFontSize() * this.getLineHeightFactor() / this.internal.scaleFactor;
        const letra = t => this.setFont(CASILLA.test(t) ? "LpGrSans" : fam, est);
        const ancho = (g, t) => { if (!g) return this.getTextWidth(t); letra(t); const w = this.getTextWidth(t); this.setFont(base, estilo); return w; };
        lineas.forEach((l, i) => {
          const P = partes(String(l)), yy = y + i * lh;
          const ws = P.map(([g, t]) => ancho(g, t)), total = ws.reduce((a, b) => a + b, 0);
          let xx = op.align === "center" ? x - total / 2 : op.align === "right" ? x - total : x;
          P.forEach(([g, t], j) => {
            if (g) letra(t);
            origText.call(this, t, xx, yy);
            if (g) this.setFont(base, estilo);
            xx += ws[j];
          });
        });
        return this;
      } catch (e) {
        try { window.registrarError && window.registrarError("griego-pdf", e, "aviso"); } catch (e2) {}
        return origText.call(this, lineas.map(l => typeof origTxt === "function" ? origTxt(l) : l), x, y, options);
      }
    };
    /* para cortar renglones, los signos de DejaVu se miden con su ancho real */
    const origAncho = doc.getStringUnitWidth;
    if (typeof origAncho === "function"){
      doc.getStringUnitWidth = function(t, o){
        if (!listo || typeof t !== "string" || !HAY.test(t) || /^LpGr/.test(this.getFont().fontName)) return origAncho.apply(this, arguments);
        return partes(t).reduce((s, [g, p]) => s + (g ? p.length * (/[\u2190-\u21D2\u2248\u2260\u2264\u2265\u2610-\u2713]/.test(p) ? 0.88 : 0.62) : origAncho.call(this, p, o)), 0);
      };
    }
  }

  const origCargar = window.cargarJsPDF;
  if (typeof origCargar === "function"){
    window.cargarJsPDF = function(){
      return origCargar.apply(this, arguments).then(J => {
        if (listo){ parchear(J); return J; }
        if (typeof window.lpLib !== "function") return J;
        return window.lpLib("griego").then(() => { parchear(J); listo = true; return J; }, () => J);
      });
    };
  }
})();
