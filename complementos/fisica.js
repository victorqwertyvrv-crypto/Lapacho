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
    sim: "«Simulaciones de física» de Lapacho (en Herramientas): caída libre, choques y plano inclinado",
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
    {id: "din", re: /dinamica|newton|\bfuerzas?\b/,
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
      h: ["calc"]},
    {id: "ener", re: /^energia$|^energia: |transformaciones|conservacion/,
      f: () => ["E_m = E_c + E_p", "\\eta = \\frac{E_{\\text{útil}}}{E_{\\text{total}}}"],
      v: () => "Em es la energía mecánica (J), Ec la cinética y Ep la potencial; η es el rendimiento (sin unidad, se puede expresar en porcentaje), Eútil la energía que se aprovecha y Etotal la que se consume",
      p: () => "Una lámpara LED consume 10 J por segundo y da 4 J de luz; una lámpara incandescente consume 60 J por segundo y da 3 J de luz. ¿Cuál es el rendimiento de cada una? ¿Adónde va el resto de la energía? ¿Cuál conviene y por qué?",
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
      h: ["calc"]},
    {id: "emag", re: /electromagnet|induccion|campo magnetico/,
      f: () => ["\\phi = B \\cdot A", "\\epsilon = -\\frac{\\Delta \\phi}{\\Delta t}"],
      v: () => "φ es el flujo magnético (Wb), B el campo magnético (T), el área de la espira es A (m²), ε la tensión inducida (V) y Δt el tiempo en que cambia el flujo (s); el signo menos indica que la corriente inducida se opone al cambio (ley de Lenz)",
      p: () => "Una espira de 0,02 m² está en un campo magnético de 0,5 T que se anula en 0,1 segundos. ¿Cuánto vale el flujo al principio? ¿Qué tensión se induce? ¿Qué pasaría si el campo se anulara en la mitad del tiempo?",
      h: ["calc"]},
    {id: "ondas", re: /\bondas?\b|sonido|acustic/,
      f: () => ["v = \\lambda \\cdot f", "T = \\frac{1}{f}"],
      v: () => "v es la velocidad de propagación (m/s), λ la longitud de onda (m), f la frecuencia (Hz) y T el período (s); en el aire, el sonido viaja a unos 340 m/s",
      p: () => "En una tormenta, el trueno se escucha 6 segundos después de ver el rayo. ¿A qué distancia cayó? (velocidad del sonido en el aire: 340 m/s) Una nota musical de 440 Hz, ¿qué longitud de onda tiene en el aire?",
      h: ["calc"]},
    {id: "optica", re: /optica|\bluz\b|refraccion/,
      f: () => ["n = \\frac{c}{v}", "n_1 \\cdot \\operatorname{sen}\\theta_1 = n_2 \\cdot \\operatorname{sen}\\theta_2"],
      v: () => "n es el índice de refracción (sin unidad), c la velocidad de la luz en el vacío (300 000 km/s), v la velocidad de la luz en el medio y θ₁ y θ₂ los ángulos que forman los rayos con la normal",
      p: () => "La luz viaja a 300 000 km/s en el aire y a 225 000 km/s en el agua. ¿Cuál es el índice de refracción del agua? Si un rayo entra al agua con un ángulo de 30° respecto de la normal, ¿se acerca o se aleja de la normal? ¿Por qué el lápiz parece quebrado?",
      g: "¿Por qué un lápiz metido en un vaso con agua parece quebrado?",
      soloCtx: /^optica$/,
      ctx: {ver: "una foto de un lápiz metido en un vaso con agua, que parece quebrado justo en la superficie", q: "¿Por qué el lápiz parece quebrado cuando lo metemos en un vaso con agua?", cts: "los anteojos, las cámaras de los celulares y los instrumentos ópticos que se usan en salud y en astronomía"},
      h: ["calc"]},
    {id: "fluidos", re: /fluido|presion|arquimedes|pascal/,
      f: () => ["p = \\frac{F}{A}", "p = \\rho \\cdot g \\cdot h", "E = \\rho \\cdot g \\cdot V_s"],
      v: () => "p es la presión (Pa), F la fuerza (N), el área es A (m²), ρ la densidad del líquido (kg/m³), g = 9,8 m/s², h la profundidad (m), E el empuje (N) y Vs el volumen sumergido (m³)",
      p: () => "El tanque de agua de una casa está 6 m por encima de la canilla de la cocina. ¿Qué presión tiene el agua en la canilla? (densidad del agua: 1000 kg/m³; g = 9,8 m/s²) ¿Y si el tanque estuviera 3 m más arriba?",
      h: ["calc"]},
    {id: "moderna", re: /fisica moderna|fotoelectric|cuantic|dualidad/,
      f: () => ["E = h \\cdot f", "c = \\lambda \\cdot f"],
      v: () => "E es la energía de un fotón (J), h la constante de Planck (6,63 · 10⁻³⁴ J·s), f la frecuencia de la luz (Hz), c la velocidad de la luz (3 · 10⁸ m/s) y λ la longitud de onda (m)",
      p: () => "La luz verde tiene una longitud de onda de 530 nm (5,3 · 10⁻⁷ m). ¿Cuál es su frecuencia? ¿Qué energía tiene cada fotón? ¿Por qué una luz roja muy intensa puede no arrancar electrones de un metal y una luz violeta débil sí?",
      soloCtx: /fisica moderna/,
      ctx: {ver: "una foto de la fotocélula de un farol del alumbrado público y de los paneles solares de una escuela rural", q: "¿Cómo “sabe” el farol de la calle que se hizo de noche para prenderse solo?", cts: "las fotocélulas del alumbrado público, los paneles solares y los sensores de las cámaras de los celulares"},
      h: ["calc"]},
    {id: "nuclear", re: /nuclear|radiactiv|fision|fusion/,
      f: () => ["E = m \\cdot c^2"],
      v: () => "E es la energía liberada (J), m la masa que desaparece en la reacción (kg) y c la velocidad de la luz (3 · 10⁸ m/s)",
      p: () => "Si en una reacción de fisión desaparece 1 gramo de masa (0,001 kg), ¿cuánta energía se libera? (c = 3 · 10⁸ m/s) ¿Cuántos años podría funcionar con esa energía un caloventor de 2000 W prendido día y noche?",
      soloCtx: /fisica nuclear/,
      ctx: {ver: "una foto de la central nuclear Atucha, en Lima (provincia de Buenos Aires), y otra del reactor RA-10 que se construye en Ezeiza", q: "¿Cómo se obtiene energía eléctrica partiendo átomos, y por qué hay que guardar con tanto cuidado lo que queda?", cts: "la generación nucleoeléctrica en la Argentina, la medicina nuclear y la gestión de los residuos radiactivos"},
      h: ["calc", "tabla"]},
    {id: "relat", re: /relatividad/,
      f: () => ["\\Delta t = \\frac{\\Delta t_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}", "E = m \\cdot c^2"],
      v: () => "Δt es el tiempo que mide quien ve pasar el reloj, Δt₀ el tiempo que marca el reloj que viaja, v la velocidad del reloj y c la velocidad de la luz (300 000 km/s); E es la energía (J) y m la masa (kg)",
      p: () => "Una nave viaja a 0,8 veces la velocidad de la luz. Si el reloj de la nave marca 6 minutos, ¿cuántos minutos pasan para quien la ve desde la Tierra? ¿Qué pasaría con ese tiempo si la nave fuera a 0,99 veces la velocidad de la luz?",
      exp: "Experiencia de pensamiento con un «reloj de luz»: en parejas dibujan un pulso de luz que rebota entre dos espejos dentro de un tren quieto, y el mismo reloj visto desde el andén cuando el tren avanza; comparan el largo de los dos caminos y discuten qué tiene que pasar con el tiempo si la luz va igual de rápido para los dos observadores. Antes de dibujar, cada pareja anota qué espera que pase",
      mat: "Hojas lisas, reglas y lápices para dibujar el reloj de luz",
      soloCtx: /relatividad/,
      ctx: {ver: "una captura de la aplicación de mapas del celular marcando la ubicación de la escuela con el GPS", q: "¿Por qué los relojes de los satélites del GPS tienen que corregirse todos los días para que el celular nos ubique bien?", cts: "el sistema de posicionamiento global (GPS), las comunicaciones satelitales y la medición precisa del tiempo"},
      h: ["calc"]},
    {id: "astro", re: /astronom|sistema solar|universo|estrellas?\b/,
      f: () => ["t = \\frac{d}{c}", "F = G \\cdot \\frac{m_1 \\cdot m_2}{d^2}"],
      v: () => "t es el tiempo que tarda la luz (s), d la distancia (m), c la velocidad de la luz (3 · 10⁸ m/s); F es la fuerza de gravedad (N), G la constante de gravitación (6,67 · 10⁻¹¹ N·m²/kg²) y m₁ y m₂ las masas (kg)",
      p: () => "La luz del Sol recorre unos 150 millones de kilómetros hasta la Tierra a 300 000 km/s. ¿Cuántos minutos tarda en llegar? Y la luz de la Luna, que está a 384 000 km, ¿cuántos segundos tarda? ¿Qué quiere decir que vemos el Sol «en el pasado»?",
      mat: "Un rollo de papel higiénico y carteles con el nombre de cada planeta",
      exp: "Experiencia: con un rollo de papel higiénico se arma en el pasillo o en el patio un Sistema Solar a escala (un cuadradito equivale a unos 10 millones de kilómetros: Mercurio a 6 cuadraditos del Sol, la Tierra a 15, Marte a 23, Júpiter a 78 y Neptuno a 450). Antes de desplegarlo, cada grupo anota dónde cree que va a quedar cada planeta; después lo compara con el modelo",
      h: ["calc"]}
  ];

  const MAX_F = 5;
  const temas = tn => {
    const out = [];
    for (const x of T){ if (x.re.test(tn) && !out.some(y => y.id === x.id)) out.push(x); }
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
      if (L.some(x => x.id === "emec" || x.id === "din")) extra.push("- Con «Simulaciones de física» de Lapacho (plano inclinado o caída libre) se cambia una variable por vez; antes de cada prueba anticipan el resultado con la fórmula y después lo comparan con lo que muestra la simulación.");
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
  function cambiarDisparador(o, L, tn){
    const x = L.find(y => y.ctx && (!y.soloCtx || y.soloCtx.test(tn)));
    if (!x) return false;
    const fuente = [o.sc1_a, o.fundsec].filter(s => typeof s === "string").join("\n");
    const m = /se muestra (.+?) y se pregunta «(.+?)»/.exec(fuente);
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
    const hs = [];
    L.forEach(x => (x.h || []).forEach(h => { if (!hs.includes(h)) hs.push(h); }));
    for (const h of hs){
      const t = HERR[h]; if (!t) continue;
      const clave = t.slice(0, t.indexOf("»") + 1);
      if (!R.some(l => l.includes(clave))) R.push("- " + t);
    }
    o.recursos = R.join("\n");
  }

  function sumar(o, ctx){
    if (!o || !ctx || ctx.materia !== "fisica" || !ctx.tema) return o;
    let modo = ""; try { modo = typeof state !== "undefined" && state ? state.modo : ""; } catch (e) {}
    if (modo !== "clase" && modo !== "secuencia") return o;
    const tn = norm(ctx.tema), a = String(ctx.anio || "");
    const L = temas(tn);
    if (!L.length) return o;
    const cambio = cambiarDisparador(o, L, tn);
    if (modo === "secuencia") arreglarSim(o, tn);
    if (modo === "clase") enClase(o, L, a, tn); else enSecuencia(o, L, a, tn);
    recursos(o, L);
    /* pregunta guía: la del disparador nuevo en la secuencia, o una que se entienda sola si era corta o dependía de una imagen */
    const x = L.find(y => y.ctx && (!y.soloCtx || y.soloCtx.test(tn)));
    if (cambio && modo === "secuencia" && x) o.pregunta_g = x.ctx.q;
    else if (!o.pregunta_g || o.pregunta_g.length < 45 || DEBIL.test(o.pregunta_g)){
      const g = L.map(y => val(y.g, a, tn)).find(Boolean);
      if (g) o.pregunta_g = g;
    }
    return o;
  }

  const orig = window.sugerencias;
  window.sugerencias = function(ctx){
    const o = orig.apply(this, arguments);
    try { return sumar(o, ctx); }
    catch (e) { try { window.registrarError && window.registrarError("fisica", e, "aviso"); } catch (e2) {} return o; }
  };
  window.lpFisicaTemas = tema => temas(norm(tema)).map(x => x.id);
})();
