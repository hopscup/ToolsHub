import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {homeCopy,homeHeroCopy,homeSeo,homeFeaturedIds,homeGuideEnglish,homeGuideLink,homeLink,getHomeSelections,getHomeTasks} from '../src/data/homePage.js';
import {isCatalogOfferVisible} from '../src/lib/catalogLanguagePolicy.js';
import {homeStats} from '../src/lib/homeStats.js';
import {guideCatalog} from '../src/data/guideCatalog.js';
import {guidePages} from '../src/data/guidePages.js';
import {loadOffers} from './load-offers.mjs';
import {plainSeoText,getCatalogServiceFacts} from '../src/data/servicePresentation.js';
const {OFFERS,HOME_STATS}=await loadOffers({extraNames:['HOME_STATS']}),home=getHomeSelections(OFFERS);

test('homepage counts and featured services use live data without modifying the offer order',()=>{
 assert.equal(home.serviceCount,OFFERS.filter(offer=>offer.category!=='Guides').length);
 assert.equal(home.guideCount,guideCatalog.filter(guide=>!guide.enOnly&&guide.indexable!==false).length);
 assert.deepEqual(home.featured.map(offer=>offer.id),homeFeaturedIds);
 assert.deepEqual(homeFeaturedIds,['p6','p3','st-dark','zarub','vpn-all','ant-shardx']);
 const dates=Object.fromEntries(guidePages.map(page=>[page.id,page.datePublished]));
 for(const guide of home.guides)assert.notEqual(guide.indexable,false);
 for(let i=1;i<home.guides.length;i++)assert.ok(Date.parse(dates[home.guides[i-1].id])>=Date.parse(dates[home.guides[i].id]));
 assert.equal(home.guides.length,4);
});

test('RU and EN static homepages contain every authored hub paragraph, link, featured service and latest guide',async()=>{
 for(const language of ['ru','en']){
  const offers=OFFERS.filter(offer=>isCatalogOfferVisible(offer,language));
  const selection=getHomeSelections(offers,language);
  const html=await readFile(`dist/${language==='ru'?'':'en/'}index.html`,'utf8');
  const staticHtml=html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1]||'';
  const text=plainSeoText(staticHtml.replace(/<[^>]*>/g,' '));
  assert.equal((staticHtml.match(/<h1[ >]/g)||[]).length,1);
  assert.ok(html.includes(`<title>${homeSeo.title[language]}</title>`));
  for(const copy of [...Object.values(homeCopy),...Object.values(homeHeroCopy)])if(copy?.[language])for(const paragraph of Array.isArray(copy[language])?copy[language]:[copy[language]])assert.ok(text.includes(plainSeoText(paragraph)),paragraph);
  for(const task of homeHeroCopy.tasks.filter(task=>offers.some(offer=>offer.id===task.offerId))){assert.ok(text.includes(task.title[language]));const offer=OFFERS.find(item=>item.id===task.offerId);assert.ok(text.includes(offer.name));}
  assert.ok(staticHtml.includes('id="home-tasks"'));
  assert.deepEqual([...staticHtml.matchAll(/data-service-summary="([^"]+)"/g)].map(match=>match[1]),selection.featured.map(offer=>offer.id));
  for(const task of getHomeTasks(language)){assert.ok(text.includes(task.title[language]));assert.ok(text.includes(task.text[language]));for(const link of task.links){assert.ok(staticHtml.includes(`href="${homeLink(link.href,language)}"`));assert.ok(text.includes(link.label[language]));}}
  for(const offer of selection.featured){
    assert.ok(staticHtml.includes(`data-service-summary="${offer.id}"`));
    if(offer.promoCode)assert.ok(staticHtml.includes(`<code>${offer.promoCode}</code>`));
    for(const fact of getCatalogServiceFacts(offer,language))assert.ok(text.includes(plainSeoText(String(fact.value))),`${offer.id}: ${fact.key}`);
  }
  assert.equal(selection.guides.length,4);
  for(const guide of selection.guides){assert.ok(staticHtml.includes(`href="${homeGuideLink(guide,language)}"`));if(language==='en'&&homeGuideEnglish[guide.id])assert.ok(text.includes(homeGuideEnglish[guide.id].title));}
  if(language==='en') assert.doesNotMatch(staticHtml, /href="(?:\/en)?\/guides\/happ-marshrutizaciya"/);
  assert.ok(!/[\u2013\u2014]/u.test(Object.values(homeCopy).flatMap(value=>typeof value==='object'&&value?.[language]?[value[language]]:[]).join(' ')));
 }
});

test('EN homepage and catalogue only list translated guides, including task links', async () => {
 const translated=guideCatalog.filter(guide=>guide.hasEnglish && guide.indexable!==false);
 const expected=new Set(translated.map(guide=>'/en'+guide.route));
 assert.equal(getHomeSelections(OFFERS,'en').guideCount,expected.size);
 for(const dir of ['en','en/guides']){
  const html=await readFile(`dist/${dir}/index.html`,'utf8');
  const body=html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
  const links=[...body.matchAll(/href="((?:\/en)?\/(?:guides\/|proxy-vpn\/luchshie-)[^"]+)"/g)];
  const targets=new Set(links.map(match=>match[1]));
  // The English service collection is a landing page, not an article.
  if(dir==='en/guides') targets.delete('/en/guides/akkaunty-ip-gmail-kripta');
  const homeTargets = new Set([
    ...getHomeSelections(OFFERS,'en').guides.map(guide=>'/en'+guide.route),
    ...getHomeTasks('en').flatMap(task=>task.links.map(link=>'/en'+link.href)).filter(url=>expected.has(url)),
  ]);
  assert.equal(expected.size,7);
  assert.deepEqual(targets,dir==='en' ? homeTargets : expected);
 }
});

test('homepage composes the existing service and guide renderers and leaves inactive category navigation',async()=>{
 const app=await readFile('src/App.tsx','utf8'),hub=await readFile('src/components/HomeHub.tsx','utf8');
 assert.ok(app.includes('services={renderServiceCards(home.featured)}'));
 assert.ok(app.includes('const isActive = !isHomeHub && activeCategory === cat.id'));
 assert.ok(app.includes('!isHomeHub && Boolean(activeCategoryData'));
 assert.ok(app.includes('isHomeHub ? <HomeHero'));
 assert.ok(app.includes("stats={lang === 'en' ? { ...HOME_STATS, services: home.serviceCount, guides: home.guideCount, categories: catalogCategories.filter(cat => cat.id !== 'Guides').length } : HOME_STATS}"));
 assert.deepEqual(HOME_STATS,homeStats(OFFERS,home.guideCount));
 assert.ok(hub.includes('id="home-tasks"'));
 assert.ok(!hub.includes('<style'));assert.ok(!hub.includes('animate='));
 assert.equal(homeLink('/guides/antidetekt-na-telefone','en'),'/en/guides/antidetekt-na-telefone');
 assert.equal(homeLink('/ai','en'),'/en/ai');
});

test('hero markup, styles and stats retain the approved locale-specific layout',async()=>{
 const hash=text=>createHash('sha256').update(text.replaceAll('\r\n','\n').trim()).digest('hex');
 const hero=await readFile('src/components/HomeHero.tsx','utf8');
 const layout=hero.slice(hero.indexOf('export function HomeHero')).replace('homeHeroCopy.lead.en', "'Everything I use myself: proxies, antidetect browsers, accounts, numbers and foreign cards. Each card covers what you need to know before buying: prices, payment, promo codes and every caveat.'");
 assert.ok(layout.includes('<a className="home-hero-task" href={getOfferHref(offer)}'));
 assert.equal(hash(layout),'5fb91abe9ee7e7a696ae659076b57e94fdb6e7f049285fa1af7efe4c91a1f1a3');
 assert.equal(hash(await readFile('src/components/home-hero.css','utf8')),'0252951a7ea3b9c77d71f6a08a1d58ba993e5e6dff57ffaf58cbdf8745009d86');
 assert.ok(!hero.includes('prefers-reduced-motion'));
 const hashes={
  'src/lib/homeStats.js':'41b65dba94c72a2f51d2895e51f894387a928c17554112e1690c6c54be3e16e4',
 };
 for(const [file,expected]of Object.entries(hashes))assert.equal(createHash('sha256').update((await readFile(file,'utf8')).replaceAll('\r\n','\n')).digest('hex'),expected,file);
});

test('supplied stats count actual services, ruble payments and published indexable guides',()=>{
 assert.deepEqual(homeStats(OFFERS,home.guideCount),{services:115,rub:70,guides:21});
 assert.equal(homeStats([{category:'Antidetect',details:{paymentMethods:{ru:'SberPay',en:'Crypto'}}}],0).rub,1);
 assert.deepEqual(homeStats([{category:'Guides'},{category:'Proxy',details:{paymentMethods:{ru:'СБП'}}},{category:'Cards',cardStats:{topup:{en:'Russian card'}}},{category:'AI',details:{paymentMethods:{ru:'USDT'}}}],7),{services:3,rub:2,guides:7});
});

test('shared header and mobile menu retain approved navigation while footer and theme stay intact',async()=>{
 const hash=text=>createHash('sha256').update(text.replaceAll('\r\n','\n')).digest('hex'),s=await readFile('src/App.tsx','utf8');
 const header=s.slice(s.indexOf('      {/* Unified Header & Navigation */}'),s.indexOf('      {/* Hero Section */}')),a=s.indexOf('      <footer className='),footer=s.slice(a,s.indexOf('      </footer>',a)+15);
 assert.match(header, /<header className="site-unified-header[\s\S]*<nav className="site-section-navigation/);
 assert.equal(hash(header),'ff0af7509e7fab279efdb8ae6b4ac3b1e5e2022e3e2e952792c5395b0dcc9027');
 assert.equal(hash(footer),'9e3a50a951d18276e194d29ea5e87dfabc8f604c63d4e8d0a48ad834e8169d30');
 assert.equal(hash(await readFile('src/components/MobileNavigation.tsx','utf8')),'7f7485140ad0910c6cf9c359fe00d56994578de5954d90f51454617187498ceb');
 const theme=await readFile('src/components/SiteTheme.tsx','utf8');
 assert.ok(theme.includes("useState<SiteTheme>('dark')"));
 assert.ok(theme.includes('sync();'));
 assert.equal(hash(theme),'f0cfcb17e34be9ec3081088d6ae495f088bdccc7fc361d133317273ed41dd64e');
});
