// Historia y Ética con datos comprobados: los errores corregidos en la versión 301 no vuelven, los casos inventados lo dicen y lo guardado antes no cambia.
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
let mal = 0; const ok = (c, m, d) => { console.log((c ? 'bien  ' : 'MAL   ') + m + (c || d == null ? '' : ' ' + JSON.stringify(d))); if (!c) mal++; };
/* materia, año, tema, lo que tiene que decir, lo que no puede volver, y un pedazo de lo que decía antes */
const T = [
  ['historia', '7', 'Historia', '1904.*1870.*Paganelli', '1903', 'casi entera en 1903'],
  ['historia', '7', 'Sociedad feudal', 'caso de ficción', '', 'situación escrita para la clase, basada'],
  ['historia', '8', 'Sociedades americanas originarias', 'siglo IX.*1666', 'miles de (habitantes|personas)|pucará', 'miles de habitantes'],
  ['historia', '8', 'Contacto entre sociedades americanas y Europa', 'ninguna secta tenían.*ortografía actual', '', 'Diario de Cristóbal Colón'],
  ['historia', '8', 'Dominación colonial americana', '1679.*La Toma', 'más de mil kilómetros', 'más cerca del camino'],
  ['historia', '9', 'Conflictos internacionales y transformaciones sociales', '33\\.302', 'Monteros|Riachuelo|migrante', 'joven de Monteros'],
  ['historia', '11', 'Modelo agroexportador', '1907', 'casi la mitad', 'casi la mitad'],
  ['historia', '11', 'Argentina entre 1916 y 1955', 'primera vez presidente', 'votaron por primera vez los varones', 'votaron por primera vez los varones'],
  ['historia', '11', 'Guerra Fría', 'dieciséis países africanos', 'diecisiete', 'diecisiete'],
  ['historia', '11', 'Argentina entre 1955 y 1983', '17\\.000 puestos', 'decenas de miles', 'decenas de miles'],
  ['historia', '11', 'Memoria, verdad y justicia', 'Nunca Más', 'renunciar expresamente', 'renunciar expresamente'],
  ['etica', '7', 'Valores, normas y convivencia', 'caso de ficción', '', 'situación escrita'], ['etica', '7', 'Participación democrática', 'caso de ficción', '', 'situación escrita'],
  ['etica', '8', 'Resolución de conflictos', 'caso de ficción', '', 'situación escrita'], ['etica', '11', 'Ética y proyecto de vida', 'caso de ficción', '', 'situación escrita'],
  ['etica', '8', 'Ciudadanía democrática', 'deber de votar', 'optativo', 'optativo'],
  ['etica', '8', 'Participación social y diversidad', '26\\.206', 'Tafí Viejo|dos escuelas', 'Tafí Viejo'],
  ['etica', '11', 'Derechos humanos y ciudadanía', '23\\.054', 'Desde entonces, una persona', 'Desde entonces, una persona'],
  ['etica', '11', 'Participación juvenil y democracia', '27\\.002', 'No somos el futuro|consigna del inicio', 'No somos el futuro'],
  ['etica', '11', 'Medios de comunicación y opinión pública', 'fecha de publicación', 'Yerba Buena|caso de la foto', 'Yerba Buena'],
  ['etica', '11', 'Participación política y organizaciones sociales', '480/2020', 'casa de una vecina|caso del comedor', 'casa de una vecina']];
(async () => {
  /* en el código: ningún caso inventado nombra un lugar real, y cada tema cambiado tiene su texto anterior */
  const f = fs.readFileSync(path.join(__dirname, '../fuente/programa/690-historia-y-etica.js'), 'utf8').split('\n');
  const fic = f.filter((l, i) => /^ {3}f:/.test(l) && /caso de ficción/.test(f[i + 1]));
  ok(fic.length === 5 && !fic.some(l => /Tucumán|Tafí|Yerba Buena|Monteros|Famaillá|Concepción|Aguilares|Valles/.test(l)), 'los cinco casos de ficción no nombran lugares de la provincia', fic.length);
  const b = await chromium.launch();
  for (const [w, tema] of [[390, 'dark'], [1280, 'light']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:tema, bypassCSP:true, serviceWorkers:'block', deviceScaleFactor:process.env.V ? 2 : 1}), p = await x.newPage(), errs = [], de = s => `${w}: ${s}`;
    p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(8000);
    await p.goto('http://localhost:8803/index.html'); await p.waitForFunction(() => window.lpActualidad && window.lpPalabrasQR); await p.waitForTimeout(1500);
    const E = (g, a) => p.evaluate(g, a);
    await E(() => {
      $('btn-nueva') && $('btn-nueva').click(); state.example = false;
      window.sug = (m, a, t, modo) => {
        state.modo = modo; state.saberesSel = null; [['materia', m], ['anio', a], ['tema', t]].forEach(([k, v]) => { $(k).value = v; });
        const L = (CURRICULUM[m] || {})[a] || []; return sugerencias({materia:m, anio:a, tema:t, saberes:autoSaberes(L, t).map(i => L[i])});
      };
      window.clave = (m, a, t) => claveLeg131(mat136(m), a, t);
    });
    if (w === 390) {
      const N = await E(L => { const M = []; for (const [m, a, t, si, no] of L) for (const modo of ['clase', 'secuencia', 'proyecto']) {
        const s = sug(m, a, t, modo), todo = Object.values(s).join('\n').replace(/\n/g, ' ');
        if (modo === 'clase' && !new RegExp(si).test(s.inicio.replace(/\n/g, ' '))) M.push([t, 'no abre con lo nuevo', s.inicio.slice(0, 200)]);
        if (no && new RegExp(no).test(todo)) M.push([t, modo, todo.match(new RegExp('.{0,60}(' + no + ').{0,40}'))[0]]);
        if (/«[^»]*«/.test(s.inicio || '')) M.push([t, modo, 'comillas dentro de comillas', s.inicio.slice(0, 200)]);
      } return M; }, T);
      ok(!N.length, `los ${T.length} temas corregidos, en clase, secuencia y proyecto`, N);
      const V = await E(L => { const M = []; for (const [m, a, t, , , viejo] of L) { state.leg301 = clave(m, a, t); const s = sug(m, a, t, 'clase'); if (!new RegExp(viejo).test(Object.values(s).join(' '))) M.push([t, s.inicio.slice(0, 160)]); } state.leg301 = ''; return M; }, T);
      ok(!V.length, 'lo que decían antes sigue para lo guardado', V);
      ok(await E(() => Object.keys(ANTES301).length === [...HIS145, ...ETI146].filter(q => q.v301).length && Object.keys(ANTES301).every(k => [...HIS145, ...ETI146].some(q => q.v301 === k))), 'cada tema cambiado tiene su texto anterior');
      /* guardar y volver a abrir: una de la 300 no cambia, una de ahora abre con lo nuevo */
      const G = await E(() => {
        const abrir = vieja => { state.leg301 = ''; const g = foto(); g.v = {...g.v, materia:'etica', anio:'8', tema:'Ciudadanía democrática'}; g.modo = 'clase'; g.edited = {}; g.example = false; if (vieja) { delete g.r301; delete g.leg301; } aplicar(JSON.parse(JSON.stringify(g))); refresh(); return val('inicio'); };
        const vieja = abrir(true), g = foto(); $('tema').value = 'Resolución de conflictos'; refresh(); const otro = val('inicio');
        aplicar(JSON.parse(JSON.stringify(g))); refresh(); const reabierta = val('inicio'), limpia = foto(); return {vieja, otro, reabierta, marca:g.r301 === 1 && !!g.leg301, igual:JSON.stringify(limpia.v) === JSON.stringify(g.v), nueva:abrir(false)};
      });
      ok(/optativo/.test(G.vieja) && G.marca, 'una planificación guardada antes queda como estaba', G.vieja); ok(G.reabierta === G.vieja && G.igual, 'también después de guardarla y volver a abrirla', G.reabierta);
      ok(/caso de ficción/.test(G.otro), 'si se le cambia el tema, toma lo nuevo', G.otro); ok(/deber de votar/.test(G.nueva), 'una guardada ahora abre con lo nuevo', G.nueva);
      ok(await E(() => !/lluvia|esperan/.test(IX_TEMAS.find(q => q.e === 'cabildo').sit)), 'la escena del Cabildo es la del 25 de mayo');
      ok(await E(() => { const q = FIG146.find(z => z.id === 'et146-participacion').svg(); return /desde los 16/.test(q) && !/optativo/.test(q); }), 'la figura de la participación no dice que el voto es optativo');
    }
    /* en la pantalla: la hoja muestra la situación nueva y no se sale nada */
    await E(() => { $('btn-nueva') && $('btn-nueva').click(); state.example = false; state.modo = 'clase'; [['materia', 'etica'], ['anio', '11'], ['tema', 'Participación política y organizaciones sociales']].forEach(([k, v]) => { $(k).value = v; $(k).dispatchEvent(new Event('input', {bubbles:true})); $(k).dispatchEvent(new Event('change', {bubbles:true})); }); refresh(); });
    await p.waitForTimeout(600);
    ok(await E(() => /480\/2020/.test(document.querySelector('.paper').textContent)), de('la hoja muestra el documento nuevo'));
    ok(await E(() => document.documentElement.scrollWidth <= innerWidth + 1), de('la pantalla no se sale a los costados'));
    if (process.env.V) { await E(() => { for (let d = $('inicio').closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true; $('inicio').scrollIntoView({block:'center'}); }); await p.waitForTimeout(500); await p.screenshot({path:`${process.env.V}/v301-${w}.png`}); }
    ok(!errs.length, de('sin errores'), errs); await x.close();
  }
  await b.close(); console.log(mal ? `MAL: ${mal}` : 'TODO BIEN'); process.exit(mal ? 1 : 0);
})();
