import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { XMLParser } from 'fast-xml-parser';
import vercel from '../vercel.json' with { type: 'json' };
import { indexablePaths } from '../src/data/indexPolicy.js';

const origin = 'https://hopscup.tools';
const englishSections = {
  '/en/guides': 'Useful Guides',
  '/en/proxy-vpn': 'Proxy / VPN',
  '/en/antidetect': 'Antidetect',
  '/en/account-shop': 'Account Shop',
  '/en/sms-activators': 'SMS Activators',
};
const breadcrumbsOn = async route => {
  const html = await readFile(`dist${route}/index.html`, 'utf8');
  const data = JSON.parse(html.match(/<script id="structured-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
  return data.filter(item => item['@type'] === 'BreadcrumbList');
};

test('indexed English pages have one localized BreadcrumbList with a two- or three-item trail', async () => {
  for (const route of indexablePaths.filter(path => path.startsWith('/en/'))) {
    const section = route.split('/').slice(0, 3).join('/');
    const data = await breadcrumbsOn(route);
    assert.equal(data.length, 1, route);
    const items = data[0].itemListElement;
    assert.equal(items.length, route === section ? 2 : 3, route);
    assert.deepEqual(items.map(item => item.position), items.map((_, i) => i + 1), route);
    assert.deepEqual(items.slice(0, 2).map(item => [item.name, item.item]), [
      ['Home', origin + '/en'], [englishSections[section], origin + section],
    ], route);
    assert.equal(items.at(-1).item, origin + route);
    assert.ok(items.at(-1).name.trim());
  }
  const [seller] = await breadcrumbsOn('/en/proxy-vpn/proxy-seller');
  assert.equal(seller.itemListElement[2].name, 'Proxy-Seller: a large proxy and location catalog');
  assert.deepEqual(await breadcrumbsOn('/en'), []);
  assert.deepEqual(await breadcrumbsOn('/en/guides/google-antigravity-windows'), []);
});

test('llms.txt lists exactly seven Russian sections, ten indexed guides and three English sections', async () => {
  const published = await readFile('dist/llms.txt', 'utf8');
  assert.equal(published, await readFile('public/llms.txt', 'utf8'));
  assert.match(published, /^# Hopscup's Tools Hub\r?\n\r?\n> [^\r\n]+/);
  const xml = new XMLParser({ isArray: (name, path) => path === 'sitemapindex.sitemap' || path === 'urlset.url' });
  const index = xml.parse(await readFile('dist/sitemap.xml', 'utf8'));
  const sitemaps = await Promise.all(index.sitemapindex.sitemap.map(async ({ loc }) =>
    xml.parse(await readFile('dist' + new URL(loc).pathname, 'utf8')).urlset.url));
  const urls = new Set(sitemaps.flat().map(({ loc }) => loc));
  const listed = [...published.matchAll(/^- \[[^\]\n]+\]\((https:\/\/[^\s)]+)\)$/gm)].map(([, url]) => url);
  assert.equal(new Set(listed).size, 20);
  assert.equal(listed.length, 20);
  for (const url of listed) assert.ok(urls.has(url), url);
  assert.equal(listed.filter(url => url.startsWith(origin + '/guides/')).length, 10);
  assert.deepEqual(listed.filter(url => url.startsWith(origin + '/en')), ['/en', '/en/proxy-vpn', '/en/antidetect'].map(path => origin + path));
  assert.ok(!urls.has(origin + '/llms.txt'));
});

test('Vercel applies only the requested global security headers and a plain-text MIME for llms.txt', () => {
  const map = source => Object.fromEntries(vercel.headers.find(route => route.source === source).headers.map(({ key, value }) => [key, value]));
  assert.deepEqual(map('/(.*)'), {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  });
  assert.deepEqual(map('/llms.txt'), { 'Content-Type': 'text/plain; charset=utf-8' });
});
