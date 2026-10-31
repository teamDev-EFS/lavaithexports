# Lavaith Exports LLP website

Corporate website for Lavaith Exports LLP: *From Indian Roots to Global Routes*.

Frontend only. React 19, React Router 7, Tailwind CSS 4, Motion, built with Vite and prerendered to static HTML for every route, so it can be hosted on Netlify, Hostinger or any static host.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck, build, prerender into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

Node 20.19 or newer is required (Node 22 recommended).

## Where things live

| What | Where |
| --- | --- |
| Business details (email, phone, WhatsApp, address, Instagram, director) | `src/config/site.ts`, overridable with `VITE_*` variables (see `.env.example`) |
| Products and categories | `src/data/products.ts` |
| Vedic services, FAQs, gallery, process steps | `src/data/content.ts` |
| Insights articles | `src/data/insights.ts` |
| Images | `src/assets/images/` (WebP, `-sm` files are the 720px versions), registered in `src/data/image-meta.ts` |
| Logo files and icons | `public/brand/`, `public/*.png`, `public/og-image.jpg` |
| Design tokens (colours, fonts, radii) | `src/styles/index.css` |

### Adding or replacing a product photo

1. Export the photo as WebP at two widths: `name.webp` (1200 to 1600px wide) and `name-sm.webp` (720px wide).
2. Put both in `src/assets/images/` and add an entry with its width, height and alt text to `src/data/image-meta.ts`.
3. Reference the name in the product's `images` list in `src/data/products.ts`. The first image is the card and share image.

Set `samplePhotos: true` on a product once its photos show real product samples, so the page labels them correctly.

## Enquiries without a backend

Quote, contact and Vedic forms work without a server:

- **Send on WhatsApp** opens WhatsApp with the validated enquiry prefilled for the business number.
- **Request a Quote / Send Message** delivers through Netlify Forms on Netlify, through any form service set in `VITE_FORM_ENDPOINT` (Formspree, Web3Forms and similar) on other hosts, or, if neither is configured, opens the visitor's email app with the enquiry prefilled.

## SEO

Each route is prerendered with its own title, description, canonical URL, Open Graph tags and JSON-LD. `sitemap.xml` and `robots.txt` are generated on every build from `VITE_SITE_URL`.

See [DEPLOYMENT.md](DEPLOYMENT.md) for Netlify and Hostinger.
