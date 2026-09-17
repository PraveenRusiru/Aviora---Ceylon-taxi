import { siteConfig } from '../data/siteConfig';

export const buildLocalBusinessSchema = (overrides = {}) => {
  const business = siteConfig.business;
  return {
    '@context': 'https://schema.org',
    '@type': ['TaxiService', 'TravelAgency'],
    '@id': `${business.url}/#business`,
    name: business.name,
    alternateName: business.alternateName || 'Aviora Ceylon Taxi',
    description: siteConfig.company.description,
    url: business.url,
    telephone: business.telephone,
    email: business.email,
    logo: `${business.url}/favicon.svg`,
    image: `${business.url}${siteConfig.seo.ogImage}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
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
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: business.rating?.ratingValue || '4.9',
      reviewCount: business.rating?.reviewCount || '250',
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: Object.values(siteConfig.social),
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

export const buildTourSchema = (tourData) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tourData.title,
    description: tourData.overview || tourData.summary,
    image: tourData.thumbnail || tourData.images?.[0],
    offers: {
      '@type': 'Offer',
      price: tourData.priceCue?.match(/[\d,]+/)?.[0]?.replace(',', '') || '0',
      priceCurrency: 'LKR',
      availability: 'https://schema.org/InStock',
    },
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
    offers: {
      '@type': 'Offer',
      price: serviceData.basePrice || '0',
      priceCurrency: 'LKR',
      availability: 'https://schema.org/InStock',
    },
  };
};

export const buildBreadcrumbSchema = (breadcrumbs) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: crumb.href,
    })),
  };
};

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

export const buildAirportTransferSchema = (routes = []) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://ceylontaxi.lk/services/airport-transfers#service',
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
        priceCurrency: 'LKR',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
        position: i + 1,
      })),
    },
  };
};

export const generateMetaTags = (pageData = {}) => {
  const { title, description, image, url, keywords, type = 'website' } = pageData;
  const siteTitle = siteConfig.seo.defaultTitle;
  const siteDescription = siteConfig.seo.defaultDescription;
  const siteKeywords = siteConfig.seo.keywords;
  const siteImage = siteConfig.seo.ogImage;
  const siteUrl = siteConfig.business.url;
  const searchDescription = (description || siteDescription).replace(/\s+/g, ' ').trim().slice(0, 160);

  return {
    title: title ? `${title} | ${siteConfig.company.name}` : siteTitle,
    description: searchDescription,
    keywords: keywords || siteKeywords,
    canonical: url ? `${siteUrl}${url}` : siteUrl,
    openGraph: {
      title: title ? `${title} | ${siteConfig.company.name}` : siteTitle,
      description: searchDescription,
      type,
      url: url ? `${siteUrl}${url}` : siteUrl,
      image: image || siteImage,
      siteName: siteConfig.company.name,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.seo.twitterHandle,
      title: title ? `${title} | ${siteConfig.company.name}` : siteTitle,
      description: searchDescription,
      image: image || siteImage,
    },
  };
};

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

  const setLink = (rel, href) => {
    let element = document.head.querySelector(`link[rel="${rel}"]`);
    if (!element) {
      element = document.createElement('link');
      element.setAttribute('rel', rel);
      document.head.appendChild(element);
    }
    element.setAttribute('href', href);
  };

  setMeta('description', metaTags.description);
  setMeta('keywords', metaTags.keywords);
  setMeta('og:title', metaTags.openGraph.title, 'property');
  setMeta('og:description', metaTags.openGraph.description, 'property');
  setMeta('og:type', metaTags.openGraph.type, 'property');
  setMeta('og:url', metaTags.openGraph.url, 'property');
  setMeta('og:image', metaTags.openGraph.image, 'property');
  setMeta('og:site_name', metaTags.openGraph.siteName, 'property');
  setMeta('og:locale', metaTags.openGraph.locale, 'property');
  setMeta('twitter:card', metaTags.twitter.card);
  setMeta('twitter:site', metaTags.twitter.site);
  setMeta('twitter:title', metaTags.twitter.title);
  setMeta('twitter:description', metaTags.twitter.description);
  setMeta('twitter:image', metaTags.twitter.image);
  setLink('canonical', metaTags.canonical);
};

export const injectJsonLd = (schema) => {
  if (typeof window === 'undefined') return;
  const schemaId = schema['@id'] || `${schema['@type']}-${schema.name || 'site'}`;
  document.querySelectorAll('script[type="application/ld+json"][data-schema-type]').forEach((existingScript) => {
    if (existingScript.dataset.schemaType === schema['@type'] && existingScript.dataset.schemaId !== schemaId) {
      existingScript.remove();
    }
  });
  document.querySelector(`script[data-schema-id="${schemaId}"]`)?.remove();
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.dataset.schemaId = schemaId;
  script.dataset.schemaType = schema['@type'];
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
};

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