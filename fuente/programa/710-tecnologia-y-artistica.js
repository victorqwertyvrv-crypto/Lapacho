/* ============================================================
   Versión 149: Educación Tecnológica y Educación Artística tema por tema.
   Cada tema trae un caso o una obra para empezar, objetivos, actividades, cierre, NAP y figura propios.
   Se suman los NAP de Educación Artística del Ciclo Básico (antes 1.º a 3.º año no tenían).
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado149(tema){
  try { return legado148(tema) || (!!state.leg149 && state.leg149 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV150(){ const f = fotoV149(); f.r149 = 1; f.leg149 = state.leg149 || ""; return f; }
function aplicarV150(saved){
  state.leg149 = saved && saved.v ? (saved.r149 ? (saved.leg149 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV149(saved);
}
const TABLA149 = () => ({tecnologia:TEC149, artistica:ART149});
function mat149(){ try { const m = mat136(val("materia")); return (m === "tecnologia" || m === "artistica") && !legado149(val("tema")) ? m : ""; } catch (e) { return ""; } }
function tema149(){
  try { const m = mat149(); if (!m) return null; const a = anio143(), tn = temaN143(val("tema")); return TABLA149()[m].find(x => x.a.includes(a) && x.k.test(tn)) || null; }
  catch (e) { logSilencioso(e); return null; }
}

/* {a: años, k: tema, f: caso u obra, fu: de dónde sale, q: preguntas, og, ob, de, ci, cr, nap, fig} */
const TEC149 = [
  {a:["7"], k:/^procesos tecnologicos/, rec:["Tarjetas con las operaciones del ingenio, una copia por grupo", "Hojas para el diagrama de flujo, reglas y lápices"],
   f:"En plena zafra, un ingenio tucumano muele miles de toneladas de caña por día. La caña entra por un lado; por el otro salen bolsas de azúcar, y también bagazo y melaza que se vuelven a usar.",
   fu:"caso de la industria azucarera de Tucumán",
   q:"¿Qué pasos hay entre la caña y el azúcar? ¿Qué se hace con lo que sobra?",
   og:"Que los estudiantes analicen un proceso tecnológico de producción, identificando las operaciones, su secuencia y los insumos y productos de cada etapa.",
   ob:["Identificar las operaciones de un proceso tecnológico y el orden en que ocurren.", "Representar un proceso de producción con un diagrama de flujo.", "Distinguir el producto principal de los subproductos y desechos.", "Explicar por qué se aprovechan los subproductos en la industria azucarera."],
   de:["Con la figura del ingenio, se recorre el proceso tecnológico: cosecha, molienda, clarificación del jugo, evaporación, cristalización y centrifugado.", "En grupos ordenan tarjetas con las operaciones y anotan qué entra y qué sale en cada etapa.", "Cada grupo representa el proceso con un diagrama de flujo, con flechas y rótulos.", "Se distinguen el producto principal (azúcar), los subproductos (bagazo, melaza) y los desechos, y se explica para qué se usa cada uno: combustible para las calderas, alcohol, alimento para animales.", "Se comparan los diagramas entre grupos y se justifica cuál representa mejor la secuencia."],
   ci:["Se completa en el pizarrón el diagrama del curso con los aportes de todos los grupos.", "Cada estudiante elige otro proceso cotidiano (el pan, el dulce de leche) y anota sus tres primeras operaciones."],
   cr:"Representa un proceso de producción con un diagrama de flujo ordenado.",
   nap:["Relación entre materiales", "Diagramas, planos"], fig:["tec149-ingenio"]},
  {a:["7"], k:/^herramientas y artefactos/, rec:["Artefactos para analizar: martillo, tijera y abrelatas"],
   f:"Para abrir una lata, el abuelo usaba un cuchillo; después llegó el abrelatas de mano y hoy hay latas que se abren solas, con un anillo. Todas resuelven el mismo problema.",
   fu:"situación cotidiana",
   q:"¿Qué tienen en común estas soluciones? ¿Qué hace la persona y qué hace el artefacto en cada caso?",
   og:"Que los estudiantes analicen herramientas y artefactos, reconociendo qué funciones humanas se delegan en ellos y cómo cambiaron con el tiempo.",
   ob:["Distinguir herramientas, máquinas y artefactos a partir de ejemplos.", "Identificar qué acción realiza la persona y cuál el artefacto.", "Analizar la evolución de un artefacto a lo largo del tiempo.", "Describir un artefacto con un croquis rotulado."],
   de:["Con la figura, se clasifican ejemplos (martillo, tijera, licuadora, taladro, abrelatas) en herramientas, máquinas y artefactos automáticos.", "En grupos analizan un artefacto real: para qué sirve, qué partes tiene, de qué material es cada parte y qué acción realiza la persona.", "Se arma una línea de tiempo de la evolución de un artefacto (del cuchillo al abrelatas eléctrico) y se marca qué función se fue delegando.", "Cada estudiante dibuja un croquis rotulado del artefacto analizado.", "Se comparan las soluciones y se argumenta cuál conviene según el usuario: ¿y si la persona tiene poca fuerza en las manos?"],
   ci:["Se muestran algunos croquis y se revisan los rótulos.", "Cada estudiante anota un artefacto de su casa que reemplazó una tarea que antes se hacía a mano."],
   cr:"Identifica qué acción realiza la persona y cuál el artefacto.",
   nap:["Delegación de funciones humanas", "Diagramas, planos"], fig:["tec149-herramientas"]},
  {a:["7"], k:/^relacion entre tecnica, ciencia/, rec:["Guía de entrevista a un adulto mayor, una por grupo"],
   f:"Hasta hace unos 70 años, en muchas casas de Tucumán no había heladera: se compraba la comida para el día y el hielo se traía en barras. Hoy una vacuna recorre miles de kilómetros sin romper la cadena de frío.",
   fu:"situación para la clase",
   q:"¿Qué cambió en la vida de las familias con la heladera? ¿Qué tuvo que saber la ciencia para que funcione?",
   og:"Que los estudiantes expliquen las relaciones entre técnica, ciencia y sociedad a partir de un artefacto que cambió la vida cotidiana.",
   ob:["Distinguir técnica, ciencia y tecnología con ejemplos.", "Explicar qué conocimientos científicos usa un artefacto.", "Analizar los cambios sociales que produjo un artefacto.", "Argumentar si una tecnología beneficia a todos por igual."],
   de:["Con la figura del triángulo, se distinguen técnica (saber hacer), ciencia (saber por qué) y sociedad (quién lo usa y para qué).", "Se explica de forma sencilla cómo enfría una heladera: un gas que se evapora y absorbe calor, y un motor que lo vuelve a comprimir.", "En grupos entrevistan por escrito a un adulto mayor sobre cómo se conservaban los alimentos antes de la heladera y traen las respuestas.", "Se completa un cuadro con los cambios sociales: compras, alimentación, trabajo, salud, cadena de frío de las vacunas.", "Debate: ¿la heladera, como tecnología, benefició a todos por igual? Cada grupo argumenta con ejemplos del campo y de la ciudad."],
   ci:["Se lee una conclusión por grupo sobre la relación entre técnica, ciencia y sociedad.", "Cada estudiante elige otro artefacto (el celular, la bicicleta) y anota un cambio social que produjo."],
   cr:"Explica cómo un artefacto cambió la vida cotidiana.",
   nap:["Sistemas sociotécnicos", "Elección de tecnologías"], fig:["tec149-cts"]},
  {a:["7"], k:/^transformacion de insumos/, rec:["Tarjetas para clasificar (materia prima, insumos, productos, servicios)", "Hojas para el diagrama de bloques"],
   f:"Tucumán es uno de los mayores productores de limón del mundo. De cada limón que llega a la planta salen jugo concentrado, aceite esencial y cáscara deshidratada, y se exportan a decenas de países.",
   fu:"caso de la industria del limón en Tucumán",
   q:"¿Cuántos productos salen de un limón? ¿Qué operaciones hacen falta para cada uno?",
   og:"Que los estudiantes analicen la transformación de insumos en bienes y servicios, distinguiendo materias primas, operaciones, productos y servicios asociados.",
   ob:["Distinguir materia prima, insumo, producto y servicio en un proceso real.", "Identificar las operaciones de transformación sobre los materiales.", "Representar la transformación de insumos con un diagrama.", "Explicar qué servicios hacen falta para que el producto llegue al consumidor."],
   de:["Con la figura del limón, se recorre cómo un insumo se transforma en bienes: lavado, extracción, centrifugado, concentración y secado.", "En grupos clasifican tarjetas en materia prima, insumos (agua, energía, envases), productos y servicios (transporte, control de calidad, venta).", "Cada grupo representa la transformación con un diagrama de bloques: entradas, operaciones y salidas.", "Se analizan los servicios que hacen falta para exportar: transporte, frío, puertos y control de calidad.", "Se comparan los bienes de la industria del limón con otro producto local (la frutilla, el queso de Tafí) y se justifica qué operaciones se repiten."],
   ci:["Se responde la pregunta del inicio con el diagrama.", "Cada estudiante anota un bien y un servicio que usó hoy."],
   cr:"Distingue materia prima, operaciones, productos y servicios en un proceso real.",
   nap:["Relación entre materiales", "Control de calidad"], fig:["tec149-limon"]},
  {a:["8"], k:/^sistemas tecnologicos/, rec:["Hojas para los diagramas de bloques"],
   f:"Un lavarropas automático recibe ropa sucia, agua, jabón y energía eléctrica. Una hora después devuelve ropa limpia y agua sucia. Nadie lo mira mientras funciona.",
   fu:"situación cotidiana",
   q:"¿Qué entra y qué sale del lavarropas? ¿Cómo sabe cuándo cargar agua o cuándo centrifugar?",
   og:"Que los estudiantes analicen sistemas tecnológicos identificando entradas, procesos, salidas y controles, y los representen con diagramas de bloques.",
   ob:["Identificar entradas, procesos y salidas de materia, energía e información en un sistema.", "Representar un sistema con un diagrama de bloques.", "Distinguir subsistemas dentro de un sistema mayor.", "Explicar la función del control en un sistema automático."],
   de:["Con la figura del sistema, se identifican en el lavarropas las entradas (ropa, agua, jabón, energía), el proceso y las salidas (ropa limpia, agua sucia, calor).", "Se separan los flujos de materia, de energía y de información (el programa elegido, el sensor de nivel de agua).", "En grupos representan otro sistema tecnológico (una heladera, un semáforo, una bicicleta) con un diagrama de bloques.", "Se distinguen subsistemas: en el lavarropas, el de carga de agua, el de motor y el de control.", "Se explica qué hace el control y se comparan los diagramas para justificar cuál está más completo."],
   ci:["Se completa el diagrama del lavarropas con los aportes de los grupos.", "Cada estudiante dibuja el diagrama de bloques de un sistema de su casa."],
   cr:"Representa un sistema con entradas, proceso y salidas en un diagrama de bloques.",
   nap:["Delegación de funciones humanas", "Diagramas, planos"], fig:["t-sistema"]},
  {a:["8"], k:/^energia y control/, rec:["Lista de artefactos para clasificar según su control"],
   f:"La luz del pasillo de un edificio se prende sola cuando alguien pasa y se apaga a los dos minutos. El termotanque, en cambio, prende el quemador cuando el agua se enfría.",
   fu:"situación cotidiana",
   q:"¿Cómo «sabe» la luz que pasó alguien? ¿En qué se diferencia del termotanque?",
   og:"Que los estudiantes expliquen cómo se transforma y se controla la energía en artefactos cotidianos, distinguiendo control por tiempo y por sensores.",
   ob:["Identificar las transformaciones de energía en un artefacto.", "Distinguir control de lazo abierto y de lazo cerrado.", "Explicar la función de sensores y actuadores en un sistema de control.", "Comparar fuentes de energía renovables y no renovables."],
   de:["Se identifican las transformaciones de energía en un termotanque (química del gas → térmica) y en la luz del pasillo (eléctrica → luminosa).", "Con la figura del control, se comparan el lazo abierto (la luz que se apaga por tiempo) y el lazo cerrado (el termostato que mide la temperatura).", "En grupos clasifican artefactos según su control (tostadora, heladera, semáforo, riego automático) y marcan el sensor y el actuador.", "Con la figura de las fuentes de energía, se compara de dónde viene la electricidad: centrales térmicas, el dique El Cadillal, parques solares de la Puna.", "Cada grupo propone un control para ahorrar energía en la escuela y justifica qué sensor usaría."],
   ci:["Se responde la pregunta del inicio con lazo abierto y lazo cerrado.", "Cada estudiante anota un artefacto de su casa con sensor y otro sin sensor."],
   cr:"Distingue un control de lazo abierto de uno de lazo cerrado.",
   nap:["Delegación de funciones humanas", "Energías renovables", "Relación entre materiales"], fig:["tec149-control", "t-energias"]},
  {a:["8"], k:/^resolucion de problemas tecnologicos/, rec:["Cartón, cinta y material reciclado para el prototipo", "Hojas para el croquis acotado y reglas"],
   f:"En la escuela, el bebedero del patio se rompe cada mes: los chicos aprietan fuerte el botón, el agua salpica y el piso queda mojado y resbaladizo.",
   fu:"situación escolar para resolver",
   q:"¿Cuál es el problema de verdad: el botón, el agua, el piso? ¿Cómo lo resolverían?",
   og:"Que los estudiantes resuelvan un problema tecnológico siguiendo sus etapas: identificar, buscar alternativas, diseñar, construir y evaluar.",
   ob:["Identificar y delimitar un problema tecnológico de la escuela.", "Proponer alternativas de solución y compararlas con criterios.", "Diseñar la solución elegida con un croquis acotado.", "Evaluar la solución con un prototipo o una prueba."],
   de:["Con la figura de las etapas, se delimita el problema del bebedero: qué falla, a quién afecta, qué restricciones hay (costo, materiales, seguridad).", "En grupos proponen al menos tres alternativas de solución y las anotan en un cuadro.", "Se comparan las alternativas con criterios (costo, facilidad, durabilidad, seguridad) y cada grupo argumenta cuál elige.", "Cada grupo diseña la solución elegida con un croquis acotado y una lista de materiales.", "Construyen un prototipo sencillo con cartón o material reciclado y lo prueban frente al curso para evaluarlo."],
   ci:["Cada grupo explica qué mejoraría de su prototipo después de la prueba.", "Se anota en el pizarrón la secuencia de etapas para usarla en otros problemas."],
   cr:"Compara alternativas de solución con criterios y fundamenta la elección.",
   nap:["Diseño de soluciones técnicas", "Diagramas, planos"], fig:["tec149-resolucion"]},
  {a:["8"], k:/^tecnologias de la informacion/, rec:["Tabla de números binarios del 0 al 31 para el juego de codificación"],
   f:"Un mensaje con una foto sale de un celular en San Miguel de Tucumán y llega a Japón en menos de un segundo. En el camino pasa por antenas, cables bajo el mar y servidores.",
   fu:"situación cotidiana",
   q:"¿Por dónde viaja el mensaje? ¿Cómo hace una foto para «convertirse» en algo que viaja?",
   og:"Que los estudiantes expliquen cómo se transmite la información con las tecnologías de la información y la comunicación, desde el emisor hasta el receptor.",
   ob:["Identificar los elementos de un sistema de comunicación: emisor, codificador, canal, decodificador y receptor.", "Distinguir señales analógicas y digitales.", "Explicar cómo se codifica la información en ceros y unos.", "Analizar el uso responsable de las tecnologías de la comunicación."],
   de:["Con la figura de la comunicación, se recorre el camino del mensaje: emisor, codificador, canal (antena, cable submarino), decodificador y receptor.", "Se comparan señales analógicas (la voz en un teléfono de lata) y digitales (ceros y unos) con ejemplos.", "Juego de codificación: en parejas, uno codifica una palabra en binario o con un código propio y el otro la decodifica.", "Se analiza qué pasa con la información que compartimos en las tecnologías de la información y la comunicación: dónde queda guardada y quién la puede ver.", "En grupos elaboran tres consejos de uso responsable y los justifican."],
   ci:["Se responde la pregunta del inicio con el esquema de la comunicación.", "Cada estudiante escribe su nombre en código binario."],
   cr:"Identifica los elementos de un sistema de comunicación en un ejemplo.",
   nap:["Circuitos de comunicación", "Relación entre materiales"], fig:["tec149-comunicacion"]},
  {a:["9"], k:/^innovacion tecnologica/, rec:["Fotos de casete, CD, reproductor de MP3 y una aplicación de streaming"],
   f:"En treinta años la música pasó del casete al CD, del CD al MP3 y del MP3 al streaming. Cada cambio dejó negocios, oficios y aparatos en el camino.",
   fu:"situación cotidiana",
   q:"¿Qué tuvo que cambiar en cada salto? ¿Quién ganó y quién perdió con la innovación?",
   og:"Que los estudiantes analicen procesos de innovación tecnológica, distinguiendo invención, innovación y difusión, y sus efectos sociales y económicos.",
   ob:["Distinguir invención, innovación y difusión de una tecnología.", "Analizar la trayectoria de un artefacto a través de sus innovaciones.", "Identificar actores que ganan y pierden con una innovación.", "Proponer una innovación para un problema local y fundamentarla."],
   de:["Con la figura de la innovación, se distinguen invención (la idea nueva), innovación (llega al mercado) y difusión (la usa mucha gente).", "En grupos arman la trayectoria de un artefacto (la música grabada, la fotografía, el teléfono) con sus innovaciones y las fechas aproximadas.", "Se completa un cuadro de actores: quiénes ganaron y quiénes perdieron con cada innovación (disquerías, músicos, plataformas, oyentes).", "Se analiza una innovación local: la cosecha mecánica de la caña o el riego por goteo en los limoneros.", "Cada grupo propone una innovación para un problema de la escuela o del barrio y argumenta por qué sería adoptada."],
   ci:["Cada grupo presenta su propuesta en un minuto.", "Cada estudiante anota la diferencia entre invento e innovación con un ejemplo propio."],
   cr:"Distingue invención, innovación y difusión en un caso.",
   nap:["Decisiones sociotécnicas", "Convergencia de medios"], fig:["tec149-innovacion"]},
  {a:["9"], k:/^impacto socioambiental/, rec:["Fragmentos con las posiciones de la empresa minera, la comunidad y el Estado provincial"],
   f:"Para fabricar la batería de un celular se usa litio, y parte del litio del mundo sale de los salares de la Puna, como el del Hombre Muerto en Catamarca. Extraerlo requiere mucha agua en una zona donde falta.",
   fu:"caso de actualidad del noroeste argentino",
   q:"¿Qué impactos tiene un celular antes de llegar a nuestras manos? ¿Y después de que lo tiramos?",
   og:"Que los estudiantes analicen el impacto socioambiental de los productos tecnológicos a lo largo de su ciclo de vida y propongan alternativas.",
   ob:["Identificar las etapas del ciclo de vida de un producto tecnológico.", "Analizar impactos sociales y ambientales en cada etapa.", "Comparar posiciones de distintos actores sobre una actividad productiva.", "Proponer acciones para reducir el impacto socioambiental."],
   de:["Con la figura del ciclo de vida, se recorren las etapas de un celular: extracción de materiales, fabricación, transporte, uso y descarte.", "En grupos anotan un impacto social y uno ambiental para cada etapa del ciclo.", "Se analiza el caso del litio en la Puna: se leen las posiciones de una empresa minera, de una comunidad originaria y del Estado provincial.", "Cada grupo compara las posiciones y argumenta qué condiciones pondría para la actividad.", "Se proponen acciones concretas para reducir el impacto socioambiental: alargar la vida útil, reparar, reciclar."],
   ci:["Se arma una lista del curso con las acciones posibles.", "Cada estudiante anota cuántos celulares tuvo su familia en los últimos cinco años."],
   cr:"Analiza impactos sociales y ambientales en las etapas del ciclo de vida de un producto.",
   nap:["Decisiones sociotécnicas"], fig:["tec149-ciclo"]},
  {a:["9"], k:/^gestion de residuos tecnologicos/,
   f:"En casi todas las casas hay un cajón con celulares viejos, cargadores y auriculares rotos. Esos aparatos tienen metales valiosos, como el oro y el cobre, y también sustancias tóxicas, como el plomo.",
   fu:"situación cotidiana",
   q:"¿Cuántos aparatos en desuso hay en tu casa? ¿Qué pasa si van a la basura común?",
   og:"Que los estudiantes analicen la gestión de residuos tecnológicos (RAEE) y propongan una campaña de recolección responsable en la escuela.",
   ob:["Identificar los componentes valiosos y peligrosos de los residuos electrónicos.", "Ordenar las estrategias de gestión: reducir, reutilizar, reparar y reciclar.", "Calcular la cantidad de residuos tecnológicos del curso con una encuesta.", "Diseñar una campaña de recolección de residuos tecnológicos."],
   de:["Con la figura de los residuos electrónicos, se identifican los componentes valiosos (oro, cobre, plástico) y los peligrosos (plomo, mercurio, baterías).", "Se ordenan las estrategias de gestión de residuos tecnológicos de mejor a peor: reducir, reutilizar, reparar, reciclar y, al final, disponer.", "Encuesta en el curso: cada estudiante cuenta los aparatos en desuso de su casa y se calcula el total y el promedio.", "En grupos investigan dónde se pueden llevar estos residuos en San Miguel de Tucumán (puntos verdes, cooperativas, programas del municipio).", "Cada grupo diseña una campaña de recolección para la escuela: afiche, lugar, fecha y destino de lo recolectado, y la fundamenta."],
   ci:["Se elige la campaña que se va a hacer y se reparten tareas.", "Cada estudiante anota qué aparato de su casa podría repararse en vez de tirarse."],
   cr:"Diseña una campaña de recolección con un destino seguro para los residuos.",
   nap:["Decisiones sociotécnicas"], fig:["tec149-raee"]},
  {a:["9"], k:/^proyectos de diseno tecnologico/, rec:["Planilla del diagrama de Gantt, una por grupo", "Botellas plásticas, manguera fina y un sensor de humedad para mostrar"],
   f:"La huerta de la escuela se seca cada verano: en las vacaciones no hay nadie para regarla. El curso tiene que diseñar una solución antes de diciembre.",
   fu:"situación escolar para resolver",
   q:"¿Qué tendría que hacer el sistema? ¿Qué tareas hay que hacer y en qué orden para tenerlo a tiempo?",
   og:"Que los estudiantes planifiquen y desarrollen un proyecto de diseño tecnológico con etapas, tareas, recursos y un diagrama de tiempos.",
   ob:["Definir los requisitos de un proyecto de diseño tecnológico.", "Organizar las tareas del proyecto en un diagrama de Gantt.", "Diseñar un sistema de riego automático con sensores y actuadores.", "Evaluar el proyecto con los requisitos definidos."],
   de:["Se definen los requisitos del proyecto de diseño tecnológico: qué tiene que hacer el sistema, con qué presupuesto, qué materiales y para cuándo.", "Con la figura del diagrama de Gantt, cada grupo organiza las tareas (investigar, diseñar, conseguir materiales, construir, probar) en semanas.", "Se diseña el sistema de riego automático: botellas con goteo por gravedad o una bomba con un sensor de humedad que controla la salida de agua.", "Cada grupo dibuja el diagrama de bloques del sistema, con el sensor, el control y el actuador.", "Se comparan los diseños con los requisitos y cada grupo argumenta qué diseño conviene para la huerta."],
   ci:["Se elige el diseño que se va a construir y se asignan responsables en el diagrama de Gantt.", "Cada estudiante anota qué tarea del proyecto le toca y para qué fecha."],
   cr:"Organiza las tareas de un proyecto en un diagrama de tiempos.",
   nap:["Planificación de proyectos", "Sensores, actuadores", "Diseño de controladores"], fig:["tec149-proyecto", "tec149-resolucion"]}
];

/* NAP Educación Artística, Ciclo Básico (Ministerio de Educación de la Nación), resumidos por lenguaje.
   Primer tramo para 1.º y 2.º año; segundo tramo para 3.º. */
const NAP_ART_CB1_149 = [
  ["Artes visuales", [
    "Elementos del lenguaje visual (forma, color, textura, espacio, línea) y su organización en la composición. | lenguaje visual color forma textura linea composicion",
    "Producción de imágenes bidimensionales y tridimensionales con distintos materiales, técnicas y herramientas. | produccion tecnicas bidimensional tridimensional materiales",
    "Lectura de imágenes del entorno y de los medios: encuadre, punto de vista y sentido. | lectura imagenes encuadre medios",
    "Manifestaciones visuales del contexto local, regional y latinoamericano, y su valor patrimonial. | patrimonio regional contexto"]],
  ["Música", [
    "Cualidades del sonido y elementos del lenguaje musical: pulso, ritmo, altura, melodía, textura y forma. | sonido ritmo melodia pulso timbre",
    "Ejecución vocal e instrumental grupal, con concertación y roles. | canto ejecucion instrumentos grupal",
    "Músicas populares, folclóricas y académicas del país y la región en su contexto. | folclore musica popular regional"]],
  ["Teatro", [
    "Elementos del lenguaje teatral: acción, personaje, conflicto, espacio y tiempo. | teatro personaje conflicto accion",
    "Improvisación y juego dramático a partir de consignas, con el cuerpo y la voz. | improvisacion juego dramatico cuerpo voz"]],
  ["Danza", [
    "Movimiento: cuerpo, espacio, tiempo y calidades, en la exploración y la composición coreográfica. | movimiento expresion corporal danza espacio",
    "Danzas folclóricas, populares y urbanas en su contexto social. | danza folclore urbana"]]
];
const NAP_ART_CB2_149 = [
  ["Artes visuales", [
    "Elementos del lenguaje visual en la construcción de sentido, con decisiones compositivas fundamentadas. | lenguaje visual composicion sentido",
    "Producción de imágenes y objetos en proyectos individuales y grupales, con técnicas tradicionales y digitales. | produccion proyecto tecnicas digitales",
    "Lectura de imágenes de los medios y del arte: análisis, interpretación y posición crítica. | lectura critica analisis interpretacion",
    "Manifestaciones artísticas contemporáneas: instalación, performance, arte urbano y arte digital. | contemporaneo instalacion performance urbano"]],
  ["Música", [
    "Cualidades del sonido, organización rítmica, melódica y armónica en obras y arreglos. | ritmo melodia armonia arreglo",
    "Ejecución vocal e instrumental de arreglos grupales y composiciones propias. | ejecucion composicion arreglo"]],
  ["Teatro", [
    "Elementos del lenguaje teatral en la construcción de personajes y escenas con estructura dramática. | teatro personaje estructura dramatica",
    "Improvisación individual y colectiva y producción de escenas breves. | improvisacion escena"]],
  ["Danza", [
    "Movimiento y composición coreográfica grupal con criterios de espacio, tiempo y energía. | coreografia composicion movimiento"]],
  ["Artes audiovisuales", [
    "Lenguaje audiovisual: planos, montaje y sonido en producciones breves. | audiovisual video planos edicion"]]
];

/* Educación Artística: v (cómo se presenta), f (obra o situación), fu (de dónde sale) */
const ART149 = [
  {a:["7"], k:/^lenguaje visual/, rec:["Foto del mural, proyectada o impresa", "Témperas de colores primarios, pinceles y hojas", "Crayones o lápices blandos para el frotado"], v:"Se proyecta una foto de un mural del barrio",
   f:"Un mural de varios metros en una medianera de San Miguel de Tucumán: un lapacho en flor con colores fuertes, líneas gruesas y un fondo liso que deja respirar la figura.",
   fu:"arte urbano de la ciudad",
   q:"¿Qué es lo primero que mira el ojo? ¿Por qué el lapacho se destaca tanto del fondo?",
   og:"Que los estudiantes identifiquen los elementos del lenguaje visual (color, forma, textura, espacio y línea) en imágenes del entorno y los usen en una composición propia.",
   ob:["Identificar color, forma, textura, espacio y línea en una imagen del entorno.", "Distinguir colores primarios, secundarios, cálidos y fríos en el círculo cromático.", "Componer una imagen propia combinando elementos del lenguaje visual con una intención.", "Explicar qué elemento usó para destacar la figura principal."],
   de:["Con la figura del lenguaje visual, se recorren los elementos (punto, línea, forma, color, textura y espacio) y se señalan en el mural del inicio.", "Con el círculo cromático, se distinguen colores primarios y secundarios, cálidos y fríos, y se prueban mezclas con témperas.", "Cada estudiante busca en el aula o en el patio una textura y la registra por frotado con lápiz o crayón.", "Cada estudiante compone una imagen sobre un árbol o un lugar del barrio y elige qué elemento del lenguaje visual va a destacar: el color, la línea o el contraste de formas.", "En parejas se comparan las composiciones y cada uno explica qué decisión tomó para que la figura principal se destaque."],
   ci:["Se arma una muestra breve en el pizarrón y se responde la pregunta del inicio.", "Cada estudiante anota qué color o qué línea usaría para expresar calma y cuál para expresar alegría."],
   cr:"Usa con intención al menos dos elementos del lenguaje visual en su composición.",
   nap:["Elementos del lenguaje visual", "Producción de imágenes"], fig:["art149-visual", "art149-color"]},
  {a:["7"], k:/^tecnicas bidimensionales/, rec:["Revistas, tijeras y plasticola para el collage", "Arcilla, cartón y materiales reciclables para el modelado o el ensamblado"], v:"Se muestran dos trabajos sobre el mismo tema",
   f:"Dos estudiantes del año pasado representaron un colibrí: una lo hizo con un collage plano de revistas; el otro lo armó con alambre y papel maché y se puede mirar desde todos los lados.",
   fu:"producciones de estudiantes",
   q:"¿Qué cambia entre una obra que se mira de frente y otra que se puede rodear? ¿Qué materiales necesita cada una?",
   og:"Que los estudiantes experimenten técnicas bidimensionales y tridimensionales, distinguiendo sus materiales, herramientas y modos de mirar.",
   ob:["Distinguir una obra bidimensional de una tridimensional.", "Experimentar al menos una técnica bidimensional y una tridimensional.", "Seleccionar materiales y herramientas adecuados a cada técnica.", "Comparar el resultado de un mismo motivo en dos y tres dimensiones."],
   de:["Con la figura de las técnicas, se distinguen las bidimensionales (dibujo, pintura, collage, grabado) y las tridimensionales (modelado, ensamblado, construcción).", "Se presenta el material de cada técnica y se acuerdan normas de uso de herramientas: tijeras, cúter con la profesora, pegamento.", "Cada estudiante elige un motivo (un animal o un objeto de su casa) y lo resuelve con collage como técnica bidimensional.", "Después resuelve el mismo motivo con una técnica tridimensional: modelado con arcilla o ensamblado de cartón y materiales reciclables.", "En grupos se comparan las dos versiones y se argumenta cuál comunica mejor el motivo y por qué."],
   ci:["Se ubican las obras en dos mesas, una para cada técnica, y se recorren.", "Cada estudiante anota qué técnica le resultó más difícil y qué haría distinto."],
   cr:"Distingue y aplica una técnica bidimensional y una tridimensional.",
   nap:["Producción de imágenes", "Elementos del lenguaje visual"], fig:["art149-tecnicas"]},
  {a:["7"], k:/^produccion artistica y patrimonio/, rec:["Fotos de urnas santamarianas, una por grupo", "Hojas, lápices y témperas, o arcilla para la guarda"], v:"Se muestran fotos de piezas del noroeste",
   f:"Las urnas santamarianas, de cerámica pintada, tienen más de 500 años y llevan dibujos de rostros, serpientes y suris. Hoy esos mismos dibujos aparecen en remeras, tatuajes y logos de la provincia.",
   fu:"patrimonio arqueológico de los Valles Calchaquíes",
   q:"¿Por qué un dibujo de hace 500 años sigue apareciendo hoy? ¿De quién es ese patrimonio?",
   og:"Que los estudiantes identifiquen manifestaciones del patrimonio cultural de la región y elaboren una producción artística propia que dialogue con ellas.",
   ob:["Identificar manifestaciones del patrimonio cultural material e inmaterial de la región.", "Describir los motivos y las técnicas de la cerámica santamariana.", "Elaborar una producción artística propia inspirada en motivos del patrimonio.", "Distinguir inspirarse en un patrimonio de copiarlo sin nombrar su origen."],
   de:["Con la figura del patrimonio cultural, se distinguen el material (urnas, menhires, iglesias) y el inmaterial (coplas, chacarera, tejidos, fiestas).", "Se observan fotos de urnas santamarianas y se describen sus motivos: rostros, serpientes, suris, guardas geométricas y simetría.", "Cada estudiante elige un motivo, lo dibuja y lo transforma en un diseño propio (cambia el color, la escala o lo combina con algo actual).", "La producción artística se resuelve en una guarda sobre papel o en una pieza de arcilla, y lleva un rótulo con el motivo de origen.", "Debate breve: ¿está bien usar estos dibujos en una remera que se vende? Cada grupo argumenta con lo que vio."],
   ci:["Se arma una guarda colectiva con todos los diseños y se cuelga en el aula.", "Cada estudiante pregunta en su casa por una copla, una comida o una fiesta que la familia considera patrimonio y la anota."],
   cr:"Elabora una producción propia que nombra el patrimonio en el que se inspira.",
   nap:["Manifestaciones visuales del contexto", "Producción de imágenes"], fig:["art149-patrimonio"]},
  {a:["7"], k:/^elementos basicos del lenguaje musical/, rec:[], v:"Se escucha un fragmento de una chacarera",
   f:"«Chacarera de un triste» se escucha en guitarra, bombo y voz. Cuando entra el bombo, todos empiezan a mover el pie sin que nadie lo pida.",
   fu:"música folclórica del noroeste",
   q:"¿Qué hace que el pie se mueva solo? ¿Qué instrumentos reconocés y qué hace cada uno?",
   og:"Que los estudiantes reconozcan los elementos básicos del lenguaje musical (sonido, pulso, ritmo, altura, intensidad y timbre) a través de la escucha y la ejecución grupal.",
   ob:["Distinguir las cualidades del sonido: altura, duración, intensidad y timbre.", "Marcar el pulso de una canción y diferenciarlo del ritmo.", "Ejecutar en grupo un patrón rítmico con percusión corporal.", "Describir con vocabulario musical lo que se escucha en un fragmento."],
   de:["Con la figura de las cualidades del sonido, se presentan altura (grave y agudo), duración (largo y corto), intensidad (fuerte y suave) y timbre (quién suena).", "Se escucha otra vez la chacarera: el curso marca el pulso con el pie y después el ritmo del bombo con las palmas, y se distinguen los dos.", "En grupos se ejecuta un patrón rítmico con percusión corporal (palmas, muslos, pies) y se combinan dos patrones a la vez.", "Juego de escucha: con los ojos cerrados, se identifican sonidos del aula y se describen con las cualidades del sonido.", "Cada grupo describe el fragmento con los elementos básicos del lenguaje musical y compara su descripción con la de otro grupo."],
   ci:["Se ejecuta en ronda el patrón rítmico más logrado.", "Cada estudiante elige una canción que escucha y anota su instrumento con el timbre más reconocible."],
   cr:"Distingue pulso y ritmo y sostiene un patrón rítmico en grupo.",
   nap:["Cualidades del sonido", "Ejecución vocal e instrumental"], fig:["art149-sonido"]},
  {a:["8"], k:/^produccion y lectura critica de imagenes/, rec:["Dos publicidades de la misma zapatilla, impresas o proyectadas"], v:"Se proyectan dos publicidades",
   f:"Dos publicidades de la misma zapatilla: en una, un jugador famoso desde abajo, con luz dramática; en la otra, una chica en una vereda de barrio, tomada a la altura de los ojos.",
   fu:"publicidades gráficas actuales",
   q:"¿Quién parece más poderoso? ¿Por qué? ¿Qué decidió el fotógrafo en cada caso?",
   og:"Que los estudiantes realicen una lectura crítica de imágenes de los medios, reconociendo encuadres, ángulos y recursos, y produzcan imágenes con intención.",
   ob:["Identificar plano, ángulo, encuadre y luz en imágenes de los medios.", "Explicar el efecto de sentido que produce cada recurso visual.", "Producir una serie de imágenes con intención usando esos recursos.", "Argumentar qué mensaje transmite una publicidad más allá del producto."],
   de:["Con la figura de los planos y ángulos, se presentan plano general, medio y primer plano, y ángulo normal, picado y contrapicado.", "Se hace la lectura crítica de las dos publicidades: qué plano, qué ángulo, qué luz y qué efecto de sentido produce cada decisión.", "En parejas, con el celular o con dibujos, se produce una serie de tres imágenes de un mismo objeto: una para que parezca poderoso, otra frágil y otra cotidiana.", "Se comparan las producciones y cada pareja explica qué recurso usó en cada imagen.", "Debate: ¿qué nos vende una publicidad además del producto? Cada grupo argumenta con ejemplos de las imágenes vistas."],
   ci:["Se responde la pregunta del inicio con el vocabulario trabajado.", "Cada estudiante trae una imagen de una red social y anota su plano y su ángulo."],
   cr:"Explica el efecto de sentido del plano y el ángulo en una imagen.",
   nap:["Lectura de imágenes", "Producción de imágenes"], fig:["art149-planos"]},
  {a:["8"], k:/^volumen y tridimensionalidad/, rec:["Cuatro fotos de la estatua de la Libertad desde distintas esquinas", "Cartón, alambre, papel y cinta para la pieza tridimensional"], v:"Se proyecta una foto de una escultura de la plaza",
   f:"La estatua de la Libertad de Lola Mora, en la Plaza Independencia, se mira distinto desde cada esquina. Lola Mora la hizo en mármol hace más de cien años, en Roma, y llegó en barco.",
   fu:"patrimonio escultórico de San Miguel de Tucumán",
   q:"¿Por qué una escultura cambia según desde dónde la mires? ¿Cómo se sostiene en pie?",
   og:"Que los estudiantes exploren el volumen y la tridimensionalidad en la escultura, distinguiendo los procedimientos de modelar, tallar y construir.",
   ob:["Distinguir los procedimientos escultóricos: modelado, tallado y construcción.", "Identificar volumen, peso visual, equilibrio y puntos de vista en una escultura.", "Construir una pieza tridimensional que se sostenga en equilibrio.", "Explicar cómo resolvió el equilibrio de su pieza."],
   de:["Con la figura del volumen, se distinguen modelado (agregar), tallado (sacar) y construcción (ensamblar), y se ubican en ejemplos.", "Se observa la escultura de Lola Mora desde cuatro fotos tomadas en distintas esquinas y se describen el volumen, el peso visual y los puntos de vista.", "En grupos construyen una pieza tridimensional con cartón encastrado o alambre y papel, que se pueda rodear y se sostenga en equilibrio.", "Se prueban las piezas: se las gira, se observa desde todos los lados y se corrigen las que se caen.", "Cada grupo explica cómo resolvió el equilibrio y compara su procedimiento con el de otro grupo."],
   ci:["Se hace una ronda alrededor de las piezas para mirarlas desde distintos lados.", "Cada estudiante anota una escultura de su ciudad y en qué lugar está."],
   cr:"Construye una pieza tridimensional en equilibrio pensada para mirarse desde varios lados.",
   nap:["Producción de imágenes", "Manifestaciones visuales del contexto"], fig:["art149-volumen"]},
  {a:["8"], k:/^ritmo, melodia, armonia y timbre/, rec:["Guitarra o teclado, si hay en la escuela"], v:"Se escucha una canción en dos versiones",
   f:"«Zamba para no morir» en la voz de Mercedes Sosa, cantante tucumana, y en una versión instrumental con guitarra eléctrica. La melodía es la misma; el timbre cambia por completo.",
   fu:"música popular argentina",
   q:"¿Es la misma canción? ¿Qué se mantiene y qué cambió?",
   og:"Que los estudiantes distingan ritmo, melodía, armonía y timbre en canciones conocidas y los apliquen en una ejecución o un arreglo grupal.",
   ob:["Distinguir ritmo, melodía, armonía y timbre en una canción.", "Representar una melodía con un dibujo de alturas.", "Ejecutar un arreglo grupal que combine ritmo y melodía.", "Comparar dos versiones de una canción usando vocabulario musical."],
   de:["Con la figura de los elementos de la música, se definen ritmo (duraciones), melodía (sucesión de alturas), armonía (sonidos simultáneos, acordes) y timbre (color del sonido).", "Se escuchan las dos versiones y se completa un cuadro: qué se mantiene (melodía, ritmo de zamba) y qué cambia (timbre, armonía, tempo).", "Cada estudiante representa la melodía del estribillo con un dibujo de alturas: subir, bajar, repetir.", "En grupos preparan un arreglo grupal de un fragmento: unos cantan la melodía, otros marcan el ritmo con percusión y otros sostienen un acorde con la voz o la guitarra.", "Cada grupo presenta su arreglo y el curso compara las versiones con los cuatro elementos."],
   ci:["Se ejecuta el arreglo más logrado entre todos.", "Cada estudiante busca otra canción con dos versiones distintas y anota qué elemento cambia."],
   cr:"Distingue ritmo, melodía, armonía y timbre al comparar dos versiones.",
   nap:["Cualidades del sonido", "Ejecución vocal e instrumental"], fig:["art149-musica"]},
  {a:["8"], k:/^expresion corporal y teatral/, rec:["Espacio libre: el aula con los bancos corridos o el patio"], v:"Se propone un juego de calentamiento",
   f:"Sin decir una palabra, una persona entra al aula, se sienta, mira el reloj, golpea la mesa con los dedos y suspira. Todos entienden que espera a alguien que llega tarde.",
   fu:"situación de juego teatral",
   q:"¿Cómo nos dimos cuenta sin que hablara? ¿Qué partes del cuerpo «contaron» la historia?",
   og:"Que los estudiantes exploren la expresión corporal y teatral, usando el cuerpo, el gesto, la voz y el espacio para comunicar acciones y emociones.",
   ob:["Usar el cuerpo, el gesto y la mirada para comunicar una acción sin palabras.", "Explorar niveles, direcciones y velocidades en el espacio.", "Componer en grupo una escena breve sin texto con inicio, conflicto y final.", "Describir qué recursos expresivos usó un compañero en su escena."],
   de:["Calentamiento: caminatas por el espacio con cambios de velocidad, niveles (alto, medio, bajo) y direcciones, siguiendo consignas.", "Con la figura de la expresión corporal, se presentan cuerpo, gesto, mirada, voz y espacio como recursos expresivos.", "Juego del espejo en parejas: uno propone movimientos y el otro los imita, y después se invierten los roles.", "En grupos componen una escena breve sin texto (una espera, una pérdida, un encuentro) con inicio, conflicto y final.", "Cada grupo muestra su escena; el público describe qué recursos expresivos vio y argumenta qué momento comunicó mejor."],
   ci:["Ronda de cierre: cada uno dice con una palabra cómo se sintió.", "Cada estudiante anota un gesto que use su familia y lo que significa."],
   cr:"Comunica una acción y una emoción con el cuerpo, sin palabras.",
   nap:["Elementos del lenguaje teatral", "Movimiento"], fig:["art149-teatro"]},
  {a:["9"], k:/^esteticas contemporaneas/, rec:["Fotos de una pintura clásica y de la obra de la banana", "Hojas para el boceto de la instalación"], v:"Se muestra una obra sorprendente",
   f:"En 2019 una banana pegada con cinta a una pared se vendió como obra de arte en miles de dólares. Un visitante se la comió delante de todos, y la obra se repuso con otra banana.",
   fu:"noticia del mundo del arte contemporáneo",
   q:"¿Eso es arte? ¿Qué hace falta para que algo lo sea?",
   og:"Que los estudiantes analicen estéticas contemporáneas (instalación, performance, arte urbano, arte digital) y debatan qué hace que algo sea considerado arte.",
   ob:["Distinguir instalación, performance, arte urbano y arte digital con ejemplos.", "Analizar el papel de la idea, el espacio y el público en el arte contemporáneo.", "Argumentar una posición sobre qué hace que algo sea arte.", "Diseñar una pequeña instalación o intervención en el espacio escolar."],
   de:["Con la figura de las estéticas contemporáneas, se presentan instalación, performance, arte urbano y arte digital, con un ejemplo de cada una.", "Se comparan una pintura clásica y la obra de la banana: qué importa más en cada una, la técnica o la idea, y qué papel juega el público.", "Debate en grupos: ¿eso es arte? Cada grupo argumenta su posición con al menos dos razones.", "En grupos diseñan una instalación efímera para un rincón de la escuela: qué idea quieren provocar, qué materiales usan y cómo participa el público.", "Cada grupo presenta su boceto y lo explica."],
   ci:["Se elige una propuesta para montarla en la clase siguiente.", "Cada estudiante anota una obra o intervención que haya visto en la calle o en internet."],
   cr:"Argumenta una posición sobre el arte contemporáneo con razones.",
   nap:["Manifestaciones artísticas contemporáneas", "Producción de imágenes"], fig:["art149-contemporaneo"]},
  {a:["9"], k:/^analisis critico del arte/, rec:["Reproducción de «Manifestación» de Antonio Berni, proyectada o impresa"], v:"Se proyecta una pintura argentina",
   f:"«Manifestación», de Antonio Berni (1934): una multitud de rostros apretados levanta un cartel que pide pan y trabajo. Cada cara es distinta y muchas miran al espectador.",
   fu:"pintura argentina del siglo XX",
   q:"¿Qué ves primero? ¿Qué te parece que está pidiendo esa gente?",
   og:"Que los estudiantes realicen un análisis crítico del arte siguiendo cuatro pasos: describir, analizar, interpretar y valorar con fundamentos.",
   ob:["Describir una obra sin opinar: qué hay, cómo está hecha.", "Analizar la composición, el color y los recursos de la obra.", "Interpretar el sentido de la obra en relación con su contexto.", "Escribir una crítica breve que fundamente una valoración."],
   de:["Con la figura del análisis crítico, se presentan los cuatro pasos: describir, analizar, interpretar y valorar.", "En grupos describen la obra de Berni sin opinar: personajes, cartel, fondo, colores.", "Se analiza la composición (la multitud que llena el cuadro, las miradas al frente) y se busca el contexto: la crisis de los años treinta y el desempleo.", "Cada grupo interpreta qué quiso decir el artista y compara su interpretación con la de otro grupo.", "Cada estudiante escribe una crítica breve de cinco oraciones que termine con una valoración fundamentada."],
   ci:["Se leen dos críticas y se revisa si cumplen los cuatro pasos.", "Cada estudiante anota una situación de hoy que podría pintarse como la «Manifestación»."],
   cr:"Escribe una crítica que describe, analiza, interpreta y valora con fundamentos.",
   nap:["Lectura de imágenes"], fig:["art149-critica"]},
  {a:["9"], k:/^produccion audiovisual y artistica/, rec:["Aplicación gratuita de edición de video", "Planilla del guion técnico"], v:"Se proyecta un video vertical",
   f:"Un video de 30 segundos de una red social cuenta una historia completa: un chico pierde el colectivo, corre, lo alcanza y descubre que era el equivocado. Tiene seis planos y una canción.",
   fu:"video breve de redes sociales",
   q:"¿Cómo se cuenta una historia en 30 segundos? ¿Cuántos planos hay y por qué cambian?",
   og:"Que los estudiantes realicen una producción audiovisual breve recorriendo las etapas de guion, rodaje y edición.",
   ob:["Distinguir las etapas de una producción audiovisual: preproducción, rodaje y posproducción.", "Escribir un guion técnico breve con planos numerados.", "Filmar y editar un video de 30 a 60 segundos en grupo.", "Explicar las decisiones de planos y sonido tomadas en el video."],
   de:["Con la figura de la producción audiovisual, se recorren las etapas: idea, guion, guion técnico, rodaje, edición y difusión.", "Se cuentan los planos del video del inicio y se anota qué tipo de plano es cada uno y qué aporta a la historia.", "En grupos escriben un guion técnico de una historia de 30 a 60 segundos sin diálogos, con seis planos numerados.", "Filman los planos con un celular por grupo y los editan con una aplicación gratuita, cuidando no mostrar a personas que no dieron permiso.", "Cada grupo presenta su video y explica qué decisiones tomó en la producción artística: planos, música y ritmo de edición."],
   ci:["Se proyectan los videos y el curso comenta un acierto de cada uno.", "Cada estudiante anota qué etapa le costó más y por qué."],
   cr:"Produce un video breve siguiendo un guion técnico con planos.",
   nap:["Lenguaje audiovisual", "Producción de imágenes"], fig:["art149-audiovisual", "art149-planos"]},
  {a:["9"], k:/^teatro, improvisacion/, rec:["Tarjetas de personaje, lugar y conflicto", "Ficha del personaje"], v:"Se juega una improvisación",
   f:"Dos voluntarios reciben una tarjeta: «Una abuela y su nieto en la cola del banco; el cajero automático no anda». Sin preparar nada, en un minuto ya hay risas y un conflicto.",
   fu:"juego de improvisación teatral",
   q:"¿Por qué funcionó la escena? ¿Qué tenía cada personaje para que lo creyéramos?",
   og:"Que los estudiantes exploren el teatro a través de la improvisación y la construcción de personajes, usando la estructura dramática.",
   ob:["Identificar los elementos de la estructura dramática: personaje, conflicto, acción, espacio y tiempo.", "Construir un personaje con objetivo, forma de moverse y forma de hablar.", "Improvisar una escena con un conflicto claro aceptando las propuestas del compañero.", "Explicar qué elementos hicieron creíble a un personaje."],
   de:["Con la figura de la estructura dramática, se presentan personaje, conflicto, acción, espacio y tiempo, y se reconocen en la escena del inicio.", "Juego de improvisación «Sí, y además»: en parejas se construye una historia aceptando siempre la propuesta del otro.", "Cada estudiante construye un personaje: qué quiere, cómo camina, cómo habla y qué objeto lleva.", "En grupos de tres improvisan escenas a partir de tarjetas de personaje, lugar y conflicto.", "El público explica qué elementos hicieron creíble a cada personaje y compara dos escenas."],
   ci:["Se repite la escena más lograda con un cambio de conflicto propuesto por el público.", "Cada estudiante completa la ficha de su personaje para la próxima clase."],
   cr:"Construye un personaje con objetivo, cuerpo y voz propios en una improvisación.",
   nap:["Elementos del lenguaje teatral", "Improvisación"], fig:["art149-teatro"]},
  {a:["10"], k:/^lenguajes artisticos contemporaneos/, rec:["Imágenes o fragmentos de tres obras contemporáneas", "Fichas con las tres posiciones sobre la autoría"], v:"Se muestra una obra hecha con inteligencia artificial",
   f:"En 2022 una imagen generada con inteligencia artificial ganó un concurso de arte digital en Estados Unidos. Su autor escribió las instrucciones; no pintó ningún trazo. Hubo artistas que protestaron.",
   fu:"noticia de actualidad",
   q:"¿Quién es el autor de esa imagen? ¿Qué cambia en el arte cuando una máquina produce imágenes?",
   og:"Que los estudiantes analicen los lenguajes artísticos contemporáneos, sus cruces entre disciplinas y su relación con las tecnologías actuales.",
   ob:["Identificar cruces entre lenguajes artísticos en obras contemporáneas.", "Analizar el papel de la tecnología digital en la producción artística actual.", "Argumentar una posición sobre la autoría en obras hechas con inteligencia artificial.", "Producir una pieza breve que combine dos lenguajes artísticos."],
   de:["Con la figura de los lenguajes artísticos contemporáneos, se presentan los cruces: videoarte, performance con música, instalación sonora, arte digital.", "Se analizan tres obras contemporáneas y se anota qué lenguajes combina cada una.", "Debate sobre la autoría: cada grupo lee una posición (el autor de las instrucciones, la empresa del programa, los artistas cuyas obras entrenaron al programa) y argumenta.", "En grupos producen una pieza breve que combine dos lenguajes: poesía y video, danza y sonido, imagen y voz.", "Cada grupo presenta la pieza y explica por qué eligió esos lenguajes."],
   ci:["Se responde la pregunta del inicio con las posiciones del debate.", "Cada estudiante anota una obra contemporánea que combine lenguajes y que haya visto en redes."],
   cr:"Argumenta una posición sobre la autoría con razones y ejemplos.",
   nap:["Interpretación crítica", "Tecnologías digitales"], fig:["art149-contemporaneo"]},
  {a:["10"], k:/^produccion artistica y contexto/, rec:["Reproducción de «El Guernica» y fotos de murales actuales que lo citan"], v:"Se proyectan dos obras con su fecha",
   f:"«El Guernica» de Picasso se pintó en 1937, semanas después del bombardeo de un pueblo vasco. Ochenta años después, sus figuras aparecen en murales sobre guerras actuales.",
   fu:"historia del arte",
   q:"¿Se puede entender una obra sin saber cuándo y dónde se hizo? ¿Por qué se sigue usando hoy?",
   og:"Que los estudiantes analicen la relación entre la producción artística y su contexto histórico, social y político, y produzcan una obra sobre un tema de su propio contexto.",
   ob:["Relacionar una obra con el contexto histórico y social en que se produjo.", "Identificar cómo una obra se resignifica en otro contexto.", "Producir una obra sobre una problemática de su propio contexto.", "Fundamentar las decisiones de su producción con referencia al contexto."],
   de:["Con la figura del contexto, se relacionan obra, autor, época, lugar y público.", "Se analiza «El Guernica»: qué pasó, qué figuras usa Picasso y qué sienten; después se ven murales actuales que lo citan.", "En grupos eligen una problemática de su propio contexto (el barrio, la escuela, el país) para una producción artística.", "Cada grupo produce una obra en el lenguaje que elija (afiche, collage, canción, escena) y escribe un texto que la fundamenta con referencia al contexto.", "Se comparan las obras y se argumenta cuál comunica con más fuerza su problemática."],
   ci:["Se arma una muestra de las obras con sus textos.", "Cada estudiante anota qué obra de hoy podría estudiarse dentro de cincuenta años y por qué."],
   cr:"Relaciona una obra con su contexto y fundamenta su producción en el propio.",
   nap:["Interpretación crítica", "Producciones grupales"], fig:["art149-contexto"]},
  {a:["10"], k:/^arte y cultura local/, rec:["Guía de preguntas para la entrevista"], v:"Se escucha y se mira un video corto",
   f:"En la Fiesta Nacional del Queso de Tafí del Valle y en las peñas de la provincia conviven la zamba, la chacarera, el cuarteto y el reggaetón. Las mismas plazas tienen murales y artesanos.",
   fu:"fiestas y peñas de Tucumán",
   q:"¿Qué es la cultura local? ¿El cuarteto y el reggaetón también son parte de ella?",
   og:"Que los estudiantes investiguen el arte y la cultura local en sus distintas expresiones y elaboren un registro y una producción sobre ellas.",
   ob:["Identificar expresiones de la cultura local en distintos lenguajes artísticos.", "Investigar a un artista o una expresión local con una entrevista o fuentes.", "Debatir qué expresiones forman parte de la cultura local con argumentos.", "Producir un registro (afiche, programa de radio o video) sobre una expresión local."],
   de:["Con la figura de la cultura local, se ubican expresiones de la provincia: música, artes visuales, danza, artesanías, fiestas.", "Debate: ¿qué cuenta como cultura local? Cada grupo argumenta si incluye solo lo tradicional o también lo actual, con ejemplos.", "En grupos eligen un artista o una expresión local (un muralista, un luthier, una peña, una tejedora) y preparan preguntas para una entrevista.", "Hacen la entrevista o reúnen fuentes, con permiso de la persona para registrar su voz o su imagen.", "Cada grupo produce un registro breve sobre arte y cultura local: un afiche, un programa de radio de tres minutos o un video."],
   ci:["Se presentan los avances y se arma una cartelera del curso con las expresiones investigadas.", "Cada estudiante anota una expresión de la cultura local que no conocía."],
   cr:"Investiga y presenta una expresión del arte local con fuentes o entrevista.",
   nap:["Producciones grupales", "Prácticas y funciones sociales de la música"], fig:["art149-patrimonio"]},
  {a:["11"], k:/^proyecto de produccion artistica grupal/, rec:["Cartulina para el cronograma"], v:"Se presenta un desafío",
   f:"El centro cultural del barrio ofrece una pared y una tarde para que el curso presente una obra a fin de año. Hay que decidir qué, cómo y quién hace cada cosa.",
   fu:"situación para el curso",
   q:"¿Qué obra podríamos hacer entre todos? ¿Qué tareas hay que repartir?",
   og:"Que los estudiantes planifiquen y lleven adelante un proyecto de producción artística grupal, con etapas, roles y un cronograma.",
   ob:["Definir la idea, el lenguaje y el público de un proyecto de producción artística grupal.", "Organizar roles y tareas en un cronograma.", "Producir bocetos y pruebas para la obra del grupo.", "Fundamentar las decisiones del proyecto ante el curso."],
   de:["Con la figura del proyecto artístico, se recorren las etapas: idea, investigación, bocetos, producción, montaje y presentación.", "Lluvia de ideas para el proyecto de producción artística grupal: tema, lenguaje (mural, obra de teatro, concierto, muestra) y público.", "Se elige una propuesta por votación fundamentada: cada grupo argumenta a favor de una idea en dos minutos.", "Se organizan roles (dirección, producción, diseño, difusión, registro) y se arma un cronograma de tareas hasta la presentación.", "Cada grupo de rol presenta sus primeros bocetos o pruebas y el curso los compara con la idea elegida."],
   ci:["Se deja en una cartulina el cronograma con responsables.", "Cada estudiante anota su rol y su primera tarea."],
   cr:"Cumple su rol y sus tareas dentro del cronograma del proyecto.",
   nap:["Producciones grupales", "Proyectos visuales"], fig:["art149-proyecto"]},
  {a:["11"], k:/^arte, tecnologia y medios digitales/, rec:["Aplicación gratuita de edición de imagen, sonido o animación", "Bancos de imágenes y sonidos con licencia libre"], v:"Se muestra un filtro de una red social",
   f:"Un filtro de una red social convierte cualquier cara en una pintura al óleo en un segundo. En pocas semanas lo usaron millones de personas.",
   fu:"situación de las redes sociales",
   q:"¿El filtro es arte? ¿Quién es el artista: el que lo programó o el que lo usa?",
   og:"Que los estudiantes analicen la relación entre arte, tecnología y medios digitales y produzcan una pieza con herramientas digitales.",
   ob:["Identificar herramientas digitales de producción artística: edición de imagen, sonido, video y animación.", "Analizar cómo cambian la producción y la circulación del arte en los medios digitales.", "Producir una pieza digital breve con una aplicación gratuita.", "Argumentar sobre derechos de autor y uso de imágenes ajenas en internet."],
   de:["Con la figura del arte digital, se recorren herramientas de imagen, sonido, video y animación, y los espacios de circulación (redes, plataformas, museos virtuales).", "Se analiza cómo cambia la circulación: una obra en un museo y la misma obra en una red social; quién la ve, cuánto tiempo, con qué comentarios.", "En parejas producen una pieza digital breve (un gif, un collage digital, un loop sonoro o una animación cuadro a cuadro) con una aplicación gratuita.", "Se revisan las licencias de las imágenes y sonidos usados y se nombran las fuentes.", "Debate: ¿se puede usar cualquier imagen de internet en una obra? Cada pareja argumenta con su propio caso."],
   ci:["Se comparten las piezas en una carpeta del curso.", "Cada estudiante anota qué aplicación usaría para su próxima pieza y para qué."],
   cr:"Produce una pieza digital nombrando las fuentes y licencias que usó.",
   nap:["Tecnologías digitales", "Lenguaje audiovisual"], fig:["art149-digital"]},
  {a:["11"], k:/^patrimonio cultural del noa/, rec:["Mapa del NOA", "Fotos de los menhires y de otros bienes del patrimonio"], v:"Se proyecta una foto de los menhires",
   f:"Los menhires de Tafí del Valle son piedras talladas de hasta tres metros, de unos 2000 años de antigüedad. Durante décadas se movieron de lugar y algunos se dañaron; hoy están en un parque.",
   fu:"patrimonio arqueológico de Tucumán",
   q:"¿Quién decide qué se conserva y dónde? ¿Estuvo bien moverlos?",
   og:"Que los estudiantes analicen el patrimonio cultural del NOA, material e inmaterial, y los debates sobre su conservación y su uso.",
   ob:["Identificar bienes del patrimonio cultural material e inmaterial del NOA.", "Analizar un caso de conservación del patrimonio y las posiciones de distintos actores.", "Argumentar una propuesta sobre el cuidado de un bien patrimonial.", "Producir una pieza de difusión sobre un bien del patrimonio del NOA."],
   de:["Con la figura del patrimonio, se ubican en el mapa del NOA bienes materiales (menhires, Quilmes, Quebrada de Humahuaca, iglesias de los valles) e inmateriales (coplas, carnaval, Pachamama, tejidos).", "Se analiza el caso de los menhires: por qué se trasladaron, qué dicen las comunidades originarias, los arqueólogos y los vecinos.", "En grupos debaten quién debe decidir sobre el patrimonio cultural y argumentan una propuesta de cuidado.", "Cada grupo elige un bien del patrimonio del NOA y produce una pieza de difusión (afiche, video corto o audio) para turistas o para la escuela.", "Se comparan las piezas y se revisa que nombren el origen y la comunidad de cada bien."],
   ci:["Se arma un mapa colectivo del patrimonio con las piezas.", "Cada estudiante anota un bien patrimonial de su localidad."],
   cr:"Argumenta una propuesta de cuidado de un bien patrimonial nombrando a su comunidad.",
   nap:["Producciones grupales", "Proyectos visuales"], fig:["art149-patrimonio"]},
  {a:["12"], k:/^produccion artistica con proyeccion comunitaria/, rec:["Fotos de murales comunitarios", "Planilla para registrar las respuestas de la encuesta"], v:"Se proyecta una foto de un mural comunitario",
   f:"En un barrio de la ciudad, vecinos, chicos y artistas pintaron juntos un mural en la pared de la plaza. Antes había grafitis y basura; ahora es el lugar donde se sacan fotos.",
   fu:"experiencia de arte comunitario",
   q:"¿Qué cambió en la plaza además de la pared? ¿Quién es el autor de un mural comunitario?",
   og:"Que los estudiantes diseñen una producción artística con proyección comunitaria, a partir de una necesidad del barrio y con participación de vecinos.",
   ob:["Identificar experiencias de arte comunitario y sus efectos en el espacio público.", "Relevar con una encuesta qué espera la comunidad de una intervención artística.", "Diseñar una producción artística comunitaria con un plan de participación.", "Fundamentar el proyecto ante una institución del barrio."],
   de:["Con la figura del arte comunitario, se presentan las etapas: diagnóstico del barrio, convocatoria, diseño participativo, producción y celebración.", "Se analizan experiencias de murales, coros o teatro comunitario y qué cambió en cada lugar.", "En grupos preparan una encuesta breve para vecinos: qué lugar del barrio mejorarían y qué les gustaría ver.", "Con las respuestas, cada grupo diseña una producción artística con proyección comunitaria: boceto, materiales, lugar y cómo participan los vecinos.", "Cada grupo escribe una nota para el centro vecinal o la escuela que fundamenta su proyecto y la compara con la de otro grupo."],
   ci:["Se elige un proyecto para presentar a la institución.", "Cada estudiante anota con qué vecino o institución podría hablar para el proyecto."],
   cr:"Diseña una producción comunitaria a partir de las respuestas de los vecinos.",
   nap:["Proyectos visuales", "Producciones grupales"], fig:["art149-proyecto"]},
  {a:["12"], k:/^circuitos de circulacion del arte/, rec:["Información de espacios de circulación de la provincia"], v:"Se presenta un recorrido",
   f:"Una banda de San Miguel de Tucumán grabó su primer tema en una habitación, lo subió a una plataforma y llegó a tocar en un festival. Antes, la única forma era que una discográfica la descubriera.",
   fu:"situación de la escena musical actual",
   q:"¿Cómo llega una obra desde el artista hasta el público? ¿Quién gana dinero en cada paso?",
   og:"Que los estudiantes analicen los circuitos de circulación del arte, sus actores e instituciones, y planifiquen la difusión de una producción propia.",
   ob:["Identificar los actores de los circuitos de circulación del arte: artistas, mediadores, instituciones y público.", "Comparar circuitos tradicionales y digitales de circulación.", "Analizar quién accede y quién queda afuera de cada circuito.", "Planificar la difusión de una producción del curso."],
   de:["Con la figura del circuito del arte, se recorren los actores: artista, obra, mediadores (galerías, sellos, curadores, plataformas), espacios y público.", "Se comparan circuitos tradicionales y digitales: museo, teatro, sello de discos y radio frente a plataformas, redes y autogestión.", "Se analiza en grupos quién accede y quién queda afuera: costos, distancia, conectividad, algoritmos.", "Cada grupo investiga un espacio de circulación de la provincia (un museo, un teatro, una sala independiente, una feria) y lo presenta.", "Cada grupo planifica la difusión de una producción del curso: dónde, para quién, con qué recursos y argumenta su elección."],
   ci:["Se arma una cartelera con los espacios de circulación de la provincia.", "Cada estudiante anota un artista local que sigue y por qué medio lo conoció."],
   cr:"Compara circuitos de circulación y planifica la difusión de una obra.",
   nap:["Interpretación crítica", "Tecnologías digitales"], fig:["art149-circuito"]},
  {a:["12"], k:/^critica y analisis de obras/, rec:["Las dos críticas del mismo estreno"], v:"Se leen dos críticas del mismo estreno",
   f:"Una película argentina reciente recibió, la misma semana, una crítica entusiasta en una revista y una muy negativa en un canal de reseñas con millones de seguidores.",
   fu:"situación de los medios actuales",
   q:"¿Cuál de las dos críticas tiene razón? ¿Qué hace que una crítica sea buena?",
   og:"Que los estudiantes realicen la crítica y el análisis de obras con criterios explícitos y escriban críticas fundamentadas para distintos medios.",
   ob:["Distinguir una opinión de una crítica fundamentada.", "Aplicar los pasos de describir, analizar, interpretar y valorar a una obra.", "Escribir una crítica fundamentada para un medio elegido.", "Comparar críticas de una misma obra y sus criterios."],
   de:["Con la figura del análisis crítico, se repasan los cuatro pasos y se agregan criterios de valoración: técnica, originalidad, coherencia y contexto.", "Se leen dos críticas del mismo estreno y se marcan en cada una las descripciones, los análisis y las valoraciones fundamentadas.", "Cada estudiante elige una obra (película, disco, muestra, serie) y hace la crítica y el análisis de obras con los cuatro pasos.", "Cada estudiante escribe una crítica fundamentada para un medio elegido: reseña escrita, video breve o podcast.", "En parejas se comparan las críticas y se argumenta cuál está mejor fundamentada."],
   ci:["Se publican las críticas en un blog o una cartelera del curso.", "Cada estudiante anota el criterio de valoración que más usó."],
   cr:"Escribe una crítica que distingue opinión de valoración fundamentada.",
   nap:["Interpretación crítica", "Géneros, formatos"], fig:["art149-critica"]}
];

/* Sugerencias: en Tecnología y Artística, el caso u obra del tema, sus objetivos, actividades, cierre y criterios */
function sugerenciasV112V150(ctx){
  const o = sugerenciasV112V149(ctx);
  try {
    if (!o || state.modo !== "clase" || !mat149()) return o;
    const T = tema149(); if (!T) return o;
    const art = mat149() === "artistica";
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`${T.v || "Se presenta este caso"}: «${T.f.replace(/«/g, "“").replace(/»/g, "”")}» (${T.fu}). Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón, para retomarlas al final de la clase."]);
    o.desarrollo = toList(T.de);
    /* recursos del tema en lugar de la lista general de la materia */
    if (T.rec) o.recursos = toList(T.rec);
    o.cierre = toList(["Se retoman las respuestas anotadas al inicio y se revisan con lo que se trabajó en la clase.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${o.pregunta_g}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Volvé al ${art ? "ejemplo" : "caso"} del inicio y respondé: ${T.q}` : l).join("\n");
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => /^representa los sistemas mediante diagramas claros|^toma decisiones expresivas y puede fundamentarlas|^analiza productos y procesos tecnologicos vinculados|^identifica entradas, transformaciones y salidas en sistemas relacionados|^reconoce los elementos del lenguaje artistico presentes|^explora tecnicas y materiales para elaborar una produccion propia relacionada/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const temaR = raicesCoh(`${ctx.tema || ""} ${val("nombre")} ${nombreMateria(ctx.materia)}`);
    /* un criterio observable por objetivo, para que cada objetivo tenga con qué evaluarse */
    const parecido = (x, y) => { const rx = raicesCoh(x), ry = raicesCoh(y); return rx.length && rx.filter(k => ry.includes(k)).length >= Math.ceil(rx.length * 0.6); };
    const deObj = T.ob.map(criterioDeObjetivo).filter(Boolean).map(sinPunto).filter(c => !parecido(c, T.cr));
    const resto = cr.slice(1);
    const todos = [cr[0], ...deObj, ...resto].filter((c, i, A) => A.findIndex(k => norm(k) === norm(c)) === i);
    o.criterios = toList(todos.slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) ? (rub ? fila : sinPunto(T.cr)) : l).filter(l => !dePlantilla(l.split("|")[0])).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugTecArt149", e, "aviso"); }
  return o;
}

function napSugeridosV150(materia, anio, pesos, max, anual){
  const R = napSugeridosV149(materia, anio, pesos, max, anual);
  try {
    /* las planificaciones de Artística de 1.º a 3.º guardadas antes no tenían NAP sugeridos: se conservan así */
    if (materia === "artistica" && +anio <= 9 && legado149(val("tema"))) return [];
    if (anual || !/^(tecnologia|artistica)$/.test(materia) || !mat149()) return R;
    const T = tema149(), D = T && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    T.nap.forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Tecnología y Artística (se reutilizan los ayudantes de la versión 148) */
const t149 = (o, t) => t148(o, t), pie149 = (o, t) => pie148(o, t), c149 = c148, fila149 = fila148;
const FIG149 = [
  {id:"tec149-ingenio", mat:"tecnologia", t:"Proceso tecnológico del azúcar en un ingenio", k:/^$/, svg:() => {
    const P = [["Cosecha", "caña"], ["Molienda", "jugo"], ["Clarificación", "jugo limpio"], ["Evaporación", "jarabe"], ["Cristalización", "masa cocida"], ["Centrifugado", "azúcar"]];
    let o = ""; P.forEach(([a, b], i) => { const x = 12 + i * 132; o += c149(x, 90, 116, 84, HIS_CLARO.verde, FT_VERDE, [a, b], {fs:12.5, b1:1}); if (i < 5) o += ftFlecha(x + 117, 132, x + 131, 132, FT_TINTA, 2.5); });
    o += ftT(400, 72, "Operaciones en orden", {a:"middle", fs:15, b:true, c:FT_SUAVE});
    o += ftFlecha(136, 176, 136, 236, FT_NARANJA, 2.5) + c149(60, 240, 170, 74, HIS_CLARO.naranja, FT_NARANJA, ["Bagazo", "combustible de", "las calderas"], {fs:14, b1:1});
    o += ftFlecha(532, 176, 532, 236, FT_NARANJA, 2.5) + c149(440, 240, 170, 74, HIS_CLARO.naranja, FT_NARANJA, ["Melaza", "alcohol y", "alimento animal"], {fs:14, b1:1});
    o += c149(250, 340, 300, 80, HIS_CLARO.gris, FT_GRIS, ["Producto principal: azúcar", "Subproductos: bagazo y melaza", "Desechos: agua de lavado, cenizas"], {fs:14});
    return pie149(t149(o, "De la caña al azúcar"), "Lo que sobra en una etapa puede ser insumo de otra."); }},
  {id:"tec149-herramientas", mat:"tecnologia", t:"Herramientas, máquinas y artefactos automáticos", k:/^$/, svg:() => {
    let o = fila149([[["Herramienta", "la persona pone", "la fuerza y el control", "martillo · tijera · cuchillo"], HIS_CLARO.verde, FT_VERDE], [["Máquina", "un motor pone la fuerza;", "la persona controla", "licuadora · taladro"], HIS_CLARO.azul, FT_AZUL], [["Automática", "el artefacto pone", "la fuerza y el control", "lavarropas · lata con anillo"], HIS_CLARO.violeta, FT_VIOLETA]], 76, 150, true);
    o += ftT(400, 266, "Funciones que se delegan en el artefacto", {a:"middle", fs:16, b:true});
    o += `<rect x="60" y="284" width="680" height="26" rx="6" fill="${HIS_CLARO.gris}"/><rect x="60" y="284" width="140" height="26" rx="6" fill="${FT_VERDE}"/><rect x="60" y="324" width="680" height="26" rx="6" fill="${HIS_CLARO.gris}"/><rect x="60" y="324" width="420" height="26" rx="6" fill="${FT_AZUL}"/><rect x="60" y="364" width="680" height="26" rx="6" fill="${FT_VIOLETA}"/>`;
    o += ftT(70, 302, "herramienta", {fs:13, b:true, c:"#ffffff"}) + ftT(70, 342, "máquina: fuerza", {fs:13, b:true, c:"#ffffff"}) + ftT(70, 382, "automática: fuerza, control y decisión", {fs:13, b:true, c:"#ffffff"});
    return pie149(t149(o, "¿Quién hace qué?"), "Cada cambio de artefacto delega una función más."); }},
  {id:"tec149-cts", mat:"tecnologia", t:"Técnica, ciencia y sociedad", k:/^$/, svg:() => {
    let o = c149(300, 66, 200, 86, HIS_CLARO.azul, FT_AZUL, ["Ciencia", "saber por qué", "el gas absorbe calor"], {fs:14, b1:1});
    o += c149(60, 290, 220, 86, HIS_CLARO.verde, FT_VERDE, ["Técnica", "saber hacer", "motor, caño, aislante"], {fs:14, b1:1});
    o += c149(520, 290, 220, 86, HIS_CLARO.naranja, FT_NARANJA, ["Sociedad", "quién lo usa y para qué", "compras, vacunas, trabajo"], {fs:14, b1:1});
    o += ftFlecha(320, 154, 220, 286, FT_TINTA, 2.5) + ftFlecha(480, 154, 600, 286, FT_TINTA, 2.5) + ftFlecha(284, 334, 516, 334, FT_TINTA, 2.5) + ftFlecha(516, 350, 284, 350, FT_TINTA, 2.5);
    o += c149(300, 186, 200, 64, "#ffffff", FT_SUAVE, ["Tecnología", "la heladera"], {fs:16, b:true});
    return pie149(t149(o, "Una heladera junta tres saberes"), "La sociedad pide artefactos y los artefactos cambian la sociedad."); }},
  {id:"tec149-limon", mat:"tecnologia", t:"Transformación del limón en bienes y servicios", k:/^$/, svg:() => {
    let o = c149(24, 170, 140, 100, HIS_CLARO.verde, FT_VERDE, ["Materia prima", "limón"], {fs:15, b1:1});
    o += c149(24, 70, 140, 76, HIS_CLARO.gris, FT_GRIS, ["Insumos", "agua · energía", "envases"], {fs:13, b1:1});
    o += ftFlecha(166, 220, 214, 220, FT_TINTA, 2.5) + ftFlecha(166, 110, 214, 190, FT_TINTA, 2);
    o += c149(218, 120, 230, 200, HIS_CLARO.azul, FT_AZUL, ["Operaciones", "lavado", "extracción", "centrifugado", "concentración", "secado"], {fs:14, b1:1});
    [["Jugo concentrado", 80], ["Aceite esencial", 170], ["Cáscara deshidratada", 260]].forEach(([t, y]) => { o += ftFlecha(450, 220, 520, y + 22, FT_TINTA, 2) + c149(524, y, 250, 46, HIS_CLARO.naranja, FT_NARANJA, [t], {fs:15, b:true}); });
    o += c149(130, 352, 540, 70, "#ffffff", FT_SUAVE, ["Servicios: transporte en frío · control de calidad", "puerto · venta a otros países"], {fs:14, b1:1});
    return pie149(t149(o, "Un limón, tres productos"), "Los bienes se fabrican; los servicios hacen que lleguen."); }},
  {id:"tec149-control", mat:"tecnologia", t:"Control de lazo abierto y de lazo cerrado", k:/^$/, svg:() => {
    let o = ftT(400, 76, "Lazo abierto: la luz del pasillo", {a:"middle", fs:16, b:true, c:FT_AZUL});
    o += fila149([[["Pulsador"], HIS_CLARO.gris, FT_GRIS], [["Temporizador", "2 minutos"], HIS_CLARO.azul, FT_AZUL], [["Lámpara"], HIS_CLARO.naranja, FT_NARANJA]], 92, 70, true);
    o += ftT(400, 210, "Lazo cerrado: el termotanque", {a:"middle", fs:16, b:true, c:FT_VERDE});
    o += fila149([[["Termostato", "temperatura deseada"], HIS_CLARO.gris, FT_GRIS], [["Control", "compara"], HIS_CLARO.verde, FT_VERDE], [["Quemador", "actuador"], HIS_CLARO.naranja, FT_NARANJA]], 226, 70, true);
    o += `<path d="M660 298 V340 H400 V300" fill="none" stroke="${FT_ROJO}" stroke-width="2.5"/><path d="M400 298 l-7 12 h14z" fill="${FT_ROJO}"/>`;
    o += c149(470, 326, 170, 40, HIS_CLARO.rojo, FT_ROJO, ["sensor: mide el agua"], {fs:13});
    o += ftT(400, 404, "El lazo cerrado mide el resultado y corrige; el abierto no se entera.", {a:"middle", fs:15, c:FT_TINTA});
    return pie149(t149(o, "Dos formas de controlar"), "Sensor que mide, control que decide, actuador que hace."); }},
  {id:"tec149-resolucion", mat:"tecnologia", t:"Etapas de la resolución de problemas tecnológicos", k:/^$/, svg:() => {
    const P = [["1. Identificar", "qué falla y a quién", HIS_CLARO.rojo, FT_ROJO], ["2. Buscar alternativas", "al menos tres", HIS_CLARO.naranja, FT_NARANJA], ["3. Elegir", "con criterios", HIS_CLARO.violeta, FT_VIOLETA], ["4. Diseñar", "croquis y materiales", HIS_CLARO.azul, FT_AZUL], ["5. Construir", "prototipo", HIS_CLARO.verde, FT_VERDE], ["6. Evaluar", "probar y mejorar", HIS_CLARO.gris, FT_GRIS]];
    let o = ""; P.forEach(([a, b, f, c], i) => { const col = i % 3, fil = Math.floor(i / 3), x = 40 + col * 250, y = 80 + fil * 150; o += c149(x, y, 220, 100, f, c, [a, b], {fs:16, b1:1}); if (col < 2) o += ftFlecha(x + 222, y + 50, x + 248, y + 50, FT_TINTA, 2.5); });
    o += `<path d="M700 182 V204 H150 V226" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M150 230 l-7 -12 h14z" fill="${FT_TINTA}"/>`;
    o += `<path d="M650 332 V372 H22 V130 H30" fill="none" stroke="${FT_ROJO}" stroke-width="2" stroke-dasharray="6 5"/><path d="M38 130 l-11 -7 v14z" fill="${FT_ROJO}"/>`;
    o += ftT(400, 396, "si no funciona, se vuelve a empezar", {a:"middle", fs:13, c:FT_ROJO, it:true});
    return pie149(t149(o, "Resolver un problema tiene etapas"), "Comparar alternativas antes de construir ahorra material y tiempo."); }},
  {id:"tec149-comunicacion", mat:"tecnologia", t:"Sistema de comunicación: del emisor al receptor", k:/^$/, svg:() => {
    let o = fila149([[["Emisor", "foto en", "el celular"], HIS_CLARO.verde, FT_VERDE], [["Codificador", "ceros y unos"], HIS_CLARO.azul, FT_AZUL], [["Canal", "antena · cable", "submarino"], HIS_CLARO.gris, FT_GRIS], [["Decodificador", "vuelve a", "ser foto"], HIS_CLARO.azul, FT_AZUL], [["Receptor", "celular", "en Japón"], HIS_CLARO.verde, FT_VERDE]], 80, 120, true);
    o += c149(330, 226, 140, 40, HIS_CLARO.rojo, FT_ROJO, ["ruido"], {fs:14, b:true}) + ftFlecha(400, 224, 400, 204, FT_ROJO, 2);
    o += ftT(150, 310, "Analógica", {a:"middle", fs:16, b:true}) + ftT(550, 310, "Digital", {a:"middle", fs:16, b:true});
    o += `<path d="M40 370 C70 330 100 330 130 370 S190 410 220 370 S250 330 260 350" fill="none" stroke="${FT_AZUL}" stroke-width="3"/>`;
    o += `<path d="M440 390 H480 V340 H520 V390 H540 V340 H600 V390 H620 V340 H660" fill="none" stroke="${FT_VERDE}" stroke-width="3"/>`;
    o += ftT(550, 420, "0   1   0   1   1   0", {a:"middle", fs:14, c:FT_SUAVE}) + ftT(150, 420, "varía en forma continua", {a:"middle", fs:14, c:FT_SUAVE});
    return pie149(t149(o, "¿Cómo viaja un mensaje?"), "Toda información digital se codifica en ceros y unos."); }},
  {id:"tec149-innovacion", mat:"tecnologia", t:"Invención, innovación y difusión: la música grabada", k:/^$/, svg:() => {
    let o = eje149(400, 40, 770);
    [["Casete", "1970-1990", 100], ["CD", "1990-2005", 270], ["MP3", "2000-2012", 440], ["Streaming", "2010-hoy", 630]].forEach(([a, b, x]) => { o += `<circle cx="${x}" cy="400" r="8" fill="${FT_AZUL}"/>` + c149(x - 72, 300, 144, 70, HIS_CLARO.azul, FT_AZUL, [a, b], {fs:15, b1:1}); });
    o += fila149([[["Invención", "la idea nueva", "funciona"], HIS_CLARO.naranja, FT_NARANJA], [["Innovación", "llega al mercado", "y se vende"], HIS_CLARO.verde, FT_VERDE], [["Difusión", "la usa", "mucha gente"], HIS_CLARO.violeta, FT_VIOLETA]], 70, 120, true);
    o += ftT(400, 236, "Cada salto deja ganadores y perdedores: disquerías, músicos, plataformas, oyentes.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie149(t149(o, "De la idea a todos los bolsillos"), "Fechas aproximadas de uso masivo en la Argentina."); }},
  {id:"tec149-ciclo", mat:"tecnologia", t:"Ciclo de vida de un celular e impactos", k:/^$/, svg:() => {
    const P = [["Extracción", "litio, cobre, oro", 400, 92], ["Fabricación", "energía y agua", 650, 190], ["Transporte", "barcos y aviones", 590, 360], ["Uso", "2 a 3 años", 210, 360], ["Descarte", "basura electrónica", 150, 190]];
    let o = `<circle cx="400" cy="250" r="150" fill="none" stroke="${FT_GRIS}" stroke-width="3" stroke-dasharray="8 6"/>`;
    P.forEach(([a, b, x, y], i) => { o += c149(x - 85, y - 36, 170, 72, i === 0 || i === 4 ? HIS_CLARO.rojo : HIS_CLARO.azul, i === 0 || i === 4 ? FT_ROJO : FT_AZUL, [a, b], {fs:14, b1:1}); });
    o += c149(310, 210, 180, 80, HIS_CLARO.verde, FT_VERDE, ["Reparar y reciclar", "cierra el ciclo"], {fs:14, b1:1});
    return pie149(t149(o, "Un celular tiene impactos antes y después"), "Cada etapa tiene un impacto social y otro ambiental."); }},
  {id:"tec149-raee", mat:"tecnologia", t:"Residuos electrónicos: qué tienen y qué hacer", k:/^$/, svg:() => {
    let o = c149(30, 70, 340, 150, HIS_CLARO.verde, FT_VERDE, ["Valiosos (se recuperan)", "oro y plata en las placas", "cobre en los cables", "plástico y aluminio"], {fs:15, b1:1});
    o += c149(430, 70, 340, 150, HIS_CLARO.rojo, FT_ROJO, ["Peligrosos (no a la basura)", "plomo en soldaduras", "mercurio en pantallas viejas", "baterías de litio"], {fs:15, b1:1});
    const E = [["Reducir", 1], ["Reutilizar", .85], ["Reparar", .7], ["Reciclar", .55], ["Disponer", .4]];
    E.forEach(([t, k], i) => { const w = 600 * k, y = 250 + i * 40; o += `<rect x="${400 - w / 2}" y="${y}" width="${w}" height="32" rx="6" fill="${i < 3 ? FT_VERDE : i === 3 ? FT_NARANJA : FT_GRIS}"/>` + ftT(400, y + 22, t, {a:"middle", fs:15, b:true, c:"#ffffff"}); });
    o += ftT(40, 270, "mejor", {fs:13, b:true, c:FT_VERDE}) + ftT(40, 434, "último recurso", {fs:13, b:true, c:FT_SUAVE});
    return pie149(t149(o, "Un cajón de aparatos viejos"), "Ordenadas de mejor a peor para el ambiente."); }},
  {id:"tec149-proyecto", mat:"tecnologia", t:"Diagrama de Gantt de un proyecto de riego", k:/^$/, svg:() => {
    const S = 6, x0 = 230, w = 88, T = [["Investigar", 0, 1, FT_AZUL], ["Diseñar", 1, 2, FT_VIOLETA], ["Conseguir materiales", 2, 3, FT_NARANJA], ["Construir", 3, 5, FT_VERDE], ["Probar y ajustar", 5, 6, FT_ROJO]];
    let o = ""; for (let i = 0; i < S; i++) o += ftT(x0 + i * w + w / 2, 80, `Semana ${i + 1}`, {a:"middle", fs:13, b:true, c:FT_SUAVE}) + `<line x1="${x0 + i * w}" y1="90" x2="${x0 + i * w}" y2="380" stroke="${FT_GRIS}" stroke-width="1"/>`;
    T.forEach(([t, a, b, c], i) => { const y = 104 + i * 56; o += ftT(30, y + 26, t, {fs:15, b:true}) + `<rect x="${x0 + a * w + 4}" y="${y}" width="${(b - a) * w - 8}" height="36" rx="6" fill="${c}"/>`; });
    o += ftT(400, 416, "Cada barra tiene un responsable y una fecha de entrega.", {a:"middle", fs:15, c:FT_TINTA});
    return pie149(t149(o, "Las tareas se ordenan en el tiempo"), "Construir no empieza hasta tener los materiales."); }},

  {id:"art149-visual", mat:"artistica", t:"Elementos del lenguaje visual", k:/^$/, svg:() => {
    let o = "";
    const X = [100, 250, 400, 550, 700];
    o += `<circle cx="100" cy="150" r="10" fill="${FT_TINTA}"/><circle cx="80" cy="120" r="5" fill="${FT_TINTA}"/><circle cx="125" cy="180" r="7" fill="${FT_TINTA}"/>`;
    o += `<path d="M190 180 C220 90 260 200 310 110" fill="none" stroke="${FT_TINTA}" stroke-width="5"/>`;
    o += `<rect x="350" y="100" width="60" height="60" fill="${FT_AZUL}"/><path d="M430 170 l30 -70 l30 70z" fill="${FT_VERDE}"/>`;
    o += `<rect x="500" y="95" width="45" height="90" fill="${FT_ROJO}"/><rect x="555" y="95" width="45" height="90" fill="${FT_NARANJA}"/>`;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) o += `<path d="M${650 + i * 18} ${100 + j * 22} l9 10 l9 -10" fill="none" stroke="${FT_VIOLETA}" stroke-width="2"/>`;
    ["Punto", "Línea", "Forma", "Color", "Textura"].forEach((t, i) => { o += ftT(X[i], 230, t, {a:"middle", fs:17, b:true}); });
    ["marca mínima", "recorre y dirige", "plana o con volumen", "cálido o frío", "se ve o se toca"].forEach((t, i) => { o += ftT(X[i], 254, t, {a:"middle", fs:13, c:FT_SUAVE}); });
    o += c149(60, 300, 680, 120, "#ffffff", FT_SUAVE, ["Espacio y composición", "dónde se ubica cada elemento: arriba o abajo, cerca o lejos, lleno o vacío", "El contraste (claro y oscuro, liso y texturado) hace que una figura se destaque."], {fs:15, b1:1});
    return pie149(t149(o, "Con qué se construye una imagen"), "Todo mural, foto o dibujo combina estos elementos."); }},
  {id:"art149-color", mat:"artistica", t:"Círculo cromático: primarios, secundarios, cálidos y fríos", k:/^$/, svg:() => {
    const C = [["#E53935", "rojo"], ["#FB8C00", "naranja"], ["#FDD835", "amarillo"], ["#43A047", "verde"], ["#1E88E5", "azul"], ["#8E24AA", "violeta"]];
    let o = ""; const cx = 230, cy = 250, R = 150, r = 62;
    C.forEach(([c, n], i) => { const a0 = (i * 60 - 120) * Math.PI / 180, a1 = ((i + 1) * 60 - 120) * Math.PI / 180, p = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
      o += `<path d="M${p(a0, r)} L${p(a0, R)} A${R} ${R} 0 0 1 ${p(a1, R)} L${p(a1, r)} A${r} ${r} 0 0 0 ${p(a0, r)}z" fill="${c}" stroke="#ffffff" stroke-width="3"/>`;
      const am = (a0 + a1) / 2; o += ftT(cx + (R + 26) * Math.cos(am), cy + (R + 26) * Math.sin(am) + 5, n, {a:"middle", fs:14, b:true}); });
    o += c149(440, 80, 330, 96, HIS_CLARO.gris, FT_GRIS, ["Primarios: rojo, amarillo, azul", "Secundarios: se mezclan dos primarios", "naranja, verde, violeta"], {fs:14, b1:1});
    o += c149(440, 196, 330, 70, HIS_CLARO.naranja, FT_NARANJA, ["Cálidos: rojo, naranja, amarillo", "parecen acercarse"], {fs:14, b1:1});
    o += c149(440, 286, 330, 70, HIS_CLARO.azul, FT_AZUL, ["Fríos: verde, azul, violeta", "parecen alejarse"], {fs:14, b1:1});
    o += c149(440, 376, 330, 60, "#ffffff", FT_SUAVE, ["Complementarios: enfrentados en el círculo", "juntos, contrastan al máximo"], {fs:13});
    return pie149(t149(o, "El color se ordena en un círculo"), "Colores aproximados; en témpera las mezclas cambian según la marca."); }},
  {id:"art149-tecnicas", mat:"artistica", t:"Técnicas bidimensionales y tridimensionales", k:/^$/, svg:() => {
    let o = c149(30, 70, 360, 230, HIS_CLARO.azul, FT_AZUL, ["Bidimensionales", "alto y ancho: se miran de frente", "", "dibujo · pintura", "collage · grabado", "frotado · estampado"], {fs:16, b1:1});
    o += c149(410, 70, 360, 230, HIS_CLARO.verde, FT_VERDE, ["Tridimensionales", "alto, ancho y profundidad: se rodean", "", "modelado (agregar)", "tallado (sacar)", "ensamblado (unir piezas)"], {fs:16, b1:1});
    o += `<rect x="150" y="324" width="120" height="96" fill="#ffffff" stroke="${FT_AZUL}" stroke-width="2.5"/><path d="M168 400 C200 340 230 380 252 344" fill="none" stroke="${FT_AZUL}" stroke-width="3"/>`;
    o += `<path d="M540 420 l0 -70 l40 -24 l40 24 l0 70 l-40 24 z" fill="${HIS_CLARO.verde}" stroke="${FT_VERDE}" stroke-width="2.5"/><path d="M540 350 l40 24 l40 -24 M580 374 v70" fill="none" stroke="${FT_VERDE}" stroke-width="2.5"/>`;
    return pie149(t149(o, "Plano o con volumen"), "El mismo motivo cambia según la técnica."); }},
  {id:"art149-patrimonio", mat:"artistica", t:"Patrimonio cultural material e inmaterial del NOA", k:/^$/, svg:() => {
    let o = c149(30, 70, 360, 220, HIS_CLARO.naranja, FT_NARANJA, ["Material (se puede tocar)", "urnas santamarianas", "menhires de Tafí del Valle", "ruinas de Quilmes", "iglesias de los valles", "estatua de la Libertad de Lola Mora"], {fs:15, b1:1});
    o += c149(410, 70, 360, 220, HIS_CLARO.violeta, FT_VIOLETA, ["Inmaterial (se transmite)", "coplas y bagualas", "chacarera y zamba", "tejidos y sus técnicas", "Pachamama y carnaval", "fiestas y peñas"], {fs:15, b1:1});
    o += c149(130, 318, 540, 100, "#ffffff", FT_SUAVE, ["Usar un motivo del patrimonio en una obra propia", "está bien si se nombra su origen y su comunidad", "y no se lo vacía de sentido."], {fs:15, b1:1});
    return pie149(t149(o, "Lo que una comunidad hereda y cuida"), "Ejemplos de Tucumán y el noroeste."); }},
  {id:"art149-sonido", mat:"artistica", t:"Cualidades del sonido y pulso", k:/^$/, svg:() => {
    const Q = [["Altura", "grave · agudo", HIS_CLARO.azul, FT_AZUL], ["Duración", "largo · corto", HIS_CLARO.verde, FT_VERDE], ["Intensidad", "fuerte · suave", HIS_CLARO.naranja, FT_NARANJA], ["Timbre", "quién suena", HIS_CLARO.violeta, FT_VIOLETA]];
    let o = ""; Q.forEach(([a, b, f, c], i) => { o += c149(30 + i * 188, 70, 172, 84, f, c, [a, b], {fs:16, b1:1}); });
    o += ftT(40, 210, "Pulso (pie)", {fs:15, b:true});
    for (let i = 0; i < 8; i++) o += `<rect x="${200 + i * 70}" y="192" width="22" height="22" fill="${FT_TINTA}"/>`;
    o += ftT(40, 270, "Ritmo del bombo", {fs:15, b:true});
    [0, 1.5, 2, 3, 4, 5.5, 6, 7].forEach(t => { o += `<circle cx="${211 + t * 70}" cy="263" r="11" fill="${FT_ROJO}"/>`; });
    o += c149(60, 316, 680, 100, "#ffffff", FT_SUAVE, ["El pulso es parejo, como un reloj: el pie lo marca solo.", "El ritmo combina sonidos largos y cortos sobre el pulso.", "En la chacarera, el bombo acentúa y hace «bailar» el pulso."], {fs:15});
    return pie149(t149(o, "De qué está hecho un sonido"), "Esquema aproximado del ritmo; cada intérprete lo varía."); }},
  {id:"art149-planos", mat:"artistica", t:"Planos y ángulos de la imagen", k:/^$/, svg:() => {
    const per = (x, y, k) => `<circle cx="${x}" cy="${y - 62 * k}" r="${12 * k}" fill="${FT_TINTA}"/><path d="M${x} ${y - 50 * k} v${34 * k} M${x - 16 * k} ${y - 40 * k} h${32 * k} M${x} ${y - 16 * k} l${-12 * k} ${16 * k} M${x} ${y - 16 * k} l${12 * k} ${16 * k}" stroke="${FT_TINTA}" stroke-width="${3 * k}" fill="none"/>`;
    const caja = x => `<rect x="${x}" y="70" width="210" height="140" fill="#ffffff" stroke="${FT_AZUL}" stroke-width="2.5"/>`;
    let o = caja(40) + `<line x1="42" y1="180" x2="248" y2="180" stroke="${FT_GRIS}" stroke-width="2"/><path d="M200 180 v-40 M186 150 l14 -26 l14 26z" stroke="${FT_VERDE}" stroke-width="3" fill="${HIS_CLARO.verde}"/>` + per(110, 178, .9);
    o += caja(295) + `<circle cx="400" cy="118" r="26" fill="${FT_TINTA}"/><path d="M400 144 v8 M340 208 q0 -52 60 -56 q60 4 60 56z" fill="${FT_TINTA}" stroke="${FT_TINTA}" stroke-width="4"/>`;
    o += caja(550) + `<ellipse cx="655" cy="140" rx="50" ry="60" fill="${HIS_CLARO.naranja}" stroke="${FT_TINTA}" stroke-width="3"/><circle cx="636" cy="128" r="6" fill="${FT_TINTA}"/><circle cx="674" cy="128" r="6" fill="${FT_TINTA}"/><path d="M636 162 q19 14 38 0" fill="none" stroke="${FT_TINTA}" stroke-width="3"/><path d="M605 118 q50 -58 100 0 q-10 -40 -50 -42 q-40 2 -50 42z" fill="${FT_TINTA}"/>`;
    [["Plano general", "el lugar", 145], ["Plano medio", "del pecho arriba", 400], ["Primer plano", "la emoción", 655]].forEach(([a, b, x]) => { o += ftT(x, 236, a, {a:"middle", fs:16, b:true}) + ftT(x, 256, b, {a:"middle", fs:13, c:FT_SUAVE}); });
    o += fila149([[["Picado", "desde arriba:", "achica, debilita"], HIS_CLARO.naranja, FT_NARANJA], [["Normal", "a la altura de los ojos:", "cercanía"], HIS_CLARO.gris, FT_GRIS], [["Contrapicado", "desde abajo:", "agranda, da poder"], HIS_CLARO.verde, FT_VERDE]], 290, 110, false);
    return pie149(t149(o, "Dónde se pone la cámara cambia el sentido"), "Sirve para fotos, publicidades, videos y dibujos."); }},
  {id:"art149-volumen", mat:"artistica", t:"Volumen: modelar, tallar y construir", k:/^$/, svg:() => {
    let o = fila149([[["Modelar", "se agrega material", "arcilla · plastilina"], HIS_CLARO.naranja, FT_NARANJA], [["Tallar", "se saca material", "madera · mármol · jabón"], HIS_CLARO.gris, FT_GRIS], [["Construir", "se unen piezas", "cartón · alambre"], HIS_CLARO.verde, FT_VERDE]], 70, 120, false);
    o += `<path d="M330 420 h140 l-20 -20 h-100 z" fill="${FT_GRIS}"/><path d="M400 400 l-36 -140 l36 -30 l36 30 z" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="2.5"/><line x1="400" y1="230" x2="400" y2="420" stroke="${FT_ROJO}" stroke-width="2" stroke-dasharray="6 5"/>`;
    o += c149(40, 250, 260, 110, "#ffffff", FT_SUAVE, ["Equilibrio", "el peso cae sobre la base;", "la línea roja marca el eje"], {fs:14, b1:1});
    o += c149(500, 250, 260, 110, "#ffffff", FT_SUAVE, ["Puntos de vista", "una escultura se rodea:", "cambia desde cada lado"], {fs:14, b1:1});
    return pie149(t149(o, "Una obra que ocupa espacio"), "Lo que no se sostiene se corrige con la base o el eje."); }},
  {id:"art149-musica", mat:"artistica", t:"Ritmo, melodía, armonía y timbre", k:/^$/, svg:() => {
    let o = ""; for (let i = 0; i < 5; i++) o += `<line x1="60" y1="${100 + i * 14}" x2="740" y2="${100 + i * 14}" stroke="${FT_GRIS}" stroke-width="1.5"/>`;
    [156, 142, 128, 135, 121, 107, 114, 128].forEach((y, i) => { o += `<ellipse cx="${110 + i * 80}" cy="${y}" rx="10" ry="7" fill="${FT_AZUL}"/><line x1="${120 + i * 80}" y1="${y}" x2="${120 + i * 80}" y2="${y - 40}" stroke="${FT_AZUL}" stroke-width="2"/>`; });
    o += ftT(60, 84, "Melodía: alturas una tras otra (horizontal)", {fs:14, b:true, c:FT_AZUL});
    o += c149(30, 200, 230, 110, HIS_CLARO.verde, FT_VERDE, ["Ritmo", "duraciones sobre", "el pulso"], {fs:15, b1:1});
    o += c149(285, 200, 230, 110, HIS_CLARO.violeta, FT_VIOLETA, ["Armonía", "sonidos a la vez:", "acordes (vertical)"], {fs:15, b1:1});
    o += c149(540, 200, 230, 110, HIS_CLARO.naranja, FT_NARANJA, ["Timbre", "el color del sonido:", "voz · guitarra · bombo"], {fs:15, b1:1});
    o += c149(130, 334, 540, 86, "#ffffff", FT_SUAVE, ["Una versión nueva de una canción conserva la melodía", "y cambia el timbre, la armonía o el tempo."], {fs:15});
    return pie149(t149(o, "Cuatro elementos de una canción"), "La melodía se lee de izquierda a derecha; la armonía, de arriba abajo."); }},
  {id:"art149-teatro", mat:"artistica", t:"Estructura dramática y recursos expresivos", k:/^$/, svg:() => {
    let o = c149(300, 70, 200, 70, HIS_CLARO.rojo, FT_ROJO, ["Conflicto", "lo que se opone"], {fs:16, b1:1});
    [["Personaje", "qué quiere", 60, 180], ["Acción", "lo que hace", 300, 180], ["Espacio", "dónde", 540, 180]].forEach(([a, b, x, y]) => { o += c149(x, y, 200, 70, HIS_CLARO.azul, FT_AZUL, [a, b], {fs:15, b1:1}) + ftFlecha(x + 100, y - 2, 400, 142, FT_TINTA, 2); });
    o += c149(300, 270, 200, 50, HIS_CLARO.azul, FT_AZUL, ["Tiempo: cuándo"], {fs:15, b:true});
    o += ftT(400, 360, "Recursos expresivos", {a:"middle", fs:16, b:true});
    o += fila149([[["cuerpo"], HIS_CLARO.verde, FT_VERDE], [["gesto"], HIS_CLARO.verde, FT_VERDE], [["mirada"], HIS_CLARO.verde, FT_VERDE], [["voz"], HIS_CLARO.verde, FT_VERDE], [["espacio"], HIS_CLARO.verde, FT_VERDE]], 376, 46, false);
    return pie149(t149(o, "Sin conflicto no hay escena"), "Un personaje quiere algo y algo se lo impide."); }},
  {id:"art149-contemporaneo", mat:"artistica", t:"Estéticas y lenguajes artísticos contemporáneos", k:/^$/, svg:() => {
    const P = [["Instalación", "ocupa un espacio;", "el público entra", HIS_CLARO.azul, FT_AZUL], ["Performance", "el cuerpo del artista", "es la obra", HIS_CLARO.rojo, FT_ROJO], ["Arte urbano", "murales y", "esténciles en la calle", HIS_CLARO.naranja, FT_NARANJA], ["Arte digital", "pantallas, redes", "e inteligencia artificial", HIS_CLARO.violeta, FT_VIOLETA]];
    let o = ""; P.forEach(([a, b, c, f, k], i) => { const x = 30 + (i % 2) * 380, y = 70 + Math.floor(i / 2) * 140; o += c149(x, y, 360, 120, f, k, [a, b, c], {fs:16, b1:1}); });
    o += c149(130, 360, 540, 66, "#ffffff", FT_SUAVE, ["Importa más la idea y la experiencia del público", "que la técnica o el material."], {fs:15});
    return pie149(t149(o, "El arte de hoy cruza lenguajes"), "Muchas obras combinan dos o más de estas formas."); }},
  {id:"art149-critica", mat:"artistica", t:"Análisis crítico de una obra en cuatro pasos", k:/^$/, svg:() => {
    const P = [["Describir", "qué hay", "sin opinar", HIS_CLARO.gris, FT_GRIS], ["Analizar", "cómo está hecha:", "composición, color", HIS_CLARO.azul, FT_AZUL], ["Interpretar", "qué quiere decir", "en su contexto", HIS_CLARO.violeta, FT_VIOLETA], ["Valorar", "qué logra,", "con fundamentos", HIS_CLARO.verde, FT_VERDE]];
    let o = ""; P.forEach(([a, b, c, f, k], i) => { const y = 64 + i * 92; o += c149(30 + i * 50, y, 380, 78, f, k, [a, b + " " + c], {fs:16, b1:1}); if (i < 3) o += ftFlecha(220 + i * 50, y + 80, 250 + i * 50, y + 90, FT_TINTA, 2); });
    o += c149(600, 130, 180, 180, "#ffffff", FT_SUAVE, ["Opinión:", "«me gusta»", "", "Crítica:", "«logra… porque…»"], {fs:15});
    return pie149(t149(o, "De la mirada a la crítica"), "Primero se mira con calma; la valoración va al final."); }},
  {id:"art149-audiovisual", mat:"artistica", t:"Etapas de una producción audiovisual", k:/^$/, svg:() => {
    let o = fila149([[["Preproducción", "idea · guion", "guion técnico"], HIS_CLARO.azul, FT_AZUL], [["Rodaje", "planos numerados", "luz · sonido"], HIS_CLARO.naranja, FT_NARANJA], [["Posproducción", "edición · música", "títulos"], HIS_CLARO.verde, FT_VERDE], [["Difusión", "dónde y", "para quién"], HIS_CLARO.violeta, FT_VIOLETA]], 74, 110, true);
    o += ftT(40, 232, "Guion técnico", {fs:16, b:true});
    const H = ["Plano", "Tipo", "Qué se ve", "Sonido", "Seg."], W = [70, 130, 300, 160, 80]; let x = 40;
    H.forEach((h, i) => { o += `<rect x="${x}" y="244" width="${W[i]}" height="34" fill="${HIS_CLARO.gris}" stroke="${FT_GRIS}"/>` + ftT(x + 8, 266, h, {fs:14, b:true}); x += W[i]; });
    [["1", "general", "la parada vacía", "ruido de calle", "4"], ["2", "primer plano", "la cara del chico", "música", "3"], ["3", "detalle", "el reloj", "tic tac", "2"]].forEach((r, j) => { let xx = 40; r.forEach((c, i) => { o += `<rect x="${xx}" y="${278 + j * 34}" width="${W[i]}" height="34" fill="#ffffff" stroke="${FT_GRIS}"/>` + ftT(xx + 8, 300 + j * 34, c, {fs:13}); xx += W[i]; }); });
    return pie149(t149(o, "Un video se piensa antes de filmar"), "Se filma solo a quien dio permiso."); }},
  {id:"art149-contexto", mat:"artistica", t:"La obra en su contexto", k:/^$/, svg:() => {
    let o = c149(300, 190, 200, 80, HIS_CLARO.naranja, FT_NARANJA, ["Obra"], {fs:20, b:true});
    [["Autor", "quién la hizo", 80, 80], ["Época", "cuándo y qué pasaba", 520, 80], ["Lugar", "dónde", 80, 310], ["Público", "quién la mira hoy", 520, 310]].forEach(([a, b, x, y]) => { o += c149(x, y, 200, 70, HIS_CLARO.azul, FT_AZUL, [a, b], {fs:15, b1:1}); o += ftFlecha(x < 300 ? x + 202 : x - 2, y + 35, x < 300 ? 298 : 502, 230, FT_TINTA, 2); });
    o += ftT(400, 420, "Una obra se resignifica cuando cambia el contexto en que se mira.", {a:"middle", fs:15, c:FT_TINTA, it:true});
    return pie149(t149(o, "Ninguna obra nace en el vacío"), "Preguntas para leer cualquier obra."); }},
  {id:"art149-proyecto", mat:"artistica", t:"Etapas de un proyecto artístico grupal o comunitario", k:/^$/, svg:() => {
    const P = [["Idea", "qué y para quién"], ["Investigación", "referentes, vecinos"], ["Bocetos", "pruebas"], ["Producción", "roles y tareas"], ["Montaje", "lugar y fecha"], ["Presentación", "y registro"]];
    let o = ""; P.forEach(([a, b], i) => { const x = 30 + (i % 3) * 255, y = 76 + Math.floor(i / 3) * 140; o += c149(x, y, 230, 96, i < 3 ? HIS_CLARO.azul : HIS_CLARO.verde, i < 3 ? FT_AZUL : FT_VERDE, [`${i + 1}. ${a}`, b], {fs:16, b1:1}); if (i % 3 < 2) o += ftFlecha(x + 232, y + 48, x + 253, y + 48, FT_TINTA, 2.5); });
    o += `<path d="M720 174 V194 H145 V214" fill="none" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M145 218 l-7 -12 h14z" fill="${FT_TINTA}"/>`;
    o += fila149([[["dirección"], HIS_CLARO.gris, FT_GRIS], [["producción"], HIS_CLARO.gris, FT_GRIS], [["diseño"], HIS_CLARO.gris, FT_GRIS], [["difusión"], HIS_CLARO.gris, FT_GRIS], [["registro"], HIS_CLARO.gris, FT_GRIS]], 376, 46, false);
    return pie149(t149(o, "Una obra colectiva se organiza"), "Cada rol tiene tareas y fechas en el cronograma."); }},
  {id:"art149-digital", mat:"artistica", t:"Arte digital: herramientas y circulación", k:/^$/, svg:() => {
    let o = c149(30, 70, 360, 200, HIS_CLARO.violeta, FT_VIOLETA, ["Herramientas", "imagen: edición y collage digital", "sonido: grabación y loops", "video: edición y efectos", "animación: cuadro a cuadro"], {fs:15, b1:1});
    o += c149(410, 70, 360, 200, HIS_CLARO.azul, FT_AZUL, ["Circulación", "redes sociales y plataformas", "museos virtuales", "pantallas en la calle", "el público comenta y comparte"], {fs:15, b1:1});
    o += c149(130, 300, 540, 110, HIS_CLARO.rojo, FT_ROJO, ["Derechos de autor", "Usá imágenes y sonidos propios o con licencia libre", "y nombrá siempre la fuente."], {fs:15, b1:1});
    return pie149(t149(o, "Crear y mostrar con pantallas"), "Las aplicaciones cambian; las preguntas sobre autoría siguen."); }},
  {id:"art149-circuito", mat:"artistica", t:"Circuito de circulación del arte", k:/^$/, svg:() => {
    let o = fila149([[["Artista"], HIS_CLARO.naranja, FT_NARANJA], [["Obra"], HIS_CLARO.naranja, FT_NARANJA], [["Mediadores", "galerías", "sellos", "plataformas"], HIS_CLARO.azul, FT_AZUL], [["Espacios", "museo · teatro", "sala · feria · red"], HIS_CLARO.azul, FT_AZUL], [["Público"], HIS_CLARO.verde, FT_VERDE]], 80, 120, true);
    o += `<path d="M700 202 V250 H100 V204" fill="none" stroke="${FT_VERDE}" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M100 200 l-7 12 h14z" fill="${FT_VERDE}"/>`;
    o += ftT(400, 272, "el público responde: compra, comparte, critica", {a:"middle", fs:14, c:FT_VERDE, it:true});
    o += c149(30, 300, 360, 120, HIS_CLARO.gris, FT_GRIS, ["Circuito tradicional", "muchos mediadores", "pocos llegan, con más apoyo"], {fs:15, b1:1});
    o += c149(410, 300, 360, 120, HIS_CLARO.violeta, FT_VIOLETA, ["Circuito digital", "autogestión y algoritmos", "muchos suben, pocos se ven"], {fs:15, b1:1});
    return pie149(t149(o, "Cómo llega una obra al público"), "En cada paso alguien decide y alguien cobra."); }}
];
const eje149 = (y, x0, x1) => eje148(y, x0, x1);

/* Tecnología y Artística: las figuras del tema */
function figurasTemaV150(){
  const L = figurasTemaV149();
  try {
    if (mat149()){
      const T = tema149();
      if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean);
    }
    return L.filter(f => !/^(tec|art)149-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
function initV149(){
  try {
    FIG149.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    const A = NAP_AREAS.art;
    if (A && !A.cb1){ A.cb1 = NAP_ART_CB1_149; A.cb2 = NAP_ART_CB2_149; A.fcb = NAP_SOLO_FUENTE.artistica; }
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV149", e, "aviso"); }
}
