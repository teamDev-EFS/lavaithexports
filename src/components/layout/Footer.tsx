import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { EnvelopeSimple, FacebookLogo, InstagramLogo, LinkedinLogo, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { CATEGORIES, categoryPath } from '../../data/products';
import { VEDIC_PATH } from '../../data/content';
import { BUILD_YEAR, SITE, addressLine, telHref, whatsappHref } from '../../config/site';
import { ButtonLink } from '../ui/Button';

const COMPANY_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Farms & Sourcing', to: '/farms-and-sourcing' },
  { label: 'Quality & Compliance', to: '/quality-and-compliance' },
  { label: 'Export Services', to: '/export-services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Insights', to: '/insights' },
];

const ENQUIRY_LINKS = [
  { label: 'Request a Quote', to: '/request-a-quote' },
  { label: 'Export Enquiries', to: '/export-services' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Culture & Vedic Services', to: VEDIC_PATH },
];

export function Footer() {
  const socials = [
    { href: SITE.social.linkedin, label: 'LinkedIn', Icon: LinkedinLogo },
    { href: SITE.social.instagram, label: 'Instagram', Icon: InstagramLogo },
    { href: SITE.social.facebook, label: 'Facebook', Icon: FacebookLogo },
  ].filter((s) => s.href);
  const wa = whatsappHref('Hello Lavaith Exports, I would like to make an enquiry.');

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-3xl" aria-hidden />

      <div className="container-x relative border-b border-white/10 py-20 md:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-4xl leading-[1.05] text-white md:text-6xl">Let’s build a trade relationship</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              Whether you are sourcing agricultural ingredients, Indian spices, traditional crafts or handloom textiles, we welcome enquiries from
              importers, wholesalers, distributors, retailers and food businesses.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <ButtonLink to="/request-a-quote" variant="gold" size="lg">
              Request a Quote
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline-light" size="lg">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img src="/brand/lavaith-logo-light.webp" alt={SITE.legalName} width={440} height={351} loading="lazy" className="h-auto w-44" />
          <p className="mt-6 max-w-xs font-display text-xl italic text-gold-300">{SITE.tagline}</p>
          <ul className="mt-8 space-y-3 text-sm text-white/75">
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 transition-colors hover:text-white">
                <EnvelopeSimple size={17} className="text-gold-400" /> {SITE.email}
              </a>
            </li>
            {SITE.phone ? (
              <li>
                <a href={telHref()} className="flex items-center gap-3 transition-colors hover:text-white">
                  <Phone size={17} className="text-gold-400" /> {SITE.phone}
                </a>
              </li>
            ) : null}
            {wa ? (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-white">
                  <WhatsappLogo size={17} className="text-gold-400" /> WhatsApp {SITE.phone}
                </a>
              </li>
            ) : null}
            {SITE.social.instagram ? (
              <li>
                <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-white">
                  <InstagramLogo size={17} className="text-gold-400" /> @{SITE.instagramHandle}
                </a>
              </li>
            ) : null}
            <li className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-400" /> {addressLine()}
            </li>
          </ul>
        </div>

        <FooterColumn title="Products" className="lg:col-span-3">
          <FooterLink to="/products">All Products</FooterLink>
          {CATEGORIES.map((c) => (
            <FooterLink key={c.slug} to={categoryPath(c.slug)}>
              {c.name}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Company" className="lg:col-span-2">
          {COMPANY_LINKS.map((l) => (
            <FooterLink key={l.to} to={l.to}>
              {l.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Enquiries" className="lg:col-span-3">
          {ENQUIRY_LINKS.map((l) => (
            <FooterLink key={l.label} to={l.to}>
              {l.label}
            </FooterLink>
          ))}
        </FooterColumn>
      </div>

      <div className="container-x relative flex flex-col gap-4 border-t border-white/10 pt-8 pb-28 text-[0.8125rem] text-white/55 md:flex-row md:items-center md:justify-between md:pb-8 md:pr-24 lg:pr-28">
        <p>
          © {BUILD_YEAR} {SITE.legalName}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <Link to="/privacy-policy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
          <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
            Terms &amp; Conditions
          </Link>
          {socials.length ? (
            <div className="flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-white/15 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h3 className="font-sans text-[0.75rem] font-semibold tracking-[0.18em] text-gold-400 uppercase">{title}</h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-[0.9rem] text-white/75 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
