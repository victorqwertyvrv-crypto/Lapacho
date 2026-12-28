/* ============================================================
   Versión 300: el NAP que se sugiere tiene que nombrar el tema.
   Antes alcanzaba con una palabra parecida («Revolución de Mayo» traía «Guerra Fría, Revolución Cubana…» y
   «Neolítico», «neoliberalismo») o con una que estuviera en los contenidos que escribe Lapacho. Ahora:
   - cuenta el tema, y las palabras que sirven para cualquier tema (NAPT_GEN) no alcanzan por sí solas;
   - si el tema no aparece, valen los saberes elegidos: los que marcó el docente, o los que nombran el tema;
   - si no hay ninguno, no se inventa: la pantalla lo dice (renderNap) y se elige de la lista.
   En Física no cambia: ya compara con palabras clave escritas para cada NAP (NAPKK136).
   Los NAP elegidos a mano para cada tema (cur:true) quedan como estaban, igual que la anual y las planificaciones
   guardadas antes (legado300).
   ============================================================ */
function legado300(tema){
  try { return !!state.leg300 && state.leg300 === claveLeg131(mat136(val("materia")), val("anio"), tema); }
  catch (e) { logSilencioso(e); return false; }
}
/* El Operativo Independencia fue en 1975: para buscar saberes y NAP no tiene que ver con las independencias de 1810 a 1824 */
const tema300 = t => String(t || "").replace(/operativo independencia/i, "Operativo militar de 1975, terrorismo y dictadura");
/* Raíces de palabras que aparecen en temas muy distintos */
const NAPT_GEN = /^(revoluci|guerras?$|mundial|primer|segund|tercer|crisis|estados?$|nacional|naciones|argentin|america|latin|tucum|sistemas?$|modelos?$|rio$|rios$|plata$|noa$|norte$|problem|histori|proces|social|socied|politic|economic|economia|actividad|cambi|ley$|leyes$|organiza|constru|desarroll|siglos?$|gobiern|relacion|actual|producc|conflict|estructur|tipos?$|textos?$|lectur|escritur|lengua|numeros?$|numeric|concept|industri|introducc|nocion|elemento|propiedad|caracter|clasific|aplicac|operaci|analisis|estudio|importan|humanos?$|humana|natural|general|principal|basic|simple|complej|anteriores|vida$|mundo$|region|espacio|geografi|teorema|funcion|quimic|fisic|biolog|matematic)/;
/* Palabras que empiezan igual y son de otra cosa: [una, la otra] */
const NAPT_DISTINTAS = [[/^ciudad(es)?$/, /^ciudadan/], [/^neolitic/, /^neoliber/], [/^comun(es)?$/, /^comuni/], [/^organ(o|os|ico|ica|icos|icas|ismo|ismos)$/, /^organiz/], [/^partid/, /^particip/], [/^graved/, /^gravid/], [/^conserv/, /^consum/], [/^imperios?$/, /^imperialis/],
  [/^enteros?$/, /^enteras?$/], [/^materias?$/, /^material/], [/^alimentacion/, /^alimentos?$/]];
/* Temas que los NAP nombran con otras palabras: valen si el tema no aparece tal cual */
const NAPT_EQ = {
  historia:[[/ilustracion|enciclopedis/, "francesa"], [/sufragio|voto/, "saenz ciudadania"], [/desaparecidos|nunca mas|videla/, "terrorismo"], [/holocausto|nazismo|fascismo|hitler|mussolini/, "totalitarismos"]],
  geografia:[[/territori|paisaje|ubicacion|localizacion|organizacion (del espacio|politica)|espacio geografico|america (latina|anglosajona)/, "mapa territorial"], [/ciudad|urban/, "urbanas urbanizacion"], [/litio|mineri|yunga|selva|bosque|clima|bioma|agua|cuenca/, "ambientes recursos ambientales"], [/desertific|deforest|incendio|inundac|terremoto|volcan|sismo|contaminac|basura|residuo/, "ambientales riesgos"]],
  etica:[[/democra|voto|eleccion|centro de estudiantes/, "participacion"]],
  economia:[[/impuesto|presupuesto (publico|nacional)|gasto publico/, "regulador redistribucion"]],
  filosofia:[[/arte|belleza|estetic/, "esteticos"], [/justicia|democracia|poder|estado/, "politicos"]],
  quimica:[[/estados? de (la materia|agregacion)|cambios? de estado/, "corpuscular"], [/hidrocarburo|petroleo|nafta/, "combustibles"]],
  lengua:[[/fierro|quijote|realismo magico|borges|cortazar|garcia marquez|quiroga|storni|walsh|obra literaria|novela|cuento/, "literatura narrativa literarios"], [/verbo|oracion|sustantivo|adjetivo|adverbio|pronombre|sintaxis/, "oraciones sintacticas"]]
};
function naptIgual(a, b){
  if (mismaPalabra(a, b)) return true;
  if (/\d/.test(a + b) || Math.min(a.length, b.length) < 5) return false;
  if (NAPT_DISTINTAS.some(([x, y]) => (x.test(a) && y.test(b)) || (x.test(b) && y.test(a)))) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return i >= 6 || (i >= 5 && Math.min(a.length, b.length) <= 6);
}
const NAPT_VACIAS = new Set("del los las una uno unos unas sus con por que mas".split(" "));
/* Lugares: solos no dicen de qué trata el tema */
const NAPT_LUGAR = /^(argentin|america|latin|tucum|noa$|norte$|rio$|rios$|plata$)/;
/* «primera» y «segunda», que palabrasDe descarta, distinguen las dos guerras mundiales */
const naptPalabras = t => [...new Set([...palabrasDe(t), ...(/guerra/.test(norm(t || "")) ? norm(t).match(/\b(primera|segunda)\b/g) || [] : [])])].filter(w => !NAPT_VACIAS.has(w));
/* Cuántas palabras de A están en B: {esp: las propias del tema, gen: las generales} */
function naptCuenta(A, B){
  const o = {esp:0, gen:0};
  A.forEach(a => { if (B.some(b => naptIgual(a, b))) o[NAPT_GEN.test(a) ? "gen" : "esp"]++; });
  return o;
}
const naptGeneral = eje => eje === "Para toda el área" || /\(generales\)/.test(eje);
function napDelTema(materia, anio, X, max, R){
  const D = napDe(materia, anio); if (!D || !D.grupos.length) return [];
  X = {...X, tema:tema300(X.tema)};
  const A = naptPalabras(sinMateria132(X.tema)), comunes = A.filter(a => !NAPT_LUGAR.test(a));
  const propias = A.filter(a => !NAPT_GEN.test(a));
  const nuevasKk = /^(quimica|biologia|matematica)$/.test(materia);
  if (nuevasKk && !NAPKK136.size) napClaves136();
  /* un saber que marcó Lapacho vale solo si nombra el tema (o su equivalencia) */
  const tn = norm(X.tema), eq = [...naptPalabras(aliasSaberes(X.tema)).filter(a => !NAPT_GEN.test(a)), ...(NAPT_EQ[materia] || []).filter(([re]) => re.test(tn)).flatMap(x => naptPalabras(x[1]))];
  const S = (X.saberes || []).filter(s => X.manual || naptCuenta([...propias, ...eq], naptPalabras(s)).esp).map(naptPalabras);
  const directos = [], porEq = [], porSaber = [];
  D.grupos.forEach(g => { if (naptGeneral(g.eje)) return; g.items.forEach(it => {
    const k = nuevasKk ? napKk141(materia, it.t) : (NAP_CLAVES300.get(it.t) || ""), B = naptPalabras(it.t + " " + (k || ""));
    const c = naptCuenta(A, B), x = {eje:g.eje, t:it.t, gen:false};
    if (c.esp || (comunes.length && naptCuenta(comunes, B).gen === comunes.length)) directos.push({...x, s:c.esp * 3 + c.gen, c:c.esp + c.gen});
    else {
      const e = eq.filter(a => B.some(b => naptIgual(a, b))).length;
      if (e) porEq.push({...x, s:e, c:e});
      const m = Math.max(0, ...S.map(s => naptCuenta(s, B).esp));
      if (m >= (X.manual || nuevasKk ? 1 : 2)) porSaber.push({...x, s:m, c:m});
    }
  }); });
  const generales = (R || []).filter(x => x.gen || naptGeneral(x.eje)).slice(0, 2);
  /* Química, Biología y Matemática ya comparan con palabras clave propias: de lo que eligen queda lo que tiene que ver */
  if (nuevasKk){
    const vale = new Set([...directos, ...porEq, ...porSaber].map(x => x.t)), q = (R || []).filter(x => !naptGeneral(x.eje) && vale.has(x.t));
    if (q.length || !(R || []).some(x => !naptGeneral(x.eje))) return [...q, ...generales];
    porEq.length = porSaber.length = 0;
  }
  const L = (directos.length ? directos : porEq.length ? porEq : porSaber).sort((a, b) => b.s - a.s);
  const tope = L.length ? L[0].s * 0.5 : 0;
  return [...L.filter(x => x.s >= tope).slice(0, max || 3), ...generales];
}
/* Palabras clave de cada enunciado (lo que va después de «|» en la lista de NAP) */
const NAP_CLAVES300 = new Map();
function naptClaves(){
  Object.values(NAP_AREAS).forEach(A => Object.values(A || {}).forEach(v => Array.isArray(v) && v.forEach(g => {
    if (Array.isArray(g) && Array.isArray(g[1])) g[1].forEach(s => { const [t, k] = String(s).split(" | "); NAP_CLAVES300.set(t.trim(), k || ""); });
  })));
}
function napSugeridos(materia, anio, pesos, max, anual){
  const R = napSugeridosV152(materia, anio, pesos, max, anual), X = pesos && pesos.del300;
  try {
    if (anual || !X || materia === "fisica" || legado300(X.tema) || (R || []).some(x => x.cur)) return R;
    if (!NAP_CLAVES300.size) naptClaves();
    return napDelTema(materia, anio, X, max, R);
  } catch (e) { registrarError("napDelTema", e, "aviso"); return R; }
}
/* Sin NAP marcados: decir por qué, y que se pueden elegir */
function napAviso300(on){
  if (on.length) return "";
  return val("tema").trim() && !state.edited.nap ? "Ningún NAP de este año nombra tu tema. Abrí la lista y tocá los que acompañen tu clase." : "Escribí el tema o elegí los NAP de la lista.";
}
