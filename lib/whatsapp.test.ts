import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GOOGLE_REVIEWS,
  HIGHLIGHT_ITEMS,
  LOOKBOOK_PHOTOS,
  MENU_TABS,
  PRESS_ARTICLES,
  RESTAURANT_INFO,
  SITE_COPY,
  SOCIAL_REELS,
  VENUE_GALLERY,
} from './menu-data';
import imageMetadata from './image-metadata.json';
import {
  buildPrivateEventWhatsAppUrl,
  buildQuickTableWhatsAppUrl,
  buildReservationWhatsAppUrl,
  countTabItems,
  DEFAULT_RESERVATION_MESSAGES,
  filterMenuCategories,
  findMatchesInOtherTabs,
  validatePrivateEventInquiry,
  WHATSAPP_BASE_URL,
} from './whatsapp';
import {
  generateFaqSchema,
  generateOrganizationSchema,
  generateRestaurantSchema,
  safeJsonLd,
} from './schema';
import { WEBMCP_SCHEMA } from './webmcp';

function collectStringsForKeys(
  node: unknown,
  allowedKeys: Set<string>,
  bucket: string[] = []
): string[] {
  if (!node || typeof node !== 'object') return bucket;
  if (Array.isArray(node)) {
    for (const entry of node) {
      collectStringsForKeys(entry, allowedKeys, bucket);
    }
    return bucket;
  }
  for (const [key, value] of Object.entries(node)) {
    if (allowedKeys.has(key) && typeof value === 'string') {
      bucket.push(value);
    } else if (typeof value === 'object' && value !== null) {
      collectStringsForKeys(value, allowedKeys, bucket);
    }
  }
  return bucket;
}

test('reservation WhatsApp link targets Al Posto Giusto across all 6 languages', () => {
  const urlEn = buildReservationWhatsAppUrl(undefined, 'en');
  assert.ok(urlEn.startsWith(`${WHATSAPP_BASE_URL}?text=`));
  assert.ok(urlEn.includes('351913975217'));
  const decodedEn = decodeURIComponent(urlEn.split('?text=')[1]);
  assert.match(decodedEn, /Al Posto Giusto/i);
  assert.match(decodedEn, /reserve a table/i);

  const urlIt = buildReservationWhatsAppUrl(undefined, 'it');
  const decodedIt = decodeURIComponent(urlIt.split('?text=')[1]);
  assert.match(decodedIt, /Al Posto Giusto/i);
  assert.match(decodedIt, /prenotare un tavolo/i);

  for (const lang of ['pt', 'en', 'it', 'fr', 'es', 'de'] as const) {
    assert.ok(DEFAULT_RESERVATION_MESSAGES[lang].includes('Al Posto Giusto'));
  }

  const quickUrl = buildQuickTableWhatsAppUrl(
    { date: '2026-12-20', time: '20:00', guests: 4 },
    'pt'
  );
  const decodedQuick = decodeURIComponent(quickUrl.split('?text=')[1]);
  assert.ok(decodedQuick.includes('4 pessoas'));
  assert.ok(decodedQuick.includes('2026-12-20'));
  assert.ok(decodedQuick.includes('20:00'));
});

test('group event validation catches empty names and invalid guest counts (8-60)', () => {
  assert.deepEqual(
    validatePrivateEventInquiry({
      name: '   ',
      occasion: 'Marina Group Dinner',
      guests: 12,
      preferredDate: '2026-12-20',
    }),
    { valid: false, errorField: 'name' }
  );

  assert.deepEqual(
    validatePrivateEventInquiry({
      name: 'Sofia Martins',
      occasion: 'Birthday Celebration',
      guests: 4,
      preferredDate: '',
    }),
    { valid: false, errorField: 'guests' }
  );

  assert.deepEqual(
    validatePrivateEventInquiry({
      name: 'Sofia Martins',
      occasion: 'Marina Group Dinner',
      guests: 16,
      preferredDate: '2026-12-22',
    }),
    { valid: true }
  );
});

test('private event WhatsApp URL encodes event details cleanly', () => {
  const url = buildPrivateEventWhatsAppUrl({
    name: 'Marco Rossi',
    occasion: 'Marina Group Dinner',
    guests: 16,
    preferredDate: '2026-12-22',
  });
  assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Marco Rossi'));
  assert.ok(decoded.includes('Marina Group Dinner'));
  assert.ok(decoded.includes('16 guests'));
  assert.ok(decoded.includes('2026-12-22'));
});

test('menu data contains exact Al Posto Giusto metadata, real prices, and zero legacy leaks', () => {
  const serialized = JSON.stringify({
    MENU_TABS,
    RESTAURANT_INFO,
    SITE_COPY,
    VENUE_GALLERY,
    GOOGLE_REVIEWS,
    LOOKBOOK_PHOTOS,
    PRESS_ARTICLES,
  });

  assert.equal(RESTAURANT_INFO.addressLine1, 'Passeio de Neptuno, Loja 7');
  assert.equal(RESTAURANT_INFO.postalCity, '1990-193 Lisboa');
  assert.equal(RESTAURANT_INFO.phoneRaw, '+351 913 975 217');
  assert.equal(RESTAURANT_INFO.whatsappNumber, '351913975217');
  assert.equal(RESTAURANT_INFO.email, 'alparmigianomarina@gmail.com');
  assert.equal(RESTAURANT_INFO.googleRating, '4.5');
  assert.equal(RESTAURANT_INFO.googleReviewCount, 512);
  assert.equal(RESTAURANT_INFO.theForkRating, '9.0');
  assert.equal(RESTAURANT_INFO.theForkReviewCount, 1622);
  assert.ok(GOOGLE_REVIEWS.length >= 6);

  for (const forbidden of [
    'cozinha da prata',
    'prata riverside',
    'marvila',
    'polvo',
    'bacalhau',
    'josé pinto',
    'épices',
    'epices',
    'marrak',
    'zenchef',
    'platzhalter',
  ]) {
    assert.equal(
      serialized.toLowerCase().includes(forbidden),
      false,
      `Found forbidden legacy string or placeholder: ${forbidden}`
    );
  }

  const enPtItSerialized = collectStringsForKeys(
    { MENU_TABS, RESTAURANT_INFO, SITE_COPY, VENUE_GALLERY, LOOKBOOK_PHOTOS, PRESS_ARTICLES },
    new Set(['en', 'pt', 'it'])
  )
    .join('\n')
    .toLowerCase();

  for (const leakedGerman of [
    'öffnungszeiten',
    'speisekarte',
    'alkoholfreies',
    'weißwein',
    'rotwein',
    'tisch reservieren',
    'holzkohle',
  ]) {
    assert.equal(
      enPtItSerialized.includes(leakedGerman),
      false,
      `Found leaked German string inside EN/PT/IT fields: ${leakedGerman}`
    );
  }

  const allItems = MENU_TABS.flatMap((t) => t.categories.flatMap((c) => c.items));
  assert.equal(allItems.find((i) => i.id === 'pasta-alla-forma')?.price, '15,00 €');
  assert.equal(allItems.find((i) => i.id === 'pizza-margherita')?.price, '8,50 €');
  assert.equal(allItems.find((i) => i.id === 'pizza-della-casa')?.price, '15,00 €');
  assert.equal(allItems.find((i) => i.id === 'lasagna-classica')?.price, '11,00 €');
  assert.equal(allItems.find((i) => i.id === 'cannoli-siciliani')?.price, '6,00 €');
  assert.equal(allItems.find((i) => i.id === 'aperol-spritz')?.price, '6,00 €');
});

test('menu search filtering and cross-tab lookup work accurately', () => {
  const pizzaMatches = filterMenuCategories('pizze', 'burrata', 'en');
  assert.equal(countTabItems(pizzaMatches), 1);

  const pastaMatches = filterMenuCategories('pasta-mains', 'grana padano', 'en');
  assert.equal(countTabItems(pastaMatches), 1);

  const emptyMatches = filterMenuCategories('pizze', 'nonexistentdishxyz', 'en');
  assert.equal(countTabItems(emptyMatches), 0);

  const crossMatches = findMatchesInOtherTabs('pizze', 'cannoli', 'en');
  assert.equal(crossMatches.length, 1);
  assert.equal(crossMatches[0].tabId, 'dolci');
  assert.equal(crossMatches[0].count, 1);
});

test('safeJsonLd escapes HTML-sensitive characters and schemas stay consistent', () => {
  const escaped = safeJsonLd({ text: '</script><img onerror=1 & \'test\'>' });
  assert.equal(escaped.includes('<'), false);
  assert.equal(escaped.includes('>'), false);
  assert.equal(escaped.includes('&'), false);
  assert.equal(escaped.includes("'"), false);

  const restaurantSchema = generateRestaurantSchema();
  assert.equal(restaurantSchema.telephone, '+351913975217');
  assert.equal(restaurantSchema.email, 'alparmigianomarina@gmail.com');
  assert.equal(restaurantSchema.address.streetAddress, 'Passeio de Neptuno, Loja 7');
  assert.equal(restaurantSchema.address.postalCode, '1990-193');
  assert.equal(restaurantSchema.aggregateRating.ratingValue, '4.5');
  assert.equal(restaurantSchema.aggregateRating.reviewCount, 512);

  const organizationSchema = generateOrganizationSchema();
  assert.ok(organizationSchema.logo.url.endsWith('/images/logo-fallback.jpg'));

  assert.equal(WEBMCP_SCHEMA.tools.length, 3);
  assert.deepEqual(
    WEBMCP_SCHEMA.tools.map((t) => t.name),
    ['inquire_private_event', 'search_digital_menu', 'open_table_reservation']
  );
});

test('all gallery, highlight, venue, and menu photo references exist in image-metadata.json', () => {
  const availableKeys = new Set(Object.keys(imageMetadata));

  assert.ok(availableKeys.has('/images/logo'), 'Missing image metadata for /images/logo');
  assert.ok(LOOKBOOK_PHOTOS.length >= 5);

  for (const photo of LOOKBOOK_PHOTOS) {
    assert.ok(
      availableKeys.has(photo.src),
      `Missing image metadata for LOOKBOOK_PHOTOS entry: ${photo.src}`
    );
  }

  for (const photo of VENUE_GALLERY) {
    assert.ok(
      availableKeys.has(photo.src),
      `Missing image metadata for VENUE_GALLERY entry: ${photo.src}`
    );
  }

  for (const item of HIGHLIGHT_ITEMS) {
    assert.ok(
      availableKeys.has(item.imageSrc),
      `Missing image metadata for HIGHLIGHT_ITEMS entry: ${item.imageSrc}`
    );
  }

  const allMenuItems = MENU_TABS.flatMap((t) => t.categories.flatMap((c) => c.items));
  const itemsWithPhotos = allMenuItems.filter((item) => Boolean(item.imageSrc));
  assert.ok(itemsWithPhotos.length >= 12);

  for (const item of itemsWithPhotos) {
    assert.ok(
      availableKeys.has(item.imageSrc!),
      `Missing image metadata for MENU_TABS item ${item.id}: ${item.imageSrc}`
    );
  }
});

test('press citations, social reels, FAQ schema, and editorial images stay valid and unique', () => {
  assert.equal(PRESS_ARTICLES.length, 7);

  const ids = new Set(PRESS_ARTICLES.map((a) => a.id));
  const urls = new Set(PRESS_ARTICLES.map((a) => a.url));
  assert.equal(ids.size, PRESS_ARTICLES.length);
  assert.equal(urls.size, PRESS_ARTICLES.length);

  for (const article of PRESS_ARTICLES) {
    assert.ok(article.url.startsWith('https://'), `Invalid press URL: ${article.url}`);
  }

  const restaurantSchema = generateRestaurantSchema();
  assert.equal(restaurantSchema.subjectOf.length, 7);

  const faqSchema = generateFaqSchema();
  assert.ok(faqSchema.mainEntity.length >= 3);

  const availableKeys = new Set(Object.keys(imageMetadata));
  for (const article of PRESS_ARTICLES) {
    if (article.imageSrc) {
      assert.ok(
        availableKeys.has(article.imageSrc),
        `Missing image metadata for PRESS_ARTICLES entry ${article.id}: ${article.imageSrc}`
      );
    }
  }

  assert.equal(SOCIAL_REELS.length, 4);
  for (const reel of SOCIAL_REELS) {
    assert.ok(
      availableKeys.has(reel.imageSrc),
      `Missing image metadata for SOCIAL_REELS entry ${reel.id}: ${reel.imageSrc}`
    );
    assert.ok(reel.url.startsWith('https://'), `Invalid social URL: ${reel.url}`);
  }

  // Enforce strict zero-duplicate image usage across all editorial sections
  const editorialImages = [
    '/images/pasta-shrimp-drinks',
    ...HIGHLIGHT_ITEMS.map((i) => i.imageSrc),
    ...LOOKBOOK_PHOTOS.map((i) => i.src),
    ...VENUE_GALLERY.map((i) => i.src),
    ...SOCIAL_REELS.map((i) => i.imageSrc),
    ...PRESS_ARTICLES.filter((a) => a.imageSrc).map((a) => a.imageSrc!),
    '/images/marina-window-grana',
    '/images/pizza-heart-wine',
  ];
  const uniqueEditorial = new Set(editorialImages);
  assert.equal(
    uniqueEditorial.size,
    editorialImages.length,
    `Duplicate editorial image detected: ${editorialImages.filter(
      (src, idx) => editorialImages.indexOf(src) !== idx
    )}`
  );
});
