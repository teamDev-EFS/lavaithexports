import { useState } from 'react';
import { CheckCircle, Copy, EnvelopeSimple, PaperPlaneTilt, WhatsappLogo } from '@phosphor-icons/react';
import { m } from 'motion/react';
import type { SubmitResult } from '../../lib/forms';
import { SITE, whatsappHref } from '../../config/site';
import { Button, ButtonAnchor } from '../ui/Button';

export type FormState =
  | { kind: 'idle' }
  | { kind: 'error'; message: string }
  | { kind: 'done'; result: SubmitResult };

const EASE = [0.16, 1, 0.3, 1] as const;

export function FormDone({ result, onReset, tone = 'navy' }: { result: SubmitResult; onReset: () => void; tone?: 'navy' | 'vedic' }) {
  const [copied, setCopied] = useState(false);
  const accent = tone === 'vedic' ? 'text-saffron-500' : 'text-gold-600';

  if (result.status === 'whatsapp') {
    return (
      <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="py-6" role="status">
        <WhatsappLogo size={44} weight="light" className="text-[#1f8f4e]" />
        <h3 className="mt-5 text-3xl">Your enquiry is ready in WhatsApp</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          WhatsApp has opened with your details filled in for our team at {SITE.phone}. Press send in WhatsApp to deliver it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonAnchor href={result.url} target="_blank" rel="noopener noreferrer" variant="whatsapp" icon={<WhatsappLogo size={16} weight="bold" />}>
            Open WhatsApp again
          </ButtonAnchor>
          <Button variant="outline" onClick={onReset} icon={false}>
            Edit enquiry
          </Button>
        </div>
      </m.div>
    );
  }

  if (result.status === 'sent') {
    return (
      <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="py-6" role="status">
        <CheckCircle size={44} weight="light" className={accent} />
        <h3 className="mt-5 text-3xl">Thank you. Your enquiry is with us.</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          We review every request and will reply by email with availability, indicative details and next steps.
        </p>
        <Button variant="outline" className="mt-8" onClick={onReset} icon={false}>
          Send another enquiry
        </Button>
      </m.div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };
  const wa = whatsappHref(result.summary);

  return (
    <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="py-6" role="status">
      <PaperPlaneTilt size={44} weight="light" className={accent} />
      <h3 className="mt-5 text-3xl">One last step: send your enquiry</h3>
      <p className="mt-3 max-w-md leading-relaxed text-muted">
        Your email app should have opened with the enquiry ready to send to {tone === 'vedic' ? SITE.servicesEmail : SITE.email}. If it did not,
        use one of the options below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonAnchor href={result.mailto} variant={tone === 'vedic' ? 'vedic' : 'primary'} icon={<EnvelopeSimple size={16} weight="bold" />}>
          Open email draft
        </ButtonAnchor>
        <Button variant="outline" onClick={copy} icon={<Copy size={16} weight="bold" />}>
          {copied ? 'Details copied' : 'Copy details'}
        </Button>
        {wa ? (
          <ButtonAnchor href={wa} target="_blank" rel="noopener noreferrer" variant="outline" icon={<WhatsappLogo size={16} weight="bold" />}>
            Send on WhatsApp
          </ButtonAnchor>
        ) : null}
      </div>
      <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-navy-700 underline decoration-gold-400 underline-offset-4">
        Edit or start a new enquiry
      </button>
    </m.div>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-[0.875rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
      {message} You can also write to us directly at{' '}
      <a className="font-semibold underline" href={`mailto:${SITE.email}`}>
        {SITE.email}
      </a>
      .
    </div>
  );
}

/** Secondary action that sends the validated form through WhatsApp. */
export function WhatsAppSubmit({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  if (!SITE.whatsapp) return null;
  return (
    <Button variant="whatsapp" size="lg" onClick={onClick} disabled={disabled} icon={<WhatsappLogo size={18} weight="fill" />}>
      Send on WhatsApp
    </Button>
  );
}
