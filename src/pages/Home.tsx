import { useRef } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boat,
  Check,
  ClipboardText,
  EnvelopeSimple,
  Files,
  Flask,
  Handshake,
  Leaf,
  Package,
  Plant,
  Scales,
  ShieldCheck,
  Sparkle,
  Stack,
  UsersThree,
} from '@phosphor-icons/react';
import { HomeHero } from '../components/home/HomeHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonLink, TextLink } from '../components/ui/Button';
import { ProductCard } from '../components/product/ProductCard';
import { QuoteForm } from '../components/forms/QuoteForm';
import { CATEGORIES, categoryPath, featuredProducts, productsIn, type CategorySlug } from '../data/products';
import { NAV_SERVICES, PROCESS_STEPS, VEDIC_PATH, WHY_LAVAITH } from '../data/content';
import { INSIGHTS } from '../data/insights';
import { SITE } from '../config/site';
import { Seo, organizationLd, websiteLd } from '../lib/seo';
import { cn } from '../lib/cn';
import { formatDate } from '../lib/format';

export default function Home() {
  return (
    <>
      <Seo
        title={`${SITE.legalName} | From Indian Roots to Global Routes`}
        description="Lavaith Exports LLP connects global buyers with Indian wheat, flour, turmeric, spices, dehydrated onion and garlic powder, moringa, amla, handicrafts and handloom sarees."
        path="/"
        jsonLd={[organizationLd(), websiteLd()]}
      />
      <HomeHero />
      <FactsStrip />
      <Heritage />
      <CategoryBento />
      <WhyLavaith />
      <FeaturedProducts />
      <Process />
      <VedicBand />
      <QuoteSection />
      <InsightsPreview />
    </>
  );
}

function FactsStrip() {
  const facts = [
    { value: 'Kesur, MP', text: 'Rooted in a family farming tradition in Madhya Pradesh' },
    { value: '5 categories', text: 'From grains and spices to handloom textiles' },
    { value: 'Whole & powdered', text: 'Formats agreed to your specification' },
    { value: 'FOB & CIF', text: 'Shipment terms agreed for each order' },
  ];
  return (
    <section aria-label="At a glance" className="relative z-10 -mt-16 md:-mt-20">
      <div className="container-x">
        <Reveal className="bezel bg-white/70 backdrop-blur-none">
          <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.value}
                className={cn(
                  'rounded-[1.375rem] p-6 md:p-7',
                  i === 0 ? 'bg-navy-900 text-white' : 'bg-white shadow-[0_1px_0_rgba(255,255,255,0.8)_inset]',
                )}
              >
                <p className={cn('font-display text-[1.75rem] leading-none whitespace-nowrap xl:text-[2rem]', i === 0 ? 'text-gold-300' : 'text-navy-900')}>{f.value}</p>
                <p className={cn('mt-3 text-[0.9rem] leading-relaxed', i === 0 ? 'text-white/75' : 'text-muted')}>{f.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Heritage() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-[1.75rem]">
            <Img name="green-farmland-india" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] w-full object-cover md:aspect-[5/5]" />
          </div>
          <div className="absolute -right-4 -bottom-12 hidden w-52 overflow-hidden rounded-[1.375rem] ring-8 ring-paper md:block lg:-right-10 lg:w-60">
            <Img name="onions-at-harvest" sizes="240px" className="aspect-[3/4] w-full object-cover" />
          </div>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">
              A heritage of the land.
              <br />
              <em className="text-gold-700">A vision for the world.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-ink/80">
              Our journey begins in Kesur, Madhya Pradesh, where our family’s connection to farming has shaped our respect for the land, its seasons and
              the people who cultivate it.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              Lavaith Exports LLP aims to build a bridge between this agricultural heritage and global markets through responsible sourcing, thoughtful
              processing and professional export relationships. From whole commodities and powdered ingredients to handcrafted products and handloom
              textiles, we represent the diversity of India with care, transparency and pride.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <TextLink to="/about">Read our story</TextLink>
              <TextLink to="/farms-and-sourcing">How we source</TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const BENTO: Array<{ slug: CategorySlug; span: string; tall?: boolean }> = [
  { slug: 'plant-based-powders', span: 'lg:col-span-7 lg:row-span-2', tall: true },
  { slug: 'spices-and-seasonings', span: 'lg:col-span-5' },
  { slug: 'agricultural-commodities-and-flours', span: 'lg:col-span-5' },
  { slug: 'indian-handicrafts', span: 'lg:col-span-6' },
  { slug: 'handloom-sarees', span: 'lg:col-span-6' },
];

function CategoryBento() {
  return (
    <section className="bg-mist py-24 md:py-32">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">Explore our product categories</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Agricultural products, traditional Indian spices, plant-based powders, handicrafts and handloom sarees for international buyers seeking
              a clear Indian origin and a dependable business approach.
            </p>
          </div>
          <TextLink to="/products">View all products</TextLink>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-4 lg:auto-rows-[17rem] lg:grid-cols-12">
          {BENTO.map((b, i) => {
            const c = CATEGORIES.find((x) => x.slug === b.slug)!;
            const items = productsIn(c.slug);
            return (
              <Reveal key={c.slug} delay={i * 0.06} className={cn('h-72 lg:h-auto', b.span, b.tall && 'h-[26rem]')}>
                <Link to={categoryPath(c.slug)} className="group relative block h-full overflow-hidden rounded-[1.75rem]">
                  <Img
                    name={c.image}
                    sizes={b.tall ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 42vw, 100vw'}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,26,51,0)_25%,rgba(6,26,51,0.88)_100%)]" />
                  <span className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md transition-all duration-500 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <ArrowUpRight size={18} weight="bold" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                    <h3 className={cn('leading-tight text-white', b.tall ? 'text-4xl md:text-[2.75rem]' : 'text-3xl')}>{c.name}</h3>
                    <p className="mt-2 text-[0.925rem] text-white/75">{items.length > 1 ? items.map((p) => p.name).join(', ') : c.short}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const WHY_ICONS = [UsersThree, Plant, Stack, ClipboardText, Package, Handshake];

function WhyLavaith() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">Why buyers choose Lavaith Exports</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                A dependable, relationship-led partner for products with a clear Indian origin.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 hidden overflow-hidden rounded-[1.75rem] lg:block">
              <Img name="grain-and-spice-sacks" sizes="40vw" className="aspect-[16/11] w-full object-cover" />
            </Reveal>
          </div>
        </div>
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
          {WHY_LAVAITH.map((item, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.08}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                  <Icon size={26} weight="light" />
                </span>
                <h3 className="mt-6 text-[1.65rem] leading-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 760), behavior: 'smooth' });
  };
  return (
    <section className="overflow-hidden bg-mist py-24 md:py-32">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <h2 className="max-w-2xl text-[2.5rem] leading-[1.08] md:text-[3.5rem]">Products buyers ask us about</h2>
        </Reveal>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Scroll products left" className="flex h-12 w-12 items-center justify-center rounded-full bg-white ring-1 ring-navy-900/10 transition-colors hover:bg-navy-900 hover:text-white">
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Scroll products right" className="flex h-12 w-12 items-center justify-center rounded-full bg-white ring-1 ring-navy-900/10 transition-colors hover:bg-navy-900 hover:text-white">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="scrollbar-none mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-[max(2.5rem,calc((100vw_-_82.5rem)/2_+_2.5rem))] lg:px-[max(2.5rem,calc((100vw_-_82.5rem)/2_+_2.5rem))]"
      >
        {featuredProducts().map((p) => (
          <div key={p.slug} className="w-[19rem] shrink-0 snap-start sm:w-[22rem]">
            <ProductCard product={p} sizes="352px" />
          </div>
        ))}
      </div>
    </section>
  );
}

const STEP_ICONS = [EnvelopeSimple, ClipboardText, Flask, Scales, Files, Boat];

function Process() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">From enquiry to shipment</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Specifications are agreed before order confirmation, so every shipment matches what you expect.</p>
        </Reveal>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          <span aria-hidden className="absolute top-7 right-[8%] left-[8%] hidden h-px bg-gradient-to-r from-gold-400/0 via-gold-400/70 to-gold-400/0 lg:block" />
          {PROCESS_STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <Reveal as="li" key={step.title} delay={i * 0.07} className="relative flex gap-5 lg:block">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 ring-1 ring-navy-900/10 shadow-[0_10px_30px_-18px_rgba(11,42,80,0.6)]">
                  <Icon size={24} weight="light" />
                </span>
                <div>
                  <h3 className="text-[1.5rem] leading-tight lg:mt-6">{step.title}</h3>
                  <p className="mt-2 text-[0.925rem] leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
        <Reveal className="mt-14">
          <TextLink to="/export-services">Explore our export services</TextLink>
        </Reveal>
      </div>
    </section>
  );
}

function VedicBand() {
  return (
    <section className="relative isolate overflow-hidden bg-vedic-950 text-white">
      <div className="absolute inset-0 -z-10">
        <Img name="brass-oil-lamps" sizes="100vw" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(42,13,16,0.96)_0%,rgba(63,21,25,0.85)_45%,rgba(63,21,25,0.4)_100%)]" />
      <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <span className="eyebrow bg-saffron-500/15 text-saffron-400 ring-1 ring-saffron-400/30">
            <Sparkle size={12} weight="fill" /> A separate service
          </span>
          <h2 className="mt-7 text-[2.5rem] leading-[1.08] text-white md:text-[3.5rem]">Vedic Pooja, Astrology &amp; Vastu</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Alongside our export business, we arrange traditional Vedic Pooja ceremonies, Vedic Astrology consultations and Vastu guidance for homes and workplaces.
          </p>
          <div className="mt-10">
            <ButtonLink to={VEDIC_PATH} variant="vedic" size="lg">
              Explore Vedic Services
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
          <ul className="space-y-4">
            {NAV_SERVICES.vedic.map((s) => (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className="flex items-center justify-between rounded-full bg-white/6 py-3 pr-3 pl-6 ring-1 ring-white/12 backdrop-blur-sm transition-colors hover:bg-white/12"
                >
                  <span className="font-display text-2xl">{s.label}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron-500/20 text-saffron-400">
                    <Leaf size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function QuoteSection() {
  const include = ['Product and preferred form', 'Quantity and order frequency', 'Destination country and port', 'Packaging and specifications'];
  return (
    <section id="quote" className="relative overflow-hidden bg-navy-900 py-24 text-white md:py-32">
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-gold-500/10 blur-3xl" aria-hidden />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="text-[2.5rem] leading-[1.08] text-white md:text-[3.25rem]">Looking for Indian products for your market?</h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">
            Share the product, quantity, destination country and any specifications you require. Our team will review your enquiry and respond with
            availability, indicative commercial details and next steps.
          </p>
          <ul className="mt-10 space-y-4">
            {include.map((t) => (
              <li key={t} className="flex items-center gap-4 text-white/85">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500/20 text-gold-300">
                  <Check size={14} weight="bold" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-12 flex items-center gap-4 rounded-[1.375rem] bg-white/5 p-5 ring-1 ring-white/10">
            <ShieldCheck size={28} weight="light" className="shrink-0 text-gold-300" />
            <p className="text-sm leading-relaxed text-white/70">
              Prefer email? Write to{' '}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-white underline decoration-gold-400 underline-offset-4">
                {SITE.email}
              </a>
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="bezel-dark">
            <div className="rounded-[1.375rem] bg-white p-6 text-ink md:p-9">
              <h3 className="text-3xl">Request a quote</h3>
              <p className="mt-2 text-sm text-muted">Takes about two minutes. For detailed requirements use the full quote form.</p>
              <QuoteForm variant="compact" className="mt-8" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InsightsPreview() {
  const [lead, ...rest] = INSIGHTS;
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">Insights for importers</h2>
          <TextLink to="/insights">All insights</TextLink>
        </Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Link to={`/insights/${lead.slug}`} className="group block">
              <div className="overflow-hidden rounded-[1.75rem]">
                <Img name={lead.image} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
              </div>
              <p className="mt-6 text-[0.8125rem] font-semibold text-gold-700">
                {lead.topic} <span className="mx-2 text-line">|</span> <span className="font-medium text-muted">{formatDate(lead.date)}</span>
              </p>
              <h3 className="mt-3 text-[2rem] leading-tight transition-colors group-hover:text-navy-700 md:text-[2.4rem]">{lead.title}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{lead.excerpt}</p>
            </Link>
          </Reveal>
          <ul className="space-y-8 lg:col-span-5">
            {rest.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={i * 0.06}>
                <Link to={`/insights/${post.slug}`} className="group grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:grid-cols-[9rem_1fr]">
                  <div className="overflow-hidden rounded-[1.125rem]">
                    <Img name={post.image} sizes="144px" className="aspect-square w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]" />
                  </div>
                  <div>
                    <p className="text-[0.75rem] font-semibold text-gold-700">{post.topic}</p>
                    <h3 className="mt-1.5 text-[1.35rem] leading-snug transition-colors group-hover:text-navy-700">{post.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
