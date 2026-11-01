import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { CaretDown, EnvelopeSimple, InstagramLogo, Sparkle, WhatsappLogo } from '@phosphor-icons/react';
import { CATEGORIES, categoryPath } from '../../data/products';
import { NAV_COMPANY, NAV_PRIMARY, NAV_SERVICES, VEDIC_PATH, VEDIC_TITLE } from '../../data/content';
import { SITE, whatsappHref } from '../../config/site';
import { ButtonLink } from '../ui/Button';
import { Logo } from './Header';
import { cn } from '../../lib/cn';

const EASE = [0.32, 0.72, 0, 1] as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [productsOpen, setProductsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const links = [
    { label: 'Home', to: '/' },
    ...NAV_COMPANY.map(({ label, to }) => ({ label, to })),
    ...NAV_PRIMARY,
  ];

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 + i * 0.045, ease: EASE },
  });

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/97 text-white backdrop-blur-2xl xl:hidden"
        >
          <div className="container-x flex h-[4.25rem] items-center justify-between pt-2">
            <Link to="/" onClick={onClose} aria-label={`${SITE.legalName} home`} className="pl-4 sm:pl-5">
              <Logo light />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="relative mr-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20"
            >
              <m.span initial={{ rotate: 0 }} animate={{ rotate: 45 }} transition={{ duration: 0.5, ease: EASE }} className="absolute h-[1.5px] w-5 rounded-full bg-current" />
              <m.span initial={{ rotate: 0 }} animate={{ rotate: -45 }} transition={{ duration: 0.5, ease: EASE }} className="absolute h-[1.5px] w-5 rounded-full bg-current" />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-x pt-10 pb-12">
            <ul className="space-y-1">
              {links.slice(0, 4).map((l, i) => (
                <m.li key={l.to} {...item(i)}>
                  <Link to={l.to} onClick={onClose} className="block py-2 font-display text-[2.1rem] leading-tight text-white">
                    {l.label}
                  </Link>
                </m.li>
              ))}
              <m.li {...item(4)}>
                <button
                  type="button"
                  onClick={() => setProductsOpen((v) => !v)}
                  aria-expanded={productsOpen}
                  className="flex w-full items-center justify-between py-2 font-display text-[2.1rem] leading-tight"
                >
                  Products
                  <CaretDown size={22} className={cn('transition-transform duration-500', productsOpen && 'rotate-180')} />
                </button>
                <AnimatePresence initial={false}>
                  {productsOpen ? (
                    <m.ul
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="mt-1 mb-3 space-y-2 border-l border-white/15 pl-4"
                    >
                      <li>
                        <Link to="/products" onClick={onClose} className="text-base text-gold-300">
                          All products
                        </Link>
                      </li>
                      {CATEGORIES.map((c) => (
                        <li key={c.slug}>
                          <Link to={categoryPath(c.slug)} onClick={onClose} className="text-base text-white/80">
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </m.ul>
                  ) : null}
                </AnimatePresence>
              </m.li>
              <m.li {...item(5)}>
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                  className="flex w-full items-center justify-between py-2 font-display text-[2.1rem] leading-tight"
                >
                  Services
                  <CaretDown size={22} className={cn('transition-transform duration-500', servicesOpen && 'rotate-180')} />
                </button>
                <AnimatePresence initial={false}>
                  {servicesOpen ? (
                    <m.ul
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="mt-1 mb-3 space-y-2 border-l border-white/15 pl-4"
                    >
                      <li>
                        <Link to={NAV_SERVICES.export.to} onClick={onClose} className="text-base text-gold-300">
                          {NAV_SERVICES.export.label}
                        </Link>
                      </li>
                      {NAV_SERVICES.vedic.map((v) => (
                        <li key={v.to}>
                          <Link to={v.to} onClick={onClose} className="text-base text-white/80">
                            {v.label}
                          </Link>
                        </li>
                      ))}
                    </m.ul>
                  ) : null}
                </AnimatePresence>
              </m.li>
              {links.slice(4).map((l, i) => (
                <m.li key={l.to} {...item(i + 6)}>
                  <Link to={l.to} onClick={onClose} className="block py-2 font-display text-[2.1rem] leading-tight text-white">
                    {l.label}
                  </Link>
                </m.li>
              ))}
            </ul>

            <m.div {...item(10)} className="mt-10 grid gap-3 sm:grid-cols-2">
              <ButtonLink to="/request-a-quote" variant="gold" size="lg" onClick={onClose} className="w-full">
                Request a Quote
              </ButtonLink>
              <Link
                to={VEDIC_PATH}
                onClick={onClose}
                className="flex h-14 items-center justify-center gap-2 rounded-full text-[0.95rem] font-semibold text-saffron-400 ring-1 ring-saffron-400/40"
              >
                <Sparkle size={15} weight="fill" /> {VEDIC_TITLE}
              </Link>
            </m.div>
            <m.div {...item(11)} className="mt-8 flex flex-col gap-3 text-sm text-white/75">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2">
                <EnvelopeSimple size={16} /> {SITE.email}
              </a>
              {SITE.whatsapp ? (
                <a href={whatsappHref('Hello Lavaith Exports, I would like to make an enquiry.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <WhatsappLogo size={16} /> WhatsApp {SITE.phone}
                </a>
              ) : null}
              {SITE.social.instagram ? (
                <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <InstagramLogo size={16} /> @{SITE.instagramHandle}
                </a>
              ) : null}
            </m.div>
          </nav>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
