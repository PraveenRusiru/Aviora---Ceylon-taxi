import airportImage from '../assets/Aviora Ceylon Taxi airport pickup-1.png';
import chauffeurImage from '../assets/Luxury Colombo Chauffeur Service-2.png';
import dayTourImage from '../assets/Sigiriya day tour adventure-3.png';
import intercityImage from '../assets/Scenic intercity transfers through Sri Lanka-4.png';

export const servicesData = [
  {
    title: 'Airport Transfers',
    slug: 'airport-transfers',
    icon: 'Plane',
    summary: "Meet your driver at Colombo Airport (CMB) for a private transfer to your hotel, or arrange a pickup for your flight home.",
    overview: "Send us your flight number, arrival time and drop-off address. We track the flight and meet you in the arrivals hall at Bandaranaike International Airport with a name board. Let us know how many bags you have so we can suggest a vehicle. We also arrange transfers at other Sri Lankan airports.",
    features: [
      '24/7 flight tracking & delay monitoring',
      'Free 60-minute waiting time after landing',
      'Meet & greet with name board',
      'Luggage assistance included',
      'Child seats available on request',
      'Fixed transparent pricing — no surge',
      'Multiple vehicle options (Sedan, Van, SUV)',
      'Corporate accounts & invoicing available',
    ],
    images: [airportImage],
    faq: [
      {
        q: 'What happens if my flight is delayed?',
        a: 'We track your flight in real-time. Your driver will adjust the pickup time automatically — no extra charges for delays.',
      },
      {
        q: 'Is there a waiting charge?',
        a: 'We offer 60 minutes of free waiting time after your flight lands. After that, a nominal fee applies.',
      },
      {
        q: 'Can I book a return transfer?',
        a: 'Yes, you can book round-trip transfers at a discounted rate. Just let us know your return flight details.',
      },
    ],
  },
  {
    title: 'Intercity Transfers',
    slug: 'intercity-transfers',
    icon: 'MapPin',
    summary: "Book a private intercity transfer in Sri Lanka, from a coastal drive to Galle to a hill country trip between Kandy and Ella.",
    overview: "Tell us where to pick you up and when you need to arrive. If you’d like to break the journey for lunch, photos or sightseeing, we can plan those stops into your route and quote the trip before you leave.",
    features: [
      'Door-to-door service from any address',
      'Experienced drivers with local knowledge',
      'Flexible pickup times — you choose',
      'Optional scenic stops & photo breaks',
      'WiFi & charging ports in all vehicles',
      'Transparent per-journey pricing',
      'Available 24/7, 365 days a year',
      'Multi-city itineraries supported',
    ],
    images: [intercityImage],
    faq: [
      {
        q: 'Can I stop for meals or sightseeing?',
        a: 'Absolutely! You can add stops to your journey. Just let us know when booking or inform your driver.',
      },
      {
        q: 'Is the price per person or per vehicle?',
        a: 'Per vehicle — the price covers the entire vehicle regardless of passenger count (up to capacity).',
      },
      {
        q: 'Do you cover remote areas?',
        a: 'Yes, we serve all accessible locations across Sri Lanka. Remote areas may have a small surcharge.',
      },
    ],
  },
  {
    title: 'Day Tours',
    slug: 'day-tours',
    icon: 'Sunrise',
    summary: "Choose a half-day or full-day Sri Lanka tour with a private driver, from a walk in Galle Fort to a climb up Sigiriya.",
    overview: "Start with the place you most want to see and your hotel location. We can suggest nearby stops that fit the time you have, such as Dambulla Cave Temple on a Sigiriya trip. Ask us about entrance tickets or a lunch stop when you book.",
    features: [
      'Private vehicle & driver-guide',
      'Hotel pickup & drop-off included',
      'Customizable itinerary & pace',
      'Entrance tickets can be pre-arranged',
      'Local lunch recommendations',
      'Photography stops at scenic viewpoints',
      'Half-day (6hr) & full-day (10hr) options',
      'Multilingual guides available',
    ],
    images: [dayTourImage],
    faq: [
      {
        q: 'Are entrance fees included?',
        a: 'Entrance fees are not included by default but can be pre-arranged and added to your invoice.',
      },
      {
        q: 'Can I customize the itinerary?',
        a: 'Yes, all our day tours are fully customizable. Tell us your interests and we\'ll tailor the route.',
      },
      {
        q: 'What time do tours start?',
        a: 'Typically 7:00–8:00 AM for full-day tours, but we can adjust to your preference.',
      },
    ],
  },
  {
    title: 'Chauffeur Hire',
    slug: 'chauffeur-hire',
    icon: 'UserCheck',
    summary: "Hire an English-speaking private driver in Sri Lanka for a day of meetings, a wedding or a multi-day holiday.",
    overview: "Share your dates, group size and first pickup location. We’ll help you choose a car, van or SUV and agree on a daily schedule. For longer trips, ask about weekly or monthly chauffeur hire and what the rate covers.",
    features: [
      'Professional English-speaking chauffeurs',
      'Daily, weekly & monthly rates available',
      'Fuel, insurance & driver allowance included',
      'Vehicle choice: Sedan, SUV, Van, Luxury',
      '24/7 support during hire period',
      'Flexible itinerary — you\'re in control',
      'Airport standby & hotel transfers included',
      'Corporate billing & long-term contracts',
    ],
    images: [chauffeurImage],
    faq: [
      {
        q: 'What\'s included in the daily rate?',
        a: 'Vehicle, driver, fuel, insurance, driver meals/accommodation, and 100km daily mileage.',
      },
      {
        q: 'Is there a mileage limit?',
        a: 'Standard hire includes 100km/day. Additional km charged at a nominal per-km rate.',
      },
      {
        q: 'Can I hire for just a few hours?',
        a: 'Minimum hire is 4 hours (half-day). Full day is 10 hours. Overtime charges apply beyond that.',
      },
    ],
  },
];

export const serviceCategories = [
  { value: 'all', label: 'All Services' },
  { value: 'transfers', label: 'Transfers' },
  { value: 'tours', label: 'Tours & Experiences' },
  { value: 'hire', label: 'Vehicle Hire' },
];