import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Sparkles } from 'lucide-react';

const activityTaglines = {
  'Sigiriya Rock Fortress Climb': 'Ascend the iconic Lion Rock for breathtaking 360° views',
  'Yala National Park Safari': 'Spot leopards, elephants & wildlife in Sri Lanka\'s top park',
  'Mirissa Whale Watching': 'Witness blue whales & dolphins in their natural habitat',
  'Ella Hike: Little Adam\'s Peak & Nine Arches Bridge': 'Scenic tea country hike with iconic bridge views',
  'Galle Fort Walking Tour': 'Explore the living UNESCO fortress with colonial charm',
  'Nuwara Eliya Tea Factory & Estate Tour': 'Discover Ceylon tea from leaf to cup in Little England',
  'Horton Plains & World\'s End Trek': 'Trek to the dramatic 870m cliff edge with ocean views',
  'Udawalawe Elephant Safari': 'Look for elephants in open grasslands; sightings vary',
  'Kandy Temple of the Tooth & Cultural Show': 'Visit Buddhism\'s most sacred relic with Kandyan dance',
  'Dambulla Cave Temple Exploration': 'Ancient cave temples with 153 Buddha statues',
};

const ActivityCard = ({ activity, priority = false, featured = false }) => {
  const tagline = activityTaglines[activity.title] || activity.overview;

  return (
    <article className="h-full">
      <Link to={`/things-to-do/${activity.slug}`} className={`group flex h-full flex-col overflow-hidden rounded-3xl border shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600 ${featured ? 'border-brand-700 bg-brand-950 shadow-brand-950/20 hover:shadow-brand-950/30' : 'border-brand-100 bg-white shadow-brand-900/5 hover:shadow-brand-900/15'}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-brand-800">
          {activity.image ? (
            <img src={activity.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-700 via-brand-900 to-brand-950">
              <MapPin className="h-14 w-14 text-gold-400/70" aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/10 to-brand-950/30" aria-hidden="true" />
          <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
            <span className="rounded-full bg-gold-400 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-950 shadow-lg">{activity.category}</span>
            {priority && <span className="flex items-center gap-1 rounded-full bg-brand-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"><Sparkles className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" /> Popular</span>}
          </div>
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
            <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" />
            <span>{activity.location}</span>
          </div>
        </div>
        <div className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? 'bg-gradient-to-br from-brand-900 to-brand-950' : ''}`}>
          <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${featured ? 'bg-white/10 text-white' : 'bg-brand-50 text-brand-800'}`}><Clock className={`h-3.5 w-3.5 ${featured ? 'text-gold-400' : 'text-gold-600'}`} aria-hidden="true" />{activity.duration}</span>
            {activity.difficulty && <span className="rounded-full bg-gold-100 px-3 py-1.5 text-gold-800">{activity.difficulty}</span>}
          </div>
          <h3 className={`font-display text-xl font-bold leading-snug transition-colors sm:text-2xl ${featured ? 'text-white group-hover:text-gold-300' : 'text-brand-950 group-hover:text-brand-700'}`}>{activity.title}</h3>
          <p className={`mt-3 line-clamp-3 flex-1 text-sm leading-relaxed ${featured ? 'text-slate-200' : 'text-slate-600'}`}>{tagline}</p>
          <div className={`mt-5 flex items-center justify-between gap-3 border-t pt-4 ${featured ? 'border-white/20' : 'border-brand-100'}`}>
            <span className={`text-xs font-medium ${featured ? 'text-slate-200' : 'text-slate-600'}`}>Best: {activity.bestTime}</span>
            <span className={`inline-flex shrink-0 items-center gap-2 text-sm font-bold ${featured ? 'text-gold-300' : 'text-brand-800'}`}>Explore <span className={`rounded-full p-2 transition-colors group-hover:bg-gold-400 group-hover:text-brand-950 ${featured ? 'bg-gold-400 text-brand-950' : 'bg-brand-900 text-gold-400'}`}><ArrowRight className="h-4 w-4" aria-hidden="true" /></span></span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ActivityCard;
