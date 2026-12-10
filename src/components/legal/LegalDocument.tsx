import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, Mail, ShieldCheck } from 'lucide-react';

import { Badge } from '@/components/ui';
import type { BloqueLegal, SeccionLegal } from '@/data/legal';
import { cn } from '@/lib/utils';

export const CORREO_LEGAL = 'info@legamio.com';

export interface Destacado {
  titulo: string;
  texto: string;
  /** id del numeral al que lleva al hacer clic. */
  ref: string;
}

export interface LegalDocumentProps {
  /** Título de la pestaña del navegador. */
  pageTitle: string;
  /** Título visible: la parte en cursiva va al final. */
  title: string;
  titleItalic: string;
  subtitle: string;
  meta: string;
  destacados: Destacado[];
  /** Encabezado dentro del cuadro (como en el documento original). */
  docEyebrow: string;
  docTitle: string;
  docNote?: ReactNode;
  sections: SeccionLegal[];
  contactNote: string;
}

type Bloque = BloqueLegal | { t: 'ol'; items: string[] };

/** Agrupa los `li` seguidos en una sola lista con literales a., b., c.… */
function agrupar(blocks: BloqueLegal[]): Bloque[] {
  const out: Bloque[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.t === 'li') {
      if (last && last.t === 'ol') last.items.push(b.text);
      else out.push({ t: 'ol', items: [b.text] });
    } else out.push(b);
  }
  return out;
}

function Valor({ text }: { text: string }) {
  if (text === CORREO_LEGAL) {
    return (
      <a
        href={`mailto:${CORREO_LEGAL}`}
        className="text-legamio-ink underline decoration-legamio-cyan underline-offset-4 hover:text-legamio-cyan"
      >
        {text}
      </a>
    );
  }
  return <>{text}</>;
}

function Seccion({ s }: { s: SeccionLegal }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-t`} className="scroll-mt-24 lg:scroll-mt-6">
      <h2 id={`${s.id}-t`} className="flex items-baseline gap-3 text-[19px] font-bold leading-snug text-legamio-ink">
        <span className="shrink-0 font-display text-[22px] font-medium tabular-nums text-legamio-cyan">
          {s.num === 'Anexo' ? 'Anexo' : `${s.num}.`}
        </span>
        <span>{s.title}</span>
      </h2>
      <div className="mt-4 space-y-4 text-[15px] font-light leading-relaxed text-legamio-gray">
        {agrupar(s.blocks).map((b, i) => {
          switch (b.t) {
            case 'ol':
              return (
                <ol key={i} className="list-[lower-alpha] space-y-2 pl-6 marker:font-medium marker:text-legamio-ink">
                  {b.items.map((it) => (
                    <li key={it} className="pl-1">
                      {it}
                    </li>
                  ))}
                </ol>
              );
            case 'h3':
              return (
                <h3 key={i} className="pt-2 text-[15px] font-bold text-legamio-ink">
                  {b.text}
                </h3>
              );
            case 'kv':
              return (
                <p
                  key={i}
                  className="grid gap-0.5 border-l-2 border-legamio-cyan/40 pl-4 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-4"
                >
                  <span className="text-[13px] font-medium uppercase tracking-[0.04em] text-legamio-muted">{b.lead}</span>
                  <span className="text-legamio-ink">
                    <Valor text={b.text} />
                  </span>
                </p>
              );
            case 'p':
              return (
                <p key={i}>
                  {b.lead && <strong className="font-bold text-legamio-ink">{b.lead} </strong>}
                  {b.text}
                </p>
              );
            default:
              return null;
          }
        })}
      </div>
    </section>
  );
}

/**
 * Página de documento legal: encabezado, tres destacados y el texto completo
 * dentro de un cuadro con índice. En escritorio el texto se desplaza dentro
 * del cuadro y el índice marca el numeral que se está leyendo; en móvil el
 * índice es plegable y el texto fluye con la página.
 */
export function LegalDocument(props: LegalDocumentProps) {
  const { sections } = props;
  const contenidoRef = useRef<HTMLDivElement>(null);
  const [activa, setActiva] = useState(sections[0].id);
  const [indiceAbierto, setIndiceAbierto] = useState(false);
  const { hash } = useLocation();

  useEffect(() => {
    const prev = document.title;
    document.title = props.pageTitle;
    return () => {
      document.title = prev;
    };
  }, [props.pageTitle]);

  useEffect(() => {
    const box = contenidoRef.current;
    if (!box) return;
    const onScroll = () => {
      const top = box.scrollTop + 48;
      let actual = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= top) actual = s.id;
      }
      setActiva(actual);
    };
    box.addEventListener('scroll', onScroll, { passive: true });
    return () => box.removeEventListener('scroll', onScroll);
  }, [sections]);

  const irA = (id: string, smooth = true) => {
    const box = contenidoRef.current;
    const el = document.getElementById(id);
    if (!box || !el) return;
    setIndiceAbierto(false);
    if (box.scrollHeight > box.clientHeight + 1) {
      box.scrollTo({ top: el.offsetTop - 24, behavior: smooth ? 'smooth' : 'auto' });
      box.closest('[data-cuadro]')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'nearest' });
    } else {
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    }
    setActiva(id);
  };

  // Enlaces directos a un numeral (p. ej. /tratamiento-de-datos#s23).
  useEffect(() => {
    const id = hash.slice(1);
    if (id && sections.some((s) => s.id === id)) {
      const raf = requestAnimationFrame(() => irA(id, false));
      return () => cancelAnimationFrame(raf);
    }
  }, [hash, sections]);

  return (
    <div className="bg-legamio-surface">
      <div className="mx-auto max-w-[1200px] px-6 pb-20 pt-14 md:pb-28 md:pt-20">
        <header className="max-w-3xl">
          <Badge variant="cyan">Legal</Badge>
          <h1 className="mt-5 font-display text-[36px] font-medium leading-[1.05] tracking-tight text-legamio-ink md:text-[52px]">
            {props.title} <span className="font-display-italic font-normal">{props.titleItalic}</span>
          </h1>
          <p className="mt-4 text-lg font-light text-legamio-gray">{props.subtitle}</p>
          <p className="mt-3 text-[13px] text-legamio-muted">{props.meta}</p>
        </header>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {props.destacados.map((c) => (
            <li key={c.titulo}>
              <button
                type="button"
                onClick={() => irA(c.ref)}
                className="flex h-full w-full items-start gap-3 rounded-2xl border border-legamio-border bg-white p-5 text-left transition-colors hover:border-legamio-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-legamio-cyan"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-legamio-cyan-soft text-legamio-cyan">
                  <ShieldCheck className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-[15px] font-bold text-legamio-ink">{c.titulo}</span>
                  <span className="mt-1 block text-[14px] font-light leading-snug text-legamio-gray">{c.texto}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* El cuadro con el documento completo */}
        <div
          data-cuadro
          className="mt-8 scroll-mt-24 overflow-hidden rounded-[var(--radius-block)] border border-legamio-border bg-white shadow-[0_16px_48px_-24px_rgba(26,26,26,0.18)] lg:grid lg:h-[min(80vh,880px)] lg:grid-cols-[300px_1fr]"
        >
          <nav
            aria-label="Índice del documento"
            className="border-b border-legamio-border bg-legamio-surface/60 lg:overflow-y-auto lg:border-b-0 lg:border-r"
          >
            <button
              type="button"
              aria-expanded={indiceAbierto}
              onClick={() => setIndiceAbierto((v) => !v)}
              className="flex w-full items-center justify-between px-6 py-4 text-[13px] font-bold uppercase tracking-[0.06em] text-legamio-ink lg:hidden"
            >
              Índice · {sections.length} apartados
              <ChevronDown className={cn('size-4 transition-transform', indiceAbierto && 'rotate-180')} aria-hidden />
            </button>
            <p className="hidden px-6 pb-2 pt-6 text-[12px] font-bold uppercase tracking-[0.08em] text-legamio-muted lg:block">
              Índice
            </p>
            <ol className={cn('px-3 pb-4 lg:block', indiceAbierto ? 'block' : 'hidden')}>
              {sections.map((s) => {
                const on = activa === s.id;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => irA(s.id)}
                      aria-current={on ? 'location' : undefined}
                      className={cn(
                        'flex w-full items-baseline gap-2.5 rounded-lg px-3 py-1.5 text-left text-[13.5px] leading-snug transition-colors',
                        'focus-visible:outline-2 focus-visible:outline-legamio-cyan',
                        on
                          ? 'bg-white font-medium text-legamio-ink shadow-[0_1px_4px_rgba(0,0,0,0.06)]'
                          : 'text-legamio-gray hover:bg-white hover:text-legamio-ink',
                      )}
                    >
                      <span
                        className={cn(
                          'w-5 shrink-0 text-right text-[12px] tabular-nums',
                          on ? 'text-legamio-cyan' : 'text-legamio-muted',
                        )}
                      >
                        {s.num === 'Anexo' ? 'A' : s.num}
                      </span>
                      <span>{s.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div
            ref={contenidoRef}
            tabIndex={0}
            aria-label="Texto del documento"
            className="relative space-y-12 px-6 py-8 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-legamio-cyan md:px-12 md:py-12 lg:overflow-y-auto"
          >
            <div className="border-b border-legamio-border pb-8">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-legamio-muted">{props.docEyebrow}</p>
              <p className="mt-1 font-display text-[24px] font-medium leading-tight text-legamio-ink">{props.docTitle}</p>
              {props.docNote && (
                <div className="mt-3 text-[15px] font-light leading-relaxed text-legamio-gray">{props.docNote}</div>
              )}
            </div>
            {sections.map((s) => (
              <Seccion key={s.id} s={s} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl bg-legamio-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <p className="text-[17px] font-bold">¿Tienes preguntas?</p>
            <p className="mt-1 text-[14px] font-light text-legamio-faint">{props.contactNote}</p>
          </div>
          <a
            href={`mailto:${CORREO_LEGAL}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[15px] font-bold text-legamio-ink transition-colors hover:bg-legamio-cyan hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-legamio-cyan"
          >
            <Mail className="size-4" aria-hidden />
            {CORREO_LEGAL}
          </a>
        </div>
      </div>
    </div>
  );
}

export default LegalDocument;
