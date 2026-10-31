import { createContext, useContext, useEffect } from 'react';
import { SITE, absoluteUrl } from '../config/site';

export type JsonLd = Record<string, unknown>;

export type HeadData = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  noindex?: boolean;
  jsonLd?: JsonLd[];
};

/**
 * Head management without a runtime dependency.
 * During prerendering a collector receives the page's head data, which the build script
 * writes into static HTML. In the browser the same data updates existing tags in place,
 * so tags are never duplicated.
 */
export type HeadCollector = { data?: HeadData };
const HeadContext = createContext<HeadCollector | null>(null);
export const HeadCollectorProvider = HeadContext.Provider;

const GOOGLE_VERIFY = (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION ?? '').trim();

function resolve(d: HeadData) {
  const title = d.title.includes(SITE.name) ? d.title : `${d.title} | ${SITE.legalName}`;
  const url = absoluteUrl(d.path);
  const image = d.image ? (/^https?:/.test(d.image) ? d.image : absoluteUrl(d.image)) : absoluteUrl(SITE.ogImage);
  const robots = d.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  return { title, url, image, robots, description: d.description, type: d.type ?? 'website', jsonLd: d.jsonLd ?? [] };
}

type Resolved = ReturnType<typeof resolve>;

const META_TAGS: Array<{ attr: 'name' | 'property'; key: string; value: (r: Resolved) => string }> = [
  { attr: 'name', key: 'description', value: (r) => r.description },
  { attr: 'name', key: 'robots', value: (r) => r.robots },
  { attr: 'property', key: 'og:type', value: (r) => r.type },
  { attr: 'property', key: 'og:site_name', value: () => SITE.name },
  { attr: 'property', key: 'og:title', value: (r) => r.title },
  { attr: 'property', key: 'og:description', value: (r) => r.description },
  { attr: 'property', key: 'og:url', value: (r) => r.url },
  { attr: 'property', key: 'og:image', value: (r) => r.image },
  { attr: 'property', key: 'og:locale', value: () => 'en_IN' },
  { attr: 'name', key: 'twitter:card', value: () => 'summary_large_image' },
  { attr: 'name', key: 'twitter:title', value: (r) => r.title },
  { attr: 'name', key: 'twitter:description', value: (r) => r.description },
  { attr: 'name', key: 'twitter:image', value: (r) => r.image },
];

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const serializeJsonLd = (data: JsonLd) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Static HTML for the prerender step. */
export function renderHead(data: HeadData): string {
  const r = resolve(data);
  const lines = [
    `<title>${escapeAttr(r.title)}</title>`,
    `<link rel="canonical" href="${escapeAttr(r.url)}" />`,
    ...META_TAGS.map((m) => `<meta ${m.attr}="${m.key}" content="${escapeAttr(m.value(r))}" />`),
  ];
  if (r.image.endsWith('/og-image.jpg')) {
    lines.push('<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />');
  }
  if (GOOGLE_VERIFY) lines.push(`<meta name="google-site-verification" content="${escapeAttr(GOOGLE_VERIFY)}" />`);
  for (const ld of r.jsonLd) {
    lines.push(`<script type="application/ld+json" data-seo-jsonld>${serializeJsonLd(ld)}</script>`);
  }
  return lines.join('\n    ');
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function applyHead(data: HeadData) {
  const r = resolve(data);
  document.title = r.title;
  META_TAGS.forEach((m) => upsertMeta(m.attr, m.key, m.value(r)));

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = r.url;

  document.head.querySelectorAll('script[data-seo-jsonld]').forEach((el) => el.remove());
  for (const ld of r.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-jsonld', '');
    script.textContent = serializeJsonLd(ld);
    document.head.appendChild(script);
  }
}

export function Seo(props: HeadData) {
  const collector = useContext(HeadContext);
  if (collector) collector.data = props;

  const signature = JSON.stringify(props);
  useEffect(() => {
    applyHead(JSON.parse(signature) as HeadData);
  }, [signature]);

  return null;
}

/* ---------- Structured data builders ---------- */

export const organizationLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.legalName,
  alternateName: SITE.name,
  slogan: SITE.tagline,
  description: SITE.description,
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', url: absoluteUrl(SITE.logo) },
  email: SITE.email,
  ...(SITE.phone ? { telephone: SITE.phone } : {}),
  address: {
    '@type': 'PostalAddress',
    ...(SITE.address.street ? { streetAddress: SITE.address.street } : {}),
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    ...(SITE.address.postalCode ? { postalCode: SITE.address.postalCode } : {}),
    addressCountry: SITE.address.countryCode,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE.email,
      ...(SITE.phone ? { telephone: SITE.phone } : {}),
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  employee: { '@type': 'Person', name: SITE.director.name, jobTitle: SITE.director.title },
  sameAs: Object.values(SITE.social).filter(Boolean),
});

export const websiteLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: `${SITE.url}/`,
  inLanguage: 'en',
  publisher: { '@id': `${SITE.url}/#organization` },
});

export const breadcrumbLd = (items: Array<{ name: string; path: string }>): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const faqLd = (faqs: Array<{ q: string; a: string }>): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
