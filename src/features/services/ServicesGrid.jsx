import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Plane } from 'lucide-react';
import { Button, Container } from '../../components/ui';
import ServiceCard from './ServiceCard';
import { servicesData, serviceCategories } from '../../data/servicesData';

const ServicesGrid = ({ 
  title = 'Our Services', 
  subtitle = 'Comprehensive travel solutions tailored for your Sri Lanka journey',
  horizontal = false,
  showViewAll = true,
  limit,
  className = ''
}) => {
  const servicesToShow = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <section className={`py-16 lg:py-24 ${className}`} aria-labelledby="services-heading">
      <Container>
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-sm font-semibold mb-4">
            <Plane className="h-4 w-4 text-gold-600" aria-hidden="true" />
            Our Services
          </div>
          <h2 id="services-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 leading-tight mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">{subtitle}</p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {serviceCategories.map((category) => (
            <Link
              key={category.value}
              to={`/services?category=${category.value}`}
              className="px-4 py-2 bg-white border border-brand-200 rounded-full text-sm font-medium text-brand-700 hover:border-gold-300 hover:bg-gold-50 hover:text-gold-600 transition-all duration-300"
            >
              {category.label}
            </Link>
          ))}
        </motion.div>

        <motion.div
          className={`grid grid-cols-1 gap-6 ${horizontal ? '' : 'md:grid-cols-2 lg:grid-cols-4'}`}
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
          {servicesToShow.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              horizontal={horizontal}
              priority={index === 0}
            />
          ))}
        </motion.div>

        {showViewAll && (
          <motion.div
            className="text-center mt-12 lg:mt-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button
              variant="outline"
              size="lg"
              rightIcon={<ArrowRight className="h-5 w-5 text-gold-600" />}
              asChild
              className="border-brand-200 hover:border-gold-300 hover:bg-gold-50"
            >
              <Link to="/services">View All Services</Link>
            </Button>
            <p className="mt-4 text-sm text-slate-500">
              Explore detailed information, pricing, FAQs and booking options for each service
            </p>
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default ServicesGrid;