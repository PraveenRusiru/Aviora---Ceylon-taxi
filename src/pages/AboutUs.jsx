import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Award, 
  Users, 
  Car, 
  Compass, 
  Clock, 
  CheckCircle2, 
  MapPin, 
  HeartHandshake, 
  Phone, 
  MessageSquare, 
  ArrowRight, 
  Sparkles,
  TreePine,
  Building2
} from 'lucide-react';
import { Container, Button, Badge } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';
import recLogo from '../assets/rec logo.png';

const companyStats = [
  { value: '10,000+', label: 'Successful Transfers', desc: 'Airport & intercity rides across Sri Lanka' },
  { value: '4.9 ★', label: 'Customer Rating', desc: 'Rated excellent on Google & TripAdvisor' },
  { value: '100%', label: 'English-Speaking Drivers', desc: 'Vetted, licensed private chauffeurs' },
  { value: '24/7', label: 'WhatsApp Concierge', desc: 'Instant support & transparent pricing' },
];

const coreValues = [
  {
    icon: ShieldCheck,
    title: 'Transparent All-Inclusive Rates',
    desc: 'No hidden fees, highway toll surprises, or driver allowance extras. What you are quoted is exactly what you pay in USD.',
  },
  {
    icon: Users,
    title: 'Vetted Tourist Chauffeurs',
    desc: 'Every driver in our fleet holds an official Sri Lanka Tourism Development Authority (SLTDA) license with years of long-distance driving experience.',
  },
  {
    icon: Car,
    title: 'Modern Fleet Standards',
    desc: 'From comfortable sedans (4 pax) and mini cars (3 pax) to 7 & 11-passenger KDH vans and SUVs (4 pax) — all equipped with high-performance AC and complimentary WiFi.',
  },
  {
    icon: Compass,
    title: 'Tailored Islandwide Itineraries',
    desc: 'Whether you require Colombo airport pickup (CMB), Sigiriya rock day trips, Yala/Wilpattu safari jeeps, or multi-day tea hill round tours.',
  },
];

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const businessSchema = buildLocalBusinessSchema();
    injectJsonLd(businessSchema);

    // AboutPage schema
    const aboutPageSchema = {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': 'https://ceylontaxi.lk/about/#webpage',
      url: 'https://ceylontaxi.lk/about',
      name: 'About Aviora Ceylon — Sri Lanka Private Drivers & Chauffeur Tours',
      description: 'Learn about Aviora Ceylon (Aviora Travels Pvt Ltd), Sri Lanka’s premier licensed private driver service for airport transfers, wildlife safaris, and custom island tours.',
      publisher: {
        '@type': 'Organization',
        name: siteConfig.company.name,
        legalName: siteConfig.company.legalName,
        logo: 'https://ceylontaxi.lk/favicon.svg',
      },
    };
    injectJsonLd(aboutPageSchema);

    applyMetaTags({
      title: 'About Aviora Ceylon | Licensed Private Drivers & Airport Transfers Sri Lanka',
      description: 'Discover Aviora Ceylon (Aviora Travels Pvt Ltd). Licensed English-speaking private chauffeurs, fixed-rate Colombo Airport (CMB) taxis, Yala & Wilpattu safaris, and multi-day tours across Sri Lanka.',
      keywords: 'about aviora ceylon, sri lanka private driver company, aviora travels, colombo airport taxi provider, sri lanka chauffeur guide hire, sltda registered taxi sri lanka',
      url: '/about',
    });
  }, []);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    'Hello Aviora Ceylon! I read about your private driver services on your website and would like to inquire about booking a trip.'
  )}`;

  return (
    <>
      <Navbar />

      <main id="main-content" className="bg-slate-50 min-h-screen">
        {/* Page Hero Banner */}
        <section 
          className="relative bg-gradient-to-b from-[#081812] via-brand-900 to-[#0c221a] text-white py-16 sm:py-24 overflow-hidden" 
          aria-labelledby="about-hero-title"
        >
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <Container className="relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-300 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-4 border border-gold-400/30">
                  <Sparkles className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>Licensed Sri Lanka Tour & Taxi Operator</span>
                </div>
                <h1 
                  id="about-hero-title" 
                  className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight mb-6"
                >
                  About <span className="text-gold-400">Aviora Ceylon</span>
                </h1>
                <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
                  Your trusted companion for private chauffeur transfers, luxury airport pickups, 
                  and bespoke wildlife safari tours across Sri Lanka. Registered as <strong className="text-white font-semibold">{siteConfig.company.legalName}</strong>.
                </p>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Story & Mission Section */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200" aria-labelledby="our-story-heading">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Text Column */}
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-block text-xs font-bold text-gold-600 uppercase tracking-wider bg-gold-50 px-3 py-1 rounded-md border border-gold-200">
                  Our Story & Commitment
                </div>
                <h2 id="our-story-heading" className="text-3xl sm:text-4xl font-display font-bold text-brand-900 tracking-tight">
                  Redefining Private Travel & Airport Transfers in Sri Lanka
                </h2>
                <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                  Founded with a vision to deliver stress-free, premium private transport, <strong className="text-brand-900">Aviora Ceylon</strong> connects international travelers with reliable, courteous English-speaking private chauffeurs.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Arriving at Bandaranaike International Airport (CMB) or navigating winding mountain roads to Ella and Kandy should be a joy, not a headache. We eliminated hidden fees, unexpected surge pricing, and unvetted street touts by offering fixed upfront rates, 24/7 WhatsApp coordination, and modern air-conditioned vehicles.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Whether you require an executive airport pickup, a 4x4 open jeep safari in Yala or Udawalawe, or a multi-day chauffeur guide for your entire Sri Lanka holiday, our dedicated team ensures absolute safety, punctuality, and warm Sri Lankan hospitality.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-800 bg-brand-50 px-3 py-2 rounded-lg border border-brand-100">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>SLTDA Reg: {siteConfig.footer.license.number}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-800 bg-brand-50 px-3 py-2 rounded-lg border border-brand-100">
                    <Award className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    <span>100% Licensed Tourist Vehicles</span>
                  </div>
                </div>
              </motion.div>

              {/* Graphic/Brand Badge Column */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="relative rounded-3xl bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900 p-8 sm:p-10 text-white shadow-2xl overflow-hidden border border-brand-800">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

                  {/* Logo Display */}
                  <div className="bg-white rounded-2xl p-4 sm:p-6 mb-8 shadow-md inline-block">
                    <img 
                      src={recLogo} 
                      alt={siteConfig.company.name}
                      className="h-16 sm:h-20 w-auto object-contain"
                    />
                  </div>

                  <h3 className="text-2xl font-display font-bold mb-3 text-gold-400">
                    {siteConfig.company.name}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {siteConfig.company.tagline}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-brand-800 text-xs sm:text-sm text-slate-300">
                    <div className="flex items-center gap-3">
                      <Building2 className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                      <span><strong>Legal Entity:</strong> {siteConfig.company.legalName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span><strong>Headquarters:</strong> {siteConfig.contact.address.line1}, {siteConfig.contact.address.line2}, {siteConfig.contact.address.country}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                      <span><strong>24/7 Hotline:</strong> {siteConfig.contact.phone}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Company Stats Grid */}
        <section className="py-12 bg-brand-950 text-white border-y border-brand-900" aria-label="Company performance statistics">
          <Container>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
              {companyStats.map((stat, sIdx) => (
                <div key={sIdx} className="p-4 sm:p-6 bg-white/[0.03] rounded-2xl border border-white/5">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gold-400 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm font-bold text-white mb-1">{stat.label}</div>
                  <div className="text-xs text-slate-400">{stat.desc}</div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Core Pillars & Why Choose Us */}
        <section className="py-16 sm:py-24 bg-slate-50" aria-labelledby="why-us-heading">
          <Container>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider mb-3">
                Why International Tourists Prefer Us
              </span>
              <h2 id="why-us-heading" className="text-3xl sm:text-4xl font-display font-bold text-brand-900 mb-4">
                The Aviora Ceylon Distinction
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                We combine modern online booking convenience with authentic Sri Lankan warm hospitality and stringent safety standards.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {coreValues.map((val, vIdx) => {
                const Icon = val.icon;
                return (
                  <motion.div
                    key={vIdx}
                    className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-gold-400 transition-all duration-300 flex flex-col justify-between"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: vIdx * 0.1 }}
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-gold-50 text-gold-600 border border-gold-200 flex items-center justify-center mb-5">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-display font-bold text-brand-900 mb-2">{val.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 text-white" aria-label="Book your Sri Lanka private ride">
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                Ready to Experience Sri Lanka with a Private Chauffeur?
              </h2>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
                Get an instant quote for airport transfers, Safari jeep tours, or custom multi-day island itineraries via WhatsApp or online.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-lg text-base"
                >
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  to="/book-now"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold rounded-xl transition-all shadow-lg text-base"
                >
                  <span>Book Online Now</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default AboutUs;

