import { Link } from 'react-router-dom';
import { MapPin, Clock, Users, Car, MessageSquare, ArrowRight, Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';

const HeroCTA = ({ onBookingSuccess: _onBookingSuccess }) => {
  const features = [
    { icon: MapPin, label: 'Island-wide Coverage' },
    { icon: Clock, label: '24/7 Availability' },
    { icon: Users, label: 'Professional Drivers' },
    { icon: Car, label: 'Modern Fleet' },
  ];

  return (
    <div className="relative z-20">
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 backdrop-blur-md rounded-full border border-white/25 mb-4 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
          <span className="text-sm font-semibold text-white tracking-wide">Sri Lanka's #1 Rated Private Chauffeur & Taxi Service</span>
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-white leading-tight mb-4"
          className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-white leading-tight mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Discover Sri Lanka with{' '}
          <span className="text-gold-400">Comfort & Style</span>
          <span className="text-gold-400 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">Comfort & Style</span>
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg text-slate-200 max-w-2xl mb-6 leading-relaxed"
          className="text-base sm:text-lg text-white font-medium max-w-2xl mb-6 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Licensed, English-speaking drivers. Fixed prices. No hidden fees. Airport transfers, city rides, and day tours — arranged islandwide.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white text-sm font-medium"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.2)', scale: 1.02 }}
            >
              <feature.icon className="h-5 w-5 text-gold-400" aria-hidden="true" />
              <span>{feature.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Eye-Catching Book Now Hero Rectangle */}
        <motion.div
          className="relative mt-4"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          {/* Luminous Pulsing Ambient Aura */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-emerald-500/15 to-amber-500/20 rounded-3xl blur-xl opacity-50 animate-pulse pointer-events-none" />

          {/* Luxury Floating Transparent Glass Container */}
          <div className="relative overflow-hidden bg-brand-950/25 backdrop-blur-md rounded-3xl border-2 border-amber-400/50 hover:border-amber-400/70 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6),0_0_30px_rgba(245,158,11,0.2)] p-6 sm:p-9 lg:p-12 text-center transition-all duration-300">
            
            {/* Top Golden Light Beam Accent */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-32 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

            {/* Glowing Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-bold tracking-wide uppercase mb-4 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <span>⭐ Instant Confirmation • Best Rates Guaranteed</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-white mb-3 tracking-tight">
              Ready to Book <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300">Your Journey?</span>
            </h2>

            <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed font-normal">
              Book your private taxi, airport transfer, or customized Sri Lanka tour in 60 seconds. Fixed transparent prices with zero hidden charges.
            </p>

            {/* High-Impact Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
              <Link
                to="/book-now"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-brand-950 font-black text-base sm:text-lg rounded-xl shadow-[0_10px_30px_-5px_rgba(245,158,11,0.6)] hover:shadow-[0_15px_35px_-5px_rgba(245,158,11,0.85)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 min-w-[220px] group"
              >
                <Car className="h-5 w-5 text-brand-950 shrink-0" aria-hidden="true" />
                <span>Book Now Online</span>
                <ArrowRight className="h-5 w-5 shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-base sm:text-lg rounded-xl shadow-[0_10px_30px_-5px_rgba(16,185,129,0.5)] hover:shadow-[0_15px_35px_-5px_rgba(16,185,129,0.75)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 min-w-[220px] border border-emerald-300/30"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                </span>
                <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Micro Guarantees Bar */}
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5 text-amber-300 font-medium">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Fixed Upfront Pricing</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300 font-medium">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>60-Min Free Flight Waiting</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300 font-medium">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>English-Speaking Chauffeurs</span>
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroCTA;