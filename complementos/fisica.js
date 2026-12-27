/* Lapacho: clases de Física más completas (desde la versión 160).
   Al sugerir una clase o una secuencia de Física, según el tema:
   - suma al desarrollo las fórmulas del tema, cada una sola en su renglón y escrita entre signos $, con el significado
     y la unidad de cada letra: en la pantalla se ven con KaTeX y en Word y PDF salen como imagen (formulas.js);
   - cambia la «situación breve de aplicación» del cierre por un problema con números y contexto cercano
     (la distancia del rayo por el trueno, el consumo de un caloventor, el agua del termo para el mate…);
   - cambia la experiencia genérica («una experiencia sencilla con materiales del aula») por una concreta
     (Sistema Solar a escala con papel higiénico, reloj de luz para la relatividad);
   - en la secuencia, cambia el disparador cuando no era del tema (Física nuclear con una olla, Energía y sociedad
     con un colectivo que frena, Física moderna con una tormenta), corrige simulaciones que no eran del tema y suma
     las fórmulas y el problema a la clase 2;
   - cambia la pregunta guía cuando era corta y dependía de una imagen («¿Dónde va más rápido el carrito?»);
   - suma a los recursos las herramientas de Física de Lapacho que sirven para esa clase.
   Lo que el docente editó no se toca: la app solo cambia los campos que siguen sugeridos.
   No guarda nada. Envuelve sugerencias() (después de actualidad.js).
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  if (typeof window.sugerencias !== "function") return;
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  const HERR = {
    graf: "«Graficar funciones» de Lapacho (en Herramientas), para proyectar los gráficos de posición y velocidad en función del tiempo",
    sim: "«Simulaciones de física» de Lapacho (en Herramientas): caída libre, choques, plano inclinado, tiro oblicuo, péndulo, ondas, circuitos, luz, flotación, calor, imán y bobina, semidesintegración, órbitas, montaña rusa, efecto fotoeléctrico y reloj de luz",
    calc: "«Calculadora con unidades» de Lapacho (en Herramientas), para hacer las cuentas sin perder las unidades",
    tabla: "«Tabla periódica» de Lapacho (en Herramientas)"
  };

  /* Cada tema: re (sobre el tema, sin tildes), f(anio, tema) → fórmulas, v → qué es cada letra, p → problema del cierre,
     exp → experiencia concreta, g → pregunta guía que se entiende sola, ctx → disparador de la secuencia, h → herramientas. */
  const T = [
    {id: "cine", re: /movimiento|cinematica/,
      f: (a, t) => a === "7" ? ["v = \\frac{\\Delta x}{\\Delta t}"]
        : a === "11" ? ["v = \\frac{\\Delta x}{\\Delta t}", "a = \\frac{\\Delta v}{\\Delta t}", "x = x_0 + v_0 \\cdot t + \\frac{1}{2} a \\cdot t^2"]
        : ["v = \\frac{\\Delta x}{\\Delta t}", "a = \\frac{\\Delta v}{\\Delta t}"],
      v: a => a === "7" ? "v es la rapidez o velocidad media (m/s o km/h), Δx el desplazamiento (m) y Δt el tiempo que tarda (s)"
        : "v es la velocidad (m/s), Δx el desplazamiento (m), Δt el intervalo de tiempo (s), a la aceleración (m/s²)" + (a === "11" ? ", x₀ la posición inicial (m) y v₀ la velocidad inicial (m/s)" : " y Δv el cambio de velocidad (m/s)"),
      p: a => a === "7" ? "Una bici recorre 600 m en 2 minutos por la costanera. ¿Cuál es su rapidez en m/s y en km/h? ¿Cuánto tardaría en recorrer 3 km a esa rapidez?"
        : "Un auto va a 72 km/h (20 m/s) y el conductor mira el celular durante 2 segundos. ¿Cuántos metros recorre sin mirar la ruta? Si después frena con una aceleración de 5 m/s², ¿cuántos segundos tarda en detenerse?",
      g: "¿Cuántos metros recorre un auto a 110 km/h en el segundo en que el conductor mira el celular?",
      soloCtx: /^(movimiento|cinematica)$/,
      ctx: {ver: "una foto del cartel de distancias de la ruta 9 a la salida de San Miguel de Tucumán y del velocímetro de un colectivo interurbano", q: "Si un colectivo sale de San Miguel de Tucumán a las 8 y viaja a 80 km/h, ¿a qué hora llega a una ciudad que está a 120 km?", cts: "los horarios de los colectivos interurbanos, los tiempos de viaje y la seguridad vial"},
      h: ["graf", "calc"]},
    {id: "din", re: /\bdinamica|newton|\bfuerzas?\b/,
      f: a => a === "11" ? ["F = m \\cdot a", "P = m \\cdot g", "F_r = \\mu \\cdot N"] : ["F = m \\cdot a", "P = m \\cdot g"],
      v: a => "F es la fuerza neta (N), m la masa (kg), a la aceleración (m/s²), P el peso (N) y g la aceleración de la gravedad (9,8 m/s²)" + (a === "11" ? "; Fr es la fuerza de rozamiento (N), μ el coeficiente de rozamiento (sin unidad) y N la fuerza normal (N)" : ""),
      p: () => "Un carrito de supermercado de 20 kg se empuja con una fuerza neta de 30 N. ¿Qué aceleración adquiere? ¿Cuánto pesa? (g = 9,8 m/s²) ¿Qué pasaría con la aceleración si el carrito estuviera lleno y pesara el doble?",
      h: ["sim", "calc"]},
    {id: "emec", re: /energia mecanica|energia cinetica|\btrabajo\b|potencia/,
      f: (a, t) => /trabajo|potencia/.test(t) ? ["W = F \\cdot d", "P = \\frac{W}{t}", "E_c = \\frac{1}{2} m \\cdot v^2", "E_p = m \\cdot g \\cdot h"]
        : ["E_c = \\frac{1}{2} m \\cdot v^2", "E_p = m \\cdot g \\cdot h", "E_m = E_c + E_p"],
      v: (a, t) => (/trabajo|potencia/.test(t) ? "W es el trabajo (J), F la fuerza (N), d el desplazamiento en la dirección de la fuerza (m), P la potencia (W) y t el tiempo (s); " : "")
        + "Ec es la energía cinética (J), Ep la energía potencial gravitatoria (J)" + (/trabajo|potencia/.test(t) ? "" : ", Em la energía mecánica (J)") + ", m la masa (kg), v la velocidad (m/s), g = 9,8 m/s² y h la altura (m)",
      p: (a, t) => /trabajo|potencia/.test(t)
        ? "Una persona de 60 kg sube una escalera de 3 m de altura en 4 segundos. ¿Qué trabajo hace contra su peso? ¿Qué potencia desarrolla? Si sube caminando en 12 segundos, ¿cambia el trabajo? ¿Y la potencia? (g = 9,8 m/s²)"
        : "Un carrito de montaña rusa de 200 kg parte del reposo desde 20 m de altura. Sin rozamiento, ¿cuánta energía potencial tiene arriba? ¿Con qué velocidad pasa por el punto más bajo? (g = 9,8 m/s²)",
      g: (a, t) => /trabajo|potencia/.test(t)
        ? "Si dos personas suben la misma escalera, una corriendo y otra caminando, ¿quién hace más trabajo y quién desarrolla más potencia?"
        : "¿Cómo se transforma la energía de un carrito que baja por una rampa, y por qué nunca vuelve a subir a la misma altura?",
      h: ["sim", "calc"]},
    {id: "calor", re: /calor|temperatura|termic|termodinamica/,
      f: (a, t) => a === "7" ? ["T_K = T_C + 273"] : a === "10" ? ["Q = m \\cdot c \\cdot \\Delta T", "\\Delta U = Q - W"] : ["Q = m \\cdot c \\cdot \\Delta T", "T_K = T_C + 273"],
      v: a => a === "7" ? "T_K es la temperatura en kelvin (K) y T_C la temperatura en grados Celsius (°C)"
        : "Q es el calor (J), m la masa (kg), c el calor específico (J/(kg·°C)) y ΔT el cambio de temperatura (°C)" + (a === "10" ? "; ΔU es la variación de energía interna (J) y W el trabajo que hace el sistema (J)" : "; T_K es la temperatura en kelvin y T_C en grados Celsius"),
      p: a => a === "7" ? "Un día de enero en San Miguel de Tucumán el termómetro marca 38 °C y una mañana de julio en Tafí del Valle, −4 °C. ¿Cuántos kelvin son en cada caso? ¿Cuántos grados de diferencia hay entre los dos?"
        : "¿Cuánto calor hace falta para calentar 1,5 kg de agua del termo desde 20 °C hasta 80 °C para el mate? (calor específico del agua: 4186 J/(kg·°C)) Si la pava eléctrica tiene 2000 W, ¿cuántos segundos tarda como mínimo?",
      h: ["sim", "calc"]},
    {id: "ener", re: /^energia$|^energia: |transformaciones|conservacion/,
      f: () => ["E_m = E_c + E_p", "\\eta = \\frac{E_{\\text{útil}}}{E_{\\text{total}}}"],
      v: () => "Em es la energía mecánica (J), Ec la cinética y Ep la potencial; η es el rendimiento (sin unidad, se puede expresar en porcentaje), Eútil la energía que se aprovecha y Etotal la que se consume",
      p: () => "Una lámpara LED consume 10 J por segundo y da 4 J de luz; una lámpara incandescente consume 60 J por segundo y da 3 J de luz. ¿Cuál es el rendimiento de cada una? ¿Adónde va el resto de la energía? ¿Cuál conviene y por qué?",
      g: "¿Por qué una lámpara LED gasta menos electricidad que una incandescente si las dos iluminan parecido?",
      h: ["sim", "calc"]},
    {id: "soc", re: /energia y sociedad|matriz energetica|renovable/,
      f: () => ["E = P \\cdot t"],
      v: () => "E es la energía (kWh), P la potencia (kW) y t el tiempo de funcionamiento (h)",
      p: () => "Un panel solar de 400 W recibe sol pleno unas 5 horas por día en Tucumán. ¿Cuántos kWh genera en un mes de 30 días? ¿Alcanza para una heladera que consume 1 kWh por día? ¿Cuántos paneles harían falta para una casa que consume 300 kWh por mes?",
      g: "¿De dónde sale la electricidad que usamos en Tucumán y qué parte viene del sol, del viento y del gas?",
      soloCtx: /energia y sociedad/,
      ctx: {ver: "una foto de los paneles del parque solar de Cauchari, en la Puna de Jujuy, y otra de los molinos de un parque eólico de la Patagonia", q: "¿De dónde sale la electricidad que llega a Tucumán y cuánto de ella viene del sol y del viento?", cts: "la matriz energética argentina, el precio de la energía y la transición hacia fuentes renovables"},
      h: ["calc"]},
    {id: "elec", re: /electric|circuito|corriente|\bohm\b/,
      f: a => a === "8" ? ["V = I \\cdot R", "P = V \\cdot I"] : ["V = I \\cdot R", "P = V \\cdot I", "E = P \\cdot t"],
      v: a => "V es la tensión (V), I la intensidad de corriente (A), R la resistencia (Ω) y P la potencia (W)" + (a === "8" ? "" : "; E es la energía consumida (kWh) y t el tiempo de uso (h)"),
      p: () => "Un caloventor de 2000 W funciona 3 horas por día. ¿Cuántos kWh consume en un mes de 30 días? Si el kWh cuesta 150 pesos, ¿cuánto suma a la factura de luz? Conectado a 220 V, ¿qué corriente circula por el cable?",
      h: ["sim", "calc"]},
    {id: "emag", re: /electromagnet|induccion|campo magnetico/,
      f: () => ["\\phi = B \\cdot A", "\\epsilon = -\\frac{\\Delta \\phi}{\\Delta t}"],
      v: () => "φ es el flujo magnético (Wb), B el campo magnético (T), A la superficie de la espira (m²), ε la tensión inducida (V) y Δt el tiempo en que cambia el flujo (s); el signo menos indica que la corriente inducida se opone al cambio (ley de Lenz)",
      p: () => "Una espira de 0,02 m² está en un campo magnético de 0,5 T que se anula en 0,1 segundos. ¿Cuánto vale el flujo al principio? ¿Qué tensión se induce? ¿Qué pasaría si el campo se anulara en la mitad del tiempo?",
      h: ["sim", "calc"]},
    {id: "ondas", re: /\bondas?\b|sonido|acustic/,
      f: () => ["v = \\lambda \\cdot f", "T = \\frac{1}{f}"],
      v: () => "v es la velocidad de propagación (m/s), λ la longitud de onda (m), f la frecuencia (Hz) y T el período (s); en el aire, el sonido viaja a unos 340 m/s",
      p: () => "En una tormenta, el trueno se escucha 6 segundos después de ver el rayo. ¿A qué distancia cayó? (velocidad del sonido en el aire: 340 m/s) Una nota musical de 440 Hz, ¿qué longitud de onda tiene en el aire?",
      h: ["sim", "calc"]},
    {id: "optica", re: /optica|\bluz\b|refraccion/,
      f: () => ["n = \\frac{c}{v}", "n_1 \\cdot \\operatorname{sen}\\theta_1 = n_2 \\cdot \\operatorname{sen}\\theta_2"],
      v: () => "n es el índice de refracción (sin unidad), c la velocidad de la luz en el vacío (300 000 km/s), v la velocidad de la luz en el medio y θ₁ y θ₂ los ángulos que forman los rayos con la normal",
      p: () => "La luz viaja a 300 000 km/s en el aire y a 225 000 km/s en el agua. ¿Cuál es el índice de refracción del agua? Si un rayo entra al agua con un ángulo de 30° respecto de la normal, ¿se acerca o se aleja de la normal? ¿Por qué el lápiz parece quebrado?",
      g: "¿Por qué un lápiz metido en un vaso con agua parece quebrado?",
      soloCtx: /^optica$/,
      ctx: {ver: "una foto de un lápiz metido en un vaso con agua, que parece quebrado justo en la superficie", q: "¿Por qué el lápiz parece quebrado cuando lo metemos en un vaso con agua?", cts: "los anteojos, las cámaras de los celulares y los instrumentos ópticos que se usan en salud y en astronomía"},
      h: ["sim", "calc"]},
    {id: "fluidos", re: /fluido|presion|arquimedes|pascal|hidrostatic|hidrodinamic|flotacion|\bempuje\b/,
      f: () => ["p = \\frac{F}{A}", "p = \\rho \\cdot g \\cdot h", "E = \\rho \\cdot g \\cdot V_s"],
      v: () => "p es la presión (Pa), F la fuerza (N), A la superficie (m²), ρ la densidad del líquido (kg/m³), g = 9,8 m/s², h la profundidad (m), E el empuje (N) y Vs el volumen sumergido (m³)",
      p: () => "El tanque de agua de una casa está 6 m por encima de la canilla de la cocina. ¿Qué presión tiene el agua en la canilla? (densidad del agua: 1000 kg/m³; g = 9,8 m/s²) ¿Y si el tanque estuviera 3 m más arriba?",
      h: ["sim", "calc"]},
    {id: "moderna", re: /fisica moderna|fotoelectric|cuantic|dualidad/,
      f: () => ["E = h \\cdot f", "c = \\lambda \\cdot f"],
      v: () => "E es la energía de un fotón (J), h la constante de Planck (6,63 · 10⁻³⁴ J·s), f la frecuencia de la luz (Hz), c la velocidad de la luz (3 · 10⁸ m/s) y λ la longitud de onda (m)",
      p: () => "La luz verde tiene una longitud de onda de 530 nm (5,3 · 10⁻⁷ m). ¿Cuál es su frecuencia? ¿Qué energía tiene cada fotón? ¿Por qué una luz roja muy intensa puede no arrancar electrones de un metal y una luz violeta débil sí?",
      soloCtx: /fisica moderna|fotoelectric|cuantic|onda particula/,
      ctx: {ver: "una foto de la fotocélula de un farol del alumbrado público y de los paneles solares de una escuela rural", q: "¿Cómo “sabe” el farol de la calle que se hizo de noche para prenderse solo?", cts: "las fotocélulas del alumbrado público, los paneles solares y los sensores de las cámaras de los celulares"},
      h: ["sim", "calc"]},
    {id: "nuclear", re: /nuclear|radiactiv|fision|fusion/,
      f: () => ["E = m \\cdot c^2"],
      v: () => "E es la energía liberada (J), m la masa que desaparece en la reacción (kg) y c la velocidad de la luz (3 · 10⁸ m/s)",
      p: () => "Si en una reacción de fisión desaparece 1 gramo de masa (0,001 kg), ¿cuánta energía se libera? (c = 3 · 10⁸ m/s) ¿Cuántos años podría funcionar con esa energía un caloventor de 2000 W prendido día y noche?",
      soloCtx: /fisica nuclear|radiactiv|fision|fusion nuclear|energia nuclear/,
      ctx: {ver: "una foto de la central nuclear Atucha, en Lima (provincia de Buenos Aires), y otra del reactor RA-10 que se construye en Ezeiza", q: "¿Cómo se obtiene energía eléctrica partiendo átomos, y por qué hay que guardar con tanto cuidado lo que queda?", cts: "la generación nucleoeléctrica en la Argentina, la medicina nuclear y la gestión de los residuos radiactivos"},
      h: ["sim", "calc", "tabla"]},
    {id: "relat", re: /relatividad/,
      f: () => ["\\Delta t = \\frac{\\Delta t_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}", "E = m \\cdot c^2"],
      v: () => "Δt es el tiempo que mide quien ve pasar el reloj, Δt₀ el tiempo que marca el reloj que viaja, v la velocidad del reloj y c la velocidad de la luz (300 000 km/s); E es la energía (J) y m la masa (kg)",
      p: () => "Una nave viaja a 0,8 veces la velocidad de la luz. Si el reloj de la nave marca 6 minutos, ¿cuántos minutos pasan para quien la ve desde la Tierra? ¿Qué pasaría con ese tiempo si la nave fuera a 0,99 veces la velocidad de la luz?",
      exp: "Experiencia de pensamiento con un «reloj de luz»: en parejas dibujan un pulso de luz que rebota entre dos espejos dentro de un tren quieto, y el mismo reloj visto desde el andén cuando el tren avanza; comparan el largo de los dos caminos y discuten qué tiene que pasar con el tiempo si la luz va igual de rápido para los dos observadores. Antes de dibujar, cada pareja anota qué espera que pase",
      mat: "Hojas lisas, reglas y lápices para dibujar el reloj de luz",
      soloCtx: /relatividad|relativista/,
      ctx: {ver: "una captura de la aplicación de mapas del celular marcando la ubicación de la escuela con el GPS", q: "¿Por qué los relojes de los satélites del GPS tienen que corregirse todos los días para que el celular nos ubique bien?", cts: "el sistema de posicionamiento global (GPS), las comunicaciones satelitales y la medición precisa del tiempo"},
      h: ["sim", "calc"]},
    {id: "astro", re: /astronom|sistema solar|universo|estrellas?\b/,
      f: () => ["t = \\frac{d}{c}", "F = G \\cdot \\frac{m_1 \\cdot m_2}{d^2}"],
      v: () => "t es el tiempo que tarda la luz (s), d la distancia (m), c la velocidad de la luz (3 · 10⁸ m/s); F es la fuerza de gravedad (N), G la constante de gravitación (6,67 · 10⁻¹¹ N·m²/kg²) y m₁ y m₂ las masas (kg)",
      p: () => "La luz del Sol recorre unos 150 millones de kilómetros hasta la Tierra a 300 000 km/s. ¿Cuántos minutos tarda en llegar? Y la luz de la Luna, que está a 384 000 km, ¿cuántos segundos tarda? ¿Qué quiere decir que vemos el Sol «en el pasado»?",
      mat: "Un rollo de papel higiénico y carteles con el nombre de cada planeta",
      exp: "Experiencia: con un rollo de papel higiénico se arma en el pasillo o en el patio un Sistema Solar a escala (un cuadradito equivale a unos 10 millones de kilómetros: Mercurio a 6 cuadraditos del Sol, la Tierra a 15, Marte a 23, Júpiter a 78 y Neptuno a 450). Antes de desplegarlo, cada grupo anota dónde cree que va a quedar cada planeta; después lo compara con el modelo",
      h: ["sim", "calc"]}
  ];

  /* v161: un proyecto propio por tema (modo «Proyecto»): desafío, producto, audiencia, disparador, medición,
     construcción, prototipo, preguntas de las semanas 3 y 4, y materiales. */
  const PROY = {
    cine: {q: "¿A qué velocidad pasan los autos, las motos y las bicis por la calle de la escuela, y cuántos metros recorren en un segundo de distracción?",
      prod: "Informe con tablas y gráficos sobre la velocidad de los vehículos frente a la escuela y un cartel para la puerta que muestre cuántos metros se recorren en un segundo de distracción a cada velocidad",
      aud: "las familias y los cursos de primer año, en la salida de la escuela",
      disp: "se cuenta cuántos metros recorre un auto a 40 km/h mientras alguien mira el celular durante dos segundos y se pregunta si la calle de la escuela es segura para cruzar",
      med: "Miden en la vereda un tramo de 20 m con cinta métrica y toman con el cronómetro del celular el tiempo que tardan en recorrerlo autos, motos, bicis y peatones; calculan la velocidad en m/s y en km/h y la registran en una tabla",
      cons: "gráficos de posición en función del tiempo hechos con «Graficar funciones» de Lapacho y diseño del cartel con la distancia recorrida en un segundo de distracción",
      proto: "Primera versión del cartel con los datos medidos y los cálculos",
      s3: "¿A qué velocidad pasan los vehículos por la calle de la escuela? ¿Cómo lo medimos y qué tan confiable es la medición?",
      s4: "¿Cómo mostramos los datos en gráficos y en un cartel que se entienda de un vistazo?",
      mat: "Cinta métrica de 20 m, cronómetro (sirve el del celular), conos o tizas para marcar el tramo y chalecos reflectivos"},
    din: {q: "¿Cómo se puede frenar un huevo que cae desde 3 metros sin que se rompa, y qué tiene que ver eso con el cinturón de seguridad y el casco?",
      prod: "Envase protector para un huevo crudo que cae desde 3 m, probado en una competencia abierta, y un póster que explique por qué el cinturón, el casco y el airbag salvan vidas",
      aud: "los otros cursos, en una competencia en el patio",
      disp: "se suelta un huevo crudo desde 1 m sobre una bandeja y otro sobre un almohadón, y se pregunta por qué uno se rompe y el otro no",
      med: "Prueban distintos materiales (papel, cartón, bolsas, telgopor) soltando un objeto de prueba desde alturas crecientes; miden la altura, la masa del envase y el tiempo de caída, y registran qué diseño amortigua mejor",
      cons: "envase con materiales reciclados que alargue el tiempo de frenado del huevo, sin superar los 100 g",
      proto: "Prototipo del envase probado con un objeto de prueba antes del huevo",
      s3: "¿Qué materiales y formas alargan el tiempo de frenado? ¿Qué muestran nuestras pruebas?",
      s4: "¿Cómo construimos un envase liviano que proteja el huevo, y cómo lo explicamos con las leyes de Newton?",
      mat: "Huevos crudos, cartón, papel, bolsas, telgopor, cinta adhesiva, balanza de cocina y cinta métrica"},
    emec: {q: "¿Desde qué altura hay que soltar una bolita para que complete el rizo de una montaña rusa casera, y por qué nunca vuelve a subir a la misma altura?",
      prod: "Montaña rusa para bolitas hecha con tubos de cartón o media manguera, con al menos un rizo, y un póster con las transformaciones de la energía y la velocidad calculada y medida en cada tramo",
      aud: "las familias y los otros cursos, en la muestra de ciencias de la escuela",
      disp: "se suelta una bolita por una canaleta desde distintas alturas y se pregunta hasta dónde llega del otro lado",
      med: "Sueltan la bolita desde distintas alturas, miden con el celular (cámara lenta) el tiempo que tarda en recorrer un tramo recto al pie de la rampa, calculan su velocidad y la comparan con la que da la conservación de la energía",
      cons: "montaña rusa con soporte de cartón y cinta, con la altura de largada y el rizo elegidos a partir de los cálculos",
      proto: "Primera pista con una bajada y una subida, con la tabla de alturas y velocidades",
      s3: "¿Cuánta energía se pierde por rozamiento en nuestra pista? ¿Coincide la velocidad medida con la calculada?",
      s4: "¿Qué altura de largada y qué tamaño de rizo necesita nuestra montaña rusa para que la bolita no se caiga?",
      mat: "Bolitas, tubos de cartón o media manguera, cartón, cinta adhesiva, cinta métrica y celular con cámara lenta"},
    trab: {q: "¿Cuánta potencia desarrolla cada uno de nosotros al subir una escalera, y cómo se compara con la de los aparatos de casa?",
      prod: "Ranking de potencias del curso al subir la escalera de la escuela, comparadas en un afiche con la de una lámpara, una licuadora, un caloventor y un motor de moto",
      aud: "las familias y los otros cursos, en la muestra de ciencias de la escuela",
      disp: "dos estudiantes suben la misma escalera, uno caminando y otro corriendo, y se pregunta quién hizo más trabajo y quién desarrolló más potencia",
      med: "Miden la altura de la escalera (escalón por escalón), la masa de cada voluntario con una balanza y el tiempo de subida con el cronómetro del celular; calculan el trabajo y la potencia de cada uno",
      cons: "afiche con el ranking, las cuentas de cada caso y la comparación con las potencias que figuran en las etiquetas de los aparatos",
      proto: "Tabla con las mediciones y los cálculos de trabajo y potencia, revisada por otro equipo",
      s3: "¿Qué trabajo y qué potencia desarrolla cada voluntario? ¿Qué datos hacen falta y cómo los medimos?",
      s4: "¿Cómo comparamos nuestras potencias con las de los aparatos de casa en un afiche claro?",
      mat: "Cinta métrica, balanza de baño, cronómetro (sirve el del celular) y etiquetas de potencia de aparatos de la casa"},
    calor: {q: "¿Se puede calentar agua o comida solo con el sol de Tucumán y una caja de cartón? ¿Qué materiales guardan mejor el calor?",
      prod: "Horno solar hecho con una caja de cartón, papel de aluminio y una tapa transparente, probado en el patio, y un informe con las curvas de temperatura de cada diseño",
      aud: "las familias y los otros cursos, en la feria de ciencias de la escuela",
      disp: "se dejan al sol del mediodía dos vasos con agua, uno envuelto en papel negro y otro en papel de aluminio, y se pregunta cuál se calienta más y por qué",
      med: "Registran con un termómetro la temperatura del agua dentro del horno cada 5 minutos durante una hora y la comparan con la de un vaso al sol sin horno; calculan el calor absorbido con Q = m · c · ΔT",
      cons: "horno solar con aislante en las paredes, interior negro y reflectores de aluminio, ajustado según las mediciones",
      proto: "Primera versión del horno con su tabla de temperaturas",
      s3: "¿Cuánto sube la temperatura en nuestro horno y cuánto calor absorbe el agua? ¿Qué diseño funciona mejor?",
      s4: "¿Qué cambios hacemos al horno (aislante, color, reflectores) para que caliente más?",
      mat: "Cajas de cartón, papel de aluminio, film transparente o acetato, pintura o cartulina negra, diarios para aislar y termómetros"},
    term: {q: "¿Cómo puede la llama de una vela mover un barquito? ¿Qué parte del calor se convierte en movimiento y cuánta se pierde?",
      prod: "Barquitos a vapor «pop-pop» hechos con latas y sorbetes metálicos, probados en una carrera, y un póster que compare su rendimiento con el de un motor de auto y una central térmica",
      aud: "las familias y los otros cursos, en la muestra de ciencias de la escuela",
      disp: "se pone una vela encendida debajo de un tubito de metal con agua, en un barquito sobre una bandeja, y se pregunta de dónde sale la energía que lo mueve",
      med: "Miden cuánto tarda cada barquito en recorrer la bandeja, cuánta parafina se consume (pesando la vela antes y después) y estiman la energía entregada por la vela y la que se convierte en movimiento; calculan el rendimiento",
      cons: "barquito con caldera de lata o sorbete metálico, con la forma y el tamaño de la caldera elegidos según las pruebas",
      proto: "Primer barquito que se mueve, con su tabla de tiempos y consumo de vela",
      s3: "¿Cuánta energía entrega la vela y cuánta llega al movimiento? ¿Por qué el rendimiento es tan bajo?",
      s4: "¿Qué cambios hacemos a la caldera para que el barquito sea más rápido?",
      mat: "Latas de aluminio limpias, sorbetes metálicos o caños finos de cobre, velas de té, una bandeja o batea con agua, balanza de cocina y cronómetro"},
    ener: {q: "¿En qué se gasta la energía eléctrica de nuestra escuela y cuánto se podría ahorrar?",
      prod: "Informe de consumo de la escuela, con una propuesta de ahorro presentada a la dirección, y carteles junto a las llaves de luz con el consumo de cada aparato",
      aud: "la dirección y el resto de la comunidad educativa",
      disp: "se lee la potencia en la etiqueta de un caloventor, una lámpara LED y un proyector, y se pregunta cuál gasta más en una jornada de clases",
      med: "Recorren la escuela y registran en una planilla cada aparato, su potencia (de la etiqueta) y las horas de uso por día; calculan la energía en kWh por mes y el costo con el precio del kWh de la factura",
      cons: "informe con tablas y gráficos del consumo por aula y por tipo de aparato, y una propuesta de ahorro con cuánto se ahorraría por mes",
      proto: "Planilla completa del relevamiento, con los cálculos revisados",
      s3: "¿Cuánta energía consume cada aparato de la escuela por mes? ¿Qué parte se pierde como calor?",
      s4: "¿Qué cambios proponemos para ahorrar y cuánto se ahorraría?",
      mat: "Planilla de relevamiento, calculadora, una factura de luz de ejemplo (sin datos personales) y etiquetas de los aparatos"},
    soc: {q: "¿Podría nuestra escuela abastecerse con energía solar? ¿Cuántos paneles harían falta, cuánto costarían y en cuántos años se pagarían?",
      prod: "Propuesta para la dirección y la cooperadora: cuántos paneles solares cubrirían el consumo de la escuela, dónde irían en el techo, cuánto costarían y en cuántos años se recuperaría la inversión",
      aud: "la dirección, la cooperadora y las familias",
      disp: "se compara la factura de luz de un mes de la escuela (sin datos personales) con lo que genera un panel solar de 400 W en un día de sol en Tucumán",
      med: "Estiman el consumo mensual de la escuela con las facturas, averiguan cuántas horas de sol pleno hay en Tucumán en cada estación y calculan cuántos paneles hacen falta; buscan precios actuales de paneles e inversores",
      cons: "plano del techo con la ubicación de los paneles, cuentas de energía y costos, y una comparación con la matriz energética argentina",
      proto: "Borrador de la propuesta con las cuentas, revisado por otro equipo",
      s3: "¿Cuánta energía consume la escuela y cuántos paneles harían falta? ¿Qué pasa en invierno, con menos horas de sol?",
      s4: "¿Cuánto costaría la instalación y en cuántos años se recuperaría lo invertido?",
      mat: "Facturas de luz de la escuela (sin datos personales), calculadora, plano o foto aérea del techo y precios de paneles solares"},
    elec: {q: "¿Cómo se conectan las luces de una casa para que, si una se quema, las demás sigan prendidas, y cuánto cuesta por mes tenerlas encendidas?",
      prod: "Maqueta de una casa con su instalación eléctrica (luces LED en paralelo, interruptores y un timbre) y un afiche con el consumo mensual y el costo de la iluminación de una casa real",
      aud: "las familias y los otros cursos, en la muestra de ciencias de la escuela",
      disp: "se arma frente al grupo una guirnalda de luces en serie, se saca una lamparita y se pregunta por qué en una casa no pasa lo mismo cuando se quema una lámpara",
      med: "Arman circuitos en serie y en paralelo con pilas, LED y cables; miden con un multímetro (si hay) la tensión y la corriente, y comprueban la ley de Ohm; calculan la potencia y el consumo en kWh de las luces de una casa",
      cons: "maqueta de cartón con el circuito en paralelo, un interruptor por ambiente y el esquema eléctrico dibujado con sus símbolos",
      proto: "Esquema eléctrico de la maqueta y circuito de prueba armado en la mesa",
      s3: "¿Qué diferencia hay entre conectar en serie y en paralelo? ¿Qué muestran nuestras mediciones?",
      s4: "¿Cómo armamos la instalación de la maqueta y cuánto consume por mes una casa real?",
      mat: "Pilas de 9 V o portapilas, LED con resistencias, cables, interruptores, un timbre o zumbador, cartón para la maqueta y multímetro (si hay)"},
    emag: {q: "¿Cómo se convierte el movimiento en electricidad y la electricidad en movimiento? ¿Podemos construir un motor y un generador con materiales simples?",
      prod: "Motor eléctrico casero que gira con una pila y un imán, y un generador con imán y bobina que prende un LED, con un póster que explique cómo funciona la central de un dique de la provincia",
      aud: "las familias y los otros cursos, en la muestra de ciencias de la escuela",
      disp: "se acerca y se aleja un imán de una bobina conectada a un LED (o a un multímetro) y se pregunta de dónde sale la corriente si no hay ninguna pila",
      med: "Prueban cómo cambia la tensión inducida (con un multímetro o el brillo de un LED) al mover el imán más rápido, con más vueltas de alambre o con imanes más fuertes, y registran los resultados en una tabla",
      cons: "motor de una vuelta de alambre de cobre esmaltado sobre una pila, y generador con una bobina de muchas vueltas y un imán que se mueve dentro",
      proto: "Primer motor que gira y bobina de prueba con su tabla de mediciones",
      s3: "¿De qué depende la tensión que se induce en la bobina? ¿Qué muestran nuestras pruebas?",
      s4: "¿Cómo construimos un motor que gire y un generador que prenda un LED?",
      mat: "Alambre de cobre esmaltado, imanes de neodimio, pilas, LED, lija, clips y multímetro (si hay)"},
    ondas: {q: "¿Cómo podemos construir instrumentos con materiales reciclados que den notas afinadas, y de qué depende que un sonido sea más agudo o más grave?",
      prod: "Orquesta de instrumentos hechos con materiales reciclados (botellas, tubos, cuerdas, cajas) que toca una canción en un acto, con una ficha de cada instrumento que explique de qué depende su frecuencia",
      aud: "toda la escuela, en un acto o en la muestra de fin de año",
      disp: "se soplan botellas con distinta cantidad de agua y se pregunta por qué cada una suena distinto",
      med: "Miden la frecuencia de cada nota con una aplicación de afinador del celular y la relacionan con el largo del tubo, la cantidad de agua o la tensión de la cuerda; calculan la longitud de onda con v = λ · f; con «Ruido del aula» de Lapacho comparan el volumen de cada instrumento",
      cons: "instrumentos afinados (al menos una escala) y un arreglo sencillo de una canción conocida",
      proto: "Primer instrumento afinado con su tabla de frecuencias",
      s3: "¿De qué depende la frecuencia de cada instrumento? ¿Qué muestran nuestras mediciones con el afinador?",
      s4: "¿Cómo afinamos nuestros instrumentos para tocar juntos una canción?",
      mat: "Botellas de vidrio, tubos de PVC o cartón, bandas elásticas, cajas, tanzas, agua y un celular con aplicación de afinador"},
    optica: {q: "¿Cómo se forma una imagen en una cámara o en el ojo? ¿Podemos construir una cámara y un periscopio que funcionen sin electricidad?",
      prod: "Cámara oscura y periscopio construidos con cajas de cartón, espejos y una lupa, con un póster que compare la cámara con el ojo humano",
      aud: "las familias y los otros cursos, en la muestra de ciencias de la escuela",
      disp: "se oscurece el aula, se hace un agujero chico en una cartulina que tapa la ventana y se pregunta por qué en la pared de enfrente aparece el patio dado vuelta",
      med: "Miden en la cámara oscura cómo cambia el tamaño de la imagen según la distancia al objeto y al fondo, y con un láser o una linterna comprueban las leyes de la reflexión con espejos y de la refracción con un vaso con agua",
      cons: "cámara oscura con pantalla de papel manteca y periscopio con dos espejos a 45°, decorados y con instrucciones de uso",
      proto: "Primera cámara oscura y esquema de rayos del periscopio",
      s3: "¿Cómo cambia la imagen en la cámara oscura? ¿Qué ángulo necesitan los espejos del periscopio?",
      s4: "¿Cómo construimos la cámara y el periscopio para que se vea nítido?",
      mat: "Cajas de cartón, papel manteca, espejos chicos, lupa, cinta, linterna y un vaso con agua"},
    fluidos: {q: "¿Cómo hace un submarino para hundirse y salir a flote, y cómo levanta un auto un gato hidráulico? ¿Podemos construir los dos con botellas y jeringas?",
      prod: "Ludión (submarino de botella) y elevador hidráulico con jeringas y mangueras, presentados en la muestra con la explicación de los principios de Pascal y de Arquímedes",
      aud: "las familias y los otros cursos, en la muestra de ciencias de la escuela",
      disp: "se aprieta una botella cerrada llena de agua con un sobrecito de kétchup o una pipeta adentro, y se pregunta por qué baja al apretar y sube al soltar",
      med: "Miden el empuje pesando objetos en el aire y sumergidos (con un dinamómetro o una balanza de cocina), y comparan la fuerza en jeringas de distinto diámetro conectadas por una manguera",
      cons: "ludión que baja y sube a voluntad y elevador con jeringas que levanta un objeto, con el cálculo de la presión y de la fuerza en cada émbolo",
      proto: "Primer ludión que funciona y circuito de dos jeringas de prueba",
      s3: "¿Cuánto empuje recibe cada objeto? ¿Por qué la jeringa chica empuja a la grande con menos fuerza?",
      s4: "¿Cómo construimos el ludión y el elevador para que funcionen bien en la muestra?",
      mat: "Botellas de plástico con tapa, pipetas o sobrecitos de kétchup, jeringas de distinto tamaño, manguera fina, balanza de cocina o dinamómetro"},
    moderna: {q: "¿Dónde y con qué inclinación conviene poner un panel solar en la escuela para que genere más electricidad?",
      prod: "Informe con mediciones y una propuesta de ubicación e inclinación para un panel solar en la escuela, con un póster que explique el efecto fotoeléctrico",
      aud: "la dirección y las familias, en la muestra de ciencias de la escuela",
      disp: "se tapa de a poco la celda de una calculadora solar y se pregunta por qué deja de funcionar aunque haya luz en el aula",
      med: "Con un panel solar chico (o la celda de una calculadora y un multímetro) miden la tensión según la inclinación, la hora del día, la sombra y el color de la luz (con papel celofán), y registran los datos en tablas",
      cons: "propuesta con un plano del patio o del techo, la inclinación elegida según las mediciones y la explicación con E = h · f de por qué no toda luz sirve igual",
      proto: "Tablas de mediciones con sus gráficos, revisadas por otro equipo",
      s3: "¿Cómo cambia lo que genera el panel según la inclinación, la hora y el color de la luz?",
      s4: "¿Dónde y con qué inclinación ubicamos el panel, y cómo lo explicamos con el modelo de fotones?",
      mat: "Panel solar chico o calculadora solar, multímetro (si hay), transportador, papel celofán de colores y linterna"},
    nuclear: {q: "¿Conviene que la Argentina construya más centrales nucleares? ¿Qué beneficios y qué riesgos tiene la energía nuclear, y para qué más se usa?",
      prod: "Muestra «Lo nuclear en la Argentina» con paneles sobre Atucha, el reactor RA-10, la medicina nuclear y la gestión de los residuos, y un debate abierto con las familias",
      aud: "las familias y los otros cursos, en una jornada abierta",
      disp: "se lee una noticia reciente sobre el reactor RA-10 o la central Atucha y se pregunta qué sabe el grupo de la energía nuclear y qué miedos o dudas tiene",
      med: "Calculan con E = m · c² la energía de la fisión y la comparan con la de quemar la misma masa de nafta; con fichas de dominó modelizan la reacción en cadena; buscan datos oficiales de la generación nucleoeléctrica en la Argentina",
      cons: "paneles con datos, esquemas de un reactor y una línea de tiempo de la energía nuclear en el país; preparación de los argumentos para el debate",
      proto: "Borradores de los paneles con sus fuentes, revisados por otro equipo",
      s3: "¿Cuánta energía libera la fisión comparada con un combustible? ¿Qué hace el RA-10 y para qué sirve en medicina?",
      s4: "¿Cómo armamos los paneles de la muestra y qué argumentos llevamos al debate?",
      mat: "Fichas de dominó, afiches, impresiones de datos oficiales y calculadora"},
    relat: {q: "¿Por qué el GPS del celular dejaría de funcionar bien si no se tuviera en cuenta la relatividad?",
      prod: "Podcast o video corto que explique a estudiantes de otros cursos por qué el GPS necesita la relatividad, con el reloj de luz dibujado y las cuentas del atraso de los relojes",
      aud: "los estudiantes de otros cursos, por los canales de la escuela",
      disp: "se abre la aplicación de mapas del celular y se pregunta cómo sabe dónde estamos y qué pasaría si sus relojes atrasaran una millonésima de segundo",
      med: "Calculan cuántos metros de error produce un atraso de una millonésima de segundo en una señal que viaja a la velocidad de la luz, y con la fórmula de la dilatación del tiempo calculan cuánto atrasa un reloj a distintas velocidades",
      cons: "guion del podcast o del video, con el reloj de luz animado o dibujado y las cuentas explicadas paso a paso",
      proto: "Guion del podcast revisado por otro equipo",
      s3: "¿Cuánto error produce un pequeño atraso de los relojes? ¿Qué dice la relatividad sobre el tiempo?",
      s4: "¿Cómo lo contamos en un podcast o un video que entienda alguien de otro curso?",
      mat: "Celulares para grabar, hojas y reglas para dibujar el reloj de luz, calculadora"},
    astro: {q: "¿Cómo se puede saber la hora y la época del año mirando el Sol y las estrellas desde el patio de la escuela?",
      prod: "Reloj de sol en el patio de la escuela y una noche de observación del cielo para las familias, con un mapa del cielo de Tucumán de esa época del año",
      aud: "las familias, en una noche de observación en la escuela",
      disp: "se clava un palo en el patio y se marca su sombra a las 9, a las 12 y a las 15, y se pregunta qué nos dice la sombra sobre el movimiento del Sol",
      med: "Registran durante varias semanas la dirección y el largo de la sombra del palo al mediodía; arman el Sistema Solar a escala con papel higiénico y calculan cuánto tarda la luz de cada planeta en llegar a la Tierra",
      cons: "reloj de sol orientado al norte con las horas marcadas, y un mapa del cielo con las constelaciones que se ven desde Tucumán en esa época",
      proto: "Primera versión del reloj de sol con las marcas de las horas comprobadas",
      s3: "¿Cómo cambia la sombra a lo largo del día y de las semanas? ¿Qué nos dice del movimiento de la Tierra?",
      s4: "¿Cómo construimos un reloj de sol que marque bien la hora y preparamos la noche de observación?",
      mat: "Palo o varilla, tizas, brújula (sirve la del celular), cartón, rollo de papel higiénico y una aplicación de mapa del cielo"}
  };
  /* prueba del producto antes de presentarlo, con una medición o un criterio que se pueda comprobar (desde la versión 185) */
  const PRUEBA = {
    cine: {s5: "¿Coinciden nuestras velocidades con las de un velocímetro? ¿El cartel se entiende de un vistazo?", t: "miden otra vez la velocidad de un mismo vehículo (por ejemplo, la bici de un compañero) con cinta y cronómetro y con el velocímetro de una aplicación de GPS, y comparan; muestran el cartel a cinco personas durante tres segundos y anotan si entendieron el mensaje"},
    din: {s5: "¿Nuestro envase protege el huevo cuando cae desde 3 m? ¿Qué cambiamos si se rompe?", t: "lo sueltan tres veces desde 3 m con un huevo duro, filman la caída en cámara lenta y miran cuánto tarda en frenar; si se rompe, cambian un solo elemento por vez (más espacio para frenar, un material más blando) y vuelven a probar"},
    emec: {s5: "¿Desde qué altura mínima completa el rizo la bolita? ¿Coincide la velocidad medida con la calculada?", t: "sueltan la bolita desde alturas cada vez más bajas hasta encontrar la mínima que completa el rizo, la comparan con la calculada y miden con el celular en cámara lenta la velocidad en el punto más bajo; explican la diferencia con el rozamiento"},
    trab: {s5: "¿Nuestras mediciones de potencia dan lo mismo si las repetimos? ¿El afiche compara bien con los aparatos?", t: "repiten tres veces la medición de dos compañeros, con el mismo cronómetro y la misma escalera, y ven cuánto cambian los resultados; revisan que todas las potencias del afiche estén en watts"},
    calor: {s5: "¿Cuántos grados sube el agua en nuestro horno en una hora de sol? ¿Qué diseño funciona mejor?", t: "un mediodía de sol dejan todos los hornos con la misma cantidad de agua, miden la temperatura cada 10 minutos durante una hora y comparan las curvas; el horno que menos sube recibe un cambio (más aislación, mejor tapa) y se prueba otra vez"},
    term: {s5: "¿Cuánto tarda nuestro barquito en recorrer 1 metro? ¿Qué cambia si usamos otra vela u otros sorbetes?", t: "cronometran tres veces cuánto tarda cada barquito en recorrer 1 m en una bandeja con agua, cambian una sola cosa por vez y anotan cómo cambia la velocidad; siempre con un adulto cerca de la llama"},
    ener: {s5: "¿El consumo que calculamos coincide con lo que marca la factura de la escuela?", t: "suman el consumo mensual estimado de todos los aparatos relevados y lo comparan con los kWh de la factura de la escuela; si la diferencia es grande, buscan qué aparato faltó o qué horario de uso estimaron mal"},
    soc: {s5: "¿Nuestra cuenta de paneles cierra con el consumo real de la escuela? ¿Los paneles entran en el techo?", t: "comprueban la cuenta con los kWh de la última factura de la escuela, miden con cinta métrica la superficie disponible del techo y verifican que entren los paneles propuestos; otro equipo revisa las cuentas antes de la presentación"},
    elec: {s5: "¿Si sacamos una luz, las otras siguen prendidas? ¿Cada interruptor prende solo lo que tiene que prender?", t: "sacan una luz por vez para comprobar que las demás siguen encendidas, prueban cada interruptor y miden con el tester la tensión en cada luz; comparan el costo calculado con el de una factura real"},
    emag: {s5: "¿El motor gira solo con un empujoncito? ¿A partir de qué velocidad el generador prende el LED?", t: "prueban el motor con pilas nuevas y usadas y cuentan las vueltas en 10 segundos con un video en cámara lenta; con el generador prueban girando más lento y más rápido y anotan desde cuándo prende el LED"},
    ondas: {s5: "¿Suena bien la canción con todos los instrumentos juntos? ¿Qué nota sale desafinada?", t: "con una aplicación afinadora del celular miden la frecuencia de cada nota de cada instrumento y la comparan con la nota buscada (por ejemplo, el La de 440 Hz); ajustan el largo del tubo, la cantidad de agua o la tensión de la cuerda hasta acercarse"},
    optica: {s5: "¿La imagen de la cámara oscura se ve nítida? ¿El periscopio deja ver por encima de un banco?", t: "prueban la cámara oscura apuntando a la ventana del aula y anotan a qué distancia de la pantalla se ve nítida la imagen; prueban el periscopio por encima de un banco y ajustan los espejos a 45° hasta que la imagen no se corte"},
    fluidos: {s5: "¿El ludión baja y sube cuando queremos? ¿El elevador levanta un peso conocido?", t: "ajustan el aire del ludión hasta que flote apenas y baje con poca presión; con el elevador levantan un peso conocido (por ejemplo, un paquete de 1 kg) y comparan la fuerza que hace falta en la jeringa chica y en la grande"},
    moderna: {s5: "¿Nuestras mediciones con la celda dan lo mismo si las repetimos otro día?", t: "repiten otro día, a la misma hora, la medición de la tensión de la celda o del panel con cada inclinación y comparan; si cambian mucho, anotan cómo estaba el cielo y lo explican en el informe"},
    nuclear: {s5: "¿Los paneles de la muestra tienen datos verificados y dicen de dónde salen? ¿Estamos listos para el debate?", t: "cada equipo revisa los datos de otro con fuentes oficiales (CNEA, ARN, Nucleoeléctrica Argentina) y marca lo que no tiene fuente; ensayan el debate con preguntas difíciles que preparan los otros equipos"},
    relat: {s5: "¿Las cuentas del atraso de los relojes están bien? ¿El video se entiende sin que lo expliquemos?", t: "otro equipo rehace las cuentas del atraso de los relojes del GPS y las compara; muestran el podcast o el video a estudiantes de otro curso y les preguntan qué entendieron"},
    astro: {s5: "¿El reloj de sol marca bien la hora? ¿Cuánto se adelanta o se atrasa respecto del celular?", t: "comparan la hora del reloj de sol con la del celular a distintas horas del día y anotan la diferencia; ajustan la orientación con una brújula o con la aplicación de planetario"}
  };
  const proyDe = (L, tn, a) => { const x = L[0]; if (!x) return null; if (x.de) return PROY[x.id] || null; if (x.id === "emec" && /trabajo|potencia/.test(tn)) return PROY.trab; if (x.id === "calor" && a === "10") return PROY.term; return PROY[x.id] || null; };
  const minus = s => s.charAt(0).toLowerCase() + s.slice(1);
  const sinPunto = s => String(s).replace(/[.\s]+$/, "");

  function enProyecto(o, L, a, tn){
    const P = proyDe(L, tn, a);
    if (!P || !o.producto) return;
    const viejo = sinPunto(o.producto);
    const reemplazar = s => String(s).split(viejo).join(P.prod).split(minus(viejo)).join(minus(P.prod));
    for (const k in o) if (typeof o[k] === "string" && o[k] && k !== "producto") o[k] = reemplazar(o[k]);
    o.producto = P.prod + ".";
    if (typeof o.pregunta === "string") o.pregunta = o.pregunta.replace(/^¿Cómo podemos usar lo que aprendemos sobre .+? barrio\?/, P.q).replace(/ante una audiencia de fuera del aula:/, `ante ${P.aud}:`);
    if (typeof o.fundamentacion === "string") o.fundamentacion = o.fundamentacion.replace(/a partir de una pregunta vinculada con la vida cotidiana de los estudiantes\./, `a partir de una pregunta vinculada con la vida cotidiana de los estudiantes: «${P.q}»`);
    const editar = (k, f) => { if (typeof o[k] === "string" && o[k]) o[k] = lineas(o[k]).map(f).filter(l => l !== null).join("\n"); };
    editar("etapa1", l => /^-\s*Situación disparadora vinculada con/.test(l) ? `- Situación disparadora: ${P.disp}. Se presenta el título y el desafío del proyecto.` : l);
    if (typeof o.etapa4 === "string" && o.etapa4 && !o.etapa4.includes(P.med)){
      const E = lineas(o.etapa4), k = E.findIndex(l => /^-\s*Búsqueda y análisis de información/.test(l));
      E.splice(k >= 0 ? k + 1 : 0, 0, `- ${P.med}.`);
      o.etapa4 = E.join("\n");
    }
    editar("etapa5", l => /^-\s*Boceto del producto y acuerdo sobre su formato\.?$/.test(l) ? `- Boceto del producto y acuerdo sobre su formato: ${P.cons}.` : l);
    editar("intermedios", l => /^-\s*Borrador o prototipo del producto final/.test(l) ? `- ${P.proto}; se revisa con la rúbrica.` : l);
    if (typeof o.intermedios === "string" && o.intermedios && !/Tabla de mediciones/.test(o.intermedios)){
      const I = lineas(o.intermedios), k = I.findIndex(l => /^-\s*Síntesis de la información/.test(l));
      I.splice(k >= 0 ? k + 1 : I.length, 0, "- Tabla de mediciones con sus unidades y los cálculos que usa el producto, corregida con devolución del docente.");
      o.intermedios = I.join("\n");
    }
    editar("difusion", l => /^-\s*Presentación del producto ante una audiencia de fuera del aula/.test(l) ? `- Presentación del producto ante ${P.aud}.` : l);
    editar("semanal", l => /^Semana 3: ¿Qué preguntas sobre .+ nos faltan responder/.test(l) ? `Semana 3: ${P.s3}` : /^Semana 4: ¿Cómo construimos el producto final\?/.test(l) ? `Semana 4: ${P.s4}` : l);
    const Q = PRUEBA[Object.keys(PROY).find(k => PROY[k] === P)];
    if (Q){
      editar("semanal", l => /^Semana 5: ¿Qué ajustes necesita el producto antes de presentarlo\?$/.test(l) ? `Semana 5: ${Q.s5}` : l);
      if (typeof o.etapa5 === "string" && o.etapa5 && !o.etapa5.includes(Q.t)){
        const E = lineas(o.etapa5), k = E.findIndex(l => /^-\s*Producción en equipos/.test(l));
        E.splice(k >= 0 ? k + 1 : E.length, 0, `- Prueba del producto antes de presentarlo: ${Q.t}.`);
        o.etapa5 = E.join("\n");
      }
    }
    if (typeof o.recursos === "string"){
      let R = lineas(o.recursos).filter(l => l.trim());
      R = R.map(l => /^-\s*Materiales para la experiencia\s*$/i.test(l) ? "- " + P.mat : l);
      if (!R.some(l => l.includes(P.mat))) R.push("- " + P.mat);
      o.recursos = R.join("\n");
    }
    /* en un proyecto, la pregunta guía es la del desafío */
    o.pregunta_g = P.q;
  }

  const MAX_F = 5;
  /* temas puntuales (desde la versión 226): tienen contenido propio en fisica-temas.js y ganan sobre su tema
     grande. FAMILIA son otros nombres que no se reconocían y van a un tema grande. */
  const PUNT = Array.isArray(window.LP_FISICA_TEMAS) ? window.LP_FISICA_TEMAS : [];
  const PROPIO = /newton|\bdinamica|cinematica|\bohm\b|circuito|refraccion|arquimedes|pascal|sonido|conservacion/;
  const FAMILIA = [
    ["cine", /\bmruv?\b|aceleracion|velocidad|rapidez|posicion|encuentro/],
    ["elec", /resistencias?\b|en serie|en paralelo|\bvoltaje\b/],
    ["emag", /magnetismo|\bimanes\b|\biman\b/],
    ["din", /inercia|accion y reaccion|cuerpo libre|fisica (del|y) (el )?deporte/],
    ["emec", /energia potencial|energia elastica|montana rusa/],
    ["fluidos", /prensa hidraulica|tension superficial|capilaridad|viscosidad/],
    ["nuclear", /vida media|semivida|periodo de semi|\bisotopos?\b/],
    ["moderna", /semiconductor|nanotecnolog|particulas elementales|\blaser(es)?\b|onda ?-? ?particula/],
    ["ondas", /difraccion|interferencia|ultrasonido/],
    ["optica", /reflexion total|fibra optica|\bsombras?\b/],
    ["calor", /entropia|calorimetria|maquinas? termicas?/],
    ["astro", /big bang|agujeros? negros?|galaxia|planeta|cosmolog/],
    ["soc", /efecto invernadero|energias? (limpia|alternativa)|eficiencia energetica/]
  ];
  const temas = tn => {
    const out = [];
    if (PUNT.length){
      const pun = PUNT.filter(x => x.re.test(tn)).sort((x, y) => tn.search(x.re) - tn.search(y.re)).slice(0, 2);
      if (pun.length){
        if (pun.length === 1){
          const resto = tn.replace(pun[0].re, " "), otro = temas0(resto).find(y => y.id !== pun[0].de || PROPIO.test(resto));
          if (otro && !pun[0].re.test(resto)) return tn.search(otro.re) < tn.search(pun[0].re) ? [otro, pun[0]] : [pun[0], otro];
        }
        return pun;
      }
    }
    const l = temas0(tn);
    if (l.length) return l;
    const f = FAMILIA.find(([, re]) => re.test(tn));
    return f ? T.filter(x => x.id === f[0]) : out;
  };
  const temas0 = tn => {
    const out = [];
    /* «fotoeléctrico» no es un tema de circuitos */
    const tn2 = tn.replace(/fotoelectric/g, "foto");
    for (const x of T){ if (x.re.test(x.id === "elec" ? tn2 : tn) && !out.some(y => y.id === x.id)) out.push(x); }
    /* «Energía» sola no es calor ni energía y sociedad */
    return out.filter(x => !(x.id === "ener" && out.some(y => y.id === "soc" || y.id === "emec"))).slice(0, 2);
  };
  const val = (v, a, tn) => typeof v === "function" ? v(a, tn) : v;
  const lineas = s => String(s || "").split("\n");
  const esItem = l => /^\s*[-•]\s+/.test(l);
  const DEBIL = /\b(esta|este|estas|estos) (imagen|imágenes|foto|fotos|video|situación)\b|se les vienen a la cabeza/i;

  function bloqueFormulas(L, a, tn){
    const fs = [], vs = [];
    for (const x of L){
      for (const f of val(x.f, a, tn) || []) if (fs.length < MAX_F && !fs.includes(f)) fs.push(f);
      const v = val(x.v, a, tn); if (v) vs.push(v);
    }
    if (!fs.length) return null;
    return {fs, txt: [
      `- Fórmula${fs.length > 1 ? "s" : ""} que se escribe${fs.length > 1 ? "n" : ""} en el pizarrón, con el significado y la unidad de cada letra:`,
      ...fs.map(f => `- $${f}$`),
      `- Donde ${vs.join("; ")}.`
    ]};
  }

  function enClase(o, L, a, tn){
    const B = bloqueFormulas(L, a, tn);
    if (o.desarrollo && B && !/\$[^$\n]+\$/.test(o.desarrollo)){
      const D = lineas(o.desarrollo);
      let k = D.findIndex(l => /sistematiza/i.test(l));
      if (k < 0) k = D.findIndex(l => /^\s*-\s*(Resuelven|Preguntas para orientar)/i.test(l)) - 1;
      if (k < 0) k = D.length - 1;
      const extra = [...B.txt];
      if (L.some(x => x.id === "cine") && a !== "7") extra.push("- Con «Graficar funciones» de Lapacho se proyectan los gráficos de posición en función del tiempo de un MRU y de un MRUV: se lee la velocidad como la pendiente de la recta y se compara con lo que anticiparon.");
      if (L.some(x => x.id === "din")) extra.push("- Con «Simulaciones de física» de Lapacho (plano inclinado, caída libre, tiro oblicuo o péndulo) se cambia una variable por vez; antes de cada prueba anticipan el resultado con la fórmula y después lo comparan con lo que muestra la simulación.");
      if (L.some(x => x.id === "emec" || x.id === "ener")) extra.push("- Con «Simulaciones de física» de Lapacho (montaña rusa) anticipan si el carro pasa la loma y miran cómo la energía potencial se transforma en cinética; después suman el rozamiento, buscan desde qué altura hay que largarlo para que pase y explican adónde fue la energía.");
      if (L.some(x => x.id === "moderna")) extra.push("- Con «Simulaciones de física» de Lapacho (efecto fotoeléctrico) iluminan un metal con luz roja muy intensa y con luz violeta débil: anticipan en qué caso salen electrones, lo comprueban y buscan la longitud de onda en la que empiezan a salir.");
      if (L.some(x => x.id === "relat")) extra.push("- Con «Simulaciones de física» de Lapacho (reloj de luz) comparan el camino de la luz en un reloj quieto y en uno que viaja; anticipan cuántos golpes marca cada uno y calculan cuánto se estira el tiempo a 0,5, 0,8 y 0,95 veces la velocidad de la luz.");
      if (L.some(x => x.id === "elec")) extra.push("- Con «Simulaciones de física» de Lapacho (circuito) conectan dos lámparas en serie y después en paralelo: antes de cerrar el interruptor anticipan cuál va a brillar más y calculan la corriente con la ley de Ohm.");
      if (L.some(x => x.id === "ondas")) extra.push("- Con «Simulaciones de física» de Lapacho (ondas) cambian la frecuencia y anticipan qué pasa con la longitud de onda y con la velocidad; después lo comparan con λ = v / f.");
      if (L.some(x => x.id === "optica")) extra.push("- Con «Simulaciones de física» de Lapacho (luz) hacen pasar un rayo del aire al agua y calculan el ángulo con la ley de Snell; después lo mandan del agua al aire y buscan desde qué ángulo la luz ya no sale.");
      if (L.some(x => x.id === "fluidos")) extra.push("- Con «Simulaciones de física» de Lapacho (flotación) anticipan si cada cuerpo flota o se hunde comparando densidades, lo sueltan y comparan el peso con el empuje; prueban la misma papa en agua y en agua con mucha sal.");
      if (L.some(x => x.id === "calor")) extra.push(a === "7" ? "- Con «Simulaciones de física» de Lapacho (equilibrio térmico) ponen en contacto agua fría y agua caliente: anticipan a qué temperatura van a quedar, miran hacia dónde pasa el calor y comparan con lo que habían pensado." : "- Con «Simulaciones de física» de Lapacho (equilibrio térmico) anticipan a qué temperatura quedan el agua fría y un trozo de hierro caliente de la misma masa, y lo comprueban con Q = m · c · ΔT; en «Calentar agua» buscan en qué momentos entra calor y la temperatura no sube.");
      if (L.some(x => x.id === "emag")) extra.push("- Con «Simulaciones de física» de Lapacho (imán y bobina) anticipan qué marca el medidor con el imán quieto adentro de la bobina y con el imán en movimiento; después cambian la rapidez, el polo y la cantidad de vueltas, de a una por vez, y lo comparan con la ley de Faraday.");
      if (L.some(x => x.id === "nuclear")) extra.push("- Con «Simulaciones de física» de Lapacho (semidesintegración) anticipan cuántos núcleos quedan después de dos períodos, lo comprueban y repiten la prueba: comparan qué cambia y qué se mantiene cada vez.");
      if (L.some(x => x.id === "astro")) extra.push("- Con «Simulaciones de física» de Lapacho (órbitas) anticipan si un planeta más lejano va más rápido o más lento que la Tierra, comparan Mercurio, Marte y Júpiter, y con el cometa Encke miran cómo cambia la velocidad al acercarse al Sol.");
      L.forEach(x => { if (x.de && x.sim) extra.push(x.sim); });
      D.splice(k + 1, 0, ...extra);
      o.desarrollo = D.join("\n");
    }
    /* experiencia genérica → concreta */
    const exp = L.map(x => x.exp).find(Boolean);
    if (exp && o.desarrollo) o.desarrollo = lineas(o.desarrollo).map(l => /experiencia sencilla con materiales del aula/i.test(l) ? `- ${exp}.` : l).join("\n");
    /* situación breve de aplicación → problema concreto */
    const p = L.map(x => val(x.p, a, tn)).find(Boolean);
    if (p && o.cierre && !/«[^»]{40,}»/.test(lineas(o.cierre).filter(l => /resuelve/i.test(l)).join(" "))){
      const C = lineas(o.cierre), nuevo = `- Cada estudiante resuelve de manera individual (datos, incógnita, fórmula, cuenta con unidades y respuesta): «${p}»`;
      const k = C.findIndex(l => /resuelve de manera individual una situaci[oó]n breve/i.test(l));
      if (k >= 0) C[k] = nuevo; else C.splice(Math.max(0, C.length - 1), 0, nuevo);
      o.cierre = C.join("\n");
    }
  }

  function enSecuencia(o, L, a, tn){
    /* las fórmulas y un problema con números van juntos en la clase 2, donde se sistematiza el concepto */
    const B = bloqueFormulas(L, a, tn), p = L.map(x => val(x.p, a, tn)).find(Boolean);
    if (typeof o.sc2_a !== "string" || !o.sc2_a || /\$[^$\n]+\$/.test(o.sc2_a)) return;
    const S = lineas(o.sc2_a);
    let k = S.findIndex(l => /^\s*-\s*Sistematizaci/i.test(l));
    if (k < 0) k = S.findIndex(l => /^Cierre/i.test(l)) - 1;
    if (k < 0) return;
    const extra = B ? [...B.txt] : [];
    if (p) extra.push(`- Problema de aplicación, primero individual y después en parejas: «${p}»`);
    S.splice(k + 1, 0, ...extra);
    o.sc2_a = S.join("\n");
  }

  /* disparador que no era del tema: se cambia en todos los campos donde aparece (inicio, secuencia, fundamentación) */
  const PREG = {
    astro: "Si miramos el cielo de noche, ¿estamos viendo las estrellas como son hoy o como eran hace años?",
    calor: "¿Por qué el metal de un banco se siente más frío que la madera, si los dos están en el mismo patio?",
    optica: "¿Por qué el cielo es celeste al mediodía y anaranjado al atardecer?",
    fluidos: "¿Por qué se nos tapan los oídos cuando subimos a los valles?",
    elec: "¿Por qué si se quema una lámpara de la casa las demás siguen prendidas?",
    emag: "¿Cómo se carga un celular apoyado sobre una base, sin enchufarle ningún cable?",
    ondas: "¿Por qué escuchamos a alguien que habla del otro lado de la puerta, aunque no lo veamos?",
    din: "¿Por qué cuando el colectivo frena de golpe los pasajeros se van hacia adelante?",
    cine: "¿Qué dato falta si alguien dice que un auto va a 60 km/h y queremos saber a dónde llega?",
    emec: "¿De dónde sale la energía con la que baja un skate por una rampa, y a dónde va cuando se detiene?",
    ener: "¿A dónde va la energía de la comida, de la nafta o de la batería cuando se «gasta»?",
    moderna: "¿Por qué una luz violeta muy débil puede arrancar electrones de un metal y una roja muy fuerte no?",
    nuclear: "¿Cómo se sabe la edad de un hueso o de una momia sin que nadie la haya anotado?",
    relat: "¿Por qué los relojes de los satélites del GPS se tienen que corregir todos los días?"
  };
  function cambiarDisparador(o, L, tn){
    const x = L.find(y => y.ctx && (!y.soloCtx || y.soloCtx.test(tn)));
    const fuente = [o.sc1_a, o.fundsec].filter(s => typeof s === "string").join("\n");
    const m = /se muestra (.+?) y se pregunta «(.+?)»/.exec(fuente);
    if (!x){
      /* tema sin disparador propio: al menos la pregunta deja de ser «¿Qué ven en esta imagen que tenga que ver con…?» */
      const g = m && /^¿Qué ven en esta imagen/.test(m[2]) && L.map(y => val(y.g, "", tn) || PREG[y.id]).find(Boolean);
      if (g) for (const k in o) if (typeof o[k] === "string") o[k] = o[k].split(m[2]).join(g);
      return false;
    }
    if (!m || m[2] === x.ctx.q) return false;
    const vieja = {ver: m[1], q: m[2]};
    const c = /presentes en (.+?), donde/.exec(o.fundepi || "");
    for (const k in o){
      if (typeof o[k] !== "string" || !o[k]) continue;
      let s = o[k].split(vieja.ver).join(x.ctx.ver).split(vieja.q).join(x.ctx.q);
      if (c && x.ctx.cts) s = s.split(c[1]).join(x.ctx.cts);
      o[k] = s;
    }
    /* los disparadores genéricos («un lugar conocido de la zona donde aparezca…») no tenían el «presentes en» */
    if (!c && x.ctx.cts && typeof o.fundepi === "string" && o.fundepi && !o.fundepi.includes(x.ctx.cts)){
      o.fundepi = o.fundepi.replace(/\s*$/, "") + `\nEstos saberes están presentes en ${x.ctx.cts}, donde los fenómenos físicos se cruzan con decisiones de diseño, económicas y humanas: una relación entre ciencia, tecnología y sociedad que la física ayuda a comprender pero no agota.`;
    }
    return true;
  }

  /* simulaciones de la secuencia que no eran del tema («fusión» se confundía con el cambio de estado, etc.) */
  const SIM = [
    {t: /^calor y temperatura$/, de: "Presión del fluido y flujo", a: "Formas y cambios de energía", url: "https://phet.colorado.edu/es/simulations/energy-forms-and-changes"},
    {t: /^electromagnetismo$/, de: "Energía en la pista de patinaje: intro", a: "Ley de Faraday", url: "https://phet.colorado.edu/es/simulations/faradays-law"},
    {t: /fisica nuclear/, de: "Estados de la materia", a: "Construye un núcleo", url: "https://phet.colorado.edu/es/simulations/build-a-nucleus"},
    {t: /fisica moderna/, de: "Onda en una cuerda", linea: "Experiencia: se tapa de a poco la celda de una calculadora solar y se la ilumina con una linterna a través de papel celofán rojo, verde y azul, para ver con qué color deja de funcionar. Antes, cada grupo anota qué espera que pase; después lo compara con lo observado", mat: "Calculadora solar, linterna y papel celofán de colores"},
    {t: /energia y sociedad/, de: "Energía en la pista de patinaje: intro", linea: "Lectura de datos: con el gráfico de la generación eléctrica argentina por fuente del último informe anual de CAMMESA, calculan qué parte viene de fuentes renovables y la comparan con lo que anticiparon", mat: "Gráfico de la generación eléctrica argentina por fuente (CAMMESA), impreso o proyectado"}
  ];
  function arreglarSim(o, tn){
    const x = SIM.find(y => y.t.test(tn));
    if (!x) return;
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const mu = new RegExp(`«${esc(x.de)}» \\(PhET, Universidad de Colorado\\): (https?:\\/\\/[^\\s;]+)`);
    let url = ""; for (const k in o){ const m = typeof o[k] === "string" && mu.exec(o[k]); if (m){ url = m[1].replace(/[.,]$/, ""); break; } }
    for (const k in o){
      if (typeof o[k] !== "string" || !o[k].includes(x.de)) continue;
      if (x.a){
        let s = o[k].split(`«${x.de}»`).join(`«${x.a}»`).split(`Colorado. ${x.de}. Disponible`).join(`Colorado. ${x.a}. Disponible`);
        if (url) s = s.split(url).join(x.url);
        o[k] = s;
      } else {
        o[k] = lineas(o[k]).map(l => {
          if (new RegExp(`^\\s*-\\s*Simulación «${esc(x.de)}»`).test(l)) return `- ${x.linea}.`;
          if (/^\s*-\s*PhET, Universidad de Colorado\./.test(l) && l.includes(x.de)) return null;
          if (/^Recursos:/.test(l) || /^\s*-\s*Simulación «/.test(l)) return l.replace(new RegExp(`Simulación «${esc(x.de)}» \\(PhET, Universidad de Colorado\\)(: https?:\\/\\/[^\\s;]+)?`), x.mat);
          return l;
        }).filter(l => l !== null).join("\n");
      }
    }
  }

  const MED = {
    cine: ["cinta métrica", "cronómetro del celular", "tizas para marcar las distancias en el patio"],
    din: ["dinamómetro (o una banda elástica calibrada con pesas conocidas)", "balanza de cocina", "cinta métrica"],
    emec: ["balanza de cocina", "cinta métrica", "cronómetro del celular"],
    calor: ["termómetro de cocina o de laboratorio", "balanza de cocina", "vaso medidor"],
    ener: ["medidor de consumo enchufable (o las etiquetas de potencia de los aparatos)", "cronómetro", "termómetro de cocina"],
    soc: ["medidor de consumo enchufable (o las etiquetas de potencia de los aparatos)", "factura de luz sin datos personales"],
    elec: ["tester (multímetro)", "pilas", "cables con cocodrilos", "lamparitas con portalámparas"],
    emag: ["brújula", "imanes", "alambre de cobre esmaltado", "pila", "tester (multímetro)"],
    ondas: ["aplicación del celular que mide frecuencia y decibeles", "resorte largo (tipo slinky)", "cinta métrica"],
    optica: ["transportador", "linterna", "espejo plano", "vaso con agua"],
    fluidos: ["balanza de cocina", "vaso medidor", "jeringas", "dinamómetro"],
    moderna: ["CD o espectroscopio casero de cartón", "lámparas o linternas LED de distintos colores"],
    astro: ["aplicación de planetario para el celular (por ejemplo, Stellarium)", "transportador", "linterna"]
  };
  function recursos(o, L){
    if (typeof o.recursos !== "string") return;
    let R = lineas(o.recursos).filter(l => l.trim());
    /* la experiencia concreta lleva sus materiales; un experimento mental no usa instrumentos de medición */
    const mat = L.map(x => x.mat).find(Boolean);
    if (mat){
      R = R.map(l => /^-\s*Materiales para la experiencia\s*$/i.test(l) ? "- " + mat : l);
      if (!R.some(l => l.includes(mat))) R.push("- " + mat);
      if (L.some(x => x.id === "relat")) R = R.filter(l => !/^-\s*Instrumentos de medici[oó]n\s*$/i.test(l));
    }
    /* «Instrumentos de medición» → cuáles, según el tema */
    const med = [];
    L.forEach(x => (MED[x.id] || []).forEach(m => { if (!med.includes(m) && med.length < 6) med.push(m); }));
    if (med.length){
      const txt = "- Instrumentos y materiales: " + (med.length > 1 ? med.slice(0, -1).join(", ") + " y " + med[med.length - 1] : med[0]);
      R = R.map(l => /^-\s*Instrumentos de medici[oó]n\s*$/i.test(l) ? txt : l);
      /* en el proyecto de un tema puntual los materiales ya son esos: que no salgan dos veces */
      if (L[0].proy && R.some(l => l === "- " + L[0].proy.mat)) R = R.filter(l => l !== txt);
    } else if (L.every(x => x.id === "nuclear" || x.id === "relat")) R = R.filter(l => !/^-\s*Instrumentos de medici[oó]n\s*$/i.test(l));
    const hs = [];
    L.forEach(x => (x.h || []).forEach(h => { if (!hs.includes(h)) hs.push(h); }));
    for (const h of hs){
      const t = HERR[h]; if (!t) continue;
      const clave = t.slice(0, t.indexOf("»") + 1);
      if (!R.some(l => l.includes(clave))) R.push("- " + t);
    }
    o.recursos = R.join("\n");
  }

  /* ficha del estudiante: problemas del tema (la página daba los de dinámica en Fluidos, Física moderna, nuclear y relatividad) */
  const FICHA = {
    fluidos: [
      "Un buzo baja a 10 m de profundidad en el dique El Cadillal. ¿Cuánta presión le agrega el agua? (densidad del agua: 1000 kg/m³; g = 9,8 m/s²) ¿Cuántas veces es la presión atmosférica, de unos 101 300 Pa?",
      "Un bloque de madera de 0,001 m³ flota en el agua con la mitad de su volumen sumergido. ¿Qué empuje recibe? (densidad del agua: 1000 kg/m³; g = 9,8 m/s²) ¿Cuánto pesa el bloque?"
    ],
    moderna: [
      "Un fotón de luz roja tiene una frecuencia de 4,6 · 10¹⁴ Hz. ¿Qué energía tiene? (h = 6,63 · 10⁻³⁴ J·s)",
      "Para arrancar un electrón de un metal hacen falta 3,6 · 10⁻¹⁹ J. ¿Lo arranca un fotón de luz roja, de 3 · 10⁻¹⁹ J? ¿Y uno de luz violeta, de 5 · 10⁻¹⁹ J? Explicá qué pasa en cada caso."
    ],
    nuclear: [
      "El yodo-131, que se usa en medicina nuclear, tiene un período de semidesintegración de 8 días. Si un hospital recibe una muestra con una actividad de 800 MBq (los becquerel, Bq, cuentan cuántos núcleos se desintegran por segundo), ¿qué actividad queda a los 8, a los 16 y a los 24 días?",
      "Un núcleo de uranio-235 tiene 92 protones. ¿Cuántos neutrones tiene? ¿En qué se diferencia del uranio-238?"
    ],
    relat: [
      "Un muón vive 2,2 microsegundos en reposo. Si viaja a 0,99 veces la velocidad de la luz (factor γ ≈ 7,1), ¿cuánto dura su vida para quien lo mide desde la Tierra?",
      "¿Cuánta energía equivale a la masa de una moneda de 5 g? (c = 3 · 10⁸ m/s) Compará el resultado con lo que consume en un año una casa que gasta 3600 kWh (1 kWh = 3,6 · 10⁶ J)."
    ],
    soc: [
      "Una familia cambia 8 lámparas de 60 W por lámparas LED de 9 W, que quedan prendidas 5 horas por día. ¿Cuántos kWh ahorra en un mes de 30 días?",
      "Una heladera vieja consume 1,5 kWh por día y una nueva de clase A, 0,8 kWh. ¿Cuántos kWh por año ahorra el cambio? Si el kWh cuesta 150 pesos, ¿cuánto dinero es?"
    ]
  };
  const PRE_R = "Resolvé (datos, incógnita, planteo y resultado con unidades): ";
  function enFicha(o, L, a, tn){
    if (typeof o.ficha !== "string" || !o.ficha) return;
    let F = lineas(o.ficha), visto = false;
    /* «Explicá con tus palabras…» repetido (Trabajo, energía mecánica y potencia) */
    F = F.filter(l => { if (/^Explicá con tus palabras en qué consist/.test(l)){ if (visto) return false; visto = true; } return true; });
    const g = L.map(x => val(x.g, a, tn)).find(Boolean);
    F = F.map(l => g && /^Observá la situación sobre .+ que presenta tu docente y respondé: ¿qué creés que ocurre\? ¿Por qué\?$/.test(l)
      ? `Respondé antes de la actividad: «${g}» Explicá por qué lo pensás.`
      : l.replace("en qué consisten la energía y la sociedad", "qué relación hay entre la energía y la sociedad"));
    const nuevos = L.map(x => FICHA[x.id]).find(Boolean);
    if (nuevos){
      let i = 0;
      F = F.map(l => l.startsWith(PRE_R) ? (i < nuevos.length ? PRE_R + nuevos[i++] : null) : l).filter(l => l !== null);
    }
    /* una consigna sin números no se «resuelve con unidades» */
    F = F.map(l => l.startsWith(PRE_R) && !/\d/.test(l.slice(PRE_R.length)) ? l.slice(PRE_R.length) : l);
    o.ficha = F.join("\n");
    enFicha2(o, L, a, tn);
  }

  /* Ficha del estudiante (desde la versión 173): problemas que faltaban, una pregunta de concepto del tema
     en lugar de «Explicá… en qué consiste…» y una situación cercana en lugar de «Justificá… cerca de tu casa». */
  const FICHA2 = {
    calor: (a, tn) => a === "7" ? [
      "Un vaso con agua a 80 °C queda sobre la mesa de una cocina que está a 25 °C. ¿Hasta qué temperatura baja el agua? ¿Cuántos grados bajó? ¿Hacia dónde pasó el calor?",
      "El termómetro marca 12 °C a la mañana y 31 °C a la tarde en San Miguel de Tucumán. ¿Cuántos grados subió la temperatura? Si a la noche baja 9 °C, ¿qué temperatura marca?"
    ] : a === "9" ? ["¿Cuánto calor hay que darle a 500 g de agua para calentarla de 20 °C a 80 °C? Calor específico del agua: 1 cal/(g·°C)."] : null,
    emec: (a, tn) => /trabajo|potencia/.test(tn) ? null : [
      "Se suelta un carrito de 4 kg desde 5 m de altura por una rampa sin rozamiento. Usá g = 10 m/s². ¿Cuánta energía potencial tiene arriba? ¿Con qué velocidad llega abajo?",
      "Una pelota de 0,5 kg sale pateada a 20 m/s. ¿Qué energía cinética tiene? Si saliera a la mitad de esa velocidad, ¿tendría la mitad de energía? Hacé la cuenta."
    ],
    ener: () => [
      "Una lámpara LED de 10 W entrega 4 J de luz por segundo. ¿Cuánta energía se transforma en calor por segundo? ¿Cuál es su rendimiento?",
      "Un carrito de 4 kg se suelta desde 5 m de altura (g = 10 m/s²) y llega abajo a 8 m/s. ¿Cuánta energía potencial tenía arriba? ¿Cuánta energía cinética tiene abajo? ¿Cuánta se transformó en calor por el rozamiento?"
    ]
  };
  const CONC = {
    cine: a => a === "7" ? "Explicá con tus palabras la diferencia entre la distancia recorrida y el desplazamiento, con el ejemplo de tu camino a la escuela."
      : "Explicá con tus palabras la diferencia entre velocidad y aceleración. ¿Puede un auto ir rápido y no tener aceleración? Da un ejemplo.",
    din: () => "Explicá con tus palabras por qué un objeto que se mueve puede seguir moviéndose aunque nadie lo empuje. Da un ejemplo de la calle o de un deporte.",
    emec: (a, tn) => /trabajo|potencia/.test(tn) ? "Explicá con tus palabras la diferencia entre trabajo y potencia, con el ejemplo de alguien que sube una escalera."
      : "Explicá con tus palabras cómo se transforma la energía de una pelota que cae, desde que la soltás hasta que toca el piso.",
    calor: () => "Explicá con tus palabras la diferencia entre calor y temperatura, con un ejemplo de la cocina o del mate.",
    ener: () => "Explicá con tus palabras qué quiere decir que la energía se conserva pero se degrada, con el ejemplo de un celular que se calienta mientras carga.",
    soc: () => "Explicá con tus palabras la diferencia entre una fuente de energía renovable y una no renovable, con un ejemplo de cada una que se use en Argentina.",
    elec: () => "Explicá con tus palabras la diferencia entre tensión, corriente y resistencia, comparándolas con el agua que circula por una manguera.",
    emag: () => "Explicá con tus palabras cómo se puede producir electricidad con un imán y una bobina, y dónde se usa.",
    ondas: () => "Explicá con tus palabras qué transporta una onda y qué no transporta, con el ejemplo de la ola que hace la hinchada en la cancha.",
    optica: () => "Explicá con tus palabras la diferencia entre la reflexión y la refracción de la luz, con un ejemplo de cada una.",
    fluidos: () => "Explicá con tus palabras por qué un barco de acero flota y una piedra chica se hunde.",
    moderna: () => "Explicá con tus palabras por qué decimos que la luz se comporta a veces como onda y a veces como partícula.",
    nuclear: () => "Explicá con tus palabras la diferencia entre la fisión y la fusión nuclear, y dónde ocurre cada una.",
    relat: () => "Explicá con tus palabras por qué el tiempo no pasa igual para todos según cómo se muevan, y por qué no lo notamos en la vida diaria.",
    astro: () => "Explicá con tus palabras la diferencia entre una estrella, un planeta y una galaxia, con un ejemplo de cada uno."
  };
  const CERCA = {
    cine: "En la puerta de la escuela el límite de velocidad es de 20 km/h. ¿Por qué creés que es tan bajo? Usá lo que aprendiste sobre la distancia que recorre un auto mientras el conductor reacciona.",
    din: "¿Por qué cuesta más empujar un auto que una moto para que arranquen? Explicalo con lo que aprendiste sobre la masa y la fuerza.",
    emec: (a, tn) => /trabajo|potencia/.test(tn) ? "Para llegar al quinto piso de un edificio podés usar el ascensor o la escalera. ¿Cambia el trabajo que se hace contra tu peso? ¿Y la potencia, si el ascensor tarda menos?" : "En la plaza hay un tobogán de 2 m de alto. ¿Por qué al bajar no llegás tan rápido como da la cuenta sin rozamiento? ¿Adónde va esa energía?",
    calor: "¿Por qué el termo mantiene caliente el agua del mate, y por qué las casas con techo de chapa son tan calurosas en verano?",
    ener: "Mirá la etiqueta de eficiencia energética de una heladera o un aire acondicionado. ¿Qué letra tiene y qué quiere decir?",
    soc: "¿Qué cambio podrían hacer tu familia o la escuela para gastar menos energía sin perder comodidad? Calculá cuánto se ahorraría.",
    elec: "¿Por qué no conviene enchufar muchos aparatos en una misma zapatilla? Explicalo con lo que aprendiste sobre la corriente.",
    emag: "¿Cómo carga un celular con un cargador inalámbrico, sin cable? Explicalo con lo que aprendiste sobre la inducción.",
    ondas: "¿Por qué escuchar música muy fuerte con auriculares daña el oído? ¿Qué podés hacer para cuidarlo?",
    optica: "¿Por qué el fondo de una pileta parece menos profundo de lo que es? ¿Qué cuidado hay que tener antes de tirarse?",
    fluidos: "¿Por qué se tapan los oídos al subir en auto a Tafí del Valle o al bajar al fondo de una pileta honda?",
    moderna: "¿Por qué hay que usar protector solar aunque el día esté nublado? Explicalo con lo que aprendiste sobre la energía de los fotones.",
    nuclear: "¿Qué estudios médicos usan sustancias radiactivas, y por qué no son peligrosos si se usan bien?",
    relat: "Si viajaras en una nave muy rápida y volvieras a la Tierra después de unos años, ¿encontrarías a tus amigos con la misma edad que vos? Explicá por qué.",
    astro: "¿Por qué la Luna cambia de forma a lo largo del mes? Mirala tres noches distintas y dibujá cómo la ves."
  };
  function enFicha2(o, L, a, tn){
    if (typeof o.ficha !== "string" || !o.ficha || !L.length) return;
    let F = lineas(o.ficha);
    /* problemas: con un tema, los dos del tema; con dos temas, uno de cada uno */
    const slots = L.length > 1 ? L.map(x => { const v = FICHA2[x.id] && FICHA2[x.id](a, tn); return v ? v[0] : null; })
      : ((FICHA2[L[0].id] && FICHA2[L[0].id](a, tn)) || []);
    if (slots.some(Boolean)){
      let i = 0;
      F = F.map(l => { if (!l.startsWith(PRE_R)) return l; const n = slots[i++]; return n ? PRE_R + n : l; });
    }
    /* temas puntuales: los dos problemas van siempre, aunque la página haya puesto otra consigna */
    if (L.length === 1 && L[0].de && slots[1] && !F.some(l => l.includes(slots[1]))){
      const j = F.findIndex(l => /^Medí tres veces el largo de tu banco/.test(l));
      if (j >= 0 && L[0].id !== "medir") F[j] = PRE_R + slots[1];
      else { let u = -1; F.forEach((l, i) => { if (l.startsWith(PRE_R)) u = i; }); if (u >= 0) F.splice(u + 1, 0, PRE_R + slots[1]); }
    }
    const conc = L.map(x => CONC[x.id] && CONC[x.id](a, tn)).filter(Boolean);
    const k = F.findIndex(l => /^Explicá con tus palabras (en qué consist|qué relación hay entre)/.test(l));
    if (k >= 0 && conc.length) F.splice(k, 1, ...conc);
    const c = L.map(x => typeof CERCA[x.id] === "function" ? CERCA[x.id](a, tn) : CERCA[x.id]).find(Boolean);
    if (c) F = F.map(l => /^Justificá con tus palabras por qué conocer .+ sirve para entender algo que pasa cerca de tu casa o de la escuela\.$/.test(l) ? c : l);
    /* cierre (desde la versión 196): en lugar de «Escribí dos cosas que aprendiste hoy…», igual en todos los
       temas, una idea previa frecuente del tema para revisar con lo trabajado (la clave trae por qué no es cierta) */
    const idea = L.map(x => (val(IDEAS[x.id], a, tn) || [])[0]).find(Boolean);
    if (idea) F = F.map(l => /^Escribí dos cosas que aprendiste hoy y una pregunta que te quedó\.?$/.test(l)
      ? `Antes de irte, respondé: ¿Es cierto que ${idea}? Justificá con lo que trabajaste hoy y anotá una pregunta que te haya quedado.` : l);
    o.ficha = F.join("\n");
  }

  /* «el docente presenta un ejemplo cotidiano de…» → una situación concreta para anticipar */
  const ANT = {
    "desplazamiento": "una persona da 10 pasos hacia la puerta y vuelve 4 hacia atrás: ¿cuánto caminó y a qué distancia quedó del lugar donde empezó?",
    "velocidad": "dos autos van de San Miguel de Tucumán a Famaillá, unos 35 km: uno tarda 30 minutos y el otro 45. ¿Cuál fue más rápido y cuánto más?",
    "formas de energia": "un celular se enchufa para cargarlo y después se usa para escuchar música con el brillo al máximo: ¿qué formas de energía aparecen desde el enchufe hasta la pantalla y el parlante?",
    "energia": "una lámpara LED y una incandescente iluminan parecido, pero la incandescente quema al tocarla: ¿adónde va la energía que no se convierte en luz?",
    "fenomenos acusticos": "la misma voz suena distinta en un aula vacía que en una llena, y en un tinglado se escucha eco: ¿por qué?",
    "reflexion": "de noche, con la luz del aula prendida, la ventana funciona como un espejo, y de día casi no: ¿por qué?",
    "corriente": "el caloventor lleva un cable mucho más grueso que el cargador del celular, aunque los dos se enchufan en el mismo tomacorriente: ¿por qué?",
    "efecto fotoelectrico": "el sol del mediodía quema la piel en poco tiempo y una lámpara muy potente no, aunque ilumine mucho: ¿qué tiene de distinto esa luz?",
    "fision": "si un núcleo de uranio se parte en dos, ¿la masa de los dos pedazos suma lo mismo que el núcleo entero? ¿De dónde sale la energía?",
    "nociones basicas": "si vas en un colectivo a 60 km/h y caminás hacia adelante a 5 km/h, ¿a qué velocidad te ve pasar alguien parado en la vereda? ¿Pasa lo mismo con la luz de una linterna prendida dentro del colectivo?",
    "estrellas": "las estrellas titilan y los planetas no, y en invierno se ven constelaciones distintas que en verano: ¿por qué?",
    "matriz energetica argentina": "si mañana se apagaran todas las centrales que funcionan con gas, ¿qué parte de las casas del país se quedaría sin luz?",
    "energias renovables": "un día nublado y sin viento, ¿de dónde saldría la electricidad si toda viniera de paneles solares y molinos?"
  };
  function enAnticipar(o){
    const re = /^(\s*-\s*Situación para anticipar: )el docente presenta un ejemplo cotidiano (?:del|de la|de los|de las) (.+?) y cada estudiante escribe qué cree que va a pasar y por qué, antes de discutirlo en grupo\.$/;
    for (const k in o){
      if (!/^sc\d+_a$/.test(k) || typeof o[k] !== "string") continue;
      o[k] = lineas(o[k]).map(l => {
        const m = re.exec(l), s = m && ANT[norm(m[2])];
        return s ? `${m[1]}«${s.charAt(0).toUpperCase()}${s.slice(1)}» Cada estudiante escribe su respuesta y la justifica antes de discutirla en grupo.` : l;
      }).join("\n");
    }
  }

  /* evaluación: plantear el problema es parte de lo que se evalúa cuando el tema tiene fórmulas */
  function enEvaluacion(o, L, a, tn){
    if (!L.some(x => (val(x.f, a, tn) || []).length)) return;
    const CRIT = "Plantea los problemas: anota los datos y la incógnita, elige la fórmula adecuada y hace la cuenta con unidades.";
    if (typeof o.criterios === "string" && o.criterios && !o.criterios.includes("Plantea los problemas")){
      const C = lineas(o.criterios), k = C.findIndex(l => /Expresa los resultados con las unidades/.test(l));
      C.splice(k >= 0 ? k + 1 : C.length, 0, "- " + CRIT);
      o.criterios = C.join("\n");
    }
    if (typeof o.rubrica === "string" && /^Criterio \|/.test(o.rubrica) && !o.rubrica.includes("Plantea los problemas")){
      const R = lineas(o.rubrica), k = R.findIndex(l => /^Expresa los resultados con las unidades/.test(l));
      R.splice(k >= 0 ? k + 1 : R.length, 0, "Plantea los problemas con datos, incógnita, fórmula y unidades | Anota datos e incógnita, elige la fórmula, despeja antes de reemplazar y controla si el resultado es razonable | Elige la fórmula adecuada y hace la cuenta con unidades | Elige la fórmula pero se equivoca al despejar o con las unidades | Opera con los números sin plantear el problema");
      o.rubrica = R.join("\n");
    }
  }

  /* Rúbrica y criterios: una fila por tema con la idea central y sus cuatro niveles (desde la versión 174) */
  const RUB = {
    cine: a => a === "7"
      ? ["Distingue la distancia recorrida del desplazamiento y calcula la rapidez media", "Los distingue en recorridos nuevos, calcula la rapidez con unidades y pasa de km/h a m/s", "Los distingue y calcula la rapidez media con unidades", "Los confunde en algunos recorridos o calcula sin unidades", "Todavía usa distancia y desplazamiento como lo mismo"]
      : ["Distingue velocidad de aceleración y lee gráficos de posición en función del tiempo", "Las distingue, lee la velocidad como la pendiente del gráfico y explica casos como ir rápido sin acelerar", "Las distingue y reconoce en un gráfico si el movimiento es uniforme o variado", "Las confunde en algunos casos o lee el gráfico como si fuera el camino recorrido", "Todavía usa velocidad y aceleración como sinónimos"],
    din: () => ["Relaciona fuerza, masa y aceleración (inercia y segunda ley de Newton)", "Explica con la inercia por qué algo sigue moviéndose sin que lo empujen y usa F = m · a en casos nuevos", "Usa F = m · a con unidades y reconoce que sin fuerza neta la velocidad no cambia", "Aplica la fórmula pero sigue pensando que para moverse siempre hace falta una fuerza", "Todavía piensa que todo movimiento necesita una fuerza"],
    emec: (a, tn) => /trabajo|potencia/.test(tn)
      ? ["Distingue trabajo, energía y potencia", "Los distingue, calcula cada uno con su unidad y explica por qué subir rápido o lento cambia la potencia y no el trabajo", "Calcula trabajo y potencia con sus unidades", "Calcula con errores de unidades o confunde trabajo con potencia", "Todavía usa trabajo, energía y potencia como lo mismo"]
      : ["Explica las transformaciones de la energía mecánica y su conservación", "Sigue la energía en cada punto del recorrido, la calcula y explica adónde va la que se pierde por rozamiento", "Calcula la energía cinética y la potencial y reconoce que sin rozamiento la total se mantiene", "Calcula una de las energías pero no las relaciona entre sí", "Todavía habla de energía que «se gasta» o «se crea»"],
    calor: () => ["Distingue calor de temperatura", "Los distingue, explica hacia dónde pasa el calor y lo aplica a casos nuevos, como el termo o el techo de chapa", "Los distingue y explica que el calor pasa del cuerpo más caliente al más frío", "Los distingue con ayuda o los confunde en algunos casos", "Todavía usa calor y temperatura como sinónimos"],
    ener: () => ["Explica la conservación y la degradación de la energía y calcula rendimientos", "Arma la cadena de transformaciones, calcula el rendimiento y explica por qué la energía se conserva pero se degrada", "Calcula el rendimiento y reconoce la energía que se disipa como calor", "Reconoce las transformaciones pero no calcula el rendimiento", "Todavía piensa que la energía se gasta y desaparece"],
    soc: () => ["Compara fuentes de energía con datos y argumentos", "Compara fuentes con datos de energía, costo e impacto ambiental, y propone medidas de ahorro con cálculos", "Distingue las fuentes renovables de las no renovables y calcula un ahorro en kWh", "Clasifica las fuentes pero no usa datos para compararlas", "Todavía opina sin distinguir las fuentes ni usar datos"],
    elec: () => ["Relaciona tensión, corriente y resistencia en un circuito", "Usa la ley de Ohm en serie y en paralelo, mide con el tester y explica por qué se recalienta una zapatilla sobrecargada", "Usa V = I · R con unidades y arma un circuito que funciona", "Arma circuitos con ayuda o confunde tensión con corriente", "Todavía no distingue tensión, corriente y resistencia"],
    emag: () => ["Explica la inducción electromagnética", "Explica que la tensión aparece solo mientras cambia el campo en la bobina y lo aplica a generadores, transformadores y cargadores inalámbricos", "Reconoce que mover un imán cerca de una bobina produce corriente y usa la relación del transformador", "Describe lo observado sin relacionarlo con el cambio del campo", "Todavía no relaciona el magnetismo con la corriente eléctrica"],
    ondas: () => ["Explica qué transporta una onda y relaciona velocidad, frecuencia y longitud de onda", "Explica que la onda transporta energía y no materia, usa v = λ · f y lo aplica al sonido y al cuidado del oído", "Usa v = λ · f con unidades y reconoce que la onda no lleva materia", "Calcula con la fórmula pero cree que la onda arrastra el medio", "Todavía no distingue las características de una onda"],
    optica: () => ["Explica la reflexión y la refracción de la luz", "Dibuja la marcha de los rayos con la normal, mide los ángulos y explica fenómenos como la pileta que parece menos profunda", "Distingue reflexión de refracción y dibuja los rayos con la normal", "Las distingue con ayuda o mide los ángulos desde la superficie", "Todavía confunde reflexión y refracción"],
    fluidos: () => ["Explica la presión en los líquidos y la flotación", "Calcula la presión con la profundidad, explica la flotación con el empuje y lo aplica a casos nuevos", "Calcula la presión y el empuje con sus unidades", "Calcula pero sigue pensando que flota lo liviano y se hunde lo pesado", "Todavía no relaciona la presión con la profundidad"],
    moderna: () => ["Explica la luz como fotones y el efecto fotoeléctrico", "Calcula la energía de un fotón y explica por qué el color, y no la intensidad, decide si se arrancan electrones", "Calcula E = h · f con notación científica y unidades", "Comete errores con la notación científica o confunde la intensidad con la energía del fotón", "Todavía no relaciona el color de la luz con su energía"],
    nuclear: () => ["Explica los procesos nucleares y sus usos", "Distingue fisión y fusión, calcula con el período de semidesintegración y argumenta sobre los riesgos y los usos médicos", "Distingue fisión y fusión y calcula cuánto queda de una sustancia radiactiva", "Describe los procesos con imprecisiones", "Todavía asocia lo nuclear solo con bombas y accidentes"],
    relat: () => ["Explica las ideas centrales de la relatividad", "Explica la dilatación del tiempo con el reloj de luz, calcula con el factor γ y lo relaciona con el GPS", "Explica que el tiempo depende del movimiento y calcula con el factor γ dado", "Repite la idea pero no puede explicarla con un ejemplo", "Todavía piensa que el tiempo pasa igual para todos en cualquier caso"],
    astro: () => ["Explica las escalas y los fenómenos astronómicos", "Usa escalas y el tiempo de viaje de la luz para comparar distancias y explica las fases de la Luna", "Ordena los astros por tamaño y distancia y calcula con la velocidad de la luz", "Ordena con errores o confunde estrella, planeta y galaxia", "Todavía no compara tamaños ni distancias de los astros"]
  };
  function enRubrica(o, L, a, tn){
    const F = L.map(x => RUB[x.id] && RUB[x.id](a, tn)).filter(Boolean);
    if (!F.length) return;
    if (typeof o.criterios === "string" && o.criterios && !F.some(f => o.criterios.includes(f[0]))){
      const C = lineas(o.criterios), k = C.findIndex(l => /Usa correctamente los conceptos/.test(l));
      C.splice(k >= 0 ? k + 1 : 0, 0, ...F.map(f => `- ${f[0]}.`));
      o.criterios = C.join("\n");
    }
    if (typeof o.rubrica === "string" && /^Criterio \|/.test(o.rubrica) && !F.some(f => o.rubrica.includes(f[0]))){
      const R = lineas(o.rubrica), k = R.findIndex(l => /^Usa correctamente los conceptos/.test(l));
      R.splice(k >= 0 ? k + 1 : 1, 0, ...F.map(f => f.join(" | ")));
      o.rubrica = R.join("\n");
    }
  }

  /* instrumentos: el criterio del tema (y el de plantear problemas) también en la lista de cotejo,
     la escala de valoración y la rúbrica para estudiantes, que la página arma antes de este complemento (desde la versión 177) */
  function enInstrumentos(o, L, a, tn){
    const F = L.map(x => RUB[x.id] && RUB[x.id](a, tn)).filter(Boolean).map(f => f[0]);
    const PL = L.some(x => (val(x.f, a, tn) || []).length) ? "Plantea los problemas con datos, incógnita, fórmula y unidades" : "";
    if (!F.length && !PL) return;
    const pp = c => { try { return typeof primeraPersona === "function" ? primeraPersona(c) : ""; } catch (e) { return ""; } };
    const meter = (k, tr) => {
      if (typeof o[k] !== "string" || !o[k]) return;
      const R = lineas(o[k]);
      const tema = F.map(tr).filter(c => c && !R.includes(c));
      if (tema.length){ const i = R.findIndex(l => /^(Usa|Uso) correctamente los conceptos/.test(l)); R.splice(i >= 0 ? i + 1 : 0, 0, ...tema); }
      const pl = PL && tr(PL);
      if (pl && !R.includes(pl)){ const j = R.findIndex(l => /^(Expresa|Expreso) los resultados con las unidades/.test(l)); R.splice(j >= 0 ? j + 1 : R.length, 0, pl); }
      o[k] = R.join("\n");
    };
    meter("cotejo", c => c); meter("escala", c => c); meter("rubrica_est", pp);
  }

  /* metas con la idea central del tema y, en el proyecto, el aporte de Física y los conceptos de las clases breves (desde la versión 184) */
  function enMetas(o, L, a, tn, modo){
    const F = L.map(x => RUB[x.id] && RUB[x.id](a, tn)).filter(Boolean);
    const inf = c => c.replace(/ y (calcula|lee|relaciona|explica) /, (m, w) => ` y ${w === "lee" ? "leer" : w + "r"} `);
    const metas = F.map(f => { const v = f[0].split(" ")[0]; return INF[v] ? `${INF[v]}${inf(f[0].slice(v.length))}` : ""; }).filter(Boolean);
    if (metas.length && typeof o.objetivos === "string" && o.objetivos && !metas.some(m => o.objetivos.includes(m))){
      const O = lineas(o.objetivos);
      let k = O.findIndex(l => /^-\s*Explicar fenómenos cotidianos/.test(l));
      if (k < 0) k = O.findIndex(l => /^-\s*Elaborar en equipo/.test(l)) - 1;
      O.splice(k >= 0 ? k + 1 : O.length, 0, ...metas.map(m => `- ${m}.`));
      o.objetivos = O.join("\n");
    }
    if (modo !== "proyecto") return;
    const med = []; L.forEach(x => (MED[x.id] || []).forEach(m => { if (!med.includes(m) && med.length < 3) med.push(m); }));
    if (metas.length && typeof o.aportes === "string") o.aportes = lineas(o.aportes).map(l => /^-\s*Física: explicación de los fenómenos físicos, mediciones y experiencias\.?$/.test(l)
      ? `- Física: ${metas.map(m => m.charAt(0).toLowerCase() + m.slice(1)).join("; ")}${med.length ? `; mediciones y experiencias con ${lista(med.map(m => m.replace(/ \(.*\)$/, "")))}` : ""}; y los cálculos, con sus unidades, que necesita el producto.` : l).join("\n");
    const M = L.map(x => MAPA[x.id]).filter(Boolean);
    if (M.length && typeof o.etapa4 === "string"){
      const c = [], cupo = Math.ceil(8 / M.length);
      const fuera = a === "7" ? ["aceleración", "MRUV", "calor específico", "dilatación"] : [];
      M.forEach(m => m.c.filter(k => !fuera.includes(k) && !/=/.test(k) && !/\([A-Za-zΩ]{1,3}\)$/.test(k)).map(k => k.replace(/ \(.*\)$/, "")).slice(0, cupo).forEach(k => { if (!c.includes(k)) c.push(k); }));
      if (c.length) o.etapa4 = lineas(o.etapa4).map(l => /^-\s*Clases breves del docente para sistematizar los conceptos que el proyecto necesita\.$/.test(l)
        ? `- Clases breves del docente para sistematizar los conceptos que el proyecto necesita: ${lista(c)}.` : l).join("\n");
    }
  }

  /* glosario con las palabras del tema, ideas previas para el afiche de la clase 1 y para la reflexión de la clase 5 (desde la versión 177) */
  function enVocabulario(o, L, a, tn){
    const M = L.map(x => MAPA[x.id]).filter(Boolean);
    if (M.length && typeof o.dua_rep === "string"){
      const c = [], cupo = Math.ceil(10 / M.length);
      const fuera = a === "7" ? ["aceleración", "MRUV", "calor específico", "dilatación"] : [];
      M.forEach(m => m.c.filter(k => !fuera.includes(k) && !/=/.test(k)).slice(0, cupo).forEach(k => { if (!c.includes(k)) c.push(k); }));
      if (c.length) o.dua_rep = lineas(o.dua_rep).map(l => /^-\s*Glosario visible con el vocabulario específico del tema\.?$/.test(l)
        ? `- Glosario visible en el aula con las palabras del tema: ${lista(c)}. Cada palabra con una definición breve escrita entre todos y un ejemplo o dibujo; se completa a medida que aparecen.` : l).join("\n");
    }
    const ideas = [];
    L.forEach(x => (val(IDEAS[x.id], a, tn) || []).forEach(i => { if (ideas.length < 3 && !ideas.includes(i)) ideas.push(i); }));
    if (!ideas.length) return;
    if (typeof o.sc1_a === "string" && !o.sc1_a.includes("ideas frecuentes en este tema")){
      const A = lineas(o.sc1_a), k = A.findIndex(l => /^-\s*Síntesis: entre todos se agrupan en el afiche/.test(l));
      if (k >= 0){
        A.splice(k + 1, 0, `- Si no aparecen solas, conviene preguntar por estas ideas frecuentes en este tema y dejarlas anotadas en el afiche, sin corregirlas todavía, para revisarlas en la clase 4: ${lista(ideas.map(i => `«${may(i)}»`))}.`);
        o.sc1_a = A.join("\n");
      }
    }
    if (typeof o.sc5_a === "string")
      o.sc5_a = lineas(o.sc5_a).map(l => /^-\s*Autoevaluación con la rúbrica para estudiantes y reflexión «Antes pensaba… ahora pienso…»\.$/.test(l)
        ? l.replace(/\.$/, `, por ejemplo: «Antes pensaba que ${ideas[0]}; ahora pienso que…».`) : l).join("\n");
  }

  /* Evaluación formativa: errores de procedimiento frecuentes para mirar al recorrer los grupos (desde la versión 175) */
  const ERR = {
    cine: a => ["pasar de km/h a m/s multiplicando por 3,6 en lugar de dividir", "usar la distancia recorrida cuando se pide el desplazamiento", a === "7" ? "dar la rapidez sin unidades o en una unidad distinta de la pedida" : "leer el gráfico de posición en función del tiempo como si fuera el dibujo del camino"],
    din: () => ["usar una sola fuerza en F = m · a cuando hay que sumar todas (la fuerza neta, con su sentido)", "confundir la masa (kg) con el peso (N)", "dibujar una fuerza «del movimiento» hacia adelante en un objeto que ya se mueve"],
    emec: (a, tn) => /trabajo|potencia/.test(tn)
      ? ["dividir por el tiempo en minutos en lugar de segundos al calcular la potencia", "confundir la unidad de potencia (W) con la de trabajo (J)", "contar trabajo cuando la fuerza es perpendicular al desplazamiento"]
      : ["no elevar al cuadrado la velocidad en la energía cinética", "dejar la masa en gramos o la altura en centímetros sin pasar a kg y m", "sumar las energías de dos puntos distintos en lugar de compararlas"],
    calor: () => ["restar al revés la variación de temperatura (es final menos inicial)", "mezclar calorías y joules en la misma cuenta", "decir que un objeto «tiene calor» cuando lo que tiene es temperatura"],
    ener: () => ["calcular el rendimiento al revés (total sobre útil) y obtener más del 100 %", "olvidar en la cadena de transformaciones la energía que se va como calor", "mezclar kWh y J sin pasar (1 kWh = 3 600 000 J)"],
    soc: () => ["confundir la potencia (kW) con la energía (kWh)", "olvidar multiplicar por las horas de uso y los días del mes", "comparar las fuentes solo por el costo, sin el impacto ambiental"],
    elec: () => ["conectar el amperímetro en paralelo o el voltímetro en serie", "sumar las resistencias en paralelo como si estuvieran en serie", "reemplazar la corriente donde va la tensión al usar V = I · R"],
    emag: () => ["pensar que un imán quieto dentro de la bobina produce corriente", "invertir la relación del transformador (vueltas de salida sobre las de entrada)", "olvidar que el transformador funciona solo con corriente alterna"],
    ondas: () => ["usar la frecuencia en kHz o MHz sin pasar a Hz", "confundir la amplitud con la longitud de onda", "pensar que una onda más grande viaja más rápido"],
    optica: () => ["medir los ángulos desde la superficie en lugar de desde la normal", "dibujar el rayo refractado del lado equivocado de la normal", "calcular el seno con la calculadora en radianes"],
    fluidos: () => ["usar la densidad en g/cm³ con g = 9,8 m/s² sin pasar a kg/m³", "medir la profundidad desde el fondo en lugar de desde la superficie", "calcular el empuje con el volumen entero cuando el objeto flota a medias"],
    moderna: () => ["equivocarse con las potencias de diez al multiplicar", "pensar que una luz más intensa da más energía a cada fotón", "usar la longitud de onda en nanómetros sin pasar a metros"],
    nuclear: () => ["calcular los neutrones sin restar el número atómico al número másico", "pensar que después de dos períodos la sustancia se termina", "confundir la fisión con la fusión"],
    relat: () => ["multiplicar por γ cuando hay que dividir, o al revés (conviene preguntarse quién mide el tiempo más largo)", "usar la velocidad en km/h en lugar de como fracción de la velocidad de la luz", "pensar que el efecto es una falla del reloj y no del tiempo"],
    astro: () => ["mezclar millones de km con km en la misma cuenta", "tomar el año luz como una unidad de tiempo", "pensar que las fases de la Luna son la sombra de la Tierra"]
  };
  function enFormativa(o, L, a, tn){
    if (typeof o.formativa !== "string" || !o.formativa || o.formativa.includes("Errores frecuentes")) return;
    const E = L.length > 1 ? L.flatMap(x => ERR[x.id] ? ERR[x.id](a, tn).slice(0, 2) : []) : (ERR[L[0].id] ? ERR[L[0].id](a, tn) : []);
    if (!E.length) return;
    const F = lineas(o.formativa), k = F.findIndex(l => /Preguntas durante la actividad|Devoluciones orales|Revisión semanal/.test(l));
    F.splice(k >= 0 ? k + 1 : F.length, 0, `- Errores frecuentes para mirar al recorrer los grupos: ${E.join("; ")}. Cuando aparece uno, conviene preguntar en lugar de corregir («¿Qué unidad tiene ese dato?», «¿Cómo lo pensaste?»).`);
    o.formativa = F.join("\n");
  }

  /* Síntesis para la carpeta: lo que tiene que quedar escrito (desde la versión 176) */
  const K = {
    vel7: ["La distancia recorrida es todo el camino; el desplazamiento es el cambio de posición, desde el punto de partida hasta el de llegada.", "La rapidez media es la distancia recorrida dividida por el tiempo (m/s o km/h); para pasar de km/h a m/s se divide por 3,6.", "La velocidad, además del valor, tiene dirección y sentido."],
    temp: ["La temperatura indica qué tan caliente está un cuerpo; el calor es la energía que pasa del cuerpo más caliente al más frío.", "En la escala Celsius el agua se congela a 0 °C y hierve a 100 °C; en la escala Kelvin, K = °C + 273.", "Dos cuerpos en contacto llegan al equilibrio térmico: terminan a la misma temperatura."],
    acel: ["La velocidad indica cuánto cambia la posición en cada segundo (m/s); la aceleración, cuánto cambia la velocidad en cada segundo (m/s²).", "En el MRU la velocidad es constante y la aceleración es cero; en el MRUV la velocidad cambia lo mismo en cada segundo.", "En el gráfico de posición en función del tiempo, la pendiente es la velocidad."],
    newton: ["Primera ley (inercia): sin fuerza neta, un cuerpo sigue quieto o se mueve en línea recta con velocidad constante.", "Segunda ley: F = m · a; con la misma fuerza, a más masa, menos aceleración.", "Tercera ley: las fuerzas aparecen de a pares, iguales y opuestas, y actúan sobre cuerpos distintos."],
    dosd: ["En un tiro, el movimiento horizontal es uniforme y el vertical es uniformemente variado, con la aceleración de la gravedad.", "Los dos movimientos ocurren al mismo tiempo y se calculan por separado.", "Segunda ley: F = m · a; con la misma fuerza, a más masa, menos aceleración."],
    trab: ["El trabajo es W = F · d cuando la fuerza va en la dirección del desplazamiento; se mide en joules (J).", "La potencia es el trabajo hecho en cada segundo, P = W / t; se mide en watts (W).", "Subir la misma escalera corriendo o caminando lleva el mismo trabajo, pero corriendo la potencia es mayor."],
    emec: ["La energía cinética depende de la masa y de la velocidad al cuadrado: Ec = ½ m · v².", "La energía potencial gravitatoria depende de la altura: Ep = m · g · h.", "Sin rozamiento la energía mecánica (Ec + Ep) se conserva; con rozamiento, una parte se transforma en calor."],
    dilat: ["Al calentarse, casi todos los materiales se dilatan; por eso las vías y los puentes tienen juntas.", "Entre dos cuerpos a distinta temperatura, el calor pasa del más caliente al más frío hasta que quedan a la misma temperatura (equilibrio térmico).", "El calor necesario para calentar un cuerpo es Q = m · c · ΔT."],
    acust: ["El sonido es una onda mecánica: necesita un medio y no viaja en el vacío; en el aire va a unos 340 m/s.", "La frecuencia define si un sonido es agudo o grave; la amplitud, si es fuerte o débil.", "El eco es el sonido reflejado; los sonidos muy fuertes dañan el oído."],
    refl: ["En la reflexión, el ángulo de incidencia es igual al de reflexión, los dos medidos desde la normal.", "En la refracción, la luz cambia de dirección al pasar de un medio a otro porque cambia su velocidad.", "Al pasar del aire al agua o al vidrio, el rayo se acerca a la normal."],
    circ: ["La tensión (V) impulsa a las cargas, la corriente (A) es la carga que pasa en cada segundo y la resistencia (Ω) se opone a su paso.", "Ley de Ohm: V = I · R.", "En serie, las resistencias se suman y la corriente es la misma en todo el circuito; en paralelo, cada aparato recibe la misma tensión."],
    transf: ["La energía no se crea ni se destruye: se transforma de una forma en otra.", "En cada transformación una parte se disipa como calor y ya no se puede aprovechar: la energía se degrada.", "El rendimiento es la energía útil dividida por la total; nunca llega al 100 %."],
    termo: ["El calor y el trabajo son dos formas de transferir energía.", "Una máquina térmica transforma en trabajo solo una parte del calor que recibe; el resto lo libera al ambiente.", "El rendimiento de un motor es el trabajo que entrega dividido por el calor que recibe."],
    ondul: ["Una onda transporta energía sin transportar materia.", "En toda onda se cumple v = λ · f.", "El sonido es una onda mecánica y necesita un medio; la luz es una onda electromagnética y también viaja en el vacío."],
    pascal: ["La presión en un líquido aumenta con la profundidad: p = ρ · g · h.", "Principio de Pascal: la presión aplicada a un líquido encerrado se transmite a todo el líquido (prensa y gato hidráulico).", "Principio de Arquímedes: un cuerpo sumergido recibe un empuje hacia arriba igual al peso del líquido que desaloja; flota si el empuje alcanza a igualar su peso."],
    induc: ["Una corriente eléctrica produce un campo magnético (experiencia de Oersted).", "Cuando cambia el campo magnético dentro de una bobina aparece una tensión inducida (ley de Faraday); con el imán quieto no hay corriente.", "Los generadores de las centrales y los transformadores funcionan por inducción."],
    fotoel: ["La luz llega en paquetes de energía, los fotones: E = h · f.", "En el efecto fotoeléctrico, un fotón arranca un electrón solo si tiene energía suficiente: importa el color (la frecuencia), no la intensidad.", "La luz se comporta como onda en algunos fenómenos y como partícula en otros."],
    nucl: ["En la fisión un núcleo pesado se parte en dos más livianos; en la fusión dos núcleos livianos se unen. Las dos liberan energía (E = m · c²).", "Las centrales nucleares usan la fisión; el Sol y las estrellas, la fusión.", "El período de semidesintegración es el tiempo en que se desintegra la mitad de una sustancia radiactiva."],
    relat: ["La velocidad de la luz es la misma para todos los observadores.", "Por eso el tiempo pasa más lento para lo que se mueve muy rápido (dilatación del tiempo, con el factor γ).", "La masa y la energía son equivalentes: E = m · c²."],
    estr: ["Las estrellas producen su luz por fusión nuclear; los planetas no tienen luz propia.", "Las distancias del Universo se miden en años luz: la distancia que recorre la luz en un año.", "El Sol es una estrella de la Vía Láctea, una galaxia entre miles de millones."],
    renov: ["Las fuentes renovables (sol, viento, agua) se reponen; las no renovables (petróleo, gas, carbón, uranio) se agotan.", "Toda fuente tiene ventajas y un impacto en el ambiente.", "La energía eléctrica se paga en kWh: energía = potencia · tiempo."]
  };
  const SINT_ID = {
    cine: a => a === "7" ? K.vel7 : K.acel, din: () => K.newton,
    emec: (a, tn) => /trabajo|potencia/.test(tn) ? K.trab : K.emec,
    calor: a => a === "7" ? K.temp : [K.temp[0], K.dilat[1], K.dilat[2]],
    ener: () => K.transf, soc: () => K.renov, elec: () => K.circ, emag: () => K.induc, ondas: () => K.ondul,
    optica: () => K.refl, fluidos: () => K.pascal, moderna: () => K.fotoel, nuclear: () => K.nucl, relat: () => K.relat, astro: () => K.estr
  };
  const SINT_SAB = [
    [/desplazamiento, la rapidez/, K.vel7], [/temperatura y las escalas/, K.temp], [/an[aá]lisis cuantitativo/, [K.acel[0], K.acel[1], K.newton[1]]],
    [/dos dimensiones/, K.dosd], [/velocidad y la aceleraci/, K.acel], [/aceleraci[oó]n, las fuerzas/, [K.acel[0], K.newton[0], K.newton[1]]], [/leyes de Newton|inercia/, K.newton],
    [/energ[ií]a mec[aá]nica y la potencia/, [K.emec[2], K.trab[0], K.trab[1]]], [/trabajo y la potencia/, K.trab], [/dilataci/, K.dilat],
    [/ac[uú]stic/, K.acust], [/la luz, la reflexi/, ["La luz viaja en línea recta, a 300 000 km/s en el vacío.", K.refl[0], K.refl[1]]], [/reflexi[oó]n y la refracci/, K.refl],
    [/ley de Ohm|voltaje|corriente/, K.circ], [/transformaciones, la conservaci/, K.transf], [/termodin[aá]mica|m[aá]quinas t[eé]rmicas/, K.termo],
    [/ondulatorio/, K.ondul], [/Pascal|Arqu[ií]medes/, K.pascal], [/inducci/, K.induc], [/fotoel[eé]ctrico|dualidad/, K.fotoel],
    [/fisi[oó]n|fusi[oó]n/, K.nucl], [/estrellas|universo/, K.estr], [/renovables/, K.renov], [/relatividad/, K.relat]
  ];
  function enSintesis(o, L, a, tn, modo){
    const escrito = I => `Lo que tiene que quedar escrito: ${I.join(" ")}`;
    if (modo === "clase" && typeof o.cierre === "string"){
      const I = L.length > 1 ? L.flatMap(x => SINT_ID[x.id] ? SINT_ID[x.id](a, tn).slice(0, 2) : []) : (SINT_ID[L[0].id] ? SINT_ID[L[0].id](a, tn) : []);
      if (I.length) o.cierre = lineas(o.cierre).map(l => /^\s*-\s*Se arma entre todos una síntesis con las ideas principales/.test(l)
        ? `- Se arma entre todos la síntesis para la carpeta. ${escrito(I)}` : l).join("\n");
    }
    if (modo === "secuencia") for (const k of ["sc2_a", "sc3_a", "sc4_a"]){
      if (typeof o[k] !== "string" || !o[k].includes("Síntesis colectiva en la carpeta sobre")) continue;
      o[k] = lineas(o[k]).map(l => {
        const m = l.match(/^(\s*-\s*Síntesis colectiva en la carpeta sobre )(.+?)\.\s*$/);
        if (!m) return l;
        let sobre = m[2].replace("los principios de Pascal y el De Arquímedes", "los principios de Pascal y de Arquímedes");
        if (/^las nociones b[aá]sicas$/.test(sobre) && L.some(x => x.id === "relat")) sobre = "las ideas básicas de la relatividad";
        const pun = L.find(x => x.de && x.sin);
        const f = pun ? [0, pun.sin] : SINT_SAB.find(([re]) => re.test(sobre));
        return `${m[1]}${sobre}.${f ? " " + escrito(f[1]) : ""}`;
      }).join("\n");
    }
  }

  /* ideas previas frecuentes (para la evaluación diagnóstica y el ticket de salida) y desafío para la propuesta avanzada */
  const TR = t => /trabajo|potencia/.test(t);
  const IDEAS = {
    cine: ["la velocidad y la rapidez son lo mismo", "si la velocidad es cero en un instante, la aceleración también es cero"],
    din: ["si algo se mueve, tiene que haber una fuerza que lo empuje en ese sentido", "los objetos pesados caen más rápido que los livianos"],
    emec: (a, t) => TR(t) ? ["sostener una bolsa pesada quieta es hacer trabajo en el sentido de la física", "el que hace más trabajo es siempre el que desarrolla más potencia"]
      : ["la energía se gasta y desaparece cuando algo se detiene", "un objeto quieto no tiene energía"],
    calor: ["el calor y la temperatura son lo mismo", "el frío pasa de un cuerpo a otro, como cuando un metal “da frío”"],
    ener: ["la energía se gasta y desaparece", "la lámpara que más ilumina es siempre la que más energía consume"],
    soc: ["una fuente renovable no tiene ningún impacto ambiental", "la electricidad sale del enchufe, sin que haga falta otra fuente de energía"],
    elec: ["la corriente se gasta al pasar por la lámpara", "una pila guarda corriente y se vacía de ella"],
    emag: ["los imanes atraen a todos los metales", "la electricidad y el magnetismo no tienen relación entre sí"],
    ondas: ["la onda lleva el agua o el aire de un lugar a otro", "el sonido también viaja por el vacío del espacio"],
    optica: ["vemos porque los ojos lanzan algo hacia los objetos", "la imagen del espejo está sobre la superficie del vidrio"],
    fluidos: ["la presión en el fondo depende de la cantidad de agua y no de la profundidad", "los objetos pesados se hunden y los livianos flotan, sin importar su volumen"],
    moderna: ["una luz más intensa siempre tiene fotones con más energía", "los electrones giran alrededor del núcleo en órbitas fijas, como los planetas"],
    nuclear: ["toda radiación es igual de peligrosa", "un objeto irradiado, como el instrumental esterilizado, queda radiactivo"],
    relat: ["relatividad quiere decir que “todo es relativo”", "los efectos de la relatividad solo aparecen en la ciencia ficción y no en la vida diaria"],
    astro: ["en verano hace calor porque la Tierra está más cerca del Sol", "las fases de la Luna se deben a la sombra de la Tierra"]
  };
  const AV = {
    cine: "dos colectivos salen de la terminal hacia Concepción con 10 minutos de diferencia, el primero a 60 km/h y el segundo a 80 km/h. ¿Dónde y cuándo lo alcanza? Lo resuelven con las ecuaciones y con el gráfico de posición en función del tiempo",
    din: "un ascensor de 500 kg sube acelerando a 1 m/s². ¿Qué fuerza hace el cable? ¿Y cuando sube con velocidad constante, o cuando frena con la misma aceleración? (g = 9,8 m/s²)",
    emec: (a, t) => TR(t) ? "miden la masa de cada uno, la altura de la escalera de la escuela y el tiempo que tardan en subirla corriendo; calculan la potencia que desarrollan y la comparan con la de una lámpara de 60 W"
      : "¿desde qué altura mínima hay que soltar un carrito para que dé la vuelta completa a un rulo de 2 m de radio, sin rozamiento? Comparan el resultado con lo que se ve en la simulación",
    calor: "mezclan en un termo 200 g de agua a 80 °C con 300 g a 20 °C. ¿A qué temperatura queda la mezcla? Después lo prueban con un termómetro y explican la diferencia",
    ener: "calculan el rendimiento de la pava eléctrica: miden cuánto tarda en calentar 1 litro de agua de 20 °C a 80 °C y comparan esa energía con la que indica la potencia de la etiqueta",
    soc: "con el consumo de una factura de luz (sin datos personales), calculan cuántos paneles de 400 W harían falta para cubrirlo y en cuántos años se recuperaría la inversión con precios que averiguan",
    elec: "diseñan el circuito de una habitación con dos lámparas en paralelo y un tomacorriente, calculan la corriente total con un caloventor de 2000 W enchufado y deciden si conviene una térmica de 10 A o de 16 A",
    emag: "explican con la ley de Faraday cómo funciona una linterna que se carga sacudiéndola y qué pasa con la tensión si se la sacude el doble de rápido",
    ondas: "con una aplicación del celular que mide frecuencias, registran la nota de botellas con distinta cantidad de agua y explican con v = λ · f por qué cambia el sonido",
    optica: "calculan el ángulo límite del agua (n = 1,33) y explican con la reflexión total cómo la fibra óptica lleva la señal de internet aunque el cable dé vueltas",
    fluidos: "con una jeringa grande y una chica unidas por una manguera arman un modelo de gato hidráulico y calculan cuántas veces se multiplica la fuerza según el diámetro de cada émbolo",
    moderna: "con la energía de los fotones de cada color, explican por qué un panel solar no aprovecha toda la luz del Sol y qué pasa con la energía que sobra",
    nuclear: "con el período de semidesintegración del carbono-14 (5730 años) estiman la edad de un resto que conserva la cuarta parte del carbono-14 que tenía",
    relat: "los relojes de los satélites del GPS se adelantan unos 38 microsegundos por día. Si no se corrigieran, ¿qué error en kilómetros acumularía la ubicación en un día? (la luz recorre 300 m en un microsegundo)",
    astro: "con la tercera ley de Kepler calculan cuánto dura el año de Marte, que está 1,52 veces más lejos del Sol que la Tierra, y lo comparan con el dato real"
  };
  const may = s => s.replace(/^([¿¡]?)(.)/, (m, p, c) => p + c.toUpperCase());
  function enAtencion(o, L, a, tn){
    const ideas = [];
    L.forEach(x => (val(IDEAS[x.id], a, tn) || []).forEach(i => { if (ideas.length < 3 && !ideas.includes(i)) ideas.push(i); }));
    const av = L.map(x => val(AV[x.id], a, tn)).find(Boolean);
    const conF = L.some(x => (val(x.f, a, tn) || []).length);
    const mapa = (k, f) => { if (typeof o[k] === "string" && o[k]) o[k] = lineas(o[k]).map(f).join("\n"); };
    if (ideas.length) mapa("diagnostica", l => /^-\s*Registro de concepciones alternativas o errores frecuentes/.test(l)
      ? `- Ideas previas frecuentes en este tema, para anotar cuando aparezcan y retomarlas durante la clase: ${(q => q.length > 1 ? q.slice(0, -1).join(", ") + " y " + q[q.length - 1] : q[0])(ideas.map(i => `«${may(i)}»`))}.` : l);
    if (ideas.length) mapa("ticket", l => /^Explicá con un ejemplo en qué consist/.test(l)
      ? `¿Es cierto que ${ideas[0]}? Explicá por qué con lo que trabajamos hoy.` : l);
    if (av) mapa("avanzada", l => /^-\s*Situación de mayor complejidad sobre .+, que requiera integrar varios conceptos\.$/.test(l)
      ? `- Desafío: ${may(av)}${/[.?)]$/.test(av) ? "" : "."}` : l);
    const vid = L.map(x => val(VID[x.id], a, tn)).find(Boolean);
    if (vid) mapa("avanzada", l => /^-\s*Elaboración de una explicación propia o de un ejemplo nuevo/.test(l)
      ? `- Video corto, de un minuto y en vertical como los de las redes, para explicarle a alguien que no vio el tema ${vid}. Primero escriben el guion; el video muestra el ejemplo filmado por ellos y dice la idea central con las palabras del tema. Si se comparte, sin caras ni nombres de otras personas sin su permiso.` : l);
    if (conF && typeof o.apoyo === "string" && o.apoyo && !o.apoyo.includes("Tarjeta con la fórmula")){
      const A = lineas(o.apoyo), k = A.findIndex(l => /^-\s*Apoyo visual/.test(l));
      const ej = L.map(x => val(TARJ[x.id], a, tn)).find(Boolean);
      A.splice(k >= 0 ? k + 1 : A.length, 0, ej
        ? `- Tarjeta con la fórmula, qué significa cada letra y su unidad, y un problema resuelto paso a paso, para tener a mano mientras resuelven: ${ej}`
        : "- Tarjeta con la fórmula del tema, el significado y la unidad de cada letra, y un problema resuelto paso a paso (datos, incógnita, fórmula, cuenta y respuesta).");
      o.apoyo = A.join("\n");
    }
  }

  /* lo que les interesa hoy a los estudiantes: con qué conectar el tema (t), una actividad (act)
     y algo que circula en redes para comprobar con lo aprendido (red) */
  /* tarjeta de apoyo: un problema resuelto paso a paso, distinto del de la clase */
  const TARJ = {
    cine: a => a === "7"
      ? "«Un chico en skate recorre 30 m en 6 segundos por la plaza. ¿Qué rapidez tiene?» Datos: Δx = 30 m; Δt = 6 s. Incógnita: v. Fórmula: v = Δx / Δt. Cuenta: v = 30 m / 6 s = 5 m/s. Respuesta: va a 5 m/s, que son 18 km/h (5 · 3,6)."
      : "«Un colectivo parado arranca y en 10 segundos llega a 15 m/s. ¿Qué aceleración tiene?» Datos: v₀ = 0 m/s; v = 15 m/s; Δt = 10 s. Incógnita: a. Fórmula: a = Δv / Δt. Cuenta: a = (15 m/s − 0 m/s) / 10 s = 1,5 m/s². Respuesta: 1,5 m/s², es decir, cada segundo su velocidad aumenta 1,5 m/s.",
    din: "«Se empuja una caja de 40 kg con una fuerza neta de 60 N. ¿Qué aceleración adquiere?» Datos: m = 40 kg; F = 60 N. Incógnita: a. Fórmula: F = m · a, despejada: a = F / m. Cuenta: a = 60 N / 40 kg = 1,5 m/s². Respuesta: la caja acelera 1,5 m/s².",
    emec: (a, t) => TR(t)
      ? "«Una grúa levanta una carga de 500 N hasta 8 m de altura en 20 segundos. ¿Qué trabajo hace y qué potencia desarrolla?» Datos: F = 500 N; d = 8 m; t = 20 s. Incógnitas: W y P. Fórmulas: W = F · d y P = W / t. Cuentas: W = 500 N · 8 m = 4000 J; P = 4000 J / 20 s = 200 W. Respuesta: hace 4000 J de trabajo y desarrolla 200 W."
      : "«Una pelota de 0,5 kg se deja caer desde 5 m de altura. Sin contar el aire, ¿con qué velocidad llega al piso?» Datos: m = 0,5 kg; h = 5 m; g = 9,8 m/s². Incógnita: v. Fórmula: la energía potencial de arriba se transforma en cinética abajo: m · g · h = ½ · m · v², y despejando, v = √(2 · g · h). Cuenta: v = √(2 · 9,8 m/s² · 5 m) = √(98 m²/s²) ≈ 9,9 m/s. Respuesta: llega a unos 9,9 m/s (la masa no cambia el resultado).",
    calor: a => a === "7"
      ? "«Una noche de invierno en Tafí del Valle el termómetro marca −3 °C. ¿Cuántos kelvin son?» Dato: T(°C) = −3 °C. Incógnita: T(K). Fórmula: T(K) = T(°C) + 273. Cuenta: T(K) = −3 + 273 = 270 K. Respuesta: 270 K (en kelvin no hay valores negativos)."
      : "«¿Cuánto calor hace falta para calentar 2 kg de agua de 20 °C a 30 °C?» Datos: m = 2 kg; c = 4186 J/(kg·°C); ΔT = 30 °C − 20 °C = 10 °C. Incógnita: Q. Fórmula: Q = m · c · ΔT. Cuenta: Q = 2 kg · 4186 J/(kg·°C) · 10 °C = 83 720 J. Respuesta: unos 84 000 J (84 kJ).",
    ener: "«Un motor consume 500 J y entrega 350 J de trabajo útil. ¿Cuál es su rendimiento?» Datos: E útil = 350 J; E total = 500 J. Incógnita: η. Fórmula: η = E útil / E total. Cuenta: η = 350 J / 500 J = 0,7. Respuesta: el rendimiento es 0,7, o sea 70 %; los otros 150 J se disipan como calor.",
    soc: "«Una heladera de 150 W funciona unas 10 horas por día. ¿Cuánta energía consume por día?» Datos: P = 150 W = 0,15 kW; t = 10 h. Incógnita: E. Fórmula: E = P · t. Cuenta: E = 0,15 kW · 10 h = 1,5 kWh. Respuesta: 1,5 kWh por día, unos 45 kWh por mes.",
    elec: "«Una lámpara de 440 Ω se conecta a 220 V. ¿Qué corriente circula y qué potencia tiene?» Datos: V = 220 V; R = 440 Ω. Incógnitas: I y P. Fórmulas: V = I · R, despejada: I = V / R; P = V · I. Cuentas: I = 220 V / 440 Ω = 0,5 A; P = 220 V · 0,5 A = 110 W. Respuesta: circulan 0,5 A y la lámpara es de 110 W.",
    emag: "«Una espira de 0,1 m² está en un campo magnético de 0,4 T que se anula en 0,2 segundos. ¿Qué flujo tenía y qué tensión se induce?» Datos: A = 0,1 m²; B = 0,4 T; Δt = 0,2 s. Incógnitas: φ y ε. Fórmulas: φ = B · A y ε = −Δφ / Δt. Cuentas: φ = 0,4 T · 0,1 m² = 0,04 Wb; ε = 0,04 Wb / 0,2 s = 0,2 V. Respuesta: el flujo era de 0,04 Wb y se inducen 0,2 V (el signo menos solo indica el sentido de la corriente).",
    ondas: "«Una ola en una pileta tiene una frecuencia de 2 Hz y una longitud de onda de 0,5 m. ¿A qué velocidad avanza y cuál es su período?» Datos: f = 2 Hz; λ = 0,5 m. Incógnitas: v y T. Fórmulas: v = λ · f y T = 1 / f. Cuentas: v = 0,5 m · 2 Hz = 1 m/s; T = 1 / 2 Hz = 0,5 s. Respuesta: avanza a 1 m/s y pasa una ola cada medio segundo.",
    optica: "«La luz viaja a 200 000 km/s dentro de un vidrio. ¿Cuál es el índice de refracción del vidrio?» Datos: c = 300 000 km/s; v = 200 000 km/s. Incógnita: n. Fórmula: n = c / v. Cuenta: n = 300 000 km/s / 200 000 km/s = 1,5. Respuesta: n = 1,5, sin unidad, porque se dividen dos velocidades.",
    fluidos: "«¿Qué presión hace el agua sobre un buzo a 4 m de profundidad?» Datos: ρ = 1000 kg/m³; g = 9,8 m/s²; h = 4 m. Incógnita: p. Fórmula: p = ρ · g · h. Cuenta: p = 1000 kg/m³ · 9,8 m/s² · 4 m = 39 200 Pa. Respuesta: 39 200 Pa, algo más de un tercio de la presión del aire, que se suma a esta.",
    moderna: "«La luz roja tiene una frecuencia de 4,5 · 10¹⁴ Hz. ¿Qué energía tiene cada fotón?» Datos: f = 4,5 · 10¹⁴ Hz; h = 6,63 · 10⁻³⁴ J·s. Incógnita: E. Fórmula: E = h · f. Cuenta: E = 6,63 · 10⁻³⁴ J·s · 4,5 · 10¹⁴ Hz ≈ 3 · 10⁻¹⁹ J. Respuesta: cada fotón tiene unos 3 · 10⁻¹⁹ J (se multiplican los números y se suman los exponentes: −34 + 14 = −20).",
    nuclear: "«En una reacción desaparece 0,0001 kg de masa. ¿Cuánta energía se libera?» Datos: m = 0,0001 kg = 10⁻⁴ kg; c = 3 · 10⁸ m/s. Incógnita: E. Fórmula: E = m · c². Cuenta: E = 10⁻⁴ kg · (3 · 10⁸ m/s)² = 10⁻⁴ · 9 · 10¹⁶ J = 9 · 10¹² J. Respuesta: 9 · 10¹² J, con apenas una décima de gramo de masa.",
    relat: "«Un reloj viaja a 0,6 veces la velocidad de la luz y marca 8 minutos. ¿Cuánto tiempo pasa en la Tierra?» Datos: Δt₀ = 8 min; v = 0,6 · c. Incógnita: Δt. Fórmula: Δt = Δt₀ / √(1 − v²/c²). Cuenta: v²/c² = 0,6² = 0,36; √(1 − 0,36) = √0,64 = 0,8; Δt = 8 min / 0,8 = 10 min. Respuesta: en la Tierra pasan 10 minutos.",
    astro: "«Marte está, en promedio, a unos 225 millones de kilómetros de la Tierra. ¿Cuánto tarda en llegar una orden de radio a un robot que está allá?» Datos: d = 225 000 000 km; c = 300 000 km/s. Incógnita: t. Fórmula: t = d / c. Cuenta: t = 225 000 000 km / 300 000 km/s = 750 s. Respuesta: 750 segundos, unos 12 minutos y medio: por eso los robots de Marte no se manejan en directo."
  };
  /* para quienes avanzan más rápido: un video corto que explica el tema con un ejemplo filmado por ellos */
  const VID = {
    cine: a => a === "7" ? "por qué la distancia recorrida y el desplazamiento no siempre son iguales, filmando una vuelta a la cancha o a la manzana"
      : "la diferencia entre velocidad y aceleración, filmando una bici o un colectivo que arranca, va parejo y frena",
    din: "por qué hay que usar el cinturón de seguridad, filmando un autito de juguete con un muñeco encima que choca contra un libro",
    emec: (a, t) => TR(t) ? "quién desarrolla más potencia al subir la escalera de la escuela, cronometrando a dos compañeros que suben a distinto ritmo"
      : "cómo se transforma la energía de una pelota que rebota, filmada en cámara lenta, y por qué cada rebote es más bajo",
    calor: a => a === "7" ? "la diferencia entre calor y temperatura, filmando cómo se enfrían un vaso y una jarra de agua caliente que empezaron a la misma temperatura"
      : "por qué al mediodía la arena quema y el agua no, dejando al sol un recipiente con agua y otro con arena y filmando el termómetro en cada uno",
    ener: "por qué el celular se calienta mientras carga, con la idea de que la energía se conserva pero se degrada",
    soc: "de dónde viene la electricidad que llega al enchufe de la escuela, con la factura de luz y un mapa de las centrales del país",
    elec: "qué cambia entre un circuito en serie y uno en paralelo, armados con pilas, cables y lamparitas o leds",
    emag: "cómo un imán que entra y sale de una bobina produce corriente, y cómo se relaciona con la carga inalámbrica del celular",
    ondas: "qué transporta una onda y qué no, filmando la ola de la hinchada o un resorte largo, y por qué el trueno se escucha después del rayo",
    optica: "por qué el lápiz parece quebrado en un vaso con agua, filmado de costado y desde arriba",
    fluidos: "por qué flota un barco de acero, filmando un bollo y un barquito de papel de aluminio del mismo peso en un balde con agua",
    moderna: "cómo la fotocélula del farol sabe que se hizo de noche, tapando de a poco la celda de una calculadora solar",
    nuclear: "la diferencia entre fisión y fusión, filmando fichas de dominó que caen en cadena para mostrar la reacción en cadena de la fisión",
    relat: "por qué el GPS del celular necesita corregir los relojes de los satélites para ubicarnos bien",
    astro: "a qué distancia están los planetas, filmando el Sistema Solar a escala con un rollo de papel higiénico en el pasillo"
  };
  const INT = {
    cine: {t: "la velocidad de un remate o de un pique en un partido de fútbol y los récords de los velocistas",
      act: "filman con el celular a un compañero que corre 20 m en el patio, miden el tiempo cuadro por cuadro, calculan su velocidad y la comparan con la de un jugador profesional en un pique (unos 9 m/s)"},
    din: {t: "por qué el arquero retrocede al atajar un tiro fuerte, cómo se impulsa una patineta y por qué el casco de la moto y el cinturón salvan vidas",
      act: "miran en cámara lenta (muchos celulares graban a 240 cuadros por segundo) un salto en patineta o el pique de una pelota y marcan las fuerzas que actúan en cada momento",
      red: "que los astronautas flotan porque en el espacio no hay gravedad"},
    emec: {t: "los saltos de los personajes de los videojuegos, las montañas rusas y los toboganes de agua",
      act: "graban con el celular en cámara lenta una pelota que rebota, miden la altura de cada rebote contra una pared con cinta métrica y calculan cuánta energía pierde en cada uno",
      red: "que una moneda que se tira desde un edificio muy alto puede matar a alguien"},
    calor: {t: "el celular y la consola que se calientan al jugar, el mate y el helado",
      act: "miden con un termómetro cuánto se enfría en 20 minutos el agua de un vaso común y la de un termo, y explican qué hace el termo para conservar la temperatura",
      red: "que el agua caliente se congela más rápido que la fría"},
    ener: {t: "la batería del celular, los cargadores rápidos y el consumo de una consola o una computadora para jugar",
      act: "leen en la etiqueta del cargador y de la batería del celular la potencia y la capacidad, y calculan cuánto tardaría en cargarse si no hubiera pérdidas",
      red: "que los aparatos en espera, con la luz roja prendida, no consumen nada"},
    soc: {t: "los autos eléctricos, el litio de la Puna y la electricidad que consumen la inteligencia artificial y los centros de datos",
      act: "buscan en una fuente confiable cuánta electricidad usa un centro de datos grande y la comparan con lo que consume una ciudad como San Miguel de Tucumán",
      red: "que los autos eléctricos no contaminan nada"},
    elec: {t: "la batería del celular, los cargadores y las luces LED de las habitaciones",
      act: "con la tarifa de una factura de luz calculan cuánto cuesta por mes cargar el celular todos los días y lo comparan con lo que cuesta un caloventor",
      red: "que dejar el cargador enchufado sin el celular gasta mucha luz"},
    emag: {t: "los parlantes, los auriculares inalámbricos, el cargador inalámbrico y las motos eléctricas",
      act: "desarman un parlante viejo o un auricular roto y reconocen el imán y la bobina que convierten la corriente en sonido",
      red: "que las pulseras con imanes curan dolores"},
    ondas: {t: "la música, con los graves del parlante, el autotune, los auriculares con cancelación de ruido y el volumen que daña el oído",
      act: "con una aplicación que mide decibeles miden el volumen de los auriculares al máximo y lo comparan con el límite recomendado para no dañar el oído (unos 85 dB, y por menos tiempo cuanto más fuerte)",
      red: "que escuchar música muy fuerte no hace daño si es por poco tiempo"},
    optica: {t: "las cámaras del celular, los filtros de las redes, los anteojos y las pantallas",
      act: "con la cámara del celular fotografían un lápiz dentro de un vaso con agua y el arco iris que se forma en un CD, y explican cada imagen"},
    fluidos: {t: "la natación, el buceo, los frenos hidráulicos de las motos y por qué flotan los barcos",
      act: "hacen tres agujeros a distintas alturas en una botella llena de agua, filman los chorros y explican con la presión por qué uno llega más lejos que los otros"},
    moderna: {t: "las cámaras del celular, los sensores de las puertas automáticas, los paneles solares y las computadoras cuánticas que aparecen en las noticias",
      act: "miran con la cámara del celular el LED de un control remoto mientras aprietan un botón: ven la luz infrarroja que el ojo no ve, y discuten por qué",
      red: "que las antenas 5G emiten una radiación tan peligrosa como los rayos X"},
    nuclear: {t: "las series y películas sobre Chernóbil y la bomba atómica, la medicina nuclear y las centrales argentinas",
      act: "comparan lo que muestra una serie o una película sobre un accidente nuclear con datos de fuentes confiables y separan lo que es cierto de lo dramatizado",
      red: "que una banana es radiactiva"},
    relat: {t: "el GPS de las aplicaciones de viajes y de los juegos con mapas, y las películas de viajes en el tiempo como Interestelar",
      act: "analizan una escena de una película de ciencia ficción (por ejemplo, la del planeta cerca del agujero negro en Interestelar) y discuten qué es física y qué es ficción",
      red: "que se puede viajar al pasado"},
    astro: {t: "las fotos del telescopio James Webb, los lanzamientos de cohetes que se transmiten en vivo y las aplicaciones para mirar el cielo",
      act: "con una aplicación gratuita de mapa del cielo identifican un planeta y una constelación desde el patio o desde su casa, y anotan a qué hora y hacia dónde los vieron",
      red: "que la Luna llena cambia el comportamiento de las personas"}
  };
  function enIntereses(o, L, modo){
    const x = L.map(y => INT[y.id]).find(Boolean);
    if (!x) return;
    const red = L.map(y => INT[y.id] && INT[y.id].red).find(Boolean);
    if (typeof o.dua_imp === "string" && o.dua_imp) o.dua_imp = lineas(o.dua_imp).map(l =>
      /^-\s*Vincular .+ con situaciones de la vida cotidiana y con los intereses del grupo\.$/.test(l)
        ? `- Partir de lo que les interesa: ${x.t}.` + (modo === "clase" ? ` Una actividad posible: ${x.act}.` : "") : l).join("\n");
    if (red && typeof o.edig === "string" && o.edig && !o.edig.includes("circula en redes")){
      const E = lineas(o.edig);
      E.splice(1, 0, `- Buscar un video que circula en redes sobre la idea de ${red} y comprobar con lo aprendido y con fuentes confiables si es cierto.`);
      o.edig = E.join("\n");
    }
    if (modo === "secuencia" && typeof o.sc4_a === "string" && o.sc4_a && !o.sc4_a.includes(x.act)){
      const S = lineas(o.sc4_a), k = S.findIndex(l => /^-\s*Situación problemática integradora/.test(l));
      if (k >= 0){ S.splice(k + 1, 0, `- Actividad con algo de su mundo: ${may(x.act)}.`); o.sc4_a = S.join("\n"); }
    }
  }

  /* clase 4 de la secuencia: situación problemática integradora concreta; ambiente (eai) y salud (esi) propios del tema */
  const INTEG = {
    cine: "un colectivo sale de la parada, acelera durante 10 s hasta llegar a 54 km/h, sigue así 2 minutos y frena en 5 s. Grafican la velocidad en función del tiempo y calculan la distancia que recorre en cada tramo",
    din: "un auto de 1000 kg que va a 72 km/h frena hasta detenerse en 4 s. Calculan la aceleración, la fuerza de frenado y la fuerza que necesita un pasajero de 60 kg para no seguir de largo, y explican para qué sirve el cinturón",
    emec: (a, t) => TR(t) ? "un ascensor de 600 kg sube 15 m en 20 s con velocidad constante. Calculan el trabajo que hace el motor, la potencia que desarrolla y cuánto cambiaría si subiera en 10 s (g = 9,8 m/s²)"
      : "un carrito de montaña rusa de 300 kg parte del reposo a 20 m de altura. Calculan su velocidad abajo y a 5 m de altura, sin rozamiento, y discuten qué cambia si hay rozamiento (g = 9,8 m/s²)",
    calor: a => a === "7" ? "dejan al sol dos botellas iguales con la misma cantidad de agua, una pintada de negro y otra de blanco; registran la temperatura cada 10 minutos durante media hora, arman una tabla y un gráfico y explican la diferencia"
      : "para el mate se calienta 1 kg de agua de 20 °C a 80 °C en una pava eléctrica de 2000 W. Calculan el calor necesario (calor específico del agua: 4186 J/(kg·°C)), el tiempo mínimo y explican por qué en la práctica tarda más",
    ener: "en una central hidroeléctrica el agua cae 50 m y pasan 10 m³ por segundo por las turbinas. Calculan la energía potencial que se transforma cada segundo y, con un rendimiento del 80 %, la potencia eléctrica que se obtiene (g = 9,8 m/s²)",
    soc: "comparan tres formas de abastecer a 1000 casas que consumen 250 kWh por mes cada una (paneles solares, un parque eólico y una central a gas): la energía necesaria, el espacio que ocupa cada una, el costo aproximado y las emisiones, con datos que buscan en fuentes confiables",
    elec: "en una habitación hay una lámpara de 10 W, un cargador de 20 W y una computadora de 300 W conectados en paralelo a 220 V. Calculan la corriente de cada aparato y la total, y con la tarifa de una factura, el costo por mes si la computadora funciona 4 horas por día",
    emag: "explican con la ley de Faraday qué cambios aumentan la tensión que genera un imán que se mueve dentro de una bobina, y calculan qué relación de vueltas necesita un transformador que baja de 220 V a 12 V",
    ondas: "en un recital, el sonido llega a la última fila, a 170 m del escenario, medio segundo después. Calculan la velocidad del sonido y la longitud de onda de una nota de 440 Hz, y discuten por qué se ponen parlantes a lo largo del predio",
    optica: "un rayo de luz pasa del aire al agua formando 45° con la normal. Calculan el ángulo de refracción con la ley de Snell (n del agua = 1,33), dibujan la marcha del rayo y explican por qué la pileta parece menos profunda de lo que es",
    fluidos: "calculan la presión del agua en el fondo de una pileta de 2 m, la fuerza que hay que hacer en un gato hidráulico con émbolos de 2 cm y 20 cm de diámetro para levantar un auto de 1000 kg, y el empuje que recibe un cuerpo de 50 litros sumergido (g = 9,8 m/s²)",
    moderna: "comparan fotones de luz infrarroja (1000 nm), roja (700 nm), violeta (400 nm) y ultravioleta (300 nm): calculan la frecuencia y la energía de cada uno, deciden cuáles pueden arrancar electrones de un metal que necesita 3,6 · 10⁻¹⁹ J y explican por qué el ultravioleta quema la piel",
    nuclear: "la fisión de 1 kg de uranio-235 libera unos 8 · 10¹³ J y quemar 1 kg de gas natural, unos 5 · 10⁷ J. Calculan cuántas veces más energía da el uranio y discuten ventajas y riesgos de cada fuente",
    relat: "una nave viaja a la estrella más cercana, a 4,2 años luz, a 0,9 veces la velocidad de la luz. Calculan cuánto tarda vista desde la Tierra y cuánto tiempo pasa para la tripulación (factor γ ≈ 2,3), y discuten la paradoja de los gemelos",
    astro: "calculan cuánto tardaría en llegar a Marte, a unos 225 millones de kilómetros en promedio, una sonda que viaja a 40 000 km/h, y cuántos minutos tarda una señal de radio en ir de la Tierra a Marte (300 000 km/s)"
  };
  const EAI = {
    relat: "la basura espacial que dejan los satélites que usamos todos los días, como los del GPS, y la energía que guarda la masa (E = m · c²), que explica de dónde sale la energía del Sol y la de las centrales nucleares",
    cine: "la movilidad sustentable, comparando el tiempo y las emisiones de ir a la escuela caminando, en bici, en colectivo o en auto",
    din: "el consumo de combustible al acelerar y frenar de golpe, y el manejo eficiente",
    emec: "la energía que se pierde por rozamiento y el frenado regenerativo de los autos eléctricos",
    calor: "la aislación térmica de las casas y el gasto de gas y de electricidad en calefacción y en aire acondicionado durante el verano tucumano",
    ener: "las lámparas LED y la etiqueta de eficiencia energética de los electrodomésticos",
    soc: "la quema de caña y la generación de electricidad con el bagazo en los ingenios tucumanos, y la extracción de litio en la Puna",
    elec: "el consumo de los aparatos en espera y qué hacer con las pilas y baterías usadas",
    emag: "la generación hidroeléctrica en los diques de la provincia y su efecto sobre los ríos",
    ondas: "la contaminación sonora en la ciudad, con bocinas, escapes libres y música a todo volumen",
    optica: "la contaminación lumínica, que impide ver el cielo nocturno y desorienta a aves e insectos",
    fluidos: "el cuidado del agua, con las pérdidas en las canillas, la presión de la red en los barrios altos y el riego",
    moderna: "los paneles solares y los residuos electrónicos de celulares y computadoras",
    nuclear: "la gestión de los residuos radiactivos y las emisiones de una central nuclear comparadas con las de una a gas",
    astro: "la contaminación lumínica y la basura espacial que rodea la Tierra"
  };
  const SAL = {
    relat: "el uso responsable del GPS y del celular en la calle, sin mirarlo mientras se camina, se anda en bici o se cruza",
    cine: "la velocidad y la distancia de frenado en los siniestros viales, sobre todo en moto",
    din: "el uso del casco y del cinturón de seguridad",
    emec: "la seguridad en los juegos y deportes con altura y velocidad, como los toboganes, los trampolines y el skate",
    ener: "el uso seguro del gas en casa, con buena ventilación, por el riesgo del monóxido de carbono en invierno",
    soc: "el uso seguro del gas en casa, con buena ventilación, por el riesgo del monóxido de carbono en invierno",
    emag: "el uso seguro de cargadores y aparatos eléctricos, lejos del agua",
    calor: "la prevención del golpe de calor y de las quemaduras con agua caliente",
    elec: "la prevención de accidentes eléctricos en casa, como las zapatillas sobrecargadas y los cables pelados, y para qué sirve el disyuntor",
    ondas: "el cuidado de la audición con los auriculares y en los boliches",
    optica: "el cuidado de los ojos, sin mirar el Sol ni un eclipse sin filtro, y el descanso de la vista frente a las pantallas",
    fluidos: "la seguridad en el agua, en piletas, ríos y diques",
    moderna: "la protección contra la radiación ultravioleta del sol",
    nuclear: "la radioprotección en los estudios médicos, como las radiografías y la medicina nuclear",
    astro: "la observación segura del Sol y de los eclipses"
  };
  /* una científica que trabajó en el tema, una acción ambiental concreta y las herramientas de Lapacho que ayudan (desde la versión 178) */
  const CIENT = {
    cine: "Katherine Johnson, matemática de la NASA que calculó las trayectorias de los primeros vuelos tripulados de Estados Unidos (su historia está en la película «Talentos ocultos»)",
    din: "Émilie du Châtelet, que en el siglo XVIII tradujo al francés y comentó los «Principia» de Newton, la traducción que todavía se usa en Francia",
    emec: "Émilie du Châtelet, que en el siglo XVIII defendió que la energía del movimiento depende del cuadrado de la velocidad, la idea que hoy está en la energía cinética",
    calor: "Mária Telkes, que en 1948 diseñó una casa calefaccionada solo con energía solar, que guardaba en sales el calor del día",
    ener: "Mária Telkes, que diseñó una casa calefaccionada con energía solar y destiladores solares para obtener agua potable",
    soc: "Mária Telkes, que diseñó una casa calefaccionada con energía solar y destiladores solares para obtener agua potable",
    elec: "Hertha Ayrton, que estudió el arco eléctrico del alumbrado público y fue la primera mujer aceptada en la Institución de Ingenieros Eléctricos de Gran Bretaña",
    emag: "Edith Clarke, la primera mujer ingeniera eléctrica profesional de Estados Unidos, que inventó una calculadora gráfica para las líneas de transmisión",
    ondas: "Hedy Lamarr, actriz e inventora del salto de frecuencias en 1942, precursor de técnicas que hoy usan el wifi y el bluetooth",
    optica: "Patricia Bath, oftalmóloga que inventó un método con láser para operar cataratas",
    fluidos: "Hipatia de Alejandría, a quien se atribuye el diseño de un hidrómetro para medir la densidad de los líquidos",
    moderna: "Cecilia Payne, que en 1925 mostró con los espectros de la luz que las estrellas están hechas sobre todo de hidrógeno y helio",
    nuclear: "Marie Curie, que descubrió el polonio y el radio y ganó dos premios Nobel, y Lise Meitner, que explicó la fisión nuclear en 1939",
    relat: "Emmy Noether, que relacionó las simetrías de las leyes de la física con la conservación de la energía mientras se discutía la relatividad general",
    astro: "Henrietta Leavitt, que encontró cómo medir la distancia a otras galaxias con las estrellas cefeidas, y Vera Rubin, que aportó la evidencia de la materia oscura"
  };
  const ACC = {
    cine: "medir cuánto tardan en llegar a la escuela caminando, en bici o en colectivo y armar con esos datos un cartel que proponga ir caminando o en bici cuando se puede",
    din: "contar a la salida de la escuela cuántos autos y motos esperan con el motor encendido y armar una campaña para apagarlo durante la espera",
    emec: "calcular la energía que se gasta al subir la escalera de la escuela y compararla con la de un ascensor, para un cartel «Usá la escalera»",
    calor: "medir a la misma hora la temperatura de aulas con sol directo y con sombra de árboles o cortinas, y proponer dónde plantar árboles o poner cortinas",
    ener: "relevar las lámparas de la escuela, calcular cuánto se ahorraría cambiando las que no son LED y presentarlo a la dirección",
    soc: "estimar el consumo eléctrico de la escuela con los aparatos y sus horas de uso, y proponer un plan de ahorro con metas",
    elec: "relevar los aparatos que quedan en espera en la escuela (proyectores, computadoras, cargadores) y organizar un punto de recolección de pilas usadas con el municipio",
    emag: "organizar un punto de recolección de celulares y cargadores en desuso y averiguar dónde se reciclan el cobre y los imanes que tienen",
    ondas: "hacer un mapa del ruido de la escuela y de la cuadra con una aplicación que mide decibeles y proponer cambios en los lugares más ruidosos",
    optica: "relevar las luces del barrio que apuntan al cielo o quedan prendidas de día y proponer cambios para reducir la contaminación lumínica",
    fluidos: "buscar pérdidas en las canillas y depósitos de la escuela, medir con un recipiente graduado cuánta agua se pierde en un día y avisar para que se arreglen",
    moderna: "organizar un punto de recolección de residuos electrónicos (celulares, cargadores, baterías) y averiguar adónde llevarlos en la provincia",
    nuclear: "comparar las emisiones de dióxido de carbono por kWh de las centrales nuclear, a gas, hidroeléctrica y solar, y armar una infografía para la cartelera",
    relat: "armar una infografía para la cartelera sobre la basura espacial que dejan los satélites, como los del GPS, y cómo se intenta evitarla",
    astro: "organizar una observación del cielo nocturno y relevar las luces del barrio que impiden ver las estrellas, con propuestas para reducirlas"
  };
  const HERR_A = {cine: "«Graficar funciones»", din: "«Simulaciones de física»", emec: "«Simulaciones de física»", elec: "«Simulaciones de física»", ondas: "«Simulaciones de física»", optica: "«Simulaciones de física»", fluidos: "«Simulaciones de física»", calor: "«Simulaciones de física»", emag: "«Simulaciones de física»", moderna: "«Simulaciones de física» y «Tabla periódica»", relat: "«Simulaciones de física»", ener: "«Simulaciones de física»", nuclear: "«Simulaciones de física» y «Tabla periódica»", astro: "«Simulaciones de física»"};
  /* clase 2 de la secuencia: una medición concreta del tema, con los sensores del celular (phyphox) cuando sirven (desde la versión 179) */
  const MEDIR = {
    cine: {cel: true, t: "con el «Cronómetro acústico» (arranca con un aplauso y para con otro) miden cuánto tarda una pelota que rueda en recorrer 5 m marcados con tiza, repiten tres veces y calculan la rapidez media en m/s"},
    din: {cel: true, t: "ponen el celular bien sujeto en una mochila con rueditas o en un carrito, lo tiran con una fuerza suave y con una más fuerte, y comparan en «Aceleración (sin g)» la aceleración que registra (en m/s²); después repiten con más carga"},
    emec: {cel: true, t: "con «Altura de caída» (mide el tiempo entre el chasquido de los dedos al soltar una pelota y el golpe en el piso) obtienen la altura, y calculan con la conservación de la energía la velocidad con que llega al piso"},
    calor: {t: "con un termómetro de cocina registran cada minuto, durante diez minutos, la temperatura de un vaso con agua caliente que se enfría en el aula, y arman el gráfico de temperatura en función del tiempo: baja rápido al principio y cada vez más despacio cerca de la temperatura del aula"},
    ener: {t: "leen la potencia en la etiqueta de un cargador, un ventilador, una pava eléctrica y una lámpara LED, estiman cuántas horas por día se usa cada uno y calculan la energía diaria en kWh, para ver cuál gasta más"},
    soc: {t: "con una factura de luz sin datos personales (o un ejemplo que trae el docente) leen el consumo del período en kWh, calculan el promedio por día y estiman qué parte corresponde a la heladera, que usa alrededor de 1 kWh por día"},
    elec: {t: "con el tester miden la tensión de una pila nueva y de una gastada, y la corriente en un circuito con una lamparita y con dos lamparitas en serie, para comparar los valores en una tabla"},
    emag: {cel: true, t: "con el «Magnetómetro» buscan dónde está el sensor dentro del teléfono y miden el campo de un imán a 2, 4, 8 y 16 cm: anotan en una tabla cuánto baja (en μT) cada vez que se duplica la distancia"},
    ondas: {cel: true, t: "con el «Espectro de audio» miden la frecuencia de una nota cantada, de una cuerda de guitarra o de botellas con distinta cantidad de agua, y calculan la longitud de onda con v = λ · f (v = 340 m/s)"},
    optica: {cel: true, t: "con el sensor de luz («Luz», solo en Android) miden la iluminación de una linterna a 20, 40 y 80 cm en el aula a oscuras: al duplicar la distancia, la luz que llega baja a más o menos la cuarta parte"},
    fluidos: {cel: true, t: "con «Presión» (en los celulares que tienen barómetro) miden la presión del aire en la planta baja y en un piso de arriba, o al pie y en lo alto de una escalera: baja unos 12 Pa por cada metro que se sube"},
    moderna: {t: "con un CD y una caja de cartón arman un espectroscopio casero y miran una lámpara LED blanca, una fluorescente y la luz del cielo de día (nunca el Sol directamente), y dibujan los colores que aparecen en cada caso"},
    nuclear: {t: "simulan la semidesintegración con 100 monedas: en cada tirada sacan las que salen cara, anotan cuántas quedan y grafican; en cada tirada queda más o menos la mitad, como en cada período de semidesintegración"},
    relat: {cel: true, t: "con «Ubicación (GPS)» registran la posición y la precisión (en metros) en distintos lugares del patio, y calculan qué error acumularía en un día si los relojes de los satélites no se corrigieran (38 microsegundos por día, a 300 m por microsegundo)"},
    astro: {t: "con una aplicación de planetario (por ejemplo, Stellarium) y la brújula del celular ubican desde el patio por dónde sale el Sol y en qué fase está la Luna esa semana, y lo anotan para comparar dentro de quince días"}
  };
  /* títulos que la página no conoce («Láser», «Vida media»): lo que quedaba genérico pasa a la medición y a la pregunta del tema */
  function sinGenericos(o, L, tn, modo){
    const x = L.find(y => MEDIR[y.id]), M = x && MEDIR[x.id];
    if (M) for (const k of modo === "clase" ? ["desarrollo"] : ["sc2_a", "sc3_a"]){
      if (typeof o[k] !== "string" || [o.desarrollo, o.sc2_a, o.sc3_a].some(s => typeof s === "string" && s.includes(M.t))) continue;
      let hecho = false;
      o[k] = lineas(o[k]).map(l => {
        if (hecho || !/^-\s.*experiencia sencilla con materiales del aula/i.test(l)) return l;
        hecho = true;
        return `- ${M.cel ? "Experiencia con la aplicación gratuita phyphox, un celular por grupo" : "Experiencia"}: ${M.t}. Antes de hacerla, cada grupo anota qué cree que va a pasar; después compara con lo observado y discute las diferencias.`;
      }).join("\n");
    }
    /* si la clase 2 ya trae esa medición, el renglón genérico sobra */
    if (M && modo !== "clase" && typeof o.sc2_a === "string" && o.sc2_a.includes(M.t)) o.sc2_a = lineas(o.sc2_a).filter(l => !/^-\s*Experiencia sencilla con materiales del aula/.test(l)).join("\n");
    if (/^¿Qué nos permite explicar .+ a nuestro alrededor\?$/.test(o.pregunta_g || "")){
      const g = L.map(y => val(y.g, "", tn) || PREG[y.id]).find(Boolean);
      if (g) o.pregunta_g = g;
    }
  }
  function enMedir(o, L){
    /* temas puntuales: si la página pedía «una experiencia sencilla», va la medición del tema, y en lugar de la
       guía de preguntas, los dos problemas de la ficha */
    const pu = L.find(x => x.de && x.me);
    if (pu && typeof o.sc2_a === "string"){
      const S = lineas(o.sc2_a), i = S.findIndex(l => /^-\s*Experiencia sencilla con materiales del aula/.test(l));
      const j = S.findIndex(l => /^-\s*Guía de preguntas y situaciones problemáticas sobre .+, resuelta en parejas\.$/.test(l));
      if (i >= 0){
        S[i] = `- ${pu.exp}. Antes de hacerla, cada grupo anota qué cree que va a pasar; después compara con lo observado y discute las diferencias.`;
        if (j >= 0) S.splice(j, 1, ...pu.fi.map(p => `- Problema para resolver en parejas: «${p[0]}»`));
        o.sc2_a = S.join("\n");
        if (pu.me.cel) o.sc2_a = o.sc2_a.replace(/^(Recursos: .+?)\.?$/m, "$1; aplicación phyphox en un celular por grupo.");
        return;
      }
    }
    const m = L.map(x => MEDIR[x.id]).find(Boolean);
    if (!m || typeof o.sc2_a !== "string") return;
    let hecho = false;
    o.sc2_a = lineas(o.sc2_a).map(l => {
      if (hecho || !/^-\s*Guía de preguntas y situaciones problemáticas sobre .+, resuelta en parejas\.$/.test(l)) return l;
      hecho = true;
      return `- ${m.cel ? "Medición en grupos" : "Actividad en grupos"}${m.cel ? " con el celular (con un teléfono por grupo alcanza), usando la aplicación gratuita phyphox, que lee los sensores del teléfono y funciona sin conexión" : ""}: ${m.t}. Antes de empezar, cada grupo anota qué espera encontrar.`;
    }).join("\n");
    if (hecho && m.cel) o.sc2_a = o.sc2_a.replace(/^(Recursos: .+?)\.?$/m, (x, r) => r.includes("phyphox") ? x : `${r}; aplicación phyphox (gratuita, para Android y iPhone).`);
  }

  /* clase 4 de la secuencia: repaso jugando con las palabras del tema y sus pistas, con los juegos de Lapacho (desde la versión 180) */
  const PISTAS = {
    cine: a => [["trayectoria", "camino que dibuja un objeto al moverse"], ["desplazamiento", "distancia en línea recta entre el punto de partida y el de llegada, con su sentido"], ["rapidez", "distancia recorrida dividida por el tiempo"],
      a === "7" ? ["cronómetro", "instrumento para medir el tiempo de un recorrido"] : ["aceleración", "cuánto cambia la velocidad en cada segundo"], ["referencia", "lugar o cuerpo desde el que se describe el movimiento"], ["kilómetro", "mil metros"]],
    din: () => [["fuerza", "lo que puede cambiar el movimiento o la forma de un cuerpo; se mide en newton"], ["inercia", "tendencia de un cuerpo a seguir como estaba, quieto o en movimiento"], ["masa", "cantidad de materia; se mide en kilogramos"], ["peso", "fuerza con que la Tierra atrae a un cuerpo"], ["rozamiento", "fuerza que se opone al deslizamiento entre dos superficies"], ["dinamómetro", "instrumento con un resorte para medir fuerzas"]],
    emec: () => [["cinética", "energía que tiene un cuerpo por moverse"], ["potencial", "energía que tiene un cuerpo por su altura"], ["trabajo", "fuerza por el desplazamiento en su misma dirección"], ["potencia", "trabajo hecho en cada segundo; se mide en watt"], ["joule", "unidad de la energía y del trabajo"], ["conservación", "sin rozamiento, la energía mecánica total no cambia"]],
    calor: () => [["temperatura", "lo que mide el termómetro, relacionado con la agitación de las partículas"], ["calor", "energía que pasa de un cuerpo más caliente a uno más frío"], ["conducción", "forma de pasar el calor por contacto, como en una cuchara en el mate"], ["convección", "forma de pasar el calor con el movimiento de un líquido o un gas"], ["radiación", "forma de pasar el calor sin contacto, como la del Sol"], ["equilibrio", "estado en el que dos cuerpos en contacto llegan a la misma temperatura"]],
    ener: () => [["transformación", "paso de una forma de energía a otra"], ["rendimiento", "parte de la energía que se aprovecha, en porcentaje"], ["conservación", "la energía no se crea ni se destruye"], ["degradación", "la energía que se va como calor y ya no se puede aprovechar"], ["kilowatthora", "unidad de energía de la factura de luz"], ["potencia", "energía que usa un aparato en cada segundo"]],
    soc: () => [["renovable", "fuente que no se agota, como el sol o el viento"], ["bagazo", "resto de la caña de azúcar que los ingenios queman para producir electricidad"], ["hidroeléctrica", "central que produce electricidad con la caída del agua de un dique"], ["matriz", "conjunto de fuentes de energía que usa un país"], ["eficiencia", "obtener lo mismo usando menos energía"], ["litio", "metal de las baterías que se extrae en la Puna"]],
    elec: () => [["corriente", "carga que pasa por un cable en cada segundo; se mide en ampere"], ["tensión", "lo que empuja a las cargas en un circuito; se mide en volt"], ["resistencia", "oposición al paso de la corriente; se mide en ohm"], ["paralelo", "conexión en la que cada aparato tiene su propio camino, como en las casas"], ["serie", "conexión en la que la corriente pasa por un aparato después del otro"], ["disyuntor", "dispositivo que corta la luz si hay una pérdida de corriente a tierra"]],
    emag: () => [["imán", "cuerpo que atrae al hierro y tiene polo norte y polo sur"], ["brújula", "aguja imantada que se orienta con el campo magnético de la Tierra"], ["electroimán", "imán que funciona solo mientras pasa corriente por una bobina"], ["inducción", "producción de corriente al mover un imán cerca de una bobina"], ["generador", "máquina que transforma movimiento en energía eléctrica"], ["transformador", "aparato que sube o baja la tensión de la corriente alterna"]],
    ondas: () => [["frecuencia", "cantidad de oscilaciones en cada segundo; se mide en hertz"], ["amplitud", "cuánto se aparta la onda de su posición de equilibrio; en el sonido, el volumen"], ["longitud", "distancia entre dos crestas seguidas (… de onda)"], ["eco", "sonido que vuelve después de reflejarse en una pared"], ["decibel", "unidad con que se mide el nivel del sonido"], ["vacío", "lugar donde no viaja el sonido porque no hay un medio"]],
    optica: () => [["reflexión", "la luz rebota en una superficie, como en un espejo"], ["refracción", "la luz cambia de dirección al pasar de un medio a otro"], ["normal", "recta perpendicular a la superficie, desde donde se miden los ángulos"], ["lente", "vidrio curvo que desvía la luz, como el de los anteojos"], ["imagen", "lo que vemos en un espejo o a través de una lente"], ["arcoíris", "luz del Sol separada en colores por las gotas de agua"]],
    fluidos: () => [["presión", "fuerza dividida por la superficie; se mide en pascal"], ["densidad", "masa dividida por el volumen"], ["empuje", "fuerza hacia arriba que hace un líquido sobre un cuerpo sumergido"], ["Pascal", "principio de la prensa hidráulica"], ["Arquímedes", "principio que explica por qué flota un barco"], ["barómetro", "instrumento que mide la presión del aire"]],
    moderna: () => [["fotón", "partícula de luz"], ["fotoeléctrico", "efecto en el que la luz arranca electrones de un metal"], ["espectro", "colores que aparecen al separar la luz"], ["electrón", "partícula con carga negativa que está alrededor del núcleo"], ["cuántica", "física de lo muy pequeño, donde la energía va en paquetes"], ["dualidad", "la luz se comporta como onda y como partícula"]],
    nuclear: () => [["isótopo", "átomo del mismo elemento con otra cantidad de neutrones"], ["fisión", "división de un núcleo pesado que libera energía, como en las centrales nucleares"], ["fusión", "unión de núcleos livianos que da energía al Sol"], ["neutrón", "partícula sin carga que está en el núcleo"], ["semidesintegración", "tiempo en que se desintegra la mitad de los núcleos (período de …)"], ["radioterapia", "tratamiento del cáncer con radiación"]],
    relat: () => [["luz", "lo único que viaja a la misma velocidad para todos los observadores"], ["observador", "quien mide desde su propio sistema de referencia"], ["dilatación", "el tiempo pasa más lento para un reloj que se mueve muy rápido (… del tiempo)"], ["simultaneidad", "dos hechos que pasan al mismo tiempo para un observador pueden no serlo para otro"], ["GPS", "sistema de ubicación que necesita correcciones de la relatividad"], ["Einstein", "científico que propuso la teoría de la relatividad"]],
    astro: () => [["galaxia", "conjunto enorme de estrellas, gas y polvo, como la Vía Láctea"], ["órbita", "camino que sigue un planeta alrededor del Sol"], ["eclipse", "cuando la Luna tapa al Sol o la Tierra le da sombra a la Luna"], ["estación", "época del año que depende de la inclinación del eje de la Tierra"], ["fase", "forma con que vemos iluminada a la Luna según el día"], ["telescopio", "instrumento para observar objetos lejanos del cielo"]]
  };
  function pistasDe(L, a){
    const P = [], cupo = L.length > 1 ? 4 : 6;
    L.forEach(x => { const f = PISTAS[x.id]; if (f) f(a).slice(0, cupo).forEach(q => { if (!P.some(y => y[0] === q[0])) P.push(q); }); });
    return P;
  }
  function enRepaso(o, L, a){
    if (typeof o.sc4_a !== "string" || !/^-\s*Repaso orientado por los criterios de evaluación y consultas para la evaluación\.$/m.test(o.sc4_a)) return;
    const P = pistasDe(L, a);
    if (!P.length) return;
    o.sc4_a = o.sc4_a.replace(/^-\s*Repaso orientado por los criterios de evaluación y consultas para la evaluación\.$/m,
      "- Repaso jugando, por equipos: se proyecta «Adiviná la palabra» o «Abecedario del tema» de Lapacho (en Herramientas) con las palabras del tema y su pista. Al terminar se comparte la «Práctica por QR» del mismo juego, para que cada uno repase en su celular antes de la evaluación. Los últimos minutos quedan para consultas sobre la evaluación." +
      "\n- Palabras para el juego, cada una con su pista después de los dos puntos (en el cuadro del juego va una por renglón): " + P.map(q => `${q[0]}: ${q[1]}`).join(" / ") + ".");
  }

  function enCiudadania(o, L, a, tn){
    const mapa = (k, f) => { if (typeof o[k] === "string" && o[k]) o[k] = lineas(o[k]).map(f).join("\n"); };
    const cs = []; L.forEach(x => { const c = CIENT[x.id]; if (c && !cs.includes(c) && cs.length < 2) cs.push(c); });
    if (cs.length) mapa("esi", l => /^-\s*Garantizar la equidad de género: visibilizar el aporte de científicas y repartir los roles de laboratorio sin estereotipos\.$/.test(l)
      ? `- Garantizar la equidad de género: repartir los roles de laboratorio sin estereotipos y presentar el trabajo de ${cs.length > 1 || /, y (Lise|Vera) /.test(cs[0]) ? "dos científicas" : "una científica"} del tema: ${cs.join("; ")}.` : l);
    const ac = L.map(x => ACC[x.id]).find(Boolean);
    if (ac) mapa("eai", l => /^-\s*Proponer una acción concreta de cuidado del ambiente en la escuela o el barrio\.$/.test(l)
      ? `- Acción concreta de cuidado del ambiente en la escuela o el barrio: ${ac}.` : l);
    const h = []; L.forEach(x => { if (HERR_A[x.id] && !h.includes(HERR_A[x.id])) h.push(HERR_A[x.id]); });
    const conF = L.some(x => (val(x.f, a, tn) || []).length);
    if (conF || h.length) mapa("dua_acc", l => /^-\s*Herramientas de apoyo disponibles: calculadora, organizadores gráficos, corrector o lector de texto\.$/.test(l)
      ? `- Herramientas de apoyo disponibles: calculadora${conF ? " (en Lapacho, la «Calculadora con unidades», que no pierde las unidades en la cuenta)" : ""}, ${h.length ? lista(h) + " de Lapacho, " : ""}organizadores gráficos, corrector o lector de texto.` : l);
  }

  function enIntegracion(o, L, a, tn, modo){
    const de = M => L.map(x => val(M[x.id], a, tn)).find(Boolean);
    const integ = de(INTEG), eai = de(EAI), sal = de(SAL);
    const mapa = (k, f) => { if (typeof o[k] === "string" && o[k]) o[k] = lineas(o[k]).map(f).join("\n"); };
    if (modo === "secuencia" && integ) mapa("sc4_a", l => /^-\s*Situación problemática integradora que pone en juego .+\.$/.test(l)
      ? `- Situación problemática integradora, en grupos: ${integ}.` : l);
    if (eai) mapa("eai", l => l.replace(/^(-\s*Analizar el impacto ambiental vinculado con .+?): uso de la energía, recursos naturales y residuos\.$/, `$1: ${eai}.`));
    if (sal) mapa("esi", l => /^-\s*Cuidar el cuerpo y la salud: relacionar .+ con el cuidado del propio cuerpo y la prevención de riesgos\.$/.test(l)
      ? `- Cuidar el cuerpo y la salud: ${sal}.` : l);
    /* la sumativa dice qué combina, y retoma una idea previa del comienzo */
    const idea = L.map(x => (val(IDEAS[x.id], a, tn) || [])[0]).find(Boolean);
    if (typeof o.sumativa === "string" && o.sumativa && !o.sumativa.includes("La evaluación combina")){
      const S = lineas(o.sumativa), k = S.findIndex(l => /situación problemática integradora/.test(l));
      if (k >= 0){
        S.splice(k + 1, 0, "- La evaluación combina un problema con números (datos, incógnita, fórmula, cuenta con unidades y respuesta), la explicación de un fenómeno cotidiano" + (idea ? ` y la revisión de una de las ideas del comienzo: «${may(idea)}».` : "."));
        o.sumativa = S.join("\n");
      }
    }
  }

  /* planificación anual: el aporte de Física a los seminarios y una línea de metodología propia */
  const SEMI = [
    [/Memoria, Verdad y Justicia/, "la persecución a la ciencia argentina durante la última dictadura, con estudiantes, docentes e investigadores de ciencias exactas desaparecidos o exiliados, y el antecedente de la Noche de los Bastones Largos (1966)"],
    [/Educación Ambiental/, "la matriz energética argentina y tucumana (gas, agua, sol, viento y bagazo), con mediciones del consumo eléctrico de la escuela y propuestas para ahorrar energía"],
    [/Educación Sexual Integral/, "las mujeres en la física, de Marie Curie y Lise Meitner a las científicas argentinas de la CNEA y el CONICET, por qué todavía son minoría en las carreras de ciencias, y el cuidado del cuerpo frente a riesgos cotidianos como los siniestros viales, el ruido y la electricidad"]
  ];
  function enAnual(o){
    if (typeof o.seminarios === "string" && o.seminarios) o.seminarios = lineas(o.seminarios).map(l => {
      const x = SEMI.find(y => y[0].test(l));
      return x ? l.replace(/: aporte de Física\.$/, `: ${x[1]}.`) : l;
    }).join("\n");
    if (typeof o.metodologia === "string" && o.metodologia && !o.metodologia.includes("Resolución de problemas")){
      o.metodologia = o.metodologia.replace(/\s*$/, "") + "\n- Resolución de problemas con datos, incógnita, fórmula, cuenta con unidades y control de si el resultado es razonable, con las herramientas de Lapacho para graficar, simular y calcular.";
    }
  }

  /* planificación anual: objetivos, criterios, transversales, diversidad y recursos con las unidades del año (desde la versión 181) */
  const INF = {Distingue: "Distinguir", Relaciona: "Relacionar", Explica: "Explicar", Compara: "Comparar"};
  function enAnual2(o, a){
    const U = [];
    for (let n = 1; n <= 12; n++){
      const t = o[`an${n}_t`], sb = o[`an${n}_s`];
      if (typeof t !== "string" || !t) continue;
      const tn = norm(t + " " + (sb || ""));
      /* una unidad entera no se reemplaza por un tema puntual que solo nombran sus saberes */
      let L = temas(tn);
      if (L.some(x => x.de) && !temas(norm(t)).some(x => x.de)){ const G = temas0(tn); if (G.length) L = G; }
      if (L.length) U.push({n, nom: t.replace(/^Unidad\s+\d+:\s*/, "").trim(), L, tn});
    }
    if (!U.length) return;
    const GEN = /los saberes de Física de \d+\.\S* año/g;
    const mapa = (k, f) => { if (typeof o[k] === "string" && o[k]) o[k] = lineas(o[k]).map(f).join("\n"); };
    const orden = (n => { const ix = [0, Math.floor((n - 1) / 2), n - 1]; for (let i = 0; i < n; i++) ix.push(i); return [...new Set(ix)].map(i => U[i]); })(U.length);
    const unoPor = (M, max) => { const r = [], vistos = []; for (const u of orden){ const x = u.L.map(y => val(M[y.id], a, u.tn)).find(Boolean); if (x && !vistos.includes(x)){ vistos.push(x); r.push([x, u.nom]); } if (r.length >= max) break; } return r; };
    const crit = []; U.forEach(u => u.L.forEach(x => { const f = RUB[x.id] && RUB[x.id](a, u.tn); if (f && !crit.some(c => c[0] === f[0])) crit.push([f[0], u.nom]); }));
    const conF = U.some(u => u.L.some(x => (val(x.f, a, u.tn) || []).length));
    /* objetivos: uno por unidad, con la idea central del tema */
    if (crit.length && typeof o.objetivos === "string" && !o.objetivos.includes(`- ${crit[0][1]}: `)){
      const O = lineas(o.objetivos);
      const inf = c => c.replace(/ y (calcula|lee|relaciona) /, (m, w) => ` y ${w === "lee" ? "leer" : w + "r"} `);
      crit.forEach(([c, nom]) => { const v = c.split(" ")[0]; if (INF[v]) O.push(`- ${nom}: ${INF[v].toLowerCase()}${inf(c.slice(v.length))}.`); });
      o.objetivos = O.join("\n");
    }
    /* criterios: el de cada unidad y el de plantear problemas */
    if (typeof o.criterios === "string" && o.criterios && !crit.some(c => o.criterios.includes(c[0]))){
      const C = lineas(o.criterios), k = C.findIndex(l => /Usa correctamente los conceptos/.test(l));
      const nuevos = crit.map(([c, nom]) => `- ${nom}: ${c.charAt(0).toLowerCase()}${c.slice(1)}.`);
      if (conF && !o.criterios.includes("Plantea los problemas")) nuevos.push("- Plantea los problemas: anota los datos y la incógnita, elige la fórmula adecuada y hace la cuenta con unidades.");
      C.splice(k >= 0 ? k + 1 : C.length, 0, ...nuevos);
      o.criterios = C.join("\n");
    }
    /* transversales con ejemplos de las unidades */
    const sal = unoPor(SAL, 3);
    if (sal.length) mapa("esi", l => /^-\s*Cuidar el cuerpo y la salud: relacionar .+ con el cuidado del propio cuerpo y la prevención de riesgos\.$/.test(l)
      ? `- Cuidar el cuerpo y la salud con lo que se estudia en cada unidad, por ejemplo: ${sal.map(([x, nom]) => `${x} (${nom})`).join("; ")}.` : l);
    const cs = []; U.forEach(u => u.L.forEach(x => { const c = CIENT[x.id]; if (c){ const nombre = c.split(",")[0]; if (!cs.some(y => y[0] === nombre)) cs.push([nombre, u.nom]); } }));
    if (cs.length) mapa("esi", l => /^-\s*Garantizar la equidad de género: visibilizar el aporte de científicas y repartir los roles de laboratorio sin estereotipos\.$/.test(l)
      ? `- Garantizar la equidad de género: repartir los roles de laboratorio sin estereotipos y presentar a lo largo del año el trabajo de una científica en cada unidad: ${cs.map(([x, nom]) => `${x} (${nom})`).join(", ")}.` : l);
    const eai = unoPor(EAI, 3);
    if (eai.length) mapa("eai", l => /^-\s*Analizar el impacto ambiental vinculado con .+: uso de la energía, recursos naturales y residuos\.$/.test(l)
      ? `- Analizar el impacto ambiental de lo que se estudia en cada unidad, por ejemplo: ${eai.map(([x, nom]) => `${x} (${nom})`).join("; ")}.` : l);
    const acc = unoPor(ACC, 2);
    if (acc.length) mapa("eai", l => /^-\s*Proponer una acción concreta de cuidado del ambiente en la escuela o el barrio\.$/.test(l)
      ? `- Una acción concreta de cuidado del ambiente en la escuela o el barrio en algún momento del año, por ejemplo: ${acc.map(([x, nom]) => `${x} (${nom})`).join("; o ")}.` : l);
    /* atención a la diversidad */
    const it = unoPor(Object.fromEntries(Object.entries(INT).map(([k, v]) => [k, v.t])), 3);
    if (it.length) mapa("dua_imp", l => /^-\s*Vincular .+ con situaciones de la vida cotidiana y con los intereses del grupo\.$/.test(l)
      ? `- Partir de lo que les interesa a los estudiantes, por ejemplo: ${it.map(([x, nom]) => `${x} (${nom})`).join("; ")}.` : l);
    const av = unoPor(AV, 1);
    if (av.length) mapa("avanzada", l => /^-\s*Situación de mayor complejidad sobre .+, que requiera integrar varios conceptos\.$/.test(l)
      ? `- En cada unidad, un desafío que integre varios conceptos. Por ejemplo, en ${av[0][1]}: ${av[0][0]}${/[.?)]$/.test(av[0][0]) ? "" : "."}` : l);
    const h = []; U.forEach(u => u.L.forEach(x => { if (HERR_A[x.id] && !h.includes(HERR_A[x.id])) h.push(HERR_A[x.id]); }));
    if (conF || h.length) mapa("dua_acc", l => /^-\s*Herramientas de apoyo disponibles: calculadora, organizadores gráficos, corrector o lector de texto\.$/.test(l)
      ? `- Herramientas de apoyo disponibles: calculadora${conF ? " (en Lapacho, la «Calculadora con unidades», que no pierde las unidades en la cuenta)" : ""}, ${h.length ? lista(h) + " de Lapacho, " : ""}organizadores gráficos, corrector o lector de texto.` : l);
    /* recursos: los instrumentos y materiales de las unidades */
    if (typeof o.recursos === "string" && o.recursos && !o.recursos.includes("Instrumentos y materiales")){
      const m = []; U.forEach(u => u.L.forEach(x => (MED[x.id] || []).forEach(i => { if (!m.includes(i) && m.length < 10) m.push(i); })));
      const cel = U.some(u => u.L.some(x => MEDIR[x.id] && MEDIR[x.id].cel));
      let R = lineas(o.recursos).filter(l => !/^-\s*(Materiales para la experiencia|Instrumentos de medición)\s*$/.test(l));
      if (m.length) R.push(`- Instrumentos y materiales: ${lista(m)}`);
      if (cel) R.push("- Aplicación phyphox (gratuita), para medir con los sensores del celular");
      R.push(`- Herramientas de Lapacho: ${lista(["«Calculadora con unidades»"].concat(h, ["juegos de palabras para repasar («Adiviná la palabra», «Abecedario del tema»)"]))}`);
      o.recursos = R.join("\n");
    }
    /* lo que queda genérico nombra las unidades del año */
    ["propositos", "objetivos", "criterios", "rubrica", "cotejo", "escala", "apoyo", "general", "dua_rep", "edig", "ticket", "rubrica_est"].forEach(k => {
      if (typeof o[k] === "string") o[k] = o[k].replace(GEN, "los temas de cada unidad");
    });
  }

  /* clase 3 de la secuencia: un problema del contenido de esa clase (por año y tema), con la fórmula nueva si hace falta */
  const P3 = {
    "7:cine": {p: "Martín sale de su casa, camina 500 m por la misma calle hasta el kiosco y vuelve 200 m hasta la casa de un amigo. Tarda 8 minutos en total. ¿Qué distancia recorrió? ¿Cuál fue su desplazamiento? ¿Cuál fue su rapidez media en m/min?"},
    "7:calor": {p: "El pronóstico anuncia 38 °C para Tucumán. ¿Cuánto es en kelvin? Una página de Estados Unidos marca 100 °F para Miami: ¿allá hace más o menos calor que acá?",
      f: ["T_F = 1{,}8 \\cdot T_C + 32"], v: "TF es la temperatura en grados Fahrenheit (°F) y TC en grados Celsius (°C)"},
    "8:cine": {p: "Una moto parte del semáforo y a los 5 s va a 15 m/s. ¿Cuál es su aceleración? Si sigue acelerando igual, ¿qué velocidad tiene a los 8 s? Pasen ese valor a km/h.",
      f: ["v = v_0 + a \\cdot t"], v: "v es la velocidad final (m/s), v₀ la velocidad inicial (m/s), a la aceleración (m/s²) y t el tiempo (s)"},
    "8:din": {p: "En un choque a 40 km/h, un pasajero sin cinturón sigue moviéndose a esa velocidad: expliquen con la primera ley de Newton qué le pasa. Si el cinturón frena a una persona de 60 kg de 11 m/s a 0 en 0,1 s, ¿qué aceleración tiene y qué fuerza hace el cinturón?",
      f: ["a = \\frac{\\Delta v}{\\Delta t}"], v: "a es la aceleración (m/s²), Δv el cambio de velocidad (m/s) y Δt el tiempo que dura (s)"},
    "8:emec": {p: "Un ascensor sube a cuatro personas, 300 kg en total, 12 m en 10 segundos. ¿Qué trabajo hace el motor contra el peso? ¿Qué potencia desarrolla? (g = 9,8 m/s²)",
      f: ["W = m \\cdot g \\cdot h", "P = \\frac{W}{t}"], v: "W es el trabajo (J), m la masa (kg), h la altura (m), P la potencia (W) y t el tiempo (s)"},
    "8:calor": {p: "Un riel de acero mide 12 m un día de 10 °C. ¿Cuánto se alarga un día de 40 °C? (coeficiente de dilatación del acero: 0,000012 por °C) ¿Por qué las vías y los puentes tienen juntas?",
      f: ["\\Delta L = \\alpha \\cdot L_0 \\cdot \\Delta T"], v: "ΔL es el alargamiento (m), α el coeficiente de dilatación (1/°C), L₀ la longitud inicial (m) y ΔT el cambio de temperatura (°C)"},
    "8:ondas": {p: "Desde la tribuna de una cancha gritan y el eco vuelve del paredón de enfrente 0,6 s después. Si el sonido viaja a 340 m/s, ¿a qué distancia está el paredón?",
      f: ["d = \\frac{v \\cdot t}{2}"], v: "d es la distancia hasta la pared (m), v la velocidad del sonido (m/s) y t el tiempo que tarda el eco en volver (s)"},
    "8:optica": {p: "Un rayo de luz llega a un espejo formando 35° con la normal. ¿Con qué ángulo se refleja? Dibujen el rayo que llega, la normal y el rayo reflejado. Después expliquen por qué un lápiz dentro de un vaso con agua parece quebrado.",
      f: ["\\theta_i = \\theta_r"], v: "θi es el ángulo de incidencia y θr el de reflexión, los dos medidos desde la normal"},
    "8:elec": {p: "La lámpara de 12 V de una moto tiene una resistencia de 6 Ω. ¿Qué corriente circula? Si se conectan dos lámparas iguales en serie a la misma batería, ¿qué corriente circula y por qué brillan menos?",
      f: ["R_{eq} = R_1 + R_2"], v: "Req es la resistencia equivalente de las lámparas en serie (Ω)"},
    "9:cine": {p: "Un auto de 1000 kg pasa de 0 a 20 m/s en 8 s. ¿Cuál es su aceleración? ¿Qué fuerza neta la produce? ¿Qué distancia recorre en ese tiempo?",
      f: ["x = \\frac{1}{2} a \\cdot t^2"], v: "x es la distancia recorrida desde el reposo (m), a la aceleración (m/s²) y t el tiempo (s)"},
    "9:emec": {p: "Una bomba sube 500 litros de agua (500 kg) al tanque de una casa, a 8 m de altura, en 2 minutos. ¿Qué trabajo hace? ¿Qué potencia desarrolla? (g = 9,8 m/s²)",
      f: ["W = m \\cdot g \\cdot h", "P = \\frac{W}{t}"], v: "W es el trabajo (J), m la masa (kg), h la altura (m), P la potencia (W) y t el tiempo (s)"},
    "9:ondas": {p: "La luz del Sol tarda unos 8 minutos y 20 segundos en llegar a la Tierra. Si viaja a 300 000 km/s, ¿a qué distancia está el Sol? Después: un rayo pasa del aire al agua formando 40° con la normal; ¿se acerca o se aleja de la normal? ¿Por qué?",
      f: ["d = c \\cdot t"], v: "d es la distancia (km), c la velocidad de la luz (300 000 km/s) y t el tiempo (s)"},
    "9:elec": {p: "Un cargador de celular entrega 5 V y 2 A. ¿Qué potencia tiene? ¿Cuál es la resistencia equivalente del celular mientras carga? Uno «rápido» de 20 W a 9 V, ¿qué corriente entrega?"},
    "10:ener": {p: "Una lámpara LED de 9 W da la misma luz que una incandescente de 60 W. Si cada una está prendida 5 horas por día durante 30 días, ¿cuántos kWh consume cada una? ¿Adónde va la energía que la incandescente no convierte en luz?",
      f: ["E = P \\cdot t"], v: "E es la energía (kWh o J), P la potencia (kW o W) y t el tiempo (h o s)"},
    "10:calor": {p: "En cada ciclo, el motor de un auto recibe 1000 J de la combustión de la nafta y entrega 250 J de trabajo. ¿Cuál es su rendimiento? ¿Cuánta energía libera como calor? ¿Para qué necesita el radiador?",
      f: ["\\eta = \\frac{W}{Q_1}"], v: "η es el rendimiento (sin unidad o en %), W el trabajo que entrega (J) y Q₁ el calor que recibe (J)"},
    "10:elec": {p: "Tres resistencias de 30 Ω se conectan a una batería de 12 V, primero en serie y después en paralelo. ¿Cuál es la resistencia equivalente en cada caso? ¿Qué corriente sale de la batería? ¿En cuál de los dos circuitos se gasta antes?",
      f: ["R_s = R_1 + R_2 + R_3", "\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}"], v: "Rs es la resistencia equivalente en serie y Rp en paralelo (Ω)"},
    "10:ondas": {p: "Una radio de FM transmite en 100 MHz y la onda viaja a 300 000 km/s. ¿Cuál es su longitud de onda? La nota la de una guitarra tiene 440 Hz y el sonido viaja a 340 m/s: ¿cuál es su longitud de onda? ¿En qué se parecen y en qué se diferencian estas dos ondas?"},
    "11:cine": {p: "En un tiro libre, la pelota sale a 20 m/s con un ángulo de 30° sobre el césped. ¿Cuánto valen las componentes horizontal y vertical de la velocidad? ¿Cuánto tarda en llegar a la altura máxima y qué altura alcanza? (g = 9,8 m/s²)",
      f: ["v_x = v \\cdot \\cos\\alpha", "v_y = v \\cdot \\operatorname{sen}\\alpha", "h_{máx} = \\frac{v_y^2}{2 g}"], v: "vx y vy son las componentes de la velocidad (m/s), α el ángulo de salida y hmáx la altura máxima (m)"},
    "11:emec": {p: "Un skater de 50 kg baja por una rampa de 2 m de altura. Sin rozamiento, ¿con qué velocidad llegaría abajo? Si en realidad llega a 5 m/s, ¿cuánta energía se transformó por el rozamiento? (g = 9,8 m/s²)"},
    "11:fluidos": {p: "Un bloque de madera de 2 litros pesa 12 N. Si se lo hunde entero en agua, ¿qué empuje recibe? ¿Flota o se hunde al soltarlo? ¿Qué parte de su volumen queda sumergida cuando flota? (densidad del agua: 1000 kg/m³, g = 9,8 m/s²)"},
    "11:emag": {p: "El transformador de un cargador tiene 1100 vueltas en el primario, conectado a 220 V, y 25 vueltas en el secundario. ¿Qué tensión entrega? ¿Por qué no funcionaría conectado a una batería?",
      f: ["\\frac{V_2}{V_1} = \\frac{N_2}{N_1}"], v: "V₁ y V₂ son las tensiones del primario y del secundario (V), y N₁ y N₂ la cantidad de vueltas de cada bobina"},
    "12:moderna": {p: "Un fotón de luz violeta tiene una frecuencia de 7,5 · 10¹⁴ Hz. ¿Cuál es su energía? (h = 6,63 · 10⁻³⁴ J·s) Si el metal de una celda necesita 4 · 10⁻¹⁹ J para soltar un electrón, ¿la luz violeta lo consigue? ¿Y una luz roja de 4,3 · 10¹⁴ Hz, aunque sea muy intensa?"},
    "12:nuclear": {p: "En la fisión de un núcleo de uranio se pierden unos 3,2 · 10⁻²⁸ kg de masa. ¿Cuánta energía se libera? (c = 3 · 10⁸ m/s) ¿Cuántas fisiones hacen falta para obtener 1 J?"},
    "12:relat": {p: "Una nave viaja a 0,8 de la velocidad de la luz y en la Tierra pasan 10 años. ¿Cuántos años pasan para la tripulación? ¿Quién es más joven cuando la nave vuelve?"},
    "12:astro": {p: "Próxima Centauri, la estrella más cercana después del Sol, está a 4,2 años luz. Si la luz recorre unos 9,46 billones de km por año, ¿a cuántos km está? ¿Cuántos años tardaría una sonda que viaja a 60 000 km/h?"},
    "12:soc": {p: "Un aerogenerador de 3 MW produce, en promedio, el 35 % de esa potencia. ¿Cuántos MWh genera en un año (8760 horas)? Si una casa consume 3,6 MWh por año, ¿a cuántas casas abastece?"}
  };
  /* experiencia genérica de la secuencia → una concreta, según el año, el tema y la clase */
  const EXP3 = {
    "8:ondas:sc3_a": "Experiencia: con dos vasos de plástico y un hilo arman un «teléfono» y prueban con el hilo tenso, flojo y apretado con los dedos; después, con una aplicación del celular que mide decibeles, comparan el mismo aplauso en el aula, en el pasillo y en el patio",
    "12:relat:sc2_a": "relat",
    "12:relat:sc3_a": "Experiencia de pensamiento con dos gemelos: uno viaja en una nave a 0,8 de la velocidad de la luz y el otro se queda en la Tierra; en grupos arman una línea de tiempo con los cumpleaños de cada uno durante el viaje y discuten por qué, al volver, no tienen la misma edad",
    "12:astro:sc3_a": "Experiencia: con una linterna y una hoja cuadriculada miden cómo crece la zona iluminada al alejar la linterna al doble de distancia y lo relacionan con por qué una estrella lejana se ve más débil; después miran la luz de distintas lámparas a través de un CD y comparan los colores que aparecen"
  };
  function enClase3(o, L, a, tn){
    for (const k of ["sc2_a", "sc3_a"]){
      let e = EXP3[a + ":" + L[0].id + ":" + k];
      if (e === "relat") e = (L[0].exp || "").replace(/\. Antes de dibujar, cada pareja anota qué espera que pase$/, "");
      if (!e || typeof o[k] !== "string") continue;
      o[k] = lineas(o[k]).map(l => /^-\s*Experiencia sencilla con materiales del aula sobre [^:]+:/.test(l)
        ? `- ${e}. Antes de hacerla, cada grupo anota qué cree que va a pasar; después compara con lo observado y discute las diferencias.` : l).join("\n");
    }
    const ideaDe = (x, i) => (val(IDEAS[x.id], a, tn) || [])[i];
    const t2 = ideaDe(L[0], 0), t3 = L[1] ? ideaDe(L[1], 0) : ideaDe(L[0], 1);
    const ticket = (k, idea) => {
      if (!idea || typeof o[k] !== "string") return;
      o[k] = lineas(o[k]).map(l => /^-\s*Ticket de salida: «¿En qué consisten? .+? Escribí un ejemplo que hayas visto en tu casa o en la escuela»\.?$/.test(l)
        ? `- Ticket de salida: «¿Es cierto que ${idea}? Explicá por qué con lo que trabajamos hoy».` : l).join("\n");
    };
    ticket("sc2_a", t2); ticket("sc3_a", t3);
    if (t3 && typeof o.sc3_a === "string") o.sc3_a = lineas(o.sc3_a).map(l => /^-\s*Ticket de salida: explicá con tus palabras lo que aprendiste sobre .+ y da un ejemplo\.$/.test(l)
      ? `- Ticket de salida: «¿Es cierto que ${t3}? Explicá por qué con lo que trabajamos hoy».` : l).join("\n");
    const P = P3[a + ":" + L[0].id];
    if (!P || typeof o.sc3_a !== "string" || o.sc3_a.includes(P.p)) return;
    const S = lineas(o.sc3_a), k = S.findIndex(l => /^-\s*Guía de preguntas y situaciones problemáticas sobre .+, resuelta en parejas\.$/.test(l));
    if (k < 0) return;
    const nuevo = [];
    if (P.f) nuevo.push(`- Fórmula${P.f.length > 1 ? "s" : ""} nueva${P.f.length > 1 ? "s" : ""} para esta clase:`, ...P.f.map(f => `- $${f}$`), `- Donde ${P.v}.`);
    nuevo.push(`- Problema en parejas (datos, incógnita, fórmula, cuenta con unidades y respuesta): «${P.p}»`);
    S.splice(k, 1, ...nuevo);
    o.sc3_a = S.join("\n");
  }

  /* «movimientos en una y dos dimensiones» llegaba partido en «los movimientos en una» y «el dos dimensiones» */
  function arreglarDimensiones(o, sab){
    if (!/en una y dos dimensiones/.test(sab)) return;
    for (const k in o){
      if (typeof o[k] !== "string" || !o[k]) continue;
      o[k] = o[k].replace(/(movimientos en una),? (?:y )?(?:el )?dos dimensiones/gi, "$1 y en dos dimensiones")
        .replace(/\b(d?el) dos dimensiones/g, "$1 movimiento en dos dimensiones")
        .replace(/(^|\n|: |, )Dos dimensiones/g, "$1Movimiento en dos dimensiones")
        .replace(/(movimientos en una)(?! y (?:en )?dos)(?! dimensi)/gi, "$1 dimensión");
    }
  }

  /* «Una clase»: los «dos o tres problemas de complejidad creciente» pasan a ser uno concreto, el de la clase 3 de la secuencia */
  function enClaseProblemas(o, L, a, tn){
    /* si el tema no tiene problema para ese año («Vida media» en 5.º), sirve el del año más cercano */
    const P = P3[a + ":" + L[0].id] || ["7", "8", "9", "10", "11", "12"].filter(n => P3[n + ":" + L[0].id]).sort((x, y) => Math.abs(x - a) - Math.abs(y - a)).map(n => P3[n + ":" + L[0].id])[0];
    if (!P || typeof o.desarrollo !== "string" || o.desarrollo.includes(P.p)) return;
    const D = lineas(o.desarrollo), k = D.findIndex(l => /^-\s*Resuelven dos o tres situaciones problemáticas de complejidad creciente/.test(l));
    if (k < 0) return;
    const nuevo = [];
    if (P.f && !P.f.every(f => o.desarrollo.includes(f))) nuevo.push(`- Fórmula${P.f.length > 1 ? "s" : ""} para el problema:`, ...P.f.map(f => `- $${f}$`), `- Donde ${P.v}.`);
    nuevo.push(`- Resuelven en grupos y después comparan los procedimientos (datos, incógnita, fórmula, cuenta con unidades y respuesta): «${P.p}»`);
    D.splice(k, 1, ...nuevo);
    o.desarrollo = D.join("\n");
  }
  /* clase 5 de la secuencia: qué trae la evaluación escrita */
  function enClase5(o, L, a, tn){
    if (typeof o.sc5_a !== "string" || o.sc5_a.includes("La evaluación trae")) return;
    const idea = (val(IDEAS[L[0].id], a, tn) || [])[0];
    const conF = L.some(x => (val(x.f, a, tn) || []).length);
    const S = lineas(o.sc5_a), k = S.findIndex(l => /^-\s*Evaluación escrita sobre /.test(l));
    if (k < 0) return;
    const partes = [];
    if (conF) partes.push("un problema con números parecido a los de las clases 2 y 3, con los datos, la fórmula y las unidades");
    const E2 = evalDe((L[1] || L[0]).id, a, tn) || evalDe(L[0].id, a, tn);
    partes.push(E2 ? `la explicación, con el vocabulario del tema, de «${E2.f}»` : "la explicación de un fenómeno cotidiano con el vocabulario del tema");
    if (idea) partes.push(`la idea «${may(idea)}», para decir si es cierta y por qué`);
    S.splice(k + 1, 0, `- La evaluación trae ${partes.length > 1 ? partes.slice(0, -1).join("; ") + "; y " + partes[partes.length - 1] : partes[0]}.` + (E2 ? " Las consignas salen en la ficha de trabajo de la clase 5, y las resoluciones, en la clave de corrección de los instrumentos." : ""));
    o.sc5_a = S.join("\n");
  }

  /* mapa conceptual de la clase 4: pregunta central y conceptos que tiene que relacionar; cuadro de la clase 3 */
  const MAPA = {
    cine: {q: "¿Cómo se describe el movimiento de un colectivo desde que sale de la parada hasta que frena?", c: ["sistema de referencia", "posición", "trayectoria", "desplazamiento", "rapidez", "velocidad", "aceleración", "MRU", "MRUV", "gráfico posición-tiempo"]},
    din: {q: "¿Por qué cambia el movimiento de un cuerpo?", c: ["fuerza", "masa", "peso", "aceleración", "inercia", "principio de acción y reacción", "fuerza neta", "rozamiento", "newton (N)"]},
    emec: {q: "¿Qué pasa con la energía de un carrito que sube y baja por una montaña rusa?", c: ["energía cinética", "energía potencial", "energía mecánica", "trabajo", "potencia", "rozamiento", "conservación", "joule (J)", "watt (W)"]},
    calor: {q: "¿Por qué una taza de mate se enfría y una botella de gaseosa se calienta sobre la mesa?", c: ["temperatura", "calor", "equilibrio térmico", "conducción", "convección", "radiación", "dilatación", "calor específico", "escalas de temperatura"]},
    ener: {q: "¿Adónde va la energía que se usa en una casa durante un día?", c: ["formas de energía", "transformación", "conservación", "degradación", "rendimiento", "potencia", "kWh", "fuentes de energía"]},
    soc: {q: "¿De dónde sale la electricidad que llega a Tucumán y qué costo ambiental tiene?", c: ["matriz energética", "fuentes renovables", "fuentes no renovables", "central térmica", "central hidroeléctrica", "energía solar", "consumo", "impacto ambiental", "eficiencia"]},
    elec: {q: "¿Qué pasa en un circuito desde que se aprieta la tecla hasta que se prende la lámpara?", c: ["carga eléctrica", "corriente", "tensión (voltaje)", "resistencia", "ley de Ohm", "circuito en serie", "circuito en paralelo", "potencia", "fusible o térmica"]},
    emag: {q: "¿Cómo se produce la electricidad en una central y cómo llega a cargar el celular?", c: ["imán", "campo magnético", "corriente eléctrica", "electroimán", "inducción", "flujo magnético", "generador", "transformador", "motor eléctrico"]},
    ondas: {q: "¿Cómo viaja el sonido desde un parlante hasta nuestro oído?", c: ["onda", "vibración", "medio", "amplitud", "frecuencia", "longitud de onda", "velocidad de propagación", "onda mecánica", "onda electromagnética", "eco"]},
    optica: {q: "¿Cómo llega a nuestros ojos la imagen de un objeto?", c: ["luz", "rayo", "normal", "reflexión", "refracción", "índice de refracción", "espejo", "lente", "imagen", "ojo"]},
    fluidos: {q: "¿Por qué flota un barco de acero y por qué el agua sale con más fuerza en las casas de abajo?", c: ["fluido", "densidad", "presión", "presión hidrostática", "profundidad", "principio de Pascal", "principio de Arquímedes", "empuje", "flotación"]},
    moderna: {q: "¿Por qué la física de Newton no alcanza para explicar cómo funciona un panel solar?", c: ["fotón", "frecuencia", "energía del fotón", "efecto fotoeléctrico", "electrón", "dualidad onda-partícula", "átomo", "niveles de energía", "espectro"]},
    nuclear: {q: "¿De dónde sale la energía de una central nuclear y cómo se usa la radiación en medicina?", c: ["núcleo", "protón", "neutrón", "isótopo", "radiactividad", "período de semidesintegración", "fisión", "fusión", "E = m · c²", "radioprotección"]},
    relat: {q: "¿Por qué el GPS tiene que corregir el tiempo de los relojes de los satélites?", c: ["velocidad de la luz", "observador", "sistema de referencia", "simultaneidad", "dilatación del tiempo", "contracción de la longitud", "E = m · c²", "GPS"]},
    astro: {q: "¿Qué lugar ocupa la Tierra en el universo?", c: ["Sistema Solar", "estrella", "planeta", "galaxia", "año luz", "gravitación", "órbita", "estaciones", "fases de la Luna"]}
  };
  const lista = q => q.length > 1 ? q.slice(0, -1).join(", ") + " y " + q[q.length - 1] : q[0];
  function enMapa(o, L, a){
    const M = L.map(x => MAPA[x.id]).filter(Boolean);
    if (!M.length) return;
    if (typeof o.sc4_a === "string" && !o.sc4_a.includes("Pregunta central del mapa")){
      const c = [], cupo = Math.ceil(12 / M.length);
      const fuera = a === "7" ? ["aceleración", "MRUV", "calor específico", "dilatación"] : [];
      M.forEach(m => m.c.filter(k => !fuera.includes(k)).slice(0, cupo).forEach(k => { if (!c.includes(k)) c.push(k); }));
      o.sc4_a = lineas(o.sc4_a).map(l => /^-\s*Mapa conceptual en grupos con /.test(l)
        ? `- Mapa conceptual en grupos. Pregunta central del mapa: «${M[0].q.replace(/[«»]/g, "")}» Conceptos que tiene que relacionar: ${lista(c)}. Cada flecha lleva un verbo que explique la relación (produce, depende de, se mide en, se transforma en). Se puede proyectar el de un grupo con «Mapa mental» de Lapacho y completarlo entre todos.` : l).join("\n");
    }
    if (typeof o.sc3_a === "string")
      o.sc3_a = lineas(o.sc3_a).map(l => /^-\s*Elaboración de un cuadro o mapa conceptual sobre .+\.$/.test(l)
        ? "- Cuadro en la carpeta con lo trabajado hoy: cada concepto con su definición en palabras propias, la fórmula y la unidad (si tiene) y un ejemplo de la vida cotidiana." : l).join("\n");
  }

  /* resultados para que el docente controle las cuentas, solo en los campos del docente (no en la ficha) */
  const RES = [["Desde la tribuna de una cancha gritan", "d = 340 m/s · 0,6 s / 2 = 102 m."], ["El pronóstico anuncia 38 °C para Tucumán", "38 °C = 311 K. 100 °F son unos 37,8 °C: hace casi el mismo calor."], ["El tanque de agua de una casa está 6 m", "p = 1000 · 9,8 · 6 = 58 800 Pa; con el tanque 3 m más arriba (9 m), 88 200 Pa."], ["El transformador de un cargador tiene 1100", "V₂ = 220 V · 25 / 1100 = 5 V. Con una batería no funciona: la corriente continua no cambia y no induce tensión."], ["En cada ciclo, el motor de un auto recibe", "Rendimiento: 250 / 1000 = 25 %; libera 750 J como calor."], ["En la fisión de un núcleo de uranio se pierden", "E = 3,2 · 10⁻²⁸ · (3 · 10⁸)² ≈ 2,9 · 10⁻¹¹ J; hacen falta unos 3,5 · 10¹⁰ fisiones para 1 J."], ["En un choque a 40 km/h, un pasajero sin cinturón", "a = 11 / 0,1 = 110 m/s² (de frenado); F = 60 · 110 = 6600 N."], ["En un tiro libre, la pelota sale a 20 m/s", "vx ≈ 17,3 m/s y vy = 10 m/s; tarda unos 1,02 s en llegar a la altura máxima, de unos 5,1 m."], ["En una tormenta, el trueno se escucha 6", "d = 340 · 6 = 2040 m (unos 2 km); λ = 340 / 440 ≈ 0,77 m."], ["La luz del Sol recorre unos 150 millones", "t = 500 s (8 minutos y 20 segundos); la luz de la Luna tarda unos 1,3 s."], ["La luz del Sol tarda unos 8 minutos y 20", "d = 300 000 km/s · 500 s = 150 000 000 km. El rayo se acerca a la normal, porque el agua tiene mayor índice de refracción."], ["La luz verde tiene una longitud de onda de 530", "f ≈ 5,7 · 10¹⁴ Hz; E ≈ 3,8 · 10⁻¹⁹ J por fotón."], ["La luz viaja a 300 000 km/s en el aire y a 225", "n = 300 000 / 225 000 ≈ 1,33; el rayo se acerca a la normal."], ["La lámpara de 12 V de una moto tiene", "I = 12 / 6 = 2 A; en serie, 12 V / 12 Ω = 1 A, y cada lámpara recibe 6 V."], ["Martín sale de su casa, camina 500 m", "Distancia: 700 m; desplazamiento: 300 m; rapidez media: 700 / 8 = 87,5 m/min."], ["Próxima Centauri, la estrella más cercana", "Unos 4 · 10¹³ km (40 billones de km); la sonda tardaría unos 76 000 años."], ["Si en una reacción de fisión desaparece 1 gramo", "E = 0,001 · (3 · 10⁸)² = 9 · 10¹³ J; el caloventor funcionaría unos 1400 años."], ["Tres resistencias de 30 Ω se conectan", "Serie: 90 Ω y 0,13 A; paralelo: 10 Ω y 1,2 A. La batería se gasta antes en paralelo."], ["Un aerogenerador de 3 MW produce", "3 · 0,35 · 8760 ≈ 9200 MWh por año; abastece a unas 2550 casas."], ["Un ascensor sube a cuatro personas, 300 kg", "W = 300 · 9,8 · 12 = 35 280 J; P = 3528 W."], ["Un auto de 1000 kg pasa de 0 a 20 m/s en 8 s", "a = 2,5 m/s²; F = 2500 N; d = ½ · 2,5 · 8² = 80 m."], ["Un auto va a 72 km/h (20 m/s) y el conductor", "Recorre 40 m sin mirar; tarda 4 s en detenerse."], ["Un bloque de madera de 2 litros pesa 12 N", "Empuje con el bloque hundido: 19,6 N, así que flota; queda sumergido el 61 % (12 / 19,6)."], ["Un caloventor de 2000 W funciona 3 horas", "180 kWh por mes; 27 000 pesos; I = 2000 / 220 ≈ 9,1 A."], ["Un cargador de celular entrega 5 V y 2 A", "P = 10 W; R = 2,5 Ω; el rápido entrega 20 / 9 ≈ 2,2 A."], ["Un carrito de montaña rusa de 200 kg parte", "Ep = 200 · 9,8 · 20 = 39 200 J; v = √(2 · 9,8 · 20) ≈ 19,8 m/s."], ["Un carrito de supermercado de 20 kg se empuja", "a = 30 / 20 = 1,5 m/s²; pesa 196 N; con el doble de masa, la aceleración baja a la mitad (0,75 m/s²)."], ["Un día de enero en San Miguel de Tucumán el termómetro", "38 °C = 311 K y −4 °C = 269 K; la diferencia es de 42 °C, igual a 42 K."], ["Un fotón de luz violeta tiene una frecuencia de 7,5", "E ≈ 5 · 10⁻¹⁹ J: sí suelta electrones. La roja da unos 2,9 · 10⁻¹⁹ J por fotón: no, aunque sea intensa."], ["Un panel solar de 400 W recibe sol pleno", "60 kWh por mes; sí alcanza para la heladera (30 kWh por mes); hacen falta 5 paneles."], ["Un rayo de luz llega a un espejo formando 35°", "Se refleja a 35° de la normal."], ["Un riel de acero mide 12 m un día de 10 °C", "ΔL = 0,000012 · 12 · 30 ≈ 0,0043 m, unos 4,3 mm."], ["Un skater de 50 kg baja por una rampa de 2 m", "Sin rozamiento, v ≈ 6,3 m/s; con 5 m/s, se transformaron 980 − 625 = 355 J."], ["Una bici recorre 600 m en 2 minutos", "5 m/s = 18 km/h; 3 km en 600 s (10 minutos)."], ["Una bomba sube 500 litros de agua (500 kg)", "W = 500 · 9,8 · 8 = 39 200 J; P = 39 200 / 120 ≈ 327 W."], ["Una espira de 0,02 m² está en un campo", "Φ = 0,01 Wb; ε = 0,01 / 0,1 = 0,1 V; en la mitad del tiempo, 0,2 V."], ["Una lámpara LED consume 10 J por segundo", "LED: 40 %; incandescente: 5 %. El resto se transforma en calor."], ["Una lámpara LED de 9 W da la misma luz", "LED: 1,35 kWh por mes; incandescente: 9 kWh por mes."], ["Una moto parte del semáforo y a los 5 s va", "a = 3 m/s²; a los 8 s va a 24 m/s, unos 86 km/h."], ["Una nave viaja a 0,8 de la velocidad de la luz y en la Tierra", "Para la tripulación pasan 10 · 0,6 = 6 años; la tripulación vuelve más joven."], ["Una nave viaja a 0,8 veces la velocidad de la luz. Si el reloj", "En la Tierra pasan 6 / 0,6 = 10 minutos; a 0,99 de la velocidad de la luz, unos 42,5 minutos."], ["Una persona de 60 kg sube una escalera de 3 m", "W = 60 · 9,8 · 3 = 1764 J; P = 441 W; caminando, el trabajo es el mismo y la potencia baja a 147 W."], ["Una radio de FM transmite en 100 MHz", "λ = 3 m para la radio y unos 0,77 m para la nota la."], ["calculan cuánto tardaría en llegar a Marte", "La sonda tarda unos 234 días (casi 8 meses); la señal, 750 s (12,5 minutos)."], ["calculan la presión del agua en el fondo de una pileta", "19 600 Pa (sin contar la atmosférica); en el gato hacen falta unos 98 N; el empuje es de 490 N."], ["comparan fotones de luz infrarroja", "Energías aproximadas: infrarroja 2,0 · 10⁻¹⁹ J, roja 2,8 · 10⁻¹⁹ J, violeta 5,0 · 10⁻¹⁹ J y ultravioleta 6,6 · 10⁻¹⁹ J; solo la violeta y la ultravioleta arrancan electrones."], ["comparan tres formas de abastecer a 1000 casas", "Hacen falta 250 000 kWh por mes (3000 MWh por año); el resto depende de los datos que encuentren."], ["en un recital, el sonido llega a la última fila", "v = 170 / 0,5 = 340 m/s; λ ≈ 0,77 m."], ["en una central hidroeléctrica el agua cae 50 m", "4 900 000 J por segundo (4,9 MW); con 80 %, unos 3,9 MW eléctricos."], ["en una habitación hay una lámpara de 10 W", "Corrientes de unos 0,05 A, 0,09 A y 1,36 A; total, 1,5 A. La computadora consume 36 kWh por mes."], ["explican con la ley de Faraday qué cambios", "N₂ / N₁ = 12 / 220 ≈ 0,055: unas 18 vueltas en el primario por cada vuelta del secundario."], ["la fisión de 1 kg de uranio-235 libera", "8 · 10¹³ / 5 · 10⁷ = 1,6 millones de veces más energía."], ["para el mate se calienta 1 kg de agua", "Q = 1 · 4186 · 60 ≈ 251 000 J; como mínimo, unos 126 s (2 minutos)."], ["un ascensor de 600 kg sube 15 m en 20 s", "W = 88 200 J; P = 4410 W; en 10 s, el mismo trabajo y el doble de potencia (8820 W)."], ["un auto de 1000 kg que va a 72 km/h frena", "a = 5 m/s² (de frenado); F = 5000 N; el pasajero necesita 300 N."], ["un carrito de montaña rusa de 300 kg parte", "Abajo, unos 19,8 m/s; a 5 m de altura, unos 17,1 m/s."], ["un colectivo sale de la parada, acelera durante 10 s", "54 km/h = 15 m/s; tramos de 75 m, 1800 m y 37,5 m: en total, unos 1912 m."], ["un rayo de luz pasa del aire al agua formando 45°", "sen r = sen 45° / 1,33 ≈ 0,53: el ángulo de refracción es de unos 32°."], ["una nave viaja a la estrella más cercana, a 4,2", "Desde la Tierra, unos 4,7 años; para la tripulación, unos 2 años."], ["¿Cuánto calor hace falta para calentar 1,5 kg", "Q = 1,5 · 4186 · 60 ≈ 377 000 J; como mínimo, unos 188 s (algo más de 3 minutos)."]];
  /* «Una clase»: la tabla de datos y las preguntas para orientar, propias del tema (desde la versión 172) */
  const ORI = {
    cine: {t: a => a === "7" ? "el tiempo (s), la distancia recorrida (m) y la rapidez (m/s)" : "el tiempo (s), la posición (m) y la velocidad (m/s)",
      q: ["Si el móvil va el doble de rápido, ¿qué pasa con la distancia que recorre en el mismo tiempo?", "¿Qué hay que medir para saber su velocidad y con qué instrumento?", "¿La posición cambia lo mismo en cada segundo? ¿Cómo se ve eso en la tabla?"]},
    din: {t: () => "la fuerza neta (N), la masa (kg) y la aceleración (m/s²)",
      q: ["Si empujamos con la misma fuerza un carrito vacío y uno lleno, ¿cuál acelera más?", "Cuando las fuerzas se equilibran, ¿el objeto se detiene o sigue igual?", "Si duplicamos la fuerza, ¿qué pasa con la aceleración? ¿Lo muestra la tabla?"]},
    emec: {t: () => "la altura (m), la velocidad (m/s) y las energías cinética, potencial y total (J)",
      q: ["¿Dónde va más rápido el patinador y dónde tiene más energía potencial?", "Si lo soltamos desde el doble de altura, ¿llega abajo con el doble de velocidad?", "Con rozamiento, ¿adónde va la energía que falta?"]},
    calor: {t: () => "la masa de agua (kg), la temperatura inicial y la final (°C) y el tiempo de calentamiento (s)",
      q: ["Si calentamos el doble de agua con el mismo fuego, ¿tarda el doble en llegar a la misma temperatura?", "¿Calor y temperatura son lo mismo? ¿Cómo lo muestra lo que hicimos?", "Cuando el agua hierve, ¿sigue subiendo la temperatura aunque sigamos calentando?"]},
    ener: {t: () => "la altura (m), la velocidad (m/s) y las energías cinética, potencial y térmica (J)",
      q: ["¿En qué otra forma de energía se transforma la energía del movimiento?", "Si la energía se conserva, ¿por qué decimos que «se gasta»?", "¿Qué parte de la energía ya no se puede aprovechar y por qué?"]},
    soc: {t: () => "la fuente, la energía que entrega (J o kWh), la parte útil y la que se disipa",
      q: ["¿Qué fuente entrega más energía útil para encender la lamparita?", "¿Dónde se pierde energía en cada cadena de transformaciones?", "¿Cuáles de estas fuentes se usan en Tucumán y cuáles son renovables?"]},
    elec: {t: () => "la tensión (V), la corriente (A) y la resistencia (Ω)",
      q: ["Si agregamos una lamparita en serie, ¿las dos brillan más, menos o igual que una sola?", "¿Dónde conectamos el amperímetro y dónde el voltímetro?", "¿Se cumple V = I · R con los datos de la tabla?"]},
    emag: {t: () => "la cantidad de vueltas de la bobina, cómo se mueve el imán y la tensión inducida (V)",
      q: ["Si el imán queda quieto dentro de la bobina, ¿se enciende la lamparita?", "¿Qué pasa con la tensión si movemos el imán más rápido o usamos más vueltas?", "¿De dónde sale la energía que enciende la lamparita?"]},
    ondas: {t: () => "la frecuencia (Hz), la longitud de onda (m) y la velocidad (m/s)",
      q: ["Si aumentamos la frecuencia, ¿qué pasa con la longitud de onda?", "¿La amplitud cambia la velocidad de la onda?", "¿Qué viaja por la cuerda: la cuerda o la energía?"]},
    optica: {t: () => "el ángulo de incidencia (°), el ángulo de refracción (°) y los medios (aire, agua, vidrio)",
      q: ["Cuando la luz pasa del aire al agua, ¿se acerca o se aleja de la normal?", "¿Hay algún ángulo en el que la luz no se desvía?", "¿Por qué una pajita en un vaso con agua parece quebrada?"]},
    fluidos: {t: () => "la profundidad (m), la densidad del líquido (kg/m³) y la presión (Pa)",
      q: ["¿La presión en el fondo depende de la forma del recipiente o solo de la profundidad?", "Si cambiamos el agua por un líquido más denso, ¿qué pasa con la presión a la misma profundidad?", "¿Por qué al bucear se sienten los oídos?"]},
    moderna: {t: () => "el color de la luz, su frecuencia (Hz), la energía de cada fotón (J) y si la calculadora funciona o no",
      q: ["¿Funciona la calculadora con cualquier color de luz si la luz es muy intensa?", "¿Qué importa más: la cantidad de luz o el color?", "¿Por qué la luz ultravioleta quema la piel y la roja no?"]},
    nuclear: {t: () => "el paso de la reacción, las fichas que caen en cada paso y el tiempo total (s), en la fila simple y en el árbol",
      q: ["¿En qué caso caen más fichas en el mismo tiempo: en la fila o en el árbol?", "¿Qué representa cada ficha y qué representa el empujón?", "¿Cómo se controla una reacción en cadena en una central nuclear?"]},
    relat: {t: () => "la velocidad del tren (como fracción de la velocidad de la luz), el tiempo que marca el reloj del tren y el que se mide desde el andén",
      q: ["¿Qué recorrido del pulso de luz es más largo: el que ve el pasajero o el que ve alguien en el andén?", "Si la luz va siempre a la misma velocidad, ¿qué tiene que cambiar?", "¿Por qué no notamos este efecto cuando viajamos en colectivo?"]},
    astro: {t: () => "el planeta, su distancia al Sol (millones de km), los cuadraditos de papel y el tiempo que tarda la luz en llegar",
      q: ["¿Qué planeta creen que queda más lejos del anterior?", "¿Cuántos cuadraditos ocuparía la estrella más cercana?", "¿Por qué en los dibujos de los libros los planetas aparecen tan juntos?"]}
  };
  function enOrientar(o, L, a){
    const M = L.map(x => ORI[x.id]).filter(Boolean);
    if (!M.length || typeof o.desarrollo !== "string") return;
    const tab = M.map(m => m.t(a)).join("; y en otra tabla, ");
    const q = M.length > 1 ? [M[0].q[0], M[0].q[1], M[1].q[0], M[1].q[1]] : M[0].q;
    o.desarrollo = lineas(o.desarrollo).map(l => {
      if (/^\s*-\s*Identifican las magnitudes que intervienen, registran los datos en una tabla/i.test(l))
        return `- Registran los datos en una tabla con ${tab}. La unidad va en el encabezado de cada columna, no al lado de cada número.`;
      if (/^\s*-\s*Preguntas para orientar: «¿Qué creen que va a pasar\? ¿Por qué\?»/.test(l))
        return `- Preguntas para orientar: ${q.map(x => `«${x}»`).join(" ")}`;
      return l;
    }).join("\n");
  }

  function enResultados(o){
    for (const k of ["desarrollo", "cierre", "sc2_a", "sc3_a", "sc4_a"]){
      if (typeof o[k] !== "string" || !o[k] || o[k].includes("Resultado para controlar")) continue;
      const S = lineas(o[k]), out = [];
      for (const l of S){
        out.push(l);
        if (!/^\s*-/.test(l)) continue;
        const r = RES.find(([p]) => l.includes(p));
        if (r) out.push(`- Resultado para controlar: ${r[1]}`);
      }
      o[k] = out.join("\n");
    }
  }

  /* temas puntuales: arregla lo que la página armó para otro tema antes de que pasen los demás pasos */
  function ajustarPuntual(o, x, L){
    const campos = Object.keys(o).filter(k => typeof o[k] === "string" && o[k] && !/^an\d/.test(k));
    /* «Ley de gravitación universal» tomaba los saberes de «el universo, el Sistema Solar y las estrellas» */
    if (x.id === "gravi" && L.length === 1) for (const k of campos) o[k] = o[k]
      .replace(/a partir del universo, el Sistema Solar y las estrellas/g, "a partir de las masas y las distancias")
      .replace(/¿Cómo se relacionan el universo y el Sistema Solar\?/g, "¿Cómo se relacionan la fuerza, las masas y la distancia?")
      .replace(/el universo, el Sistema Solar y las estrellas|el Sistema Solar y las estrellas|\bel universo\b/gi, "la ley de gravitación universal")
      .replace(/\bdel universo\b/g, "de la ley de gravitación universal");
    /* clase 3 de la secuencia: una pregunta del tema para anticipar y la experiencia de la clase 2 con un cambio */
    if (typeof o.sc3_a === "string") o.sc3_a = lineas(o.sc3_a).map(l => l
      .replace(/^(\s*-\s*Situación para anticipar: )el docente presenta un ejemplo cotidiano .+ y cada estudiante escribe qué cree que va a pasar y por qué, antes de discutirlo en grupo\.$/, (m, p) => x.oq && x.oq[0] ? `${p}«${x.oq[0]}» Cada estudiante escribe su respuesta y la justifica antes de discutirla en grupo.` : m)
      .replace(/^(\s*-\s*)Experiencia sencilla con materiales del aula.*$/, (m, p) => `${p}Segunda parte de la experiencia de la clase anterior: cada grupo elige una sola cosa para cambiar, anticipa qué va a pasar, repite la medición o la observación y compara los dos resultados en una tabla.`)).join("\n");
    if (x.an){
      for (const k of campos) o[k] = lineas(o[k]).map(l => l
        .replace(/^(\s*-\s*Situación para anticipar: )el docente presenta un ejemplo cotidiano .+ y cada estudiante escribe qué cree que va a pasar y por qué, antes de discutirlo en grupo\.$/, (m, p) => `${p}«${x.an}» Cada estudiante escribe su respuesta y la justifica antes de discutirla en grupo.`)
        .replace(/^- Se plantea al grupo una situación cotidiana vinculada con .+ y se pregunta: «¿Qué ocurre\? .+$/, `- Se plantea al grupo una situación para anticipar: «${x.an}» Cada estudiante anota su respuesta en la carpeta.`)).join("\n");
    }
    if (x.ph !== undefined && L.length === 1){
      let viejo = "", url = "";
      for (const k of campos){ const m = o[k].match(/«([^»]+)» \(PhET, Universidad de Colorado\)/); if (m && !viejo) viejo = m[1]; const u = o[k].match(/phet\.colorado\.edu\/es\/simulations\/([a-z0-9-]+)/); if (u && !url) url = u[1]; }
      if (!viejo && !url) return;
      for (const k of campos){
        if (x.ph) o[k] = o[k].replace(/«[^»]+» \(PhET, Universidad/g, `«${x.ph[0]}» (PhET, Universidad`).replace(/(PhET, Universidad de Colorado\. )[^.]+?(\. Disponible)/g, `$1${x.ph[0]}$2`)
          .replace(/(phet\.colorado\.edu\/es\/simulations\/)[a-z0-9-]+/g, `$1${x.ph[1]}`);
        else o[k] = lineas(o[k])
          .map(l => /^-\s*En pequeños grupos trabajan con la simulación «[^»]+» \(PhET/.test(l) ? `- ${x.exp}. Antes de hacerla, cada grupo anota qué espera que pase; después lo compara con lo observado.`
            : /^-\s*Simulación «[^»]+» \(PhET, Universidad de Colorado\): los estudiantes/.test(l) ? "- Experiencia sencilla con materiales del aula sobre el tema: antes de hacerla, cada grupo anota qué cree que va a pasar."
            : l.replace(/; Simulación «[^»]+» \(PhET, Universidad de Colorado\): https:\/\/phet\S+?(?=;|\.?$)/, ""))
          .filter(l => !(/^-\s*(Simulación «[^»]+» \()?PhET, Universidad de Colorado/.test(l) && l.includes("phet.colorado.edu"))).join("\n");
      }
    }
  }

  function sumar(o, ctx){
    /* la página pasaba a minúscula la primera letra de las siglas: «Aplicación: mRU y MRUV» */
    if (ctx && ctx.materia === "fisica") for (const k in o) if (typeof o[k] === "string" && o[k].includes("mRU")) o[k] = o[k].replace(/\bmRU(V?)\b/g, "MRU$1");
    if (!o || !ctx || ctx.materia !== "fisica") return o;
    let modo = ""; try { modo = typeof state !== "undefined" && state ? state.modo : ""; } catch (e) {}
    if (modo === "anual"){ enAnual(o); try { enAnual2(o, String(ctx.anio || "")); } catch (e) { try { window.registrarError && window.registrarError("fisicaAnual", e, "aviso"); } catch (e2) {} } return o; }
    if (!ctx.tema) return o;
    if (modo !== "clase" && modo !== "secuencia" && modo !== "proyecto") return o;
    const tn = norm(ctx.tema), a = String(ctx.anio || "");
    const L = temas(tn);
    if (!L.length) return o;
    try { arreglarDimensiones(o, norm([].concat(ctx.saberes || []).join(" "))); } catch (e) {}
    /* «Circuitos en serie y en paralelo»: la página ponía «y el en paralelo» */
    if (/ y en /.test(tn)) for (const k in o) if (typeof o[k] === "string") o[k] = o[k].replace(/ y (?:el|la|los|las|del|de la|al) en /g, " y en ");
    try { L.filter(x => x.de).forEach(x => ajustarPuntual(o, x, L)); } catch (e) { try { window.registrarError && window.registrarError("fisica-temas", e, "aviso"); } catch (e2) {} }
    enFicha(o, L, a, tn); enEvaluacion(o, L, a, tn); enRubrica(o, L, a, tn); enInstrumentos(o, L, a, tn); enVocabulario(o, L, a, tn); enFormativa(o, L, a, tn); enSintesis(o, L, a, tn, modo); enAtencion(o, L, a, tn); enIntereses(o, L, modo); enIntegracion(o, L, a, tn, modo); enCiudadania(o, L, a, tn); enMetas(o, L, a, tn, modo);
    if (modo === "proyecto"){ enProyecto(o, L, a, tn); recursos(o, L); if (L[0].de && !proyDe(L, tn, a)) o.pregunta_g = L[0].g; return o; }
    const cambio = cambiarDisparador(o, L, tn);
    if (modo === "secuencia"){ arreglarSim(o, tn); enAnticipar(o); }
    if (modo === "clase"){ enClase(o, L, a, tn); enClaseProblemas(o, L, a, tn); enOrientar(o, L, a); } else { enSecuencia(o, L, a, tn); enClase3(o, L, a, tn); enClase5(o, L, a, tn); enMapa(o, L, a); enMedir(o, L); enRepaso(o, L, a); }
    recursos(o, L); enResultados(o);
    /* pregunta guía: la del disparador nuevo en la secuencia, o una que se entienda sola si era corta o dependía de una imagen */
    const x = L.find(y => y.ctx && (!y.soloCtx || y.soloCtx.test(tn)));
    if (cambio && modo === "secuencia" && x) o.pregunta_g = x.ctx.q;
    else if (L[0].de) o.pregunta_g = L[0].g;
    else if (!o.pregunta_g || o.pregunta_g.length < 45 || DEBIL.test(o.pregunta_g)){
      const g = L.map(y => val(y.g, a, tn)).find(Boolean);
      if (g) o.pregunta_g = g;
    }
    sinGenericos(o, L, tn, modo);
    return o;
  }

  /* ---------- ficha del estudiante: las fórmulas del tema, como imagen, para tener a mano ----------
     Va como sección propia (sin consignas, así no cambia la numeración, la clave ni el QR), antes de las
     actividades, y solo si la ficha pide resolver o calcular. Las fórmulas se dibujan con el mismo dibujante
     de «Fórmula como imagen» (formulas.js). */
  function paraTenerAMano(M){
    if (!M || !Array.isArray(M.secs) || typeof window.lpFormulasComoImagen !== "function") return M;
    const v = id => { const e = document.getElementById(id); return String(e && e.value || "").trim(); };
    if (!/fisic/.test(norm(v("materia")))) return M;
    if (M.secs.some(s => s && s.lpFormulas)) return M;
    if (!M.secs.some(s => s && (s.sub || []).some(x => /Resolv|Calcul/i.test(String(x && x.h || ""))))) return M;
    const a = String(v("anio")), tn = norm(v("tema"));
    const L = temas(tn), B = bloqueFormulas(L, a, tn);
    if (!B) return M;
    const vs = L.filter(x => (val(x.f, a, tn) || []).length).map(x => val(x.v, a, tn)).filter(Boolean)
      .map(t => String(t).replace(/\b([A-Za-z])_([A-Za-z0-9])\b/g, "$1$2"));
    const F = window.lpFormulasComoImagen({secs: [{h: "x", sub: [{h: "Desarrollo", body: B.fs.map(f => `$${f}$`).join("\n"), figs: []}]}]});
    const figs = ((((F && F.secs || [])[0] || {}).sub || [])[0] || {}).figs || [];
    if (!figs.length) return M;
    const previas = M.secs.reduce((n, s) => n + (s && Array.isArray(s.figs) ? s.figs.filter(f => f && f.img).length : 0), 0);
    figs.forEach((f, i) => { f.n = previas + i + 1; });
    const sec = {h: "Para tener a mano", lpFormulas: true, onlyFigs: true,
      lead: `${figs.length > 1 ? "Fórmulas que podés usar" : "Fórmula que podés usar"} en los problemas. En ${figs.length > 1 ? "ellas" : "ella"}, ${vs.join("; ")}. Antes de reemplazar, fijate que los datos estén en esas unidades.`,
      figs};
    let k = M.secs.findIndex(s => s && (/^Clase \d/.test(s.h) || s.h === "Actividades"));
    if (k < 0) k = M.secs.length;
    const secs = M.secs.slice(); secs.splice(k, 0, sec);
    return {...M, secs};
  }
  try {
    if (typeof modeloFicha === "function"){
      const oF = modeloFicha;
      modeloFicha = function(){
        const M = oF.apply(this, arguments);
        try { return paraTenerAMano(fichaSecuencia(evaluacionClase5(M))); }
        catch (e) { try { window.registrarError && window.registrarError("fisica-ficha", e, "aviso"); } catch (e2) {} return M; }
      };
    }
  } catch (e) {}

  /* ---------- evaluación escrita de la clase 5 de la secuencia ----------
     Un problema nuevo (no está en las clases ni en la tarjeta de apoyo), un fenómeno para explicar con el
     vocabulario del tema y la primera idea previa (IDEAS) para decir si es cierta. Cada uno con su resolución
     para la clave del docente. */
  const EVAL = {
    cine7: {p: "Un colectivo urbano tarda 20 minutos en recorrer 8 km. ¿Cuál es su rapidez media en km/h? ¿Cuánto tardaría en recorrer 12 km a esa rapidez?",
      r: "v = 8 km / (1/3 h) = 24 km/h; 12 km a 24 km/h tardan 0,5 h, es decir, 30 minutos.",
      f: "¿Por qué en un mismo viaje el velocímetro del colectivo marca valores distintos, aunque la velocidad media del viaje sea una sola?",
      rf: "La velocidad media es el desplazamiento total dividido el tiempo total; el velocímetro marca la velocidad de cada instante, que cambia cuando el colectivo acelera, frena o para."},
    cine: {p: "Un skater parte del reposo en una calle en bajada y a los 4 s va a 6 m/s. ¿Cuál es su aceleración? ¿Qué distancia recorrió en esos 4 s?",
      r: "a = 6 / 4 = 1,5 m/s²; d = ½ · 1,5 · 4² = 12 m.",
      f: "¿Por qué en un mismo viaje el velocímetro del colectivo marca valores distintos, aunque la velocidad media del viaje sea una sola?",
      rf: "La velocidad media es el desplazamiento total dividido el tiempo total; el velocímetro marca la velocidad de cada instante, que cambia cuando el colectivo acelera, frena o para."},
    din: {p: "Un arquero detiene en 0,1 s una pelota de 0,45 kg que llega a 20 m/s. ¿Qué aceleración tiene la pelota mientras la frena? ¿Qué fuerza hacen los guantes sobre la pelota?",
      r: "a = 20 / 0,1 = 200 m/s² (de frenado); F = 0,45 · 200 = 90 N.",
      f: "¿Por qué, al saltar de un bote a la orilla, el bote se aleja hacia atrás?",
      rf: "Por la tercera ley de Newton: al saltar, la persona empuja el bote hacia atrás y el bote la empuja a ella hacia adelante con una fuerza igual y opuesta. Como el bote flota y casi no tiene rozamiento con el agua, se aleja."},
    emec: {p: "Un skater de 60 kg pasa por la parte de abajo de un half pipe a 6 m/s. Sin rozamiento, ¿qué energía cinética tiene? ¿Hasta qué altura puede subir? (g = 10 m/s²)",
      r: "Ec = ½ · 60 · 6² = 1080 J; arriba toda es potencial: h = 1080 / (60 · 10) = 1,8 m.",
      f: "¿Por qué en una montaña rusa la primera subida es la más alta de todo el recorrido?",
      rf: "Arriba el carrito tiene la mayor energía potencial; al bajar se transforma en cinética y una parte se transforma en calor por el rozamiento, así que no puede volver a subir a una altura mayor."},
    trab: {p: "Una estudiante de 50 kg sube la escalera hasta el primer piso de la escuela, 6 m más arriba, en 12 s. ¿Qué trabajo hace contra su peso? ¿Qué potencia desarrolla? (g = 10 m/s²)",
      r: "W = 50 · 10 · 6 = 3000 J; P = 3000 / 12 = 250 W.",
      f: "¿Por qué subir la escalera corriendo cansa más que subirla caminando, si se llega a la misma altura?",
      rf: "El trabajo contra el peso es el mismo (m · g · h), pero corriendo se hace en menos tiempo: la potencia es mayor."},
    calor7: {p: "En una pava hay agua a 20 °C y se calienta hasta que hierve, a 100 °C. ¿Cuántos grados subió la temperatura? ¿A cuántos kelvin equivalen 100 °C?",
      r: "Subió 100 − 20 = 80 °C; 100 °C = 100 + 273 = 373 K.",
      f: "¿Por qué en verano las veredas y el asfalto de la ciudad siguen calientes a la noche?",
      rf: "Durante el día absorben energía del Sol (radiación) y se calientan; a la noche le pasan calor al aire, que está más frío, hasta llegar al equilibrio térmico."},
    calor: {p: "Para llenar un termo se calientan 2 kg de agua de 25 °C a 75 °C. ¿Cuánto calor hace falta? (c = 4186 J/(kg·°C))",
      r: "Q = 2 · 4186 · 50 = 418 600 J.",
      f: "¿Por qué en verano las veredas y el asfalto de la ciudad siguen calientes a la noche?",
      rf: "Durante el día absorben energía del Sol (radiación) y se calientan; a la noche le pasan calor al aire, que está más frío, hasta llegar al equilibrio térmico."},
    ener: {p: "Un ventilador de 50 W transforma 35 J por segundo en movimiento del aire, y el resto en calor y sonido. ¿Cuál es su rendimiento? ¿Cuánta energía consume en 4 horas, en kWh?",
      r: "η = 35 / 50 = 0,7, es decir, 70 %; E = 0,05 kW · 4 h = 0,2 kWh.",
      f: "¿Por qué una pelota que rebota en el piso sube cada vez menos?",
      rf: "En cada bote parte de la energía mecánica se transforma en calor y sonido (y en deformar la pelota). La energía total se conserva, pero queda menos energía mecánica para subir."},
    soc: {p: "Una escuela instala 6 paneles solares de 400 W que reciben 5 horas de sol pleno por día. ¿Cuántos kWh producen en un mes de 30 días? Si la escuela consume 500 kWh por mes, ¿qué porcentaje cubren?",
      r: "6 · 0,4 kW · 5 h = 12 kWh por día; 12 · 30 = 360 kWh por mes; 360 / 500 = 72 %.",
      f: "¿Por qué en las tardes de mucho calor hay más riesgo de cortes de luz?",
      rf: "Se encienden muchos aires acondicionados a la vez y la potencia que se pide supera la que pueden entregar las centrales y las líneas: la electricidad se produce en el mismo momento en que se consume."},
    elec: {p: "Una planchita para el pelo funciona con 220 V y tiene una resistencia de 110 Ω. ¿Qué corriente circula? ¿Qué potencia tiene?",
      r: "I = 220 / 110 = 2 A; P = 220 · 2 = 440 W.",
      f: "¿Por qué si se quema una lamparita de una guirnalda vieja se apaga toda la tira, y en una casa, en cambio, se apaga solo esa lámpara?",
      rf: "En la guirnalda las lamparitas están en serie: si una se corta, se abre todo el circuito. En la casa están en paralelo: cada lámpara tiene su propio camino para la corriente."},
    emag: {p: "Al acercar un imán a una bobina, el flujo magnético que la atraviesa pasa de 0 a 0,03 Wb en 0,2 s. ¿Qué tensión media se induce? ¿Qué pasa con la tensión si el imán se acerca el doble de rápido?",
      r: "ε = 0,03 / 0,2 = 0,15 V; en la mitad del tiempo se induce el doble, 0,3 V.",
      f: "¿Cómo hace una bicicleta con dínamo para prender la luz sin pilas?",
      rf: "Al pedalear, la rueda hace girar un imán cerca de una bobina; el campo magnético que cambia induce una corriente (inducción electromagnética) que prende la luz. Si se pedalea más rápido, brilla más."},
    ondas: {p: "Un murciélago emite un sonido de 50 000 Hz. Si el sonido viaja a 340 m/s, ¿cuál es su longitud de onda? ¿Lo podemos escuchar?",
      r: "λ = 340 / 50 000 = 0,0068 m (6,8 mm). No: el oído humano escucha hasta unos 20 000 Hz; es un ultrasonido.",
      f: "¿Por qué al gritar frente a un cerro en Tafí del Valle se escucha el eco?",
      rf: "El sonido se refleja en la ladera y vuelve; como hace el camino de ida y vuelta, llega con un retraso que el oído distingue del grito original."},
    optica: {p: "La luz pasa del aire a un vidrio, donde viaja a 200 000 km/s. ¿Cuál es el índice de refracción del vidrio? ¿El rayo se acerca o se aleja de la normal?",
      r: "n = 300 000 / 200 000 = 1,5; el rayo se acerca a la normal, porque en el vidrio la luz va más lenta.",
      f: "¿Por qué en un día de mucho calor, en la ruta, parece que hay agua sobre el asfalto a lo lejos?",
      rf: "El aire muy caliente pegado al asfalto tiene un índice de refracción distinto del aire de arriba: la luz del cielo se desvía (refracción) y llega al ojo desde abajo, como si se reflejara en un charco. Es un espejismo."},
    fluidos: {p: "Una persona de 60 kg se para sobre el barro. Con zapatillas apoya 0,04 m², y parada sobre una tabla, 0,3 m². ¿Qué presión hace en cada caso? (g = 10 m/s²)",
      r: "Peso: 600 N. Con zapatillas, p = 600 / 0,04 = 15 000 Pa; sobre la tabla, p = 600 / 0,3 = 2000 Pa: por eso se hunde menos.",
      f: "¿Por qué es más fácil flotar en el agua del mar que en una pileta?",
      rf: "Por la sal, el agua de mar tiene más densidad: el mismo volumen sumergido desplaza más peso de agua, así que el empuje (ρ · g · V) es mayor y el cuerpo flota con menos parte hundida."},
    moderna: {p: "Una lámpara ultravioleta emite luz de 3 · 10⁻⁷ m de longitud de onda. ¿Cuál es su frecuencia? ¿Qué energía tiene cada fotón? (c = 3 · 10⁸ m/s; h = 6,63 · 10⁻³⁴ J·s)",
      r: "f = 3 · 10⁸ / 3 · 10⁻⁷ = 10¹⁵ Hz; E = 6,63 · 10⁻³⁴ · 10¹⁵ = 6,63 · 10⁻¹⁹ J.",
      f: "¿Por qué la luz de un control remoto no se ve a simple vista, pero sí con la cámara del celular?",
      rf: "El control emite luz infrarroja, de menor frecuencia (y fotones de menor energía, E = h · f) que la visible: el ojo no la detecta, pero el sensor de la cámara sí, y la muestra como una luz."},
    nuclear: {p: "En un reactor, la fisión de un poco de uranio hace desaparecer 0,002 g de masa. ¿Cuánta energía se libera? ¿Cuántas horas funcionaría con esa energía un caloventor de 2000 W? (c = 3 · 10⁸ m/s)",
      r: "m = 2 · 10⁻⁶ kg; E = 2 · 10⁻⁶ · (3 · 10⁸)² = 1,8 · 10¹¹ J; t = 1,8 · 10¹¹ / 2000 = 9 · 10⁷ s, unas 25 000 horas.",
      f: "¿Por qué en una radiografía el técnico sale de la sala y la persona que se hace la placa no corre peligro?",
      rf: "La dosis de una placa es muy chica y dura un instante; el técnico se aleja porque hace muchas por día y la dosis se suma. Tiempo, distancia y blindaje son las tres formas de protegerse."},
    relat: {p: "Una nave viaja tan rápido que su factor γ es 2. Si la tripulación mide que el viaje duró 3 años, ¿cuánto duró para quienes esperaban en la Tierra? ¿Quién envejeció más?",
      r: "Δt = 2 · 3 = 6 años en la Tierra; envejecieron más quienes se quedaron en la Tierra.",
      f: "¿Por qué los satélites GPS tienen que corregir la hora de sus relojes?",
      rf: "Por la relatividad: los relojes de los satélites, que se mueven muy rápido y lejos de la Tierra, marcan un tiempo distinto del de la superficie; sin esa corrección, el GPS se equivocaría varios kilómetros por día."},
    astro: {p: "Una sonda está cerca de Júpiter, a 6,3 · 10¹¹ m de la Tierra. ¿Cuánto tarda en llegarle una orden enviada por radio desde la Tierra? (las ondas de radio viajan a la velocidad de la luz, c = 3 · 10⁸ m/s)",
      r: "t = 6,3 · 10¹¹ / 3 · 10⁸ = 2100 s, es decir, 35 minutos.",
      f: "¿Por qué desde la Tierra vemos siempre la misma cara de la Luna?",
      rf: "La Luna tarda lo mismo en girar sobre sí misma que en dar una vuelta alrededor de la Tierra (rotación sincrónica), así que siempre nos muestra la misma cara."}
  };
  const evalDe = (id, a, tn) => EVAL[id === "cine" && a === "7" ? "cine7" : id === "calor" && a === "7" ? "calor7" : id === "emec" && TR(tn) ? "trab" : id];
  /* por qué no es cierta la primera idea previa de cada tema */
  const CORR = {
    cine: "No: la rapidez dice solo qué tan rápido se mueve algo; la velocidad dice además hacia dónde. Al dar una vuelta completa a la plaza, la rapidez media no es cero, pero la velocidad media sí, porque se vuelve al mismo lugar.",
    din: "No: un cuerpo en movimiento sigue moviéndose sin que nada lo empuje (inercia). La fuerza cambia el movimiento; si algo se frena es porque hay rozamiento.",
    emec: "No: la energía no desaparece, se transforma; por ejemplo, en calor por el rozamiento.",
    trab: "No: si la bolsa no se mueve no hay desplazamiento, y el trabajo es cero, aunque los brazos se cansen.",
    calor: "No: la temperatura indica cuánto se agitan las partículas de un cuerpo; el calor es la energía que pasa de un cuerpo más caliente a uno más frío.",
    ener: "No: la energía se transforma y se conserva; lo que pasa es que se degrada en formas menos aprovechables, como el calor.",
    soc: "No: también tiene impacto (paneles y baterías que hay que reciclar, represas que inundan valles, terreno ocupado), aunque en general menor que el de los combustibles fósiles.",
    elec: "No: la corriente es la misma antes y después de la lámpara; lo que la lámpara transforma es la energía, en luz y calor.",
    emag: "No: atraen al hierro, al níquel, al cobalto y a algunas aleaciones, pero no al aluminio, al cobre ni al oro.",
    ondas: "No: la onda transporta energía, no materia; el aire o el agua vibran en su lugar.",
    optica: "No: vemos porque la luz que sale de una fuente o se refleja en los objetos llega a nuestros ojos.",
    fluidos: "No: la presión depende de la profundidad y de la densidad del líquido (p = ρ · g · h), no de la cantidad de agua.",
    moderna: "No: la intensidad indica cuántos fotones llegan; la energía de cada fotón depende de la frecuencia (E = h · f).",
    nuclear: "No: depende del tipo de radiación, de la dosis y del tiempo de exposición; la de una radiografía o la radiación natural son muy chicas.",
    relat: "No: la relatividad dice que la velocidad de la luz y las leyes de la física son las mismas para todos; lo que cambia según quién mide son los tiempos y las distancias.",
    astro: "No: las estaciones se deben a la inclinación del eje de la Tierra. En enero, cuando es verano en Tucumán, la Tierra está más cerca del Sol que en julio."
  };
  const corrDe = (id, tn) => CORR[id === "emec" && TR(tn) ? "trab" : id];
  const PRE_E = "Explicá con el vocabulario del tema: ";
  function evaluacionClase5(M){
    if (!M || !Array.isArray(M.secs)) return M;
    const v = id => { const e = document.getElementById(id); return String(e && e.value || "").trim(); };
    if (!/fisic/.test(norm(v("materia")))) return M;
    const a = String(v("anio")), tn = norm(v("tema")), L = temas(tn);
    if (!L.length) return M;
    const E1 = evalDe(L[0].id, a, tn), E2 = evalDe((L[1] || L[0]).id, a, tn) || E1;
    if (!E1) return M;
    const conF = L.some(x => (val(x.f, a, tn) || []).length);
    const idea = (val(IDEAS[L[0].id], a, tn) || [])[0];
    const secs = M.secs.map(s => {
      if (!s || !Array.isArray(s.sub)) return s;
      const k = s.sub.findIndex(x => /Resolvé la actividad de evaluación que te entrega tu docente/.test(String(x && x.h || "")));
      if (k < 0) return s;
      const nuevos = [];
      if (conF) nuevos.push({h: PRE_R + E1.p, lineas: 7});
      nuevos.push({h: PRE_E + E2.f, lineas: 5});
      if (idea) nuevos.push({h: `¿Es cierto que ${idea}? Justificá tu respuesta.`, lineas: 4});
      const sub = s.sub.slice(); sub.splice(k, 1, ...nuevos);
      sub.forEach((x, i) => { x.h = `${i + 1}. ` + String(x.h).replace(/^\d+\.\s+/, ""); });
      return {...s, sub};
    });
    return {...M, secs};
  }
  /* por qué no es cierta la segunda idea previa (ticket de salida de la clase 3) */
  const CORR2 = {
    cine: "No: en el punto más alto de una pelota lanzada hacia arriba la velocidad es cero, pero la aceleración sigue siendo la de la gravedad (9,8 m/s²); por eso vuelve a caer.",
    din: "No: sin aire, todos los cuerpos caen con la misma aceleración (9,8 m/s²). Si una hoja cae más despacio es por el rozamiento con el aire.",
    emec: "No: puede tener energía potencial, como un libro arriba de un ropero, además de energía química o térmica.",
    trab: "No: la potencia depende también del tiempo (P = W / t); quien hace menos trabajo, pero más rápido, puede desarrollar más potencia.",
    calor: "No: lo que pasa es calor, siempre del cuerpo más caliente al más frío. El metal se siente frío porque conduce bien y le saca calor rápido a la mano.",
    ener: "No: depende del rendimiento. Una LED de 9 W ilumina como una incandescente de 60 W porque transforma más energía en luz y menos en calor.",
    soc: "No: el enchufe es la punta de la red. Detrás hay centrales (térmicas, hidroeléctricas, solares, eólicas o nucleares) que transforman otra energía en electricidad casi en el mismo momento en que se consume.",
    elec: "No: la pila guarda energía química y produce una tensión; la corriente circula solo mientras el circuito está cerrado.",
    emag: "No: una corriente produce un campo magnético (experiencia de Oersted) y un campo magnético que cambia induce corriente (Faraday). Así funcionan los motores, los generadores y los transformadores.",
    ondas: "No: el sonido es una onda mecánica y necesita un medio (aire, agua o un sólido); en el vacío no se propaga. La luz sí viaja por el vacío.",
    optica: "No: en un espejo plano la imagen se forma detrás del espejo, a la misma distancia a la que está el objeto delante.",
    fluidos: "No: depende de la densidad. Un cuerpo flota si el empuje (el peso del agua que desplaza) alcanza a igualar su peso, como un barco de acero.",
    moderna: "No: ese es un modelo antiguo. Hoy se describe a los electrones por niveles de energía y regiones donde es probable encontrarlos (orbitales), no por trayectorias.",
    nuclear: "No: irradiar no es contaminar. La radiación gamma atraviesa el instrumental y no lo vuelve radiactivo, como una radiografía no deja radiactiva a la persona.",
    relat: "No: el GPS tiene que corregir sus relojes por la relatividad, y los muones que se forman en la atmósfera llegan al suelo gracias a la dilatación del tiempo.",
    astro: "No: se deben a que vemos iluminada una parte distinta de la Luna según dónde está en su vuelta alrededor de la Tierra; la sombra de la Tierra solo aparece en los eclipses de Luna."
  };

  /* ---------- ficha de la secuencia, clases 2 a 4: consignas del tema en lugar de las genéricas ----------
     «Respondé… la pregunta clave de la clase (ticket de salida)» pasa a ser el ticket de esa clase;
     «Explicá con tus palabras qué aprendiste sobre…» pasa a ser la pregunta de concepto (CONC) en la clase 2,
     la del segundo tema (o el cuadro de la carpeta) en la 3 y la pregunta del mapa conceptual (MAPA) en la 4;
     «Justificá: ¿dónde aparece…?» pasa a ser el problema con números de la clase 2 y de la 3, y la situación
     cercana (CERCA) en la 4. Si algo no está, la consigna queda como estaba. */
  const SING = {escriban: "escribí", Escriban: "Escribí", ordenen: "ordená", Ordenen: "Ordená", expliquen: "explicá", Expliquen: "Explicá", pasen: "pasá", Pasen: "Pasá", dibujen: "dibujá", Dibujen: "Dibujá", calculen: "calculá", Calculen: "Calculá", comparen: "compará", Comparen: "Compará"};
  const singular = t => String(t).replace(/\b(escriban|Escriban|ordenen|Ordenen|expliquen|Expliquen|pasen|Pasen|dibujen|Dibujen|calculen|Calculen|comparen|Comparen)\b/g, m => SING[m]);
  function problemaDe(txt){
    const S = lineas(txt);
    for (let i = 1; i < S.length; i++){
      if (!/^\s*-\s*Resultado para controlar:/.test(S[i])) continue;
      const m = S[i - 1].match(/«(.+)»\s*\.?\s*$/);
      if (m) return singular(m[1].trim());
    }
    return "";
  }
  function fichaSecuencia(M){
    if (!M || !Array.isArray(M.secs)) return M;
    const v = id => { const e = document.getElementById(id); return String(e && e.value || "").trim(); };
    if (!/fisic/.test(norm(v("materia")))) return M;
    const a = String(v("anio")), tn = norm(v("tema")), L = temas(tn);
    if (!L.length) return M;
    const conc = L.map(x => val(CONC[x.id], a, tn)).filter(Boolean);
    const cerca = L.map(x => val(CERCA[x.id], a, tn)).filter(Boolean)[0];
    const MP = MAPA[L[0].id];
    const palabras = MP ? MP.c.map(c => c.replace(/\s*\([^)]*\)/g, "").trim()).filter(c => c && !/^[A-Z]{1,4}$/.test(c)).slice(0, 6) : [];
    const puestos = [];
    const secs = M.secs.map(sec => {
      const n = +((String(sec && sec.h || "").match(/^Clase (\d+)/) || [])[1]);
      if (!n || n > 4 || !Array.isArray(sec.sub)) return sec;
      const act = v(`sc${n}_a`);
      let sub = sec.sub.map(x => ({...x}));
      const cambiar = (re, h, lineas) => {
        const x = sub.find(y => re.test(String(y.h)));
        if (!x) return;
        if (h === null){ sub = sub.filter(y => y !== x); return; }
        x.h = h; if (lineas) x.lineas = lineas;
      };
      if (n === 1){
        const ideas = val(IDEAS[L[0].id], a, tn) || [];
        if (ideas.length >= 2) cambiar(/Explicá con tus palabras qué aprendiste sobre/, `¿Estás de acuerdo con estas frases? Respondé sí o no y explicá por qué; al final de la secuencia vas a volver a mirar lo que pusiste: a) ${may(ideas[0])}. b) ${may(ideas[1])}.`, 6);
        const it = L.map(x => val(INT[x.id], a, tn)).find(x => x && x.t);
        const j = sub.find(y => /Justificá: ¿dónde aparecen? (.+?) en tu vida cotidiana/.test(String(y.h)));
        if (it && j){
          const nom = String(j.h).match(/Justificá: ¿dónde aparecen? (.+?) en tu vida cotidiana/)[1];
          j.h = `Elegí una de estas situaciones y contá qué creés que tiene que ver con ${nom}: ${it.t}.`;
        }
      }
      if (n === 3){
        const ex = ((act.match(/-\s*Experiencia:\s*(.+)$/m) || [])[1] || "").split(/\.\s*(?:Antes\b|Después\b)|;\s*después\b/)[0].trim();
        if (ex) cambiar(/¿Qué fue lo que más les sorprendió de lo que observamos/, `Experiencia de la clase: ${ex.replace(/\.$/, "")}. Antes de hacerla, anotá qué creés que va a pasar; después escribí qué pasó y explicalo con lo trabajado en clase.`, 6);
      }
      const tk = (act.match(/Ticket de salida:\s*«([^»]+)»/) || [])[1];
      if (tk) cambiar(/Respondé en pocas líneas la pregunta clave de la clase/, `Ticket de salida: ${tk.trim().replace(/([^.?!])$/, "$1.")}`);
      const EXP = /Explicá con tus palabras qué aprendiste sobre/;
      if (n === 2 && conc[0]) cambiar(EXP, conc[0]);
      if (n === 3) cambiar(EXP, conc[1] || "Completá el cuadro de la clase: cada concepto con su definición en tus palabras, la fórmula y la unidad (si tiene) y un ejemplo de la vida cotidiana.", conc[1] ? 0 : 6);
      if (n === 4 && MP){
        const yaEsta = sub.some(y => String(y.h).includes(MP.q));
        cambiar(EXP, `Armá en la carpeta el mapa conceptual de la secuencia${yaEsta ? "" : ` para responder «${MP.q}»`}: uní con flechas al menos cuatro de estas palabras, con un verbo en cada flecha: ${palabras.join(", ")}.`, 6);
      }
      const JUS = /^\d+\.\s*Justificá: ¿dónde aparece/;
      if (n === 2 || n === 3){ const pr = problemaDe(act); if (pr){ cambiar(JUS, PRE_R + pr, 7); puestos.push(pr); } }
      if (n === 4) cambiar(JUS, cerca || null);
      /* un problema de la clase 4 casi igual a uno de las clases 2 o 3 no se repite */
      if (n === 4){
        const clave = h => norm(String(h).replace(/^\d+\.\s*/, "").replace(PRE_R, "")).replace(/[^a-z ]/g, "").slice(0, 30);
        const antes = new Set(puestos.map(clave));
        sub = sub.filter(y => !(String(y.h).includes(PRE_R) && antes.has(clave(y.h))));
      }
      sub.forEach((x, i) => { x.h = `${i + 1}. ` + String(x.h).replace(/^\d+\.\s+/, ""); });
      return {...sec, sub};
    });
    return {...M, secs};
  }

  /* resoluciones de la evaluación, para `respuestaDe` */
  function claveEval(t){
    for (const x of Object.values(EVAL)){
      if (t.includes(x.p)) return x.r;
      if (t.includes(x.f)) return x.rf;
    }
    if (/¿Estás de acuerdo con estas frases\?/.test(t)){
      const tn = norm(String((document.getElementById("tema") || {}).value || ""));
      const an = String((document.getElementById("anio") || {}).value || "");
      for (const id of Object.keys(IDEAS)){
        const ids = val(IDEAS[id], an, tn) || [];
        if (ids[1] && t.includes(may(ids[0])) && t.includes(may(ids[1]))) return `a) ${corrDe(id, tn)} b) ${CORR2[id === "emec" && TR(tn) ? "trab" : id] || ""}`;
      }
    }
    const m = t.match(/¿Es cierto que (.+?)\?/);
    if (m){
      const tn = norm(String((document.getElementById("tema") || {}).value || ""));
      for (const id of Object.keys(IDEAS)){
        const ids = val(IDEAS[id], String((document.getElementById("anio") || {}).value || ""), tn) || [];
        if (ids[0] === m[1]) return corrDe(id, tn) || "";
        if (ids[1] === m[1]) return CORR2[id === "emec" && TR(tn) ? "trab" : id] || "";
      }
    }
    const r = RES.find(([p]) => t.includes(p));
    if (r) return r[1];
    return "";
  }

  /* ---------- clave de corrección de la ficha: el resultado de los problemas que suma este complemento ----------
     La página arma la clave con `respuestaDe`, que solo conoce sus propios problemas; acá se completan los de
     FICHA y FICHA2 (por el comienzo del enunciado). Va solo en la clave para el docente, nunca en la ficha. */
  const CLAVE = [
    ["El termómetro marca 12 °C a la mañana y 31 °C", "Subió 31 − 12 = 19 °C; a la noche marca 31 − 9 = 22 °C."],
    ["El yodo-131, que se usa en medicina nuclear", "Cada 8 días queda la mitad: 400 MBq a los 8 días, 200 MBq a los 16 y 100 MBq a los 24."],
    ["Para arrancar un electrón de un metal hacen falta 3,6", "La roja no (3 · 10⁻¹⁹ J es menos que 3,6 · 10⁻¹⁹ J), aunque sea muy intensa; la violeta sí, y le sobran 1,4 · 10⁻¹⁹ J, que el electrón se lleva como energía cinética."],
    ["Un bloque de madera de 0,001 m³ flota", "Volumen sumergido: 0,0005 m³; E = 1000 · 9,8 · 0,0005 = 4,9 N. Como flota, el peso es igual al empuje: 4,9 N."],
    ["Un buzo baja a 10 m de profundidad", "p = 1000 · 9,8 · 10 = 98 000 Pa; 98 000 / 101 300 ≈ 0,97: casi una atmósfera más."],
    ["Un carrito de 4 kg se suelta desde 5 m de altura (g = 10 m/s²) y llega abajo a 8 m/s", "Ep = 4 · 10 · 5 = 200 J; Ec = ½ · 4 · 8² = 128 J; se transformaron en calor 200 − 128 = 72 J."],
    ["Un fotón de luz roja tiene una frecuencia de 4,6", "E = 6,63 · 10⁻³⁴ · 4,6 · 10¹⁴ ≈ 3 · 10⁻¹⁹ J."],
    ["Un muón vive 2,2 microsegundos", "Δt = 7,1 · 2,2 ≈ 15,6 microsegundos: por eso llega al suelo desde la alta atmósfera."],
    ["Un núcleo de uranio-235 tiene 92 protones", "235 − 92 = 143 neutrones. El uranio-238 tiene los mismos 92 protones y 146 neutrones (3 más): son isótopos del mismo elemento."],
    ["Un rayo de luz llega a un espejo plano formando 35°", "El rayo reflejado forma 35° con la normal: el ángulo de reflexión es igual al de incidencia."],
    ["Un vaso con agua a 80 °C queda sobre la mesa", "Baja hasta 25 °C, la temperatura de la cocina; bajó 80 − 25 = 55 °C. El calor pasó del agua al aire y a la mesa, que estaban más fríos."],
    ["Una familia cambia 8 lámparas de 60 W", "Ahorra 8 · (60 − 9) = 408 W; por día, 0,408 kW · 5 h = 2,04 kWh; en el mes, 2,04 · 30 ≈ 61,2 kWh."],
    ["Una heladera vieja consume 1,5 kWh por día", "Ahorra 0,7 kWh por día: 0,7 · 365 = 255,5 kWh por año, unos 38 300 pesos (255,5 · 150 = 38 325)."],
    ["Una lámpara LED de 10 W entrega 4 J de luz", "Se transforman en calor 10 − 4 = 6 J por segundo; rendimiento: 4 / 10 = 0,4, es decir, 40 %."],
    ["Una pelota de 0,5 kg sale pateada a 20 m/s", "Ec = ½ · 0,5 · 20² = 100 J. A 10 m/s, Ec = ½ · 0,5 · 10² = 25 J: no es la mitad sino la cuarta parte, porque la velocidad va al cuadrado."],
    ["¿Cuánta energía equivale a la masa de una moneda de 5 g?", "E = 0,005 · (3 · 10⁸)² = 4,5 · 10¹⁴ J. La casa consume 3600 · 3,6 · 10⁶ ≈ 1,3 · 10¹⁰ J por año: la moneda alcanzaría para unos 35 000 años."],
    ["¿Cuánto calor hay que darle a 500 g de agua para calentarla de 20 °C a 80 °C?", "Q = 500 · 1 · 60 = 30 000 cal, unos 125 600 J."]
  ];
  try {
    if (typeof respuestaDe === "function"){
      const oR = respuestaDe;
      respuestaDe = function(txt){
        const r = oR.apply(this, arguments);
        if (r) return r;
        try {
          const t = String(txt || "");
          const x = CLAVE.find(c => t.includes(c[0]));
          return x ? x[1] : claveEval(t);
        } catch (e) { return ""; }
      };
    }
  } catch (e) {}

  /* ---------- banco de preguntas y clave de la prueba ----------
     «Traer de la planificación» (traerPreguntas) deja los «Resolvé…» como «Problema», suma los problemas con
     números de la clase (los que tienen «Resultado para controlar») y las dos ideas previas del tema como
     verdadero o falso (son falsas). En la clave de la prueba, «Desarrollo: ver criterios» pasa a ser la
     resolución cuando se conoce (respuestaDe), y «Falso» de una idea previa suma por qué no es cierta. */
  const v0 = id => { const e = document.getElementById(id); return String(e && e.value || "").trim(); };
  function problemasDe(txt){
    const S = lineas(txt), out = [];
    for (let i = 1; i < S.length; i++){
      if (!/^\s*-\s*Resultado para controlar:/.test(S[i])) continue;
      const m = S[i - 1].match(/«(.+)»\s*\.?\s*$/);
      if (m) out.push(singular(m[1].trim()));
    }
    return out;
  }
  /* opción múltiple por tema: la primera opción es la correcta; las otras salen de errores frecuentes
     (cuenta al revés, unidad sin pasar, la idea previa del tema). Al guardarlas se cambia de lugar la correcta. */
  const MC = {
    cine7: [
      ["Un colectivo recorre 30 km en media hora. ¿Cuál es su velocidad media?", ["60 km/h", "15 km/h", "30 km/h", "90 km/h"], "v = 30 km ÷ 0,5 h = 60 km/h."],
      ["Una persona camina 10 m hacia la puerta y vuelve 4 m hacia atrás. ¿Cuál es su desplazamiento?", ["6 m hacia la puerta", "14 m", "10 m hacia la puerta", "4 m hacia atrás"], "El desplazamiento es 10 − 4 = 6 m; la distancia recorrida, en cambio, es 14 m."]],
    cine: [
      ["Un auto pasa de 0 a 20 m/s en 5 s. ¿Cuál es su aceleración media?", ["4 m/s²", "100 m/s²", "0,25 m/s²", "20 m/s²"], "a = (20 − 0) ÷ 5 = 4 m/s²."],
      ["Se lanza una pelota hacia arriba. En el punto más alto, ¿qué pasa?", ["La velocidad es cero y la aceleración sigue siendo 9,8 m/s² hacia abajo", "La velocidad y la aceleración son cero", "La velocidad es la máxima de todo el recorrido", "La aceleración cambia de sentido y apunta hacia arriba"], "Arriba se detiene un instante, pero la gravedad sigue actuando: por eso vuelve a caer."]],
    din: [
      ["Sobre un carrito de 10 kg actúa una fuerza neta de 30 N. ¿Qué aceleración tiene?", ["3 m/s²", "300 m/s²", "0,33 m/s²", "40 m/s²"], "a = F ÷ m = 30 ÷ 10 = 3 m/s²."],
      ["Un disco de hockey se desliza sobre el hielo, casi sin rozamiento, después del golpe. ¿Qué fuerza horizontal lo mantiene en movimiento?", ["Ninguna: sigue moviéndose por inercia", "La fuerza del golpe, que viaja con el disco", "El peso del disco", "El aire que lo empuja desde atrás"], "Sin rozamiento no hace falta ninguna fuerza para que siga: es la primera ley de Newton."]],
    emec: [
      ["Una pelota de 0,5 kg está a 4 m de altura. ¿Cuál es su energía potencial gravitatoria? (g = 10 m/s²)", ["20 J", "2 J", "8 J", "200 J"], "Ep = m · g · h = 0,5 · 10 · 4 = 20 J."],
      ["Un carrito baja por una montaña rusa sin rozamiento. ¿Qué pasa con su energía mecánica?", ["Se mantiene igual: la potencial se transforma en cinética", "Aumenta, porque gana velocidad", "Disminuye, porque pierde altura", "Se transforma toda en calor"], "Sin rozamiento, la energía mecánica se conserva: lo que pierde de potencial lo gana de cinética."]],
    trab: [
      ["Una persona sube una caja de 20 kg a 1,5 m de altura en 3 s. ¿Qué potencia desarrolla? (g = 10 m/s²)", ["100 W", "300 W", "900 W", "10 W"], "W = m · g · h = 20 · 10 · 1,5 = 300 J; P = W ÷ t = 300 ÷ 3 = 100 W."],
      ["Una persona sostiene una bolsa quieta durante diez minutos. ¿Cuánto trabajo hace sobre la bolsa?", ["Ninguno, porque la bolsa no se desplaza", "Mucho, porque se cansa", "El peso de la bolsa por los diez minutos", "Depende de lo fuerte que sea la persona"], "Sin desplazamiento no hay trabajo (W = F · d, con d = 0), aunque los brazos se cansen."]],
    calor7: [
      ["Se mezcla agua a 20 °C con la misma cantidad de agua a 60 °C. ¿A qué temperatura queda, aproximadamente?", ["40 °C", "80 °C", "20 °C", "60 °C"], "Con la misma cantidad de agua, la temperatura queda en el medio: (20 + 60) ÷ 2 = 40 °C."],
      ["Una cuchara de metal y una de madera están toda la noche en la misma cocina. ¿Por qué la de metal se siente más fría al tocarla?", ["Porque el metal conduce mejor el calor y se lo saca más rápido a la mano", "Porque el metal está a menor temperatura que la madera", "Porque el metal le pasa frío a la mano", "Porque la madera produce calor"], "Las dos están a la misma temperatura; el metal conduce mejor el calor."]],
    calor: [
      ["¿Cuánto calor hay que darle a 200 g de agua para calentarla de 20 °C a 70 °C? (c = 1 cal/(g·°C))", ["10 000 cal", "14 000 cal", "4000 cal", "250 cal"], "Q = m · c · ΔT = 200 · 1 · (70 − 20) = 10 000 cal."],
      ["Un vaso con agua a 80 °C queda sobre la mesa de una cocina que está a 25 °C. ¿Qué pasa?", ["El agua se enfría hasta 25 °C: el calor pasa del agua al aire y a la mesa", "El agua se enfría hasta 0 °C", "El frío del aire entra al agua hasta que queda helada", "El aire y la mesa se calientan hasta 80 °C"], "El calor pasa del cuerpo más caliente al más frío hasta que las temperaturas se igualan."]],
    ener: [
      ["Una lámpara de 10 W entrega 3 J de luz por segundo. ¿Cuál es su rendimiento?", ["30 %", "70 %", "3 %", "13 %"], "Rendimiento = energía útil ÷ energía consumida = 3 ÷ 10 = 0,3, es decir, 30 %."],
      ["Cuando un auto común frena, ¿qué pasa con su energía cinética?", ["Se transforma en calor en los frenos y en las ruedas", "Desaparece", "Vuelve al tanque como combustible", "Queda guardada en el motor"], "La energía no desaparece: el rozamiento de los frenos la transforma en calor."]],
    soc: [
      ["Una heladera consume 1,2 kWh por día. ¿Cuánto consume en 30 días?", ["36 kWh", "1,2 kWh", "31,2 kWh", "360 kWh"], "1,2 kWh · 30 = 36 kWh."],
      ["¿Cuál de estas fuentes de energía es renovable?", ["La solar", "El gas natural", "El petróleo", "El carbón"], "El Sol no se agota a escala humana; el gas, el petróleo y el carbón son combustibles fósiles y se agotan."]],
    elec: [
      ["Por una lámpara conectada a 12 V circula una corriente de 2 A. ¿Cuál es su resistencia?", ["6 Ω", "24 Ω", "14 Ω", "0,17 Ω"], "R = V ÷ I = 12 ÷ 2 = 6 Ω."],
      ["En una guirnalda con las lamparitas en serie se quema una. ¿Qué pasa con las demás?", ["Se apagan todas, porque se corta el circuito", "Brillan más", "Siguen igual", "Se apagan solo las que están después de la quemada"], "En serie hay un solo camino: si se corta en un lugar, no circula corriente por ninguna."]],
    emag: [
      ["¿Cuál de estos metales no es atraído por un imán?", ["El aluminio", "El hierro", "El níquel", "El cobalto"], "Los imanes atraen al hierro, al níquel y al cobalto; al aluminio, no."],
      ["¿Qué hace que el dínamo de una bicicleta prenda la luz sin pilas?", ["Un imán que gira cerca de una bobina induce una corriente", "Una pila escondida dentro del dínamo", "El rozamiento de la rueda, que electriza el aire", "El calor de la rueda al girar"], "Un campo magnético que cambia induce corriente en la bobina (inducción electromagnética)."]],
    ondas: [
      ["Un sonido de 340 Hz viaja por el aire a 340 m/s. ¿Cuál es su longitud de onda?", ["1 m", "115 600 m", "680 m", "2 m"], "λ = v ÷ f = 340 ÷ 340 = 1 m."],
      ["¿Por qué en el espacio no se escucharía una explosión?", ["Porque el sonido necesita un medio para propagarse", "Porque el sonido viaja demasiado rápido", "Porque el frío congela el sonido", "Porque la luz de la explosión tapa el sonido"], "El sonido es una onda mecánica: en el vacío no hay nada que vibre."]],
    optica: [
      ["Una persona está parada a 3 m de un espejo plano. ¿A qué distancia de ella ve su imagen?", ["A 6 m", "A 3 m", "A 1,5 m", "Sobre el vidrio, a 0 m del espejo"], "La imagen se forma 3 m detrás del espejo: 3 + 3 = 6 m de la persona."],
      ["¿Por qué una pajita dentro de un vaso con agua parece quebrada?", ["Porque la luz cambia de dirección al pasar del agua al aire (refracción)", "Porque el agua dobla la pajita", "Porque la luz se refleja en el vidrio del vaso", "Porque los ojos no ven bien a través del agua"], "La luz se desvía al cambiar de medio, y el ojo ve la parte sumergida en otro lugar."]],
    fluidos: [
      ["¿Qué presión hace el agua a 5 m de profundidad, sin contar la atmosférica? (ρ = 1000 kg/m³, g = 10 m/s²)", ["50 000 Pa", "5000 Pa", "10 000 Pa", "50 Pa"], "p = ρ · g · h = 1000 · 10 · 5 = 50 000 Pa."],
      ["¿Por qué flota un barco de acero?", ["Porque desplaza tanta agua que el empuje iguala su peso", "Porque el acero es más liviano que el agua", "Porque el agua de mar no deja hundir el acero", "Porque el motor lo mantiene arriba"], "El empuje es el peso del agua desplazada; la forma hueca del barco desplaza mucha agua."]],
    moderna: [
      ["¿Qué color de luz tiene fotones de mayor energía?", ["Violeta", "Rojo", "Amarillo", "Todos tienen la misma energía"], "E = h · f: el violeta tiene la mayor frecuencia de la luz visible."],
      ["En el efecto fotoeléctrico, ¿qué decide si la luz arranca o no electrones de un metal?", ["La frecuencia de la luz", "Solo la intensidad de la luz", "El tiempo que se ilumina el metal", "El tamaño del metal"], "Si la frecuencia no supera la mínima del metal, no salen electrones aunque la luz sea muy intensa."]],
    nuclear: [
      ["El yodo-131 tiene un período de semidesintegración de 8 días. ¿Qué parte de una muestra queda sin desintegrarse después de 16 días?", ["La cuarta parte", "La mitad", "Nada", "La octava parte"], "16 días son dos períodos: queda la mitad de la mitad, es decir, la cuarta parte."],
      ["Después de esterilizar jeringas con radiación gamma, las jeringas…", ["no quedan radiactivas", "quedan radiactivas para siempre", "quedan radiactivas unos días", "empiezan a emitir radiación gamma"], "La radiación gamma atraviesa el material sin volverlo radiactivo, como una radiografía."]],
    relat: [
      ["Una nave viaja tan rápido que su factor γ es 2. Para los astronautas pasan 5 años. ¿Cuántos años pasan en la Tierra?", ["10 años", "2,5 años", "5 años", "7 años"], "Δt = γ · Δt₀ = 2 · 5 = 10 años."],
      ["¿Por qué hay que corregir los relojes de los satélites GPS?", ["Por los efectos de la relatividad sobre el paso del tiempo", "Porque el frío del espacio los atrasa", "Porque cada país tiene otra hora", "Porque se les gastan las pilas"], "Los relojes en órbita marchan a otro ritmo por la velocidad y por la gravedad; sin corregirlos, el GPS se equivocaría en kilómetros por día."]],
    astro: [
      ["La Luna está a unos 3,84 · 10⁸ m de la Tierra. ¿Cuánto tarda en llegarnos la luz que refleja? (c = 3 · 10⁸ m/s)", ["Unos 1,3 s", "Unos 8 minutos", "Unos 1,2 · 10¹⁷ s", "Llega en el mismo instante"], "t = d ÷ c = 3,84 · 10⁸ ÷ (3 · 10⁸) ≈ 1,3 s."],
      ["¿Por qué la Luna tiene fases?", ["Porque vemos iluminada una parte distinta según dónde está en su vuelta alrededor de la Tierra", "Porque la sombra de la Tierra la va tapando", "Porque las nubes tapan una parte", "Porque la Luna cambia de forma"], "El Sol ilumina siempre media Luna; desde la Tierra vemos más o menos de esa mitad según su posición."]]
  };
  const mcDe = (id, a, tn) => MC[id === "cine" && a === "7" ? "cine7" : id === "calor" && a === "7" ? "calor7" : id === "emec" && TR(tn) ? "trab" : id] || [];
  /* la correcta va en un lugar que depende del enunciado, para que no quede siempre primera */
  function opcionesMC([e, op]){
    let k = 0; for (const ch of e) k = (k * 31 + ch.charCodeAt(0)) >>> 0;
    k %= op.length;
    const o = op.slice(1); o.splice(k, 0, op[0]);
    return {e, op: o, ok: k};
  }
  function ideaCorr(t){
    const nt = norm(t), tn = norm(v0("tema")), an = v0("anio");
    for (const id of Object.keys(IDEAS)){
      const ids = val(IDEAS[id], an, tn) || [];
      if (ids[0] && nt.includes(norm(ids[0]))) return corrDe(id, tn) || "";
      if (ids[1] && nt.includes(norm(ids[1]))) return CORR2[id === "emec" && TR(tn) ? "trab" : id] || "";
    }
    return "";
  }
  try {
    if (typeof traerPreguntas === "function"){
      const oT = traerPreguntas;
      traerPreguntas = function(){
        let fis = false, antes = [];
        try {
          fis = /fisic/.test(norm(v0("materia"))) && temas(norm(v0("tema"))).length > 0;
          antes = leerLista(PREG_KEY, []).map(x => x.id);
        } catch (e) { fis = false; }
        const r = oT.apply(this, arguments);
        if (!fis) return r;
        try {
          const a = v0("anio"), tn = norm(v0("tema")), L = temas(tn);
          const ya = new Set(antes);
          let cambio = 0;
          /* el cierre de la ficha («Antes de irte…») y el ticket «¿Es cierto que…?» ya van al banco como verdadero o falso */
          const todas = leerLista(PREG_KEY, []), ideas = (val(IDEAS[L[0].id], a, tn) || []).slice(0, 2).map(norm), base = todas.filter(q => ya.has(q.id) || !(/^Antes de irte, respondé:/.test(q.e) || (/^¿Es cierto que/.test(q.e) && ideas.some(i => norm(q.e).includes(i)))));
          let l = base.map(q => {
            if (!ya.has(q.id) && q.tipo === "des" && q.e.startsWith(PRE_R)){ cambio++; return {...q, tipo: "prob"}; }
            return q;
          });
          const modo = (window.state || (typeof state !== "undefined" ? state : {})).modo;
          const campos = modo === "secuencia" ? ["sc2_a", "sc3_a", "sc4_a"] : modo === "clase" ? ["desarrollo", "cierre"] : [];
          const extra = [];
          campos.forEach(c => problemasDe(v0(c)).forEach(pr => extra.push({tipo: "prob", e: PRE_R + pr, ok: ""})));
          (val(IDEAS[L[0].id], a, tn) || []).slice(0, 2).forEach(i => extra.push({tipo: "vf", e: may(i) + ".", ok: "F"}));
          const usadas = new Set();
          L.forEach(x => mcDe(x.id, a, tn).forEach(q => { if (usadas.has(q[0])) return; usadas.add(q[0]); extra.push({tipo: "mc", ...opcionesMC(q)}); }));
          const clave = e => norm(String(e).replace(PRE_R, "")).replace(/[^a-z0-9 ]/g, "").slice(0, 30);
          const hay = new Set(l.map(x => clave(x.e)));
          const nuevas = [];
          extra.forEach(q => { const k = clave(q.e); if (hay.has(k)) return; hay.add(k); nuevas.push({id: nuevoIdC("q"), op: [], ...q, pts: "", tema: v0("tema"), materia: v0("materia")}); });
          /* resolución esperada (el campo `r` del banco, el mismo que usan «Problemas de Física»): sale en la
             clave de la prueba («Resoluciones») y en la práctica por QR, después de responder */
          const conR = q => {
            if (q.r) return q;
            let res = "";
            if (q.tipo === "mc"){ const m = Object.values(MC).flat().find(x => x[0] === q.e); res = m && m[2] ? `${m[1][0]}. ${m[2]}` : ""; }
            else if (q.tipo === "vf"){ const c = ideaCorr(q.e); res = c ? "Es falsa. " + may(c.replace(/^No:\s*/, "")) : ""; }
            else res = respuestaDe(q.e) || "";
            return res ? {...q, r: res} : q;
          };
          l = l.map(q => ya.has(q.id) ? q : conR(q));
          nuevas.forEach((q, i) => { nuevas[i] = conR(q); });
          if (base.length === todas.length && !cambio && !nuevas.length && !l.some(q => !ya.has(q.id) && q.r)) return r;
          guardarLista(PREG_KEY, [...nuevas, ...l]);
          renderPreg();
          const np = cambio + nuevas.filter(q => q.tipo === "prob").length, nv = nuevas.filter(q => q.tipo === "vf").length, nm = nuevas.filter(q => q.tipo === "mc").length;
          const partes = [np ? `${np} problema${np > 1 ? "s" : ""} con la resolución en la clave` : "", nv ? `${nv} de verdadero o falso` : "", nm ? `${nm} de opción múltiple` : ""].filter(Boolean);
          toast(`Se agregaron las preguntas de la planificación${partes.length ? `: ${partes.length > 1 ? partes.slice(0, -1).join(", ") + " y " + partes[partes.length - 1] : partes[0]}` : ""}.`);
        } catch (e) { try { window.registrarError && window.registrarError("fisica", e, "aviso"); } catch (e2) {} }
        return r;
      };
      /* el botón quedó enganchado a la función original al abrir la página */
      const bt = document.getElementById("pq-traer");
      if (bt){ bt.removeEventListener("click", oT); bt.addEventListener("click", traerPreguntas); }
    }
    if (typeof modeloPruebaBase === "function"){
      const oP = modeloPruebaBase;
      modeloPruebaBase = function(conClave){
        const M = oP.apply(this, arguments);
        if (!conClave) return M;
        try {
          (M && M.secs || []).forEach(sec => {
            const T = sec && sec.table;
            if (!T || !Array.isArray(T.rows)) return;
            /* las que ya traen su resolución (`r`) las completa la página en «Resoluciones» */
            const banco = leerLista(PREG_KEY, []), conR = new Set(banco.filter(x => x && x.r).map(x => x.e)); /* (acá `PRUEBA` es la tabla de los proyectos, no la de la prueba) */
            T.rows.forEach(row => {
              const q = String(row[1] || "");
              if (conR.has(q)) return;
              if (row.includes("Desarrollo: ver criterios")){
                const res = respuestaDe(q);
                if (res) row.forEach((c, i) => { if (c === "Desarrollo: ver criterios") row[i] = res; });
              } else if (row.some(c => /^Pregunta \d+: [a-z]$/.test(String(c)))){
                const m = Object.values(MC).flat().find(x => x[0] === q);
                if (m && m[2]) row[1] = `${q} (Correcta: «${m[1][0]}». ${m[2]})`;
              } else if (row.includes("Falso")){
                const res = ideaCorr(q);
                if (res) row.forEach((c, i) => { if (c === "Falso") row[i] = "Falso. " + may(res.replace(/^No:\s*/, "")); });
              }
            });
          });
        } catch (e) {}
        return M;
      };
    }
  } catch (e) {}

  /* ---------- «Problemas de Física con su resolución» (Preguntas y pruebas): temas que faltaban ----------
     Se suman al final de FIS_PROB y FIS_TEMAS de la página, con una `k` que nunca coincide, para que la ficha
     de la página no los use; el tema de la planificación los elige con `t`, solo si la página no eligió otro. */
  const PROB_NUEVOS = [
    {n: "Física moderna: fotones y efecto fotoeléctrico", t: /fisica moderna|fotoelectric|foton|cuantic/,
      p: ["Una luz verde tiene una frecuencia de 6 · 10¹⁴ Hz. ¿Qué energía tiene cada fotón? (h = 6,6 · 10⁻³⁴ J · s)",
        "Una radio de FM transmite a 100 MHz. ¿Cuál es la longitud de onda? ¿Qué energía tiene cada fotón? (c = 3 · 10⁸ m/s, h = 6,6 · 10⁻³⁴ J · s)",
        "Para arrancar electrones de un metal hacen falta al menos 3,3 · 10⁻¹⁹ J por fotón. ¿Cuál es la frecuencia mínima de la luz? ¿Alcanza una luz roja de 4,5 · 10¹⁴ Hz? (h = 6,6 · 10⁻³⁴ J · s)"],
      r: ["E = h · f = 6,6 · 10⁻³⁴ · 6 · 10¹⁴ ≈ 4 · 10⁻¹⁹ J.",
        "λ = c ÷ f = 3 · 10⁸ ÷ 10⁸ = 3 m. E = h · f = 6,6 · 10⁻³⁴ · 10⁸ = 6,6 · 10⁻²⁶ J, muchísimo menos que un fotón de luz visible.",
        "f = E ÷ h = 3,3 · 10⁻¹⁹ ÷ 6,6 · 10⁻³⁴ = 5 · 10¹⁴ Hz. La luz roja (4,5 · 10¹⁴ Hz) no alcanza: no arranca electrones aunque sea muy intensa."]},
    {n: "Física nuclear: semidesintegración y energía", t: /nuclear|radiactiv|semidesintegr/,
      p: ["El tecnecio-99m, que se usa en medicina nuclear, tiene un período de semidesintegración de 6 horas. Si se prepara una dosis con una actividad de 800 MBq (los becquerel, Bq, cuentan cuántos núcleos se desintegran por segundo), ¿qué actividad queda después de 24 horas?",
        "Un material radiactivo tiene un período de semidesintegración de 30 años. ¿Cuántos años tienen que pasar para que quede la octava parte?",
        "Por las reacciones de fusión, el Sol pierde unos 4 · 10⁹ kg de masa por segundo. ¿Cuánta energía libera en cada segundo? (E = m · c², c = 3 · 10⁸ m/s)"],
      r: ["24 h son 4 períodos: 800 → 400 → 200 → 100 → 50 MBq.",
        "La octava parte es ½ · ½ · ½: tres períodos, 3 · 30 = 90 años.",
        "E = 4 · 10⁹ · (3 · 10⁸)² = 3,6 · 10²⁶ J por segundo."]},
    {n: "Relatividad: tiempo y factor γ", t: /relatividad|einstein/,
      p: ["Una nave viaja con un factor γ = 2,5. Si para los astronautas pasan 4 años, ¿cuánto tiempo pasa en la Tierra?",
        "Un muón vive 2,2 · 10⁻⁶ s en reposo. Si viaja con γ = 10, ¿cuánto vive medido desde la Tierra? ¿Qué distancia recorre en ese tiempo a casi 3 · 10⁸ m/s?",
        "¿Cuál es el factor γ de una nave que viaja a 0,6 de la velocidad de la luz? (γ = 1 ÷ √(1 − v²/c²))"],
      r: ["Δt = γ · Δt₀ = 2,5 · 4 = 10 años.",
        "Δt = 10 · 2,2 · 10⁻⁶ = 2,2 · 10⁻⁵ s; d = 3 · 10⁸ · 2,2 · 10⁻⁵ = 6600 m. Sin la dilatación del tiempo recorrería solo 660 m; por eso muchos muones que se forman en la alta atmósfera llegan al suelo.",
        "γ = 1 ÷ √(1 − 0,36) = 1 ÷ √0,64 = 1 ÷ 0,8 = 1,25."]},
    {n: "Energía y sociedad: consumo, ahorro y rendimiento", t: /energia y sociedad|matriz energetica|energias renovables|consumo de energia/,
      p: ["Un aire acondicionado consume 1500 W y funciona 6 horas por día. ¿Cuánta energía consume en un mes de 30 días? Si el kWh cuesta 150 pesos, ¿cuánto cuesta?",
        "Una escuela cambia 40 tubos fluorescentes de 36 W por tubos LED de 18 W, que están prendidos 8 horas por día. ¿Cuánta energía ahorra por día? ¿Y en un mes de 20 días de clase?",
        "Una central térmica tiene un rendimiento del 35 %. Si quema combustible con 1000 MJ de energía, ¿cuánta energía eléctrica produce? ¿Cuánta se pierde como calor?"],
      r: ["1,5 kW · 6 h = 9 kWh por día; 9 · 30 = 270 kWh en el mes; 270 · 150 = 40 500 pesos.",
        "40 · (36 − 18) = 720 W; 0,72 kW · 8 h = 5,76 kWh por día; 5,76 · 20 = 115,2 kWh en el mes.",
        "1000 · 0,35 = 350 MJ de energía eléctrica; se pierden 1000 − 350 = 650 MJ como calor."]}
  ];
  function opcionesProbFis(){
    const s = document.getElementById("pq-fis-t");
    if (!s) return null;
    FIS_TEMAS.forEach((n, i) => {
      if (s.querySelector(`option[value="${i}"]`)) return;
      const o = document.createElement("option"); o.value = String(i); o.textContent = n; s.appendChild(o);
    });
    return s;
  }
  function elegirProbFis(){
    const s = opcionesProbFis();
    if (!s || s.dataset.tocado) return;
    const t = norm(v0("tema"));
    if (!t || !/fisic/.test(norm(v0("materia")))) return;
    /* los temas nuevos ganan (en «Energía y sociedad» la página elegía «Trabajo y energía»); Fluidos, que la
       página no reconoce, va a «Presión» */
    const x = PROB_NUEVOS.find(y => y.t.test(t));
    const sinPagina = typeof fisTemaIdx === "function" && fisTemaIdx(v0("tema")) === -1;
    const n = x ? x.n : sinPagina && /fluido|hidrostatic/.test(t) ? "Presión" : "";
    const i = n ? FIS_TEMAS.indexOf(n) : -1;
    if (i > -1) s.value = String(i);
  }
  try {
    if (typeof FIS_PROB !== "undefined" && Array.isArray(FIS_PROB) && typeof FIS_TEMAS !== "undefined" && Array.isArray(FIS_TEMAS)){
      PROB_NUEVOS.forEach(x => {
        if (FIS_TEMAS.includes(x.n)) return;
        FIS_PROB.push({k: /(?!)/, p: x.p, r: x.r});
        FIS_TEMAS.push(x.n);
      });
      ["input", "change"].forEach(ev => document.addEventListener(ev, e => { const id = e.target && e.target.id; if (id === "tema" || id === "materia") setTimeout(elegirProbFis, 0); }));
      document.addEventListener("click", e => { if (e.target && e.target.closest && e.target.closest("#pq-fis")) opcionesProbFis(); }, true);
      elegirProbFis();
    }
  } catch (e) {}

  /* ---------- temas puntuales: su contenido pasa a las mismas tablas de los temas grandes ----------
     Lo que un tema no trae (ambiente, salud, científicas) lo toma del tema grande. */
  (() => {
    const pone = (M, x, v) => { M[x.id] = v !== undefined && v !== null ? v : M[x.de]; };
    PUNT.forEach(x => {
      x.ctx = {ver: x.vi, q: x.g};
      x.exp = "Experiencia: " + x.me.t + (x.me.cel ? " (con la aplicación gratuita phyphox)" : "");
      pone(MED, x, x.med); pone(FICHA2, x, () => x.fi.map(p => p[0])); pone(CONC, x, () => x.conc); pone(CERCA, x, x.cer);
      pone(RUB, x, () => x.rub); pone(ERR, x, () => x.err); pone(SINT_ID, x, () => x.sin); pone(IDEAS, x, x.ide);
      pone(AV, x, x.av); pone(TARJ, x, x.ta); pone(VID, x, x.vid); pone(INT, x, x.int); pone(INTEG, x, x.integ);
      pone(MEDIR, x, x.me); pone(PISTAS, x, () => x.pis); pone(MAPA, x, {q: x.g, c: x.map}); pone(ORI, x, {t: () => x.ot, q: x.oq});
      pone(EVAL, x, {p: x.ev.p, r: x.ev.r, f: x.ev.f, rf: x.ev.rf}); pone(CORR, x, x.co[0]); pone(CORR2, x, x.co[1]); pone(MC, x, x.mc);
      pone(EAI, x, x.eai); pone(SAL, x); pone(CIENT, x); pone(ACC, x, x.acc);
      if (x.proy){ PROY[x.id] = x.proy; PRUEBA[x.id] = x.prueba; }
      if (x.h.includes("sim")) HERR_A[x.id] = "«Simulaciones de física»";
      ["7", "8", "9", "10", "11", "12"].forEach(a => { P3[a + ":" + x.id] = {p: x.q}; });
      const com = t => t.slice(0, 45);
      RES.push([com(x.p), x.r], [com(x.q), x.qr]);
      x.fi.forEach(([p, r]) => { CLAVE.push([com(p), r]); RES.push([com(p), r]); });
    });
    if (typeof VERBOS_3P !== "undefined" && typeof IRREG_1P !== "undefined"){
      ["predice", "elige", "ordena", "ubica", "pasa"].forEach(v => VERBOS_3P.add(v));
      IRREG_1P.predice = "Predigo"; IRREG_1P.elige = "Elijo";
    }
  })();

  const orig = window.sugerencias;
  window.sugerencias = function(ctx){
    /* con temas puntuales, los contenidos son los del tema y no los del saber completo del diseño curricular,
       salvo que el docente haya elegido los saberes a mano */
    let c = ctx;
    try {
      if (ctx && ctx.materia === "fisica" && state.modo !== "anual" && !state.saberesSel){
        const L = temas(norm(ctx.tema || ""));
        if (L.length && L.every(x => x.de && x.ct)) c = Object.assign({}, ctx, {saberes: L.map(x => (ctx.tema || "").trim() + ": " + x.ct.join(", ") + ".")});
      }
    } catch (e) {}
    const o = orig.call(this, c);
    try { return sumar(o, ctx); }
    catch (e) { try { window.registrarError && window.registrarError("fisica", e, "aviso"); } catch (e2) {} return o; }
  };
  /* las palabras del tema con su pista, para los juegos (desde la versión 291) */
  window.lpPistasTema = (tema, anio) => pistasDe(temas(norm(tema)), String(anio));
  window.lpFisicaTemas = tema => temas(norm(tema)).map(x => x.id);
  /* Al abrir, la página ya completó las sugerencias sin este complemento ni actualidad.js: se arman de nuevo.
     Los campos que el docente cambió no se tocan. */
  try { if (document.getElementById("materia").value) refresh(); } catch (e) { try { window.registrarError("fisica.abrir", e, "aviso"); } catch (e2) {} }
})();
