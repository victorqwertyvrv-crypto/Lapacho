# Lapacho

Planificador de clases para docentes de secundaria de Tucumán (Argentina). Es una PWA instalable en Android que funciona sin conexión. Todo el texto de la interfaz y de la documentación está en español rioplatense; mantené ese idioma y el voseo.

Funciones principales: planificaciones, «Mi curso» (asistencia, seguimiento de estudiantes), modo aula, «Mi legajo» (cargos, horas, antigüedad), noticias para docentes, generación de documentos (PDF con jsPDF, Word) y lectura de texto en fotos (OCR).

## Estructura del repositorio

- `index.html`: página de la aplicación instalada. Unos 85 KB desde la versión 148 (antes traía el CSS adentro).
- `lib/`: jsPDF y pdf.js (con su worker), separados de `index.html` desde la versión 131. Los genera `construir_android.js` desde `node_modules`; llevan la versión de la librería en el nombre.
- `app-<código>.js`: el programa principal (unos 3 MB, sin comentarios), separado de `index.html`. El código del nombre sale del contenido. Siempre se sube junto con `index.html`.
- `datos-<código>.js` (desde la versión 148): los datos fijos que estaban dentro del programa (escuelas, colectivos, diseños curriculares, biblioteca). Se carga antes del programa. Si una versión no los cambia, el nombre no cambia y el celular no los vuelve a bajar.
- `estilo-<código>.css` (desde la versión 148): el diseño, que antes iba dentro de `index.html`.
- `complementos/`: código propio del repositorio que no sale de la página fuente y se carga después del programa. `normativa.js` aplica `normativa.json`; `modo-simple.js` deja elegir qué grupos de herramientas se ven en «Más»; `carga-sge.js` suma «Cargar de a una» en «Para entregar» (una nota por vez, comparación del orden con la lista de SGE, coma o punto); `informe.js` suma «Compartir el informe» en Diagnóstico; `celular.js` pone las pestañas en filas, arregla los títulos de la hoja A4 en modo oscuro y agranda botones chicos; `egresados.js` suma «Acto de egresados» (datos, nómina, orden del acto con texto de locución, tareas y documentos; guarda en `planificador-egresados-v1`); `letra-grande.js` arregla lo que se desarmaba con la letra del celular agrandada (grillas con ancho mínimo fijo, barra de abajo, aviso de Deshacer, accesos de «Hoy» y palabras largas en la hoja; solo estilos). `ia-rapida.js` suma «Pedidos a la IA» (trece pedidos, entre ellos disparador, ejemplos de la vida real, errores frecuentes, vocabulario y tablero de opciones, armados con la planificación abierta; copia el pedido sin datos personales y abre Claude, Gemini o ChatGPT; no manda nada por su cuenta y se oculta con «Usar Lapacho sin IA»); `preguntas-aula.js` suma «Jugar y compartir» en «Preguntas y pruebas» (juego por equipos para proyectar, llevar las preguntas a Google Forms o Classroom con un script de Apps Script, texto o CSV, y pegar preguntas que respondió la IA al banco; no guarda claves nuevas); `carteles.js` suma «Carteles para el aula» (efeméride, aviso, palabras del tema o cartel libre en PDF A4, y un botón «Cartel A4» en cada efeméride; no guarda nada). `lectura.js` suma «Dificultad de un texto» (índice INFLESZ, oraciones largas y palabras difíciles, calculado en el teléfono; no guarda el texto); `ruido.js` suma «Ruido del aula» (semáforo con el micrófono, solo mide el volumen: no graba, no guarda ni envía audio; guarda solo el límite en `lapacho-ruido-limite`); `accesible.js` suma la versión accesible de la prueba y de la ficha en Word y PDF (letra grande, más interlineado, sin cursiva, alineado a la izquierda); `tarjetas.js` suma «Tarjetas A, B, C y D» (PDF para imprimir, con color y forma por letra; no guarda nada); `banco-compartido.js` suma «Compartir con colegas», «Práctica por QR para estudiantes» y «Abrir preguntas de un colega» (las preguntas viajan comprimidas dentro del enlace `#/preguntas/P1.…` o `#/practica/P1.…`, sin servidor, pasadas por `iaAnonimizar` y sin ids ni datos del docente; en la práctica las respuestas quedan solo en memoria del celular del estudiante y no se guardan ni se envían); `notas-ponderadas.js` suma «Pesos de las notas» en Mi curso > Notas (con `c.ponderar` activado, `promPeriodo` pasa a ser el promedio ponderado por `e.w` de cada evaluación, peso 1 si no tiene y 0 para que no cuente; sin `c.ponderar` llama a la función original, así que nada cambia; el promedio anual sigue siendo el de los períodos); `recomendar.js` suma «Recomendar Lapacho» en Ajustes y en Compartir (mensaje con el enlace a la aplicación para WhatsApp, compartir o copiar, QR, pantalla grande y cartel A4 en PDF; no lleva datos del docente ni de cursos), «Instalar Lapacho» cuando el navegador lo ofrece y una bienvenida única para quien abre por primera vez un enlace de un colega (`#/abrir/` o `#/preguntas/`, nunca en la práctica de estudiantes); guarda solo `lapacho-bienvenida`); `otra-ventana.js` avisa cuando Lapacho está abierto en dos pestañas o en la app instalada y el navegador a la vez y otra ventana guardó cambios (evento `storage` y, al volver a la ventana, comparación de huellas de las claves `planificador-*` y `lapacho-*`, salvo las que la app toca sola al abrir): muestra «Recargar» y, hasta recargar, no deja escribir esas claves para no pisar lo de la otra ventana; no guarda nada propio); `mapa-aula.js` suma en Mi curso > Asistencia la vista «Mapa del aula» (bancos en grilla con el pizarrón arriba; tocar un banco pasa de sin marcar a P, A, T, R y otra vez sin marcar, con `marcarAsis`, así que la asistencia es la misma de la lista), «Acomodar bancos» (filas y columnas de 1 a 10, por orden de lista, al azar o cambiando dos bancos de lugar) y «Mapa en PDF» (A4 apaisado); envuelve `htmlAsis` y guarda solo `c.mapa = {ver, fi, co, pos}` dentro del curso). Estos sí se editan a mano; un complemento nuevo se agrega también a `COMPLEMENTOS` en `aligerar.js`.
- `normativa.json` (desde la versión 148): fechas, fuentes y listas que cambian seguido (cierre del año, calendario, capacitaciones con puntaje, normas de puntaje, licencias). Se actualiza sin publicar otra versión; subir la fecha `act` al editarlo. Los enlaces tienen que empezar con `https://`.
- `sw.js`: service worker. La constante `VERSION` se cambia solo si cambia la lista de archivos o la carpeta `ocr/`.
- `manifest.json`: nombre, colores (`#1F6B52`), íconos y atajos («Pasar lista», «Modo aula», nueva planificación).
- `version.json`: versión publicada; la app instalada lo consulta para avisar que hay una nueva.
- `noticias.json`: noticias para docentes. Si se edita, hay que subir la fecha `act`; no hace falta tocar `index.html`.
- `lapacho-config.js`: ID de cliente de Google para sincronizar con Drive (permiso `drive.file`). No es secreto.
- `ocr/`: Tesseract.js y el modelo en español para leer fotos sin internet.
- `herramientas/construir_android.js`: arma `index.html` y `app-<código>.js` a partir de la página publicada como artifact y al final llama a `herramientas/aligerar.js`. Ver `herramientas/LEEME.md`.
- `herramientas/aligerar.js`: saca del programa los enlaces a la carpeta de Drive del autor y los comentarios, separa datos y diseño, compacta el programa y suma los complementos. Corta la publicación si queda un nombre o un enlace personal conocido.
- `LEEME.txt`: guía de publicación en GitHub Pages, instalación, APK y configuración de Google Drive.
- `icon-*.png`: íconos de la app y de los atajos.

## Cómo se publica

- Se sirve con GitHub Pages desde la rama `main` (`.nojekyll` presente).
- `index.html`, `app-*.js`, `datos-*.js`, `estilo-*.css` y `lib/` son archivos generados: no se editan a mano. La fuente es la página publicada de Lapacho; se reconstruye con `node herramientas/construir_android.js <pagina.html> index.html`.
- Los commits siguen el formato «Versión N: descripción» (la versión actual está en `version.json`).
- Al subir una versión nueva, usar `git add -A` para incluir el borrado del `app-*.js`, `datos-*.js` y `estilo-*.css` anteriores.
- Toda versión nueva se arma con `construir_android.js` (que ya llama a `aligerar.js`). Si se arma sin `aligerar.js`, vuelven los enlaces personales de Drive y el programa pesado.
- Después de cada mejora, con las pruebas pasadas, abrir el pull request hacia `main` sin preguntar (lo pidió el dueño del repositorio). La fusión la hace él.

## Reglas importantes

- No hay datos de estudiantes, docentes ni claves en el repositorio, y es público. Nunca agregar planillas, fotos, copias de seguridad ni credenciales.
- Los datos del docente viven en el navegador (IndexedDB y localStorage), no en el servidor.
- `version.json`, `noticias.json`, `normativa.json` y la configuración de Drive no se guardan en caché del service worker (o van primero por la red); no cambiar esa estrategia sin revisar `sw.js`.
- El programa publicado no lleva el nombre del autor ni enlaces a su Drive. `aligerar.js` lo controla; si aparece uno nuevo, sacarlo de la página fuente.
- No hay sistema de compilación ni pruebas automáticas en el repositorio.

## Skills

- `.claude/skills/frontend-design`: skill de diseño de interfaces (de github.com/anthropics/skills).
