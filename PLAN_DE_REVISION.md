# Plan de revisión completa de Lapacho

Objetivo: revisar toda la aplicación por partes, encontrar los errores y corregirlos sin perder funciones ni datos guardados.
Se trabaja una etapa por versión. Al terminar cada una se actualiza la tabla de abajo.

## Cómo se revisa cada etapa

1. Leer los cálculos y las reglas de esa parte, no solo la pantalla.
2. Reproducir cada falla en la versión publicada antes de tocar nada. Lo que no se puede reproducir se anota como duda.
3. Corregir, y repetir la misma prueba para ver que cambió.
4. Probar los casos límite: dato vacío, fuera de rango, repetido, con coma y con punto, cambio de mes y de año, y datos guardados por versiones anteriores.
5. Mirar la pantalla en celular y en computadora, claro y oscuro.
6. Correr la batería completa y el recorrido automático por todas las herramientas.
7. Abrir el pull request con la lista de fallas, qué pasaba antes y qué pasa ahora.

Una etapa está terminada cuando las fallas confirmadas están corregidas, las pruebas pasan y las dudas quedaron anotadas.

## Orden

Primero lo que puede hacer perder datos o dar un número equivocado; después lo que molesta; al final, el aspecto.

| Etapa | Qué se revisa | Estado |
| --- | --- | --- |
| 0 | Copias de seguridad, notas, períodos, lista del curso y banco de preguntas | Hecha (versiones 198 a 200) |
| 1 | Junta y cargos, licencias, plan de descanso y colectivos TESA y Exprebus | Hecha (versión 201) |
| 2 | Cambio de año: «Tu día», avisos, agenda, cierre del curso, calendario 2027, efemérides y archivos `.ics` | Hecha (versión 202) |
| 3 | Mi curso: asistencia y porcentajes, alerta de riesgo, grupos, conducta, libro de temas, familias, «Para entregar» y carga en SGE | Hecha (versión 203) |
| 4 | Mi legajo: antigüedad, cargos, declaración jurada, actas, carpeta digital, capacitaciones y trámites («¿Me corresponde?») | Hecha (versión 204) |
| 5 | Guardado: Google Drive, IndexedDB, PIN, copia cifrada, dos ventanas abiertas, falta de espacio, uso sin conexión y actualización | Hecha (versión 205) |
| 6 | Planificar: clase, secuencia, proyecto y anual en todas las materias y años; coherencia del texto, tiempos y fechas | Hecha (versión 206) |
| 7 | Evaluar: armado de la prueba, temas A y B, claves, hoja de respuestas, corrección con foto, juegos y prácticas por QR | Hecha (versión 207) |
| 8 | Documentos: Word, PDF y Excel de todas las herramientas; páginas cortadas, tablas, fórmulas como imagen y símbolos | Hecha (versión 208) |
| 9 | Pantallas: celular chico, letra grande, teclado, lector de pantalla y contraste | Hecha (versión 209) |
| 10 | Datos y fuentes: escuelas, líneas urbanas, normativa, biblioteca, noticias y enlaces caídos | Hecha en parte (versiones 210 y 211): faltan los enlaces, ver «Dudas abiertas» |

La etapa 2 fue antes que las demás por el cambio de año.

## Lo que necesita a una persona

- Google Drive con una cuenta real.
- Un celular Android de verdad: cámara, micrófono, instalación y notificaciones.
- Capturas reales del SIME y planillas de SGE, sin datos de estudiantes y sin subirlas al repositorio.
- Fuentes oficiales que no se pueden abrir desde el entorno de trabajo.

## Dudas abiertas

- Calendario 2027 de Tucumán: la ministra confirmó a la prensa que las clases empiezan el lunes 1 de marzo. Falta la resolución, con el receso de invierno y el cierre. Hasta entonces la app usa el 1 de marzo y calcula los períodos en forma aproximada.
- Días no laborables con fines turísticos de 2027 y posible traslado del 20 de noviembre: sin norma publicada al 13/12/2026, según la prensa.
- Escala de puntaje vigente (Decreto 292/5 de 2026): el decreto está confirmado, pero los valores de sus anexos no se pudieron leer.
- Ley 10.007 (permutas entre interinos): conocida solo por la prensa. Falta el texto oficial.
- Sueldo de diciembre de 2026 con 6,1 % y ayuda de $200.000: anuncio para estatales, según la prensa. No se encontró una nota que lo confirme para docentes de gestión privada.
- Enlaces: desde el entorno de trabajo no se pueden abrir los sitios de educ.ar, argentina.gob.ar, el Ministerio, colectucus.com.ar, Drive ni los diarios. Se controló que las direcciones estén bien escritas, no que las páginas sigan en línea. Hay que probarlos desde una computadora común.
- Recorridos urbanos y horarios de TESA y Exprebus: se controló que los datos estén completos, no que sigan vigentes.
- Ubicaciones: desde la versión 211 todas las escuelas tienen punto. Falta confirmar la Escuela de Comercio de Raco, el IMEP y el Instituto San José de Bella Vista (marcadas como probables), y siguen con el punto de la localidad los parajes sin escuela activa, como Vizcacheral, Páez, La Iguana y Las Arquitas.
- «Cierre del año»: las fechas y las tareas son las de 2026. Hay que renovarlas cuando salga el calendario 2027.
