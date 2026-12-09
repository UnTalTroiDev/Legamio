import { m } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  FileDown,
  FileSignature,
  Headset,
  Layers,
  Lock,
  Scale,
  ScanSearch,
  Shield,
  type LucideIcon,
} from 'lucide-react';

import { Badge, Button, Chip, SectionWrapper } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import type { ChipColor } from '@/components/ui';
import { APP_ENTRY_URL, goToApp } from '@/lib/config';
import { cn } from '@/lib/utils';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  chip: string;
  chipColor: ChipColor;
  iconColor: string;
  iconBg: string;
  borderHover: string;
  /** Ancla para enlaces del menú (#id) — solo productos. */
  id?: string;
  /** Etiqueta de la esquina superior derecha — solo productos. */
  badge?: string;
  /** Enlace al producto, bajo el chip — solo productos disponibles. */
  link?: { label: string; href: string };
}

/** Productos de pago por suscripción, cada uno con su propio RAG. */
const products: Feature[] = [
  {
    id: 'legamio-litiga',
    icon: Scale,
    title: 'Legamio Litiga',
    description:
      'Analiza el expediente en cada etapa del proceso, de la demanda al alegato de conclusión: estudia a tu contraparte, anticipa sus movimientos y sugiere tu estrategia.',
    chip: 'Civil, Comercial y Administrativo (CGP y CPACA)',
    chipColor: 'orange',
    iconColor: '#FFFFFF',
    iconBg: '#FFA200',
    borderHover: 'hover:border-legamio-orange',
    badge: 'Suscripción',
    link: { label: 'Entrar a Litiga', href: APP_ENTRY_URL },
  },
  {
    id: 'due-diligence',
    icon: ScanSearch,
    title: 'Smart Due Diligence',
    description:
      'Automatiza la debida diligencia: nuestra IA revisa empresas, documentos y antecedentes para detectar riesgos antes de cualquier negocio, inversión o alianza.',
    chip: 'Análisis de riesgo',
    chipColor: 'cyan',
    iconColor: '#FFFFFF',
    iconBg: '#21C2FF',
    borderHover: 'hover:border-legamio-cyan',
    badge: 'Próximamente',
  },
  {
    id: 'legamio-legal',
    icon: FileSignature,
    title: 'Legamio Docs',
    description:
      'Genera contratos laborales y comerciales, actas de creación y de asambleas y otros documentos legales en minutos, adaptados a tu caso y ajustados a la ley colombiana.',
    chip: '+30 documentos',
    chipColor: 'magenta',
    iconColor: '#FFFFFF',
    iconBg: '#FF6BFF',
    borderHover: 'hover:border-legamio-magenta',
    badge: 'Próximamente',
  },
];

/** Capacidades incluidas, transversales a los productos. */
const capabilities: Feature[] = [
  {
    icon: Lock,
    title: 'Acceso seguro',
    description:
      'Inicia sesión con tu correo electrónico, sin contraseñas que recordar ni filtrar. Cada sesión está cifrada y tu información solo es visible para ti. Ciberseguridad desde el primer clic.',
    chip: 'Ciberseguridad',
    chipColor: 'cyan',
    iconColor: '#21C2FF',
    iconBg: '#F0FBFF',
    borderHover: 'hover:border-legamio-cyan',
  },
  {
    icon: Layers,
    title: 'Análisis en cada etapa del proceso',
    description:
      'Demanda, contestación, traslado, control probatorio, audiencia inicial, instrucción y alegato de conclusión: Legamio Litiga revisa el expediente etapa por etapa, con más de 40 puntos de análisis y sugerencias concretas para tu siguiente actuación. La IA anticipa; el abogado decide.',
    chip: '7 momentos · +40 etapas',
    chipColor: 'yellow',
    iconColor: '#A88500',
    iconBg: '#FFDD00',
    borderHover: 'hover:border-legamio-yellow',
  },
  {
    icon: FileDown,
    title: 'Un Kit por cada etapa procesal',
    description:
      'Cada análisis se convierte en un Kit en PDF listo para usar: hechos y pruebas, puntos de ataque, interrogatorios, alertas de términos, borradores de escritos y sugerencias de estrategia para tu siguiente actuación procesal. Lo descargas, lo trabajas y lo vuelves a cargar para la etapa siguiente.',
    chip: '7 Kits en PDF',
    chipColor: 'cyan',
    iconColor: '#21C2FF',
    iconBg: '#F0FBFF',
    borderHover: 'hover:border-legamio-cyan',
  },
  {
    icon: Bell,
    title: 'Siempre vigente',
    description:
      'Legamio incorpora continuamente nuevas actualizaciones e información para que accedas a contenido relevante desde una plataforma en constante evolución.',
    chip: 'Contenido actualizado',
    chipColor: 'orange',
    iconColor: '#FFFFFF',
    iconBg: '#FFA200',
    borderHover: 'hover:border-legamio-orange',
  },
  {
    icon: Shield,
    title: 'Confidencialidad garantizada',
    description:
      'Tu información y documentos están protegidos con medidas de seguridad que resguardan su confidencialidad e integridad. Y con Zero Data Retention (ZDR), la IA procesa tus documentos sin guardarlos ni usarlos para entrenar modelos.',
    chip: 'Reserva absoluta',
    chipColor: 'gray',
    iconColor: '#FFFFFF',
    iconBg: '#1A1A1A',
    borderHover: 'hover:border-legamio-ink',
  },
  {
    icon: Headset,
    title: 'Soporte cuando lo necesites',
    description:
      'Un equipo a tu disposición para acompañarte en el uso de la plataforma y resolver dudas sobre tus consultas, documentos y procesos.',
    chip: 'Acompañamiento real',
    chipColor: 'magenta',
    iconColor: '#FFFFFF',
    iconBg: '#FF6BFF',
    borderHover: 'hover:border-legamio-magenta',
  },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const { icon: Icon, ...f } = feature;
  return (
    <m.article
      id={f.id}
      variants={fadeInUp}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative rounded-2xl bg-white border border-legamio-border p-7 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.10)] transition-all duration-300',
        f.borderHover,
        f.id && 'scroll-mt-24',
      )}
    >
      {f.badge && (
        <span className="absolute right-5 top-5 rounded-full bg-legamio-gray-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-legamio-gray">
          {f.badge}
        </span>
      )}
      <div
        className="grid size-14 place-items-center rounded-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: f.iconBg, color: f.iconColor }}
      >
        <Icon className="size-7" strokeWidth={2.2} />
      </div>
      <h3 className="text-[19px] font-bold text-legamio-ink leading-snug">
        {f.title}
      </h3>
      <p className="mt-2.5 text-[15px] font-light leading-relaxed text-legamio-gray">
        {f.description}
      </p>
      <div className="mt-5">
        <Chip color={f.chipColor}>{f.chip}</Chip>
      </div>
      {f.link && (
        <a
          href={f.link.href}
          className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-bold text-legamio-ink underline-offset-4 hover:text-legamio-cyan hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-legamio-cyan rounded-sm"
        >
          {f.link.label}
          <ArrowRight className="size-4" aria-hidden />
        </a>
      )}
    </m.article>
  );
}

export function Features() {
  return (
    <SectionWrapper id="features" background="surface">
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="flex flex-col items-center text-center max-w-3xl mx-auto"
      >
        <m.div variants={fadeInUp}>
          <Badge variant="cyan" className="text-base! px-4! py-1.5!">
            Nuestros productos
          </Badge>
        </m.div>
        <m.h2
          variants={fadeInUp}
          className="font-display mt-5 text-[32px] md:text-[46px] font-medium text-legamio-ink leading-[1.05] tracking-tight"
        >
          Litiga, revisa y redacta con{' '}
          <span className="font-display-italic font-normal">
            inteligencia legal
          </span>
        </m.h2>
        <m.p
          variants={fadeInUp}
          className="mt-4 text-lg font-light text-legamio-gray"
        >
          Cada producto está impulsado por su propia base de conocimiento
          jurídico, ajustada al entorno legal colombiano. Disponibles por
          suscripción.
        </m.p>
      </m.div>

      {/* Productos de suscripción */}
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {products.map((f) => (
          <FeatureCard key={f.title} feature={f} />
        ))}
      </m.div>

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="mt-6 flex justify-center"
      >
        <Button
          variant="primary"
          size="lg"
          onClick={() => goToApp('register')}
        >
          Empieza con cualquier producto
        </Button>
      </m.div>

      {/* Capacidades incluidas */}
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="mt-20 text-center"
      >
        <h3 className="font-display text-[24px] md:text-[30px] font-medium text-legamio-ink tracking-tight">
          Incluido en{' '}
          <span className="font-display-italic font-normal">Legamio</span>
        </h3>
        <p className="mt-3 text-[15px] font-light text-legamio-gray">
          Seguridad y garantías transversales a todo lo que haces en Legamio Litiga.
        </p>
      </m.div>

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {capabilities.map((f) => (
          <FeatureCard key={f.title} feature={f} />
        ))}
      </m.div>
    </SectionWrapper>
  );
}

export default Features;
