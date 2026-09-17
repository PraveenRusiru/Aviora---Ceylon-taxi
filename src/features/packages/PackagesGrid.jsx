import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button, Container } from '../../components/ui';
import PackageCard from './PackageCard';
import Carousel from '../../components/ui/Carousel';
import { packagesData } from '../../data/packagesData';

const PackagesGrid = ({ 
  title = 'Travel Packages', 
  subtitle = 'Curated multi-day journeys across Sri Lanka\'s most captivating destinations',
  showViewAll = true,
  limit,
  className = ''
}) => {
  const packagesToShow = limit ? packagesData.slice(0, limit) : packagesData;

  return (
    <section className={`py-16 lg:py-20 ${className}`} aria-labelledby="packages-heading">
      <Container>
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <h2 id="packages-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-600">{subtitle}</p>
        </motion.div>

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
                <Link to="/travel-packages">View All Packages</Link>
              </Button>
            </motion.div>
          </>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
          >
            {packagesToShow.map((pkg, index) => (
              <PackageCard
                key={pkg.slug}
                pkg={pkg}
                priority={index === 0}
              />
            ))}
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default PackagesGrid;