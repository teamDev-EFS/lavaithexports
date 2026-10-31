/**
 * Business details used across the site, structured data and forms.
 * Update this file (or the VITE_* variables in .env) before going live.
 * Empty values are hidden in the UI rather than shown as placeholders.
 */
const env = import.meta.env;

const clean = (value: string | undefined) => (value ?? '').trim();
const digitsOnly = (value: string) => value.replace(/[^\d]/g, '');

const phone = clean(env.VITE_CONTACT_PHONE) || '+91 93000 00383';
const whatsapp = digitsOnly(clean(env.VITE_WHATSAPP_NUMBER) || phone);

export const SITE = {
  name: 'Lavaith Exports',
  legalName: 'Lavaith Exports LLP',
  tagline: 'From Indian Roots to Global Routes',
  description:
    'Lavaith Exports LLP connects global buyers with Indian agricultural commodities, spices, plant-based powders, handicrafts and handloom sarees, rooted in a family farming tradition in Kesur, Madhya Pradesh.',
  url: (clean(env.VITE_SITE_URL) || 'https://www.lavaithexports.com').replace(/\/+$/, ''),
  email: clean(env.VITE_CONTACT_EMAIL) || 'info@lavaithexports.com',
  servicesEmail: clean(env.VITE_SERVICES_EMAIL) || clean(env.VITE_CONTACT_EMAIL) || 'info@lavaithexports.com',
  /** Display format. Override with VITE_CONTACT_PHONE. */
  phone,
  /** International format digits only. Falls back to the phone number. */
  whatsapp,
  address: {
    street: clean(env.VITE_ADDRESS_STREET),
    locality: 'Kesur',
    region: 'Madhya Pradesh',
    postalCode: clean(env.VITE_ADDRESS_POSTCODE),
    country: 'India',
    countryCode: 'IN',
  },
  social: {
    linkedin: clean(env.VITE_SOCIAL_LINKEDIN),
    instagram: clean(env.VITE_SOCIAL_INSTAGRAM) || 'https://www.instagram.com/lavaith_exports/',
    facebook: clean(env.VITE_SOCIAL_FACEBOOK),
  },
  director: { name: 'Megha Devmurar', title: 'Director' },
  instagramHandle: 'lavaith_exports',
  logo: '/brand/lavaith-logo.png',
  ogImage: '/og-image.jpg',
} as const;

export const BUILD_YEAR: number = __BUILD_YEAR__;

export const addressLine = () =>
  [SITE.address.street, SITE.address.locality, SITE.address.region, SITE.address.postalCode, SITE.address.country]
    .filter(Boolean)
    .join(', ');

export const telHref = () => (SITE.phone ? `tel:+${digitsOnly(SITE.phone)}` : '');

export const whatsappHref = (message?: string) =>
  SITE.whatsapp
    ? `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`
    : '';

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
