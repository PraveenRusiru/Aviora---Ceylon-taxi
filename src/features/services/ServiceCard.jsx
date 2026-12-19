import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Sunrise, UserCheck, Shield, Clock, Users, Car, MapPin as MapPinIcon, Sparkles } from 'lucide-react';
import { Card, Badge } from '../../components/ui';

const serviceIcons = {
  Plane: () => (
    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  MapPin: () => (
    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Sunrise: () => (
    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  UserCheck: () => (
    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
};

const categoryIcons = {
  Transfers: MapPinIcon,
  Tours: Sunrise,
  Hire: UserCheck,
};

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

const serviceBackgroundImages = {
  'Airport Transfers': 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&q=80',
  'Intercity Transfers': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
  'Day Tours': 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80',
  'Chauffeur Hire': 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
};

const getCategory = (title) => {
  if (title.includes('Airport')) return 'Transfers';
  if (title.includes('Intercity') || title.includes('City')) return 'Transfers';
  if (title.includes('Day') || title.includes('Tour')) return 'Tours';
  return 'Hire';
};

const ServiceCard = ({ service, priority = false, horizontal = false }) => {
  const category = getCategory(service.title);
  const CategoryIcon = categoryIcons[category] || MapPinIcon;
  const categoryLabel = categoryLabels[category] || 'Service';
  const tagline = serviceTaglines[service.title] || service.summary;
  const highlights = serviceHighlights[service.title] || [];
  const IconComponent = serviceIcons[service.icon] || serviceIcons.Plane;
  const backgroundImage = serviceBackgroundImages[service.title];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/services/${service.slug}`} className="block">
        <Card padding={horizontal ? "grid grid-cols-[5rem_minmax(0,1fr)] sm:grid-cols-[32%_minmax(0,1fr)]" : undefined} className="h-full flex flex-col group relative overflow-hidden bg-white border-brand-100 hover:border-gold-200 hover:shadow-2xl hover:shadow-gold-100/50 transition-all duration-500" hover>
          <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-brand-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
          
          <div className={`relative overflow-hidden flex items-center justify-center ${horizontal ? 'bg-cover bg-center' : 'h-44'}`} style={{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none' }}>
            <div className="absolute inset-0 bg-gradient-to-b from-brand-900/60 via-brand-900/30 to-brand-900/70" aria-hidden="true" />
            
            <div className="relative z-10 w-18 h-18 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl shadow-brand-200/50 group-hover:scale-110 group-hover:shadow-gold-200/50 transition-all duration-500">
              <div className="p-2.5 bg-gradient-to-br from-gold-100 to-gold-200 rounded-xl text-gold-600">
                <IconComponent />
              </div>
            </div>
            
            {priority && (
              <div className={horizontal ? "absolute top-2 inset-x-1 text-center sm:top-4" : "absolute top-4 left-4"}>
                <Badge variant="primary" size="sm" className="shadow-lg bg-brand-600 text-white">Most Popular</Badge>
              </div>
            )}
            
            <div className={horizontal ? "absolute bottom-3 inset-x-1 flex justify-center text-center" : "absolute top-4 right-4"}>
              <Badge 
                variant="outline" 
                size="sm" 
                className={`${horizontal ? 'max-sm:flex-col max-sm:px-1 max-sm:leading-tight' : ''} bg-gold-50 text-gold-700 border-gold-200 group-hover:bg-gold-100 transition-all`}
              >
                <CategoryIcon className="h-3 w-3 mr-1.5 text-gold-600" aria-hidden="true" />
                <span className="text-gold-700">{categoryLabel}</span>
              </Badge>
            </div>
          </div>

          <Card.Content className={`relative z-10 flex-1 flex flex-col ${horizontal ? 'p-4 sm:p-6' : 'p-6'}`}>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-brand-900 mb-2 group-hover:text-gold-600 transition-colors duration-300">
              {service.title}
            </h3>
            
            <p className="text-slate-700 sm:text-slate-600 text-base sm:text-sm leading-relaxed mb-5 flex-1 min-h-[40px]">
              {tagline}
            </p>

            {highlights.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5" role="list" aria-label="Key highlights">
                {highlights.map((highlight, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-50 border border-brand-100 rounded-full text-xs sm:text-xs text-brand-700 group-hover:border-gold-200 group-hover:bg-gold-50 transition-all font-semibold"
                  >
                    <highlight.icon className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    <span className="font-semibold">{highlight.label}</span>
                  </div>
                ))}
              </div>
            )}

            <ul className="space-y-2.5 mb-5" role="list" aria-label="Key features">
              {service.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-base sm:text-sm text-slate-800 sm:text-slate-700 group-hover:text-brand-900 transition-colors">
                  <div className="flex-shrink-0 w-5 h-5 bg-gold-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  </div>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
              {service.features.length > 3 && (
                <li className="flex items-center gap-2 text-base sm:text-sm text-gold-600 font-bold pt-2 border-t border-brand-100">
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