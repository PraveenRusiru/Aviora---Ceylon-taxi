import { siteConfig } from './siteConfig';
import { packagesData } from './packagesData';
import { servicesData } from './servicesData';
import { thingsToDoData } from './thingsToDoData';

// The public route inventory drives both static HTML and the sitemap.
export const publicPages = [
  { url: '/', title: siteConfig.seo.defaultTitle, description: 'Book Sri Lanka airport transfers, private drivers and custom tours with Aviora Ceylon. Plan your route and request a personalised travel quote.' },
  { url: '/safari-tours', title: 'Sri Lanka Safari Tours', description: 'Explore Yala, Wilpattu and Udawalawe with private safari jeeps and hotel transfers in Sri Lanka.' },
  { url: '/services', title: 'Private Driver & Taxi Services in Sri Lanka', description: 'Explore airport transfers, intercity journeys, day tours and private chauffeur hire across Sri Lanka.' },
  { url: '/travel-packages', title: 'Sri Lanka Private Tour Packages', description: 'Browse Sri Lanka round tours, cultural journeys, hill country trips and coastal itineraries with a private driver.' },
  { url: '/things-to-do', title: 'Things to Do in Sri Lanka', description: 'Discover Sri Lanka attractions, wildlife safaris, cultural sites and day trips with private transfers.' },
  { url: '/about', title: 'About Aviora Ceylon', description: 'Meet Aviora Ceylon and learn about our private driver, airport transfer and tour services across Sri Lanka.' },
  { url: '/contact', title: 'Contact Aviora Ceylon', description: 'Contact Aviora Ceylon to discuss your Sri Lanka itinerary, private transfers or a personalised travel quote.' },
  { url: '/book-now', title: 'Book a Sri Lanka Transfer or Private Driver', description: 'Request your Sri Lanka airport transfer or private driver. Share your route, travel date and vehicle preference.' },
  ...servicesData.map(item => ({ url: `/services/${item.slug}`, title: item.slug === 'chauffeur-hire' ? 'Private Driver in Sri Lanka' : `${item.title} in Sri Lanka`, description: item.summary, label: item.title, service: item })),
  ...packagesData.map(item => ({ url: `/travel-packages/${item.slug}`, title: item.slug === 'sri-lanka-round-tour-7-days' ? '7-Day Sri Lanka Tour with Private Driver' : item.title, description: `Explore ${item.route.slice(0, 3).join(', ')} on a ${item.durationDays}-day Sri Lanka tour with a private driver. View the itinerary and request a quote.`, label: item.title, image: item.thumbnail, tour: item })),
  ...thingsToDoData.map(item => ({ url: `/things-to-do/${item.slug}`, title: item.title, description: `Plan your visit to ${item.location}. Explore ${item.title.toLowerCase()}, travel details and private transfer options.`, label: item.title, image: item.image, tour: item })),
];
