import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, MessageSquare, Phone, Star } from 'lucide-react';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { HeroSection } from '../features/hero';
import WhyChooseUs from '../features/hero/WhyChooseUs';
import { ServicesGrid, PopularAirportRoutes, popularAirportRoutesData } from '../features/services';
import TouristFAQSection, { touristFaqs } from '../features/home/TouristFAQSection';
import { PackagesGrid } from '../features/packages';
import { ThingsToDoGrid } from '../features/thingsToDo';
import { testimonialsData } from '../data/testimonialsData';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, buildFAQSchema, buildAirportTransferSchema, injectJsonLd } from '../utils/seo';
import BookingFormLight from '../features/booking/BookingFormLight';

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
      title: 'Sri Lanka Airport Transfers & Private Driver Hire | Ceylon Taxi',
      description: 'Book reliable, English-speaking private drivers & fixed-rate airport transfers across Sri Lanka. Colombo Airport (CMB) meet & greet, day tours, and multi-day chauffeurs. Transparent all-inclusive pricing in USD & LKR.',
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
        <PopularAirportRoutes />

        <ServicesGrid 
          title="Private Driver & Travel Services"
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

        <section className="py-16 lg:py-20 bg-brand-900" aria-labelledby="testimonials-heading">
          <Container>
            <motion.div
              className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
            >
              <h2 id="testimonials-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
                Trusted by Travelers Worldwide
              </h2>
              <p className="text-lg text-slate-300">See what our guests have to say about their Sri Lanka journeys with Ceylon Taxi</p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 },
                },
              }}
            >
              {testimonialsData.slice(0, 6).map((testimonial, index) => (
                <motion.article
                  key={index}
                  className="bg-brand-800/50 backdrop-blur-sm rounded-2xl p-6 border border-brand-700 hover:border-brand-600 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-1 mb-4" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < testimonial.rating ? 'text-gold-400 fill-current' : 'text-brand-600'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="text-slate-200 leading-relaxed mb-5">
                    &ldquo;{testimonial.review}&rdquo;
                  </blockquote>
                  <footer className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-gold-500 rounded-full flex items-center justify-center text-brand-950 font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-white">{testimonial.name}</p>
                      <p className="text-sm text-slate-400 flex items-center gap-1">
                        <span className="text-base">{testimonial.countryFlag}</span>
                        {testimonial.tripType && <span>· {testimonial.tripType}</span>}
                      </p>
                    </div>
                  </footer>
                </motion.article>
              ))}
            </motion.div>

            <motion.div
              className="text-center mt-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white font-medium rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                Share Your Experience on WhatsApp
              </a>
            </motion.div>
          </Container>
        </section>

        <section className="py-16 lg:py-20" aria-labelledby="contact-heading">
          <Container>
            <motion.div
              className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <h2 id="contact-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-6">
                  Ready to Explore Sri Lanka?
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Whether you need a simple airport transfer or a custom multi-day adventure, our team is here to make your journey seamless. Contact us today to start planning your perfect trip.
                </p>
                
                <div className="space-y-4">
                  {[
                    { icon: MapPin, title: 'Visit Our Office', desc: siteConfig.contact.address.line1 + ', ' + siteConfig.contact.address.line2 },
                    { icon: Phone, title: 'Call Us', desc: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, '')}` },
                    { icon: MessageSquare, title: 'WhatsApp', desc: 'Chat with us instantly', href: `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`, target: '_blank' },
                    { icon: Clock, title: 'Available 24/7', desc: 'We never close - book anytime' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-white rounded-xl border border-brand-100 hover:border-brand-200 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                    >
                      <div className="shrink-0 p-3 bg-brand-100 rounded-xl">
                        <item.icon className="h-6 w-6 text-brand-400" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-900">{item.title}</h3>
                        <p className="text-slate-600 mt-1">
                          {item.href ? (
                            <a href={item.href} target={item.target} rel="noopener noreferrer" className="text-brand-400 hover:underline">{item.desc}</a>
                          ) : (
                            item.desc
                          )}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl border border-brand-100 shadow-xl p-6 lg:p-8">
                <BookingFormLight onSuccess={handleBookingSuccess} />
              </div>
            </motion.div>
            </motion.div>
          </Container>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default Home;