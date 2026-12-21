import { build } from 'vite';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
try {
  await build({ build: { ssr: 'src/entry-server.jsx', outDir: 'dist-ssr', rollupOptions: { output: { manualChunks: undefined } } } });
  const { render, publicPages, generateMetaTags, buildPageSchemas, heroPoster } = await import('../dist-ssr/entry-server.js');
  const template = await readFile('dist/index.html', 'utf8');
  for (const page of [...publicPages, { url: '/404', title: 'Page Not Found', description: 'The requested page could not be found.', noindex: true }]) {
    const meta = generateMetaTags(page);
    let html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(meta.title)}</title>`);
    const values = { description: meta.description, robots: page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large', 'og:title': meta.title, 'og:description': meta.description, 'og:url': meta.canonical, 'og:image': meta.openGraph.image, 'og:image:alt': meta.title, 'twitter:title': meta.title, 'twitter:description': meta.description, 'twitter:image': meta.twitter.image };
    for (const [key, value] of Object.entries(values)) {
      html = html.replace(new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*/?>`), (_, attr) => `<meta ${attr}="${key}" content="${escape(value)}" />`);
    }
    html = html.replace(/(<link rel="(?:canonical|alternate)"[^>]*href=")[^"]*/g, `$1${escape(meta.canonical)}`);
    const schemas = buildPageSchemas(page);
    html = html.replace('</head>', `<script type="application/ld+json" data-schema-type="static">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas }).replaceAll('<', '\\u003c')}</script>\n<style>/* Keep generated content readable before JavaScript starts. */ html:not([data-app-ready]) #root [style*="opacity:0"] { opacity: 1 !important; }</style></head>`);
    if (page.url === '/') html = html.replace('</head>', `<link rel="preload" as="image" href="${escape(heroPoster)}" fetchpriority="high" /></head>`);
    const body = await render(page.url);
    html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const target = page.url === '/404' ? 'dist/404.html' : path.join('dist', page.url, 'index.html');
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicPages.map(page => `  <url><loc>${escape(generateMetaTags(page).canonical)}</loc></url>`).join('\n')}\n</urlset>\n`;
  await writeFile('dist/sitemap.xml', sitemap);
  await writeFile('public/sitemap.xml', sitemap);
  console.log(`Generated ${publicPages.length} public pages, sitemap and 404 page.`);
} finally {
  await rm('dist-ssr', { recursive: true, force: true });
}
