// Lo que vuelve de la IA se revisa antes de sumarlo, los pedidos llevan la edad del año, «Contame qué pasa» vacío y el mapa mental al cerrarlo.
const {chromium} = require('playwright');
let mal = 0; const ok = (c, m, d) => { console.log((c ? 'bien  ' : 'MAL   ') + m + (c || d == null ? '' : ' ' + JSON.stringify(d))); if (!c) mal++; };
/* cuentas que dan, que no dan y que no hay que tocar (ante la duda, no se dice nada) */
const BIEN = ['7 · 8 = 56', 'La cuenta es 100 / 4 = 25.', 'v = d / t = 100 m / 20 s = 5 m/s', '1.500 · 2 = 3.000', '10/3 = 3,33', '2/3 ≈ 0,67', '90 km/h = 25 m/s', 'F = 2 kg · 3 m/s² = 6 N', '25/50 = 50 %', '√(9 + 16) = 5', '100 : 4 = 25', '3 x 4 = 12', '10 · 5 = 50 N', '2 · 10³ = 2000', '$\\frac{100}{4} = 25$', '25 °C = 298 K', '20 % · 50 = 10', '1816 − 1810 = 6 años'];
const MAL = ['7 · 8 = 54', 'v = 100 m / 20 s = 6 m/s', '90 km/h = 30 m/s', '√81 = 8', '10/4 = 2', '1.500 · 2 = 4.000', '25/50 = 40 %', '3 · 4 = 12, entonces 12 + 1 = 14', '1000 + 3 = 1004', '$2 \\cdot 3 = 7$'];
const NADA = ['x + 3 = 10', '2 · v = 10', 'y = 2x + 1', 'sen(30°) = 0,5', 'la raíz de 16 = 4', 'el doble de 4 + 2 = 12', '7:30 + 1:20 = 8:50', 'f(2) = 7', '2 kg = 10', 'v/2 · 3 = 9', '3 + 4 = 7 mil', '1/2 m v² = 9', '2 docenas + 1 = 25', '5x = 10', '20 °C + 5 °C = 40 °C'];
const PEGAR = `1. ¿Cuánto es 7 · 8?
a) 54
b) 56
c) 48
Respuesta: a
Explicación: 7 · 8 = 54

2. ¿Qué unidad mide la fuerza?
a) Joule
b) Newton
c) newton
Respuesta: b
Explicación: la correcta es c, porque lleva el nombre de Newton

3. ¿Cuál es un gas?
a) Oxígeno
b) Hierro

4. El agua hierve a 100 °C al nivel del mar.
Respuesta: V
Explicación: a una atmósfera de presión

5. La velocidad es una fuerza: 2 + 2 = 5.
Respuesta: F

6. Explicá qué es la inercia <img src=x onerror="window.colado=1">
Respuesta: la tendencia a seguir igual`;
(async () => {
  const b = await chromium.launch();
  for (const [w, tema] of [[320, 'light'], [390, 'dark'], [1280, 'light'], [1280, 'dark']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:tema, bypassCSP:true, serviceWorkers:'block', deviceScaleFactor:process.env.V ? 2 : 1}), p = await x.newPage(), errs = [], de = s => `${w} ${tema}: ${s}`;
    p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(8000);
    await p.goto('http://localhost:8803/index.html'); await p.waitForFunction(() => window.lpActualidad && window.lpPalabrasQR && window.lpRevisarCuentas); await p.waitForTimeout(1200);
    const E = (g, a) => p.evaluate(g, a);
    if (w === 390) {
      const C = await E(async L => { const o = []; for (const t of L) { const r = await lpRevisarCuentas(t); o.push(r.mal.length ? 'mal' : r.bien ? 'bien' : 'nada'); } return o; }, [...BIEN, ...MAL, ...NADA]);
      const D = [...BIEN.map(t => [t, 'bien']), ...MAL.map(t => [t, 'mal']), ...NADA.map(t => [t, 'nada'])].filter((z, i) => z[1] !== C[i]).map((z, i) => z);
      ok(!D.length, `las ${C.length} cuentas de ejemplo`, D);
      /* los pedidos a la IA */
      const P = await E(() => { $('btn-nueva') && $('btn-nueva').click(); state.example = false; const R = {};
        for (const a of ['7', '12', '']) { [['materia', 'historia'], ['anio', a], ['tema', 'Tema de prueba']].forEach(([k, v]) => { $(k).value = v; $(k).dispatchEvent(new Event('input', {bubbles:true})); $(k).dispatchEvent(new Event('change', {bubbles:true})); });
          R[a] = ['preguntas','ficha','adaptar','devolucion','secuencia','rubrica','niveles','diapositivas','disparador','ejemplos','errores','vocabulario','tablero'].map(k => { lpPedidosIA(k); const d = [...document.querySelectorAll('dialog[open]')].pop(); return [...d.querySelectorAll('textarea')].map(t => t.value).join('\n') + d.textContent; }); document.querySelectorAll('dialog[open]').forEach(d => d.close()); } return R; });
      ok(P['12'].every(t => /Ciclo Orientado/.test(t) && /17 a 18 años/.test(t) && !/12 a 15|Ciclo Básico\)/.test(t)), 'los trece pedidos de 6.º dicen Ciclo Orientado y 17 a 18 años');
      ok(P['7'].every(t => /\(Ciclo Básico\)/.test(t) && /12 a 13 años/.test(t)), 'los de 1.º, Ciclo Básico y 12 a 13'); ok(P[''].every(t => /estudiantes de secundaria/.test(t) && !/undefined|\d\d a \d\d años/.test(t)), 'y sin año no inventan la edad');
      ok(await E(() => /17 a 18/.test((() => { const a = $('anio').value; $('anio').value = '12'; const t = promptImagen('figura', '', ''); $('anio').value = a; return t; })())), 'el pedido de una imagen usa la misma edad');
      /* «Contame qué pasa» */
      const Q = await E(() => { const d = document.createElement('div'); d.innerHTML = htmlContame('zz'); document.body.append(d); bindContame(d); const b = d.querySelector('[data-ct=buscar]'), s = () => d.querySelector('.ct-out').textContent; b.click(); const v = s(), f = document.activeElement.id; d.querySelector('textarea').value = 'Dos alumnos se pelearon en el recreo'; b.click(); const l = s(); d.remove(); return [v, f, l]; });
      ok(/Escribí qué pasa/.test(Q[0]) && Q[1] === 'zz-in', '«Buscar ayuda» vacío lo dice y lleva al cuadro', Q); ok(Q[2].length > 60 && !/Escribí qué pasa/.test(Q[2]), 'y con texto sigue buscando');
      /* el mapa mental, cerrado en distintos momentos */
      for (const ms of [0, 5, 20, 60, 150]) { await E(() => { lpMapaMental(); const t = $('lp-mm-txt'); t.value = 'A\n  B\nC\n  D'; t.dispatchEvent(new Event('input', {bubbles:true})); document.querySelector('[data-lpmm=armar]').click(); }); await p.waitForTimeout(ms); await E(() => document.querySelector('#lp-mm [data-lpmm=cerrar]').click()); await p.waitForTimeout(500); }
      ok(!errs.length, 'cerrar el mapa mental mientras se dibuja no deja errores', errs);
      await E(() => { lpMapaMental(); document.querySelector('[data-lpmm=armar]').click(); }); await p.waitForTimeout(900);
      ok(await E(() => { const g = document.querySelector('#lp-mm-svg g'), r = g && g.getBoundingClientRect(); return !!r && r.width > 40 && document.querySelectorAll('#lp-mm-svg .markmap-node').length === 5; }), 'y después se arma entero'); await E(() => $('lp-mm').close());
      /* las palabras de los juegos */
      await E(() => lpSopaCrucigrama()); await p.waitForSelector('#lp-sc .lp-pia', {state:'attached'});
      const W = await E(() => { const t = $('lp-sc-pal'); if (!t) return null; const D = new DataTransfer(); D.setData('text/plain', '1. **Inercia**: tendencia a seguir igual\n2. Inercia: otra\n3. Fuerza: es una fuerza\n4. Masa'); t.focus(); t.dispatchEvent(new ClipboardEvent('paste', {clipboardData:D, bubbles:true, cancelable:true})); const n = t.closest('dialog').querySelector('.lp-pia-nota').textContent; t.closest('dialog').close(); return n; });
      ok(W && /Una no tiene pista/.test(W) && /repetida «Inercia»/.test(W) && /pista de «Fuerza»/.test(W), 'las palabras pegadas avisan lo que conviene mirar', W);
    }
    /* pegar preguntas */
    await E(() => { guardarLista(PREG_KEY, [{id:'vieja', tipo:'des', e:'La de antes', op:[], ok:'', pts:'2', tema:'', materia:'fisica'}]); PRUEBA.sel = []; abrirDialogo($('lp-pqa').closest('dialog').id); renderPreg(); $('lp-pqa').open = true; document.querySelector('#lp-pqa [data-pqa=pegar]').click(); });
    await p.fill('#lp-pqa-txt', PEGAR + '\n\n7. La de antes'); await p.waitForFunction(() => /comprobó/.test($('lp-pqa-ctrl').textContent));
    const V = () => E(() => [...document.querySelectorAll('#lp-pqa-rev>li')].map(l => { const c = l.querySelector('[type=checkbox]'); return [c.checked, c.disabled, [...l.querySelectorAll('.lp-rev-a li')].map(a => a.textContent).join(' ')]; }));
    let R = await V();
    ok(R.length === 7 && !R[0][0] && R[0][2] === 'La cuenta «7 · 8 = 54» no da: el resultado es 56.', de('la cuenta mal hecha queda avisada y sin marcar'), R);
    ok(/b y c son iguales/.test(R[1][2]) && /habla de la opción c/.test(R[1][2]) && !R[1][0], de('las opciones repetidas y la explicación que contradice'), R[1]);
    ok(R[2][1] && /Falta la respuesta/.test(R[2][2]), de('la que no trae respuesta no se puede sumar'), R[2]); ok(R[3][0] && !R[3][2] && R[4][0] && !R[4][2] && R[5][0], de('las que están bien vienen marcadas, también una afirmación falsa'), R.slice(3, 6));
    ok(R[6][1] && /Ya está en tu banco/.test(R[6][2]), de('la que ya está no se repite')); ok(await E(() => !window.colado && !document.querySelector('#lp-pqa-rev img') && /No sabe si lo que dicen es correcto/.test($('lp-pqa-ctrl').textContent)), de('lo pegado no se ejecuta y se dice qué no se controla'));
    const F = await E(() => { const d = $('lp-pqa').closest('dialog'), S = [...document.querySelectorAll('#lp-pqa-rev label')]; return {ancho:document.documentElement.scrollWidth - innerWidth, dlg:d.scrollWidth - d.clientWidth, chicos:S.filter(l => l.getBoundingClientRect().height < 28).length, juntas:[...document.querySelectorAll('#lp-pqa-rev fieldset')].filter(f => { const y = [...f.querySelectorAll('label')].map(l => Math.round(l.getBoundingClientRect().top)); return new Set(y).size !== y.length; }).length, sale:S.filter(l => l.getBoundingClientRect().right > d.getBoundingClientRect().right).length, color:getComputedStyle(document.querySelector('.lp-rev-a')).color, fondo:getComputedStyle(document.querySelector('.lp-rev-a')).backgroundColor}; });
    ok(F.ancho <= 0 && F.dlg <= 1 && !F.chicos && !F.juntas && !F.sale && F.color !== F.fondo, de('entra en la pantalla'), F);
    if (process.env.V) { await E(() => $('lp-pqa-rev').scrollIntoView()); await p.waitForTimeout(300); await p.screenshot({path:`${process.env.V}/303-${w}-${tema}.png`}); await E(() => $('lp-pqa-ctrl').scrollIntoView({block:'end'})); await p.waitForTimeout(200); await p.screenshot({path:`${process.env.V}/303-${w}-${tema}-b.png`}); }
    /* con teclado: elegir la respuesta que faltaba, sin perder el foco */
    await p.focus('[data-rev="2"] input[type=radio]'); await p.keyboard.press('Space'); await p.waitForTimeout(500); R = await V();
    ok(R[2][0] && !R[2][1] && !R[2][2] && await E(() => document.activeElement.name === 'lp-rev-2'), de('al elegir la respuesta se puede sumar'), R[2]);
    ok(await E(() => document.querySelector('#lp-pqa [data-pqa=sumar]').textContent) === 'Sumar 4 al banco', de('el botón dice cuántas'));
    await p.click('#lp-pqa [data-pqa=sumar]');
    const S = await E(() => ({l:leerLista(PREG_KEY, []), sel:PRUEBA.sel.length, txt:$('lp-pqa-txt').value})), g = t => S.l.find(q => q.e.startsWith(t));
    ok(S.l.length === 5 && S.sel === 4 && g('La de antes').pts === '2' && g('¿Cuál es un gas').ok === 0 && g('El agua').ok === 'V' && g('Explicá').r === 'la tendencia a seguir igual' && S.l.every(q => !('ya' in q) && !('cta' in q) && !('rt' in q)), de('se suman solo las elegidas y el banco conserva lo que tenía'), S);
    ok(/Cuánto es 7/.test(S.txt) && /unidad mide/.test(S.txt) && !/hierve|La de antes/.test(S.txt), de('lo que no se sumó queda para corregir'), S.txt);
    await E(() => { const t = $('lp-pqa-txt'); t.value = t.value.replace('Respuesta: a', 'Respuesta: b').replace('= 54', '= 56'); t.dispatchEvent(new Event('input', {bubbles:true})); }); await p.waitForTimeout(700); R = await V(); ok(R[0][0] && !R[0][2], de('al corregir el texto, el aviso se va'), R);
    await E(() => { const b = [...document.querySelectorAll('.toast button,#toast button')].find(z => /Deshacer/.test(z.textContent)); b && b.click(); }); ok(await E(() => leerLista(PREG_KEY, []).length === 1 && /hierve/.test($('lp-pqa-txt').value)), de('«Deshacer» deja el banco y el cuadro como estaban'));
    ok(!errs.length, de('sin errores'), errs); await x.close();
  }
  await b.close(); console.log(mal ? `HAY ${mal} FALLAS` : 'TODO BIEN');
})();
