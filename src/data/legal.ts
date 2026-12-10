/** Estructura común de los documentos legales (política de datos, términos). */
export type BloqueLegal =
  /** Párrafo. `lead` va en negrita al inicio (p. ej. «4.1. Minimización de datos.»). */
  | { t: 'p'; text: string; lead?: string }
  /** Subtítulo dentro de un numeral (p. ej. «5.1. …»). */
  | { t: 'h3'; text: string }
  /** Elemento de lista con literal (a., b., c.…). */
  | { t: 'li'; text: string }
  /** Dato de identificación: «Etiqueta: valor». */
  | { t: 'kv'; lead: string; text: string };

export interface SeccionLegal {
  id: string;
  /** Número del numeral, o «Anexo». */
  num: string;
  title: string;
  blocks: BloqueLegal[];
}
