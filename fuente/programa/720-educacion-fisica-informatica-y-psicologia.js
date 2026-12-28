/* ============================================================
   Versión 150: Educación Física tema por tema.
   Cada tema trae una situación para empezar, entrada en calor, objetivos, actividades, cierre, NAP, figura y recursos propios.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado150(tema){
  try { return legado149(tema) || (!!state.leg150 && state.leg150 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV151(){ const f = fotoV150(); f.r150 = 1; f.leg150 = state.leg150 || ""; return f; }
function aplicarV151(saved){
  state.leg150 = saved && saved.v ? (saved.r150 ? (saved.leg150 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV150(saved);
}
function ef150(){ try { return mat136(val("materia")) === "educacion_fisica" && !legado150(val("tema")); } catch (e) { return false; } }
function efTema150(){
  try { if (!ef150()) return null; const a = anio143(), tn = temaN143(val("tema")); return EF150.find(x => x.a.includes(a) && x.k.test(tn)) || null; }
  catch (e) { logSilencioso(e); return null; }
}

/* {a, k, ec: entrada en calor, v, f: situación, fu, q, og, ob, de, ci, cr, nap, fig, rec} */
const EF150 = [
  {a:["7"], k:/^corporeidad y motricidad/,
   ec:"caminata por el patio cambiando de dirección y de velocidad a la señal; después, en parejas, «el espejo»: uno se mueve y el otro lo imita.",
   v:"Se plantea una situación", f:"Con los ojos tapados, un compañero tiene que cruzar el patio guiado solo por la voz de otro. Al principio camina lento y con los brazos adelante; a la tercera vuelta ya avanza seguro.",
   fu:"juego de confianza para la clase", q:"¿Qué cambió entre la primera y la tercera vuelta? ¿Qué partes del cuerpo te ayudaron a saber dónde estabas?",
   og:"Que los estudiantes exploren su corporeidad y su motricidad, registrando cómo el cuerpo percibe, se orienta y se equilibra en el espacio.",
   ob:["Identificar las partes del cuerpo que intervienen en el equilibrio y la orientación.", "Ejecutar desplazamientos y equilibrios con cambios de base, dirección y velocidad.", "Describir qué sintió el propio cuerpo en cada propuesta.", "Comparar el desempeño con y sin uso de la vista."],
   de:["Con la figura del esquema corporal, se ubican lateralidad, equilibrio, ritmo y orientación como capacidades de la corporeidad y la motricidad.", "Circuito de equilibrios: caminar sobre una línea, pararse en un pie, pasar por un banco; primero con los ojos abiertos y después con los ojos tapados y un compañero que cuida.", "Juego del lazarillo en parejas: uno guía con la voz o con la mano y el otro se desplaza con los ojos tapados; se cambian los roles.", "Desplazamientos con cambios de base (pies, manos y pies, cuadrupedia) siguiendo un ritmo de palmas.", "En ronda, cada pareja compara su desempeño con y sin la vista y justifica qué la ayudó a orientarse."],
   ci:["Cada estudiante dice qué parte del cuerpo sintió más trabajada.", "Se anota en la libreta de clase una actividad para practicar el equilibrio en casa."],
   cr:"Ejecuta equilibrios y desplazamientos ajustando la base y la velocidad.",
   nap:["Construcción de una imagen positiva", "Resolución de problemas motores"], fig:["ef150-cuerpo"],
   rec:["Vendas o pañuelos para tapar los ojos", "Bancos suecos y conos", "Tiza para marcar líneas en el piso"]},
  {a:["7"], k:/^capacidades motoras y coordinativas/,
   ec:"trote suave alrededor del patio y movilidad articular de tobillos, rodillas, cadera, hombros y cuello.",
   v:"Se plantea una situación", f:"Un arquero de handball tiene que reaccionar en menos de medio segundo, saltar y estirarse; un maratonista, en cambio, corre más de dos horas a ritmo parejo. Los dos son deportistas de alto nivel.",
   fu:"situación para comparar", q:"¿Qué necesita cada uno que el otro no? ¿Se puede entrenar todo a la vez?",
   og:"Que los estudiantes distingan las capacidades motoras condicionales (resistencia, fuerza, velocidad y flexibilidad) de las coordinativas, y las experimenten en un circuito por estaciones.",
   ob:["Distinguir capacidades condicionales y coordinativas con ejemplos.", "Ejecutar un circuito de estaciones que trabaje cada capacidad.", "Registrar el propio desempeño en una planilla.", "Comparar qué capacidad pide cada deporte y justificarlo."],
   de:["Con la figura de las capacidades, se distinguen las condicionales (resistencia, fuerza, velocidad, flexibilidad) y las coordinativas (equilibrio, ritmo, orientación, reacción).", "Circuito de seis estaciones de un minuto cada una: saltos con soga, abdominales, carrera ida y vuelta, elongación, equilibrio en un pie y pase de pelota contra la pared.", "Cada estudiante registra en una planilla cuántas repeticiones hizo en cada estación de capacidades motoras y coordinativas.", "Juego de reacción: a la señal (un color, un número) se sale corriendo hacia el cono indicado.", "En grupos comparan qué capacidad pide más cada deporte (handball, maratón, gimnasia, fútbol) y justifican la elección."],
   ci:["Cada estudiante marca en su planilla la estación que le resultó más difícil.", "Se guarda la planilla para comparar en un mes."],
   cr:"Distingue capacidades condicionales y coordinativas en ejemplos de deportes.",
   nap:["Tareas para mejorar las capacidades motrices", "Resolución de problemas motores"], fig:["ef150-capacidades"],
   rec:["Sogas, conos y pelotas", "Colchonetas", "Planilla de registro por estudiante", "Cronómetro"]},
  {a:["7"], k:/^juegos motores cooperativos/,
   ec:"«mancha congelada»: el que es tocado queda quieto hasta que un compañero lo salva pasando por debajo de sus piernas.",
   v:"Se plantea un desafío", f:"Todo el curso tiene que pasar de un lado al otro del patio sin pisar el «río», usando solo seis aros. Si alguien pisa el río, todo el grupo vuelve a empezar.",
   fu:"juego cooperativo para la clase", q:"¿Se puede ganar si cada uno juega solo? ¿Qué tuvieron que acordar para lograrlo?",
   og:"Que los estudiantes resuelvan juegos motores cooperativos en los que el objetivo solo se logra con el aporte de todos.",
   ob:["Resolver un desafío motor grupal acordando una estrategia.", "Distinguir un juego cooperativo de uno competitivo.", "Proponer una regla que haga el juego más inclusivo.", "Explicar qué aportó cada integrante al resultado del grupo."],
   de:["Con la figura del juego cooperativo, se comparan juegos cooperativos (todos ganan o todos pierden) y competitivos (unos ganan y otros pierden).", "Desafío del río: el grupo planifica en dos minutos, prueba, falla y ajusta la estrategia hasta cruzar.", "Juegos motores cooperativos en grupos de seis: llevar una pelota entre todos sin usar las manos, armar figuras con el cuerpo, la soga larga sin que nadie quede afuera.", "Cada grupo propone una regla que haga más inclusivo el juego (por ejemplo, que todos toquen la pelota antes de llegar) y la prueba.", "En ronda, se explica qué aportó cada integrante y se justifica por qué la estrategia funcionó."],
   ci:["Se elige el juego que más les gustó para repetirlo en el recreo.", "Cada estudiante nombra a un compañero que lo ayudó durante la clase."],
   cr:"Acuerda y ajusta una estrategia con su grupo para resolver el desafío.",
   nap:["Deporte escolar colaborativo", "Juegos tradicionales"], fig:["ef150-cooperativo"],
   rec:["Aros, soga larga y pelotas"]},
  {a:["7"], k:/^higiene y cuidado corporal/,
   ec:"caminata rápida y trote suave de cinco minutos, con pausa para tomar agua.",
   v:"Se plantea una situación", f:"En diciembre, en San Miguel de Tucumán, la temperatura supera los 35 °C. En un torneo intercolegial, un chico se mareó en pleno partido: no había tomado agua ni desayunado.",
   fu:"situación habitual del verano tucumano", q:"¿Qué falló antes del partido? ¿Qué hay que hacer antes, durante y después de la actividad física?",
   og:"Que los estudiantes incorporen hábitos de higiene y cuidado corporal antes, durante y después de la actividad física.",
   ob:["Identificar señales de deshidratación y golpe de calor.", "Ordenar hábitos de higiene y cuidado corporal antes, durante y después de la actividad física.", "Ejecutar pausas de hidratación y de recuperación durante la clase.", "Elaborar una lista de cuidados para un día de calor."],
   de:["Con la figura de los cuidados, se ordenan los hábitos de higiene y cuidado corporal antes (desayuno, ropa y calzado, protector solar), durante (agua, sombra, pausas) y después (elongación, higiene, cambio de ropa).", "Se identifican señales de deshidratación y golpe de calor: sed intensa, mareo, dolor de cabeza, piel muy caliente; y qué hacer: sombra, agua, avisar a un adulto.", "Circuito suave en la sombra con pausas de hidratación cada diez minutos, controlando cómo se siente cada uno.", "Cada estudiante toma su pulso en reposo y después del circuito y compara las dos medidas.", "En grupos elaboran una lista de cuidados para un día de calor y la justifican con lo trabajado."],
   ci:["Se arma una lista común para pegar en el vestuario o en el aula.", "Cada estudiante anota qué hábito va a cambiar esta semana."],
   cr:"Ordena los cuidados antes, durante y después de la actividad física.",
   nap:["Formas saludables de realizar prácticas", "Construcción de una imagen positiva"], fig:["ef150-higiene"],
   rec:["Botellas de agua de cada estudiante", "Conos para el circuito en la sombra", "Afiches o cartulinas y fibrones"]},
  {a:["8"], k:/^practicas gimnasticas/,
   ec:"trote, movilidad articular y elongación activa de muñecas, cuello y espalda; juego de rodar como troncos sobre las colchonetas.",
   v:"Se muestra un video corto", f:"En los Juegos Olímpicos de París 2024, la gimnasta estadounidense Simone Biles volvió a competir después de haber parado por su salud mental, y ganó tres medallas de oro.",
   fu:"noticia deportiva reciente", q:"¿Qué tuvo que entrenar para volver? ¿Por qué es importante parar cuando algo no está bien?",
   og:"Que los estudiantes realicen prácticas gimnásticas básicas (rolidos, apoyos, equilibrios) con progresiones seguras y ayudas de los compañeros.",
   ob:["Ejecutar el rol adelante y el rol atrás con la técnica y la progresión adecuadas.", "Aplicar las ayudas y los cuidados para practicar con seguridad.", "Componer en grupo una secuencia gimnástica breve.", "Explicar qué ajuste técnico le permitió mejorar un elemento."],
   de:["Con la figura de las prácticas gimnásticas, se presentan el rol adelante, el rol atrás, la vertical con apoyo y los equilibrios, con sus puntos clave de seguridad.", "Progresión del rol adelante: desde la posición de cuclillas, mentón al pecho, sobre un plano inclinado de colchonetas y después en el piso.", "En tríos practican con ayudas: uno ejecuta, otro ayuda desde el costado y otro observa con una lista de puntos clave.", "Cada grupo compone una secuencia gimnástica breve de cuatro elementos (por ejemplo: rol adelante, equilibrio, salto, rol atrás) y la presenta.", "El grupo observador explica qué ajuste técnico mejoró cada secuencia y compara dos presentaciones."],
   ci:["Se ordenan las colchonetas entre todos.", "Cada estudiante anota el elemento que le salió mejor y el que quiere mejorar."],
   cr:"Ejecuta el rol adelante con la técnica y las ayudas acordadas.",
   nap:["Resolución de problemas motores", "Formas saludables de realizar prácticas"], fig:["ef150-gimnasia"],
   rec:["Colchonetas, al menos una cada tres estudiantes", "Lista de puntos clave para observar"]},
  {a:["8"], k:/^habilidades motrices combinadas/,
   ec:"trote con cambios de ritmo, saltos en el lugar y pases de pelota en movimiento por parejas.",
   v:"Se muestra una jugada", f:"En un contraataque de básquet, una jugadora recibe la pelota corriendo, pica dos veces, salta, esquiva a la defensora y lanza al aro. Todo en tres segundos.",
   fu:"jugada de un partido", q:"¿Cuántas habilidades distintas usó? ¿Cuál es la más difícil de combinar?",
   og:"Que los estudiantes combinen habilidades motrices básicas (correr, saltar, lanzar, recibir, picar) en secuencias y situaciones de juego.",
   ob:["Identificar las habilidades motrices básicas que forman una acción de juego.", "Ejecutar secuencias que combinen dos y tres habilidades.", "Ajustar la combinación a la presencia de un oponente.", "Comparar la ejecución sin oponente y con oponente."],
   de:["Con la figura de las habilidades, se ordenan las básicas (correr, saltar, lanzar, recibir, picar), las habilidades motrices combinadas y las específicas de cada deporte.", "Estaciones de dos habilidades: correr y saltar una valla baja, recibir y lanzar a un aro, picar y pasar.", "Estaciones de tres habilidades: recibir corriendo, picar y lanzar al aro o al arco.", "Juego de 2 contra 1: el mismo ejercicio con un defensor que presiona, para ajustar la combinación.", "En parejas comparan la ejecución sin oponente y con oponente y explican qué cambió y por qué."],
   ci:["Se repite la estación más difícil con la variante que propone el grupo.", "Cada estudiante anota qué combinación quiere practicar."],
   cr:"Combina tres habilidades en una secuencia fluida ante un oponente.",
   nap:["Resolución de problemas motores", "Tareas para mejorar las capacidades motrices"], fig:["ef150-habilidades"],
   rec:["Pelotas de básquet o handball", "Vallas bajas o conos con varillas", "Aros y arcos"]},
  {a:["8"], k:/^juegos y deportes/,
   ec:"juego de los diez pases: dos equipos intentan dar diez pases seguidos sin que el otro intercepte.",
   v:"Se plantea una pregunta", f:"El pato fue declarado deporte nacional en 1953, pero casi nadie lo juega. En los recreos, en cambio, el fútbol se juega con una lata, mochilas como arco y reglas que se inventan cada día.",
   fu:"situación para la clase", q:"¿Qué diferencia un juego de un deporte? ¿Quién decide las reglas?",
   og:"Que los estudiantes distingan juegos y deportes a partir de sus elementos constitutivos (reglamento, espacio, tiempo, técnica, táctica y comunicación) y modifiquen reglas para jugar mejor.",
   ob:["Identificar los elementos constitutivos de un deporte.", "Distinguir un juego de un deporte reglado.", "Modificar una regla y probar su efecto en el juego.", "Argumentar qué regla hace un juego más justo o más inclusivo."],
   de:["Con la figura de los elementos del deporte, se presentan reglamento, espacio, tiempo, técnica, táctica y comunicación.", "Se juega un partido reducido de handball, con pecheras de dos colores y canchas marcadas con conos, y, al terminar, se identifican esos elementos en lo que pasó.", "Se comparan juegos y deportes: el fútbol del recreo y el fútbol reglado; ¿qué cambia?", "Cada grupo modifica una regla (por ejemplo: todos deben tocar la pelota antes de lanzar) y se juega con esa regla.", "En ronda, cada grupo argumenta si su regla hizo el juego más justo o más inclusivo."],
   ci:["Se acuerda una regla del curso para los juegos del recreo.", "Cada estudiante anota un deporte que no conoce y quiere probar."],
   cr:"Identifica los elementos constitutivos de un deporte en un partido.",
   nap:["Elementos constitutivos de los deportes", "La competencia como forma"], fig:["ef150-deporte"],
   rec:["Pelotas de handball", "Pecheras de dos colores", "Conos para delimitar canchas reducidas"]},
  {a:["8"], k:/^cooperacion y trabajo en equipo/,
   ec:"trote en grupos de cuatro tomados de la mano, sin soltarse, siguiendo al que va adelante; se rota el guía.",
   v:"Se plantea un desafío", f:"Una soga larga y todo el curso adentro: tienen que saltar juntos diez veces seguidas sin que nadie se enganche. Los primeros intentos terminan en risas y en reproches.",
   fu:"desafío de la clase", q:"¿Qué pasa cuando alguien se equivoca? ¿Cómo se organiza un equipo para lograr algo difícil?",
   og:"Que los estudiantes practiquen la cooperación y el trabajo en equipo en desafíos motores, con roles, comunicación y acuerdos.",
   ob:["Asumir distintos roles dentro de un equipo durante un desafío.", "Comunicar indicaciones claras a los compañeros durante el juego.", "Proponer acuerdos para resolver un conflicto del juego.", "Evaluar el funcionamiento del equipo con una lista de cotejo."],
   de:["Con la figura del trabajo en equipo, se presentan los roles (quien guía, quien observa, quien anima), la comunicación y los acuerdos.", "Desafío de la soga larga: el grupo prueba, se detiene y acuerda cómo comunicar indicaciones claras para avisar el salto; se repite hasta lograr diez saltos.", "Postas de cooperación y trabajo en equipo: llevar una colchoneta entre seis sin que toque el piso, pasar todos por un aro sin soltarse de las manos.", "Si surge un conflicto, el grupo para y propone un acuerdo para seguir jugando.", "Cada equipo se evalúa con una lista de cotejo (escuchamos, todos participaron, nos animamos) y justifica cada respuesta."],
   ci:["Cada equipo comparte un acuerdo que funcionó.", "Cada estudiante anota qué rol tuvo y cuál quiere probar la próxima vez."],
   cr:"Comunica indicaciones y respeta los acuerdos del equipo.",
   nap:["Deporte escolar colaborativo", "Construcción de una imagen positiva"], fig:["ef150-equipo"],
   rec:["Soga larga", "Aros y colchonetas", "Lista de cotejo, una por equipo"]},
  {a:["9"], k:/^deportes reglados/,
   ec:"carrera con cambios de dirección entre conos y pases de handball en movimiento.",
   v:"Se plantea una situación", f:"En los últimos mundiales de fútbol, el VAR revisó jugadas durante varios minutos. Hay quienes dicen que hizo el fútbol más justo y quienes dicen que le quitó emoción.",
   fu:"debate actual del deporte", q:"¿Para qué sirve el reglamento? ¿Quién controla que se cumpla?",
   og:"Que los estudiantes practiquen deportes reglados conociendo el reglamento, los roles del juego y las acciones de ataque y defensa.",
   ob:["Identificar las reglas principales de un deporte reglado.", "Ejecutar acciones de ataque y defensa en situaciones reducidas.", "Arbitrar un partido aplicando el reglamento.", "Argumentar sobre el uso de tecnología para controlar el reglamento."],
   de:["Con la figura del ataque y la defensa, se presentan los roles: atacante con pelota, atacante sin pelota, defensor del que tiene la pelota y defensor del espacio.", "Se repasan las reglas principales del handball con un reglamento resumido: pasos, área, doble, contacto, saque.", "Situaciones de 3 contra 2 y de 4 contra 3 para practicar ataque y defensa.", "Partido de deportes reglados con pecheras de dos colores y árbitros rotativos: cada estudiante arbitra un tiempo corto con silbato, aplicando el reglamento.", "Debate breve: ¿la tecnología como el VAR hace más justo el deporte? Cada grupo argumenta con su experiencia como árbitro."],
   ci:["Los árbitros cuentan qué regla les costó más aplicar.", "Cada estudiante anota una regla que no conocía."],
   cr:"Aplica el reglamento al arbitrar y al jugar.",
   nap:["Acciones colectivas de ataque y defensa", "Deporte escolar cooperativo"], fig:["ef150-ataque"],
   rec:["Pelotas de handball", "Pecheras de dos colores", "Silbato para los árbitros", "Reglamento resumido, una copia por grupo"]},
  {a:["9"], k:/^acondicionamiento fisico/,
   ec:"trote suave de cinco minutos y movilidad articular; cada uno toma su pulso en reposo.",
   v:"Se plantea una situación", f:"La Organización Mundial de la Salud recomienda que los chicos de 5 a 17 años hagan al menos una hora por día de actividad física moderada o intensa. Según la misma organización, en el mundo cerca de 8 de cada 10 adolescentes no llegan a esa cifra.",
   fu:"recomendación de la OMS", q:"¿Cuántos minutos te movés por día? ¿Cómo sabés si una actividad es moderada o intensa?",
   og:"Que los estudiantes regulen la intensidad del esfuerzo con la frecuencia cardíaca y apliquen principios básicos del acondicionamiento físico.",
   ob:["Medir la frecuencia cardíaca en reposo y después del esfuerzo.", "Calcular la frecuencia cardíaca máxima estimada y las zonas de esfuerzo.", "Ejecutar un trabajo de resistencia aeróbica dentro de la zona moderada.", "Explicar cómo cambia la frecuencia cardíaca con el esfuerzo y la recuperación."],
   de:["Con la figura de la frecuencia cardíaca, se aprende a tomar el pulso en la muñeca o el cuello durante 15 segundos y a multiplicar por 4.", "Cada estudiante calcula su frecuencia cardíaca máxima estimada (220 menos la edad) y su zona moderada (entre el 60 % y el 75 %).", "Trabajo de acondicionamiento físico: trote continuo, de ocho a doce minutos, controlando el pulso cada cuatro minutos para mantenerse en la zona moderada.", "Se toma el pulso al terminar y al minuto de recuperación, y se anota la diferencia.", "En parejas comparan sus registros y explican por qué uno recuperó más rápido que el otro."],
   ci:["Se compara cuántos estudiantes se mantuvieron en la zona moderada.", "Cada estudiante anota cuánto tiempo se movió ayer y cuánto le falta para llegar a una hora."],
   cr:"Mide su pulso y mantiene el esfuerzo dentro de la zona moderada.",
   nap:["Secuencias de tareas", "Hábitos saludables en las prácticas"], fig:["ef150-pulso"],
   rec:["Cronómetro o reloj con segundero", "Planilla de registro del pulso"]},
  {a:["9"], k:/^autonomia en las practicas corporales/,
   ec:"cada grupo dirige la entrada en calor de otro grupo con tres ejercicios que elige de una lista.",
   v:"Se plantea una situación", f:"Durante las vacaciones, muchos chicos dejan de hacer actividad física porque no hay clase ni club. Otros salen a correr, bailan con videos o juegan en la plaza sin que nadie los organice.",
   fu:"situación para la clase", q:"¿Qué hace falta para moverse sin que nadie te lo pida? ¿Sabrías armar tu propia sesión?",
   og:"Que los estudiantes ganen autonomía en las prácticas corporales planificando y dirigiendo una sesión breve con sus tres partes.",
   ob:["Identificar las partes de una sesión: entrada en calor, parte principal y vuelta a la calma.", "Seleccionar ejercicios adecuados para cada parte de la sesión.", "Dirigir una parte de la sesión a un grupo de compañeros.", "Evaluar la sesión dirigida con criterios acordados."],
   de:["Con la figura de la sesión, se presentan sus tres partes: entrada en calor, parte principal y vuelta a la calma, y para qué sirve cada una.", "En grupos de cuatro planifican una sesión de veinte minutos y seleccionan ejercicios de un fichero para cada parte.", "Cada grupo dirige su sesión a otro grupo: explica, demuestra y corrige.", "El grupo que participa evalúa la sesión con criterios acordados: se entendió, fue segura, tuvo las tres partes.", "Cada grupo explica qué cambiaría de su sesión y justifica para ganar autonomía en las prácticas corporales."],
   ci:["Se juntan las sesiones en un fichero del curso para usar en vacaciones.", "Cada estudiante anota una actividad que puede hacer solo, en su casa o en la plaza."],
   cr:"Planifica y dirige una sesión breve con sus tres partes.",
   nap:["Hábitos saludables en las prácticas", "Secuencias de tareas"], fig:["ef150-sesion"],
   rec:["Fichero de ejercicios para elegir", "Planilla para planificar la sesión", "Conos, sogas y colchonetas"]},
  {a:["9"], k:/^vida en la naturaleza/,
   ec:"juego de orientación en el patio: siguiendo un croquis, cada grupo encuentra cinco tarjetas escondidas.",
   v:"Se plantea una salida", f:"Cada fin de semana suben cientos de personas al cerro San Javier caminando o en bicicleta. En los senderos aparecen botellas, bolsas y, a veces, caminantes perdidos al bajar de noche.",
   fu:"situación de la Sierra de San Javier", q:"¿Qué hay que preparar antes de una caminata? ¿Cómo dejamos el lugar mejor de lo que lo encontramos?",
   og:"Que los estudiantes preparen una salida a la naturaleza con normas de seguridad, orientación y cuidado ambiental.",
   ob:["Preparar una mochila y un plan de salida con normas de seguridad.", "Orientarse con un croquis y los puntos cardinales.", "Aplicar las normas de «no dejar rastro» en una salida.", "Diseñar un recorrido seguro para el curso y fundamentarlo."],
   de:["Con la figura de la salida a la naturaleza, se prepara la mochila (agua, abrigo, linterna, botiquín, bolsa para residuos) y se repasan las normas de seguridad.", "Orientación: se ubica el norte con el sol o una brújula del celular, y cada grupo recorre el patio con un croquis.", "Se presentan las normas de «no dejar rastro»: llevarse los residuos, no salir del sendero, no hacer fuego, respetar la fauna y la flora, cuidado ambiental.", "En grupos diseñan un recorrido para el curso por la Sierra de San Javier o un parque cercano: horario, distancia, puntos de descanso y plan ante un problema.", "Cada grupo presenta su recorrido y el curso argumenta cuál es más seguro y por qué; la vida en la naturaleza empieza con un buen plan."],
   ci:["Se elige el recorrido para la salida y se arma la lista de mochila del curso.", "Cada estudiante anota una norma de cuidado ambiental que va a aplicar."],
   cr:"Diseña un recorrido seguro con normas de cuidado ambiental.",
   nap:["Proyectos en ambientes naturales con cuidado", "Desplazamientos seguros con herramientas"], fig:["ef150-naturaleza"],
   rec:["Croquis del patio y tarjetas escondidas", "Brújula o celular con brújula, uno por grupo", "Mapa de la Sierra de San Javier o de un parque cercano", "Mochila de ejemplo con su contenido"]},
  {a:["10"], k:/^practicas deportivas/,
   ec:"juego de pases en rombo con desplazamiento y entrada en calor específica del deporte elegido.",
   v:"Se plantea una situación", f:"El breaking fue deporte olímpico en París 2024 y ya no estará en Los Ángeles 2028. El pádel, el vóley playa y el skate crecen en las plazas de la ciudad.",
   fu:"noticia deportiva reciente", q:"¿Qué hace que una práctica se vuelva deporte? ¿Qué deportes se juegan en tu barrio?",
   og:"Que los estudiantes mejoren su desempeño en prácticas deportivas leyendo situaciones de juego y tomando decisiones tácticas.",
   ob:["Leer una situación de juego y elegir la acción más conveniente.", "Ejecutar acciones tácticas simples de ataque y defensa.", "Analizar una jugada en video o en vivo con vocabulario táctico.", "Comparar prácticas deportivas de la escuela, el club y el barrio."],
   de:["Con la figura del ataque y la defensa, se repasan los principios tácticos: conservar la pelota, avanzar, finalizar; recuperar, impedir el avance, proteger el arco.", "Situaciones reducidas de 3 contra 3, con pecheras de dos colores y consignas tácticas: buscar el espacio libre, defender en bloque.", "Juego con «pausa»: el docente detiene la jugada, el que tiene la pelota explica qué ve y qué decide.", "Se analiza una jugada filmada con el celular o en vivo, nombrando las acciones de ataque y defensa.", "En grupos comparan prácticas deportivas de la escuela, el club y el barrio (pádel, skate, fútbol, vóley) y argumentan cuál es más accesible."],
   ci:["Cada grupo comparte una decisión táctica que funcionó.", "Cada estudiante anota una práctica deportiva de su barrio que le gustaría probar."],
   cr:"Lee la situación de juego y elige una acción táctica adecuada.",
   nap:["Lectura de situaciones motrices", "Acciones colectivas de ataque y defensa"], fig:["ef150-ataque"],
   rec:["Pelotas del deporte elegido", "Pecheras de dos colores", "Celular para filmar una jugada, uno por grupo"]},
  {a:["10"], k:/^condicion fisica y salud/,
   ec:"trote suave y movilidad articular; cada estudiante toma su pulso en reposo.",
   v:"Se plantea una situación", f:"Muchos adolescentes pasan varias horas por día frente a pantallas, sin contar la escuela. Al mismo tiempo, crecen los grupos de running y los gimnasios al aire libre en las plazas.",
   fu:"situación de actualidad", q:"¿Cómo está tu condición física? ¿Cómo se mide sin un laboratorio?",
   og:"Que los estudiantes evalúen su condición física con pruebas sencillas y relacionen los resultados con su salud.",
   ob:["Aplicar pruebas sencillas de condición física: resistencia, fuerza, flexibilidad y velocidad.", "Registrar e interpretar los propios resultados sin compararse con otros.", "Relacionar la condición física con la salud y los hábitos diarios.", "Proponer una meta personal realista a partir de los resultados."],
   de:["Con la figura de la condición física y salud, se presentan las capacidades que se evalúan y para qué sirve cada prueba.", "Estaciones de evaluación: carrera de ida y vuelta, salto en largo sin carrera, flexión de tronco sentado, abdominales en 30 segundos.", "Cada estudiante registra sus resultados en su planilla, que es personal y no se compara con la de otros.", "Se relacionan los resultados con hábitos: horas de sueño, pantallas, alimentación y actividad diaria.", "Cada estudiante propone una meta personal para dentro de un mes y justifica por qué es realista."],
   ci:["Se guardan las planillas para repetir las pruebas en un mes.", "Cada estudiante anota un hábito que ayuda a su meta."],
   cr:"Registra sus resultados y plantea una meta personal realista.",
   nap:["Plan personalizado", "Hábitos saludables y prácticas placenteras"], fig:["ef150-capacidades"],
   rec:["Cinta métrica y cronómetro", "Planilla personal de resultados", "Colchonetas y conos"]},
  {a:["10"], k:/^practicas en la naturaleza/,
   ec:"juego de orientación por equipos en el predio de la escuela con un croquis y balizas.",
   v:"Se plantea una salida", f:"En Tafí del Valle se practican trekking y ciclismo de montaña, y en San Javier, parapente. Cada temporada se rescatan caminantes que salieron sin agua, sin abrigo o sin avisar a nadie.",
   fu:"situación de los valles tucumanos", q:"¿Qué tienen en común los rescates? ¿Qué decisiones evitan un accidente?",
   og:"Que los estudiantes diseñen y gestionen una práctica en la naturaleza con planificación, orientación, normas de seguridad y cuidado del ambiente.",
   ob:["Planificar una práctica en la naturaleza con recorrido, equipo y tiempos.", "Orientarse con mapa y brújula en un recorrido.", "Prever riesgos y un plan de emergencia.", "Argumentar decisiones de seguridad y cuidado ambiental."],
   de:["Con la figura de la salida a la naturaleza, se repasan el equipo, las normas de «no dejar rastro» y el plan de emergencia.", "Carrera de orientación en el predio: cada equipo encuentra balizas con mapa y brújula.", "En grupos planifican prácticas en la naturaleza (una caminata en Tafí del Valle, una bicicleteada): recorrido, distancia, desnivel, horarios, equipo y a quién avisar.", "Cada grupo identifica riesgos (calor, tormenta, perderse, lesión) y escribe qué hacer en cada caso.", "Se comparan los planes y cada grupo argumenta sus decisiones de seguridad y cuidado ambiental."],
   ci:["Se elige un plan para presentar a la dirección de la escuela.", "Cada estudiante anota el número de emergencias y a quién avisaría antes de salir."],
   cr:"Planifica una salida con plan de emergencia y normas de cuidado ambiental.",
   nap:["Diseño y gestión de proyectos en ambientes naturales", "Desplazamientos seguros con técnicas"], fig:["ef150-naturaleza"],
   rec:["Mapa del predio y balizas", "Brújulas, una por equipo", "Mapa de Tafí del Valle o de la zona elegida"]},
  {a:["11"], k:/^planificacion del propio entrenamiento/,
   ec:"trote, movilidad articular y ejercicios de técnica de carrera.",
   v:"Se plantea una situación", f:"Una aplicación de celular promete «ponerte en forma en 30 días» con el mismo plan para todos. Un compañero lo empezó con todo y a la semana tenía dolor de rodillas y abandonó.",
   fu:"situación habitual", q:"¿Por qué falló el plan? ¿Qué debería tener en cuenta un plan hecho para vos?",
   og:"Que los estudiantes planifiquen su propio entrenamiento aplicando los principios de frecuencia, intensidad, tiempo y tipo, y la progresión.",
   ob:["Aplicar los principios de frecuencia, intensidad, tiempo y tipo a un plan semanal.", "Diseñar un plan de entrenamiento personal de cuatro semanas con progresión.", "Registrar las sesiones y el esfuerzo percibido.", "Argumentar las decisiones del plan según el propio punto de partida."],
   de:["Con la figura del plan de entrenamiento, se presentan los principios: frecuencia, intensidad, tiempo, tipo y progresión.", "Cada estudiante parte de sus resultados de condición física y elige un objetivo: resistencia, fuerza o flexibilidad.", "Cada estudiante diseña la planificación del propio entrenamiento para cuatro semanas, aumentando de a poco la carga.", "Se prueba en clase la primera sesión del plan y se registra el esfuerzo percibido del 1 al 10.", "En parejas revisan los planes y cada uno argumenta por qué su progresión es segura."],
   ci:["Cada estudiante ajusta su plan con las devoluciones del compañero.", "Se acuerda cuándo se revisa el registro de las sesiones."],
   cr:"Diseña un plan personal con progresión y lo fundamenta.",
   nap:["Plan personalizado", "Habilidades específicas"], fig:["ef150-plan"],
   rec:["Planilla del plan de cuatro semanas", "Escala de esfuerzo percibido del 1 al 10", "Resultados de las pruebas de condición física"]},
  {a:["11"], k:/^deporte, juego limpio/,
   ec:"juego de pases con la consigna de saludar al rival antes de empezar y al terminar.",
   v:"Se plantea una situación", f:"En un torneo infantil de fútbol, los padres insultaron al árbitro desde la tribuna hasta que el partido se suspendió. En otro, un jugador avisó que la pelota había salido aunque el árbitro no lo vio.",
   fu:"situaciones de canchas argentinas", q:"¿Qué es jugar limpio? ¿De quién depende la convivencia en el deporte?",
   og:"Que los estudiantes practiquen el deporte con juego limpio y convivencia, y analicen críticamente la violencia y los modelos del deporte en los medios.",
   ob:["Identificar acciones de juego limpio y de juego sucio en situaciones deportivas.", "Aplicar un código de convivencia acordado durante un partido.", "Analizar el papel de los medios y del público en la violencia del deporte.", "Argumentar una propuesta para mejorar la convivencia en los torneos escolares."],
   de:["Con la figura del juego limpio, se identifican acciones de juego limpio (saludar, reconocer una falta, ayudar al rival caído) y de juego sucio (simular, insultar, lesionar).", "Cada grupo redacta un código de convivencia de cinco puntos y se juega un partido aplicándolo, con puntos extra por acciones de juego limpio.", "Se analizan titulares y videos de violencia en el deporte: ¿qué papel tienen los medios, los padres y el público?", "Debate: ¿el resultado justifica todo? Cada grupo argumenta su posición con ejemplos del deporte, el juego limpio y la convivencia.", "Cada grupo escribe una propuesta concreta para mejorar la convivencia en los torneos escolares."],
   ci:["Se elige la propuesta para presentar al centro de estudiantes.", "Cada estudiante anota una acción de juego limpio que vio hoy."],
   cr:"Aplica el código de convivencia acordado durante el partido.",
   nap:["Posición crítica sobre los modelos", "Deporte escolar colaborativo"], fig:["ef150-juegolimpio"],
   rec:["Pelotas y pecheras", "Planilla de puntos por juego limpio"]},
  {a:["11"], k:/^organizacion de eventos deportivos/,
   ec:"juego de postas por equipos, armado por los propios estudiantes.",
   v:"Se plantea un desafío", f:"Los Juegos Evita reúnen cada año a miles de chicos de todo el país. Detrás de cada partido hay alguien que armó el fixture, consiguió las canchas, llamó a los árbitros y avisó los horarios.",
   fu:"Juegos Nacionales Evita", q:"¿Cuántas tareas hay detrás de un torneo? ¿Podríamos organizar uno en la escuela?",
   og:"Que los estudiantes organicen un evento deportivo escolar con comisiones, cronograma, fixture y reglamento.",
   ob:["Identificar las tareas de organización de eventos deportivos.", "Armar un fixture de todos contra todos o por eliminación.", "Distribuir tareas en comisiones con responsables y fechas.", "Evaluar el evento con una encuesta a los participantes."],
   de:["Con la figura del fixture, se comparan los sistemas de todos contra todos y de eliminación, y cuántos partidos requiere cada uno.", "En grupos arman en una planilla el fixture de un torneo de la escuela para la cantidad real de equipos y la cantidad de canchas.", "Se reparten las comisiones de organización de eventos deportivos: fixture, reglamento, árbitros, difusión, primeros auxilios e hidratación.", "Cada comisión presenta su plan con responsables y fechas, y el curso lo compara con el cronograma general.", "Se prepara una encuesta para los participantes y se justifica qué preguntas sirven para mejorar el próximo evento."],
   ci:["Se deja el cronograma con responsables en una cartulina del curso.", "Cada estudiante anota su tarea y su fecha."],
   cr:"Arma un fixture correcto para la cantidad de equipos y canchas.",
   nap:["Deporte escolar colaborativo", "Acciones colectivas de ataque y defensa"], fig:["ef150-fixture"],
   rec:["Planilla del fixture", "Afiches o cartulinas y fibrones", "Planilla para registrar las respuestas de la encuesta"]},
  {a:["12"], k:/^proyecto personal de vida activa/,
   ec:"cada estudiante dirige un ejercicio de la entrada en calor para todo el curso.",
   v:"Se plantea una pregunta", f:"Al terminar la secundaria, muchos jóvenes dejan de hacer actividad física: ya no hay clase de Educación Física, empiezan a trabajar o a estudiar y el tiempo no alcanza.",
   fu:"situación de los egresados", q:"¿Cómo vas a seguir moviéndote el año que viene? ¿Qué te gustaría hacer y qué te lo impide?",
   og:"Que los estudiantes diseñen un proyecto personal de vida activa realista para después de la escuela, con metas, horarios y lugares posibles.",
   ob:["Identificar prácticas corporales que disfruta y que puede sostener.", "Relevar lugares y opciones gratuitas o accesibles del barrio.", "Diseñar un proyecto personal de vida activa con metas y horarios.", "Fundamentar el proyecto según sus gustos, tiempos y posibilidades."],
   de:["Con la figura de la vida activa, se repasan la recomendación de actividad física y las formas de moverse: deporte, danza, caminata, bicicleta, tareas del día.", "Cada estudiante identifica las prácticas corporales que disfruta y las que podría sostener con poco dinero y poco tiempo.", "En grupos relevan lugares y opciones del barrio: plazas, polideportivos municipales, clubes, grupos de running.", "Cada estudiante diseña su proyecto personal de vida activa: qué, cuándo, dónde, con quién y una meta para seis meses.", "En parejas presentan el proyecto y cada uno lo fundamenta según sus gustos, tiempos y posibilidades."],
   ci:["Se comparte una lista de lugares del barrio para todo el curso.", "Cada estudiante anota el primer paso de su proyecto para esta semana."],
   cr:"Diseña un proyecto de vida activa realista y lo fundamenta.",
   nap:["Hábitos saludables y prácticas placenteras", "Plan personalizado"], fig:["ef150-vidaactiva"],
   rec:["Planilla del proyecto personal", "Lista de polideportivos, plazas y clubes del barrio"]},
  {a:["12"], k:/^practicas corporales y salud integral/,
   ec:"juego de movilidad y respiración en ronda, con música tranquila.",
   v:"Se plantea una situación", f:"En redes sociales circulan rutinas para «tener el cuerpo del verano» y fotos retocadas. Al mismo tiempo, crecen las consultas por ansiedad y trastornos alimentarios en adolescentes.",
   fu:"situación de las redes sociales", q:"¿Qué cuerpo muestran las redes? ¿Qué tiene que ver la salud con cómo nos sentimos?",
   og:"Que los estudiantes relacionen las prácticas corporales con la salud integral (física, emocional y social) y analicen críticamente los modelos corporales de los medios.",
   ob:["Identificar las dimensiones física, emocional y social de la salud integral.", "Realizar prácticas corporales de relajación y respiración.", "Analizar críticamente imágenes de cuerpos en redes sociales.", "Argumentar por qué no hay un único cuerpo saludable."],
   de:["Con la figura de la salud integral, se presentan sus dimensiones física, emocional y social, y cómo se relacionan.", "Prácticas corporales de respiración y relajación: respiración abdominal, relajación progresiva, estiramientos lentos.", "En grupos analizan imágenes de cuerpos en redes sociales: qué muestran, qué ocultan, qué filtros usan, qué venden.", "Se comparan los modelos corporales de las redes con la diversidad de cuerpos de deportistas reales (rugby, gimnasia, básquet, atletismo).", "Debate: ¿existe un único cuerpo saludable? Cada grupo argumenta su posición."],
   ci:["Cada estudiante dice una práctica corporal que lo hace sentir bien.", "Se comparte información de dónde pedir ayuda si alguien la necesita."],
   cr:"Analiza críticamente modelos corporales de las redes con argumentos.",
   nap:["Posición crítica sobre los modelos", "Hábitos saludables y prácticas placenteras"], fig:["ef150-salud"],
   rec:["Colchonetas", "Parlante y música tranquila", "Imágenes de redes sociales seleccionadas por el docente"]},
  {a:["12"], k:/^liderazgo y organizacion de practicas recreativas/,
   ec:"juego recreativo dirigido por un grupo de estudiantes, con reglas explicadas por ellos.",
   v:"Se plantea un desafío", f:"La escuela primaria de al lado pidió ayuda para la jornada del Día del Estudiante: quieren juegos para 120 chicos de 6 a 11 años durante dos horas.",
   fu:"desafío para el curso", q:"¿Qué juegos sirven para tantos chicos y de edades distintas? ¿Qué hace un buen animador?",
   og:"Que los estudiantes ejerzan el liderazgo en la organización y conducción de prácticas recreativas para otros grupos.",
   ob:["Seleccionar juegos recreativos adecuados a la edad y la cantidad de participantes.", "Conducir un juego: explicar, demostrar, organizar y cuidar.", "Organizar una jornada recreativa con roles y estaciones.", "Evaluar la propia conducción con la devolución de los compañeros."],
   de:["Con la figura de la jornada recreativa, se presentan los roles (coordinación, animación, materiales, seguridad) y las claves para conducir un juego: explicar breve, demostrar, organizar y cuidar.", "En grupos seleccionan juegos para chicos de 6 a 11 años y los adaptan para 20 participantes por estación.", "Cada grupo conduce su juego al resto del curso, que juega como si fueran los chicos.", "Se organiza la jornada de prácticas recreativas: estaciones, rotación, horarios, materiales y responsables.", "Cada grupo recibe una devolución de los compañeros y argumenta qué cambiaría en su conducción para mejorar el liderazgo."],
   ci:["Se deja armado el plano de estaciones y el cronograma de la jornada.", "Cada estudiante anota su rol el día de la jornada."],
   cr:"Conduce un juego explicando, demostrando y cuidando al grupo.",
   nap:["Deporte escolar colaborativo", "Prácticas expresivas, coreografías"], fig:["ef150-jornada"],
   rec:["Pelotas, aros, sogas y conos", "Plano de estaciones de la jornada", "Pecheras para identificar a los animadores"]}
];

/* Sugerencias: en Educación Física, la situación del tema, la entrada en calor, objetivos, actividades, cierre y criterios */
function sugerenciasV112V151(ctx){
  const o = sugerenciasV112V150(ctx);
  try {
    if (!o || state.modo !== "clase") return o;
    const T = efTema150(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`En ronda. ${T.v}: «${T.f}» (${T.fu}). Se pregunta: ${T.q}`, `Entrada en calor: ${T.ec}`]);
    o.desarrollo = toList(T.de);
    if (T.rec) o.recursos = toList(T.rec);
    o.cierre = toList(["Vuelta a la calma: elongación de los grupos musculares trabajados y respiración.", "En ronda se vuelve a la pregunta del inicio y se responde con lo trabajado en la clase.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${o.pregunta_g}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Volvé a la situación del inicio y respondé: ${T.q}` : l).join("\n");
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => /^ajusta sus acciones motrices a la tarea|^resuelve situaciones motrices vinculadas|^participa en las propuestas respetando las reglas|^reconoce los efectos de la actividad fisica|^colabora en el trabajo en equipo y en el cuidado/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const parecido = (x, y) => { const rx = raicesCoh(x), ry = raicesCoh(y); return rx.length && rx.filter(k => ry.includes(k)).length >= Math.ceil(rx.length * 0.6); };
    const deObj = T.ob.map(criterioDeObjetivo).filter(Boolean).map(sinPunto).filter(c => !parecido(c, T.cr));
    const todos = [cr[0], ...deObj, ...cr.slice(1)].filter((c, i, A) => A.findIndex(k => norm(k) === norm(c)) === i);
    o.criterios = toList(todos.slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) || dePlantilla(l.split("|")[0]) ? (rub ? fila : sinPunto(T.cr)) : l).filter((l, i, A) => A.indexOf(l) === i).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugEF150", e, "aviso"); }
  return o;
}

function napSugeridosV151(materia, anio, pesos, max, anual){
  const R = napSugeridosV150(materia, anio, pesos, max, anual);
  try {
    if (anual || materia !== "educacion_fisica" || !ef150()) return R;
    const T = efTema150(), D = T && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    T.nap.forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Educación Física */
const FIG150 = [
  {id:"ef150-cuerpo", mat:"educacion_fisica", t:"Corporeidad: cómo el cuerpo se percibe y se orienta", svg:() => {
    let o = `<circle cx="400" cy="120" r="30" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="3"/><path d="M400 150 v120 M340 190 h120 M400 270 l-50 110 M400 270 l50 110" stroke="${FT_AZUL}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    [["Esquema corporal", "conocer las partes", "y cómo se mueven", 40, 70, HIS_CLARO.verde, FT_VERDE], ["Lateralidad", "derecha e izquierda;", "lado dominante", 540, 70, HIS_CLARO.naranja, FT_NARANJA], ["Equilibrio", "la vista, el oído", "y los pies ayudan", 40, 280, HIS_CLARO.violeta, FT_VIOLETA], ["Orientación", "dónde estoy respecto", "de objetos y personas", 540, 280, HIS_CLARO.rojo, FT_ROJO]].forEach(([a, b, c, x, y, f, k]) => { o += c148(x, y, 220, 96, f, k, [a, b, c], {fs:15, b1:1}); });
    o += ftT(400, 420, "Sin la vista, el equilibrio depende más del oído interno y de los pies.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "El cuerpo que siente y se mueve"), "Corporeidad: el cuerpo que somos, no solo el que tenemos."); }},
  {id:"ef150-capacidades", mat:"educacion_fisica", t:"Capacidades condicionales y coordinativas", svg:() => {
    let o = c148(30, 64, 360, 40, HIS_CLARO.azul, FT_AZUL, ["Condicionales: dependen de la energía"], {fs:15, b:true}) + c148(410, 64, 360, 40, HIS_CLARO.verde, FT_VERDE, ["Coordinativas: dependen del control"], {fs:15, b:true});
    [["Resistencia", "sostener un esfuerzo"], ["Fuerza", "vencer una resistencia"], ["Velocidad", "moverse en poco tiempo"], ["Flexibilidad", "amplitud del movimiento"]].forEach(([a, b], i) => { o += c148(30, 118 + i * 72, 360, 62, "#ffffff", FT_AZUL, [a, b], {fs:15, b1:1}); });
    [["Equilibrio", "mantener la postura"], ["Ritmo", "moverse a tiempo"], ["Orientación", "ubicarse en el espacio"], ["Reacción", "responder a una señal"]].forEach(([a, b], i) => { o += c148(410, 118 + i * 72, 360, 62, "#ffffff", FT_VERDE, [a, b], {fs:15, b1:1}); });
    o += ftT(400, 428, "Un arquero de handball necesita reacción; un maratonista, resistencia.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Qué capacidades entrenamos"), "Todos los deportes combinan las dos familias."); }},
  {id:"ef150-cooperativo", mat:"educacion_fisica", t:"Juego cooperativo y juego competitivo", svg:() => {
    let o = c148(30, 70, 360, 220, HIS_CLARO.verde, FT_VERDE, ["Cooperativo", "un objetivo común", "todos ganan o todos pierden", "nadie queda eliminado", "se gana acordando"], {fs:16, b1:1});
    o += c148(410, 70, 360, 220, HIS_CLARO.naranja, FT_NARANJA, ["Competitivo", "objetivos opuestos", "unos ganan y otros pierden", "puede haber eliminados", "se gana superando al otro"], {fs:16, b1:1});
    o += c148(130, 316, 540, 100, "#ffffff", FT_SUAVE, ["Para cooperar: planificar · probar · fallar · ajustar", "Una regla puede volver más inclusivo cualquier juego."], {fs:15, b1:1});
    return pie148(t148(o, "Jugar con otros o contra otros"), "Los dos tienen valor; el cooperativo enseña a acordar."); }},
  {id:"ef150-higiene", mat:"educacion_fisica", t:"Cuidados antes, durante y después de la actividad física", svg:() => {
    let o = fila148([[["Antes", "desayuno liviano", "ropa cómoda y gorra", "protector solar", "agua en la mochila"], HIS_CLARO.azul, FT_AZUL], [["Durante", "tomar agua seguido", "pausas a la sombra", "avisar si te sentís mal"], HIS_CLARO.naranja, FT_NARANJA], [["Después", "vuelta a la calma", "higiene y ropa seca", "comida y descanso"], HIS_CLARO.verde, FT_VERDE]], 70, 190, true);
    o += c148(110, 290, 580, 130, HIS_CLARO.rojo, FT_ROJO, ["Señales de alerta por calor", "sed intensa · mareo · dolor de cabeza · piel muy caliente", "Qué hacer: sombra, agua de a sorbos, aflojar la ropa", "y avisar a un adulto enseguida."], {fs:15, b1:1});
    return pie148(t148(o, "Moverse con calor, sin riesgos"), "En verano, en Tucumán, se superan los 35 °C."); }},
  {id:"ef150-gimnasia", mat:"educacion_fisica", t:"Rol adelante: puntos clave y ayudas", svg:() => {
    const P = [["1. Cuclillas", "manos al frente,", "apoyadas en el piso"], ["2. Mentón al pecho", "la nuca apoya,", "no la cabeza"], ["3. Rodar", "espalda redonda,", "rodillas juntas"], ["4. Terminar", "de pie,", "sin apoyar las manos"]];
    let o = ""; P.forEach(([a, b, c], i) => { o += c148(20 + i * 195, 70, 180, 110, i === 1 ? HIS_CLARO.rojo : HIS_CLARO.azul, i === 1 ? FT_ROJO : FT_AZUL, [a, b, c], {fs:14, b1:1}); if (i < 3) o += ftFlecha(201 + i * 195, 125, 214 + i * 195, 125, FT_TINTA, 2.5); });
    [0, 1, 2, 3].forEach(i => { const x = 110 + i * 195; o += i === 0 ? `<circle cx="${x}" cy="226" r="12" fill="${FT_TINTA}"/><path d="M${x} 238 q-18 10 -6 32 M${x} 238 l22 24" stroke="${FT_TINTA}" stroke-width="5" fill="none"/>` : i === 3 ? `<circle cx="${x}" cy="210" r="12" fill="${FT_TINTA}"/><path d="M${x} 222 v34 l-10 24 M${x} 256 l10 24" stroke="${FT_TINTA}" stroke-width="5" fill="none"/>` : `<circle cx="${x}" cy="250" r="28" fill="none" stroke="${FT_TINTA}" stroke-width="5"/><circle cx="${x + (i === 1 ? -16 : 16)}" cy="${i === 1 ? 236 : 264}" r="9" fill="${FT_TINTA}"/>`; });
    o += `<rect x="20" y="284" width="760" height="10" rx="3" fill="${HIS_CLARO.verde}" stroke="${FT_VERDE}"/>`;
    o += c148(60, 318, 680, 100, "#ffffff", FT_SUAVE, ["Ayuda: un compañero al costado, una mano en la nuca y otra en la cadera.", "Progresión: plano inclinado de colchonetas → piso → enlazar con otro elemento.", "Si duele el cuello, se para y se revisa la técnica."], {fs:14});
    return pie148(t148(o, "Rodar sin lastimarse"), "Siempre sobre colchonetas y con espacio libre alrededor."); }},
  {id:"ef150-habilidades", mat:"educacion_fisica", t:"De las habilidades básicas a las específicas", svg:() => {
    let o = fila148([[["Básicas", "correr · saltar", "lanzar · recibir", "picar · rodar"], HIS_CLARO.azul, FT_AZUL], [["Combinadas", "recibir corriendo", "picar y lanzar", "saltar y recibir"], HIS_CLARO.verde, FT_VERDE], [["Específicas", "bandeja en básquet", "lanzamiento en salto", "en handball"], HIS_CLARO.naranja, FT_NARANJA]], 74, 140, true);
    o += c148(60, 250, 680, 80, HIS_CLARO.gris, FT_GRIS, ["Contraataque de básquet: recibir → picar → saltar → esquivar → lanzar", "cinco habilidades en tres segundos"], {fs:15, b1:1});
    o += c148(160, 350, 480, 70, "#ffffff", FT_ROJO, ["Con un oponente cerca, todo se vuelve más difícil:", "primero sin rival, después con rival."], {fs:14});
    return pie148(t148(o, "Las habilidades se combinan"), "Se avanza de lo simple a lo complejo."); }},
  {id:"ef150-deporte", mat:"educacion_fisica", t:"Elementos constitutivos del deporte", svg:() => {
    let o = c148(310, 200, 180, 80, HIS_CLARO.naranja, FT_NARANJA, ["Deporte"], {fs:20, b:true});
    [["Reglamento", "qué se puede y qué no", 40, 70], ["Espacio", "cancha, áreas, arcos", 300, 70], ["Tiempo", "duración, tiempos muertos", 560, 70], ["Técnica", "cómo se ejecuta", 40, 330], ["Táctica", "qué decido y cuándo", 300, 330], ["Comunicación", "señas, voces, roles", 560, 330]].forEach(([a, b, x, y]) => { o += c148(x, y, 200, 72, HIS_CLARO.azul, FT_AZUL, [a, b], {fs:15, b1:1}) + ftFlecha(x + 100, y < 200 ? y + 74 : y - 2, 400, y < 200 ? 198 : 282, FT_TINTA, 2); });
    return pie148(t148(o, "Qué hace a un deporte"), "Un juego del recreo tiene reglas; un deporte las tiene escritas y controladas."); }},
  {id:"ef150-equipo", mat:"educacion_fisica", t:"Roles, comunicación y acuerdos en un equipo", svg:() => {
    let o = fila148([[["Guía", "propone y ordena"], HIS_CLARO.azul, FT_AZUL], [["Observador", "mira qué falla"], HIS_CLARO.violeta, FT_VIOLETA], [["Animador", "sostiene el ánimo"], HIS_CLARO.naranja, FT_NARANJA], [["Todos", "ejecutan y cuidan"], HIS_CLARO.verde, FT_VERDE]], 74, 90, false);
    o += c148(30, 190, 360, 150, "#ffffff", FT_AZUL, ["Comunicación clara", "una consigna por vez", "«¡Ya!» a la vez para todos", "nombres, no «vos»"], {fs:15, b1:1});
    o += c148(410, 190, 360, 150, "#ffffff", FT_ROJO, ["Cuando hay un conflicto", "se para el juego", "cada uno dice qué pasó", "se acuerda y se sigue"], {fs:15, b1:1});
    o += ftT(400, 390, "Lista de cotejo: ¿escuchamos? · ¿participaron todos? · ¿nos animamos?", {a:"middle", fs:15, c:FT_TINTA});
    return pie148(t148(o, "Un equipo se organiza"), "Los roles rotan: cada uno prueba todos."); }},
  {id:"ef150-ataque", mat:"educacion_fisica", t:"Ataque y defensa: principios y roles", svg:() => {
    let o = `<rect x="200" y="70" width="400" height="250" fill="${HIS_CLARO.verde}" stroke="${FT_VERDE}" stroke-width="3"/><line x1="400" y1="70" x2="400" y2="320" stroke="${FT_VERDE}" stroke-width="2"/><path d="M200 150 a40 45 0 0 1 0 90 M600 150 a40 45 0 0 0 0 90" fill="none" stroke="${FT_VERDE}" stroke-width="2"/>`;
    [[470, 130], [520, 230], [450, 270]].forEach(([x, y], i) => { o += `<circle cx="${x}" cy="${y}" r="13" fill="${FT_AZUL}"/>`; });
    [[550, 170], [560, 250]].forEach(([x, y]) => { o += `<circle cx="${x}" cy="${y}" r="13" fill="${FT_ROJO}"/>`; });
    o += `<circle cx="484" cy="118" r="6" fill="${FT_NARANJA}"/>` + ftFlecha(470, 130, 515, 220, FT_AZUL, 2);
    o += c148(20, 70, 170, 120, HIS_CLARO.azul, FT_AZUL, ["Atacar", "conservar", "avanzar", "finalizar"], {fs:14, b1:1});
    o += c148(610, 70, 170, 120, HIS_CLARO.rojo, FT_ROJO, ["Defender", "recuperar", "impedir avanzar", "proteger el arco"], {fs:14, b1:1});
    o += c148(80, 340, 640, 80, "#ffffff", FT_SUAVE, ["Sin pelota también se juega: buscar el espacio libre (ataque)", "o cerrarlo (defensa). Se pasa al que está libre."], {fs:14});
    return pie148(t148(o, "Dos equipos, dos lógicas"), "3 contra 2: el atacante libre es la clave."); }},
  {id:"ef150-pulso", mat:"educacion_fisica", t:"Frecuencia cardíaca: cómo se toma y zonas de esfuerzo", svg:() => {
    let o = c148(30, 64, 330, 160, HIS_CLARO.azul, FT_AZUL, ["Tomar el pulso", "dos dedos en la muñeca o el cuello", "contar 15 segundos", "multiplicar por 4", "= pulsaciones por minuto"], {fs:15, b1:1});
    o += c148(30, 240, 330, 110, HIS_CLARO.gris, FT_GRIS, ["FC máxima estimada", "220 − edad", "a los 15 años: 205"], {fs:16, b1:1});
    const Z = [["Intensa: 75 % a 90 %", "154 a 185", FT_ROJO], ["Moderada: 60 % a 75 %", "123 a 154", FT_NARANJA], ["Suave: 50 % a 60 %", "103 a 123", FT_VERDE], ["Reposo", "60 a 100", FT_GRIS]];
    Z.forEach(([a, b, c], i) => { const y = 70 + i * 72; o += `<rect x="390" y="${y}" width="380" height="62" rx="8" fill="${c}"/>` + ftT(408, y + 27, a, {fs:15, b:true, c:"#ffffff"}) + ftT(408, y + 50, `${b} pulsaciones por minuto`, {fs:13, c:"#ffffff"}); });
    o += ftT(580, 384, "Ejemplo para 15 años", {a:"middle", fs:13, c:FT_SUAVE, it:true});
    o += ftT(400, 420, "Para la resistencia aeróbica, se trabaja en la zona moderada.", {a:"middle", fs:15, c:FT_TINTA});
    return pie148(t148(o, "El corazón mide el esfuerzo"), "La fórmula es una estimación; cada cuerpo es distinto."); }},
  {id:"ef150-sesion", mat:"educacion_fisica", t:"Partes de una sesión de actividad física", svg:() => {
    let o = fila148([[["Entrada en calor", "10 minutos", "sube la temperatura", "y prepara articulaciones"], HIS_CLARO.naranja, FT_NARANJA], [["Parte principal", "20 a 40 minutos", "el objetivo de la sesión:", "juego, circuito, técnica"], HIS_CLARO.azul, FT_AZUL], [["Vuelta a la calma", "5 a 10 minutos", "baja el pulso:", "elongación y respiración"], HIS_CLARO.verde, FT_VERDE]], 74, 150, true);
    o += `<path d="M60 380 C150 380 170 290 280 280 S500 250 560 270 S690 380 740 380" fill="none" stroke="${FT_ROJO}" stroke-width="4"/>`;
    o += ftT(60, 410, "intensidad", {fs:13, c:FT_ROJO, b:true}) + ftT(400, 410, "La intensidad sube de a poco y baja de a poco.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Una sesión tiene tres partes"), "Saltear la entrada en calor aumenta el riesgo de lesión."); }},
  {id:"ef150-naturaleza", mat:"educacion_fisica", t:"Salida a la naturaleza: mochila, orientación y cuidado", svg:() => {
    let o = c148(30, 64, 240, 220, HIS_CLARO.azul, FT_AZUL, ["Mochila", "agua (2 litros)", "abrigo e impermeable", "gorra y protector", "linterna · botiquín", "bolsa para residuos"], {fs:14, b1:1});
    o += `<circle cx="400" cy="170" r="90" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="3"/><path d="M400 90 l14 80 l-14 -10 l-14 10z" fill="${FT_ROJO}"/><path d="M400 250 l14 -80 l-14 10 l-14 -10z" fill="${FT_GRIS}"/>`;
    o += ftT(400, 76, "N", {a:"middle", fs:18, b:true, c:FT_ROJO}) + ftT(400, 280, "S", {a:"middle", fs:18, b:true}) + ftT(500, 176, "E", {a:"middle", fs:18, b:true}) + ftT(300, 176, "O", {a:"middle", fs:18, b:true});
    o += c148(530, 64, 240, 220, HIS_CLARO.verde, FT_VERDE, ["No dejar rastro", "llevarse los residuos", "no salir del sendero", "no hacer fuego", "respetar fauna y flora"], {fs:14, b1:1});
    o += c148(110, 310, 580, 110, HIS_CLARO.rojo, FT_ROJO, ["Antes de salir", "avisar recorrido y horario de regreso", "volver antes de que oscurezca · revisar el pronóstico"], {fs:15, b1:1});
    return pie148(t148(o, "Salir al cerro con un plan"), "Al mediodía, el sol marca aproximadamente el norte."); }},
  {id:"ef150-plan", mat:"educacion_fisica", t:"Principios del entrenamiento y plan de cuatro semanas", svg:() => {
    let o = fila148([[["Frecuencia", "cuántas veces", "por semana"], HIS_CLARO.azul, FT_AZUL], [["Intensidad", "qué tan fuerte", "(pulso, esfuerzo)"], HIS_CLARO.rojo, FT_ROJO], [["Tiempo", "cuántos minutos"], HIS_CLARO.naranja, FT_NARANJA], [["Tipo", "qué actividad"], HIS_CLARO.verde, FT_VERDE]], 68, 100, false);
    const W = [["Semana 1", "3 × 15 min trote suave", 1], ["Semana 2", "3 × 20 min trote suave", 1.3], ["Semana 3", "3 × 25 min, con 2 cambios de ritmo", 1.6], ["Semana 4", "3 × 20 min: semana de descanso activo", 1.3]];
    W.forEach(([a, b, k], i) => { const y = 196 + i * 52; o += ftT(40, y + 28, a, {fs:15, b:true}) + `<rect x="150" y="${y + 6}" width="${180 * k}" height="32" rx="6" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}"/>` + ftT(160 * 1 + 180 * k + 10, y + 28, b, {fs:14}); });
    o += ftT(400, 428, "Progresión: aumentar de a poco, no más del 10 % por semana.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Un plan hecho para vos"), "Ejemplo para resistencia; se ajusta con el registro de esfuerzo."); }},
  {id:"ef150-juegolimpio", mat:"educacion_fisica", t:"Juego limpio y juego sucio", svg:() => {
    let o = c148(30, 70, 360, 220, HIS_CLARO.verde, FT_VERDE, ["Juego limpio", "saludar al rival y al árbitro", "reconocer una falta propia", "ayudar al rival caído", "aceptar el resultado"], {fs:16, b1:1});
    o += c148(410, 70, 360, 220, HIS_CLARO.rojo, FT_ROJO, ["Juego sucio", "simular una falta", "insultar o burlarse", "buscar lesionar", "presionar al árbitro"], {fs:16, b1:1});
    o += fila148([[["Jugadores"], HIS_CLARO.gris, FT_GRIS], [["Entrenadores"], HIS_CLARO.gris, FT_GRIS], [["Público y familias"], HIS_CLARO.gris, FT_GRIS], [["Medios"], HIS_CLARO.gris, FT_GRIS]], 330, 50, false);
    o += ftT(400, 414, "La convivencia depende de todos los que rodean el juego.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Ganar no justifica todo"), "Un código de convivencia se acuerda antes de jugar."); }},
  {id:"ef150-fixture", mat:"educacion_fisica", t:"Fixture: todos contra todos y eliminación", svg:() => {
    let o = ftT(210, 76, "Todos contra todos (4 equipos)", {a:"middle", fs:15, b:true, c:FT_AZUL});
    [["Fecha 1", "A–B · C–D"], ["Fecha 2", "A–C · B–D"], ["Fecha 3", "A–D · B–C"]].forEach(([a, b], i) => { o += c148(40, 92 + i * 64, 340, 52, HIS_CLARO.azul, FT_AZUL, [`${a}: ${b}`], {fs:15}); });
    o += ftT(210, 300, "n equipos: n × (n − 1) ÷ 2 partidos", {a:"middle", fs:14, b:true}) + ftT(210, 322, "4 equipos → 6 partidos · 8 equipos → 28", {a:"middle", fs:13, c:FT_SUAVE});
    o += ftT(600, 76, "Eliminación (8 equipos)", {a:"middle", fs:15, b:true, c:FT_NARANJA});
    for (let i = 0; i < 4; i++) o += `<path d="M440 ${100 + i * 56} h40 v28 h-40 M480 ${114 + i * 56} h30" fill="none" stroke="${FT_NARANJA}" stroke-width="2.5"/>`;
    for (let i = 0; i < 2; i++) o += `<path d="M510 ${114 + i * 112} v56 M510 ${142 + i * 112} h40" fill="none" stroke="${FT_NARANJA}" stroke-width="2.5"/>`;
    o += `<path d="M550 142 v112 M550 198 h40" fill="none" stroke="${FT_NARANJA}" stroke-width="2.5"/>` + c148(590, 178, 150, 40, HIS_CLARO.naranja, FT_NARANJA, ["Campeón"], {fs:15, b:true});
    o += ftT(600, 300, "n equipos: n − 1 partidos", {a:"middle", fs:14, b:true}) + ftT(600, 322, "8 equipos → 7 partidos", {a:"middle", fs:13, c:FT_SUAVE});
    o += c148(110, 350, 580, 70, "#ffffff", FT_SUAVE, ["Comisiones: fixture · reglamento · árbitros · difusión", "primeros auxilios · hidratación"], {fs:14, b1:1});
    return pie148(t148(o, "Cuántos partidos hay que organizar"), "Con pocas canchas, la eliminación ahorra tiempo; todos contra todos da más partidos."); }},
  {id:"ef150-vidaactiva", mat:"educacion_fisica", t:"Vida activa: cuánto y cómo moverse", svg:() => {
    let o = c148(30, 64, 360, 150, HIS_CLARO.verde, FT_VERDE, ["5 a 17 años (OMS)", "60 minutos por día", "de actividad moderada o intensa", "3 veces por semana, fuerza"], {fs:15, b1:1});
    o += c148(410, 64, 360, 150, HIS_CLARO.azul, FT_AZUL, ["18 años en adelante (OMS)", "150 a 300 minutos por semana", "de actividad moderada", "2 veces por semana, fuerza"], {fs:15, b1:1});
    o += fila148([[["Deporte"], HIS_CLARO.naranja, FT_NARANJA], [["Danza"], HIS_CLARO.naranja, FT_NARANJA], [["Caminar o", "ir en bici"], HIS_CLARO.naranja, FT_NARANJA], [["Plazas y", "polideportivos"], HIS_CLARO.naranja, FT_NARANJA]], 236, 70, false);
    o += c148(110, 330, 580, 90, "#ffffff", FT_SUAVE, ["Proyecto personal: qué · cuándo · dónde · con quién", "una meta para seis meses y un primer paso esta semana"], {fs:15, b1:1});
    return pie148(t148(o, "Moverse después de la escuela"), "Recomendaciones de la Organización Mundial de la Salud (2020)."); }},
  {id:"ef150-salud", mat:"educacion_fisica", t:"Salud integral: física, emocional y social", svg:() => {
    let o = `<circle cx="300" cy="190" r="110" fill="${HIS_CLARO.azul}" fill-opacity="0.8" stroke="${FT_AZUL}" stroke-width="2"/><circle cx="500" cy="190" r="110" fill="${HIS_CLARO.naranja}" fill-opacity="0.8" stroke="${FT_NARANJA}" stroke-width="2"/><circle cx="400" cy="330" r="110" fill="${HIS_CLARO.verde}" fill-opacity="0.8" stroke="${FT_VERDE}" stroke-width="2"/>`;
    o += ftT(260, 170, "Física", {a:"middle", fs:17, b:true}) + ftT(260, 192, "moverse, dormir,", {a:"middle", fs:13}) + ftT(260, 210, "alimentarse", {a:"middle", fs:13});
    o += ftT(540, 170, "Emocional", {a:"middle", fs:17, b:true}) + ftT(540, 192, "cómo me siento,", {a:"middle", fs:13}) + ftT(540, 210, "cómo me veo", {a:"middle", fs:13});
    o += ftT(400, 370, "Social", {a:"middle", fs:17, b:true}) + ftT(400, 392, "con quién comparto", {a:"middle", fs:13});
    o += c148(30, 380, 190, 60, HIS_CLARO.rojo, FT_ROJO, ["Las redes muestran", "cuerpos retocados"], {fs:13});
    o += c148(580, 380, 190, 60, "#ffffff", FT_SUAVE, ["No hay un único", "cuerpo saludable"], {fs:13, b:true});
    return pie148(t148(o, "La salud es más que el cuerpo"), "Las tres dimensiones se influyen entre sí."); }},
  {id:"ef150-jornada", mat:"educacion_fisica", t:"Jornada recreativa: roles y conducción de un juego", svg:() => {
    let o = fila148([[["Coordinación", "horarios y rotación"], HIS_CLARO.azul, FT_AZUL], [["Animación", "conduce el juego"], HIS_CLARO.naranja, FT_NARANJA], [["Materiales", "prepara y guarda"], HIS_CLARO.gris, FT_GRIS], [["Seguridad", "cuida y asiste"], HIS_CLARO.rojo, FT_ROJO]], 70, 80, false);
    o += ftT(400, 196, "Cómo conducir un juego", {a:"middle", fs:16, b:true});
    o += fila148([[["1. Reunir", "en ronda, todos", "te ven y te oyen"], HIS_CLARO.verde, FT_VERDE], [["2. Explicar", "breve: objetivo", "y una regla"], HIS_CLARO.verde, FT_VERDE], [["3. Demostrar", "con un", "voluntario"], HIS_CLARO.verde, FT_VERDE], [["4. Jugar y cuidar", "mirar a todos,", "ajustar reglas"], HIS_CLARO.verde, FT_VERDE]], 212, 110, true);
    o += ftT(400, 380, "Estaciones de 20 chicos · rotación cada 15 minutos · agua y sombra", {a:"middle", fs:15, c:FT_TINTA});
    return pie148(t148(o, "Organizar el juego de otros"), "Un buen animador habla poco y hace jugar mucho."); }}
];

/* Educación Física: las figuras del tema */
function figurasTemaV151(){
  const L = figurasTemaV150();
  try {
    if (ef150()){ const T = efTema150(); if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean); }
    return L.filter(f => !/^ef150-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
function initV150(){
  try {
    FIG150.forEach(f => { f.k = f.k || /^$/; if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV150", e, "aviso"); }
}
/* ============================================================
   Versión 151: Informática y Psicología tema por tema.
   Cada tema trae una situación para empezar, objetivos, actividades, cierre, figura y recursos propios.
   Informática suma los NAP de Educación Digital, Programación y Robótica (Res. CFE 343/18), resumidos.
   Las planificaciones guardadas antes conservan lo que tenían.
   ============================================================ */
function legado151(tema){
  try { return legado150(tema) || (!!state.leg151 && state.leg151 === claveLeg131(val("materia"), val("anio"), tema)); }
  catch (e) { logSilencioso(e); return false; }
}
function fotoV152(){ const f = fotoV151(); f.r151 = 1; f.leg151 = state.leg151 || ""; return f; }
function aplicarV152(saved){
  state.leg151 = saved && saved.v ? (saved.r151 ? (saved.leg151 || "") : claveLeg131(saved.v.materia, saved.v.anio, saved.v.tema)) : "";
  return aplicarV151(saved);
}
function mat151(){ try { const m = mat136(val("materia")); return (m === "informatica" || m === "psicologia") && !legado151(val("tema")) ? m : ""; } catch (e) { return ""; } }
function tema151(){
  try { const m = mat151(); if (!m) return null; const a = anio143(), tn = temaN143(val("tema")); return (m === "informatica" ? INF151 : PSI151).find(x => x.a.includes(a) && x.k.test(tn)) || null; }
  catch (e) { logSilencioso(e); return null; }
}

/* NAP de Educación Digital, Programación y Robótica (Res. CFE 343/18), resumidos para el Ciclo Orientado */
const NAP_ED_CO151 = [
  ["Sistemas y redes", [
    "Funcionamiento de los sistemas informáticos: componentes físicos y lógicos, almacenamiento y procesamiento de la información. | hardware software sistema operativo almacenamiento",
    "Redes e internet: cómo circula la información, servicios en la nube y seguridad. | redes internet nube servidor"]],
  ["Programación y pensamiento computacional", [
    "Resolución de problemas con estrategias del pensamiento computacional: descomposición, patrones, abstracción y algoritmos. | algoritmo descomposicion abstraccion",
    "Diseño, escritura, prueba y depuración de programas con variables, condicionales, repeticiones y funciones. | programa variables condicional bucle depuracion",
    "Desarrollo de proyectos de software en equipo, con etapas, roles y documentación. | proyecto software requisitos prueba"]],
  ["Datos", [
    "Organización, consulta y análisis de datos con planillas y bases de datos. | datos tabla base consulta planilla",
    "Uso de datos y sistemas automatizados en la sociedad: sesgos, privacidad y toma de decisiones. | inteligencia artificial sesgo privacidad"]],
  ["Ciudadanía digital", [
    "Participación responsable y segura en entornos digitales: identidad, huella digital, privacidad y cuidado propio y de los otros. | huella digital privacidad contraseña ciberacoso",
    "Análisis crítico de la información y de las tecnologías digitales y sus efectos sociales. | informacion falsa critica"]]
];

/* {a, k, v, f, fu, q, og, ob, de, ci, cr, nap, fig, rec} */
const INF151 = [
  {a:["10"], k:/^sistemas informaticos/, v:"Se presenta esta situación",
   f:"Un celular de tres años anda cada vez más lento. La familia piensa cambiarlo, pero el técnico del barrio dice que el problema no es el aparato: tiene la memoria llena de fotos repetidas y doce aplicaciones que arrancan solas.",
   fu:"situación cotidiana", q:"¿Qué parte del sistema está fallando: el aparato o los programas? ¿Cómo se podría comprobar?",
   og:"Que los estudiantes expliquen cómo funciona un sistema informático, distinguiendo hardware y software, y las funciones de entrada, proceso, salida y almacenamiento.",
   ob:["Distinguir hardware y software en un dispositivo real.", "Identificar entrada, proceso, salida y almacenamiento en un sistema informático.", "Diagnosticar una falla frecuente usando la información del propio sistema operativo.", "Proponer acciones de mantenimiento fundamentadas."],
   de:["Con la figura del sistema informático, se distinguen hardware (procesador, memoria RAM, almacenamiento, pantalla) y software (sistema operativo y aplicaciones).", "En grupos identifican entrada, proceso, salida y almacenamiento en tres sistemas informáticos: un celular, un cajero automático y una impresora.", "Cada grupo revisa la información del sistema operativo de un celular o una computadora: espacio ocupado, memoria en uso y aplicaciones que arrancan solas.", "Con esos datos, se diagnostica la falla del caso inicial y se distingue lo que depende del hardware y lo que depende del software.", "Cada grupo propone acciones de mantenimiento (liberar espacio, desinstalar, actualizar) y fundamenta por qué conviene antes que cambiar el aparato."],
   ci:["Se arma una lista del curso con acciones de mantenimiento.", "Cada estudiante anota cuánto espacio libre tiene su celular o la computadora que usa."],
   cr:"Distingue hardware y software y diagnostica una falla con datos del sistema.",
   nap:["Funcionamiento de los sistemas informáticos"], fig:["inf151-sistema"],
   rec:["Computadoras o celulares, uno por grupo", "Planilla para registrar el diagnóstico"]},
  {a:["10"], k:/^pensamiento computacional/, v:"Se presenta este desafío",
   f:"La receta de las empanadas tucumanas de una abuela dice: «se hace el relleno, se arma el repulgue y al horno». Un robot de cocina no entendería nada: necesita cada paso, en orden y sin dudas.",
   fu:"desafío para la clase", q:"¿Qué le falta a la receta para que una máquina pueda seguirla? ¿Qué es un algoritmo?",
   og:"Que los estudiantes resuelvan problemas con las estrategias del pensamiento computacional: descomposición, patrones, abstracción y algoritmos.",
   ob:["Descomponer un problema en partes más simples.", "Reconocer patrones que se repiten en una tarea.", "Escribir un algoritmo preciso que un compañero pueda seguir sin dudas.", "Justificar cuál de dos algoritmos para el mismo problema es más claro."],
   de:["Con la figura del pensamiento computacional, se presentan sus cuatro estrategias: descomposición, patrones, abstracción y algoritmo.", "En grupos descomponen la receta de empanadas en partes (masa, relleno, armado, cocción) y escriben cada paso sin ambigüedad.", "Juego del robot: un estudiante sigue al pie de la letra las instrucciones que le dicta otro para dibujar una figura o recorrer el aula; se registran los errores.", "Se reconocen patrones (pasos que se repiten, como «repetir 12 veces: armar una empanada») y se reescribe el algoritmo con repeticiones.", "Cada grupo compara su algoritmo con el de otro grupo y justifica cuál es más claro y más corto; después lo prueban en Scratch o en papel."],
   ci:["Se muestra el algoritmo mejor resuelto y se marca dónde hay una repetición.", "Cada estudiante escribe el algoritmo de una tarea de su día, en cinco pasos."],
   cr:"Reescribe un algoritmo usando repeticiones.",
   nap:["Resolución de problemas con estrategias"], fig:["inf151-pc"],
   rec:["Hojas para escribir los algoritmos", "Computadoras con Scratch o el algoritmo en papel"]},
  {a:["10"], k:/^ciudadania digital/, v:"Se presenta esta situación",
   f:"A una vecina le llegó un mensaje de WhatsApp de un número desconocido: «Hola, te escribo del sorteo, pasame el código de seis números que te llegó por SMS». Lo pasó y perdió su cuenta; desde ahí le pidieron plata a todos sus contactos.",
   fu:"estafa frecuente en la Argentina", q:"¿Qué hizo mal la vecina? ¿Qué podría haber hecho para evitarlo?",
   og:"Que los estudiantes participen de los entornos digitales de manera segura y responsable, cuidando su identidad, su huella digital y la de los otros.",
   ob:["Identificar estrategias de engaño en mensajes y publicaciones.", "Configurar medidas de seguridad: contraseñas robustas y verificación en dos pasos.", "Analizar la propia huella digital y los permisos de las aplicaciones.", "Argumentar qué se puede publicar de otra persona y qué no."],
   de:["Con la figura de la ciudadanía digital, se presentan la identidad, la huella digital, la privacidad y las estafas más comunes (pedido de códigos, links falsos, premios).", "En grupos analizan cinco mensajes reales de estafas, con los datos tapados, e identifican las señales de engaño.", "Cada estudiante revisa en su celular la verificación en dos pasos de una cuenta y arma una contraseña robusta con el método de la frase.", "Se busca el propio nombre en un buscador y se revisan los permisos de dos aplicaciones para analizar la huella digital.", "Debate: ¿se puede publicar una foto de otra persona sin pedirle permiso? Cada grupo argumenta qué se puede publicar y qué no, con lo trabajado y con la Ley 26.904 de grooming como ejemplo de lo que protege la ley."],
   ci:["Se arman cinco consejos de ciudadanía digital para compartir con las familias.", "Cada estudiante activa o revisa la verificación en dos pasos en una cuenta propia."],
   cr:"Identifica señales de engaño y aplica medidas de seguridad en sus cuentas.",
   nap:["Participación responsable y segura", "Análisis crítico de la información"], fig:["inf151-ciudadania"],
   rec:["Mensajes de estafas reales, con los datos personales tapados", "Celulares de los estudiantes para revisar la configuración"]},
  {a:["11"], k:/^programacion/, v:"Se presenta este desafío",
   f:"La preceptora calcula a mano el promedio de cada estudiante y anota si aprobó. Con 30 estudiantes y 12 materias, tarda una tarde entera y a veces se equivoca.",
   fu:"situación escolar", q:"¿Qué tendría que hacer un programa para ayudarla? ¿Qué datos necesita y qué decide?",
   og:"Que los estudiantes escriban, prueben y depuren programas con variables, condicionales y repeticiones para resolver un problema real.",
   ob:["Usar variables para guardar y operar datos.", "Escribir condicionales que tomen decisiones según los datos.", "Usar repeticiones para procesar una lista de datos.", "Depurar un programa encontrando y corrigiendo errores."],
   de:["Con la figura del diagrama de flujo, se representa el programa: ingresar notas, calcular el promedio, decidir si aprobó y mostrar el resultado.", "Programación en Python o en Scratch: primero un programa que pide tres notas, usa variables y calcula el promedio.", "Se agrega un condicional: si el promedio es mayor o igual que la nota de aprobación de la escuela, muestra «aprobó»; si no, «a recuperar».", "Se agrega una repetición para procesar la lista completa del curso y contar cuántos aprobaron.", "En parejas se intercambian programas con un error escondido; cada uno lo depura y justifica qué estaba mal y cómo lo encontró."],
   ci:["Se muestra un programa que funciona y se lee línea por línea.", "Cada estudiante anota un error que cometió y cómo lo resolvió."],
   cr:"Escribe un programa con variables, condicionales y repeticiones que funciona.",
   nap:["Diseño, escritura, prueba y depuración"], fig:["inf151-flujo"],
   rec:["Computadoras con Python o Scratch", "Lista de notas inventadas para probar el programa"]},
  {a:["11"], k:/^bases de datos/, v:"Se presenta esta situación",
   f:"La biblioteca de la escuela anota los préstamos en un cuaderno. Nadie sabe cuántos libros hay prestados, quién tiene «Cuentos de la selva» desde marzo ni cuáles son los libros más pedidos.",
   fu:"situación escolar", q:"¿Qué datos habría que guardar? ¿Cómo se podría saber en un segundo quién tiene ese libro?",
   og:"Que los estudiantes diseñen y consulten una base de datos sencilla, organizando la información en tablas, campos y registros.",
   ob:["Distinguir tabla, campo, registro y clave en una base de datos.", "Diseñar las tablas para un problema real.", "Realizar consultas con filtros y ordenamientos.", "Analizar qué datos personales conviene guardar y cuáles no."],
   de:["Con la figura de la base de datos, se distinguen tabla, campo, registro y clave, con el ejemplo de la biblioteca.", "En grupos diseñan las tablas de bases de datos para la biblioteca: libros, lectores y préstamos, y deciden qué campo es clave en cada una.", "Cargan 15 registros inventados en una planilla de cálculo o en una base de datos sencilla.", "Hacen consultas: libros prestados hoy, préstamos vencidos, libro más pedido; usando filtros y ordenamientos.", "Se analiza qué datos personales de los lectores conviene guardar y cuáles no, y cada grupo justifica su decisión con la Ley 25.326 de protección de datos personales."],
   ci:["Cada grupo muestra la consulta que respondió la pregunta del inicio.", "Cada estudiante anota otra situación de la escuela que se resolvería con una base de datos."],
   cr:"Diseña tablas con campos y clave adecuados y las consulta con filtros.",
   nap:["Organización, consulta y análisis de datos"], fig:["inf151-tabla"],
   rec:["Computadoras con planilla de cálculo", "Datos inventados de libros y lectores"]},
  {a:["11"], k:/^desarrollo de aplicaciones/, v:"Se presenta este desafío",
   f:"En el barrio nadie sabe a qué hora pasa el colectivo. Un grupo de estudiantes propone hacer una aplicación sencilla que muestre los horarios y avise cinco minutos antes.",
   fu:"desafío para el curso", q:"¿Qué pantallas tendría la aplicación? ¿Qué pasa cuando el usuario toca cada botón?",
   og:"Que los estudiantes desarrollen una aplicación sencilla partiendo de un prototipo en papel, con interfaz, eventos y pruebas con usuarios.",
   ob:["Diseñar un prototipo en papel de las pantallas de una aplicación.", "Programar eventos que respondan a las acciones del usuario.", "Registrar las dificultades de un usuario que prueba la aplicación.", "Justificar los cambios de diseño a partir de la prueba."],
   de:["Con la figura del desarrollo de aplicaciones, se recorren las etapas: idea, prototipo en papel, programación, prueba con usuarios y mejora.", "En grupos dibujan un prototipo en papel de las pantallas: inicio, horarios y aviso, con cada botón.", "Prueba del prototipo: un compañero «usa» la aplicación tocando el papel y el grupo cambia las hojas como si fueran pantallas.", "Se programan las pantallas y los eventos en App Inventor o en Scratch: al tocar un botón, mostrar los horarios.", "Cada grupo prueba su desarrollo de aplicaciones sencillas con un usuario, registra sus dificultades y justifica qué cambios hará."],
   ci:["Cada grupo muestra su prototipo y el cambio más importante que surgió de la prueba.", "Cada estudiante anota una aplicación que usa y algo que mejoraría de su diseño."],
   cr:"Diseña y prueba un prototipo con usuarios y lo mejora con fundamentos.",
   nap:["Diseño, escritura, prueba y depuración", "Desarrollo de proyectos de software"], fig:["inf151-app"],
   rec:["Hojas y fibrones para el prototipo en papel", "Computadoras con App Inventor o Scratch"]},
  {a:["12"], k:/^proyecto de desarrollo de software/, v:"Se presenta un pedido",
   f:"El club de fútbol del barrio quiere dejar las planillas de papel: necesita inscribir a los chicos, registrar las cuotas y avisar los horarios de entrenamiento. Pidió ayuda a la escuela.",
   fu:"pedido de una institución del barrio", q:"¿Qué necesita el club de verdad? ¿Cómo se organiza un equipo para construir un programa para otros?",
   og:"Que los estudiantes lleven adelante un proyecto de desarrollo de software para un usuario real, con requisitos, roles, cronograma, pruebas y documentación.",
   ob:["Relevar los requisitos de un usuario real con una entrevista.", "Organizar el proyecto con roles, tareas y cronograma.", "Construir una primera versión que cumpla los requisitos principales.", "Documentar el proyecto para que otros puedan usarlo y mantenerlo."],
   de:["Con la figura del ciclo de desarrollo, se recorren las etapas del proyecto de desarrollo de software: requisitos, diseño, construcción, prueba, entrega y mantenimiento.", "Se prepara y se hace una entrevista al referente del club (o al docente que lo representa) para relevar los requisitos.", "Se ordenan los requisitos por prioridad y se reparten roles: análisis, diseño de pantallas, programación, pruebas y documentación.", "Cada equipo arma su cronograma y construye una primera versión con la planilla de cálculo, una base de datos o una aplicación sencilla.", "Se prueba con casos preparados, se documenta cómo usarla y cada equipo justifica qué requisitos cumplió y cuáles quedan para la próxima versión."],
   ci:["Se presenta la primera versión al referente y se anotan sus comentarios.", "Cada estudiante anota su rol y su próxima tarea en el cronograma."],
   cr:"Construye una versión que cumple los requisitos principales y la documenta.",
   nap:["Desarrollo de proyectos de software"], fig:["inf151-ciclo"],
   rec:["Computadoras", "Guía de entrevista para relevar requisitos", "Planilla del cronograma"]},
  {a:["12"], k:/^datos, inteligencia artificial/, v:"Se presenta esta situación",
   f:"Un estudiante le preguntó a un chatbot la fecha de un hecho histórico para un trabajo práctico. La respuesta fue clara, segura y bien redactada, pero la fecha estaba mal.",
   fu:"situación escolar actual", q:"¿Por qué un programa puede equivocarse con tanta seguridad? ¿De dónde «sabe» lo que sabe?",
   og:"Que los estudiantes expliquen cómo aprenden los sistemas de inteligencia artificial a partir de datos y analicen sus usos, límites y efectos sociales.",
   ob:["Explicar que un sistema de inteligencia artificial aprende patrones a partir de datos.", "Identificar sesgos que provienen de los datos de entrenamiento.", "Verificar respuestas de un chatbot con fuentes confiables.", "Argumentar criterios para un uso responsable de la inteligencia artificial en la escuela."],
   de:["Con la figura de cómo aprende una inteligencia artificial, se recorren datos, entrenamiento, modelo y respuesta, y por qué puede inventar con seguridad.", "Actividad sin computadoras: el curso «entrena» un clasificador de frutas con ejemplos dibujados y descubre qué pasa si todos los ejemplos son de un solo color (sesgo).", "En grupos se le hacen tres preguntas a un chatbot sobre Tucumán y se verifican las respuestas con fuentes confiables.", "Se analizan casos de sesgo en sistemas reales: reconocimiento de rostros, selección de currículums, traducción con estereotipos de género.", "Debate: ¿cuándo está bien usar inteligencia artificial en un trabajo práctico? Cada grupo argumenta criterios y los datos personales que nunca hay que compartir."],
   ci:["Se acuerdan cinco criterios del curso para usar inteligencia artificial.", "Cada estudiante anota una respuesta del chatbot que tuvo que corregir."],
   cr:"Verifica respuestas de un chatbot con fuentes y argumenta criterios de uso.",
   nap:["Uso de datos y sistemas automatizados", "Análisis crítico de la información"], fig:["inf151-ia"],
   rec:["Computadoras o celulares con acceso a un chatbot, uno por grupo", "Tarjetas con dibujos de frutas para el clasificador", "Fuentes confiables para verificar: enciclopedias y sitios oficiales"]},
  {a:["12"], k:/^redes, internet/, v:"Se presenta esta situación",
   f:"Cuando un gran proveedor de servicios en la nube tiene una falla, dejan de andar al mismo tiempo aplicaciones de bancos, juegos y mensajería en muchos países, aunque cada una sea de una empresa distinta.",
   fu:"situación de actualidad", q:"¿Cómo puede ser que una falla en un lugar apague servicios de todo el mundo? ¿Dónde están guardadas tus fotos?",
   og:"Que los estudiantes expliquen cómo circula la información en las redes e internet y qué implica usar servicios en la nube.",
   ob:["Describir el camino de un mensaje por internet: dispositivo, router, proveedor, servidor.", "Distinguir dirección IP, nombre de dominio y servidor.", "Explicar qué es la nube y qué implica guardar datos en ella.", "Comparar ventajas y riesgos de depender de servicios en la nube."],
   de:["Con la figura de la red, se recorre el camino de un mensaje: celular, router, proveedor de internet, servidores y el celular de destino.", "Juego de roles: un grupo es el DNS, otro los routers y otro el servidor; un «paquete» de papel viaja por el aula con su dirección.", "Se explica la nube: tus fotos están en servidores de una empresa, en otro país; se revisa qué apps del celular guardan datos en la nube.", "En grupos comparan ventajas (acceso desde cualquier lugar, copias de seguridad) y riesgos (caídas, privacidad, dependencia) de las redes, internet y los servicios en la nube.", "Cada grupo argumenta qué datos guardaría solo en su dispositivo y cuáles en la nube."],
   ci:["Se dibuja entre todos el camino de un mensaje en el pizarrón.", "Cada estudiante revisa qué aplicación de su celular hace copia en la nube."],
   cr:"Representa en un esquema el recorrido de un paquete por la red.",
   nap:["Redes e internet"], fig:["inf151-red"],
   rec:["Tarjetas de papel como «paquetes» con dirección", "Celulares de los estudiantes para revisar la configuración"]}
];

const PSI151 = [
  {a:["10"], k:/^la psicologia como ciencia/, v:"Se presenta esta situación",
   f:"En redes sociales circula un video: «Elegí un color y te digo tu personalidad». Tiene millones de visitas y miles de comentarios que dicen «¡es igualito a mí!».",
   fu:"contenido de redes sociales", q:"¿Eso es psicología? ¿Cómo distinguimos una explicación científica de una que solo parece acertada?",
   og:"Que los estudiantes distingan el conocimiento psicológico científico del sentido común y de las pseudociencias, y reconozcan los campos de la psicología.",
   ob:["Distinguir sentido común, pseudociencia y conocimiento científico en psicología.", "Identificar los pasos de una investigación en psicología.", "Reconocer campos de trabajo de la psicología.", "Argumentar por qué un test de redes no es una evaluación psicológica."],
   de:["Con la figura de la psicología como ciencia, se comparan sentido común, pseudociencia y conocimiento científico: cómo se obtiene, cómo se prueba y quién lo revisa.", "Se explica el efecto Forer: el docente entrega a todos la misma «descripción personal» y cada uno puntúa cuánto se parece a él; después se revela que era igual para todos.", "Se recorren los pasos de una investigación: pregunta, hipótesis, observación o experimento, análisis y revisión de otros investigadores.", "En grupos investigan un campo de la psicología (clínica, educacional, social, laboral, jurídica, del deporte) y presentan qué hace un psicólogo allí.", "Cada grupo argumenta por qué el test del video no es una evaluación psicológica, usando lo trabajado."],
   ci:["Se responde la pregunta del inicio con los criterios de la ciencia.", "Cada estudiante anota un contenido de redes que parece psicología y no lo es."],
   cr:"Aplica criterios científicos para evaluar un contenido de redes.",
   nap:[], fig:["psi151-ciencia"],
   rec:["Una misma «descripción personal» impresa para cada estudiante"]},
  {a:["10"], k:/^procesos psicologicos/, v:"Se propone una prueba",
   f:"Se proyecta una lista de palabras de colores escritas con tinta de otro color: «ROJO» escrito en verde, «AZUL» en amarillo. Hay que decir en voz alta el color de la tinta, no la palabra. Casi todos se traban.",
   fu:"efecto Stroop, experimento clásico de la psicología", q:"¿Por qué cuesta tanto? ¿Qué está haciendo el cerebro sin que se lo pidamos?",
   og:"Que los estudiantes expliquen los procesos psicológicos básicos (percepción, atención, memoria y pensamiento) a partir de experiencias en clase.",
   ob:["Describir percepción, atención, memoria y pensamiento con ejemplos.", "Registrar los resultados de experiencias breves de atención y memoria.", "Interpretar los resultados con los conceptos de atención automática e interferencia.", "Proponer estrategias de estudio fundamentadas en cómo funcionan la atención y la memoria."],
   de:["Con la figura de los procesos psicológicos, se presentan percepción, atención, memoria y pensamiento y cómo se relacionan.", "Experiencia del efecto Stroop: se toma el tiempo de leer la lista con colores coincidentes y con colores cruzados, y se comparan los resultados del curso.", "Experiencia de memoria: se muestran 15 palabras durante un minuto; un grupo las repite y otro las agrupa por categorías; se compara cuántas recuerda cada grupo.", "En grupos explican los resultados de las dos experiencias con los conceptos de atención automática, interferencia y organización de la memoria.", "Cada grupo propone tres estrategias de estudio (celular lejos, agrupar, repasar espaciado) y las justifica con lo que observó."],
   ci:["Se comparte la estrategia de estudio que más convenció.", "Cada estudiante anota cuánto tiempo estudia sin mirar el celular."],
   cr:"Explica los resultados de una experiencia con los procesos psicológicos.",
   nap:[], fig:["psi151-stroop", "psi151-procesos"],
   rec:["Lista del efecto Stroop proyectada o impresa", "Cronómetro", "Lista de 15 palabras para la experiencia de memoria"]},
  {a:["10"], k:/^emociones y vinculos/, v:"Se proyecta una escena",
   f:"En la película «Intensamente 2» (2024), Ansiedad toma el control de la mente de Riley la noche antes de un torneo: no la deja dormir, le hace imaginar todo lo que puede salir mal y la aleja de sus amigas.",
   fu:"película de Pixar", q:"¿Te pasó algo parecido antes de una prueba o un partido? ¿La ansiedad sirve para algo?",
   og:"Que los estudiantes expliquen qué son las emociones, cómo se expresan en el cuerpo y en los vínculos, y practiquen estrategias de regulación.",
   ob:["Describir los componentes de una emoción: situación, interpretación, reacción del cuerpo y acción.", "Distinguir emociones básicas y cómo se expresan en el cuerpo.", "Practicar estrategias de regulación emocional.", "Identificar factores de cuidado en los vínculos y espacios de ayuda."],
   de:["Con la figura de la emoción, se recorren sus componentes: situación, interpretación, reacción del cuerpo y acción, con el ejemplo de la escena.", "En grupos describen cómo se expresa cada emoción básica en el cuerpo (alegría, tristeza, miedo, enojo, asco, sorpresa) y en qué situaciones aparece.", "Se practican estrategias de regulación: respiración 4-4-4, nombrar la emoción, cambiar la interpretación, pedir ayuda.", "Se analiza cómo influyen las emociones en los vínculos: amistades, familia, pareja; qué vínculos cuidan y cuáles lastiman.", "Cada grupo identifica factores de cuidado y espacios de ayuda de la escuela y del barrio, y justifica cuándo conviene recurrir a cada uno."],
   ci:["Se arma una lista del curso de espacios de ayuda con quién atiende y cuándo.", "Cada estudiante anota una estrategia de regulación que va a probar esta semana."],
   cr:"Aplica una estrategia de regulación emocional a una situación propia.",
   nap:[], fig:["psi151-emocion"],
   rec:["Fragmento de la película «Intensamente 2»", "Lista de espacios de ayuda de la escuela y del barrio, verificada por el docente"]},
  {a:["11"], k:/^adolescencias/, v:"Se presentan dos testimonios",
   f:"Una abuela cuenta que a los 15 años ya trabajaba en la cosecha y a los 18 estaba casada. Una chica de hoy cuenta que a los 15 se preocupa por las redes, la escuela y qué va a estudiar.",
   fu:"testimonios de la vida cotidiana", q:"¿Las dos vivieron la misma adolescencia? ¿Por qué decimos «adolescencias», en plural?",
   og:"Que los estudiantes analicen las adolescencias como construcción histórica y social, y los cambios en el cuerpo, la identidad, los vínculos y el proyecto de vida.",
   ob:["Explicar por qué se habla de adolescencias en plural.", "Identificar los cambios de la adolescencia en el cuerpo, la identidad y los vínculos.", "Comparar adolescencias de distintas épocas y lugares con entrevistas.", "Argumentar sobre los derechos de las adolescencias en situaciones concretas."],
   de:["Con la figura de las adolescencias, se presentan los cambios en el cuerpo, la identidad, los vínculos y el proyecto de vida.", "Se explica por qué se habla de adolescencias en plural: dependen de la época, el lugar, la clase social, el género y la cultura.", "Cada estudiante entrevista a un adulto mayor de su familia sobre cómo fue su adolescencia, con una guía de cinco preguntas.", "En grupos comparan las entrevistas con su propia experiencia: trabajo, estudio, tiempo libre, relaciones, tecnología.", "Debate: ¿qué derechos de las adolescencias se cumplen y cuáles no en su entorno? Cada grupo argumenta con ejemplos."],
   ci:["Se arma un cuadro del curso con lo que cambió y lo que se mantiene.", "Cada estudiante escribe una frase sobre qué adolescencia quiere vivir."],
   cr:"Compara adolescencias de distintas épocas con datos de entrevistas.",
   nap:[], fig:["psi151-adolescencias"],
   rec:["Guía de entrevista de cinco preguntas"]},
  {a:["11"], k:/^psicologia social/, v:"Se presenta un experimento",
   f:"En los años cincuenta, el psicólogo Solomon Asch mostraba tres líneas y preguntaba cuál era igual a la de muestra. La respuesta era obvia, pero cuando seis cómplices daban antes una respuesta equivocada, muchos participantes repetían el error.",
   fu:"experimento clásico de conformidad", q:"¿Por qué alguien diría algo que ve que es falso? ¿Pasa lo mismo con los retos virales?",
   og:"Que los estudiantes analicen la influencia del grupo en las conductas individuales: conformidad, presión de grupo, estereotipos y prejuicios.",
   ob:["Explicar el experimento de Asch y el concepto de conformidad.", "Identificar situaciones de presión de grupo en la vida cotidiana y en las redes.", "Distinguir estereotipo, prejuicio y discriminación.", "Proponer estrategias para sostener una opinión propia frente al grupo."],
   de:["Con la figura del experimento de Asch, se explica cómo se hizo, qué resultados obtuvo y qué es la conformidad.", "Se recrea una versión breve en clase, con el permiso del grupo: algunos voluntarios acuerdan antes una respuesta equivocada y se observa qué hace el resto; al terminar se explica todo.", "En grupos identifican situaciones de presión de grupo: retos virales, consumo, burlas, forma de vestir; y analizan con la psicología social por qué funcionan.", "Se distinguen estereotipo (idea), prejuicio (actitud) y discriminación (acción) con ejemplos de la escuela.", "Cada grupo propone estrategias para sostener una opinión propia frente al grupo y las justifica."],
   ci:["Se comparte una estrategia que alguien ya usó.", "Cada estudiante anota un momento en que siguió al grupo sin estar de acuerdo."],
   cr:"Analiza una situación de presión de grupo con el concepto de conformidad.",
   nap:[], fig:["psi151-asch"],
   rec:["Tarjetas con líneas para recrear el experimento"]},
  {a:["11"], k:/^salud mental/, v:"Se presenta esta situación",
   f:"Un estudiante de quinto año dejó de ir a jugar al fútbol, duerme poco y contesta mal. Sus amigos piensan que «está raro» y no saben si hablarle, contarle a alguien o esperar.",
   fu:"situación para analizar", q:"¿Qué podrían hacer los amigos? ¿A quién se le puede pedir ayuda?",
   og:"Que los estudiantes reconozcan la salud mental como parte de la salud integral, identifiquen factores de riesgo y de cuidado, y sepan a dónde pedir ayuda.",
   ob:["Explicar la salud mental como parte de la salud integral y como un derecho.", "Identificar factores de riesgo y de cuidado en la vida cotidiana.", "Reconocer señales de alerta en uno mismo y en los otros.", "Elaborar una guía de espacios de ayuda de la escuela y la comunidad."],
   de:["Con la figura de los factores de cuidado, se presenta la salud mental como parte de la salud integral y como un derecho reconocido por la Ley 26.657 de Salud Mental.", "En grupos clasifican situaciones en factores de riesgo (aislamiento, consumo, violencia) y factores de cuidado (vínculos, actividad física, sueño, proyectos).", "Se analizan señales de alerta y qué hacer: escuchar sin juzgar, no guardar el secreto si hay riesgo, avisar a un adulto de confianza.", "Cada grupo arma una guía de espacios de ayuda: equipo de orientación de la escuela, centro de salud del barrio, líneas gratuitas de la provincia, con horarios y teléfonos verificados.", "Se analiza otra vez el caso del inicio y cada grupo justifica qué harían los amigos y en qué orden."],
   ci:["Se deja la guía de espacios de ayuda a la vista en el aula.", "Cada estudiante anota un adulto de confianza al que podría recurrir."],
   cr:"Identifica factores de cuidado y espacios de ayuda para una situación.",
   nap:[], fig:["psi151-cuidado"],
   rec:["Lista de espacios de ayuda con teléfonos y horarios, verificada por el docente", "Afiches o cartulinas y fibrones"]},
  {a:["12"], k:/^personalidad/, v:"Se presenta esta situación",
   f:"En internet hay tests que te ubican en uno de 16 «tipos de personalidad» con cuatro letras. Mucha gente los pone en su perfil. En la psicología científica, en cambio, el modelo más usado habla de cinco rasgos que todos tenemos en distinto grado.",
   fu:"situación de redes e investigación psicológica", q:"¿Somos un tipo cerrado o una mezcla? ¿La personalidad se elige, se hereda o se construye?",
   og:"Que los estudiantes expliquen la personalidad como construcción que combina temperamento y carácter, y analicen críticamente modelos de clasificación.",
   ob:["Distinguir temperamento, carácter y personalidad.", "Describir el modelo de los cinco grandes rasgos.", "Comparar un modelo de tipos con un modelo de rasgos.", "Argumentar los límites de clasificar a las personas."],
   de:["Con la figura de la personalidad, se distinguen temperamento (lo heredado), carácter (lo aprendido) y personalidad (la combinación).", "Se presenta el modelo de los cinco grandes rasgos: apertura, responsabilidad, extraversión, amabilidad y estabilidad emocional, cada uno como una escala.", "Cada estudiante se ubica en las cinco escalas de forma privada y reflexiona sobre situaciones en que cambia su conducta.", "En grupos comparan un modelo de tipos (16 tipos) con un modelo de rasgos (cinco escalas): qué explica cada uno y qué deja afuera.", "Debate: ¿sirve clasificar a las personas? Cada grupo argumenta usos y riesgos (en el trabajo, en la escuela, en las redes)."],
   ci:["Se responde la pregunta del inicio con los conceptos de la clase.", "Cada estudiante anota un rasgo propio que cambió en los últimos años."],
   cr:"Argumenta con fundamentos los límites de clasificar a las personas.",
   nap:[], fig:["psi151-rasgos"],
   rec:["Planilla de las cinco escalas para completar en forma privada"]},
  {a:["12"], k:/^comunicacion y conflictos/, v:"Se presenta esta situación",
   f:"Una chica escribe en el grupo de sus amigas: «bueno, hagan lo que quieran». Una lo lee como enojo, otra como cansancio y otra no le da importancia. Al día siguiente, nadie se habla.",
   fu:"situación cotidiana", q:"¿Qué dijo el mensaje y qué entendió cada una? ¿Cómo se pudo haber evitado el conflicto?",
   og:"Que los estudiantes analicen la comunicación y los conflictos interpersonales y practiquen estrategias para resolverlos sin violencia.",
   ob:["Distinguir el contenido y la relación en un mensaje.", "Identificar cómo escala un conflicto interpersonal.", "Practicar el mensaje en primera persona en una situación de conflicto.", "Proponer una mediación fundamentada para un conflicto escolar."],
   de:["Con la figura de la comunicación, se distinguen el contenido de un mensaje y la relación (el tono, el gesto, el momento), y por qué los mensajes escritos se malinterpretan.", "En grupos analizan el caso del mensaje: qué dijo, qué entendió cada una y cómo escaló el conflicto.", "Se practica el mensaje en primera persona: «Me sentí… cuando… porque… y me gustaría…» frente al mensaje que acusa: «Vos siempre…».", "Juego de roles en tríos: dos personas en conflicto y un mediador que escucha a cada parte, resume y busca acuerdos.", "Cada grupo propone una mediación para un conflicto escolar real (sin nombres) y la fundamenta en lo trabajado sobre comunicación y conflictos interpersonales."],
   ci:["Cada trío cuenta qué acuerdo logró el mediador.", "Cada estudiante reescribe en primera persona un mensaje que mandó enojado."],
   cr:"Formula un mensaje en primera persona para un conflicto.",
   nap:[], fig:["psi151-conflicto"],
   rec:["Tarjetas con situaciones de conflicto para el juego de roles"]},
  {a:["12"], k:/^psicologia y mundo del trabajo/, v:"Se presenta esta situación",
   f:"En su primera entrevista laboral, a un joven le preguntaron: «¿Cuál es tu mayor debilidad?». Se quedó en blanco. Al salir pensó que no sabía bien qué le gustaba hacer ni para qué era bueno.",
   fu:"situación de los egresados", q:"¿Cómo se conoce uno a sí mismo para elegir un trabajo o un estudio? ¿Qué buscan los que contratan?",
   og:"Que los estudiantes relacionen la psicología con el mundo del trabajo: orientación vocacional, entrevista laboral, trabajo en equipo y salud en el trabajo.",
   ob:["Identificar intereses, aptitudes y valores propios para la orientación vocacional.", "Responder preguntas frecuentes de una entrevista laboral con ejemplos propios.", "Analizar factores que cuidan o dañan la salud en el trabajo.", "Comparar opciones de estudio y trabajo del NOA según sus intereses."],
   de:["Con la figura de la orientación vocacional, se cruzan intereses, aptitudes, valores y oportunidades.", "Cada estudiante completa un cuestionario de intereses y aptitudes y lo comenta con un compañero.", "Juego de roles de entrevista laboral: preguntas frecuentes, cómo hablar de fortalezas y debilidades con ejemplos reales.", "Se analizan factores de la salud en el trabajo: trato, horarios, estrés, desgaste (burnout) y derechos laborales.", "En grupos comparan opciones de estudio y trabajo del NOA (universidades, institutos, oficios) según sus intereses y justifican una elección posible."],
   ci:["Cada estudiante comparte una fortaleza con un ejemplo.", "Se anota una fecha de las jornadas de puertas abiertas de una universidad o instituto de la provincia."],
   cr:"Relaciona su perfil vocacional con opciones reales de estudio o trabajo.",
   nap:[], fig:["psi151-vocacion"],
   rec:["Cuestionario de intereses y aptitudes", "Oferta de carreras de universidades e institutos de la provincia"]}
];

/* Sugerencias: en Informática y Psicología, la situación del tema, objetivos, actividades, cierre y criterios */
function sugerenciasV112V152(ctx){
  const o = sugerenciasV112V151(ctx);
  try {
    if (!o || state.modo !== "clase" || !mat151()) return o;
    const T = tema151(); if (!T) return o;
    o.objgen = T.og;
    o.objetivos = toList(T.ob);
    o.inicio = toList([`${T.v || "Se presenta este caso"}: «${T.f.replace(/«/g, "“").replace(/»/g, "”")}» (${T.fu}). Se pregunta: ${T.q}`, "Las respuestas se anotan en el pizarrón, para retomarlas al final de la clase."]);
    o.desarrollo = toList(T.de);
    if (T.rec) o.recursos = toList(T.rec);
    o.cierre = toList(["Se retoman las respuestas anotadas al inicio y se revisan con lo que se trabajó en la clase.", ...T.ci]);
    o.pregunta_g = T.q.split("?")[0].trim() + "?";
    if (o.ticket){ const L = o.ticket.split("\n"); L[0] = `Volvé a la pregunta del inicio: «${o.pregunta_g}» ¿Qué responderías ahora?`; o.ticket = L.join("\n"); }
    if (o.ficha) o.ficha = o.ficha.split("\n").map(l => /^(Observá la situación|Pensá en la situación|Observá la imagen)/.test(l) ? `Volvé a la situación del inicio y respondé: ${T.q}` : l).join("\n");
    const generico = c => /^usa correctamente los conceptos y el vocabulario especifico/.test(norm(c));
    const dePlantilla = c => /^disena y prueba soluciones que funcionan|^aplica los conceptos de la psicologia al analisis|^documenta y comunica(r)? el trabajo realizado|^relaciona .* con situaciones de la vida cotidiana y de las adolescencias|^reconoce factores de cuidado y espacios de ayuda$|^explica los conceptos (centrales|informaticos) vinculados con|^analiza casos aplicando los conceptos trabajados|^disena algoritmos para resolver problemas sobre|^programa y prueba soluciones, corrigiendo errores/.test(norm(c));
    const cr = [sinPunto(T.cr), ...itemsLista(o.criterios || "").filter(c => !generico(c) && !dePlantilla(c))];
    const parecido = (x, y) => { const rx = raicesCoh(x), ry = raicesCoh(y); return rx.length && rx.filter(k => ry.includes(k)).length >= Math.ceil(rx.length * 0.6); };
    const deObj = T.ob.map(criterioDeObjetivo).filter(Boolean).map(sinPunto).filter(c => !parecido(c, T.cr));
    const todos = [cr[0], ...deObj, ...cr.slice(1)].filter((c, i, A) => A.findIndex(k => norm(k) === norm(c)) === i);
    o.criterios = toList(todos.slice(0, 8).map(lbPunto));
    const fila = `${sinPunto(T.cr)} | Lo hace sin ayuda y con precisión, y lo explica con sus palabras | Lo hace correctamente | Lo hace en parte o con ayuda | Todavía no lo logra; necesita un ejemplo guiado`;
    const limpiar = (v, rub) => v ? v.split("\n").map(l => generico(l) || dePlantilla(l.split("|")[0]) ? (rub ? fila : sinPunto(T.cr)) : l).filter((l, i, A) => A.indexOf(l) === i).join("\n") : v;
    o.rubrica = limpiar(o.rubrica, true); o.cotejo = limpiar(o.cotejo); o.escala = limpiar(o.escala);
  } catch (e) { registrarError("sugInfPsi151", e, "aviso"); }
  return o;
}

function napSugeridosV152(materia, anio, pesos, max, anual){
  const R = napSugeridosV151(materia, anio, pesos, max, anual);
  try {
    /* las planificaciones de Informática guardadas antes no tenían NAP sugeridos: se conservan así */
    if (materia === "informatica" && legado151(val("tema"))) return [];
    if (anual || materia !== "informatica" || !mat151()) return R;
    const T = tema151(), D = T && napDe(materia, anio);
    if (!D) return R;
    const out = [];
    T.nap.forEach(p => D.grupos.forEach(g => g.items.forEach(it => { if (it.t.startsWith(p) && !out.some(o => o.t === it.t)) out.push({eje:g.eje, t:it.t, s:1, c:2, gen:false, cur:true}); })));
    return out.length ? [...out, ...(R || []).filter(x => x.gen)] : R;
  } catch (e) { logSilencioso(e); return R; }
}

/* Figuras de Informática y Psicología */
const FIG151 = [
  {id:"inf151-sistema", mat:"informatica", t:"Sistema informático: hardware, software y funciones", svg:() => {
    let o = fila148([[["Entrada", "teclado · pantalla táctil", "cámara · micrófono"], HIS_CLARO.azul, FT_AZUL], [["Proceso", "procesador (CPU)", "memoria RAM"], HIS_CLARO.naranja, FT_NARANJA], [["Salida", "pantalla · parlante", "impresora"], HIS_CLARO.verde, FT_VERDE]], 70, 120, true);
    o += c148(250, 210, 300, 70, HIS_CLARO.violeta, FT_VIOLETA, ["Almacenamiento", "memoria interna · nube"], {fs:15, b1:1}) + ftFlecha(400, 192, 400, 208, FT_TINTA, 2.5);
    o += c148(30, 306, 360, 114, "#ffffff", FT_AZUL, ["Hardware: lo que se toca", "procesador, memoria, batería,", "pantalla, cables"], {fs:15, b1:1});
    o += c148(410, 306, 360, 114, "#ffffff", FT_NARANJA, ["Software: las instrucciones", "sistema operativo (Android, Windows)", "y aplicaciones"], {fs:15, b1:1});
    return pie148(t148(o, "Cómo funciona un dispositivo"), "Muchas «fallas del aparato» son problemas de software o de espacio."); }},
  {id:"inf151-pc", mat:"informatica", t:"Pensamiento computacional: cuatro estrategias", svg:() => {
    const P = [["Descomposición", "dividir el problema", "en partes", HIS_CLARO.azul, FT_AZUL], ["Patrones", "reconocer lo que", "se repite", HIS_CLARO.verde, FT_VERDE], ["Abstracción", "quedarse con", "lo importante", HIS_CLARO.violeta, FT_VIOLETA], ["Algoritmo", "pasos ordenados", "y precisos", HIS_CLARO.naranja, FT_NARANJA]];
    let o = ""; P.forEach(([a, b, c, f, k], i) => { o += c148(20 + i * 195, 70, 180, 110, f, k, [a, b, c], {fs:15, b1:1}); if (i < 3) o += ftFlecha(201 + i * 195, 125, 214 + i * 195, 125, FT_TINTA, 2.5); });
    o += c148(60, 210, 680, 210, "#ffffff", FT_SUAVE, ["Algoritmo de las empanadas", "1. Preparar el relleno.", "2. Estirar la masa y cortar 12 tapas.", "3. Repetir 12 veces: poner relleno, cerrar, hacer el repulgue.", "4. Hornear 20 minutos a 200 °C."], {fs:15, b1:1});
    return pie148(t148(o, "Pensar como para una máquina"), "El paso 3 es una repetición: se escribe una vez y se hace 12."); }},
  {id:"inf151-ciudadania", mat:"informatica", t:"Ciudadanía digital: cuidarse y cuidar a otros", svg:() => {
    let o = c148(30, 64, 360, 170, HIS_CLARO.rojo, FT_ROJO, ["Señales de estafa", "te piden un código o una clave", "te apuran: «es ahora o nunca»", "premios que no pediste", "links raros o mal escritos"], {fs:15, b1:1});
    o += c148(410, 64, 360, 170, HIS_CLARO.verde, FT_VERDE, ["Cómo protegerse", "verificación en dos pasos", "contraseña larga (una frase)", "nunca compartir códigos", "revisar permisos de las apps"], {fs:15, b1:1});
    o += c148(30, 254, 360, 166, HIS_CLARO.azul, FT_AZUL, ["Huella digital", "todo lo que publicás", "y lo que otros publican de vos", "queda y se puede encontrar"], {fs:15, b1:1});
    o += c148(410, 254, 360, 166, HIS_CLARO.violeta, FT_VIOLETA, ["Cuidar a otros", "pedir permiso antes de subir", "una foto o un audio", "no reenviar lo que lastima"], {fs:15, b1:1});
    return pie148(t148(o, "Seguros en la red"), "Ningún banco ni aplicación pide el código que te llega por SMS."); }},
  {id:"inf151-flujo", mat:"informatica", t:"Diagrama de flujo y programa: promedio de notas", svg:() => {
    let o = `<ellipse cx="190" cy="86" rx="70" ry="22" fill="${HIS_CLARO.gris}" stroke="${FT_GRIS}" stroke-width="2"/>` + ftT(190, 91, "Inicio", {a:"middle", fs:15, b:true});
    o += `<path d="M100 130 h190 l-20 44 h-190z" fill="${HIS_CLARO.azul}" stroke="${FT_AZUL}" stroke-width="2"/>` + ftT(185, 158, "Ingresar 3 notas", {a:"middle", fs:14});
    o += c148(100, 196, 180, 44, HIS_CLARO.naranja, FT_NARANJA, ["promedio = suma ÷ 3"], {fs:14});
    o += `<path d="M190 262 l80 34 l-80 34 l-80 -34z" fill="${HIS_CLARO.violeta}" stroke="${FT_VIOLETA}" stroke-width="2"/>` + ftT(190, 301, "¿promedio ≥ 6?", {a:"middle", fs:13, b:true});
    o += c148(20, 360, 130, 44, HIS_CLARO.verde, FT_VERDE, ["«aprobó»"], {fs:14}) + c148(230, 360, 140, 44, HIS_CLARO.rojo, FT_ROJO, ["«a recuperar»"], {fs:14});
    o += ftFlecha(190, 108, 190, 128, FT_TINTA, 2) + ftFlecha(190, 174, 190, 194, FT_TINTA, 2) + ftFlecha(190, 240, 190, 260, FT_TINTA, 2) + ftFlecha(130, 322, 90, 358, FT_TINTA, 2) + ftFlecha(250, 322, 296, 358, FT_TINTA, 2);
    o += ftT(84, 336, "sí", {fs:13, b:true, c:FT_VERDE}) + ftT(290, 336, "no", {fs:13, b:true, c:FT_ROJO});
    const C = ["suma = 0", "for i in range(3):", "    nota = float(input(\"Nota: \"))", "    suma = suma + nota", "promedio = suma / 3", "if promedio >= 6:", "    print(\"aprobó\")", "else:", "    print(\"a recuperar\")"];
    o += `<rect x="420" y="70" width="360" height="300" rx="10" fill="#ffffff" stroke="${FT_SUAVE}" stroke-width="2"/>`;
    C.forEach((l, i) => { o += `<text x="436" y="${102 + i * 30}" font-family="monospace" font-size="14" fill="${FT_TINTA}" xml:space="preserve">${l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>`; });
    o += ftT(600, 400, "El mismo algoritmo, escrito en Python", {a:"middle", fs:13, c:FT_SUAVE, it:true});
    return pie148(t148(o, "Del diagrama al código"), "La nota de aprobación cambia según la escuela: es una variable."); }},
  {id:"inf151-tabla", mat:"informatica", t:"Base de datos: tablas, campos, registros y clave", svg:() => {
    const H = ["id_libro (clave)", "título", "autor", "estado"], W = [170, 230, 180, 130]; let x = 45;
    let o = ftT(45, 84, "Tabla «Libros»", {fs:16, b:true, c:FT_AZUL});
    H.forEach((h, i) => { o += `<rect x="${x}" y="96" width="${W[i]}" height="36" fill="${i === 0 ? HIS_CLARO.naranja : HIS_CLARO.azul}" stroke="${FT_AZUL}"/>` + ftT(x + 8, 119, h, {fs:14, b:true}); x += W[i]; });
    [["L001", "Cuentos de la selva", "H. Quiroga", "prestado"], ["L002", "Martín Fierro", "J. Hernández", "disponible"], ["L003", "El Principito", "A. de Saint-Exupéry", "prestado"]].forEach((r, j) => { let xx = 45; r.forEach((c, i) => { o += `<rect x="${xx}" y="${132 + j * 36}" width="${W[i]}" height="36" fill="${j === 1 ? HIS_CLARO.verde : "#ffffff"}" stroke="${FT_GRIS}"/>` + ftT(xx + 8, 155 + j * 36, c, {fs:13}); xx += W[i]; }); });
    o += ftT(400, 268, "Cada columna es un campo; cada fila, un registro (la fila verde es un registro).", {a:"middle", fs:14, c:FT_TINTA});
    o += c148(30, 290, 360, 130, HIS_CLARO.gris, FT_GRIS, ["Consulta", "mostrar los libros", "donde estado = «prestado»", "ordenados por título"], {fs:15, b1:1});
    o += c148(410, 290, 360, 130, "#ffffff", FT_ROJO, ["Datos personales (Ley 25.326)", "guardar solo lo necesario:", "nombre y curso, sí;", "domicilio y DNI, no hace falta"], {fs:15, b1:1});
    return pie148(t148(o, "La biblioteca, ordenada"), "La clave no se repite: identifica a cada libro."); }},
  {id:"inf151-app", mat:"informatica", t:"Desarrollo de una aplicación: del papel a la pantalla", svg:() => {
    let o = fila148([[["Idea", "qué problema", "resuelve"], HIS_CLARO.gris, FT_GRIS], [["Prototipo", "pantallas", "en papel"], HIS_CLARO.azul, FT_AZUL], [["Programar", "pantallas", "y eventos"], HIS_CLARO.naranja, FT_NARANJA], [["Probar", "con un", "usuario real"], HIS_CLARO.verde, FT_VERDE], [["Mejorar", "y volver", "a probar"], HIS_CLARO.violeta, FT_VIOLETA]], 70, 110, true);
    [["Inicio", "[Ver horarios]", "[Avisarme]"], ["Horarios", "Línea 102", "07:10 · 07:40 · 08:10"], ["Aviso", "Tu colectivo pasa", "en 5 minutos"]].forEach((L, i) => { const x = 120 + i * 210; o += `<rect x="${x}" y="210" width="140" height="200" rx="18" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="3"/>` + ftT(x + 70, 244, L[0], {a:"middle", fs:15, b:true}) + ftT(x + 70, 290, L[1], {a:"middle", fs:13}) + ftT(x + 70, 320, L[2], {a:"middle", fs:12}); if (i < 2) o += ftFlecha(x + 144, 310, x + 206, 310, FT_AZUL, 2.5); });
    o += ftT(400, 434, "evento: al tocar el botón → cambia la pantalla", {a:"middle", fs:13, c:FT_AZUL, it:true});
    return pie148(t148(o, "Una app empieza en una hoja"), "Horarios de ejemplo; se cargan los reales del barrio."); }},
  {id:"inf151-ciclo", mat:"informatica", t:"Ciclo de desarrollo de software y roles del equipo", svg:() => {
    const P = [["Requisitos", "qué necesita", "el usuario"], ["Diseño", "pantallas y datos"], ["Construcción", "programar"], ["Prueba", "casos preparados"], ["Entrega", "y documentación"], ["Mantenimiento", "corregir y mejorar"]];
    let o = ""; P.forEach(([a, b, c], i) => { const ang = -Math.PI / 2 + i * Math.PI / 3, x = 400 + Math.cos(ang) * 150 - 80, y = 225 + Math.sin(ang) * 124 - 32; o += c148(x, y, 160, 64, i % 2 ? HIS_CLARO.verde : HIS_CLARO.azul, i % 2 ? FT_VERDE : FT_AZUL, c ? [a, b + " " + c] : [a, b], {fs:14, b1:1}); });
    o += `<circle cx="400" cy="225" r="54" fill="none" stroke="${FT_TINTA}" stroke-width="2" stroke-dasharray="6 5"/>` + ftT(400, 230, "versión 1, 2, 3…", {a:"middle", fs:13, it:true});
    o += c148(20, 390, 760, 40, HIS_CLARO.gris, FT_GRIS, ["Roles: análisis · diseño · programación · pruebas · documentación"], {fs:14});
    return pie148(t148(o, "Un programa para otros se construye en etapas"), "Al terminar, el ciclo vuelve a empezar con lo que pide el usuario."); }},
  {id:"inf151-ia", mat:"informatica", t:"Cómo aprende una inteligencia artificial", svg:() => {
    let o = fila148([[["Datos", "millones de textos,", "imágenes o ejemplos"], HIS_CLARO.azul, FT_AZUL], [["Entrenamiento", "busca patrones", "en esos datos"], HIS_CLARO.naranja, FT_NARANJA], [["Modelo", "lo que «aprendió»:", "probabilidades"], HIS_CLARO.violeta, FT_VIOLETA], [["Respuesta", "la opción más", "probable, no la cierta"], HIS_CLARO.verde, FT_VERDE]], 70, 120, true);
    o += c148(30, 214, 360, 120, HIS_CLARO.rojo, FT_ROJO, ["Sesgo", "si los datos no representan a todos,", "el modelo tampoco"], {fs:15, b1:1});
    o += c148(410, 214, 360, 120, HIS_CLARO.rojo, FT_ROJO, ["Respuesta inventada", "puede sonar segura", "y estar equivocada"], {fs:15, b1:1});
    o += c148(110, 350, 580, 70, "#ffffff", FT_SUAVE, ["Verificar con fuentes · no compartir datos personales", "decir cuándo se usó inteligencia artificial"], {fs:15, b1:1});
    return pie148(t148(o, "Aprender de datos no es entender"), "La calidad de la respuesta depende de la calidad de los datos."); }},
  {id:"inf151-red", mat:"informatica", t:"El camino de un mensaje por internet", svg:() => {
    const N = [["Tu celular", "IP privada", 30, HIS_CLARO.azul, FT_AZUL], ["Router", "wifi de la casa", 190, HIS_CLARO.gris, FT_GRIS], ["Proveedor", "de internet", 350, HIS_CLARO.gris, FT_GRIS], ["Servidores", "en la nube", 510, HIS_CLARO.naranja, FT_NARANJA], ["Otro celular", "destino", 670, HIS_CLARO.azul, FT_AZUL]];
    let o = ""; N.forEach(([a, b, x, f, k], i) => { o += c148(x, 80, 120 + (i === 4 ? -20 : 0), 80, f, k, [a, b], {fs:14, b1:1}); if (i < 4) o += ftFlecha(x + 122, 120, x + 158, 120, FT_TINTA, 2.5); });
    o += c148(250, 190, 300, 80, HIS_CLARO.violeta, FT_VIOLETA, ["DNS: la guía de teléfonos", "nombre del sitio → dirección IP"], {fs:14, b1:1});
    o += c148(30, 300, 360, 120, HIS_CLARO.verde, FT_VERDE, ["Ventajas de la nube", "acceso desde cualquier lugar", "copia de seguridad automática"], {fs:15, b1:1});
    o += c148(410, 300, 360, 120, HIS_CLARO.rojo, FT_ROJO, ["Riesgos de la nube", "si el proveedor falla, todo se cae", "tus datos en manos de una empresa"], {fs:15, b1:1});
    return pie148(t148(o, "La nube es la computadora de otro"), "El mensaje viaja partido en paquetes que se arman al llegar."); }},
  {id:"psi151-ciencia", mat:"psicologia", t:"Sentido común, pseudociencia y conocimiento científico", svg:() => {
    let o = fila148([[["Sentido común", "«a mí me pasó»", "experiencia propia", "no se pone a prueba"], HIS_CLARO.gris, FT_GRIS], [["Pseudociencia", "parece científica", "no se puede refutar", "acierta con frases generales"], HIS_CLARO.rojo, FT_ROJO], [["Ciencia", "pregunta e hipótesis", "datos y método", "la revisan otros"], HIS_CLARO.verde, FT_VERDE]], 70, 160, false);
    o += c148(60, 260, 680, 70, HIS_CLARO.naranja, FT_NARANJA, ["Efecto Forer: aceptamos como propia una descripción", "que en realidad sirve para cualquiera."], {fs:15, b1:1});
    o += ftT(400, 360, "Campos: clínica · educacional · social · laboral · jurídica · del deporte", {a:"middle", fs:15, c:FT_TINTA});
    o += ftT(400, 400, "Un test de redes entretiene; una evaluación psicológica la hace un profesional.", {a:"middle", fs:14, c:FT_SUAVE, it:true});
    return pie148(t148(o, "No todo lo que suena a psicología lo es"), "La pregunta clave: ¿cómo se comprobó?"); }},
  {id:"psi151-stroop", mat:"psicologia", t:"Efecto Stroop: la lectura automática interfiere", svg:() => {
    const A = [["ROJO", FT_ROJO], ["AZUL", FT_AZUL], ["VERDE", FT_VERDE], ["NARANJA", FT_NARANJA]], B = [["ROJO", FT_VERDE], ["AZUL", FT_NARANJA], ["VERDE", FT_ROJO], ["NARANJA", FT_AZUL]];
    let o = ftT(200, 82, "Coinciden: es fácil", {a:"middle", fs:15, b:true}) + ftT(600, 82, "No coinciden: cuesta", {a:"middle", fs:15, b:true});
    A.forEach(([w, c], i) => { o += ftT(200, 130 + i * 44, w, {a:"middle", fs:26, b:true, c}); });
    B.forEach(([w, c], i) => { o += ftT(600, 130 + i * 44, w, {a:"middle", fs:26, b:true, c}); });
    o += `<line x1="400" y1="70" x2="400" y2="290" stroke="${FT_GRIS}" stroke-width="2"/>`;
    o += c148(60, 310, 680, 110, HIS_CLARO.gris, FT_GRIS, ["Consigna: decir el color de la tinta, no la palabra.", "Leer es automático; nombrar colores exige atención.", "Cuando chocan, tardamos más y nos equivocamos."], {fs:15, b1:1});
    return pie148(t148(o, "Probá decir los colores"), "Experimento de J. R. Stroop (1935)."); }},
  {id:"psi151-procesos", mat:"psicologia", t:"Procesos psicológicos básicos", svg:() => {
    let o = fila148([[["Percepción", "organiza lo que", "llega a los sentidos"], HIS_CLARO.azul, FT_AZUL], [["Atención", "selecciona", "qué procesar"], HIS_CLARO.naranja, FT_NARANJA], [["Memoria", "guarda", "y recupera"], HIS_CLARO.violeta, FT_VIOLETA], [["Pensamiento", "razona, resuelve", "y decide"], HIS_CLARO.verde, FT_VERDE]], 70, 110, true);
    o += c148(30, 210, 360, 210, "#ffffff", FT_NARANJA, ["Estudiar con el celular al lado", "cada notificación corta la atención", "volver a concentrarse lleva tiempo", "se recuerda menos de lo leído"], {fs:15, b1:1});
    o += c148(410, 210, 360, 210, HIS_CLARO.verde, FT_VERDE, ["Estrategias que ayudan", "celular lejos y en silencio", "agrupar y relacionar ideas", "repasar en días distintos", "explicarle a otro lo aprendido"], {fs:15, b1:1});
    return pie148(t148(o, "Cómo procesamos la información"), "Los cuatro procesos funcionan juntos y al mismo tiempo."); }},
  {id:"psi151-emocion", mat:"psicologia", t:"Componentes de una emoción y regulación", svg:() => {
    let o = fila148([[["Situación", "mañana hay torneo"], HIS_CLARO.gris, FT_GRIS], [["Interpretación", "«voy a fallar»"], HIS_CLARO.violeta, FT_VIOLETA], [["Cuerpo", "corazón rápido,", "no duermo"], HIS_CLARO.rojo, FT_ROJO], [["Acción", "me aíslo"], HIS_CLARO.naranja, FT_NARANJA]], 70, 110, true);
    o += ftT(400, 210, "Dónde se puede intervenir", {a:"middle", fs:16, b:true});
    o += fila148([[["Nombrar", "«estoy ansiosa»"], HIS_CLARO.verde, FT_VERDE], [["Reinterpretar", "«me preparé»"], HIS_CLARO.verde, FT_VERDE], [["Respirar", "4 tiempos adentro,", "4 sostener, 4 afuera"], HIS_CLARO.verde, FT_VERDE], [["Pedir ayuda", "hablar con alguien", "de confianza"], HIS_CLARO.verde, FT_VERDE]], 226, 110, false);
    o += ftT(400, 380, "Las emociones no son buenas ni malas: informan. La ansiedad prepara; en exceso, paraliza.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Una emoción tiene partes"), "Regular no es reprimir: es elegir qué hacer con lo que se siente."); }},
  {id:"psi151-adolescencias", mat:"psicologia", t:"Adolescencias: cambios y contextos", svg:() => {
    let o = c148(300, 180, 200, 80, HIS_CLARO.naranja, FT_NARANJA, ["Adolescencias"], {fs:19, b:true});
    [["Cuerpo", "cambios de la pubertad", 40, 70], ["Identidad", "¿quién soy?", 560, 70], ["Vínculos", "amigos, familia, pareja", 40, 320], ["Proyecto", "estudio, trabajo, deseos", 560, 320]].forEach(([a, b, x, y]) => { o += c148(x, y, 200, 72, HIS_CLARO.azul, FT_AZUL, [a, b], {fs:15, b1:1}) + ftFlecha(x < 300 ? x + 202 : x - 2, y + 36, x < 300 ? 298 : 502, 220, FT_TINTA, 2); });
    o += ftT(400, 110, "dependen de la época · el lugar · el género", {a:"middle", fs:14, c:FT_SUAVE, it:true}) + ftT(400, 132, "la clase social · la cultura", {a:"middle", fs:14, c:FT_SUAVE, it:true});
    o += ftT(400, 430, "Por eso se habla en plural: no hay una sola forma de ser adolescente.", {a:"middle", fs:14, c:FT_TINTA});
    return pie148(t148(o, "Ser adolescente, ayer y hoy"), "La adolescencia como etapa es una construcción histórica."); }},
  {id:"psi151-asch", mat:"psicologia", t:"Experimento de Asch sobre conformidad", svg:() => {
    let o = ftT(120, 84, "Muestra", {a:"middle", fs:15, b:true}) + `<line x1="120" y1="100" x2="120" y2="260" stroke="${FT_TINTA}" stroke-width="8"/>`;
    [[300, 110, "A"], [380, 160, "B"], [460, 130, "C"]].forEach(([x, h, l]) => { o += `<line x1="${x}" y1="${260 - h}" x2="${x}" y2="260" stroke="${l === "B" ? FT_VERDE : FT_TINTA}" stroke-width="8"/>` + ftT(x, 288, l, {a:"middle", fs:18, b:true}); });
    o += ftT(380, 84, "¿Cuál es igual?", {a:"middle", fs:15, b:true});
    o += c148(540, 70, 230, 230, HIS_CLARO.naranja, FT_NARANJA, ["Seis cómplices", "dicen «A»", "", "Muchos participantes", "repiten «A» aunque", "ven que es la B"], {fs:15, b1:1});
    o += c148(30, 320, 360, 100, HIS_CLARO.rojo, FT_ROJO, ["Conformidad", "cambiar lo que se dice", "para no quedar afuera del grupo"], {fs:15, b1:1});
    o += c148(410, 320, 360, 100, HIS_CLARO.verde, FT_VERDE, ["Con un solo aliado", "que diga la verdad,", "la conformidad baja mucho"], {fs:15, b1:1});
    return pie148(t148(o, "La presión del grupo"), "Solomon Asch, Estados Unidos, década de 1950."); }},
  {id:"psi151-cuidado", mat:"psicologia", t:"Salud mental: factores de riesgo, de cuidado y espacios de ayuda", svg:() => {
    let o = c148(30, 64, 360, 180, HIS_CLARO.rojo, FT_ROJO, ["Factores de riesgo", "aislamiento", "consumo problemático", "violencia o acoso", "dormir poco"], {fs:15, b1:1});
    o += c148(410, 64, 360, 180, HIS_CLARO.verde, FT_VERDE, ["Factores de cuidado", "vínculos de confianza", "actividad física y sueño", "proyectos y grupos", "pedir ayuda a tiempo"], {fs:15, b1:1});
    o += fila148([[["Escuchar", "sin juzgar"], HIS_CLARO.azul, FT_AZUL], [["No guardar", "el secreto si hay riesgo"], HIS_CLARO.azul, FT_AZUL], [["Avisar a un", "adulto de confianza"], HIS_CLARO.azul, FT_AZUL]], 262, 70, true);
    o += c148(60, 350, 680, 70, "#ffffff", FT_SUAVE, ["Espacios de ayuda: equipo de orientación de la escuela · centro de salud", "líneas gratuitas de la provincia (el curso anota los números vigentes)"], {fs:14, b1:1});
    return pie148(t148(o, "La salud mental también se cuida"), "La Ley 26.657 reconoce la salud mental como un derecho."); }},
  {id:"psi151-rasgos", mat:"psicologia", t:"Personalidad: temperamento, carácter y cinco grandes rasgos", svg:() => {
    let o = c148(30, 64, 220, 80, HIS_CLARO.azul, FT_AZUL, ["Temperamento", "lo heredado"], {fs:15, b1:1}) + ftT(275, 110, "+", {a:"middle", fs:28, b:true}) + c148(300, 64, 220, 80, HIS_CLARO.naranja, FT_NARANJA, ["Carácter", "lo aprendido"], {fs:15, b1:1}) + ftT(545, 110, "=", {a:"middle", fs:28, b:true}) + c148(570, 64, 200, 80, HIS_CLARO.violeta, FT_VIOLETA, ["Personalidad"], {fs:16, b:true});
    const R = [["Apertura", "rutina", "novedad"], ["Responsabilidad", "espontáneo", "organizado"], ["Extraversión", "reservado", "sociable"], ["Amabilidad", "competitivo", "cooperativo"], ["Estabilidad emocional", "reactivo", "sereno"]];
    R.forEach(([a, b, c], i) => { const y = 176 + i * 50; o += ftT(40, y + 20, a, {fs:15, b:true}) + ftT(250, y + 20, b, {a:"end", fs:13, c:FT_SUAVE}) + `<rect x="262" y="${y + 6}" width="400" height="18" rx="9" fill="${HIS_CLARO.gris}" stroke="${FT_GRIS}"/>` + ftT(672, y + 20, c, {fs:13, c:FT_SUAVE}); });
    o += ftT(400, 440, "Cada rasgo es una escala: todos estamos en algún punto, no en una caja.", {a:"middle", fs:14, c:FT_TINTA, it:true});
    return pie148(t148(o, "Rasgos, no etiquetas"), "Modelo de los cinco grandes, el más usado en investigación."); }},
  {id:"psi151-conflicto", mat:"psicologia", t:"Comunicación: contenido, relación y mensaje en primera persona", svg:() => {
    let o = c148(30, 64, 360, 140, HIS_CLARO.azul, FT_AZUL, ["Contenido", "lo que se dice:", "«hagan lo que quieran»"], {fs:15, b1:1});
    o += c148(410, 64, 360, 140, HIS_CLARO.naranja, FT_NARANJA, ["Relación", "cómo se dice: tono, momento,", "en un chat se pierde el gesto"], {fs:15, b1:1});
    o += c148(30, 224, 360, 110, HIS_CLARO.rojo, FT_ROJO, ["Mensaje que acusa", "«Vos siempre hacés lo mismo»"], {fs:15, b1:1});
    o += c148(410, 224, 360, 110, HIS_CLARO.verde, FT_VERDE, ["Mensaje en primera persona", "«Me sentí… cuando… porque…", "y me gustaría…»"], {fs:15, b1:1});
    o += fila148([[["Mediación", "escuchar a cada parte"], HIS_CLARO.gris, FT_GRIS], [["Resumir", "lo que dijo cada una"], HIS_CLARO.gris, FT_GRIS], [["Acordar", "qué hacer distinto"], HIS_CLARO.gris, FT_GRIS]], 350, 70, true);
    return pie148(t148(o, "Lo que dije y lo que entendiste"), "Todo mensaje tiene un contenido y una relación (Watzlawick)."); }},
  {id:"psi151-vocacion", mat:"psicologia", t:"Orientación vocacional y salud en el trabajo", svg:() => {
    let o = `<circle cx="250" cy="160" r="92" fill="${HIS_CLARO.azul}" fill-opacity="0.8" stroke="${FT_AZUL}" stroke-width="2"/><circle cx="380" cy="160" r="92" fill="${HIS_CLARO.naranja}" fill-opacity="0.8" stroke="${FT_NARANJA}" stroke-width="2"/><circle cx="250" cy="270" r="92" fill="${HIS_CLARO.verde}" fill-opacity="0.8" stroke="${FT_VERDE}" stroke-width="2"/><circle cx="380" cy="270" r="92" fill="${HIS_CLARO.violeta}" fill-opacity="0.8" stroke="${FT_VIOLETA}" stroke-width="2"/>`;
    o += ftT(215, 140, "Intereses", {a:"middle", fs:15, b:true}) + ftT(415, 140, "Aptitudes", {a:"middle", fs:15, b:true}) + ftT(215, 300, "Valores", {a:"middle", fs:15, b:true}) + ftT(400, 300, "Oportunidades", {a:"middle", fs:14, b:true});
    o += ftT(315, 220, "elección", {a:"middle", fs:14, b:true, c:FT_TINTA});
    o += c148(500, 70, 270, 170, "#ffffff", FT_AZUL, ["Entrevista laboral", "contar fortalezas con un ejemplo", "una debilidad y qué hacés", "para mejorarla"], {fs:14, b1:1});
    o += c148(500, 256, 270, 164, HIS_CLARO.rojo, FT_ROJO, ["Salud en el trabajo", "buen trato y horarios", "derechos laborales", "desgaste profesional (burnout,", "reconocido por la OMS)"], {fs:14, b1:1});
    return pie148(t148(o, "Elegir qué estudiar o en qué trabajar"), "La elección se revisa: muchos cambian de rumbo y está bien."); }}
];

/* Informática y Psicología: las figuras del tema */
function figurasTemaV152(){
  const L = figurasTemaV151();
  try {
    if (mat151()){ const T = tema151(); if (T) return T.fig.map(id => FIG_TEMA.find(f => f.id === id)).filter(Boolean); }
    return L.filter(f => !/^(inf|psi)151-/.test(f.id));
  } catch (e) { logSilencioso(e); return L; }
}
function initV151(){
  try {
    FIG151.forEach(f => { f.k = f.k || /^$/; if (!FIG_TEMA.some(x => x.id === f.id)) FIG_TEMA.push(f); });
    /* Informática: NAP de Educación Digital, Programación y Robótica, resumidos para el Ciclo Orientado */
    if (!NAP_MATERIA.informatica && !NAP_AREAS.ed){
      NAP_AREAS.ed = {fco:[NAP_SOLO_FUENTE.informatica[0] + ", en síntesis", NAP_SOLO_FUENTE.informatica[1]], co:NAP_ED_CO151};
      NAP_MATERIA.informatica = {a:"ed"};
    }
    if (typeof ftRender === "function") ftRender();
  } catch (e) { registrarError("initV151", e, "aviso"); }
}
