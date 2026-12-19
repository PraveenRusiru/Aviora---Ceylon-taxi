import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Shield, Clock, Users, Car, MapPin as MapPinIcon, Sparkles } from 'lucide-react';
import { Card, Badge } from '../../components/ui';

const categoryLabels = {
  Transfers: 'Transfers',
  Tours: 'Tours & Experiences',
  Hire: 'Vehicle Hire',
};

const serviceTaglines = {
  'Airport Transfers': 'Stress-free airport pickup & drop-off with flight tracking',
  'Intercity Transfers': 'Comfortable door-to-door travel between any cities',
  'Day Tours': 'Curated private tours to Sri Lanka\'s top attractions',
  'Chauffeur Hire': 'Professional driver + vehicle for your schedule',
};

const serviceHighlights = {
  'Airport Transfers': [
    { icon: Shield, label: 'Flight Tracking' },
    { icon: Clock, label: '60min Free Wait' },
    { icon: Users, label: 'Meet & Greet' },
    { icon: Car, label: 'Multiple Vehicles' },
  ],
  'Intercity Transfers': [
    { icon: MapPinIcon, label: 'Door-to-Door' },
    { icon: Clock, label: 'Flexible Timing' },
    { icon: Sparkles, label: 'Scenic Stops' },
    { icon: Car, label: 'WiFi & Charging' },
  ],
  'Day Tours': [
    { icon: Users, label: 'Private Guide' },
    { icon: MapPinIcon, label: 'Hotel Pickup' },
    { icon: Shield, label: 'Customizable' },
    { icon: Clock, label: 'Half/Full Day' },
  ],
  'Chauffeur Hire': [
    { icon: Users, label: 'Pro Chauffeurs' },
    { icon: Clock, label: 'Daily/Weekly/Monthly' },
    { icon: Shield, label: 'All-Inclusive Rate' },
    { icon: Car, label: 'Premium Fleet' },
  ],
};

const getCategory = (title) => {
  if (title.includes('Airport')) return 'Transfers';
  if (title.includes('Intercity') || title.includes('City')) return 'Transfers';
  if (title.includes('Day') || title.includes('Tour')) return 'Tours';
  return 'Hire';
};

const ServiceCard = ({ service, priority = false, horizontal = false, dark = false }) => {
  const category = getCategory(service.title);
  const categoryLabel = categoryLabels[category] || 'Service';
  const tagline = serviceTaglines[service.title] || service.summary;
  const highlights = serviceHighlights[service.title] || [];
  const backgroundImage = service.images?.[0];

  return (
    <motion.article className="h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/services/${service.slug}`} className="block h-full">
        <Card padding={horizontal ? "grid grid-cols-[5rem_minmax(0,1fr)] sm:grid-cols-[32%_minmax(0,1fr)]" : "p-0 h-full flex flex-col"} className={`h-full group relative overflow-hidden rounded-3xl transition-all duration-500 hover:border-gold-400 hover:shadow-2xl ${dark ? 'bg-brand-950 border-brand-700 hover:shadow-brand-950/40' : 'bg-white border-brand-100 hover:shadow-gold-100/50'}`} hover>
          <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-brand-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
          
          <div className={`relative overflow-hidden flex items-center justify-center bg-cover bg-center ${horizontal ? '' : 'h-44'}`} style={{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none' }}>
            <div className="absolute inset-0 bg-gradient-to-b from-brand-900/30 via-transparent to-brand-900/50" aria-hidden="true" />
            
            {priority && (
              <div className={horizontal ? "absolute top-2 inset-x-1 text-center sm:top-4" : "absolute top-4 left-4"}>
                <Badge variant="primary" size="sm" className="shadow-lg bg-gold-400 text-brand-950">Most Popular</Badge>
              </div>
            )}
            
            <div className={horizontal ? "absolute bottom-3 inset-x-1 flex justify-center text-center" : "absolute top-4 right-4"}>
              <Badge 
                variant="outline" 
                size="sm" 
                className={`${horizontal ? 'max-sm:flex-col max-sm:px-1 max-sm:leading-tight' : ''} bg-brand-950/90 text-white border-gold-400/40 group-hover:bg-brand-900 transition-all`}
              >
                <span className="text-white">{categoryLabel}</span>
              </Badge>
            </div>
          </div>

          <Card.Content className={`relative z-10 flex-1 flex flex-col ${dark ? 'bg-gradient-to-br from-brand-800 to-brand-950' : ''} ${horizontal ? 'p-4 sm:p-6' : 'p-6'}`}>
            <h3 className={`text-xl sm:text-2xl font-display font-bold mb-2 transition-colors duration-300 ${dark ? 'text-white group-hover:text-gold-300' : 'text-brand-900 group-hover:text-gold-600'}`}>
              {service.title}
            </h3>
            
            <p className={`text-base sm:text-sm leading-relaxed mb-5 flex-1 min-h-[40px] ${dark ? 'text-slate-200' : 'text-slate-700 sm:text-slate-600'}`}>
              {tagline}
            </p>

            {highlights.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5" role="list" aria-label="Key highlights">
                {highlights.map((highlight, index) => (
                  <div 
                    key={index} 
                    className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-full text-xs transition-all font-semibold ${dark ? 'bg-white/10 border-white/15 text-white' : 'bg-brand-50 border-brand-100 text-brand-700 group-hover:border-gold-200 group-hover:bg-gold-50'}`}
                  >
                    <highlight.icon className={`h-4 w-4 ${dark ? 'text-gold-300' : 'text-gold-600'}`} aria-hidden="true" />
                    <span className="font-semibold">{highlight.label}</span>
                  </div>
                ))}
              </div>
            )}

            <ul className="space-y-2.5 mb-5" role="list" aria-label="Key features">
              {service.features.slice(0, 3).map((feature, index) => (
                <li key={index} className={`flex items-start gap-3 text-base sm:text-sm transition-colors ${dark ? 'text-slate-100' : 'text-slate-800 sm:text-slate-700 group-hover:text-brand-900'}`}>
                  <div className="flex-shrink-0 w-5 h-5 bg-gold-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  </div>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
              {service.features.length > 3 && (
                <li className={`flex items-center gap-2 text-base sm:text-sm font-bold pt-2 border-t ${dark ? 'text-gold-300 border-white/20' : 'text-gold-600 border-brand-100'}`}>
                  <span>+{service.features.length - 3} more features included</span>
                </li>
              )}
            </ul>
          </Card.Content>
        </Card>
      </Link>
    </motion.article>
  );
};

export default ServiceCard;