import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parse, parseFragment } from 'parse5';
import { loadOffers } from './load-offers.mjs';
import { collectSitemapUrls } from './indexnow.mjs';
import copyById from '../src/data/antidetectEnglish.json' with { type: 'json' };
import { antidetectPages } from '../src/data/antidetectPages.js';
import { partnerEditorial7 } from '../src/data/partnerCardRefresh7.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';
import { getCatalogServiceFacts, getLocalizedEditorialLinks, getServiceFacts, getServiceSummaryFacts } from '../src/data/servicePresentation.js';

const { OFFERS } = await loadOffers();
const offers = Object.fromEntries(OFFERS.map(offer => [offer.id, offer]));
const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const attr = (node, key) => node.attrs?.find(item => item.name === key)?.value;
const text = node => node.value ?? (node.childNodes || []).map(text).join('');
const read = route => readFile('dist' + route + '/index.html', 'utf8');
const fallback = html => descendants(parseFragment(html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]));
const expectedHref = (href, locale) => locale !== 'en' && href === '/guides/best-cloud-phones' ? '/antidetect/kakoy-vybrat' : href;
const locales = ['en', 'es', 'zh', 'ko'];

test('EN antidetect cards use the exact approved editorial and SEO copy', () => {
  const json = JSON.stringify(copyById);
  assert.equal(Object.keys(copyById).length, 19);
  assert.equal(Object.values(copyById).filter(copy => copy.editorial).length, 11);
  assert.doesNotMatch(json, /[\u2013\u2014]/u);
  assert.equal(createHash('sha256').update(json).digest('hex'), '86df0690114185060a3147847d7318321e8aa57f12fcb2b507e546d78e0c6e90');
  for (const [id, copy] of Object.entries(copyById)) {
    const page = antidetectPages.find(page => page.id === id);
    assert.ok(copy.title.length <= 60 && copy.description.length <= 160, id);
    for (const locale of locales) {
      assert.equal(page.title[locale], copy.title, id);
      assert.equal(page.description[locale], copy.description, id);
      if (!copy.editorial) continue;
      const { links, ...fields } = copy.editorial;
      for (const [field, value] of Object.entries(fields)) assert.deepEqual(offers[id].editorial[field][locale], value, id + ' ' + field);
      assert.deepEqual(getLocalizedEditorialLinks(offers[id], locale).map(({ href, label }) => ({ href, label:label.en })), links.map(link => ({ ...link, href: expectedHref(link.href, locale) })));
      for (const key of ['capabilities','pricing','gettingStarted']) assert.deepEqual(offers[id].editorial[key].ru, []);
      assert.equal(getLocalizedEditorialLinks(offers[id], 'ru'), undefined);
    }
  }
  const old = partnerEditorial7['ant-gologin-mobile'].considerations;
  assert.deepEqual(offers['ant-gologin-mobile'].editorial.considerations.en, old.en.filter(line => line !== 'I needed a VPN to register.'));
  assert.deepEqual(offers['ant-gologin-mobile'].editorial.considerations.ru, old.ru);
});

test('published HTML for all 19 cards has the new metadata, blocks and EN links, but remains noindex', async () => {
  const sitemap = await collectSitemapUrls({ origin:'https://hopscup.tools', sitemapDir:'dist' });
  assert.equal(sitemap.length,103);
  for (const [id, copy] of Object.entries(copyById)) for (const locale of locales) {
    const route = `/${locale}/antidetect/${offers[id].slug}`;
    const html = await read(route);
    const nodes = descendants(parse(html));
    const meta = name => attr(nodes.find(node => node.tagName === 'meta' && [attr(node,'name'),attr(node,'property')].includes(name)), 'content');
    assert.equal(text(nodes.find(node => node.tagName === 'title')), copy.title, route);
    assert.equal(meta('description'), copy.description, route);
    assert.equal(meta('og:title'), copy.title, route);
    assert.equal(meta('twitter:description'), copy.description, route);
    assert.equal(meta('robots'), 'noindex, follow', route);
    assert.ok(!isIndexablePath(route) && !sitemap.includes('https://hopscup.tools' + route), route);
    if (!copy.editorial) continue;

    const body = fallback(html);
    const paragraph = value => body.filter(node => node.tagName === 'p' && text(node) === value);
    for (const line of [...copy.editorial.description.split('\n\n'),copy.editorial.verdict]) assert.equal(paragraph(line).length,1, route + ' ' + line);
    for (const [field,key] of [['capabilities','data-editorial-section'],['pricing','data-editorial-section'],['gettingStarted','data-editorial-section'],['bestFor','data-service-group'],['considerations','data-service-group']]) {
      const section = body.find(node => attr(node,key) === field);
      assert.deepEqual(descendants(section).filter(node => node.tagName === 'li').map(text), copy.editorial[field], route + ' ' + field);
    }
    for (const { href,label } of copy.editorial.links) {
      const link = body.find(node => node.tagName === 'a' && text(node) === label);
      assert.equal(attr(link,'href'), '/en' + expectedHref(href, locale), route + ' ' + label);
      assert.ok(!attr(link,'rel')?.includes('sponsored'));
    }
  }
});

test('antidetect catalogue facts keep the intended scope', () => {
  const expected = {
    'ant-multilogin': {freeProfiles:'5',tariffStartPrice:'from $11/mo',profiles100Price:'$40/mo',paymentMethods:'Visa/MC, Crypto'},
    'ant-morelogin': {tariffStartPrice:'from $9/mo',platforms:'Windows, macOS, Linux',paymentMethods:'Visa/MC, PayPal, Crypto'},
    'ant-morelogin-mobile': {trial:'100 free cloud phone minutes',paymentMethods:'Visa/MC, PayPal, Crypto'},
    'ant-bitbrowser': {profiles100Price:'$15/mo',platforms:'Windows, macOS',paymentMethods:'Visa/MC, PayPal, local wallets'},
    'ant-incogniton': {tariffStartPrice:'from $19.99/mo',profiles100Price:'$79.99/mo',paymentMethods:'Visa/MC, PayPal, Crypto'},
    'ant-vision': {freeTrial:'4-day free trial'},
    'ant-afina': {tariffStartPrice:'from $11/mo',profiles100Price:'$34/mo',platforms:'Windows, macOS',paymentMethods:'Visa/MC, Crypto'},
  };
  for (const [id, fields] of Object.entries(expected)) {
    const facts = Object.fromEntries(getCatalogServiceFacts(offers[id], 'en').map(({key,value}) => [key,value]));
    for (const [key,value] of Object.entries(fields)) assert.equal(facts[key],value,id+' '+key);
  }
  const dolphin = offers['ant-dolphin'];
  assert.equal(getCatalogServiceFacts(offers['ant-multilogin'],'ru').find(fact=>fact.key==='paymentMethods').value,'Visa/MC, SberPay, ЮMoney, Крипта');
  for (const offer of [dolphin, offers['ant-vision']]) {
    for (const facts of [getCatalogServiceFacts, getServiceFacts]) {
      assert.equal(facts(offer, 'en').find(fact => fact.key === 'paymentMethods').value, 'Visa/MC, Crypto');
    }
  }
  assert.equal(getServiceFacts(dolphin,'ru').find(fact=>fact.key==='paymentMethods').value,'Visa/MC, Мир/СБП, Крипта');
  assert.equal(getServiceFacts(offers['ant-incogniton'],'en').find(fact=>fact.key==='profiles100Price').label,'150 profiles');
  assert.equal(getServiceSummaryFacts(offers['ant-vision'],'en')[0].value,'4-day free trial');
  assert.ok(!getServiceFacts(offers['ant-vision'],'en').some(fact=>fact.key==='freeProfiles'));
  assert.ok(!getServiceFacts(offers['ant-morelogin'],'en').some(fact=>fact.key==='profiles100Price'));
});

test('AdsPower and desktop Octo Browser display the existing 100-profile prices on their tiles', () => {
  for (const [id, ru, en] of [
    ['ant-adspower', '$36/мес', '$36/mo'],
    ['ant-octo', '≈ €79/мес', '≈ €79/mo'],
  ]) {
    const offer = offers[id];
    assert.ok(offer.catalogExtraFacts.includes('profiles100Price'), id);
    for (const [language, price] of [['ru', ru], ['en', en]]) {
      assert.equal(getCatalogServiceFacts(offer, language).find(fact => fact.key === 'profiles100Price').value, price, id);
    }
  }
  assert.ok(!offers['ant-octo-mobile'].catalogExtraFacts?.includes('profiles100Price'));
});
