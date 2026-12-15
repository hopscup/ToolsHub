import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { parse } from 'parse5';
import cards from './fixtures/partner-cards-6.json' with { type: 'json' };
import { loadOffers } from './load-offers.mjs';
import { partnerMetadataById } from '../src/data/partnerCardRefresh.js';
import { getRuHeadMetadata } from '../src/lib/ruHeadMetadata.js';
import { getExternalLinkRel } from '../src/lib/externalLinks.js';
import { getServiceFacts, splitServiceText } from '../src/data/servicePresentation.js';
import { guidePages } from '../src/data/guidePages.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';

const { OFFERS } = await loadOffers();
const getOffer = id => OFFERS.find(offer => offer.id === id);
const dist = route => readFile(`dist${route}/index.html`, 'utf8');
const head = html => parse(html).childNodes.find(node => node.nodeName === 'html').childNodes.find(node => node.nodeName === 'head');
const metadata = (nodes, key, value) => nodes.find(node => node.attrs?.some(attr => attr.name === key && attr.value === value));

test('batch 6 preserves the supplied Russian copy and adapts EN with fallback', () => {
  for (const [id, card] of Object.entries(cards)) {
    const offer = getOffer(id);
    assert.equal(offer.editorial.title.ru, card.title);
    assert.equal(offer.editorial.seoDescription.ru, card.description);
    for (const [key, value] of Object.entries(card.editorial)) {
      assert.deepEqual(offer.editorial[key].ru, value, id + ': ' + key);
      assert.ok(offer.editorial[key].en.length);
      for (const code of ['es', 'zh', 'ko']) assert.deepEqual(offer.editorial[key][code], offer.editorial[key].en);
    }
    const displayed = getRuHeadMetadata(card.route, { title: partnerMetadataById[id].title.ru, description: partnerMetadataById[id].description.ru });
    assert.deepEqual(displayed, { title: card.title, description: card.description });
    assert.deepEqual(offer.editorial.links.map(({ href, label }) => ({ href, label: label.ru })), card.links);
    assert.doesNotMatch(JSON.stringify(offer.editorial), /[\u2013\u2014]/);
    assert.ok(isIndexablePath(card.route));
  }
  const ads = getOffer('ant-adspower');
  assert.deepEqual(splitServiceText(ads.editorial.considerations.ru[0], ads, 'ru').filter(part => part.href), [
    { text: 'ShardX', href: '/antidetect/shardx' },
  ]);
});

test('static head and share metadata include the approved values without changing H1', async () => {
  const headings = {
    'sms-hero': 'HeroSMS для недорогих номеров и большого объёма',
    'sms-fast': 'SMS Fast для повседневных активаций и аренды номеров',
    'ant-adspower': 'AdsPower для мультиаккаунтинга и большого количества профилей',
    'ant-dolphin': 'Dolphin Anty для повседневной работы с аккаунтами',
  };
  for (const [id, card] of Object.entries(cards)) for (const code of ['ru','en','es','zh','ko']) {
    const html = await dist((code === 'ru' ? '' : '/' + code) + card.route);
    const nodes = head(html).childNodes;
    const value = (attr, key) => metadata(nodes, attr, key)?.attrs.find(attr => attr.name === 'content')?.value;
    const expected = code === 'ru' ? card : {title: partnerMetadataById[id].title.en, description: partnerMetadataById[id].description.en};
    assert.equal(nodes.find(node => node.nodeName === 'title').childNodes[0].value, expected.title);
    assert.equal(value('property', 'og:title'), expected.title);
    assert.equal(value('name', 'twitter:title'), expected.title);
    assert.equal(value('name', 'description'), expected.description);
    assert.equal(value('property', 'og:description'), expected.description);
    assert.equal(value('name', 'twitter:description'), expected.description);
    if (code === 'ru') assert.ok(html.includes('<h1>' + headings[id] + '</h1>'), id);
  }
});

test('Dolphin and AdsPower facts change only where requested; SMS-Fast uses the new sponsored link', async () => {
  const dolphin = getOffer('ant-dolphin'), ads = getOffer('ant-adspower'), sms = getOffer('sms-fast');
  const facts = offer => Object.fromEntries(getServiceFacts(offer, 'ru').map(fact => [fact.key, fact.value]));
  assert.equal(facts(dolphin).freeProfiles, '3');
  assert.equal(dolphin.profiles100Price.ru, '≈ $89/мес');
  assert.equal(dolphin.tariffStartPrice.ru, 'от ≈ $10/мес');
  assert.equal(ads.details.paymentMethods.ru, 'Visa/MC, Крипта');
  assert.equal(sms.details.paymentMethods.ru, 'Visa/Mastercard, Крипта, СБП/RU карты');
  assert.equal(getOffer('sms-hero').details.geo.ru, '180+ стран');
  assert.equal(sms.url, 'https://smsfast.vip/?ref=1100157');
  assert.match(getExternalLinkRel(sms.url), /\bsponsored\b/);
  for (const route of ['/sms-activators/sms-fast','/guides/claude-iz-rossii-bez-bana','/guides/virtualnyj-nomer-dlya-registracii']) {
    const html = await dist(route);
    assert.doesNotMatch(html, /smsfast\.pro/);
    assert.ok(html.includes('href="' + sms.url + '" rel="sponsored noopener noreferrer"'), route);
  }
});

test('only articles with updated Dolphin figures receive the new date', async () => {
  assert.equal(guidePages.find(page => page.slug === 'besplatnye-antidetekt-brauzery').dateModified, '2026-12-15');
  const changed = ['kak-nastroit-antidetect-brauzer','shardx-obzor','youtube-ferma'];
  for (const slug of changed) assert.equal(guidePages.find(page => page.slug === slug).dateModified, '2026-11-30', slug);
  const virtualNumber = await dist('/guides/virtualnyj-nomer-dlya-registracii');
  assert.doesNotMatch(virtualNumber, /Малайз/u);
  assert.ok(virtualNumber.includes('Подходящие страны меняются каждый день, поэтому берите ту, у которой сейчас самый высокий процент доходимости.'));
  assert.ok(virtualNumber.includes('с таким номером и даже со слабым айпи'));
  assert.equal(guidePages.find(page => page.slug === 'virtualnyj-nomer-dlya-registracii').dateModified,'2026-11-11');
});
