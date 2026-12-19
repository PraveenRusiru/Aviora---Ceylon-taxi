import { useEffect } from 'react';
import { Compass } from 'lucide-react';
import PageHero from '../components/PageHero';
import ella from '../assets/ella-hike-nine-arches.jpeg';
import { Link } from 'react-router-dom';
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
        <PageHero
          image={ella}
          icon={Compass}
          eyebrow="Private Driver & Chauffeur Hire"
          title="Sri Lanka Private Tour Packages"
          description="Explore city tours, day trips and multi-day journeys across Sri Lanka. Compare routes and tour styles, or contact us to plan a trip around your interests."
          target="#packages-heading"
          linkLabel="Browse Packages"
          message="Hello Aviora Ceylon! I would like to inquire about a Sri Lanka tour package."
        />

        <PackagesGrid 
          title="Browse Tours & Itineraries"
          subtitle="Filter by day count, style, or search your favorite Sri Lankan destinations"
          showViewAll={false}
          showFilters={true}
        />
        <section className="bg-brand-50 py-12 text-center">
          <Container>
            <h2 className="text-2xl font-display font-semibold text-brand-900 mb-3">Planning a different route?</h2>
            <p className="text-slate-700 mb-5">Share your dates and preferred destinations to discuss a custom itinerary.</p>
            <Link to="/book-now" className="inline-flex items-center justify-center rounded-xl bg-gold-500 px-6 py-3 font-bold text-brand-950 hover:bg-gold-400">Request a custom tour quote</Link>
          </Container>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default TravelPackages;