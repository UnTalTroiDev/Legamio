/**
 * Política de Tratamiento y Protección de Datos Personales de LEGAMIO.
 *
 * Texto copiado sin cambios del documento oficial
 * «POLITICA PROTECCION Y TRATAMIENTO DATOS PERSONALES LEGAMIO.docx».
 * Si el documento cambia, actualiza aquí el texto y POLITICA_DATOS_VIGENCIA.
 */
import type { SeccionLegal } from './legal';

export const POLITICA_DATOS_VIGENCIA = '1 de diciembre de 2026';

export const politicaDatos: SeccionLegal[] = [
  {
    id: 's1',
    num: '1',
    title: 'Objeto y alcance',
    blocks: [
      {
        t: 'p',
        text: 'La presente Política de Tratamiento y Protección de Datos Personales establece los principios, finalidades, condiciones, procedimientos y medidas bajo los cuales LEGAMIO realiza el tratamiento de datos personales en desarrollo de sus actividades y en la prestación de sus servicios tecnológicos.',
      },
      {
        t: 'p',
        text: 'LEGAMIO es una plataforma tecnológica de análisis documental basada en inteligencia artificial, que opera mediante metodologías, procedimientos y código desarrollado por LEGAMIO, orientados a facilitar la realización de análisis complejos de documentos e información.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no presta servicios jurídicos, no sustituye el criterio profesional del abogado y no tiene como objeto la explotación comercial de los datos personales a los que tenga acceso con ocasión de la prestación de sus servicios.',
      },
      {
        t: 'p',
        text: 'El tratamiento de datos personales por parte de LEGAMIO se limita estrictamente a aquellos tratamientos que resulten necesarios para el cumplimiento de las obligaciones derivadas de los servicios contratados y de las obligaciones legales, tributarias y contables que le sean aplicables.',
      },
    ],
  },
  {
    id: 's2',
    num: '2',
    title: 'Identificación del responsable del tratamiento',
    blocks: [
      {
        t: 'kv',
        lead: 'Razón social',
        text: 'LEGAMIO S.A.S.',
      },
      {
        t: 'kv',
        lead: 'Nombre comercial',
        text: 'LEGAMIO.',
      },
      {
        t: 'kv',
        lead: 'NIT',
        text: '901.361.765-2',
      },
      {
        t: 'kv',
        lead: 'Domicilio',
        text: 'Bogotá',
      },
      {
        t: 'kv',
        lead: 'Dirección física',
        text: 'Carrera 15 No. 93-75 Of. 502. Bogotá',
      },
      {
        t: 'kv',
        lead: 'Correo electrónico para protección de datos personales',
        text: 'info@legamio.com',
      },
      {
        t: 'kv',
        lead: 'Página web',
        text: 'Legamio.com.',
      },
      {
        t: 'p',
        text: 'LEGAMIO actuará como responsable o encargado del tratamiento de datos personales, según la naturaleza de la información y las circunstancias en las cuales se realice su tratamiento.',
      },
    ],
  },
  {
    id: 's3',
    num: '3',
    title: 'Marco normativo',
    blocks: [
      {
        t: 'p',
        text: 'La presente política se fundamenta en las siguientes disposiciones:',
      },
      {
        t: 'li',
        text: 'Artículo 15 de la Constitución Política de Colombia.',
      },
      {
        t: 'li',
        text: 'Ley Estatutaria 1581 de 2012.',
      },
      {
        t: 'li',
        text: 'Decreto Único Reglamentario 1074 de 2015, en las disposiciones relativas a la protección de datos personales.',
      },
      {
        t: 'li',
        text: 'Circular Externa 002 del 21 de agosto de 2024 de la Superintendencia de Industria y Comercio, relativa al tratamiento de datos personales en sistemas de inteligencia artificial.',
      },
      {
        t: 'li',
        text: 'Las demás normas que modifiquen, adicionen, reglamenten o sustituyan las anteriores.',
      },
    ],
  },
  {
    id: 's4',
    num: '4',
    title: 'Principios rectores del tratamiento',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO dará aplicación a los principios de legalidad, finalidad, libertad, veracidad o calidad, transparencia, acceso y circulación restringida, seguridad y confidencialidad establecidos en la legislación colombiana.',
      },
      {
        t: 'p',
        text: 'Adicionalmente, LEGAMIO adopta como principios rectores de su operación tecnológica los siguientes:',
      },
      {
        t: 'p',
        lead: '4.1. Minimización de datos.',
        text: 'Únicamente se recolectarán y tratarán los datos personales estrictamente necesarios para el cumplimiento de las finalidades previstas en esta política.',
      },
      {
        t: 'p',
        lead: '4.2. Limitación de la finalidad.',
        text: 'Los datos personales no serán utilizados para finalidades diferentes de aquellas que justificaron su recolección o procesamiento.',
      },
      {
        t: 'p',
        lead: '4.3. Cero retención de información documental.',
        text: 'Los documentos e información suministrados por los usuarios para la realización de los análisis, así como los resultados de estos, no serán conservados por LEGAMIO una vez concluido su procesamiento.',
      },
      {
        t: 'p',
        lead: '4.4. Prohibición de entrenamiento de modelos.',
        text: 'Ningún dato personal suministrado por los usuarios será utilizado para entrenar, alimentar, ajustar o perfeccionar modelos de inteligencia artificial.',
      },
      {
        t: 'p',
        lead: '4.5. Privacidad desde el diseño y por defecto.',
        text: 'La protección de los datos personales constituye un elemento esencial del diseño, desarrollo, implementación y operación de los servicios tecnológicos de LEGAMIO.',
      },
      {
        t: 'p',
        lead: '4.6. Responsabilidad demostrada.',
        text: 'LEGAMIO adoptará medidas apropiadas y efectivas que le permitan acreditar el cumplimiento de sus obligaciones en materia de protección de datos personales.',
      },
    ],
  },
  {
    id: 's5',
    num: '5',
    title: 'Categorías de datos personales objeto de tratamiento',
    blocks: [
      {
        t: 'p',
        text: 'Para efectos de la presente política, LEGAMIO distingue dos categorías de información:',
      },
      {
        t: 'h3',
        text: '5.1. Datos personales asociados a la relación contractual y administrativa',
      },
      {
        t: 'p',
        text: 'Corresponden exclusivamente a los datos necesarios para establecer, ejecutar, administrar y finalizar la relación contractual con los usuarios, entre los cuales podrán encontrarse:',
      },
      {
        t: 'li',
        text: 'Nombres y apellidos.',
      },
      {
        t: 'li',
        text: 'Número y tipo de documento de identificación.',
      },
      {
        t: 'li',
        text: 'Datos de identificación tributaria.',
      },
      {
        t: 'li',
        text: 'Dirección física y electrónica.',
      },
      {
        t: 'li',
        text: 'Número telefónico.',
      },
      {
        t: 'li',
        text: 'Información profesional o empresarial, cuando resulte necesaria para la contratación.',
      },
      {
        t: 'li',
        text: 'Información relacionada con la contratación, facturación, pagos y adquisición y utilización de créditos o suscripciones.',
      },
      {
        t: 'li',
        text: 'Registros de aceptación de los términos y condiciones, autorizaciones de tratamiento de datos personales y demás soportes contractuales.',
      },
      {
        t: 'li',
        text: 'Datos técnicos indispensables para la autenticación, seguridad, control de acceso y correcto funcionamiento del servicio, siempre que no incorporen el contenido de los documentos analizados ni de sus resultados.',
      },
      {
        t: 'p',
        text: 'LEGAMIO limitará la recolección de estos datos a aquellos que sean efectivamente necesarios para las finalidades establecidas en esta política.',
      },
      {
        t: 'h3',
        text: '5.2. Datos personales contenidos en documentos objeto de análisis',
      },
      {
        t: 'p',
        text: 'Comprenden los datos personales de los usuarios o de terceros que se encuentren incorporados en los documentos, expedientes judiciales, actuaciones administrativas, contratos, escritos, anexos, pruebas y demás información suministrada por los usuarios para su procesamiento.',
      },
      {
        t: 'p',
        text: 'Estos datos serán tratados exclusivamente durante la ejecución del análisis solicitado y estarán sometidos al principio de CERO RETENCIÓN DE DATOS.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no incorporará estos datos a sus bases de datos administrativas, comerciales, operativas o de clientes.',
      },
    ],
  },
  {
    id: 's6',
    num: '6',
    title: 'Finalidades exclusivas del tratamiento',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO realizará el tratamiento de datos personales exclusivamente para las siguientes finalidades:',
      },
      {
        t: 'h3',
        text: '6.1. Cumplimiento de las obligaciones contractuales',
      },
      {
        t: 'li',
        text: 'Identificar al usuario y gestionar la creación y administración de su cuenta.',
      },
      {
        t: 'li',
        text: 'Formalizar, ejecutar y administrar la relación contractual.',
      },
      {
        t: 'li',
        text: 'Permitir el acceso y utilización de los servicios contratados.',
      },
      {
        t: 'li',
        text: 'Procesar los documentos suministrados y generar los análisis y reportes solicitados.',
      },
      {
        t: 'li',
        text: 'Administrar los créditos, suscripciones, pagos y demás condiciones económicas del servicio.',
      },
      {
        t: 'li',
        text: 'Atender solicitudes, consultas, peticiones, quejas y reclamaciones relacionadas con el servicio contratado.',
      },
      {
        t: 'li',
        text: 'Remitir comunicaciones estrictamente relacionadas con la prestación del servicio, su funcionamiento, modificaciones contractuales, facturación o seguridad.',
      },
      {
        t: 'li',
        text: 'Implementar los controles de seguridad y autenticación indispensables para proteger la información y garantizar la prestación del servicio.',
      },
      {
        t: 'li',
        text: 'Acreditar el cumplimiento de las obligaciones contractuales y atender las controversias derivadas de su ejecución.',
      },
      {
        t: 'h3',
        text: '6.2. Cumplimiento de obligaciones legales, tributarias y contables',
      },
      {
        t: 'li',
        text: 'Expedir facturas electrónicas y demás documentos exigidos por la legislación aplicable.',
      },
      {
        t: 'li',
        text: 'Llevar los registros contables y soportes de las operaciones realizadas.',
      },
      {
        t: 'li',
        text: 'Cumplir las obligaciones tributarias, incluyendo el suministro de información a las autoridades competentes.',
      },
      {
        t: 'li',
        text: 'Conservar los documentos y soportes cuya conservación sea legalmente obligatoria.',
      },
      {
        t: 'li',
        text: 'Atender requerimientos legítimos de autoridades administrativas, judiciales y de control.',
      },
      {
        t: 'li',
        text: 'Cumplir las obligaciones legales en materia de protección de datos personales, seguridad de la información y demás disposiciones aplicables a LEGAMIO.',
      },
      {
        t: 'p',
        text: 'Las finalidades anteriormente enunciadas son taxativas. LEGAMIO no realizará tratamientos adicionales incompatibles con ellas.',
      },
    ],
  },
  {
    id: 's7',
    num: '7',
    title: 'Tratamientos expresamente prohibidos',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO no utilizará los datos personales de los usuarios ni aquellos contenidos en los documentos objeto de análisis para:',
      },
      {
        t: 'li',
        text: 'Publicidad, mercadeo, promoción comercial o prospección de clientes.',
      },
      {
        t: 'li',
        text: 'Elaboración de perfiles comerciales, profesionales, conductuales o de consumo.',
      },
      {
        t: 'li',
        text: 'Venta, comercialización, licenciamiento, cesión o explotación económica de datos personales.',
      },
      {
        t: 'li',
        text: 'Entrenamiento, reentrenamiento, ajuste, evaluación o perfeccionamiento de modelos de inteligencia artificial, propios o de terceros.',
      },
      {
        t: 'li',
        text: 'Elaboración de bases de conocimiento, repositorios documentales o bancos de información.',
      },
      {
        t: 'li',
        text: 'Estudios estadísticos, investigaciones, benchmarking o desarrollo de productos y servicios a partir de la información suministrada por los usuarios.',
      },
      {
        t: 'li',
        text: 'Enriquecimiento de bases de datos propias o de terceros.',
      },
      {
        t: 'li',
        text: 'Generación de información comercial a partir de los documentos, contenidos, consultas o resultados de los análisis realizados.',
      },
      {
        t: 'li',
        text: 'Cualquier finalidad distinta del cumplimiento de las obligaciones contractuales y legales expresamente previstas en esta política.',
      },
      {
        t: 'p',
        text: 'Estas prohibiciones se extienden a los fragmentos, extractos, resúmenes, representaciones vectoriales, metadatos derivados del contenido y demás información obtenida como resultado del procesamiento de los documentos, incluso cuando se encuentre anonimizada o seudonimizada.',
      },
    ],
  },
  {
    id: 's8',
    num: '8',
    title: 'Política de cero retención de datos — Zero Data Retention',
    blocks: [
      {
        t: 'p',
        text: 'El principio de CERO RETENCIÓN DE DATOS constituye un compromiso esencial de LEGAMIO frente a sus usuarios.',
      },
      {
        t: 'p',
        text: 'Los documentos e información suministrados para la realización de los análisis serán procesados únicamente durante el tiempo estrictamente necesario para la ejecución del servicio solicitado.',
      },
      {
        t: 'p',
        text: 'Una vez concluido el procesamiento, LEGAMIO eliminará la información utilizada y generada durante este, de manera que no permanezca almacenada en sus sistemas ni en los de sus proveedores tecnológicos.',
      },
      {
        t: 'p',
        text: 'En particular, LEGAMIO:',
      },
      {
        t: 'li',
        text: 'No conservará los documentos originales suministrados por los usuarios.',
      },
      {
        t: 'li',
        text: 'No conservará copias totales o parciales de dichos documentos.',
      },
      {
        t: 'li',
        text: 'No conservará los reportes, análisis o resultados generados.',
      },
      {
        t: 'li',
        text: 'No conservará fragmentos, extractos, resúmenes, instrucciones que incorporen información documental, representaciones vectoriales ni demás datos derivados de los documentos.',
      },
      {
        t: 'li',
        text: 'No incorporará la información documental a registros de actividad, registros de errores, herramientas de monitoreo, sistemas de respaldo o repositorios históricos.',
      },
      {
        t: 'li',
        text: 'Eliminará las copias temporales indispensables para el procesamiento, una vez finalizado, cancelado o interrumpido el análisis.',
      },
      {
        t: 'li',
        text: 'Exigirá a los proveedores tecnológicos que intervengan en el procesamiento de la información el cumplimiento de obligaciones equivalentes de cero retención, confidencialidad y prohibición de entrenamiento de modelos.',
      },
      {
        t: 'p',
        text: 'El procesamiento transitorio de información necesario para ejecutar el servicio constituye tratamiento de datos personales y, como tal, estará sometido a la legislación aplicable y a las garantías establecidas en esta política.',
      },
      {
        t: 'p',
        text: 'La política de cero retención no comprende los datos administrativos, contractuales, tributarios y contables cuya conservación resulte estrictamente necesaria para las finalidades previstas en el numeral 6 de esta política.',
      },
      {
        t: 'p',
        text: 'Lo anterior se entiende sin perjuicio del cumplimiento de órdenes legalmente vinculantes de autoridades competentes, en cuyo caso LEGAMIO limitará cualquier actuación a lo estrictamente exigido por la autoridad, respecto de la información que efectivamente se encuentre bajo su control.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no presta servicios de almacenamiento, archivo, respaldo o custodia documental. Corresponde al usuario descargar, conservar y custodiar los resultados de los análisis que solicite.',
      },
    ],
  },
  {
    id: 's9',
    num: '9',
    title: 'LEGAMIO como responsable y como encargado del tratamiento',
    blocks: [
      {
        t: 'h3',
        text: '9.1. LEGAMIO como responsable del tratamiento',
      },
      {
        t: 'p',
        text: 'LEGAMIO actuará como responsable respecto de los datos personales que recolecte directamente para la celebración, ejecución y administración de sus relaciones contractuales y para el cumplimiento de sus obligaciones legales, tributarias y contables.',
      },
      {
        t: 'h3',
        text: '9.2. LEGAMIO como encargado del tratamiento',
      },
      {
        t: 'p',
        text: 'Respecto de los datos personales contenidos en los documentos suministrados por los usuarios, LEGAMIO actuará, por regla general, como encargado del tratamiento, procesando dicha información por cuenta del correspondiente responsable y de conformidad con sus instrucciones legítimas.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no determinará finalidades propias respecto de estos datos personales ni podrá utilizarlos para propósitos diferentes de la ejecución del análisis solicitado.',
      },
      {
        t: 'p',
        text: 'Cuando el usuario actúe a su vez como encargado del tratamiento, LEGAMIO podrá intervenir como subencargado, siempre que exista legitimación para dicha intervención y se cumplan las obligaciones legales y contractuales correspondientes.',
      },
      {
        t: 'p',
        text: 'El tratamiento por cuenta de terceros se sujetará a las estipulaciones contractuales sobre transmisión de datos personales aplicables, que deberán establecer el alcance del tratamiento, las actividades autorizadas y las obligaciones en materia de seguridad y confidencialidad.',
      },
      {
        t: 'p',
        text: 'La asignación de estas calidades no exime a LEGAMIO del cumplimiento de las obligaciones que legalmente le correspondan.',
      },
    ],
  },
  {
    id: 's10',
    num: '10',
    title: 'Autorización para el tratamiento de datos personales',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO obtendrá la autorización previa, expresa e informada de los titulares respecto de los datos personales cuyo tratamiento realice en calidad de responsable, salvo en aquellos casos en los que la legislación expresamente exceptúe este requisito.',
      },
      {
        t: 'p',
        text: 'La autorización podrá obtenerse mediante mecanismos electrónicos que permitan acreditar su otorgamiento y posterior consulta.',
      },
      {
        t: 'p',
        text: 'Antes de obtenerla, LEGAMIO informará al titular las finalidades del tratamiento, sus derechos, la identificación del responsable y los canales disponibles para ejercerlos.',
      },
      {
        t: 'p',
        text: 'La autorización no podrá interpretarse como consentimiento para realizar actividades de mercadeo, explotación comercial de datos, entrenamiento de modelos de inteligencia artificial o cualquier otro tratamiento prohibido por esta política.',
      },
      {
        t: 'p',
        text: 'LEGAMIO conservará prueba de las autorizaciones obtenidas durante el período en que ello resulte necesario.',
      },
    ],
  },
  {
    id: 's11',
    num: '11',
    title:
      'Declaraciones, garantías y responsabilidad del usuario respecto de la información suministrada',
    blocks: [
      {
        t: 'p',
        text: 'El usuario, al suministrar documentos e información a LEGAMIO para su procesamiento, declara y garantiza expresamente que:',
      },
      {
        t: 'li',
        text: 'Tiene el derecho, la capacidad y la legitimación jurídica necesarios para acceder, utilizar, tratar y suministrar a LEGAMIO la totalidad de la información contenida en los documentos objeto de análisis.',
      },
      {
        t: 'li',
        text: 'Ha obtenido las autorizaciones previas, expresas e informadas de los titulares de los datos personales contenidos en dichos documentos, cuando estas sean legalmente exigibles, y cuenta con la habilitación jurídica necesaria para su tratamiento y transmisión a LEGAMIO.',
      },
      {
        t: 'li',
        text: 'Está facultado para someter dicha información a procedimientos de análisis y procesamiento mediante herramientas tecnológicas basadas en inteligencia artificial.',
      },
      {
        t: 'li',
        text: 'El suministro y procesamiento de la información no vulnera derechos de terceros, obligaciones de confidencialidad, secreto profesional, reserva legal o judicial, derechos de propiedad intelectual ni restricciones legales o contractuales aplicables.',
      },
      {
        t: 'li',
        text: 'Ha cumplido los requisitos especiales establecidos por la legislación aplicable para el tratamiento de datos sensibles y de datos personales de niños, niñas y adolescentes, cuando los documentos contengan esta clase de información.',
      },
      {
        t: 'li',
        text: 'Se abstendrá de suministrar documentos o información respecto de los cuales no cuente con las autorizaciones, facultades o habilitaciones jurídicas necesarias para su tratamiento.',
      },
      {
        t: 'li',
        text: 'Conservará, cuando legalmente corresponda, los soportes que acrediten las autorizaciones y demás fundamentos jurídicos que legitimen el tratamiento de la información suministrada.',
      },
      {
        t: 'li',
        text: 'Limitará la información suministrada a aquella que resulte necesaria para la ejecución del análisis solicitado, procurando su anonimización o seudonimización cuando ello sea jurídicamente procedente y técnicamente viable.',
      },
      {
        t: 'p',
        text: 'El usuario será responsable por la licitud de la obtención, utilización y suministro de la información a LEGAMIO, así como por el cumplimiento de las obligaciones que le correspondan en calidad de responsable o encargado del tratamiento de datos personales.',
      },
      {
        t: 'p',
        text: 'El usuario se obliga a mantener indemne a LEGAMIO frente a las reclamaciones, perjuicios, costos y gastos que se deriven del incumplimiento de las declaraciones, garantías y obligaciones previstas en este numeral, en cuanto sean imputables al usuario.',
      },
      {
        t: 'p',
        text: 'LEGAMIO estará facultado para abstenerse de procesar información o suspender la prestación del servicio cuando existan motivos razonables para considerar que su tratamiento puede resultar contrario a la legislación aplicable.',
      },
      {
        t: 'p',
        text: 'Las anteriores declaraciones, garantías y obligaciones no excluyen ni limitan las responsabilidades legales propias de LEGAMIO en su calidad de responsable, encargado o subencargado del tratamiento de datos personales, según corresponda.',
      },
    ],
  },
  {
    id: 's12',
    num: '12',
    title: 'Tratamiento de datos sensibles',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO no solicitará datos personales sensibles para la creación ordinaria de cuentas de usuario ni para la contratación de sus servicios.',
      },
      {
        t: 'p',
        text: 'Sin embargo, por la naturaleza de los documentos objeto de análisis, estos podrán contener datos sensibles, tales como información relativa a la salud, datos biométricos, origen racial o étnico, orientación política, convicciones religiosas u otros datos considerados sensibles por la legislación aplicable. Comoquiera que LEGAMIO no tiene manera de saber si los documentos del Usuario contienen datos sensibles, el Usuario será el exclusivo responsable de su tratamiento y del cumplimiento de los requisitos legales aplicables. El tratamiento de estos datos únicamente procederá cuando se configure alguna de las excepciones legales a la prohibición de su tratamiento, incluyendo, cuando corresponda, la autorización explícita del titular o la necesidad del tratamiento para el reconocimiento, ejercicio o defensa de un derecho en un proceso judicial.',
      },
      {
        t: 'p',
        text: 'Cuando resulte exigible la autorización del titular, el Usuario deberá informárselo al titular y que no está obligado a autorizar el tratamiento de sus datos sensibles.',
      },
      {
        t: 'p',
        text: 'LEGAMIO aplicará medidas reforzadas de seguridad y confidencialidad respecto de estos datos y los someterá estrictamente a su política de cero retención.',
      },
    ],
  },
  {
    id: 's13',
    num: '13',
    title: 'Datos personales de niños, niñas y adolescentes',
    blocks: [
      {
        t: 'p',
        text: 'Los servicios de LEGAMIO no están dirigidos a menores de edad. Cuando los documentos objeto de análisis contengan datos personales de niños, niñas o adolescentes, su tratamiento deberá respetar el interés superior del menor, garantizar sus derechos fundamentales y cumplir los requisitos especiales establecidos en la legislación aplicable, incluyendo las autorizaciones y la consideración de su opinión cuando legalmente corresponda. El Usuario será responsable de identificar estos datos personales y garantizar el cumplimiento pleno de la Ley.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no conservará estos datos una vez concluido su procesamiento ni los utilizará para ninguna finalidad diferente de la ejecución del análisis legítimamente solicitado.',
      },
    ],
  },
  {
    id: 's14',
    num: '14',
    title: 'Confidencialidad y secreto profesional',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO reconoce que los documentos suministrados por sus usuarios podrán contener información amparada por el secreto profesional del abogado, la reserva judicial, la reserva legal, secretos empresariales y otras obligaciones especiales de confidencialidad.',
      },
      {
        t: 'p',
        text: 'En consecuencia, LEGAMIO se obliga a:',
      },
      {
        t: 'li',
        text: 'Mantener la confidencialidad de la información objeto de procesamiento.',
      },
      {
        t: 'li',
        text: 'Restringir el acceso a la información mediante controles técnicos y organizacionales.',
      },
      {
        t: 'li',
        text: 'Abstenerse de realizar revisiones humanas del contenido documental, salvo cuando resulten estrictamente indispensables, jurídicamente procedentes y expresamente autorizadas por el usuario.',
      },
      {
        t: 'li',
        text: 'No divulgar ni comunicar información documental a terceros no autorizados.',
      },
      {
        t: 'li',
        text: 'Exigir obligaciones equivalentes de confidencialidad a las personas y proveedores que intervengan legítimamente en la prestación del servicio.',
      },
      {
        t: 'li',
        text: 'Mantener las obligaciones de confidencialidad aun después de finalizada la relación contractual.',
      },
      {
        t: 'p',
        text: 'El suministro de documentos a LEGAMIO no implica autorización para disponer de la información confidencial ni renuncia del usuario a las garantías derivadas del secreto profesional.',
      },
    ],
  },
  {
    id: 's15',
    num: '15',
    title: 'Proveedores tecnológicos, transmisión y transferencia de datos',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO podrá utilizar proveedores tecnológicos cuando su intervención resulte estrictamente necesaria para la prestación de los servicios contratados o el cumplimiento de sus obligaciones legales.',
      },
      {
        t: 'p',
        text: 'Cuando dichos proveedores actúen como encargados o subencargados del tratamiento, LEGAMIO exigirá contractualmente:',
      },
      {
        t: 'li',
        text: 'El tratamiento de datos exclusivamente conforme a las instrucciones impartidas y para las finalidades autorizadas.',
      },
      {
        t: 'li',
        text: 'La adopción de medidas adecuadas de seguridad y confidencialidad.',
      },
      {
        t: 'li',
        text: 'La prohibición de utilizar los datos para finalidades propias.',
      },
      {
        t: 'li',
        text: 'La prohibición de utilizar la información para entrenar, evaluar o perfeccionar modelos de inteligencia artificial.',
      },
      {
        t: 'li',
        text: 'El cumplimiento del principio de cero retención respecto de la información documental y sus derivados.',
      },
      {
        t: 'li',
        text: 'La comunicación oportuna de incidentes de seguridad.',
      },
      {
        t: 'li',
        text: 'La aplicación de mecanismos que permitan verificar el cumplimiento de las obligaciones de protección de datos personales.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no utilizará servicios de inteligencia artificial abiertos al público cuyas condiciones de operación permitan la conservación o utilización de la información documental para finalidades distintas del procesamiento contratado.',
      },
      {
        t: 'p',
        text: 'Cuando se realicen transmisiones nacionales o internacionales de datos personales, LEGAMIO dará cumplimiento a las disposiciones del Decreto 1074 de 2015, particularmente a las relativas a los contratos de transmisión de datos personales.',
      },
      {
        t: 'p',
        text: 'Las transferencias de datos personales a otros responsables únicamente procederán cuando sean indispensables para las finalidades previstas en esta política y se encuentren legalmente habilitadas. Las transferencias internacionales deberán ajustarse adicionalmente a las disposiciones del artículo 26 de la Ley 1581 de 2012.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no realizará transferencias ni transmisiones de información con fines publicitarios, comerciales o de explotación de datos personales.',
      },
    ],
  },
  {
    id: 's16',
    num: '16',
    title: 'Seguridad de la información y ciberseguridad',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO adoptará medidas técnicas, humanas, administrativas, contractuales y organizacionales orientadas a proteger los datos personales frente a riesgos de acceso no autorizado, pérdida, alteración, divulgación, utilización indebida o tratamiento no autorizado. Estas medidas comprenderán, según los riesgos identificados y la naturaleza de los datos tratados:',
      },
      {
        t: 'li',
        text: 'Controles de autenticación y acceso.',
      },
      {
        t: 'li',
        text: 'Cifrado de información durante su transmisión y, cuando corresponda, durante su procesamiento.',
      },
      {
        t: 'li',
        text: 'Segregación de la información entre usuarios.',
      },
      {
        t: 'li',
        text: 'Aplicación del principio de mínimo privilegio.',
      },
      {
        t: 'li',
        text: 'Controles de eliminación de información temporal.',
      },
      {
        t: 'li',
        text: 'Prevención de fugas de información.',
      },
      {
        t: 'li',
        text: 'Gestión de vulnerabilidades e incidentes de seguridad.',
      },
      {
        t: 'li',
        text: 'Evaluación y control de proveedores tecnológicos.',
      },
      {
        t: 'li',
        text: 'Medidas de protección frente a riesgos específicos de los sistemas de inteligencia artificial.',
      },
      {
        t: 'li',
        text: 'Evaluaciones de impacto en materia de protección de datos personales cuando la naturaleza y riesgos del tratamiento lo requieran.',
      },
      {
        t: 'p',
        text: 'Las medidas de seguridad se desarrollarán de conformidad con el Anexo de Ciberseguridad que forma parte integrante de los términos y condiciones de LEGAMIO.',
      },
      {
        t: 'p',
        text: 'LEGAMIO mantendrá mecanismos de verificación y mejoramiento de sus controles de seguridad, sin utilizar para tales fines los documentos ni los datos personales contenidos en ellos.',
      },
    ],
  },
  {
    id: 's17',
    num: '17',
    title: 'Incidentes de seguridad',
    blocks: [
      {
        t: 'p',
        text: 'En caso de presentarse un incidente de seguridad que comprometa o pueda comprometer datos personales, LEGAMIO adoptará las medidas necesarias para su identificación, contención, mitigación y gestión.',
      },
      {
        t: 'p',
        text: 'LEGAMIO informará oportunamente a los responsables del tratamiento, usuarios, titulares y autoridades competentes, según corresponda y de conformidad con las obligaciones legales aplicables.',
      },
      {
        t: 'p',
        text: 'La gestión de incidentes de seguridad no podrá utilizarse como mecanismo para conservar sistemáticamente la información documental suministrada por los usuarios.',
      },
    ],
  },
  {
    id: 's18',
    num: '18',
    title: 'Conservación y supresión de datos personales',
    blocks: [
      {
        t: 'p',
        text: 'Los datos personales asociados a la relación contractual y administrativa serán conservados únicamente durante el tiempo necesario para:',
      },
      {
        t: 'li',
        text: 'Ejecutar las obligaciones derivadas de la relación contractual.',
      },
      {
        t: 'li',
        text: 'Cumplir las obligaciones legales, contables y tributarias aplicables.',
      },
      {
        t: 'li',
        text: 'Atender reclamaciones y acreditar el cumplimiento de obligaciones durante los términos legales correspondientes.',
      },
      {
        t: 'p',
        text: 'Cumplidas las finalidades y vencidos los períodos de conservación legalmente exigibles, LEGAMIO procederá a la supresión segura de los datos personales.',
      },
      {
        t: 'p',
        text: 'Los documentos e información suministrados para análisis, así como los datos derivados de su procesamiento, estarán sometidos al régimen especial de cero retención establecido en el numeral 8 de esta política.',
      },
      {
        t: 'p',
        text: 'En ningún caso se entenderá que los términos legales de conservación de documentos contables, tributarios o contractuales autorizan a LEGAMIO para conservar los documentos jurídicos objeto de análisis.',
      },
    ],
  },
  {
    id: 's19',
    num: '19',
    title: 'Derechos de los titulares',
    blocks: [
      {
        t: 'p',
        text: 'Los titulares de datos personales podrán ejercer los siguientes derechos:',
      },
      {
        t: 'li',
        text: 'Conocer, actualizar y rectificar sus datos personales.',
      },
      {
        t: 'li',
        text: 'Solicitar prueba de la autorización otorgada, salvo cuando legalmente no sea exigible.',
      },
      {
        t: 'li',
        text: 'Ser informados sobre el tratamiento y uso dado a sus datos personales.',
      },
      {
        t: 'li',
        text: 'Acceder gratuitamente a sus datos personales en los términos establecidos por la legislación.',
      },
      {
        t: 'li',
        text: 'Solicitar la supresión de los datos personales y revocar la autorización otorgada, cuando legalmente resulte procedente.',
      },
      {
        t: 'li',
        text: 'Presentar consultas y reclamos relacionados con el tratamiento de sus datos personales.',
      },
      {
        t: 'li',
        text: 'Presentar quejas ante la Superintendencia de Industria y Comercio, previo agotamiento del trámite de consulta o reclamo correspondiente.',
      },
      {
        t: 'p',
        text: 'La revocatoria de la autorización o la solicitud de supresión no procederán respecto de aquellos datos cuya conservación resulte necesaria para el cumplimiento de un deber legal o contractual vigente.',
      },
    ],
  },
  {
    id: 's20',
    num: '20',
    title: 'Área responsable de la atención de titulares',
    blocks: [
      {
        t: 'p',
        text: 'El área o persona designada por LEGAMIO para la atención de consultas, peticiones y reclamos relacionados con la protección de datos personales será:',
      },
      {
        t: 'kv',
        lead: 'Área o persona responsable',
        text: 'Legamio Gerencia',
      },
      {
        t: 'kv',
        lead: 'Correo electrónico',
        text: 'info@legamio.com',
      },
      {
        t: 'kv',
        lead: 'Dirección física',
        text: 'Carrera 15 No. 93-75',
      },
      {
        t: 'p',
        text: 'A través de estos canales, los titulares podrán ejercer sus derechos y obtener información relativa al tratamiento de sus datos personales.',
      },
    ],
  },
  {
    id: 's21',
    num: '21',
    title: 'Procedimiento para la atención de consultas',
    blocks: [
      {
        t: 'p',
        text: 'El titular, sus causahabientes, representantes o demás personas legalmente legitimadas podrán presentar consultas sobre los datos personales objeto de tratamiento.',
      },
      {
        t: 'p',
        text: 'La solicitud deberá permitir identificar al solicitante, acreditar su legitimación y determinar la información objeto de consulta.',
      },
      {
        t: 'p',
        text: 'Las consultas serán atendidas en un término máximo de diez (10) días hábiles contados a partir de la fecha de su recepción.',
      },
      {
        t: 'p',
        text: 'Cuando no sea posible atender la consulta dentro de dicho término, LEGAMIO informará al interesado los motivos de la demora y señalará la fecha en que será atendida, la cual no podrá superar los cinco (5) días hábiles siguientes al vencimiento del término inicial.',
      },
    ],
  },
  {
    id: 's22',
    num: '22',
    title: 'Procedimiento para la atención de reclamos',
    blocks: [
      {
        t: 'p',
        text: 'El titular o quien se encuentre legalmente legitimado podrá presentar reclamos cuando considere que sus datos personales deben ser corregidos, actualizados o suprimidos, cuando solicite la revocatoria de la autorización o cuando advierta un presunto incumplimiento de las obligaciones legales en materia de protección de datos personales.',
      },
      {
        t: 'p',
        text: 'El reclamo deberá contener la identificación del solicitante, la descripción de los hechos, la dirección o canal de respuesta y los documentos que pretenda hacer valer.',
      },
      {
        t: 'p',
        text: 'Si el reclamo resulta incompleto, se requerirá al interesado dentro de los cinco (5) días siguientes a su recepción para que subsane las deficiencias. Transcurridos dos (2) meses desde el requerimiento sin que se presente la información solicitada, se entenderá desistido el reclamo.',
      },
      {
        t: 'p',
        text: 'Cuando LEGAMIO no sea competente para resolverlo, dará traslado a quien corresponda dentro de los dos (2) días hábiles siguientes e informará al interesado.',
      },
      {
        t: 'p',
        text: 'Recibido el reclamo completo, se incorporará en la base de datos correspondiente, cuando resulte aplicable, la leyenda «reclamo en trámite» y su motivo, dentro de los dos (2) días hábiles siguientes, hasta que el reclamo sea decidido.',
      },
      {
        t: 'p',
        text: 'El término máximo para atender el reclamo será de quince (15) días hábiles contados a partir del día siguiente a su recepción. Cuando no sea posible atenderlo dentro de dicho término, se informarán los motivos de la demora y la fecha de respuesta, que no podrá superar los ocho (8) días hábiles siguientes al vencimiento del término inicial.',
      },
      {
        t: 'p',
        text: 'Cuando las consultas o reclamos se refieran a información documental respecto de la cual LEGAMIO actúe como encargado, LEGAMIO colaborará con el responsable del tratamiento y dará cumplimiento a las obligaciones que legalmente le correspondan.',
      },
      {
        t: 'p',
        text: 'En aplicación del principio de cero retención, LEGAMIO no podrá recuperar documentos, datos o reportes que hayan sido eliminados una vez concluido su procesamiento. Esta circunstancia será informada al solicitante cuando corresponda.',
      },
    ],
  },
  {
    id: 's23',
    num: '23',
    title: 'Cookies y tecnologías de seguimiento',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO únicamente utilizará cookies y tecnologías similares que resulten estrictamente necesarias para la autenticación de usuarios, seguridad, mantenimiento de sesiones y funcionamiento del servicio contratado.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no utilizará cookies publicitarias, mecanismos de seguimiento comercial, herramientas de perfilamiento ni tecnologías destinadas a monitorear el comportamiento de los usuarios para finalidades diferentes de las previstas en esta política.',
      },
    ],
  },
  {
    id: 's24',
    num: '24',
    title: 'Prohibición de decisiones automatizadas sobre los titulares',
    blocks: [
      {
        t: 'p',
        text: 'Los sistemas de inteligencia artificial utilizados por LEGAMIO tienen como finalidad suministrar herramientas de análisis documental que faciliten la actividad profesional de sus usuarios.',
      },
      {
        t: 'p',
        text: 'LEGAMIO no utilizará los datos personales contenidos en los documentos para adoptar decisiones automatizadas respecto de sus titulares que produzcan efectos jurídicos o afecten sus derechos.',
      },
      {
        t: 'p',
        text: 'Los análisis, alertas, sugerencias y resultados generados constituyen elementos de apoyo para el usuario y no sustituyen su criterio profesional ni su responsabilidad en la adopción de decisiones.',
      },
    ],
  },
  {
    id: 's25',
    num: '25',
    title: 'Modificaciones de la política',
    blocks: [
      {
        t: 'p',
        text: 'LEGAMIO podrá modificar la presente política cuando resulte necesario para ajustarla a cambios normativos, tecnológicos, operativos o contractuales.',
      },
      {
        t: 'p',
        text: 'Las modificaciones sustanciales serán comunicadas oportunamente a los titulares, antes de su implementación.',
      },
      {
        t: 'p',
        text: 'Cuando se modifiquen las finalidades del tratamiento, LEGAMIO obtendrá una nueva autorización en los casos legalmente exigibles.',
      },
      {
        t: 'p',
        text: 'Ninguna modificación podrá interpretarse como autorización retroactiva para conservar, reutilizar o explotar información documental suministrada bajo el principio de cero retención.',
      },
    ],
  },
  {
    id: 's26',
    num: '26',
    title: 'Vigencia',
    blocks: [
      {
        t: 'p',
        text: 'La presente Política de Tratamiento y Protección de Datos Personales entrará en vigencia a partir del día 1 de diciembre de 2026 y permanecerá vigente hasta que sea modificada o sustituida de conformidad con la legislación aplicable.',
      },
      {
        t: 'p',
        text: 'Las bases de datos administrativas, contractuales, tributarias y contables tendrán una vigencia limitada al cumplimiento de las finalidades que justifican su existencia y de los términos de conservación legalmente aplicables.',
      },
      {
        t: 'p',
        text: 'Las obligaciones de confidencialidad, prohibición de utilización de información para entrenamiento de modelos y cero retención de datos documentales subsistirán aun después de finalizada la relación contractual.',
      },
      {
        t: 'p',
        text: 'La presente política complementa y forma parte integrante de los términos y condiciones de los servicios ofrecidos por LEGAMIO.',
      },
    ],
  },
  {
    id: 'anexo',
    num: 'Anexo',
    title: 'Textos de aceptación electrónica para la plataforma',
    blocks: [
      {
        t: 'h3',
        text: 'A. Autorización para el tratamiento de datos personales',
      },
      {
        t: 'p',
        text: 'Declaro que he leído y conozco la Política de Tratamiento y Protección de Datos Personales de LEGAMIO y autorizo de manera previa, expresa e informada el tratamiento de mis datos personales exclusivamente para la celebración, ejecución y administración del servicio contratado y el cumplimiento de las obligaciones legales, tributarias y contables de LEGAMIO.',
      },
      {
        t: 'p',
        text: 'Conozco mis derechos como titular de datos personales y los canales establecidos para su ejercicio.',
      },
      {
        t: 'p',
        text: 'Entiendo que los documentos e información suministrados para análisis serán procesados exclusivamente para la ejecución del servicio solicitado, bajo el principio de CERO RETENCIÓN DE DATOS, y que no serán utilizados para entrenar modelos de inteligencia artificial, desarrollar productos, realizar actividades comerciales ni para ninguna otra finalidad ajena al servicio contratado.',
      },
      {
        t: 'h3',
        text: 'B. Declaración y garantía previa a la carga de documentos',
      },
      {
        t: 'p',
        text: 'Declaro y garantizo que cuento con las autorizaciones, derechos y habilitaciones jurídicas necesarias para suministrar a LEGAMIO los documentos e información objeto de análisis y para someterlos a tratamiento mediante herramientas de inteligencia artificial. Asimismo, declaro que dicho procesamiento no vulnera derechos de terceros, obligaciones de confidencialidad, secreto profesional ni disposiciones legales aplicables.',
      },
      {
        t: 'h3',
        text: 'C. Registro de las aceptaciones',
      },
      {
        t: 'p',
        text: 'La autorización de tratamiento se presentará en una casilla independiente, no premarcada. La declaración y garantía del usuario deberá ser aceptada antes de cada carga de documentos para análisis. LEGAMIO podrá conservar evidencia electrónica de estas aceptaciones, identificando al usuario, la fecha, la hora y el texto o versión aceptada, sin conservar los documentos ni su contenido, en concordancia con el principio de cero retención de datos.',
      },
    ],
  },
];
