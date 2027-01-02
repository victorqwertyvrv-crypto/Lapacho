/* ============================================================
   Versión 152: Comunicación y Taller de Aprendizaje tema por tema.
   Cada tema trae una situación para empezar, objetivos, actividades, cierre, figura y recursos propios.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado152(tema){
  try { return legado151(tema) || (!!state.leg152 && state.leg152 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV153(){ const f = fotoV152(); f.r152 = 1; f.leg152 = state.leg152 || ""; return f; }
function aplicarV153(saved){
  state.leg152 = saved && saved.v ? (saved.r152 ? (saved.leg152 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV152(saved);
}
function mat152(){ try { const m = mat136(val("materia")); return (m === "comunicacion" || m === "taller") && !legado152(val("tema")) ? m : ""; } catch (e) { return ""; } }
function tema152(){
  try { const m = mat152(); if (!m) return null; const a = anio143(), tn = temaN143(val("tema")); return (m === "comunicacion" ? COM152 : TAL152).find(x => x.a.includes(a) && x.k.test(tn)) || null; }
  catch (e) { logSilencioso(e); return null; }
}

/* {a, k, v, f, fu, q, og, ob, de, ci, cr, fig, rec} */
const COM152 = [
  {a:["10"], k:/^teorias de la comunicacion/, v:"Se presenta esta situación",
   f:"Un domingo a la noche empieza a circular por WhatsApp un mensaje de voz: «Mañana no hay clases en todo Tucumán». Cientos de familias lo reenvían. A la mañana, el Ministerio de Educación lo desmiente, pero muchos chicos ya no fueron a la escuela.",
   fu:"situación que se repite en los grupos de WhatsApp", q:"¿Quién fue el emisor de ese mensaje? ¿Por qué tanta gente lo creyó y lo reenvió?",
   og:"Que los estudiantes expliquen la comunicación como un proceso de construcción de sentido, comparando modelos y contextos.",
   ob:["Identificar los elementos de un acto de comunicación en una situación real.", "Comparar el modelo lineal de la comunicación con modelos que consideran al receptor activo.", "Analizar cómo el contexto modifica el sentido de un mensaje.", "Argumentar por qué un rumor se difunde más rápido que una desmentida."],
   de:["Juego del teléfono descompuesto con una frase de dos líneas: se registra cómo cambia el mensaje en cada paso.", "Con la figura de los modelos de la comunicación, se identifican los elementos de un acto de comunicación (emisor, mensaje, código, canal, receptor, ruido y contexto) en el juego y en el rumor del inicio.", "Se comparan el modelo lineal (Shannon y Weaver) con modelos que consideran al receptor activo, que interpreta según su contexto y su experiencia.", "En grupos analizan cómo una misma frase («no hay clases») cambia de sentido según el contexto: un feriado, un paro, una tormenta.", "Cada grupo argumenta por qué el rumor se difundió más rápido que la desmentida y propone cómo debería comunicar la escuela."],
   ci:["Se arma entre todos una definición de comunicación que incluya al receptor y al contexto.", "Cada estudiante anota un rumor que le llegó y cómo podría haberlo verificado."],
   cr:"Identifica los elementos de un acto de comunicación en una situación real.",
   fig:["com152-modelos"], rec:["Frase escrita para el juego del teléfono descompuesto", "Captura del rumor y de la desmentida oficial, sin datos personales"]},
  {a:["10"], k:/^lenguajes de los medios/, v:"Se presenta esta situación",
   f:"La misma tormenta de granizo en San Miguel de Tucumán apareció en un diario con un titular y una foto, en la radio con la voz de un vecino, en la televisión con imágenes en vivo y en una red social con un video vertical de quince segundos y miles de comentarios.",
   fu:"cobertura de una noticia local", q:"¿Es la misma noticia en los cuatro medios? ¿Qué cuenta mejor cada uno?",
   og:"Que los estudiantes reconozcan los lenguajes propios de la prensa, la radio, la televisión y las redes, y cómo cada uno construye el relato de un hecho.",
   ob:["Reconocer los recursos del lenguaje de cada medio.", "Comparar cómo cuatro medios relatan el mismo hecho.", "Transformar una noticia de un medio a otro respetando su lenguaje.", "Justificar qué medio conviene para cada público y propósito."],
   de:["Con la figura de los lenguajes de los medios, se presentan los recursos de cada uno: palabra escrita y titular (prensa), voz, música, efectos y silencio (radio), imagen en movimiento y planos (televisión), formato breve, vertical y comentarios (redes).", "En grupos comparan cómo los cuatro medios relatan la tormenta del inicio: qué muestran, qué dejan afuera y quién habla en cada caso.", "Se completa un cuadro comparativo con los recursos del lenguaje de cada medio, su velocidad y su público.", "Cada grupo transforma una noticia breve del diario en un mensaje para la radio o en una publicación para redes, respetando el lenguaje del medio elegido.", "Puesta en común: cada grupo justifica qué medio conviene para cada público y propósito."],
   ci:["Se escuchan o leen dos de las transformaciones y se comenta qué cambió.", "Cada estudiante anota por qué medio se entera de las noticias y por qué."],
   cr:"Transforma una noticia de un medio a otro respetando su lenguaje.",
   fig:["com152-medios"], rec:["La misma noticia en un diario, la radio, la televisión y una red social", "Cuadro comparativo para completar"]},
  {a:["10"], k:/^lectura critica de mensajes/, v:"Se presenta esta situación",
   f:"Cada vez que crece el río Salí circulan fotos de puentes arrasados con el texto «Así está Tucumán ahora». Miles de personas las comparten. Muchas veces, horas después, se descubre que la foto es de otro país y de hace varios años.",
   fu:"desinformación en redes sociales", q:"¿Cómo se puede saber si una foto es de Tucumán y de hoy? ¿Por qué se comparte algo sin verificarlo?",
   og:"Que los estudiantes lean críticamente los mensajes de los medios y las redes, verificando su origen e identificando su intención y su encuadre.",
   ob:["Verificar el origen y la fecha de una imagen o una información.", "Identificar el encuadre y la intención de un mensaje mediático.", "Distinguir información, opinión y publicidad en una pieza.", "Argumentar por qué conviene verificar antes de compartir."],
   de:["Con la figura de los pasos para verificar, se presentan cuatro preguntas: quién lo publica, cuándo, de dónde viene la imagen y qué dicen otras fuentes.", "Lectura crítica de mensajes mediáticos: en parejas verifican una foto viral con un celular o una computadora, usando la búsqueda inversa de imágenes y registran el origen y la fecha reales.", "Se comparan dos titulares sobre el mismo hecho para identificar el encuadre y la intención: qué palabras eligen, a quién citan, qué foto usan.", "En grupos clasifican cinco piezas en información, opinión y publicidad, incluyendo publicidad encubierta de influencers.", "Cada grupo argumenta por qué conviene verificar antes de compartir y arma una guía breve para el curso."],
   ci:["Se deja la guía de verificación a la vista en el aula.", "Cada estudiante verifica en su casa una publicación que le haya llegado."],
   cr:"Verifica el origen y la fecha de una imagen o una información.",
   fig:["com152-verificar"], rec:["Celulares o computadoras con acceso a internet, uno por pareja", "Dos titulares sobre el mismo hecho", "Cinco piezas para clasificar: información, opinión y publicidad"]},
  {a:["11"], k:/^produccion periodistica/, v:"Se presenta esta situación",
   f:"La escuela inauguró una huerta con la ayuda de las familias y del INTA. En el grupo del curso alguien escribió: «¿Y esto a quién le importa?». La directora propone que el curso lo cuente en el boletín de la escuela.",
   fu:"situación escolar", q:"¿Qué hace que un hecho sea noticia? ¿Cómo se cuenta para que alguien quiera leerlo?",
   og:"Que los estudiantes produzcan textos periodísticos (noticia, crónica y entrevista) con fuentes reales y respetando las características de cada género.",
   ob:["Reconocer los criterios que convierten un hecho en noticia.", "Redactar una noticia con la estructura de pirámide invertida.", "Realizar una entrevista con preguntas preparadas, registrando las respuestas.", "Revisar el texto propio y el de otros con criterios de calidad periodística."],
   de:["Se leen noticias breves de un diario local y se analiza por qué un hecho es noticia: novedad, cercanía, interés humano, impacto en la comunidad.", "Con la figura de la pirámide invertida, se presentan las seis preguntas (qué, quién, cuándo, dónde, cómo y por qué) y se lee una noticia breve para reconocer su estructura.", "Producción periodística: en grupos preparan y realizan una entrevista a alguien que trabajó en la huerta, con preguntas abiertas, la graban con un celular, con permiso, y registran las respuestas.", "Cada grupo redacta una noticia con pirámide invertida y una crónica breve de la inauguración, citando a la persona entrevistada.", "Se intercambian los textos y cada grupo revisa el de otro con una lista de control de criterios de calidad periodística: titular, seis preguntas, fuentes citadas, datos verificados."],
   ci:["Se elige un titular para el boletín de la escuela.", "Cada estudiante anota otro hecho de la escuela o del barrio que sería noticia."],
   cr:"Redacta una noticia con pirámide invertida y fuentes citadas.",
   fig:["com152-piramide"], rec:["Noticias breves de un diario local para analizar", "Celular para grabar la entrevista, con permiso", "Lista de control para revisar los textos"]},
  {a:["11"], k:/^produccion radial/, v:"Se presenta esta situación",
   f:"Los podcasts de historias y de entrevistas tienen cada vez más oyentes jóvenes. En Tucumán hay radios comunitarias y escolares que buscan voces nuevas. La radio de la escuela vecina invita al curso a producir un episodio breve.",
   fu:"invitación de una radio escolar", q:"¿Qué hace que alguien siga escuchando un programa? ¿Qué tiene la radio que no tiene un video?",
   og:"Que los estudiantes produzcan una pieza radial o un episodio de podcast con guion, empleando los recursos del lenguaje radial.",
   ob:["Reconocer los elementos del lenguaje radial: palabra, música, efectos y silencio.", "Escribir un guion radial con columna técnica y columna de locución.", "Grabar un episodio breve cuidando la voz, el ritmo y el sonido.", "Evaluar la pieza propia y la de otros con criterios acordados."],
   de:["Se escuchan con un parlante fragmentos de dos programas de radio o podcasts y se registra qué recursos usan para atrapar al oyente.", "Con la figura del guion radial, se presentan los elementos del lenguaje radial (palabra, música, efectos y silencio) y la estructura de un guion con columna técnica y columna de locución.", "En grupos eligen un tema del barrio y escriben un guion radial de un episodio de tres minutos: presentación, desarrollo, cierre y despedida.", "Se ensaya la locución en voz alta y se graba el episodio con celulares, en un lugar sin ruido, sumando música y efectos libres de derechos.", "Los grupos escuchan las piezas de otros grupos y las evalúan con una rúbrica acordada (claridad, ritmo, uso de música y efectos), justificando cada valoración."],
   ci:["Se elige un episodio para enviar a la radio escolar.", "Cada estudiante anota qué mejoraría de su locución."],
   cr:"Escribe un guion radial con columna técnica y columna de locución.",
   fig:["com152-guion"], rec:["Fragmentos de dos programas de radio o podcasts y un parlante", "Celulares para grabar", "Música y efectos libres de derechos"]},
  {a:["11"], k:/^comunicacion institucional/, v:"Se presenta esta situación",
   f:"La cooperadora organizó una feria para juntar fondos para el viaje de egresados. Pusieron un afiche en la sala de profesores y mandaron un mensaje al grupo de docentes. El día de la feria casi no fue nadie.",
   fu:"situación escolar", q:"¿Qué falló: el mensaje, el canal o el público? ¿Cómo debería haberse comunicado?",
   og:"Que los estudiantes elaboren un plan de comunicación institucional o comunitaria que considere públicos, mensajes, canales y evaluación.",
   ob:["Distinguir públicos internos y externos de una institución.", "Definir un mensaje clave claro para cada público.", "Elegir canales adecuados para cada público.", "Elaborar un plan de comunicación con cronograma y forma de evaluarlo."],
   de:["Se analizan el caso de la feria del inicio y algunos afiches y comunicados reales de la escuela: qué se quería comunicar, a quién y por qué canal.", "Con la figura del plan de comunicación, se distinguen públicos internos (estudiantes, docentes, familias) y externos (vecinos, comercios, medios) de la escuela.", "En grupos definen un mensaje clave para cada público y eligen los canales adecuados: afiches en la puerta, grupos de familias, radio local, redes de la escuela.", "Cada grupo elabora un plan de comunicación para una actividad real de la escuela, completando la plantilla del plan con cronograma y responsables.", "Se presentan los planes y se acuerda cómo evaluar si funcionaron: cuántas personas fueron, cómo se enteraron."],
   ci:["Se elige un plan para aplicar en la próxima actividad de la escuela.", "Cada estudiante anota por qué canal se entera su familia de las novedades de la escuela."],
   cr:"Elige canales adecuados para cada público y los fundamenta.",
   fig:["com152-plan"], rec:["Afiches y comunicados reales de la escuela", "Plantilla del plan de comunicación"]},
  {a:["12"], k:/^produccion audiovisual/, v:"Se presenta esta situación",
   f:"Muchos videoclips, cortos y hasta películas premiadas se filman hoy con celulares. Lo que hace la diferencia no es la cámara sino cómo se planifica: qué plano se usa, qué se escucha y cómo se monta.",
   fu:"producción audiovisual actual", q:"¿Qué tendríamos que pensar antes de grabar para que un video cuente bien una historia?",
   og:"Que los estudiantes produzcan un relato audiovisual breve, planificando el guion, los planos, el sonido y el montaje.",
   ob:["Reconocer tipos de plano y su efecto en el espectador.", "Elaborar un guion técnico y un storyboard de una historia breve.", "Grabar las tomas cuidando el encuadre, la luz y el sonido.", "Montar el video justificando las decisiones de edición."],
   de:["Con la figura de los planos, se reconocen el plano general, el plano medio, el primer plano y el plano detalle en un fragmento de un corto, y qué efecto produce cada uno.", "En grupos escriben una historia de un minuto y la transforman en un guion técnico y un storyboard con seis cuadros dibujados.", "Se graban las tomas con un celular, cuidando el encuadre, la luz y el sonido, y filmando solo a quienes dieron permiso.", "Cada grupo monta el video con un editor de video gratuito: orden de las tomas, cortes, música y títulos.", "Se proyectan los videos y cada grupo justifica dos decisiones de montaje."],
   ci:["Se elige un video para mostrar en la escuela.", "Cada estudiante anota qué plano le resultó más difícil y por qué."],
   cr:"Elabora un guion técnico y un storyboard coherentes con la historia.",
   fig:["com152-planos"], rec:["Fragmento de un cortometraje", "Celulares o cámaras para grabar", "Editor de video gratuito"]},
  {a:["12"], k:/^comunicacion digital/, v:"Se presenta esta situación",
   f:"Dos compañeros abren la misma red social al mismo tiempo. A uno le aparecen videos de fútbol y recetas; al otro, de maquillaje y de música urbana. Ninguno eligió esos videos: los eligió el algoritmo.",
   fu:"experiencia cotidiana en redes", q:"¿Quién decide qué vemos en las redes? ¿Qué gana la plataforma con eso?",
   og:"Que los estudiantes analicen cómo funcionan las redes sociales (algoritmos, métricas y modelos de negocio) y produzcan contenido con criterios propios.",
   ob:["Explicar cómo un algoritmo selecciona el contenido que se muestra.", "Analizar las métricas de una publicación: alcance, interacción y retención.", "Identificar publicidad encubierta y burbujas de filtro.", "Planificar publicaciones para una cuenta de la escuela con criterios éticos."],
   de:["Comunicación digital: con la figura del algoritmo, se explica cómo una red social selecciona el contenido: lo que mirás, cuánto tiempo, qué compartís, y por qué gana más si te quedás más tiempo.", "En parejas comparan, sin mostrar datos personales, cinco publicaciones de su inicio y analizan por qué el algoritmo se las muestra.", "Se analizan las métricas de una publicación (alcance, interacción y retención) con ejemplos de una cuenta institucional.", "En grupos identifican publicidad encubierta en videos de creadores de contenido y discuten qué es una burbuja de filtro.", "Cada grupo planifica tres publicaciones para una cuenta de la escuela, con objetivo, formato, texto y criterios éticos (permiso de las personas, fuentes, accesibilidad)."],
   ci:["Se elige una publicación para proponer a la escuela.", "Cada estudiante anota cuánto tiempo usó las redes ayer, según su celular."],
   cr:"Planifica publicaciones con objetivo, formato y criterios éticos.",
   fig:["com152-algoritmo"], rec:["Celulares de los estudiantes, sin mostrar datos personales", "Métricas de una cuenta institucional, impresas o proyectadas"]},
  {a:["12"], k:/^proyecto de comunicacion/, v:"Se presenta esta situación",
   f:"En el barrio de la escuela, el centro de salud vacuna los sábados a la mañana, pero casi nadie lo sabe. La enfermera dice: «Tenemos las vacunas; lo que no tenemos es cómo avisarle a la gente».",
   fu:"necesidad de una institución del barrio", q:"¿Cómo podría el curso ayudar a que el barrio se entere? ¿Qué haría falta saber antes de diseñar una campaña?",
   og:"Que los estudiantes diseñen, realicen y evalúen un proyecto de comunicación que responda a una necesidad real de la comunidad.",
   ob:["Realizar un diagnóstico de comunicación con entrevistas o encuestas.", "Definir objetivo, público y mensaje de una campaña.", "Producir piezas en distintos lenguajes para la campaña.", "Evaluar el alcance de la campaña con indicadores sencillos."],
   de:["Con la figura de las etapas del proyecto, se recorren diagnóstico, objetivo, público, mensaje, piezas, difusión y evaluación.", "Los grupos realizan un diagnóstico de comunicación con una guía de entrevista y una encuesta breve: entrevistan a la enfermera o a un referente y encuestan a diez vecinos sobre cómo se enteran de las novedades.", "Con los resultados se definen el objetivo, el público y el mensaje de la campaña.", "Cada grupo produce una pieza para la campaña en un lenguaje distinto: afiche, mensaje de radio, publicación para redes o volante; el mensaje de radio se graba con celulares.", "Se acuerda cómo evaluar el alcance de la campaña: cuántas personas fueron a vacunarse, cómo se enteraron; y se arma el cronograma de difusión."],
   ci:["Se presenta la campaña al referente de la institución.", "Cada estudiante anota su tarea en el cronograma de difusión."],
   cr:"Produce piezas coherentes con el objetivo, el público y el mensaje de la campaña.",
   fig:["com152-proyecto"], rec:["Guía de entrevista y encuesta breve", "Afiches, cartulinas y fibrones", "Celulares para grabar el mensaje de radio"]}
];

const TAL152 = [
  {a:["7"], k:/^organizacion del tiempo/, v:"Se presenta esta situación",
   f:"El lunes a la noche, Martín se acuerda de que el martes tiene prueba de Matemática, entrega de un trabajo de Lengua y entrenamiento de fútbol. Se queda despierto hasta tarde, no termina nada y al otro día está agotado.",
   fu:"situación de un estudiante de primer año", q:"¿Qué le pasó a Martín? ¿Qué podría haber hecho distinto la semana anterior?",
   og:"Que los estudiantes organicen su tiempo y sus tareas con una agenda e interpreten las consignas antes de resolverlas.",
   ob:["Registrar en una agenda las tareas, las pruebas y las actividades de la semana.", "Dividir una tarea larga en pasos con fechas.", "Interpretar consignas reconociendo qué pide cada verbo.", "Proponer un cambio concreto en su forma de organizarse."],
   de:["Con la figura de la agenda semanal, cada estudiante registra en una agenda las tareas, las pruebas y las actividades de la semana, incluidas las de fuera de la escuela.", "En parejas dividen una tarea larga (un trabajo práctico de otra materia) en pasos con fechas y estiman cuánto tiempo lleva cada paso.", "Se presentan los verbos de las consignas (explicar, describir, comparar, justificar, ejemplificar) y en grupos subrayan el verbo de cinco consignas reales de distintas materias.", "Cada grupo interpreta las consignas: qué pide, qué no pide y cómo sería una buena respuesta.", "Cada estudiante propone un cambio concreto en su forma de organizarse y lo anota en la agenda."],
   ci:["Se arma la agenda del curso de la semana próxima.", "Cada estudiante revisa al final de la semana si cumplió el cambio que propuso."],
   cr:"Registra sus tareas en una agenda y las divide en pasos con fechas.",
   fig:["tal152-agenda"], rec:["Agenda o cuaderno para cada estudiante", "Consignas reales de distintas materias"]},
  {a:["7"], k:/^hacer visible el pensamiento/, v:"Se presenta esta imagen",
   f:"Se proyecta una foto antigua de la plaza Independencia de San Miguel de Tucumán, sin epígrafe: carruajes, faroles y gente con sombrero frente a un edificio que hoy es distinto.",
   fu:"imagen para observar", q:"¿Qué ves? ¿Qué pensás que está pasando? ¿Qué te preguntás?",
   og:"Que los estudiantes usen rutinas de pensamiento para describir, captar lo esencial, construir explicaciones y razonar con evidencia en distintas materias.",
   ob:["Describir con detalle lo que se observa antes de interpretar.", "Construir explicaciones apoyadas en evidencias.", "Formular preguntas que abran nuevas indagaciones.", "Aplicar una rutina de pensamiento al contenido de otra materia."],
   de:["Con la figura de las rutinas de pensamiento, se presenta la rutina «Veo, pienso, me pregunto» y se aplica a la foto del inicio: primero se describe con detalle lo que se observa, sin interpretar.", "En grupos construyen explicaciones sobre la foto y responden «¿Qué te hace decir eso?», señalando la evidencia en la imagen.", "Se registran las preguntas del curso en un afiche y se eligen las que abren nuevas indagaciones.", "Se presenta la rutina «Antes pensaba… ahora pienso…» para registrar cómo cambió una idea.", "Cada grupo aplica una rutina de pensamiento al contenido de otra materia (una imagen de Ciencias Naturales o un texto de Lengua) y justifica por qué eligió esa rutina."],
   ci:["Cada estudiante completa «Antes pensaba… ahora pienso…» sobre la foto del inicio.", "Se acuerda en qué materia se va a usar la rutina la semana próxima."],
   cr:"Apoya sus explicaciones en evidencias que señala.",
   fig:["tal152-rutinas"], rec:["Foto antigua de la plaza Independencia, proyectada o impresa", "Afiche para registrar las preguntas"]},
  {a:["7"], k:/^autoevaluacion/, v:"Se presenta esta situación",
   f:"Después de una presentación oral, Sofía dice: «Me fue mal». La profesora le pregunta qué cambiaría y Sofía no sabe qué responder: sabe que algo salió mal, pero no sabe qué.",
   fu:"situación de clase", q:"¿Cómo podría Sofía darse cuenta de qué le salió bien y qué tiene que mejorar?",
   og:"Que los estudiantes se autoevalúen con instrumentos sencillos (el semáforo y guiones de preguntas) y propongan mejoras concretas.",
   ob:["Usar el semáforo para indicar qué entendió y qué no.", "Responder un guion de preguntas sobre su propio trabajo.", "Autoevaluar una presentación oral con criterios acordados.", "Proponer una mejora concreta a partir de la autoevaluación."],
   de:["Con la figura del semáforo, cada estudiante marca en verde, amarillo o rojo qué entendió de un tema reciente de otra materia y se arma el panorama del curso.", "Se presenta un guion de preguntas para revisar el propio trabajo: ¿qué hice?, ¿qué me costó?, ¿qué haría distinto?", "En grupos acuerdan criterios para una presentación oral: se escucha, se entiende, mira al público, usa un apoyo visual.", "Cada estudiante hace una presentación oral de un minuto y se autoevalúa con esos criterios.", "Cada estudiante propone una mejora concreta para su próxima presentación oral y la comparte con un compañero."],
   ci:["Se vuelve al caso de Sofía y se le escribe un consejo.", "Cada estudiante guarda su autoevaluación para compararla con la próxima."],
   cr:"Autoevalúa su trabajo con criterios y propone una mejora concreta.",
   fig:["tal152-semaforo"], rec:["Tarjetas de colores verde, amarillo y rojo", "Guion de preguntas de autoevaluación impreso"]},
  {a:["8"], k:/^hacer visible el pensamiento/, v:"Se presenta esta pregunta",
   f:"Varias provincias argentinas y muchos países regularon el uso del celular en las aulas. Algunos dicen que mejora la atención; otros, que el celular también sirve para aprender.",
   fu:"debate actual sobre la escuela", q:"¿Hay que prohibir el celular en la escuela? ¿Qué necesitaríamos saber para opinar mejor?",
   og:"Que los estudiantes usen rutinas de pensamiento para analizar un problema desde varios puntos de vista y fundamentar una posición.",
   ob:["Sintetizar una idea con un titular.", "Analizar una propuesta con los puntos de la brújula.", "Sostener una afirmación con apoyos y someterla a preguntas.", "Considerar los puntos de vista de distintos actores."],
   de:["Para hacer visible el pensamiento, se leen notas periodísticas breves sobre el tema; con la figura de las rutinas, se presenta la rutina de los puntos de la brújula en un afiche y se analiza la propuesta de prohibir el celular: qué entusiasma (E), qué preocupa (O), qué necesito saber (N) y qué sugerencia hago (S).", "En grupos aplican la rutina «Afirmar, apoyar, cuestionar»: escriben una afirmación, buscan datos o ejemplos que la sostengan y preguntas que la cuestionen.", "Rutina del círculo de los puntos de vista: cada estudiante habla desde un actor distinto (estudiante, docente, familia, directivo) y considera cómo ve el problema.", "Cada grupo sintetiza su posición con un titular de una línea.", "Se comparan los titulares y se discute qué rutina ayudó más a pensar y por qué."],
   ci:["Se vuelve a la pregunta del inicio y se vota con argumentos.", "Cada estudiante anota en qué otra materia usaría los puntos de la brújula."],
   cr:"Sostiene una afirmación con apoyos y la somete a preguntas.",
   fig:["tal152-brujula"], rec:["Afiche con la brújula para completar", "Notas periodísticas breves sobre el celular en la escuela"]},
  {a:["8"], k:/^autoevaluacion y evaluacion entre pares/, v:"Se presenta esta situación",
   f:"En un trabajo en grupo, Lucas le dice a Camila: «Esto está mal». Camila se enoja y no cambia nada. Otra compañera le dice: «Me gustó el título; no entendí el segundo párrafo, ¿podrías agregar un ejemplo?». Camila lo corrige enseguida.",
   fu:"situación de clase", q:"¿Por qué un comentario sirvió y el otro no? ¿Cómo se da una devolución que ayude?",
   og:"Que los estudiantes se autoevalúen y den devoluciones útiles a sus pares, reconociendo hábitos de estudio y emociones en clase.",
   ob:["Dar una devolución a un par con la escalera de la retroalimentación.", "Reconocer las emociones que aparecen en clase y su relación con el aprendizaje.", "Identificar los propios hábitos de estudio con un cuestionario.", "Proponer una mejora concreta para una materia que le cueste."],
   de:["Autoevaluación y evaluación entre pares: con la figura de la escalera de la retroalimentación, se presentan sus cuatro peldaños: aclarar, valorar, expresar inquietudes y sugerir.", "En parejas, cada estudiante da una devolución a un par sobre un trabajo de otra materia usando la escalera, y el otro la registra.", "Se conversa sobre las emociones que aparecen en clase (nervios en una prueba, vergüenza al hablar, alegría al resolver) y cómo influyen en el aprendizaje.", "Cada estudiante completa un cuestionario de hábitos de estudio: dónde, cuándo, con qué, con quién estudia.", "Cada estudiante elige una materia que le cueste, identifica una causa y propone una mejora concreta."],
   ci:["Se comparte una devolución que haya servido de verdad.", "Cada estudiante anota su mejora en la agenda."],
   cr:"Da una devolución con la escalera de la retroalimentación.",
   fig:["tal152-escalera"], rec:["Trabajos de otras materias para intercambiar", "Cuestionario de hábitos de estudio"]},
  {a:["8"], k:/^revision del recorrido anual/, v:"Se presenta esta situación",
   f:"El año que viene llegan chicos nuevos a primer año. Muchos tienen las mismas dudas que ustedes tenían: cómo son las pruebas, cómo se organizan tantas materias, a quién se le pregunta.",
   fu:"situación de fin de año", q:"¿Qué les hubiera gustado saber cuando empezaron la secundaria? ¿Qué aprendieron este año sobre cómo aprender?",
   og:"Que los estudiantes revisen su recorrido anual, produzcan un tutorial para ingresantes y formulen metas para el año siguiente.",
   ob:["Elegir evidencias de lo aprendido entre las producciones del año.", "Escribir el guion de un tutorial para ingresantes.", "Producir un tutorial breve en video o en formato impreso.", "Formular metas concretas, medibles y con fecha para el año siguiente."],
   de:["Revisión del recorrido anual: cada estudiante revisa sus carpetas y producciones del año y elige tres evidencias de lo aprendido: algo que mejoró, algo que le costó y algo de lo que está orgulloso.", "Con la figura del tutorial, los grupos escriben el guion de un tutorial para ingresantes sobre un tema elegido: cómo usar la agenda, cómo estudiar para una prueba, cómo pedir ayuda.", "Cada grupo produce el tutorial en video con un celular o en una guía impresa ilustrada.", "Se presentan los tutoriales y se eligen los que se compartirán con los ingresantes.", "Cada estudiante formula dos metas para el año siguiente: concretas, medibles y con fecha."],
   ci:["Se guardan las metas para revisarlas al comenzar el año próximo.", "Cada estudiante escribe un consejo para un ingresante."],
   cr:"Formula metas concretas, medibles y con fecha.",
   fig:["tal152-metas"], rec:["Carpetas y producciones del año", "Celulares para grabar el tutorial, con permiso"]},
  {a:["9"], k:/^comunicacion de ideas/, v:"Se presenta esta situación",
   f:"En las charlas breves que circulan en video, una persona tiene pocos minutos para convencer al público de una idea. Las más vistas no son las que tienen más datos, sino las que cuentan una idea clara con un buen ejemplo.",
   fu:"formato de charlas en video", q:"¿Qué hace que una idea convenza? ¿Cómo se cuenta una idea en dos minutos?",
   og:"Que los estudiantes comuniquen una idea propia con argumentos, considerando otros puntos de vista, en una charla breve.",
   ob:["Formular una tesis clara sobre un tema elegido.", "Sostener la tesis con argumentos y ejemplos.", "Responder a un contraargumento con respeto.", "Presentar la idea en una charla breve frente al curso."],
   de:["Comunicación de ideas: se proyecta un fragmento de una charla breve en video y se analiza cómo empieza, qué idea defiende y qué ejemplo usa.", "Con la figura de la estructura argumentativa, cada estudiante formula una tesis sobre un tema elegido (de la escuela, del barrio o de una materia).", "En parejas sostienen la tesis con dos argumentos y un ejemplo, y el compañero plantea un contraargumento que hay que responder con respeto.", "Cada estudiante prepara una charla breve de dos minutos con apertura, tesis, argumentos, respuesta al contraargumento y cierre.", "Se presentan las charlas frente al curso; quien quiera la graba en video con permiso, y los compañeros dan una devolución con la escalera de la retroalimentación."],
   ci:["Se elige entre todos la charla con el argumento más sólido y se justifica por qué.", "Cada estudiante anota qué cambiaría de su charla."],
   cr:"Sostiene una tesis con argumentos y ejemplos y responde a un contraargumento.",
   fig:["tal152-argumento"], rec:["Fragmento de una charla breve en video", "Celulares para grabar las charlas, con permiso"]},
  {a:["9"], k:/^trabajo colaborativo/, v:"Se presenta esta situación",
   f:"En un trabajo práctico en grupo de cuatro, una persona hizo todo, dos se «colgaron» y la cuarta copió la conclusión de internet. Todos sacaron la misma nota.",
   fu:"situación frecuente en la escuela", q:"¿Eso fue trabajo en equipo? ¿Cómo se organiza un grupo para que todos aprendan?",
   og:"Que los estudiantes trabajen en grupo con interdependencia positiva, roles definidos y reflexión sobre cómo aprendieron juntos.",
   ob:["Distinguir trabajo en grupo y trabajo colaborativo.", "Asumir un rol con tareas definidas dentro del grupo.", "Participar de un rompecabezas como experto y como integrante de su grupo base.", "Evaluar con un guion cómo aprendió el grupo."],
   de:["Se distinguen trabajo en grupo (cada uno hace una parte) y trabajo colaborativo (nadie termina si no terminan todos: interdependencia positiva).", "Se reparten roles con tareas definidas: coordinación, registro, control del tiempo y vocería.", "Con la figura del rompecabezas, cada integrante estudia una parte de un tema de otra materia en un grupo de expertos.", "Cada experto vuelve a su grupo base y enseña su parte; al final, cada integrante responde preguntas de todas las partes.", "Cada grupo evalúa con un guion metacognitivo cómo aprendió el grupo: qué funcionó, qué no y qué cambiaría, justificando cada respuesta."],
   ci:["Se vuelve al caso del inicio y se reescribe cómo debería haberse organizado el grupo.", "Cada estudiante anota qué rol le gustaría probar la próxima vez."],
   cr:"Cumple su rol y enseña su parte a su grupo base.",
   fig:["tal152-rompecabezas"], rec:["Textos breves de otra materia divididos en cuatro partes", "Tarjetas con los roles"]},
  {a:["9"], k:/^autoevaluacion del recorrido/, v:"Se presenta esta situación",
   f:"El año que viene empieza el Ciclo Orientado. Algunas escuelas ofrecen orientaciones como Ciencias Naturales, Ciencias Sociales, Economía, Arte o Comunicación. Muchos estudiantes eligen porque eligen sus amigos.",
   fu:"situación de fin del Ciclo Básico", q:"¿Qué aprendieron en estos tres años sobre cómo aprenden? ¿Cómo se elige una orientación?",
   og:"Que los estudiantes revisen su recorrido del Ciclo Básico, reconozcan sus hábitos de estudio y formulen metas para el Ciclo Orientado.",
   ob:["Representar su recorrido del Ciclo Básico en un mapa de ideas.", "Reconocer hábitos de estudio que sirvieron y otros que conviene cambiar.", "Relacionar intereses y fortalezas propios con las orientaciones disponibles.", "Formular metas para el Ciclo Orientado."],
   de:["Con la figura del mapa de ideas, cada estudiante representa su recorrido del Ciclo Básico: materias, logros, dificultades y momentos importantes.", "Se completa un cuestionario de hábitos de estudio y cada estudiante reconoce los que sirvieron y los que conviene cambiar.", "Se presentan las orientaciones que ofrece la escuela o la zona, y en grupos relacionan intereses y fortalezas propios con cada orientación.", "Se invita a estudiantes de cuarto año a contar cómo eligieron su orientación y qué cambió.", "Cada estudiante formula dos metas para el Ciclo Orientado y escribe una carta a su yo de cuarto año."],
   ci:["Las cartas se guardan para entregarlas al comenzar cuarto año.", "Cada estudiante anota una pregunta que todavía tiene sobre las orientaciones."],
   cr:"Formula metas para el Ciclo Orientado a partir de su recorrido.",
   fig:["tal152-mapa"], rec:["Hojas grandes y fibrones para el mapa de ideas", "Cuestionario de hábitos de estudio", "Folletos de las orientaciones de la escuela"]}
];

/* Sugerencias: en Comunicación y en el Taller, la situación del tema, objetivos, actividades, cierre y criterios */
function sugerenciasV112V153(ctx){
  const o = sugerenciasV112V152(ctx);
  try {
    if (!o || state.modo !== "clase" || !mat152()) return o;
    const T = tema152(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`${T.v || "Se presenta este caso"}: «${T.f.replace(/«/g, "“").replace(/»/g, "”")}» (${T.fu}). Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón, para retomarlas al final de la clase."]);
    o.desarrollo = toList(T.de);
    if (T.rec) o.recursos = toList(T.rec);
    o.cierre = toList(["Se retoman las respuestas anotadas al inicio y se revisan con lo que se trabajó en la clase.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${o.pregunta_g}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Volvé a la situación del inicio y respondé: ${T.q}` : l).join("\n");
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => /^analiza mensajes con sentido critico y produce piezas|^evalua el impacto de la comunicacion en la comunidad|^explica los conceptos de comunicacion vinculados|^analiza criticamente mensajes mediaticos sobre|^produce mensajes en distintos formatos para un publico|^identifica sus fortalezas y dificultades como estudiante|^utiliza rutinas de pensamiento e instrumentos de autoevaluacion|^comunica lo aprendido de manera clara a distintos|^reconoce las propias estrategias de estudio|^propone acciones concretas para mejorar su desempeno/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const parecido = (x, y) => { const rx = raicesCoh(x), ry = raicesCoh(y); return rx.length && rx.filter(k => ry.includes(k)).length >= Math.ceil(rx.length * 0.6); };
    const deObj = T.ob.map(criterioDeObjetivo).filter(Boolean).map(sinPunto).filter(c => !parecido(c, T.cr));
    const todos = [cr[0], ...deObj, ...cr.slice(1)].filter((c, i, A) => A.findIndex(k => norm(k) === norm(c)) === i);
    o.criterios = toList(todos.slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) || dePlantilla(l.split("|")[0]) ? (rub ? fila : sinPunto(T.cr)) : l).filter((l, i, A) => A.indexOf(l) === i).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugComTal152", e, "aviso"); }
  return o;
}

/* Figuras de Comunicación y del Taller de Aprendizaje */
const FIG152 = [
  {id:"com152-modelos", mat:"comunicacion", t:"Modelos de la comunicación: lineal y con receptor activo", svg:() => {
    let o = ftT(400, 80, "Modelo lineal (Shannon y Weaver, 1949)", {a:"middle", fs:15, b:true, c:FT_AZUL});
    o += fila148([[["Emisor"], HIS_CLARO.azul, FT_AZUL], [["Mensaje", "en un código"], HIS_CLARO.azul, FT_AZUL], [["Canal"], HIS_CLARO.azul, FT_AZUL], [["Receptor"], HIS_CLARO.azul, FT_AZUL]], 94, 70, true);
    o += c148(300, 174, 200, 36, HIS_CLARO.rojo, FT_ROJO, ["ruido"], {fs:14, b:true}) + ftFlecha(400, 174, 400, 166, FT_ROJO, 2);
    o += ftT(400, 246, "Modelo con receptor activo", {a:"middle", fs:15, b:true, c:FT_VERDE});
    o += c148(60, 262, 200, 80, HIS_CLARO.verde, FT_VERDE, ["Emisor", "elige qué decir"], {fs:14, b1:1}) + c148(540, 262, 200, 80, HIS_CLARO.verde, FT_VERDE, ["Receptor", "interpreta y responde"], {fs:14, b1:1});
    o += ftFlecha(262, 290, 538, 290, FT_TINTA, 2.5) + ftFlecha(538, 320, 262, 320, FT_VERDE, 2.5) + ftT(400, 284, "mensaje", {a:"middle", fs:13}) + ftT(400, 338, "respuesta (retroalimentación)", {a:"middle", fs:13, c:FT_VERDE});
    o += c148(60, 360, 680, 60, HIS_CLARO.gris, FT_GRIS, ["Contexto: lugar, momento, cultura y experiencia de cada uno", "el mismo mensaje puede entenderse distinto"], {fs:14, b1:1});
    return pie148(t148(o, "Comunicar es construir sentido"), "El receptor no recibe: interpreta."); }},
  {id:"com152-medios", mat:"comunicacion", t:"Lenguajes de los medios", svg:() => {
    const P = [["Prensa", "titular · foto · epígrafe", "se lee a su ritmo", HIS_CLARO.azul, FT_AZUL], ["Radio", "voz · música", "efectos · silencio", HIS_CLARO.naranja, FT_NARANJA], ["Televisión", "imagen en movimiento", "planos · en vivo", HIS_CLARO.violeta, FT_VIOLETA], ["Redes", "breve · vertical", "comentarios · compartir", HIS_CLARO.verde, FT_VERDE]];
    let o = ""; P.forEach(([a, b, c, f, k], i) => { const x = 30 + (i % 2) * 380, y = 70 + Math.floor(i / 2) * 140; o += c148(x, y, 360, 120, f, k, [a, b, c], {fs:16, b1:1}); });
    o += c148(110, 360, 580, 60, "#ffffff", FT_SUAVE, ["Cada lenguaje muestra algo y deja algo afuera."], {fs:15});
    return pie148(t148(o, "Un hecho, cuatro relatos"), "El medio también es parte del mensaje."); }},
  {id:"com152-verificar", mat:"comunicacion", t:"Cuatro preguntas para verificar antes de compartir", svg:() => {
    const P = [["¿Quién lo publica?", "¿es un medio, una persona,", "una cuenta anónima?"], ["¿Cuándo?", "¿la fecha es de hoy", "o es vieja?"], ["¿De dónde viene?", "búsqueda inversa", "de la imagen"], ["¿Qué dicen otros?", "¿lo publican otros medios", "confiables?"]];
    let o = ""; P.forEach(([a, b, c], i) => { o += c148(20 + i * 195, 70, 180, 120, i % 2 ? HIS_CLARO.verde : HIS_CLARO.azul, i % 2 ? FT_VERDE : FT_AZUL, [a, b, c], {fs:13, b1:1}); if (i < 3) o += ftFlecha(201 + i * 195, 130, 214 + i * 195, 130, FT_TINTA, 2.5); });
    o += fila148([[["Información", "hechos con fuentes"], HIS_CLARO.azul, FT_AZUL], [["Opinión", "lo que alguien piensa"], HIS_CLARO.naranja, FT_NARANJA], [["Publicidad", "busca vender", "(a veces, encubierta)"], HIS_CLARO.rojo, FT_ROJO]], 220, 90, false);
    o += c148(110, 340, 580, 80, "#ffffff", FT_SUAVE, ["Encuadre: qué palabras eligen, a quién citan y qué foto usan.", "Si dudás, no lo compartas."], {fs:15, b1:1});
    return pie148(t148(o, "Antes de compartir, verificá"), "Las imágenes falsas suelen ser reales, pero de otro lugar o de otro momento."); }},
  {id:"com152-piramide", mat:"comunicacion", t:"La noticia: pirámide invertida y seis preguntas", svg:() => {
    let o = `<path d="M40 70 H440 L240 410 Z" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="2"/><line x1="99" y1="170" x2="381" y2="170" stroke="${FT_AZUL}" stroke-width="2"/><line x1="158" y1="270" x2="322" y2="270" stroke="${FT_AZUL}" stroke-width="2"/>`;
    o += ftT(240, 108, "Lo más importante", {a:"middle", fs:16, b:true}) + ftT(240, 132, "titular y primer párrafo", {a:"middle", fs:13}) + ftT(240, 214, "Detalles y citas", {a:"middle", fs:15, b:true}) + ftT(240, 304, "Contexto", {a:"middle", fs:14, b:true});
    o += c148(470, 70, 300, 210, HIS_CLARO.naranja, FT_NARANJA, ["Las seis preguntas", "¿Qué pasó?", "¿Quién?", "¿Cuándo? ¿Dónde?", "¿Cómo?", "¿Por qué?"], {fs:15, b1:1});
    o += c148(470, 296, 300, 124, "#ffffff", FT_SUAVE, ["Crónica: cuenta en orden", "y con detalles de ambiente", "Entrevista: preguntas abiertas", "y citas textuales"], {fs:14, b1:1});
    return pie148(t148(o, "Lo importante va primero"), "Si el lector deja de leer en el primer párrafo, igual se entera."); }},
  {id:"com152-guion", mat:"comunicacion", t:"Guion radial y lenguaje radial", svg:() => {
    let o = fila148([[["Palabra"], HIS_CLARO.azul, FT_AZUL], [["Música"], HIS_CLARO.naranja, FT_NARANJA], [["Efectos"], HIS_CLARO.violeta, FT_VIOLETA], [["Silencio"], HIS_CLARO.gris, FT_GRIS]], 66, 50, false);
    const W = [210, 520], H = ["Técnica", "Locución"]; let x = 35;
    H.forEach((h, i) => { o += `<rect x="${x}" y="140" width="${W[i]}" height="34" fill="${HIS_CLARO.gris}" stroke="${FT_GRIS}"/>` + ftT(x + 10, 163, h, {fs:14, b:true}); x += W[i]; });
    [["Cortina musical, sube y baja", "—"], ["—", "LOCUTORA 1: ¡Buenas tardes! Esto es «Voces del barrio»."], ["Efecto: lluvia", "LOCUTOR 2: Hoy hablamos de lo que pasa cuando llueve…"], ["Música de fondo", "LOCUTORA 1: Nos acompaña doña Rosa, vecina de hace 40 años."], ["Cortina, cierre", "LOCUTOR 2: ¡Hasta la próxima!"]].forEach((r, j) => { let xx = 35; r.forEach((c, i) => { o += `<rect x="${xx}" y="${174 + j * 44}" width="${W[i]}" height="44" fill="#ffffff" stroke="${FT_GRIS}"/>` + ftT(xx + 10, 201 + j * 44, c, {fs:13}); xx += W[i]; }); });
    return pie148(t148(o, "En la radio, todo es sonido"), "La columna técnica indica qué suena; la de locución, qué se dice."); }},
  {id:"com152-plan", mat:"comunicacion", t:"Plan de comunicación: públicos, mensaje y canales", svg:() => {
    let o = fila148([[["Objetivo", "qué queremos", "lograr"], HIS_CLARO.gris, FT_GRIS], [["Público", "a quién le", "hablamos"], HIS_CLARO.azul, FT_AZUL], [["Mensaje", "qué decimos,", "en una frase"], HIS_CLARO.naranja, FT_NARANJA], [["Canal", "por dónde", "llega"], HIS_CLARO.violeta, FT_VIOLETA], [["Evaluación", "¿funcionó?"], HIS_CLARO.verde, FT_VERDE]], 70, 100, true);
    o += c148(30, 200, 360, 130, HIS_CLARO.azul, FT_AZUL, ["Públicos internos", "estudiantes · docentes", "familias · preceptores"], {fs:15, b1:1});
    o += c148(410, 200, 360, 130, HIS_CLARO.verde, FT_VERDE, ["Públicos externos", "vecinos · comercios", "medios locales · otras escuelas"], {fs:15, b1:1});
    o += c148(110, 350, 580, 70, "#ffffff", FT_SUAVE, ["Un afiche en la sala de profesores no le llega a las familias:", "cada público necesita su canal."], {fs:14, b1:1});
    return pie148(t148(o, "Comunicar en una institución"), "Sin público claro, no hay mensaje que funcione."); }},
  {id:"com152-planos", mat:"comunicacion", t:"Tipos de plano y storyboard", svg:() => {
    const P = [["Plano general", "ubica el lugar", 0.25], ["Plano medio", "de la cintura arriba", 0.55], ["Primer plano", "el rostro: emoción", 0.9], ["Plano detalle", "un objeto o un gesto", 1.3]];
    let o = ""; P.forEach(([a, b, k], i) => { const x = 25 + i * 192; o += `<rect x="${x}" y="70" width="176" height="120" rx="6" fill="${HIS_CLARO.gris}" stroke="${FT_TINTA}" stroke-width="2"/><clipPath id="cp152${i}"><rect x="${x}" y="70" width="176" height="120"/></clipPath><g clip-path="url(#cp152${i})"><circle cx="${x + 88}" cy="${130 - 10 * k}" r="${22 * k + 6}" fill="${FT_AZUL}"/><rect x="${x + 88 - 30 * k - 6}" y="${130 + 14 * k}" width="${60 * k + 12}" height="${120 * k}" rx="10" fill="${FT_AZUL}"/></g>` + ftT(x + 88, 214, a, {a:"middle", fs:15, b:true}) + ftT(x + 88, 234, b, {a:"middle", fs:13}); });
    o += ftT(40, 272, "Storyboard: la historia dibujada", {fs:16, b:true});
    for (let i = 0; i < 6; i++){ const x = 40 + i * 122; o += `<rect x="${x}" y="286" width="110" height="74" fill="#ffffff" stroke="${FT_SUAVE}" stroke-width="2"/>` + ftT(x + 6, 302, String(i + 1), {fs:12, b:true}) + `<line x1="${x}" y1="378" x2="${x + 110}" y2="378" stroke="${FT_SUAVE}"/><line x1="${x}" y1="396" x2="${x + 110}" y2="396" stroke="${FT_SUAVE}"/>`; }
    o += ftT(400, 420, "Cada cuadro: qué se ve, qué plano, qué se escucha.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Cada plano cuenta algo distinto"), "Se filma solo a quien dio permiso."); }},
  {id:"com152-algoritmo", mat:"comunicacion", t:"Cómo elige el algoritmo de una red social", svg:() => {
    const N = [["Mirás", "un video"], ["La red registra", "cuánto tiempo, likes,", "compartidos"], ["El algoritmo", "predice qué", "te va a retener"], ["Te muestra", "más de lo mismo"]];
    let o = ""; N.forEach(([a, b, c], i) => { const ang = -Math.PI / 2 + i * Math.PI / 2, x = 400 + Math.cos(ang) * 220 - 95, y = 195 + Math.sin(ang) * 95 - 36; o += c148(x, y, 190, 72, [HIS_CLARO.azul, HIS_CLARO.naranja, HIS_CLARO.violeta, HIS_CLARO.verde][i], [FT_AZUL, FT_NARANJA, FT_VIOLETA, FT_VERDE][i], c ? [a, b, c] : [a, b], {fs:13, b1:1}); });
    o += ftFlecha(497, 112, 588, 156, FT_TINTA, 2.5) + ftFlecha(588, 234, 497, 282, FT_TINTA, 2.5) + ftFlecha(303, 282, 212, 234, FT_TINTA, 2.5) + ftFlecha(212, 156, 303, 112, FT_TINTA, 2.5);
    o += ftT(400, 191, "más tiempo en la red", {a:"middle", fs:14, b:true}) + ftT(400, 211, "= más publicidad vendida", {a:"middle", fs:14, b:true, c:FT_ROJO});
    o += c148(30, 336, 360, 84, HIS_CLARO.rojo, FT_ROJO, ["Burbuja de filtro", "ves solo lo que ya te gusta"], {fs:14, b1:1});
    o += c148(410, 336, 360, 84, HIS_CLARO.gris, FT_GRIS, ["Métricas", "alcance · interacción · retención"], {fs:14, b1:1});
    return pie148(t148(o, "Nadie elige su inicio"), "El negocio de las redes es tu atención."); }},
  {id:"com152-proyecto", mat:"comunicacion", t:"Etapas de un proyecto de comunicación comunitaria", svg:() => {
    const P = [["Diagnóstico", "entrevistas y encuestas"], ["Objetivo", "qué queremos lograr"], ["Público y mensaje", "a quién y qué"], ["Piezas", "afiche, radio, redes"], ["Difusión", "cronograma"], ["Evaluación", "¿llegó? ¿sirvió?"]];
    let o = ""; P.forEach(([a, b], i) => { const x = 30 + (i % 3) * 255, y = 76 + Math.floor(i / 3) * 140; o += c148(x, y, 230, 96, i < 3 ? HIS_CLARO.azul : HIS_CLARO.verde, i < 3 ? FT_AZUL : FT_VERDE, [`${i + 1}. ${a}`, b], {fs:15, b1:1}); if (i % 3 < 2) o += ftFlecha(x + 232, y + 48, x + 253, y + 48, FT_TINTA, 2.5); });
    o += `<path d="M720 174 V194 H145 V214" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M145 218 l-7 -12 h14z" fill="${FT_TINTA}"/>`;
    o += c148(110, 370, 580, 50, "#ffffff", FT_SUAVE, ["Se trabaja con la institución, no por ella."], {fs:15});
    return pie148(t148(o, "Una campaña para el barrio"), "Los indicadores se definen antes de empezar."); }},
  {id:"tal152-agenda", mat:"taller", t:"Agenda semanal y verbos de las consignas", svg:() => {
    const D = ["Lun", "Mar", "Mié", "Jue", "Vie"]; let o = "";
    D.forEach((d, i) => { const x = 30 + i * 100; o += `<rect x="${x}" y="70" width="96" height="34" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}"/>` + ftT(x + 48, 93, d, {a:"middle", fs:14, b:true}) + `<rect x="${x}" y="104" width="96" height="190" fill="#ffffff" stroke="${FT_AZUL}"/>`; });
    [[0, "Estudiar", "Mate (1)"], [1, "PRUEBA", "Mate"], [1, "Fútbol", "18 h"], [2, "Lengua:", "borrador"], [3, "Lengua:", "pasar en limpio"], [4, "ENTREGA", "Lengua"]].forEach(([d, a, b], j, A) => { const n = A.slice(0, j).filter(x => x[0] === d).length, x = 34 + d * 100, y = 110 + n * 64; o += `<rect x="${x}" y="${y}" width="88" height="56" rx="6" fill="${/PRUEBA|ENTREGA/.test(a) ? HIS_CLARO.rojo : HIS_CLARO.verde}" stroke="${/PRUEBA|ENTREGA/.test(a) ? FT_ROJO : FT_VERDE}"/>` + ftT(x + 44, y + 24, a, {a:"middle", fs:12, b:true}) + ftT(x + 44, y + 42, b, {a:"middle", fs:12}); });
    o += c148(540, 70, 230, 224, HIS_CLARO.naranja, FT_NARANJA, ["Qué pide el verbo", "Describir: cómo es", "Explicar: por qué", "Comparar: parecidos", "y diferencias", "Justificar: dar razones"], {fs:14, b1:1});
    o += c148(30, 314, 740, 106, "#ffffff", FT_SUAVE, ["Una tarea larga se divide en pasos con fecha:", "buscar información → borrador → corregir → pasar en limpio", "Primero se anota lo que no se puede mover (pruebas, entregas, entrenamientos)."], {fs:14, b1:1});
    return pie148(t148(o, "La semana, a la vista"), "Antes de responder una consigna, subrayá el verbo."); }},
  {id:"tal152-rutinas", mat:"taller", t:"Rutinas de pensamiento: veo, pienso, me pregunto", svg:() => {
    let o = fila148([[["Veo", "describo lo que", "observo, sin interpretar"], HIS_CLARO.azul, FT_AZUL], [["Pienso", "¿qué creo que", "está pasando?"], HIS_CLARO.naranja, FT_NARANJA], [["Me pregunto", "¿qué quiero", "averiguar?"], HIS_CLARO.verde, FT_VERDE]], 70, 120, true);
    o += c148(110, 210, 580, 70, HIS_CLARO.violeta, FT_VIOLETA, ["¿Qué te hace decir eso?", "la pregunta que pide mostrar la evidencia"], {fs:15, b1:1});
    o += c148(30, 300, 360, 120, "#ffffff", FT_GRIS, ["Antes pensaba…", "", "(mi primera idea)"], {fs:15, b1:1});
    o += c148(410, 300, 360, 120, "#ffffff", FT_VERDE, ["Ahora pienso…", "", "(lo que cambió y por qué)"], {fs:15, b1:1}) + ftFlecha(392, 360, 408, 360, FT_TINTA, 2.5);
    return pie148(t148(o, "Pensar en voz alta, con orden"), "Rutinas del Proyecto Zero (Universidad de Harvard)."); }},
  {id:"tal152-semaforo", mat:"taller", t:"Semáforo de autoevaluación y guion de preguntas", svg:() => {
    let o = `<rect x="80" y="66" width="120" height="330" rx="24" fill="${FT_TINTA}"/>`;
    [[FT_VERDE, "Lo entiendo y", "podría explicarlo"], [FT_NARANJA, "Lo entiendo", "con ayuda"], [FT_ROJO, "Todavía no", "lo entiendo"]].forEach(([c, a, b], i) => { const y = 120 + i * 108; o += `<circle cx="140" cy="${y}" r="40" fill="${c}"/>` + ftT(220, y - 4, a, {fs:15, b:true}) + ftT(220, y + 18, b, {fs:14}); });
    o += c148(440, 66, 330, 210, HIS_CLARO.azul, FT_AZUL, ["Guion de preguntas", "¿Qué hice?", "¿Qué me salió bien?", "¿Qué me costó?", "¿Qué haría distinto?"], {fs:15, b1:1});
    o += c148(440, 296, 330, 124, HIS_CLARO.gris, FT_GRIS, ["Presentación oral", "se escucha · se entiende", "mira al público · usa apoyo"], {fs:14, b1:1});
    return pie148(t148(o, "¿Cómo me fue y por qué?"), "Saber qué mejorar es más útil que una nota."); }},
  {id:"tal152-brujula", mat:"taller", t:"Puntos de la brújula y afirmar, apoyar, cuestionar", svg:() => {
    let o = `<circle cx="240" cy="240" r="130" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2"/><line x1="240" y1="110" x2="240" y2="370" stroke="${FT_GRIS}" stroke-width="2"/><line x1="110" y1="240" x2="370" y2="240" stroke="${FT_GRIS}" stroke-width="2"/>`;
    [["N", "Necesito saber", 240, 100, "middle"], ["S", "Sugerencia", 240, 392, "middle"], ["E", "Entusiasma", 376, 230, "start"], ["O", "Preocupa", 104, 230, "end"]].forEach(([l, t, x, y, a]) => { o += ftT(x, y, `${l}: ${t}`, {a, fs:14, b:true, c:FT_AZUL}); });
    o += ftT(240, 262, "la propuesta", {a:"middle", fs:13, it:true});
    o += c148(500, 70, 270, 100, HIS_CLARO.azul, FT_AZUL, ["Afirmar", "una idea sobre el tema"], {fs:15, b1:1}) + ftFlecha(635, 172, 635, 186, FT_TINTA, 2);
    o += c148(500, 190, 270, 100, HIS_CLARO.verde, FT_VERDE, ["Apoyar", "datos, ejemplos, fuentes"], {fs:15, b1:1}) + ftFlecha(635, 292, 635, 306, FT_TINTA, 2);
    o += c148(500, 310, 270, 100, HIS_CLARO.naranja, FT_NARANJA, ["Cuestionar", "¿qué la pone en duda?"], {fs:15, b1:1});
    return pie148(t148(o, "Mirar una propuesta desde todos lados"), "Al final, un titular resume la posición del grupo."); }},
  {id:"tal152-escalera", mat:"taller", t:"Escalera de la retroalimentación", svg:() => {
    const P = [["1. Aclarar", "«¿Qué quisiste decir con…?»", HIS_CLARO.gris, FT_GRIS], ["2. Valorar", "«Me gustó… porque…»", HIS_CLARO.verde, FT_VERDE], ["3. Expresar inquietudes", "«Me pregunto si…»", HIS_CLARO.naranja, FT_NARANJA], ["4. Sugerir", "«¿Y si probás…?»", HIS_CLARO.azul, FT_AZUL]];
    let o = ""; P.forEach(([a, b, f, k], i) => { o += c148(30 + i * 80, 330 - i * 84, 290, 70, f, k, [a, b], {fs:15, b1:1}); });
    o += c148(560, 70, 210, 150, HIS_CLARO.rojo, FT_ROJO, ["No ayuda", "«Está mal»", "«No me gusta»"], {fs:15, b1:1});
    o += c148(560, 250, 210, 150, HIS_CLARO.verde, FT_VERDE, ["Ayuda", "dice qué funciona,", "qué no y cómo", "mejorarlo"], {fs:15, b1:1});
    return pie148(t148(o, "Una devolución que sirve"), "Escalera de la retroalimentación (Daniel Wilson, Proyecto Zero)."); }},
  {id:"tal152-metas", mat:"taller", t:"Tutorial para ingresantes y metas para el año siguiente", svg:() => {
    let o = fila148([[["Gancho", "una pregunta", "o un problema"], HIS_CLARO.naranja, FT_NARANJA], [["Pasos", "uno por vez,", "con ejemplos"], HIS_CLARO.azul, FT_AZUL], [["Consejo", "lo que a mí", "me sirvió"], HIS_CLARO.verde, FT_VERDE], [["Cierre", "resumen en", "una frase"], HIS_CLARO.violeta, FT_VIOLETA]], 70, 110, true);
    o += ftT(400, 214, "Una meta que se puede cumplir", {a:"middle", fs:16, b:true});
    o += c148(30, 230, 360, 90, HIS_CLARO.rojo, FT_ROJO, ["Vaga", "«Voy a estudiar más»"], {fs:15, b1:1});
    o += c148(410, 230, 360, 90, HIS_CLARO.verde, FT_VERDE, ["Concreta, medible y con fecha", "«Repaso Matemática 3 veces por semana", "hasta las vacaciones de invierno»"], {fs:14, b1:1});
    o += c148(110, 340, 580, 80, "#ffffff", FT_SUAVE, ["Evidencias del año: algo que mejoré,", "algo que me costó y algo de lo que estoy orgulloso."], {fs:14, b1:1});
    return pie148(t148(o, "Lo que aprendí, para otros y para mí"), "Las metas se revisan al empezar el año."); }},
  {id:"tal152-argumento", mat:"taller", t:"Estructura de una charla argumentativa breve", svg:() => {
    const P = [["Apertura", "una pregunta, un dato", "o una historia", HIS_CLARO.gris, FT_GRIS], ["Tesis", "mi idea en una frase", "", HIS_CLARO.azul, FT_AZUL], ["Argumentos", "dos razones", "con un ejemplo", HIS_CLARO.verde, FT_VERDE], ["Contraargumento", "«Algunos dicen que…,", "pero…»", HIS_CLARO.naranja, FT_NARANJA], ["Cierre", "vuelvo a la tesis", "e invito a actuar", HIS_CLARO.violeta, FT_VIOLETA]];
    let o = ""; P.forEach(([a, b, c, f, k], i) => { const y = 66 + i * 70; o += c148(150, y, 500, 60, f, k, c ? [a, `${b} ${c}`] : [a, b], {fs:15, b1:1}); if (i < 4) o += ftFlecha(400, y + 61, 400, y + 69, FT_TINTA, 2); });
    o += ftT(400, 428, "Dos minutos: alcanza para una idea bien contada.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Convencer con una idea clara"), "Un buen ejemplo convence más que muchos datos."); }},
  {id:"tal152-rompecabezas", mat:"taller", t:"Rompecabezas: grupos de expertos y grupos base", svg:() => {
    const C = [FT_AZUL, FT_NARANJA, FT_VERDE, FT_VIOLETA], CL = [HIS_CLARO.azul, HIS_CLARO.naranja, HIS_CLARO.verde, HIS_CLARO.violeta], L = ["A", "B", "C", "D"];
    let o = ftT(200, 80, "1. Grupos de expertos", {a:"middle", fs:15, b:true}) + ftT(600, 80, "2. Vuelven a su grupo base", {a:"middle", fs:15, b:true});
    for (let g = 0; g < 4; g++){ const cx = 105 + (g % 2) * 190, cy = 150 + Math.floor(g / 2) * 130; o += `<rect x="${cx - 70}" y="${cy - 52}" width="140" height="104" rx="12" fill="${CL[g]}" stroke="${C[g]}"/>` + ftT(cx, cy - 32, `Parte ${L[g]}`, {a:"middle", fs:13, b:true}); for (let p = 0; p < 4; p++) o += `<circle cx="${cx - 45 + p * 30}" cy="${cy + 10}" r="11" fill="${C[g]}"/>`; }
    for (let g = 0; g < 4; g++){ const cx = 505 + (g % 2) * 190, cy = 150 + Math.floor(g / 2) * 130; o += `<rect x="${cx - 70}" y="${cy - 52}" width="140" height="104" rx="12" fill="#ffffff" stroke="${FT_GRIS}"/>` + ftT(cx, cy - 32, `Grupo ${g + 1}`, {a:"middle", fs:13, b:true}); for (let p = 0; p < 4; p++) o += `<circle cx="${cx - 45 + p * 30}" cy="${cy + 10}" r="11" fill="${C[p]}"/>`; }
    o += ftFlecha(380, 214, 420, 214, FT_TINTA, 3);
    o += c148(60, 360, 680, 60, HIS_CLARO.gris, FT_GRIS, ["Cada uno enseña su parte: nadie termina si no terminan todos.", "Roles: coordinación · registro · tiempo · vocería"], {fs:14, b1:1});
    return pie148(t148(o, "Todos son necesarios"), "Técnica del rompecabezas (Elliot Aronson, 1971)."); }},
  {id:"tal152-mapa", mat:"taller", t:"Mapa de ideas del recorrido y metas para el Ciclo Orientado", svg:() => {
    let o = c148(300, 190, 200, 80, HIS_CLARO.naranja, FT_NARANJA, ["Mi Ciclo Básico"], {fs:17, b:true});
    [["Logros", "lo que aprendí", 40, 70, HIS_CLARO.verde, FT_VERDE], ["Dificultades", "lo que me costó", 560, 70, HIS_CLARO.rojo, FT_ROJO], ["Hábitos", "cómo estudio", 40, 310, HIS_CLARO.azul, FT_AZUL], ["Intereses", "lo que me gusta", 560, 310, HIS_CLARO.violeta, FT_VIOLETA]].forEach(([a, b, x, y, f, k]) => { o += c148(x, y, 200, 72, f, k, [a, b], {fs:15, b1:1}) + ftFlecha(x < 300 ? x + 202 : x - 2, y + 36, x < 300 ? 298 : 502, 230, FT_TINTA, 2); });
    o += c148(250, 360, 300, 60, "#ffffff", FT_SUAVE, ["Metas para cuarto año", "y una carta a mi yo futuro"], {fs:14, b1:1});
    return pie148(t148(o, "Mirar el camino para elegir el siguiente"), "La orientación se elige por intereses, no solo por los amigos."); }}
];

/* Comunicación y Taller: las figuras del tema */
function figurasTemaV153(){
  const L = figurasTemaV152();
  try {
    if (mat152()){ const T = tema152(); if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean); }
    return L.filter(f => !/^(com|tal)152-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
function initV152(){
  try {
    FIG152.forEach(f => { f.k = f.k || /^$/; if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    /* verbos que llevan tilde al conjugarse («evalúa», no «evalua») */
    Object.assign(CONJ_IRREG, {evaluar:"evalúa", autoevaluar:"autoevalúa", reevaluar:"reevalúa", continuar:"continúa", situar:"sitúa", ubicar:"ubica", enviar:"envía", variar:"varía", actuar:"actúa", graduar:"gradúa", efectuar:"efectúa", valuar:"valúa", ampliar:"amplía", confiar:"confía", guiar:"guía"});
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV152", e, "aviso"); }
}

/* ============================================================
   Versión 153: Sociología, Economía y Filosofía tema por tema.
   Cada tema trae una situación para empezar, objetivos, actividades, cierre, figura y recursos propios.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado153(tema){
  try { return legado152(tema) || (!!state.leg153 && state.leg153 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
/* la bibliografía sugerida, sin tocar, se reconoce al reabrir: antes quedaba como editada y no seguía al tema */
const bibAuto227 = () => { const el = $("bibliografia"); return !!(el && el.value.trim() && !state.edited.bibliografia && el.value === state.bibSug); };
function foto(){ const f = fotoV153(); if (bibAuto227()) f.bibAuto = 1; f.r153 = 1; f.leg153 = state.leg153 || ""; f.r206 = 1; f.leg206 = state.leg206 || ""; f.r300 = 1; f.leg300 = state.leg300 || ""; f.r301 = 1; f.leg301 = state.leg301 || ""; f.r302 = 1; f.leg302 = state.leg302 || ""; f.r303 = 1; f.leg303 = state.leg303 || ""; return f; }
function aplicar(saved){
  /* las guardadas antes de la versión 206 conservan su texto (complementos/planificar.js) */
  state.bibSug = saved && saved.v && saved.bibAuto ? saved.v.bibliografia : undefined;
  state.leg206 = saved && saved.v ? (saved.r206 ? (saved.leg206 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  /* las guardadas antes de la versión 300 conservan sus NAP y su situación de inicio */
  state.leg300 = saved && saved.v ? (saved.r300 ? (saved.leg300 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  /* las guardadas antes de la versión 301 conservan las fuentes de Historia y Ética que tenían (694-historia-y-etica-antes.js) */
  state.leg301 = saved && saved.v ? (saved.r301 ? (saved.leg301 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  state.leg302 = saved && saved.v ? (saved.r302 ? (saved.leg302 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  state.leg303 = saved && saved.v ? (saved.r303 ? (saved.leg303 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  state.leg153 = saved && saved.v ? (saved.r153 ? (saved.leg153 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV153(saved);
}
function mat153(){ try { const m = mat136(val("materia")); return (m === "sociologia" || m === "economia" || m === "filosofia") && !legado153(val("tema")) ? m : ""; } catch (e) { return ""; } }
function tema153(){
  try { const m = mat153(); if (!m) return null; const a = anio143(), tn = temaN143(val("tema")); return (m === "sociologia" ? SOC153 : m === "economia" ? ECO153 : FIL153).find(x => x.a.includes(a) && x.k.test(tn)) || null; }
  catch (e) { logSilencioso(e); return null; }
}

/* {a, k, v, f, fu, q, og, ob, de, ci, cr, fig, rec} */
const SOC153 = [
  {a:["10"], k:/^la mirada sociologica/, v:"Se presenta esta situación",
   f:"En el curso, casi todos tienen las mismas zapatillas, de una marca que se puso de moda en TikTok. Cuando se les pregunta, cada uno dice que las eligió porque le gustaban.",
   fu:"situación de un curso de cuarto año", q:"¿Las eligieron ustedes o las eligió la moda? ¿Qué otras decisiones que parecen personales tienen algo de social?",
   og:"Que los estudiantes reconozcan cómo la sociedad influye en decisiones que parecen individuales, usando la mirada sociológica para analizar su vida cotidiana.",
   ob:["Distinguir explicaciones individuales y sociales de un mismo hecho.", "Explicar la imaginación sociológica con un ejemplo propio.", "Comparar las preguntas de tres sociólogos clásicos.", "Formular una pregunta sociológica sobre el propio entorno."],
   de:["En parejas, cada estudiante anota tres decisiones de su semana (qué ropa usó, qué música escuchó, qué comió) y la razón de cada una; después separan las razones individuales de las sociales: la familia, el grupo de amigos, la moda, la publicidad.", "Con la figura de la mirada sociológica, se presenta la relación entre individuo y sociedad: Wright Mills la llamó «imaginación sociológica», la capacidad de unir la propia biografía con la historia y la sociedad.", "Se comparan las preguntas de tres sociólogos clásicos: Durkheim (¿qué mantiene unida a una sociedad?), Weber (¿por qué las personas actúan como actúan?) y Marx (¿cómo influye el trabajo en la vida social?).", "En grupos analizan un caso: por qué muchos jóvenes de Tucumán eligen carreras parecidas a las de su familia o deciden irse a estudiar a otra provincia. Distinguen las explicaciones individuales de las sociales y justifican cuál les parece más completa.", "Cada grupo formula una pregunta sociológica sobre su barrio o su escuela, que empiece con «¿por qué…?» y que no se pueda responder solo con «porque cada uno quiere»."],
   ci:["Cada estudiante vuelve a una de sus decisiones de la semana y escribe qué parte fue elección propia y qué parte vino de la sociedad."],
   cr:"Relaciona una decisión cotidiana con los factores sociales que la influyen.",
   fig:["soc153-mirada"], rec:["Tarjetas para anotar las decisiones de la semana", "Fragmento breve de «La imaginación sociológica», de Wright Mills"]},
  {a:["10"], k:/^socializacion/, v:"Se presenta esta situación",
   f:"Un chico que se mudó de Buenos Aires a Tafí Viejo cuenta que el primer día no entendía cuando le decían «¿qué hacé, chango?», ni por qué a la siesta las calles quedaban vacías. A las pocas semanas ya hablaba y vivía como sus compañeros.",
   fu:"relato de un estudiante que cambió de escuela", q:"¿Cómo aprendió esas costumbres? ¿Quién se las enseñó?",
   og:"Que los estudiantes expliquen la socialización como el proceso por el que se aprenden la cultura y las normas de una sociedad, identificando el papel de cada institución.",
   ob:["Explicar la socialización primaria y la secundaria con ejemplos propios.", "Identificar normas, valores y costumbres de la cultura local.", "Analizar qué enseña cada institución: la familia, la escuela, el club y las redes.", "Comparar costumbres de distintos lugares sin juzgarlas como mejores o peores."],
   de:["Se lee el relato del chico que se mudó y se marca qué tuvo que aprender: palabras, saludos, horarios y comidas.", "Con la figura de la socialización, se explican la socialización primaria (la familia, los primeros años) y la secundaria (la escuela, los amigos, el club, el trabajo y las redes sociales).", "Se definen cultura, normas y valores con ejemplos de Tucumán: la siesta, el mate compartido, las fiestas patronales y el folklore.", "En grupos, cada uno toma una institución (familia, escuela, club, iglesia o redes) y analiza qué enseña, cómo lo enseña y qué pasa si alguien no cumple sus normas.", "Se comparan costumbres de dos lugares, como saludar con un beso o con la mano, y se distingue el etnocentrismo del relativismo cultural. Cada grupo justifica su posición con un ejemplo."],
   ci:["Cada estudiante escribe una costumbre que aprendió en su familia y otra que aprendió en la escuela o con sus amigos."],
   cr:"Explica la socialización con ejemplos de distintas instituciones.",
   fig:["soc153-socializacion"], rec:["Relato del estudiante que cambió de escuela, impreso", "Afiches para el trabajo por instituciones"]},
  {a:["10"], k:/^estructura social/, v:"Se presenta esta situación",
   f:"Dos chicos de 16 años viven en la misma ciudad. Una tiene computadora propia, clases de inglés y una familia que terminó la universidad; el otro trabaja a la tarde en la verdulería de su tío y hace la tarea en el teléfono de su mamá.",
   fu:"situación de dos estudiantes de San Miguel de Tucumán", q:"¿Tienen las mismas oportunidades? ¿De qué depende lo que cada uno pueda llegar a ser?",
   og:"Que los estudiantes analicen la estructura social y las desigualdades, distinguiendo las diferencias de las desigualdades e interpretando datos sociales de la región.",
   ob:["Distinguir una diferencia de una desigualdad social.", "Identificar dimensiones de la desigualdad: ingresos, educación, salud, vivienda y género.", "Interpretar datos de pobreza e ingresos del INDEC.", "Argumentar qué política pública podría reducir una desigualdad concreta."],
   de:["Se comparan los dos casos del inicio: qué recursos tiene cada uno (dinero, tiempo, contactos, educación de la familia) y cómo influyen en sus oportunidades.", "Con la figura de la estructura social, se explica que la sociedad está organizada en grupos con distinto acceso a los recursos, y se distingue una diferencia (gustos, religión, música) de una desigualdad (acceso a la salud, a la educación o a la vivienda).", "Se interpretan datos de pobreza e ingresos del INDEC por región: los estudiantes buscan el NOA y comparan con otras regiones del país.", "En grupos, con una tarjeta por dimensión, analizan una dimensión de la desigualdad (ingresos, educación, salud, vivienda o género) con una pregunta guía: ¿quién tiene más acceso y por qué?", "Cada grupo argumenta qué política pública podría reducir esa desigualdad y qué objeción podría recibir."],
   ci:["Se vuelve a los dos casos del inicio y cada estudiante completa: «Lo que separa a estos chicos no es solo… sino también…»."],
   cr:"Distingue diferencias de desigualdades sociales con ejemplos.",
   fig:["soc153-estructura"], rec:["Datos de pobreza e ingresos del INDEC por región, impresos", "Tarjetas con las dimensiones de la desigualdad"]},
  {a:["11"], k:/^juventudes/, v:"Se presenta esta frase",
   f:"«Los jóvenes no leen y viven pegados al celular». En el mismo curso, varios leen historias en Wattpad, escriben letras de trap o de cumbia y siguen a booktubers que recomiendan novelas.",
   fu:"frase que circula en redes", q:"¿Esa frase describe a todos los jóvenes? ¿Por qué se habla de «juventudes» y no de «la juventud»?",
   og:"Que los estudiantes analicen las juventudes como construcciones sociales diversas, reconociendo culturas juveniles y estereotipos sobre los jóvenes.",
   ob:["Explicar por qué la juventud es una construcción social y no solo una edad.", "Identificar estereotipos sobre los jóvenes en medios y redes.", "Describir una cultura juvenil: su música, su estética, su lenguaje y sus espacios.", "Comparar cómo vivieron la juventud distintas generaciones."],
   de:["Se lee la frase y se buscan ejemplos del curso que lo contradigan: qué leen, qué escriben y qué crean.", "Con la figura de las juventudes, se explica que la juventud es una construcción social: depende de la época, del lugar, de la clase social y del género. Por eso se habla de juventudes, en plural.", "Se identifican estereotipos sobre los jóvenes (vagos, peligrosos, «nativos digitales») en publicaciones y comentarios de redes, y se discute quién los produce y a quién le sirven.", "En grupos describen una cultura juvenil (trap, cumbia, gamers, K-pop, skaters o folklore joven): música, estética, lenguaje, espacios de encuentro y valores.", "Con una entrevista breve que cada uno hizo a un adulto de su familia, se compara cómo fue su juventud con la propia: qué cambió y qué se mantiene. Cada grupo justifica si hoy ser joven es más fácil o más difícil."],
   ci:["Cada estudiante reescribe la frase del inicio para que describa mejor a las juventudes que conoce."],
   cr:"Explica la juventud como construcción social con ejemplos de culturas juveniles.",
   fig:["soc153-juventudes"], rec:["Publicaciones y comentarios de redes sobre los jóvenes, impresos", "Guía de preguntas para la entrevista familiar"]},
  {a:["11"], k:/^trabajo, consumo/, v:"Se presenta este caso",
   f:"Lucas tiene 18 años y reparte pedidos en bicicleta para una aplicación los fines de semana. No tiene horario fijo, ni obra social, ni vacaciones pagas, y la aplicación lo califica con estrellas después de cada viaje.",
   fu:"caso de un joven que trabaja con una aplicación", q:"¿Lucas es un trabajador o un «socio» de la aplicación? ¿Cómo cambió el trabajo con las plataformas?",
   og:"Que los estudiantes analicen las transformaciones del trabajo y del consumo, y su relación con los estilos de vida de los jóvenes.",
   ob:["Comparar el trabajo formal, el informal y el de plataformas.", "Identificar derechos laborales básicos.", "Analizar cómo la publicidad y las redes promueven estilos de vida a través del consumo.", "Argumentar una posición sobre el consumo responsable."],
   de:["Se analiza el caso de Lucas: qué tiene y qué no tiene en comparación con un empleado registrado.", "Con la figura del trabajo, se comparan el trabajo formal (recibo de sueldo, aportes, obra social y vacaciones), el informal y el de plataformas digitales, y se identifican los derechos laborales básicos.", "Se presenta el consumo como algo más que comprar: lo que consumimos también dice quiénes somos o quiénes queremos ser. Así se forman los estilos de vida.", "En grupos analizan publicidades y videos de influencers: qué estilo de vida promueven, qué producto venden y a quién le hablan.", "Debate: ¿consumir menos es una elección personal o depende de la sociedad? Cada grupo argumenta una posición sobre el consumo responsable con dos razones."],
   ci:["Cada estudiante escribe un consejo para Lucas sobre sus derechos y una pregunta que todavía tiene sobre el trabajo de plataformas."],
   cr:"Reconoce qué derechos laborales le faltan al trabajo de plataformas.",
   fig:["soc153-trabajo"], rec:["Publicidades y videos de influencers para analizar", "Caso de Lucas, impreso"]},
  {a:["11"], k:/^movimientos sociales/, v:"Se presenta este hecho",
   f:"El 3 de junio de 2015, una frase que circuló en redes, «Ni una menos», llevó a cientos de miles de personas a las plazas de todo el país, también en Tucumán. Desde entonces se marcha cada año en esa fecha.",
   fu:"hecho que se recuerda cada 3 de junio", q:"¿Cómo una frase en redes se convierte en un movimiento? ¿Qué cambió en la sociedad desde entonces?",
   og:"Que los estudiantes expliquen qué es un movimiento social y analicen distintas formas de participación ciudadana.",
   ob:["Identificar las características de un movimiento social.", "Analizar movimientos sociales argentinos y sus demandas.", "Comparar formas de participación: votar, firmar, marchar u organizarse en el barrio.", "Proponer una forma de participación para un problema de la escuela."],
   de:["Se reconstruye cómo empezó Ni Una Menos: quiénes lo convocaron, qué reclamaba, qué medios usó y qué consiguió.", "Con la figura de los movimientos sociales, se identifican sus características: una demanda compartida, una identidad («nosotros»), un destinatario y acciones colectivas sostenidas en el tiempo.", "En grupos analizan movimientos sociales argentinos: Madres y Abuelas de Plaza de Mayo, movimientos de trabajadores desocupados, movimientos ambientalistas y centros de estudiantes. Para cada uno anotan la demanda, las acciones y los logros.", "Se comparan formas de participación: votar, firmar una petición, marchar, organizarse en el barrio o participar en el centro de estudiantes. Cada grupo justifica cuál es más efectiva para un problema concreto.", "Cada grupo propone una forma de participación para un problema de la escuela (los baños, el patio, el horario del buffet) y la presenta al curso."],
   ci:["Cada estudiante completa: «Un movimiento social se diferencia de un grupo de amigos porque…»."],
   cr:"Identifica la demanda, las acciones y los logros de un movimiento social.",
   fig:["soc153-movimientos"], rec:["Fichas sobre movimientos sociales argentinos", "Afiches para presentar las propuestas"]},
  {a:["12"], k:/^medios, redes/, v:"Se presenta esta situación",
   f:"Dos compañeros buscan lo mismo en TikTok durante una semana. A uno le aparecen videos que dicen que la inteligencia artificial va a quitar todos los trabajos; al otro, videos que dicen que va a crear trabajos nuevos. Los dos están seguros de tener razón.",
   fu:"situación de dos estudiantes de sexto año", q:"¿Por qué cada uno ve una realidad distinta? ¿Quién decide lo que nos aparece en la pantalla?",
   og:"Que los estudiantes analicen cómo los medios y las redes participan en la construcción social de la realidad.",
   ob:["Explicar la construcción social de la realidad con ejemplos.", "Identificar cómo los medios eligen qué temas poner en agenda.", "Analizar el efecto de los algoritmos y de las burbujas de filtro.", "Comparar cómo dos medios presentan el mismo hecho."],
   de:["Se comparan los dos inicios de TikTok: qué ve cada uno, por qué y qué opinión puede formarse cada uno sobre la inteligencia artificial.", "Con la figura de la construcción de la realidad, se explica la idea de Berger y Luckmann: la realidad social se construye entre todos, con lo que se dice, se repite y termina pareciendo natural.", "Se presenta la agenda de los medios: los medios no dicen qué pensar, pero sí sobre qué pensar. Se revisan las portadas de dos medios del mismo día y se anotan los temas que eligen.", "En grupos analizan cómo funcionan los algoritmos y las burbujas de filtro: cada uno anota los temas de las primeras cinco publicaciones de su inicio, sin datos personales, y se comparan.", "Cada grupo compara cómo dos medios presentan el mismo hecho (palabras, fotos, a quién citan) y justifica qué realidad construye cada uno."],
   ci:["Cada estudiante escribe una acción concreta para salir de su burbuja durante una semana."],
   cr:"Analiza cómo los medios y las redes seleccionan y presentan la realidad.",
   fig:["soc153-realidad"], rec:["Portadas de dos medios del mismo día", "Celulares para revisar el inicio de una red social, sin mostrar datos personales"]},
  {a:["12"], k:/^problematicas sociales/, v:"Se presenta esta situación",
   f:"En el verano hubo muchos casos de dengue en varios barrios de Tucumán. En algunas casas había agua estancada en cubiertas y baldes; en otras cuadras, el problema era que el camión de la basura pasaba poco.",
   fu:"situación que se repite cada verano", q:"¿El dengue es un problema de salud de cada familia o un problema social? ¿Quiénes tienen que hacer algo?",
   og:"Que los estudiantes analicen una problemática social de Tucumán, identificando sus causas, sus actores y posibles respuestas.",
   ob:["Distinguir un problema individual de un problema social.", "Identificar causas, consecuencias y actores de una problemática local.", "Analizar datos y testimonios sobre la problemática elegida.", "Proponer una acción posible desde la escuela o el barrio."],
   de:["A partir del caso del dengue, se distingue un problema individual (una persona enferma) de un problema social (afecta a muchos, tiene causas colectivas y necesita respuestas colectivas).", "En grupos eligen una problemática social de Tucumán: dengue, inundaciones, desempleo juvenil, consumos problemáticos, siniestros viales o acceso al agua y a la vivienda.", "Con la figura del árbol de problemas, cada grupo identifica las causas (raíces), el problema (tronco) y las consecuencias (ramas), y nombra a los actores: el Estado, los vecinos, la escuela y las organizaciones.", "Cada grupo analiza datos y testimonios sobre su problemática: estadísticas oficiales, relatos de vecinos e información de organizaciones del barrio.", "Cada grupo propone una acción posible desde la escuela o el barrio y justifica por qué atacaría una causa y no solo una consecuencia."],
   ci:["Cada grupo presenta su árbol en pocas palabras y el curso elige la acción más posible de llevar adelante."],
   cr:"Identifica causas, consecuencias y actores de una problemática social local.",
   fig:["soc153-arbol"], rec:["Afiches y fibrones para el árbol de problemas", "Estadísticas oficiales de salud y empleo de Tucumán"]},
  {a:["12"], k:/^metodologia/, v:"Se presenta esta situación",
   f:"Un grupo quiere saber por qué muchos chicos de la escuela llegan sin desayunar. Uno propone preguntar «¿Desayunás? Sí o no»; otra prefiere conversar con algunos para entender las razones.",
   fu:"situación de un grupo de sexto año", q:"¿Qué método les va a dar mejor información? ¿Se puede usar más de uno?",
   og:"Que los estudiantes diseñen una pequeña investigación social con encuestas y entrevistas, cuidando la calidad de las preguntas y la ética.",
   ob:["Distinguir el enfoque cuantitativo del cualitativo.", "Formular un problema y una pregunta de investigación.", "Diseñar preguntas de encuesta y de entrevista sin sesgos.", "Justificar las decisiones éticas de una investigación: consentimiento, anonimato y uso de los datos."],
   de:["Se comparan las dos propuestas del inicio: qué información da una encuesta con «sí o no» y qué información da una entrevista.", "Con la figura de las etapas de la investigación social, se presentan el problema, la pregunta, el método, la recolección de datos, el análisis y la comunicación de los resultados, y se distinguen el enfoque cuantitativo (encuestas, números) y el cualitativo (entrevistas, relatos).", "Se revisan preguntas mal formuladas (con sesgo, dobles o que inducen la respuesta) y se reescriben: «¿No te parece que la cantina es cara?» pasa a ser «¿Qué te parecen los precios de la cantina?».", "En grupos diseñan una pequeña investigación sobre un tema de la escuela: formulan el problema y la pregunta, y escriben cinco preguntas de encuesta y tres de entrevista.", "Cada grupo justifica sus decisiones éticas: cómo pide el consentimiento, cómo mantiene el anonimato y qué hace con los datos."],
   ci:["Cada grupo prueba su encuesta con otro grupo y corrige una pregunta que no se entendió."],
   cr:"Diseña preguntas de encuesta y de entrevista claras y sin sesgos.",
   fig:["soc153-investigacion"], rec:["Preguntas mal formuladas para reescribir", "Planilla para registrar las respuestas de la encuesta"]}
];

const ECO153 = [
  {a:["10"], k:/^necesidades, bienes/, v:"Se presenta este caso",
   f:"La familia de Sofía cobra el sueldo y tiene que decidir: pagar la cuota de la moto, comprar zapatillas para la escuela o salir a comer el domingo. No alcanza para todo.",
   fu:"caso de una familia tucumana", q:"¿Por qué no alcanza? ¿Cómo se decide qué es más importante?",
   og:"Que los estudiantes expliquen el problema económico como la relación entre necesidades ilimitadas y recursos escasos, y lo apliquen a decisiones cotidianas.",
   ob:["Clasificar necesidades y bienes con ejemplos propios.", "Explicar la escasez y el costo de oportunidad.", "Analizar decisiones familiares y públicas como elecciones entre alternativas.", "Justificar una decisión económica teniendo en cuenta lo que se resigna."],
   de:["Se analiza la decisión de la familia de Sofía: qué necesidades están en juego y qué se resigna con cada elección.", "Con la figura del problema económico, se clasifican las necesidades (primarias y secundarias, individuales y colectivas) y los bienes (libres y económicos, de consumo y de capital, públicos y privados).", "Se explica la escasez: los recursos son limitados y las necesidades, ilimitadas. Por eso toda decisión tiene un costo de oportunidad, que es lo mejor que se deja de hacer al elegir.", "En grupos analizan decisiones: qué hace un estudiante con su tiempo libre, qué hace una familia con su sueldo y qué hace el municipio con su presupuesto (¿una plaza o cloacas?).", "Cada grupo justifica una de esas decisiones y nombra su costo de oportunidad."],
   ci:["Cada estudiante escribe una decisión que tomó esta semana y cuál fue su costo de oportunidad."],
   cr:"Explica el costo de oportunidad de una decisión económica cotidiana.",
   fig:["eco153-escasez"], rec:["Tarjetas con decisiones para clasificar", "Caso de la familia de Sofía, impreso"]},
  {a:["10"], k:/^agentes economicos/, v:"Se presenta este caso",
   f:"Doña Marta tiene una panadería en Banda del Río Salí. Compra harina a un molino, paga el sueldo de dos empleados, paga impuestos y vende el pan a las familias del barrio, que lo pagan con lo que ganan en sus trabajos.",
   fu:"caso de un comercio del barrio", q:"¿Cuántas personas e instituciones participan en un kilo de pan? ¿Cómo circula el dinero?",
   og:"Que los estudiantes expliquen el circuito económico identificando a los agentes económicos y los flujos que los unen.",
   ob:["Identificar a los agentes económicos: familias, empresas, Estado y sector externo.", "Explicar el flujo real y el flujo monetario del circuito económico.", "Analizar la función de cada agente en un caso cercano.", "Representar el circuito económico de un producto local."],
   de:["Con el caso de la panadería, se identifican los agentes económicos: las familias (consumen y trabajan), las empresas (producen), el Estado (cobra impuestos y brinda servicios) y el sector externo (compra y vende a otros países).", "Con la figura del circuito económico, se explican el flujo real (bienes, servicios y trabajo) y el flujo monetario (sueldos, pagos e impuestos), que van en sentidos opuestos.", "Se analiza qué pasa en el circuito si las familias dejan de comprar o si sube un impuesto: cada grupo sigue el efecto paso a paso y lo justifica.", "En grupos representan el circuito económico de un producto local (limón, azúcar, empanadas o el servicio de internet), con una flecha para cada flujo.", "Cada grupo compara su circuito con el de otro grupo y busca qué agentes se repiten."],
   ci:["Se vuelve al pan de doña Marta: cada estudiante nombra un agente económico y explica cómo recibe dinero en ese circuito."],
   cr:"Representa el circuito económico con sus agentes y sus flujos.",
   fig:["eco153-circuito"], rec:["Afiches y fibrones de dos colores para los flujos", "Caso de la panadería, impreso"]},
  {a:["10"], k:/^mercado/, v:"Se presenta esta situación",
   f:"Antes de los partidos de la Selección en el Mundial 2026, las camisetas y los televisores subieron de precio en muchos negocios. Cuando terminó el torneo, las mismas camisetas se ofrecían con descuento.",
   fu:"situación de los comercios durante el Mundial", q:"¿Por qué subió el precio y después bajó? ¿Quién decide cuánto cuesta algo?",
   og:"Que los estudiantes expliquen cómo se forman los precios en el mercado a partir de la oferta y la demanda, e interpreten sus variaciones.",
   ob:["Explicar la ley de la oferta y la ley de la demanda.", "Interpretar un gráfico de oferta y demanda con el precio de equilibrio.", "Analizar factores que desplazan la oferta o la demanda.", "Comparar mercados competitivos con mercados concentrados."],
   de:["Se analizan las camisetas del inicio: qué pasó con la demanda antes del torneo y después.", "Con la figura del mercado, se explican la ley de la demanda (si sube el precio, se compra menos) y la ley de la oferta (si sube el precio, se quiere vender más), y se ubica el precio de equilibrio donde las dos curvas se cruzan.", "Se construye en el pizarrón, y en papel cuadriculado en cada grupo, un gráfico de oferta y demanda con una tabla sencilla de precios y cantidades de empanadas para una feria escolar.", "En grupos, con tarjetas, analizan casos que desplazan la oferta o la demanda: una helada que arruina la cosecha de limón, una moda en redes, un aumento de sueldos o una panadería nueva en la cuadra.", "Se comparan mercados competitivos (muchas verdulerías en el barrio) con mercados concentrados (pocas empresas de telefonía). Cada grupo justifica en cuál los precios pueden subir con más facilidad."],
   ci:["Cada estudiante explica con sus palabras por qué subieron y bajaron las camisetas, usando la oferta y la demanda."],
   cr:"Interpreta variaciones de precios usando la oferta y la demanda.",
   fig:["eco153-mercado"], rec:["Papel cuadriculado para que cada grupo construya el gráfico de oferta y demanda", "Tarjetas con casos que mueven la oferta o la demanda"]},
  {a:["11"], k:/^dinero, inflacion/, v:"Se presentan estas dos situaciones",
   f:"Una abuela cuenta que en 1989 los precios del supermercado cambiaban varias veces en el mismo día. Su nieta paga todo con una billetera virtual y deja sus ahorros en una cuenta que le paga intereses todos los días.",
   fu:"relato de dos generaciones de una familia", q:"¿Qué es el dinero si cada vez compra menos? ¿Dónde conviene tener los ahorros?",
   og:"Que los estudiantes expliquen las funciones del dinero, la inflación y el funcionamiento básico del sistema financiero, y los apliquen a decisiones personales.",
   ob:["Explicar las funciones del dinero.", "Calcular la variación porcentual de un precio como medida de la inflación.", "Identificar las instituciones del sistema financiero: bancos, billeteras virtuales y Banco Central.", "Analizar los riesgos de las ofertas de dinero fácil y de los créditos con intereses altos."],
   de:["Se comparan las dos situaciones del inicio: qué le pasa al dinero cuando hay inflación y cómo se usa el dinero hoy.", "Se explican las funciones del dinero (medio de cambio, unidad de cuenta y reserva de valor) y se discute cuál se pierde primero con la inflación.", "Con la figura del dinero, la inflación y el sistema financiero, se calcula la variación porcentual del precio de una canasta sencilla (pan, leche, yerba y boleto de colectivo) y se explica cómo mide el INDEC el índice de precios al consumidor.", "Se identifican las instituciones del sistema financiero: ahorristas, bancos, billeteras virtuales, el Banco Central y quienes piden préstamos. Se compara la tasa de interés con la inflación.", "En grupos analizan ofertas de dinero fácil (préstamos al instante, apuestas en línea, «inversiones» que prometen duplicar la plata) y justifican qué riesgos tiene cada una."],
   ci:["Cada estudiante escribe un consejo para un amigo que recibió una oferta de dinero fácil."],
   cr:"Explica las funciones del dinero y el efecto de la inflación sobre los ahorros.",
   fig:["eco153-inflacion"], rec:["Precios de una canasta sencilla en dos fechas", "Capturas de ofertas de dinero fácil, sin datos personales"]},
  {a:["11"], k:/^macroeconomia/, v:"Se presenta esta situación",
   f:"En la misma semana, un medio informa que «la economía creció» y otro, que «aumentó la pobreza». Los dos usan datos oficiales.",
   fu:"información de dos medios", q:"¿Puede crecer la economía y al mismo tiempo haber más pobreza? ¿Qué mide cada dato?",
   og:"Que los estudiantes interpreten indicadores macroeconómicos (PBI, empleo y distribución del ingreso) y los relacionen con la vida de las personas.",
   ob:["Explicar qué mide el PBI y qué deja afuera.", "Interpretar las tasas de actividad, empleo y desocupación.", "Analizar la distribución del ingreso por deciles y con el coeficiente de Gini.", "Argumentar por qué el crecimiento económico no siempre reduce la desigualdad."],
   de:["Se comparan las dos frases del inicio y se anota qué indicador usa cada una.", "Con la figura de los indicadores de la macroeconomía, se explica qué mide el PBI (el valor de todo lo que se produce en un año) y qué deja afuera: el trabajo doméstico, la economía informal y el cuidado del ambiente.", "Se interpretan las tasas de actividad, empleo y desocupación de la Encuesta Permanente de Hogares del INDEC para el aglomerado Gran Tucumán-Tafí Viejo.", "Se explica la distribución del ingreso: con una torta de papel repartida entre diez personas (los deciles) se muestra qué parte se queda el decil más rico y cuál el más pobre, y se presenta el coeficiente de Gini.", "En grupos argumentan por qué la economía puede crecer mientras aumenta la pobreza, usando al menos dos indicadores."],
   ci:["Se vuelve a las dos frases y cada estudiante explica cómo pueden ser ciertas las dos."],
   cr:"Usa al menos dos indicadores para explicar la situación económica del país.",
   fig:["eco153-macro"], rec:["Datos de la Encuesta Permanente de Hogares del INDEC para Gran Tucumán-Tafí Viejo", "Una torta de papel repartida entre diez personas"]},
  {a:["11"], k:/^el estado en la economia/, v:"Se presenta este caso",
   f:"Tomás mira el ticket del almacén y descubre que una parte de lo que pagó por una gaseosa es IVA. «Yo no pago impuestos, tengo 16 años», dice.",
   fu:"situación de un estudiante en el almacén", q:"¿Tomás paga impuestos? ¿Adónde va esa plata?",
   og:"Que los estudiantes expliquen el papel del Estado en la economía, cómo se financia y en qué gasta, analizando el presupuesto público.",
   ob:["Distinguir impuestos directos e indirectos.", "Explicar cómo se arma un presupuesto público con sus recursos y sus gastos.", "Analizar en qué gasta el Estado provincial o municipal.", "Debatir sobre la progresividad de los impuestos con argumentos."],
   de:["Se analiza el ticket de Tomás y se calcula qué parte del precio corresponde al IVA (21 %).", "Se distinguen los impuestos directos (Ganancias, Bienes Personales, impuesto inmobiliario) de los indirectos (IVA, impuesto a los combustibles), y se explica quién los paga en cada caso.", "Con la figura del presupuesto, se presentan los recursos del Estado (impuestos, tasas, coparticipación) y sus gastos (salud, educación, seguridad, obras públicas, sueldos y jubilaciones).", "En grupos analizan una parte del presupuesto de la provincia de Tucumán o del municipio: en qué se gasta más y qué falta.", "Debate: ¿es justo que todos paguen el mismo IVA por la leche? Cada grupo argumenta sobre impuestos progresivos y regresivos."],
   ci:["Cada estudiante le responde a Tomás en tres renglones."],
   cr:"Reconoce los impuestos que paga en su vida cotidiana.",
   fig:["eco153-presupuesto"], rec:["Tickets de compra para calcular el IVA", "Resumen del presupuesto provincial o municipal"]},
  {a:["12"], k:/^economia argentina/, v:"Se presenta esta escena",
   f:"En el almuerzo del domingo, el abuelo dice que cuando era joven «había trabajo para todos en el ingenio», la tía recuerda el «uno a uno» de los noventa y el primo habla de la crisis de 2001.",
   fu:"escena de una familia tucumana", q:"¿Por qué cada generación recuerda una economía distinta? ¿Qué modelos económicos tuvo la Argentina?",
   og:"Que los estudiantes caractericen los principales modelos económicos argentinos y los relacionen con la vida cotidiana de cada etapa.",
   ob:["Caracterizar los principales modelos económicos de la Argentina.", "Ubicar los modelos económicos en una línea de tiempo con sus datos principales.", "Comparar quiénes ganaban y quiénes perdían en cada modelo.", "Relacionar los modelos con la historia de la industria azucarera de Tucumán."],
   de:["Se ubican los recuerdos de la familia del inicio en una línea de tiempo.", "Con la figura de los modelos económicos, se caracterizan el modelo agroexportador (1880-1930), la industrialización por sustitución de importaciones (1930-1976) y el modelo de apertura y valorización financiera (1976-2001), y se presentan los debates de las etapas posteriores.", "En grupos, cada uno toma una etapa y completa una ficha con datos: qué se producía, qué se exportaba, cómo era el empleo y qué pasaba con los salarios.", "Se comparan los modelos con una pregunta: ¿quiénes ganaban y quiénes perdían en cada uno? Cada grupo justifica su respuesta con un dato.", "Se relaciona la historia con Tucumán: el crecimiento de los ingenios azucareros con el mercado interno y el cierre de once ingenios en 1966."],
   ci:["Cada estudiante escribe una pregunta para hacerle a un adulto de su familia sobre la economía de su juventud."],
   cr:"Caracteriza los modelos económicos argentinos con datos de cada etapa.",
   fig:["eco153-modelos"], rec:["Línea de tiempo en papel afiche", "Fichas con datos de cada etapa"]},
  {a:["12"], k:/^comercio internacional/, v:"Se presenta este recorrido",
   f:"Las zapatillas de Juan se diseñaron en Estados Unidos, se fabricaron en Vietnam con caucho de Malasia y se compraron por internet a un vendedor de China. Mientras tanto, el limón que se cosecha a pocos kilómetros de su casa viaja en barco a Europa.",
   fu:"recorrido de dos productos", q:"¿Por qué una zapatilla da la vuelta al mundo? ¿Qué le vende Tucumán al mundo y qué le compra?",
   og:"Que los estudiantes expliquen el comercio internacional y la globalización, analizando sus efectos sobre la producción y el empleo locales.",
   ob:["Explicar por qué los países comercian, usando las ventajas comparativas y la especialización.", "Interpretar la balanza comercial con datos de exportaciones e importaciones.", "Analizar los efectos de la globalización sobre el empleo y la producción locales.", "Argumentar a favor o en contra de una medida de protección comercial."],
   de:["Con la figura del comercio internacional, se reconstruye el recorrido de las zapatillas y del limón.", "Se explica por qué los países comercian: ventajas comparativas, especialización y escala. Tucumán exporta limón y azúcar; la Argentina importa celulares, autopartes y maquinaria.", "Se interpreta la balanza comercial con datos de exportaciones e importaciones del INDEC y se distinguen el superávit y el déficit.", "En grupos analizan efectos de la globalización: compras en plataformas extranjeras, cierre de fábricas locales, nuevos mercados para los productores del NOA y trabajo remoto para empresas de otros países.", "Debate: ¿conviene poner aranceles a las importaciones para proteger la industria nacional? Cada grupo argumenta a favor o en contra con un ejemplo."],
   ci:["Cada estudiante revisa la etiqueta de un objeto que tenga a mano y escribe dónde se hizo y por qué pudo haberse hecho ahí."],
   cr:"Explica el comercio internacional con las ventajas comparativas y la balanza comercial.",
   fig:["eco153-comercio"], rec:["Datos de exportaciones e importaciones del INDEC", "Etiquetas de ropa y objetos de uso diario"]},
  {a:["12"], k:/^economia regional/, v:"Se presenta este caso",
   f:"Dos egresadas de una escuela de Monteros arman un emprendimiento: venden dulces regionales por Instagram. En tres meses tienen muchos pedidos, pero no saben cuánto cobrar ni si les conviene inscribirse en el monotributo.",
   fu:"caso de un emprendimiento de egresadas", q:"¿Qué necesita un emprendimiento para funcionar? ¿Qué produce nuestra región?",
   og:"Que los estudiantes analicen la economía regional del NOA y diseñen un emprendimiento sencillo con costos, precio y formalización.",
   ob:["Identificar las principales producciones del NOA y sus cadenas de valor.", "Calcular costos fijos, costos variables y el precio de venta de un producto.", "Analizar las ventajas de formalizar un emprendimiento con el monotributo.", "Diseñar un emprendimiento con un modelo de negocio sencillo."],
   de:["Se identifican las principales producciones del NOA (caña de azúcar, limón, tabaco, porotos, arándanos, minería y turismo) y se reconoce qué parte de la cadena de valor queda en la región.", "Con el caso de los dulces regionales y la figura del emprendimiento, se distinguen los costos fijos (alquiler, gas) de los costos variables (azúcar, frascos) y se calcula un precio de venta que cubra los costos y deje ganancia.", "Se analizan las ventajas y las obligaciones del monotributo: poder facturar, tener obra social y hacer aportes jubilatorios.", "En grupos diseñan un emprendimiento con un modelo de negocio sencillo: qué venden, a quién, cómo llega el producto, cuánto cuesta hacerlo y a cuánto lo venden.", "Cada grupo presenta su emprendimiento y el curso compara cuál aprovecha mejor la producción regional. Justifican su elección."],
   ci:["Cada grupo anota el próximo paso que daría para poner en marcha su emprendimiento."],
   cr:"Fija un precio de venta que cubra los costos de un emprendimiento.",
   fig:["eco153-emprendimiento"], rec:["Planilla de costos y precio de venta", "Calculadora"]}
];

const FIL153 = [
  {a:["10"], k:/que es la filosofia/, v:"Se presenta esta situación",
   f:"Un estudiante le pregunta a una inteligencia artificial «¿cuál es el sentido de la vida?» y recibe tres párrafos ordenados. Los lee y dice: «Igual no me convenció».",
   fu:"situación de un estudiante de cuarto año", q:"¿Hay preguntas que no se responden buscando en internet? ¿Para qué sirve hacerse esas preguntas?",
   og:"Que los estudiantes reconozcan la actitud filosófica como asombro, pregunta y diálogo, y formulen preguntas filosóficas propias.",
   ob:["Distinguir las preguntas filosóficas de las preguntas científicas o de información.", "Explicar el asombro y la duda como origen de la filosofía.", "Participar en un diálogo filosófico respetando turnos y dando razones.", "Formular una pregunta filosófica a partir de una experiencia propia."],
   de:["Se clasifican preguntas en tres columnas: de información («¿A qué hora sale el colectivo?»), científicas («¿Por qué llueve?») y filosóficas («¿Qué es ser libre?»). Se discute qué tienen en común las preguntas filosóficas.", "Con la figura de la actitud filosófica, se presentan el asombro según Platón y Aristóteles y la duda de Sócrates («solo sé que no sé nada»).", "Se lee un fragmento breve de la «Apología de Sócrates» y se pregunta por qué alguien prefirió morir antes que dejar de hacer preguntas.", "Comunidad de indagación: el curso elige una pregunta filosófica y la conversa en ronda, respetando turnos y dando razones («pienso que… porque…»). Se anotan los argumentos que aparecieron en el diálogo.", "Cada estudiante formula una pregunta filosófica a partir de algo que le pasó y justifica por qué no se responde buscando en internet."],
   ci:["Se arma el árbol de preguntas del curso con las preguntas de todos, para retomarlas durante el año."],
   cr:"Formula preguntas filosóficas y las distingue de otros tipos de preguntas.",
   fig:["fil153-pregunta"], rec:["Fragmento breve de la «Apología de Sócrates», de Platón", "Tarjetas para escribir las preguntas del árbol"]},
  {a:["10"], k:/^problemas del conocimiento/, v:"Se presenta esta situación",
   f:"En un grupo de WhatsApp circula una filmación de un político diciendo algo que nunca dijo: fue fabricada con inteligencia artificial. Mucha gente la cree porque «se ve real».",
   fu:"situación que se repite en las redes", q:"¿Cómo sabemos que algo es verdad? ¿Alcanza con verlo?",
   og:"Que los estudiantes analicen la diferencia entre creencia y conocimiento, y evalúen criterios de verdad y de justificación.",
   ob:["Distinguir creencia, opinión y conocimiento.", "Explicar la definición clásica de conocimiento como creencia verdadera y justificada.", "Comparar la postura racionalista y la empirista sobre el origen del conocimiento.", "Evaluar la justificación de una afirmación que circula en redes."],
   de:["Se analiza la filmación falsa: por qué la creyeron y qué hubiera hecho falta para saber si era verdad.", "Con la figura del conocimiento, se distinguen opinión, creencia y conocimiento, y se presenta la definición clásica de Platón: el conocimiento es una creencia verdadera y justificada.", "Se comparan dos respuestas sobre el origen del conocimiento: la de los racionalistas (Descartes: la razón y la duda metódica) y la de los empiristas (Hume: la experiencia de los sentidos).", "Se plantea el genio maligno de Descartes y se discute cómo cambia esa duda hoy, con imágenes y filmaciones hechas con inteligencia artificial.", "En grupos evalúan tres afirmaciones que circulan en redes: qué justificación tiene cada una, de dónde viene y si alcanza para considerarla conocimiento. Justifican su evaluación."],
   ci:["Cada estudiante completa: «Antes pensaba que saber algo era…; ahora pienso que…»."],
   cr:"Distingue creencia, opinión y conocimiento con ejemplos.",
   fig:["fil153-conocimiento"], rec:["Tres afirmaciones de redes impresas para evaluar", "Fragmento breve de las «Meditaciones metafísicas», de Descartes"]},
  {a:["10"], k:/^logica informal/, v:"Se presenta esta discusión",
   f:"En una discusión en redes sobre prohibir los celulares en las escuelas, alguien responde: «Vos qué vas a opinar, si tenés 15 años». Otro escribe: «Si hoy nos dejan el celular, mañana van a pedir no venir más a clase».",
   fu:"discusión en los comentarios de una red social", q:"¿Esas respuestas son buenos argumentos? ¿Qué tienen de tramposo?",
   og:"Que los estudiantes reconozcan la estructura de los argumentos, evalúen su validez y detecten las falacias más frecuentes.",
   ob:["Identificar premisas y conclusión en un argumento.", "Distinguir argumentos deductivos de argumentos inductivos.", "Reconocer falacias frecuentes: ad hominem, pendiente resbaladiza, falso dilema y generalización apresurada.", "Construir un argumento propio sin falacias."],
   de:["Se analizan las dos respuestas del inicio: qué dicen y por qué no responden al tema de la discusión.", "Con la figura del argumento, se presenta la lógica informal y se identifican premisas y conclusión en ejemplos cotidianos, y se marcan los conectores que las anuncian: «porque», «por lo tanto», «entonces».", "Se distinguen los argumentos deductivos (si las premisas son verdaderas, la conclusión también lo es) de los inductivos (la conclusión es probable).", "Se presentan falacias frecuentes: ad hominem, pendiente resbaladiza, falso dilema, generalización apresurada y apelación a la mayoría. En grupos buscan ejemplos en comentarios de redes, publicidades o discusiones del aula.", "Cada grupo construye un argumento sobre el celular en la escuela, sin falacias, y otro grupo lo evalúa y justifica si es un buen argumento."],
   ci:["Cada estudiante escribe una falacia que escuchó esta semana y cómo le respondería."],
   cr:"Identifica premisas, conclusión y falacias en argumentos cotidianos.",
   fig:["fil153-argumento"], rec:["Comentarios de redes impresos para buscar falacias", "Tarjetas con las falacias más frecuentes"]},
  {a:["11"], k:/^etica/, v:"Se presenta esta situación",
   f:"En la fiesta de fin de curso, un grupo filma a una compañera en un mal momento y sube la filmación a un grupo de WhatsApp. «Es una joda, cada uno es libre de subir lo que quiere», dicen.",
   fu:"situación posible en cualquier curso", q:"¿Ser libre es hacer lo que uno quiere? ¿Quién es responsable de lo que pasó después?",
   og:"Que los estudiantes analicen la relación entre libertad, responsabilidad y bien común, aplicando teorías éticas a dilemas cotidianos.",
   ob:["Distinguir la libertad responsable de hacer lo que uno quiere.", "Explicar la ética del deber de Kant y el utilitarismo de Mill.", "Aplicar las dos teorías éticas a un dilema cotidiano.", "Argumentar una decisión que tenga en cuenta el bien común."],
   de:["Se analiza la situación de la filmación: quiénes participaron, quiénes miraron, quiénes compartieron y qué responsabilidad tiene cada uno.", "Se distinguen la libertad entendida como hacer lo que uno quiere y la libertad responsable, que tiene en cuenta a los otros. Se presenta la idea de Sartre: estamos condenados a ser libres y respondemos por lo que elegimos.", "Con la figura de las teorías éticas y fragmentos breves de cada autor, se explican la ética del deber de Kant (tratar a las personas siempre como un fin y nunca solo como un medio) y el utilitarismo de Mill (buscar la mayor felicidad para el mayor número).", "En grupos, con una tarjeta con el dilema, aplican las dos teorías: ¿decirle o no a un docente quién subió la filmación? Anotan qué respondería cada teoría.", "Cada grupo argumenta su decisión teniendo en cuenta el bien común del curso."],
   ci:["Se vuelve a la pregunta del inicio y cada estudiante escribe qué haría si le llegara esa filmación."],
   cr:"Aplica teorías éticas para fundamentar una decisión ante un dilema.",
   fig:["fil153-etica"], rec:["Tarjetas con el dilema para cada grupo", "Fragmentos breves de Kant y de Mill"]},
  {a:["11"], k:/^filosofia politica/, v:"Se presenta esta discusión",
   f:"En el curso se discute si el voto a los 16 años debería ser obligatorio, como el de los adultos. Algunos dicen que la política no les interesa; otros responden que la política decide hasta el precio del boleto estudiantil.",
   fu:"discusión de un curso de quinto año", q:"¿Por qué hay que obedecer a un gobierno? ¿Qué hace que un gobierno sea justo?",
   og:"Que los estudiantes analicen distintas respuestas filosóficas sobre el poder, la justicia y la democracia, y las relacionen con la vida política actual.",
   ob:["Explicar qué es el poder y en qué se diferencia de la autoridad legítima.", "Comparar las respuestas de Hobbes, Locke y Rousseau sobre el origen del Estado.", "Analizar la idea de justicia de Rawls con el experimento del velo de ignorancia.", "Argumentar una posición sobre la participación democrática de los jóvenes."],
   de:["Se recupera la discusión del inicio sobre el voto a los 16 años y se anotan las razones a favor y en contra.", "Se explica qué es el poder y se distingue la fuerza de la autoridad legítima: ¿por qué obedecemos a un semáforo, a un docente o a un gobierno?", "Con la figura del contrato social, se comparan las respuestas de Hobbes (el Estado existe para salir de la guerra de todos contra todos), Locke (para proteger derechos) y Rousseau (para que gobierne la voluntad general).", "Se hace el experimento del velo de ignorancia de Rawls: en grupos reparten los recursos de una ciudad imaginaria sin saber qué lugar van a ocupar en ella, y comparan los resultados para pensar qué es la justicia.", "Cada estudiante argumenta una posición sobre el voto a los 16 años usando al menos un autor trabajado en la clase."],
   ci:["Se vuelve a la pregunta del inicio: cada estudiante elige la teoría que mejor la responde y da una razón."],
   cr:"Explica la legitimidad del poder con las teorías del contrato social.",
   fig:["fil153-contrato"], rec:["Tarjetas con los recursos de la ciudad imaginaria", "Fragmentos breves de Hobbes, Locke y Rousseau"]},
  {a:["11"], k:/^problemas de la ciencia/, v:"Se presenta esta situación",
   f:"Una empresa promociona una aplicación que, con una foto de la cara, promete predecir si una persona va a ser buena empleada. En algunos países, las escuelas usan cámaras con reconocimiento facial para tomar asistencia.",
   fu:"tecnologías que ya se usan en el mundo", q:"¿Todo lo que la tecnología puede hacer se debe hacer? ¿Quién lo decide?",
   og:"Que los estudiantes analicen qué caracteriza al conocimiento científico y debatan los problemas éticos y sociales de la ciencia y la tecnología.",
   ob:["Explicar qué caracteriza al conocimiento científico.", "Comparar el verificacionismo, el falsacionismo de Popper y la idea de paradigma de Kuhn.", "Analizar un problema ético de una tecnología actual.", "Argumentar si la ciencia y la tecnología son neutrales."],
   de:["Se discute la aplicación del inicio: qué promete, en qué datos se basa y qué podría salir mal.", "Se explica qué caracteriza al conocimiento científico: un método, la contrastación con la experiencia, la revisión permanente y una comunidad de científicos que discute los resultados.", "Con la figura de la filosofía de la ciencia, se comparan el verificacionismo, el falsacionismo de Popper (una teoría es científica si puede ser refutada) y la idea de paradigma y de revolución científica de Kuhn.", "En grupos analizan un problema ético de una tecnología actual: inteligencia artificial que decide préstamos, reconocimiento facial, edición genética o agroquímicos. Para cada caso anotan quién gana, quién corre riesgos y quién decide.", "Debate: ¿la ciencia y la tecnología son neutrales? Cada grupo argumenta con uno de los casos analizados."],
   ci:["Cada estudiante escribe una regla que le pondría a la tecnología analizada y justifica por qué."],
   cr:"Argumenta sobre la neutralidad de la ciencia y la tecnología con un caso concreto.",
   fig:["fil153-ciencia"], rec:["Fichas con los casos de tecnologías actuales", "Fragmento breve de Popper sobre la refutación"]},
  {a:["12"], k:/^antropologia filosofica/, v:"Se presenta esta situación",
   f:"Un asistente de inteligencia artificial escribe poemas, responde con humor y, cuando le preguntan, dice que «se pone triste» si lo apagan.",
   fu:"situación con un asistente de inteligencia artificial", q:"¿Qué nos hace humanos? ¿Una máquina podría llegar a serlo?",
   og:"Que los estudiantes analicen distintas respuestas filosóficas sobre qué es el ser humano y las pongan en diálogo con problemas actuales.",
   ob:["Comparar concepciones del ser humano: racional, social, histórico y corporal.", "Explicar el problema de la relación entre mente y cuerpo en Descartes.", "Analizar qué diferencia a un ser humano de una inteligencia artificial.", "Argumentar una definición propia de ser humano."],
   de:["Se discute el caso del asistente: qué hace, qué no hace y si realmente se pone triste.", "Con la figura de las concepciones del ser humano, se presenta la antropología filosófica y se comparan respuestas clásicas: el animal racional de Aristóteles, el ser social y político, el ser histórico que se hace a sí mismo (Sartre: «la existencia precede a la esencia») y el ser corporal.", "Se explica el problema de la relación entre mente y cuerpo en Descartes (la cosa que piensa y la cosa extensa) y se pregunta dónde quedan las emociones.", "En grupos analizan qué diferencia a un ser humano de una inteligencia artificial, con el test de Turing y el argumento de la habitación china de Searle.", "Cada estudiante argumenta una definición propia de ser humano y la compara con la de un compañero."],
   ci:["Se vuelve a la pregunta del inicio: cada estudiante responde si el asistente podría ser humano y por qué."],
   cr:"Relaciona las concepciones filosóficas del ser humano con el debate sobre la inteligencia artificial.",
   fig:["fil153-humano"], rec:["Respuestas de un asistente de inteligencia artificial, impresas", "Descripción breve del argumento de la habitación china"]},
  {a:["12"], k:/^pensamiento latinoamericano/, v:"Se presenta esta afirmación",
   f:"En una publicación que se hizo viral, alguien afirma: «En Latinoamérica no hubo filosofía; la filosofía es griega y europea».",
   fu:"afirmación que circula en redes", q:"¿Hubo filosofía en nuestra América? ¿Desde dónde pensamos?",
   og:"Que los estudiantes reconozcan los problemas y los autores del pensamiento latinoamericano y argentino, y los vinculen con su identidad y su contexto.",
   ob:["Identificar problemas propios del pensamiento latinoamericano: identidad, colonialidad y liberación.", "Analizar fragmentos de autores latinoamericanos y argentinos.", "Comparar la mirada europea y la latinoamericana sobre la conquista de América.", "Argumentar sobre la existencia de una filosofía latinoamericana."],
   de:["Se discute la afirmación de la publicación y se anotan los primeros argumentos del curso.", "Con la figura del pensamiento latinoamericano, se presentan sus problemas (la identidad, la colonialidad y la liberación) y algunos autores: Juan Bautista Alberdi, nacido en Tucumán, José Martí, Rodolfo Kusch, Arturo Roig y Enrique Dussel.", "Se lee un fragmento breve de Kusch sobre el «estar» y se relaciona con la vida de los pueblos andinos y de los Valles Calchaquíes.", "En grupos comparan la mirada europea y la latinoamericana sobre la conquista de América: ¿descubrimiento o encuentro?", "Cada grupo argumenta si existe una filosofía latinoamericana, con al menos un autor trabajado."],
   ci:["Se vuelve a la publicación del inicio y cada estudiante escribe una respuesta de tres renglones."],
   cr:"Analiza problemas del pensamiento latinoamericano a partir de sus autores.",
   fig:["fil153-latam"], rec:["Fragmento breve de «América profunda», de Rodolfo Kusch", "Fragmento de «Nuestra América», de José Martí"]},
  {a:["12"], k:/^estetica/, v:"Se presenta este hecho",
   f:"En 2024, una banana pegada con cinta a una pared, obra del artista Maurizio Cattelan, se vendió en una subasta por más de seis millones de dólares. Días después, el comprador se la comió.",
   fu:"hecho que dio la vuelta al mundo", q:"¿Eso es arte? ¿Quién decide qué es arte y qué es bello?",
   og:"Que los estudiantes analicen distintas respuestas sobre qué es el arte y la belleza, y elaboren juicios estéticos fundamentados.",
   ob:["Distinguir lo agradable, lo bello y lo artístico.", "Comparar teorías del arte: imitación, expresión y teoría institucional.", "Analizar una obra de arte contemporáneo con criterios estéticos.", "Fundamentar un juicio estético propio."],
   de:["Se discute la banana del inicio: argumentos para decir que es arte y argumentos para decir que no.", "Se distingue lo agradable (lo que me gusta a mí), lo bello (para Kant, lo que gusta sin interés y pretende valer para todos) y lo artístico.", "Con la figura de las teorías del arte, se comparan el arte como imitación (Platón y Aristóteles), el arte como expresión de emociones y la teoría institucional (es arte lo que el mundo del arte acepta como tal).", "En grupos analizan, con imágenes proyectadas o impresas, una obra contemporánea (un mural de la ciudad, la «Fuente» de Duchamp, un tema musical o un videojuego) con las tres teorías.", "Cada estudiante fundamenta un juicio estético propio sobre una obra que elija: qué es, qué le produce y por qué considera que es arte o que no lo es."],
   ci:["Se vuelve a la banana: cada estudiante responde la pregunta del inicio con una de las teorías trabajadas."],
   cr:"Fundamenta un juicio estético usando teorías del arte.",
   fig:["fil153-estetica"], rec:["Imágenes de obras contemporáneas para proyectar o imprimir", "Imágenes de murales de la ciudad"]}
];

/* Sugerencias: en Sociología, Economía y Filosofía, la situación del tema, objetivos, actividades, cierre y criterios */
function sugerenciasV112(ctx){
  const o = sugerenciasV112V153(ctx);
  try {
    if (!o || state.modo !== "clase" || !mat153()) return o;
    const T = tema153(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`${T.v || "Se presenta este caso"}: «${T.f.replace(/«/g, "“").replace(/»/g, "”")}» (${T.fu}). Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón, para retomarlas al final de la clase."]);
    o.desarrollo = toList(T.de);
    if (T.rec) o.recursos = toList(T.rec);
    o.cierre = toList(["Se retoman las respuestas anotadas al inicio y se revisan con lo que se trabajó en la clase.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${o.pregunta_g}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Volvé a la situación del inicio y respondé: ${T.q}` : l).join("\n");
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => DEPLANTILLA153.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const parecido = (x, y) => { const rx = raicesCoh(x), ry = raicesCoh(y); return rx.length && rx.filter(k => ry.includes(k)).length >= Math.ceil(rx.length * 0.6); };
    const deObj = T.ob.map(criterioDeObjetivo).filter(Boolean).map(sinPunto).filter(c => !parecido(c, T.cr));
    const todos = [cr[0], ...deObj, ...cr.slice(1)].filter((c, i, A) => A.findIndex(k => norm(k) === norm(c)) === i);
    o.criterios = toList(todos.slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) || dePlantilla(l.split("|")[0]) ? (rub ? fila : sinPunto(T.cr)) : l).filter((l, i, A) => A.indexOf(l) === i).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugSocEcoFil153", e, "aviso"); }
  return o;
}
/* criterios de la plantilla general que en estas materias quedan reemplazados por los del tema */
const DEPLANTILLA153 = /^(usa conceptos sociologicos para analizar|interpreta datos economicos y fundamenta|propone alternativas ante problemas economicos|reconstruye argumentos con precision|disena y aplica|analiza situaciones sociales de tucuman vinculadas|formula preguntas filosoficas sobre|comunica los resultados de una indagacion)/;

/* Figuras de Sociología, Economía y Filosofía */
const C153 = [[HIS_CLARO.azul, FT_AZUL], [HIS_CLARO.verde, FT_VERDE], [HIS_CLARO.naranja, FT_NARANJA], [HIS_CLARO.violeta, FT_VIOLETA], [HIS_CLARO.rojo, FT_ROJO], [HIS_CLARO.gris, FT_GRIS]];
const k153 = i => C153[i % C153.length];
const f153 = (L, i) => [L, ...k153(i)];
const FIG153 = [
  {id:"soc153-mirada", mat:"sociologia", t:"La mirada sociológica: lo personal también es social", svg:() => {
    let o = c148(290, 150, 220, 80, HIS_CLARO.naranja, FT_NARANJA, ["Una decisión", "«personal»"], {fs:17, b1:1});
    [["Familia", "lo que se hace en casa", 30, 66], ["Amigos", "lo que hace el grupo", 550, 66], ["Moda y redes", "lo que se ve en todos lados", 30, 236], ["Clase social y lugar", "lo que se puede elegir", 550, 236]].forEach(([a, b, x, y], i) => { const [f, k] = k153(i); o += c148(x, y, 220, 70, f, k, [a, b], {fs:14, b1:1}); });
    o += ftFlecha(252, 110, 288, 158, FT_TINTA, 2.5) + ftFlecha(548, 110, 512, 158, FT_TINTA, 2.5) + ftFlecha(252, 262, 288, 222, FT_TINTA, 2.5) + ftFlecha(548, 262, 512, 222, FT_TINTA, 2.5);
    o += fila148([[["Durkheim", "¿qué mantiene unida", "a una sociedad?"], HIS_CLARO.gris, FT_GRIS], [["Weber", "¿por qué actuamos", "como actuamos?"], HIS_CLARO.gris, FT_GRIS], [["Marx", "¿cómo influye el trabajo", "en la vida social?"], HIS_CLARO.gris, FT_GRIS]], 326, 94, false);
    return pie148(t148(o, "Lo personal también es social"), "Imaginación sociológica: unir la propia vida con la historia y la sociedad (Wright Mills)."); }},
  {id:"soc153-socializacion", mat:"sociologia", t:"Socialización primaria y secundaria; cultura, normas y valores", svg:() => {
    let o = c148(30, 66, 350, 130, HIS_CLARO.azul, FT_AZUL, ["Socialización primaria", "familia · primeros años", "lengua, afecto, hábitos"]);
    o += c148(420, 66, 350, 130, HIS_CLARO.verde, FT_VERDE, ["Socialización secundaria", "escuela · amigos · club", "trabajo · redes sociales"]) + ftFlecha(382, 131, 418, 131, FT_TINTA, 2.5);
    o += fila148([[["Cultura", "modos de vida", "compartidos"], HIS_CLARO.naranja, FT_NARANJA], [["Normas", "lo que se espera", "que hagamos"], HIS_CLARO.violeta, FT_VIOLETA], [["Valores", "lo que se considera", "bueno o importante"], HIS_CLARO.gris, FT_GRIS]], 216, 100, false);
    o += c148(60, 340, 680, 76, "#ffffff", FT_SUAVE, ["Etnocentrismo: juzgar otra cultura desde la propia.", "Relativismo cultural: entenderla en su contexto."], {fs:15});
    return pie148(t148(o, "Aprendemos a vivir con otros"), "Toda institución enseña algo, aunque no lo diga."); }},
  {id:"soc153-estructura", mat:"sociologia", t:"Diferencia y desigualdad: dimensiones de la desigualdad social", svg:() => {
    let o = c148(30, 66, 360, 110, HIS_CLARO.verde, FT_VERDE, ["Diferencia", "gustos, religión, música", "no implica menos derechos"]);
    o += c148(410, 66, 360, 110, HIS_CLARO.rojo, FT_ROJO, ["Desigualdad", "acceso distinto a recursos", "y oportunidades"]);
    o += fila148([[["Ingresos", "¿cuánto gana", "cada hogar?"], HIS_CLARO.azul, FT_AZUL], [["Educación", "¿hasta dónde", "se estudia?"], HIS_CLARO.azul, FT_AZUL], [["Salud", "¿qué atención", "se recibe?"], HIS_CLARO.azul, FT_AZUL], [["Vivienda", "agua, cloacas", "y espacio"], HIS_CLARO.azul, FT_AZUL], [["Género", "tareas", "y salarios"], HIS_CLARO.azul, FT_AZUL]], 200, 100, false);
    o += c148(110, 326, 580, 90, "#ffffff", FT_SUAVE, ["Estructura social: grupos con distinto acceso", "a los recursos, que tiende a repetirse", "de una generación a otra."], {fs:15});
    return pie148(t148(o, "No es lo mismo diferente que desigual"), "Los datos de ingresos y pobreza salen de la Encuesta Permanente de Hogares (INDEC)."); }},
  {id:"soc153-juventudes", mat:"sociologia", t:"Juventudes: una construcción social", svg:() => {
    const P = [["Época", "1980 no es 2026"], ["Lugar", "ciudad o campo"], ["Clase social", "estudiar o trabajar"], ["Género", "qué se espera"]];
    let o = fila148(P.map((L, i) => f153(L, i)), 66, 80, false);
    const w = (760 - 66) / 4; P.forEach((_, i) => { const cx = 20 + i * (w + 22) + w / 2; o += ftFlecha(cx, 148, 310 + i * 60, 184, FT_TINTA, 2); });
    o += c148(250, 186, 300, 60, HIS_CLARO.naranja, FT_NARANJA, ["Juventudes, en plural"], {fs:17, b:true});
    o += c148(30, 270, 360, 146, HIS_CLARO.verde, FT_VERDE, ["Culturas juveniles", "música · estética · lenguaje", "espacios de encuentro · valores"]);
    o += c148(410, 270, 360, 146, HIS_CLARO.rojo, FT_ROJO, ["Estereotipos", "«vagos», «peligrosos»,", "«nativos digitales»", "¿quién los dice?"]);
    return pie148(t148(o, "La juventud no es una sola"), "La juventud es una construcción social, no solo una edad."); }},
  {id:"soc153-trabajo", mat:"sociologia", t:"Trabajo formal, informal y de plataformas", svg:() => {
    const H = ["", "Formal", "Informal", "Plataformas"], X = [30, 290, 450, 610], W = [260, 160, 160, 160];
    let o = ""; H.forEach((h, i) => { o += `<rect x="${X[i]}" y="66" width="${W[i]}" height="36" fill="${i ? C153[i - 1][0] : HIS_CLARO.gris}" stroke="${FT_GRIS}"/>` + ftT(X[i] + W[i] / 2, 90, h, {a:"middle", fs:15, b:true}); });
    [["Recibo de sueldo", "Sí", "No", "No"], ["Aportes jubilatorios", "Sí", "No", "A veces"], ["Obra social", "Sí", "No", "A veces"], ["Vacaciones pagas", "Sí", "No", "No"], ["Horario acordado", "Sí", "No", "No"]].forEach((r, j) => r.forEach((c, i) => { const y = 102 + j * 40; o += `<rect x="${X[i]}" y="${y}" width="${W[i]}" height="40" fill="#ffffff" stroke="${FT_GRIS}"/>` + ftT(i ? X[i] + W[i] / 2 : X[i] + 12, y + 26, c, {a:i ? "middle" : "start", fs:14, b:!i, c:i ? (c === "Sí" ? FT_VERDE : c === "No" ? FT_ROJO : FT_NARANJA) : FT_TINTA}); }));
    o += c148(30, 320, 740, 96, HIS_CLARO.violeta, FT_VIOLETA, ["Consumo y estilos de vida", "lo que compramos también dice quiénes somos o queremos ser", "¿lo elegimos o nos lo propone la publicidad?"], {fs:14, b1:1});
    return pie148(t148(o, "¿Qué derechos tiene cada trabajo?"), "Trabajar registrado es tener derechos."); }},
  {id:"soc153-movimientos", mat:"sociologia", t:"Movimientos sociales: características y ejemplos argentinos", svg:() => {
    let o = fila148([[["Demanda", "lo que", "se reclama"], ...k153(0)], [["Identidad", "un", "«nosotros»"], ...k153(1)], [["Destinatario", "a quién", "se dirige"], ...k153(2)], [["Acción colectiva", "sostenida", "en el tiempo"], ...k153(3)]], 66, 100, false);
    o += c148(30, 190, 360, 100, HIS_CLARO.gris, FT_GRIS, ["Madres y Abuelas de Plaza de Mayo", "desde 1977: memoria, verdad", "y justicia"], {fs:14, b1:1});
    o += c148(410, 190, 360, 100, HIS_CLARO.gris, FT_GRIS, ["Ni Una Menos", "desde 2015: contra la violencia", "de género"], {fs:14, b1:1});
    o += c148(30, 310, 360, 100, HIS_CLARO.gris, FT_GRIS, ["Movimientos ambientalistas", "agua, bosques nativos,", "glaciares"], {fs:14, b1:1});
    o += c148(410, 310, 360, 100, HIS_CLARO.gris, FT_GRIS, ["Centros de estudiantes", "la voz de los estudiantes", "en la escuela"], {fs:14, b1:1});
    return pie148(t148(o, "Cuando muchos reclaman juntos"), "Participar: votar, firmar, marchar, organizarse en el barrio."); }},
  {id:"soc153-realidad", mat:"sociologia", t:"La construcción social de la realidad, la agenda y las burbujas", svg:() => {
    let o = c148(40, 66, 370, 80, HIS_CLARO.azul, FT_AZUL, ["Las personas actúan y nombran", "«esto es normal», «esto es raro»"], {fs:14, b1:1});
    o += ftFlecha(225, 148, 225, 172, FT_TINTA, 2.5) + c148(40, 176, 370, 80, HIS_CLARO.naranja, FT_NARANJA, ["Se repite y se vuelve costumbre", "o regla"], {fs:14, b1:1});
    o += ftFlecha(225, 258, 225, 282, FT_TINTA, 2.5) + c148(40, 286, 370, 80, HIS_CLARO.verde, FT_VERDE, ["Parece natural", "«siempre fue así»"], {fs:14, b1:1});
    o += `<path d="M38 326 H22 V106 H24" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/>` + ftFlecha(22, 106, 38, 106, FT_TINTA, 2.5);
    o += c148(440, 66, 330, 140, HIS_CLARO.violeta, FT_VIOLETA, ["Agenda de los medios", "no dicen qué pensar,", "pero sí sobre qué pensar"]);
    o += c148(440, 226, 330, 140, HIS_CLARO.rojo, FT_ROJO, ["Burbuja de filtro", "el algoritmo muestra", "más de lo que ya miramos"]);
    o += ftT(400, 404, "Cada medio y cada red recorta la realidad de una manera.", {a:"middle", fs:15, c:FT_TINTA, it:true});
    return pie148(t148(o, "La realidad también se construye"), "Berger y Luckmann, «La construcción social de la realidad» (1966)."); }},
  {id:"soc153-arbol", mat:"sociologia", t:"Árbol de problemas: causas, problema y consecuencias", svg:() => {
    const M = "#8a5a2b"; let o = "";
    [150, 400, 650].forEach(x => { o += `<line x1="400" y1="196" x2="${x}" y2="140" stroke="${M}" stroke-width="5" stroke-linecap="round"/><line x1="400" y1="262" x2="${x}" y2="316" stroke="${M}" stroke-width="5" stroke-linecap="round"/>`; });
    [["Personas internadas"], ["Chicos que faltan", "a la escuela"], ["Más gasto", "en salud"]].forEach((L, i) => { o += c148(40 + i * 250, 66, 220, 74, HIS_CLARO.rojo, FT_ROJO, L, {fs:14}); });
    o += c148(270, 192, 260, 74, HIS_CLARO.naranja, FT_NARANJA, ["Brote de dengue", "en el barrio"], {fs:16, b1:1});
    [["Agua estancada", "en cubiertas y baldes"], ["Basura", "sin recoger"], ["Poca información", "y prevención"]].forEach((L, i) => { o += c148(40 + i * 250, 316, 220, 74, HIS_CLARO.azul, FT_AZUL, L, {fs:14}); });
    o += ftT(40, 172, "Consecuencias (ramas)", {fs:13, it:true, c:FT_ROJO}) + ftT(40, 296, "Causas (raíces)", {fs:13, it:true, c:FT_AZUL});
    o += ftT(400, 420, "Actores: Estado · vecinos · escuela · organizaciones", {a:"middle", fs:14, b:true});
    return pie148(t148(o, "Árbol de problemas"), "Una buena acción ataca una causa, no solo una consecuencia."); }},
  {id:"soc153-investigacion", mat:"sociologia", t:"Etapas de la investigación social: encuestas y entrevistas", svg:() => {
    const P = [["Problema", "qué queremos saber"], ["Pregunta", "clara y precisa"], ["Método", "encuesta, entrevista"], ["Datos", "recolectarlos"], ["Análisis", "ordenar y comparar"], ["Comunicación", "contar resultados"]];
    let o = ""; P.forEach(([a, b], i) => { const x = 30 + (i % 3) * 255, y = 66 + Math.floor(i / 3) * 100; o += c148(x, y, 230, 70, i < 3 ? HIS_CLARO.azul : HIS_CLARO.verde, i < 3 ? FT_AZUL : FT_VERDE, [`${i + 1}. ${a}`, b], {fs:14, b1:1}); if (i % 3 < 2) o += ftFlecha(x + 232, y + 35, x + 253, y + 35, FT_TINTA, 2.5); });
    o += `<path d="M720 138 V151 H145 V156" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/>` + ftFlecha(145, 150, 145, 165, FT_TINTA, 2.5);
    o += c148(30, 260, 360, 90, HIS_CLARO.naranja, FT_NARANJA, ["Cuantitativo", "encuestas · números", "¿cuántos?"], {fs:14, b1:1});
    o += c148(410, 260, 360, 90, HIS_CLARO.violeta, FT_VIOLETA, ["Cualitativo", "entrevistas · relatos", "¿por qué? ¿cómo?"], {fs:14, b1:1});
    o += c148(110, 366, 580, 50, "#ffffff", FT_SUAVE, ["Ética: consentimiento · anonimato · cuidado de los datos"], {fs:14});
    return pie148(t148(o, "Investigar lo social, paso a paso"), "Una pregunta mal hecha da datos que no sirven."); }},
  {id:"eco153-escasez", mat:"economia", t:"El problema económico: escasez y costo de oportunidad", svg:() => {
    let o = c148(30, 66, 220, 100, HIS_CLARO.azul, FT_AZUL, ["Necesidades", "ilimitadas"], {fs:16, b1:1}) + ftT(270, 124, "+", {a:"middle", fs:28, b:true});
    o += c148(290, 66, 220, 100, HIS_CLARO.naranja, FT_NARANJA, ["Recursos", "escasos"], {fs:16, b1:1}) + ftFlecha(512, 116, 548, 116, FT_TINTA, 2.5);
    o += c148(550, 66, 220, 100, HIS_CLARO.violeta, FT_VIOLETA, ["Hay que elegir", "y toda elección", "tiene un costo"], {fs:15, b1:1});
    o += c148(110, 186, 580, 60, "#ffffff", FT_ROJO, ["Costo de oportunidad: lo mejor que dejo de hacer al elegir."], {fs:15});
    o += c148(30, 266, 360, 150, HIS_CLARO.verde, FT_VERDE, ["Necesidades", "primarias · secundarias", "individuales · colectivas"]);
    o += c148(410, 266, 360, 150, HIS_CLARO.gris, FT_GRIS, ["Bienes", "libres · económicos", "de consumo · de capital", "públicos · privados"]);
    return pie148(t148(o, "El problema económico"), "Elegir una cosa es resignar otra."); }},
  {id:"eco153-circuito", mat:"economia", t:"El circuito económico: agentes, flujo real y flujo monetario", svg:() => {
    let o = c148(30, 166, 200, 96, HIS_CLARO.azul, FT_AZUL, ["Familias", "consumen", "y trabajan"]);
    o += c148(570, 166, 200, 96, HIS_CLARO.verde, FT_VERDE, ["Empresas", "producen bienes", "y servicios"]);
    o += c148(300, 66, 200, 70, HIS_CLARO.naranja, FT_NARANJA, ["Estado", "impuestos · servicios"], {fs:14, b1:1});
    o += c148(300, 340, 200, 70, HIS_CLARO.violeta, FT_VIOLETA, ["Sector externo", "exporta · importa"], {fs:14, b1:1});
    [[184, true, "trabajo", FT_AZUL], [206, false, "sueldos", FT_VERDE], [228, false, "bienes y servicios", FT_AZUL], [250, true, "pagos por las compras", FT_VERDE]].forEach(([y, ida, t, c]) => { o += ida ? ftFlecha(234, y, 566, y, c, 2.5) : ftFlecha(566, y, 234, y, c, 2.5); o += ftT(400, y - 5, t, {a:"middle", fs:12, c}); });
    o += ftFlecha(130, 164, 296, 104, FT_NARANJA, 2) + ftFlecha(670, 164, 504, 104, FT_NARANJA, 2) + ftFlecha(670, 264, 504, 372, FT_VIOLETA, 2) + ftFlecha(130, 264, 296, 372, FT_VIOLETA, 2);
    o += `<line x1="40" y1="432" x2="80" y2="432" stroke="${FT_AZUL}" stroke-width="3"/>` + ftT(88, 437, "flujo real", {fs:13}) + `<line x1="220" y1="432" x2="260" y2="432" stroke="${FT_VERDE}" stroke-width="3"/>` + ftT(268, 437, "flujo monetario", {fs:13});
    return pie148(t148(o, "El circuito económico"), "El dinero va en un sentido; los bienes y el trabajo, en el otro."); }},
  {id:"eco153-mercado", mat:"economia", t:"Oferta, demanda y precio de equilibrio", svg:() => {
    let o = `<line x1="90" y1="400" x2="90" y2="80" stroke="${FT_TINTA}" stroke-width="2.5"/><line x1="90" y1="400" x2="470" y2="400" stroke="${FT_TINTA}" stroke-width="2.5"/>`;
    o += ftT(96, 78, "Precio", {fs:14, b:true}) + ftT(470, 424, "Cantidad", {a:"end", fs:14, b:true});
    o += `<line x1="120" y1="110" x2="450" y2="380" stroke="${FT_AZUL}" stroke-width="4"/><line x1="120" y1="380" x2="450" y2="110" stroke="${FT_VERDE}" stroke-width="4"/>`;
    o += `<line x1="90" y1="245" x2="285" y2="245" stroke="${FT_GRIS}" stroke-width="2" stroke-dasharray="6 5"/><line x1="285" y1="245" x2="285" y2="400" stroke="${FT_GRIS}" stroke-width="2" stroke-dasharray="6 5"/><circle cx="285" cy="245" r="7" fill="${FT_ROJO}"/>`;
    o += ftT(82, 250, "P*", {a:"end", fs:15, b:true, c:FT_ROJO}) + ftT(285, 420, "Q*", {a:"middle", fs:15, b:true, c:FT_ROJO});
    o += ftT(128, 100, "Demanda", {fs:14, b:true, c:FT_AZUL}) + ftT(458, 116, "Oferta", {fs:14, b:true, c:FT_VERDE}) + ftT(318, 254, "equilibrio", {fs:13, c:FT_ROJO});
    o += c148(510, 66, 260, 96, HIS_CLARO.azul, FT_AZUL, ["Ley de la demanda", "si sube el precio,", "se compra menos"], {fs:14, b1:1});
    o += c148(510, 176, 260, 96, HIS_CLARO.verde, FT_VERDE, ["Ley de la oferta", "si sube el precio,", "se quiere vender más"], {fs:14, b1:1});
    o += c148(510, 286, 260, 130, HIS_CLARO.naranja, FT_NARANJA, ["Mueven las curvas", "una helada · una moda", "un aumento de sueldos", "más competencia"], {fs:14, b1:1});
    return pie148(t148(o, "Oferta, demanda y precio"), "En el equilibrio, lo que se quiere comprar coincide con lo que se quiere vender."); }},
  {id:"eco153-inflacion", mat:"economia", t:"Dinero, inflación y sistema financiero", svg:() => {
    let o = fila148([[["Medio de cambio", "sirve para", "comprar"], ...k153(0)], [["Unidad de cuenta", "mide cuánto", "vale algo"], ...k153(1)], [["Reserva de valor", "se puede ahorrar", "(la inflación la come)"], ...k153(4)]], 66, 100, false);
    o += c148(30, 184, 740, 100, HIS_CLARO.gris, FT_GRIS, ["Variación porcentual de un precio", "(precio nuevo − precio anterior) ÷ precio anterior × 100", "Ejemplo: si el pan pasa de $2.000 a $2.200, sube un 10 %"], {fs:15, b1:1});
    o += fila148([[["Ahorristas", "depositan", "y cobran interés"], ...k153(0)], [["Bancos y", "billeteras", "virtuales"], ...k153(1)], [["Banco Central", "emite dinero", "y regula"], ...k153(2)], [["Quienes", "piden prestado", "y pagan interés"], ...k153(3)]], 302, 110, true);
    return pie148(t148(o, "Dinero, inflación y sistema financiero"), "Si la tasa de interés es menor que la inflación, el ahorro pierde valor."); }},
  {id:"eco153-macro", mat:"economia", t:"Indicadores: PBI, empleo y distribución del ingreso", svg:() => {
    let o = c148(30, 66, 360, 160, HIS_CLARO.azul, FT_AZUL, ["PBI", "valor de lo que se produce", "en un año", "No mide: trabajo doméstico,", "economía informal, ambiente"], {fs:14, b1:1});
    o += c148(410, 66, 360, 160, HIS_CLARO.verde, FT_VERDE, ["Mercado de trabajo (EPH)", "Actividad: trabaja o busca", "Empleo: trabaja", "Desocupación: busca", "y no encuentra"], {fs:14, b1:1});
    o += ftT(40, 256, "Distribución del ingreso por deciles (esquema)", {fs:14, b:true});
    const H = [14, 20, 26, 32, 40, 48, 58, 72, 92, 128];
    H.forEach((h, i) => { const x = 50 + i * 50; o += `<rect x="${x}" y="${410 - h}" width="36" height="${h}" fill="${i === 9 ? FT_ROJO : FT_AZUL}"/>` + ftT(x + 18, 428, String(i + 1), {a:"middle", fs:12}); });
    o += c148(560, 270, 210, 146, HIS_CLARO.gris, FT_GRIS, ["Coeficiente de Gini", "0: todos tienen", "lo mismo", "1: uno tiene todo"], {fs:14, b1:1});
    return pie148(t148(o, "Medir la economía"), "Crecer no es lo mismo que repartir mejor."); }},
  {id:"eco153-presupuesto", mat:"economia", t:"Presupuesto público e impuestos directos e indirectos", svg:() => {
    let o = c148(30, 66, 350, 190, HIS_CLARO.verde, FT_VERDE, ["Recursos", "impuestos", "tasas y contribuciones", "coparticipación federal", "endeudamiento"]);
    o += c148(420, 66, 350, 190, HIS_CLARO.naranja, FT_NARANJA, ["Gastos", "salud · educación", "seguridad · justicia", "obras públicas", "sueldos y jubilaciones"]) + ftFlecha(382, 161, 418, 161, FT_TINTA, 2.5);
    o += fila148([[["Impuestos directos", "según lo que tenés o ganás", "Ganancias, inmobiliario"], HIS_CLARO.azul, FT_AZUL], [["Impuestos indirectos", "según lo que consumís", "IVA (21 %), combustibles"], HIS_CLARO.rojo, FT_ROJO]], 280, 130, false);
    return pie148(t148(o, "De dónde viene y adónde va la plata del Estado"), "Progresivo: paga más quien tiene más. Regresivo: todos pagan lo mismo."); }},
  {id:"eco153-modelos", mat:"economia", t:"Modelos económicos argentinos", svg:() => {
    const P = [["Agroexportador", "1880-1930", "carnes y granos", "para Europa"], ["Industrialización", "1930-1976", "sustitución de", "importaciones"], ["Apertura", "1976-2001", "deuda, finanzas,", "convertibilidad"], ["Desde 2002", "crisis, recuperación", "y debates sobre", "el modelo"]];
    let o = ""; P.forEach((L, i) => { const [f, k] = k153(i); o += c148(30 + i * 185, 66, 175, 170, f, k, L, {fs:14, b1:1}); });
    o += eje148(272, 30, 770); ["1880", "1930", "1976", "2002"].forEach((y, i) => { const x = 30 + i * 185; o += `<line x1="${x}" y1="262" x2="${x}" y2="282" stroke="${FT_TINTA}" stroke-width="2"/>` + ftT(x + 4, 300, y, {fs:13, b:true}); });
    o += c148(30, 320, 740, 96, HIS_CLARO.naranja, FT_NARANJA, ["Tucumán", "los ingenios azucareros crecieron con el mercado interno", "1966-1968: cierran once ingenios y se pierden miles de puestos de trabajo"], {fs:14, b1:1});
    return pie148(t148(o, "Modelos económicos argentinos"), "En cada modelo, unos sectores ganan y otros pierden."); }},
  {id:"eco153-comercio", mat:"economia", t:"Comercio internacional: cadena global y balanza comercial", svg:() => {
    let o = fila148([[["Diseño", "EE. UU."], ...k153(0)], [["Caucho", "Malasia"], ...k153(1)], [["Fábrica", "Vietnam"], ...k153(2)], [["Venta", "plataforma", "de China"], ...k153(3)], [["Compra", "Tucumán"], ...k153(5)]], 66, 96, true);
    o += c148(30, 186, 360, 116, HIS_CLARO.verde, FT_VERDE, ["Exporta", "limón, azúcar, granos,", "litio, minerales"]);
    o += c148(410, 186, 360, 116, HIS_CLARO.rojo, FT_ROJO, ["Importa", "celulares, autopartes,", "maquinaria, combustibles"]);
    o += c148(30, 320, 740, 96, "#ffffff", FT_SUAVE, ["Balanza comercial = exportaciones − importaciones", "positiva: superávit · negativa: déficit"], {fs:15, b1:1});
    return pie148(t148(o, "Una zapatilla da la vuelta al mundo"), "Ventaja comparativa: cada país se especializa en lo que produce relativamente mejor."); }},
  {id:"eco153-emprendimiento", mat:"economia", t:"Economía del NOA y emprendimientos: costos y precio", svg:() => {
    let o = c148(30, 66, 360, 180, HIS_CLARO.verde, FT_VERDE, ["Producciones del NOA", "caña de azúcar · limón", "tabaco · porotos · arándanos", "minería · turismo"]);
    o += c148(410, 66, 360, 180, HIS_CLARO.naranja, FT_NARANJA, ["Precio de venta", "costos fijos + costos variables", "+ ganancia", "Fijos: alquiler, gas, internet", "Variables: azúcar, frascos"], {fs:14, b1:1});
    o += fila148([[["Qué vendo", "producto", "o servicio"], ...k153(0)], [["A quién", "clientes y", "sus necesidades"], ...k153(1)], [["Cómo llega", "redes, feria", "o local"], ...k153(2)], [["Formalizar", "monotributo", "y factura"], ...k153(3)]], 270, 140, false);
    return pie148(t148(o, "Emprender en la región"), "Si el precio no cubre los costos, el emprendimiento pierde aunque venda mucho."); }},
  {id:"fil153-pregunta", mat:"filosofia", t:"Tipos de preguntas y actitud filosófica", svg:() => {
    let o = fila148([[["Informativa", "«¿A qué hora", "sale el colectivo?»"], HIS_CLARO.gris, FT_GRIS], [["Científica", "«¿Por qué", "llueve?»"], HIS_CLARO.azul, FT_AZUL], [["Filosófica", "«¿Qué es", "ser libre?»"], HIS_CLARO.violeta, FT_VIOLETA]], 66, 110, false);
    o += c148(30, 200, 360, 216, HIS_CLARO.naranja, FT_NARANJA, ["Origen de la filosofía", "el asombro", "(Platón, Aristóteles)", "la duda: «solo sé", "que no sé nada» (Sócrates)"]);
    o += c148(410, 200, 360, 216, HIS_CLARO.verde, FT_VERDE, ["Comunidad de indagación", "pregunta en ronda", "«pienso que… porque…»", "se responde al argumento,", "no a la persona"]);
    return pie148(t148(o, "Preguntar como filósofos"), "Una pregunta filosófica no se responde buscando en internet."); }},
  {id:"fil153-conocimiento", mat:"filosofia", t:"Opinión, creencia y conocimiento; racionalismo y empirismo", svg:() => {
    let o = fila148([[["Opinión", "lo que", "me parece"], HIS_CLARO.gris, FT_GRIS], [["Creencia", "lo que tengo", "por cierto"], HIS_CLARO.naranja, FT_NARANJA], [["Conocimiento", "creencia verdadera", "y justificada"], HIS_CLARO.verde, FT_VERDE]], 66, 110, true);
    o += c148(30, 196, 360, 140, HIS_CLARO.azul, FT_AZUL, ["Racionalismo (Descartes)", "la razón es la fuente", "duda metódica"]);
    o += c148(410, 196, 360, 140, HIS_CLARO.violeta, FT_VIOLETA, ["Empirismo (Hume)", "la experiencia", "de los sentidos"]);
    o += c148(80, 356, 640, 60, "#ffffff", FT_ROJO, ["¿Ver una filmación alcanza para saber? Hoy la IA también las fabrica."], {fs:14});
    return pie148(t148(o, "¿Creer o saber?"), "Definición clásica de conocimiento: Platón, «Teeteto»."); }},
  {id:"fil153-argumento", mat:"filosofia", t:"Estructura del argumento y falacias frecuentes", svg:() => {
    let o = c148(30, 66, 340, 56, HIS_CLARO.azul, FT_AZUL, ["Premisa 1", "Si llueve, se suspende el acto."], {fs:14, b1:1});
    o += c148(30, 132, 340, 56, HIS_CLARO.azul, FT_AZUL, ["Premisa 2", "Llueve."], {fs:14, b1:1}) + ftFlecha(200, 190, 200, 206, FT_TINTA, 2.5);
    o += c148(30, 208, 340, 56, HIS_CLARO.verde, FT_VERDE, ["Conclusión", "Se suspende el acto."], {fs:14, b1:1});
    o += ftT(30, 290, "«porque» · «por lo tanto» · «entonces»", {fs:14, it:true});
    o += c148(410, 66, 360, 92, HIS_CLARO.verde, FT_VERDE, ["Deductivo", "si las premisas son verdaderas,", "la conclusión también lo es"], {fs:14, b1:1});
    o += c148(410, 172, 360, 92, HIS_CLARO.naranja, FT_NARANJA, ["Inductivo", "de varios casos a una regla:", "la conclusión es probable"], {fs:14, b1:1});
    o += fila148([[["Ad hominem", "ataca", "a la persona"], HIS_CLARO.rojo, FT_ROJO], [["Pendiente", "resbaladiza", "«y después…»"], HIS_CLARO.rojo, FT_ROJO], [["Falso dilema", "solo dos", "opciones"], HIS_CLARO.rojo, FT_ROJO], [["Generalización", "apresurada", "pocos casos"], HIS_CLARO.rojo, FT_ROJO]], 312, 104, false);
    return pie148(t148(o, "¿Es un buen argumento?"), "Una falacia parece un argumento, pero no lo es."); }},
  {id:"fil153-etica", mat:"filosofia", t:"Ética del deber y utilitarismo; libertad y responsabilidad", svg:() => {
    let o = c148(30, 66, 360, 180, HIS_CLARO.azul, FT_AZUL, ["Ética del deber (Kant)", "tratar a las personas como fin,", "nunca solo como medio", "importa la intención"], {fs:14, b1:1});
    o += c148(410, 66, 360, 180, HIS_CLARO.naranja, FT_NARANJA, ["Utilitarismo (Mill)", "la mayor felicidad", "para el mayor número", "importan las consecuencias"], {fs:14, b1:1});
    o += c148(30, 266, 740, 70, HIS_CLARO.violeta, FT_VIOLETA, ["Sartre: estamos condenados a ser libres", "respondemos por lo que elegimos"], {fs:15, b1:1});
    o += c148(110, 352, 580, 66, "#ffffff", FT_VERDE, ["Libertad responsable: decidir pensando", "también en los otros y en el bien común"], {fs:14});
    return pie148(t148(o, "Libertad y responsabilidad"), "Ante un dilema, cada teoría hace preguntas distintas."); }},
  {id:"fil153-contrato", mat:"filosofia", t:"Contrato social (Hobbes, Locke, Rousseau) y velo de ignorancia (Rawls)", svg:() => {
    let o = fila148([[["Hobbes", "sin Estado: guerra", "de todos contra todos", "se cede libertad", "a cambio de seguridad"], HIS_CLARO.gris, FT_GRIS], [["Locke", "el Estado existe", "para proteger", "la vida, la libertad", "y la propiedad"], HIS_CLARO.azul, FT_AZUL], [["Rousseau", "gobierna la", "voluntad general:", "el pueblo", "es soberano"], HIS_CLARO.verde, FT_VERDE]], 66, 170, false);
    o += c148(30, 260, 740, 156, HIS_CLARO.violeta, FT_VIOLETA, ["Velo de ignorancia (Rawls)", "Si no supieras si vas a nacer rico o pobre,", "¿qué reglas elegirías para repartir los recursos?", "Lo justo es lo que aceptaríamos sin saber nuestro lugar."]);
    return pie148(t148(o, "¿Por qué obedecemos a un gobierno?"), "Legitimidad: el poder que se acepta como justo."); }},
  {id:"fil153-ciencia", mat:"filosofia", t:"Filosofía de la ciencia y ética de la tecnología", svg:() => {
    let o = fila148([[["Verificacionismo", "es científico lo", "que se puede", "comprobar"], HIS_CLARO.azul, FT_AZUL], [["Popper", "es científico lo", "que se puede", "refutar"], HIS_CLARO.verde, FT_VERDE], [["Kuhn", "paradigmas", "y revoluciones", "científicas"], HIS_CLARO.violeta, FT_VIOLETA]], 66, 150, false);
    o += c148(30, 236, 740, 180, HIS_CLARO.naranja, FT_NARANJA, ["Preguntas ante una tecnología nueva", "¿Quién gana?", "¿Quién corre riesgos?", "¿Quién decide?", "¿Se puede volver atrás?"]);
    return pie148(t148(o, "Ciencia, tecnología y ética"), "Poder hacer algo no alcanza para que esté bien hacerlo."); }},
  {id:"fil153-humano", mat:"filosofia", t:"Concepciones del ser humano e inteligencia artificial", svg:() => {
    let o = fila148([[["Racional", "Aristóteles:", "animal racional"], ...k153(0)], [["Social", "animal", "político"], ...k153(1)], [["Histórico", "se hace a sí", "mismo (Sartre)"], ...k153(2)], [["Corporal", "siente, enferma,", "envejece"], ...k153(3)]], 66, 110, false);
    o += c148(30, 196, 360, 106, HIS_CLARO.gris, FT_GRIS, ["Descartes: mente y cuerpo", "cosa que piensa", "cosa extensa"], {fs:14, b1:1});
    o += c148(410, 196, 360, 106, HIS_CLARO.rojo, FT_ROJO, ["¿Y la inteligencia artificial?", "test de Turing", "habitación china (Searle)"], {fs:14, b1:1});
    o += c148(110, 322, 580, 90, "#ffffff", FT_SUAVE, ["Imitar una conversación no es lo mismo", "que comprender o sentir."], {fs:15});
    return pie148(t148(o, "¿Qué nos hace humanos?"), "La pregunta es antigua; la inteligencia artificial la vuelve urgente."); }},
  {id:"fil153-latam", mat:"filosofia", t:"Pensamiento latinoamericano y argentino: problemas y autores", svg:() => {
    let o = fila148([[["Identidad", "¿quiénes", "somos?"], ...k153(0)], [["Colonialidad", "¿desde dónde", "pensamos?"], ...k153(2)], [["Liberación", "pensar para", "transformar"], ...k153(1)]], 66, 100, false);
    o += fila148([[["Alberdi", "1810-1884", "nació en", "Tucumán"], HIS_CLARO.gris, FT_GRIS], [["Martí", "1853-1895", "«Nuestra", "América»"], HIS_CLARO.gris, FT_GRIS], [["Kusch", "1922-1979", "el «estar»", "andino"], HIS_CLARO.gris, FT_GRIS], [["Roig", "1922-2012", "pensar", "desde aquí"], HIS_CLARO.gris, FT_GRIS], [["Dussel", "1934-2023", "filosofía de", "la liberación"], HIS_CLARO.gris, FT_GRIS]], 186, 120, false);
    o += c148(110, 326, 580, 90, "#ffffff", FT_SUAVE, ["¿Descubrimiento o encuentro?", "La misma historia contada desde dos lugares."], {fs:15, b1:1});
    return pie148(t148(o, "Pensar desde nuestra América"), "Pensar desde aquí no es pensar menos: es pensar desde otro lugar."); }},
  {id:"fil153-estetica", mat:"filosofia", t:"Lo agradable, lo bello y lo artístico; teorías del arte", svg:() => {
    let o = fila148([[["Agradable", "me gusta", "a mí"], HIS_CLARO.gris, FT_GRIS], [["Bello (Kant)", "gusta sin interés", "y vale para todos"], HIS_CLARO.azul, FT_AZUL], [["Artístico", "una obra que", "alguien hizo"], HIS_CLARO.violeta, FT_VIOLETA]], 66, 100, false);
    o += fila148([[["Imitación", "Platón y Aristóteles:", "copia de la realidad"], HIS_CLARO.naranja, FT_NARANJA], [["Expresión", "transmite", "emociones"], HIS_CLARO.verde, FT_VERDE], [["Institucional", "es arte lo que el", "mundo del arte acepta"], HIS_CLARO.rojo, FT_ROJO]], 190, 130, false);
    o += c148(110, 346, 580, 64, "#ffffff", FT_SUAVE, ["Duchamp, «Fuente» (1917): un urinario en un museo."], {fs:15});
    return pie148(t148(o, "¿Qué es arte?"), "Un juicio estético se fundamenta: no alcanza con «me gusta»."); }}
];

/* Sociología, Economía y Filosofía: las figuras del tema */
function figurasTema(){
  const L = figurasTemaV153();
  try {
    if (mat153()){ const T = tema153(); if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean); }
    const te = ftNorm(val("tema")), termo = /termodinamica/.test(te) && !/\bdinamica|newton|fuerza/.test(te);
    return L.filter(f => !/^(soc|eco|fil)153-/.test(f.id) && !(termo && f.id === "dcl"));
  } catch (e) { logSilencioso(e); return L; }
}
function initV153(){
  try {
    FIG153.forEach(f => { f.k = f.k || /^$/; if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV153", e, "aviso"); }
}

try { esqAlAbrir(); } catch (e) { registrarError("esquema", e); }
/* Lo que se buscó y quedó en memoria mientras las tablas estaban vacías (versión 309) se vuelve a buscar. Una memoria nueva que salga de
   una de esas tablas va acá */
function txtOlvidar(){
  ESC_IDX_LISTO = COL_LISTO = COLE = null; IA_IND = {k:null};
  Object.keys(LUGAR_CACHE).forEach(k => delete LUGAR_CACHE[k]);
  Object.keys(LUGAR_CACHE2).filter(k => !k.startsWith("zona ")).forEach(k => delete LUGAR_CACHE2[k]);
  NAP_CLAVES300.clear(); NAPKK136.clear();
}
try { init(); init37(); init371(); init39(); init40(); init41(); init42(); init43(); init44(); init46(); init47(); init48(); init50(); init51(); init52(); init53(); init54(); init55(); init56(); init57(); init58(); init59(); init60(); init61(); init62(); init63(); init64(); init65(); init66(); init67(); init69(); init70(); init71(); init72(); init73(); init74(); init75(); init76(); init77(); init78(); init79(); init81(); init82(); init84(); init85(); init86(); init90(); init91(); init93(); init94(); init95(); init96(); init97(); init98(); init100(); init102(); init103(); init104(); init105(); init106(); init107(); init108(); init109(); init110(); init111(); init112(); init113(); init114(); init115(); init116(); init119(); init120(); init121(); init124(); init125(); init128(); init129(); initV131(); initV134(); cplConTextos(txtOlvidar); [initV136, initV137, initV139, initV141, initV142, initV143, initV144, initV145, initV146, initV148, initV149, initV150, initV151, initV152, initV153].forEach(cplConTextos); init131(); init132(); init133(); init138(); } finally { ocultarSplash(); }
