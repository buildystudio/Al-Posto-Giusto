import { MENU_TABS, PRESS_ARTICLES, RESTAURANT_INFO } from '@/lib/menu-data';

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/'/g, '\\u0027');
}

export function generateWebSiteSchema() {
  const baseUrl = RESTAURANT_INFO.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: `${RESTAURANT_INFO.brandName} ${RESTAURANT_INFO.city}`,
    url: baseUrl,
    inLanguage: ['pt', 'en', 'it', 'fr', 'es', 'de'],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/#menu?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateOrganizationSchema() {
  const baseUrl = RESTAURANT_INFO.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'Al Posto Giusto Lisboa',
    url: baseUrl,
    email: RESTAURANT_INFO.email,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/images/logo-fallback.jpg`,
      width: 1024,
      height: 1024,
    },
    sameAs: [
      RESTAURANT_INFO.instagramUrl,
      RESTAURANT_INFO.theForkUrl,
      RESTAURANT_INFO.restaurantGuruUrl,
    ],
    subjectOf: PRESS_ARTICLES.map((article) => ({
      '@type':
        article.kind === 'video'
          ? 'VideoObject'
          : article.kind === 'guide'
            ? 'WebPage'
            : 'Article',
      name: article.title,
      url: article.url,
      ...(article.dateIso ? { datePublished: article.dateIso } : {}),
      publisher: {
        '@type': 'Organization',
        name: article.outlet,
      },
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+351913975217',
      email: RESTAURANT_INFO.email,
      contactType: 'reservations',
      availableLanguage: [
        'Portuguese',
        'English',
        'Italian',
        'French',
        'Spanish',
        'German',
      ],
    },
  };
}

export function generateRestaurantSchema() {
  const baseUrl = RESTAURANT_INFO.siteUrl.replace(/\/$/, '');
  const pizzaTab = MENU_TABS.find((t) => t.id === 'pizze');
  const pastaTab = MENU_TABS.find((t) => t.id === 'pasta-mains');

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${baseUrl}/#localbusiness`,
    name: 'Al Posto Giusto',
    description:
      'Authentic Italian restaurant, pizzeria, and lounge bar at Marina Parque das Nações in Lisbon. Known for Pasta alla Forma tossed tableside inside a whole Grana Padano cheese wheel, artisan fior di latte pizzas, Sicilian pistachio cannoli, and waterfront terrace seating.',
    url: baseUrl,
    email: RESTAURANT_INFO.email,
    image: [
      `${baseUrl}/images/pasta-shrimp-drinks-fallback.jpg`,
      `${baseUrl}/images/marina-window-grana-fallback.jpg`,
      `${baseUrl}/images/pasta-alla-forma-fallback.jpg`,
      `${baseUrl}/images/pizza-trio-spread-fallback.jpg`,
      `${baseUrl}/images/lasagna-classica-fallback.jpg`,
      `${baseUrl}/images/interior-bar-fallback.jpg`,
    ],
    telephone: '+351913975217',
    servesCuisine: ['Italian', 'Pizza', 'Pasta', 'European'],
    priceRange: '€€',
    acceptsReservations: RESTAURANT_INFO.theForkUrl,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: RESTAURANT_INFO.googleRating,
      reviewCount: RESTAURANT_INFO.googleReviewCount,
      bestRating: '5',
      worstRating: '1',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: RESTAURANT_INFO.addressLine1,
      addressLocality: 'Lisboa',
      addressRegion: 'Lisboa',
      postalCode: '1990-193',
      addressCountry: 'PT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 38.7560384,
      longitude: -9.0942199,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '12:30',
        closes: '15:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '19:00',
        closes: '23:30',
      },
    ],
    sameAs: [
      RESTAURANT_INFO.instagramUrl,
      RESTAURANT_INFO.theForkUrl,
      RESTAURANT_INFO.restaurantGuruUrl,
    ],
    subjectOf: PRESS_ARTICLES.map((article) => ({
      '@type':
        article.kind === 'video'
          ? 'VideoObject'
          : article.kind === 'guide'
            ? 'WebPage'
            : 'Article',
      name: article.title,
      url: article.url,
      ...(article.dateIso ? { datePublished: article.dateIso } : {}),
      publisher: {
        '@type': 'Organization',
        name: article.outlet,
      },
    })),
    hasMenu: {
      '@type': 'Menu',
      name: 'Al Posto Giusto Menu (PT / EN / IT / FR / ES / DE)',
      hasMenuSection: [
        ...(pizzaTab?.categories ?? []).map((cat) => ({
          '@type': 'MenuSection',
          name: cat.title.en,
          hasMenuItem: cat.items.map((item) => ({
            '@type': 'MenuItem',
            name: item.name.en,
            description: item.description?.en,
            offers: {
              '@type': 'Offer',
              price: item.price.replace(/[^\d.,]/g, '').replace(',', '.'),
              priceCurrency: 'EUR',
            },
          })),
        })),
        ...(pastaTab?.categories ?? []).map((cat) => ({
          '@type': 'MenuSection',
          name: cat.title.en,
          hasMenuItem: cat.items.map((item) => ({
            '@type': 'MenuItem',
            name: item.name.en,
            description: item.description?.en,
            offers: {
              '@type': 'Offer',
              price: item.price.replace(/[^\d.,]/g, '').replace(',', '.'),
              priceCurrency: 'EUR',
            },
          })),
        })),
      ],
    },
  };
}

export function generateFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Where is Al Posto Giusto located and what are its opening hours?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Al Posto Giusto is located at Passeio de Neptuno, Loja 7 (1990-193 Lisboa) right on the Marina Parque das Nações waterfront. It is open Monday and Wednesday through Sunday for lunch (12:30–15:00) and dinner (19:00–23:30), and closed on Tuesdays.',
        },
      },
      {
        '@type': 'Question',
        name: 'What are Al Posto Giusto’s signature dishes?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Signature dishes include Pasta alla Forma (€15.00) prepared inside a whole Grana Padano cheese wheel with mushroom & truffle sauce, Lasagna Classica (€11.00), artisan fior di latte pizzas (€8.50–€15.00 including Pepperoni, Crudo Rucola, and Pizza della Casa with burrata), Tagliata di Manzo (€16.00), and homemade Sicilian cannoli (€6.00).',
        },
      },
      {
        '@type': 'Question',
        name: 'How can guests reserve a table at Al Posto Giusto?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Guests can book online with instant confirmation via TheFork (rated 9.0/10 across 1,622+ reviews) or contact the restaurant directly by phone and WhatsApp on +351 913 975 217.',
        },
      },
    ],
  };
}

export function generateNotFoundWebPageSchema() {
  const baseUrl = RESTAURANT_INFO.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Page Not Found — Al Posto Giusto Lisboa',
    url: `${baseUrl}/404`,
    isPartOf: {
      '@id': `${baseUrl}/#website`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/#menu?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}
