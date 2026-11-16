import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  MessageSquare, 
  Sparkles, 
  Binoculars, 
  TreePine, 
  CheckCircle2, 
  Car, 
  ChevronDown, 
  Calendar, 
  Check, 
  Star,
  Users
} from 'lucide-react';
import { Container, Button, Badge } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { nationalParksData, safariTourPackages, safariFaqs, yalaImage } from '../data/safariData';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, buildFAQSchema, injectJsonLd } from '../utils/seo';
import { formatSafariRate } from '../utils';

const SafariTours = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [selectedParkFilter, setSelectedParkFilter] = useState('all');

  useEffect(() => {
    applyMetaTags({
      title: 'Sri Lanka Safari Tours | Yala, Wilpattu & Udawalawe Safari Packages | Aviora Ceylon',
      description: 'Book private Sri Lanka safari tours to Yala, Wilpattu, and Udawalawe National Parks. Door-to-door hotel transfers, custom 4x4 open safari jeeps, certified wildlife trackers, and all-inclusive transparent rates.',
      keywords: 'sri lanka safari tours, yala national park safari jeep, udawalawe elephant safari taxi, wilpattu leopard safari, yala safari from galle, yala safari from ella, sri lanka wildlife packages, safari taxi transfer sri lanka',
      url: '/safari-tours',
    });

    const businessSchema = buildLocalBusinessSchema();
    injectJsonLd(businessSchema);

    const faqSchema = buildFAQSchema(
      safariFaqs.map((f) => ({ q: f.question, a: f.answer }))
    );
    injectJsonLd(faqSchema);
  }, []);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const filteredPackages = selectedParkFilter === 'all'
    ? safariTourPackages
    : safariTourPackages.filter(pkg => pkg.park.toLowerCase().includes(selectedParkFilter.toLowerCase()));

  const getWhatsAppPackageLink = (pkgTitle) => {
    const text = `Hello Aviora Ceylon! I am interested in booking the "${pkgTitle}". Could you please check availability and confirm pickup details?`;
    return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const getWhatsAppParkLink = (parkName) => {
    const text = `Hello Aviora Ceylon! I want to organize a safari trip to ${parkName} with private taxi transfer and a 4x4 safari jeep. Could you provide a quote?`;
    return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <Navbar />

      <main id="main-content">
        {/* Hero Section */}
        <section 
          className="relative bg-gradient-to-b from-[#06140e] via-brand-950 to-[#0b241b] text-white pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden" 
          aria-labelledby="safari-hero-title"
        >
          {/* Ambient Lighting Background */}
          <div className="absolute inset-0 z-0 opacity-45">
            <img 
              src={yalaImage} 
              alt="Sri Lanka Leopard in Yala National Park" 
              className="w-full h-full object-cover object-center blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-brand-950/20" />
          </div>

          <Container className="relative z-10">
            <motion.div 
              className="max-w-3xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-300 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-5 border border-gold-400/30">
                <Compass className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>Our Core Specialty • Sri Lanka Wildlife Experts</span>
              </div>
              <h1 id="safari-hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 tracking-tight text-gold-400">
                Sri Lanka Safari Tours & Wildlife Expeditions
              </h1>
              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed mb-8">
                Spot world-famous leopards at <strong>Yala</strong>, explore secluded natural lake reserves at <strong>Wilpattu</strong>, and witness guaranteed wild elephant herds at <strong>Udawalawe</strong>. Private AC door-to-door hotel transfers, dedicated 4x4 open safari jeeps, and licensed local trackers.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hello Aviora Ceylon! I would like to inquire about booking a Safari Tour in Sri Lanka.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors shadow-lg text-sm sm:text-base"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="#safari-packages"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
                >
                  <span>View Safari Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Quick Stats Ribbon */}
            <motion.div 
              className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold-500/20 text-gold-300 flex items-center justify-center shrink-0">
                  <Star className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white">#1 in Leopards</div>
                  <div className="text-xs text-slate-300">Yala Block 1 density</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white">100% Sightings</div>
                  <div className="text-xs text-slate-300">Udawalawe elephant herds</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-500/20 text-brand-300 flex items-center justify-center shrink-0">
                  <Binoculars className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white">60+ Willus</div>
                  <div className="text-xs text-slate-300">Wilpattu tranquil wilderness</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                  <Car className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white">Door-to-Door</div>
                  <div className="text-xs text-slate-300">Private hotel & airport taxi</div>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* The Big 3 National Parks Deep Dive */}
        <section className="py-16 sm:py-24 bg-white" aria-labelledby="parks-spotlight-heading">
          <Container>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider mb-3">
                Sri Lanka's Premier Wildlife Sanctuaries
              </span>
              <h2 id="parks-spotlight-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
                Explore The Big Three National Parks
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Each park offers a distinct ecosystem, wildlife hierarchy, and safari adventure. Choose your favorite or combine them into a multi-day wildlife journey.
              </p>
            </div>

            <div className="space-y-16 lg:space-y-24">
              {nationalParksData.map((park, index) => (
                <div 
                  key={park.id} 
                  id={park.id}
                  className={`scroll-mt-28 flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center`}
                >
                  {/* Visual Side */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                      <img 
                        src={park.coverImage} 
                        alt={`${park.name} wildlife safari`}
                        className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className={`px-3 py-1 text-xs font-bold rounded-md shadow-md ${park.badgeColor}`}>
                          {park.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="text-xs text-gold-300 font-semibold mb-1 flex items-center gap-1.5">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                          <span>{park.subtitle}</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-display font-bold">{park.name}</h3>
                        <p className="text-xs text-slate-300">{park.sinhalaName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2 space-y-5">
                    <div className="inline-block text-xs font-bold text-gold-600 uppercase tracking-wider bg-gold-50 px-3 py-1 rounded-md border border-gold-200">
                      {park.tagline}
                    </div>

                    <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                      {park.overview}
                    </p>

                    {/* Key Wildlife Grid */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-brand-900 mb-2.5">
                        Prominent Wildlife Encounters:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {park.keyWildlife.map((animal, aIdx) => (
                          <span 
                            key={aIdx} 
                            className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 font-medium border border-slate-200"
                          >
                            ✓ {animal}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Fast Facts Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      <div>
                        <span className="font-bold text-slate-900 block mb-0.5">Best Safari Season:</span>
                        <span>{park.bestSeason}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block mb-0.5">Game Drive Timings:</span>
                        <span>{park.bestTimeOfDay}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="font-bold text-slate-900 block mb-0.5">Hotel Pickups Available:</span>
                        <span>{park.pickupAvailable.join(', ')}</span>
                      </div>
                    </div>

                    {/* Pricing & CTA */}
                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs text-slate-500 block">Safari cost only, park tickets not included</span>
                        <div className="text-2xl font-bold text-brand-900">
                          {formatSafariRate(park.startingPriceLkr)}
                        </div>
                        <span className="text-[11px] text-emerald-600 font-medium">For 1–{park.maxPeople} people • Safari jeep and tracker only</span>
                      </div>

                      <div className="flex items-center gap-2.5 w-full sm:w-auto">
                        <a
                          href={getWhatsAppParkLink(park.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>WhatsApp Quote</span>
                        </a>
                        <Link
                          to={`/book-now?service=safari&destination=${encodeURIComponent(park.name)}`}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-900 hover:bg-brand-800 text-white text-sm font-semibold rounded-lg transition-colors"
                        >
                          <span>Book Taxi</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Safari Packages Catalog Section */}
        <section id="safari-packages" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200" aria-labelledby="packages-title">
          <Container>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-gold-100 text-gold-800 text-xs font-semibold uppercase tracking-wider mb-3">
                All-Inclusive Day & Multi-Day Tours
              </span>
              <h2 id="packages-title" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
                Curated Safari Tour Packages
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Hassle-free wildlife experiences combining private round-trip transportation, park gate permits, and specialized 4x4 open safari jeeps.
              </p>

              {/* Park Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
                {[
                  { id: 'all', label: 'All Safari Packages' },
                  { id: 'yala', label: 'Yala Tours' },
                  { id: 'udawalawe', label: 'Udawalawe Tours' },
                  { id: 'wilpattu', label: 'Wilpattu Tours' },
                ].map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedParkFilter(filter.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      selectedParkFilter === filter.id
                        ? 'bg-brand-900 text-white shadow-sm'
                        : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img 
                      src={pkg.image} 
                      alt={pkg.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-brand-900/90 text-white text-xs font-semibold rounded-md backdrop-blur-xs">
                        {pkg.park}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="flex items-center gap-2 text-xs text-gold-300 font-medium mb-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{pkg.duration}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold leading-tight text-gold-400 drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
                        {pkg.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      {/* Itinerary summary */}
                      <div className="p-3 bg-brand-50 rounded-xl border border-brand-100 text-xs text-brand-900 mb-4 font-medium leading-relaxed">
                        <span className="font-bold block text-brand-950 mb-1">Route & Plan:</span>
                        {pkg.itinerarySummary}
                      </div>

                      {/* Package Highlights */}
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                        What's Included in This Package:
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 mb-4">
                        {pkg.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="text-xs text-slate-500">
                        <strong className="text-slate-700">Pickup Locations:</strong> {pkg.pickupLocations}
                      </div>
                    </div>

                    {/* Price and CTAs */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-[11px] text-slate-500 block">All-Inclusive Tour Package</span>
                        <div className="text-2xl font-bold text-brand-900">
                          {formatSafariRate(pkg.priceLkr)}
                        </div>
                        <span className="text-[11px] text-emerald-600 font-medium">Vehicle + Jeep + Permits + Fuel</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
                        <a
                          href={getWhatsAppPackageLink(pkg.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
                          aria-label={`Inquire about ${pkg.title} on WhatsApp`}
                        >
                          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                        <Link
                          to={`/book-now?package=${encodeURIComponent(pkg.title)}`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-brand-900 hover:bg-brand-800 text-white text-xs font-semibold rounded-lg transition-colors"
                        >
                          <span>Book Online</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* Why Book Safari with Aviora Ceylon */}
        <section className="py-16 sm:py-20 bg-brand-900 text-white" aria-labelledby="why-safari-heading">
          <Container>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-gold-400/30">
                The Aviora Ceylon Safari Advantage
              </span>
              <h2 id="why-safari-heading" className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
                Why Travelers Trust Us for Wildlife Safaris
              </h2>
              <p className="text-slate-300 text-base sm:text-lg">
                Unlike random taxi drivers or unvetted street safari vendors, Aviora Ceylon operates a seamless, professional safari coordination service.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-gold-400/40 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gold-500/20 text-gold-300 flex items-center justify-center mb-4">
                  <Binoculars className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Tiered 4x4 Open Safari Jeeps</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We use specifically modified Toyota Hilux & Land Cruiser safari jeeps with elevated tiered stadium seating and safety roll-cages, providing 360-degree photography angles without obstructions.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-gold-400/40 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mb-4">
                  <Car className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Private Door-to-Door Car Transfer</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Avoid the stress of public buses or multiple tuk-tuks. Your private air-conditioned car or minivan picks you up directly at your resort in Galle, Mirissa, Ella, or Colombo, drives you comfortably to the park gate, and waits for your return.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-gold-400/40 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center mb-4">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Permits & Tickets Pre-Arranged</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Park entrance lines at Yala and Udawalawe can take over an hour during peak morning hours. Our team pre-coordinates park entrance permits and Department of Wildlife Conservation (DWC) vehicle entry so you get inside first.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Safari FAQ Section */}
        <section className="py-16 sm:py-24 bg-white" aria-labelledby="safari-faq-heading">
          <Container>
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold uppercase tracking-wider mb-3">
                  Got Questions?
                </span>
                <h2 id="safari-faq-heading" className="text-3xl sm:text-4xl font-display font-bold text-brand-900 mb-4">
                  Frequently Asked Questions About Safari Tours
                </h2>
                <p className="text-slate-600 text-base">
                  Everything you need to know about planning your Sri Lanka wildlife safari.
                </p>
              </div>

              <div className="space-y-4">
                {safariFaqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="border border-slate-200 rounded-xl overflow-hidden transition-colors duration-200"
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-slate-50 transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span className="font-semibold text-brand-900 text-base pr-4">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-brand-600' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="px-5 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Direct Support Box */}
              <div className="mt-10 p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h3 className="font-bold text-brand-900 text-base">Still have specific questions about wildlife or permits?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Our safari team responds within minutes on WhatsApp 24/7.</p>
                </div>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hello Aviora Ceylon! I have a question regarding booking a Sri Lanka safari.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg text-sm transition-colors shrink-0"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-brand-950 via-[#071812] to-brand-950 text-white border-t border-brand-800">
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold">
                Ready to Experience Sri Lanka's Wild Heart?
              </h2>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
                Secure your private AC transfer and reserved 4x4 open safari jeep now. Sunrise and afternoon departures available daily with hotel pickup across the island.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hello Aviora Ceylon! I'd like to book a Safari Tour for my upcoming trip.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-base transition-colors shadow-lg"
                >
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>
                <Link
                  to="/book-now"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold rounded-xl text-base transition-colors shadow-lg"
                >
                  <span>Online Reservation</span>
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

export default SafariTours;

