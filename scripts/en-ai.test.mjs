import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parseFragment } from 'parse5';
import { aiPages } from '../src/data/aiPages.js';
import { getVisibleCatalogOffers, isCatalogRouteVisible } from '../src/lib/catalogLanguagePolicy.js';
import { getServiceEditorialLinks, getServiceSummaryFacts } from '../src/data/servicePresentation.js';
import { isIndexablePath } from '../src/data/indexPolicy.js';

const page = slug => aiPages.find(item => item.slug === slug);
const read = route => readFile('dist' + route + '/index.html', 'utf8');
const text = node => node.value ?? node.childNodes.map(text).join('');
const attr = (node, name) => node.attrs?.find(entry => entry.name === name)?.value;
const all = node => [node, ...(node.childNodes || []).flatMap(all)];
const body = html => all(parseFragment(html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]));
const full = ['higgsfield', 'lumean', 'agentrouter', 'a6api'];
const refreshed = [...full, 'sogni', 'ghostmetal', 'numes', 'hugging-face', 'omnirouter'];
const localTerms = /foreign[ -]card|from Russia|Russian cards|\bRUB\b|rubles/i;

test('EN AI catalogue and search omit OmniRouter, while its direct page and RU listing remain', async () => {
  const visible = getVisibleCatalogOffers(aiPages, 'en');
  assert.deepEqual(visible.map(item => item.slug), ['higgsfield','lumean','ghostmetal','agentrouter','a6api','sogni','numes','hugging-face']);
  assert.equal(isCatalogRouteVisible('/en/ai/omnirouter', 'en'), false);
  assert.ok(getVisibleCatalogOffers(aiPages, 'ru').includes(page('omnirouter')));
  const html = await read('/en/ai');
  assert.doesNotMatch(html, /omnirouter/i);
  assert.match(html, /APIs and coding: AgentRouter, A6API and Numes\./);
  for (const offer of visible) {
    const facts = getServiceSummaryFacts(offer, 'en');
    const summary = html.split(`data-service-summary="${offer.id}"`)[1].split('</section>')[0];
    for (const fact of facts) assert.ok(summary.includes(`<span>${fact.label}: ${fact.value}</span>`));
    assert.equal(facts.length, ['higgsfield','a6api'].includes(offer.slug) ? 4 : 3);
  }
  assert.ok(html.includes('Voices: 4,200+ in 32 languages'));
  assert.match(await read('/en/ai/polza-ai'), /href="\/en\/ai\/numes">Numes for coding agents/);
});

test('AI static cards match current EN text, localized links, headings and index policy', async () => {
  for (const slug of refreshed) {
    const offer = page(slug);
    const route = '/en/ai/' + slug;
    const html = await read(route);
    assert.equal(isIndexablePath(route), false);
    assert.match(html, /name="robots" content="noindex, follow"/);
    assert.ok(html.includes('<title>' + offer.title.en + '</title>'));
    assert.ok(html.includes('<h1>' + offer.heading.en + '</h1>'));
    assert.ok(offer.title.en.length <= 60);
    assert.ok(offer.description.en.length <= 160);
    assert.doesNotMatch(offer.description.en, localTerms, route);
    if (slug === 'numes') assert.equal(offer.description.en, 'My review of Numes: dozens of text models through one API, including free and uncensored models. Pay by card and connect it to OpenCode.');
    if (slug === 'hugging-face') assert.equal(offer.description.en, 'My Hugging Face review: over a million open models, including uncensored and abliterated versions for LM Studio or Ollama. Free downloads, PRO for $9.');
    assert.ok(html.includes('name="description" content="' + offer.description.en + '"'));
    const nodes = body(html);
    const content = all(nodes.find(node => attr(node, 'data-service-content') === offer.id));
    const links = content.filter(node => node.tagName === 'a');
    for (const link of links) {
      const href = attr(link, 'href');
      if (href.startsWith('/')) assert.match(href, /^\/en\//, route);
      assert.notEqual(href, '/en/ai/omnirouter');
    }
    for (const link of getServiceEditorialLinks(offer, 'en')) {
      assert.ok(links.some(node => attr(node,'href') === '/en' + link.href && text(node) === link.label.en), route);
    }
    assert.doesNotMatch(text(nodes[0]), localTerms, route);
    for (const line of [...offer.editorial.description.en.split('\n\n'), offer.editorial.verdict.en]) {
      assert.equal(nodes.filter(node => node.tagName === 'p' && text(node) === line).length, 1, line);
    }
    for (const field of ['capabilities','pricing','bestFor','considerations','gettingStarted']) {
      const block = content.find(node => (attr(node,'data-editorial-section') || attr(node,'data-service-group')) === field);
      assert.deepEqual(all(block).filter(node => node.tagName === 'li').map(text), offer.editorial[field].en, route + '/' + field);
    }
  }
  assert.match(await read('/en/ai/agentrouter'), /paid router like <a href="\/en\/ai\/numes">Numes<\/a>/);
  assert.match(await read('/en/ai/a6api'), /youtu\.be\/YWORLiJtg2c/);
});

test('Sogni, Numes and GhostMetal payment edits and RU Higgsfield prices are independent', async () => {
  assert.equal(page('sogni').editorial.pricing.en.at(-1), 'Sign up with referral code paulessf and you get 25 bonus Spark on your balance.');
  assert.equal(page('numes').editorial.description.en.split('\n\n').at(-1), 'Payment is by card, in US dollars.');
  assert.deepEqual(page('ghostmetal').editorial.payment.en, ['Crypto, or a card through Stripe.']);
  assert.equal(page('hugging-face').details.paymentMethods.en, 'Free, PRO by card');
  assert.match(await read('/ai'), /От \$19\/мес/);
  const ru = await read('/ai/higgsfield');
  assert.match(ru, /тарифы от \$19 в месяц/);
  assert.match(ru, /Starter: \$19 в месяц, 270 кредитов/);
  assert.match(ru, /Plus: \$47 первый месяц, дальше \$59 в месяц, 1200 кредитов/);
  assert.match(ru, /Ultra: \$79 первый месяц, дальше \$129 в месяц, 3000 кредитов/);
  assert.doesNotMatch(ru, /\$15\b/);
});
