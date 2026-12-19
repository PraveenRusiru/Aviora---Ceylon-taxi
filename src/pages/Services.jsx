import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/ui';
import { Navbar, Footer, WhatsAppWidget } from '../layout';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Car, Check, MessageSquare } from 'lucide-react';
import { servicesData, serviceCategories } from '../data/servicesData';
import colombo from '../assets/colombo.jpg';
import ella from '../assets/ella-hike-nine-arches.jpeg';
import galle from '../assets/galle-fort-walking-tour.jpg';
import { PopularAirportRoutes } from '../features/services';
import { siteConfig } from '../data/siteConfig';
import { applyMetaTags, buildLocalBusinessSchema, injectJsonLd } from '../utils/seo';

const presentation = {
  'airport-transfers': { category: 'transfers', image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1000&q=80' },
  'intercity-transfers': { category: 'transfers', image: ella },
  'day-tours': { category: 'tours', image: galle },
  'chauffeur-hire': { category: 'hire', image: colombo },
};

const Services = () => {
  const [params] = useSearchParams();
  const category = serviceCategories.find(item => item.value === params.get('category'))?.value ?? 'all';
  const services = servicesData.filter(service => category === 'all' || presentation[service.slug].category === category);
  useEffect(() => {
    applyMetaTags({
      title: 'Private Driver, Airport Transfers & Chauffeur Services Sri Lanka',
      description: 'Book private chauffeurs and fixed-price taxi services across Sri Lanka. Colombo Airport (CMB) transfers, intercity rides to Kandy, Galle, Sigiriya & Ella, and custom day tours with English-speaking drivers.',
      keywords: 'sri lanka private driver, colombo airport transfer, chauffeur hire sri lanka, private car with driver sri lanka, taxi service sri lanka, colombo to kandy taxi, colombo to galle taxi',
      url: '/services',
    });
    
    const schema = buildLocalBusinessSchema();
    injectJsonLd(schema);
  }, []);

  return (
    <>
      <Navbar />
      
      <main id="main-content">
        <section
          className="relative bg-gradient-to-b from-[#06140e] via-brand-950 to-[#0b241b] text-white pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden"
          aria-labelledby="page-title"
        >
          {/* Ambient Lighting Background */}
          <div className="absolute inset-0 z-0 opacity-45">
            <img
              src={colombo}
              alt=""
              className="w-full h-full object-cover object-center blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-brand-950/20" />
          </div>

          <Container className="relative z-10">
            <motion.div
              className="max-w-3xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-300 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-5 border border-gold-400/30">
                <Car className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>Private Transport in Sri Lanka</span>
              </div>
              <h1 id="page-title" className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 tracking-tight text-gold-400">
                Our Services
              </h1>
              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed mb-8">
                Book airport transfers, intercity rides, private day tours, and chauffeur hire across Sri Lanka.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hello Aviora Ceylon! I would like to inquire about booking a private transport service in Sri Lanka.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors shadow-lg text-sm sm:text-base"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="#services-list"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
                >
                  <span>View Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

          </Container>
        </section>

        <section id="services-list" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200" aria-labelledby="services-title">
          <Container>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-gold-100 text-gold-800 text-xs font-semibold uppercase tracking-wider mb-3">
                Private Transport
              </span>
              <h2 id="services-title" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 mb-4">
                All Services
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Choose the service that best fits your travel needs.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
                {serviceCategories.map(filter => (
                  <Link
                    key={filter.value}
                    to={filter.value === 'all' ? '/services' : `/services?category=${filter.value}`}
                    preventScrollReset
                    aria-current={category === filter.value ? 'page' : undefined}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      category === filter.value
                        ? 'bg-brand-900 text-white shadow-sm'
                        : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {filter.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 max-w-6xl mx-auto gap-8">
              {services.map((service) => (
                <article
                  key={service.slug}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex group"
                >
                  <div className="relative w-1/3 sm:w-2/5 shrink-0 overflow-hidden">
                    <img
                      src={presentation[service.slug].image}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-brand-900/90 text-white text-xs font-semibold rounded-md backdrop-blur-xs">
                        {serviceCategories.find(item => item.value === presentation[service.slug].category)?.label}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="text-base sm:text-2xl font-display font-bold leading-tight text-gold-400 drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 min-w-0 flex-1 flex flex-col justify-between space-y-5">
                    <div>

                      <div className="p-3 bg-brand-50 rounded-xl border border-brand-100 text-xs text-brand-900 mb-4 font-medium leading-relaxed">
                        <span className="font-bold block text-brand-950 mb-1">Service overview</span>
                        {service.summary}
                      </div>

                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                        Service features
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 mb-4">
                        {service.features.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-900 hover:underline">
                        Service details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2 w-full sm:w-auto">
                        <a
                          href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Aviora Ceylon! I am interested in ' + service.title + '.')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
                          aria-label={`Inquire about ${service.title} on WhatsApp`}
                        >
                          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                        <Link
                          to="/book-now"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-brand-900 hover:bg-brand-800 text-white text-xs font-semibold rounded-lg transition-colors"
                        >
                          <span>Book Online</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <PopularAirportRoutes />
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default Services;
