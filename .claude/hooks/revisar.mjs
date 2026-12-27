// Después de cada cambio de Claude, revisa el archivo con html-validate (HTML)
// o Biome (JavaScript, CSS y JSON) y le pasa a Claude solo los errores.
// Si el programa no está instalado, no hace nada. Todo corre en el equipo.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

let datos = null;
try { datos = JSON.parse(readFileSync(0, "utf8")); } catch { process.exit(0); }
const archivo = datos?.tool_input?.file_path;
if (!archivo) process.exit(0);
const raiz = process.env.CLAUDE_PROJECT_DIR || datos.cwd || process.cwd();
const rel = path.relative(raiz, archivo);
if (!rel || rel.startsWith("..")) process.exit(0);

const hay = (prog) => spawnSync("sh", ["-c", `command -v ${prog}`], { stdio: "ignore" }).status === 0;
const ext = path.extname(archivo).toLowerCase();
let salida = "";

if (ext === ".html" && hay("html-validate")) {
  const r = spawnSync("html-validate", ["--formatter", "text", archivo], { cwd: raiz, encoding: "utf8", timeout: 20000 });
  const errores = (r.stdout || "").split("\n").filter((l) => l.includes(" error "));
  if (errores.length) {
    salida = `html-validate encontró ${errores.length} errores en ${rel}` +
      (errores.length > 15 ? " (van los primeros 15)" : "") + ":\n" + errores.slice(0, 15).join("\n");
  }
} else if ([".js", ".mjs", ".css", ".json"].includes(ext) && hay("biome")) {
  const r = spawnSync("biome", ["lint", "--diagnostic-level=error", "--max-diagnostics=10", "--colors=off", archivo], { cwd: raiz, encoding: "utf8", timeout: 20000 });
  const texto = ((r.stdout || "") + (r.stderr || "")).trim();
  if (r.status !== 0 && !/No files were processed|ignored/.test(texto)) {
    salida = `Biome encontró errores en ${rel}:\n` + texto.split("\n").slice(0, 80).join("\n");
  }
}

if (salida) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "PostToolUse",
    additionalContext: salida + "\nSi los causó este cambio, corregilos. Si ya estaban antes, no los toques sin que te lo pidan." } }));
}
process.exit(0);
