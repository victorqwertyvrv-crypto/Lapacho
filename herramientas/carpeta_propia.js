/* Dónde guardan las herramientas lo que bajan de npm para no bajarlo cada vez: una carpeta del usuario, que nadie más puede
   escribir. En la carpeta temporal, que comparten todos, otra persona podría dejar antes un programa con ese nombre. */
const fs = require('fs'), os = require('os'), path = require('path');
module.exports = nombre => {
  const dir = path.join(os.homedir(), '.cache', 'lapacho', nombre);
  fs.mkdirSync(dir, {recursive: true, mode: 0o700});
  const e = fs.lstatSync(dir);
  if (process.getuid && (e.uid !== process.getuid() || (e.mode & 0o022))) throw new Error(`${dir} la puede escribir otra persona: revisala o borrala`);
  return dir;
};
