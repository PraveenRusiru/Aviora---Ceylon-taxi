import sigiriya from '../assets/sigiriya-rock-fortress.jpg';
import dambulla from '../assets/dambulla-cave-temple.jpeg';
import kandy from '../assets/kandy-temple-tooth-cultural-show.jpeg';
import galle from '../assets/galle-fort-walking-tour.jpg';
import ella from '../assets/ella-hike-nine-arches.jpeg';
import tea from '../assets/nuwara-eliya-tea-factory-tour.jpeg';
import mirissa from '../assets/mirissa-whale-watching.jpg';
import yala from '../assets/yala national park.jpeg';
import udawalawe from '../assets/udawalawa national park.jpeg';

// These are suggested routes; timing and services are confirmed with each traveller.
const tours = [
  ['Colombo City Discovery', 'city', 'cultural', 'Half or full day', 1, ['Colombo', 'Pettah', 'Galle Face', 'Independence Square'], 'Explore busy markets, local temples and historic streets, then enjoy the sea breeze at Galle Face.', galle],
  ['Kandy City and Temple', 'city', 'cultural', 'Half day', 1, ['Kandy', 'Temple of the Tooth', 'Kandy Lake'], 'See the Temple of the Tooth, walk beside Kandy Lake and discover the city’s local crafts.', kandy],
  ['Galle Fort City Walk', 'city', 'cultural', '3 hours', 1, ['Galle Fort', 'Galle Lighthouse'], 'Walk the old fort streets, see the lighthouse and enjoy views from the walls above the sea.', galle],
  ['Jaffna Cultural City Tour', 'city', 'cultural', 'Full day', 1, ['Jaffna', 'Nallur', 'Jaffna Market'], 'Discover Jaffna’s temples, busy markets and northern Sri Lankan food and traditions.', sigiriya],
  ['Anuradhapura Sacred City Tour', 'city', 'cultural', 'Full day', 1, ['Anuradhapura', 'Sri Maha Bodhi', 'Ruwanwelisaya'], 'Explore the ancient city’s sacred tree, great stupas and remains of old monasteries.', sigiriya],
  ['Nuwara Eliya Hill City Tour', 'city', 'hill', 'Half or full day', 1, ['Nuwara Eliya', 'Gregory Lake', 'Tea Country'], 'Enjoy the cool hill town, its gardens and lake, with time to see the surrounding tea country.', tea],
  ['Ella Town and Tea Country', 'city', 'hill', 'Half day', 1, ['Ella', 'Nine Arch Bridge'], 'Explore Ella’s relaxed town centre and visit a viewpoint near the famous Nine Arch Bridge.', ella],
  ['Trincomalee Coastal City Tour', 'city', 'cultural', 'Full day', 1, ['Trincomalee', 'Koneswaram Temple', 'East Coast'], 'Visit the clifftop Koneswaram Temple and discover the harbour and beaches around Trincomalee.', mirissa],
  ['Polonnaruwa Ancient City Tour', 'city', 'cultural', 'Full day', 1, ['Polonnaruwa', 'Gal Vihara', 'Royal Palace'], 'Explore the remains of an old capital, including stone Buddha statues and royal buildings.', sigiriya],
  ['Mirissa Beach Town Tour', 'city', 'wildlife', 'Half day', 1, ['Mirissa', 'Coconut Tree Hill', 'Mirissa Harbour'], 'Spend time around Mirissa’s beach, fishing harbour and palm-covered coastal viewpoint.', mirissa],
  ['Bentota River and Beach Tour', 'city', 'wildlife', 'Half or full day', 1, ['Bentota', 'Madu River'], 'Pair time on the south-west coast with an optional boat ride through the Madu River mangroves.', galle],
  ['Hikkaduwa Beach Town Tour', 'city', 'wildlife', 'Half day', 1, ['Hikkaduwa', 'Hikkaduwa Beach'], 'Explore the beach town, enjoy the coast and ask about optional snorkelling or surfing.', galle],
  ['Sigiriya and Dambulla Day Tour', 'day', 'cultural', '1 day', 1, ['Dambulla', 'Sigiriya'], 'Visit Dambulla’s cave temples and climb Sigiriya Rock for views over the surrounding countryside.', sigiriya],
  ['Kandy Highlights Day Tour', 'day', 'cultural', '1 day', 1, ['Kandy', 'Peradeniya'], 'Discover the Temple of the Tooth, the botanical gardens and Kandy’s cultural sights in a day.', kandy],
  ['Galle Fort and South Coast Day Tour', 'day', 'cultural', '1 day', 1, ['Galle', 'Koggala', 'South Coast'], 'Explore Galle Fort and the coast, with possible stops to see stilt fishing and a turtle hatchery.', galle],
  ['Yala Safari Day Trip', 'day', 'wildlife', '1 day', 1, ['Yala National Park'], 'Take a jeep safari through Yala and look for elephants, leopards, birds and other wild animals.', yala],
  ['12-Day Island Explorer', 'multi', 'round-tours', '12 days / 11 nights', 12, ['Colombo', 'Anuradhapura', 'Sigiriya', 'Kandy', 'Ella', 'East Coast'], 'Discover ancient cities, the hill country, wildlife and the east coast on an extended island journey.', sigiriya],
  ['Wildlife and Beach 9-Day Tour', 'multi', 'wildlife', '9 days / 8 nights', 9, ['Yala', 'Udawalawe', 'Mirissa'], 'Combine wildlife watching in Yala and Udawalawe with relaxed time on the south coast.', udawalawe],
  ['10-Day Honeymoon Escape', 'multi', 'round-tours', '10 days / 9 nights', 10, ['Kandy', 'Nuwara Eliya', 'Ella', 'South Coast'], 'Enjoy a couple’s journey through green hills, tea country and beaches, with time for optional safaris.', ella],
  ['5-Day Cultural Triangle Tour', 'multi', 'cultural', '5 days / 4 nights', 5, ['Anuradhapura', 'Dambulla', 'Sigiriya', 'Polonnaruwa'], 'Spend five days exploring ancient capitals, cave temples, sacred places and Sigiriya Rock.', dambulla],
  ['8-Day Hill Country and Tea Tour', 'multi', 'hill', '8 days / 7 nights', 8, ['Kandy', 'Nuwara Eliya', 'Ella'], 'Travel at an easy pace through tea estates, mountain towns and the scenic hill country.', tea],
  ['14-Day North to South Tour', 'multi', 'round-tours', '14 days / 13 nights', 14, ['Colombo', 'Jaffna', 'Trincomalee', 'Sigiriya', 'Kandy', 'Ella', 'Galle'], 'Travel from the northern peninsula to the south coast, with time for history, hills and wildlife.', galle],
  ['6-Day Family Adventure', 'multi', 'round-tours', '6 days / 5 nights', 6, ['Colombo', 'Kandy', 'Udawalawe', 'Bentota', 'Galle'], 'Plan a family trip with cultural stops, an optional elephant safari and time by the sea.', udawalawe],
];

export const additionalPackages = tours.map(([title, tourType, category, durationLabel, durationDays, route, overview, thumbnail]) => ({
  title,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  tourType,
  category,
  durationLabel,
  durationDays,
  durationNights: tourType === 'multi' ? durationDays - 1 : 0,
  route,
  overview,
  thumbnail,
  illustrativeImage: ['Colombo City Discovery', 'Jaffna Cultural City Tour', 'Anuradhapura Sacred City Tour', 'Trincomalee Coastal City Tour', 'Polonnaruwa Ancient City Tour', 'Bentota River and Beach Tour', 'Hikkaduwa Beach Town Tour'].includes(title),
  highlights: route.map(place => `Explore ${place}`),
  bestFor: tourType === 'city' ? ['City discovery', 'Sightseeing'] : tourType === 'day' ? ['Day trips', 'Sightseeing'] : ['Private tours', 'Exploring Sri Lanka'],
  difficulty: 'Ask for details',
  bestTime: 'Ask about seasonal conditions',
  inclusions: ['Help planning your route and pickup arrangements', 'Tour details confirmed before booking'],
  exclusions: ['Entrance tickets, guides and activities unless agreed when booking', 'Meals, drinks and personal expenses unless agreed when booking', ...(tourType === 'multi' ? ['Accommodation unless agreed when booking'] : [])],
  itinerary: [{ title: 'Suggested places to visit', location: route.join(' → '), activities: route.map(place => ({ description: `Explore ${place}. Stops and timing can be adjusted when planning your trip.`, type: 'visit' })) }],
  flexibleItinerary: true,
}));
