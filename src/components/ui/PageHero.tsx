import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { CaretRight } from '@phosphor-icons/react';
import { m, useReducedMotion } from 'motion/react';
import { Img } from './Img';
import type { ImageName } from '../../lib/images';
import { cn } from '../../lib/cn';

export type Crumb = { name: string; path: string };

type Props = {
  title: ReactNode;
  intro?: ReactNode;
  image?: ImageName;
  crumbs: Crumb[];
  tone?: 'navy' | 'vedic';
  children?: ReactNode;
  align?: 'bottom' | 'center';
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function Breadcrumbs({ crumbs, tone = 'light' }: { crumbs: Crumb[]; tone?: 'light' | 'dark' }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn('flex flex-wrap items-center gap-1.5 text-[0.8125rem]', tone === 'light' ? 'text-white/70' : 'text-muted')}>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={tone === 'light' ? 'text-white' : 'text-navy-900'}>
                  {c.name}
                </span>
              ) : (
                <>
                  <Link to={c.path} className={cn('transition-colors', tone === 'light' ? 'hover:text-white' : 'hover:text-navy-900')}>
                    {c.name}
                  </Link>
                  <CaretRight size={11} weight="bold" aria-hidden className="opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Interior page hero: full-bleed photograph under a brand-tinted scrim. */
export function PageHero({ title, intro, image, crumbs, tone = 'navy', children }: Props) {
  const reduce = useReducedMotion();
  const scrim =
    tone === 'vedic'
      ? 'bg-[linear-gradient(100deg,rgba(42,13,16,0.94)_0%,rgba(63,21,25,0.78)_45%,rgba(63,21,25,0.35)_100%)]'
      : 'bg-[linear-gradient(100deg,rgba(6,26,51,0.94)_0%,rgba(11,42,80,0.78)_45%,rgba(11,42,80,0.3)_100%)]';
  return (
    <section className={cn('relative isolate overflow-hidden text-white', tone === 'vedic' ? 'bg-vedic-950' : 'bg-navy-950')}>
      {image ? (
        <div className="absolute inset-0 -z-10">
          <Img name={image} priority sizes="100vw" className="h-full w-full animate-kenburns object-cover" />
        </div>
      ) : null}
      <div className={cn('absolute inset-0 -z-10', scrim)} />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-black/25 to-transparent" />
      <div className="container-x flex min-h-[30rem] flex-col justify-end pt-40 pb-16 md:min-h-[34rem] md:pb-20">
        <m.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE }}
          className="max-w-3xl"
        >
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="mt-6 text-[2.75rem] leading-[1.05] text-white sm:text-6xl lg:text-[4.25rem]">{title}</h1>
          {intro ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p> : null}
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </m.div>
      </div>
    </section>
  );
}
