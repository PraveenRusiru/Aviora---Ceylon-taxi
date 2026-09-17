import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageSquare, ShieldCheck, Phone } from 'lucide-react';
import { Container, Button } from '../../components/ui';
import { siteConfig } from '../../data/siteConfig';

export const touristFaqs = [
  {
    q: 'How do I meet my private driver at Colombo Airport (CMB)?',
    a: 'After clearing immigration, baggage claim, and customs, walk through into the arrival lobby. Your Ceylon Taxi chauffeur will be waiting right at the exit gate holding a personalized name board with your name. We also send your driver’s name, photo, vehicle details, and WhatsApp number 24 hours before your flight lands.',
    category: 'Airport Arrival',
  },
  {
    q: 'What happens if my international flight to Sri Lanka is delayed?',
    a: 'Never worry about flight delays. We track your flight number in real time. Whether your flight lands 1 hour early or 4 hours late, your driver will adjust their pickup time automatically. We include 60 minutes of free waiting time after your flight touches down, with zero delay penalties.',
    category: 'Flight Tracking',
  },
  {
    q: 'Are expressway tolls, fuel, and parking fees included in the price?',
    a: 'Yes, 100% all-inclusive. All rates on Ceylon Taxi include expressway and highway toll tickets (Katunayake Expressway, Central Expressway, Southern Expressway), fuel, airport parking fees, and driver allowances. The price you see is the exact price you pay—no hidden fees or unexpected extras.',
    category: 'Transparent Pricing',
  },
  {
    q: 'Can we hire a private driver for our entire multi-day Sri Lanka vacation?',
    a: 'Yes! Having a dedicated private chauffeur-guide for 3 to 14+ days is the most popular, relaxing way to see Sri Lanka. Your private driver stays with you throughout your journey, handling mountain road navigation, luggage, and recommending authentic local spots. All driver meals and accommodation are arranged and covered by us.',
    category: 'Chauffeur Tours',
  },
  {
    q: 'What payment methods and currencies do you accept?',
    a: 'We accept payments in US Dollars (USD), Euros (EUR), British Pounds (GBP), Australian Dollars (AUD), and Sri Lankan Rupees (LKR). You can pay via secure online card payment (Visa, Mastercard) before your journey, or pay in cash (foreign currency or LKR) directly to your driver upon arrival.',
    category: 'Payment',
  },
  {
    q: 'Do your drivers speak fluent English and have official licenses?',
    a: 'Yes. Every driver in our fleet is licensed by the Sri Lanka Tourism Development Authority (SLTDA), police background-checked, and speaks fluent English. Many can also assist in French, German, or Russian on request. They have extensive experience driving international tourists safely across the hill country and cultural heritage sites.',
    category: 'Safety & Drivers',
  },
  {
    q: 'Are baby and child car seats provided for traveling families?',
    a: 'Yes! We provide clean, certified infant and child booster car seats upon request. When booking online or chatting on WhatsApp, just let us know your child’s age and weight, and we will have the appropriate seat properly installed before your pickup.',
    category: 'Family Travel',
  },
  {
    q: 'Why should I pre-book a private driver instead of taking a street taxi or PickMe/Uber at CMB?',
    a: 'After a long flight, finding a reliable ride at the airport can be exhausting. On-demand app drivers often cancel long-distance trips to Kandy, Galle, or Sigiriya, or demand higher cash rates outside the app. Pre-booking with Ceylon Taxi ensures a guaranteed modern AC vehicle with sufficient luggage space, an English-speaking vetted driver waiting at the terminal, and fixed upfront pricing with no surge rates.',
    category: 'Booking Advice',
  },
];

const TouristFAQSection = ({ className = '' }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`py-16 lg:py-24 bg-white ${className}`} aria-labelledby="tourist-faq-heading">
      <Container>
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-sm font-semibold mb-4">
              <HelpCircle className="h-4 w-4 text-gold-600" aria-hidden="true" />
              International Traveler Help Center
            </div>
            <h2 id="tourist-faq-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-900 leading-tight mb-4">
              Frequently Asked Questions by Foreign Visitors
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Everything you need to know about airport arrivals, private drivers, payment options, and traveling safely across Sri Lanka.
            </p>
          </motion.div>

          <div className="space-y-4">
            {touristFaqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-brand-300 bg-brand-50/40 shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggleIndex(index)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-center gap-3 pr-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 shrink-0 hidden sm:inline-block">
                        {faq.category}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-brand-900">
                        {faq.q}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-brand-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 leading-relaxed border-t border-brand-100/60 text-sm sm:text-base">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="mt-12 p-6 sm:p-8 bg-linear-to-r from-brand-900 to-brand-800 rounded-3xl text-white flex flex-col sm:flex-row items-center justify-between gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
                <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                Have a specific question about your itinerary?
              </h3>
              <p className="text-sm text-slate-300">
                Our 24/7 travel desk responds within 5 minutes on WhatsApp.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl text-sm transition-colors w-full sm:w-auto"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl text-sm transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default TouristFAQSection;

