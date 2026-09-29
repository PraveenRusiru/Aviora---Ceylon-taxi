import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Award, Shield, Globe, Users, Car, Plane } from 'lucide-react';
import { Container } from '../../components/ui';

const trustStats = [
  { icon: Star, value: '4.9/5', label: 'International Rating', desc: 'Verified TripAdvisor & Google reviews' },
  { icon: Award, value: '100%', label: 'English Speaking', desc: 'SLTDA licensed tourist chauffeurs' },
  { icon: Shield, value: '0', label: 'Hidden Surcharges', desc: 'Tolls, parking & fuel 100% included' },
  { icon: Globe, value: '60m', label: 'Free Waiting Time', desc: 'Real-time flight delay tracking' },
];

const features = [
  { icon: Plane, title: 'CMB Airport Meet & Greet', desc: 'Your private driver awaits inside the arrival terminal holding a personalized name sign, ready to assist with luggage.' },
  { icon: Users, title: 'Vetted Chauffeur Guides', desc: 'Police background-checked, SLTDA registered drivers trained for winding mountain roads and cultural tour guidance.' },
  { icon: Shield, title: 'All-Inclusive Fixed Fares', desc: 'Expressway toll tickets, taxes, fuel and parking are all included upfront. Pay easily in USD, EUR, GBP.' },
  { icon: Car, title: 'Modern Air-Conditioned Fleet', desc: 'Clean sedans (4 pax), mini cars (3 pax), 7 & 11-seater KDH vans with surfboard space, and SUVs (4 pax). Sanitized child car seats available on request.' },
];

const AnimatedStatValue = ({ value }) => {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = Number(match?.[1] || 0);
  const suffix = match?.[2] || '';
  const decimalPlaces = (match?.[1]?.split('.')[1] || '').length;
  const valueRef = useRef(null);
  const isInView = useInView(valueRef, { once: true, margin: '-100px' });
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    const duration = 1400;
    const startTime = performance.now();
    let animationFrame;

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCurrentValue(target * easedProgress);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, target]);

  return <span ref={valueRef}>{`${currentValue.toFixed(decimalPlaces)}${suffix}`}</span>;
};

const WhyChooseUs = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white" aria-labelledby="why-choose-us">
      <Container className="px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-sm font-semibold mb-4">
            <Star className="h-4 w-4" aria-hidden="true" />
            Why Choose Ceylon Taxi
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 leading-tight mb-4">
            Trusted by thousands of{' '}
            <span className="text-gold-600">travelers worldwide</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            From solo adventurers to corporate groups, discover why travelers choose us for their Sri Lanka journeys.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {trustStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative bg-linear-to-br from-brand-50 to-white rounded-3xl border border-brand-100 p-6 sm:p-8 hover:border-gold-200 hover:shadow-xl hover:shadow-gold-100 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-linear-to-br from-gold-500/5 via-transparent to-brand-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
              <div className="relative z-10">
                <div className="mx-auto mb-4 w-16 h-16 bg-linear-to-br from-gold-500 to-gold-600 rounded-2xl flex items-center justify-center shadow-lg shadow-gold-500/30 group-hover:shadow-gold-500/50 group-hover:scale-105 transition-all duration-500">
                  <stat.icon className="h-8 w-8 text-white" aria-hidden="true" />
                </div>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-display font-bold text-brand-900 mb-1" aria-label={stat.value}>
                    <AnimatedStatValue value={stat.value} />
                  </p>
                  <p className="text-lg font-semibold text-brand-700 mb-1">{stat.label}</p>
                  <p className="text-sm text-slate-500">{stat.desc}</p>
                </div>
              </div>
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-gold-500 to-brand-500 rounded-b-3xl scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                whileHover={{ scaleX: 1 }}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-3xl border border-brand-100 p-6 sm:p-8 hover:border-gold-200 hover:shadow-xl hover:shadow-gold-100 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-linear-to-br from-gold-500/5 via-transparent to-brand-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
              <div className="relative z-10">
                <div className="mb-4 w-14 h-14 bg-white rounded-2xl flex items-center justify-center border border-brand-100 group-hover:border-gold-300 group-hover:bg-gold-50 group-hover:shadow-lg group-hover:shadow-gold-100 transition-all duration-500">
                  <feature.icon className="h-7 w-7 text-gold-600 group-hover:scale-110 transition-transform duration-500" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-display font-bold text-brand-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;