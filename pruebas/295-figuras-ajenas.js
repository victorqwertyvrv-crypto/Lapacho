// Una figura que llega en el archivo de otra persona no puede meter código en la página al abrirla para editar.
// Mira si aparece un elemento creado por el dato, sin depender de que la política de seguridad lo frene.
const {chromium} = require('playwright');
let mal = 0; const ok = (c, m) => { console.log((c ? 'bien  ' : 'MAL   ') + m); if (!c) mal++; };
(async () => {
  const b = await chromium.launch();
  for (const [w, tema] of [[390, 'dark'], [1280, 'light']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:tema}), p = await x.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8803/index.html', {waitUntil:'networkidle'}); await p.waitForTimeout(800);
    const de = m => `${w} px, ${tema === 'dark' ? 'oscuro' : 'claro'}: ${m}`;
    const r = await p.evaluate(async () => {
      const M = '1"/><image href="x" data-ajeno="1"/><i a="', px = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>');
      const rot = {t:'<b>hola</b>', f:'rot', col:'a', tam:'gr'};
      const malas = () => [
        ['dibujo', {...ixDefecto('esquema'), extra:[{...rot, x:M, y:M, ax:M, ay:M}, {...rot, f:'cota', x:M, y:50, ax:90, ay:M}, {...rot, f:'zona', x:20, y:M, ax:M, ay:5}, null, 'texto']}],
        ['dibujo', {...ixDefecto('mapa'), extra:M}],
        ['cuadro', {tipo:'tabla', cols:['a', 'b'], filas:'1 | 2', nfilas:M}]
      ].map(([kind, spec], i) => ({id:'im' + i, kind, src:px, w:9, h:9, caption:'c', momento:'inicio', spec}));
      const abrir = (img, id) => { img.kind === 'dibujo' ? abrirImagenLapacho(null, id) : abrirCuadros(id); const n = document.querySelectorAll('[data-ajeno]').length, asas = document.querySelectorAll('#imgx[open] #ix-rp-asas circle').length; document.querySelectorAll('dialog[open]').forEach(d => d.close()); return [n, asas]; };
      const todas = () => state.images.map(i => abrir(i, i.id));
      const R = {};
      /* ya guardada en el teléfono, sin pasar por ninguna revisión */
      state.images = malas(); renderGallery(); R.guardada = todas();
      /* el archivo de «Importar» y la copia de seguridad */
      const A = {planes:[{id:'x', data:{images:malas()}}]}; limpiarAjeno(A);
      R.archivo = JSON.stringify(A).includes('data-ajeno'); state.images = A.planes[0].data.images; R.importada = todas();
      /* el enlace o el archivo de «Compartir con un colega» */
      const F = cmpFiguras(malas()); R.enlace = JSON.stringify(F).includes('data-ajeno'); R.cuantas = F.filter(Boolean).length;
      /* las figuras de siempre no cambian */
      const buenas = [{...ixDefecto('esquema'), extra:[{t:'peso', x:100, y:80, ax:140, ay:120, f:'rot', col:'m', tam:'no'}, {t:'2 m', x:30, y:40, f:'cota', ax:150, ay:40}, {t:'solo', x:10, y:12}]}, {tipo:'tabla', cols:['t', 'x'], filas:'0 | 0', nfilas:5}, {tipo:'tabla', nfilas:'12'}, {f:'v = d/t', titulo:'Velocidad', vars:''}];
      R.iguales = buenas.map(s => { const n = figuraSana(JSON.parse(JSON.stringify(s))); return JSON.stringify(n) === JSON.stringify(s) || n.nfilas === 12; });
      state.images = [{id:'ok', kind:'dibujo', src:px, w:9, h:9, caption:'c', momento:'inicio', spec:buenas[0]}]; abrirImagenLapacho(null, 'ok');
      const c = document.querySelector('#ix-rp-asas circle'); R.asa = c && [c.getAttribute('cx'), c.getAttribute('cy')].join(); R.rotulos = document.querySelectorAll('#imgx [data-ixrpt]').length;
      document.getElementById('imgx').close();
      state.images = [{id:'ok', kind:'cuadro', src:px, w:9, h:9, caption:'c', momento:'inicio', spec:buenas[1]}]; abrirCuadros('ok'); R.filas = document.getElementById('cgx-nfilas').value; document.getElementById('cuadros').close();
      return R;
    });
    ok(r.guardada.every(([n]) => !n), de('figuras ya guardadas ' + JSON.stringify(r.guardada)));
    ok(r.guardada[0][1] > 0, de('los rótulos de esa figura se siguen dibujando'));
    ok(!r.archivo && r.importada.every(([n]) => !n), de('figuras de un archivo o de una copia'));
    ok(!r.enlace && r.cuantas === 3, de('figuras del enlace de un colega'));
    ok(r.iguales.every(Boolean) && r.asa === '140,120' && r.rotulos === 3 && r.filas === '5', de('las figuras bien hechas quedan igual ' + JSON.stringify([r.iguales, r.asa, r.rotulos, r.filas])));
    ok(!errs.length, de('sin errores ' + errs.join(' | ')));
    await x.close();
  }
  await b.close(); console.log(mal ? mal + ' con problemas' : 'TODO BIEN'); process.exit(mal ? 1 : 0);
})();
