export const testimonialsData = [
  {
    name: 'Sarah & James Mitchell',
    countryFlag: '🇬🇧',
    rating: 5,
    review: 'Absolutely exceptional service from start to finish! Our driver Chaminda was punctual, knowledgeable, and made our 10-day Sri Lanka journey seamless. The Cultural Triangle package was perfectly paced — we saw so much without feeling rushed. The van was comfortable with WiFi and cold water always available. Highly recommend Aviora Ceylon for anyone wanting a stress-free, authentic experience.',
    date: '2024-11-15',
    tripType: 'Cultural Triangle Explorer (10 days)',
  },
  {
    name: 'Marie Dubois',
    countryFlag: '🇫🇷',
    rating: 5,
    review: 'I traveled solo for two weeks and felt completely safe and cared for. My chauffeur Priyantha became like a friend — he knew all the hidden gems, best local restaurants, and adjusted the itinerary when I wanted to stay longer at a tea plantation. The Hill Country Tea & Trails package was magical. The train ride from Kandy to Ella alone was worth the trip!',
    date: '2024-10-22',
    tripType: 'Hill Country Tea & Trails (12 days)',
  },
  {
    name: 'Kenji Tanaka',
    countryFlag: '🇯🇵',
    rating: 5,
    review: 'Professional, reliable, and excellent value. Used Aviora Ceylon for airport transfers, a day tour to Galle, and intercity travel between Colombo, Kandy, and Nuwara Eliya. Every driver was on time (often early), vehicles were clean and well-maintained, and pricing was transparent with no hidden fees. The WhatsApp communication made coordination effortless. Will use again on my next visit.',
    date: '2024-09-08',
    tripType: 'Multiple transfers & day tours (8 days)',
  },
  {
    name: 'Amanda & Carlos Rodriguez',
    countryFlag: '🇺🇸',
    rating: 5,
    review: 'Our honeymoon in Sri Lanka was a dream thanks to Aviora Ceylon! The South Coast & Wildlife package balanced adventure and romance perfectly. Seeing leopards in Yala at sunrise, then whale watching in Mirissa, followed by sunset drinks at Galle Fort — unforgettable. Our driver Nimal was incredibly patient with our endless photo stops and knew exactly where to find the best views.',
    date: '2024-08-30',
    tripType: 'South Coast & Wildlife Safari (7 days)',
  },
  {
    name: 'Dr. Anika Sharma',
    countryFlag: '🇮🇳',
    rating: 5,
    review: 'As a frequent business traveler to Colombo, I\'ve used many taxi services. Aviora Ceylon stands out for consistency and professionalism. Their chauffeur hire service for my week of meetings was flawless — the sedan was executive-class, the driver knew every shortcut to avoid Colombo traffic, and invoicing was handled smoothly for my company. Now my go-to for all Sri Lanka trips.',
    date: '2024-07-12',
    tripType: 'Chauffeur Hire – Business (5 days)',
  },
  {
    name: 'Lars & Ingrid Olsen',
    countryFlag: '🇳🇴',
    rating: 5,
    review: 'We did the Northern Heritage & Islands package — completely off the beaten path and absolutely fascinating. Jaffna\'s culture, the islands of Nainativu and Delft with wild ponies and baobab trees, and Anuradhapura\'s ancient stupas. Our guide was passionate about the history and made the long drives interesting with stories. This is the "real" Sri Lanka most tourists miss. Thank you for an eye-opening journey!',
    date: '2024-06-25',
    tripType: 'Northern Heritage & Islands (6 days)',
  },
  {
    name: 'Fatima Al-Zahra',
    countryFlag: '🇦🇪',
    rating: 5,
    review: 'Traveling with elderly parents and young children (3 generations!), we needed comfort and flexibility. Aviora Ceylon customized a private tour combining cultural sites with easy pacing. The van had plenty of space, AC worked perfectly in the heat, and our driver was incredibly patient with the kids\' needs. They even arranged a surprise birthday cake for my mother at our hotel. Thoughtful touches make all the difference.',
    date: '2024-05-18',
    tripType: 'Custom Family Tour (9 days)',
  },
  {
    name: 'Thomas Mueller',
    countryFlag: '🇩🇪',
    rating: 4,
    review: 'Great service overall. The airport transfer was smooth, driver waited despite my flight being 45 minutes late. The day tour to Sigiriya and Dambulla was well-organized with a knowledgeable guide. Only minor issue: the SUV I booked for the intercity transfer wasn\'t available, so they upgraded me to a van at no extra cost — actually worked out better for luggage! Good communication throughout.',
    date: '2024-04-03',
    tripType: 'Airport transfer + Day tour + Intercity (4 days)',
  },
  {
    name: 'Priya & Arjun Nair',
    countryFlag: '🇸🇬',
    rating: 5,
    review: 'Booked the chauffeur hire for our parents\' pilgrimage to Kataragama, Kandy, and Anuradhapura. The driver was respectful of religious customs, knew all the temple protocols, and ensured comfortable pacing for senior travelers. The vehicle was spacious with good suspension for long drives. Aviora Ceylon understood the cultural nuances — rare and appreciated. Parents returned deeply satisfied.',
    date: '2024-03-21',
    tripType: 'Chauffeur Hire – Pilgrimage (7 days)',
  },
  {
    name: 'Emma Watson',
    countryFlag: '🇦🇺',
    rating: 5,
    review: 'Solo female traveler here — safety was my top priority. Aviora Ceylon exceeded expectations. My driver for the 5-day Cultural Triangle tour was respectful, professional, and checked in regularly without being intrusive. The pre-booked hotels were vetted and secure. I never once felt uncomfortable. The WhatsApp check-in from the office on day 3 was a nice touch. Ladies, book with confidence!',
    date: '2024-02-14',
    tripType: 'Cultural Triangle Explorer – Solo (5 days)',
  },
  {
    name: 'Roberto & Lucia Ferrari',
    countryFlag: '🇮🇹',
    rating: 5,
    review: 'Food lovers rejoice! Our customized culinary tour took us from Colombo\'s street food to Jaffna\'s legendary crab curry, hill country tea tastings, and a cooking class in a village home near Sigiriya. The driver knew every local specialty and market. We ate like kings for two weeks. Aviora Ceylon doesn\'t just drive you — they curate experiences. Grazie mille!',
    date: '2024-01-28',
    tripType: 'Custom Culinary Tour (14 days)',
  },
  {
    name: 'David Chen',
    countryFlag: '🇨🇦',
    rating: 4,
    review: 'Reliable service for a last-minute booking. Needed a Colombo-to-Ella transfer same day — they arranged a sedan within 2 hours. Driver was courteous, drove safely on the winding hill roads, and stopped at a great local rice & curry spot I\'d never have found. Price was fair for the distance. Only wish: online booking portal could show real-time vehicle availability. Otherwise, solid.',
    date: '2023-12-10',
    tripType: 'Intercity Transfer (same-day booking)',
  },
];

export const getFeaturedTestimonials = (count = 6) => {
  return testimonialsData
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
};

export const getTestimonialsByRating = (minRating = 4) => {
  return testimonialsData.filter(t => t.rating >= minRating);
};