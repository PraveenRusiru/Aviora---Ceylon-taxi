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

## Additional optimisation pass

- Centralised metadata resolution so static HTML and client-side page effects use the same titles, descriptions, images and canonical URLs. Shortened repetitive tour titles and truncate long descriptions at word boundaries.
- Added WebPage, WebSite, Organization and detail-page BreadcrumbList structured data using the existing visible breadcrumb hierarchy. Tour schemas retain canonical IDs on navigation; service pages now have service markup in initial HTML.
- Corrected the duplicated homepage heading and duplicate JSX attributes. The heading now explicitly identifies private drivers and airport transfers; removed the unsupported “#1 Rated” hero label.
- Replaced links to nonexistent help, cancellation, terms and privacy pages with real contact/about/quote destinations. Form copy no longer claims agreement to unavailable policies. Owner-approved policy content still needs to be supplied before those pages can be published.
- Preloaded the homepage poster and deferred the background video until after page load. Reduced-motion and data-saving preferences keep the poster instead of downloading the video.
- Expanded `npm run test:seo` to require unique descriptions, exactly one h1, working internal page links, inbound links for every sitemap page, detail breadcrumbs and deferred video markup.

Reference: [Google title guidance](https://developers.google.com/search/docs/appearance/title-link) and [breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb). These changes do not establish a measured ranking or Core Web Vitals improvement; validate production after deployment.

## Traveller-confidence corrections

- Added explicit package pricing bases: the four round tours are per vehicle; the remaining packages retain their per-person basis. Vehicle option labels use a neutral `priceDisplay` field. No monetary amounts were changed. JSON-LD offers repeat the advertised pricing basis.
- Individual safari park-card rates cover the jeep and tracker, excluding entrance tickets and hotel transfers. Combined safari/transfer packages are labelled separately as estimates, with ticket costs to be confirmed in an itemised quote. Removed blanket all-inclusive ticket claims.
- Per the owner's instruction, unconfigured social buttons link to `/`, with accessible labels and tooltips explaining the homepage destination. No social profile URLs were invented.
- Removed the unverified SLTDA registration number, licensing badges, review-rating statistics, transfer counts, “trusted by thousands” wording and guaranteed elephant sightings. Repository content did not provide substantiation for these claims; this is not a finding that the business lacks credentials. Restore specific credentials or ratings only with owner-supplied evidence.
- Build and SEO/content checks cover pricing labels, safari exclusions, social fallback destinations and removal of the flagged claims. Google indexing remains unverified.
