import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Container } from '../../components/ui';
import feedback1 from '../../assets/feed back 1.jpeg';
import feedback2 from '../../assets/feedback 2.jpeg';
import feedback3 from '../../assets/feedback 3.jpeg';

export const realFeedbacks = [
  { id: 'fb-1', image: feedback1, alt: 'Customer feedback photo 1' },
  { id: 'fb-2', image: feedback2, alt: 'Customer feedback photo 2' },
  { id: 'fb-3', image: feedback3, alt: 'Customer feedback photo 3' },
];

// Quadruple items for continuous infinite horizontal marquee scroll
const marqueeImages = [
  ...realFeedbacks,
  ...realFeedbacks,
  ...realFeedbacks,
  ...realFeedbacks,
];

const CustomerFeedbackSection = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-brand-950 text-white relative overflow-hidden border-y border-brand-900/80" aria-labelledby="feedback-heading">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10 mb-10 sm:mb-12">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-300 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 border border-gold-400/30 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-gold-400" aria-hidden="true" />
            <span>Real Guests • Real Moments</span>
          </div>

          <h2 id="feedback-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4 tracking-tight">
            Customer <span className="text-gold-400">Feedback</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Genuine moments from international travelers who explored Sri Lanka with Aviora Ceylon.
          </p>
        </motion.div>
      </Container>

      {/* Infinite Horizontal Auto-scrolling Image Gallery */}
      <div className="relative w-full overflow-hidden">
        {/* Soft edge gradient fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-brand-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-brand-950 to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-4 sm:gap-6 w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            ease: 'linear',
            duration: 22,
            repeat: Infinity,
          }}
        >
          {marqueeImages.map((fb, idx) => (
            <div
              key={`${fb.id}-${idx}`}
              className="relative shrink-0 w-64 sm:w-80 md:w-[380px] aspect-4/3 overflow-hidden rounded-2xl border border-brand-800/80 bg-slate-900 shadow-xl group"
            >
              <img
                src={fb.image}
                alt={fb.alt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CustomerFeedbackSection;
