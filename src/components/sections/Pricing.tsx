import { m } from 'framer-motion';
import { Check, Lock, ShieldCheck } from 'lucide-react';

import { Badge, Button, SectionWrapper } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { contactSales, goToApp } from '@/lib/config';
import { cn } from '@/lib/utils';

interface Plan {
  name: string;
  badge: string;
  description: string;
  price: string;
  priceSuffix?: string;
  features: string[];
  cta: string;
  highlight: boolean;
  variant: 'light' | 'cyan' | 'dark';
}

const plans: Plan[] = [
  {
    name: 'Pro',
    badge: 'Para empezar',
    description: 'Para abogados independientes.',
    price: '$150.000',
    priceSuffix: 'COP / mes',
    features: [
      '200 créditos',
      'Legamio Litiga: Civil y Comercial y Administrativo',
      'Informe ejecutivo y detallado en PDF',
    ],
    cta: 'Empezar con Pro',
    highlight: false,
    variant: 'light',
  },
  {
    name: 'Expert',
    badge: 'Recomendado',
    description: 'Para abogados y firmas con más casos.',
    price: '$280.000',
    priceSuffix: 'COP / mes',
    features: [
      '500 créditos',
      'Legamio Litiga: Civil y Comercial y Administrativo',
      'Informe ejecutivo y detallado en PDF',
    ],
    cta: 'Empezar con Expert',
    highlight: true,
    variant: 'cyan',
  },
  {
    name: 'Empresarial',
    badge: 'Para equipos',
    description: 'Firmas y empresas con necesidades a medida.',
    price: 'Bajo cotización',
    features: [
      'Todo lo de Expert',
      'Créditos a la medida de tu volumen',
    ],
    cta: 'Hablar con ventas',
    highlight: false,
    variant: 'dark',
  },
];

const guarantees = [
  { icon: ShieldCheck, label: 'Cancela cuando quieras' },
  { icon: Lock, label: 'Datos protegidos (Ley 1581)' },
];

export function Pricing() {
  return (
    <SectionWrapper id="precios" background="white">
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="flex flex-col items-center text-center max-w-2xl mx-auto"
      >
        <m.div variants={fadeInUp}>
          <Badge variant="cyan">Precios transparentes</Badge>
        </m.div>
        <m.h2
          variants={fadeInUp}
          className="font-display mt-5 text-[32px] md:text-[46px] font-medium text-legamio-ink leading-[1.05] tracking-tight"
        >
          Elige el plan que{' '}
          <span className="font-display-italic font-normal">necesitas</span>
        </m.h2>
        <m.p
          variants={fadeInUp}
          className="mt-4 text-lg font-light text-legamio-gray"
        >
          Elige los créditos que necesitas. Escala cuando tu práctica lo requiera. Sin sorpresas.
        </m.p>

      </m.div>

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-stretch"
      >
        {plans.map((plan) => (
          <m.div
            key={plan.name}
            variants={fadeInUp}
            className={cn(
              'relative rounded-3xl overflow-hidden flex flex-col',
              plan.variant === 'light' &&
                'border border-legamio-border bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]',
              plan.variant === 'cyan' &&
                'bg-white shadow-[0_8px_32px_rgba(33,194,255,0.20)] lg:scale-[1.04] z-10',
              plan.variant === 'dark' &&
                'border border-legamio-ink bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]',
            )}
          >
            {plan.highlight && (
              <span className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-legamio-magenta px-3 py-1 text-[12px] font-bold text-white shadow-[0_4px_12px_rgba(255,107,255,0.30)]">
                {plan.badge}
              </span>
            )}

            <div
              className={cn(
                'px-7 pt-12 pb-8',
                plan.variant === 'light' && 'bg-legamio-surface',
                plan.variant === 'cyan' && 'bg-legamio-cyan text-white',
                plan.variant === 'dark' && 'bg-legamio-ink text-white',
              )}
            >
              {!plan.highlight && (
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-3 py-1 text-[12px] font-bold mb-4',
                    plan.variant === 'light' && 'bg-white text-legamio-gray',
                    plan.variant === 'dark' && 'bg-white/10 text-white',
                  )}
                >
                  {plan.badge}
                </span>
              )}

              <h3
                className={cn(
                  'text-2xl font-bold',
                  plan.variant === 'light' ? 'text-legamio-ink' : 'text-white',
                )}
              >
                {plan.name}
              </h3>
              <p
                className={cn(
                  'mt-1 text-sm font-light',
                  plan.variant === 'light'
                    ? 'text-legamio-gray'
                    : 'text-white/80',
                )}
              >
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-2 min-h-[40px]">
                <span
                  className={cn(
                    'text-4xl font-bold tracking-tight',
                    plan.variant === 'light' ? 'text-legamio-ink' : 'text-white',
                  )}
                >
                  {plan.price}
                </span>
                {plan.priceSuffix && (
                  <span
                    className={cn(
                      'text-sm font-light',
                      plan.variant === 'light'
                        ? 'text-legamio-gray'
                        : 'text-white/80',
                    )}
                  >
                    {plan.priceSuffix}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 px-7 py-7 bg-white">
              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[15px] text-legamio-gray"
                  >
                    <span
                      className={cn(
                        'mt-0.5 grid size-5 place-items-center rounded-full',
                        plan.variant === 'cyan'
                          ? 'bg-legamio-cyan-soft text-legamio-cyan'
                          : plan.variant === 'dark'
                            ? 'bg-legamio-ink text-white'
                            : 'bg-legamio-cyan-soft text-legamio-cyan',
                      )}
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                {plan.variant === 'cyan' ? (
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => goToApp('register')}
                    className="!bg-white !text-legamio-cyan !shadow-[0_4px_16px_rgba(0,0,0,0.10)] hover:!brightness-100 hover:!bg-legamio-cyan-soft"
                  >
                    {plan.cta}
                  </Button>
                ) : plan.variant === 'dark' ? (
                  <Button
                    variant="dark"
                    size="lg"
                    fullWidth
                    onClick={() => contactSales()}
                  >
                    {plan.cta}
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="lg"
                    fullWidth
                    onClick={() => goToApp('register')}
                  >
                    {plan.cta}
                  </Button>
                )}
              </div>
            </div>
          </m.div>
        ))}
      </m.div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-legamio-gray">
        {guarantees.map(({ icon: Icon, label }) => (
          <span key={label} className="inline-flex items-center gap-2">
            <Icon className="size-4 text-legamio-cyan" />
            {label}
          </span>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Pricing;
