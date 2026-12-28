/* ============================================================
   Versión 300: situaciones de inicio propias para temas que abrían con la de otro.
   «Operativo Independencia» y «Revolución de Mayo» abrían con la Casa Histórica (1816); «Revolución Industrial», en
   4.º a 6.º, con el reparto de África; «Cambio climático» en Química, con la foto de la helada; y Chagas salía como
   «las chagas». Las planificaciones guardadas antes conservan lo que tenían (legado300, en 262-nap-del-tema.js).
   Fuentes: Decreto 261/75 (argentina.gob.ar, norma 210287); Actas capitulares de mayo de 1810; Factory Act de 1833
   (The National Archives). La relación con la actualidad de cada tema está en complementos/actualidad.js.
   ============================================================ */
const HIS300 = [
  /* Fuentes, leídas el 28/12/2026. No sumar un dato que no esté en un documento oficial o de la época.
     Decreto S 261/75: argentina.gob.ar/normativa/nacional/norma-210287/texto. Cierre de ingenios: ley 27.620.
     Escuelita de Famaillá: decreto 2243/2015 y argentina.gob.ar/derechoshumanos/sitiosdememoria/la-escuelita-de-famailla.
     Desembarco, «guerrilla instalada en el monte» y juicios: argentina.gob.ar/noticias/47-anos-del-operativo-independencia-… */
  {n300:1, a:["7", "8", "9", "10", "11", "12"], k:/operativo independencia/,
   f:"«El Comando General del Ejército procederá a ejecutar las operaciones militares que sean necesarias a efectos de neutralizar y/o aniquilar el accionar de los elementos subversivos que actúan en la Provincia de Tucumán.»",
   fu:"Decreto secreto 261/75, artículo 1, 5 de febrero de 1975",
   q:"¿Quién gobernaba el país en febrero de 1975? ¿Qué le ordena el decreto al Ejército y en qué lugar? ¿Por qué un gobierno haría secreto un decreto así?",
   og:"Que los estudiantes expliquen qué fue el Operativo Independencia, en qué contexto se ordenó y por qué se lo considera el inicio de la represión clandestina que se extendió a todo el país con la dictadura de 1976.",
   ob:["Ubicar el Operativo Independencia (febrero de 1975) en una línea de tiempo con el cierre de ingenios de 1966 y el golpe de Estado del 24 de marzo de 1976.", "Analizar un decreto como fuente: quién lo firma, qué ordena y qué no dice.", "Explicar qué fue un centro clandestino de detención a partir del caso de la Escuelita de Famaillá.", "Reconocer continuidades entre lo que pasó en Tucumán en 1975 y lo que la dictadura hizo en todo el país desde 1976."],
   de:["Se analiza el decreto: lo firmó la presidenta María Estela Martínez de Perón más de un año antes del golpe, era secreto y recién se publicó en el Boletín Oficial en 2013. Se busca en el diccionario «aniquilar» y se discute qué permite una orden escrita así.", "Se reconstruye el contexto en el pizarrón con dos fuentes oficiales: la ley 27.620, que recuerda el cierre de ingenios de 1966 por la dictadura de Onganía, y la nota oficial del Gobierno nacional por los 47 años del operativo, que cuenta el desembarco de 1.500 soldados el 9 de febrero de 1975 para «combatir a la guerrilla instalada en el monte».", "En grupos leen lo que dice el decreto 2243/2015 sobre la Escuelita de Famaillá: se construyó como escuela entre 1972 y 1974 y desde febrero de 1975 funcionó ahí el primer centro clandestino de detención. Anotan qué quiere decir «clandestino».", "Con la línea de tiempo de memoria, verdad y justicia, se marca qué pasó en Tucumán antes del 24 de marzo de 1976 y qué se extendió al resto del país después.", "Cada grupo explica, con dos datos de las fuentes, por qué el Operativo Independencia se estudia junto con la dictadura aunque haya empezado antes del golpe."],
   ci:["Cada estudiante escribe qué diferencia hay entre juzgar a una persona acusada de un delito y detenerla en un lugar clandestino.", "Se cuenta que la justicia juzgó estos hechos como delitos de lesa humanidad, con un primer juicio que terminó en 2017, y se anotan preguntas para seguir investigando."],
   cr:"Explica qué fue el Operativo Independencia y lo relaciona con el terrorismo de Estado.",
   nap:["Derechos, deberes, vulneraciones", "Terrorismo de Estado", "Inestabilidad política argentina"], fig:["his145-memoria", "h-dictadura"]},
  /* Actas capitulares del 21 al 25 de mayo de 1810 (gutenberg.org/ebooks/19643): los votos, las 450 esquelas, el resultado,
     el juramento y la circular del 27 de mayo. Los discursos de Lué y de Castelli que cuentan los manuales no están en el acta. */
  {n300:1, a:["7", "8", "9", "10", "11", "12"], k:/revolucion(es)? de mayo|semana de mayo|cabildo abierto|primera junta|^(el )?25 de mayo/,
   f:"El 22 de mayo de 1810, el Cabildo de Buenos Aires preguntó a los vecinos convocados si otra autoridad debía reemplazar al virrey. Según el acta, el obispo Lué votó que el virrey «continúe en el ejercicio de sus funciones», acompañado por dos funcionarios. Cornelio Saavedra votó que el mando pasara al Cabildo hasta formar una junta, y que «no quede duda de que el pueblo es el que confiere la autoridad o mando».",
   fu:"actas del Cabildo de Buenos Aires, 22 de mayo de 1810, con la ortografía actual",
   q:"¿En qué se diferencian los dos votos? ¿De dónde viene la autoridad para Saavedra? ¿Alguno de los dos habla de independencia?",
   og:"Que los estudiantes expliquen la Revolución de Mayo como resultado de causas externas e internas, reconozcan las posiciones en juego y la distingan de la declaración de la independencia de 1816.",
   ob:["Explicar las causas externas e internas de la Revolución de Mayo.", "Ordenar los hechos del 21 al 25 de mayo de 1810 a partir de las actas del Cabildo.", "Comparar los votos del cabildo abierto e identificar qué proponía cada uno.", "Diferenciar lo que se decidió en 1810 de lo que se declaró en Tucumán en 1816."],
   de:["Se reparten los dos votos: la mitad del curso explica el de Lué y la otra mitad, el de Saavedra, al que adhirieron Belgrano y Castelli. Castelli pidió además que los vocales los eligiera el pueblo. Después se lee el resultado: la mayoría votó que el virrey cesara en el mando.", "Con el esquema de causas de la Revolución de Mayo, se separan las externas de las internas.", "Se lee a quiénes invitó el Cabildo: «la principal y más sana parte» del vecindario, con 450 esquelas para funcionarios, religiosos, jefes militares, alcaldes de barrio, vecinos y profesores. En grupos anotan quiénes no aparecen en esa lista.", "Se analiza el juramento de la Junta del 25 de mayo, que prometió conservar estos territorios para Fernando VII, y se discuten explicaciones posibles.", "Se ubica a Tucumán en el proceso: la Junta pidió por carta un diputado por cada ciudad o villa de las provincias. Se discute qué tenía que decidir cada ciudad al recibir ese pedido."],
   ci:["Cada estudiante completa en la carpeta un cuadro de dos columnas: qué se decidió en 1810 y qué en 1816.", "Se vuelve sobre quiénes no fueron invitados al Cabildo y qué cambia en la historia si se pregunta por ellos."],
   cr:"Explica las causas de la Revolución de Mayo y la distingue de la declaración de la independencia.",
   nap:["Independencias hispanoamericanas"], fig:["h-esq-mayo", "h-mayo"]},
  /* Friedrich Engels, «The Condition of the Working-Class in England in 1844» (gutenberg.org/ebooks/17306), que resume el informe
     oficial de la Comisión de Fábricas de 1833 y la ley que le siguió. Edad mínima en la Argentina: ley 26.390.
     Tucumán: fichas de la Casa del Obispo Colombres y de la estación del Ferrocarril Central Córdoba, en argentina.gob.ar. */
  {n300:1, a:["10", "11", "12"], k:/^(la )?(primera )?revolucion industrial( en (inglaterra|europa|gran bretana))?$/,
   f:"«El obrero tiene que estar en la fábrica a las cinco y media de la mañana; si llega un par de minutos tarde, lo multan; si llega diez minutos tarde, no lo dejan entrar hasta que termina el desayuno y pierde la cuarta parte del jornal.»",
   fu:"Friedrich Engels, La situación de la clase obrera en Inglaterra en 1844, traducido del inglés para la clase",
   q:"¿Quién decide a qué hora se empieza a trabajar? ¿Qué pasa si alguien llega tarde? ¿En qué se parece y en qué se diferencia de un trabajo de hoy?",
   og:"Que los estudiantes expliquen los cambios técnicos, económicos y sociales de la Revolución Industrial y reconozcan cómo transformó el trabajo y la vida cotidiana.",
   ob:["Explicar las causas de la Revolución Industrial en Inglaterra.", "Comparar el trabajo en la casa con el trabajo en la fábrica.", "Analizar las condiciones de trabajo de adultos y chicos a partir de una fuente de la época.", "Relacionar esos cambios con la producción de azúcar y el ferrocarril en Tucumán."],
   de:["Se presenta al autor, que escribió para denunciar esas condiciones, y se arma un cuadro con lo que cuenta: antes, la familia hilaba y tejía en su casa y el tejedor elegía cuándo trabajar; en la fábrica, el horario lo marca la campana.", "Lectura guiada del libro de texto sobre las causas de la Revolución Industrial en Inglaterra.", "En grupos analizan lo que Engels toma del informe oficial de 1833: se empleaba a chicos, por lo general desde los ocho o nueve años, y la jornada llegaba muchas veces a catorce o dieciséis horas. La ley que siguió prohibió emplear a menores de nueve años, salvo en las fábricas de seda. ¿Qué muestra esa prohibición sobre lo que pasaba antes?", "Se compara con la ley argentina 26.390, que prohíbe el trabajo de menores de dieciséis años, y cada grupo argumenta qué cambió y qué falta.", "Se relaciona con Tucumán: hacia 1821 el obispo Colombres molía la caña con trapiches de palo movidos por bueyes, y en 1876 se inauguró la estación del ferrocarril, que pedían los industriales azucareros. ¿Qué cambia para producir y vender azúcar?"],
   ci:["Cada estudiante escribe un párrafo que explique cómo cambió el trabajo, con dos datos de la fuente.", "Se completa el esquema de causas, cambios y consecuencias en la carpeta."],
   cr:"Explica cómo la Revolución Industrial transformó la producción, el trabajo y la vida cotidiana.",
   nap:["Problemas sociales desde la multicausalidad"], fig:["his145-revoluciones"]}
];
HIS145.unshift(...HIS300);

/* Cambio climático en Química: la combustión y el dióxido de carbono en lugar de la helada */
const CLIMA300 = /climatic|calentamiento global|efecto invernadero/;
const CTX300 = {a:["cn"], solo137:"quimica", k:"climatico climatica invernadero calentamiento global", ver:"una foto de la salida de la escuela, con motos, autos y ómnibus en marcha", q:"Cuando un motor quema nafta, ¿adónde va el carbono que tenía la nafta? ¿Qué tiene que ver ese gas con el clima?", cts:"la combustión de la nafta, el gas y la caña, y el dióxido de carbono que llega al aire"};
/* 2 C8H18 + 25 O2 → 16 CO2 + 18 H2O: 228 g de octano dan 704 g de CO2, 3,09 veces */
const ANT300 = {k:"climatico climatica invernadero calentamiento global", q:"Cuando se quema del todo un kilo de octano, uno de los componentes de la nafta, se forman unos tres kilos de dióxido de carbono. ¿De dónde sale la masa que falta?", exp:"se infla un globo con el gas que producen el bicarbonato y el vinagre y otro con aire, y se los compara en una balanza de percha hecha con hilo; después se escribe la combustión del metano y se cuentan los átomos de cada lado"};
/* Chagas en Biología: «La enfermedad de Chagas» abría con el dengue */
const CTX300B = {a:["cn"], solo137:"biologia", k:"chagas vinchuca vinchucas", ver:"una foto de una vinchuca", q:"¿Vieron alguna vez una vinchuca en una casa? ¿Qué hay que hacer si aparece una?", cts:"la vinchuca, las vías de transmisión del Chagas y cómo se previene"};
/* La situación no va en los temas de «re», salvo en lo guardado antes */
const salvo300 = (antes, re, mat) => ({test:tn => !!(antes && antes.test(tn)) || (re.test(tn) && (!mat || mat136(val("materia")) === mat) && !legado300(val("tema")))});
function initV300(){
  try {
    CONTEXTOS.push({...CTX300B, k136:CTX300B.k});
    CONTEXTOS.filter(c => /casos de dengue/.test(c.q)).forEach(c => { c.no136 = salvo300(c.no136, /chagas|vinchuca/, "biologia"); });
    /* la escena de la Casa Histórica, con su pregunta sobre 1816, no va en el Operativo Independencia */
    IX_TEMAS.filter(x => x.e === "casahistorica").forEach(x => { const k = x.k; x.k = {source:k.source, test:t => k.test(t) && !(/operativo independencia/.test(t) && !legado300(val("tema")))}; });
    CONTEXTOS.push({...CTX300, k136:CTX300.k});
    ANT137.push(ANT300);
    CONTEXTOS.filter(c => /pasto amanece blanco/.test(c.q)).forEach(c => { c.no136 = salvo300(c.no136, CLIMA300, "quimica"); });
  } catch (e) { logSilencioso(e); }
}
