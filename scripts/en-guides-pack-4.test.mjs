import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';
import {getIndexAlternates, getLanguageSwitchPath, isIndexablePath} from '../src/data/indexPolicy.js';
import {serviceOverviewArticles} from '../src/data/serviceOverviewArticles.js';
import {loadOffers} from './load-offers.mjs';

const {OFFERS} = await loadOffers();
const read = path => readFileSync('dist' + path + '/index.html', 'utf8');
const guides = [
  {slug: 'best-isp-proxies', buttons: 7, copy: 'c2230423073d16b34321c94b902a36e4b27404830ab319a19f0dbef9d571227a'},
  {slug: 'buy-proxies-with-crypto', buttons: 8, copy: '2e3c2265d8a4af895720be644d6c7dc2ccafb967b74f06df1f2e9c558a876576'},
];

for (const {slug, buttons, copy} of guides) {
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

  test(slug + ': supplied copy, table and service links', () => {
    const body = read('/en' + route).split('</h1>')[1].split('<nav aria-label="Site sections">')[0];
    assert.equal(body.match(/data-guide-stack/g)?.length, 1);
    assert.equal(body.match(/role="rowheader"/g)?.length, 8);
    assert.equal(body.match(/data-quick-pick/g)?.length, 1);
    assert.doesNotMatch(body, /<iframe|youtube\.com|HOPSCUP|<h2[^>]*>[^<]*<a /);
    const ctas = guide.blocks.filter(block => block.type === 'serviceCta');
    assert.equal(ctas.length, buttons);
    for (const {serviceId, text} of ctas) {
      const offer = OFFERS.find(item => item.id === serviceId);
      assert.ok(body.includes('href="' + (offer.enUrl || offer.url).replaceAll('&', '&amp;') + '" rel="sponsored noopener noreferrer">' + text + '</a>'), text);
      const review = '/en/proxy-vpn/' + offer.slug;
      const personal = slug === 'best-isp-proxies' ? ['p1', 'p3'].includes(serviceId) : serviceId !== 'p10';
      assert.ok(body.includes('href="' + review + '">' + (personal ? 'Read my review' : 'Read the review') + '</a>'));
      assert.equal(read(review).split('href="/en' + route + '"').length, 2, review);
    }
    for (const [, href] of body.matchAll(/href="(\/en\/[^"]+)"/g)) assert.ok(existsSync('dist' + href + '/index.html'), href);
    // Compare the supplied prose without Markdown, Try buttons or review labels.
    const normalized = body.replace(/<\/(p|h2|h3|th|td|li)>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ')
      .replace(/Try (?:ShardX|ProxyWing|Proxy-Seller|IPRoyal|NodeMaven|MobileProxy|Proxyline|Webshare|Proxys World) Read (?:my|the) review/g,'')
      .replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&').trim().replace(/\s+/g,' ');
    assert.equal(createHash('sha256').update(normalized).digest('hex'), copy);
  });

  test(slug + ': English discovery without leaking into other catalogues', () => {
    for (const path of ['/guides', '/proxy-vpn', '/guides/cheapest-residential-proxies']) {
      assert.ok(read('/en' + path).includes('href="/en' + route + '"'), path);
    }
    for (const prefix of ['', '/es', '/zh', '/ko']) {
      for (const path of ['', '/guides', '/proxy-vpn', '/proxy-vpn/luchshie-proksi']) {
        assert.ok(!read(prefix + path).includes(route), prefix + path);
      }
    }
  });
}

test('ISP prices and restrictions are updated in both languages', () => {
  for (const [prefix, price, seller, warning] of [
    ['', '2-3$ за IP в месяц', 'ISP 2,6-3$ за один айпи,', 'ISP-прокси могут плохо работать с WhatsApp, Telegram, криптобиржами и кошельками: сервис сам об этом предупреждает.'],
    ['/en', 'usually $2-3 per IP a month', 'ISP at $3 a month for one US IP or $2.60 for a German one,', 'WhatsApp, Telegram, crypto exchanges and wallets may not work well through its ISP proxies: the service warns about this itself.'],
  ]) {
    assert.ok(read(prefix + '/proxy-vpn/luchshie-proksi').includes(price));
    assert.ok(read(prefix + '/proxy-vpn/proxy-seller').includes(seller));
    assert.ok(read(prefix + '/proxy-vpn/proxys-io').includes(warning));
  }
  assert.ok(read('/en/proxy-vpn/luchshie-proksi').includes('href="/en/guides/best-isp-proxies"'));
});
