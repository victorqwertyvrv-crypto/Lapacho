/* Lapacho: fórmulas bien escritas con KaTeX (desde la versión 152 aligerada).
   Una fórmula se escribe entre signos $ con la notación de LaTeX: $v = \frac{d}{t}$, $E_c = \frac{1}{2} m v^2$,
   $\Delta T = T_2 - T_1$. Entre $$ y $$ va sola en su renglón, centrada. Como en otros programas, «$500 y $300»
   sigue siendo plata: la fórmula tiene que empezar y terminar pegada al signo $.
   - En pantalla: la vista de la planificación, el banco de preguntas, los juegos para proyectar, la ruleta y las
     prácticas por QR muestran la fórmula armada con KaTeX (lib/katex-…, licencia MIT), que se carga solo cuando
     aparece la primera fórmula y anda sin conexión.
   - Al escribir una pregunta del banco aparece la vista previa de la fórmula debajo del enunciado.
   - En Word y PDF, una fórmula escrita sola en su renglón de la secuencia sale como imagen (figura numerada, con
     el mismo dibujante de «Fórmula como imagen»). Dentro de una oración, y al copiar como texto, pasa a texto
     legible con símbolos (v = d/t, ΔT = T₂ − T₁).
   No guarda nada. Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.lpLib !== "function") return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);

  /* $$…$$, \[…\], \(…\) y $…$ (pegado a los signos y sin un número justo después del cierre) */
  const RE = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|(^|[^\\$])\$(?=[^\s$])((?:[^$\n\\]|\\.)*?[^\s$\\])\$(?![\d$])/g;
  const tiene = t => { RE.lastIndex = 0; return RE.test(t); };
  window.lpTieneFormula = t => tiene(String(t || ""));

  /* ---------- en pantalla ---------- */
  const DONDE = "#doc, #grande-in, #aula-panel .mom, #aula-lib-doc, #lp-prac-c, #lp-ppal-c, #pq-list, #lp-fx-prev, #lp-arr-lista, .pi-q, .lp-rt-en, .bc-txt, .bc-tit, .bc-ck, .ia-t, #sv-g-t, .sv-tx, .crr-e, .dvm-p, .dvm-d, #cmp-doc";
  const SALTEAR = "script,style,textarea,input,select,option,code,pre,.katex,[contenteditable='true']";
  function partes(t){
    const out = []; let i = 0, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(t))){
      const pre = m[4] || "";
      const ini = m.index + pre.length;
      if (ini > i) out.push({tx: t.slice(i, ini)});
      if (m[1] != null) out.push({tex: m[1], bloque: true});
      else if (m[2] != null) out.push({tex: m[2], bloque: true});
      else if (m[3] != null) out.push({tex: m[3], bloque: false});
      else out.push({tex: m[5], bloque: false});
      i = RE.lastIndex;
    }
    if (i < t.length) out.push({tx: t.slice(i)});
    return out;
  }
  function armar(tex, bloque){
    try { return window.katex.renderToString(tex, {displayMode: bloque, throwOnError: false, output: "htmlAndMathml", strict: "ignore", trust: false, maxSize: 20, maxExpand: 200}); }
    catch (e) { return esc(tex); }
  }
  function textos(raiz){
    const L = [], w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {acceptNode: n => {
      if (!n.nodeValue || n.nodeValue.indexOf("$") < 0 && n.nodeValue.indexOf("\\") < 0) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement; if (!p || p.closest(SALTEAR)) return NodeFilter.FILTER_REJECT;
      return tiene(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }});
    while (w.nextNode()) L.push(w.currentNode);
    return L;
  }
  function pintarEn(raiz){
    const L = textos(raiz); if (!L.length) return false;
    if (!window.lpLibLista("katex")){ window.lpLib("katex").then(() => pintarEn(raiz)).catch(() => {}); return true; }
    L.forEach(n => {
      if (!n.parentNode) return;
      const f = document.createDocumentFragment();
      partes(n.nodeValue).forEach(p => {
        if (p.tx != null){ f.appendChild(document.createTextNode(p.tx)); return; }
        const s = document.createElement("span");
        s.className = "lp-fx" + (p.bloque ? " bloque" : "");
        s.innerHTML = armar(p.tex, p.bloque);
        f.appendChild(s);
      });
      n.parentNode.replaceChild(f, n);
    });
    return true;
  }
  let pend = false;
  function revisar(){
    pend = false;
    document.querySelectorAll(DONDE).forEach(el => { try { pintarEn(el); } catch (e) {} });
  }
  const pedir = () => { if (pend) return; pend = true; requestAnimationFrame(revisar); };
  new MutationObserver(ms => {
    if (pend) return;
    const vistos = new Set();
    for (const m of ms){
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!t || vistos.has(t)) continue;
      vistos.add(t);
      if (t && (t.closest(DONDE) || (t.querySelector && t.querySelector(DONDE)))){ pedir(); return; }
    }
  }).observe(document.body, {childList: true, subtree: true, characterData: true});
  pedir();

  /* ---------- vista previa al escribir una pregunta ---------- */
  function vistaPrevia(){
    const ta = $id("pq-e"); if (!ta) return;
    let pv = $id("lp-fx-prev");
    if (!pv){
      ta.insertAdjacentHTML("afterend", `<small class="hint lp-fx-ayuda">Para una fórmula, escribila entre signos $, por ejemplo $v = \\frac{d}{t}$ o $E = m \\cdot c^2$.</small><div id="lp-fx-prev" class="lp-fx-prev" aria-live="polite" hidden></div>`);
      pv = $id("lp-fx-prev");
      ta.addEventListener("input", vistaPrevia);
    }
    const t = ta.value;
    if (!tiene(t)){ pv.hidden = true; pv.textContent = ""; return; }
    pv.hidden = false;
    pv.innerHTML = `<span class="lp-fx-lbl">Vista previa</span><span class="lp-fx-txt"></span>`;
    pv.querySelector(".lp-fx-txt").textContent = t;
  }
  vistaPrevia();
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#btn-preg")) setTimeout(vistaPrevia, 60); }, true);
  document.addEventListener("input", e => { if (e.target && e.target.id === "pq-e") vistaPrevia(); });

  /* ---------- Word, PDF y texto: la fórmula como texto legible ---------- */
  const GRIEGO = {alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η", theta: "θ", vartheta: "ϑ", iota: "ι", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", upsilon: "υ", phi: "φ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
    Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω"};
  const SIMB = {cdot: "·", times: "×", div: "÷", pm: "±", mp: "∓", leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", ne: "≠", approx: "≈", sim: "∼", equiv: "≡", propto: "∝", infty: "∞", to: "→", rightarrow: "→", Rightarrow: "⇒", leftarrow: "←", leftrightarrow: "↔", Leftrightarrow: "⇔",
    degree: "°", circ: "°", partial: "∂", nabla: "∇", sum: "Σ", int: "∫", in: "∈", notin: "∉", cup: "∪", cap: "∩", subset: "⊂", forall: "∀", exists: "∃", angle: "∠", perp: "⊥", parallel: "∥", ldots: "…", cdots: "⋯", dots: "…", hbar: "ħ", ell: "ℓ", prime: "′", "%": "%", ",": " ", ";": " ", ":": " ", "!": "", quad: " ", qquad: "  ", " ": " ",
    sin: "sen", sen: "sen", cos: "cos", tan: "tg", tg: "tg", log: "log", ln: "ln", lim: "lím", max: "máx", min: "mín", left: "", right: "", displaystyle: "", vec: ""};
  /* los operadores llevan un espacio a cada lado, aunque en LaTeX se escriban pegados */
  const OPER = new Set(["cdot", "times", "div", "pm", "mp", "leq", "le", "geq", "ge", "neq", "ne", "approx", "equiv", "propto", "to", "rightarrow", "Rightarrow", "leftarrow", "leftrightarrow", "Leftrightarrow", "in", "notin", "cup", "cap", "subset"]);
  const SUP = {"0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "−": "⁻", "=": "⁼", "(": "⁽", ")": "⁾", n: "ⁿ", i: "ⁱ", x: "ˣ", "°": "°"};
  const SUB = {"0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋", "−": "₋", "=": "₌", "(": "₍", ")": "₎",
    a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ"};
  const FRAC = {"1/2": "½", "1/3": "⅓", "2/3": "⅔", "1/4": "¼", "3/4": "¾", "1/5": "⅕", "1/8": "⅛"};
  /* lee un argumento: {…} o un solo carácter o comando */
  function arg(s, i){
    while (s[i] === " ") i++;
    if (s[i] === "{"){ let d = 1, j = i + 1; while (j < s.length && d){ if (s[j] === "{") d++; else if (s[j] === "}") d--; j++; } return [s.slice(i + 1, j - 1), j]; }
    if (s[i] === "\\"){ const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); return [m ? m[0] : "\\", i + (m ? m[0].length : 1)]; }
    return [s[i] || "", i + 1];
  }
  const simple = t => /^[\p{L}\p{N}.,°′]+$/u.test(t) || [...t].length <= 1;
  function indice(t, mapa, marca){
    const r = [...t].map(c => mapa[c]);
    return r.every(Boolean) ? r.join("") : (simple(t) ? marca + t : marca + "(" + t + ")");
  }
  function plano(tex){
    let s = String(tex), o = "", i = 0;
    while (i < s.length){
      const c = s[i];
      if (c === "\\"){
        const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)), cmd = m ? m[1] : "";
        i += m ? m[0].length : 1;
        /* como en LaTeX, el espacio después de un comando de letras no cuenta */
        if (/^[a-zA-Z]/.test(cmd)) while (s[i] === " ") i++;
        if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac"){
          let a, b; [a, i] = arg(s, i); [b, i] = arg(s, i);
          a = plano(a).trim(); b = plano(b).trim();
          o += FRAC[a + "/" + b] || `${simple(a) ? a : "(" + a + ")"}/${simple(b) ? b : "(" + b + ")"}`;
        } else if (cmd === "sqrt"){
          let a; [a, i] = arg(s, i); a = plano(a).trim();
          o += simple(a) ? "√" + a : "√(" + a + ")";
        } else if (/^(text|mathrm|mathbf|mathit|textrm|textbf|operatorname|mbox|vec|overline|bar|hat|dot)$/.test(cmd)){
          let a; [a, i] = arg(s, i); o += plano(a);
        } else if (GRIEGO[cmd]) o += GRIEGO[cmd];
        else if (OPER.has(cmd)) o += " " + SIMB[cmd] + " ";
        else if (SIMB[cmd] != null) o += SIMB[cmd];
        else o += cmd;
      } else if (c === "^" || c === "_"){
        let a; [a, i] = arg(s, i + 1); a = plano(a).trim();
        if (c === "^" && (a === "\\circ" || a === "°" || a === "∘")){ o += "°"; while (s[i] === " ") i++; }
        else o += indice(a, c === "^" ? SUP : SUB, c);
      } else if (c === "{" || c === "}") i++;
      else if (c === "-"){ o += "−"; i++; }
      else if (c === "*"){ o += "·"; i++; }
      else { o += c; i++; }
    }
    return o.replace(/ {2,}/g, " ");
  }
  /* los signos de relación y de suma llevan un espacio a cada lado: «α + β = 90°» */
  const legible = tex => plano(tex).replace(/ *([=+±≈≤≥≠]) */g, " $1 ").replace(/\s+/g, " ").trim();
  function aTexto(t){
    if (typeof t !== "string" || (t.indexOf("$") < 0 && t.indexOf("\\") < 0) || !tiene(t)) return t;
    return partes(t).map(p => p.tx != null ? p.tx : legible(p.tex)).join("");
  }
  window.lpFormulaTexto = aTexto;
  function convertir(x, prof){
    if ((prof = prof || 0) > 12 || x == null) return x;
    if (typeof x === "string") return aTexto(x);
    if (Array.isArray(x)) return x.map(y => convertir(y, prof + 1));
    if (typeof x === "object" && Object.getPrototypeOf(x) === Object.prototype){
      const o = {}; for (const k in x) o[k] = convertir(x[k], prof + 1); return o;
    }
    return x;
  }
  const modelo = M => M || (typeof modeloActual === "function" ? modeloActual() : M);

  /* ---------- Word y PDF: la fórmula escrita sola en su renglón va como imagen ----------
     En la secuencia (inicio, desarrollo y cierre), un renglón que es solo una fórmula ($$…$$ o $…$) se dibuja con el
     mismo dibujante de «Fórmula como imagen» y se agrega como figura de ese momento; en el texto queda «Ver la
     fórmula en la figura N». Las fórmulas dentro de una oración siguen como texto legible. */
  const SOLA = /^(\s*(?:[-•·*]\s+)?)(?:\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$(?=[^\s$])([^$\n]*?[^\s$\\])\$)\s*[.,;]?\s*$/;
  const paraFx = tex => String(tex)
    .replace(/\\(?:text|mathrm|textrm|mbox|operatorname|mathbf|textbf|mathit)\s*\{([^{}]*)\}/g, "$1")
    .replace(/\^\s*\{?\s*\\(?:circ|degree)\s*\}?/g, "°")
    .replace(/\\(?:left|right)\s*(\\[{}]|[()[\]|.])/g, (m, b) => b === "." ? "" : b.replace("\\", ""))
    .replace(/\\(?:quad|qquad)\b|\\[,;:! ]/g, " ")
    .replace(/\\(displaystyle|sum|prod|int|infty|leq|le|geq|ge|neq|ne|approx|times|div|to|rightarrow|Rightarrow|degree|partial|nabla|ldots|cdots|propto|equiv|sim)\b/g, (m, c) => c === "prod" ? "Π" : SIMB[c] != null ? SIMB[c] : m)
    .trim();
  function conImagenes(M){
    if (typeof fxImagen !== "function" || !M || !Array.isArray(M.secs)) return M;
    let hubo = false;
    const MOM = h => /^inicio/i.test(h) ? "inicio" : /^cierre/i.test(h) ? "cierre" : "desarrollo";
    /* fuera de la secuencia (libreto, guías): la fórmula se dibuja en el mismo lugar del renglón */
    const cortar = x => {
      const L = x.body.split("\n"), out = []; let act = [], n = 0;
      const cerrar = () => { if (act.length || !out.length) out.push({...x, h: out.length ? "" : x.h, body: act.join("\n"), lineas: 0}); act = []; };
      L.forEach(l => {
        const m = SOLA.exec(l); if (!m){ act.push(l); return; }
        const tex = m[2] || m[3] || m[4];
        try {
          const img = fxImagen(paraFx(tex), "Fórmula", "", "desarrollo");
          if (!img || !img.src){ act.push(l); return; }
          img.caption = "Fórmula"; img.alt = "Fórmula: " + legible(tex);
          cerrar(); out.push({h: "", figs: [{img, n: 0, lpFx: true}]}); n++;
        } catch (e) { act.push(l); }
      });
      if (act.length) cerrar();
      if (x.lineas) out.push({h: "", lineas: x.lineas});
      if (n) hubo = true;
      return n ? out : [x];
    };
    const secs = M.secs.map(sec => {
      if (sec && Array.isArray(sec.sub) && !sec.sub.some(x => x && Array.isArray(x.figs)))
        return {...sec, sub: sec.sub.reduce((a, x) => a.concat(x && typeof x.body === "string" && !("rubrica" in x) && tiene(x.body) ? cortar(x) : [x]), [])};
      if (!sec || !Array.isArray(sec.sub) || !sec.sub.some(x => x && Array.isArray(x.figs))) return sec;
      return {...sec, sub: sec.sub.map(x => {
        if (!x || !Array.isArray(x.figs) || typeof x.body !== "string" || !tiene(x.body)) return x;
        const figs = x.figs.slice();
        const body = x.body.split("\n").map(l => {
          const m = SOLA.exec(l); if (!m) return l;
          const tex = m[2] || m[3] || m[4];
          try {
            const img = fxImagen(paraFx(tex), "Fórmula", "", MOM(String(x.h || "")));
            if (!img || !img.src) return l;
            /* el pie dice solo «Fórmula»; la versión en texto queda como descripción para lectores de pantalla */
            img.caption = "Fórmula";
            img.alt = "Fórmula: " + legible(tex);
            const f = {img, n: 0, lpFx: true};
            figs.push(f); hubo = true;
            return {pre: m[1] || "", f};
          } catch (e) { return l; }
        });
        return {...x, figs, body};
      })};
    });
    if (!hubo) return M;
    /* las figuras se vuelven a numerar en el orden en que aparecen en el documento */
    let n = 0;
    const numerar = L => Array.isArray(L) ? L.map(f => f && f.img ? Object.assign(f.lpFx ? f : {...f}, {n: ++n}) : f) : L;
    secs.forEach((sec, i) => {
      if (!sec) return;
      const s2 = {...sec};
      if (Array.isArray(sec.figs)) s2.figs = numerar(sec.figs);
      if (Array.isArray(sec.sub)) s2.sub = sec.sub.map(x => {
        if (!x || !Array.isArray(x.figs)) return x;
        const y = {...x, figs: numerar(x.figs)};
        if (Array.isArray(x.body)) y.body = x.body.map(l => typeof l === "string" ? l : `${l.pre}Ver la fórmula en la figura ${l.f.n}.`).join("\n");
        return y;
      });
      secs[i] = s2;
    });
    return {...M, secs};
  }
  window.lpFormulasComoImagen = conImagenes;
  try { if (typeof pdfDe === "function"){ const o = pdfDe; pdfDe = function(M){ return o.call(this, convertir(conImagenes(modelo(M)))); }; } } catch (e) {}
  try { if (typeof docxArchivos === "function"){ const o = docxArchivos; docxArchivos = function(M){ return o.call(this, convertir(conImagenes(modelo(M)))); }; } } catch (e) {}
  try { if (typeof docText === "function"){ const o = docText; docText = function(M){ const r = o.call(this, M); return typeof r === "string" ? aTexto(r) : r; }; } } catch (e) {}

  if (!$id("lp-fx-css")){
    const s = document.createElement("style"); s.id = "lp-fx-css";
    s.textContent = `.lp-fx{display:inline-block;max-width:100%;overflow-x:auto;overflow-y:hidden;vertical-align:middle;padding:1px 0}
.lp-fx.bloque{display:block;text-align:center;margin:.3em 0}
.lp-fx .katex{font-size:1.08em;color:inherit}
.lp-fx-ayuda{display:block;margin-top:4px}
.lp-fx-prev{border:1px dashed var(--line);border-radius:8px;padding:6px 10px;margin-top:6px;background:var(--surface-2);overflow-wrap:anywhere}
.lp-fx-lbl{display:block;font-size:.75rem;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.04em}`;
    document.head.appendChild(s);
  }
})();
