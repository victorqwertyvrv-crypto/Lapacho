# Pruebas de Lapacho

Abren Lapacho en un navegador, lo usan como lo haría un docente y avisan si algo dejó de andar. No forman parte de la aplicación: no se guardan en el celular ni cambian la versión.

## Cómo correrlas

Hace falta Node 20 o posterior. La primera vez:

    cd pruebas
    npm install
    npx playwright install chromium

Después:

    node correr.js                todas (unos 10 minutos)
    node correr.js notas 246      solo las que tengan eso en el nombre

Al terminar dice cuántas pasaron, qué falló en las demás y en qué carpeta temporal quedaron las salidas y las capturas. Con `V=1 node correr.js notas` algunas guardan además fotos de cada pantalla. Usan el puerto 8803, que tiene que estar libre.

## En GitHub

Corren solas en cada pull request y en cada cambio de `main` (`.github/workflows/pruebas.yml`), repartidas en cuatro partes. El resultado se ve al pie del pull request, en «Pruebas de Lapacho». Si algo falla, el detalle está en la parte con la cruz roja y las salidas y capturas quedan una semana para descargar en «Artifacts». Una prueba nueva entra sola: no hay que anotarla en ningún lado.

`PARTE=2/4 node correr.js` corre lo mismo que la segunda parte, y `SALIDA=carpeta` guarda ahí las salidas.

## Qué hay

- `241-…` a `289-…`: una por pantalla o recorrido. El número es la versión en la que se rediseñó. Casi todas pasan por 320, 390, 760 y 1280 píxeles de ancho, en claro y en oscuro, y revisan la accesibilidad.
- `navegacion-del-celular`, `letra-grande`, `accesibilidad`: lo general.
- `archivos-ajenos`: abre una planificación y una copia preparadas para ejecutar código y comprueba que no lo logren.
- `permisos-de-la-pagina`: qué programas de otros sitios puede cargar.
- `sin-conexion`: abrir sin señal y actualizar con la descarga cortada.
- `293-pin-y-nombres`: con PIN, «Hoy» no nombra a ningún estudiante hasta ingresarlo.
- `294-iphone`: el aviso y los pasos para iPhone y iPad. Imita los equipos con Chromium: no reemplaza probarlo en uno de verdad.
- `295-figuras-ajenas`: lo mismo que `archivos-ajenos`, con los datos de cada figura al abrirla para editar.
- `296-lector-de-pdf`: lee un PDF con texto y uno escaneado en la app, sin segundo plano, sin conexión y en la copia descargada.
- `297-copia-de-la-copia`: descarga la copia sin conexión, y otra desde esa, y otra más: tienen que abrir y ser iguales.
- `299-datos-personales`: qué se saca, qué se pregunta y qué queda en lo que sale de Lapacho, y los recorridos que copian o mandan algo. Si se escapa un dato o se cambia un texto de clase, sumar el caso ahí, con datos inventados.
- `300-nap-e-inicio`: los NAP que se sugieren nombran el tema, cada tema abre con una situación propia y lo guardado antes no cambia. Si se encuentra un tema con un NAP o un inicio de otro, sumarlo a `NAP` o a `INI`.
- `302-escenas-de-historia`: las escenas y las líneas de tiempo de Historia dicen los datos corregidos, entran completas y lo guardado antes no cambia.
- `303-ia-y-errores-menores`: las preguntas pegadas de la IA se revisan antes de sumarlas, las cuentas que dan y las que no, la edad en los pedidos, «Buscar ayuda» vacío y el mapa mental al cerrarlo. Si el control de cuentas avisa de más o se le escapa una, sumarla a `BIEN`, `MAL` o `NADA`.
- `303-fechas-argentinas`: las fechas argentinas corregidas con documentos, que las figuras entren sin pisarse y que lo guardado antes no cambie.
- `304-conexiones-y-librerias`: la página se conecta con lo que usa cada función y con nada más, las fotos de la búsqueda, el PDF con la versión nueva de jsPDF y la lectura de fotos con los archivos propios y con los de respaldo. Si una función nueva usa otro sitio, sumarlo a la lista de lo permitido.
- `305`: el número de formato de los datos. Abre lo que guardaron seis versiones publicadas (106 a 285) y recupera sus copias, que están en `datos/`; con un formato 3 inventado prueba pasar, cortarse a la mitad, fallar, volver atrás y un Lapacho viejo frente a datos nuevos.
- `306-datos-cifrados`: los datos cifrados con contraseña: activa y desactiva con lo que guardaron seis versiones anteriores, busca los nombres en todo lo guardado, corta el pase en distintos momentos y prueba la falta de espacio, dos ventanas, el código de recuperación y una parte dañada.
- `307-contrasena-y-fotos`: la pantalla «Contraseña para tus datos» de punta a punta y el cifrado de las fotos: la copia obligatoria y comprobada, el código, cambiarla, sacarla, los cortes, una foto dañada y empezar de nuevo.
- `308-primera-apertura`: qué se ve y qué se puede tocar mientras bajan los complementos, si se corta la señal o uno falla, los enlaces de práctica y lo que queda guardado para usar sin conexión.
- `309-textos-y-tablas-al-final`: las tablas que bajan después de «Hoy»: que lo escrito mientras faltan quede igual que si hubieran estado, la señal cortada, el orden, el peso de lo que baja antes y la copia sin conexión.
- `fuente`: construye la aplicación desde `fuente/` y comprueba que sea idéntica a la publicada. Si falla después de un cambio, falta construir.
- `comun/`: lo que comparten varias.

## Al cambiar Lapacho

- Correr las de la pantalla que se tocó y, antes del pull request, todas.
- Si una falla porque la pantalla cambió a propósito, se actualiza la prueba en ese mismo pull request. No se borra para que dé bien.
- Las fechas van fijas (`p.clock`). Lo que Lapacho calcula no se escribe a mano: el receso de un año sin calendario oficial se carga con `prefSet("calMio", …)`, no en `CAL`.
- El repositorio es público: cursos, estudiantes, docentes, teléfonos y correos, siempre inventados.
