import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { getIndexAlternates, getLanguageSwitchPath, isIndexablePath } from '../src/data/indexPolicy.js';
import { serviceOverviewArticles } from '../src/data/serviceOverviewArticles.js';
import { loadOffers } from './load-offers.mjs';

const { OFFERS } = await loadOffers();
const read = path => readFileSync('dist' + path + '/index.html', 'utf8');
for (const [slug, category] of [['sms-activate-alternatives', '/sms-activators'], ['cheapest-residential-proxies', '/proxy-vpn']]) {
  const path = '/guides/' + slug;
  const guide = serviceOverviewArticles.find(article => article.slug === slug);
  test(slug + ': EN only, no localized duplicates in the index', () => {
    assert.equal(guide.enOnly, true);
    assert.equal(existsSync('dist' + path), false);
    assert.equal(getLanguageSwitchPath('/en' + path, 'ru'), '/guides');
    for (const prefix of ['', '/en', '/es', '/zh', '/ko']) {
      assert.equal(isIndexablePath(prefix + path), prefix === '/en');
      assert.deepEqual(getIndexAlternates(prefix + path), []);
      if (!prefix) continue;
      const html = read(prefix + path);
      assert.ok(html.includes('rel="canonical" href="https://hopscup.tools/en' + path + '"'));
      assert.doesNotMatch(html, /hreflang=|[\u2013\u2014а-яё]/iu);
      assert.ok(html.includes('<h1>' + guide.title + '</h1>'));
      const schema = JSON.parse(html.match(/id="structured-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
      const article = schema.find(item => item['@type'] === 'Article');
      assert.equal(article.image, 'https://hopscup.tools' + guide.cover.src);
      assert.equal(article.datePublished, guide.datePublished);
      assert.equal(article.dateModified, guide.dateModified);
      assert.equal(schema.some(item => item['@type'] === 'BreadcrumbList'), prefix === '/en');
    }
  });

  test(slug + ': all seven partner links and reciprocal English reviews', () => {
    const page = read('/en' + path);
    const buttons = guide.blocks.filter(block => block.type === 'serviceCta');
    assert.equal(buttons.length, 7);
    // The homepage rotates its four newest guides; home-page.test checks that selection.
    const inbound = ['/guides', category];
    for (const {serviceId, text} of buttons) {
      const offer = OFFERS.find(item => item.id === serviceId);
      assert.ok(page.includes('href="' + offer.url + '" rel="sponsored noopener noreferrer">' + text + '</a>'), text);
      const review = category + '/' + offer.slug;
      assert.ok(page.includes('href="/en' + review + '"'), review);
      inbound.push(review);
    }
    for (const route of inbound) {
      assert.ok(read('/en' + route).includes('href="/en' + path + '"'), route);
      assert.ok(!read(route).includes(slug), route);
    }
  });
}

test('AdsPower mobile support is shown in both phone guides and the platform list', () => {
  const offer = OFFERS.find(item => item.id === 'ant-adspower');
  assert.deepEqual(offer.platforms, ['Windows', 'macOS', 'Linux', 'Android', 'iOS']);
  for (const prefix of ['', '/en']) {
    const page = read(prefix + '/guides/antidetekt-na-telefone');
    assert.ok(page.includes('href="' + prefix + '/antidetect/adspower">AdsPower</a>'));
    assert.ok(page.includes(prefix ? 'AdsPower for Android and iPhone' : 'AdsPower для Android и iPhone'));
  }
});
