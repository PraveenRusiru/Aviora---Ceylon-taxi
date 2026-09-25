import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import { Card, Badge } from '../../components/ui';

const categoryLabels = {
  'round-tours': 'Round Tour',
  'cultural': 'Cultural & Heritage',
  'wildlife': 'Wildlife & Nature',
  'hill': 'Hill Country',
};

const PackageCard = ({ pkg, priority = false }) => {
  const difficultyColors = {
    Easy: 'bg-brand-100 text-brand-700',
    Moderate: 'bg-gold-100 text-gold-800',
    Hard: 'bg-red-100 text-red-700',
  };

  return (
    <motion.article
      className="h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      layout
    >
      <Link to={`/travel-packages/${pkg.slug}`} className="block h-full group">
        <Card className="h-full min-h-[560px] flex flex-col overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:border-brand-300" hover>
          <div className="relative aspect-video overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-t from-brand-950/80 via-transparent to-transparent z-10" />
            <img
              src={pkg.thumbnail}
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 z-20">
              <Badge variant="primary" size="sm" className="bg-brand-900/90 backdrop-blur-xs text-white border border-brand-700/50">
                {pkg.durationDays} Days / {pkg.durationNights} Nights
              </Badge>
              {pkg.category && (
                <Badge variant="outline" size="sm" className="bg-gold-400 text-brand-950 font-bold border-gold-300">
                  {categoryLabels[pkg.category] || pkg.category}
                </Badge>
              )}
              <Badge variant="outline" size="sm" className={`backdrop-blur-xs ${difficultyColors[pkg.difficulty] || 'bg-brand-100 text-brand-700'}`}>
                {pkg.difficulty}
              </Badge>
              {priority && <Badge variant="warning" size="sm" className="bg-brand-600 text-white">Popular</Badge>}
            </div>
          </div>

          <Card.Content className="flex-1 flex flex-col p-6">
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge variant="outline" size="sm" className="text-brand-700 bg-brand-50 border-brand-200">
                {pkg.bestFor.slice(0, 2).join(', ')}
              </Badge>
            </div>

            <Card.Title className="text-xl sm:text-2xl font-bold text-brand-900 mb-2 line-clamp-2 min-h-12 group-hover:text-brand-600 transition-colors">
              {pkg.title}
            </Card.Title>
            <Card.Description className="flex-1 line-clamp-3 text-slate-600 text-base sm:text-sm leading-relaxed">
              {pkg.overview}
            </Card.Description>

            <div className="mt-4 space-y-2.5 pt-3 border-t border-slate-100 text-sm sm:text-xs text-slate-700 sm:text-slate-600">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="line-clamp-2 leading-tight">{pkg.route.join(' → ')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span>Best: {pkg.bestTime}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-brand-900 font-bold">
                <Star className="h-4.5 w-4.5 text-gold-500 fill-current shrink-0" aria-hidden="true" />
                <span className="text-base sm:text-sm">{pkg.priceCue}</span>
              </div>
              <span className="text-sm sm:text-xs font-bold text-brand-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                View Plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Card.Content>
        </Card>
      </Link>
    </motion.article>
  );
};

export default PackageCard;