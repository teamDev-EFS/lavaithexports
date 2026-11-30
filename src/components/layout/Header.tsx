import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { CaretDown, EnvelopeSimple, InstagramLogo, MapPin, Phone, Sparkle, WhatsappLogo } from '@phosphor-icons/react';
import { CATEGORIES, productsIn, categoryPath, productPath } from '../../data/products';
import { NAV_COMPANY, NAV_PRIMARY, NAV_SERVICES, VEDIC_PATH, VEDIC_TITLE } from '../../data/content';
import { SITE, telHref, whatsappHref } from '../../config/site';
import { cn } from '../../lib/cn';
import { ButtonLink, TextLink } from '../ui/Button';
import { Img } from '../ui/Img';
import { MobileMenu } from './MobileMenu';

type Panel = 'company' | 'products' | 'services' | null;
const EASE = [0.32, 0.72, 0, 1] as const;

export function Logo({ light, className }: { light: boolean; className?: string }) {
  return (
    <span className={cn('relative block h-10 w-[150px] sm:h-11 sm:w-[164px]', className)}>
      <img
        src="/brand/lavaith-lockup-light.webp"
        alt=""
        width={418}
        height={112}
        className={cn('absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500', light ? 'opacity-100' : 'opacity-0')}
      />
      <img
        src="/brand/lavaith-lockup.webp"
        alt=""
        width={418}
        height={112}
        className={cn('absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500', light ? 'opacity-0' : 'opacity-100')}
      />
      <span className="sr-only">{SITE.legalName}</span>
    </span>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const location = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    setPanel(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const sentinel = document.getElementById('top-sentinel');
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [panel]);

  const openPanel = (p: Panel) => {
    window.clearTimeout(closeTimer.current);
    setPanel(p);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setPanel(null), 160);
  };

  const solid = scrolled || panel !== null;
  const navText = solid ? 'text-navy-900' : 'text-white';
  const isActive = (paths: string[]) => paths.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]',
          scrolled ? 'lg:-translate-y-10' : 'translate-y-0',
        )}
      >
        {/* Utility bar: visible at the top of the page on large screens */}
        <div className={cn('hidden h-10 items-center transition-opacity duration-500 lg:flex', scrolled ? 'opacity-0' : 'opacity-100')}>
          <div className="container-x flex items-center justify-between text-[0.78rem] text-white/75">
            <div className="flex items-center gap-6">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
                <EnvelopeSimple size={14} /> {SITE.email}
              </a>
              {SITE.phone ? (
                <a href={telHref()} className="flex items-center gap-2 transition-colors hover:text-white">
                  <Phone size={14} /> {SITE.phone}
                </a>
              ) : null}
              <span className="flex items-center gap-2">
                <MapPin size={14} /> {SITE.address.locality}, {SITE.address.region}, India
              </span>
            </div>
            <div className="flex items-center gap-5">
              {SITE.whatsapp ? (
                <a href={whatsappHref('Hello Lavaith Exports, I would like to make an enquiry.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Lavaith Exports" className="transition-colors hover:text-white">
                  <WhatsappLogo size={16} />
                </a>
              ) : null}
              {SITE.social.instagram ? (
                <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Lavaith Exports on Instagram (@${SITE.instagramHandle})`} className="transition-colors hover:text-white">
                  <InstagramLogo size={16} />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="container-x" onMouseLeave={scheduleClose}>
          <div
            className={cn(
              'relative mt-2 flex h-[4.25rem] items-center justify-between gap-4 rounded-full pr-2 pl-4 transition-[background-color,box-shadow] duration-500 sm:pl-5',
              solid
                ? 'bg-white/92 shadow-[0_18px_44px_-26px_rgba(11,42,80,0.55)] ring-1 ring-navy-900/8 backdrop-blur-xl'
                : 'bg-navy-950/20 ring-1 ring-white/12 backdrop-blur-md',
            )}
          >
            <Link to="/" aria-label={`${SITE.legalName} home`} className="shrink-0">
              <Logo light={!solid} />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
              <NavButton
                label="Company"
                active={isActive(NAV_COMPANY.map((n) => n.to))}
                open={panel === 'company'}
                className={navText}
                onEnter={() => openPanel('company')}
                onToggle={() => setPanel(panel === 'company' ? null : 'company')}
                solid={solid}
              />
              <NavButton
                label="Products"
                active={isActive(['/products'])}
                open={panel === 'products'}
                className={navText}
                onEnter={() => openPanel('products')}
                onToggle={() => setPanel(panel === 'products' ? null : 'products')}
                solid={solid}
              />
              <NavButton
                label="Services"
                active={isActive([NAV_SERVICES.export.to, VEDIC_PATH])}
                open={panel === 'services'}
                className={navText}
                onEnter={() => openPanel('services')}
                onToggle={() => setPanel(panel === 'services' ? null : 'services')}
                solid={solid}
              />
              {NAV_PRIMARY.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => setPanel(null)}
                  className={({ isActive: active }) =>
                    cn(
                      'relative rounded-full px-3.5 py-2 text-[0.875rem] font-semibold transition-colors duration-300',
                      navText,
                      solid ? 'hover:bg-navy-900/5' : 'hover:bg-white/10',
                      active && (solid ? 'bg-navy-900/6' : 'bg-white/12'),
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to={VEDIC_PATH}
                onMouseEnter={() => setPanel(null)}
                className={cn(
                  'hidden items-center gap-2 rounded-full px-4 py-2.5 text-[0.84rem] font-semibold ring-1 transition-colors duration-300 xl:inline-flex',
                  solid
                    ? 'text-vedic-800 ring-vedic-800/25 hover:bg-vedic-50'
                    : 'text-saffron-400 ring-saffron-400/40 hover:bg-white/8',
                )}
              >
                <Sparkle size={14} weight="fill" />
                Vedic Services
              </Link>
              <span className="hidden sm:block" onMouseEnter={() => setPanel(null)}>
                <ButtonLink to="/request-a-quote" variant={solid ? 'primary' : 'gold'}>
                  Request a Quote
                </ButtonLink>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className={cn(
                  'relative flex h-12 w-12 items-center justify-center rounded-full transition-colors xl:hidden',
                  solid ? 'bg-navy-900 text-white' : 'bg-white/12 text-white ring-1 ring-white/20',
                )}
              >
                <span className="absolute h-[1.5px] w-5 -translate-y-[4px] rounded-full bg-current" />
                <span className="absolute h-[1.5px] w-5 translate-y-[4px] rounded-full bg-current" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {panel ? (
              <m.div
                key={panel}
                initial={reduce ? false : { opacity: 0, y: -10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99, transition: { duration: 0.2 } }}
                transition={{ duration: 0.45, ease: EASE }}
                onMouseEnter={() => openPanel(panel)}
                className="absolute inset-x-5 top-full mt-3 hidden origin-top sm:inset-x-8 lg:inset-x-10 xl:block"
              >
                <div className="mx-auto max-w-[77.5rem] bezel bg-white/40 backdrop-blur-xl">
                  <div className="bezel-core p-8">{panel === 'products' ? <ProductsPanel /> : panel === 'services' ? <ServicesPanel /> : <CompanyPanel />}</div>
                </div>
              </m.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function NavButton({
  label,
  active,
  open,
  className,
  onEnter,
  onToggle,
  solid,
}: {
  label: string;
  active: boolean;
  open: boolean;
  className: string;
  onEnter: () => void;
  onToggle: () => void;
  solid: boolean;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onClick={onToggle}
      aria-expanded={open}
      aria-haspopup="true"
      className={cn(
        'flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.875rem] font-semibold transition-colors duration-300',
        className,
        solid ? 'hover:bg-navy-900/5' : 'hover:bg-white/10',
        (active || open) && (solid ? 'bg-navy-900/6' : 'bg-white/12'),
      )}
    >
      {label}
      <CaretDown size={12} weight="bold" className={cn('transition-transform duration-500', open && 'rotate-180')} />
    </button>
  );
}

function ProductsPanel() {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-8">
        {CATEGORIES.map((c) => (
          <div key={c.slug}>
            <Link to={categoryPath(c.slug)} className="group block">
              <span className="font-display text-[1.35rem] leading-tight text-navy-900 transition-colors group-hover:text-gold-700">{c.name}</span>
              <span className="mt-1 block text-[0.8125rem] text-muted">{c.short}</span>
            </Link>
            <ul className="mt-3 space-y-1.5 border-l border-line pl-3">
              {productsIn(c.slug).map((p) => (
                <li key={p.slug}>
                  <Link to={productPath(p)} className="text-[0.875rem] text-ink/80 transition-colors hover:text-navy-900">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col justify-end">
          <TextLink to="/products">View all products</TextLink>
        </div>
      </div>
      <Link to="/request-a-quote" className="group relative col-span-3 overflow-hidden rounded-[1.125rem]">
        <Img
          name="hero-garlic-bulbs"
          sizes="320px"
          className="h-full min-h-[16rem] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="font-display text-2xl leading-tight">Need a specification quoted?</p>
          <p className="mt-2 text-sm text-white/75">Share your product, quantity and destination.</p>
        </div>
      </Link>
    </div>
  );
}

function CompanyPanel() {
  return (
    <div className="grid grid-cols-12 gap-8">
      <ul className="col-span-8 grid grid-cols-3 gap-4">
        {NAV_COMPANY.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="group block h-full rounded-[1.125rem] p-5 ring-1 ring-line transition-colors duration-300 hover:bg-mist hover:ring-navy-200">
              <span className="font-display text-[1.45rem] leading-tight text-navy-900">{item.label}</span>
              <span className="mt-2 block text-[0.875rem] leading-relaxed text-muted">{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="col-span-4 flex items-center gap-5 rounded-[1.125rem] bg-navy-900 p-5 text-white">
        <Img name="menu-green-wheat" sizes="120px" className="h-28 w-24 shrink-0 rounded-[0.875rem] object-cover" />
        <p className="font-display text-xl leading-snug">
          Our journey begins in Kesur, Madhya Pradesh, with a family connection to farming.
        </p>
      </div>
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <Link
        to={NAV_SERVICES.export.to}
        className="group col-span-4 flex flex-col justify-between rounded-[1.125rem] bg-navy-900 p-6 text-white transition-colors hover:bg-navy-800"
      >
        <span className="font-display text-[1.6rem] leading-tight">{NAV_SERVICES.export.label}</span>
        <span className="mt-3 block text-[0.875rem] leading-relaxed text-white/70">{NAV_SERVICES.export.description}</span>
        <span className="mt-6 text-sm font-semibold text-gold-300">Explore export services</span>
      </Link>
      <div className="col-span-8 rounded-[1.125rem] bg-vedic-50 p-6 ring-1 ring-vedic-800/10">
        <Link to={VEDIC_PATH} className="flex items-center gap-2 font-display text-[1.6rem] leading-tight text-vedic-900 hover:text-vedic-700">
          <Sparkle size={16} weight="fill" className="text-saffron-500" />
          {VEDIC_TITLE}
        </Link>
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {NAV_SERVICES.vedic.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="block h-full rounded-[0.875rem] bg-white p-4 ring-1 ring-vedic-800/10 transition-colors hover:ring-saffron-500/50">
                <span className="font-display text-[1.25rem] leading-tight text-vedic-900">{item.label}</span>
                <span className="mt-1.5 block text-[0.8125rem] leading-relaxed text-muted">{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
