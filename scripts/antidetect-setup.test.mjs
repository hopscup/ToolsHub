import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import english from '../src/data/antidetectSetupEnglish.json' with { type: 'json' };
import assert from 'node:assert/strict';
import test from 'node:test';
import { antidetectSetupMeta, antidetectSetupCopy as copy, antidetectSetupAdditions as additions, getAntidetectGuideServices, resolveAntidetectGuideSegments, createAntidetectGuideChecklist } from '../src/data/antidetectSetupContent.js';
import { guidePages } from '../src/data/guidePages.js';
import { isAffiliateUrl } from '../src/lib/externalLinks.js';
import { loadOffers } from './load-offers.mjs';

const { OFFERS } = await loadOffers();

test('antidetect guide links resolve to the current OFFERS entries', () => {
  const services = getAntidetectGuideServices(OFFERS);
  for (const service of Object.values(services)) assert.equal(service.url, OFFERS.find(offer => offer.id === service.id).url);
  const free = resolveAntidetectGuideSegments(additions.free, services, true).filter(part => part.href);
  assert.deepEqual(free.map(part => part.href), ['/antidetect/adspower', '/antidetect/dolphin-anty', '/antidetect/gologin', '/antidetect/shardx', '/antidetect/donut-browser']);
  for (const part of resolveAntidetectGuideSegments(additions.proxy, services).filter(part => part.href)) assert.ok(isAffiliateUrl(part.href));
});

test('antidetect checklist has the requested sources and uses an internal ShardX link', () => {
  const checklist = createAntidetectGuideChecklist(OFFERS);
  assert.equal(checklist.items.length, 5);
  assert.deepEqual(checklist.sources.map(source => source.links.map(link => link.text)), [['AdsPower', 'Dolphin', 'ShardX'], ['Proxys World', 'ShardX', 'MobileProxy']]);
  assert.equal(checklist.sources[0].links[2].href, '/antidetect/shardx');
  assert.equal(checklist.action.href, '/antidetect');
  assert.equal(checklist.note.map(part => part.text).join(''), 'Промокод hopscup почти везде.');
});

test('antidetect article keeps fixed editorial dates and complete settings and screenshots', () => {
  const page = guidePages.find(page => page.id === 'guide-antidetect-setup');
  assert.equal(page.title.ru, 'Как настроить антидетект: Dolphin, AdsPower, ShardX | Hopscup');
  assert.equal(page.description.ru, 'Практическая настройка антидетект-браузера на примере Dolphin Anty, AdsPower и ShardX: прокси, WebRTC, часовой пояс, язык, геолокация и проверка отпечатка.');
  assert.equal(page.datePublished, '2026-09-06T21:36:58+03:00');
  assert.equal(page.dateModified, '2026-11-30');
  assert.equal(page.cover, antidetectSetupMeta.cover);
  assert.equal(copy.settings.length, 9);
  assert.equal(copy.screenshots.length, 5);
  assert.ok(copy.closing.includes('видео на 15 минут'));
  assert.ok(!/[—–]/.test(JSON.stringify([copy, additions])));
});

test('translated setup guide matches approved copy, assets and canonical across EN fallbacks', async () => {
  const page = guidePages.find(item => item.id === 'guide-antidetect-setup');
  assert.equal(page.hasEnglish, true);
  const route = '/en/guides/' + page.slug;
  for (const language of ['en', 'es', 'zh', 'ko']) {
    const html = await readFile(`dist/${language}/guides/${page.slug}/index.html`, 'utf8');
    assert.ok(html.includes('<html lang="en"'));
    assert.ok(html.includes('<link rel="canonical" href="https://hopscup.tools' + route + '"'));
    assert.ok(html.includes((language === 'en' ? 'name="robots" content="index, follow,' : 'name="robots" content="noindex, follow"')));
    assert.ok(html.includes('<title>' + english.seoTitle + '</title>'));
    assert.ok(html.includes('name="keywords" content="' + english.keywords + '"'));
    assert.ok(html.includes('name="description" content="' + english.description + '"'));
    assert.ok(html.includes('property="og:image" content="https://hopscup.tools' + english.cover.src + '"'));
    const body = html.split('<header class="fallback-hero">')[1].split('<nav aria-label="Site sections">')[0];
    assert.doesNotMatch(body, /[\u0400-\u04ff\u2013\u2014]|proxys\.world/iu);
    assert.equal(body.split('href="/en/guides/mobile-ip-airplane-mode"').length - 1, 3);
    assert.equal((body.match(/<dt>/g) || []).length, 9);
    assert.equal((body.match(/<figcaption>/g) || []).length, 5);
    assert.equal((body.match(/rel="sponsored /g) || []).length, 8);
    for (const { href } of english.copy.checkers) assert.ok(body.includes('href="' + href + '" rel="noopener noreferrer"'));
    for (const id of ['p1', 'p4', 'p6', 'ant-dolphin', 'ant-adspower']) {
      const offer = OFFERS.find(item => item.id === id);
      assert.ok(body.includes('href="' + offer.url.replaceAll('&', '&amp;') + '" rel="sponsored '));
    }
    // en-kak-nastroit-antidetect.txt, with captions and actions but without editor notes.
    const copy = body.replace(/<\/(p|h1|h2|h3|li|dt|dd|figcaption)>/g, ' ').replace(/<[^>]+>/g, '')
      .replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim();
    assert.equal(createHash('sha256').update(copy).digest('hex'), '8599a5cb45a869b6bc3a59577c9464a9af268513b6463b0f45bf363d00ba224e');
  }
  for (const image of [english.cover.src, english.cover.previewSrc, ...english.copy.screenshots.map(item => item.src)]) {
    assert.ok((await readFile('dist' + image)).length > 1000, image);
  }
  assert.ok((await readFile('dist/en/guides/index.html', 'utf8')).includes('href="' + route + '"'));
});
