import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { loadOffers } from './load-offers.mjs';
import { getLanguageSwitchPath, getCanonicalPath, isIndexablePath } from '../src/data/indexPolicy.js';
import { getProxyGuide } from '../src/data/proxyGuideContent.js';

const route = '/proxy-vpn/luchshie-proksi';
const target = '/en' + route;
const read = path => readFile('dist' + path + '/index.html', 'utf8');
const body = html => html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];

test('best proxies: translated copies, offer data, language switches and indexing', async () => {
  const { OFFERS } = await loadOffers();
  const { proxyGuideMeta: meta, proxyProviders, images } = getProxyGuide(OFFERS, true);
  assert.equal(getLanguageSwitchPath(route, 'en'), target);
  assert.equal(getLanguageSwitchPath(target, 'ru'), route);
  assert.equal(proxyProviders.length, 7);
  assert.equal(Object.keys(images).length, 10);
  for (const prefix of ['/en', '/es', '/zh', '/ko']) {
    const path = prefix + route;
    const html = await read(path);
    assert.equal(getCanonicalPath(path), target);
    assert.equal(isIndexablePath(path), prefix === '/en');
    for (const value of ['<html lang="en">', '<title>' + meta.title + '</title>', '<h1>' + meta.heading + '</h1>',
      'name="description" content="' + meta.description + '"', 'name="keywords" content="' + meta.keywords + '"',
      (prefix === '/en' ? 'name="robots" content="index, follow,' : 'name="robots" content="noindex, follow"'), 'rel="canonical" href="https://hopscup.tools' + target + '"']) {
      assert.ok(html.includes(value), path + ': ' + value);
    }
    const content = body(html);
    assert.doesNotMatch(content, /[\u0400-\u04ff\u2013\u2014]|HOPSCUPREZ|youtube-ferma|claude-iz-rossii-bez-bana|Webshare/i);
    const links = content.match(/<a [^>]+>/g);
    for (const provider of proxyProviders) {
      const offer = OFFERS.find(item => item.id === provider.id);
      assert.equal(provider.promoCode, offer.promoCode);
      assert.equal(provider.promoDiscount, offer.promoDiscount?.en);
      const tags = links.filter(a => a.replaceAll('&amp;', '&').includes('href="' + offer.url + '"'));
      assert.ok(tags.length >= 2 && tags.every(a => a.includes('sponsored')), provider.name);
    }
    for (const site of ['ipqualityscore.com','scamalytics.com']) {
      assert.ok(links.some(a => a.includes(site) && !a.includes('sponsored')));
    }
  }
  assert.match(body(await read(route)), /в списке выше/);
});

test('best proxies: link from home, catalog, translated articles and individual providers', async () => {
  for (const path of ['', '/guides', '/guides/antidetekt-na-telefone', '/guides/besplatnye-antidetekt-brauzery',
    '/guides/kak-nastroit-antidetect-brauzer', '/guides/mobile-ip-airplane-mode', '/proxy-vpn/luchshie-mobilnye-proksi',
    ...['proxywing','proxy-seller','proxy6','proxyline','proxys-io','proxyshard','mobileproxy','webshare'].map(slug => '/proxy-vpn/' + slug)]) {
    assert.ok(body(await read('/en' + path)).includes('href="' + target + '"'), path);
  }
});
