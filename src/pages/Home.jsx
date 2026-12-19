import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Clock, MessageSquare, Phone, Star, Calendar } from 'lucide-react';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { HeroSection } from '../features/hero';
import WhyChooseUs from '../features/hero/WhyChooseUs';
import { ServicesGrid, PopularAirportRoutes, popularAirportRoutesData } from '../features/services';
import TouristFAQSection, { touristFaqs } from '../features/home/TouristFAQSection';
import SafariShowcaseSection from '../features/home/SafariShowcaseSection';
import { PackagesGrid } from '../features/packages';
import { ThingsToDoGrid } from '../features/thingsToDo';
import CustomerFeedbackSection from '../features/home/CustomerFeedbackSection';
import { testimonialsData } from '../data/testimonialsData';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, buildFAQSchema, buildAirportTransferSchema, injectJsonLd } from '../utils/seo';

const Home = () => {
  useEffect(() => {
    const resetScroll = () => {
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };

    resetScroll();
    const scrollResetTimer = setTimeout(resetScroll, 100);

    // 1. LocalBusiness / TaxiService schema
    const businessSchema = buildLocalBusinessSchema();
    injectJsonLd(businessSchema);

    // 2. Airport transfer route catalog schema
    const transferSchema = buildAirportTransferSchema(
      popularAirportRoutesData.map((r) => ({
        destination: r.destination,
        duration: r.duration,
        distance: r.distance,
        priceLkr: r.priceSedan,
      }))
    );
    injectJsonLd(transferSchema);

    // 3. Google FAQPage rich snippet schema
    const faqSchema = buildFAQSchema(touristFaqs);
    injectJsonLd(faqSchema);
    
    applyMetaTags({
      title: 'Sri Lanka Airport Transfers & Private Driver Hire | Aviora Ceylon',
      description: 'Book reliable, English-speaking private drivers & fixed-rate airport transfers across Sri Lanka. Colombo Airport (CMB) meet & greet, day tours, and multi-day chauffeurs. Transparent all-inclusive pricing in USD.',
      keywords: 'sri lanka airport transfer, colombo airport taxi, private driver sri lanka, chauffeur hire sri lanka, cmb airport taxi to kandy, sri lanka tourist taxi, colombo to sigiriya taxi, english speaking driver sri lanka, hire car and driver sri lanka',
      url: '/',
    });

    return () => clearTimeout(scrollResetTimer);
  }, []);

  const handleBookingSuccess = (formData) => {
    console.log('Booking submitted:', formData);
  };

  return (
    <>
      <Navbar />
      
      <HeroSection onBookingSuccess={handleBookingSuccess} />

      <WhyChooseUs />

      <main id="main-content">
        {/* 3rd Section: Special Safari Tours highlighting Yala, Wilpattu & Udawalawe */}
        <SafariShowcaseSection />

        {/* Customer Feedback Section */}
        <CustomerFeedbackSection />

        <PopularAirportRoutes />

        <ServicesGrid 
          className="bg-brand-900"
          dark
          title={<>Private Driver &amp; <span className="text-gold-400">Travel Services</span></>}
          subtitle="Airport transfers, scenic intercity journeys, day excursions, and private multi-day chauffeurs"
          limit={4}
        />

        <PackagesGrid 
          title="Curated Sri Lanka Tour Packages"
          subtitle="Multi-day journeys with dedicated private drivers across cultural sites, wildlife safaris, and tea hills"
          limit={3}
        />

        <ThingsToDoGrid 
          title="Top Things To Do & Day Trips"
          subtitle="Unforgettable UNESCO heritage, wildlife, and coastal experiences across Sri Lanka"
          limit={6}
        />

        <TouristFAQSection />

        <section className="py-16 lg:py-20 bg-slate-50" aria-labelledby="contact-heading">
          <Container>
            <motion.div
              className="max-w-4xl mx-auto text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              <h2 id="contact-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-6">
                Ready to Explore Sri Lanka?
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                Whether you need a reliable airport transfer, an intercity journey, or a custom multi-day tour with an English-speaking chauffeur, our team is here to make your journey seamless.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/book-now"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                >
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                  <span>Book Online Now</span>
                </Link>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                >
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {[
                { icon: MapPin, title: 'Visit Our Office', desc: siteConfig.contact.address.line1 + ', ' + siteConfig.contact.address.line2 },
                { icon: Phone, title: 'Call Us', desc: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, '')}` },
                { icon: MessageSquare, title: 'WhatsApp', desc: 'Chat with us instantly', href: `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`, target: '_blank' },
                { icon: Clock, title: 'Available 24/7', desc: 'We never close - book anytime' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-brand-100 shadow-sm hover:border-brand-200 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                >
                  <div className="p-3 bg-brand-100 rounded-xl mb-4 text-brand-600">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-brand-900 text-base mb-1">{item.title}</h3>
                  <p className="text-slate-600 text-sm">
                    {item.href ? (
                      <a href={item.href} target={item.target} rel="noopener noreferrer" className="text-brand-600 hover:underline font-medium">{item.desc}</a>
                    ) : (
                      item.desc
                    )}
                  </p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default Home;