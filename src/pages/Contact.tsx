import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, EnvelopeSimple, InstagramLogo, MapPin, Phone, Sparkle, WhatsappLogo, Package, UserCircle } from '@phosphor-icons/react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ContactForm } from '../components/forms/ContactForm';
import { SITE, addressLine, telHref, whatsappHref } from '../config/site';
import { VEDIC_PATH } from '../data/content';
import { Seo, breadcrumbLd, organizationLd } from '../lib/seo';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

export default function Contact() {
  const wa = whatsappHref('Hello Lavaith Exports, I would like to make an enquiry.');
  const channels = [
    { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, Icon: EnvelopeSimple },
    ...(SITE.phone ? [{ label: 'Phone', value: SITE.phone, href: telHref(), Icon: Phone }] : []),
    ...(wa ? [{ label: 'WhatsApp', value: `Chat on ${SITE.phone}`, href: wa, Icon: WhatsappLogo }] : []),
    ...(SITE.social.instagram ? [{ label: 'Instagram', value: `@${SITE.instagramHandle}`, href: SITE.social.instagram, Icon: InstagramLogo }] : []),
    { label: SITE.director.title, value: SITE.director.name, href: '', Icon: UserCircle },
    { label: 'Location', value: addressLine(), href: '', Icon: MapPin },
  ];

  return (
    <>
      <Seo
        title="Contact Us: Export Enquiries from India"
        description="Contact Lavaith Exports LLP in Kesur, Madhya Pradesh, India. Email or WhatsApp our export team, request a quote or ask about Vedic Pooja and Vastu."
        keywords={['contact Indian exporter', 'export enquiry India', 'Lavaith Exports contact', 'spice exporter WhatsApp', 'Kesur Madhya Pradesh']}
        path="/contact"
        jsonLd={[organizationLd(), breadcrumbLd(crumbs)]}
      />
      <PageHero
        image="container-port-cranes"
        crumbs={crumbs}
        title="Contact us"
        intro="Tell us what you are looking for, and we will get back to you with the information available for your requirements."
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-4">
            <Reveal>
              <h2 className="text-[2.25rem] leading-[1.1] md:text-[2.75rem]">Reach our team</h2>
              <ul className="mt-8 space-y-3">
                {channels.map(({ label, value, href, Icon }) => {
                  const body = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                        <Icon size={20} weight="light" />
                      </span>
                      <span>
                        <span className="block text-[0.75rem] font-semibold tracking-[0.12em] text-muted uppercase">{label}</span>
                        <span className="mt-0.5 block font-medium text-navy-900">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-[1.125rem] p-3 transition-colors hover:bg-mist">
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 p-3">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="space-y-3">
              <Link to="/request-a-quote" className="group flex items-center justify-between gap-4 rounded-[1.375rem] bg-navy-900 p-6 text-white">
                <span className="flex items-center gap-4">
                  <Package size={26} weight="light" className="text-gold-300" />
                  <span>
                    <span className="block font-display text-2xl">Trade enquiries</span>
                    <span className="text-sm text-white/70">Use the detailed quote form</span>
                  </span>
                </span>
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link to={VEDIC_PATH} className="group flex items-center justify-between gap-4 rounded-[1.375rem] bg-vedic-900 p-6 text-white">
                <span className="flex items-center gap-4">
                  <Sparkle size={26} weight="light" className="text-saffron-400" />
                  <span>
                    <span className="block font-display text-2xl">Vedic services</span>
                    <span className="text-sm text-white/70">Pooja, astrology and Vastu</span>
                  </span>
                </span>
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="bezel">
              <div className="bezel-core p-6 md:p-10">
                <h2 className="text-3xl">Send us a message</h2>
                <p className="mt-2 mb-8 text-sm text-muted">We aim to reply within two business days.</p>
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <LazyMap />
    </>
  );
}

/** Loads the map only when it scrolls into view, keeping the page light. */
function LazyMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true);
        io.disconnect();
      }
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const query = encodeURIComponent(`${SITE.address.locality}, ${SITE.address.region}, India`);
  return (
    <section aria-label="Map" className="container-x pb-24 md:pb-32">
      <div ref={ref} className="bezel">
        <div className="relative h-[26rem] overflow-hidden rounded-[1.375rem] bg-navy-50">
          {show ? (
            <iframe
              title={`Map of ${SITE.address.locality}, ${SITE.address.region}`}
              src={`https://maps.google.com/maps?q=${query}&z=11&output=embed`}
              className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted">Loading map</div>
          )}
        </div>
      </div>
    </section>
  );
}
