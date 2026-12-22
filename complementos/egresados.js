/* Lapacho: acto de egresados de la escuela secundaria (desde la versión 152 aligerada).
   Suma «Acto de egresados» en Herramientas, junto a «Actos y efemérides», y un acceso dentro de esa ventana.
   La ventana tiene cinco partes:
   - Datos: escuela, promoción, fecha, hora, lugar, ensayo, quién conduce, quién habla y quiénes portan las banderas.
   - Egresados: la nómina por curso (se pega o se trae de «Mi curso»), ordenada y con menciones.
   - Orden: los momentos del acto, que se prenden, se apagan y se reordenan, con el texto de la locución de cada uno.
   - Tareas: lo que hay que preparar antes, agrupado por cuándo conviene hacerlo.
   - Documentos: guion para la locución, nómina para la entrega de diplomas, lista de tareas e invitación.
   Lo que se refiere al Himno y a las banderas sale de normas oficiales, citadas en «De dónde sale el protocolo».
   El orden del acto es una propuesta: cada escuela lo acuerda con su dirección.
   Los datos quedan solo en este dispositivo (planificador-egresados-v1) y entran en la copia de seguridad.
   Si hay PIN, lo pide al abrir, porque la nómina tiene nombres de estudiantes.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. Si la app cambia y no
   encuentra lo que usa (abrirDialogo, bajarDoc…), no muestra el acceso. */
(function(){
  "use strict";
  const CLAVE = "planificador-egresados-v1";
  const listo = () => typeof abrirDialogo === "function" && typeof cerrarDialogo === "function" && typeof bajarDoc === "function" && document.getElementById("btn-actos");
  if (!listo()) return;
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const inst = () => { try { return typeof val === "function" ? (val("institucion") || "") : ""; } catch (e) { return ""; } };

  /* ---------- fuentes oficiales ---------- */
  const FUENTES = [
    ["Himno Nacional: letra y música", "El Decreto 10.302/1944 fija la letra oficial (art. 6) y establece que la versión musical de Juan P. Esnaola es la única autorizada para actos oficiales y ceremonias públicas y privadas (art. 7).", "https://www.argentina.gob.ar/normativa/nacional/norma-59311/texto"],
    ["Himno Nacional: qué estrofas se cantan", "Según el Ministerio del Interior, un decreto de 1900 dispuso que en actos oficiales, escuelas y colegios se canten solo la primera y la última cuarteta y el coro.", "https://www.argentina.gob.ar/interior/asuntos-politicos-e-institucionales/simbolos-nacionales"],
    ["Bandera Nacional de Ceremonia", "El Decreto 1650/2010 regula las características de la Bandera Oficial de la Nación; la de ceremonia se rige por la norma IRAM-DEF D 7679 (Ministerio del Interior, Símbolos nacionales).", "https://www.argentina.gob.ar/interior/asuntos-politicos-e-institucionales/simbolos-nacionales"],
    ["Bandera de la Provincia de Tucumán", "La Legislatura de Tucumán aprobó la bandera provincial el 13 de abril de 2010. El escudo provincial es de la Ley 1988.", "https://www.argentina.gob.ar/node/194289"],
    ["«Luna tucumana»", "La zamba de Atahualpa Yupanqui es Himno Cultural de la Provincia por la Ley 7375. Incluirla en el acto es opcional.", "https://www.argentina.gob.ar/node/194289"]
  ];

  /* ---------- momentos del acto ---------- */
  const saludo = h => { const n = parseInt(String(h || "").split(":")[0], 10); return isNaN(n) ? "Buenas tardes" : n < 12 ? "Buenos días" : n < 20 ? "Buenas tardes" : "Buenas noches"; };
  const o = (v, alt) => String(v || "").trim() || alt;
  /* «Escuela Media N.º 1» → «la Escuela Media N.º 1», para que la frase lea bien */
  const conArt = t => { t = String(t || "").trim(); const m = /^(escuela|colegio|instituto|liceo|centro)\b/i.exec(t); return m ? (/^escuela$/i.test(m[1]) ? "la " : "el ") + t : t; };
  const mayus = t => t ? t[0].toUpperCase() + t.slice(1) : t;
  const lista = t => String(t || "").split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const unir = L => L.length < 2 ? (L[0] || "") : L.slice(0, -1).join(", ") + " y " + L[L.length - 1];
  const MOMENTOS = [
    {k: "apertura", t: "Apertura", on: true, txt: d => `${saludo(d.hora)}. Les damos la bienvenida al acto de egresados de la promoción ${o(d.promo, "____")} de ${o(conArt(d.escuela), "nuestra escuela")}. Agradecemos la presencia de ${d.autoridades ? o(d.autoridades) + ", de " : ""}los docentes, del personal de la escuela y de las familias que hoy acompañan a los egresados.`},
    {k: "ingreso", t: "Ingreso de los egresados", on: true, txt: d => `Recibimos con un aplauso a los egresados de la promoción ${o(d.promo, "____")}.`},
    {k: "banderas", t: "Ingreso de las banderas de ceremonia", on: true, txt: d => `Invitamos a los presentes a ponerse de pie para recibir a las banderas de ceremonia.\nIngresa la Bandera Nacional, portada por ${o(d.abNac, "________")}${d.escNac ? `, con sus escoltas ${unir(lista(d.escNac.replace(/,\s*/g, "\n")))}` : ""}.\nIngresa la Bandera de la Provincia de Tucumán, portada por ${o(d.abTuc, "________")}${d.escTuc ? `, con sus escoltas ${unir(lista(d.escTuc.replace(/,\s*/g, "\n")))}` : ""}.`},
    {k: "himno", t: "Himno Nacional Argentino", on: true, txt: () => `Entonamos las estrofas del Himno Nacional Argentino.`},
    {k: "dire", t: "Palabras de la dirección", on: true, txt: d => `Tiene la palabra ${o(d.director, "la dirección de la escuela")}.`},
    {k: "traspaso", t: "Traspaso de las banderas", on: true, txt: d => `Llega el momento del traspaso de las banderas, que pasan a los estudiantes que las portarán el próximo año.\n${o(d.abNac, "________")} entrega la Bandera Nacional a ${o(d.recNac, "________")}.\n${o(d.abTuc, "________")} entrega la Bandera de la Provincia de Tucumán a ${o(d.recTuc, "________")}.${d.recEsc ? `\nLos acompañan como escoltas ${unir(lista(d.recEsc.replace(/,\s*/g, "\n")))}.` : ""}`},
    {k: "diplomas", t: "Entrega de diplomas", on: true, txt: d => `Comenzamos con la entrega de diplomas. A medida que los nombremos, les pedimos a los egresados que se acerquen al escenario.${d.entrega ? ` Entrega ${o(d.entrega)}.` : ""}`},
    {k: "menciones", t: "Menciones y reconocimientos", on: false, txt: () => `La escuela quiere reconocer a estudiantes de esta promoción por su trayectoria.`},
    {k: "palegr", t: "Palabras de los egresados", on: true, txt: d => `En representación de la promoción ${o(d.promo, "____")}, ${o(d.palEgr, "________")} nos dirige unas palabras.`},
    {k: "paldoc", t: "Palabras de un docente", on: true, txt: d => `Tiene la palabra ${o(d.palDoc, "________")}${d.padrino ? `, ${o(d.padrino)} de esta promoción` : ""}.`},
    {k: "artistico", t: "Número artístico", on: false, txt: d => `A continuación, ${o(d.artistico, "________")}.`},
    {k: "luna", t: "«Luna tucumana»", on: false, txt: () => `Escuchamos «Luna tucumana», de Atahualpa Yupanqui, Himno Cultural de la Provincia de Tucumán.`},
    {k: "retiro", t: "Retiro de las banderas de ceremonia", on: true, txt: () => `Les pedimos que se pongan de pie para despedir a las banderas de ceremonia.`},
    {k: "cierre", t: "Cierre", on: true, txt: d => `Así termina el acto de egresados de la promoción ${o(d.promo, "____")}. Gracias a las familias, a los docentes y a todo el personal de la escuela, que acompañaron a estos estudiantes. A los egresados, felicitaciones y que les vaya muy bien en lo que viene.`}
  ];
  const MOM = Object.fromEntries(MOMENTOS.map(m => [m.k, m]));

  const TAREAS = [
    ["Dos meses antes", [
      ["fecha", "Acordar con la dirección la fecha, la hora y el lugar del acto."],
      ["nomina", "Pedir a secretaría la nómina de egresados y revisar que nombres y apellidos estén escritos como en el DNI."],
      ["banderas", "Confirmar con la dirección quiénes portan las banderas, sus escoltas y quiénes las reciben en el traspaso."],
      ["diplomas", "Consultar con secretaría qué se entrega en el acto (diploma, certificado o constancia) y cuándo estará listo."]]],
    ["Un mes antes", [
      ["invit", "Enviar la invitación a las familias y a las autoridades."],
      ["sonido", "Reservar sonido, micrófonos, sillas y el espacio del acto."],
      ["palabras", "Acordar con los egresados quién habla en nombre de la promoción y pedir el texto con tiempo."],
      ["numero", "Definir el número artístico y quiénes participan."]]],
    ["Dos semanas antes", [
      ["ensayo", "Hacer el ensayo general con egresados, quienes portan las banderas y la locución."],
      ["himno", "Tener la grabación del Himno en la versión de Esnaola y probarla en el equipo de sonido."],
      ["foto", "Designar quién se ocupa del registro fotográfico."]]],
    ["La semana del acto", [
      ["revisar", "Revisar el estado de las banderas de ceremonia, las astas y los tahalíes."],
      ["imprimir", "Imprimir el guion para la locución y la nómina para la entrega."],
      ["lugares", "Reservar lugares para autoridades, egresados y familias."]]],
    ["El día del acto", [
      ["prueba", "Probar el sonido y los micrófonos antes de que llegue el público."],
      ["orden", "Ubicar a los egresados en el orden en que serán nombrados."],
      ["diplomas2", "Tener los diplomas ordenados igual que la nómina."]]]
  ];

  /* ---------- datos ---------- */
  const vacio = () => ({d: {escuela: "", promo: String(new Date().getFullYear()), fecha: "", hora: "", lugar: "", ensayo: "", locucion: "", director: "", autoridades: "", entrega: "", abNac: "", escNac: "", abTuc: "", escTuc: "", recNac: "", recTuc: "", recEsc: "", palEgr: "", palDoc: "", padrino: "", artistico: ""}, g: [{cur: "", nom: ""}], men: "", orden: MOMENTOS.map(m => ({k: m.k, on: m.on, txt: null})), hechas: {}});
  function leer(){
    let p = null;
    try { p = JSON.parse(localStorage.getItem(CLAVE) || "null"); } catch (e) { p = null; }
    const v = vacio();
    if (!p || typeof p !== "object") return v;
    const r = {d: Object.assign(v.d, p.d || {}), g: Array.isArray(p.g) && p.g.length ? p.g.map(x => ({cur: String(x.cur || ""), nom: String(x.nom || "")})) : v.g, men: String(p.men || ""), hechas: p.hechas && typeof p.hechas === "object" ? p.hechas : {}};
    const ord = Array.isArray(p.orden) ? p.orden.filter(x => x && MOM[x.k]) : [];
    MOMENTOS.forEach(m => { if (!ord.some(x => x.k === m.k)) ord.push({k: m.k, on: m.on, txt: null}); });
    r.orden = ord.map(x => ({k: x.k, on: !!x.on, txt: typeof x.txt === "string" ? x.txt : null}));
    return r;
  }
  let E = leer(), tab = "datos", tGuardar = 0;
  function guardar(){ clearTimeout(tGuardar); tGuardar = setTimeout(() => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) { aviso("No se pudo guardar en este dispositivo."); } }, 300); }
  const escuela = () => E.d.escuela.trim() || inst();
  const datosTxt = () => Object.assign({}, E.d, {escuela: escuela()});
  const texto = x => x.txt != null ? x.txt : MOM[x.k].txt(datosTxt());
  const grupos = () => E.g.map(g => ({cur: g.cur.trim(), nom: lista(g.nom)})).filter(g => g.nom.length || g.cur);
  const total = () => grupos().reduce((s, g) => s + g.nom.length, 0);
  const menciones = () => lista(E.men).map(l => { const m = l.split(/\s+[—–-]\s+|:\s+/); return m.length > 1 ? [m[0].trim(), m.slice(1).join(" - ").trim()] : [l, ""]; });
  function fechaLarga(iso){ if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return ""; try { return new Date(iso + "T12:00:00").toLocaleDateString("es-AR", {weekday: "long", day: "numeric", month: "long", year: "numeric"}); } catch (e) { return iso; } }
  function fechaCorta(iso){ const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; }

  /* ---------- estilo ---------- */
  const css = document.createElement("style");
  css.textContent = `
#lp-egr .lp-egr-fila{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:10px 0}
#lp-egr textarea{width:100%;min-height:96px;font:inherit;font-size:15px}
#lp-egr .lp-egr-mom{border:1px solid var(--line);border-radius:var(--radius-m,12px);background:var(--surface);padding:10px 12px;margin:10px 0}
#lp-egr .lp-egr-mom.apagado{opacity:.72}
#lp-egr .lp-egr-mom.apagado textarea{display:none}
#lp-egr .lp-egr-cab{display:flex;flex-wrap:nowrap;align-items:center;gap:6px 10px}
#lp-egr .lp-egr-cab label{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;flex:1 1 0;min-width:0;width:auto}
#lp-egr .lp-egr-cab .btn{flex:none}
#lp-egr .lp-egr-cab input[type=checkbox],#lp-egr .lp-egr-tarea input{width:20px;height:20px;flex:none;margin:0;accent-color:var(--accent)}
#lp-egr .lp-egr-cab .btn{min-width:44px;min-height:44px}
#lp-egr .lp-egr-mom textarea{min-height:84px;margin-top:6px}
#lp-egr .lp-egr-tarea{display:flex;align-items:flex-start;gap:10px;min-height:44px;padding:8px 0;border-bottom:1px solid var(--line);width:auto;font-weight:400}
#lp-egr .lp-egr-tarea input{margin-top:2px}
#lp-egr .lp-egr-tarea.hecha span{text-decoration:line-through;color:var(--muted)}
#lp-egr .lp-egr-grupo{border:1px solid var(--line);border-radius:var(--radius-m,12px);padding:10px 12px;margin:10px 0}
#lp-egr .lp-egr-doc{border:1px solid var(--line);border-radius:var(--radius-m,12px);padding:10px 12px;margin:10px 0}
#lp-egr .lp-egr-doc h3{margin:0 0 4px}
#lp-egr .lp-egr-doc .btn,#lp-egr .lp-egr-fila .btn{min-height:44px}
#lp-egr .lp-egr-fuentes li{margin:6px 0}
#lp-egr .lp-egr-fuentes a{overflow-wrap:anywhere}
#lp-egr h3{margin-top:18px}
#actos .lp-egr-acceso{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;border:1px solid var(--line);border-radius:var(--radius-m,12px);padding:10px 12px;margin:10px 0}
#actos .lp-egr-acceso p{margin:0;flex:1 1 200px}
#actos .lp-egr-acceso .btn{min-height:44px}`;
  document.head.appendChild(css);

  /* ---------- ventana ---------- */
  const PESTANAS = [["datos", "Datos"], ["egr", "Egresados"], ["orden", "Orden"], ["tareas", "Tareas"], ["docs", "Documentos"]];
  function dialogo(){
    let d = document.getElementById("lp-egr");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-egr"; d.setAttribute("aria-labelledby", "lp-egr-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-egr-t">Acto de egresados</h2><button type="button" class="linkbtn" data-egr="cerrar">Cerrar</button></div>
      <div class="seg tabs" role="group" aria-label="Sección">${PESTANAS.map(([k, t]) => `<button type="button" data-egr-tab="${k}" aria-pressed="${k === tab}">${t}</button>`).join("")}</div>
      <div id="lp-egr-panel"></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    d.addEventListener("click", clic);
    d.addEventListener("input", cambio);
    d.addEventListener("change", cambio);
    d.addEventListener("close", () => { const app = document.getElementById("app"), t = document.getElementById("toast"); if (app && t && d.contains(t)) app.appendChild(t); });
    return d;
  }

  const campo = (k, l, tipo, ayuda, full) => `<div class="f${full ? " full" : ""}"><label for="lp-egr-${k}">${l}</label>${tipo === "ta" ? `<textarea id="lp-egr-${k}" data-egr-d="${k}" rows="2">${esc(E.d[k])}</textarea>` : `<input id="lp-egr-${k}" data-egr-d="${k}" type="${tipo || "text"}" value="${esc(E.d[k])}"${tipo === "text" || !tipo ? ' autocomplete="off"' : ""}>`}${ayuda ? `<small class="hint">${ayuda}</small>` : ""}</div>`;

  function pintarDatos(){
    return `<p class="hint">Completá lo que ya sepas; lo que falte aparece con una línea para llenar a mano. Todo queda guardado solo en este dispositivo.</p>
      <div class="cfg-grid">
        ${campo("escuela", "Escuela", "text", inst() ? `Si lo dejás vacío, usa «${esc(inst())}».` : "", true)}
        ${campo("promo", "Promoción", "text")}
        ${campo("fecha", "Fecha del acto", "date")}
        ${campo("hora", "Hora", "time")}
        ${campo("lugar", "Lugar", "text")}
        ${campo("ensayo", "Fecha del ensayo general", "date")}
        ${campo("locucion", "Locución a cargo de", "text")}
        ${campo("director", "Habla por la dirección", "text", "Como se lo presenta. Por ejemplo: la directora, Prof. Marta López.")}
        ${campo("autoridades", "Autoridades invitadas", "text", "Por ejemplo: la supervisora de la zona.", true)}
        ${campo("entrega", "Quiénes entregan los diplomas", "text", "Por ejemplo: la dirección y los preceptores.", true)}
      </div>
      <h3>Banderas</h3>
      <p class="hint">Los nombres de quienes portan las banderas y sus escoltas los define la escuela. Escoltas separados por coma.</p>
      <div class="cfg-grid">
        ${campo("abNac", "Porta la Bandera Nacional", "text")}
        ${campo("escNac", "Escoltas de la Bandera Nacional", "text")}
        ${campo("abTuc", "Porta la Bandera de Tucumán", "text")}
        ${campo("escTuc", "Escoltas de la Bandera de Tucumán", "text")}
        ${campo("recNac", "Recibe la Bandera Nacional en el traspaso", "text")}
        ${campo("recTuc", "Recibe la Bandera de Tucumán en el traspaso", "text")}
        ${campo("recEsc", "Escoltas que asumen en el traspaso", "text", "", true)}
      </div>
      <h3>Palabras y número artístico</h3>
      <div class="cfg-grid">
        ${campo("palEgr", "Habla por los egresados", "text")}
        ${campo("palDoc", "Habla por los docentes", "text")}
        ${campo("padrino", "Rol de quien habla por los docentes", "text", "Por ejemplo: padrino, madrina o docente de la promoción.")}
        ${campo("artistico", "Número artístico", "text", "Por ejemplo: el coro de 5.º año interpreta una canción.")}
      </div>`;
  }

  function cursosApp(){ try { return typeof cdatos === "function" ? (cdatos().cursos || []) : []; } catch (e) { return []; } }
  function pintarEgr(){
    const C = cursosApp();
    return `<p class="hint">Un estudiante por línea, por curso o división. Conviene escribirlos con apellido y nombre, como figuran en el DNI y en la nómina de secretaría. ${total() ? `Hay <b>${total()}</b> egresados cargados.` : ""}</p>
      ${E.g.map((g, i) => `<div class="lp-egr-grupo"><div class="f"><label for="lp-egr-cur${i}">Curso o división</label><input id="lp-egr-cur${i}" data-egr-g="${i}" data-egr-gf="cur" value="${esc(g.cur)}" placeholder="Por ejemplo: 5.º A" autocomplete="off"></div>
        <div class="f"><label for="lp-egr-nom${i}">Egresados (${lista(g.nom).length})</label><textarea id="lp-egr-nom${i}" data-egr-g="${i}" data-egr-gf="nom" rows="6" placeholder="Apellido y nombre, uno por línea">${esc(g.nom)}</textarea></div>
        <div class="lp-egr-fila"><button type="button" class="btn btn-sm" data-egr="ordenar" data-i="${i}">Ordenar de la A a la Z</button>${C.length ? `<label class="sr-only" for="lp-egr-traer${i}">Traer la lista de un curso</label><select id="lp-egr-traer${i}" data-egr-traer="${i}"><option value="">Traer de Mi curso…</option>${C.map(c => `<option value="${esc(c.id)}">${esc(c.curso || "Curso sin nombre")}${c.materia && typeof nombreMateria === "function" ? " · " + esc(nombreMateria(c.materia)) : ""}</option>`).join("")}</select>` : ""}${E.g.length > 1 ? `<button type="button" class="linkbtn" data-egr="quitar" data-i="${i}">Quitar este curso</button>` : ""}</div></div>`).join("")}
      <div class="lp-egr-fila"><button type="button" class="btn btn-sm" data-egr="sumar">Sumar otro curso</button></div>
      <h3>Menciones</h3>
      <div class="f full"><label for="lp-egr-men">Una por línea: nombre, un guion y la mención</label><textarea id="lp-egr-men" data-egr-men="1" rows="3" placeholder="Pérez, Ana - Mejor promedio de la promoción">${esc(E.men)}</textarea><small class="hint">Se leen en el momento «Menciones y reconocimientos», si lo prendés en Orden.</small></div>`;
  }

  function pintarOrden(){
    const n = E.orden.length;
    return `<p class="hint">Es una propuesta de orden. Prendé o apagá cada momento, movelo y ajustá el texto de la locución; acordalo con la dirección, que define el ceremonial de la escuela.</p>
      ${E.orden.map((x, i) => { const m = MOM[x.k]; return `<div class="lp-egr-mom${x.on ? "" : " apagado"}"><div class="lp-egr-cab"><label><input type="checkbox" data-egr-on="${i}"${x.on ? " checked" : ""}> ${esc(m.t)}</label>
        <button type="button" class="btn btn-sm" data-egr="subir" data-i="${i}" aria-label="Subir «${esc(m.t)}»"${i === 0 ? " disabled" : ""}>↑</button><button type="button" class="btn btn-sm" data-egr="bajar" data-i="${i}" aria-label="Bajar «${esc(m.t)}»"${i === n - 1 ? " disabled" : ""}>↓</button></div>
        ${x.on ? `<label class="sr-only" for="lp-egr-txt${i}">Texto de la locución: ${esc(m.t)}</label><textarea id="lp-egr-txt${i}" data-egr-txt="${i}">${esc(texto(x))}</textarea>${x.txt != null ? `<button type="button" class="linkbtn" data-egr="sugerido" data-i="${i}">Volver al texto sugerido</button>` : ""}` : ""}</div>`; }).join("")}
      ${pintarFuentes()}`;
  }

  function pintarFuentes(){
    return `<details class="cur-sub lp-egr-fuentes"><summary>De dónde sale el protocolo</summary>
      <p class="hint">Lo que la app dice del Himno y de las banderas sale de estas fuentes oficiales. El resto del orden (aplausos, traspaso, palabras) es costumbre escolar: no encontramos una norma de Tucumán que lo fije, así que vale lo que acuerde la escuela.</p>
      <ul>${FUENTES.map(([t, d, u]) => `<li><b>${esc(t)}.</b> ${esc(d)} <a href="${u}" target="_blank" rel="noopener">Ver la fuente</a></li>`).join("")}</ul></details>`;
  }

  function pintarTareas(){
    const hechas = TAREAS.reduce((s, [, L]) => s + L.filter(([k]) => E.hechas[k]).length, 0), tot = TAREAS.reduce((s, [, L]) => s + L.length, 0);
    return `<p class="hint">${hechas} de ${tot} listas. Las fechas son orientativas: dependen de cuándo sea el acto.</p>
      ${TAREAS.map(([cuando, L]) => `<h3>${esc(cuando)}</h3>${L.map(([k, t]) => `<label class="lp-egr-tarea${E.hechas[k] ? " hecha" : ""}"><input type="checkbox" data-egr-tarea="${k}"${E.hechas[k] ? " checked" : ""}><span>${esc(t)}</span></label>`).join("")}`).join("")}
      <div class="lp-egr-fila"><button type="button" class="btn btn-sm" data-egr="agenda">Agregar el acto y el ensayo a la agenda</button></div>`;
  }

  function pintarDocs(){
    return `<p class="hint">Cada documento sale con los datos que cargaste. Lo que falte queda con una línea para completar.</p>
      ${[["guion", "Guion para la locución", "Los momentos prendidos, en orden, con su texto y la nómina por curso para leer en la entrega."],
         ["nomina", "Nómina para la entrega de diplomas", "Una tabla por curso con número, apellido y nombre, y una columna para marcar la entrega."],
         ["tareas", "Lista de tareas", "Lo que hay que preparar, con lo que ya marcaste como listo."]].map(([k, t, d]) => `<div class="lp-egr-doc"><h3>${t}</h3><p class="hint">${d}</p><div class="lp-egr-fila"><button type="button" class="btn btn-sm" data-egr="doc" data-doc="${k}" data-fmt="docx">Word</button><button type="button" class="btn btn-sm" data-egr="doc" data-doc="${k}" data-fmt="pdf">PDF</button></div></div>`).join("")}
      <div class="lp-egr-doc"><h3>Invitación para las familias</h3><p class="hint">Un texto breve para mandar por mensaje o pegar en el cuaderno de comunicados.</p>
        <label class="sr-only" for="lp-egr-inv">Texto de la invitación</label><textarea id="lp-egr-inv" readonly rows="4">${esc(invitacion())}</textarea>
        <div class="lp-egr-fila"><button type="button" class="btn btn-sm" data-egr="copiarinv">Copiar el texto</button></div></div>`;
  }

  function invitacion(){
    const d = E.d, f = fechaLarga(d.fecha);
    return `${mayus(o(conArt(escuela()), "la escuela"))} invita a las familias de los egresados de la promoción ${o(d.promo, "____")} al acto de egresados, que se hará ${f ? "el " + f : "el ____"}${d.hora ? ` a las ${d.hora}` : ""}${d.lugar ? `, en ${d.lugar.trim()}` : ""}. Los esperamos para acompañar a los estudiantes en el cierre de esta etapa.`;
  }

  function pintar(){
    const P = document.getElementById("lp-egr-panel"); if (!P) return;
    document.querySelectorAll("#lp-egr [data-egr-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.egrTab === tab)));
    P.innerHTML = tab === "datos" ? pintarDatos() : tab === "egr" ? pintarEgr() : tab === "orden" ? pintarOrden() : tab === "tareas" ? pintarTareas() : pintarDocs();
  }

  /* ---------- eventos ---------- */
  function cambio(e){
    const t = e.target;
    if (t.dataset.egrD){ E.d[t.dataset.egrD] = t.value; guardar(); return; }
    if (t.dataset.egrG != null && t.dataset.egrGf){
      const g = E.g[+t.dataset.egrG]; if (!g) return;
      g[t.dataset.egrGf] = t.value; guardar();
      if (t.dataset.egrGf === "nom"){ const l = t.closest(".lp-egr-grupo"); const lb = l && l.querySelector(`label[for="${esc(t.id)}"]`); if (lb) lb.textContent = `Egresados (${lista(t.value).length})`; }
      return;
    }
    if (t.dataset.egrMen){ E.men = t.value; guardar(); return; }
    if (t.dataset.egrTxt != null){ const x = E.orden[+t.dataset.egrTxt]; if (x){ x.txt = t.value; guardar(); if (e.type === "change") repintarConFoco(); } return; }
    if (e.type !== "change") return;
    if (t.dataset.egrOn != null){ const x = E.orden[+t.dataset.egrOn]; if (x){ x.on = t.checked; guardar(); repintarConFoco(`[data-egr-on="${t.dataset.egrOn}"]`); } return; }
    if (t.dataset.egrTarea){ E.hechas[t.dataset.egrTarea] = t.checked; if (!t.checked) delete E.hechas[t.dataset.egrTarea]; guardar(); repintarConFoco(`[data-egr-tarea="${t.dataset.egrTarea}"]`); return; }
    if (t.dataset.egrTraer != null && t.value){ traer(+t.dataset.egrTraer, t.value); return; }
  }
  function repintarConFoco(sel){
    const P = document.getElementById("lp-egr-panel"); const y = P ? P.closest(".lib-in") : null; const top = y ? y.scrollTop : 0;
    const act = document.activeElement, id = act && act.id;
    pintar(); if (y) y.scrollTop = top;
    const n = sel ? document.querySelector("#lp-egr " + sel) : id ? document.getElementById(id) : null;
    if (n) n.focus({preventScroll: true});
  }
  function traer(i, id){
    const c = cursosApp().find(x => String(x.id) === String(id)), g = E.g[i];
    if (!c || !g) return;
    const L = (typeof alumnosActivos === "function" ? alumnosActivos(c) : (c.alumnos || [])).map(a => a.n || "").filter(Boolean);
    if (!L.length){ aviso("Ese curso todavía no tiene estudiantes en la lista."); repintarConFoco(); return; }
    const ya = lista(g.nom), nuevos = L.filter(n => !ya.includes(n));
    g.nom = ya.concat(nuevos).join("\n");
    if (!g.cur.trim()) g.cur = c.curso || "";
    guardar(); repintarConFoco(`#lp-egr-nom${i}`);
    aviso(nuevos.length ? `Se sumaron ${nuevos.length} estudiantes de ${c.curso || "ese curso"}.` : "Esos estudiantes ya estaban en la lista.");
  }
  /* para «Ordenar arrastrando» (ordenar-arrastrando.js): mueve el momento i al lugar j */
  window.lpEgrMover = (i, j) => { if (i === j || i < 0 || j < 0 || i >= E.orden.length || j >= E.orden.length) return; const [x] = E.orden.splice(i, 1); E.orden.splice(j, 0, x); guardar(); repintarConFoco(`[data-egr-on="${j}"]`); };
  function mover(i, k){ const j = i + k; if (j < 0 || j >= E.orden.length) return; const [x] = E.orden.splice(i, 1); E.orden.splice(j, 0, x); guardar(); repintarConFoco(`[data-egr="${k < 0 ? "subir" : "bajar"}"][data-i="${j}"]`); const b = document.querySelector(`#lp-egr [data-egr="${k < 0 ? "subir" : "bajar"}"][data-i="${j}"]`); if (!b || b.disabled){ const c = document.querySelector(`#lp-egr [data-egr-on="${j}"]`); if (c) c.focus(); } }

  async function copiar(t){
    try { await navigator.clipboard.writeText(t); return true; }
    catch (e) { try { if (typeof copyTextFallback === "function"){ copyTextFallback(t); return true; } } catch (e2) {} return false; }
  }

  function agenda(){
    let c = null; try { c = typeof cursoSel === "function" ? cursoSel() : null; } catch (e) { c = null; }
    if (!c){ aviso("Primero creá un curso en «Mi curso» para tener agenda."); return; }
    if (!E.d.fecha){ aviso("Cargá la fecha del acto en Datos."); return; }
    c.agenda = c.agenda || [];
    const sumar = (f, t) => { if (!f || c.agenda.some(x => x.f === f && x.t === t)) return 0; c.agenda.push({id: typeof nuevoIdC === "function" ? nuevoIdC("g") : "g" + Date.now() + Math.random().toString(36).slice(2, 6), f, tipo: "acto", t}); return 1; };
    const n = sumar(E.d.fecha, `Acto de egresados${E.d.promo ? " · promoción " + E.d.promo.trim() : ""}`) + sumar(E.d.ensayo, "Ensayo del acto de egresados");
    try { if (typeof cguardar === "function") cguardar(); if (typeof renderTuDia === "function") renderTuDia(); } catch (e) {}
    aviso(n ? `Agregado a la agenda de ${c.curso || "tu curso"}.` : "Ya estaba en la agenda.");
  }

  /* ---------- documentos ---------- */
  function datosDoc(){ return [["Fecha", fechaCorta(E.d.fecha)], ["Hora", E.d.hora], ["Lugar", E.d.lugar.trim()], ["Locución", E.d.locucion.trim()]]; }
  function modeloGuion(){
    const G = grupos(), M = menciones();
    const secs = E.orden.filter(x => x.on).map((x, i) => {
      let body = texto(x).trim();
      if (x.k === "diplomas" && G.length) body += "\n\n" + G.map(g => `${g.cur ? `Egresados de ${g.cur}:` : "Egresados:"}\n${g.nom.map((n, j) => `${j + 1}. ${n}`).join("\n")}`).join("\n\n");
      if (x.k === "menciones" && M.length) body += "\n\n" + M.map(([n, m]) => `${n}${m ? ": " + m : ""}.`).join("\n");
      if (x.k === "himno") body += "\n\n(Se cantan la primera y la última cuarteta y el coro, en la versión de Juan P. Esnaola.)";
      return {h: `${i + 1}. ${MOM[x.k].t}`, body};
    });
    secs.push({h: "Fuentes sobre el Himno y las banderas", body: FUENTES.map(([t, d]) => `${t}. ${d}`).join("\n")});
    return {inst: escuela(), titulo: "Guion del acto de egresados", subtitulo: `Promoción ${o(E.d.promo, "____")}${E.d.fecha ? " · " + fechaLarga(E.d.fecha) : ""}`, faltaSub: "", datos: datosDoc(), secs, firmas: null};
  }
  function modeloNomina(){
    const G = grupos();
    const secs = G.length ? G.map(g => ({h: g.cur ? `Egresados de ${g.cur}` : "Egresados", tableOnly: true, table: {head: ["N.º", "Apellido y nombre", "Curso", "Entregado"], w: [900, 4800, 1900, 1470], rows: g.nom.map((n, j) => [String(j + 1), n, g.cur, ""])}})) : [{h: "Egresados", body: "", falta: "Cargar la nómina en «Egresados»"}];
    return {inst: escuela(), titulo: "Nómina para la entrega de diplomas", subtitulo: `Promoción ${o(E.d.promo, "____")} · ${total()} egresados`, faltaSub: "", datos: [["Fecha", fechaCorta(E.d.fecha)], ["Entregan", E.d.entrega.trim()]], secs, firmas: null};
  }
  function modeloTareas(){
    return {inst: escuela(), titulo: "Preparación del acto de egresados", subtitulo: `Promoción ${o(E.d.promo, "____")}`, faltaSub: "", datos: [["Fecha del acto", fechaCorta(E.d.fecha)], ["Ensayo general", fechaCorta(E.d.ensayo)], ["Lugar", E.d.lugar.trim()]],
      secs: [{h: "Tareas", tableOnly: true, table: {head: ["Cuándo", "Tarea", "Lista"], w: [2000, 5970, 1100], rows: TAREAS.flatMap(([cuando, L]) => L.map(([k, t]) => [cuando, t, E.hechas[k] ? "Sí" : ""]))}}], firmas: null};
  }
  function bajar(doc, fmt){
    const y = o(E.d.promo, String(new Date().getFullYear())).replace(/[^\w-]+/g, "");
    const [M, nom] = doc === "guion" ? [modeloGuion(), `guion-acto-egresados-${y}`] : doc === "nomina" ? [modeloNomina(), `nomina-egresados-${y}`] : [modeloTareas(), `tareas-acto-egresados-${y}`];
    try { bajarDoc(M, nom, fmt); } catch (e) { aviso("No se pudo armar el documento."); }
  }

  async function clic(e){
    const tb = e.target.closest("[data-egr-tab]");
    if (tb){ tab = tb.dataset.egrTab; pintar(); return; }
    const b = e.target.closest("[data-egr]"); if (!b) return;
    const i = +b.dataset.i;
    switch (b.dataset.egr){
      case "cerrar": try { cerrarDialogo("lp-egr"); } catch (err) { b.closest("dialog").close(); } return;
      case "sumar": E.g.push({cur: "", nom: ""}); guardar(); repintarConFoco(`#lp-egr-cur${E.g.length - 1}`); return;
      case "quitar": {
        const g = E.g[i]; if (!g) return;
        E.g.splice(i, 1); guardar(); pintar();
        try { toast(`Se quitó ${g.cur || "el curso"}.`, {label: "Deshacer", fn: () => { E.g.splice(i, 0, g); guardar(); pintar(); }}); } catch (err) { aviso(`Se quitó ${g.cur || "el curso"}.`); }
        return;
      }
      case "ordenar": { const g = E.g[i]; if (!g) return; g.nom = lista(g.nom).sort((a, c) => a.localeCompare(c, "es", {sensitivity: "base"})).join("\n"); guardar(); repintarConFoco(`#lp-egr-nom${i}`); aviso("Lista ordenada de la A a la Z."); return; }
      case "subir": mover(i, -1); return;
      case "bajar": mover(i, 1); return;
      case "sugerido": { const x = E.orden[i]; if (x){ x.txt = null; guardar(); repintarConFoco(`#lp-egr-txt${i}`); } return; }
      case "agenda": agenda(); return;
      case "doc": bajar(b.dataset.doc, b.dataset.fmt); return;
      case "copiarinv": if (await copiar(invitacion())) aviso("Texto de la invitación copiado."); return;
    }
  }

  async function abrir(){
    try { if (typeof exigirPIN === "function" && !(await exigirPIN())) return; } catch (e) { return; }
    try { if (document.getElementById("actos") && document.getElementById("actos").open) cerrarDialogo("actos"); } catch (e) {}
    E = leer(); dialogo(); pintar();
    try { abrirDialogo("lp-egr"); } catch (e) { const d = document.getElementById("lp-egr"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
  }

  /* ---------- accesos ---------- */
  try { if (typeof LP_IC_ID === "object") LP_IC_ID["btn-egresados"] = "birrete"; } catch (e) {}
  try { if (typeof LP_GR_ID === "object") LP_GR_ID["btn-egresados"] = LP_GR_ID["btn-actos"]; } catch (e) {}
  try { if (Array.isArray(HOJA_GRUPOS)){ const g = HOJA_GRUPOS.find(([, ids]) => ids.includes("btn-actos")); if (g && !g[1].includes("btn-egresados")) g[1].splice(g[1].indexOf("btn-actos") + 1, 0, "btn-egresados"); } } catch (e) {}
  try { if (Array.isArray(CLAVES_RESPALDO) && !CLAVES_RESPALDO.includes(CLAVE)) CLAVES_RESPALDO.push(CLAVE); } catch (e) {}
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "egresados")) CT_RUTAS.push({id: "egresados", t: "Acto de egresados", d: "Guion, nómina para los diplomas y lo que hay que preparar.", a: abrir, p: [[/egresad\w*|colacion|entrega de diplomas|fin de la secundaria|promocion \d{4}|traspaso de (la |las )?bandera/, 7]]}); } catch (e) {}

  const act = document.getElementById("btn-actos");
  if (act && !document.getElementById("btn-egresados")){
    const m = document.createElement("button");
    m.type = "button"; m.setAttribute("role", "menuitem"); m.id = "btn-egresados";
    m.innerHTML = `<b>Acto de egresados</b><small>Guion, nómina y preparación</small>`;
    act.insertAdjacentElement("afterend", m);
    m.addEventListener("click", abrir);
  }
  function sidenav(){
    const S = document.getElementById("sidenav"); if (!S || S.querySelector('[data-proxy="btn-egresados"]')) return;
    const a = S.querySelector('[data-proxy="btn-actos"]'); if (!a) return;
    const n = document.createElement("button");
    n.type = "button"; n.className = "sn-i"; n.dataset.proxy = "btn-egresados"; n.textContent = "Acto de egresados";
    a.insertAdjacentElement("afterend", n);
    try { if (typeof lpIconizar === "function") lpIconizar(S); } catch (e) {}
  }
  function accesoActos(){
    const box = document.getElementById("actos-list"); if (!box || box.parentNode.querySelector(".lp-egr-acceso")) return;
    const d = document.createElement("div"); d.className = "lp-egr-acceso";
    d.innerHTML = `<p><b>Acto de egresados</b><br><span class="hint">Guion para la locución, nómina para los diplomas y lo que hay que preparar.</span></p><button type="button" class="btn btn-sm">Organizar el acto</button>`;
    d.querySelector("button").addEventListener("click", abrir);
    box.insertAdjacentElement("beforebegin", d);
  }
  sidenav(); accesoActos();
  try { if (typeof lpIconizar === "function") lpIconizar(document.getElementById("m-herr") || document); } catch (e) {}
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sidenav(); accesoActos(); }); }).observe(document.getElementById("app") || document.body, {childList: true, subtree: true});
})();
