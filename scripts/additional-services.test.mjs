import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { loadOffers } from './load-offers.mjs';
import { additionalServicePages } from '../src/data/additionalServicePages.js';
import { getPartnerIntroduction } from '../src/data/partnerCardRefresh.js';
import { getServiceFacts } from '../src/data/servicePresentation.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';
import { getVisibleCatalogOffers } from '../src/lib/catalogLanguagePolicy.js';
import { isAffiliateUrl } from '../src/lib/externalLinks.js';
import { homeStats } from '../src/lib/homeStats.js';

const { OFFERS } = await loadOffers();
const expected = {
  p10: ['https://iproyal.com/?r=hopscup', true],
  p9: ['https://go.nodemaven.com/hopscup', true],
  mirocard: ['https://mirocard.com/?invite=952mx5', true],
  'vpn-kryon': ['https://kryonvpn.com/?ref=UmUIhT', true],
  p8: ['https://www.webshare.io/?referral_code=yqhm3k5yrtxy', true],
};
const additions = OFFERS.filter(offer => Object.hasOwn(expected, offer.id));

test('new services retain their exact URLs, referral status and payment classifications', () => {
  assert.equal(additions.length, 5);
  assert.deepEqual(homeStats(additions, 0), { services: 5, rub: 3, guides: 0 });
  assert.deepEqual(getVisibleCatalogOffers(additions, 'en').map(o => o.id), ['p8', 'p9', 'p10', 'vpn-kryon']);
  for (const offer of additions) {
    assert.deepEqual([offer.url, isAffiliateUrl(offer.url)], expected[offer.id]);
    assert.ok(!offer.promoCode && !offer.details?.pros);
    if (offer.id === 'mirocard') {
      for (const [lang, no] of Object.entries({ ru: 'Нет', en: 'No', es: 'No', zh: 'No', ko: 'No' })) {
        assert.equal(offer.cardStats.cashback[lang], no);
        assert.equal(offer.cardStats.qrPayments[lang], no);
        assert.equal(offer.cardStats.type[lang], 'Visa/MC');
      }
    } else {
      assert.ok(!offer.cardStats?.cashback);
    }
    assert.doesNotMatch(JSON.stringify(offer), /[\u2013\u2014]/u);
  }
  const kryon = additions.find(o => o.id === 'vpn-kryon');
  assert.equal(getServiceFacts(kryon, 'en').find(f => f.key === 'devices').value, 'Up to 10');
  assert.match(getServiceFacts(kryon, 'ru').find(f => f.key === 'platforms').value, /браузеры$/);
});

test('direct pages use the full author introduction once, preserve English fallback and match the indexing policy', async () => {
  for (const { id, route, heading } of additionalServicePages) {
    const offer = additions.find(o => o.id === id);
    for (const lang of ['ru', 'en', 'es', 'zh', 'ko']) {
      const path = lang === 'ru' ? route : '/' + lang + route;
      const html = await readFile('dist' + path + '/index.html', 'utf8');
      const indexed = id === 'p9' && ['ru', 'en'].includes(lang);
      assert.equal(isIndexablePath(path), indexed);
      assert.ok(html.includes('<meta name="robots" content="' + (indexed ? 'index' : 'noindex') + ', follow'), path);
      assert.ok(html.includes('<h1>' + heading[lang] + '</h1>'), path);
      if (id === 'mirocard') {
        assert.ok(html.includes('href="' + offer.url + '" rel="sponsored noopener noreferrer"'), path);
      }
      const full = getPartnerIntroduction(offer, lang);
      assert.equal(full, offer.editorial.description[lang === 'ru' ? 'ru' : 'en']);
      assert.notEqual(full, offer.description[lang]);
      const first = full.split('\n\n')[0].replaceAll("'", '&#39;');
      assert.equal(html.split('<noscript>').pop().split(first).length - 1, 1, path);
    }
  }
});
