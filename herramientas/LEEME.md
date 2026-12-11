# Herramientas para publicar Lapacho

`construir_android.js` arma el `index.html` de la aplicación instalada a partir de la página publicada de Lapacho
(la que se actualiza con las revisiones semanales y mensuales).

    node herramientas/construir_android.js <pagina-publicada.html> index.html

Qué hace: abre la página con Chromium, usa su función «descargarSinConexion» (que incluye jsPDF y pdf.js) y le suma
el manifest, el ícono, `lapacho-config.js` y el registro del service worker. Desde la versión 77 (22/11/2026) además
saca el programa principal a `app-<código>.js` (el código sale del contenido) y borra el de la versión anterior: el
service worker lo guarda y Chrome conserva el programa ya compilado, así que la app abre unas dos veces más rápido
desde la segunda vez. Subir siempre `index.html` y su `app-<código>.js` juntos.

Desde la versión 131 (09/12/2026) también saca jsPDF y pdf.js (unos 1,7 MB) a la carpeta `lib/`, copiándolos de
`node_modules`. En `index.html` queda solo una referencia (`data-src`) y la app los descarga recién al armar un PDF o
leer uno; el service worker los guarda para usarlos sin internet. Así `index.html` pasa de 2,1 MB a 400 KB y la
primera apertura es más rápida.

Para publicar una versión nueva:
1. Armar `index.html` (y `app-<código>.js` y `lib/`) con el comando de arriba.
2. Subir los dos a la rama `main` (`git add -A` incluye el borrado del programa anterior). El service worker pide primero la red, así que los celulares con internet toman la versión
   nueva la próxima vez que abren la app; no hace falta tocar nada más.
3. Cambiar `VERSION` en `sw.js` solo si cambia la lista de archivos o la carpeta `ocr/`.

No hay datos de estudiantes ni de docentes en este repositorio, ni claves: `lapacho-config.js` solo lleva el ID de
cliente de Google (que identifica a la aplicación, no a una persona).

## Pruebas antes de publicar

Antes de subir una versión, correr desde la carpeta del repositorio:

    node herramientas/pruebas/verificar_publicacion.js
    node herramientas/pruebas/humo.js

La primera controla que la versión y los archivos coincidan y que no haya nada privado. La segunda abre la app, arma un curso inventado y genera los documentos de «Mi curso». En GitHub corren solas (pestaña Actions › «Pruebas de Lapacho») y, si algo falla, GitHub avisa por correo.
