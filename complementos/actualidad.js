/* Lapacho: conexión con la actualidad en el inicio de la clase (desde la versión 156).
   Al sugerir una clase (modo «Una clase»), busca en el tema una relación con algo que los estudiantes ven hoy en
   las noticias, las redes o el barrio (apuestas en línea, dengue, olas de calor, inteligencia artificial,
   elecciones, el litio del NOA, los 50 años del golpe de 1976…) y la suma al inicio:
   - si el primer paso del inicio era genérico («se presenta una situación vinculada con…»), lo reemplaza;
   - si ya tenía un disparador concreto, la suma como segundo paso;
   - en Matemática, si el inicio ya es un problema concreto, la suma al desarrollo como aplicación;
   - en el cierre suma volver a esa pregunta y responderla entre todos, para que la clase cierre donde empezó;
   - en clases y secuencias, si la pregunta guía es genérica («¿Qué palabras se les vienen a la cabeza…?») o depende
     de una imagen que no está en el documento («¿Qué ven en esta imagen…?»), la reemplaza por la pregunta guía del tema.
   No afirma noticias con fecha: pide llevar un titular reciente (de un diario de esa semana), así la propuesta
   sigue siendo actual cualquier año. Algunas relaciones tienen prioridad en su época (dengue a fin de verano,
   monóxido en invierno, incendios a fines del invierno, olas de calor en verano, zafra de mayo a noviembre).
   Lo que el docente editó no se toca: la app solo cambia los campos que siguen sugeridos.
   No guarda nada. Envuelve sugerencias(). Expone window.lpActualidad(tema, materia) ({texto, pregunta, guia}); la página la usa para la pregunta guía de las secuencias.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.sugerencias !== "function") return;
  const sinTildes = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  /* re: se busca en el tema (sin tildes). no: si también aparece esto, no vale. m: materias donde vale (si falta, todas). mes: meses de prioridad.
     t: el paso del inicio. g: la pregunta guía, que se entiende sola (la usan las secuencias). q: la pregunta que se retoma al cierre. */
  /* elecciones presidenciales: 2027 y después cada cuatro años */
  const proxPresid = y => { let a = 2027; while (a < y) a += 4; return a; };
  const CAT = [
    /* Matemática */
    {re: /porcentaj|descuento|\binteres|aumento/, m: ["matematica", "economia"], t: "se lleva un aviso real de ofertas («30 % de descuento», «2×1», «la segunda unidad al 70 %» o una promo de días de descuentos en línea) y se pregunta: «¿Cuál de estas ofertas conviene de verdad? ¿Cómo lo sabemos?»", g: "¿Cómo sabemos si una oferta con porcentajes conviene de verdad?", q: "¿Cuál de las ofertas convenía?"},
    {re: /probabilidad|\bazar\b|aleatori|combinatori/, m: ["matematica"], t: "se lleva un titular reciente sobre las apuestas en línea entre adolescentes y se pregunta: «Si las apuestas son un juego de azar, ¿por qué casi siempre gana la casa?»", g: "Si las apuestas son un juego de azar, ¿por qué casi siempre gana la casa?", q: "¿Por qué casi siempre gana la casa?"},
    {re: /estadistic|grafico|encuesta|promedio|mediana|frecuencia/, m: ["matematica", "informatica", "sociologia", "geografia", "economia"], t: "se muestra un gráfico de una noticia de esa semana (una encuesta, los precios o el clima) y se pregunta: «¿Qué dice este gráfico y qué no dice? ¿Podría estar armado para engañar?»", g: "¿Cómo podemos leer el gráfico de una noticia sin que nos engañe?", q: "¿Qué decía el gráfico de la noticia y qué no decía?"},
    {re: /funcion(es)? lineal|pendiente|ordenada|funcion afin|proporcionalidad directa/, m: ["matematica"], t: "se comparan dos planes de datos móviles o dos tarifas de viaje en aplicación, con un costo fijo y otro por uso, y se pregunta: «¿Desde cuántos gigas o kilómetros conviene uno u otro?»", g: "¿Cómo elegimos entre dos tarifas que tienen un costo fijo y otro por uso?", q: "¿Desde cuándo convenía cada plan?"},
    {re: /exponencial|crecimiento|potencia/, m: ["matematica"], t: "se muestra cómo se viraliza un video (1 persona lo comparte con 3, esas 3 con 3 más…) y se pregunta: «¿Cuántas personas lo vieron después de diez pasos? ¿Por qué un rumor llega tan rápido a todos?»", g: "¿Por qué un video o un rumor llega tan rápido a tanta gente?", q: "¿Cuántas personas lo vieron después de diez pasos?"},
    {re: /proporcion|regla de tres|razon(es)? y proporc/, m: ["matematica"], t: "se lleva el precio de un mismo producto en dos tamaños (un paquete chico y uno familiar) sacado de un súper o de un catálogo de esa semana, y se pregunta: «¿El grande siempre es más barato por kilo?»", g: "¿El paquete grande siempre es más barato por kilo?", q: "¿El paquete grande era más barato por kilo?"},
    /* Ciencias naturales */
    {re: /dengue|mosquito|epidemi|enfermedad(es)? transmisib/, m: ["biologia", "geografia", "etica"], mes: [1, 2, 3, 4, 5], t: "se lleva una noticia reciente sobre el dengue en Tucumán o en el NOA (casos, descacharrado o vacuna) y se pregunta: «¿Por qué cada fin de verano vuelve el dengue? ¿Qué se puede hacer desde la casa?»", g: "¿Por qué el dengue vuelve cada verano y qué podemos hacer para frenarlo?", q: "¿Por qué vuelve el dengue cada verano y qué se puede hacer?"},
    {re: /^(la )?celula|organizacion celular|estructura (y organizacion )?celular|tejido/, m: ["biologia"], t: "se lleva una noticia reciente sobre un avance con células (piel cultivada para personas quemadas, células madre o carne hecha en laboratorio) y se pregunta: «¿De qué estamos hechos? ¿Se puede fabricar un pedazo de cuerpo?»", g: "¿De qué estamos hechos los seres vivos y se puede fabricar un tejido?", q: "¿De qué estamos hechos y se puede fabricar un tejido?"},
    {re: /microorganism|bacteri|virus|infecci|antibiotic/, m: ["biologia"], t: "se lleva un titular reciente sobre una enfermedad que circula (dengue, gripe o bacterias resistentes a los antibióticos) y se pregunta: «¿Qué es lo que nos enferma? ¿Se puede ver?»", g: "¿Qué son los microorganismos que nos enferman y cómo nos defendemos de ellos?", q: "¿Qué era lo que nos enfermaba y cómo lo explican ahora?"},
    {re: /inmun|vacuna/, m: ["biologia", "educacion_fisica"], t: "se lleva una noticia reciente sobre vacunación (una campaña, la vacuna contra el dengue o la baja de vacunación en la adolescencia) y se pregunta: «¿Qué le hace una vacuna al cuerpo?»", g: "¿Cómo nos protege una vacuna?", q: "¿Qué le hace una vacuna al cuerpo?"},
    {re: /genetic|\badn\b|\bherencia|\bgen(es)?\b|cromosom|mendel/, m: ["biologia", "etica", "historia"], t: "se lee una noticia sobre la restitución de un nieto o una nieta por Abuelas de Plaza de Mayo y se pregunta: «¿Cómo puede un análisis de sangre probar de quién es nieta una persona?»", g: "¿Cómo puede un análisis de ADN probar un parentesco?", q: "¿Cómo prueba el ADN un parentesco?"},
    {re: /alimenta|nutricion|nutrient|dieta|digest/, no: /fotosintesis|ciclo/, t: "se llevan dos envases del kiosco con los octógonos negros del etiquetado frontal y se pregunta: «¿Qué nos avisan estos sellos? ¿Cambian lo que elegimos comprar?»", g: "¿Qué nos dicen los sellos negros de los envases sobre lo que comemos?", q: "¿Qué avisaban los sellos de los envases?"},
    {re: /ecosistema|biodiversidad|yunga|ambiente|ambiental|contaminacion|deforest/, m: ["biologia", "geografia", "quimica", "etica", "tecnologia"], mes: [7, 8, 9, 10], t: "se lleva una noticia reciente sobre incendios en las yungas o la quema de caña en Tucumán y se pregunta: «¿Qué se pierde cuando se quema un monte? ¿A quiénes afecta el humo?»", g: "¿Qué se pierde cuando se quema un monte de las yungas?", q: "¿Qué se pierde cuando se quema un monte?"},
    /* v160: Física con relaciones propias (antes caían en la factura de luz o no tenían ninguna) */
    {re: /nuclear|radiactiv|fision|fusion nuclear/, m: ["fisica", "quimica"], t: "se lleva una noticia reciente sobre el reactor RA-10 de Ezeiza o sobre la medicina nuclear (los estudios con radioisótopos que se hacen en hospitales del país) y se pregunta: «¿Por qué en algunos estudios médicos se usan sustancias radiactivas, si la radiación es peligrosa?»", g: "¿Por qué la medicina usa sustancias radiactivas para diagnosticar enfermedades, si la radiación puede ser peligrosa?", q: "¿Por qué se usan sustancias radiactivas en medicina si la radiación es peligrosa?"},
    {re: /matriz energetica|renovable|energia y sociedad|fuentes de energia/, m: ["fisica", "tecnologia", "geografia", "quimica"], t: "se lleva una noticia reciente sobre un parque solar o eólico del país (el de Cauchari, en Jujuy, o los de la Patagonia) o sobre el gas de Vaca Muerta, y se pregunta: «¿De dónde sale la electricidad que usamos en Tucumán? ¿Conviene más el sol, el viento o el gas?»", g: "¿De dónde sale la electricidad que usamos en Tucumán y qué parte viene del sol, del viento y del gas?", q: "¿De dónde sale la electricidad que usamos y qué conviene más: el sol, el viento o el gas?"},
    {re: /energia mecanica|energia cinetica|energia potencial|\btrabajo\b.*\benergia|potencia mecanica/, m: ["fisica"], t: "se lleva una noticia reciente sobre autos, motos o bicicletas eléctricas que recargan la batería cuando frenan (el «frenado regenerativo») y se pregunta: «¿De dónde sale la energía que recupera un auto eléctrico cada vez que frena?»", g: "¿Cómo hace un auto eléctrico para recargar su batería cada vez que frena?", q: "¿De dónde sale la energía que recupera un auto eléctrico al frenar?"},
    {re: /electromagnet|induccion|campo magnetico/, m: ["fisica", "tecnologia"], t: "se muestra un cargador inalámbrico de celular o un anafe de inducción (o una publicidad de alguno de los dos) y se pregunta: «¿Cómo puede cargarse un celular apoyado sobre una base, sin ningún cable que lo toque?»", g: "¿Cómo se carga un celular apoyado en una base inalámbrica, sin ningún cable conectado?", q: "¿Cómo se carga el celular sin cable?"},
    {re: /fisica moderna|fotoelectric|cuantic|dualidad/, m: ["fisica"], t: "se lleva una noticia reciente sobre la instalación de paneles solares en casas, escuelas rurales o en el parque solar de Cauchari, y se pregunta: «¿Cómo hace un panel solar para sacar electricidad de la luz?»", g: "¿Cómo hace un panel solar para convertir la luz del Sol en corriente eléctrica?", q: "¿Cómo saca electricidad de la luz un panel solar?"},
    {re: /relatividad/, m: ["fisica"], t: "se muestra la primera imagen del agujero negro del centro de nuestra galaxia, publicada por el Event Horizon Telescope, y se pregunta: «Si nada escapa de un agujero negro, ni siquiera la luz, ¿cómo pudieron sacarle una foto?»", g: "Si nada escapa de un agujero negro, ni siquiera la luz, ¿cómo se puede obtener una imagen de uno?", q: "¿Cómo se fotografía un agujero negro si ni la luz escapa?"},
    {re: /fluido|presion|arquimedes|pascal|flotacion/, m: ["fisica"], t: "se lleva una noticia reciente sobre la baja presión del agua en los barrios altos de San Miguel de Tucumán en los días de calor y se pregunta: «¿Por qué en las zonas altas de la ciudad el agua sale con menos fuerza cuando todos la usan a la vez?»", g: "¿Por qué en las casas de las zonas altas de la ciudad el agua sale con menos fuerza en verano?", q: "¿Por qué en las zonas altas el agua sale con menos fuerza?"},
    {re: /clima|calentamiento|efecto invernadero|atmosfera|tiempo meteorol|temperatura/, m: ["biologia", "geografia", "fisica", "quimica"], mes: [11, 12, 1, 2, 3], t: "se lleva el aviso de una alerta por calor extremo del Servicio Meteorológico Nacional y se pregunta: «¿Los veranos de Tucumán son más calurosos que cuando sus abuelos eran chicos? ¿Cómo lo podríamos comprobar?»", g: "¿Los veranos de Tucumán son más calurosos que antes? ¿Cómo podríamos comprobarlo?", q: "¿Los veranos son más calurosos que antes? ¿Cómo lo sabemos?"},
    {re: /\bagua\b|hidrosfera|ciclo del agua|cuenca|potabil/, m: ["biologia", "geografia", "fisica", "quimica"], t: "se lleva una noticia reciente sobre cortes de agua, crecidas o sequía en Tucumán y se pregunta: «¿De dónde viene el agua que sale de la canilla de casa?»", g: "¿De dónde viene el agua que sale de la canilla y cómo la cuidamos?", q: "¿De dónde viene el agua de la canilla?"},
    {re: /energia|electric|circuito|corriente|potencia electrica|consumo/, m: ["fisica", "quimica", "tecnologia", "biologia"], t: "se lleva una factura de luz (sin datos personales) o una noticia sobre cortes por alto consumo en una ola de calor, y se pregunta: «¿Qué aparato de la casa gasta más? ¿Por qué se corta la luz cuando hace mucho calor?»", g: "¿Cómo se usa la energía en casa y por qué se corta la luz cuando hace mucho calor?", q: "¿Qué aparato gastaba más y por qué se corta la luz con calor?"},
    {re: /movimiento|velocidad|aceleracion|\bmru|cinematica/, m: ["fisica"], t: "se lleva una noticia sobre controles de velocidad en rutas o fotomultas y se pregunta: «¿Cuántos metros recorre un auto a 110 km/h en el segundo que el conductor mira el celular?»", g: "¿Cuántos metros recorre un auto en el segundo en que el conductor mira el celular?", q: "¿Cuántos metros se recorren en un segundo de distracción?"},
    {re: /dinamica|leyes de newton|\binercia\b/, m: ["fisica"], t: "se lleva una noticia reciente sobre los controles de tránsito de las vacaciones (cinturón de seguridad y silla para chicos) y se pregunta: «Si un auto choca a 60 km/h, ¿por qué el cuerpo sigue hacia adelante y qué hace el cinturón?»", g: "Si un auto choca a 60 km/h, ¿por qué el cuerpo sigue hacia adelante y cómo lo frena el cinturón de seguridad?", q: "¿Por qué el cuerpo sigue hacia adelante en un choque y qué hace el cinturón?"},
    {re: /vector|desplazamiento|fuerza(s)? resultante/, m: ["fisica", "matematica"], t: "se muestra en una aplicación de mapas el recorrido de un colectivo entre dos barrios de la ciudad, con la distancia que marca la aplicación y la distancia en línea recta, y se pregunta: «¿Por qué no coinciden? ¿Cuál de las dos es el desplazamiento?»", g: "¿Por qué el recorrido de un viaje y la distancia en línea recta no coinciden?", q: "¿Por qué no coincidían el recorrido y la distancia en línea recta?"},
    {re: /universo|sistema solar|astronom|planeta|gravit|satelit/, t: "se lleva una noticia reciente sobre una misión a la Luna o un satélite argentino (como los SAOCOM) y se pregunta: «¿Por qué un satélite no se cae? ¿Cuánto se tarda en llegar a la Luna?»", g: "¿Por qué un satélite no se cae a la Tierra?", q: "¿Por qué el satélite no se cae?"},
    {re: /sonido|\bondas?\b|acustic/, t: "se pregunta cuántas horas por día usan auriculares y a qué volumen, y se lee la recomendación de la Organización Mundial de la Salud para cuidar la audición: «¿Por qué el volumen alto daña el oído si no duele?»", g: "¿Por qué el volumen alto daña el oído aunque no duela?", q: "¿Por qué el volumen alto daña el oído?"},
    {re: /\bluz\b|optica|\blentes?\b|reflexion de la luz|refraccion/, m: ["fisica", "quimica", "biologia", "artistica", "tecnologia"], t: "se mira una foto sacada con el celular en modo retrato o con un filtro y se pregunta: «¿Qué hace la cámara con la luz? ¿La foto muestra lo que vimos?»", g: "¿Qué hace la cámara del celular con la luz?", q: "¿Qué hacía la cámara con la luz?"},
    {re: /combustion|oxidacion|reaccion(es)? quimica|gases/, mes: [5, 6, 7, 8], t: "se lleva una noticia de invierno sobre intoxicaciones con monóxido de carbono por braseros o estufas y se pregunta: «¿Por qué una llama azul es más segura que una amarilla? ¿Por qué hay que dejar una ventana abierta?»", g: "¿Por qué una estufa o un brasero mal ventilado puede ser peligroso?", q: "¿Por qué hay que ventilar cuando hay una estufa prendida?"},
    {re: /litio|bateria|pila|mineral/, t: "se lleva una noticia reciente sobre la extracción de litio en la Puna (Catamarca, Jujuy y Salta) y se pregunta: «¿Qué tiene que ver la batería de un celular con los salares del NOA?»", g: "¿Qué tiene que ver la batería de un celular con los salares del NOA?", q: "¿Qué tiene que ver la batería del celular con los salares?"},
    {re: /plastico|polimer|reciclaj|residuo|basura/, t: "se lleva una noticia reciente sobre microplásticos o sobre el reciclado en San Miguel de Tucumán y se pregunta: «¿Adónde va la botella que tiramos hoy? ¿Cuánto tarda en desaparecer?»", g: "¿Adónde va la basura que tiramos y cuánto tarda en desaparecer?", q: "¿Adónde iba la botella que tiramos?"},
    {re: /solucion(es)?|mezcla|separacion de fases|azucar|soluto/, m: ["quimica"], t: "se lleva una noticia sobre la zafra en Tucumán y se pregunta: «¿Cómo se pasa del jugo de la caña al azúcar del almacén?»", g: "¿Cómo se pasa del jugo de la caña al azúcar del almacén?", q: "¿Cómo se pasa del jugo de caña al azúcar?", mes: [5, 6, 7, 8, 9, 10, 11]},
    {re: /acido|\bbases?\b|\bph\b/, m: ["quimica", "biologia"], t: "se lleva un titular reciente sobre bebidas energéticas o gaseosas en adolescentes y se pregunta: «¿Por qué una gaseosa puede dañar los dientes?»", g: "¿Por qué una gaseosa puede dañar los dientes?", q: "¿Por qué la gaseosa daña los dientes?"},
    {re: /adiccion|consumo problematico|tabaco|vapeador|alcohol/, t: "se lleva una noticia reciente sobre el uso de vapeadores en adolescentes y se pregunta: «¿Vapear es menos dañino que fumar? ¿Cómo lo sabemos?»", g: "¿Vapear es menos dañino que fumar? ¿Cómo lo sabemos?", q: "¿Vapear es menos dañino? ¿Qué aprendimos?"},
    /* Ciencias sociales */
    {re: /dictadura|golpe de estado|terrorismo de estado|proceso de reorganizacion|1976/, t: y => `se recuerda que pasaron ${y - 1976} años del golpe del 24 de marzo de 1976, se lee el titular de una noticia reciente de Abuelas de Plaza de Mayo y se pregunta: «¿Por qué se sigue hablando de esto ${y - 1976} años después?»`, g: "¿Por qué la última dictadura sigue siendo un tema de conversación en la Argentina de hoy?", q: y => `¿Por qué se sigue hablando de la dictadura ${y - 1976} años después?`},
    {re: /democracia|eleccion|voto|sufragio|partido(s)? politic|ciudadania/, m: ["etica", "historia", "sociologia", "filosofia", "comunicacion", "economia"], t: y => `se recuerda que desde los 16 años se puede votar y que en ${proxPresid(y)} hay elecciones presidenciales, y se pregunta: «¿Quiénes de este curso podrán votar? ¿Qué cambia si los jóvenes no votan?»`, g: "¿Qué cambia en una democracia cuando los jóvenes votan o dejan de votar?", q: "¿Qué cambia si los jóvenes no votan?"},
    {re: /constitucion|derechos humanos|derechos del nino|discrimin|igualdad/, m: ["etica", "historia", "sociologia", "filosofia", "psicologia", "economia", "geografia"], t: "se lleva una noticia reciente de la provincia sobre un derecho que se reclama (a la salud, a la educación o a no ser discriminado) y se pregunta: «¿Qué derecho está en juego? ¿Quién lo tiene que garantizar?»", g: "¿Qué derechos tenemos y quién tiene que garantizarlos?", q: "¿Qué derecho estaba en juego y quién lo garantiza?"},
    {re: /independencia|congreso de tucuman|1816|revolucion de mayo|guerras de independencia/, t: "se muestra una foto actual de la Casa Histórica de Tucumán con turistas y se pregunta: «¿Por qué miles de personas viajan hasta acá para ver una casa? ¿Qué pasó adentro?»", g: "¿Qué pasó en Tucumán en 1816 y por qué sigue importando?", q: "¿Por qué la Casa Histórica atrae a tanta gente?"},
    {re: /revolucion industrial|trabajo|empleo|industria/, m: ["historia", "economia", "sociologia", "geografia", "etica"], t: "se lleva un titular reciente sobre trabajos que cambian con la inteligencia artificial o las aplicaciones de reparto, y se pregunta: «¿Pasó algo parecido cuando llegaron las máquinas a las fábricas?»", g: "¿Cómo cambia el trabajo cuando llegan nuevas máquinas o tecnologías?", q: "¿Qué se parece entre las máquinas de entonces y la inteligencia artificial de hoy?"},
    {re: /migracion|poblacion|demograf|censo|urbaniz/, m: ["historia", "geografia", "sociologia", "economia", "etica"], t: "se muestran datos del último censo nacional (INDEC) sobre Tucumán y se pregunta: «¿Cuántos de nosotros tenemos familiares que se fueron a vivir a otra provincia o a otro país? ¿Por qué se fueron?»", g: "¿Por qué las personas se van a vivir a otra provincia o a otro país?", q: "¿Por qué la gente se va de su lugar?"},
    {re: /actividad(es)? economica|produccion|agricultur|agroindustri|economias regionales|circuito productivo/, m: ["geografia", "economia", "historia", "sociologia"], mes: [5, 6, 7, 8, 9, 10, 11], t: "se lleva una noticia reciente sobre la zafra azucarera o la cosecha de limón en Tucumán, una de las principales zonas productoras de limón del mundo, y se pregunta: «¿Quiénes trabajan para que el limón llegue a otro país? ¿Qué pasa con el pueblo cuando termina la cosecha?»", g: "¿Quiénes trabajan para que lo que produce Tucumán llegue a otros lugares?", q: "¿Quiénes trabajan en la cosecha y qué pasa cuando termina?"},
    {re: /recursos naturales|mineria|extractiv/, t: "se lleva una noticia reciente sobre la extracción de litio en la Puna y se pregunta: «¿A quién le conviene el litio? ¿Qué pasa con el agua de las comunidades?»", g: "¿A quién le conviene la extracción de recursos naturales y qué pasa con las comunidades?", q: "¿A quién le convenía el litio y qué pasaba con el agua?"},
    {re: /inflacion|precio|mercado|oferta y demanda|canasta|dinero|moneda/, t: "se lleva el valor de la canasta básica del último informe del INDEC y el precio de tres productos del almacén del barrio, y se pregunta: «¿Por qué cambian los precios? ¿Quién los decide?»", g: "¿Por qué cambian los precios y quién los decide?", q: "¿Por qué cambian los precios y quién los decide?"},
    {re: /globaliz|comercio internacional|consumo/, t: "se mira la etiqueta de las zapatillas o del celular de alguien del curso y se pregunta: «¿Dónde se fabricó? ¿Por qué tan lejos? ¿Quiénes ganan con eso?»", g: "¿Por qué lo que usamos se fabrica tan lejos y quiénes ganan con eso?", q: "¿Dónde se fabricó y quiénes ganan con eso?"},
    /* Lengua, comunicación e informática */
    {re: /argumentat|opinion|debate|editorial/, m: ["lengua", "comunicacion", "etica", "filosofia"], t: "se lleva un debate que esté circulando esa semana en las redes (celulares en el aula, inteligencia artificial para hacer la tarea o la edad para tener redes) y se pregunta: «¿Quién tiene razón? ¿Qué razones da cada lado?»", g: "¿Cómo se defiende una opinión con buenas razones?", q: "¿Qué razones daba cada lado del debate?"},
    {re: /noticia|periodis|medios de comunicacion|desinformacion|fake/, t: "se muestra una imagen o un video viral de esa semana que haya resultado falso o hecho con inteligencia artificial, y se pregunta: «¿Cómo nos damos cuenta de que algo es falso antes de compartirlo?»", g: "¿Cómo nos damos cuenta de que una noticia es falsa antes de compartirla?", q: "¿Cómo nos damos cuenta de que algo es falso?"},
    {re: /publicidad|propaganda|persuas/, t: "se miran dos publicidades de influencers que el curso conozca y se pregunta: «¿Esto es una opinión o un aviso pagado? ¿Cómo nos damos cuenta?»", g: "¿Cómo distinguimos una opinión de un aviso pagado?", q: "¿Era opinión o aviso pagado?"},
    {re: /leyenda|\bmitos?\b|terror|fantastic/, m: ["lengua", "comunicacion", "artistica"], t: "se pregunta qué historias de miedo circulan en TikTok o en los grupos del curso y se las compara con una leyenda del NOA (el Familiar de los ingenios o la Salamanca): «¿Por qué seguimos contando historias de miedo?»", g: "¿Por qué seguimos contando historias de miedo?", q: "¿Por qué seguimos contando historias de miedo?"},
    {re: /poesia|poema|cancion|lirica|\brimas?\b/, t: "se escucha el fragmento de una canción que el curso esté escuchando esa semana (trap, cumbia o folklore) y se pregunta: «¿Es poesía? ¿Qué recursos usa para que se nos quede pegada?»", g: "¿Una canción puede ser poesía?", q: "¿La canción era poesía? ¿Qué recursos usaba?"},
    {re: /algoritmo|programacion|inteligencia artificial|datos personales|redes sociales|internet|ciberseguridad|contrasena/, t: "se averigua qué les recomendó TikTok, YouTube o Instagram esa mañana y se pregunta: «¿Cómo sabe la aplicación qué mostrarnos? ¿Qué datos nuestros usa?»", g: "¿Cómo sabe una aplicación qué mostrarnos y qué datos nuestros usa?", q: "¿Cómo sabe la aplicación qué mostrarnos?"},
    {re: /ciberacoso|grooming|convivencia|bullying|acoso/, t: "se lee una noticia reciente sobre ciberacoso entre adolescentes, sin nombres, y se pregunta: «¿Qué haría cada uno si pasara en el grupo del curso? ¿A quién se le puede pedir ayuda?»", g: "¿Qué podemos hacer frente al acoso en las redes y en el curso?", q: "¿Qué haríamos si pasara en el grupo del curso?"},
    /* Educación física, artística, tecnología */
    {re: /deporte|futbol|voley|handball|basquet|atletismo|juego(s)? de conjunto|entrenamiento/, m: ["educacion_fisica"], t: "breve intercambio sobre una jugada o un partido del último Mundial o de un torneo de esa semana: «¿Qué hizo el equipo para defender o atacar juntos? ¿Qué lo hizo funcionar?»", g: "¿Qué hace que un equipo funcione?", q: "¿Qué hacía funcionar al equipo?"},
    {re: /salud|habitos|actividad fisica|sedentar|postura/, m: ["educacion_fisica"], t: "breve intercambio sobre cuántas horas por día pasan sentados frente a una pantalla, con la recomendación de la Organización Mundial de la Salud de una hora diaria de actividad física para adolescentes: «¿Llegamos?»", g: "¿Hacemos la actividad física que necesitamos para estar sanos?", q: "¿Llegamos a la hora diaria de actividad física?"},
    {re: /material(es)?|artefacto|tecnologia|proceso(s)? productivo|innovacion/, m: ["tecnologia"], t: "se lleva un objeto de uso diario que haya cambiado en los últimos años (un cargador, una zapatilla o un envase) y se pregunta: «¿De qué está hecho? ¿Por qué lo cambiaron?»", g: "¿Por qué cambian los objetos que usamos todos los días?", q: "¿Por qué cambiaron el objeto?"},
    {re: /imagen|fotografia|audiovisual|cine|video|arte digital|diseno/, m: ["artistica", "comunicacion", "tecnologia", "informatica"], t: "se muestran dos imágenes, una real y otra hecha con inteligencia artificial, y se pregunta: «¿Cuál es cuál? ¿Una imagen hecha por una máquina es arte?»", g: "¿Una imagen hecha por una máquina es arte?", q: "¿Una imagen hecha por una máquina es arte?"},
    {re: /identidad|adolescen|grupo de pares|emocion|autoestima/, m: ["psicologia", "etica", "sociologia", "taller"], t: "se pregunta cuánto se parece lo que muestran en sus redes a cómo se sienten de verdad, y se mira una noticia reciente sobre adolescentes y redes sociales: «¿Las redes muestran quiénes somos?»", g: "¿Las redes muestran quiénes somos?", q: "¿Las redes muestran quiénes somos?"}
  ];

  function mesClase(){
    try { const f = (document.getElementById("fecha") || {}).value; const m = /^\d{4}-(\d{2})/.exec(f || ""); if (m) return +m[1]; } catch (e) {}
    return new Date().getMonth() + 1;
  }
  function buscar(tema, materia){
    const t = sinTildes(tema);
    if (!t.trim()) return null;
    const mes = mesClase();
    const vale = CAT.filter(x => x.re.test(t) && !(x.no && x.no.test(t)) && (!x.m || !materia || x.m.includes(materia)));
    if (!vale.length) return null;
    return vale.find(x => x.mes && x.mes.includes(mes)) || vale.find(x => !x.mes) || vale[0];
  }
  function anioClase(){
    try { const f = (document.getElementById("fecha") || {}).value; const m = /^(\d{4})-/.exec(f || ""); if (m) return +m[1]; } catch (e) {}
    return new Date().getFullYear();
  }
  const txt = (v, y) => typeof v === "function" ? v(y) : v;
  window.lpActualidad = (tema, materia) => { const x = buscar(tema, materia), y = anioClase(); return x ? {texto: txt(x.t, y), pregunta: txt(x.q, y), guia: txt(x.g, y)} : null; };

  const DEBIL = /se les vienen a la cabeza|de lo que pasa a nuestro alrededor|\b(esta|este|estas|estos) (imagen|imágenes|foto|fotos|fuente|fuentes|fragmento|texto|video|mapa|situación)\b|^¿Qué ocurre\?/i;
  const GENERICO = /^(Se presenta|Se plantea|Se muestra|Breve intercambio)\b[^«]*\bvinculad[oa]s? con\b/i;
  const sinFin = s => String(s).replace(/[.\s]+$/, "");
  const items = s => typeof window.itemsLista === "function" ? window.itemsLista(s || "") : String(s || "").split("\n").map(x => x.replace(/^[-•]\s*/, "").trim()).filter(Boolean);
  const lista = L => typeof window.toList === "function" ? window.toList(L) : L.map(x => "- " + x).join("\n");
  const punto = x => /[.?!»]$/.test(x) ? x : x + ".";

  function sumar(o, ctx){
    if (!o || !ctx || !ctx.tema || !o.inicio) return o;
    let modo = ""; try { modo = typeof state !== "undefined" && state ? state.modo : ""; } catch (e) {}
    if (modo !== "clase" && modo !== "secuencia") return o;
    const x = window.lpActualidad(ctx.tema, ctx.materia);
    if (!x) return o;
    /* pregunta guía genérica o que depende de una imagen que no está en el documento: va la de actualidad */
    if (x.guia && (!o.pregunta_g || DEBIL.test(o.pregunta_g))) o.pregunta_g = x.guia;
    if (modo !== "clase") return o;
    const ini = items(o.inicio);
    if (/actualidad/i.test([o.inicio, o.desarrollo].join(" "))) return o;
    const paso = "Conexión con la actualidad: " + x.texto;
    /* si el disparador del inicio ya trata lo mismo, no se repite */
    const pal = sinTildes(x.pregunta).split(/[^a-zñ]+/).filter(w => w.length >= 4), ab = sinTildes(ini[0] || "");
    if (pal.length && pal.filter(w => ab.includes(w)).length >= Math.ceil(pal.length * 0.6)) return o;
    const g = ini.findIndex(i => GENERICO.test(i));
    if (g >= 0){
      ini[g] = paso;
      /* el paso que seguía hablaba del problema genérico */
      if (ini[g + 1]) ini[g + 1] = ini[g + 1].replace(/sobre cómo resolverlo/i, "sobre qué responderían y por qué");
      o.inicio = lista(ini.map(sinFin).map(punto));
    } else if (ctx.materia === "matematica" && o.desarrollo){
      /* en Matemática el inicio ya es un problema: la actualidad va como aplicación, para no abrir con dos problemas */
      const des = items(o.desarrollo), k = des.findIndex(d => /^Preguntas para orientar/i.test(d));
      des.splice(k >= 0 ? k : des.length, 0, "Aplicación a la actualidad: " + x.texto);
      o.desarrollo = lista(des.map(sinFin).map(punto));
    } else {
      ini.splice(Math.min(1, ini.length), 0, paso);
      o.inicio = lista(ini.map(sinFin).map(punto));
    }
    if (o.cierre){
      const ci = items(o.cierre);
      if (!ci.some(i => /actualidad/i.test(i))){
        ci.splice(Math.max(0, ci.length - 1), 0, `Se vuelve a la pregunta de actualidad («${x.pregunta}»): se responde entre todos con lo aprendido y se compara con lo que se dijo ${g >= 0 || ctx.materia !== "matematica" ? "al empezar" : "en la clase"}`);
        o.cierre = lista(ci.map(sinFin).map(punto));
      }
    }
    return o;
  }

  const orig = window.sugerencias;
  window.sugerencias = function(ctx){
    const o = orig.apply(this, arguments);
    try { return sumar(o, ctx); }
    catch (e) { try { window.registrarError && window.registrarError("actualidad", e, "aviso"); } catch (e2) {} return o; }
  };
})();
