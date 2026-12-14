import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { cryptoQrLanding } from '../src/data/antarcticWallet.js';
import { getCryptoSubtitle } from '../src/data/cryptoSubtitles.js';
import { isCatalogFilterVisible, isCatalogOfferVisible, isCatalogRouteVisible } from '../src/lib/catalogLanguagePolicy.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';

const read = route => readFile(`dist${route}/index.html`, 'utf8');
const fallback = html => html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];

test('EN metadata and AI intro match the new editorial copy', async () => {
  const titles = {
    '/en/ai': 'AI tools and APIs: aggregators and open models | Hopscup',
    '/en/crypto-exchange/qr-sbp': 'Pay QR with crypto: Thailand, Vietnam, Russia | Hopscup',
    '/en/sms-activators': 'SMS activators and virtual numbers | Hopscup',
  };
  for (const [route, title] of Object.entries(titles)) {
    assert.ok(title.length <= 60);
    assert.ok((await read(route)).includes(`<title>${title}</title>`), route);
  }
  const ai = fallback(await read('/en/ai'));
  assert.match(ai, /<h1>AI tools: generation, voiceover and APIs<\/h1>/);
  assert.match(ai, /Generation: Higgsfield and Sogni\./);
  assert.match(ai, /APIs and coding: AgentRouter, A6API and Numes\./);
  assert.doesNotMatch(ai, /OmniRouter/i);
  assert.doesNotMatch(ai, /Generation: Syntx|coding: polza\.ai|some accept rubles/);
});

test('direct EN QR route has new copy without re-exposing the hidden tab or changing QR terms', async () => {
  assert.equal(isCatalogFilterVisible('USDTQR', 'en'), false);
  assert.equal(isCatalogRouteVisible(cryptoQrLanding.route, 'en'), false);
  assert.equal(isIndexablePath('/en' + cryptoQrLanding.route), false);
  assert.equal(getCryptoSubtitle('USDTQR', 'en'), 'Pay with crypto at the checkout by QR code in Russia and abroad');
  const qr = await read('/en' + cryptoQrLanding.route);
  const intro = 'Pay local QR codes with USDT in Thailand, Vietnam, Russia and other countries: the service converts crypto to local currency at the checkout.';
  assert.match(qr, /name="robots" content="noindex, follow"/);
  assert.ok(qr.includes(`<meta name="description" content="${intro}" />`));
  for (const text of [
    'Pay QR codes with crypto in Asia and Russia',
    intro,
    'PGON: pay QR codes with crypto in Russia and abroad, including Thailand, Vietnam and Indonesia, through a Telegram bot.',
    'Antarctic Wallet: QR payments from a USDT balance after Advanced KYC in Russia, Kazakhstan, Thailand, Vietnam, the Philippines, Cambodia, Laos and Mongolia.',
    'QR2Pay: Russia only, no KYC, a 3% fee, up to RUB 150,000 per payment.',
  ]) assert.ok(fallback(qr).includes(text), text);
  for (const route of ['/en/crypto-exchange', '/en/crypto-exchange/obmen-kripty']) {
    const body = fallback(await read(route));
    assert.ok(!body.includes(getCryptoSubtitle('None', 'en')), route);
    assert.doesNotMatch(body, /href="\/en\/crypto-exchange\/qr-sbp"/);
  }
});

test('EN homepage describes local crypto QR payments across the three countries', async () => {
  const text = 'Wallet AML checks, crypto cards and paying local QR codes with crypto in Thailand, Vietnam and Russia.';
  assert.ok(fallback(await read('/en')).includes(text));
  assert.ok(!fallback(await read('')).includes(text));
});

test('only EN listings omit the two Russia-specific guide cards; direct pages still exist', async () => {
  for (const [id, slug] of [
    ['guide-rf-numbers', 'mnogo-rf-nomerov'],
    ['guide-foreign-cards', 'zarubezhnaya-karta-s-popolneniem-rublyami'],
  ]) {
    const guide = { id, category: 'Guides' };
    assert.equal(isCatalogOfferVisible(guide, 'en'), false);
    assert.equal(isCatalogOfferVisible(guide, 'ru'), true);
    for (const route of ['/en/guides', '/en/guides/akkaunty-ip-gmail-kripta']) {
      assert.ok(!fallback(await read(route)).includes(`href="/en/guides/${slug}"`), route);
    }
    assert.ok(fallback(await read('/guides')).includes(`href="/guides/${slug}"`));
    assert.ok(fallback(await read('/en/guides/' + slug)));
  }
});
