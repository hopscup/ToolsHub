import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadOffers} from './load-offers.mjs';
import {partnerEditorialById, darkShoppingMetadata, getPartnerIntroduction} from '../src/data/partnerCardRefresh.js';
import {accountShopPages} from '../src/data/accountShopPages.js';
import {getServiceEditorialSections} from '../src/data/servicePresentation.js';
import {isIndexablePath, indexablePaths} from '../src/data/indexPolicy.js';
import {getExternalLinkRel} from '../src/lib/externalLinks.js';
import {normalizeCopy, staticServiceText} from './partner-copy-helpers.mjs';
const {OFFERS} = await loadOffers();
const fields = ['description', 'capabilities', 'pricing', 'bestFor', 'considerations', 'gettingStarted', 'verdict'];
const hash = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
const expected = {
  'st-dark': {route: '/account-shop/darkstore', copy: 'f0e5f7a39ed88166971a0970a0200f136e3f80c325688db384a2c2b42571c263', facts: '5d29df7ac75febb2641ca874ec80842d3b4857613783111c846bf255f8721c83'},
  p6: {route: '/proxy-vpn/mobileproxy', copy: 'fcf73024f979aa001ed5a18636da9fd2d64f6041f68b760b5a6d2175a67d4e00', facts: '0c8ed1f6b9d2e56ce5d652e3aca1de4d71f090e27fa6d969bce3c5b5460b3d83'},
  p3: {route: '/proxy-vpn/proxywing', copy: 'b93560cacbba64605fd1eab4a3e846db9636b10ba36439cbdef0fff4c79ee1ca', facts: 'eb910e6d59c44dfd92ce846edf629b0fba0bed6231bea45a632b9cc57ec9341e'},
};

test('three partner cards preserve the exact approved Russian editorial and current approved facts', () => {
  for (const [id, snapshot] of Object.entries(expected)) {
    const offer = OFFERS.find(offer => offer.id === id);
    assert.equal(hash(fields.map(key => [key, normalizeCopy(offer.editorial[key].ru)])), snapshot.copy, id);
    const {editorial, description, ...facts} = offer;
    assert.equal(hash(facts), snapshot.facts, id);
    assert.match(getExternalLinkRel(offer.url), /sponsored/);
    assert.doesNotMatch(JSON.stringify(partnerEditorialById[id]), /—/);
    for (const key of fields) assert.ok(partnerEditorialById[id][key].en.length > 0, `${id}: ${key}`);
  }
});

test('DarkShopping keeps its SEO and proxy descriptions stay independent from SEO', () => {
  const dark = accountShopPages.find(page => page.id === 'st-dark');
  assert.equal(dark.title.ru, 'DarkShopping: отзыв, аккаунты и почты, как покупать | Hopscup');
  assert.deepEqual(dark.title.en, darkShoppingMetadata.title.en);
  assert.equal(dark.description.ru, darkShoppingMetadata.description.ru);
  assert.equal(dark.heading.ru, 'DarkShopping для рабочих аккаунтов и почт');
  for (const id of ['p3', 'p6']) {
    const offer = OFFERS.find(offer => offer.id === id);
    assert.ok(offer.editorial.seoDescription.ru.startsWith('Обзор ' + offer.name));
    assert.ok(offer.editorial.seoDescription.en.startsWith('My ' + offer.name + ' review'));
    assert.notEqual(offer.editorial.seoDescription.ru, offer.editorial.description.ru);
  }
  assert.equal(getPartnerIntroduction(OFFERS.find(offer => offer.id === 'p2'), 'ru'), undefined);
  assert.equal(getPartnerIntroduction(OFFERS.find(offer => offer.id === 'p3'), 'es'), undefined);
});

test('partner capabilities, pricing and numbered getting started use common editorial sections', () => {
  for (const id of Object.keys(expected)) for (const language of ['ru', 'en']) {
    const offer = OFFERS.find(offer => offer.id === id);
    const sections = getServiceEditorialSections(offer, language);
    for (const key of ['capabilities', 'pricing', 'gettingStarted']) {
      const section = sections.find(section => section.key === key);
      assert.deepEqual(section.items, offer.editorial[key][language]);
      assert.equal(section.ordered, key === 'gettingStarted');
    }
    assert.equal(getPartnerIntroduction(offer, language), offer.editorial.description[language]);
  }
});

test('partner card static RU and EN include the author blocks and requested guide links once', async () => {
  assert.equal(indexablePaths.length, 101);
  for (const [id, snapshot] of Object.entries(expected)) for (const prefix of ['', '/en']) {
    const language = prefix ? 'en' : 'ru';
    const html = await readFile(`dist${prefix}${snapshot.route}/index.html`, 'utf8');
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
    const visibleText = staticServiceText(content);
    const intro = partnerEditorialById[id].description[language];
    const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
    assert.equal(visibleText.split(escape(normalizeCopy(intro))).length - 1, 1, snapshot.route);
    for (const key of fields) {
      const value = OFFERS.find(offer => offer.id === id).editorial[key][language];
      for (const text of Array.isArray(value) ? value : [value]) assert.ok(visibleText.includes(escape(normalizeCopy(text))), `${id}: ${key}`);
    }
    for (const link of partnerEditorialById[id].links) {
      assert.ok(content.includes(`href="${prefix}${link.href}"`));
      assert.ok(content.includes(escape(link.label[language])));
    }
    assert.ok(content.includes('data-editorial-section="gettingStarted"><h2>'));
    assert.ok(isIndexablePath(prefix + snapshot.route));
    assert.match(html, /name="robots" content="index, follow/);
  }
});
