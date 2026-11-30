import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { parse } from 'parse5';
import cards from './fixtures/partner-cards-7.json' with { type: 'json' };
import { loadOffers } from './load-offers.mjs';
import { isIndexablePath } from '../src/data/indexPolicy.js';
import { partnerMetadataById } from '../src/data/partnerCardRefresh.js';
import { getServiceFacts, splitServiceText } from '../src/data/servicePresentation.js';
import { getRuHeadMetadata } from '../src/lib/ruHeadMetadata.js';

const { OFFERS } = await loadOffers();
const offerById = id => OFFERS.find(offer => offer.id === id);
const facts = id => Object.fromEntries(getServiceFacts(offerById(id), 'ru').map(fact => [fact.key, fact.value]));
const languageCodes = ['ru', 'en', 'es', 'zh', 'ko'];
const readStatic = (route, code = 'ru') => readFile(`dist${code === 'ru' ? '' : '/' + code}${route}/index.html`, 'utf8');
const textOf = node => node.value ?? node.childNodes?.map(textOf).join('') ?? '';

test('batch 7 matches the approved Russian copy and adapts English with fallback', () => {
  for (const [id, card] of Object.entries(cards)) {
    const { editorial } = offerById(id);
    assert.equal(editorial.title.ru, card.title, id);
    assert.equal(editorial.seoDescription.ru, card.description, id);
    assert.deepEqual(getRuHeadMetadata(card.route, { title: card.title, description: card.description }), {
      title: card.title, description: card.description,
    });
    assert.ok(isIndexablePath(card.route), card.route);
    for (const [key, value] of Object.entries(card.editorial)) {
      assert.deepEqual(editorial[key].ru, value, `${id}: ${key}`);
      assert.ok(editorial[key].en.length, `${id}: ${key}`);
      for (const code of ['es', 'zh', 'ko']) assert.deepEqual(editorial[key][code], editorial[key].en);
    }
    assert.deepEqual(editorial.links.map(({ href, label }) => ({ href, label: label.ru })), card.links);
    const inline = editorial.considerations.ru.flatMap(text => splitServiceText(text, offerById(id), 'ru').filter(part => part.href));
    assert.deepEqual(inline, card.inlineLinks || [], id);
    assert.doesNotMatch(JSON.stringify(editorial), /[\u2013\u2014]/u);
  }
});

test('batch 7 titles appear in final head and social metadata in all locales', async () => {
  for (const [id, card] of Object.entries(cards)) for (const code of languageCodes) {
    const doc = parse(await readStatic(card.route, code));
    const head = doc.childNodes.find(node => node.nodeName === 'html').childNodes.find(node => node.nodeName === 'head');
    const meta = (attribute, name) => head.childNodes.find(node => node.attrs?.some(attr => attr.name === attribute && attr.value === name))?.attrs.find(attr => attr.name === 'content')?.value;
    const title = partnerMetadataById[id].title[code];
    const description = partnerMetadataById[id].description[code];
    assert.ok(title.length <= 60 && description.length <= 160, `${id}: ${code}`);
    assert.equal(textOf(head.childNodes.find(node => node.nodeName === 'title')), title);
    assert.equal(meta('property', 'og:title'), title);
    assert.equal(meta('name', 'twitter:title'), title);
    assert.equal(meta('name', 'description'), description);
    assert.equal(meta('property', 'og:description'), description);
    assert.equal(meta('name', 'twitter:description'), description);
  }
});

test('batch 7 retains approved links and separates the Apel0sin pricing prose from list items', async () => {
  for (const card of Object.values(cards)) {
    const html = await readStatic(card.route);
    for (const { href, label } of card.links) assert.ok(html.includes(`<a href="${href}">${label}</a>`), `${card.route}: ${href}`);
    for (const { href, text } of card.inlineLinks || []) assert.ok(html.includes(`<a href="${href}">${text}</a>`), `${card.route}: ${href}`);
  }
  const html = await readStatic(cards['bot-apel0sin'].route);
  const doc = parse(html, { scriptingEnabled: false });
  const findPricing = node => node.attrs?.some(attr => attr.name === 'data-editorial-section' && attr.value === 'pricing')
    ? node : node.childNodes?.map(findPricing).find(Boolean);
  const nodes = findPricing(doc).childNodes.filter(node => node.tagName);
  const [, intro, list, outro] = nodes;
  assert.deepEqual(nodes.map(node => node.tagName), ['h2', 'p', 'ul', 'p']);
  const { pricingIntro, pricing, pricingOutro } = cards['bot-apel0sin'].editorial;
  assert.equal(textOf(intro), pricingIntro);
  assert.deepEqual(list.childNodes.filter(node => node.tagName === 'li').map(textOf), pricing);
  assert.equal(textOf(outro), pricingOutro);
});

test('batch 7 changes the specified tile facts', () => {
  const octo = facts('ant-octo'), mobile = facts('ant-octo-mobile'), vmos = facts('ant-vmos-cloud');
  assert.equal(octo.tariffStartPrice, 'от ≈ €10/мес');
  assert.equal(octo.freeProfiles, '0');
  assert.equal(octo.profiles100Price, '≈ €79/мес');
  assert.equal(octo.platforms, 'Windows, macOS, Linux, iOS, Android');
  assert.equal(mobile.trial, 'Бесплатный тест был на старте, сейчас приложение входит в подписку Octo');
  assert.equal(mobile.control, 'С iPhone, iPad или Android');
  assert.equal(mobile.format, 'Антидетект-браузер для iOS и Android');
  assert.equal(vmos.tariffStartPrice, 'от $4.99 за 30 дней');
});

test('Octo short descriptions appear in both static catalogs and in desktop alternatives', async () => {
  for (const [code, index] of [['ru', 0], ['en', 1]]) {
    const desktop = ["Платный антидетект для ПК с отпечатками реальных устройств. В той же подписке есть приложения для iPhone и Android: на телефоне создаются браузерные профили, но это не клоны телефона с установкой приложений.","A paid desktop antidetect browser with fingerprints from real devices. The same subscription includes iPhone and Android apps that create browser profiles, not full phone clones that can run apps."][index];
    const mobile = ["Мобильная версия Octo Browser для iPhone, iPad и Android. На телефоне создаются браузерные профили со своими отпечатками и прокси.","Octo Browser for iPhone, iPad and Android. The mobile app creates browser profiles with their own fingerprints and proxies."][index];
    const catalog = await readStatic('/antidetect', code);
    for (const [id, copy] of [['ant-octo', desktop], ['ant-octo-mobile', mobile]]) {
      const summary = catalog.split(`<section data-service-summary="${id}">`)[1]?.split('</section>')[0];
      assert.ok(summary?.includes(`<p>${copy}</p>`), `${id}: ${code}`);
    }
    const ads = await readStatic('/antidetect/adspower', code);
    const alternatives = ads.split('<section data-service-alternatives>')[1]?.split('</section>')[0];
    assert.ok(alternatives?.includes(`<p>${desktop}</p>`), code);
    assert.equal(offerById('ant-octo-mobile').mobileDetails.format[code], code === 'ru'
      ? 'Антидетект-браузер для iOS и Android' : 'Antidetect browser for iOS and Android');
  }
});

test('Octo and GoLogin use Visa/MC and crypto only in all locales; SMS-Fast is unchanged', async () => {
  const expected = { ru: 'Visa/MC, Крипта', en: 'Visa/MC, Crypto', es: 'Visa/MC, cripto', zh: 'Visa/MC、加密货币', ko: 'Visa/MC, 암호화폐' };
  for (const id of ['ant-octo', 'ant-octo-mobile', 'ant-gologin-mobile', 'ant-gologin']) {
    const offer = offerById(id);
    assert.deepEqual(offer.details.paymentMethods, expected, id);
    for (const code of languageCodes) {
      const html = await readStatic('/antidetect/' + offer.slug, code);
      const staticOffer = html.match(/<div data-service-content="[^"]+">[\s\S]*?<\/noscript>/)?.[0];
      assert.ok(staticOffer?.includes(`<dd>${expected[code]}</dd>`), `${id}: ${code}`);
      assert.doesNotMatch(staticOffer, /Мир|СБП|\b(?:Mir|SBP)\b/iu);
    }
  }
  assert.deepEqual(offerById('sms-fast').details.paymentMethods, {
    ru: 'Visa/Mastercard, Крипта, СБП/RU карты',
    en: 'Visa/Mastercard, Crypto, SBP/RU cards',
  });
});
