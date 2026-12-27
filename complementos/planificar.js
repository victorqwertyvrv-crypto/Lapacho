/* Lapacho: secuencias y proyectos con una situación concreta de cada tema, en todas las materias (desde la versión 206).

   En «Una clase» la página ya trae para casi todos los temas una situación de inicio propia (un fragmento, un caso,
   un problema). En la secuencia y el proyecto no la usaba: pedía «una foto o un video corto de un lugar conocido de
   la zona donde aparezca el realismo mágico», hablaba de experiencias y simulaciones en Lengua o en Historia, y
   repetía la misma guía de actividades en todas las clases. Acá:
   - se pide a la página la versión de «Una clase» del mismo tema y su situación pasa a ser el disparador;
   - si el tema no tiene una, se usa una de la materia (TXT[materia]);
   - las actividades repetidas de las clases 2 en adelante se cambian por las de «Una clase», sin repetir;
   - preguntas, tickets, integración, ficha y fundamentación hablan de fuentes en Historia, de textos en Lengua, etc.
   Física no pasa por acá (tiene fisica.js). Las planificaciones guardadas antes de la versión 206 quedan como
   estaban (state.leg206). No guarda nada. Envuelve sugerencias() después de fisica.js. */
(function(){
  "use strict";
  if (typeof window.sugerencias !== "function") return;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const min1 = s => s ? s[0].toLowerCase() + s.slice(1) : s;
  const may1 = s => s ? s[0].toUpperCase() + s.slice(1) : s;

  /* Por materia. ver: con qué se abre (completa «se presenta…»); q: pregunta del disparador; pg: pregunta guía;
     medios y como: cómo se trabaja; dia: pregunta guía de una clase; tk: ticket; oral: pregunta para el docente;
     inten: qué se espera de una clase; corr: puesta en común; p3: preguntas para orientar la práctica;
     int: trabajo integrador; cerca y av: ficha y profundización. T es el tema con su artículo. */
  const SOC = {
    corr: "Puesta en común: cada pareja lee su respuesta y muestra en qué dato o en qué parte del texto se apoya.",
    p3: ["¿Qué dato o qué parte del texto apoya esa respuesta?", "¿Quién podría pensar distinto y por qué?", "¿Hay una sola causa o se combinan varias?"]
  };
  const TXT = {
    historia: {...SOC,
      ver: () => "una imagen o un fragmento breve de una fuente de la época", q: () => "¿De qué época es, quiénes aparecen y qué está pasando?",
      pg: T => `¿Qué cambió, qué siguió igual y por qué nos importa hoy estudiar ${T}?`,
      medios: "fuentes escritas, imágenes, líneas de tiempo y cuadros de causas y consecuencias",
      como: "Antes de leer cada fuente los estudiantes anticipan quién la produjo y para qué; después contrastan esas ideas con lo que la fuente dice y con lo que calla, y ordenan lo aprendido con el vocabulario del tema.",
      inten: "que lo ubiquen en su tiempo y su lugar", dia: T => `¿Qué causas y qué consecuencias podemos reconocer al estudiar ${T}?`,
      tk: T => `Escribí una causa, una consecuencia y una pregunta que te haya quedado sobre ${T}.`, oral: () => "¿Qué cambió y qué siguió igual?",
      p3: ["¿Quién produjo esta fuente, cuándo y para qué?", "¿Quiénes participaron y qué intereses tenían?", "¿Hay una sola causa o se combinan varias?"],
      int: T => `En grupos, escriben una explicación breve sobre ${T} con dos causas, una consecuencia y una cita de alguna de las fuentes trabajadas.`,
      cerca: T => `Buscá una huella del pasado relacionada con ${T}: el nombre de una calle, un feriado, un monumento o un relato familiar. Explicá la relación.`,
      av: T => `Comparar dos fuentes o dos interpretaciones distintas sobre ${T} y explicar en qué coinciden y en qué no.`},
    geografia: {...SOC,
      ver: () => "un mapa, una imagen satelital o una noticia breve", q: () => "¿Dónde ocurre, quiénes participan y a quiénes afecta?",
      pg: T => `¿Qué relaciones entre la sociedad y la naturaleza se ven al estudiar ${T}?`,
      medios: "mapas, imágenes satelitales, datos y noticias",
      como: "Antes de mirar cada mapa o cada dato los estudiantes anticipan qué van a encontrar; después lo comparan con lo que se ve y buscan por qué ocurre en ese lugar y no en otro.",
      inten: "que lo ubiquen en un mapa", dia: T => `¿Qué lugares cambian cuando hablamos de ${T} y por qué?`,
      tk: T => `Nombrá un lugar que sirva de ejemplo para hablar sobre ${T} y explicá por qué lo elegiste.`, oral: () => "¿Por qué ocurre en ese lugar y no en otro?",
      p3: ["¿Qué muestra el mapa y qué no muestra?", "¿Por qué ocurre en ese lugar y no en otro?", "¿Quiénes se benefician y quiénes se perjudican?"],
      int: T => `En grupos, arman un croquis de un caso argentino relacionado con ${T}, con sus referencias, los actores que participan y una propuesta para mejorarlo.`,
      cerca: T => `Elegí un lugar de Tucumán que sirva de ejemplo para hablar sobre ${T}. Ubicalo y explicá qué se ve ahí.`,
      av: T => `Comparar un caso de Tucumán con uno de otro lugar del mundo sobre ${T}, con al menos un dato de cada uno.`},
    lengua: {
      ver: () => "un fragmento breve para leer en voz alta", q: () => "¿Qué les llamó la atención de lo que leímos y por qué?",
      pg: T => `¿Qué nos ayuda a leer y a escribir mejor cuando trabajamos con ${T}?`,
      medios: "lecturas compartidas, conversación sobre los textos y escritura con borradores",
      como: "Antes de cada lectura los estudiantes anticipan a partir del título o de las primeras líneas; después vuelven al texto para confirmar o cambiar lo que pensaban, ponen nombre a los recursos que aparecieron y los usan en sus propios textos.",
      inten: "que lo reconozcan en los textos leídos", dia: T => `¿Qué encontramos en los textos cuando los leemos pensando en ${T}?`,
      tk: T => `Copiá una frase de lo que leímos hoy que sirva de ejemplo sobre ${T} y explicá por qué la elegiste.`, oral: () => "¿En qué parte del texto se ve?",
      corr: "Lectura en voz alta de algunas producciones: el grupo marca un acierto y hace una sugerencia concreta para mejorar el texto.",
      p3: ["¿En qué parte del texto te apoyás para decir eso?", "¿Qué dice el texto y qué tenemos que inferir?", "¿Qué cambiarías del borrador para que se entienda mejor?"],
      int: T => `Escriben en parejas un texto breve en el que pongan en práctica lo aprendido sobre ${T}, lo intercambian con otra pareja y lo corrigen con la lista de cotejo.`,
      cerca: T => `Buscá en un libro, una canción, un diario o un mensaje un ejemplo que se relacione con ${T}. Copialo y explicá por qué lo elegiste.`,
      av: T => `Comparar dos textos a partir de lo aprendido sobre ${T} y escribir una recomendación de uno de ellos, con ejemplos.`},
    ingles: {
      ver: T => `una canción, un diálogo o un video muy corto en inglés relacionado con ${T}`, q: () => "¿Qué palabras reconocieron y de qué creen que se trata?",
      pg: T => `¿Qué podemos contar y preguntar en inglés cuando trabajamos con ${T}?`,
      medios: "audios, textos breves, juegos y diálogos en parejas",
      como: "Antes de escuchar o leer los estudiantes anticipan a partir de las imágenes y del título; después descubren en los ejemplos cómo funciona la estructura, la practican con ayuda y la usan para hablar de ellos mismos.",
      inten: "que lo usen en intercambios breves", dia: T => `¿Qué podemos decir en inglés con lo que vimos sobre ${T}?`,
      tk: T => `Escribí en inglés dos oraciones verdaderas sobre vos con lo que aprendiste sobre ${T}.`, oral: () => "¿Cómo lo dirían en inglés? ¿Y si la persona fuera otra?",
      corr: "Puesta en común: algunas parejas representan su diálogo y el grupo anota una expresión que quiera volver a usar.",
      p3: ["¿Qué palabras del texto te ayudaron a entenderlo?", "¿Qué se repite en todos los ejemplos?", "¿Cómo lo dirías si hablaras de otra persona?"],
      int: T => `En parejas preparan un diálogo de seis a ocho intervenciones en inglés con lo trabajado sobre ${T}, lo ensayan y lo representan.`,
      cerca: T => `Escribí en inglés tres oraciones sobre tu casa, tu escuela o tu barrio con lo que aprendiste sobre ${T}.`,
      av: T => `Preparar en inglés una entrevista de cinco preguntas con lo trabajado sobre ${T}, hacérsela a un compañero y contar las respuestas.`},
    matematica: {
      ver: () => "un problema para resolver en parejas, sin explicación previa", q: () => "¿Cómo lo resolverían y cómo saben que está bien?",
      pg: T => `¿Qué problemas podemos resolver con lo que aprendamos sobre ${T}?`,
      medios: "problemas, comparación de procedimientos y análisis de errores",
      como: "Los estudiantes prueban sus propias estrategias antes de la explicación; después se comparan los procedimientos, se discute cuál conviene y por qué, y recién entonces se escribe la propiedad o la regla con su notación.",
      int: T => `En grupos, resuelven un problema que necesita lo trabajado sobre ${T}, explican cada paso por escrito y comprueban el resultado por otro camino.`,
      cerca: T => `Inventá un problema con datos de tu casa o de la escuela que se resuelva con lo que aprendiste sobre ${T}. Resolvelo y comprobá el resultado.`,
      av: T => `Resolver un problema con datos que sobran o que faltan sobre ${T}, y explicar qué se decidió y por qué.`},
    quimica: {
      ver: () => "un producto o un cambio de todos los días, con su etiqueta si la tiene", q: () => "¿De qué está hecho y qué creen que le pasa?",
      pg: T => `¿Qué podemos explicar de los materiales que usamos cuando estudiamos ${T}?`,
      medios: "observaciones, modelos y esquemas",
      como: "Antes de cada observación los estudiantes anotan qué creen que va a pasar; después comparan lo que ven con lo que esperaban y lo explican con un modelo de partículas, con su vocabulario y su simbología.",
      int: T => `En grupos, eligen un producto o un cambio cotidiano y lo explican con lo trabajado sobre ${T}: un dibujo de las partículas, los nombres o las fórmulas y una precaución para usarlo.`,
      cerca: T => `Buscá en tu casa un producto o un cambio que se relacione con ${T}. Anotá qué dice la etiqueta o qué observaste y explicalo.`,
      av: T => `Explicar con un modelo de partículas un caso nuevo sobre ${T} y decir qué no alcanza a mostrar ese modelo.`},
    biologia: {
      ver: () => "una imagen o una situación conocida sobre los seres vivos o la salud", q: () => "¿Qué está pasando ahí y cómo lo explicarían?",
      pg: T => `¿Qué podemos explicar de los seres vivos y de nuestra salud cuando estudiamos ${T}?`,
      medios: "observaciones, esquemas y modelos",
      como: "Antes de cada observación los estudiantes anotan qué esperan ver; después comparan lo observado con lo que pensaban, lo representan en un esquema rotulado y usan el vocabulario del tema para explicarlo.",
      int: T => `En grupos, explican un caso nuevo con lo trabajado sobre ${T}: un esquema rotulado, la relación entre sus partes y una consecuencia para la salud o el ambiente.`,
      cerca: T => `Elegí una planta, un animal o una situación de salud conocida que se relacione con ${T}. Describila y explicá la relación.`,
      av: T => `Analizar un caso o un dato nuevo sobre ${T} y proponer qué habría que observar para comprobar la explicación.`},
    tecnologia: {
      ver: () => "un objeto o un artefacto de uso diario, para mirarlo de cerca", q: () => "¿Qué problema resuelve y cómo funciona por dentro?",
      pg: T => `¿Qué problema concreto podemos resolver con lo que aprendamos sobre ${T}?`,
      medios: "análisis de objetos, diagramas y prototipos sencillos",
      como: "Antes de desarmar o de probar los estudiantes anotan cómo creen que funciona; después lo comprueban, lo representan en un diagrama y mejoran su propuesta.",
      int: T => `En grupos, diseñan una solución para un problema de la escuela con lo trabajado sobre ${T}: croquis con medidas, materiales, pasos y una prueba para saber si funciona.`,
      cerca: T => `Elegí un objeto de tu casa que se relacione con ${T}. Dibujalo, nombrá sus partes y explicá cómo funciona.`,
      av: T => `Mejorar un diseño relacionado con ${T} para que use menos material o menos energía, y justificar el cambio.`},
    artistica: {
      ver: T => `una obra (imagen, música, danza o escena) relacionada con ${T}`, q: () => "¿Qué ven o escuchan y qué les hace sentir?",
      pg: T => `¿Qué podemos expresar con lo que aprendamos sobre ${T}?`,
      medios: "obras de distintos autores, exploración de materiales y producción propia",
      como: "Primero se observa o se escucha sin explicar; después se pone nombre a los recursos que usó el autor, se los prueba y se los usa con una intención propia.",
      inten: "que lo reconozcan en una obra y lo prueben", dia: T => `¿Qué decisiones toma un artista cuando trabaja con ${T}?`,
      tk: T => `Contá qué recurso probaste hoy sobre ${T} y qué efecto buscabas.`, oral: () => "¿Qué recurso usaron y qué efecto produce?",
      corr: "Muestra de los avances: cada grupo cuenta qué buscaba y recibe una pregunta y una sugerencia.",
      p3: ["¿Qué querían transmitir?", "¿Qué recurso les ayudó y cuál no?", "¿Qué probarían distinto?"],
      int: T => `Cada grupo arma una producción breve con lo explorado sobre ${T} y escribe un texto de tres renglones que cuente qué quiso transmitir y con qué recursos.`,
      cerca: T => `Buscá en tu barrio, en una fiesta popular o en tu música preferida algo que se relacione con ${T}. Describilo y contá qué te transmite.`,
      av: T => `Hacer dos versiones de una misma idea sobre ${T}, con recursos distintos, y explicar cuál comunica mejor.`,
      eval: T => `Muestra de las producciones con su texto de presentación, y dos preguntas escritas sobre los recursos de ${T}.`},
    educacion_fisica: {
      ver: T => `un juego breve relacionado con ${T}, para empezar en movimiento`, q: () => "¿Qué les resultó fácil, qué les costó y qué harían distinto?",
      pg: T => `¿Cómo nos ayuda a movernos mejor y a cuidarnos lo que aprendamos sobre ${T}?`,
      medios: "juegos, circuitos y pausas breves para conversar lo que pasó",
      como: "Primero se juega y se prueba; en la pausa el grupo cuenta qué le funcionó, se ajusta la técnica o la regla, y se vuelve a probar para notar la diferencia.",
      inten: "que lo pongan en práctica con seguridad", dia: T => `¿Qué tenemos que cuidar cuando practicamos algo relacionado con ${T}?`,
      tk: T => `Contá qué mejoraste hoy sobre ${T} y qué vas a practicar la próxima clase.`, oral: () => "¿Qué cambiaron para que saliera mejor?",
      corr: "Pausa para conversar: cada grupo cuenta qué le funcionó, y se vuelve a jugar con un ajuste.",
      p3: ["¿Qué hicieron para que saliera mejor?", "¿Participaron todos? ¿Qué regla cambiarían?", "¿Cómo se cuidaron y cómo cuidaron a los demás?"],
      int: T => `Cada grupo arma y dirige un juego o un circuito de diez minutos relacionado con ${T}, con sus reglas, sus materiales y una medida de seguridad.`,
      cerca: T => `Armá una rutina corta relacionada con ${T} que puedas hacer en tu casa o en la plaza. Anotá los pasos, los tiempos y un cuidado.`,
      av: T => `Adaptar una actividad relacionada con ${T} para que pueda participar todo el grupo y explicar los cambios.`,
      eval: T => `Evaluación práctica: cada grupo muestra en un juego o un circuito lo que aprendió sobre ${T}, y cada estudiante responde dos preguntas orales sobre la técnica y los cuidados.`,
      sinMapa: true},
    etica: {...SOC,
      ver: () => "una noticia o un caso breve de la vida en la escuela o en el barrio", q: () => "¿Qué derechos están en juego y quién tiene que garantizarlos?",
      pg: T => `¿Qué podemos hacer en la escuela y en el barrio con lo que aprendamos sobre ${T}?`,
      medios: "casos, normas, noticias y debates con reglas claras",
      como: "Cada estudiante anota su posición antes del debate; después de leer el caso y la norma y de escuchar a los demás, la revisa y la fundamenta mejor.",
      int: T => `En grupos, analizan un caso nuevo con lo trabajado sobre ${T}: qué derechos están en juego, qué dice la norma, quiénes son responsables y qué se puede proponer.`,
      cerca: T => `Contá una situación de la escuela o del barrio, sin nombres, que se relacione con ${T}. Decí qué derecho está en juego y qué se podría hacer.`,
      av: T => `Buscar el artículo de una ley o de la Constitución que se relacione con ${T} y explicar con un caso qué garantiza.`},
    filosofia: {
      ver: () => "una pregunta para pensar en silencio y un fragmento filosófico breve", q: () => "¿Están de acuerdo? ¿Qué razones darían?",
      pg: T => `¿Qué preguntas sobre nuestra vida nos abre pensar en ${T}?`,
      medios: "lectura de fragmentos, preguntas y diálogo argumentado",
      como: "Cada estudiante escribe su primera respuesta antes de leer; el fragmento y las objeciones de los demás la ponen a prueba, y al final la reescribe con mejores razones.",
      inten: "que den razones propias", dia: T => `¿Qué problema intentan resolver los filósofos cuando piensan en ${T}?`,
      tk: T => `Escribí una idea sobre ${T} con la que estés de acuerdo y una razón que la apoye.`, oral: () => "¿Qué diría alguien que piensa lo contrario?",
      corr: "Puesta en común: cada pareja lee su argumento y otra le hace una objeción respetuosa.",
      p3: ["¿Cuál es la tesis del autor y con qué razones la defiende?", "¿Qué se le podría objetar?", "¿Qué ejemplo de hoy apoya o discute esa idea?"],
      int: T => `En grupos, preparan un diálogo entre dos posiciones distintas sobre ${T}, con un argumento y una objeción de cada una, y lo leen en voz alta.`,
      cerca: T => `Contá una situación o una discusión de estos días en la que sirva pensar en ${T}. ¿Qué pregunta filosófica aparece?`,
      av: T => `Escribir un texto argumentativo breve sobre ${T} que responda a la objeción más fuerte.`},
    psicologia: {...SOC,
      ver: () => "un caso breve de ficción, sin datos de personas reales", q: () => "¿Qué le pasa al personaje y qué explicaciones se les ocurren?",
      pg: T => `¿Qué podemos comprender de nosotros y de los demás cuando estudiamos ${T}?`,
      medios: "casos de ficción, lecturas breves y debates cuidados",
      como: "Primero cada estudiante explica el caso con sus palabras; después lo vuelve a leer con los conceptos del tema y distingue una explicación con fundamento de una opinión. No se pide contar experiencias personales.",
      int: T => `En grupos, analizan un caso nuevo de ficción con lo trabajado sobre ${T}: qué conceptos lo explican, qué no se puede afirmar y dónde se podría pedir ayuda.`,
      cerca: T => `Pensá en un personaje de una serie, una película o un libro y explicá qué le pasa con lo que aprendiste sobre ${T}.`,
      av: T => `Comparar cómo explican dos corrientes o dos autores un mismo caso sobre ${T}.`},
    sociologia: {...SOC,
      ver: () => "un dato, una imagen o una noticia para problematizar", q: () => "¿Esto es natural o lo construyó la sociedad? ¿Cómo lo sabemos?",
      pg: T => `¿Qué vemos distinto de nuestra vida cotidiana cuando estudiamos ${T}?`,
      medios: "datos, noticias, encuestas breves y textos de autores",
      como: "Los estudiantes escriben primero lo que creen; después lo contrastan con datos y con los conceptos del tema, y separan una opinión de una afirmación con evidencia.",
      p3: ["¿Qué dato apoya esa afirmación y de dónde sale?", "¿A quiénes incluye ese dato y a quiénes deja afuera?", "¿Qué explicación social encuentran, además de la individual?"],
      int: T => `En grupos, hacen una encuesta anónima de tres preguntas sobre ${T}, ordenan las respuestas en una tabla y escriben qué muestran y qué no.`,
      cerca: T => `Observá tu barrio o tus redes y anotá un ejemplo que se relacione con ${T}. Explicalo con un concepto de la clase.`,
      av: T => `Buscar un dato oficial sobre ${T}, decir quién lo produjo y cuándo, y explicar qué no alcanza a mostrar.`},
    economia: {...SOC,
      ver: () => "una noticia económica reciente o un ticket de compra", q: () => "¿Qué decisión hay que tomar y qué se gana o se pierde con cada opción?",
      pg: T => `¿Qué decisiones de todos los días entendemos mejor cuando estudiamos ${T}?`,
      medios: "noticias, datos oficiales, tablas y simulaciones de decisiones",
      como: "Los estudiantes anticipan qué va a pasar con los precios o con las cuentas; después lo comparan con los datos, lo explican con los conceptos del tema y discuten a quiénes beneficia y a quiénes perjudica.",
      p3: ["¿Qué dato apoya esa afirmación y de dónde sale?", "¿Quién toma la decisión y qué opciones tiene?", "¿A quiénes beneficia y a quiénes perjudica?"],
      int: T => `En grupos, resuelven un caso con números sobre ${T} (una familia, un kiosco o una cooperativa): arman la tabla, eligen una opción y la justifican.`,
      cerca: T => `Buscá en un ticket, un folleto o una noticia un ejemplo que se relacione con ${T}. Explicalo con dos conceptos de la clase.`,
      av: T => `Comparar cómo afecta una misma medida sobre ${T} a una familia, a un comercio y al Estado.`},
    informatica: {
      ver: () => "un problema concreto de la escuela que se pueda resolver con una computadora o un celular", q: () => "¿Qué pasos seguirían para resolverlo?",
      pg: T => `¿Qué problema real podemos resolver con lo que aprendamos sobre ${T}?`,
      medios: "demostraciones breves, práctica en parejas y pruebas",
      como: "Antes de tocar el teclado los estudiantes escriben los pasos; después los prueban, buscan el error cuando algo no sale y explican qué cambiaron.",
      int: T => `En parejas, resuelven un pedido real de la escuela con lo trabajado sobre ${T} y dejan anotados los pasos para que otra persona pueda repetirlos.`,
      cerca: T => `Pensá en una aplicación o en una página que uses y explicá qué relación tiene con ${T}.`,
      av: T => `Mejorar lo hecho sobre ${T} para que lo pueda usar otra persona sin ayuda, y probarlo con un compañero.`},
    comunicacion: {...SOC,
      ver: () => "una publicación, un aviso o una noticia de esta semana", q: () => "¿Quién lo dice, para quién y con qué intención?",
      pg: T => `¿Qué aprendemos a mirar en los medios y en las redes cuando estudiamos ${T}?`,
      medios: "análisis de piezas reales y producción de mensajes propios",
      como: "Los estudiantes dicen primero qué les provoca el mensaje; después lo desarman (quién habla, a quién, con qué recursos) y usan lo aprendido para producir uno propio.",
      p3: ["¿Quién produjo el mensaje y para quién?", "¿Qué recursos usa y qué efecto busca?", "¿Qué deja afuera?"],
      int: T => `En grupos, producen una pieza breve (placa, audio o video de un minuto) con lo trabajado sobre ${T} y explican a quién le hablan y por qué eligieron esos recursos.`,
      cerca: T => `Elegí una publicación o un aviso que hayas visto esta semana y analizalo con lo que aprendiste sobre ${T}.`,
      av: T => `Hacer dos versiones de un mismo mensaje sobre ${T}, para dos públicos distintos, y explicar los cambios.`},
    taller: {
      ver: () => "una situación de estudio o de trabajo en grupo que el curso conozca", q: () => "¿Qué ayudó, qué no y qué harían distinto?",
      pg: T => `¿Cómo nos puede ayudar en las demás materias lo que aprendamos sobre ${T}?`,
      medios: "rutinas breves, trabajo en equipo y pausas para revisar cómo se trabajó",
      como: "Primero se prueba una forma de trabajar; después el grupo revisa qué le sirvió, la ajusta y la vuelve a usar en una tarea de otra materia.",
      corr: "Puesta en común: cada equipo cuenta qué estrategia usó, qué le funcionó y qué cambiaría.",
      p3: ["¿Qué estrategia usaron?", "¿Qué hicieron cuando se trabaron?", "¿En qué otra materia les puede servir?"],
      int: T => `En equipos, resuelven una tarea real de otra materia con lo trabajado sobre ${T} y anotan qué estrategia usaron y quién hizo cada cosa.`,
      cerca: T => `Contá una tarea de otra materia en la que te pueda servir lo que aprendiste sobre ${T} y cómo lo usarías.`,
      av: T => `Explicarle a otro grupo, en dos minutos, lo trabajado sobre ${T} y preparar una pregunta para saber si lo entendió.`}
  };
  /* materias en las que «problema, datos y resultado» sí corresponde */
  const CON_PROBLEMAS = new Set(["matematica", "quimica", "biologia", "tecnologia", "informatica"]);
  /* materias en las que la situación de «Una clase» va siempre, aunque la página haya elegido una de la zona */
  const PREFIERE = new Set(["matematica", "quimica", "biologia"]);

  const DEBIL = /^¿Qué (ven en esta imagen|nos permite explicar .* de lo que pasa a nuestro alrededor|palabras se les vienen)/i;
  const GENERICO = /vinculad[oa]s? con|relacionad[oa]s? con|sobre .* para problematizar/i;
  /* la foto del río crecido aparecía también en Globalización, porque algún contenido del año nombra el ambiente */
  const ajena = (l, tema) => /después de una tormenta en los cerros/.test(l) && !/agua|clima|\brios?\b|cuenca|lluvia|inundac|ambient|relieve|erosi|riesgo|desastre|tiempo atmos|hidro/.test(norm(tema));
  /* comillas dentro de comillas: «¿Qué significa “Nunca más”?» */
  const comillas = s => !/«[^»\n]*«/.test(s) ? s : s.split("\n").map(l => {
    if ((l.match(/«/g) || []).length !== (l.match(/»/g) || []).length) return l;
    let h = 0; return l.replace(/[«»]/g, x => x === "«" ? (h++ ? "“" : "«") : (--h > 0 ? "”" : "»"));
  }).join("\n");
  const items = s => String(s || "").split("\n").map(l => l.replace(/^\s*[-•]\s+/, "").trim()).filter(Boolean);
  const preguntas = s => String(s || "").match(/¿[^¿?]*\?/g) || [];

  /* La situación con la que abre «Una clase», lista para usar como disparador: {paso, ver, q} */
  function situacion(inicio){
    const L = items(inicio);
    const uno = (l, ver) => {
      const p = preguntas(l); if (!p.length) return null;
      /* las preguntas que siguen a la situación, juntas si son cortas: una sola suelta a veces no se entiende */
      const fin = l.split(/[Ss]e (?:les )?pregunta:?/).pop(), P = preguntas(fin).length ? preguntas(fin) : p;
      let q = P[0]; for (const x of P.slice(1)) if ((q + " " + x).length <= 190) q += " " + x; else break;
      return {paso: l.replace(/^Conexión con la actualidad:\s*/i, "").replace(/\s*Después se (presenta una fuente de época|observa) .*$/, "").replace(/([^.?!»)])$/, "$1."), ver, q};
    };
    for (const l of L){
      if (/^Conexión con la actualidad/i.test(l) || (GENERICO.test(l) && !/«/.test(l))) continue;
      let x = null, m;
      if (/^Se (presenta|lee|cuenta) est[ae] (situación|hecho|caso|historia|dato)/i.test(l)) x = uno(l, "una situación breve para leer y conversar");
      else if (/^Se lee /i.test(l)) x = uno(l, "un fragmento breve para leer en voz alta");
      else if (/^Se plantea al grupo una situación para anticipar/i.test(l)) x = uno(l, "una situación para anticipar qué va a pasar");
      else if (/^Se plantea un problema/i.test(l)) x = uno(l, "un problema para resolver en parejas, sin explicación previa");
      else if ((m = /^Se (?:muestran?|proyectan?|escuchan?|observan?|presentan?) (.{8,220}?),? y se (?:les )?pregunta/i.exec(l)) && !GENERICO.test(l)) x = uno(l, m[1]);
      if (x) return x;
    }
    for (const l of L){
      if (!/^Conexión con la actualidad/i.test(l)) continue;
      const m = /(?:se (?:llevan?|muestran?|miran?|leen?|escuchan?|analizan?)) (.{8,220}?),? y se (?:les )?pregunta/i.exec(l);
      const x = uno(l, m && !/ y se | se /.test(m[1]) ? m[1] : "una situación de actualidad");
      if (x) return x;
    }
    return null;
  }

  /* Pide a la página lo que sugiere para «Una clase» del mismo tema */
  function deUnaClase(orig, ctx){
    const m = state.modo;
    if (m === "clase") return null;
    state.modo = "clase";
    try { return orig.call(window, ctx); } catch (e) { return null; } finally { state.modo = m; }
  }
  const cambiarTodo = (o, de, a) => { if (!de || de === a) return; Object.keys(o).forEach(k => { if (typeof o[k] === "string" && o[k].includes(de)) o[k] = o[k].split(de).join(a); }); };

  function sumar(o, ctx, orig){
    if (!o || !ctx) return o;
    const X = TXT[ctx.materia], modo = state.modo, tema = String(ctx.tema || "").trim();
    if (!X || !tema || modo === "anual") return o;
    if (state.leg206 && state.leg206 === claveLeg131(ctx.materia, ctx.anio, tema)) return o;
    const T = temaArt(tema), c = deUnaClase(orig, ctx) || o;
    const S = situacion(String(c.inicio || "").split("\n").filter(l => !ajena(l, tema)).join("\n")), propia = !!S;
    const D = S || {paso: `Se presenta ${X.ver(T)}${X.ver(T).includes(",") ? "," : ""} y se pregunta: «${X.q(T)}»`, ver: X.ver(T), q: X.q(T)};
    const N = [...Array(10).keys()].map(i => `sc${i + 1}_a`);

    /* pregunta guía: la de «Una clase» si es del tema; si no, la de la materia */
    if (!o.pregunta_g || DEBIL.test(o.pregunta_g)) o.pregunta_g = c.pregunta_g && !DEBIL.test(c.pregunta_g) ? c.pregunta_g : X.pg(T);
    else if (modo !== "clase" && PREFIERE.has(ctx.materia) && c.pregunta_g && !DEBIL.test(c.pregunta_g)) o.pregunta_g = c.pregunta_g;
    else if (modo !== "clase" && PREFIERE.has(ctx.materia) && propia) o.pregunta_g = X.pg(T);

    /* preguntas para orientar: las de Historia no van en las demás ciencias sociales */
    if (X.p3 && /^(geografia|sociologia|economia)$/.test(ctx.materia) && o.desarrollo)
      o.desarrollo = o.desarrollo.replace(/Preguntas para orientar: «¿Quiénes participaron y qué intereses tenían\?».*$/m, "Preguntas para orientar: " + X.p3.map(q => `«${q}»`).join(" "));

    /* disparador de la clase 1, en todos los campos donde aparece */
    const M = /- Disparador visual y local: se muestra (.*?) y se pregunta «(.*?)»\. Las respuestas/.exec(o.sc1_a || "");
    if (M){
      const debil = DEBIL.test(M[2]) || ajena(M[2], tema);
      if (debil || (propia && PREFIERE.has(ctx.materia))){
        o.sc1_a = o.sc1_a.replace(/- Disparador visual y local: .*/, () => `- Disparador: ${min1(D.paso)} ${/anota su respuesta en la carpeta/.test(D.paso) ? "Después se comparten y se escriben" : "Las respuestas se escriben"} en un afiche, sin corregirlas.`)
          .replace("a partir de una situación conocida de la región, sin corregirlas", "a partir del disparador, sin corregirlas");
        if (o.fundsec) o.fundsec = o.fundsec.replace("con un disparador visual y local: ", "con ").split(M[1]).join(D.ver);
        if (o.fundepi && !debil) o.fundepi = o.fundepi.split("\n").filter(l => !/^Estos saberes están presentes en /.test(l) || ctx.caso).join("\n");
        cambiarTodo(o, M[1], D.ver); cambiarTodo(o, M[2], D.q);
        if (o.fundsec && preguntas(D.q).length > 1) o.fundsec = o.fundsec.replace(`La pregunta «${D.q}» pone`, () => `Las preguntas «${D.q}» ponen`);
      }
    }
    const t = `(?:${esc(T)}|${esc(tema)})`;
    if (o.etapa1) o.etapa1 = o.etapa1.replace(/- Situación disparadora vinculada con .* y presentación del título y del desafío del proyecto\./, () => `- Situación disparadora: ${min1(D.paso)}\n- Presentación del título y del desafío del proyecto.`);

    /* cómo se trabaja (en Ciencias Naturales queda lo de la página si hay experiencias o simulaciones) */
    if (o.fundsec) o.fundsec = o.fundsec.replace(/, con ([^.\n]*?)\. Antes de cada experiencia o simulación los estudiantes anticipan[^\n]*/, (x, medios) => /experiencias|simulaciones/.test(medios) && /^(quimica|biologia)$/.test(ctx.materia) ? x : `, con ${X.medios}. ${X.como}`)
      .replace(/^En las clases siguientes se trabajan en orden ([^,\n]*), con /m, (x, a) => / y /.test(a) ? x : `En las clases siguientes se trabaja sobre ${a}, con `);

    if (X.dia) ["fundsec", "fundepi", "fundamentacion"].forEach(k => { if (o[k]) o[k] = o[k].replace(/ desde situaciones conocidas permite que los estudiantes le encuentren sentido a los conceptos y los usen para explicar lo que pasa a su alrededor\./, " a partir de una situación concreta permite que los estudiantes le encuentren sentido y lo usen en sus propias producciones."); });

    depurar(o, ctx);
    if (modo === "secuencia") clases(o, c, X, T, t, ctx, N);
    /* Ética: el objetivo de elaborar propuestas y el de argumentar no tenían una actividad que los trabajara */
    if (ctx.materia === "etica"){
      if (modo === "clase" && o.desarrollo && !/propuesta/i.test(o.desarrollo)) o.desarrollo += `\n- Cada grupo elabora una propuesta de participación para la escuela o el barrio vinculada con ${T}: qué quiere cambiar, a quién se la presenta y qué derecho o norma la justifica.`;
      if (modo === "proyecto" && o.etapa4 && !/debate/i.test(o.etapa4)) o.etapa4 += `\n- Debate con turnos de palabra: cada equipo argumenta su posición sobre ${T} con un derecho o una norma, responde una objeción y revisa lo que pensaba.`;
    }
    ficha(o, X, T, t, D, propia, ctx);
    if (ctx.materia === "ingles") ingles(o, tema);
    if (o.avanzada) o.avanzada = o.avanzada.replace(/- Situación de mayor complejidad sobre .*, que requiera integrar varios conceptos\./, () => "- " + X.av(T));
    return o;
  }

  /* Química y Biología: una pregunta en lugar de «el docente presenta un ejemplo cotidiano de…» */
  const ANT = {
    quimica: [
      [/heterogéneos/, "En un vaso con agua se pone una cucharada de sal y en otro, una de arena. ¿En cuál se siguen viendo las dos cosas después de revolver? ¿Por qué?"],
      [/homogéneos/, "El agua con azúcar parece una sola cosa. ¿Cómo nos damos cuenta de que tiene azúcar sin probarla?"],
      [/partículas/, "Si pudiéramos partir un trocito de papel de aluminio muchísimas veces, ¿llegaríamos a un pedazo que ya no se puede dividir y sigue siendo aluminio?"],
      [/electronegatividad/, "En una molécula de agua, ¿el oxígeno y el hidrógeno atraen los electrones con la misma fuerza? ¿Qué cambiaría si fuera así?"],
      [/solventes/, "Una mancha de grasa no sale solo con agua, pero sí con detergente o con alcohol. ¿Por qué?"],
      [/Lewis/, "El helio de los globos no se combina con casi nada, y el sodio reacciona hasta con el agua. ¿Qué tendrán de distinto sus electrones?"],
      [/dispersos/, "La leche, la mayonesa y la niebla ¿son mezclas en las que todo está disuelto? ¿Qué se vería con una lupa muy potente?"],
      [/\bph\b/i, "Si se ponen unas gotas de limón en el agua morada de hervir repollo, ¿cambia de color? ¿Y si se pone bicarbonato?"],
      [/exotérmicos/, "Cuando se mezcla yeso con agua para una escultura, el vaso se siente tibio aunque nadie lo calentó. ¿De dónde sale ese calor?"],
      [/concentración/, "A un jugo demasiado dulce le agregamos agua. ¿Hay menos azúcar o la misma cantidad que antes?"],
      [/hidrocarburos/, "El gas de la garrafa, la nafta y el asfalto salen del petróleo. ¿Por qué uno es gas, otro es líquido y el otro casi sólido?"],
      [/óxido/, "Una bicicleta que queda a la intemperie se oxida y una cuchara de acero inoxidable, no. ¿Qué le pasa al hierro?"],
      [/lípidos/, "¿Por qué el aceite queda flotando en la sopa y no se mezcla aunque la revolvamos?"],
      [/materiales/, "Una bolsa de plástico, una de papel y una de tela se dejan al sol y a la lluvia durante un año. ¿Cuál va a cambiar más y por qué?"]],
    biologia: [
      [/geosfera/, "Si pudiéramos hacer un pozo hasta el centro de la Tierra, ¿qué encontraríamos en el camino?"],
      [/cadenas/, "En una laguna viven algas, mojarras, tarariras y garzas. ¿Quién come a quién? ¿Qué pasaría si se murieran las algas?"],
      [/estructura/, "Una bacteria y una célula de nuestra piel ¿en qué se parecen y en qué no?"],
      [/fotosíntesis/, "Una planta que queda una semana en un ropero oscuro, ¿sigue igual? ¿Qué le falta si la regamos todos los días?"],
      [/ambiente/, "En un barrio con basurales cerca se enferma más gente. ¿Qué puede tener que ver una cosa con la otra?"],
      [/procesos vitales/, "Cuando corremos respiramos más rápido y nos da calor. ¿Qué están haciendo las células de los músculos?"],
      [/genética/, "Una pareja en la que los dos tienen pelo oscuro tiene un hijo pelirrojo. ¿Cómo puede ser?"],
      [/evidencias/, "El ala de un murciélago y el brazo de una persona tienen huesos muy parecidos. ¿Qué nos puede estar diciendo eso?"],
      [/comunidades/, "En un árbol de la plaza viven hormigas, pájaros, claveles del aire y hongos. ¿Quiénes se benefician y quiénes se perjudican?"],
      [/endocrino/, "Cuando nos asustamos el corazón se acelera antes de que pensemos qué hacer. ¿Quién da esa orden y cómo llega?"],
      [/aplicaciones/, "La insulina que usan las personas con diabetes la fabrican bacterias. ¿Cómo se logra que una bacteria haga algo que le sirve a una persona?"]]
  };
  function depurar(o, ctx){
    const L = ANT[ctx.materia], elec = /circuito|electri|corriente|resistencia|magnet|iman/.test(norm(ctx.tema)) && ctx.materia === "tecnologia";
    Object.keys(o).forEach(k => {
      if (typeof o[k] !== "string") return;
      /* las analogías son de Física: «circuito productivo» o «resistencia aeróbica» traían la de la corriente eléctrica */
      if (!elec && /^- Analogía: (el agua que circula|las limaduras)/m.test(o[k])) o[k] = o[k].split("\n").filter(l => !/^- Analogía: (el agua que circula|las limaduras)/.test(l)).join("\n");
      if (L) o[k] = o[k].replace(/(Situación para anticipar: )el docente presenta un ejemplo cotidiano (de.*?) y cada estudiante escribe qué cree que va a pasar y por qué, antes de discutirlo en grupo\./g, (x, a, de) => {
        const h = L.find(y => y[0].test(de)); return h ? `${a}«${h[1]}» Cada estudiante escribe su respuesta y la justifica antes de discutirla en grupo.` : x; });
    });
  }

  const REPETIDA = /^- (Guía de actividades sobre .*: identificar, explicar con palabras propias y dar ejemplos|Consignas de comprensión y de escritura breve sobre .*|Resolución de problemas sobre .* en parejas, comparando los procedimientos|Análisis de fuentes \(textos, mapas o imágenes\) sobre .*, con preguntas guía|Guía de preguntas y situaciones problemáticas sobre .*, resuelta en parejas)\.$/;
  const OTRAS = (X, T) => ["Práctica en parejas: " + min1(X.av(T)),
    `Cada pareja prepara tres preguntas sobre ${T}, las intercambia con otra pareja y después corrige las respuestas.`,
    `En grupos, cada estudiante toma un concepto de los trabajados sobre ${T}, lo prepara durante diez minutos y se lo explica a los demás con un ejemplo.`,
    "Vuelta al afiche de la clase 1: cada grupo elige una idea que cambió y explica qué lo hizo cambiar de opinión."];
  function clases(o, c, X, T, t, ctx, N){
    const usadas = new Set(), prob = CON_PROBLEMAS.has(ctx.materia);
    const clave = s => norm(s).replace(/[^a-z0-9ñ]+/g, " ").trim().slice(0, 60);
    N.forEach(k => items(o[k]).forEach(l => usadas.add(clave(l))));
    /* las actividades de «Una clase» que todavía no están; las que dependen de una figura que la secuencia no trae, no */
    const cola = items(c.desarrollo).filter(l => !/^(Preguntas para orientar|Puesta en común|Observación y devoluciones|Acompañamiento del docente|Analogía)|actualidad|\bfiguras?\b|al inicio|del inicio/i.test(l) && !usadas.has(clave(l)));
    const conRep = N.filter(k => (o[k] || "").split("\n").some(l => REPETIDA.test(l)));
    const cuota = conRep.length ? Math.max(1, Math.min(2, Math.ceil(cola.length / conRep.length))) : 0;
    let vista = -1;
    conRep.forEach(k => {
      const nuevas = cola.splice(0, cuota);
      o[k] = o[k].split("\n").map(l => {
        if (!REPETIDA.test(l)) return l;
        if (nuevas.length) return nuevas.map(x => "- " + x).join("\n");
        /* sin actividades nuevas: la de la página una vez y después otras, sin repetir */
        if (vista < 0) { vista = 0; if (!X.dia) return l; }
        return "- " + OTRAS(X, T)[vista++ % 4];
      }).join("\n");
    });
    N.forEach(k => {
      if (!o[k]) return;
      let s = o[k];
      if (!prob){
        s = s.replace("- Corrección compartida: cada pareja explica un procedimiento y se discuten los errores frecuentes.", X.corr ? "- " + X.corr : "$&")
          .replace(/en situaciones nuevas y expliquen sus procedimientos\./, "en situaciones nuevas y expliquen sus respuestas.")
          .replace("¿Qué estrategia usaste para resolver los problemas?", "¿Qué parte de tus respuestas cambiarías y por qué?");
        if (X.p3) s = s.replace("- «¿Qué datos nos da el problema y qué nos pide?»\n- «¿Qué concepto usamos y por qué?»\n- «¿El resultado tiene sentido? ¿Cómo lo podemos controlar?»", () => X.p3.map(q => `- «${q}»`).join("\n"));
      }
      s = s.replace(/- Situación problemática integradora que pone en juego .*\./, () => "- " + X.int(T))
        .replace(new RegExp(`- Mapa conceptual en grupos con ${t}\\.`, "i"), () => X.sinMapa ? "- Afiche en grupos con lo aprendido: reglas, cuidados y consejos para quien recién empieza." : `- Mapa conceptual en grupos: ${T} en el centro y, alrededor, los conceptos de las clases, unidos con flechas que lleven un verbo.`)
        .replace(/- Evaluación diagnóstica sin nota: preguntas escritas sobre/, ctx.materia === "educacion_fisica" ? "- Evaluación diagnóstica sin nota: juegos y preguntas orales sobre" : "$&");
      if (X.sinMapa) s = s.replace("Afiches y fibrones para el mapa conceptual", "Afiches y fibrones");
      s = s.replace(/Que los estudiantes apliquen (.*) en situaciones nuevas y expliquen/, "Que los estudiantes usen lo que aprendieron sobre $1 en situaciones nuevas y expliquen");
      if (X.eval) s = s.replace(/- Evaluación escrita sobre .*/, () => "- " + X.eval(T)).replace("Evaluación impresa", "Lista de cotejo");
      if (X.dia){
        /* una clase que trata otro contenido conserva su nombre */
        s = s.replace(/- Pregunta guía de la clase: «¿Dónde aparecen? (.*) en lo que vivimos todos los días\?»\./, (x, a) => `- Pregunta guía de la clase: «${X.dia(a)}».`)
          .replace(/- Ticket de salida: «¿En qué consisten? (.*)\? Escribí un ejemplo que hayas visto en tu casa o en la escuela»\./, (x, a) => `- Ticket de salida: «${X.tk(a).replace(/\.$/, "")}».`)
          .replace(/- «¿En qué situaciones de la vida diaria aparecen? .*\?»/, () => `- «${X.oral(T)}»`)
          .replace("y que identifiquen ejemplos en situaciones de la vida cotidiana.", `y ${X.inten}.`)
          .replace("¿Qué fue lo que más les sorprendió de lo que observamos y por qué?", "¿Qué fue lo que más les sorprendió de lo que trabajamos y por qué?");
      }
      o[k] = s;
    });
  }

  /* Inglés: «My family» siempre con su mayúscula y sus comillas, y consignas que piden usar el idioma */
  function ingles(o, tema){
    Object.keys(o).forEach(k => {
      if (typeof o[k] !== "string") return;
      o[k] = o[k].replace(/Que los estudiantes expliquen (.*?) con sus palabras y con el vocabulario específico, y que lo usen en intercambios breves\./g, "Que los estudiantes comprendan $1 en textos y audios breves, y que lo usen en intercambios cortos.")
        .replace(/^Explicá con tus palabras en qué consisten? (.*?) y da un ejemplo .*$/gm, "Explicá con tus palabras qué aprendiste sobre $1 y escribí dos ejemplos en inglés.");
      if (!temaIngles(tema)) return;
      const re = new RegExp(`([«“]?)${esc(tema)}([»”]?)`, "gi");
      o[k] = o[k].split("\n").map(l => l.replace(re, (x, a, b, i) => {
        const antes = l.slice(0, i), dentro = (antes.match(/«/g) || []).length > (antes.match(/»/g) || []).length;
        return dentro ? `“${tema}”` : `«${tema}»`;
      })).join("\n");
    });
  }

  function ficha(o, X, T, t, D, propia, ctx){
    if (!o.ficha) return;
    o.ficha = o.ficha.split("\n").map(l => {
      if (/^Observá la situación sobre .* que presenta tu docente y respondé/.test(l)) return `Pensá en la situación que se presentó al comienzo de la clase y respondé: «${D.q}» Explicá por qué lo pensás.`;
      if (/^Justificá con tus palabras por qué conocer .* sirve para entender algo que pasa cerca de tu casa o de la escuela\.$/.test(l)) return X.cerca(T);
      if (X.dia) l = l.replace(/^(Explicá con tus palabras en qué consisten? .*) y da un ejemplo de la vida cotidiana\.$/, (x, a) => "Explicá con tus palabras lo más importante de lo que aprendiste sobre " + a.replace(/^Explicá con tus palabras en qué consisten? /, "") + " y da un ejemplo de lo que trabajamos.");
      return l;
    }).join("\n");
  }

  const orig = window.sugerencias;
  window.sugerencias = function(ctx){
    const o = orig.apply(this, arguments);
    try { sumar(o, ctx, orig); }
    catch (e) { try { window.registrarError && window.registrarError("planificar", e, "aviso"); } catch (e2) {} }
    /* última pasada también para lo que suman los complementos: «del», «al» y «e» */
    try { if (o) Object.keys(o).forEach(k => { if (typeof o[k] === "string") o[k] = comillas(contraer(o[k])).replace(/\bPH\b/g, "pH"); }); } catch (e) {}
    return o;
  };
  /* la página ya completó las sugerencias al abrir, sin este complemento */
  try { const m = document.getElementById("materia").value; if (m && TXT[m]) refresh(); } catch (e) {}
})();
