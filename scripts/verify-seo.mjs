import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import worker from '../src/worker.js';

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(urls).size, urls.length);
assert.ok(urls.length > 8);
const titles = new Set();
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const html = await readFile(`dist${pathname === '/' ? '' : pathname}/index.html`, 'utf8');
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, url);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
  assert.match(html, /<h1[ >]/);
  assert.doesNotMatch(html, /content="noindex/);
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert.ok(!titles.has(title), `Duplicate title: ${title}`);
  titles.add(title);
  const image = html.match(/property="og:image" content="([^"]+)"/)[1];
  if (image.startsWith('https://avioraceylon.com/')) await access(`dist${decodeURI(new URL(image).pathname)}`);
  for (const match of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    const schema = JSON.parse(match[1]);
    assert.doesNotMatch(JSON.stringify(schema), /aggregateRating|"@type":"Review"/);
  }
}
assert.match(await readFile('dist/404.html', 'utf8'), /content="noindex, follow"/);
await access('dist/googleeafef9ea59f2e8a1.html');
const redirect = await worker.fetch(new Request('https://www.avioraceylon.com/travel-packages?test=1'), {});
assert.equal(redirect.status, 301);
assert.equal(redirect.headers.get('location'), 'https://avioraceylon.com/travel-packages?test=1');
const missing = await worker.fetch(new Request('https://avioraceylon.com/missing'), { ASSETS: { fetch: async () => new Response('Not Found', { status: 404 }) } });
assert.equal(missing.status, 404);
console.log(`SEO checks passed for ${urls.length} pages, share images, JSON-LD, verification file and worker responses.`);
