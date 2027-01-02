/* Lapacho: último paso de la publicación. Lo llama construir_android.js; también se puede correr solo sobre una
   carpeta recién armada:  node herramientas/aligerar.js <carpeta-con-index.html>
   Qué hace, en este orden:
   1. Datos personales: saca del programa publicado los enlaces a la carpeta «Libros» de Drive del autor
      (la Biblioteca queda con las fichas y la referencia, sin abrir archivos de otra cuenta) y borra los
      comentarios del código, que nombran al autor. Si después queda un nombre o un enlace personal conocido,
      la publicación se corta con un aviso.
   2. Normativa aparte: las fechas de revisión (NORMA_REVISION, CAPAC_ACT) pasan de const a let, para que
      complementos/normativa.js las actualice desde normativa.json sin volver a publicar la app.
   3. Más liviana: los datos fijos (constantes de puro texto, como el directorio de escuelas o las líneas de
      colectivo) van a datos-<código>.js y el diseño a estilo-<código>.css. Los dos llevan el código de su contenido
      en el nombre: si una versión nueva no los cambia, el celular no los vuelve a bajar. El programa se publica
      sin comentarios ni espacios de más.
   4. Suma los complementos propios del repositorio (complementos/*.js), que no dependen de la página fuente (desde la
      versión 308, juntos en complementos/todos-<código>.js, y desde la 309 con las tablas que «Hoy» no usa aparte, en
      complementos/textos-<código>.js), y
      marca la página como español de la Argentina (lang="es-AR").
   Uso:  node herramientas/aligerar.js <index.html o su carpeta>
   Necesita: Node y acceso a npm la primera vez (instala terser, acorn y lightningcss en una carpeta temporal). */
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const { execSync } = require('child_process');

/* Constantes que normativa.json puede actualizar y que por eso no pueden ser const */
const EDITABLES_LET = ['NORMA_REVISION', 'CAPAC_ACT'];
/* Datos que cambian en casi todas las versiones: quedan en el programa para no obligar a bajar los datos fijos */
const DATOS_EN_PROGRAMA = new Set(['NOVEDADES', 'LAPACHO_VERSION']);
const DATOS_MIN = 1500; /* las constantes chicas no valen un movimiento */
/* Desde la versión 309: tablas que «Hoy» no usa y que llegan después (complementos/textos-<código>.js). Ver separarTarde() y
   fuente/programa/245-complementos-al-final.js. Antes de sumar una, mirar quién la lee al abrir: la va a encontrar vacía. */
const TARDE = new Set(['ESC_TUC', 'LOC_TUC', 'NOVEDADES', 'COL_DATA', 'COLE_DATA',
  'ANT139', 'ART149', 'BARRERAS', 'BIB_CRIT', 'BIB_ESQ', 'BIB_IP', 'BIB_LIBROS', 'BIB_NUEVOS', 'BIB_PROB', 'COM152', 'CONV', 'DER_DOC', 'DER_EST',
  'DER_SIT', 'DF_ITEMS', 'DINAM', 'ECO153', 'EF150', 'ENT_NOTAS', 'ETI146', 'FERIA_IDEAS', 'FIG136', 'FIG137', 'FIG137Q', 'FIG139', 'FIG141',
  'FIG142', 'FIG143', 'FIG144', 'FIG145', 'FIG146', 'FIG148', 'FIG149', 'FIG150', 'FIG151', 'FIG152', 'FIG153', 'FIG_MAS', 'FIG_MAS2', 'FIG_TEMA',
  'FIL153', 'GEO143', 'HIS145', 'HIS300', 'HIS_LIBROS', 'HIS_TEMAS', 'IDEAS_PREVIAS', 'INF151', 'ING148', 'IX_EPOCA', 'IX_ESCENAS', 'IX_ESC_NOM',
  'IX_EXTRA', 'IX_OBJ', 'IX_TEMAS', 'LAB_DIB', 'LAB_PRACTICAS', 'LECTURAS', 'LEN144', 'LEN_ANT', 'MAT141', 'MU_ACT', 'MU_ACT_TXT', 'MU_ESP',
  'MU_ESP_TXT', 'PSI151', 'RUTINAS', 'SOC153', 'TAL152', 'TEC149', 'TRA_CICLO', 'TRA_F', 'TRA_SIT']);
/* Funciones que completan esas tablas: la sentencia que llama a una se pasa con ellas */
const LLENAN = new Set(['ixAntes', 'bibActualizar']);
const TARDE_DEJA = {NOVEDADES: 1}; /* los primeros que quedan en el programa: la novedad de esta versión se muestra al abrir */
const COMPLEMENTOS = ['complementos/normativa.js', 'complementos/modo-simple.js', 'complementos/carga-sge.js', 'complementos/informe.js', 'complementos/celular.js', 'complementos/egresados.js', 'complementos/letra-grande.js', 'complementos/ia-rapida.js', 'complementos/preguntas-aula.js', 'complementos/carteles.js', 'complementos/lectura.js', 'complementos/ruido.js', 'complementos/accesible.js', 'complementos/tarjetas.js', 'complementos/banco-compartido.js', 'complementos/notas-ponderadas.js', 'complementos/recomendar.js', 'complementos/otra-ventana.js', 'complementos/mapa-aula.js', 'complementos/sopa-crucigrama.js', 'complementos/bingo-memotest.js', 'complementos/adivina.js', 'complementos/ruleta-temas.js', 'complementos/abecedario.js', 'complementos/palabras-qr.js', 'complementos/palabras-juegos.js', 'complementos/palabras-ia.js', 'complementos/librerias.js', 'complementos/formulas.js', 'complementos/leer-qr.js', 'complementos/graficos-curso.js', 'complementos/mapa-mental.js', 'complementos/buscador-tolerante.js', 'complementos/ordenar-arrastrando.js', 'complementos/calculadora.js', 'complementos/funciones.js', 'complementos/simulaciones.js', 'complementos/tabla-periodica.js', 'complementos/juntar-pdf.js', 'complementos/recortar-foto.js', 'complementos/festejo.js', 'complementos/actualidad.js', 'complementos/fisica-temas.js', 'complementos/fisica.js', 'complementos/planificar.js', 'complementos/griego-pdf.js', 'complementos/cuadros.js', 'complementos/cuadros-cronograma.js', 'complementos/cuadros-escala.js', 'complementos/mapa-editable.js', 'complementos/recorrido.js', 'complementos/cuentas.js'];
/* Nombres de calles y escuelas que contienen «Víctor» o «Valdez» y no son del autor */
const NOMBRE_PERMITIDO = /(Olegario V[ií]ctor Andrade|Lucio V[ií]ctor Mansilla|Joaquin V[ií]ctor Gonz[aá]lez|V[ií]ctor Mercante|Blas Victorio|Puesto (de )?los Valdez|Salas y Valdez|Juan M\. Valdez)/g;
/* Versiones fijas: con otra, el mismo código fuente da archivos distintos de los publicados (ver comprobar.js) */
const VERSIONES = {terser: '5.51.4', acorn: '8.19.2', lightningcss: '1.33.0'};

function modulos(){
  const n = Object.keys(VERSIONES), dir = require('./carpeta_propia.js')('aligerar-' + n.map(k => VERSIONES[k]).join('-'));
  const pedir = () => Object.fromEntries(n.map(k => [k, require(path.join(dir, 'node_modules', k))]));
  try { return pedir(); } catch (e) {}
  execSync('npm init -y >/dev/null && npm install --silent --no-audit --no-fund ' + n.map(k => `${k}@${VERSIONES[k]}`).join(' '), {cwd: dir, stdio: 'inherit', shell: '/bin/sh'});
  return pedir();
}

const hash = t => crypto.createHash('sha256').update(t).digest('hex').slice(0, 10);
const esIdDrive = v => typeof v === 'string' && /^[A-Za-z0-9_-]{25,60}$/.test(v) && /[0-9]/.test(v) && /[A-Za-z]/.test(v);
const enlaceDrive = /https:\/\/drive\.google\.com\/(?:drive\/folders|file\/d)\/[A-Za-z0-9_-]{20,}/;

function esPuro(n, rx){
  switch (n.type){
    case 'Literal': return rx || !n.regex;
    case 'TemplateLiteral': return n.expressions.length === 0;
    case 'ArrayExpression': return n.elements.every(e => e === null || esPuro(e, rx));
    case 'ObjectExpression': return n.properties.every(p => p.type === 'Property' && !p.computed && p.kind === 'init' && !p.method && !p.shorthand && esPuro(p.value, rx));
    case 'UnaryExpression': return (n.operator === '-' || n.operator === '+') && n.argument.type === 'Literal';
    default: return false;
  }
}

/* Recorre el árbol sin depender de acorn-walk */
function recorrer(n, f){
  if (!n || typeof n.type !== 'string') return;
  f(n);
  for (const k in n){
    if (k === 'loc' || k === 'start' || k === 'end') continue;
    const v = n[k];
    if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && recorrer(x, f));
    else if (v && typeof v.type === 'string') recorrer(v, f);
  }
}

function aplicar(src, cambios){
  cambios.sort((a, b) => b.ini - a.ini);
  let s = src, ultimo = Infinity;
  for (const c of cambios){ if (c.fin > ultimo) throw new Error('Cambios superpuestos en el programa'); s = s.slice(0, c.ini) + c.txt + s.slice(c.fin); ultimo = c.ini; }
  return s;
}

/* Desde la versión 304 la política dice también a qué sitios se puede conectar la página: si algo malicioso llegara a correr,
   no puede mandar los datos a otro lado. Cada sitio está por una función, y uno nuevo se suma acá, con su motivo, y en
   privacidad.html. Nunca «*.googleapis.com» ni «*.supabase.co» enteros: ahí cualquiera puede abrir un depósito propio.
   La dirección de la cuenta sale de lapacho-config.js: si se carga o se cambia, hay que volver a construir. */
const TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/ https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1/';
function sitioCuenta(txt){
  const m = txt.replace(/\/\*[\s\S]*?\*\//g, '').match(/LAPACHO_CUENTAS\s*=\s*\{\s*url\s*:\s*["']([^"']*)["']/);
  if (!m) throw new Error('No se encontró la dirección de LAPACHO_CUENTAS en lapacho-config.js');
  if (!m[1]) return '';
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(m[1])) throw new Error('La url de LAPACHO_CUENTAS tiene que ser https://<algo>.supabase.co');
  return m[1].replace(/\/$/, '');
}
function politica(huellas, cuenta = sitioCuenta(fs.readFileSync(path.join(__dirname, '..', 'lapacho-config.js'), 'utf8'))){
  const CONEXIONES = [
    TESS, 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/spa@1.0.0/', /* leer fotos, si falta la copia de ocr/ */
    'https://commons.wikimedia.org https://upload.wikimedia.org https://api.openverse.org', /* buscar imágenes */
    'https://www.googleapis.com https://oauth2.googleapis.com https://accounts.google.com', /* Google Drive, si se conecta */
    cuenta]; /* «Mi cuenta», si está habilitada */
  return Object.entries({
    'default-src': "'self'",
    'script-src': `'self' blob: 'unsafe-eval' ${huellas.join(' ')} ${TESS} https://accounts.google.com https://apis.google.com https://www.gstatic.com`,
    'connect-src': `'self' data: blob: ${CONEXIONES.filter(Boolean).join(' ')}`,
    'img-src': "'self' data: blob: https://upload.wikimedia.org https://api.openverse.org",
    'style-src': "'self' 'unsafe-inline' https://accounts.google.com https://www.gstatic.com",
    'font-src': "'self' data:", 'media-src': "'self' data: blob:", 'worker-src': "'self' blob:",
    'frame-src': 'https://accounts.google.com https://docs.google.com https://drive.google.com', /* entrar con Google y elegir la carpeta */
    'object-src': "'none'", 'base-uri': "'self'", 'form-action': "'self'"
  }).map(([k, v]) => `${k} ${v}`).join('; ');
}

/* 1 y 2: datos personales y constantes editables, sobre el programa tal como sale de la página fuente */
function limpiar(cod, acorn, avisos){
  const ast = acorn.parse(cod, {ecmaVersion: 'latest'});
  const cambios = [];
  let carpeta = 0, archivos = 0, mapas = 0;
  recorrer(ast, n => {
    /* const BIB_DRIVE = "https://drive.google.com/drive/folders/…": la carpeta del autor pasa a ser «Mi unidad» de quien use la app */
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init && n.init.type === 'Literal' && typeof n.init.value === 'string' && /drive\.google\.com\/drive\/folders\//.test(n.init.value)){
      cambios.push({ini: n.init.start, fin: n.init.end, txt: '"https://drive.google.com/drive/my-drive"'}); carpeta++;
    }
    /* url:"https://drive.google.com/file/d/…" en las fichas: sin enlace, la ficha no muestra «Abrir en Drive» */
    if (n.type === 'Property' && !n.computed && n.value.type === 'Literal' && typeof n.value.value === 'string' && enlaceDrive.test(n.value.value)){
      cambios.push({ini: n.value.start, fin: n.value.end, txt: '""'}); archivos++;
    }
    /* Objetos que solo guardan identificadores de archivos de Drive (los libros que se sumaron después) */
    if (n.type === 'VariableDeclarator' && n.init && n.init.type === 'ObjectExpression' && n.init.properties.length >= 3 &&
        n.init.properties.every(p => p.type === 'Property' && p.value.type === 'Literal' && esIdDrive(p.value.value))){
      cambios.push({ini: n.init.start, fin: n.init.end, txt: '{}'}); mapas++;
    }
  });
  for (const st of ast.body){
    if (st.type === 'VariableDeclaration' && st.kind === 'const' && st.declarations.length === 1 && EDITABLES_LET.includes(st.declarations[0].id.name)){
      cambios.push({ini: st.start, fin: st.start + 5, txt: 'let'});
    }
  }
  avisos.push(`Datos personales: ${carpeta} carpeta, ${archivos} archivos y ${mapas} listas de archivos de Drive quitados.`);
  return aplicar(cod, cambios);
}

/* Las tablas de TARDE quedan vacías en el programa, para que quien ya las nombra siga viendo la misma lista. Su contenido va a
   «textos» si es texto fijo y a «cola» si nombra otra cosa o cambia en cada versión: así, mientras las tablas no cambien, el
   celular no las baja de nuevo. Detrás va, en orden, cada sentencia suelta que las usa. */
function separarTarde(cod, acorn){
  const B = acorn.parse(cod, {ecmaVersion: 'latest'}).body, textos = [], cola = [], cambios = [], vistas = new Set();
  const nombres = (n, dentro) => { const s = new Set(); const ir = n => {
    if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(ir); if (typeof n.type !== 'string') return;
    if (n.type === 'Identifier') return s.add(n.name);
    if (!dentro && /Function/.test(n.type)) return;
    if (n.type === 'MemberExpression'){ ir(n.object); if (n.computed) ir(n.property); return; }
    if (n.type === 'Property'){ if (n.computed) ir(n.key); ir(n.value); return; }
    for (const k in n) if (k !== 'start' && k !== 'end') ir(n[k]); }; ir(n); return s; };
  const usa = s => [...s].find(x => TARDE.has(x));
  /* funciones que las usan: una sentencia que llama a una de ellas también se pasa */
  const fun = new Map();
  for (const st of B){
    if (st.type === 'FunctionDeclaration') fun.set(st.id.name, nombres(st.body, true));
    else if (st.type === 'VariableDeclaration') for (const d of st.declarations) if (d.init && /Function/.test(d.init.type)) fun.set(d.id.name, nombres(d.init.body, true));
  }
  const directa = s => usa(s) || [...s].find(x => fun.has(x) && usa(fun.get(x)));
  const escucha = e => e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && /^(addEventListener)$/.test(e.callee.property.name);
  for (const st of B){
    if (st.type === 'VariableDeclaration'){
      for (const d of st.declarations){
        const n = d.id.name;
        if (!TARDE.has(n)){
          const u = d.init && !/Function/.test(d.init.type) && directa(nombres(d.init));
          if (u) throw new Error(`«${n || cod.slice(d.start, d.start + 40)}» se arma al abrir con «${u}», que llega después (TARDE, en aligerar.js)`);
          continue;
        }
        if (st.declarations.length > 1) throw new Error(`«${n}» tiene que ir en su propia declaración`);
        vistas.add(n);
        const i = d.init, t = cod.slice(i.start, i.end), L = i.type === 'ArrayExpression', O = i.type === 'ObjectExpression' || (i.type === 'CallExpression' && /^Object\./.test(t)), deja = TARDE_DEJA[n] || 0;
        let sale = t;
        if (deja){ if (!L) throw new Error(`«${n}» no es una lista`); cambios.push({ini: i.elements[deja - 1].end, fin: i.elements[i.elements.length - 1].end, txt: ''}); sale = '[' + cod.slice(i.elements[deja].start, i.end); }
        else if (L || O) cambios.push({ini: i.start, fin: i.end, txt: L ? '[]' : '{}'});
        else if (i.type === 'TemplateLiteral' || i.type === 'Literal') cambios.push({ini: st.start, fin: st.end, txt: `let ${n} = "";`});
        else throw new Error(`No sé separar «${n}» (${i.type})`);
        (esPuro(i, true) && !DATOS_EN_PROGRAMA.has(n) ? textos : cola).push(L ? `${n}.push(...${sale});` : O ? `Object.assign(${n}, ${sale});` : `${n} = ${sale};`);
      }
    } else if (st.type !== 'FunctionDeclaration' && !(st.type === 'ExpressionStatement' && escucha(st.expression))){
      const hondo = nombres(st, true), u = usa(hondo) || [...hondo].find(x => LLENAN.has(x)) || directa(nombres(st));
      if (!u) continue;
      if (hondo.has('cplConTextos')) continue; /* el arranque: lo que necesita las tablas ya va con cplConTextos() */
      if (st.type !== 'ExpressionStatement') throw new Error(`Esta sentencia usa «${u}», que llega después: ` + cod.slice(st.start, st.start + 80));
      cola.push(cod.slice(st.start, st.end).replace(/;?\s*$/, ';')); cambios.push({ini: st.start, fin: st.end, txt: ''});
    }
  }
  const faltan = [...TARDE].filter(x => !vistas.has(x)); if (faltan.length) throw new Error('No están en el programa (TARDE, en aligerar.js): ' + faltan.join(', '));
  const marca = 'const TXT = {aparte:false,', p = aplicar(cod, cambios); if (!p.includes(marca)) throw new Error('No se encontró TXT en 245-complementos-al-final.js');
  return {programa: p.replace(marca, 'const TXT = {aparte:true,'), textos: textos.join('\n') + '\ncplTextos();', cola: cola.join('\n') + '\ncplCola();'};
}

/* 3: separa las constantes de puro texto (datos fijos) del programa */
function separarDatos(cod, acorn){
  const ast = acorn.parse(cod, {ecmaVersion: 'latest'});
  const datos = [], cambios = [];
  for (const st of ast.body){
    if (st.type !== 'VariableDeclaration' || st.declarations.length !== 1) continue;
    const d = st.declarations[0];
    if (d.id.type !== 'Identifier' || !d.init || DATOS_EN_PROGRAMA.has(d.id.name)) continue;
    if (!esPuro(d.init) || st.end - st.start < DATOS_MIN) continue;
    datos.push(cod.slice(st.start, st.end).replace(/;?\s*$/, ';'));
    cambios.push({ini: st.start, fin: st.end, txt: ''});
  }
  return {programa: aplicar(cod, cambios), datos: datos.join('\n')};
}

function revisarNombre(textos){
  const malos = [];
  for (const [archivo, t] of textos){
    const sin = t.replace(NOMBRE_PERMITIDO, '');
    for (const re of [/V[ií]ctor\b/g, /\bValdez\b/g, /drive\.google\.com\/drive\/folders\/[A-Za-z0-9_-]{20,}/g, /drive\.google\.com\/file\/d\/[A-Za-z0-9_-]{20,}/g]){
      let m; while ((m = re.exec(sin))) malos.push(`${archivo}: «${sin.slice(Math.max(0, m.index - 50), m.index + 60).replace(/\s+/g, ' ')}»`);
    }
  }
  if (malos.length) throw new Error('El programa publicado todavía tiene datos personales. Sacalos de la página fuente o sumalos a la lista permitida si no son tuyos:\n' + malos.slice(0, 10).join('\n'));
}

/* El diseño de la pantalla de espera, tomado de fuente/estilo.css: los renglones que hablan solo de ella */
function estiloEspera(css, lightningcss){
  const L = css.split('\n').filter(r => /^(\.splash|\.sp-(in|flor|nom|tag|bar|lento)\b|@keyframes sp-|@media \(prefers-reduced-motion:reduce\)\{\.sp-|:root\{--marca-verde)/.test(r));
  if (L.length < 12) throw new Error('Falta el diseño de la pantalla de espera en fuente/estilo.css');
  const t = 'body{margin:0}:root{--f-ui:"Asap","Figtree",system-ui,-apple-system,"Segoe UI",sans-serif;--f-doc-serif:var(--f-ui)}\n' + L.join('\n');
  return lightningcss.transform({filename: 'espera.css', code: Buffer.from(t), minify: true}).code.toString();
}

async function aligerar(destino){
  const {terser, acorn, lightningcss} = modulos();
  const ix = /\.html?$/.test(destino) ? path.resolve(destino) : path.join(destino, 'index.html'), dir = path.dirname(ix);
  let h = fs.readFileSync(ix, 'utf8');
  if (/<script src="datos-[0-9a-f]+\.js">/.test(h) || /<link rel="stylesheet" href="estilo-/.test(h)) throw new Error('Este index.html ya pasó por aligerar.js. Armalo de nuevo con construir_android.js.');
  const ma = h.match(/<script src="(app-[0-9a-f]+\.js)"><\/script>/);
  if (!ma) throw new Error('No se encontró el programa (app-<código>.js) en index.html');
  const avisos = [];
  const original = fs.readFileSync(path.join(dir, ma[1]), 'utf8');

  const cod = limpiar(original, acorn, avisos);
  const tarde = separarTarde(cod, acorn);
  const sep = separarDatos(tarde.programa, acorn);
  const fmt = {compress: false, mangle: false, ecma: 2020, format: {comments: false}};
  const prog = (await terser.minify(sep.programa, fmt)).code;
  const datos = (await terser.minify(sep.datos, fmt)).code;
  /* Lo que abre los datos cifrados va dentro de index.html, porque tiene que correr antes que todo */
  const mc = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('lapacho-cifrado-v1'));
  if (!mc) throw new Error('No se encontró el programa de los datos cifrados (fuente/cifrado.js) en index.html');
  const cifrado = (await terser.minify(mc[1], {...fmt, mangle: true})).code;
  h = h.replace(mc[0], () => `<script>${cifrado}</script>`);
  /* Desde la versión 308 los complementos se publican juntos, en complementos/todos-<código>.js, que baja cuando «Hoy» ya se
     ve. Cada uno va en su try: si uno falla, los demás siguen, y el error se ve igual (se vuelve a lanzar aparte). */
  const comps = COMPLEMENTOS.filter(c => fs.existsSync(path.join(dir, c)));
  if (comps.length < COMPLEMENTOS.length) avisos.push('Aviso: faltan complementos junto a index.html: ' + COMPLEMENTOS.filter(c => !comps.includes(c)).join(', '));
  const junto = 'cplTodos((function(){\n' + tarde.cola + '\n' + comps.map(c => {
    const t = fs.readFileSync(path.join(dir, c), 'utf8');
    if (acorn.parse(t, {ecmaVersion: 2022}).body.some(n => n.type !== 'ExpressionStatement')) throw new Error(`${c}: un complemento tiene que ir entero adentro de una función, porque se publican todos en un archivo`);
    return `try {\n${t}\n} catch (e) { setTimeout(() => { throw e; }, 0); }`;
  }).join('\n') + '\nwindow.dispatchEvent(new Event("lp-completo"));\n}));';
  const todos = (await terser.minify(junto, {...fmt, mangle: true})).code, textos = (await terser.minify(tarde.textos, fmt)).code;
  revisarNombre([['programa', prog], ['datos', datos], ['cifrado', cifrado], ['complementos', todos], ['textos', textos]]);

  /* El diseño: un solo bloque <style> en la cabecera, que pasa a su propio archivo */
  const estilos = [...h.matchAll(/<style>([\s\S]*?)<\/style>/g)];
  if (estilos.length !== 1) throw new Error(`Se esperaba un solo bloque <style> en index.html y hay ${estilos.length}`);
  const css = lightningcss.transform({filename: 'estilo.css', code: Buffer.from(estilos[0][1]), minify: true, errorRecovery: true});
  (css.warnings || []).slice(0, 5).forEach(w => avisos.push('CSS: ' + w.message));
  const cssTxt = css.code.toString();

  const nP = `app-${hash(prog)}.js`, nD = `datos-${hash(datos)}.js`, nE = `estilo-${hash(cssTxt)}.css`;
  for (const f of fs.readdirSync(dir)) if (/^(app|datos)-[0-9a-f]+\.js$|^estilo-[0-9a-f]+\.css$/.test(f) && ![nP, nD, nE].includes(f)) fs.unlinkSync(path.join(dir, f));
  fs.writeFileSync(path.join(dir, nP), prog);
  fs.writeFileSync(path.join(dir, nD), datos);
  fs.writeFileSync(path.join(dir, nE), cssTxt);

  const nC = `complementos/todos-${hash(todos)}.js`, nT = `complementos/textos-${hash(textos)}.js`;
  for (const f of fs.readdirSync(path.join(dir, 'complementos'))) if (/^(todos|textos)-[0-9a-f]+\.js$/.test(f) && ![nC, nT].includes('complementos/' + f)) fs.unlinkSync(path.join(dir, 'complementos', f));
  fs.writeFileSync(path.join(dir, nC), todos);
  fs.writeFileSync(path.join(dir, nT), textos);
  /* Lo primero que se ve es la pantalla de espera: su diseño va adentro de la página y el resto, detrás de ella. Con la hoja
     de estilos en la cabecera, la pantalla quedaba en blanco hasta que terminaba de bajar. */
  h = h.replace(estilos[0][0], () => `<style id="lp-ini">${estiloEspera(estilos[0][1], lightningcss)}</style>`);
  const conEspera = h.replace(/(<div class="splash" id="splash"[\s\S]*?)(\n\s*<a class="skip")/, (m, a, z) => `${a}\n<link rel="stylesheet" href="${nE}">${z}`);
  if (conEspera === h) throw new Error('No se encontró la pantalla de espera (#splash) al comienzo de #app');
  h = conEspera;
  /* «defer»: se pide y corre después del programa, sin frenar lo que ya se ve. Va sin «preload», para que no compita */
  h = h.replace(ma[0], () => `<script src="${nD}"></script>\n<script src="${nP}"></script>\n<script src="${nT}" defer></script>\n<script src="${nC}" defer></script>`);
  /* El service worker baja todo de nuevo para guardarlo: recién cuando la página terminó */
  const sw = 'navigator.serviceWorker.register("sw.js").catch(e => console.warn("sw", e));';
  if (!h.includes(sw)) throw new Error('No se encontró el registro del service worker');
  h = h.replace(sw, () => `window.addEventListener("load", () => { ${sw} }, {once:true});`);
  /* Idioma de la página: español de la Argentina, para que los lectores de pantalla pronuncien como acá.
     data-espera: todavía faltan los complementos (ver fuente/programa/245-complementos-al-final.js) */
  if (!/<html lang="es">/.test(h)) throw new Error('No se encontró <html lang="es">');
  h = h.replace(/<html lang="es">/, '<html lang="es-AR" data-espera>');
  /* Desde la versión 214: política de seguridad de la página. El navegador solo ejecuta los archivos propios y los de Google
     y de respaldo que Lapacho usa; un «onerror=» o un script metidos en un dato no corren. Los scripts escritos dentro de
     index.html se permiten por su huella, así que esto va al final, cuando la página ya no cambia. De los sitios que alojan
     cualquier paquete se nombra solo el que usa Lapacho, con su versión: si se cambia una versión en la página, cambiarla acá. */
  const huellas = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${require('crypto').createHash('sha256').update(m[1]).digest('base64')}'`);
  const csp = politica(huellas);
  /* Con esa etiqueta, Chrome deja de adelantar las descargas y baja los archivos de a uno: se los pide de entrada */
  const antes = [...h.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => `<link rel="preload" as="script" href="${m[1]}">`).join('\n');
  if (!/<meta charset="utf-8">/i.test(h)) throw new Error('No se encontró <meta charset> para poner la política de seguridad');
  h = h.replace(/<meta charset="utf-8">/i, m => `${m}\n<meta http-equiv="Content-Security-Policy" content="${csp}">\n${antes}`);
  fs.writeFileSync(ix, h);

  const vj = path.join(dir, 'version.json');
  if (fs.existsSync(vj)){ const v = JSON.parse(fs.readFileSync(vj, 'utf8')); v.app = nP; v.datos = nD; v.estilo = nE; fs.writeFileSync(vj, JSON.stringify(v) + '\n'); }
  const kb = n => Math.round(n / 1024) + ' KB';
  console.log(`Aligerado: programa ${kb(original.length)} → ${kb(prog.length)} (${nP}), datos fijos ${kb(datos.length)} (${nD}), diseño ${kb(estilos[0][1].length)} → ${kb(cssTxt.length)} (${nE}), index.html ${kb(h.length)}.`);
  avisos.forEach(a => console.log(a));
  return {programa: nP, datos: nD, estilo: nE};
}

module.exports = aligerar;
module.exports.revisarNombre = revisarNombre;
module.exports.politica = politica;
module.exports.sitioCuenta = sitioCuenta;
if (require.main === module){
  const dir = process.argv[2];
  if (!dir){ console.error('Uso: node herramientas/aligerar.js <index.html o su carpeta>'); process.exit(1); }
  aligerar(path.resolve(dir)).catch(e => { console.error(e.message || e); process.exit(2); });
}
