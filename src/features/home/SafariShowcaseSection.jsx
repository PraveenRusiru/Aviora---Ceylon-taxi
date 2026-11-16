import { motion } from 'framer-motion';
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
  Car 
} from 'lucide-react';
import { Container, Button, Badge } from '../../components/ui';
import { nationalParksData } from '../../data/safariData';
import { siteConfig } from '../../data/siteConfig';
import { formatSafariRate } from '../../utils';

const safariPerks = [
  {
    icon: Car,
    title: 'Private AC Taxi to Park Gate',
    desc: 'Door-to-door hotel pickup from Galle, Mirissa, Ella, Colombo, and CMB Airport.',
  },
  {
    icon: Binoculars,
    title: 'Custom 4x4 Safari Jeeps',
    desc: 'High-clearance open-roof Toyota jeeps with tiered photography seating.',
  },
  {
    icon: TreePine,
    title: 'Licensed Wildlife Trackers',
    desc: 'Experienced local naturalists who track leopards, bears, and elephant herds.',
  },
  {
    icon: ShieldCheck,
    title: 'Permits & All-Inclusive Rates',
    desc: 'Park tickets, vehicle permits, driver meals, and highway tolls handled upfront.',
  },
];

const SafariShowcaseSection = ({ className = '' }) => {
  const getWhatsAppBookingLink = (parkName) => {
    const text = `Hello Aviora Ceylon! I am interested in booking a Safari Tour to ${parkName}. Could you please provide vehicle options, jeep availability, and package prices?`;
    return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section 
      className={`py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#081812] via-brand-950 to-[#06120e] text-white relative overflow-hidden ${className}`} 
      aria-labelledby="safari-showcase-heading"
    >
      {/* Subtle background ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-300 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-4 border border-gold-400/30">
              <Compass className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>Special Safari Tours • Our Core Specialty</span>
            </div>
            <h2 
              id="safari-showcase-heading" 
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight mb-4"
            >
              Sri Lanka <span className="text-gold-400">Safari Expeditions</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Experience the world’s highest leopard density at <strong className="text-gold-300 font-semibold">Yala</strong>, 
              untouched deep jungle lakes at <strong className="text-emerald-300 font-semibold">Wilpattu</strong>, and 
              guaranteed wild elephant herds at <strong className="text-brand-300 font-semibold">Udawalawe</strong>. 
              Private AC taxi transfers combined with customized 4x4 open safari jeeps.
            </p>
          </motion.div>
        </div>

        {/* Feature Highlights Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {safariPerks.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div 
                key={idx}
                className="bg-white/[0.04] border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-xs hover:bg-white/[0.08] hover:border-gold-400/40 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-gold-500/20 text-gold-300 flex items-center justify-center mb-3">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-white mb-1">{perk.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-normal">{perk.desc}</p>
              </div>
            );
          })}
        </motion.div>

        {/* 3 Main National Park Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 lg:mb-16">
          {nationalParksData.map((park, index) => (
            <motion.article
              key={park.id}
              className="group bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-gold-500/50 hover:shadow-2xl hover:shadow-black/50 transition-all duration-300 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              {/* Card Image Banner */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={park.coverImage}
                  alt={`${park.name} safari with Aviora Ceylon`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Park Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-md shadow-md ${park.badgeColor}`}>
                    {park.badge}
                  </span>
                  <span className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-black/60 text-slate-200 backdrop-blur-xs border border-white/10">
                    {park.category}
                  </span>
                </div>

                {/* Subtitle / Density overlay */}
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-xs sm:text-sm text-gold-300 font-semibold flex items-center gap-1.5 mb-0.5">
                    <Sparkles className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                    <span>{park.subtitle}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                    {park.name}
                  </h3>
                  <span className="text-xs text-slate-400 font-sans block">{park.sinhalaName}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-base sm:text-sm text-slate-200 sm:text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                    {park.overview}
                  </p>

                  {/* Key Wildlife Tags */}
                  <div className="mb-4">
                    <span className="text-xs sm:text-sm font-bold text-gold-400 uppercase tracking-wider block mb-2">
                      Key Wildlife Highlights:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {park.keyWildlife.slice(0, 4).map((animal, aIdx) => (
                        <span
                          key={aIdx}
                          className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-slate-200 border border-white/5 font-medium"
                        >
                          {animal.split(' (')[0]}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Park Specs */}
                  <div className="space-y-2 py-3 border-y border-slate-800/90 text-sm sm:text-xs text-slate-200 sm:text-slate-300 mb-5">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                      <span>{park.bestTimeOfDay}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">Pickups: {park.pickupAvailable.slice(0, 4).join(', ')}</span>
                    </div>
                  </div>
                </div>

                {/* Price & Action Buttons */}
                <div>
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-xs text-slate-400 block mb-0.5">Safari cost only, park tickets not included</span>
                      <span className="text-2xl sm:text-xl font-extrabold text-white">
                        {formatSafariRate(park.startingPriceLkr)}
                      </span>
                    </div>
                    <span className="text-xs sm:text-xs text-gold-300 font-bold bg-gold-500/10 px-2.5 py-1 rounded border border-gold-500/20">
                      1–{park.maxPeople} people
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={`/safari-tours#${park.id}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm sm:text-xs font-bold rounded-lg transition-colors border border-slate-700"
                    >
                      <span>Park Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={getWhatsAppBookingLink(park.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-sm sm:text-xs font-bold rounded-lg transition-colors shadow-sm"
                      aria-label={`Inquire about ${park.name} safari on WhatsApp`}
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Banner with Link to dedicated Safari Page */}
        <motion.div
          className="bg-gradient-to-r from-brand-900/90 via-brand-800/80 to-brand-900/90 border border-brand-700/60 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl backdrop-blur-md"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="text-center md:text-left max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
              Looking for Full Safari Day Tours & Multi-Park Combos?
            </h3>
            <p className="text-sm text-slate-300">
              Browse our curated 1-day expeditions and 2-day southern wildlife packages featuring private chauffeurs, park permits, and reserved 4x4 open-top jeeps.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/safari-tours"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold rounded-xl transition-all duration-200 shadow-md text-sm"
            >
              <span>Explore All Safari Tours</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/book-now?service=safari"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all duration-200 border border-white/20 text-sm"
            >
              <span>Book Custom Taxi</span>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default SafariShowcaseSection;

