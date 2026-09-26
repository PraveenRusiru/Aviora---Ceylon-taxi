import { motion } from 'framer-motion';
import { Star, MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react';
import { Container } from '../../components/ui';
import { siteConfig } from '../../data/siteConfig';
import feedback1 from '../../assets/feed back 1.jpeg';
import feedback2 from '../../assets/feedback 2.jpeg';
import feedback3 from '../../assets/feedback 3.jpeg';

export const realFeedbacks = [
  {
    id: 'fb-1',
    image: feedback1,
    name: 'Sarah & Emma',
    countryFlag: '🇬🇧',
    countryName: 'United Kingdom',
    tripType: 'Airport Pickup & South Coast Transfer',
    rating: 5,
    review: 'Our driver was punctual, helpful with all our luggage, and drove so safely. The car was spotless with cold AC. Aviora Ceylon made our arrival in Sri Lanka completely stress-free!',
    badge: 'Verified Passenger Photo',
  },
  {
    id: 'fb-2',
    image: feedback2,
    name: 'The Dublin Travel Group',
    countryFlag: '🇮🇪',
    countryName: 'Ireland',
    tripType: '7-Day Island Round Tour (AC Van)',
    rating: 5,
    review: 'Best chauffeur service in Sri Lanka! Our 7-day group trip in the AC van was super comfortable. Clear upfront pricing with zero surprises. Highly recommended for group travel!',
    badge: 'Verified Group Tour',
  },
  {
    id: 'fb-3',
    image: feedback3,
    name: 'Alex, Maria & Friends',
    countryFlag: '🇪🇸',
    countryName: 'Spain',
    tripType: 'Cultural Triangle & Kandy Tour',
    rating: 5,
    review: 'Unforgettable experience! Our driver was incredibly friendly, knew all the best scenic spots and local food stops, and kept us safe throughout our island tour.',
    badge: 'Verified Family & Friends',
  },
];

const CustomerFeedbackSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-brand-950 text-white relative overflow-hidden" aria-labelledby="feedback-heading">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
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
            Customer <span className="text-gold-400">Feedback & Photos</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            See genuine happy moments from international travelers who trusted <strong className="text-white font-semibold">Aviora Ceylon</strong> for their private drivers and airport transfers.
          </p>
        </motion.div>

        {/* 3-Column Uniform Feedback Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {realFeedbacks.map((fb, idx) => (
            <motion.article
              key={fb.id}
              className="group bg-brand-900/60 backdrop-blur-md rounded-2xl p-5 border border-brand-800 hover:border-gold-400/70 transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/10 flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div>
                {/* Every photo rendered at the exact same size (aspect 4/3 uniform ratio) */}
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl mb-5 border border-brand-700/80 shadow-lg bg-slate-900">
                  <img
                    src={fb.image}
                    alt={`${fb.name} feedback with Aviora Ceylon`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-brand-950/85 backdrop-blur-md text-gold-300 border border-gold-400/40 text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>{fb.badge}</span>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-3" aria-label={`Rating: ${fb.rating} out of 5 stars`}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 text-gold-400 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="text-xs text-gold-300 font-bold ml-1.5">5.0 / 5.0</span>
                </div>

                {/* Review text */}
                <blockquote className="text-slate-200 text-sm sm:text-base leading-relaxed mb-5 italic font-sans">
                  &ldquo;{fb.review}&rdquo;
                </blockquote>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-brand-800/80 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-base">{fb.name}</span>
                    <span className="text-base" title={fb.countryName}>{fb.countryFlag}</span>
                  </div>
                  <span className="text-xs text-slate-400 block mt-0.5">{fb.tripType}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Action button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Aviora Ceylon! I saw your customer feedback photos on the website and would like to inquire about booking a trip.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-lg text-base"
          >
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
            <span>Book Your Journey & Share Your Experience</span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
};

export default CustomerFeedbackSection;

