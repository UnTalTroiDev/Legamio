import { LegalDocument } from '@/components/legal/LegalDocument';
import { terminos, terminosIntro } from '@/data/terminos';

export function TerminosPage() {
  return (
    <LegalDocument
      pageTitle="Términos y condiciones de uso · Legamio Litiga"
      title="Términos y condiciones de"
      titleItalic="Legamio Litiga"
      subtitle="Las reglas para contratar y usar Litiga: qué hace la plataforma, qué no hace y qué le corresponde a cada parte."
      meta="Legamio S.A.S. · NIT 901.361.765-2"
      destacados={[
        { titulo: 'Apoyo, no asesoría', texto: 'Litiga no presta servicios jurídicos; el criterio y la decisión son del abogado.', ref: 's2' },
        { titulo: 'Cero retención', texto: 'Documentos y reportes no se conservan; descárgalos y guárdalos tú.', ref: 's11' },
        { titulo: 'Créditos mensuales', texto: 'Vencen con el período contratado y no se acumulan al siguiente.', ref: 's16' },
      ]}
      docEyebrow="Términos y condiciones de uso"
      docTitle="LEGAMIO LITIGA"
      docNote={terminosIntro}
      sections={terminos}
      contactNote="Solicitudes, quejas, reclamos y reportes de incidentes de seguridad."
    />
  );
}

export default TerminosPage;
