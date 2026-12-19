import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, Check, Shield, Phone, MessageSquare, Car, Calendar, Users, MapPin as MapPinIcon } from 'lucide-react';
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
        image: activity.image,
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
      <section className="relative overflow-hidden bg-brand-950 text-white" aria-labelledby="activity-title">
        {activity.image && <img src={activity.image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/75 to-brand-950/35" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-brand-950/35" aria-hidden="true" />
        <Container className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
          <nav className="mb-10 flex flex-wrap items-center gap-2 text-sm text-white/75" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gold-300">Home</Link><span aria-hidden="true">/</span>
            <Link to="/things-to-do" className="hover:text-gold-300">Things To Do</Link><span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">{activity.title}</span>
          </nav>
          <motion.div className="max-w-3xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex rounded-full border border-gold-400/40 bg-gold-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">{activity.category}</span>
            <h1 id="activity-title" className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">{activity.title}</h1>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-brand-950/60 px-4 py-2"><MapPinIcon className="h-4 w-4 text-gold-400" aria-hidden="true" />{activity.location}</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-brand-950/60 px-4 py-2"><Clock className="h-4 w-4 text-gold-400" aria-hidden="true" />{activity.duration}</span>
              {activity.difficulty && <span className="rounded-full bg-gold-400 px-4 py-2 text-brand-950">{activity.difficulty}</span>}
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="bg-brand-50/50 py-16 lg:py-20" aria-label="Activity details">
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
                <span className="text-xs font-bold uppercase tracking-widest text-gold-700">Discover the experience</span>
                <h2 className="mt-2 mb-4 font-display text-3xl font-bold text-brand-950">About this activity</h2>
                <p className="max-w-2xl text-lg leading-relaxed text-slate-700">{activity.overview}</p>
              </motion.div>

              {activity.highlights.length > 0 && <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">Highlights</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {activity.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm transition-colors hover:border-gold-400"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                    >
                      <div className="flex-shrink-0 p-2 bg-gold-100 rounded-lg">
                        <Check className="h-5 w-5 text-gold-700" aria-hidden="true" />
                      </div>
                      <p className="text-slate-700">{highlight}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>}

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
                <Card className="bg-gradient-to-br from-brand-900 to-brand-950 border-brand-800 shadow-xl" padding="p-6">
                  <h2 className="mb-2 font-display text-2xl font-bold text-white">Plan your experience</h2>
                  <p className="mb-6 text-sm leading-relaxed text-brand-100">Let us help you arrange your visit and transport.</p>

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
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-white/30 text-white rounded-lg font-medium hover:border-gold-400 hover:text-gold-300 transition-colors min-h-[52px]"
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