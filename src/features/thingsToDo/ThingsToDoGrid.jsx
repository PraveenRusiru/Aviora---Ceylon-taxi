import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Filter, X } from 'lucide-react';
import { Button, Container, Badge, Select } from '../../components/ui';
import ActivityCard from './ActivityCard';
import Carousel from '../../components/ui/Carousel';
import { thingsToDoData, activityCategories, categoryTypes, places, months } from '../../data/thingsToDoData';

const categoryMap = {
  cultural: 'Cultural & Heritage',
  wildlife: 'Wildlife & Nature',
  marine: 'Marine Wildlife',
  hiking: 'Hiking & Nature',
  wellness: 'Wellness & Relaxation',
};

const ThingsToDoGrid = ({ 
  title = 'Things To Do', 
  subtitle = 'Filter by place, month, or experience type to find your perfect Sri Lanka adventure',
  showViewAll = true,
  limit,
  className = '',
  isServicesPage = false
}) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeCategoryType, setActiveCategoryType] = useState('all');
  const [activePlace, setActivePlace] = useState('all');
  const [activeMonth, setActiveMonth] = useState('all');
  const [filteredActivities, setFilteredActivities] = useState(thingsToDoData);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const applyFilters = useMemo(() => {
    return thingsToDoData.filter(activity => {
      const categoryMatch = activeCategory === 'all' || activity.category === categoryMap[activeCategory];
      const categoryTypeMatch = activeCategoryType === 'all' || activity.categoryType === activeCategoryType;
      const placeMatch = activePlace === 'all' || activity.place?.toLowerCase() === activePlace;
      const monthMatch = activeMonth === 'all' || !activity.months?.length || activity.months.includes(activeMonth);
      return categoryMatch && categoryTypeMatch && placeMatch && monthMatch;
    });
  }, [activeCategory, activeCategoryType, activePlace, activeMonth]);

  const hasActiveFilters = activeCategory !== 'all' || activeCategoryType !== 'all' || activePlace !== 'all' || activeMonth !== 'all';

  const clearAllFilters = () => {
    setActiveCategory('all');
    setActiveCategoryType('all');
    setActivePlace('all');
    setActiveMonth('all');
    setFilteredActivities(thingsToDoData);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const handleCategoryTypeChange = (categoryType) => {
    setActiveCategoryType(categoryType);
  };

  const handlePlaceChange = (place) => {
    setActivePlace(place);
  };

  const handleMonthChange = (month) => {
    setActiveMonth(month);
  };

  // Mix newer experiences into the limited homepage preview so they are easy to find.
  const previewActivities = limit && !hasActiveFilters
    ? applyFilters.reduce((items, activity) => {
        const group = activity.image ? items.withImages : items.newExperiences;
        group.push(activity);
        return items;
      }, { withImages: [], newExperiences: [] })
    : null;
  const activitiesToShow = previewActivities
    ? Array.from({ length: Math.max(previewActivities.withImages.length, previewActivities.newExperiences.length) }, (_, index) => [
        previewActivities.withImages[index], previewActivities.newExperiences[index],
      ]).flat().filter(Boolean).slice(0, limit)
    : limit ? applyFilters.slice(0, limit) : applyFilters;

  const FilterSection = ({ label, options, activeValue, onChange, icon: Icon }) => (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
      <label htmlFor={label} className="text-sm font-medium text-brand-700 whitespace-nowrap">
        {Icon && <Icon className="h-4 w-4 mr-1 inline" aria-hidden="true" />}
        {label}
      </label>
      <Select
        id={label}
        placeholder={`Select ${label}`}
        options={options}
        value={activeValue}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 min-w-45"
      />
      {activeValue !== 'all' && (
        <button
          onClick={() => onChange('all')}
          className="text-sm text-brand-400 hover:text-brand-300 font-medium flex items-center gap-1"
          aria-label={`Clear ${label} filter`}
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          Clear
        </button>
      )}
    </div>
  );

  return (
    <section className={`py-16 lg:py-20 ${className}`} aria-labelledby="activities-heading">
      <Container>
        <motion.div
          className="text-center max-w-3xl mx-auto mb-8 lg:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 id="activities-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-600">{subtitle}</p>
        </motion.div>

        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end gap-4 lg:gap-6">
            <FilterSection
              label="Category"
              options={activityCategories}
              activeValue={activeCategory}
              onChange={handleCategoryChange}
            />
            <FilterSection
              label="Experience Type"
              options={categoryTypes}
              activeValue={activeCategoryType}
              onChange={handleCategoryTypeChange}
            />
            <FilterSection
              label="Place"
              options={places}
              activeValue={activePlace}
              onChange={handlePlaceChange}
            />
            <FilterSection
              label="Month"
              options={months}
              activeValue={activeMonth}
              onChange={handleMonthChange}
            />
          </div>

          {activeMonth !== 'all' && (
            <p className="mt-2 text-sm text-slate-600">
              Activities with unconfirmed seasonal timing are also shown. Please check availability before booking.
            </p>
          )}

          {hasActiveFilters && (
            <div className="mt-4 flex items-center gap-3">
              <span className="text-sm text-slate-500">Active filters:</span>
              <div className="flex flex-wrap gap-2">
                {activeCategory !== 'all' && (
                  <Badge variant="outline" size="sm" className="bg-brand-100 text-brand-700 border-brand-200 flex items-center gap-1">
                    {activityCategories.find(c => c.value === activeCategory)?.label}
                    <button onClick={() => handleCategoryChange('all')} className="ml-1 hover:text-brand-900" aria-label="Remove category filter">
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </Badge>
                )}
                {activeCategoryType !== 'all' && (
                  <Badge variant="outline" size="sm" className="bg-brand-100 text-brand-700 border-brand-200 flex items-center gap-1">
                    {categoryTypes.find(c => c.value === activeCategoryType)?.label}
                    <button onClick={() => handleCategoryTypeChange('all')} className="ml-1 hover:text-brand-900" aria-label="Remove type filter">
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </Badge>
                )}
                {activePlace !== 'all' && (
                  <Badge variant="outline" size="sm" className="bg-brand-100 text-brand-700 border-brand-200 flex items-center gap-1">
                    {places.find(p => p.value === activePlace)?.label}
                    <button onClick={() => handlePlaceChange('all')} className="ml-1 hover:text-brand-900" aria-label="Remove place filter">
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </Badge>
                )}
                {activeMonth !== 'all' && (
                  <Badge variant="outline" size="sm" className="bg-brand-100 text-brand-700 border-brand-200 flex items-center gap-1">
                    {activeMonth}
                    <button onClick={() => handleMonthChange('all')} className="ml-1 hover:text-brand-900" aria-label="Remove month filter">
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </Badge>
                )}
                <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-brand-700 hover:text-brand-400">
                  Clear All
                </Button>
              </div>
            </div>
          )}
        </motion.div>

        {showViewAll ? (
          <Carousel 
            itemsPerView={{ base: 1, md: 2, lg: 3 }}
            gap="gap-6"
            showArrows={true}
            showDots={true}
            autoPlay={false}
            className="pb-4"
            key={`${activeCategory}-${activeCategoryType}-${activePlace}-${activeMonth}`}
          >
            {activitiesToShow.map((activity, index) => (
              <ActivityCard
                key={activity.slug}
                activity={activity}
                priority={index === 0}
                featured
              />
            ))}
          </Carousel>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            key={`${activeCategory}-${activeCategoryType}-${activePlace}-${activeMonth}`}
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0 },
              },
            }}
          >
            {activitiesToShow.map((activity, index) => (
              <ActivityCard
                key={activity.slug}
                activity={activity}
                priority={index === 0}
                      eager={index < 3}
              />
            ))}
          </motion.div>
        )}

        {activitiesToShow.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-slate-500 mb-4">No activities found for the selected filters.</p>
            <Button variant="secondary" onClick={clearAllFilters}>
              Clear All Filters
            </Button>
          </motion.div>
        )}

        {showViewAll && (
          <motion.div
            className="text-center mt-10 lg:mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-5 w-5" />}
              asChild
            >
              <Link to={isServicesPage ? '/services' : '/things-to-do'}>View All Activities</Link>
            </Button>
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default ThingsToDoGrid;