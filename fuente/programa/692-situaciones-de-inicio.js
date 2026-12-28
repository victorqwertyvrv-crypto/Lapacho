/* ============================================================
   Versión 300: situaciones de inicio propias para temas que abrían con la de otro.
   «Operativo Independencia» y «Revolución de Mayo» abrían con la Casa Histórica (1816); «Revolución Industrial», en
   4.º a 6.º, con el reparto de África; «Cambio climático» en Química, con la foto de la helada; y Chagas salía como
   «las chagas». Las planificaciones guardadas antes conservan lo que tenían (legado300, en 262-nap-del-tema.js).
   Fuentes: Decreto 261/75 (argentina.gob.ar, norma 210287); Actas capitulares de mayo de 1810; Factory Act de 1833
   (The National Archives). La relación con la actualidad de cada tema está en complementos/actualidad.js.
   ============================================================ */
const HIS300 = [
  {n300:1, a:["7", "8", "9", "10", "11", "12"], k:/operativo independencia/,
   f:"«El Comando General del Ejército procederá a ejecutar las operaciones militares que sean necesarias a efectos de neutralizar y/o aniquilar el accionar de los elementos subversivos que actúan en la provincia de Tucumán.»",
   fu:"Decreto 261, artículo 1, 5 de febrero de 1975",
   q:"¿Quién gobernaba el país en febrero de 1975? ¿Qué le ordena el decreto al Ejército y en qué lugar? ¿Qué conocen en sus familias o en su localidad sobre esos años?",
   og:"Que los estudiantes expliquen qué fue el Operativo Independencia, en qué contexto se ordenó y por qué se lo considera un antecedente del terrorismo de Estado de la última dictadura.",
   ob:["Ubicar el Operativo Independencia (febrero de 1975) en la línea de tiempo que va del cierre de ingenios de 1966 a la recuperación democrática de 1983.", "Analizar un decreto como fuente: quién lo firma, qué ordena y qué no dice.", "Explicar qué fue un centro clandestino de detención a partir del caso de la Escuelita de Famaillá.", "Reconocer continuidades entre lo que pasó en Tucumán en 1975 y lo que la dictadura extendió a todo el país desde 1976."],
   de:["Se analiza el decreto: lo dictó un gobierno elegido por el voto, un año antes del golpe, y era secreto. Se busca en el diccionario «aniquilar» y se discute qué permite una orden escrita así.", "Se reconstruye el contexto en el pizarrón: el cierre de ingenios de 1966, la desocupación, las protestas obreras y estudiantiles, y la guerrilla del ERP en el monte tucumano desde 1974.", "En grupos leen un texto breve sobre la Escuelita de Famaillá, una escuela sin inaugurar que se usó como centro clandestino de detención, y anotan quiénes fueron llevados ahí y por qué era clandestino.", "Con la línea de tiempo de memoria, verdad y justicia, se marca qué pasó en Tucumán antes del 24 de marzo de 1976 y qué se extendió al resto del país después.", "Cada grupo explica, con dos datos de la clase, por qué el Operativo Independencia se estudia junto con la dictadura aunque haya empezado en democracia."],
   ci:["Cada estudiante escribe qué diferencia hay entre juzgar a una persona acusada de un delito y hacerla desaparecer.", "Se anotan preguntas para investigar en la localidad: qué lugares, nombres de calles o señales recuerdan esos años."],
   cr:"Explica qué fue el Operativo Independencia y lo relaciona con el terrorismo de Estado.",
   nap:["Derechos, deberes, vulneraciones", "Terrorismo de Estado", "Inestabilidad política argentina"], fig:["his145-memoria", "h-dictadura"]},
  {n300:1, a:["7", "8", "9", "10", "11", "12"], k:/revolucion(es)? de mayo|semana de mayo|cabildo abierto|primera junta|^(el )?25 de mayo/,
   f:"El 22 de mayo de 1810 se discutió en el Cabildo de Buenos Aires quién debía gobernar, porque el rey de España estaba preso de Napoleón. El obispo Lué sostuvo que, mientras quedara un pedazo de España libre, debían mandar los españoles. Juan José Castelli respondió que, sin rey, el poder volvía al pueblo. Se había invitado a unos 450 vecinos y fueron cerca de 250.",
   fu:"situación escrita para la clase, a partir de las actas del Cabildo",
   q:"¿Con cuál de los dos argumentos están de acuerdo y por qué? ¿Quiénes no fueron invitados a esa reunión? ¿Se habló ese día de independencia?",
   og:"Que los estudiantes expliquen la Revolución de Mayo como resultado de causas externas e internas, reconozcan los intereses en juego y la distingan de la declaración de la independencia de 1816.",
   ob:["Explicar las causas externas e internas de la Revolución de Mayo.", "Ordenar los hechos de la Semana de Mayo, del 18 al 25 de mayo de 1810.", "Comparar los argumentos del cabildo abierto e identificar qué interés defendía cada sector.", "Diferenciar lo que se decidió en 1810 de lo que se declaró en Tucumán en 1816."],
   de:["Se reparten los dos argumentos del 22 de mayo: la mitad del curso prepara la defensa de uno y la otra mitad, la del otro; después se escuchan y se vota.", "Con el esquema de causas de la Revolución de Mayo se separan las externas (la invasión de Napoleón a España, las revoluciones de fines del siglo XVIII) de las internas (el malestar con el monopolio comercial, las milicias formadas en las invasiones inglesas).", "En grupos ordenan tarjetas con los hechos del 18 al 25 de mayo y escriben qué cambió entre el primero y el último.", "Se analiza que la Primera Junta juró gobernar en nombre de Fernando VII, y se discuten las explicaciones posibles.", "Se ubica a Tucumán en el proceso: las ciudades del interior tuvieron que decidir si reconocían a la Junta y mandaban un diputado, y dos años después se peleó acá la batalla de Tucumán."],
   ci:["Cada estudiante completa en la carpeta un cuadro de dos columnas: qué se decidió en 1810 y qué en 1816.", "Se vuelve sobre quiénes no estuvieron en el Cabildo (mujeres, pueblos originarios, personas esclavizadas) y qué cambió para ellos."],
   cr:"Explica las causas de la Revolución de Mayo y la distingue de la declaración de la independencia.",
   nap:["Independencias hispanoamericanas"], fig:["h-esq-mayo", "h-mayo"]},
  {n300:1, a:["10", "11", "12"], k:/^(la )?(primera )?revolucion industrial( en (inglaterra|europa|gran bretana))?$/,
   f:"Manchester, hacia 1830. Todavía es de noche cuando suena la campana de la fábrica de algodón. Entran hombres, mujeres y también chicos, que van a pasar más de diez horas al lado de las máquinas. Sus abuelos hilaban y tejían en la casa, en el campo, y paraban cuando querían.",
   fu:"situación escrita para la clase",
   q:"¿Qué ganó y qué perdió esa familia al pasar de la casa a la fábrica? ¿Quién decide ahora a qué hora se empieza y se termina? ¿Por qué los dueños contrataban chicos?",
   og:"Que los estudiantes expliquen los cambios técnicos, económicos y sociales de la Revolución Industrial y reconozcan cómo transformó el trabajo y la vida cotidiana.",
   ob:["Explicar por qué la Revolución Industrial empezó en Inglaterra a fines del siglo XVIII.", "Comparar el trabajo en el taller doméstico con el trabajo en la fábrica.", "Analizar las condiciones de vida de los obreros y las primeras formas de protesta y organización.", "Relacionar las fábricas y el ferrocarril con los cambios que llegaron después a la Argentina."],
   de:["Se arma en el pizarrón un cuadro con el trabajo en la casa y en la fábrica: quién es el dueño de las herramientas, quién fija el horario, qué hace cada persona y cuánto se produce.", "Lectura guiada sobre las causas en Inglaterra: carbón y hierro, capitales, mercados para vender y gente que dejaba el campo.", "En grupos analizan la ley inglesa de fábricas de 1833, que prohibió el trabajo de menores de nueve años en las textiles: qué muestra esa prohibición sobre lo que pasaba antes.", "Se comparan dos respuestas de los trabajadores, romper las máquinas (luditas) y organizarse en sindicatos, y se discute qué buscaba cada una.", "Se relaciona el proceso con Tucumán: la llegada del ferrocarril en 1876 y las máquinas de vapor en los ingenios; cada grupo argumenta qué cambió para los trabajadores."],
   ci:["Cada estudiante escribe un párrafo desde el lugar de una persona de esa fábrica, con dos datos trabajados en la clase.", "Se completa el esquema de causas, cambios y consecuencias en la carpeta."],
   cr:"Explica cómo la Revolución Industrial transformó la producción, el trabajo y la vida cotidiana.",
   nap:["Problemas sociales desde la multicausalidad"], fig:["his145-revoluciones"]}
];
HIS145.unshift(...HIS300);

/* Cambio climático en Química: la combustión y el dióxido de carbono en lugar de la helada */
const CLIMA300 = /climatic|calentamiento global|efecto invernadero/;
const CTX300 = {a:["cn"], solo137:"quimica", k:"climatico climatica invernadero calentamiento global", ver:"una foto de la salida de la escuela, con motos, autos y ómnibus en marcha", q:"Cuando un motor quema nafta, ¿adónde va el carbono que tenía la nafta? ¿Qué tiene que ver ese gas con el clima?", cts:"la combustión de la nafta, el gas y la caña, y el dióxido de carbono que llega al aire"};
const ANT300 = {k:"climatico climatica invernadero calentamiento global", q:"Al quemar un kilo de nafta salen más de tres kilos de dióxido de carbono. ¿De dónde sale la masa que falta?", exp:"se infla un globo con el gas que producen el bicarbonato y el vinagre y otro con aire, y se los compara en una balanza de percha hecha con hilo; después se escribe la combustión del metano y se cuentan los átomos de cada lado"};
/* Chagas en Biología: «La enfermedad de Chagas» abría con el dengue */
const CTX300B = {a:["cn"], solo137:"biologia", k:"chagas vinchuca vinchucas", ver:"una foto de una vinchuca", q:"¿Vieron alguna vez una vinchuca en una casa? ¿Qué hay que hacer si aparece una?", cts:"la vinchuca, las casas donde se esconde y cómo se previene el Chagas"};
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
