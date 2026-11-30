import { Boat, CaretDown, CheckCircle, ClipboardText, Files, Flask, Package, Tag } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonLink } from '../components/ui/Button';
import { EXPORT_FAQS, EXPORT_SERVICES, PROCESS_STEPS, QUOTATION_CONFIRMS } from '../data/content';
import { Seo, breadcrumbLd, faqLd, serviceLd } from '../lib/seo';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Export Services', path: '/export-services' },
];

const ICONS = { clipboard: ClipboardText, flask: Flask, package: Package, tag: Tag, files: Files, boat: Boat } as const;

export default function ExportServices() {
  return (
    <>
      <Seo
        title="Export Services: Samples, Packing, Shipping"
        description="Order enquiries, samples, packaging, private labelling, export documents and shipment coordination on FOB or CIF terms. How we work with importers."
        keywords={['export services India', 'FOB CIF export from India', 'private label spices', 'export documentation', 'sample shipment', 'India export packaging']}
        path="/export-services"
        jsonLd={[breadcrumbLd(crumbs), faqLd(EXPORT_FAQS), serviceLd('Export services from India', 'Order enquiries, samples, packaging, export documentation and shipment coordination for importers.', '/export-services')]}
      />
      <PageHero
        image="container-port-aerial"
        crumbs={crumbs}
        title="Export services"
        intro="From your first enquiry to the day your goods are loaded, every step is agreed with you in advance."
      >
        <ButtonLink to="/request-a-quote" variant="gold" size="lg">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <section className="py-24 md:py-36">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">What we take care of</h2>
          </Reveal>
          <ul className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {EXPORT_SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <Reveal as="li" key={s.title} delay={(i % 3) * 0.07} className="grid grid-cols-[3.5rem_1fr] gap-5">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-100 text-gold-700">
                    <Icon size={26} weight="light" />
                  </span>
                  <div>
                    <h3 className="text-[1.65rem] leading-tight">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.25rem]">How an enquiry becomes a shipment</h2>
              </Reveal>
              <Reveal delay={0.1} className="mt-10 overflow-hidden rounded-[1.75rem]">
                <Img name="container-port-cranes" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              </Reveal>
            </div>
          </div>
          <ol className="relative lg:col-span-6 lg:col-start-7">
            <span aria-hidden className="absolute top-2 bottom-2 left-[1.6875rem] w-px bg-gradient-to-b from-gold-400 via-gold-400/50 to-transparent" />
            {PROCESS_STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.05} className="relative grid grid-cols-[3.5rem_1fr] gap-6 pb-12 last:pb-0">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white font-display text-2xl text-navy-900 ring-1 ring-gold-400/60">
                  {i + 1}
                </span>
                <div className="pt-2">
                  <h3 className="text-[1.75rem] leading-tight">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="rounded-[1.75rem] bg-navy-900 p-8 text-white md:p-10">
              <h2 className="text-[2.25rem] leading-tight text-white md:text-[2.75rem]">What your quotation confirms</h2>
              <p className="mt-4 text-white/70">As applicable to your order:</p>
              <ul className="mt-8 space-y-3.5">
                {QUOTATION_CONFIRMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/90">
                    <CheckCircle size={20} weight="light" className="shrink-0 text-gold-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.25rem]">Frequently asked questions</h2>
            </Reveal>
            <div className="mt-10 space-y-3">
              {EXPORT_FAQS.map((f, i) => (
                <Reveal key={f.q} delay={Math.min(i, 4) * 0.04}>
                  <details className="group rounded-[1.375rem] bg-white ring-1 ring-line transition-shadow open:shadow-[0_24px_48px_-32px_rgba(11,42,80,0.35)]">
                    <summary className="flex cursor-pointer items-center justify-between gap-6 p-6 text-left">
                      <span className="font-display text-[1.45rem] leading-snug text-navy-900">{f.q}</span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900/5 text-navy-900 transition-transform duration-500 group-open:rotate-180">
                        <CaretDown size={14} weight="bold" />
                      </span>
                    </summary>
                    <p className="-mt-2 px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
