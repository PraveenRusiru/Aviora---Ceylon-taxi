import { useEffect, useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Clock, Users, Car, Star, Shield, Phone, MessageSquare, Plane, Sunrise, UserCheck, MapPin as MapPinIcon, Bus, Truck } from 'lucide-react';
import { Button, Container, Card, Select } from '../../components/ui';
import SocialLinks from '../../components/SocialLinks';
import { Navbar, Footer, WhatsAppWidget } from '../../layout';
import { servicesData } from '../../data/servicesData';
import { siteConfig, vehicleTypes } from '../../data/siteConfig';
import { formatCurrency, formatPriceWithUSD } from '../../utils';
import { applyMetaTags, buildTourSchema, buildProductSchema, buildAirportTransferSchema, buildFAQSchema, injectJsonLd } from '../../utils/seo';
import { popularAirportRoutesData } from './PopularAirportRoutes';

const majorCities = [
  'Colombo', 'Negombo', 'Kandy', 'Galle', 'Ella', 'Sigiriya', 
  'Nuwara Eliya', 'Dambulla', 'Anuradhapura', 'Polonnaruwa', 
  'Jaffna', 'Trincomalee', 'Batticaloa', 'Arugam Bay', 
  'Mirissa', 'Unawatuna', 'Hikkaduwa', 'Bentota', 'Kalpitiya',
  'Mannar', 'Vavuniya', 'Kilinochchi', 'Mullaitivu',
  'Bandaranaike International Airport (CMB)', 'Mattala Airport (HRI)'
];

const vehiclePricing = {
  sedan: { base: 3500, perKm: 55 },
  miniCar: { base: 3000, perKm: 50 },
  vanFlatRoof: { base: 6500, perKm: 85 },
  vanHighRoof: { base: 7500, perKm: 95 },
  suv: { base: 8500, perKm: 110 },
  van: { base: 6500, perKm: 85 },
};

const airportFixedPrices = {
  sedan: { 'Colombo': 6500, 'Negombo': 4500, 'Kandy': 15500, 'Galle': 16500, 'Ella': 22000, 'Sigiriya': 17500 },
  miniCar: { 'Colombo': 6000, 'Negombo': 4000, 'Kandy': 14500, 'Galle': 15500, 'Ella': 21000, 'Sigiriya': 16500 },
  vanFlatRoof: { 'Colombo': 10000, 'Negombo': 7000, 'Kandy': 24000, 'Galle': 25000, 'Ella': 32000, 'Sigiriya': 28000 },
  vanHighRoof: { 'Colombo': 12000, 'Negombo': 8500, 'Kandy': 27000, 'Galle': 28000, 'Ella': 36000, 'Sigiriya': 32000 },
  suv: { 'Colombo': 12000, 'Negombo': 8500, 'Kandy': 28000, 'Galle': 30000, 'Ella': 38000, 'Sigiriya': 33000 },
  van: { 'Colombo': 10000, 'Negombo': 7000, 'Kandy': 24000, 'Galle': 25000, 'Ella': 32000, 'Sigiriya': 28000 },
};

const estimateDistance = (from, to) => {
  const distances = {
    'Colombo-Kandy': 115, 'Colombo-Galle': 119, 'Colombo-Ella': 210, 'Colombo-Sigiriya': 165,
    'Colombo-Nuwara Eliya': 170, 'Colombo-Anuradhapura': 205, 'Colombo-Jaffna': 390,
    'Kandy-Nuwara Eliya': 75, 'Kandy-Sigiriya': 90, 'Kandy-Ella': 155,
    'Galle-Mirissa': 35, 'Galle-Bentota': 60, 'Ella-Sigiriya': 180,
    'Negombo-Colombo': 35, 'Negombo-Kandy': 130, 'Negombo-Sigiriya': 150,
  };
  const key1 = `${from}-${to}`;
  const key2 = `${to}-${from}`;
  return distances[key1] || distances[key2] || 100;
};

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = servicesData.find(s => s.slug === slug);
  const [selectedVehicle, setSelectedVehicle] = useState(vehicleTypes[0]?.id || 'sedan');
  const [pickupCity, setPickupCity] = useState('');
  const [dropoffCity, setDropoffCity] = useState('');

  const estimatedPrice = useMemo(() => {
    const vehicle = vehicleTypes.find(v => v.id === selectedVehicle);
    if (!vehicle || !service) return 0;

    if (service.title.includes('Airport')) {
      return airportFixedPrices[selectedVehicle]?.[pickupCity] || vehicle.basePrice;
    }

    if (service.title.includes('Intercity')) {
      if (pickupCity && dropoffCity && pickupCity !== dropoffCity) {
        const distance = estimateDistance(pickupCity, dropoffCity);
        const pricing = vehiclePricing[selectedVehicle];
        return pricing.base + (distance * pricing.perKm);
      }
      return vehicle.basePrice;
    }

    if (service.title.includes('Day Tour') || service.title.includes('Chauffeur')) {
      return vehicle.basePrice;
    }

    return vehicle.basePrice;
  }, [selectedVehicle, pickupCity, dropoffCity, service]);

  useEffect(() => {
    if (service) {
      let customTitle = `${service.title} Sri Lanka`;
      let customKeywords = 'sri lanka taxi, private driver sri lanka';

      if (slug === 'airport-transfers') {
        customTitle = 'Bandaranaike Airport (CMB) Transfers & Taxi Service Sri Lanka';
        customKeywords = 'sri lanka airport transfer, colombo airport taxi, bandaranaike airport transfer, cmb airport taxi, airport cab sri lanka';
      } else if (slug === 'intercity-transfers') {
        customTitle = 'Intercity Taxi & Private Chauffeur Transfers Sri Lanka';
        customKeywords = 'intercity taxi sri lanka, colombo to kandy taxi, colombo to galle taxi, colombo to ella taxi, colombo to sigiriya transfer';
      } else if (slug === 'day-tours') {
        customTitle = 'Private Day Tours & Sightseeing Excursions Sri Lanka';
        customKeywords = 'day tours sri lanka, sigiriya day trip, galle fort tour, kandy day tour, sri lanka day excursions with driver';
      } else if (slug === 'chauffeur-hire') {
        customTitle = 'Private Chauffeur & Car Hire with Driver Sri Lanka';
        customKeywords = 'chauffeur hire sri lanka, private driver sri lanka, hire car and driver sri lanka, tourist driver sri lanka';
      }

      applyMetaTags({
        title: customTitle,
        description: service.summary,
        keywords: customKeywords,
        url: `/services/${slug}`,
      });
      
      if (slug === 'airport-transfers') {
        const transferSchema = buildAirportTransferSchema(
          popularAirportRoutesData.map(r => ({
            destination: r.destination,
            duration: r.duration,
            distance: r.distance,
            priceLkr: r.priceSedan,
          }))
        );
        injectJsonLd(transferSchema);
      } else if (slug === 'day-tours') {
        const schema = buildTourSchema({
          ...service,
          basePrice: vehicleTypes[0]?.basePrice,
        });
        injectJsonLd(schema);
      } else {
        const productSchema = buildProductSchema({
          ...service,
          basePrice: vehicleTypes[0]?.basePrice,
        });
        injectJsonLd(productSchema);
      }
      
      if (service.faq) {
        injectJsonLd(buildFAQSchema(service.faq));
      }
    }
  }, [service, slug]);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-brand-900 mb-2">Service Not Found</h1>
          <p className="text-slate-600 mb-4">The service you're looking for doesn't exist.</p>
          <Button asChild variant="primary">
            <Link to="/services">Browse All Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  const getCategory = () => {
    if (service.title.includes('Airport')) return { label: 'Transfers', icon: Plane, color: 'bg-gold-50 text-gold-700 border-gold-200' };
    if (service.title.includes('Intercity') || service.title.includes('City')) return { label: 'Transfers', icon: MapPinIcon, color: 'bg-gold-50 text-gold-700 border-gold-200' };
    if (service.title.includes('Day') || service.title.includes('Tour')) return { label: 'Tours & Experiences', icon: Sunrise, color: 'bg-gold-50 text-gold-700 border-gold-200' };
    return { label: 'Vehicle Hire', icon: UserCheck, color: 'bg-gold-50 text-gold-700 border-gold-200' };
  };

  const category = getCategory();
  const CategoryIcon = category.icon;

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
      <main id="main-content" className="bg-brand-50/50">
      <section className="relative overflow-hidden border-b-4 border-gold-400 bg-brand-950 text-white" aria-labelledby="service-title">
        <div className="relative h-60 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[55%]">
          <img src={service.images[0]} alt="" fetchPriority="high" className="size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-brand-950 via-transparent lg:bg-linear-to-r lg:from-brand-950 lg:via-brand-950/10 lg:to-transparent" />
        </div>
        <Container className="relative -mt-8 pb-10 lg:mt-0 lg:py-16">
          <div className="lg:w-1/2 lg:pr-8">
            <nav className="mb-7 flex flex-wrap gap-2 text-sm text-brand-100" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-gold-300">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/services" className="hover:text-gold-300">Services</Link>
              <span aria-hidden="true">/</span>
              <span className="text-gold-300" aria-current="page">{service.title}</span>
            </nav>
            <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gold-300">
              <CategoryIcon className="size-5" aria-hidden="true" />
              {slug === 'airport-transfers' ? 'Colombo Airport · CMB' : category.label}
            </div>
            <h1 id="service-title" className="mt-3 font-display text-4xl font-bold tracking-tight text-gold-400 sm:text-5xl xl:text-6xl">
              {slug === 'chauffeur-hire' ? 'Hire a Private Driver in Sri Lanka' : service.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-50">{service.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3 font-bold">
              <Link to="/book-now" className="rounded-xl bg-gold-400 px-6 py-3 text-brand-950 hover:bg-gold-300">Book Now</Link>
              <a href="#pricing" className="rounded-xl border border-gold-400/60 px-5 py-3 text-white hover:bg-white/10">Vehicles &amp; Pricing</a>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 lg:py-14" aria-label="Service details">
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
                <h2 className="mb-4 font-display text-3xl font-bold text-brand-900">
                  {slug === 'airport-transfers' ? 'Meeting your driver' : 'What to expect'}
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mb-6">
                  {service.overview}
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-6 p-6 bg-brand-900 rounded-2xl shadow-lg">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 p-2 bg-gold-400 rounded-lg">
                      <Clock className="h-5 w-5 text-brand-950" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Available</h4>
                      <p className="text-sm text-brand-100">24/7, 365 days a year</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 p-2 bg-gold-400 rounded-lg">
                      <Users className="h-5 w-5 text-brand-950" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Cancellation</h4>
                      <p className="text-sm text-brand-100">Free up to 24 hours before</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 p-2 bg-gold-400 rounded-lg">
                      <MapPinIcon className="h-5 w-5 text-brand-950" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Coverage</h4>
                      <p className="text-sm text-brand-100">Island-wide service</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 p-2 bg-gold-400 rounded-lg">
                      <Shield className="h-5 w-5 text-brand-950" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Payment</h4>
                      <p className="text-sm text-brand-100">Cash, Card, Online</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-white rounded-xl border border-brand-100 hover:border-gold-400 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                    >
                      <div className="flex-shrink-0 p-2 bg-gold-50 rounded-lg">
                        <Check className="h-5 w-5 text-gold-600" aria-hidden="true" />
                      </div>
                      <p className="text-slate-700">{feature}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {slug === 'chauffeur-hire' && (
                <section className="space-y-4" aria-labelledby="driver-planning-heading">
                  <h2 id="driver-planning-heading" className="text-2xl font-display font-semibold text-brand-900">Plan your journey with a private driver</h2>
                  <p className="text-slate-700">A driver can help with a day of sightseeing or a multi-day journey. For a quote, share your travel dates, pickup and drop-off points, destinations, passenger count and luggage needs. Ask us to confirm vehicle availability and the costs included for your itinerary, including fuel, tolls, waiting time, driver accommodation and entrance fees.</p>
                  <p className="text-slate-700">Explore our <Link className="text-brand-700 underline" to="/travel-packages/sri-lanka-round-tour-5-days">5-day itinerary</Link>, <Link className="text-brand-700 underline" to="/travel-packages/sri-lanka-round-tour-7-days">7-day itinerary</Link> or <Link className="text-brand-700 underline" to="/travel-packages/sri-lanka-round-tour-10-days">10-day itinerary</Link>, then <Link className="text-brand-700 underline" to="/book-now">request a personalised quote</Link>.</p>
                </section>
              )}

              {service.faq && service.faq.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {service.faq.map((faq, index) => (
                      <motion.div
                        key={index}
                        className="bg-white rounded-xl border border-brand-100 overflow-hidden"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                      >
                        <details className="group open:bg-gold-50">
                          <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                            <h3 className="font-medium text-brand-900 pr-8">{faq.q}</h3>
                            <svg className="h-5 w-5 text-slate-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </summary>
                          <div className="px-5 pb-5 text-slate-600 leading-relaxed">
                            {faq.a}
                          </div>
                        </details>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              <motion.div
                id="pricing" className="scroll-mt-28"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h2 className="text-2xl font-display font-semibold text-brand-900 mb-6">Vehicle Options & Pricing</h2>
                
                <div className="mb-6 p-6 bg-white rounded-2xl border border-brand-100">
                  <h3 className="text-lg font-semibold text-brand-900 mb-4 flex items-center gap-2">
                    <Car className="h-5 w-5 text-gold-600" aria-hidden="true" />
                    Select Vehicle Type
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {vehicleTypes.map((vehicle) => (
                      <button
                        key={vehicle.id}
                        aria-pressed={selectedVehicle === vehicle.id}
                        onClick={() => setSelectedVehicle(vehicle.id)}
                        className={`relative p-4 rounded-xl border-2 text-center transition-all duration-300 ${
                          selectedVehicle === vehicle.id
                            ? 'border-gold-500 bg-gold-50 shadow-md'
                            : 'border-brand-200 hover:border-brand-300 hover:bg-brand-50'
                        }`}
                      >
                        <div className="p-3 bg-white rounded-lg w-12 h-12 mx-auto mb-3 flex items-center justify-center shadow-sm">
                          {(() => {
                            const icons = { Car, CarFront: Car, Bus, Truck };
                            const Icon = icons[vehicle.icon] || Car;
                            return <Icon className="h-7 w-7 text-gold-600" aria-hidden="true" />;
                          })()}
                        </div>
                        <h4 className="font-semibold text-brand-900 mb-1">{vehicle.name}</h4>
                        <p className="text-xs text-slate-500 mb-1">{vehicle.capacity}</p>
                        <p className="text-xs text-slate-400 mb-2">{vehicle.luggage}</p>
                        <p className="text-gold-600 font-semibold">
                          {service.title.includes('Airport') || service.title.includes('Intercity')
                            ? formatCurrency(vehiclePricing[vehicle.id]?.base || vehicle.basePrice) + '+'
                            : formatCurrency(vehicle.basePrice) + '/day'}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {(service.title.includes('Airport') || service.title.includes('Intercity')) && (
                  <div className="mb-6 p-6 bg-white rounded-2xl border border-brand-100">
                    <h3 className="text-lg font-semibold text-brand-900 mb-4 flex items-center gap-2">
                      {service.title.includes('Airport') ? (
                        <>
                          <Plane className="h-5 w-5 text-gold-600" aria-hidden="true" />
                          Airport Transfer Pricing
                        </>
                      ) : (
                        <>
                          <MapPinIcon className="h-5 w-5 text-gold-600" aria-hidden="true" />
                          Intercity Transfer - Select Cities
                        </>
                      )}
                    </h3>

                    {service.title.includes('Airport') ? (
                      <div className="space-y-4">
                        <Select
                          label="Pickup / Drop-off Location"
                          placeholder="Select destination"
                          options={Object.keys(airportFixedPrices[selectedVehicle] || {}).map(city => ({ value: city, label: city }))}
                          value={pickupCity}
                          onChange={(e) => setPickupCity(e.target.value)}
                          className="max-w-xs"
                        />
                        <div className="bg-gold-50 border border-gold-200 rounded-xl p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-slate-600">Estimated Price ({vehicleTypes.find(v => v.id === selectedVehicle)?.name || 'Selected Vehicle'})</p>
                              <p className="text-2xl font-bold text-gold-600">{formatPriceWithUSD(estimatedPrice)}</p>
                            </div>
                            <div className="text-right text-sm text-slate-600">
                              <p>All inclusive</p>
                              <p className="text-gold-600 font-medium">No hidden fees</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        <Select
                          label="From"
                          placeholder="Select pickup city"
                          options={majorCities.map(city => ({ value: city, label: city }))}
                          value={pickupCity}
                          onChange={(e) => setPickupCity(e.target.value)}
                        />
                        <Select
                          label="To"
                          placeholder="Select drop-off city"
                          options={majorCities.map(city => ({ value: city, label: city }))}
                          value={dropoffCity}
                          onChange={(e) => setDropoffCity(e.target.value)}
                        />
                        <div className="md:col-span-2 bg-gold-50 border border-gold-200 rounded-xl p-4">
                          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                              <p className="text-sm text-slate-600">Estimated Price ({vehicleTypes.find(v => v.id === selectedVehicle)?.name || 'Selected Vehicle'})</p>
                              <p className="text-2xl font-bold text-gold-600">{formatPriceWithUSD(estimatedPrice)}</p>
                            </div>
                            <div className="text-center md:text-right">
                              <p className="text-sm text-slate-600">~{pickupCity && dropoffCity && pickupCity !== dropoffCity ? estimateDistance(pickupCity, dropoffCity) : '—'} km</p>
                              <p className="text-gold-600 font-medium">All inclusive · Tolls included</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(service.title.includes('Day Tour') || service.title.includes('Chauffeur')) && (
                  <div className="mb-6 p-6 bg-white rounded-2xl border border-brand-100">
                    <h3 className="text-lg font-semibold text-brand-900 mb-4 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-gold-600" aria-hidden="true" />
                      Duration Options
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        { label: 'Half Day (6 hrs)', hours: 6, multiplier: 0.7 },
                        { label: 'Full Day (10 hrs)', hours: 10, multiplier: 1.0 },
                        { label: 'Extended Day (14 hrs)', hours: 14, multiplier: 1.3 },
                      ].map((option) => (
                        <div key={option.label} className="p-4 rounded-xl border border-brand-200 bg-white text-center">
                          <p className="font-semibold text-brand-900">{option.label}</p>
                          <p className="text-2xl font-bold text-gold-600 mt-1">
                            {formatPriceWithUSD(Math.round(vehicleTypes.find(v => v.id === selectedVehicle)?.basePrice * option.multiplier || 0))}
                          </p>
                          <p className="text-sm text-slate-500 mt-1">All inclusive</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-6 bg-gradient-to-r from-brand-100 to-brand-50 rounded-2xl border border-brand-200">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                      <p className="text-sm text-slate-600">Total Estimated Price</p>
                      <p className="text-3xl font-bold text-gold-600">{formatPriceWithUSD(estimatedPrice)}</p>
                      <p className="text-xs text-slate-500 mt-1">Includes fuel, tolls, driver, taxes</p>
                    </div>
                    <Button
                      variant="primary"
                      size="xl"
                      leftIcon={<Car className="h-5 w-5" />}
                      onClick={handleBookNow}
                      className="min-h-[56px] min-w-[200px] shadow-lg shadow-brand-100"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="sticky top-24 space-y-6">
                <aside className="rounded-3xl border-t-4 border-gold-400 bg-linear-to-br from-brand-800 to-brand-950 p-6 shadow-xl">
                  <h3 className="text-xl font-display font-semibold text-white mb-6">Book This Service</h3>
                  <div className="space-y-4">
                    <Button
                      variant="gold"
                      fullWidth
                      size="lg"
                      leftIcon={<Car className="h-5 w-5" />}
                      onClick={handleBookNow}
                      className="min-h-[52px]"
                    >
                      Book Now
                    </Button>
                    <Button
                      variant="whatsapp"
                      fullWidth
                      size="lg"
                      leftIcon={<MessageSquare className="h-5 w-5" />}
                      asChild
                    >
                      <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Hello! I'm interested in booking ${service.title}.`)}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full h-full">
                        Book via WhatsApp
                      </a>
                    </Button>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-white/40 text-white rounded-lg font-medium hover:border-gold-400 hover:text-gold-300 transition-colors min-h-[52px]"
                    >
                      <Phone className="h-5 w-5" aria-hidden="true" />
                      Call Us
                    </a>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4">
                    <span className="text-sm font-semibold text-gold-300">Follow Aviora Ceylon</span>
                    <SocialLinks compact />
                  </div>
                </aside>

                <Card hover={false}>
                  <h3 className="text-lg font-semibold text-brand-900 mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3" role="list">
                    {[
                      { icon: Shield, text: 'Private Transfers', color: 'text-gold-600' },
                      { icon: Clock, text: '24/7 Support', color: 'text-gold-600' },
                      { icon: Star, text: 'Professional Drivers', color: 'text-gold-600' },
                      { icon: Users, text: 'Transparent Pricing', color: 'text-gold-600' },
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <item.icon className={`h-5 w-5 ${item.color} flex-shrink-0`} aria-hidden="true" />
                        <span className="text-slate-700">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card hover={false} className="border-gold-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-brand-400 rounded-lg">
                      <MessageSquare className="h-5 w-5 text-brand-950" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-900">Instant Support</p>
                      <p className="text-sm text-slate-600">Chat on WhatsApp</p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-400 text-brand-950 rounded-lg font-medium hover:bg-brand-300 transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Start Chat
                  </a>
                </Card>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default ServiceDetailPage;
