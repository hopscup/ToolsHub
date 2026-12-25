import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { loadOffers } from './load-offers.mjs';
import { getVisibleCatalogOffers } from '../src/lib/catalogLanguagePolicy.js';
import { matchesCatalogFilter } from '../src/lib/catalogCounts.js';
import { getQrOffers, getQrTileDetails } from '../src/lib/qrCatalog.js';
import { zarubQrDescription } from '../src/data/cryptoQrDetails.js';

const { OFFERS } = await loadOffers();
const zarub = OFFERS.find(offer => offer.id === 'zarub');
const fallback = async path => (await readFile('dist' + path + '/index.html', 'utf8')).match(/<noscript>([\s\S]*?)<\/noscript>/)[1];

test('QR links to the existing card without creating a second exchange or revealing EN cards', async () => {
  const qr = getQrOffers(OFFERS);
  assert.deepEqual(qr.map(o => o.id), ['prosto-exchange', 'antarctic-exchange', 'qr2pay-exchange', 'pgon-exchange', 'zarub']);
  assert.equal(qr.at(-1), zarub);
  assert.equal(zarub.category, 'Cards');
  assert.equal(getVisibleCatalogOffers(OFFERS, 'en').some(o => o.category === 'Cards'), false);
  assert.equal(OFFERS.filter(o => o.category === 'Crypto' && matchesCatalogFilter(o)).length, 6);
  assert.equal(qr.at(-2).qrDetails.countries.ru, 'Россия');
  for (const [lang, prefix] of [['ru', ''], ['en', '/en']]) {
    const landing = await fallback(prefix + '/crypto-exchange/qr-sbp');
    assert.deepEqual([...landing.matchAll(/data-service-summary="([^"]+)"/g)].map(m => m[1]), qr.map(o => o.id));
    const tile = landing.split('data-service-summary="zarub"')[1].split('</section>')[0];
    assert.ok(tile.includes('href="' + prefix + '/foreign-cards/zarub"'));
    assert.ok(tile.includes(zarubQrDescription[lang]));
    assert.equal(getQrTileDetails(zarub).countries[lang].split(', ').length, 13);
    assert.doesNotMatch(tile, /HOPS|\/crypto-exchange\/zarub/);
    assert.doesNotMatch(await fallback(prefix + '/crypto-exchange/obmen-kripty'), /data-service-summary="zarub"/);
    const page = await fallback(prefix + '/foreign-cards/zarub');
    assert.ok(page.includes('href="' + prefix + '/crypto-exchange/qr-sbp"'));
    assert.match(page, /<a [^>]*href="https:\/\/t\.me\/zarub_robot\?start=ref_PqBrBs"[^>]*rel="[^"]*sponsored/);
    assert.equal(zarub.cardStats.commission[lang], '3-7%');
    assert.equal(zarub.cardStats.paySystems[lang], lang === 'ru' ? 'Да' : 'Yes');
    assert.equal(zarub.cardStats.qrPayments[lang], lang === 'ru' ? 'За границей' : 'Abroad');
    assert.equal(zarub.editorial.description[lang].split('\n\n').length, 3);
    assert.match(zarub.editorial.capabilities[lang].at(-1), /QR.*13/);
    assert.ok(page.includes(zarub.editorial.pricing[lang][0]));
  }
});
