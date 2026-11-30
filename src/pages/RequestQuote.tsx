import { useSearchParams } from 'react-router';
import { CheckCircle, EnvelopeSimple } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { QuoteForm } from '../components/forms/QuoteForm';
import { QUOTATION_CONFIRMS } from '../data/content';
import { SITE } from '../config/site';
import { Seo, breadcrumbLd } from '../lib/seo';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Request a Quote', path: '/request-a-quote' },
];

const NEXT = [
  'We review your requirement against current availability.',
  'We may ask a few questions to confirm the specification.',
  'You receive a quotation with the commercial terms set out clearly.',
];

export default function RequestQuote() {
  const [params] = useSearchParams();
  const product = params.get('product') ?? undefined;
  return (
    <>
      <Seo
        title="Request a Quote: Indian Spices & Powders"
        description="Request a quote from Lavaith Exports. Share the product, quantity, destination and packaging you need and we reply with availability and next steps."
        keywords={['request quote Indian spices', 'bulk spices India quote', 'onion garlic powder quote', 'wheat flour export quote', 'import from India']}
        path="/request-a-quote"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        image="container-port-aerial"
        crumbs={crumbs}
        title="Request a quote"
        intro="The more you tell us, the more accurate our response. Fields marked with an asterisk are required."
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="bezel">
              <div className="bezel-core p-6 md:p-10">
                <QuoteForm defaultProduct={product} />
              </div>
            </div>
          </Reveal>
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <Reveal className="rounded-[1.75rem] bg-navy-900 p-8 text-white">
                <h2 className="text-[1.9rem] text-white">What happens next</h2>
                <ol className="mt-6 space-y-5">
                  {NEXT.map((n, i) => (
                    <li key={n} className="grid grid-cols-[2rem_1fr] gap-3 text-white/80">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/20 font-display text-lg text-gold-300">{i + 1}</span>
                      <span className="pt-1 leading-relaxed">{n}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={0.06} className="rounded-[1.75rem] bg-mist p-8 ring-1 ring-navy-900/6">
                <h2 className="text-[1.6rem]">Your quotation confirms</h2>
                <ul className="mt-5 space-y-2.5">
                  {QUOTATION_CONFIRMS.map((q) => (
                    <li key={q} className="flex items-center gap-3 text-[0.925rem] text-ink/80">
                      <CheckCircle size={18} weight="light" className="shrink-0 text-gold-600" /> {q}
                    </li>
                  ))}
                </ul>
                <a href={`mailto:${SITE.email}`} className="mt-7 flex items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-gold-400 underline-offset-4">
                  <EnvelopeSimple size={16} /> {SITE.email}
                </a>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
