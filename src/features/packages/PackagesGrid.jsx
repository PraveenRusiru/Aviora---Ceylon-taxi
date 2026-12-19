import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageSquare, Phone, Sparkles, Compass } from 'lucide-react';
import { Button, Container } from '../../components/ui';
import PackageCard from './PackageCard';
import PackageFilters from './PackageFilters';
import Carousel from '../../components/ui/Carousel';
import { packagesData } from '../../data/packagesData';
import { siteConfig } from '../../data/siteConfig';

const PackagesGrid = ({ 
  title = 'Travel Packages', 
  subtitle = 'Curated multi-day journeys across Sri Lanka\'s most captivating destinations',
  showViewAll = true,
  showFilters = false,
  limit,
  className = ''
}) => {
  // Filter States (active when showFilters = true)
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [selectedTourType, setSelectedTourType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');

  const handleResetFilters = () => {
    setSelectedDuration('all');
    setSelectedTourType('all');
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('recommended');
  };

  const hasActiveFilters = selectedTourType !== 'all' || selectedDuration !== 'all' || selectedCategory !== 'all' || searchQuery.trim() !== '' || sortBy !== 'recommended';

  // Compute filtered & sorted packages
  const filteredAndSortedPackages = useMemo(() => {
    let result = [...packagesData];

    if (selectedTourType !== 'all') result = result.filter(pkg => (pkg.tourType || 'multi') === selectedTourType);

    // Filter by duration (days)
    if (selectedDuration !== 'all') {
      const targetDays = Number(selectedDuration);
      result = result.filter(pkg => pkg.durationDays === targetDays);
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(pkg => pkg.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(pkg => 
        pkg.title.toLowerCase().includes(q) ||
        pkg.route.some(place => place.toLowerCase().includes(q)) ||
        pkg.overview.toLowerCase().includes(q) ||
        pkg.highlights.some(h => h.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'duration-asc') {
      result.sort((a, b) => a.durationDays - b.durationDays);
    } else if (sortBy === 'duration-desc') {
      result.sort((a, b) => b.durationDays - a.durationDays);
    }

    return result;
  }, [selectedDuration, selectedTourType, selectedCategory, searchQuery, sortBy]);

  const packagesToShow = limit ? filteredAndSortedPackages.slice(0, limit) : filteredAndSortedPackages;

  return (
    <section className={`py-16 lg:py-20 ${className}`} aria-labelledby="packages-heading">
      <Container>
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-800 text-xs font-semibold mb-4">
            <Sparkles className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
            <span>Chauffeur-Driven Private Tours</span>
          </div>
          <h2 id="packages-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">{subtitle}</p>
        </motion.div>

        {/* Filter Bar (Only when showFilters is enabled, e.g. /travel-packages page) */}
        {showFilters && (
          <PackageFilters
            selectedTourType={selectedTourType}
            onSelectTourType={setSelectedTourType}
            selectedDuration={selectedDuration}
            onSelectDuration={setSelectedDuration}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalCount={packagesData.length}
            filteredCount={filteredAndSortedPackages.length}
            onResetFilters={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        )}

        {/* Content Display: Carousel for Home page, Grid for TravelPackages page */}
        {showViewAll ? (
          <>
            <Carousel 
              itemsPerView={{ base: 1, md: 2, lg: 3 }}
              gap="gap-6"
              showArrows={true}
              showDots={true}
              autoPlay={false}
              className="pb-4"
            >
              {packagesToShow.map((pkg, index) => (
                <PackageCard
                  key={pkg.slug}
                  pkg={pkg}
                  priority={index === 0}
                />
              ))}
            </Carousel>

            <motion.div
              className="text-center mt-10 lg:mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="h-5 w-5" />}
                asChild
              >
                <Link to="/travel-packages">View All Tour Packages & Day Counts</Link>
              </Button>
            </motion.div>
          </>
        ) : (
          <>
            {packagesToShow.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                layout
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.08 },
                  },
                }}
              >
                <AnimatePresence>
                  {packagesToShow.map((pkg, index) => (
                    <PackageCard
                      key={pkg.slug}
                      pkg={pkg}
                      priority={index === 0}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                className="text-center py-16 px-4 bg-slate-50 border border-dashed border-slate-200 rounded-3xl max-w-xl mx-auto"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-700 mx-auto mb-4">
                  <Compass className="h-8 w-8 text-brand-600" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">No tour packages match your filters</h3>
                <p className="text-sm text-slate-600 mb-6 max-w-sm mx-auto">
                  Try clearing your search terms, selecting a different day count, or speak with our travel desk for a custom itinerary.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button variant="outline" size="sm" onClick={handleResetFilters}>
                    Reset all filters
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<MessageSquare className="h-4 w-4" />}
                    asChild
                  >
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hi Aviora Ceylon, I would like to design a custom tour itinerary for Sri Lanka.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Request Custom Route
                    </a>
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Custom Itinerary / Change Route Banner (As on reference site) */}
            <motion.div 
              className="mt-16 bg-linear-to-br from-brand-900 to-brand-950 text-white rounded-3xl p-8 lg:p-12 shadow-xl border border-brand-800/80 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/20 text-gold-300 text-xs font-semibold uppercase tracking-wider">
                    ★ 100% Tailor-Made Private Tours
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-gold-400">
                    Need to Change the Route or Day Count?
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                    These are our recommended, pre-planned itineraries. But you are the boss! Whether you want to add an extra day in Ella, explore secret beaches, change hotel stops, or pick a custom day count (e.g. 6 days, 8 days, or 14 days), we customize every single detail gladly.
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-end">
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold justify-center"
                    leftIcon={<MessageSquare className="h-5 w-5" />}
                    asChild
                  >
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hi Aviora Ceylon! I am interested in customizing a private Sri Lanka round tour. Could you help me with a quote and itinerary?')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat on WhatsApp
                    </a>
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="border-white/20 text-white hover:bg-white/10 justify-center"
                    leftIcon={<Phone className="h-5 w-5" />}
                    asChild
                  >
                    <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}>
                      Call {siteConfig.contact.phone}
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </Container>
    </section>
  );
};

export default PackagesGrid;