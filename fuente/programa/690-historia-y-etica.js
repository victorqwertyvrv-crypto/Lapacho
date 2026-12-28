/* ============================================================
   Versión 145: Historia tema por tema.
   Cada tema trae una fuente o situación de inicio propia (con anclajes en Tucumán cuando los hay), objetivos,
   actividades y cierre, NAP que corresponden al tema y sus figuras. Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado145(tema){
  try { return legado144(tema) || (!!state.leg145 && state.leg145 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV146(){ const f = fotoV145(); f.r145 = 1; f.leg145 = state.leg145 || ""; return f; }
function aplicarV146(saved){
  state.leg145 = saved && saved.v ? (saved.r145 ? (saved.leg145 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV145(saved);
}
function his145(){ try { return mat136(val("materia")) === "historia" && !legado145(val("tema")); } catch (e) { return false; } }
function hisTema145(){
  try { const a = anio143(), tn = temaN143(val("tema")), T = HIS145.find(x => x.a.includes(a) && x.k.test(tn) && !(x.n300 && legado300(val("tema")))) || null; return antes301(T); }
  catch (e) { logSilencioso(e); return null; }
}

/* «el modelo agroexportador e la inmigración»: la «e» va solo delante de «i» o «hi»; si la parte siguiente lleva artículo, vuelve a ser «y» */
const TA_INGLES = /\b(present|past|future|simple|continuous|progressive|perfect|verbs?|tenses?|conditionals?|zero|first|second|third|modals?|passive|voice|reported|speech|relative|clauses?|comparatives?|superlatives?|adjectives?|adverbs?|nouns?|pronouns?|prepositions?|articles?|questions?|answers?|tags?|there|is|are|was|were|be|have|has|got|do|does|did|can|could|should|must|will|would|going|to|used|like|likes|dislikes|my|your|our|the|and|of|in|on|at|for|about|with|family|friends?|food|drinks?|daily|routines?|house|home|school|sports?|hobbies|free|time|jobs?|travel|travell?ing|holidays|weather|clothes|animals?|colou?rs|numbers|months|days|greetings|introducing|yourself|describing|people|places|shopping|health|body|environment|technology|music|movies?|films?|stories|story|telling|reading|writing|listening|speaking|vocabulary|grammar|countable|uncountable|some|any|how|much|many|what|when|where|who|why|world|cultures?)\b/i;
/* En Inglés, un tema escrito en inglés va entre comillas y sin artículo: «present simple», no «el present simple» */
function temaIngles(t){
  const s = String(t || "").trim().replace(/\.$/, "");
  if (!s || mat136(val("materia")) !== "ingles" || /[áéíóúñ¿¡«"“:]/i.test(s) || /\b(el|la|los|las|de|del|en|y|con|para|por|un|una)\b/i.test(s)) return "";
  const w = s.split(/[^A-Za-z']+/).filter(Boolean), n = w.filter(x => TA_INGLES.test(x)).length;
  return n && n >= w.length / 2 ? `«${s}»` : "";
}
function temaInfo(t){
  const en = temaIngles(t); if (en) return {txt:en, pl:false, f:false};
  const r = temaInfoV145(t);
  try { if (r && r.txt && !legado145(val("tema"))) r.txt = r.txt.replace(/ e (?=(el|la|los|las|un|una) )/g, " y ").replace(/\b(el|los) Siglo(s?)\b/g, "$1 siglo$2"); } catch (e) { logSilencioso(e); }
  return r;
}

/* {a: años, k: tema, f: fuente o situación, fu: de dónde sale, q: preguntas, og, ob, de, ci, cr, nap, fig} */
const HIS145 = [
  /* Museo Casa Histórica y página del 9 de julio en argentina.gob.ar: demolición de 1904, fotografía de Paganelli de 1869, plano de 1870 y reconstrucción de 1943. */
  {v301:"casa", a:["7"], k:/^historia$/,
   f:"La casa donde se declaró la independencia en 1816 se demolió en 1904; solo se conservó el salón de la jura, protegido por un templete. Lo que hoy se ve en la calle Congreso se reconstruyó en 1943 a partir de un plano de 1870 y de la fotografía que Ángel Paganelli tomó en 1869.",
   fu:"situación escrita para la clase a partir de la historia del Museo Casa Histórica de la Independencia",
   q:"¿La Casa Histórica que visitamos es la misma de 1816? ¿Cómo sabemos cómo era? ¿Qué cambió y qué se conservó?",
   og:"Que los estudiantes expliquen la historia como una interpretación del pasado hecha con fuentes, y usen el tiempo histórico y las periodizaciones para ordenar hechos.",
   ob:["Distinguir fuentes primarias y secundarias, y preguntar a cada una quién la produjo, cuándo y para qué.", "Ubicar hechos en una línea de tiempo usando siglos, décadas y las referencias antes y después de Cristo.", "Reconocer cambios y continuidades entre el pasado y el presente en un caso cercano.", "Explicar por qué existen distintas periodizaciones e interpretaciones sobre un mismo pasado."],
   de:["Se observan dos imágenes de la Casa Histórica (la fotografía de 1869 y una actual) y se anotan en dos columnas los cambios y las continuidades.", "Se clasifican en grupos distintas fuentes (la fotografía, el acta de 1816, una página del manual, un relato de un guía del museo) en primarias y secundarias, y se responde para cada una: quién la produjo, cuándo y con qué intención.", "Cada grupo arma una línea de tiempo con hechos de la historia de la casa y de la ciudad (traslado desde Ibatín en 1685, 1816, 1869, 1904, 1943) y calcula en qué siglo ocurrió cada uno.", "El docente presenta la periodización tradicional (Antigüedad, Edad Media, Moderna y Contemporánea) y se discute quién la armó y desde dónde: ¿sirve igual para la historia de América?", "Debate breve: ¿quiénes son los protagonistas de la historia? Los estudiantes justifican su respuesta con lo trabajado."],
   ci:["Cada estudiante escribe una pregunta que le haría a una fuente de su propia familia (una foto, una carta, un objeto).", "Se pega en la carpeta la línea de tiempo corregida con las referencias de siglos."],
   cr:"Ubica hechos en el tiempo histórico usando siglos y periodizaciones.",
   nap:[], fig:["his145-tiempo"]},
  {a:["7"], k:/^primeras sociedades/,
   f:"En la Cueva de las Manos, en Santa Cruz, hay cientos de manos pintadas en la roca hace unos 9000 años por grupos de cazadores-recolectores. En el valle de Tafí, en Tucumán, se levantaron menhires hace unos 2000 años, cerca de aldeas de agricultores con corrales y terrazas de cultivo.",
   fu:"situación escrita para la clase",
   q:"¿Qué diferencias imaginan entre la vida de quienes pintaron las manos y la de quienes levantaron los menhires? ¿Por qué unos se movían y otros se quedaban en un lugar?",
   og:"Que los estudiantes expliquen el paso del nomadismo al sedentarismo como un proceso largo, relacionando la agricultura con el excedente económico, la división del trabajo y la aparición de desigualdades.",
   ob:["Caracterizar la vida de los cazadores-recolectores nómadas: obtención de alimentos, herramientas y organización del grupo.", "Explicar cómo la agricultura y la domesticación de animales favorecieron el sedentarismo.", "Relacionar el excedente económico con la división del trabajo y la diferenciación social.", "Reconocer en sitios arqueológicos cercanos (como los menhires de Tafí) evidencias de sociedades agrícolas."],
   de:["Se proyectan imágenes de la Cueva de las Manos y de los menhires del Parque de los Menhires; en parejas anotan qué nos dicen esas evidencias sobre la forma de vida de cada grupo.", "Lectura guiada de un texto sobre cazadores-recolectores y primeros agricultores; se completa un cuadro comparativo: alimentación, vivienda, herramientas, movilidad y organización.", "Con la figura del esquema, se reconstruye la cadena agricultura, excedente, división del trabajo y jerarquías, explicando cada paso con un ejemplo.", "Se discute qué es una cultura y qué es una sociedad, y por qué el sedentarismo cambió la relación con la tierra.", "Debate guiado: ¿la agricultura mejoró la vida de todos? Cada grupo fundamenta su postura con datos del texto."],
   ci:["Cada estudiante explica con sus palabras qué es el excedente y quiénes podían dedicarse a otras tareas gracias a él.", "Se agrega al cuadro un ejemplo de la región: las aldeas de Tafí."],
   cr:"Explica cómo el excedente agrícola permitió la división del trabajo.",
   nap:["División del trabajo", "Diferenciación social"], fig:["his145-neolitico"]},
  {a:["7"], k:/^sociedades de la antiguedad clasica/,
   f:"«Tenemos un régimen de gobierno que se llama democracia, porque no se gobierna para unos pocos sino para la mayoría.» En la Atenas que elogiaba Pericles, sin embargo, no votaban las mujeres, ni los extranjeros, ni las personas esclavizadas.",
   fu:"versión adaptada del discurso fúnebre de Pericles según Tucídides, Historia de la guerra del Peloponeso, siglo V a. C.",
   q:"¿Era una democracia para todos? ¿Quiénes decidían en Atenas y quiénes quedaban afuera? ¿Qué diferencia hay con nuestra democracia?",
   og:"Que los estudiantes analicen la democracia ateniense, la República y el Imperio romano como formas de organizar el poder, reconociendo quiénes participaban.",
   ob:["Caracterizar la democracia ateniense: quiénes eran ciudadanos, cómo se decidía y quiénes quedaban excluidos.", "Comparar la República y el Imperio romano según quién gobernaba y cómo se tomaban las decisiones.", "Explicar el papel de la esclavitud en la economía de Grecia y de Roma.", "Identificar causas internas y externas de la crisis del Imperio romano de Occidente."],
   de:["Se analiza la fuente del inicio: quién habla, cuándo, para quién y qué deja afuera; se subrayan las palabras que definen la democracia.", "En grupos completan un cuadro comparativo entre la democracia ateniense, la República romana y el Imperio romano: quién gobierna, quiénes participan, quiénes no y cómo se decide.", "Lectura de un texto sobre la esclavitud en las sociedades de la antigüedad clásica, Grecia y Roma: de dónde venían las personas esclavizadas y qué trabajos hacían.", "Se ordenan en una línea de tiempo hechos clave (reformas de Clístenes en Atenas, fin de la monarquía en Roma, Augusto, caída de Roma en el 476) y se calcula cuántos siglos separan cada uno.", "Debate: ¿podemos llamar democracia a la ateniense? Cada grupo argumenta con datos del cuadro."],
   ci:["Se completa en el pizarrón la columna «nuestra democracia» del cuadro comparativo.", "Cada estudiante anota una causa de la crisis del Imperio romano y la explica en dos renglones."],
   cr:"Compara la democracia ateniense, la República y el Imperio romano según quiénes participaban.",
   nap:["Estado, democracia representativa", "Diferenciación social"], fig:["his145-antiguedad"]},
  {v301:"pedro", a:["7"], k:/^sociedad feudal/,
   f:"Pedro vive en una aldea cerca del castillo. Tres días por semana trabaja las tierras del señor; el resto, su propia parcela, de la que entrega una parte de la cosecha. Paga por usar el molino y el horno del señor, y no puede irse de la aldea sin permiso. Los domingos va a la iglesia, que también cobra el diezmo.",
   fu:"caso de ficción para la clase, basado en las obligaciones de un campesino en la Europa feudal del siglo XI",
   q:"¿Por qué Pedro trabaja para otro? ¿Qué recibe a cambio? ¿Podría cambiar su situación?",
   og:"Que los estudiantes expliquen la sociedad feudal a partir de las relaciones entre señores y campesinos, y la comparen con las sociedades bizantina y musulmana.",
   ob:["Explicar la transición hacia el feudalismo después de la caída del Imperio romano de Occidente.", "Describir las relaciones entre señores y campesinos: servidumbre, tributos y protección.", "Comparar la sociedad cristiana feudal con las sociedades bizantina y musulmana.", "Identificar las causas de la crisis del feudalismo y del resurgimiento urbano."],
   de:["A partir de la situación de Pedro, los estudiantes hacen una lista de las obligaciones del campesino y de lo que recibe del señor; se introduce el concepto de servidumbre.", "Con la figura de la sociedad feudal, se explica quiénes rezaban, quiénes combatían y quiénes trabajaban, y cómo se justificaba esa desigualdad.", "Lectura de un texto sobre la vida cotidiana en el feudo y en el castillo; cada grupo dibuja un plano del feudo con sus partes.", "En grupos comparan la sociedad cristiana con las sociedades bizantina y musulmana: ciudades, comercio, religión y saberes.", "Se analiza la crisis del siglo XIV (peste, hambrunas, revueltas) y el crecimiento de las ciudades y la burguesía; se argumenta qué cambió para los campesinos."],
   ci:["Cada estudiante escribe una carta breve de Pedro contando su semana, usando tres conceptos de la clase.", "Se completa en el pizarrón una tabla de causas de la crisis del feudalismo."],
   cr:"Explica las relaciones entre señores y campesinos en la sociedad feudal.",
   nap:["Diferenciación social", "División del trabajo"], fig:["his145-feudal"]},
  /* Ocupación desde el siglo IX hasta 1667, terrazas y 130 años de contiendas: ri.conicet.gov.ar/handle/11336/252569. Las 150 familias y el año de viaje: 11336/267922. No hay fuente leída para la cantidad de habitantes. */
  {v301:"quilmes", a:["8"], k:/^sociedades americanas originarias/,
   f:"En los Valles Calchaquíes, la Ciudad Sagrada de Quilmes estuvo habitada desde el siglo IX hasta 1667, con extensas áreas de cultivo y terrazas en la ladera de la sierra. Sus habitantes resistieron a los españoles unos 130 años. En 1666, unas ciento cincuenta familias quilmes fueron trasladadas por la fuerza hasta la costa del Río de la Plata: el viaje duró cerca de un año.",
   fu:"datos de investigaciones publicadas por el CONICET sobre la Ciudad Sagrada y la reducción de Quilmes",
   q:"¿Cómo se organizaba una sociedad agrícola en un valle de altura? ¿Por qué creen que resistieron tanto tiempo? ¿Por qué hay una ciudad Quilmes en Buenos Aires?",
   og:"Que los estudiantes caractericen las sociedades americanas originarias según su organización del trabajo, sus jerarquías y su religión, en casos como Chavín, los incas, los diaguitas y los quilmes.",
   ob:["Diferenciar cazadores-recolectores, sociedades agrícolas, jefaturas y estados o imperios.", "Explicar cómo el Imperio inca organizaba el trabajo y el excedente: ayllu, mita y reciprocidad.", "Describir la organización de los diaguitas y de los quilmes en los valles del noroeste.", "Reconocer la legitimación religiosa del poder en sociedades como Chavín y los incas."],
   de:["Se ubican en un mapa del noroeste los Valles Calchaquíes, Quilmes, Tafí y el Camino del Inca; se relaciona el relieve con las formas de cultivo en terrazas.", "En grupos leen textos breves sobre Chavín, los incas, los diaguitas y los quilmes, y completan un cuadro: cómo obtenían alimentos, quién gobernaba, cómo se repartía el trabajo y qué papel tenía la religión.", "Con el cuadro se clasifican las sociedades en cazadores-recolectores, jefaturas e imperios, y se discute qué cambió cuando apareció el excedente.", "Se explica la mita incaica como trabajo por turnos para el Estado, y se la compara con la reciprocidad dentro del ayllu.", "Se analiza la resistencia calchaquí y el traslado de los quilmes: los estudiantes argumentan por qué es parte de la historia de Tucumán."],
   ci:["Cada grupo explica a otro una de las sociedades del cuadro con un dibujo o un esquema.", "Se anota en la carpeta qué pueblos originarios viven hoy en Tucumán (por ejemplo, la comunidad india de Quilmes y los diaguitas de Amaicha)."],
   cr:"Caracteriza sociedades originarias americanas según su organización del trabajo.",
   nap:["Sociedades originarias americanas", "División del trabajo"], fig:["h-originarios"]},
  /* ddd.uab.cat, revista 1611, que reproduce la edición de Consuelo Varela (Alianza, 1992). */
  {v301:"colon", a:["8"], k:/^contacto entre sociedades americanas y europa/,
   f:"«Ellos deben ser buenos servidores y de buen ingenio, que veo que muy presto dicen todo lo que les decía. Y creo que ligeramente se harían cristianos, que me pareció que ninguna secta tenían.»",
   fu:"Diario del primer viaje de Cristóbal Colón, octubre de 1492, con la ortografía actual",
   q:"¿Cómo mira Colón a las personas que encuentra? ¿Qué quería de ellas? ¿Qué habrán pensado ellas de los recién llegados?",
   og:"Que los estudiantes expliquen la expansión europea de los siglos XV y XVI y analicen el contacto con América desde las miradas de europeos y americanos.",
   ob:["Explicar las causas de la expansión ultramarina europea: comercio, técnicas de navegación y fortalecimiento del poder real.", "Caracterizar el Estado moderno y el absolutismo: ejército, impuestos, burocracia y poder del rey.", "Relacionar la Reforma y la Contrarreforma con la evangelización en América.", "Analizar fuentes del contacto distinguiendo el punto de vista de quien escribe."],
   de:["Se analiza el fragmento del diario de Colón: quién escribe, para quién (los reyes que financian el viaje) y qué palabras muestran lo que buscaba.", "Lectura de un texto sobre el Estado moderno y el absolutismo; en grupos completan un esquema con los recursos del rey (ejército, impuestos, funcionarios) y para qué los usaba.", "Con un mapa de las rutas de Portugal y Castilla, se explica por qué se buscaba un camino hacia Asia y qué técnicas lo hicieron posible.", "Se presenta la Reforma de Lutero y la respuesta católica, y se discute por qué la Corona de Castilla puso tanto empeño en evangelizar América.", "Se lee una versión de la visión de los vencidos (los relatos nahuas recogidos por Sahagún) y se compara con el diario de Colón: cada grupo argumenta qué cambia según quién cuenta."],
   ci:["Se completa en el pizarrón un cuadro de doble entrada: qué buscaban los europeos y qué perdieron los pueblos americanos.", "Cada estudiante escribe el 12 de octubre desde la mirada de una persona taína."],
   cr:"Explica las causas de la expansión europea de los siglos XV y XVI.",
   nap:["Expansión ultramarina europea", "Conquista y colonización europea"], fig:["his145-contacto"]},
  /* Carta de 1679, crecida de 1678 y exageración del gobernador: Monti, Caria y Moyano, ri.conicet.gov.ar/handle/11336/12333. Cambio del camino al Perú: Moyano, 11336/213026. */
  {v301:"ibatin", a:["8"], k:/^dominacion colonial americana/,
   f:"San Miguel de Tucumán se fundó en 1565 en Ibatín, al pie del Aconquija. En 1679 el gobernador le escribió al rey que había que «huir el manifiesto peligro» de que la ciudad fuera arruinada por el río. En 1685 se trasladó a La Toma, su sitio actual, por donde pasaba el nuevo camino al Perú: Ibatín había quedado a un costado.",
   fu:"datos de investigaciones publicadas por el CONICET sobre Ibatín y el traslado de la ciudad",
   q:"¿Por qué una ciudad se muda entera? ¿Qué pesó más, el río o el camino? ¿Qué tenía que ver Tucumán con las minas de plata de Potosí?",
   og:"Que los estudiantes expliquen el sistema colonial español a partir de la minería de Potosí, el monopolio comercial y el trabajo forzado, y reconozcan las rebeliones indígenas.",
   ob:["Explicar el funcionamiento del espacio colonial organizado alrededor de la minería de Potosí.", "Describir la ciudad colonial: traza, cabildo, iglesia y grupos sociales.", "Analizar las formas de trabajo forzado (mita, encomienda y esclavitud) y sus consecuencias en la población originaria.", "Reconocer las rebeliones indígenas y el papel de la Iglesia en la sociedad colonial."],
   de:["Se comparan las dos razones del traslado de 1685: la crecida del río, que el gobernador exageró en su carta según los investigadores, y el cambio del camino al Perú. Después, con el esquema del circuito de Potosí, los estudiantes ubican qué aportaba cada región (Tucumán, Córdoba, Buenos Aires) y explican por qué convenía estar sobre el camino.", "Se observa un plano de una ciudad colonial (traza en damero, plaza, cabildo, iglesia, solares) y se lo compara con el centro de San Miguel de Tucumán hoy.", "Lectura de fuentes sobre la mita minera de Potosí y la encomienda; en grupos responden quién trabajaba, para quién y en qué condiciones.", "Se presenta la sociedad de castas y la llegada de personas africanas esclavizadas; se discute cómo se justificaba la desigualdad.", "Se analiza la rebelión de Túpac Amaru II (1780) y los Grandes Alzamientos Calchaquíes; cada grupo fundamenta qué reclamaban."],
   ci:["Se completa un mapa conceptual del sistema colonial con las palabras: minería, monopolio, mita, encomienda, cabildo e Iglesia.", "Cada estudiante explica en tres renglones por qué Potosí es parte de la historia de Tucumán."],
   cr:"Explica el sistema colonial español a partir de la minería de Potosí.",
   nap:["Sistema colonial español", "Conquista y colonización europea"], fig:["his145-potosi", "h-originarios"]},
  {a:["8"], k:/^cambios de los siglos xviii y xix/,
   f:"«Los hombres nacen y permanecen libres e iguales en derechos. Las distinciones sociales solo pueden fundarse en la utilidad común.»",
   fu:"Declaración de los Derechos del Hombre y del Ciudadano, artículo 1, Francia, 1789",
   q:"¿Contra quién se escribió esta frase? ¿Qué significaba en una sociedad donde nobles y clero tenían privilegios? ¿Se cumplió para todos?",
   og:"Que los estudiantes expliquen la Revolución Industrial y la Revolución Francesa, y las relacionen con las Reformas Borbónicas y el Virreinato del Río de la Plata.",
   ob:["Explicar los cambios en la producción que trajo la Revolución Industrial y los conflictos sociales que generó.", "Reconocer las ideas de la Ilustración y su relación con la Revolución Francesa.", "Analizar las innovaciones políticas y sociales de la Revolución Francesa a partir de fuentes.", "Relacionar las Reformas Borbónicas con la creación del Virreinato del Río de la Plata en 1776."],
   de:["Se analiza el artículo 1 de la Declaración: qué derechos proclama, contra qué orden se escribe y quiénes quedaron afuera (mujeres, personas esclavizadas en las colonias).", "Con la figura de la doble revolución, se explican los cambios en la producción (máquina de vapor, fábricas, obreros) y en la política (soberanía popular, derechos).", "En grupos leen textos breves de Montesquieu y Rousseau y anotan qué idea de gobierno proponen.", "Se explican las Reformas Borbónicas y la creación del Virreinato del Río de la Plata (1776), y se ubica en un mapa la nueva capital, Buenos Aires.", "Debate: ¿qué tienen que ver las revoluciones europeas con lo que pasaría en el Río de la Plata en 1810? Cada grupo argumenta su respuesta."],
   ci:["Se completa un cuadro de dos columnas: cambios económicos y cambios políticos de la época.", "Cada estudiante elige un artículo de la Declaración y explica si hoy se cumple en su barrio."],
   cr:"Explica los cambios que produjeron la Revolución Industrial y la Revolución Francesa.",
   nap:["Revolución Francesa", "Revolución Industrial", "Sistema colonial español"], fig:["his145-revoluciones"]},
  {a:["8"], k:/^independencias americanas/,
   f:"«… es voluntad unánime e indubitable de estas Provincias romper los violentos vínculos que las ligaban a los reyes de España, recuperar los derechos de que fueron despojadas, e investirse del alto carácter de una nación libre e independiente del rey Fernando VII, sus sucesores y metrópoli.»",
   fu:"Acta de la Independencia, San Miguel de Tucumán, 9 de julio de 1816",
   q:"¿Por qué se reunieron en Tucumán y no en Buenos Aires? ¿Qué quiere decir «recuperar los derechos de que fueron despojadas»? ¿Qué pasó entre 1810 y 1816?",
   og:"Que los estudiantes expliquen las revoluciones de 1810 y los procesos independentistas americanos como procesos multicausales, y reconozcan los conflictos entre caudillos y proyectos de organización nacional que siguieron a la independencia.",
   ob:["Explicar las causas externas e internas de la Revolución de Mayo.", "Ubicar en una línea de tiempo los hechos principales entre 1810 y 1820, incluido el Congreso de Tucumán.", "Analizar el Acta de la Independencia como fuente: quién la firma, a quién se dirige y qué decide.", "Comparar los proyectos de organización nacional en disputa después de 1820."],
   de:["Se analiza el Acta de la Independencia: quiénes la firmaron, qué provincias estaban representadas y cuáles no, y por qué el Congreso se reunió en Tucumán.", "Con el esquema de causas de la Revolución de Mayo, se distinguen causas externas e internas y se discute cuál pesó más.", "En grupos arman una línea de tiempo 1810-1820 con las expediciones al Alto Perú, la batalla de Tucumán (1812), el Congreso (1816) y el cruce de los Andes (1817).", "Se compara el proceso del Río de la Plata con otro proceso independentista americano (México o el norte de América del Sur).", "Se presentan las posturas de unitarios y federales y el papel de los caudillos; cada grupo argumenta qué proyecto defendería y por qué."],
   ci:["Cada estudiante responde en tres renglones por qué la independencia se declaró en 1816 y no en 1810.", "Se completa el esquema de síntesis en el pizarrón con causas, hechos y consecuencias."],
   cr:"Explica las causas de las revoluciones de 1810 distinguiendo causas externas e internas.",
   nap:["Independencias hispanoamericanas", "Primeros intentos de organización"], fig:["h-indep", "h-esq-mayo", "h-mayo"]},
  {a:["9"], k:/^modernizacion latinoamericana/,
   f:"«… con el objeto de constituir la unión nacional, afianzar la justicia, consolidar la paz interior, proveer a la defensa común, promover el bienestar general, y asegurar los beneficios de la libertad, para nosotros, para nuestra posteridad, y para todos los hombres del mundo que quieran habitar en el suelo argentino…»",
   fu:"Preámbulo de la Constitución Nacional, 1853",
   q:"¿A quiénes invita el preámbulo a vivir en la Argentina? ¿Por qué un país querría atraer gente de otros lugares? ¿Quiénes votaban en esa época?",
   og:"Que los estudiantes expliquen la modernización latinoamericana en el caso argentino (1853-1916): la Constitución, el modelo agroexportador, la inmigración y la Ley Sáenz Peña.",
   ob:["Analizar la Constitución de 1853 como base de la organización del Estado nacional.", "Explicar el funcionamiento del modelo agroexportador y el papel del Estado liberal.", "Relacionar la inmigración masiva con los cambios sociales y los nuevos conflictos.", "Explicar la Ley Sáenz Peña (1912) y sus efectos en la ampliación de la ciudadanía."],
   de:["Se presenta la modernización latinoamericana de fines del siglo XIX y se analiza el caso argentino a partir del preámbulo: qué objetivos se propone la Constitución y por qué invita a «todos los hombres del mundo».", "Con el esquema del modelo agroexportador se explica qué exportaba la Argentina, qué importaba y qué papel cumplían los ferrocarriles; se relaciona con la llegada del tren a Tucumán en 1876 y el crecimiento de los ingenios.", "Lectura de datos de los censos de 1869, 1895 y 1914 sobre población e inmigrantes; los grupos explican qué cambió.", "Se presentan los conflictos de la época (huelgas, Ley de Residencia, conventillos) y la crisis del régimen oligárquico.", "Se analiza la Ley Sáenz Peña (voto secreto y obligatorio para los varones argentinos); debate: ¿fue una democracia plena? Cada grupo argumenta qué efectos tuvo en la ampliación de la ciudadanía y quiénes quedaban afuera."],
   ci:["Se completa una línea de tiempo 1853-1916 con la Constitución, la federalización de Buenos Aires, la Ley Sáenz Peña y la elección de Yrigoyen.", "Cada estudiante anota quiénes seguían sin votar en 1916."],
   cr:"Explica el funcionamiento del modelo agroexportador argentino.",
   nap:["Construcción del Estado argentino", "Economía agroexportadora", "Reconfiguración social", "Crisis del régimen oligárquico"], fig:["h-estado", "h-esq-agro", "h-agro"]},
  /* Decreto-ley 33.302/45, art. 45: argentina.gob.ar/normativa/nacional/decreto_ley-33302-1945-96344/texto. FOTIA y los 28 ingenios: ri.conicet.gov.ar/handle/11336/143783. */
  {v301:"octubre", a:["9"], k:/^conflictos internacionales y transformaciones sociales/,
   f:"«Todos los empleadores […] están obligados a pagarles el 31 de diciembre de cada año y a partir del 31 de diciembre de 1945, inclusive, a sus empleados y obreros un sueldo anual complementario por lo menos.»",
   fu:"Decreto-ley 33.302, artículo 45, 20 de diciembre de 1945",
   q:"¿A quién obliga el decreto y qué ganan los trabajadores? ¿Cómo llamamos hoy a ese sueldo? ¿Por qué el Estado empezó a ocuparse de esto en esos años?",
   og:"Que los estudiantes expliquen cómo la crisis de 1929 y la Segunda Guerra Mundial impulsaron la industrialización y la migración interna, y analicen el Estado Benefactor peronista.",
   ob:["Explicar los efectos de la crisis de 1929 en la economía agroexportadora argentina.", "Relacionar la industrialización por sustitución de importaciones con la migración interna.", "Caracterizar el Estado Benefactor y las políticas sociales del peronismo.", "Analizar el 17 de octubre de 1945 desde fuentes con distintos puntos de vista."],
   de:["Se analiza el artículo: a quién obliga, a quiénes alcanza y desde cuándo. Se lo ubica en el tiempo, dos meses después del 17 de octubre de 1945, y cada grupo anota qué sabe de esa fecha y qué necesita averiguar.", "Con el esquema de la sustitución de importaciones se explica la cadena: crisis de 1929, caída de exportaciones, fábricas locales y migración interna. Se suma el caso de Tucumán: en mayo de 1944, los sindicatos de los ingenios se unieron en la Federación Obrera Tucumana de la Industria Azucarera (FOTIA).", "Lectura de un texto sobre la Segunda Guerra Mundial y sus efectos en el comercio argentino.", "Se comparan dos fuentes sobre el 17 de octubre de 1945 (una crónica favorable y una crítica); cada grupo identifica el punto de vista de cada autor.", "Se analizan derechos del período (el sueldo anual complementario de 1945 y el voto femenino de 1947) y se debate qué significaba el Estado Benefactor; cada grupo argumenta con datos."],
   ci:["Se completa una línea de tiempo 1929-1955 con la crisis, la guerra, el 17 de octubre y las presidencias de Perón.", "Cada estudiante escribe qué derecho de esa época sigue vigente hoy."],
   cr:"Explica la relación entre la crisis de 1929, la industrialización y la migración interna.",
   nap:["Producción, distribución, consumo", "Estado argentino, esfera pública", "Transformaciones de los años veinte"], fig:["h-esq-d30", "h-d30", "h-peronismo"]},
  {a:["9"], k:/^democracias y dictaduras/,
   f:"Golpes de Estado en el Cono Sur: Brasil, 1964. Argentina, 1966. Chile, 11 de septiembre de 1973. Uruguay, junio de 1973. Argentina, 24 de marzo de 1976. En 1975 las dictaduras de la región coordinaron la persecución de opositores en lo que se conoció como Plan Cóndor.",
   fu:"cronología preparada para la clase",
   q:"¿Por qué hubo tantos golpes en tan pocos años y en países vecinos? ¿Qué tenía que ver lo que pasaba en el mundo? ¿Qué significa que se coordinaran?",
   og:"Que los estudiantes analicen la alternancia entre democracias y dictaduras en América Latina en el siglo XX, en relación con las revoluciones y la Guerra Fría.",
   ob:["Explicar las causas y los cambios de la Revolución Mexicana (1910) y de la Revolución Cubana (1959).", "Relacionar la Guerra Fría con la ola de dictaduras militares en el Cono Sur.", "Caracterizar el terrorismo de Estado y la coordinación represiva del Plan Cóndor.", "Comparar el funcionamiento de un gobierno democrático y de una dictadura."],
   de:["Se ubican en un mapa de América del Sur los golpes de la cronología del inicio y se arma una línea de tiempo con colores para democracias y dictaduras.", "En grupos leen textos breves sobre la Revolución Mexicana y la Revolución Cubana y completan un cuadro: causas, actores, cambios y repercusión en América Latina.", "Se explica la Guerra Fría y la Doctrina de Seguridad Nacional: por qué Estados Unidos apoyó a gobiernos militares.", "Se define terrorismo de Estado y se analizan testimonios del informe Nunca Más; se presenta el Plan Cóndor.", "Con un cuadro comparativo entre democracia y dictadura (división de poderes, elecciones, libertad de prensa, derechos), cada grupo argumenta por qué la democracia es un valor."],
   ci:["Cada estudiante completa la frase «En una dictadura no hay…» con tres ejemplos de la clase.", "Se suma la línea de tiempo coloreada a la carpeta."],
   cr:"Relaciona la Guerra Fría con las dictaduras latinoamericanas.",
   nap:["Derechos, deberes, vulneraciones", "Estado argentino, esfera pública", "Identidad, memoria colectiva"], fig:["his145-golpes", "h-dictadura"]},
  {a:["9"], k:/^argentina y (la )?construccion democratica/,
   f:"«Con la democracia no solo se vota, sino que también se come, se educa y se cura.» El 10 de diciembre de 1983 Raúl Alfonsín asumió la presidencia después de siete años de dictadura.",
   fu:"frase de la campaña de Raúl Alfonsín, 1983",
   q:"¿Qué esperaba la gente de la democracia en 1983? ¿Se cumplió esa promesa? ¿Qué cosas siguen pendientes?",
   og:"Que los estudiantes expliquen la transición democrática y los cambios de la Argentina entre 1983 y 2001: el alfonsinismo, las reformas neoliberales y las crisis económicas.",
   ob:["Caracterizar la transición democrática y el gobierno de Alfonsín, incluido el Juicio a las Juntas de 1985.", "Explicar la hiperinflación de 1989 y las reformas neoliberales de los años noventa.", "Analizar la crisis de 2001 y sus consecuencias sociales.", "Reconocer los cambios en las relaciones entre el Estado y los sindicatos, y en la vida cotidiana y la cultura."],
   de:["Se analiza la frase del inicio y se arma con el grupo una lista de lo que se esperaba de la democracia; queda en el pizarrón.", "Con la línea de tiempo 1983-2001 se ubican el Juicio a las Juntas, la hiperinflación, la convertibilidad, las privatizaciones y la crisis de diciembre de 2001.", "En grupos leen fuentes sobre las privatizaciones y el desempleo en los años noventa; se averigua qué pasó en esos años con los talleres ferroviarios de Tafí Viejo.", "Se analizan las relaciones entre el gobierno y los sindicatos en cada etapa (paros generales, flexibilización laboral).", "Debate: ¿la democracia cumplió la promesa de 1983? Cada grupo argumenta con datos de la clase."],
   ci:["Se vuelve a la lista del inicio y se marca qué se cumplió, qué no y qué cambió.", "Cada estudiante entrevista a un adulto sobre la crisis de 2001 para la próxima clase."],
   cr:"Explica los cambios políticos y económicos de la Argentina entre 1983 y 2001.",
   nap:["Estado argentino, esfera pública", "Producción, distribución, consumo", "Estratificación social"], fig:["h-democracia"]},
  {a:["10", "11", "12"], k:/^argentina en el siglo xix/,
   f:"«En América gobernar es poblar.» Juan Bautista Alberdi escribió esta frase en 1852, poco después de la batalla de Caseros, en un libro que serviría de base para la Constitución de 1853.",
   fu:"Juan Bautista Alberdi, Bases y puntos de partida para la organización política de la República Argentina, 1852",
   q:"¿Por qué Alberdi pensaba que hacía falta poblar? ¿Estaba vacío el territorio? ¿Qué hacía falta para que existiera un Estado nacional?",
   og:"Que los estudiantes expliquen la construcción del Estado nacional argentino en el siglo XIX, sus atributos y los actores que quedaron excluidos.",
   ob:["Explicar los conflictos entre unitarios y federales y el papel de las provincias y de Buenos Aires.", "Identificar los atributos del Estado nacional: territorio, ejército, moneda, leyes y administración.", "Ubicar en el tiempo los hechos clave de la organización nacional entre 1852 y 1880.", "Analizar las campañas militares sobre territorios indígenas como parte de la expansión del Estado."],
   de:["Se analiza la frase de Alberdi: qué proyecto de país supone, quiénes cuentan como población y quiénes no.", "Con la línea de tiempo 1820-1880 se ubican Caseros, la Constitución de 1853, Pavón, las presidencias de Mitre, Sarmiento y Avellaneda, la llegada del tren a Tucumán en 1876 y la federalización de Buenos Aires en 1880.", "En grupos completan un cuadro con los atributos del Estado (territorio, ejército, moneda, leyes, educación) y una medida del período que construyó cada uno.", "Se leen fuentes sobre la Conquista del Desierto y la Guerra del Paraguay; cada grupo identifica el punto de vista del autor.", "Se debate qué significó la consolidación del Estado para las provincias del interior y para los pueblos indígenas; cada grupo fundamenta su postura."],
   ci:["Se completa el esquema de los atributos del Estado en el pizarrón.", "Cada estudiante responde: ¿el Estado nacional se construyó con todos o contra algunos? Fundamentá en tres renglones."],
   cr:"Explica cómo se construyó el Estado nacional argentino a partir de sus atributos.",
   nap:["Nociones temporales", "Problemas sociales desde la multicausalidad"], fig:["h-estado", "h-federal"]},
  /* Extranjeros sobre el total de la población (12,1; 25,4 y 29,9 %): INDEC. Casi cinco millones de migrantes entre 1857 y 1914: ri.conicet.gov.ar/handle/11336/236606. Huelga de 1907: Archivo General de la Nación, «Escobas y techos». */
  {v301:"censo", a:["10", "11", "12"], k:/^modelo agroexportador/,
   f:"En el censo de 1914, casi tres de cada diez habitantes de la Argentina habían nacido en otro país. Entre 1857 y ese año habían llegado casi cinco millones de migrantes. En 1907, en Buenos Aires, hubo cien inquilinatos en huelga durante tres meses; el Archivo General de la Nación guarda fotos de esos conventillos.",
   fu:"datos del INDEC, del CONICET y del Archivo General de la Nación",
   q:"¿Por qué venía tanta gente a la Argentina? ¿De dónde venía? ¿Qué encontraba al llegar? ¿Tienen antepasados inmigrantes?",
   og:"Que los estudiantes expliquen el modelo agroexportador argentino (1880-1930) y relacionen la inmigración masiva con los cambios sociales de la época.",
   ob:["Explicar el funcionamiento del modelo agroexportador y la división internacional del trabajo.", "Analizar datos censales sobre la inmigración y su distribución en el territorio.", "Describir las condiciones de vida de los inmigrantes y los conflictos obreros de la época.", "Reconocer las particularidades de economías regionales como la azucarera de Tucumán."],
   de:["Se analizan en un gráfico de barras los datos de tres censos: los nacidos en otro país eran el 12,1 % de la población en 1869, el 25,4 % en 1895 y el 29,9 % en 1914.", "Con el esquema del modelo agroexportador se explica qué exportaba la Argentina, qué importaba y por qué llegaban inmigrantes; se discute qué pasa si los compradores dejan de comprar.", "Lectura de fuentes sobre los conventillos y la huelga de inquilinos de 1907; los grupos identifican problemas y reclamos.", "Se compara la economía de la pampa húmeda con la azucarera de Tucumán: mano de obra, mercado (interno o externo) y papel del ferrocarril.", "Cada grupo argumenta si el modelo benefició a todos o solo a algunos sectores."],
   ci:["Se arma en la carpeta un mapa con las regiones del modelo y sus productos.", "Cada estudiante pregunta en su casa si tiene antepasados inmigrantes y de dónde vinieron."],
   cr:"Relaciona la inmigración masiva con los cambios sociales de la época.",
   nap:["Economías primario-exportadoras", "Lectura crítica de fuentes"], fig:["h-esq-agro", "h-agro"]},
  {a:["10", "11", "12"], k:/^revolucion industrial/,
   f:"En 1914, casi toda África estaba repartida entre potencias europeas. Solo dos países, Etiopía y Liberia, eran independientes. Las fronteras de muchas colonias se habían dibujado en Europa, en la Conferencia de Berlín de 1884-1885, sin que asistiera ningún africano.",
   fu:"situación escrita para la clase",
   q:"¿Por qué las potencias europeas querían territorios en África y en Asia? ¿Qué tiene que ver esto con las fábricas inglesas? ¿Por qué hay fronteras rectas en el mapa de África?",
   og:"Que los estudiantes relacionen la Revolución Industrial con la expansión imperialista de fines del siglo XIX y expliquen el reparto colonial de África y Asia.",
   ob:["Explicar los cambios técnicos, económicos y sociales de la Revolución Industrial.", "Relacionar la segunda Revolución Industrial con la búsqueda de materias primas, mercados y colonias.", "Analizar el reparto de África y Asia y las justificaciones del imperialismo.", "Reconocer la competencia entre potencias como una de las causas de la Primera Guerra Mundial."],
   de:["Se compara un mapa de África de 1880 con uno de 1914 y se anota qué potencia dominaba cada región.", "Lectura guiada sobre la Revolución Industrial: máquina de vapor, fábricas, ferrocarril, nuevas clases sociales y condiciones de trabajo.", "Con el esquema del imperialismo se explica la cadena: industria que necesita materias primas y mercados, competencia entre potencias, reparto colonial.", "Se analiza una fuente de la época que justifica la dominación (la idea de «la carga del hombre blanco») y se identifica el punto de vista del autor.", "Debate: ¿cómo se relaciona la competencia imperialista con la Primera Guerra Mundial? Cada grupo argumenta con datos."],
   ci:["Cada estudiante explica en tres renglones la relación entre una fábrica de Manchester y una mina en África.", "Se completa la línea de tiempo 1870-1914 en la carpeta."],
   cr:"Relaciona la Revolución Industrial con la expansión imperialista.",
   nap:["Expansión imperialista", "Problemas sociales desde la multicausalidad"], fig:["his145-imperialismo", "h-mundo"]},
  {a:["10", "11", "12"], k:/^siglo xx/,
   f:"El jueves 24 de octubre de 1929 las acciones de la Bolsa de Nueva York se derrumbaron. En pocos meses cerraron bancos y fábricas en Estados Unidos y en Europa, y los países que vendían materias primas, como la Argentina, vieron caer el precio de sus exportaciones.",
   fu:"situación escrita para la clase",
   q:"¿Cómo puede una crisis en Nueva York llegar a un campo de la Argentina? ¿Qué pasa con los trabajadores cuando cierran las fábricas? ¿Qué tiene que ver con una guerra diez años después?",
   og:"Que los estudiantes expliquen las dos guerras mundiales y la crisis de 1929 como procesos encadenados, y caractericen los totalitarismos.",
   ob:["Explicar las causas y consecuencias de la Primera Guerra Mundial.", "Analizar la crisis de 1929 y las respuestas de los Estados: keynesianismo y proteccionismo.", "Caracterizar los totalitarismos (fascismo, nazismo y estalinismo) y su relación con la crisis.", "Explicar las consecuencias de la Segunda Guerra Mundial, incluido el Holocausto."],
   de:["Se arma con el grupo una cadena de consecuencias de la crisis de 1929 a partir de la situación del inicio, de Nueva York al campo argentino.", "Con la línea de tiempo 1870-1945 se ubican la Primera Guerra Mundial, la Revolución Rusa, la crisis de 1929, el ascenso del nazismo y la Segunda Guerra Mundial.", "En grupos leen textos breves sobre fascismo, nazismo y estalinismo, y completan un cuadro: partido único, líder, propaganda, persecución de opositores.", "Se analiza el New Deal como ejemplo de keynesianismo: qué hacía el Estado para salir de la crisis.", "Se trabaja con testimonios del Holocausto y se discute por qué se recuerda; cada grupo fundamenta qué enseñanza deja."],
   ci:["Se completa el esquema que une la crisis de 1929 con los totalitarismos y la guerra.", "Cada estudiante escribe una pregunta que le haría a una persona que vivió la Segunda Guerra Mundial."],
   cr:"Explica la crisis de 1929 y las guerras mundiales como procesos relacionados.",
   nap:["Crisis de 1929", "Expansión imperialista"], fig:["h-mundo", "h-esq-d30"]},
  /* El voto secreto y obligatorio es de la ley 8.871, de 1912; en 1916 se lo usó por primera vez para elegir presidente. */
  {v301:"voto1916", a:["10", "11", "12"], k:/^argentina entre 1916 y 1955/,
   f:"En 1916 se eligió por primera vez presidente con el voto secreto y obligatorio de los varones, que había establecido la Ley Sáenz Peña en 1912, y ganó Hipólito Yrigoyen. En 1930 un golpe de Estado lo derrocó. En 1947 la Ley 13.010 reconoció el voto de las mujeres, que votaron por primera vez en una elección nacional en 1951. En 1955 otro golpe derrocó a Perón.",
   fu:"cronología preparada para la clase",
   q:"¿Quiénes podían votar en 1916, en 1930 y en 1951? ¿Por qué la democracia se interrumpió dos veces? ¿Qué cambió en la vida de las mujeres con el voto?",
   og:"Que los estudiantes expliquen la Argentina entre 1916 y 1955 como una etapa de ampliación de la ciudadanía y de golpes de Estado.",
   ob:["Caracterizar los gobiernos radicales (1916-1930) y los conflictos sociales de la época.", "Explicar el golpe de 1930 y el fraude de la década infame.", "Analizar el peronismo: industrialización, derechos sociales, voto femenino y conflictos políticos.", "Relacionar la ampliación de la ciudadanía con las interrupciones del orden democrático."],
   de:["Se construye con el grupo una línea de tiempo de la Argentina entre 1916 y 1955 a partir de la cronología del inicio, marcando con colores gobiernos elegidos y golpes de Estado.", "Lectura de fuentes sobre la Semana Trágica (1919) y la Patagonia rebelde; los grupos identifican actores y reclamos.", "Se analiza la década infame: golpe de 1930, fraude patriótico y pacto Roca-Runciman.", "Se trabaja el peronismo con fuentes de distinto signo (un discurso, una caricatura opositora) y se identifica el punto de vista de cada una.", "Se analiza la Ley 13.010 del voto femenino y el papel de Eva Perón; debate: ¿qué significa ampliar la ciudadanía? Cada grupo argumenta."],
   ci:["Se completa en el pizarrón un cuadro de quiénes podían votar en 1912, 1930 y 1951.", "Cada estudiante explica un cambio y una continuidad del período."],
   cr:"Explica la ampliación de la ciudadanía entre 1916 y 1955.",
   nap:["Economías primario-exportadoras", "Populismos latinoamericanos", "Industrialización sustitutiva"], fig:["h-radical", "h-peronismo"]},
  /* un.org, «From Independence to Long-term Stability»: en septiembre de 1960 ingresaron a la ONU 17 Estados, 16 de África. */
  {v301:"africa", a:["10", "11", "12"], k:/^guerra fria/,
   f:"En agosto de 1961 apareció de un día para el otro un muro que partía Berlín en dos. Del otro lado quedaron vecinos, parientes y lugares de trabajo. El muro duró 28 años, hasta el 9 de noviembre de 1989. En esos mismos años, decenas de países de África y Asia se independizaron: en 1960 ingresaron a las Naciones Unidas dieciséis países africanos.",
   fu:"situación escrita para la clase",
   q:"¿Por qué se levantó un muro en una ciudad? ¿Quiénes estaban enfrentados? ¿Por qué se la llama «fría» si hubo guerras en muchos lugares?",
   og:"Que los estudiantes expliquen la Guerra Fría como enfrentamiento entre dos bloques, con sus repercusiones en América Latina, y analicen la descolonización de Asia y África.",
   ob:["Caracterizar los dos bloques de la Guerra Fría: sistemas económicos, alianzas militares y zonas de influencia.", "Explicar conflictos de la Guerra Fría como la crisis de los misiles de 1962.", "Analizar la Revolución Cubana y su repercusión en América Latina.", "Explicar los procesos de descolonización de Asia y África y el surgimiento del Tercer Mundo."],
   de:["Se ubica Berlín en un mapa de Europa de 1961 y se marcan los dos bloques; los estudiantes explican por qué una ciudad quedó dividida.", "Con el esquema de los bloques se completa un cuadro: capitalismo y socialismo, OTAN y Pacto de Varsovia, líderes y zonas de influencia.", "Se analiza la crisis de los misiles de 1962 como el momento de mayor riesgo nuclear.", "Lectura sobre la Revolución Cubana (1959) y la respuesta de Estados Unidos en América Latina (Alianza para el Progreso, apoyo a gobiernos militares).", "En grupos estudian la independencia de la India (1947) y la de Argelia (1962), y argumentan por qué fueron distintas."],
   ci:["Se completa un mapa del mundo con colores para los dos bloques y los países no alineados.", "Cada estudiante explica en tres renglones por qué la Guerra Fría llegó a América Latina."],
   cr:"Caracteriza los bloques enfrentados en la Guerra Fría.",
   nap:["Guerra Fría", "Problemas sociales desde la multicausalidad"], fig:["his145-guerrafria"]},
  /* Once ingenios cerrados, 17.871 puestos menos en las fábricas y migración neta de -167.210 personas en la década de 1960: Osatinsky, ri.conicet.gov.ar/handle/11336/62758. Siete ingenios: ley 16.926. */
  {v301:"ingenios", a:["10", "11", "12"], k:/^argentina entre 1955 y 1983/,
   f:"El 22 de agosto de 1966 el gobierno de Onganía intervino siete ingenios tucumanos. Hacia 1968 ya habían cerrado once, y en las fábricas azucareras de la provincia se habían perdido más de 17.000 puestos de trabajo. En esa década, la cantidad de gente que se fue de Tucumán superó en unas 167.000 personas a la que llegó.",
   fu:"datos de la Ley 16.926 y de Osatinsky, 2012 (CONICET)",
   q:"¿Qué pasa con un pueblo cuando cierra la fábrica que le daba trabajo? ¿Quién tomó esa decisión y sin qué controles? ¿Cómo respondieron los trabajadores?",
   og:"Que los estudiantes expliquen la inestabilidad política de la Argentina entre 1955 y 1983, con el cierre de los ingenios tucumanos como caso.",
   ob:["Explicar la proscripción del peronismo y la alternancia entre gobiernos civiles débiles y golpes militares.", "Analizar el cierre de los ingenios tucumanos (1966-1968) y sus consecuencias sociales.", "Reconocer la movilización social y la violencia política entre 1969 y 1976.", "Caracterizar la última dictadura militar y el terrorismo de Estado."],
   de:["Con la línea de tiempo de la Argentina entre 1955 y 1983 se ubican el golpe de 1955, los gobiernos de Frondizi e Illia, la dictadura de Onganía, el Cordobazo (1969) y el retorno de Perón (1973).", "Con el esquema de actores del cierre de ingenios, los grupos identifican qué decidió cada uno y qué intereses tenía.", "Se leen testimonios de trabajadores y vecinos de los pueblos azucareros; los grupos anotan consecuencias: desempleo, migración, cierre de escuelas y comercios.", "Se explica la violencia política de los años setenta y el Operativo Independencia (1975) en Tucumán como antecedente del terrorismo de Estado.", "Se caracteriza la última dictadura (1976-1983): plan económico, represión y desaparición de personas; cada grupo fundamenta por qué se habla de terrorismo de Estado."],
   ci:["Se vuelve a la pregunta del inicio y cada grupo responde qué pasó con un pueblo azucarero.", "Se completa la línea de tiempo con los golpes de 1955, 1966 y 1976."],
   cr:"Explica la inestabilidad política argentina entre 1955 y 1983.",
   nap:["Inestabilidad política argentina", "Terrorismo de Estado"], fig:["h-prosc", "h-esq-ingenios", "h-ingenios", "h-dictadura"]},
  {a:["10", "11", "12"], k:/^recuperacion democratica/,
   f:"El 10 de diciembre de 1983 asumió Raúl Alfonsín. En 2001, después de dos años de recesión, el país atravesó una de sus peores crisis: el corralito, cinco presidentes en dos semanas y más de la mitad de la población bajo la línea de pobreza en 2002. Desde 1983, sin embargo, ningún golpe interrumpió la democracia.",
   fu:"situación escrita para la clase",
   q:"¿Por qué la democracia resistió crisis tan graves? ¿Qué cambió desde 1983? ¿Qué recuerdan en sus familias de 2001?",
   og:"Que los estudiantes expliquen la recuperación democrática de 1983 y las transformaciones de la Argentina reciente, con la crisis de 2001 como punto de quiebre.",
   ob:["Caracterizar la transición democrática y el Juicio a las Juntas de 1985.", "Explicar las reformas neoliberales de los años noventa y sus efectos sociales.", "Analizar la crisis de 2001 y la recuperación posterior.", "Reconocer los nuevos derechos ampliados en la Argentina reciente."],
   de:["Se ubican en la línea de tiempo 1983-2015 los hechos del inicio y otros como la Guerra de Malvinas como antecedente, la hiperinflación de 1989 y la convertibilidad.", "En grupos leen fuentes sobre las privatizaciones y el desempleo de los años noventa, y relacionan los datos con la crisis de 2001.", "Se analizan testimonios de la crisis de 2001 (cacerolazos, piquetes, clubes del trueque) y se identifican actores y reclamos.", "Se presentan leyes de ampliación de derechos de la Argentina reciente (como la Asignación Universal por Hijo o el matrimonio igualitario) y se discute qué cambiaron.", "Debate: ¿por qué la democracia resistió? Cada grupo argumenta con datos de la clase."],
   ci:["Se completa la línea de tiempo con los principales hechos del período.", "Cada estudiante comparte lo que le contaron en su casa sobre 2001 y lo relaciona con lo trabajado."],
   cr:"Explica las transformaciones de la Argentina reciente usando datos y testimonios.",
   nap:["Transformaciones de la Argentina entre 1983", "Guerra de Malvinas y transición"], fig:["h-democracia", "h-reciente"]},
  /* Versión de la Secretaría de Derechos Humanos de la Nación (argentina.gob.ar, juicio_a_las_juntas_final_oct.pdf). */
  {v301:"strassera", a:["10", "11", "12"], k:/^memoria, verdad y justicia/,
   f:"«Quiero renunciar a toda pretensión de originalidad para cerrar esta requisitoria. Quiero utilizar una frase que no me pertenece, porque pertenece ya a todo el pueblo argentino. Señores jueces: “Nunca Más”.»",
   fu:"alegato del fiscal Julio César Strassera en el Juicio a las Juntas, 18 de septiembre de 1985, según la publicación de la Secretaría de Derechos Humanos de la Nación",
   q:"¿Por qué se juzgó a los comandantes de la dictadura? ¿Qué significa «Nunca más»? ¿Por qué el 24 de marzo es el Día de la Memoria por la Verdad y la Justicia?",
   og:"Que los estudiantes expliquen el proceso de memoria, verdad y justicia sobre el terrorismo de Estado en la Argentina y reconozcan los sitios de memoria de Tucumán.",
   ob:["Explicar qué fue el terrorismo de Estado y por qué se considera un crimen de lesa humanidad.", "Ubicar en el tiempo las etapas de la justicia: CONADEP, Juicio a las Juntas, leyes de impunidad, indultos y reapertura de los juicios.", "Reconocer el papel de los organismos de derechos humanos, como Madres y Abuelas de Plaza de Mayo.", "Identificar sitios de memoria de Tucumán, como la Escuelita de Famaillá, y su función."],
   de:["Se analiza el fragmento del alegato: quién habla, ante quién, en qué año y qué pide. Se explica por qué el terrorismo de Estado se considera un crimen de lesa humanidad, que no prescribe.", "Con la línea de tiempo de la justicia se ubican la CONADEP (1983), el Juicio a las Juntas (1985), las leyes de Punto Final y Obediencia Debida (1986-1987), los indultos (1989-1990), la anulación de las leyes (2003) y la reapertura de los juicios.", "En grupos leen fragmentos del informe Nunca Más y testimonios de Madres y Abuelas de Plaza de Mayo; cada grupo explica qué buscaban y cómo se organizaron.", "Se presenta el Operativo Independencia (1975) y la Escuelita de Famaillá como sitio de memoria; se discute por qué Tucumán tiene un lugar especial en esta historia.", "Cada grupo argumenta por qué memoria, verdad y justicia son tres palabras distintas y qué agrega cada una."],
   ci:["Se arma entre todos una propuesta para el acto del 24 de marzo en la escuela.", "Cada estudiante escribe qué significa para él o ella «Nunca más»."],
   cr:"Ubica en el tiempo las etapas del proceso de memoria, verdad y justicia.",
   nap:["Terrorismo de Estado", "Guerra de Malvinas y transición", "Lectura crítica de fuentes"], fig:["his145-memoria", "h-dictadura"]}
];

/* La clase de Historia con la fuente y las actividades del tema */
function sugerenciasV112V146(ctx){
  const o = sugerenciasV112V145(ctx);
  try {
    if (!o || state.modo !== "clase" || !his145()) return o;
    const T = hisTema145(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`${/^«/.test(T.f) ? "Se lee en voz alta esta fuente" : "Se presenta esta situación"}: ${lbComillas(T.f.replace(/^«|»$/g, ""))} (${T.fu}). Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón como hipótesis, para retomarlas al final de la clase."]);
    o.desarrollo = toList(T.de);
    o.cierre = toList(["Se retoman las hipótesis anotadas al inicio y se revisan con lo que se leyó y se trabajó.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    const q1 = o.pregunta_g;
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${q1}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Releé la fuente del inicio (${T.fu}) y respondé: ${T.q}` : l).join("\n");
    /* Criterios: el del tema en lugar del genérico, y uno por cada objetivo del tema en lugar de los de la plantilla */
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => /^identifica los actores sociales que intervinieron en|^analiza fuentes historicas relacionadas con|^ubica en el tiempo y en el espacio los procesos vinculados|^explica causas y consecuencias de/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const temaR = raicesCoh(`${ctx.tema || ""} ${val("nombre")} ${nombreMateria(ctx.materia)}`);
    T.ob.filter(x => !objetivoCubierto(x, cr, temaR)).map(criterioDeObjetivo).filter(Boolean).forEach(c => { if (!cr.some(k => norm(k) === norm(c))) cr.push(sinPunto(c)); });
    o.criterios = toList([...new Set(cr)].slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) ? (rub ? fila : sinPunto(T.cr)) : l).filter(l => !dePlantilla(l)).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugHis145", e, "aviso"); }
  return o;
}

function napSugeridosV146(materia, anio, pesos, max, anual){
  const R = napSugeridosV145(materia, anio, pesos, max, anual);
  try {
    if (anual || materia !== "historia" || !his145()) return R;
    const T = hisTema145(), D = T && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    T.nap.forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Historia nuevas (historia mundial y tiempo histórico) */
const c145 = (x, y, w, h, f, b, L, o) => hisCaja(x, y, w, h, f, b, L, o || {fs:14, b1:1});
const t145 = (o, t) => ftT(400, 34, t, {a:"middle", fs:22, b:true}) + o;
const pie145 = (o, t) => ftSvg(o + ftT(400, 470, t, {a:"middle", fs:14, b:true, c:FT_SUAVE}) + ftT(40, 492, "Esquema de Lapacho.", {fs:12, c:FT_SUAVE}));
const FIG145 = [
  {id:"his145-tiempo", mat:"historia", t:"Tiempo histórico: siglos, antes y después de Cristo, y fuentes", k:/^historia$/, svg:() => {
    let o = `<line x1="50" y1="140" x2="750" y2="140" stroke="${FT_TINTA}" stroke-width="3"/><path d="M766 140 l-16 -8 v16z" fill="${FT_TINTA}"/>`;
    [[90, "3000 a. C.", "escritura"], [250, "500 a. C.", "Atenas"], [400, "año 1", ""], [520, "1565", "Ibatín"], [610, "1816", "Independencia"], [700, "hoy", ""]].forEach(([x, a, h], i) => {
      o += `<circle cx="${x}" cy="140" r="8" fill="${i === 2 ? FT_ROJO : FT_AZUL}"/>` + ftT(x, 118, a, {a:"middle", fs:14, b:true}) + (h ? ftT(x, 168, h, {a:"middle", fs:13, c:FT_SUAVE}) : "");
    });
    o += ftT(230, 200, "antes de Cristo (a. C.): se cuenta hacia atrás", {a:"middle", fs:13, c:FT_ROJO}) + ftT(580, 200, "después de Cristo (d. C.)", {a:"middle", fs:13, c:FT_ROJO});
    o += c145(30, 222, 740, 50, HIS_CLARO.naranja, FT_NARANJA, ["Siglo = 100 años. El año 1816 está en el siglo XIX (del 1801 al 1900)."], {fs:15});
    o += c145(30, 290, 360, 160, HIS_CLARO.azul, FT_AZUL, ["Fuentes primarias", "producidas en la época:", "el acta de 1816, una carta,", "una foto de 1869, un objeto"]);
    o += c145(410, 290, 360, 160, HIS_CLARO.verde, FT_VERDE, ["Fuentes secundarias", "escritas después, por quien", "estudia el pasado: el manual,", "un libro de historia, un documental"]);
    return ftSvg(t145(o, "¿Cuándo pasó y cómo lo sabemos?") + ftT(40, 482, "Esquema de Lapacho. Las distancias no son proporcionales al tiempo. A toda fuente se le pregunta: quién, cuándo y para qué.", {fs:12, c:FT_SUAVE})); }},
  {id:"his145-neolitico", mat:"historia", t:"De la caza y la recolección a la agricultura: excedente y división del trabajo", k:/primeras sociedades/, svg:() => {
    const P = [["Cazadores y", "recolectores", "nómadas", HIS_CLARO.gris, FT_SUAVE], ["Agricultura y", "domesticación", "de animales", HIS_CLARO.verde, FT_VERDE], ["Sedentarismo:", "aldeas y", "graneros", HIS_CLARO.verde, FT_VERDE], ["Excedente:", "se produce más", "de lo que se come", HIS_CLARO.naranja, FT_NARANJA]];
    let o = "";
    P.forEach(([a, b, c, f, bo], i) => { const x = 22 + i * 194; o += c145(x, 80, 172, 110, f, bo, [a, b, c]); if (i < 3) o += ftFlecha(x + 174, 135, x + 192, 135, FT_TINTA, 2.5); });
    o += ftFlecha(606, 194, 520, 252, FT_TINTA, 2.5) + ftFlecha(670, 194, 670, 252, FT_TINTA, 2.5);
    o += c145(380, 256, 220, 96, HIS_CLARO.azul, FT_AZUL, ["División del trabajo", "artesanos, sacerdotes,", "guerreros, agricultores"]);
    o += c145(610, 256, 170, 96, HIS_CLARO.rojo, FT_ROJO, ["Desigualdad", "quién controla", "el excedente"]);
    o += c145(22, 256, 340, 150, "#ffffff", FT_SUAVE, ["En la región", "Cueva de las Manos (Santa Cruz):", "cazadores-recolectores, hace unos 9000 años", "Menhires de Tafí (Tucumán):", "aldeas agrícolas, hace unos 2000 años"]);
    return pie145(t145(o, "Un cambio que llevó miles de años"), "La agricultura no apareció de golpe ni en todos los lugares al mismo tiempo."); }},
  {id:"his145-antiguedad", mat:"historia", t:"Atenas y Roma: quién gobernaba y quién quedaba afuera", k:/antiguedad clasica/, svg:() => {
    const C = [[30, "Atenas (siglo V a. C.)", "Democracia", ["Asamblea de ciudadanos", "varones atenienses adultos", "Afuera: mujeres, extranjeros,", "personas esclavizadas"], HIS_CLARO.azul, FT_AZUL], [285, "Roma (509-27 a. C.)", "República", ["Senado y magistrados", "elegidos; patricios y plebeyos", "Afuera: mujeres y", "personas esclavizadas"], HIS_CLARO.verde, FT_VERDE], [540, "Roma (27 a. C.-476)", "Imperio", ["El emperador concentra", "el poder; el Senado pierde", "peso. Crisis: invasiones,", "gastos y caída del 476"], HIS_CLARO.naranja, FT_NARANJA]];
    let o = "";
    C.forEach(([x, a, b, L, f, bo]) => { o += ftT(x + 115, 78, a, {a:"middle", fs:15, b:true, c:bo}) + c145(x, 90, 230, 60, f, bo, [b], {fs:20, b:true}) + c145(x, 160, 230, 150, "#ffffff", bo, L, {fs:14}); });
    o += c145(30, 330, 740, 100, HIS_CLARO.gris, FT_SUAVE, ["En las tres formas de gobierno, el trabajo de las personas esclavizadas", "sostenía la economía: campos, minas, casas y talleres."], {fs:16});
    return pie145(t145(o, "¿Quiénes decidían en la Antigüedad clásica?"), "Comparar quiénes participaban ayuda a entender qué significaba la palabra democracia."); }},
  {id:"his145-feudal", mat:"historia", t:"La sociedad feudal: señores, campesinos y obligaciones", k:/sociedad feudal/, svg:() => {
    let o = `<polygon points="400,60 560,200 240,200" fill="${HIS_CLARO.violeta}" stroke="${FT_VIOLETA}" stroke-width="2"/>`;
    o += ftT(400, 150, "Rey y nobles", {a:"middle", fs:16, b:true}) + ftT(400, 172, "«los que combaten»", {a:"middle", fs:13, c:FT_SUAVE});
    o += `<polygon points="240,206 560,206 640,290 160,290" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="2"/>` + ftT(400, 244, "Clero", {a:"middle", fs:16, b:true}) + ftT(400, 266, "«los que rezan»: cobra el diezmo", {a:"middle", fs:13, c:FT_SUAVE});
    o += `<polygon points="160,296 640,296 730,400 70,400" fill="${HIS_CLARO.verde}" stroke="${FT_VERDE}" stroke-width="2"/>` + ftT(400, 340, "Campesinos y siervos: «los que trabajan»", {a:"middle", fs:16, b:true}) + ftT(400, 366, "trabajan las tierras del señor, pagan tributos y no pueden irse del feudo", {a:"middle", fs:13, c:FT_SUAVE});
    o += c145(590, 70, 190, 110, "#ffffff", FT_SUAVE, ["El señor da", "tierra y protección", "a cambio de trabajo,", "tributos y obediencia"], {fs:13});
    o += c145(20, 70, 200, 110, "#ffffff", FT_SUAVE, ["Vasallaje:", "un noble jura", "fidelidad a otro", "y recibe un feudo"], {fs:13});
    return pie145(t145(o, "Una sociedad de órdenes"), "Se nacía en un orden y era muy difícil salir de él: la desigualdad se justificaba como voluntad de Dios."); }},
  {id:"his145-contacto", mat:"historia", t:"La expansión europea del siglo XV: causas y consecuencias", k:/contacto entre sociedades/, svg:() => {
    let o = "";
    [["Estado moderno", "el rey reúne ejército,", "impuestos y funcionarios", HIS_CLARO.azul, FT_AZUL], ["Comercio", "buscar oro, plata y", "especias sin pasar por Oriente", HIS_CLARO.naranja, FT_NARANJA], ["Técnicas", "brújula, carabela,", "cartografía", HIS_CLARO.gris, FT_SUAVE], ["Religión", "Reforma y Contrarreforma:", "evangelizar nuevas tierras", HIS_CLARO.violeta, FT_VIOLETA]].forEach(([a, b, c, f, bo], i) => { o += c145(20 + i * 192, 70, 180, 100, f, bo, [a, b, c], {fs:13, b1:1}); o += ftFlecha(110 + i * 192, 172, 400, 222, FT_TINTA, 2); });
    o += c145(230, 226, 340, 64, HIS_CLARO.rojo, FT_ROJO, ["1492: llegada de Colón a América"], {fs:18, b:true});
    o += ftFlecha(320, 292, 200, 330, FT_TINTA, 2.5) + ftFlecha(480, 292, 600, 330, FT_TINTA, 2.5);
    o += c145(30, 334, 340, 110, HIS_CLARO.azul, FT_AZUL, ["Para Europa", "metales preciosos, nuevos alimentos", "(papa, maíz, tomate), imperios", "coloniales"], {fs:13, b1:1});
    o += c145(430, 334, 340, 110, HIS_CLARO.rojo, FT_ROJO, ["Para los pueblos americanos", "conquista, trabajo forzado,", "epidemias y una caída enorme", "de la población"], {fs:13, b1:1});
    return pie145(t145(o, "¿Por qué Europa salió al océano?"), "El mismo hecho tiene consecuencias muy distintas según de qué lado del océano se lo mire."); }},
  {id:"his145-potosi", mat:"historia", t:"El espacio colonial: de Potosí a Buenos Aires, pasando por Tucumán", k:/dominacion colonial/, svg:() => {
    let o = c145(40, 80, 210, 110, HIS_CLARO.gris, FT_SUAVE, ["Potosí", "minas de plata", "trabajo de la mita"], {fs:15, b1:1});
    o += c145(300, 190, 200, 110, HIS_CLARO.verde, FT_VERDE, ["Tucumán", "mulas, carretas,", "tejidos y cueros"], {fs:15, b1:1});
    o += c145(550, 300, 210, 110, HIS_CLARO.azul, FT_AZUL, ["Buenos Aires", "puerto: comercio", "legal y contrabando"], {fs:15, b1:1});
    o += c145(560, 80, 200, 90, HIS_CLARO.naranja, FT_NARANJA, ["España", "monopolio comercial"], {fs:15, b1:1});
    o += ftFlecha(300, 230, 254, 170, FT_VERDE, 3) + ftT(220, 228, "abastece", {a:"middle", fs:13, c:FT_VERDE, b:true});
    o += ftFlecha(500, 270, 548, 320, FT_AZUL, 3) + ftFlecha(252, 110, 556, 115, FT_NARANJA, 3) + ftT(400, 100, "la plata viaja por Lima hacia España", {a:"middle", fs:13, c:FT_NARANJA, b:true});
    o += c145(40, 320, 440, 110, "#ffffff", FT_SUAVE, ["San Miguel de Tucumán", "1565: se funda en Ibatín", "1685: se traslada al sitio actual,", "sobre el camino al Alto Perú"], {fs:14, b1:1});
    return pie145(t145(o, "Todo giraba alrededor de la plata"), "Las ciudades del actual noroeste argentino crecieron abasteciendo a la minería de Potosí."); }},
  {id:"his145-revoluciones", mat:"historia", t:"La doble revolución y el Río de la Plata (fines del siglo XVIII)", k:/siglos xviii y xix/, svg:() => {
    let o = c145(30, 70, 350, 150, HIS_CLARO.azul, FT_AZUL, ["Revolución Industrial (Inglaterra)", "máquina de vapor y fábricas", "obreros y burguesía industrial", "busca materias primas y mercados"]);
    o += c145(420, 70, 350, 150, HIS_CLARO.rojo, FT_ROJO, ["Revolución Francesa (1789)", "fin de los privilegios", "soberanía del pueblo", "Declaración de los Derechos"]);
    o += c145(240, 232, 320, 56, HIS_CLARO.gris, FT_SUAVE, ["Ilustración: razón, libertad, división de poderes"], {fs:14});
    o += ftFlecha(120, 222, 200, 300, FT_TINTA, 2.5) + ftFlecha(680, 222, 600, 300, FT_TINTA, 2.5);
    o += c145(170, 304, 460, 120, HIS_CLARO.verde, FT_VERDE, ["En el Río de la Plata", "Reformas Borbónicas: más control y más impuestos", "1776: Virreinato del Río de la Plata, capital Buenos Aires", "ideas nuevas que llegan con libros y barcos"]);
    return pie145(t145(o, "Dos revoluciones que cambiaron el mundo"), "Los cambios en Europa llegaron al Río de la Plata por el comercio, las ideas y las guerras."); }},
  {id:"his145-golpes", mat:"historia", t:"Democracias y dictaduras en América Latina (1910-1990)", k:/democracias y dictaduras/, svg:() => {
    const X = a => 60 + (a - 1910) * 680 / 80;
    let o = `<line x1="50" y1="250" x2="750" y2="250" stroke="${FT_TINTA}" stroke-width="3"/>`;
    [1910, 1930, 1950, 1970, 1990].forEach(a => { o += `<line x1="${X(a)}" y1="244" x2="${X(a)}" y2="256" stroke="${FT_TINTA}" stroke-width="2"/>` + ftT(X(a), 276, String(a), {a:"middle", fs:13, c:FT_SUAVE}); });
    [[1910, "Revolución Mexicana"], [1959, "Revolución Cubana"]].forEach(([a, t], i) => { o += `<circle cx="${X(a)}" cy="250" r="8" fill="${FT_VERDE}"/>` + ftT(i ? X(a) : X(a) - 10, 150 + i * 30, t, {a:i ? "middle" : "start", fs:14, b:true, c:FT_VERDE}) + `<line x1="${X(a)}" y1="${158 + i * 30}" x2="${X(a)}" y2="240" stroke="${FT_VERDE}" stroke-width="1.5"/>`; });
    [[1964, 1985, "Brasil"], [1966, 1973, "Argentina"], [1973, 1990, "Chile"], [1973, 1985, "Uruguay"], [1976, 1983, "Argentina"]].forEach(([a, z, t], i) => { o += `<rect x="${X(a)}" y="${292 + i * 28}" width="${X(z) - X(a)}" height="20" rx="4" fill="${HIS_CLARO.rojo}" stroke="${FT_ROJO}"/>` + ftT(X(a) - 8, 307 + i * 28, `${t} ${a}-${z}`, {a:"end", fs:13, b:true, c:FT_ROJO}); });
    o += c145(30, 70, 300, 56, HIS_CLARO.azul, FT_AZUL, ["1947-1991: Guerra Fría"], {fs:15, b:true});
    o += ftT(540, 100, "1975: Plan Cóndor, coordinación represiva", {a:"middle", fs:14, b:true, c:FT_ROJO});
    return pie145(t145(o, "Revoluciones y golpes en el siglo XX"), "Las franjas rojas marcan cuánto duró cada dictadura en el Cono Sur."); }},
  {id:"his145-imperialismo", mat:"historia", t:"De la fábrica a la colonia: la lógica del imperialismo", k:/revolucion industrial/, svg:() => {
    const P = [["Industria", "más fábricas y", "más producción", HIS_CLARO.azul, FT_AZUL], ["Necesita", "materias primas", "y mercados", HIS_CLARO.naranja, FT_NARANJA], ["Competencia", "entre potencias", "industriales", HIS_CLARO.gris, FT_SUAVE], ["Reparto", "colonial de", "África y Asia", HIS_CLARO.rojo, FT_ROJO]];
    let o = "";
    P.forEach(([a, b, c, f, bo], i) => { const x = 22 + i * 194; o += c145(x, 80, 172, 110, f, bo, [a, b, c]); if (i < 3) o += ftFlecha(x + 174, 135, x + 192, 135, FT_TINTA, 2.5); });
    o += c145(30, 220, 360, 150, HIS_CLARO.verde, FT_VERDE, ["África en 1914", "Gran Bretaña y Francia, las mayores", "Alemania, Bélgica, Italia, Portugal, España", "independientes: solo Etiopía y Liberia"], {fs:14, b1:1});
    o += c145(410, 220, 360, 150, HIS_CLARO.violeta, FT_VIOLETA, ["Consecuencias", "fronteras trazadas en Europa", "trabajo forzado y saqueo", "rivalidades que llevan a la guerra de 1914"], {fs:14, b1:1});
    o += ftT(400, 410, "Conferencia de Berlín (1884-1885): se reparte África sin ningún africano en la mesa.", {a:"middle", fs:14, b:true});
    return pie145(t145(o, "¿Por qué las potencias querían colonias?"), "La segunda Revolución Industrial y el imperialismo son parte del mismo proceso."); }},
  {id:"his145-guerrafria", mat:"historia", t:"Guerra Fría: dos bloques y el Tercer Mundo", k:/guerra fria/, svg:() => {
    let o = c145(30, 70, 340, 180, HIS_CLARO.azul, FT_AZUL, ["Bloque occidental", "Estados Unidos", "capitalismo y mercado", "alianza militar: OTAN (1949)", "Plan Marshall"]);
    o += c145(430, 70, 340, 180, HIS_CLARO.rojo, FT_ROJO, ["Bloque oriental", "Unión Soviética", "socialismo y economía planificada", "alianza militar: Pacto de Varsovia (1955)", "Muro de Berlín (1961-1989)"]);
    o += ftFlecha(376, 145, 424, 145, FT_TINTA, 2.5) + ftFlecha(424, 175, 376, 175, FT_TINTA, 2.5);
    o += c145(30, 270, 740, 70, HIS_CLARO.gris, FT_SUAVE, ["No se enfrentan directamente: carrera armamentista y nuclear, guerras en otros países", "(Corea, Vietnam), crisis de los misiles en Cuba (1962)"], {fs:14});
    o += c145(30, 356, 740, 90, HIS_CLARO.verde, FT_VERDE, ["Descolonización y Tercer Mundo", "India (1947), Argelia (1962), «año de África» (1960): nuevos países que buscan", "no alinearse con ningún bloque"], {fs:14, b1:1});
    return ftSvg(t145(o, "Un mundo partido en dos (1947-1991)") + ftT(40, 482, "Esquema de Lapacho.", {fs:12, c:FT_SUAVE})); }},
  /* 2005: fallo «Simón» de la Corte, del 14 de junio. 2006: primeras sentencias de los juicios reabiertos. argentina.gob.ar, «18 años de la
     anulación de las leyes de Obediencia Debida y Punto Final», y Ministerio Público Fiscal, dossier de lesa humanidad 2022. */
  {id:"his145-memoria", mat:"historia", t:"Memoria, verdad y justicia: una línea de tiempo", k:/memoria, verdad y justicia/, svg:() => {
    const F = [["1975", "Operativo Independencia en Tucumán", FT_ROJO], ["1976", "golpe de Estado", FT_ROJO], ["1983", "CONADEP", FT_VERDE], ["1985", "Juicio a las Juntas", FT_VERDE], ["1986-87", "leyes de Punto Final y Obediencia Debida", FT_NARANJA], ["1989-90", "indultos", FT_NARANJA], ["2003", "el Congreso anula las leyes", FT_VERDE], ["2005", "la Corte declara inconstitucionales las leyes", FT_VERDE], ["2006", "primeras sentencias", FT_VERDE]];
    const x0 = 70, dx = 660 / (F.length - 1), eje = 250;
    let o = `<line x1="40" y1="${eje}" x2="760" y2="${eje}" stroke="${FT_TINTA}" stroke-width="3"/>`;
    F.forEach(([a, h, c], i) => {
      const x = x0 + i * dx, arriba = i % 2 === 0, L = hisWrap(h, 17).slice(0, 3);
      o += `<circle cx="${x}" cy="${eje}" r="8" fill="${c}"/>`;
      if (arriba){ o += `<line x1="${x}" y1="${eje - 8}" x2="${x}" y2="${eje - 36}" stroke="${c}" stroke-width="2"/>` + ftT(x, eje - 46, a, {a:"middle", fs:15, b:true, c}) + L.map((t, j) => ftT(x, eje - 112 + j * 18 + (3 - L.length) * 18, t, {a:"middle", fs:13})).join(""); }
      else { o += `<line x1="${x}" y1="${eje + 8}" x2="${x}" y2="${eje + 36}" stroke="${c}" stroke-width="2"/>` + ftT(x, eje + 56, a, {a:"middle", fs:15, b:true, c}) + L.map((t, j) => ftT(x, eje + 78 + j * 18, t, {a:"middle", fs:13})).join(""); }
    });
    o += ftT(400, 400, "Madres y Abuelas de Plaza de Mayo sostuvieron el reclamo en todas las etapas.", {a:"middle", fs:14, b:true});
    o += ftT(400, 424, "En Tucumán, la Escuelita de Famaillá es hoy un sitio de memoria.", {a:"middle", fs:14, c:FT_SUAVE});
    return pie145(t145(o, "Nunca más: un camino de más de treinta años"), "Verde: avances de verdad y justicia. Naranja: leyes e indultos que los frenaron."); }}
];

/* En Historia, las figuras del tema (antes casi ningún tema del diseño curricular tenía figura) */
function figurasTemaV146(){
  const L = figurasTemaV145();
  try {
    if (his145()){
      const T = hisTema145();
      if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean);
      return L;
    }
    return L.filter(f => !/^his145-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
function initV145(){
  try {
    FIG145.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV145", e, "aviso"); }
}
/* ============================================================
   Versión 146: Formación Ética y Ciudadana tema por tema.
   Cada tema trae una situación o un artículo para empezar, objetivos, actividades y cierre, NAP y figuras propios.
   Se suman los NAP del Ciclo Básico (antes 7.º a 9.º no tenían) y se quitan de Ética las figuras y fórmulas de Física.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado146(tema){
  try { return legado145(tema) || (!!state.leg146 && state.leg146 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV147(){ const f = fotoV146(); f.r146 = 1; f.leg146 = state.leg146 || ""; return f; }
function aplicarV147(saved){
  state.leg146 = saved && saved.v ? (saved.r146 ? (saved.leg146 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV146(saved);
}
function eti146(){ try { return mat136(val("materia")) === "etica" && !legado146(val("tema")); } catch (e) { return false; } }
function etiTema146(){
  try { const a = anio143(), tn = temaN143(val("tema")); return antes301(ETI146.find(x => x.a.includes(a) && x.k.test(tn)) || null); }
  catch (e) { logSilencioso(e); return null; }
}

/* Género: las palabras en -ión son femeninas («la opinión», «la región»), salvo ion, catión, anión, avión, camión y pocas más */
const TA_ION_M146 = new Set(["ion", "cation", "anion", "avion", "camion", "sarampion", "gorrion", "aluvion", "alcion", "zwitterion"]);
function taGenero(w0){
  try {
    const w = norm(w0).replace(/[^a-zñ]/g, "");
    if (/ion$/.test(w) && !/(cion|sion|xion)$/.test(w) && !TA_ION_M146.has(w) && !legado146(val("tema"))) return "f";
  } catch (e) { logSilencioso(e); }
  return taGeneroV146(w0);
}
/* En las ciencias sociales, «Estado» y «Constitución» como instituciones van con mayúscula («el Estado, la Constitución») */
function taParte(p){
  const r = taParteV146(p);
  try {
    if (r && r.txt && /^(Estado|Constitución)\b/.test(p) && /^(etica|historia|geografia|sociologia|economia)$/.test(String(mat136(val("materia")) || "")) && !legado146(val("tema")))
      r.txt = r.txt.replace(/^(el|la) (estado|constitución)\b/, (m, a, w) => `${a} ${w.charAt(0).toUpperCase()}${w.slice(1)}`);
  } catch (e) { logSilencioso(e); }
  return r;
}

/* {a: años, k: tema, f: situación o fuente, fu: de dónde sale, q: preguntas, og, ob, de, ci, cr, nap, fig} */
const ETI146 = [
  {v301:"mesa", a:["7"], k:/^valores, normas y convivencia/,
   f:"En el recreo, un grupo de 1.º año ocupa siempre la única mesa de ping-pong. Cuando otros piden jugar, contestan: «Llegamos primero». El acuerdo de convivencia de la escuela no dice nada sobre la mesa.",
   fu:"caso de ficción para la clase",
   q:"¿Está bien lo que hacen si ninguna norma lo prohíbe? ¿Qué valores están en juego? ¿Cómo lo resolverían?",
   og:"Que los estudiantes distingan valores y normas en situaciones de la vida escolar, y participen en la construcción de acuerdos de convivencia justos.",
   ob:["Distinguir valores, normas morales, normas sociales y normas jurídicas a partir de ejemplos cotidianos.", "Reconocer los valores en juego en una situación de conflicto escolar.", "Analizar el acuerdo de convivencia de la escuela: quién lo hizo, qué dice y qué falta.", "Proponer una norma de convivencia justa y fundamentarla con argumentos."],
   de:["A partir de la situación de la mesa de ping-pong, los estudiantes anotan qué valores aparecen (justicia, solidaridad, respeto) y qué haría falta para resolverlo.", "Con la figura de los tipos de normas, se clasifican en grupos diez ejemplos: saludar al entrar, no copiarse, usar el cinturón de seguridad, respetar el turno, no discriminar, entre otros.", "Se lee el acuerdo de convivencia de la escuela y se responde: ¿quién lo escribió?, ¿qué normas tiene?, ¿qué sanción prevé?, ¿qué situaciones no contempla?", "Cada grupo redacta una norma de convivencia para el uso de los espacios compartidos del recreo y la fundamenta con un valor.", "Debate con turnos de palabra: se comparan las propuestas y se argumenta cuál es más justa."],
   ci:["Se vota una de las propuestas para elevarla al consejo de convivencia o a preceptoría.", "Cada estudiante escribe qué diferencia hay entre una norma y un valor, con un ejemplo propio."],
   cr:"Distingue valores y tipos de normas en situaciones de la vida escolar.",
   nap:["Reflexión ética sobre situaciones", "Distinción entre normas"], fig:["et146-normas"]},
  {a:["7"], k:/^identidad y dignidad humana/,
   f:"«Todos los seres humanos nacen libres e iguales en dignidad y derechos y, dotados como están de razón y conciencia, deben comportarse fraternalmente los unos con los otros.»",
   fu:"Declaración Universal de Derechos Humanos, artículo 1, 1948",
   q:"¿Qué es la dignidad? ¿Se pierde si alguien se burla de nosotros? ¿Qué nos hace ser quienes somos?",
   og:"Que los estudiantes reconozcan la dignidad humana como fundamento de los derechos, y reflexionen sobre la construcción de su identidad personal y colectiva.",
   ob:["Explicar el concepto de dignidad humana a partir del artículo 1 de la Declaración Universal.", "Reconocer qué aspectos de la identidad se reciben y cuáles se eligen o construyen.", "Explicar el derecho a la identidad y la tarea de Abuelas de Plaza de Mayo.", "Identificar situaciones cotidianas que afectan la dignidad de las personas, como las burlas y el acoso."],
   de:["Se lee el artículo 1 de la Declaración Universal y se subrayan las palabras clave: libres, iguales, dignidad, derechos. Entre todos se escribe una definición de dignidad humana.", "Cada estudiante completa la figura de la identidad con lo que recibió (nombre, familia, lugar de nacimiento) y lo que elige o construye (gustos, amistades, proyectos).", "Se presenta el derecho a la identidad: el DNI, el nombre propio y la búsqueda de Abuelas de Plaza de Mayo de los nietos apropiados durante la dictadura.", "En grupos analizan casos breves de burlas por el aspecto, el origen o la forma de hablar, y responden qué derecho se vulnera y cómo se podría actuar.", "Se argumenta por qué la dignidad no depende de lo que una persona tiene, hace o parece."],
   ci:["Cada estudiante escribe en tres renglones qué parte de su identidad elige y cuál recibió.", "Se acuerda una frase del curso sobre la dignidad para la cartelera."],
   cr:"Explica el concepto de dignidad humana como fundamento de los derechos.",
   nap:["Derechos humanos como construcción", "Identidades"], fig:["et146-identidad"]},
  {a:["7"], k:/^derechos humanos$/,
   f:"El 10 de diciembre de 1948, después de la Segunda Guerra Mundial y del Holocausto, la Asamblea General de las Naciones Unidas aprobó la Declaración Universal de Derechos Humanos. En 1994 la Argentina le dio jerarquía constitucional, junto con otros tratados.",
   fu:"situación escrita para la clase",
   q:"¿Por qué hizo falta escribir los derechos humanos después de una guerra? ¿Valen para todas las personas? ¿Qué pasa cuando no se respetan?",
   og:"Que los estudiantes expliquen los derechos humanos como una construcción histórica, reconozcan sus características y analicen situaciones en que se respetan o se vulneran.",
   ob:["Explicar por qué se aprobó la Declaración Universal de Derechos Humanos en 1948.", "Reconocer las características de los derechos humanos: universales, inalienables, indivisibles e interdependientes.", "Identificar en noticias situaciones de respeto o vulneración de derechos humanos.", "Reconocer el papel del Estado como garante de los derechos humanos."],
   de:["Se ubica en una línea de tiempo la Segunda Guerra Mundial, el Holocausto y la Declaración de 1948, y se discute por qué los derechos humanos se escribieron en ese momento.", "Con la figura de los derechos humanos, se explica cada característica con un ejemplo: universales (de todas las personas), inalienables (no se venden ni se pierden), indivisibles e interdependientes.", "En grupos leen artículos seleccionados de la Declaración (educación, salud, trabajo, libertad de expresión) y los reescriben con sus palabras.", "Cada grupo analiza una noticia y señala qué derecho se respeta o se vulnera, quién es responsable y qué podría hacer el Estado.", "Debate: ¿alcanza con que los derechos estén escritos? Cada grupo argumenta con ejemplos."],
   ci:["Se arma en el pizarrón un cuadro con los derechos de las noticias analizadas y el responsable de garantizarlos.", "Cada estudiante elige un artículo de la Declaración y explica por qué le parece importante."],
   cr:"Explica los derechos humanos como una construcción histórica y reconoce sus características.",
   nap:["Derechos humanos como construcción", "Memoria del terrorismo de Estado"], fig:["et146-ddhh"]},
  {v301:"listas", a:["7"], k:/^participacion democratica/,
   f:"En la escuela se va a elegir el centro de estudiantes. Una lista promete «más recreos», otra «arreglar los baños y organizar un torneo». Algunos chicos de 1.º año dicen que no van a votar porque «total, deciden los de quinto».",
   fu:"caso de ficción para la clase",
   q:"¿Sirve participar si uno es de los más chicos? ¿Qué propuesta se puede cumplir? ¿Qué otras formas de participar hay además de votar?",
   og:"Que los estudiantes reconozcan formas de participación democrática en la escuela y en la comunidad, y ensayen el diálogo, la argumentación y la toma de decisiones colectivas.",
   ob:["Reconocer formas de participación en la escuela: centro de estudiantes, delegados de curso y consejo de convivencia.", "Distinguir propuestas posibles de promesas que no se pueden cumplir.", "Participar en una asamblea de curso respetando turnos y argumentando posiciones.", "Explicar por qué la participación es un derecho y una responsabilidad en una democracia."],
   de:["Se analizan las dos listas de la situación: qué proponen, si se puede cumplir, quién tendría que intervenir y qué falta saber.", "Se presenta la Ley 26.877 de centros de estudiantes y la figura de la participación; se ubican las formas de participar en la escuela y fuera de ella.", "En grupos preparan una propuesta concreta para mejorar algo de la escuela, con quién decide, qué se necesita y en cuánto tiempo.", "Se organiza una asamblea de curso con coordinador, secretario y turnos de palabra; cada grupo presenta y argumenta su propuesta.", "Se vota y se discute qué pasa con quienes quedaron en minoría: ¿la democracia es solo votar?"],
   ci:["Se elige un delegado o una delegada para llevar la propuesta ganadora.", "Cada estudiante escribe una forma de participación democrática que podría ejercer este año."],
   cr:"Reconoce formas de participación democrática en la escuela.",
   nap:["Participación ciudadana y en la escuela", "Democracia como forma"], fig:["et146-participacion"]},
  /* Ley 26.774 y Código Electoral Nacional: el artículo 12 no distingue por edad; la multa del 125 es para mayores de 18 y menores de 70. */
  {v301:"voto16", a:["8"], k:/^ciudadania democratica/,
   f:"Desde 2012, en la Argentina pueden votar los jóvenes de 16 y 17 años. El Código Electoral dice que «todo elector tiene el deber de votar», pero la multa por no hacerlo se aplica recién a los mayores de 18.",
   fu:"Ley 26.774 y Código Electoral Nacional, artículos 12 y 125",
   q:"¿Qué es ser ciudadano? ¿Empieza el día que uno vota por primera vez? ¿Por qué la ley no multa a quien no vota a los 16 o 17?",
   og:"Que los estudiantes expliquen la ciudadanía democrática como ejercicio de derechos y deberes, y analicen el voto y otras formas de participación ciudadana.",
   ob:["Explicar qué es la ciudadanía y cómo se amplió a lo largo de la historia argentina.", "Caracterizar el voto en la Argentina: universal, igual, secreto y obligatorio, sin multa para quienes tienen 16 o 17 años.", "Distinguir derechos y deberes ciudadanos a partir de la Constitución Nacional.", "Reconocer formas de participación ciudadana además del voto."],
   de:["Se analiza la situación del voto joven: qué cambió con la Ley 26.774 y qué piensan los estudiantes de votar a los 16. Se busca en la página de la Cámara Nacional Electoral cuántos jóvenes de 16 y 17 años había en el padrón de la última elección.", "Se arma una línea de tiempo de la ampliación de la ciudadanía: Ley Sáenz Peña (1912), voto femenino (1947), voto joven (2012).", "En grupos leen artículos de la Constitución sobre derechos (14) y deberes (21) y completan un cuadro de derechos y deberes ciudadanos.", "Con la figura de la participación, se ubican otras formas de ejercer la ciudadanía: iniciativa popular, consulta popular, peticiones, organizaciones.", "Debate: ¿el voto debería ser obligatorio? Cada grupo argumenta su postura."],
   ci:["Se completa el cuadro de derechos y deberes con un ejemplo de la vida cotidiana para cada uno.", "Cada estudiante responde: ¿qué haría con su voto a los 16?"],
   cr:"Explica la ciudadanía democrática como ejercicio de derechos y deberes.",
   nap:["Participación ciudadana y en la escuela", "Democracia como forma", "Derechos, deberes y garantías"], fig:["et146-participacion"]},
  {a:["8"], k:/^derechos de ninos y adolescentes/,
   f:"Durante casi un siglo, la Ley de Patronato de 1919 trató a los chicos pobres como «menores» a tutelar: un juez podía decidir su vida sin escucharlos. En 2005, la Ley 26.061 de Protección Integral los reconoció como sujetos de derechos, con derecho a opinar y a ser oídos.",
   fu:"situación escrita para la clase",
   q:"¿Qué cambia entre ser «un menor» y ser «sujeto de derechos»? ¿Qué derechos tienen ustedes hoy? ¿A quién recurren si no se cumplen?",
   og:"Que los estudiantes expliquen sus derechos como niños, niñas y adolescentes, el paradigma de la protección integral y los organismos a los que pueden recurrir.",
   ob:["Explicar el paso del paradigma del patronato al de la protección integral.", "Reconocer los derechos de la Convención sobre los Derechos del Niño y de la Ley 26.061.", "Analizar situaciones en que se vulneran derechos de adolescentes, como el trabajo infantil.", "Identificar organismos y adultos a los que se puede recurrir para proteger un derecho."],
   de:["Con la figura del cambio de paradigma, se compara la Ley de Patronato con la Ley 26.061: cómo se nombra a los chicos, quién decide y si se los escucha.", "En grupos leen artículos de la Convención sobre los Derechos del Niño (1989) y de la Ley 26.061, y los reescriben en lenguaje adolescente.", "Se analizan casos: un chico de 13 años que trabaja en la cosecha, una chica a la que no le dejan opinar sobre con quién vivir, un estudiante que no puede ir a la escuela; cada grupo identifica el derecho vulnerado.", "Se presenta la prohibición del trabajo infantil antes de los 16 años y se discute por qué existe.", "Cada grupo arma un mapa de recursos: a qué adulto, organismo o línea de ayuda se puede recurrir (por ejemplo, la línea 102, donde funcione)."],
   ci:["Se arma un afiche del curso con los derechos de niños y adolescentes y los lugares donde pedir ayuda.", "Cada estudiante escribe un derecho que siente que se cumple y uno que no."],
   cr:"Reconoce sus derechos como adolescente y los organismos a los que puede recurrir.",
   nap:["Derechos de niñas, niños y adolescentes", "Derechos humanos como construcción"], fig:["et146-ninez"]},
  {v301:"mensaje", a:["8"], k:/^resolucion de conflictos/,
   f:"Dos compañeras dejaron de hablarse por un mensaje que circuló en el grupo del curso. Una dice que fue una broma; la otra, que la humilló. El curso se dividió en dos bandos y ya nadie quiere hacer trabajos en grupo con «las del otro lado».",
   fu:"caso de ficción para la clase",
   q:"¿Qué pasó y qué siente cada una? ¿Quién debería intervenir? ¿Se puede resolver sin que nadie «pierda»?",
   og:"Que los estudiantes analicen conflictos de la vida escolar y practiquen formas pacíficas de resolución, como la negociación y la mediación.",
   ob:["Reconocer los elementos de un conflicto: partes, intereses, posiciones y emociones.", "Distinguir negociación, mediación y arbitraje como formas pacíficas de resolución.", "Aplicar los pasos de la mediación en un caso simulado.", "Analizar el uso responsable de las redes sociales y el ciberacoso."],
   de:["Se analiza la situación del mensaje: los estudiantes identifican las partes, qué quiere cada una (posición) y qué necesita (interés), y qué emociones aparecen.", "Con la figura de la resolución de conflictos, se distinguen negociación (las partes solas), mediación (un tercero que ayuda) y arbitraje (un tercero que decide).", "En tríos simulan una mediación: dos estudiantes representan a las partes y uno media, siguiendo los pasos de la figura.", "Se lee la Ley 26.892 de convivencia escolar y se discute qué dice sobre los conflictos y las sanciones.", "Debate sobre el ciberacoso: ¿una broma en el grupo puede ser una agresión? Cada grupo argumenta con ejemplos."],
   ci:["Cada trío cuenta qué acuerdo logró en la mediación y qué le costó.", "Se suma al acuerdo de convivencia del curso una norma sobre el grupo de mensajes."],
   cr:"Distingue formas pacíficas de resolución de conflictos y aplica los pasos de la mediación.",
   nap:["Diálogo argumentativo", "Reflexión ética sobre situaciones"], fig:["et146-conflictos"]},
  /* servicios.infoleg.gob.ar, ley 26.206, texto actualizado. */
  {v301:"lengua", a:["8"], k:/^participacion social y diversidad/,
   f:"«[…] la Educación Intercultural Bilingüe promueve un diálogo mutuamente enriquecedor de conocimientos y valores entre los pueblos indígenas y poblaciones étnica, lingüística y culturalmente diferentes, y propicia el reconocimiento y el respeto hacia tales diferencias.»",
   fu:"Ley de Educación Nacional 26.206, artículo 52",
   q:"¿Qué quiere decir que un diálogo sea «mutuamente enriquecedor»? ¿Quién aprende de quién? ¿Qué lenguas y costumbres hay en nuestra escuela y cuáles casi no se nombran?",
   og:"Que los estudiantes reconozcan la diversidad cultural, de género y de creencias como un valor, analicen prejuicios y discriminación, y propongan acciones de participación social.",
   ob:["Distinguir prejuicio, estereotipo y discriminación con ejemplos de la vida cotidiana.", "Reconocer la diversidad cultural, lingüística, de género y de creencias de la comunidad.", "Explicar qué establece la Ley 23.592 contra los actos discriminatorios.", "Diseñar una acción de participación social que promueva el respeto por la diversidad en la escuela."],
   de:["Se lee el artículo 52 completo: a quiénes se dirige, qué derecho de la Constitución garantiza (artículo 75, inciso 17) y qué tendría que pasar en una escuela para que se cumpla.", "Con la figura de la cadena prejuicio, estereotipo y discriminación, los grupos analizan frases escuchadas en la escuela o en las redes y las ubican en la cadena.", "Se presenta la Ley 23.592 contra los actos discriminatorios y se discute qué situaciones abarca.", "En grupos relevan la diversidad del curso: lenguas, lugares de origen de las familias, religiones, comidas y músicas.", "Cada grupo diseña una acción de participación social para valorar la diversidad en la escuela (una jornada, una cartelera, una radio escolar) y la argumenta."],
   ci:["Se elige una de las acciones para llevarla a cabo en el trimestre.", "Cada estudiante escribe un prejuicio que escuchó y cómo lo desarmaría."],
   cr:"Distingue prejuicio, estereotipo y discriminación en situaciones concretas.",
   nap:["Identidades", "Participación ciudadana y en la escuela"], fig:["et146-diversidad"]},
  {a:["9"], k:/^constitucion nacional/,
   f:"«La Nación Argentina adopta para su gobierno la forma representativa republicana federal, según la establece la presente Constitución.»",
   fu:"Constitución Nacional, artículo 1",
   q:"¿Qué quiere decir cada una de esas tres palabras? ¿Cómo se nota en la vida de Tucumán que el país es federal? ¿Quién controla al presidente?",
   og:"Que los estudiantes expliquen la forma de gobierno que establece la Constitución Nacional, su estructura y su historia, y la relacionen con situaciones cotidianas.",
   ob:["Explicar la forma de gobierno representativa, republicana y federal del artículo 1.", "Distinguir la parte dogmática (derechos y garantías) de la parte orgánica (autoridades) de la Constitución.", "Ubicar en el tiempo la sanción de 1853 y las reformas, en especial la de 1994.", "Reconocer la división de poderes y los controles entre ellos."],
   de:["Se analiza el artículo 1 palabra por palabra: representativa (elegimos representantes), republicana (división de poderes, publicidad de los actos, periodicidad) y federal (Nación, provincias y municipios).", "Con la figura de la Constitución, se recorre el índice del texto y se ubican la parte dogmática y la parte orgánica.", "Se arma una línea de tiempo con la sanción de 1853 y las reformas de 1860, 1866, 1898, 1957 y 1994; se presentan los cambios de 1994 (tratados de derechos humanos, nuevos derechos, mecanismos de participación).", "Con la figura de la división de poderes, los grupos buscan una noticia de cada poder y explican qué hizo y quién lo controla.", "Se compara la Constitución Nacional con la de Tucumán y se debate qué significa que el país sea federal; cada grupo argumenta con un ejemplo."],
   ci:["Cada estudiante explica con un ejemplo una de las tres palabras del artículo 1.", "Se completa el esquema de la división de poderes en la carpeta."],
   cr:"Explica la forma de gobierno representativa, republicana y federal.",
   nap:["Constitución Nacional:", "Derechos, deberes y garantías"], fig:["et146-constitucion", "e-poderes", "e-federal"]},
  {a:["9"], k:/^garantias constitucionales/,
   f:"«Ningún habitante de la Nación puede ser penado sin juicio previo fundado en ley anterior al hecho del proceso, ni juzgado por comisiones especiales, o sacado de los jueces designados por la ley antes del hecho de la causa.»",
   fu:"Constitución Nacional, artículo 18",
   q:"¿Por qué hace falta un juicio antes de castigar a alguien? ¿Qué pasaría si no existiera esta garantía? ¿Para qué sirven las garantías si ya tenemos derechos?",
   og:"Que los estudiantes distingan derechos y garantías constitucionales, y expliquen cómo el amparo, el hábeas corpus y el hábeas data protegen a las personas frente a abusos.",
   ob:["Distinguir un derecho de una garantía constitucional.", "Explicar el debido proceso y la defensa en juicio del artículo 18.", "Reconocer el amparo, el hábeas corpus y el hábeas data del artículo 43 y cuándo se usan.", "Analizar casos en los que una garantía protege un derecho vulnerado."],
   de:["Se analiza el artículo 18: qué prohíbe, a quién protege y por qué es importante que la ley sea anterior al hecho.", "Con la figura de las garantías constitucionales, se explica la diferencia entre derecho (lo que tengo) y garantía (la herramienta para que se cumpla).", "En grupos estudian el amparo, el hábeas corpus y el hábeas data del artículo 43 y preparan una explicación breve con un ejemplo de cada uno.", "Se analizan casos: una persona detenida sin orden, un hospital que niega un tratamiento, una base de datos con información falsa; cada grupo indica qué garantía usaría.", "Se discute por qué durante la última dictadura se suspendieron las garantías y qué consecuencias tuvo; cada grupo argumenta su respuesta."],
   ci:["Se completa en el pizarrón un cuadro: garantía, qué protege y un ejemplo.", "Cada estudiante explica con sus palabras la diferencia entre derecho y garantía."],
   cr:"Distingue derechos y garantías constitucionales con ejemplos.",
   nap:["Derechos, deberes y garantías", "Constitución Nacional:"], fig:["et146-garantias"]},
  {a:["9"], k:/^memoria historica/,
   f:"«Esta Constitución mantendrá su imperio aun cuando se interrumpiere su observancia por actos de fuerza contra el orden institucional y el sistema democrático. Estos actos serán insanablemente nulos.»",
   fu:"Constitución Nacional, artículo 36, incorporado en 1994",
   q:"¿Por qué en 1994 se escribió este artículo? ¿Qué había pasado antes? ¿Para qué sirve recordar?",
   og:"Que los estudiantes expliquen la memoria histórica como construcción colectiva sobre el terrorismo de Estado, y valoren la democracia y la defensa de los derechos humanos.",
   ob:["Explicar qué fue el terrorismo de Estado en la Argentina entre 1976 y 1983.", "Reconocer el papel de los organismos de derechos humanos en la construcción de la memoria.", "Identificar sitios y marcas de memoria en Tucumán.", "Relacionar el artículo 36 de la Constitución con la defensa del orden democrático."],
   de:["Se analiza el artículo 36: qué protege, qué considera nulo y por qué se incorporó en 1994.", "Se explica qué fue el terrorismo de Estado en la Argentina entre 1976 y 1983: secuestros, centros clandestinos, desaparición de personas y apropiación de bebés. Con la línea de tiempo de memoria, verdad y justicia se ubican el golpe de 1976, la CONADEP, el Juicio a las Juntas y la reapertura de los juicios.", "En grupos leen testimonios del informe Nunca Más y de Madres y Abuelas de Plaza de Mayo, y explican qué buscaban y cómo se organizaron.", "Se presentan sitios de memoria de Tucumán, como la Escuelita de Famaillá, y se discute qué significa marcar un lugar.", "Cada grupo argumenta por qué la memoria histórica es una tarea de toda la sociedad y no solo de las víctimas."],
   ci:["Se arma una propuesta del curso para el 24 de marzo.", "Cada estudiante escribe una pregunta para hacerle a un adulto que vivió la dictadura."],
   cr:"Explica qué fue el terrorismo de Estado y por qué se construye memoria histórica.",
   nap:["Memoria del terrorismo de Estado", "Democracia como forma"], fig:["his145-memoria", "h-dictadura"]},
  {a:["9"], k:/^participacion ciudadana/,
   f:"«Los ciudadanos tienen el derecho de iniciativa para presentar proyectos de ley en la Cámara de Diputados.» Con la reforma de 1994, la Constitución sumó la iniciativa popular y la consulta popular a las formas de participación ciudadana.",
   fu:"Constitución Nacional, artículo 39 (primer párrafo)",
   q:"¿Un grupo de vecinos puede presentar una ley? ¿Qué hace falta? ¿Qué otras formas de participar hay además de votar cada dos años?",
   og:"Que los estudiantes expliquen las formas de participación ciudadana que prevé la Constitución y otras prácticas comunitarias, y elaboren una propuesta para un problema local.",
   ob:["Distinguir democracia representativa y mecanismos de democracia semidirecta.", "Explicar la iniciativa popular y la consulta popular de los artículos 39 y 40.", "Reconocer prácticas de participación en el barrio: centros vecinales, cooperativas y organizaciones.", "Elaborar un proyecto de participación ciudadana sobre un problema del barrio."],
   de:["Se analiza el artículo 39 y se presenta el 40: quién puede presentar un proyecto, qué se necesita y qué temas no se pueden proponer.", "Con la figura de la participación, se distingue la democracia representativa (elegimos representantes) de los mecanismos de democracia semidirecta (iniciativa y consulta popular), y se ubican las prácticas comunitarias.", "En grupos relevan un problema del barrio (basura, iluminación, transporte) y los actores que pueden resolverlo.", "Cada grupo redacta un proyecto de participación ciudadana breve: problema, propuesta, a quién se dirige y cómo se juntarían apoyos.", "Se presentan los proyectos y se debate cuál es más viable; cada grupo argumenta."],
   ci:["Se elige un proyecto para presentarlo al centro vecinal o al municipio.", "Cada estudiante escribe una forma de participación ciudadana que podría ejercer antes de los 16 años."],
   cr:"Explica los mecanismos de participación ciudadana previstos en la Constitución.",
   nap:["Participación ciudadana y en la escuela", "Constitución Nacional:"], fig:["et146-participacion"]},
  {a:["9"], k:/^democracia y derechos humanos/,
   f:"Entre 1930 y 1983 hubo seis golpes de Estado en la Argentina. Desde el 10 de diciembre de 1983, todos los gobiernos fueron elegidos por el voto. Ese día se celebra también el Día Internacional de los Derechos Humanos.",
   fu:"situación escrita para la clase",
   q:"¿Es casualidad que se recuerden las dos cosas el mismo día? ¿Puede haber democracia sin derechos humanos? ¿Y derechos humanos sin democracia?",
   og:"Que los estudiantes relacionen la democracia como forma de gobierno y de vida con la vigencia de los derechos humanos, a partir de la historia argentina reciente.",
   ob:["Explicar la democracia como forma de gobierno y como forma de vida.", "Relacionar las interrupciones democráticas con la vulneración de los derechos humanos.", "Reconocer los derechos humanos como límite al poder del Estado.", "Argumentar por qué la democracia necesita la participación y el respeto de las minorías."],
   de:["Se analiza la coincidencia del 10 de diciembre: por qué es el Día de los Derechos Humanos (1948) y por qué asumió Alfonsín ese día (1983).", "Se arma una línea de tiempo con los golpes de 1930, 1943, 1955, 1962, 1966 y 1976, y los períodos democráticos.", "Con la figura de los derechos humanos, se discute qué derechos se suspendieron en cada dictadura y cuáles se recuperaron en democracia.", "En grupos comparan una democracia y una dictadura: elecciones, división de poderes, libertad de prensa, derechos y garantías.", "Debate: ¿la democracia es solo votar? Cada grupo argumenta qué otras cosas hacen falta, como el respeto de las minorías."],
   ci:["Se completa el cuadro comparativo entre democracia y dictadura.", "Cada estudiante escribe qué haría para cuidar la democracia y los derechos humanos en su escuela."],
   cr:"Relaciona la democracia con la vigencia de los derechos humanos.",
   nap:["Democracia como forma", "Memoria del terrorismo de Estado"], fig:["et146-ddhh", "his145-golpes"]},
  /* La vía interamericana es anterior a 1994: la ley 23.054, de 1984, aprobó la Convención Americana y reconoció la competencia de la Comisión y de la Corte. */
  {v301:"ddhh", a:["10", "11", "12"], k:/^derechos humanos y ciudadania/,
   f:"En 1984, con la Ley 23.054, la Argentina aprobó la Convención Americana y reconoció la competencia de la Comisión y de la Corte Interamericanas de Derechos Humanos: se puede acudir a ellas si la justicia del país no protege un derecho. En 1994, la reforma constitucional dio jerarquía constitucional a once declaraciones y tratados de derechos humanos, entre ellos esa Convención.",
   fu:"Ley 23.054 y artículo 75, inciso 22, de la Constitución",
   q:"¿Qué cambia que un tratado tenga jerarquía constitucional? ¿Por qué un país aceptaría que un organismo internacional revise lo que hace?",
   og:"Que los estudiantes expliquen el sistema de protección de los derechos humanos como construcción histórica, y analicen su situación actual y los mecanismos de acceso a la justicia.",
   ob:["Explicar el sistema de protección de los derechos humanos como construcción histórica, vinculada al Holocausto y al terrorismo de Estado.", "Reconocer los tratados con jerarquía constitucional del artículo 75, inciso 22.", "Analizar vulneraciones actuales de derechos y las políticas públicas que responden a ellas.", "Identificar mecanismos de acceso a la justicia en el país y en el sistema interamericano."],
   de:["Se ubican en una línea de tiempo el Holocausto, la Declaración Universal (1948), la Convención Americana (1969), el terrorismo de Estado, la Ley 23.054 (1984) y la reforma de 1994.", "Con la figura de los derechos humanos, se explica qué significa que un tratado tenga jerarquía constitucional y quién debe cumplirlo.", "En grupos analizan informes o noticias sobre vulneraciones actuales (acceso a la salud, violencia institucional, trabajo infantil) y la política pública que responde.", "Se presentan los mecanismos de acceso a la justicia: defensorías, amparo y la Comisión Interamericana de Derechos Humanos.", "Debate: ¿los derechos humanos son solo un tema del pasado? Cada grupo argumenta con casos actuales y desarrolla su postura sobre la ciudadanía."],
   ci:["Se arma un mapa de dónde acudir ante la vulneración de un derecho.", "Cada estudiante escribe un derecho humano que hoy considera pendiente en su comunidad."],
   cr:"Explica el sistema de protección de los derechos humanos como construcción histórica.",
   nap:["Sistema de protección", "Situación actual", "Acceso a la justicia"], fig:["et146-ddhh"]},
  /* Ley 27.002 (infoleg 238074) y nota de la Secretaría de Derechos Humanos del 16/9/2023, «Homenaje a las víctimas de La Noche de los Lápices». */
  {v301:"lapices", a:["10", "11", "12"], k:/^participacion juvenil y democracia/,
   f:"«Institúyese el 16 de septiembre de cada año como Día Nacional de la Juventud en conmemoración de la denominada Noche de los Lápices.»",
   fu:"Ley 27.002, artículo 1, 2014",
   q:"¿Qué pasó el 16 de septiembre de 1976? ¿Por qué el Congreso eligió esa fecha para el Día de la Juventud? ¿Por qué a veces se desconfía de la participación de los jóvenes?",
   og:"Que los estudiantes analicen la participación juvenil en la vida democrática, sus formas y sus obstáculos, y diseñen una práctica de participación propia.",
   ob:["Reconocer formas de participación juvenil: centros de estudiantes, organizaciones, colectivos y redes.", "Analizar los modelos de juventud que construyen los medios y su efecto en la participación.", "Explicar el voto joven y otras formas de participación ciudadana previstas en la Constitución.", "Diseñar una práctica de participación sobre un problema que afecte a los jóvenes."],
   de:["Se cuenta qué se conmemora con la nota oficial de la Secretaría de Derechos Humanos: esa noche empezó un operativo para capturar a nueve jóvenes de entre 16 y 18 años, la mayoría de la Unión de Estudiantes Secundarios, que reclamaban por el boleto estudiantil. Solo cuatro sobrevivieron. Después se recopilan ejemplos actuales de participación juvenil que conozca el grupo.", "En grupos analizan cómo aparecen los jóvenes en noticias y publicidades: qué estereotipos se repiten y cómo influyen en la participación.", "Con la figura de la participación, se ubican el voto joven (Ley 26.774), los centros de estudiantes (Ley 26.877) y los mecanismos de democracia semidirecta.", "Cada grupo elige un problema que afecta a los jóvenes de su comunidad y diseña una práctica de participación: objetivo, aliados, acciones y cómo difundirla.", "Se presentan las propuestas y se argumenta cuál tiene más posibilidades de lograr cambios en la democracia local."],
   ci:["Se elige una propuesta para llevar al centro de estudiantes.", "Cada estudiante escribe por qué reclamo de hoy se organizaría y con quiénes."],
   cr:"Analiza formas de participación juvenil y sus obstáculos.",
   nap:["Participación ciudadana prevista", "Formas de ser adolescente"], fig:["et146-participacion"]},
  {a:["10", "11", "12"], k:/^identidades y diversidad/,
   f:"En la Argentina hay más de treinta pueblos indígenas reconocidos y se hablan lenguas como el quechua, el guaraní, el wichí y el qom. En 2010 se aprobó el matrimonio igualitario y en 2012 la Ley de Identidad de Género, que permite cambiar el nombre y el sexo en el DNI según la identidad autopercibida.",
   fu:"situación escrita para la clase",
   q:"¿Qué tienen en común estas leyes? ¿Por qué hizo falta reconocer por ley algo que ya existía? ¿Qué identidades conviven en nuestra escuela?",
   og:"Que los estudiantes analicen la diversidad étnica, cultural, de género y sexual como parte de la ciudadanía, y reconozcan estereotipos y discriminaciones que la afectan.",
   ob:["Reconocer la diversidad étnica, cultural y lingüística de la Argentina y la ciudadanía intercultural.", "Analizar diferencias de género y diversidad sexual superando estereotipos.", "Explicar leyes que reconocen identidades, como la Ley de Identidad de Género.", "Identificar prácticas discriminatorias en la escuela y en los medios, y proponer formas de desarmarlas."],
   de:["Se ubican en un mapa los pueblos indígenas de la Argentina, en especial los del noroeste (diaguitas, quilmes, kollas), y se discute qué es la ciudadanía intercultural.", "Se analizan las leyes del inicio y la Ley 26.150 de Educación Sexual Integral: qué reconocen y qué cambió en la vida de las personas.", "Con la figura de la cadena prejuicio, estereotipo y discriminación, los grupos analizan publicidades y mensajes de redes sociales.", "En grupos escriben historias de vida breves sobre identidades diversas (una migrante boliviana, un joven wichí, una persona trans) y discuten qué derechos están en juego.", "Debate: ¿la diversidad es un problema o una riqueza? Cada grupo argumenta su postura."],
   ci:["Se acuerda una acción contra la discriminación en la escuela.", "Cada estudiante escribe un estereotipo que le gustaría desarmar."],
   cr:"Reconoce la diversidad de identidades como parte de la ciudadanía.",
   nap:["Diversidades étnicas", "Diferencias de género"], fig:["et146-diversidad", "et146-identidad"]},
  {a:["10", "11", "12"], k:/^estado, constitucion y division de poderes/,
   f:"El Congreso sanciona una ley; el Poder Ejecutivo la promulga o la veta; un juez la declara inconstitucional en un caso concreto. Cada poder del Estado tiene funciones propias y puede frenar a los otros.",
   fu:"situación escrita para la clase",
   q:"¿Por qué no hay un solo poder que decida todo? ¿Qué pasaría si el presidente pudiera cerrar el Congreso? ¿Qué es el Estado: el gobierno, el país o algo más?",
   og:"Que los estudiantes expliquen el Estado, la Constitución y la división de poderes como formas de organizar y limitar el poder político.",
   ob:["Distinguir Estado, gobierno y nación.", "Explicar la división de poderes y los controles recíprocos entre ellos.", "Analizar la construcción y la legitimación del poder político.", "Reconocer la organización federal: Nación, provincias y municipios."],
   de:["Se analiza el recorrido de una ley en la situación del inicio y se ubica cada paso en la figura de la división de poderes.", "Lectura guiada de un texto sobre el Estado: territorio, población, gobierno y soberanía; se distingue Estado, gobierno y nación con ejemplos.", "En grupos buscan noticias sobre los tres poderes del Estado y explican qué función cumplió cada uno y qué control ejerció.", "Con la figura de la organización federal, se comparan la Constitución Nacional y la de Tucumán: qué decide la Nación, qué la provincia y qué el municipio.", "Se discute qué hace legítimo al poder (las elecciones, la ley, el consenso) y cada grupo argumenta con un ejemplo."],
   ci:["Se completa un cuadro de los tres poderes: quién lo ejerce, cómo se elige, qué hace y quién lo controla.", "Cada estudiante explica con sus palabras la diferencia entre Estado y gobierno."],
   cr:"Explica la división de poderes y los controles entre ellos.",
   nap:["Construcción y legitimación", "Concepciones de lo político"], fig:["e-poderes", "e-federal", "et146-constitucion"]},
  {a:["10", "11", "12"], k:/^problematicas sociales contemporaneas/,
   f:"Según los datos oficiales, en el segundo semestre de 2023 cerca de cuatro de cada diez personas en la Argentina vivían por debajo de la línea de pobreza, y entre los menores de 14 años la proporción superaba la mitad.",
   fu:"situación escrita para la clase a partir de datos de la Encuesta Permanente de Hogares (INDEC)",
   q:"¿Qué significa estar bajo la línea de pobreza? ¿Por qué afecta más a los chicos? ¿Es un problema individual o de toda la sociedad?",
   og:"Que los estudiantes analicen problemáticas sociales contemporáneas desde la multicausalidad, identificando actores, intereses, derechos vulnerados y políticas públicas.",
   ob:["Analizar una problemática social con datos y fuentes diversas.", "Identificar causas, consecuencias, actores e intereses en una problemática social.", "Reconocer los derechos vulnerados y las políticas públicas que intentan responder.", "Elaborar una propuesta fundamentada frente a una problemática de la comunidad."],
   de:["Se analizan los datos del inicio: qué mide la línea de pobreza, de dónde salen los datos y qué otras fuentes los confirman o discuten. Se busca el último informe publicado por el INDEC y se compara con el de 2023: ¿subió o bajó?, ¿por qué?", "Con la figura del árbol de problemas, se completa entre todos el caso de la pobreza infantil: causas (raíces), problema (tronco) y consecuencias (ramas).", "Cada grupo elige otra problemática social contemporánea (violencia de género, consumos problemáticos, desempleo juvenil, acceso a la vivienda) y arma su propio árbol con datos.", "Los grupos identifican actores, intereses y derechos vulnerados, y buscan una política pública que responda.", "Cada grupo presenta una propuesta y la argumenta frente al curso."],
   ci:["Se arma una muestra de los árboles de problemas en el aula.", "Cada estudiante escribe qué problemática le preocupa más de su barrio y por qué."],
   cr:"Analiza una problemática social desde la multicausalidad.",
   nap:["Situación actual", "Concepciones de lo político"], fig:["et146-problema"]},
  /* argentina.gob.ar/justicia/convosenlaweb/situaciones/como-reconozco-una-noticia-falsa. */
  {v301:"falsas", a:["10", "11", "12"], k:/^medios de comunicacion y opinion publica/,
   f:"«Leé la noticia completa antes de compartirla. No te quedes sólo con el título y la imagen. Verificá la fecha de publicación. En algunos casos se viralizan noticias que son de hace algunos años.»",
   fu:"«¿Cómo reconozco una noticia falsa en internet?», Con Vos en la Web, Ministerio de Justicia de la Nación",
   q:"¿Cuál de estos consejos cumplimos menos? ¿Quién gana con una noticia falsa? ¿Cómo se forma lo que «todos piensan» sobre un tema?",
   og:"Que los estudiantes analicen críticamente cómo los medios de comunicación y las redes sociales intervienen en la formación de la opinión pública.",
   ob:["Explicar qué es la opinión pública y cómo se forma.", "Analizar críticamente mensajes de medios y redes: quién habla, qué dice, qué omite y con qué intención.", "Verificar información con pasos concretos antes de compartirla.", "Reconocer la libertad de expresión y el derecho a la información como derechos humanos."],
   de:["Se analizan los consejos de la guía oficial: qué engaño quiere evitar cada uno. Quien quiera cuenta una vez que creyó o compartió algo que no era cierto, cómo le llegó y cómo se dio cuenta, sin nombrar a otras personas.", "Con la figura de la lectura crítica de medios, los grupos analizan una misma noticia en tres medios distintos: titular, fuentes, imágenes y palabras elegidas.", "Se presentan pasos para verificar información (buscar la fuente, la fecha, otras versiones, la imagen original) y se aplican a publicaciones reales.", "Se discute el concepto de opinión pública y el papel de los algoritmos en lo que vemos en las redes.", "Debate: ¿la libertad de expresión tiene límites? Cada grupo argumenta su postura."],
   ci:["Se arma una guía del curso para verificar información antes de compartirla.", "Cada estudiante revisa una publicación que compartió y analiza si la verificó."],
   cr:"Analiza críticamente mensajes de los medios de comunicación.",
   nap:["Formas de ser adolescente", "Concepciones de lo político"], fig:["et146-medios"]},
  {v301:"martina", a:["10", "11", "12"], k:/^etica y proyecto de vida/,
   f:"Martina está en quinto año. Quiere estudiar Enfermería en la universidad, pero su familia necesita que trabaje. Un tío le ofrece empleo en su negocio, sin registrar, «hasta que se acomoden las cosas».",
   fu:"caso de ficción para la clase",
   q:"¿Qué haría Martina en su lugar? ¿Qué valores están en juego en su decisión? ¿Hay una sola respuesta correcta?",
   og:"Que los estudiantes reflexionen éticamente sobre decisiones personales y colectivas, y elaboren un primer esbozo de su proyecto de vida.",
   ob:["Reconocer los valores, deseos y condicionamientos que intervienen en una decisión.", "Distinguir decisiones personales y responsabilidades frente a otros.", "Analizar dilemas éticos argumentando distintas posiciones.", "Elaborar un esbozo de proyecto de vida con metas, pasos y recursos."],
   de:["Se analiza el dilema de Martina: qué opciones tiene, qué valores están en juego (responsabilidad familiar, desarrollo personal, derechos laborales) y qué consecuencias tendría cada opción.", "En grupos argumentan distintas posiciones frente al dilema y escuchan las de los otros, sin buscar una única respuesta.", "Se presentan recursos reales para estudiar y trabajar: becas, carreras cortas, horarios nocturnos, derechos de los trabajadores registrados.", "Con la figura del proyecto de vida, cada estudiante completa su esquema: qué quiero, qué tengo, qué me falta, qué pasos daré y quién me puede ayudar.", "Puesta en común voluntaria: algunos comparten sus esquemas y el grupo sugiere recursos."],
   ci:["Cada estudiante guarda su esquema para revisarlo a fin de año.", "Se escribe una carta breve a uno mismo dentro de cinco años."],
   cr:"Analiza dilemas éticos reconociendo los valores en juego.",
   nap:["Formas de ser adolescente", "Situación actual"], fig:["et146-proyecto"]},
  {a:["10", "11", "12"], k:/^trabajo, derechos y ciudadania/,
   f:"«El trabajo en sus diversas formas gozará de la protección de las leyes, las que asegurarán al trabajador: condiciones dignas y equitativas de labor; jornada limitada; descanso y vacaciones pagados; retribución justa; salario mínimo vital móvil; igual remuneración por igual tarea…»",
   fu:"Constitución Nacional, artículo 14 bis, incorporado en 1957",
   q:"¿Qué derechos de este artículo conocen en sus familias? ¿Se cumplen para todos los que trabajan? ¿Qué pasa con quienes trabajan sin registrar?",
   og:"Que los estudiantes reconozcan el trabajo como derecho y como parte de la ciudadanía, analizando los derechos laborales, el trabajo registrado y el no registrado.",
   ob:["Explicar los derechos laborales del artículo 14 bis de la Constitución.", "Distinguir el trabajo registrado del no registrado y sus consecuencias.", "Leer un recibo de sueldo e identificar aportes, descuentos y derechos.", "Reconocer el papel de los sindicatos y de la negociación colectiva."],
   de:["Se analiza el artículo 14 bis: los estudiantes subrayan los derechos y anotan cuáles conocen por experiencias de sus familias.", "Con la figura del trabajo registrado y no registrado, se comparan los derechos de cada situación: obra social, aportes jubilatorios, vacaciones, aguinaldo, indemnización.", "En grupos leen un recibo de sueldo de ejemplo e identifican el salario bruto, los descuentos y los aportes.", "Se presentan los sindicatos, las paritarias y la prohibición del trabajo infantil, y se relaciona con la zafra en Tucumán.", "Debate: ¿por qué hay trabajo no registrado? Cada grupo argumenta qué deberían hacer el Estado, las empresas y los trabajadores."],
   ci:["Se completa un cuadro de derechos laborales y dónde reclamar si no se cumplen.", "Cada estudiante entrevista a un adulto sobre su primer trabajo para la próxima clase."],
   cr:"Explica los derechos laborales y distingue el trabajo registrado del no registrado.",
   nap:["Situación actual", "Acceso a la justicia"], fig:["et146-trabajo"]},
  /* Texto original de la resolución: argentina.gob.ar/normativa/nacional/norma-342887/texto. */
  {v301:"comedor", a:["10", "11", "12"], k:/^participacion politica y organizaciones sociales/,
   f:"En 2020, el Estado nacional creó un registro de comedores y merenderos comunitarios. Define al comedor como un «lugar destinado a elaborar alimentos y servir una comida principal […], como mínimo 3 días por semana». Pueden anotarse los que dependen de asociaciones civiles, clubes de barrio, organizaciones comunitarias, cooperativas, mutuales o instituciones religiosas, entre otras.",
   fu:"Resolución 480/2020 del Ministerio de Desarrollo Social de la Nación",
   q:"¿Sostener un comedor es hacer política? ¿Qué diferencia hay entre un partido político, un sindicato y una organización social? ¿Por qué la gente se organiza?",
   og:"Que los estudiantes reconozcan distintas formas de participación política y de organización social, y analicen sus fines, sus modos de acción y su papel en la democracia.",
   ob:["Distinguir partidos políticos, sindicatos, organizaciones sociales, cooperativas y movimientos sociales.", "Explicar la función de los partidos políticos en la democracia según el artículo 38 de la Constitución.", "Analizar cómo una organización social se vincula con el Estado: demandas, gestión y control.", "Reconocer la participación política más allá de las elecciones."],
   de:["Se analiza el registro: qué hace un comedor comunitario, qué organizaciones lo sostienen, qué parte le toca al Estado y para qué sirve anotarlas. Los estudiantes suman ejemplos de organizaciones que conozcan.", "Con la figura de las organizaciones, se comparan partidos políticos, sindicatos, organizaciones sociales y cooperativas: fines, integrantes y formas de acción.", "Se lee el artículo 38 de la Constitución sobre los partidos políticos y se discute por qué son instituciones fundamentales del sistema democrático.", "En grupos investigan una organización social de su barrio o de la provincia y preparan una presentación: qué hace, cómo se organiza y qué logró.", "Debate: ¿participar en una organización social es hacer política? Cada grupo argumenta su postura."],
   ci:["Se arma un mapa de las organizaciones sociales del barrio de la escuela.", "Cada estudiante escribe en qué organización le gustaría participar y por qué."],
   cr:"Distingue partidos políticos y organizaciones sociales por sus fines y formas de acción.",
   nap:["Concepciones de lo político", "Participación ciudadana prevista"], fig:["et146-organizaciones"]}
];

/* NAP de Formación Ética y Ciudadana, Ciclo Básico: la app no los tenía (7.º a 9.º salía sin NAP). Enunciados resumidos, como en las otras áreas. */
const NAP_FE_CB146 = [
  ["Reflexión ética", [
    "Reflexión ética sobre situaciones de la vida cotidiana: valores, normas y principios en juego. | etica valores normas dilema",
    "Distinción entre normas morales, sociales y jurídicas, y construcción de acuerdos de convivencia. | normas convivencia acuerdos",
    "Diálogo argumentativo para la resolución de conflictos y la toma de decisiones. | conflicto dialogo argumentacion mediacion"]],
  ["Derechos humanos", [
    "Derechos humanos como construcción histórica: dignidad, igualdad y no discriminación. | derechos humanos dignidad",
    "Derechos de niñas, niños y adolescentes: Convención sobre los Derechos del Niño y Ley 26.061. | ninos adolescentes convencion",
    "Memoria del terrorismo de Estado y defensa de los derechos humanos en la Argentina. | memoria dictadura terrorismo",
    "Identidades personales y colectivas; diversidad cultural, de género y sexual; prejuicio y discriminación. | identidad diversidad discriminacion"]],
  ["Ciudadanía, derechos y participación", [
    "Constitución Nacional: forma de gobierno representativa, republicana y federal, y división de poderes. | constitucion poderes federal",
    "Derechos, deberes y garantías constitucionales; mecanismos de protección. | garantias amparo derechos deberes",
    "Participación ciudadana y en la escuela: centros de estudiantes, consejos de convivencia y democracia semidirecta. | participacion centro estudiantes",
    "Democracia como forma de gobierno y de vida; interrupciones del orden constitucional. | democracia golpe ciudadania"]]
];

/* La clase de Ética con la situación y las actividades del tema */
function sugerenciasV112V148(ctx){
  const o = sugerenciasV112V146(ctx);
  try {
    if (!o || state.modo !== "clase" || !eti146()) return o;
    const T = etiTema146(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`${/^«/.test(T.f) ? "Se lee en voz alta esta fuente" : "Se presenta esta situación"}: ${lbComillas(T.f.replace(/^«|»$/g, ""))} (${T.fu}). Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón, para retomarlas al final de la clase."]);
    /* el debate del tema se hace con turnos y escuchando a los demás, como pide el criterio general de Ética */
    const iD = T.de.map((d, i) => /argument|debate/i.test(d) ? i : -1).filter(i => i >= 0).pop();
    o.desarrollo = toList(T.de.map((d, i) => i === iD ? d.replace(/\.$/, ", respetando los turnos y escuchando las posiciones de los demás.") : d));
    o.cierre = toList(["Se retoman las respuestas anotadas al inicio y se revisan con lo que se trabajó en la clase.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    const q1 = o.pregunta_g;
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${q1}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Releé la situación del inicio y respondé: ${T.q}` : l).filter(l => !/^Leé la fuente que te da tu docente/.test(l) || /^«/.test(T.f)).join("\n");
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => /^reconoce los derechos, valores y normas involucrados en situaciones vinculadas|^analiza casos concretos relacionados con|^elabora propuestas de participacion vinculadas con/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const temaR = raicesCoh(`${ctx.tema || ""} ${val("nombre")} ${nombreMateria(ctx.materia)}`);
    T.ob.filter(x => !objetivoCubierto(x, cr, temaR)).map(criterioDeObjetivo).filter(Boolean).forEach(c => { if (!cr.some(k => norm(k) === norm(c))) cr.push(sinPunto(c)); });
    o.criterios = toList([...new Set(cr)].slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) ? (rub ? fila : sinPunto(T.cr)) : l).filter(l => !dePlantilla(l)).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugEti146", e, "aviso"); }
  return o;
}

function napSugeridosV148(materia, anio, pesos, max, anual){
  const R = napSugeridosV146(materia, anio, pesos, max, anual);
  try {
    if (anual || materia !== "etica" || !eti146()) return R;
    const T = etiTema146(), D = T && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    T.nap.forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Ética */
const c146 = (x, y, w, h, f, b, L, o) => hisCaja(x, y, w, h, f, b, L, o || {fs:14, b1:1});
const t146 = (o, t) => ftT(400, 34, t, {a:"middle", fs:22, b:true}) + o;
const pie146 = (o, t) => ftSvg(o + ftT(400, 470, t, {a:"middle", fs:14, b:true, c:FT_SUAVE}) + ftT(40, 492, "Esquema de Lapacho.", {fs:12, c:FT_SUAVE}));
const fila146 = (P, y, h) => { let o = ""; const w = (760 - (P.length - 1) * 22) / P.length; P.forEach(([L, f, b], i) => { const x = 20 + i * (w + 22); o += c146(x, y, w, h, f, b, L); if (i < P.length - 1) o += ftFlecha(x + w + 2, y + h / 2, x + w + 20, y + h / 2, FT_TINTA, 2.5); }); return o; };
const FIG146 = [
  {id:"et146-normas", mat:"etica", t:"Valores y normas: morales, sociales y jurídicas", k:/valores, normas/, svg:() => {
    let o = c146(200, 62, 400, 70, HIS_CLARO.naranja, FT_NARANJA, ["Valores", "lo que consideramos valioso: justicia, respeto, solidaridad"], {fs:14, b1:1});
    o += ftFlecha(400, 134, 400, 160, FT_TINTA, 2.5) + ftT(420, 152, "se expresan en", {fs:13, c:FT_SUAVE});
    [["Normas morales", "las dicta la conciencia", "no mentir, ayudar", "sanción: culpa, remordimiento", HIS_CLARO.azul, FT_AZUL], ["Normas sociales", "las fija la costumbre", "saludar, respetar el turno", "sanción: rechazo del grupo", HIS_CLARO.verde, FT_VERDE], ["Normas jurídicas", "las dicta el Estado", "leyes, Constitución, reglamentos", "sanción: multa, pena", HIS_CLARO.violeta, FT_VIOLETA]].forEach(([a, b, c, d, f, bo], i) => { o += c146(20 + i * 262, 166, 240, 150, f, bo, [a, b, c, d]); });
    o += c146(120, 336, 560, 90, "#ffffff", FT_SUAVE, ["En la escuela", "el acuerdo de convivencia es una norma que", "se construye entre todos y se puede revisar"]);
    return pie146(t146(o, "No todas las normas son iguales"), "Una norma justa se puede fundamentar con un valor."); }},
  {id:"et146-identidad", mat:"etica", t:"La identidad: lo que recibimos y lo que construimos", k:/identidad/, svg:() => {
    let o = `<circle cx="400" cy="230" r="78" fill="${HIS_CLARO.naranja}" stroke="${FT_NARANJA}" stroke-width="2"/>` + ftT(400, 224, "Identidad", {a:"middle", fs:20, b:true}) + ftT(400, 248, "quién soy", {a:"middle", fs:14, c:FT_SUAVE});
    o += c146(30, 80, 270, 260, HIS_CLARO.azul, FT_AZUL, ["Lo que recibo", "nombre y apellido", "familia e historia", "lugar de nacimiento", "lengua materna", "nacionalidad"]);
    o += c146(500, 80, 270, 260, HIS_CLARO.verde, FT_VERDE, ["Lo que construyo", "gustos y elecciones", "amistades", "creencias e ideas", "proyectos", "grupos a los que pertenezco"]);
    o += ftFlecha(302, 230, 320, 230, FT_TINTA, 2.5) + ftFlecha(498, 230, 480, 230, FT_TINTA, 2.5);
    o += c146(130, 360, 540, 76, HIS_CLARO.gris, FT_SUAVE, ["Derecho a la identidad", "nombre, DNI y conocer la propia historia (Abuelas de Plaza de Mayo)"]);
    return pie146(t146(o, "Nadie es igual a nadie, y todos tenemos la misma dignidad"), "La identidad cambia con el tiempo; la dignidad no depende de nada."); }},
  {id:"et146-ddhh", mat:"etica", t:"Derechos humanos: características y protección", k:/derechos humanos/, svg:() => {
    let o = fila146([[["1948", "Declaración", "Universal"], HIS_CLARO.azul, FT_AZUL], [["1969", "Convención", "Americana"], HIS_CLARO.azul, FT_AZUL], [["1989", "Convención sobre los", "Derechos del Niño"], HIS_CLARO.azul, FT_AZUL], [["1994", "jerarquía constitucional", "(art. 75, inc. 22)"], HIS_CLARO.verde, FT_VERDE]], 66, 92);
    [["Universales", "de todas las personas, sin excepción"], ["Inalienables", "no se venden, no se pierden"], ["Indivisibles", "no se elige cumplir unos y otros no"], ["Interdependientes", "uno necesita de los otros"]].forEach(([a, b], i) => { o += c146(20 + (i % 2) * 390, 186 + Math.floor(i / 2) * 92, 370, 80, HIS_CLARO.naranja, FT_NARANJA, [a, b]); });
    o += c146(120, 380, 560, 60, HIS_CLARO.gris, FT_SUAVE, ["El Estado es el garante: debe respetarlos, protegerlos y hacerlos cumplir."], {fs:15});
    return pie146(t146(o, "Los derechos humanos se conquistaron en la historia"), "Se escribieron después del Holocausto, para que no se repita."); }},
  {id:"et146-participacion", mat:"etica", t:"Formas de participación: en la escuela, en la comunidad y en el Estado", k:/participacion|ciudadania democratica/, svg:() => {
    const C = [["En la escuela", ["delegados de curso", "centro de estudiantes (Ley 26.877)", "consejo de convivencia", "asamblea de curso"], HIS_CLARO.verde, FT_VERDE], ["En la comunidad", ["centros vecinales", "clubes y cooperativas", "organizaciones sociales", "campañas y voluntariado"], HIS_CLARO.naranja, FT_NARANJA], ["Ante el Estado", ["voto: desde los 16 años", "iniciativa popular (art. 39)", "consulta popular (art. 40)", "peticiones y audiencias"], HIS_CLARO.azul, FT_AZUL]];
    let o = "";
    C.forEach(([t, L, f, b], i) => { o += c146(20 + i * 262, 70, 240, 60, f, b, [t], {fs:17, b:true}) + c146(20 + i * 262, 140, 240, 200, "#ffffff", b, L, {fs:14}); });
    o += c146(120, 362, 560, 70, HIS_CLARO.gris, FT_SUAVE, ["Participar es un derecho y una responsabilidad:", "se aprende participando"], {fs:15});
    return pie146(t146(o, "Votar no es la única forma de participar"), "La democracia se sostiene con participación todos los días, no solo en las elecciones."); }},
  {id:"et146-ninez", mat:"etica", t:"Del patronato a la protección integral de niños y adolescentes", k:/ninos y adolescentes/, svg:() => {
    let o = c146(30, 70, 340, 260, HIS_CLARO.gris, FT_SUAVE, ["Ley de Patronato (1919)", "los llama «menores»", "son objeto de tutela", "decide el juez", "no se los escucha", "se los separa de la familia por ser pobres"]);
    o += c146(430, 70, 340, 260, HIS_CLARO.verde, FT_VERDE, ["Ley 26.061 (2005)", "niños, niñas y adolescentes", "son sujetos de derechos", "corresponsabilidad: familia, Estado, comunidad", "derecho a opinar y ser oídos", "la pobreza no justifica separar a la familia"]);
    o += ftFlecha(374, 200, 426, 200, FT_TINTA, 3);
    o += c146(130, 350, 540, 80, HIS_CLARO.azul, FT_AZUL, ["Convención sobre los Derechos del Niño (1989)", "con jerarquía constitucional desde 1994"]);
    return pie146(t146(o, "Un cambio de mirada"), "Si un derecho no se cumple, se puede pedir ayuda a la escuela, a un adulto de confianza o a una línea de ayuda."); }},
  {id:"et146-conflictos", mat:"etica", t:"Formas pacíficas de resolver conflictos y pasos de la mediación", k:/resolucion de conflictos/, svg:() => {
    let o = "";
    [["Negociación", "las partes dialogan solas", "y buscan un acuerdo", HIS_CLARO.verde, FT_VERDE], ["Mediación", "un tercero neutral ayuda", "a que lleguen a un acuerdo", HIS_CLARO.azul, FT_AZUL], ["Arbitraje", "un tercero escucha", "y decide por ellas", HIS_CLARO.naranja, FT_NARANJA]].forEach(([a, b, c, f, bo], i) => { o += c146(20 + i * 262, 66, 240, 100, f, bo, [a, b, c]); });
    o += ftT(400, 206, "Pasos de la mediación", {a:"middle", fs:17, b:true});
    o += fila146([[["1. Presentar", "reglas: respeto", "y confidencialidad"], "#ffffff", FT_AZUL], [["2. Escuchar", "cada parte cuenta", "sin interrupciones"], "#ffffff", FT_AZUL], [["3. Entender", "qué quiere y qué", "necesita cada una"], "#ffffff", FT_AZUL], [["4. Buscar", "opciones entre", "las dos partes"], "#ffffff", FT_AZUL], [["5. Acordar", "por escrito y", "revisar después"], "#ffffff", FT_AZUL]], 222, 110);
    o += ftT(400, 378, "En un conflicto hay posiciones (lo que pido) e intereses (lo que necesito).", {a:"middle", fs:15, b:true});
    o += ftT(400, 404, "Los acuerdos duraderos se apoyan en los intereses.", {a:"middle", fs:14, c:FT_SUAVE});
    return pie146(t146(o, "Un conflicto no es una pelea: se puede resolver"), "La mediación no busca un ganador sino un acuerdo que las dos partes acepten."); }},
  {id:"et146-diversidad", mat:"etica", t:"De la diversidad a la discriminación: prejuicio y estereotipo", k:/diversidad/, svg:() => {
    let o = fila146([[["Prejuicio", "juicio previo, sin", "conocer a la persona"], HIS_CLARO.naranja, FT_NARANJA], [["Estereotipo", "imagen simplificada", "de todo un grupo"], HIS_CLARO.rojo, FT_ROJO], [["Discriminación", "trato desigual que", "vulnera derechos"], HIS_CLARO.violeta, FT_VIOLETA]], 76, 110);
    o += c146(20, 220, 370, 160, HIS_CLARO.verde, FT_VERDE, ["Diversidad", "culturas, lenguas y orígenes", "creencias", "géneros y orientaciones sexuales", "formas de ser joven"]);
    o += c146(410, 220, 370, 160, HIS_CLARO.azul, FT_AZUL, ["Leyes que protegen", "Ley 23.592 contra la discriminación", "Ley 26.150 de Educación Sexual Integral", "Ley 26.743 de Identidad de Género", "pueblos indígenas: art. 75, inc. 17"]);
    o += ftT(400, 412, "La diversidad es un hecho; la discriminación, una decisión que se puede cambiar.", {a:"middle", fs:15, b:true});
    return pie146(t146(o, "Somos diversos"), "Para desarmar un prejuicio, primero hay que poder nombrarlo."); }},
  {id:"et146-garantias", mat:"etica", t:"Derechos y garantías constitucionales", k:/garantias/, svg:() => {
    let o = c146(30, 66, 330, 90, HIS_CLARO.azul, FT_AZUL, ["Derecho", "lo que la Constitución reconoce:", "trabajar, aprender, expresarse"]);
    o += c146(440, 66, 330, 90, HIS_CLARO.verde, FT_VERDE, ["Garantía", "la herramienta para que", "el derecho se cumpla"]);
    o += ftFlecha(362, 111, 438, 111, FT_TINTA, 3);
    [["Debido proceso (art. 18)", "juicio previo, defensa,", "nadie declara contra sí mismo"], ["Amparo (art. 43)", "frente a un acto u omisión", "que lesiona un derecho"], ["Hábeas corpus (art. 43)", "frente a una detención", "ilegal o arbitraria"], ["Hábeas data (art. 43)", "para conocer y corregir", "datos personales"]].forEach(([a, b, c], i) => { o += c146(20 + (i % 2) * 390, 180 + Math.floor(i / 2) * 110, 370, 96, i ? HIS_CLARO.naranja : HIS_CLARO.gris, i ? FT_NARANJA : FT_SUAVE, [a, b, c]); });
    o += ftT(400, 426, "Las garantías limitan el poder del Estado frente a las personas.", {a:"middle", fs:15, b:true});
    return pie146(t146(o, "Tener derechos y poder defenderlos"), "Sin garantías, los derechos quedan solo en el papel."); }},
  /* La reforma de 1949 se derogó por la proclama del 27 de abril de 1956: INCaP, «Constitucionalismo en Argentina», 3.5.1. */
  {id:"et146-constitucion", mat:"etica", t:"La Constitución Nacional: estructura y reformas", k:/constitucion/, svg:() => {
    let o = c146(30, 66, 360, 170, HIS_CLARO.azul, FT_AZUL, ["Parte dogmática", "declaraciones, derechos y garantías", "(arts. 1 a 43)", "nuevos derechos y garantías de 1994:", "ambiente, consumidores, amparo"]);
    o += c146(410, 66, 360, 170, HIS_CLARO.verde, FT_VERDE, ["Parte orgánica", "autoridades de la Nación:", "Poder Legislativo, Ejecutivo y Judicial", "gobiernos de provincia", "(arts. 44 a 129)"]);
    const R = [[1853, "sanción"], [1860, "Buenos Aires se incorpora"], [1866, ""], [1898, ""], [1949, "derogada en 1956"], [1957, "art. 14 bis"], [1994, "tratados de DD. HH."]];
    const X = a => 80 + (a - 1853) * 620 / 141;
    o += `<line x1="40" y1="330" x2="760" y2="330" stroke="${FT_TINTA}" stroke-width="3"/>`;
    R.forEach(([a, t], i) => { o += `<circle cx="${X(a)}" cy="330" r="8" fill="${i ? FT_NARANJA : FT_AZUL}"/>` + ftT(X(a), i % 2 ? 368 : 306, String(a), {a:"middle", fs:14, b:true}) + (t ? ftT(X(a), i % 2 ? 388 : 286, t, {a:"middle", fs:12, c:FT_SUAVE}) : ""); });
    o += ftT(400, 424, "Representativa, republicana y federal (art. 1)", {a:"middle", fs:16, b:true});
    return pie146(t146(o, "La ley más importante del país"), "Las distancias en la línea son proporcionales al tiempo."); }},
  {id:"et146-problema", mat:"etica", t:"El árbol de problemas: causas, problema y consecuencias", k:/problematicas sociales/, svg:() => {
    let o = c146(140, 62, 520, 96, HIS_CLARO.naranja, FT_NARANJA, ["Consecuencias (las ramas)", "abandono escolar, problemas de salud,", "menos oportunidades de trabajo"]);
    o += `<rect x="370" y="162" width="60" height="40" fill="${HIS_CLARO.gris}" stroke="${FT_SUAVE}"/>`;
    o += c146(200, 204, 400, 70, HIS_CLARO.rojo, FT_ROJO, ["Problema (el tronco)", "pobreza infantil"], {fs:16, b1:1});
    o += `<rect x="370" y="276" width="60" height="30" fill="${HIS_CLARO.gris}" stroke="${FT_SUAVE}"/>`;
    o += c146(140, 308, 520, 96, HIS_CLARO.verde, FT_VERDE, ["Causas (las raíces)", "desempleo y trabajo no registrado de los adultos,", "inflación, acceso desigual a servicios"]);
    o += c146(20, 180, 160, 110, "#ffffff", FT_AZUL, ["Actores", "¿quiénes", "intervienen?"], {fs:13, b1:1}) + c146(620, 180, 160, 110, "#ffffff", FT_AZUL, ["Propuestas", "¿qué política", "pública?"], {fs:13, b1:1});
    o += ftT(400, 430, "Los problemas sociales tienen varias causas: por eso no hay una sola solución.", {a:"middle", fs:14, b:true});
    return pie146(t146(o, "Un problema social se analiza desde la raíz"), "Ejemplo del inicio; cada grupo arma el árbol de su propia problemática."); }},
  {id:"et146-medios", mat:"etica", t:"Leer los medios con preguntas: quién dice qué, cómo y para qué", k:/medios de comunicacion/, svg:() => {
    let o = "";
    [["¿Quién habla?", "medio, autor, cuenta"], ["¿Qué dice?", "y qué deja afuera"], ["¿Cómo lo dice?", "palabras, imagen, titular"], ["¿Para qué?", "informar, vender, convencer"]].forEach(([a, b], i) => { o += c146(20 + i * 192, 66, 176, 84, HIS_CLARO.azul, FT_AZUL, [a, b]); });
    o += ftT(400, 192, "Antes de compartir: verificar", {a:"middle", fs:17, b:true});
    o += fila146([[["Fuente", "¿de dónde salió?"], "#ffffff", FT_VERDE], [["Fecha", "¿es de hoy?"], "#ffffff", FT_VERDE], [["Otras versiones", "¿lo dicen otros medios?"], "#ffffff", FT_VERDE], [["Imagen", "¿es la original?"], "#ffffff", FT_VERDE]], 208, 84);
    o += c146(120, 320, 560, 100, HIS_CLARO.naranja, FT_NARANJA, ["Opinión pública", "lo que una sociedad cree sobre un tema; la forman los medios,", "las redes y sus algoritmos, y también las conversaciones"]);
    return pie146(t146(o, "Ningún mensaje es neutral"), "Libertad de expresión y derecho a la información: dos derechos que se cuidan juntos."); }},
  {id:"et146-proyecto", mat:"etica", t:"Esquema para pensar un proyecto de vida", k:/proyecto de vida/, svg:() => {
    let o = fila146([[["¿Qué quiero?", "metas y deseos"], HIS_CLARO.naranja, FT_NARANJA], [["¿Qué tengo?", "saberes, apoyos,", "recursos"], HIS_CLARO.verde, FT_VERDE], [["¿Qué me falta?", "obstáculos y", "condicionamientos"], HIS_CLARO.rojo, FT_ROJO], [["¿Qué pasos daré?", "este año, en dos", "años, en cinco"], HIS_CLARO.azul, FT_AZUL]], 80, 120);
    o += c146(120, 230, 560, 90, HIS_CLARO.violeta, FT_VIOLETA, ["Valores en juego", "¿qué es importante para mí? ¿a quién afecta lo que decido?"]);
    o += c146(120, 340, 560, 80, HIS_CLARO.gris, FT_SUAVE, ["¿Quién me puede ayudar?", "familia, escuela, becas, orientación vocacional"]);
    return pie146(t146(o, "Mi proyecto, por ahora"), "Un proyecto de vida no es un plan cerrado: se revisa y se cambia."); }},
  {id:"et146-trabajo", mat:"etica", t:"Trabajo registrado y no registrado: qué derechos tiene cada uno", k:/trabajo, derechos/, svg:() => {
    const F = ["Obra social", "Aportes para la jubilación", "Vacaciones pagas", "Aguinaldo", "Seguro por accidente (ART)", "Indemnización por despido"];
    let o = c146(260, 62, 250, 46, HIS_CLARO.verde, FT_VERDE, ["Registrado"], {fs:16, b:true}) + c146(530, 62, 250, 46, HIS_CLARO.rojo, FT_ROJO, ["No registrado"], {fs:16, b:true});
    F.forEach((t, i) => { const y = 116 + i * 46; o += c146(20, y, 230, 40, HIS_CLARO.gris, FT_SUAVE, [t], {fs:14}) + c146(260, y, 250, 40, "#ffffff", FT_VERDE, ["sí"], {fs:15, b:true}) + c146(530, y, 250, 40, "#ffffff", FT_ROJO, ["no"], {fs:15, b:true}); });
    o += ftT(400, 412, "Art. 14 bis: jornada limitada, salario mínimo, igual remuneración por igual tarea.", {a:"middle", fs:14, b:true});
    o += ftT(400, 436, "Trabajo infantil: prohibido antes de los 16 años.", {a:"middle", fs:14, c:FT_SUAVE});
    return pie146(t146(o, "El mismo trabajo, distintos derechos"), "Sin registro, los derechos no desaparecen pero no se cumplen: se pueden reclamar."); }},
  {id:"et146-organizaciones", mat:"etica", t:"Partidos, sindicatos y organizaciones sociales", k:/organizaciones sociales/, svg:() => {
    const C = [["Partidos políticos", ["buscan gobernar", "presentan candidatos", "art. 38 de la Constitución"], HIS_CLARO.azul, FT_AZUL], ["Sindicatos", ["defienden derechos", "de trabajadores", "negocian salarios"], HIS_CLARO.naranja, FT_NARANJA], ["Organizaciones sociales", ["comedores, ONG,", "asociaciones vecinales", "reclaman y gestionan"], HIS_CLARO.verde, FT_VERDE], ["Cooperativas", ["trabajo o servicios", "en común", "decisiones democráticas"], HIS_CLARO.violeta, FT_VIOLETA]];
    let o = "";
    C.forEach(([t, L, f, b], i) => { o += c146(20 + i * 192, 70, 176, 56, f, b, hisWrap(t, 16), {fs:15, b:true}) + c146(20 + i * 192, 134, 176, 120, "#ffffff", b, L, {fs:13}); });
    o += ftFlecha(400, 262, 400, 300, FT_TINTA, 2.5);
    o += c146(150, 304, 500, 66, HIS_CLARO.gris, FT_SUAVE, ["Estado", "recibe demandas, sanciona leyes, ejecuta políticas"], {fs:15, b1:1});
    o += ftT(400, 410, "Hacer política no es solo votar: también es organizarse para cambiar algo.", {a:"middle", fs:15, b:true});
    return pie146(t146(o, "Formas de organizarse"), "Cada organización tiene fines y formas de acción distintas."); }}
];

/* En Ética, las figuras de Ética del tema (antes «Trabajo, derechos y ciudadanía» traía la energía mecánica de Física) */
/* Materias sin figuras ni fórmulas de Física: antes «Circuitos de circulación del arte» o «Agentes económicos y circuito económico» traían el circuito eléctrico y la ley de Ohm */
const SIN_FISICA146 = /^(etica|artistica|sociologia|economia|filosofia|psicologia|comunicacion|ingles|educacion_fisica|taller|lengua|historia)$/;
const FIG_FISICA146 = new Set(["arquimedes", "atomo", "caida", "calor", "cargas", "circuito", "dcl", "energia", "espectro", "fases", "iman", "lentes", "luz", "mru", "mruv", "onda", "palanca", "plano", "seriepar", "sonido", "termometro", "tiro"]);
const esFisica146 = f => FIG_FISICA146.has(f.id) || /^f13\d-/.test(f.id);
function sinFisica146(){ try { return SIN_FISICA146.test(String(mat136(val("materia")) || "")) && !legado146(val("tema")); } catch (e) { return false; } }
function figurasTemaV148(){
  const L0 = figurasTemaV146();
  const L = sinFisica146() ? L0.filter(f => !esFisica146(f)) : L0;
  try {
    if (eti146()){
      const T = etiTema146();
      if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean);
      return L.filter(f => !/^(fis|f\d|energia)/.test(f.id) && (!f.mat || f.mat === "etica"));
    }
    return L.filter(f => !/^et146-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
/* Ética no usa fórmulas */
function fxDelTema(){
  const L = fxDelTemaV146();
  try { return eti146() || sinFisica146() ? [] : L; } catch (e) { logSilencioso(e); return L; }
}
function initV146(){
  initV300();
  try {
    FIG146.forEach(f => { if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    if (NAP_AREAS.fe && !NAP_AREAS.fe.cb1){
      NAP_AREAS.fe.cb1 = NAP_FE_CB146; NAP_AREAS.fe.cb2 = NAP_FE_CB146;
      NAP_AREAS.fe.fcb = ["NAP Formación Ética y Ciudadana, Ciclo Básico (Ministerio de Educación de la Nación)", "https://www.educ.ar/recursos/150199/coleccion-ncleos-de-aprendizajes-prioritarios-nap"];
    }
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV146", e, "aviso"); }
}
