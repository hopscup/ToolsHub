import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parseFragment } from 'parse5';
import { steamPages, steamHubEnglish } from '../src/data/steamPages.js';
import { vpsPages } from '../src/data/vpsPages.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';

const read = route => readFile('dist' + route + '/index.html', 'utf8');
const body = html => html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
const text = node => node.value ?? node.childNodes.map(text).join('');
const steam = '/en/steam-topup';
const vps = '/en/vps';
const aml = '/en/crypto-exchange/aml-proverka';
const cards = [
  ...steamPages.map(page => [steam + '/' + page.slug, page]),
  ...vpsPages.filter(page => page.slug !== 'macloud').map(page => [vps + '/' + page.slug, page]),
];

test('EN AML, Steam and visible VPS pages keep metadata limits, noindex and localized navigation', async () => {
  for (const route of [aml, steam, steam + '/kak-vygodno-popolnit-steam', vps, vps + '/kakoy-vps-vybrat', ...cards.map(([route]) => route)]) {
    const html = await read(route);
    assert.equal(isIndexablePath(route), false, route);
    assert.match(html, /name="robots" content="noindex, follow"/);
    assert.ok(html.match(/<title>(.+?)<\/title>/)[1].length <= 60, route);
    assert.ok(html.match(/name="description" content="([^"]+)"/)[1].length <= 160, route);
    assert.doesNotMatch(html, /\b(SBP|Mir|RUB|Sberbank|OZON|MaCloud)\b/i, route);
    assert.equal(body(html).match(/<h1>/g)?.length, 1, route);
    const content = body(html).replace(/<nav data-language-switcher.*?<\/nav>/, '');
    for (const [, href] of content.matchAll(/href="(\/[^"]*)"/g)) assert.match(href, /^\/en(?:\/|$)/, route);
  }
});

test('EN AML shows three steps and four result notes before the three services', async () => {
  const html = body(await read(aml));
  assert.match(html, /<h1>USDT AML check: how to check a wallet or transaction<\/h1>/);
  assert.doesNotMatch(html, /What this page includes|GEO:/);
  assert.equal(html.match(/Access:/g)?.length, 3);
  assert.equal(html.split('How to check</h2>')[1].split('</ol>')[0].match(/<li>/g)?.length, 3);
  assert.equal(html.split('What the result means</h2>')[1].split('</ul>')[0].match(/<li>/g)?.length, 4);
  assert.ok(html.indexOf('What the result means') < html.indexOf('data-service-summary'));
});

test('Steam payment summaries, guide and inline links use the EN copy', async () => {
  for (const route of [steam, steam + '/kak-vygodno-popolnit-steam']) {
    const html = body(await read(route));
    assert.equal(html.match(/Payment methods: Cards, crypto/g)?.length, 6);
    assert.match(html, /Payment methods: USDT<\/span>/);
    assert.ok(html.includes(steamHubEnglish.intro) && html.includes(steamHubEnglish.comparison));
  }
  assert.match(body(await read(steam + '/antarctic-wallet')), /USDT through the wallet balance/);
  for (const slug of ['playerok', 'ggsel']) {
    assert.ok(body(await read(steam + '/' + slug)).includes('href="/en/steam-topup/antarctic-wallet">Antarctic Wallet</a>'));
  }
  assert.ok(body(await read(steam + '/cs-money')).includes('href="/en/steam-topup/lis-skins">LIS-SKINS</a>'));
});

test('EN VPS order, four Aeza facts and VDSina destinations are language-specific', async () => {
  const ids = html => [...body(html).matchAll(/data-service-summary="vps-([^"]+)"/g)].map(match => match[1]);
  const html = await read(vps);
  assert.deepEqual(ids(html), ['aeza', 'spacecore', 'vdsina', 'xorek']);
  assert.deepEqual(ids(await read('/vps')), ['macloud', 'xorek', 'vdsina', 'spacecore', 'aeza']);
  assert.equal(body(html).match(/Payment methods: Cards, crypto/g)?.length, 4);
  for (const fact of ['11 locations: Europe, US, Russia', 'VPS, dedicated servers', 'from about €6 a month']) assert.ok(body(html).includes(fact));
  assert.ok(body(await read(vps + '/vdsina')).includes('href="https://vdsina.com/"'));
  assert.ok(body(await read('/vps/vdsina')).includes('href="https://vdsina.ru/?partner=fd6mvbusbj46"'));
  assert.ok(body(await read(vps + '/xorek')).includes('href="/en/vps/aeza">Aeza</a>'));
});

test('Full EN service copy reaches noscript and localized fields use English fallback', async () => {
  for (const [route, page] of cards) {
    if (!page.editorial.gettingStarted) continue;
    const html = await read(route);
    const copy = text(parseFragment(body(html)));
    assert.ok(html.includes('<title>' + page.title.en + '</title>'), route);
    assert.ok(html.includes('name="description" content="' + page.description.en + '"'), route);
    assert.ok(html.includes('<h1>' + page.heading.en + '</h1>'), route);
    for (const key of ['description', 'capabilities', 'pricing', 'bestFor', 'considerations', 'gettingStarted', 'verdict']) {
      const field = page.editorial[key];
      for (const lang of ['es', 'zh', 'ko']) assert.deepEqual(field[lang], field.en);
      for (const line of [field.en].flat().flatMap(line => line.split('\n\n'))) assert.ok(copy.includes(line), route + ' ' + key);
    }
    assert.ok(body(html).includes(page.id === 'vps-aeza' ? 'href="/en/vps/kakoy-vps-vybrat">Which VPS to choose' : 'href="/en/steam-topup">All Steam top-up options'));
  }
});
