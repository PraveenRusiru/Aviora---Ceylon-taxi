import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Star } from 'lucide-react';
import { Card, Badge } from '../../components/ui';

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
    >
      <Link to={`/travel-packages/${pkg.slug}`} className="block">
        <Card className="h-full min-h-[553px] flex flex-col overflow-hidden" hover>
        <div className="relative aspect-video overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-t from-brand-900/80 via-transparent to-transparent" />
          <img
            src={pkg.thumbnail}
            alt=""
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
            <Badge variant="primary" size="sm" className="bg-brand-600 text-white">
              {pkg.durationDays} Days / {pkg.durationNights} Nights
            </Badge>
            <Badge variant="outline" size="sm" className={difficultyColors[pkg.difficulty] || 'bg-brand-100 text-brand-700'}>
              {pkg.difficulty}
            </Badge>
            {priority && <Badge variant="warning" size="sm" className="bg-brand-600 text-white">Featured</Badge>}
          </div>
        </div>

        <Card.Content className="flex-1 flex flex-col p-6">
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge variant="outline" size="sm" className="text-brand-600 border-brand-200">
              {pkg.bestFor.slice(0, 2).join(', ')}
            </Badge>
          </div>

            <Card.Title className="text-xl font-bold text-brand-900 mb-2 line-clamp-2 min-h-12">{pkg.title}</Card.Title>
          <Card.Description className="flex-1 line-clamp-3 text-slate-600">{pkg.overview}</Card.Description>

          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>{pkg.route.join(' → ')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>Best: {pkg.bestTime}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <Star className="h-4 w-4 text-gold-400 fill-current" aria-hidden="true" />
            <span className="text-sm font-medium text-slate-700">{pkg.priceCue}</span>
          </div>
        </Card.Content>
      </Card>
      </Link>
    </motion.article>
  );
};

export default PackageCard;