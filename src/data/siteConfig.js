export const siteConfig = {
  company: {
    name: "Aviora Ceylon",
    legalName: "Aviora Travels (Pvt) Ltd",
    tagline: "Trusted Private Drivers & Airport Transfers Across Sri Lanka",
    description:
      "Licensed, English-speaking private chauffeurs & fixed-rate airport transfers across Sri Lanka. Colombo Airport (CMB) meet & greet, day tours, hill country transfers, and multi-day travel with transparent pricing.",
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
    facebook: "",
    instagram: "",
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
      "Hello Ceylon Taxi! I am planning a trip to Sri Lanka and would like to check prices and availability.",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Safari Tours", href: "/safari-tours" },
    { label: "Services", href: "/services" },
    { label: "Things To Do", href: "/things-to-do" },
    { label: "Travel Packages", href: "/travel-packages" },
    { label: "About Us", href: "/about" },
    { label: "Book Now", href: "/book-now" },
  ],
  footer: {
    quickLinks: [
      { label: "About Us", href: "/about" },
      { label: "Safari Tours", href: "/safari-tours" },
      { label: "Airport Transfers", href: "/services/airport-transfers" },
      { label: "Intercity Transfers", href: "/services/intercity-transfers" },
      { label: "Chauffeur Hire", href: "/services/chauffeur-hire" },
      { label: "Day Tours", href: "/services/day-tours" },
      { label: "Travel Packages", href: "/travel-packages" },
      { label: "Things To Do", href: "/things-to-do" },
      { label: "Book Taxi", href: "/book-now" },
    ],
    supportLinks: [
      { label: "Help Center", href: "/help" },
      { label: "Cancellation Policy", href: "/cancellation" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
    license: {
      number: "SLTDA/REG/2024/001234",
      authority: "Sri Lanka Tourism Development Authority (SLTDA)",
    },
  },
  seo: {
    defaultTitle:
      "Sri Lanka Airport Transfers & Private Driver Hire | Aviora Ceylon",
    defaultDescription:
      "Book reliable, English-speaking private drivers & fixed-rate airport transfers across Sri Lanka. Colombo Airport (CMB) meet & greet, day tours, and multi-day chauffeurs. Transparent all-inclusive pricing in USD.",
    keywords:
      "sri lanka airport transfer, colombo airport taxi, private driver sri lanka, chauffeur hire sri lanka, cmb airport taxi to kandy, sri lanka tourist taxi, colombo to sigiriya taxi, english speaking driver sri lanka, hire car and driver sri lanka, colombo to ella taxi, colombo to galle taxi",
    ogImage: "/images/og-default.jpg",
    twitterHandle: "@ceylontaxi",
  },
  business: {
    type: "TaxiService",
    additionalType: "https://schema.org/TravelAgency",
    name: "Aviora Ceylon",
    alternateName: "Aviora Ceylon Taxi",
    url: "https://ceylontaxi.lk",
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
    rating: {
      ratingValue: "4.9",
      reviewCount: "250",
      bestRating: "5",
    },
    areaServed: "Sri Lanka",
  },
};

export const vehicleTypes = [
  {
    id: 'sedan',
    name: 'Sedan',
    icon: 'Car',
    capacity: '4 Passengers',
    luggage: '2 Large + 1 Small',
    description: 'Comfortable sedan for city rides & airport transfers (up to 4 passengers)',
    basePrice: 3500,
    features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottle'],
  },
  {
    id: 'miniCar',
    name: 'Mini Car',
    icon: 'CarFront',
    capacity: '3 Passengers',
    luggage: '1 Large + 1 Small',
    description: 'Economical compact choice for up to 3 passengers',
    basePrice: 3000,
    features: ['AC', 'Phone Charger', 'Water Bottle'],
  },
  {
    id: 'vanFlatRoof',
    name: 'Van KDH FLAT ROOF',
    icon: 'Bus',
    capacity: '7 Passengers',
    luggage: '5 Large + 3 Small',
    description: 'Spacious 7-seater van for family & group travel',
    basePrice: 6500,
    features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottle', 'Reclining Seats'],
  },
  {
    id: 'vanHighRoof',
    name: 'Van KDH high roof',
    icon: 'Bus',
    capacity: '11 Passengers',
    luggage: '8 Large + 5 Small',
    description: 'Extra spacious 11-seater high roof van for large groups',
    basePrice: 7500,
    features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottle', 'Reclining Seats', 'High Ceiling'],
  },
  {
    id: 'suv',
    name: 'SUV',
    icon: 'Truck',
    capacity: '4 Passengers',
    luggage: '3 Large + 2 Small',
    description: 'Premium comfort & 4WD for up to 4 passengers',
    basePrice: 8500,
    features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottle', 'Leather Seats'],
  },
];