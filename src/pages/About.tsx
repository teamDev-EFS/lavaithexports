import { Compass, Eye } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonLink, TextLink } from '../components/ui/Button';
import { Seo, breadcrumbLd, organizationLd } from '../lib/seo';
import { VEDIC_PATH } from '../data/content';
import { SITE } from '../config/site';

const VALUES = [
  { name: 'Integrity', text: 'Clear communication, honest representation and professional conduct.' },
  { name: 'Quality', text: 'Attention to product specifications, handling, packaging and agreed requirements.' },
  { name: 'Respect for the land', text: 'Encouraging responsible agricultural practices and careful use of resources.' },
  { name: 'Partnership', text: 'Building fair, long-term relationships with growers, makers, suppliers and buyers.' },
  { name: 'Heritage', text: 'Sharing India’s culinary, textile and craft traditions with respect.' },
  { name: 'Reliability', text: 'Setting clear expectations and working to meet agreed timelines and terms.' },
];

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us: Our Family-Farm Story"
        description="Lavaith Exports LLP, led by Director Megha Devmurar, is an India-based export venture rooted in a family farming tradition in Kesur, Madhya Pradesh. Our story, mission, vision and values."
        path="/about"
        jsonLd={[organizationLd(), breadcrumbLd(crumbs)]}
      />
      <PageHero
        image="hero-golden-wheat-field"
        crumbs={crumbs}
        title={
          <>
            Indian roots,
            <br />
            <em className="text-gold-300">global relationships</em>
          </>
        }
        intro="An India-based export venture built on a simple idea: India’s produce, flavours and craft traditions deserve to reach the world through dependable, professional trade."
      />

      <section className="py-24 md:py-36">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-[2rem] leading-[1.2] text-navy-900 md:text-[2.6rem]">
              Our roots are in Kesur, Madhya Pradesh, where our family has a close connection with farming and rural life.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7">
            <p>
              Lavaith Exports LLP is an India-based export venture built on a simple idea: India’s agricultural produce, distinctive flavours and rich
              craft traditions deserve to be shared with the world through dependable and professional trade relationships.
            </p>
            <p>
              Our connection to the land gives us a personal appreciation of the effort behind every harvest and the importance of treating the land
              and its people with respect. We aim to develop agricultural products in whole and powdered forms, while also bringing together selected
              products from farmers, processors, artisans and weavers across India.
            </p>
            <p>
              Our product interests include wheat and wheat flour, dehydrated onion and garlic powders, turmeric, Indian spices, moringa and amla
              powders, Indian handicrafts and handloom sarees. Availability, specifications, processing formats and packaging are discussed according to
              buyer requirements and applicable regulations.
            </p>
            <div className="pt-4">
              <TextLink to="/products">Browse our products</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full bezel">
              <div className="flex h-full flex-col rounded-[1.375rem] bg-navy-900 p-8 text-white md:p-12">
                <Compass size={40} weight="light" className="text-gold-300" />
                <h2 className="mt-8 text-4xl text-white md:text-5xl">Our mission</h2>
                <p className="mt-6 text-lg leading-relaxed text-white/80">
                  To connect global buyers with thoughtfully sourced Indian agricultural products and traditional crafts through quality-conscious
                  practices, transparent communication and lasting business relationships, while respecting the farmers, artisans and heritage behind
                  every product.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full bezel">
              <div className="flex h-full flex-col bezel-core p-8 md:p-12">
                <Eye size={40} weight="light" className="text-gold-600" />
                <h2 className="mt-8 text-4xl md:text-5xl">Our vision</h2>
                <p className="mt-6 text-lg leading-relaxed text-ink/80">
                  To grow into a trusted international name for Indian-origin products, recognised for dependable service, responsible sourcing and the
                  ability to bring the value of India’s land and craftsmanship to customers around the world.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="leadership-title" className="py-24 md:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="bezel">
              <div className="relative overflow-hidden rounded-[1.375rem] bg-navy-900 p-8 text-white md:p-10">
                <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold-500/15 blur-3xl" aria-hidden />
                <span
                  aria-hidden
                  className="relative flex h-24 w-24 items-center justify-center rounded-full font-display text-4xl text-gold-300 ring-1 ring-gold-400/50"
                >
                  {SITE.director.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <p className="relative mt-8 font-display text-[2.4rem] leading-tight text-white">{SITE.director.name}</p>
                <p className="relative mt-1 text-[0.8125rem] font-semibold tracking-[0.16em] text-gold-300 uppercase">
                  {SITE.director.title}, {SITE.legalName}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <h2 id="leadership-title" className="text-[2.5rem] leading-[1.08] md:text-[3.25rem]">
              Leadership
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              {SITE.director.name} leads {SITE.legalName} as its Director, guiding the company from its farming heritage in Kesur towards
              international trade relationships built on integrity, quality and respect for the land.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Buyers and partners are welcome to contact the leadership team through our export enquiry channels.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink to="/request-a-quote">Request a Quote</ButtonLink>
              <ButtonLink to="/contact" variant="outline">
                Contact Us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">The values we work by</h2>
              </Reveal>
              <Reveal delay={0.1} className="mt-10 hidden overflow-hidden rounded-[1.75rem] lg:block">
                <Img name="farmer-portrait-field" sizes="30vw" className="aspect-[4/5] w-full object-cover" />
              </Reveal>
            </div>
          </div>
          <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.name} delay={(i % 2) * 0.08} className="border-t border-gold-400/50 pt-6">
                <h3 className="text-[2rem] leading-tight">{v.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-[1.75rem]">
              <Img name="diya-in-hands" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] w-full object-cover object-[50%_35%]" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-[2.25rem] leading-[1.1] md:text-[3rem]">Culture and tradition, offered separately</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              Alongside our export activities, we provide a separate range of culture-based services: Vedic Pooja, Vedic Astrology and Vastu guidance,
              for people who seek traditional Indian spiritual practices.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              These services are presented separately from our international product-trading business, so every visitor can easily find what they
              need.
            </p>
            <div className="mt-9">
              <ButtonLink to={VEDIC_PATH} variant="outline">
                Culture &amp; Vedic Services
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
