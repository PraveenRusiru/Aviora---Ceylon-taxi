import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageSquare, Car, MapPin, Clock, Users, Shield, CheckCircle } from 'lucide-react';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';
import BookingFormLight from '../features/booking/BookingFormLight';
import { Link } from 'react-router-dom';

const BookNow = () => {
  useEffect(() => {
    applyMetaTags({
      title: 'Book Sri Lanka Taxi & Airport Transfer Online | Ceylon Taxi',
      description: 'Book your Sri Lanka private taxi, airport transfer from Colombo CMB, intercity trip, or chauffeur tour. Instant confirmation, fixed prices in USD, English-speaking drivers.',
      keywords: 'book taxi sri lanka, online cab booking sri lanka, colombo airport transfer booking, hire driver sri lanka online, sri lanka tourist taxi booking',
      url: '/book-now',
    });
    
    const schema = buildLocalBusinessSchema();
    injectJsonLd(schema);
  }, []);

  const handleBookingSuccess = (formData) => {
    console.log('Booking submitted:', formData);
  };

  const benefits = [
    { icon: Shield, title: 'Licensed & Insured', desc: 'SLTDA registered with full insurance coverage' },
    { icon: Car, title: 'Modern Fleet', desc: 'Well-maintained sedans, SUVs, vans & luxury vehicles' },
    { icon: Users, title: 'Professional Drivers', desc: 'English-speaking, background-checked chauffeurs' },
    { icon: CheckCircle, title: 'Transparent Pricing', desc: 'Fixed rates with no hidden fees or surge pricing' },
  ];

  return (
    <>
      <Navbar />
      
      <main id="main-content">
        {/* Hero Section */}
        <section className="bg-linear-to-b from-brand-900 via-brand-800 to-brand-700 text-white py-12 md:py-16 lg:py-20" aria-labelledby="page-title">
          <Container>
        <section className="relative bg-gradient-to-b from-[#081812] via-brand-900 to-[#0c221a] text-white py-12 md:py-16 lg:py-20 overflow-hidden" aria-labelledby="page-title">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <Container className="relative z-10">
            <motion.div
              className="max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 group"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 group"
              >
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                <span className="text-sm font-medium">Back to Home</span>
              </Link>
              <h1 id="page-title" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4 leading-tight">
                Book Your Perfect Ride
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-300 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 border border-gold-400/30 backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>⭐ Instant Confirmation • Best Rates Guaranteed</span>
              </div>

              <h1 id="page-title" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4 leading-tight text-white drop-shadow-md">
                Book Your <span className="text-gold-400">Perfect Ride</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-2xl">
              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                Simple, secure, and transparent booking for airport transfers, intercity journeys, day tours, and professional chauffeur services across Sri Lanka.
              </p>
            </motion.div>
          </Container>
        </section>

        {/* Booking Form Section */}
        <section className="py-12 lg:py-16 bg-linear-to-b from-white to-slate-50" aria-labelledby="booking-form-heading">
        <section className="py-12 lg:py-16 bg-gradient-to-b from-slate-900 via-brand-950 to-slate-900" aria-labelledby="booking-form-heading">
          <Container>
            <motion.div
              className="max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BookingFormLight onSuccess={handleBookingSuccess} />
            </motion.div>
          </Container>
        </section>

        {/* Trust & Benefits Section */}
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="benefits-heading">
          <Container>
            <motion.div
              className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 id="benefits-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
                Why Choose Ceylon Taxi?
                Why Choose <span className="text-gold-600">Aviora Ceylon</span>?
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Trusted by thousands of travelers and businesses across Sri Lanka. Experience premium service with complete peace of mind.
                Trusted by thousands of international travelers across Sri Lanka. Experience luxury private driver service with complete peace of mind.
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.1 } },
              }}
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="group bg-white rounded-2xl border-2 border-slate-100 hover:border-brand-200 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  className="group bg-white rounded-2xl border-2 border-slate-100 hover:border-gold-400 p-8 transition-all duration-300 hover:shadow-xl hover:shadow-gold-100/50 hover:-translate-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="mb-5 p-4 bg-brand-50 group-hover:bg-brand-100 rounded-xl w-fit transition-colors duration-300">
                    <benefit.icon className="h-8 w-8 text-brand-600" aria-hidden="true" />
                  <div className="mb-5 p-4 bg-gold-50 group-hover:bg-gold-100 rounded-xl w-fit border border-gold-200/80 transition-colors duration-300">
                    <benefit.icon className="h-8 w-8 text-gold-600" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-900 mb-3">{benefit.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{benefit.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </Container>
        </section>

        {/* WhatsApp CTA Section */}
        <section className="py-16 lg:py-20 bg-linear-to-r from-brand-600 to-brand-700 text-white" aria-labelledby="whatsapp-heading">
        <section className="py-16 lg:py-20 bg-gradient-to-r from-brand-950 via-brand-900 to-brand-950 text-white border-t border-brand-800" aria-labelledby="whatsapp-heading">
          <Container>
            <motion.div
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6 inline-flex items-center justify-center p-4 bg-white/10 backdrop-blur-sm rounded-full">
                <MessageSquare className="h-8 w-8 text-emerald-300" aria-hidden="true" />
              <div className="mb-6 inline-flex items-center justify-center p-4 bg-gold-500/15 border border-gold-400/30 rounded-full">
                <MessageSquare className="h-8 w-8 text-gold-400" aria-hidden="true" />
              </div>
              <h2 id="whatsapp-heading" className="text-3xl sm:text-4xl font-display font-bold mb-4">
                Need Help? Chat With Us
                Need Assistance? <span className="text-gold-400">Chat With Us 24/7</span>
              </h2>
              <p className="text-lg text-white/90 mb-8 leading-relaxed max-w-xl mx-auto">
                Prefer a more personal touch? Our team is available on WhatsApp 24/7 for custom quotes, instant confirmations, and special requests.
              <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl mx-auto">
                Prefer a quick quote or custom itinerary? Our team is available on WhatsApp around the clock for instant confirmations.
              </p>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-brand-700 font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-0.5 group"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 group text-lg"
              >
                <MessageSquare className="h-6 w-6 group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span className="text-lg">Start WhatsApp Chat</span>
                <span>Start WhatsApp Chat</span>
              </a>
            </motion.div>
          </Container>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default BookNow;