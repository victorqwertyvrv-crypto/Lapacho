/* ============================================================
   Criterios para armar secuencias didácticas
   - Fundamentación epistemológica (solo el saber, con enfoque CTS) y didáctica (de las ideas previas al conflicto cognitivo)
   - Objetivo general y objetivos específicos
   - Intención docente explícita en cada clase, preguntas exactas y recursos concretos
   - Clase 1 con un disparador visual y local; clases intermedias con prácticas, analogías o simulaciones
   - Última clase: el caso o problema de cierre, separando la física de los factores de contexto
   ============================================================ */
const ZONA_DEPTO = {"Juan Bautista Alberdi":"sur", "La Cocha":"sur", "Río Chico":"sur", "Chicligasta":"sur", "Simoca":"sur", "Graneros":"sur", "Monteros":"sur", "Famaillá":"sur", "Leales":"sur",
  "Capital":"gran", "Yerba Buena":"gran", "Tafí Viejo":"gran", "Lules":"gran", "Cruz Alta":"gran", "Tafí del Valle":"valles", "Trancas":"norte", "Burruyacú":"norte"};
const LUGAR_CACHE2 = {};
function lugarInfo(txt){
  const t = String(txt || "").trim(), k = norm(t);
  if (k in LUGAR_CACHE2) return LUGAR_CACHE2[k];
  let loc = "", depto = "";
  if (t){
    const n = " " + k.replace(/[^a-z0-9ñ]+/g, " ") + " ";
    const alias = [["alberdi", "Juan Bautista Alberdi"], ["san miguel", "San Miguel de Tucumán"], ["capital", "San Miguel de Tucumán"]].find(([x]) => n.includes(" " + x + " "));
    const c = (alias && LOC_TUC.find(x => x[0] === alias[1])) || LOC_TUC.filter(x => x[0].length > 3 && n.includes(" " + norm(x[0]).replace(/[^a-z0-9ñ]+/g, " ") + " ")).sort((a, b) => b[0].length - a[0].length)[0];
    if (c){
      loc = c[0]; depto = DEPTOS[c[1]] || "";
      const i = k.indexOf(norm(loc).toLowerCase());
      const dep = DEPTOS.find(x => norm(x) === norm(loc));
      if (dep) loc = dep; else if (i > -1 && t.normalize("NFC").length === k.length) loc = t.normalize("NFC").substr(i, loc.length).replace(/^./, m => m.toUpperCase());
    }
    if (!loc && /escuela|esc\.|colegio|instituto|normal|t[eé]cnica|n\.?º/i.test(t)){
      try { const L = lugarDeEscuela(t); if (L && L.cue){ const r = ESC_TUC.find(x => x[0] === L.cue); if (r){ loc = r[4]; depto = DEPTOS[r[5]] || ""; } } } catch (e) { logSilencioso(e); }
    }
    if (!loc){ const d = DEPTOS.find(x => n.includes(" " + norm(x) + " ")); if (d) depto = d; }
  }
  const esEscuela = /escuela|esc\.|colegio|instituto|normal|t[eé]cnica/i.test(t);
  return (LUGAR_CACHE2[k] = {lugar:loc || (t && !esEscuela ? t : ""), depto, zona:ZONA_DEPTO[depto] || ""});
}
function lugarRefs(I){
  const jba = I.depto === "Juan Bautista Alberdi";
  return {
    ingenio:jba ? "el ingenio Marapa" : I.zona === "sur" || I.zona === "gran" ? "el ingenio más cercano" : "un ingenio azucarero de Tucumán",
    rio:jba ? "el río Marapa" : I.depto === "Capital" ? "el río Salí" : "el río de la zona",
    dique:jba ? "el dique Escaba" : I.zona === "gran" || I.zona === "norte" ? "el dique El Cadillal" : "un dique de la provincia",
    ruta:I.zona === "sur" ? "la ruta 38" : I.zona === "gran" ? "la avenida más transitada de la ciudad" : "la ruta",
    lugar:I.lugar || "la zona"
  };
}
const ctxRellenar = (s, R) => String(s || "").replace(/\{(ingenio|rio|dique|ruta|lugar)\}/g, (m, k) => R[k]);
/* Situaciones conocidas para el disparador de la clase 1 (a = áreas; z = zonas; sinZ = zonas excluidas) */
const CONTEXTOS = [
  {a:["cn"], z:["sur"], k:"fuerza masa inercia frenado frenar frena velocidad aceleracion movimiento energia cinetica rozamiento newton peso choque", ver:"una foto o un video corto de un camión cargado de caña en {ruta} durante la zafra", q:"¿Por qué a un camión cargado de caña le cuesta mucho más frenar que a una moto que va a la misma velocidad?", cts:"los frenos y la carga de los camiones cañeros, y la seguridad vial en {ruta}"},
  {a:["cn"], sinZ:["sur"], k:"fuerza masa inercia frenado frenar frena velocidad aceleracion movimiento energia cinetica rozamiento newton peso choque", ver:"un video corto de un colectivo que frena de golpe en {ruta}", q:"¿Por qué cuando el colectivo frena de golpe los pasajeros se van hacia adelante?", cts:"los frenos, los cinturones de seguridad y la seguridad vial"},
  {a:["cn"], k:"energia potencial agua presion hidroelectrica generador electricidad turbina fluidos altura transformacion represa", ver:"una foto de {dique} y su central hidroeléctrica", q:"¿De dónde sale la energía eléctrica que produce la central de {dique}?", cts:"la generación de energía eléctrica en {dique} y el uso del agua para riego y consumo"},
  {a:["cn"], k:"calor temperatura vapor caldera presion energia maquina termica combustion azucar solucion cristalizacion evaporacion termodinamica rendimiento", ver:"una foto de las chimeneas y las calderas de {ingenio} en plena zafra", q:"¿Para qué necesita el ingenio tanto vapor y qué pasa con la energía del bagazo que se quema?", cts:"el uso del vapor y del bagazo en {ingenio} y sus efectos en el aire de la zona"},
  {a:["cn", "cs"], k:"agua caudal erosion clima ciclo lluvia sedimento ambiente cuenca inundacion crecida", ver:"una foto de {rio} crecido después de una tormenta de verano", q:"¿Por qué después de una tormenta en los cerros el río crece tanto y arrastra piedras grandes?", cts:"las crecidas, las defensas de los ríos y el manejo de las cuencas"},
  {a:["cn"], k:"carga electrica electricidad rayo trueno sonido luz ondas onda velocidad propagacion tormenta", ver:"un video corto de una tormenta eléctrica de verano sobre los cerros", q:"¿Por qué vemos el rayo antes de escuchar el trueno?", cts:"los pararrayos y la protección de las casas y de la red eléctrica en las tormentas de verano"},
  {a:["cn"], k:"estrellas estrella luna planetas planeta sistema solar universo galaxia astronomia cielo orbita gravitacion", ver:"una foto del cielo nocturno tomada en el campo, lejos de las luces de {lugar}", q:"¿Por qué desde el campo se ven muchas más estrellas que desde la ciudad, y qué es esa franja blanca que cruza el cielo?", cts:"la contaminación lumínica y la observación del cielo"},
  {a:["cn"], z:["sur", "gran"], k:"planta plantas fotosintesis suelo celula ecosistema agroquimicos biodiversidad cultivo nutricion", ver:"una foto de los cañaverales y los cultivos de la zona", q:"¿Qué necesita una planta de caña para crecer y de dónde saca su alimento?", cts:"el uso de fertilizantes y agroquímicos en los cultivos de la zona"},
  {a:["cn"], k:"ondas onda electromagneticas electromagnetica frecuencia comunicacion señal radio antena celular espectro", ver:"una foto de la antena de la radio FM local o de una antena de telefonía", q:"¿Cómo llega la voz de la radio local hasta la radio de casa sin ningún cable?", cts:"la radio, la telefonía celular y el acceso a la conectividad en la zona"},
  {a:["cn"], k:"calor conduccion conveccion radiacion temperatura combustion transferencia termica", ver:"una foto de una olla en el fogón o de la parrilla de un asado", q:"¿Por qué el mango de metal de la olla quema y el de madera no?", cts:"los materiales de las ollas y la eficiencia de cocinas y estufas"},
  {a:["cn"], k:"temperatura dilatacion cambios estado solidificacion fusion helada evaporacion condensacion particulas", ver:"una foto del pasto blanco por la helada en una mañana de invierno", q:"¿Por qué en las mañanas de invierno el pasto amanece blanco y al mediodía ya no?", cts:"las heladas y su efecto en los cultivos"},
  {a:["cn"], k:"circuito circuitos corriente tension resistencia potencia consumo electricidad electrica ohm", ver:"una foto de una boleta de luz o de un barrio a oscuras por un corte en un día de calor", q:"¿Por qué en los días de mucho calor se corta la luz en el barrio?", cts:"el consumo de energía eléctrica, las tarifas y la red de distribución"},
  {a:["cn"], k:"presion fluidos densidad flotacion empuje arquimedes tanque hidrostatica pascal", ver:"una foto del tanque de agua arriba de una casa o de la torre de agua del pueblo", q:"¿Por qué el tanque de agua se pone arriba de la casa?", cts:"la distribución del agua potable en el pueblo"},
  {a:["mat"], k:"porcentaje proporcionalidad numeros precio descuento racionales fraccion razon", ver:"una foto de la lista de precios de un almacén o de la feria de {lugar}", q:"¿Conviene comprar el paquete grande o el chico? ¿Cómo lo sabemos?", cts:""},
  {a:["mat"], k:"geometria plano medida escala area perimetro coordenadas distancia", ver:"un plano o una imagen satelital de {lugar}", q:"¿Cuántas cuadras hay de la escuela a la plaza? ¿Cómo lo calcularíamos con el plano?", cts:""},
  {a:["cs"], z:["sur", "gran"], k:"historia azucar ingenio inmigracion trabajo agroexportador ferrocarril industria economia", ver:"una foto antigua de {ingenio} o de la estación de tren", q:"¿Por qué en el sur tucumano hay tantos pueblos que nacieron alrededor de un ingenio o de una estación de tren?", cts:""}
];
function contextoLocalV136(area, pesos, I, tema, caso){
  const R = lugarRefs(I);
  const rc = new Set(raices(caso || "").filter(r => !LB_GEN.has(r)));
  const adelanta = c => rc.size && raices(ctxRellenar(c.ver + " " + c.q, R)).filter(r => rc.has(r)).length >= 2;
  const cand = CONTEXTOS.filter(c => c.a.includes(area) && ctxDiscOk(c) && (!c.z || c.z.includes(I.zona)) && (!c.sinZ || !c.sinZ.includes(I.zona)) && !adelanta(c))
    .map(c => ({c, s:napPuntaje({r:[...new Set(raices(c.k))]}, pesos)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  if (cand.length){ const c = cand[0].c; return {ver:contraer(ctxRellenar(c.ver, R)), q:contraer(ctxRellenar(c.q, R)), cts:contraer(ctxRellenar(c.cts, R))}; }
  return {ver:contraer(`una foto o un video corto de un lugar conocido de ${R.lugar} donde ${taVerbo(tema, "aparezca", "aparezcan")} ${temaArt(tema)}`), q:contraer(`¿Qué ven en esta imagen que tenga que ver con ${temaArt(tema)}?`), cts:""};
}
/* Notas de historia de la ciencia (para mostrarla como construcción humana) */
const CIENTIFICOS = [
  {n:"aristoteles", k:"movimiento lugar natural caida", t:"Aristóteles explicaba el movimiento con la idea de que cada cuerpo busca su «lugar natural»"},
  {n:"galileo", k:"caida movimiento inercia plano inclinado pendulo telescopio aceleracion", t:"Galileo Galilei estudió la caída de los cuerpos y el plano inclinado a comienzos del siglo XVII y discutió la física aristotélica"},
  {n:"newton", k:"newton fuerza inercia gravitacion dinamica aceleracion masa peso", t:"Isaac Newton reunió en los Principia (1687) las leyes del movimiento y la gravitación, sobre los trabajos de Galileo y Kepler"},
  {n:"kepler", k:"orbita planetas eliptica sistema solar", t:"Johannes Kepler describió las órbitas elípticas de los planetas a partir de las observaciones de Tycho Brahe"},
  {n:"copernico", k:"heliocentrico sistema solar geocentrico", t:"Nicolás Copérnico propuso en 1543 un modelo con el Sol en el centro"},
  {n:"einstein", k:"relatividad espacio tiempo foton fotoelectrico", t:"Albert Einstein cambió con la relatividad (1905 y 1915) las ideas de espacio, tiempo y gravedad"},
  {n:"faraday", k:"induccion electromagnetica iman bobina generador campo", t:"Michael Faraday descubrió la inducción electromagnética en 1831"},
  {n:"maxwell", k:"electromagnetismo ondas electromagneticas luz campo", t:"James Clerk Maxwell unificó electricidad, magnetismo y luz en sus ecuaciones, en la década de 1860"},
  {n:"joule", k:"calor energia trabajo conservacion termica", t:"James Joule midió a mediados del siglo XIX la equivalencia entre trabajo mecánico y calor"},
  {n:"ohm", k:"corriente tension resistencia circuito", t:"Georg Ohm relacionó en 1827 la corriente, la tensión y la resistencia"},
  {n:"volta", k:"pila corriente electricidad circuito", t:"Alessandro Volta construyó la primera pila eléctrica en 1800"},
  {n:"coulomb", k:"carga electrica fuerza electrostatica", t:"Charles de Coulomb midió la fuerza entre cargas con una balanza de torsión en 1785"},
  {n:"hooke", k:"resorte elasticidad dinamometro estiramiento", t:"Robert Hooke relacionó en el siglo XVII la fuerza con el estiramiento de un resorte"},
  {n:"arquimedes", k:"empuje flotacion densidad palanca fluidos", t:"Arquímedes formuló el principio del empuje en la Grecia antigua"},
  {n:"pascal", k:"presion fluidos hidraulica", t:"Blaise Pascal estudió en el siglo XVII cómo se transmite la presión en los fluidos"},
  {n:"torricelli", k:"presion atmosferica barometro", t:"Evangelista Torricelli midió la presión atmosférica con un barómetro de mercurio en 1643"},
  {n:"carnot", k:"maquina termica rendimiento calor vapor", t:"Sadi Carnot estudió en 1824 el rendimiento de las máquinas térmicas"},
  {n:"watt", k:"maquina vapor potencia", t:"James Watt perfeccionó la máquina de vapor en el siglo XVIII"},
  {n:"huygens", k:"luz onda ondulatorio", t:"Christiaan Huygens propuso en el siglo XVII un modelo ondulatorio de la luz"},
  {n:"young", k:"interferencia luz onda rendija", t:"Thomas Young mostró en 1801 la interferencia de la luz con la doble rendija"},
  {n:"hertz", k:"ondas electromagneticas radio frecuencia", t:"Heinrich Hertz produjo y detectó ondas electromagnéticas en 1887"},
  {n:"planck", k:"cuantica cuanto radiacion energia", t:"Max Planck introdujo en 1900 la idea de cuanto de energía"},
  {n:"rutherford", k:"nucleo atomico atomo modelo", t:"Ernest Rutherford propuso en 1911 el núcleo atómico a partir del experimento de la lámina de oro"},
  {n:"bohr", k:"modelo atomico niveles energia electron", t:"Niels Bohr propuso en 1913 un modelo atómico con niveles de energía"},
  {n:"curie", k:"radiactividad radio polonio nuclear", t:"Marie Curie investigó la radiactividad y descubrió el polonio y el radio"},
  {n:"dalton", k:"atomo teoria atomica elemento", t:"John Dalton propuso a comienzos del siglo XIX una teoría atómica de la materia"},
  {n:"lavoisier", k:"conservacion masa reaccion combustion oxigeno", t:"Antoine Lavoisier mostró en el siglo XVIII la conservación de la masa en las reacciones químicas"},
  {n:"mendeleiev", k:"tabla periodica elementos", t:"Dmitri Mendeléiev ordenó los elementos en la tabla periódica en 1869"},
  {n:"darwin", k:"evolucion seleccion natural especie adaptacion", t:"Charles Darwin explicó en 1859 la evolución por selección natural"},
  {n:"mendel", k:"herencia genetica gen caracteres", t:"Gregor Mendel describió en 1865 las leyes de la herencia a partir de cruzamientos de arvejas"},
  {n:"pasteur", k:"microorganismos generacion espontanea vacuna", t:"Louis Pasteur refutó la generación espontánea con sus experimentos de mediados del siglo XIX"}
];
function cientificosDe(texto, pesos, max){
  const n = " " + norm(texto || "") + " ";
  const nombrados = CIENTIFICOS.filter(c => n.includes(" " + c.n + " ") || n.includes(" " + c.n.slice(0, 6)));
  const porTema = CIENTIFICOS.filter(c => !nombrados.includes(c)).map(c => ({c, h:napCoinciden({r:[...new Set(raices(c.k))]}, pesos)})).filter(x => x.h >= 2).sort((a, b) => b.h - a.h).map(x => x.c);
  return [...nombrados, ...porTema].slice(0, max || 2);
}
/* Analogías para las clases intermedias (siempre se discuten sus límites) */
const ANALOGIAS = [
  {k:"corriente circuito tension resistencia", t:"el agua que circula por una manguera: la tensión es como la diferencia de altura entre dos tanques y la resistencia, como una manguera más angosta"},
  {k:"inercia", t:"los pasajeros del colectivo cuando arranca o frena de golpe"},
  {k:"presion", t:"caminar sobre el barro con zapatillas o con tacos"},
  {k:"onda ondas propagacion", t:"la ola que hace el público en la cancha: avanza la ola, pero cada persona se queda en su lugar"},
  {k:"potencial", t:"el agua guardada en un tanque en altura, lista para bajar"},
  {k:"rozamiento friccion", t:"frotarse las manos en invierno para calentarlas"},
  {k:"celula organelas", t:"una fábrica con sus sectores: la membrana como el portón y el núcleo como la oficina donde se guardan los planos"},
  {k:"atomo atomico", t:"una maqueta con bolitas de plastilina de distintos colores"},
  {k:"densidad", t:"una bolsa de algodón y una de arena del mismo tamaño"},
  {k:"sonido", t:"un resorte estirado sobre la mesa al que se le da un golpe en un extremo"},
  {k:"refraccion", t:"la cuchara que parece quebrada dentro de un vaso con agua"},
  {k:"campo magnetico iman", t:"las limaduras de hierro que dibujan líneas alrededor de un imán"},
  {k:"temperatura calor", t:"una pileta y una taza de agua caliente: la taza está más caliente, pero la pileta guarda más energía"},
  {k:"fuerza", t:"empujar y tirar de un banco: una fuerza puede cambiar el movimiento o la forma de un cuerpo"},
  {k:"velocidad rapidez", t:"una bici y una moto que recorren la misma cuadra en tiempos distintos"}
];
function analogiaDe(terms){
  const a = ANALOGIAS.map(x => ({x, s:puntajePalabras(terms, x.k)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s)[0];
  return a ? a.x.t : "";
}
function recursoCatalogo(materia, terms, soloSim){
  const words = temaWords(terms.join(" "));
  if (!words.length) return null;
  const pool = CATALOGO.filter(c => c.m.includes(materia) && !c.g && (!soloSim || /simula|phet|interactiv|laboratorio virtual/i.test(c.t + " " + c.k)));
  return pool.map(c => ({c, s:catScore(c, words)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.c)[0] || null;
}
const lbComillas = q => { q = String(q || "").trim(); return /^«/.test(q) ? q : `«${q.replace(/^"|"$/g, "")}»`; };
const disciplinaDe = m => ({fisica:"la física", quimica:"la química", biologia:"la biología", matematica:"la matemática", historia:"la historia", geografia:"la geografía", lengua:"los estudios del lenguaje y la literatura", economia:"la economía", sociologia:"la sociología", filosofia:"la filosofía", tecnologia:"la tecnología"})[m] || "la disciplina";
const fenomenosDe = m => ({fisica:"los fenómenos físicos", quimica:"los fenómenos químicos", biologia:"los procesos biológicos"})[m] || `lo que explica ${disciplinaDe(m)}`;

/* Situaciones para anticipar y experiencias sencillas por concepto (física y química del ciclo básico y orientado) */
const ANTICIPA = [
  {k:"cinetica", q:"Dos autos frenan en la misma ruta, uno a 40 km/h y otro a 80 km/h. ¿El segundo necesita el doble de distancia para frenar, más o menos? ¿Por qué?", exp:"se hacen rodar canicas por una regla inclinada desde distintas alturas y se mide cuánto desplazan un vasito de plástico al llegar abajo"},
  {k:"potencial gravitatoria altura", q:"¿Qué tiene más energía guardada: el agua del dique o la del tanque de una casa? ¿De qué depende?", exp:"se suelta una pelota desde distintas alturas sobre una bandeja con harina y se compara el tamaño del cráter que deja"},
  {k:"conservacion mecanica rebote", q:"Cuando una pelota rebota, ¿por qué cada vez sube menos? ¿Adónde va la energía?", exp:"se suelta una pelota desde una altura medida y se registra con el celular la altura de cada rebote"},
  {k:"trabajo", q:"Una persona sostiene una bolsa pesada quieta durante diez minutos y otra la sube por una escalera. ¿Cuál hace trabajo en el sentido de la física?", exp:"con un dinamómetro se arrastra una cartuchera llena por la mesa a lo largo de una distancia medida y se calcula el trabajo con W = F · d"},
  {k:"potencia", q:"Dos estudiantes suben la misma escalera, uno corriendo y otro caminando. ¿Quién hace más trabajo? ¿Quién desarrolla más potencia?", exp:"un voluntario sube la escalera de la escuela; se mide la altura, se cronometra el tiempo y se calcula la potencia con P = m · g · h / t"},
  {k:"inercia newton", q:"¿Por qué cuando el colectivo frena de golpe los pasajeros se van hacia adelante?", exp:"se tira rápido de una hoja de papel que tiene encima un vaso con agua y se observa qué pasa con el vaso"},
  {k:"fuerza fuerzas masa aceleracion dinamica", q:"Si empujamos con la misma fuerza un banco vacío y uno con alguien sentado, ¿qué cambia en el movimiento? ¿Por qué?", exp:"se empuja un autito de juguete con una banda elástica estirada siempre igual, primero vacío y después cargado, y se comparan las distancias"},
  {k:"accion reaccion interaccion", q:"Cuando empujamos la pared, ¿la pared nos empuja a nosotros? ¿Cómo lo sabríamos?", exp:"dos estudiantes sobre patinetas se empujan con las manos y se observa hacia dónde se mueve cada uno"},
  {k:"rozamiento friccion", q:"¿Por qué cuesta más arrastrar una caja sobre el pasto que sobre el piso encerado?", exp:"se arrastra un ladrillo sobre distintas superficies (madera, lija, tela) con un dinamómetro y se comparan las lecturas"},
  {k:"velocidad rapidez movimiento rectilineo mru cinematica", q:"Una bici y una moto salen juntas desde la plaza. ¿Cómo podríamos saber cuál es más rápida si no tenemos velocímetro?", exp:"se marca un recorrido de 10 m en el patio y se cronometra a varios compañeros caminando y trotando para calcular su rapidez"},
  {k:"aceleracion mruv caida libre gravedad", q:"Si soltamos al mismo tiempo una hoja abierta y una hecha bollo, ¿cuál llega primero al piso? ¿Por qué?", exp:"se sueltan desde la misma altura una hoja abierta, una hecha bollo y un libro, y se registra el orden de llegada"},
  {k:"peso masa", q:"Si un astronauta viaja a la Luna, ¿cambia su masa, su peso o las dos cosas?", exp:"se cuelgan objetos de un dinamómetro y se compara la lectura con la masa que marca una balanza"},
  {k:"presion", q:"¿Por qué es más fácil clavar un clavo por la punta que por la cabeza?", exp:"se apoya un mismo ladrillo de canto y de plano sobre una bandeja con arena y se compara cuánto se hunde"},
  {k:"densidad flotacion empuje arquimedes", q:"¿Por qué un barco de hierro flota y un clavo de hierro se hunde?", exp:"se pone un huevo en agua y se agrega sal de a poco hasta que flote; se discute qué cambió"},
  {k:"temperatura calor equilibrio termico", q:"Si dejamos un cubierto de metal y una cuchara de madera toda la noche en la cocina, ¿cuál está más frío a la mañana?", exp:"se tocan una tapa de metal y una tabla de madera que estuvieron en el mismo lugar y se mide con un termómetro la temperatura de cada una"},
  {k:"conduccion conveccion radiacion propagacion", q:"¿Por qué el mango de metal de la olla quema y el de madera no, si estuvieron en el mismo fuego?", exp:"se pegan con manteca chinches a lo largo de una varilla de metal, se calienta un extremo y se registra el orden en que caen"},
  {k:"dilatacion", q:"¿Por qué las vías del tren y los puentes tienen pequeñas separaciones entre tramos?", exp:"se calienta con las manos el aire de una botella con un globo en el pico y se observa qué pasa con el globo"},
  {k:"cambios estado fusion evaporacion ebullicion", q:"¿Por qué la ropa tendida se seca más rápido en un día de viento?", exp:"se ponen dos platos con la misma cantidad de agua, uno al sol y otro a la sombra, y se registra cuánto queda cada media hora"},
  {k:"circuito circuitos corriente serie paralelo", q:"Si en una guirnalda de luces se quema una lamparita, ¿se apagan todas? ¿Por qué?", exp:"se arma con una pila, cables y dos lamparitas un circuito en serie y otro en paralelo, y se desenrosca una lamparita en cada uno"},
  {k:"tension resistencia ohm", q:"¿Por qué un cable de alargue muy finito puede calentarse si enchufamos una estufa?", exp:"se arma un circuito con una pila y una lamparita y se agregan pilas o resistencias para comparar el brillo"},
  {k:"carga electrica electrostatica", q:"¿Por qué a veces nos da una pequeña descarga al tocar a alguien o una puerta del auto?", exp:"se frota un globo contra el pelo y se acerca a papelitos y a un chorrito fino de agua"},
  {k:"magnetismo iman campo magnetico brujula", q:"¿Por qué la aguja de una brújula apunta siempre hacia el mismo lado?", exp:"se arma una brújula con una aguja imantada sobre un corcho en un plato con agua"},
  {k:"induccion electromagnetica generador", q:"¿Cómo se genera la electricidad en una central si adentro no hay pilas?", exp:"se mueve un imán dentro de una bobina conectada a un led o a un multímetro"},
  {k:"ondas onda propagacion frecuencia amplitud", q:"Si tiramos una piedra al agua, ¿el agua viaja hasta la orilla o solo viaja la onda?", exp:"se pone un corcho en una palangana con agua, se generan ondas y se observa cómo se mueve el corcho"},
  {k:"sonido acustica", q:"¿Por qué vemos el rayo antes de escuchar el trueno?", exp:"se arma un teléfono con dos vasos y un hilo y se prueba con el hilo tenso y flojo"},
  {k:"luz reflexion espejo", q:"¿Por qué en el espejo vemos nuestra mano derecha como si fuera la izquierda?", exp:"con una linterna y un espejo se busca a qué ángulo sale el rayo según el ángulo con que llega"},
  {k:"refraccion lente lentes", q:"¿Por qué la cuchara parece quebrada dentro de un vaso con agua?", exp:"se mira una moneda en el fondo de una taza mientras se agrega agua, desde un lugar en el que al principio no se veía"},
  {k:"gravitacion orbita planetas sistema solar", q:"Si la Tierra atrae a la Luna, ¿por qué la Luna no se cae sobre la Tierra?", exp:"se hace girar una pelotita atada a un hilo y se observa qué pasa cuando se suelta"},
  {k:"pendulo oscilacion periodo", q:"Si hamacamos a un chico liviano y a uno pesado en la misma hamaca, ¿cuál va y vuelve más rápido?", exp:"se arma un péndulo con una tuerca y un hilo y se mide el tiempo de diez oscilaciones cambiando la longitud y la masa"},
  {k:"resorte elasticidad hooke", q:"Si colgamos el doble de peso de un resorte, ¿se estira el doble?", exp:"se cuelgan monedas de un resorte o de una bandita elástica y se mide el estiramiento con una regla"}
];
const ANT_FIS_N = ANTICIPA.length;
/* Coincidencia por palabra completa (singular o plural), para no confundir «potencia» con «potencial» */
const palabrasDe = x => norm(x || "").split(/[^a-z0-9ñ]+/).filter(w => w.length >= 3 && !NAP_STOP.has(w));
const mismaPalabra = (a, b) => a === b || a === b + "s" || b === a + "s" || a === b + "es" || b === a + "es";
function puntajePalabras(terms, k){
  const A = [...new Set(palabrasDe(terms.join(" ")))], B = palabrasDe(k);
  return A.filter(a => B.some(b => mismaPalabra(a, b))).length;
}
function simsDeV136(materia, terms){
  return CATALOGO.filter(c => c.m.includes(materia) && !c.g && /simula|phet|interactiv|laboratorio virtual/i.test(c.t + " " + c.k))
    .map(c => ({c, s:puntajePalabras(terms, c.t + " " + c.k)})).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.c);
}

/* ---------- Textos de fundamentación y objetivo general ---------- */
/* un contenido que ya está dentro del tema («las funciones» en «funciones lineales») no se nombra como base del tema (desde la versión 159) */
function fueraDelTema(x, tema){ const a = ` ${norm(x).trim()} `, b = ` ${norm(tema).trim()} `; return a.trim() !== "" && a !== b && !b.includes(a); }
/* pregunta de actualidad del tema (complementos/actualidad.js), para cuando no hay una pregunta mejor */
function preguntaActual(tema, materia){
  try {
    const x = typeof window.lpActualidad === "function" ? window.lpActualidad(tema, materia) : null;
    return x && x.guia ? x.guia : "";
  } catch (e) { return ""; }
}
function textoEpistemologico(o){
  const disc = disciplinaDe(o.materia), cn = o.area === "cn", T = temaArt(o.tema);
  const L = [];
  const conceptos = taLista(o.terms.filter(x => fueraDelTema(x, o.tema)).slice(0, 4));
  L.push(`Desde ${disc}, el estudio de ${T} se apoya en ${conceptos || "sus conceptos centrales"}.${(o.defs || []).slice(0, 2).map(d => " " + lbPunto(d.frase.replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ¿]+/, ""))).join("")}`);
  if (o.forms && o.forms.length && (cn || o.area === "mat")) L.push(`Estas ideas se expresan en modelos como ${o.forms.slice(0, 3).join(", ")}: relaciones entre magnitudes que permiten describir y predecir el comportamiento de un sistema dentro de ciertas condiciones, fuera de las cuales dejan de valer.`);
  else if (cn) L.push("Los conceptos se organizan en modelos que permiten describir, explicar y predecir fenómenos, y que tienen límites de validez.");
  if (o.cient && o.cient.length) L.push(`Este conocimiento es una construcción humana: ${o.cient.map(c => c.t).join("; ")}. Cada modelo respondió a las preguntas de su época, se discutió y se amplió o se reemplazó cuando aparecieron nuevas evidencias e instrumentos de medición, lo que muestra a la ciencia como una actividad colectiva, histórica y provisoria.`);
  else L.push(cn ? `Este conocimiento es una construcción humana: los modelos actuales sobre ${T} son el resultado de preguntas, mediciones y debates de distintas épocas, y se amplían o se reemplazan cuando aparecen nuevas evidencias e instrumentos.` : `Como todo conocimiento, lo que hoy sabemos sobre ${T} es una construcción humana, que cambió con las preguntas, las fuentes y los debates de cada época.`);
  const cts = [o.ctx && o.ctx.cts, o.caso ? `casos como ${lcFirst(sinPunto(o.caso))}` : ""].filter(Boolean);
  if (cts.length) L.push(`Estos saberes están presentes en ${listaNatural(cts)}, donde ${fenomenosDe(o.materia)} se cruzan con decisiones de diseño, económicas y humanas: una relación entre ciencia, tecnología y sociedad que ${disc} ayuda a comprender pero no agota.`);
  return contraer(L.join("\n"));
}
function textoDidactico(o){
  const L = [], T = temaArt(o.tema), lugar = o.lugar ? ` de ${o.lugar}` : "";
  L.push(`Abordar ${T} desde situaciones conocidas permite que los estudiantes le encuentren sentido a los conceptos y los usen para explicar lo que pasa a su alrededor.`);
  if (o.N > 1){
    L.push(`La secuencia empieza con un disparador visual y local: ${o.ctx.ver}${lugar && !o.ctx.ver.includes(o.lugar) ? lugar : ""}. La pregunta ${lbComillas(o.ctx.q)} pone en juego las ideas previas del grupo, que se registran sin corregir para volver a ellas al final.`);
    const medios = [o.conExp ? "experiencias" : "", o.conSim ? "simulaciones" : "", "analogías"].filter(Boolean);
    L.push(`En las clases siguientes se trabajan en orden ${taLista(o.terms.slice(0, 4)) || "los conceptos del tema"}, con ${listaNatural(medios)}. Antes de cada experiencia o simulación los estudiantes anticipan qué va a pasar; cuando lo que observan no coincide con lo que esperaban aparece el conflicto cognitivo, que se resuelve con la sistematización del concepto, su vocabulario y sus representaciones.`);
    L.push(o.caso ? `El caso ${lbComillas(lcFirst(sinPunto(o.caso)))} se reserva para la última clase y nunca se usa como punto de partida: ahí los estudiantes aplican lo aprendido para explicarlo y distinguen ${fenomenosDe(o.materia)} de otros factores de contexto, como el diseño o las decisiones humanas.` : "La secuencia cierra con una instancia de integración y evaluación.");
  }
  (o.extra || []).forEach(x => x && L.push(x));
  return contraer(L.join("\n"));
}
function objetivoGeneral(o){
  const T = temaArt(o.tema), c = taLista(o.terms.filter(x => fueraDelTema(x, o.tema)).slice(0, 3));
  const para = o.caso ? `analizar ${lcFirst(sinPunto(o.caso))}` : `interpretar situaciones de ${o.lugar || "su entorno"}`;
  return contraer(`Que los estudiantes construyan explicaciones sobre ${T}${c ? ` a partir de ${c}` : ""} y usen esos conceptos para ${para}, ${o.area === "cn" ? "reconociendo a la ciencia como una construcción humana" : "con argumentos propios"}.`);
}

/* ---------- Generador de la secuencia (libreto o contenidos del formulario) ---------- */
function lbGenerar(an, cfg, G, excl){
  excl = excl || (an === LB.an ? LB.excl : new Set());
  const area = LB_AREA(cfg.materia), modoUna = cfg.que === "una", lib = !an.sinLibreto;
  const units = an.units.filter((u, i) => !excl.has(i));
  if (!units.length) return null;
  const caso = String(cfg.caso || "").trim();
  const N = modoUna ? 1 : Math.max(3, Math.min(10, +cfg.N || 5));
  const conInt = !caso && N >= 5, D = modoUna ? 1 : N - (caso ? 2 : conInt ? 3 : 2);
  const grupos = modoUna ? [{us:units, prac:false, una:true}] : lbGrupos(units, D);
  const rep = reparto(minutos(cfg.tiempo));
  const tema = cfg.tema || an.titulo || "el tema";
  const I = lugarInfo(cfg.lugar), lugar = I.lugar;
  const todosTerm = [...new Set(units.flatMap(u => u.terms.slice(0, 3)))];
  const pesos = new Map(an.kw || pesosDe([[tema, 3], [todosTerm.join(" "), 2]]));
  const ctx = contextoLocal(area, pesos, I, tema, cfg.caso);
  const usadasPreg = new Set();
  const tomarPreg = us => { for (const u of us) for (const q of u.preg) if (!usadasPreg.has(q)){ usadasPreg.add(q); return q; } return null; };
  const lect = ["Lectura del apartado {t}{p} del libreto en parejas, subrayando las ideas principales", "Lectura compartida en voz alta de {t}{p}, con pausas para aclarar el vocabulario", "Lectura en grupos de {t}{p} con tres preguntas guía que se responden en la carpeta", "Lectura individual de {t}{p} y armado de un esquema con las ideas centrales"];
  const cierre = ["Puesta en común: se escriben en el pizarrón las ideas centrales sobre {x}", "Síntesis colectiva en la carpeta sobre {x}", "Cada grupo comparte una conclusión y entre todos se arma un cuadro de síntesis sobre {x}", "Repaso oral de lo trabajado: qué aprendimos sobre {x} y en qué situaciones cotidianas aparece"];
  const sinAct = {cn:"Guía de preguntas y situaciones problemáticas sobre {x}, resuelta en parejas", mat:"Resolución de problemas sobre {x} en parejas, comparando los procedimientos", lengua:"Consignas de comprensión y de escritura breve sobre {x}", cs:"Análisis de fuentes (textos, mapas o imágenes) sobre {x}, con preguntas guía"}[area] || "Guía de actividades sobre {x}: identificar, explicar con palabras propias y dar ejemplos";
  const calcu = area === "cn" || area === "mat";
  const clases = [];
  let conSim = false;
  const simUsadas = new Set(), anUsadas = new Set();
  /* clase 1: disparador visual y local, e ideas previas */
  if (!modoUna){
    const q0 = an.intro.preg[0] || tomarPreg(units.slice(0, 1));
    const titulos = units.map(u => u.t).filter(Boolean).slice(0, 6);
    clases.push({t:`Presentación y saberes previos: ${lcFirst(tema)}`, tipo:"inicio",
      intencion:`Relevar las ideas previas del grupo sobre ${temaArt(tema)} a partir de una situación conocida${lugar ? ` de ${lugar}` : " de la región"}, sin corregirlas todavía, para volver a ellas al final de la secuencia`,
      ini:[`Disparador visual y local: se muestra ${ctx.ver} y se pregunta ${lbComillas(ctx.q)}. Las respuestas se anotan en un afiche sin corregirlas`],
      des:[`Evaluación diagnóstica sin nota: preguntas escritas sobre ${taLista(todosTerm.slice(0, 3))} para conocer las ideas previas del grupo`,
        ...(lib ? [`Recorrido por el libreto: índice, apartados${titulos.length ? ` (${titulos.join("; ")})` : ""}, imágenes y actividades`] : []),
        "Registro de ideas previas con la rutina «Veo, pienso, me pregunto»"],
      cie:["Síntesis: entre todos se agrupan en el afiche las ideas que se repiten y las que se contradicen", `Presentación del recorrido de la secuencia (${N} clases) y de los criterios de evaluación`, "Cada estudiante anota en la carpeta una pregunta que quiera poder responder al terminar"],
      preg:[ctx.q, (q0 && !/\b(esta|este|estas|estos) (imagen|imágenes|foto|fotos|fuente|fuentes|texto|video|mapa)\b/i.test(q0) ? q0 : "") || preguntaActual(tema, cfg.materia) || q0 || `¿Qué palabras se les vienen a la cabeza cuando escuchan “${lcFirst(tema)}”?`, "¿Qué creen que vamos a poder explicar al terminar estas clases?"].filter(Boolean),
      rec:[`Para el disparador: ${ctx.ver}`, ...(lib ? ["Libreto"] : []), "Afiche y fibrones para registrar las ideas previas"],
      e:"Registro de ideas previas y preguntas del grupo (diagnóstico)"});
  }
  /* clases intermedias */
  grupos.forEach((g, k) => {
    const us = g.us, terms = [...new Set(us.flatMap(u => u.terms.slice(0, 4)))].filter((t, i, A) => !A.some((o, j) => j !== i && o.length > t.length && norm(o).includes(norm(t)))).slice(0, 4), x = taLista(terms.slice(0, 3)) || temaArt(tema), A0 = terms[0] ? temaArt(terms[0]) : x;
    const defs = us.flatMap(u => u.def), forms = [...new Set(us.flatMap(u => u.form))], exps = us.flatMap(u => u.exp), cons = us.flatMap(u => u.cons);
    const tituloG = g.una ? (cfg.tema || an.titulo) : lbTituloGrupo(us), pags = lib ? lbPaginas(us) : "";
    const ini = [], des = [], cie = [], preg = [], rec = [];
    const cat = recursoCatalogo(cfg.materia, terms.length ? terms : [tituloG], false);
    const simC = simsDe(cfg.materia, terms.length ? terms : [tituloG]), sim = simC.find(x => !simUsadas.has(x.u)) || null;
    const ant1 = area === "cn" ? anticipaDe(terms.length ? terms : [tituloG]) : null, antic = ant1 && !anUsadas.has(ant1.q) ? ant1 : null;
    if (antic) anUsadas.add(antic.q);
    if (lib) rec.push(`Libreto${pags}`);
    rec.push("Pizarrón y fibrones");
    let e;
    if (g.prac){
      const cs = cons.slice(3 * g.parte, 3 * g.parte + 3);
      ini.push(`Repaso de ${x} con dos preguntas orales`);
      if (forms.length) des.push(`Resolución de problemas aplicando ${forms.slice(0, 2).join(" y ")}: primero un ejemplo en el pizarrón, después en parejas`);
      cs.forEach(c => des.push(`Actividad del libreto: ${lbCita(c)}`));
      if (!cs.length && !forms.length) des.push(sinAct.replace("{x}", x));
      if (exps[g.parte]){ des.push(`Experiencia ${lbCita(exps[g.parte].t)}${exps[g.parte].mat.length ? ` (materiales: ${lbCorta(exps[g.parte].mat.join(", "), 120)})` : ""}: antes de hacerla, cada grupo anota qué cree que va a pasar; después compara con lo observado`); if (exps[g.parte].mat.length) rec.push(lbCorta(exps[g.parte].mat.join(", "), 120)); }
      des.push("Corrección compartida: cada pareja explica un procedimiento y se discuten los errores frecuentes");
      cie.push(`Ticket de salida: ${forms.length ? `un problema corto con ${forms[0]}` : `explicá con tus palabras lo que aprendiste sobre ${A0} y da un ejemplo`}`);
      preg.push("¿Qué datos nos da el problema y qué nos pide?", `¿Qué concepto${forms.length ? " o qué expresión" : ""} usamos y por qué?`, "¿El resultado tiene sentido? ¿Cómo lo podemos controlar?");
      if (calcu) rec.push("Calculadora");
      e = forms.length ? `Problemas resueltos aplicando ${forms[0]}` : `Actividades resueltas sobre ${x}`;
      const tp = /^¿/.test(tituloG) ? listaNatural(terms.slice(0, 2)) : lcFirst(tituloG);
      clases.push({t:`${g.parte > 1 ? "Más práctica" : "Aplicación"}: ${tp}`, tipo:"prac", terms, us, ini, des, cie, preg, rec, e,
        intencion:`Que los estudiantes apliquen ${forms.length ? forms[0] : x} en situaciones nuevas y expliquen sus procedimientos`});
      return;
    }
    const q = tomarPreg(us);
    const ant = clases[clases.length - 1];
    if (k > 0 && ant) ini.push(`Recuperación de la clase anterior: ${ant.tipo === "inicio" ? "las ideas previas que quedaron en el afiche" : ant.terms && ant.terms.length ? "qué recordamos sobre " + taLista(ant.terms.slice(0, 2)) : "qué recordamos de " + lcFirst(ant.t.replace(/^Aplicación: /, ""))}`);
    if (q) ini.push(`Pregunta para empezar: ${lbCita(q)}`);
    else if (exps.length) ini.push(`Experiencia demostrativa (${lbCorta(exps[0].t, 70)}): antes de hacerla, el grupo anticipa qué va a pasar y por qué`);
    else ini.push(area === "cn" ? (antic ? `Situación para anticipar: ${lbComillas(antic.q)} Cada estudiante escribe su respuesta y la justifica antes de discutirla en grupo` : `Situación para anticipar: el docente presenta un ejemplo cotidiano de ${A0} y cada estudiante escribe qué cree que va a pasar y por qué, antes de discutirlo en grupo`) : `Pregunta guía de la clase: «¿Dónde ${taVerbo(terms[0] || tema, "aparece", "aparecen")} ${A0} en lo que vivimos todos los días?»`);
    if (lib) des.push(g.una && us.length > 1 ? `Lectura en grupos de los apartados ${listaNatural(us.map(u => `«${u.t}»`).slice(0, 4))}${pags}: cada grupo presenta las ideas principales de uno` : lect[k % lect.length].replace("{t}", `«${tituloG}»`).replace("{p}", pags));
    else if (G && G.des && area !== "cn") des.push(fill([G.des[k % G.des.length]], x)[0]);
    if (defs.length) des.push(`Construcción de las definiciones de ${listaNatural([...new Set(defs.map(d => d.term))].slice(0, 3))}: se escriben en la carpeta con palabras propias y un ejemplo`);
    if (forms.length) des.push(`Análisis de ${forms.slice(0, 2).join(" y ")}: qué representa cada magnitud, en qué unidades se mide y un ejemplo resuelto en el pizarrón`);
    if (exps.length){
      des.push(`Experiencia ${lbCita(exps[0].t)}${exps[0].mat.length ? ` (materiales: ${lbCorta(exps[0].mat.join(", "), 120)})` : ""}: antes de hacerla, cada grupo anota qué cree que va a pasar; después compara con lo observado y discute las diferencias`);
      if (exps[0].mat.length) rec.push(lbCorta(exps[0].mat.join(", "), 120));
    } else if (antic && antic.exp && !lib && (!sim || k % 2 === 1)){
      des.push(`Experiencia: ${antic.exp}. Antes de hacerla, cada grupo anota qué cree que va a pasar; después compara con lo observado y discute las diferencias`);
      rec.push("Materiales para la experiencia (ver desarrollo)");
    } else if (sim){
      simUsadas.add(sim.u);
      des.push(`Simulación «${simTitulo(sim.t)}» (${sim.f}): los estudiantes anticipan el resultado antes de cambiar cada variable y después lo comparan con lo que muestra la simulación`);
      rec.push(`Simulación «${simTitulo(sim.t)}» (${sim.f}): ${sim.u}`); conSim = true;
    } else {
      const an2 = analogiaDe(terms);
      if (an2) des.push(`Analogía: ${an2}. Se discute en qué se parece al fenómeno y en qué no`);
      else if (area === "cn" && !lib) des.push(`Experiencia sencilla con materiales del aula sobre ${A0}: antes de hacerla, cada grupo anota qué cree que va a pasar; después compara con lo observado y discute las diferencias`);
    }
    if (!lib && area === "cn") des.push(`Sistematización: a partir de lo observado, el docente construye con el grupo la definición de ${A0}, su vocabulario, sus unidades y un ejemplo resuelto en el pizarrón`);
    const cl = g.una ? us.map(u => u.cons[0]).filter(Boolean).slice(0, 3) : cons.slice(0, 3);
    cl.forEach(c => des.push(`Actividad del libreto: ${lbCita(c)}`));
    if (!cl.length) des.push(sinAct.replace("{x}", x));
    if (!defs.length && !forms.length && us.reduce((a, u) => a + u.pal, 0) > 250) des.push(`Elaboración de un cuadro o mapa conceptual sobre ${x}`);
    const tope = Math.max(3, Math.round((rep ? rep.des : 50) / 10));
    if (des.length > tope){
      const sobran = des.filter(d => /^Actividad del libreto/.test(d)).slice(-(des.length - tope));
      sobran.forEach(d => des.splice(des.indexOf(d), 1));
      if (sobran.length) cie.push(`Para la casa: ${sobran.map(d => d.replace(/^Actividad del libreto:\s*/, "")).join(" y ")}`);
    }
    cie.push(cierre[k % cierre.length].replace("{x}", x));
    const q2 = tomarPreg(us);
    cie.push(`Ticket de salida: ${q2 ? lbCita(q2) : forms.length ? `resolvé un problema corto aplicando ${forms[0]}` : `«¿En qué ${taVerbo(terms[0] || tema, "consiste", "consisten")} ${A0}? Escribí un ejemplo que hayas visto en ${lugar || "tu casa o en la escuela"}»`}`);
    /* preguntas exactas para el docente */
    const d0 = [...new Set(defs.map(d => d.term))];
    if (d0[0]) preg.push(`¿Qué entendemos por ${d0[0]}?${d0[1] ? ` ¿En qué se diferencia de ${d0[1]}?` : ""}`);
    if (forms[0]){ const lhs = forms[0].split("=")[0].trim(); preg.push(`En ${forms[0]}, ¿qué pasa con ${lhs} si uno de los otros valores se duplica?`); }
    if (antic && !q) preg.push(antic.q);
    if (exps.length || (area === "cn" && !lib)) preg.push(antic ? "¿Coincidió lo que observamos con lo que anticiparon? ¿Cómo lo explican ahora?" : "¿Qué creen que va a pasar? ¿Por qué?", ...(antic ? [] : ["¿Coincidió con lo que anticiparon? ¿Cómo lo explican ahora?"]));
    us.forEach(u => u.preg.forEach(p => { if (!usadasPreg.has(p) && preg.length < 4){ usadasPreg.add(p); preg.push(p); } }));
    if (preg.length < 3 && terms[1]) preg.push(`¿En qué se diferencian ${temaArt(terms[0])} y ${temaArt(terms[1])}? ¿Qué tienen en común?`);
    if (preg.length < 3 && terms[0]) preg.push(`¿En qué situaciones de ${lugar || "la vida diaria"} ${taVerbo(terms[0], "aparece", "aparecen")} ${A0}?`);
    if (preg.length < 4) preg.push([`¿Cómo le explicarían ${A0} a alguien que faltó hoy?`, "¿Qué fue lo que más les sorprendió de lo que observamos y por qué?", `¿Qué pregunta nueva nos queda sobre ${A0}?`][k % 3]);
    if (cat && !(sim && cat.u === sim.u) && !simUsadas.has("cat:" + cat.u)){ rec.push(`«${cat.t}» (${cat.f})`); simUsadas.add("cat:" + cat.u); }
    if (calcu && forms.length) rec.push("Calculadora");
    e = cl.length ? `Actividades ${lib ? "del libreto " : ""}resueltas sobre ${x}` : forms.length ? `Resolución de un problema aplicando ${forms[0]}` : exps.length ? "Registro de la experiencia con la predicción, lo observado y la conclusión" : `Ticket de salida sobre ${terms[0] || x}`;
    const intencion = exps.length ? `Que los estudiantes anticipen qué va a pasar en ${lbCita(exps[0].t)}, contrasten su predicción con lo observado (conflicto cognitivo) y construyan la idea de ${A0}`
      : forms.length ? `Que los estudiantes construyan el concepto de ${A0} y usen ${forms[0]} para describir y predecir situaciones`
      : d0.length ? `Que los estudiantes construyan las ideas de ${taLista(d0.slice(0, 2))} y las expliquen con sus palabras y con ejemplos`
      : `Que los estudiantes expliquen ${x} con sus palabras y con el vocabulario específico, y que identifiquen ejemplos en situaciones de ${lugar || "la vida cotidiana"}`;
    clases.push({t:tituloG, tipo:"des", terms, us, ini, des, cie, preg:preg.slice(0, 4), rec, e, intencion});
  });
  /* integración, caso de cierre y evaluación */
  if (!modoUna){
    const integ = an.integ.slice(0, 3), formsT = [...new Set(units.flatMap(u => u.form))];
    if (conInt) clases.push({t:`Integración: ${lcFirst(tema)}`, tipo:"int",
      intencion:"Que los estudiantes relacionen los conceptos trabajados y vuelvan sobre las ideas previas de la clase 1",
      ini:[`Recuperación de los conceptos trabajados: ${taLista(todosTerm.slice(0, 5))}`],
      des:[...(integ.length ? integ.map(c => `Actividad de integración del libreto: ${lbCita(c)}`) : [`Situación problemática integradora que pone en juego ${taLista(todosTerm.slice(0, 3))}`]),
        `Mapa conceptual en grupos con ${listaNatural(todosTerm.slice(0, 6))}`],
      cie:["Repaso orientado por los criterios de evaluación y consultas para la evaluación"],
      preg:["¿Qué pensábamos en la clase 1 y qué pensamos ahora?", todosTerm[1] ? `¿Cómo se relacionan ${temaArt(todosTerm[0])} y ${temaArt(todosTerm[1])}?` : "¿Cómo se relacionan los conceptos que vimos?", "¿Qué concepto les costó más y por qué?"],
      rec:["Afiche con las ideas previas de la clase 1", "Afiches y fibrones para el mapa conceptual"],
      e:"Mapa conceptual y resolución integradora (evaluación formativa)"});
    if (caso){
      const cc = lcFirst(sinPunto(caso));
      clases.push({t:`Problema de cierre: ${cap(lbCorta(cc, 80))}`, tipo:"caso",
        intencion:`Que los estudiantes usen los conceptos de la secuencia para explicar el caso y distingan ${fenomenosDe(cfg.materia)} de otros factores de contexto, como el diseño, el mantenimiento, las normas o las decisiones humanas`,
        ini:[`Presentación del caso: ${cc}, con una noticia, un video o un relato breve`, "Primera pregunta, sin corregir: «¿Qué creen que pasó y por qué?»"],
        des:[`Análisis en grupos con un cuadro de dos columnas: «Lo que explica ${disciplinaDe(cfg.materia)}» (${listaNatural(todosTerm.slice(0, 4))}) y «Otros factores» (diseño, mantenimiento, normas, decisiones humanas, contexto)`,
          `Resolución del caso con los conceptos${formsT.length ? ` y las expresiones de la secuencia (${formsT.slice(0, 2).join(", ")})` : " de la secuencia"}, con los cálculos o argumentos por escrito`,
          ...(integ.length ? [`Actividad de integración del libreto: ${lbCita(integ[0])}`] : []),
          "Puesta en común: cada grupo defiende su explicación y se discuten las diferencias"],
        cie:["Informe escrito grupal con la explicación del caso (evaluación sumativa con rúbrica)", "Vuelta al afiche de la clase 1: «¿Qué pensábamos al principio y qué sabemos ahora?»"],
        preg:["¿Qué conceptos de la secuencia aparecen en este caso?", `¿Qué parte del caso se explica con ${todosTerm[0] ? taLista(todosTerm.slice(0, 2)) : "lo que estudiamos"}${formsT[0] ? ` y con ${formsT[0]}` : ""}?`, `¿Qué parte del caso no depende de ${disciplinaDe(cfg.materia)} sino del diseño o de decisiones humanas?`, "¿Qué se podría haber hecho distinto para evitarlo o mejorarlo?"],
        rec:["Noticia, informe o video del caso", "Cuadro de dos columnas impreso para cada grupo", "Rúbrica del informe", "Afiche con las ideas previas de la clase 1"],
        e:"Informe grupal del caso (evaluación sumativa)"});
    } else {
      clases.push({t:"Evaluación y cierre de la secuencia", tipo:"eval",
        intencion:"Evaluar lo aprendido en la secuencia y que cada estudiante reflexione sobre su propio proceso",
        ini:["Lectura de las consignas y de los criterios de evaluación; espacio para dudas"],
        des:[...(!conInt && integ.length ? [`Actividad de integración del libreto: ${lbCita(integ[0])}`] : []),
          `Evaluación escrita sobre ${listaNatural(units.map(u => lcFirst(u.t)).filter(Boolean).slice(0, 4))}${formsT.length ? `, con problemas de aplicación de ${formsT.slice(0, 2).join(" y ")}` : ""}`],
        cie:["Autoevaluación con la rúbrica para estudiantes y reflexión «Antes pensaba… ahora pienso…»", "La devolución se hace en la clase siguiente, con la corrección compartida"],
        preg:["¿Qué te resultó más fácil y qué más difícil?", "¿Qué estrategia usaste para resolver los problemas?"],
        rec:["Evaluación impresa", "Rúbrica para estudiantes"],
        e:"Evaluación escrita (sumativa)"});
    }
  } else {
    const c0 = clases[0];
    c0.intencion = c0.intencion || `Que los estudiantes puedan explicar ${temaArt(lcFirst(tema))}`;
  }
  clases.forEach(c => { c.a = lbTextoClase(c, rep); });
  /* contenidos y objetivos específicos */
  const contenidos = units.slice(0, 10).map(u => /^¿/.test(u.t) ? cap(listaNatural(u.terms.slice(0, 4))) : `${u.t}${u.terms.length ? `: ${listaNatural(u.terms.slice(0, 4).filter(t => !norm(u.t).includes(norm(t))).slice(0, 3))}` : ""}`.replace(/: $/, ""));
  const verbos = lib ? ["Reconocer y relacionar {x}", "Interpretar {x}", "Describir y comparar {x}", "Identificar {x}"]
    : area === "cn" ? ["Explicar {x} con el vocabulario específico y con ejemplos de la vida cotidiana", "Interpretar {x} a partir de experiencias, simulaciones o gráficos, registrando los datos con sus unidades", "Resolver situaciones problemáticas sobre {x}, controlando las unidades y si el resultado es razonable", "Relacionar {x} con los conceptos trabajados en las clases anteriores"]
    : ["Explicar {x} con el vocabulario específico y con ejemplos", "Analizar {x} a partir de distintas fuentes o situaciones", "Comparar {x} con lo trabajado en las clases anteriores", "Aplicar lo aprendido sobre {x} en una producción propia"];
  const conF = ["Resolver situaciones problemáticas sobre {x} aplicando {f} e interpretando los resultados", "Usar {f} para calcular y anticipar resultados en situaciones de {x}", "Plantear y resolver problemas de {x} con {f}, controlando las unidades"];
  const objs = [];
  let nf = 0, defUsada = false, expUsada = false;
  clases.filter(c => c.tipo === "des").forEach((c, i) => {
    const defs = [...new Set(c.us.flatMap(u => u.def).map(d => d.term))], forms = c.us.flatMap(u => u.form), exps = c.us.flatMap(u => u.exp), x = taLista(c.terms.slice(0, 2)) || temaArt(c.t);
    if (defs.length && !defUsada){ objs.push(`Explicar ${listaNatural(defs.slice(0, 3))} con vocabulario específico y ejemplos de la vida cotidiana`); defUsada = true; }
    if (forms.length) objs.push(conF[nf++ % conF.length].replace("{x}", x).replace("{f}", forms[0]));
    else if (exps.length && !expUsada){ objs.push(`Realizar experiencias sencillas sobre ${x}, registrar observaciones y elaborar conclusiones`); expUsada = true; }
    else if (!defs.length || defUsada) objs.push(verbos[i % verbos.length].replace("{x}", x));
  });
  const expsT = units.flatMap(u => u.exp);
  if (expsT.length && !expUsada) objs.splice(Math.min(2, objs.length), 0, `Realizar la experiencia ${lbCita(expsT[0].t)}, registrar datos y elaborar conclusiones`);
  if (caso) objs.push(`Distinguir, en ${lcFirst(lbCorta(sinPunto(caso), 120))}, ${fenomenosDe(cfg.materia)} de los factores de diseño y de las decisiones humanas`);
  objs.push(`Comunicar lo aprendido sobre ${temaArt(tema)} en forma oral y escrita, con argumentos`);
  const objetivos = [...new Set(objs)].slice(0, 6).map(o => contraer(o) + ".");
  const conExp = units.some(u => u.exp.length);
  const defsT = units.flatMap(u => u.def), cient = area === "cn" ? cientificosDe(units.flatMap(u => [u.t, ...u.par]).join(" ") + " " + tema, pesos, 2) : [];
  const fundepi = textoEpistemologico({materia:cfg.materia, area, tema, terms:todosTerm, defs:defsT, forms:[...new Set(units.flatMap(u => u.form))], cient, ctx, caso});
  const objgen = objetivoGeneral({tema, terms:todosTerm, caso, lugar, area});
  return {N, clases, contenidos, objetivos, objgen, fundepi, tema, units, todosTerm, area, ctx, lugar, caso, conExp, conSim};
}
function lbFundamentacion(g, cfg, napL, sabL){
  const extra = [];
  if (LB.an && !LB.an.sinLibreto){
    const ref = `el libreto «${LB.an.titulo}»${LB.an.autor ? ` (${LB.an.autor})` : ""}`;
    extra.push(g.N === 1 ? `La clase se apoya en ${ref}.` : `El material de base es ${ref}: la secuencia retoma sus apartados en orden (${listaNatural(g.units.map(u => lcFirst(u.t)).filter(Boolean).slice(0, 5))}) y usa sus actividades.`);
  }
  if (napL.length) extra.push(`Se vincula con los NAP en ${listaNatural([...new Set(napL.map(x => x.eje.toLowerCase()))])}${sabL.length ? ` y con los saberes del diseño curricular de Tucumán para el año, en especial ${lcFirst(sinPunto(sabL[0]).split(":")[0])}` : ""}.`);
  else if (sabL.length) extra.push(`Se vincula con los saberes del diseño curricular de Tucumán para el año, en especial ${lcFirst(sinPunto(sabL[0]).split(":")[0])}.`);
  return textoDidactico({tema:g.tema, N:g.N, lugar:g.lugar, ctx:g.ctx, terms:g.todosTerm, conExp:g.conExp, conSim:g.conSim, caso:g.caso, materia:cfg.materia, extra});
}
/* Texto de las actividades de una clase */
function lbTextoClase(c, rep){
  const L = [];
  if (c.intencion) L.push(`Intención docente: ${lbPunto(c.intencion)}`);
  lbMomentos(c, rep).forEach(m => L.push(`${m.k}:`, toList(m.L)));
  if (c.preg && c.preg.length) L.push("Preguntas para el docente:", toList(c.preg.map(lbComillas)));
  if (c.rec && c.rec.length) L.push(`Recursos: ${c.rec.join("; ")}.`);
  return contraer(L.join("\n"));
}
/* Las actividades de una clase de la secuencia, repartidas para planificarla en detalle */
function momentosDe(act){
  const P = {inicio:[], desarrollo:[], cierre:[]}, out = {};
  let cur = null, preg = [];
  String(act || "").split("\n").forEach(l0 => {
    const l = l0.trim().replace(/^(?:[-•*·]|\d+[.)])\s+/, ""); if (!l) return;
    let m = /^Intención docente\s*:\s*(.+)$/i.exec(l); if (m){ out.propositos = toList([lbPunto(m[1])]); cur = null; return; }
    m = /^Recursos\s*:\s*(.+)$/i.exec(l); if (m){ out.recursos = toList(m[1].replace(/\.$/, "").split(/;\s*/).filter(Boolean)); cur = null; return; }
    if (/^Preguntas (para el docente|para orientar)\s*:?\s*$/i.test(l)){ cur = "preg"; return; }
    m = /^(Inicio|Desarrollo|Cierre)(?:\s*\(\d+\s*min\))?\s*:\s*(.*)$/i.exec(l);
    if (m){ cur = m[1].toLowerCase(); if (m[2]) P[cur].push(...lbOraciones(m[2]).map(lbPunto)); return; }
    if (cur === "preg") preg.push(l); else if (cur) P[cur].push(lbPunto(l));
  });
  if (!P.desarrollo.length || (!P.inicio.length && !P.cierre.length)) return null;
  if (preg.length) P.desarrollo.push(`Preguntas para orientar: ${preg.join(" ")}`);
  return {inicio:toList(P.inicio), desarrollo:toList(P.desarrollo), cierre:toList(P.cierre), ...out};
}

/* ---------- Secuencia común (sin libreto): los mismos criterios con los contenidos del formulario ---------- */
function anDesdeContenidos(tema, items){
  const base = items.length ? items : [tema];
  const units = base.slice(0, 10).map(s => {
    const [tit, resto] = String(s).split(/:\s+/);
    let terms = (resto ? resto.split(/,\s*|\s+y\s+|\s+e\s+/) : [tit]).map(x => sinPunto(x).trim()).filter(x => x && x.length < 50).map(x => /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(x) && !/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+ [A-ZÁÉÍÓÚÑ]/.test(x) ? lcFirst(x) : x).slice(0, 4);
    if (!terms.length) terms = [lcFirst(sinPunto(tit))];
    return {t:cap(sinPunto(tit)), terms, par:[], preg:[], cons:[], form:[], def:[], exp:[], pal:150, pg:[0, 0], lvl:1};
  });
  return {titulo:tema, autor:"", units, integ:[], glos:[], intro:{par:[], preg:[]}, kw:pesosDe([[tema, 3], [base.join(" "), 1]]), stats:{apartados:units.length, cons:0, form:0, def:0, exp:0, pal:0, pg:0}, sinLibreto:true};
}
function secuenciaConCriterios(ctx, G, t, items){
  const cfg = {materia:ctx.materia, anio:ctx.anio, tema:t, que:"secuencia", N:+val("nclases") || 5, tiempo:val("tiempo"), caso:val("caso"), lugar:val("lugar") || val("institucion")};
  const an = anDesdeContenidos(t, items);
  const g = lbGenerar(an, cfg, G, new Set());
  if (!g) return null;
  g.fund = textoDidactico({tema:t, N:g.N, lugar:g.lugar, ctx:g.ctx, terms:g.todosTerm, conExp:g.conExp, conSim:g.conSim, caso:g.caso, materia:ctx.materia});
  return g;
}

/* ---------- Pedido a Claude con estos criterios ---------- */
function promptSecuencia(o){
  const edades = {7:"12 a 13", 8:"13 a 14", 9:"14 a 15", 10:"15 a 16", 11:"16 a 17", 12:"17 a 18"}[o.anio] || "12 a 17";
  const disc = disciplinaDe(o.materia);
  return `Actuá como un experto en didáctica de ${disc}. Redactá una secuencia didáctica completa de ${o.N} clases sobre ${o.tema} para estudiantes de ${anioSec(o.anio) || "secundaria"} (${edades} años)${o.inst ? ` de la ${o.inst}` : ""}${o.lugar ? `, en ${o.lugar}, Tucumán` : ", en Tucumán"}. Espacio curricular: ${nombreMateria(o.materia)}. Duración de cada clase: ${o.tiempo || "80 minutos"}.
${o.caso ? `El problema central es: ${o.caso}. Es el problema de cierre de la secuencia, para aplicar lo aprendido, y nunca el punto de partida.` : "Proponé un problema de cierre real (un fenómeno, un accidente o un invento) para aplicar lo aprendido en la última clase; nunca lo uses como punto de partida."}
Conceptos previos, en este orden: ${o.conceptos.join("; ") || o.tema}.
${o.nap && o.nap.length ? `NAP vinculados: ${o.nap.join(" ")}\n` : ""}${o.libreto ? `Material del libreto, clase por clase:\n${o.libreto}\n` : ""}
Criterios:
- Fundamentación epistemológica: explicá exclusivamente el saber a enseñar desde ${disc}, sin mezclarlo con la pedagogía, con enfoque CTS (ciencia, tecnología y sociedad), mostrando que este conocimiento es una construcción humana.
- Fundamentación didáctica: por qué es importante este abordaje y cómo se va a enseñar; la estrategia para movilizar las ideas previas hasta llegar al conflicto cognitivo.
- Un objetivo general y entre 3 y 5 objetivos específicos que definan con precisión la intención docente.
- Cada clase con su intención docente explícita al inicio, inicio, desarrollo y cierre, preguntas exactas para el docente y recursos concretos.
- Clase 1: empieza con un disparador visual y local, anclado en ${o.lugar || "la región"}.
- Clases intermedias: desarrollan en orden los conceptos previos con actividades prácticas, analogías o simulaciones.
- Clase ${o.N}: análisis y resolución del problema central, diferenciando estrictamente ${fenomenosDe(o.materia)} de otros factores de contexto (diseño, decisiones humanas).

Respondé en español rioplatense, sin markdown ni preámbulos, exactamente con este formato:
FUNDAMENTACION_EPISTEMOLOGICA: (un párrafo)
FUNDAMENTACION_DIDACTICA: (un párrafo)
OBJETIVO_GENERAL: (una oración)
OBJETIVOS_ESPECIFICOS:
- (uno por línea)
CASO: (el problema de cierre en una línea)
CLASE 1: (título de la clase)
INTENCION: …
INICIO: …
DESARROLLO: …
CIERRE: …
PREGUNTAS: pregunta | pregunta | pregunta
RECURSOS: recurso | recurso
EVIDENCIA: …
Seguí igual hasta la CLASE ${o.N}. Cada momento en una sola línea, con oraciones cortas separadas por punto.${o.libreto ? " Usá las actividades del libreto cuando existan, citándolas entre comillas «»." : ""}`;
}
function parseSecuenciaClaude(text, N){
  const T = String(text || "").replace(/\r/g, "").replace(/\*\*/g, "");
  const iC = T.search(/(^|\n)\s*CLASE\s+1\s*:/i);
  if (iC < 0) throw {code:"formato"};
  const cab = T.slice(0, iC), cuerpo = T.slice(iC);
  const campo = (s, k) => { const m = new RegExp(`^\\s*${k}\\s*:\\s*(.+)$`, "im").exec(s); return m ? m[1].trim() : ""; };
  const r = {fundepi:campo(cab, "FUNDAMENTACI[OÓ]N_EPISTEMOL[OÓ]GICA"), fundsec:campo(cab, "FUNDAMENTACI[OÓ]N_DID[AÁ]CTICA"), objgen:campo(cab, "OBJETIVO_GENERAL"), caso:campo(cab, "CASO"), objetivos:[], clases:[]};
  const mo = /OBJETIVOS_ESPEC[IÍ]FICOS\s*:\s*\n([\s\S]*?)(?:\n\s*CASO\s*:|$)/i.exec(cab);
  if (mo) r.objetivos = mo[1].split("\n").map(l => (l.trim().match(/^[-•*]\s*(.+)$/) || [])[1]).filter(Boolean);
  const partes = [...cuerpo.matchAll(/(?:^|\n)\s*CLASE\s+(\d+)\s*:\s*([^\n]*)\n([\s\S]*?)(?=\n\s*CLASE\s+\d+\s*:|$)/gi)];
  partes.forEach(p => {
    const b = p[3], ini = campo(b, "INICIO"), des = campo(b, "DESARROLLO"), cie = campo(b, "CIERRE");
    if (!ini || !des || !cie) throw {code:"formato"};
    r.clases.push({t:p[2].trim().replace(/[.:]$/, ""), intencion:sinPunto(campo(b, "INTENCI[OÓ]N")), ini:lbOraciones(ini), des:lbOraciones(des), cie:lbOraciones(cie),
      preg:campo(b, "PREGUNTAS").split("|").map(x => x.trim()).filter(Boolean), rec:campo(b, "RECURSOS").split("|").map(x => x.trim()).filter(Boolean), e:sinPunto(campo(b, "EVIDENCIA"))});
  });
  if (r.clases.length !== N || !r.fundepi || !r.objgen) throw {code:"formato"};
  return r;
}
async function claudeSecuenciaForm(){
  if (!caps.sample || claudeOcupado.secuencia) return;
  if (!val("materia") || !val("tema")){ toast("Elegí el espacio curricular y escribí el tema primero."); return; }
  const st = $("cl-st-secuencia"), btn = document.querySelector('[data-claude="secuencia"]');
  claudeOcupado.secuencia = true; btn.disabled = true; st.textContent = "Claude está redactando la secuencia…";
  const N = +val("nclases") || 5, I = lugarInfo(val("lugar") || val("institucion"));
  try {
    const {text} = await caps.sample(promptSecuencia({materia:val("materia"), anio:val("anio"), tema:val("tema"), N, tiempo:val("tiempo"), inst:val("institucion"), lugar:I.lugar, caso:val("caso"),
      conceptos:itemsLista(val("contenidos")), nap:itemsLista(val("nap"))}), {cache:false});
    const r = parseSecuenciaClaude(text, N), rep = reparto(minutos(val("tiempo")));
    const set = (id, v) => { if (!v) return; $(id).value = v; state.edited[id] = true; grow($(id)); };
    set("fundepi", r.fundepi); set("fundsec", r.fundsec); set("objgen", r.objgen);
    if (r.objetivos.length) set("objetivos", toList(r.objetivos.map(lbPunto)));
    if (!val("caso") && r.caso) $("caso").value = r.caso;
    r.clases.forEach((c, i) => { set(`sc${i + 1}_t`, c.t); set(`sc${i + 1}_a`, lbTextoClase(c, rep)); set(`sc${i + 1}_e`, c.e); });
    st.textContent = "Listo: Claude redactó la secuencia con tus criterios. Revisala y ajustala.";
    refresh();
  } catch (e) {
    const code = e && e.code;
    if (GEN_OFF.has(code)){ caps.sample = null; updateImgHint(); st.textContent = ""; toast("Esta página no tiene permiso para usar Claude."); }
    else st.textContent = code === "formato" ? "La respuesta no vino en el formato esperado. Probá de nuevo." : (GEN_ERR[code] || "Hubo un problema de conexión. Probá de nuevo.");
  } finally { claudeOcupado.secuencia = false; btn.disabled = false; }
}

