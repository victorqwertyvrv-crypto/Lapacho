/* Prueba de humo de Lapacho: abre la app publicada en Chromium, arma un curso inventado y genera los documentos
   de «Mi curso» (Word, PDF y Excel). Controla que la app abra sin errores, que cada archivo se pueda abrir y que
   ningún documento salga con textos rotos («undefined», «NaN», «[object Object]»).
   Uso:  node herramientas/pruebas/humo.js
   Necesita Playwright con Chromium. Para usar otro Chromium: CHROMIUM=/ruta/al/chromium node herramientas/pruebas/humo.js
   Los nombres del curso son inventados: nunca poner datos reales en las pruebas, el repositorio es público. */
const path = require('path');
const {servir} = require('./servidor');
let playwright;
try { playwright = require('playwright'); } catch (e) { playwright = require('/opt/node22/lib/node_modules/playwright'); }
const RAIZ = path.resolve(__dirname, '..', '..');

const ALUMNOS = ['Acosta, Lucía', 'Benítez, Tomás', 'Córdoba, Valentina', 'Díaz, Mateo', 'Espinoza, Martina', 'Funes, Joaquín'];

/* Lo que corre dentro de la página: arma el curso, captura las descargas y genera cada documento. */
async function enLaPagina(ALUMNOS){
  const res = {docs:[], fallas:[]};
  const capturados = [];
  window.guardarArchivo = async (nombre, blob) => { capturados.push({nombre, blob}); };
  window.toast = () => {};

  /* Curso inventado: 6 estudiantes, 3 evaluaciones, 10 días de asistencia, 3 temas */
  const c = cursoNuevo({curso:'3.º A', materia:'Física', escuela:'Escuela de prueba', docente:'Docente de prueba', alumnos:ALUMNOS});
  const ini = c.periodos[0].ini, dia = k => { const d = new Date(ini + 'T12:00:00'); d.setDate(d.getDate() + k); return d.toISOString().slice(0, 10); };
  ['Trabajo práctico 1', 'Evaluación escrita', 'Integradora'].forEach((t, k) => {
    const e = {id:nuevoIdC('e'), t, f:dia(7 + 7 * k), p:0}; c.evals.push(e);
    c.alumnos.forEach((a, i) => { (c.notas[a.id] = c.notas[a.id] || {})[e.id] = String(4 + ((i + k) % 7)); });
  });
  for (let k = 0; k < 10; k++) { const f = dia(k + 1); c.asis[f] = {}; c.alumnos.forEach((a, i) => { c.asis[f][a.id] = (i + k) % 5 === 0 ? 'A' : 'P'; }); }
  ['Magnitudes y unidades', 'Movimiento rectilíneo uniforme', 'Gráficos de posición en función del tiempo'].forEach((t, k) =>
    c.temas.push({id:nuevoIdC('t'), f:dia(2 + 3 * k), tema:t, act:'Resolución de problemas en grupos', obs:''}));
  const D = cdatos(); D.cursos.push(c); D.sel = c.id; cguardar();
  Object.assign(CUR, {per:0, cierreP:0, entP:0, entCols:null, famAid:c.alumnos[0].id, condAid:c.alumnos[0].id});
  const aids = c.alumnos.map(a => a.id);
  const cols = ['nota', 'faltas', 'tardes', 'obs']; /* las columnas que la app usa de entrada */

  const casos = [
    ['Planilla para preceptoría (Excel)', () => bajarXlsx('planilla.xlsx', [hojaPrec(c, 0, cols)])],
    ['Planilla para preceptoría (PDF)', () => bajarDoc(modeloPrec(c, 0, cols), 'planilla', 'pdf')],
    ['Planilla anual (Word)', () => bajarDoc(modeloPrec(c, 'anual', cols), 'planilla-anual', 'docx')],
    ['Asistencia del período (Excel)', () => bajarXlsx('asistencia.xlsx', [hojaAsisPeriodo(c, 0)])],
    ['Curso completo (Excel)', () => bajarXlsx('curso.xlsx', hojaCursoCompleto(c))],
    ['Libro de temas (Word)', () => bajarDoc(modeloTemas(c), 'libro-de-temas', 'docx')],
    ['Informe de un estudiante (Word)', () => bajarDoc(modeloInformeC(c, [aids[0]]), 'informe', 'docx')],
    ['Informe de un estudiante (PDF)', () => bajarDoc(modeloInformeC(c, [aids[0]]), 'informe', 'pdf')],
    ['Informes de todo el curso (Word)', () => bajarDoc(modeloInformeC(c, aids), 'informes', 'docx')],
    ['Nota a la familia (Word)', () => bajarDoc(modeloNotaFam(c), 'nota-familia', 'docx')],
    ['Informe del curso (Word)', () => bajarDoc(modeloStats(c, 0), 'informe-del-curso', 'docx')],
    ['Trabajos de recuperación (Word)', () => bajarDoc(modeloRecup(c, [aids[0]]), 'recuperacion', 'docx')],
    ['Programa de la materia (Word)', () => bajarDoc(modeloPrograma(c), 'programa', 'docx')],
    ['Informe de seguimiento (Word)', () => bajarSeguimiento()],
    ['Ficha de trayectoria (Word)', () => bajarTrayectoria(aids[0], 'docx')],
  ];
  for (const [nombre, fn] of casos){
    const antes = capturados.length;
    try { await fn(); } catch (e) { res.fallas.push(`${nombre}: error al generarlo (${e && e.message})`); continue; }
    const nuevos = capturados.slice(antes);
    if (!nuevos.length){ res.fallas.push(`${nombre}: no se generó ningún archivo`); continue; }
    for (const {nombre:archivo, blob} of nuevos){
      const buf = await blob.arrayBuffer(), u8 = new Uint8Array(buf);
      const doc = {nombre, archivo, kb:Math.round(buf.byteLength / 1024)};
      res.docs.push(doc);
      try {
        if (/\.pdf$/.test(archivo)){
          if (String.fromCharCode(...u8.slice(0, 5)) !== '%PDF-') throw new Error('no empieza como un PDF');
          if (buf.byteLength < 1500) throw new Error('el PDF está casi vacío');
          continue;
        }
        const parte = /\.xlsx$/.test(archivo) ? 'xl/worksheets/sheet1.xml' : 'word/document.xml';
        const xml = await lbUnzip(buf, parte);
        const d = new DOMParser().parseFromString(xml, 'application/xml');
        if (d.getElementsByTagName('parsererror').length) throw new Error(`${parte} está mal formado`);
        let texto = d.documentElement.textContent;
        if (/\.xlsx$/.test(archivo)) { try { texto += new DOMParser().parseFromString(await lbUnzip(buf, 'xl/sharedStrings.xml'), 'application/xml').documentElement.textContent; } catch (e) {} }
        const roto = texto.match(/undefined|NaN|\[object Object\]|\bnull\b/);
        if (roto) throw new Error(`el texto dice «${roto[0]}»`);
        if (/Planilla|Informe de un|Curso completo|Asistencia/.test(nombre) && !texto.includes('Acosta')) throw new Error('falta el nombre de un estudiante del curso');
      } catch (e) { res.fallas.push(`${nombre} (${archivo}): ${e.message}`); }
    }
  }
  return res;
}

(async () => {
  const {srv, url} = await servir(RAIZ);
  const b = await playwright.chromium.launch(process.env.CHROMIUM ? {executablePath:process.env.CHROMIUM, args:['--no-sandbox']} : {});
  const fallas = [];
  let total = 0;
  try {
    for (const [ancho, alto, modo] of [[390, 844, 'celular'], [1280, 800, 'computadora']]){
      const ctx = await b.newContext({viewport:{width:ancho, height:alto}, serviceWorkers:'block', locale:'es-AR', timezoneId:'America/Argentina/Tucuman'});
      /* Sin internet: las pruebas no dependen de servicios externos (fuentes, Drive, noticias de otro sitio) */
      await ctx.route(u => !u.href.startsWith(url), r => r.abort());
      const pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(e.message));
      pg.on('console', m => { if (m.type() === 'error' && !/net::ERR|Failed to load resource/.test(m.text())) errs.push(m.text()); });
      const t0 = Date.now();
      await pg.goto(url + 'index.html', {waitUntil:'load'});
      await pg.waitForFunction(() => typeof cursoNuevo === 'function' && typeof LAPACHO_VERSION === 'string', null, {timeout:30000});
      await pg.waitForTimeout(800);
      const ver = await pg.evaluate(() => LAPACHO_VERSION);
      console.log(`[${modo}] Lapacho ${ver} abrió en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
      const vacio = await pg.evaluate(() => document.body.innerText.trim().length);
      if (vacio < 50) fallas.push(`[${modo}] la pantalla de inicio está vacía`);
      if (modo === 'celular'){
        const r = await pg.evaluate(enLaPagina, ALUMNOS);
        r.docs.forEach(d => console.log(`  ${d.nombre}: ${d.archivo}, ${d.kb} KB`));
        r.fallas.forEach(f => fallas.push(`[${modo}] ${f}`));
        total = r.docs.length;
      }
      const ancho2 = await pg.evaluate(() => document.documentElement.scrollWidth);
      if (ancho2 > ancho + 2) fallas.push(`[${modo}] la pantalla se corre de costado (${ancho2} px de ancho en ${ancho} px)`);
      errs.forEach(e => fallas.push(`[${modo}] error en la página: ${e}`));
      await ctx.close();
    }
  } finally { await b.close(); srv.close(); }
  if (fallas.length){ console.log(`\nLa prueba encontró ${fallas.length} problema(s):`); fallas.forEach(f => console.log(' -', f)); process.exit(1); }
  console.log(`\nTodo bien: la app abre en celular y computadora y generó ${total} documentos sin errores.`);
})().catch(e => { console.error(e); process.exit(2); });
