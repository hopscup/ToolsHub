import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { access, readFile, stat } from 'node:fs/promises';
import { antidetectOverviewArticles, createAntidetectOverviewContent } from '../src/data/antidetectOverviewContent.js';
import { guidePages } from '../src/data/guidePages.js';
import { antidetectPages } from '../src/data/antidetectPages.js';
import { guideCatalog } from '../src/data/guideCatalog.js';
import { getExternalLinkRel } from '../src/lib/externalLinks.js';
import { loadOffers } from './load-offers.mjs';

const { OFFERS } = await loadOffers();
test('ShardX service card links to the detailed review through shared editorial data', () => {
  const expected = {
    href: '/guides/shardx-obzor',
    label: {
      ru: 'Подробный обзор ShardX с проверкой на утечки',
      en: 'Detailed ShardX review with leak checks',
    },
  };
  for (const language of ['es', 'zh', 'ko']) expected.label[language] = expected.label.en;
  assert.deepEqual(antidetectPages.find(page => page.id === 'ant-shardx').editorial.setupGuide, expected);
  assert.deepEqual(OFFERS.find(offer => offer.id === 'ant-shardx').editorial.setupGuide, expected);
});
for (const source of antidetectOverviewArticles.filter(page => !page.enOnly)) {
  test(`${source.id}: shared metadata, full content and catalogue route`, () => {
    const page = guidePages.find(page => page.id === source.id);
    assert.equal(page.title.ru, source.seoTitle);
    assert.equal(page.heading.ru, source.title);
    assert.equal(page.description.ru, source.description);
    assert.equal(page.datePublished, '2026-11-11');
    assert.equal(page.dateModified, source.id === 'guide-free-antidetect' ? '2026-12-16' : '2026-11-30');
    assert.ok(!/[—–]/.test(JSON.stringify(source)));
    assert.ok(!/\(Ссылки?:|Выноска \(warning\)|ССЫЛКА НА РОЛИК/.test(JSON.stringify(source.blocks)));
    assert.ok(source.blocks.filter(block => block.type === 'heading').every(block => source.headingIds[block.text]));
    assert.equal(guideCatalog.find(item => item.id === source.id).route, `/guides/${source.slug}`);
    assert.ok(OFFERS.some(offer => offer.id === source.id && offer.category === 'Guides'));
    assert.deepEqual(page.articleBlocks, source.blocks);
    assert.equal(getExternalLinkRel(source.video.url), 'noopener noreferrer');
  });

  test(`${source.id}: live OFFERS links, checklist and lightweight covers`, async () => {
    const { article, checklist } = createAntidetectOverviewContent(source, OFFERS);
    assert.ok(!JSON.stringify({ article, checklist }).includes('serviceId'));
    assert.equal(checklist.items.length, 5);
    assert.equal(checklist.action.href, '/antidetect');
    assert.equal(checklist.note.map(part => part.text).join(''), 'Промокод hopscup почти везде.');
    for (const id of ['p1', 'p3', 'p6', 'p7']) {
      const url = OFFERS.find(offer => offer.id === id).url;
      assert.ok(JSON.stringify({ article, checklist }).includes(url));
      assert.match(getExternalLinkRel(url), /sponsored/);
    }
    const updated = OFFERS.map(offer => offer.id === 'p3' ? { ...offer, url: 'https://example.test/?ref=changed' } : offer);
    assert.ok(JSON.stringify(createAntidetectOverviewContent(source, updated)).includes('https://example.test/?ref=changed'));
    assert.throws(() => createAntidetectOverviewContent(source, OFFERS.filter(offer => offer.id !== 'p3')), /Missing antidetect overview article service: p3/);
    for (const image of [source.cover, source.catalogCover]) {
      await access('public' + image.src);
      assert.ok((await stat('public' + image.src)).size < 100_000);
      assert.equal(image.width / image.height, 16 / 9);
    }
  });
}

test('free comparison table links all nine services and preserves the prompt and ShardX video', () => {
  const { article } = createAntidetectOverviewContent(antidetectOverviewArticles.find(page => page.id === 'guide-free-antidetect'), OFFERS);
  const table = article.blocks.find(block => block.type === 'table');
  assert.equal(table.rows.length, 9);
  const rows = table.rows.map(row => row.map(cell => cell[0].text));
  assert.equal(table.headers.length, 3);
  assert.ok(!article.blocks.some(block => block.type === 'quickPick'));
  assert.equal(rows[2][1], '10 профилей (до 50 запусков в день)');
  assert.deepEqual(rows[3], ['Multilogin', '5 профилей (удаляются, если 7 дней не запускать)', 'от 11$ в месяц']);
  assert.equal(rows[4][1], '3 профиля (до 20 новых в месяц)');
  assert.equal(rows[1][2], 'от 29$ в месяц за облачные функции, по желанию');
  assert.equal(rows[2][2], '100 профилей за 15$ в месяц');
  assert.equal(rows[6][2], 'от 19,99$ в месяц');
  assert.ok(JSON.stringify(article.blocks).includes('а платные тарифы от 29$ в месяц добавляют облачные бэкапы и командные функции'));
  assert.deepEqual(table.rows.map(row => row[0][0].href), ['/antidetect/shardx', '/antidetect/donut-browser', '/antidetect/bitbrowser', '/antidetect/multilogin', '/antidetect/dolphin-anty', '/antidetect/gologin', '/antidetect/incogniton', '/antidetect/adspower', '/antidetect/morelogin']);
  assert.equal(article.blocks.filter(block => block.type === 'quote').length, 1);
  assert.equal(article.blocks.filter(block => block.type === 'callout').length, 2);
  assert.equal(article.blocks.filter(block => block.warning).length, 1);
  const link = article.blocks.find(block => block.content?.some(part => part.href === 'https://youtu.be/lWNJBKEr0Fw'));
  assert.ok(link);
  assert.equal(getExternalLinkRel(link.content[0].href), 'noopener noreferrer');
});

test('ShardX table keeps the empty Dolphin storage cell and cross-links both guides', () => {
  const { article } = createAntidetectOverviewContent(antidetectOverviewArticles.find(page => page.id === 'guide-shardx-review'), OFFERS);
  const table = article.blocks.find(block => block.type === 'table');
  assert.equal(table.rows.length, 5);
  assert.equal(table.rows[3][3][0].text, '');
  assert.deepEqual(table.headers.slice(1).map(cell => cell[0].href), ['/antidetect/shardx', '/antidetect/donut-browser', '/antidetect/dolphin-anty', '/antidetect/adspower']);
  assert.ok(JSON.stringify(article.blocks).includes('/guides/besplatnye-antidetekt-brauzery'));
  assert.equal(getExternalLinkRel('https://github.com/ProxyShard/ShardBrowser'), 'noopener noreferrer');
});

test('free guide uses approved English copy, fallback canonicals and live referral targets', async () => {
  const source = antidetectOverviewArticles.find(article => article.id === 'guide-free-antidetect');
  const {article, checklist} = createAntidetectOverviewContent(source, OFFERS, 'en');
  const route = '/en/guides/' + source.slug;
  assert.equal(guideCatalog.find(guide => guide.id === source.id).title.en, article.title);
  assert.equal(article.video.id, source.video.id);
  assert.ok(article.seoTitle.length <= 60 && article.description.length <= 160);
  const table = article.blocks.find(block => block.type === 'table');
  assert.deepEqual(table.rows.map(row => row[0][0].href), [
    'shardx', 'donut-browser', 'bitbrowser', 'multilogin', 'dolphin-anty', 'gologin', 'incogniton', 'adspower', 'morelogin',
  ].map(slug => '/en/antidetect/' + slug));
  assert.deepEqual(table.headers.map(cell => cell[0].text), ['Antidetect', 'Free', 'The catch', 'Paid']);
  assert.ok(table.rows.every(row => row.length === 4));
  const picks = article.blocks.find(block => block.type === 'quickPick');
  assert.equal(picks.cards.length, 3);
  const links = picks.cards.flatMap(card => card.content.filter(part => part.href));
  assert.equal(links.length, 8);
  for (const link of links) assert.deepEqual(link, table.rows.find(row => row[0][0].text === link.text)[0][0]);
  assert.match(article.blocks[article.blocks.indexOf(table) + 1].text, /^Multilogin users:/);
  assert.deepEqual(article.blocks.filter(block => block.type === 'callout').map(block => block.warning), [true, true, false]);
  assert.equal(article.blocks.filter(block => block.type === 'quote').length, 1);
  assert.equal(checklist.action.href, '/en/antidetect');
  for (const id of ['p1', 'p4', 'p6', 'ant-dolphin', 'ant-adspower']) {
    const url = OFFERS.find(offer => offer.id === id).url;
    assert.ok(checklist.sources.some(source => source.links.some(link => link.href === url)));
    assert.match(getExternalLinkRel(url), /sponsored/);
  }
  for (const lang of ['en', 'es', 'zh', 'ko']) {
    const html = await readFile(`dist/${lang}/guides/${source.slug}/index.html`, 'utf8');
    assert.ok(html.includes('<html lang="en"'));
    assert.ok(html.includes(`<link rel="canonical" href="https://hopscup.tools${route}"`));
    assert.ok(html.includes((lang === 'en' ? 'name="robots" content="index, follow,' : 'name="robots" content="noindex, follow"')));
    assert.ok(html.includes(`<title>${article.seoTitle}</title>`));
    assert.ok(html.includes(`name="description" content="${article.description}"`));
    assert.ok(html.includes(`name="keywords" content="${article.keywords}"`));
    const body = html.split('<h1>')[1].split('<nav aria-label="Site sections">')[0];
    assert.doesNotMatch(body, /[\u2013\u2014а-яё]/iu);
    assert.equal(body.split('href="/en/guides/mobile-ip-airplane-mode"').length - 1, 2);
    assert.ok(body.includes('href="/en/guides/kak-nastroit-antidetect-brauzer">in a separate guide</a>'));
    assert.equal((body.match(/rel="sponsored /g) || []).length, 9);
    // en-besplatnye-antidetekty.txt + v2, H1 through the button without markup or link notes.
    const copy = body.replace(/<\/(p|h1|h2|h3|li|aside|blockquote|th|td)>/g, ' ').replace(/<[^>]+>/g, '')
      .replaceAll('&#39;', "'").replaceAll('&quot;', '"').trim().replace(/\s+/g, ' ');
    assert.equal(createHash('sha256').update(copy).digest('hex'), '45dd98b2d97adf821ead9707a2a57c8f23ea1b9fba95cf652d8798579683d7a9');
  }
});

test('both overview articles are native React pages in the antidetect catalogue topic', async () => {
  const app = await readFile('src/App.tsx', 'utf8');
  const {guideCardMeta} = await import('../src/data/guideCatalog.js');
  for (const source of antidetectOverviewArticles) assert.equal(guideCardMeta[source.id].topic, 'antidetect');
  for (const component of ['FreeAntidetectGuideArticle','ShardxReviewGuideArticle']) assert.ok(app.includes(`<${component} offers={OFFERS}`));
  assert.ok(app.includes('antidetectOverviewArticles.some(article => article.id === offer.id)'));
});
