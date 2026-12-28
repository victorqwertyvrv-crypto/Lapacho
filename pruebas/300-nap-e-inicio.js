// Los NAP que se sugieren nombran el tema, y cada tema abre con una situación propia. Lo guardado antes de la versión 300 no cambia.
const {chromium} = require('playwright'), fs = require('fs'), AX = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
let mal = 0; const ok = (c, m, d) => { console.log((c ? 'bien  ' : 'MAL   ') + m + (c || d == null ? '' : ' ' + JSON.stringify(d))); if (!c) mal++; };
/* materia, año, tema, lo que tiene que citar ('' = ninguno propio del tema) y lo que no */
const NAP = [
  ['historia', '8', 'Revolución de Mayo', 'Independencias', 'Francesa|Industrial'], ['historia', '8', 'Revolución Francesa', 'Francesa', 'Industrial|Independencias'], ['historia', '8', 'Revolución Industrial', 'Industrial', 'Francesa|Independencias'],
  ['historia', '8', 'Virreinato del Río de la Plata', 'Sistema colonial', 'Independencias'], ['historia', '11', 'Revolución de Mayo', '', 'Guerra Fría|Cubana'], ['historia', '11', 'Primera Guerra Mundial', 'Primera Guerra', 'Fría|1929'], ['historia', '11', 'Segunda Guerra Mundial', 'Segunda Guerra', 'Fría|Primera'],
  ['historia', '11', 'Guerra Fría', 'Guerra Fría', 'Malvinas|Mundial'], ['historia', '11', 'Guerra de Malvinas', 'Malvinas', 'Fría|Mundial'], ['historia', '11', 'Peronismo', 'peronismo', ''], ['historia', '11', 'Neolítico', '', 'neoliber'], ['historia', '11', 'Crisis de 2001', '2001', '1929'],
  ['historia', '8', 'Operativo Independencia', '', 'ndependencia'], ['historia', '11', 'Operativo Independencia', 'Terrorismo de Estado', 'hispanoamericanas'], ['historia', '9', 'Revolución Rusa', '', 'Identidad, memoria'],
  ['geografia', '8', 'Placas tectónicas', '', 'Mapa político|Población'], ['geografia', '9', 'Mercosur', 'MERCOSUR', ''], ['geografia', '9', 'Población y migraciones', 'Población argentina', 'Ambientes'], ['geografia', '9', 'Actividades económicas de Tucumán', 'Actividades económicas', ''],
  ['matematica', '8', 'Logaritmos', '', 'expresiones algebraicas'], ['matematica', '8', 'Teorema de Pitágoras', 'Pitágoras', 'Tales'], ['quimica', '9', 'Hidrocarburos', '', 'Tabla periódica'], ['quimica', '8', 'Estados de la materia', 'cinético', ''],
  ['lengua', '9', 'Teatro', 'Teatro', 'currículum'], ['etica', '8', 'Derechos del niño', 'niñas, niños', ''], ['fisica', '9', 'Leyes de Newton', 'Newton', '']];
/* materia, año, tema, con qué tiene que abrir y lo que no puede aparecer en ningún campo */
const INI = [
  ['historia', '8', 'Revolución de Mayo', 'Saavedra', 'Casa Histórica|pedazo de España'], ['historia', '12', 'Revolución de Mayo', 'Saavedra', 'Casa Histórica|pedazo de España'], ['historia', '12', 'Operativo Independencia', '261/75', 'Casa Histórica|1816|1810'], ['historia', '8', 'Operativo Independencia', '261/75', 'Casa Histórica|1816|1810'],
  ['historia', '11', 'Revolución Industrial', 'cinco y media', 'África|colonias|Manchester'], ['historia', '11', 'Revolución Industrial e imperialismo', 'África', ''], ['historia', '8', 'Independencia argentina', 'Casa Histórica', ''], ['historia', '9', 'Constitución de 1853', 'Santa Fe', 'derecho que se reclama'],
  ['etica', '8', 'Constitución Nacional', 'artículo 14', 'derecho que se reclama'], ['etica', '10', 'Derechos humanos', 'elige un derecho', 'derecho que se reclama'], ['etica', '8', 'Discriminación', 'ley 23.592', 'derecho que se reclama|por la ropa'], ['etica', '8', 'Derechos del niño', 'ley 26.061', 'derecho que se reclama|12 años'],
  ['biologia', '8', 'Chagas', 'vinchuca', '[Ll]as chagas|dengue'], ['biologia', '8', 'La enfermedad de Chagas', 'vinchuca', 'casos de dengue'], ['quimica', '11', 'Cambio climático', 'nafta', 'helada|pasto'], ['quimica', '8', 'Cambios de estado', 'helada', '']];
(async () => {
  const b = await chromium.launch();
  for (const [w, tema] of [[390, 'dark'], [1280, 'light'], [320, 'light']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:tema, bypassCSP:true, serviceWorkers:'block', deviceScaleFactor:process.env.V ? 2 : 1}), p = await x.newPage(), errs = [], de = s => `${w}: ${s}`;
    p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(8000);
    await p.goto('http://localhost:8803/index.html'); await p.waitForFunction(() => window.lpActualidad && window.lpPalabrasQR); await p.waitForTimeout(1500);
    const E = (f, a) => p.evaluate(f, a);
    await E(() => {
      $('btn-nueva') && $('btn-nueva').click(); state.example = false;
      window.sug = (m, a, t, modo) => {
        state.modo = modo; state.saberesSel = null; [['materia', m], ['anio', a], ['tema', t]].forEach(([k, v]) => { $(k).value = v; });
        const L = (CURRICULUM[m] || {})[a] || [], c = {materia:m, anio:a, tema:t, saberes:autoSaberes(L, t).map(i => L[i])}, s = sugerencias(c);
        return {s, nap:napAuto(c, s.contenidos || '')};
      };
    });
    if (w === 390) {
      const N = await E(L => L.map(([m, a, t, si, no]) => { const n = sug(m, a, t, 'clase').nap, propios = n.split('\n').filter(l => l && !/\(generales\)|Para toda el área/.test(l)); return (si ? new RegExp(si).test(propios.join('\n')) : !propios.length) && !(no && new RegExp(no).test(propios.join('\n'))) ? null : [m, a, t, propios]; }).filter(Boolean), NAP);
      ok(!N.length, `los ${NAP.length} temas citan solo los NAP que corresponden`, N);
      const I = await E(L => { const M = []; for (const [m, a, t, si, no] of L) for (const modo of ['clase', 'secuencia', 'proyecto']) { const {s} = sug(m, a, t, modo), ini = modo === 'clase' ? s.inicio : modo === 'secuencia' ? s.sc1_a : s.etapa1, todo = Object.entries(s).filter(([k, v]) => typeof v === 'string' && !/^an\d/.test(k)).map(q => q[1]).join('\n'); if (!new RegExp(si).test(ini)) M.push([t, modo, 'abre con', ini.slice(0, 160)]); if (no && new RegExp(no).test(todo)) M.push([t, modo, 'aparece', todo.match(new RegExp('.{0,60}(' + no + ').{0,40}'))[0]]); } return M; }, INI);
      ok(!I.length, `los ${INI.length} temas abren con una situación propia en clase, secuencia y proyecto`, I);
      ok(await E(() => { sug('biologia', '8', 'Chagas', 'clase'); return temaArt('Chagas') === 'el Chagas' && temaArt('Mal de Chagas') === 'el mal de Chagas'; }), 'se escribe «el Chagas»');
      /* una planificación guardada antes: sin la marca r300 */
      const G = await E(() => {
        const abrir = marca => { if (marca) state.leg300 = ''; const f = foto(); f.v = {...f.v, materia:'historia', anio:'8', tema:'Operativo Independencia'}; f.modo = 'clase'; f.edited = []; f.example = false; if (!marca) { delete f.r300; delete f.leg300; } aplicar(JSON.parse(JSON.stringify(f))); refresh(); return {ini:val('inicio'), nap:val('nap'), leg:state.leg300}; };
        const vieja = abrir(false), g = foto(); $('tema').value = 'Revolución de Mayo'; refresh(); const cambia = val('inicio'); aplicar(JSON.parse(JSON.stringify(g))); refresh();
        return {vieja, otra:val('inicio'), cambia, marca:!!g.r300 && !!g.leg300, nueva:abrir(true)};
      });
      ok(/Casa Histórica/.test(G.vieja.ini) && /Independencias/.test(G.vieja.nap), 'una planificación guardada antes queda como estaba', G.vieja); ok(G.marca && G.otra === G.vieja.ini, 'y también después de volver a guardarla y abrirla', G.otra);
      ok(/Saavedra/.test(G.cambia), 'si se le cambia el tema, toma lo nuevo', G.cambia); ok(/261\/75/.test(G.nueva.ini) && !G.nueva.leg, 'una guardada ahora abre con lo nuevo', G.nueva);
    }
    /* la pantalla: sin NAP del tema lo dice, y se elige de la lista */
    await E(() => { $('btn-nueva') && $('btn-nueva').click(); state.example = false; state.modo = 'clase'; [['materia', 'historia'], ['anio', '8'], ['tema', 'Neolítico']].forEach(([k, v]) => { $(k).value = v; $(k).dispatchEvent(new Event('input', {bubbles:true})); $(k).dispatchEvent(new Event('change', {bubbles:true})); }); refresh(); renderNap(); });
    const caja = await E(() => { const e = document.querySelector('.nap-todos').parentElement; e.id = e.id || 'caja-nap'; for (let d = e.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true; if (typeof lpIrPaso === 'function') { const f = e.closest('details[id]'); if (f) lpIrPaso(f.id, false); } return e.id; });
    ok(await E(() => /Ningún NAP de este año nombra tu tema/.test(document.querySelector('.nap-todos').parentElement.textContent) && !val('nap').trim()), de('avisa que ningún NAP nombra el tema'), await E(() => val('nap')));
    await p.locator(`#${caja} .nap-todos > summary`).click(); await p.locator(`#${caja} .nap-todos [data-nap]`).first().click();
    ok(await E(() => !!val('nap').trim() && /Elegidos a mano/.test(document.querySelector('.nap-todos').parentElement.textContent)), de('se puede elegir de la lista'));
    if (process.env.V) { await p.locator('#' + caja).scrollIntoViewIfNeeded(); await p.screenshot({path:`v300-${w}.png`}); }
    ok(await E(id => [...$(id).querySelectorAll('*')].every(e => e.scrollWidth <= e.clientWidth + 1 || getComputedStyle(e).display === 'inline'), caja), de('no se sale nada'));
    /* las barras fijas y el aviso tapan a medias lo que va pasando por debajo al desplazar, y axe lo mide recortado: se sueltan para medir la lista (las barras se revisan en accesibilidad.js) */
    await E(id => document.querySelectorAll('body *').forEach(e => { const q = getComputedStyle(e).position; if ((q === 'sticky' || q === 'fixed') && !$(id).contains(e) && !e.contains($(id))) e.style.setProperty('position', 'static', 'important'); }), caja);
    await E(AX + ';0'); const v = await E(async id => (await axe.run('#' + id, {runOnly:['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']})).violations.map(q => q.id), caja); ok(!v.length, de('accesibilidad'), v);
    ok(!errs.length, de('sin errores'), errs); await x.close();
  }
  await b.close(); console.log(mal ? `MAL: ${mal}` : 'TODO BIEN'); process.exit(mal ? 1 : 0);
})();
