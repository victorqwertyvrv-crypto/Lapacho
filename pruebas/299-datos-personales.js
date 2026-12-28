// Los datos personales no salen de Lapacho: qué se saca, qué se pregunta y qué queda, y los recorridos que copian o mandan algo.
// Todos los nombres, documentos, teléfonos y direcciones son inventados.
const {chromium} = require('playwright'), fs = require('fs'), AX = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
let mal = 0; const ok = (c, m, d) => { console.log((c ? 'bien  ' : 'MAL   ') + m + (c || d == null ? '' : ' ' + JSON.stringify(d))); if (!c) mal++; };
const LISTA = ['González Pérez, María Belén', 'Luna, Sol', 'Paz, Bruno', 'de la Cruz, Juan Ignacio', 'Ñañez, José', 'Vega Nicolás', 'Flores, Rosa', 'Li, Ana', "D'Angelo, Tomás", 'Peña, Martín'];
/* texto y lo que no tiene que quedar, tal como sale si el docente no destilda nada */
const SACA = [
  ['González Pérez, María Belén', 'María|González'], ['María Belén González Pérez faltó', 'María|Belén|González|Pérez'], ['María González faltó', 'María|González'], ['Belén González faltó', 'Belén|González'],
  ['Maria Belen Gonzalez Perez', 'Maria|Gonzalez'], ['GONZALEZ PEREZ MARIA BELEN', 'GONZ|MARIA'], ['bruno paz faltó', 'bruno|paz'], ['Bruno  Paz faltó', 'Bruno|Paz'], ['con Bruno\nPaz hoy', 'Bruno|Paz'], ['Mari\u0301a Gonza\u0301lez', 'Gonz'],
  ['Bruno necesita tiempo', 'Bruno'], ['González entregó tarde', 'González'], ['Brunito necesita ayuda', 'Brunito'], ['B. Paz faltó', 'Paz'], ['Bruno P. faltó', 'Bruno|P\\.'], ['Juan de la Cruz faltó', 'Juan|Cruz'], ['Jose Nañez faltó', 'Jose'],
  ['Tomás D’Angelo faltó', 'Tomás|Angelo'], ['Ana Li faltó', 'Ana|Li '], ['Trabajan Bruno, Rosa y Tomás', 'Bruno|Rosa|Tomás'], ['Nico no vino', 'Nico'],
  ['DNI 45.123.456', '45'], ['DNI: 45 123 456', '45'], ['CUIL 27-45123456-3', '45123456'], ['27451234563', '2745'], ['alguien@ejemplo.com', 'ejemplo'],
  ['cel 381 555 0101', '555'], ['3815550101', '555'], ['cel 0381 15 555 0101', '555'], ['+54 9 381 555 0101', '555'], ['(0381) 15-5550101', '555'], ['cel 11 5555 0101', '5555'], ['3865 550101', '5501'],
  ['Vive en calle San Martín 1234', '1234'], ['Domicilio: Av. Roca 550, 2.º B', '550'], ['Nació el 12/03/2011', '2011'], ['nacida el 3 de mayo de 2010', '2010'], ['Instagram @brunito11', 'brunito'],
  ['tiene TEA', 'TEA'], ['Bruno Paz: autismo', 'autismo'], ['es autista', 'autista'], ['atraviesa una depresión', 'depresión'], ['tiene ansiedad y ataques de pánico', 'ansiedad'], ['es diabético', 'diabético'], ['está embarazada', 'embarazada'], ['tiene PPI', 'PPI'], ['un alumno con asma', 'asma'], ['se autolesiona', 'autolesiona'], ['sufre violencia en la casa', 'violencia'],
  ['https://wa.me/5493815550101', '555'], ['https://ejemplo.com/f?correo=alguien@ejemplo.org', 'alguien'], ['https://ejemplo.com/tareas/Bruno_Paz', 'Bruno'], ['Bruno Paz faltó.\nAsma desde chico.', 'Asma'], ['Bruno Paz\nmedicación diaria', 'medicación'],
  ['11 5555 0101', '5555'], ['351 555 0101', '555'], ['(0385) 155550101', '555'], ['2964 15 550101', '5501'], ['documento de la madre: 9.123.456', '9\\.123'], ['9.123.456', '9\\.123'], ['555-0101', '555'],
  ['Vive en calle González 1234', 'González|1234'], ['Vive en calle Bruno Paz 1234', 'Bruno|1234'], ['calle Bruno Paz 1234', 'Bruno|1234'], ['bruno.gonzalez@ejemplo.com', 'bruno|gonz|ejemplo'], ['Instagram @bruno.paz', 'bruno|paz'], ['Bruno tiene síndrome de González', 'Bruno|síndrome|González'],
  ['https://web.whatsapp.com/send?text=hola&phone=%2B5493815550101', '555'], ['https://wa.me/+5493815550101', '555'], ['https://ejemplo.com/?dni=45123456', '45123'], ['https://ejemplo.com/?tel=3815550101', '555'], ['https://ejemplo.com/ficha/Rosa', 'Rosa'],
  ['https://ejemplo.com/?tel=%2B5493815550101', '555'], ['https://ejemplo.com/Mar%C3%ADa%20Gonz%C3%A1lez', 'Mar|Gonz'], ['https://ejemplo.com/?n=Mar%25C3%25ADa+Gonz%25C3%25A1lez', 'Mar|Gonz'], ['https://ejemplo.com/?q=vive%20en%20calle%20Falsa%20123', 'Falsa'],
  ['https://t.me/%2B5493815550101', '555'], ['https://t.me/+5493815550101', '555'], ['https://t.me/%252B5493815550101', '555'], ['HTTPS://EJEMPLO.COM/Mar%C3%ADa%20Gonz%C3%A1lez', 'Gonz'], ['www.ejemplo.com/Mar%C3%ADa_Gonz%C3%A1lez', 'Gonz'], ['ejemplo.com/Gonz%C3%A1lez%20P%C3%A9rez', 'Gonz'], ['ejemplo.com/?n=Mar%EDa%20Gonz%E1lez', 'Gonz'],
  ['Bruno tiene asma%20leve', 'asma'], ['El registro 45.123.456%20', '45'], ['Bruno Paz: https://ejemplo.com/asma', '/asma'],
  ['https://ejemplo.com/?nacimiento=12/03/2011', '2011'], ['https://ejemplo.com/?instagram=@brunito11', 'brunito'], ['Vive en calle Falsa 1234 https://ejemplo.com/mapa', 'Falsa|1234']];
/* textos de clase: ni se cambian ni se preguntan */
const QUEDA = ['Un 20%50 y 35 % de humedad', 'https://es.wikipedia.org/wiki/Segunda_ley_de_la_termodin%C3%A1mica', 'La velocidad de la luz es 300.000.000 m/s', 'Tucumán tiene 1.731.820 habitantes', 'La distancia es de 1500000 m', 'La Tierra está a 150.000.000 km del Sol', 'G = 66743000', 'Presión: 101325 Pa', 'La rosa tiene flores y espinas', 'La luna gira y la paz dura',
  'Discapacidad visual y lentes: la óptica de los anteojos', 'La ceguera al color y los conos', 'El síndrome de Down es una trisomía del par 21', 'La diabetes es una enfermedad del metabolismo', 'El teléfono de emergencia es el 107', 'Línea 0800-222-1717', 'El sistema neurológico',
  'La campaña de San Martín', 'El 9 de Julio de 1816', 'Medición: 1500 2000 2500', 'ISBN 978-950-12-3456-7', 'https://www.educ.ar/recursos/45123456', 'https://es.wikipedia.org/wiki/Le%C3%ADes_de_Newton?a=1+2', 'El jaguar vive en la selva', 'el Sol y la Luna', 'Me da pena', 'Tel. y fax'];
/* pueden ser una persona o no: se preguntan */
const DUDA = ['Medición: 3812 1500 2000', 'El dato es 1.234.567', 'El tratado de Paz', 'Rosa trajo la tarea', 'La obra de Bruno Latour', 'La presidencia de Nicolás Avellaneda', 'Las personas con diabetes', 'El registro 45.123.456', 'Escribir a @algun_usuario'];
(async () => {
  const b = await chromium.launch();
  for (const [w, tema] of [[390, 'dark'], [1280, 'light'], [320, 'light']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:tema, bypassCSP:true, serviceWorkers:'block', deviceScaleFactor:process.env.V ? 2 : 1}), p = await x.newPage(), errs = [], de = m => `${w} px, ${tema === 'dark' ? 'oscuro' : 'claro'}: ${m}`;
    p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(8000);
    await p.addInitScript(() => { window.COP = []; window.ABR = []; Object.defineProperty(navigator, 'clipboard', {value:{writeText:async t => { COP.push(t); }}}); window.open = u => { ABR.push(u); return null; }; });
    await p.goto('http://localhost:8803/index.html'); await p.waitForFunction(() => window.lpPedidosIA && window.lpPalabrasQR); await p.waitForTimeout(1500);
    const E = (f, a) => p.evaluate(f, a), W = t => p.waitForTimeout(t);
    await E(L => { const c = cursoNuevo({curso:'2.º A', materia:'fisica', anio:'9', ciclo:'2026', escuela:'Escuela Inventada', docente:'', alumnos:L}); cdatos().cursos.push(c); c.alumnos.find(a => /Peña/.test(a.n)).baja = 1; cguardar(); cmpBaseUrl = () => 'https://ejemplo.org/';
      window.poner = (id, v) => { const e = $(id); e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); }; }, LISTA);
    if (w === 390) {
      const R = await E(([S, Q, D]) => ({s:S.map(([t, re]) => { const r = iaAnonimizar(t).texto; return new RegExp(re).test(r) ? [t, r] : null; }).filter(Boolean), q:Q.map(t => { const r = iaAnonimizar(t); return r.texto !== t || r.dudas.length ? [t, r.texto] : null; }).filter(Boolean), d:D.filter(t => iaAnonimizar(t).dudas.length !== 1)}), [SACA, QUEDA, DUDA]);
      ok(!R.s.length, `se sacan los ${SACA.length} datos personales`, R.s); ok(!R.q.length, `los ${QUEDA.length} textos de clase quedan igual`, R.q); ok(!R.d.length, `lo dudoso se pregunta`, R.d);
      ok(await E(() => iaAnonimizar('síndrome de Paz, Bruno', {salud:false}).texto) === 'síndrome de Estudiante 1', 'si se eligió mandar los datos de salud, el nombre no va igual');
      ok(await E(() => iaAnonimizar('Martín Peña faltó').texto === 'Estudiante 1 faltó'), 'también quien está dado de baja');
      ok(await E(() => iaAnonimizar('Bruno Paz y Ana Li. Bruno volvió.').texto === 'Estudiante 1 y Estudiante 2. Estudiante 1 volvió.'), 'cada uno conserva su número');
      ok(await E(() => { localStorage.setItem(PPI_KEY, JSON.stringify([{id:'a', v:{est:'Zubizarreta, Ulises'}}])); return iaAnonimizar('Ulises Zubizarreta faltó').texto; }) === 'Estudiante 1 faltó', 'también quien tiene PPI');
      ok(await E(() => { const t = performance.now(); iaAnalizar(' tiene de y '.repeat(3000)); iaAnalizar('38 '.repeat(5000)); iaAnalizar('a%25'.repeat(5000)); iaAnalizar('b'.repeat(50000)); iaAnalizar('Vive en calle A' + ' b'.repeat(8000)); return performance.now() - t; }) < 1500, 'un texto muy largo no traba la pantalla');
    }
    /* pedido a la IA con algo seguro y algo dudoso */
    await E(() => lpPedidosIA('adaptar', 'Bruno Paz trajo la tarea.\nRosa trajo la tarea.\nEl tratado de Paz se firmó.')); await W(200);
    await p.locator('#lp-iar [data-iars=claude]').click(); await W(150);
    ok(await E(() => $('ia-dudas').open && !COP.length && !ABR.length), de('pregunta antes de copiar')); ok(await p.locator('#ia-dudas mark').allInnerTexts().then(t => t.join() === 'Rosa,Paz'), de('marca las dos palabras dudosas'));
    if (process.env.V) await p.screenshot({path:`v299-${w}.png`});
    await E(AX + ';0'); const v = await E(async () => (await axe.run('#ia-dudas', {runOnly:['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']})).violations.map(q => q.id)); ok(!v.length, de('accesibilidad'), v);
    ok(await E(() => { const d = $('ia-dudas'); return [d, ...d.querySelectorAll('*')].every(e => e.scrollWidth <= e.clientWidth + 1 || getComputedStyle(e).display === 'inline'); }), de('no se sale nada'));
    await p.keyboard.press('Escape'); await W(150); ok(await E(() => !COP.length && !ABR.length && /No se copió/.test($('lp-iar-nota').textContent)), de('al cancelar no sale nada'));
    await p.locator('#lp-iar [data-iars=claude]').click(); await p.locator('#ia-dudas [data-iadk="1"]').uncheck(); await p.locator('#ia-dudas [data-iad=si]').click(); await W(150);
    ok(await E(() => COP.length === 1 && ABR.length === 1 && !/Bruno|Rosa/.test(COP[0]) && /tratado de Paz/.test(COP[0]) && !$('ia-dudas').open), de('copia sin los nombres y con lo que destildé'), await E(() => COP));
    await p.locator('#lp-iar [data-iar=copiar]').click(); await W(100); ok(await E(() => COP.length === 2 && !$('ia-dudas').open), de('no vuelve a preguntar lo mismo'));
    /* si la revisión falla, no sale nada */
    await E(() => { window.G = iaIndice; iaIndice = () => { throw new Error('prueba'); }; }); await p.locator('#lp-iar [data-iar=copiar]').click(); await W(100);
    ok(await E(() => COP.length === 2 && /no salió nada/.test($('lp-iar-nota').textContent)), de('si no se puede revisar, no copia y avisa')); await E(() => { cerrarDialogo('lp-iar'); window.lpPalabrasTema.pal = 'fuerza: empuja\nmasa: cantidad\npeso: con Bruno'; }); await E(() => lpPalabrasQR()); await W(150);
    ok(await E(() => !($('lp-pqr') && $('lp-pqr').open)), de('ni arma el QR')); await E(() => { iaIndice = G; });
    /* práctica por QR */
    await E(() => { window.lpPalabrasTema.pal = 'fuerza: empuja\nmasa: la midió Bruno Paz\npeso: se mide en newton\nBruno: no va'; lpPalabrasQR(); }); await W(500);
    ok(await E(() => $('lp-pqr').open && /saqué/.test($('lp-pqr').textContent) && /Van 3 palabras/.test($('lp-pqr').textContent)), de('práctica por QR sin nombres'), await E(() => $('lp-pqr').textContent.slice(0, 200))); await E(() => cerrarDialogo('lp-pqr'));
    /* compartir con un colega: pregunta y limpia */
    await E(() => { state.example = false; const s = (i, y) => { $(i).value = y; $(i).dispatchEvent(new Event('change', {bubbles:true})); }; s('materia', 'fisica'); s('anio', '9'); poner('tema', 'Leyes de Newton'); refresh(); poner('desarrollo', 'María González mide la fuerza.\nBruno tiene asma. DNI 45.123.456.\nRosa anota.'); });
    await W(300); await E(() => { abrirCompartir(); }); await W(400); ok(await E(() => $('ia-dudas').open && !$('compartir').open), de('compartir pregunta antes')); await p.locator('#ia-dudas [data-iad=si]').click(); await W(900);
    const c = await E(() => $('compartir').open && CMP.data.v.desarrollo); ok(c && !/María|González|Bruno|asma|45\.123|Rosa/.test(c) && /mide la fuerza/.test(c), de('lo que se comparte va limpio'), c); await E(() => cerrarDialogo('compartir'));
    ok(await E(() => /María González/.test($('desarrollo').value)), de('la planificación abierta no cambia'));
    /* devolución: el campo con datos queda afuera del pedido */
    await E(() => { COP.length = 0; abrirDevolucion(); }); await W(400); await E(() => dvCopiar()); await W(200); if (await E(() => $('ia-dudas').open)) await p.locator('#ia-dudas [data-iad=si]').click(); await W(200);
    ok(await E(() => COP.length === 1 && !/María|Bruno|asma|mide la fuerza/.test(COP[0]) && /No va/.test(DV.msg)), de('devolución: el campo con datos no va'), await E(() => [COP.length, DV.msg]));
    ok(!errs.length, de('sin errores'), errs); await x.close();
  }
  await b.close(); console.log(mal ? `MAL: ${mal}` : 'TODO BIEN'); process.exit(mal ? 1 : 0);
})();
