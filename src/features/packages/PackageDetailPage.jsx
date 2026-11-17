import { useEffect, useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Star, Check, Phone, MessageSquare, Car, Calendar, MapPin as MapPinIcon, DollarSign, Utensils, Mountain, Camera, HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';
import { Button, Badge, Container, Card } from '../../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../../layout';
import { packagesData } from '../../data/packagesData';
import PackageCard from './PackageCard';
import { siteConfig } from '../../data/siteConfig';
import { applyMetaTags, buildTourSchema, injectJsonLd } from '../../utils/seo';

const ActivityIcon = ({ type }) => {
  const icons = {
    travel: Car,
    visit: Camera,
    meal: Utensils,
    rest: Mountain,
    free: HelpCircle,
  };
  const Icon = icons[type] || HelpCircle;
  return <Icon className="h-4 w-4" aria-hidden="true" />;
};

const activityColors = {
  travel: 'bg-brand-100 text-brand-700',
  visit: 'bg-brand-100 text-brand-700',
  meal: 'bg-gold-100 text-gold-800',
  rest: 'bg-brand-100 text-brand-700',
  free: 'bg-brand-100 text-brand-700',
};

const PackageDetailPage = () => {
  const { slug } = useParams();
  const pkg = packagesData.find(p => p.slug === slug);
  const [expandedDay, setExpandedDay] = useState(null);

  // Intelligently rank similar packages based on duration, category, route, and bestFor tags
  const similarPackages = useMemo(() => {
    if (!pkg) return [];
    return packagesData
      .filter(p => p.slug !== slug)
      .map(p => {
        let score = 0;
        // Same category (+4 points)
        if (p.category === pkg.category) score += 4;
        // Close duration (+4 for equal, +3 for diff <= 2, +1 for diff <= 4)
        const dayDiff = Math.abs(p.durationDays - pkg.durationDays);
        if (dayDiff === 0) score += 4;
        else if (dayDiff <= 2) score += 3;
        else if (dayDiff <= 4) score += 1;
        // Shared destinations on route (+1.5 points per matching destination)
        if (Array.isArray(p.route) && Array.isArray(pkg.route)) {
          const routeMatches = p.route.filter(city => pkg.route.includes(city)).length;
          score += routeMatches * 1.5;
        }
        // Shared bestFor tags (+1 point per matching tag)
        if (Array.isArray(p.bestFor) && Array.isArray(pkg.bestFor)) {
          const tagMatches = p.bestFor.filter(tag => pkg.bestFor.includes(tag)).length;
          score += tagMatches;
        }
        return { package: p, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(item => item.package);
  }, [pkg, slug]);

  useEffect(() => {
    if (pkg) {
      applyMetaTags({
        title: `${pkg.title} - Sri Lanka Tour Package with Private Driver`,
        description: pkg.overview,
        image: pkg.thumbnail,
        keywords: `${pkg.title.toLowerCase()}, sri lanka tour package, sri lanka private driver tour, ${pkg.route.slice(0, 4).join(', ')} tour`,
        url: `/travel-packages/${slug}`,
      });
      
      const schema = buildTourSchema(pkg);
      injectJsonLd(schema);
    }
  }, [pkg, slug]);

  if (!pkg) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-brand-900 mb-2">Package Not Found</h1>
          <p className="text-slate-600 mb-4">The travel package you're looking for doesn't exist.</p>
          <Button asChild variant="primary">
            <Link to="/travel-packages">Browse All Packages</Link>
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

  const getDifficultyColor = (difficulty) => {
    if (difficulty.includes('Easy')) return 'bg-brand-100 text-brand-700';
    if (difficulty.includes('Moderate')) return 'bg-gold-100 text-gold-800';
    return 'bg-red-100 text-red-700';
  };

  return (
    <>
      <Navbar />
      <section className="bg-brand-50 py-8 lg:py-12" aria-label="Breadcrumb">
        <Container>
          <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
            <Link to="/" className="text-slate-500 hover:text-brand-400">Home</Link>
            <span className="text-slate-400" aria-hidden="true">/</span>
            <Link to="/travel-packages" className="text-slate-500 hover:text-brand-400">Travel Packages</Link>
            <span className="text-slate-400" aria-hidden="true">/</span>
            <span className="font-medium text-brand-900" aria-current="page">{pkg.title}</span>
          </nav>
        </Container>
      </section>

      <section className="py-16 lg:py-20" aria-labelledby="package-title">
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
                  <Badge variant="primary" size="sm">
                    {pkg.durationDays} Days / {pkg.durationNights} Nights
                  </Badge>
                  <Badge variant="outline" size="sm" className={getDifficultyColor(pkg.difficulty)}>
                    {pkg.difficulty}
                  </Badge>
                  <Badge variant="outline" size="sm">
                    Best: {pkg.bestTime}
                  </Badge>
                </div>
                <h1 id="package-title" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
                  {pkg.title}
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mb-6">
                  {pkg.overview}
                </p>

                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2 p-3 bg-brand-50 rounded-xl">
                    <Calendar className="h-5 w-5 text-gold-400" aria-hidden="true" />
                    <span className="font-medium text-brand-900">{pkg.durationDays} Days / {pkg.durationNights} Nights</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-brand-50 rounded-xl">
                    <MapPinIcon className="h-5 w-5 text-gold-400" aria-hidden="true" />
                    <span className="font-medium text-brand-900">{pkg.route.length} Destinations</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-brand-50 rounded-xl">
                    <DollarSign className="h-5 w-5 text-gold-400" aria-hidden="true" />
                    <span className="font-medium text-brand-900">{pkg.priceCue}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6 flex items-center gap-2">
                  <MapPinIcon className="h-6 w-6 text-gold-400" aria-hidden="true" />
                  Route & Day-by-Day Itinerary
                </h2>
                <div className="space-y-4">
                  {(pkg.itinerary || []).map((dayPlan, index) => (
                    <motion.div
                      key={dayPlan.day || index}
                      className="bg-white rounded-2xl border border-brand-100 overflow-hidden"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                    >
                      <div className="flex items-center gap-4 p-4 bg-brand-50 border-b border-brand-100 cursor-pointer"
                        onClick={() => setExpandedDay(expandedDay === index ? null : index)}
                      >
                        <div className="shrink-0 w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-brand-950 font-bold text-sm">
                          Day {dayPlan.day || index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-brand-900">{dayPlan.title}</h3>
                          <p className="text-sm text-slate-500">{dayPlan.location}</p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          {dayPlan.meals && (
                            <span className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-gold-100 text-gold-800 rounded-full text-xs font-medium">
                              <Utensils className="h-3 w-3" aria-hidden="true" />
                              {dayPlan.meals}
                            </span>
                          )}
                        </div>
                        <span className={`transition-transform duration-200 ${expandedDay === index ? 'rotate-180' : ''}`}>
                          <ChevronDown className="h-5 w-5 text-slate-400" aria-hidden="true" />
                        </span>
                      </div>

                      {expandedDay === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="p-4 space-y-3">
                            {dayPlan.accommodation && (
                              <div className="flex items-center gap-2 text-sm font-medium text-brand-700 px-3 py-2 bg-gold-50 rounded-xl">
                                <Car className="h-4 w-4 text-gold-500" aria-hidden="true" />
                                Accommodation: {dayPlan.accommodation}
                              </div>
                            )}
                            <div className="space-y-2">
                              {dayPlan.activities?.map((activity, aIndex) => (
                                <motion.div
                                  key={aIndex}
                                  className="flex items-start gap-3 p-3 rounded-xl border border-brand-100"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.2, delay: 0.05 * aIndex }}
                                >
                                  <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${activityColors[activity.type] || 'bg-brand-100 text-brand-700'}`}>
                                    <ActivityIcon type={activity.type} />
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-sm font-semibold text-brand-900">{activity.time}</span>
                                      <span className="px-2 py-0.5 text-xs bg-brand-100 text-brand-700 rounded font-medium capitalize">{activity.type}</span>
                                      {activity.ticketPrice && (
                                        <span className="px-2 py-0.5 text-xs bg-gold-50 text-gold-900 border border-gold-200 rounded flex items-center gap-1 font-medium">
                                          <DollarSign className="h-3 w-3" aria-hidden="true" />
                                          {activity.ticketPrice}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">{activity.description}</p>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {pkg.placesToVisit && pkg.placesToVisit.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6 flex items-center gap-2">
                    <Star className="h-6 w-6 text-gold-400 fill-current" aria-hidden="true" />
                    Places to Visit & Ticket Prices
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {pkg.placesToVisit.map((place, index) => (
                      <motion.div
                        key={index}
                        className="p-5 bg-white rounded-2xl border border-brand-100 hover:border-brand-200 hover:shadow-lg transition-all duration-300"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                      >
                        <h3 className="font-semibold text-brand-900 mb-2">{place.name}</h3>
                        <p className="text-sm text-slate-600 mb-3">{place.description}</p>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="px-2 py-1 bg-brand-100 text-brand-700 rounded-full flex items-center gap-1">
                            <DollarSign className="h-3 w-3" aria-hidden="true" />
                            {place.ticketPrice}
                          </span>
                          <span className="px-2 py-1 bg-brand-100 text-brand-700 rounded-full flex items-center gap-1">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {place.visitDuration}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-4 p-4 bg-gold-50 border border-gold-200 rounded-xl">
                    <p className="text-sm text-gold-800 flex items-center gap-2">
                      <DollarSign className="h-4 w-4" aria-hidden="true" />
                      <strong>Estimated Total Ticket Cost:</strong> {pkg.estimatedTotalTicketCost}
                    </p>
                  </div>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">What's Included</h2>
                <ul className="space-y-3" role="list">
                  {pkg.inclusions.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">What's Not Included</h2>
                <ul className="space-y-3" role="list">
                  {pkg.exclusions.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="h-5 w-5 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {pkg.gallery && pkg.gallery.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">Gallery</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {pkg.gallery.map((image, index) => (
                      <motion.div
                        key={index}
                        className="aspect-video rounded-xl overflow-hidden"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                      >
                        <img
                          src={image}
                          alt={`${pkg.title} - Image ${index + 1}`}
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
                <Card className="p-6 bg-linear-to-br from-brand-100 to-brand-50 border-brand-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-brand-400 rounded-xl">
                      <Star className="h-6 w-6 text-brand-950 fill-current" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-900">{pkg.priceCue}</p>
                      <p className="text-sm text-slate-600">{pkg.pricingBasis === 'vehicle' ? 'Total per vehicle for the tour' : 'Per person for the tour'}</p>
                    </div>
                  </div>

                  {pkg.vehicleOptions && pkg.vehicleOptions.length > 0 && (
                    <div className="mb-4 p-4 bg-white rounded-xl border border-brand-100">
                      <h4 className="font-semibold text-brand-900 mb-3 flex items-center gap-2">
                        <Car className="h-5 w-5 text-gold-400" aria-hidden="true" />
                        Vehicle Options — {pkg.pricingBasis === 'vehicle' ? 'Total Vehicle Rates' : 'Per-Person Rates'}
                      </h4>
                      <div className="space-y-2">
                        {pkg.vehicleOptions.map((vehicle, vIndex) => (
                          <button
                            key={vIndex}
                            className="w-full flex items-center justify-between p-3 rounded-lg border border-brand-200 hover:border-brand-300 hover:bg-brand-50 transition-all text-left"
                          >
                            <div>
                              <p className="font-medium text-brand-900">{vehicle.type}</p>
                              <p className="text-xs text-slate-500">{vehicle.capacity}</p>
                            </div>
                            <span className="font-semibold text-gold-600">{vehicle.priceDisplay}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <Button
                      variant="primary"
                      fullWidth
                      size="lg"
                      leftIcon={<Car className="h-5 w-5" />}
                      onClick={handleBookNow}
                      className="min-h-13"
                    >
                      Book This Package
                    </Button>
                    <Button
                      variant="whatsapp"
                      fullWidth
                      size="lg"
                      leftIcon={<MessageSquare className="h-5 w-5" />}
                      asChild
                    >
                      <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Hello! I'm interested in booking the ${pkg.title} package.`)}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full h-full">
                        Book via WhatsApp
                      </a>
                    </Button>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-brand-200 text-brand-900 rounded-lg font-medium hover:border-brand-300 hover:text-brand-400 transition-colors min-h-13"
                    >
                      <Phone className="h-5 w-5" aria-hidden="true" />
                      Call Us
                    </a>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-brand-900 mb-4">Best For</h3>
                  <div className="flex flex-wrap gap-2">
                    {pkg.bestFor.map((item) => (
                      <Badge key={item} variant="outline" size="sm" className="bg-white border-brand-200">
                        {item}
                      </Badge>
                    ))}
                  </div>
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

      {/* Similar / Related Packages Section */}
      {similarPackages.length > 0 && (
        <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-200" aria-labelledby="similar-packages-heading">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-100/70 px-3 py-1 rounded-full inline-block mb-3">
                  More Options For You
                </span>
                <h2 id="similar-packages-heading" className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-brand-900">
                  Similar Travel Packages
                </h2>
                <p className="text-slate-600 mt-2 max-w-xl text-sm sm:text-base leading-relaxed">
                  Looking for different durations or routes? Explore these popular alternative itineraries with private chauffeur & customized routing.
                </p>
              </div>
              <Link
                to="/travel-packages"
                className="inline-flex items-center gap-2 text-brand-700 hover:text-brand-900 font-semibold text-sm group shrink-0 transition-colors"
              >
                <span>View All Tour Packages</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarPackages.map((similarPkg) => (
                <PackageCard key={similarPkg.slug} pkg={similarPkg} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default PackageDetailPage;