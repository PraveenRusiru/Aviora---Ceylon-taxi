export const siteConfig = {
  company: {
    name: "Aviora Ceylon",
    legalName: "Aviora Travels (Pvt) Ltd",
    tagline: "Trusted Private Drivers & Airport Transfers Across Sri Lanka",
    description:
      "English-speaking private chauffeurs & fixed-rate airport transfers across Sri Lanka. Colombo Airport (CMB) meet & greet, day tours, hill country transfers, and multi-day travel with transparent pricing.",
  },
  contact: {
    phone: "+94 78 828 7338",
    whatsapp: "94788287338",
    email: "avioraceylon@gmail.com",
    address: {
      line1: "Unawatuna",
      line2: "Galle",
      country: "Sri Lanka",
    },
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61596879585693&mibextid=wwXIfr",
    instagram: "https://www.instagram.com/avioraceylontours?lqvp=dXIxa2MwcWR1dmM5",
    twitter: "",
    youtube: "",
  },
  googleForm: {
    endpoint:
      "https://docs.google.com/forms/d/e/1FAIpQLSfXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/formResponse",
    fields: {
      pickupLocation: "entry.123456789",
      dropoffLocation: "entry.987654321",
      waypoint: "entry.112233445",
      pickupDate: "entry.556677889",
      pickupTime: "entry.998877665",
      adults: "entry.334455667",
      children: "entry.778899001",
      whatsappNumber: "entry.223344556",
      email: "entry.667788990",
      vehicleType: "entry.889900112",
      specialRequests: "entry.445566778",
    },
  },
  whatsapp: {
    defaultMessage:
      "Hello Aviora Ceylon! I am planning a trip to Sri Lanka and would like to check prices and availability.",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Safari Tours", href: "/safari-tours" },
    { label: "Services", href: "/services" },
    { label: "Things To Do", href: "/things-to-do" },
    { label: "Travel Packages", href: "/travel-packages" },
    { label: "About Us", href: "/about" },
  ],
  footer: {
    quickLinks: [
      { label: "Book Now", href: "/book-now" },
      { label: "About Us", href: "/about" },
      { label: "Safari Tours", href: "/safari-tours" },
      { label: "Airport Transfers", href: "/services/airport-transfers" },
      { label: "Intercity Transfers", href: "/services/intercity-transfers" },
      { label: "Chauffeur Hire", href: "/services/chauffeur-hire" },
      { label: "Day Tours", href: "/services/day-tours" },
      { label: "Travel Packages", href: "/travel-packages" },
      { label: "Things To Do", href: "/things-to-do" },
    ],
    supportLinks: [
      { label: "Contact Us", href: "/contact" },
      { label: "Request a Quote", href: "/book-now" },
      { label: "About Aviora Ceylon", href: "/about" },
    ],
  },
  seo: {
    defaultTitle:
      "Sri Lanka Private Tours, Drivers & Airport Transfers | Aviora Ceylon",
    defaultDescription:
      "Explore Sri Lanka with a private driver. Request a personalised quote for airport transfers, day trips and multi-day tours.",
    keywords:
      "sri lanka airport transfer, colombo airport taxi, private driver sri lanka, chauffeur hire sri lanka, cmb airport taxi to kandy, sri lanka tourist taxi, colombo to sigiriya taxi, english speaking driver sri lanka, hire car and driver sri lanka, colombo to ella taxi, colombo to galle taxi",
    ogImage: "/images/og-default.jpg",
    twitterHandle: "@avioraceylon",
  },
  business: {
    type: "TaxiService",
    additionalType: "https://schema.org/TravelAgency",
    name: "Aviora Ceylon",
    alternateName: "Aviora Travels",
    url: "https://avioraceylon.com",
    telephone: "+94-78-828-7338",
    email: "avioraceylon@gmail.com",
    address: {
      streetAddress: "B 27, Diwlana, Padinnoruwa, Wanchawala",
      addressLocality: "Galle",
      addressRegion: "Southern Province",
      addressCountry: "LK",
    },
    geo: {
      latitude: 6.9271,
      longitude: 79.8612,
    },
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "$$",
    currenciesAccepted: 'USD, EUR, GBP',
    paymentAccepted:
      "Cash, Credit Card, Debit Card, Online Payment, Bank Transfer",
    languagesSpoken: [
      "English",
      "French",
      "German",
      "Russian",
      "Sinhala",
      "Tamil",
    ],
    areaServed: "Sri Lanka",
  },
};

export const vehicleTypes = [
  {
    id: 'sedan',
    name: 'Sedan',
    icon: 'Car',
    capacity: '3 Passengers',
    luggage: '2 Large + 1 Small',
    description: 'Comfortable for city rides & airport transfers',
    basePrice: 3500,
    features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottle'],
  },
  {
    id: 'miniCar',
    name: 'Mini Car',
    icon: 'CarFront',
    capacity: '4 Passengers',
    luggage: '2 Medium + 2 Small',
    description: 'Economical choice for small groups',
    basePrice: 3000,
    features: ['AC', 'Phone Charger', 'Water Bottle'],
  },
  {
    id: 'van',
    name: 'Van',
    icon: 'Bus',
    capacity: '8 Passengers',
    luggage: '6 Large + 4 Small',
    description: 'Spacious for family & group travel',
    basePrice: 6500,
    features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottle', 'Reclining Seats'],
  },
  {
    id: 'suv',
    name: 'SUV',
    icon: 'Truck',
    capacity: '6 Passengers',
    luggage: '4 Large + 2 Small',
    description: 'Premium comfort for long journeys',
    basePrice: 8500,
    features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottle', 'Leather Seats', 'Panoramic Roof'],
  },
];