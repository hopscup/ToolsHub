import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { mobileAntidetectArticle, createMobileAntidetectContent } from '../src/data/mobileAntidetectContent.js';
import { guidePages } from '../src/data/guidePages.js';
import { guideCatalog } from '../src/data/guideCatalog.js';
import { getExternalLinkRel } from '../src/lib/externalLinks.js';
import { getServiceGuide, serviceGuideRoutes, serviceGuideLabels } from '../src/data/servicePresentation.js';
import { loadOffers } from './load-offers.mjs';

const { OFFERS } = await loadOffers();
const { article, checklist } = createMobileAntidetectContent(OFFERS);
const all = value => Array.isArray(value) ? value.flatMap(all) : value && typeof value === 'object' ? [value, ...Object.values(value).flatMap(all)] : [];

const approvedParagraphGroups = [
  [
    "Если встроенной функции нет, есть приложения вроде Parallel Space, Dual Space, Super Clone и App Cloner. Root-права для них обычно не нужны.",
    "Но у сторонних клонеров периодически начинаются приколы: приложение вылетает, ломается загрузка файлов, возникают проблемы с Google Play Services, а после обновления оригинального приложения клон перестаёт запускаться.",
    "Поэтому сначала всегда пробуйте встроенное клонирование."
  ],
  [
    "По факту вы получите настоящие отдельные устройства: своё железо, свои данные, настоящие датчики и камеру, отдельные Google-сервисы и возможность поставить сим-карту. И никаких ежемесячных подписок.",
    "Минус один: дешёвые телефоны могут не тянуть новые версии приложений.",
    "Но если аккаунтов немного и они должны жить долго, физические Android могут выйти выгоднее подписок. А когда попользовались, можно продать там же."
  ]
];

test('mobile antidetect splits the two approved paragraphs without changing words or dates', () => {
  for (const [index, expected] of approvedParagraphGroups.entries()) {
    const start = article.blocks.findIndex(block => block.type === 'paragraph' && block.content[0]?.text === expected[0]);
    assert.ok(start >= 0);
    assert.deepEqual(article.blocks.slice(start, start + expected.length).map(block => block.content), expected.map(text => [{text}]));
    assert.equal(expected.join(' ').length, [416, 415][index]);
  }
  assert.equal(article.dateModified, '2026-12-26');
});

test('RU keeps the six approved paragraphs, the Octo update and fixed dates', async () => {
  const html = await readFile('dist/guides/antidetekt-na-telefone/index.html', 'utf8');
  const body = html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
  for (const text of [...approvedParagraphGroups.flat(), ...[
    "Для iPhone сейчас самый интересный вариант. В мае 2026 года у Octo вышло отдельное приложение для iPhone и iPad, а теперь есть и версия для Android. Оно создаёт отдельные мобильные профили со своими данными, прокси и отпечатками Safari.",
    "На старте Octo давал 100 iOS-профилей бесплатно, но это было временное предложение. Сейчас приложение входит в обычную подписку Octo, от €10 в месяц за 3 профиля."
  ]]) {
    assert.equal(body.split('<p>' + text + '</p>').length - 1, 1, text);
  }
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match => JSON.parse(match[1]));
  assert.equal(schemas.find(schema => schema['@type'] === 'Article').dateModified, '2026-12-26');
});

test('English guide and fallback copies use approved text, metadata and EN destinations', async () => {
  const route = '/en/guides/' + article.slug;
  const { article: en, checklist } = createMobileAntidetectContent(OFFERS, 'en');
  assert.equal(guideCatalog.find(guide => guide.id === article.id).title.en, en.title);
  assert.equal(en.video.id, article.video.id);
  assert.ok(en.seoTitle.length <= 60 && en.description.length <= 160);
  assert.deepEqual(en.blocks.filter(block => block.ordered).map(block => block.items.length), [7, 5]);
  assert.equal(checklist.items.length, 5);
  const links = all([en.blocks, checklist]).filter(node => node.href);
  assert.ok(links.every(link => link.href.startsWith('/en/') || getExternalLinkRel(link.href)?.includes('sponsored')));
  assert.equal(links.filter(link => link.href === '/en/guides/mobile-ip-airplane-mode').length, 5);
  for (const id of ['ant-gologin-mobile', 'ant-octo-mobile', 'ant-vmos-cloud', 'p3', 'p4', 'p6']) {
    assert.ok(links.some(link => link.href === OFFERS.find(offer => offer.id === id).url), id);
  }
  for (const lang of ['en', 'es', 'zh', 'ko']) {
    const html = await readFile(`dist/${lang}/guides/${article.slug}/index.html`, 'utf8');
    assert.ok(html.includes('<html lang="en"'));
    assert.ok(html.includes(`<link rel="canonical" href="https://hopscup.tools${route}"`));
    assert.ok(html.includes((lang === 'en' ? 'name="robots" content="index, follow,' : 'name="robots" content="noindex, follow"')));
    assert.ok(html.includes(`<title>${en.seoTitle}</title>`));
    assert.ok(html.includes(`name="description" content="${en.description}"`));
    assert.ok(html.includes(`name="keywords" content="${en.keywords}"`));
    assert.ok(html.includes(`<h1>${en.title}</h1>`));
    const body = html.split('<h1>')[1].split('<nav aria-label="Site sections">')[0];
    assert.doesNotMatch(body, /[\u2013\u2014а-яё]/iu);
    assert.equal((body.match(/rel="sponsored /g) || []).length, 9);
    // en-antidetekt-na-telefone.txt from H1 through the button, without markup or link notes.
    const copy = body.replace(/<\/(p|h1|h2|h3|li|aside|blockquote)>/g, ' ').replace(/<[^>]+>/g, '')
      .replaceAll('&#39;', "'").trim().replace(/\s+/g, ' ');
    assert.equal(createHash('sha256').update(copy).digest('hex'), lang === 'en' ? 'dcc00671d2f75e679dc8820441749c98b2c1e1fa2792109233819ba1303f9f6a' : '16fe78e9bc16cb5cb482fd47ee151e34b058d2cc8ab0cf842a8af34a4e3e4474');
  }
});

test('only the six requested mobile service cards link to the mobile guide', () => {
  const ids = ['ant-gologin-mobile', 'ant-octo-mobile', 'ant-vmos-cloud', 'ant-duoplus', 'ant-geelark', 'ant-morelogin-mobile'];
  assert.deepEqual(OFFERS.filter(offer => getServiceGuide(offer).href === '/guides/antidetekt-na-telefone').map(offer => offer.id).sort(), [...ids].sort());
  for (const offer of OFFERS) {
    const guide = getServiceGuide(offer);
    if (ids.includes(offer.id)) {
      assert.deepEqual(guide, { href: '/guides/antidetekt-na-telefone', label: { ru: 'Антидетект на телефоне: что выбрать', en: 'Antidetect on your phone: what to choose' } });
    } else {
      assert.equal(guide.href, serviceGuideRoutes[offer.category] || '/guides');
      assert.deepEqual(guide.label, serviceGuideLabels[offer.category] || { ru: 'Полезные гайды', en: 'Useful guides' });
    }
  }
});

test('mobile antidetect guide shares its metadata and fixed draft dates', () => {
  const page = guidePages.find(page => page.id === article.id);
  assert.equal(article.slug, 'antidetekt-na-telefone');
  assert.equal(page.title.ru, 'Антидетект на телефоне: Android и iPhone | Hopscup');
  assert.equal(page.heading.ru, 'Антидетект на телефоне: как вести много аккаунтов на Android и iPhone');
  assert.equal(page.description.ru, article.description);
  assert.equal(page.datePublished, '2026-11-12');
  assert.equal(page.dateModified, '2026-12-26');
  assert.equal(article.introParagraphs.length, 2);
  assert.equal(Object.keys(article.headingIds).length, 12);
  assert.ok(!/[—–]|\(Ссылки?:|ССЫЛКА НА РОЛИК|FAQ|Похожие статьи/.test(JSON.stringify(mobileAntidetectArticle)));
});

test('mobile antidetect referrals follow live OFFERS and remain sponsored', () => {
  const nodes = all({ article, checklist });
  for (const id of ['ant-gologin-mobile', 'ant-octo-mobile', 'ant-vmos-cloud', 'p3', 'p4', 'p6']) {
    const offer = OFFERS.find(offer => offer.id === id);
    assert.ok(nodes.some(node => node.href === offer.url), id);
    assert.match(getExternalLinkRel(offer.url), /sponsored/);
  }
  const changed = OFFERS.map(offer => offer.id === 'ant-vmos-cloud' ? { ...offer, url: 'https://example.test/?ref=updated' } : offer);
  assert.ok(JSON.stringify(createMobileAntidetectContent(changed)).includes('https://example.test/?ref=updated'));
  assert.throws(() => createMobileAntidetectContent(OFFERS.filter(offer => offer.id !== 'ant-vmos-cloud')), /Missing mobile antidetect article service: ant-vmos-cloud/);
  const steps = article.blocks.filter(block => block.type === 'list' && block.ordered);
  assert.equal(steps[0].items[0].find(node => node.text === 'GoLogin').href, OFFERS.find(offer => offer.id === 'ant-gologin-mobile').url);
  assert.equal(steps[1].items[0].find(node => node.text === 'Octo Browser').href, OFFERS.find(offer => offer.id === 'ant-octo-mobile').url);
  assert.equal(nodes.find(node => node.text === 'VMOS Cloud').href, OFFERS.find(offer => offer.id === 'ant-vmos-cloud').url);
});

test('all six internal service pages exist and cloners remain plain text', () => {
  const nodes = all({ article, checklist });
  for (const slug of ['gologin-mobile', 'octo-browser-mobile', 'vmos-cloud', 'duoplus', 'geelark', 'morelogin-mobile']) {
    assert.ok(OFFERS.some(offer => offer.category === 'Antidetect' && offer.slug === slug));
    assert.ok(nodes.some(node => node.href === '/antidetect/' + slug));
  }
  assert.ok(nodes.some(node => node.href === '/guides/mobile-ip-airplane-mode'));
  assert.ok(nodes.some(node => node.href === '/proxy-vpn/luchshie-proksi'));
  assert.ok(nodes.every(node => !node.href || !/Super Proxy|Parallel Space|Dual Space|Super Clone|App Cloner/.test(node.text)));
});

test('mobile antidetect keeps the author steps, choices, callouts and checklist', () => {
  assert.deepEqual(article.blocks.filter(block => block.type === 'list' && block.ordered).map(block => block.items.length), [7, 5]);
  assert.equal(article.blocks.filter(block => block.type === 'list' && !block.ordered).at(-1).items.length, 6);
  assert.equal(article.blocks.filter(block => block.type === 'callout' && block.warning).length, 2);
  assert.equal(checklist.items.length, 5);
  assert.deepEqual(checklist.sources.map(source => source.links.map(link => link.text)), [['GoLogin', 'Octo Browser', 'VMOS Cloud'], ['ProxyWing', 'Proxy-Seller', 'MobileProxy']]);
  assert.equal(checklist.note.map(segment => segment.text).join(''), 'Промокод hopscup на прокси почти везде.');
  assert.equal(checklist.action.href, '/antidetect');
});

test('mobile antidetect uses the supplied video and lightweight poster, not a cover', async () => {
  assert.equal(article.video.id, 'zMBrPM-cMvk');
  assert.equal(article.video.caption, 'Видеоверсия этого гайда');
  assert.equal(getExternalLinkRel(article.video.url), 'noopener noreferrer');
  assert.equal(article.cover, undefined);
  for (const image of [article.videoPoster, article.catalogCover]) {
    assert.ok((await stat('public' + image.src)).size < 100_000);
    assert.equal(image.width / image.height, 16 / 9);
  }
});

test('mobile antidetect is a native article in the antidetect catalogue topic', async () => {
  assert.equal(guideCatalog.find(item => item.id === article.id).route, '/guides/antidetekt-na-telefone');
  assert.ok(OFFERS.some(offer => offer.id === article.id && offer.category === 'Guides'));
  const app = await readFile('src/App.tsx', 'utf8');
  assert.equal((await import('../src/data/guideCatalog.js')).guideCardMeta['guide-mobile-antidetect'].topic, 'antidetect');
  assert.ok(app.includes('return <MobileAntidetectGuideArticle'));
});
