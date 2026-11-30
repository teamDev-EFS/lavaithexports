import { Certificate, ClipboardText, Files, Flask, Globe, Package, ShieldCheck, Sliders } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonLink } from '../components/ui/Button';
import { Seo, breadcrumbLd } from '../lib/seo';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Quality & Compliance', path: '/quality-and-compliance' },
];

const STAGES = [
  { title: 'Specification agreement', text: 'Grade, format, quality parameters and packaging are agreed in writing before order confirmation.', Icon: ClipboardText },
  { title: 'Lot selection', text: 'Produce and products are selected against the agreed specification for each order.', Icon: Sliders },
  { title: 'Processing and handling', text: 'Handling, drying, milling and storage appropriate to the product and its format.', Icon: Package },
  { title: 'Inspection and testing', text: 'Pre-shipment checks, with third-party laboratory testing arranged where required and agreed.', Icon: Flask },
  { title: 'Packing and labelling', text: 'Packing suited to the product and journey, with labelling aligned to destination requirements.', Icon: Certificate },
  { title: 'Documentation', text: 'Export and product documents prepared and shared in advance of shipment.', Icon: Files },
];

const DOCUMENTS = [
  { name: 'Commercial invoice', when: 'Every shipment' },
  { name: 'Packing list', when: 'Every shipment' },
  { name: 'Certificate of origin', when: 'Where required' },
  { name: 'Phytosanitary certificate', when: 'Where applicable' },
  { name: 'Certificate of analysis', when: 'Where agreed' },
  { name: 'Market-specific documents', when: 'As agreed with the buyer' },
];

export default function Quality() {
  return (
    <>
      <Seo
        title="Quality & Compliance for Indian Exports"
        description="How Lavaith Exports handles product specifications, testing, packaging, export documents and destination-market compliance, with no unverified claims."
        keywords={['export quality India', 'food export compliance', 'spice export specifications', 'certificate of analysis', 'export documentation India']}
        path="/quality-and-compliance"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        image="quality-spice-processing"
        crumbs={crumbs}
        title="Quality & compliance"
        intro="Quality begins with a clear specification. We agree the details with you first, then work to deliver exactly what was agreed."
      />

      <section className="py-24 md:py-36">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.5rem]">How we approach quality</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Each stage is planned around the product, its format and the market it is going to.
            </p>
          </Reveal>
          <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {STAGES.map(({ title, text, Icon }, i) => (
              <Reveal as="li" key={title} delay={(i % 3) * 0.07} className="bezel">
                <div className="h-full bezel-core p-7 md:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-300">
                    <Icon size={22} weight="light" />
                  </span>
                  <h3 className="mt-7 text-[1.65rem] leading-tight">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="text-[2.5rem] leading-[1.08] md:text-[3.25rem]">Documents we coordinate</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              The documents for each shipment depend on the product and destination. We confirm the list with you at quotation stage.
            </p>
            <div className="mt-10 hidden overflow-hidden rounded-[1.75rem] lg:block">
              <Img name="container-port-cranes" sizes="40vw" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {DOCUMENTS.map((d, i) => (
              <Reveal as="li" key={d.name} delay={(i % 2) * 0.06} className="rounded-[1.375rem] bg-white p-6 ring-1 ring-navy-900/6">
                <Files size={24} weight="light" className="text-gold-600" />
                <p className="mt-5 font-display text-2xl leading-tight text-navy-900">{d.name}</p>
                <p className="mt-1 text-sm text-muted">{d.when}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="container-x grid gap-5 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="h-full rounded-[1.75rem] bg-navy-900 p-6 text-white sm:p-8 md:p-12">
              <ShieldCheck size={42} weight="light" className="text-gold-300" />
              <h2 className="mt-8 text-4xl text-white md:text-5xl">Our position on claims</h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/80">
                <p>
                  We display registrations, licences and certification marks only where we hold them and are authorised to use them. Details are shared
                  with buyers during enquiry.
                </p>
                <p>
                  We do not describe products as certified organic, chemical-free, pesticide-free or laboratory-tested unless the claim is accurate and
                  supported by current records for that product.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <div className="h-full bezel">
              <div className="h-full bezel-core p-6 sm:p-8 md:p-10">
                <Globe size={38} weight="light" className="text-gold-600" />
                <h2 className="mt-8 text-[2rem] leading-tight md:text-[2.4rem]">Destination-market compliance</h2>
                <p className="mt-5 leading-relaxed text-muted">
                  Food exports can be subject to product-specific and country-specific rules. Before confirming a shipment, we verify the applicable
                  requirements with the relevant Indian authorities, the buyer or importer, and qualified export or compliance advisers where needed.
                </p>
                <div className="mt-8">
                  <ButtonLink to="/request-a-quote" variant="outline">
                    Discuss your requirements
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
