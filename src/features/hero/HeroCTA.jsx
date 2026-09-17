import { Link } from 'react-router-dom';
import { MapPin, Clock, Users, Car, MessageSquare, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroCTA = ({ onBookingSuccess }) => {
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
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <MessageSquare className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span className="text-sm font-medium text-white">Book instantly on WhatsApp or use the form below</span>
        </motion.div>

        <motion.h1
          className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-white leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Discover Sri Lanka with{' '}
          <span className="text-gold-400">Comfort & Style</span>
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg text-slate-200 max-w-2xl mb-6 leading-relaxed"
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

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-8 lg:p-12 text-center">
            <MessageSquare className="h-16 w-16 text-emerald-400 mx-auto mb-6" aria-hidden="true" />
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
              Ready to Book Your Journey?
            </h3>
            <p className="text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Fill out our quick booking form or chat with us directly on WhatsApp for instant assistance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/book-now"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-brand-950 font-semibold rounded-xl shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 transition-all duration-300 min-w-50 justify-center"
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                <span>Book Now</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                to="https://wa.me/94771234567?text=Hello%20Ceylon%20Taxi!%20I%20would%20like%20to%20make%20a%20booking%20inquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white font-semibold rounded-xl transition-all duration-300 min-w-50 justify-center"
              >
                <MessageSquare className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroCTA;