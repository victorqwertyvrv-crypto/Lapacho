/* ============================================================
   Versión 52: Trámites docentes (09/11/2026)
   Junta de Clasificación de Secundaria y Técnica, y Ministerio de Educación de Tucumán.
   Regla: cada dato lleva su fuente y su estado. Lo que no se encontró en una fuente
   oficial queda «a verificar» y se manda a la oficina que corresponde.
   Las reglas de «¿Me corresponde?» salen del texto de la Ley 3470 (Estatuto del Docente).
   Información orientativa: no reemplaza lo que diga la Junta ni el Ministerio.
   ============================================================ */
const TRA_REVISION = "2026-11-09";
const TRA_F = {
  ley3470:{n:"Ley 3470, Estatuto del Docente (texto consolidado)", u:"http://rig.tucuman.gov.ar/leyes/scan/scan/consolidadas/L-3470-consolidada.pdf"},
  d2926:{n:"Decreto 2926/5 (MEd) de 2009, ascenso de jerarquía", u:"https://padrones.educaciontuc.gov.ar/2020/ascenso.pdf"},
  d292:{n:"Decreto 292/5 (MEd) de 2026, escala de valoración", u:"https://padrones.educaciontuc.gov.ar/2020/DECRETO_292.pdf"},
  padrones:{n:"Comunicados y padrones de las Juntas", u:"https://padrones.educaciontuc.gov.ar/"},
  sime:{n:"SIME", u:"https://sime.educaciontuc.gov.ar/"},
  simeGuia:{n:"Guía de Trámites del Personal Educativo (SIME)", u:"https://sime.educaciontuc.gov.ar/GuiaTramites/GuiaTramites?ret=landing"},
  expedientes:{n:"Consulta de expedientes (SIME)", u:"https://sime.educaciontuc.gov.ar/ConsultaExpediente/Index"},
  tacha2026:{n:"Comunicado de la tacha 2026 (Ministerio de Educación, 23/07/2026)", u:"https://www.educaciontuc.gov.ar/2026/07/23/inicia-el-proceso-de-revision-de-antecedentes-tacha-convocatoria-y-padrones-2026/"},
  recep2024:{n:"Comunicado de recepción de documentación (Ministerio de Educación, 03/05/2024)", u:"https://www.educaciontuc.gov.ar/2024/05/03/las-juntas-de-clasificacion-docente-inician-el-periodo-de-recepcion-de-documentacion-para-la-convocatoria-2024-padrones-2025/"},
  novJuntas:{n:"Novedades de las Juntas (Ministerio de Educación)", u:"https://www.educaciontuc.gov.ar/novedades-juntas/"},
  f546:{n:"Formulario F.546: nombramiento interino o suplente", u:"https://guiadetramites.tucuman.gob.ar/form/12/F546.pdf"},
  f547:{n:"Formulario F.547: expediente de nombramiento", u:"https://guiadetramites.tucuman.gob.ar/form/12/F547.pdf"},
  fasc:{n:"Formulario de ascenso y licencia por cargo de mayor jerarquía", u:"https://guiadetramites.tucuman.gob.ar/form/12/ASCENSOYLICENCIAPORCARGODEMAYORJERARQUIA.pdf"},
  f538:{n:"Formulario F.538: incentivo docente", u:"https://guiadetramites.tucuman.gob.ar/form/12/F538.pdf"},
  alta:{n:"Guía de Trámites de Tucumán: alta de cargos", u:"https://guiadetramites.tucuman.gob.ar/tramite/11375/alta-de-cargos.html"},
  baja:{n:"Guía de Trámites de Tucumán: baja de cargos", u:"https://guiadetramites.tucuman.gob.ar/tramite/11385/baja-de-cargos.html"},
  jubil:{n:"Guía de Trámites de Tucumán: inicio de jubilación", u:"https://guiadetramites.tucuman.gob.ar/tramite/11450/inicio-de-tramite-para-jubilacion.html"},
  expSec:{n:"Guía de Trámites de Tucumán: expedientes de Educación Secundaria", u:"https://guiadetramites.tucuman.gob.ar/tramite/8372/presentacion-de-expedientes-educacion-secundaria.html"},
  titulos:{n:"Guía de Trámites de Tucumán: gestión de títulos", u:"https://guiadetramites.tucuman.gob.ar/tramite/11439/gestion-de-titulos-segun-nivel.html"},
  circ01:{n:"Circular 01/2026 (DGTyCE): emisión digital de títulos", u:"https://www.educaciontuc.gov.ar/departamento-de-titulos/doc/circular-01-2026-emision-digital-titulos.pdf"},
  circ02:{n:"Circular 02/26 de Educación Especial: orientaciones administrativas 2026", u:"https://www.educaciontuc.gov.ar/wp-content/uploads/2026/04/CircularN2.26OrientacionesadministrativasparaelCicloLectivo2026.pdf"},
  formar:{n:"Guía de Trámites de Tucumán: capacitaciones FORMAR", u:"https://guiadetramites.tucuman.gob.ar/tramite/12197/capacitaciones-docentes-formar.html"},
  guia2023:{n:"Guía para el desempeño profesional del docente 2023 (Ministerio de Educación)", u:"https://des-tuc.infd.edu.ar/sitio/wp-content/uploads/2023/10/Guia-para-el-desempeno-profesional-del-docente.pdf"}
};
/* Estado de cada dato: oficial (texto oficial completo), parcial (fuente oficial que no detalla todo), verificar */
const TRA_EST = {oficial:["Fuente oficial", "ok"], parcial:["Oficial, sin detalle", "sec"], verificar:["A verificar", "nv"]};

/* ---------- ¿Me corresponde? (Ley 3470) ----------
   Cada trámite pide solo los datos que necesita. evaluar() devuelve una lista de reglas
   con su resultado: si (cumple), no (no cumple), dep (depende de algo que la app no sabe). */
const TRA_Q = [
  {id:"padron", t:"Inscribirme en los padrones de interinatos y suplencias", d:"La inscripción anual en la Junta para tomar horas o cargos.", campos:["nac", "edad", "serv", "titulo"]},
  {id:"traslado", t:"Pedir un traslado", d:"Cambiar de escuela siendo titular.", campos:["titular", "aniosCargo", "causa", "sancion"]},
  {id:"permuta", t:"Hacer una permuta", d:"Intercambiar el cargo con otro titular.", campos:["titular", "igual", "situacion", "finCiclo"]},
  {id:"reinc", t:"Reincorporarme a la docencia", d:"Volver a un cargo titular que dejaste.", campos:["aniosTit", "aniosFuera", "motivo", "concepto5", "edad", "jubilable", "tituloOk"]},
  {id:"ascenso", t:"Concursar un ascenso", d:"De jerarquía (por ejemplo, vicedirección) o de categoría.", campos:["titularInf", "llamado", "concepto3", "asist", "sumario"]},
  {id:"director", t:"Concursar la dirección de una escuela", d:"Además de lo que pide cualquier ascenso.", campos:["llamado", "frente", "frenteTuc"]},
  {id:"acrec", t:"Sumar horas (acrecentamiento) o concentrar tareas", d:"Para titulares que quieren más horas o juntarlas en una escuela.", campos:["titular"]}
];
const TRA_CAMPOS = {
  nac:{l:"Nacionalidad", tipo:"sel", op:[["nativo", "Argentina, nativa"], ["nat5", "Naturalizada, con 5 años o más de residencia"], ["nat", "Naturalizada, con menos de 5 años de residencia"]]},
  edad:{l:"Tu edad (años)", tipo:"num"},
  serv:{l:"Años de servicio docente, en cualquier carácter y jurisdicción", tipo:"num"},
  titulo:{l:"Tu título para ese espacio curricular", tipo:"sel", op:[["doc", "Docente (profesorado)"], ["hab", "Habilitante (licenciatura, ingeniería u otro de grado)"], ["sup", "Supletorio (tecnicatura)"], ["est", "Todavía no tengo título (estudiante)"]]},
  titular:{l:"¿Sos titular en el cargo?", tipo:"sn"},
  aniosCargo:{l:"Años desde que ingresaste, te reincorporaste o te trasladaste por última vez", tipo:"num"},
  causa:{l:"¿Lo pedís por enfermedad o necesidad familiar comprobada?", tipo:"sn"},
  sancion:{l:"¿Te trasladaron por una sanción en los últimos 2 años?", tipo:"sn"},
  igual:{l:"¿El otro docente tiene tu misma jerarquía, tipo, rama, especialidad y categoría?", tipo:"sn"},
  situacion:{l:"¿Alguno de los dos está con licencia, en disponibilidad o con sumario?", tipo:"sn"},
  finCiclo:{l:"¿Faltan menos de 3 meses para que termine el ciclo lectivo?", tipo:"sn"},
  aniosTit:{l:"Años que fuiste titular en ese cargo", tipo:"num"},
  aniosFuera:{l:"Años desde que dejaste el cargo", tipo:"num"},
  motivo:{l:"¿Por qué dejaste el cargo?", tipo:"sel", op:[["ren", "Renuncia u otro motivo personal"], ["san", "Por una sanción"], ["aba", "Por abandono del cargo"]]},
  concepto5:{l:"Tu concepto promedio de los últimos 5 años", tipo:"sel", op:[["mb", "Muy bueno o más"], ["b", "Bueno o menos"]]},
  jubilable:{l:"¿Ya estás en condiciones de jubilarte?", tipo:"sn"},
  tituloOk:{l:"¿Tenés el título que hoy se exige para ese cargo?", tipo:"sn"},
  titularInf:{l:"¿Sos titular en actividad en el cargo inmediato inferior?", tipo:"sn"},
  llamado:{l:"¿Es el primer llamado o el segundo?", tipo:"sel", op:[["1", "Primer llamado"], ["2", "Segundo llamado (el primero quedó desierto)"]]},
  concepto3:{l:"Tu concepto de los últimos 3 años", tipo:"sel", op:[["mb", "Muy bueno o más"], ["b", "Bueno"], ["r", "Menos que bueno"]]},
  asist:{l:"Tu asistencia media de los últimos 3 años (%), sin contar licencias por maternidad, duelo o enfermedad justificada", tipo:"num"},
  sumario:{l:"¿Tuviste una sanción por sumario en los últimos 5 años?", tipo:"sn"},
  frente:{l:"Años al frente de curso", tipo:"num"},
  frenteTuc:{l:"De esos, años en escuelas de Tucumán", tipo:"num"}
};

/* ---------- La Junta: el año ---------- */
const TRA_CICLO = [
  {t:"Llevar la documentación al legajo", c:"Antes de inscribirte. En 2026 cerró el 25 de febrero", d:"Lo que no está en tu legajo no se puntúa. Es presencial, en el Centro de Atención al Docente (Av. Colón 451), con turno por la inicial del apellido.",
    vos:["Formulario de recepción generado en el SIME, en dos copias, con el detalle de lo que presentás", "Copia del DNI", "Título secundario (la primera vez)", "Título docente o profesional", "Certificados de cursos, numerados por folio y ordenados por fecha", "Si el título está en trámite: la constancia (vale un año y hay que renovarla)"],
    nota:"Si ya tenés legajo, llevás solo lo nuevo. En 2026 la recepción cerró el 25 de febrero, antes de la inscripción.", f:["recep2024"], est:"parcial"},
  {t:"Inscribirte o reinscribirte por el SIME", c:"Todos los años. Para los padrones 2026, del 26 de febrero al 12 de marzo", d:"Elegís escuelas, espacios curriculares y cargos dentro de lo que habilita tu título, e imprimís la constancia. Es todos los años.",
    vos:["Usuario del SIME", "Legajo ya presentado"], nota:"Las fechas cambian cada año y suelen extenderse por resolución. Para los padrones 2026 fue del 26 de febrero al 12 de marzo. La siguiente figura con apertura el 12 de noviembre de 2026; el cierre no lo pudimos confirmar.", f:["padrones", "sime"], est:"oficial"},
  {t:"Revisar el padrón provisorio (tacha)", c:"En 2026, del 28 de julio al 9 de septiembre", d:"Es el momento de reclamar si te cargaron mal el puntaje. Sacás turno por el SIME y vas a la Junta.",
    vos:["DNI", "Comprobante del turno", "Originales de tus antecedentes", "Copia de lo que quieras reemplazar"], nota:"En 2026 el padrón provisorio salió el 28 de julio y los turnos fueron hasta el 9 de septiembre.", f:["tacha2026"], est:"oficial"},
  {t:"Si no estás de acuerdo con lo que resolvió la Junta", c:"En cuanto te notifican", d:"Podés presentar un recurso de reposición ante la Junta, con apelación en subsidio ante el Ministerio, y recusar a un miembro con causa (Ley 3470, art. 53).",
    vos:["Escrito fundado, con lo que reclamás y por qué"], nota:"La ley no fija el plazo: consultalo en la Junta en cuanto te notifiquen. Para el concepto, que pone la escuela, el plazo es de 5 días hábiles (art. 45).", f:["ley3470"], est:"parcial"},
  {t:"Padrón definitivo", c:"Cuando se resuelven las tachas", d:"Con las tachas resueltas, la Junta publica el padrón definitivo de cada escuela y espacio curricular. Solo quien figura ahí puede postularse.", vos:[], f:["padrones"], est:"oficial"},
  {t:"Postularte a las vacantes", c:"Cada vez que se publica una vacante", d:"Las vacantes se publican en el SIME, con la escuela, la carga horaria y el carácter, y te postulás desde ahí. Lapacho te avisa en «Cargos disponibles».",
    vos:["Usuario del SIME", "Al designarte: DNI y declaración jurada de cargos"], nota:"Un protocolo que circula dice que cada vacante se expone 72 horas: no lo encontramos en una fuente oficial.", f:["sime"], est:"parcial"}
];
const TRA_JUNTA_EXTRA = [
  {t:"Llamados abiertos", d:"Se hacen cuando el padrón se agotó, cuando no hay inscriptos o cuando cambió el plan de estudios (Ley 3470, art. 52 inc. 5). Los requisitos los fija cada llamado. Es la vía más probable si todavía no tenés título.", f:["ley3470", "padrones"], est:"parcial"},
  {t:"Concurso de ingreso en titularidad", d:"Se ingresa por el cargo de menor jerarquía, por concurso de antecedentes con eventual oposición, y primero se titulariza a quien no tiene otro cargo titular (Ley 3470, arts. 11, 14 y 19). Solo cuando se convoca.", f:["ley3470"], est:"oficial"},
  {t:"Titularizaciones por ley", d:"En junio de 2025 la Legislatura aprobó la titularización de interinos de Secundaria, Superior y modalidades con tres años de antigüedad al 30 de junio de 2025. No verificamos el número de ley ni su reglamentación.", f:["novJuntas"], est:"verificar"},
  {t:"Estudiantes avanzados", d:"No encontramos una norma de Tucumán que habilite a estudiantes en los padrones ordinarios de Secundaria: la ley pide el título (art. 13). Preguntá en la Junta por los llamados abiertos y qué constancia piden.", f:["ley3470"], est:"verificar"},
  {t:"Baja de la inscripción o corrección de datos", d:"No hay un procedimiento publicado. Consultá en la Junta.", f:[], est:"verificar"},
  {t:"Consulta de expedientes", d:"El estado de cualquier expediente se consulta online en el SIME.", f:["expedientes"], est:"oficial"}
];
/* Qué enseñás y a qué Junta vas: los id son los de JUNTAS */
const TRA_RUTA = [
  ["secundaria", "Secundaria común y orientada"],
  ["tecnica", "Técnica, agrotécnica y formación profesional. También jóvenes y adultos: primaria, secundaria (CENS, CEJA, CEBA) y formación profesional"],
  ["superior", "Institutos superiores, educación especial, domiciliaria y hospitalaria, escuelas artísticas y talleres, y gabinetes y equipos de apoyo"],
  ["inicial", "Inicial, primaria y maestros especiales de primaria, también de Educación Física"]
];

/* ---------- Ministerio: qué papeles según la situación ---------- */
const TRA_SIT = [
  {id:"design", t:"Me designaron interino o suplente", d:"El expediente que arma la escuela después de que la Junta te propone.",
    vos:["Declaración jurada de cargos públicos y privados (dos originales), con todos tus cargos", "Copia autenticada de la constancia de CUIL", "Constancia de obra social (declaración jurada o carnet)", "Certificación de servicios, si trabajás en escuelas privadas (intervenida por la Dirección de Privados)", "Solo si es tu primer cargo: formulario de ingreso de personal y certificado de aptitud física (también si estuviste 18 meses sin trabajar)", "Si tenés una incompatibilidad: regularizarla dentro de las 48 horas", "Firma del formulario F.546"],
    otros:["Propuesta de designación firmada por la Junta", "Acta del concurso y copia autenticada del padrón", "Formulario F.501 (pedido de cobertura)", "Acta de toma de posesión, autenticada en la escuela", "Documentación de la causa de la vacante", "Parte de novedades docentes (tres ejemplares)"],
    donde:"Lo arma la dirección de tu escuela y sigue el circuito del Ministerio. Preguntá el plazo para tomar posesión y no lo dejes para después.", nota:"Si marcaste el cargo como asignado en «Cargos disponibles», ahí tenés esta misma lista con seguimiento.", f:["f546", "guia2023"], est:"oficial"},
  {id:"titular", t:"Me designaron titular", d:"Pide lo mismo que la designación interina, más papeles del nombramiento titular.",
    vos:["Declaración jurada de cargos públicos y privados (dos originales)", "Copia autenticada de la constancia de CUIL", "Constancia de obra social", "Certificación de servicios, si trabajás en escuelas privadas", "Solo si es tu primer cargo: formulario de ingreso de personal y certificado de aptitud física"],
    otros:["Propuesta de designación de la Junta y acta concursal", "Copia autenticada del padrón", "Acta de posesión del cargo", "Documentación de la causa de la vacante", "Formulario F.504, situación de revista (dos originales)", "Parte de novedades docentes (tres originales)", "Nombramiento en carácter titular (Ley 3470)", "Informe presupuestario F.505"],
    donde:"Lo arma la dirección de tu escuela y sigue el circuito del Ministerio.", f:["f547", "guia2023"], est:"oficial"},
  {id:"alta", t:"Que me paguen el cargo nuevo (alta)", d:"Para que el cargo entre en la liquidación de sueldos.",
    vos:["Fotocopias autenticadas (la ficha oficial no dice cuáles: lo más probable es que sean las del nombramiento)"], otros:["Formulario «Altas de cargos según carácter» o «Cambio de carácter»"],
    donde:"Dirección de Novedades Salariales, Av. Santa Fe 850. Tel. (381) 430-3970. Lunes a viernes, de 8 a 18.", f:["alta"], est:"parcial"},
  {id:"mayor", t:"Gané un cargo de mayor jerarquía", d:"Ascenso con licencia en el cargo que ya tenés. Lo firmás vos y lo eleva tu superior.",
    vos:["Fotocopia de los recibos de sueldo de los cargos por los que pedís licencia", "Declaración jurada de cargos públicos y privados", "Certificación de servicios, si tenés cargos en escuelas privadas", "Firma del formulario"],
    otros:["F.501 con la propuesta de la Junta, y F.503", "Acta de licencia en el cargo retenido, firmada por el director", "Copia autenticada del padrón y del acta concursal", "Copia autenticada del acta de toma de posesión", "Parte de novedades docentes (tres originales)"],
    donde:"Circuito del Ministerio, a través de tu escuela.", f:["fasc"], est:"oficial"},
  {id:"incent", t:"Me deben el incentivo docente", d:"Reclamo dirigido al Ministro, con el establecimiento, el número de boleta y el período.",
    vos:["Formulario F.538 completo y firmado", "Fotocopia de la disposición o del acta de toma de posesión", "Fotocopia de los recibos de sueldo de cada mes que reclamás"], otros:["Firma de tu superior jerárquico"],
    donde:"Ministerio de Educación, por mesa de entradas.", nota:"Si el docente falleció, los herederos suman acta de cese, partida de defunción, partidas que acrediten el parentesco y declaratoria de herederos.", f:["f538"], est:"oficial"},
  {id:"baja", t:"Dejo un cargo (baja)", d:"Renuncia o cese: para dar de baja el cargo en la liquidación.",
    vos:["Formulario «Bajas por cese»", "Copias autenticadas (la ficha no dice cuáles)"], otros:[],
    donde:"Dirección de Novedades Salariales, Av. Santa Fe 850. Tel. (381) 430-3970. Lunes a viernes, de 8 a 18.", f:["baja"], est:"parcial"},
  {id:"jubil", t:"Me quiero jubilar", d:"Se inicia presentando una carpeta.",
    vos:["La carpeta con los requisitos que publica la oficina (están en un enlace de la ficha oficial que no pudimos leer)"], otros:[],
    donde:"Relevamiento Previsional, Av. Santa Fe 850. Tel. (381) 421-3742. Lunes a viernes, de 8 a 18.", f:["jubil"], est:"verificar"},
  {id:"titulo", t:"Mi título: seguimiento o duplicado", d:"El título lo tramita la institución que te lo da: vos podés seguirlo y pedir un duplicado.",
    vos:["Para seguirlo: tus datos en la consulta online de titulos.educaciontuc.gov.ar", "Si el instituto te lo pide: fotocopia legible del título secundario y el comprobante de verificación con código QR (si es de cartón o de otra provincia)"],
    otros:["El instituto te carga en el Libro Matriz Digital del SIME dentro de los 30 días de aprobar el último espacio y presenta la documentación dentro de los 60 días"],
    donde:"Departamento de Gestión de Títulos y Certificados de Estudios, Maipú 1081, planta baja. Tel. (381) 497-1265. Lunes a viernes, de 8 a 18.", nota:"Desde 2026 los títulos de secundaria y de nivel superior se emiten en forma digital (Circular 01/2026).", f:["titulos", "circ01"], est:"oficial"},
  {id:"legajo", t:"Mi legajo en la escuela", d:"Lo que la escuela tiene que tener al día, entre otras cosas para la ART si tenés un accidente.",
    vos:["Declaración jurada escrita y declaración jurada en el SIME, con domicilio electrónico", "Fotocopia actualizada del DNI", "Tu domicilio real actualizado en el SIME"], otros:["Acta de toma de posesión del cargo", "Proposición de personal", "Tus días y horarios cargados en el SIME"],
    donde:"La dirección de tu escuela.", nota:"Si tenés un accidente de trabajo, hay que informarlo dentro de las 24 horas. La lista sale de una circular de Educación Especial: es razonable que Secundaria pida lo mismo, pero no encontramos una circular de Secundaria.", f:["circ02"], est:"parcial"},
  {id:"lic", t:"Pedir una licencia", d:"El régimen es el Decreto 505/14: los días y las causas están en «Licencias y feriados».",
    vos:["Lo que pida la escuela según la licencia (certificado médico, partida, constancia de examen)"], otros:[],
    donde:"Tu escuela y la División Licencias del Ministerio.", nota:"No encontramos una ficha oficial con el circuito: a quién se avisa, en qué plazo y dónde se hace el reconocimiento médico. Preguntalo en la escuela.", f:[], est:"verificar", licalc:true},
  {id:"exped", t:"Presentar un pedido o reclamo en Secundaria", d:"La vía general para cualquier pedido ante la Dirección de Educación Secundaria.",
    vos:["Nota con lo que pedís", "La documentación que lo respalde"], otros:[],
    donde:"Mesa de entradas de la Dirección de Educación Secundaria, Av. Santa Fe 850, de 8 a 19. Tel. (381) 430-2824. Correo: dsecundariatuc@gmail.com.", nota:"Para seguir el expediente después, usá la consulta de expedientes del SIME.", f:["expSec", "expedientes"], est:"parcial"},
  {id:"capac", t:"Hacer capacitaciones gratuitas (FORMAR)", d:"Cursos del Ministerio para docentes, directivos y supervisores.",
    vos:["Título habilitante", "Usuario de la plataforma FORMAR"], otros:[],
    donde:"Online en formar.educaciontuc.gov.ar. Atención presencial en el CIIDEPT, Av. José Ingenieros 260, de 8 a 18.", f:["formar"], est:"oficial"}
];
const TRA_GRUPOS = [
  ["Un cargo que empieza o termina", ["design", "titular", "alta", "mayor", "baja", "jubil"]],
  ["Cobrar y reclamar", ["incent", "exped"]],
  ["Título, legajo, licencias y cursos", ["titulo", "legajo", "lic", "capac"]]
];
/* Los papeles que se repiten en casi todos los trámites */
const TRA_CARPETA = ["Fotocopia del DNI actualizada", "Constancia de CUIL y de obra social", "Acta de toma de posesión de cada cargo (copia autenticada por la escuela)", "Declaración jurada de cargos públicos y privados (dos originales), también en el SIME", "Certificación de servicios, si trabajás en escuelas privadas", "Recibos de sueldo de tus cargos", "Formulario de ingreso de personal (solo la primera vez)"];

/* ---------- Oficinas ---------- */
const TRA_OFI = [
  {n:"Juntas de Clasificación de Secundaria y de Técnica", dir:"Av. Colón 451 (Centro de Atención al Docente)", tel:"", mail:"juntasecundaria@educaciontuc.gov.ar · juntatecnica@educaciontuc.gov.ar", hor:"En 2024: de 9 a 12:30 y de 13:30 a 17", para:"Legajo, inscripción, tacha y recursos"},
  {n:"Dirección de Educación Secundaria", dir:"Av. Santa Fe 850", tel:"(381) 430-2824", mail:"dsecundariatuc@gmail.com", hor:"De 8 a 19", para:"Pedidos, reclamos y expedientes del nivel"},
  {n:"Dirección de Novedades Salariales", dir:"Av. Santa Fe 850", tel:"(381) 430-3970", mail:"", hor:"Lunes a viernes, de 8 a 18", para:"Altas y bajas de cargos para cobrar"},
  {n:"Relevamiento Previsional", dir:"Av. Santa Fe 850", tel:"(381) 421-3742", mail:"", hor:"Lunes a viernes, de 8 a 18", para:"Inicio de la jubilación"},
  {n:"Departamento de Títulos y Certificados de Estudios", dir:"Maipú 1081, planta baja", tel:"(381) 497-1265", mail:"", hor:"Lunes a viernes, de 8 a 18", para:"Títulos, duplicados y legalizaciones"},
  {n:"FORMAR (CIIDEPT)", dir:"Av. José Ingenieros 260", tel:"", mail:"formaciondocente@educaciondigitaltuc.gob.ar", hor:"De 8 a 18", para:"Capacitaciones gratuitas"},
  {n:"Ministerio de Educación", dir:"", tel:"(0381) 497-9088", mail:"", hor:"", para:"Consultas generales"}
];

/* ---------- Trámites docentes: reglas de «¿Me corresponde?» ---------- */
const TRA = {tab:"corresponde", q:"", sit:"", paso:"", v:{}};
const TRA_TABS = [["corresponde", "¿Me corresponde?"], ["junta", "La Junta"], ["ministerio", "Papeles"], ["escuelas", "Escuelas"], ["oficinas", "Juntas y gremios"]];
const TRA_K = {si:["Cumple", "si"], no:["No cumple", "no"], dep:["Falta un dato o depende", "dep"], info:["Para tener en cuenta", "info"]};
function traNum(x){ const n = parseFloat(String(x == null ? "" : x).replace(",", ".")); return isFinite(n) ? n : null; }
function traEvaluar(id, v){
  const r = [], add = (k, t, art) => r.push({k, t, art});
  const falta = c => add("dep", `Falta completar: ${TRA_CAMPOS[c].l.toLowerCase()}.`, "");
  const sn = c => v[c] === "si" ? true : v[c] === "no" ? false : null;
  if (id === "padron"){
    if (!v.nac) falta("nac");
    else if (v.nac === "nativo") add("si", "Nacionalidad: cumple.", "Ley 3470, art. 13");
    else if (v.nac === "nat5") add("si", "Naturalizado con 5 años o más de residencia: cumple. También se pide dominio del castellano.", "Ley 3470, art. 13");
    else add("no", "Si sos naturalizado, se piden 5 años de residencia continuada en el país.", "Ley 3470, art. 13");
    const e = traNum(v.edad), s = traNum(v.serv);
    if (e == null) falta("edad");
    else if (e <= 35) add("si", "Edad: hasta 35 años cumple sin otro requisito.", "Ley 3470, art. 13");
    else if (s == null) falta("serv");
    else if (s >= 5 && e - s <= 40) add("si", `Edad: con más de 35 años se piden 5 años de servicio docente y que tu edad menos esos años no pase de 40. En tu caso da ${e - s}: cumple.`, "Ley 3470, art. 13 (y art. 21 para interinos y suplentes)");
    else add("no", s < 5 ? "Con más de 35 años se piden al menos 5 años de servicio docente, en cualquier carácter y jurisdicción." : `Con más de 35 años, tu edad menos tus años de servicio no puede pasar de 40. En tu caso da ${e - s}.`, "Ley 3470, art. 13 (y art. 21 para interinos y suplentes)");
    if (!v.titulo) falta("titulo");
    else if (v.titulo === "doc") add("si", "Título docente: es el que más vale en la escala.", "Ley 3470, art. 13; Decreto 292/5");
    else if (v.titulo === "hab") add("si", "Título habilitante: podés inscribirte, pero vale menos puntos que el docente.", "Ley 3470, art. 13; Decreto 292/5");
    else if (v.titulo === "sup") add("si", "Título supletorio: podés inscribirte, pero vale menos que el docente y el habilitante.", "Ley 3470, art. 13; Decreto 292/5");
    else add("no", "Para el padrón ordinario se pide el título. Si sos estudiante, preguntá en la Junta por los llamados abiertos y qué constancia piden.", "Ley 3470, arts. 13 y 52 inc. 5");
    if (v.titulo && v.titulo !== "est") add("info", "Qué espacios curriculares habilita tu título (las incumbencias) lo define la Junta: consultalo antes de inscribirte.", "");
    add("info", "La ley pide además capacidad física, conducta y moralidad. Para tomar tu primer cargo se pide certificado de aptitud física; si piden otros certificados (por ejemplo, de antecedentes), preguntalo en la Junta.", "Ley 3470, art. 13; Guía para el desempeño profesional del docente 2023");
  }
  if (id === "traslado"){
    const t = sn("titular");
    if (t === null) falta("titular"); else if (!t) add("no", "El traslado es para titulares.", "Ley 3470, art. 30");
    const a = traNum(v.aniosCargo), c = sn("causa");
    if (a == null) falta("aniosCargo");
    else if (a >= 2) add("si", "Pasaron 2 años o más desde tu ingreso, reincorporación o último traslado: cumple.", "Ley 3470, art. 30");
    else if (c) add("si", "Por enfermedad o necesidad familiar comprobada no se exigen los 2 años. Ojo: quien lo pide por salud no puede volver a invocar esa causa.", "Ley 3470, art. 31");
    else if (c === null) falta("causa");
    else add("no", "Tienen que pasar 2 años desde tu ingreso, reincorporación o último traslado.", "Ley 3470, art. 30");
    const s = sn("sancion");
    if (s === null) falta("sancion"); else if (s) add("no", "Si te trasladaron por una sanción, tenés que esperar 2 años desde que se cumplió.", "Ley 3470, art. 33");
    add("info", "Se tramita una vez al año y el traslado rige al empezar el ciclo lectivo.", "Ley 3470, arts. 30 a 33");
  }
  if (id === "permuta"){
    const t = sn("titular"); if (t === null) falta("titular"); else if (!t){ add("no", "La permuta es entre titulares.", "Ley 3470, art. 27"); add("info", "Para interinos hubo un régimen por única vez: según la prensa, los pedidos se presentaron en las Juntas de Clasificación hasta el 30 de noviembre de 2026, y las permutas aprobadas se hacen en febrero de 2027. Si presentaste el tuyo, consultá el resultado en tu Junta.", "Ley 10.007, según La Gaceta (no pudimos leer el texto oficial)"); }
    const i = sn("igual"); if (i === null) falta("igual"); else if (i) add("si", "Igual jerarquía, tipo, rama, especialidad y categoría: cumple.", "Ley 3470, art. 27"); else add("no", "Los dos tienen que tener igual jerarquía, tipo, rama, especialidad y categoría.", "Ley 3470, art. 27");
    const s = sn("situacion"); if (s === null) falta("situacion"); else if (s) add("no", "No se puede si alguno está con licencia, en disponibilidad o con sumario.", "Ley 3470, art. 28");
    const f = sn("finCiclo"); if (f === null) falta("finCiclo"); else if (f) add("no", "No se puede pedir en los últimos 3 meses del ciclo lectivo.", "Ley 3470, arts. 27 a 29");
    add("info", "Si en los 18 meses siguientes uno de los dos renuncia, se jubila o queda cesante por abandono, la permuta queda sin efecto.", "Ley 3470, art. 29");
  }
  if (id === "reinc"){
    const at = traNum(v.aniosTit); if (at == null) falta("aniosTit"); else if (at >= 5) add("si", "Fuiste titular 5 años o más: cumple.", "Ley 3470, art. 24"); else add("no", "Se piden al menos 5 años como titular en el cargo.", "Ley 3470, art. 24");
    const af = traNum(v.aniosFuera); if (af == null) falta("aniosFuera"); else if (af <= 5) add("si", "Lo pedís dentro de los 5 años: cumple.", "Ley 3470, art. 24"); else add("no", "Hay que pedirla dentro de los 5 años de dejar el cargo.", "Ley 3470, art. 24");
    if (!v.motivo) falta("motivo"); else if (v.motivo === "ren") add("si", "El cargo no se dejó por sanción ni por abandono: cumple.", "Ley 3470, art. 24"); else add("no", "No corresponde si dejaste el cargo por una sanción o por abandono.", "Ley 3470, art. 24");
    if (!v.concepto5) falta("concepto5"); else if (v.concepto5 === "mb") add("si", "Concepto promedio muy bueno o más: cumple.", "Ley 3470, art. 24"); else add("no", "Se pide concepto promedio de muy bueno o más en los últimos 5 años.", "Ley 3470, art. 24");
    const e = traNum(v.edad); if (e == null) falta("edad"); else if (e <= 45) add("si", "Hasta 45 años: cumple.", "Ley 3470, art. 24"); else add("no", "Se puede hasta los 45 años.", "Ley 3470, art. 24");
    const j = sn("jubilable"); if (j === null) falta("jubilable"); else if (j) add("no", "No corresponde si ya estás en condiciones de jubilarte.", "Ley 3470, art. 24");
    const ti = sn("tituloOk"); if (ti === null) falta("tituloOk"); else if (!ti) add("no", "Hace falta el título que hoy se exige para el cargo.", "Ley 3470, art. 24");
  }
  if (id === "ascenso" || id === "director"){
    const ll = v.llamado;
    if (!ll) falta("llamado");
    if (id === "ascenso"){
      const t = sn("titularInf"); if (t === null) falta("titularInf"); else if (t) add("si", "Titular en actividad en el cargo inmediato inferior: cumple.", "Ley 3470, art. 37"); else add("no", "Hay que ser titular en actividad en el cargo inmediato inferior.", "Ley 3470, art. 37");
      if (ll){
        const segundo = ll === "2", art = segundo ? "Ley 3470, art. 38" : "Ley 3470, art. 37";
        if (!v.concepto3) falta("concepto3");
        else if (v.concepto3 === "mb" || (segundo && v.concepto3 === "b")) add("si", `Concepto: cumple (se pide ${segundo ? "bueno" : "muy bueno"} o más en los últimos 3 años).`, art);
        else add("no", `Se pide concepto ${segundo ? "bueno" : "muy bueno"} o más en los últimos 3 años.`, art);
        const a = traNum(v.asist), min = segundo ? 85 : 90;
        if (a == null) falta("asist"); else if (a >= min) add("si", `Asistencia de ${a} %: cumple (mínimo ${min} %).`, art); else add("no", `Se pide asistencia media de ${min} % o más en los últimos 3 años.`, art);
      }
      const s = sn("sumario"); if (s === null) falta("sumario"); else if (s) add("no", "No corresponde con una sanción por sumario en los últimos 5 años.", "Ley 3470, art. 37");
      add("info", "Después de un ascenso hay que esperar 2 años para concursar un ascenso de categoría.", "Ley 3470, art. 39");
      add("info", "Si pasás los antecedentes, hay prueba teórica, práctica y entrevista, de 0 a 10 cada una, con mínimo 6 en cada una.", "Decreto 2926/5 (MEd)");
    } else {
      const f = traNum(v.frente), ft = traNum(v.frenteTuc), segundo = ll === "2", mf = segundo ? 8 : 10, mt = segundo ? 4 : 5;
      if (ll){
        if (f == null) falta("frente"); else if (f >= mf) add("si", `Años al frente de curso: cumple (mínimo ${mf}).`, "Ley 3470, art. 42"); else add("no", `Se piden ${mf} años al frente de curso.`, "Ley 3470, art. 42");
        if (ft == null) falta("frenteTuc"); else if (ft >= mt) add("si", `Años en Tucumán: cumple (mínimo ${mt}).`, "Ley 3470, art. 42"); else add("no", `De esos años, ${mt} tienen que ser en la provincia.`, "Ley 3470, art. 42");
      }
      add("info", "Además tenés que cumplir lo que pide cualquier ascenso: revisalo en «Concursar un ascenso».", "Ley 3470, arts. 37 y 38");
    }
  }
  if (id === "acrec"){
    const t = sn("titular");
    if (t === null) falta("titular");
    else if (t) add("dep", "Es un derecho de los titulares, pero depende de que haya vacantes del cupo para acrecentamiento y concentración.", "Ley 3470, arts. 6 y 23");
    else add("no", "El acrecentamiento y la concentración son para titulares. Si sos interino o suplente, sumás horas inscribiéndote en más espacios en los padrones.", "Ley 3470, arts. 6 y 23");
  }
  const reales = r.filter(x => x.k !== "info");
  const k = reales.some(x => x.k === "no") ? "no" : reales.some(x => x.k === "dep") ? "dep" : reales.length ? "si" : "dep";
  return {k, r};
}
const TRA_RES = {si:["Te corresponde", "si"], no:["No te corresponde", "no"], dep:["Todavía no se puede saber", "dep"]};

/* ---------- Interfaz ---------- */
function traPref(){ const p = leerPref().tramites; return p && typeof p === "object" ? {hecho:p.hecho || {}} : {hecho:{}}; }
function traFuentes(ids){ return ids.length ? `<p class="hint tra-f">Fuente: ${ids.map(i => `<a href="${esc(TRA_F[i].u)}" target="_blank" rel="noopener">${esc(TRA_F[i].n)}</a>`).join(" · ")}</p>` : ""; }
function traBadge(e){ const E = TRA_EST[e]; return `<span class="nrm-e ${E[1]}">${E[0]}</span>`; }
function htmlTraAviso(){ return `<p class="hint tra-aviso">Información orientativa, armada con la Ley 3470 y lo que publican la Junta y el Ministerio. Lo que no encontramos en una fuente oficial dice «A verificar». Lo que vale es lo que resuelvan la Junta y el Ministerio. Revisado el ${esc(fechaCortaIso(TRA_REVISION))}.</p>`; }
function htmlTraCampo(c){
  const C = TRA_CAMPOS[c], v = TRA.v[c] || "", id = `tra-c-${c}`;
  if (C.tipo === "num") return `<div class="f"><label for="${esc(id)}">${esc(C.l)}</label><input id="${esc(id)}" data-traf="${c}" inputmode="decimal" value="${esc(v)}"></div>`;
  const op = C.tipo === "sn" ? [["si", "Sí"], ["no", "No"]] : C.op;
  return `<div class="f"><label for="${esc(id)}">${esc(C.l)}</label><select id="${esc(id)}" data-traf="${c}"><option value="">Elegí</option>${op.map(([k, n]) => `<option value="${k}"${v === k ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></div>`;
}
function htmlTraResultado(){
  const Q = TRA_Q.find(x => x.id === TRA.q); if (!Q) return "";
  const R = traEvaluar(Q.id, TRA.v), K = Q.id === "director" && R.k === "si" ? ["Cumplís la antigüedad: revisá el resto de los requisitos", "dep"] : TRA_RES[R.k];
  return `<div class="tra-res"><p class="tra-res-t"><span class="der-k ${K[1]}">${K[0]}</span></p>
    <ul class="tra-reglas">${R.r.map(x => `<li class="tra-${esc(x.k)}"><span class="tra-ico" aria-hidden="true">${x.k === "si" ? "✓" : x.k === "no" ? "✗" : x.k === "info" ? "i" : "?"}</span><span><span class="sr-only">${TRA_K[x.k][0]}: </span>${esc(x.t)}${x.art ? ` <small>(${esc(x.art)})</small>` : ""}</span></li>`).join("")}</ul></div>`;
}
function htmlTraCorrespondeV53(){
  const Q = TRA_Q.find(x => x.id === TRA.q);
  if (!Q) return `<p class="hint">Contestás unas pocas preguntas y te decimos si te corresponde, con el artículo del Estatuto del Docente. Lo que escribís no se guarda.</p>
    <ul class="tra-filas" aria-label="Trámites">${TRA_Q.map(x => `<li><button type="button" class="tra-fila" data-traq="${esc(x.id)}"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></button></li>`).join("")}</ul>`;
  return `<button type="button" class="linkbtn tra-atras" data-tra="volver">Volver a los trámites</button><article class="tra-det" aria-labelledby="tra-q-t"><h3 id="tra-q-t">${esc(Q.t)}</h3><p class="hint">${esc(Q.d)}</p>
    <div class="tra-form">${Q.campos.map(htmlTraCampo).join("")}</div>
    <div id="tra-res" aria-live="polite">${htmlTraResultado()}</div>
    ${traFuentes(Q.id === "ascenso" ? ["ley3470", "d2926"] : ["ley3470"])}</article>`;
}
function htmlTraRuta(){
  const J = id => JUNTAS.find(j => j.id === id).n.replace("Junta de Clasificación de ", "");
  return `<dl class="tra-ruta">${TRA_RUTA.map(([id, a]) => `<div><dt>${esc(a)}</dt><dd>${esc(J(id))}</dd></div>`).join("")}</dl>`;
}
/* Renglón que se abre: t es el título; s, lo que conviene ver sin abrirlo */
function htmlTraAbre(t, s, cuerpo, abierto){
  return `<details class="tra-abre"${abierto ? " open" : ""}><summary><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ""}</summary><div class="tra-mas">${cuerpo}</div></details>`;
}
function htmlTraJunta(){
  const est = x => x.est === "oficial" ? "" : `<p>${traBadge(x.est)}</p>`;
  return `<h3 class="der-h">El año en la Junta</h3><p class="hint">Las fechas cambian todos los años: miralas en <a href="${esc(TRA_F.padrones.u)}" target="_blank" rel="noopener">Comunicados y padrones</a> antes de ir.</p>
    <ol class="tra-ciclo">${TRA_CICLO.map((x, i) => `<li>${htmlTraAbre(x.t, x.c, `<p>${esc(x.d)}</p>${x.vos.length ? `<p class="tra-sub">Qué llevás</p><ul class="cp-reglas">${x.vos.map(y => `<li>${esc(y)}</li>`).join("")}</ul>` : ""}${x.nota ? `<p>${esc(x.nota)}</p>` : ""}${est(x)}${traFuentes(x.f)}`, TRA.paso === String(i + 1))}</li>`).join("")}</ol>
    <h3 class="der-h">¿A qué Junta voy?</h3>${htmlTraRuta()}
    <p class="hint">Podés presentar documentación en más de una Junta. Las de Secundaria, Técnica y Superior atienden en Av. Colón 451.</p>
    <h3 class="der-h">Otros trámites de la Junta</h3>
    <ul class="tra-filas">${TRA_JUNTA_EXTRA.map(x => `<li>${htmlTraAbre(x.t, x.est === "verificar" ? "A verificar" : "", `<p>${esc(x.d)}</p>${x.est === "parcial" ? est(x) : ""}${traFuentes(x.f)}`)}</li>`).join("")}
    <li>${htmlTraAbre("El puntaje", "Escala del Decreto 292/5 de 2026", `<p>La escala de valoración vigente es la del <b>Decreto 292/5 (MEd) de 2026</b>, que se aplica «a partir de la próxima convocatoria» desde su firma. Reemplazó a la de 2009 (Decreto 2925/5) y dejó sin efecto el Decreto 3128/5 de 2025. El Ministerio la publica en el sitio de padrones, pero escaneada, y no pudimos leer sus valores. Por eso Lapacho no calcula el puntaje de los títulos: el oficial es el que figura en el padrón.</p>${traFuentes(["d292", "padrones"])}`)}</li></ul>
    <div class="cur-bar">${$("btn-capac") ? `<button type="button" class="btn btn-sm" data-tra="capac">Capacitaciones con puntaje</button>` : ""}${$("btn-cargos") ? `<button type="button" class="btn btn-sm" data-tra="cargos">Cargos disponibles</button>` : ""}</div>`;
}
/* Cuántos papeles de la lista ya están tildados */
function traCuenta(id, items){ const H = traPref().hecho[id] || {}, n = items.filter((x, i) => H[i]).length; return {n, t:n === items.length ? (n === 1 ? "Ya lo tenés" : `Ya tenés los ${n}`) : n ? `Tenés ${n} de ${items.length}` : ""}; }
function htmlTraChecklist(id, items){
  const H = traPref().hecho[id] || {};
  return `<p class="tra-cuenta" data-tracta="${esc(id)}">${traCuenta(id, items).t || "Tildá lo que ya tenés: queda guardado en este dispositivo."}</p><ul class="tra-check">${items.map((x, i) => `<li><label><input type="checkbox" data-trachk="${esc(id)}" data-i="${i}"${H[i] ? " checked" : ""}> <span>${esc(x)}</span></label></li>`).join("")}</ul>`;
}
function htmlTraSit(S){
  return `<button type="button" class="linkbtn tra-atras" data-tra="volversit">Volver a los papeles</button><article class="tra-det" aria-labelledby="tra-sit-t"><h3 id="tra-sit-t">${esc(S.t)}</h3><p class="hint">${esc(S.d)}</p>
    <div class="tra-dos"><section><h4>Lo que llevás vos</h4>${htmlTraChecklist(S.id, S.vos)}
      <button type="button" class="btn btn-sm btn-primary" data-tra="bajar" data-sit="${esc(S.id)}">Descargar la lista (Word)</button></section>
    <section><h4>Dónde</h4><p>${esc(S.donde)}</p>${S.licalc && $("btn-licalc") ? `<button type="button" class="btn btn-sm" data-tra="lic">Abrir «Licencias y feriados»</button>` : ""}
      ${S.otros.length ? `<h4>Lo que aportan la escuela o la Junta</h4><ul class="cp-reglas">${S.otros.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</section></div>
    ${S.nota ? `<p class="aviso-c">${esc(S.nota)}</p>` : ""}${S.est === "verificar" ? `<p class="aviso-c">No encontramos la lista completa en una fuente oficial: confirmala en la oficina antes de ir.</p>` : S.est === "parcial" ? `<p class="hint">La fuente es oficial, pero no detalla todo: confirmá la lista antes de ir.</p>` : ""}
    ${traFuentes(S.f)}</article>`;
}
function htmlTraMinisterio(){
  const S = TRA_SIT.find(x => x.id === TRA.sit); if (S) return htmlTraSit(S);
  const suelta = TRA_SIT.filter(x => !TRA_GRUPOS.some(g => g[1].includes(x.id))).map(x => x.id);
  const fila = id => { const x = TRA_SIT.find(s => s.id === id); if (!x) return ""; const c = traCuenta(id, x.vos).t || (x.est === "verificar" ? "A verificar" : ""); return `<li><button type="button" class="tra-fila" data-trasit="${esc(id)}"><b>${esc(x.t)}</b><small>${esc(x.d)}</small>${c ? `<small class="tra-est">${esc(c)}</small>` : ""}</button></li>`; };
  return `<p class="hint">Elegí tu situación para ver qué llevar y adónde ir. Casi todos los expedientes los arma la dirección de tu escuela.</p>
    ${[...TRA_GRUPOS, ...(suelta.length ? [["Otros", suelta]] : [])].map(([t, ids]) => `<h3 class="der-h">${esc(t)}</h3><ul class="tra-filas">${ids.map(fila).join("")}</ul>`).join("")}
    <h3 class="der-h">Tu carpeta personal</h3><p class="hint">Estos papeles se piden en casi todos los trámites: tené copias a mano.</p>${htmlTraChecklist("carpeta", TRA_CARPETA)}
    <p class="hint">El SIME tiene su propia <a href="${esc(TRA_F.simeGuia.u)}" target="_blank" rel="noopener">Guía de Trámites del Personal Educativo</a>: conviene mirarla también.</p>`;
}
function renderTramitesV54(){
  const P = $("tra-panel"); if (!P) return;
  document.querySelectorAll('[data-tabs="tra"] [data-tab]').forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === TRA.tab)));
  const c = TRA.tab === "junta" ? htmlTraJunta() : TRA.tab === "ministerio" ? htmlTraMinisterio() : TRA.tab === "escuelas" ? htmlTraEscuelas() : TRA.tab === "oficinas" ? htmlTraOficinas() : htmlTraCorresponde();
  P.innerHTML = c + htmlTraAviso();
}
function modeloTraSit(S){
  const H = traPref().hecho[S.id] || {};
  const secs = [{h:"Lo que llevás vos", body:S.vos.map((x, i) => `- ${H[i] ? "[listo] " : "[ ] "}${x}`).join("\n")}];
  if (S.otros.length) secs.push({h:"Lo que aportan la escuela o la Junta", body:S.otros.map(x => `- ${x}`).join("\n")});
  secs.push({h:"Dónde", body:S.donde + (S.nota ? `\n\n${S.nota}` : "")});
  secs.push({h:"Fuente", body:(S.f.length ? S.f.map(i => `- ${TRA_F[i].n}: ${TRA_F[i].u}`).join("\n") : "- Sin fuente oficial publicada: confirmalo en la oficina.") + `\n\nEstado: ${TRA_EST[S.est][0]}. Revisado el ${fechaCortaIso(TRA_REVISION)}. Información orientativa.`});
  return {inst:val("institucion") || "Documento personal", titulo:"Trámite: " + S.t, subtitulo:"Ministerio de Educación de Tucumán", faltaSub:"", datos:[["Docente", val("docente") || BLANCO]], secs, firmas:null};
}
function abrirTramites(tab, sel){
  if (tab) TRA.tab = tab;
  if (tab === "corresponde") TRA.q = sel || "";
  if (tab === "ministerio") TRA.sit = sel || "";
  TRA.paso = tab === "junta" ? sel || "" : "";
  renderTramites(); abrirDialogo("tramites");
}
function prepararTramites(){
  if (!$("tramites")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="tramites" aria-labelledby="tramites-t"><div class="lib-in">
    <div class="lib-head"><h2 id="tramites-t">Trámites docentes</h2><button type="button" class="linkbtn" data-cerrar="tramites">Cerrar</button></div>
    <p class="hint">Junta de Clasificación y Ministerio de Educación: si te corresponde, qué papeles llevar y adónde ir.</p>
    <div class="seg tabs" role="group" aria-label="Sección" data-tabs="tra">${TRA_TABS.map(([k, n]) => `<button type="button" data-tab="${k}" aria-pressed="${k === TRA.tab}">${n}</button>`).join("")}</div>
    <div class="cp-panel" id="tra-panel"></div></div></dialog>`);
  const leg = $("btn-legajo");
  if (leg && !$("btn-tramites")) leg.insertAdjacentHTML("afterend", `<button type="button" role="menuitem" id="btn-tramites"><b>Trámites docentes</b><small>Junta y Ministerio: si te corresponde, qué papeles llevar y adónde ir</small></button>`);
}
try { prepararTramites(); } catch (e) { logSilencioso(e); }
function bindTramites(){
  const b = $("btn-tramites"); if (b && !b.dataset.ok){ b.dataset.ok = "1"; b.addEventListener("click", () => abrirTramites()); }
  const D = $("tramites"); if (!D || D.dataset.ok) return; D.dataset.ok = "1";
  D.addEventListener("click", e => {
    const tb = e.target.closest('[data-tabs="tra"] [data-tab]'); if (tb){ TRA.tab = tb.dataset.tab; TRA.q = ""; TRA.sit = ""; TRA.paso = ""; renderTramites(); return; }
    const q = e.target.closest("[data-traq]"); if (q){ TRA.q = q.dataset.traq; renderTramites(); const h = $("tra-q-t"); if (h){ h.tabIndex = -1; h.focus(); } return; }
    const s = e.target.closest("[data-trasit]"); if (s){ TRA.sit = s.dataset.trasit; renderTramites(); const h = $("tra-sit-t"); if (h){ h.tabIndex = -1; h.focus(); } return; }
    const a = e.target.closest("[data-tra]"); if (!a) return;
    const acc = a.dataset.tra;
    if (acc === "volver"){ const prev = TRA.q; TRA.q = ""; renderTramites(); const v = D.querySelector(`[data-traq="${prev}"]`); if (v) v.focus(); return; }
    if (acc === "volversit"){ const prev = TRA.sit; TRA.sit = ""; renderTramites(); const v = D.querySelector(`[data-trasit="${prev}"]`); if (v) v.focus(); return; }
    if (acc === "lic"){ cerrarDialogo("tramites"); $("btn-licalc").click(); return; }
    if (acc === "capac"){ cerrarDialogo("tramites"); $("btn-capac").click(); return; }
    if (acc === "cargos"){ cerrarDialogo("tramites"); $("btn-cargos").click(); return; }
    if (acc === "bajar"){ const S = TRA_SIT.find(x => x.id === a.dataset.sit); if (S) bajarDoc(modeloTraSit(S), `tramite-${S.id}-${hoyIso()}`, "docx", "Lista descargada."); }
  });
  const upd = e => {
    const f = e.target.closest("[data-traf]");
    if (f){ TRA.v[f.dataset.traf] = f.value; const R = $("tra-res"); if (R) R.innerHTML = htmlTraResultado(); return; }
    const c = e.target.closest("[data-trachk]");
    if (c && e.type === "change"){ const p = traPref(); const k = c.dataset.trachk; p.hecho[k] = p.hecho[k] || {}; if (c.checked) p.hecho[k][c.dataset.i] = 1; else delete p.hecho[k][c.dataset.i]; prefSet("tramites", p);
      const S = TRA_SIT.find(x => x.id === k), n = D.querySelector(`[data-tracta="${k}"]`); if (n) n.textContent = traCuenta(k, S ? S.vos : TRA_CARPETA).t || "Tildá lo que ya tenés: queda guardado en este dispositivo."; }
  };
  D.addEventListener("input", upd); D.addEventListener("change", upd);
}
/* «Contame qué pasa»: rutas a los trámites */
try {
  const ctTra = (tab, s) => () => abrirTramites(tab, s);
  CT_RUTAS.push(
    {id:"tra-traslado", k:["trasl"], t:"Pedir un traslado", d:"¿Me corresponde? Ley 3470, arts. 30 a 33.", a:ctTra("corresponde", "traslado"), p:[[/(pedir|pido|quiero|solicitar|hacer) (un |el |mi )?traslado|me quiero trasladar|trasladarme/, 9]]},
    {id:"tra-permuta", k:["permu"], t:"Hacer una permuta", d:"¿Me corresponde? Ley 3470, arts. 27 a 29.", a:ctTra("corresponde", "permuta"), p:[[/permut\w*/, 8]]},
    {id:"tra-reinc", k:["reinc"], t:"Reincorporarte a la docencia", d:"¿Me corresponde? Ley 3470, art. 24.", a:ctTra("corresponde", "reinc"), p:[[/reincorpor\w*|volver a (la docencia|mi cargo|dar clases)/, 8]]},
    {id:"tra-ascenso", k:["ascen"], t:"Concursar un ascenso", d:"¿Me corresponde? Ley 3470, arts. 37 a 43.", a:ctTra("corresponde", "ascenso"), p:[[/ascenso|concurso (de|para) (director|directora|vice\w*|supervis\w*)|ser (director|directora|vicedirector\w*)/, 7]]},
    {id:"tra-padron", t:"Inscribirte en la Junta", d:"¿Me corresponde? Edad, título y nacionalidad (Ley 3470, art. 13).", a:ctTra("corresponde", "padron"), p:[[/inscrib\w* (en|a) (la )?junta|inscripcion (en|a) (la )?junta|padron\w*|reinscrip\w*|me puedo inscribir|puedo anotarme/, 6]]},
    {id:"tra-tacha", t:"Tacha del padrón provisorio", d:"Qué llevar para reclamar el puntaje.", a:ctTra("junta", "3"), p:[[/\btacha\b|padron provisorio|reclamar (el |mi )?puntaje|me cargaron mal/, 7]]},
    {id:"tra-design", t:"Me designaron: qué papeles junto", d:"La lista del expediente de nombramiento.", a:ctTra("ministerio", "design"), p:[[/me (designaron|nombraron|dieron (el|un) cargo|dieron (las )?horas)|toma de posesion|tomar posesion|declaracion jurada de cargos/, 7]]},
    {id:"tra-alta", t:"Que te paguen el cargo nuevo", d:"Alta en Novedades Salariales.", a:ctTra("ministerio", "alta"), p:[[/no me (pagan|pagaron|liquidaron)|alta (del|de mi|de) cargo|no cobro|todavia no cobre/, 7]]},
    {id:"tra-incent", t:"Te deben el incentivo docente", d:"El reclamo con el formulario F.538.", a:ctTra("ministerio", "incent"), p:[[/incentivo/, 8]]},
    {id:"tra-jubil", k:["jubil"], t:"Jubilarte", d:"Dónde se inicia el trámite.", a:ctTra("ministerio", "jubil"), p:[[/jubil\w*/, 7]]},
    {id:"tra-baja", t:"Dejar un cargo", d:"La baja en Novedades Salariales.", a:ctTra("ministerio", "baja"), p:[[/renunci\w* (a|al) (un |mi |el )?(cargo|horas)|dejar (un |mi |el )?cargo|baja (del|de mi|de) cargo/, 7]]},
    {id:"tra-titulo", t:"Tu título", d:"Seguimiento, duplicado y emisión digital.", a:ctTra("ministerio", "titulo"), p:[[/(mi |el )?titulo (en tramite|no sale|no llega|digital|perdido)|duplicado (del|de mi) titulo|legaliz\w* (el |mi )?titulo/, 7]]},
    {id:"tra-tramites", t:"Trámites docentes", d:"Junta y Ministerio: qué papeles llevar y adónde ir.", a:ctTra("ministerio"), p:[[/tramite\w*|que papeles|papeles (para|que)|que documentacion|ministerio de educacion/, 5]]}
  );
} catch (e) { logSilencioso(e); }
function init62(){
  try { bindTramites(); } catch (e) { registrarError("init62", e); }
}

/* ============================================================
   Versión 53: «Hoy» corto, primer uso en tres datos, «Más» agrupado y contador de uso
   ============================================================ */
/* ---------- 1. Contador de uso: queda en este dispositivo y ordena los atajos de «Hoy» ---------- */
const USO_KEY = "planificador-uso-v1";
const USO_FIJOS = {"rap-asis":["Tomar asistencia", "Del curso que elijas"], "rap-corregir":["Corregir con foto", "Hojas de respuestas"]};
const USO_DEFECTO = ["rap-asis", "btn-nueva", "btn-lib", "btn-fotoia"];
const USO_CORTO = {"btn-nueva":"Clase, secuencia, proyecto o anual", "btn-lib":"Abrir, duplicar o exportar", "btn-fotoia":"Programa, curso o evaluación", "btn-curso":"Lista, notas e informes"};
const USO_SEL = "#btn-nueva, #btn-lib, #btn-curso, #m-herr [role='menu'] > button[id], #m-carrera [role='menu'] > button[id]";
function usoLeer(){ try { const u = JSON.parse(localStorage.getItem(USO_KEY) || "{}"); return u && typeof u === "object" && !Array.isArray(u) ? u : {}; } catch (e) { return {}; } }
function usoSumar(id){
  try { const u = usoLeer(), x = u[id] && typeof u[id] === "object" ? u[id] : {n:0}; x.n = (Number(x.n) || 0) + 1; x.u = hoyIso(); u[id] = x; localStorage.setItem(USO_KEY, JSON.stringify(u)); } catch (e) { logSilencioso(e); }
}
function usoNombre(id){
  if (USO_FIJOS[id]) return USO_FIJOS[id];
  const b = /^btn-[a-z0-9-]+$/i.test(id) ? $(id) : null; if (!b || !b.matches(USO_SEL)) return null;
  return [(b.querySelector("b") || b).textContent.trim(), ((b.querySelector("small") || {}).textContent || "").trim()];
}
function usoRanking(){
  const u = usoLeer();
  return Object.keys(u).filter(id => usoNombre(id) && Number(u[id].n) > 0).map(id => ({id, n:Number(u[id].n), u:String(u[id].u || "")})).sort((a, b) => b.n - a.n || b.u.localeCompare(a.u));
}
/* Hasta cuatro atajos: primero lo que abriste dos veces o más; se completa con los de siempre */
function usoAtajos(){
  const ids = usoRanking().filter(x => x.n >= 2).map(x => x.id);
  USO_DEFECTO.forEach(id => { if (!ids.includes(id) && usoNombre(id)) ids.push(id); });
  return ids.slice(0, 4);
}
function rapidosTuDia(){
  const L = usoAtajos().map(id => {
    const [t, s] = usoNombre(id), sub = USO_CORTO[id] || (s.length <= 44 ? s : "");
    return `<button type="button" ${id.startsWith("rap-") ? `data-rap="${esc(id.slice(4))}"` : `data-proxy="${esc(id)}"`}>${esc(t)}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
  }).join("");
  return `<div class="td-rap" role="group" aria-label="Tus atajos">${L}</div>`;
}
function prepararUso(){
  if (!$("uso")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="uso" aria-labelledby="uso-t"><div class="lib-in">
    <div class="lib-head"><h2 id="uso-t">Lo que más usás</h2><button type="button" class="linkbtn" data-cerrar="uso">Cerrar</button></div>
    <p class="hint">Lapacho cuenta en este dispositivo cuántas veces abrís cada herramienta y con eso ordena tus atajos de «Hoy». El registro no sale de acá: nadie más lo ve.</p>
    <div id="uso-l"></div></div></dialog>`);
}
try { prepararUso(); } catch (e) { logSilencioso(e); }
function renderUso(){
  const box = $("uso-l"); if (!box) return;
  const R = usoRanking();
  box.innerHTML = R.length ? `<table class="tra-tabla uso-tabla"><thead><tr><th scope="col">Herramienta</th><th scope="col">Veces</th><th scope="col">Última vez</th></tr></thead><tbody>${R.map(x => `<tr><th scope="row">${esc(usoNombre(x.id)[0])}</th><td>${x.n}</td><td>${x.u ? esc(fechaCorta(x.u)) : ""}</td></tr>`).join("")}</tbody></table>
    <div class="cur-bar"><button type="button" class="btn" data-uso="borrar">Borrar el registro</button></div>` : `<p class="hint">Todavía no hay nada registrado. A medida que uses las herramientas, las que más abras van a aparecer como atajos en «Hoy».</p>`;
}
function bindUso(){
  document.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const r = t.closest("[data-rap]"); if (r){ usoSumar("rap-" + r.dataset.rap); return; }
    const b = t.closest(USO_SEL); if (b) usoSumar(b.id);
  }, true);
  document.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const u = t.closest("[data-uso]");
    if (u){
      if (u.dataset.uso === "ver"){ renderUso(); abrirDialogo("uso"); }
      else if (u.dataset.uso === "borrar"){ try { localStorage.removeItem(USO_KEY); } catch (err) { logSilencioso(err); } renderUso(); try { renderTuDia(); } catch (err) { logSilencioso(err); } toast("Registro de uso borrado."); }
      return;
    }
    const h = t.closest("[data-hoja63]"); if (h) abrirHoja(h.dataset.hoja63);
  });
}

/* ---------- 2. «Hoy» corto: lo del día, cuatro atajos y un solo camino al resto ---------- */
function renderPanelV62(){
  renderPanelV52();
  try {
    const P = $("panel"); if (!P) return;
    P.querySelectorAll(".pn-tareas, .pn-tiles, .pn-pasos").forEach(n => n.remove());
    [...P.querySelectorAll(".ct .ct-ejb")].forEach((n, i) => { if (i === 1 || i === 3) n.remove(); });
    const emp = P.querySelector(".pn-empezar");
    if (emp && !emp.querySelector(".pn-una")){
      const nuevo = !cdatos().cursos.length && !libLeer().length;
      const h = emp.querySelector(".pn-t"); if (h) h.textContent = nuevo ? "Para empezar" : "Planificar";
      emp.insertAdjacentHTML("beforeend", `<div class="pn-una">${nuevo && state.example
        ? `<button type="button" class="btn btn-primary" data-pnir="plan" data-pn63="primera">Armar mi primera planificación</button>`
        : `<button type="button" class="btn btn-primary" data-proxy="btn-nueva">Nueva planificación</button><button type="button" class="btn" data-proxy="btn-lib">Mis planificaciones</button>`}</div>`);
    }
    /* El resumen y la actividad reciente quedan a un toque: en el celular, plegados */
    if (!P.querySelector(".pn-mas")){
      const resto = [...P.children].filter(n => !n.matches(".ct, .pn-empezar, .pn-pend, .pn-todas, .pn-mas"));
      if (resto.length){
        const d = document.createElement("details"); d.className = "pn-mas"; d.open = !!document.querySelector(".app.nav-desk") || !!leerPref().resumenAbierto;
        d.innerHTML = `<summary><span>Tu resumen y actividad reciente</span><span class="chev" aria-hidden="true"></span></summary>`;
        resto[0].before(d); resto.forEach(n => d.appendChild(n));
        d.addEventListener("toggle", () => { if (!document.querySelector(".app.nav-desk")) prefSet("resumenAbierto", d.open); });
      }
    }
    if (!P.querySelector(".pn-todas")) P.insertAdjacentHTML("beforeend", `<div class="pn-todas"><button type="button" class="btn pn-todas-b" data-hoja63="mas">Todas las herramientas</button><button type="button" class="linkbtn" data-uso="ver">Ver qué usás más</button></div>`);
  } catch (e) { registrarError("renderPanel53", e, "aviso"); }
}

/* ---------- 3. «Más» agrupado: grupos cortos, plegados, y se recuerda el último que abriste ---------- */
const HOJA_GRUPOS = [
  ["Preparar la clase", ["btn-libreto", "btn-banco", "btn-biblio", "btn-preg", "btn-coher"]],
  ["En el aula", ["btn-repaso", "btn-ausencia", "btn-sinvoz", "btn-rutinas", "btn-dinam", "btn-ia"]],
  ["Proyectos y eventos", ["btn-feria", "btn-muestra", "btn-salidas", "btn-actos"]],
  ["Gestión y convivencia", ["btn-conv", "btn-derechos", "btn-diasesc", "btn-clases", "btn-cierre", "btn-actas", "btn-ppi"]],
  ["Viajes y colectivos", ["btn-cole", "btn-lineas"]]
];
function agruparHoja(){
  const L = $("hoja-l"); if (!L || L.querySelector(".hoja-d")) return;
  const tit = [...L.querySelectorAll(":scope > h3.hoja-g")].filter(h => h.textContent.trim() !== "Ajustes");
  if (!tit.length) return;
  const grupos = new Map(HOJA_GRUPOS.map(([n]) => [n, []]));
  tit.forEach(h => {
    let n = h.nextElementSibling;
    while (n && n.classList.contains("hoja-i")){
      const sig = n.nextElementSibling, g = HOJA_GRUPOS.find(([, ids]) => ids.includes(n.dataset.proxy)), nom = g ? g[0] : h.textContent.trim();
      if (!grupos.has(nom)) grupos.set(nom, []);
      grupos.get(nom).push(n); n = sig;
    }
  });
  const abierto = String(leerPref().hojaGrupo || ""), ancla = tit[0], frag = document.createDocumentFragment();
  grupos.forEach((items, nom) => {
    if (!items.length) return;
    const d = document.createElement("details"); d.className = "hoja-d"; d.dataset.g = nom; d.open = nom === abierto;
    d.innerHTML = `<summary><span class="hoja-dn">${esc(nom)}</span><small>${items.length} ${items.length === 1 ? "herramienta" : "herramientas"}</small><span class="chev" aria-hidden="true"></span></summary>`;
    items.forEach(i => d.appendChild(i)); frag.appendChild(d);
  });
  ancla.before(frag); tit.forEach(h => h.remove());
  /* Ajustes, también plegado */
  const hAj = [...L.querySelectorAll(":scope > h3.hoja-g")].find(h => h.textContent.trim() === "Ajustes"), aj = $("hoja-aj");
  if (hAj && aj){ const d = document.createElement("details"); d.className = "hoja-d hoja-daj"; d.dataset.g = "Ajustes"; d.open = abierto === "Ajustes"; d.innerHTML = `<summary><span class="hoja-dn">Ajustes</span><small>Color, letra y datos</small><span class="chev" aria-hidden="true"></span></summary>`; hAj.replaceWith(d); d.appendChild(aj); }
  const ds = [...L.querySelectorAll(".hoja-d")];
  ds.forEach(d => d.addEventListener("toggle", () => {
    if (L.classList.contains("buscando")) return;
    if (d.open){ ds.forEach(o => { if (o !== d && o.open) o.open = false; }); prefSet("hojaGrupo", d.dataset.g); }
    else if (leerPref().hojaGrupo === d.dataset.g) prefSet("hojaGrupo", "");
  }));
  const q = $("hoja-q");
  if (q) q.addEventListener("input", () => {
    const hay = !!q.value.trim(), antes = L.classList.contains("buscando");
    if (hay && !antes) ds.forEach(d => { d.dataset.antes = d.open ? "1" : ""; });
    L.classList.toggle("buscando", hay);
    ds.forEach(d => { if (d.classList.contains("hoja-daj")) d.hidden = hay; else d.open = hay ? true : d.dataset.antes === "1"; });
  });
}
function abrirHoja(tipo){
  try { moverColectivos(); const h = $("hoja"); if (h) h.dataset.tipo = tipo === "carrera" ? "carrera" : "mas"; } catch (e) { logSilencioso(e); }
  abrirHojaV52(tipo);
  try { if (tipo !== "carrera") agruparHoja(); } catch (e) { registrarError("agruparHoja", e, "aviso"); }
}

/* ---------- Primeros pasos (versión 279) ----------
   Quien recién llega ve en «Hoy» qué conviene hacer y en qué orden. Cada paso se marca solo, con lo que hay guardado:
   no lleva cuenta propia. Se va cuando están los tres, cuando hay más datos cargados o con «Ocultar» (preferencia pasosNo). */
const HASH_INICIO = String(location.hash || ""); /* la app vacía la dirección al abrir un enlace compartido */
const priSinDatos = () => !libLeer().length && !cdatos().cursos.length;
function priDatos(){
  const L = libLeer().filter(x => x && x.data), C = cdatos().cursos;
  if (leerPref().pasosNo || L.length > 3 || C.length > 1) return null;
  if (C[0] && (C[0].evals || []).length > 1 && Object.keys(C[0].asis || {}).length > 7) return null; /* ya hace rato que lo usa */
  const D = {plan:L[0], curso:C[0], lista:C[0] ? alumnosActivos(C[0]).length : 0, copia:!!Math.max(leerPref().respaldo || 0, ultDrive131())};
  return D.plan && D.lista && D.copia ? null : D;
}
function htmlPrimeros(){
  const D = priDatos(); if (!D) return "";
  const paso = (k, ok, t, s) => `<li${ok ? ' class="pri-ok"' : ""}><button type="button" data-pri="${k}"><b>${esc(t)}</b><small>${ok ? '<span class="sr-only">Hecho. </span>' : ""}${esc(s)}</small></button></li>`;
  const n = D.lista;
  return `<section class="pri" id="pri" aria-labelledby="pri-t"><div class="pri-cab"><h2 id="pri-t">Tus primeros pasos</h2><button type="button" class="linkbtn" data-pri="no">Ocultar</button></div><ol>
    ${D.plan ? paso("abrir", true, tituloPlan(D.plan.data), "Tu primera planificación. Tocá para seguirla o descargarla.") : paso("plan", false, "Armá tu primera planificación", "Elegís la materia, el año y el tema. Lapacho sugiere el resto.")}
    ${n ? paso("curso", true, D.curso.curso || "Tu curso", `${n} ${n === 1 ? "estudiante" : "estudiantes"}. Tocá para tomar asistencia o poner notas.`) : D.curso ? paso("lista", false, `Cargá la lista de ${D.curso.curso || "tu curso"}`, "La podés escribir, pegar desde Excel o leer de una foto.") : paso("curso", false, "Cargá un curso con su lista", "Para tomar asistencia, poner notas y llevar el libro de temas.")}
    ${paso("copia", D.copia, D.copia ? "Ya guardaste una copia" : "Guardá una copia de seguridad", D.copia ? "Conviene hacer una por semana." : `Lo que cargás queda solo en ${donde131()}. Con la copia lo recuperás si lo cambiás o lo perdés.`)}
  </ol><button type="button" class="btn btn-sm" data-lprec="instalar" hidden>Instalar Lapacho en ${donde131()}</button></section>`;
}
function priRender(){
  const T = $("tudia"); if (!T) return;
  const v = $("pri"); if (v) v.remove();
  const cie = htmlCierrePer(), com = cie ? "" : htmlComienzo(), h = cie || com || htmlPrimeros(), nada = !!h && priSinDatos(); /* primero lo que falta cerrar; después, con cursos de otro año, los pasos del comienzo */
  document.querySelector(".app").classList.toggle("pri-nada", nada);
  if (!h) return;
  T.querySelectorAll(":scope > .hint, :scope > .cur-bar, :scope > .ren-l").forEach((n, i, A) => { if (nada || (com && [...A].some(x => x.querySelector('[data-tdact="renovar"]')))) n.remove(); });
  const r = T.querySelector(".td-av, .td-rap"); if (r) r.insertAdjacentHTML("beforebegin", h); else T.insertAdjacentHTML("beforeend", h);
  if (window.lpPintarInstalar) window.lpPintarInstalar();
}
/* El formulario corto de la primera planificación, si todavía está el ejemplo. Devuelve si lo mostró. */
function priFormulario(){
  if (!primerUsoActivo()) return false;
  if (document.querySelector(".app.nav-app")) irSeccion("plan"); else irDesk("plan");
  setView("form");
  setTimeout(() => { const m = $("pu-materia"); if (m) m.focus({preventScroll:true}); $("example-note").scrollIntoView({block:"nearest"}); }, 60);
  return true;
}
function priPlan(){ if (priFormulario()) return; if (document.querySelector(".app.nav-app")) irSeccion("plan"); $("btn-nueva").click(); }
document.addEventListener("click", async e => {
  const b = e.target.closest && e.target.closest("[data-pri]"); if (!b) return;
  const k = b.dataset.pri;
  if (k === "plan") priPlan();
  else if (k === "abrir"){
    const p = libLeer().find(x => x && x.data); if (!p) return;
    if (state.planId !== p.id){ save(); cargarPlan(p, p.id); }
    if (document.querySelector(".app.nav-app")) irSeccion("plan"); else irDesk("plan");
  } else if (k === "curso") abrirMiCurso(cdatos().cursos.length ? "asis" : "config");
  else if (k === "lista" || k === "hor"){ await abrirMiCurso("config"); if ($("micurso").open) cfdAbrir(k); }
  else if (k === "copia") abrirRespaldo();
  else if (k === "no"){
    prefSet("pasosNo", true); renderTuDia();
    toast("Se ocultaron los primeros pasos.", {label:"Deshacer", fn:() => { prefSet("pasosNo", false); renderTuDia(); }});
    const f = document.querySelector("#tudia button"); if (f) f.focus({preventScroll:true});
  }
});

/* ---------- Versión 294: iPhone y iPad ----------
   En el navegador de un iPhone o un iPad, lo guardado por un sitio se puede borrar tras siete días de usar el navegador sin entrar
   (webkit.org/tracking-prevention). Agregado a la pantalla de inicio esa regla no se aplica, pero ahí Lapacho arranca vacío: no comparte los datos.
   «Hoy» guía los tres pasos si hay algo cargado. «Ocultar» guarda el día en la preferencia iosNo, que es de este equipo; vuelve diez
   días antes de un receso, de las vacaciones o de una licencia de una semana o más. */
const IOSH = {ver:false};
function iosEquipo(){ const u = navigator.userAgent || ""; return /iPhone|iPod/.test(u) ? "iPhone" : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? "iPad" : ""; }
function iosEnInicio(){ try { return navigator.standalone === true || matchMedia("(display-mode: standalone)").matches; } catch (e) { return false; } }
/* El iPhone o el iPad en el que Lapacho está abierto en el navegador; vacío en los demás casos y dentro de Claude */
function iosSuelto(){ let marco = false; try { marco = window.top !== window; } catch (e) { marco = true; } return !marco && /^https?:$/.test(location.protocol) && !iosEnInicio() ? iosEquipo() : ""; }
/* La próxima vez que se pasan varios días sin entrar: {a, b, t} */
function iosPausa(){
  const hoy = hoyIso(), y = +hoy.slice(0, 4), P = [];
  [y - 1, y, y + 1].forEach(a => { const C = CAL[a]; if (!C) return; if (C.receso && C.receso[0]) P.push({a:C.receso[0], b:C.receso[1], t:"el receso de invierno"}); if (C.fin) P.push({a:C.fin, b:(CAL[a + 1] || {}).inicio || (CAL[a + 1] || {}).inicioAprox || `${a + 1}-02-28`, t:"las vacaciones"}); });
  licLista().forEach(l => { if (l.b >= lcMas(l.a, 6)) P.push({a:l.a, b:l.b, t:"tu licencia"}); });
  return P.filter(p => p.b >= hoy && lcMas(p.a, -10) <= hoy).sort((p, q) => p.a.localeCompare(q.a))[0] || null;
}
function iosHay(){ const r = resumenDatos(datosLocales()); return !!(r.cursos || r.planificaciones || r.legajo); }
function iosVer(){
  if (!iosSuelto()) return false; if (IOSH.ver) return true;
  const no = leerPref().iosNo || "", P = no ? iosPausa() : null;
  return (!no || (!!P && no < lcMas(P.a, -10))) && iosHay();
}
/* Cómo se agrega, según desde dónde está abierto. Dentro de otra aplicación (WhatsApp, Facebook) no hay cómo */
function iosComo(){
  if (!/Safari\//.test(navigator.userAgent || "") || /FBAN|FBAV|Instagram|WhatsApp/.test(navigator.userAgent || "")) return "Lapacho está abierto dentro de otra aplicación. Abrí el enlace en Safari y seguí desde ahí.";
  return "Tocá el botón Compartir (el cuadrado con la flecha hacia arriba; en algunos está dentro de los tres puntos) y elegí «Agregar a inicio». Si aparece «Abrir como app web», dejalo activado.";
}
function htmlIos(){
  if (!iosVer()) return "";
  const q = iosSuelto(), hay = iosHay(), P = iosPausa(), hoy = hoyIso(), ult = Math.max(leerPref().respaldo || 0, ultDrive131()), al = ult > 0 && !rspCarga(ult).l.length;
  const paso = (ok, t, s, x) => `<li${ok ? ' class="pri-ok"' : ""}><div class="pri-f"><b>${esc(t)}</b><small>${ok ? '<span class="sr-only">Hecho. </span>' : ""}${esc(s)}</small>${x || ""}</div></li>`;
  return `<section class="pri" id="ios" aria-labelledby="ios-t"><div class="pri-cab"><h2 id="ios-t" tabindex="-1">${hay ? "Que no se borre lo que cargaste" : `Agregá Lapacho al inicio de este ${q}`}</h2><button type="button" class="linkbtn" data-ios="no" aria-label="Ocultar el aviso del ${q}">Ocultar</button></div>
    <p class="cie-d">${P && hay ? `${P.a > hoy ? "Se acercan" : "Estás en"} ${esc(P.t)}. `.replace("Se acercan el", "Se acerca el").replace("Se acercan tu", "Se acerca tu") : ""}Este ${q} puede borrar lo guardado si pasás siete días o más usando el navegador sin abrir Lapacho. Desde la pantalla de inicio ese borrado no se aplica. Igual seguí guardando una copia por semana.</p><ol>
    ${hay ? paso(al, al ? "Ya tenés una copia al día" : "Guardá una copia de seguridad", al ? "Tiene que quedar en Archivos o en tu correo, no solo en Lapacho." : "Cuando te pregunte, guardala en Archivos. La vas a necesitar en el último paso.", `<div class="pri-b"><button type="button" class="btn btn-sm${al ? "" : " btn-primary"}" data-ios="copia">${al ? "Guardar otra" : "Guardar la copia"}</button></div>`) : ""}
    ${paso(false, "Agregalo a la pantalla de inicio", iosComo())}
    ${hay ? paso(false, "Abrilo desde el inicio y traé la copia", "Ahí Lapacho arranca vacío, porque no comparte los datos con el navegador. Elegí «Traer mis datos» y abrí la copia. Desde ese momento usá siempre el del inicio.") : paso(false, "Abrilo desde el inicio", "Usá siempre ese: lo que cargues ahí no se ve en el navegador, ni al revés.")}
  </ol></section>`;
}
function iosRender(){
  const T = $("tudia"), v = $("ios"); if (v) v.remove(); if (!T) return;
  const h = htmlIos(); if (!h) return;
  const r = T.querySelector(".td-av, .td-rap"); if (r) r.insertAdjacentHTML("beforebegin", h); else T.insertAdjacentHTML("beforeend", h);
}
/* Lleva a los pasos desde «Instalar Lapacho» */
function iosMostrar(){
  if (!iosSuelto()) return false;
  IOSH.ver = true; document.querySelectorAll("dialog[open]").forEach(d => { if (d.id) cerrarDialogo(d.id); });
  if (document.querySelector(".app.nav-app")) irSeccion("hoy"); else irDesk("inicio");
  renderTuDia(); const h = $("ios-t"); if (h){ h.focus({preventScroll:true}); h.scrollIntoView({block:"start"}); }
  return !!h;
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-ios]"); if (!b) return;
  if (b.dataset.ios === "copia"){ abrirRespaldo(); return; }
  const antes = leerPref().iosNo || "", ver = IOSH.ver; prefSet("iosNo", hoyIso()); IOSH.ver = false; renderTuDia();
  toast("Se ocultó el aviso. Vuelve antes de un receso o de una licencia.", {label:"Deshacer", fn:() => { prefSet("iosNo", antes); IOSH.ver = ver; renderTuDia(); }});
  const f = document.querySelector("#tudia button"); if (f) f.focus({preventScroll:true});
});

/* ---------- Versión 284: la licencia en «Hoy» ----------
   Desde una semana antes hasta dos semanas después: qué falta dejar, qué evaluaciones caen en esos días y, al volver, qué clases correr.
   Sale de lo guardado. «Ocultar» guarda en la preferencia licNo qué parte se ocultó. No dice qué licencia es: puede ser de salud. */
const LICH = {ab:false};
const licRango = (a, b) => a === b ? `del ${agFechaL(a)}` : a.slice(0, 7) === b.slice(0, 7) ? `del ${+a.slice(8)} al ${agFechaL(b).replace(/^\S+ /, "")}` : `del ${agFechaL(a).replace(/^\S+ /, "")} al ${agFechaL(b).replace(/^\S+ /, "")}`;
/* Las clases que se pierden entre dos fechas por la licencia: [{c, iso}] */
function licClases(a, b){
  const out = [];
  for (let iso = a, k = 0; iso <= b && k < 400; iso = lcMas(iso, 1), k++){
    const d = fechaDe(iso);
    cursosDeAnio(d.getFullYear(), true).forEach(c => { if (licEn(iso, c.escuela) && horDe(c, iso).some(h => +h.dia === d.getDay()) && !sinClases(d, c.escuela)){ const p = perDe(c, iso); if (p && p.lic) out.push({c, iso}); } });
  }
  return out;
}
/* Licencias pegadas, o separadas solo por días sin clases, cuentan como una */
function licBloques(){
  const B = [];
  licLista().forEach(y => {
    const u = B[B.length - 1]; let pega = !!u;
    if (u) for (let iso = lcMas(u.b, 1), k = 0; pega && iso < y.a; iso = lcMas(iso, 1)) if (!estadoDia(fechaDe(iso)) || ++k > 40) pega = false;
    if (pega){ u.L.push(y); if (y.b > u.b) u.b = y.b; } else B.push({a:y.a, b:y.b, L:[y]});
  });
  return B;
}
function licHoy(){
  const hoy = hoyIso(), B = licBloques(), fase = x => x.a > hoy ? "va" : x.b >= hoy ? "en" : "ya";
  const x = B.find(x => fase(x) === "en") || B.find(x => fase(x) === "ya" && x.b >= lcMas(hoy, -14)) || B.find(x => fase(x) === "va" && x.a <= lcMas(hoy, 7)); if (!x) return null;
  const f = fase(x); if (leerPref().licNo === `${f}|${x.L[0].id}|${x.b}`) return null;
  const P = licClases(x.a, x.b); if (!P.length) return null;
  const C = [...new Set(P.map(y => y.c))], r = {...x, f, P, C, ev:C.flatMap(c => agCaidas(c, x.a, x.b).map(g => ({c, g, F:agLibre(c, x.b)}))), pl:f === "ya" ? C.map(c => ({c, M:licMover(c, x.a, x.b)})).filter(y => y.M) : []};
  r.pide = x.L.filter(y => y.x.estado === "Pedida");
  return f === "ya" && !r.ev.length && !r.pl.length && !r.pide.length ? null : r;
}
/* Evaluaciones y entregas agendadas para un día en que esa clase no se dio, y que no están en «Notas» */
function agCaidas(c, a, b){
  return (c.agenda || []).filter(x => x && x.f >= a && x.f <= b && (x.tipo === "evaluacion" || x.tipo === "entrega") && perDe(c, x.f) && !(c.evals || []).some(e => e.f === x.f || norm(e.t || "") === norm(x.t || ""))).sort((x, y) => x.f.localeCompare(y.f));
}
/* La clase para pasarla: la segunda que haya, así queda una para repasar */
function agLibre(c, desde){
  const L = (agClases(c) || []).filter(f => f > hoyIso() && f > (desde || "") && !(c.agenda || []).some(x => x && x.f === f && x.tipo === "evaluacion")); return L[1] || L[0] || "";
}
function agCorrer(c, id, f){
  const g = (c.agenda || []).find(x => x && x.id === id); if (!g || !f) return false;
  const antes = g.f, ver = () => { try { if ($("micurso").open) agVer("#agd-res"); renderTuDia(); } catch (e) { logSilencioso(e); } }; g.f = f; if (!cguardar()){ g.f = antes; return false; }
  ver(); toast(`«${sinPunto(g.t || agTipo(g.tipo))}» pasó al ${agFechaL(f)}.`, {label:"Deshacer", fn:() => { g.f = antes; cguardar(); ver(); }}); return true;
}
/* Qué cambia al correr lo planificado para los días de la licencia. Las clases sueltas se corren en orden, empujando a las que siguen
   si hace falta; una secuencia saltea esos días (c.salta) y sigue donde quedó */
function licMover(c, a, b){
  const T = planesDelCurso(c), otro = e => cdatos().cursos.some(o => o !== c && (o.planes || []).includes(e.id)), hoy = hoyIso(), H = new Date(), M = H.getHours() * 60 + H.getMinutes();
  const S = T.filter(e => e.data.modo === "clase" && e.data.v.fecha && e.data.v.tema && !otro(e)), caen = f => f >= a && f <= b && !!perDe(c, f);
  const ex = new Set((c.agenda || []).filter(x => x && x.tipo === "evaluacion").map(x => x.f)); /* un día de evaluación no recibe otra clase */
  const D = (agClases(c) || []).filter(f => f > b && !ex.has(f) && (f > hoy || (f === hoy && horDe(c, f).some(h => +h.dia === H.getDay() && minDe(h.ini) > M)))), sec = T.filter(e => e.data.modo === "secuencia");
  const Q = S.filter(e => caen(e.data.v.fecha)).sort((p, q) => p.data.v.fecha.localeCompare(q.data.v.fecha)), n = Q.length, mov = [];
  const sal = sec.length ? licClases(a, b).filter(x => x.c === c && lsemPlan(c, x.iso, sec)).map(x => x.iso) : [], deSec = sal.length ? lsemPlan(c, sal[0], sec) : null;
  for (const f of D){
    if (!Q.length) break;
    if (lsemPlan(c, f, sec)) continue;
    const y = S.find(e => e.data.v.fecha === f && !mov.some(m => m.id === e.id)); if (y) Q.push(y);
    const e = Q.shift(); mov.push({id:e.id, t:e.data.v.tema, de:e.data.v.fecha, f});
  }
  if (Q.length || !(n || sal.length) || (!mov.length && !sal.length)) return null;
  return {mov, n, sal, sec:deSec, sig:D[0] || ""};
}
function licMoverTxt({mov, n, sal, sec, sig}){
  const L = mov.slice(0, 3).map(m => `«${sinPunto(m.t)}», del ${dm(fechaDe(m.de))}, pasa al ${agFechaL(m.f)}`);
  return [L.length ? cap(L.join("; ")) + (mov.length > 3 ? `, y ${mov.length - 3} más` : "") + "." : "", mov.length > n ? "Las que ya tenías para después se corren también, en el mismo orden." : "", sal.length ? `La secuencia «${sinPunto(sec.t)}» sigue donde quedó${sig ? `, desde el ${agFechaL(sig)}` : ""}.` : ""].filter(Boolean).join(" ");
}
function licCorrer(c, R){
  const M = licMover(c, R.a, R.b); if (!M) return;
  save(); const salta = c.salta ? [...c.salta] : null;
  const poner = K => {
    const lib = libLeer(); let ab = "";
    M.mov.forEach(m => { const e = lib.find(x => x.id === m.id); if (!e) return; e.data.v.fecha = m[K]; e.upd = Date.now(); if (m.id === state.planId) ab = m[K]; });
    if (!libGuardar(lib)) return false;
    if (ab && !state.example) lbSet("fecha", ab);
    if (M.sal.length){ if (K === "f") c.salta = [...new Set([...(c.salta || []), ...M.sal])].sort(); else if (salta) c.salta = salta; else delete c.salta; cguardar(); }
    refresh(); save(); renderTuDia(); return true;
  };
  if (poner("f")) toast(`Se corrieron las clases de ${c.curso || "ese curso"}.`, {label:"Deshacer", fn:() => poner("de")});
}
const licCuantas = P => { const C = [...new Set(P.map(x => x.c))]; return `${clN(P.length, "clase", "clases")}${C.length > 1 ? `: ${listaNatural(C.map(c => `${P.filter(x => x.c === c).length} en ${c.curso || "otro curso"}`))}` : ` de ${C[0].curso || "tu curso"}`}`; };
function licVuelta(b){ const P = proximaClase(b >= hoyIso() ? b : ""); return P ? `Volvés el ${agFechaL(isoDe(P.d))}${P.L[0].h.ini ? `, a las ${P.L[0].h.ini}` : ""}, con ${P.L[0].c.curso || "tu curso"}.` : ""; }
function htmlLicHoy(){
  let R = null; try { R = licHoy(); } catch (e) { logSilencioso(e); } if (!R) return "";
  const {a, b, f, P, C} = R, hoy = hoyIso(), F = [], cur = c => c.curso || "tu curso", bt = (k, t, x) => `<button type="button" class="btn btn-sm" data-lich="${k}"${x || ""}>${t}</button>`;
  const quedan = P.filter(x => x.iso >= hoy), sin = C.filter(c => quedan.some(x => x.c === c) && !(c.ausencias || []).some(y => y && y.f <= b && (y.h || y.f) >= a));
  if (quedan.length) F.push(sin.length ? ["Dejá actividades para tus cursos", `${sin.length === C.length ? "Una hoja por curso, las indicaciones y el mensaje para la escuela" : `Falta ${listaNatural(sin.map(cur))}`}.`, bt("aus", "Preparar")] : ["Dejaste actividades", `Para ${listaNatural(C.map(cur))}.`, bt("aus", "Ver")]);
  R.ev.forEach(({c, g, F:q}) => F.push([`${agTipo(g.tipo)} de ${cur(c)} el ${dm(fechaDe(g.f))}`, `«${sinPunto(g.t || agTipo(g.tipo))}» ${f === "ya" ? "quedó" : "cae"} en un día que no ${g.f < hoy ? "estuviste" : "vas a estar"}.`, q ? bt("ev", `Pasar al ${dm(fechaDe(q))}`, ` data-cid="${esc(c.id)}" data-id="${esc(g.id)}" data-f="${q}"`) : bt("ag", "Cambiar la fecha", ` data-cid="${esc(c.id)}" data-id="${esc(g.id)}"`)]));
  R.pl.forEach(({c, M}) => F.push([`Corré lo que tenías planificado para ${cur(c)}`, licMoverTxt(M), bt("pl", "Correr", ` data-cid="${esc(c.id)}"`)]));
  if (R.pide.length && f !== "va") F.push(["En tu legajo figura como pedida", "Cuando te la aprueben, anotalo.", bt("ok", "Ya la aprobaron")]);
  const t = f === "va" ? `Tu licencia, ${licRango(a, b)}` : f === "en" ? `Estás de licencia hasta el ${agFechaL(b)}` : "Para retomar después de tu licencia";
  const s = f === "ya" ? `${cap(licRango(a, b))} no diste ${licCuantas(P)}. Cuentan como perdidas.` : `${f === "va" ? "Vas a perder" : "Son"} ${licCuantas(P)}. ${f === "va" ? licVuelta(b) : "No te vamos a pedir la lista ni el tema de esos días."}`;
  return `<section class="lich" id="lich" aria-labelledby="lich-t"><div class="pri-cab"><h2 id="lich-t" tabindex="-1">${esc(t)}</h2><button type="button" class="linkbtn" data-lich="no" aria-label="Ocultar los pasos de la licencia">Ocultar</button></div>
    <p class="cie-d">${esc(s)}${f === "ya" ? ` <button type="button" class="linkbtn" data-lich="dio">Las dio un suplente</button>` : ""}</p>
    ${F.length ? `<ul class="lich-l">${F.map(([x, d, k]) => `<li><div><b>${esc(x)}</b><small>${esc(d)}</small></div>${k}</li>`).join("")}</ul>` : ""}
    <details class="cla-d" id="lich-d"${LICH.ab ? " open" : ""}><summary>${f === "ya" ? "Corregir el último día" : "Volvés antes o te dieron más días"}</summary><div class="lich-h"><div class="f"><label for="lich-h">Último día de licencia</label><input type="date" id="lich-h" value="${esc(b)}" min="${esc(R.L[R.L.length - 1].a)}"></div><button type="button" class="btn btn-sm" data-lich="hasta">Guardar</button></div></details></section>`;
}
function licRender(){
  const T = $("tudia"), v = $("lich"); if (v) v.remove(); if (!T) return;
  const h = htmlLicHoy(); if (!h) return;
  const r = T.querySelector("#pri, .td-av, .td-rap"); if (r) r.insertAdjacentHTML("beforebegin", h); else T.insertAdjacentHTML("beforeend", h);
}
document.addEventListener("click", async e => {
  const b = e.target.closest && e.target.closest("[data-lich]"); if (!b) return;
  const k = b.dataset.lich, R = licHoy(), c = cdatos().cursos.find(x => x.id === b.dataset.cid); if (!R) return;
  const foco = () => { const x = $("lich-t") || document.querySelector("#tudia button"); if (x) x.focus({preventScroll:true}); };
  if (k === "no"){
    const antes = leerPref().licNo || ""; prefSet("licNo", `${R.f}|${R.L[0].id}|${R.b}`); renderTuDia(); foco();
    toast("Se ocultaron los pasos de la licencia.", {label:"Deshacer", fn:() => { prefSet("licNo", antes); renderTuDia(); }}); return;
  }
  if (k === "aus"){ const h = hoyIso(); abrirAus({desde:R.a > h ? R.a : h, hasta:R.b}); return; }
  if (!(await exigirPIN())) return;
  if (k === "ev" && c){ if (agCorrer(c, b.dataset.id, b.dataset.f)) foco(); }
  else if (k === "ag" && c){ cdatos().sel = c.id; cguardar(); await abrirMiCurso("agenda"); if ($("micurso").open) agAccion(c, "agd-abrir", {id:b.dataset.id}); }
  else if (k === "pl" && c){ licCorrer(c, R); foco(); }
  else if (k === "dio"){ if (clPoner(R.P.map(x => [x.c, x.iso]), "ok", "Quedaron como dadas. Completá la lista y el tema con lo que anotó quien te reemplazó.")){ renderTuDia(); foco(); } }
  else if (k === "ok" || k === "hasta"){
    const L = leerLista(LEG_KEY, {}), antes = JSON.stringify(L), u = R.L[R.L.length - 1], x = (L.licencias || []).find(y => y.id === u.id), h = $("lich-h").value;
    if (k === "ok") (L.licencias || []).forEach(y => { if (R.pide.some(z => z.id === y.id)) y.estado = "Otorgada"; });
    else {
      if (!x || !fechaDe(h) || h === u.b) return;
      if (h < x.desde){ toast("La licencia empieza después de esa fecha. Si no la tomaste, borrala en «Mi legajo»."); return; }
      x.hasta = h; x.dias = String(diasDeLic({desde:x.desde, hasta:h}, u.l)); LICH.ab = false;
    }
    if (!guardarLista(LEG_KEY, L)) return;
    renderTuDia(); foco();
    toast(k === "ok" ? "Quedó como otorgada en tu legajo." : `La licencia termina el ${agFechaL(h)}. También se cambió en tu legajo.`, {label:"Deshacer", fn:() => { guardarLista(LEG_KEY, JSON.parse(antes)); renderTuDia(); }});
  }
});
document.addEventListener("toggle", e => { if (e.target.id === "lich-d" && e.target.isConnected) LICH.ab = e.target.open; }, true);

/* ---------- El comienzo del año (versión 280) ----------
   De enero a abril, quien ya tenía cursos de otro ciclo ve en «Hoy» lo que falta para arrancar: pasar los cursos, las listas
   y la planificación anual. Sale de lo guardado; se va cuando está todo o con «Ocultar» (preferencia comienzoNo, el año). */
const REN_NO = new Set(); /* cursos que no se pasan al ciclo nuevo: solo en memoria */
const cicloIni = y => (CAL[y] || {}).inicio || (CAL[y] || {}).inicioAprox || `${y}-03-01`;
const htmlRenElegir = L => L.length > 1 ? `<ul class="ren-l">${L.map(c => `<li><label class="opt"><input type="checkbox" data-ren="${esc(c.id)}"${REN_NO.has(c.id) ? "" : " checked"}> <span>${esc([c.curso || "Curso sin nombre", nombreMateria(c.materia), c.escuela].filter(Boolean).join(", "))}</span></label></li>`).join("")}</ul>` : "";
/* Prepara los cursos marcados. Devuelve si había alguno */
function renElegidos(y){
  const L = cursosARenovar(y).filter(c => !REN_NO.has(c.id));
  if (!L.length){ toast("Marcá al menos un curso."); return false; }
  renovarCursos(y, L); return true;
}
document.addEventListener("change", e => { const i = e.target; if (i.matches && i.matches("[data-ren]")) REN_NO[i.checked ? "delete" : "add"](i.dataset.ren); });
/* Una planificación de otro año, lista para este: sin la fecha ni el registro de cómo salió. El original no se toca */
function planEnCiclo(e, y, c){
  save();
  const x = JSON.parse(JSON.stringify(e)), v = x.data.v, viejo = +v.ciclo && +v.ciclo < y;
  Object.keys(v).forEach(k => { if (/^reg_/.test(k)) v[k] = ""; });
  if (viejo){ v.ciclo = String(y); if (v.fecha) v.fecha = ""; }
  if (c){ v.curso = c.curso || v.curso; if (c.escuela) v.institucion = c.escuela; }
  cargarPlan(x, nuevoPlanId()); save();
  toast(!viejo ? "Se creó una copia y quedó abierta. Cambiale lo que necesites."
    : x.data.modo === "anual" ? `Copia para ${y}, con las semanas de ese año. Revisala antes de entregarla.` : `Copia para ${y}, sin fecha. Poné la nueva en «Datos generales».`);
}
const planViejo = v => +((v || {}).ciclo) > 0 && +v.ciclo < cicloVigente();
/* ---------- Versión 281: cierre de un período ----------
   «Hoy» muestra, desde diez días antes de que cierre un período y hasta tres semanas después, lo que falta en cada curso y en qué orden:
   notas, asistencia y temas, quién recupera, familias y planilla. Todo sale de lo guardado; un curso se va de la lista cuando se anota
   la entrega. «Ocultar» guarda en la preferencia cierreNo la fecha del último cierre a la vista. CIE.ab es lo que está abierto. */
const CIE = {ab:{}}, CIE_N = {notas:"notas", asis:"asistencia o temas", rec:"contenidos para recuperar", fam:"familias", ent:"planilla"};
function ciePer(c){
  const hoy = fechaDe(hoyIso()), no = leerPref().cierreNo || "";
  return (c.periodos || []).findIndex((x, k) => {
    if (!x || !x.fin || x.fin <= no) return false;
    const d = Math.round((hoy - fechaDe(x.fin)) / 864e5);
    return d >= -10 && d <= 21 && (evalsDe(c, k).length > 0 || entrAsis(c, k).length > 3) && !entrHecha(c, k);
  });
}
/* Sin mirar si el ciclo terminó: el último período cierra el último día de clases, y lo que falta se hace después */
function cieCursos(){ return cdatos().cursos.filter(c => alumnosActivos(c).length).map(c => ({c, p:ciePer(c)})).filter(x => x.p >= 0); }
/* Los cinco pasos: [clave, listo, título, detalle, datos del botón] */
function ciePasos(c, p){
  const F = entrFalta(c, p), N = F.filter(x => x.k === "notas"), A = F.filter(x => x.k !== "notas"), al = alumnosActivos(c), hay = al.some(a => notaEfectiva(c, a.id, p) != null);
  const D = cerDeben(c, p), pend = D.filter(d => !d.ok), sin = pend.filter(d => !cerListo(c, d.a.id, p)), av = pend.filter(d => !cerAviso(c, d.a.id, p));
  const nom = L => { if (pinTapa()) return pinCuantos(L.length); const X = L.map(d => nombreNatural(d.a.n)); return X.length > 4 ? `${X.slice(0, 3).join(", ")} y ${X.length - 3} más` : listaNatural(X); }, est = n => `${n} ${n === 1 ? "estudiante" : "estudiantes"}`;
  const K = criEstadoPeriodo(c, p), cri = K.ok ? "" : ` El Régimen Académico pide tres calificaciones y una integradora: ${K.comunes < 3 ? `hay ${K.comunes}${K.integ ? " y la integradora" : ", sin la integradora"}` : "falta la integradora"}.`;
  const una = x => sinPunto(x.t) + ".";
  return [
    ["notas", !N.length, N.length ? "Completá las notas" : "Las notas están completas", (N.length ? N.map(una).join(" ") : "") + cri || "Todas las evaluaciones tienen su nota.", N[0]],
    ["asis", !A.length, A.length ? "Poné al día la asistencia y los temas" : "La asistencia y los temas están al día", A.length ? A.map(una).join(" ") : "Van en el paquete para preceptoría.", A[0]],
    ["rec", hay && !sin.length, !hay || !pend.length ? "Quiénes recuperan" : `${pend.length === 1 ? "Recupera" : "Recuperan"} ${est(pend.length)}`,
      !hay ? "Aparecen acá cuando cargues las notas." : !D.length ? `Nadie quedó por debajo de ${fmtN(aprobC(c))}.` : !pend.length ? "Ya aprobaron todos los recuperatorios." : `${pinTapa() ? "" : `${nom(pend)}. `}${sin.length ? sin.length === pend.length ? "Falta anotar qué contenidos tiene que recuperar cada uno." : `Faltan los contenidos de ${nom(sin)}.` : "Los contenidos ya están; falta la nota del recuperatorio."}`],
    ["fam", hay && !av.length, "Avisá a las familias", !hay ? "De quienes tengan que recuperar." : !pend.length ? "No hay notas por debajo para avisar." : !av.length ? "Ya hablaste con las familias de quienes recuperan." : `Falta escribir a ${av.length === 1 ? "la familia" : "las familias"} de ${nom(av)}.`],
    ["ent", false, "Entregá la planilla", `En Excel o en PDF, o todo junto para preceptoría. Cuando la entregues, anotalo y este curso sale de la lista.`]
  ];
}
function htmlCierrePer(){
  let L = []; try { L = cieCursos(); } catch (e) { logSilencioso(e); } if (!L.length) return "";
  const ns = new Set(L.map(x => nombrePeriodo(x.c, x.p))), fs = new Set(L.map(x => x.c.periodos[x.p].fin)), una = L.length === 1;
  const pasos = (c, P) => `<ol>${P.map(([k, ok, t, d, x]) => `<li${ok ? ' class="pri-ok"' : ""}><button type="button" data-cie="${k}" data-cid="${esc(c.id)}"${x ? ` data-k="${x.k}"${x.ev ? ` data-ev="${esc(x.ev)}"` : ""}${x.f ? ` data-f="${esc(x.f)}"` : ""}` : ""}><b>${esc(t)}</b><small>${ok ? '<span class="sr-only">Hecho. </span>' : ""}${esc(d.trim())}</small></button></li>`).join("")}</ol>`;
  return `<section class="pri" id="pri" aria-labelledby="pri-t"><div class="pri-cab"><h2 id="pri-t">${ns.size === 1 ? `Cierre del ${esc([...ns][0])}` : "Cierre de los períodos"}${una ? ` de ${esc(L[0].c.curso || "tu curso")}` : ""}</h2><button type="button" class="linkbtn" data-cie="no">Ocultar</button></div>
    ${fs.size === 1 && ns.size === 1 ? `<p class="cie-d">${esc(entrCuando(L[0].c, L[0].p))}</p>` : ""}
    ${L.map(({c, p}) => { const P = ciePasos(c, p), f = P.filter(x => !x[1]).length; return una ? pasos(c, P) : `<details class="cie-c" data-ciec="${esc(c.id)}"${CIE.ab[c.id] ? " open" : ""}><summary><b>${esc(nombreCurso(c).replace(" · ", ", "))}</b><small>${f === 1 ? "Falta entregar la planilla." : `Falta: ${listaNatural(P.filter(x => !x[1]).map(x => CIE_N[x[0]]))}.`}${fs.size > 1 || ns.size > 1 ? ` ${esc(entrCuando(c, p))}` : ""}</small></summary>${pasos(c, P)}</details>`; }).join("")}
  </section>`;
}
document.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.ciec; if (k && e.target.isConnected) CIE.ab[k] = e.target.open; }, true);
document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-cie]"); if (!b) return;
  const ds = b.dataset, k = ds.cie;
  if (k === "no"){
    const antes = leerPref().cierreNo || "", f = cieCursos().map(x => x.c.periodos[x.p].fin).sort().pop(); if (!f) return;
    prefSet("cierreNo", f); renderTuDia();
    toast("Se ocultaron los pasos del cierre.", {label:"Deshacer", fn:() => { prefSet("cierreNo", antes); renderTuDia(); }});
    const x = document.querySelector("#tudia button"); if (x) x.focus({preventScroll:true}); return;
  }
  const c = cdatos().cursos.find(x => x.id === ds.cid), p = c ? ciePer(c) : -1; if (p < 0) return;
  if (!(await exigirPIN())) return;
  if (cdatos().sel !== c.id){ cdatos().sel = c.id; cguardar(); }
  Object.assign(CUR, {per:p, cierreP:p, entP:p, entCols:null, notasAnual:false, condAid:"", famAid:"", editTema:""}); PNT.ev = "";
  if (k === "asis" && ds.k === "asis") CUR.asisF = ds.f;
  await abrirMiCurso({notas:"notas", asis:ds.k === "temas" ? "temas" : "asis", rec:"cierre", fam:"familias", ent:"entregar"}[k]);
  if (!$("micurso").open) return;
  if (k === "notas" && ds.ev) pntIr(c, ds.ev);
  else if (k === "asis" && ds.k === "temas") ltAbrir(c, ds.f);
  else if (k === "rec"){ const x = $("cer-rec"); if (x){ x.focus({preventScroll:true}); x.scrollIntoView({block:"start"}); } }
});
/* ---------- Versión 286: diciembre y febrero ----------
   «Hoy» muestra quiénes van a la mesa de diciembre o de febrero (condicion), cuándo es y qué falta. Las fechas son las de «Cierre del año»
   (ciLeer): mesFechas usa solo las que son del ciclo del curso. Lo que falta más de tres semanas para febrero se dice en pocos renglones.
   «Ocultar» guarda en la preferencia mesasNo el año y la instancia (20261, diciembre; 20262, febrero). MES queda solo en memoria. */
const MES = {ab:{}, ver:false}, MES_N = {dic:"diciembre", feb:"febrero"}, mesCod = x => x.y * 10 + (x.i === "dic" ? 1 : 2);
const mesCiclo = c => cicloDe(c) || +String(((c.periodos || []).slice(-1)[0] || {}).fin || "").slice(0, 4);
function mesFechas(y, i, escuela){
  const D = ciLeer(y, escuela), dic = i === "dic", a = dic ? `${y}-11-01` : `${y + 1}-01-02`, b = dic ? `${y + 1}-01-01` : `${y + 1}-04-30`, va = f => /^\d{4}-\d{2}-\d{2}$/.test(f || "") && f >= a && f <= b ? f : "";
  return dic ? {d:va(D.acoDicD), h:va(D.acoDicH), m:va(D.mesaDic)} : {d:va(D.acoFebD), h:va(D.acoFebH), m:va(D.mesaFeb)};
}
/* La instancia de un curso es diciembre mientras quede alguien sin esa nota; después, febrero */
function mesCursos(){
  const hoy = hoyIso(), no = +leerPref().mesasNo || 0;
  return cdatos().cursos.map(c => {
    const y = mesCiclo(c), fin = ((c.periodos || []).slice(-1)[0] || {}).fin; if (!y || !fin || hoy < lcMas(fin, -21) || hoy > `${y + 1}-04-30`) return null;
    const P = cerDeben(c, "anual").filter(d => d.k === "dic" || d.k === "feb"), i = P.some(d => d.k === "dic") ? "dic" : "feb", L = P.filter(d => d.k === i), x = {c, y, i, L};
    if (!L.length || mesCod(x) <= no) return null;
    const F = x.F = mesFechas(y, i, c.escuela), pri = [F.d, F.m].filter(Boolean).sort()[0] || `${y + 1}-02-22`;
    x.ya = F.m ? F.m <= hoy : hoy > (i === "dic" ? `${y}-12-31` : `${y + 1}-03-15`);
    x.cerca = i === "dic" || x.ya || hoy >= lcMas(pri, -21);
    return x;
  }).filter(Boolean);
}
function mesCuando({F, i, ya}){
  if (ya && !F.m) return "Si ya rindieron, falta cargar las notas.";
  const hoy = hoyIso(), n = F.m ? Math.round((fechaDe(F.m) - fechaDe(hoy)) / 864e5) : 0, e = F.d && F.h ? `del ${agFechaL(F.d)} al ${agFechaL(F.h)}` : F.d ? `desde el ${agFechaL(F.d)}` : F.h ? `hasta el ${agFechaL(F.h)}` : "";
  const mesa = !F.m ? `Falta la fecha de la mesa de ${MES_N[i]}, que la pone la escuela.` : n < 0 ? `La mesa fue el ${agFechaL(F.m)}.` : n === 0 ? "La mesa es hoy." : `La mesa es ${n === 1 ? "mañana, " : "el "}${agFechaL(F.m)}${n > 1 ? `, en ${n} días` : ""}.`;
  return mesa + (e && (F.h || F.d) >= hoy ? ` Encuentros: ${e}.` : "");
}
const mesNombres = (L, max) => { if (pinTapa()) return pinCuantos(L.length); const X = L.map(d => nombreNatural(d.a.n)); return X.length > max ? `${X.slice(0, max - 1).join(", ")} y ${X.length - max + 1} más` : listaNatural(X); };
/* A la familia se le avisa por cada instancia: para febrero cuentan los contactos desde la mesa de diciembre */
function mesAvisado({c, y, i}, aid){
  const desde = i === "dic" ? lcMas(c.periodos[c.periodos.length - 1].fin, -21) : mesFechas(y, "dic", c.escuela).m || `${y}-12-19`;
  return (c.interv || []).some(x => x && x.aid === aid && x.con === "Familia" && x.f >= desde && x.f <= hoyIso());
}
/* [clave, listo, título, detalle, estudiante por donde seguir] */
function mesPasos(x){
  const {c, i, L, F} = x, m = MES_N[i], sin = L.filter(d => !cerCont(c, d.a.id).length), av = L.filter(d => !mesAvisado(x, d.a.id));
  const fec = ["fec", !!F.m, F.m ? "La fecha de la mesa está puesta" : "Poné las fechas", F.m ? "Si la escuela la cambia, corregila en «Cierre»." : "Las de los encuentros y la mesa. Salen en los avisos y en el acta."];
  const cont = ["cont", !sin.length, sin.length ? "Anotá qué tiene que recuperar cada uno" : "Los contenidos están anotados", sin.length ? `${sin.length === L.length ? "Podés traerlos de tus planificaciones" : `Faltan los de ${mesNombres(sin, 4)}`}.` : "Con eso se arman los trabajos de recuperación, en «Cierre».", (sin[0] || L[0]).a.id];
  const fam = ["fam", !av.length, av.length ? "Avisá a las familias" : "Las familias están avisadas", av.length ? `Falta escribir a ${av.length === 1 ? "la familia" : "las familias"} de ${mesNombres(av, 4)}.` : "Los contactos quedaron en «Familias».", (av[0] || L[0]).a.id];
  const nota = x.ya ? ["nota", false, `Cargá ${L.length === 1 ? "la nota" : "las notas"} de ${m}`, `${L.length === 1 ? "Falta la" : "Faltan las"} de ${mesNombres(L, 4)}. Si alguien no se presentó, escribí A.`, L[0].a.id]
    : ["acta", false, "Llevá el acta a la mesa", `Sale con ${L.length === 1 ? "el nombre" : "los nombres"} y la comisión, en Word o en PDF.`];
  return x.ya ? [nota] : [fec, cont, fam, nota]; /* rendida la mesa, lo único que falta son las notas */
}
function htmlMesas(){
  const T = mesCursos(); if (!T.length) return "";
  const act = T.filter(x => x.cerca), L = act.length ? act : T, una = L.length === 1, is = new Set(L.map(x => x.i)), n = L.reduce((s, x) => s + x.L.length, 0), gr = new Set(L.map(mesCuando)).size === 1, corto = !act.length && !MES.ver;
  const ya = L.every(x => x.ya), en = una ? ` en ${L[0].c.curso || "tu curso"}` : "", m = is.size > 1 ? "diciembre y febrero" : MES_N[L[0].i];
  const tit = ya ? `${n === 1 ? "Falta la nota" : "Faltan las notas"} de ${m}${en}` : `${n === 1 ? "Va" : "Van"} a ${m}${en}`, cn = c => nombreCurso(c).replace(" · ", ", ");
  const cie = new Set(una ? cieCursos().map(x => x.c.id) : []), suelta = una && !cie.has(L[0].c.id); /* con el cierre del mismo curso a la vista, los pasos van plegados */
  const pasos = x => `<ol>${mesPasos(x).map(([k, ok, t, d, a]) => `<li${ok ? ' class="pri-ok"' : ""}><button type="button" data-mes="${k}" data-cid="${esc(x.c.id)}"${a ? ` data-aid="${esc(a)}"` : ""}><b>${esc(t)}</b><small>${ok ? '<span class="sr-only">Hecho. </span>' : ""}${esc(d)}</small></button></li>`).join("")}</ol>`;
  return `<section class="pri" id="mesas" aria-labelledby="mes-t"><div class="pri-cab"><h2 id="mes-t" tabindex="-1">${esc(tit)}</h2><button type="button" class="linkbtn" data-mes="no" aria-label="Ocultar las mesas">Ocultar</button></div>
    ${gr ? `<p class="cie-d">${esc(mesCuando(L[0]))}</p>` : ""}
    ${corto ? `${L.map(x => `<p class="mes-n">${una ? "" : `<b>${esc(cn(x.c))}:</b> `}${esc(mesNombres(x.L, 6))}.</p>`).join("")}<button type="button" class="btn btn-sm" data-mes="ver">Ver qué falta preparar</button>`
      : L.map(x => suelta ? `<p class="mes-n">${esc(mesNombres(x.L, 6))}.</p>${pasos(x)}` : `<details class="cie-c" data-mesc="${esc(x.c.id)}"${MES.ab[x.c.id] ? " open" : ""}><summary><b>${esc(una ? mesNombres(x.L, 6) : cn(x.c))}</b><small>${esc(una ? (x.ya ? "Cargá las notas." : "Fechas, contenidos, familias y acta.") : `${mesNombres(x.L, 4)}.`)}${gr ? "" : ` ${esc(mesCuando(x))}`}</small></summary>${pasos(x)}</details>`).join("")}
  </section>`;
}
function mesRender(){
  const T = $("tudia"), v = $("mesas"); if (v) v.remove(); if (!T) return;
  const h = htmlMesas(); if (!h) return;
  /* el cierre del período va antes; el comienzo del año y lo demás, después */
  const p = $("pri"), cie = p && p.querySelector("[data-cie]"), r = T.querySelector(".td-av, .td-rap");
  if (cie) p.insertAdjacentHTML("afterend", h); else if (p) p.insertAdjacentHTML("beforebegin", h); else if (r) r.insertAdjacentHTML("beforebegin", h); else T.insertAdjacentHTML("beforeend", h);
}
document.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.mesc; if (k && e.target.isConnected) MES.ab[k] = e.target.open; }, true);
document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-mes]"); if (!b) return;
  const k = b.dataset.mes, aid = b.dataset.aid || "";
  if (k === "ver"){ MES.ver = true; renderTuDia(); const h = $("mes-t"); if (h) h.focus({preventScroll:true}); return; }
  if (k === "no"){
    const antes = leerPref().mesasNo || 0, T = mesCursos(), V = T.some(x => x.cerca) ? T.filter(x => x.cerca) : T; if (!V.length) return;
    prefSet("mesasNo", Math.max(...V.map(mesCod))); renderTuDia();
    toast("Se ocultó el recordatorio de las mesas.", {label:"Deshacer", fn:() => { prefSet("mesasNo", antes); renderTuDia(); }});
    const x = document.querySelector("#tudia button"); if (x) x.focus({preventScroll:true}); return;
  }
  const x = mesCursos().find(y => y.c.id === b.dataset.cid); if (!x) return;
  if (!(await exigirPIN())) return;
  const c = x.c; if (cdatos().sel !== c.id){ cdatos().sel = c.id; cguardar(); }
  Object.assign(CUR, {cierreP:"anual", condAid:"", famAid:"", editTema:""});
  await abrirMiCurso(k === "fam" ? "familias" : "cierre");
  if (!$("micurso").open) return;
  if (k === "fam"){ famAbrir(aid, "wa", "mesa"); return; }
  CER.inst = x.i; CER.acta = {trib:CER.acta.trib}; if (aid) CER.ab["r:" + aid] = true;
  cerVer();
  const e = $(k === "fec" ? (x.F.d ? "cer-mesa" : "acp-desde") : k === "cont" ? `rc-${aid}` : k === "nota" ? `cer-${x.i}-${aid}` : "ac-inst");
  if (e){ e.focus({preventScroll:true}); e.scrollIntoView({block:"center"}); }
});
function comDatos(){
  const hoy = hoyIso(), y = +hoy.slice(0, 4), T = cdatos().cursos;
  if (hoy > `${y}-04-30` || leerPref().comienzoNo === y || !T.some(c => cicloDe(c) && cicloDe(c) < y)) return null;
  const ren = cursosARenovar(y), N = T.filter(c => cicloDe(c) === y); if (!N.length && !ren.length) return null;
  const A = libLeer().filter(e => e && e.data && e.data.v && e.data.modo === "anual"), vista = new Set();
  const va = (e, c) => { const v = e.data.v; return v.materia === c.materia && String(v.anio) === String(c.anio) && (!v.institucion || !c.escuela || deN(v.institucion) === deN(c.escuela)); };
  const anual = N.filter(c => { const k = [c.materia, c.anio, deN(c.escuela)].join("|"); if (!c.materia || !c.anio || vista.has(k)) return false; vista.add(k); return true; })
    .filter(c => !A.some(e => +e.data.v.ciclo === y && va(e, c)))
    .map(c => ({c, e:A.filter(e => +e.data.v.ciclo < y && va(e, c)).sort((a, b) => +b.data.v.ciclo - +a.data.v.ciclo || b.upd - a.upd)[0]}));
  const lista = N.filter(c => !alumnosActivos(c).length);
  return N.length && !lista.length && !anual.length ? null : {y, ren, N, lista, anual};
}
function htmlComienzo(){
  const D = comDatos(); if (!D) return "";
  const {y, ren, N, lista, anual} = D, va = ren.length ? cicloDe(ren[0]) : 0;
  const paso = (ok, t, s, x) => `<li${ok ? ' class="pri-ok"' : ""}><div class="pri-f"><b>${esc(t)}</b><small>${ok ? '<span class="sr-only">Hecho. </span>' : ""}${esc(s)}</small>${x || ""}</div></li>`;
  const bot = (k, id, t) => `<button type="button" class="btn btn-sm" data-com="${k}" data-cid="${esc(id)}">${esc(t)}</button>`;
  return `<section class="pri" id="pri" aria-labelledby="pri-t"><div class="pri-cab"><h2 id="pri-t">Para empezar ${y}</h2><button type="button" class="linkbtn" data-com="no">Ocultar</button></div><ol>
    ${N.length ? paso(true, `${N.length === 1 ? "Tu curso ya está" : `Tus ${N.length} cursos ya están`} en ${y}`, `El horario es el mismo de antes. Si cambió, corregilo en «Datos del curso».`)
      : paso(false, `Pasá tus cursos a ${y}`, `Se copian el horario y los criterios, con la lista vacía. Los datos de ${va} no se borran.`, `${htmlRenElegir(ren)}<div class="pri-b"><button type="button" class="btn btn-sm btn-primary" data-tdact="renovar">Preparar mis cursos de ${y}</button></div>`)}
    ${!N.length ? paso(false, "Cargá las listas", "Cuando la escuela te las pase. Se pueden pegar desde Excel o leer de una foto.")
      : lista.length ? paso(false, lista.length === 1 ? `Cargá la lista de ${lista[0].curso || "tu curso"}` : "Cargá las listas", "La podés pegar desde Excel, leer de una foto o copiar de otro curso.", `<div class="pri-b">${lista.map(c => bot("lista", c.id, c.curso || "Curso sin nombre")).join("")}</div>`)
      : paso(true, "Las listas están cargadas", "Si entra alguien nuevo, sumalo en «Datos del curso».")}
    ${!N.length ? paso(false, "Armá la planificación anual", "Podés partir de la del año pasado.")
      : anual.length ? paso(false, "Armá la planificación anual", anual.some(x => x.e) ? "La del año pasado se copia y las semanas pasan a las de este año." : "Con la materia y el año del curso, Lapacho sugiere las unidades.", `<div class="pri-b">${anual.map(({c, e}) => bot("anual", c.id, e ? `Usar la de ${e.data.v.ciclo} en ${c.curso}` : `Armar la de ${c.curso}`)).join("")}</div>`)
      : paso(true, "La planificación anual ya está", "La encontrás en «Mis planificaciones».")}
  </ol></section>`;
}
document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-com]"); if (!b) return;
  const k = b.dataset.com, c = cdatos().cursos.find(x => x.id === b.dataset.cid);
  if (k === "no"){
    prefSet("comienzoNo", new Date().getFullYear()); renderTuDia();
    toast("Se ocultaron los pasos del comienzo del año.", {label:"Deshacer", fn:() => { prefSet("comienzoNo", 0); renderTuDia(); }});
    const f = document.querySelector("#tudia button"); if (f) f.focus({preventScroll:true});
  } else if (k === "lista" && c){ if (!(await exigirPIN())) return; cdatos().sel = c.id; cguardar(); await abrirMiCurso("config"); if ($("micurso").open) cfdAbrir("lista"); }
  else if (k === "anual" && c){
    const D = comDatos(), x = D && D.anual.find(a => a.c.id === c.id); if (!x) return;
    if (x.e){ planEnCiclo(x.e, D.y, c); if (document.querySelector(".app.nav-app")) irSeccion("plan"); return; }
    $("btn-nueva").click(); setModo("anual");
    [["materia", c.materia], ["anio", c.anio], ["curso", c.curso], ["institucion", c.escuela], ["docente", c.docente], ["ciclo", c.ciclo]].forEach(([id, v]) => { if (v) lbSet(id, String(v)); });
    refresh(); save(); if (document.querySelector(".app.nav-app")) irSeccion("plan"); else irDesk("plan");
    toast(`Planificación anual ${D.y} de ${c.curso}. Revisá las unidades y completá lo que falte.`);
  }
});
/* Un curso de otro año sigue abierto a los cambios (mesas, notas de febrero), pero se avisa para no cargar ahí lo de este */
function htmlCicloViejo(c){
  const k = cicloDe(c || {}), y = new Date().getFullYear(); if (!k || k >= y || hoyIso() < cicloIni(y)) return "";
  const cl = x => norm([x.curso, x.materia, x.escuela].join("|")), n = cdatos().cursos.find(x => cicloDe(x) === y && cl(x) === cl(c));
  return `<p class="cur-viejo">Este curso es de ${k}: lo que cargues queda en ese año. <button type="button" class="linkbtn" ${n ? `data-act="cur-ir" data-cid="${esc(n.id)}">Ir al de ${y}` : `data-act="cfg-renovar">Prepararlo para ${y}`}</button></p>`;
}
/* Copiar la lista de otro curso: sirve si das dos materias al mismo grupo o si seguís con él al año siguiente */
function htmlCopiarLista(c){
  const L = cdatos().cursos.filter(x => (!c || x.id !== c.id) && alumnosActivos(x).length); if (!L.length) return "";
  return `<div class="f full"><label for="cfd-de">Copiar la lista de otro curso</label><select id="cfd-de"><option value="">Elegí el curso</option>${L.map(x => `<option value="${esc(x.id)}">${esc(nombreCurso(x))}${x.ciclo ? " " + esc(x.ciclo) : ""} (${alumnosActivos(x).length})</option>`).join("")}</select></div>`;
}
document.addEventListener("change", e => {
  if (e.target.id !== "cfd-de") return;
  const o = cdatos().cursos.find(x => x.id === e.target.value), t = $("cf-lista"); e.target.value = ""; if (!o || !t) return;
  const ya = cfgNombres(t.value), hay = new Set(ya.map(norm)), N = alumnosActivos(o).map(a => a.n).filter(n => !hay.has(norm(n)));
  t.value = [...ya, ...N].join("\n"); t.dispatchEvent(new Event("input", {bubbles:true})); cfdPintar();
  toast(N.length ? `${N.length === 1 ? "Se copió 1 nombre" : `Se copiaron ${N.length} nombres`}. Revisalos y tocá «Guardar cambios».` : "Esos nombres ya estaban en la lista.");
});
/* ---------- 4. Primer uso: tres datos y la planificación queda armada ---------- */
function primerUsoActivo(){ const n = $("example-note"); return !!(n && !n.hidden && state.example && (!navigator.webdriver || window.__LAPACHO_INICIO_REAL)); }
function marcarPrimerUso(){ const app = document.querySelector(".app"); if (app) app.classList.toggle("primer-uso", primerUsoActivo()); }
function prepararPrimerUso(){
  const N = $("example-note"), txt = N && N.querySelector(".bv-txt"), M = $("materia"), A = $("anio"); if (!txt || !M || !A || $("pu-tema")) return;
  txt.innerHTML = `<b class="bv-t" id="pu-t">Armá tu primera planificación</b>
    <p class="hint">Con tres datos, Lapacho sugiere el resto. Después lo cambiás como quieras.</p>
    <div class="pu-f" role="group" aria-labelledby="pu-t">
      <div class="pu-c"><label for="pu-materia">Espacio curricular</label><select id="pu-materia">${M.innerHTML}</select></div>
      <div class="pu-c"><label for="pu-anio">Año</label><select id="pu-anio">${A.innerHTML}</select></div>
      <div class="pu-c pu-ancho"><label for="pu-tema">Tema</label><input id="pu-tema" type="text" maxlength="120" autocomplete="off" placeholder="Ej.: Leyes de Newton"></div>
    </div>
    <p class="pu-err" id="pu-err" role="alert"></p>`;
  $("pu-materia").value = ""; $("pu-anio").value = "";
  const e = $("empezar"), d = $("dismiss-note");
  if (e) e.textContent = "Armar mi planificación";
  if (d){ d.textContent = "Ver el ejemplo terminado"; d.classList.remove("btn", "btn-sm"); d.classList.add("linkbtn"); }
  let datos = null;
  /* Antes de que la app borre el ejemplo: valida. Si falta algo, no sigue. */
  N.addEventListener("click", ev => {
    if (!ev.target.closest || !ev.target.closest("#empezar")) return;
    const m = $("pu-materia").value, a = $("pu-anio").value, t = $("pu-tema").value.trim();
    datos = null;
    const falta = !m ? ["pu-materia", "Elegí el espacio curricular."] : !a ? ["pu-anio", "Elegí el año."] : !t ? ["pu-tema", "Escribí el tema de la clase."] : null;
    if (falta){ ev.stopPropagation(); ev.preventDefault(); $("pu-err").textContent = falta[1]; $(falta[0]).focus(); return; }
    $("pu-err").textContent = ""; datos = {m, a, t};
  }, true);
  /* Después de que la app creó la planificación nueva: carga los tres datos y muestra el documento */
  N.addEventListener("click", ev => {
    if (!datos || !ev.target.closest || !ev.target.closest("#empezar")) return;
    const x = datos; datos = null;
    const poner = (id, v, evs) => { const el = $(id); if (!el) return; el.value = v; evs.forEach(n => el.dispatchEvent(new Event(n, {bubbles:true}))); };
    poner("materia", x.m, ["input", "change"]); poner("anio", x.a, ["input", "change"]); poner("tema", x.t, ["input", "change"]);
    try { scheduleSave(); } catch (err) { logSilencioso(err); }
    try { if (document.querySelector(".app.nav-app") && !window.matchMedia("(min-width:900px)").matches) setView("doc"); } catch (err) { logSilencioso(err); }
    toast("Planificación armada. Completá lo resaltado en amarillo.");
  });
  new MutationObserver(marcarPrimerUso).observe(N, {attributes:true, attributeFilter:["hidden"]});
  marcarPrimerUso();
}

function init63(){
  try { bindUso(); } catch (e) { registrarError("init63-uso", e, "aviso"); }
  try { prepararPrimerUso(); } catch (e) { registrarError("init63-primer", e, "aviso"); }
  try { if (document.querySelector('.app[data-sec="hoy"], .app[data-dsec="inicio"]')) renderTuDia(); } catch (e) { logSilencioso(e); }
}

