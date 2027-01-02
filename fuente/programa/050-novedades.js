const NOVEDADES = [
  {id:"2027-01-02-mejoras309", fecha:"2027-01-02", items:["Con poca señal, «Hoy» aparece todavía antes la primera vez: los textos de las materias, las figuras, el listado de escuelas y los colectivos bajan después. Tus datos quedan como estaban."]},
  {id:"2027-01-02-mejoras308", fecha:"2027-01-02", items:["Lapacho abre más rápido la primera vez y después de cada versión nueva, sobre todo con poca señal: primero muestra «Hoy» y después termina de bajar el resto.",
    "Si tocás algo que todavía no terminó de bajar, espera y lo abre solo."]},
  {id:"2027-01-02-mejoras307", fecha:"2027-01-02", items:["Podés ponerle una contraseña a tus datos, en Ajustes › «Contraseña para tus datos». Cifra todo lo guardado en el dispositivo: cursos, notas, planificaciones, legajo, fotos y «Mi carpeta digital». Lapacho la pide al abrirse.",
    "Es optativo. Para activarla guardás antes una copia de seguridad y anotás en papel un código, por si te la olvidás. Si no la activás, no cambia nada."]},
  {id:"2027-01-02-mejoras306", fecha:"2027-01-02", items:["Lapacho ya sabe guardar tus datos cifrados con una contraseña tuya. Todavía no se puede activar: falta sumar las fotos y «Mi carpeta digital», para no dejar nada a la vista. Por ahora no cambia nada de lo que tenés."]},
  {id:"2026-12-29-mejoras305", fecha:"2026-12-29", items:["Tus datos y tus copias de seguridad ahora dicen con qué forma de guardar se hicieron. Si más adelante eso cambia, Lapacho pasa lo tuyo solo y guarda antes cómo estaba. Hoy no cambia nada de lo que tenés.",
    "Si abrís una copia hecha con un Lapacho más nuevo, te avisa antes de usarla."]},
  {id:"2026-12-28-mejoras304", fecha:"2026-12-28", items:["Más protección para tus datos: Lapacho solo se puede conectar con los sitios que usa (buscar imágenes, tu Google Drive si lo conectaste y la lectura de fotos). Si un archivo dañino llegara a meter algo, no podría mandar tus datos a otro lado.",
    "Se actualizó el programa que arma los PDF a una versión sin fallas de seguridad conocidas. Los documentos salen iguales."]},
  {id:"2026-12-28-mejoras303", fecha:"2026-12-28", items:["Al pegar preguntas de la IA, las ves una por una antes de sumarlas. Lapacho avisa si falta la respuesta, si hay opciones repetidas o si una cuenta no da, y vos elegís cuáles van al banco. Si el contenido es correcto lo tenés que revisar vos.",
    "Los pedidos a la IA usan la edad y el ciclo del año que elegiste: para 6.º año dicen 17 a 18 años.",
    "Historia y Ética: se corrigieron con documentos fechas del peronismo, la Junta Grande, los juicios por delitos de lesa humanidad y la reforma constitucional de 1949. Lo que ya tenías guardado no cambia.",
    "«Contame qué pasa» te avisa si tocás «Buscar ayuda» sin escribir nada, y el mapa mental ya no falla si lo cerrás mientras se dibuja."]},
  {id:"2026-12-28-mejoras302", fecha:"2026-12-28", items:["Historia: se corrigieron con documentos las escenas del Éxodo Jujeño, la Batalla de Tucumán y el Cruce de los Andes, y las fechas del cierre de ingenios, el censo de 1914 y las leyes de impunidad.",
    "La lámina del Éxodo trae dos versiones que no coinciden, para compararlas en clase.",
    "Las planificaciones y las figuras que ya tenías guardadas no cambian.",
    "Si cerrabas muy rápido algo que estabas proyectando, la pantalla quedaba completa y vacía. Ahora vuelve a Lapacho."]},
  {id:"2026-12-28-mejoras301", fecha:"2026-12-28", items:["Historia y Ética: se revisaron los datos de las situaciones de inicio con leyes, documentos de la época y publicaciones oficiales, y se corrigieron los que estaban mal (la demolición de la Casa Histórica, el voto a los 16, la elección de 1916, el traslado de los quilmes…).",
    "Seis temas que empezaban con una escena inventada ahora empiezan con una ley, un decreto o una guía oficial. Los casos que siguen siendo ficción lo dicen.",
    "Las planificaciones que ya tenías guardadas no cambian."]},
  {id:"2026-12-28-mejoras300", fecha:"2026-12-28", items:["Los NAP que sugiere Lapacho ahora nombran tu tema: «Revolución de Mayo» ya no cita la Guerra Fría. Si ninguno corresponde, te lo dice y los elegís de la lista.",
    "Revolución de Mayo, Operativo Independencia, Revolución Industrial, los derechos, el Chagas y el cambio climático en Química empiezan con una situación propia. Antes algunos abrían con la de otro tema.",
    "Tus planificaciones guardadas quedan como estaban."]},
  {id:"2026-12-28-mejoras299", fecha:"2026-12-28", items:["Antes de armar un pedido para la IA, un enlace para un colega o una práctica por QR, Lapacho reconoce mejor los nombres de tus estudiantes: en cualquier orden, sin tildes, solo el nombre o abreviados. También saca domicilios, fechas de nacimiento y más datos de salud.",
    "Si no sabe si algo es de un estudiante, como «Rosa» o «Victoria», te lo muestra marcado y decidís vos. Ya no cambia palabras de la clase, como «teléfono». Igual revisá el texto antes de mandarlo: puede escaparse algún dato."]},
  {id:"2026-12-28-mejoras298", fecha:"2026-12-28", items:["En «IA en el aula», la lista para elegir el nivel ya no se sale del renglón en celulares angostos."]},
  {id:"2026-12-28-mejoras297", fecha:"2026-12-28", items:["Si descargabas la versión sin conexión desde otra versión sin conexión, la nueva no abría. Ahora sale completa y también sin internet."]},
  {id:"2026-12-28-mejoras296", fecha:"2026-12-28", items:["El lector de PDF que usa Lapacho pasó a una versión más nueva y segura. Lo usás igual que antes para leer programas, libretos y fotos en PDF."]},
  {id:"2026-12-28-mejoras295", fecha:"2026-12-28", items:["Abrir una planificación que te mandó otra persona es más seguro: Lapacho revisa también los datos de sus figuras."]},
  {id:"2026-12-28-mejoras294", fecha:"2026-12-28", items:["Si usás Lapacho en un iPhone o un iPad desde el navegador, «Hoy» te avisa que los datos se pueden borrar por falta de uso y te guía para pasarlo a la pantalla de inicio sin perder nada."]},
  {id:"2026-12-28-mejoras293", fecha:"2026-12-28", items:["Si usás PIN, «Hoy» ya no muestra nombres de estudiantes hasta que lo ingresás: dice cuántos son y, al tocar el aviso, pide el PIN.", "Lapacho abre los PDF de forma más segura.", "La Ayuda decía que Lapacho cuenta visitas. Ya no lo hace, y ahora lo dice bien."]},
  {id:"2026-12-27-mejoras292", fecha:"2026-12-27", items:["En «Muestra de la escuela», la guía de temas ya no se cierra ni pierde el lugar del teclado después de cambiar un dato."]},
  {id:"2026-12-27-mejoras291", fecha:"2026-12-27", items:["En los juegos con palabras (sopa de letras, bingo, «Adiviná la palabra» y «Abecedario») podés pasar de uno a otro sin salir: las palabras quedan.",
    "«Traer de la planificación» suma las palabras del tema. En Física vienen con su pista; en las demás materias la escribís vos."]},
  {id:"2026-12-27-mejoras290", fecha:"2026-12-27", items:["Lapacho se ve más sobria: un solo verde en claro y en oscuro, menos recuadros y el rosa del lapacho solo en la clase de ahora.",
    "En el celular, «Hoy» muestra antes la clase que tenés. En «Planificar», los pasos del ejemplo ya no aparecen como completos."]},
  {id:"2026-12-27-mejoras289", fecha:"2026-12-27", items:["En «Días sin clases de tu escuela» podés cargar el receso de invierno y el último día de clases de 2027 cuando los sepas. Lapacho los usa para contar clases, repartir la planificación anual y poner las fechas de secuencias y proyectos.",
    "Si en junio el receso sigue sin fecha, «Hoy» lo recuerda. Cuando Lapacho sume el calendario oficial, reemplaza las fechas que cargaste."]},
  {id:"2026-12-27-mejoras287", fecha:"2026-12-27", items:["«Cierre del año» guarda las tareas y las fechas de cada año por separado. Lo que ya cargaste queda en 2026.",
    "Si trabajás en más de una escuela, cada una puede tener sus fechas de encuentros, de mesas y de entrega de notas. Las usan «Hoy», los avisos a las familias y el acta."]},
  {id:"2026-12-27-mejoras286", fecha:"2026-12-27", items:["«Hoy» recuerda quiénes van a diciembre o a febrero, cuándo es la mesa y qué falta: las fechas, los contenidos, el aviso a la familia y las notas.",
    "En «Familias» hay un mensaje nuevo, «Mesa de examen», con las fechas y los contenidos de cada estudiante."]},
  {id:"2026-12-27-mejoras285", fecha:"2026-12-27", items:["El cierre del último período sigue en «Hoy» hasta tres semanas después, aunque ya hayan terminado las clases. Antes desaparecía al día siguiente, con notas o planillas sin entregar.",
    "En enero, primero aparece lo que falta cerrar y después «Para empezar 2027».",
    "Lapacho ya no cuenta los dispositivos ni las visitas."]},
  {id:"2026-12-27-mejoras284", fecha:"2026-12-27", items:["Una licencia registrada en «Mi legajo» ahora vale en toda la aplicación: «Hoy» sabe que no das clases y no reclama la lista, el tema ni las notas de esos días. Las clases sin registro cuentan como perdidas por licencia.",
    "«Hoy» te acompaña antes, durante y al volver: las actividades que falta dejar, las evaluaciones que caen en esos días y las clases planificadas que conviene correr.",
    "Si volvés antes o te dan más días, cambiás el último día ahí mismo.",
    "La nota de pedido y la guía para el suplente salen por escuela, cada una con sus cursos. La guía ya no dice qué licencia tomaste.",
    "Podés registrar una licencia para una sola de tus escuelas."]},
  {id:"2026-12-27-mejoras283", fecha:"2026-12-27", items:["Al corregir con foto, las notas van al curso para el que armaste la prueba y con la fecha en que la tomaste. Antes iban al último curso que habías abierto, con la fecha del día en que corregías.",
    "La prueba toma el curso, la escuela y la fecha de tu lista de cursos y de la agenda, y avisa si ese día no hay clase.",
    "Podés poner el puntaje de cada pregunta al ordenarlas, o repartir los puntos de una vez.",
    "La prueba que estás armando queda guardada, y podés retomar una que ya descargaste para volver a sacar la clave.",
    "«Hoy» avisa si ya tomaste una evaluación y todavía no cargaste las notas."]},
  {id:"2026-12-27-mejoras282", fecha:"2026-12-27", items:["Si das una clase que no planificaste, el modo aula ya no trae la planificación de otro curso ni completa el cierre con ese tema.",
    "Lo que quedó sin hacer en una clase aparece en la siguiente: en el modo aula y al escribir el tema de la nueva planificación.",
    "«Hoy» dice qué tema toca en cada clase y te deja planificarla o anotar el tema ahí mismo.",
    "Si en la semana quedó una clase sin lista o sin tema, «Hoy» te avisa cuál es.",
    "Una sola falta ya no cuenta como pasar el límite."]},
  {id:"2026-12-27-mejoras281", fecha:"2026-12-27", items:["Cuando cierra un trimestre, «Hoy» te lleva paso a paso en cada curso: notas, asistencia y temas, quién recupera, familias y planilla.",
    "En las tres semanas que siguen al cierre, «Notas», «Cierre», «Familias» y «Esta semana» muestran el trimestre que terminó, hasta que cargues una evaluación del nuevo.",
    "«Para entregar» avisa si a alguien le falta la nota de una evaluación.",
    "En «Quiénes recuperan» figura si ya le avisaste a la familia."]},
  {id:"2026-12-27-mejoras280", fecha:"2026-12-27", items:["Al empezar el año, «Hoy» te muestra lo que falta: pasar los cursos que seguís teniendo, cargar las listas y armar la planificación anual.",
    "Una planificación del año pasado se puede usar en este con un toque, desde «Mis planificaciones»: cambia el ciclo y queda sin la fecha vieja.",
    "«Clases» y «Libro de temas» funcionan desde el primer día, aunque todavía no se haya publicado el calendario escolar completo.",
    "La lista de un curso se puede copiar de otro."]},
  {id:"2026-12-27-mejoras279", fecha:"2026-12-27", items:["Quien abre Lapacho por primera vez elige por dónde empezar y ve en «Hoy» sus primeros pasos: la planificación, el curso y la copia de seguridad.",
    "En la computadora, «Nueva planificación» abre también el formulario corto de la primera vez: materia, año y tema.",
    "La vista A4 y la impresión aprovechan mejor la hoja: antes una clase podía ocupar una hoja de más.",
    "En el celular, el documento ya no se achica por los enlaces largos de la bibliografía."]},
  {id:"2026-12-27-mejoras278", fecha:"2026-12-27", items:["«Imágenes» muestra cada figura en su lugar de la clase y con el tamaño que va a tener en la hoja. En una secuencia podés elegir la clase.",
    "Podés subir varias fotos juntas, recortarlas, cambiarlas de orden y mostrar cualquiera en grande para el curso. Si quitás una sin querer, la recuperás con «Deshacer».",
    "La ficha y la presentación ponen las figuras en el mismo orden que la planificación, y «Editar» ya no borra el epígrafe ni el lugar que habías cambiado.",
    "Formación Ética y Ciudadana: la clase suma la elaboración de una propuesta de participación y el proyecto, un debate."]},
  {id:"2026-12-26-mejoras277", fecha:"2026-12-26", items:["«Revisar la coherencia» muestra el camino de cada objetivo: con qué actividad se trabaja y con qué se evalúa. Si falta algo, la línea aparece cortada y desde ahí vas a completarlo.",
    "Todas las observaciones están en una sola lista, con lo que conviene hacer. Si no estás de acuerdo con una, tocás «Dejarlo así» y no vuelve a aparecer en esa planificación.",
    "Ya no marca como problema lo que escribe la propia Lapacho, ni mezcla actividades de otro tipo de planificación."]},
  {id:"2026-12-26-mejoras276", fecha:"2026-12-26", items:["«Subir una foto» muestra la foto con las palabras que reconoció resaltadas, y al lado lo que va a hacer. Si le erró, elegís otra opción ahí mismo.",
    "Lee mejor los programas: encuentra las unidades aunque digan «UNIDAD N° 1», no las confunde con la bibliografía y podés corregir los contenidos antes de armar la planificación anual.",
    "Con las evaluaciones, elegís la fecha y en qué evaluación de «Notas» van las notas, se avisa si ya había otra cargada y se puede deshacer. También pasa a texto una foto del pizarrón o de una hoja, y corrige las hojas de respuestas."]},
  {id:"2026-12-26-mejoras275", fecha:"2026-12-26", items:["«Biblioteca» muestra los libros en estantes: tocás un lomo y sale la ficha, que dice si está hecha con el libro entero, con una parte o solo con el índice.",
    "Las referencias van a la bibliografía completas y sin aclaraciones de más, y cada cosa que sumás se puede deshacer. También anda si la abrís desde el inicio en el celular.",
    "Los libros sugeridos corresponden mejor al tema y a la materia, y los que sumaste vos se pueden corregir."]},
  {id:"2026-12-26-mejoras274", fecha:"2026-12-26", items:["«Compartir con un colega» manda un enlace mucho más corto, con un QR para mostrar en la sala de profesores, y la planificación llega igual a la tuya. Si cambiaste muchos textos o tiene figuras propias, podés mandarla como archivo.",
    "Antes de mandarla, Lapacho saca los nombres de estudiantes, de la escuela y de docentes que hayan quedado en los textos.", "También se puede compartir desde «Mis planificaciones», y quien la recibe la lee completa antes de guardarla."]},
  {id:"2026-12-26-mejoras273", fecha:"2026-12-26", items:["La sincronización con Google Drive tiene una pantalla nueva: ves qué hay en la carpeta, qué falta subir y qué copias hay de tus otros dispositivos. Aparece en Ajustes cuando quien publica Lapacho la habilita.",
    "Mientras tanto, para tener tus datos en tu Drive usá «Compartir la copia», en «Copia de seguridad»."]},
  {id:"2026-12-26-mejoras272", fecha:"2026-12-26", items:["«Copia de seguridad» dice qué perderías si hoy se te rompe el celular: las clases, las notas y las planificaciones que cargaste después de la última copia.",
    "¿Borraste un curso o una planificación sin querer? En «Volver a un día anterior» ves qué estaba ese día y hoy no está, y lo traés sin tocar lo demás.",
    "Al abrir una copia, cada parte dice qué trae, qué hay acá y cómo queda si sumás o si reemplazás.",
    "Corregido: una copia solo de «Mi legajo» salía sin los documentos de tu carpeta digital. «Sumar lo que falta» no traía los días sin clases de tu escuela. En celulares lentos, «Compartir la copia» podía fallar."]},
  {id:"2026-12-26-mejoras271", fecha:"2026-12-26", items:["«Devolución didáctica» se ve como una hoja corregida al margen: lo que escribiste de un lado y la observación del otro. Podés cambiarlo ahí mismo, y se vuelve a revisar.", "Pegá la respuesta de Claude, Gemini o ChatGPT y mirá qué sale y qué entra en cada campo antes de aceptarlo. Se puede deshacer.", "Los campos con nombres de estudiantes o datos de salud no van en el pedido a la IA.", "Menos avisos equivocados: las fórmulas y los resultados ya no cuentan como actividades, y cada materia se revisa con lo que le corresponde."]},
  {id:"2026-12-26-mejoras270", fecha:"2026-12-26", items:["«Corregir con foto»: si un círculo se leyó mal, lo tocás y lo corregís. La hoja se ve como la impresa, con la foto al lado para comparar.", "Podés poner los puntos de las preguntas de desarrollo y la nota sale con la cuenta completa.", "Al terminar te dice qué preguntas costaron más y qué respuesta equivocada se repitió, para retomarlas en clase, y de quiénes falta la hoja.", "Si cerrás o cambiás de prueba antes de cargar, lo que leíste sigue ahí hasta que cierres Lapacho. Si alguien ya tenía nota, elegís si la reemplazás, y todo se puede deshacer."]},
  {id:"2026-12-26-mejoras269", fecha:"2026-12-26", items:["«Armar grupos» (Mi curso, en «Notas») dibuja cada grupo como una mesa: de un lado quien acompaña y enfrente a quién. Podés cambiar a dos personas de lugar o pasar a alguien a otro grupo, y quien llega tarde aparece en «Sin grupo».", "Los grupos que ya usaste hoy siguen ahí al volver a abrir, también en el modo aula. Si cambiás a alguien después, el seguimiento lo tiene en cuenta.", "En «Rompecabezas» ya no queda ningún grupo sin una parte del tema, y en «Cabezas numeradas» no sale un número que nadie tiene.", "«Cómo les fue con los grupos anteriores» muestra la nota de antes y de después de quienes recibieron apoyo, y la compara con la del resto."]},
  {id:"2026-12-25-mejoras268", fecha:"2026-12-25", items:["El «Modo aula» muestra arriba, en todas las pestañas, cuánto falta para que termine la clase, y el temporizador queda siempre a la vista. Ya no se atrasa si se apaga la pantalla.", "En «Lista», cada estudiante ocupa un renglón, con sus últimas cinco clases al lado del nombre. En el celular, «Asistencia» y «Conducta» se cambian con un toque, y «Todos presentes» se puede deshacer.", "«Elegir al azar» no repite a nadie hasta que hayan salido todos.", "En «Cierre», lo que escribiste ya no se pierde al cambiar de pestaña o al salir. Las actividades salen de los pasos que tildaste, y lo que no llegaste a hacer se anota con un toque para la próxima clase."]},
  {id:"2026-12-25-mejoras267", fecha:"2026-12-25", items:[
    "«Datos del curso» muestra de un vistazo qué hay cargado: la lista, el horario, los períodos y las notas. Tocá una parte para cambiarla.",
    "Los períodos se ven sobre una línea del año, con el receso y el día de hoy.",
    "Al corregir la lista, te dice antes de guardar quién se suma, quién queda de baja y a quién le cambia el nombre. Podés pegarla desde Excel: el número de orden y el documento se sacan solos.",
    "Si salís sin guardar, los cambios no se pierden: quedan hasta que cierres Lapacho. Y borrar un curso se puede deshacer."]},
  {id:"2026-12-25-mejoras266", fecha:"2026-12-25", items:[
    "La ficha del estudiante muestra el año en un dibujo: cada nota, cada falta y cada registro, sobre las mismas fechas. Así se ve si las notas bajaron cuando empezó a faltar.",
    "Arriba dice cuántos motivos hay para mirar de cerca y qué tiene a favor. Debajo, qué nota necesita para aprobar el año.",
    "Están todas las evaluaciones con el promedio del curso al lado. Tocá una para cargar o corregir la nota.",
    "«Lo que pasó» trae las faltas, los registros y las intervenciones de todo el año. Lo que anotás desde la ficha se puede deshacer."]},
  {id:"2026-12-25-mejoras265", fecha:"2026-12-25", items:[
    "«Esta semana», en «Mi curso», empieza por las clases de la semana: el tema, cuántos vinieron y lo que falta (tomar asistencia, anotar el tema o planificar), con el botón para hacerlo.",
    "Cada estudiante aparece una sola vez, con todos sus motivos juntos: faltas, notas, tareas y conducta. Quienes tienen más de uno van primero.",
    "«El curso en cuatro grupos» muestra los nombres de quienes vienen o faltan y aprueban o no. Tocá un nombre para abrir su ficha.",
    "En «Gráficos», cada cuadrado es un estudiante y cada evaluación muestra todas sus notas. El título de cada gráfico dice lo que se ve, y «Todo el año» compara los períodos."]},
  {id:"2026-12-25-mejoras264", fecha:"2026-12-25", items:[
    "En «Asistencia» ves arriba las últimas clases del curso, con cuántos vinieron a cada una. Las que quedaron sin tomar están marcadas: tocalas para completarlas.",
    "Cada estudiante lleva junto al nombre sus últimas clases, así se ve enseguida quién viene faltando.",
    "Al costado aparece quién supera el límite de faltas o no viene hace tres clases, con el botón para escribir a la familia.",
    "Si tomaste asistencia en el día equivocado, podés pasarla a otra fecha. «Todos presentes» ahora se puede deshacer, y se avisa si ese día el curso no tiene clase."]},
  {id:"2026-12-24-mejoras263", fecha:"2026-12-24", items:[
    "En «Notas», cada evaluación tiene su página para cargar: un renglón por estudiante, y Enter pasa al siguiente. En el celular ya no hay que deslizar la tabla.",
    "Podés copiar una columna de notas de Excel y pegarla de una vez. Si copiás también los nombres, cada nota va a su estudiante.",
    "Las notas que faltan se ven marcadas, y arriba dice cuántas son y de qué evaluación.",
    "Al cargar una evaluación ves quiénes faltaron ese día y cómo va quedando la nota del período. Si quitás una evaluación, podés deshacerlo."]},
  {id:"2026-12-24-mejoras262", fecha:"2026-12-24", items:[
    "En «Para entregar» ves la planilla como va a salir, con las notas que faltan marcadas. Al elegir las columnas, la hoja cambia en el momento.",
    "Arriba dice qué falta completar: notas, asistencias y temas del libro, cada uno con el botón que te lleva a cargarlo.",
    "Al entregarla podés anotar quién la recibió: la hoja queda con el sello y tenés la constancia en Word.",
    "Corregimos el paquete para preceptoría: el .zip salía dañado y no se podían abrir sus archivos. Ahora lleva solo el libro de temas del período elegido, y te avisa si el PDF no se pudo armar."]},
  {id:"2026-12-24-mejoras261", fecha:"2026-12-24", items:[
    "En «Cierre», las notas del curso se ven como una regla: cada nombre en la nota que sacó, con la raya donde se aprueba. Tocá un nombre para abrir su ficha.",
    "En «Año» ves qué nota le hace falta a cada estudiante, en lo que queda, para aprobar.",
    "Quienes recuperan van en una lista. Al tocar un nombre cargás la nota del recuperatorio, de diciembre o de febrero, y los contenidos, que se traen de las planificaciones de ese período.",
    "Las fechas de diciembre y febrero se cargan una sola vez: son las mismas de «Cierre del año», y las usan los avisos, los encuentros y el acta.",
    "Las materias previas se pueden corregir enteras, y Lapacho te ofrece sumar a quienes quedaron previas el año pasado."]},
  {id:"2026-12-24-mejoras260", fecha:"2026-12-24", items:[
    "En «Conducta» elegís qué pasó y tocás a cada estudiante, como al tomar lista. Si a cinco les faltó el material, son seis toques.",
    "Se puede anotar para la última clase con un botón, y te avisa si no estás anotando para hoy. A quien faltó ese día lo muestra como ausente.",
    "Lo que escribís con tus palabras queda entre las opciones de ese curso, para volver a usarlo.",
    "El curso se ve por período: quién tiene registros, quién no tiene ninguno y qué es lo que más se repite.",
    "Cada estudiante tiene su página, con los registros por período y la cuenta de cuánto cambia la nota. Los registros se pueden cambiar, no solo borrar."]},
  {id:"2026-12-24-mejoras259", fecha:"2026-12-24", items:[
    "«Familias» empieza con la lista del curso y te dice a quién conviene escribirle y por qué: faltas, notas por debajo, tareas sin entregar o algo que quedaste en retomar. También a quién felicitar.",
    "Si cargás el teléfono de la familia, el mensaje abre directo su chat de WhatsApp. Los contactos de todo el curso se completan en una sola lista.",
    "Hay dos mensajes nuevos: nota por debajo y pedido de reunión. El de tareas ya dice de qué días son.",
    "Con «Anotar que lo mandé» queda constancia en el registro. Si es una citación, te la recuerda ese día en «Hoy».",
    "La nota formal pide solo los datos de cada modelo y avisa si la fecha cae en un día sin clases o si no coincide con lo cargado. Lo que escribís no se pierde al pasar a otra parte.",
    "Las intervenciones ahora se pueden cambiar, no solo borrar."]},
  {id:"2026-12-24-mejoras258", fecha:"2026-12-24", items:[
    "La «Agenda» del curso muestra las fechas en orden y cuántas clases te quedan entre una y otra, sin contar feriados ni días sin clases de tu escuela. También figura cuándo cierra cada período.",
    "Tocá una fecha para cambiarla: antes había que borrarla y cargarla de nuevo. Al elegir el día, tus próximas clases con el curso están a un toque.",
    "Te avisa si la evaluación cae en un día sin clases, en un día en que no tenés a ese curso o junto con la de otro.",
    "Las fechas que salen de tus planificaciones se ofrecen de a una, y si cambiaste la planificación podés pasar la fecha al día nuevo.",
    "Cuando una evaluación ya pasó y no está en Notas, «Cargar las notas» te lleva con el nombre y la fecha puestos. Además, hay un mensaje con las próximas fechas para mandar al curso."]},
  {id:"2026-12-24-mejoras257", fecha:"2026-12-24", items:[
    "El «Libro de temas» muestra un renglón por clase, mes por mes, y marca las que quedaron sin tema según tu horario y la asistencia. Con «Completar de a uno» las recorrés en orden.",
    "Si la clase estaba planificada, el tema y las actividades ya vienen escritos: corregís lo que no llegaste a dar y guardás. También podés seguir con el tema anterior o copiar el de otro curso del mismo año.",
    "Desde «Tu semana», tocar una clase sin tema abre directo ese renglón.",
    "El libro se descarga por período, en Word, PDF o Excel. Podés sumar las clases que no se dieron, con el motivo, y renglones en blanco para completar a mano.",
    "«Traer de las planificaciones» ya no suma temas en los días que marcaste como clase perdida, y se puede deshacer."]},
  {id:"2026-12-24-mejoras256", fecha:"2026-12-24", items:[
    "El horario de un curso puede cambiar durante el año. En «Mi curso › Datos del curso», tocá «El horario cambió» y poné desde qué día: lo que ya diste sigue contando con el horario de antes.",
    "Si el cambio es más adelante, cargalo cuando te avisen: «Hoy», «Tu semana» y el horario para el calendario lo toman desde ese día.",
    "En «Clases dadas y perdidas», si anotaste clases en días que no están en tu horario, Lapacho te propone el cambio con la fecha.",
    "Las secuencias que seguían los días del horario continúan con los días nuevos."]},
  {id:"2026-12-24-mejoras255", fecha:"2026-12-24", items:[
    "«Clases dadas y perdidas» muestra el año del curso clase por clase, mes por mes. Tocás una y ves qué pasó, o lo cambiás.",
    "Las clases sin registro se completan de a una. Si en tu legajo figura una licencia, Lapacho te propone el motivo, y un paro se marca de una vez en todos los cursos que tenían clase ese día.",
    "Si tomaste el curso con el año empezado, podés elegir desde cuándo contar.",
    "El registro se descarga también en PDF, con el tema que estaba previsto para cada clase perdida.",
    "En «Tu semana» ya aparece el tema que cargaste en el libro, y las clases perdidas dicen el motivo."]},
  {id:"2026-12-24-mejoras254", fecha:"2026-12-24", items:[
    "«Clase sin voz» abre directo en lo que más se usa: un pizarrón donde escribís lo que querés decir y las frases de siempre, para mostrar en grande o leer en voz alta.",
    "Tu clase aparece escrita para los estudiantes, con las fórmulas dibujadas. Podés cambiar cualquier consigna y elegir cuáles se muestran.",
    "Con la pantalla en grande podés escribir y se ve mientras tipeás. Después de «¡ALTO!» volvés a la misma consigna.",
    "El reloj sigue andando mientras mostrás otra cosa, y se puede parar o sumarle un minuto."]},
  {id:"2026-12-24-mejoras253", fecha:"2026-12-24", items:[
    "«Actividades para cuando no estés» arma de una vez las hojas de todos los cursos que tenés ese día o en esos días, según tu horario.",
    "Las hojas y las indicaciones van en un solo PDF para preceptoría, uno por escuela. Las respuestas quedan aparte, para vos.",
    "Las indicaciones dicen a qué hora empieza cada parte de la clase, para anotarlo en el pizarrón.",
    "Cuando volvés, lo que trabajaron se anota en el libro de temas con un toque."]},
  {id:"2026-12-24-mejoras252", fecha:"2026-12-24", items:[
    "«Mis actividades» es una lista corta: tocá una para leerla entera, cambiarla, proyectarla o pasarla a tu planificación. Primero aparecen las del tema que tenés abierto.",
    "Podés guardar de una vez las actividades de tu planificación que salieron bien, cada una por separado.",
    "En «IA en el aula» elegís cuánta IA se puede usar en cada actividad y se lo mostrás al curso en pantalla grande, con palabras para estudiantes.",
    "Las actividades para aprender a usar la IA se proyectan paso a paso, tienen hoja para completar y traen el pedido listo para armar el material."]},
  {id:"2026-12-24-mejoras251", fecha:"2026-12-24", items:[
    "Las rutinas de pensamiento se proyectan: una consigna por vez, con el tema de tu clase y un reloj. También se bajan como hoja para completar.",
    "«Rutinas» y «Dinámicas» son listas cortas, ordenadas por momento de la clase. Tocá una para ver qué ven los estudiantes y un consejo para que salga bien.",
    "Podés escribir otro tema sin tocar tu planificación, y elegir rutinas según los minutos que tenés.",
    "En el modo aula, el paso que nombra una rutina trae el botón para proyectarla."]},
  {id:"2026-12-24-mejoras250", fecha:"2026-12-24", items:[
    "«Laboratorio» muestra el dibujo del montaje de cada práctica y la lista de materiales para tildar lo que hay en la escuela, con ideas para reemplazar lo que falta.",
    "Seis prácticas nuevas: segunda ley de Newton, electroimán, conservación de la masa, ósmosis, fotosíntesis y ADN.",
    "Lo que cambiás en una práctica ya no se pierde al mirar otra o al cerrar la ventana, y podés volver al texto original.",
    "Con la fecha de la práctica, calcula qué día se entrega el informe y te avisa si no hay clases. La tabla de datos trae las filas preparadas."]},
  {id:"2026-12-24-mejoras249", fecha:"2026-12-24", items:[
    "«Días sin clases»: si das clases en más de una escuela, elegís en cuál no hay clases ese día. Tu horario, la asistencia, las secuencias y el calendario del celular siguen contando las clases de las otras.",
    "«Tu semana» muestra qué clases se suspenden y por qué, sin borrar las demás del mismo día.",
    "Los días que ya tenías cargados siguen valiendo para todas tus escuelas. Si alguno es de una sola, tocá «Cambiar» y marcala."]},
  {id:"2026-12-24-mejoras248", fecha:"2026-12-24", items:[
    "«Muestra de la escuela» tiene un plano con los stands en el orden en que los recorre el visitante. Tocá uno para cambiarlo, moverlo o elegir qué hacen ahí los visitantes.",
    "El cronograma de la muestra ya no pone tareas en fines de semana, feriados o receso, y te dice cuál sigue.",
    "Un stand sin tema ya no toma al docente como tema, y las actividades sugeridas tienen que ver con lo que se expone."]},
  {id:"2026-12-24-mejoras247", fecha:"2026-12-24", items:[
    "«Feria de ciencias» muestra cómo queda el stand mientras armás el proyecto: el cartel, los tres paneles y la mesa.",
    "Las ideas están a la vista, con su pregunta, para elegir una sin pasarlas de a una. Si cerrás la pantalla, se conservan la idea y la pregunta que escribiste.",
    "El cronograma de la feria ya no cuenta el receso ni las vacaciones como semanas de trabajo, y te avisa qué materiales no pueden ir al stand."]},
  {id:"2026-12-24-mejoras246", fecha:"2026-12-24", items:[
    "«Días sin clases de tu escuela» ahora es un almanaque: tocás un día, elegís qué es y queda tachado, junto a los feriados y el receso.",
    "Cada asueto o jornada dice qué clases perdés según tu horario, y avisa si el día ya era feriado.",
    "Un día cargado se puede cambiar sin borrarlo, y si lo quitás por error lo recuperás con «Deshacer»."]},
  {id:"2026-12-24-mejoras245", fecha:"2026-12-24", items:[
    "«¿Me corresponde?» muestra la respuesta en la misma lista, con su motivo, y se puede buscar la situación con una palabra.",
    "Al elegir una situación se ve solo esa: la respuesta, qué hacer, qué podés decir y con qué norma. Las trece de «Pedidos de la dirección» ahora también traen una frase para decir.",
    "En «Reclamar», la nota se ve completa mientras la escribís, y lleva el lugar que cargaste en «Entregas y constancias»."]},
  {id:"2026-12-23-mejoras244", fecha:"2026-12-23", items:[
    "«Convivencia» abre con el 911 y el 107 para llamar de un toque, y las doce situaciones ordenadas por tipo.",
    "Al elegir una situación se ve solo esa: qué hacer en el momento, qué hacer después, qué no hacer y los teléfonos que le corresponden.",
    "Fuera del horario de la línea 102 (de 8 a 20), Lapacho avisa que no atiende."]},
  {id:"2026-12-23-mejoras243", fecha:"2026-12-23", items:[
    "«PPI» empieza por el registro de apoyos: marcás los que usaste en la clase y cómo resultó, sin pasar por todo el documento.",
    "Una grilla muestra qué apoyos se usan, cuáles todavía no se probaron y cómo fue en las últimas clases.",
    "El registro en Word suma un resumen por apoyo para llevar a la reunión, y ya no corta los nombres largos.",
    "Podés corregir un registro, y deshacer si borrás uno o un PPI entero."]},
  {id:"2026-12-23-mejoras242", fecha:"2026-12-23", items:[
    "«Actas de reunión» muestra la hoja del acta mientras la completás, con el encabezado ya redactado y un renglón para cada firma.",
    "Cada acuerdo tiene su lugar para qué se acordó, quién lo hace y para cuándo: ya no hace falta separarlos con rayas.",
    "Nuevo: hora de cierre y escuela en cada acta. Antes el acta llevaba la escuela de la planificación que tenías abierta, aunque la reunión fuera de otra."]},
  {id:"2026-12-23-mejoras241", fecha:"2026-12-23", items:[
    "«Salidas educativas» muestra la salida como un camino de ida y vuelta, con las horas y el punto de encuentro, y dice qué datos faltan sin abrir el formulario.",
    "Nuevo: tildá quiénes ya trajeron la autorización. La planilla de la salida sale con esos datos puestos.",
    "Corregido: el teléfono de la escuela ahora está en la autorización de cada familia; antes salía solo en la primera hoja.",
    "Corregido: agregar la salida dos veces a la agenda la dejaba repetida. Si cambiás la fecha, podés actualizarla."]},
  {id:"2026-12-23-mejoras240", fecha:"2026-12-23", items:[
    "«Actos y efemérides» empieza por el próximo acto: qué día suele hacerse y cuánto falta. Las demás fechas están en una lista corta, y podés tocar un mes para ver solo ese.",
    "Si la fecha cae feriado o fin de semana, el acto va a la agenda del curso y a «Próximas fechas» el día que suele hacerse, que es el último de clases anterior.",
    "Corregido: agregar dos veces la misma fecha a la agenda la dejaba repetida."]},
  {id:"2026-12-23-mejoras239", fecha:"2026-12-23", items:[
    "«Mi carpeta digital»: cada documento muestra su propia hoja, y los que faltan se ven como una hoja vacía. Tocá una hoja cargada para verla en grande, por ejemplo para mostrarla en un mostrador.",
    "En cada trámite se lee qué falta sin abrirlo.",
    "«Escuelas privadas»: las que ya contactaste van primero. Antes, las que no estaban entre las más cercanas dejaban de verse.",
    "Corregido: al buscar una escuela privada, ya no hay que volver a tocar el campo para seguir escribiendo. Y los botones para cargar fotos y archivos de toda la app ahora se pueden usar con el teclado."]},
  {id:"2026-12-23-mejoras238", fecha:"2026-12-23", items:[
    "«Cierre del año»: todas las fechas, las oficiales y las de tu escuela, están en una sola línea de noviembre a marzo que marca dónde cae hoy. Las de tu escuela se cargan ahí mismo.",
    "Primero aparece lo que te queda por hacer, y cada tarea abre la parte de Lapacho donde se hace.",
    "Corregido: en el celular, la tabla de fechas salía cortada. En «Copia de seguridad», dos casilleros aparecían encimados."]},
  {id:"2026-12-23-mejoras237", fecha:"2026-12-23", items:[
    "Mi curso, «Diagnóstico» de Física: los resultados empiezan por las ideas previas para trabajar, de la más repetida a la menos. Tocá una para ver quiénes la tienen y una actividad para trabajarla, con la simulación cuando hay una.",
    "Esas actividades también salen en el informe en Word.",
    "Al cargar las respuestas, Enter pasa al estudiante siguiente, y el cursor ya no se pierde al pasar de uno a otro.",
    "Corregido: si al cargar escribías una letra que no es A, B, C o D, se salteaba y corría todas las respuestas que seguían. Ahora esa pregunta queda sin contestar.",
    "Corregido: en los gráficos de barras, los nombres largos salían cortados en el celular.",
    "Ajustes, «Diagnóstico y errores»: al abrirlo, Lapacho se revisa solo y dice si todo anda bien o qué hay que mirar."]},
  {id:"2026-12-23-mejoras236", fecha:"2026-12-23", items:[
    "«Noticias para docentes» se lee de un vistazo: arriba, las próximas fechas con cuánto falta; abajo, los titulares. Tocá uno para leer el resumen.",
    "Cada noticia tiene su enlace a la fuente con el nombre del medio, y otro para mandarla por WhatsApp a tus colegas.",
    "En el inicio, tocar un titular abre esa noticia.",
    "Corregido: al elegir un tema se borraba la marca «Nueva» de las noticias que todavía no habías leído."]},
  {id:"2026-12-23-mejoras235", fecha:"2026-12-23", items:[
    "«Entregas y constancias» muestra primero lo que tenés pendiente, agrupado por cuándo vence. Tocá una entrega para registrarla, bajar la nota de elevación, cambiarla o borrarla.",
    "Lo que ya entregaste lleva su sello, con la fecha y quién lo recibió.",
    "Nuevo: podés poner la fecha límite directamente en la lista y cambiar el nombre, la escuela o la fecha de una entrega. Antes, la lista típica del año quedaba sin fechas y no había dónde ponerlas.",
    "En «Notas» ves qué te falta completar, y en la compu la nota aparece al lado de los datos.",
    "Corregido: la nota de elevación decía «elevar pPI y adecuaciones» y no llevaba artículo («elevar planificación anual»).",
    "Corregido: la nota «Pedir una constancia» no se podía completar; al escribir qué constancia, la pantalla pasaba a otra nota.",
    "Corregido: al volver una entrega a pendiente se perdía quién la había recibido; ahora se puede deshacer. Y lo que escribís en la bitácora ya no se borra al cambiar de sección."]},
  {id:"2026-12-23-mejoras234", fecha:"2026-12-23", items:[
    "«Trámites docentes» muestra la lista de trámites apenas entrás. Si en tu legajo hay fechas para avisarte, van primero, con cuánto falta para cada una.",
    "En «Papeles», las situaciones están agrupadas y cada una dice cuántos papeles ya juntaste.",
    "En «La Junta», el año va como un recorrido: a la vista, cuándo es cada paso; al tocarlo, qué llevar y la fuente.",
    "En «Juntas y gremios», cada oficina muestra su dirección en un renglón y se abre para ver el teléfono, el correo y el mapa.",
    "Corregido: con dos o más fechas en «Tu año docente», tocar cualquier parte de la pantalla abría siempre los requisitos de la segunda.",
    "Corregido: en «La Junta», secundaria de jóvenes y adultos figuraba «A verificar», cuando la app ya tenía el dato: va a la Junta de Educación Técnica."]},
  {id:"2026-12-23-mejoras233", fecha:"2026-12-23", items:[
    "«Cargos disponibles» muestra los cargos apenas entrás, agrupados por el día en que cierran. Tocá uno para postularte, ver la dirección, cómo llegar y cómo te queda la semana.",
    "Cada cargo lleva una línea con el viaje desde donde salís, todas en la misma escala, para ver de un vistazo cuál te queda más cerca.",
    "Los filtros y el orden van juntos en «Filtrar y ordenar», y tus ajustes de viaje, los límites y el mapa quedan debajo de la lista.",
    "Corregido: al marcar una zona o un día de recordatorio se cerraba ese panel y se abría el del viaje."]},
  {id:"2026-12-23-mejoras232", fecha:"2026-12-23", items:[
    "«Capacitaciones con puntaje» muestra primero si cada curso suma y cuánto, en una columna a la izquierda. Tocá el curso para ver a quién está dirigido, la resolución, las fechas y el enlace.",
    "Los cursos van separados: los que tienen resolución del Ministerio o son de INFoD, los que no la tienen a la vista y los que no suman.",
    "En «Mis cursos», marcás de un toque si te inscribiste, si lo estás haciendo o si lo aprobaste.",
    "Corregido: en «¿Me suma?», un curso dudoso, como uno de menos de 40 horas, figuraba como que sumaba. Ahora dice que hay que confirmarlo en la Junta.",
    "Corregido: al revisar un segundo curso en «¿Me suma?», quedaban las horas y la resolución del anterior."]},
  {id:"2026-12-23-mejoras231", fecha:"2026-12-23", items:[
    "«Licencias y feriados» muestra primero qué día volvés a la escuela y debajo un almanaque con la licencia, los feriados y los fines de semana que se suman.",
    "Tocá un día del almanaque y la licencia empieza ahí. Con «Mes anterior» y «Mes siguiente» recorrés el año, con los feriados de cada mes escritos abajo.",
    "Las mejores fechas y el plan de descanso muestran dibujados los días seguidos que te quedan.",
    "Los avisos importantes, como los plazos para pedir la licencia, van primero."]},
  {id:"2026-12-23-mejoras230", fecha:"2026-12-23", items:[
    "«Colectivos» muestra arriba el próximo servicio en grande: a dónde va, a qué hora sale, cuánto falta, a qué hora llega y cuánto cuesta.",
    "Debajo está el horario de todo el día, ordenado por hora como en las paradas. Tocá un horario y pasa arriba, con las localidades por donde pasa.",
    "Avisa si hoy es sábado, domingo o feriado, porque los horarios cargados son de días hábiles.",
    "Corregido: al volver a abrir «Colectivos» más tarde, seguía mostrando la hora de la primera vez."]},
  {id:"2026-12-23-mejoras229", fecha:"2026-12-23", items:[
    "«Mi legajo» abre con la línea de tiempo de tu trabajo: cada cargo es una barra desde el alta hasta la baja, con tu antigüedad, tus horas y tus escuelas.",
    "Debajo, una lista dice qué tenés cargado en cada parte y qué falta. Tocá una para abrirla.",
    "En el celular, cada cargo, título o licencia se lee entero: ya no hay que correr la tabla para encontrar «Editar» y «Borrar».",
    "El formulario para agregar se abre cuando lo necesitás y queda abierto si cargás varios seguidos.",
    "En la compu, las secciones del legajo están siempre a la izquierda."]},
  {id:"2026-12-23-mejoras228", fecha:"2026-12-23", items:[
    "«Preguntas y pruebas» tiene otro orden: primero tu banco, y el formulario para escribir una pregunta se abre cuando lo necesitás.",
    "Cada pregunta que marcás muestra el número que va a tener en la prueba, y se actualiza si cambiás el orden.",
    "En la lista se ve la respuesta correcta de las preguntas de opción múltiple y de verdadero o falso, y podés ver un solo tipo de pregunta por vez.",
    "En la compu, el banco queda a la izquierda y la prueba a la derecha. En el celular, una barra al pie te lleva a armar la prueba.",
    "Si las preguntas tienen puntaje, Lapacho suma el total y avisa si a alguna le falta."]},
  {id:"2026-12-23-mejoras227", fecha:"2026-12-23", items:[
    "Física suma diez temas con contenido propio: péndulo, equilibrio y centro de gravedad, transmisión del calor, presión atmosférica, caudal y Bernoulli, sonido y audición, colores y arcoíris, motores y transformadores, circuitos en serie y en paralelo, y energía solar y eólica.",
    "Reconoce muchos títulos más: inercia, tiro horizontal, prensa hidráulica, fibra óptica, vida media, mareas, láser o física del deporte, entre otros.",
    "Con un título poco común, la clase y la secuencia ya no traen una experiencia ni una pregunta genéricas: van las del tema.",
    "Corregido en todas las materias: al reabrir una planificación, la bibliografía sugerida quedaba marcada como editada y ya no cambiaba con el tema."]},
  {id:"2026-12-23-mejoras226", fecha:"2026-12-23", items:[
    "Física suma 24 temas puntuales con contenido propio: caída libre, tiro oblicuo, rozamiento, palancas y poleas, ley de Hooke, choques, densidad, gases, cambios de estado, electrostática, potencia eléctrica, espejos, lentes, efecto Doppler y modelos atómicos, entre otros.",
    "Cada tema trae sus fórmulas, problemas resueltos, experiencia, errores frecuentes y actividades. Las clases de la secuencia siguen los contenidos del tema y no los del saber completo.",
    "También trae su evaluación escrita, la clave de corrección, la rúbrica y preguntas para el banco.",
    "En «Proyecto», cada uno tiene su desafío, su producto y una prueba para mejorarlo antes de presentarlo."]},
  {id:"2026-12-23-mejoras225", fecha:"2026-12-23", items:[
    "«Simulaciones de física» suma Montaña rusa: cómo la energía potencial pasa a cinética, con o sin rozamiento, y si el carro pasa la loma.",
    "También suma Efecto fotoeléctrico: qué luz arranca electrones de cada metal, y por qué más intensidad no siempre alcanza.",
    "Y Reloj de luz: por qué el tiempo pasa más lento en una nave muy rápida, con la cuenta de cuánto envejece quien viaja.",
    "Las clases de Energía, Física moderna y Relatividad proponen usar su simulación, y en el modo aula se abren desde el paso."]},
  {id:"2026-12-22-mejoras224", fecha:"2026-12-22", items:[
    "En el modo aula, los pasos que nombran una simulación, «Graficar funciones» o la tabla periódica traen un botón para abrirla ahí mismo.",
    "«Simulaciones de física» suma Semidesintegración: 400 núcleos que se desintegran al azar.",
    "También suma Órbitas: Mercurio, Venus, Marte, Júpiter, el cometa Encke o un astro inventado, comparados con la Tierra.",
    "Las clases de Física nuclear y de Astronomía proponen usar la simulación de su tema."]},
  {id:"2026-12-22-mejoras223", fecha:"2026-12-22", items:[
    "«Simulaciones de física» suma Equilibrio térmico y Calentar agua, del hielo al vapor, con las cuentas de calor.",
    "También suma Imán y bobina: la tensión aparece solo cuando el imán se mueve.",
    "En el celular, la simulación se elige de una lista y queda más lugar para verla.",
    "Las clases de calor y de electromagnetismo proponen usar la simulación de su tema.",
    "Las clases de Termodinámica ya no traen fórmulas ni problemas de Dinámica."]},
  {id:"2026-12-22-mejoras222", fecha:"2026-12-22", items:[
    "«Simulaciones de física» suma Luz: reflexión y refracción entre aire, agua, vidrio y diamante, con el ángulo límite y la reflexión total.",
    "También suma Flotación: seis cuerpos en cuatro líquidos, con el peso y el empuje a la vista.",
    "Las clases de óptica y de fluidos proponen usar la simulación de su tema."]},
  {id:"2026-12-22-mejoras221", fecha:"2026-12-22", items:[
    "«Simulaciones de física» suma Ondas, en una soga, y Circuito, con dos lámparas en serie o en paralelo que brillan según la potencia.",
    "Figura nueva de sonido: grave y agudo, fuerte y débil. Las de prensa hidráulica, movimiento circular, dilatación, gravitación, gases y máquina térmica traen valores para hacer cuentas.",
    "Las clases de electricidad y de ondas proponen usar la simulación de su tema."]},
  {id:"2026-12-22-mejoras220", fecha:"2026-12-22", items:[
    "«Simulaciones de física» suma Tiro oblicuo, que compara cada tiro con el anterior, y Péndulo, con sus energías y con la gravedad de la Tierra, la Luna o Marte.",
    "Figuras de física nuevas: ley de Hooke, ley de Ohm y calentamiento del agua, con números para leer en el gráfico.",
    "Las figuras de fuerzas, tiro oblicuo, energía, choques, empuje, presión, ondas, luz, circuito y termómetros traen valores para hacer cuentas. En la del circuito, la corriente ya no aparece con el interruptor abierto."]},
  {id:"2026-12-22-mejoras219", fecha:"2026-12-22", items:[
    "«Simulaciones de física» se ve más grande y suma el gráfico de velocidad en función del tiempo, las posiciones anteriores, las fuerzas en el plano inclinado y la energía antes y después de un choque.",
    "«Graficar funciones» abre con un gráfico armado, se actualiza mientras escribís y suma encuentro de dos móviles, tiro vertical y ley de Ohm.",
    "Las figuras de MRU, MRUV y caída libre traen números en los ejes, para leer datos en clase. Las planificaciones que ya tenían la figura la conservan como estaba."]},
  {id:"2026-12-22-mejoras218", fecha:"2026-12-22", items:[
    "«Planificar» en el celular: el formulario aparece mucho más arriba. Los pasos van en una sola fila, con una tilde en los que ya completaste.",
    "«Revisar la coherencia» y «Una sección por vez» pasaron al final del formulario en el celular."]},
  {id:"2026-12-22-mejoras217", fecha:"2026-12-22", items:[
    "Modo aula: si el curso tiene horario cargado, cada momento dice de qué hora a qué hora va, y el que toca ahora queda marcado con los minutos que le quedan.",
    "En el modo aula, tocá un paso cuando lo terminás: queda tachado en un renglón, así retomás donde ibas. Para volver a leerlo, tocalo de nuevo.",
    "Las fórmulas se ven bien también en el modo aula y en el libreto que se abre desde ahí."]},
  {id:"2026-12-22-mejoras216", fecha:"2026-12-22", items:[
    "«Mis planificaciones» se puede ordenar por curso o por fecha de clase: primero las de esta semana, después las que vienen y al final las que ya pasaron.",
    "Para abrir una planificación, tocá su título. Cada una muestra para qué día es.",
    "Los estados (borrador, lista y entregada) se filtran con un toque y dicen cuántas hay. En el celular, «Duplicar», «Borrar» y el cambio de estado están en los tres puntos."]},
  {id:"2026-12-22-mejoras215", fecha:"2026-12-22", items:[
    "«Tu semana» en el inicio: tu horario por turno y por día, con el tema de cada clase planificada y las que faltan planificar. En el celular está en «Hoy», debajo de las clases del día.",
    "Tocá una clase sin planificar y Lapacho empieza la planificación con el curso, la escuela, la fecha y la duración ya cargados. Tocá una planificada y se abre.",
    "En las clases que ya pasaron se ve el tema del libro de temas, o que falta cargarlo."]},
  {id:"2026-12-22-mejoras214", fecha:"2026-12-22", items:[
    "Más seguro al abrir archivos de otras personas: Lapacho revisa las planificaciones y las copias que importás, y un archivo preparado con mala intención ya no puede ejecutar nada en tu equipo.",
    "«Notas» en el celular: la planilla aparece antes. «Corregir con foto», «Armar grupos», «Pesos de las notas» y las fechas del período quedan en «Más opciones», y el aviso del Régimen Académico va plegado.",
    "En las tablas de «Mi curso», el nombre del estudiante ocupa menos y se ven más notas a la vez."]},
  {id:"2026-12-22-mejoras213", fecha:"2026-12-22", items:[
    "En «Hoy», tus clases van sobre una rama de lapacho: la flor abierta es la clase de ahora, con el tiempo que queda y «Tomar lista» a mano. Los pimpollos son las que faltan y las que terminaron quedan sin flor. Si no tomaste lista en una clase que ya pasó, te lo muestra.",
    "En el celular, «Mi curso» deja a la vista Asistencia, Notas y la sección abierta. Las demás, «Datos del curso» y «Nuevo curso» están en «Más». Así entra más de la lista en la pantalla.",
    "Las tarjetas de Inicio en la computadora usan la misma letra que el resto de Lapacho."]},
  {id:"2026-12-22-mejoras212", fecha:"2026-12-22", items:[
    "Lapacho abre más rápido, sobre todo en celulares lentos: lo que no se ve al entrar se prepara recién cuando lo usás.",
    "Al escribir en los cuadros de texto largos, el tamaño se ajusta sin tirones."]},
  {id:"2026-12-22-mejoras211", fecha:"2026-12-22", items:[
    "Tiempos de viaje a los valles: contemplan que se sube por Acheral. De San Miguel de Tucumán a Tafí del Valle calculaba 1 h 4 min y es casi 1 h 50 min. También cuentan El Infiernillo y las cuestas de San Javier y Raco.",
    "Tiempos de viaje al sur y al este: por ruta eran más largos que los reales. Ajustamos la cuenta con recorridos reales de la provincia.",
    "Escuelas: las cinco que habían quedado sin ubicación ya la tienen.",
    "Escuelas: corregimos otras que estaban entre 20 y 55 km más lejos o más cerca, como las de El Quimil, Lara, Paloma, Los Sandovales, Los Amaya y La Florida de Graneros.",
    "Física: revisamos las cuentas de los problemas con resultado y corregimos el tiempo del viaje a Próxima Centauri.",
    "Al compartir el enlace de Lapacho por WhatsApp aparece el nombre, el ícono y qué es."]},
  {id:"2026-12-22-mejoras210", fecha:"2026-12-22", items:[
    "Noticias al día: inicio de clases 2027, pago del sueldo de diciembre, aguinaldo y permutas entre interinos. Si el resumen tiene más de un mes, ahora te lo avisa.",
    "Distancias y tiempos de viaje: corregimos el lugar de más de 90 localidades que figuraban en otro departamento por tener el mismo nombre, como Yerba Buena de Simoca o Los Pizarros de La Cocha.",
    "Tus cargos y lugares de partida guardados toman solos la ubicación corregida al abrir «Cargos disponibles».",
    "Escuelas: corregimos las que aparecían en otra parte de la provincia. Cinco quedaron sin ubicación, y Lapacho lo dice en lugar de mostrar un punto equivocado.",
    "Escuelas: nombres con las palabras pegadas o con signos raros, y correos incompletos que no servían para escribir.",
    "Trámites: «Hacer una permuta» explica el régimen que hubo por única vez para interinos."]},
  {id:"2026-12-22-mejoras209", fecha:"2026-12-22", items:[
    "Con teclado: «Modo aula» y los juegos para proyectar se manejan enteros con Tab, Enter y Escape. Antes el foco quedaba en la página de atrás.",
    "«Ruido del aula» en modo oscuro: el título y el nombre del límite estaban en negro sobre negro.",
    "Celular chico: las cuatro partes de «Modo aula» entran en un solo renglón, y los botones para borrar, «Deshacer» y los puntos del gráfico de la semana son más fáciles de tocar.",
    "Letra muy grande: los teléfonos de «Convivencia», los filtros de «Capacitaciones» y las tablas de «Trámites» ya no se salen de la pantalla.",
    "Lector de pantalla: al pasar lista dice «Presente» o «Ausente» en lugar de una letra, y cada tabla dice de qué es."]},
  {id:"2026-12-22-mejoras208", fecha:"2026-12-22", items:[
    "Actas y fichas: las de convivencia y la planilla de la muestra traen los renglones para escribir a mano, que no salían en el PDF ni en Word.",
    "Pruebas y fichas: cada pregunta queda en la misma hoja que sus opciones o sus renglones, y «Nombre y apellido» y «Fecha» van en blanco en lugar de «[Completar]».",
    "Planillas: la de calificación anual entra con los nombres completos y sin palabras partidas; con diez columnas o más, la hoja va apaisada.",
    "PDF: salen bien los casilleros ☐, las comillas, las rayas, €, ≥, ≤ y →. En el libreto de Física, las fórmulas van como imagen.",
    "Word y Excel: el archivo ya no se rompe si pegaste un texto con saltos de Word, los renglones de una celda se conservan y las tablas dejan menos espacio vacío. Las planillas de Excel se imprimen a lo ancho de la hoja, con el encabezado en cada una.",
    "La copia de Lapacho «para usar sin conexión» vuelve a abrir: le faltaban los datos y el diseño."]},
  {id:"2026-12-22-mejoras207", fecha:"2026-12-22", items:[
    "Corregir con una foto: la hoja se lee aunque la foto esté al revés, acostada o con sombra. Si es de otra prueba, avisa en lugar de poner una nota.",
    "Corregir con una foto: la nota sale con la escala y el redondeo del curso, y las hojas de varias páginas se juntan aunque saques una foto por vez.",
    "Si corregís la respuesta de una pregunta después de imprimir la hoja, podés volver a puntuar con la respuesta nueva.",
    "Versión B: «Todas las anteriores» sigue después de las mismas opciones y las opciones como «a y b son correctas» no se mezclan. La clave trae la versión B en orden.",
    "La prueba pide solo lo que hace falta según el tipo de preguntas, y no repite la letra si la escribiste en las opciones."]},
  {id:"2026-12-22-mejoras206", fecha:"2026-12-22", items:[
    "Secuencias y proyectos: en todas las materias arrancan con una situación concreta del tema (un caso, un fragmento, un problema) en lugar de «una foto de la zona donde aparezca…».",
    "Cada materia tiene sus propias preguntas, tickets, trabajo integrador y ficha: fuentes en Historia, mapas en Geografía, textos en Lengua, diálogos en Inglés, juegos en Educación Física.",
    "Las clases de una secuencia ya no repiten la misma actividad.",
    "Mejor redacción: «el psicoanálisis», «los incas», «causas e intereses», y los temas en inglés entre comillas.",
    "La duración «1 hora 20 minutos», «2 módulos» o «7:30 a 8:50» ya se calcula bien, y el cronograma de un proyecto saltea el receso de invierno.",
    "Las planificaciones que ya tenías guardadas conservan sus actividades."
  ]},
  {id:"2026-12-22-mejoras205", fecha:"2026-12-22", items:[
    "Al volver a abrir Lapacho, las planificaciones de Física conservan sus fórmulas, problemas y relaciones con la actualidad: antes volvían al texto general.",
    "Si el celular se queda sin espacio, Lapacho sigue guardando: antes, un cambio podía perderse al cargar el siguiente o al volver a abrir.",
    "Si se corta internet mientras baja una versión nueva, Lapacho sigue abriendo con la que ya tenías.",
    "Al restaurar una copia con «Reemplazar todo», la planificación que tenías abierta ya no pisa la de la copia. El PIN y la conexión con Drive de este dispositivo se conservan.",
    "Con PIN, también se pide para descargar o recuperar las copias automáticas y las versiones diarias. El bloqueo «Nunca» ahora funciona.",
    "Las copias automáticas muestran la hora de acá: antes figuraban tres horas adelantadas.",
    "Google Drive: podés traer la copia desde otro celular y ves qué trae antes de sumarla.",
    "«Deshacer» después de borrar en «Mi curso» ya no se lleva lo que hayas cargado en el medio."
  ]},
  {id:"2026-12-22-mejoras204", fecha:"2026-12-22", items:[
    "Junta: saqué la fecha «30 de septiembre al 15 de octubre» para inscribirse, porque no tiene respaldo oficial. Mirá siempre «Comunicados y padrones» del Ministerio.",
    "Antigüedad: un año justo figuraba como 11 meses, y dos cargos seguidos, como interrupción. Los cargos que todavía no empezaron se muestran aparte y no suman horas activas.",
    "«Tu año docente» descuenta los períodos sin cargo al estimar los requisitos para los padrones y la dirección.",
    "El currículum en PDF ya no corta los cargos al pie de la hoja y trae todas las capacitaciones. La hoja para la fotocopiadora numera bien las páginas.",
    "Carpeta digital: avisa si un documento del trámite está vencido, y si borrás una página podés deshacerlo.",
    "Actas: la firma lleva el nombre completo, y los acuerdos con guiones ya no se cortan.",
    "Si borrás del legajo una capacitación o un cargo que venía de otra pantalla, podés volver a pasarlo."
  ]},
  {id:"2026-12-22-mejoras203", fecha:"2026-12-22", items:[
    "Notas para SGE y preceptoría: «Copiar las notas en orden», «Cargar de a una» y la planilla sin la columna «Recuperatorio» llevaban la nota anterior al recuperatorio. Ahora llevan la más alta. Si ya cargaste notas así, revisá a quienes recuperaron.",
    "Quien aprobó el recuperatorio ya no figura en riesgo ni por debajo de la nota de aprobación por ese promedio.",
    "Con escalas distintas de 10, el informe para la familia, la rúbrica y los avisos de notas en baja usan la escala del curso.",
    "Un retiro cuenta como presente en el total del día. Si la planilla no lleva tardanzas, las inasistencias suman la media falta.",
    "«Traer de las planificaciones» ya no anota en el libro de temas clases que todavía no diste.",
    "En pareja nadie queda solo: si el curso es impar, se arma un grupo de tres.",
    "Si borrás una intervención, una conducta, una fecha de la agenda o una previa, podés deshacerlo."
  ]},
  {id:"2026-12-22-mejoras202", fecha:"2026-12-22", items:[
    "Cambio de año: con «Preparar mis cursos» arrancás el ciclo nuevo con los mismos cursos, escuelas, horarios y criterios, y la lista de estudiantes vacía. Los cursos de este año quedan guardados como están. Está en «Cierre del año», en Datos del curso y, desde enero, en «Hoy».",
    "«Hoy» ya no muestra clases en feriados, en el receso ni después del cierre, y los avisos de faltas y de riesgo de un curso terminado dejan de aparecer.",
    "Fechas: una secuencia que empieza en diciembre ya no pone clases en enero. Una planificación nueva toma el ciclo del año en curso.",
    "Horario para el calendario del celular (.ics): saltea feriados, receso y días sin clases de tu escuela, y no repite las clases de un curso que ya terminó."
  ]},
  {id:"2026-12-22-mejoras201", fecha:"2026-12-22", items:[
    "Cargos disponibles: si enseñás Física ya no aparecen los cargos de Educación Física. Dos cargos parecidos de la misma escuela (Matemática I y Matemática II) se guardan por separado, cada uno con su postulación. Al leer el listado, un horario como «13:00 hs» no se toma como cantidad de horas y la fecha de publicación no se toma como cierre.",
    "Cómo queda tu semana: detecta todas las superposiciones y suma bien las horas de los cargos asignados. Los puntajes con tres decimales (45,250) se leen bien.",
    "Licencias: una licencia que empieza en diciembre y sigue en enero reparte los días entre los dos años. La calculadora avisa si te pasás del tope o si ya la registraste, y las mejores fechas y el plan de descanso respetan los días que ya usaste.",
    "Colectivos: si el cargo tiene horarios distintos según el día, ves la ida y la vuelta de cada uno. También aparecen los servicios de después de medianoche."
  ]},
  {id:"2026-12-22-mejoras200", fecha:"2026-12-22", items:[
    "Copias de seguridad, corrección importante: «Incorporar lo nuevo» no traía las entregas, el acto de egresados ni algunos datos del legajo, aunque estaban en el archivo. Ahora los suma. La copia guarda además los estados de las planificaciones y el resultado de los votos, y la copia parcial de cursos incluye sus fotos. Conviene descargar una copia nueva.",
    "Notas: el promedio con un decimal a veces redondeaba para abajo (8,1 y 8,2 daba 8,1 en lugar de 8,2). Una nota fuera de la escala, como 75 sobre 10, se marca y no se cuenta. Quien faltó en diciembre (A) pasa a febrero y se le puede cargar esa nota.",
    "Evaluaciones: se pueden editar el nombre y la fecha sin perder las notas, y si cambiás las fechas de los períodos cada evaluación pasa al que le corresponde. Si una fecha está vacía o desordenada, Lapacho te avisa.",
    "Actas: las notas como 8,05 salen «ocho con cero cinco», el 100 sale «cien» y quien faltó figura como «Ausente». En «Corregir de a uno», cambiar de rúbrica ya no borra lo que escribiste."
  ]},
  {id:"2026-12-22-mejoras199", fecha:"2026-12-22", items:[
    "Mi curso, corrección importante: si corregías el nombre de un estudiante en la lista (por ejemplo, «Gomes» por «Gómez»), quedaba como una persona nueva, sin sus notas ni su asistencia. Ahora Lapacho reconoce el cambio, te pregunta si es la misma persona y conserva todo.",
    "Si ya te pasó, los datos no se perdieron: en Mi curso › Datos del curso, debajo de la lista, abrí «Estudiantes dados de baja», elegí quién es ahora y tocá «Pasar sus datos». Desde ahí también podés volver a sumar a alguien a la lista."
  ]},
  {id:"2026-12-22-mejoras198", fecha:"2026-12-22", items:[
    "Preguntas y pruebas, corrección importante: al editar una pregunta de opción múltiple o de verdadero o falso no se cargaba la respuesta correcta, y al guardar podía quedar otra (por ejemplo, la a en lugar de la d). También cambiaba la materia de la pregunta, y tildar otra pregunta borraba lo que estabas escribiendo. Si editaste preguntas de esos tipos, revisá la respuesta correcta antes de usarlas.",
    "Cada pregunta puede llevar una explicación o resolución escrita por vos: sale en la clave, en los juegos para proyectar y en la práctica por QR después de responder. Se suman «Cancelar» al editar, y «Marcar las que se ven» y «Desmarcar todas» en el banco."
  ]},
  {id:"2026-12-22-mejoras197", fecha:"2026-12-22", items:[
    "«Jugar en el aula» y «Ruleta de temas»: al mostrar la respuesta aparece también por qué es la correcta, con la cuenta si es un problema. Sale en las preguntas que tienen explicación guardada, como las de Física que suma «Traer de la planificación».",
    "La explicación también va a Google Forms (los estudiantes la ven como comentario al revisar el cuestionario), al texto y a la planilla. «Pegar preguntas de la IA» ahora lee y guarda la «Explicación: …», y el pedido de preguntas a la IA la pide."
  ]},
  {id:"2026-12-22-mejoras196", fecha:"2026-12-22", items:[
    "Física, ficha del estudiante de «Una clase»: la última consigna ya no es «Escribí dos cosas que aprendiste hoy y una pregunta que te quedó», igual en todos los temas, sino una idea previa frecuente del tema para revisar antes de irse (por ejemplo, «¿Es cierto que la corriente se gasta al pasar por la lámpara?»), con lugar para anotar una pregunta. La clave de corrección de la ficha explica por qué no es cierta.",
    "Correcciones en Física: los problemas de medicina nuclear con tecnecio y yodo usan la actividad en MBq (antes, unos miligramos que ningún hospital usa); los de Física nuclear y de Energía y sociedad de «Problemas de Física con su resolución» ya no repiten los de la clase (ahora, la energía que libera el Sol, un aire acondicionado y el cambio a tubos LED en una escuela); en Fluidos, la tarjeta de apoyo ya no resuelve el mismo problema de la ficha."
  ]},
  {id:"2026-12-22-mejoras195", fecha:"2026-12-22", items:[
    "Física, «Problemas de Física con su resolución» (en Preguntas y pruebas): suma cuatro temas que faltaban, con tres problemas resueltos cada uno: Física moderna (fotones y efecto fotoeléctrico), Física nuclear (semidesintegración y energía), Relatividad (tiempo y factor γ) y Energía y sociedad (consumo, paneles solares y rendimiento). Con la planificación abierta, se elige solo el tema que corresponde; en Fluidos se elige «Presión»."
  ]},
  {id:"2026-12-22-mejoras194", fecha:"2026-12-22", items:[
    "Física, banco de preguntas: las preguntas que trae «Traer de la planificación» llegan con su resolución esperada, como los «Problemas de Física». Así, en la práctica por QR, el estudiante ve después de responder por qué la respuesta es esa (la cuenta del problema, por qué la idea previa es falsa o la explicación de la opción múltiple), y la clave de la prueba las junta en «Resoluciones»."
  ]},
  {id:"2026-12-22-mejoras193", fecha:"2026-12-22", items:[
    "Física, clave de la prueba: las preguntas de opción múltiple traen, además de la letra, cuál es la respuesta correcta y por qué, con la cuenta cuando hay números (por ejemplo, «a = F ÷ m = 30 ÷ 10 = 3 m/s²»). Sirve para explicarlas al devolver la prueba. La prueba de los estudiantes no cambia."
  ]},
  {id:"2026-12-21-mejoras192", fecha:"2026-12-21", items:[
    "Física, banco de preguntas: «Traer de la planificación» suma dos preguntas de opción múltiple por tema, una con números y otra de concepto. Las opciones incorrectas salen de los errores frecuentes, como una cuenta al revés, una unidad sin pasar o la idea previa del tema. La respuesta correcta no queda siempre en el mismo lugar, y se pueden corregir con la hoja de respuestas y la cámara."
  ]},
  {id:"2026-12-21-mejoras191", fecha:"2026-12-21", items:[
    "Física, banco de preguntas: «Traer de la planificación» deja los problemas como «Problema» (no como desarrollo), suma los problemas con números que se resuelven en la clase y las dos ideas previas frecuentes del tema como verdadero o falso. En la clave de la prueba, esos problemas traen la resolución con la cuenta, y cada «Falso» explica por qué la idea no es cierta."
  ]},
  {id:"2026-12-21-mejoras190", fecha:"2026-12-21", items:[
    "Física, ficha de la secuencia: la clase 1 ya no pide «Explicá con tus palabras qué aprendiste…» antes de empezar el tema. Ahora trae dos ideas previas frecuentes para decir si son ciertas (se vuelven a mirar al final) y situaciones de lo que les interesa a los estudiantes para relacionar con el tema. En Dinámica, Ondas y Cinemática y dinámica, la clase 3 cambia «¿Qué fue lo que más les sorprendió…?» por la experiencia de esa clase, con lo que esperan que pase antes de hacerla. La clave de corrección trae por qué no son ciertas las dos ideas."
  ]},
  {id:"2026-12-21-mejoras189", fecha:"2026-12-21", items:[
    "Física, ficha de la secuencia: las clases 2 a 4 ya no repiten «Explicá con tus palabras qué aprendiste…», «Justificá: ¿dónde aparece…?» ni «Respondé la pregunta clave de la clase». Ahora traen el ticket de salida de esa clase, el problema con números que se resolvió en clase, una pregunta de concepto del tema, el mapa conceptual con sus palabras y una situación cercana. La clave de corrección trae la resolución de los problemas y de los tickets."
  ]},
  {id:"2026-12-21-mejoras188", fecha:"2026-12-21", items:[
    "Física, secuencia: la ficha de la clase 5 ya no dice «Resolvé la actividad de evaluación que te entrega tu docente», sino que trae la evaluación escrita: un problema nuevo con números, un fenómeno para explicar con el vocabulario del tema (por ejemplo, por qué una pajita en un vaso con agua parece quebrada) y la idea previa del tema para decir si es cierta. Las resoluciones van en la clave de corrección de los instrumentos."
  ]},
  {id:"2026-12-21-mejoras187", fecha:"2026-12-21", items:[
    "Física, clave de corrección de la ficha: los problemas de Fluidos, Física moderna, nuclear, Relatividad, Energía y sociedad, Energía, Energía mecánica, Calor de 1.er año y Óptica ya traen su resultado con la cuenta, como los demás temas."
  ]},
  {id:"2026-12-21-mejoras186", fecha:"2026-12-21", items:[
    "Física, ficha del estudiante: antes de las actividades aparece «Para tener a mano», con las fórmulas del tema dibujadas como imagen (salen bien en Word y en el PDF) y qué significa cada letra con su unidad. Solo aparece cuando la ficha pide resolver problemas, y no cambia la numeración de las consignas."
  ]},
  {id:"2026-12-21-mejoras185", fecha:"2026-12-21", items:[
    "Física, proyecto: antes de presentar, cada equipo prueba el producto con una medición concreta (por ejemplo, afinar los instrumentos con una aplicación del celular, soltar el envase del huevo desde 3 m o comparar el reloj de sol con la hora del celular), y la pregunta de la semana 5 pasa a ser esa prueba."
  ]},
  {id:"2026-12-21-mejoras184", fecha:"2026-12-21", items:[
    "Física: los objetivos (y las metas del proyecto) suman la idea central del tema, por ejemplo «Relacionar tensión, corriente y resistencia en un circuito».",
    "Física, proyecto: «Aportes de cada espacio curricular» dice qué aporta Física al desafío (la idea del tema, las mediciones y experiencias con sus materiales y los cálculos del producto), y las clases breves del docente nombran los conceptos que el proyecto necesita."
  ]},
  {id:"2026-12-21-mejoras183", fecha:"2026-12-21", items:[
    "Física: para quienes avanzan más rápido, la planificación propone un video corto, de un minuto y en vertical como los de las redes, que explique el tema con un ejemplo filmado por ellos (por ejemplo, un bollo y un barquito de papel de aluminio en un balde, o fichas de dominó para la reacción en cadena). Sale con guion previo y sin caras ni nombres de otras personas sin su permiso."
  ]},
  {id:"2026-12-21-mejoras182", fecha:"2026-12-21", items:[
    "Física: la tarjeta de apoyo para quienes necesitan más ayuda trae un problema resuelto del tema, distinto del de la clase, con datos, incógnita, fórmula, cuenta y respuesta (por ejemplo, cuánto tarda en llegar una orden de radio a un robot en Marte)."
  ]},
  {id:"2026-12-21-mejoras181", fecha:"2026-12-21", items:[
    "Física, planificación anual: los objetivos y los criterios de evaluación suman uno por unidad, con la idea central de cada tema (por ejemplo, «Dinámica: relacionar fuerza, masa y aceleración»). Donde decía «los saberes de Física de 2.º año», ahora dice «los temas de cada unidad».",
    "Física, planificación anual: la ESI, la educación ambiental y la propuesta para quienes avanzan más rápido traen ejemplos de las unidades del año: una científica por unidad, cuidados de la salud, una acción ambiental concreta y un desafío.",
    "Física, planificación anual: los recursos nombran los instrumentos y materiales de las unidades, la aplicación phyphox cuando sirve y las herramientas de Lapacho para el año."
  ]},
  {id:"2026-12-21-mejoras180", fecha:"2026-12-21", items:[
    "Física, secuencia: el repaso de la clase 4 se hace jugando, por equipos, con «Adiviná la palabra» o «Abecedario del tema» proyectados. Después se comparte la «Práctica por QR» para repasar en el celular antes de la evaluación.",
    "Física, secuencia: la clase 4 trae seis palabras del tema con su pista, listas para copiar en el cuadro del juego (por ejemplo, «inercia: tendencia de un cuerpo a seguir como estaba, quieto o en movimiento»)."
  ]},
  {id:"2026-12-21-mejoras179", fecha:"2026-12-21", items:[
    "Física, secuencia: la clase 2 cambia la «Guía de preguntas y situaciones problemáticas» por una medición del tema. En ocho temas se hace con el celular y la aplicación gratuita phyphox, que usa los sensores del teléfono: el campo de un imán, la frecuencia de una nota, la luz de una linterna según la distancia, la presión al subir una escalera…",
    "Física, secuencia: en los temas donde el celular no alcanza, la medición se hace con materiales simples (el enfriamiento de un vaso de agua, el tester con pilas, las etiquetas de potencia, 100 monedas para la semidesintegración)."
  ]},
  {id:"2026-12-21-mejoras178", fecha:"2026-12-21", items:[
    "Física, ESI: en lugar de «visibilizar el aporte de científicas», cada tema nombra a una científica que trabajó en eso y qué hizo (Katherine Johnson en cinemática, Hedy Lamarr en ondas, Marie Curie y Lise Meitner en física nuclear…).",
    "Física, educación ambiental: la «acción concreta de cuidado del ambiente» dice cuál, según el tema (un mapa del ruido de la escuela, buscar pérdidas de agua, relevar las lámparas que no son LED…).",
    "Física, Relatividad: la ESI y la educación ambiental ya no quedan con el texto genérico. En la atención a la diversidad, las herramientas de apoyo nombran las de Lapacho que sirven para el tema."
  ]},
  {id:"2026-12-21-mejoras177", fecha:"2026-12-21", items:[
    "Física: el glosario de la atención a la diversidad trae las palabras del tema (en Dinámica, fuerza, masa, peso, aceleración, inercia…), para escribir entre todos su definición.",
    "Física, secuencia: en la clase 1 se nombran las ideas previas frecuentes del tema para dejarlas anotadas en el afiche, y en la clase 5 la reflexión «Antes pensaba… ahora pienso…» trae una de ellas como ejemplo.",
    "Física: la lista de cotejo, la escala de valoración y la rúbrica para estudiantes suman el criterio propio del tema y el de plantear los problemas con datos, fórmula y unidades."
  ]},
  {id:"2026-12-20-mejoras176", fecha:"2026-12-20", items:[
    "Física: la síntesis del cierre de «Una clase» y la síntesis en la carpeta de la clase 3 de la secuencia dicen qué tiene que quedar escrito (por ejemplo, en Fluidos, la presión según la profundidad y los principios de Pascal y de Arquímedes, cada uno en una oración).",
    "Física, secuencia: se corrigieron «los principios de Pascal y el De Arquímedes» y la síntesis «sobre las nociones básicas» de Relatividad."
  ]},
  {id:"2026-12-20-mejoras175", fecha:"2026-12-20", items:[
    "Física: la evaluación formativa suma los errores de procedimiento más frecuentes del tema para mirar al recorrer los grupos (por ejemplo, en Óptica, medir los ángulos desde la superficie en lugar de desde la normal, o calcular el seno con la calculadora en radianes), con la sugerencia de preguntar en lugar de corregir."
  ]},
  {id:"2026-12-20-mejoras174", fecha:"2026-12-20", items:[
    "Física: la rúbrica suma una fila con la idea central del tema y sus cuatro niveles escritos para ese tema (por ejemplo, «Distingue calor de temperatura», desde «Todavía usa calor y temperatura como sinónimos» hasta «lo aplica a casos nuevos, como el termo o el techo de chapa»). El mismo criterio se suma a los criterios de evaluación."
  ]},
  {id:"2026-12-20-mejoras173", fecha:"2026-12-20", items:[
    "Física, ficha del estudiante: en lugar de «Explicá con tus palabras en qué consiste…», cada tema trae una pregunta que hace pensar el concepto (por ejemplo, «la diferencia entre calor y temperatura, con un ejemplo de la cocina o del mate»).",
    "Física, ficha del estudiante: la última consigna deja de ser «por qué sirve para entender algo que pasa cerca de tu casa» y pasa a ser una situación cercana del tema, como el agua del mate en el termo, los auriculares muy fuertes o los oídos tapados al subir a Tafí del Valle.",
    "Física, ficha del estudiante: «Energía y calor» de 1.er año trae problemas de calor y temperatura (antes eran de trabajo y energía mecánica), «Energía» de 4.º año trae problemas de rendimiento y de energía que se pierde por rozamiento, y «Energía mecánica» de 2.º año cambia el problema de trabajo por uno de energía cinética."
  ]},
  {id:"2026-12-20-mejoras172", fecha:"2026-12-20", items:[
    "Física, «Una clase»: la tabla de datos dice qué columnas lleva según el tema (por ejemplo, en Óptica, el ángulo de incidencia, el de refracción y los medios), con la unidad en el encabezado de cada columna.",
    "Física, «Una clase»: las preguntas para orientar el trabajo en grupos son del tema, en lugar de las mismas para todos (por ejemplo, en Fluidos, «¿La presión en el fondo depende de la forma del recipiente o solo de la profundidad?»)."
  ]},
  {id:"2026-12-20-mejoras171", fecha:"2026-12-20", items:[
    "Física: los problemas con números de «Una clase» y de la secuencia traen debajo el resultado para controlar (por ejemplo, «d = 340 m/s · 0,6 s / 2 = 102 m»), así se corrige la carpeta sin hacer las cuentas. Va solo en la planificación del docente: la ficha del estudiante sigue sin resultados."
  ]},
  {id:"2026-12-20-mejoras170", fecha:"2026-12-20", items:[
    "Física, secuencia: el mapa conceptual de la clase 4 trae una pregunta central del tema (por ejemplo, «¿Cómo llega a nuestros ojos la imagen de un objeto?» en Óptica) y los conceptos que tiene que relacionar, con un verbo en cada flecha; se puede proyectar el de un grupo con «Mapa mental». En 1.er año no aparecen los conceptos que todavía no se ven, como la aceleración.",
    "Física, secuencia: en la clase 3, el «cuadro o mapa conceptual» pasa a ser un cuadro en la carpeta con cada concepto, su definición en palabras propias, la fórmula y la unidad, y un ejemplo cotidiano."
  ]},
  {id:"2026-12-20-mejoras169", fecha:"2026-12-20", items:[
    "PDF, todas las materias: las letras griegas y los símbolos salen como tales. Antes decía «lambda la longitud de onda», «theta1» o «6 ohm»; ahora dice «λ la longitud de onda», «θ₁» y «6 Ω». También salen bien los subíndices (v₀), los exponentes (10⁻³⁴) y √, ∞, ≈ y ≠. Si la letra que hace falta no se pudo bajar todavía (sin conexión la primera vez), el PDF sale como antes."
  ]},
  {id:"2026-12-20-mejoras168", fecha:"2026-12-20", items:[
    "Física, una clase: donde decía «Resuelven dos o tres situaciones problemáticas de complejidad creciente» hay un problema concreto para resolver en grupos (el eco en la cancha, el tiro libre, la bomba que sube agua al tanque, entre otros), con su fórmula cuando hace falta.",
    "Física, recursos: en lugar de «Instrumentos de medición» se nombran los que sirven para el tema (cinta métrica y cronómetro del celular en Movimiento, tester y cables con cocodrilos en Electricidad, transportador, linterna y espejo en Óptica, una aplicación de planetario en Astronomía). En Física nuclear y Relatividad ya no se piden instrumentos.",
    "Física, secuencia: la clase 5 dice qué trae la evaluación escrita: un problema con números como los de las clases 2 y 3, la explicación de un fenómeno cotidiano y una idea previa del tema para decir si es cierta.",
    "PDF, todas las materias: los exponentes de varias cifras, como 10⁻³⁴ o 10¹⁴, salían como «10^-³^4»; ahora salen como «10^-34» y «10^14»."
  ]},
  {id:"2026-12-20-mejoras167", fecha:"2026-12-20", items:[
    "Física, secuencia: la clase 3 trae un problema con números del contenido de esa clase (el eco en la cancha, el tiro libre, el skater en la rampa, la bomba que sube agua al tanque, el transformador del cargador, la nave a 0,8 de la velocidad de la luz, entre otros) y, cuando hace falta, la fórmula nueva, que en Word y PDF sale como imagen.",
    "Física, secuencia: los tickets de salida de las clases 2 y 3 preguntan si es cierta una idea previa frecuente del tema (por ejemplo, «¿Es cierto que una pila guarda corriente y se vacía de ella?») en lugar de pedir un ejemplo de la casa.",
    "Física, secuencia: donde decía «experiencia sencilla con materiales del aula» hay una concreta: el teléfono de vasos y la medición de decibeles con el celular en Ondas y sonido, el reloj de luz y los gemelos en Relatividad, y la linterna y el CD en Astronomía.",
    "Física de 5.º año, Cinemática y dinámica: el texto decía «los movimientos en una» y «el dos dimensiones»; ahora dice «los movimientos en una y en dos dimensiones»."
  ]},
  {id:"2026-12-20-mejoras166", fecha:"2026-12-20", items:[
    "Planificación anual, todas las materias: cada unidad compartía una semana con la siguiente, así que con siete unidades se contaban 46 semanas en un año de 40 y los meses se superponían (una unidad terminaba en julio y la siguiente empezaba en junio). Ahora las unidades se reparten las 40 semanas sin pisarse.",
    "Física, planificación anual: el aporte a los seminarios dice qué se trabaja (la persecución a la ciencia argentina durante la dictadura, la matriz energética tucumana con mediciones del consumo de la escuela, las mujeres en la física) y la metodología suma la resolución de problemas con datos, incógnita, fórmula y unidades."
  ]},
  {id:"2026-12-20-mejoras165", fecha:"2026-12-20", items:[
    "Física, secuencias: la clase 4 trae una situación problemática integradora concreta para resolver en grupos (el colectivo que arranca, viaja y frena; el sonido que llega tarde a la última fila de un recital; el agua del mate en la pava eléctrica; el viaje a la estrella más cercana), en lugar de «una situación que pone en juego…».",
    "Física, evaluación sumativa: dice qué combina (un problema con números, la explicación de un fenómeno cotidiano y una de las ideas previas del comienzo para revisar).",
    "Física, educación ambiental y ESI: cada tema tiene su relación con el ambiente (la contaminación sonora y lumínica, el bagazo de los ingenios, la aislación de las casas en el verano tucumano) y con el cuidado de la salud (el casco y el cinturón, la audición con auriculares, el monóxido de carbono, los accidentes eléctricos en casa)."
  ]},
  {id:"2026-12-20-mejoras164", fecha:"2026-12-20", items:[
    "Física, intereses de los estudiantes: en lugar de «vincular con los intereses del grupo», cada tema dice con qué conectarlo (el fútbol y el skate, la música y los auriculares, los videojuegos, el celular y la consola, las series sobre Chernóbil, Interestelar, el telescopio James Webb) y propone una actividad, muchas con el celular: filmar en cámara lenta, medir decibeles, ver la luz infrarroja del control remoto o usar un mapa del cielo. En la secuencia, esa actividad va en la clase 4.",
    "Física, ciudadanía digital: en casi todos los temas se suma revisar un video que circula en redes y comprobar si es cierto lo que dice (los astronautas que flotan porque no hay gravedad, la banana radiactiva, las antenas 5G, las pulseras con imanes, el cargador enchufado que gasta mucha luz)."
  ]},
  {id:"2026-12-20-mejoras163", fecha:"2026-12-20", items:[
    "Física, evaluación diagnóstica: en lugar de «registro de concepciones alternativas», cada tema trae las ideas previas que más aparecen, para anotarlas y retomarlas (por ejemplo, «La corriente se gasta al pasar por la lámpara» o «En verano hace calor porque la Tierra está más cerca del Sol»). El ticket de salida pregunta si una de ellas es cierta.",
    "Física, propuesta avanzada: un desafío concreto por tema en lugar de «una situación de mayor complejidad» (cuándo un colectivo alcanza a otro camino a Concepción, la térmica que conviene para una habitación con caloventor, la edad de un resto con carbono-14, el error del GPS sin relatividad).",
    "Física, propuesta de apoyo: suma una tarjeta con la fórmula del tema, cada letra con su unidad, y un problema resuelto paso a paso."
  ]},
  {id:"2026-12-20-mejoras162", fecha:"2026-12-20", items:[
    "Física, ficha para estudiantes: en Fluidos, Física moderna, Física nuclear, Relatividad y Energía y sociedad los problemas son ahora del tema (la presión de un buzo en el dique El Cadillal, la energía de un fotón, el yodo-131 de la medicina nuclear, la vida de un muón, el ahorro al cambiar lámparas por LED), en lugar de los del carrito de supermercado. En Óptica, Energía y Energía y sociedad, la primera pregunta se entiende sola, sin depender de una situación que no figura en la ficha.",
    "Física, secuencias: la «situación para anticipar» que decía «el docente presenta un ejemplo cotidiano de…» es ahora una pregunta concreta, distinta de las de las otras clases (la ventana que de noche funciona como espejo, el cable grueso del caloventor, el sol del mediodía que quema la piel).",
    "Física, evaluación: cuando el tema tiene fórmulas, los criterios y la rúbrica suman «Plantea los problemas con datos, incógnita, fórmula y unidades», con sus cuatro niveles."
  ]},
  {id:"2026-12-19-mejoras161", fecha:"2026-12-19", items:[
    "Física, proyectos: cada tema tiene ahora su propio desafío, en lugar de «¿Cómo podemos usar lo que aprendemos para mejorar algo de nuestra escuela?» y «dispositivo, maqueta o experiencia demostrativa». Por ejemplo: medir a qué velocidad pasan los autos frente a la escuela (Cinemática), proteger un huevo que cae desde 3 m (Dinámica), una montaña rusa para bolitas con rizo (Energía mecánica), un horno solar (Calor), la instalación eléctrica de una maqueta (Electricidad), instrumentos con materiales reciclados (Ondas), cámara oscura y periscopio (Óptica), un ludión y un elevador con jeringas (Fluidos), un motor y un generador caseros (Electromagnetismo), un reloj de sol y una noche de observación (Astronomía) y paneles solares para la escuela (Energía y sociedad).",
    "Física, proyectos: la pregunta guía es la del desafío, y el proyecto dice ante quién se presenta, cuál es la situación disparadora, qué se mide y con qué, qué se construye, cuál es el prototipo, las preguntas de las semanas 3 y 4 y los materiales que hay que conseguir.",
    "Física: en el texto que acompaña a las fórmulas, «A el área» pasó a «A la superficie», que se lee mejor."
  ]},
  {id:"2026-12-19-mejoras160", fecha:"2026-12-19", items:[
    "Física: la clase sugerida trae las fórmulas del tema (velocidad y aceleración, F = m · a, energía cinética y potencial, trabajo y potencia, calor, ley de Ohm, ondas, refracción, presión y empuje, inducción, efecto fotoeléctrico, E = m · c² y más), cada una en su renglón y con lo que significa cada letra y su unidad. En Word y en el PDF salen como imagen.",
    "Física: el cierre propone un problema con números y contexto cercano en lugar de «una situación breve de aplicación»: la distancia del rayo por el trueno, el consumo de un caloventor en la factura, el agua del termo para el mate, la presión del tanque, el panel solar de una casa, la montaña rusa…",
    "Física: Relatividad y Astronomía ya no dicen «una experiencia sencilla con materiales del aula»: proponen el reloj de luz y el Sistema Solar a escala con un rollo de papel higiénico. Las clases nombran en los recursos las herramientas de Lapacho que sirven (Graficar funciones, Simulaciones de física, Calculadora con unidades).",
    "Física, secuencias: el disparador ahora es del tema. Física nuclear parte de Atucha y el RA-10 (antes, de una olla), Energía y sociedad del parque solar de Cauchari (antes, de un colectivo que frena), Física moderna de la fotocélula del alumbrado, Relatividad del GPS y Óptica del lápiz en el vaso con agua. La clase 2 suma las fórmulas y un problema de aplicación, y se corrigieron simulaciones que no eran del tema: Física nuclear proponía «Estados de la materia» (ahora «Construye un núcleo») y Electromagnetismo, la pista de patinaje (ahora «Ley de Faraday»).",
    "Física: conexiones con la actualidad propias para Energía mecánica (el auto eléctrico que recarga al frenar), Dinámica (el cinturón de seguridad), Física nuclear (la medicina nuclear), Energía y sociedad (la matriz energética), Electromagnetismo (el cargador inalámbrico), Física moderna (los paneles solares), Relatividad (la foto del agujero negro) y Fluidos (la presión del agua en los barrios altos). Antes varias usaban la factura de luz.",
    "Recursos: ya no aparece un recurso cortado como «Video corto de una tormenta eléctrica de verano sobre los cerros y (descargado…)»."
  ]},
  {id:"2026-12-19-mejoras159", fecha:"2026-12-19", items:[
    "Secuencias: la fundamentación y el objetivo general ya no dicen que un tema «se apoya» en sí mismo (por ejemplo, «las funciones lineales se apoyan en las funciones»). Nombran solo los contenidos que suman algo.",
    "Clases y secuencias: si la pregunta guía era genérica («¿Qué palabras se les vienen a la cabeza…?», «¿Qué nos permite explicar… de lo que pasa a nuestro alrededor?») o dependía de una imagen que no está en el documento («¿Qué ven en esta imagen…?»), ahora sale de la conexión con la actualidad y se entiende sola. Por ejemplo, en funciones lineales: «¿Cómo elegimos entre dos tarifas que tienen un costo fijo y otro por uso?». Las preguntas guía que ya eran buenas no cambian."
  ]},
  {id:"2026-12-19-mejoras158", fecha:"2026-12-19", items:[
    "Si empezaste desde el ejemplo de Física y cambiaste la materia o el tema, tu planificación ya no lleva el mapa conceptual de «Leyes de Newton» ni sus recursos de educ.ar: se quitan solos. Antes aparecían en el cierre y en «Fuentes y recursos digitales» de cualquier tema.",
    "Lo que agregaste vos (imágenes, mapas y recursos) queda como estaba."
  ]},
  {id:"2026-12-19-mejoras157", fecha:"2026-12-19", items:[
    "Redacción de lo sugerido: revisamos las clases, secuencias, proyectos y planificaciones anuales de todos los temas del diseño curricular y corregimos lo que estaba mal escrito.",
    "Matemática y Ciencias Sociales: «Se sistematiza en el pizarrón los números…» pasa a «Se sistematiza en el pizarrón lo trabajado sobre los números…», y ya no se repite un contenido que está incluido en otro.",
    "«De el» y «a el» pasan a «del» y «al» en todo lo sugerido, también en la rúbrica del proyecto. También ante mayúscula: «del Estado», «del Sistema Solar». «El Siglo XX» se escribe «el siglo XX», como pide la RAE.",
    "Lo que editaste no cambia."
  ]},
  {id:"2026-12-19-mejoras156", fecha:"2026-12-19", items:[
    "Conexión con la actualidad: al sugerir una clase, Lapacho busca en el tema una relación con algo que el curso ve hoy en las noticias, las redes o el barrio (ofertas y porcentajes, apuestas en línea, dengue, olas de calor, inteligencia artificial, elecciones, el litio del NOA, la zafra, los años del golpe de 1976, entre más de cuarenta) y la pone al inicio. Pide llevar un titular de esa semana, así la propuesta sigue siendo actual.",
    "El cierre de la clase vuelve a esa pregunta: se responde entre todos con lo aprendido y se compara con lo que se dijo al empezar.",
    "En su época, tienen prioridad el dengue a fin de verano, el monóxido de carbono en invierno, los incendios a fines del invierno, el calor en verano y la zafra de mayo a noviembre.",
    "Matemática: la clase de porcentajes ya no empieza con un problema de proporciones, sino con uno de descuentos.",
    "Si editaste el inicio o el cierre, Lapacho no los toca."
  ]},
  {id:"2026-12-19-mejoras155", fecha:"2026-12-19", items:[
    "Calculadora con unidades, en «Más» › En el aula: cuentas y pasajes como en la carpeta, por ejemplo «90 km/h a m/s», «1500 J a cal», «100 km en 2 horas», «sen(30°)» o «12 % de 250». Acepta coma decimal.",
    "Graficar funciones: hasta tres funciones de x o de t, con ejemplos de MRU, MRUV, caída libre, rectas, parábolas, seno y coseno. El eje vertical se ajusta solo a los valores de la función. Pantalla completa e imagen para imprimir.",
    "Simulaciones de física: caída libre con o sin aire, choques elásticos y plásticos (con la cantidad de movimiento y la energía antes y después) y plano inclinado con ángulo y rozamiento, con la cuenta al lado para comparar.",
    "Tabla periódica: los 118 elementos en castellano, con colores por familia o por estado, buscador y la ficha de cada uno.",
    "Juntar PDFs, en «Más» › Preparar la clase: la planificación, la prueba, su clave y PDF del teléfono en un solo archivo, en el orden que elijas.",
    "Antes de leer el texto de una foto, Lapacho ofrece recortarla y enderezarla para que se lea mejor. «Leer la foto entera» sigue como siempre.",
    "Caen papelitos cuando un equipo gana en los juegos. Si el teléfono pide menos movimiento, no aparecen.",
    "Todo funciona sin conexión y no guarda datos nuevos."
  ]},
  {id:"2026-12-19-mejoras154", fecha:"2026-12-19", items:[
    "Fórmulas bien escritas en la planificación, el banco de preguntas, las prácticas y los juegos: lo que va entre signos $ se ve como fórmula (al escribir $v = \\frac{d}{t}$ aparece la fracción armada). Si una fórmula va sola en su renglón de la secuencia, en Word y en PDF sale como imagen, numerada como figura. «$500 y $300» sigue siendo plata.",
    "Leer un QR con la cámara, en «Más» y en Herramientas: abre ahí mismo las preguntas, planificaciones y prácticas que te pasan por QR. Si el QR lleva otra dirección o un texto, solo te lo muestra para copiarlo.",
    "Gráficos del curso, en Mi curso › Asistencia y Notas: asistencia por clase, promedio de cada evaluación con el porcentaje que aprobó y cuántos estudiantes hay en cada franja de nota. Sin nombres y con la tabla de datos debajo.",
    "Mapa mental, en Herramientas: se arma con una lista con sangrías o con el tema y los contenidos de la planificación abierta. Se proyecta en pantalla completa y se baja como imagen.",
    "El buscador de herramientas entiende errores de tipeo: «abesedario» encuentra el Abecedario y «crusigrama» la sopa de letras.",
    "El orden de las preguntas de la prueba y los momentos del acto de egresados se acomodan arrastrando desde la manija ⠿, o con las flechas.",
    "Todo esto funciona sin conexión y no guarda datos nuevos."
  ]},
  {id:"2026-12-19-mejoras153", fecha:"2026-12-19", items:[
    "Sociología, Economía y Filosofía, tema por tema: cada uno de los 27 temas trae su propia clase, con una situación para empezar tomada de la vida de los estudiantes (las zapatillas que se pusieron de moda en TikTok, un repartidor de aplicación, el dengue en el barrio, las camisetas del Mundial, la billetera virtual, un video falso hecho con inteligencia artificial, la banana vendida como obra de arte), objetivos, actividades, cierre y criterios de evaluación coherentes entre sí.",
    "Cada tema tiene su figura para proyectar o imprimir: árbol de problemas, circuito económico, oferta y demanda, modelos económicos argentinos, contrato social, falacias, teorías del arte y más.",
    "Juegos con las palabras del tema en Herramientas: sopa de letras y crucigrama, bingo y memotest, adiviná la palabra, abecedario del tema y ruleta de temas, con práctica por QR para los estudiantes.",
    "En Mi curso: mapa del aula en Asistencia y pesos de las notas. Además: pedidos a la IA, dificultad de un texto, ruido del aula, carteles, tarjetas A, B, C y D, acto de egresados y versión accesible de la prueba.",
    "Las planificaciones guardadas antes conservan lo que tenían."
  ]},
  {id:"2026-12-13-mejoras152", fecha:"2026-12-13", items:[
    "Comunicación y Taller de Aprendizaje, tema por tema: cada uno de los 18 temas trae su propia clase, con una situación para empezar tomada de la vida de los estudiantes (un rumor de «no hay clases» por WhatsApp, fotos virales de otra época, el algoritmo de las redes, la agenda de una semana complicada, el debate sobre el celular en el aula), objetivos, actividades, cierre y criterios de evaluación coherentes entre sí.",
    "Cada tema tiene su figura para proyectar o imprimir: pirámide invertida de la noticia, guion radial, tipos de plano, plan de comunicación, rutinas de pensamiento, escalera de la retroalimentación, rompecabezas y más.",
    "Los recursos de cada clase son los que la clase realmente usa.",
    "Las planificaciones guardadas antes conservan lo que tenían."
  ]},
  {id:"2026-12-13-mejoras151", fecha:"2026-12-13", items:[
    "Informática y Psicología, tema por tema: cada uno de los 18 temas trae su propia clase, con una situación para empezar que conecta con la vida de los estudiantes (una estafa por WhatsApp, un chatbot que se equivoca, un test de personalidad de redes, una escena de «Intensamente 2»), objetivos, actividades, cierre y criterios de evaluación coherentes entre sí.",
    "Cada tema de Informática y Psicología tiene su figura para proyectar o imprimir: diagrama de flujo con su programa en Python, base de datos, camino de un mensaje por internet, efecto Stroop, experimento de Asch y más.",
    "Informática suma los NAP de Educación Digital, Programación y Robótica (Res. CFE 343/18), en síntesis, y sugiere los que corresponden a cada tema.",
    "Los recursos de cada clase son los que la clase realmente usa.",
    "Las planificaciones guardadas antes conservan lo que tenían."
  ]},
  {id:"2026-12-13-mejoras150", fecha:"2026-12-13", items:[
    "En Educación Física, cada uno de los 21 temas trae su propia clase: una situación para empezar en ronda (el calor del verano tucumano, Simone Biles en París 2024, el VAR, la subida al cerro San Javier, los Juegos Evita, las rutinas de las redes), una entrada en calor pensada para el tema, actividades, cierre, criterios y recursos.",
    "Los temas «Cooperación y trabajo en equipo» y «Acondicionamiento físico», que no sugerían NAP, ahora los tienen.",
    "18 figuras nuevas para Educación Física: esquema corporal, capacidades, juego cooperativo, cuidados con calor, rol adelante, habilidades, elementos del deporte, ataque y defensa, frecuencia cardíaca y zonas de esfuerzo, partes de la sesión, salida a la naturaleza, plan de entrenamiento, juego limpio, fixture, vida activa, salud integral y jornada recreativa.",
    "Las planificaciones que ya tenías guardadas conservan lo que tenían."]},
  {id:"2026-12-13-mejoras149", fecha:"2026-12-13", items:[
    "En Educación Tecnológica, cada uno de los 12 temas trae su propia clase a partir de un caso: la zafra en un ingenio, la industria del limón, la heladera, el lavarropas, el litio de la Puna, el cajón de celulares viejos o la huerta de la escuela que se seca en vacaciones.",
    "En Educación Artística, los 21 temas tienen clase propia con una obra o una situación para empezar: un mural del barrio, las urnas santamarianas, una chacarera, la Libertad de Lola Mora, la «Manifestación» de Berni, los menhires de Tafí del Valle, un video vertical o una imagen hecha con inteligencia artificial.",
    "Artística de 1.º a 3.º año ya sugiere NAP: se cargaron los del Ciclo Básico por lenguaje (artes visuales, música, teatro, danza y audiovisual).",
    "26 figuras nuevas: 11 de Tecnología (procesos, control, comunicación, ciclo de vida, residuos electrónicos, diagrama de Gantt) y 15 de Artística (lenguaje visual, círculo cromático, planos y ángulos, cualidades del sonido, estructura dramática, análisis crítico, circuito del arte).",
    "Las planificaciones que ya tenías guardadas conservan lo que tenían."]},
  {id:"2026-12-13-mejoras148", fecha:"2026-12-13", items:[
    "En Inglés, cada uno de los 22 temas trae su propia clase: un texto breve para empezar (un mensaje de intercambio, un cartel de mascota perdida, el resumen musical del año, el Mundial 2026, un correo mal escrito para una búsqueda laboral), objetivos, actividades, cierre y criterios del tema.",
    "Inglés ya sugiere NAP: se cargaron los de Lenguas Extranjeras (Res. CFE 181/12) por ejes: comprensión oral, lectura, producción oral, escritura, reflexión sobre la lengua y reflexión intercultural.",
    "16 figuras nuevas para Inglés: saludos formales e informales, el verbo to be, adverbios de frecuencia, pasado simple y continuo, futuro, verbos modales, estrategias de lectura y de escucha, párrafo argumentativo, presentación oral y correo formal.",
    "Las planificaciones que ya tenías guardadas conservan lo que tenían."]},
  {id:"2026-12-13-mejoras147", fecha:"2026-12-13", items:[
    "Documentos con diseño propio: en el PDF, el Word y la vista previa, los títulos de cada parte van en el color de tu planificación (verde, azul o bordó, el que elegís en «Aspecto»), una línea del mismo color separa el encabezado de los datos y las tablas llevan el encabezado en un tono suave. Se ven más prolijos al imprimir y al entregarlos.",
    "«Recursos» de la planificación de clase sale de lo que hacés en la clase: el artículo de la Constitución que se lee, el recibo de sueldo, el mapa, la línea de tiempo, la simulación, la fuente del inicio o la figura del tema. Los recursos genéricos que la clase no usa ya no aparecen.",
    "Las planificaciones que ya tenías guardadas conservan sus recursos."]},
  {id:"2026-12-13-mejoras146", fecha:"2026-12-13", items:[
    "En Formación Ética y Ciudadana, cada uno de los 22 temas trae su propia clase: una situación cercana o un artículo para empezar (el voto a los 16, un mensaje que divide al curso, el artículo 1 de la Constitución, el 14 bis, una foto falsa que circula por los grupos, un comedor de barrio que se volvió asociación civil, entre otras), objetivos, actividades, cierre y un criterio de evaluación del tema. Antes todos empezaban con «Se presenta una situación o noticia vinculada con…».",
    "Varias clases de Ética piden buscar el dato más reciente (el último informe del INDEC, el padrón de la última elección) para trabajar con la actualidad.",
    "Ética de 7.º a 9.º ya tiene NAP: se suman los del Ciclo Básico, resumidos como en las otras áreas. De 10.º a 12.º los NAP se eligen tema por tema.",
    "Figuras nuevas de Ética: tipos de normas, identidad, derechos humanos, formas de participación, protección integral de la niñez, mediación, prejuicio y discriminación, garantías constitucionales, la Constitución y sus reformas, árbol de problemas, lectura crítica de medios, proyecto de vida, trabajo registrado y organizaciones sociales.",
    "Las figuras y fórmulas de Física ya no aparecen en otras materias: «Trabajo, derechos y ciudadanía» (Ética) y «Trabajo, consumo y estilos de vida» (Sociología) traían la energía mecánica, y «Circuitos de circulación del arte» (Artística) y «Agentes económicos y circuito económico» (Economía), el circuito eléctrico y la ley de Ohm.",
    "Correcciones de redacción en todas las materias: «la opinión pública», «las uniones químicas» y «la gestión de residuos» (antes «el opinión», «los uniones» y «el gestión»), y «el Estado, la Constitución» con mayúscula en las materias sociales.",
    "Las planificaciones que ya tenías guardadas conservan lo que traían."
  ]},
  {id:"2026-12-13-mejoras145", fecha:"2026-12-13", items:[
    "En Historia, cada uno de los 22 temas trae su propia clase: una fuente o una situación para empezar (el Acta de la Independencia de 1816, el preámbulo de 1853, el diario de Colón, la Ciudad Sagrada de Quilmes, el traslado de Tucumán desde Ibatín, el cierre de los ingenios en 1966, el alegato del Juicio a las Juntas, entre otras), objetivos, actividades, cierre y un criterio de evaluación del tema. Antes todos los temas empezaban con la misma consigna de «una imagen o un fragmento de fuente».",
    "Los NAP de Historia se eligen tema por tema; por ejemplo, «Argentina en el siglo XIX» ya no sugiere el de industrialización sustitutiva ni «Sociedad feudal» el de parentesco.",
    "Todos los temas de Historia tienen figura: se usan las líneas de tiempo y esquemas que ya estaban, y se suman once nuevas (tiempo histórico y fuentes, primeras sociedades, Atenas y Roma, sociedad feudal, expansión europea, el espacio colonial de Potosí, la doble revolución, democracias y dictaduras, imperialismo, Guerra Fría y memoria, verdad y justicia).",
    "Corrección: en temas como «Modelo agroexportador e inmigración» el texto decía «el modelo agroexportador e la inmigración»; ahora dice «y la inmigración».",
    "Las planificaciones que ya tenías guardadas conservan lo que traían."
  ]},
  {id:"2026-12-13-mejoras144", fecha:"2026-12-13", items:[
    "En Lengua y Literatura, cada uno de los 21 temas trae su propia clase: un fragmento escrito para empezar (una leyenda del lugar, dos textos sobre el lapacho, una carta de lector por el colectivo, dos titulares de un mismo hecho, entre otros), objetivos, actividades, cierre y un criterio de evaluación del tema. Antes once temas empezaban con la misma presentación del texto y todos repetían las mismas actividades.",
    "Los NAP de Lengua se eligen tema por tema; por ejemplo, «Análisis crítico de textos literarios» ya no sugiere el de escucha crítica.",
    "Figuras nuevas de Lengua: oral y escrito, texto literario y no literario, proceso de escritura, reglas de tildación, géneros, la noticia, la oración simple, el narrador, la estructura argumentativa, la nota formal, la oración compuesta, el tiempo del relato, la cohesión, movimientos latinoamericanos, el informe, el debate, la obra en su contexto y dos titulares de un mismo hecho.",
    "«Reflexión sobre la lengua» ya no trae la figura ni las fórmulas de la reflexión de la luz.",
    "Las planificaciones que ya tenías guardadas conservan lo que traían."
  ]},
  {id:"2026-12-13-mejoras143", fecha:"2026-12-13", items:[
    "En Geografía, cada tema empieza con su propia situación: la plaza Independencia, los cardones y las yungas, el puente de La Quiaca, el dique El Cadillal, el ingenio en plena zafra, el embalse de Río Hondo, la avenida Mate de Luna en hora pico y el mapa del colectivo en el celular, entre otras. Antes seis temas empezaban con el río crecido y otros catorce con un texto genérico.",
    "Después de la situación de inicio se mira un mapa o un esquema para ubicarla, en lugar de una fuente de época.",
    "Figuras nuevas de Geografía: perfil de Tucumán de oeste a este, circuito productivo del azúcar, pirámides de población, transición demográfica, riesgo y vulnerabilidad, escalas geográficas, capas de un SIG, el Gran San Miguel de Tucumán y el recorrido del limón. «Circuitos productivos regionales» ya no trae el circuito eléctrico de Física.",
    "Fórmulas de Geografía, como imagen: densidad de población, tasas de natalidad y de crecimiento natural, riesgo y escala numérica. Los NAP se eligen tema por tema; «Cartografía digital» ya no sugiere el de escritura de textos.",
    "En todas las materias, los temas con una parte que ya trae artículo se escriben bien: «Tucumán y el NOA», y no «Tucumán y el el NOA».",
    "Las planificaciones que ya tenías guardadas conservan lo que traían."
  ]},
  {id:"2026-12-12-mejoras142", fecha:"2026-12-12", items:[
    "En Química, cada tema tiene ahora su propia situación de inicio: el trapiche del ingenio quedó para «Métodos de separación de fases» y los otros temas ya no lo repiten. «Soluciones» empieza con el suero casero (2.º) o con la etiqueta de la lavandina (4.º), y «Sistemas dispersos» con la luz de una linterna en tres vasos.",
    "Preguntas nuevas para anticipar en Química: los colores de los fuegos artificiales, la pastilla efervescente en la balanza, el reactivo que se acaba primero, el alcohol que se seca antes que el agua y el antiácido; y el litio de los salares del Noroeste para las propiedades periódicas.",
    "Los NAP de Química se eligen tema por tema: «Equilibrio químico y velocidad de reacción» sugiere el de equilibrio, y «Soluciones y sistemas dispersos» y «Procesos endotérmicos y exotérmicos» ya no quedan sin NAP.",
    "Figuras nuevas de Química: de la caña al bioetanol, la vinaza y el oxígeno del río, solución, coloide y suspensión, y propiedades periódicas. Fórmulas nuevas, como imagen: densidad, número másico, conservación de la masa, combustión del metano, molaridad, dilución, neutralización, pH y pOH, respiración celular, fermentación alcohólica y partes por millón.",
    "Las planificaciones que ya tenías guardadas conservan lo que traían."
  ]},
  {id:"2026-12-12-mejoras141", fecha:"2026-12-12", items:[
    "En Matemática, el problema de entrada, la figura, las fórmulas y los NAP ahora coinciden con el tema. «Trigonometría» ya no empieza con las empanadas sino con la altura del mástil, y «Teorema de Pitágoras» sugiere el NAP de la relación pitagórica y no el de Tales.",
    "Problemas de entrada nuevos: el mástil del patio, la vuelta al mundo, la diagonal del cuadrado, la pileta del club, los abanderados del acto, el colectivo que sale de la terminal, el plazo fijo, las notas con el mismo promedio y las horas de sueño.",
    "Figuras nuevas de Matemática: recta numérica, √2 en la recta, perímetro y área, la ecuación como balanza, inecuación, proporcionalidad directa e inversa, sistema de ecuaciones, suma de dos dados, dispersión, correlación, exponencial y logaritmo, polinomio, función seno, sucesiones, derivada e interés simple y compuesto. Todos los temas de Matemática tienen ahora figura.",
    "Fórmulas nuevas, como imagen: áreas, ecuación de primer grado, proporcionalidad, Laplace, permutaciones, desvío estándar, exponencial y logaritmo, sucesiones, pendiente de la secante, interés simple y compuesto, vértice de la parábola, coseno y tangente.",
    "Las planificaciones que ya tenías guardadas conservan lo que traían."
  ]},
  {id:"2026-12-12-mejoras140", fecha:"2026-12-12", items:[
    "En el celular, las etiquetas, las ayudas y las opciones tienen letra de 16 px, y los botones y enlaces miden al menos 44 px para tocarlos bien con el dedo.",
    "El campo que estás completando ahora se marca con un contorno bien visible.",
    "Si elegís Física con el tema «Leyes de Newton» (el del ejemplo), la planificación también se guarda en «Mis planificaciones».",
    "Cuando mirás otro documento (el libreto para repasar, la ficha, los instrumentos…) aparece el botón «Volver a la planificación», y Lapacho ya no abre con el libreto como vista."
  ]},
  {id:"2026-12-12-mejoras139", fecha:"2026-12-12", items:[
    "En Biología, la situación de inicio, la pregunta para anticipar, la figura y los NAP ahora coinciden con el tema. «La Tierra, su historia y dinámica» y «Ecosistemas y dinámica de poblaciones» ya no traen la figura de Newton, y «Salud y ambiente» ya no empieza con el río crecido sino con el dengue y los criaderos del mosquito.",
    "Situaciones nuevas de Tucumán para empezar las clases de Biología: las capas de roca de la quebrada de los Sosa, la selva de yungas del cerro San Javier, la compostera de la huerta escolar, el vacunatorio y el centro de salud del barrio.",
    "Figuras nuevas de Biología: la Tierra por dentro, funciones vitales, los cinco reinos, selección natural, ciclo del mosquito del dengue, crecimiento de una población, nutrición humana, cuadro de Punnett, respuesta a las vacunas, insulina hecha por bacterias y reproducción sexual. Fórmulas nuevas: densidad y variación de una población y probabilidad de un genotipo.",
    "Las planificaciones que ya tenías guardadas conservan lo que traían."
  ]},
  {id:"2026-12-12-mejoras138", fecha:"2026-12-12", items:[
    "Nuevo botón «Buscar imágenes» junto al tema de la clase: busca fotos y esquemas de uso libre en Wikimedia Commons y Openverse, te deja elegir una o varias y las suma a la planificación.",
    "Cada imagen trae su autor, su licencia y su fuente en el epígrafe, y se ve, se imprime y se exporta con la planificación (PDF y Word) aunque después no tengas internet.",
    "La búsqueda necesita conexión; si no hay, Lapacho te avisa y todo lo demás sigue funcionando igual."
  ]},
  {id:"2026-12-12-mejoras137", fecha:"2026-12-12", items:[
    "En Física, los temas que no tenían figura ahora la tienen: gases, máquinas térmicas, relatividad (reloj de luz) y mediciones (lectura, apreciación e incerteza). Fórmulas nuevas: leyes de los gases, rendimiento, dilatación del tiempo, error relativo y las componentes del peso en un plano inclinado.",
    "En Química, la situación de inicio, la pregunta para anticipar, la figura y los NAP coinciden con el tema: «Soluciones» ya no empieza con las chimeneas del ingenio y «Uniones químicas y fuerzas intermoleculares» ya no trae la figura de Newton.",
    "Situaciones de Tucumán para Química: el trapiche y los tachos del ingenio, la vinaza en el río, el bioetanol de caña y el limón. Cinco figuras nuevas: compuestos del carbono, pila de zinc y cobre, reacciones exotérmicas y endotérmicas, equilibrio químico y biomoléculas.",
    "Cuatro preguntas de Biología (circulación, biodiversidad, sistema nervioso y vacunas) aparecían en Química y no en Biología; ahora están donde corresponde."
  ]},
  {id:"2026-12-12-mejoras136", fecha:"2026-12-12", items:[
    "En Física, la figura que se suma sola, las fórmulas, la situación de inicio, la simulación y los NAP coinciden con el tema: «Electromagnetismo» ya no trae el péndulo, «Fisión y fusión nuclear» ya no trae la helada y «Refracción de la luz» ya no sugiere fracciones.",
    "Once figuras nuevas de Física: presión hidrostática, prensa hidráulica, movimiento circular, dilatación, gravitación, choques, fisión y fusión, radiactividad, efecto invernadero, efecto fotoeléctrico e inducción.",
    "Fórmulas nuevas o corregidas: alcance y altura del tiro oblicuo, ley de la reflexión, distancia que recorre el sonido, Pascal, movimiento circular, dilatación, gravitación, cantidad de movimiento, E = m · c², energía del fotón y transformador.",
    "Preguntas para empezar la clase en temas que no tenían: palancas, mediciones, tiro oblicuo, plano inclinado, gases, escalas de temperatura, radiactividad, relatividad, efecto invernadero y otros.",
    "Las planificaciones que ya tenías guardadas no cambian mientras no les cambies el tema, el espacio o el año."
  ]},
  {id:"2026-12-12-mejoras135", fecha:"2026-12-12", items:[
    "En el celular, la barra de arriba y la de abajo pasan a verde pizarrón, para que Lapacho se reconozca de un vistazo.",
    "En Hoy, los avisos se leen como una lista: una línea por aviso, sin subrayados, con una flecha para abrir cada uno.",
    "La cuenta de días de clase usa el verde de Lapacho, y en la compu queda alineada con la fecha.",
    "En Pendientes, el estado del guardado se explica en palabras simples."
  ]},
  {id:"2026-12-12-mejoras134", fecha:"2026-12-12", items:[
    "Mi curso › Gráficos vuelve a abrirse al tocarla.",
    "En Notas, «estudiantes con evaluaciones sin nota» se actualiza apenas cargás cada nota.",
    "Si recuperás una copia en otro celular, Planificar abre tu última planificación en lugar del ejemplo."
  ]},
  {id:"2026-12-12-mejoras133", fecha:"2026-12-12", items:[
    "En el celular, la asistencia ocupa una fila por estudiante: el nombre y al lado P, A, T y R. La lista entra en la mitad de pantallas.",
    "En Hoy, cada curso tiene un solo aviso cuando cierra un trimestre: primero las notas que faltan y, cuando están, la planilla para preceptoría.",
    "«Tu carrera» y «Más» tienen el mismo encabezado con ícono que Mi curso."
  ]},
  {id:"2026-12-10-mejoras132", fecha:"2026-12-10", items:[
    "Saberes del diseño: Lapacho compara palabras enteras, así «Sistema digestivo» ya no marca «Ecosistemas» ni «Ríos de Tucumán» marca «territorios». El nombre del espacio («químicos» en Química) no cuenta para elegir.",
    "En la primera visita ya no dice «Guardado» antes de que escribas algo.",
    "En Hoy, la cuenta dice «Quedan 7 días de clase hasta el…», y el recordatorio del cierre del año ya no la repite."
  ]},
  {id:"2026-12-09-mejoras131", fecha:"2026-12-09", items:[
    "La app instalada abre más rápido: las herramientas de PDF se descargan aparte, una sola vez y en segundo plano. La primera vez, la pantalla de carga explica por qué tarda.",
    "Saberes del diseño: si el tema es de otro año (por ejemplo, «Revolución de Mayo» en 3.º), Lapacho ya no marca saberes parecidos de este año y te avisa en qué año está.",
    "Arriba dice dónde se guarda lo que hacés (en este celular, o también en Drive si lo conectaste), y el recordatorio de copia de seguridad tiene en cuenta Drive.",
    "En el celular, Planificar abre de a una sección.",
    "Hay menos botones repetidos en Inicio."
  ]},
  {id:"2026-12-09-aspecto", fecha:"2026-12-09", items:[
    "Lapacho tiene letra propia (Asap, diseñada en Buenos Aires) que se ve igual en cualquier celular, incluso sin conexión.",
    "Colores más sobrios: fondo gris claro, tarjetas planas e íconos de un solo color. El rosa del lapacho marca solo la fecha de hoy.",
    "Si elegiste otro estilo de vista en Ajustes, se ve igual que antes."
  ]},
  {id:"2026-12-09-pantallas", fecha:"2026-12-09", items:[
    "En el celular, Mi curso, Carrera y Más se abren como pantallas: la barra de abajo queda siempre visible y pasás de una a otra con un toque.",
    "Más tiene los grupos ordenados: «Clase sin voz» está en «En el aula», «Clases dadas y perdidas» y «Cierre del año» en «Gestión y convivencia», y los colectivos en «Viajes y colectivos» (antes estaban en Carrera)."
  ]},
  {id:"2026-12-09-ejemplo", fecha:"2026-12-09", items:[
    "Mientras ves el ejemplo de Física, «Creá tu primer curso» empieza vacío (sin «8.º A» ni Física), y la feria de ciencias y el laboratorio ya no copian el curso ni el tema del ejemplo."
  ]},
  {id:"2026-12-09-aviso", fecha:"2026-12-09", items:[
    "Al armar una planificación, el aviso es más corto, aparece con la marca de listo y ya no tapa el documento. Tocá cada dato de «Falta completar» para ir directo a ese campo."
  ]},
  {id:"2026-12-07-seg3", fecha:"2026-12-07", items:[
    "Seguimiento: señales nuevas de evaluaciones sin nota y de faltas en aumento; la ficha del estudiante muestra sus fortalezas y lo que le falta rendir, y arma un Plan de acompañamiento en Word.",
    "Mi curso › Esta semana: «Mapa del curso» ubica a cada estudiante según asistencia y promedio; tocar un punto abre su ficha."
  ]},
  {id:"2026-12-06-coh", fecha:"2026-12-06", items:[
    "Revisión de coherencia: controla que el curso coincida con el año, que la fecha no caiga en feriado o receso y que ese día tengas clase con ese curso según tu horario (y que el bloque dure lo mismo que la clase). También mira los tiempos de cada momento, si el cierre vuelve a la pregunta del inicio y si el tema ya figura en el libro de temas.",
    "Al descargar cualquier documento, el aviso dice qué datos quedaron para completar."
  ]},
  {id:"2026-12-06-docs3", fecha:"2026-12-06", items:[
    "Actas y salidas con tres firmas o más: todas las firmas quedan juntas en la misma hoja. Trámites, guías y listas sin firmas: la última hoja ya no queda con una sola línea.",
    "Notas a la dirección (elevación, pedido de licencia, notas de entregas): el «De» y la firma salen con tu nombre si está cargado en Mi curso."
  ]},
  {id:"2026-12-06-docs", fecha:"2026-12-06", items:[
    "PDF: las tablas cortas no se cortan entre páginas y las firmas ya no quedan solas en la última hoja.",
    "Cartas y notas: el lugar de la fecha se completa con la localidad de tus cursos o de tu inscripción en la Junta. El currículum suma un perfil con tus datos y ordena la experiencia de la más reciente a la más antigua."
  ]},
  {id:"2026-12-05-docs", fecha:"2026-12-05", items:[
    "Todos los documentos: si la escuela, el docente o la firma del docente están cargados en la planificación o en Mi curso, ya no quedan en «[Completar]».",
    "Word: las tablas cortas no se cortan entre dos páginas y las firmas ya no quedan solas en una hoja. El registro de clases dadas suma el cumplimiento y las fechas sin registro, y el legajo en Word abre con un resumen."
  ]},
  {id:"2026-12-05-leg", fecha:"2026-12-05", items:[
    "Mi legajo abre en «Resumen»: horas cátedra activas, escuelas, antigüedad docente aproximada, capacitaciones, licencias del año, constancias pendientes, próximas fechas y tu semana con todas las escuelas (avisa superposiciones de horario).",
    "Cada fila del legajo ahora se puede editar, y «Cargos y horario semanal» arma un Word para completar la declaración jurada de cargos."
  ]},
  {id:"2026-12-05-seg2", fecha:"2026-12-05", items:[
    "Ficha del estudiante: el gráfico compara cada nota con el promedio del curso, los acuerdos pendientes se marcan como revisados ahí mismo y se puede anotar en conducta sin salir de la ficha.",
    "Mi curso › Esta semana: «Informe de seguimiento (Word)» para la reunión con preceptoría o el equipo de orientación (señales de riesgo, faltas seguidas, acuerdos y acciones). «Tu día» avisa cuando alguien acumula faltas seguidas sin una intervención registrada."
  ]},
  {id:"2026-12-05-seg", fecha:"2026-12-05", items:[
    "Mi curso: «Ficha del estudiante» reúne todo de cada estudiante en una pantalla (asistencia, notas con su gráfico, situación, conducta, intervenciones y las últimas seis semanas) con accesos directos para actuar. Se abre desde «Esta semana» y desde las señales de riesgo.",
    "«Esta semana» avisa quién faltó tres clases o más seguidas, y el registro de intervenciones en Word suma la columna «Seguimiento»."
  ]},
  {id:"2026-12-05-docs4", fecha:"2026-12-05", items:[
    "Mi curso: el trabajo de recuperación de Física trae problemas concretos de cada tema (con números enteros) y consignas más claras. La memoria del año suma el balance, el rendimiento por período y los temas del año."
  ]},
  {id:"2026-12-05-fix", fecha:"2026-12-05", items:[
    "Arreglo: con la versión 116, las funciones de Mi curso que usan las planificaciones vinculadas (programa, agenda, rúbricas, modo aula) podían fallar. Ya funcionan como antes."
  ]},
  {id:"2026-12-05-int2", fecha:"2026-12-05", items:[
    "Licencias: «Guía para el suplente» arma un Word con todas las clases que perdés, día por día, con la planificación guardada de cada curso para ese día.",
    "Noticias para docentes: «Agregar al calendario» baja las próximas fechas (cobros, fin de clases) con aviso el día antes, y «Tu día» te las recuerda."
  ]},
  {id:"2026-12-05-int", fecha:"2026-12-05", items:[
    "Preguntas y pruebas: «Problemas de Física con su resolución» suma al banco los problemas del tema, y la clave de corrección de la prueba trae las resoluciones. El libreto de la clase también las incluye.",
    "Planificar avisa cuando el tema no figura en los saberes del año elegido y dice en qué año aparece. En el Inicio, la tarjeta de noticias muestra las próximas fechas."
  ]},
  {id:"2026-12-05-docs3", fecha:"2026-12-05", items:[
    "Todos los documentos (Word, PDF y vista previa): las listas numeradas salen numeradas, las tablas tienen filas alternadas para leerlas mejor y el PDF trae el mismo pie que el Word, con «Página X de Y».",
    "Guía para el suplente más corta (sin el cuadro de coherencia ni el DUA) y clave de corrección de la prueba con las preguntas completas."
  ]},
  {id:"2026-12-05-docs2", fecha:"2026-12-05", items:[
    "Instrumentos de evaluación: «Clave de corrección de la ficha» con la resolución esperada de cada problema de Física.",
    "Ficha de la secuencia: cada clase arranca con su propia situación para anticipar. La rúbrica también evalúa los criterios que salen de los objetivos."
  ]},
  {id:"2026-12-05-docs", fecha:"2026-12-05", items:[
    "Documentos más completos: la pregunta guía coincide con el disparador de la clase, cada objetivo tiene su criterio de evaluación y la ficha de Física trae problemas concretos del tema.",
    "Instrumentos: la rúbrica suma puntos y trae la tabla «Del puntaje a la nota»; nuevo «Registro de observación».",
    "Word más prolijo: pie con el tema y el curso y «Página X de Y», rótulos en negrita y firmas al final (se pueden quitar en «Formato del documento»)."
  ]},
  {id:"2026-12-05-not", fecha:"2026-12-05", items:[
    "Nueva sección «Noticias para docentes» (Tu carrera y en el Inicio): acuerdos gremiales, fechas de cobro, calendario escolar y normas, cada una con una descripción breve y un ícono para abrir la fuente. Arriba, las próximas fechas. Se actualizan solas cuando hay internet."
  ]},
  {id:"2026-12-05-cont", fecha:"2026-12-05", items:[
    "Lapacho cuenta, sin datos personales, cuántos dispositivos la usan: un aviso la primera vez que se abre en un celular o computadora y una visita por día. No pide permisos, no usa cookies y no envía nada de lo que escribís. Se puede apagar en Ayuda › «¿Lapacho cuenta cuántas personas la usan?»."
  ]},
  {id:"2026-12-05-doc", fecha:"2026-12-05", items:[
    "Planificaciones más completas: pregunta guía en la clase y la secuencia, y en Evaluación la devolución (qué está logrado, qué falta y qué sigue) y la actividad de reajuste que pide el Diseño Curricular.",
    "Cuadro nuevo «Coherencia entre objetivos, actividades y evaluación»: cada objetivo con su nivel, dónde se trabaja y con qué se evalúa. Si un objetivo no tiene actividad o evidencia, lo marca para que lo completes.",
    "Planificación anual: estrategias de enseñanza, seminarios temáticos intensivos por trimestre, acuerdos de calificación (al menos tres notas y una integradora, Res. 1224/5) y criterios comunicados en el Taller Inicial.",
    "Proyecto: «Elementos del proyecto», los siete elementos del ABP con lo que dice tu planificación. Instrumentos: grilla de devolución por criterio. Si una actividad usa el celular, Recursos aclara que va según el acuerdo de convivencia (Ley 9.852)."
  ]},
  {id:"2026-12-05-esc", fecha:"2026-12-05", items:[
    "Escuelas: están todas las de Tucumán (las 2.051 del Padrón Oficial de septiembre de 2026), de todos los niveles y modalidades, estatales y privadas. Antes había solo secundarias.",
    "Cada escuela dice qué niveles tiene y qué Junta de Clasificación la cubre, y tiene botones para verla en Google Maps y saber cómo llegar. La ubicación es exacta en 3 de cada 4; en las demás, Google Maps la busca por el nombre.",
    "Trámites docentes: pestaña «Escuelas» con buscador por nombre, número, CUE o localidad y filtros por nivel, gestión y departamento.",
    "«Juntas y gremios»: las cuatro Juntas con sus nombres anteriores (por si buscaste una por el nombre viejo), la Junta de Disciplina, qué Junta te toca según dónde das clase, los gremios docentes y la tabla de zonas."
  ]},
  {id:"2026-12-05-lin", fecha:"2026-12-05", items:[
    "Líneas de colectivo: hay tres líneas rurales nuevas (Línea 369, Escaba Bus y Vip Bus), El Tigre ahora figura como Tecno Vigil y los ramales de Aguaray y El Carril pasaron a TRADIO. Se actualizaron km, paradas, barrios y horarios de todos los ramales, y las interurbanas y rurales ahora traen el recorrido por calles."
  ]},
  {id:"2026-12-01", fecha:"2026-12-01", items:[
    "Mi curso tiene una pestaña nueva, «Clases»: cuenta las clases previstas según tu horario, las que diste, las que se perdieron (con el motivo) y las que quedaron sin registro, con las horas reloj y lo que falta hasta el cierre. También está en «Más herramientas › Clases dadas y perdidas».",
    "El libreto de la clase suma frases para pasar del inicio al desarrollo y del desarrollo al cierre.",
    "En el plan de descanso, cada salida tiene su «Nota de pedido» lista para firmar.",
    "Normativa: el Consejo Federal aprobó el calendario 2027 (Res. CFE 529/26: 190 días o 900 horas reloj en secundaria) y un marco nuevo de Educación Especial (Res. CFE 530/26: desde la serie 2028 los títulos dejan de decir «con PPI»). Están en los criterios, en el PPI y en «Cierre del año».",
    "Calendario: se sumó el feriado nacional del 9 de noviembre (Decreto 1103/2026). El calendario escolar 2027 de Tucumán y los días no laborables con fines turísticos de 2027 todavía no se publicaron."
  ]},
  {id:"2026-11-29-cap", fecha:"2026-11-29", items:[
    "Capacitaciones: se sumaron tres propuestas de la UNT con puntaje: un curso de Matemática con IA (Extensión), «Población, territorio y ambiente» y el Congreso de Profesores de Francés (Filosofía y Letras). Las dos últimas ya cerraron la inscripción y quedan como referencia para próximas cohortes."
  ]},
  {id:"2026-11-28s", fecha:"2026-11-28", items:[
    "Imágenes: el tipo se elige con seis tarjetas que muestran cómo queda cada uno con tu tema (esquema, ilustración, mapa, línea, infografía y lámina), con una línea de para qué sirve.",
    "Las tarjetas avisan cuál conviene para el momento de la clase, cuándo el tema tiene escena propia y cuándo la línea de tiempo viene con fechas. Se actualizan solas al cambiar el tema o los contenidos.",
    "App instalada: al abrirla busca si hay una versión nueva y ofrece «Actualizar», aunque el celular haya mostrado la copia guardada."
  ]},
  {id:"2026-11-28r", fecha:"2026-11-28", items:[
    "Historia: 7 escenas nuevas con su tema completo: Roma (Senado, legión y Coliseo), la llegada de los europeos a América (1492), la Revolución Rusa (1917), el imperialismo y el reparto de África, la Campaña del Desierto (1879), el cierre de los ingenios de Tucumán (1966) y el acto escolar para las efemérides.",
    "Cada una trae esquema, mapa, datos, ideas, error frecuente, fuente para analizar y línea de tiempo, y personajes de época: senadores, legionarios, conquistadores, frailes, pueblos originarios, marineros, soldados de 1879 y chicos con guardapolvo y escarapela."
  ]},
  {id:"2026-11-28q", fecha:"2026-11-28", items:[
    "Historia: escena nueva para los totalitarismos (nazismo y fascismo): propaganda y culto al líder, masas uniformadas, comercios atacados y quema de libros, con el Holocausto en el rótulo. Trae su esquema, mapa, datos, error frecuente, fuente para analizar y línea de tiempo.",
    "Nazismo, fascismo, Hitler, Mussolini, estalinismo, Holocausto, Shoá, antisemitismo y entreguerras ya encuentran su escena. «Período de entreguerras» ya no muestra una hamaca.",
    "En Historia, cuando un tema todavía no tiene escena propia, la situación de entrada habla del tema con fuentes de la época (ya no de «algo que pasó en el barrio»)."
  ]},
  {id:"2026-11-28p", fecha:"2026-11-28", items:[
    "Historia: las escenas muestran gente con ropa de cada época (vecinos de 1810, ciudadanos de Atenas, campesinos medievales, mitayos, inmigrantes, gauchos, votantes de 1916, obreros, estudiantes y soldados).",
    "Escenas rehechas para que coincidan con la situación: asamblea en la colina Pnyx, feudo con tributos, Potosí y las mulas de Tucumán, puerto y aduana entre unitarios y federales, cuarto oscuro con sobre y padrón, fila ante la olla popular, «patas en la fuente» y trincheras, tanques y aviones en las guerras mundiales.",
    "Los rótulos de Historia ya no se pisan con el sol, las nubes ni los dibujos."
  ]},
  {id:"2026-11-28o", fecha:"2026-11-28", items:[
    "Física: 8 escenas nuevas (MRUV, tiro horizontal, espejos, circuitos en serie y en paralelo, inducción, potencia, conducción, convección y radiación, y acción y reacción).",
    "Historia: 6 escenas nuevas (Revolución Francesa, Éxodo Jujeño, Batalla de Tucumán, Cruce de los Andes, ferrocarril y modelo agroexportador, y guerras mundiales). Ya son 106 escenas.",
    "Cada tema de Física e Historia trae un error frecuente y un ejemplo resuelto o una fuente para analizar, que la lámina usa de entrada.",
    "Línea de tiempo con fechas para cada tema: historia de la ciencia en Física y hechos clave en Historia. Al pasar de «pasos» a «fechas», se completa sola."
  ]},
  {id:"2026-11-28n", fecha:"2026-11-28", items:[
    "Física: 8 escenas nuevas. Sistemas de referencia, transformaciones de la energía, presión en los líquidos, máquinas térmicas, modelos atómicos, fisión nuclear, relatividad y matriz energética argentina.",
    "Historia: 16 escenas nuevas. Fuentes históricas, primeras sociedades, Atenas, el feudo, Potosí y la mita, Revolución Industrial, unitarios y federales, Constitución de 1853, Ley Sáenz Peña, crisis de 1930, 17 de octubre, Cordobazo, Guerra Fría, Memoria, verdad y justicia, Malvinas y el regreso de la democracia en 1983.",
    "Ahora hay 92 escenas, cada una con su esquema, mapa conceptual, pasos, infografía y lámina.",
    "Correcciones: «termodinámica» ya no lleva a la escena de fuerzas, «fusión nuclear» ya no lleva a los cambios de estado y «económico» ya no lleva al trueno."
  ]},
  {id:"2026-11-28m", fecha:"2026-11-28", items:[
    "Esquema: cuadro sinóptico con llaves y cuadro de doble entrada (tabla con encabezado).",
    "Mapa conceptual: opción de un color por nivel.",
    "Línea de tiempo y secuencia: orientación vertical, cómoda para el celular o una hoja A4.",
    "Infografía: pictograma («7 de cada 10») con íconos.",
    "Lámina: recuadro de «error frecuente» para trabajar las ideas previas.",
    "Galería: «Duplicar» una imagen armada en Lapacho, por ejemplo para tener la versión completa y la versión para completar."
  ]},
  {id:"2026-11-28l", fecha:"2026-11-28", items:[
    "Esquema: tres formas nuevas. Clasificación (categorías con ejemplos), semejanzas y diferencias (diagrama de Venn) y pirámide de niveles.",
    "Mapa conceptual: disposición radial, con el concepto principal en el centro.",
    "Línea de tiempo: «a escala» separa los hechos según los años que pasaron, y «períodos» dibuja barras de un año a otro.",
    "Infografía: tarjetas en dos columnas o barras para comparar los datos, con íconos automáticos y cuatro colores.",
    "Lámina: estilos hoja de carpeta y afiche, más un ejemplo resuelto y una pregunta «para pensar».",
    "En los seis tipos: rótulos y flechas propios (arrastrables) y versión en blanco y negro para fotocopiar."
  ]},
  {id:"2026-11-28k", fecha:"2026-11-28", items:[
    "Los rótulos propios se arrastran con el dedo o el mouse, igual que las puntas de las flechas.",
    "Cada rótulo puede ser un rótulo simple, con recuadro, una medida entre dos puntos o una zona resaltada, en cuatro colores y tres tamaños.",
    "«Deshacer» vuelve atrás los últimos cambios de los rótulos.",
    "8 escenas nuevas (68 en total): la calesita (movimiento circular), la lupa, una onda en una soga, el corazón y la circulación, el salto en largo, las partes de la noticia, el sistema solar y los puntos cardinales."
  ]},
  {id:"2026-11-28j", fecha:"2026-11-28", items:[
    "Rótulos y flechas propios en las escenas: tocás el dibujo para ubicar cada rótulo y adónde apunta su flecha (también con las flechas del teclado).",
    "«Cambiar el texto de los rótulos»: adaptás cada rótulo de la escena a tu clase o lo sacás.",
    "Buscador de escenas: escribís una palabra (luz, fracciones, Quilmes) y elegís entre las que coinciden.",
    "«Imágenes para toda la clase»: la situación del inicio, la escena explicada, el esquema, los pasos, el mapa para completar y la lámina, de una vez y con su momento.",
    "10 escenas nuevas (60 en total): refracción, electrostática, polea, presión, digestión, disolución, la ciudad y el campo, la Ciudad Sagrada de Quilmes, fracciones y el agua potable.",
    "El cuadernillo a medida queda guardado con la planificación."
  ]},
  {id:"2026-11-28i", fecha:"2026-11-28", items:[
    "8 escenas nuevas (50 en total): tiro oblicuo, la guitarra y la altura del sonido, colores primarios y secundarios, germinación de una semilla, programar un robot, oferta y demanda en la feria, sismos y un debate en el aula.",
    "«Ver las escenas en miniatura»: todas las escenas dibujadas y agrupadas por área, para elegir de un vistazo.",
    "Cuadernillo a medida: elegís qué imágenes van, en qué orden y con qué título, con índice al principio y la clave al final."
  ]},
  {id:"2026-11-28h", fecha:"2026-11-28", items:[
    "10 escenas nuevas (42 en total): combustión, reacción química con un globo, respiración, inmigración, ingenio azucarero, objetos del aula en inglés, encuesta del curso, perímetro y área de la cancha, paneles solares y cruzar la calle.",
    "La ficha para el curso puede llevar la clave para el docente: la imagen completa, en una hoja aparte.",
    "«Cuadernillo de fichas»: todas las imágenes de la planificación en un solo Word o PDF, una por hoja, con su consigna (los gráficos traen sus preguntas de lectura) y la clave al final."
  ]},
  {id:"2026-11-28g", fecha:"2026-11-28", items:[
    "12 escenas nuevas (32 en total), agrupadas por área: imanes, dilatación, fases de la Luna, estaciones, microscopio, pulso al correr, el Cabildo en 1810, la Casa Histórica en 1816, la elección del centro de estudiantes, reciclaje, ronda de lectura y relieve de Tucumán.",
    "«Versión para completar»: esquemas, mapas conceptuales y líneas de tiempo con espacios en blanco y banco de palabras; en la viñeta, el dibujo sin rótulos y los rótulos para ubicar.",
    "«Otros personajes» cambia a las personas de la escena, y «Ficha para el curso» descarga la imagen con la consigna y renglones para responder, en Word o PDF."
  ]},
  {id:"2026-11-28f", fecha:"2026-11-28", items:[
    "Imágenes a medida de cada situación: 20 escenas dibujadas (tiro vertical, caída libre, MRU, fuerzas, rampa, hamaca, sube y baja, circuito, calor, cambios de estado, trueno, sombras, flotación, montaña rusa, fotosíntesis, ciclo del agua, cadena alimentaria, mezclas, escalera y empanadas) con flechas y rótulos que explican. En el inicio salen sin rótulos, para no dar la respuesta.",
    "Para esos temas, los seis tipos de imagen vienen con el contenido listo: diálogo, situación y pregunta; esquema; mapa con conectores; pasos; infografía y lámina. El editor sugiere el tipo que conviene según el momento de la clase.",
    "Cada imagen armada en Lapacho lleva una descripción para lectores de pantalla, también en Word."
  ]},
  {id:"2026-11-28e", fecha:"2026-11-28", items:[
    "«Imágenes» completa sin conexión y sin IA: elegí el tipo y tocá «Armar la imagen». Esquema o diagrama (proceso, partes, causas y consecuencias, ciclo o comparación), ilustración de una situación (viñeta con personas, objetos, lo que dicen y la pregunta), mapa conceptual con conectores, línea de tiempo o secuencia de pasos, infografía y lámina para el pizarrón con fórmulas.",
    "Se arman con el tema y los contenidos de la planificación y se pueden editar después desde la galería. Con Claude disponible, también se pueden seguir generando con IA."
  ]},
  {id:"2026-11-28d", fecha:"2026-11-28", items:[
    "Las fórmulas salen en Word, PDF y A4 a tamaño de texto, no al ancho de la hoja. En «Imágenes», cada figura tiene «Tamaño en el documento»: automático, chico, mediano o ancho completo.",
    "Cuadros y gráficos: gráfico de sectores (torta) con porcentajes, fuerzas y vectores con la resultante, segunda serie para comparar, barras agrupadas y ajuste por recta, recta por el origen o parábola.",
    "«Preguntas para leer el gráfico» las suma al desarrollo con la respuesta esperada. En Laboratorio, el protocolo trae los ejes para graficar a mano.",
    "Ejercicios con números enteros: lo que se le pide a Claude (actividades, pruebas, secuencias) lleva la regla de usar datos y resultados enteros, sin decimales. Se puede desactivar en Ajustes › Privacidad e IA."
  ]},
  {id:"2026-11-28c", fecha:"2026-11-28", items:[
    "Laboratorio (en «Para la escuela»): arma el protocolo de la práctica, la guía del preinforme y del informe, las normas de seguridad y las rúbricas para corregir, listos en Word o PDF. Trae 12 prácticas de Física, Química y Biología con materiales, procedimiento, tabla de datos, cuestionario y fórmulas como imagen.",
    "Debajo del tema aparece la práctica de laboratorio que le corresponde, y «Agregar a la planificación» suma materiales, desarrollo, cierre, instrumentos, criterios y bibliografía."
  ]},
  {id:"2026-11-28b", fecha:"2026-11-28", items:[
    "Fórmulas como imagen: en «Imágenes», el botón «Fórmula» las escribe con fracciones, potencias, subíndices, raíces y letras griegas, y las guarda como imagen para que en Word y en el PDF se vean sin errores. Debajo del tema, «Fórmulas para este tema» sugiere las de Física, Química y Matemática con qué es cada letra.",
    "Bibliografía en APA: «Ordenar (APA)» saca las repetidas y la ordena alfabéticamente, y en el documento, Word y PDF sale con sangría francesa.",
    "Figuras nuevas para Formación Ética (división de poderes, niveles de gobierno), Educación Tecnológica (sistema entrada-proceso-salida, fuentes de energía) y Educación Física (zonas de frecuencia cardíaca, momentos de la clase)."
  ]},
  {id:"2026-11-28a", fecha:"2026-11-28", items:[
    "Figuras de acuerdo al tema también para Química (sistemas materiales, separación de fases, enlaces, reacción química, pH y tabla periódica), Biología (célula, fotosíntesis, cadena trófica y niveles de organización), Matemática (fracciones, Pitágoras, función lineal y cuadrática, ángulos, trigonometría y estadística) y Geografía (ciclo del agua, coordenadas, capas de la Tierra, estaciones y atmósfera)."
  ]},
  {id:"2026-11-22k", fecha:"2026-11-22", items:[
    "Si cambiás el tema de una planificación, Lapacho saca las figuras y el mapa conceptual que había dibujado para el tema anterior (con «Deshacer» por si las querías). Tus fotos, cuadros y gráficos no se tocan."
  ]},
  {id:"2026-11-22j", fecha:"2026-11-22", items:[
    "Los libros de Historia y su enseñanza ya están en tu carpeta «Libros» de Drive: cada ficha tiene «Abrir en Drive», también en «Para leer más» de las fichas de Historia."
  ]},
  {id:"2026-11-22i", fecha:"2026-11-22", items:[
    "Para citar tus libros: en cada idea de la Biblioteca, «Copiar cita» (con autor, año y página, más la referencia en APA 7) y «A la fundamentación», que la suma citada y agrega el libro a la bibliografía.",
    "Esquemas propios a partir de tus libros (Ausubel, Vygotsky, Driver, Kuhn, Bunge, Wagensberg, Funes y la cronología de Hewitt): se suman a la planificación o se descargan como imagen con la nota de procedencia. Están en la pestaña «Esquemas para citar».",
    "Fichas más completas de Hewitt, Vygotsky, Ausubel, Wagensberg y el libro de Kapelusz (Fisicoquímica. Nuevos desafíos), y dos libros nuevos: Funes sobre historia reciente y Guralnik y otros sobre efemérides, con su ficha de tema y el calendario de actos."
  ]},
  {id:"2026-11-22h", fecha:"2026-11-22", items:[
    "Historia: tus seis libros de Historia ya están en la Biblioteca, con su mirada y cómo citarlos (Ministerio de Educación, Aique, Kapelusz, Eggers-Brass, Santillana y el libro de Bravo sobre el cierre de ingenios en Tucumán).",
    "Fichas de Historia por tema, de los pueblos originarios a la Argentina reciente, con un apartado para el Tucumán azucarero: síntesis con libro y página, conceptos, fechas, preguntas y actividades con fuentes. Aparecen debajo del tema y en la Biblioteca, pestaña «Historia».",
    "Líneas de tiempo y esquemas propios para cada tema de Historia, como las figuras de Física. «Usar en la planificación» suma de una vez la bibliografía, las preguntas y la línea de tiempo."
  ]},
  {id:"2026-11-22g", fecha:"2026-11-22", items:[
    "Figuras de acuerdo al tema: cuando escribís el tema, debajo aparecen figuras didácticas de Lapacho que corresponden (fuerzas, MRU y MRUV, caída libre, tiro oblicuo, energía, palanca, Arquímedes, calor, temperatura, estados de la materia, circuitos, cargas, imanes, ondas, sonido, luz, lentes, espectro, fases de la Luna y el átomo). Con «Agregar» van a la planificación, la ficha, Word y PDF. Al armar una planificación nueva se suma sola la que mejor coincide."
  ]},
  {id:"2026-11-22f", fecha:"2026-11-22", items:[
    "Cuadros y gráficos para tus planificaciones (en la sección «Imágenes» de la planificación, botón «Cuadro o gráfico»): tablas de datos, cuadros comparativos o de doble entrada, gráficos de datos con recta de ajuste, gráficos de funciones (MRU, MRUV, caída libre, ley de Ohm, lineales, cuadráticas o tu fórmula) y ejes con cuadrícula para completar. Salen en la ficha, Word, PDF y A4, y se pueden volver a editar."
  ]},
  {id:"2026-11-22e", fecha:"2026-11-22", items:[
    "Modo aula: en «La clase», «Ver el libreto» te muestra qué hacer y qué decir minuto a minuto, sin salir del aula."
  ]},
  {id:"2026-11-22d", fecha:"2026-11-22", items:[
    "Al proyectar preguntas conceptuales, Lapacho anota cómo le fue al curso con cada una, sin nombres. Al terminar te muestra cuáles retomar, y en «Dinámicas › Lo que más costó» ves todas tus clases juntas y podés volver a proyectar las que costaron."
  ]},
  {id:"2026-11-22c", fecha:"2026-11-22", items:[
    "Grupos: en «No juntar, apoyos y conducta» podés pedir que se repartan entre grupos quienes tienen dos o más registros «a mejorar» este período. Vale también para los grupos «Para acompañarse» del modo aula."
  ]},
  {id:"2026-11-22b", fecha:"2026-11-22", items:[
    "Lapacho abre más rápido: las librerías de PDF se leen al final y la fecha de «Tu día» se arma sin cálculos pesados.",
    "Al pasar lista, un pie fijo abajo muestra cuántos hay presentes, ausentes y sin marcar, con «Siguiente sin marcar» para ir directo al que falta.",
    "Con la app instalada, Lapacho aparece en «Compartir» de Android: mandale un enlace o un texto desde WhatsApp y sumalo a los recursos o la bibliografía de tu planificación."
  ]},
  {id:"2026-11-22a", fecha:"2026-11-22", items:[
    "Pasar lista con una mano: tocá el nombre del estudiante y cambia al estado siguiente (P, A, T, R). Los botones siguen igual.",
    "Si instalaste Lapacho, mantené apretado el ícono: aparecen atajos para «Pasar lista», «Modo aula» y «Nueva planificación».",
    "En el modo aula, un aviso te muestra cuando la pantalla queda encendida. Tirar hacia abajo ya no recarga la página por accidente, y en el celular aparece un consejo para dictar con el micrófono del teclado."
  ]},
  {id:"2026-11-21e", fecha:"2026-11-21", items:[
    "Cada ventana lleva arriba una franja con el color de su grupo, y sus dibujos usan ese mismo color.",
    "Mi curso tiene sus pestañas con ícono y en violeta; el modo aula, en azul y con íconos más grandes en el celular.",
    "En el menú lateral de la computadora, los íconos de cada grupo tienen colores más vivos.",
    "Los avisos breves muestran un tilde verde cuando algo salió bien y un signo naranja cuando falta algo. El recorrido de bienvenida tiene un dibujo en cada paso."
  ]},
  {id:"2026-11-21d", fecha:"2026-11-21", items:[
    "Lapacho cambió de cara: cada grupo de herramientas tiene su color (preparar en verde, la clase en azul, evaluar en violeta, la escuela en rosa lapacho y tu carrera en ocre) en el menú, en «Más» y en los accesos del inicio.",
    "Cada ventana muestra su ícono junto al título, las ventanas y pestañas aparecen con una transición suave y «Tu día» tiene una rama de lapacho. Si en tu dispositivo activaste «reducir movimiento», no se anima nada."
  ]},
  {id:"2026-11-21c", fecha:"2026-11-21", items:[
    "«Cierre del año» (en «Para la escuela»): el fin de clases del viernes 18 de diciembre (Res. 0030/5 MEd), lo que se sabe del acompañamiento, las escuelas de verano y 2027, cada dato con su fuente y marcado como oficial, anuncio periodístico o a verificar. Cargás las fechas que fija tu escuela y tildás lo que te falta entregar.",
    "Mi curso › Cierre: «Aviso a las familias», una hoja por estudiante que va a diciembre o a febrero, con los contenidos a recuperar, las fechas y la firma de la familia.",
    "Mi curso › Diagnóstico: doce preguntas de Física sobre ideas previas (fuerza y movimiento, energía, calor y temperatura, electricidad). Imprimís la prueba, cargás las respuestas y ves los niveles, qué ideas previas trabajar y grupos sugeridos.",
    "«Clase sin voz» suma qué hacer si faltás (SeSOP y certificado). En PPI, el aviso del nuevo marco federal de Educación Especial. El inicio de clases 2026 quedó en el 3 de marzo (Res. 409/5 MEd)."
  ]},
  {id:"2026-11-21b", fecha:"2026-11-21", items:[
    "Nueva herramienta «Clase sin voz», para cuando estás disfónico o afónico. Empieza con dos preguntas de salud: si corresponde no dar clase, te lo dice y te lleva a las licencias.",
    "Trae tarjetas de frases para mostrar en pantalla grande y leer en voz alta con la voz del dispositivo, tu clase escrita paso a paso con temporizador, un acuerdo de señales, roles para los estudiantes y qué actividades conviene cambiar.",
    "Está en «Para la clase», en el modo aula (botón «Sin voz») y en «Contame qué pasa» («me quedé sin voz»)."
  ]},
  {id:"2026-11-21a", fecha:"2026-11-21", items:[
    "«Imprimir» y «Guardar como PDF» desde «Vista A4» sacan exactamente esas hojas, con su número de página. La impresión queda en «Actividad reciente», y la copia de tus planificaciones guarda también la actividad.",
    "En el celular la letra es un poco más grande (base de 16 px), y las ventanas ya no se salen de la pantalla aunque agrandes la letra en Ajustes.",
    "Mi curso arma la «Ficha de trayectoria» de cada estudiante para el equipo de conducción o el gabinete: asistencia y notas por período, conducta, señales de riesgo e intervenciones. No incluye salud, diagnósticos ni datos de contacto. Está en «Para entregar» y en «Esta semana».",
    "En «IA en el aula», para cada actividad elegís cuánto puede intervenir la IA (cinco niveles), con qué hace el estudiante y cómo muestra que el trabajo es suyo. Suma criterios de autoría y una rúbrica de pensamiento crítico, y se puede pasar a la planificación o a Word."
  ]},
  {id:"2026-11-15g", fecha:"2026-11-15", items:[
    "Arreglo: una clase nueva no aparecía en «Mi curso» hasta marcarla a mano en «Datos del curso». Ahora, si tiene el mismo espacio curricular y el mismo curso (aunque lo escribas «3.º B», «3° B» o «3ro B»), aparece sola en el modo aula, el libro de temas y la carpeta didáctica.",
    "Si la desmarcás en «Datos del curso», queda desmarcada: no vuelve a sumarse sola."
  ]},
  {id:"2026-11-15f", fecha:"2026-11-15", items:[
    "Mi curso tiene una pestaña «Gráficos»: asistencia media, promedio del curso, cuántos aprueban, la asistencia de cada clase, el promedio de cada evaluación, cómo están los promedios y quiénes faltan más. Podés elegir el período o todo el año.",
    "Mis planificaciones y el inicio de la computadora muestran cuántas tenés en borrador, listas y entregadas, y la asistencia de las últimas clases.",
    "Cada gráfico tiene «Ver los datos» con la tabla de números. Los gráficos usan lo que ya cargaste: no se guarda nada nuevo."
  ]},
  {id:"2026-11-15e", fecha:"2026-11-15", items:[
    "Cada herramienta tiene su ícono, en el menú de la computadora, en «Más» del celular y en los menús desplegables, para encontrarla de un vistazo.",
    "Las secciones del formulario también llevan su ícono, y las pantallas vacías tienen un dibujo que explica qué va ahí."
  ]},
  {id:"2026-11-15d", fecha:"2026-11-15", items:[
    "En el banco de actividades podés filtrar por espacio curricular, y las actividades aparecen agrupadas por tema, con cuántas tenés de cada uno.",
    "En la computadora, arriba a la derecha está tu nombre con tus iniciales: tocándolo lo cambiás."
  ]},
  {id:"2026-11-15c", fecha:"2026-11-15", items:[
    "En la tablet acostada, Lapacho usa el diseño de computadora: el menú lateral se abre con «Menú» y se cierra solo al elegir una opción. Parada sigue con la barra de abajo.",
    "Mis planificaciones suma «Actividad reciente»: cuándo empezaste cada una, cuándo la marcaste como lista o entregada y cuándo descargaste el Word o el PDF.",
    "La copia que descargás de tus planificaciones ahora guarda también el estado de cada una, para que no se pierda al pasarla a otra computadora."
  ]},
  {id:"2026-11-15b", fecha:"2026-11-15", items:[
    "La planificación se arma por pasos: arriba ves en qué paso estás y cuáles ya completaste, y cada sección termina con «Anterior» y «Siguiente». En el celular se abre una sección por vez; lo podés cambiar.",
    "«Vista A4» muestra el documento repartido en hojas, con los márgenes de impresión y el número de página. Al imprimir, las hojas también salen numeradas.",
    "En «Mis planificaciones» podés buscar, filtrar por tipo, espacio curricular y estado, y marcar cada una como borrador, lista o entregada. En el inicio de la computadora aparecen las últimas que editaste."
  ]},
  {id:"2026-11-15a", fecha:"2026-11-15", items:[
    "Identidad nueva: verde bosque, esmeralda y fondos crema, con detalles del lapacho en flor. Es el aspecto de entrada; los otros estilos siguen en Ajustes.",
    "En la computadora, el inicio suma seis accesos grandes: nueva planificación, tus planificaciones, el seguimiento de tus cursos, recursos, biblioteca y documentos.",
    "El menú lateral se puede ocultar para trabajar con más espacio; «Menú» lo vuelve a mostrar y Lapacho recuerda tu elección."
  ]},
  {id:"2026-11-12-cap", fecha:"2026-11-12", items:["Capacitaciones: se suma la diplomatura gratuita de la UNT sobre cuidado y bienestar estudiantil (grooming, salud mental y consumos). Falta confirmar si sigue abierta y si tiene resolución del Ministerio."]},
  {id:"2026-11-11a", fecha:"2026-11-11", items:[
    "«¿Me corresponde?» pasa de 13 a 35 situaciones, en cinco grupos: pedidos de la dirección, ausencias y licencias, tu cargo y tu legajo, el aula y las familias, y una parte para directivos.",
    "Cada situación nueva trae una frase para decir, qué conviene dejar por escrito y a quién acudir, además de la norma con su artículo.",
    "Se suman el régimen de licencias (enfermedad, familiar enfermo, duelo, examen, asuntos particulares), el cese de interinos y suplentes, el cierre de cursos, los recursos contra la calificación anual y las sanciones, los accidentes de estudiantes y las inasistencias por embarazo.",
    "Podés preguntarlo con tus palabras en «Contame qué necesitás»: por ejemplo, «estoy enfermo y no puedo ir» o «un alumno se lastimó en mi hora».",
    "Lo que no pudimos leer en una norma publicada sigue marcado para que lo confirmes en tu escuela."
  ]},
  {id:"2026-11-10g", fecha:"2026-11-10", items:[
    "Criterios con su fuente: cada aviso nuevo dice si es «Norma verificada», «A confirmar con tu escuela» o «Sugerencia didáctica».",
    "«Mi curso › Notas» avisa si a un período le faltan las tres calificaciones y la instancia integradora que pide el Régimen Académico. Es un aviso: no bloquea.",
    "«Entregas y constancias» suma la pestaña «Normas»: lo que se pudo comprobar en fuente oficial sobre evaluación y gestión en Tucumán, separado de lo que hay que confirmar en la escuela.",
    "«Revisar la coherencia» incorpora lo que pide el Diseño Curricular (devoluciones, criterios comunicados, ejes transversales, prácticas de ciencias) y sugerencias sobre criterios, rúbricas, consignas y proyectos.",
    "«PPI» agrega un control de lo que pide la Res. CFE 311/16 y la fecha de la próxima revisión."
  ]},
  {id:"2026-11-10f", fecha:"2026-11-10", items:[
    "Estilos de vista: en Ajustes podés cambiar cómo se ve Lapacho entre el original, Minimalismo funcional, Tabular empresarial, Bento analítico y Alta densidad en oscuro. El cambio es al instante.",
    "Color de acento: azul, esmeralda, violeta o ámbar para la interfaz. El documento conserva el color de la planificación, que es el que sale en Word y PDF."
  ]},
  {id:"2026-11-10e", fecha:"2026-11-10", items:[
    "Nuevo «Entregas y constancias» (en Más › Gestión y convivencia): anotá lo que cada escuela te pide entregar y para cuándo; al entregarlo, guardá la fecha y quién lo recibió y descargá la constancia para hacerla firmar.",
    "Notas formales listas: elevación, licencia, inasistencia, pedido de recursos, reunión, descargo, constancia y convivencia, con el renglón de recibido.",
    "Bitácora privada de lo que te piden directivos y familias, y una lista de lo que conviene tener a mano si viene la supervisión.",
    "Las entregas que vencen en la semana aparecen en «Hoy»."
  ]},
  {id:"2026-11-10d", fecha:"2026-11-10", items:[
    "Compartir con un colega: desde «Más» del documento, Lapacho arma un enlace o un código con tu planificación. No viajan tu nombre, tu escuela, el curso ni las imágenes, y nada pasa por un servidor.",
    "Quien la recibe la abre con el enlace o pega el código en «Mis planificaciones › Abrir una compartida», ve qué es y la guarda como una copia propia."
  ]},
  {id:"2026-11-10c", fecha:"2026-11-10", items:[
    "El botón «Atrás» del celular ahora cierra la herramienta abierta, o el modo aula, en lugar de salir de Lapacho.",
    "Cada herramienta tiene su dirección: si recargás la página o guardás el enlace, se abre en la misma herramienta."
  ]},
  {id:"2026-11-10b", fecha:"2026-11-10", items:[
    "«Tu año docente» (en Trámites docentes): con los cargos de tu legajo, Lapacho te dice desde qué día podés pedir un traslado, hasta cuándo una permuta o una reincorporación y cuándo llegás a la antigüedad para concursar una dirección. Los avisos cercanos aparecen en «Hoy».",
    "Un solo buscador: en «Contame qué pasa» ahora también encontrás herramientas, tus planificaciones, cursos y estudiantes, trámites y artículos del Estatuto (probá «artículo 30»)."
  ]},
  {id:"2026-11-10", fecha:"2026-11-10", items:[
    "«Hoy» más corto: lo del día, cuatro atajos que se ordenan solos según lo que más usás y un botón para ver todas las herramientas.",
    "Primera planificación en tres datos: elegís espacio curricular, año y tema, y Lapacho arma el resto.",
    "«Más» ordenado en grupos cortos que se pliegan; se acuerda del último que abriste. El buscador sigue arriba.",
    "Letra más grande en ayudas y etiquetas, y botones más cómodos para tocar en el celular.",
    "«Ver qué usás más»: el registro queda solo en tu dispositivo y lo podés borrar cuando quieras."
  ]},
  {id:"2026-11-09", fecha:"2026-11-09", items:[
    "Nuevo «Trámites docentes» (en Tu carrera): «¿Me corresponde?» para inscribirte en la Junta, pedir un traslado, una permuta, la reincorporación o un ascenso, con el artículo del Estatuto del Docente que lo dice.",
    "«La Junta»: legajo, inscripción, tacha, padrón definitivo y vacantes, con qué llevar en cada paso y a qué Junta ir.",
    "«Papeles»: lo que pide el Ministerio cuando te designan, cuando ganás un cargo de mayor jerarquía, para cobrar, para jubilarte o para reclamar el incentivo, con una lista para tildar y descargar en Word.",
    "Oficinas del Ministerio y de las Juntas con dirección, horario y teléfono. Cada dato dice de dónde sale y si está verificado.",
    "Puntaje: Lapacho ahora muestra como escala vigente la del Decreto 292/5 (MEd) de 2026, que reemplazó a la de 2009 y dejó sin efecto el Decreto 3128/5."
  ]},
  {id:"2026-11-07-cap", fecha:"2026-11-07", items:["Capacitaciones: sumamos la Diplomatura en Inteligencia Artificial de Filosofía y Letras (UNT), 120 horas en tres cursos de 40 que se pueden hacer sueltos, y el curso de IA para docentes del SIED de la UNT (Res. 0682/5, cohorte cerrada)."]},
  {id:"2026-11-07", fecha:"2026-11-07", items:[
    "Nueva «Biblioteca» (en Más herramientas › Para la clase): fichas de los 20 libros de tu carpeta de Drive, con las ideas clave, cómo usarlas en clase, cómo citarlas y qué contiene de verdad cada archivo.",
    "Pestaña «Para esta planificación»: según el tema y los saberes, te muestra qué ideas previas suelen traer tus alumnos, problemas de Física recreativa para empezar y los libros para fundamentar. Con un toque los sumás a la diagnóstica, al inicio, a la fundamentación didáctica o a la bibliografía.",
    "Ideas previas por tema (luz, circuitos, calor y temperatura, fuerza y movimiento, gases, partículas, conservación de la materia y la Tierra), 33 problemas para abrir la clase y 12 criterios para planificar, cada uno con el libro del que sale.",
    "Podés anotar en cada ficha y sumar libros propios: Lapacho los sugiere cuando el tema coincide.",
    "Junto a «Bibliografía» y «Fundamentación didáctica» hay un acceso directo a la biblioteca."
  ]},
  {id:"2026-11-02-a", fecha:"2026-11-02", items:[
    "Nueva herramienta «Líneas de colectivo de Tucumán» (en Más herramientas): 63 líneas urbanas, interurbanas y rurales, con 206 ramales. Buscás por número, calle, barrio o localidad; ves los barrios, el recorrido y los horarios. En «De un lugar a otro» encontrás las líneas que pasan por tu casa y por la escuela sin trasbordo, y en «Por escuela» las que pasan por la calle de cualquier escuela del padrón.",
    "En «Cargos disponibles», cada escuela muestra qué colectivos de línea pasan por su calle o llegan a su localidad.",
    "Cada ramal trae problemas para la clase con datos reales: distancia entre paradas, velocidad media, frecuencia y consumo.",
    "Los datos salen de colectucus.com.ar, un sitio no oficial, consultado el 2/11/2026. El recorrido dice la calle, no la cuadra."
  ]},
  {id:"2026-11-01", fecha:"2026-11-01", items:[
    "Nuevo: «Días sin clases de tu escuela» (Herramientas › Para la escuela). Cargás asuetos y jornadas institucionales y Lapacho los saltea al poner las fechas de una secuencia, al contar los días de clase que quedan y al dejar actividades. «Tu día» te los recuerda y podés pasárselos a tus colegas con un archivo.",
    "Licencias y feriados: la nota de pedido de licencia sale lista para firmar en Word, y si cargaste tu horario ves qué clases perdés, con acceso a la guía para el suplente.",
    "Muestra de la escuela: «Tu día» te avisa qué toca en cada etapa del cronograma, el cronograma pasa al calendario del celular y hay dos documentos nuevos: los carteles de cada stand en A4 apaisado y la autorización de uso de imagen para las familias.",
    "En «Tu día», cada clase de hoy con una planificación guardada tiene el botón «Repasar», que abre el libreto de esa clase.",
    "Mi curso › Cierre: nuevo «Período de acompañamiento» para diciembre y febrero, con los encuentros, los contenidos adeudados repartidos y una planilla de seguimiento.",
    "Las situaciones para anticipar y los contextos de la clase ahora respetan la materia: una secuencia de energía mecánica ya no trae la masa del pan, ni una de Química la del colectivo que frena."
  ]},
  {id:"2026-10-31-g", fecha:"2026-10-31", items:[
    "Muestra de la escuela: el apartado de temas para exponer ahora cubre todas las materias, de 1.º a 6.º año. Elegís la materia y el año, y cada saber del diseño trae un tema con qué exponer, la idea que se lleva el visitante, una pregunta para el público y actividades.",
    "Nuevo botón «Sumar todos los temas de este año», que arma de una vez los stands del curso con sus actividades.",
    "Se sumaron 109 actividades para los visitantes de todas las áreas: física, historia, química, biología, matemática, lengua, inglés, tecnología, arte, educación física, ética, filosofía, psicología, sociología, economía, informática, comunicación, geografía y el taller. Todas sin fuego, vidrio, productos químicos, líquidos, alimentos ni seres vivos."
  ]},
  {id:"2026-10-31-f", fecha:"2026-10-31", items:[
    "Muestra de la escuela: nuevo apartado «Muestra de Física o de Historia». Elegís el espacio y el año (de 1.º a 3.º o Ciclo Orientado) y ves los temas para exponer, ligados a los saberes del diseño y a los NAP, con qué mostrar, la idea que se lleva el visitante, una pregunta para el público y actividades. Con un toque se suman como stands.",
    "Se sumaron 31 actividades para los visitantes: 11 de Física y 20 de Historia (fuentes, la Batalla de Tucumán, el Congreso de 1816, el ingenio y el tren, el voto antes y después de 1912, Malvinas, memoria). Todas sin fuego, sin vidrio y sin productos químicos."
  ]},
  {id:"2026-10-31-e", fecha:"2026-10-31", items:[
    "Nuevo: «Contame qué pasa», arriba de todo en el inicio y en Herramientas. Escribís la situación con tus palabras (una pelea, un pedido de la dirección, que vas a faltar) y te lleva a la herramienta y al caso que corresponde. Si es urgente, primero te muestra a quién llamar.",
    "Funciona sin internet. Lo que escribís no se guarda. Si en el buscador de herramientas escribís una situación, también te ofrece ir directo."
  ]},
  {id:"2026-10-31-d", fecha:"2026-10-31", items:[
    "Nuevo: «Derechos y obligaciones» (Herramientas › Para la escuela y Mi carrera en el inicio). Elegís lo que te pidió la dirección y te dice si te corresponde, por qué, con qué norma y artículo y qué hacer. Arma la nota a la dirección en Word.",
    "También tiene los derechos y obligaciones de los estudiantes y cómo tienen que ser las sanciones, con una versión para trabajar en el aula."
  ]},
  {id:"2026-10-31-c", fecha:"2026-10-31", items:[
    "Puntaje de capacitaciones: el módulo quedó pendiente de validación normativa. El Decreto 3128 solo se conoce por la prensa y hay antecedentes de que habría sido derogado: Lapacho ya no descuenta los cursos de menos de 40 horas ni los de otras provincias, que figuran «a verificar». Los puntos de INFoD se muestran como estimados y cada norma dice su fuente y su estado.",
    "Cargos disponibles: en lugar de porcentajes, cada cargo muestra un escenario orientativo, con los datos que cargaste, los históricos, los supuestos del modelo y el resultado por separado.",
    "Privacidad: antes de enviar algo a Claude, Lapacho quita nombres de estudiantes y datos de salud y te pregunta. Podés usar la app sin IA (Ajustes › Privacidad e IA). En Google Drive, la copia completa se sube cifrada.",
    "Tus datos se guardan también en una base interna (IndexedDB) en el momento en que cambian, con una versión por día de los últimos siete días. La copia de seguridad permite elegir qué módulos incluir y muestra qué cambia en cada uno antes de restaurar.",
    "Revisar la coherencia: cada observación dice qué se detectó, por qué puede ser un problema, qué revisar y una propuesta. Se sumaron la taxonomía de Bloom, el DUA por actividad según las barreras del grupo y los componentes del proyecto.",
    "Inicio: «¿Qué querés hacer?» ordena las herramientas por tareas: planificar, dar clase, evaluar, organizar la escuela y tu carrera."
  ]},
  {id:"2026-10-31-b", fecha:"2026-10-31", items:[
    "Capacitaciones con puntaje: cuando sale un curso que te suma y tiene que ver con tus materias, «Tu día» te avisa. En el catálogo aparece marcado «Nuevo» y con la fecha de cierre de la inscripción. El catálogo se revisa todos los días.",
    "Si tocás «Me interesa» en un curso del catálogo que tiene fecha de cierre, te avisamos tres días antes de que cierre la inscripción."
  ]},
  {id:"2026-10-31-a", fecha:"2026-10-31", items:[
    "Muestra de la escuela: actividades para que los visitantes participen, sugeridas según el tema de cada stand (más de 50, de Física, Química, Biología, Matemática, Ciencias Sociales, Lengua, Arte y Tecnología), todas dentro de las reglas de seguridad. Las que elegís van a la ficha del stand y al proyecto.",
    "Capacitaciones con puntaje › «Mi puntaje»: cuánto suma cada curso de tu legajo y el total, con cómo se calculó (INFoD por horas, cursos que no suman desde el Decreto 3128 y los que quedan a confirmar). Se descarga un resumen para revisar el puntaje en la Junta.",
    "Nuevo: «Convivencia: qué hacer» (Herramientas › Para la escuela y Mi curso › Conducta). Para cada situación, qué hacer, qué no hacer y a quién avisar según la guía provincial 2025, los teléfonos útiles y un acta para completar a mano."
  ]},
  {id:"2026-10-27-a", fecha:"2026-10-27", items:[
    "Lapacho abre en «Hoy» y te saluda por tu nombre. Ponelo en «Hoy» o en Ajustes, donde también podés elegir que abra en «Planificar».",
    "Feria de ciencias: el stand sigue las reglas de la Feria Nacional 2026 (tríptico, cartel de 60 × 22 cm, electricidad, qué va sobre la mesa y lo que no se puede llevar) y las orientaciones de seguridad y cuidado. Nuevo botón «Lista para armar el stand».",
    "Nuevo: «Muestra de la escuela» (Herramientas › Para la escuela). Proyecto para la dirección con cronograma de preparación, ficha de cada stand con turnos y guion, invitación a las familias, planilla de valoración y lista para el día."
  ]},
  {id:"2026-10-26-i", fecha:"2026-10-26", items:[
    "Nuevo: «Actividades para cuando no estés» (Herramientas › Para la clase). Si adelantás una hora, faltás o estás de licencia, Lapacho arma una hoja para que el curso avance solo con los temas que siguen de tu planificación: recordar sin mirar la carpeta, un texto para leer, actividades y preguntas para resolver en parejas y un cierre con su duda y un semáforo. Aparte, las indicaciones para quien queda a cargo, las respuestas para vos y el mensaje para preceptoría.",
    "Desde «Licencias y feriados», «Dejar actividades para esos días» arma una hoja por cada clase que perdés. Al volver, «Tu día» te recuerda retomarlas.",
    "Nuevo: «Dinámicas que funcionan», con instrucción entre pares, práctica de recuperación, vaciado de memoria, minipizarras, preguntas para resolver problemas, predecir-observar-explicar y juego por equipos, cada una con su fuente. Incluye 45 preguntas conceptuales para proyectar: el curso vota y Lapacho te dice si conviene que discutan de a dos, retomar la idea o seguir."
  ]},
  {id:"2026-10-26-h", fecha:"2026-10-26", items:[
    "Grupos: ahora elegís la estrategia. Además de los grupos de trabajo, arma rompecabezas (con los grupos de expertos por parte), piensa-discute-comparte, cabezas numeradas (con sorteo de número y de grupo), lápices al centro y tutoría recíproca, cada una con su guion para mostrar al curso o descargar.",
    "El armado evita repetir las parejas de los últimos agrupamientos, separa a quienes marcaste para no juntar y cuida a quien necesita apoyo (marcado por vos o con PPI): queda con alguien que acompaña y nunca con otra persona que también lo necesita. También podés ordenar por un criterio de la rúbrica.",
    "Seguimiento: cada agrupamiento que usás queda guardado y Lapacho muestra si los acompañados mejoraron en la evaluación siguiente. En el modo aula marcás con un toque qué grupo pidió ayuda o trabajó bien, y hay una autoevaluación del grupo para descargar."
  ]},
  {id:"2026-10-26-g", fecha:"2026-10-26", items:[
    "Nuevo: grupos para acompañarse, en «Mi curso › Notas › Armar grupos con estas notas». Lapacho ordena el curso por la nota que elijas y lo dobla al medio: cada grupo junta a quien acompaña (de la mitad de arriba) con quien es acompañado (de la mitad de abajo), cerca en el orden, sin juntar nunca al mejor promedio con el más bajo. En parejas o de 3, 4 o 5, con roles.",
    "Podés pedir otra combinación, intercambiar a dos estudiantes, mostrarlo al curso o descargarlo: lo que ven los chicos no tiene notas ni dice quién acompaña a quién. En el modo aula, la opción «Para acompañarse» arma los grupos de la misma forma con los presentes."
  ]},
  {id:"2026-10-26-f", fecha:"2026-10-26", items:[
    "Nuevo: la lista del curso desde una foto. En «Mi curso › Datos del curso», «Cargar desde una foto» lee la lista impresa de preceptoría, saca números de orden, DNI y encabezados, y te deja revisar y corregir los nombres antes de usarlos. Al crear el curso, la planilla de asistencia queda lista. También desde «Subir una foto › Lista de alumnos».",
    "La foto se lee en tu celular: ni la imagen ni los nombres de tus estudiantes salen del dispositivo."
  ]},
  {id:"2026-10-26-e", fecha:"2026-10-26", items:[
    "Nuevo: «Libreto para repasar la clase». Se arma solo con tu planificación (clase o secuencia) y se actualiza cuando la cambiás: qué llevar, qué hacer y qué decir en cada momento con los minutos y la hora, las preguntas, las ideas previas que suelen aparecer y cómo retomarlas, el pizarrón, qué mirar mientras trabajan y qué hacer si sobra o falta tiempo.",
    "Lo encontrás en «Herramientas › Repasar la clase» o eligiendo «Libreto para repasar» en la vista del documento, y se descarga en Word o PDF."
  ]},
  {id:"2026-10-26-d", fecha:"2026-10-26", items:[
    "«Tu día» muestra cuántos días de clase quedan hasta el cierre del ciclo lectivo (sin fines de semana, feriados ni receso) y, si cargaste tu horario, cuántos son con tus cursos. Una carita se pone más contenta a medida que se acerca el final: seis caritas distintas, hasta el festejo del último día."
  ]},
  {id:"2026-10-26-c", fecha:"2026-10-26", items:[
    "Nuevo: «Plan de descanso», en Tu carrera › Licencias y feriados. Elegís el período y las licencias que querés usar, y Lapacho arma el plan que te da más días de descanso: combina asuntos particulares (y, si vas a donar, la donación de sangre) con feriados, fines de semana largos y el receso, respetando una por mes, cinco por año y los 90 días entre donaciones.",
    "Podés guardar el plan, pasarlo al calendario del celular con un aviso antes de cada plazo y registrar cada licencia como pedida. «Tu día» te recuerda una semana antes cuándo pedir cada una.",
    "Si cargaste tu horario en Mi curso, la calculadora y el plan pueden contar como libres los días en que no tenés clases."
  ]},
  {id:"2026-10-26-b", fecha:"2026-10-26", items:[
    "Nuevo: «Licencias y feriados», en Tu carrera y en Mi legajo › Licencias. Elegís la licencia y el día en que empieza, y Lapacho cuenta los días corridos o hábiles con los feriados de Tucumán, te dice qué día volvés y cuántos días seguidos quedás sin ir a la escuela.",
    "Para las licencias que ubicás vos (asuntos particulares, donación de sangre, razones particulares) muestra las fechas pegadas a feriados y fines de semana largos. Avisa si hay que pedirla con anticipación, si ya usaste la del mes o si no pasaron 90 días desde la última donación.",
    "Se suman el Día femenino, los estudios ginecológicos preventivos y la licencia por violencia de género de la Ley 9056, marcadas «a confirmar»: son del estatuto de la administración pública y hay que consultar si alcanzan a docentes."
  ]},
  {id:"2026-10-26", fecha:"2026-10-26", items:[
    "Copia de seguridad: nuevo botón «Compartir la copia». En el celular abre el menú de compartir: elegí Drive y la copia queda guardada en tu Google Drive, sin configurar nada. También podés mandártela por Gmail o WhatsApp. Para recuperarla, elegí ese archivo en Ajustes › Copia de seguridad.",
    "La sincronización automática con Google Drive queda oculta mientras no haya un ID de cliente de Google configurado. Si una semana no guardaste la copia, «Tu día» te lo recuerda.",
    "En la aplicación instalada ya no aparece «Usar sin internet» (descargar el planificador como archivo): la aplicación funciona sin conexión por sí sola."
  ]},
  {id:"2026-10-25-b", fecha:"2026-10-25", items:[
    "Google Drive revisa el ID de cliente antes de abrir la ventana de Google: si no tiene el formato correcto, avisa y te deja corregirlo o borrarlo, en lugar de mostrar el error 401 de Google.",
    "La aplicación instalada busca siempre la versión más nueva cuando hay internet y no vuelve a descargar la lectura de fotos si ya la tenía."
  ]},
  {id:"2026-10-25", fecha:"2026-10-25", items:[
    "Nuevo: «Feria de ciencias», en Inicio y en Herramientas › Para la escuela. Toma la materia, el año y el tema de tu planificación, propone una pregunta investigable situada en tu localidad y descarga en Word o PDF el proyecto completo: cronograma hasta la fecha de la feria, informe, carpeta de campo, tabla de datos, registro pedagógico, stand, guion del video y criterios de valoración.",
    "La estructura sigue los documentos 2026 del Programa Nacional de Ferias de Ciencias y Tecnología (foco principal STEAM, focos complementarios y Lengua como foco transversal). Si una idea no te convence, «Ver otra idea» propone la siguiente."
  ]},
  {id:"2026-10-24-c", fecha:"2026-10-24", items:[
    "Nuevo diseño: menú lateral en azul con íconos y un buscador de herramientas (también en «Más», en el celular). El panel de inicio tiene accesos para empezar una clase, una secuencia, un proyecto o la planificación anual, continuar la que estás haciendo y ver lo pendiente.",
    "La revisión de la coherencia suma más controles: contenidos sin actividad, criterios que evalúan algo que no se enseñó, criterios difíciles de observar, falta de evidencias, recursos que no se usan, secuencias sin evaluación de cierre y atención a la diversidad pensada desde barreras y apoyos. Para los verbos que no se pueden observar, propone un cambio que aplicás con un toque (y podés deshacer).",
    "El formulario marca los datos necesarios, avisa cuando falta alguno y muestra cuántas secciones esenciales completaste. Los saberes indican de dónde salen: síntesis del diseño curricular o propuesta orientativa.",
    "En Mi curso › Notas se explica cómo se calcula la nota del período y quiénes tienen evaluaciones sin nota (Lapacho no las completa).",
    "Si abrís una versión vieja de Lapacho con datos guardados por una más nueva, no se guarda nada hasta que lo decidas. Al cerrar, lo pendiente se guarda; si no se pudo guardar, el navegador avisa."
  ]},
  {id:"2026-10-24-b", fecha:"2026-10-24", items:[
    "Química y Biología: cada clase empieza con una situación para anticipar y suma una experiencia con materiales sencillos (separar mezclas, indicador de repollo colorado, levaduras, germinación, extracción de ADN, entre otras).",
    "Lengua: la clase y la ficha empiezan con un fragmento escrito para anticipar según el género (policial, fantástico, leyenda, poesía, teatro, noticia, texto argumentativo y otros). Los géneros y temas habituales encuentran su saber en el diseño (por ejemplo, «El cuento policial» en 2.º año).",
    "Más problemas de entrada en Matemática: función cuadrática, sucesiones, combinatoria, interés, volumen, semejanza y otros.",
    "Los documentos dicen «Docente» o «Docente practicante» según haya o no docente co-formador.",
    "Libretos en PDF a dos columnas: se leen en el orden correcto. En la aplicación instalada, la lectura de fotos funciona sin internet.",
    "Colectivos: si no cargaste desde dónde salís, la consulta parte de tu localidad. En el celular, Mi curso avisa que la tabla de notas se desliza hacia el costado."
  ]},
  {id:"2026-10-24", fecha:"2026-10-24", items:[
    "Copias de seguridad con contraseña (cifrado AES-256), verificación de integridad, vista previa antes de restaurar y una copia automática de lo que había, para volver atrás.",
    "Lapacho guarda sola una copia interna en el navegador y te ofrece recuperarla si los datos se borran.",
    "El PIN se guarda con más protección, limita los intentos y bloquea la app después de un rato sin uso. Nuevo: tema claro u oscuro en Ajustes.",
    "En la computadora, una barra lateral con todos los módulos y un panel de inicio con tus cursos, estudiantes, planificaciones, próximas fechas y el estado de tus datos.",
    "Nuevo en «Herramientas › Revisar la coherencia»: avisa objetivos que no se pueden observar, objetivos sin actividad ni evaluación, objetivos experimentales sin experiencia y tiempos que no cierran.",
    "Impresión en A4 más prolija (los títulos no quedan solos al pie y las tablas repiten el encabezado) y opción de escala de grises en Ajustes. La barra superior dice a qué hora se guardó el último cambio.",
    "Ajustes › Diagnóstico muestra los errores registrados y arma un informe sin datos personales. Después de borrar algo en Mi curso, el legajo o las pruebas, podés deshacerlo."
  ]},
  {id:"2026-10-23-e", fecha:"2026-10-23", items:[
    "«Hoy» te dice cuál es tu próxima clase cuando hoy no tenés, y qué hay ese día en la agenda.",
    "Mi curso: el libro de temas sale como documento institucional (número de clase, fecha, tema, actividades y firma, sin tus observaciones personales); el informe del curso y la memoria del año traen observaciones y resultados sugeridos; la agenda y los botones de «Familias» se ven bien en el celular.",
    "El programa de la materia trae expectativas de logro, unidades numeradas, modalidad de trabajo, evaluación y acreditación y bibliografía de base. La evaluación diagnóstica propone situaciones para pensar, con espacio para responder.",
    "Las pruebas llevan instrucciones y puntaje total; los actos avisan cuándo la fecha cae feriado o fin de semana y traen una guía para las palabras alusivas; la guía para el suplente quedó corta y práctica; las capacitaciones con la inscripción cerrada van aparte."
  ]},
  {id:"2026-10-23-d", fecha:"2026-10-23", items:[
    "Las notas salen con formato de nota formal: lugar y fecha, destinatario, referencia, «De mi mayor consideración», el texto, el cierre y la firma.",
    "Las cinco notas para la familia (bajo rendimiento, citación, actividades pendientes, inasistencias y reconocimiento) tienen una redacción nueva, con el nombre del estudiante en el orden habitual y un talón para que la familia se notifique.",
    "También se rehicieron la nota de reclamo a la Junta, la carta de presentación, las autorizaciones para salidas educativas, el acta de reunión (con apertura y cierre de acta) y los mensajes de WhatsApp."
  ]},
  {id:"2026-10-23-c", fecha:"2026-10-23", items:[
    "Redacción más cuidada en todo lo que genera el planificador: el tema va con su artículo y su concordancia («las leyes de Newton», «la biodiversidad»), sin «de el» ni frases armadas a la fuerza.",
    "Las clases de Física arrancan con un disparador de la zona y preguntas exactas, proponen una simulación o una analogía concreta en lugar de una genérica y separan la anticipación, la contrastación y la sistematización.",
    "La rúbrica trae descriptores propios para cada criterio, y la ficha y el ticket de salida usan consignas más claras.",
    "Los saberes y los NAP se eligen con más precisión: ya no se suman contenidos que solo comparten una palabra con el tema."
  ]},
  {id:"2026-10-23-b", fecha:"2026-10-23", items:[
    "Devolución didáctica: cada planificación, ficha o conjunto de instrumentos se revisa con criterios de didáctica (coherencia entre objetivos, actividades y evaluación, NAP y saberes, ideas previas, conflicto cognitivo, protagonismo de los estudiantes, tiempos, evaluación, diversidad y contexto) y, en las secuencias, con tus criterios propios.",
    "Debajo del documento ves cuántos criterios se cumplen. En la devolución aparece qué falta y qué mejorar, con un botón para ir al campo, y un prompt listo para copiar en Claude y corregirla. En claude.ai, «Corregir con Claude» aplica los cambios y se puede deshacer."
  ]},
  {id:"2026-10-23-a", fecha:"2026-10-23", items:[
    "Nuevos criterios para las secuencias: fundamentación epistemológica (el saber, con enfoque CTS) separada de la didáctica (de las ideas previas al conflicto cognitivo), objetivo general y objetivos específicos.",
    "Cada clase empieza con la intención docente y trae preguntas exactas para el docente y recursos concretos. La clase 1 abre con un disparador visual de tu localidad y las intermedias usan experiencias, simulaciones o analogías.",
    "Escribí el problema o caso de cierre (un fenómeno, un accidente o un invento) y la última clase lo analiza separando lo que explica la física de los factores de diseño y las decisiones humanas. Nunca se usa como punto de partida.",
    "En claude.ai, «Redactar la secuencia con Claude» arma la secuencia completa con estos mismos criterios."
  ]},
  {id:"2026-10-22-k", fecha:"2026-10-22", items:[
    "Clases desde un libreto: pegás el texto o subís el PDF, el Word o fotos del cuadernillo, y la app arma la secuencia didáctica o una sola clase con sus actividades, definiciones y fórmulas, repartidas en inicio, desarrollo y cierre.",
    "Cada propuesta trae los NAP que corresponden al año, los saberes del diseño curricular de Tucumán, evidencias de aprendizaje por clase y un control de estructura que avisa lo que falta.",
    "Si elegís «Secuencia y cada clase aparte», además de la secuencia te quedan las clases sueltas en «Mis planificaciones», con su ficha armada con las consignas del libreto.",
    "Todas las planificaciones tienen ahora una sección de NAP: se marcan solos según el tema y podés agregar o quitar enunciados, con la cita del documento oficial."
  ]},
  {id:"2026-10-22-l", fecha:"2026-10-22", items:[
    "Sincronizá con Google Drive (en la aplicación instalada): entrás con tu cuenta y tus cursos quedan en tu Drive, o en la carpeta de la cátedra, en una planilla por curso con asistencia, notas, conducta y libro de temas. Se actualiza sola cuando hacés cambios.",
    "Con «Traer desde Drive» pasás a otro dispositivo lo que cargaste: suma alumnos, fechas de asistencia y notas sin pisar lo que ya tenés."
  ]},
  {id:"2026-10-22-k", fecha:"2026-10-22", items:[
    "El planificador ahora se llama Lapacho, como el árbol que florece en Tucumán en primavera. Tiene logo propio y una pantalla de carga al abrir.",
    "Si la instalaste en el celular, el ícono nuevo aparece cuando se actualice la aplicación."
  ]},
  {id:"2026-10-22-j", fecha:"2026-10-22", items:[
    "En la tablet, las secciones (Hoy, Planificar, Mi curso, Carrera y Más) quedan en una barra al costado, y con la tablet acostada ves el formulario y el documento lado a lado.",
    "Modo aula para usar con una mano: «Pasar lista de a uno» muestra cada nombre grande con botones enormes y pasa solo al siguiente. Las pestañas quedan abajo y la pantalla no se apaga mientras das clase.",
    "Si es tu primera vez, un recorrido corto te muestra cómo se usa. Lo podés volver a ver desde Ayuda."
  ]},
  {id:"2026-10-22-i", fecha:"2026-10-22", items:[
    "Nuevo diseño en el celular: abajo tenés cinco secciones a mano, Hoy, Planificar, Mi curso, Carrera y Más. Al abrir la app con tus cursos cargados, empezás por Hoy.",
    "Hoy muestra la fecha, tus clases, los avisos y accesos rápidos para tomar asistencia, corregir con foto, subir una foto y ver los cargos.",
    "En la computadora, las herramientas de tu carrera (cargos, capacitaciones, legajo, carpeta y colectivos) tienen su propio menú: «Tu carrera».",
    "Las ventanas se abren desde abajo en el celular y tienen un botón Cerrar más fácil de tocar."
  ]},
  {id:"2026-10-22-h", fecha:"2026-10-22", items:[
    "Colectivos TESA y Exprebus: horarios de días hábiles entre la Capital y el sur, con el precio del pasaje, en «Más herramientas». Elegís desde dónde y hasta dónde, y si querés salir después de una hora o llegar antes.",
    "En «Cargos disponibles», si viajás en colectivo, cada cargo te dice con qué colectivo llegás a horario, con cuál volvés, cuál es el último del día y cuánto sale. Ese pasaje se usa para calcular cuánto rinde el cargo.",
    "Se corrigió la ubicación de Juan Bautista Alberdi, Río Colorado, Sargento Moya y Capitán Cáceres, que el padrón oficial ubicaba en otro lugar: los tiempos de viaje a esas escuelas ahora son correctos."
  ]},
  {id:"2026-10-22-g", fecha:"2026-10-22", items:[
    "Memoria del año: en «Mi curso › Libro de temas» ves cuántas clases salieron bien, regular o mal en cada unidad de tu planificación anual, lo que conviene revisar y la descargás en Word. En noviembre te lo recuerda «Tu día».",
    "Cuánto rinde cada cargo ahora suma las horas de planificar y corregir (según lo que anotaste en «Mis límites»), así el valor por hora dedicada es más real.",
    "La hoja de respuestas admite hasta 144 preguntas, en varias páginas. Cada página lleva su número y la app junta las páginas de cada alumno.",
    "La versión sin conexión y la aplicación para Android abren archivos PDF sin internet.",
    "La lista «Para no perder el cargo» sigue la documentación que pide la guía oficial de trámites del SIME para el nombramiento interino o suplente."
  ]},
  {id:"2026-10-22-f", fecha:"2026-10-22", items:[
    "Corregí con una foto: en «Preguntas y pruebas» descargá la hoja de respuestas, y después sacale una foto a cada hoja. La app lee el número de lista y las respuestas en tu celular, te propone la nota y la carga en «Notas» cuando la revisaste.",
    "Memoria de un año para el otro: marcá si cada clase salió bien, regular o mal (en el libro de temas o al cerrar el modo aula). Cuando vuelvas a planificar el tema, ves lo que anotaste.",
    "Familias suma «Intervenciones» (qué hiciste, con quién hablaste, qué se acordó y cuándo volver a verlo, con aviso y descarga en Word), «Ficha» de cada alumno con diagnóstico de la primera semana y «WhatsApp» con mensajes cortos para las familias.",
    "Señales de riesgo: si un alumno junta dos o más (faltas, notas en baja, tareas sin entregar, conducta), aparece en «Esta semana» y en «Tu día» para actuar a tiempo.",
    "En «Más», junto a Word y PDF: «Guía para el suplente» y «Versión sin proyector». En «Mis límites», tus horas invisibles de planificación y corrección."
  ]},
  {id:"2026-10-22-e", fecha:"2026-10-22", items:[
    "«Subir una foto» y «Mi carpeta digital» también aceptan archivos PDF: cada página se lee como una foto (por ejemplo, el programa de la materia o un certificado que te llegó por correo).",
    "Modo escáner con recorte automático: si sacás la foto de la hoja sobre una mesa, recorta los bordes solo.",
    "Evaluaciones: si la hoja tiene la nota escrita y la lectura la encuentra, se carga en «Notas» con tu confirmación. Y si sacaste las fotos en el orden de la lista, «Asignar en el orden de la lista» las reparte de un toque.",
    "Al armar la planificación anual desde el programa, «Abrir la unidad 1» te lleva directo a la secuencia con sus clases.",
    "Viaje medido según el horario: si mediste el viaje a la mañana y a la tarde, se usa el de la franja del cargo, y ves la diferencia."
  ]},
  {id:"2026-10-22-d", fecha:"2026-10-22", items:[
    "Nuevo en «Más herramientas»: Subir una foto. La app reconoce qué es y te lleva a lo que corresponde: un programa arma la planificación anual con sus unidades, el flyer de un curso te dice si suma puntaje, las evaluaciones se guardan en la carpeta de cada alumno, una captura del SIME carga las vacantes y un documento va a tu carpeta digital.",
    "Con las evaluaciones, busca el nombre del alumno en cada foto. Si está escrito a mano y no lo reconoce, lo elegís de la lista. Se pueden vincular con una evaluación de «Notas».",
    "Las evaluaciones de tus alumnos y tus documentos se leen solo en tu celular."
  ]},
  {id:"2026-10-22-c", fecha:"2026-10-22", items:[
    "Nuevo: «Mi carpeta digital». Sacale una foto a cada documento y queda como escaneado, solo en tu celular. Para cada trámite (tomar posesión, inscripción en la Junta, revisión de antecedentes o mandar tu CV) armás un solo PDF con una hoja para la fotocopiadora, y lo compartís o lo imprimís en dos toques.",
    "La declaración jurada de cargos sale completa con tus cargos, lista para firmar, y la app te avisa cuando vence un certificado.",
    "Tu CV en Word o PDF armado con «Mi legajo», carta de presentación y la lista de escuelas privadas más cercanas con el seguimiento de a cuáles le mandaste.",
    "Para decidir si viajar: tus límites (minutos, plata por hora, no volver de noche), aviso de escuelas rurales, cargos cercanos para combinar, cuánto conviene esperar uno más cerca, último colectivo de vuelta, viaje compartido, mapa de cargos y horas por semana fuera de casa.",
    "«Medir mi viaje real»: tocás al salir y al llegar, y desde ahí el planificador usa tu tiempo de verdad."
  ]},
  {id:"2026-10-22-b", fecha:"2026-10-22", items:[
    "«Cargos disponibles» te protege: marca los cargos que vuelven a publicarse y cuántas veces, y te avisa para que te postules de nuevo. Podés «seguir» un cargo aunque no lo hayas ganado.",
    "Si te postulaste y el cargo vuelve a aparecer después de asignarse, ves una alerta de posible irregularidad y podés descargar una nota para la Junta de Clasificación con toda la cronología.",
    "Cuando te asignan un cargo, tenés la lista de trámites para no perderlo (toma de posesión, declaración jurada, incompatibilidad en 48 horas) con avisos en «Tu día».",
    "Al postularte, el planificador te recuerda guardar el comprobante del SIME, y entre julio y agosto te avisa que revises tu puntaje en el padrón."
  ]},
  {id:"2026-10-22", fecha:"2026-10-22", items:[
    "Nuevo en «Más herramientas»: Capacitaciones con puntaje. Un catálogo de cursos con resolución del Ministerio o de INFoD, filtrado por lo que tiene que ver con tu título, y «¿Me suma?»: cargás la captura o el flyer de un curso y te dice si suma en la Junta y cuánto.",
    "Tus chances en cada cargo de «Cargos disponibles»: alta, media o baja según tu número de orden y el tipo de cargo. Se ajustan con tus resultados, y podés ordenar por mejor chance o por lo que más te conviene. También ves el puntaje de corte de tu materia y en qué meses aparecen más cargos.",
    "«Cuánto subo»: cuántos lugares subís en el listado si sumás puntos con un curso.",
    "Pasá a Google Calendar los cierres de postulaciones, las fechas de la Junta y las inscripciones a cursos.",
    "Mi curso tiene «Esta semana»: quién faltó, quién viene bajando en las notas, tareas sin entregar, a quién citar y a quién felicitar.",
    "La planificación anual suma el cronograma semana por semana, con feriados, cierres de trimestre y evaluaciones integradoras."
  ]},
  {id:"2026-10-20-d", fecha:"2026-10-20", items:[
    "«Mi legajo › Licencias» muestra todas las licencias que te corresponden según el régimen docente de Tucumán (Decreto 505/14 de 1996 y modificatorias), con el artículo, los días, la periodicidad y si son con goce.",
    "El saldo del año te dice cuántos días usaste y cuántos te quedan de cada licencia con tope (corto tratamiento, familiar enfermo, exámenes, mesas, asuntos particulares y otras). Cambia según seas titular, interino o suplente.",
    "Al registrar una licencia se completan solos el artículo y los días. «Tu día» te avisa cuando una licencia está por agotarse, y el saldo se descarga en Word o Excel."
  ]},
  {id:"2026-10-20-c", fecha:"2026-10-20", items:[
    "«Cómo queda mi semana»: en cada cargo cargás sus días y horarios y ves tu semana junto con tus clases de «Mi curso» y los cargos que ya te asignaron, con el viaje entre escuelas. Te avisa si se superponen, si no llegás a tiempo o si pasás tu tope de horas.",
    "«Mis postulaciones»: tocá «Me postulé» en un cargo y seguí su estado (asignado, no asignado, descartado). Si te lo asignan, lo sumás a «Mi legajo» con un toque. «Tu día» te recuerda revisar el resultado cuando cierra.",
    "Cuánto rinde cada cargo: con el valor de la hora cátedra, el planificador calcula el ingreso aproximado del mes, le resta el viaje y te muestra cuántas horas por semana te lleva entre clase y viaje."
  ]},
  {id:"2026-10-20-b", fecha:"2026-10-20", items:[
    "«Cargos disponibles» ahora completa sola la dirección de cada escuela, con su teléfono y ubicación, a partir del padrón oficial de establecimientos de Tucumán. Si hay dos escuelas parecidas, elegís cuál es una sola vez.",
    "Elegí desde dónde salís (tu casa, tu ubicación o una escuela donde ya trabajás) y el medio de transporte: cada cargo muestra el tiempo aproximado de ida y vuelta, por día y por semana, y el costo si lo cargás.",
    "Botones para ver el recorrido exacto en Google Maps, ver la escuela en el mapa y llamar a la escuela. Podés filtrar por tiempo de viaje y ordenar por cercanía.",
    "Si el SIME indica los días, te avisa cuando un cargo puede superponerse con las clases que ya tenés en «Mi curso»."
  ]},
  {id:"2026-10-20", fecha:"2026-10-20", items:[
    "«Cargos disponibles», en «Más herramientas»: sacá una captura de las vacantes del SIME, cargala y el planificador arma la lista con la escuela y la zona. Marca los cargos nuevos y los que ya no están.",
    "En «Mi legajo» hay dos pestañas nuevas: «Junta», para cargar las materias en las que estás inscripto (así ves solo tus cargos), y «Fechas de la Junta», con aviso en «Tu día» una semana antes.",
    "«Tu día» avisa cuando aparece un cargo nuevo de tus materias en tus zonas, cuando una postulación está por cerrar y los días que elegiste para revisar el SIME.",
    "La planilla para preceptoría puede copiar el formato de tu escuela: subí la planilla en Excel o una foto y sale con las mismas columnas.",
    "Evidencias por estudiante en «Mi curso › Familias», y la versión sin internet ahora también descarga en PDF."
  ]},
  {id:"2026-10-19-f", fecha:"2026-10-19", items:[
    "«Mi curso» reemplaza al seguimiento: cargás la lista una vez y tenés asistencia con un toque, notas por trimestre o cuatrimestre, conducta, libro de temas, agenda y notas para las familias. Lo que ya tenías se pasó solo.",
    "«Para entregar»: la planilla para preceptoría en Excel o PDF, el paquete completo del período, el acta de examen y los trabajos de recuperación. «Copiar las notas en orden» sirve para cargarlas en el sistema de la escuela.",
    "Modo aula, pensado para el celular: la clase del día por momentos, asistencia, temporizador, elegir al azar, armar grupos, dictar en lugar de escribir y fotos del pizarrón.",
    "«Tu día» muestra tus clases de hoy y te avisa de evaluaciones, cierres de período y estudiantes con muchas faltas.",
    "En «Más herramientas»: banco de preguntas con pruebas A y B y clave, salidas educativas con autorizaciones, actos y efemérides, actas de reunión, registro de apoyos del PPI y tu legajo docente.",
    "En «Ajustes»: copia de seguridad en un archivo, versión para usar sin internet y PIN para proteger los datos de tus estudiantes. En «Más», junto a Word y PDF: imprimir y código QR con las consignas."
  ]},
  {id:"2026-10-19-e", fecha:"2026-10-19", items:[
    "Más simple: cada sección muestra para qué sirve, las opciones avanzadas quedan guardadas en «Más opciones» y las herramientas se agruparon arriba. «Ayuda» explica cómo se usa en tres pasos.",
    "Seguimiento del curso: ahora podés registrar conductas positivas y a mejorar con un toque, y decidir cuánto suman o restan en la nota final. También se descargan en el Excel.",
    "Informes para familias: se arman solos con la asistencia, las notas y la conducta de cada estudiante. Los revisás y los descargás en Word o PDF, de a uno o de todo el curso.",
    "En «Más herramientas»: rutinas de pensamiento listas para usar, actividades y criterios para usar la IA en el aula, y una plantilla de PPI (Proyecto Pedagógico para la Inclusión, Res. CFE 311/16).",
    "Trabajo integrado con otras materias en clases y secuencias, y el eje «Educación digital e IA». Feriados 2027 cargados; el calendario escolar 2027 de Tucumán se suma apenas se publique."
  ]},
  {id:"2026-10-19-d", fecha:"2026-10-19", items:[
    "Nueva planilla de «Seguimiento» del curso: asistencia por clase, notas con promedio automático y observaciones, armada según tu planificación y descargable en Excel con fórmulas.",
    "Presentación para el aula: elegila arriba del documento para proyectarla en pantalla completa o descargarla en PowerPoint. También podés descargar cualquier documento en PDF.",
    "Banco de actividades: guardá las actividades que te funcionaron y agregalas en otras planificaciones.",
    "Rúbrica para estudiantes (autoevaluación), formato del documento a tu medida (qué secciones van y en qué orden) y nuevos espacios del Ciclo Orientado: Filosofía, Psicología, Sociología, Economía, Informática y Comunicación."
  ]},
  {id:"2026-10-19-c", fecha:"2026-10-19", items:[
    "Arriba del documento elegís qué ver y descargar: la planificación, una ficha para estudiantes con renglones, los instrumentos de evaluación (rúbrica, lista de cotejo, escala y ticket de salida) o el registro de clase para la residencia.",
    "Nuevo modo «Anual»: reparte los saberes del año en unidades según el calendario escolar de Tucumán, y cada unidad se abre como secuencia o proyecto.",
    "Calendario escolar 2026 de Tucumán: avisa si una fecha cae en feriado o receso y, en las secuencias, calcula la fecha de cada clase según los días que das clase.",
    "En Atención a la diversidad se suman sugerencias del Diseño Universal para el Aprendizaje (DUA), y podés agregar ESI y Educación Ambiental como ejes transversales.",
    "También: logo y encabezado de tu escuela, años del Ciclo Orientado (4.º a 6.º), tamaño de letra y alto contraste, y propuestas de actividades y consignas con Claude."
  ]},
  {id:"2026-10-19-b", fecha:"2026-10-19", items:[
    "Nuevo modo «Secuencia»: planificá de 3 a 10 clases encadenadas sobre un tema. Cada clase se sugiere según los contenidos, se puede editar y abrir como planificación de clase aparte.",
    "«Mis planificaciones»: todas tus planificaciones quedan guardadas en este navegador; podés abrirlas, duplicarlas y pasarlas a otra computadora.",
    "Normativa vigente para planificar (Ley 26.206, Ley provincial 8.391, ESI, Educación Ambiental Integral y más) en Recursos, con el botón «Ver normativa vigente»."
  ]},
  {fecha:"2026-10-19", items:[
    "Se sumó la normativa vigente para planificar: Ley de Educación Nacional 26.206, Ley provincial 8.391, ESI, Educación Ambiental Integral, Secundaria Federal 2030 y el Plan de Alfabetización de Tucumán (que incluye 1.º año del Ciclo Básico). Está en Recursos, con el botón «Ver normativa vigente».",
    "La Ley 26.206 sigue vigente. El proyecto de Ley de Libertad Educativa que difundió el Gobierno nacional en diciembre de 2025 sigue en debate y no fue aprobado (información disponible a septiembre de 2026).",
    "Recursos nuevos para Ciencias Naturales: CanSat Argentina de la CONAE (proyectos con sensores de presión y temperatura) y la colección de Educ.ar «Las Ciencias Naturales y la Matemática»."
  ]}
];
