import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import worker from '../src/worker.js';

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(urls).size, urls.length);
assert.ok(urls.length > 8);
const titles = new Set();
const descriptions = new Set();
const linkedPages = new Set();
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const html = await readFile(`dist${pathname === '/' ? '' : pathname}/index.html`, 'utf8');
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, url);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `Expected one main heading: ${url}`);
  const description = html.match(/name="description" content="([^"]+)"/)[1];
  assert.ok(!descriptions.has(description), `Duplicate description: ${url}`);
  descriptions.add(description);
  for (const link of html.matchAll(/<a[^>]*href="(\/[^"]*)"/g)) {
    const target = new URL(link[1].replaceAll('&amp;', '&'), url);
    if (!target.pathname.includes('.')) {
      assert.ok(urls.includes(target.origin + target.pathname), `Broken internal link from ${url}: ${target.pathname}`);
      if (target.href !== url) linkedPages.add(target.origin + target.pathname);
    }
  }
  assert.doesNotMatch(html, /content="noindex/);
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert.ok(!titles.has(title), `Duplicate title: ${title}`);
  titles.add(title);
  const image = html.match(/property="og:image" content="([^"]+)"/)[1];
  if (image.startsWith('https://avioraceylon.com/')) await access(`dist${decodeURI(new URL(image).pathname)}`);
  for (const match of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    const schema = JSON.parse(match[1]);
    if (pathname.split('/').filter(Boolean).length === 2) {
      const breadcrumb = schema['@graph'].find(item => item['@type'] === 'BreadcrumbList');
      assert.equal(breadcrumb.itemListElement.at(-1).item, url);
      assert.equal(breadcrumb.itemListElement.length, 3);
    }
    assert.doesNotMatch(JSON.stringify(schema), /aggregateRating|"@type":"Review"/);
  }
}
for (const url of urls) assert.ok(linkedPages.has(url), `Orphan page: ${url}`);
const home = await readFile('dist/index.html', 'utf8');
assert.match(home, /preload="none"/);
assert.doesNotMatch(home, /<source[^>]*mp4/);
assert.match(await readFile('dist/404.html', 'utf8'), /content="noindex, follow"/);
await access('dist/googleeafef9ea59f2e8a1.html');
const redirect = await worker.fetch(new Request('https://www.avioraceylon.com/travel-packages?test=1'), {});
assert.equal(redirect.status, 301);
assert.equal(redirect.headers.get('location'), 'https://avioraceylon.com/travel-packages?test=1');
const missing = await worker.fetch(new Request('https://avioraceylon.com/missing'), { ASSETS: { fetch: async () => new Response('Not Found', { status: 404 }) } });
assert.equal(missing.status, 404);
console.log(`SEO checks passed for ${urls.length} pages, share images, JSON-LD, verification file and worker responses.`);

const sevenDay = await readFile('dist/travel-packages/sri-lanka-round-tour-7-days/index.html', 'utf8');
assert.doesNotMatch(sevenDay, /Total per vehicle for the tour|Ticket Prices|\$[0-9]/);
assert.match(sevenDay, /Meet your chauffeur at CMB Airport or Colombo/);
assert.match(sevenDay, /7-Day Sri Lanka Tour with a Private Driver/);
assert.doesNotMatch(sevenDay, /Per person \(twin share\)/);
assert.doesNotMatch(await readFile('dist/travel-packages/cultural-triangle-explorer/index.html', 'utf8'), /Per person for the tour|Ticket Prices|\$[0-9]/);
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const html = await readFile(`dist${pathname === '/' ? '' : pathname}/index.html`, 'utf8');
  assert.doesNotMatch(html, /SLTDA\/REG\/2024\/001234|#1 Rated|Trusted by thousands|100% Elephant Guarantee|guaranteed wild elephant herds/i);
  assert.doesNotMatch(html, /<a[^>]*href=""/);
  if (pathname.startsWith('/travel-packages')) assert.doesNotMatch(html, /\$\d|Ticket Prices|Estimated Total Ticket Cost|Price: (?:Low|High)/i, `Unexpected price on ${url}`);
}
assert.match(home, /Displayed safari rates cover the jeep and tracker only/);
for (const platform of ['Facebook', 'Instagram', 'Twitter', 'YouTube']) {
  assert.ok(!home.includes(`aria-label="Home (${platform} profile not configured)"`));
}
console.log('Content checks passed: pricing basis, safari exclusions, homepage social links and unsupported claims.');
