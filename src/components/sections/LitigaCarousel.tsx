import { useRef, useState, type FocusEvent, type KeyboardEvent, type TouchEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react';

import {
  LITIGA_SLIDE_HEIGHT,
  LITIGA_SLIDE_WIDTH,
  litigaSlides,
} from '@/data/litigaSlides';
import { cn } from '@/lib/utils';

/** Tiempo que permanece cada imagen antes de pasar a la siguiente. */
const AUTOPLAY_MS = 5000;
/** Distancia mínima (px) del gesto de deslizar para cambiar de imagen. */
const SWIPE_PX = 40;

/**
 * Carrusel «Litiga por dentro»: capturas reales del producto dentro de un
 * marco de navegador dibujado con CSS.
 *
 * - Autoplay cada 5 s con barra de progreso en la base del marco.
 * - Se pausa al pasar el ratón, al enfocar con teclado, al tocar en móvil y
 *   siempre con prefers-reduced-motion (que además cambia el deslizamiento
 *   por un fundido).
 * - Flechas, puntos, teclado (← →) y deslizar con el dedo.
 */
export function LitigaCarousel() {
  const reduce = useReducedMotion() ?? false;
  const total = litigaSlides.length;

  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [touched, setTouched] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const paused = reduce || hovered || keyboardFocus || touched;

  const goTo = (i: number) => setIndex(((i % total) + total) % total);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  // Solo el foco de teclado pausa (un clic con el ratón ya pausa por hover).
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (e.target.matches(':focus-visible')) setKeyboardFocus(true);
  };
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setKeyboardFocus(false);
    }
  };

  // En móvil, tocar el carrusel lo deja en pausa; deslizar cambia de imagen.
  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouched(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    const end = e.changedTouches[0]?.clientX;
    if (start == null || end == null) return;
    const dx = end - start;
    if (Math.abs(dx) < SWIPE_PX) return;
    if (dx < 0) next();
    else prev();
  };

  const current = litigaSlides[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Litiga por dentro"
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative mx-auto w-full max-w-[924px]"
    >
      {/* Marco de navegador */}
      <div
        className={cn(
          'relative overflow-hidden rounded-[12px] border border-legamio-border bg-white',
          'shadow-[0_40px_80px_-24px_rgba(26,26,26,0.30),0_16px_32px_-16px_rgba(26,26,26,0.14)]',
          'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'lg:[transform:perspective(1400px)_rotateY(-5deg)] lg:hover:[transform:perspective(1400px)_rotateY(0deg)]',
          'lg:focus-within:[transform:perspective(1400px)_rotateY(0deg)]',
        )}
      >
        <div className="flex h-9 items-center gap-3 border-b border-legamio-border bg-legamio-surface px-3.5">
          <div className="flex w-12 shrink-0 items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#D9D9D9]" />
            <span className="size-2.5 rounded-full bg-[#D9D9D9]" />
            <span className="size-2.5 rounded-full bg-[#D9D9D9]" />
          </div>
          <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-full border border-legamio-border bg-white px-3 py-0.5 text-[11px] text-legamio-muted">
            <Lock className="size-3 shrink-0" aria-hidden />
            <span className="truncate">legamio.com.co</span>
          </div>
          <div className="w-12 shrink-0" aria-hidden />
        </div>

        {/* Ventana de imágenes: relación de aspecto fija, sin saltos de altura */}
        <div
          tabIndex={0}
          aria-label="Imágenes de Litiga. Usa las flechas izquierda y derecha para cambiar."
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative overflow-hidden bg-white outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-legamio-cyan"
          style={{ aspectRatio: `${LITIGA_SLIDE_WIDTH} / ${LITIGA_SLIDE_HEIGHT}` }}
        >
          <div
            aria-live={paused ? 'polite' : 'off'}
            className={cn(
              'h-full',
              reduce
                ? 'relative'
                : 'flex transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
            )}
            style={reduce ? undefined : { transform: `translateX(-${index * 100}%)` }}
          >
            {litigaSlides.map((slide, i) => {
              const active = i === index;
              return (
                <div
                  key={slide.archivo}
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${i + 1} de ${total}: ${slide.rotulo}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={cn(
                    'h-full w-full',
                    reduce
                      ? cn('litiga-fade absolute inset-0', active ? 'opacity-100' : 'opacity-0')
                      : 'shrink-0',
                  )}
                >
                  <picture>
                    <source type="image/webp" srcSet={`/litiga/${slide.archivo}.webp`} />
                    <img
                      src={`/litiga/${slide.archivo}.png`}
                      alt={slide.alt}
                      width={LITIGA_SLIDE_WIDTH}
                      height={LITIGA_SLIDE_HEIGHT}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : undefined}
                      decoding="async"
                      draggable={false}
                      className="h-full w-full select-none object-contain"
                    />
                  </picture>
                </div>
              );
            })}
          </div>
        </div>

        {/* Barra de progreso del autoplay */}
        {!reduce && (
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-legamio-cyan/10" aria-hidden>
            <span
              key={index}
              className="litiga-progress block h-full bg-legamio-cyan"
              style={{
                animationDuration: `${AUTOPLAY_MS}ms`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
              onAnimationEnd={next}
            />
          </div>
        )}
      </div>

      {/* Rótulo */}
      <p className="mt-5 flex min-h-[2.75rem] items-baseline gap-3 text-[15px] leading-snug text-legamio-ink">
        <span className="shrink-0 text-[12px] font-bold tabular-nums tracking-[0.06em] text-legamio-cyan">
          {index + 1} / {total}
        </span>
        <span>{current.rotulo}</span>
      </p>

      {/* Controles */}
      <div className="mt-2 flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center">
          {litigaSlides.map((slide, i) => {
            const active = i === index;
            return (
              <button
                key={slide.archivo}
                type="button"
                aria-label={slide.rotulo}
                aria-current={active ? 'true' : undefined}
                onClick={() => goTo(i)}
                className="group/dot grid h-8 place-items-center px-1 outline-none"
              >
                <span
                  className={cn(
                    'block h-1.5 rounded-full transition-all duration-300',
                    'group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-legamio-cyan group-focus-visible/dot:ring-offset-2',
                    active
                      ? 'w-6 bg-legamio-cyan'
                      : 'w-1.5 bg-[#D0D0D0] group-hover/dot:bg-legamio-gray',
                  )}
                />
              </button>
            );
          })}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={prev}
            className="grid size-9 place-items-center rounded-full border border-legamio-border bg-white text-legamio-ink transition-colors hover:border-legamio-cyan hover:text-legamio-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-legamio-cyan"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Imagen siguiente"
            onClick={next}
            className="grid size-9 place-items-center rounded-full border border-legamio-border bg-white text-legamio-ink transition-colors hover:border-legamio-cyan hover:text-legamio-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-legamio-cyan"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default LitigaCarousel;
