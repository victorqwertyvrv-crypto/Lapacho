// Escenas y líneas de tiempo de Historia: los datos corregidos con fuentes en la versión 302 no vuelven atrás y lo guardado antes no cambia.
const {chromium} = require('playwright');
let mal = 0; const ok = (c, m, d) => { console.log((c ? 'bien  ' : 'MAL   ') + m + (c || d == null ? '' : ' ' + JSON.stringify(d))); if (!c) mal++; };
/* tema, lo que tiene que decir alguna de sus imágenes, lo que ninguna puede decir */
const T = [
  ['Éxodo Jujeño', 'por orden de Belgrano|360 ?\\|? ?km|Dos versiones', 'queda vacía|queman|No dejaron nada|participó todo el pueblo|300 \\| km'],
  ['Batalla de Tucumán', 'Campo de las Carreras', 'v-70" stroke'],
  ['Cruce de los Andes', '1\\.550 eran ex esclavos', 'liberó a|Participó todo el pueblo|más de 5\\.000'],
  ['Crisis azucarera y cierre de ingenios', '1966', '1966 \\| Cierran 11']];
(async () => {
  const b = await chromium.launch();
  for (const [w, tema] of [[390, 'dark'], [1280, 'light']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:tema, bypassCSP:true, serviceWorkers:'block', deviceScaleFactor:process.env.V ? 2 : 1}), p = await x.newPage(), errs = [], de = s => `${w}: ${s}`;
    p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(8000);
    await p.goto('http://localhost:8803/index.html'); await p.waitForFunction(() => window.lpActualidad && window.lpPalabrasQR); await p.waitForTimeout(1500);
    const E = (g, a) => p.evaluate(g, a);
    await E(() => {
      $('btn-nueva') && $('btn-nueva').click(); state.example = false; state.modo = 'clase';
      window.poner = (m, a, t) => { [['materia', m], ['anio', a], ['tema', t]].forEach(([k, v]) => { $(k).value = v; $(k).dispatchEvent(new Event('input', {bubbles:true})); $(k).dispatchEvent(new Event('change', {bubbles:true})); }); refresh(); };
      window.dib = (e, N) => IX_ESCENAS[e].dib(N);
    });
    if (w === 390) {
      const N = await E(L => { const M = []; for (const [t, si, no] of L) { poner('historia', '9', t); let todo = '';
        for (const q of ['ilustracion', 'esquema', 'mapa', 'linea', 'infografia', 'lamina']) { const S = ixDefecto(q), R = ixArmar(S); todo += JSON.stringify(S) + R.svg; if (/NaN|undefined/.test(R.svg)) M.push([t, q, 'dibujo roto']); }
        if (!new RegExp(si).test(todo)) M.push([t, 'falta lo nuevo']); const z = todo.match(new RegExp('.{0,60}(' + no + ').{0,40}')); if (z) M.push([t, z[0]]); } return M; }, T);
      ok(!N.length, 'las seis imágenes de cada tema corregido', N);
      const D = await E(() => ['exodo', 'batallatucuman', 'cruceandes', 'cierreingenios', 'ingenio'].map(k => [k, dib(k, true)]));
      const d = Object.fromEntries(D); ok(!/queman|vacía|no dejan/.test(d.exodo) && /bando/.test(d.exodo), 'el Éxodo se dibuja sin fuego ni casas quemadas');
      ok(!/v-70" stroke/.test(d.batallatucuman) && /Belgrano/.test(d.batallatucuman), 'la batalla se dibuja sin banderas'); ok(/5\.200/.test(d.cruceandes), 'el Cruce dice cuántos hombres fueron');
      ok(await E(() => { const q = IX_TEMAS.find(t => t.e === 'ingenio').tiempo; return /1968 \| Ya son once/.test(q) && !/Cierran 11/.test(q); }), 'los cierres de ingenios van de 1966 a 1968');
      /* las líneas de tiempo muestran el texto entero, aunque el hecho lleve varios renglones */
      const F = await E(() => HIS_TEMAS.filter(t => ['agro', 'ingenios', 'reciente'].includes(t.id)).map(t => { const n = document.createElement('div'); n.innerHTML = hisLinea(t); const s = n.textContent.replace(/\s+/g, ''); return [t.id, t.fechas.filter(([, h]) => !s.includes(h.replace(/\s+/g, ''))).map(z => z[1]), t.fechas.map(z => z.join(' ')).join('. ')]; }));
      ok(F.length === 3 && F.every(z => !z[1].length), 'las tres líneas de tiempo muestran cada hecho completo', F.map(z => z.slice(0, 2)));
      ok(/1914 3 de cada 10/.test(F.map(z => z[2]).join()) && /1969 Bella Vista: huelga/.test(F.map(z => z[2]).join()) && /2005 La Corte declara inconstitucionales/.test(F.map(z => z[2]).join()) && !/Corte anula|Un tercio de|Ocupación del ingenio/.test(JSON.stringify(F)), 'y las fechas corregidas');
      ok(await E(() => { const s = FIG_TEMA.concat(typeof FIG146 !== 'undefined' ? FIG146 : []).find(z => z.id === 'eco153-modelos'); return !s || /1966-1968/.test(s.svg()); }), 'la figura de modelos económicos también');
      /* lo guardado hasta la 301 conserva su pregunta y sus imágenes */
      const G = await E(() => {
        const base = vieja => { const g = foto(); g.v = {...g.v, materia:'historia', anio:'9', tema:'Éxodo Jujeño'}; g.modo = 'clase'; g.edited = {}; g.example = false; if (vieja) { delete g.r302; delete g.leg302; } return JSON.parse(JSON.stringify(g)); };
        const preg = () => sugerenciasV111({materia:'historia', anio:'9', tema:'Éxodo Jujeño', saberes:[]}).pregunta_g;
        const v = base(true); v.images = [{id:'im1', kind:'dibujo', src:'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg"><text>Jujuy queda vacía</text></svg>'), w:800, h:500, caption:'La de antes', momento:'desarrollo', spec:{tipo:'ilustracion', escena:'exodo', situacion:'texto de antes'}}];
        aplicar(v); refresh(); const vieja = preg(), im = state.images[0], f2 = JSON.parse(JSON.stringify(foto())); aplicar(f2); refresh(); const otra = preg();
        aplicar(base(false)); state.leg302 = ''; refresh(); return {vieja, otra, src:im && im.src === v.images[0].src, sit:im && im.spec.situacion, nueva:preg()};
      });
      ok(/no dejó nada/.test(G.vieja) && G.otra === G.vieja, 'una planificación guardada antes conserva su pregunta', G); ok(G.src && G.sit === 'texto de antes', 'y sus imágenes', G); ok(/ordenó/.test(G.nueva), 'una nueva lleva la pregunta corregida', G.nueva);
    }
    /* en la pantalla */
    await E(() => { poner('historia', '9', 'Éxodo Jujeño'); }); await p.waitForTimeout(500);
    ok(await E(() => document.documentElement.scrollWidth <= innerWidth + 1), de('la pantalla no se sale a los costados'));
    if (process.env.V && w === 390) {
      const h = await E(() => { const L = []; for (const t of ['Éxodo Jujeño', 'Batalla de Tucumán', 'Cruce de los Andes']) { poner('historia', '9', t); L.push(ixArmar({...ixDefecto('ilustracion'), notas:true}).svg); if (t !== 'Batalla de Tucumán') L.push(ixArmar(ixDefecto('lamina')).svg); if (t !== 'Batalla de Tucumán') L.push(ixArmar(ixDefecto('infografia')).svg); } HIS_TEMAS.filter(t => ['agro', 'ingenios', 'reciente'].includes(t.id)).forEach(t => L.push(ftSvg ? hisLinea(t) : '')); L.push(FIG_TEMA.find(z => z.id === 'eco153-modelos') ? FIG_TEMA.find(z => z.id === 'eco153-modelos').svg() : ''); return L; });
      const q = await x.newPage(); await q.setViewportSize({width:1500, height:900}); await q.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(3,490px);gap:10px;align-items:start">' + h.map(s => `<img width="490" src="data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}">`).join('')); await q.waitForTimeout(400); await q.screenshot({path:`${process.env.V}/v302-figuras.png`, fullPage:true}); await q.close();
    }
    if (process.env.V) await p.screenshot({path:`${process.env.V}/v302-${w}.png`});
    ok(!errs.length, de('sin errores'), errs); await x.close();
  }
  await b.close(); console.log(mal ? `MAL: ${mal}` : 'TODO BIEN'); process.exit(mal ? 1 : 0);
})();
