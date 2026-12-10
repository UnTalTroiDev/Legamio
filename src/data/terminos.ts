/**
 * Términos y Condiciones de Uso de LEGAMIO LITIGA.
 *
 * Texto copiado sin cambios del documento oficial
 * «LEGAMIO TERMINOS Y CONDICIONES v3.docx».
 */
import type { SeccionLegal } from './legal';

export const TERMINOS_VERSION = 'v3';

export const terminosIntro =
  'Los presentes Términos y Condiciones regulan el acceso, contratación y utilización de LEGAMIO LITIGA por parte de las personas naturales o jurídicas que contraten o utilicen sus funcionalidades, en adelante el USUARIO.';

export const terminos: SeccionLegal[] = [
  {
    id: 's1',
    num: '1',
    title: 'Identificación del prestador del servicio',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO LITIGA es una herramienta tecnológica desarrollada y operada por Legamio S.A.S., identificada con NIT 901.361.765-2, con domicilio en Bogotá, en adelante LEGAMIO.',
      },
    ],
  },
  {
    id: 's2',
    num: '2',
    title: 'Naturaleza y objeto de LEGAMIO LITIGA',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO LITIGA es una plataforma tecnológica especializada en el análisis documental de procesos judiciales y de sus distintas etapas, que incorpora inteligencia artificial bajo una metodología de análisis, programación y procesamiento desarrollada por LEGAMIO. No es inteligencia artificial generativa.',
      },
      {
        t: 'p',
        text: 'El servicio se presta bajo la modalidad de Software as a Service y su finalidad es proporcionar al USUARIO una herramienta que facilite la realización de análisis documentales complejos, exhaustivos y dispendiosos, permitiéndole identificar aspectos relevantes, inconsistencias, riesgos, oportunidades, alertas y otros elementos que puedan resultar de interés para el ejercicio de su actividad profesional relativa al litigio.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no presta servicios jurídicos, no ejerce la profesión de abogado, no proporciona asesoría jurídica profesional, no representa judicial o extrajudicialmente al USUARIO ni pretende sustituir el criterio, conocimiento, experiencia o responsabilidad de los profesionales del derecho.',
      },
      {
        t: 'p',
        text: 'La contratación y utilización de LEGAMIO LITIGA no genera una relación abogado-cliente, un contrato de mandato, una relación de representación judicial ni ninguna otra relación propia de la prestación de servicios jurídicos.',
      },
      {
        t: 'p',
        text: 'LEGAMIO LITIGA constituye una herramienta de apoyo al ejercicio profesional, cuya finalidad es potenciar la capacidad de análisis del abogado, sin sustituir su función esencial de interpretar el derecho, construir argumentos, adoptar decisiones y definir estrategias jurídicas.',
      },
    ],
  },
  {
    id: 's3',
    num: '3',
    title: 'Metodología de análisis y tecnología empleada',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO LITIGA no opera como una plataforma de inteligencia artificial generativa abierta o de conversación libre con modelos de propósito general.',
      },
      {
        t: 'p',
        text: 'La plataforma utiliza modelos de inteligencia artificial integrados en una arquitectura tecnológica controlada por LEGAMIO, mediante código, instrucciones de procesamiento, protocolos, estructuras de análisis y metodologías desarrolladas internamente.',
      },
      {
        t: 'p',
        text: 'Los modelos de inteligencia artificial constituyen componentes tecnológicos de dicha arquitectura y operan dentro de los parámetros definidos por LEGAMIO para cada modalidad de análisis y etapa procesal.',
      },
      {
        t: 'p',
        text: 'Los análisis no corresponden, por tanto, a la simple formulación de instrucciones libres a una herramienta de inteligencia artificial de uso general, sino a la ejecución de procedimientos de análisis documental previamente diseñados y estructurados por LEGAMIO.',
      },
      {
        t: 'p',
        text: 'La utilización de esta metodología no excluye las limitaciones inherentes a los modelos de inteligencia artificial, ni elimina la necesidad de revisión y validación profesional de sus resultados.',
      },
    ],
  },
  {
    id: 's4',
    num: '4',
    title: 'Alcance y formato de los análisis',
    blocks: [
      {
        t: 'p',
        text: 'Los análisis realizados mediante LEGAMIO LITIGA se presentan en formatos preestablecidos por LEGAMIO, diseñados de acuerdo con la naturaleza del proceso, la actuación o la etapa procesal objeto de análisis. Estos formatos incorporan los puntos, criterios, aspectos y elementos de revisión definidos en la metodología de LEGAMIO. El contenido, estructura y alcance de los reportes estarán determinados por los protocolos de análisis desarrollados por LEGAMIO.',
      },
      {
        t: 'p',
        text: 'Las alertas, observaciones y sugerencias contenidas en los reportes tienen carácter instrumental y orientador. No constituyen instrucciones profesionales vinculantes, conceptos jurídicos definitivos ni decisiones que deban ser adoptadas por el USUARIO. Siempre debe ser revisado por un abogado.',
      },
    ],
  },
  {
    id: 's5',
    num: '5',
    title: 'Documentos e información objeto de análisis',
    blocks: [
      {
        t: 'p',
        text: 'Los análisis de LEGAMIO LITIGA se realizan exclusivamente a partir de los documentos y la información suministrados por el USUARIO para la correspondiente operación de análisis, en concordancia con el corpus jurídico incorporado en la plataforma. LEGAMIO LITIGA no realiza investigaciones autónomas sobre los hechos objeto del proceso, no busca documentos adicionales, no consulta expedientes judiciales externos ni verifica de manera independiente la existencia, autenticidad, integridad o veracidad de los documentos suministrados.',
      },
      {
        t: 'p',
        text: 'Corresponde exclusivamente al USUARIO determinar cuáles documentos incorpora para la realización de cada análisis, así como verificar que estos sean completos, pertinentes, suficientes y correspondan al proceso o actuación objeto de revisión. La omisión de documentos, la incorporación de información incompleta, incorrecta o desactualizada o de mala calidad de PDF, o la existencia de errores en los documentos suministrados podrá afectar el alcance, precisión y utilidad de los resultados. El USUARIO es responsable de verificar que la información incorporada a la plataforma corresponda al objeto del análisis solicitado.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no será responsable por las deficiencias de los resultados que sean atribuibles a la insuficiencia, inexactitud, ilegibilidad o falta de integridad de la información suministrada por el USUARIO.',
      },
    ],
  },
  {
    id: 's6',
    num: '6',
    title: 'Calidad y formato de los documentos',
    blocks: [
      {
        t: 'p',
        text: 'El USUARIO deberá suministrar los documentos en formato PDF y con las condiciones de calidad, legibilidad y estructura necesarias para su adecuado procesamiento. Se recomienda utilizar documentos PDF que permitan la extracción directa de texto, en lugar de documentos escaneados como imágenes. Los documentos escaneados, deteriorados, incompletos, de baja resolución, con caracteres ilegibles o con deficiencias de digitalización podrán requerir procedimientos adicionales de reconocimiento, extracción y procesamiento de información. El USUARIO reconoce y acepta que la menor calidad de los documentos puede:',
      },
      {
        t: 'li',
        text: 'Incrementar el consumo de créditos necesarios para su procesamiento.',
      },
      {
        t: 'li',
        text: 'Aumentar los tiempos requeridos para la realización del análisis.',
      },
      {
        t: 'li',
        text: 'Afectar la precisión y calidad de los resultados.',
      },
      {
        t: 'li',
        text: 'Impedir total o parcialmente el procesamiento de determinados documentos.',
      },
      {
        t: 'p',
        text: 'El USUARIO será responsable del mayor consumo de créditos que resulte de las condiciones de calidad de los documentos suministrados, de acuerdo con las reglas de consumo informadas por LEGAMIO. Los archivos de audio y video deberán ser previamente transcritos por el USUARIO e incorporados a la plataforma en un formato documental compatible. LEGAMIO no será responsable por la fidelidad, exactitud, integridad o correspondencia de las transcripciones con los archivos originales.',
      },
    ],
  },
  {
    id: 's7',
    num: '7',
    title: 'Fundamento normativo de los análisis',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO LITIGA realiza sus análisis mediante la utilización de un corpus jurídico estructurado, integrado en la plataforma, cuyas normas son relacionadas y aplicadas mediante procedimientos de análisis lógico a los hechos, documentos y asuntos objeto de revisión. La metodología de LEGAMIO procura identificar las disposiciones normativas que puedan resultar pertinentes para el análisis correspondiente y establecer relaciones entre dichas disposiciones y la información suministrada.',
      },
      {
        t: 'p',
        text: 'Sin embargo, la aplicación del derecho no constituye una operación exclusivamente lógica o automatizada. La interpretación jurídica puede estar condicionada, entre otros factores, por la vigencia temporal de las normas, los criterios jurisprudenciales, las distintas posiciones doctrinales, las circunstancias particulares del asunto y las metodologías de interpretación jurídica. En consecuencia, corresponde al USUARIO verificar:',
      },
      {
        t: 'li',
        text: 'La vigencia y aplicabilidad de las disposiciones normativas referenciadas en cada momento.',
      },
      {
        t: 'li',
        text: 'Su ámbito temporal, territorial, material y personal de aplicación.',
      },
      {
        t: 'li',
        text: 'La existencia de modificaciones, derogatorias, condicionamientos o decisiones judiciales que puedan afectar su interpretación o aplicación.',
      },
      {
        t: 'li',
        text: 'La existencia de interpretaciones alternativas, precedentes judiciales y criterios doctrinales relevantes.',
      },
      {
        t: 'li',
        text: 'La pertinencia de las normas y argumentos respecto de las particularidades del asunto analizado.',
      },
      {
        t: 'p',
        text: 'LEGAMIO LITIGA no sustituye la investigación jurídica que deba realizar el profesional del derecho para fundamentar adecuadamente sus actuaciones, conceptos, argumentos y decisiones.',
      },
    ],
  },
  {
    id: 's8',
    num: '8',
    title: 'Principio de control humano y responsabilidad profesional',
    blocks: [
      {
        t: 'p',
        text: 'El principio rector de LEGAMIO LITIGA es la preservación del criterio jurídico, la independencia intelectual y la responsabilidad profesional del abogado. El USUARIO reconoce que la inteligencia artificial constituye una herramienta de apoyo y que la definición de la estrategia jurídica, la interpretación del derecho, la selección de argumentos y la adopción de decisiones profesionales no deben ser delegadas a un sistema automatizado. En consecuencia, el USUARIO deberá someter los resultados de los análisis a un proceso de revisión crítica, valoración, contraste, verificación y validación, de acuerdo con las circunstancias particulares de cada asunto.',
      },
      {
        t: 'p',
        text: 'Corresponde al USUARIO, bajo su propia responsabilidad:',
      },
      {
        t: 'li',
        text: 'Revisar integralmente los reportes generados por LEGAMIO LITIGA.',
      },
      {
        t: 'li',
        text: 'Verificar la exactitud de los hechos, referencias documentales, normas y demás elementos contenidos en los reportes.',
      },
      {
        t: 'li',
        text: 'Identificar eventuales errores, omisiones, inconsistencias o interpretaciones discutibles.',
      },
      {
        t: 'li',
        text: 'Evaluar la pertinencia y conveniencia de las alertas, observaciones y sugerencias formuladas.',
      },
      {
        t: 'li',
        text: 'Definir y dirigir la estrategia jurídica y procesal.',
      },
      {
        t: 'li',
        text: 'Adoptar las decisiones correspondientes al ejercicio de su actividad profesional.',
      },
      {
        t: 'li',
        text: 'Elaborar, revisar y aprobar los documentos que sean presentados ante clientes, autoridades judiciales, administrativas, arbitrales o terceros.',
      },
      {
        t: 'li',
        text: 'Verificar el cumplimiento de los términos procesales, requisitos legales y demás cargas propias de cada actuación.',
      },
      {
        t: 'li',
        text: 'Cumplir los deberes profesionales, éticos, legales y deontológicos que le resulten aplicables.',
      },
      {
        t: 'li',
        text: 'Cumplir las obligaciones de revelación o información sobre la utilización de inteligencia artificial, cuando sean exigibles.',
      },
      {
        t: 'p',
        text: 'El abogado conserva íntegramente la responsabilidad profesional derivada de los servicios jurídicos que presta, aun cuando para su ejecución utilice total o parcialmente los análisis producidos por LEGAMIO LITIGA. La utilización de LEGAMIO LITIGA no constituye una justificación para el incumplimiento de los deberes de diligencia, competencia, independencia, secreto profesional o responsabilidad que corresponden al abogado.',
      },
      {
        t: 'p',
        text: 'Cuando el USUARIO no tenga la calidad de abogado, deberá procurar la revisión de los resultados por un profesional del derecho antes de utilizarlos para adoptar decisiones que requieran conocimientos jurídicos especializados.',
      },
    ],
  },
  {
    id: 's9',
    num: '9',
    title: 'Alcance de las garantías del servicio',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO garantiza la prestación del servicio tecnológico contratado y la posibilidad de realizar los análisis correspondientes a las funcionalidades habilitadas, de conformidad con las condiciones del plan adquirido y los presentes Términos y Condiciones.',
      },
      {
        t: 'p',
        text: 'Esta garantía se refiere a la prestación del servicio tecnológico y no constituye una garantía sobre la aceptación, procedencia, conveniencia o éxito de los argumentos, interpretaciones, observaciones o sugerencias contenidos en los reportes generados. En particular, LEGAMIO no garantiza:',
      },
      {
        t: 'li',
        text: 'Que los resultados de sus análisis sean aceptados, compartidos o acogidos por autoridades judiciales, administrativas, arbitrales o por cualquier otra persona.',
      },
      {
        t: 'li',
        text: 'Que las interpretaciones jurídicas identificadas correspondan a la posición que adopte una determinada autoridad.',
      },
      {
        t: 'li',
        text: 'Que las alertas, sugerencias u observaciones formuladas comprendan la totalidad de los argumentos, riesgos, alternativas o circunstancias relevantes de un asunto.',
      },
      {
        t: 'li',
        text: 'Que los resultados se encuentren exentos de errores, omisiones o inconsistencias inherentes a las tecnologías de inteligencia artificial.',
      },
      {
        t: 'li',
        text: 'Que la utilización de la plataforma produzca un resultado favorable en un proceso judicial, administrativo, arbitral o en cualquier otra actuación.',
      },
      {
        t: 'li',
        text: 'Que los resultados sustituyan la investigación, revisión y valoración que corresponde realizar a un profesional del derecho.',
      },
      {
        t: 'p',
        text: 'El USUARIO reconoce que los resultados generados constituyen insumos de trabajo sujetos a revisión profesional y que su incorporación a una estrategia, concepto, escrito o actuación exige la validación previa del profesional responsable.',
      },
      {
        t: 'p',
        text: 'Lo anterior no excluye ni limita las obligaciones de LEGAMIO relacionadas con el funcionamiento de la plataforma, la seguridad de la información, la confidencialidad, la política de cero retención de datos y las demás garantías legales o contractuales aplicables.',
      },
    ],
  },
  {
    id: 's10',
    num: '10',
    title: 'Confidencialidad y cero retención de datos — Zero Data Retention',
    blocks: [
      {
        t: 'p',
        text: 'La confidencialidad y la protección de la información suministrada por el USUARIO constituyen principios esenciales del diseño y funcionamiento de LEGAMIO LITIGA. LEGAMIO garantiza una política de CERO RETENCIÓN DE DATOS (ZERO DATA RETENTION) respecto de los documentos, contenidos e información suministrados por el USUARIO para la realización de los análisis y de los reportes generados como resultado de estos.',
      },
      {
        t: 'p',
        text: 'En virtud de esta política, LEGAMIO se obliga a:',
      },
      {
        t: 'li',
        text: 'Procesar los documentos y la información suministrados exclusivamente para la ejecución del análisis solicitado por el USUARIO.',
      },
      {
        t: 'li',
        text: 'No conservar, almacenar, archivar ni retener los documentos, contenidos o información objeto de análisis una vez finalizada la operación de procesamiento correspondiente.',
      },
      {
        t: 'li',
        text: 'No conservar los reportes o resultados generados por LEGAMIO LITIGA una vez entregados al USUARIO y concluido su procesamiento.',
      },
      {
        t: 'li',
        text: 'No incorporar los documentos o la información del USUARIO a bases de conocimiento permanentes.',
      },
      {
        t: 'li',
        text: 'No utilizar los documentos, información, resultados o contenidos suministrados por el USUARIO para entrenar, reentrenar, ajustar o alimentar modelos de inteligencia artificial, propios o de terceros.',
      },
      {
        t: 'li',
        text: 'No utilizar dicha información para finalidades comerciales, publicitarias, estadísticas, de investigación o para el desarrollo de nuevos productos.',
      },
      {
        t: 'li',
        text: 'No comercializar, divulgar, ceder ni poner a disposición de terceros la información objeto de análisis para finalidades distintas de su procesamiento autorizado.',
      },
      {
        t: 'li',
        text: 'Exigir a los proveedores tecnológicos que intervengan en el procesamiento de la información el cumplimiento de condiciones de confidencialidad, no utilización para entrenamiento y cero retención de los contenidos procesados.',
      },
      {
        t: 'li',
        text: 'Aplicar los controles tecnológicos y organizacionales necesarios para preservar la confidencialidad de la información durante su procesamiento.',
      },
      {
        t: 'p',
        text: 'El procesamiento transitorio de los documentos y de la información, estrictamente necesario para la ejecución del servicio contratado, no constituye almacenamiento permanente ni autoriza su conservación posterior.',
      },
      {
        t: 'p',
        text: 'La política de cero retención de datos comprende los contenidos documentales y los resultados de los análisis, incluyendo las copias temporales, fragmentos de información, representaciones vectoriales y demás contenidos derivados de los documentos procesados, los cuales no deberán conservarse una vez concluida la operación.',
      },
      {
        t: 'p',
        text: 'Lo anterior se entiende sin perjuicio del cumplimiento de obligaciones legales imperativas u órdenes vinculantes de autoridad competente.',
      },
    ],
  },
  {
    id: 's11',
    num: '11',
    title: 'Conservación de los reportes y continuidad de los análisis',
    blocks: [
      {
        t: 'p',
        text: 'Como consecuencia de la política de cero retención de datos, LEGAMIO LITIGA no constituye un sistema de gestión documental, archivo electrónico, almacenamiento de expedientes ni custodia de documentos judiciales. Cada análisis constituye una operación de procesamiento independiente, cuyo resultado será entregado al USUARIO mediante el correspondiente reporte.',
      },
      {
        t: 'p',
        text: 'El USUARIO deberá descargar, almacenar y custodiar los reportes generados por LEGAMIO LITIGA y conservar los documentos que resulten necesarios para la continuidad de su trabajo. Cuando la metodología de análisis de una etapa procesal requiera los documentos o reportes correspondientes a etapas anteriores, el USUARIO deberá incorporarlos nuevamente a la plataforma.',
      },
      {
        t: 'p',
        text: 'Una vez concluida la respectiva operación de procesamiento, LEGAMIO no estará en posibilidad de recuperar, reconstruir o entregar nuevamente los documentos o reportes eliminados.',
      },
      {
        t: 'p',
        text: 'La responsabilidad por la conservación de los documentos originales, los expedientes y los reportes descargados corresponde al USUARIO.',
      },
    ],
  },
  {
    id: 's12',
    num: '12',
    title: 'Tratamiento de datos personales y secreto profesional',
    blocks: [
      {
        t: 'p',
        text: 'El USUARIO declara y garantiza que cuenta con la legitimación jurídica, las autorizaciones, facultades o fundamentos legales necesarios para incorporar a LEGAMIO LITIGA los documentos y la información objeto de análisis. El USUARIO deberá observar las disposiciones aplicables en materia de protección de datos personales, reserva legal, secreto profesional, confidencialidad y derechos de terceros.',
      },
      {
        t: 'p',
        text: 'En particular, deberá abstenerse de incorporar información cuyo procesamiento se encuentre legalmente prohibido o respecto de la cual no disponga de un fundamento jurídico suficiente para su tratamiento. LEGAMIO tratará los datos personales contenidos en los documentos exclusivamente para la ejecución del análisis solicitado, en calidad de encargado del tratamiento cuando corresponda, y de conformidad con las instrucciones legítimas del USUARIO, la legislación aplicable y la política de cero retención de datos. La utilización de LEGAMIO LITIGA no releva al abogado de sus obligaciones relacionadas con el secreto profesional y la protección de la información confiada por sus clientes.',
      },
      {
        t: 'p',
        text: 'LEGAMIO se obliga a preservar la confidencialidad de la información procesada, sin perjuicio del cumplimiento de las obligaciones legales que le resulten directamente aplicables.',
      },
      {
        t: 'p',
        text: 'La política de cero retención de datos documentales no se extiende a aquellos datos administrativos estrictamente necesarios para la creación y administración de las cuentas de usuario, la facturación, los pagos, el control de suscripciones y créditos, la seguridad de acceso, la acreditación de la aceptación contractual y el cumplimiento de obligaciones legales.',
      },
      {
        t: 'p',
        text: 'Estos datos serán tratados de conformidad con la Política de Tratamiento de Datos Personales de LEGAMIO, sin incorporar en los registros administrativos el contenido de los documentos procesados o de los reportes generados.',
      },
    ],
  },
  {
    id: 's13',
    num: '13',
    title: 'Ciberseguridad y protección de la información',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO garantiza la implementación y mantenimiento de los controles y estándares de ciberseguridad establecidos en el Anexo de Ciberseguridad — Alineación de Seguridad OWASP Top 10 para IA (LLM) 2026, el cual forma parte integral y vinculante de los presentes Términos y Condiciones.',
      },
      {
        t: 'p',
        text: 'Dicho anexo establece los controles implementados por LEGAMIO para gestionar los riesgos asociados a la utilización de modelos de inteligencia artificial, incluyendo:',
      },
      {
        t: 'li',
        text: 'Protección frente a la inyección de instrucciones maliciosas.',
      },
      {
        t: 'li',
        text: 'Prevención de la divulgación de información sensible.',
      },
      {
        t: 'li',
        text: 'Control de las funcionalidades y permisos de los modelos de inteligencia artificial.',
      },
      {
        t: 'li',
        text: 'Gestión de riesgos asociados a proveedores, componentes y dependencias tecnológicas.',
      },
      {
        t: 'li',
        text: 'Protección frente a la alteración o contaminación de los datos y modelos.',
      },
      {
        t: 'li',
        text: 'Control del consumo de recursos tecnológicos.',
      },
      {
        t: 'li',
        text: 'Mitigación de los riesgos de generación de información incorrecta.',
      },
      {
        t: 'li',
        text: 'Protección de las instrucciones, esquemas y contextos internos de procesamiento.',
      },
      {
        t: 'li',
        text: 'Seguridad de los sistemas de recuperación de información y representaciones vectoriales.',
      },
      {
        t: 'li',
        text: 'Validación y procesamiento seguro de los resultados generados.',
      },
      {
        t: 'p',
        text: 'LEGAMIO se compromete a mantener y actualizar los controles de seguridad, realizar pruebas periódicas de seguridad, evaluar las vulnerabilidades identificadas y adoptar las medidas de remediación correspondientes, de conformidad con los compromisos establecidos en el Anexo de Ciberseguridad.',
      },
      {
        t: 'p',
        text: 'LEGAMIO informará al USUARIO, sin dilaciones injustificadas, sobre los incidentes de seguridad que afecten materialmente la confidencialidad, integridad o disponibilidad de su información, y efectuará las comunicaciones a las autoridades competentes cuando legalmente corresponda.',
      },
      {
        t: 'p',
        text: 'El USUARIO reconoce que la ciberseguridad constituye un proceso continuo de prevención, control y mitigación de riesgos, y que ningún sistema tecnológico puede garantizar una invulnerabilidad absoluta frente a todas las amenazas existentes o futuras.',
      },
      {
        t: 'p',
        text: 'El reconocimiento de la existencia de riesgos residuales no exonera a LEGAMIO del cumplimiento de los controles de seguridad asumidos contractualmente ni de las obligaciones legales que le resulten aplicables.',
      },
    ],
  },
  {
    id: 's14',
    num: '14',
    title: 'Suscripción, precio y acceso al servicio',
    blocks: [
      {
        t: 'p',
        text: 'El acceso a las funcionalidades de LEGAMIO LITIGA requiere la contratación y pago anticipado de una suscripción mensual, en cualquiera de los planes disponibles.',
      },
      {
        t: 'p',
        text: 'Cada suscripción mensual comprenderá:',
      },
      {
        t: 'li',
        text: 'El acceso a las funcionalidades habilitadas en el plan contratado.',
      },
      {
        t: 'li',
        text: 'Una asignación de créditos para la realización de análisis.',
      },
      {
        t: 'li',
        text: 'Un período mensual de utilización de los servicios y créditos contratados.',
      },
      {
        t: 'li',
        text: 'Las demás funcionalidades y condiciones expresamente informadas al momento de la contratación.',
      },
      {
        t: 'p',
        text: 'El precio de la suscripción, los impuestos aplicables, el número de créditos incluidos y el período de vigencia serán informados al USUARIO previamente a la contratación. El acceso a las funcionalidades contratadas se habilitará una vez confirmado el pago correspondiente. Los créditos constituyen unidades de consumo interno de los servicios tecnológicos de LEGAMIO y no representan depósitos de dinero, instrumentos financieros ni medios de pago de aceptación general.',
      },
    ],
  },
  {
    id: 's15',
    num: '15',
    title: 'Consumo de créditos',
    blocks: [
      {
        t: 'p',
        text: 'Los créditos incluidos en la suscripción se consumirán a medida que el USUARIO utilice las funcionalidades de LEGAMIO LITIGA, de acuerdo con el consumo correspondientes a cada tipo de análisis.',
      },
      {
        t: 'p',
        text: 'El número de créditos requerido podrá variar en función de:',
      },
      {
        t: 'li',
        text: 'La extensión y cantidad de los documentos incorporados.',
      },
      {
        t: 'li',
        text: 'La calidad y legibilidad de los archivos.',
      },
      {
        t: 'li',
        text: 'La complejidad y naturaleza del análisis solicitado.',
      },
      {
        t: 'li',
        text: 'La cantidad de información que deba ser extraída y procesada.',
      },
      {
        t: 'li',
        text: 'Los procedimientos adicionales de reconocimiento, digitalización o procesamiento que resulten necesarios.',
      },
      {
        t: 'li',
        text: 'Fallas en el internet o interrupción del análisis que implique que se deba iniciar de nuevo.',
      },
      {
        t: 'li',
        text: 'Las demás variables técnicas que incidan en la utilización de los recursos tecnológicos de la plataforma. LEGAMIO informará al USUARIO las reglas aplicables al consumo de créditos y, cuando técnicamente sea posible, una estimación del consumo requerido para la operación solicitada.',
      },
      {
        t: 'p',
        text: 'El consumo efectivo de créditos podrá diferir de la estimación inicial cuando las características de los documentos o las necesidades de procesamiento así lo determinen. Cuando un análisis no pueda ser completado por una falla tecnológica atribuible a LEGAMIO, los créditos correspondientes a la operación fallida serán restituidos o se adoptará una medida equivalente que permita al USUARIO recibir el servicio contratado.',
      },
    ],
  },
  {
    id: 's16',
    num: '16',
    title: 'Vigencia, vencimiento y renovación de los créditos',
    blocks: [
      {
        t: 'p',
        text: 'Los créditos asignados con cada suscripción mensual tendrán una vigencia limitada al período de servicios contratado. Una vez vencido dicho período, los créditos no utilizados expirarán automáticamente, sin que puedan acumularse, trasladarse o adicionarse a los créditos correspondientes a períodos posteriores.',
      },
      {
        t: 'p',
        text: 'El USUARIO reconoce y acepta que la suscripción le confiere el derecho a utilizar las funcionalidades y los créditos durante el período contratado, y no un derecho a la utilización indefinida de los créditos adquiridos. El vencimiento de los créditos no utilizados por causas atribuibles al USUARIO no dará lugar a su devolución, compensación o reembolso, sin perjuicio de los derechos que le correspondan conforme a la legislación aplicable.',
      },
      {
        t: 'p',
        text: 'El USUARIO podrá renovar su suscripción en cualquier momento, incluso antes del vencimiento del período contratado o cuando haya agotado la totalidad de los créditos disponibles.',
      },
      {
        t: 'p',
        text: 'La fecha de activación de la renovación, la vigencia de los nuevos créditos y los efectos sobre los créditos aún disponibles serán informados previamente a la confirmación de la operación.',
      },
      {
        t: 'p',
        text: 'La renovación estará sujeta al pago de la tarifa correspondiente vigente al momento de la renovación. No se efectuarán cobros por renovaciones automáticas sin la autorización previa y expresa del USUARIO.',
      },
    ],
  },
  {
    id: 's17',
    num: '17',
    title: 'Obligaciones del usuario',
    blocks: [
      {
        t: 'p',
        text: 'Además de las demás obligaciones establecidas en los presentes Términos y Condiciones, el USUARIO se obliga a:',
      },
      {
        t: 'li',
        text: 'Utilizar LEGAMIO LITIGA para finalidades legítimas y de conformidad con la legislación aplicable.',
      },
      {
        t: 'li',
        text: 'Pagar oportunamente los servicios contratados.',
      },
      {
        t: 'li',
        text: 'Suministrar documentos e información adecuados para la realización de los análisis.',
      },
      {
        t: 'li',
        text: 'Verificar y validar con profesionales del derecho los resultados antes de utilizarlos.',
      },
      {
        t: 'li',
        text: 'Mantener la confidencialidad y seguridad de sus credenciales de acceso.',
      },
      {
        t: 'li',
        text: 'Abstenerse de utilizar la plataforma para actividades ilícitas, fraudulentas o que vulneren derechos de terceros.',
      },
      {
        t: 'li',
        text: 'Abstenerse de introducir códigos maliciosos, instrucciones destinadas a comprometer la seguridad de la plataforma o contenidos que tengan por finalidad alterar sus mecanismos de procesamiento.',
      },
      {
        t: 'li',
        text: 'Abstenerse de eludir los controles de acceso, los mecanismos de consumo de créditos o las restricciones propias del plan contratado.',
      },
      {
        t: 'li',
        text: 'Abstenerse de realizar actividades de ingeniería inversa, extracción no autorizada de código, instrucciones internas, protocolos o metodologías, salvo en los casos expresamente permitidos por la ley.',
      },
      {
        t: 'li',
        text: 'Informar a LEGAMIO sobre las fallas, vulnerabilidades o incidentes de seguridad de los que tenga conocimiento.',
      },
      {
        t: 'li',
        text: 'Descargar y conservar los documentos y reportes que requiera para el desarrollo de su actividad.',
      },
      {
        t: 'li',
        text: 'Garantizar a Legamio que tiene el derecho y la autorización para procesar toda la información contenida en los documentos que suba a la plataforma y que cuenta con el consentimiento de titulares, clientes o interesados para el efecto.',
      },
    ],
  },
  {
    id: 's18',
    num: '18',
    title: 'Propiedad intelectual',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO conserva la titularidad de los derechos de propiedad intelectual que le correspondan sobre la plataforma LEGAMIO LITIGA, su código fuente, arquitectura tecnológica, protocolos, metodologías de análisis, instrucciones de procesamiento, estructuras, matrices, formatos, diseños y demás elementos propios de la herramienta.',
      },
      {
        t: 'p',
        text: 'La contratación de los servicios confiere al USUARIO un derecho limitado, temporal, no exclusivo e intransferible de acceso y utilización de la plataforma, conforme a las condiciones del plan contratado. La utilización de LEGAMIO LITIGA no implica la transferencia a LEGAMIO de derechos de propiedad intelectual sobre los documentos o la información suministrados por el USUARIO.',
      },
      {
        t: 'p',
        text: 'El USUARIO autoriza exclusivamente el procesamiento transitorio de dichos documentos e información para la realización del análisis contratado. El USUARIO podrá utilizar, reproducir, adaptar e incorporar los resultados de los análisis a sus documentos de trabajo, conceptos, escritos, actuaciones y demás actividades profesionales, sin que ello implique la adquisición de derechos sobre la tecnología, los formatos o las metodologías subyacentes de LEGAMIO.',
      },
      {
        t: 'p',
        text: 'El USUARIO podrá compartir los reportes con sus clientes, colaboradores, autoridades o terceros vinculados al asunto objeto del análisis, bajo su responsabilidad y con observancia de las obligaciones de confidencialidad aplicables.',
      },
    ],
  },
  {
    id: 's19',
    num: '19',
    title: 'Disponibilidad y funcionamiento de la plataforma',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO adoptará las medidas técnicas y operativas razonables para asegurar la disponibilidad y adecuado funcionamiento de LEGAMIO LITIGA.',
      },
      {
        t: 'p',
        text: 'La plataforma podrá experimentar interrupciones temporales derivadas de actividades de mantenimiento, actualización, incidentes tecnológicos, fallas de conectividad, indisponibilidad de proveedores tecnológicos, eventos de fuerza mayor u otras circunstancias que afecten su funcionamiento. LEGAMIO procurará informar previamente al USUARIO sobre las interrupciones programadas y adoptar las medidas necesarias para restablecer el servicio cuando se presenten interrupciones no programadas, como obligación de medios para mantener la plataforma accesible y operativa.',
      },
      {
        t: 'p',
        text: 'Cuando las fallas o interrupciones sean atribuibles a LEGAMIO y afecten materialmente la utilización del servicio contratado, se adoptarán las medidas de restablecimiento, compensación o restitución que resulten procedentes de conformidad con las condiciones contractuales y legales aplicables. En ningún caso LEGAMIO responderá más allá del valor de la suscripción pagada por el usuario.',
      },
      {
        t: 'p',
        text: 'LEGAMIO LITIGA no constituye un sistema de control de términos judiciales ni reemplaza los mecanismos de gestión y seguimiento de actuaciones procesales del USUARIO.',
      },
      {
        t: 'p',
        text: 'Corresponde al USUARIO adoptar las previsiones necesarias para evitar que una eventual indisponibilidad tecnológica afecte el cumplimiento oportuno de sus obligaciones profesionales y procesales.',
      },
    ],
  },
  {
    id: 's20',
    num: '20',
    title: 'Delimitación de responsabilidades',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO será responsable por el cumplimiento de las obligaciones que le corresponden como proveedor del servicio tecnológico contratado, en particular aquellas relacionadas con la prestación del servicio, el funcionamiento de la plataforma, la confidencialidad, la protección de datos personales, la ciberseguridad y la política de cero retención de datos.',
      },
      {
        t: 'p',
        text: 'El USUARIO será responsable por las decisiones profesionales, actuaciones, estrategias, interpretaciones, escritos, conceptos y demás servicios jurídicos que adopte, ejecute o preste utilizando los resultados de LEGAMIO LITIGA.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no asumirá responsabilidad por:',
      },
      {
        t: 'li',
        text: 'Las consecuencias derivadas de la utilización de los reportes sin la debida revisión y validación profesional.',
      },
      {
        t: 'li',
        text: 'Las decisiones jurídicas, procesales, comerciales o profesionales adoptadas por el USUARIO.',
      },
      {
        t: 'li',
        text: 'La aceptación o rechazo de argumentos por parte de autoridades o terceros.',
      },
      {
        t: 'li',
        text: 'Los resultados adversos de procesos judiciales, administrativos, arbitrales o de cualquier otra actuación, cuando no sean imputables al incumplimiento de obligaciones propias de LEGAMIO.',
      },
      {
        t: 'li',
        text: 'Los errores derivados de documentos incompletos, incorrectos, ilegibles o insuficientes suministrados por el USUARIO.',
      },
      {
        t: 'li',
        text: 'La pérdida de documentos o reportes que el USUARIO haya omitido descargar o conservar, siempre que LEGAMIO haya cumplido adecuadamente sus obligaciones de entrega.',
      },
      {
        t: 'li',
        text: 'Las infracciones legales o profesionales cometidas por el USUARIO en la utilización de la plataforma.',
      },
      {
        t: 'li',
        text: 'El incumplimiento de términos o cargas procesales cuya gestión corresponda al USUARIO.',
      },
      {
        t: 'li',
        text: 'Interrupciones o suspensiones del servicio por causas fuera de su control como interrupciones de conectividad, incidentes tecnológicos, ataques de terceros o similares.',
      },
      {
        t: 'p',
        text: 'La presente delimitación de responsabilidades no constituye una exoneración general de responsabilidad de LEGAMIO ni excluye la responsabilidad que legalmente le corresponda por sus propios actos, omisiones o incumplimientos.',
      },
      {
        t: 'p',
        text: 'Ninguna disposición de estos Términos y Condiciones podrá interpretarse como una condonación anticipada del dolo o de la culpa grave, ni como una renuncia a derechos legalmente irrenunciables.',
      },
    ],
  },
  {
    id: 's21',
    num: '21',
    title: 'Suspensión y terminación del servicio',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO podrá suspender o restringir el acceso del USUARIO a la plataforma en los siguientes eventos:',
      },
      {
        t: 'li',
        text: 'Vencimiento de la suscripción contratada.',
      },
      {
        t: 'li',
        text: 'Agotamiento de los créditos disponibles, respecto de las funcionalidades que requieran su consumo.',
      },
      {
        t: 'li',
        text: 'Falta de pago de los servicios contratados.',
      },
      {
        t: 'li',
        text: 'Utilización ilícita, fraudulenta o no autorizada de la plataforma.',
      },
      {
        t: 'li',
        text: 'Incumplimiento grave de los presentes Términos y Condiciones.',
      },
      {
        t: 'li',
        text: 'Existencia de riesgos de seguridad que hagan necesaria la restricción temporal del acceso.',
      },
      {
        t: 'p',
        text: 'LEGAMIO informará al USUARIO las razones de la suspensión y, cuando corresponda, las condiciones para el restablecimiento del servicio.',
      },
      {
        t: 'p',
        text: 'Cuando exista un riesgo inminente para la seguridad de la plataforma, la información o los derechos de terceros, LEGAMIO podrá adoptar medidas inmediatas de protección e informar posteriormente al USUARIO.',
      },
      {
        t: 'p',
        text: 'El USUARIO podrá abstenerse de renovar su suscripción o solicitar la terminación del servicio, sin perjuicio de las obligaciones causadas y los derechos reconocidos por la legislación aplicable. En ningún caso habrá reembolso de lo pagado en estos casos.',
      },
      {
        t: 'p',
        text: 'La terminación de la relación contractual no afectará las obligaciones de confidencialidad, protección de datos personales, cero retención de información y propiedad intelectual que deban subsistir.',
      },
    ],
  },
  {
    id: 's22',
    num: '22',
    title: 'Modificación de los términos y condiciones',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO podrá actualizar los presentes Términos y Condiciones, sus funcionalidades, protocolos de análisis y condiciones comerciales, con el propósito de incorporar mejoras tecnológicas, nuevas funcionalidades, medidas de seguridad, modificaciones normativas o ajustes operativos.',
      },
      {
        t: 'p',
        text: 'Las modificaciones sustanciales serán informadas al USUARIO antes de su entrada en vigor.',
      },
      {
        t: 'p',
        text: 'Las modificaciones de precios, asignación de créditos o condiciones comerciales no afectarán retroactivamente las condiciones de las suscripciones previamente adquiridas.',
      },
      {
        t: 'p',
        text: 'Las modificaciones que impliquen nuevas obligaciones sustanciales para el USUARIO o cambios materiales en las condiciones contratadas estarán sujetas a su aceptación cuando legalmente corresponda, pero como norma general solo aplicarán con la renovación del usuario con la que se presume que acepta los términos y condiciones vigentes.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no podrá utilizar esta facultad de modificación para reducir unilateralmente los compromisos de confidencialidad, ciberseguridad y cero retención de datos aplicables a la información ya suministrada por el USUARIO.',
      },
    ],
  },
  {
    id: 's23',
    num: '23',
    title: 'Documentos integrantes de la relación contractual',
    blocks: [
      {
        t: 'p',
        text: 'Forman parte integral de la relación contractual entre LEGAMIO y el USUARIO:',
      },
      {
        t: 'li',
        text: 'Los presentes Términos y Condiciones de Uso de LEGAMIO LITIGA.',
      },
      {
        t: 'li',
        text: 'El Anexo de Ciberseguridad — Alineación de Seguridad OWASP Top 10 para IA (LLM) 2026, en la versión aplicable a la contratación.',
      },
      {
        t: 'li',
        text: 'La Política de Tratamiento de Datos Personales de LEGAMIO.',
      },
      {
        t: 'li',
        text: 'Las condiciones particulares del plan o suscripción contratados, si las hubiere.',
      },
      {
        t: 'li',
        text: 'Las condiciones y reglas de asignación, consumo, vigencia y renovación de créditos informadas al USUARIO.',
      },
      {
        t: 'p',
        text: 'Estos documentos deberán encontrarse disponibles para consulta del USUARIO previamente a la contratación y durante la vigencia de la relación contractual.',
      },
    ],
  },
  {
    id: 's24',
    num: '24',
    title: 'Legislación aplicable y solución de controversias',
    blocks: [
      {
        t: 'p',
        text: 'Los presentes Términos y Condiciones se regirán por las leyes de la República de Colombia.',
      },
      {
        t: 'p',
        text: 'Las controversias que surjan con ocasión de la interpretación, ejecución, cumplimiento o terminación de la relación contractual serán sometidas inicialmente a un procedimiento de arreglo directo entre las partes.',
      },
      {
        t: 'p',
        text: 'De no alcanzarse un acuerdo, las partes podrán acudir ante las autoridades judiciales o administrativas competentes, sin perjuicio de los mecanismos alternativos de solución de controversias que acuerden. Ninguna disposición de estos Términos y Condiciones podrá interpretarse como una restricción al ejercicio de los derechos, acciones o mecanismos de protección reconocidos imperativamente por la legislación aplicable.',
      },
    ],
  },
  {
    id: 's25',
    num: '25',
    title: 'Canales de atención y comunicaciones',
    blocks: [
      {
        t: 'p',
        text: 'El USUARIO podrá presentar solicitudes, consultas, peticiones, quejas, reclamos o reportes de incidentes a través de los siguientes canales:',
      },
      {
        t: 'kv',
        lead: 'Razón social',
        text: 'LEGAMIO S.A.S.',
      },
      {
        t: 'kv',
        lead: 'Correo electrónico de atención al usuario',
        text: 'info@legamio.com',
      },
      {
        t: 'kv',
        lead: 'Correo electrónico para asuntos de protección de datos personales',
        text: 'info@legamio.com',
      },
      {
        t: 'kv',
        lead: 'Canal de reporte de incidentes de seguridad',
        text: 'info@legamio.com',
      },
      {
        t: 'kv',
        lead: 'Página web',
        text: 'Legamio.com.',
      },
      {
        t: 'p',
        text: 'LEGAMIO atenderá las solicitudes del USUARIO dentro de los términos establecidos por la legislación aplicable.',
      },
    ],
  },
  {
    id: 's26',
    num: '26',
    title: 'Aceptación de los términos y condiciones',
    blocks: [
      {
        t: 'p',
        text: 'El acceso a las funcionalidades contratadas y la utilización de LEGAMIO LITIGA estarán precedidos de la aceptación expresa, libre e informada de los presentes Términos y Condiciones, mediante los mecanismos electrónicos dispuestos por LEGAMIO.',
      },
      {
        t: 'p',
        text: 'Mediante dicha aceptación, el USUARIO declara:',
      },
      {
        t: 'li',
        text: 'Que ha leído, comprendido y aceptado los presentes Términos y Condiciones.',
      },
      {
        t: 'li',
        text: 'Que conoce la naturaleza tecnológica de LEGAMIO LITIGA y comprende que no constituye un servicio de abogado ni de asesoría jurídica profesional.',
      },
      {
        t: 'li',
        text: 'Que comprende que los resultados de los análisis requieren revisión, verificación y validación profesional.',
      },
      {
        t: 'li',
        text: 'Que reconoce que conserva la responsabilidad por sus decisiones, actuaciones y servicios profesionales.',
      },
      {
        t: 'li',
        text: 'Que conoce y acepta las condiciones de contratación, consumo, vigencia y vencimiento de los créditos adquiridos.',
      },
      {
        t: 'li',
        text: 'Que conoce y acepta el Anexo de Ciberseguridad, como parte integral de los presentes Términos y Condiciones.',
      },
      {
        t: 'li',
        text: 'Que conoce la Política de Tratamiento de Datos Personales de LEGAMIO y autoriza los tratamientos que requieran su consentimiento, conforme a las finalidades informadas y a la legislación aplicable.',
      },
      {
        t: 'li',
        text: 'Que comprende las implicaciones de la política de cero retención de datos y su responsabilidad de descargar y conservar los reportes generados.',
      },
      {
        t: 'p',
        text: 'La utilización posterior de LEGAMIO LITIGA estará sometida a los Términos y Condiciones válidamente aceptados por el USUARIO.',
      },
      {
        t: 'p',
        text: 'La aceptación electrónica tendrá plena validez jurídica de conformidad con las disposiciones aplicables a los mensajes de datos y a la contratación por medios electrónicos.',
      },
    ],
  },
];
