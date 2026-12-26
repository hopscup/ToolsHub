import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseFragment } from 'parse5';
import {pageLayers} from './html-layers.mjs';
import { accountShopPages } from '../src/data/accountShopPages.js';
import { getPartnerIntroduction, partnerMetadataById } from '../src/data/partnerCardRefresh.js';
import { aiPages } from '../src/data/aiPages.js';
import { getServiceEditorialSections } from '../src/data/servicePresentation.js';
import { a6apiArticle, createA6apiContent } from '../src/data/a6apiContent.js';
import { antidetectPages } from '../src/data/antidetectPages.js';
import { cryptoExchangePages } from '../src/data/cryptoExchangePages.js';
import { foreignCardPages } from '../src/data/foreignCardPages.js';
import { guidePages } from '../src/data/guidePages.js';
import { guideCatalog, indexableGuideCatalog } from '../src/data/guideCatalog.js';
import { isAffiliateUrl } from '../src/lib/externalLinks.js';
import { matchesCatalogFilter } from '../src/lib/catalogCounts.js';
import { qrCardLabels, zarubQrDescription } from '../src/data/cryptoQrDetails.js';
import { getQrOffers, getQrTileDetails } from '../src/lib/qrCatalog.js';
import { legacyIndexedRoutes } from '../src/data/legacyIndexedRoutes.js';
import { isIndexablePath, indexablePaths, getCanonicalPath, getIndexAlternates, getLanguageSwitchPath, absoluteIndexUrl } from '../src/data/indexPolicy.js';
import { loadOffers } from './load-offers.mjs';
import { getServiceAlternatives, getServiceFacts, getServiceTextGroups, localizedServiceValue, serviceCategoryRoutes, plainSeoText, normalizeServiceText } from '../src/data/servicePresentation.js';
import { isGuideVisible, getVisibleCatalogOffers, isCatalogCategoryVisible, isCatalogOfferVisible, localizeOffer } from '../src/lib/catalogLanguagePolicy.js';
import { siteDateModified } from '../src/data/buildDate.js';
import { proxyGuideMeta, proxyGuideEnglishMeta, getProxyGuide } from '../src/data/proxyGuideContent.js';
import { mobileIpGuideMeta } from '../src/data/mobileIpGuideContent.js';
import { isServiceMetaDescription } from '../src/data/servicePresentation.js';
import { seoLandingPages } from '../src/data/seoLandingPages.js';
import { smsPages } from '../src/data/smsPages.js';
import { socialPages } from '../src/data/socialPages.js';
import { steamPages } from '../src/data/steamPages.js';
import { vpsPages } from '../src/data/vpsPages.js';
import {articleFallbackByRoute, mobileProxyMeta, mobileProxyEnglishMeta} from '../src/data/articleFallbackContent.js';
import {getMobileProxyComparison} from '../src/data/mobileProxyComparison.js';
import { claudeRecoveryArticle } from '../src/data/claudeRecoveryArticle.js';
import { claudeGuideArticle } from '../src/data/claudeGuideArticle.js';
import { accountFarmArticle, createAccountFarmContent } from '../src/data/accountFarmContent.js';
import { serviceOverviewArticles } from '../src/data/serviceOverviewArticles.js';
import { createAntidetectOverviewContent } from '../src/data/antidetectOverviewContent.js';
import { virtualNumberArticle, createVirtualNumberContent } from '../src/data/virtualNumberContent.js';
import { rfNumbersArticle, createRfNumbersContent } from '../src/data/rfNumbersContent.js';
import { happRoutingArticle, createHappRoutingContent } from '../src/data/happRoutingContent.js';
import { vpn4gArticle, createVpn4gContent } from '../src/data/vpn4gContent.js';
import { youtubeFarmArticle, createYoutubeFarmContent } from '../src/data/youtubeFarmContent.js';
import { aiSubscriptionsArticle, createAiSubscriptionsContent } from '../src/data/aiSubscriptionsContent.js';
import { mobileAntidetectArticle, createMobileAntidetectContent } from '../src/data/mobileAntidetectContent.js';
import { createGuideRefreshContent, guideRefreshMeta } from '../src/data/guideRefreshContent.js';
import { antidetectSetupMeta, getSetupGuide } from '../src/data/antidetectSetupContent.js';
import { getRuBreadcrumbs, getRuHeadMetadata } from '../src/lib/ruHeadMetadata.js';
import { getEnBreadcrumbs } from '../src/lib/breadcrumbs.js';

const distDir = path.resolve('dist');
const siteUrl = 'https://hopscup.tools';
const languages = [
  { prefix: '', htmlLang: 'ru-RU', hrefLang: 'ru', indexable: true },
  { prefix: '/en', htmlLang: 'en', hrefLang: 'en', indexable: true },
  { prefix: '/es', htmlLang: 'es', hrefLang: 'es', indexable: false },
  { prefix: '/zh', htmlLang: 'zh-CN', hrefLang: 'zh-CN', indexable: false },
  { prefix: '/ko', htmlLang: 'ko-KR', hrefLang: 'ko-KR', indexable: false },
];
const { OFFERS } = await loadOffers();
const offerByRoute = new Map(OFFERS.filter(offer => offer.slug && offer.category !== 'Guides').map(offer => [`${serviceCategoryRoutes[offer.category]}/${offer.slug}`, offer]));
const categoryRoutes = [
  '/ai',
  '/proxy-vpn',
  '/antidetect',
  '/account-shop',
  '/foreign-cards',
  '/crypto-exchange',
  '/sms-activators',
  '/vps',
  '/social-boost',
  '/steam-topup',
  '/guides',
  ...seoLandingPages.map((page) => page.route),
];
const serviceRoutes = [
  '/proxy-vpn/quattro-vpn',
  '/proxy-vpn/taynik-vpn',
  ...aiPages.map(page => `/ai/${page.slug}`),
  '/proxy-vpn/luchshie-proksi',
  '/proxy-vpn/luchshie-mobilnye-proksi',
  '/proxy-vpn/proxyshard',
  '/proxy-vpn/proxyline',
  '/proxy-vpn/proxywing',
  '/proxy-vpn/proxy-seller',
  '/proxy-vpn/proxy6',
  '/proxy-vpn/mobileproxy',
  '/proxy-vpn/proxys-io',
  '/proxy-vpn/all-vpn',
  '/proxy-vpn/ppl-vpn',
  '/proxy-vpn/prostovpn',
  '/proxy-vpn/giga-vpn',
  '/proxy-vpn/tochka-g',
  '/proxy-vpn/giga-dollar-vpn',
  '/proxy-vpn/imp-vpn',
  ...accountShopPages.map((page) => `/account-shop/${page.slug}`),
  ...antidetectPages.map((page) => `/antidetect/${page.slug}`),
  ...foreignCardPages.map((page) => `/foreign-cards/${page.slug}`),
  ...cryptoExchangePages.map((page) => `/crypto-exchange/${page.slug}`),
  ...smsPages.map((page) => `/sms-activators/${page.slug}`),
  ...vpsPages.map((page) => `/vps/${page.slug}`),
  ...socialPages.map((page) => `/social-boost/${page.slug}`),
  ...steamPages.map((page) => `/steam-topup/${page.slug}`),
  ...guidePages.map((page) => `/guides/${page.slug}`),
];
const routes = [...categoryRoutes, ...serviceRoutes];
const articleRoutes = new Set([
  '/proxy-vpn/luchshie-proksi',
  '/proxy-vpn/luchshie-mobilnye-proksi',
  ...guidePages.map((page) => `/guides/${page.slug}`),
]);
const noIndexRoutes = new Set(guidePages.filter(page => page.indexable === false).map(page => `/guides/${page.slug}`));

const errors = [];
const titles = new Set();
const read = (file) => readFile(path.join(distDir, file), 'utf8');
const matches = (html, expression) => [...html.matchAll(expression)];
const escapeHtml = (value) => plainSeoText(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const decodeHtml = (value = '') => parseFragment(`<textarea>${value}</textarea>`).childNodes[0]?.childNodes[0]?.value || '';
const checkRuHead = (html, route) => {
  const title = decodeHtml(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]);
  const description = decodeHtml(html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1]);
  if (!title || title.length > 60 || / \| Hopscup Tools$/.test(title)) errors.push(`Invalid RU title: ${route} (${title.length})`);
  // The description audit covers the indexable RU pages, not the existing noindex copy.
  if (!description || (isIndexablePath(route) && description.length > 160)) errors.push(`Invalid RU description: ${route} (${description.length})`);
  if (/[\u2013\u2014]/.test(title + description)) errors.push(`Forbidden punctuation in RU metadata: ${route}`);
  for (const [attribute, key, value] of [['property', 'og:title', title], ['name', 'twitter:title', title], ['property', 'og:description', description], ['name', 'twitter:description', description]]) {
    const pattern = new RegExp(`<meta ${attribute}="${key}" content="([^"]*)" />`);
    if (decodeHtml(html.match(pattern)?.[1]) !== value) errors.push(`Wrong ${key}: ${route}`);
  }
};

const checkIndexPolicy = (html, route) => {
  const indexable = isIndexablePath(route);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)" \/>/)?.[1];
  const robots = html.match(/<meta name="robots" content="([^"]+)" \/>/)?.[1];
  if (canonical !== absoluteIndexUrl(getCanonicalPath(route))) errors.push(`Wrong canonical: ${route}`);
  if (indexable ? !robots?.startsWith('index, follow') : robots !== 'noindex, follow') errors.push(`Wrong robots policy: ${route}`);
  if (indexable && !isIndexablePath(new URL(canonical, siteUrl).pathname)) errors.push(`Indexable canonical points to a closed URL: ${route}`);
  const actual = matches(html, /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)" \/>/g).map(([, language, href]) => ({ language, href }));
  const expected = getIndexAlternates(route).map(item => ({ language: item.language, href: absoluteIndexUrl(item.path) }));
  if (JSON.stringify(actual) !== JSON.stringify(expected)) errors.push(`Wrong hreflang set: ${route}`);
  for (const item of actual) if (!isIndexablePath(new URL(item.href, siteUrl).pathname)) errors.push(`Hreflang points to a closed URL: ${route}`);
  const switcher = html.match(/<nav data-language-switcher[^>]*>([\s\S]*?)<\/nav>/)?.[1] || '';
  for (const language of ['ru', 'en']) if (!switcher.includes(`href="${getLanguageSwitchPath(route, language)}"`)) errors.push(`Missing static language link ${language}: ${route}`);
};

const checkServiceContent = (html, offer, language, route) => {
  const code = language.hrefLang;
  const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
  const metaDescription = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const isMeta = text => isServiceMetaDescription(escapeHtml(text), metaDescription);
  for (const fact of getServiceFacts(offer, code)) {
    if (!content.includes(`<dd>${escapeHtml(fact.value)}</dd>`)) errors.push(`Missing service fact ${fact.key}: ${route}`);
  }
  const texts = [getPartnerIntroduction(offer, code) || localizedServiceValue(offer.description, code), localizedServiceValue(offer.details?.descriptionDetailed, code), localizedServiceValue(offer.details?.targetAudience, code), localizedServiceValue(offer.editorial?.description, code), localizedServiceValue(offer.editorial?.verdict, code), ...(offer.promoCode ? [localizedServiceValue(offer.promoDiscount, code)] : []), ...getServiceTextGroups(offer, code).flatMap(group => group.items)].filter(Boolean);
  texts.push(...getServiceEditorialSections(offer, code).flatMap(section => [section.intro, ...section.items, section.outro].filter(Boolean)));
  const visibleContent = normalizeServiceText(content.replace(/<\/(?:p|li|h[1-6]|div|section|dd|dt)>/gi, ' ').replace(/<[^>]*>/g, ''));
  for (const text of texts.filter(text => !isMeta(text))) if (!visibleContent.includes(normalizeServiceText(escapeHtml(text)))) errors.push(`Missing service text: ${route}: ${text}`);
  const metaParagraphs = matches(content, /<p\b[^>]*>([\s\S]*?)<\/p>/g)
    .filter(([, paragraph]) => isServiceMetaDescription(paragraph.replace(/<[^>]*>/g, ''), metaDescription));
  const authorIntroduction = getPartnerIntroduction(offer, code) || localizedServiceValue(offer.description, code);
  // A meta summary may quote the author introduction, but must not add repeated SEO filler.
  if (metaParagraphs.length > 1 || (metaParagraphs.length && !isMeta(authorIntroduction))) {
    errors.push(`Unexpected or repeated meta-description paragraph: ${route}`);
  }
  if (offer.promoCode && !content.includes(`<code>${escapeHtml(offer.promoCode)}</code>`)) errors.push(`Missing service promo: ${route}`);
  if (!content.includes(`href="${escapeHtml(localizeOffer(offer, code).url)}"`)) errors.push(`Missing service CTA: ${route}`);
  const alternatives = getServiceAlternatives(offer, getVisibleCatalogOffers(OFFERS, code));
  if (alternatives.length !== (isCatalogCategoryVisible(offer.category, code) ? 3 : 0)) errors.push(`Unexpected alternative count for ${route}`);
  for (const item of alternatives) if (!content.includes(`href="${language.prefix}${serviceCategoryRoutes[item.category]}/${item.slug}"`)) errors.push(`Missing alternative ${item.id}: ${route}`);
  if (html.includes('data-landing-links')) errors.push(`Service page has redundant landing navigation: ${route}`);
};

const checkSectionSummaries = (html, language, route) => {
  const landing = seoLandingPages.find(page => page.route === route);
  const category = landing?.category || Object.keys(serviceCategoryRoutes).find(key => serviceCategoryRoutes[key] === route);
  if (!category || category === 'Guides') return;
  const qr = landing?.subFilter === 'USDTQR';
  const offers = qr ? getQrOffers(OFFERS) : OFFERS.filter(offer => isCatalogOfferVisible(offer, language.hrefLang) && offer.category === category && (category === 'AI'
    ? matchesCatalogFilter(offer, landing?.subFilter)
    : (!landing?.subFilter || landing.subFilter === 'None' || offer.subCategory === landing.subFilter || offer.subCategories?.includes(landing.subFilter))));
  const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
  const summaries = matches(content, /<section data-service-summary="([^"]+)">([\s\S]*?)<\/section>/g);
  if (summaries.length !== offers.length) errors.push(`Wrong service summary count: ${route}`);
  for (const [, id, summary] of summaries) {
    const offer = offers.find(item => item.id === id);
    if (!offer) { errors.push(`Unexpected service summary: ${route}: ${id}`); continue; }
    if (/data-service-(?:content|alternatives|group|cta)|href="https?:\/\//.test(summary)) errors.push(`Section summary contains full or external service content: ${route}: ${id}`);
    const facts = summary.match(/<p data-summary-facts>([\s\S]*?)<\/p>/)?.[1] || '';
    const limit = qr || ((category === 'AI' || id === 'vps-aeza') && localizedServiceValue(offer.details?.price, language.hrefLang)) ? 4 : 3;
    if (matches(facts, /<span>/g).length > limit) errors.push(`Too many service summary facts: ${route}: ${id}`);
    if (qr) {
      const details = getQrTileDetails(offer);
      for (const [key, label] of Object.entries(qrCardLabels)) {
        const row = [label, details[key]].map(value => escapeHtml(localizedServiceValue(value, language.hrefLang))).join(': ');
        if (!facts.includes(`<span>${row}</span>`)) errors.push(`Missing QR fact: ${route}: ${id}: ${key}`);
      }
    }
    const description = escapeHtml(localizedServiceValue(qr && id === 'zarub' ? zarubQrDescription : offer.description, language.hrefLang));
    if (category === 'AI' && summary.includes(description)) errors.push(`AI preview contains editorial introduction: ${route}: ${id}`);
    if (category !== 'AI' && !summary.includes(description)) errors.push(`Missing short service description: ${route}: ${id}`);
    if (offer.slug) {
      const href = `${language.prefix}${serviceCategoryRoutes[offer.category]}/${offer.slug}`;
      if (matches(summary, /<a\b/g).length !== 2 || !summary.includes(`<h2><a href="${href}">`)) errors.push(`Wrong internal service summary links: ${route}: ${id}`);
    }
  }
};

const checkArticleContent = (html, route, localizedRoute) => {
  const locale = localizedRoute === route ? 'ru' : localizedRoute.split('/')[1];
  const numberGuide = route === `/guides/${virtualNumberArticle.slug}` ? createVirtualNumberContent(OFFERS)
    : route === `/guides/${happRoutingArticle.slug}` ? createHappRoutingContent(OFFERS)
    : route === `/guides/${vpn4gArticle.slug}` ? createVpn4gContent(OFFERS)
    : route === `/guides/${rfNumbersArticle.slug}` ? createRfNumbersContent(OFFERS)
    : route === `/guides/${youtubeFarmArticle.slug}` ? createYoutubeFarmContent(OFFERS)
    : route === `/guides/${aiSubscriptionsArticle.slug}` ? createAiSubscriptionsContent(OFFERS)
    : route === `/guides/${mobileAntidetectArticle.slug}` ? createMobileAntidetectContent(OFFERS, locale)
    : route === `/guides/${a6apiArticle.slug}` ? createA6apiContent(OFFERS) : undefined;
  if (numberGuide) {
    const { article, checklist } = numberGuide;
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    const visit = value => {
      if (Array.isArray(value)) return value.forEach(visit);
      if (!value || typeof value !== 'object') return;
      if (value.text?.trim() && !content.includes(escapeHtml(value.text.trim()))) errors.push(`Missing virtual number guide text: ${localizedRoute}: ${value.text}`);
      if (value.href && !content.includes(`href="${escapeHtml(value.href)}"`)) errors.push(`Missing virtual number guide link: ${localizedRoute}: ${value.href}`);
      Object.values(value).forEach(visit);
    };
    visit([article.blocks, article.introParagraphs, checklist.items, checklist.sources, checklist.note]);
    for (const text of [article.intro, ...article.introParagraphs.filter(part => typeof part === 'string'), ...(article.introCallout ? [article.introCallout.text] : []), ...(article.video ? [article.video.caption] : []), checklist.action.label]) {
      if (!content.includes(escapeHtml(text))) errors.push(`Incomplete virtual number guide: ${localizedRoute}: ${text}`);
    }
    if (!content.includes(`<h1>${escapeHtml(article.title)}</h1>`) || !content.includes('data-article-checklist') || article.video && !content.includes(`href="${article.video.url}"`)) errors.push(`Missing virtual number guide structure: ${localizedRoute}`);
    if (article.id === happRoutingArticle.id) {
      const images = article.blocks.filter(block => block.type === 'image');
      if (images.length !== 13 || /happ-14|iframe|data-article-video/.test(content)) errors.push(`Unexpected Happ image or video content: ${localizedRoute}`);
      for (const image of images) {
        if (!content.includes(`src="${image.src}"`) || !content.includes(`alt="${escapeHtml(image.alt)}"`)) errors.push(`Missing Happ screenshot: ${localizedRoute}: ${image.src}`);
      }
      if ((content.match(/max-width:360px/g) || []).length !== 13) errors.push(`Wrong Happ screenshot display width: ${localizedRoute}`);
    }
    if (article.id === vpn4gArticle.id) {
      const table = article.blocks.find(block => block.type === 'table');
      if (table.rows.length !== 9 || !content.includes('<table')) errors.push(`Missing VPN 4G table: ${localizedRoute}`);
      if (!content.includes(`src="${article.videoPoster.src}"`)) errors.push(`Missing VPN 4G video poster: ${localizedRoute}`);
    }
    if (/FAQPage|Похожие статьи|data-related-guides|[—–]/.test(content)) errors.push(`Unrequested virtual number guide content: ${localizedRoute}`);
    const schema = JSON.parse(html.match(/<script[^>]*id="structured-data"[^>]*>([\s\S]*?)<\/script>/)?.[1] || '[]').find(item => item['@type'] === 'Article');
    if (schema?.datePublished !== article.datePublished || schema?.dateModified !== article.dateModified) errors.push(`Wrong fixed virtual number guide dates: ${localizedRoute}`);
  }
  if (route === '/sms-activators/virtualnye-nomera') {
    const prefix = localizedRoute.slice(0, -route.length);
    if (!html.includes(`href="${prefix}/guides/${virtualNumberArticle.slug}"`)) errors.push(`Missing virtual number guide landing link: ${localizedRoute}`);
  }
  if (route === '/account-shop/podpiski-neyrosetey') {
    const prefix = localizedRoute.slice(0, -route.length);
    if (!html.includes(`href="${prefix}/guides/${aiSubscriptionsArticle.slug}"`)) errors.push(`Missing subscriptions guide landing link: ${localizedRoute}`);
  }
  const overview = serviceOverviewArticles.find(article => `/guides/${article.slug}` === route);
  if (overview) {
    const { article, checklist } = createAntidetectOverviewContent(overview, OFFERS, locale);
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    const visit = value => {
      if (Array.isArray(value)) return value.forEach(visit);
      if (!value || typeof value !== 'object') return;
      if (value.text?.trim() && !content.includes(escapeHtml(value.text.trim()))) errors.push(`Missing antidetect overview text: ${localizedRoute}: ${value.text}`);
      if (value.href && !content.includes(`href="${escapeHtml(value.href)}"`)) errors.push(`Missing antidetect overview link: ${localizedRoute}: ${value.href}`);
      Object.values(value).forEach(visit);
    };
    const introduction = [article.intro, ...article.introParagraphs, article.introNote];
    visit([article.blocks, checklist, ...introduction.filter(Array.isArray)]);
    for (const text of [...introduction.filter(item => typeof item === 'string'), article.video?.caption, checklist?.action?.label].filter(Boolean)) {
      if (!content.includes(escapeHtml(text))) errors.push(`Incomplete antidetect overview: ${localizedRoute}: ${text}`);
    }
    if (!content.includes(`<h1>${escapeHtml(article.title)}</h1>`) || !content.includes('<table') || (checklist && !content.includes('data-article-checklist')) || (article.video && !content.includes(`href="${article.video.url}"`)) || !content.includes(`src="${article.cover.src}"`)) errors.push(`Missing antidetect overview structure: ${localizedRoute}`);
    if (overview.id === 'guide-free-antidetect' && !content.includes('<blockquote>')) errors.push(`Missing MCP prompt quote: ${localizedRoute}`);
    if (/FAQPage|Похожие статьи|data-related-guides|[—–]/.test(content) || html.includes('"@type":"FAQPage"')) errors.push(`Unrequested antidetect overview blocks or punctuation: ${localizedRoute}`);
    const schema = JSON.parse(html.match(/<script[^>]*id="structured-data"[^>]*>([\s\S]*?)<\/script>/)?.[1] || '[]').find(item => item['@type'] === 'Article');
    if (schema?.datePublished !== article.datePublished || schema?.dateModified !== article.dateModified) errors.push(`Wrong fixed antidetect overview dates: ${localizedRoute}`);
  }
  const refreshedPage = guidePages.find(page => `/guides/${page.slug}` === route && guideRefreshMeta[page.id]);
  if (refreshedPage) {
    const article = createGuideRefreshContent(OFFERS)[refreshedPage.id];
    const meta = guideRefreshMeta[refreshedPage.id];
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    for (const block of article.blocks) {
      const parts = block.type === 'paragraph' ? block.content : block.type === 'list' ? block.items.flat() : [];
      const texts = block.type === 'image' ? [block.caption] : block.text ? [block.text] : parts.map(part => part.text.trim());
      for (const text of texts) if (!content.includes(escapeHtml(text))) errors.push(`Missing refreshed guide text: ${localizedRoute}: ${text}`);
      for (const part of parts.filter(part => part.href)) if (!content.includes(`href="${escapeHtml(part.href)}"`)) errors.push(`Missing refreshed guide link: ${localizedRoute}: ${part.href}`);
      if (block.type === 'image' && (!content.includes(`src="${block.src}"`) || !content.includes(`alt="${escapeHtml(block.alt)}"`))) errors.push(`Missing refreshed guide screenshot: ${localizedRoute}: ${block.src}`);
    }
    if (!content.includes(`<h1>${escapeHtml(article.title)}</h1>`)) errors.push(`Wrong refreshed guide H1: ${localizedRoute}`);
    if (/FAQPage|Похожие статьи|data-related-guides/.test(html)) errors.push(`Unrequested guide blocks: ${localizedRoute}`);
    const schema = JSON.parse(html.match(/<script[^>]*id="structured-data"[^>]*>([\s\S]*?)<\/script>/)?.[1] || '[]').find(item => item['@type'] === 'Article');
    if (schema?.datePublished !== meta.datePublished || schema?.dateModified !== meta.dateModified) errors.push(`Wrong fixed refreshed guide dates: ${localizedRoute}`);
  }
  if (route === '/guides/account-farm') {
    const { article, checklist } = createAccountFarmContent(OFFERS);
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    const parts = [article.title, article.intro, ...article.blocks.flatMap(block => block.type === 'paragraph' ? block.content.map(part => part.text.trim()) : block.type === 'image' ? [block.caption] : [block.text]), ...checklist.items.flat().map(part => part.text), checklist.action.label];
    for (const part of parts) if (!content.includes(escapeHtml(part))) errors.push(`Missing complete account farm text: ${localizedRoute}: ${part}`);
    for (const image of [article.cover, ...article.blocks.filter(block => block.type === 'image')]) {
      if (!content.includes(`src="${image.src}"`) || !content.includes(`alt="${escapeHtml(image.alt)}"`)) errors.push(`Missing account farm image: ${localizedRoute}: ${image.src}`);
    }
    for (const link of [...article.blocks.filter(block => block.type === 'paragraph').flatMap(block => block.content), ...checklist.sources.flatMap(source => source.links)].filter(part => part.href)) {
      if (!content.includes(`href="${escapeHtml(link.href)}"`)) errors.push(`Missing account farm link: ${localizedRoute}: ${link.href}`);
    }
    if (/EditThisCookie|EditCookie|auth_token|Vak-sms|Навигация|Похожие статьи|FAQPage|image-(?:11|12|13|14|17|18|19|20|25|26|27|36)\./.test(content)) errors.push(`Obsolete account farm content returned: ${localizedRoute}`);
    const original = { title: article.seoTitle, description: article.description };
    const metadata = localizedRoute === route ? getRuHeadMetadata(route, original) : original;
    if (!html.includes(`<title>${escapeHtml(metadata.title)}</title>`) || !html.includes(`<h1>${escapeHtml(article.title)}</h1>`) || !html.includes(`<meta name="description" content="${escapeHtml(metadata.description)}"`)) errors.push(`Wrong account farm metadata: ${localizedRoute}`);
    const schema = JSON.parse(html.match(/<script[^>]*id="structured-data"[^>]*>([\s\S]*?)<\/script>/)?.[1] || '[]').find(item => item['@type'] === 'Article');
    if (schema?.datePublished !== article.datePublished || schema?.dateModified !== article.dateModified) errors.push(`Wrong account farm dates: ${localizedRoute}`);
  }
  const setupGuide = route === '/guides/kak-nastroit-antidetect-brauzer' && getSetupGuide(OFFERS, localizedRoute !== route);
  if (setupGuide) {
    const { copy, additions, checklist } = setupGuide;
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    const parts = [copy.mainRule, ...copy.foundation.map(part => part.text.trim()), ...copy.roles.flatMap(role => [role.title, role.text]), ...copy.settings.flatMap(row => [row.name, row.value]), ...copy.browserIntros,
      ...copy.checkers.flatMap(checker => [checker.title, checker.text]), ...copy.checks.flatMap(row => row.map(part => part.text.trim())), copy.warning, ...copy.mistakes, copy.closing,
      ...additions.free.map(part => part.text.trim()), ...additions.proxy.map(part => part.text.trim()), ...additions.airplane.map(part => part.text.trim()), ...additions.freeMore.map(part => part.text.trim()), additions.proxyMore.text, additions.connection,
      ...checklist.items.flat().map(part => part.text), checklist.action.label];
    for (const part of parts) if (!content.includes(escapeHtml(part))) errors.push(`Missing complete antidetect article text: ${localizedRoute}: ${part}`);
    for (const image of [setupGuide.cover, ...copy.screenshots]) {
      if (!content.includes(`src="${image.src}"`) || !content.includes(`alt="${escapeHtml(image.alt)}"`) || image.caption && !content.includes(escapeHtml(image.caption))) errors.push(`Missing antidetect article image: ${localizedRoute}: ${image.src}`);
    }
    for (const link of [...additions.free, ...additions.proxy, ...additions.freeMore, ...checklist.sources.flatMap(source => source.links)].filter(part => part.href)) {
      if (!content.includes(`href="${escapeHtml(link.href)}"`)) errors.push(`Missing antidetect article link: ${localizedRoute}: ${link.href}`);
    }
    if (content.includes('Похожие статьи') || content.includes('id="faq"') || html.includes('"@type":"FAQPage"')) errors.push(`Removed article block returned: ${localizedRoute}`);
  }
  if (route === `/guides/${claudeRecoveryArticle.slug}`) {
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    const segments = (parts) => parts.map(part => part.text);
    const text = [claudeRecoveryArticle.title, claudeRecoveryArticle.intro, ...claudeRecoveryArticle.blocks.flatMap(block => {
      if (block.type === 'paragraph') return segments(block.content);
      if (block.type === 'list') return block.items.flatMap(segments);
      if (block.type === 'table') return [...block.headers, ...block.rows.flat()].flatMap(segments);
      return [block.text];
    })];
    for (const part of text) if (!content.includes(escapeHtml(part))) errors.push(`Missing recovery article text: ${localizedRoute}: ${part}`);
    if (matches(content, /<pre\b/g).length !== 8 || !content.includes('<table')) errors.push(`Missing recovery article prompts or table: ${localizedRoute}`);
  }
  if (route === '/proxy-vpn/luchshie-proksi' && localizedRoute !== route) {
    const { proxyProviders, proxyGuideMeta: meta, images } = getProxyGuide(OFFERS, true);
    const body = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    for (const value of [meta.heading, meta.intro, meta.cover.src, ...proxyProviders.flatMap(p => [p.note, p.url, p.promoCode]),
      ...Object.values(images).flatMap(image => [image.src, image.alt, image.caption])]) {
      if (!body.includes(escapeHtml(value))) errors.push(`Missing English proxy guide content: ${localizedRoute}: ${value}`);
    }
    return;
  }
  const comparison = route === '/proxy-vpn/luchshie-mobilnye-proksi' && getMobileProxyComparison(OFFERS, localizedRoute !== route);
  const article = comparison ? comparison.article : setupGuide || articleFallbackByRoute[route];
  if (!article) return;
  const text = [article.title, article.intro, ...(article.before || []), ...(article.result ? [article.result] : []), ...article.sections.flatMap((part) => part.steps)];
  const links = [...article.sections.flatMap((part) => part.links), ...(article.links || [])];
  if (comparison) {
    const {meta: mobileProxyMeta, copy: mobileProxyCopy, providers: mobileProxyProviders, checklist: mobileProxyChecklist} = comparison;
    text.push(article.updated, mobileProxyCopy.shortHeading, mobileProxyCopy.short, mobileProxyCopy.shortNote, mobileProxyCopy.comparison, mobileProxyCopy.comparisonNote, mobileProxyCopy.methodology, mobileProxyCopy.geo, mobileProxyCopy.setupWarning,
      ...mobileProxyCopy.economy.map(part => part.text.trim()), ...mobileProxyCopy.mobileReasons, ...mobileProxyCopy.ipv4Reasons,
      ...mobileProxyCopy.providerColumns, ...mobileProxyCopy.typeColumns, ...mobileProxyCopy.typeRows.flat(), ...mobileProxyCopy.tariffChecks.flat(), ...mobileProxyCopy.setupSteps,
      mobileProxyChecklist.heading, ...mobileProxyChecklist.items.flat().map(part => part.text));
    links.push(mobileProxyCopy.providerLink, mobileProxyCopy.airplaneLink, mobileProxyChecklist.action, ...mobileProxyCopy.economy.filter(part => part.href));
    const content = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
    for (const screenshot of [mobileProxyMeta.cover, ...mobileProxyCopy.screenshots]) {
      if (!content.includes(`src="${screenshot.src}"`) || !content.includes(`alt="${escapeHtml(screenshot.alt)}"`)) errors.push(`Missing article image: ${localizedRoute}: ${screenshot.src}`);
      if (screenshot.caption) text.push(screenshot.caption);
    }
    if (content.includes('Частые вопросы') || /FAQPage|id="faq"|data-related-guides/.test(html)) errors.push(`Removed article blocks returned: ${localizedRoute}`);
    if (!html.includes(`<title>${escapeHtml(mobileProxyMeta.title)}</title>`) || !html.includes(`<meta name="description" content="${escapeHtml(mobileProxyMeta.description)}"`)) errors.push(`Wrong mobile comparison metadata: ${localizedRoute}`);
    const schema = JSON.parse(html.match(/<script[^>]*id="structured-data"[^>]*>([\s\S]*?)<\/script>/)?.[1] || '[]').find(item => item['@type'] === 'Article');
    if (schema?.datePublished !== mobileProxyMeta.datePublished || schema?.dateModified !== mobileProxyMeta.dateModified) errors.push(`Wrong mobile comparison dates: ${localizedRoute}`);
    for (const provider of mobileProxyProviders) {
      text.push(provider.name, provider.summary, provider.locations, provider.rotation, provider.billing, provider.entryPrice, ...provider.strengths, ...provider.limitations);
      links.push({ href: provider.url });
    }
  }
  if (!html.includes(`<h1>${escapeHtml(article.title)}</h1>`)) errors.push(`Wrong article H1: ${localizedRoute}`);
  for (const part of text) {
    if (!html.includes(escapeHtml(part))) errors.push(`Missing approved article content: ${localizedRoute}: ${part}`);
  }
  for (const { href } of links) {
    if (!html.includes(`href="${escapeHtml(href)}"`)) errors.push(`Missing article CTA: ${localizedRoute}: ${href}`);
  }
};

const englishGuideRoutes = new Set(guideCatalog.filter(page => page.hasEnglish).map(page => page.route));
const checkArticleFooter = (html, route, english) => {

  const footer = html.match(/<footer\b[^>]*data-article-social-footer[^>]*>([\s\S]*?)<\/footer>/)?.[1] || '';
  const nav = footer.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1] || '';
  if (!footer.includes(english ? 'More from Hopscup:' : 'Больше полезного тут:') || footer.indexOf('</nav>') > footer.indexOf('data-article-footer-banner') || !footer.includes('data-article-footer-banner')) errors.push(`Wrong article footer order: ${route}`);
  const footerLinks = matches(nav, /<a\b[^>]*href="([^"]+)"/g).map(match => match[1]);
  if (footerLinks.join('|') !== `https://t.me/hopscupcrpt|https://www.youtube.com/@hopscup|/${english ? 'en' : ''}`) errors.push(`Wrong article footer links: ${route}`);
  if (!nav.includes('>hopscup.tools</a>')) errors.push(`Wrong article site button: ${route}`);
};

const checkFallback = (html, route) => {
  if (matches(html, /<article class="seo-fallback"/g).length !== 1) {
    errors.push(`Expected one static fallback: ${route}`);
  }
  if (!/<noscript>\s*<article class="seo-fallback"[\s\S]*?<\/article>\s*<\/noscript>/.test(html)) {
    errors.push(`Static fallback must remain a complete no-JavaScript page: ${route}`);
  }
  const rules = matches(html, /\.seo-fallback[^{}]*\{([^{}]*)\}/g);
  const hidingDeclaration = /(?:display\s*:\s*none|visibility\s*:\s*(?:hidden|collapse)|opacity\s*:\s*0(?:\D|$)|(?:max-)?(?:width|height)\s*:\s*[01]px|overflow(?:-[xy])?\s*:\s*hidden|clip(?:-path)?\s*:|position\s*:\s*(?:absolute|fixed)|text-indent\s*:\s*-)/i;
  if (rules.length === 0 || rules.some((rule) => hidingDeclaration.test(rule[1]))) {
    errors.push(`Static fallback has missing or hiding styles: ${route}`);
  }
};

const checkLinkPolicy = (html, route) => {
  for (const [anchor, href] of matches(html, /<a\b[^>]*\bhref="([^"]+)"[^>]*>/g)) {
    const rel = new Set((anchor.match(/\brel="([^"]*)"/)?.[1] || '').split(/\s+/));
    const affiliate = isAffiliateUrl(href.replaceAll('&amp;', '&'));
    if (affiliate && !['sponsored', 'noopener', 'noreferrer'].every((value) => rel.has(value))) {
      errors.push(`Partner link missing rel tokens: ${route}: ${href}`);
    }
    if (!affiliate && rel.has('sponsored')) errors.push(`Non-partner link marked sponsored: ${route}: ${href}`);
  }
};

const checkGuideCatalog = (html, language) => {
  const fallback = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] || '';
  const hrefs = new Set(matches(fallback, /<a\b[^>]*\bhref="([^"]+)"/g).map((match) => match[1]));
  const code = language.prefix.slice(1) || 'ru';
  if (indexableGuideCatalog.length < 10) errors.push('Static guide catalogue must contain at least 10 indexable guides');
  for (const guide of guideCatalog) {
    const href = `${language.prefix}${guide.route}`;
    if (guide.indexable === false || !isCatalogOfferVisible(guide, code) || !isGuideVisible(guide, code)) {
      if (hrefs.has(href)) errors.push(`Excluded guide must not appear in static catalogue: ${href}`);
      continue;
    }
    if (!hrefs.has(href)) errors.push(`Missing guide catalogue link: ${href}`);
    for (const text of [guide.title, guide.description]) {
      if (!fallback.includes(escapeHtml(text[code] || text.en || text.ru))) {
        errors.push(`Missing shared guide title or description: ${href}`);
      }
    }
  }
};

for (const language of languages) {
  for (const route of routes) {
    if (!language.prefix && guideCatalog.some(guide => guide.enOnly && guide.route === route)) continue;
    const localizedRoute = `${language.prefix}${route}`;
    const file = path.join(localizedRoute, 'index.html');
    let html;

    try {
      const original = await read(file);
      const layers = pageLayers(original);
      if (layers.prerendered && layers.headingCount !== 1) errors.push(`Expected one prerendered H1: ${localizedRoute}`);
      html = layers.staticDocument;
    } catch {
      errors.push(`Missing page: ${localizedRoute}`);
      continue;
    }

    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
    checkFallback(html, localizedRoute);
    checkArticleContent(html, route, localizedRoute);
    const englishArticle = language.prefix && englishGuideRoutes.has(route);
    if (articleRoutes.has(route)) checkArticleFooter(html, localizedRoute, englishArticle);
    checkLinkPolicy(html, localizedRoute);
    if (language.indexable && offerByRoute.has(route)) checkServiceContent(html, offerByRoute.get(route), language, localizedRoute);
    if (language.indexable) checkSectionSummaries(html, language, route);
    if (route === '/guides') checkGuideCatalog(html, language);
    if (['/account-shop', '/account-shop/darkstore'].includes(route) && /DarkStore/.test(html)) {
      errors.push(`Outdated visible DarkStore brand: ${localizedRoute}`);
    }
    const description = html.match(/<meta name="description" content="([^"]+)" \/>/)?.[1]?.trim();
    if (!language.prefix) checkRuHead(html, localizedRoute);
    const robotsMeta = html.match(/<meta name="robots" content="([^"]+)" \/>/)?.[1];
    const h1Count = matches(html, /<h1[\s>]/g).length;
    const internalLinkCount = matches(html, /<a href="\/(?:en\/|es\/|zh\/|ko\/)?(?:proxy-vpn|antidetect|account-shop|foreign-cards|crypto-exchange|sms-activators|vps|social-boost|steam-topup|guides)(?:\/[^"]*)?"/g).length;
    const structuredDataText = html.match(/<script id="structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    const minimumDescriptionLength = language.hrefLang.startsWith('zh') ? 20 : 50;

    if (!title) errors.push(`Missing title: ${localizedRoute}`);
    if (language.hrefLang === 'en' && / \| Hopscup Tools$/.test(title || '')) errors.push(`Legacy EN title suffix: ${localizedRoute}`);
    if (language.indexable && /^\/(proxy-vpn|antidetect)(?:\/|$)/.test(route) && title?.length > 60) errors.push(`Proxy/antidetect title exceeds 60 characters: ${localizedRoute}`);

    const indexablePage = isIndexablePath(localizedRoute);
    if (title && indexablePage && titles.has(title)) errors.push(`Duplicate title: ${title}`);
    if (title && indexablePage) titles.add(title);
    if (!description || description.length < minimumDescriptionLength) errors.push(`Weak description: ${localizedRoute}`);
    checkIndexPolicy(html, localizedRoute);
    const expectedLang = englishArticle ? 'en' : articleRoutes.has(route) ? languages[0].htmlLang : language.htmlLang;
    if (html.match(/<html lang="([^"]+)"/)?.[1] !== expectedLang) errors.push(`Wrong lang: ${localizedRoute}`);
    if (!indexablePage && robotsMeta !== 'noindex, follow') errors.push(`Page expected to be noindex: ${localizedRoute}`);
    if (indexablePage && !robotsMeta?.startsWith('index, follow')) errors.push(`Indexable page has wrong robots meta: ${localizedRoute}`);
    if (h1Count !== 1) errors.push(`Expected one H1: ${localizedRoute}`);
    const minimumNavigationLinks = Math.min(10, Object.keys(serviceCategoryRoutes).filter(category => isCatalogCategoryVisible(category, language.hrefLang)).length);
    if (internalLinkCount < minimumNavigationLinks) errors.push(`Missing crawlable navigation: ${localizedRoute}`);

    try {
      const structuredData = JSON.parse(structuredDataText || 'null');
      const types = Array.isArray(structuredData) ? structuredData.map((item) => item?.['@type']) : [];
      const breadcrumbs = structuredData.filter(item => item['@type'] === 'BreadcrumbList');
      const heading = guidePages.find(page => `/guides/${page.slug}` === route)?.heading.ru
        || decodeHtml(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, ''));
      const expectedBreadcrumbs = [!language.prefix ? getRuBreadcrumbs(route, heading, siteUrl)
        : language.prefix === '/en' && indexablePage && getEnBreadcrumbs(route, heading, siteUrl)].filter(Boolean);
      if (JSON.stringify(breadcrumbs) !== JSON.stringify(expectedBreadcrumbs)) errors.push(`Wrong breadcrumb schema: ${localizedRoute}`);
      const pageType = articleRoutes.has(route) ? 'Article' : serviceRoutes.includes(route) ? 'WebPage' : 'CollectionPage';
      for (const requiredType of ['WebSite', 'Organization', pageType]) {
        if (!types.includes(requiredType)) errors.push(`Missing ${requiredType} schema: ${localizedRoute}`);
      }
      const fixedServiceDate = pageType === 'WebPage' ? Object.values(partnerMetadataById).find(page => page.route === route)?.dateModified : undefined;
      const expectedDateModified = fixedServiceDate || siteDateModified;
      if (pageType !== 'Article' && structuredData.find(item => item['@type'] === pageType)?.dateModified !== expectedDateModified) errors.push(`Wrong dateModified (expected ${expectedDateModified}): ${localizedRoute}`);
      const articleMeta = ({ '/proxy-vpn/luchshie-proksi': localizedRoute === route ? proxyGuideMeta : proxyGuideEnglishMeta, '/proxy-vpn/luchshie-mobilnye-proksi': localizedRoute === route ? mobileProxyMeta : mobileProxyEnglishMeta, '/guides/mobile-ip-airplane-mode': mobileIpGuideMeta, '/guides/kak-nastroit-antidetect-brauzer': antidetectSetupMeta, '/guides/account-farm': accountFarmArticle, '/guides/claude-iz-rossii-bez-bana': claudeGuideArticle })[route];
      if (articleMeta && structuredData.find(item => item['@type'] === 'Article')?.dateModified !== articleMeta.dateModified) errors.push(`Wrong fixed article dateModified: ${localizedRoute}`);
      if (route === '/guides/claude-iz-rossii-bez-bana' && structuredData.find(item => item['@type'] === 'Article')?.datePublished !== claudeGuideArticle.datePublished) errors.push(`Wrong Claude article datePublished: ${localizedRoute}`);
    } catch {
      errors.push(`Invalid JSON-LD: ${localizedRoute}`);
    }
  }
}

const rootSource = await read('index.html');
const rootLayers = pageLayers(rootSource);
if (rootLayers.prerendered && rootLayers.headingCount !== 1) errors.push('Expected one prerendered home H1');
const rootHtml = rootLayers.staticDocument;
checkFallback(rootHtml, '/');
checkIndexPolicy(rootHtml, '/');
checkRuHead(rootHtml, '/');
for (const language of languages.filter(item => item.prefix)) checkIndexPolicy(await read(language.prefix.slice(1) + '/index.html'), language.prefix);
if (!rootHtml.includes(`<link rel="canonical" href="${siteUrl}" />`)) {
  errors.push('Root page must use a self-referencing canonical');
}

const sitemap = await read('sitemap.xml');
if (
  !sitemap.includes(`${siteUrl}/sitemap-money.xml`) ||
  !sitemap.includes(`${siteUrl}/sitemap-core.xml`) ||
  !sitemap.includes(`${siteUrl}/sitemap-services.xml`)
) {
  errors.push('Sitemap index does not reference all child sitemaps');
}
const moneySitemap = await read('sitemap-money.xml');
const coreSitemap = await read('sitemap-core.xml');
const serviceSitemap = await read('sitemap-services.xml');
const combinedSitemaps = `${moneySitemap}\n${coreSitemap}\n${serviceSitemap}`;
const expectedSitemapUrls = indexablePaths.length;
const actualSitemapUrls = matches(combinedSitemaps, /<loc>([^<]+)<\/loc>/g).map(([, url]) => url);
const expectedUrls = indexablePaths.map(path => absoluteIndexUrl(path)).sort();
if (JSON.stringify([...actualSitemapUrls].sort()) !== JSON.stringify(expectedUrls)) errors.push('Sitemap must exactly match the whitelist plus indexable RU guides');
const expectedSitemapAlternates = indexablePaths.reduce((count, path) => count + getIndexAlternates(path).length, 0);
if (matches(combinedSitemaps, /<xhtml:link /g).length !== expectedSitemapAlternates) errors.push('Sitemap has an unexpected number of language alternates');
for (const [, href] of matches(combinedSitemaps, /<xhtml:link[^>]* href="([^"]+)"/g)) if (!isIndexablePath(new URL(href, siteUrl).pathname)) errors.push(`Sitemap hreflang points to a closed URL: ${href}`);
for (const route of noIndexRoutes) {
  for (const language of languages) {
    if (combinedSitemaps.includes(`${siteUrl}${language.prefix}${route}`)) errors.push(`Noindex route must not be in sitemap: ${language.prefix}${route}`);
  }
}
for (const route of legacyIndexedRoutes) {
  const html = await read(route.slice(1) + '/index.html');
  const expectedCanonical = getCanonicalPath(route);
  if (!html.includes('<meta name="robots" content="noindex, follow" />')) errors.push(`Legacy page must be noindex: ${route}`);
  if (!html.includes(`<link rel="canonical" href="${siteUrl}${expectedCanonical}" />`)) errors.push(`Wrong legacy canonical target: ${route}`);
  if (combinedSitemaps.includes(`<loc>${siteUrl}${route}</loc>`)) errors.push(`Legacy URL must not be in sitemap: ${route}`);
}

const robots = await read('robots.txt');
if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) errors.push('robots.txt does not reference sitemap.xml');

const notFound = await read('404.html');
if (!notFound.includes('<meta name="robots" content="noindex, follow" />')) errors.push('404 page is indexable');

if (errors.length) {
  console.error(`SEO audit failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(`SEO audit passed: ${languages.length * (routes.length + 1) - guideCatalog.filter(guide => guide.enOnly).length} rendered pages, ${expectedSitemapUrls} canonical sitemap URLs, robots.txt, and 404.html.`);
  if (process.env.SEO_AUDIT_BROWSER_MODULE) {
    const { auditIndexPolicyBrowser } = await import('./audit-index-policy-browser.mjs');
    await auditIndexPolicyBrowser();
  } else console.log('React policy checks: set SEO_AUDIT_BROWSER_MODULE to a Playwright module to run the browser audit.');
}
