# SEO implementation and deployment checks

Implemented against `Aviora_Ceylon_SEO_Code_Fixes.md` (16 November 2026).

- Kept the existing canonical host, https://avioraceylon.com, and all 30 public routes.
- `npm run build` renders actual React pages to static HTML, generates unique initial metadata and a sitemap from `src/data/seoPages.js`, and creates a noindex 404 page. Existing client rendering and booking components remain in use.
- Static content is visible before JavaScript starts. Activity images now use bundled real assets; the share image and hero poster use an existing Galle photo. The Google verification file is served at the root.
- Removed duplicated homepage structured data, self-serving aggregate ratings, inconsistent business coordinates and the nonfunctional search action. Unknown service prices are no longer advertised as zero.
- Cloudflare assets now serve static pages and real 404s. The worker and Vercel configuration redirect www to the existing canonical host. Deploy the Worker configuration as well as the generated assets when using Cloudflare Workers; older asset-only SPA settings would override this behavior.
- Booking `generate_lead` fires only after an OK server response with `success: true`. WhatsApp clicks use a separate event. Analytics excludes free-text pickup/drop-off details and avoids dispatching twice through gtag and dataLayer. No analytics account or consent configuration was added.
- Contact previously simulated delivery with a timer. It now hands the composed enquiry to WhatsApp and tells the visitor to press Send. It does not claim delivery or record a completed lead.

## Validation

Run `npm run build` and then `npm run test:seo`. The latter checks 30 generated pages, unique titles, canonicals, headings, share image files, parseable JSON-LD without business review stars, verification-file delivery artifacts, the noindex 404 and worker redirect/pass-through logic.

Local Cloudflare preview returned 200 for the homepage, a tour, sitemap, robots, verification file and share image, and 404 for unknown top-level and tour routes. The installed preview runtime required the command-line compatibility date override `2026-05-03`; the production configuration date was preserved. Targeted lint passed; repository-wide lint encountered a filesystem access error on `tailwind.config.js` and existing warnings.

## Still required after deployment

1. Check HTTP/HTTPS and www/non-www redirects, representative tour URLs, robots.txt, sitemap.xml and an invalid URL against production.
2. In Search Console, inspect the homepage and key tours with Test Live URL, check rendered HTML and canonical selection, submit the sitemap and request indexing as appropriate. No authenticated Search Console session was available during implementation.
3. Run mobile PageSpeed Insights and browser checks on the homepage and a tour. Performance scores were not measured here.
4. Verify booking delivery with an agreed test enquiry, WhatsApp handoffs, and GA4 DebugView if analytics and consent handling are configured. No real enquiry was submitted during development.
5. Confirm optional business claims (address, hours, payment methods) with the owner; source code is not independent verification.
