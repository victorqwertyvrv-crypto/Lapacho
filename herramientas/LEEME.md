# Herramientas para publicar Lapacho

El código de Lapacho está en dos lugares: `fuente/` (la página: pantallas, diseño y programa) y `complementos/` (lo que
se carga después). De ahí salen `index.html`, `app-<código>.js`, `datos-<código>.js`, `estilo-<código>.css` y
`version.json`, que nunca se cambian a mano.

    node herramientas/construir_android.js fuente index.html     construye la aplicación
    node herramientas/comprobar.js                               comprueba que lo publicado salga de fuente/

`comprobar.js` construye en una carpeta temporal y compara byte a byte; tarda unos diez segundos y no cambia nada. También
corre con las demás pruebas (`pruebas/fuente.js`). Las versiones de `terser`, `acorn` y `lightningcss` están fijas en
`aligerar.js`, porque con otra el mismo código da archivos distintos: si se cambian, hay que volver a construir.

## La carpeta fuente/

- `pagina.html`: el HTML. Las marcas `/*@@…*/` dicen dónde entra cada parte; `armar_pagina.js` las reemplaza.
- `estilo.css`: el diseño.
- `cifrado.js`: abre los datos cuando están protegidos con contraseña. Corre antes que todo lo demás y va dentro de `index.html`.
- `programa/`: el programa, en archivos que se unen en el orden de su número y forman un solo script. Comparten todo: una
  función de un archivo se usa desde otro. Los números van de diez en diez para poder intercalar uno. Los archivos siguen
  el orden en que se escribió el programa, así que una pantalla puede tener partes en más de uno: conviene buscar por el
  nombre de la función.
- jsPDF y pdf.js no están ahí: se toman de `lib/`, igual que noble-ciphers, que usa `cifrado.js`.

El repositorio es público y `fuente/` lleva también los comentarios, que no llegan a la aplicación. No escribir ahí nombres
de personas, enlaces a archivos propios ni datos de una escuela o un curso real: `comprobar.js` reconoce solo los del autor.

## La copia privada

    node herramientas/armar_pagina.js <salida.html> --conservar <página-anterior.html>

Arma la página entera en un solo archivo, para usarla fuera del sitio. Con `--conservar` pasa el bloque
`lapacho-personal` de la copia anterior, que tiene los enlaces a los libros propios de quien la usa. Ese archivo no se sube
al repositorio, y `construir_android.js` lo rechaza.

## Cómo se construye

`construir_android.js` junta `fuente/` en una página, la abre con Chromium, usa su función «descargarSinConexion» (que incluye jsPDF y pdf.js) y le suma
el manifest, el ícono, `lapacho-config.js` y el registro del service worker. Desde la versión 77 (22/11/2026) además
saca el programa principal a `app-<código>.js` (el código sale del contenido) y borra el de la versión anterior: el
service worker lo guarda y Chrome conserva el programa ya compilado, así que la app abre unas dos veces más rápido
desde la segunda vez. Subir siempre `index.html` y su `app-<código>.js` juntos.

Desde la versión 131 (09/12/2026) también saca jsPDF y pdf.js (unos 1,7 MB) a la carpeta `lib/`, copiándolos de
`node_modules`. En `index.html` queda solo una referencia (`data-src`) y la app los descarga recién al armar un PDF o
leer uno; el service worker los guarda para usarlos sin internet. Así `index.html` pasa de 2,1 MB a 400 KB y la
primera apertura es más rápida.

Desde la versión 296, pdf.js (4.10.38) sale de `preparar_pdfjs.js`, que lo baja de npm y lo pasa de módulo a script común
con esbuild. `node herramientas/preparar_pdfjs.js` lo deja en `lib/`; el comienzo de ese archivo dice qué más cambiar al
pasar a otra versión.

Desde la versión 148 (13/12/2026), al terminar llama a `aligerar.js`, que también se puede correr solo:

    node herramientas/aligerar.js index.html

Qué hace `aligerar.js`:
- Saca los comentarios del código y, si quedara alguno, los enlaces a archivos de Drive del autor (en `fuente/` ya no
  están). Si después queda un nombre o un enlace personal conocido, corta con un aviso.
- Pasa `NORMA_REVISION` y `CAPAC_ACT` de `const` a `let`, para que `complementos/normativa.js` las actualice desde
  `normativa.json`.
- Separa los datos fijos (constantes de puro texto de más de 1,5 KB, salvo `NOVEDADES`) en `datos-<código>.js` y el
  diseño en `estilo-<código>.css`. Si una versión no los cambia, el celular no los vuelve a bajar.
- Compacta el programa (sin comentarios ni espacios de más; los nombres no se tocan).
- Suma después del programa los complementos: `normativa.js`, `modo-simple.js`, `carga-sge.js` (cargar las notas en
  SInIDE-SGE de a una y comparar el orden), `informe.js` (compartir el informe de problemas desde Diagnóstico),
  `celular.js` (pestañas en filas, hoja A4 legible en modo oscuro y botones más fáciles de tocar), `egresados.js`
  (organizar el acto de egresados: guion, nómina para los diplomas y tareas), `letra-grande.js`
  (que nada se salga de la pantalla cuando el celular tiene la letra agrandada), `ia-rapida.js` (pedidos a la IA
  de un toque, para pegar en Claude, Gemini o ChatGPT), `preguntas-aula.js` (juego de preguntas por equipos y
  preguntas para Google Forms o Classroom), `carteles.js` (carteles A4 con letra grande), `lectura.js` (dificultad de
  un texto, sin conexión), `ruido.js` (medidor de ruido que no graba), `accesible.js` (prueba y ficha en versión
  accesible), `tarjetas.js` (tarjetas A, B, C y D para imprimir), `banco-compartido.js` (compartir el banco de
  preguntas con colegas y práctica por QR para estudiantes, sin servidor), `notas-ponderadas.js` (peso de cada
  evaluación por curso; sin pesos, el promedio es el de siempre) `recomendar.js` (recomendar Lapacho con
  mensaje, QR y cartel, instalarla y bienvenida para quien llega por el enlace de un colega), `otra-ventana.js`
  (aviso cuando Lapacho está abierto en dos ventanas, para que una no borre lo que se guardó en la otra),
  `mapa-aula.js` (mapa del aula en Asistencia: tomar lista tocando los bancos, acomodarlos y bajar el mapa en PDF),
  `sopa-crucigrama.js` (sopa de letras y crucigrama con las palabras del tema, en PDF A4 con soluciones),
  `bingo-memotest.js` (bingo con cartones distintos y llamado para proyectar, y memotest en cartas para recortar,
  con las mismas palabras de la sopa), `adivina.js` (ahorcado sin horca para proyectar y ficha con letras
  mezcladas o que faltan, también con esas palabras), `abecedario.js` (una palabra del tema por letra, con su pista: rueda para proyectar
  con reloj y ficha para imprimir), `palabras-qr.js` (un QR para que cada estudiante repase esas palabras en su
  celular, con tarjetas o escribiéndolas; no se guarda ni se envía nada), `palabras-juegos.js` (pasa de un juego de
  palabras a otro sin cerrar y trae las palabras de la planificación), `palabras-ia.js` (pide esas palabras a
  Claude, Gemini o ChatGPT con el tema de la planificación y ordena la lista al pegarla) y `ruleta-temas.js` (juego de preguntas por equipos para
  proyectar: la ruleta elige el tema y cada acierto gana la flor de ese tema; usa el banco de preguntas). Desde la
  versión 153 se suman `librerias.js` (carga las librerías de `lib/` recién cuando se usan), `formulas.js` (fórmulas
  entre signos $ con KaTeX, y como texto legible en Word y PDF), `leer-qr.js` (leer un QR con la cámara),
  `graficos-curso.js` (gráficos de asistencia y notas del curso), `mapa-mental.js` (mapas mentales con markmap),
  `buscador-tolerante.js` (el buscador de herramientas encuentra parecidas aunque haya errores de tipeo) y
  `ordenar-arrastrando.js` (orden de las preguntas de la prueba y de los momentos del acto, arrastrando). Después
  de la 154 se suman `calculadora.js` (cuentas y pasajes de unidades con math.js), `funciones.js` (graficar
  funciones con function-plot), `simulaciones.js` (caída libre, choques y plano inclinado con matter.js),
  `tabla-periodica.js` (tabla periódica con los datos de `lib/tabla-periodica-2026-12.json`), `juntar-pdf.js`
  (un solo PDF con varios, con pdf-lib), `recortar-foto.js` (recortar y girar la foto antes de leer el texto, con
  Cropper.js) y `festejo.js` (papelitos con canvas-confetti cuando gana un equipo en los juegos). Para «Cuadros y
  diagramas» se suman `cuadros.js` (diagramas con Mermaid y cuadros sinóptico, comparativo, T y SQA),
  `cuadros-cronograma.js` (cronograma con Frappe Gantt), `cuadros-escala.js` (línea de tiempo a escala con
  vis-timeline) y `mapa-editable.js` (mapa mental editable tocando, con jsMind). `recorrido.js` suma el recorrido
  guiado por las secciones (con Driver.js). Para Lapacho Plus se suma `cuentas.js`
  (cuenta opcional de docente sobre Supabase, en Ajustes › Mi cuenta; sin las claves de `lapacho-config.js` no
  hace nada).
- Marca la página como español de la Argentina (`lang="es-AR"`).

La primera vez instala `terser`, `acorn` y `lightningcss` en una carpeta temporal con npm.

Para publicar una versión nueva:
1. Cambiar `fuente/` (con `LAPACHO_VERSION` y las novedades) o `complementos/`, y armar `index.html` (y `app-<código>.js`, `datos-<código>.js`, `estilo-<código>.css` y `lib/`) con el comando de arriba.
   Correr las pruebas.
2. Subir todo junto, también `fuente/`, a la rama `main` (`git add -A` incluye el borrado del programa anterior). El service worker pide primero la red, así que los celulares con internet toman la versión
   nueva la próxima vez que abren la app; no hace falta tocar nada más.
3. Cambiar `VERSION` en `sw.js` solo si cambia la lista de archivos o la carpeta `ocr/`.

Una vez por mes GitHub corre `revisar_librerias.js`, que avisa si una librería de `lib/` u `ocr/` tiene fallas de seguridad conocidas.

No hay datos de estudiantes ni de docentes en este repositorio, ni claves: `lapacho-config.js` solo lleva el ID de
cliente de Google (que identifica a la aplicación, no a una persona).
