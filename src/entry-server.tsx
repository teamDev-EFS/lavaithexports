import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { HeadCollectorProvider, renderHead, type HeadCollector } from './lib/seo';
import { CATEGORIES, PRODUCTS, categoryPath, productPath } from './data/products';
import { INSIGHTS } from './data/insights';
import { SITE } from './config/site';

async function prerenderHtml(url: string, collector: HeadCollector) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <HeadCollectorProvider value={collector}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HeadCollectorProvider>
    </StrictMode>,
    // React outlines completed boundaries larger than ~12.8 KB into hidden segments swapped in by
    // script. Static pages should carry their content inline, so never outline.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  let html = '';
  for await (const chunk of prelude) html += typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8');
  return html;
}

/** Used by scripts/prerender.mjs at build time only. Waits for lazy routes to resolve. */
export async function render(url: string) {
  const collector: HeadCollector = {};
  const html = await prerenderHtml(url, collector);
  return { html, head: collector.data ? renderHead(collector.data) : '' };
}

export const siteUrl = SITE.url;

export const routes: Array<{ path: string; priority: number }> = [
  { path: '/', priority: 1.0 },
  { path: '/products', priority: 0.9 },
  ...CATEGORIES.map((c) => ({ path: categoryPath(c.slug), priority: 0.8 })),
  ...PRODUCTS.map((p) => ({ path: productPath(p), priority: 0.8 })),
  { path: '/request-a-quote', priority: 0.8 },
  { path: '/about', priority: 0.7 },
  { path: '/farms-and-sourcing', priority: 0.6 },
  { path: '/quality-and-compliance', priority: 0.6 },
  { path: '/export-services', priority: 0.7 },
  { path: '/culture-and-vedic-services', priority: 0.6 },
  { path: '/gallery', priority: 0.5 },
  { path: '/insights', priority: 0.6 },
  ...INSIGHTS.map((i) => ({ path: `/insights/${i.slug}`, priority: 0.5 })),
  { path: '/contact', priority: 0.7 },
  { path: '/privacy-policy', priority: 0.2 },
  { path: '/terms-and-conditions', priority: 0.2 },
];
