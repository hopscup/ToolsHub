import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';
import { parse } from 'parse5';
import { claudeDesktopToc, createClaudeDesktopContent } from '../src/data/claudeDesktopContent.js';
import { guideCatalogById } from '../src/data/guideCatalog.js';
import { isIndexablePath, getCanonicalPath } from '../src/data/indexPolicy.js';
import { loadOffers } from './load-offers.mjs';

const { OFFERS } = await loadOffers();
const { article } = createClaudeDesktopContent(OFFERS);
const route = `/guides/${article.slug}`;
const headings = Object.values(article.headingIds);
const prompt = '/article/claude-desktop/prompt-for-agent.md';
const walk = function* (node) {
  yield node;
  for (const child of node.childNodes || []) yield* walk(child);
};
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;

test('Claude Desktop draft has stable anchors, cover and a credential-free prompt', async () => {
  assert.equal(guideCatalogById[article.id].route, route);
  assert.equal(guideCatalogById[article.id].indexable, false);
  assert.equal(headings.length, 11);
  assert.equal(new Set(headings).size, headings.length);
  assert.deepEqual(Object.keys(claudeDesktopToc).slice(0, 6).map(title => title.match(/^Шаг (\d)/)?.[1]), ['0', '1', '2', '3', '4', '5']);
  assert.doesNotMatch(JSON.stringify(article), /[\u2013\u2014]/);
  assert.ok((await stat('public' + article.cover.src)).size < 100_000);
  assert.ok((await stat('public' + article.catalogCover.src)).size < 50_000);
  const promptText = await readFile('public' + prompt, 'utf8');
  assert.match(promptText, /^# Настройка Claude Desktop/);
  assert.match(promptText, /\[УКАЖИТЕ ТЕСТОВУЮ ПАПКУ\]/);
  assert.match(promptText, /Не спрашивай пароль/);
  assert.doesNotMatch(promptText, /[\u2013\u2014]/);
});

test('Claude Desktop no-JS article has a working TOC, a single H1 and stays out of the index', async () => {
  const markup = await readFile(`dist${route}/index.html`, 'utf8');
  const nodes = [...walk(parse(markup, { scriptingEnabled: false }))];
  assert.match(markup, /Актуальный способ: декабрь 2026/);
  assert.match(markup, /Дайте аккаунту отлежаться хотя бы 2-3 дня/);
  const preparation = ['Номер для SMS.', 'Один статичный ISP-прокси с SOCKS5.', 'Отдельный профиль в антидетект-браузере.', 'Зарегистрируйте аккаунт в этом профиле.', 'Прогрев после регистрации.'];
  assert.ok(preparation.every((label, index) => markup.includes(label)
    && (index === 0 || markup.indexOf(label) > markup.indexOf(preparation[index - 1]))));
  assert.match(markup, /номер США → статичный IP США через прокси → один профиль антидетекта/);
  assert.match(markup, /Как подготовить iPhone или Android к оплате/);
  assert.match(markup, /Ручной ввод» → SOCKS5/);
  assert.match(markup, /App Store остался сингапурским/);
  assert.match(markup, /socks5:\/\/F8k2Mm4Q:r5Pa9ZtN@198\.51\.100\.27:41121/);
  assert.match(markup, /Импорт из буфера/);
  assert.doesNotMatch(markup, /Для импорта Happ указывает префикс/);
  assert.match(markup, /Имя укажите своё настоящее/);
  assert.match(markup, /На себя\./);
  assert.match(markup, /На друга, если аккаунт его\./);
  assert.match(markup, /Если нужен готовый аккаунт\./);
  assert.doesNotMatch(markup, /На свой аккаунт чужой паспорт не загружайте|Через магазин аккаунтов\./);
  assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === '/guides/crypto-otc-kyc#ssylki-na-kyc-i-otc' && !attr(node, 'rel')));
  assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === 'https://t.me/KYCBLOCKBOT?start=HOPSCUP' && attr(node, 'rel')?.includes('sponsored')));
  assert.match(markup, /Выберите вход по почте и введите адрес/);
  assert.match(markup, /Что ты видишь обо мне и моём компьютере\?/);
  assert.doesNotMatch(markup, /а не гарантия, что Claude примет платёж/);
  assert.equal(nodes.filter(node => node.tagName === 'h1').length, 1);
  const toc = nodes.find(node => node.tagName === 'nav' && attr(node, 'aria-label') === 'Содержание статьи');
  assert.deepEqual([...walk(toc)].filter(node => node.tagName === 'a').map(node => attr(node, 'href')),
    Object.values(claudeDesktopToc).map(id => '#' + id));
  headings.forEach(id => assert.equal(nodes.filter(node => ['h2', 'h3'].includes(node.tagName) && attr(node, 'id') === id).length, 1));
  assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === prompt && attr(node, 'download') !== undefined));
  assert.equal(await readFile('dist' + prompt, 'utf8'), await readFile('public' + prompt, 'utf8'));
  assert.ok(nodes.some(node => node.tagName === 'img' && attr(node, 'src') === article.cover.src));
  const videoIndex = nodes.findIndex(node => node.tagName === 'figure' && attr(node, 'data-article-video') !== undefined);
  const paymentIndex = nodes.findIndex(node => node.tagName === 'h2' && attr(node, 'id') === 'payment');
  assert.ok(videoIndex > nodes.findIndex(node => node.tagName === 'h2' && attr(node, 'id') === 'prepare'));
  assert.ok(videoIndex < paymentIndex);
  const videoNodes = [...walk(nodes[videoIndex])];
  assert.ok(videoNodes.some(node => attr(node, 'href') === 'https://youtu.be/WuoNqGR8Yt0'));
  assert.ok(videoNodes.some(node => attr(node, 'src') === '/article/claude-desktop/registration-video.webp'));
  assert.match(markup, /Подробный гайд: регистрация и оплата Claude через антидетект/);
  const summary = nodes.find(node => node.tagName === 'h2' && attr(node, 'id') === 'summary');
  const summaryList = summary.parentNode.childNodes.find((node, index, siblings) =>
    node.tagName === 'ul' && index > siblings.indexOf(summary));
  assert.deepEqual([...walk(summaryList)].filter(node => node.tagName === 'a').map(node => attr(node, 'href')),
    ['#prepare', '#payment', '#verification', '#agent-prompt', '#check-connection', '#local-project']);
  for (const id of ['sms-fast', 'sms-hero', 'p7', 'p3', 'p1', 'bot-lachuga', 'ant-adspower', 'zarub']) {
    const url = OFFERS.find(offer => offer.id === id).url;
    const anchor = nodes.find(node => node.tagName === 'a' && attr(node, 'href') === url);
    assert.ok(anchor, id);
    assert.match(attr(anchor, 'rel'), /\bsponsored\b/, id);
  }
  assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === '/antidetect/shardx' && !attr(node, 'rel')));
  assert.equal(isIndexablePath(route), false);
  assert.match(markup, /<meta name="robots" content="noindex, follow"/);
  assert.equal(getCanonicalPath('/en' + route), route);
  for (const name of ['money', 'core', 'services']) {
    assert.ok(!(await readFile(`dist/sitemap-${name}.xml`, 'utf8')).includes(route));
  }
});
