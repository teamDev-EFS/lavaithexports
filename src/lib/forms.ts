import { SITE } from '../config/site';
import { trackEvent } from './analytics';

export type FormName = 'quote' | 'contact' | 'vedic';
export type FormPayload = Record<string, string | boolean | undefined>;

export type SubmitResult =
  | { status: 'sent' }
  | { status: 'whatsapp'; url: string }
  | { status: 'handoff'; mailto: string; summary: string };

/**
 * Frontend-only form delivery. The provider is chosen at build time so the same code
 * works on Netlify and on static hosting such as Hostinger:
 *   endpoint  POST JSON to VITE_FORM_ENDPOINT (Formspree, Web3Forms, Getform and similar)
 *   netlify   Netlify Forms (set automatically by netlify.toml)
 *   mailto    no service configured: opens the visitor's email app with the enquiry prefilled
 */
const env = import.meta.env;
const endpoint = (env.VITE_FORM_ENDPOINT ?? '').trim();
const accessKey = (env.VITE_FORM_ACCESS_KEY ?? '').trim();
const provider: 'endpoint' | 'netlify' | 'mailto' = endpoint
  ? 'endpoint'
  : env.VITE_FORM_PROVIDER === 'netlify'
    ? 'netlify'
    : 'mailto';

const SUBJECTS: Record<FormName, string> = {
  quote: 'Quote request',
  contact: 'Website enquiry',
  vedic: 'Vedic Pooja, Astrology & Vastu enquiry',
};

const LABELS: Record<string, string> = {
  product: 'Product',
  productForm: 'Preferred form / grade',
  quantity: 'Required quantity',
  frequency: 'Order frequency',
  destinationCountry: 'Destination country',
  destinationPort: 'Destination port',
  packaging: 'Packaging preference',
  privateLabel: 'Private label',
  requirements: 'Specifications / documents',
  sampleRequest: 'Sample requested',
  service: 'Service',
  format: 'Preferred format',
  location: 'Location',
  preferredDate: 'Preferred date',
  topic: 'Topic',
  company: 'Company',
  name: 'Name',
  email: 'Email',
  phone: 'Phone / WhatsApp',
  message: 'Message',
};

const ORDER = Object.keys(LABELS);
const rank = (key: string) => (ORDER.includes(key) ? ORDER.indexOf(key) : ORDER.length);

/** Drops empty values and orders fields the way the form presents them. */
function normalise(data: FormPayload): Record<string, string> {
  const out: Record<string, string> = {};
  const entries = Object.entries(data).sort(([a], [b]) => rank(a) - rank(b));
  for (const [key, value] of entries) {
    if (value === undefined || value === '' || value === false) continue;
    out[key] = value === true ? 'Yes' : String(value).trim();
  }
  return out;
}

export function summarise(data: Record<string, string>): string {
  return Object.entries(data)
    .filter(([key]) => key !== 'pageUrl')
    .map(([key, value]) => `${LABELS[key] ?? key}: ${value}`)
    .join('\n');
}

function subjectFor(form: FormName, data: Record<string, string>) {
  const who = data.company || data.name || '';
  const what = data.product || data.service || data.topic || '';
  return [SUBJECTS[form], what, who].filter(Boolean).join(' | ');
}

const WHATSAPP_TITLES: Record<FormName, string> = {
  quote: 'Quote request for Lavaith Exports',
  contact: 'Enquiry for Lavaith Exports',
  vedic: 'Vedic Pooja, Astrology & Vastu enquiry',
};

/** Formats an enquiry as a readable WhatsApp message. */
export function whatsappMessage(form: FormName, raw: FormPayload): string {
  const data = normalise(raw);
  const lines = Object.entries(data).map(([key, value]) => `*${LABELS[key] ?? key}:* ${value}`);
  const page = typeof window !== 'undefined' ? `\n\nSent from ${window.location.href}` : '';
  return `*${WHATSAPP_TITLES[form]}*\n\n${lines.join('\n')}${page}`;
}

/**
 * Opens WhatsApp with the enquiry prefilled for the business number.
 * Uses wa.me, which opens the app on phones and WhatsApp Web on desktop.
 */
export function sendViaWhatsApp(form: FormName, raw: FormPayload): string {
  if (!SITE.whatsapp || typeof window === 'undefined') return '';
  const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappMessage(form, raw))}`;
  trackEvent('whatsapp_enquiry', { form });
  // Not passing "noopener" as a feature: that makes window.open return null, which
  // would be indistinguishable from a blocked popup. The opener is cleared instead.
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
  return url;
}

export async function submitForm(form: FormName, raw: FormPayload): Promise<SubmitResult> {
  const data = normalise({ ...raw, pageUrl: typeof window !== 'undefined' ? window.location.href : '' });
  const subject = subjectFor(form, data);

  if (provider === 'endpoint') {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...data,
        form,
        subject,
        _subject: subject,
        from_name: SITE.legalName,
        ...(data.email ? { replyto: data.email, _replyto: data.email } : {}),
        ...(accessKey ? { access_key: accessKey } : {}),
      }),
    });
    if (!res.ok) throw new Error(`Form service responded with ${res.status}`);
    trackEvent('form_submit', { form, provider });
    return { status: 'sent' };
  }

  if (provider === 'netlify') {
    const body = new URLSearchParams({ 'form-name': form, subject, ...data });
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    if (!res.ok) throw new Error(`Form submission failed with ${res.status}`);
    trackEvent('form_submit', { form, provider });
    return { status: 'sent' };
  }

  const summary = summarise(data);
  const to = form === 'vedic' ? SITE.servicesEmail : SITE.email;
  const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
  trackEvent('form_submit', { form, provider });
  return { status: 'handoff', mailto, summary };
}

export const whatsappEnabled = Boolean(SITE.whatsapp);
