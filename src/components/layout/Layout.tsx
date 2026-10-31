import { Suspense, useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { AnimatePresence, m } from 'motion/react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { Header } from './Header';
import { Footer } from './Footer';
import { whatsappHref } from '../../config/site';
import { GA_ID, loadAnalytics, readConsent, trackPageView, writeConsent } from '../../lib/analytics';

export function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <>
      <div id="top-sentinel" aria-hidden className="pointer-events-none absolute top-0 left-0 h-24 w-px" />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-navy-900 focus:shadow-lg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[100dvh] bg-navy-950" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <ConsentBanner />
    </>
  );
}

function WhatsAppButton() {
  const href = whatsappHref('Hello Lavaith Exports, I would like to make an enquiry.');
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lavaith Exports on WhatsApp"
      className="group fixed right-5 bottom-5 z-30 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-[#1f8f4e] pr-4 pl-4 text-white shadow-[0_18px_40px_-16px_rgba(31,143,78,0.8)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.97]"
    >
      <WhatsappLogo size={26} weight="fill" />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap opacity-0 transition-all duration-500 group-hover:ml-2 group-hover:max-w-40 group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}

function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const consent = readConsent();
    if (consent === 'granted') loadAnalytics();
    else if (consent === null) setVisible(true);
  }, []);

  const choose = (value: 'granted' | 'denied') => {
    writeConsent(value);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          role="region"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-xl rounded-[1.375rem] bg-white p-5 shadow-[0_24px_60px_-24px_rgba(11,42,80,0.5)] ring-1 ring-navy-900/10 sm:inset-x-6"
        >
          <p className="text-sm leading-relaxed text-ink/85">
            We use analytics cookies to understand how visitors use this site. You can accept or decline. Read our{' '}
            <Link to="/privacy-policy" className="font-semibold underline decoration-gold-400 underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => choose('granted')} className="h-10 rounded-full bg-navy-900 px-5 text-sm font-semibold text-white">
              Accept
            </button>
            <button type="button" onClick={() => choose('denied')} className="h-10 rounded-full px-5 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/20">
              Decline
            </button>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
