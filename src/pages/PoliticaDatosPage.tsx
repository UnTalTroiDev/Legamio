import { LegalDocument } from '@/components/legal/LegalDocument';
import { POLITICA_DATOS_VIGENCIA, politicaDatos } from '@/data/politicaDatos';

export function PoliticaDatosPage() {
  return (
    <LegalDocument
      pageTitle="Política de tratamiento de datos personales · Legamio"
      title="Política de tratamiento de"
      titleItalic="datos personales"
      subtitle="Cómo LEGAMIO S.A.S. trata, protege y elimina la información que nos confías, conforme a la Ley 1581 de 2012."
      meta={`Vigente desde el ${POLITICA_DATOS_VIGENCIA} · NIT 901.361.765-2`}
      destacados={[
        { titulo: 'Cero retención', texto: 'Tus documentos y sus resultados no se conservan una vez termina el análisis.', ref: 's8' },
        { titulo: 'Sin entrenamiento de IA', texto: 'Ningún dato se usa para entrenar, ajustar o perfeccionar modelos.', ref: 's4' },
        { titulo: 'Sin uso comercial', texto: 'Nada de publicidad, perfiles ni venta de datos personales.', ref: 's7' },
      ]}
      docEyebrow="LEGAMIO"
      docTitle="Política de Tratamiento y Protección de Datos Personales"
      docNote="Fecha de entrada en vigencia: diciembre de 2026."
      sections={politicaDatos}
      contactNote="Consultas sobre tus datos en máximo 10 días hábiles; reclamos en máximo 15."
    />
  );
}

export default PoliticaDatosPage;
