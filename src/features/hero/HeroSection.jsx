import { motion } from 'framer-motion';
import HeroVideo from './HeroVideo';
import HeroCTA from './HeroCTA';
import heroVideo from '../../assets/hero/hero.mp4';
import mobileVideo from '../../assets/hero/hero-mobile.mp4';
import heroPoster from '../../assets/hero/hero.jpg';

const HeroSection = ({ onBookingSuccess }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center" aria-labelledby="hero-title">
      <HeroVideo
        poster={heroPoster}
        src={heroVideo}
        mobileSrc={mobileVideo}
      />

      <div className="relative z-10 container-custom px-4 py-10 lg:py-14">
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HeroCTA onBookingSuccess={onBookingSuccess} />
        </motion.div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          aria-hidden="true"
        >
          <p className="text-sm">Scroll to explore</p>
          <motion.div
            className="w-6 h-10 border-2 border-slate-400/50 rounded-full flex justify-center pt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div
              className="w-1.5 h-1.5 bg-slate-400 rounded-full"
              animate={{ y: [0, 6, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
