import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { loadOffers } from './load-offers.mjs';
import { isIndexablePath, indexablePaths, getIndexAlternates } from '../src/data/indexPolicy.js';
import { catalogPaymentText, isCatalogCategoryVisible, isCatalogOfferVisible, isCatalogFilterVisible, localizePageTitle } from '../src/lib/catalogLanguagePolicy.js';
import { getCatalogServiceFacts, getServiceFacts, serviceCategoryRoutes } from '../src/data/servicePresentation.js';

const { OFFERS } = await loadOffers();
const read = route => readFile('dist' + route + '/index.html', 'utf8');
const fallback = html => html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
const summary = (html, id) => fallback(html).split(`<section data-service-summary="${id}">`)[1]?.split('</section>')[0];

test('EN cutbacks leave existing pages readable but remove the specified index entries and navigation', async () => {
  const removed = ['/en/foreign-cards', '/en/foreign-cards/pgon', '/en/foreign-cards/zarub'];
  for (const route of removed) {
    assert.ok(!isIndexablePath(route));
    assert.ok(!indexablePaths.includes(route));
    assert.ok(isIndexablePath(route.slice(3)));
    assert.ok(!getIndexAlternates(route.slice(3)).some(x => x.language === 'en'));
  }
  const englishHidden = ['Cards', 'Social'];
  const offers = OFFERS.filter(offer => !isCatalogOfferVisible(offer, 'en'));
  for (const offer of offers) {
    assert.ok(isCatalogOfferVisible(offer, 'ru'));
    const route = '/en' + serviceCategoryRoutes[offer.category] + '/' + offer.slug;
    assert.match(await read(route), /name="robots" content="noindex, follow"/, route);
  }
  for (const category of englishHidden) {
    assert.ok(!isCatalogCategoryVisible(category, 'en'));
    const route = '/en' + serviceCategoryRoutes[category];
    assert.match(await read(route), /name="robots" content="noindex, follow"/, route);
    assert.ok(!fallback(await read(route)).includes('data-service-summary='));
  }
  const home = fallback(await read('/en'));
  assert.doesNotMatch(home, /href="\/en\/(?:foreign-cards|social-boost)(?:\/|")|data-home-task="cards"|accept rubles or SBP/);
  assert.match(fallback(await read('/')), /принимают рубли или СБП/);
});

test('EN catalogs keep Lumean and remove just the specified AI and VPS cards', async () => {
  assert.ok(summary(await read('/en/ai'), 'ai-lumean'));
  assert.ok(!summary(await read('/en/ai'), 'ai-syntx'));
  assert.ok(!summary(await read('/en/ai'), 'ai-polza'));
  assert.ok(!summary(await read('/en/vps'), 'vps-macloud'));
  assert.ok(summary(await read('/ai'), 'ai-syntx'));
  assert.ok(summary(await read('/ai'), 'ai-polza'));
  assert.ok(summary(await read('/vps'), 'vps-macloud'));
  assert.equal(isCatalogFilterVisible('USDTQR', 'en'), false);
  assert.equal(isCatalogFilterVisible('USDTQR', 'ru'), true);
});

test('EN payment chips omit local methods without changing the open service facts', () => {
  const examples = [
    ['Visa/Mastercard, SBP/Mir, Crypto', 'Visa/Mastercard, Crypto'],
    ['SBP or crypto', 'crypto'],
    ['Cash RUB/USD/EUR, bank directions, crypto', 'Cash USD/EUR, bank directions, crypto'],
    ['USDT or RUB via SBP through the wallet balance', 'USDT'],
    ['Russian bank card, Mir, SBP', ''],
  ];
  for (const [before, after] of examples) {
    assert.equal(catalogPaymentText(before, 'en'), after);
    assert.equal(catalogPaymentText(before, 'ru'), before);
  }
  const fast = OFFERS.find(offer => offer.id === 'sms-fast');
  const payment = facts => facts.find(fact => fact.key === 'paymentMethods').value;
  assert.equal(payment(getCatalogServiceFacts(fast, 'en')), 'Visa/Mastercard, Crypto');
  assert.equal(payment(getServiceFacts(fast, 'en')), 'Visa/Mastercard, Crypto');
  assert.equal(payment(getServiceFacts(fast, 'ru')), 'Visa/Mastercard, Крипта, СБП/RU карты');
});

test('EN title changes only the branding suffix', async () => {
  const title = 'Foo | Hopscup Tools';
  assert.equal(localizePageTitle(title, 'en'), 'Foo | Hopscup');
  assert.equal(localizePageTitle(title, 'ru'), title);
  assert.equal(localizePageTitle('Hopscup Tools: Foo', 'en'), 'Hopscup Tools: Foo');
  for (const route of ['/en/account-shop','/en/ai','/en/vps/vdsina','/en/foreign-cards/zarub']) {
    const html = await read(route);
    assert.doesNotMatch(html.match(/<title>(.*?)<\/title>/)[1], / \| Hopscup Tools$/);
  }
});
