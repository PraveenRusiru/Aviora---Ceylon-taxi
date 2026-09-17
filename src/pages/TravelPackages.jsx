import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { PackagesGrid } from '../features/packages';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';

const TravelPackages = () => {
  useEffect(() => {
    applyMetaTags({
      title: 'Sri Lanka Tour Packages with Private Driver & Chauffeur Guide',
      description: 'Custom multi-day tour itineraries across Sri Lanka with dedicated English-speaking chauffeurs. Explore Cultural Triangle, Yala safaris, Ella tea hills, and south coast beaches in comfort.',
      keywords: 'sri lanka tour packages with driver, private driver sri lanka itinerary, 7 day sri lanka tour driver, 10 day sri lanka private tour, chauffeur guide tour sri lanka, sri lanka holiday packages with car',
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
              <h1 id="page-title" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">
                Travel Packages
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                Handcrafted multi-day journeys showcasing Sri Lanka's diverse beauty - from ancient cities and wildlife safaris to misty tea hills and pristine beaches.
              </p>
            </motion.div>
          </Container>
        </section>

        <PackagesGrid 
          title="All Travel Packages"
          subtitle="Each package is carefully designed for an unforgettable Sri Lanka experience"
          showViewAll={false}
        />
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default TravelPackages;