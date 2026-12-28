// Lo publicado tiene que ser exactamente lo que sale de fuente/, y fuente/ no puede tener datos del autor.
const { spawnSync } = require('child_process'), path = require('path');
const r = spawnSync(process.execPath, [path.join(__dirname, '..', 'herramientas', 'comprobar.js')], {encoding:'utf8'});
process.stdout.write(r.stdout + r.stderr); process.exit(r.status);
