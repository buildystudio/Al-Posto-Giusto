import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT, LOCALES, MenuTabId } from './essence-content';
import {
  isSundayDate,
  getDefaultReservationDate,
  validateReservationForm,
  buildWhatsAppReservationUrl,
  buildWhatsAppEventUrl,
} from './essence-logic';

test('all 5 locales contain identical menu dish counts and exact prices', () => {
  const expectedCounts: Record<MenuTabId, number> = {
    starters: 5,
    share: 11,
    mains: 9,
    groups: 1,
    desserts: 2,
  };

  const ptPrices = (Object.keys(expectedCounts) as MenuTabId[]).flatMap((tab) =>
    CONTENT.pt.menu.items[tab].map((item) => `${item.id}:${item.price}`)
  );

  for (const { code } of LOCALES) {
    const localeData = CONTENT[code];
    assert.ok(localeData.hero.headline.length > 10, `${code} headline missing`);

    for (const tab of Object.keys(expectedCounts) as MenuTabId[]) {
      assert.equal(
        localeData.menu.items[tab].length,
        expectedCounts[tab],
        `${code} tab ${tab} dish count mismatch`
      );
    }

    const localePrices = (Object.keys(expectedCounts) as MenuTabId[]).flatMap((tab) =>
      localeData.menu.items[tab].map((item) => `${item.id}:${item.price}`)
    );
    assert.deepEqual(localePrices, ptPrices, `${code} prices differ from PT baseline`);
  }
});

test('isSundayDate detects Sundays accurately in UTC', () => {
  assert.equal(isSundayDate('2026-12-06'), true); // Sunday
  assert.equal(isSundayDate('2026-12-05'), false); // Saturday
  assert.equal(isSundayDate('2026-12-07'), false); // Monday
  assert.equal(isSundayDate('invalid'), false);
});

test('getDefaultReservationDate skips Sunday to Monday', () => {
  const sunday = new Date(2026, 11, 6, 12, 0, 0); // Dec 6, 2026 is Sunday
  assert.equal(getDefaultReservationDate(sunday), '2026-12-07');

  const friday = new Date(2026, 11, 4, 12, 0, 0); // Dec 4, 2026 is Friday
  assert.equal(getDefaultReservationDate(friday), '2026-12-04');
});

test('validateReservationForm enforces date, closed Sunday, time, and guest bounds', () => {
  const emptyResult = validateReservationForm({ date: '', time: '', guests: 0 });
  assert.equal(emptyResult.valid, false);
  assert.equal(emptyResult.errors.date, 'missingDate');
  assert.equal(emptyResult.errors.time, 'missingTime');
  assert.equal(emptyResult.errors.guests, 'invalidGuests');

  const sundayResult = validateReservationForm({
    date: '2026-12-06',
    time: '20:00',
    guests: 4,
  });
  assert.equal(sundayResult.valid, false);
  assert.equal(sundayResult.errors.date, 'sundayClosed');

  const tooManyGuests = validateReservationForm({
    date: '2026-12-05',
    time: '20:00',
    guests: 90,
  });
  assert.equal(tooManyGuests.valid, false);
  assert.equal(tooManyGuests.errors.guests, 'invalidGuests');

  const validResult = validateReservationForm({
    date: '2026-12-05',
    time: '20:00',
    guests: 6,
    notes: 'Esplanada',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('WhatsApp URL builders generate valid localized wa.me links', () => {
  for (const { code } of LOCALES) {
    const resUrl = buildWhatsAppReservationUrl(code, {
      date: '2026-12-05',
      time: '20:30',
      guests: 4,
      notes: 'Esplanada',
    });
    assert.ok(resUrl.startsWith('https://wa.me/351965554155?text='));
    assert.ok(decodeURIComponent(resUrl).includes('2026-12-05'));
    assert.ok(decodeURIComponent(resUrl).includes('20:30'));
    assert.ok(decodeURIComponent(resUrl).includes('Esplanada'));

    const eventUrl = buildWhatsAppEventUrl(code);
    assert.ok(eventUrl.startsWith('https://wa.me/351965554155?text='));
    assert.ok(decodeURIComponent(eventUrl).length > 50);
  }
});
