import { publicPages } from '../data/seoPages';
import { siteConfig } from '../data/siteConfig';

const siteUrl = siteConfig.business?.url || 'https://avioraceylon.com';

// ─── Business / Local Schema ────────────────────────────────────────────────

export const buildLocalBusinessSchema = (overrides = {}) => {
  const business = siteConfig.business;
  return {
    '@context': 'https://schema.org',
    '@type': ['TaxiService', 'TravelAgency'],
    '@id': `${business.url}/#business`,
    name: business.name,
    alternateName: business.alternateName || 'Aviora Travels',
    description: siteConfig.company.description,
    url: business.url,
    telephone: business.telephone,
    email: business.email,
    logo: `${business.url}/logo.svg`,
    image: `${business.url}${siteConfig.seo.ogImage}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry,
    },
    openingHours: business.openingHours,
    priceRange: business.priceRange,
    currenciesAccepted: business.currenciesAccepted,
    paymentAccepted: business.paymentAccepted,
    areaServed: {
      '@type': 'Country',
      name: business.areaServed,
    },
    audience: {
      '@type': 'Audience',
      audienceType: 'International Tourists & Travelers visiting Sri Lanka',
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
    knowsAbout: [
      'Sri Lanka airport transfers',
      'Colombo Bandaranaike International Airport (CMB) taxis',
      'Sri Lanka private driver with car',
      'Sri Lanka chauffeur guide hire',
      'Sri Lanka round tour multi-day packages',
      'Cultural Triangle, Kandy, Sigiriya, Galle, and Ella transfers',
    ],
    ...overrides,
  };
};

// ─── Tour / Trip Schema ─────────────────────────────────────────────────────

export const buildTourSchema = (tourData) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tourData.title,
    description: tourData.overview || tourData.summary,
    image: new URL(tourData.image || tourData.thumbnail || siteConfig.seo.ogImage, siteUrl).href,
    ...(tourData.priceCue?.match(/\$([\d,]+)/) && {
      offers: {
        '@type': 'Offer',
        description: tourData.priceCue,
        price: tourData.priceCue.match(/\$([\d,]+)/)[1].replaceAll(',', ''),
        priceCurrency: 'USD',
      },
    }),
    itinerary: {
      '@type': 'ItemList',
      itemListElement: tourData.route?.map((location, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Place',
          name: location,
        },
      })) || [],
    },
    ...(tourData.durationDays && {
      duration: `P${tourData.durationDays}D`,
    }),
  };
};

// ─── Tourist Attraction Schema (Things To Do) ───────────────────────────────

export const buildAttractionSchema = (activity) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${siteUrl}/things-to-do/${activity.slug}#attraction`,
    name: activity.title,
    description: activity.overview || activity.summary,
    image: activity.image || activity.thumbnail || activity.images?.[0],
    url: `${siteUrl}/things-to-do/${activity.slug}`,
    touristType: 'International Tourist',
    isAccessibleForFree: false,
    ...(activity.priceCue && {
      offers: {
        '@type': 'Offer',
        price: activity.priceCue?.match(/[\d,]+/)?.[0]?.replace(',', '') || '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    }),
    ...(activity.location && {
      geo: {
        '@type': 'GeoCoordinates',
        name: activity.location,
      },
    }),
    ...(activity.duration && {
      maximumAttendeeCapacity: undefined,
    }),
    provider: {
      '@type': 'TaxiService',
      '@id': `${siteUrl}/#business`,
      name: siteConfig.business.name,
    },
  };
};

// ─── Service / Product Schema ───────────────────────────────────────────────

export const buildProductSchema = (serviceData) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceData.title,
    description: serviceData.overview || serviceData.summary,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.business.name,
      telephone: siteConfig.business.telephone,
    },
    areaServed: siteConfig.business.areaServed,

  };
};

// ─── Breadcrumb Schema ──────────────────────────────────────────────────────

export const buildBreadcrumbSchema = (breadcrumbs) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: crumb.href.startsWith('http') ? crumb.href : `${siteUrl}${crumb.href}`,
    })),
  };
};

// ─── FAQ Schema ─────────────────────────────────────────────────────────────

export const buildFAQSchema = (faqs) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
};

// ─── Airport Transfer Schema ────────────────────────────────────────────────

export const buildAirportTransferSchema = (routes = []) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}/services/airport-transfers#service`,
    name: 'Sri Lanka Airport Transfers & Colombo CMB Taxi Service',
    description: 'Private airport pickups and transfers from Bandaranaike International Airport (CMB) to Kandy, Sigiriya, Galle, Ella, Mirissa, and island-wide. Free 60-min wait time and real-time flight delay tracking.',
    provider: {
      '@type': 'TaxiService',
      name: siteConfig.business.name,
      telephone: siteConfig.business.telephone,
      url: siteConfig.business.url,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Sri Lanka',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Colombo Airport Transfer Routes',
      itemListElement: routes.map((r, i) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `Colombo Airport (CMB) to ${r.destination} Transfer`,
          description: `Private door-to-door transfer from Bandaranaike Airport to ${r.destination}. Approx ${r.duration}, ${r.distance}. Tolls and fuel included.`,
        },
        price: String(r.priceLkr || 0),
        priceCurrency: 'USD',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
        position: i + 1,
      })),
    },
  };
};

// ─── Review Schema (from testimonials) ──────────────────────────────────────

export const buildReviewSchema = (testimonials) => {
  return testimonials.map((t) => ({
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'TaxiService',
      '@id': `${siteUrl}/#business`,
      name: siteConfig.business.name,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: String(t.rating),
      bestRating: '5',
      worstRating: '1',
    },
    author: {
      '@type': 'Person',
      name: t.name,
    },
    datePublished: t.date,
    reviewBody: t.review,
    ...(t.tripType && { name: t.tripType }),
  }));
};

// ─── WebSite Schema ─────────────────────────────────────────────────────────

export const buildWebSiteSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: siteConfig.company.name,
    description: siteConfig.seo.defaultDescription,
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
    inLanguage: 'en',
  };
};

// ─── Organization Schema ────────────────────────────────────────────────────

export const buildOrganizationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: siteConfig.company.name,
    legalName: siteConfig.company.legalName,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/favicon.svg`,
      width: 512,
      height: 512,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.business.telephone,
      contactType: 'customer service',
      email: siteConfig.business.email,
      availableLanguage: ['English', 'Sinhala', 'Tamil'],
      areaServed: 'LK',
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };
};

// ─── Meta Tag Generation ────────────────────────────────────────────────────

export const generateMetaTags = (pageData = {}) => {
  const route = publicPages.find(page => page.url === pageData.url);
  const { title, description, image, url, keywords, type = 'website' } = { ...pageData, ...route };
  const siteTitle = siteConfig.seo.defaultTitle;
  const siteDescription = siteConfig.seo.defaultDescription;
  const siteKeywords = siteConfig.seo.keywords;
  const siteImage = siteConfig.seo.ogImage;
  const brand = siteConfig.company.name;
  const fullDescription = (description || siteDescription).replace(/\s+/g, ' ').trim();
  const searchDescription = fullDescription.length > 165
    ? `${fullDescription.slice(0, 162).replace(/\s+\S*$/, '').replace(/[,. ;:]$/, '')}…`
    : fullDescription;

  // Fix: Prevent double brand name in title (e.g. "... | Aviora Ceylon | Aviora Ceylon")
  const makeTitle = (t) => {
    if (!t) return siteTitle;
    return t.includes(brand) ? t : `${t} | ${brand}`;
  };

  // Ensure OG image is always an absolute URL
  const resolveImage = (img) => {
    const resolved = img || siteImage;
    if (resolved && resolved.startsWith('/')) {
      return `${siteUrl}${resolved}`;
    }
    return resolved;
  };

  const fullTitle = makeTitle(title);
  const absoluteImage = resolveImage(image);

  return {
    title: fullTitle,
    description: searchDescription,
    keywords: keywords || siteKeywords,
    canonical: new URL(url || '/', siteUrl).href,
    openGraph: {
      title: fullTitle,
      description: searchDescription,
      type,
      url: new URL(url || '/', siteUrl).href,
      image: absoluteImage,
      siteName: brand,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.seo.twitterHandle,
      title: fullTitle,
      description: searchDescription,
      image: absoluteImage,
    },
  };
};

// ─── Apply Meta Tags to Document ────────────────────────────────────────────

export const applyMetaTags = (pageData = {}) => {
  if (typeof document === 'undefined') return;

  const metaTags = generateMetaTags(pageData);
  document.title = metaTags.title;

  const setMeta = (name, content, attribute = 'name') => {
    if (!content) return;
    let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, name);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  const setLink = (rel, href, extraAttrs = {}) => {
    // For hreflang, match by both rel and hreflang attribute
    const hreflangVal = extraAttrs.hreflang;
    const selector = hreflangVal
      ? `link[rel="${rel}"][hreflang="${hreflangVal}"]`
      : `link[rel="${rel}"]:not([hreflang])`;
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement('link');
      element.setAttribute('rel', rel);
      Object.entries(extraAttrs).forEach(([k, v]) => element.setAttribute(k, v));
      document.head.appendChild(element);
    }
    element.setAttribute('href', href);
  };

  setMeta('robots', pageData.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  setMeta('description', metaTags.description);
  setMeta('keywords', metaTags.keywords);
  setMeta('og:title', metaTags.openGraph.title, 'property');
  setMeta('og:description', metaTags.openGraph.description, 'property');
  setMeta('og:type', metaTags.openGraph.type, 'property');
  setMeta('og:url', metaTags.openGraph.url, 'property');
  setMeta('og:image', metaTags.openGraph.image, 'property');
  setMeta('og:image:alt', metaTags.title, 'property');
  setMeta('og:site_name', metaTags.openGraph.siteName, 'property');
  setMeta('og:locale', metaTags.openGraph.locale, 'property');
  setMeta('twitter:card', metaTags.twitter.card);
  setMeta('twitter:site', metaTags.twitter.site);
  setMeta('twitter:title', metaTags.twitter.title);
  setMeta('twitter:description', metaTags.twitter.description);
  setMeta('twitter:image', metaTags.twitter.image);

  const route = publicPages.find(page => page.url === pageData.url);
  if (route) buildPageSchemas(route).forEach(injectJsonLd);

  // Update canonical
  setLink('canonical', metaTags.canonical);

  // Update hreflang tags to match current page
  const pageUrl = metaTags.canonical;
  setLink('alternate', pageUrl, { hreflang: 'x-default' });
  setLink('alternate', pageUrl, { hreflang: 'en' });
};

// ─── JSON-LD Injection ──────────────────────────────────────────────────────

export const injectJsonLd = (schema) => {
  if (typeof window === 'undefined') return;

  // Preserve the canonical identity when a page adds its detailed trip schema.
  if (schema['@type'] === 'TouristTrip') {
    const route = publicPages.find(page => page.url === window.location.pathname.replace(/\/$/, ''));
    if (route?.tour) {
      const url = new URL(route.url, siteUrl).href;
      schema = { ...schema, url, '@id': `${url}#tour` };
    }
  }

  // Normalize @type to string for comparison (handles array types like ['TaxiService', 'TravelAgency'])
  const schemaType = Array.isArray(schema['@type'])
    ? JSON.stringify(schema['@type'])
    : schema['@type'];
  const schemaId = schema['@id'] || `${schemaType}-${schema.name || 'site'}`;

  // Remove existing scripts with same type but different id
  document.querySelectorAll('script[type="application/ld+json"][data-schema-type]').forEach((existingScript) => {
    if (existingScript.dataset.schemaType === schemaType && existingScript.dataset.schemaId !== schemaId) {
      existingScript.remove();
    }
  });

  // Remove existing script with same id (for updates)
  document.querySelector(`script[data-schema-id="${CSS.escape(schemaId)}"]`)?.remove();

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.dataset.schemaId = schemaId;
  script.dataset.schemaType = schemaType;
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
};

// ─── Remove all dynamically injected JSON-LD (for SPA navigation cleanup) ──

export const removeAllDynamicJsonLd = () => {
  if (typeof window === 'undefined') return;
  document.querySelectorAll('script[type="application/ld+json"][data-schema-type]').forEach((script) => {
    script.remove();
  });
};

// ─── Remove JSON-LD by type ─────────────────────────────────────────────────

export const removeJsonLd = (type) => {
  if (typeof window === 'undefined') return;
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  scripts.forEach((script) => {
    try {
      const data = JSON.parse(script.textContent);
      if (data['@type'] === type || (Array.isArray(data['@graph']) && data['@graph'].some(g => g['@type'] === type))) {
        script.remove();
      }
    } catch {
      // Ignore JSON parse errors for non-JSON or external scripts
    }
  });
};
// Shared by static generation and client navigation so page identity stays consistent.
export const buildPageSchemas = (page) => {
  if (page.noindex) return [];
  const canonical = new URL(page.url, siteUrl).href;
  const schemas = [buildLocalBusinessSchema(), buildWebSiteSchema(), buildOrganizationSchema(), {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: generateMetaTags(page).title,
    description: generateMetaTags(page).description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#business` },
    inLanguage: 'en',
  }];
  const parentPath = page.url.slice(0, page.url.lastIndexOf('/'));
  const parent = publicPages.find(candidate => candidate.url === parentPath);
  const labels = { '/services': 'Services', '/travel-packages': 'Travel Packages', '/things-to-do': 'Things To Do' };
  if (parent && page.label) schemas.push(buildBreadcrumbSchema([
    { label: 'Home', href: '/' },
    { label: labels[parentPath] || parent.title, href: parentPath },
    { label: page.label, href: page.url },
  ]));
  if (page.tour) schemas.push({ ...buildTourSchema(page.tour), url: canonical, '@id': `${canonical}#tour` });
  if (page.service) schemas.push({ ...buildProductSchema(page.service), url: canonical, '@id': `${canonical}#service` });
  return schemas;
};
