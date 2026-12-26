import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { loadOffers } from './load-offers.mjs';
import english from '../src/data/mobileIpEnglish.json' with { type: 'json' };

const route = '/en/guides/mobile-ip-airplane-mode';

test('airplane mode guide: approved copy, artwork, affiliate links and EN fallbacks', async () => {
  const { OFFERS } = await loadOffers();
  for (const language of ['en', 'es', 'zh', 'ko']) {
    const html = await readFile('dist/' + language + '/guides/mobile-ip-airplane-mode/index.html', 'utf8');
    assert.ok(html.includes('<html lang="en"'));
    assert.ok(html.includes('rel="canonical" href="https://hopscup.tools' + route + '"'));
    assert.ok(html.includes((language === 'en' ? 'name="robots" content="index, follow,' : 'name="robots" content="noindex, follow"')));
    assert.ok(html.includes('<title>' + english.title + '</title>'));
    for (const key of ['description', 'keywords']) {
      assert.ok(html.includes('name="' + key + '" content="' + english[key] + '"'));
    }
    assert.ok(html.includes('property="og:image" content="https://hopscup.tools' + english.cover.src + '"'));
    const body = html.split('<header class="fallback-hero">')[1].split('<footer')[0];
    assert.equal(body.split('href="/en/proxy-vpn/luchshie-mobilnye-proksi"').length - 1, 2);
    assert.doesNotMatch(body, /[\u0400-\u04ff\u2013\u2014]|youtu\.be/iu);
    assert.ok(body.includes('href="/en/proxy-vpn/luchshie-proksi"'));
    assert.equal(body.split('rel="sponsored ').length - 1, 5);
    for (const id of ['p6', 'p3', 'p4']) {
      const url = OFFERS.find(item => item.id === id).url.replaceAll('&', '&amp;');
      assert.ok(body.includes('href="' + url + '" rel="sponsored '));
    }
    for (const url of ['https://ipinfo.io/', 'https://whoer.net/']) {
      assert.ok(body.includes('href="' + url + '" rel="noopener noreferrer"'));
    }
    for (const image of [english.cover, ...english.blocks.filter(block => block.type === 'image')]) {
      assert.ok(body.includes('src="' + image.src + '" alt="' + image.alt + '"'));
    }
    // en-mobile-ip-airplane-mode.txt from H1 through the last action, excluding editor notes.
    const copy = body.replace(/<[^>]+>/g, '').replaceAll('&#39;', "'").replaceAll('&amp;', '&').replace(/\s/g, '');
    assert.equal(createHash('sha256').update(copy).digest('hex'), '7dfbc66c57d2bbee5765e06a8c634ce4fcd246c570552b1aabb8e764b083dfa2');
  }
  for (const src of [english.cover.src, english.cover.previewSrc, ...english.blocks.filter(block => block.type === 'image').map(block => block.src)]) {
    assert.ok((await readFile('dist' + src)).length > 1000, src);
  }
});

test('English cards link existing airplane mode mentions to the new guide', async () => {
  for (const page of ['antidetect/gologin-mobile', 'antidetect/octo-browser-mobile', 'proxy-vpn/quattro-vpn', 'proxy-vpn/mobileproxy']) {
    const html = await readFile('dist/en/' + page + '/index.html', 'utf8');
    const body = html.split('<noscript>')[1].split('</noscript>')[0];
    const mentions = body.match(/airplane mode/gi);
    assert.ok(mentions, page);
    assert.equal(body.split('href="' + route + '"').length - 1, mentions.length, page);
  }
});
