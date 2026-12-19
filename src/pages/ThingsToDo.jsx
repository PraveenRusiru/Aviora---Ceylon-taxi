import { useEffect } from 'react';
import { Compass } from 'lucide-react';
import PageHero from '../components/PageHero';
import sigiriya from '../assets/sigiriya-rock-fortress.jpg';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { ThingsToDoGrid } from '../features/thingsToDo';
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
        <PageHero
          image={sigiriya}
          icon={Compass}
          eyebrow="Discover Sri Lanka"
          title="Things To Do in Sri Lanka"
          description="Discover unforgettable experiences across Sri Lanka's diverse landscapes. Filter by place, month, or experience type to find your perfect adventure."
          target="#activities-heading"
          linkLabel="Explore Activities"
          message="Hello Aviora Ceylon! I would like to explore activities in Sri Lanka."
        />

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