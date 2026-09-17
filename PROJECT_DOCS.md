# Ceylon Taxi - Project Documentation

## Project Overview
Premium taxi and travel services platform for Sri Lanka built with React + Vite. Features service booking, travel packages, and activity/experience discovery with advanced filtering.

## Tech Stack
- **Frontend**: React 18, React Router v6, Framer Motion
- **Build**: Vite 8
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **SEO**: Custom JSON-LD schema generation
- **Deployment**: Static hosting ready

---

## Project Structure

```
src/
├── components/
│   └── ui/                    # Reusable UI components (Button, Card, Badge, Select, Container)
├── data/
│   ├── siteConfig.js          # Site configuration, navigation, contact info
│   ├── thingsToDoData.js      # Activities data (9 activities with filters)
│   └── servicesData.js        # Taxi services data (4 services)
├── features/
│   ├── services/
│   │   ├── ServiceCard.jsx    # Service card component
│   │   ├── ServicesGrid.jsx   # Services listing with category filters
│   │   └── ServiceDetailPage.jsx  # Individual service detail + booking
│   ├── thingsToDo/
│   │   ├── ActivityCard.jsx   # Activity card component
│   │   ├── ThingsToDoGrid.jsx # Activities grid with 4-filter system
│   │   └── ActivityDetailPage.jsx  # Individual activity detail + booking
│   └── packages/
│       ├── PackageCard.jsx
│       ├── PackagesGrid.jsx
│       └── PackageDetailPage.jsx
├── hooks/
│   └── useNavbarVisibility.js # Navbar scroll/hide logic
├── layout/
│   ├── Navbar.jsx             # Responsive navigation
│   ├── Footer.jsx
│   └── WhatsAppWidget.jsx     # Floating WhatsApp chat button
├── pages/
│   ├── Home.jsx               # Hero, services preview, packages preview, activities preview
│   ├── Services.jsx           # Taxi services listing (/services)
│   ├── ThingsToDo.jsx         # Activities listing with filters (/things-to-do)
│   ├── TravelPackages.jsx     # Multi-day tour packages
│   └── Contact.jsx            # Contact form + info
├── utils/
│   ├── seo.js                 # Meta tags, JSON-LD schema builders
│   └── formatters.js          # Currency, date formatting
└── App.jsx                    # Routing configuration
```

---

## Current Features

### 1. Services (`/services`)
- **4 Service Types**: Airport Transfers, Intercity Transfers, Day Tours, Chauffeur Hire
- **Dynamic Pricing**: Vehicle selection (Sedan, Mini Car, Van, SUV) with real-time estimates
- **Booking Integration**: Direct booking, WhatsApp, phone
- **Service Categories**: Transfers, Tours & Experiences, Vehicle Hire
- **FAQ System**: Expandable FAQs per service
- **SEO**: Individual service pages with Tour schema

### 2. Things To Do (`/things-to-do`)
- **9 Activities**: Sigiriya, Yala Safari, Mirissa Whale Watching, Ella Hike, Galle Fort, Nuwara Eliya Tea, Horton Plains, Udawalawe, Kandy Temple, Dambulla Cave Temple
- **4-Filter System**:
  - Category (Cultural, Wildlife, Marine, Hiking, Wellness)
  - Experience Type (Adventure, Pilgrimage, Cultural, Entertainment)
  - Place (Sigiriya, Yala, Mirissa, Ella, Galle, Nuwara Eliya, Udawalawe, Kandy, Dambulla)
  - Month (All 12 months - e.g., August for Kandy Esala Perahera)
- **Active Filter Tags**: Visual chips with clear buttons
- **Mobile Responsive**: Collapsible filter drawer
- **SEO**: Individual activity pages with Tour schema

### 3. Travel Packages (`/travel-packages`)
- Multi-day tour packages
- Package detail pages with itineraries
- Booking integration

### 4. Shared Features
- **Responsive Design**: Mobile-first, Tailwind CSS
- **Animations**: Framer Motion page transitions, scroll reveals
- **WhatsApp Integration**: Floating widget + contextual booking buttons
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, JSON-LD schemas
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

---

## Data Models

### Activity (thingsToDoData.js)
```javascript
{
  title: string,
  slug: string,
  category: string,           // 'Cultural & Heritage', 'Wildlife & Nature', etc.
  categoryType: string,       // 'adventure', 'pilgrimage', 'cultural', 'entertainment'
  duration: string,
  location: string,
  place: string,              // 'sigiriya', 'yala', 'mirissa', etc.
  months: string[],           // ['January', 'February', ...]
  image: string,
  priceCue: string,
  overview: string,
  highlights: string[],
  bestTime: string,
  difficulty: string,
  includes: string[],
  excludes: string[],
  related: string[]
}
```

### Service (servicesData.js)
```javascript
{
  title: string,
  slug: string,
  icon: string,
  summary: string,
  overview: string,
  features: string[],
  images: string[],
  faq: { q: string, a: string }[]
}
```

---

## Routing

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page |
| `/services` | Services | Taxi services listing |
| `/services/:slug` | ServiceDetailPage | Individual service + booking |
| `/things-to-do` | ThingsToDo | Activities with 4-filter system |
| `/things-to-do/:slug` | ActivityDetailPage | Individual activity + booking |
| `/travel-packages` | TravelPackages | Tour packages listing |
| `/travel-packages/:slug` | PackageDetailPage | Package details |
| `/contact` | Contact | Contact form |

---

## Future Improvements

### High Priority

#### 1. Backend Integration
- [ ] Replace static data with CMS (Strapi, Contentful, or Sanity)
- [ ] Add authentication (user accounts, booking history)
- [ ] Implement real booking API with payment gateway (Stripe/PayHere)
- [ ] Admin dashboard for managing services, activities, packages
- [ ] Email/SMS notifications for bookings

#### 2. Booking System Enhancement
- [ ] Multi-step booking wizard (dates, passengers, vehicle, extras)
- [ ] Real-time availability checking
- [ ] Calendar integration for date selection
- [ ] Promo codes and loyalty discounts
- [ ] Booking confirmation PDF/email

#### 3. Search & Discovery
- [ ] Full-text search across services/activities/packages
- [ ] Map-based activity discovery (Leaflet/Mapbox)
- [ ] "Near me" geolocation filtering
- [ ] Saved favorites/wishlist (localStorage → user account)

#### 4. Content Expansion
- [ ] Add more activities (50+ target): Anuradhapura, Polonnaruwa, Jaffna, Arugam Bay, Kalpitiya, etc.
- [ ] Activity galleries with real images
- [ ] Video content for premium activities
- [ ] Multi-language support (Sinhala, Tamil, English)

### Medium Priority

#### 5. User Experience
- [ ] Progressive Web App (PWA) with offline support
- [ ] Dark mode toggle
- [ ] Compare activities/packages side-by-side
- [ ] Reviews and ratings system
- [ ] Social sharing (itinerary sharing)

#### 6. Performance & SEO
- [ ] Image optimization (WebP, responsive images, lazy loading)
- [ ] Server-side rendering (Next.js migration) for better SEO
- [ ] Structured data for all content types
- [ ] Sitemap.xml and robots.txt generation
- [ ] Core Web Vitals optimization

#### 7. Mobile App
- [ ] React Native version (Expo)
- [ ] Push notifications for booking updates
- [ ] Offline itinerary access
- [ ] Driver tracking integration

### Low Priority / Nice to Have

#### 8. Advanced Features
- [ ] AI-powered itinerary builder ("Plan my 7-day Sri Lanka trip")
- [ ] Dynamic pricing based on demand/season
- [ ] Partner affiliate system (hotels, restaurants)
- [ ] Carbon footprint calculator
- [ ] Accessibility audit (WCAG 2.1 AA)

#### 9. Analytics & Monitoring
- [ ] Google Analytics 4 / Matomo integration
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring (Web Vitals)
- [ ] A/B testing framework
- [ ] Conversion funnel analysis

#### 10. Operational
- [ ] Driver mobile app (separate repo)
- [ ] Fleet management dashboard
- [ ] Automated invoicing
- [ ] Multi-currency support
- [ ] GDPR/privacy compliance tools

---

## Development Commands

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint (if configured)
npm run lint

# Type check (if TypeScript)
npm run typecheck
```

---

## Deployment Notes

- **Static hosting ready**: Netlify, Vercel, Cloudflare Pages, AWS S3+CloudFront
- **Environment variables needed**: Google Form endpoint, WhatsApp number, API keys
- **Build output**: `dist/` folder
- **SPA routing**: Requires redirect rules for client-side routing

---

## Known Issues / Technical Debt

1. **Image paths**: Currently using placeholder `/images/` paths - need real CDN
2. **No TypeScript**: Migration would improve maintainability
3. **Bundle size**: Framer Motion + Lucide add ~50KB - consider lighter alternatives
4. **SEO**: Client-side rendering limits search indexing - Next.js migration recommended
5. **Testing**: No unit/integration tests - add Vitest + React Testing Library
6. **Error boundaries**: Missing error boundary components for graceful failures

---

## Contributing Guidelines

1. Follow existing code conventions (component structure, naming)
2. Use functional components with hooks
3. Maintain responsive design (mobile-first)
4. Add proper ARIA attributes for accessibility
5. Update this documentation when adding features
6. Run `npm run build` before committing

---

## License
Proprietary - Ceylon Taxi