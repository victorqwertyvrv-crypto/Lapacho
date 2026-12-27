const { chromium, devices } = require('playwright');
let mal = 0;
(async () => {
  const b = await chromium.launch();
  for (const z of [0.9, 1.12, 1.25]){
    const ctx = await b.newContext({...devices['Pixel 7'], locale:'es-AR'}); await ctx.addInitScript(() => { window.__LAPACHO_INICIO_REAL = true; }); const p = await ctx.newPage();
    await p.goto('http://localhost:8803/index.html', {waitUntil:'networkidle'}); await p.waitForTimeout(1000);
    await p.evaluate(z => { state.zoom = ZOOMS.includes(z) ? z : ZOOMS[ZOOMS.length - 1]; aplicarPref(); }, z); await p.waitForTimeout(300);
    await p.locator('#tabbar button', {hasText:/^Más$/}).click(); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const tb = document.getElementById('tabbar').getBoundingClientRect(), d = document.getElementById('hoja').getBoundingClientRect(); return {zoom:state.zoom, barra:Math.round(tb.top), pantalla:Math.round(d.bottom)}; });
    console.log(`letra ${r.zoom}: pantalla termina en ${r.pantalla}, barra empieza en ${r.barra} → ${Math.abs(r.pantalla - r.barra) <= 1 ? 'bien' : 'MAL'}`);
    if (Math.abs(r.pantalla - r.barra) > 1) mal++;
    await ctx.close();
  }
  await b.close(); console.log(mal ? 'FALLAS ' + mal : 'TODO BIEN');
})();
