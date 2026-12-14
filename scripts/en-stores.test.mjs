import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parse, parseFragment } from 'parse5';
import { isIndexablePath } from '../src/data/indexPolicy.js';
import { getCatalogServiceFacts } from '../src/data/servicePresentation.js';
import copyById from '../src/data/storeEnglish.json' with { type: 'json' };
import { getVisibleCatalogOffers, isCatalogFilterVisible, isCatalogOfferVisible } from '../src/lib/catalogLanguagePolicy.js';
import { collectSitemapUrls } from './indexnow.mjs';
import { loadOffers } from './load-offers.mjs';

const root = '/account-shop';
const origin = 'https://hopscup.tools';
const { OFFERS } = await loadOffers();
const offers = Object.fromEntries(OFFERS.filter(offer => offer.category === 'Stores').map(offer => [offer.id, offer]));
const order = ['st-dark', 'st1', 'st-ggsel', 'st-plati', 'st-lzt', 'st-funpay'];
const bots = ['bot-lachuga', 'bot-boloto', 'bot-taynik', 'bot-ahlis', 'bot-thegod', 'bot-crassus', 'bot-apel0sin', 'bot-apel0sin-market-2', 'bot-petrovich'];
const payments = {
  'st-dark': 'Visa/Mastercard, Crypto', st1: 'Crypto', 'st-ggsel': 'Visa/Mastercard',
  'st-plati': 'Visa/Mastercard, Crypto', 'st-lzt': 'Visa/Mastercard, Crypto', 'st-funpay': 'Crypto',
};
const metadata = {
  'st-dark': {
    title: 'DarkShopping review: Gmail and Discord accounts | Hopscup',
    description: 'My DarkShopping review: Gmail, Outlook, Discord and social accounts for work. How to pick a seller, what to do right after buying, crypto and card payments.',
  },
  ...copyById,
};
const read = route => readFile(`dist${route}/index.html`, 'utf8');
const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const attr = (node, name) => node?.attrs?.find(entry => entry.name === name)?.value;
const text = node => node.value ?? (node.childNodes || []).map(text).join('');
const fallback = html => descendants(parseFragment(html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]));
const meta = (nodes, key) => attr(nodes.find(node => node.tagName === 'meta' && [attr(node, 'property'), attr(node, 'name')].includes(key)), 'content');
const enRoute = id => '/en' + root + '/' + offers[id].slug;

test('English store catalogue has the specified order and excludes bots without changing Russian catalogue order', async () => {
  const idsFor = language => getVisibleCatalogOffers(OFFERS, language).filter(offer => offer.category === 'Stores').map(offer => offer.id);
  assert.deepEqual(idsFor('en'), order);
  assert.deepEqual(idsFor('ru'), ['st-dark', 'st1', 'st-ggsel', 'st-funpay', 'st-plati', 'st-lzt', ...bots]);
  assert.equal(isCatalogFilterVisible('Bot', 'en'), false);
  assert.equal(isCatalogFilterVisible('Bot', 'ru'), true);
  const sitemap = await collectSitemapUrls({ origin, sitemapDir: 'dist' });
  for (const id of bots) {
    assert.equal(isCatalogOfferVisible(offers[id], 'en'), false, id);
    assert.equal(meta(descendants(parse(await read(enRoute(id)))), 'robots'), 'noindex, follow', id);
    assert.ok(!sitemap.includes(origin + enRoute(id)), id);
  }
  for (const [prefix, language] of [['', 'ru'], ['/en', 'en']]) {
    const nodes = fallback(await read(prefix + root));
    const summaries = nodes.filter(node => attr(node, 'data-service-summary'));
    assert.deepEqual(summaries.map(node => attr(node, 'data-service-summary')), idsFor(language));
    if (language === 'en') for (const summary of summaries) {
      const id = attr(summary, 'data-service-summary');
      const value = getCatalogServiceFacts(offers[id], 'en').find(fact => fact.key === 'paymentMethods')?.value;
      assert.equal(value, payments[id], id);
      assert.ok(text(summary).includes(`Payment methods: ${value}`), id);
    }
  }
});

test('six approved English heads render verbatim, with English fallback and unchanged index policy', async () => {
  assert.equal(createHash('sha256').update(JSON.stringify(copyById)).digest('hex'), 'd464a267c97aaf81d82dccfd31af9aefba521ddbdd77656ec355c320e9506391');
  assert.doesNotMatch(JSON.stringify(metadata), /[\u2013\u2014]/u);
  const sitemap = await collectSitemapUrls({ origin, sitemapDir: 'dist' });
  for (const [id, copy] of Object.entries(metadata)) for (const language of ['en', 'es', 'zh', 'ko']) {
    const route = `/${language}${root}/${offers[id].slug}`;
    const nodes = descendants(parse(await read(route)));
    assert.ok(copy.title.length <= 60 && copy.description.length <= 160, route);
    assert.equal(text(nodes.find(node => node.tagName === 'title')), copy.title, route);
    for (const key of ['og:title', 'twitter:title']) assert.equal(meta(nodes, key), copy.title, route);
    for (const key of ['description', 'og:description', 'twitter:description']) assert.equal(meta(nodes, key), copy.description, route);
    const indexable = id === 'st-dark' && language === 'en';
    assert.equal(isIndexablePath(route), indexable, route);
    assert.equal(sitemap.includes(origin + route), indexable, route);
    if (indexable) assert.match(meta(nodes, 'robots'), /^index, follow\b/, route);
    else assert.equal(meta(nodes, 'robots'), 'noindex, follow', route);
  }
});

test('five full English editorials preserve all approved paragraphs, lists and links in static HTML', async () => {
  for (const [id, { editorial }] of Object.entries(copyById)) for (const language of ['en', 'es', 'zh', 'ko']) {
    const route = `/${language}${root}/${offers[id].slug}`;
    const nodes = fallback(await read(route));
    for (const line of [...editorial.description.split('\n\n'), editorial.verdict]) {
      assert.equal(nodes.filter(node => node.tagName === 'p' && text(node) === line).length, 1, `${route} ${line}`);
    }
    for (const field of ['capabilities', 'pricing', 'gettingStarted', 'bestFor', 'considerations']) {
      const section = nodes.find(node => (attr(node, 'data-editorial-section') || attr(node, 'data-service-group')) === field);
      assert.ok(section, `${route} ${field}`);
      assert.deepEqual(descendants(section).filter(node => node.tagName === 'li').map(text), editorial[field], `${route} ${field}`);
    }
    for (const { href, label } of editorial.links) {
      assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === '/en' + href && text(node) === label && !attr(node, 'rel')?.includes('sponsored')), `${route} ${label}`);
    }
  }
});

test('DarkShopping keeps the approved targeted edits and English links; LZT keeps a non-sponsored homepage link', async () => {
  const dark = offers['st-dark'].editorial;
  assert.equal(dark.pricing.en[0], 'Prices vary by seller. One Discord account I bought for about $0.40 (RUB 35) was over a year old.');
  assert.equal(dark.pricing.en[1], 'The cheapest listings have been less reliable in my experience, especially Discord accounts under about $0.20.');
  assert.equal(dark.considerations.en[0], 'The site is in Russian only. Browser translation works fine, and many listings are written in English anyway.');
  assert.equal(dark.gettingStarted.en[0], 'Register through the link and fund your balance with crypto or a card.');
  const nodes = fallback(await read(enRoute('st-dark')));
  const content = descendants(nodes.find(node => attr(node, 'data-service-content') === 'st-dark'));
  for (const node of content.filter(node => node.tagName === 'a' && attr(node, 'href')?.startsWith('/'))) {
    assert.match(attr(node, 'href'), /^\/en\//);
  }
  for (const [id, sponsored] of [['st-dark', true], ['st-lzt', false]]) {
    const nodes = fallback(await read(enRoute(id)));
    const cta = nodes.find(node => attr(node, 'data-service-cta') !== undefined);
    const link = descendants(cta).find(node => node.tagName === 'a');
    assert.equal(attr(link, 'href'), id === 'st-lzt' ? 'https://lzt.market/' : 'https://dark.shopping/category/view/gmail?p=95083');
    assert.equal(attr(link, 'rel').split(/\s+/).includes('sponsored'), sponsored);
  }
});
