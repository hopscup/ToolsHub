import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {loadOffers} from './load-offers.mjs';
import {getMobileProxyComparison} from '../src/data/mobileProxyComparison.js';
import {getCanonicalPath, getLanguageSwitchPath, isIndexablePath} from '../src/data/indexPolicy.js';

const route = '/proxy-vpn/luchshie-mobilnye-proksi';
const {OFFERS} = await loadOffers();
const {meta, providers} = getMobileProxyComparison(OFFERS, true);
const read = path => readFile('dist' + path + '/index.html', 'utf8');
const body = html => html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];

test('mobile proxy comparison has an English source and three noindex fallbacks', async () => {
  for (const language of ['en', 'es', 'zh', 'ko']) {
    const path = '/' + language + route;
    const html = await read(path);
    assert.equal(getCanonicalPath(path), '/en' + route);
    assert.equal(isIndexablePath(path), language === 'en');
    for (const value of ['<html lang="en">', '<title>' + meta.title + '</title>', '<h1>' + meta.heading + '</h1>',
      'name="description" content="' + meta.description + '"', 'name="keywords" content="' + meta.keywords + '"',
      (language === 'en' ? 'name="robots" content="index, follow,' : 'name="robots" content="noindex, follow"'), 'rel="canonical" href="https://hopscup.tools/en' + route + '"']) {
      assert.ok(html.includes(value), path + ': ' + value);
    }
    const content = body(html);
    assert.doesNotMatch(content, /[\u0400-\u04ff\u2013\u2014]/);
    for (const href of ['/en/proxy-vpn/mobileproxy', '/en/proxy-vpn/luchshie-proksi', '/en/guides/mobile-ip-airplane-mode']) {
      assert.ok(content.includes('href="' + href + '"'));
    }
    const links = content.match(/<a [^>]+>/g);
    for (const id of ['p6','p3','p4']) {
      const offer = OFFERS.find(item => item.id === id);
      assert.equal(providers.find(item => item.id === id).url, offer.url);
      assert.equal(links.filter(tag => tag.replaceAll('&amp;', '&').includes('href="' + offer.url + '"') && tag.includes('sponsored')).length, 3);
    }
  }
  assert.equal(getCanonicalPath(route), route);
  assert.ok(isIndexablePath(route));
});

test('switching languages stays on the mobile comparison in both directions', async () => {
  for (const [from, language, to] of [[route, 'en', '/en' + route], ['/en' + route, 'ru', route]]) {
    assert.equal(getLanguageSwitchPath(from, language), to);
    assert.ok(body(await read(from)).includes(`href="${to}" lang="${language}"`));
  }
});

test('English comparison is linked from existing guide and review copy', async () => {
  for (const path of ['/en', '/en/guides', '/en/proxy-vpn/mobileproxy', '/en/proxy-vpn/proxy-seller',
    '/en/guides/mobile-ip-airplane-mode', '/en/guides/besplatnye-antidetekt-brauzery', '/en/guides/kak-nastroit-antidetect-brauzer']) {
    assert.ok(body(await read(path)).includes('href="/en' + route + '"'), path);
  }
});
