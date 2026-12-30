import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {loadOffers} from './load-offers.mjs';
import {isIndexablePath} from '../src/data/indexPolicy.js';
import {pageHeadings} from '../src/data/pageHeadings.js';
import {compareProxyOffers} from '../src/lib/offerOrdering.js';
import {getExternalLinkRel} from '../src/lib/externalLinks.js';
import {proxyProviders} from '../src/data/proxyGuideContent.js';
import {splitServiceText} from '../src/data/servicePresentation.js';
import {proxyWingPaymentMethods} from '../src/data/proxyPartnerUpdates.js';

const {OFFERS}=await loadOffers();
const world=OFFERS.find(({id})=>id==='p7'),wing=OFFERS.find(({id})=>id==='p3');
const readDist=route=>readFile(new URL('../dist'+route+'/index.html',import.meta.url),'utf8');
const expectedOrder=['p6','p7','p3','p4','p9','p10','p2','p1','p8','p5','p11'];

test('Proxys World keeps its slug, logo, H1, tiles, non-indexable status and sponsored URL',()=>{
  assert.equal(world.slug,'proxys-io');
  assert.equal(world.name,'Proxys World');
  assert.equal(world.logoUrl,'/proxys-io.webp');
  assert.equal(pageHeadings['/proxy-vpn/proxys-io'].ru,'Proxys.io: универсальный каталог прокси');
  assert.equal(isIndexablePath('/proxy-vpn/proxys-io'),false);
  assert.equal(world.url,'https://proxys.world/?refid=54507');
  assert.equal(getExternalLinkRel(world.url),'sponsored noopener noreferrer');
  assert.equal(world.promoCode,'HOPSCUP');
  assert.equal(world.details.paymentMethods.ru,'Visa/Mastercard, СБП/Мир, Криптовалюта');
  assert.equal(world.details.types.ru,'IPv4, IPv6, ISP, Residential, Mobile');
  assert.equal(proxyProviders.find(({id})=>id==='p7').types,world.details.types.ru);
  assert.ok(Object.values(world.editorial.title).every(title=>title.length<=60));
  assert.equal(proxyProviders.find(({id})=>id==='p7').url,world.url);
  const { editorial, ...tile } = world;
  assert.doesNotMatch(JSON.stringify(tile),/HOPSCUPREZ|бывший|formerly|Shared IPv4|Alipay|для серверных прокси|[\u2013\u2014]/);
});

test('ProxyWing retains its payment facts and links to foreign cards only in the RU editorial',()=>{
  assert.deepEqual(wing.details.paymentMethods,proxyWingPaymentMethods);
  assert.equal(wing.details.paymentMethods.ru,'Visa/Mastercard, Криптовалюта');
  const serialized=JSON.stringify(wing);
  assert.doesNotMatch(serialized,/СБП|Мир|\bSBP\b|\bMir\b|рубл|russian.cards?|карт[а-я]+ РФ|российск[а-я]+ карт/iu);
  for(const language of ['ru','en','es','zh','ko']){
    const text=wing.editorial.capabilities[language]?.at(-1)??wing.editorial.capabilities.en.at(-1);
    const linked=splitServiceText(text,wing,language).filter(part=>part.href);
    assert.deepEqual(linked,language==='ru'?[{text:'зарубежной картой',href:'/foreign-cards'}]:[]);
    assert.ok(splitServiceText(wing.details.paymentMethods[language],wing,language).every(part=>!part.href));
  }
});

test('static pages include the primary promo, omit the modal-only code and maintain sponsored article links and order',async()=>{
  assert.deepEqual(OFFERS.filter(offer=>offer.subCategory==='Proxy').sort(compareProxyOffers).map(offer=>offer.id),expectedOrder);
  const catalogue=await readDist('/proxy-vpn'),detail=await readDist('/proxy-vpn/proxys-io');
  const summaryIds=[...catalogue.matchAll(/data-service-summary="(p\d+)"/g)].map(match=>match[1]);
  assert.deepEqual(summaryIds,expectedOrder);
  assert.match(catalogue,/data-service-summary="p7"><h2><a href="\/proxy-vpn\/proxys-io">Proxys World<\/a>/);
  assert.ok(detail.includes('<code>HOPSCUP</code> −10%</p>'));
  assert.ok(detail.includes('<dd>IPv4, IPv6, ISP, Residential, Mobile</dd>'));
  assert.ok(detail.includes('<dd>Visa/Mastercard, СБП/Мир, Криптовалюта</dd>'));
  assert.doesNotMatch(detail,/бывший Proxys\.io|Alipay|Shared IPv4|для серверных прокси/);
  assert.ok(detail.includes('<h1>Proxys.io: универсальный каталог прокси</h1>'));
  assert.doesNotMatch(catalogue+detail,/HOPSCUPREZ/);
  for(const route of ['/proxy-vpn/proxys-io','/proxy-vpn/luchshie-proksi','/guides/besplatnye-antidetekt-brauzery','/guides/shardx-obzor','/guides/kak-nastroit-antidetect-brauzer']){
    const html=await readDist(route);
    assert.ok(html.includes('href="'+world.url+'" rel="sponsored noopener noreferrer"'),route);
    assert.doesNotMatch(html,/href="https?:\/\/proxys\.io/);
  }
  const card=await readDist('/proxy-vpn/proxywing');
  assert.ok(card.includes('<dd>Visa/Mastercard, Криптовалюта</dd>'));
  assert.ok(card.includes('<a href="/foreign-cards">зарубежной картой</a>'));
});

test('MobileProxy lists mobile and datacenter IPv4 proxies in the catalogue and guide',async()=>{
  const mobile=OFFERS.find(({id})=>id==='p6');
  for(const types of Object.values(mobile.details.types)) assert.equal(types,'Mobile, IPv4 Data center');
  assert.equal(proxyProviders.find(({id})=>id==='p6').types,mobile.details.types.ru);
  const html=await readDist('/proxy-vpn/mobileproxy');
  assert.ok(html.includes('<dd>Mobile, IPv4 Data center</dd>'));
});
