import { useCallback, useEffect, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { Img } from '../ui/Img';
import { ButtonLink } from '../ui/Button';
import type { ImageName } from '../../lib/images';
import { cn } from '../../lib/cn';

const SLIDES: Array<{ image: ImageName; label: string }> = [
  { image: 'hero-golden-wheat-field', label: 'Agricultural commodities' },
  { image: 'hero-indian-spice-mounds', label: 'Spices & seasonings' },
  { image: 'hero-handloom-silk-sarees', label: 'Handloom sarees' },
  { image: 'hero-container-ship-at-sea', label: 'Global routes' },
];

const INTERVAL = 7000;
const EASE = [0.16, 1, 0.3, 1] as const;

export function HomeHero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    const i = (next + SLIDES.length) % SLIDES.length;
    setLoaded((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
    setIndex(i);
  }, []);

  // Warm the next slide shortly after first paint so transitions never show an empty frame.
  useEffect(() => {
    const t = window.setTimeout(() => setLoaded((prev) => new Set(prev).add(1)), 1800);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, reduce, paused, go]);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (index + 1 < SLIDES.length) setLoaded((prev) => (prev.has(index + 1) ? prev : new Set(prev).add(index + 1)));
  }, [index]);

  return (
    <section aria-roledescription="carousel" aria-label="Lavaith Exports highlights" className="relative isolate min-h-[100dvh] overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 -z-10">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.image}
            aria-hidden={i !== index}
            className={cn('absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]', i === index ? 'opacity-100' : 'opacity-0')}
          >
            {loaded.has(i) ? (
              <Img
                name={slide.image}
                priority={i === 0}
                sizes="100vw"
                decorative={i !== 0}
                className={cn(
                  'h-full w-full object-cover transition-transform duration-[9000ms] ease-out',
                  i === index && !reduce ? 'scale-100' : 'scale-[1.08]',
                )}
              />
            ) : null}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgba(6,26,51,0.92)_0%,rgba(6,26,51,0.7)_38%,rgba(6,26,51,0.25)_70%,rgba(6,26,51,0.1)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-navy-950/85 to-transparent" />

      <div className="container-x flex min-h-[100dvh] flex-col justify-end pt-36 pb-36 md:pb-44">
        <m.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
          className="max-w-3xl"
        >
          <span className="eyebrow bg-white/8 text-gold-300 ring-1 ring-white/15 backdrop-blur-sm">
            <span className="h-px w-5 bg-gold-400" aria-hidden />
            Lavaith Exports LLP
          </span>
          <h1 className="mt-7 text-[2.55rem] leading-[1.04] font-medium text-white min-[400px]:text-[2.8rem] sm:text-7xl lg:text-[5.5rem]">
            From Indian Roots
            <br />
            to <em className="pr-1 text-gold-300">Global Routes</em>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            Connecting the richness of India’s farms, flavours and craftsmanship with markets around the world.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/products" variant="gold" size="lg">
              Explore Our Products
            </ButtonLink>
            <ButtonLink to="/request-a-quote" variant="outline-light" size="lg">
              Request a Quote
            </ButtonLink>
          </div>
        </m.div>
      </div>

      <div className="absolute inset-x-0 bottom-24 md:bottom-28">
        <div className="container-x flex items-center justify-between gap-6">
          <div role="tablist" aria-label="Choose slide" className="hidden flex-1 grid-cols-4 gap-5 md:grid lg:max-w-2xl">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.label}
                role="tab"
                aria-selected={i === index}
                onClick={() => go(i)}
                className="group text-left"
              >
                <span className="block h-px w-full overflow-hidden bg-white/20">
                  <span
                    key={i === index ? `active-${index}` : 'idle'}
                    className={cn(
                      'block h-full origin-left bg-gold-400',
                      i === index ? (reduce || paused ? 'scale-x-100' : 'animate-[progress_7s_linear_forwards]') : i < index ? 'scale-x-100 opacity-40' : 'scale-x-0',
                    )}
                  />
                </span>
                <span className={cn('mt-3 block text-[0.8rem] font-medium transition-colors', i === index ? 'text-white' : 'text-white/55 group-hover:text-white/80')}>
                  {slide.label}
                </span>
              </button>
            ))}
          </div>
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white/10"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white/10"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
