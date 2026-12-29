// La página se conecta solo con los sitios que declara, lo que usa cada función sigue andando, y jsPDF es una versión sin avisos.
// Ningún pedido sale a internet: los sitios permitidos los contesta la prueba.
const {chromium} = require('playwright'), fs = require('fs'), path = require('path'), RAIZ = path.join(__dirname, '..');
let mal = 0; const ok = (c, m, d) => { console.log((c ? 'bien  ' : 'MAL   ') + m + (c || d == null ? '' : ' ' + JSON.stringify(d).slice(0, 500))); if (!c) mal++; };
const {politica, sitioCuenta} = require('../herramientas/aligerar.js'), {versiones} = require('../herramientas/revisar_librerias.js');
(async () => {
  /* la política */
  const ix = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8'), csp = (ix.match(/Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
  ok(/default-src 'self'/.test(csp) && /connect-src 'self'/.test(csp) && !/\*/.test(csp) && !/ https:(\s|;|$)/.test(csp), 'la política nombra cada sitio, sin comodines', csp);
  ok(politica(['x'], 'https://abc.supabase.co').match(/connect-src [^;]*https:\/\/abc\.supabase\.co/) && !/supabase/.test(politica(['x'], '')), 'la cuenta entra solo si está cargada');
  const cfg = u => `/* url:"no" */ window.LAPACHO_CUENTAS = {url:"${u}", clavePublica:""};`, tira = u => { try { sitioCuenta(cfg(u)); return false; } catch (e) { return true; } };
  ok(sitioCuenta(cfg('https://abc.supabase.co/')) === 'https://abc.supabase.co' && sitioCuenta(cfg('')) === '' && tira('https://otro.com') && tira('http://abc.supabase.co') && tira('https://a.co https://b.supabase.co'), 'la dirección de la cuenta se revisa');
  /* las librerías */
  const V = versiones(); ok(V.jspdf.join() === '4.2.1' && V['pdfjs-dist'].length === 1 && Object.keys(V).length >= 22, 'el control mensual conoce todas las librerías', V);
  const b = await chromium.launch();
  const JPG = Buffer.from('/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAAA//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AN//Z', 'base64');
  for (const [w, esq] of [[320, 'light'], [390, 'dark'], [1280, 'dark']]) {
    const x = await b.newContext({viewport:{width:w, height:844}, colorScheme:esq, serviceWorkers:'block'}), p = await x.newPage(), errs = [], salio = [], de = t => `${w} ${esq}: ${t}`;
    p.on('pageerror', e => errs.push(e.message));
    const cors = {'access-control-allow-origin':'*', 'access-control-allow-headers':'*'};
    await p.route(u => u.hostname !== 'localhost', r => {
      const u = r.request().url(); salio.push(u);
      if (/commons\.wikimedia/.test(u)) return r.fulfill({headers:cors, json:{query:{pages:{1:{index:1, title:'File:Plano.jpg', imageinfo:[{mime:'image/jpeg', url:'https://upload.wikimedia.org/a.jpg', thumburl:'https://upload.wikimedia.org/t.jpg', descriptionurl:'https://commons.wikimedia.org/wiki/x', extmetadata:{LicenseShortName:{value:'CC BY 4.0'}, Artist:{value:'Autora'}}}]}}}}});
      if (/api\.openverse\.org\/v1\/images\/\?/.test(u)) return r.fulfill({headers:cors, json:{results:[{id:'aa-1', title:'Sin miniatura', license:'by', url:'https://live.staticflickr.com/x.jpg'}, {id:'aa-2', title:'Con miniatura', license:'cc0', url:'https://live.staticflickr.com/y.jpg', thumbnail:'https://api.openverse.org/v1/images/aa-2/thumb/'}]}});
      return r.fulfill({headers:cors, contentType:/jpg|thumb/.test(u) ? 'image/jpeg' : 'text/plain', body:/jpg|thumb/.test(u) ? JPG : 'ok'});
    });
    await p.goto('http://localhost:8803/index.html'); await p.waitForTimeout(1500);
    const E = (f, a) => p.evaluate(f, a);
    ok(await E(() => !errLeer().some(e => e.mod === 'conexiones')), de('al abrir no se frena nada propio'), await E(() => errLeer()));
    /* lo que usa cada función */
    const va = await E(async L => { const M = []; for (const u of L) try { if (!(await fetch(u)).ok) M.push(u); } catch (e) { M.push(u); } return M; },
      ['https://www.googleapis.com/drive/v3/files', 'https://www.googleapis.com/upload/drive/v3/files', 'https://oauth2.googleapis.com/revoke', 'https://commons.wikimedia.org/w/api.php', 'https://api.openverse.org/v1/images/', 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/spa@1.0.0/4.0.0_best_int/spa.traineddata.gz', 'data:text/plain,a', 'version.json', 'noticias.json', 'normativa.json']);
    ok(!va.length, de('se conecta con lo que usa'), va);
    /* todo lo demás */
    salio.length = 0;
    const sale = await E(async () => {
      const F = 'https://afuera.example', M = [], espera = ms => new Promise(r => setTimeout(r, ms));
      for (const u of [F + '/a', 'https://storage.googleapis.com/a', 'https://otro.supabase.co/a', 'https://cdn.jsdelivr.net/npm/otro/a.json', 'https://afuera.example/drive']) try { await fetch(u, {mode:'no-cors'}); M.push(u); } catch (e) {}
      new Image().src = F + '/imagen?d=1'; try { navigator.sendBeacon(F + '/aviso', 'd'); } catch (e) {} try { new WebSocket('wss://afuera.example/w'); } catch (e) {}
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = F + '/e.css'; document.head.append(l);
      const f = document.createElement('iframe'); f.src = F + '/marco'; document.body.append(f);
      const d = document.createElement('div'); d.style.backgroundImage = `url(${F}/fondo)`; d.textContent = 'x'; document.body.append(d);
      await espera(700); l.remove(); f.remove(); d.remove(); return M;
    });
    ok(!sale.length && !salio.length, de('no sale nada a otro sitio'), [sale, salio]);
    const reg = await E(() => errLeer().filter(e => e.mod === 'conexiones').map(e => e.msg));
    ok(reg.length >= 5 && reg.some(m => /afuera\.example \(connect-src\)/.test(m)) && !reg.some(m => /\?d=1|\/imagen/.test(m)), de('lo frenado queda en Diagnóstico, solo con el sitio'), reg);
    /* buscar una imagen y agregarla */
    await E(() => { ibDialogo(); abrirDialogo('imgbus'); $('ib-q').value = 'plano inclinado'; $('ib-form').requestSubmit(); });
    await p.waitForFunction(() => document.querySelectorAll('#ib-res li').length === 3, null, {timeout:8000}).catch(() => {});
    const F = await E(() => [...document.querySelectorAll('#ib-res img')].map(i => i.src));
    ok(F.length === 3 && F.every(u => /^https:\/\/(upload\.wikimedia|api\.openverse)\.org\//.test(u)) && F.includes('https://api.openverse.org/v1/images/aa-1/thumb/'), de('las fotos vienen de los sitios permitidos'), F);
    const n = await E(async () => { const a = state.images.length; IB.sel = new Set(IB.res.map((r, i) => i)); await ibAgregar(); return [state.images.length - a, state.images.filter(i => i.web).length === 3 && state.images.filter(i => i.web).every(i => /^data:image/.test(i.src) && i.alt)]; });
    ok(n[0] === 3 && n[1], de('se agregan a la planificación, guardadas adentro'), n);
    /* PDF */
    const d = await E(async () => { const J = await cargarJsPDF(), M = await pdfDe(null), P = await abrirPdf(new File([M], 'a.pdf', {type:'application/pdf'})), t = (await (await P.getPage(1)).getTextContent()).items.map(i => i.str).join(' '); return {v:J.version, hojas:P.numPages, t:t.length}; }).catch(e => ({e:e.message}));
    ok(d.v === '4.2.1' && d.hojas > 0 && d.t > 200, de('el PDF se arma con la versión nueva'), d);
    ok(await E(() => ![...document.scripts].some(s => /cdnjs/.test(s.src)) && !/cdnjs/.test(JSPDF_URL)), de('no baja jsPDF de otro sitio'));
    ok(!errs.length, de('sin errores'), errs); await x.close();
  }
  /* leer una foto: con los archivos propios, y con los de respaldo si faltan (contestados con los mismos archivos) */
  await Promise.all([false, true].map(async resp => {
    const x = await b.newContext({viewport:{width:390, height:844}, serviceWorkers:'block'}), p = await x.newPage(); let pidio = 0;
    if (resp) await p.route('**/ocr/**', r => r.fulfill({status:404, body:''}));
    await p.route(/cdn\.jsdelivr\.net/, r => { pidio++; const u = r.request().url(), f = /traineddata/.test(u) ? 'lang/spa.traineddata.gz' : /tesseract\.js-core/.test(u) ? 'core/' + u.split('/').pop() : u.split('/').pop(), a = path.join(RAIZ, 'ocr', f);
      return fs.existsSync(a) ? r.fulfill({headers:{'access-control-allow-origin':'*'}, contentType:/js$/.test(f) ? 'text/javascript' : 'application/gzip', body:fs.readFileSync(a)}) : r.fulfill({status:404, body:''}); });
    await p.goto('http://localhost:8803/index.html'); await p.waitForTimeout(1200);
    const t = await p.evaluate(async () => {
      const RT = await rutasTesseract(); await cargarScript(RT.script); const c = document.createElement('canvas'); c.width = 900; c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 900, 160); g.fillStyle = '#000'; g.font = '60px sans-serif'; g.fillText('Plano inclinado', 40, 100);
      const w = await Tesseract.createWorker('spa', 1, {langPath:RT.langPath, workerPath:RT.workerPath, corePath:RT.corePath}), r = await w.recognize(c); await w.terminate(); return [r.data.text.trim(), errLeer().filter(e => e.mod === 'conexiones').map(e => e.msg)];
    }).catch(e => [e.message, []]);
    ok(/plano inclinado/i.test(t[0]) && !t[1].length && (resp ? pidio >= 3 : !pidio), resp ? 'lee una foto con los archivos de respaldo' : 'lee una foto con los archivos propios', [t, pidio]); await x.close();
  }));
  await b.close(); console.log(mal ? `MAL: ${mal}` : 'TODO BIEN'); process.exit(mal ? 1 : 0);
})();
