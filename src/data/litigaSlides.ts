/**
 * Diapositivas del carrusel «Litiga por dentro» del hero.
 *
 * Capturas de producción con un caso ficticio, ya recortadas a la columna de
 * contenido. Viven en `public/litiga/` en dos formatos: `.webp` (el que se
 * muestra) y `.png` (respaldo). Todas miden 1848 × 1336 px (doble resolución).
 */
export interface LitigaSlide {
  /** Nombre del archivo sin extensión, dentro de `public/litiga/`. */
  archivo: string;
  /** Texto que aparece bajo el marco. */
  rotulo: string;
  /** Texto alternativo de la imagen. */
  alt: string;
}

export const LITIGA_SLIDE_WIDTH = 1848;
export const LITIGA_SLIDE_HEIGHT = 1336;

export const litigaSlides: LitigaSlide[] = [
  {
    archivo: '01-elegir-caso-y-subir-expediente',
    rotulo: 'Elige el tipo de caso y sube el expediente',
    alt: 'Pantalla de Litiga con Civil y Comercial elegido y seis piezas del expediente cargadas',
  },
  {
    archivo: '02-analisis-en-curso',
    rotulo: 'Mira el análisis avanzar, capítulo por capítulo',
    alt: 'Análisis de la demanda en curso, 7 de 12 etapas listas',
  },
  {
    archivo: '03-diez-capitulos-listos',
    rotulo: 'Diez capítulos y dos informes: ejecutivo y detallado',
    alt: 'Análisis completo con diez capítulos y los botones de descarga',
  },
  {
    archivo: '04-conciliacion-previa',
    rotulo: 'Cada capítulo con su conclusión y sus alertas, citando la página del expediente',
    alt: 'Capítulo de conciliación previa abierto, con conclusión y alertas',
  },
  {
    archivo: '05-sentencia-anticipada',
    rotulo: 'Sentencia anticipada: términos de prescripción y lo que falta para decidir',
    alt: 'Capítulo de sentencia anticipada abierto',
  },
  {
    archivo: '06-hechos-vs-pruebas',
    rotulo: 'Hechos frente a pruebas: qué está probado y qué quedó sin soporte',
    alt: 'Capítulo de hechos frente a pruebas abierto',
  },
  {
    archivo: '07-pendientes-del-asesor',
    rotulo: 'Lo que el abogado debe conseguir antes de contestar, punto por punto',
    alt: 'Lista de pendientes del asesor',
  },
  {
    archivo: '08-pruebas-importantes',
    rotulo: 'Las pruebas importantes, con lo que falta verificar de cada una',
    alt: 'Pendientes de las pruebas importantes',
  },
];
