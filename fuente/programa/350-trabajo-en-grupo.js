/* ============================================================
   Versión 41.6: estrategias de trabajo en grupo.
   Armado: no repetir parejas recientes, no juntar a quienes el docente
   marcó, cuidar a quien necesita apoyo (marcado o con PPI) y ordenar por
   una evaluación o por un criterio de la rúbrica.
   Estructuras: grupos de trabajo, rompecabezas, piensa-discute-comparte,
   cabezas numeradas, lápices al centro y tutoría recíproca, cada una con
   su guion para el curso.
   Seguimiento: antes y después de cada agrupamiento, autoevaluación del
   grupo y registro rápido desde el modo aula.
   Todo se guarda en el curso (c.grupos) y entra en la copia de seguridad.
   ============================================================ */
const GP_EST = {
  trabajo:{t:"Grupos de trabajo", k:null, d:"Grupos con roles para resolver una tarea juntos."},
  rompe:{t:"Rompecabezas", k:null, d:"Cada integrante se vuelve experto en una parte del tema, la estudia con los expertos de otros grupos y vuelve a enseñarla a su grupo."},
  pds:{t:"Piensa, discute, comparte", k:2, d:"Primero cada uno solo, después en pareja y al final con todo el curso."},
  cabezas:{t:"Cabezas numeradas", k:null, d:"El grupo resuelve junto y se asegura de que todos puedan explicar: el docente sortea qué número responde."},
  lapices:{t:"Lápices al centro", k:null, d:"Se discute con los lápices en el centro de la mesa; nadie escribe hasta que el grupo se pone de acuerdo."},
  tutoria:{t:"Tutoría recíproca", k:2, d:"En parejas, uno explica y el otro pregunta; a mitad de tiempo cambian."}
};
const GP_PASOS = {
  trabajo:["Cada grupo lee la consigna y reparte los roles.", "Resuelven juntos: quien coordina se asegura de que todos opinen.", "Quien registra anota lo que acordaron.", "Quien comunica lo presenta al curso."],
  rompe:["Grupo base (5 min): cada integrante recibe una parte distinta del tema.", "Grupo de expertos (15 a 20 min): se juntan quienes tienen la misma parte, la estudian y preparan cómo explicarla.", "Vuelta al grupo base (15 a 20 min): cada experto enseña su parte y el grupo arma una síntesis con todas.", "Cierre: preguntas individuales sobre todas las partes."],
  pds:["Piensa (2 min): cada uno responde solo, por escrito.", "Discute (4 min): en pareja comparan respuestas y acuerdan una.", "Comparte (5 min): algunas parejas, elegidas al azar, cuentan lo que acordaron."],
  cabezas:["Cada integrante tiene un número.", "El grupo resuelve la consigna y se asegura de que todos puedan explicar la respuesta.", "El docente sortea un número: responde quien lo tiene, en nombre de su grupo."],
  lapices:["Los lápices van al centro de la mesa.", "Cada integrante lee en voz alta una pregunta, por turnos.", "Discuten hasta ponerse de acuerdo: nadie escribe mientras tanto.", "Cuando todos entendieron, toman los lápices y cada uno escribe la respuesta en su carpeta."],
  tutoria:["Ronda 1 (10 min): el primero explica y el segundo pregunta.", "Ronda 2 (10 min): cambian los roles.", "Para preguntar: ¿por qué hiciste ese paso?, ¿cómo lo explicarías con un ejemplo?, ¿cómo sabés que está bien?, ¿qué pasaría si cambiamos un dato?"]
};
/* ---------- Datos del curso ---------- */
function gpDatos(c){ c.grupos = c.grupos || {}; const g = c.grupos; g.hist = g.hist || []; g.noJuntar = g.noJuntar || []; g.apoyo = g.apoyo || []; return g; }
const gpPar = (a, b) => a < b ? a + "|" + b : b + "|" + a;
function gpApoyos(c){
  const s = new Set(gpDatos(c).apoyo);
  try {
    const cur = norm(c.curso || "");
    ppiLeer().forEach(p => { const est = norm((p.v || {}).est || ""), pc = norm((p.v || {}).curso || ""); if (!est || (pc && cur && pc.replace(/\W/g, "") !== cur.replace(/\W/g, ""))) return; (c.alumnos || []).forEach(a => { const n = norm(a.n); if (n === est || n.includes(est) || est.includes(n.replace(/,/g, ""))) s.add(a.id); }); });
  } catch (e) { logSilencioso(e); }
  return s;
}
/* ---------- Ordenar por un criterio de la rúbrica ---------- */
function gpCriterios(c){
  const out = [], rubs = (() => { try { return rubricasDelCurso(c); } catch (e) { return []; } })(); if (!rubs.length) return out;
  const p = periodoActual(c);
  evalsDe(c, p).forEach(e => { const rb = rubs.find(x => x.id === rubDeEval(c, e.id, rubs)), hay = Object.values(c.rub || {}).some(x => x && Array.isArray(x[e.id]) && x[e.id].some(v => v != null)); if (hay) rb.r.rows.forEach((row, j) => out.push({v:`rc:${e.id}:${j}`, t:`${e.t || "Evaluación"}: ${row[0]}`, L:rb.r.head.length - 1})); });
  return out;
}
function gpNotaX(c, aid, base){
  if (base.startsWith("rc:")){
    const [, eid, j] = base.split(":"), lv = (((c.rub || {})[aid] || {})[eid]) || [], k = lv[+j];
    const cr = gpCriterios(c).find(x => x.v === base), L = cr ? cr.L : 4;
    return k == null ? null : Math.round((L - 1 - k) / Math.max(1, L - 1) * 100) / 10;
  }
  return gpNota(c, aid, base);
}
/* ---------- Mejora del armado: menos repeticiones, sin pares prohibidos, apoyos y conducta repartidos ---------- */
const GP_CN_MIN = 2;
function gpConductaNeg(c){
  const s = new Set(); if (!c) return s;
  let p = null; try { p = periodoActual(c); } catch (e) { logSilencioso(e); }
  alumnosActivos(c).forEach(a => { try { if (condDeC(c, a.id, p).neg.length >= GP_CN_MIN) s.add(a.id); } catch (e) { logSilencioso(e); } });
  return s;
}
const gpConReg = h => Object.values(h.reg || {}).some(m => m && Object.keys(m).length);
/* Lo que pesa al armar. Los grupos de hoy sin registro no cuentan como repetidos: se están eligiendo todavía */
function gpReglas(c){
  const D = gpDatos(c), H = new Map(), hoy = hoyIso();
  D.hist.filter(h => h.f !== hoy || gpConReg(h)).slice(-6).forEach((h, i, arr) => { const w = i === arr.length - 1 ? 3 : 1; (h.g || []).forEach(gr => { const ids = [...(gr.a || []), ...(gr.b || [])]; for (let x = 0; x < ids.length; x++) for (let y = x + 1; y < ids.length; y++){ const k = gpPar(ids[x], ids[y]); H.set(k, (H.get(k) || 0) + w); } }); });
  return {H, NJ:new Set(D.noJuntar.map(x => gpPar(x[0], x[1]))), AP:gpApoyos(c), CN:D.condSep ? gpConductaNeg(c) : new Set()};
}
function gpPenalidad(g, R){
  const ids = gpIds(g); let p = 0, ap = 0, cn = 0;
  for (let i = 0; i < ids.length; i++){ if (R.AP.has(ids[i])) ap++; if (R.CN.has(ids[i])) cn++; for (let j = i + 1; j < ids.length; j++){ const k = gpPar(ids[i], ids[j]); if (R.NJ.has(k)) p += 1000; p += (R.H.get(k) || 0) * 10; } }
  if (ap > 1) p += 60 * (ap - 1);
  if (ap && !g.acomp.length) p += 40;
  if (cn > 1) p += 50 * (cn - 1);
  return p;
}
function gpOptimizar(grupos, c, pos){
  const R = gpReglas(c), n = pos.size, lim = Math.max(2, Math.round(n / 4));
  /* Tope de distancia dentro de un grupo: nunca más que el armado base, con un margen chico */
  const span = g => { const r = gpIds(g).map(id => pos.get(id) || 0); return r.length ? Math.max(...r) - Math.min(...r) : 0; };
  const tope = Math.max(...grupos.map(span), Math.ceil(n / 2)) + Math.max(1, Math.round(n / 12));
  for (let vuelta = 0; vuelta < 60; vuelta++){
    let mejoro = false;
    for (let a = 0; a < grupos.length; a++) for (let b = a + 1; b < grupos.length; b++) for (const lado of ["acomp", "acompanados"]){
      const A = grupos[a], B = grupos[b];
      for (let i = 0; i < A[lado].length; i++) for (let j = 0; j < B[lado].length; j++){
        const x = A[lado][i], y = B[lado][j];
        if (Math.abs((pos.get(x.id) || 0) - (pos.get(y.id) || 0)) > lim) continue;
        const antes = gpPenalidad(A, R) + gpPenalidad(B, R);
        A[lado][i] = y; B[lado][j] = x;
        if (gpPenalidad(A, R) + gpPenalidad(B, R) < antes && span(A) <= tope && span(B) <= tope) mejoro = true; else { A[lado][i] = x; B[lado][j] = y; }
      }
    }
    if (!mejoro) break;
  }
  grupos.forEach(gpPares);
  return gpAvisos(c, grupos);
}
/* Lo que quedó y conviene mirar: se calcula también después de mover a alguien a mano */
function gpAvisos(c, grupos){
  const R = gpReglas(c), av = [], nom = id => { const a = (c.alumnos || []).find(x => x.id === id); return a ? gpNombre(a.n) : "—"; }; let rep = 0;
  grupos.forEach((g, i) => {
    const ids = gpIds(g);
    gpDatos(c).noJuntar.forEach(([x, y]) => { if (x !== y && ids.includes(x) && ids.includes(y)) av.push(`${nom(x)} y ${nom(y)} quedaron en el grupo ${i + 1}, y pediste no juntarlos.`); });
    const cn = ids.filter(id => R.CN.has(id)); if (cn.length > 1) av.push(`En el grupo ${i + 1} hay ${cn.length} estudiantes con registros a mejorar: ${cn.map(nom).join("; ")}.`);
    for (let x = 0; x < ids.length; x++) for (let y = x + 1; y < ids.length; y++) if (R.H.has(gpPar(ids[x], ids[y]))) rep++;
  });
  if (rep) av.push(`${rep === 1 ? "Una pareja ya trabajó junta" : `${rep} parejas ya trabajaron juntas`} hace poco. ${rep === 1 ? "Se repite" : "Se repiten"} para no alejar demasiado las notas dentro de un grupo.`);
  return av;
}
/* El armado completo, para esta pantalla y para el modo aula. Sin ninguna nota cargada, salen al azar.
   v es la vuelta de «Armar otros»: desde la tercera se mueve apenas el orden, para que siempre salgan distintos */
function gpLista(c, al, k, v, exacto){
  const con = al.filter(a => a.nota != null), N = con.map(a => a.nota), ancho = N.length ? Math.max(...N) - Math.min(...N) : 0;
  al.forEach(a => { a.az = con.length ? 0 : Math.random(); a.k = a.nota == null ? null : v > 2 ? a.nota + (Math.random() - .5) * ancho * .2 : a.nota; });
  const G = exacto ? Math.max(1, Math.floor(al.length / k)) : 0, gs = armarAcompanamiento(al, k, v, G);
  if (!gs.length) return {gs, av:[]};
  const C = con.sort((a, b) => b.k - a.k), S = al.filter(a => a.nota == null).sort((a, b) => a.az - b.az), m = Math.ceil(C.length / 2);
  const pos = new Map([...C.slice(0, m), ...S, ...C.slice(m)].map((a, i) => [a.id, i]));
  return {gs, av:gpOptimizar(gs, c, pos)};
}
const gpDos = est => est === "pds" || est === "tutoria";
const gpConRol = (est, k) => k > 2 && (est === "trabajo" || est === "lapices");
function gpPartes(t = GP.partes){ return String(t || "").split("\n").map(x => x.trim()).filter(Boolean).slice(0, 5); }
function gpK(){ const e = GP_EST[GP.est]; if (e && e.k) return e.k; if (GP.est === "rompe"){ const p = gpPartes().length; return Math.min(5, Math.max(3, p || GP.k)); } return GP.k; }
/* Lo que cambia al elegir otra forma de armar. Lo anterior queda a mano para volver */
function gpArmar(primera){
  const c = cursoSel(); if (!c) return;
  if (!primera && GP.grupos && GP.grupos.length) GP.prev = {grupos:GP.grupos, est:GP.est0, k:GP.k0, partes:GP.partes0, base:GP.base0};
  const r = gpLista(c, gpAlumnos(c), gpK(), GP.var, GP.est === "rompe");
  Object.assign(GP, {grupos:r.gs, avisos:r.av, hist:null, deHoy:false, sel:null, sorteo:""}); GP.salio.clear(); gpFijar();
  if (!primera) gpPintar();
}
function gpFijar(){ GP.est0 = GP.est; GP.k0 = GP.k; GP.partes0 = GP.partes; GP.base0 = GP.base; }
/* ---------- Lo que ve el curso ---------- */
/* p: qué parte del tema le toca (rompecabezas); si hay más integrantes que partes, dos comparten la misma */
function gpTexto(grupos, est, roles, partes, k){
  return grupos.map(g => {
    const R = roles && gpConRol(est, k) ? gpConRoles(g) : {}, L = [...g.acomp, ...g.acompanados].map(a => ({id:a.id, s:a.n, n:gpNombre(a.n), rol:R[a.id] || ""}));
    if (est === "tutoria") return L;   /* primero quien empieza explicando */
    L.sort((x, y) => x.s.localeCompare(y.s, "es"));
    if (est === "cabezas") L.forEach((a, i) => { a.rol = `Número ${i + 1}`; });
    if (est === "rompe") L.forEach((a, i) => { a.p = i % k; a.rol = `Parte ${a.p + 1}${partes[a.p] ? `: ${partes[a.p]}` : ""}`; });
    return L;
  });
}
const gpParaCurso = () => gpTexto(GP.grupos, GP.est, GP.roles, gpPartes(), gpK());
function gpExpertos(){
  const T = gpParaCurso().flat(), P = gpPartes(), out = [];
  for (let i = 0, K = gpK(); i < K; i++){
    const m = T.filter(a => a.p === i), n = Math.ceil(m.length / 5);
    for (let s = 0; s < n; s++) out.push({t:`Parte ${i + 1}${P[i] ? `: ${P[i]}` : ""}${n > 1 ? `, mesa ${s + 1}` : ""}`, m:m.filter((_, j) => j % n === s).map(a => a.n)});
  }
  return out;
}
/* Los grupos en pantalla completa. G: por grupo, {n, rol} o el texto de cada integrante */
const gpHtmlPantalla = G => `<ol class="gpm-g">${G.map((g, i) => `<li><b>${i + 1}</b><ul>${g.map(a => `<li>${esc(a.n || a)}${a.rol ? `<small>${esc(a.rol)}</small>` : ""}</li>`).join("")}</ul></li>`).join("")}</ol>`;
function gpProyectar(){
  let h = `<h2>${esc(GP_EST[GP.est].t)}</h2>${gpHtmlPantalla(gpParaCurso())}`;
  if (GP.est === "rompe") h += `<h2>Después, por partes</h2><ul class="gpm-g exp">${gpExpertos().map(x => `<li><b>${esc(x.t)}</b><ul>${x.m.map(n => `<li>${esc(n)}</li>`).join("")}</ul></li>`).join("")}</ul>`;
  pantallaGrande(h + `<h2>Cómo trabajamos</h2><ol class="gpm-pasos">${GP_PASOS[GP.est].map(p => `<li>${esc(p)}</li>`).join("")}</ol>`);
}
function modeloGruposAula(){
  const c = cursoSel(), G = gpParaCurso(), E = GP_EST[GP.est], una = gpDos(GP.est) ? "Pareja" : "Grupo", col = GP.est === "rompe" ? "Parte" : GP.est === "cabezas" ? "Número" : G.some(g => g.some(a => a.rol)) ? "Rol" : "";
  const secs = [{h:gpDos(GP.est) ? "Parejas" : "Grupos", tableOnly:true, table:{head:[una, "Integrantes", ...(col ? [col] : [])], w:col ? [1300, 4300, 3470] : [1300, 7770], rows:G.flatMap((g, i) => g.map((a, j) => [j === 0 ? `${una} ${i + 1}` : "", a.n, ...(col ? [a.rol] : [])]))}}];
  if (GP.est === "rompe") secs.push({h:"Grupos de expertos", tableOnly:true, table:{head:["Parte", "Integrantes"], w:[3600, 5470], rows:gpExpertos().map(x => [x.t, x.m.join("; ")])}});
  secs.push({h:"Cómo trabajamos", body:toList(GP_PASOS[GP.est])});
  return {inst:c.escuela || val("institucion") || "", titulo:E.t, subtitulo:`${c.curso}${c.materia ? " · " + nombreMateria(c.materia) : ""}`, faltaSub:"", datos:[["Fecha", fechaCortaIso(hoyIso())]], secs, firmas:null};
}
/* Autoevaluación del grupo: una hoja por grupo */
function modeloAutoevalGrupo(){
  const c = cursoSel(), G = gpParaCurso();
  const preg = [["¿Participaron todos los integrantes?", "☐ Sí     ☐ Más o menos     ☐ No"], ["¿Qué aprendiste hoy de alguien de tu grupo?", ""], ["¿Qué pudiste explicar vos?", ""], ["¿Qué harían distinto la próxima vez?", ""]];
  return {inst:c.escuela || "", titulo:"Autoevaluación del grupo", subtitulo:`${c.curso}${c.materia ? " · " + nombreMateria(c.materia) : ""}`, faltaSub:"", datos:[["Fecha", BLANCO]],
    secs:G.map((g, i) => ({h:`${gpDos(GP.est) ? "Pareja" : "Grupo"} ${i + 1}`, pageBreak:i > 0, lead:`Integrantes: ${g.map(a => a.n).join("; ")}`, sub:preg.map(([q, op]) => ({h:q, body:op, lineas:op ? 0 : 3}))})), firmas:null};
}
/* ---------- Guardar el agrupamiento (para no repetir y para el seguimiento) ---------- */
/* o: {est, base, k, rol:false si van sin roles, partes}. Mientras no haya un registro en clase, los grupos de hoy se
   reemplazan: probar varias combinaciones no llena la lista ni cuenta como haber trabajado juntos */
function gpGuardarHist(c, grupos, o){
  const D = gpDatos(c), u = D.hist[D.hist.length - 1], g = grupos.map(x => ({a:x.acomp.map(y => y.id), b:x.acompanados.map(y => y.id)}));
  let h = u && u.f === hoyIso() && !gpConReg(u) ? u : null;
  if (h){ delete h.rol; delete h.partes; } else { h = {id:nuevoIdC("gh"), f:hoyIso(), reg:{}}; D.hist.push(h); if (D.hist.length > 12) D.hist = D.hist.slice(-12); }
  Object.assign(h, o, {g}); cguardar(); return h;
}
function gpUsar(){
  const c = cursoSel(); if (!c || !GP.grupos || !GP.grupos.length) return;
  if (!GP.hist) GP.hist = gpGuardarHist(c, GP.grupos, {est:GP.est, base:GP.base, k:gpK(), ...(GP.roles ? {} : {rol:false}), ...(GP.est === "rompe" && gpPartes().length ? {partes:gpPartes()} : {})});
  gpAulaAlDia(c);
}
/* Los grupos de hoy de este curso, o null */
function gpDeHoy(c){ const L = gpDatos(c).hist, h = L[L.length - 1]; return h && h.f === hoyIso() && GP_EST[h.est] && (h.g || []).length ? h : null; }
function gpDeHist(c, h){
  const al = new Map(alumnosActivos(c).map(a => [a.id, a])), P = ids => (ids || []).map(id => al.get(id)).filter(Boolean).map(a => ({id:a.id, n:a.n, nota:gpNotaX(c, a.id, h.base || "per")}));
  return (h.g || []).map(x => { const g = {acomp:P(x.a), acompanados:P(x.b)}; gpPares(g); return g; });
}
const gpKDe = h => h.k || Math.min(5, Math.max(2, ...h.g.map(x => (x.a || []).length + (x.b || []).length)));
const gpAula = (c, h) => gpTexto(gpDeHist(c, h), h.est, h.rol !== false, h.partes || [], gpKDe(h)).map(g => g.map(a => a.n + (a.rol ? ` (${a.rol})` : "")));
function gpAulaAlDia(c){ if (AULA.cid === c.id && GP.hist && AULA.gref === GP.hist.id) AULA.grupos = gpAula(c, GP.hist); }
/* Después de mover a alguien a mano: si los grupos ya se usaron, el seguimiento y el modo aula cambian también */
function gpCambio(c, sacado){
  GP.avisos = gpAvisos(c, GP.grupos);
  if (GP.hist){
    if (sacado != null) Object.keys(GP.hist.reg || {}).forEach(f => { const m = GP.hist.reg[f] || {}, n = {}; Object.keys(m).forEach(i => { if (+i !== sacado) n[+i > sacado ? i - 1 : i] = m[i]; }); GP.hist.reg[f] = n; });
    GP.hist.g = GP.grupos.map(x => ({a:x.acomp.map(y => y.id), b:x.acompanados.map(y => y.id)})); cguardar(); gpAulaAlDia(c);
  }
}
function gpLugar(id){ for (const g of GP.grupos) for (const k of ["acomp", "acompanados"]){ const i = g[k].findIndex(y => y.id === id); if (i >= 0) return [g, k, i]; } return null; }
const gpSueltos = c => { const S = new Set(GP.grupos.flatMap(gpIds)); return gpAlumnos(c).filter(a => !S.has(a.id)); };
function gpFoco(id){ const b = [...$("gp-res").querySelectorAll("[data-gpal]")].find(x => x.dataset.gpal === id); if (b) b.focus({preventScroll:true}); }
function gpTocar(id){
  const c = cursoSel(), s = GP.sel, a = gpLugar(id), b = s && gpLugar(s.id);
  if (!s || s.id === id || (!a && !b)){ GP.sel = s && s.id === id ? null : a ? a[0][a[1]][a[2]] : gpSueltos(c).find(x => x.id === id); gpPintar(); gpFoco(id); return; }
  const otro = a ? a[0][a[1]][a[2]] : gpSueltos(c).find(x => x.id === id);
  if (a) a[0][a[1]][a[2]] = s; if (b) b[0][b[1]][b[2]] = otro;
  [a, b].forEach(x => x && gpPares(x[0])); GP.sel = null; gpCambio(c); gpPintar(); gpFoco(id);
  toast(a && b ? `${gpNombre(s.n)} y ${gpNombre(otro.n)} cambiaron de lugar.` : `${gpNombre(a ? s.n : otro.n)} entró en lugar de ${gpNombre(a ? otro.n : s.n)}.`);
}
function gpPasar(i){
  const c = cursoSel(), s = GP.sel, g = GP.grupos[i], b = s && gpLugar(s.id); if (!s || !g) return;
  let sacado = null;
  if (b){ b[0][b[1]].splice(b[2], 1); gpPares(b[0]); }
  (g.acomp.length <= g.acompanados.length && (!b || b[1] === "acomp") ? g.acomp : g.acompanados).push(s); gpPares(g);
  if (b && !gpIds(b[0]).length){ sacado = GP.grupos.indexOf(b[0]); GP.grupos.splice(sacado, 1); }
  GP.sel = null; gpCambio(c, sacado); gpPintar(); gpFoco(s.id); toast(`${gpNombre(s.n)} pasó al grupo ${GP.grupos.indexOf(g) + 1}.`);
}
/* ---------- Seguimiento: antes y después ---------- */
/* De cada estudiante, la última nota antes de ese día y la primera después. ac: a quienes acompañaron en su grupo */
function gpAntesDespues(c, h){
  const evs = (c.evals || []).filter(e => e.f).sort((a, b) => a.f.localeCompare(b.f)), antes = evs.filter(e => e.f < h.f).reverse(), despues = evs.filter(e => e.f > h.f);
  const nota = (aid, L) => { for (const e of L){ const n = notaEval(c, aid, e.id); if (n != null) return n; } return null; };
  const comp = (h.g || []).flatMap(g => [...(g.a || []).map(id => [id, false]), ...(g.b || []).map(id => [id, true])]).map(([id, ac]) => { const a = (c.alumnos || []).find(x => x.id === id); return a ? {n:gpNombre(a.n), ac, antes:nota(id, antes), despues:nota(id, despues)} : null; }).filter(f => f && f.antes != null && f.despues != null);
  return {comp, hay:despues.length > 0};
}
function htmlSeguimiento(c){
  const D = gpDatos(c); if (!D.hist.length) return `<p>Cuando muestres los grupos, los descargues o los lleves al modo aula, quedan guardados acá: así no se repiten las parejas y podés ver cómo les fue después.</p>`;
  const mx = maxC(c), x = v => Math.max(0, Math.min(100, v / mx * 100)).toFixed(1), prom = (L, k) => gpNum(L.reduce((a, f) => a + f[k], 0) / L.length);
  return D.hist.slice(-4).reverse().map(h => {
    const {comp, hay} = gpAntesDespues(c, h), A = comp.filter(f => f.ac).sort((a, b) => (b.despues - b.antes) - (a.despues - a.antes)), O = comp.filter(f => !f.ac), cu = {ayuda:{}, bien:{}};
    Object.values(h.reg || {}).forEach(m => Object.entries(m || {}).forEach(([i, v]) => { if (cu[v]) cu[v][+i + 1] = 1; }));
    const gr = o => { const L = Object.keys(o); return L.length === 1 ? `el grupo ${L[0]}` : `los grupos ${L.slice(0, -1).join(", ")} y ${L[L.length - 1]}`; }, reg = [Object.keys(cu.bien).length ? `${Object.keys(cu.bien).length === 1 ? "trabajó" : "trabajaron"} bien ${gr(cu.bien)}` : "", Object.keys(cu.ayuda).length ? `${Object.keys(cu.ayuda).length === 1 ? "pidió" : "pidieron"} ayuda ${gr(cu.ayuda)}` : ""].filter(Boolean).join("; ");
    const s = A.filter(f => f.despues > f.antes).length;
    return `<section><div class="gpm-seg-h"><h3>${esc(GP_EST[h.est] ? GP_EST[h.est].t : "Grupos")}, ${esc(fechaCortaIso(h.f))}</h3><button type="button" class="linkbtn" data-gpdel="${esc(h.id)}" aria-label="Quitar los grupos del ${esc(fechaCortaIso(h.f))}">Quitar</button></div>
      ${reg ? `<p>En clase, ${reg}.</p>` : ""}
      ${A.length ? `<p>${s === 0 ? "Nadie de quienes recibieron apoyo subió" : s === A.length ? (s === 1 ? "La persona que recibió apoyo subió" : `Las ${s} personas que recibieron apoyo subieron`) : `De ${A.length} que recibieron apoyo, ${s} ${s === 1 ? "subió" : "subieron"}`} la nota. En promedio pasaron de ${prom(A, "antes")} a ${prom(A, "despues")}${O.length ? `; quienes acompañaron, de ${prom(O, "antes")} a ${prom(O, "despues")}` : ""}.</p>
      <ul class="gpm-seg-l">${A.map(f => { const b = f.despues < f.antes, l = Math.min(f.antes, f.despues), m = Math.max(f.antes, f.despues); return `<li><span>${esc(f.n)}<small>${f.antes === f.despues ? `Sigue en ${esc(gpNum(f.antes))}` : `${b ? "Bajó" : "Subió"} de ${esc(gpNum(f.antes))} a ${esc(gpNum(f.despues))}`}</small></span><span class="gpm-tr" aria-hidden="true"><u${b ? ' class="baja"' : ""} style="left:${x(l)}%;width:${(x(m) - x(l)).toFixed(1)}%"></u><i style="left:${x(f.antes)}%"></i><i class="${b ? "baja" : "d"}" style="left:${x(f.despues)}%"></i></span></li>`; }).join("")}</ul>` : `<p class="hint">${hay ? "Faltan notas de antes o de después para comparar." : "Cuando cargues la próxima evaluación, acá vas a ver cómo les fue."}</p>`}</section>`;
  }).join("");
}
/* ---------- No juntar, apoyos y conducta ---------- */
function htmlRestricciones(c){
  const D = gpDatos(c), al = alumnosActivos(c), nom = id => { const a = (c.alumnos || []).find(x => x.id === id); return a ? gpNombre(a.n) : "—"; }, AP = gpApoyos(c), CN = gpConductaNeg(c);
  const opts = `<option value="">Elegí</option>${al.map(a => `<option value="${esc(a.id)}">${esc(gpNombre(a.n))}</option>`).join("")}`, ppi = [...AP].filter(id => !D.apoyo.includes(id));
  return `<p class="hint">Solo lo ves vos. Vale también para los grupos «Para acompañarse» del modo aula.</p>
    <section><h3>No juntar</h3>
      <div class="gp-njf"><select id="gp-nj1" aria-label="Primera persona">${opts}</select><select id="gp-nj2" aria-label="Segunda persona">${opts}</select><button type="button" class="btn btn-sm" data-gp="nj-add">No juntar</button></div>
      ${D.noJuntar.length ? `<ul class="gpm-nj">${D.noJuntar.map((p, i) => `<li>${esc(nom(p[0]))} y ${esc(nom(p[1]))} <button type="button" class="linkbtn" data-gpnjdel="${i}" aria-label="Quitar: ${esc(nom(p[0]))} y ${esc(nom(p[1]))}">Quitar</button></li>`).join("")}</ul>` : ""}</section>
    <section><h3>Quiénes necesitan apoyo</h3><p class="hint">Quedan con alguien que acompaña y repartidos entre los grupos.${ppi.length ? ` Con PPI cargado: ${ppi.map(nom).map(esc).join("; ")}.` : ""}</p>
      <div class="gp-ap">${al.map(a => `<label class="cond-check"><input type="checkbox" data-gpap="${esc(a.id)}"${AP.has(a.id) ? " checked" : ""}${ppi.includes(a.id) ? " disabled" : ""}> ${esc(gpNombre(a.n))}</label>`).join("")}</div></section>
    <section><h3>Conducta</h3><label class="cond-check"><input type="checkbox" data-gpcond="1"${D.condSep ? " checked" : ""}> Repartir a quienes tienen ${GP_CN_MIN} registros a mejorar, o más, en este período</label>
      <p class="hint">${CN.size ? `Hoy son: ${[...CN].map(nom).map(esc).join("; ")}.` : "Por ahora no hay nadie con esa cantidad."}</p></section>`;
}
/* ---------- Pantalla ---------- */
function gpBases(c){
  return [{v:"per", t:`Nota del período (${perCorto(c, periodoActual(c))})`}, {v:"anual", t:"Promedio de los períodos"}, ...evalsDe(c, periodoActual(c)).map(e => ({v:"ev:" + e.id, t:e.t || "Evaluación"})), ...gpCriterios(c).map(x => ({v:x.v, t:`Criterio de ${x.t}`}))];
}
function gpHtmlAjustes(c){
  const E = GP_EST[GP.est], v = gpVinieron(c);
  return `<p class="hint">${esc(E.d)}</p>
    <div class="cfg-grid"><div class="f"><label for="gp-base">Según</label><select id="gp-base">${gpBases(c).map(b => `<option value="${esc(b.v)}"${GP.base === b.v ? " selected" : ""}>${esc(b.t)}</option>`).join("")}</select></div>
      ${E.k ? "" : GP.est === "rompe" ? `<div class="f"><label for="gp-partes">Partes del tema, una por renglón (de 3 a 5)</label><textarea id="gp-partes" rows="4" placeholder="Primera ley de Newton">${esc(GP.partes)}</textarea></div>` : `<div class="f"><label for="gp-k">Integrantes</label><select id="gp-k">${[[2, "En parejas"], [3, "De a 3"], [4, "De a 4"], [5, "De a 5"]].map(([n, l]) => `<option value="${n}"${GP.k === n ? " selected" : ""}>${l}</option>`).join("")}</select></div>`}</div>
    <div class="gpm-op">${v ? `<label class="cond-check"><input type="checkbox" id="gp-pres"${GP.pres ? " checked" : ""}> Solo quienes vinieron hoy</label>` : ""}<label class="cond-check" id="gp-l-roles"${gpConRol(GP.est, gpK()) ? "" : " hidden"}><input type="checkbox" id="gp-roles"${GP.roles ? " checked" : ""}> Con roles</label><label class="cond-check"><input type="checkbox" id="gp-ver"${GP.ver ? " checked" : ""}> Ver las notas</label></div>`;
}
function gpResumen(c){
  const G = GP.grupos, T = {}, tot = G.reduce((a, g) => a + gpIds(g).length, 0), dos = gpDos(GP.est) || G.every(g => gpIds(g).length === 2); G.forEach(g => { const n = gpIds(g).length; T[n] = (T[n] || 0) + 1; });
  const K = Object.keys(T).map(Number).sort((a, b) => b - a), una = G.length === 1, t = K.length === 1 ? (dos ? (una ? "1 pareja" : `${G.length} parejas`) : `${G.length} ${una ? "grupo" : "grupos"} de ${K[0]}`) : dos && K.join() === "3,2" ? `${T[2]} ${T[2] === 1 ? "pareja" : "parejas"} y ${T[3]} ${T[3] === 1 ? "trío" : "tríos"}` : `${G.length} grupos: ${K.map(k => `${T[k]} de ${k}`).join(", ").replace(/, ([^,]*)$/, " y $1")}`;
  const act = alumnosActivos(c).length, sin = G.flatMap(g => [...g.acomp, ...g.acompanados]).filter(a => a.nota == null), nada = sin.length === tot;
  const D = [GP.deHoy ? "Son los que usaste hoy." : "", tot === act ? `Está todo el curso, ${act}.` : gpVinieron(c) && GP.pres ? `Están quienes vinieron hoy, ${tot} de ${act}.` : `Están ${tot} de ${act}.`,
    nada ? "Todavía no hay notas para ordenar, así que salieron al azar." : sin.length ? `Sin nota, van en el medio: ${sin.map(a => gpNombre(a.n)).join("; ")}.` : ""];
  return {t, d:D.filter(Boolean).join(" "), nada};
}
function gpHtmlMesas(c){
  if (!GP.grupos || !GP.grupos.length) return `<p>Este curso todavía no tiene estudiantes. Cargalos en «Datos del curso».</p>`;
  const S = gpResumen(c), PC = gpParaCurso(), AP = gpApoyos(c), m = gpAsis(c), dos = gpDos(GP.est), tut = GP.est === "tutoria", sueltos = gpSueltos(c), rot = !S.nada || tut;
  const boton = a => `<button type="button" class="gpm-p" data-gpal="${esc(a.id)}" aria-pressed="${!!(GP.sel && GP.sel.id === a.id)}">${esc(gpNombre(a.n))}</button>`;
  const mesa = (g, i) => {
    const rol = {}; PC[i].forEach(x => { rol[x.id] = x.rol; });
    const fila = (a, ac) => { const q = ac && rot ? (g.pares.find(p => p.de.id === a.id) || {a:[]}).a : [], D = [rol[a.id] ? esc(rol[a.id]) : "", AP.has(a.id) ? "Necesita apoyo" : "", m[a.id] === "A" ? "Hoy faltó" : ""].filter(Boolean);
      return `<li>${boton(a)}${GP.ver || D.length ? `<small>${GP.ver ? `<b>${esc(gpNum(a.nota))}</b> ` : ""}${D[0] || ""}</small>` : ""}${D.slice(1).map(t => `<small>${t}</small>`).join("")}${q.length > 1 ? `<small>${tut ? "Explica" : "Acompaña"} a ${esc(q.map(x => gpNombre(x.n).split(" ")[0]).join(" y "))}</small>` : q.length ? `<span class="sr-only">${tut ? "Empieza explicando a" : "Acompaña a"} ${esc(gpNombre(q[0].n))}</span>` : ""}</li>`; };
    const aca = GP.sel && !gpIds(g).includes(GP.sel.id);
    return `<li class="gpm"><h3 class="gpm-n"><span class="sr-only">${dos ? "Pareja" : "Grupo"} </span>${i + 1}</h3><ul class="gpm-a">${g.acomp.map(a => fila(a, true)).join("")}</ul><ul class="gpm-b">${g.acompanados.map(a => fila(a, false)).join("")}</ul>${aca ? `<button type="button" class="btn btn-sm gpm-aca" data-gpaca="${i}">Pasar a este</button>` : ""}</li>`;
  };
  return `<p class="gpm-tot">${esc(S.t)}</p><p class="hint">${esc(S.d)}${GP.prev ? ` <button type="button" class="linkbtn" data-gp="volver">Volver a los anteriores</button>` : ""}</p>
    ${GP.avisos.length ? `<ul class="lc-av">${GP.avisos.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    <p class="hint" id="gp-ay">${GP.sel ? `Elegiste a ${esc(gpNombre(GP.sel.n))}. Tocá a otra persona para que cambien de lugar, o «Pasar a este» en un grupo.` : `${!rot ? "" : tut ? "A la izquierda, quien empieza explicando. " : "A la izquierda, quien acompaña; enfrente, a quién. "}Tocá un nombre para cambiarlo de lugar.`}</p>
    ${sueltos.length ? `<div class="gpm-sin"><b>Sin grupo</b>${sueltos.map(boton).join("")}</div>` : ""}
    <ol class="gpm-l">${GP.grupos.map(mesa).join("")}</ol>
    ${GP.est === "rompe" ? `<h3 class="gpm-h">Después, los grupos de expertos</h3><ul class="gpm-exp">${gpExpertos().map(x => `<li><b>${esc(x.t)}</b>${esc(x.m.join("; "))}</li>`).join("")}</ul>` : ""}`;
}
function htmlGrupos(){
  const c = cursoSel(); if (!c) return `<p class="hint">Elegí un curso.</p>`;
  return `<fieldset class="gpm-est"><legend>Cómo van a trabajar</legend>${Object.entries(GP_EST).map(([v, e]) => `<label><input type="radio" name="gp-est" value="${v}"${GP.est === v ? " checked" : ""}>${esc(e.t)}</label>`).join("")}</fieldset>
    <div class="gpm-aj" id="gp-aj"></div><div id="gp-res"></div>
    <div class="gpm-sor" id="gp-sor" hidden><button type="button" class="btn btn-sm" data-gp="sortear">Sortear un número</button><button type="button" class="btn btn-sm" data-gp="sortear-g">Sortear un grupo</button><p role="status" id="gp-sorteo"></p><button type="button" class="btn btn-sm" data-gp="sorteo-ver" hidden>Pantalla completa</button></div>
    <div class="cur-bar gpm-bar"><button type="button" class="btn btn-primary" data-gp="proyectar">Mostrar al curso</button><button type="button" class="btn" data-gp="aula">Llevar al modo aula</button><button type="button" class="btn" data-gp="otra">Armar otros</button><button type="button" class="btn" data-gp="word">Descargar en Word</button></div>
    <p class="hint" id="gp-pie"></p><p class="sr-only" role="status" id="gp-voz"></p>
    <details class="cur-sub"><summary>Cómo se trabaja</summary><div class="gpm-in"><ol id="gp-pasos"></ol><div class="cur-bar"><button type="button" class="btn btn-sm" data-gp="autoeval">Autoevaluación para cada grupo</button></div></div></details>
    <details class="cur-sub" id="gp-restr"><summary>No juntar, apoyos y conducta</summary><div class="gpm-in" id="gp-restr-in"></div></details>
    <details class="cur-sub" id="gp-seg"><summary>Cómo les fue con los grupos anteriores</summary><div class="gpm-in" id="gp-seg-in"></div></details>
    <details class="cur-sub"><summary>Cómo los arma Lapacho</summary><div class="gpm-in"><p>Ordena el curso por la nota que elijas y lo dobla al medio: cada grupo junta estudiantes de la mitad de arriba con los que están enfrente en la mitad de abajo. Quien acompaña sabe un poco más, pero no tanto como para desanimar: el mejor promedio queda con estudiantes del medio, nunca con el más bajo.</p><p>Después evita repetir parejas de los últimos agrupamientos y respeta lo que marcaste en «No juntar, apoyos y conducta».</p></div></details>`;
}
/* Todo de nuevo: al abrir. Lo demás se actualiza por partes, sin tocar el campo que se está usando */
function renderGrupos(){ const P = $("gp-panel"), c = cursoSel(); if (!P) return; P.innerHTML = htmlGrupos(); if (!c) return; gpPintarAj(); gpPintarSeg(); $("gp-restr-in").innerHTML = htmlRestricciones(c); gpPintar(true); }
function gpPintarAj(){ $("gp-aj").innerHTML = gpHtmlAjustes(cursoSel()); }
function gpPintarSeg(){ $("gp-seg-in").innerHTML = htmlSeguimiento(cursoSel()); }
function gpPintar(callado){
  const c = cursoSel(); if (!c || !$("gp-res")) return; const hay = GP.grupos && GP.grupos.length;
  $("gp-res").innerHTML = gpHtmlMesas(c);
  $("gp-sor").hidden = GP.est !== "cabezas" || !hay; $("gp-sorteo").textContent = GP.sorteo; document.querySelector('[data-gp="sorteo-ver"]').hidden = !GP.sorteo;
  const L = $("gp-l-roles"); if (L) L.hidden = !gpConRol(GP.est, gpK());
  $("gp-pasos").innerHTML = GP_PASOS[GP.est].map(p => `<li>${esc(p)}</li>`).join("");
  $("gp-pie").textContent = GP.est === "tutoria" ? "El curso ve los nombres, con quien empieza explicando en primer lugar. Las notas no aparecen." : "El curso ve los nombres por orden alfabético, sin las notas ni quién acompaña a quién.";
  if (!callado && hay && !GP.sel) $("gp-voz").textContent = gpResumen(c).t;
}
function gpSortear(k){
  const G = GP.grupos, T = G.map(g => gpIds(g).length), K = Math.max(...T);
  if (k === "sortear"){ const n = 1 + Math.floor(Math.random() * K); GP.sorteo = `Responde el número ${n}${T.some(t => t < n) ? `. Donde no hay ${n}, responde el 1` : ""}`; }
  else { if (GP.salio.size >= G.length) GP.salio.clear(); const L = G.map((_, i) => i).filter(i => !GP.salio.has(i)), i = L[Math.floor(Math.random() * L.length)]; GP.salio.add(i); GP.sorteo = `Le toca al grupo ${i + 1}`; }
  $("gp-sorteo").textContent = GP.sorteo; document.querySelector('[data-gp="sorteo-ver"]').hidden = false;
}
function bindGrupos(){
  const D = $("grdlg"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  const otra = () => { GP.var = 0; gpArmar(); }, restr = () => { $("gp-restr-in").innerHTML = htmlRestricciones(cursoSel()); };
  D.addEventListener("input", e => {
    if (e.target.id !== "gp-partes") return;
    const k = gpK(); GP.partes = e.target.value; if (gpK() !== k) otra(); else { GP.partes0 = GP.partes; GP.hist = null; gpPintar(true); }
  });
  D.addEventListener("change", e => {
    const t = e.target, c = cursoSel(); if (!c) return;
    if (t.dataset.gpap){ const G = gpDatos(c), i = G.apoyo.indexOf(t.dataset.gpap); if (t.checked && i < 0) G.apoyo.push(t.dataset.gpap); if (!t.checked && i >= 0) G.apoyo.splice(i, 1); cguardar(); otra(); return; }
    if (t.dataset.gpcond){ gpDatos(c).condSep = t.checked; cguardar(); otra(); return; }
    if (t.name === "gp-est"){
      GP.est = t.value;
      if (GP.est === "rompe" && !GP.partes){ const P = (ausFuente(c, [hoyIso()]) || {}).P, L = consignasDe((P && P.v && P.v.contenidos) || "").slice(0, 4); if (L.length >= 3) GP.partes = L.join("\n"); }
      gpPintarAj(); otra();
    }
    else if (t.id === "gp-base"){ GP.base = t.value; otra(); }
    else if (t.id === "gp-k"){ GP.k = +t.value; otra(); }
    else if (t.id === "gp-pres"){ GP.pres = t.checked; otra(); }
    else if (t.id === "gp-roles"){ GP.roles = t.checked; if (GP.hist){ if (GP.roles) delete GP.hist.rol; else GP.hist.rol = false; cguardar(); gpAulaAlDia(c); } gpPintar(true); }
    else if (t.id === "gp-ver"){ GP.ver = t.checked; gpPintar(true); }
  });
  D.addEventListener("click", e => {
    const c = cursoSel(), b = e.target.closest("button"); if (!b || !c) return;
    const d = b.dataset;
    if (d.gpal){ gpTocar(d.gpal); return; }
    if (d.gpaca){ gpPasar(+d.gpaca); return; }
    if (d.gpnjdel){ const G = gpDatos(c), [x] = G.noJuntar.splice(+d.gpnjdel, 1); cguardar(); restr(); otra(); $("gp-nj1").focus({preventScroll:true}); toast("Pueden volver a trabajar en el mismo grupo.", {label:"Deshacer", fn:() => { gpDatos(c).noJuntar.push(x); cguardar(); if (D.open && cursoSel() === c){ restr(); otra(); } }}); return; }
    if (d.gpdel){ const G = gpDatos(c), i = G.hist.findIndex(h => h.id === d.gpdel); if (i < 0) return; const h = G.hist[i], era = GP.hist === h; G.hist.splice(i, 1); if (era) GP.hist = null; if (AULA.gref === h.id) AULA.gref = ""; cguardar(); gpPintarSeg(); $("gp-seg").querySelector("summary").focus({preventScroll:true}); toast("Se quitó ese agrupamiento.", {label:"Deshacer", fn:() => { const L = gpDatos(c).hist; L.splice(Math.min(i, L.length), 0, h); if (era) GP.hist = h; cguardar(); if (D.open && cursoSel() === c) gpPintarSeg(); }}); return; }
    const k = d.gp; if (!k) return;
    if (k === "nj-add"){ const x = $("gp-nj1").value, y = $("gp-nj2").value, G = gpDatos(c); if (!x || !y || x === y){ toast("Elegí dos personas distintas."); return; } if (!G.noJuntar.some(p => gpPar(p[0], p[1]) === gpPar(x, y))) G.noJuntar.push([x, y]); cguardar(); restr(); otra(); $("gp-nj1").focus({preventScroll:true}); return; }
    if (!GP.grupos || !GP.grupos.length){ toast("Este curso todavía no tiene estudiantes."); return; }
    if (k === "otra"){ GP.var++; gpArmar(); }
    else if (k === "volver"){ const p = GP.prev; if (!p) return; Object.assign(GP, {grupos:p.grupos, est:p.est, k:p.k, partes:p.partes, base:p.base, prev:null, hist:null, deHoy:false, sel:null, sorteo:""}); GP.salio.clear(); gpFijar(); GP.avisos = gpAvisos(c, GP.grupos); const r = D.querySelector(`[name="gp-est"][value="${GP.est}"]`); if (r) r.checked = true; gpPintarAj(); gpPintar(); const o = D.querySelector('[data-gp="otra"]'); if (o) o.focus({preventScroll:true}); }
    else if (k === "sortear" || k === "sortear-g") gpSortear(k);
    else if (k === "sorteo-ver") pantallaGrande(`<p class="g-azar">${esc(GP.sorteo)}</p>`);
    else if (k === "autoeval") bajarDoc(modeloAutoevalGrupo(), `autoevaluacion-grupos-${slug(c.curso || "curso")}`, "docx", "Autoevaluación descargada.");
    else {
      gpUsar(); gpPintarSeg();
      if (k === "proyectar") gpProyectar();
      else if (k === "word") bajarDoc(modeloGruposAula(), `grupos-${slug(c.curso || "curso")}`, "docx", "Grupos descargados.");
      else if (k === "aula"){ AULA.cid = c.id; AULA.llevados = true; AULA.gref = GP.hist.id; AULA.grupos = gpAula(c, GP.hist); toast("Los grupos quedaron en el modo aula, en «Herramientas»."); }
    }
  });
  document.addEventListener("click", e => { if (e.target.closest("[data-act=\"grupos-notas\"]")){ e.stopImmediatePropagation(); abrirGrupos(); } }, true);
  /* Registro rápido en el modo aula */
  document.addEventListener("click", e => {
    const r = e.target.closest("[data-greg]"); if (!r) return;
    const c = (cdatos().cursos || []).find(x => x.id === AULA.cid) || cursoSel(); if (!c) return;
    const h = gpDatos(c).hist.find(x => x.id === AULA.gref); if (!h) return;
    const [i, v] = r.dataset.greg.split(":"), f = hoyIso(); h.reg = h.reg || {}; h.reg[f] = h.reg[f] || {};
    if (h.reg[f][i] === v) delete h.reg[f][i]; else h.reg[f][i] = v;
    cguardar(); try { renderAula("herr"); } catch (err) { logSilencioso(err); }
  });
}
/* Abre con los grupos de hoy, si ya se usaron; si no, arma unos nuevos */
function abrirGrupos(){
  const c = cursoSel(); if (!c){ toast("Elegí un curso."); return; }
  if (GP.cid !== c.id) Object.assign(GP, {cid:c.id, est:"trabajo", base:"per", partes:"", pres:true});
  Object.assign(GP, {var:0, sel:null, prev:null, sorteo:"", hist:null, deHoy:false, avisos:[]}); GP.salio.clear();
  const h = gpDeHoy(c);
  if (h){
    const k = gpKDe(h); Object.assign(GP, {est:h.est, base:h.base || "per", roles:h.rol !== false, partes:(h.partes || []).join("\n"), hist:h, deHoy:true}); if (!GP_EST[h.est].k) GP.k = k;
    GP.grupos = gpDeHist(c, h); GP.avisos = gpAvisos(c, GP.grupos); gpFijar();
  }
  if (!gpBases(c).some(b => b.v === GP.base)) GP.base = GP.base0 = "per";
  if (!h) gpArmar(true);
  renderGrupos(); abrirDialogo("grdlg");
}
/* Modo aula: «Para acompañarse» guarda el agrupamiento y muestra el registro rápido */
function armarGrupos(c, n, modo){
  if (modo !== "acomp"){ AULA.gref = ""; return armarGruposBase(c, n, modo); }
  const k = Math.max(2, n || 4); AULA.grV = AULA.gref ? (AULA.grV || 0) + 1 : 0;
  const {gs} = gpLista(c, presentesHoy(c).map(a => ({id:a.id, n:a.n, nota:gpNota(c, a.id, "per")})), k, AULA.grV);
  const h = gpGuardarHist(c, gs, {est:"trabajo", base:"per", k}); AULA.gref = h.id;
  return gpAula(c, h);
}
function htmlAulaHerr(c){
  const h = htmlAulaHerrBase(c);
  const H = AULA.gref && c ? gpDatos(c).hist.find(x => x.id === AULA.gref) : null;
  if (!H || !AULA.grupos.length) return h;
  const m = ((H.reg || {})[hoyIso()]) || {};
  const ol = `<ol class="grupos gp-reg">${AULA.grupos.map((g, i) => `<li>${aulaGrupo(g)}<span class="gp-regb"><button type="button" class="btn btn-sm" data-greg="${i}:ayuda" aria-pressed="${m[i] === "ayuda"}">Pidió ayuda</button><button type="button" class="btn btn-sm" data-greg="${i}:bien" aria-pressed="${m[i] === "bien"}">Trabajó bien</button></span></li>`).join("")}</ol><p class="hint">Marcá cómo trabaja cada grupo: lo ves después en «Notas», con «Armar grupos con estas notas».</p>`;
  return h.replace(/<ol class="grupos">[\s\S]*?<\/ol>/, () => ol);
}

/* ============================================================
   Versión 42: dinámicas con evidencia y actividades para cuando el
   docente no está.
   - Banco de preguntas conceptuales (opciones armadas con las ideas
     previas más frecuentes) para instrucción entre pares,
     minipizarras y juego por equipos, con proyección.
   - Dinámicas nuevas: instrucción entre pares, práctica de
     recuperación, vaciado de memoria, minipizarras, preguntas
     metacognitivas para resolver problemas, predecir-observar-
     explicar y juego de preguntas.
   - Actividades para cuando el docente adelanta una hora, falta o
     está de licencia: una hoja para que el curso avance solo con los
     temas que siguen, indicaciones para quien queda a cargo y las
     respuestas para el docente.
   ============================================================ */
const PC_L = ["A", "B", "C", "D"];
/* g: grupo; a: área (cn o mat); k: palabras clave; ok: opción correcta; por: explicación; err: la idea que suele llevar a la opción equivocada */
const PREG_CONC = [
  {id:"inercia1", g:"Fuerzas y movimiento", a:"cn", k:"inercia newton primera ley movimiento fuerza espacio",
   q:"Un astronauta empuja una caja en el espacio, lejos de cualquier planeta, y la suelta. ¿Qué hace la caja?",
   op:["Se detiene enseguida.", "Sigue moviéndose en línea recta con la misma velocidad.", "Se frena de a poco hasta quedarse quieta.", "Vuelve hacia el astronauta."], ok:1,
   por:"Sin fuerzas que la frenen o la desvíen, la caja mantiene su velocidad: es la inercia (primera ley de Newton).",
   err:"La opción C sale de pensar que el movimiento «se gasta». En la Tierra los objetos se frenan por el rozamiento, no porque se les acabe la fuerza."},
  {id:"fuerza1", g:"Fuerzas y movimiento", a:"cn", k:"fuerza fuerzas peso lanzamiento tiro vertical dinamica newton",
   q:"Una pelota sube después de que la lanzaron hacia arriba. Mientras sube, sin contar el aire, ¿qué fuerzas actúan sobre ella?",
   op:["Solo el peso, hacia abajo.", "La fuerza del lanzamiento hacia arriba y el peso hacia abajo.", "Ninguna fuerza.", "Solo la fuerza del lanzamiento, hacia arriba."], ok:0,
   por:"Una vez que la pelota se separa de la mano, la única fuerza es el peso. La pelota sigue subiendo por su velocidad, que el peso va disminuyendo.",
   err:"La opción B es la más elegida: se piensa que la fuerza de la mano viaja con la pelota. La mano dejó de empujar cuando la pelota se soltó."},
  {id:"caida1", g:"Fuerzas y movimiento", a:"cn", k:"caida libre gravedad aceleracion galileo peso",
   q:"Se sueltan a la vez, desde la misma altura, dos bolitas de acero del mismo tamaño: una de 50 g y otra de 200 g. Sin tener en cuenta el aire, ¿cuál llega primero al piso?",
   op:["La de 200 g.", "La de 50 g.", "Llegan juntas.", "Depende de la altura."], ok:2,
   por:"Sin aire, todos los cuerpos caen con la misma aceleración (unos 9,8 m/s²), sin importar su masa.",
   err:"La opción A sale de la idea de que lo más pesado cae más rápido. La diferencia que vemos en la vida diaria la produce el aire, sobre todo en objetos livianos y anchos."},
  {id:"masa1", g:"Fuerzas y movimiento", a:"cn", k:"masa peso gravedad luna kilogramo",
   q:"Una astronauta tiene 60 kg de masa en la Tierra. En la Luna, donde la gravedad es unas seis veces menor, ¿cuál es su masa?",
   op:["10 kg.", "60 kg.", "360 kg.", "0 kg."], ok:1,
   por:"La masa es la cantidad de materia y no cambia de un lugar a otro. Lo que cambia es el peso: en la Luna pesa unas seis veces menos.",
   err:"La opción A confunde la masa con el peso."},
  {id:"accion1", g:"Fuerzas y movimiento", a:"cn", k:"accion reaccion tercera ley newton choque interaccion fuerzas",
   q:"Un camión choca de frente contra un auto chico. Durante el choque, ¿quién hace más fuerza sobre el otro?",
   op:["El camión sobre el auto.", "El auto sobre el camión.", "Los dos hacen la misma fuerza.", "Ninguno hace fuerza."], ok:2,
   por:"Por la tercera ley de Newton, las fuerzas son iguales y de sentido contrario. El auto, con mucha menos masa, cambia mucho más su velocidad: por eso sufre más daño.",
   err:"La opción A confunde la fuerza con su efecto."},
  {id:"veloc1", g:"Fuerzas y movimiento", a:"cn", k:"velocidad rapidez movimiento rectilineo uniforme mru distancia tiempo cinematica",
   q:"Un colectivo recorre 60 km en 1 hora y 30 minutos a velocidad constante. ¿Cuál es su velocidad?",
   op:["60 km/h.", "40 km/h.", "90 km/h.", "Unos 46 km/h."], ok:1,
   por:"1 hora y 30 minutos son 1,5 h. v = d / t = 60 km / 1,5 h = 40 km/h.",
   err:"La opción D sale de escribir 1 h 30 min como 1,30 h: media hora es 0,5 h."},
  {id:"acel1", g:"Fuerzas y movimiento", a:"cn", k:"aceleracion mruv movimiento variado velocidad cinematica",
   q:"Un auto pasa de 0 a 20 m/s en 10 segundos. ¿Cuál es su aceleración media?",
   op:["200 m/s².", "2 m/s².", "0,5 m/s².", "20 m/s."], ok:1,
   por:"a = cambio de velocidad / tiempo = 20 m/s ÷ 10 s = 2 m/s²: cada segundo gana 2 m/s.",
   err:"La opción A multiplica en lugar de dividir; la D confunde la aceleración con la velocidad."},
  {id:"roza1", g:"Fuerzas y movimiento", a:"cn", k:"rozamiento friccion fuerza movimiento velocidad constante",
   q:"Empujás una caja por el piso y se mueve a velocidad constante. ¿Cómo es la fuerza con que la empujás comparada con el rozamiento?",
   op:["Mayor que el rozamiento.", "Igual al rozamiento.", "Menor que el rozamiento.", "No hay rozamiento si la caja se mueve."], ok:1,
   por:"Si la velocidad no cambia, las fuerzas están equilibradas: el empuje es igual al rozamiento. Hace falta más fuerza solo para acelerarla.",
   err:"La opción A sale de pensar que para que algo se mueva tiene que haber una fuerza mayor en ese sentido."},
  {id:"energ1", g:"Energía", a:"cn", k:"energia conservacion transformacion rebote mecanica disipacion",
   q:"Una pelota rebota y cada vez sube menos, hasta quedarse quieta. ¿Qué pasó con su energía?",
   op:["Desapareció.", "Se transformó, sobre todo en calor y sonido.", "Quedó guardada en la pelota como energía potencial.", "Se la llevó la gravedad."], ok:1,
   por:"La energía no se crea ni se destruye: en cada rebote una parte se transforma en energía térmica y sonido que se dispersan en el ambiente.",
   err:"La opción A sale de la idea de que la energía se gasta y desaparece."},
  {id:"cinet1", g:"Energía", a:"cn", k:"energia cinetica velocidad frenado masa",
   q:"Si un auto duplica su velocidad, ¿cómo cambia su energía cinética?",
   op:["Se duplica.", "Se cuadruplica.", "No cambia.", "Se reduce a la mitad."], ok:1,
   por:"Ec = ½ · m · v². Como la velocidad está al cuadrado, al doble de velocidad hay cuatro veces más energía. Por eso la distancia para frenar crece tanto con la velocidad.",
   err:"La opción A supone que la energía es proporcional a la velocidad."},
  {id:"potenc1", g:"Energía", a:"cn", k:"energia potencial gravitatoria altura rampa trabajo",
   q:"Se sube una caja de 10 kg al primer piso por la escalera y otra igual por una rampa larga, hasta la misma altura. ¿Cuál gana más energía potencial?",
   op:["La de la escalera.", "La de la rampa.", "Las dos ganan lo mismo.", "Depende de cuánto se tarde."], ok:2,
   por:"La energía potencial gravitatoria depende de la masa y de la altura (Ep = m · g · h), no del camino.",
   err:"La opción B sale de pensar que un camino más largo da más energía. La rampa permite hacer menos fuerza, pero a lo largo de más distancia."},
  {id:"calor1", g:"Calor y temperatura", a:"cn", k:"calor temperatura energia termica termodinamica",
   q:"Una taza y una olla llenas de agua están a 80 °C. ¿Cuál puede derretir más hielo?",
   op:["La taza.", "La olla.", "Las dos igual, porque están a la misma temperatura.", "Ninguna de las dos."], ok:1,
   por:"A la misma temperatura, la olla tiene mucha más agua y puede ceder mucha más energía. Temperatura y calor no son lo mismo.",
   err:"La opción C confunde la temperatura con la energía que un cuerpo puede transferir."},
  {id:"calor2", g:"Calor y temperatura", a:"cn", k:"conduccion conductores aislantes calor equilibrio termico temperatura metal",
   q:"A la mañana tocás una baranda de metal y un banco de madera que estuvieron toda la noche afuera. El metal se siente más frío. ¿Por qué?",
   op:["El metal está a menor temperatura que la madera.", "El metal conduce mejor el calor y le saca energía a tu mano más rápido.", "La madera produce calor.", "El metal guarda el frío."], ok:1,
   por:"Los dos están a la misma temperatura (la del ambiente). La sensación depende de qué tan rápido el material conduce la energía desde la mano.",
   err:"La opción A es la más elegida: confunde la sensación térmica con la temperatura."},
  {id:"calor3", g:"Calor y temperatura", a:"cn", k:"abrigo aislante calor transmision conduccion",
   q:"¿Por qué un abrigo de lana nos mantiene calientes?",
   op:["Porque produce calor.", "Porque frena la pérdida de la energía de nuestro cuerpo.", "Porque absorbe el frío.", "Porque sube la temperatura del aire."], ok:1,
   por:"La lana y el aire que queda atrapado entre sus fibras son aislantes: frenan la transferencia de energía desde el cuerpo hacia el ambiente.",
   err:"La opción A sale de la experiencia cotidiana de «abrigarse para darse calor»."},
  {id:"hierve1", g:"Calor y temperatura", a:"cn", k:"ebullicion cambio estado temperatura hervir calor",
   q:"Mientras el agua hierve en la pava, ¿qué pasa con su temperatura?",
   op:["Sube sin parar mientras siga en el fuego.", "Se mantiene constante, cerca de 100 °C.", "Baja.", "Sube y baja todo el tiempo."], ok:1,
   por:"Durante el cambio de estado, la energía que recibe el agua se usa para pasar de líquido a vapor y la temperatura se mantiene constante (cerca de 100 °C; un poco menos en lugares altos).",
   err:"La opción A supone que mientras se entrega calor la temperatura siempre sube."},
  {id:"burbu1", g:"Materia y presión", a:"cn", k:"estados agregacion ebullicion evaporacion vapor particulas cambio estado",
   q:"¿Qué hay dentro de las burbujas grandes que se forman cuando el agua hierve?",
   op:["Aire.", "Vapor de agua.", "Oxígeno e hidrógeno separados.", "Nada: están vacías."], ok:1,
   por:"Las burbujas son agua en estado gaseoso: vapor de agua. Es un cambio de estado, no una descomposición del agua.",
   err:"La opción A es la más frecuente. La C confunde un cambio de estado con una reacción química."},
  {id:"part1", g:"Materia y presión", a:"cn", k:"particulas modelo estados materia gas liquido evaporacion",
   q:"Cuando el agua pasa de líquido a vapor, ¿qué cambia en sus partículas?",
   op:["Se hacen más grandes.", "Se separan más y se mueven más rápido.", "Se transforman en otra sustancia.", "Desaparecen."], ok:1,
   por:"Las partículas siguen siendo de agua y del mismo tamaño: lo que cambia es la distancia entre ellas y qué tan rápido se mueven.",
   err:"La opción A traslada al mundo de las partículas lo que vemos a simple vista (el gas ocupa más lugar)."},
  {id:"presion1", g:"Materia y presión", a:"cn", k:"presion superficie fuerza",
   q:"Una persona parada en la arena se hunde más con tacos finos que con ojotas. ¿Por qué?",
   op:["Con tacos pesa más.", "Su peso se reparte en menos superficie y la presión es mayor.", "Las ojotas empujan hacia arriba.", "La arena se pone más blanda."], ok:1,
   por:"Presión = fuerza / superficie. El peso es el mismo, pero con tacos se apoya en una superficie mucho menor.",
   err:"La opción A confunde la fuerza con la presión."},
  {id:"presion2", g:"Materia y presión", a:"cn", k:"presion atmosferica aire sorbete",
   q:"Tomás jugo con un sorbete. ¿Qué hace subir el jugo?",
   op:["La boca tira del jugo hacia arriba.", "La presión del aire sobre el jugo del vaso lo empuja hacia el sorbete, donde la presión es menor.", "El sorbete lo absorbe.", "La gravedad."], ok:1,
   por:"Al sacar el aire del sorbete, la presión adentro baja. La presión atmosférica sobre la superficie del jugo lo empuja hacia arriba.",
   err:"La opción A es la más elegida: el aire no «tira»; empuja desde donde hay más presión."},
  {id:"dens1", g:"Materia y presión", a:"cn", k:"densidad flotacion hundimiento empuje arquimedes barco",
   q:"Un barco de acero flota y un clavo de acero se hunde. ¿Por qué?",
   op:["El barco es más liviano que el clavo.", "El barco es hueco: el acero y el aire de adentro, en conjunto, son menos densos que el agua.", "El barco está hecho de otro acero.", "El agua solo empuja a los objetos grandes."], ok:1,
   por:"Flota lo que, en conjunto, es menos denso que el agua. El barco desaloja mucha agua y recibe un empuje igual a su peso.",
   err:"La opción A sale de pensar que flotar depende solo del peso."},
  {id:"dens2", g:"Materia y presión", a:"cn", k:"densidad flotacion masa volumen",
   q:"Un trozo de madera flota en el agua. Si lo cortás por la mitad, ¿qué pasa con cada mitad?",
   op:["Se hunden.", "Flotan, porque la densidad no cambia.", "Una flota y la otra se hunde.", "Flotan, pero más hundidas."], ok:1,
   por:"Al cortarlo se reducen la masa y el volumen en la misma proporción: la densidad es la misma y cada mitad flota igual que antes.",
   err:"La opción D supone que flotar depende del tamaño."},
  {id:"circ1", g:"Electricidad y magnetismo", a:"cn", k:"corriente electrica circuito electricidad lamparita intensidad",
   q:"En un circuito con una pila y una lamparita, ¿cómo es la corriente antes y después de la lamparita?",
   op:["Menor después de la lamparita.", "Igual antes y después.", "Mayor después de la lamparita.", "No hay corriente después de la lamparita."], ok:1,
   por:"La corriente no se gasta: es la misma en todo el circuito. Lo que se transforma en la lamparita es la energía, en luz y calor.",
   err:"La opción A es la más frecuente: se piensa que la lamparita «consume» corriente."},
  {id:"circ2", g:"Electricidad y magnetismo", a:"cn", k:"circuito serie paralelo electricidad instalacion",
   q:"En una casa, si se quema la lamparita del comedor, las demás siguen encendidas. ¿Cómo están conectadas?",
   op:["En serie.", "En paralelo.", "No están conectadas entre sí.", "Cada una a una pila distinta."], ok:1,
   por:"En paralelo, cada artefacto está en su propia rama: si uno se abre, los demás siguen recibiendo corriente.",
   err:"La opción A no explica lo que se observa: en serie, si una se quema, se apagan todas."},
  {id:"circ3", g:"Electricidad y magnetismo", a:"cn", k:"circuito cerrado pila lamparita electricidad",
   q:"Tenés una pila, cables y una lamparita. ¿Qué hace falta para que se encienda?",
   op:["Que un cable una un polo de la pila con la base de la lamparita.", "Un circuito cerrado: que la corriente pueda ir de un polo de la pila a la lamparita y volver al otro polo.", "Solo que la pila sea nueva.", "Apoyar la lamparita sobre la pila."], ok:1,
   por:"La corriente necesita un camino cerrado de ida y vuelta entre los dos polos de la pila.",
   err:"La opción A es la más frecuente: se piensa que la corriente «llega» por un solo cable."},
  {id:"iman1", g:"Electricidad y magnetismo", a:"cn", k:"iman imanes magnetismo metales atraccion",
   q:"¿Qué objetos atrae un imán?",
   op:["Todos los metales.", "Algunos metales, como el hierro, el níquel y el cobalto.", "Cualquier objeto.", "Los plásticos y el vidrio."], ok:1,
   por:"Solo los materiales ferromagnéticos son atraídos. El aluminio y el cobre, por ejemplo, no.",
   err:"La opción A generaliza a partir de los objetos de hierro de la vida cotidiana."},
  {id:"luz1", g:"Luz y sonido", a:"cn", k:"luz vision ojo optica reflexion",
   q:"¿Por qué podés ver un libro que está sobre la mesa?",
   op:["Porque tus ojos lanzan algo hacia el libro.", "Porque la luz rebota en el libro y llega a tus ojos.", "Porque el libro tiene luz propia.", "Porque para ver no hace falta luz."], ok:1,
   por:"Vemos los objetos que no tienen luz propia porque reflejan la luz que les llega y parte de esa luz entra en nuestros ojos.",
   err:"La opción A es una idea muy antigua y muy frecuente: si fuera así, veríamos en una habitación totalmente oscura."},
  {id:"luz2", g:"Luz y sonido", a:"cn", k:"luz sombra propagacion rectilinea opaco",
   q:"¿Por qué se forma una sombra?",
   op:["Porque el objeto suelta oscuridad.", "Porque la luz viaja en línea recta y el objeto la bloquea.", "Porque el objeto refleja toda la luz hacia atrás.", "Porque la luz rodea el objeto."], ok:1,
   por:"La sombra es la zona a la que no llega la luz: como la luz viaja en línea recta, un objeto opaco la bloquea.",
   err:"La opción A trata la sombra como si fuera algo que el objeto produce."},
  {id:"refr1", g:"Luz y sonido", a:"cn", k:"refraccion luz agua optica",
   q:"Un lápiz dentro de un vaso con agua parece quebrado. ¿Por qué?",
   op:["El agua dobla el lápiz.", "La luz cambia de dirección al pasar del agua al aire.", "El vidrio del vaso deforma el lápiz.", "Es una ilusión del ojo, sin causa física."], ok:1,
   por:"Es la refracción: la luz cambia de dirección al pasar de un medio a otro, y el lápiz se ve en otro lugar.",
   err:"La opción C le atribuye el efecto al vaso; con un recipiente de paredes finas pasa lo mismo."},
  {id:"son1", g:"Luz y sonido", a:"cn", k:"sonido vacio propagacion ondas medio",
   q:"Dos astronautas en la Luna, donde no hay aire, golpean dos piedras cerca uno del otro. ¿Qué escuchan?",
   op:["Un golpe fuerte.", "Nada, porque el sonido necesita un medio para propagarse.", "Un sonido más agudo.", "Un eco."], ok:1,
   por:"El sonido es una vibración que se transmite por un material (aire, agua, sólidos). En el vacío no se propaga; por eso los astronautas usan radio.",
   err:"La opción A supone que el sonido viaja como la luz."},
  {id:"son2", g:"Luz y sonido", a:"cn", k:"sonido velocidad luz trueno relampago tormenta",
   q:"En una tormenta ves el relámpago y el trueno se escucha 3 segundos después. ¿Por qué?",
   op:["El trueno se produce después del relámpago.", "La luz viaja muchísimo más rápido que el sonido.", "El sonido se demora en las nubes.", "El ojo funciona más rápido que el oído."], ok:1,
   por:"Se producen al mismo tiempo. La luz llega casi al instante y el sonido recorre unos 340 m por segundo: 3 segundos son cerca de 1 km.",
   err:"La opción A es la explicación más frecuente."},
  {id:"son3", g:"Luz y sonido", a:"cn", k:"sonido tono frecuencia agudo grave intensidad",
   q:"Una cuerda de guitarra suena más aguda cuando…",
   op:["vibra más rápido (mayor frecuencia).", "vibra con más fuerza.", "es más larga.", "se toca más despacio."], ok:0,
   por:"El tono depende de la frecuencia: cuantas más vibraciones por segundo, más agudo el sonido. La fuerza de la vibración cambia el volumen.",
   err:"La opción B confunde el tono (agudo o grave) con la intensidad (fuerte o suave)."},
  {id:"onda1", g:"Luz y sonido", a:"cn", k:"ondas onda propagacion perturbacion corcho olas",
   q:"Pasa una ola por donde flota un corcho. ¿Qué hace el corcho?",
   op:["Viaja con la ola hasta la orilla.", "Sube y baja casi en el mismo lugar.", "Se hunde.", "Se queda quieto."], ok:1,
   por:"Una onda transporta energía, no materia: el agua y el corcho oscilan en su lugar mientras la perturbación avanza.",
   err:"La opción A supone que la onda arrastra la materia."},
  {id:"estac1", g:"La Tierra y el universo", a:"cn", k:"estaciones tierra sol traslacion inclinacion eje astronomia",
   q:"¿Por qué en enero hace calor en Tucumán?",
   op:["Porque la Tierra está más cerca del Sol.", "Porque, por la inclinación del eje terrestre, el Sol llega más directo al hemisferio sur y los días son más largos.", "Porque el Sol calienta más en enero.", "Porque hay menos nubes."], ok:1,
   por:"Las estaciones se deben a la inclinación del eje. Si se debieran a la distancia, sería verano en todo el planeta a la vez, y en enero es invierno en el hemisferio norte.",
   err:"La opción A es la más elegida. De hecho, a principios de enero la Tierra está en el punto de su órbita más cercano al Sol."},
  {id:"luna1", g:"La Tierra y el universo", a:"cn", k:"luna fases astronomia sistema solar",
   q:"¿Por qué la Luna cambia de forma a lo largo del mes?",
   op:["Porque la sombra de la Tierra la tapa.", "Porque vemos distintas partes de su cara iluminada por el Sol, según dónde está en su órbita.", "Por las nubes.", "Porque la Luna cambia de tamaño."], ok:1,
   por:"La mitad de la Luna está siempre iluminada por el Sol. Mientras gira alrededor de la Tierra, vemos una parte mayor o menor de esa mitad.",
   err:"La opción A confunde las fases con los eclipses de Luna, que son mucho menos frecuentes."},
  {id:"sol1", g:"Química", a:"cn", k:"mezcla solucion disolucion soluto solvente conservacion masa",
   q:"Se disuelven 20 g de sal en 200 g de agua. ¿Cuánto pesa la mezcla?",
   op:["200 g.", "220 g.", "Menos de 200 g.", "180 g."], ok:1,
   por:"Al disolverse, la sal no desaparece: sus partículas se reparten entre las del agua. La masa se conserva.",
   err:"La opción A sale de pensar que lo que no se ve ya no está."},
  {id:"comb1", g:"Química", a:"cn", k:"reaccion quimica combustion conservacion masa lavoisier",
   q:"Cuando se quema un papel, ¿qué pasa con su materia?",
   op:["Desaparece.", "Se transforma: una parte queda como cenizas y la mayor parte se va como gases.", "Se convierte en energía.", "Queda toda en las cenizas."], ok:1,
   por:"En la combustión, el papel reacciona con el oxígeno y se forman dióxido de carbono y vapor de agua, que no vemos. Los átomos se conservan.",
   err:"La opción A es la más frecuente: lo que no se ve parece haber desaparecido."},
  {id:"pura1", g:"Química", a:"cn", k:"sustancia pura mezcla sistemas materiales",
   q:"¿Cuál de estas es una sustancia pura?",
   op:["El agua de la canilla.", "El aire.", "El agua destilada.", "El jugo de naranja."], ok:2,
   por:"El agua destilada es solo agua. El agua de la canilla tiene sales disueltas; el aire y el jugo son mezclas.",
   err:"La opción A sale de ver el agua de la canilla como «agua sola»."},
  {id:"atomo1", g:"Química", a:"cn", k:"atomo atomos materia modelo particulas propiedades",
   q:"¿De qué color es un átomo de cobre?",
   op:["Color cobre, como el metal.", "Los átomos no tienen color: el color aparece por cómo muchísimos átomos juntos interactúan con la luz.", "Negro.", "Transparente, como el vidrio."], ok:1,
   por:"Propiedades como el color o el brillo son del material, no de cada átomo.",
   err:"La opción A traslada a las partículas las propiedades de lo que vemos."},
  {id:"foto1", g:"Biología", a:"cn", k:"fotosintesis plantas nutricion vegetal",
   q:"¿De dónde sale la mayor parte de la materia con la que crece un árbol?",
   op:["Del suelo.", "Del dióxido de carbono del aire, junto con el agua.", "Solo del agua.", "Del abono."], ok:1,
   por:"Con la fotosíntesis, la planta usa la energía de la luz para fabricar glucosa a partir de dióxido de carbono y agua. Del suelo toma agua y pocos minerales.",
   err:"La opción A es la más elegida. El experimento de Van Helmont mostró que la tierra de la maceta casi no cambia de peso."},
  {id:"cel1", g:"Biología", a:"cn", k:"celula celulas seres vivos",
   q:"¿Qué seres vivos están formados por células?",
   op:["Solo los animales.", "Todos los seres vivos.", "Solo las plantas y los animales.", "Solo los organismos grandes."], ok:1,
   por:"Todos los seres vivos están formados por una o muchas células: bacterias, hongos, plantas y animales.",
   err:"La opción A sale de asociar las células solo con el cuerpo humano."},
  {id:"resp1", g:"Biología", a:"cn", k:"respiracion plantas fotosintesis respiratorio",
   q:"¿Las plantas respiran?",
   op:["No, solo hacen fotosíntesis.", "Sí, todo el tiempo, de día y de noche.", "Solo de noche.", "Solo cuando no hay luz."], ok:1,
   por:"Las plantas respiran siempre, como todos los seres vivos. De día, además, hacen fotosíntesis.",
   err:"La opción C sale de pensar que la respiración reemplaza a la fotosíntesis cuando no hay luz."},
  {id:"frac1", g:"Matemática", a:"mat", k:"fracciones fraccion numeros racionales",
   q:"¿Qué es más grande: 1/8 o 1/4 de la misma pizza?",
   op:["1/8.", "1/4.", "Son iguales.", "No se puede saber."], ok:1,
   por:"Cuantas más partes iguales, más chica es cada una: 1/4 es el doble de 1/8.",
   err:"La opción A compara los denominadores como si fueran números naturales."},
  {id:"dec1", g:"Matemática", a:"mat", k:"multiplicacion division decimales numeros",
   q:"¿Cuánto es 8 × 0,5?",
   op:["16.", "4.", "8,5.", "40."], ok:1,
   por:"Multiplicar por 0,5 es tomar la mitad: 8 × 0,5 = 4. Multiplicar no siempre agranda.",
   err:"La opción A sale de la idea de que multiplicar siempre da un número mayor."},
  {id:"prob1", g:"Matemática", a:"mat", k:"probabilidad azar estadistica",
   q:"Con una moneda común salió cara tres veces seguidas. En el próximo tiro…",
   op:["seguro sale ceca.", "es más probable que salga ceca.", "cara y ceca tienen la misma probabilidad.", "es más probable que salga cara."], ok:2,
   por:"Cada tiro es independiente de los anteriores: la probabilidad sigue siendo 1/2.",
   err:"La opción B es la «falacia del jugador»: la moneda no recuerda los tiros anteriores."},
  {id:"ecu1", g:"Matemática", a:"mat", k:"ecuacion ecuaciones igualdad algebra",
   q:"Si 3x = 12, ¿cuánto vale 3x + 3?",
   op:["15.", "7.", "39.", "12."], ok:0,
   por:"No hace falta despejar: si 3x vale 12, 3x + 3 vale 12 + 3 = 15.",
   err:"La opción B suma 3 al valor de x (4 + 3) en lugar de a 3x."}
];
const PC_GRUPOS = [...new Set(PREG_CONC.map(x => x.g))];
const pcPorId = id => PREG_CONC.find(x => x.id === id);
/* Ordena un banco por coincidencia con los textos: cuentan las palabras propias del tema; las genéricas (energía, materia, sistema…) solo si no hay otras */
function bancoOrden(banco, textos){
  const todas = [...new Set(palabrasDe(textos.filter(Boolean).join(" ")))];
  const fuertes = todas.filter(w => !LBQ_GEN.has(w));
  const pun = W => banco.map(x => ({x, s:W.filter(a => palabrasDe(x.k).some(b => mismaPalabra(a, b))).length})).filter(o => o.s > 0).sort((a, b) => b.s - a.s).map(o => o.x);
  return fuertes.length ? pun(fuertes) : pun(todas);
}
/* Qué grupos de preguntas y qué lecturas corresponden a cada materia (en Ciencias Naturales sin especificar, todas) */
const PC_MAT = {fisica:["Fuerzas y movimiento", "Energía", "Calor y temperatura", "Materia y presión", "Electricidad y magnetismo", "Luz y sonido", "La Tierra y el universo"], quimica:["Química", "Materia y presión", "Calor y temperatura"], biologia:["Biología"], matematica:["Matemática"]};
const LEC_MAT = {fisica:"fis", quimica:"qui", biologia:"bio"};
function pcDe(textos, area, max, mat){
  const G = PC_MAT[mat || ""];
  const B = PREG_CONC.filter(x => (!area || x.a === area) && (!G || G.includes(x.g)));
  return bancoOrden(B, textos).slice(0, max || 6);
}
const pcOpciones = p => p.op.map((o, j) => `${PC_L[j]}) ${o}`).join("\n");

/* Textos breves para leer (en las actividades para cuando el docente no está) */
const LECTURAS = [
  {k:"fuerza fuerzas interaccion dinamometro newton contacto distancia", t:"Las fuerzas", d:"fis",
   txt:"Una fuerza es una interacción entre dos cuerpos: uno empuja o tira del otro. Las fuerzas pueden cambiar la velocidad de un cuerpo (ponerlo en movimiento, frenarlo o desviarlo) o deformarlo, como cuando apretamos una pelota. Algunas fuerzas actúan por contacto, como el empujón de una mano o el rozamiento del piso, y otras a distancia, como el peso, que es la fuerza con que la Tierra atrae a los cuerpos. Para describir una fuerza no alcanza con decir cuánto vale: también hay que indicar su dirección y su sentido. Por eso se la representa con una flecha. Las fuerzas se miden en newtons (N) con un instrumento llamado dinamómetro.",
   preg:["¿Qué puede hacer una fuerza sobre un cuerpo? Escribí dos ejemplos.", "¿Por qué se representa una fuerza con una flecha?"]},
  {k:"inercia primera ley newton movimiento rozamiento", t:"La inercia", d:"fis",
   txt:"Si una pelota rueda por el piso, termina frenándose. Durante siglos se pensó que los objetos se detienen solos porque «se les acaba la fuerza». Galileo y después Newton mostraron otra cosa: un cuerpo en movimiento sigue moviéndose en línea recta y con la misma velocidad mientras ninguna fuerza lo frene o lo desvíe. Esa tendencia a mantener el estado de movimiento se llama inercia y es la primera ley de Newton. La pelota se frena por el rozamiento con el piso y con el aire. Por la inercia, cuando un colectivo frena de golpe, los pasajeros siguen hacia adelante: por eso es tan importante el cinturón de seguridad.",
   preg:["¿Por qué se frena una pelota que rueda por el piso?", "Explicá con la inercia qué le pasa a un pasajero cuando el colectivo frena de golpe."]},
  {k:"masa peso gravedad luna kilogramo", t:"Masa y peso", d:"fis",
   txt:"En la vida cotidiana decimos «peso 60 kilos», pero en Física masa y peso son cosas distintas. La masa es la cantidad de materia de un cuerpo y se mide en kilogramos (kg); no cambia si el cuerpo viaja a otro lugar. El peso es la fuerza con que un planeta atrae a ese cuerpo y se mide en newtons (N). En la Tierra, un cuerpo de 1 kg pesa aproximadamente 9,8 N. En la Luna la atracción es unas seis veces menor: la misma persona tendría la misma masa, pero pesaría seis veces menos. Por eso los astronautas pueden dar saltos tan grandes.",
   preg:["¿Qué diferencia hay entre masa y peso?", "Una mochila tiene 6 kg de masa. ¿Cuánta masa tendría en la Luna? ¿Su peso sería mayor o menor que en la Tierra?"]},
  {k:"caida libre gravedad aceleracion galileo", t:"La caída de los cuerpos", d:"fis",
   txt:"Si soltás al mismo tiempo una hoja de papel abierta y un cuaderno, el cuaderno llega antes. Parece que lo más pesado cae más rápido, pero la diferencia la produce el aire, que frena mucho más a la hoja: si la abollás, llegan casi juntos. Galileo estudió este problema hace unos 400 años y concluyó que, sin aire, todos los cuerpos caen con la misma aceleración, sin importar su masa. Cerca de la superficie de la Tierra esa aceleración es de unos 9,8 m/s²: en cada segundo de caída, la velocidad aumenta casi 10 m/s. En 1971, un astronauta soltó un martillo y una pluma en la Luna, donde no hay aire, y llegaron juntos al suelo.",
   preg:["¿Por qué en la Tierra una hoja abierta cae más despacio que un cuaderno?", "¿Qué pasó con el martillo y la pluma en la Luna? ¿Por qué?"]},
  {k:"velocidad rapidez movimiento rectilineo uniforme mru cinematica distancia tiempo", t:"La velocidad", d:"fis",
   txt:"Para saber qué tan rápido se mueve algo, comparamos la distancia que recorre con el tiempo que tarda. Esa relación es la velocidad: v = d / t. Si un colectivo recorre 120 km en 2 horas, su velocidad media es de 60 km/h. En el sistema internacional la velocidad se expresa en metros por segundo (m/s); 1 m/s equivale a 3,6 km/h. Cuando un cuerpo se mueve en línea recta y recorre distancias iguales en tiempos iguales, decimos que tiene movimiento rectilíneo uniforme (MRU): su velocidad no cambia. En un gráfico de posición en función del tiempo, ese movimiento se ve como una recta: cuanto más inclinada, mayor es la velocidad.",
   preg:["¿Cómo se calcula la velocidad media? Explicalo con un ejemplo propio.", "¿Cómo se ve un movimiento rectilíneo uniforme en un gráfico de posición y tiempo?"]},
  {k:"aceleracion mruv movimiento variado segunda ley newton", t:"La aceleración", d:"fis",
   txt:"Cuando un auto arranca en un semáforo, su velocidad aumenta; cuando frena, disminuye. La aceleración indica cuánto cambia la velocidad en cada unidad de tiempo: a = (velocidad final − velocidad inicial) / tiempo. Si una moto pasa de 0 a 20 m/s en 4 segundos, su aceleración es de 5 m/s²: cada segundo gana 5 m/s. Si la velocidad disminuye, la aceleración es negativa y decimos que el cuerpo frena. Un cuerpo también acelera si cambia la dirección de su movimiento, aunque vaya igual de rápido, como un auto en una curva. Según la segunda ley de Newton, para acelerar un cuerpo hace falta una fuerza: F = m · a.",
   preg:["¿Qué indica la aceleración?", "Una bicicleta pasa de 2 m/s a 8 m/s en 3 segundos. ¿Cuál es su aceleración?"]},
  {k:"accion reaccion tercera ley newton interaccion", t:"Acción y reacción", d:"fis",
   txt:"Las fuerzas siempre aparecen de a pares. Si empujás una pared, la pared te empuja a vos con una fuerza igual y de sentido contrario: es la tercera ley de Newton, también llamada principio de acción y reacción. Las dos fuerzas actúan sobre cuerpos distintos; por eso no se anulan. Un nadador empuja el agua hacia atrás y el agua lo empuja hacia adelante; un cohete expulsa gases hacia abajo y los gases lo empujan hacia arriba. Cuando chocan un camión y un auto, las fuerzas que se hacen son iguales, pero el auto, que tiene mucha menos masa, cambia mucho más su velocidad.",
   preg:["¿Por qué la acción y la reacción no se anulan?", "Explicá con este principio cómo avanza un nadador."]},
  {k:"energia formas transformacion transformaciones conservacion fuentes", t:"La energía y sus transformaciones", d:"fis",
   txt:"La energía es la capacidad de producir cambios: mover algo, calentarlo, iluminarlo o hacerlo sonar. Se presenta de distintas formas: cinética (la de los cuerpos en movimiento), potencial (la almacenada, por ejemplo por la altura o en un resorte estirado), térmica, eléctrica, química (la de los alimentos y los combustibles) y luminosa, entre otras. La energía no se crea ni se destruye: se transforma de una forma en otra. En una central hidroeléctrica, la energía potencial del agua del dique se transforma en cinética y después en eléctrica. En cada transformación una parte se disipa como calor; por eso decimos que se «pierde», aunque en realidad sigue en el ambiente.",
   preg:["¿Qué quiere decir que la energía se conserva?", "Describí las transformaciones de la energía en un ejemplo de tu casa."]},
  {k:"energia cinetica potencial gravitatoria mecanica", t:"Energía cinética y energía potencial", d:"fis",
   txt:"Un cuerpo que se mueve tiene energía cinética, que depende de su masa y de su velocidad: Ec = ½ · m · v². Como la velocidad está al cuadrado, un auto que va al doble de velocidad tiene cuatro veces más energía cinética y necesita mucha más distancia para frenar. Un cuerpo ubicado a cierta altura tiene energía potencial gravitatoria: Ep = m · g · h. Cuanto mayores son la masa y la altura, mayor es esa energía. Cuando una pelota cae, la energía potencial se transforma en cinética; al subir, pasa lo contrario. La suma de las dos se llama energía mecánica y, si no hubiera rozamiento, se mantendría constante.",
   preg:["¿De qué depende la energía cinética? ¿Y la potencial?", "¿Qué transformaciones de energía ocurren cuando una pelota cae y rebota?"]},
  {k:"calor temperatura termometro equilibrio termico termodinamica", t:"Calor y temperatura", d:"fis",
   txt:"Temperatura y calor no son lo mismo. La temperatura indica qué tan caliente o frío está un cuerpo y está relacionada con la agitación de sus partículas: cuanto más rápido se mueven, mayor es la temperatura. Se mide con un termómetro, en grados Celsius (°C). El calor, en cambio, es energía que pasa de un cuerpo a otro cuando tienen distinta temperatura, siempre del más caliente al más frío. Cuando tocás un vaso con agua helada, tu mano le cede energía al vaso. El paso de energía termina cuando los dos cuerpos llegan a la misma temperatura: se dice que alcanzaron el equilibrio térmico.",
   preg:["¿Qué diferencia hay entre calor y temperatura?", "¿Qué es el equilibrio térmico? Escribí un ejemplo."]},
  {k:"conduccion conveccion radiacion transmision calor conductores aislantes", t:"Cómo se transmite el calor", d:"fis",
   txt:"El calor puede pasar de un lugar a otro de tres maneras. Por conducción, a través de un material, partícula a partícula: por eso se calienta el mango de una cuchara metálica dentro de una taza de té. Los metales son buenos conductores; la madera, el plástico, la lana y el aire son aislantes. Por convección, en líquidos y gases, que se mueven: el agua caliente del fondo de una olla sube y la fría baja. Por radiación, sin necesidad de un material, como la energía del Sol, que llega a la Tierra atravesando el espacio vacío. Un abrigo no da calor: es un aislante que frena la pérdida de la energía de nuestro cuerpo.",
   preg:["Nombrá las tres formas de transmisión del calor y un ejemplo de cada una.", "¿Por qué un abrigo nos mantiene calientes si no produce calor?"]},
  {k:"estados agregacion solido liquido gaseoso cambios estado particulas fusion evaporacion ebullicion", t:"Los estados de la materia", d:"fis qui",
   txt:"La materia puede estar en estado sólido, líquido o gaseoso. Según el modelo de partículas, toda la materia está formada por partículas muy pequeñas que están en movimiento. En los sólidos, las partículas están muy juntas y solo vibran en su lugar: por eso tienen forma propia. En los líquidos están juntas pero pueden desplazarse unas sobre otras: toman la forma del recipiente. En los gases están muy separadas y se mueven en todas las direcciones: ocupan todo el espacio disponible. Cuando se calienta una sustancia, sus partículas se mueven más rápido y puede cambiar de estado: el hielo se funde y el agua se evapora. Las burbujas del agua que hierve son vapor de agua, no aire.",
   preg:["¿Cómo están las partículas en un sólido, en un líquido y en un gas?", "¿Qué hay dentro de las burbujas del agua que hierve?"]},
  {k:"presion atmosferica superficie hidrostatica", t:"La presión", d:"fis",
   txt:"La presión indica cómo se reparte una fuerza sobre una superficie: P = F / S. La misma fuerza produce más presión si actúa sobre una superficie chica. Por eso un cuchillo afilado corta mejor y una persona con tacos finos se hunde más en la arena que con ojotas. El aire también hace presión sobre todo lo que nos rodea: es la presión atmosférica. No la notamos porque actúa en todas las direcciones. Cuando tomamos con un sorbete, sacamos aire del sorbete y la presión del aire sobre el jugo del vaso lo empuja hacia arriba. En los líquidos, la presión aumenta con la profundidad: por eso los diques son más anchos abajo.",
   preg:["¿Por qué un cuchillo afilado corta mejor que uno sin filo?", "Explicá cómo sube el jugo por un sorbete."]},
  {k:"densidad flotacion empuje arquimedes hundimiento", t:"Densidad y flotación", d:"fis",
   txt:"La densidad relaciona la masa de un cuerpo con el volumen que ocupa: d = m / V. Un kilo de plumas y un kilo de hierro tienen la misma masa, pero las plumas ocupan muchísimo más lugar: son menos densas. El agua tiene una densidad de 1 g/cm³. Los objetos menos densos que el agua flotan y los más densos se hunden. Un barco de acero flota porque es hueco: el acero y el aire de su interior, en conjunto, son menos densos que el agua. Cuando un objeto se sumerge, el agua lo empuja hacia arriba con una fuerza llamada empuje, igual al peso del agua que desaloja (principio de Arquímedes).",
   preg:["¿Por qué flota un barco de acero si un clavo de acero se hunde?", "¿Qué es el empuje?"]},
  {k:"corriente electrica circuito circuitos electricidad serie paralelo conductores", t:"La corriente eléctrica y los circuitos", d:"fis",
   txt:"La corriente eléctrica es un movimiento ordenado de cargas eléctricas a través de un material conductor, como el cobre de los cables. Para que circule hace falta un circuito cerrado: una fuente (una pila o la red eléctrica), cables y uno o más receptores, como una lamparita o un motor. Si el circuito se abre en algún punto, la corriente deja de circular. Los receptores pueden conectarse en serie, uno detrás de otro: si uno se quema, se apagan todos. O en paralelo, cada uno en su propia rama: si uno falla, los demás siguen funcionando, como en las casas. La corriente no se gasta en la lamparita: lo que se transforma es la energía, en luz y calor.",
   preg:["¿Qué hace falta para que circule la corriente eléctrica?", "¿Qué diferencia hay entre un circuito en serie y uno en paralelo?"]},
  {k:"iman imanes magnetismo brujula polos electromagnetismo", t:"Los imanes", d:"fis",
   txt:"Los imanes atraen algunos metales, como el hierro, el níquel y el cobalto, pero no todos: el aluminio y el cobre no son atraídos. Todo imán tiene dos polos, norte y sur. Los polos iguales se repelen y los distintos se atraen. Si un imán se parte, cada pedazo vuelve a tener sus dos polos. La Tierra se comporta como un gran imán: por eso la aguja de una brújula, que es un pequeño imán, se orienta hacia el norte. En 1820, Oersted descubrió que una corriente eléctrica desvía una brújula: electricidad y magnetismo están relacionados. Ese descubrimiento permitió construir motores, timbres y generadores.",
   preg:["¿Qué materiales atrae un imán?", "¿Por qué una brújula señala el norte?"]},
  {k:"luz vision optica reflexion refraccion sombra espejos", t:"La luz y la visión", d:"fis",
   txt:"La luz viaja en línea recta y a una velocidad enorme: unos 300.000 km por segundo. Algunos cuerpos producen luz propia, como el Sol o una lamparita; la mayoría solo la reflejan. Vemos un objeto porque la luz rebota en él y llega a nuestros ojos: en una habitación totalmente oscura no se ve nada. Cuando un objeto opaco bloquea la luz, detrás se forma una sombra. Al pasar de un material a otro, por ejemplo del agua al aire, la luz cambia de dirección: es la refracción, y por eso un lápiz dentro de un vaso con agua parece quebrado. Los espejos reflejan la luz de manera ordenada y por eso forman imágenes.",
   preg:["¿Por qué podemos ver un objeto que no produce luz propia?", "¿Qué es la refracción? Escribí un ejemplo."]},
  {k:"sonido acustica vibracion frecuencia tono", t:"El sonido", d:"fis",
   txt:"El sonido se produce cuando algo vibra: las cuerdas de una guitarra, el parche de un bombo o nuestras cuerdas vocales. Esa vibración se transmite a las partículas del aire y viaja como una onda hasta nuestros oídos. Por eso el sonido necesita un medio material para propagarse: viaja por el aire, el agua o los sólidos, pero no por el vacío. En el aire recorre unos 340 metros por segundo, mucho menos que la luz: por eso en una tormenta primero vemos el relámpago y después oímos el trueno. Un sonido es más agudo cuanto más rápido vibra la fuente (mayor frecuencia) y más fuerte cuanto mayor es la amplitud de la vibración.",
   preg:["¿Por qué el sonido no puede viajar por el vacío?", "¿Qué diferencia hay entre un sonido agudo y un sonido fuerte?"]},
  {k:"ondas onda electromagneticas frecuencia longitud amplitud perturbacion", t:"Las ondas", d:"fis",
   txt:"Una onda es una perturbación que se propaga y transporta energía sin transportar materia. Si tirás una piedra a un estanque, se forman ondas que avanzan, pero un corcho que flota solo sube y baja en el mismo lugar. Algunas ondas necesitan un medio material, como el sonido o las olas: son ondas mecánicas. Otras, como la luz, las ondas de radio o las microondas, pueden viajar por el vacío: son ondas electromagnéticas. Para describir una onda se usan la longitud de onda (la distancia entre dos crestas), la frecuencia (cuántas oscilaciones hay por segundo, en hertz) y la amplitud (qué tan grande es la oscilación).",
   preg:["¿Qué transporta una onda? ¿Qué no transporta?", "¿Qué diferencia hay entre una onda mecánica y una electromagnética?"]},
  {k:"tierra luna sol estaciones fases rotacion traslacion astronomia sistema solar", t:"El día, las estaciones y las fases de la Luna", d:"fis",
   txt:"La Tierra gira sobre sí misma una vez por día: eso produce el día y la noche. Además, da una vuelta alrededor del Sol por año. Su eje está inclinado, y por eso durante una parte del año el hemisferio sur recibe los rayos del Sol más directos y tiene días más largos: es nuestro verano. Las estaciones no se deben a la distancia al Sol: en enero, cuando aquí es verano, en el hemisferio norte es invierno. La Luna no tiene luz propia; refleja la del Sol. Mientras gira alrededor de la Tierra, cerca de un mes por vuelta, vemos una parte distinta de su cara iluminada: son las fases de la Luna.",
   preg:["¿Por qué en enero es verano en Tucumán y es invierno en el hemisferio norte?", "¿Por qué la Luna cambia de forma a lo largo del mes?"]},
  {k:"atomo atomos modelo atomico elementos tabla periodica particulas", t:"La materia y los átomos", d:"qui",
   txt:"Todo lo que tiene masa y ocupa un lugar es materia. La materia está formada por partículas muy pequeñas llamadas átomos, que se unen y forman moléculas. Hay alrededor de 118 tipos de átomos distintos, los elementos químicos, ordenados en la tabla periódica. Cada átomo tiene un núcleo, con protones y neutrones, y electrones que se mueven alrededor. El modelo atómico fue cambiando a lo largo de la historia, a medida que nuevos experimentos mostraban cosas que el modelo anterior no explicaba: así se construye el conocimiento científico. Los átomos no tienen el color ni el brillo del material: esas propiedades aparecen por cómo se ordenan muchísimos átomos juntos.",
   preg:["¿De qué está formado un átomo?", "¿Por qué el modelo atómico fue cambiando con el tiempo?"]},
  {k:"mezcla mezclas solucion soluciones sustancia pura sistemas materiales separacion soluto solvente", t:"Sustancias puras y mezclas", d:"qui",
   txt:"Una sustancia pura tiene siempre la misma composición y propiedades fijas, como el agua destilada o la sal. Una mezcla está formada por dos o más sustancias. En las mezclas heterogéneas se distinguen los componentes a simple vista, como en el agua con arena. En las homogéneas, o soluciones, no: el agua con azúcar se ve como una sola cosa. En una solución, la sustancia que se disuelve es el soluto y la que disuelve es el solvente. Cuando el azúcar se disuelve no desaparece: sus partículas se reparten entre las del agua, y la masa total se conserva. Las mezclas se pueden separar por métodos físicos, como el filtrado, la decantación o la evaporación.",
   preg:["¿Qué diferencia hay entre una mezcla homogénea y una heterogénea?", "¿Qué pasa con el azúcar cuando se disuelve en agua?"]},
  {k:"reaccion reacciones quimicas combustion reactivos productos conservacion masa", t:"Las reacciones químicas", d:"qui",
   txt:"En una reacción química, unas sustancias (los reactivos) se transforman en otras distintas (los productos). Lo que cambia es cómo se unen los átomos: los átomos no se crean ni se destruyen. Por eso la masa se conserva, como mostró Lavoisier en el siglo XVIII trabajando en recipientes cerrados. Algunas señales de que ocurrió una reacción son el cambio de color, la formación de gases, la aparición de un sólido o la liberación de energía como luz y calor. La combustión es una reacción: un combustible, como la madera o el gas, reacciona con el oxígeno del aire y se forman dióxido de carbono y vapor de agua. Que no veamos los gases no significa que la materia haya desaparecido.",
   preg:["¿Qué cambia y qué se conserva en una reacción química?", "¿Qué pasa con la materia de un papel cuando se quema?"]},
  {k:"celula celulas seres vivos eucariota procariota", t:"La célula", d:"bio",
   txt:"Todos los seres vivos están formados por células: algunos por una sola, como las bacterias, y otros por millones, como las plantas y los animales. La célula es la unidad más pequeña con vida: se nutre, crece, responde a estímulos y se reproduce. Todas las células tienen una membrana que las rodea, un citoplasma y material genético. En las células eucariotas, como las nuestras, el material genético está dentro de un núcleo; en las procariotas, como las bacterias, no. Las células vegetales tienen además una pared celular y cloroplastos, donde se realiza la fotosíntesis. Las células se descubrieron gracias al microscopio, en el siglo XVII.",
   preg:["¿Qué tienen en común todas las células?", "¿Qué diferencias hay entre una célula vegetal y una animal?"]},
  {k:"fotosintesis plantas nutricion vegetal clorofila", t:"La fotosíntesis", d:"bio",
   txt:"Las plantas fabrican su propio alimento. En las hojas, gracias a la clorofila de los cloroplastos, usan la energía de la luz para transformar el dióxido de carbono del aire y el agua que absorben por las raíces en glucosa, y liberan oxígeno. Ese proceso se llama fotosíntesis. La mayor parte de la materia de una planta viene, entonces, del aire y del agua, y no del suelo: del suelo toma agua y pequeñas cantidades de minerales. En el siglo XVII, Van Helmont plantó un sauce en una maceta y, cinco años después, el árbol había aumentado muchísimo su peso mientras la tierra casi no había cambiado. Las plantas también respiran, de día y de noche.",
   preg:["¿Qué necesita una planta para hacer la fotosíntesis y qué produce?", "¿Qué mostró el experimento de Van Helmont?"]}
];

/* ---------- Dinámicas con evidencia ---------- */
const DINAM_FUENTES = "Fuentes: Teaching and Learning Toolkit de la Education Endowment Foundation (Reino Unido); Crouch y Mazur (2001), American Journal of Physics 69; Freeman y otros (2014), PNAS 111; Adesope, Trevisan y Sundararajan (2017), Review of Educational Research 87; White y Gunstone (1992), Probing Understanding. Revisado el 26/10/2026.";
const DINAM = [
  {id:"pares", n:"Instrucción entre pares", m:"desarrollo", min:"15 a 20 min", proy:true,
   para:"Que todos piensen un concepto, se comprometan con una respuesta y aprendan discutiendo con un compañero.",
   pasos:["Se proyecta una pregunta conceptual de opción múltiple", "Cada uno vota solo, sin hablar", "Si aciertan entre 3 y 7 de cada 10: discuten de a dos y vuelven a votar", "Si aciertan menos, se retoma la idea con otro ejemplo; si aciertan más, se explica breve y se sigue", "Se muestra la respuesta y por qué las otras no son correctas"],
   ev:"Es la dinámica más estudiada en Física: Mazur la usa en Harvard desde 1991 y reporta mejoras en el razonamiento conceptual y en la resolución de problemas (Crouch y Mazur, 2001).",
   c:"Instrucción entre pares sobre {t}: se proyecta una pregunta conceptual de opción múltiple y cada estudiante vota solo, sin hablar (con tarjetas A, B, C y D o levantando la mano). Si aciertan entre 3 y 7 de cada 10, discuten de a dos durante dos minutos tratando de convencer al compañero y se vota de nuevo; si aciertan menos, el docente retoma la idea con otro ejemplo; si aciertan más, se explica brevemente y se sigue. Al final se muestra la respuesta y por qué las otras opciones no son correctas."},
  {id:"recu", n:"Práctica de recuperación", m:"inicio", min:"5 a 8 min",
   para:"Que recuerden lo trabajado antes, sin mirar la carpeta: recordar fortalece la memoria mucho más que releer.",
   pasos:["Sin carpeta ni libro", "Una pregunta de la clase anterior y otra de hace unas semanas", "Corrección entre todos", "Cada uno marca qué no recordaba"],
   ev:"Un metaanálisis de 118 trabajos encontró que practicar respondiendo preguntas rinde mucho más que releer (Adesope y otros, 2017). Funciona mejor espaciada en el tiempo y con devolución.",
   c:""},
  {id:"vaciado", n:"Vaciado de memoria", m:"cierre", min:"3 a 5 min",
   para:"Cerrar la clase recuperando todo lo que se recuerda, y descubrir qué se olvidó.",
   pasos:["Tres minutos para escribir todo lo que recuerdan", "Comparar con la carpeta", "Marcar con otro color lo olvidado"],
   ev:"Es otra forma de práctica de recuperación (Adesope y otros, 2017): rinde más que repasar leyendo.",
   c:"Vaciado de memoria: sin mirar la carpeta, cada estudiante escribe durante tres minutos todo lo que recuerda de {t} (ideas, ejemplos, dibujos o fórmulas). Después compara con su carpeta y marca con otro color lo que se había olvidado: eso es lo que conviene repasar."},
  {id:"minipiz", n:"Minipizarras", m:"desarrollo", min:"5 a 10 min",
   para:"Ver en el momento qué entendió cada uno y corregir antes de seguir.",
   pasos:["Una hoja dentro de un folio plástico y un fibrón al agua", "Pregunta corta", "Todos escriben y levantan a la vez", "Si hay muchas respuestas distintas, se retoma en ese momento"],
   ev:"La devolución durante la clase es de lo que más rinde y con la evidencia más sólida, a muy bajo costo (Toolkit de la Education Endowment Foundation).",
   c:"Minipizarras: cada estudiante tiene una hoja dentro de un folio plástico y un fibrón al agua. El docente plantea una pregunta corta sobre {t}, todos escriben la respuesta y la levantan al mismo tiempo. Si hay muchas respuestas distintas, se retoma en ese momento antes de seguir."},
  {id:"meta", n:"Antes, durante y después de resolver", m:"desarrollo", min:"durante la resolución",
   para:"Que aprendan a planificar, controlar y revisar su propia resolución de problemas.",
   pasos:["El docente resuelve el primero pensando en voz alta", "Antes: ¿qué me piden?, ¿qué datos tengo?, ¿qué sé que me sirve?", "Durante: ¿tienen sentido los pasos y las unidades?", "Después: ¿el resultado es razonable?, ¿dónde me trabé?"],
   ev:"Enseñar estrategias metacognitivas es lo que más progreso produce en el Toolkit de la Education Endowment Foundation, con evidencia sólida y bajo costo.",
   c:"Resolución con preguntas metacognitivas sobre {t}: el docente resuelve el primer problema pensando en voz alta. Después, en cada problema, los estudiantes anotan antes de empezar qué les piden, qué datos tienen y qué saben que les sirve; mientras resuelven, si los pasos y las unidades tienen sentido; y al terminar, si el resultado es razonable y dónde se trabaron."},
  {id:"poe", n:"Predecir, observar, explicar", m:"inicio", min:"15 a 20 min",
   para:"Poner a prueba las ideas previas y generar el conflicto cognitivo con una experiencia.",
   pasos:["Cada uno escribe qué cree que va a pasar y por qué", "Se observa la experiencia o la simulación", "Comparan lo que pasó con lo que predijeron y explican la diferencia"],
   ev:"Es una estrategia clásica de la didáctica de las ciencias para trabajar las ideas previas (White y Gunstone, 1992).",
   c:""},
  {id:"juego", n:"Juego de preguntas por equipos", m:"cierre", min:"15 min", proy:true,
   para:"Repasar con preguntas en un formato que motiva, sin cuentas ni internet.",
   pasos:["El curso se divide en equipos", "Se proyectan preguntas de a una", "Cada equipo discute y anota su respuesta", "Se explica la correcta y se suma un punto por acierto"],
   ev:"Lo que produce el aprendizaje es la recuperación que hay detrás, no el juego en sí (Adesope y otros, 2017): conviene usarlo como práctica, no como premio.",
   c:"Juego de preguntas sobre {t}: el curso se divide en equipos y se proyectan preguntas conceptuales de a una. Cada equipo discute y anota su respuesta en un papel; se muestran todas a la vez, se explica la correcta y se suma un punto por acierto. Lo que importa es la explicación de cada respuesta, más que el puntaje."}
];
const DN = {g:"plan", sel:null};
function dnCurso(){ try { return cdatos().cursos.find(x => norm(x.curso || "") === norm(val("curso") || "")) || null; } catch (e) { logSilencioso(e); return null; } }
function dnTerms(){ return consignasDe(temaBanco() && temaBanco() === rutPlan() ? valPlan("contenidos") : "").map(x => lcFirst(sinPunto(x))).filter(x => !esProced(x)).slice(0, 8); }
function dnArea(){ try { return valPlan("materia") ? LB_AREA(valPlan("materia")) || "" : ""; } catch (e) { logSilencioso(e); return ""; } }
const dnAreaPc = a => a === "mat" ? "mat" : a === "cn" ? "cn" : "";
/* Temas para recuperar: la clase anterior y una de hace unas semanas (libro de temas del curso o clase anterior de la secuencia) */
function recuTemas(dest){
  const out = [];
  const m = /^sc(\d+)_a$/.exec(dest || "");
  if (m && +m[1] > 1){ const t = val(`sc${+m[1] - 1}_t`); if (t) out.push({t}); }
  try {
    const c = dnCurso(), ref = val("fecha") || hoyIso();
    const T = c ? (c.temas || []).filter(x => x.f && x.f < ref && x.tema).sort((a, b) => b.f.localeCompare(a.f)) : [];
    if (!out.length && T[0]) out.push({t:T[0].tema, f:T[0].f});
    const viejo = T.find(x => (fechaDe(ref) - fechaDe(x.f)) / 864e5 >= 21);
    if (viejo && !out.some(o => norm(o.t) === norm(viejo.tema))) out.push({t:viejo.tema, f:viejo.f, viejo:true});
  } catch (e) { logSilencioso(e); }
  return out;
}
function recuPreguntas(dest){
  const R = recuTemas(dest), area = dnAreaPc(dnArea());
  const L = [];
  const reciente = R.find(r => !r.viejo), viejo = R.find(r => r.viejo);
  L.push(reciente ? `¿Qué recordás de «${sinPunto(reciente.t)}»? Escribí dos ideas y un ejemplo.` : "Escribí con tus palabras la idea más importante de la clase anterior y un ejemplo.");
  const pq = reciente ? pcDe([reciente.t], area, 1, val("materia"))[0] : null;
  if (pq) L.push(`${pq.q} ${pq.op.map((o, j) => `${PC_L[j]}) ${sinPunto(o)}`).join("; ")}.`);
  L.push(viejo ? `De hace unas semanas: ¿qué recordás de «${sinPunto(viejo.t)}»?` : "¿Qué te acordás de lo que trabajamos hace unas semanas? Escribí una idea.");
  return L;
}
function recuConsigna(dest){
  const L = recuPreguntas(dest);
  return `Práctica de recuperación (5 minutos, al empezar): sin mirar la carpeta ni el libro, cada estudiante responde por escrito: ${L.map((x, i) => `${i + 1}) ${x}`).join(" ")} Después se corrige entre todos, cada uno marca con otro color lo que no recordaba y se conecta con el tema de hoy.`;
}
function poeDato(t){ const A = dnArea() === "cn" ? lbBuscar(ANTICIPA, [t, ...dnTerms()]) : null; return A && A.q && A.exp ? A : null; }
function poeConsigna(){
  const t = temaParaRutina(), A = poeDato(t);
  if (A) return `Predecir, observar, explicar: el docente plantea «${A.q}». Cada estudiante escribe su predicción y por qué, sin hablar. Después se observa: ${A.exp}. Por último, cada uno compara lo que pasó con lo que predijo y explica la diferencia por escrito; en la puesta en común se retoman las predicciones que no se cumplieron.`;
  return `Predecir, observar, explicar sobre ${temaArt(t) || t}: el docente presenta una situación, una experiencia o una simulación y, antes de mostrar qué pasa, cada estudiante escribe su predicción y por qué. Después se observa y cada uno compara lo que pasó con lo que predijo y explica la diferencia por escrito.`;
}
function dinamTexto(d, dest){
  if (d.id === "recu") return recuConsigna(dest);
  if (d.id === "poe") return poeConsigna();
  return fill([d.c], temaParaRutina())[0];
}
/* Preguntas conceptuales que se muestran según el filtro */
function pcLista(){
  if (DN.g !== "plan") return PREG_CONC.filter(x => x.g === DN.g);
  const a = dnArea(), t = temaBanco();
  if (!t || (a && !dnAreaPc(a))) return []; /* las preguntas son de ciencias naturales y matemática */
  return pcDe([t, ...dnTerms()], dnAreaPc(a), 8, valPlan("materia"));
}
/* De entrada van tres: con discusión y segunda votación, ocho no entran en una clase */
function pcSel(L){ if (!DN.sel) DN.sel = new Set(L.slice(0, 3).map(x => x.id)); return DN.sel; }
function pcSeleccion(){ const L = pcLista(), S = pcSel(L); return L.filter(x => S.has(x.id)).map(x => x.id); }
function pcCuenta(){
  const n = pcSeleccion().length, N = pcLista().length, el = $("pc-n"); if (!el) return;
  el.textContent = n ? `${n === 1 ? "1 pregunta elegida" : `${n} preguntas elegidas`} de ${N}: unos ${n * 5} minutos entre pares o ${n * 3} en el juego.` : "Elegí al menos una pregunta.";
  document.querySelectorAll("#dinam-panel .pc-acc .btn, #dinam-panel .pc-acc [data-pcdoc]").forEach(b => { b.disabled = !n; });
  $("pc-todas").textContent = n === N ? "Desmarcar todas" : "Marcar todas";
}
function renderDinamV78(){
  const box = $("dinam-panel"); if (!box) return;
  const G = Object.keys(MOM_RUT).map(m => `<h3 class="ru-g">${MOM_RUT[m]}</h3><ul class="tra-filas">${DINAM.filter(d => d.m === m).map(d => htmlRu(d, dinamTexto(d, RUT.dest["dd-" + d.id] || destinoSugerido(d.m)), "dd-", "data-dnadd", "data-dnbanco")).join("")}</ul>`).join("");
  const L = pcLista(), S = pcSel(L), a = dnArea(), otra = DN.g === "plan" && a && !dnAreaPc(a);
  const ops = `<option value="plan"${DN.g === "plan" ? " selected" : ""}>${temaBanco() ? `De ${esc(`«${lbCorto(temaBanco(), 50)}»`)}` : "Del tema de arriba"}</option>` + PC_GRUPOS.map(g => `<option value="${esc(g)}"${DN.g === g ? " selected" : ""}>${esc(g)}</option>`).join("");
  const lista = L.length ? `<ol class="pc-list">${L.map(p => `<li><label class="pc-sel"><input type="checkbox" data-pcsel="${esc(p.id)}"${S.has(p.id) ? " checked" : ""}> <span>${esc(p.q)}</span></label>
      <details class="pc-por"><summary>Opciones y respuesta<span class="sr-only"> de «${esc(p.q)}»</span></summary><ol class="pc-op" type="A">${p.op.map((o, j) => `<li${j === p.ok ? ` class="pc-ok"` : ""}>${esc(o)}${j === p.ok ? ` <span class="pc-tick">(correcta)</span>` : ""}</li>`).join("")}</ol><p>${esc(p.por)}</p><p>${esc(p.err)}</p></details></li>`).join("")}</ol>`
    : `<p class="hint">${otra ? "Las preguntas de Lapacho son de Física, Química, Biología y Matemática. Para tu materia, escribí las tuyas en «Preguntas y pruebas»: ahí también se juegan por equipos." : temaBanco() ? `No hay preguntas cargadas para «${esc(temaBanco())}». Elegí un grupo de la lista.` : "Escribí el tema arriba o elegí un grupo de la lista."}</p>${otra ? `<button type="button" class="btn btn-sm" data-pcbanco>Abrir «Preguntas y pruebas»</button>` : ""}`;
  box.innerHTML = `${destinosBanco().length ? "" : `<p class="hint">${RU_SIN}</p>`}${G}
    <h3 class="ru-g" id="pc-h">Preguntas para proyectar</h3>
    <p class="hint">Cada opción equivocada sale de una idea previa frecuente, así el error dice qué hay que retomar.</p>
    <div class="pc-bar"><label class="sr-only" for="pc-g">Tema de las preguntas</label><select id="pc-g">${ops}</select></div>
    ${lista}
    ${L.length ? `<p class="hint" id="pc-n" aria-live="polite"></p><div class="cur-bar pc-acc"><button type="button" class="btn btn-sm btn-primary" data-piabrir="pares">Proyectar entre pares</button><button type="button" class="btn btn-sm" data-piabrir="juego">Proyectar como juego</button><button type="button" class="btn btn-sm" data-pcdoc="0">Hoja para el curso</button><button type="button" class="linkbtn" data-pcdoc="1">Hoja con las respuestas</button></div><button type="button" class="linkbtn" id="pc-todas"></button>` : ""}
    <p class="hint dn-fuente">En ciencias, la clase activa bajó la desaprobación del 34 % al 22 % frente a la expositiva (Freeman y otros, 2014, 225 estudios). ${esc(DINAM_FUENTES)}</p>`;
  if (L.length) pcCuenta();
}
function modeloPregConc(ids, clave){
  const Q = ids.map(pcPorId).filter(Boolean), tema = DN.g === "plan" ? temaBanco() : DN.g;
  const secs = [{h:"Preguntas", sub:Q.map((p, i) => ({h:`${i + 1}. ${p.q}`, body:pcOpciones(p) + "\nExplicá por qué elegiste esa opción.", lineas:2}))}];
  if (clave) secs.push({h:"Respuestas (para el docente)", pageBreak:true, body:Q.map((p, i) => `- ${i + 1}: ${PC_L[p.ok]}) ${sinPunto(p.op[p.ok])}. ${p.por} ${p.err}`).join("\n")});
  return {inst:valPlan("institucion") || " ", titulo:"Preguntas para pensar", subtitulo:tema || (Q[0] ? Q[0].g : ""), faltaSub:"", datos:[...(valPlan("materia") ? [["Espacio curricular", labelOf("materia")]] : []), ["Curso", valPlan("curso") || BLANCO], ["Nombre y apellido", BLANCO], ["Fecha", BLANCO]], secs, firmas:null};
}
function bindDinam(){
  const box = $("dinam-panel"); if (!box || box.dataset.ok) return; box.dataset.ok = "1";
  box.addEventListener("click", e => {
    const a = e.target.closest("[data-dnadd]"), g = e.target.closest("[data-dnbanco]");
    if (a || g){
      const d = DINAM.find(x => x.id === (a ? a.dataset.dnadd : g.dataset.dnbanco)); if (!d) return;
      const sel = $("dd-" + d.id), dest = sel ? sel.value : "";
      const texto = dinamTexto(d, dest);
      if (a) ruAgregar(dest, texto, () => { renderDinam(); ruFoco(`[data-dnadd="${d.id}"]`); }); else ruAlBanco(texto, d.n);
      return;
    }
    const p = e.target.closest("[data-piabrir]"); if (p){ piAbrir(p.dataset.piabrir); return; }
    if (e.target.closest("#pc-todas")){ const L = pcLista().map(x => x.id); DN.sel = new Set(pcSeleccion().length === L.length ? [] : L); box.querySelectorAll("[data-pcsel]").forEach(c => { c.checked = DN.sel.has(c.dataset.pcsel); }); pcCuenta(); return; }
    if (e.target.closest("[data-pcbanco]")){ cerrarDialogo("banco"); $("btn-preg").click(); return; }
    const dc = e.target.closest("[data-pcdoc]");
    if (dc){ const ids = pcSeleccion(); if (!ids.length){ toast("Elegí al menos una pregunta."); return; } bajarDoc(modeloPregConc(ids, dc.dataset.pcdoc === "1"), `preguntas-${slug((DN.g === "plan" ? temaBanco() : DN.g) || "conceptuales")}${dc.dataset.pcdoc === "1" ? "-con-respuestas" : ""}`, "docx", "Preguntas descargadas en Word."); }
  });
  box.addEventListener("change", e => {
    if (e.target.id === "pc-g"){ DN.g = e.target.value; DN.sel = null; renderDinam(); const h = $("pc-h"); if (h && h.scrollIntoView) h.scrollIntoView({block:"start"}); return; }
    const c = e.target.closest("[data-pcsel]"); if (c){ if (!DN.sel) DN.sel = new Set(); if (c.checked) DN.sel.add(c.dataset.pcsel); else DN.sel.delete(c.dataset.pcsel); pcCuenta(); }
  });
}

/* ---------- Proyección: instrucción entre pares y juego por equipos ---------- */
const PI = {qs:[], i:0, fase:"voto", modo:"pares", pts:[], ac:new Set(), vuelta:1, tm:null, fin:0, res:[]};
function piAbrirV78(modo){
  const ids = pcSeleccion();
  if (!ids.length){ setTab("banco", "dinam"); $("pc-h").scrollIntoView({block:"start"}); $("pc-g").focus({preventScroll:true}); toast(pcLista().length ? "Elegí al menos una pregunta." : "No hay preguntas de este tema: elegí un grupo de la lista."); return; }
  Object.assign(PI, {qs:ids, i:0, modo, fase:modo === "juego" ? "equipos" : "voto", pts:[], ac:new Set(), vuelta:1, res:[]});
  try { cerrarDialogo("banco"); } catch (e) { logSilencioso(e); }
  pantallaGrande(piHTML());
  piTiempo();
}
function piReloj(seg){
  clearInterval(PI.tm); PI.fin = Date.now() + seg * 1000;
  const tick = () => {
    const el = $("pi-reloj");
    if (!el || $("grande").hidden){ clearInterval(PI.tm); return; }
    const r = Math.max(0, Math.ceil((PI.fin - Date.now()) / 1000));
    el.textContent = `${Math.floor(r / 60)}:${pad2(r % 60)}`;
    if (!r){ clearInterval(PI.tm); el.classList.add("pi-cero"); }
  };
  tick(); PI.tm = setInterval(tick, 250);
}
function piTiempo(){ clearInterval(PI.tm); if (PI.fase === "discute") piReloj(120); else if (PI.fase === "voto" && PI.modo === "juego") piReloj(60); }
function piTablero(){ return PI.modo === "juego" && PI.pts.length ? `<ul class="pi-tab">${PI.pts.map((p, k) => `<li>Equipo ${k + 1}: <b>${p}</b></li>`).join("")}</ul>` : ""; }
function piHTMLV78(){
  const N = PI.qs.length;
  if (PI.fase === "equipos") return `<h2>Juego de preguntas</h2><p>¿Cuántos equipos juegan?</p><div class="pi-ctrl">${[2, 3, 4, 5, 6].map(n => `<button type="button" class="btn" data-pieqn="${n}">${n} equipos</button>`).join("")}</div>`;
  if (PI.fase === "fin"){
    if (PI.modo === "juego"){
      const max = Math.max(...PI.pts), gan = PI.pts.map((p, k) => p === max ? k + 1 : 0).filter(Boolean);
      return `<h2>Resultados</h2>${piTablero()}<p>${gan.length > 1 ? `Empate entre los equipos ${gan.join(" y ")}.` : `Ganó el equipo ${gan[0]}.`}</p><p class="pi-sub">¿Qué pregunta les costó más? ¿Por qué?</p><div class="pi-ctrl"><button type="button" class="btn" data-gcerrar>Salir</button></div>`;
    }
    return `<h2>Terminamos</h2><p>¿Qué pregunta les costó más? ¿Qué idea cambiaron después de discutir?</p><div class="pi-ctrl"><button type="button" class="btn" data-gcerrar>Salir</button></div>`;
  }
  const p = pcPorId(PI.qs[PI.i]); if (!p) return "";
  const rev = PI.fase === "revela";
  let h = `<p class="pi-n">Pregunta ${PI.i + 1} de ${N}${PI.vuelta > 1 && !rev ? " · segunda votación" : ""}</p>${piTablero()}<h2 class="pi-q">${esc(p.q)}</h2>
    <ol class="pi-op">${p.op.map((o, j) => `<li class="${rev ? (j === p.ok ? "pi-ok" : "pi-no") : ""}"><b>${PC_L[j]}</b><span>${esc(o)}</span></li>`).join("")}</ol>`;
  const sig = PI.i + 1 < N ? `<button type="button" class="btn btn-primary" data-pi="sig">Siguiente pregunta</button>` : `<button type="button" class="btn btn-primary" data-pi="fin">${PI.modo === "juego" ? "Ver resultados" : "Terminar"}</button>`;
  if (PI.fase === "voto"){
    if (PI.modo === "juego") h += `<p>Cada equipo discute y anota su respuesta.</p><p class="pi-reloj" id="pi-reloj" aria-live="off">1:00</p><div class="pi-ctrl"><button type="button" class="btn btn-primary" data-pi="revela">Mostrar la respuesta</button></div>`;
    else if (PI.vuelta > 1) h += `<p>Volvé a votar: ¿cambiaste tu respuesta?</p><div class="pi-ctrl"><button type="button" class="btn btn-primary" data-pi="revela">Mostrar la respuesta</button></div>`;
    else h += `<p>Pensá solo y elegí tu respuesta. Cuando se indique, todos votan a la vez.</p><div class="pi-ctrl"><span class="pi-lbl">¿Cuántos acertaron?</span><button type="button" class="btn" data-pi="bajo">Menos de 3 de cada 10</button><button type="button" class="btn" data-pi="medio">Entre 3 y 7 de cada 10</button><button type="button" class="btn" data-pi="alto">Más de 7 de cada 10</button></div>`;
  } else if (PI.fase === "discute"){
    h += `<p>Buscá a alguien que haya votado distinto y tratá de convencerlo con argumentos.</p><p class="pi-reloj" id="pi-reloj" aria-live="off">2:00</p><div class="pi-ctrl"><button type="button" class="btn btn-primary" data-pi="otra">Votar de nuevo</button></div>`;
  } else if (PI.fase === "retoma"){
    h += `<p>Antes de votar de nuevo, volvamos a pensar la idea con otro ejemplo.</p><p class="pi-sub">Para el docente: retomá el concepto con un caso distinto, sin decir cuál es la respuesta.</p><div class="pi-ctrl"><button type="button" class="btn btn-primary" data-pi="otra">Votar de nuevo</button><button type="button" class="btn" data-pi="revela">Mostrar la respuesta</button></div>`;
  } else if (rev){
    h += `<p class="pi-por">${esc(p.por)}</p><p class="pi-sub">${esc(p.err)}</p>`;
    if (PI.modo === "juego") h += `<div class="pi-ctrl"><span class="pi-lbl">¿Qué equipos acertaron?</span>${PI.pts.map((_, k) => `<button type="button" class="btn" data-pieq="${k}" aria-pressed="${PI.ac.has(k)}">Equipo ${k + 1}</button>`).join("")}</div>`;
    h += `<div class="pi-ctrl">${sig}</div>`;
  }
  return h;
}
function piRender(){ const b = $("grande-in"); if (b) b.innerHTML = piHTML(); piTiempo(); }
function piSumarV78(){ if (PI.modo === "juego") PI.ac.forEach(k => { PI.pts[k] = (PI.pts[k] || 0) + 1; }); PI.ac = new Set(); }
function bindPI(){
  const G = $("grande"); if (!G || G.dataset.pi) return; G.dataset.pi = "1";
  G.addEventListener("click", e => {
    const n = e.target.closest("[data-pieqn]"); if (n){ PI.pts = Array(+n.dataset.pieqn).fill(0); PI.fase = "voto"; piRender(); return; }
    const q = e.target.closest("[data-pieq]"); if (q){ const k = +q.dataset.pieq; if (PI.ac.has(k)) PI.ac.delete(k); else PI.ac.add(k); q.setAttribute("aria-pressed", String(PI.ac.has(k))); return; }
    const b = e.target.closest("[data-pi]"); if (!b) return;
    const a = b.dataset.pi;
    if (a === "bajo"){ PI.res[PI.i] = "bajo"; PI.fase = "retoma"; }
    else if (a === "medio"){ PI.res[PI.i] = "medio"; PI.fase = "discute"; }
    else if (a === "alto"){ PI.res[PI.i] = "alto"; PI.fase = "revela"; }
    else if (a === "otra"){ PI.vuelta = 2; PI.fase = "voto"; }
    else if (a === "revela") PI.fase = "revela";
    else if (a === "sig"){ piSumar(); PI.i++; PI.vuelta = 1; PI.fase = "voto"; }
    else if (a === "fin"){ piSumar(); PI.fase = "fin"; }
    piRender();
  });
}

/* ---------- Actividades para cuando el docente no está ---------- */
/* modo: una clase, un día o varios. f y h son el primer y el último día; por[id del curso], lo elegido para cada uno. Solo en memoria. */
const AUS = {modo:"clase", cid:"", f:"", h:"", fija:false, por:{}, cel:false, entrega:true, ab:null, R:null};
const AUS_VERBOS = {resuelven:"resolvé", completan:"completá", responden:"respondé", leen:"leé", escriben:"escribí", dibujan:"dibujá", analizan:"analizá", calculan:"calculá", comparan:"compará", observan:"observá", explican:"explicá", identifican:"identificá", clasifican:"clasificá", elaboran:"elaborá", registran:"registrá", describen:"describí", buscan:"buscá", anotan:"anotá", arman:"armá", construyen:"construí", grafican:"graficá", justifican:"justificá", ordenan:"ordená", relacionan:"relacioná", investigan:"investigá", subrayan:"subrayá", marcan:"marcá", definen:"definí", reconocen:"reconocé", proponen:"proponé", predicen:"predecí", anticipan:"anticipá", formulan:"formulá", representan:"representá", interpretan:"interpretá", aplican:"aplicá", realizan:"realizá", corrigen:"corregí", diseñan:"diseñá", copian:"copiá", unen:"uní", estiman:"estimá", resumen:"resumí", sintetizan:"sintetizá", eligen:"elegí", piensan:"pensá", completen:"completá", resuelvan:"resolvé", respondan:"respondé", lean:"leé", escriban:"escribí", expliquen:"explicá", calculen:"calculá", comparen:"compará", dibujen:"dibujá", busquen:"buscá", armen:"armá", identifiquen:"identificá", resolver:"resolvé", completar:"completá", responder:"respondé", leer:"leé", escribir:"escribí", explicar:"explicá", calcular:"calculá", comparar:"compará", dibujar:"dibujá", buscar:"buscá", armar:"armá", identificar:"identificá", clasificar:"clasificá", elaborar:"elaborá", analizar:"analizá", graficar:"graficá", justificar:"justificá", ordenar:"ordená", relacionar:"relacioná", describir:"describí", definir:"definí"};
const AUS_NO = /docente|profesor|proyect|puesta en com[uú]n|pizarr[oó]n|exposici[oó]n|plenario|toda la clase|experien|experiment|laboratorio|mechero|vela|fuego|encend|socializ|exponen|presentan al grupo|entre todos/i;
/* Pasa una actividad escrita para el docente a una consigna para el estudiante; null si necesita al docente o materiales */
function ausImperativo(s, cel){
  let x = lbSinVineta(s).replace(/^«|»$/g, "").replace(/^(los|las)\s+estudiantes\s+/i, "").replace(/^(en (parejas|grupos|pequeños grupos)|individualmente|de a dos)\s*,?\s*/i, "").trim();
  if (!x || x.length < 6 || AUS_NO.test(x)) return null;
  if (!cel && /simulaci|phet|video|celular|computadora|internet|https?:|geogebra|aplicaci/i.test(x)) return null;
  if (/^¿/.test(x)) return `Respondé: ${x}`;
  const m = /^([a-záéíóúñ]+)\b(.*)$/i.exec(x); if (!m) return null;
  const vb = AUS_VERBOS[m[1].toLowerCase()];
  if (!vb) return /^[A-ZÁÉÍÓÚ][a-záéíóúñ]+[áéí](?=[\s,.;:]|$)/.test(x) ? (/[.?!]$/.test(x) ? x : x + ".") : null;
  const r = (vb + m[2]).replace(/\ben (pequeños )?grupos\b/gi, "con tu compañero o compañera").replace(/\s+/g, " ").trim();
  return cap(/[.?!]$/.test(r) ? r : r + ".");
}
/* Las horas de un curso ese día, en orden */
function ausHoras(c, iso){
  const d = fechaDe(iso); if (!c || !d) return [];
  return horDe(c, iso).filter(h => h && h.ini && h.dia != null && +h.dia === d.getDay()).sort((a, b) => String(a.ini).localeCompare(String(b.ini)));
}
/* Hay clase ese día: cuentan los feriados, el receso y los días sin clases de la escuela del curso */
function ausEsClase(c, iso){
  const d = fechaDe(iso); if (!d || sinClases(d, c && c.escuela)) return false;
  return horTiene(c) ? horDe(c, iso).some(h => h && h.dia != null && +h.dia === d.getDay()) : d.getDay() >= 1 && d.getDay() <= 5;
}
function ausProxima(L, desde){ let iso = desde || hoyIso(); for (let k = 0; k < 60; k++){ if (L.some(c => ausEsClase(c, iso))) return iso; iso = lcMas(iso, 1); } return desde || hoyIso(); }
const ausConHorario = horTiene;
/* Sin cursos cargados, se arma con lo que dice la planificación abierta */
const ausSuelto = () => ({id:"", suelto:true, curso:valPlan("curso"), materia:valPlan("materia") || val("materia"), escuela:valPlan("institucion"), horario:[], alumnos:[], temas:[], planes:[]});
function ausLista(){ const L = AUS.f ? cursosDeAnio(+AUS.f.slice(0, 4), true) : cursosVigentes(); return L.length ? L : [ausSuelto()]; }
const ausPor = c => AUS.por[c.id] || (AUS.por[c.id] = {});
const AUS_TOPE = 10;
/* Los días de clase de un curso entre las dos fechas. Uno sin horario entra solo si se lo suma a mano, y sus hojas van sin fecha */
function ausFechas(c){
  if (AUS.modo === "clase") return [AUS.f];
  if (!ausConHorario(c)) return AUS.modo === "dia" ? [AUS.f] : Array(Math.max(1, Math.min(AUS_TOPE, ausPor(c).n || 1))).fill("");
  const out = []; let iso = AUS.f;
  for (let k = 0; iso <= AUS.h && k < 400; k++){ if (ausEsClase(c, iso)) out.push(iso); iso = lcMas(iso, 1); }
  return out;
}
/* Los cursos que reciben una hoja y los que se pueden sumar */
function ausElegidos(){
  const T = ausLista();
  if (AUS.modo === "clase") return {si:[T.find(c => c.id === AUS.cid) || T[0]], no:[]};
  const si = [], no = [];
  T.forEach(c => { const p = ausPor(c), da = ausConHorario(c) && ausFechas(c).length > 0; if (c.suelto || p.on || (da && !p.off)) si.push(c); else no.push(c); });
  const hora = c => { const f = ausFechas(c)[0] || AUS.f, h = ausHoras(c, f)[0]; return f + (h ? h.ini : "99"); };
  return {si:si.sort((a, b) => hora(a).localeCompare(hora(b))), no};
}
/* La duración: la que escribió el docente; si no, la del horario de ese día o la de la planificación */
function ausMinDe(c, iso, P){
  const p = ausPor(c); if (p.min) return p.min;
  const m = ausHoras(c, iso).reduce((s, h) => { const a = lbMin(h.ini), b = lbMin(h.fin); return a != null && b != null && b > a ? s + b - a : s; }, 0);
  if (m >= 20) return Math.min(240, m);
  const t = P && P.v ? minutos(P.v.tiempo) : null;
  return t && t >= 20 && t <= 240 ? t : 40;
}
/* Las planificaciones del curso, con la abierta primero. La de ejemplo no cuenta */
function ausPlanes(c){
  let F = null; try { F = state.example ? null : foto(); } catch (e) { logSilencioso(e); }
  const de = d => c.suelto || ((norm(d.v.curso || "") === norm(c.curso || "") && !!c.curso) && (!d.v.materia || !c.materia || d.v.materia === c.materia)), ids = new Set(c.planes || []);
  const L = c.suelto ? [] : libLeer().filter(e => e.data && e.data.v && (ids.has(e.id) || de(e.data))).sort((a, b) => (b.upd || 0) - (a.upd || 0));
  if (F && F.v && de(F)) L.unshift({id:"abierta", data:F, abierta:true});
  return {L, F};
}
/* De dónde salen los temas: primero, la planificación que corresponde a esa fecha */
function ausFuente(c, fechas){
  const {L, F} = ausPlanes(c), sirve = d => d && d.v && (d.modo === "secuencia" || d.modo === "clase") && (d.v.tema || d.v.sc1_t), S = L.filter(e => sirve(e.data));
  const hits = fechas.map(f => { const h = f ? lsemPlan(c, f, S) : null; if (!h) return null; const e = S.find(x => x.id === h.id), k = +(/^Clase (\d+)/.exec(h.d) || [0, 1])[1] - 1, T = ausTemas(e.data)[k]; return T ? {e, k, T} : null; });
  const e = hits[0] ? hits[0].e : S[0];
  if (e) return {P:e.data, origen:e.abierta ? "abierta" : "guardada", hits};
  if (sirve(F) && F.v.materia && F.v.materia === c.materia) return {P:F, origen:"otra", hits};
  return {P:null, origen:"ninguna", hits};
}
function ausTemas(P){
  if (!P) return [];
  const v = P.v;
  if (P.modo === "secuencia"){
    const N = +v.nclases || 5, L = [];
    for (let n = 1; n <= N; n++){ const t = v[`sc${n}_t`] || `Clase ${n}`; L.push({t, n, S:lbParseSecuencia(v[`sc${n}_a`] || ""), raw:v[`sc${n}_a`] || "", repaso:/^evaluaci[oó]n/i.test(t)}); }
    return L;
  }
  const L = [{t:v.tema || "el tema", S:{momentos:[{k:"desarrollo", items:consignasDe(v.desarrollo)}], preguntas:lbPreguntas(v.pregunta), recursos:v.recursos || "", casa:[]}, ficha:consignasDe(v.ficha)}];
  consignasDe(v.contenidos).map(x => sinPunto(x)).filter(x => x && !esProced(x) && norm(x) !== norm(v.tema || "")).slice(0, 6)
    .forEach(x => L.push({t:cap(x.replace(/^[^:]{2,40}:\s*/, "")), S:{momentos:[], preguntas:[], recursos:"", casa:[]}}));
  return L;
}
function ausDesdeDefault(c, L){
  if (!L.length) return 0;
  const vistos = ((c && c.temas) || []).map(x => norm(x.tema || "")).filter(x => x.length > 3);
  /* Un tema ya se dio si el libro de temas lo nombra igual o casi igual (no alcanza con que comparta una parte del título) */
  const parecido = (a, b) => a === b || ((a.includes(b) || b.includes(a)) && Math.min(a.length, b.length) / Math.max(a.length, b.length) >= 0.8);
  const i = L.findIndex(T => { const t = norm(sinPunto(T.t)); return !vistos.some(v => parecido(v, t)); });
  return i < 0 ? 0 : i;
}
function ausLectura(textos, usados, mat){ const d = LEC_MAT[mat || ""]; return bancoOrden(LECTURAS.filter(x => !d || x.d.split(" ").includes(d)), textos).find(x => !usados.has(x.t)) || null; }
const ausURL = t => (String(t || "").match(/https?:\/\/[^\s)»"]+/) || [""])[0].replace(/[.,;]$/, "");
const ausDia = (iso, H) => { const d = fechaDe(iso), h = ausHoraTxt(H || []); return d ? `${cap(DIAS_SEM[d.getDay()])} ${fechaCortaIso(iso)}${h ? `, ${h}` : ""}` : ""; };
const ausLimpio = t => sinPunto(String(t || "").replace(/^(Presentación y saberes previos|Integración|Aplicación|Evaluación y cierre de la secuencia)\s*:\s*/i, "")).replace(/^./, m => m.toUpperCase());
const AUS_NOMBRE = "Nombre y apellido: ______________________________   Fecha: ____________";
function ausBloque(T, k, ctx){
  const sub = [], clave = [];
  let num = 0;
  /* un problema lleva unos ocho minutos: en una clase corta van menos */
  const min = ctx.min, tE = 5, tC = 5, rest = Math.max(10, min - 10), tL = Math.min(15, Math.max(5, Math.round(rest * 0.35 / 5) * 5)), tR = Math.max(5, rest - tL), tope = Math.max(2, Math.min(6, Math.round(tR / 8)));
  const tit = ausLimpio(T.t);
  sub.push({h:"Antes de empezar", body:`Hoy no estoy en el aula, pero seguimos avanzando${T.repaso ? " con un repaso de lo que vimos" : ` con «${tit}»`}. Trabajá con tu compañero o compañera de banco: pueden pensar juntos, pero cada uno completa su hoja. Tienen ${min} minutos.${ctx.entrega ? " Al terminar, entregá esta hoja a quien esté a cargo del curso." : " Al terminar, pegá la hoja en la carpeta: la revisamos en la próxima clase."}`});
  /* Para empezar: recuperar sin mirar */
  sub.push({h:`Para empezar (${tE} minutos)`, body:"Sin mirar la carpeta ni el libro.", sigue:true});
  if (ctx.prev) sub.push({h:`${++num}. Escribí dos ideas que recuerdes de «${ausLimpio(ctx.prev)}» y un ejemplo.`, lineas:3});
  else sub.push({h:`${++num}. Escribí qué sabés o qué te imaginás sobre «${tit}».`, lineas:3});
  if (ctx.viejo) sub.push({h:`${++num}. De hace unas semanas: ¿qué recordás de «${sinPunto(ctx.viejo)}»?`, lineas:2});
  /* Para leer */
  const lec = T.repaso ? null : (ausLectura([T.t], ctx.usadosL, ctx.mat) || (k === 0 && ctx.temaGral ? ausLectura([ctx.temaGral], ctx.usadosL, ctx.mat) : null));
  if (T.repaso){
    sub.push({h:`Para repasar (${tL} minutos)`, body:`Releé en tu carpeta lo que trabajamos en las clases anteriores${ctx.todos.length ? ` (${ctx.todos.map(x => `«${sinPunto(x)}»`).join(", ")})` : ""} y subrayá las ideas principales.`});
    /* si hay más de una clase de repaso, cada una pide algo distinto */
    sub.push({h:`${++num}. ${["Armá un cuadro con dos columnas: cada tema y su idea más importante, con un ejemplo.", "Escribí cuatro preguntas con su respuesta sobre estos temas. Las usamos para jugar cuando vuelva.", "Un compañero faltó a estas clases: escribile una explicación corta de lo que se perdió.", "Armá un mapa conceptual con las palabras más importantes. En cada flecha escribí un verbo."][(T.rep || 0) % 4]}`, lineas:6});
  } else {
    let body;
    if (lec){ ctx.usadosL.add(lec.t); body = lec.txt + (ctx.leer ? `\nSi tenés el material, leé también: ${sinPunto(ctx.leer)}.` : ""); }
    else body = ctx.leer ? `Leé ${sinPunto(ctx.leer)}. Buscá la parte que habla de «${tit}» y subrayá las ideas principales.` : `Buscá en tu carpeta o en el libro de la materia lo que dice sobre «${tit}». Leelo con atención y subrayá las ideas principales.`;
    sub.push({h:`Para leer (${tL} minutos)${lec ? `: ${lec.t}` : ""}`, body});
    (lec ? lec.preg : ["Explicá con tus palabras la idea principal de lo que leíste.", "Escribí un ejemplo de la vida cotidiana relacionado con lo que leíste."]).forEach(q => sub.push({h:`${++num}. ${q}`, lineas:3}));
  }
  /* Para resolver */
  sub.push({h:`Para resolver (${tR} minutos)`, body:"Resuelvan juntos, pero escribí las respuestas con tus palabras.", sigue:true});
  const acts = [];
  const plan = [];
  if (!T.repaso){
    (T.ficha || []).filter(x => !AUS_NO.test(x) && !/tu docente|que te (entrega|propone|muestra)|la imagen|esta imagen|propuest[oa]s?\b|aprendiste hoy|pregunta que te qued/i.test(x)).slice(0, 4).map(x => x.replace(/^respondé antes de (la actividad|la experiencia|empezar)\s*:\s*/i, "Respondé: ")).forEach(x => plan.push(/[.?!]$/.test(x) ? x : x + "."));
    if (plan.length < 3) (T.S.momentos || []).filter(m => m.k !== "inicio").flatMap(m => m.items).map(x => ausImperativo(x, ctx.cel)).filter(Boolean).forEach(x => { if (plan.length < 3 && !plan.includes(x)) plan.push(x); });
    const W = palabrasDe([T.t, ctx.temaGral].join(" "));
    (T.S.preguntas || []).filter(q => palabrasDe(q).some(a => W.some(b => mismaPalabra(a, b))) && !/\best[ae]s? (imagen|foto|video|situaci)/i.test(q) && !AUS_NO.test(q) && !/observamos|observaron|anticip|vimos|hicimos|simulaci|video|\bahora\b|\besto\b|\beso\b|^¿(c[oó]mo|por qu[eé]) lo\b/i.test(q) && q.length >= 40).slice(0, 2).forEach(q => { const x = `Respondé: ${q}`; if (plan.length < 4 && !plan.includes(x)) plan.push(x); });
    (T.S.casa || []).map(x => ausImperativo(x, ctx.cel)).filter(Boolean).slice(0, 1).forEach(x => { if (!plan.includes(x)) plan.push(x); });
  }
  plan.slice(0, 4).forEach(x => acts.push({h:x, lineas:4}));
  const qs = (T.repaso ? pcDe([ctx.temaGral, ...ctx.todos], ctx.areaPc, 8, ctx.mat) : [...pcDe([T.t], ctx.areaPc, 4, ctx.mat), ...(k === 0 && ctx.temaGral ? pcDe([ctx.temaGral], ctx.areaPc, 4, ctx.mat) : [])]).filter((p, i, a) => !ctx.usadosQ.has(p.id) && a.findIndex(o => o.id === p.id) === i).slice(0, T.repaso ? 3 : 2);
  qs.forEach(p => { ctx.usadosQ.add(p.id); acts.push({h:p.q, body:pcOpciones(p) + "\nExplicá por qué elegiste esa opción.", lineas:2, p}); });
  if (!T.repaso && ctx.area === "cn"){
    const A = lbBuscar(ANTICIPA, [T.t]);
    if (A && A.q && !ctx.usadosA.has(A.q) && !plan.some(x => norm(x).includes(norm(A.q).slice(0, 40)))){ ctx.usadosA.add(A.q); acts.push({h:`Pensá y respondé, explicando por qué: ${A.q}`, lineas:4}); }
  }
  if (ctx.cel && !T.repaso){ const u = ausURL(T.S.recursos) || ausURL(ctx.recursos); if (u) acts.push({h:`Si pueden usar el celular, abrí este recurso: ${u}. Anotá qué observaste y qué relación tiene con lo que leíste.`, lineas:3}); }
  if (acts.length < 2){
    const sobre = T.repaso ? (ctx.todos.length ? listaNatural(ctx.todos.map(x => `«${ausLimpio(x)}»`)) : ctx.temaGral ? `«${ausLimpio(ctx.temaGral)}»` : "lo que trabajamos") : `«${tit}»`;
    acts.push({h:`Explicá con tus palabras qué aprendiste sobre ${sobre} y escribí un ejemplo.`, lineas:4});
    if (acts.length < 2) acts.push({h:`Escribí una pregunta sobre ${sobre} que le harías a tu docente y cómo intentarías responderla.`, lineas:3});
  }
  /* las de opción múltiple tienen lugar aunque la clase sea corta: son las que se corrigen rápido */
  const mc = acts.filter(a => a.p).slice(0, tope > 3 ? 2 : 1), ab = acts.filter(a => !a.p).slice(0, tope - mc.length);
  acts.filter(a => mc.includes(a) || ab.includes(a)).forEach(a => { const n = ++num; sub.push({h:`${n}. ${a.h}`, body:a.body, lineas:a.lineas}); if (a.p) clave.push({n, p:a.p}); else { const res = respuestaDe(a.h); if (res) clave.push({n, r:res}); } });
  /* Para cerrar */
  sub.push({h:`Para cerrar (${tC} minutos)`, body:"Con la hoja terminada.", sigue:true});
  sub.push({h:`${++num}. Lo que aprendí hoy, en una oración:`, lineas:2});
  sub.push({h:`${++num}. Lo que me costó, o la pregunta que le haría a mi docente:`, lineas:2});
  sub.push({h:`${++num}. ¿Cuánto entendí? Marcá una.`, body:"☐ Lo puedo explicar\n☐ Tengo dudas\n☐ Necesito ayuda"});
  return {sub, clave, t:tit, tramos:[tE, tL, tR, tC], lec:!!lec || !!ctx.leer || T.repaso};
}
/* El reparto de la clase, con la hora de cada parte cuando el horario es de corrido */
const AUS_PARTES = ["Para empezar", "Para leer", "Para resolver", "Para cerrar"];
function ausHoraTxt(H){ return H.length ? listaNatural(H.map(h => h.fin ? `de ${h.ini} a ${h.fin}` : `a las ${h.ini}`)) : ""; }
function ausReloj(b){
  const M = b.tramos, h = b.H.length === 1 ? lbMin(b.H[0].ini) : null; let t = h;
  return M.map(m => { const r = h == null ? `${m} min` : `${pad2(Math.floor(t / 60))}:${pad2(t % 60)}`; if (h != null) t += m; return r; });
}
const ausNom = c => [c.curso, c.materia ? nombreMateria(c.materia) : ""].filter(Boolean).join(", ") || "El curso";
/* Las hojas de un curso: una por clase */
function ausCurso(c){
  const p = ausPor(c), fechas = ausFechas(c).slice(0, AUS_TOPE), F = ausFuente(c, fechas), P = F.P, L = ausTemas(P), nB = fechas.length;
  const out = {c, p, F, L, fechas, auto:!!F.hits[0]};
  let desde = p.desde == null ? (F.hits[0] ? "auto" : L.length ? ausDesdeDefault(c, L) : "otro") : p.desde;
  if (desde === "auto" && !F.hits[0] || (typeof desde === "number" && desde >= L.length)) desde = L.length ? ausDesdeDefault(c, L) : "otro";
  out.desde = desde;
  const solo = t => ({t, S:{momentos:[], preguntas:[], recursos:"", casa:[]}}), rep = {...solo("Repaso de lo trabajado"), repaso:true};
  let temas = [];
  if (desde === "otro"){ const t = (p.otro || "").trim(); if (!t){ out.falta = true; out.bloques = []; return out; } temas = [solo(t)]; }
  else if (desde === "auto"){ let sig = 0; fechas.forEach((f, k) => { const h = F.hits[k]; if (h){ temas.push(h.T); sig = h.e === F.hits[0].e ? h.k + 1 : sig; } else temas.push(L[sig] ? L[sig++] : rep); }); }
  else temas = L.slice(desde, desde + nB);
  while (temas.length < nB) temas.push(rep);
  temas = temas.map((T, k) => T.repaso ? {...T, rep:temas.slice(0, k).filter(x => x.repaso).length} : T);
  const mat = c.materia || (P && P.v.materia) || "", area = (() => { try { return LB_AREA(mat) || ""; } catch (e) { logSilencioso(e); return ""; } })();
  /* Para recordar: la clase anterior (libro de temas o secuencia) y una de hace unas semanas */
  const f0 = fechas[0] || AUS.f, T0 = (c.temas || []).filter(x => x.f && x.f < f0 && x.tema).sort((a, b) => b.f.localeCompare(a.f)), i0 = desde === "auto" ? L.findIndex(T => T.t === temas[0].t) : +desde;
  const prev0 = i0 > 0 && L[i0 - 1] ? L[i0 - 1].t : T0[0] ? T0[0].tema : "", viejo = T0.find(x => (fechaDe(f0) - fechaDe(x.f)) / 864e5 >= 21);
  const ctx = {mat, cel:AUS.cel, entrega:AUS.entrega, leer:(p.leer || "").trim(), area, areaPc:area === "mat" ? "mat" : area === "cn" ? "cn" : "", temaGral:desde === "otro" ? "" : (P && P.v.tema) || "", todos:temas.filter(x => !x.repaso).map(x => x.t), recursos:P ? P.v.recursos || "" : "", usadosL:new Set(), usadosQ:new Set(), usadosA:new Set()};
  /* Los textos de temas que ya se dieron no se vuelven a proponer para leer */
  T0.slice(0, 10).forEach(x => { const l = ausLectura([x.tema], new Set(), mat); if (l) ctx.usadosL.add(l.t); });
  out.bloques = temas.map((T, k) => {
    ctx.min = ausMinDe(c, fechas[k], P);
    ctx.prev = k === 0 ? prev0 : temas[k - 1].repaso ? "" : temas[k - 1].t;
    ctx.viejo = k === 0 && viejo && norm(viejo.tema) !== norm(prev0) ? viejo.tema : "";
    return {...ausBloque(T, k, ctx), c, f:fechas[k], H:ausHoras(c, fechas[k]), min:ctx.min};
  });
  const n = alumnosActivos(c).length, matTxt = mat ? nombreMateria(mat) : "", doc = c.docente || valPlan("docente") || docenteDeApp() || "";
  out.copias = n ? n + 2 : 0; out.n = n; out.docente = doc; out.escuela = c.escuela || "";
  out.hoja = {inst:out.escuela, titulo:"Actividades para trabajar en clase", subtitulo:nB === 1 ? out.bloques[0].t : (ctx.temaGral || out.bloques[0].t), faltaSub:"", datos:[["Espacio curricular", matTxt], ["Curso", c.curso], ["Docente", doc]].filter(d => d[1]),
    secs:out.bloques.map((b, k) => ({h:[nB > 1 ? `Clase ${k + 1}` : "", b.f ? ausDia(b.f, b.H) : ""].filter(Boolean).join(". ") || "Actividades", pageBreak:k > 0, lead:b.f ? "Nombre y apellido: ____________________________________________" : AUS_NOMBRE, sub:b.sub})), firmas:null};
  return out;
}
const ausCuando = () => AUS.modo === "varios" && AUS.h > AUS.f ? `del ${fechaCortaIso(AUS.f)} al ${fechaCortaIso(AUS.h)}` : (() => { const d = fechaDe(AUS.f); return d ? `el ${DIAS_SEM[d.getDay()]} ${fechaCortaIso(AUS.f)}` : ""; })();
const ausOrden = B => B.slice().sort((a, b) => ((a.f || "9") + (a.H[0] ? a.H[0].ini : "99")).localeCompare((b.f || "9") + (b.H[0] ? b.H[0].ini : "99")));
function ausCopias(x){ return x.copias ? `${x.copias} copias${x.bloques.length > 1 ? " de cada clase" : ""}` : "una copia por estudiante"; }
/* Lo que va a una escuela: indicaciones para quien acompaña y mensaje para preceptoría */
function ausEscuela(n, X){
  const B = ausOrden(X.flatMap(x => x.bloques)), de = b => X.find(x => x.c === b.c), doc = X.map(x => x.docente).find(Boolean) || "", uno = X.length === 1, varias = B.length > X.length;
  const ind = {inst:n, titulo:"Indicaciones para acompañar a los cursos", subtitulo:cap(ausCuando()), faltaSub:"", datos:[["Docente", doc]].filter(d => d[1]),
    secs:[
      {h:"Qué curso y en qué momento", body:"Gracias por acompañarlos. Cada curso tiene su hoja: dice qué hacer y cuánto tiempo lleva cada parte, así que no hace falta explicar el tema."},
      {h:"Los tiempos de cada clase", tableOnly:true, table:{head:["Cuándo", "Curso y copias", ...AUS_PARTES], w:[1750, 2420, 1225, 1225, 1225, 1225], rows:B.map(b => { const x = de(b); return [b.f ? ausDia(b.f, b.H) : "En su hora", `${ausNom(x.c)}${x.copias ? `. ${x.copias} copias` : ""}`, ...ausReloj(b)]; })}},
      {h:"Cómo organizar la clase", body:toList([`Repartir una hoja por estudiante${varias ? ", la que lleva la fecha de ese día," : ""} y pedir que trabajen con quien tienen al lado.`, "Leer en voz alta «Antes de empezar» y anotar en el pizarrón los tiempos de la tabla.", "Avisar cuando falten cinco minutos, para que completen «Para cerrar».", "Si alguien termina antes, que revise sus respuestas o ayude a su compañero sin hacerle la tarea.", "Si tienen dudas, que relean la consigna y lo intenten de a dos. Lo que no se resuelva lo anotan en «Para cerrar» y lo retomo yo."])},
      {h:"Al terminar", body:toList([AUS.entrega ? "Recoger las hojas y dejarlas en preceptoría, en un sobre con el curso y la fecha." : "Pedir que peguen la hoja en la carpeta.", "Anotar quiénes faltaron y si algo no se pudo hacer."])}
    ], firmas:null};
  const d0 = fechaDe(B[0].f || AUS.f), dia1 = !varias && AUS.modo !== "varios";
  const lin = X.map(x => { const b = x.bloques[0], h = dia1 ? ausHoraTxt(b.H) : ""; return `${ausNom(x.c)}${h ? `, ${h}` : x.bloques.length > 1 ? `, ${x.bloques.length} clases` : b.f && !dia1 ? `, ${DIAS_SEM[fechaDe(b.f).getDay()]} ${fechaCortaIso(b.f)}` : ""}: ${ausCopias(x)}`; });
  const msg = `Hola, buen día. ${cap(ausCuando())} no voy a estar${uno ? ` con ${lin[0].replace(/: [^:]*$/, "")}` : ""}. ${uno ? `Dejo una hoja de actividades para que sigan con el tema: ${/^\d/.test(ausCopias(X[0])) ? `son ${ausCopias(X[0])}` : `hace falta ${ausCopias(X[0])}`}.` : `Dejo una hoja de actividades para cada curso:\n${lin.map(l => "- " + l).join("\n")}\n`}${uno ? " " : ""}Trabajan de a dos y al final ${AUS.entrega ? "la entregan" : "la pegan en la carpeta"}. También mando las indicaciones para quien los acompañe. ¡Muchas gracias!${doc ? `\n${doc}` : ""}`;
  return {n, X, ind, msg};
}
function ausArmar(){
  const E = ausElegidos(), X = E.si.map(ausCurso), Y = X.filter(x => !x.falta && x.bloques.length), nom = [...new Set(Y.map(x => deN(x.escuela)))];
  const esc2 = nom.map(k => { const L = Y.filter(x => deN(x.escuela) === k); return ausEscuela(L[0].escuela, L); });
  const hayMc = Y.some(x => x.bloques.some(b => b.clave.some(k => k.p)));
  const resp = Y.length ? {inst:Y.map(x => x.docente).find(Boolean) || "Documento personal", titulo:"Respuestas y cómo retomar", subtitulo:cap(ausCuando()), faltaSub:"", datos:[],
    secs:[
      ...Y.flatMap(x => x.bloques.map(b => ({h:`${ausNom(x.c)}${b.f && x.bloques.length > 1 ? `, ${ausDia(b.f)}` : ""}: ${b.t}`, body:[...b.clave.map(k => k.p ? `- Pregunta ${k.n}: ${PC_L[k.p.ok]}) ${sinPunto(k.p.op[k.p.ok])}. ${k.p.por} ${k.p.err}` : `- Pregunta ${k.n}: ${k.r}`), b.clave.length ? "- Las demás son abiertas: mirá si usan las ideas del texto y si explican con sus palabras." : "Las respuestas son abiertas: mirá si usan las ideas del texto y si explican con sus palabras."].join("\n")}))),
      {h:"Para retomar en la próxima clase", body:toList([`Pedí las hojas${AUS.entrega ? " en preceptoría" : ""} y empezá por «Para cerrar»: la duda más repetida es el punto de partida.`, ...(hayMc ? ["Las de opción múltiple corregilas con votación: si acierta más o menos la mitad, que discutan de a dos y voten otra vez."] : []), "Mirá primero las hojas de quienes marcaron que necesitan ayuda.", "Anotá en el libro de temas lo que trabajaron. Lapacho lo suma por vos desde esta misma pantalla, en «Para retomar»."])}
    ], firmas:null} : null;
  return {E, X, Y, esc:esc2, resp};
}
const ausArch = (q, x) => `${q}-${slug(x || "curso")}-${AUS.f}`;
/* Guarda en cada curso lo que se dejó, para el aviso de retomarlo. Si se cambia el tema de esos mismos días, se corrige */
function ausUsar(X){
  let toco = false;
  X.forEach(({c, bloques}) => {
    if (!c || c.suelto || !bloques.length) return;
    const fs = bloques.map(b => b.f || AUS.f), temas = bloques.map(b => b.t), f = fs[0], h = fs[fs.length - 1], key = fs.join(",") + "|" + temas.join("|");
    const L = Array.isArray(c.ausencias) ? c.ausencias : [], y = L.find(a => a.f === f && a.h === h);
    if (y){ if (y.key !== key && !y.hecho){ Object.assign(y, {key, temas, fs}); toco = true; } return; }
    c.ausencias = [...L, {id:nuevoIdC("au"), key, f, h, fs, temas, hecho:false}].slice(-20); toco = true;
  });
  if (!toco) return;
  cguardar(); ausListaPintar();
  try { renderTuDia(); } catch (e) { logSilencioso(e); }
}
function avisosAusencia(){
  const hoy = hoyIso(), G = new Map();
  (cdatos().cursos || []).forEach(c => (c.ausencias || []).forEach(a => {
    if (a.hecho || !fechaDe(a.h) || !fechaDe(a.f)) return;
    const dias = Math.round((fechaDe(hoy) - fechaDe(a.h)) / 864e5), antes = Math.round((fechaDe(a.f) - fechaDe(hoy)) / 864e5);
    const q = dias > 0 && dias <= 21 ? "ya" : antes >= 0 && antes <= 1 ? "va" : ""; if (!q) return;
    const k = `${q}|${a.f}|${a.h}`; if (!G.has(k)) G.set(k, {q, a, antes, L:[]}); G.get(k).L.push({c, a});
  }));
  return [...G.values()].map(({q, a, antes, L}) => {
    const n = [...new Set(L.map(x => x.c.curso))], cs = n.length > 1 ? `${listaNatural(n)}` : n[0];
    return q === "ya" ? {f:a.h, act:"ausencia", cid:L[0].c.id, t:`${cs}: retomá las actividades que dejaste el ${fechaCortaIso(a.f)}${L.length === 1 ? ` (${a.temas[0] || "el tema"})` : ""}. Pedí las hojas y empezá por las dudas.`}
      : {f:a.f, act:"ausencia", cid:L[0].c.id, t:`${cs}: ${antes === 0 ? "hoy" : "mañana"} no estás. Confirmá que las copias de las actividades estén en preceptoría.`};
  }).sort((a, b) => a.f.localeCompare(b.f)).slice(0, 2);
}
/* ---------- lo que ya se dejó ---------- */
function ausDejadas(){ return (cdatos().cursos || []).flatMap(c => (c.ausencias || []).filter(a => a && a.id && a.f).map(a => ({c, a}))).sort((x, y) => y.a.f.localeCompare(x.a.f)); }
/* Las clases de una ausencia que faltan en el libro de temas. Las guardadas antes no decían los días de cada tema */
function ausFaltaLibro(c, a){
  const fs = a.fs || (a.f === a.h ? [a.f] : null); if (!fs) return [];
  return fs.map((f, k) => ({f, tema:(a.temas || [])[k] || ""})).filter(x => x.f <= hoyIso() && x.tema && !(c.temas || []).some(t => t.f === x.f));
}
function htmlAusDejada({c, a}){
  const n = ausNom(c), falta = ausFaltaLibro(c, a), va = a.h >= hoyIso();
  return `<li class="aus-dj"><p><b>${esc(n)}</b>, ${esc(a.f === a.h ? fechaCortaIso(a.f) : `${fechaCortaIso(a.f)} al ${fechaCortaIso(a.h)}`)}${a.hecho ? ". Revisadas" : va ? "" : ". Sin revisar"}<br>${esc((a.temas || []).join(", "))}</p><p class="aus-ops">${a.hecho || va ? "" : `<button type="button" class="btn btn-sm" data-ausok="${esc(a.id)}" data-cid="${esc(c.id)}">Ya las revisé<span class="sr-only"> (${esc(n)})</span></button>`}${falta.length ? `<button type="button" class="btn btn-sm" data-auslib="${esc(a.id)}" data-cid="${esc(c.id)}">Anotar en el libro de temas<span class="sr-only"> (${esc(n)})</span></button>` : ""}<button type="button" class="linkbtn" data-ausdel="${esc(a.id)}" data-cid="${esc(c.id)}">Quitar<span class="sr-only"> (${esc(n)}, ${esc(fechaCortaIso(a.f))})</span></button></p></li>`;
}
function ausListaPintar(){
  const L = ausDejadas(), pend = L.filter(x => !x.a.hecho && x.a.h < hoyIso()), otras = L.filter(x => !pend.includes(x)), a = $("aus-pend"), b = $("aus-otras"); if (!a || !b) return;
  a.innerHTML = pend.length ? `<h3 class="lic-h" tabindex="-1">Para retomar</h3><ul class="tra-filas">${pend.map(htmlAusDejada).join("")}</ul>` : "";
  const ab = !!b.querySelector("details[open]");
  b.innerHTML = otras.length ? `<ul class="tra-filas"><li>${htmlTraAbre("Actividades que dejaste", `${otras.length} ${otras.length === 1 ? "registro" : "registros"}`, `<ul class="tra-filas">${otras.map(htmlAusDejada).join("")}</ul>`, ab)}</li></ul>` : "";
}
/* ---------- pantalla ---------- */
const ausOps = (L, v) => L.map(([k, t]) => `<option value="${esc(k)}"${String(v) === String(k) ? " selected" : ""}>${esc(t)}</option>`).join("");
function ausFila(k, t, s, cuerpo){ return `<li><details class="tra-abre aus-d" data-ausd="${esc(k)}"${AUS.ab.has(k) ? " open" : ""}><summary><b>${esc(t)}</b><small>${s}</small></summary><div class="tra-mas">${cuerpo}</div></details></li>`; }
function ausResumen(x){
  if (x.falta) return `<span class="aus-f">Escribí el tema para armar su hoja</span>`;
  const b = x.bloques[0], n = x.bloques.length;
  return `${n > 1 ? `${n} clases${b.f ? `, desde el ${esc(ausDia(b.f).toLowerCase())}` : ""}` : esc(b.f ? ausDia(b.f, b.H) : "Sin fecha")}. ${esc(`«${b.t}»`)}${n > 1 && x.bloques[1].t !== b.t ? ` y ${n === 2 ? "una más" : `${n - 1} más`}` : ""}`;
}
/* Las partes de una clase, a escala, con la hora de cada parte */
function htmlAusReloj(x){
  const b = x.bloques[0]; if (!b) return "";
  const R = ausReloj(b);
  return `<div class="aus-re" aria-hidden="true">${b.tramos.map(m => `<i style="flex:${m} 0 0"></i>`).join("")}</div><ol class="aus-ti">${b.tramos.map((m, i) => `<li><b>${R[i]}</b> ${AUS_PARTES[i]}</li>`).join("")}</ol>`;
}
const ausBotones = k => `<p class="aus-ops"><button type="button" class="btn btn-sm" data-aus="pdf" data-k="${esc(k)}">Bajar en PDF</button><button type="button" class="btn btn-sm" data-aus="docx" data-k="${esc(k)}">Bajar en Word</button></p>`;
const AUS_ORIGEN = {abierta:"", guardada:"Los temas salen de la última planificación que guardaste para este curso.", otra:"Los temas salen de la planificación abierta, que es de otro curso. Fijate que sean los que siguen.", ninguna:"No hay una clase ni una secuencia guardada para este curso."};
function htmlAusCurso(x, i){
  const c = x.c, id = `aus-${i}`, sin = !ausConHorario(c), ops = [...(x.auto ? [["auto", `La de esa fecha: ${sinPunto(x.F.hits[0].T.t)}`]] : []), ...x.L.map((T, k) => [k, T.n ? `Clase ${T.n}: ${sinPunto(T.t)}` : sinPunto(T.t)]), ["otro", "Otro tema"]];
  const nota = [AUS_ORIGEN[x.F.origen], sin && AUS.modo !== "clase" ? "No tiene horario cargado en Mi curso." : ""].filter(Boolean).join(" ");
  return `<div class="cfg-grid" data-ausc="${esc(c.id)}">
      <div class="f full"><label for="${id}-d">Tema</label><select id="${id}-d" data-ausf="desde">${ausOps(ops, x.desde)}</select></div>
      <div class="f full"${x.desde === "otro" ? "" : " hidden"}><label for="${id}-o">¿Qué tema?</label><input id="${id}-o" data-ausf="otro" autocomplete="off" value="${esc(x.p.otro || "")}" placeholder="Ej.: la presión atmosférica"></div>
      <div class="f"><label for="${id}-m">Minutos de la clase</label><input id="${id}-m" type="number" data-ausf="min" min="20" max="240" step="5" value="${x.bloques.length ? x.bloques[0].min : ausMinDe(c, x.fechas[0], x.F.P)}"></div>
      ${AUS.modo === "varios" && sin ? `<div class="f"><label for="${id}-n">Cuántas clases</label><input id="${id}-n" type="number" data-ausf="n" min="1" max="${AUS_TOPE}" value="${x.p.n || 1}"></div>` : ""}
      <div class="f full"><label for="${id}-l">Qué más pueden leer</label><input id="${id}-l" data-ausf="leer" autocomplete="off" value="${esc(x.p.leer || "")}" placeholder="Ej.: libro de Física, páginas 34 a 36"></div>
    </div>${nota ? `<p class="hint">${esc(nota)}</p>` : ""}
    <div data-ausr="${esc(c.id)}">${htmlAusRes(x)}</div>
    ${AUS.modo === "clase" ? "" : `<p class="aus-ops"><button type="button" class="linkbtn" data-ausoff="${esc(c.id)}">No dejar hoja a este curso</button></p>`}`;
}
function htmlAusRes(x){
  if (x.falta) return "";
  const sin = x.bloques.filter(b => !b.lec).map(b => `«${b.t}»`);
  return `${htmlAusReloj(x)}${sin.length ? `<p class="aus-av">Lapacho no tiene un texto sobre ${esc(listaNatural(sin))}. Escribí arriba qué pueden leer: si no, la hoja los manda a la carpeta o al libro.</p>` : ""}
    <div class="aus-prev" tabindex="0" role="region" aria-label="Hoja de ${esc(ausNom(x.c))}" data-ausp="c:${esc(x.c.id)}"></div>${ausBotones("c:" + x.c.id)}`;
}
const ausDoc = k => { const R = AUS.R; if (!R) return null; if (k === "resp") return R.resp ? {M:R.resp, n:ausArch("respuestas", "mis-cursos"), X:[]} : null; if (k.startsWith("c:")){ const x = R.Y.find(y => y.c.id === k.slice(2)); return x ? {M:x.hoja, n:ausArch("actividades", x.c.curso), X:[x]} : null; } const e = R.esc[+k.slice(2)]; return e ? {M:e.ind, n:ausArch("indicaciones", e.n || "cursos"), X:e.X} : null; };
/* La vista previa se dibuja recién al abrir la fila */
function ausPrevias(){
  document.querySelectorAll("#aus-panel [data-ausp]").forEach(b => {
    if (!b.closest("details").open) return;
    const D = ausDoc(b.dataset.ausp); b.innerHTML = D ? `<article class="paper">${docHTML(false, D.M).replace(/ data-goto="[^"]*"/g, "").replace(/ class="goto"/g, "")}</article>` : "";
  });
}
const ausPuedeCompartir = () => { try { return !!(navigator.canShare && navigator.canShare({files:[new File(["x"], "a.pdf", {type:"application/pdf"})]})); } catch (e) { return false; } };
function htmlAusEntrega(){
  const R = AUS.R; if (!R.Y.length) return "";
  const sh = ausPuedeCompartir(), una = R.esc.length === 1;
  return R.esc.map((e, i) => `<section class="aus-esc"><h3 class="lic-h">${una ? "Para preceptoría" : esc(e.n || "Otra escuela")}</h3>
      <p class="hint">${e.X.length === 1 ? "La hoja" : `Las ${e.X.length} hojas`} y las indicaciones, en un solo archivo para imprimir. Las respuestas van aparte.</p>
      <p class="aus-ops"><button type="button" class="btn btn-primary" data-aus="todo" data-k="${i}">Bajar todo en PDF</button>${sh ? `<button type="button" class="btn" data-aus="comp" data-k="${i}">Compartir el PDF</button>` : ""}<button type="button" class="btn" data-aus="zip" data-k="${i}">Bajar todo en Word</button></p>
      <ul class="tra-filas">${ausFila(`e:${i}`, "Indicaciones para quien acompaña", "Qué curso, a qué hora y cómo organizar la clase", `<div class="aus-prev" tabindex="0" role="region" aria-label="Indicaciones" data-ausp="e:${i}"></div>${ausBotones(`e:${i}`)}`)}
      ${ausFila(`m:${i}`, "Mensaje para avisar", "Listo para copiar o mandar por WhatsApp", `<label class="sr-only" for="aus-msg-${i}">Mensaje</label><textarea id="aus-msg-${i}" class="aus-msg" data-ausmsg="${i}" rows="7">${esc(e.msg)}</textarea><p class="aus-ops"><button type="button" class="btn btn-sm" data-aus="copiar" data-k="${i}">Copiar</button><a class="btn btn-sm" data-auswa="${i}" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(e.msg)}">Abrir en WhatsApp<span class="sr-only"> (se abre en otra pestaña)</span></a></p>`)}</ul></section>`).join("") +
    `<h3 class="lic-h">Para vos</h3><ul class="tra-filas">${ausFila("resp", "Respuestas y cómo retomar", "No van en el archivo de la escuela", `<div class="aus-prev" tabindex="0" role="region" aria-label="Respuestas" data-ausp="resp"></div>${ausBotones("resp")}`)}</ul>`;
}
function ausAviso(){
  const d = fechaDe(AUS.f); if (!d) return "Elegí la fecha.";
  const E = AUS.R.E;
  if (AUS.modo === "clase"){ const c = E.si[0], m = sinClases(d, c.escuela); return m ? `Ese día no hay clases: ${m}.` : ausConHorario(c) && !ausEsClase(c, AUS.f) ? `${c.curso || "El curso"} no tiene clase los ${DIAS_SEM[d.getDay()]}${/s$/.test(DIAS_SEM[d.getDay()]) ? "" : "s"} según tu horario.` : ""; }
  if (AUS.modo === "varios" && AUS.h < AUS.f) return "La fecha de vuelta es anterior a la de comienzo.";
  const largo = E.si.filter(c => ausFechas(c).length > AUS_TOPE).length;
  if (largo) return `Son muchas clases: se arman las primeras ${AUS_TOPE} de cada curso. Para lo que sigue, cambiá las fechas.`;
  if (E.si.length) return "";
  const m = AUS.modo === "dia" && sinClases(d, ""); return m ? `Ese día no hay clases: ${m}.` : ausLista().some(ausConHorario) ? `No tenés clases ${AUS.modo === "dia" ? "ese día" : "en esos días"} según tu horario. Podés sumar un curso a mano.` : "Cargá el horario en Mi curso y acá aparecen solos los cursos de ese día. Mientras tanto, podés sumarlos a mano.";
}
function ausCalcular(){
  try { AUS.R = ausArmar(); return true; }
  catch (e) { registrarError("ausArmar", e, "aviso"); $("aus-res").innerHTML = `<p class="lib-empty">No se pudieron armar las actividades. Quedó anotado en Ajustes › Diagnóstico.</p>`; $("aus-cursos").innerHTML = ""; return false; }
}
function renderAus(){
  const box = $("aus-panel"); if (!box) return;
  const foco = box.contains(document.activeElement) && document.activeElement.id, cs = ausLista();
  if (!cs.some(c => c.id === AUS.cid)){ const m = state.example ? null : cs.find(c => norm(c.curso || "") === norm(val("curso") || "")), s = cursoSel(); AUS.cid = (m || cs.find(c => s && c.id === s.id) || cs[0]).id; }
  const c = cs.find(x => x.id === AUS.cid);
  if (!AUS.f || !AUS.fija) AUS.f = ausProxima(AUS.modo === "clase" ? [c] : cs.filter(ausConHorario).length ? cs.filter(ausConHorario) : cs, hoyIso());
  if (AUS.modo !== "varios") AUS.h = AUS.f; else if (!AUS.h || (!AUS.fija && AUS.h <= AUS.f)) AUS.h = lcMas(AUS.f, 6);
  if (!$("aus-form")) box.innerHTML = `<div id="aus-pend"></div><div id="aus-form"></div><p class="aus-av" id="aus-av" role="status"></p><div id="aus-cursos"></div><div id="aus-res"></div><div id="aus-otras"></div>`;
  const con = cs.length > 1 || !cs[0].suelto;
  $("aus-form").innerHTML = `<div class="seg" role="group" aria-label="Cuánto vas a faltar">${[["clase", "Una clase"], ["dia", "Un día"], ["varios", "Varios días"]].map(([k, t]) => `<button type="button" id="aus-m-${k}" data-ausm="${k}" aria-pressed="${AUS.modo === k}">${t}</button>`).join("")}</div>
    <div class="cfg-grid">${AUS.modo === "clase" && con ? `<div class="f"><label for="aus-curso">Curso</label><select id="aus-curso">${ausOps(cs.map(x => [x.id, ausNom(x)]), AUS.cid)}</select></div>` : ""}
      <div class="f"><label for="aus-f">${AUS.modo === "varios" ? "Desde" : "Fecha"}</label><input type="date" id="aus-f" value="${esc(AUS.f)}"></div>
      ${AUS.modo === "varios" ? `<div class="f"><label for="aus-h">Hasta</label><input type="date" id="aus-h" value="${esc(AUS.h)}" min="${esc(AUS.f)}"></div>` : ""}</div>
    <p class="aus-ch"><label class="pasos-uno"><input type="checkbox" id="aus-entrega"${AUS.entrega ? " checked" : ""}> Entregan la hoja al terminar</label><label class="pasos-uno"><input type="checkbox" id="aus-cel"${AUS.cel ? " checked" : ""}> Pueden usar el celular con internet</label></p>`;
  if (!ausCalcular()) return;
  if (!AUS.ab) AUS.ab = new Set(); if (AUS.modo === "clase") AUS.ab.add("c:" + AUS.cid);
  const R = AUS.R, no = R.E.no;
  $("aus-cursos").innerHTML = `<h3 class="lic-h">${AUS.modo === "clase" ? "La hoja" : R.X.length === 1 ? "Un curso" : R.X.length ? `${R.X.length} cursos` : "Cursos"}</h3>${R.X.length ? `<ul class="tra-filas">${R.X.map((x, i) => ausFila("c:" + x.c.id, ausNom(x.c), ausResumen(x), htmlAusCurso(x, i))).join("")}</ul>` : ""}
    ${no.length ? `<div class="aus-sum"><label for="aus-sumar">Sumar otro curso</label><select id="aus-sumar"><option value="">Elegí un curso</option>${ausOps(no.map(x => [x.id, ausNom(x)]))}</select></div>` : ""}`;
  $("aus-res").innerHTML = htmlAusEntrega(); $("aus-av").textContent = ausAviso(); ausListaPintar(); ausPrevias();
  const el = foco && $(foco); if (el && el !== document.activeElement) el.focus();
}
/* Mientras se escribe: se actualiza lo que depende de los campos, sin tocarlos */
function ausPintar(){
  if (!ausCalcular()) return;
  const D = k => document.querySelector(`#aus-cursos [data-ausd="${CSS.escape(k)}"]`);
  AUS.R.X.forEach(x => { const d = D("c:" + x.c.id); if (!d) return; d.querySelector("summary small").innerHTML = ausResumen(x); d.querySelector("[data-ausr]").innerHTML = htmlAusRes(x); });
  $("aus-res").innerHTML = htmlAusEntrega(); $("aus-av").textContent = ausAviso(); ausPrevias();
}
/* ---------- descargar y compartir ---------- */
async function ausPdf(e){
  const T = [], M = [e.ind, ...e.X.map(x => x.hoja)];
  for (const m of M) T.push(new Uint8Array(await new Response(await pdfDe(m)).arrayBuffer()));
  await window.lpLib("pdflib");
  const out = await window.PDFLib.PDFDocument.create();
  for (const b of T){ const s = await window.PDFLib.PDFDocument.load(b); (await out.copyPages(s, s.getPageIndices())).forEach(p => out.addPage(p)); }
  out.setTitle("Actividades para trabajar en clase");
  return new Blob([await out.save()], {type:"application/pdf"});
}
async function ausAccion(a, k, b){
  const e = AUS.R && AUS.R.esc[+k];
  if (a === "pdf" || a === "docx"){ const D = ausDoc(k); if (!D) return; ausUsar(D.X); await bajarDoc(D.M, D.n, a); return; }
  if (!e) return;
  if (a === "copiar"){ const t = $(`aus-msg-${k}`); ausUsar(e.X); try { await navigator.clipboard.writeText(t.value); toast("Mensaje copiado."); } catch (err) { logSilencioso(err); t.select(); toast("Seleccioná el texto y copialo."); } return; }
  b.disabled = true;
  try {
    const n = ausArch("actividades", AUS.R.esc.length > 1 ? e.n : e.X.length === 1 ? e.X[0].c.curso : "mis-cursos");
    if (a === "zip"){
      const F = [{name:ausArch("indicaciones", e.n || "cursos") + ".docx", data:zipStore(await docxArchivos(e.ind))}], usados = new Set();
      for (const x of e.X){ let m = ausArch("actividades", ausNom(x.c)); while (usados.has(m)) m += "-b"; usados.add(m); F.push({name:m + ".docx", data:zipStore(await docxArchivos(x.hoja))}); }
      const B = []; for (const f of F) B.push({name:f.name, data:f.data instanceof Uint8Array ? f.data : new Uint8Array(await new Response(f.data).arrayBuffer())});
      await guardarArchivo(n + ".zip", new Blob([zipStore(B)], {type:"application/zip"}), "Descargado: un Word por curso y las indicaciones, en un ZIP.");
    } else {
      const pdf = await ausPdf(e);
      if (a === "comp"){ try { await navigator.share({files:[new File([pdf], n + ".pdf", {type:"application/pdf"})], title:"Actividades para trabajar en clase"}); } catch (err) { if (err && err.name === "AbortError") return; throw err; } }
      else await guardarArchivo(n + ".pdf", pdf, "PDF descargado: las indicaciones y una hoja por curso. Falta sacar las copias.");
    }
    ausUsar(e.X);
  } catch (err) { registrarError("ausAccion", err, "aviso"); toast(a === "comp" ? "No se pudo compartir. Bajá el PDF y envialo desde tus archivos." : "No se pudo armar el archivo. Probá bajando cada hoja por separado."); }
  finally { b.disabled = false; }
}
function abrirAus(o){
  o = o || {};
  if (!AUS.ab) AUS.ab = new Set();
  if (o.cid) AUS.cid = o.cid;
  if (o.desde){ AUS.modo = o.hasta && o.hasta > o.desde ? "varios" : "dia"; AUS.f = o.desde; AUS.h = o.hasta || o.desde; AUS.fija = true; }
  else if (AUS.f && AUS.f < hoyIso()) AUS.fija = false;
  renderAus();
  abrirDialogo("ausdlg");
  if (o.lista){ const l = document.querySelector("#aus-pend h3") || $("aus-otras").querySelector("details"); if (l){ if (l.tagName === "DETAILS") l.open = true; l.scrollIntoView({block:"start"}); (l.querySelector("summary") || l).focus(); } }
}
function bindAus(){
  const D = $("ausdlg"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  const b = $("btn-ausencia"); if (b) b.addEventListener("click", () => abrirAus());
  const de = t => { const w = t.closest("[data-ausc]"); return w ? AUS.por[w.dataset.ausc] || (AUS.por[w.dataset.ausc] = {}) : {}; };
  let tm = null;
  D.addEventListener("change", e => {
    const t = e.target, id = t.id, q = t.dataset.ausf;
    if (id === "aus-curso"){ AUS.cid = t.value; AUS.fija = false; AUS.ab = new Set(); renderAus(); }
    else if (id === "aus-f"){ if (!t.value) return; AUS.f = t.value; AUS.fija = true; if (AUS.h < AUS.f) AUS.h = lcMas(AUS.f, 6); renderAus(); }
    else if (id === "aus-h"){ if (!t.value) return; AUS.h = t.value; AUS.fija = true; renderAus(); }
    else if (id === "aus-cel" || id === "aus-entrega"){ AUS[id === "aus-cel" ? "cel" : "entrega"] = t.checked; ausPintar(); }
    else if (id === "aus-sumar"){ if (!t.value) return; const p = AUS.por[t.value] || (AUS.por[t.value] = {}); p.on = true; p.off = false; const k = "c:" + t.value; AUS.ab.add(k); renderAus(); const s = document.querySelector(`#aus-cursos [data-ausd="${CSS.escape(k)}"] summary`); if (s) s.focus(); }
    else if (q === "desde"){ de(t).desde = /^\d+$/.test(t.value) ? +t.value : t.value; const n = t.id; renderAus(); if (t.value === "otro"){ const i = $(n.replace(/-d$/, "-o")); if (i) i.focus(); } }
    else if (q === "min" || q === "n"){ clearTimeout(tm); renderAus(); }
  });
  D.addEventListener("input", e => {
    const t = e.target, q = t.dataset.ausf;
    if (t.dataset.ausmsg){ const a = D.querySelector(`[data-auswa="${t.dataset.ausmsg}"]`); if (a) a.href = `https://wa.me/?text=${encodeURIComponent(t.value)}`; return; }
    if (!q || q === "desde") return;
    const p = de(t), n = +t.value;
    if (q === "min") p.min = n ? Math.max(20, Math.min(240, n)) : 0; else if (q === "n") p.n = Math.max(1, Math.min(AUS_TOPE, n || 1)); else p[q] = t.value;
    clearTimeout(tm); tm = setTimeout(ausPintar, 300);
  });
  D.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.ausd; if (!k) return; if (e.target.open){ AUS.ab.add(k); ausPrevias(); } else AUS.ab.delete(k); }, true);
  D.addEventListener("click", e => {
    const m = e.target.closest("[data-ausm]"); if (m){ AUS.modo = m.dataset.ausm; AUS.fija = AUS.fija && AUS.f >= hoyIso(); if (AUS.modo === "varios" && AUS.h <= AUS.f) AUS.h = lcMas(AUS.f, 6); renderAus(); return; }
    const x = e.target.closest("[data-ausoff]"); if (x){ const p = AUS.por[x.dataset.ausoff] || (AUS.por[x.dataset.ausoff] = {}); p.off = true; p.on = false; renderAus(); const s = $("aus-sumar"); if (s) s.focus(); return; }
    if (e.target.closest("[data-auswa]")){ const E = AUS.R.esc[+e.target.closest("[data-auswa]").dataset.auswa]; if (E) ausUsar(E.X); return; }
    const a = e.target.closest("[data-aus]"); if (a){ ausAccion(a.dataset.aus, a.dataset.k, a); return; }
    const g = e.target.closest("[data-ausok],[data-ausdel],[data-auslib]"); if (!g) return;
    const id = g.dataset.ausok || g.dataset.ausdel || g.dataset.auslib, c = (cdatos().cursos || []).find(y => y.id === g.dataset.cid), r = c && (c.ausencias || []).find(y => y.id === id); if (!r) return;
    const ver = () => { cguardar(); ausListaPintar(); try { renderTuDia(); } catch (err) { logSilencioso(err); } };
    let volver, txt;
    if (g.dataset.ausok){ r.hecho = true; txt = "Marcadas como revisadas."; volver = () => { r.hecho = false; ver(); }; }
    else if (g.dataset.ausdel){ const i = c.ausencias.indexOf(r); c.ausencias = c.ausencias.filter(y => y !== r); txt = "Registro quitado."; volver = () => { const L = c.ausencias.slice(); L.splice(Math.min(i, L.length), 0, r); c.ausencias = L; ver(); }; }
    else { const N = ausFaltaLibro(c, r).map(y => ({id:nuevoIdC("t"), f:y.f, tema:y.tema, act:"Trabajaron con la hoja de actividades que dejó el docente.", obs:""})), ids = new Set(N.map(y => y.id)); c.temas = [...(c.temas || []), ...N]; txt = N.length === 1 ? "Anotada en el libro de temas." : `Se anotaron ${N.length} clases en el libro de temas.`; volver = () => { c.temas = c.temas.filter(y => !ids.has(y.id)); ver(); }; }
    ver(); const s = document.querySelector("#aus-pend h3") || $("aus-m-" + AUS.modo); if (s) s.focus();
    toast(txt, {label:"Deshacer", fn:volver});
  });
  document.addEventListener("click", e => {
    const t = e.target.closest('[data-tdact="ausencia"]');
    if (t){ e.stopImmediatePropagation(); abrirAus({cid:t.dataset.cid, lista:true}); return; }
    const l = e.target.closest("[data-ausdesde]");
    if (l){ try { cerrarDialogo("licalc"); } catch (err) { logSilencioso(err); } abrirAus({desde:l.dataset.ausdesde, hasta:l.dataset.aushasta}); }
  }, true);
}
function init50(){
  try { bindDinam(); bindPI(); const b = $("btn-dinam"); if (b) b.addEventListener("click", () => abrirBanco("dinam")); } catch (e) { registrarError("init50", e, "aviso"); }
  try { bindAus(); } catch (e) { registrarError("init50", e, "aviso"); }
}

