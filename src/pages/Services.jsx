import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { ServicesGrid, PopularAirportRoutes } from '../features/services';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';

const Services = () => {
  useEffect(() => {
    applyMetaTags({
      title: 'Private Driver, Airport Transfers & Chauffeur Services Sri Lanka',
      description: 'Book licensed private chauffeurs and fixed-price taxi services across Sri Lanka. Colombo Airport (CMB) transfers, intercity rides to Kandy, Galle, Sigiriya & Ella, and custom day tours with English-speaking drivers.',
      keywords: 'sri lanka private driver, colombo airport transfer, chauffeur hire sri lanka, private car with driver sri lanka, taxi service sri lanka, colombo to kandy taxi, colombo to galle taxi',
      url: '/services',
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
                Our Services
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                From airport transfers to multi-day chauffeur-driven journeys, we offer comprehensive travel solutions for every type of traveler in Sri Lanka.
              </p>
            </motion.div>
          </Container>
        </section>

        <ServicesGrid 
          title="All Services"
          subtitle="Choose the service that best fits your travel needs"
          showViewAll={false}
        />

        <PopularAirportRoutes />
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default Services;