import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, lazy, useLayoutEffect } from 'react';
import { applyMetaTags, removeAllDynamicJsonLd } from './utils/seo';
import { trackWhatsAppClick } from './utils/analytics';
import { publicPages } from './data/seoPages';
import { ErrorBoundary } from './components/ui';

const Home = lazy(() => import('./pages/Home'));
const SafariTours = lazy(() => import('./pages/SafariTours'));
const Services = lazy(() => import('./pages/Services'));
const TravelPackages = lazy(() => import('./pages/TravelPackages'));
const ThingsToDo = lazy(() => import('./pages/ThingsToDo'));
const BookNow = lazy(() => import('./pages/BookNow'));
const Contact = lazy(() => import('./pages/Contact'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ServiceDetail = lazy(() => import('./features/services/ServiceDetailPage'));
const PackageDetail = lazy(() => import('./features/packages/PackageDetailPage'));
const ActivityDetail = lazy(() => import('./features/thingsToDo/ActivityDetailPage'));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="text-center">
      <div className="inline-block h-10 w-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" aria-hidden="true" />
      <p className="text-slate-600">Loading...</p>
    </div>
  </div>
);

const NotFound = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
    <div className="text-center px-4">
      <h1 className="text-6xl font-bold text-amber-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-slate-900 mb-4">Page Not Found</h2>
      <p className="text-slate-600 mb-8 max-w-md mx-auto">
        Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
      </p>
      <a href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 transition-colors">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Home
      </a>
    </div>
  </div>
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.documentElement.dataset.appReady = 'true';
    removeAllDynamicJsonLd();
    const page = publicPages.find(page => page.url === pathname.replace(/\/$/, '') || (page.url === '/' && pathname === '/'));
    applyMetaTags(page || { title: 'Page Not Found', description: 'The requested page could not be found.', url: pathname, noindex: true });
    window.history.scrollRestoration = 'manual';
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const onClick = (event) => {
      const anchor = event.target.closest?.('a[href]');
      if (anchor && new URL(anchor.href).hostname === 'wa.me') trackWhatsAppClick('link');
    };
    document.addEventListener('click', onClick);
    const frame = requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    });
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
      document.removeEventListener('click', onClick);
    };
  }, [pathname]);
  return null;
}

function App({ Router = BrowserRouter, routerProps = {} }) {
  return (
    <Router {...routerProps}>
      <ScrollToTop />
      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/safari-tours" element={<SafariTours />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/travel-packages" element={<TravelPackages />} />
            <Route path="/travel-packages/:slug" element={<PackageDetail />} />
            <Route path="/things-to-do" element={<ThingsToDo />} />
            <Route path="/things-to-do/:slug" element={<ActivityDetail />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/book-now" element={<BookNow />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}

export default App;