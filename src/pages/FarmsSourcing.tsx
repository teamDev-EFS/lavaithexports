import { Barcode, Leaf, Package, Plant } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { TextLink } from '../components/ui/Button';
import { Seo, breadcrumbLd } from '../lib/seo';
import type { ImageName } from '../lib/images';
import { cn } from '../lib/cn';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Farms & Sourcing', path: '/farms-and-sourcing' },
];

const SOURCES: Array<{ title: string; text: string; image?: ImageName; span: string; large?: boolean }> = [
  {
    title: 'Grown on our family’s land',
    text: 'Agricultural products from our family’s farms in Kesur, where we know the soil, the seasons and the people who work it.',
        span: 'lg:col-span-7 lg:row-span-2',
    large: true,
  },
  {
    title: 'From partner farmers and processors',
    text: 'Selected produce and ingredients from farmers and processors we work with across India.',
    image: 'farms-spice-stall',
    span: 'lg:col-span-5',
  },
  {
    title: 'Made by India’s artisans',
    text: 'Handicrafts, wooden toys and handloom textiles from the communities whose skills and traditions they carry.',
    image: 'farms-artisan-collage',
    span: 'lg:col-span-5',
  },
];

const JOURNEY = [
  { title: 'Cultivation', text: 'Responsible farming practices and careful use of land, water and other resources.', Icon: Plant },
  { title: 'Selection', text: 'Produce and products chosen against the specification agreed with each buyer.', Icon: Leaf },
  { title: 'Processing', text: 'Cleaning, drying, milling or finishing appropriate to each product and format.', Icon: Package },
  { title: 'Traceability', text: 'Records of origin, processing and packing kept so that each lot can be accounted for.', Icon: Barcode },
];

export default function FarmsSourcing() {
  return (
    <>
      <Seo
        title="Farm-Sourced Indian Produce from Kesur, MP"
        description="How Lavaith Exports grows, sources, processes and packs wheat, onion, garlic and spices from family farms in Kesur, Madhya Pradesh and partner farmers."
        keywords={['farm sourced Indian produce', 'Madhya Pradesh wheat onion garlic', 'traceable sourcing India', 'direct from farm exporter', 'Kesur farms']}
        path="/farms-and-sourcing"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        image="farmland-at-sunrise"
        crumbs={crumbs}
        title="Our farms & sourcing"
        intro="A transparent account of where our products come from: how they are grown, sourced, processed and prepared for your market."
      />

      <section className="py-24 md:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">Rooted in the farmland of central India</h2>
            <p className="mt-7 text-lg leading-relaxed text-ink/80">
              Our family’s connection to farming in Kesur, Madhya Pradesh, shapes how we approach every product. Madhya Pradesh is among India’s leading
              producers of wheat, onion and garlic, and the rhythms of its seasons are part of our everyday life.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We believe buyers should know where a product comes from. Where something is grown on our family’s farms, we say so. Where it is sourced
              from partner farmers, processors, artisans or weavers, we tell you that too.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <div className="overflow-hidden rounded-[1.75rem]">
              <Img name="farmland-green-crop-rows" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <h2 className="max-w-2xl text-[2.5rem] leading-[1.08] md:text-[3.5rem]">Three ways our products reach you</h2>
          </Reveal>
          <div className="mt-14 grid gap-4 lg:auto-rows-[18rem] lg:grid-cols-12">
            {SOURCES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.07} className={cn('relative min-h-80 overflow-hidden rounded-[1.75rem] lg:min-h-0', s.span)}>
                {s.image ? (
                  <>
                    <Img name={s.image} sizes={s.large ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 42vw, 100vw'} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,26,51,0.05)_20%,rgba(6,26,51,0.9)_100%)]" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-navy-900" />
                )}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                  <h3 className={cn('leading-tight text-white', s.large ? 'text-4xl' : 'text-3xl')}>{s.title}</h3>
                  <p className="mt-3 max-w-md text-white/80">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">From the field to the shipment</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">The practices that sit behind each product, described plainly.</p>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map(({ title, text, Icon }, i) => (
              <Reveal key={title} delay={i * 0.07} className="bg-white p-8">
                <Icon size={34} weight="light" className="text-gold-600" />
                <h3 className="mt-8 text-[1.75rem]">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex flex-wrap gap-8">
            <TextLink to="/quality-and-compliance">Quality & compliance</TextLink>
            <TextLink to="/gallery">View the gallery</TextLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
