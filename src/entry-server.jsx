import { renderToReadableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { ToastProvider } from './components/ui';
export { publicPages } from './data/seoPages';
export { default as heroPoster } from './assets/hero/hero.jpg';
export { generateMetaTags, buildPageSchemas } from './utils/seo';

export async function render(url) {
  const stream = await renderToReadableStream(
    <ToastProvider><App Router={StaticRouter} routerProps={{ location: url }} /></ToastProvider>,
    { onError(error) { throw error; } },
  );
  await stream.allReady;
  return new Response(stream).text();
}
