import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Sparkles } from 'lucide-react';

const categoryLabels = {
  'round-tours': 'Round Tour',
  cultural: 'Cultural & Heritage',
  wildlife: 'Wildlife & Nature',
  hill: 'Hill Country',
};

const PackageCard = ({ pkg, priority = false }) => {
  const cardRef = useRef(null);
  const visible = useInView(cardRef, { once: true });

  return (
    <article ref={cardRef} className="h-full">
      <Link to={`/travel-packages/${pkg.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-md shadow-brand-900/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400 hover:shadow-xl hover:shadow-brand-900/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600">
        <div className="relative aspect-[4/3] overflow-hidden bg-brand-800">
          {visible && <img src={pkg.thumbnail} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" decoding="async" />}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/10 to-brand-950/30" aria-hidden="true" />
          <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
            {pkg.category && <span className="rounded-full bg-gold-400 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-950 shadow-lg">{categoryLabels[pkg.category] || pkg.category}</span>}
            {priority && <span className="flex items-center gap-1 rounded-full bg-brand-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"><Sparkles className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" /> Popular</span>}
          </div>
          {pkg.illustrativeImage && <span className="absolute bottom-12 left-5 rounded-full bg-brand-950/80 px-3 py-1 text-xs text-white">Sri Lanka scenery</span>}
          <div className="absolute bottom-4 left-5 right-5 flex items-start gap-2 text-sm font-semibold text-white">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
            <span className="line-clamp-2">{pkg.route.join(' → ')}</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-brand-800"><Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />{pkg.durationLabel || `${pkg.durationDays} Days / ${pkg.durationNights} Nights`}</span>
            {pkg.difficulty && <span className="rounded-full bg-gold-100 px-3 py-1.5 text-gold-800">{pkg.difficulty}</span>}
          </div>
          <h3 className="font-display text-xl font-bold leading-snug text-brand-950 transition-colors group-hover:text-brand-700 sm:text-2xl">{pkg.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{pkg.caption}</p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-brand-100 pt-4">
            <span className="text-xs font-medium text-slate-600">Best: {pkg.bestTime}</span>
            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-800">View Plan <span className="rounded-full bg-brand-900 p-2 text-gold-400 transition-colors group-hover:bg-gold-400 group-hover:text-brand-950"><ArrowRight className="h-4 w-4" aria-hidden="true" /></span></span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default PackageCard;
