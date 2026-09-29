import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane, Clock, MapPin, Shield, Check, MessageSquare, ArrowRight, Car, Users, Luggage, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, Button, Badge } from '../../components/ui';
import { siteConfig, vehicleTypes } from '../../data/siteConfig';
import { formatCurrency, formatPriceWithUSD } from '../../utils';

export const popularAirportRoutesData = [
  {
    destination: 'Negombo Beach',
    region: 'West Coast',
    distance: '15 km',
    duration: '20 mins',
    via: 'Direct Coastal Road',
    priceSedan: 4500,
    priceVan: 7000,
    priceSuv: 8500,
    popularFor: 'First night stay, beach hotels, seafood restaurants',
    badge: 'Shortest Drive',
  },
  {
    destination: 'Colombo City Center',
    region: 'Capital City',
    distance: '35 km',
    duration: '35 mins',
    via: 'Katunayake Expressway (E03)',
    priceSedan: 6500,
    priceVan: 10000,
    priceSuv: 12000,
    popularFor: 'Galle Face, Fort business hub, shopping & heritage hotels',
    badge: 'Expressway Route',
  },
  {
    destination: 'Kandy (Cultural Capital)',
    region: 'Central Province',
    distance: '115 km',
    duration: '2.5 – 3 hrs',
    via: 'Central Expressway (E04) & A1',
    priceSedan: 15500,
    priceVan: 24000,
    priceSuv: 28000,
    popularFor: 'Temple of the Sacred Tooth, botanical gardens & tea hills',
    badge: 'Most Popular Tour',
  },
  {
    destination: 'Sigiriya & Dambulla',
    region: 'Cultural Triangle',
    distance: '150 km',
    duration: '3.5 hrs',
    via: 'A6 Highway (Scenic)',
    priceSedan: 17500,
    priceVan: 28000,
    priceSuv: 33000,
    popularFor: 'Lion Rock Fortress, cave temples, Minneriya elephant safari',
    badge: 'UNESCO Heritage',
  },
  {
    destination: 'Galle Fort & Unawatuna',
    region: 'South Coast',
    distance: '155 km',
    duration: '2 hrs',
    via: 'Southern Expressway (E01)',
    priceSedan: 16500,
    priceVan: 25000,
    priceSuv: 30000,
    popularFor: 'Dutch colonial fort, boutique villas, coral beaches',
    badge: 'Fast Highway Route',
  },
  {
    destination: 'Mirissa & Weligama',
    region: 'South Coast',
    distance: '180 km',
    duration: '2.5 hrs',
    via: 'Southern Expressway (E01)',
    priceSedan: 19500,
    priceVan: 30000,
    priceSuv: 35000,
    popularFor: 'Whale watching, surfing schools, beach nightlife',
    badge: 'Surfing & Beach',
  },
  {
    destination: 'Ella & Nine Arches',
    region: 'Hill Country',
    distance: '210 km',
    duration: '5 hrs',
    via: 'Southern Expressway & Wellawaya scenic pass',
    priceSedan: 22000,
    priceVan: 32000,
    priceSuv: 38000,
    popularFor: 'Nine Arch Bridge, Little Adam’s Peak, hiking & waterfalls',
    badge: 'Scenic Highlands',
  },
  {
    destination: 'Nuwara Eliya (Tea Country)',
    region: 'Highlands',
    distance: '170 km',
    duration: '4.5 hrs',
    via: 'Gampola - Ramboda Falls route',
    priceSedan: 19500,
    priceVan: 29000,
    priceSuv: 34000,
    popularFor: 'Ceylon tea plantations, colonial bungalows, cool weather',
    badge: 'Tea Country',
  },
];

const PopularAirportRoutes = ({ className = '' }) => {
  const [selectedVehicle, setSelectedVehicle] = useState('sedan');

  const getPrice = (route) => {
    if (selectedVehicle === 'miniCar') return route.priceMiniCar || Math.round(route.priceSedan * 0.9);
    if (selectedVehicle === 'vanFlatRoof' || selectedVehicle === 'van') return route.priceVan;
    if (selectedVehicle === 'vanHighRoof') return Math.round((route.priceVan || route.priceSedan * 1.5) * 1.2);
    if (selectedVehicle === 'suv') return route.priceSuv;
    return route.priceSedan;
  };

  const getVehicleLabel = () => {
    if (selectedVehicle === 'miniCar') return 'Mini Car (3 Pax)';
    if (selectedVehicle === 'vanFlatRoof' || selectedVehicle === 'van') return 'Van KDH FLAT ROOF (7 Pax)';
    if (selectedVehicle === 'vanHighRoof') return 'Van KDH high roof (11 Pax)';
    if (selectedVehicle === 'suv') return 'SUV (4 Pax)';
    return 'Sedan (4 Pax)';
  };

  return (
    <section className={`py-16 lg:py-24 bg-slate-50 border-y border-slate-200/80 ${className}`} aria-labelledby="airport-routes-heading">
      <Container>
        <motion.div
          className="text-center max-w-4xl mx-auto mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold mb-4 border border-emerald-200">
            <Plane className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            Bandaranaike International Airport (CMB) Fixed Rates
          </div>
          <h2 id="airport-routes-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 leading-tight mb-4">
            Popular Sri Lanka Airport Transfer Routes
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Arrive stress-free with guaranteed meet & greet at Colombo Airport arrivals. All prices are fixed and include expressway tolls, fuel, parking, and driver allowances.
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-2 p-2 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setSelectedVehicle('sedan')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedVehicle === 'sedan'
                  ? 'bg-brand-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-brand-900'
              }`}
            >
              <Car className="h-4 w-4" aria-hidden="true" />
              <span>Sedan (4 Pax)</span>
            </button>
            <button
              onClick={() => setSelectedVehicle('miniCar')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedVehicle === 'miniCar'
                  ? 'bg-brand-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-brand-900'
              }`}
            >
              <Car className="h-4 w-4" aria-hidden="true" />
              <span>Mini Car (3 Pax)</span>
            </button>
            <button
              onClick={() => setSelectedVehicle('vanFlatRoof')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedVehicle === 'vanFlatRoof' || selectedVehicle === 'van'
                  ? 'bg-brand-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-brand-900'
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Van KDH FLAT ROOF (7 Pax)</span>
            </button>
            <button
              onClick={() => setSelectedVehicle('vanHighRoof')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedVehicle === 'vanHighRoof'
                  ? 'bg-brand-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-brand-900'
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Van KDH high roof (11 Pax)</span>
            </button>
            <button
              onClick={() => setSelectedVehicle('suv')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedVehicle === 'suv'
                  ? 'bg-brand-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-brand-900'
              }`}
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
              <span>SUV (4 Pax)</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.08 },
            },
          }}
        >
          {popularAirportRoutesData.map((route) => {
            const price = getPrice(route);
            const whatsappMsg = `Hello Ceylon Taxi! I would like to book an airport transfer from Colombo Airport (CMB) to ${route.destination} for ${getVehicleLabel()}. Please check availability.`;

            return (
              <motion.article
                key={route.destination}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-gold-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold px-2.5 py-1 bg-brand-50 text-brand-700 rounded-full border border-brand-100">
                      {route.region}
                    </span>
                    <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 flex items-center gap-1">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {route.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-brand-900 group-hover:text-gold-600 transition-colors mb-2">
                    CMB ➔ {route.destination}
                  </h3>

                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                    {route.popularFor}
                  </p>

                  <div className="space-y-2 py-3 border-y border-slate-100 mb-4 text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Distance
                      </span>
                      <span className="font-semibold text-slate-800">{route.distance}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Travel Time
                      </span>
                      <span className="font-semibold text-slate-800">{route.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Highway Route</span>
                      <span className="font-medium text-slate-700 truncate max-w-[150px]">{route.via}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="mb-4">
                    <span className="text-xs text-slate-500 block">All-inclusive fixed fare ({getVehicleLabel().split(' ')[0]})</span>
                    <span className="text-2xl font-bold text-brand-900">
                      {formatPriceWithUSD(price)}
                    </span>
                    <span className="text-[11px] text-emerald-600 block font-medium mt-0.5">
                      ✓ Expressway tolls & fuel included
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={`/book-now?pickup=Bandaranaike+International+Airport+(CMB)&dropoff=${encodeURIComponent(route.destination)}&vehicle=${selectedVehicle}`}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-brand-900 hover:bg-brand-800 text-white text-xs font-semibold rounded-lg transition-colors"
                    >
                      <span>Book Online</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg transition-colors"
                      aria-label={`Inquire about transfer to ${route.destination} on WhatsApp`}
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Tourist Guarantees Bar */}
        <motion.div
          className="mt-12 p-6 lg:p-8 bg-white rounded-3xl border border-slate-200 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 shrink-0">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-900">Flight Delay Guarantee</h4>
                <p className="text-xs text-slate-500 mt-1">We track your flight live. No extra charges for delayed landings.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-gold-50 text-gold-700 rounded-xl border border-gold-100 shrink-0">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-900">Arrival Meet & Greet</h4>
                <p className="text-xs text-slate-500 mt-1">Chauffeur waits inside arrivals lobby holding a personalized name sign.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-brand-50 text-brand-700 rounded-xl border border-brand-100 shrink-0">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-900">100% Fixed Transparent Fares</h4>
                <p className="text-xs text-slate-500 mt-1">Expressway tolls, airport parking & taxes included. All prices in USD.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-purple-50 text-purple-700 rounded-xl border border-purple-100 shrink-0">
                <Luggage className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-900">Luggage & Child Seats</h4>
                <p className="text-xs text-slate-500 mt-1">Comfortable space for heavy suitcases & surfboards. Child safety seats on request.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default PopularAirportRoutes;

