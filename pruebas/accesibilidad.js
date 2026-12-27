const { chromium, devices } = require('playwright');
const fs = require('fs');
let mal = 0;
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({...devices['Pixel 7'], locale:'es-AR'}); await ctx.addInitScript(() => { window.__LAPACHO_INICIO_REAL = true; });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8803/index.html', {waitUntil:'networkidle'}); await p.waitForTimeout(1500);
  const correr = async nombre => {
    await p.evaluate(AXE);
    const r = await p.evaluate(async () => (r => r.violations)(await axe.run(document, {runOnly:['wcag2a', 'wcag2aa']})).map(v => ({id:v.id, imp:v.impact, n:v.nodes.length, ej:v.nodes.slice(0, 2).map(x => x.target.join(' ') + ' | ' + (x.failureSummary || '').split('\n')[1]).join(' || ')})));
    console.log(`${r.length ? 'MAL ' : 'bien'} ${nombre}`); mal += r.length; r.forEach(v => console.log(`  ${v.imp} ${v.id} (${v.n}): ${v.ej.slice(0, 260)}`));
  };
  await correr('Hoy');
  await p.locator('button:visible', {hasText:/^Planificar$/}).last().click(); await p.waitForTimeout(800); await correr('Planificar');
  await p.selectOption('#pu-materia', {label:'Historia'}); await p.selectOption('#pu-anio', {index:2}); await p.fill('#pu-tema', 'Revolución de Mayo');
  await p.getByRole('button', {name:'Armar mi planificación'}).click(); await p.waitForTimeout(2000); await correr('Documento armado');
  await b.close(); console.log(mal ? 'FALLAS ' + mal : 'TODO BIEN');
})();
