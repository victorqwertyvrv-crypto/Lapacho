# Lapacho

Planificador de clases para docentes de secundaria de Tucumán (Argentina). Es una PWA instalable en Android que funciona sin conexión. Todo el texto de la interfaz y de la documentación está en español rioplatense; mantené ese idioma y el voseo.

Funciones principales: planificaciones, «Mi curso» (asistencia, seguimiento de estudiantes), modo aula, «Mi legajo» (cargos, horas, antigüedad), noticias para docentes, generación de documentos (PDF con jsPDF, Word) y lectura de texto en fotos (OCR).

## Estructura del repositorio

- `index.html`: página de la aplicación instalada, con el CSS. Unos 400 KB.
- `lib/`: jsPDF y pdf.js (con su worker), separados de `index.html` desde la versión 131. Los genera `construir_android.js` desde `node_modules`; llevan la versión de la librería en el nombre.
- `app-<código>.js`: el programa principal (unos 4 MB), separado de `index.html`. El código del nombre sale del contenido. Siempre se sube junto con `index.html`.
- `sw.js`: service worker. La constante `VERSION` se cambia solo si cambia la lista de archivos o la carpeta `ocr/`.
- `manifest.json`: nombre, colores (`#1F6B52`), íconos y atajos («Pasar lista», «Modo aula», nueva planificación).
- `version.json`: versión publicada; la app instalada lo consulta para avisar que hay una nueva.
- `noticias.json`: noticias para docentes. Si se edita, hay que subir la fecha `act`; no hace falta tocar `index.html`.
- `lapacho-config.js`: ID de cliente de Google para sincronizar con Drive (permiso `drive.file`). No es secreto.
- `ocr/`: Tesseract.js y el modelo en español para leer fotos sin internet.
- `herramientas/construir_android.js`: arma `index.html` y `app-<código>.js` a partir de la página publicada como artifact. Ver `herramientas/LEEME.md`.
- `LEEME.txt`: guía de publicación en GitHub Pages, instalación, APK y configuración de Google Drive.
- `icon-*.png`: íconos de la app y de los atajos.

## Cómo se publica

- Se sirve con GitHub Pages desde la rama `main` (`.nojekyll` presente).
- `index.html`, `app-*.js` y `lib/` son archivos generados: no se editan a mano. La fuente es la página publicada de Lapacho; se reconstruye con `node herramientas/construir_android.js <pagina.html> index.html`.
- Los commits siguen el formato «Versión N: descripción» (la versión actual está en `version.json`).
- Al subir una versión nueva, usar `git add -A` para incluir el borrado del `app-*.js` anterior.
- Después de cada mejora, con las pruebas pasadas, abrir el pull request hacia `main` sin preguntar (lo pidió el dueño del repositorio). La fusión la hace él.

## Reglas importantes

- No hay datos de estudiantes, docentes ni claves en el repositorio, y es público. Nunca agregar planillas, fotos, copias de seguridad ni credenciales.
- Los datos del docente viven en el navegador (IndexedDB y localStorage), no en el servidor.
- `version.json`, `noticias.json` y la configuración de Drive no se guardan en caché del service worker (o van primero por la red); no cambiar esa estrategia sin revisar `sw.js`.
- No hay sistema de compilación ni pruebas automáticas en el repositorio.

## Skills

- `.claude/skills/frontend-design`: skill de diseño de interfaces (de github.com/anthropics/skills).
