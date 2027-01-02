/* ============================================================
   Versión 45: Derechos y obligaciones (31/10/2026)
   Para docentes: qué te corresponde y qué no ante un pedido de la dirección, con la norma y el artículo,
   cómo reclamar y una nota modelo. Para estudiantes: sus derechos, sus obligaciones y cómo deben ser las sanciones.
   Regla: solo se cita lo que se verificó en el texto de la norma. Donde no encontramos una norma provincial
   publicada, se dice así y se propone pedir la indicación por escrito.
   Es información orientativa: no reemplaza el asesoramiento legal ni gremial.
   ============================================================ */
const DER_REVISION = "2026-10-31";
const DER_NORMAS = {
  est:{n:"Estatuto del Docente de Tucumán (Ley 3470)", u:"https://leyes-ar.com/estatuto_del_docente_tucuman/6.htm", f:"Texto compilado por leyes-ar.com. El oficial está en el digesto de la Provincia."},
  reg:{n:"Reglamentación del Estatuto (Ley 3470), art. 13, citada en la Guía para el desempeño profesional del docente 2023", u:"https://des-tuc.infd.edu.ar/sitio/wp-content/uploads/2023/10/Guia-para-el-desempeno-profesional-del-docente.pdf", f:"Ministerio de Educación de Tucumán."},
  l8391:{n:"Ley de Educación de Tucumán N.º 8391", u:"https://des-tuc.infd.edu.ar/sitio/wp-content/uploads/2023/09/Ley-Provincial-de-Educacion-8391.pdf", f:"Texto publicado por el Ministerio de Educación de Tucumán."},
  l26206:{n:"Ley de Educación Nacional N.º 26.206", u:"https://www.argentina.gob.ar/normativa/nacional/---123542/actualizacion", f:"Texto actualizado, Argentina.gob.ar."},
  l9897:{n:"Ley 9.897 de desconexión digital docente (Tucumán)", u:"https://leyes-ar.com/derecho_a_la_desconexion_digital_para_el_personal_docente_de_instituciones_educativas_publicas_tucuman/3.htm", f:"Sancionada en junio de 2025. Según la prensa, en febrero de 2026 seguía sin reglamentar."},
  rm101:{n:"Res. Ministerial 0101/5 (MEd) de 2024", u:"https://www.educaciontuc.gov.ar/wp-content/uploads/2024/05/0101MED24.pdf", f:"Cargos de profesor de tiempo completo y parcial, en las escuelas de su anexo."},
  l26892:{n:"Ley 26.892 de convivencia en las instituciones educativas", u:"https://cedoc.infd.edu.ar/wp-content/uploads/2020/01/Ley_26892_convivencia_y_conflictos.pdf", f:"Texto publicado por el INFoD."},
  l26061:{n:"Ley 26.061 de protección integral de niñas, niños y adolescentes", u:"https://www.argentina.gob.ar/node/32915", f:"Argentina.gob.ar."},
  cn:{n:"Constitución Nacional, art. 18", u:"https://www.argentina.gob.ar/normativa/nacional/ley-24430-804/texto", f:"Garantía de defensa."}
};
/* Referencia corta: [clave de norma, artículo] */
const derRef = ([k, a]) => `${DER_NORMAS[k].n.replace(/ \(.*?\)$/, "").replace(/^Reglamentación del Estatuto.*$/, "Reglamentación del Estatuto")}${a ? `, ${a}` : ""}`;
const DER_DOC = {
  derechos:[
    {t:"Mantener tu cargo, tu categoría, tu jerarquía y tu lugar de trabajo, salvo los cambios que prevé el Estatuto.", r:[["est", "art. 6, inc. 1"], ["l8391", "art. 104, inc. 3"], ["l26206", "art. 67, inc. f"]]},
    {t:"Un salario justo y digno.", r:[["est", "art. 6, inc. 2"], ["l8391", "art. 104, inc. 2"], ["l26206", "art. 67, inc. h"]]},
    {t:"Trabajar en condiciones dignas, de higiene y seguridad.", r:[["est", "art. 6, inc. 7"], ["l8391", "art. 104, inc. 6"], ["l26206", "art. 67, inc. e"]]},
    {t:"Enseñar con libertad de cátedra, respetando el proyecto institucional y los diseños curriculares.", r:[["l8391", "art. 104, inc. 1"], ["l26206", "art. 67, inc. c"]]},
    {t:"Ser evaluado con criterios objetivos y debidamente fundamentados.", r:[["l8391", "art. 104, inc. 10"]]},
    {t:"Contar en la escuela con el soporte tecnológico y didáctico necesario.", r:[["l8391", "art. 104, inc. 11"]]},
    {t:"No responder mensajes ni asistir a reuniones virtuales no programadas fuera de la franja de trabajo, salvo emergencia institucional justificada.", r:[["l9897", "art. 3"]]},
    {t:"Capacitación gratuita y en servicio.", r:[["l8391", "art. 104, inc. 8"], ["l26206", "art. 67, inc. b"]]},
    {t:"Las vacaciones escolares reglamentarias y las licencias que te correspondan.", r:[["est", "art. 6, incs. 9 y 12"]]},
    {t:"Conocer los antecedentes de los aspirantes y los órdenes de mérito en designaciones, traslados y concursos.", r:[["est", "art. 6, inc. 5"]]},
    {t:"Afiliarte libremente a un gremio.", r:[["est", "art. 6, inc. 10"], ["l8391", "art. 104, inc. 7"], ["l26206", "art. 67, inc. m"]]},
    {t:"Participar en la elaboración del proyecto institucional y en las Juntas de Clasificación y de Disciplina.", r:[["est", "art. 6, inc. 11"], ["l26206", "art. 67, inc. d"]]},
    {t:"Programas de salud laboral y prevención de enfermedades profesionales.", r:[["l26206", "art. 67, inc. j"]]},
    {t:"Defender tus derechos con los recursos que prevén el Estatuto, las leyes y los decretos.", r:[["est", "art. 6, inc. 15"], ["cn", ""]]}
  ],
  obligaciones:[
    {t:"Cumplir personalmente tu jornada de trabajo.", r:[["reg", "art. 13"]]},
    {t:"Desempeñar tu cargo con dignidad, eficacia, lealtad, idoneidad y responsabilidad.", r:[["est", "art. 5, inc. 1"], ["l8391", "art. 105, inc. 2"], ["l26206", "art. 67, obligaciones, inc. d"]]},
    {t:"Respetar la cadena jerárquica y las indicaciones técnicas, administrativas y disciplinarias de la autoridad.", r:[["est", "art. 5, inc. 4"]]},
    {t:"Cumplir la política educativa y los diseños curriculares.", r:[["l26206", "art. 67, obligaciones, inc. b"]]},
    {t:"Participar en la formulación, la ejecución y la evaluación del proyecto institucional.", r:[["l8391", "art. 105, inc. 4"]]},
    {t:"Respetar la dignidad y la autonomía de los estudiantes, sin manipulación ni violencia.", r:[["l8391", "art. 105, inc. 3"], ["l26206", "art. 67, obligaciones, inc. f"]]},
    {t:"Proteger los derechos de las niñas, niños y adolescentes a tu cargo y comunicar cuando estén vulnerados.", r:[["l26206", "art. 67, obligaciones, inc. e"], ["l26061", ""]]},
    {t:"Formarte y actualizarte de manera permanente.", r:[["est", "art. 5, inc. 6"], ["l8391", "art. 105, inc. 5"], ["l26206", "art. 67, obligaciones, inc. c"]]},
    {t:"Tener el título reconocido para el cargo.", r:[["l8391", "art. 105, inc. 1"]]},
    {t:"Mantener una conducta acorde a la función.", r:[["est", "art. 5, inc. 5"]]}
  ]
};
/* «¿Me corresponde?»: lo que la dirección pide con más frecuencia.
   k: "si" corresponde, "no" no corresponde, "dep" depende. sin: no encontramos norma provincial publicada que lo regule. */
const DER_SIT = [
  {id:"mensajes", t:"Me escriben o me citan a reuniones virtuales fuera de horario", k:"no",
    res:"No estás obligado, salvo una emergencia institucional que la autoridad justifique.",
    por:["La Ley 9.897 reconoce el derecho a la desconexión desde una hora después de terminar la jornada hasta una hora antes de la siguiente.", "En esa franja no se te puede exigir responder correos ni mensajes, asistir a reuniones virtuales no programadas ni hacer tareas que no sean urgentes."],
    r:[["l9897", "art. 3"]], hacer:["Respondé en tu horario de trabajo.", "Si te dicen que es urgente, pedí que expliquen la emergencia institucional.", "La ley todavía no estaba reglamentada en febrero de 2026: si hay conflicto, consultá a tu gremio."],
    nota:{asunto:"Comunicaciones fuera del horario de trabajo", pedido:"solicitar que las comunicaciones y reuniones se realicen dentro de mi horario de trabajo, conforme al derecho a la desconexión digital reconocido por la Ley 9.897, art. 3, salvo emergencia institucional debidamente justificada"}},
  {id:"extra", t:"Me piden quedarme más tiempo o hacer tareas fuera de mi horario", k:"dep",
    res:"Tu obligación es cumplir tu jornada. Fuera de ella, no encontramos una norma provincial publicada que te obligue a trabajar sin que se reconozca ese tiempo.", sin:true,
    por:["Debés cumplir personalmente tu jornada de trabajo (Reglamentación del Estatuto, art. 13).", "Tenés derecho a un salario justo y a condiciones laborales dignas.", "Si tu cargo es de tiempo completo o parcial (Res. 0101/5 de 2024), parte del cargo son horas institucionales, de hasta el 30 %: las tareas fuera del aula corresponden dentro de esas horas."],
    r:[["reg", "art. 13"], ["l8391", "art. 104, incs. 2 y 6"], ["rm101", "anexo I"]],
    hacer:["Preguntá en qué horario y con qué norma se hace el pedido.", "Pedí que la indicación quede por escrito.", "Si es habitual y no se reconoce, consultá a tu gremio."],
    nota:{asunto:"Tareas fuera de mi horario", pedido:"solicitar que se me indique por escrito la norma que establece la tarea encomendada fuera de mi horario de trabajo y la forma en que ese tiempo se computa o reconoce"}},
  {id:"actos", t:"Me convocan a un acto escolar o a una reunión institucional", k:"dep",
    res:"Dentro de tu horario, en general sí corresponde. Fuera de tu horario, depende de la norma que lo disponga: pedila.", sin:true,
    por:["Tenés que participar en el proyecto institucional y respetar las indicaciones de la autoridad.", "No encontramos una norma provincial publicada que fije la obligación de asistir a actos o reuniones fuera del horario en secundaria."],
    r:[["l8391", "art. 105, inc. 4"], ["est", "art. 5, inc. 4"]],
    hacer:["Si es en tu horario, asistí.", "Si es fuera de tu horario, preguntá si es obligatorio, con qué norma y cómo se compensa.", "Si no podés, avisá por escrito con anticipación."],
    nota:{asunto:"Convocatoria fuera de mi horario", pedido:"solicitar que se me informe por escrito el carácter obligatorio de la convocatoria fuera de mi horario de trabajo, la norma que la establece y la forma en que se computa"}},
  {id:"cambio", t:"Me cambian de curso, de turno o de escuela sin mi acuerdo", k:"no",
    res:"No, salvo los cambios que prevé el Estatuto, dispuestos por la autoridad que corresponde.",
    por:["Tenés derecho a mantener tu cargo, tu categoría, tu jerarquía y tu lugar de trabajo, salvo los cambios decididos conforme al Estatuto.", "Los traslados se hacen cumpliendo los requisitos que fija la ley."],
    r:[["est", "art. 6, incs. 1 y 3"], ["l8391", "art. 104, inc. 3"]],
    hacer:["Pedí el acto administrativo (resolución o disposición) que dispone el cambio.", "Si no estás de acuerdo, presentá tu reclamo por escrito dentro del plazo.", "Consultá a tu gremio."],
    nota:{asunto:"Cambio en mi situación de revista", pedido:"solicitar copia del acto administrativo que dispone el cambio de curso, turno o lugar de trabajo comunicado, en resguardo del derecho previsto en el Estatuto del Docente (Ley 3470), art. 6, inc. 1"}},
  {id:"observar", t:"La dirección quiere observar mi clase o revisar mi planificación", k:"si",
    res:"Sí corresponde: la dirección tiene a su cargo la orientación técnica. Vos tenés derecho a criterios claros y a una devolución fundamentada.",
    por:["Debés respetar las indicaciones técnicas de la autoridad y cumplir los diseños curriculares.", "Tenés derecho a ser evaluado con criterios objetivos y fundamentados, y a la libertad de cátedra dentro del proyecto institucional."],
    r:[["est", "art. 5, inc. 4"], ["l26206", "art. 67, obligaciones, inc. b"], ["l8391", "art. 104, incs. 1 y 10"]],
    hacer:["Pedí de antemano qué se va a observar y con qué criterios.", "Pedí la devolución por escrito.", "Si no estás de acuerdo con la devolución, dejá tu opinión por escrito."],
    nota:{asunto:"Observación de clase", pedido:"solicitar que se me informen con anticipación los criterios de la observación de clase y que la devolución se realice por escrito, conforme a la Ley 8391, art. 104, inc. 10"}},
  {id:"acta", t:"Me piden firmar un acta, una notificación o un llamado de atención", k:"dep",
    res:"Firmar suele acreditar que te notificaste, no que estás de acuerdo. Podés dejar constancia de tu desacuerdo y presentar tu descargo.",
    por:["Tenés derecho a defenderte y a usar los recursos que prevén el Estatuto y las leyes.", "Es práctica habitual firmar con la aclaración «Me notifico. No presto conformidad» cuando no estás de acuerdo. No es un artículo de una norma: confirmalo con tu gremio en tu caso."],
    r:[["est", "art. 6, inc. 15"], ["cn", ""]],
    hacer:["Leé todo antes de firmar y pedí una copia.", "Si no estás de acuerdo, aclaralo al firmar y presentá tu descargo por escrito.", "No firmes declaraciones en blanco ni hojas incompletas."],
    nota:{asunto:"Descargo", pedido:"presentar mi descargo respecto del acta o notificación de fecha ____, de la que me notifiqué sin prestar conformidad, y solicitar que este escrito se agregue a mis antecedentes"}},
  {id:"sancion", t:"Me sancionan o me hablan de un sumario", k:"dep",
    res:"Antes de una sanción tenés derecho a conocer los hechos que se te atribuyen y a defenderte.",
    por:["La Constitución garantiza la defensa de los derechos.", "El Estatuto prevé los recursos para defenderlos y una Junta de Disciplina en la que participan docentes."],
    r:[["cn", ""], ["est", "art. 6, incs. 11 y 15"]],
    hacer:["Pedí por escrito los hechos, la norma y el plazo para el descargo.", "Guardá copia de todo lo que firmes y presentes.", "Consultá a tu gremio antes de declarar."],
    nota:{asunto:"Pedido de información", pedido:"solicitar que se me informen por escrito los hechos que se me atribuyen, la norma aplicable y el plazo para presentar mi descargo, en ejercicio de mi derecho de defensa (Constitución Nacional, art. 18; Estatuto del Docente, art. 6, inc. 15)"}},
  {id:"edificio", t:"El aula o la escuela no es segura", k:"no",
    res:"No tenés que aceptarlo en silencio: trabajar en condiciones de higiene y seguridad es tu derecho.",
    por:["Tenés derecho a condiciones pedagógicas, de higiene y seguridad en el edificio escolar.", "Los estudiantes también tienen derecho a aprender en edificios seguros."],
    r:[["est", "art. 6, inc. 7"], ["l8391", "art. 104, inc. 6"], ["l26206", "arts. 67, inc. e, y 126, inc. j"]],
    hacer:["Informá por escrito a la dirección, con fecha y fotos del lugar (sin estudiantes).", "Si no hay respuesta, informá a la supervisión.", "Ante un riesgo inmediato, sacá a los estudiantes del lugar y avisá."],
    nota:{asunto:"Condiciones de seguridad", pedido:"informar las condiciones de seguridad que detallo y solicitar que se adopten las medidas necesarias, conforme al Estatuto del Docente, art. 6, inc. 7, y a la Ley 8391, art. 104, inc. 6"}},
  {id:"propios", t:"Me piden usar mi celular, mis datos o materiales propios", k:"no",
    res:"No es una obligación: la escuela tiene que darte el soporte tecnológico y didáctico necesario. Si lo hacés, es por decisión tuya.",
    por:["Tenés derecho a disponer en la escuela del soporte tecnológico y didáctico necesario.", "Fuera de tu horario, además, rige el derecho a la desconexión."],
    r:[["l8391", "art. 104, inc. 11"], ["l9897", "art. 3"]],
    hacer:["Pedí los recursos que la escuela tiene para la tarea.", "Si usás tu celular, no compartas tu número personal si no querés: usá los canales de la escuela."],
    nota:{asunto:"Recursos para la tarea", pedido:"solicitar los recursos tecnológicos y didácticos necesarios para la tarea encomendada, conforme a la Ley 8391, art. 104, inc. 11"}},
  {id:"gremio", t:"Me ponen trabas para afiliarme o participar de mi gremio", k:"no",
    res:"No corresponde: la libre agremiación es un derecho.",
    por:["Tenés derecho a afiliarte libremente y a participar en la defensa de tus intereses profesionales."],
    r:[["est", "art. 6, inc. 10"], ["l8391", "art. 104, inc. 7"], ["l26206", "art. 67, inc. m"]],
    hacer:["Consultá a tu gremio qué franquicias gremiales rigen para asistir a asambleas.", "Si hay presiones, dejá constancia por escrito."],
    nota:null},
  {id:"nota", t:"Me piden cambiar una nota o aprobar a un estudiante", k:"dep",
    res:"La calificación tiene que basarse en criterios fundamentados y en el régimen de evaluación vigente. La dirección puede pedirte que la revises, pero no inventar una nota.", sin:true,
    por:["Los estudiantes tienen derecho a ser evaluados con criterios rigurosos y a conocerlos.", "No encontramos publicado el régimen de evaluación de secundaria de Tucumán vigente para citar el artículo exacto."],
    r:[["l26206", "art. 126, inc. e"], ["l8391", "art. 100, inc. 3"]],
    hacer:["Mostrá tus criterios, tus instrumentos y las notas registradas.", "Si te piden un cambio, pedilo por escrito con su fundamento.", "Si corresponde una nueva instancia (recuperatorio, comisión), proponela."],
    nota:{asunto:"Calificación", pedido:"solicitar por escrito el fundamento y la norma del régimen de evaluación por los que se me requiere modificar la calificación de un estudiante, y adjuntar mis criterios e instrumentos de evaluación"}},
  {id:"recreo", t:"Me piden cuidar un recreo o quedarme con un curso que no es mío", k:"dep",
    res:"No encontramos una norma provincial publicada que lo regule para secundaria. Si los estudiantes quedan a tu cargo, no podés dejarlos solos.", sin:true,
    por:["Tenés la obligación de proteger los derechos de las niñas, niños y adolescentes a tu cargo.", "Si tu cargo tiene horas institucionales (Res. 0101/5 de 2024), estas tareas pueden corresponder dentro de esas horas."],
    r:[["l26206", "art. 67, obligaciones, inc. e"], ["rm101", "anexo I"]],
    hacer:["Si quedás a cargo, quedate con el grupo hasta que llegue quien corresponda.", "Si se vuelve habitual, pedí la indicación por escrito con la norma."],
    nota:{asunto:"Tareas de cuidado fuera de mi horario o de mis cursos", pedido:"solicitar que se me indique por escrito la norma por la que se me asigna el cuidado de estudiantes fuera de mis cursos u horario, y la forma en que ese tiempo se computa"}},
  {id:"licencia", t:"Me niegan o me cuestionan una licencia", k:"dep",
    res:"Depende de la licencia: el régimen es el Decreto 505/14. Revisá el artículo en «Licencias y feriados».",
    por:["Las licencias docentes de Tucumán están reguladas por el Decreto 505/14 y sus modificatorias.", "Tenés derecho a las licencias que el régimen te reconoce."],
    r:[["est", "art. 6, inc. 12"]],
    hacer:["Abrí «Licencias y feriados» y buscá la licencia: tiene el artículo, los días y si es con goce.", "Pedí la negativa por escrito y con el artículo en que se basa."],
    nota:{asunto:"Licencia", pedido:"solicitar que se me informe por escrito el fundamento normativo de la negativa a la licencia solicitada en fecha ____, conforme al régimen de licencias (Decreto 505/14)"}, lic:true}
];
const DER_PASOS = [
  "Pedí que el pedido o la indicación quede por escrito, con la norma que la fundamenta.",
  "Respondé por escrito, con una nota a la dirección. Entregala con copia y pedí que te firmen la copia como recibida.",
  "Si no hay respuesta o no estás de acuerdo, elevá la nota a la supervisión.",
  "Consultá a tu gremio (en escuelas estatales, por ejemplo, ATEP; en escuelas privadas, SADOP) antes de firmar o de declarar.",
  "Si corresponde, presentá el recurso que prevé el Estatuto dentro del plazo que te indiquen. Guardá copia de todo."
];
const DER_EST = {
  derechos:[
    {t:"Recibir una educación integral, de calidad e igualitaria.", r:[["l26206", "art. 126, inc. a"], ["l8391", "art. 100, inc. 1"]]},
    {t:"Ser respetados en su dignidad, su integridad y sus convicciones, y ser protegidos contra agresiones físicas, psicológicas o morales.", r:[["l26206", "art. 126, incs. b y d"], ["l8391", "art. 100, inc. 2"]]},
    {t:"Ser evaluados con criterios rigurosos y fundamentados, y conocer los resultados.", r:[["l26206", "art. 126, inc. e"], ["l8391", "art. 100, inc. 3"]]},
    {t:"Concurrir a la escuela hasta terminar la educación obligatoria, con el apoyo económico, social y pedagógico necesario.", r:[["l26206", "art. 126, incs. c y f"]]},
    {t:"Recibir apoyo psicopedagógico cuando lo necesiten.", r:[["l8391", "art. 100, inc. 5"]]},
    {t:"Opinar y ser escuchados en los asuntos que los afectan, y que su opinión se tenga en cuenta.", r:[["l26061", "art. 24"]]},
    {t:"Ser escuchados y formular su descargo antes de una sanción.", r:[["l26892", "arts. 2, inc. h, y 6, inc. d"]]},
    {t:"Organizarse en centros de estudiantes.", r:[["l26206", "art. 126, inc. h"], ["l8391", "art. 100, inc. 7"]]},
    {t:"Recibir orientación vocacional y ocupacional.", r:[["l26206", "art. 126, inc. g"], ["l8391", "art. 100, inc. 8"]]},
    {t:"Aprender en edificios seguros y salubres.", r:[["l26206", "art. 126, inc. j"], ["l8391", "art. 100, inc. 6"]]},
    {t:"Un régimen especial de asistencia durante el embarazo y la lactancia.", r:[["l8391", "art. 100, inc. 10"]]}
  ],
  obligaciones:[
    {t:"Estudiar y esforzarse según sus capacidades.", r:[["l26206", "art. 127, inc. a"], ["l8391", "art. 101, inc. 6"]]},
    {t:"Asistir a clase con regularidad y puntualidad.", r:[["l26206", "art. 127, inc. f"]]},
    {t:"Participar en las actividades formativas.", r:[["l26206", "art. 127, inc. b"], ["l8391", "art. 101, inc. 3"]]},
    {t:"Respetar a docentes, autoridades y compañeros, su libertad de conciencia, su dignidad y su intimidad.", r:[["l26206", "art. 127, inc. c"], ["l8391", "art. 101, incs. 2 y 5"]]},
    {t:"Cumplir las normas de convivencia y contribuir a un buen clima de estudio.", r:[["l26206", "art. 127, incs. d y e"], ["l8391", "art. 101, inc. 2"]]},
    {t:"Cuidar el edificio, el equipamiento y los materiales.", r:[["l26206", "art. 127, inc. g"], ["l8391", "art. 101, inc. 7"]]},
    {t:"Respetar los símbolos patrios.", r:[["l8391", "art. 101, inc. 4"]]}
  ],
  sanciones:[
    {t:"Tienen carácter educativo: buscan que el estudiante se haga responsable de sus actos.", r:[["l26892", "art. 6, inc. a"]]},
    {t:"Son graduales y proporcionales a la falta.", r:[["l26892", "art. 6, inc. b"]]},
    {t:"Consideran el contexto, los antecedentes y la mirada de todos, con igualdad ante las normas.", r:[["l26892", "art. 6, inc. c"]]},
    {t:"Garantizan que el estudiante sea escuchado y pueda hacer su descargo.", r:[["l26892", "art. 6, inc. d"]]},
    {t:"Están prohibidas las sanciones que atenten contra el derecho a la educación o impidan que el estudiante siga en la escuela.", r:[["l26892", "art. 7"]]},
    {t:"Los acuerdos de convivencia se elaboran y revisan con la participación de los estudiantes.", r:[["l26892", "art. 4, incs. c y d"]]}
  ]
};
/* g: el grupo que se ve; q: lo que se busca; hechos y dest: la nota que se está escribiendo, solo en memoria */
const DER = {tab:"pedidos", sel:"", notaSit:"", g:"ped", q:"", hechos:"", dest:"Sr./Sra. Director/a"};
const DER_CORTA = {est:"Estatuto", estc:"Estatuto", reg:"Reglamentación del Estatuto", l8391:"Ley 8391", l26206:"Ley 26.206", l9897:"Ley 9.897", rm101:"Res. 0101/5", l26892:"Ley 26.892", l26061:"Ley 26.061", cn:"Constitución, art. 18"};
const derPor = id => DER_SIT.find(x => x.id === id);
const derA = (x, t) => `<a href="${esc(DER_NORMAS[x[0]].u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const htmlRefs = r => `<span class="der-ref">${r.map(x => derA(x, `${DER_CORTA[x[0]] || derRef([x[0], ""])}${x[1] ? `, ${x[1]}` : ""}`)).join("")}</span>`;
function htmlDerLista(L){ return `<ul class="der-l">${L.map(x => `<li>${esc(x.t)}${htmlRefs(x.r)}</li>`).join("")}</ul>`; }
function htmlDerDocente(){
  return `<div class="cur-bar"><button type="button" class="btn btn-sm" data-der="bajardoc">Descargar en Word</button></div>
    <div class="der-dos"><div><h3 class="ent-h">Tus derechos</h3>${htmlDerLista(DER_DOC.derechos)}</div><div><h3 class="ent-h">Tus obligaciones</h3>${htmlDerLista(DER_DOC.obligaciones)}</div></div>`;
}
function htmlDerEstudiantes(){
  return `<div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-der="bajarest">Descargar para el aula (Word)</button>${$("btn-conv") ? `<button type="button" class="btn btn-sm" data-der="conv">Convivencia: qué hacer</button>` : ""}</div>
    <div class="der-dos"><div><h3 class="ent-h">Derechos de los estudiantes</h3>${htmlDerLista(DER_EST.derechos)}</div>
    <div><h3 class="ent-h">Obligaciones de los estudiantes</h3>${htmlDerLista(DER_EST.obligaciones)}
    <h3 class="ent-h">Cómo tienen que ser las sanciones</h3>${htmlDerLista(DER_EST.sanciones)}</div></div>
    <p class="hint">El acuerdo de convivencia de tu escuela desarrolla lo que dicen estas leyes.</p>`;
}
function htmlDerReclamar(){
  const S = derPor(DER.notaSit), ops = DER_G.map(([k, n]) => { const L = DER_SIT.filter(x => x.g === k && x.nota); return L.length ? `<optgroup label="${esc(n)}">${L.map(x => `<option value="${esc(x.id)}"${DER.notaSit === x.id ? " selected" : ""}>${esc(x.t)}</option>`).join("")}</optgroup>` : ""; }).join("");
  return `<div class="der-dos der-nota"><div><h3 class="ent-h">Nota a la dirección</h3>
    <div class="f"><label for="der-nsit">Situación</label><select id="der-nsit"><option value="">Elegí una situación</option>${ops}</select></div>
    <div class="f"><label for="der-nhechos">Qué pasó: fecha, quién lo pidió y qué pidió</label><textarea id="der-nhechos" rows="4" placeholder="Ej.: El 30/10, la vicedirección me indicó por mensaje a las 22 h que…">${esc(DER.hechos)}</textarea></div>
    <div class="f"><label for="der-ndest">Dirigida a</label><input id="der-ndest" value="${esc(DER.dest)}"></div>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-der="nota-bajar">Descargar la nota (Word)</button><button type="button" class="btn btn-sm" data-der="nota-copiar">Copiar el texto</button>${S ? `<button type="button" class="linkbtn" data-der="sit">Volver a la situación</button>` : ""}</div>
    <p class="hint" id="der-nst" role="status"></p></div>
    <div><h3 class="ent-h">Así queda</h3><div class="der-hoja" id="der-hoja">${htmlDerHoja()}</div></div></div>
    <h3 class="ent-h">Los pasos para reclamar</h3><ol class="cv-lis">${DER_PASOS.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
}
function htmlDerHoja(){
  const N = textoNotaDer();
  if (!N) return `<p class="hint">Elegí la situación y acá vas a ver la nota.</p>`;
  return `<p><b>${esc(N.asunto)}</b></p><p class="der-txt">${esc(N.cuerpo)}</p>${/____/.test(N.S.nota.pedido) ? `<p class="hint">Los espacios en blanco se completan a mano o en Word.</p>` : ""}`;
}
function htmlDerFuentes(){
  return `<details class="tra-abre der-fu"><summary><b>Fuentes</b></summary><div class="tra-mas"><ul class="cv-lis">${Object.values(DER_NORMAS).map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a>. ${esc(x.f)}</li>`).join("")}</ul></div></details>`;
}
const DER_TABS = [["pedidos", "¿Me corresponde?"], ["docente", "Docentes"], ["estudiantes", "Estudiantes"], ["reclamar", "Reclamar"]];
function renderDerechos(){
  const P = $("der-panel"); if (!P) return;
  document.querySelectorAll('[data-tabs="der"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === DER.tab)));
  const cuerpo = DER.tab === "docente" ? htmlDerDocente() : DER.tab === "estudiantes" ? htmlDerEstudiantes() : DER.tab === "reclamar" ? htmlDerReclamar() : htmlDerPedidos();
  P.innerHTML = cuerpo + htmlDerFuentes() + htmlDerAviso();
}
function textoNotaDer(){
  const S = derPor(DER.notaSit);
  if (!S || !S.nota) return null;
  const hechos = DER.hechos.trim();
  const dest = DER.dest.trim() || "Sr./Sra. Director/a";
  const esc2 = val("institucion");
  const cuerpo = [`${dest}${esc2 ? `\n${esc2}` : ""}`, "S/D", "", `Me dirijo a usted a fin de ${S.nota.pedido}.`, "", hechos ? `Hechos: ${hechos}` : "Hechos: ______________________________________________", "", `Normas en que fundo este pedido: ${S.r.map(derRef).join("; ")}.`, "", "Solicito que se me responda por escrito.", "", "Sin otro particular, saludo a usted atentamente."].join("\n");
  return {S, cuerpo, asunto:S.nota.asunto};
}
function modeloNotaDer(N){
  return {inst:val("institucion"), titulo:"Nota", subtitulo:N.asunto, faltaSub:"", datos:[["Lugar y fecha", `${entLeer().cfg.lugar || "San Miguel de Tucumán"}, ${(d => `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`)(new Date())}`], ["Docente", val("docente") || BLANCO], ["DNI", BLANCO], ["Cargo, curso y turno", BLANCO]],
    secs:[{sinH:true, body:N.cuerpo}], firmas:[["", "Firma y aclaración"], ["", "Recibido (firma, sello y fecha)"]]};
}
function modeloDerDocente(){
  const L = l => l.map(x => `- ${x.t} (${x.r.map(derRef).join("; ")})`).join("\n");
  return {inst:val("institucion") || "Documento personal", titulo:"Derechos y obligaciones docentes", subtitulo:"Provincia de Tucumán", faltaSub:"", datos:[["Revisado", fechaCortaIso(DER_REVISION)]],
    secs:[{h:"Derechos", body:L(DER_DOC.derechos)}, {h:"Obligaciones", body:L(DER_DOC.obligaciones)}, {h:"Fuentes", body:Object.values(DER_NORMAS).map(x => `- ${x.n}: ${x.u}`).join("\n")}, {h:"Aclaración", body:"Información orientativa armada con el texto de cada norma. No reemplaza el asesoramiento gremial ni legal."}], firmas:null};
}
function modeloDerEstudiantes(){
  const L = l => l.map(x => `- ${x.t} (${x.r.map(derRef).join("; ")})`).join("\n");
  return {inst:val("institucion"), titulo:"Nuestros derechos y obligaciones", subtitulo:"Estudiantes de la escuela secundaria", faltaSub:"", datos:[["Curso", val("curso") || BLANCO]],
    secs:[{h:"Tenemos derecho a", body:L(DER_EST.derechos)}, {h:"Nos comprometemos a", body:L(DER_EST.obligaciones)}, {h:"Si hay una sanción", body:L(DER_EST.sanciones)}, {h:"Para hablarlo en clase", body:"1. ¿Qué derecho les parece más importante y por qué?\n2. ¿Qué obligación cuesta más cumplir en el curso?\n3. ¿Qué dice nuestro acuerdo de convivencia sobre esto?"}], firmas:null};
}
function abrirDerechos(tab, sel){
  if (tab) DER.tab = tab;
  else DER.tab = "pedidos";
  const S = derPor(sel); DER.sel = S ? S.id : ""; DER.q = ""; if (S) DER.g = S.g;
  renderDerechos(); abrirDialogo("derechos");
}
function prepararDerechos(){
  if (!$("derechos")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="derechos" aria-labelledby="derechos-t"><div class="lib-in">
    <div class="lib-head"><h2 id="derechos-t">Derechos y obligaciones</h2><button type="button" class="linkbtn" data-cerrar="derechos">Cerrar</button></div>
    <div class="seg tabs" role="group" aria-label="Sección" data-tabs="der">${DER_TABS.map(([k, n]) => `<button type="button" data-tab="${k}" aria-pressed="${k === DER.tab}">${n}</button>`).join("")}</div>
    <div class="cp-panel" id="der-panel"></div></div></dialog>`);
  const conv = $("btn-conv");
  if (conv && !$("btn-derechos")) conv.insertAdjacentHTML("afterend", `<button type="button" role="menuitem" id="btn-derechos"><b>Derechos y obligaciones</b><small>Qué te corresponde ante la dirección y los derechos de los estudiantes, con la norma</small></button>`);
}
/* Se arma antes de init(): así el menú lateral y el buscador de herramientas ya lo incluyen */
try { prepararDerechos(); } catch (e) { logSilencioso(e); }
function bindDerechos(){
  const b = $("btn-derechos"); if (b) b.addEventListener("click", () => abrirDerechos());
  const D = $("derechos"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  D.addEventListener("click", async e => {
    const tb = e.target.closest('[data-tabs="der"] [data-tab]'); if (tb){ DER.tab = tb.dataset.tab; DER.sel = ""; renderDerechos(); return; }
    const s = e.target.closest("[data-dersel]"); if (s){ derIr(s.dataset.dersel); return; }
    const a = e.target.closest("[data-der]"); if (!a) return;
    const acc = a.dataset.der;
    if (acc === "volver"){ derIr(""); return; }
    if (acc === "sit"){ const S = derPor(DER.notaSit); if (!S) return; DER.tab = "pedidos"; DER.g = S.g; DER.q = ""; derIr(S.id); return; }
    if (acc === "nota"){ DER.notaSit = a.dataset.dersit; DER.tab = "reclamar"; DER.sel = ""; renderDerechos(); derArriba(); const t = $("der-nhechos"); if (t) t.focus(); return; }
    if (acc === "lic"){ cerrarDialogo("derechos"); $("btn-licalc").click(); return; }
    if (acc === "conv"){ cerrarDialogo("derechos"); $("btn-conv").click(); return; }
    if (acc === "bajardoc"){ bajarDoc(modeloDerDocente(), `derechos-y-obligaciones-docentes-${hoyIso()}`, "docx", "Derechos y obligaciones docentes descargados."); return; }
    if (acc === "bajarest"){ bajarDoc(modeloDerEstudiantes(), `derechos-y-obligaciones-estudiantes-${hoyIso()}`, "docx", "Documento para el aula descargado."); return; }
    if (acc === "nota-bajar" || acc === "nota-copiar"){
      const N = textoNotaDer(), st = $("der-nst");
      if (!N){ st.textContent = "Elegí la situación primero."; $("der-nsit").focus(); return; }
      if (acc === "nota-copiar"){ try { await navigator.clipboard.writeText(`${N.asunto}\n\n${N.cuerpo}`); st.textContent = "Texto copiado."; } catch (err) { st.textContent = "No se pudo copiar: descargala en Word."; } return; }
      bajarDoc(modeloNotaDer(N), `nota-${N.S.id}-${hoyIso()}`, "docx", "Nota descargada. Imprimí dos copias, firmalas y pedí el recibido en una.");
    }
  });
  D.addEventListener("change", e => { if (e.target.id === "der-nsit"){ DER.notaSit = e.target.value; $("der-nst").textContent = ""; $("der-hoja").innerHTML = htmlDerHoja(); } });
  D.addEventListener("input", e => {
    const t = e.target;
    if (t.id === "der-nhechos" || t.id === "der-ndest"){ DER[t.id === "der-ndest" ? "dest" : "hechos"] = t.value; $("der-hoja").innerHTML = htmlDerHoja(); }
    if (t.id === "der-q"){ DER.q = t.value; pintarDerLista(); }
  });
}
function init55(){
  try { bindDerechos(); } catch (e) { registrarError("init55", e); }
  try { const T = TAREAS_INICIO.find(x => x.t === "Mi carrera"); if (T && !T.i.some(([id]) => id === "btn-derechos")) T.i.push(["btn-derechos", "Derechos y obligaciones"]); renderPanel(); } catch (e) { logSilencioso(e); }
}

/* ============================================================
   Versión 46: «Contame qué pasa» (31/10/2026)
   El docente escribe la situación con sus palabras y Lapacho lo lleva a la herramienta y al caso.
   Funciona sin internet y sin IA: reglas de palabras y frases, con puntaje.
   Las situaciones urgentes (riesgo de suicidio, abuso, armas, emergencia de salud) van siempre primero,
   con los teléfonos de emergencia a mano. Dentro de Claude, si no hay coincidencia, se puede consultar
   a Claude con el texto anonimizado (pasa por la guarda de privacidad de la versión 44).
   Lo que se escribe no se guarda.
   ============================================================ */
const CT_ADULTO_DIR = /\b(director|directora|directivo|directivos|vice|vicedirector|vicedirectora|rector|rectora|regente|secretari[oa]|supervis\w*|coordinador\w*|la direccion|la escuela me|me piden|me pide|me pidio|me pidieron|me obligan|me exigen|me quieren|me mandan|me dijeron que tengo que|me labraron|me sancion\w*|me hicieron|me dicen que tengo que|tengo que venir|preceptor\w*)\b/;
const CT_ALUMNO = /\b(alumn\w*|estudiant\w*|chic[oa]s?|pib[ea]s?|companer\w*|curso|division|nene|nena|adolescente|menor)\b/;
const ctMC = tab => () => abrirMiCurso(tab);
const ctBtn = id => () => { const b = $(id); if (b) b.click(); };
const ctConv = id => () => abrirConv(id);
const ctDer = (tab, s) => () => abrirDerechos(tab, s);
const CT_RUTAS = [
  /* Urgentes: convivencia */
  {id:"conv-suicidio", k:["suici", "autol", "ahorc"], t:"Autolesiones o riesgo de suicidio", d:"Qué hacer ahora, qué no hacer y a quién llamar.", urg:["911", "0800-999-0091"], a:ctConv("suicidio"), p:[[/suicid\w*|matarse|matarme|(me|se|te) (voy|va|iba|quiere|queria|quiero|pensaba|piensa|vas) a (matar|morir)(?! de (risa|calor|frio|hambre|sueno|verguenza|aburrimiento|ganas|amor))|quitarse la vida|no (quiere|quiero|queria) (seguir|existir|estar mas)|desaparecer del mundo|(quiere|quiero|queria|quiera) morir(?! de (risa|calor|frio|hambre|sueno|verguenza|aburrimiento|ganas|amor))|no (quiere|quiero) vivir|autolesi\w*|se corta\w*|cortes en (los |sus )?(brazos|piernas|munecas)|se lastima\w*|lastimarse|hacerse dano/, 8]]},
  {id:"conv-abuso", k:["abuso", "abusa", "manose", "moret", "viola"], t:"Un estudiante cuenta maltrato o abuso", d:"Cómo escuchar, qué no preguntar, a quién avisar y el acta.", urg:["911", "102"], a:ctConv("abuso"), p:[[/abus\w*|manose\w*|viol(o|aron|acion)|maltrat\w*|(le|lo|la) pegan en (la|su) casa|golpes en (la|su) casa|(lo|la) tocaron|\b(lo|la) toco\b|(lo|la) toca(ba)?\b|toco a (una|un) (alumn|estudiant|nen)|me conto (que|algo)|moreton\w*|marcas de golpes|(madre|padre|mama|papa|padrastro|madrastra|tio|abuel[oa]|familia\w*|hermano)[^.]{0,30}\b(la|lo|le|los) (golpea\w*|pega\w*|maltrat\w*|encierra\w*)/, 8]]},
  {id:"conv-armas", k:[], t:"Armas en la escuela", d:"Qué hacer de inmediato y a quién llamar.", urg:["911"], a:ctConv("armas"), p:[[/\barma(s)?\b|cuchillo|navaja|revolver|pistola|\bfaca\b|arma blanca|tumbera/, 8]]},
  {id:"conv-salud", k:["desma", "convu", "sangr", "descom", "fiebr", "herid", "lesio"], t:"Accidente o emergencia de salud", d:"Primeros pasos, el 107 y el acta del traslado.", urg:["107", "911"], a:ctConv("salud"), p:[[/se desmay\w*|desmayo|convuls\w*|sangr\w*|accidente|se cayo|caida|se golpeo|golpe en la cabeza|descompen\w*|no respira|ataque de (asma|panico|epilepsia)|fractur\w*|se quebro|desvanec\w*|se ahoga/, 7]]},
  /* Convivencia */
  {id:"conv-consumo", k:["alcoh", "cerve", "vino", "ferne", "borra", "droga", "porro", "fuman", "tomand", "pasti"], t:"Consumo de sustancias", d:"Qué hacer, qué no hacer y la línea 141.", a:ctConv("consumo"), p:[[/alcohol|cerveza|fernet|vino|tomando|borrach\w*|droga\w*|marihuana|porro|fumando|faso|sustancia\w*|pastillas|vaper|vapeo|cocaina/, 6]]},
  {id:"conv-redes", k:["redes", "insta", "tikto", "whats", "video", "fotos", "captu", "cuent", "grupo"], t:"Violencia en redes, sexting o grooming", d:"Qué hacer con capturas, a quién avisar, cuándo denunciar.", a:ctConv("redes"), al:true, p:[[/grooming|sexting|fotos intimas|fotos desnud\w*|nudes|\bpack\b|cuenta falsa|perfil falso|ciberacoso|escrache|subieron (una |un )?(foto|video)|viralizaron|circula\w* (un |una )?(video|foto|audio|captura)|(fotos?|videos?)[^.]{0,30}(sin ropa|desnud\w*|intim\w*)|sin ropa|difund\w*|grupo del curso|un adulto le escribe|le escribe un adulto/, 7], [/(redes|instagram|tiktok|grupo de whatsapp|whatsapp del curso|historia de instagram)/, 3]]},
  {id:"conv-acoso", k:["acoso", "bully", "burla", "carga", "molest", "exclu", "aisla", "gorda", "gordo"], t:"Acoso escolar", d:"Cómo distinguirlo de un conflicto, qué hacer y el seguimiento.", a:ctConv("acoso"), al:true, p:[[/acoso|bullying|lo molestan siempre|la molestan siempre|todos los dias (lo|la|le)|se burlan|le hacen burla|lo cargan|la cargan|lo excluyen|la excluyen|se burla\w*|lo boludean|la boludean|(lo|la|le) (insultan|esconden|rompen|sacan|patean|empujan)\w*[^.]{0,40}(siempre|todos los dias|cada dia|todo el tiempo)|siempre (lo|la|le) (insultan|molestan|cargan|empujan)|nadie se junta con|lo dejan solo|la dejan sola/, 6]]},
  {id:"conv-genero", k:["gener", "machi", "discr", "racis", "homof", "trans"], t:"Violencia de género o discriminación", d:"Qué hacer ante burlas, discriminación o violencia en la pareja.", a:ctConv("genero"), p:[[/genero|machis\w*|discrimin\w*|racis\w*|homofob\w*|transfob\w*|por ser (gay|lesbiana|trans|mujer|varon|boliviano|paraguayo|gordo|gorda)|el novio le pega|la novia le pega|violencia en la pareja|xenofob\w*/, 6]]},
  {id:"conv-adulto", k:["padre", "madre", "famil", "tutor", "abuel"], t:"Un familiar u otro adulto agrede o amenaza", d:"Cómo resguardarte, a quién llamar y el acta.", a:ctConv("adulto"), p:[[/(padre|madre|familiar|tutor|tutora|abuel[oa]|mama|papa|tio|tia|hermano mayor)\b[^.]{0,50}(agredi\w*|amenaz\w*|grit\w*|insult\w*|vino a pelear|me pego|pego a|violent\w*|prepotent\w*)/, 8], [/me (amenazo|insulto|agredio|grito) (un|una|el|la) (padre|madre|familiar|tutor)/, 8]]},
  {id:"conv-pelea", k:["pelea", "pegar", "pegar", "golpe", "pinas", "tromp", "empuj", "pelo", "rasgu", "mordi", "tirar", "tiraro"], t:"Pelea o conflicto entre estudiantes", d:"Cómo separar, a quién avisar, el acta y la reparación.", a:ctConv("pelea"), al:true, p:[[/pelea\w*|pelear\w*|pelearon|se pegaron|pina\w*|trompad\w*|cachetad\w*|bofetad\w*|golpearon|le pego (a|un|una)|se agarraron|se trenzaron|a las manos|(se )?tiraron del pelo|se arañaron|se aranaron|agresion|agredi\w*|amenaz\w*|empuj\w*|discusion fuerte|se insultaron|patada\w*/, 6]]},
  {id:"conv-leve", k:["celul", "respe", "tarde", "charl", "interr", "desor"], t:"Faltas a los acuerdos de convivencia", d:"Celular, impuntualidad, falta de respeto: qué hacer y cómo registrarlo.", a:ctConv("leve"), al:true, p:[[/celular en (la )?clase|no trabaja\w*|impuntual\w*|llega\w* tarde|falta\w* (el|de) respeto|me falta\w* el respeto|no hacen caso|no me hacen caso|indisciplina|desorden|mal comportamiento|se portan mal|no se callan|charlan todo el tiempo|interrump\w*|copiaron|se copiaron/, 5]]},
  /* La dirección me pide algo */
  {id:"der-mensajes", k:["mensa", "whats", "audio", "llama", "correo", "noche", "domin", "finde"], t:"Mensajes o reuniones fuera de horario", d:"¿Me corresponde? Ley 9.897 de desconexión digital.", a:ctDer("pedidos", "mensajes"), dir:true, p:[[/(mensaj\w*|audio\w*|me escrib\w*|whatsapp|wsp|me llam\w*|correo|mail|reunion virtual|meet|zoom)[^.]{0,60}(noche|fin de semana|domingo|sabado|fuera de (mi )?horario|madrugada|vacaciones|feriado|\d{2} ?h|a las (2[0-3]|0?[0-6])\b)/, 7], [/(noche|fin de semana|domingo|fuera de (mi )?horario|madrugada)[^.]{0,60}(mensaj\w*|whatsapp|me llam\w*|correo|reunion)/, 7]]},
  {id:"der-extra", k:["queda", "horas", "sabad", "pinta", "limpi", "tarde", "cobra", "pago"], t:"Tareas o más tiempo fuera de tu horario", d:"¿Me corresponde? Qué dice la norma y cómo pedirlo por escrito.", a:ctDer("pedidos", "extra"), dir:true, p:[[/(quedarme|quede|quedar|quedes)[^.]{0,30}(mas|tarde|despues|hasta)|horas extra\w*|fuera de (mi )?horario|sin (cobrar|pago|pagar)|gratis|trabajar de mas|contraturno|venir a la tarde|venir a la manana|(venga|venir|vaya|ir|vengamos|vayamos) (el |los )?(sabado|domingo|feriado)s?\b/, 6]]},
  {id:"der-actos", k:["acto", "actos", "desfi", "reuni", "jorna"], t:"Convocatoria a un acto o reunión", d:"¿Me corresponde? En tu horario y fuera de él.", a:ctDer("pedidos", "actos"), dir:true, p:[[/(ir|venir|asistir|estar) (a|al|en) (un |el |los )?(acto|actos|desfile|reunion)|reunion (de personal|institucional|plenaria|general)|jornada institucional|venir un sabado|el sabado a la escuela/, 6]]},
  {id:"der-cambio", k:["cambi", "turno", "trasl", "mover", "moverm"], t:"Cambio de curso, turno o escuela", d:"¿Me corresponde? Estatuto del Docente, art. 6.", a:ctDer("pedidos", "cambio"), dir:true, p:[[/me (cambiaron|cambian|quieren cambiar|pasaron|sacaron|mueven|movieron)[^.]{0,40}(curso|turno|horario|escuela|division|materia|horas)|me (\w+ )?(cambi\w*|pas\w*|mov\w*|mand\w*) (a|al|de) (otro |otra |el |la )?(curso|turno|escuela|division|horario)|traslado|me (sacaron|quitaron|redujeron) (las |unas )?horas/, 7]]},
  {id:"der-observar", k:["obser", "plani", "carpe", "super"], t:"Observación de clase o pedido de planificación", d:"Sí corresponde, con criterios claros y devolución.", a:ctDer("pedidos", "observar"), dir:true, p:[[/observ(ar|o|aron|an|e) (mi |la |una |de )?clase|me (observa|observan|observo)|(revisar|revisa|revisan|reviso|pide|piden|pidio|entregar) (mi |la |las )?planificacion\w*|(entregu\w*|present\w*|mand\w*|subir|suba) (le |mi |la |las )*planificacion\w*|carpeta didactica|la supervisora viene/, 7]]},
  {id:"der-acta", k:["firma", "acta", "notif"], t:"Firmar un acta o una notificación", d:"Qué significa firmar y cómo dejar tu desacuerdo.", a:ctDer("pedidos", "acta"), dir:true, p:[[/firm(ar|e|o|en|aron)[^.]{0,20}(acta|notificacion|llamado de atencion|apercibimiento|libro)|me hicieron firmar|me piden (que )?firm\w*|me notificaron/, 7]]},
  {id:"der-sancion", k:["sanci", "sumar", "aperc", "descu", "suspe"], t:"Sanción, sumario o descuento", d:"Tu derecho a defensa y qué pedir por escrito.", a:ctDer("pedidos", "sancion"), dir:true, p:[[/sancion\w*|sumario|apercib\w*|suspension|suspendieron|me van a sancionar|descargo|me labraron|me descont\w*|descuento|llamado de atencion/, 7]]},
  {id:"der-edificio", k:["techo", "cable", "luz", "agua", "rajad", "derru", "gotera"], t:"Edificio o aula insegura", d:"Tu derecho a condiciones de seguridad y cómo informarlo.", a:ctDer("pedidos", "edificio"), p:[[/techo|cables|electric\w*|se llueve|goteras|sin luz|sin agua|insegur\w*|peligros\w*|derrumb\w*|rajadura|se cae el|vidrios rotos|banos (rotos|clausurados)|no hay (luz|agua|gas)|sin (luz|agua|gas)\b|frio en el aula|calor en el aula|sin ventiladores/, 6]]},
  {id:"der-propios", k:["celul", "datos", "proye", "propio", "mio"], t:"Usar tu celular o tus materiales", d:"No es una obligación: qué dice la ley.", a:ctDer("pedidos", "propios"), dir:true, p:[[/(con|usar|uso) (mi|mis) (celular|datos|computadora|notebook|parlante|proyector|impresora)|de mi bolsillo|pagar (yo|de mi)|comprar (yo )?(materiales|fotocopias|tizas|fibrones)|mis (materiales|fotocopias)|(traiga|traer|lleve|llevar|use|usar|ponga|pague|compre) (el |la |los |las )?(mio|mia|mios|mias|propi\w*)/, 6]]},
  {id:"der-gremio", k:["gremi", "atep", "sadop", "paro", "asamb"], t:"Gremio, asambleas y paros", d:"Tu derecho a la libre agremiación.", a:ctDer("pedidos", "gremio"), p:[[/gremio|\batep\b|\bsadop\b|asamblea|\bparo\b|afiliar\w*|huelga|medida de fuerza/, 6]]},
  {id:"der-nota", k:["nota", "aprue", "aprob", "desap"], t:"Te piden cambiar una nota", d:"Qué dice la norma y cómo responder por escrito.", a:ctDer("pedidos", "nota"), dir:true, p:[[/(cambi\w*|sub(ir|a|e|irle|ile)|modific\w*|levant\w*|poner(le)?) (le |la |una |su |esa )*(nota|calificacion)|aprobar a (un|una|el|la|ese|esa)|que (lo|la|los|las) apruebe|que apruebe\w*|aprobar(lo|la|los|las)|regalar (la |una )?nota|que no (lo|la) desapruebe/, 7]]},
  {id:"der-recreo", k:["recre", "guard", "cubri", "libres"], t:"Cuidar recreos o cubrir otro curso", d:"¿Me corresponde? Qué hacer si quedás a cargo.", a:ctDer("pedidos", "recreo"), dir:true, p:[[/cuidar (el |los )?recreo\w*|guardia de recreo|cubrir (un |el |una |otro |otra )?(curso|hora|division|grado)|horas libres|hora libre|quedarme con (otro|un) curso|reemplazar a (un|una) (colega|companer\w*|profe\w*)/, 6]]},
  {id:"der-licencia", t:"Te niegan una licencia", d:"Cómo pedir el fundamento por escrito.", a:ctDer("pedidos", "licencia"), dir:true, p:[[/(negaron|niegan|rechazaron|cuestionan|cuestionaron|no me (dan|dieron|quieren dar)) (la |una |mi )?licencia/, 9]]},
  {id:"der-derechos", t:"Tus derechos y obligaciones", d:"La lista completa, con la norma de cada uno.", a:ctDer("docente"), p:[[/mis derechos|derechos (docentes|del docente)|me corresponde|mis obligaciones|que (puedo|debo) (hacer|negarme)|puedo negarme|tengo que aceptar|estoy obligad[oa]/, 5]]},
  {id:"der-estudiantes", t:"Derechos y obligaciones de los estudiantes", d:"Con las sanciones y una versión para el aula.", a:ctDer("estudiantes"), p:[[/derechos (de los|del|tienen los|de mis) (alumn\w*|estudiant\w*)|derechos[^.]{0,25}(alumn\w*|estudiant\w*)|obligaciones (de los|del) (alumn\w*|estudiant\w*)|pueden sancionar(lo|la|los)|lo pueden echar|expulsar|sanciones a (los )?(alumn|estudiant)/, 6]]},
  /* Mi trabajo de todos los días */
  {id:"licencias", k:["licen", "enfer", "opera", "medic", "final", "feria", "mudan", "duelo"], t:"Licencias y feriados", d:"Qué licencia te corresponde, los días y el plan de descanso.", a:ctBtn("btn-licalc"), p:[[/licencia|carpeta medica|me enferme|enferm\w*|operacion|operar(me)?|embaraz\w*|maternidad|paternidad|rendir (un )?(final|examen)|duelo|fallecio|fallecimiento|me caso|casamiento|mudanza|feriado|cuantos dias|vacaciones/, 5]]},
  {id:"ausencia", k:["falta", "faltar", "falto", "suple", "adela"], t:"Actividades para cuando no estés", d:"Lo que el curso puede hacer sin vos, para seguir con el tema.", a:ctBtn("btn-ausencia"), p:[[/(\bfalto\b|faltare|voy a faltar|falto (manana|el|la)|no vengo|faltar (manana|el|la|una)|no voy a (estar|ir)|me ausento|no puedo ir|no voy a poder ir|tengo que faltar)/, 6], [/dejar (actividades|tarea|algo)|actividades para (el |la )?(suplente|curso)|adelantar (el |los )?tema/, 6]]},
  {id:"suplente", t:"Guía para el suplente", d:"Lo que necesita saber quien te reemplaza.", a:ctBtn("btn-suplente"), p:[[/suplente|reemplazante|me reemplaza|guia para (el|la) suplente/, 5]]},
  {id:"planificar", k:["plani", "secue", "clase", "proye"], t:"Planificar una clase o una secuencia", d:"El formulario de planificación, con los saberes y los NAP.", a:() => { if (document.querySelector(".app.nav-desk")) irDesk("plan"); else irSeccion("plan"); const t = $("tema"); if (t) t.focus(); }, p:[[/planific\w*|secuencia|armar (una|la|mi) clase|preparar (una|la|mi) clase|dar (una|la) clase (de|sobre)|clase (de|sobre) [a-z]|proyecto (de|sobre)|\babp\b|planificacion anual/, 4]]},
  {id:"coher", t:"Revisar la coherencia de la planificación", d:"Objetivos, actividades y evaluación; Bloom y DUA.", a:ctBtn("btn-coher"), p:[[/coherencia|revisar (mi|la) planificacion|esta bien (mi|la) planificacion|objetivos|bloom|\bdua\b/, 5]]},
  {id:"libreto", t:"Clases desde un libreto o cuadernillo", d:"Texto, PDF o fotos convertidos en clases con los NAP.", a:ctBtn("btn-libreto"), p:[[/libreto|cuadernillo|planea|libro de texto|desde un pdf|manual/, 5]]},
  {id:"rutinas", t:"Rutinas de pensamiento", d:"Para el inicio, el desarrollo o el cierre.", a:ctBtn("btn-rutinas"), p:[[/rutina\w*|pensamiento visible|veo,? pienso/, 5]]},
  {id:"dinam", k:["dinam", "juego", "motiv", "atenc", "aburr"], t:"Dinámicas que funcionan", d:"Para que participen y presten atención.", a:ctBtn("btn-dinam"), p:[[/dinamica\w*|juego\w*|motivar\w*|no prestan atencion|no participan|aburr\w*|desmotivad\w*|romper el hielo|(no|poco|que|para que)[^.]{0,25}particip\w*/, 5]]},
  {id:"repaso", t:"Repasar la clase", d:"Preguntas y actividades para recuperar lo visto.", a:ctBtn("btn-repaso"), p:[[/repas\w*|recuperar lo visto|no se acuerdan|se olvidaron/, 5]]},
  {id:"preg", k:["prueb", "exame", "evalu", "cuest"], t:"Preguntas y pruebas", d:"Armar una prueba, un TP o un cuestionario.", a:ctBtn("btn-preg"), p:[[/prueba\b|pruebas|examen escrito|evaluacion escrita|cuestionario|multiple choice|trabajo practico|\btp\b|armar (una )?evaluacion/, 5]]},
  {id:"corregir", t:"Corregir con foto", d:"Las hojas de respuestas, corregidas con la cámara.", a:() => abrirCorregir(), p:[[/corregir|correccion|hojas de respuesta\w*/, 5]]},
  {id:"asis", k:["asist", "lista", "ausen", "falta"], t:"Tomar asistencia", d:"Mi curso › Asistencia.", a:ctMC("asis"), p:[[/asistencia|tomar lista|pasar lista|presentes|ausentes|inasistencia\w*|viene faltando|faltan mucho|falta mucho|dejo de venir|abandon\w*/, 5]]},
  {id:"notas", k:["notas", "prome", "calif", "trime"], t:"Notas del curso", d:"Mi curso › Notas: carga, promedios y grupos.", a:ctMC("notas"), p:[[/\bnotas\b|calificacion\w*|promedio\w*|planilla de notas|libreta/, 4]]},
  {id:"familias", k:["padre", "madre", "famil", "citar"], t:"Comunicación con las familias", d:"Mi curso › Familias: citaciones e informes.", a:ctMC("familias"), p:[[/(citar|hablar con|llamar|reunion con|escribirle|avisar|reunirme con) (a )?(los |la |el |sus |su )?(padres|familia\w*|madre|padre|tutor\w*|mama|papa)|informe para (la |las )?familia\w*|nota para (los )?padres|cuaderno de comunicaciones/, 6]]},
  {id:"cierre", k:["prece", "cierr", "boleti"], t:"Cierre del trimestre y planillas", d:"Mi curso › Cierre y Para entregar.", a:ctMC("cierre"), p:[[/cierre (del |de )?(trimestre|cuatrimestre|ano|periodo)|cerrar (el )?(trimestre|cuatrimestre|periodo)|entregar (las )?notas|preceptor\w*|planilla para (la )?preceptoria/, 5]]},
  {id:"conducta", t:"Registro de conducta", d:"Mi curso › Conducta.", a:ctMC("cond"), p:[[/registro de conducta|anotar (la )?conducta|observaciones de conducta/, 5]]},
  {id:"ppi", k:["disca", "integ", "inclu", "adecu", "apoyo", "visua", "audit", "motri"], t:"PPI y apoyos", d:"Proyecto pedagógico individual, centrado en barreras y apoyos.", a:ctBtn("btn-ppi"), p:[[/\bppi\b|discapacidad|integracion|inclusion|adecuacion\w*|acompanante terapeutico|\bat\b|maestr[oa] integrador\w*|\btea\b|tdah|dislexia|certificado de discapacidad|\bcud\b/, 6]]},
  {id:"feria", k:["feria$","ferias$","cienc","stand"], t:"Feria de ciencias", d:"Requisitos del stand, informe y registro pedagógico.", a:ctBtn("btn-feria"), p:[[/\bferias?\b/, 6]]},
  {id:"muestra", t:"Muestra de la escuela", d:"Proyecto, fichas de stand e invitación.", a:ctBtn("btn-muestra"), p:[[/muestra|exposicion anual|\bstand\b/, 5]]},
  {id:"salidas", t:"Salidas educativas", d:"Autorizaciones y planilla del día.", a:ctBtn("btn-salidas"), p:[[/salida\w* (educativ\w*|didactic\w*)|excursion|visita (a|al)|viaje (de estudios|con el curso)|autorizacion\w*/, 6]]},
  {id:"actos", t:"Actos y efemérides", d:"El calendario y el guion del acto.", a:ctBtn("btn-actos"), p:[[/efemeride\w*|guion del acto|organizar (el )?acto|me toca (el|un) acto|armar el acto|dia de la (bandera|independencia|tradicion|madre)/, 6]]},
  {id:"actas", t:"Actas de reunión", d:"Para reuniones de área, de departamento o con familias.", a:ctBtn("btn-actas"), p:[[/acta de (la )?reunion|reunion de (departamento|area)|labrar (un |el )?acta|escribir (un |el )?acta/, 6]]},
  {id:"cargos", t:"Cargos disponibles", d:"Vacantes del SIME, escenarios y postulaciones.", a:ctBtn("btn-cargos"), p:[[/\bcargo\b|cargos|vacante\w*|\bsime\b|horas catedra|suplencia\w*|interinato|titulariz\w*|postular\w*/, 5]]},
  {id:"capac", t:"Capacitaciones con puntaje", d:"Cursos que suman y tu puntaje.", a:() => abrirCapac("buscar"), p:[[/capacitacion\w*|curso\w* (que suman|con puntaje|para sumar)|puntaje|\binfod\b|junta de clasificacion|sumar puntos/, 5]]},
  {id:"legajo", t:"Mi legajo", d:"Títulos, capacitaciones, Junta y licencias.", a:ctBtn("btn-legajo"), p:[[/legajo|mis titulos|antiguedad|mis certificados|\bcv\b|curriculum/, 5]]},
  {id:"respaldo", k:["copia", "respa", "perde", "perdi", "borro", "datos"], t:"Copia de seguridad", d:"Para no perder tus datos o pasarlos a otro dispositivo.", a:ctBtn("btn-respaldo"), p:[[/copia de seguridad|respaldo|cambie de celular|celular nuevo|pasar (mis |los )?datos|perdi (mis |los )?datos|se (me )?borr(o|aron)/, 6]]},
  {id:"pin", t:"Proteger con PIN", d:"Bloquea la pantalla en un dispositivo compartido.", a:ctBtn("btn-pin"), p:[[/\bpin\b|que no vean (mis|los) datos|celular compartido|computadora compartida|bloquear (la )?app/, 5]]},
  {id:"cifra", k:["cifra", "contra", "robar", "robo"], t:"Contraseña para tus datos", d:"Cifra lo guardado, por si perdés el dispositivo.", a:ctBtn("btn-cifra"), p:[[/cifrar|contrasena|me (robaron|roben)|perdi el (celular|telefono)|si me roban/, 6]]},
  {id:"cole", t:"Colectivos TESA y Exprebus", d:"Horarios y pasajes.", a:ctBtn("btn-cole"), p:[[/colectivo\w*|\btesa\b|exprebus|pasaje\w*|horario del (colectivo|omnibus)/, 6]]}
];
const ctTexto = s => " " + norm(String(s || "")).replace(/[¿?¡!.,;:()«»"]/g, m => (m === "." ? "." : " ")).replace(/\s+/g, " ") + " ";
function ctAnalizar(texto){
  const t = ctTexto(texto);
  if (t.trim().length < 3) return [];
  const dir = CT_ADULTO_DIR.test(t), alu = CT_ALUMNO.test(t);
  const tok = t.split(/[^a-zñ]+/).filter(w => w.length >= 4);
  const out = [];
  CT_RUTAS.forEach(r => {
    let s = 0; const vio = [];
    r.p.forEach(([re, w]) => { const m = t.match(re); if (m){ s += w; vio.push(m[0].trim()); } });
    const pega = (w, st) => st.endsWith("$") ? w === st.slice(0, -1) : w.startsWith(st);
    const kk = (r.k || []).filter(st => tok.some(w => pega(w, st)));
    if (kk.length){ s += Math.min(9, 3 * kk.length); if (!vio.length) vio.push(...kk.map(st => tok.find(w => pega(w, st)))); }
    if (!s) return;
    if (!r.p.some(([re]) => re.test(t)) && kk.length < 2 && !r.urg) return;
    if (r.id === "planificar" && dir) s -= 3;
    if (r.dir && dir) s += 3;
    if (r.al && alu) s += 2;
    if (r.urg) s += 20;
    out.push({r, s, vio:[...new Set(vio)]});
  });
  return out.sort((a, b) => b.s - a.s);
}
const CT = {px:null, ultimo:"", ia:false};
function ctTel(n){ const c = CONV_TEL.find(x => x.n === n); return c ? `<a class="btn btn-sm ct-tel" href="${telHref(c)}">${esc(c.n)}<small>${esc(c.t)}</small></a>` : ""; }
function htmlCtResultados(texto, L, desdeIA){
  if (!String(texto || "").trim()) return "";
  if (!L.length) return `<div class="ct-nada"><p>No encontré una herramienta para eso. Probá con otras palabras (por ejemplo, «se pelearon dos alumnos» o «la directora me pide quedarme hasta tarde»).</p>
    ${caps.sample && !CT.ia ? `<div class="cur-bar"><button type="button" class="btn btn-sm" data-ct="ia">Preguntarle a Claude</button></div><p class="hint">Antes de enviar, Lapacho quita nombres de estudiantes y datos de salud, y te pide permiso.</p>` : ""}
    <p class="hint">También podés ver todas las herramientas en «¿Qué querés hacer?».</p></div>`;
  const urg = L.filter(x => x.r.urg), resto = L.filter(x => !x.r.urg);
  const top = [...urg.slice(0, 1), ...resto].slice(0, 3);
  const tels = urg.length ? [...new Set(urg.flatMap(x => x.r.urg))] : [];
  return `${tels.length ? `<div class="ct-urg" role="alert"><p><b>Si alguien corre peligro ahora, llamá primero.</b> Después seguí la guía.</p><div class="ct-tels">${tels.map(ctTel).join("")}</div></div>` : ""}
    <p class="ct-intro">${desdeIA ? "Según Claude, esto es lo que te sirve:" : top.length > 1 ? "Esto es lo que más se parece a lo que contaste:" : "Esto es lo que te sirve:"}</p>
    <ul class="ct-res">${top.map((x, i) => `<li class="${i === 0 ? "ct-pri" : ""}"><div><b>${esc(x.r.t)}</b><span>${esc(x.r.d)}</span>${x.vio.length ? `<small>Por lo que escribiste: ${x.vio.slice(0, 3).map(v => `«${esc(v)}»`).join(", ")}</small>` : ""}</div><button type="button" class="btn btn-sm${i === 0 ? " btn-primary" : ""}" data-ctir="${esc(x.r.id)}">Abrir</button></li>`).join("")}</ul>`;
}
function htmlContame(px){
  return `<section class="ct" aria-labelledby="${px}-t"><h2 class="pn-t" id="${px}-t">Contame qué pasa</h2>
    <p class="hint">Buscá una herramienta, una planificación, un estudiante o un artículo, o escribí la situación con tus palabras. Lo que escribís no se guarda.</p>
    <div class="ct-f"><label class="sr-only" for="${px}-in">Qué pasa</label><textarea id="${px}-in" rows="2" placeholder="Ej.: Dos alumnos se pelearon en el recreo" data-ctin></textarea><button type="button" class="btn btn-primary" data-ct="buscar">Buscar ayuda</button></div>
    <div class="ct-ej" role="group" aria-label="Ejemplos">${["Dos alumnos se pelearon en el recreo", "La directora me escribe a la noche", "Mañana falto y quiero dejar actividades", "Me piden firmar un acta"].map(e => `<button type="button" class="ct-ejb" data-ctej="${esc(e)}">${esc(e)}</button>`).join("")}</div>
    <div class="ct-out" id="${px}-out" aria-live="polite"></div></section>`;
}
function ctBuscarV53(box, texto){
  const out = box.querySelector(".ct-out"); if (!out) return;
  CT.ultimo = texto; CT.ia = false;
  const L = ctAnalizar(texto);
  out.innerHTML = htmlCtResultados(texto, L);
  CT.res = L;
}
async function ctPreguntarIA(box){
  const out = box.querySelector(".ct-out"); if (!caps.sample || !CT.ultimo) return;
  CT.ia = true; out.innerHTML = `<p class="hint" role="status">Consultando a Claude…</p>`;
  const lista = CT_RUTAS.map(r => `${r.id}: ${r.t}`).join("\n");
  try {
    const r = await caps.sample.json(`Sos parte de Lapacho, una app para docentes de secundaria de Tucumán. Un docente describe una situación. Elegí del listado hasta tres herramientas que le sirvan, de la más a la menos útil. Devolvé solo JSON: {"ids":["id1","id2"]}. Si ninguna sirve, {"ids":[]}.\n\nListado:\n${lista}\n\nSituación: ${CT.ultimo.slice(0, 800)}`, {modelTier:"default", cache:false});
    const ids = (r && Array.isArray(r.ids) ? r.ids : []).filter(id => CT_RUTAS.some(x => x.id === id)).slice(0, 3);
    const L = ids.map((id, i) => ({r:CT_RUTAS.find(x => x.id === id), s:10 - i, vio:[]}));
    CT.res = L;
    out.innerHTML = L.length ? htmlCtResultados(CT.ultimo, L, true) : `<p class="hint">Claude tampoco encontró una herramienta para eso. Mirá «¿Qué querés hacer?».</p>`;
  } catch (e) {
    out.innerHTML = `<p class="hint">${esc(e && e.code === "cancelado" ? "No se envió nada a Claude." : e && e.code === "ia_off" ? GEN_ERR.ia_off : "No se pudo consultar a Claude. Probá de nuevo.")}</p>`;
  }
}
function ctIr(id){
  const R = CT_RUTAS.find(x => x.id === id); if (!R) return;
  if ($("contame") && $("contame").open) cerrarDialogo("contame");
  try { R.a(); } catch (e) { registrarError("contame.ir", e); toast("No se pudo abrir esa herramienta."); }
}
function bindContame(raiz){
  if (!raiz || raiz.dataset.ctOk) return; raiz.dataset.ctOk = "1";
  raiz.addEventListener("click", e => {
    const box = e.target.closest(".ct"); if (!box) return;
    const ej = e.target.closest("[data-ctej]"); if (ej){ const t = box.querySelector("[data-ctin]"); t.value = ej.dataset.ctej; ctBuscar(box, t.value); return; }
    const b = e.target.closest("[data-ct]"); if (b){ if (b.dataset.ct === "buscar") ctBuscar(box, box.querySelector("[data-ctin]").value); else if (b.dataset.ct === "ia") ctPreguntarIA(box); return; }
    const ir = e.target.closest("[data-ctir]"); if (ir) ctIr(ir.dataset.ctir);
  });
  raiz.addEventListener("keydown", e => {
    if (e.key !== "Enter" || e.shiftKey || !e.target.matches("[data-ctin]")) return;
    e.preventDefault(); ctBuscar(e.target.closest(".ct"), e.target.value);
  });
}
function abrirContame(texto){
  const D = $("contame"); if (!D) return;
  abrirDialogo("contame");
  const t = $("ctd-in");
  if (texto){ t.value = texto; ctBuscar(D.querySelector(".ct"), texto); }
  t.focus();
}
function prepararContame(){
  if (!$("contame")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib" id="contame" aria-labelledby="ctd-t"><div class="lib-in"><div class="lib-head"><span></span><button type="button" class="linkbtn" data-cerrar="contame">Cerrar</button></div>${htmlContame("ctd")}</div></dialog>`);
  const m = document.querySelector("#m-herr [role='menu']");
  if (m && !$("btn-contame")) m.insertAdjacentHTML("afterbegin", `<button type="button" role="menuitem" id="btn-contame"><b>Contame qué pasa</b><small>Escribí la situación y te llevo a la herramienta</small></button>`);
}
/* Se arma antes de init(): el menú lateral y la hoja «Más» lo incluyen */
try { prepararContame(); } catch (e) { logSilencioso(e); }
/* En el inicio, arriba de «¿Qué querés hacer?» */
function renderPanelV52(){ renderPanelV44(); const P = $("panel"); if (P && !P.querySelector(".ct")) P.insertAdjacentHTML("afterbegin", htmlContame("ct")); }
/* El buscador de herramientas: si lo escrito parece una situación, ofrece ir directo */
function filtrarHerramientasV53(cont, texto, est){
  filtrarHerramientasV45(cont, texto, est);
  if (!est) return;
  let box = est.nextElementSibling && est.nextElementSibling.classList.contains("ct-sug") ? est.nextElementSibling : null;
  if (!box){ est.insertAdjacentHTML("afterend", `<p class="ct-sug"></p>`); box = est.nextElementSibling; }
  const t = String(texto || "").trim();
  if (t.split(/\s+/).length < 3){ box.innerHTML = ""; return; }
  const L = ctAnalizar(t), top = L.length ? (L.find(x => x.r.urg) || L[0]).r.t : "";
  box.innerHTML = `<button type="button" class="linkbtn" data-ctbusca="${esc(t)}">${top ? `Ir a «${esc(top)}»` : "Contame qué pasa"}</button>`;
}
function init56(){
  try {
    bindContame(document.body);
    const b = $("btn-contame"); if (b) b.addEventListener("click", () => abrirContame());
    document.addEventListener("click", e => { const x = e.target.closest("[data-ctbusca]"); if (!x) return; e.preventDefault(); abrirContame(x.dataset.ctbusca); });
    renderPanel();
  } catch (e) { registrarError("init56", e); }
}

