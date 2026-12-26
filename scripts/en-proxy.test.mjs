import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parse, parseFragment } from 'parse5';
import { loadOffers } from './load-offers.mjs';
import { collectSitemapUrls } from './indexnow.mjs';
import copyById from '../src/data/proxyEnglish.json' with { type: 'json' };
import { getCatalogServiceFacts, getServiceEditorialLinks, getServiceFacts } from '../src/data/servicePresentation.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';

const { OFFERS } = await loadOffers();
const offers = Object.fromEntries(OFFERS.filter(offer => offer.subCategory === 'Proxy').map(offer => [offer.id,offer]));
const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const attr = (node,key) => node.attrs?.find(attr => attr.name === key)?.value;
const text = node => node.value ?? (node.childNodes || []).map(text).join('');
const read = route => readFile('dist' + route + '/index.html', 'utf8');
const fallback = html => descendants(parseFragment(html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]));
const indexed = new Set(['p1','p3','p4','p6']);
const languages = ['en','es','zh','ko'];

test('proxy heads use the exact approved titles and descriptions, with no change to index policy', async () => {
  const json = JSON.stringify(copyById);
  assert.equal(Object.keys(copyById).length,7);
  assert.equal(Object.values(copyById).filter(copy=>copy.editorial).length,3);
  assert.doesNotMatch(json,/[\u2013\u2014]/u);
  assert.equal(createHash('sha256').update(json).digest('hex'),'ed9b55da1b9d0d84f4ef03b7d630d72a7561b82480f46811f4cb7934715daa8e');
  const origin = 'https://hopscup.tools';
  const urls = await collectSitemapUrls({origin,sitemapDir:'dist'});
  assert.equal(urls.length,103);
  for (const [id,copy] of Object.entries(copyById)) for (const language of languages) {
    const route = `/${language}/proxy-vpn/${offers[id].slug}`;
    const page = await read(route);
    const nodes = descendants(parse(page));
    const meta = name => attr(nodes.find(node=>node.tagName==='meta' && [attr(node,'property'),attr(node,'name')].includes(name)), 'content');
    const indexable = language==='en' && indexed.has(id);
    assert.ok(copy.title.length<=60 && copy.description.length<=160,id);
    assert.equal(text(nodes.find(node=>node.tagName==='title')),copy.title,route);
    for (const name of ['og:title','twitter:title']) assert.equal(meta(name),copy.title,route);
    for (const name of ['description','og:description','twitter:description']) assert.equal(meta(name),copy.description,route);
    assert.equal(indexable,isIndexablePath(route));
    assert.equal(urls.includes(origin+route),indexable);
    assert.equal(meta('robots').startsWith('index, follow'),indexable,route);
  }
});

test('new proxy editorials render every paragraph, list item and EN link without rewriting the copy', async () => {
  for (const [id,copy] of Object.entries(copyById).filter(([,copy])=>copy.editorial)) for (const language of languages) {
    const route = `/${language}/proxy-vpn/${offers[id].slug}`;
    const nodes = fallback(await read(route));
    for (const line of [...copy.editorial.description.split('\n\n'),copy.editorial.verdict]) {
      assert.equal(nodes.filter(node=>node.tagName==='p' && text(node)===line).length,1,route+' '+line);
    }
    for (const [key,field] of [['data-editorial-section','capabilities'],['data-editorial-section','pricing'],['data-editorial-section','gettingStarted'],['data-service-group','bestFor'],['data-service-group','considerations']]) {
      const section = nodes.find(node=>attr(node,key)===field);
      assert.deepEqual(descendants(section).filter(node=>node.tagName==='li').map(text),copy.editorial[field],route+' '+field);
    }
    for (const { href,label } of copy.editorial.links) {
      const link = nodes.find(node=>node.tagName==='a' && text(node)===label);
      assert.equal(attr(link,'href'),'/en'+href,route+' '+label);
      assert.ok(!attr(link,'rel')?.includes('sponsored'));
    }
  }
});

test('EN proxy cards omit hidden card links and keep payment tiles and facts consistent', async () => {
  for (const offer of Object.values(offers)) {
    const route = '/en/proxy-vpn/' + offer.slug;
    const links = fallback(await read(route)).filter(node=>node.tagName==='a').map(node=>attr(node,'href'));
    assert.ok(!links.some(href=>/^\/(?:en\/)?foreign-cards(?:\/|$)/.test(href)),route);
    const payment = getCatalogServiceFacts(offer,'en').find(fact=>fact.key==='paymentMethods');
    assert.doesNotMatch(payment?.value || '',/\b(?:SBP|Mir)\b|СБП|Мир/i,route);
    if (['p2', 'p5', 'p6', 'p7'].includes(offer.id)) {
      assert.equal(payment.value, 'Visa/Mastercard, Crypto', route);
      assert.equal(getServiceFacts(offer, 'en').find(fact => fact.key === 'paymentMethods').value, payment.value, route);
    }
  }
  assert.ok(getServiceEditorialLinks(offers.p1,'ru').some(link=>link.href==='/foreign-cards/zarub'));
  assert.ok(!getServiceEditorialLinks(offers.p1,'en').some(link=>link.href==='/foreign-cards/zarub'));
  const geo = offer=>getServiceFacts(offer,'ru').find(fact=>fact.key==='geo')?.value;
  assert.equal(geo(offers.p6),'50+ стран');
  assert.equal(geo(offers.p3),'190+ стран');
  assert.equal(offers.p3.details.types.en,'IPv4, ISP, Residential, Mobile');
  assert.equal(offers.p2.details.types.ru,'IPv4, IPv6, общие IPv4, MTProto');
  assert.equal(offers.p7.details.paymentMethods.ru,'Visa/Mastercard, СБП/Мир, Криптовалюта');
});

test('final EN copy has consistent proxy facts and the residential code stays out of metadata and previews', async () => {
  const wing = offers.p3.editorial;
  assert.ok(wing.capabilities.en.includes('190+ countries.'));
  assert.ok(!wing.capabilities.en.includes('200+ countries.'));
  assert.ok(wing.capabilities.ru.includes('200+ стран.'));
  const shardx = offers.p1.editorial;
  assert.equal(shardx.gettingStarted.en[0],'Register through the link and deposit at least $5 using crypto, Visa or PayPal.');
  assert.match(shardx.verdict.en,/If you have crypto, Visa or PayPal,/);
  assert.ok(!shardx.pricing.en.some(line=>line.startsWith('Datacenter IPv4 costs around')));
  const world = await read('/en/proxy-vpn/proxys-io');
  const catalogue = await read('/en/proxy-vpn');
  assert.doesNotMatch(world.split('</head>')[0],/HOPSCUPREZ/);
  assert.doesNotMatch(catalogue,/HOPSCUPREZ/);
  assert.ok(fallback(world).some(node=>node.tagName==='li' && text(node).includes('HOPSCUPREZ')));
});
