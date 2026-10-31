# Deployment

The site builds to static files in `dist/`. Every page is a real HTML file (`/about` is `dist/about.html`), so no server code is needed.

Before the first deploy, confirm the live domain in `VITE_SITE_URL` (default `https://www.lavaithexports.com`). It is used for canonical URLs, the sitemap and social previews.

## 1. Netlify

1. Push the repository to GitHub, GitLab or Bitbucket and choose **Add new site > Import an existing project** in Netlify.
2. Build settings are read from `netlify.toml`: build command `npm run build`, publish directory `dist`, Node 22.
3. Under **Site configuration > Environment variables**, set at least `VITE_SITE_URL`. Optional: `VITE_GA_MEASUREMENT_ID`, `VITE_GOOGLE_SITE_VERIFICATION`.
4. Deploy. Netlify detects the `quote`, `contact` and `vedic` forms automatically.
5. Under **Forms > Form notifications**, add an email notification so enquiries reach the team's inbox.
6. Under **Domain management**, add the custom domain and set the `www` version as primary.

Netlify serves `dist/404.html` with a real 404 status for unknown URLs and applies the security and caching headers in `netlify.toml`.

### Pausing the Netlify site

The Netlify build runs `scripts/netlify-build.mjs`. When `SITE_PAUSED=true`, it skips the real build and publishes only a neutral "This website is temporarily unavailable" page (no site content, `noindex`, other URLs return 404).

To pause:

1. Netlify > **Project configuration > Environment variables**: add `SITE_PAUSED` with value `true`.
2. **Deploys > Trigger deploy > Deploy site**. The paused page is live within a minute.
3. Optional, to avoid paying for further builds: **Project configuration > Build & deploy > Continuous deployment > Stop builds**.

To resume: delete `SITE_PAUSED` (or set it to `false`), activate builds again if you stopped them, then **Trigger deploy**.

Pausing from code instead: uncomment `SITE_PAUSED = "true"` in `netlify.toml`, commit and push. Values in `netlify.toml` override the Netlify UI, so remove the line again to resume.

Hostinger and local builds use `npm run build` and are never affected by this switch.

## 2. Hostinger (Apache shared hosting)

1. Create a `.env` file from `.env.example`. For working email delivery of forms on Hostinger, set `VITE_FORM_ENDPOINT` (for example a Formspree form URL, or `https://api.web3forms.com/submit` with `VITE_FORM_ACCESS_KEY`). Without it, forms open the visitor's email app, and WhatsApp sending works either way.
2. Run `npm install` and then `npm run build`.
3. In hPanel **File Manager**, open `public_html`, upload the **contents** of `dist/` (not the folder itself), including the hidden `.htaccess` file.
4. Enable the free SSL certificate in hPanel. `.htaccess` forces HTTPS, redirects the bare domain to `www`, serves clean URLs without `.html`, returns the custom 404 page and sets caching and security headers.

If the site should run without `www`, remove the two "Canonical host" lines in `public/.htaccess`, set `VITE_SITE_URL` accordingly and rebuild.

## After going live

- Submit `https://www.lavaithexports.com/sitemap.xml` in Google Search Console.
- Rebuild and redeploy after changing any `VITE_*` value, because the values are baked in at build time.
