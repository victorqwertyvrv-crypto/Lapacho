/* ============================================================
   Versión 62: más situaciones en «¿Me corresponde?»
   Ausencias y licencias, el cargo y el sueldo, el aula y las familias, y una sección para directivos.
   Cada situación trae la norma (solo si se leyó su texto), una frase para decir, qué dejar por escrito
   y a quién acudir. Lo que no se pudo comprobar en una norma publicada queda marcado.
   ============================================================ */
const DER_REVISION_62 = "2026-11-11";
Object.assign(DER_NORMAS, {
  d505:{n:"Régimen de licencias docentes (Decreto 505/14 MGEyJ de 1996)", u:LIC_URL, f:"Registro Oficial de Leyes y Decretos de Tucumán. Los días y artículos son los que usa «Licencias y feriados»."},
  estc:{n:"Estatuto del Docente de Tucumán, texto consolidado (Ley 3470)", u:"https://iesfa-tuc.infd.edu.ar/sitio/upload/Estatuto_Docente.tuc.pdf", f:"Copia del texto consolidado publicada por un instituto de formación docente de la Provincia. Leído el 11/11/2026."},
  l25273:{n:"Ley 25.273 de inasistencias por embarazo y lactancia", u:"https://digesto.catamarca.gob.ar/media/genero/Ley25273.pdf", f:"Ley nacional. Copia publicada en un digesto oficial provincial."},
  ccc:{n:"Código Civil y Comercial de la Nación", u:"https://repositorio.uca.edu.ar/bitstream/123456789/8439/1/responsabilidad-civil-establecimientos-educativos.pdf", f:"El art. 1767 está transcripto y explicado en este trabajo de la Universidad Católica Argentina. El texto oficial está en Infoleg."},
  cfe311:{n:"Res. CFE 311/16", u:"https://www.bnm.me.gov.ar/giga1/normas/RCFE_311-16.pdf", f:"Consejo Federal de Educación. Biblioteca Nacional de Maestros."}
});
const DER_G = [["ped", "Pedidos de la dirección"], ["aus", "Ausencias y licencias"], ["car", "Tu cargo y tu legajo"], ["aul", "En el aula y con las familias"], ["dir", "Si sos directivo"]];
DER_SIT.forEach(x => { if (!x.g) x.g = "ped"; });
DER_SIT.push(
  /* ---------- Ausencias y licencias ---------- */
  {id:"enfermo", g:"aus", t:"Estoy enfermo y no puedo ir a dar clase", k:"si", lic:true,
    res:"Te corresponde la licencia por enfermedad de corto tratamiento: hasta 30 días corridos por año calendario, con goce íntegro.",
    por:["El régimen de licencias la prevé para titulares; lo que pasa de 30 días en el año es sin goce.", "Si sos suplente o contratado también son hasta 30 días con goce; después, las inasistencias por enfermedad se justifican sin goce.", "No pudimos leer en una fuente oficial con cuánta anticipación hay que avisar ni cómo se pide hoy el control médico: preguntalo en secretaría."],
    r:[["d505", "art. 10, inc. a, y arts. 38 y 39"], ["est", "art. 6, inc. 12"]],
    hacer:["Avisá a la escuela apenas sepas que no vas, por el canal que usen, y guardá el mensaje.", "Pedí el certificado médico el mismo día.", "Presentá el pedido de licencia como te indique secretaría y quedate con el comprobante."],
    decir:"Hoy no puedo asistir por enfermedad. Pido licencia por corto tratamiento, art. 10, inc. a, del régimen de licencias. Presento el certificado por la vía que me indiquen.",
    escrito:["El aviso, con día y hora.", "El certificado médico y el comprobante del pedido de licencia."],
    acudir:["Secretaría de la escuela", "Tu gremio, si te la niegan o te descuentan"],
    nota:{asunto:"Licencia por enfermedad", pedido:"solicitar licencia por enfermedad de corto tratamiento desde el ____ hasta el ____, conforme al régimen de licencias (Decreto 505/14, art. 10, inc. a), y acompañar el certificado médico"}},
  {id:"famenf", g:"aus", t:"Tengo que cuidar a un familiar enfermo", k:"si", lic:true,
    res:"Te corresponden hasta 10 días hábiles por año con goce. Se puede prorrogar hasta 30 días hábiles más, sin goce.",
    por:["El régimen pide una certificación médica oficial y que la atención sea personal y directa.", "Si el familiar tiene una discapacidad hay una licencia aparte, más larga (art. 25)."],
    r:[["d505", "arts. 24 y 25"]],
    hacer:["Avisá a la escuela y pedí el certificado del familiar.", "Preguntá en secretaría cómo se tramita hoy la certificación médica.", "Presentá el pedido y guardá el comprobante."],
    decir:"Necesito ausentarme para atender a un familiar enfermo. Pido la licencia del art. 24 del régimen de licencias y presento la certificación.",
    escrito:["El aviso y el certificado médico del familiar.", "El comprobante del pedido."],
    acudir:["Secretaría de la escuela", "Tu gremio"],
    nota:{asunto:"Licencia por atención de familiar enfermo", pedido:"solicitar licencia por atención de familiar enfermo desde el ____ hasta el ____, conforme al régimen de licencias (Decreto 505/14, art. 24), y acompañar la certificación correspondiente"}},
  {id:"duelo", g:"aus", t:"Falleció un familiar", k:"si", lic:true,
    res:"Te corresponde licencia por duelo con goce íntegro. Los días dependen del parentesco.",
    por:["Cónyuge, hijos o padres: 5 días corridos. Hermanos, suegros o hijos políticos: 2 días. Abuelos, nietos o hermanos políticos: 1 día.", "Si el sepelio es fuera de la provincia se suman 2 días.", "La documentación se presenta dentro de las 48 horas."],
    r:[["d505", "art. 23, inc. c"]],
    hacer:["Avisá a la escuela.", "Al volver, presentá la partida o la constancia dentro de las 48 horas."],
    decir:"Falleció un familiar directo. Tomo la licencia por duelo del art. 23, inc. c, y presento la constancia al reintegrarme.",
    escrito:["El aviso.", "La constancia de fallecimiento y el vínculo."],
    acudir:["Secretaría de la escuela"], nota:null},
  {id:"rendir", g:"aus", t:"Tengo que rendir un examen o integrar una mesa en otra institución", k:"si", lic:true,
    res:"Para rendir finales de nivel superior o universitario: 3 días hábiles por examen, hasta 12 por año, con goce. Para integrar mesas o jurados: hasta 10 días por año, si hay superposición horaria.",
    por:["Las dos se piden con 5 días de anticipación.", "Para la de examen, el comprobante se presenta dentro de los 5 días hábiles del reintegro."],
    r:[["d505", "arts. 27 y 28"]],
    hacer:["Pedila por escrito 5 días antes, con la fecha del examen o de la mesa.", "Pedí la constancia el día del examen.", "Entregala al reintegrarte y guardá una copia."],
    decir:"El día ____ rindo un final. Pido la licencia por examen del art. 27, con los 5 días de anticipación que fija el régimen.",
    escrito:["El pedido con fecha de presentación.", "La constancia de examen o de integración de la mesa."],
    acudir:["Secretaría de la escuela"],
    nota:{asunto:"Licencia por examen", pedido:"solicitar licencia por examen para el día ____, conforme al régimen de licencias (Decreto 505/14, art. 27), y comprometerme a presentar el comprobante dentro de los cinco días hábiles del reintegro"}},
  {id:"personal", g:"aus", t:"Necesito faltar por un asunto personal", k:"si", lic:true,
    res:"Tenés la justificación por asuntos particulares: hasta 1 por mes y 5 por año, con goce.",
    por:["Si es previsible, se pide con 2 días de anticipación.", "El régimen también justifica la citación de una autoridad judicial o administrativa, la donación de sangre y la fuerza mayor comprobada."],
    r:[["d505", "art. 51"]],
    hacer:["Pedila por escrito con 2 días de anticipación si podés preverlo.", "Llevá la cuenta: «Licencias y feriados» te dice cuántas te quedan."],
    decir:"El día ____ necesito ausentarme por asuntos particulares, art. 51, inc. 6. Es la primera del mes.",
    escrito:["El pedido con fecha."],
    acudir:["Secretaría de la escuela"],
    nota:{asunto:"Justificación de inasistencia", pedido:"solicitar la justificación de mi inasistencia del día ____ por asuntos particulares, conforme al régimen de licencias (Decreto 505/14, art. 51, inc. 6)"}},
  /* ---------- Tu cargo y tu legajo ---------- */
  {id:"titular", g:"car", t:"Soy interino o suplente y se presenta el titular", k:"si",
    res:"Sí corresponde el cese: el Estatuto lo prevé. Lo que podés exigir es que se haga por escrito y con la fecha exacta.",
    por:["El interino cesa cuando se presenta el titular, cuando se suprime el cargo o por una sanción.", "El suplente ocupa el lugar mientras dura la licencia o la ausencia del titular."],
    r:[["estc", "art. 18, incs. 2 y 3"]],
    hacer:["Pedí la notificación del cese por escrito, con fecha.", "Pedí la constancia de servicios por el tiempo trabajado: suma para tu puntaje.", "Controlá que el último sueldo incluya los días trabajados."],
    decir:"Entiendo que corresponde el cese. Necesito la notificación por escrito con la fecha y mi constancia de servicios.",
    escrito:["La notificación del cese.", "La constancia de servicios."],
    acudir:["Secretaría de la escuela", "Junta de Clasificación, por el cómputo de los servicios", "Tu gremio"],
    nota:{asunto:"Cese y constancia de servicios", pedido:"solicitar la notificación por escrito de mi cese, con indicación de la fecha y la causa, y la constancia de los servicios prestados, conforme al Estatuto del Docente (Ley 3470), art. 18"}},
  {id:"cierre", g:"car", t:"Cierran mi curso o suprimen mis horas", k:"dep",
    res:"Si sos titular, no te quedás sin sueldo de un día para el otro: el Estatuto prevé la disponibilidad con goce de sueldo, hasta un año, y un nuevo destino con intervención de la Junta. Si sos interino, la supresión del cargo es causa de cese.",
    por:["La disponibilidad con goce rige cuando se clausura la escuela o se suprime el cargo o las horas del titular.", "Para el interino, la supresión del cargo figura entre las causas de cese."],
    r:[["estc", "arts. 8 y 18, inc. 2"], ["est", "art. 6, inc. 1"]],
    hacer:["Pedí el acto administrativo que dispone el cierre o la supresión.", "Si sos titular, pedí por escrito que se te declare en disponibilidad y se te dé nuevo destino.", "Consultá a tu gremio antes de firmar una reubicación que no te convenga."],
    decir:"Necesito copia de la resolución que suprime las horas. Soy titular: pido que se aplique el art. 8 del Estatuto.",
    escrito:["La copia de la resolución.", "Tu pedido de disponibilidad y nuevo destino, con sello de recibido."],
    acudir:["Dirección y supervisión", "Junta de Clasificación", "Tu gremio"],
    nota:{asunto:"Supresión de horas o cargo", pedido:"solicitar copia del acto administrativo que dispone la supresión de mis horas o cargo y, en mi carácter de titular, que se me declare en disponibilidad con goce de sueldo y se me asigne nuevo destino, conforme al Estatuto del Docente (Ley 3470), art. 8"}},
  {id:"concepto", g:"car", t:"No estoy de acuerdo con mi calificación anual o con algo de mi legajo", k:"si",
    res:"Tenés derecho a conocer tu legajo y a impugnarlo. Contra la calificación anual hay un recurso de reposición, con apelación en subsidio, dentro de los 5 días hábiles.",
    por:["El Estatuto te reconoce el derecho a conocer lo que figura en tu legajo y a pedir que se corrija.", "El plazo es corto: 5 días hábiles desde que te notificás."],
    r:[["estc", "arts. 44 y 45"]],
    hacer:["Al notificarte, anotá la fecha al lado de tu firma y aclará que no prestás conformidad.", "Pedí copia.", "Presentá el recurso dentro de los 5 días hábiles, con las pruebas."],
    decir:"Me notifico y no presto conformidad. Voy a presentar el recurso dentro del plazo del art. 45.",
    escrito:["La fecha de notificación.", "El recurso, con sello de recibido."],
    acudir:["Dirección", "Junta de Clasificación", "Tu gremio"],
    nota:{asunto:"Recurso contra la calificación anual", pedido:"interponer recurso de reposición, con apelación en subsidio, contra la calificación anual de la que me notifiqué el ____, conforme al Estatuto del Docente (Ley 3470), art. 45, por los fundamentos que expongo"}},
  {id:"apercibir", g:"car", t:"Me aplicaron una amonestación o un apercibimiento", k:"dep",
    res:"El superior jerárquico puede aplicar esas dos sanciones, y vos podés recurrirlas. De la suspensión en adelante hace falta un sumario previo.",
    por:["El Estatuto ordena las sanciones de menor a mayor: amonestación, apercibimiento por escrito, suspensión, traslado, retrogradación, cesantía y exoneración.", "Contra la amonestación y el apercibimiento hay reposición y apelación, con dictamen de la Junta de Disciplina.", "Nadie puede recibir las sanciones mayores sin sumario y sin haberse defendido."],
    r:[["estc", "arts. 9 y 56 a 61"], ["cn", ""]],
    hacer:["Pedí la sanción por escrito, con los hechos y la norma.", "Firmá con fecha y, si no estás de acuerdo, aclaralo.", "Preguntale hoy mismo a tu gremio el plazo para recurrir: no lo dejes pasar."],
    decir:"Necesito la sanción por escrito, con los hechos que se me atribuyen. Me notifico sin prestar conformidad.",
    escrito:["La sanción y la fecha de notificación.", "Tu recurso, con sello de recibido."],
    acudir:["Tu gremio", "Junta de Disciplina, por medio del recurso"],
    nota:{asunto:"Recurso contra una sanción", pedido:"interponer recurso de reposición, con apelación en subsidio, contra la sanción de la que me notifiqué el ____, conforme al Estatuto del Docente (Ley 3470), arts. 56 a 61, por los fundamentos que expongo"}},
  {id:"sueldo", g:"car", t:"Me liquidaron mal el sueldo o me descontaron un día", k:"dep", sin:true,
    res:"Tenés derecho a que te expliquen cada descuento. Pedí el detalle por escrito antes de discutir.",
    por:["La ley te reconoce el derecho a un salario justo.", "No encontramos publicado el trámite de reclamo de haberes ni sus plazos: preguntalos en secretaría o en tu gremio."],
    r:[["l8391", "art. 104, inc. 2"]],
    hacer:["Compará el recibo con el del mes anterior y marcá el concepto que cambió.", "Si el descuento es por una inasistencia, buscá el comprobante de la licencia o de la justificación.", "Presentá el reclamo por escrito, con copia del recibo."],
    decir:"En el recibo de ____ figura un descuento que no entiendo. Necesito saber a qué día y a qué concepto corresponde.",
    escrito:["Copia del recibo.", "El reclamo, con sello de recibido."],
    acudir:["Secretaría de la escuela", "Tu gremio"],
    nota:{asunto:"Reclamo por liquidación de haberes", pedido:"solicitar que se me informe por escrito el concepto y la fecha a los que corresponde el descuento que figura en mi recibo de ____ y, de no corresponder, que se rectifique la liquidación"}},
  /* ---------- En el aula y con las familias ---------- */
  {id:"accidente", g:"aul", t:"Un estudiante se lastimó estando a mi cargo", k:"dep",
    res:"Ante la familia responde, en primer lugar, el titular de la escuela: su responsabilidad es objetiva y debe tener seguro. A vos se te puede reclamar en lo personal solo si hubo culpa o dolo de tu parte.",
    por:["El Código Civil y Comercial hace responsable al titular del establecimiento por el daño que causen o sufran los alumnos menores de edad mientras están, o deben estar, bajo el control de la autoridad escolar.", "El titular solo se libera si prueba el caso fortuito, y está obligado a contratar un seguro.", "La regla no se aplica al nivel superior ni al universitario."],
    r:[["ccc", "art. 1767"], ["l26206", "art. 67, obligaciones, inc. e"]],
    hacer:["Atendé al estudiante y no dejes solo al resto del grupo: pedí ayuda.", "Avisá enseguida a la dirección y seguí el protocolo de accidentes de la escuela. Si no lo conocés, pedilo.", "El mismo día, pedí que se labre el acta: hora, lugar, qué pasó, quién estaba, qué se hizo y a qué hora se avisó a la familia."],
    decir:"Quiero que el acta se labre hoy, con la hora, lo que pasó y lo que hicimos, y necesito una copia.",
    escrito:["El acta del accidente, con copia para vos.", "Una entrada en tu bitácora con tu relato y los testigos."],
    acudir:["Dirección", "Tu gremio, si recibís un reclamo o una citación"],
    nota:{asunto:"Accidente escolar", pedido:"informar el accidente ocurrido el ____ a las ____ h con el/la estudiante ____, dejar constancia de las medidas adoptadas y solicitar copia del acta labrada y de la denuncia al seguro del establecimiento"}},
  {id:"embarazo", g:"aul", t:"Una estudiante embarazada o que es madre falta mucho", k:"si",
    res:"Corresponde justificarle las inasistencias: la ley nacional le da un régimen especial. No significa promoción automática.",
    por:["Tiene 30 inasistencias justificadas, antes o después del parto, con certificado médico.", "Durante la lactancia puede retirarse una hora por día, por seis meses.", "Tiene que cumplir con las evaluaciones: lo que cambia es la asistencia, no la acreditación."],
    r:[["l25273", "arts. 2, 3 y 4"]],
    hacer:["Avisá a preceptoría y a la dirección para que se aplique el régimen.", "Acordá con ella cómo recupera los contenidos y las evaluaciones.", "Dejá registrado el acuerdo."],
    decir:"A esta estudiante le corresponde el régimen de la Ley 25.273. Propongo acordar cómo recupera los trabajos.",
    escrito:["El acuerdo de recuperación, en tu bitácora o en el libro de temas."],
    acudir:["Preceptoría y dirección", "Equipo de orientación, si la escuela tiene"], nota:null},
  {id:"reclamo", g:"aul", t:"Una familia me reclama por una nota", k:"dep",
    res:"Tienen derecho a saber cómo se evaluó. Vos tenés que poder mostrar los criterios, los instrumentos y las devoluciones. No tenés que cambiar la nota por la presión.",
    por:["Los estudiantes tienen derecho a ser evaluados con criterios rigurosos y a conocerlos.", "El Diseño Curricular de Tucumán pide explicitar los criterios al comienzo y dar devoluciones."],
    r:[["l26206", "art. 126, inc. e"], ["l8391", "art. 100, inc. 3"]],
    hacer:["Atendelos en la escuela, con cita y, si podés, con alguien del equipo directivo.", "Llevá los criterios, los trabajos corregidos y el registro de notas.", "Si queda un compromiso (un recuperatorio, una revisión), anotalo y que lo firmen."],
    decir:"Con gusto les muestro cómo se evaluó. Coordinemos una reunión en la escuela para ver los trabajos y los criterios.",
    escrito:["El acta de la reunión o una entrada en tu bitácora.", "Los criterios de evaluación con la fecha en que los comunicaste."],
    acudir:["Dirección o asesoría pedagógica"],
    nota:{asunto:"Reunión con una familia por la calificación", pedido:"informar el reclamo recibido el ____ por la calificación del/de la estudiante ____, adjuntar los criterios e instrumentos de evaluación utilizados y solicitar que la reunión con la familia se realice en la institución, con presencia de un integrante del equipo directivo"}},
  {id:"agresion", g:"aul", t:"Un estudiante o un familiar me insulta, me amenaza o me agrede", k:"no", sin:true, sinTxt:"No encontramos un protocolo provincial publicado para agresiones a docentes. Por eso conviene que todo quede en un acta el mismo día.",
    res:"No tenés que tolerarlo. La escuela tiene que intervenir y vos tenés derecho a trabajar en condiciones dignas y seguras.",
    por:["La ley te reconoce condiciones laborales dignas y de seguridad.", "Si quien agrede es un estudiante, se trabaja con el acuerdo de convivencia: sanciones graduales, con derecho a ser escuchado."],
    r:[["l8391", "art. 104, inc. 6"], ["l26892", ""]],
    hacer:["No respondas en el momento: salí de la situación y pedí la presencia de un directivo.", "Pedí que se labre un acta el mismo día.", "Si hubo amenazas o golpes, podés hacer la denuncia: pedí que la dirección y tu gremio te acompañen."],
    decir:"Así no puedo seguir la conversación. La retomamos en dirección, con un directivo presente.",
    escrito:["El acta, con hora, lugar, palabras textuales y testigos.", "Capturas de pantalla, si fue por mensajes."],
    acudir:["Dirección", "Tu gremio", "911, si hay riesgo en el momento"],
    nota:{asunto:"Agresión sufrida en la escuela", pedido:"informar la agresión sufrida el ____ a las ____ h, solicitar que se labre el acta correspondiente y que se adopten las medidas necesarias para resguardar mi integridad, conforme a la Ley 8391, art. 104, inc. 6"}},
  {id:"celular", g:"aul", t:"Un estudiante no guarda el celular en clase", k:"dep", sin:true, sinTxt:"No encontramos el texto oficial que regule los celulares en las escuelas de Tucumán. Lo que rige es el acuerdo de convivencia de tu escuela: pedilo si no lo tenés.",
    res:"Aplicá lo que diga el acuerdo de convivencia de tu escuela. No revises el contenido del teléfono.",
    por:["Las normas de convivencia las define cada escuela con participación de la comunidad, y las sanciones tienen que ser graduales.", "Sobre el uso de celulares en las escuelas de Tucumán solo encontramos notas de prensa, no un texto oficial: confirmá en la escuela qué rige.", "Lo que hay dentro del teléfono es parte de la intimidad del estudiante."],
    r:[["l26892", ""], ["l26061", ""]],
    hacer:["Recordá la regla del acuerdo de convivencia, sin discutir delante del grupo.", "Si la escuela prevé que el celular se guarde, que lo guarde el estudiante o se lo entregue a preceptoría, según el acuerdo.", "Si se repite, registralo y avisá a preceptoría."],
    decir:"La regla del curso es que el celular se guarda mientras trabajamos. Guardalo y seguimos.",
    escrito:["El registro, si se repite."],
    acudir:["Preceptoría", "Dirección, si el acuerdo de convivencia no dice nada"], nota:null},
  {id:"apoyo", g:"aul", t:"Tengo un estudiante con discapacidad y no me dieron el PPI ni apoyo", k:"si",
    res:"Corresponde pedirlo: el proyecto pedagógico individual se elabora en equipo, no lo arma un docente solo.",
    por:["La resolución federal pide que el PPI se construya entre la escuela, los equipos de apoyo y la familia, con base en el diseño curricular del año.", "Tenés derecho a contar con el soporte didáctico necesario para la tarea."],
    r:[["cfe311", "art. 17"], ["l8391", "art. 104, inc. 11"]],
    hacer:["Pedí por escrito el PPI vigente o la reunión para armarlo.", "Mientras tanto, registrá los ajustes que ya hacés en clase.", "Usá «PPI» en Lapacho para dejar tu parte lista."],
    decir:"Para evaluar bien a este estudiante necesito el PPI o la reunión con el equipo de apoyo. ¿Cuándo la hacemos?",
    escrito:["El pedido, con fecha.", "Los ajustes que aplicás, en tu planificación."],
    acudir:["Dirección o asesoría pedagógica", "Equipo de orientación o docente de apoyo"],
    nota:{asunto:"Proyecto pedagógico individual", pedido:"solicitar el proyecto pedagógico individual vigente del/de la estudiante ____ o, de no existir, que se convoque a la reunión con el equipo de apoyo y la familia para su elaboración, conforme a la Res. CFE 311/16, art. 17"}},
  /* ---------- Si sos directivo ---------- */
  {id:"d-pedir", g:"dir", t:"Qué puedo pedirle a un docente, y cómo", k:"si",
    res:"Podés dar indicaciones técnicas y pedir lo que hace al proyecto institucional, dentro de la jornada. Por escrito y con la norma, el pedido se cumple mejor y te cubre.",
    por:["El docente debe respetar las indicaciones técnicas de la autoridad y participar del proyecto institucional.", "Fuera del horario rige el derecho a la desconexión: solo cabe una emergencia institucional justificada."],
    r:[["est", "art. 5, inc. 4"], ["l8391", "art. 105, inc. 4"], ["l9897", "art. 3"]],
    hacer:["Hacé el pedido por un canal institucional y dentro del horario.", "Decí qué se pide, para cuándo y con qué norma o acuerdo.", "Si es una tarea extra, aclará en qué horas se computa."],
    decir:"Te lo pido por escrito para que quede claro qué necesito y para cuándo. Si algo no te cierra, lo vemos.",
    escrito:["El pedido en el cuaderno de comunicaciones o por nota, con notificación."],
    acudir:["Supervisión, si hay dudas sobre la norma"], nota:null},
  {id:"d-fuera", g:"dir", t:"Necesito avisar algo fuera del horario", k:"dep",
    res:"Solo si es una emergencia institucional y podés justificarla. El resto espera a la jornada siguiente.",
    por:["La ley de desconexión protege la franja que va desde una hora después de terminar la jornada hasta una hora antes de la siguiente.", "En febrero de 2026 la ley seguía sin reglamentar: no hay una lista oficial de qué es emergencia."],
    r:[["l9897", "art. 3"]],
    hacer:["Programá el mensaje para que salga en horario.", "Si es una emergencia, decilo en el mensaje y explicá por qué.", "Acordá con el equipo un único canal para urgencias."],
    decir:"Les escribo fuera de horario porque es una emergencia: ____. No hace falta responder más que esto.",
    escrito:["El motivo de la urgencia, en el mismo mensaje."],
    acudir:["Supervisión"], nota:null},
  {id:"d-incumple", g:"dir", t:"Un docente falta seguido o no cumple", k:"dep",
    res:"Podés aplicar amonestación o apercibimiento por escrito. Para una suspensión o más hace falta sumario, y no lo resolvés vos.",
    por:["El Estatuto reserva al superior jerárquico las dos sanciones menores y exige sumario previo para las demás.", "Toda sanción supone que el docente conoció los hechos y pudo defenderse.", "Antes de sancionar conviene descartar que las ausencias sean licencias o justificaciones que el régimen reconoce."],
    r:[["estc", "arts. 9 y 56 a 61"], ["d505", ""]],
    hacer:["Registrá los hechos con fecha: qué pasó y qué se había pedido.", "Hablá primero con el docente y dejá constancia de la reunión.", "Si sancionás, hacelo por escrito, con los hechos y la norma, y notificá con copia.", "Si es grave, elevá el informe a la supervisión."],
    decir:"Quiero que revisemos estas fechas. Antes de decidir nada necesito escuchar tu explicación y dejarla asentada.",
    escrito:["El acta de la reunión, con el descargo del docente.", "La sanción, con su notificación."],
    acudir:["Supervisión", "Asesoría legal del Ministerio, por medio de la supervisión"], nota:null},
  {id:"d-observar", g:"dir", t:"Quiero observar clases y pedir planificaciones", k:"si",
    res:"Te corresponde: es parte de la orientación técnica. La observación vale más, y se discute menos, si avisás qué vas a mirar y devolvés por escrito.",
    por:["El docente debe cumplir los diseños curriculares y respetar las indicaciones técnicas.", "También tiene derecho a ser evaluado con criterios objetivos y fundamentados."],
    r:[["est", "art. 5, inc. 4"], ["l8391", "art. 104, incs. 1 y 10"]],
    hacer:["Avisá con anticipación y compartí los criterios.", "Hacé la devolución por escrito, con lo logrado y lo que hay que ajustar.", "Dejá lugar para que el docente escriba su opinión."],
    decir:"La semana que viene paso por tu clase. Voy a mirar ____ y después te hago la devolución por escrito.",
    escrito:["La planilla de observación, firmada por los dos."],
    acudir:["Supervisión"], nota:null},
  {id:"d-queja", g:"dir", t:"Una familia se queja de un docente", k:"dep",
    res:"Recibí la queja, pero no resuelvas sin escuchar al docente: tiene derecho a conocer de qué se lo acusa y a responder.",
    por:["El Estatuto y la Constitución garantizan la defensa.", "Si la queja toca la integridad de un estudiante, primero va la protección del estudiante y el protocolo de situaciones complejas."],
    r:[["estc", "art. 9"], ["cn", ""], ["l26061", ""]],
    hacer:["Pedí la queja por escrito o labrá un acta con lo que dice la familia.", "Dale traslado al docente y recibí su respuesta por escrito.", "Citá a las partes por separado antes de juntarlas.", "Cerrá con un acta que diga qué se acordó."],
    decir:"Tomo nota de lo que plantean. Voy a hablar con el docente y los vuelvo a citar el día ____ con una respuesta.",
    escrito:["La queja, la respuesta del docente y el acta de cierre."],
    acudir:["Supervisión", "Equipo de orientación"], nota:null},
  {id:"d-accidente", g:"dir", t:"Hubo un accidente con un estudiante en la escuela", k:"si",
    res:"La escuela responde ante la familia aunque nadie haya tenido la culpa. Te toca activar el protocolo, avisar a la familia, dejar el acta y dar aviso al seguro.",
    por:["El titular del establecimiento responde por el daño que sufran o causen los alumnos menores mientras están bajo el control de la autoridad escolar, y solo se libera por caso fortuito.", "El seguro de responsabilidad civil es obligatorio."],
    r:[["ccc", "art. 1767"]],
    hacer:["Asegurá la atención del estudiante y el aviso a la familia, con la hora.", "Labrá el acta el mismo día, con el relato de quienes estaban.", "Dale copia al docente a cargo.", "Informá a la supervisión y hacé la denuncia al seguro como indique el Ministerio."],
    decir:"Lo primero es la atención. Ya avisamos a la familia a las ____ y ahora dejamos todo asentado en el acta.",
    escrito:["El acta, el aviso a la familia y la denuncia al seguro."],
    acudir:["Supervisión", "Servicio de emergencias: 107"], nota:null}
);
/* La respuesta en pocas palabras, para la lista: la primera parte va destacada */
const DER_RTA = {
  mensajes:["No", ", salvo una emergencia que la autoridad justifique"], extra:["Depende", ": tu obligación es cumplir tu jornada"], actos:["Depende", ": en tu horario, en general sí"],
  cambio:["No", ", salvo los cambios que prevé el Estatuto"], observar:["Sí", ", con criterios claros y una devolución fundamentada"], acta:["Depende", ": firmar suele ser notificarse, no estar de acuerdo"],
  sancion:["Depende", ": antes tenés derecho a defenderte"], edificio:["No", ": trabajar en un lugar seguro es tu derecho"], propios:["No", ": los recursos los tiene que dar la escuela"],
  gremio:["No", ": agremiarte es un derecho"], nota:["Depende", ": pueden pedirte que la revises, no que inventes una nota"], recreo:["Depende", ": si el grupo queda a tu cargo, no lo dejes solo"],
  licencia:["Depende", " de qué licencia sea y de su artículo"], enfermo:["Sí", ", hasta 30 días corridos por año, con goce"], famenf:["Sí", ", hasta 10 días hábiles por año, con goce"],
  duelo:["Sí", ", de 1 a 5 días según el parentesco"], rendir:["Sí", ", con goce, si lo pedís 5 días antes"], personal:["Sí", ", 1 día por mes y hasta 5 por año, con goce"]
};
Object.assign(DER_RTA, {
  titular:["Sí", ", corresponde el cese, por escrito y con fecha"], cierre:["Depende", ": si sos titular, hay disponibilidad con goce de sueldo"], concepto:["Sí", ", podés recurrirla dentro de los 5 días hábiles"],
  apercibir:["Depende", ": la dirección puede aplicarla y vos, recurrirla"], sueldo:["Depende", ": pedí por escrito el detalle del descuento"], accidente:["Depende", ": ante la familia responde primero el titular de la escuela"],
  embarazo:["Sí", ", corresponde justificarle 30 inasistencias"], reclamo:["Depende", ": tienen derecho a saber cómo evaluaste"], agresion:["No", ", y la escuela tiene que intervenir"],
  celular:["Depende", " del acuerdo de convivencia de tu escuela"], apoyo:["Sí", ", corresponde pedirlo: el PPI se arma en equipo"],
  "d-pedir":["Sí", ", dentro de la jornada y mejor por escrito"], "d-fuera":["Depende", ": solo si es una emergencia que puedas justificar"], "d-incumple":["Depende", ": amonestación o apercibimiento; para más, sumario"],
  "d-observar":["Sí", ", y conviene avisar qué vas a mirar"], "d-queja":["Depende", ": primero escuchá al docente"], "d-accidente":["Sí", ", la escuela responde aunque nadie tenga la culpa"]
});
/* Frases para los pedidos de la dirección, que no traían */
const DER_DECIR = {
  mensajes:"Recibí el mensaje y lo respondo mañana, en mi horario de trabajo. Si es una emergencia de la escuela, contame cuál.",
  extra:"¿Me lo pasan por escrito, con la norma y cómo se computa ese tiempo? Así veo cómo organizarme.",
  actos:"Es fuera de mi horario. ¿Es obligatorio? Necesito saber con qué norma y cómo se compensa.",
  cambio:"Antes de responder necesito una copia de la resolución o disposición que ordena el cambio.",
  observar:"¿Qué se va a mirar y con qué criterios? Después me gustaría tener la devolución por escrito.",
  acta:"Necesito leerla antes de firmar y llevarme una copia. Me notifico, pero no presto conformidad.",
  sancion:"Antes de responder necesito por escrito los hechos, la norma y el plazo para hacer mi descargo.",
  edificio:"El aula tiene un problema de seguridad. Lo informo por escrito y necesito saber qué se va a hacer y cuándo.",
  propios:"Para hacer esa tarea, ¿qué equipo y qué canal de la escuela puedo usar?",
  gremio:"Participar de mi gremio es un derecho. Si hay una objeción, la necesito por escrito.",
  nota:"Te muestro los criterios y los trabajos. Si hay que cambiar la nota, necesito el pedido por escrito y con su fundamento.",
  recreo:"Hoy me quedo con el grupo hasta que llegue quien corresponda. Si va a ser habitual, necesito la indicación por escrito.",
  licencia:"Necesito la negativa por escrito, con el artículo en que se basa."
};
DER_SIT.forEach(x => { if (!x.decir && DER_DECIR[x.id]) x.decir = DER_DECIR[x.id]; });
Object.assign(DER_CORTA, {d505:"Decreto 505/14", l25273:"Ley 25.273", ccc:"Código Civil y Comercial", cfe311:"Res. CFE 311/16"});
const derRta = S => DER_RTA[S.id] || [{si:"Sí", no:"No", dep:"Depende"}[S.k], ""];
/* La palabra grande ya dice sí o no: la explicación no la repite */
const derRes = S => cap(S.res.replace(/^(Sí corresponde|No corresponde|Depende de la licencia): |^No, |^Sí (?=corresponde)/, ""));
function htmlDerSit(S){
  const li = L => L.map(x => `<li>${esc(x)}</li>`).join("");
  return `<article aria-labelledby="der-sit-t"><button type="button" class="linkbtn cv-vol" data-der="volver">Ver otras situaciones</button>
    <h3 class="sal-t" id="der-sit-t" tabindex="-1">${esc(S.t)}</h3>
    <p class="der-rta"><b class="der-p ${S.k}">${derRta(S)[0]}</b> <span>${esc(derRes(S))}</span></p>
    <div class="der-dos"><div>
      <h4 class="ent-h">Qué hacer</h4><ol class="cv-lis">${li(S.hacer)}</ol>
      ${S.decir ? `<h4 class="ent-h">Qué podés decir</h4><blockquote class="der-decir" id="der-decir">${esc(S.decir)}</blockquote>` : ""}
      <div class="cur-bar">${S.nota ? `<button type="button" class="btn btn-sm btn-primary" data-der="nota" data-dersit="${esc(S.id)}">Armar la nota a la dirección</button>` : ""}${S.lic && $("btn-licalc") ? `<button type="button" class="btn btn-sm" data-der="lic">Abrir «Licencias y feriados»</button>` : ""}${S.decir ? `<button type="button" class="btn btn-sm" data-der62="copiar">Copiar la frase</button>` : ""}${$("btn-entregas") ? `<button type="button" class="btn btn-sm" data-der62="bit">Anotarlo en la bitácora</button>` : ""}</div>
      ${S.escrito && S.escrito.length ? `<h4 class="ent-h">Qué dejar por escrito</h4><ul class="cv-lis">${li(S.escrito)}</ul>` : ""}</div>
    <div><h4 class="ent-h">Por qué</h4><ul class="cv-lis">${li(S.por)}</ul>
      ${S.sin ? `<p class="aviso-c">${esc(S.sinTxt || "No encontramos una norma provincial publicada que lo regule con precisión. Por eso conviene pedir la indicación por escrito, con la norma que la fundamenta.")}</p>` : ""}
      <h4 class="ent-h">Las normas</h4><ul class="cv-lis">${S.r.map(x => `<li>${derA(x, derRef(x))}</li>`).join("")}</ul>
      ${S.acudir && S.acudir.length ? `<h4 class="ent-h">A quién acudir</h4><ul class="cv-lis">${S.acudir.map(x => `<li>${esc(x).replace(/\b(911|107)\b/, '<a href="tel:$1">$1</a>')}</li>`).join("")}</ul>` : ""}</div></div></article>`;
}
const htmlDerFila = x => `<li><button type="button" class="tra-fila" data-dersel="${esc(x.id)}"><b>${esc(x.t)}</b><small><b class="der-p ${x.k}">${derRta(x)[0]}</b>${esc(derRta(x)[1])}</small></button></li>`;
/* Todas las palabras tienen que estar, enteras o en parte, en la situación o en su respuesta */
function derBuscar(q){
  const P = norm(q).split(/[^a-z0-9ñ]+/).filter(x => x.length > 1);
  return P.length ? DER_SIT.filter(x => { const t = norm([x.t, derRta(x).join(""), x.res, x.nota ? x.nota.asunto : ""].join(" ")); return P.every(w => t.includes(w)); }) : null;
}
function htmlDerFilas(){
  const L = derBuscar(DER.q), G = k => DER_G.find(x => x[0] === k)[1];
  if (!L) return `<h3 class="ent-h">${esc(G(DER.g))}</h3><ul class="tra-filas">${DER_SIT.filter(x => x.g === DER.g).map(htmlDerFila).join("")}</ul>`;
  if (!L.length) return `<p class="hint">Ninguna situación tiene esas palabras. Probá con una sola, como «acta», «licencia» o «nota».</p>`;
  return DER_G.map(([k, n]) => { const M = L.filter(x => x.g === k); return M.length ? `<h3 class="ent-h">${esc(n)}</h3><ul class="tra-filas">${M.map(htmlDerFila).join("")}</ul>` : ""; }).join("");
}
function pintarDerLista(){
  const L = derBuscar(DER.q); $("der-filas").innerHTML = htmlDerFilas();
  $("der-voz").textContent = L ? (L.length === 1 ? "1 situación" : `${L.length} situaciones`) : "";
  document.querySelectorAll("#derechos [data-derg]").forEach(b => b.setAttribute("aria-pressed", String(!L && b.dataset.derg === DER.g)));
}
function htmlDerPedidos(){
  const S = DER.sel && derPor(DER.sel); if (S) return htmlDerSit(S);
  const hay = !!derBuscar(DER.q);
  return `<div class="der-cons"><div class="der-lado"><div class="f"><label for="der-q">Buscar una situación</label><input id="der-q" type="search" autocomplete="off" placeholder="Ej.: acta, celular, enfermo" value="${esc(DER.q)}"></div>
    <div class="der-ir" role="group" aria-label="Tipo de situación">${DER_G.map(([k, n]) => `<button type="button" data-derg="${k}" aria-pressed="${!hay && k === DER.g}">${esc(n)}</button>`).join("")}</div>
    <p class="sr-only" id="der-voz" role="status"></p></div><div id="der-filas">${htmlDerFilas()}</div></div>`;
}
function derArriba(){ const D = $("derechos"); [D, D.querySelector(".lib-in"), $("der-panel")].forEach(x => { x.scrollTop = 0; }); }
function derIr(sel){
  const antes = DER.sel; DER.sel = sel; renderDerechos(); derArriba();
  const f = sel ? $("der-sit-t") : $("der-panel").querySelector(`[data-dersel="${antes}"]`); if (f) f.focus();
}
function htmlDerAviso(){ return `<p class="hint der-pie">Información orientativa, armada con el texto de cada norma. No reemplaza el asesoramiento de tu gremio ni de un abogado. Revisado el ${esc(fechaCortaIso(DER_REVISION_62))}.</p>`; }
function init72(){
  try {
    const D = $("derechos");
    if (D) D.addEventListener("click", async e => {
      const g = e.target.closest("[data-derg]");
      if (g){ DER.g = g.dataset.derg; DER.q = ""; $("der-q").value = ""; pintarDerLista(); return; }
      const a = e.target.closest("[data-der62]"); if (!a) return;
      const S = DER_SIT.find(x => x.id === DER.sel); if (!S) return;
      if (a.dataset.der62 === "copiar"){
        let ok = false; try { await navigator.clipboard.writeText(S.decir); ok = true; } catch (err) { logSilencioso(err); }
        toast(ok ? "Frase copiada." : "No se pudo copiar: seleccioná el texto y copialo a mano."); return;
      }
      if (a.dataset.der62 === "bit"){ cerrarDialogo("derechos"); try { abrirEntregas("bitacora"); } catch (err) { registrarError("der62-bit", err, "aviso"); } }
    });
  } catch (e) { registrarError("init72", e, "aviso"); }
  try {
    const R = (id, sit, t, d, p, k) => ({id:"der-" + id, k, t, d, a:ctDer("pedidos", sit), dir:true, p});
    CT_RUTAS.push(
      R("enfermo", "enfermo", "Estás enfermo y no podés ir", "Licencia por corto tratamiento: días, goce y qué decir.", [[/(estoy|me siento|amaneci|ando) (enferm\w*|mal|con fiebre|con gripe|engripad\w*)|no puedo ir (a (dar )?clase|a la escuela|a trabajar|manana)|falt(ar|o|e) por enfermedad|certificado medico|parte de enferm\w*|me enferme/, 9]], ["enferm", "fiebre", "gripe", "certif"]),
      R("famenf", "famenf", "Cuidar a un familiar enfermo", "Licencia por atención de familiar: 10 días hábiles con goce.", [[/(mi )?(hij[oa]|mama|papa|madre|padre|espos[oa]|marido|pareja|bebe|familiar)[^.]{0,40}(enferm\w*|internad\w*|operan|operar|operacion|cirugia)|cuidar (a )?(mi|un) (hij[oa]|familiar|mama|papa|madre|padre)|familiar enfermo/, 14]], ["famil"]),
      R("duelo", "duelo", "Falleció un familiar", "Licencia por duelo: días según el parentesco.", [[/(fallecio|murio|se murio|fallecimiento|velorio|sepelio|duelo)/, 9]], ["fallec", "duelo", "velor"]),
      R("rendir", "rendir", "Rendir un final o integrar una mesa", "Licencia por examen: 3 días hábiles por examen, hasta 12 al año.", [[/(tengo que |voy a |debo )?rend(ir|o) (un |el |mi )?(final|examen|parcial|materia)|licencia (por|para) (examen|estudio|rendir)|dia(s)? (por|de) examen|integrar (una |la )?mesa|mesa examinadora|soy jurado/, 9]]),
      R("personal", "personal", "Faltar por un asunto personal", "Asuntos particulares: 1 por mes y 5 por año.", [[/(asunto\w*|razon\w*|motivo\w*) (particular\w*|personal\w*)|dia (particular|personal|por razones particulares)|articulo 51|falt(ar|o) (por|para) (un )?tramite|tengo (un |que hacer un )tramite|citacion (judicial|del juzgado)/, 9]]),
      R("titular", "titular", "Se presenta el titular", "Cese de interinos y suplentes: qué pedir por escrito.", [[/(vuelve|volvio|se presenta|se presento|regresa|se reintegra) (el |la )?titular|me (dieron|dan|van a dar) (de )?(baja|el cese)|\bcese\b|me quedo sin (las )?horas[^.]{0,30}(suplen|interin)|termina (mi|la) suplencia/, 9]]),
      R("cierre", "cierre", "Cierran tu curso o suprimen tus horas", "Disponibilidad con goce para titulares: Estatuto, art. 8.", [[/(cierran|cerraron|cierre de|suprim\w*|fusion\w*|unifican|unificaron|eliminan|eliminaron) (el |la |mi |mis |un |una |las |los )?(curso|cursos|division|divisiones|horas|cargo|seccion)|disponibilidad|me quedo sin (horas|cargo|curso)/, 9]]),
      R("concepto", "concepto", "Tu calificación anual o tu legajo", "Reposición dentro de los 5 días hábiles: Estatuto, art. 45.", [[/(concepto|calificacion) (anual|profesional|docente)|mi concepto|hoja de concepto|me (pusieron|bajaron) (el |un |mal )?concepto|(ver|conocer|impugnar|corregir|error en) (mi |el )?legajo/, 10]]),
      R("apercibir", "apercibir", "Amonestación o apercibimiento", "Quién puede aplicarlos y cómo recurrir.", [[/amonest\w*|me apercib\w*|apercibimiento|recurr(ir|o) (la |una )?sancion|recurso de (reposicion|apelacion)|junta de disciplina/, 10]]),
      R("sueldo", "sueldo", "Sueldo mal liquidado o descuento", "Cómo pedir el detalle y reclamar por escrito.", [[/me (descontaron|descuentan|pagaron mal|pagaron menos|liquidaron mal|deben)|descuento (en|de) (mi |el )?(sueldo|recibo)|(mal|error en la) liquida\w*|no me pagaron|recibo de sueldo|reclamo de haberes/, 9]], ["sueldo", "descont", "liquid"]),
      R("accidente", "accidente", "Un estudiante se lastimó a tu cargo", "Quién responde y qué dejar asentado.", [[/(se|me) (lastimo|golpeo|cayo|corto|quebro|fracturo|accidento|desmayo)|accidente (escolar|en (la |el )?(escuela|aula|recreo|patio|laboratorio|gimnasio))|soy responsable si|responsabilidad civil|me pueden (demandar|hacer juicio)|seguro escolar/, 10]], ["accid", "lastim"]),
      R("embarazo", "embarazo", "Estudiante embarazada o madre", "Inasistencias justificadas: Ley 25.273.", [[/(alumna|estudiante|chica) (esta )?(embarazada|que es madre|mama)|alumna madre|embaraz\w*[^.]{0,40}(falta\w*|inasistenc\w*|asistencia)|ley 25\.?273|lactancia[^.]{0,30}(alumna|estudiante)/, 10]]),
      R("reclamo", "reclamo", "Una familia reclama por una nota", "Qué mostrar y cómo dejar registro de la reunión.", [[/(padre|madre|mama|papa|familia|tutor\w*|padres)[^.]{0,50}(reclam\w*|se quej\w*|protest\w*|discut\w*|no esta de acuerdo)[^.]{0,40}(nota|calificacion|desaprob\w*|aplaz\w*)|(reclam\w*|quej\w*) (de|por) (la |una )?(nota|calificacion)/, 10]]),
      R("agresion", "agresion", "Te insultan, amenazan o agreden", "No tenés que tolerarlo: qué hacer y a quién acudir.", [[/me (insulto|insultaron|amenazo|amenazaron|agredio|agredieron|pego|pegaron|empujo|grito|gritaron|escracharon|escracho|filmo|filmaron)|(alumno|estudiante|padre|madre|familia\w*)[^.]{0,30}me (insult\w*|amenaz\w*|agred\w*|falt\w* el respeto)|agresion (a|al|contra) (un |el |la )?docente/, 10]]),
      R("celular", "celular", "Celular en clase", "Qué podés hacer y qué no.", [[/(no (guarda|deja|suelta|quiere guardar)|usa|usan|con|sacar(le)?|quitar(le)?|reten\w*|secuestr\w*) (el |su |los |sus )?(celular|celulares|telefono|telefonos)[^.]{0,30}(clase|aula|hora)?|puedo (sacar|quitar|retener)(le)? el (celular|telefono)/, 8]]),
      R("apoyo", "apoyo", "Estudiante con discapacidad sin PPI ni apoyo", "Qué pedir y a quién: Res. CFE 311/16.", [[/(no (tengo|me dieron|hay|tiene)|sin|falta) (el |un |la )?(ppi|maestra integradora|docente de apoyo|acompanante|dai|apoyo)[^.]{0,40}|(alumno|estudiante) (con discapacidad|integrado|con cud)[^.]{0,50}(no (tengo|se)|sin|nadie)/, 9]]),
      R("d-pedir", "d-pedir", "Directivos: qué podés pedirle a un docente", "Dentro de la jornada, por escrito y con la norma.", [[/soy (director\w*|vicedirector\w*|directiv\w*|rector\w*)[^.]{0,60}(pedir|exigir|obligar|indicar)|como (director\w*|directiv\w*)[^.]{0,40}puedo (pedir|exigir|obligar)|puedo (obligar|exigir)(le)? a (un|una|los|mis) (docente|profesor)\w*/, 12]]),
      R("d-fuera", "d-fuera", "Directivos: avisar fuera de horario", "Solo ante una emergencia institucional.", [[/(soy|como) (director\w*|vicedirector\w*|directiv\w*)[^.]{0,60}(fuera de horario|a la noche|fin de semana|whatsapp|grupo)/, 12]]),
      R("d-incumple", "d-incumple", "Directivos: un docente falta o no cumple", "Qué sanciones podés aplicar y cuáles requieren sumario.", [[/(un|una|el|la|mi|mis) (docente|profesor|profesora|profe)\w* (falta|faltan|llega tarde|no (cumple|entrega|planifica|viene|firma))|sancionar (a )?(un|una|al) (docente|profesor)\w*|(soy|como) (director\w*|directiv\w*)[^.]{0,50}(sancion\w*|apercib\w*|sumari\w*)/, 12]]),
      R("d-observar", "d-observar", "Directivos: observar clases", "Avisar los criterios y devolver por escrito.", [[/(soy|como) (director\w*|vicedirector\w*|directiv\w*|asesor\w*)[^.]{0,50}(observ\w*|planificacion\w*|carpeta\w*)|quiero observar (la |las |una )?clase/, 12]]),
      R("d-queja", "d-queja", "Directivos: queja de una familia sobre un docente", "Escuchar a las dos partes y dejar actas.", [[/(queja|denuncia|reclamo) (de|contra|sobre) (un|una|el|la) (docente|profesor|profesora)|(familia|padre|madre|mama|papa)\w* (se quej\w*|denunci\w*) (de|a|contra) (un|una|el|la) (docente|profesor)\w*/, 12]]),
      R("d-accidente", "d-accidente", "Directivos: accidente de un estudiante", "Protocolo, acta, familia y seguro.", [[/(soy|como) (director\w*|vicedirector\w*|directiv\w*)[^.]{0,50}(accident\w*|lastim\w*|seguro)|denuncia al seguro|acta de accidente/, 12]])
    );
  } catch (e) { logSilencioso(e); }
}

/* ============================================================
   Versión 63: identidad Lapacho e inicio de escritorio
   La paleta nueva vive en p73.css (solo cuando no hay otro estilo de vista elegido).
   En la computadora, el inicio abre con saludo, fecha y seis accesos; el menú lateral se puede ocultar.
   ============================================================ */
const LP_FLOR = `<svg class="pn-flor" viewBox="0 0 220 160" aria-hidden="true" focusable="false"><g fill="none" stroke="var(--acc-verde)" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M30 160 C70 120 110 110 150 70 C165 55 180 40 205 30"/><path d="M110 105 C120 92 128 86 142 84"/><path d="M160 64 C168 52 176 46 190 46"/></g>${[[150,62,15],[188,40,12],[128,92,11],[205,74,10],[172,96,9]].map(([x,y,r]) => `<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a => `<ellipse cx="0" cy="${-r*0.62}" rx="${r*0.48}" ry="${r*0.66}" fill="var(--lapacho)" opacity=".85" transform="rotate(${a})"/>`).join("")}<circle r="${r*0.22}" fill="#f6d36b"/></g>`).join("")}</svg>`;
const LP_IC = {
  nueva:'<path d="M12 5v14M5 12h14"/>',
  lib:'<path d="M4 5.5h6l2 2h8v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>',
  curso:'<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><path d="M16 5.5a3 3 0 0 1 0 5.6M18 14.6c1.4.7 2.3 2.1 2.6 4.4"/>',
  banco:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  biblio:'<path d="M5 4.5h4v15H5zM10 4.5h4v15h-4zM15.5 5l3.6 1 -3.4 14 -3.5-1"/>',
  ent:'<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 13l2 2 4-4"/>'
};
function htmlInicioDesk(){
  const n = nombreDocente(), D = cdatos(), L = libLeer(), cu = cursosVigentes().length;
  const acc = [
    ["btn-nueva", "nueva", "Nueva planificación", "Clase, secuencia, proyecto o anual", true],
    ["btn-lib", "lib", "Mis planificaciones", L.length ? `${L.length} guardada${L.length === 1 ? "" : "s"}` : "Todavía no guardaste ninguna"],
    ["btn-curso", "curso", "Seguimiento de tus cursos", cu ? `${cu} curso${cu === 1 ? "" : "s"}: asistencia, notas y familias` : "Asistencia, notas y familias"],
    ["btn-banco", "banco", "Recursos didácticos", "Banco de actividades, rutinas y dinámicas"],
    ["btn-biblio", "biblio", "Biblioteca", "Fichas de libros e ideas previas por tema"],
    ["btn-entregas", "ent", "Documentos y entregas", "Notas, constancias y lo que pide la escuela"]
  ].filter(a => $(a[0]));
  return `<section class="pn-hero" aria-labelledby="pn-hero-t">${LP_FLOR}<h2 id="pn-hero-t">¿Qué querés hacer hoy?</h2><p>Lo principal de Lapacho, a un toque.</p></section>
    <nav class="pn-acc" aria-label="Accesos principales">${acc.map(([id, ic, t, s, p]) => `<button type="button" data-proxy="${esc(id)}"${p ? ' class="pn-acc-p"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${LP_IC[ic]}</svg><span><b>${esc(t)}</b><small>${esc(s)}</small></span></button>`).join("")}</nav>`;
}
/* ---------- Tu semana (versión 215): el horario pegado en la carpeta, por turno y por día ---------- */
const LSEM = {off:0};
const lsemMas = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
function lsemLunes(){
  const h = new Date(), dow = h.getDay(), sab = dow === 6 && cursosDeAnio(h.getFullYear()).some(c => horDe(c, isoDe(h)).some(x => +x.dia === 6));
  return lsemMas(lunesDe(h), 7 * (LSEM.off + (dow === 0 || (dow === 6 && !sab) ? 1 : 0)));
}
/* La planificación que corresponde a un curso en una fecha: la clase de ese día, la clase N de una secuencia o la semana N de un proyecto */
const LSEM_F = new Map(); /* las fechas de cada secuencia, que cuestan de calcular, se guardan mientras no cambien */
function lsemFechas(e, v, N, dias, escuela, c){
  const k = `${v.fecha}|${dias}|${N}|${escuela}|${c && (c.horAntes || c.salta) ? JSON.stringify([c.horAntes, c.horario, c.salta]) : ""}|${deEscuelas()}|${JSON.stringify(leerPref().diasEsc || "")}`, x = LSEM_F.get(e.id);
  if (x && x.k === k) return x.f;
  const f = fechasClases(v.fecha, dias, N, escuela, c).fechas.map(isoDe); LSEM_F.set(e.id, {k, f}); return f;
}
function lsemPlan(c, iso, planes){
  for (const e of planes){
    const v = (e.data && e.data.v) || {}, m = e.data.modo;
    if (m === "secuencia"){
      const N = +v.nclases || 5, dias = (v.dias || "").split(",").map(Number).filter(n => n >= 1 && n <= 5), k = !v.fecha || v.fecha > iso ? -1 : lsemFechas(e, v, N, dias, deEscDe(v.institucion, c), c).indexOf(iso);
      if (k > -1) return {id:e.id, t:v.tema || "", d:`Clase ${k + 1} de ${N}`};
    } else if (m === "proyecto"){
      const d0 = fechaDe(v.fecha), N = +v.semanas || 0; if (!d0 || !N || iso < v.fecha) continue;
      const k = lunesProyecto(d0, N).map(isoDe).indexOf(isoDe(lunesDe(fechaDe(iso)))); if (k > -1) return {id:e.id, t:v.nombre || v.tema || "", d:`Semana ${k + 1} de ${N}`};
    } else if (m !== "anual" && v.fecha === iso) return {id:e.id, t:v.tema || "", d:""};
  }
  return null;
}
function lsemDatos(){
  const lun = lsemLunes(), hoy = hoyIso(), M = new Date().getHours() * 60 + new Date().getMinutes(), planes = new Map(), lib = new Map(libLeer().map(e => [e.id, e])), dias = [];
  const de = c => { if (!planes.has(c.id)) planes.set(c.id, (c.planes || []).map(id => lib.get(id)).filter(e => e && e.data)); return planes.get(c.id); };
  for (let k = 0; k < 6; k++){
    const d = lsemMas(lun, k), iso = isoDe(d), dia = d.getDay(), no = sinClases(d), cl = [];
    if (!no) cursosDeAnio(d.getFullYear()).forEach(c => horDe(c, iso).forEach(h => {
      if (+h.dia !== dia) return;
      const nc = sinClases(d, c.escuela);
      const a = minDe(h.ini), b = minDe(h.fin), fin = b != null && a != null && b > a ? b : a == null ? null : a + 80;
      const est = iso < hoy || (iso === hoy && fin != null && M >= fin) ? "fue" : iso === hoy && a != null && M >= a ? "ya" : "falta";
      const tm = (c.temas || []).find(x => x.f === iso && x.tema), pe = perDe(c, iso), ag = (c.agenda || []).filter(x => x.f === iso && x.t);
      cl.push({c, h, a, est, iso, nc, plan:nc ? null : lsemPlan(c, iso, de(c)), tema:tm ? tm.tema : "", pe, ag, turno:a == null || a < 750 ? 0 : a < 1080 ? 1 : 2});
    }));
    cl.sort((x, y) => (x.a || 0) - (y.a || 0));
    if (k < 5 || cl.length) dias.push({d, iso, no, cl, hoy:iso === hoy});
  }
  return {lun, dias};
}
function lsemClase(x){
  if (x.pe && x.pe.lic) return `<div class="lsem-c lsem-sin"><span class="lsem-h">${esc(x.h.ini || "")}</span><b>${esc(x.c.curso)}</b><span class="lsem-m">${esc(nombreMateria(x.c.materia) || "")}</span><span class="lsem-p">De licencia${(x.c.ausencias || []).some(y => y && x.iso >= y.f && x.iso <= (y.h || y.f)) ? ". Dejaste actividades" : ""}</span></div>`;
  /* no hay clases en esa escuela, pero sí en otra: queda a la vista, sin botón */
  if (x.nc) return `<div class="lsem-c lsem-sin"><span class="lsem-h">${esc(x.h.ini || "")}</span><b>${esc(x.c.curso)}</b><span class="lsem-m">${esc(nombreMateria(x.c.materia) || "")}</span><span class="lsem-p">Sin clases en ${esc(x.c.escuela)}: ${esc(x.nc)}</span></div>`;
  const c = x.c, fue = x.est === "fue", tema = fue ? x.tema || (x.plan && x.plan.t) || "" : x.plan ? x.plan.t : "";
  const pie = x.pe ? `Se perdió: ${lcFirst(CL_COR[clMot(x.pe)])}` : fue ? (x.tema ? "" : "Falta el tema en el libro") : x.plan ? x.plan.d : "";
  const que = fue ? "tema" : x.plan ? "abrir" : "nueva";
  return `<button type="button" class="lsem-c lsem-${x.est}${tema ? " lsem-ok" : ""}" data-lsem="${que}" data-cid="${esc(c.id)}" data-iso="${esc(x.iso)}" data-ini="${esc(x.h.ini || "")}"${x.plan ? ` data-plan="${esc(x.plan.id)}"` : ""}>
    <span class="lsem-h">${esc(x.h.ini || "")}${x.est === "ya" ? " ahora" : ""}</span><b>${esc(c.curso)}</b><span class="lsem-m">${esc(nombreMateria(c.materia) || "")}</span>${tema ? `<span class="lsem-t">${esc(tema)}</span>` : ""}${pie ? `<span class="lsem-p">${esc(pie)}</span>` : ""}${!fue && !tema ? `<span class="lsem-n">${x.plan ? "Seguir: falta el tema" : "Planificar"}</span>` : ""}${x.ag.map(a => `<span class="lsem-a">${esc(a.t)}</span>`).join("")}</button>`;
}
function lsemSeguidos(D, j){ let n = 1; while (D[j + n] && D[j + n].no === D[j].no) n++; return n; }
function htmlTuSemana(lista){
  const cs = (cdatos().cursos || []); if (!cs.some(horTiene)) return "";
  const S = lsemDatos(), D = S.dias, ult = D[D.length - 1].d, todas = D.flatMap(x => x.cl), por = todas.filter(x => x.est !== "fue" && !x.nc && !(x.pe && x.pe.lic)), sin = por.filter(x => !x.plan || !x.plan.t).length;
  if (!LSEM.off && !todas.length && !cursosVigentes().some(horTiene)) return "";
  const mes = d => d.toLocaleDateString("es-AR", {month:"long"}), rango = `${S.lun.getDate()}${mes(S.lun) === mes(ult) ? "" : ` de ${mes(S.lun)}`} al ${ult.getDate()} de ${mes(ult)}`;
  const nota = !todas.length ? "Sin clases en tu horario." : !por.length ? (todas.some(x => (x.nc || (x.pe && x.pe.lic)) && x.est !== "fue") ? "No te quedan clases esta semana." : "Las clases de esta semana ya pasaron.") : !sin ? (por.length === 1 ? "La clase que queda está planificada." : `Las ${por.length} clases que quedan están planificadas.`) : por.length === 1 ? "Falta planificar la clase que queda." : sin === por.length ? `Falta planificar las ${sin} clases.` : `Falta planificar ${sin} de ${por.length} clases.`;
  const cab = `<div class="lsem-cab"><div><h2 id="lsem-t">Tu semana</h2><p><span>${esc(rango)}.</span> <b>${nota}</b></p></div><div class="lsem-nav">${LSEM.off ? `<button type="button" class="btn btn-sm" data-lsem="ir" data-n="0">Esta semana</button>` : ""}<button type="button" class="btn btn-sm lsem-f" data-lsem="ir" data-n="${LSEM.off - 1}" data-lado="a" aria-label="Semana anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="btn btn-sm lsem-f" data-lsem="ir" data-n="${LSEM.off + 1}" data-lado="s" aria-label="Semana siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`;
  const nom = d => cap(d.toLocaleDateString("es-AR", {weekday:"long"}));
  let cuerpo;
  if (lista){
    const L = D.filter(x => (x.cl.length || x.no) && !x.hoy && (LSEM.off || x.iso > hoyIso()));
    cuerpo = L.length ? `<ol class="lsem-l">${L.map(x => `<li><h3><b>${x.d.getDate()}</b>${esc(nom(x.d))}</h3>${x.no ? `<p class="lsem-no">${esc(cap(x.no))}</p>` : `<div>${x.cl.map(lsemClase).join("")}</div>`}</li>`).join("")}</ol>` : "";
  } else {
    const T = [0, 1, 2].filter(t => todas.some(x => x.turno === t)); if (!T.length) T.push(0);
    cuerpo = `<div class="lsem-w"><table class="lsem-g"><thead><tr><td></td>${D.map(x => `<th scope="col"${x.hoy ? ' class="lsem-hoy" aria-current="date"' : ""}><b>${x.d.getDate()}</b><span>${esc(nom(x.d))}</span></th>`).join("")}</tr></thead><tbody>${T.map((t, i) => `<tr><th scope="row"><span>${todas.length ? ["Mañana", "Tarde", "Noche"][t] : `<span class="sr-only">Sin clases</span>`}</span></th>${D.map((x, j) => x.no ? (i || (j && D[j - 1].no === x.no) ? "" : `<td class="lsem-no" rowspan="${T.length}" colspan="${lsemSeguidos(D, j)}">${esc(cap(x.no))}</td>`) : `<td${x.hoy ? ' class="lsem-hoy"' : ""}>${x.cl.filter(y => y.turno === t).map(lsemClase).join("")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  return `<section class="lsem" aria-labelledby="lsem-t">${cab}${cuerpo}</section>`;
}
function lsemRender(){
  const P = $("panel"), T = $("tudia"), desk = !!document.querySelector(".app.nav-desk");
  document.querySelectorAll("#panel .lsem, #tudia .lsem").forEach(n => n.remove());
  const angosto = desk && P && P.clientWidth > 0 && P.clientWidth < 520; /* con poco ancho la tabla corta las palabras: va la lista */
  LSEM.ang = angosto;
  const h = htmlTuSemana(!desk || angosto);
  if (desk && P){ P.classList.toggle("con-sem", !!h); if (h) P.insertAdjacentHTML("afterbegin", h); }
  else if (!desk && T && h){ const r = T.querySelector(".td-clases, .td-rama"), av = T.querySelector(".td-av"); if (r) r.insertAdjacentHTML("afterend", h); else if (av) av.insertAdjacentHTML("beforebegin", h); else T.insertAdjacentHTML("beforeend", h); }
}
let LSEM_T = 0;
window.addEventListener("resize", () => { clearTimeout(LSEM_T); LSEM_T = setTimeout(() => {
  const P = $("panel"); if (!P || !P.clientWidth || !document.querySelector("#panel .lsem")) return;
  if ((P.clientWidth < 520) !== !!LSEM.ang) lsemRender();
}, 200); });
/* Debajo del tema: qué se dio la clase anterior de ese curso y qué quedó. Es una ayuda en pantalla: no va al documento */
function temaAntes(){
  const T = $("tema"), v = T && T.closest(".f"); if (!v) return; let o = null;
  try {
    const cu = val("curso").trim(), C = cdatos().cursos.filter(enClases), c = !state.example && state.modo === "clase" && cu && C.find(x => lpPlanCoincide({data:{v:{materia:val("materia"), anio:val("anio"), curso:cu, ciclo:val("ciclo")}}}, x, C) && (!x.escuela || !val("institucion") || deN(x.escuela) === deN(val("institucion"))));
    o = c && clAnterior(c, val("fecha") || hoyIso());
  } catch (e) { logSilencioso(e); }
  let p = $("tema-antes"); if (!o){ if (p) p.remove(); return; }
  if (!p){ v.insertAdjacentHTML("afterend", `<p class="hint tema-antes" id="tema-antes"></p>`); p = $("tema-antes"); }
  const h = `La clase anterior, el ${esc(lcDiaA(o.f))}, fue «${esc(sinPunto(o.tema))}».${o.q ? ` Quedó: ${esc(o.q)}.` : ""}${val("tema").trim() ? "" : ` <button type="button" class="linkbtn" data-temaant="${esc(sinPunto(o.tema))}">Seguir con ese tema</button>`}`;
  if (p.dataset.h !== h){ p.dataset.h = h; p.innerHTML = h; }
}
/* sin esto, al apretar el campo pierde el foco, aparece su aviso, el botón se corre y el toque cae al lado */
document.addEventListener("mousedown", e => { if (e.target instanceof Element && e.target.closest("[data-temaant]")) e.preventDefault(); });
document.addEventListener("click", e => { const b = e.target instanceof Element && e.target.closest("[data-temaant]"); if (!b) return; lbSet("tema", b.dataset.temaant); refresh(); save(); $("tema").focus({preventScroll:true}); });
document.addEventListener("change", e => { if (e.target && /^(curso|fecha|institucion|tema|materia|anio)$/.test(e.target.id)) temaAntes(); });
function lsemNueva(c, iso, ini){
  const b = $("btn-nueva"); if (!b) return;
  b.click();
  const h = horDe(c, iso).find(x => +x.dia === fechaDe(iso).getDay() && (x.ini || "") === ini) || {}, a = minDe(h.ini), z = minDe(h.fin);
  setModo("clase");
  [["materia", c.materia], ["anio", c.anio], ["curso", c.curso], ["institucion", c.escuela], ["docente", c.docente], ["ciclo", c.ciclo], ["fecha", iso], ["tiempo", a != null && z > a ? `${z - a} minutos` : ""]].forEach(([k, v]) => { if (v) lbSet(k, String(v)); });
  refresh(); save();
  if (document.querySelector(".app.nav-app")) irSeccion("plan"); else irDesk("plan");
  toast(`Planificación nueva para ${c.curso}, ${lcDiaA(iso)}. Escribí el tema y Lapacho sugiere el resto.`);
  setTimeout(() => { const t = [...document.querySelectorAll("#ini-tema, #tema")].find(x => x.offsetParent) || $("tema"); if (t){ const s = t.closest("details"); if (s && s.classList.contains("esen")) lpIrPaso(s.id, false); else if (s) s.open = true; temaAntes(); t.focus({preventScroll:true}); t.scrollIntoView({block:"center"}); } }, 60);
}
document.addEventListener("click", async e => {
  const b = e.target.closest && e.target.closest("[data-lsem]"); if (!b) return;
  const q = b.dataset.lsem;
  if (q === "ir"){ LSEM.off = +b.dataset.n || 0; const l = b.dataset.lado; lsemRender(); const f = document.querySelector(l ? `.lsem [data-lado="${l}"]` : ".lsem-f"); if (f) f.focus(); return; }
  const c = (cdatos().cursos || []).find(x => x.id === b.dataset.cid); if (!c) return;
  if (q === "tema"){ cdatos().sel = c.id; await abrirMiCurso("temas"); if ($("micurso").open) ltAbrir(c, b.dataset.iso); return; }
  if ($("micurso").open) cerrarDialogo("micurso");
  if (q === "abrir"){ const p = libLeer().find(x => x.id === b.dataset.plan); if (!p) return; if (state.planId !== p.id){ save(); cargarPlan(p, p.id); } if (document.querySelector(".app.nav-app")) irSeccion("plan"); else irDesk("plan"); return; }
  lsemNueva(c, b.dataset.iso, b.dataset.ini);
});
function renderPanelV63(){
  renderPanelV62();
  try {
    const P = $("panel"); if (!P) return;
    P.querySelectorAll(".pn-hero, .pn-acc").forEach(n => n.remove());
    if (!document.querySelector(".app.nav-desk")) return;
    P.insertAdjacentHTML("afterbegin", htmlInicioDesk());
    /* Los accesos nuevos reemplazan los dos botones sueltos; la guía de la primera planificación se mantiene */
    const una = P.querySelector(".pn-una"); if (una && una.querySelector('[data-proxy="btn-nueva"]')) una.remove();
    lsemRender();
  } catch (e) { registrarError("renderPanel63", e, "aviso"); }
}
function lpMenuOculto(on){
  const app = document.querySelector(".app"); if (!app) return;
  app.classList.toggle("nav-oculto", !!on);
  const b = $("sn-abrir"); if (b) b.setAttribute("aria-expanded", String(!on));
  const o = document.querySelector(".sn-ocultar"); if (o) o.setAttribute("aria-expanded", String(!on));
}
function construirSidenav(){
  construirSidenavV62();
  try {
    const S = $("sidenav"); if (!S || S.querySelector(".sn-ocultar")) return;
    const br = S.querySelector(".sn-brand");
    (br || S.firstElementChild).insertAdjacentHTML("afterend", `<button type="button" class="sn-ocultar" aria-controls="sidenav" aria-expanded="true">Ocultar el menú</button>`);
    S.querySelector(".sn-ocultar").addEventListener("click", () => { lpMenuOculto(true); prefSet("menuOculto", true); const a = $("sn-abrir"); if (a) a.focus(); });
  } catch (e) { registrarError("construirSidenav63", e, "aviso"); }
}
function init73(){
  try {
    const ctx = document.querySelector(".sec-ctx");
    if (ctx && !$("sn-abrir")) ctx.insertAdjacentHTML("beforebegin", `<button type="button" id="sn-abrir" aria-controls="sidenav" aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>Menú</button>`);
    const a = $("sn-abrir"); if (a) a.addEventListener("click", () => { lpMenuOculto(false); prefSet("menuOculto", false); const o = document.querySelector(".sn-ocultar"); if (o) o.focus(); });
    if (!document.querySelector(".sn-ocultar")) construirSidenav();
    lpMenuOculto(!!leerPref().menuOculto);
    if (document.querySelector(".app.nav-desk") && document.querySelector('.app[data-dsec="inicio"]')) renderPanel();
  } catch (e) { registrarError("init73", e, "aviso"); }
}

