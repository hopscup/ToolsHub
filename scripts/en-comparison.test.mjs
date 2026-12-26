import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { comparison } from '../src/data/antidetectOverviewContent.js';
import { getIndexAlternates, getLanguageSwitchPath, isIndexablePath } from '../src/data/indexPolicy.js';
import { isGuideVisible } from '../src/lib/catalogLanguagePolicy.js';
import { loadOffers } from './load-offers.mjs';

const route = '/guides/' + comparison.slug;
const html = path => readFileSync('dist' + path + '/index.html', 'utf8');

test('English-only comparison has a single indexable URL and no Russian copy', () => {
  assert.equal(isGuideVisible(comparison, 'ru'), false);
  assert.equal(existsSync('dist' + route), false);
  assert.equal(getLanguageSwitchPath('/en' + route, 'ru'), '/guides');
  for (const prefix of ['', '/en', '/es', '/zh', '/ko']) {
    assert.equal(isIndexablePath(prefix + route), prefix === '/en');
    assert.deepEqual(getIndexAlternates(prefix + route), []);
    if (!prefix) continue;
    const page = html(prefix + route);
    assert.ok(page.includes('<h1>' + comparison.title + '</h1>'));
    assert.ok(page.includes('rel="canonical" href="https://hopscup.tools/en' + route + '"'));
    assert.doesNotMatch(page, /hreflang=|[\u2013\u2014а-яё]/iu);
    assert.equal(page.match(/<table/g)?.length, 3);
  }
  // The homepage lists only the four newest articles.
  for (const path of ['/guides', '/antidetect', '/antidetect/kakoy-vybrat', '/guides/besplatnye-antidetekt-brauzery',
    ...['gologin', 'adspower', 'multilogin', 'dolphin-anty'].map(slug => '/antidetect/' + slug)]) {
    assert.ok(!html(path).includes(comparison.slug), path);
    assert.ok(html('/en' + path).includes('href="/en' + route + '"'), '/en' + path);
  }
});

test('Comparison calls to action retain offer URLs and partner disclosures', async () => {
  const { OFFERS } = await loadOffers();
  const page = html('/en' + route);
  const ctas = comparison.blocks.filter(block => block.type === 'serviceCta');
  assert.equal(ctas.length, 4);
  for (const {serviceId, text} of ctas) {
    const {url} = OFFERS.find(item => item.id === serviceId);
    const tag = page.split('href="' + url + '"')[1]?.split('</a>')[0];
    assert.ok(tag?.endsWith('>' + text), text);
    assert.equal(tag.includes('sponsored'), serviceId !== 'ant-multilogin');
  }
});
