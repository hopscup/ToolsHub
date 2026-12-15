import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parse, parseFragment } from 'parse5';
import copyById from '../src/data/smsEnglish.json' with { type: 'json' };
import { getCatalogServiceFacts, getServiceEditorialLinks } from '../src/data/servicePresentation.js';
import { getExternalLinkRel } from '../src/lib/externalLinks.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';
import { loadOffers } from './load-offers.mjs';
import { collectSitemapUrls } from './indexnow.mjs';

const origin = 'https://hopscup.tools';
const { OFFERS } = await loadOffers();
const offers = Object.fromEntries(OFFERS.filter(offer => offer.category === 'SMS').map(offer => [offer.id, offer]));
const metadata = {
  'sms-hero': {
    title: 'HeroSMS review: SMS-Activate alternative | Hopscup',
    description: 'My HeroSMS review: cheap virtual numbers for ChatGPT, Discord, Telegram and other signups. How to pick a country by delivery rate and how to top up.',
  },
  'sms-fast': {
    title: 'SMS-Fast review: virtual numbers and rentals | Hopscup',
    description: 'SMS-Fast review: numbers from 190+ countries from about $0.12, a price list sorted by delivery rate, rentals from a day to a year, crypto payments.',
  },
  ...copyById,
};
const languages = ['en', 'es', 'zh', 'ko'];
const pathFor = (id, language) => `/${language}/sms-activators/${offers[id].slug}`;
const read = route => readFile(`dist${route}/index.html`, 'utf8');
const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const attr = (node, key) => node.attrs?.find(entry => entry.name === key)?.value;
const text = node => node.value ?? (node.childNodes || []).map(text).join('');
const fallback = html => descendants(parseFragment(html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]));

test('all seven heads preserve approved English copy and remain noindex in fallback languages', async () => {
  const json = JSON.stringify(copyById);
  assert.equal(Object.keys(copyById).length, 5);
  assert.doesNotMatch(JSON.stringify(metadata), /[\u2013\u2014]/u);
  assert.equal(createHash('sha256').update(json).digest('hex'), '63e9ff8ae97f7e5c10e83eccaae915b603b399466299dd430e915305c33e46de');
  const sitemap = await collectSitemapUrls({ origin, sitemapDir: 'dist' });
  for (const [id, copy] of Object.entries(metadata)) for (const language of languages) {
    const route = pathFor(id, language);
    const nodes = descendants(parse(await read(route)));
    const meta = key => attr(nodes.find(node => node.tagName === 'meta' && [attr(node, 'property'), attr(node, 'name')].includes(key)), 'content');
    assert.ok(copy.title.length <= 60 && copy.description.length <= 160, route);
    assert.equal(text(nodes.find(node => node.tagName === 'title')), copy.title, route);
    for (const key of ['og:title', 'twitter:title']) assert.equal(meta(key), copy.title, route);
    for (const key of ['description', 'og:description', 'twitter:description']) assert.equal(meta(key), copy.description, route);
    assert.equal(meta('robots'), 'noindex, follow', route);
    assert.ok(!isIndexablePath(route) && !sitemap.includes(origin + route), route);
  }
});

test('English 365-SMS heading and keywords describe SMS verification', async () => {
  const html = await read(pathFor('sms-365', 'en'));
  const keywords = descendants(parse(html)).find(node => node.tagName === 'meta' && attr(node, 'name') === 'keywords');
  assert.equal(attr(keywords, 'content'), '365-SMS review, 365 SMS virtual numbers, buy number for verification, SMS activation, registration number');
  assert.deepEqual(fallback(html).filter(node => node.tagName === 'h1').map(text), ['365-SMS: virtual numbers for SMS verification']);
});

test('five full editorials keep the approved paragraphs, lists and link captions in static HTML', async () => {
  for (const [id, { editorial }] of Object.entries(copyById)) for (const language of languages) {
    const route = pathFor(id, language);
    const nodes = fallback(await read(route));
    for (const line of [...editorial.description.split('\n\n'), editorial.verdict]) {
      assert.equal(nodes.filter(node => node.tagName === 'p' && text(node) === line).length, 1, `${route} ${line}`);
    }
    for (const [key, field] of [['data-editorial-section','capabilities'], ['data-editorial-section','pricing'], ['data-editorial-section','gettingStarted'], ['data-service-group','bestFor'], ['data-service-group','considerations']]) {
      const section = nodes.find(node => attr(node, key) === field);
      assert.ok(section, `${route} ${field}`);
      assert.deepEqual(descendants(section).filter(node => node.tagName === 'li').map(text), editorial[field], `${route} ${field}`);
    }
    for (const { href, label } of editorial.links) {
      assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === '/en' + href && text(node) === label && !attr(node, 'rel')?.includes('sponsored')), `${route} ${label}`);
    }
  }
});

test('HeroSMS and SMS-Fast apply the supplied English corrections and keep the Russian guide links', async () => {
  const hero = offers['sms-hero'];
  const fast = offers['sms-fast'];
  assert.match(hero.editorial.description.en, /signups on ChatGPT, Discord and similar services/);
  assert.ok(hero.editorial.capabilities.en.includes('Top up in euros, dollars or crypto.'));
  assert.ok(!hero.editorial.considerations.en.includes('For Claude, choose the same country as your proxy or VPN IP.'));
  assert.match(fast.editorial.description.en, /It is easy to pay with crypto, and you can rent a number for longer if you need more than one code\./);
  assert.deepEqual(fast.editorial.pricing.en, [
    'One-time numbers start at about $0.12 (RUB 10-11), for example a US number for ChatGPT. Popular services such as Telegram or WhatsApp cost more.',
    'Top up with crypto (BTC or USDT). Russian users can also pay by SBP or Mir card.',
    'Joining their Telegram channel adds a small bonus to your balance.',
  ]);
  assert.ok(fast.editorial.bestFor.en.includes('Everyday signups paid with crypto.'));
  assert.equal(fast.editorial.verdict.en, 'A convenient everyday option with crypto payments, many countries and honest delivery stats. It also rents out numbers when you need one for longer.');
  for (const offer of [hero, fast]) {
    assert.ok(getServiceEditorialLinks(offer, 'ru').some(({ href }) => href === '/guides/mnogo-rf-nomerov'));
    if (offer === hero) assert.ok(getServiceEditorialLinks(offer, 'ru').some(({ href }) => href === '/guides/claude-iz-rossii-bez-bana'));
    for (const language of languages) {
      const links = fallback(await read(pathFor(offer.id, language))).filter(node => node.tagName === 'a');
      assert.ok(links.some(link => attr(link, 'href') === '/en/guides/virtualnyj-nomer-dlya-registracii'));
      assert.ok(!links.some(link => /\/(?:claude-iz-rossii-bez-bana|mnogo-rf-nomerov)$/.test(attr(link, 'href') || '')));
    }
  }
});

test('SMS catalogue GEO and payment fields, and the 365-SMS referral, follow the approved scope', async () => {
  const fact = (offer, language, key) => getCatalogServiceFacts(offer, language).find(item => item.key === key)?.value;
  for (const [id, countries] of Object.entries({ 'sms-pool': 150, 'sms-grizzly': 180, 'sms-tiger': 260 })) {
    assert.equal(fact(offers[id], 'ru', 'geo'), `${countries}+ стран`);
    for (const language of languages) assert.equal(fact(offers[id], language, 'geo'), `${countries}+ countries`);
  }
  for (const offer of Object.values(offers)) {
    assert.doesNotMatch(fact(offer, 'en', 'paymentMethods'), /\b(?:SBP|Mir|RU cards)\b/i);
  }
  for (const id of ['sms-fast', 'sms-365']) {
    assert.equal(offers[id].details.paymentMethods.en, 'Visa/Mastercard, Crypto');
    assert.equal(fact(offers[id], 'en', 'paymentMethods'), offers[id].details.paymentMethods.en);
  }
  const url = offers['sms-365'].url;
  assert.equal(url, 'https://365sms.cc/?ref=37269');
  assert.equal(getExternalLinkRel(url), 'sponsored noopener noreferrer');
  for (const route of ['/sms-activators/365-sms', pathFor('sms-365', 'en'), '/guides/mnogo-rf-nomerov']) {
    const links = fallback(await read(route)).filter(node => node.tagName === 'a');
    assert.ok(links.some(node => attr(node, 'href') === url && attr(node, 'rel')?.includes('sponsored')), route);
  }
  const dialog = await readFile('src/components/CatalogToolsDialogs.tsx', 'utf8');
  assert.doesNotMatch(dialog, /365sms\.vip/);
  assert.equal(dialog.split(url).length - 1, 4);
});
