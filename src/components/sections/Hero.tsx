import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

import { Badge, Button } from '@/components/ui';
import { goToApp } from '@/lib/config';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import LitigaCarousel from '@/components/sections/LitigaCarousel';

const HERO_PHRASES = [
  'analizar la demanda',
  'sugerir tu estrategia',
  'preparar la audiencia',
  'construir tu alegato',
  'operar con seguridad',
  'tener claridad legal',
  'contratos a tu medida',
  'cumplir la norma',
  'resolver tus dudas',
  'prevenir riesgos',
  'firmar con confianza',
  'negociar con respaldo',
  'auditar con certeza',
];

/**
 * Frase rotativa del título: cambia cada 4 segundos con una transición vertical.
 * El subrayado cyan se adapta al ancho de la palabra activa. Respeta
 * prefers-reduced-motion mostrando una frase fija.
 */
function RotatingPhrase({
  phrases,
  interval = 4000,
}: {
  phrases: string[];
  interval?: number;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % phrases.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [phrases.length, interval, reduce]);

  return (
    <span className="relative inline-block align-baseline">
      <span
        className="relative z-10 inline-block overflow-hidden pb-[0.18em] -mb-[0.18em] font-display-italic font-normal"
        style={{ color: '#B355E8' }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={phrases[index]}
            initial={reduce ? false : { opacity: 0, y: '0.5em' }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: '-0.5em' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block whitespace-nowrap"
          >
            {phrases[index]}
          </m.span>
        </AnimatePresence>
      </span>
      <svg
        aria-hidden
        viewBox="0 0 300 12"
        preserveAspectRatio="none"
        className="absolute -bottom-1 left-0 w-full h-[10px] text-[#ECD155]"
      >
        <m.path
          d="M2 8 C 60 2, 150 12, 298 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

export function Hero() {
  const { ref: socialRef, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const count = useCountUp(2000, inView, 1800);
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 md:pt-20 md:pb-24">
      {/* Grilla editorial sutil — sensación de página de diario jurídico */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1A1A1A 1px, transparent 1px)',
          backgroundSize: '8.333% 100%',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-1 lg:grid-cols-2 items-center gap-12 px-6">
        <m.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col gap-7"
        >
          <m.div variants={fadeInUp}>
            <Badge
              variant="cyan"
              dot
              className="text-base! px-4! py-1.5!"
            >
              Inteligencia Legal Colombiana
            </Badge>
          </m.div>

          <m.h1
            variants={fadeInUp}
            className="font-display text-[40px] md:text-[64px] font-medium leading-[1.02] tracking-tight text-legamio-ink"
          >
            Tu aliado legal para{' '}
            <RotatingPhrase phrases={HERO_PHRASES} />

          </m.h1>

          <m.p
            variants={fadeInUp}
            className="max-w-[500px] text-lg md:text-xl font-light text-legamio-gray leading-relaxed"
          >
            Analiza expedientes y sugiere estrategias en cada etapa del proceso
            con Legamio Litiga, genera contratos a la medida y audita con Smart
            Due Diligence. Inteligencia legal para abogados y empresas.
          </m.p>

          <m.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" />}
              onClick={() => goToApp('register')}
            >
              Empieza gratis
            </Button>
            <Button
              variant="ghost"
              size="lg"
              leftIcon={<PlayCircle className="size-5" />}
              onClick={() => navigate('/#chat-ia')}
            >
              Ver demo
            </Button>
          </m.div>

          <m.div
            ref={socialRef}
            variants={fadeInUp}
            className="mt-2 grid grid-cols-2 gap-x-8 gap-y-2 max-w-md"
          >
            <div className="border-l-2 border-legamio-cyan pl-4">
              <p className="font-display text-[36px] md:text-[40px] font-medium leading-none text-legamio-ink tracking-tight">
                {count.toLocaleString('es-CO')}
                <span className="font-display-italic text-legamio-cyan">+</span>
              </p>
              <p className="mt-2 text-[13px] uppercase tracking-[0.08em] text-legamio-gray">
                Empresas activas
              </p>
            </div>
            <div className="border-l-2 border-legamio-ink pl-4">
              <p className="font-display text-[36px] md:text-[40px] font-medium leading-none text-legamio-ink tracking-tight">
                12<span className="font-display-italic text-legamio-gray">s</span>
              </p>
              <p className="mt-2 text-[13px] uppercase tracking-[0.08em] text-legamio-gray">
                Contrato promedio
              </p>
            </div>
          </m.div>
        </m.div>

        {/* Litiga por dentro: capturas del producto en un marco de navegador */}
        <div className="relative lg:-mr-6 xl:-mr-10">
          {/* Halo cyan dominante + halo magenta sutil de balance cromático */}
          <div
            aria-hidden
            className="absolute -top-14 -right-16 size-96 rounded-full blur-3xl"
            style={{ backgroundColor: '#21C2FF', opacity: 0.22 }}
          />
          <div
            aria-hidden
            className="absolute -bottom-16 -left-8 size-64 rounded-full blur-3xl"
            style={{ backgroundColor: '#FF6BFF', opacity: 0.12 }}
          />

          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <LitigaCarousel />
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
