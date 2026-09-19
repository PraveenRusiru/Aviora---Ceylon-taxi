import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { PackagesGrid } from '../features/packages';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';

const TravelPackages = () => {
  useEffect(() => {
    applyMetaTags({
      title: 'Sri Lanka Tour Packages by Day Count | 3, 5, 7 & 10 Day Round Tours',
      description: 'Book customizable Sri Lanka round tour packages (3 Days, 5 Days, 7 Days, 10 Days) with private English-speaking drivers. Explore Sigiriya, Kandy, Nuwara Eliya, Yala, Galle & Ella in comfort.',
      keywords: 'sri lanka round tours, 3 day tour sri lanka, 5 day tour sri lanka, 7 day sri lanka tour driver, 10 days in sri lanka round tours, sri lanka travel packages with private driver, chauffeur guide tour sri lanka',
      url: '/travel-packages',
    });
    
    const schema = buildLocalBusinessSchema();
    injectJsonLd(schema);
  }, []);

  return (
    <>
      <Navbar />
      
      <main id="main-content">
        <section className="bg-brand-900 text-white py-20 lg:py-28" aria-labelledby="page-title">
          <Container>
            <motion.div
              className="max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-gold-400/30">
                Private Driver & Chauffeur Hire
              </span>
              <h1 id="page-title" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">
                Sri Lanka Travel Packages
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                Choose from our popular 3, 5, 7, and 10-day island round tours or specialty themed circuits. Every tour includes a dedicated AC vehicle, English-speaking driver, and 100% customizable routes.
              </p>
            </motion.div>
          </Container>
        </section>

        <PackagesGrid 
          title="Browse Tours & Itineraries"
          subtitle="Filter by day count, style, or search your favorite Sri Lankan destinations"
          showViewAll={false}
          showFilters={true}
        />
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default TravelPackages;