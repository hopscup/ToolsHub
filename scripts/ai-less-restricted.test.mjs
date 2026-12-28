import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import source from '../src/data/aiContent.json' with {type:'json'};
import {aiPages} from '../src/data/aiPages.js';
import {lessRestrictedDisclaimer,lessRestrictedFilter,lessRestrictedLanding,lessRestrictedSubtitle} from '../src/data/aiLessRestrictedSection.js';
import {getExternalLinkRel,isAffiliateUrl} from '../src/lib/externalLinks.js';
import {isIndexablePath,indexablePaths} from '../src/data/indexPolicy.js';
import {loadOffers} from './load-offers.mjs';
import {getServiceSummaryFacts, getServiceEditorialLinks, splitServiceText} from '../src/data/servicePresentation.js';
import {categoryFilterCount} from '../src/lib/catalogCounts.js';

const fixture=(await readFile(new URL('./fixtures/ai-less-restricted.txt',import.meta.url),'utf8')).replaceAll('\r\n','\n');
const huggingFaceFixture=(await readFile(new URL('./fixtures/ai-hugging-face.txt',import.meta.url),'utf8')).replaceAll('\r\n','\n');
const fields={Описание:'description','Что умеет':'capabilities',Цены:'pricing',Подойдёт:'bestFor',Учтите:'considerations','Как начать':'gettingStarted',Вывод:'verdict'};
const parseCard=name=>{
 const text=(name==='Hugging Face'?huggingFaceFixture:fixture).split('# '+name+' (')[1].split('\n---')[0];
 const matches=[...text.matchAll(/\*\*(Описание\.|Что умеет|Цены|Подойдёт|Учтите|Как начать|Вывод\.)\*\*/g)];
 const result={};
 matches.forEach((match,index)=>{
  const key=fields[match[1].replace(/\.$/,'')];
  const value=text.slice(match.index+match[0].length,matches[index+1]?.index).split('(Ссылки:')[0]
   .replace(/ \((?:ссылка на \/foreign-cards|слова «зарубежной картой» обернуть ссылкой на \/foreign-cards)\)/g,'').trim();
  result[key]=['description','verdict'].includes(key)?value:value.split('\n').filter(Boolean).map(line=>line.replace(/^(?:- |\d+\. )/,''));
 });
 return {title:text.match(/^- Title: (.+)$/m)[1],description:text.match(/^- Description: (.+)$/m)[1],editorial:result};
};

test('new AI cards match the supplied Russian copy, including paragraph boundaries and metadata',()=>{
 for(const name of ['Sogni','Numes','Hugging Face']){
  const expected=parseCard(name),actual=aiPages.find(page=>page.name===name);
  assert.equal(actual.title.ru,expected.title);
  for(const title of Object.values(actual.title))assert.ok(title.length<=60,title);
  assert.equal(actual.description.ru,expected.description);
  assert.deepEqual(Object.fromEntries(Object.keys(expected.editorial).map(key=>[key,actual.editorial[key].ru])),expected.editorial,name);
  assert.doesNotMatch(JSON.stringify(actual),/[\u2013\u2014]/);
  for(const language of ['es','zh','ko'])for(const [key,value]of Object.entries(actual.editorial)){
   if(key==='linksByLanguage')assert.deepEqual(getServiceEditorialLinks(actual,language),value.en);
   else if(value?.en)assert.deepEqual(value[language],value.en,`${name}/${key}/${language}`);
  }
 }
});

test('new tab repeats neither the disclaimer nor GhostMetal and preserves its original coding category and index policy',()=>{
 const expected=fixture.split('## Дисклеймер подраздела (показать один раз вверху, нейтрально)\n\n')[1].split('\n\nСтрока в блок')[0].split('\n\n');
 assert.deepEqual(lessRestrictedDisclaimer.ru,expected);
 assert.match(expected[0],/почти любые видео/);
 assert.match(expected[1],/могут принести вам ответственность/);
 assert.doesNotMatch(expected[1],/запрещены правилами/);
 assert.equal(lessRestrictedSubtitle.ru,fixture.split('## Подзаголовок под логотипом')[1].split('\n\n')[1]);
 assert.doesNotMatch(JSON.stringify(lessRestrictedDisclaimer),/[\u2013\u2014]/u);
 assert.equal(lessRestrictedLanding.subFilter,lessRestrictedFilter);
 assert.deepEqual(aiPages.filter(page=>page.subCategory===lessRestrictedFilter||page.subCategories?.includes(lessRestrictedFilter)).map(page=>page.id),['ai-ghostmetal','ai-sogni','ai-numes','ai-huggingface']);
 assert.equal(new Set(aiPages.map(page=>page.id)).size,aiPages.length);
 assert.equal(aiPages.find(page=>page.id==='ai-ghostmetal').subCategory,'AICoding');
 assert.equal(indexablePaths.length,105);
 assert.ok(isIndexablePath('/ai/ghostmetal'));
 for(const language of ['','/en','/es','/zh','/ko'])for(const route of ['/ai/sogni','/ai/numes','/ai/hugging-face',lessRestrictedLanding.route]){
  assert.equal(isIndexablePath(language+route),false);
  assert.ok(!indexablePaths.includes(language+route));
 }
});

test('GhostMetal changes only the approved metadata, facts and editorial lines',()=>{
 const actual=structuredClone(aiPages.find(page=>page.id==='ai-ghostmetal'));
 const expected=source.services.find(page=>page.id==='ai-ghostmetal');
 const ghost=fixture.split('# Ghostmetal (')[1];
 assert.equal(actual.title.ru,ghost.match(/^1\. Title: «([^»]+)»/m)[1]);
 assert.equal(actual.description.ru,ghost.match(/^2\. Description: «([^»]+)»/m)[1]);
 assert.deepEqual(actual.editorial.title,actual.title);
 for(const title of Object.values(actual.title))assert.ok(title.length<=60,title);
 const [,from,to]=ghost.match(/^3\..*«([^»]+)» заменить на «([^»]+)»/m);
 assert.equal(actual.editorial.description.ru,expected.editorial.description.ru.replace(from,to));
 assert.deepEqual(actual.editorial.capabilities.ru,[
  ghost.match(/^4\..*заменить на «([^»]+)»/m)[1],
  ...expected.editorial.capabilities.ru.slice(1),
  ...[...ghost.matchAll(/^   - «([^»]+)»/gm)].map(match=>match[1]),
  ghost.match(/^6\..*«([^»]+)»/m)[1],
 ]);
 assert.deepEqual(actual.editorial.bestFor.ru,[...expected.editorial.bestFor.ru,ghost.match(/^7\..*«([^»]+)»/m)[1]]);
 assert.doesNotMatch(JSON.stringify(actual),/[\u2013\u2014]/u);
 for(const language of ['ru','en','es','zh','ko']){
  const notice=actual.editorial.considerations[language].at(-1);
  const api=actual.editorial.capabilities[language].at(-1);
  actual.editorial.considerations[language]=actual.editorial.considerations[language].slice(0,-1);
  if(language==='ru'){
   assert.ok(fixture.includes('«'+notice+'»'));
   assert.ok(fixture.includes('«'+api+'»'));
  }
 }
 actual.title=expected.title;
 actual.description=expected.description;
 for(const key of ['title','description','capabilities','bestFor'])actual.editorial[key]=expected.editorial[key];
 assert.deepEqual(actual.details.paymentMethods,expected.details.paymentMethods);
 actual.details=expected.details;
 actual.editorial.inlineLinks=expected.editorial.inlineLinks;
 delete actual.subCategories;delete actual.logoFallback;
 assert.deepEqual(actual,expected);
 for(const original of source.services.filter(page=>page.id!=='ai-ghostmetal')){
  const {logoFallback,...page}=aiPages.find(page=>page.id===original.id);
  assert.deepEqual(page,original);
 }
});

test('Sogni is sponsored, Numes is an ordinary service link and no nonexistent OpenCode guide is created',async()=>{
 const {OFFERS}=await loadOffers();
 const sogni=OFFERS.find(page=>page.id==='ai-sogni'),numes=OFFERS.find(page=>page.id==='ai-numes');
 assert.equal(sogni.url,'https://app.sogni.ai/?code=paulessf');
 assert.equal(getExternalLinkRel(sogni.url),'sponsored noopener noreferrer');
 assert.equal(isAffiliateUrl('https://app.sogni.ai/'),false);
 assert.equal(getExternalLinkRel(numes.url),'noopener noreferrer');
 assert.doesNotMatch(JSON.stringify(numes),/крипт|биткоин|crypto|bitcoin/iu);
 assert.doesNotMatch(JSON.stringify([sogni.details.paymentMethods.ru,sogni.editorial.pricing.ru]),/крипт|crypto|USDC|USDT/iu);
 assert.equal(sogni.details.paymentMethods.en,'Card, crypto (USDC, USDT)');
 assert.deepEqual(numes.editorial.links.map(link=>link.href),['/ai','/foreign-cards']);
 assert.deepEqual(sogni.editorial.links.map(link=>link.href),['/ai','/foreign-cards']);
 assert.ok(fixture.includes('строка «'+numes.editorial.links[1].label.ru+'»'));
 assert.doesNotMatch(JSON.stringify(numes.editorial.links),/opencode|OpenCode/);
});

test('static AI descriptions preserve the supplied paragraph boundaries',async()=>{
 for(const slug of ['sogni','numes','hugging-face'])for(const language of ['ru','en','es','zh','ko']){
  const page=aiPages.find(page=>page.slug===slug);
  const html=await readFile(new URL(`../dist/${language==='ru'?'':language+'/'}ai/${slug}/index.html`,import.meta.url),'utf8');
  for(const paragraph of page.editorial.description[language].split('\n\n'))assert.ok(html.replace(/<a\b[^>]*>|<\/a>/g,'').includes('<p>'+paragraph+'</p>'),`${language}/${slug}: ${paragraph}`);
 }
});

test('the subsection shows four cards and keeps chips as plain text',async()=>{
 assert.equal(categoryFilterCount(aiPages,'AI'),11);
 assert.equal(categoryFilterCount(aiPages,'AI',lessRestrictedFilter),4);
 const expected={
  sogni:['Изображения, видео','Seedream 5.5, Wan, Seedance 2.5 и др.','Зарубежная карта'],
  numes:['Тексты, код','DeepSeek, GLM, Kimi и др.','Зарубежная карта'],
  ghostmetal:['Тексты, код, картинки','DeepSeek, GLM, Qwen и др.','Крипта, зарубежная карта'],
  'hugging-face':['Открытые модели, локально','Llama, Qwen, Mistral и др.','Бесплатно, PRO зарубежной картой'],
 };
 const readDist=route=>readFile(new URL('../dist'+route+'/index.html',import.meta.url),'utf8');
 const tab=await readDist(lessRestrictedLanding.route);
 const all=await readDist('/ai');
 assert.ok(tab.includes('<p>'+lessRestrictedSubtitle.ru+'</p>'));
 assert.ok(!all.includes(lessRestrictedSubtitle.ru));
 assert.deepEqual([...all.matchAll(/data-service-summary="([^"]+)"/g)].map(match=>match[1]).slice(-3),['ai-sogni','ai-numes','ai-huggingface']);
 assert.deepEqual([...tab.matchAll(/data-service-summary="([^"]+)"/g)].map(match=>match[1]),['ai-ghostmetal','ai-sogni','ai-numes','ai-huggingface']);
 assert.equal((tab.match(/data-ai-less-restricted-disclaimer/g)||[]).length,1);
 assert.ok(tab.includes('<section data-ai-less-restricted-disclaimer>'+lessRestrictedDisclaimer.ru.map(text=>'<p>'+text+'</p>').join('')+'</section>'));
 for(const [slug,values] of Object.entries(expected)){
  const offer=aiPages.find(page=>page.slug===slug);
  assert.deepEqual(getServiceSummaryFacts(offer,'ru').map(fact=>fact.value),values);
  assert.ok(all.includes(`data-service-summary="${offer.id}"`));
  const summary=tab.split(`data-service-summary="${offer.id}"`)[1].split('</section>')[0];
  const chips=summary.match(/<p data-summary-facts>([\s\S]+?)<\/p>/)[1];
  for(const value of values)assert.ok(chips.includes(value));
  assert.doesNotMatch(chips,/<a\b/);
  const card=await readDist('/ai/'+slug);
  const facts=card.match(/<section data-service-facts>([\s\S]+?)<\/section>/)[1];
  assert.doesNotMatch(facts,/<a\b/);
  const body=card.split(`data-service-content="${offer.id}"`)[1].split('data-service-alternatives')[0];
  const inline='<a href="/foreign-cards">зарубежной картой</a>';
  const footer='<a href="/foreign-cards">Как оплатить зарубежный сервис из России</a>';
  const expectedLinks=slug==='ghostmetal'?['<a href="/foreign-cards">зарубежная</a>']:slug==='numes'?[inline,inline,footer]:[inline,footer];
  assert.deepEqual(body.match(/<a href="\/foreign-cards">[^<]+<\/a>/g),expectedLinks);
  if(slug==='sogni')assert.ok(body.includes('Оплата '+inline+'.'));
  if(slug==='numes'){
   assert.ok(body.includes('Оплата '+inline+'.'));
   assert.ok(body.includes('Оплата в долларах '+inline+'.'));
  }
  if(slug==='ghostmetal')assert.match(body,/нужна <a href="\/foreign-cards">зарубежная<\/a>/);
  for(const language of ['ru','en','es','zh','ko']){
   const editorial=offer.editorial;
   const strings=[editorial.description[language],...editorial.considerations[language],...(editorial.payment?.[language]||[]),...editorial.pricing[language],...editorial.capabilities[language],...editorial.bestFor[language],...editorial.gettingStarted[language],offer.details.paymentMethods[language]];
   const linked=strings.flatMap(string=>splitServiceText(string,offer,language)).filter(part=>part.href);
   assert.equal(linked.length,language!=='ru'?0:slug==='numes'?2:1,language+'/'+slug);
   assert.ok(linked.every(part=>part.href==='/foreign-cards'),language+'/'+slug);
  }
 }
});

test('Hugging Face has an ordinary service link and preserves the verdict links, noindex and sitemap policy',async()=>{
 const page=aiPages.find(page=>page.id==='ai-huggingface');
 assert.equal(page.url,'https://huggingface.co/');
 assert.equal(getExternalLinkRel(page.url),'noopener noreferrer');
 assert.equal(page.title.ru.length,59);
 assert.equal(page.logo,'/ai-huggingface.webp');
 assert.equal(page.logoFallback,'/ai-huggingface.png');
 assert.deepEqual(page.editorial.links.map(({href,label})=>[href,label.ru]),[
  ['/ai/bez-ogranicheniy','Другие нейросети без ограничений'],
  ['/foreign-cards','Как оплатить зарубежный сервис из России'],
 ]);
 for(const prefix of ['','en/','es/','zh/','ko/']){
  const html=await readFile(new URL(`../dist/${prefix}ai/hugging-face/index.html`,import.meta.url),'utf8');
  assert.match(html,/<meta name="robots" content="noindex, follow"/);
  assert.match(html,/<a href="https:\/\/huggingface\.co\/" rel="noopener noreferrer"/);
  for(const [slug,name] of [['numes','Numes'],['ghostmetal','Ghostmetal']])assert.ok(html.includes(`<a href="/${prefix}ai/${slug}">${name}</a>`));
 }
 const sitemap=await readFile(new URL('../dist/sitemap.xml',import.meta.url),'utf8');
 assert.doesNotMatch(sitemap,/\/ai\/hugging-face/);
});
