/**
 * Static prerendering. Renders every route to HTML with its own title, meta tags and
 * structured data, so search engines and link previews see real content on any static host.
 *
 * Output uses "clean URL" files: /about -> dist/about.html, served without a trailing slash
 * by Netlify automatically and by Apache (Hostinger) through public/.htaccess.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, '.ssr');

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--seo-start-->')) {
  throw new Error('dist/index.html is missing the prerender markers.');
}

const { render, routes, siteUrl } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const build = async (url) => {
  const { html, head } = await render(url);
  return template.replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, head).replace('<!--app-html-->', html);
};

const fileFor = (route) => (route === '/' ? path.join(dist, 'index.html') : path.join(dist, `${route.slice(1)}.html`));

for (const { path: route } of routes) {
  const file = fileFor(route);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, await build(route), 'utf8');
}
await fs.writeFile(path.join(dist, '404.html'), await build('/404-not-found'), 'utf8');

const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    ({ path: route, priority }) =>
      `  <url><loc>${siteUrl}${route === '/' ? '/' : route}</loc><lastmod>${today}</lastmod><priority>${priority.toFixed(1)}</priority></url>`,
  ),
  '</urlset>',
  '',
].join('\n');
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`, 'utf8');

await fs.rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes + 404.html, sitemap.xml and robots.txt for ${siteUrl}`);
