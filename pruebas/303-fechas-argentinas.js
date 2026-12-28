// Fechas argentinas corregidas con documentos en la versión 303: no vuelven atrás, entran enteras y lo guardado antes no cambia.
const {chromium} = require('playwright');
let mal = 0; const ok = (c, m, d) => { console.log((c ? 'bien  ' : 'MAL   ') + m + (c || d == null ? '' : ' ' + JSON.stringify(d))); if (!c) mal++; };
(async () => {
  const b = await chromium.launch();
  for (const [w, tema] of [[390, 'dark'], [1280, 'light']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:tema, bypassCSP:true, serviceWorkers:'block', deviceScaleFactor:process.env.V ? 2 : 1}), p = await x.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(8000);
    await p.goto('http://localhost:8803/index.html'); await p.waitForFunction(() => window.lpActualidad && window.lpPalabrasQR); await p.waitForTimeout(1200);
    const E = (g, a) => p.evaluate(g, a);
    const H = await E(() => Object.fromEntries(HIS_TEMAS.map(t => { const n = document.createElement('div'); n.innerHTML = hisLinea(t); const s = n.textContent.replace(/\s+/g, ''); return [t.id, {f:t.fechas.map(z => z.join(' ')).join('. '), s:t.sint.map(z => z.join(' ')).join(' '), corta:t.fechas.filter(z => !s.includes(z[1].replace(/\s+/g, ''))).map(z => z[1])}]; })));
    ok(Object.values(H).every(t => !t.corta.length), 'todas las líneas de tiempo muestran cada hecho entero', Object.entries(H).filter(z => z[1].corta.length).map(z => [z[0], z[1].corta]));
    ok(/1810 Primera Junta y, en diciembre, Junta Grande\. 1811 Primer Triunvirato/.test(H.mayo.f), 'la Junta Grande es de diciembre de 1810', H.mayo.f);
    ok(/creado en mayo de 1946/.test(H.peronismo.s) && !/creó el IAPI/.test(H.peronismo.s) && /En 1945 se extendieron por decreto las vacaciones pagas/.test(H.peronismo.s), 'el IAPI, las vacaciones y el aguinaldo son anteriores a la presidencia', H.peronismo.s);
    ok(/1951 Las mujeres votan en una elección nacional/.test(H.peronismo.f) && /1973 Regreso definitivo de Perón/.test(H.prosc.f), 'el voto de 1951 y el regreso de 1973');
    /* las dos figuras: los rótulos no se pisan ni se salen */
    const G = await E(() => ['his145-memoria', 'et146-constitucion'].map(id => { const s = [...FIG145, ...FIG146].find(z => z.id === id).svg(), d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:800px;z-index:99999;background:#fff'; d.innerHTML = s; document.body.append(d);
      const T = [...d.querySelectorAll('text')].map(t => [t.textContent, t.getBBox()]).filter(z => z[0].trim()), M = [];
      T.forEach(([a, r], i) => { if (r.x < 0 || r.x + r.width > 800) M.push(a); T.slice(i + 1).forEach(([c, q]) => { if (r.x < q.x + q.width && q.x < r.x + r.width && r.y + 3 < q.y + q.height - 3 && q.y + 3 < r.y + r.height - 3) M.push([a, c]); }); });
      const o = [d.textContent.replace(/\s+/g, ' '), M, s]; d.remove(); return o; }).map(z => z), 0).catch(async e => { console.log(String(e).slice(0, 200)); return null; });
    ok(G && !G[0][1].length && /2005/.test(G[0][0]) && /primeras ?sentencias/.test(G[0][0]) && !/se reabren|cuarenta/.test(G[0][0]), 'los juicios: 2005 la Corte y 2006 las primeras sentencias', G && G[0].slice(0, 2));
    ok(G && !G[1][1].length && /1949/.test(G[1][0]) && /derogada en 1956/.test(G[1][0]), 'la reforma de 1949 figura, derogada en 1956', G && G[1].slice(0, 2));
    if (process.env.V && w === 1280 && G) for (const [i, z] of G.entries()) { const q = await x.newPage(); await q.setContent(`<body style="margin:0">${z[2].includes('<svg') ? z[2] : `<svg viewBox="0 0 800 500">${z[2]}</svg>`}`); await q.screenshot({path:`${process.env.V}/303-fig${i}.png`}); await q.close(); }
    if (w === 390) {
      const R = await E(() => {
        const abrir = L => { state.leg301 = state.leg302 = state.leg303 = ''; const g = foto(); g.v = {...g.v, materia:'historia', anio:'11', tema:'Argentina entre 1916 y 1955'}; g.modo = 'clase'; g.edited = {}; g.example = false; L.forEach(n => { delete g['r' + n]; delete g['leg' + n]; }); aplicar(JSON.parse(JSON.stringify(g))); refresh(); return JSON.stringify(foto().v); };
        $('btn-nueva') && $('btn-nueva').click(); const vieja = abrir([303]); aplicar(JSON.parse(JSON.stringify(foto()))); refresh(); const otra = JSON.stringify(foto().v), muy = abrir([301, 302, 303]), nueva = abrir([]);
        return [vieja, otra, nueva, muy].map(t => (t.match(/votaron por primera vez en [^.]*/) || [''])[0]);
      });
      ok(R[0] === 'votaron por primera vez en 1951' && R[1] === R[0] && R[3] === R[0], 'una planificación guardada antes conserva su texto', R); ok(/en una elección nacional en 1951/.test(R[2]), 'una nueva lleva el corregido', R);
    }
    ok(!errs.length, `${w}: sin errores`, errs); await x.close();
  }
  await b.close(); console.log(mal ? `HAY ${mal} FALLAS` : 'TODO BIEN');
})();
