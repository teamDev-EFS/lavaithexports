import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Img } from '../components/ui/Img';
import { GALLERY, GALLERY_GROUPS, type GalleryGroup } from '../data/content';
import { image } from '../lib/images';
import { Seo, breadcrumbLd } from '../lib/seo';
import { cn } from '../lib/cn';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Gallery', path: '/gallery' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryGroup | 'All'>('All');
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const items = useMemo(() => (filter === 'All' ? GALLERY : GALLERY.filter((g) => g.group === filter)), [filter]);

  const step = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, step]);

  const current = open !== null ? items[open] : null;

  return (
    <>
      <Seo
        title="Gallery: Indian Spices, Crops & Crafts"
        description="Photos of Lavaith Exports products: dehydrated onion and garlic, turmeric, moringa, amla, wheat flour, fields, handicrafts, wooden toys and sarees."
        keywords={['Indian spices photos', 'onion garlic powder images', 'Indian handicrafts gallery', 'wooden toys India', 'handloom sarees']}
        path="/gallery"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        image="gallery-silk-sarees"
        crumbs={crumbs}
        title="Gallery"
        intro="Product samples, fields, ingredients, crafts and the journey to market."
      />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <div role="toolbar" aria-label="Filter photographs" className="scrollbar-none flex gap-2 overflow-x-auto pb-2">
            {(['All', ...GALLERY_GROUPS] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setFilter(g)}
                aria-pressed={filter === g}
                className={cn(
                  'shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300',
                  filter === g ? 'bg-navy-900 text-white' : 'text-navy-900 ring-1 ring-navy-900/12 hover:bg-navy-900/5',
                )}
              >
                {g}
              </button>
            ))}
          </div>

          <ul key={filter} className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
            {items.map((item, i) => (
              <m.li
                key={item.image}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: Math.min(i, 8) * 0.04, ease: EASE }}
                className="break-inside-avoid"
              >
                <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left" aria-label={`Open photograph: ${item.caption}`}>
                  <figure>
                    <div className="overflow-hidden rounded-[1.375rem]">
                      <Img name={item.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
                    </div>
                    <figcaption className="mt-3 flex items-center justify-between gap-3 px-1 text-sm">
                      <span className="font-medium text-navy-900">{item.caption}</span>
                      <span className="shrink-0 text-muted">{item.group}</span>
                    </figcaption>
                  </figure>
                </button>
              </m.li>
            ))}
          </ul>
        </div>
      </section>

      <AnimatePresence>
        {current ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-navy-950/96 backdrop-blur-xl"
            onClick={() => setOpen(null)}
          >
            <div className="flex items-center justify-between p-5 text-white">
              <p className="text-sm text-white/70">
                {open! + 1} of {items.length}
              </p>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                <X size={20} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <m.figure
                  key={current.image}
                  initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex max-h-full flex-col items-center"
                >
                  <img
                    src={image(current.image).src}
                    alt={image(current.image).alt}
                    width={image(current.image).width}
                    height={image(current.image).height}
                    className="max-h-[78dvh] w-auto max-w-full rounded-[1.125rem] object-contain"
                  />
                  <figcaption className="mt-4 text-center font-display text-xl text-white">{current.caption}</figcaption>
                </m.figure>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="absolute left-3 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 sm:flex">
                <ArrowLeft size={20} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="absolute right-3 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 sm:flex">
                <ArrowRight size={20} />
              </button>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
