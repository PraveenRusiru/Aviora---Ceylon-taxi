import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Clock, Users, Car, Shield, MapPin } from 'lucide-react';
import { Card, Badge } from '../../components/ui';

const categoryIcons = {
  'Cultural & Heritage': () => (
    <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  'Wildlife & Nature': () => (
    <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  'Marine Wildlife': () => (
    <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21c2.105 0 3.812-1.282 4.5-3a5.416 5.416 0 002.743-9.493c.215-.514-.364-1.024-.928-1.045C16.25 3.67 13.578 3 12 3c-1.578 0-4.25.67-5.813 2.462-.563.021-1.143.53-.928 1.045A5.416 5.416 0 007.5 18c.688 1.718 2.395 3 4.5 3z" />
    </svg>
  ),
  'Hiking & Nature': () => (
    <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  'Wellness & Relaxation': () => (
    <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  ),
};

const categoryLabels = {
  'Cultural & Heritage': 'Cultural',
  'Wildlife & Nature': 'Wildlife',
  'Marine Wildlife': 'Marine',
  'Hiking & Nature': 'Hiking',
  'Wellness & Relaxation': 'Wellness',
};

const activityTaglines = {
  'Sigiriya Rock Fortress Climb': 'Ascend the iconic Lion Rock for breathtaking 360° views',
  'Yala National Park Safari': 'Spot leopards, elephants & wildlife in Sri Lanka\'s top park',
  'Mirissa Whale Watching': 'Witness blue whales & dolphins in their natural habitat',
  'Ella Hike: Little Adam\'s Peak & Nine Arches Bridge': 'Scenic tea country hike with iconic bridge views',
  'Galle Fort Walking Tour': 'Explore the living UNESCO fortress with colonial charm',
  'Nuwara Eliya Tea Factory & Estate Tour': 'Discover Ceylon tea from leaf to cup in Little England',
  'Horton Plains & World\'s End Trek': 'Trek to the dramatic 870m cliff edge with ocean views',
  'Udawalawe Elephant Safari': 'Guaranteed elephant sightings in open grasslands',
  'Kandy Temple of the Tooth & Cultural Show': 'Visit Buddhism\'s most sacred relic with Kandyan dance',
  'Dambulla Cave Temple Exploration': 'Ancient cave temples with 153 Buddha statues',
};

const activityHighlights = {
  'Sigiriya Rock Fortress Climb': [
    { icon: Shield, label: 'UNESCO Site' },
    { icon: Clock, label: '3-4 Hours' },
    { icon: Users, label: 'Expert Guide' },
    { icon: Car, label: 'Hotel Pickup' },
  ],
  'Yala National Park Safari': [
    { icon: Shield, label: 'Leopard Spotting' },
    { icon: Clock, label: 'Full Day' },
    { icon: Users, label: 'Private Jeep' },
    { icon: Car, label: 'Tracker Included' },
  ],
  'Mirissa Whale Watching': [
    { icon: Shield, label: 'Blue Whales' },
    { icon: Clock, label: '4-5 Hours' },
    { icon: Users, label: 'Naturalist Guide' },
    { icon: Car, label: 'Breakfast Included' },
  ],
  'Ella Hike: Little Adam\'s Peak & Nine Arches Bridge': [
    { icon: Shield, label: 'Scenic Views' },
    { icon: Clock, label: '3-4 Hours' },
    { icon: Users, label: 'Local Guide' },
    { icon: Car, label: 'Hotel Pickup' },
  ],
  'Galle Fort Walking Tour': [
    { icon: Shield, label: 'UNESCO Fort' },
    { icon: Clock, label: '2-3 Hours' },
    { icon: Users, label: 'Historian Guide' },
    { icon: Car, label: 'Hotel Pickup' },
  ],
  'Nuwara Eliya Tea Factory & Estate Tour': [
    { icon: Shield, label: 'Tea Tasting' },
    { icon: Clock, label: '2-3 Hours' },
    { icon: Users, label: 'Expert Guide' },
    { icon: Car, label: 'Hotel Pickup' },
  ],
  'Horton Plains & World\'s End Trek': [
    { icon: Shield, label: 'World\'s End' },
    { icon: Clock, label: '4-5 Hours' },
    { icon: Users, label: 'Nature Guide' },
    { icon: Car, label: 'Hotel Pickup' },
  ],
  'Udawalawe Elephant Safari': [
    { icon: Shield, label: 'Elephant Herds' },
    { icon: Clock, label: '3-4 Hours' },
    { icon: Users, label: 'Private Jeep' },
    { icon: Car, label: 'Tracker Included' },
  ],
  'Kandy Temple of the Tooth & Cultural Show': [
    { icon: Shield, label: 'Sacred Relic' },
    { icon: Clock, label: '3-4 Hours' },
    { icon: Users, label: 'Cultural Show' },
    { icon: Car, label: 'Hotel Pickup' },
  ],
  'Dambulla Cave Temple Exploration': [
    { icon: Shield, label: '153 Statues' },
    { icon: Clock, label: '2-3 Hours' },
    { icon: Users, label: 'Expert Guide' },
    { icon: Car, label: 'Hotel Pickup' },
  ],
};

const difficultyColors = {
  Easy: 'bg-brand-100 text-brand-700',
  Moderate: 'bg-gold-100 text-gold-800',
  Hard: 'bg-red-100 text-red-700',
};

const ActivityCard = ({ activity, priority = false }) => {
  const categoryLabel = categoryLabels[activity.category] || 'Activity';
  const tagline = activityTaglines[activity.title] || activity.overview.slice(0, 100) + '...';
  const highlights = activityHighlights[activity.title] || [];

  return (
    <motion.article
      className="h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/things-to-do/${activity.slug}`} className="block">
        <Card className="h-full min-h-[553px] flex flex-col overflow-hidden" hover>
          <div className="relative aspect-video overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-t from-brand-900/80 via-transparent to-transparent" />
            <img
              src={activity.image}
              alt=""
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 z-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gold-500 text-brand-950 shadow-md border border-gold-300">
                {activity.duration}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gold-400 text-brand-950 shadow-md border border-gold-200">
                {activity.difficulty}
              </span>
              {priority && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-gold-300 text-brand-950 shadow-md border border-gold-100">
                  Popular
                </span>
              )}
            </div>
          </div>

          <Card.Content className="flex-1 flex flex-col p-6">
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge variant="outline" size="sm" className="text-brand-600 border-brand-200">
                {categoryLabel}
              </Badge>
            </div>

            <Card.Title className="text-xl sm:text-2xl font-bold text-brand-900 mb-2 line-clamp-2 min-h-12">{activity.title}</Card.Title>
            <Card.Description className="flex-1 line-clamp-3 text-slate-700 sm:text-slate-600 text-base sm:text-sm">{tagline}</Card.Description>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2 text-base sm:text-sm text-slate-700 sm:text-slate-600">
                <MapPin className="h-4.5 w-4.5 text-slate-500 shrink-0" aria-hidden="true" />
                <span>{activity.location}</span>
              </div>
              <div className="flex items-center gap-2 text-base sm:text-sm text-slate-700 sm:text-slate-600">
                <Clock className="h-4.5 w-4.5 text-slate-500 shrink-0" aria-hidden="true" />
                <span>Best: {activity.bestTime}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <Shield className="h-4.5 w-4.5 text-gold-500 shrink-0" aria-hidden="true" />
              <span className="text-base sm:text-sm font-bold text-slate-900 sm:text-slate-700">{activity.priceCue}</span>
            </div>
          </Card.Content>
        </Card>
      </Link>
    </motion.article>
  );
};

export default ActivityCard;