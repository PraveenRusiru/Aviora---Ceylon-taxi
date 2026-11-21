# Live SEO technical check — 17 November 2026

Read-only HTTP inspection of all 30 URLs in the live sitemap at https://avioraceylon.com/sitemap.xml. Per-page evidence is in SEO_LIVE_AUDIT.json.

- All 30 URLs returned 200, had unique titles and meta descriptions, self-referencing canonical links, one h1, and index/follow directives. No X-Robots-Tag header was returned on these responses.
- JSON-LD parsed on all 30 pages. The 7-day tour includes business, website, organization, webpage, breadcrumb and TouristTrip data. This checks presence and JSON syntax, not Google rich-result eligibility, semantic validity of every property or business-claim accuracy.
- www and HTTP homepage requests reached the canonical HTTPS non-www homepage. Two deliberately nonexistent URLs returned 404.
- robots.txt allows public crawling, disallows /api/, and identifies the live sitemap.
- The live main JavaScript bundle contained no GA4/GTM measurement ID or gtag loader. Local source defines initializeAnalytics but never calls it. Booking and WhatsApp event hooks exist; receipt by GA4 has not been demonstrated. External runtime tag injection was not tested in a browser.
- Google indexing, last crawl and Google-selected canonical remain unverified. Public HTTP success and index directives do not establish inclusion in Google's index. Check the indexed result in Search Console URL Inspection; Test Live URL checks current fetchability/indexability separately.

No real booking was submitted and no analytics configuration was changed. To complete analytics verification, supply the intended GA4 measurement ID and confirm the site's consent setup, then test event receipt in DebugView. To complete indexing verification, inspect the homepage and representative tours in the verified Search Console property.

Reference: https://support.google.com/webmasters/answer/9012289
