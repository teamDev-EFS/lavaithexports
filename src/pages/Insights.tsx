import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from '@phosphor-icons/react';
import { m, useReducedMotion } from 'motion/react';
import { Breadcrumbs } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonLink } from '../components/ui/Button';
import { INSIGHTS } from '../data/insights';
import { Seo, breadcrumbLd } from '../lib/seo';
import { formatDate } from '../lib/format';
import { cn } from '../lib/cn';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Insights', path: '/insights' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Insights() {
  const reduce = useReducedMotion();
  const [featured, ...others] = INSIGHTS;
  const topics = useMemo(() => ['All', ...Array.from(new Set(INSIGHTS.map((i) => i.topic)))], []);
  const [topic, setTopic] = useState('All');
  const visible = topic === 'All' ? others : INSIGHTS.filter((i) => i.topic === topic);

  return (
    <>
      <Seo
        title="Export Insights for Importers"
        description="Practical guides for importers: dehydrated onion and garlic specifications, turmeric grades, writing an export enquiry and FOB vs CIF shipment terms."
        keywords={['import from India guide', 'dehydrated onion specifications', 'turmeric curcumin importers', 'FOB vs CIF India', 'export enquiry template']}
        path="/insights"
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-gold-500/10 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-navy-600/30 blur-3xl" aria-hidden />
        <div className="container-x relative grid items-end gap-12 pt-40 pb-20 lg:grid-cols-12 lg:pb-24">
          <m.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="lg:col-span-5"
          >
            <Breadcrumbs crumbs={crumbs} />
            <h1 className="mt-6 text-[3rem] leading-[1.02] text-white sm:text-6xl lg:text-[4.5rem]">Insights</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
              Practical notes for importers on the products we trade, the specifications that matter and how exporting from India works.
            </p>
            <p className="mt-8 text-sm text-white/55">
              {INSIGHTS.length} articles. New guides are added as we publish them.
            </p>
          </m.div>

          <m.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <Link to={`/insights/${featured.slug}`} className="group block bezel-dark">
              <article className="overflow-hidden rounded-[1.375rem] bg-white text-ink">
                <div className="relative overflow-hidden">
                  <Img
                    name={featured.image}
                    priority
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-end justify-between gap-6 p-6 md:p-8">
                  <div>
                    <p className="text-[0.8125rem] font-semibold text-gold-700">
                      Featured <span className="mx-2 text-line">|</span> {featured.topic}
                    </p>
                    <h2 className="mt-2 text-[1.75rem] leading-tight transition-colors group-hover:text-navy-700 md:text-[2.1rem]">{featured.title}</h2>
                    <p className="mt-3 line-clamp-2 leading-relaxed text-muted">{featured.excerpt}</p>
                  </div>
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-300 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:flex">
                    <ArrowUpRight size={18} weight="bold" />
                  </span>
                </div>
              </article>
            </Link>
          </m.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[2.25rem] leading-[1.08] md:text-[3rem]">{topic === 'All' ? 'More articles' : topic}</h2>
            <div role="toolbar" aria-label="Filter articles by topic" className="scrollbar-none flex gap-2 overflow-x-auto">
              {topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={cn(
                    'shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300',
                    topic === t ? 'bg-navy-900 text-white' : 'text-navy-900 ring-1 ring-navy-900/12 hover:bg-navy-900/5',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div key={topic} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link to={`/insights/${post.slug}`} className="group block h-full bezel">
                  <article className="flex h-full flex-col overflow-hidden bezel-core">
                    <div className="overflow-hidden rounded-t-[1.375rem]">
                      <Img
                        name={post.image}
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[0.75rem] font-semibold tracking-[0.12em] text-gold-700 uppercase">{post.topic}</p>
                      <h3 className="mt-2 text-[1.6rem] leading-snug transition-colors group-hover:text-navy-700">{post.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
                      <p className="mt-auto pt-6 text-[0.8125rem] text-muted">
                        {formatDate(post.date)}, {post.readMinutes} min read
                      </p>
                    </div>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <Reveal className="flex flex-col items-start justify-between gap-8 rounded-[1.75rem] bg-navy-900 p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <h2 className="text-[2rem] leading-tight text-white md:text-[2.5rem]">Have a question about a product or a shipment?</h2>
              <p className="mt-3 text-white/75">Tell us the product, quantity and destination and our team will reply with next steps.</p>
            </div>
            <ButtonLink to="/request-a-quote" variant="gold" size="lg">
              Request a Quote
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
