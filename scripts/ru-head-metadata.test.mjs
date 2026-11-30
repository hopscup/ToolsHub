import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { parse } from 'parse5';
import approved from './fixtures/ru-meta-approved.json' with { type: 'json' };
import { getRuBreadcrumbs, getRuHeadMetadata } from '../src/lib/ruHeadMetadata.js';

const readHead = async route => {
  const html = await readFile(`dist${route === '/' ? '' : route}/index.html`, 'utf8');
  const root = parse(html).childNodes.find(node => node.nodeName === 'html');
  const nodes = root.childNodes.find(node => node.nodeName === 'head').childNodes;
  return {
    title: nodes.find(node => node.nodeName === 'title').childNodes[0].value,
    meta: Object.fromEntries(nodes.filter(node => node.nodeName === 'meta')
      .map(node => [node.attrs.find(attr => ['name', 'property'].includes(attr.name))?.value, node.attrs.find(attr => attr.name === 'content')?.value])),
    schema: JSON.parse(nodes.find(node => node.attrs?.some(attr => attr.name === 'id' && attr.value === 'structured-data')).childNodes[0].value),
  };
};

test('the generated Russian head matches all 20 approved titles and 25 descriptions verbatim', async () => {
  const counts = {title: 0, description: 0};
  for (const [route, fields] of Object.entries(approved)) {
    const {title, meta} = await readHead(route);
    for (const [field, { before, after }] of Object.entries(fields)) {
      counts[field]++;
      assert.equal(getRuHeadMetadata(route, {title: fields.title?.before || title, description: fields.description?.before || meta.description})[field], after);
      assert.equal(field === 'title' ? title : meta.description, after, route);
      assert.equal(meta['og:' + field], after, route);
      assert.equal(meta['twitter:' + field], after, route);
      assert.ok(after.length <= (field === 'title' ? 60 : 160));
      assert.doesNotMatch(after, /[\u2013\u2014]/);
      assert.notEqual(before, after, route);
    }
  }
  assert.deepEqual(counts, {title: 20, description: 25});
});

test('BreadcrumbList adds section menu labels and leaves translated pages and the homepage without new schema', async () => {
  const origin = 'https://hopscup.tools';
  const path = '/account-shop/darkstore';
  const labels = (await readHead(path)).schema.find(entity => entity['@type'] === 'BreadcrumbList').itemListElement;
  assert.deepEqual(labels.map(({position, name, item}) => [position, name, item]).slice(0, 2), [
    [1, 'Главная', origin],
    [2, 'Аккаунт Shop', origin + '/account-shop'],
  ]);
  assert.equal(labels.length, 3);
  assert.equal(labels[2].item, origin + path);
  assert.equal(getRuBreadcrumbs('/guides', undefined, origin).itemListElement.length, 2);
  for (const route of ['/', ...['en','es','zh','ko'].map(code => '/' + code + path)]) {
    assert.ok((await readHead(route)).schema.every(entity => entity['@type'] !== 'BreadcrumbList'), route);
  }
});
