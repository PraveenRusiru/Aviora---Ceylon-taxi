import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, Star, Check, Shield, Phone, MessageSquare, Car, Calendar, Users, MapPin as MapPinIcon } from 'lucide-react';
import { Button, Badge, Container, Card } from '../../components/ui';
import { thingsToDoData } from '../../data/thingsToDoData';
import { siteConfig, vehicleTypes } from '../../data/siteConfig';
import { formatCurrency } from '../../utils';
import { applyMetaTags, buildTourSchema, injectJsonLd } from '../../utils/seo';
import { Navbar, Footer, WhatsAppWidget } from '../../layout';

const ActivityDetailPage = () => {
  const { slug } = useParams();
  const activity = thingsToDoData.find(a => a.slug === slug);

  useEffect(() => {
    if (activity) {
      applyMetaTags({
        title: `${activity.title} Tour & Taxi Transfer | Sri Lanka`,
        description: activity.overview,
        keywords: `${activity.title.toLowerCase()}, ${activity.location.toLowerCase()} taxi, visit ${activity.title.toLowerCase()}, sri lanka day trip, ${activity.location.toLowerCase()} day tour`,
        url: `/things-to-do/${slug}`,
      });
      
      const schema = buildTourSchema(activity);
      injectJsonLd(schema);
    }
  }, [activity, slug]);

  if (!activity) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-brand-900 mb-2">Activity Not Found</h1>
          <p className="text-slate-600 mb-4">The activity you're looking for doesn't exist.</p>
          <Button asChild variant="primary">
            <Link to="/things-to-do">Browse All Activities</Link>
          </Button>
        </div>
      </div>
    );
  }

  const categoryColors = {
    'Cultural & Heritage': 'bg-brand-100 text-brand-700',
    'Wildlife & Nature': 'bg-brand-100 text-brand-700',
    'Marine Wildlife': 'bg-brand-100 text-brand-700',
    'Hiking & Nature': 'bg-gold-100 text-gold-800',
    'Wellness & Relaxation': 'bg-brand-100 text-brand-700',
  };

  const difficultyColors = {
    Easy: 'bg-brand-100 text-brand-700',
    Moderate: 'bg-gold-100 text-gold-800',
    Hard: 'bg-red-100 text-red-700',
  };

  const handleBookNow = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/book-now';
    }
  };

  return (
    <>
      <Navbar />
      <section className="bg-brand-50 py-12 lg:py-16" aria-label="Breadcrumb">
        <Container>
          <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
            <Link to="/" className="text-slate-500 hover:text-brand-400">Home</Link>
            <span className="text-slate-400" aria-hidden="true">/</span>
            <Link to="/things-to-do" className="text-slate-500 hover:text-brand-400">Things To Do</Link>
            <span className="text-slate-400" aria-hidden="true">/</span>
            <span className="font-medium text-brand-900" aria-current="page">{activity.title}</span>
          </nav>
        </Container>
      </section>

      <section className="py-16 lg:py-20" aria-labelledby="activity-title">
        <Container>
          <motion.div
            className="grid lg:grid-cols-3 gap-10 lg:gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline" size="sm" className={categoryColors[activity.category] || 'bg-brand-100 text-brand-700'}>
                    {activity.category}
                  </Badge>
                  <Badge variant="primary" size="sm">{activity.duration}</Badge>
                  <Badge variant="outline" size="sm" className={difficultyColors[activity.difficulty] || 'bg-brand-100 text-brand-700'}>
                    {activity.difficulty}
                  </Badge>
                </div>
                <h1 id="activity-title" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
                  {activity.title}
                </h1>

                <div className="relative aspect-video sm:aspect-[21/9] rounded-2xl overflow-hidden shadow-xl border border-brand-100 my-6 group">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                    decoding="async"
                    fetchpriority="high"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-950/80 via-brand-950/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                    <span className="flex items-center gap-1.5 bg-gold-500 text-brand-950 font-bold px-3.5 py-1.5 rounded-full border border-gold-300 shadow-md">
                      <MapPinIcon className="h-4 w-4 text-brand-950" aria-hidden="true" />
                      {activity.location}
                    </span>
                    <span className="bg-gold-400 text-brand-950 font-extrabold px-3.5 py-1.5 rounded-full border border-gold-200 shadow-md">
                      {activity.priceCue}
                    </span>
                  </div>
                </div>

                <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mb-6">
                  {activity.overview}
                </p>

                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2 p-3 bg-brand-50 rounded-xl">
                    <Clock className="h-5 w-5 text-brand-400" aria-hidden="true" />
                    <span className="font-medium text-brand-900">{activity.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-brand-50 rounded-xl">
                    <MapPinIcon className="h-5 w-5 text-brand-400" aria-hidden="true" />
                    <span className="font-medium text-brand-900">{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-brand-50 rounded-xl">
                    <Star className="h-5 w-5 text-gold-400 fill-current" aria-hidden="true" />
                    <span className="font-medium text-brand-900">{activity.priceCue}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">Highlights</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {activity.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-white rounded-xl border border-brand-100 hover:border-brand-200 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                    >
                      <div className="flex-shrink-0 p-2 bg-brand-100 rounded-lg">
                        <Check className="h-5 w-5 text-brand-400" aria-hidden="true" />
                      </div>
                      <p className="text-slate-700">{highlight}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {activity.includes && activity.includes.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">What's Included</h2>
                  <ul className="space-y-3" role="list">
                    {activity.includes.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activity.excludes && activity.excludes.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                >
                  <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">What's Not Included</h2>
                  <ul className="space-y-3" role="list">
                    {activity.excludes.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <svg className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activity.gallery && activity.gallery.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">Gallery</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {activity.gallery.map((image, index) => (
                      <motion.div
                        key={index}
                        className="aspect-video rounded-xl overflow-hidden"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                      >
                        <img
                          src={image}
                          alt={`${activity.title} - Image ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="sticky top-24 space-y-6">
                <Card className="p-6 bg-gradient-to-br from-brand-100 to-brand-50 border-brand-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-brand-400 rounded-xl">
                      <Star className="h-6 w-6 text-brand-950 fill-current" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-900">{activity.priceCue}</p>
                      <p className="text-sm text-slate-600">Per person</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Button
                      variant="primary"
                      fullWidth
                      size="lg"
                      leftIcon={<Car className="h-5 w-5" />}
                      onClick={handleBookNow}
                      className="min-h-[52px]"
                    >
                      Book This Activity
                    </Button>
                    <Button
                      variant="whatsapp"
                      fullWidth
                      size="lg"
                      leftIcon={<MessageSquare className="h-5 w-5" />}
                      asChild
                    >
                      <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Hello! I'm interested in booking ${activity.title}.`)}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full h-full">
                        Book via WhatsApp
                      </a>
                    </Button>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-brand-200 text-brand-900 rounded-lg font-medium hover:border-brand-300 hover:text-brand-400 transition-colors min-h-[52px]"
                    >
                      <Phone className="h-5 w-5" aria-hidden="true" />
                      Call Us
                    </a>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-brand-900 mb-4">Best Time to Visit</h3>
                  <Badge variant="primary" className="w-full text-center py-3 text-base">
                    {activity.bestTime}
                  </Badge>
                </Card>

                <Card className="p-6 bg-brand-50 border-brand-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-emerald-500 rounded-lg">
                      <MessageSquare className="h-5 w-5 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-900">Need Help?</p>
                      <p className="text-sm text-slate-600">Chat with our travel experts</p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </Card>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>
      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default ActivityDetailPage;