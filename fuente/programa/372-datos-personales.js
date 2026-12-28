/* ---------- Datos personales en un texto que sale de Lapacho ----------
   Lo usan los pedidos a la IA, los envíos a Claude, los enlaces para colegas y las prácticas por QR.
   iaAnalizar(texto) busca y no cambia nada; iaAnonimizar(texto) devuelve el texto limpio. Lo que puede ser de un
   estudiante o parte de la clase («Rosa», «Paz», «tiene diabetes») queda en «dudas» y, mientras el docente no diga
   otra cosa, se saca. Para mandar o copiar algo afuera usar siempre iaSalida(texto, seguir): pregunta por las dudas
   y, si la revisión falla, no sale nada. No usar expresiones con «(?<»: los Safari viejos no las entienden. */
/* Apellidos y nombres que también son palabras, lugares o próceres: solos no alcanzan para saber si es un estudiante */
const IA_COMUNES = new Set(`abad abril acosta africa agosto aguero aguila alba alberdi alegre alma amparo angel angeles arroyo asuncion aurora avellaneda azul barrera barrio barrios belen belgrano bella blanca blanco bolivar bravo brisa bueno buena caballero cabrera calle campo campos cano carrasco carrera carreras casa casas castillo celeste cerezo cielo clara claro concepcion conejo consuelo coral cordero cordoba correa corte cortes costa crespo cruz dalia delgado dolores duran enero escudero esmeralda esperanza estrella feliz fierro flor flores franco fuente fuentes galan gallo garza gema gloria gordo grande guerra guerrero guemes herrera herrero hidalgo iglesia iglesias iris jazmin jordan juarez julio junio justo lago lagos leal leales leon libertad linda llano llanos lluvia lobo lourdes lujan luna luz maestro mansilla mar marco marcos margarita marina marques marzo mayo medina mendoza mercado mercedes merino milagro milagros mitre molina molino molinos monja monte montero monteros montes moreno moya nieve nieves nova oliva olivos oro palacio palacios palma paloma pardo pared paredes parra pascal pastor paz pena perla peron pilar pino plaza polo pozo prado prieto puente ramos rama ramo real rey reyes ribera rio rios rivadavia rivera robles roble roca rojas rojo roja romero rosa rosario rosas rubi rubio sabio sal sala salas salinas salta santiago santo santos sarmiento sastre seco selva serrano sevilla sierra silva socorro sol soledad soto tapia toledo toro torre torres trinidad urquiza vaca valle valles vega vela vera victoria vidal villa villar violeta vivas zapata newton kelvin celsius ambar victor maximo aire bosque cabeza`.split(/\s+/));
const IA_PARTIC = new Set(["de", "del", "la", "las", "los", "da", "di", "do", "dos", "y", "e", "san", "santa", "van", "von"]);
/* Palabras con mayúscula al comienzo de una oración que no son parte de un nombre */
const IA_VACIAS = new Set("a al ante con contra cuando de del desde donde el ella ellas ellos en entre es esta este hay hoy la las lo los mientras muy ni no o para pero por porque que quien se si sin sobre su sus tambien un una y ya estudiante estudiantes alumno alumna alumnos alumnas trabajar ayudar felicitar acompanar grupo grupos con".split(" "));
const IA_MAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
/* Condiciones de salud y situaciones que no tienen que salir si hablan de una persona */
const IA_SALUD_T = "autis(?:mo|ta|tas)|asperger|s[ií]ndrome(?:\\s+de\\s+[\\p{L}-]+)?|dislexia|disl[eé]xic[oa]s?|discalculia|disgraf[ií]a|disortograf[ií]a|epilepsia|epil[eé]ptic[oa]s?|convulsi(?:[oó]n|ones)|hipoac[uú]sic[oa]s?|hipoacusia|ceguera|cieg[oa]s?|sord[oa]s?|sordera|baja visi[oó]n|par[aá]lisis cerebral|discapacidad(?:\\s+(?:intelectual|motora|motriz|visual|auditiva|mental|psicosocial))?|discapacitad[oa]s?|medicad[oa]s?|medicaci[oó]n|psiqui[aá]tric[oa]s?|psic[oó]log[oa]s?|psiquiatra|neur[oó]log[oa]|neurol[oó]gic[oa]s?|trastornos?(?:\\s+(?:del?|por)\\s+[\\p{L}]+)?|depresi[oó]n|depresiv[oa]s?|deprimid[oa]s?|ansiedad|ataques? de p[aá]nico|p[aá]nico|fobia|anorexia|bulimia|tourette|obsesiv[oa]|diabetes|diab[eé]tic[oa]s?|asma|asm[aá]tic[oa]s?|cel[ií]ac[oa]s?|celiaqu[ií]a|alergia|al[eé]rgic[oa]s?|c[aá]ncer|leucemia|vih|hiv|embaraz(?:o|ada|adas)|abort(?:o|[oó])|autolesi(?:[oó]n|ones)|autolesiona(?:n|ba|do)?|suicid(?:io|a|arse)|consumo problem[aá]tico|adicci(?:[oó]n|ones)|adict[oa]s?|retraso madurativo|enfermedad|operad[oa]|internad[oa]|violencia|abuso|abusad[oa]|maltrat(?:o|ad[oa]))".replace(/\)$/, "");
const IA_SIGLAS = "TEA|TDAH|TDA|TGD|TEL|CUD|TOC|TOD|PPI";
const iaBorde = (cuerpo, f) => new RegExp(`(^|[^\\p{L}\\p{N}])(${cuerpo})(?![\\p{L}\\p{N}])`, f);
/* Cualquier dato de salud, hable o no de alguien: para las partes de la planificación que tratan de estudiantes */
const iaSalud = t => iaBorde(IA_SALUD_T, "iu").test(String(t || "")) || iaBorde(IA_SIGLAS, "u").test(String(t || ""));
/* Lo que dice que se habla de una persona: «tiene…», «está…», «un alumno con…» */
const IA_DE_ALGUIEN = /(?:^|[^\p{L}])(?:tiene|tienen|ten[ií]a|padece|padecen|padec[ií]a|sufre|sufren|sufri[oó]|sufr[ií]a|atraviesa|atraviesan|presenta|presentan|se|toma|recibe|convive|conviven|vive|es|son|est[aá]|est[aá]n|estuvo|fue|qued[oó]|diagnosticad[oa]s?|diagn[oó]stico|por su|por|con|su|sus|le|les|mam[aá]|pap[aá]|madre|padre|hermano|hermana)(?:\s+(?:de|del|un|una|unos|unas|la|el|los|las|por|muy|en|con|y|mucha|mucho|cuadro|leve|grave|severa|episodios?|diagn[oó]stico|certificado|tratamiento|(?:\p{L}+ y)))*\s*$/iu;
const IA_PERSONA = /(?:^|[^\p{L}])(?:estudiantes?|alumn[oa]s?|chic[oa]s?|nen[ea]s?|hij[oa]s?|compañer[oa]s?|adolescentes?)(?![\p{L}])/iu;
const IA_UNIDAD = /^\s*(?:%|°|habitantes|personas|pesos|años|kil[oó]metros|metros|litros|gramos|segundos|votos|toneladas|especies|hect[aá]reas|(?:[kcmMGnµ]?(?:m|g|s|N|J|W|V|A|Pa|Hz|C|K|l|L|t|cal|ha|mol))(?:[²³\/·]|(?![\p{L}])))/u;

/* ---------- los estudiantes ---------- */
const iaNorm = s => norm(s).replace(/['’´`]/g, "");
/* Conserva la ñ: «pena» no es Peña */
const iaNormN = s => String(s).toLowerCase().normalize("NFC").replace(/ñ/g, "#").normalize("NFD").replace(/[\u0300-\u036f'’´`]/g, "").replace(/#/g, "ñ");
const IA_PAL = /[\p{L}\p{M}]+(?:['’´`][\p{L}\p{M}]+)*/gu;
let IA_IND = {k:null};
function iaNombresEstudiantes(){
  const L = [], sumar = n => { const t = String(n || "").replace(/\s+/g, " ").trim(); if (t.length > 2) L.push(t); };
  (cdatos().cursos || []).forEach(c => (c.alumnos || []).forEach(a => sumar(a.n)));
  const P = leerLista(PPI_KEY, []); (Array.isArray(P) ? P : Object.values(P || {})).forEach(x => x && x.v && sumar(x.v.est));
  const E = leerLista("planificador-egresados-v1", {}); (E && Array.isArray(E.g) ? E.g : []).forEach(g => String(g && g.nom || "").split("\n").forEach(sumar));
  return [...new Set(L)];
}
function iaIndice(){
  const N = iaNombresEstudiantes(), k = N.join("\n"); if (IA_IND.k === k) return IA_IND;
  const por = new Map(), gente = [], vistos = new Map();
  N.forEach(n => {
    const W = (n.match(IA_PAL) || []).filter(w => w.length > 1), coma = n.indexOf(","), ap = coma > 0 ? (n.slice(0, coma).match(IA_PAL) || []).length : 0;
    const P = {id:0, t:new Map(), part:new Set(), nom:new Set()};
    W.forEach((w, i) => { const x = iaNorm(w); if (IA_PARTIC.has(x)){ P.part.add(x); return; } P.t.set(x, iaNormN(w)); if (!ap || i >= ap) P.nom.add(x); });
    if (!P.t.size) return;
    /* el mismo nombre en dos cursos es la misma persona */
    const kk = [...P.t.keys()].sort().join(" "); if (vistos.has(kk)) return; vistos.set(kk, 1);
    P.id = gente.length; gente.push(P); P.t.forEach((v, x) => { if (!por.has(x)) por.set(x, []); por.get(x).push(P); });
  });
  const apodos = new Map();
  gente.forEach(P => P.nom.forEach(x => {
    if (x.length > 3 && /[aeo]$/.test(x)) [x.slice(0, -1), x.slice(0, -1).replace(/c$/, "qu").replace(/g$/, "gu")].forEach(r => ["ito", "ita"].forEach(f => { if (!por.has(r + f)) apodos.set(r + f, [P, IA_COMUNES.has(x)]); }));
    else if (x.length > 3) ["ito", "ita", "cito", "cita"].forEach(f => apodos.set(x + f, [P, IA_COMUNES.has(x)]));
    for (let i = 4; i < x.length; i++){ const r = x.slice(0, i); if (!por.has(r) && !apodos.has(r) && !/^(toma|vale)$/.test(r)) apodos.set(r, [P, true]); }
  }));
  if (!IA_IND.loc){ IA_IND.loc = new Set(); LOC_TUC.forEach(l => String(l[0]).split(/\s+/).forEach(w => { const x = iaNorm(w); if (x.length > 3) IA_IND.loc.add(x); })); }
  return IA_IND = {k, por, gente, apodos, loc:IA_IND.loc};
}
function iaBuscarNombres(t, sumar){
  const I = iaIndice(); if (!I.gente.length) return;
  const W = []; let m; IA_PAL.lastIndex = 0;
  while ((m = IA_PAL.exec(t))) W.push({w:m[0], a:m.index, b:m.index + m[0].length, x:iaNorm(m[0])});
  const com = x => IA_COMUNES.has(x) || I.loc.has(x), may = w => w !== w.toLowerCase() && w[0] === w[0].toUpperCase(), min = w => w === w.toLowerCase();
  const sep = i => t.slice(W[i].b, W[i + 1].a);
  const pega = (i, coma) => { const s = sep(i); return s.length < 7 && (coma ? /^[ \t\u00a0_\-]*,?[ \t\u00a0_\-]*\n?[ \t\u00a0]*$/ : /^[ \t\u00a0_\-]*$/).test(s); };
  const punto = i => t[W[i].b] === "." ? 1 : 0, ini = i => W[i].w.length === 1 && may(W[i].w);
  const unido = i => i + 1 < W.length && (pega(i, true) || (ini(i) && /^\.[ \t\u00a0]?$/.test(sep(i))));
  let i = 0;
  while (i < W.length){
    let mejor = null;
    /* el tramo más largo con dos o más partes del nombre de una misma persona, en cualquier orden */
    const cand = new Set(I.por.get(W[i].x) || []); if (ini(i) && i + 1 < W.length) (I.por.get(W[i + 1].x) || []).forEach(P => cand.add(P));
    cand.forEach(P => {
      const us = new Set(), T = []; let j = i, fin = -1, inic = 0;
      for (; j < W.length && j < i + 9; j++){
        const x = W[j].x;
        if (P.t.has(x) && !us.has(x)){ us.add(x); T.push(W[j]); fin = j; }
        else if (ini(j) && !inic && [...P.t.keys()].some(y => y[0] === x && !us.has(y)) && (punto(j) || T.some(q => !com(q.x)))){ inic = 1; fin = j; }
        else if (!(P.part.has(x) && T.length)) break;
        if (!unido(j)) break;
      }
      if (T.length + inic < 2 || !T.length) return;
      const v = T.length * 2 + inic; if (!mejor || v > mejor.v) mejor = {P, v, fin, T, inic};
    });
    if (mejor){
      const {P, T, fin} = mejor, todoMin = T.every(q => min(q.w)), firme = T.some(q => !com(q.x)), flojas = T.filter(q => com(q.x) && min(q.w)).length;
      /* «tratado de paz, Bruno…»: la palabra común en minúscula no es parte del nombre */
      if (!(firme && flojas && !todoMin && T.length - flojas < 2)){
        const fijo = firme || T.length > 2;
        sumar({a:W[i].a, b:W[fin].b + (ini(fin) ? punto(fin) : 0), k:"n", P, duda:!fijo});
        i = fin + 1; continue;
      }
      if (com(W[i].x) && min(W[i].w)){ i++; continue; }
    }
    const w = W[i], x = w.x, L = (I.por.get(x) || []).filter(P => P.t.get(x) === iaNormN(w.w) || x !== iaNormN(w.w).replace(/ñ/g, "n") || !/ñ/.test(P.t.get(x)) || may(w.w) && !com(x)), ap = !L.length && I.apodos.get(x);
    if ((!L.length && !ap) || x.length < 3){ i++; continue; }
    const c = com(x), M = may(w.w), prev = i ? W[i - 1] : null, sig = W[i + 1];
    const jp = prev && pega(i - 1, false), js = sig && pega(i, false);
    if (!M){ if (!c && (!ap || !ap[1])) sumar({a:w.a, b:w.b, k:"n", P:L.length === 1 ? L[0] : null, duda:true}); i++; continue; }
    /* «San Martín», «San Miguel», «9 de Julio», «el Sol» no nombran a nadie del curso */
    if (jp && /^sant?[ao]?$/.test(prev.x) && !L.some(P => P.part.has(prev.x) || P.t.has(prev.x))){ i++; continue; }
    if (/^(enero|marzo|abril|mayo|junio|julio|agosto)$/.test(x) && /\d\s+de\s+$/i.test(t.slice(Math.max(0, w.a - 8), w.a))){ i++; continue; }
    if (c && jp && /^(el|la|los|las|un|una|del|al)$/.test(prev.x) && (/^(sol|luna)$/.test(x) || (w.w.length > 1 && w.w === w.w.toUpperCase() && prev.w === prev.w.toUpperCase()))){ i++; continue; }
    /* dos partes de nombres del curso juntas («Bruno González») valen como una persona */
    const otra = js && !c && may(sig.w) && I.por.has(sig.x);
    const raro = q => may(q.w) && q.w.length > 1 && !IA_VACIAS.has(q.x) && !I.por.has(q.x);
    const lejos = i > 1 && jp && IA_PARTIC.has(prev.x) && pega(i - 2, false) ? W[i - 2] : null, sig2 = js && IA_PARTIC.has(sig.x) && i + 2 < W.length && pega(i + 1, false) ? W[i + 2] : null;
    const ajeno = (jp && raro(prev)) || (js && raro(sig)) || (lejos && raro(lejos) && lejos.x !== "escuela") || (sig2 && raro(sig2));
    sumar({a:w.a, b:otra ? sig.b : w.b, k:"n", P:ap ? ap[0] : L.length === 1 && !otra ? L[0] : null, duda:c || !!ajeno || !!(ap && ap[1])});
    i += otra ? 2 : 1;
  }
}

/* ---------- todo lo demás ---------- */
/* Lee los códigos de una dirección («%C3%A9» y también el «%E9» de antes) */
const iaLeerCod = u => u.replace(/(?:%[0-9a-f]{2})+/gi, x => { try { return decodeURIComponent(x); } catch (e) { return x.replace(/%([0-9a-f]{2})/gi, (m, h) => String.fromCharCode(parseInt(h, 16))); } });
function iaAnalizar(texto, conSalud, nivel){
  const t = String(texto == null ? "" : texto).normalize("NFC"), S = [], web = [], cod = []; let m;
  /* web: direcciones, donde no se marcan los números sueltos. cod: esas y cualquier palabra con códigos, que se leen aparte */
  const urls = /[^\s<>«»"]+/g; while ((m = urls.exec(t))){ const i = m[0].search(/https?:\/\/|www\./i), c = /%[0-9a-f]{2}/i.test(m[0]); const f = m.index + m[0].length; if (i >= 0) web.push([m.index + i, f]); if (i >= 0 || c) cod.push([m.index + (c ? 0 : i), f]); }
  /* dentro de una dirección solo se pasan por alto los números y usuarios sin nada que diga de quién son */
  const O = "o", sumar = s => { if (s.web || s.k !== O || !web.some(u => s.a >= u[0] && s.b <= u[1])) S.push(s); };
  /* cada búsqueda: el grupo 1 es lo que va antes y queda; el 2, lo que se saca */
  const pasar = (re, k, rep, duda, web) => { re.lastIndex = 0; let q; while ((q = re.exec(t))){ const a = q.index + (q[1] || "").length, b = a + q[2].length; if (b <= a){ re.lastIndex = Math.max(re.lastIndex, q.index + 1); continue; } const d = typeof duda === "function" ? duda(a, b, q) : duda; if (d !== null) sumar({a, b, k, rep, duda:!!d, web}); re.lastIndex = Math.max(b, q.index + 1); } };
  const doc = "[documento omitido]", tel = "[teléfono omitido]", dom = "[domicilio omitido]", red = "[usuario omitido]", nac = "[fecha de nacimiento omitida]";
  const F = "(?:\\d{1,2}[\\/.-]\\d{1,2}[\\/.-]\\d{2,4}|\\d{1,2}\\s+de\\s+\\p{L}+\\s+(?:de|del)\\s+(?:19[89]\\d|20\\d\\d))";
  IA_MAIL.lastIndex = 0; while ((m = IA_MAIL.exec(t))) sumar({a:m.index, b:m.index + m[0].length, k:O, rep:"[correo omitido]", web:true});
  pasar(/((?:wa\.me\/|whatsapp\.com\/[^\s]{0,200}?phone=)(?:\+|%2B)?)(\d{8,15})/gi, O, tel, false, true);
  pasar(/((?:^|[^\p{L}\d])(?:d\.?n\.?i\.?|documento|doc\.?|libreta c[ií]vica|c\.?u\.?i\.?[lt]\.?)[^\d\n\p{L}]{0,6}(?:n[°ºo.]*\s*)?)(\d[\d. \-]{5,13}\d)(?!\d)/giu, O, doc, false, true);
  pasar(/(^|[^\d.,\/-])((?:20|23|24|27)[-. ]\d{2}\.?\d{3}\.?\d{3}[-. ]\d|(?:20|23|24|27)\d{9})(?![\d\/])/g, O, doc, (a, b) => IA_UNIDAD.test(t.slice(b)) ? null : false);
  pasar(/((?:^|[^\p{L}\d])(?:tel(?:[eé]fono)?s?|cel(?:ular)?(?:es)?|whats?app|wsp|wpp|llam(?:ar|alo|ala)|contacto)[^\d\n(+]{0,18})(\+?\(?\d[\d ()\-]{5,18}\d)(?!\d)/giu, O, tel, (a, b) => { const n = t.slice(a, b).replace(/\D/g, ""); return n.length < 7 || /^08\d0/.test(n) || IA_UNIDAD.test(t.slice(b)) ? null : false; }, true);
  pasar(/(^|[^\d.,])(\+54[\d ()\-]{8,18}\d)(?!\d)/g, O, tel, false, true);
  pasar(/(^|[^\d.,\/-])(\(?0?(?:381|386\d|389\d|11)\)?[ \-]?(?:15[ \-]?)?\d{3,4}[ \-]?\d{3,4})(?![\d.,\/]\d|\d)/g, O, tel, (a, b) => { const n = t.slice(a, b).replace(/\D/g, "").replace(/^0/, ""); return !(n.length === 10 || (n.length === 12 && /^(?:11|381|386\d|389\d)15/.test(n))) || IA_UNIDAD.test(t.slice(b)) ? null : false; });
  /* con la característica de otra provincia se pregunta */
  pasar(/(^|[^\d.,\/\-+$])(\(?0?[23]\d{2,3}\)?[ \-]?(?:15[ \-]?)?\d{2,4}[ \-]?\d{4})(?![\d\/]|[.,\-]\d)/g, O, tel, (a, b) => { const n = t.slice(a, b).replace(/\D/g, "").replace(/^0/, ""); return !(n.length === 10 || (n.length === 12 && /^\d{3,4}15/.test(n))) || IA_UNIDAD.test(t.slice(b)) || /=\s*$/.test(t.slice(0, a)) ? null : true; });
  /* un número suelto con forma de DNI puede ser un dato de la clase */
  pasar(/(^|[^\d.,\/\-+$])(\d{1,2}\.\d{3}\.\d{3}|[1-9]\d{6,7}|\d{3}-\d{4})(?![\d\/]|[.,\-]\d)/g, O, doc, (a, b) => IA_UNIDAD.test(t.slice(b)) || /000$/.test(t.slice(a, b)) || /=\s*$/.test(t.slice(0, a)) ? null : true);
  pasar(new RegExp(`((?:^|[^\\p{L}])(?:naci[oó]|nacid[oa]|nacimiento|cumplea[ñn]os|cumple)[^\\d\\n.;]{0,22})(${F})`, "giu"), O, nac, false, true);
  const via = "(?:calle|av\\.?|avda\\.?|avenida|pasaje|pje\\.?|barrio|b[°º]|mza\\.?|manzana|ruta|diagonal)";
  pasar(new RegExp(`((?:^|[^\\p{L}])(?:viv(?:e|en|[ií]a|imos)|domicili(?:o|ad[oa])|direcci[oó]n|se mud[oó])(?:\\s+(?:es|en|a))?\\s*:?\\s*(?:en\\s+)?)((?:(?:la|el)\\s+)?(?:${via}\\s[^\\n;.]{2,60}|\\p{Lu}[\\p{L}. ]{2,40}\\s\\d{2,5}))`, "gu"), O, dom, false);
  pasar(new RegExp(`(^|[^\\p{L}])((?:[Cc]alle|[Aa]v(?:da)?\\.|[Aa]venida|[Pp]asaje|[Pp]je\\.)\\s+\\p{Lu}[\\p{L}. ]{1,40}?\\s\\d{2,5})(?![\\d%]|\\s*(?:km|m)\\b)`, "gu"), O, dom, true);
  pasar(/((?:instagram|insta|ig|tik ?tok|facebook|twitter|snapchat|discord|usuari[oa]|redes)[^\n@.]{0,25})(@[\w.]{2,29}\w)/giu, O, red, false, true);
  pasar(/(^|[^\w.@\/])(@[\w.]{3,29}\w)(?![\w(])/g, O, red, true);
  iaBuscarNombres(t, sumar);
  /* una dirección puede llevar los datos con códigos («Mar%C3%ADa», «%2B549…»): se revisa ya leída y, si tiene algo, sale entera */
  cod.forEach(([a, b]) => {
    const u = t.slice(a, b), d = iaLeerCod(u), V = [d, d.replace(/\+/g, " ")].filter((x, i, L) => x !== u && L.indexOf(x) === i); if (!V.length) return;
    /* un código adentro de otro se lee de nuevo; con más de tres vueltas, se pregunta */
    const n = nivel || 0, D = n > 3 ? [{duda:true}] : V.flatMap(x => iaAnalizar(x, conSalud, n + 1).S);
    if (D.length) sumar({a, b, k:O, rep:"[enlace omitido]", duda:D.every(x => x.duda), web:true});
  });
  /* salud: se saca si en la oración hay alguien del curso; si solo parece hablar de una persona, se pregunta */
  const nom = S.filter(s => s.k === "n"), parrafo = (a, b) => { const i = t.lastIndexOf("\n\n", a), f = t.indexOf("\n\n", b); return [Math.max(i, a - 300, 0), Math.min(f < 0 ? t.length : f, b + 300)]; };
  const salud = (re, sigla) => pasar(re, "s", "[dato de salud omitido]", (a, b) => {
    let i = a, f = b; while (i > 0 && !/[.;\n!?]/.test(t[i - 1])) i--; while (f < t.length && !/[.;\n!?]/.test(t[f])) f++;
    if (nom.some(s => s.a < f && s.b > i && !s.duda)) return false;
    if (sigla && t.slice(a, b) === "TEL" && /^[^\p{L}\n]{0,4}\d/u.test(t.slice(b))) return null;
    if (sigla && t.slice(a, b) !== "PPI" && t.slice(a, b) !== "TOC") return false;
    /* «Bruno faltó. Tiene asma.»: si cerca se nombra a alguien del curso, se pregunta */
    const [pi, pf] = parrafo(a, b); if (nom.some(s => s.a < pf && s.b > pi)) return true;
    /* «La diabetes es una enfermedad…» explica un tema */
    if (/(?:^|[^\p{L}])(?:es|son) (?:un|una|unos|unas)\s+$/iu.test(t.slice(i, a))) return null;
    return IA_DE_ALGUIEN.test(t.slice(i, a)) || IA_PERSONA.test(t.slice(i, f)) ? true : null;
  });
  if (conSalud !== false){ salud(iaBorde(IA_SIGLAS, "gu"), true); salud(iaBorde(`${IA_SALUD_T}|certificado [uú]nico de discapacidad`, "giu"), false); }
  /* Donde dos se pisan gana lo seguro y, después, lo más largo. Lo que sobresale del otro no se pierde: si los dos son
     seguros se saca junto, y si uno es dudoso, lo que sobra se pregunta. Así «calle González 1234» no deja el número */
  S.sort((p, q) => p.duda - q.duda || (q.b - q.a) - (p.b - p.a));
  const R = [], poner = s => {
    const r = R.find(x => s.a < x.b && s.b > x.a); if (!r){ R.push(s); return; }
    if (s.a >= r.a && s.b <= r.b) return;
    [[s.a, Math.min(s.b, r.a)], [Math.max(s.a, r.b), s.b]].forEach(([a, b]) => { if (b > a && /[\p{L}\p{N}]/u.test(t.slice(a, b))) poner({...s, a, b, resto:1}); });
  };
  S.forEach(poner);
  R.sort((p, q) => p.a - q.a);
  R.forEach(s => { if (!s.duda) return; s.w = t.slice(s.a, s.b).replace(/\s+/g, " "); const c = iaContexto(t, s.a, s.b); s.i = c[0]; s.f = c[1]; s.clave = norm(`${s.k}|${c[0]}|${s.w}|${c[1]}`); });
  return {t, S:R};
}
/* El renglón alrededor de lo dudoso, cortado en palabras enteras */
function iaContexto(t, a, b){
  const i0 = t.lastIndexOf("\n", a - 1) + 1, f0 = t.indexOf("\n", b), f1 = f0 < 0 ? t.length : f0;
  let i = t.slice(i0, a), f = t.slice(b, f1);
  if (i.length > 45) i = "…" + i.slice(-45).replace(/^\S*\s/, ""); if (f.length > 45) f = f.slice(0, 45).replace(/\s\S*$/, "") + "…";
  return [i.replace(/^[\s\-]+/, ""), f.replace(/\s+$/, "")];
}
/* Lo que el docente ya decidió, por renglón: true se saca, false queda. Solo en memoria */
const IA_DEC = new Map();
/* op.quien: numeración que se comparte entre varios textos; op.salud === false deja los datos de salud */
function iaAnonimizar(texto, op){
  const o = op || {}, {t, S} = iaAnalizar(texto, o.salud), quien = o.quien || new Map(), n = {n:0, s:0, o:0}, dudas = []; let out = "", p = 0;
  S.forEach(s => {
    if (s.duda){ const d = IA_DEC.get(s.clave); if (d === false) return; if (d === undefined) dudas.push({clave:s.clave, w:s.w, i:s.i, f:s.f, k:s.k}); }
    n[s.k]++;
    let r = s.rep; if (s.k === "n"){ if (s.P){ const k = [...s.P.t.keys()].join(" "); if (!quien.has(k)) quien.set(k, quien.size + 1); r = `Estudiante ${quien.get(k)}`; } else r = "Estudiante"; }
    out += t.slice(p, s.a) + r; p = s.b;
  });
  return {texto:S.length ? out + t.slice(p) : String(texto == null ? "" : texto), nombres:n.n, salud:n.s, otros:n.o, dudas};
}

/* ---------- antes de que algo salga ---------- */
GEN_ERR.sin_revisar = "No se pudieron revisar los datos personales, así que no se envió nada. Probá de nuevo.";
const IA_FALLA = "No pude revisar si hay datos personales, así que no salió nada. Cerrá Lapacho, abrilo de nuevo y probá otra vez.";
const IAD = {seguir:null, no:null, L:[]};
function iaDudasDialogo(){
  if ($("ia-dudas")) return;
  document.body.insertAdjacentHTML("beforeend", `<dialog class="lib chico" id="ia-dudas" aria-labelledby="ia-dudas-t"><div class="lib-in"><div class="lib-head"><h2 id="ia-dudas-t">¿Es de un estudiante?</h2><button type="button" class="linkbtn" data-iad="no">Cancelar</button></div>
    <p class="iad-q">Lapacho no está seguro. Lo que está tildado se saca antes de salir. Destildá lo que sea parte de la clase.</p>
    <div class="lib-in-scroll iad-s"><ul class="iad-l" id="ia-dudas-l"></ul></div>
    <div class="cur-bar iad-b"><button type="button" class="btn btn-primary" data-iad="si">Seguir</button><button type="button" class="btn" data-iad="todo">Destildar todo</button></div></div></dialog>`);
  const d = $("ia-dudas"), rot = () => { const h = [...d.querySelectorAll("[data-iadk]")].some(x => x.checked); d.querySelector('[data-iad="todo"]').textContent = h ? "Destildar todo" : "Tildar todo"; };
  d.addEventListener("change", rot);
  d.addEventListener("click", e => {
    const b = e.target.closest("[data-iad]"); if (!b) return;
    const C = [...d.querySelectorAll("[data-iadk]")];
    if (b.dataset.iad === "todo"){ const h = C.some(x => x.checked); C.forEach(x => { x.checked = !h; }); rot(); return; }
    if (b.dataset.iad === "no"){ cerrarDialogo("ia-dudas"); return; }
    C.forEach(x => IA_DEC.set(IAD.L[+x.dataset.iadk].clave, x.checked));
    /* sin esperas: el navegador deja copiar y abrir otra pestaña solo dentro del toque */
    const f = IAD.seguir; IAD.seguir = IAD.no = null; cerrarDialogo("ia-dudas"); if (f) f();
  });
  d.addEventListener("close", () => { const f = IAD.no; IAD.seguir = IAD.no = null; if (f) f(); });
}
function iaPreguntar(dudas, seguir, no){
  const L = [], ya = new Set(); dudas.forEach(x => { if (!ya.has(x.clave) && !IA_DEC.has(x.clave)){ ya.add(x.clave); L.push(x); } });
  if (!L.length){ seguir(); return; }
  iaDudasDialogo(); Object.assign(IAD, {seguir, no:no || null, L});
  $("ia-dudas-l").innerHTML = L.map((x, i) => `<li><label class="cmh-ck"><input type="checkbox" data-iadk="${i}" checked><span>${esc(x.i)}<mark>${esc(x.w)}</mark>${esc(x.f)}</span></label></li>`).join("");
  $("ia-dudas").querySelector('[data-iad="todo"]').textContent = "Destildar todo"; $("ia-dudas").querySelector('[data-iad="todo"]').hidden = L.length < 2;
  abrirDialogo("ia-dudas"); $("ia-dudas").querySelector(".iad-s").scrollTop = 0;
}
/* Revisa uno o varios textos y recién entonces sigue. Con un solo texto le pasa a «seguir» el resultado limpio.
   Si algo falla no sigue: avisa y llama a «no» */
function iaSalida(texto, seguir, no){
  const L = Array.isArray(texto) ? texto : [texto]; let dudas = [];
  const falla = e => { registrarError("datosPersonales", e); toast(IA_FALLA); if (no) no(IA_FALLA); };
  try { L.forEach(x => { dudas = dudas.concat(iaAnonimizar(x).dudas); }); } catch (e) { falla(e); return; }
  iaPreguntar(dudas, () => { let r = null; try { if (!Array.isArray(texto)) r = iaAnonimizar(texto); } catch (e) { falla(e); return; } seguir(r); }, no ? () => no("") : null);
}
/* Para mostrar en pantalla lo que se va a copiar */
function iaMostrar(texto){ try { return iaAnonimizar(texto).texto; } catch (e) { logSilencioso(e); return IA_FALLA; } }
