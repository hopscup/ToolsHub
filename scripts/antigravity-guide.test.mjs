import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';
import { parse } from 'parse5';
import article from '../src/data/antigravityArticle.json' with { type: 'json' };
import { antigravityMeta } from '../src/data/antigravityMeta.js';
import { guideCatalogById, guideCardMeta } from '../src/data/guideCatalog.js';
import { getCanonicalPath, indexablePaths, isIndexablePath } from '../src/data/indexPolicy.js';

const route = '/guides/' + antigravityMeta.slug;
const base = '/article/antigravity/';
const prompts = [base + 'prompt-for-agent.md', base + 'prompt-sandboxie-antigravity.md'];
const walk = function* (node) {
  yield node;
  for (const child of node.childNodes || []) yield* walk(child);
};
const attr = (node, name) => node.attrs?.find(entry => entry.name === name)?.value;
const text = node => node.value ?? (node.childNodes || []).map(text).join('');

test('Antigravity preserves the supplied article assets, anchors and both prompts', async () => {
  assert.equal(guideCatalogById[antigravityMeta.id].route, route);
  assert.equal(guideCardMeta[antigravityMeta.id].topic, 'ai');
  assert.equal(article.intro, antigravityMeta.intro);
  assert.equal(route, '/guides/google-antigravity-windows');
  assert.ok(antigravityMeta.seoTitle.length <= 60);
  assert.deepEqual(article.tocItems.map(item => item.id), ['account', 'install', 'proxy', 'verification', 'payment', 'models']);
  const images = article.blocks.filter(block => block.type === 'image');
  assert.equal(images.length, 15);
  assert.equal(new Set(images.map(block => block.src)).size, 15);
  for (const { src, alt, caption, width, height } of [...images, antigravityMeta.cover, antigravityMeta.catalogCover]) {
    assert.ok(src.startsWith(base) && alt && width > 0 && height > 0);
    if (images.some(image => image.src === src)) assert.ok(caption);
    assert.ok((await stat('public' + src)).size > 0);
  }
  assert.deepEqual(article.blocks.filter(block => block.type === 'attachment').map(block => block.href), prompts);
  const setup = await readFile('public' + prompts[1], 'utf8');
  assert.match(setup, /AntigravityOnly/);
  assert.match(setup, /HTTP-мост sing-box/);
  assert.match(setup, /Proxifier для него не понадобится/);
  assert.doesNotMatch(JSON.stringify(article), /[\u2013\u2014]/);
  assert.ok(article.blocks.some(block => block.type === 'code' && block.text.endsWith('Ничего не создавай и не меняй.')));
  const summaryIndex = article.blocks.findIndex(block => block.type === 'heading' && article.headingIds[block.text] === 'summary');
  assert.ok(summaryIndex >= 0);
  const summary = article.blocks[summaryIndex + 1];
  assert.equal(summary.ordered, true);
  assert.equal(summary.items.length, 6);
  assert.deepEqual(summary.items[2].flatMap(part => part.href ? [part.href] : []), ['#proxifier', '#sandboxie']);
});

test('Antigravity preview renders noindex HTML with article text, TOC, captions and downloadable prompts', async () => {
  assert.equal(isIndexablePath(route), false);
  assert.equal(getCanonicalPath('/en' + route), route);
  assert.ok(!indexablePaths.includes(route));
  const html = await readFile(`dist${route}/index.html`, 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, follow"/);
  const nodes = [...walk(parse(html, { scriptingEnabled: false }))];
  assert.deepEqual(nodes.filter(node => node.tagName === 'h1').map(text), [antigravityMeta.title]);
  const nav = nodes.find(node => node.tagName === 'nav' && attr(node, 'aria-label') === 'Содержание статьи');
  assert.deepEqual([...walk(nav)].filter(node => node.tagName === 'a').map(node => ({
    id: attr(node, 'href').slice(1), label: text(node),
  })), article.tocItems);
  for (const id of Object.values(article.headingIds)) {
    assert.equal(nodes.filter(node => /^h[23]$/.test(node.tagName) && attr(node, 'id') === id).length, 1, id);
  }
  assert.ok(nodes.some(node => node.tagName === 'h3' && attr(node, 'id') === 'patcher' && text(node) === 'Патчер если регион не меняется'));
  assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === '#patcher'));
  for (const { src, caption } of article.blocks.filter(block => block.type === 'image')) {
    assert.ok(nodes.some(node => node.tagName === 'img' && attr(node, 'src') === src), src);
    assert.ok(nodes.some(node => node.tagName === 'figcaption' && text(node) === caption), caption);
  }
  for (const href of prompts) {
    assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === href && attr(node, 'download') !== undefined), href);
    assert.deepEqual(await readFile('dist' + href), await readFile('public' + href));
  }
  assert.ok(nodes.some(node => node.tagName === 'img' && attr(node, 'src') === antigravityMeta.cover.src));
  assert.match(html, /2,98 SGD.*28,90 SGD/);
  for (const href of ['#account', '#browser', '/foreign-cards/zarub', '/foreign-cards', '/ai', '/guides/deshevye-podpiski-chatgpt-claude-gemini', '/guides/claude-iz-rossii-bez-bana']) {
    assert.ok(nodes.some(node => node.tagName === 'a' && attr(node, 'href') === href), href);
  }
  const links = new Set(nodes.filter(node => node.tagName === 'a').map(node => attr(node, 'href')));
  for (const href of ['#proxifier', '#sandboxie', '/proxy-vpn/proxys-io', '/proxy-vpn/proxywing', '/proxy-vpn/proxyshard', '/antidetect', '/account-shop', '/account-shop/lachuga-skamera']) {
    assert.ok(links.has(href), href);
  }
  assert.ok(!links.has('https://antigravity.google.com/'));
  assert.ok(!nodes.some(node => node.tagName === 'iframe' || attr(node, 'data-article-video') !== undefined));
});
