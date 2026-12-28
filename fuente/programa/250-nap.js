/* ============================================================
   Núcleos de Aprendizajes Prioritarios (NAP)
   Síntesis propia de cada enunciado, para elegirlos y citarlos en la planificación.
   El texto oficial está en el documento que figura como fuente.
   Formato de cada ítem: "Enunciado. | palabras clave para encontrarlo"
   Tramos: cb1 = 2.º año (8.º) en Tucumán, cb2 = 3.º año (9.º);
           co1 = 4.º año, co2 = 5.º año, co3 = 6.º año; co = todo el Ciclo Orientado.
   ============================================================ */
const NAP_GEN_CN = ["Para toda el área", [
  "Resolución de problemas relevantes con los saberes de la ciencia escolar. | problema situacion problematica resolver",
  "Exploraciones sistemáticas planificadas para indagar fenómenos naturales. | indagacion explorar observar registrar",
  "Formulación de hipótesis escolares, comparación con las de los compañeros y búsqueda de formas de ponerlas a prueba. | hipotesis prediccion anticipar comprobar",
  "Diseño y realización de actividades experimentales adecuadas a la edad y al contexto, con normas de seguridad. | experimento experiencia laboratorio materiales procedimiento medicion instrumento",
  "Búsqueda, organización y uso de información científica de distintas fuentes y formatos. | informacion fuentes investigar buscar texto",
  "Elaboración de conclusiones a partir de observaciones e información, explicando los fenómenos con modelos científicos. | conclusion modelo explicar resultados",
  "Producción y comprensión de textos orales y escritos de la ciencia escolar. | informe texto escribir exponer comunicar vocabulario",
  "Elaboración y análisis de argumentos que justifiquen explicaciones científicas o decisiones personales y comunitarias. | argumento justificar debate decision",
  "Comprensión del conocimiento científico como construcción histórica, social y provisoria. | historia ciencia cientificos modelo provisorio"
]];
const NAP_GEN_CN_CO = ["Para toda el área", [
  "Visión actualizada de la ciencia como actividad social, creativa y provisoria, con su historia, consensos y debates. | historia ciencia cientificos debate",
  "Construcción y uso de modelos científicos escolares a partir de procesos de indagación. | modelo indagacion experimento experiencia laboratorio",
  "Comprensión y uso del lenguaje científico básico para producir, analizar y comunicar información. | vocabulario lenguaje informe comunicar grafico tabla",
  "Producción y análisis de argumentos basados en evidencias para predecir, explicar y tomar decisiones. | argumento evidencia predecir explicar decision",
  "Uso de las TIC para acceder a información, debatir y comunicar producciones científicas. | simulador simulacion phet digital computadora internet",
  "Compromiso con problemas científicos actuales de relevancia social, como los vinculados al ambiente y la salud. | ambiente salud contaminacion sociedad problema actual"
]];

const NAP_AREAS = {
  cn:{
    fcb:["NAP Ciencias Naturales, Ciclo Básico de la Educación Secundaria (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/110571/nap-ciencias-naturales-educacion-secundaria-ciclo-basico"],
    fco:["NAP Ciencias Naturales, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_02.pdf"],
    cb1:[
      ["Seres vivos: diversidad, unidad, interrelaciones y cambios", [
        "Teorías sobre el origen de la vida y su relación con las funciones vitales, como expresión de la unidad de los seres vivos. | origen vida funciones vitales nutricion",
        "Modelo de célula como unidad estructural y funcional (teoría celular) y diversidad celular: procariotas y eucariotas, vegetales y animales. | celula celular procariota eucariota membrana nucleo organela microscopio",
        "Función de relación: autorregulación y control ante cambios del ambiente interno y externo. | relacion estimulo respuesta homeostasis regulacion",
        "Función de relación en el ser humano: captación y procesamiento de la información en un organismo integrado y abierto. | sistema nervioso sentidos endocrino hormona neurona",
        "Diversidad de los seres vivos explicada por la selección natural en el proceso evolutivo. | evolucion seleccion natural adaptacion darwin especie",
        "Clasificación de los seres vivos y criterios de agrupamiento según los cinco reinos. | clasificacion reino taxonomia monera protista hongos",
        "Preservación de la biodiversidad desde los puntos de vista ecológico y evolutivo. | biodiversidad ecosistema especies conservacion extincion"]],
      ["Materiales y sus cambios", [
        "Modelo cinético corpuscular para explicar los cambios de estado de agregación y la disolución. | particulas estado solido liquido gaseoso fusion evaporacion ebullicion disolucion cinetico",
        "Teoría atómico-molecular: moléculas, átomos e iones como constituyentes submicroscópicos de la materia. | atomo molecula ion submicroscopico",
        "Uso inicial de la tabla periódica y del lenguaje químico: símbolos de los elementos y fórmulas de sustancias cotidianas. | tabla periodica simbolo formula elemento",
        "Propiedades de los materiales para elegir métodos de separación de los componentes de mezclas y soluciones. | separacion mezcla filtracion destilacion decantacion solucion",
        "Familias de materiales (metales, plásticos, combustibles) reconocidas por sus propiedades comunes. | metales plasticos combustibles materiales propiedades",
        "Consecuencias ambientales de la solubilidad de las sustancias y medidas de cuidado. | solubilidad contaminacion agua ambiente"]],
      ["Fenómenos del mundo físico", [
        "Campo de fuerzas como zona donde se manifiestan las interacciones gravitatorias, eléctricas y magnéticas. | campo fuerza fuerzas gravitatoria peso gravedad electrica magnetica iman interaccion dinamometro",
        "Energía potencial asociada a los campos gravitatorio y eléctrico. | energia potencial altura gravitatoria carga trabajo conservacion",
        "Interacciones eléctricas y magnéticas, por ejemplo en el funcionamiento de un electroimán. | electroiman corriente iman bobina carga electricidad magnetismo circuito electrico",
        "Descripción corpuscular de la materia para interpretar el volumen, la presión y la temperatura en términos de energía. | presion temperatura volumen calor gas particulas termica dilatacion"]],
      ["La Tierra, el universo y sus cambios", [
        "Efectos de las interacciones gravitatorias en la Tierra como integrante del Sistema Solar, como las mareas. | mareas luna sistema solar gravitacion planetas orbita",
        "Circulación de materiales entre atmósfera, geósfera e hidrósfera, impulsada por la energía del Sol. | ciclo agua atmosfera hidrosfera geosfera sol clima viento"]],
      NAP_GEN_CN
    ],
    cb2:[
      ["Seres vivos: diversidad, unidad, interrelaciones y cambios", [
        "Reproducción de los seres vivos y ventajas y desventajas evolutivas de la reproducción sexual y asexual. | reproduccion sexual asexual",
        "Estructuras y procesos de la reproducción humana, con la sexualidad como dimensión compleja y la toma de decisiones responsables. | reproduccion humana sexualidad aparato reproductor esi",
        "Reproducción celular: mitosis para formar y renovar tejidos, y meiosis para formar gametas. | mitosis meiosis division celular gametas cromosomas",
        "Mecanismos hereditarios de Mendel interpretados desde la teoría cromosómica de la herencia. | herencia mendel genetica gen alelo cromosoma",
        "Historia de las teorías evolutivas y selección natural de Darwin, con los aportes de la genética. | evolucion darwin lamarck seleccion natural",
        "Relación de estos saberes con debates actuales, como la clonación, los transgénicos y las huellas de ADN. | clonacion transgenicos adn biotecnologia"]],
      ["Materiales y sus cambios", [
        "Teoría atómico-molecular para explicar la conservación de la masa y los cambios químicos como reordenamiento de partículas, representados con ecuaciones. | reaccion quimica ecuacion conservacion masa lavoisier",
        "Variables que influyen en la velocidad de las transformaciones químicas, como la temperatura y los catalizadores. | velocidad reaccion catalizador temperatura",
        "Reacciones nucleares explicadas con un modelo atómico simplificado de núcleo y nube electrónica. | nuclear nucleo radiactividad fision fusion",
        "Tabla periódica como herramienta para estudiar de manera sistemática los elementos. | tabla periodica elementos grupos periodos",
        "Métodos químicos usados en la elaboración de otros materiales, según sus propiedades. | materiales elaboracion industria sintesis",
        "Soluciones acuosas ácidas, básicas y neutras. | acido base neutro ph indicador",
        "Reacciones químicas en acciones preventivas y reparadoras del deterioro ambiental. | ambiente contaminacion deterioro reaccion"]],
      ["Fenómenos del mundo físico", [
        "Fenómenos físicos que pueden modelizarse y describirse con expresiones matemáticas. | modelo grafico ecuacion velocidad movimiento rectilineo uniforme cinematica formula magnitud aceleracion",
        "Leyes de Newton como marco explicativo de fenómenos físicos. | newton fuerza masa aceleracion inercia accion reaccion dinamica peso rozamiento",
        "Radiación como forma de intercambio de energía, junto con el trabajo y el calor. | radiacion energia calor trabajo conduccion conveccion transferencia termica",
        "La luz como fenómeno ondulatorio y el contraste histórico entre los modelos corpuscular y ondulatorio. | luz onda ondas reflexion refraccion optica corpuscular ondulatorio sonido",
        "Caracterización cualitativa del espectro electromagnético, incluidas las regiones ultravioleta e infrarroja. | espectro electromagnetico ultravioleta infrarrojo radiacion frecuencia longitud"]],
      ["La Tierra, el universo y sus cambios", [
        "Clima terrestre interpretado con modelos que consideran la posición geográfica, la altitud, el agua superficial y la vegetación. | clima temperatura altitud latitud",
        "Comparación histórica y mecánica de los modelos geocéntrico y heliocéntrico del universo. | geocentrico heliocentrico copernico ptolomeo galileo kepler",
        "Alcance de los modelos cosmogónicos del Sistema Solar y aproximación al tiempo geológico. | sistema solar origen tiempo geologico",
        "Procesos energéticos básicos del interior de las estrellas. | estrellas fusion sol energia",
        "Grandes objetos cósmicos (cúmulos estelares, galaxias, cúmulos de galaxias) y comparación de tamaños y distancias. | galaxia universo cumulo distancia año luz"]],
      NAP_GEN_CN
    ],
    co:[
      ["Física", [
        "Obtención, transporte, transformación y degradación de la energía, y comparación de fuentes renovables y no renovables en la matriz energética. | energia transformacion conservacion degradacion renovable matriz electrica termica calor potencia rendimiento",
        "Modelos físicos para comprender fenómenos naturales y tecnológicos, articulando las nociones de partícula, onda y campo. | modelo particula onda campo fuerza movimiento electricidad magnetismo ondas optica newton",
        "Nociones básicas de mecánica cuántica y relatividad, y su aplicación en dispositivos como el microondas, el GPS o los reactores nucleares. | cuantica relatividad foton nuclear gps einstein atomo",
        "Historicidad de la física y sus vínculos con otras disciplinas. | historia fisica cientificos disciplinas"]],
      ["Química: propiedades, estructura y usos de los materiales", [
        "Propiedades de sustancias y materiales explicadas con modelos de enlace, geometría molecular e interacciones intermoleculares. | enlace molecula geometria intermolecular propiedades",
        "Ventajas y desventajas de materiales sintéticos y avanzados (polímeros, compuestos, nanomateriales) y su impacto ambiental. | polimero plastico nanomaterial sintetico",
        "Lenguaje químico (símbolos, fórmulas, ecuaciones) como forma convencional de comunicación. | formula ecuacion nomenclatura simbolo"]],
      ["Química: transformaciones químicas de los materiales", [
        "Reacciones químicas de la vida cotidiana, la biología, la industria y el ambiente, con experimentos y modelos de ruptura de enlaces y transferencia de protones y electrones. | reaccion acido base redox oxidacion",
        "Aspectos materiales y energéticos de las reacciones, en forma cualitativa y cuantitativa. | estequiometria energia reaccion mol masa",
        "Equilibrio químico y factores que lo modifican, con ejemplos biológicos, industriales y ambientales. | equilibrio quimico le chatelier",
        "Posición crítica sobre temas controversiales como plaguicidas, residuos, uso del agua y megaminería. | plaguicidas residuos agua mineria ambiente"]],
      ["Biología: flujo de la información genética", [
        "Relación entre cromosomas, genes, ADN, ARN y proteínas, y entre la replicación del ADN y la división celular. | adn arn gen cromosoma proteina replicacion",
        "Historia del modelo de doble hélice: preguntas, controversias y evidencias. | doble helice watson crick franklin",
        "Mutaciones génicas y cromosómicas, agentes mutagénicos e impacto en la salud. | mutacion mutageno salud",
        "Interacción entre genes y ambiente, y problematización del determinismo biológico. | determinismo genes ambiente",
        "Biotecnologías (clonación, células madre, transgénicos, terapias génicas) y sus implicancias bioéticas y ambientales. | biotecnologia clonacion transgenicos celulas madre bioetica"]],
      ["Biología: procesos evolutivos", [
        "Modelos evolutivos en perspectiva histórica y fuentes de variabilidad genética, en el marco de la teoría sintética. | evolucion variabilidad teoria sintetica",
        "Biodiversidad actual y pasada como resultado de cambios en el tiempo: extinciones masivas, radiaciones adaptativas e influencia humana. | biodiversidad extincion adaptacion",
        "Evolución de los homínidos y cuestionamiento de la idea de progreso unidireccional. | hominidos evolucion humana"]],
      NAP_GEN_CN_CO
    ]
  },
  mat:{
    fcb:["NAP Matemática, Ciclo Básico de la Educación Secundaria (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/110570/nap-matematica-educacion-secundaria-ciclo-basico"],
    fco:["NAP Matemática, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_07.pdf"],
    cb1:[
      ["Número y operaciones", [
        "Números enteros en contextos cotidianos: interpretación, comparación, representación y distancia en la recta numérica. | enteros negativos recta numerica",
        "Número racional como cociente y elección de la representación más adecuada (fracción, decimal, porcentaje). | racionales fraccion decimal porcentaje",
        "Orden, discretitud y densidad en los conjuntos de los enteros y los racionales. | densidad orden conjuntos",
        "Sentido de las operaciones con enteros, por ejemplo la regla de los signos. | regla signos operaciones enteros",
        "Potencias con exponente entero y raíces de racionales, y sus propiedades. | potencia raiz exponente",
        "Estrategias de cálculo con racionales y control de la razonabilidad del resultado. | calculo estimacion racionales",
        "Jerarquía y propiedades de las operaciones en la producción e interpretación de cálculos. | jerarquia propiedades operaciones",
        "Propiedades de la divisibilidad en los números naturales. | divisibilidad multiplo divisor primo"]],
      ["Álgebra y funciones", [
        "Relaciones entre variables en tablas, gráficos y fórmulas, incluida la proporcionalidad directa e inversa. | proporcionalidad tabla grafico variables directa inversa",
        "Modelización de variaciones uniformes y elección de la representación más adecuada. | variacion uniforme modelo grafico",
        "Fórmulas que describen cómo cambian perímetros, áreas y volúmenes al variar las dimensiones. | perimetro area volumen formula",
        "Fórmulas para regularidades numéricas y análisis de su equivalencia. | regularidad sucesion patron formula",
        "Transformación de expresiones algebraicas para resolver ecuaciones de la forma ax + b = cx + d. | ecuacion algebraica expresion incognita",
        "Ecuaciones lineales con una variable: solución única, infinitas o ninguna. | ecuacion lineal solucion"]],
      ["Geometría y medida", [
        "Circunferencia, mediatriz y bisectriz como lugares geométricos. | circunferencia mediatriz bisectriz construccion compas",
        "Construcción de triángulos y condiciones de congruencia. | triangulo congruencia construccion",
        "Relaciones entre ángulos (opuestos, adyacentes, entre paralelas) y su validación con argumentos. | angulos paralelas opuestos adyacentes",
        "Teorema de Pitágoras y ternas pitagóricas. | pitagoras hipotenusa cateto",
        "Estimación y cálculo de medidas con la unidad y la precisión adecuadas; inexactitud de toda medición. | medicion unidades error estimacion medida",
        "Cuerpos con igual área lateral y distinto volumen, o con igual volumen y distinta área. | cuerpos volumen area"]],
      ["Probabilidad y estadística", [
        "Organización de datos para estudiar fenómenos y tomar decisiones. | datos encuesta organizacion",
        "Variables cualitativas y cuantitativas, organización de datos y gráficos adecuados. | variables graficos estadistica",
        "Media y moda para describir un conjunto de datos. | media moda promedio",
        "Comparación de probabilidades de sucesos mediante conteo. | probabilidad suceso conteo azar"]]
    ],
    cb2:[
      ["Número y operaciones", [
        "Estrategias de cálculo con racionales, encuadramiento del resultado y elección de la forma de expresión. | calculo racionales aproximacion",
        "Operaciones en los racionales y sus propiedades como extensión de las de los enteros. | racionales operaciones propiedades",
        "Propiedades de los conjuntos numéricos (discretitud, densidad, completitud) y sus relaciones de inclusión. | conjuntos numericos irracionales densidad",
        "Argumentos que validan propiedades de la divisibilidad. | divisibilidad argumentar",
        "Regularidades en colecciones de racionales y fórmulas que las describen. | regularidad formula sucesion"]],
      ["Álgebra y funciones", [
        "Gráficos y fórmulas de variaciones lineales y no lineales según el contexto. | grafico funcion variacion lineal",
        "Modelización de variaciones lineales: pendiente e intersecciones con los ejes. | funcion lineal pendiente ordenada recta",
        "Validez de afirmaciones algebraicas a partir de la estructura de las expresiones. | algebra expresion argumentar",
        "Ecuaciones de primer grado: transformación de expresiones y equivalencia de ecuaciones. | ecuacion primer grado equivalente",
        "Ecuaciones lineales con una o dos variables y su conjunto solución. | ecuacion lineal dos variables",
        "Sistemas de dos ecuaciones lineales: posición relativa de las rectas y resolución gráfica. | sistema ecuaciones rectas grafica"]],
      ["Geometría y medida", [
        "Lugares geométricos para justificar construcciones (paralelas, perpendiculares, circunferencia por tres puntos). | construccion paralelas perpendiculares",
        "Figuras semejantes y criterios de semejanza de triángulos. | semejanza triangulos escala",
        "Teorema de Tales: condiciones de aplicación y propiedades asociadas. | tales proporcional segmentos",
        "Propiedades de figuras (ángulos interiores, bisectrices, diagonales) y argumentos para validarlas. | angulos interiores diagonales poligonos",
        "Relación pitagórica en cualquier triángulo rectángulo. | pitagoras triangulo rectangulo",
        "Transformaciones isométricas de triángulos y cuadriláteros, con apoyo tecnológico. | isometrias simetria rotacion traslacion geogebra"]],
      ["Probabilidad y estadística", [
        "Organización y comunicación de datos para estudiar fenómenos. | datos estadistica",
        "Variables cualitativas y cuantitativas, discretas y continuas, agrupadas en intervalos y graficadas. | variables intervalos histograma",
        "Media, mediana y moda: interpretación y límites para hacer inferencias. | media mediana moda",
        "Frecuencias relativas en experimentos reales o simulados y comparación con la probabilidad teórica. | probabilidad frecuencia relativa experimento"]]
    ],
    co1:[
      ["Número y álgebra", [
        "Modelización de situaciones de conteo y elaboración de fórmulas. | conteo combinatoria",
        "Racionales para expresar medidas y situaciones en que resultan insuficientes. | racionales medida",
        "Razones, proporcionalidad directa y porcentajes. | razon proporcionalidad porcentaje",
        "Ubicación de racionales en la recta numérica y densidad, con apoyo tecnológico. | recta numerica densidad"]],
      ["Funciones y álgebra", [
        "Modelización con funciones lineales y cuadráticas: dominio, variables, parámetros, cortes con los ejes y extremos. | funcion lineal cuadratica parabola vertice raices",
        "Transformación de expresiones cuadráticas (factor común, cuadrado de un binomio, diferencia de cuadrados). | factorizacion binomio cuadratica",
        "Sistemas de ecuaciones lineales con dos variables: resolución, representación gráfica y conjunto solución. | sistema ecuaciones lineales",
        "Inecuaciones lineales para modelizar situaciones con restricciones. | inecuacion desigualdad",
        "Ecuaciones cuadráticas: resolución, interpretación de las soluciones y relación con la gráfica. | ecuacion cuadratica resolvente discriminante"]],
      ["Geometría y medida", [
        "Semejanza de figuras, teorema de Tales y relación entre perímetros y áreas de figuras semejantes. | semejanza tales perimetro area",
        "Razones trigonométricas seno, coseno y tangente en triángulos rectángulos. | trigonometria seno coseno tangente",
        "Conjeturas sobre figuras inscriptas en una circunferencia. | circunferencia inscripta angulos"]],
      ["Probabilidades y estadística", [
        "Estudio de un fenómeno: variables, muestra, representación y comunicación de datos. | estadistica muestra variables",
        "Medidas de posición (media, mediana, moda, cuartiles). | media mediana cuartiles",
        "Probabilidad con la regla de Laplace o estimada empíricamente. | probabilidad laplace"]]
    ],
    co2:[
      ["Número y álgebra", [
        "Sucesiones aritméticas y geométricas y sus fórmulas. | sucesion aritmetica geometrica",
        "Segmentos inconmensurables y números reales. | irracionales reales inconmensurables",
        "Modelización con números reales, aproximaciones y acotación del error. | reales aproximacion error"]],
      ["Funciones y álgebra", [
        "Funciones polinómicas, racionales de la forma k/x y exponenciales: modelización y asíntotas. | polinomica exponencial asintota racional",
        "Comparación de crecimientos lineales, cuadráticos y exponenciales. | crecimiento exponencial",
        "Función logarítmica a partir de la exponencial e idea de función inversa. | logaritmo logaritmica inversa"]],
      ["Geometría y medida", [
        "Relaciones trigonométricas de ángulos de cualquier medida con la circunferencia trigonométrica. | circunferencia trigonometrica angulos",
        "Teoremas del seno y del coseno para modelizar situaciones con triángulos. | teorema seno coseno triangulos"]],
      ["Probabilidades y estadística", [
        "Varianza y desviación estándar para describir la dispersión de los datos. | varianza desvio dispersion",
        "Sucesos excluyentes, independientes y dependientes; probabilidad condicional y total. | probabilidad condicional independientes"]]
    ],
    co3:[
      ["Número y álgebra", [
        "Transformación de radicales con propiedades de las operaciones. | radicales raiz",
        "Valor absoluto y distancia en la recta numérica. | valor absoluto distancia",
        "Aproximación a la noción de número real mediante sucesiones convergentes. | reales limite convergencia"]],
      ["Funciones y álgebra", [
        "Funciones parte entera, definidas por partes y valor absoluto: dominio, extremos y discontinuidades. | funcion partes valor absoluto discontinuidad",
        "Funciones seno, coseno y tangente: fórmulas, gráficos y comportamiento. | funciones trigonometricas seno coseno periodo"]],
      ["Geometría y álgebra", [
        "Distancia y pendiente a partir de las coordenadas de puntos del plano. | coordenadas distancia pendiente plano",
        "Ecuación de la recta en sus distintas formas y anticipación de su gráfico. | ecuacion recta explicita implicita",
        "Circunferencia y parábola como lugares geométricos y su expresión algebraica. | circunferencia parabola conicas",
        "Intersecciones entre rectas y curvas, analítica y gráficamente, con apoyo de tecnología. | interseccion geogebra"]],
      ["Probabilidades y estadística", [
        "Correlación lineal entre dos variables, nube de puntos y recta de regresión. | correlacion regresion dispersion",
        "Probabilidades para tomar decisiones en juegos de azar y procesos económicos. | probabilidad decision azar"]]
    ]
  },
  lengua:{
    fcb:["NAP Lengua, Ciclo Básico de la Educación Secundaria (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/110569/nap-lengua-educacion-secundaria-ciclo-basico"],
    fco:["NAP Lengua y Literatura, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_06.pdf"],
    cb1:[
      ["Comprensión y producción oral", [
        "Participación en conversaciones y discusiones, sosteniendo el tema, aportando argumentos y distinguiendo hechos de opiniones. | conversacion discusion opinion oral",
        "Escucha comprensiva y crítica de narraciones, exposiciones y argumentaciones, con toma de notas. | escucha exposicion notas",
        "Producción de textos orales narrativos, expositivos y argumentativos, con discurso referido. | exposicion oral narracion argumentacion"]],
      ["Lectura y producción escrita", [
        "Talleres de lectura de textos especializados: búsqueda de fuentes, estrategias de lectura, inferencia de vocabulario y resumen. | lectura resumen fuentes vocabulario",
        "Talleres de escritura de textos no ficcionales: planificación, borradores, revisión y edición. | escritura borrador revision carta noticia"]],
      ["Literatura", [
        "Lectura frecuente de textos literarios y construcción de un itinerario lector propio. | lectura literaria itinerario",
        "Escritura de textos de invención con las convenciones de los géneros leídos. | escritura creativa ficcion",
        "Cuentos y novelas policiales de enigma: personajes típicos, indicios, suspenso, tiempo del relato y narrador. | policial enigma detective narrador",
        "Novelas de tramas complejas y recomendación de lecturas con opiniones fundamentadas. | novela trama",
        "Poesía de tradición oral y de autor: figuras, juegos sonoros, versificación y rima. | poesia rima verso figuras",
        "Obras de teatro: acción, conflicto, personajes, parlamentos y acotaciones. | teatro obra dialogo acotaciones",
        "Reelaboración de textos narrativos y poéticos (cambio de narrador, de orden temporal o de procedimientos). | reescritura narrador"]],
      ["Reflexión sobre la lengua y los textos", [
        "Variedades lingüísticas: dialecto, registro y prestigio de las lenguas. | variedades dialecto registro",
        "Géneros, tiempos verbales, conectores, estilo directo e indirecto y reformulaciones. | conectores tiempos verbales estilo directo",
        "Clases de palabras, concordancia y funciones sintácticas en la oración simple. | sustantivo verbo oracion simple sintaxis",
        "Reglas de tildación y casos de homófonos. | tildes acentuacion ortografia",
        "Usos de la coma, los dos puntos, las comillas y el guion. | puntuacion coma comillas"]]
    ],
    cb2:[
      ["Comprensión y producción oral", [
        "Debates sobre temas controversiales con posiciones, argumentos y refutaciones. | debate argumento refutacion",
        "Escucha crítica: tesis, argumentos y toma de posición. | escucha tesis argumentos",
        "Exposiciones orales con selección de fuentes y apoyos gráficos. | exposicion oral fuentes"]],
      ["Lectura y producción escrita", [
        "Lectura de textos que expresan posiciones diversas: tesis, argumentos, subjetividad y citas de autoridad. | argumentativo tesis opinion",
        "Escritura de textos no ficcionales (cartas formales, currículum, textos argumentativos y expositivos) con revisión y reescritura. | carta formal curriculum argumentativo expositivo"]],
      ["Literatura", [
        "Cuentos y novelas realistas, maravillosos, policiales, fantásticos y de ciencia ficción: tiempo del relato y punto de vista. | fantastico realista ciencia ficcion genero",
        "Intertextualidad entre obras, géneros, cine y televisión. | intertextualidad cine",
        "Poesía: figuras, métrica, rima asonante y consonante. | poesia metrica rima",
        "Teatro: texto dramático y espectáculo escénico; representación de escenas. | teatro dramatico escena",
        "Escritura de textos narrativos y poéticos experimentales, y de reseñas y prólogos. | escritura reseña"]],
      ["Reflexión sobre la lengua y los textos", [
        "Registros y dialectos: prestigio y desprestigio de las variedades. | registro dialecto",
        "Recursos de la narración y de los textos de opinión (subjuntivo, condicionales, conectores concesivos). | subjuntivo concesivos",
        "Oraciones simples y compuestas, clases de palabras y formación de palabras. | oracion compuesta coordinada",
        "Reglas ortográficas y dificultades pendientes. | ortografia",
        "Coma, punto y coma, comillas y raya en incisos. | puntuacion"]]
    ],
    co1:[
      ["Lectura y escritura de textos literarios", [
        "Lectura reflexiva de narrativa, poesía y teatro universales en relación con otros lenguajes artísticos. | literatura universal narrativa poesia teatro",
        "Narrativa: organización temporal, punto de vista y construcción de personajes. | narrador punto vista personajes",
        "Relaciones entre obras por intertextualidad, autor, mitos y géneros. | intertextualidad mitos",
        "Escritura de textos literarios y reelaboración de relatos en taller. | escritura taller"]],
      ["Lectura y escritura de textos no literarios", [
        "Lectura crítica de textos argumentativos y evaluación de la confiabilidad de las fuentes. | argumentativo fuentes",
        "Resúmenes y notas que integran información de varias fuentes. | resumen notas",
        "Reseñas, cartas de lector y artículos de opinión. | reseña opinion",
        "Informes y textos expositivos del ámbito de estudio. | informe expositivo"]],
      ["Comprensión y producción de textos orales", [
        "Conversaciones, exposiciones y debates sobre temas del área y la ciudadanía. | debate exposicion oral",
        "Construcción de la información en los medios masivos. | medios comunicacion"]],
      ["Reflexión sobre el lenguaje", [
        "Oraciones subordinadas, pronombres relativos y recursos de cohesión. | subordinadas relativos cohesion",
        "Puntuación, marcas tipográficas y normativa ortográfica. | puntuacion ortografia"]]
    ],
    co2:[
      ["Lectura y escritura de textos literarios", [
        "Literatura americana, de los pueblos originarios y argentina, en relación con sus contextos. | literatura argentina latinoamericana originarios",
        "Construcción de identidades y subjetividades en la literatura. | identidad subjetividad",
        "Ensayo, literatura de ideas y relatos de no ficción. | ensayo no ficcion",
        "Escritura de ficción, ensayos y relatos no ficcionales, también en blogs y redes. | escritura ensayo"]],
      ["Lectura y escritura de textos no literarios", [
        "Lectura crítica de editoriales, notas de opinión, publicidad y discursos políticos. | editorial publicidad discurso",
        "Monografías e informes de lectura con citas y bibliografía. | monografia citas bibliografia"]],
      ["Comprensión y producción de textos orales", [
        "Entrevistas, debates y exposiciones con argumentación fundamentada. | entrevista debate",
        "Discursos sobre memoria, derechos humanos, género y convivencia intercultural. | memoria derechos"]],
      ["Reflexión sobre el lenguaje", [
        "Figuras retóricas y su efecto de sentido. | figuras retoricas",
        "Cohesión, progresión temática, puntuación y adecuación. | cohesion coherencia",
        "Aserción y posibilidad; objetividad y subjetividad. | subjetividad modalidad"]]
    ]
  },
  cs:{
    fcb:["NAP Ciencias Sociales, Ciclo Básico de la Educación Secundaria (Res. CFE 182/12)", "https://www.educ.ar/recursos/110572/"],
    fco:["NAP Ciencias Sociales, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_01.pdf"],
    cb1:[
      ["Sociedades y espacios geográficos", [
        "Mapa político de América: tipos de Estado, zonas de conflicto y organismos interamericanos. | america mapa politico estados",
        "Ambientes americanos, recursos naturales y formas de aprovechamiento. | ambientes recursos naturales america",
        "Problemas ambientales de América: causas, consecuencias, políticas y escalas. | problemas ambientales contaminacion deforestacion",
        "Población americana: distribución, dinámica, migraciones y condiciones de vida y de trabajo. | poblacion migraciones demografia",
        "Diversidad cultural en América. | diversidad cultural",
        "Producción urbana y rural en América: actores sociales y efectos de la tecnología. | produccion urbana rural actividades economicas",
        "Países americanos en la economía mundial: comercio, globalización e integración regional. | globalizacion comercio integracion"]],
      ["Sociedades a través del tiempo", [
        "Sociedades originarias americanas: trabajo, excedente, jerarquías y legitimación religiosa. | incas mayas aztecas originarios",
        "Expansión ultramarina europea y fortalecimiento del poder real. | expansion europea absolutismo",
        "Conquista y colonización europea: impactos y respuestas de los pueblos originarios. | conquista colonizacion",
        "Sistema colonial español: minería, monopolio comercial y relaciones sociales. | colonia potosi monopolio virreinato",
        "Revolución Francesa y sus innovaciones sociales, políticas e ideológicas. | revolucion francesa",
        "Revolución Industrial: producción, conflictos sociales y efectos en las colonias. | revolucion industrial",
        "Independencias hispanoamericanas y fin del dominio colonial en el Río de la Plata. | independencia revolucion mayo",
        "Primeros intentos de organización de los Estados nacionales en América Latina. | organizacion nacional caudillos"]],
      ["Actividades humanas y organización social", [
        "Diferenciación social, estratificación y desigualdad. | desigualdad estratificacion",
        "División del trabajo; producción, distribución y consumo. | trabajo produccion consumo",
        "Relaciones de parentesco, género y edad en distintas sociedades. | genero familia",
        "Estado, democracia representativa, poder, consenso y conflicto. | estado democracia poder",
        "Orden social y derecho: derechos y deberes ciudadanos y derechos humanos. | derechos humanos ciudadania",
        "Prejuicio y discriminación en distintas sociedades. | discriminacion prejuicio"]]
    ],
    cb2:[
      ["Sociedades y espacios geográficos", [
        "Organización territorial de la Argentina y sus etapas históricas. | territorio argentina provincias",
        "Ambientes argentinos y uso histórico y social de los recursos. | ambientes argentina recursos",
        "Problemas ambientales de la Argentina: actores, políticas y escalas. | problemas ambientales argentina",
        "Población argentina: distribución, dinámica, migraciones y condiciones de vida. | poblacion argentina migraciones",
        "Urbanización y red urbana nacional. | urbanizacion ciudades",
        "Diversidad cultural en la Argentina. | diversidad cultural",
        "Actividades económicas urbanas (industria, servicios, comercio). | industria servicios",
        "Actividades primarias, circuitos productivos regionales y actores rurales. | circuitos productivos azucar agro",
        "La Argentina en las redes globales y el MERCOSUR. | mercosur globalizacion"]],
      ["Sociedades a través del tiempo", [
        "Construcción del Estado argentino en el marco de la expansión capitalista. | estado nacional organizacion 1853",
        "Economía agroexportadora y papel del Estado liberal. | agroexportador inmigracion",
        "Reconfiguración social de fines del siglo XIX y comienzos del XX: nuevos actores y conflictos. | inmigracion obreros sindicatos",
        "Crisis del régimen oligárquico y ampliación de la ciudadanía. | ley saenz pena voto",
        "Gobiernos radicales (1916-1930) y conflictos de la época. | radicalismo yrigoyen semana tragica",
        "Transformaciones de los años veinte: industria, inversiones y cultura de masas. | años veinte industria"]],
      ["Actividades humanas y organización social", [
        "Estratificación social y acceso desigual a bienes materiales y simbólicos en la Argentina actual. | desigualdad pobreza",
        "Producción, distribución, consumo y mercado de trabajo. | trabajo salario mercado",
        "Estado argentino, esfera pública y privada, movimientos sociales y participación. | estado participacion",
        "Derechos, deberes, vulneraciones y luchas por los derechos humanos. | derechos humanos",
        "Identidad, memoria colectiva y procesos de discriminación. | memoria identidad discriminacion"]]
    ],
    co:[
      ["Ciencias Sociales (generales)", [
        "Conocimiento social como provisional, problemático y controversial. | conocimiento social",
        "Problemas sociales desde la multicausalidad y la multiperspectividad: actores, intereses y relaciones de poder. | multicausalidad actores poder",
        "Nociones temporales: proceso, cambio, continuidad, ruptura y periodización. | proceso cambio continuidad periodizacion",
        "Lectura crítica de fuentes diversas: testimonios, prensa, mapas e imágenes. | fuentes testimonios prensa",
        "Escritura de textos sobre temas sociales con un problema delimitado y conclusiones. | escritura informe"]],
      ["Historia", [
        "Expansión imperialista y crisis del consenso liberal hasta la Primera Guerra Mundial. | imperialismo primera guerra",
        "Economías primario-exportadoras latinoamericanas (1880-1930) y crisis de los regímenes oligárquicos. | agroexportador oligarquia",
        "Crisis de 1929, keynesianismo, totalitarismos y Segunda Guerra Mundial. | crisis 1929 totalitarismos segunda guerra",
        "Industrialización sustitutiva y cambios sociales en América Latina y la Argentina. | industrializacion sustitutiva",
        "Populismos latinoamericanos y peronismo. | peronismo populismo",
        "Guerra Fría, Revolución Cubana y descolonización. | guerra fria cuba",
        "Inestabilidad política argentina (1955-1976) y violencia política. | proscripcion golpes",
        "Terrorismo de Estado, dictadura de 1976 y neoliberalismo. | dictadura terrorismo estado 1976",
        "Guerra de Malvinas y transición democrática. | malvinas democracia",
        "Transformaciones de la Argentina entre 1983 y 2001. | democracia 1983 2001 neoliberalismo"]],
      ["Geografía", [
        "Procesos histórico-políticos de construcción de los territorios y cambios en el mapa político. | territorio mapa politico",
        "Estructura, dinámica y distribución de la población; movilidad y migraciones. | poblacion migraciones",
        "Configuraciones urbanas y rurales y problemas socio-territoriales. | urbano rural",
        "Manejo de los recursos naturales, problemas ambientales, riesgo y vulnerabilidad. | recursos ambiente riesgo",
        "Organización territorial de la producción en la economía globalizada. | produccion globalizacion",
        "Mercados de trabajo, redes de transporte e integración regional. | trabajo transporte integracion",
        "Diversidad cultural, patrimonio e identidades territoriales. | cultura patrimonio identidad"]],
      ["Economía", [
        "Crecimiento, desarrollo y desarrollo sustentable, con indicadores. | desarrollo crecimiento indicadores pbi",
        "Agentes económicos y relaciones de poder entre ellos. | agentes economicos mercado",
        "Rol del Estado como regulador y en la redistribución de la riqueza. | estado politica economica",
        "Modelos y políticas económicas y su impacto social y ambiental. | modelos economicos keynesianismo liberalismo",
        "Economía social y solidaria y organizaciones socioproductivas. | economia social cooperativas"]]
    ]
  },
  tec:{
    fcb:["NAP Educación Tecnológica, Ciclo Básico de la Educación Secundaria (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/150199/coleccion-ncleos-de-aprendizajes-prioritarios-nap"],
    cb1:[
      ["Procesos tecnológicos", [
        "Relación entre materiales, operaciones técnicas y productos; transformaciones de energía y transmisión de información a distancia. | materiales operaciones energia transmision",
        "Control de calidad, organización de la producción y automatización con sensores. | control calidad automatizacion sensores produccion",
        "Diagramas, planos y esquemas de procesos de producción, con TIC. | diagramas planos esquemas"]],
      ["Medios técnicos", [
        "Delegación de funciones humanas en artefactos automatizados: sensado, decisión y actuación. | automatismo sensor actuador",
        "Circuitos de comunicación, controladores y motores. | circuito motor controlador",
        "Diseño de soluciones técnicas: planificación de la producción y selección de controladores. | diseño solucion proyecto"]],
      ["Reflexión sobre la tecnología como proceso sociocultural", [
        "Sistemas sociotécnicos: procesos, actores y tecnologías. | sociotecnico revolucion industrial",
        "Energías renovables y no renovables y producción centralizada o descentralizada. | energias renovables",
        "Elección de tecnologías según su utilidad social y sustentabilidad; reciclado de materiales. | sustentabilidad reciclado"]]
    ],
    cb2:[
      ["Procesos tecnológicos", [
        "Procesos automatizados y comunicación digital con códigos y señales. | digital binario señales automatizacion",
        "Control por tiempo y por sensores, en lazo abierto y cerrado. | control lazo sensores",
        "Planificación de proyectos: tareas, recursos, rutas críticas y diagramas de tiempo. | proyecto planificacion gantt"]],
      ["Medios técnicos", [
        "Control discreto y analógico; programación de robots. | robot programacion control",
        "Sensores, actuadores y flujos en sistemas complejos con diagramas de bloques y de estados. | sensores actuadores diagramas bloques",
        "Diseño de controladores y programación de salidas según sensores. | programar arduino controlador"]],
      ["Reflexión sobre la tecnología como proceso sociocultural", [
        "Convergencia de medios sobre soportes informáticos. | convergencia digital",
        "Decisiones sociotécnicas, innovación y escalas de producción en la región. | innovacion produccion"]]
    ]
  },
  ef:{
    fcb:["NAP Educación Física, Ciclo Básico de la Educación Secundaria (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/110574/nap-educacion-fisica-educacion-secundaria-ciclo-basico"],
    fco:["NAP Educación Física, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_08.pdf"],
    cb1:[
      ["Disponibilidad de sí mismo", [
        "Resolución de problemas motores con habilidades combinadas y ajuste técnico creciente. | habilidades motrices tecnica",
        "Tareas para mejorar las capacidades motrices según criterios propios. | capacidades condicionales resistencia fuerza velocidad flexibilidad",
        "Formas saludables de realizar prácticas corporales y motrices. | salud habitos calentamiento",
        "Construcción de una imagen positiva de sí y registro de las propias emociones. | autoestima emociones"]],
      ["Interacción con otros", [
        "Deporte escolar colaborativo, inclusivo y placentero, con roles y reglas adaptados. | deporte escolar inclusion reglas",
        "La competencia como forma de jugar con otros. | competencia juego",
        "Elementos constitutivos de los deportes y roles en el juego. | reglamento roles deporte",
        "Prácticas expresivas y coreografías individuales y grupales sin discriminación de género. | coreografia expresion danza",
        "Juegos tradicionales, autóctonos y de otras culturas. | juegos tradicionales"]],
      ["Ambiente natural y otros", [
        "Proyectos en ambientes naturales con normas de convivencia, higiene y seguridad. | campamento ambiente natural",
        "Desplazamientos grupales seguros con técnicas de orientación. | orientacion brujula caminata"]]
    ],
    cb2:[
      ["Disponibilidad de sí mismo", [
        "Anticipación de problemas motores y selección de habilidades según la situación. | habilidades motrices tactica",
        "Secuencias de tareas para mejorar las capacidades motrices. | entrenamiento capacidades",
        "Hábitos saludables en las prácticas corporales. | salud habitos",
        "Imagen positiva de sí y registro de las emociones. | autoestima emociones"]],
      ["Interacción con otros", [
        "Deporte escolar cooperativo e inclusivo, con adaptación de reglas y técnicas. | deporte inclusion reglas",
        "Acciones colectivas de ataque y defensa. | ataque defensa tactica",
        "Argumentos críticos sobre los modelos deportivos de los medios y el alto rendimiento. | medios alto rendimiento",
        "Coreografías y juegos tradicionales y de otras culturas. | coreografia juegos tradicionales"]],
      ["Ambiente natural y otros", [
        "Proyectos en ambientes naturales con cuidado y reparación del ambiente. | ambiente natural cuidado",
        "Desplazamientos seguros con herramientas de orientación. | orientacion"]]
    ],
    co:[
      ["Disponibilidad de sí mismo", [
        "Lectura de situaciones motrices y toma de decisiones eficientes. | decision tactica lectura juego",
        "Habilidades específicas con ajuste técnico según las variables de la situación. | habilidades tecnica",
        "Plan personalizado para mejorar las capacidades motrices, con criterios y principios. | entrenamiento plan capacidades",
        "Hábitos saludables y prácticas placenteras más allá de la escuela. | salud habitos"]],
      ["Interacción con otros", [
        "Deporte escolar colaborativo e inclusivo y gestión del deporte escolar. | deporte gestion inclusion",
        "Acciones colectivas de ataque y defensa y evaluación de la propia actuación. | ataque defensa",
        "Posición crítica sobre los modelos de prácticas en la escuela, el club, el alto rendimiento y los medios. | medios modelos corporales",
        "Prácticas expresivas, coreografías y juegos tradicionales y de otras culturas. | coreografia juegos"]],
      ["Ambiente natural y otros", [
        "Diseño y gestión de proyectos en ambientes naturales con normas de seguridad e higiene. | campamento proyecto ambiente",
        "Desplazamientos seguros con técnicas de orientación y cuidado del ambiente. | orientacion ambiente"]]
    ]
  },
  fil:{
    fco:["NAP Filosofía, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_05.pdf"],
    co:[
      ["Problemáticas existenciales", ["Problemas existenciales como el amor, la felicidad o la muerte, en diálogo con tradiciones de pensamiento. | amor felicidad muerte existencia proyecto vida"]],
      ["Argumentación", [
        "Reconstrucción de argumentos de discursos mediáticos y políticos: validez, verdad y falacias. | argumento falacia validez verdad logica",
        "Elaboración de argumentaciones lógicamente consistentes. | argumentacion logica"]],
      ["Conocimiento y ciencias", [
        "Condiciones, orígenes y límites del saber desde distintas perspectivas filosóficas. | conocimiento verdad creencia",
        "Relación entre saberes, prácticas y valores en la producción del conocimiento científico. | ciencia epistemologia"]],
      ["Política, ética y estética", [
        "Determinismo, libertad, autonomía y responsabilidad a partir de experiencias juveniles y teorías éticas. | libertad etica responsabilidad",
        "Supuestos éticos, estéticos y políticos en las identidades juveniles. | estetica identidad juvenil"]],
      ["Realidad; poder, discurso y subjetividad; colonialidad", [
        "El concepto de realidad y los cambios que introducen las TIC. | realidad virtual",
        "Concepciones del poder y su presencia en distintos ámbitos sociales. | poder discurso",
        "Colonialidad y pensamiento argentino y latinoamericano. | colonialidad latinoamericano"]]
    ]
  },
  fe:{
    fco:["NAP Formación Ética y Ciudadana, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_04.pdf"],
    co:[
      ["Derechos humanos", [
        "Sistema de protección de los derechos humanos como construcción histórica, vinculada al Holocausto y al terrorismo de Estado en la Argentina. | derechos humanos holocausto dictadura",
        "Situación actual de los derechos humanos, vulneraciones y políticas públicas. | derechos vulneracion politicas",
        "Acceso a la justicia y mecanismos de protección. | justicia proteccion"]],
      ["Ciudadanía y política", [
        "Concepciones de lo político, actores e intereses en las decisiones públicas. | politica ciudadania",
        "Construcción y legitimación del poder, del Estado a los ámbitos cotidianos. | poder estado legitimidad",
        "Participación ciudadana prevista en las constituciones y otras prácticas. | participacion constitucion",
        "Desempeño responsable en el tránsito como peatón, pasajero o conductor. | educacion vial transito"]],
      ["Identidades y diversidades", [
        "Diversidades étnicas, culturales, lingüísticas y de creencias; ciudadanía intercultural. | diversidad interculturalidad",
        "Diferencias de género y diversidad sexual, superando estereotipos. | genero estereotipos esi",
        "Formas de ser adolescente y joven y modelos identitarios de los medios. | adolescencia juventud medios"]]
    ]
  },
  art:{
    fco:["NAP Educación Artística, Ciclo Orientado de la Educación Secundaria (Res. CFE 180/12)", "https://cfe.educacion.gob.ar/resoluciones/res12/180-12_03.pdf"],
    co:[
      ["Educación Artística (generales)", [
        "Participación autónoma en prácticas artísticas, con respeto por la diversidad y cuestionamiento de estereotipos. | arte practica diversidad",
        "Interpretación crítica de las manifestaciones artísticas actuales y de sus modos de producción y circulación. | interpretacion obra contemporaneo",
        "Producciones grupales y colectivas vinculadas con los intereses de los estudiantes y las culturas latinoamericanas. | produccion colectiva latinoamerica",
        "Tecnologías digitales en la producción y circulación artística. | digital tecnologia"]],
      ["Artes visuales", [
        "Dimensiones espaciales y temporales de la imagen y construcción de sentido poético. | imagen composicion espacio",
        "Proyectos visuales colectivos y comunitarios e intervención de espacios. | mural intervencion"]],
      ["Música", [
        "Prácticas y funciones sociales de la música actual y músicas latinoamericanas. | musica latinoamericana",
        "Canto, ejecución grupal, improvisación, composición y arreglos. | canto instrumento composicion"]],
      ["Danza y teatro", [
        "Movimiento, tiempo, espacio e improvisación en la construcción coreográfica. | danza coreografia movimiento",
        "Lenguaje teatral: acción, personajes, improvisación y producción colectiva. | teatro improvisacion personaje"]],
      ["Artes audiovisuales", [
        "Géneros, formatos y estereotipos del lenguaje audiovisual. | audiovisual cine estereotipos",
        "Etapas de realización audiovisual: guion, cámara, sonido y edición. | guion camara edicion"]]
    ]
  }
};
/* Espacio curricular → área de los NAP y ejes que le corresponden */
const NAP_MATERIA = {
  fisica:{a:"cn", cb:["Fenómenos del mundo físico", "La Tierra, el universo y sus cambios", "Para toda el área"], co:["Física", "Para toda el área"]},
  quimica:{a:"cn", cb:["Materiales y sus cambios", "Para toda el área"], co:["Química: propiedades, estructura y usos de los materiales", "Química: transformaciones químicas de los materiales", "Para toda el área"]},
  biologia:{a:"cn", cb:["Seres vivos: diversidad, unidad, interrelaciones y cambios", "Para toda el área"], co:["Biología: flujo de la información genética", "Biología: procesos evolutivos", "Para toda el área"]},
  matematica:{a:"mat"},
  lengua:{a:"lengua"},
  historia:{a:"cs", cb:["Sociedades a través del tiempo", "Actividades humanas y organización social"], co:["Historia", "Ciencias Sociales (generales)"]},
  geografia:{a:"cs", cb:["Sociedades y espacios geográficos", "Actividades humanas y organización social"], co:["Geografía", "Ciencias Sociales (generales)"]},
  economia:{a:"cs", co:["Economía", "Ciencias Sociales (generales)"]},
  sociologia:{a:"cs", co:["Ciencias Sociales (generales)", "Geografía"]},
  tecnologia:{a:"tec"},
  educacion_fisica:{a:"ef"},
  filosofia:{a:"fil"},
  etica:{a:"fe"},
  artistica:{a:"art"}
};
/* Documentos oficiales para los espacios sin enunciados cargados */
const NAP_SOLO_FUENTE = {
  ingles:["NAP Lenguas Extranjeras, Educación Primaria y Secundaria (Res. CFE 181/12)", "https://www.educ.ar/recursos/132577/nap-lenguas-extranjeras-educacion-primaria-y-secundaria"],
  informatica:["NAP de Educación Digital, Programación y Robótica (Res. CFE 343/18)", "https://www.educ.ar/recursos/150123/nap-de-educacion-digital-programacion-y-robotica"],
  etica:["NAP Formación Ética y Ciudadana, Ciclo Básico (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/150199/coleccion-ncleos-de-aprendizajes-prioritarios-nap"],
  artistica:["NAP Educación Artística, Ciclo Básico (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/110573/nap-educacion-artistica-educacion-secundaria-ciclo-basico"]
};

