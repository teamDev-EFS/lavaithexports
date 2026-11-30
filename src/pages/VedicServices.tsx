import { CalendarCheck, ChatCircleText, Check, EnvelopeSimple, Info, ListChecks, Sparkle } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Img } from '../components/ui/Img';
import { ButtonAnchor } from '../components/ui/Button';
import { VedicForm } from '../components/forms/VedicForm';
import { VEDIC_PATH, VEDIC_SERVICES } from '../data/content';
import { SITE } from '../config/site';
import { Seo, breadcrumbLd, serviceLd } from '../lib/seo';
import { cn } from '../lib/cn';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Vedic Pooja, Astrology & Vastu', path: VEDIC_PATH },
];

const STEPS = [
  { title: 'Share your requirement', text: 'Tell us the service, occasion or space, and your preferred format.', Icon: ChatCircleText },
  { title: 'Scope explained', text: 'We explain what the service involves, the information required and availability.', Icon: ListChecks },
  { title: 'Appointment confirmed', text: 'Once you are comfortable with the details, the date and format are confirmed.', Icon: CalendarCheck },
];

export default function VedicServices() {
  return (
    <div className="bg-vedic-50">
      <Seo
        title="Vedic Pooja, Astrology & Vastu Services"
        description="Vedic Pooja services, Vedic Astrology consultations and Vastu guidance for homes and offices, offered by Lavaith Exports LLP separately from exports."
        keywords={['Vedic pooja services', 'Vedic astrology consultation', 'Vastu consultation', 'Griha Pravesh pooja', 'online pooja India']}
        path={VEDIC_PATH}
        jsonLd={[breadcrumbLd(crumbs), serviceLd('Vedic Pooja, Astrology and Vastu services', 'Vedic Pooja ceremonies, Vedic Astrology consultations and Vastu guidance for homes and offices.', '/culture-and-vedic-services')]}
      />
      <PageHero
        tone="vedic"
        image="vedic-puja-thali"
        crumbs={crumbs}
        title={
          <>
            Vedic Pooja,
            <br />
            <em className="text-saffron-400">Astrology &amp; Vastu</em>
          </>
        }
        intro="Traditional Vedic Pooja ceremonies, Vedic Astrology consultations and Vastu guidance, offered separately from our export business."
      >
        <ButtonAnchor href="#vedic-enquiry" variant="vedic" size="lg">
          Make an Enquiry
        </ButtonAnchor>
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-display text-[2rem] leading-[1.2] text-vedic-900 md:text-[2.5rem]">
              Traditional practices, explained clearly and arranged with care.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <p className="text-lg leading-relaxed text-ink/80">
              The scope, format and arrangements for each service are discussed with you in advance, so you know exactly what to expect before an
              appointment is confirmed.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Our services" className="pb-24 md:pb-32">
        <div className="container-x space-y-6">
          {VEDIC_SERVICES.map((s, i) => (
            <Reveal key={s.id} as="article">
              <div id={s.id} className="scroll-mt-32 rounded-[1.75rem] bg-white/60 p-1.5 ring-1 ring-vedic-800/10">
                <div className={cn('grid overflow-hidden rounded-[1.375rem] bg-white lg:grid-cols-12', i % 2 === 1 && 'lg:[&>*:first-child]:order-2')}>
                  <div className="relative min-h-72 lg:col-span-5">
                    <Img name={s.image} sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <div className="p-8 md:p-12 lg:col-span-7">
                    <Sparkle size={22} weight="fill" className="text-saffron-500" />
                    <h2 className="mt-5 text-[2.25rem] leading-tight text-vedic-900 md:text-[2.75rem]">{s.title}</h2>
                    <p className="mt-5 text-lg leading-relaxed text-ink/80">{s.text}</p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-2 rounded-full bg-vedic-50 px-4 py-2 text-sm font-medium text-vedic-800 ring-1 ring-vedic-800/10">
                          <Check size={14} weight="bold" className="text-saffron-500" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-vedic-900 py-24 text-white md:py-32">
        <div className="container-x">
          <Reveal>
            <h2 className="text-[2.5rem] leading-[1.08] text-white md:text-[3.25rem]">How it works</h2>
          </Reveal>
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {STEPS.map(({ title, text, Icon }, i) => (
              <Reveal as="li" key={title} delay={i * 0.08} className="rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/10">
                <div className="h-full rounded-[1.375rem] bg-vedic-800/60 p-8">
                  <Icon size={32} weight="light" className="text-saffron-400" />
                  <h3 className="mt-8 text-[1.75rem] leading-tight text-white">{title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 flex gap-4 rounded-[1.375rem] bg-white/5 p-6 ring-1 ring-white/10">
            <Info size={22} className="mt-0.5 shrink-0 text-saffron-400" />
            <p className="leading-relaxed text-white/75">
              Astrology consultations offer a traditional perspective. Vastu recommendations are shared as traditional guidance and should be considered
              alongside practical, structural, safety and professional requirements. Neither is a substitute for professional advice.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="vedic-enquiry" className="scroll-mt-24 py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-[2.5rem] leading-[1.08] text-vedic-900 md:text-[3rem]">Enquire about a service</h2>
            <p className="mt-6 leading-relaxed text-ink/75">
              For enquiries about Vedic Pooja, Astrology or Vastu, contact our services team to discuss your requirements and appointment options.
            </p>
            <a href={`mailto:${SITE.servicesEmail}`} className="mt-8 inline-flex items-center gap-3 font-semibold text-vedic-800 underline decoration-saffron-400 underline-offset-4">
              <EnvelopeSimple size={18} /> {SITE.servicesEmail}
            </a>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="rounded-[1.75rem] bg-white/60 p-1.5 ring-1 ring-vedic-800/10">
              <div className="rounded-[1.375rem] bg-white p-6 shadow-[0_24px_48px_-32px_rgba(63,21,25,0.35)] md:p-10">
                <VedicForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
