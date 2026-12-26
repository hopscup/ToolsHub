import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';
import {getIndexAlternates, getLanguageSwitchPath, isIndexablePath} from '../src/data/indexPolicy.js';
import {serviceOverviewArticles} from '../src/data/serviceOverviewArticles.js';
import {loadOffers} from './load-offers.mjs';

const {OFFERS} = await loadOffers();
const read = path => readFileSync('dist' + path + '/index.html', 'utf8');
const ordinary = new Set(['ant-donut', 'ant-shardx', 'ant-multilogin', 'ant-duoplus']);

const guides = [
  {
    slug: 'gologin-alternatives', buttons: 7, tables: 1,
    copy: 'd535f881bc8a1ba80f8116532e2e2fe795615ae2e3b0aef5a5996b0527749740',
    inbound: ['/antidetect/gologin', '/antidetect/gologin-mobile', '/guides/adspower-vs-gologin-vs-multilogin-vs-dolphin-anty'],
  },
  {
    slug: 'best-cloud-phones', buttons: 4, tables: 2,
    copy: 'b697e8c96ea1e5c379c1769f672eb2c123f890b6da0cbcb60ae8493f314ad188',
    inbound: ['/guides/antidetekt-na-telefone', ...['geelark', 'morelogin', 'morelogin-mobile', 'duoplus', 'vmos-cloud'].map(slug => '/antidetect/' + slug)],
  },
];

for (const {slug, buttons, tables, copy, inbound} of guides) {
  const guide = serviceOverviewArticles.find(item => item.slug === slug);
  const route = '/guides/' + slug;
  const url = 'https://hopscup.tools/en' + route;
  test(slug + ': only English indexed, self canonical, article image and dates', () => {
    assert.equal(guide.enOnly, true);
    assert.ok(!existsSync('dist' + route));
    assert.equal(getLanguageSwitchPath('/en' + route, 'ru'), '/guides');
    for (const prefix of ['/en', '/es', '/zh', '/ko']) {
      const page = read(prefix + route);
      assert.equal(isIndexablePath(prefix + route), prefix === '/en');
      assert.deepEqual(getIndexAlternates(prefix + route), []);
      assert.match(page, /<html lang="en"/);
      assert.ok(page.includes('rel="canonical" href="' + url + '"'));
      assert.ok(page.includes('name="robots" content="' + (prefix === '/en' ? 'index, follow,' : 'noindex, follow"')));
      assert.doesNotMatch(page, /hreflang=|[\u0400-\u04ff\u2013\u2014]|\[object Object\]/);
      assert.ok(page.includes('<h1>' + guide.title + '</h1>'));
      const schema = JSON.parse(page.match(/id="structured-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
      const article = schema.find(item => item['@type'] === 'Article');
      assert.equal(article.image, 'https://hopscup.tools' + guide.cover.src);
      assert.ok(page.includes('property="og:image" content="' + article.image + '"'));
      assert.ok(page.includes('name="twitter:image" content="' + article.image + '"'));
      assert.equal(article.datePublished, guide.datePublished);
      assert.equal(article.dateModified, guide.dateModified);
      if (prefix === '/en') assert.ok(schema.some(item => item['@type'] === 'BreadcrumbList'));
    }
  });

  test(slug + ': original copy, tables, service links and disclosure', () => {
    const body = read('/en' + route).split('</h1>')[1].split('<nav aria-label="Site sections">')[0];
    assert.equal(body.match(/<table/g)?.length, tables);
    assert.equal(body.match(/data-quick-pick/g)?.length, 1);
    assert.doesNotMatch(body, /<iframe|youtube\.com|promo code/i);
    const comparison = 'AdsPower vs GoLogin vs Multilogin vs Dolphin Anty in detail';
    if (slug === 'gologin-alternatives') assert.ok(body.includes(comparison));
    if (slug === 'best-cloud-phones') {
      assert.match(body, /<h2 id="do-i-need-multilogin-for-cloud-phones">Do I need Multilogin for cloud phones\?<\/h2>\s*<p><a href="\/en\/antidetect\/multilogin">Multilogin<\/a> has them too\./);
    }
    // The supplied text excludes the separate comparison link and Markdown formatting.
    const normalized = body.replace(/<\/(p|h2|h3|th|td|li)>/g, ' ').replace(/<[^>]+>/g, '')
      .replace(comparison, '').replaceAll('&#39;', "'").trim().replace(/\s+/g, ' ');
    assert.equal(createHash('sha256').update(normalized).digest('hex'), copy);
    const ctas = guide.blocks.filter(block => block.type === 'serviceCta');
    assert.equal(ctas.length, buttons);
    for (const {serviceId, text} of ctas) {
      const offer = OFFERS.find(item => item.id === serviceId);
      const rel = (ordinary.has(serviceId) ? '' : 'sponsored ') + 'noopener noreferrer';
      assert.ok(body.includes('href="' + (offer.enUrl || offer.url) + '" rel="' + rel + '">' + text + '</a>'), text);
    }
    for (const [, href] of body.matchAll(/href="(\/en\/[^"]+)"/g)) assert.ok(existsSync('dist' + href + '/index.html'), href);
  });

  test(slug + ': English cross-links without duplicates or leaks to older locales', () => {
    for (const path of ['/guides', '/antidetect', ...inbound]) {
      assert.equal(read('/en' + path).split('href="/en' + route + '"').length, 2, path);
      for (const prefix of ['', '/es', '/zh', '/ko']) {
        if (!prefix && path.startsWith('/guides/adspower-vs-')) {
          assert.ok(!existsSync('dist' + path));
          continue;
        }
        assert.ok(!read(prefix + path).includes(route), prefix + path);
      }
    }
  });
}

test('Localized service facts and category count', () => {
  assert.ok(read('').includes('<dt>категорий сервисов</dt><dd>10</dd>'));
  assert.ok(read('/antidetect/duoplus').includes('от $1.7/мес + время запуска'));
  assert.ok(read('/en/antidetect/duoplus').includes('from $1.70/mo plus runtime'));
  for (const prefix of ['', '/en']) {
    assert.ok(read(prefix + '/antidetect/geelark').includes('Visa/MC, PayPal, Apple Pay, Google Pay'));
    assert.ok(read(prefix + '/antidetect/donut-browser').includes('href="https://donutbrowser.com/' + (prefix ? '' : 'ru/') + '"'));
  }
});
