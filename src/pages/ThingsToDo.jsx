import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { ThingsToDoGrid } from '../features/thingsToDo';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';

const ThingsToDo = () => {
  useEffect(() => {
    applyMetaTags({
      title: 'Best Things To Do in Sri Lanka - Day Trips, Safaris & Sightseeing',
      description: 'Discover the top attractions and day trips across Sri Lanka with private transport. Sigiriya Rock Fortress, Yala leopard safaris, Mirissa whale watching, Ella hikes, and tea trails.',
      keywords: 'things to do in sri lanka, best places to visit sri lanka, sri lanka day trips with driver, sigiriya rock tour, yala national park safari, mirissa whale watching, ella nine arch bridge',
      url: '/things-to-do',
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
                Things To Do in Sri Lanka
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                Discover unforgettable experiences across Sri Lanka's diverse landscapes. Filter by place, month, or experience type to find your perfect adventure.
              </p>
            </motion.div>
          </Container>
        </section>

        <ThingsToDoGrid 
          title="All Activities"
          subtitle="Filter by place, month, or experience type to find your perfect Sri Lanka adventure"
          showViewAll={false}
          isServicesPage={false}
        />
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default ThingsToDo;