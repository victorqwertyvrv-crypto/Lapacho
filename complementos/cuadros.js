/* Lapacho: cuadros y diagramas (desde la versión 210).
   Suma «Cuadros y diagramas» en Herramientas. Se elige el tipo, se escribe con renglones simples (o se trae de la
   planificación, o se le pide a la IA) y Lapacho lo dibuja para proyectar, bajar como imagen o llevar a Word y PDF:
   - Diagramas con Mermaid (lib/mermaid-…, licencia MIT): diagrama de flujo, línea de tiempo, diagrama de Venn,
     causa y efecto (espina de pescado), árbol y mapa conceptual con palabras de enlace.
   - Cuadros que arma Lapacho sin librería: sinóptico con llaves, comparativo o de doble entrada, cuadro T y
     cuadro SQA (qué sé, qué quiero saber, qué aprendí), con renglones vacíos para completar si se quiere.
   - Otros complementos suman tipos con window.lpCuadros.registrar: el cronograma (cuadros-cronograma.js) y la línea
     de tiempo a escala (cuadros-escala.js).
   Todo se arma en el teléfono y anda sin conexión. El pedido a la IA se copia, pasa por iaAnonimizar y se abre en
   otra pestaña, como «Pedidos a la IA»; se oculta con «Usar Lapacho sin IA». No guarda nada: lo escrito queda en
   la ventana mientras la app está abierta.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const listo = () => typeof window.lpLib === "function" && typeof window.lpAcceso === "function" && typeof abrirDialogo === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const v = id => { try { return typeof val === "function" ? String(val(id) || "").trim() : ""; } catch (e) { return ""; } };
  const sinIA = () => { try { return typeof leerPref === "function" && !!leerPref().iaOff; } catch (e) { return false; } };
  const texto = t => { try { return typeof window.lpFormulaTexto === "function" ? window.lpFormulaTexto(t) : t; } catch (e) { return t; } };
  const corto = (t, n) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t; };
  const sinTilde = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  const slug = t => sinTilde(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
  const SITIOS = [["claude", "Claude", "https://claude.ai/new"], ["gemini", "Gemini", "https://gemini.google.com/app"], ["chatgpt", "ChatGPT", "https://chatgpt.com/"]];
  const C = {tipo: "flujo", tit: "", txt: {}, vacias: 0, res: null};

  /* ---------- renglones ---------- */
  const renglones = txt => String(txt || "").replace(/\r/g, "").split("\n").map(l => {
    const m = /^([ \t]*)(?:[-*•·+]\s+|\d{1,2}[.)]\s+)?(.*)$/.exec(l.replace(/\t/g, "    "));
    return {n: m[1].length, t: m[2].replace(/\*\*/g, "").trim()};
  }).filter(x => x.t);
  /* una lista con sangrías a árbol: {t, hijos} */
  function arbol(tit, txt){
    const L = renglones(txt);
    let titulo = String(tit || "").trim();
    if (!titulo && L.length){ const min = Math.min(...L.map(x => x.n)); if (L.filter(x => x.n === min).length === 1 && L[0].n === min) titulo = L.shift().t; }
    const raiz = {t: titulo || "Tema", hijos: []}, pila = [{n: -1, nodo: raiz}];
    L.slice(0, 120).forEach(x => {
      while (pila.length > 1 && pila[pila.length - 1].n >= x.n) pila.pop();
      const nodo = {t: x.t.slice(0, 160), hijos: []};
      pila[pila.length - 1].nodo.hijos.push(nodo); pila.push({n: x.n, nodo});
    });
    return raiz;
  }
  /* columnas separadas por | */
  const celdas = l => l.split("|").map(x => x.trim());

  /* ---------- Mermaid ---------- */
  const partir = (t, n) => { const w = String(t).split(/\s+/); const out = []; let l = ""; w.forEach(p => { if (l && (l + " " + p).length > n){ out.push(l); l = p; } else l = l ? l + " " + p : p; }); if (l) out.push(l); return out; };
  const mq = (t, n = 24) => partir(texto(t).replace(/"/g, "”").replace(/[<>]/g, "").replace(/[{}[\]]/g, ""), n).join("<br/>");
  const plano = t => texto(t).replace(/"/g, "”").replace(/[<>{}[\]:;#]/g, " ").replace(/\s+/g, " ").trim();
  function mmFlujo(tit, txt){
    const L = renglones(txt).map(x => x.t);
    if (!L.length) return "";
    const nodos = [], aristas = [], idDe = {};
    const nuevo = (t, forma) => { const id = "n" + nodos.length; nodos.push({id, t, forma}); if (!idDe[sinTilde(t)]) idDe[sinTilde(t)] = id; return id; };
    let prev = null, dec = null;
    /* al cerrar una pregunta: el «No» nuevo se junta con el «Sí»; si no hubo «Sí», el paso siguiente sale de la pregunta */
    const cerrar = sig => {
      if (!dec) return;
      if (dec.no && dec.noNuevo && dec.si) aristas.push([dec.no, dec.si, ""]);
      if (!dec.si && sig){ aristas.push([dec.id, sig, "Sí"]); if (dec.no && dec.noNuevo) aristas.push([dec.no, sig, ""]); }
      dec = null;
    };
    for (const l of L){
      const rama = /^(s[ií]|no)\s*[:\-–]\s*(.+)$/i.exec(l);
      if (rama && dec){
        const si = /^s/i.test(rama[1]), t = rama[2].replace(/^(volver a|ir a)\s+/i, "");
        const ya = idDe[sinTilde(t)], id = ya || nuevo(t, "caja");
        aristas.push([dec.id, id, si ? "Sí" : "No"]);
        if (si){ dec.si = id; prev = id; } else { dec.no = id; dec.noNuevo = !ya; }
        continue;
      }
      const decide = /\?\s*$/.test(l);
      const id = nuevo(l, decide ? "rombo" : "caja");
      if (dec){ const d = dec; cerrar(id); if (d.si) aristas.push([d.si, id, ""]); }
      else if (prev) aristas.push([prev, id, ""]);
      prev = decide ? null : id;
      if (decide) dec = {id, si: null, no: null, noNuevo: false};
    }
    cerrar(null);
    if (nodos.length){ if (nodos[0].forma === "caja") nodos[0].forma = "inicio"; const u = nodos[nodos.length - 1]; if (u.forma === "caja") u.forma = "inicio"; }
    const forma = n => n.forma === "rombo" ? `${n.id}{"${mq(n.t, 20)}"}` : n.forma === "inicio" ? `${n.id}(["${mq(n.t)}"])` : `${n.id}["${mq(n.t)}"]`;
    const vistas = new Set();
    const ars = aristas.filter(([a, b2, e]) => { const k = a + ">" + b2; if (vistas.has(k)) return false; vistas.add(k); return true; });
    return ["flowchart TD", ...nodos.map(n => "  " + forma(n)), ...ars.map(([a, b2, e]) => `  ${a} -->${e ? `|"${e}"|` : ""} ${b2}`)].join("\n");
  }
  function mmTiempo(tit, txt){
    const L = renglones(txt).map(x => x.t);
    const out = ["timeline"]; if (tit) out.push(` title ${plano(tit)}`);
    let n = 0;
    L.forEach(l => {
      const sec = /^#+\s*(.+)$/.exec(l); if (sec){ out.push(` section ${plano(sec[1])}`); return; }
      const m = /^([^:]{1,40}):\s*(.+)$/.exec(l); if (!m) return;
      const hechos = m[2].split(/\s*;\s*/).map(plano).filter(Boolean);
      if (!hechos.length) return;
      out.push(`  ${plano(m[1])} : ${hechos.join(" : ")}`); n++;
    });
    return n ? out.join("\n") : "";
  }
  function mmVenn(tit, txt){
    const L = renglones(txt).map(x => x.t), sets = [], regiones = [];
    const setDe = nom => { const k = sinTilde(nom); let s = sets.find(x => x.k === k); if (!s && sets.length < 3){ s = {k, nom: nom.trim(), id: "ABC"[sets.length], items: []}; sets.push(s); } return s; };
    L.forEach(l => {
      const m = /^([^:]{1,60}):\s*(.*)$/.exec(l); if (!m) return;
      const items = m[2].split(/\s*[,;]\s*/).map(x => x.trim()).filter(Boolean);
      const noms = m[1].split(/\s+(?:y|e|∩)\s+|\s*\+\s*/i).map(x => x.trim()).filter(Boolean);
      const ss = noms.map(setDe).filter(Boolean);
      if (!ss.length) return;
      if (ss.length === 1) ss[0].items.push(...items);
      else { const ids = [...new Set(ss.map(s => s.id))].sort(); let r = regiones.find(x => x.ids.join() === ids.join()); if (!r){ r = {ids, items: []}; regiones.push(r); } r.items.push(...items); }
    });
    if (sets.length < 2) return "";
    const out = ["venn-beta"]; if (tit) out.push(` title "${plano(tit)}"`);
    sets.forEach(s => { out.push(` set ${s.id}["${plano(s.nom)}"]`); s.items.slice(0, 8).forEach(i => out.push(`  text "${plano(i)}"`)); });
    regiones.forEach(r => { out.push(` union ${r.ids.join(",")}`); r.items.slice(0, 6).forEach(i => out.push(`  text "${plano(i)}"`)); });
    return out.join("\n");
  }
  function mmCausa(tit, txt){
    const L = renglones(txt); if (!L.length) return "";
    let efecto = String(tit || "").trim(), cuerpo = L;
    if (!efecto){ efecto = L[0].t; cuerpo = L.slice(1); }
    if (!cuerpo.length) return "";
    const min = Math.min(...cuerpo.map(x => x.n));
    const out = ["ishikawa-beta", " " + plano(efecto)];
    cuerpo.forEach(x => out.push((x.n === min ? "  " : "   ") + plano(x.t)));
    return out.join("\n");
  }
  function mmArbol(tit, txt){
    const r = arbol(tit, txt); if (!r.hijos.length) return "";
    const out = ["flowchart TD"]; let k = 0;
    const ir = (n, padre) => { const id = "a" + (k++); out.push(`  ${id}["${mq(n.t, 22)}"]`); if (padre) out.push(`  ${padre} --- ${id}`); n.hijos.forEach(h => ir(h, id)); };
    ir(r, null);
    out.push("  classDef raiz font-weight:bold"); out.push("  class a0 raiz");
    return out.join("\n");
  }
  function mmMapa(tit, txt){
    const L = renglones(txt).map(x => x.t), ids = {}, out = ["flowchart TD"]; let k = 0, n = 0;
    const id = t => { const s = sinTilde(t); if (!ids[s]){ ids[s] = "c" + (k++); out.push(`  ${ids[s]}(["${mq(t, 22)}"])`); } return ids[s]; };
    if (tit) id(tit);
    L.forEach(l => {
      const p = l.split(/\s*(?:-+>|→|=>)\s*/).map(x => x.trim()).filter(Boolean);
      if (p.length < 2) return;
      if (p.length === 2){ out.push(`  ${id(p[0])} --> ${id(p[1])}`); n++; return; }
      for (let i = 0; i + 2 < p.length; i += 2){ out.push(`  ${id(p[i])} -->|"${mq(p[i + 1], 18)}"| ${id(p[i + 2])}`); n++; }
    });
    return n ? out.join("\n") : "";
  }
  let mmId = 0;
  async function mermaidSVG(cod){
    await window.lpLib("mermaid");
    const M = window.mermaid;
    if (!M.lpListo){
      M.initialize({startOnLoad: false, securityLevel: "strict", theme: "base", htmlLabels: false, flowchart: {htmlLabels: false, curve: "basis"},
        themeVariables: {fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif", fontSize: "16px", primaryColor: "#e2eee8", primaryBorderColor: "#1f6b52", primaryTextColor: "#18211d", lineColor: "#3c4a43", secondaryColor: "#fbe3ef", tertiaryColor: "#e3eaf7", background: "#ffffff"}});
      M.lpListo = true;
    }
    const {svg} = await M.render("lp-cd-mm" + (++mmId), cod);
    const d = document.createElement("div"); d.innerHTML = svg;
    const s = d.querySelector("svg"); if (!s) throw new Error("sin dibujo");
    s.removeAttribute("height"); s.style.maxWidth = "100%"; s.style.height = "auto";
    return s;
  }

  /* ---------- cuadro sinóptico con llaves (SVG propio) ---------- */
  const SVGNS = "http://www.w3.org/2000/svg";
  function sinoptico(tit, txt){
    const r = arbol(tit, txt); if (!r.hijos.length) return null;
    const med = document.createElement("canvas").getContext("2d");
    const FS = 15, LH = 20, ANCHO = 190, GAP = 10, LL = 16;
    const lineas = (t, b) => { med.font = `${b ? 700 : 400} ${FS}px system-ui, sans-serif`; const out = []; let l = ""; String(texto(t)).split(/\s+/).forEach(w => { const p = l ? l + " " + w : w; if (l && med.measureText(p).width > ANCHO){ out.push(l); l = w; } else l = p; }); if (l) out.push(l); return out; };
    const prep = (n, nivel) => {
      n.L = lineas(n.t, nivel === 0); med.font = `${nivel === 0 ? 700 : 400} ${FS}px system-ui, sans-serif`;
      n.w = Math.max(...n.L.map(x => med.measureText(x).width)); n.th = n.L.length * LH; n.nivel = nivel;
      n.hijos.forEach(h => prep(h, nivel + 1));
      n.ch = n.hijos.length ? n.hijos.reduce((a, h) => a + h.h, 0) + GAP * (n.hijos.length - 1) : 0;
      n.h = Math.max(n.th, n.ch);
      n.colW = n.hijos.length ? Math.max(...n.hijos.map(h => h.tot)) : 0;
      n.tot = n.w + (n.hijos.length ? 8 + LL + 8 + n.colW : 0);
    };
    prep(r, 0);
    const pad = 16, W = Math.ceil(r.tot + pad * 2), H = Math.ceil(r.h + pad * 2);
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("xmlns", SVGNS); svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Cuadro sinóptico: " + r.t);
    const COLS = ["#1f6b52", "#d8579b", "#2f86d1", "#8a5cd1", "#e0602f"];
    const el = (tag, at) => { const e = document.createElementNS(SVGNS, tag); Object.entries(at).forEach(([k, x]) => e.setAttribute(k, x)); svg.appendChild(e); return e; };
    el("rect", {x: 0, y: 0, width: W, height: H, fill: "#fff"});
    const dibujar = (n, x, y) => {
      const ty = y + (n.h - n.th) / 2;
      const t = el("text", {x, y: ty + FS, "font-size": FS, "font-family": "system-ui, sans-serif", "font-weight": n.nivel === 0 ? 700 : 400, fill: "#18211d"});
      n.L.forEach((ln, i) => { const sp = document.createElementNS(SVGNS, "tspan"); sp.setAttribute("x", x); if (i) sp.setAttribute("dy", LH); sp.textContent = ln; t.appendChild(sp); });
      if (!n.hijos.length) return;
      const bx = x + n.w + 8, cy0 = y + (n.h - n.ch) / 2, cy1 = cy0 + n.ch, mid = (cy0 + cy1) / 2, k = LL;
      /* la llave: dos curvas que se juntan en el pico del medio */
      el("path", {d: `M ${bx + k} ${cy0} C ${bx + k / 2} ${cy0}, ${bx + k / 2} ${cy0 + 6}, ${bx + k / 2} ${cy0 + 12} L ${bx + k / 2} ${mid - 8} C ${bx + k / 2} ${mid - 2}, ${bx} ${mid}, ${bx} ${mid} C ${bx} ${mid}, ${bx + k / 2} ${mid + 2}, ${bx + k / 2} ${mid + 8} L ${bx + k / 2} ${cy1 - 12} C ${bx + k / 2} ${cy1 - 6}, ${bx + k / 2} ${cy1}, ${bx + k} ${cy1}`, fill: "none", stroke: COLS[n.nivel % COLS.length], "stroke-width": 2});
      let yy = cy0;
      n.hijos.forEach(h => { dibujar(h, bx + k + 8, yy); yy += h.h + GAP; });
    };
    dibujar(r, pad, pad);
    return svg;
  }

  /* ---------- tablas ---------- */
  function tablaDe(tipo, tit, txt){
    const L = renglones(txt).map(x => x.t);
    if (tipo === "sqa"){
      const col = {s: [], q: [], a: []};
      L.forEach(l => { const m = /^(s|q|a|sé|se|quiero|aprend\w*)\s*[:\-–]\s*(.+)$/i.exec(l); if (!m) return; const k = sinTilde(m[1])[0]; col[k === "s" ? "s" : k === "q" ? "q" : "a"].push(m[2]); });
      const n = Math.max(col.s.length, col.q.length, col.a.length);
      const rows = Array.from({length: n}, (_, i) => [col.s[i] || "", col.q[i] || "", col.a[i] || ""]);
      return {head: ["Lo que sé", "Lo que quiero saber", "Lo que aprendí"], rows, w: [3023, 3024, 3023]};
    }
    if (tipo === "cuadrot"){
      let head = ["Ventajas", "Desventajas"], rows = [];
      /* acá el + y el - dicen la columna, así que se leen los renglones sin quitar viñetas */
      String(txt || "").replace(/\r/g, "").split("\n").map(l => l.replace(/\*\*/g, "").trim()).filter(Boolean).forEach((l, i) => {
        if (i === 0 && l.includes("|") && !/^[+\-]/.test(l)){ head = celdas(l).slice(0, 2); while (head.length < 2) head.push(""); return; }
        if (/^\+\s*/.test(l)){ const r = rows.find(x => !x[0]); if (r) r[0] = l.replace(/^\+\s*/, ""); else rows.push([l.replace(/^\+\s*/, ""), ""]); return; }
        if (/^[−–]\s*|^-\s+/.test(l)){ const t = l.replace(/^[−–-]\s*/, ""); const r = rows.find(x => !x[1]); if (r) r[1] = t; else rows.push(["", t]); return; }
        const c = celdas(l); rows.push([c[0] || "", c[1] || ""]);
      });
      return {head, rows, w: [4535, 4535]};
    }
    /* comparativo o de doble entrada: primer renglón con los títulos de las columnas */
    if (!L.length || !L[0].includes("|")) return {error: "Escribí el primer renglón con los títulos de las columnas separados por una barra (|)."};
    const head = celdas(L[0]); if (head.length < 2) return {error: "Hacen falta al menos dos columnas."};
    const rows = L.slice(1).map(l => { const c = celdas(l); while (c.length < head.length) c.push(""); return c.slice(0, head.length); });
    const tot = 9070, w = head.map((_, i) => Math.floor(tot / head.length));
    return {head, rows, w};
  }
  function tablaHTML(T, vacias){
    const extra = Array.from({length: vacias || 0}, () => T.head.map(() => ""));
    return `<div class="lp-cd-tw"><table class="lp-cd-t"><thead><tr>${T.head.map(h => `<th scope="col">${esc(texto(h))}</th>`).join("")}</tr></thead><tbody>${T.rows.concat(extra).map(r => `<tr>${r.map((c, i) => i === 0 && C.tipo === "comparativo" ? `<th scope="row">${esc(texto(c))}</th>` : `<td>${esc(texto(c)) || "&nbsp;"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  /* ---------- tipos ---------- */
  const TIPOS = [];
  const registrar = t => { if (!TIPOS.some(x => x.id === t.id)) TIPOS.push(t); pintarTipos(); };
  const planTemaContenidos = () => {
    let tema = ""; try { tema = typeof temaVisible === "function" ? String(temaVisible() || "").trim() : v("tema"); } catch (e) { tema = v("tema"); }
    const cont = v("contenidos");
    if (!tema && !cont) return null;
    const items = cont.split(/\n|•|;|(?:\s-\s)/).map(x => x.replace(/^[\s\-–*]+/, "").trim()).filter(Boolean).slice(0, 30);
    const lineas = [];
    items.forEach(x => { const k = x.indexOf(":"); if (k > 0 && k < 60){ lineas.push(x.slice(0, k).trim()); x.slice(k + 1).split(/,\s*(?![^()]*\))/).map(y => y.replace(/[.]$/, "").trim()).filter(Boolean).slice(0, 8).forEach(y => lineas.push("  " + y)); } else lineas.push(x.replace(/[.]$/, "")); });
    return {tit: tema, txt: lineas.join("\n")};
  };
  const mermaidTipo = (id, nombre, grupo, conv, o) => Object.assign({id, nombre, grupo, dibujar: async (tit, txt) => { const cod = conv(tit, txt); if (!cod) return {error: o.vacio}; return {svg: await mermaidSVG(cod)}; }}, o);
  [
    mermaidTipo("flujo", "Diagrama de flujo", "Diagramas", mmFlujo, {
      ayuda: "Un paso por renglón. Si un paso es una pregunta (termina con ?), abajo escribí «Sí: …» y «No: …». Si la respuesta vuelve a un paso anterior, escribí ese paso igual.",
      ejemplo: "Leer el problema\nAnotar datos e incógnita\nElegir la fórmula\n¿Las unidades son las mismas?\nNo: Pasar a las mismas unidades\nSí: Reemplazar y calcular\nEscribir la respuesta con la unidad",
      vacio: "Escribí al menos un paso.", formato: "un paso por renglón; si un paso es una pregunta que termina con signo de pregunta, en los dos renglones siguientes escribí «Sí: paso» y «No: paso»",
    }),
    mermaidTipo("tiempo", "Línea de tiempo", "Tiempo", mmTiempo, {
      ayuda: "Un renglón por fecha: «fecha: hecho». Varios hechos de la misma fecha van separados por punto y coma. Un renglón que empieza con # abre una etapa.",
      ejemplo: "# Revolución\n1806: Invasiones inglesas\n1810: Revolución de Mayo; Primera Junta\n# Independencia\n1812: Batalla de Tucumán\n1816: Congreso de Tucumán; Declaración de la Independencia",
      vacio: "Escribí al menos un renglón «fecha: hecho».", formato: "un renglón por fecha con el formato «fecha: hecho» (si hay varios hechos de la misma fecha, separalos con punto y coma); podés agrupar en etapas con un renglón que empiece con #",
    }),
    mermaidTipo("venn", "Diagrama de Venn", "Diagramas", mmVenn, {
      ayuda: "Un renglón por conjunto: «Nombre: elemento, elemento». Lo que comparten: «Nombre y Nombre: elemento». Hasta tres conjuntos.",
      ejemplo: "Mamíferos: perro, gato, murciélago\nAcuáticos: tiburón, pulpo\nMamíferos y Acuáticos: ballena, delfín",
      vacio: "Escribí al menos dos conjuntos, uno por renglón: «Nombre: elemento, elemento».", formato: "un renglón por conjunto con el formato «Nombre: elemento, elemento» (dos o tres conjuntos) y, para lo que comparten, «Nombre y Nombre: elemento, elemento»",
    }),
    mermaidTipo("causa", "Causa y efecto", "Diagramas", mmCausa, {
      ayuda: "Arriba va el problema o efecto (o en el título). Después, cada categoría de causas en su renglón, con las causas debajo y dos espacios o un guion adelante.",
      ejemplo: "Contaminación del arroyo\nIndustria\n  - Desechos de los ingenios\n  - Efluentes sin tratar\nBarrio\n  - Basura en la orilla\n  - Desagües cloacales\nControl\n  - Pocos controles",
      vacio: "Escribí el problema y al menos una causa.", formato: "en el primer renglón el problema o efecto; después cada categoría de causas en su renglón y, debajo de cada una, sus causas empezando con un guion",
    }),
    mermaidTipo("arbol", "Árbol o cuadro jerárquico", "Cuadros", mmArbol, {
      ayuda: "Una idea por renglón. Para que una idea cuelgue de otra, empezala con dos espacios más o con un guion. Arriba va el título.",
      ejemplo: "Seres vivos\n  Animales\n    Vertebrados\n    Invertebrados\n  Plantas\n    Con flor\n    Sin flor\n  Hongos",
      vacio: "Escribí el título y al menos una idea debajo.", plan: planTemaContenidos, formato: "una lista con sangrías: el título en el primer renglón y, debajo, cada idea en su renglón con dos espacios más por cada nivel",
    }),
    mermaidTipo("mapa", "Mapa conceptual", "Diagramas", mmMapa, {
      ayuda: "Un renglón por relación: «concepto -> palabra de enlace -> concepto». Los conceptos que se repiten se unen solos.",
      ejemplo: "Materia -> está formada por -> partículas\nMateria -> se presenta en -> estados\nEstados -> pueden ser -> sólido\nEstados -> pueden ser -> líquido\nEstados -> pueden ser -> gaseoso\nPartículas -> se mueven más con -> el calor",
      vacio: "Escribí al menos una relación «concepto -> palabra de enlace -> concepto».",
      plan: () => { const p = planTemaContenidos(); if (!p) return null; const r = arbol(p.tit, p.txt); const L = []; const ir = (n) => n.hijos.forEach(h => { L.push(`${n.t} -> ${n === r ? "incluye" : "comprende"} -> ${h.t}`); ir(h); }); ir(r); return {tit: "", txt: L.slice(0, 30).join("\n")}; },
      formato: "un renglón por relación con el formato «concepto -> palabra de enlace -> concepto» (de 8 a 14 relaciones; los conceptos que se repiten tienen que estar escritos igual)",
    }),
    {id: "sinoptico", nombre: "Cuadro sinóptico con llaves", grupo: "Cuadros",
      ayuda: "Una idea por renglón. Para que una idea cuelgue de otra, empezala con dos espacios más o con un guion. Arriba va el título.",
      ejemplo: "Estados de la materia\n  Sólido\n    Forma propia\n    Volumen propio\n  Líquido\n    Toma la forma del recipiente\n    Volumen propio\n  Gaseoso\n    Ocupa todo el espacio",
      plan: planTemaContenidos, formato: "una lista con sangrías: el título en el primer renglón y, debajo, cada idea en su renglón con dos espacios más por cada nivel (hasta tres niveles)",
      dibujar: async (tit, txt) => { const s = sinoptico(tit, txt); return s ? {svg: s} : {error: "Escribí el título y al menos una idea debajo."}; }},
    {id: "comparativo", nombre: "Cuadro comparativo o de doble entrada", grupo: "Cuadros", tabla: true,
      ayuda: "El primer renglón tiene los títulos de las columnas separados por una barra (|). Cada renglón que sigue es una fila: primero lo que se compara y después cada casillero.",
      ejemplo: "Característica | Sólido | Líquido | Gaseoso\nForma | Propia | Del recipiente | Ocupa todo\nVolumen | Propio | Propio | Variable\nPartículas | Muy juntas | Juntas, se deslizan | Separadas",
      formato: "una tabla de texto: en el primer renglón los títulos de las columnas separados por una barra vertical (|), empezando por el criterio de comparación; en cada renglón siguiente, una fila con sus casilleros separados por |",
      dibujar: async (tit, txt) => { const T = tablaDe("comparativo", tit, txt); return T.error ? T : {tabla: T}; }},
    {id: "cuadrot", nombre: "Cuadro T", grupo: "Cuadros", tabla: true,
      ayuda: "Dos columnas. Arriba, los títulos separados por | (si no, van «Ventajas» y «Desventajas»). Después, los renglones con + van a la izquierda y los que empiezan con - a la derecha, o escribí «izquierda | derecha».",
      ejemplo: "A favor | En contra\n+ Da trabajo a muchas familias\n+ Mueve la economía de la provincia\n- La quema de caña contamina el aire\n- Usa mucha agua",
      formato: "en el primer renglón los títulos de las dos columnas separados por una barra vertical (|); después, cada idea de la columna izquierda en un renglón que empieza con + y cada idea de la derecha en un renglón que empieza con -",
      dibujar: async (tit, txt) => ({tabla: tablaDe("cuadrot", tit, txt)})},
    {id: "sqa", nombre: "Cuadro SQA", grupo: "Cuadros", tabla: true, vacias: true,
      ayuda: "Tres columnas: lo que sé (S), lo que quiero saber (Q) y lo que aprendí (A). Escribí «S: …», «Q: …» o «A: …» en cada renglón, o dejalo vacío y sumá renglones para que completen los estudiantes.",
      ejemplo: "S: El agua hierve a 100 °C\nQ: ¿Por qué en la montaña hierve antes?\nQ: ¿La sal cambia el punto de ebullición?",
      formato: "renglones que empiezan con «S:» (ideas que el grupo probablemente ya sabe) o «Q:» (preguntas que podrían querer saber); no completes la columna A, que es lo que aprenden al final",
      dibujar: async (tit, txt) => ({tabla: tablaDe("sqa", tit, txt)})}
  ].forEach(t => TIPOS.push(t));
  const tipo = () => TIPOS.find(t => t.id === C.tipo) || TIPOS[0];

  /* ---------- la ventana ---------- */
  function dialogo(){
    let d = $id("lp-cd");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib lp-cd-dlg"; d.id = "lp-cd"; d.setAttribute("aria-labelledby", "lp-cd-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-cd-t">Cuadros y diagramas</h2><button type="button" class="linkbtn" data-lpcd="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll">
        <div class="f"><label for="lp-cd-tipo">Tipo de cuadro</label><select id="lp-cd-tipo"></select></div>
        <p class="hint" id="lp-cd-ayuda"></p>
        <div class="f"><label for="lp-cd-tit">Título (si querés)</label><input id="lp-cd-tit" autocomplete="off"></div>
        <div class="f"><label for="lp-cd-txt">Contenido</label><textarea id="lp-cd-txt" rows="8" spellcheck="true"></textarea></div>
        <label class="lp-cd-vac" id="lp-cd-vac" hidden>Renglones vacíos para completar <select id="lp-cd-vacn">${[0, 3, 5, 8].map(n => `<option value="${n}">${n}</option>`).join("")}</select></label>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpcd="armar">Armar</button><button type="button" class="btn" data-lpcd="ejemplo">Ver un ejemplo</button><button type="button" class="btn" data-lpcd="plan" hidden>Traer de la planificación</button></div>
        <details class="lp-cd-ia" id="lp-cd-ia"><summary>Pedirle el contenido a la IA</summary>
          <p class="hint">Lapacho arma el pedido con el tema de tu planificación (o el título de arriba) y el formato de este cuadro, lo copia y abre la IA en otra pestaña. Pegalo, envialo y pegá la respuesta en «Contenido».</p>
          <div class="cur-bar">${SITIOS.map(s => `<button type="button" class="btn btn-sm" data-lpcd="ia" data-lpcds="${s[0]}">Abrir ${s[1]}</button>`).join("")}<button type="button" class="btn btn-sm" data-lpcd="ia" data-lpcds="">Solo copiar el pedido</button></div>
          <details><summary>Ver el pedido</summary><pre class="lp-cd-pre" id="lp-cd-pre"></pre></details>
          <p class="lp-cd-nota" id="lp-cd-iant" role="status"></p></details>
        <div id="lp-cd-notas" class="lp-cd-notas" role="status"></div>
        <div id="lp-cd-res"></div>
      </div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    $id("lp-cd-tipo").addEventListener("change", e => { guardarTexto(); C.tipo = e.target.value; C.res = null; volcar(); $id("lp-cd-res").innerHTML = ""; $id("lp-cd-notas").textContent = ""; });
    $id("lp-cd-tit").addEventListener("input", e => { C.tit = e.target.value; });
    $id("lp-cd-txt").addEventListener("input", e => { C.txt[C.tipo] = e.target.value; });
    $id("lp-cd-vacn").addEventListener("change", e => { C.vacias = +e.target.value || 0; if (C.res && C.res.tabla) armar(); });
    $id("lp-cd-ia").addEventListener("toggle", () => { $id("lp-cd-pre").textContent = anonimo(pedido()).texto; }, true);
    d.addEventListener("close", () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
    pintarTipos();
    return d;
  }
  function pintarTipos(){
    const S = $id("lp-cd-tipo"); if (!S) return;
    const grupos = [...new Set(TIPOS.map(t => t.grupo))];
    S.innerHTML = grupos.map(g => `<optgroup label="${esc(g)}">${TIPOS.filter(t => t.grupo === g).map(t => `<option value="${t.id}"${t.id === C.tipo ? " selected" : ""}>${esc(t.nombre)}</option>`).join("")}</optgroup>`).join("");
  }
  function guardarTexto(){ const t = $id("lp-cd-txt"); if (t) C.txt[C.tipo] = t.value; }
  function volcar(){
    const T = tipo();
    $id("lp-cd-tipo").value = T.id;
    $id("lp-cd-ayuda").textContent = T.ayuda || "";
    $id("lp-cd-tit").value = C.tit;
    const ta = $id("lp-cd-txt"); ta.value = C.txt[T.id] || ""; ta.placeholder = "Por ejemplo:\n" + (T.ejemplo || "");
    document.querySelector('[data-lpcd="plan"]').hidden = !T.plan;
    $id("lp-cd-vac").hidden = !T.vacias;
    $id("lp-cd-ia").hidden = sinIA() || !T.formato;
    $id("lp-cd-iant").textContent = "";
  }

  /* ---------- IA ---------- */
  function pedido(){
    const T = tipo();
    let materia = "", curso = "", tema = "";
    try { materia = typeof labelOf === "function" ? labelOf("materia") : ""; } catch (e) {}
    try { curso = v("curso") || (typeof anioSec === "function" ? anioSec(v("anio")) : ""); } catch (e) { curso = v("curso"); }
    try { tema = typeof temaVisible === "function" ? String(temaVisible() || "").trim() : v("tema"); } catch (e) { tema = v("tema"); }
    if (/elegí|seleccion/i.test(materia)) materia = "";
    const t = C.tit.trim() || tema;
    const sobre = [t && `el tema «${t}»`, materia && `de ${materia}`, curso && `para ${curso} de la escuela secundaria en Tucumán, Argentina`].filter(Boolean).join(" ") || "el tema que estoy dando en clase";
    const cont = corto(v("contenidos"), 600);
    return [
      `Soy docente de secundaria. Necesito el contenido de un ${T.nombre.toLowerCase()} sobre ${sobre}, para proyectar en clase.`,
      cont ? `Contenidos de la clase: ${cont}` : "",
      "",
      "Usá un español rioplatense claro, con frases cortas y adecuadas para la edad, y datos correctos.",
      `Respondé solo con el contenido, sin títulos, explicaciones ni formato de Markdown, en este formato: ${T.formato}.`,
      "",
      "Ejemplo del formato (con otro tema):",
      T.ejemplo || ""
    ].join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  function anonimo(t){ try { if (typeof iaAnonimizar === "function") return iaAnonimizar(t); } catch (e) {} return {texto: t, nombres: 0, salud: 0, otros: 0}; }
  function copiarYa(t){ let ok = true; try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(() => { try { copyTextFallback(t); } catch (e) {} }); else copyTextFallback(t); } catch (e) { try { copyTextFallback(t); } catch (e2) { ok = false; } } return ok; }
  function pedirIA(sitio){
    if (sinIA()) return;
    const a = anonimo(pedido()), ok = copiarYa(a.texto), nota = $id("lp-cd-iant");
    $id("lp-cd-pre").textContent = a.texto;
    const q = [];
    if (a.nombres) q.push(`${a.nombres} ${a.nombres === 1 ? "nombre" : "nombres"} de estudiantes`);
    if (a.salud) q.push(`${a.salud} ${a.salud === 1 ? "dato" : "datos"} de salud`);
    if (a.otros) q.push(`${a.otros} ${a.otros === 1 ? "dato personal" : "datos personales"}`);
    const quito = q.length ? `Antes de copiar, Lapacho quitó ${q.join(", ")}. ` : "";
    const s = SITIOS.find(x => x[0] === sitio);
    if (s){
      if (!navigator.onLine){ nota.textContent = `${quito}Sin conexión: el pedido quedó copiado para cuando tengas internet.`; return; }
      window.open(s[2], "_blank", "noopener");
      nota.textContent = `${quito}${ok ? `El pedido quedó copiado: en ${s[1]}, pegalo en el chat y envialo. Después copiá la respuesta y pegala en «Contenido».` : "No se pudo copiar: abrí «Ver el pedido» y copialo a mano."}`;
    } else nota.textContent = `${quito}${ok ? "Pedido copiado." : "No se pudo copiar: abrí «Ver el pedido» y copialo a mano."}`;
  }
  /* lo que se pega de la IA: sin bloques de código, negritas ni viñetas de Markdown */
  function limpiarPegado(t){
    return String(t || "").replace(/```[a-z]*\n?/gi, "").replace(/\*\*/g, "").replace(/^\s*#{2,}\s*/gm, "# ").replace(/\n{3,}/g, "\n\n").trim();
  }

  /* ---------- armar y mostrar ---------- */
  async function armar(){
    guardarTexto();
    const T = tipo(), R = $id("lp-cd-res"), N = $id("lp-cd-notas");
    const txt = C.txt[T.id] || "";
    if (!txt.trim()){ N.textContent = "Escribí el contenido, traelo de la planificación o tocá «Ver un ejemplo»."; R.innerHTML = ""; return; }
    N.textContent = ""; R.innerHTML = `<p class="hint">Armando…</p>`;
    let r;
    try { r = await T.dibujar(C.tit.trim(), txt, {vacias: C.vacias}); }
    catch (e) {
      const sinLib = /cargar|load/i.test(String(e && e.message));
      r = {error: sinLib ? "No se pudo cargar el dibujo. Conectate a internet una vez y volvé a probar." : "No pude armar el cuadro con lo escrito. Revisá el formato: tocá «Ver un ejemplo» para compararlo."};
    }
    if (!r || r.error){ R.innerHTML = ""; N.textContent = (r && r.error) || "No pude armar el cuadro."; C.res = null; return; }
    C.res = r;
    const tit = C.tit.trim();
    const cuerpo = r.tabla ? tablaHTML(r.tabla, T.vacias ? C.vacias : 0) : r.html ? "" : "";
    R.innerHTML = `<div class="lp-cd-panel" id="lp-cd-pantalla">${tit ? `<h3 class="lp-cd-h">${esc(texto(tit))}</h3>` : ""}<div class="lp-cd-dib" id="lp-cd-dib">${cuerpo}</div></div>
      <div class="cur-bar lp-cd-acc"><button type="button" class="btn btn-sm" data-lpcd="pantalla">Pantalla completa</button>${r.svg || r.png ? `<button type="button" class="btn btn-sm" data-lpcd="png">Descargar imagen</button>` : ""}<button type="button" class="btn btn-sm" data-lpcd="doc" data-lpcdf="docx">Word</button><button type="button" class="btn btn-sm" data-lpcd="doc" data-lpcdf="pdf">PDF</button></div>
      ${r.nota ? `<p class="hint">${esc(r.nota)}</p>` : ""}`;
    const D = $id("lp-cd-dib");
    if (r.svg){
      D.appendChild(r.svg);
      /* un dibujo ancho no se achica hasta no leerse: queda a un tamaño legible y el cuadro se corre de costado */
      const vb = (r.svg.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number), wn = vb.length === 4 ? vb[2] : 0, cw = D.clientWidth || 300;
      if (cw / wn < 0.55){ r.svg.style.maxWidth = "none"; r.svg.style.width = Math.round(wn * 0.55) + "px"; r.svg.dataset.ancho = "1"; }
    }
    if (r.nodo) D.appendChild(r.nodo);
    if (typeof r.montar === "function"){ try { await r.montar(D); } catch (e) {} }
  }

  /* ---------- imagen ---------- */
  async function svgAImagen(svg, maxLado){
    const copia = svg.cloneNode(true);
    copia.setAttribute("xmlns", SVGNS);
    let vb = (copia.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
    if (vb.length !== 4 || vb.some(x => !isFinite(x))){ const b = svg.getBBox(); vb = [b.x, b.y, b.width, b.height]; copia.setAttribute("viewBox", vb.join(" ")); }
    const k = Math.max(1, Math.min(4, (maxLado || 2400) / Math.max(vb[2], vb[3])));
    const w = Math.round(vb[2] * k), h = Math.round(vb[3] * k);
    copia.setAttribute("width", w); copia.setAttribute("height", h); copia.style.cssText = "";
    copia.querySelectorAll("foreignObject").forEach(fo => { const t = document.createElementNS(SVGNS, "text"); t.setAttribute("x", fo.getAttribute("x") || 0); t.setAttribute("y", (+fo.getAttribute("y") || 0) + 16); t.setAttribute("font-size", 15); t.textContent = fo.textContent; fo.replaceWith(t); });
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copia)], {type: "image/svg+xml"}));
    try {
      const img = await new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => mal(new Error("img")); i.src = url; });
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const ctx = cv.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
      return {cv, w, h};
    } finally { URL.revokeObjectURL(url); }
  }
  async function imagen(){
    const r = C.res; if (!r) return null;
    if (r.png) return await r.png();
    if (r.svg) return await svgAImagen(r.svg);
    return null;
  }
  const nombreArchivo = () => { const T = tipo(), s = slug(C.tit) || slug(T.nombre); return s; };
  async function png(){
    let I = null; try { I = await imagen(); } catch (e) {}
    if (!I){ aviso("No se pudo armar la imagen en este teléfono."); return; }
    I.cv.toBlob(b => { if (!b){ aviso("No se pudo armar la imagen en este teléfono."); return; } window.lpGuardar(nombreArchivo() + ".png", b, "Imagen descargada."); }, "image/png");
  }

  /* ---------- Word y PDF ---------- */
  async function documento(fmt){
    const T = tipo(), r = C.res; if (!r) return;
    let materia = ""; try { materia = typeof labelOf === "function" ? labelOf("materia") : ""; } catch (e) {}
    if (/elegí|seleccion/i.test(materia)) materia = "";
    const datos = [["Espacio curricular", materia], ["Curso", v("curso")]].filter(x => x[1]);
    const secs = [];
    if (r.tabla){
      const filas = r.tabla.rows.concat(Array.from({length: T.vacias ? C.vacias : 0}, () => r.tabla.head.map(() => "")));
      secs.push({h: T.nombre, tableOnly: true, table: {head: r.tabla.head.map(texto), w: r.tabla.w, rows: filas.map(f => f.map(c => texto(c)))}});
    } else {
      let I = null; try { I = await imagen(); } catch (e) {}
      if (!I){ aviso("No se pudo armar la imagen para el documento."); return; }
      const src = I.cv.toDataURL("image/png");
      secs.push({h: "", onlyFigs: true, figs: [{n: 1, img: {src, png: src, w: I.w, h: I.h, caption: C.tit.trim() || T.nombre, alt: `${T.nombre}${C.tit.trim() ? ": " + C.tit.trim() : ""}`}}]});
      if (r.filasDoc) secs.push({h: "Fechas", tableOnly: true, table: r.filasDoc});
    }
    const M = {inst: v("institucion"), titulo: C.tit.trim() ? texto(C.tit.trim()) : T.nombre, subtitulo: C.tit.trim() ? T.nombre : "", faltaSub: "", datos, secs, firmas: null};
    try {
      if (typeof bajarDoc === "function") await bajarDoc(M, nombreArchivo(), fmt, fmt === "pdf" ? "PDF descargado." : "Word descargado.");
      else throw new Error("sin bajarDoc");
    } catch (e) { aviso("No se pudo armar el documento."); }
  }

  function abrir(id){
    dialogo();
    if (id && TIPOS.some(t => t.id === id)) C.tipo = id;
    volcar();
    try { abrirDialogo("lp-cd"); } catch (e) { const d = $id("lp-cd"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }
  window.lpCuadros = {registrar, abrir, arbol, renglones, svgAImagen, armar, tipos: TIPOS};
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lpcd]"); if (!b) return;
    switch (b.dataset.lpcd){
      case "cerrar": try { cerrarDialogo("lp-cd"); } catch (err) { b.closest("dialog").close(); } return;
      case "armar": armar(); return;
      case "ejemplo": { const T = tipo(); C.txt[T.id] = T.ejemplo || ""; $id("lp-cd-txt").value = C.txt[T.id]; armar(); return; }
      case "plan": {
        const T = tipo(), p = T.plan && T.plan();
        if (!p || p.error){ aviso((p && p.error) || "Abrí una planificación con tema y contenidos para traerlos."); return; }
        if (p.tit && !C.tit.trim()){ C.tit = p.tit; $id("lp-cd-tit").value = p.tit; }
        C.txt[T.id] = p.txt; $id("lp-cd-txt").value = p.txt; armar(); return;
      }
      case "ia": pedirIA(b.dataset.lpcds); return;
      case "pantalla": window.lpPantalla($id("lp-cd-pantalla")); return;
      case "png": png(); return;
      case "doc": documento(b.dataset.lpcdf); return;
    }
  });
  document.addEventListener("paste", e => {
    if (e.target.id !== "lp-cd-txt") return;
    const t = (e.clipboardData || window.clipboardData).getData("text");
    if (!/```|\*\*|^\s*#{2,}/m.test(t)) return;
    e.preventDefault();
    const ta = e.target, a = ta.selectionStart, z = ta.selectionEnd, limpio = limpiarPegado(t);
    ta.value = ta.value.slice(0, a) + limpio + ta.value.slice(z); C.txt[C.tipo] = ta.value;
  });

  if (!$id("lp-cd-css")){
    const s = document.createElement("style"); s.id = "lp-cd-css";
    s.textContent = `dialog.lp-cd-dlg{width:min(980px,100vw - 16px);max-height:96vh}
#lp-cd textarea,#lp-cd input,#lp-cd select{width:100%}
.lp-cd-vac{display:flex;align-items:center;gap:8px;font-size:14px;margin:4px 0 8px}.lp-cd-vac select{width:auto!important}
.lp-cd-ia{margin:10px 0}.lp-cd-ia>summary{cursor:pointer;color:var(--accent);font-weight:700;padding:6px 0;min-height:32px}
.lp-cd-ia .cur-bar .btn{white-space:normal;max-width:100%}.lp-cd-ia details summary{cursor:pointer;color:var(--muted);font-size:.9rem;padding:4px 0}
.lp-cd-pre{font-family:inherit;white-space:pre-wrap;overflow-wrap:anywhere;font-size:.85rem;background:var(--surface-2);border:1px solid var(--line);border-radius:8px;padding:8px;max-height:30vh;overflow:auto;margin:4px 0}
.lp-cd-nota{color:var(--accent);font-weight:600;margin:4px 0;overflow-wrap:anywhere}.lp-cd-nota:empty{display:none}
.lp-cd-notas{color:var(--warn);font-weight:600;margin-top:8px}.lp-cd-notas:empty{display:none}
.lp-cd-panel{border:1px solid var(--line);border-radius:var(--radius);background:#fff;color:#18211d;margin-top:10px;padding:12px;overflow:auto;max-height:70vh}
.lp-cd-panel:fullscreen{max-height:none;border:0;border-radius:0;padding:3vw;display:flex;flex-direction:column}
.lp-cd-panel:fullscreen .lp-cd-dib{flex:1;display:flex;align-items:center;justify-content:center}
.lp-cd-panel:fullscreen .lp-cd-dib>svg{width:100%!important;height:100%!important;max-width:none!important;max-height:calc(100vh - 12vh)}
.lp-cd-dib>svg[data-ancho]{display:block}.lp-cd-panel:has(svg[data-ancho]) .lp-cd-dib{text-align:left}
.lp-cd-h{margin:0 0 8px;font-size:18px;color:#18211d;text-align:center}
.lp-cd-panel:fullscreen .lp-cd-h{font-size:3.2vw}
.lp-cd-dib{text-align:center}.lp-cd-dib>svg{display:inline-block;max-width:100%;height:auto}
.lp-cd-tw{overflow-x:auto}.lp-cd-t{border-collapse:collapse;width:100%;font-size:15px;text-align:left;color:#18211d}
.lp-cd-t th,.lp-cd-t td{border:1px solid #9aa6a0;padding:8px 10px;vertical-align:top;overflow-wrap:anywhere;min-width:90px}
.lp-cd-t thead th{background:#e2eee8;font-weight:700}.lp-cd-t tbody th{background:#f5f7f6;font-weight:600}
.lp-cd-t td{height:2.2em}
.lp-cd-panel:fullscreen .lp-cd-t{font-size:clamp(16px,2.2vw,30px)}
.lp-cd-acc{margin-top:6px}`;
    document.head.appendChild(s);
  }

  window.lpAcceso({id: "btn-cuadros", nombre: "Cuadros y diagramas", sub: "Sinóptico, comparativo, flujo, Venn, línea de tiempo y más", refs: ["btn-mapamental", "btn-carteles", "btn-actos"], junto: "btn-mapamental", abrir: () => abrir(),
    ruta: {id: "cuadros", d: "Arma cuadros sinópticos, comparativos, de doble entrada, cuadros T y SQA, diagramas de flujo, de Venn, de causa y efecto, mapas conceptuales y líneas de tiempo.", p: [[/cuadro (sinoptico|comparativo|de doble entrada|t\b|sqa|kwl)|cuadros?|diagrama( de (flujo|venn|causa|arbol))?|espina de pescado|ishikawa|linea de tiempo|mapa conceptual|organizador(es)? grafico|venn|flujograma|cronologia/, 6]]}});
})();
