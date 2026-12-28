/* ============================================================
   Versión 301: Historia y Ética con fuentes comprobadas.
   Se corrigieron datos y se cambiaron por documentos las escenas inventadas que nombraban lugares de Tucumán. Acá queda
   lo que decía antes cada campo, solo para las planificaciones guardadas hasta la versión 300 (legado301): lo nuevo está
   en 690-historia-y-etica.js, con su fuente en un comentario. No corregir ni copiar de acá.
   En las listas (ob, de, ci) va el lugar del renglón y su texto anterior.
   ============================================================ */
function legado301(tema){
  try { return !!state.leg301 && state.leg301 === claveLeg131(mat136(val("materia")), val("anio"), tema); }
  catch (e) { logSilencioso(e); return false; }
}
function antes301(T){
  const A = T && T.v301 && ANTES301[T.v301];
  if (!A || !legado301(val("tema"))) return antes303(T);
  const o = {...T};
  Object.entries(A).forEach(([k, v]) => { o[k] = Array.isArray(T[k]) ? T[k].map((x, i) => v[i] || x) : v; });
  return o;
}
/* con Object.assign queda en el programa: si pasara al archivo de datos, los celulares lo bajarían entero de nuevo */
const ANTES301 = Object.assign({}, {
  casa:{f:"La casa donde se declaró la independencia en 1816 se demolió casi entera en 1903; solo se conservó el salón de la jura. La fachada que hoy se ve en la calle Congreso se reconstruyó en 1943 a partir de una fotografía tomada en 1869.",
    de:{2:"Cada grupo arma una línea de tiempo con hechos de la historia de la casa y de la ciudad (traslado desde Ibatín en 1685, 1816, 1869, 1903, 1943) y calcula en qué siglo ocurrió cada uno."}},
  pedro:{fu:"situación escrita para la clase, basada en las obligaciones de un campesino en la Europa feudal del siglo XI"},
  quilmes:{f:"En los Valles Calchaquíes, la Ciudad Sagrada de Quilmes llegó a reunir miles de habitantes, con terrazas de cultivo, viviendas de piedra y un pucará en lo alto del cerro. Resistieron a los españoles más de un siglo; en 1667 los sobrevivientes fueron trasladados a pie hasta las cercanías de Buenos Aires.",
    fu:"situación escrita para la clase a partir de la historia de la Ciudad Sagrada de Quilmes",
    q:"¿Cómo se organizaba una sociedad de varios miles de personas en un valle de altura? ¿Por qué creen que resistieron tanto tiempo? ¿Por qué hay una ciudad Quilmes en Buenos Aires?"},
  colon:{f:"«Ellos deben ser buenos servidores y de buen ingenio, que veo que muy presto dicen todo lo que les decía, y creo que ligeramente se harían cristianos.»",
    fu:"Diario de Cristóbal Colón, octubre de 1492"},
  ibatin:{f:"San Miguel de Tucumán se fundó en 1565 en Ibatín, al pie del cerro. En 1685 la ciudad se trasladó al sitio actual, más cerca del camino que iba de Potosí a Buenos Aires. Por ese camino pasaban mulas, carretas, tejidos y la plata de las minas.",
    fu:"situación escrita para la clase",
    q:"¿Por qué una ciudad se muda entera? ¿Qué tenía que ver Tucumán con unas minas de plata que estaban a más de mil kilómetros?",
    de:{0:"Con el esquema del circuito de Potosí, los estudiantes ubican qué aportaba cada región (Tucumán, Córdoba, Buenos Aires) y explican por qué Tucumán se trasladó en 1685."}},
  octubre:{f:"En 1940 un joven de Monteros deja la zafra y viaja en tren a Buenos Aires. Consigue trabajo en una fábrica textil de Avellaneda, vive en una pensión y se afilia al sindicato. El 17 de octubre de 1945 cruza el Riachuelo con sus compañeros y camina hasta la Plaza de Mayo.",
    fu:"situación escrita para la clase",
    q:"¿Por qué alguien dejaría Tucumán para trabajar en Buenos Aires en esos años? ¿Por qué había fábricas nuevas? ¿Por qué marcharon a la plaza?",
    de:{0:"A partir de la situación del inicio, los estudiantes ubican en un mapa el recorrido del migrante y anotan qué lo empujó a irse y qué lo atrajo de Buenos Aires.", 1:"Con el esquema de la sustitución de importaciones se explica la cadena: crisis de 1929, caída de exportaciones, fábricas locales y migración interna.", 4:"Se analizan derechos del período (aguinaldo, vacaciones pagas, voto femenino de 1947) y se debate qué significaba el Estado Benefactor; cada grupo argumenta con datos."}},
  censo:{f:"En el censo de 1914, casi uno de cada tres habitantes de la Argentina había nacido en otro país; en la ciudad de Buenos Aires, casi la mitad de la población era extranjera. Muchos vivían en conventillos: una pieza por familia, un baño para todo el patio.",
    fu:"datos del Tercer Censo Nacional, 1914",
    de:{0:"Se analizan los datos del censo de 1914 en un gráfico de barras: población nativa y extranjera en el país y en Buenos Aires."}},
  voto1916:{f:"En 1916 votaron por primera vez los varones con voto secreto y obligatorio, y ganó Hipólito Yrigoyen. En 1930 un golpe de Estado lo derrocó. En 1947 la Ley 13.010 reconoció el voto de las mujeres, que votaron por primera vez en 1951. En 1955 otro golpe derrocó a Perón."},
  africa:{f:"En agosto de 1961 apareció de un día para el otro un muro que partía Berlín en dos. Del otro lado quedaron vecinos, parientes y lugares de trabajo. El muro duró 28 años, hasta el 9 de noviembre de 1989. En esos mismos años, decenas de países de África y Asia se independizaron: solo en 1960 lo hicieron diecisiete países africanos."},
  ingenios:{f:"El 22 de agosto de 1966 el gobierno de Onganía intervino siete ingenios tucumanos. Hacia 1968 ya habían cerrado once. Pueblos enteros como Santa Lucía o Lastenia vieron desaparecer su fuente de trabajo, y decenas de miles de tucumanos tuvieron que emigrar.",
    fu:"situación escrita para la clase a partir de Bravo (coord.), 2022"},
  strassera:{f:"«Señores jueces: quiero renunciar expresamente a toda pretensión de originalidad para cerrar esta requisitoria. Quiero utilizar una frase que no me pertenece, porque pertenece ya a todo el pueblo argentino. Señores jueces: Nunca más.»",
    fu:"alegato del fiscal Julio César Strassera en el Juicio a las Juntas, 18 de septiembre de 1985"},
  mesa:{fu:"situación escrita para la clase"},
  listas:{fu:"situación escrita para la clase"},
  mensaje:{fu:"situación escrita para la clase"},
  martina:{fu:"situación escrita para la clase"},
  voto16:{f:"Desde 2012, en la Argentina pueden votar los jóvenes de 16 y 17 años. Para ellos el voto es optativo; desde los 18 es obligatorio.",
    fu:"situación escrita para la clase a partir de la Ley 26.774",
    q:"¿Qué es ser ciudadano? ¿Empieza el día que uno vota por primera vez? ¿Por qué el voto es optativo a los 16?",
    ob:{1:"Caracterizar el voto en la Argentina: universal, secreto y obligatorio, y optativo entre los 16 y los 17 años."}},
  lengua:{f:"En una escuela de Tafí Viejo, un estudiante que habla quechua en su casa dejó de hacerlo en el recreo porque se reían de él. Otra escuela de los Valles Calchaquíes organiza cada año una jornada donde las familias enseñan su lengua, sus comidas y sus juegos.",
    fu:"situación escrita para la clase",
    q:"¿Por qué alguien escondería su lengua? ¿Qué hace cada escuela con la diversidad? ¿Qué podemos hacer nosotros?",
    de:{0:"Se comparan las dos escuelas de la situación: qué hace cada una con la diversidad y qué consecuencias tiene para los estudiantes."}},
  ddhh:{f:"En 1994 la reforma constitucional dio jerarquía constitucional a once declaraciones y tratados de derechos humanos, entre ellos la Declaración Universal y la Convención Americana. Desde entonces, una persona puede reclamar ante la Comisión Interamericana si la justicia argentina no protege sus derechos.",
    fu:"situación escrita para la clase a partir del artículo 75, inciso 22, de la Constitución",
    de:{0:"Se ubican en una línea de tiempo el Holocausto, la Declaración Universal (1948), la Convención Americana (1969), el terrorismo de Estado y la reforma de 1994."}},
  lapices:{f:"«No somos el futuro, somos el presente.» Con esa consigna, estudiantes secundarios de distintas provincias organizaron en los últimos años marchas y campañas por el boleto estudiantil, la educación sexual integral y el cuidado del ambiente.",
    fu:"situación escrita para la clase",
    q:"¿Qué significa esa consigna? ¿Las organizaciones juveniles cambian algo? ¿Por qué a veces se desconfía de la participación de los jóvenes?",
    de:{0:"Se analiza la consigna del inicio y se recopilan ejemplos de participación juvenil conocidos por el grupo."},
    ci:{1:"Cada estudiante escribe si la consigna del inicio lo representa y por qué."}},
  falsas:{f:"Una foto de una inundación circula por grupos de mensajes con el texto «Así está hoy Yerba Buena». Miles de personas la comparten. Al día siguiente se descubre que la foto era de otra ciudad y de hace cinco años.",
    fu:"situación escrita para la clase",
    q:"¿Por qué la gente la compartió sin verificar? ¿Quién gana con una noticia falsa? ¿Cómo se forma lo que «todos piensan» sobre un tema?",
    de:{0:"Se analiza el caso de la foto: cómo circuló, quién la creó, por qué se creyó y qué consecuencias tuvo."}},
  comedor:{f:"En un barrio de San Miguel de Tucumán, un comedor comunitario empezó con una olla en la casa de una vecina. Hoy es una asociación civil que da apoyo escolar, gestiona un merendero y reclamó al municipio por la red de agua. Algunas de sus integrantes militan en partidos políticos; otras, no.",
    fu:"situación escrita para la clase",
    q:"¿Eso es hacer política? ¿Qué diferencia hay entre un partido político, un sindicato y una organización social? ¿Por qué la gente se organiza?",
    de:{0:"Se analiza el caso del comedor: cómo empezó, qué hace hoy, con quién se relaciona y qué reclama."}}
});
/* Versión 303: «votaron por primera vez en 1951» pasó a decir que fue en una elección nacional; así queda en lo guardado hasta la 302 */
function antes303(T){
  try { if (T && T.v301 === "voto1916" && state.leg303 && state.leg303 === claveLeg131(mat136(val("materia")), val("anio"), val("tema"))) return {...T, f:T.f.replace("por primera vez en una elección nacional en 1951", "por primera vez en 1951")}; }
  catch (e) { logSilencioso(e); }
  return T;
}
/* Versión 302: la pregunta del Éxodo Jujeño decía que «no dejó nada»; así queda en lo guardado hasta la 301 */
function preguntaAntes302(T){
  try { if (T.e === "exodo" && state.leg302 && state.leg302 === claveLeg131(mat136(val("materia")), val("anio"), val("tema"))) return "¿Por qué el pueblo se fue y no dejó nada?"; }
  catch (e) { logSilencioso(e); }
  return T.q;
}
