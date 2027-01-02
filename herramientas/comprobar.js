/* Comprueba que la aplicación publicada (index.html, app-, datos-, estilo-, version.json y las librerías de PDF) sea
   exactamente la que sale de la carpeta fuente/. No cambia nada: construye en una carpeta temporal y compara byte a byte.
   Uso:  node herramientas/comprobar.js */
const fs = require('fs'), os = require('os'), path = require('path');
const { execFileSync } = require('child_process');
const {armar, RX_PERSONAL} = require('./armar_pagina.js'), {revisarNombre} = require('./aligerar.js');
const RAIZ = path.join(__dirname, '..'), GENERADO = /^(index\.html|version\.json|(app|datos)-[0-9a-f]+\.js|estilo-[0-9a-f]+\.css|complementos\/(todos|textos)-[0-9a-f]+\.js)$/;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lapacho-comprobar-')), mal = [];
try {
  /* La fuente es pública, también sus comentarios, que no llegan a la aplicación */
  const pagina = armar(); revisarNombre([['fuente/', pagina]]);
  if (RX_PERSONAL.test(pagina)) mal.push('fuente/ tiene un bloque «lapacho-personal»');
  fs.cpSync(path.join(RAIZ, 'complementos'), path.join(tmp, 'complementos'), {recursive: true});
  console.log(execFileSync(process.execPath, [path.join(__dirname, 'construir_android.js'), path.join(RAIZ, 'fuente'), path.join(tmp, 'index.html')], {encoding: 'utf8'}).trim());
  const ver = d => [...fs.readdirSync(d), ...fs.readdirSync(path.join(d, 'complementos')).map(f => 'complementos/' + f)].filter(f => GENERADO.test(f)), aca = ver(RAIZ), alla = ver(tmp);
  aca.filter(f => !alla.includes(f)).forEach(f => mal.push(`${f} está publicado y no sale de fuente/`));
  alla.filter(f => !aca.includes(f)).forEach(f => mal.push(`${f} sale de fuente/ y no está publicado`));
  const iguales = [...alla.filter(f => aca.includes(f)), ...fs.readdirSync(path.join(tmp, 'lib')).map(f => 'lib/' + f)];
  for (const f of iguales){
    const p = path.join(RAIZ, f);
    if (!fs.existsSync(p)) mal.push(`${f} no está en el repositorio`);
    else if (!fs.readFileSync(p).equals(fs.readFileSync(path.join(tmp, f)))) mal.push(`${f} es distinto del que sale de fuente/`);
    else console.log('igual', f);
  }
} catch (e) { mal.push(e.stderr || e.message); }
finally { fs.rmSync(tmp, {recursive: true, force: true}); }
if (mal.length){ mal.forEach(m => console.error('MAL', m)); console.error('Volvé a construir: node herramientas/construir_android.js fuente index.html'); process.exit(1); }
console.log('TODO BIEN: lo publicado sale de fuente/');
