import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { accountShopPages } from '../src/data/accountShopPages.js';
import { getPartnerIntroduction, partnerMetadataById } from '../src/data/partnerCardRefresh.js';
import { aiPages, aiSection } from '../src/data/aiPages.js';
import { a6apiArticle, createA6apiContent } from '../src/data/a6apiContent.js';
import { claudeDesktopToc, createClaudeDesktopContent } from '../src/data/claudeDesktopContent.js';
import { claudeDesktopMeta } from '../src/data/claudeDesktopMeta.js';
import { antigravityMeta } from '../src/data/antigravityMeta.js';
import antigravityArticle from '../src/data/antigravityArticle.json' with { type: 'json' };
import { vpnNameOverride, getServiceEditorialSections, splitServiceText } from '../src/data/servicePresentation.js';
import { getHeadPageLabel, getRuBreadcrumbs, getRuHeadMetadata } from '../src/lib/ruHeadMetadata.js';
import { getEnBreadcrumbs } from '../src/lib/breadcrumbs.js';
import { antidetectPages } from '../src/data/antidetectPages.js';
import { orderAntidetectAllOffers } from '../src/data/botAndLinkenPages.js';
import { compareProxyOffers } from '../src/lib/offerOrdering.js';
import { cryptoExchangePages } from '../src/data/cryptoExchangePages.js';
import { foreignCardPages } from '../src/data/foreignCardPages.js';
import { guidePages } from '../src/data/guidePages.js';
import { indexableGuideCatalog, guideCardMeta, guideTopicLabels } from '../src/data/guideCatalog.js';
import { guideTableAttributes } from '../src/lib/guideTable.js';
import { getExternalLinkRel } from '../src/lib/externalLinks.js';
import { proxyGuideMeta, getProxyGuide, proxyCopy } from '../src/data/proxyGuideContent.js';
import { proxysWorld, proxyWingSeoDescription } from '../src/data/proxyPartnerUpdates.js';
import { withProxyEnglishMetadata } from '../src/data/proxyEnglish.js';
import { getMobileIpGuide, mobileIpEnglishMeta } from '../src/data/mobileIpGuideContent.js';
import { getSetupGuide, antidetectVideoUrl } from '../src/data/antidetectSetupContent.js';
import { articleFooterCopy, withoutArticleSocialFooter } from '../src/data/articleSocialFooter.js';
import { pageHeadings } from '../src/data/pageHeadings.js';
import { homeCopy, homeHeroCopy, homeSeo, homeGuideEnglish, homeGuideLink, homeLink, getHomeSelections, getHomeTasks } from '../src/data/homePage.js';
import { homeStats } from '../src/lib/homeStats.js';
import {articleFallbackByRoute, mobileProxyMeta} from '../src/data/articleFallbackContent.js';
import {getMobileProxyComparison} from '../src/data/mobileProxyComparison.js';
import { loadOffers } from './load-offers.mjs';
import { createAccountFarmContent } from '../src/data/accountFarmContent.js';
import { serviceOverviewArticles } from '../src/data/serviceOverviewArticles.js';
import { guideBlocksForLanguage } from '../src/data/offerGuideContent.js';
import { createAntidetectOverviewContent, freeAntidetectArticle } from '../src/data/antidetectOverviewContent.js';
import { virtualNumberArticle, createVirtualNumberContent } from '../src/data/virtualNumberContent.js';
import { rfNumbersArticle, createRfNumbersContent } from '../src/data/rfNumbersContent.js';
import { happRoutingArticle, createHappRoutingContent } from '../src/data/happRoutingContent.js';
import { vpn4gArticle, createVpn4gContent } from '../src/data/vpn4gContent.js';
import { youtubeFarmArticle, createYoutubeFarmContent } from '../src/data/youtubeFarmContent.js';
import { aiSubscriptionsArticle, createAiSubscriptionsContent } from '../src/data/aiSubscriptionsContent.js';
import { mobileAntidetectArticle, createMobileAntidetectContent } from '../src/data/mobileAntidetectContent.js';
import { isIndexablePath, getCanonicalPath, getIndexAlternates, getLanguageSwitchPath, absoluteIndexUrl } from '../src/data/indexPolicy.js';
import { getServiceContextualGuideLinks, getSectionContextualGuideLinks } from '../src/data/contextualGuideLinks.js';
import { createGuideRefreshContent } from '../src/data/guideRefreshContent.js';
import { getServiceAlternatives, getServiceFacts, getServiceTextGroups, localizedServiceValue, serviceCategoryRoutes, serviceCategoryNames, getServiceGuide, plainSeoText, compactSeoTitle, sectionSeoTitles } from '../src/data/servicePresentation.js';
import { siteDateModified } from '../src/data/buildDate.js';
import { getCatalogServiceFacts, getLocalizedEditorialLinks, getServiceEditorialLinks, getServiceParagraphs, getServiceSummaryFacts, isServiceMetaDescription, splitServiceParagraphs } from '../src/data/servicePresentation.js';
import { isGuideVisible, getVisibleCatalogOffers, localizeOffer, isCatalogCategoryVisible, isCatalogOfferVisible, isCatalogRouteVisible, localizePageTitle } from '../src/lib/catalogLanguagePolicy.js';
import { seoLandingPages } from '../src/data/seoLandingPages.js';
import { lessRestrictedDisclaimer } from '../src/data/aiLessRestrictedSection.js';
import { matchesCatalogFilter } from '../src/lib/catalogCounts.js';
import { qrCardLabels, zarubQrDescription } from '../src/data/cryptoQrDetails.js';
import { getQrOffers, getQrTileDetails } from '../src/lib/qrCatalog.js';
import { smsPages } from '../src/data/smsPages.js';
import { socialPages } from '../src/data/socialPages.js';
import { steamPages, steamHubEnglish } from '../src/data/steamPages.js';
import { englishFallback } from '../src/data/englishFallback.js';
import { vpsPages, vpsHubEnglish } from '../src/data/vpsPages.js';
import { allVpnConsiderations, allVpnPros, allVpnSummary, impVpnPage, vpnTerms } from '../src/data/vpnDetails.js';
import { additionalServicePages } from '../src/data/additionalServicePages.js';
import { newVpnPages } from '../src/data/vpnUpdates.js';

const siteUrl = 'https://hopscup.tools';
const distDir = path.resolve('dist');

const languages = [
  { code: 'ru', prefix: '', htmlLang: 'ru-RU', hrefLang: 'ru', ogLocale: 'ru_RU', label: 'Русский' },
  { code: 'en', prefix: '/en', htmlLang: 'en', hrefLang: 'en', ogLocale: 'en_US', label: 'English' },
  { code: 'es', prefix: '/es', htmlLang: 'es', hrefLang: 'es', ogLocale: 'es_ES', label: 'Español' },
  { code: 'zh', prefix: '/zh', htmlLang: 'zh-CN', hrefLang: 'zh-CN', ogLocale: 'zh_CN', label: '中文' },
  { code: 'ko', prefix: '/ko', htmlLang: 'ko-KR', hrefLang: 'ko-KR', ogLocale: 'ko_KR', label: '한국어' },
];
const indexLanguages = languages.filter(({ code }) => code === 'ru' || code === 'en');
const { OFFERS, OFFER_DESCRIPTION_TRANSLATIONS } = await loadOffers();
const home = getHomeSelections(OFFERS);
const englishCatalog = getVisibleCatalogOffers(OFFERS, 'en');
const englishHome = getHomeSelections(englishCatalog, 'en');
const hiddenEnglishNames = new Set(OFFERS.filter(offer => !isCatalogOfferVisible(offer, 'en')).map(offer => offer.name));
const catalogFor = language => language.code === 'en' ? englishCatalog : OFFERS;
const homeFor = language => language.code === 'en' ? englishHome : home;
const collectionItems = (section, language) => {
  const items = Array.isArray(section.items) ? section.items : section.items?.[language.code] || section.items?.en || [];
  if (section.route === '/guides' && language.code === 'en') {
    return indexableGuideCatalog.filter(guide => isGuideVisible(guide, 'en')).map(guide => guide.title.en);
  }
  if (language.code !== 'en' || section.subFilter === 'USDTQR') return items;
  if (section.route === '/account-shop') return englishCatalog.filter(offer => offer.category === 'Stores').map(offer => offer.name);
  if (section.route === '/vps') return englishCatalog.filter(offer => offer.category === 'VPS').map(offer => offer.name);
  return isCatalogRouteVisible(section.route, 'en') ? items.filter(name => !hiddenEnglishNames.has(name)) : [];
};
const accountFarmContent = createAccountFarmContent(OFFERS);
const linkedGuideContent = {
  [claudeDesktopMeta.id]: createClaudeDesktopContent(OFFERS),
  [antigravityMeta.id]: { article: antigravityArticle },
  [vpn4gArticle.id]: createVpn4gContent(OFFERS),
  [happRoutingArticle.id]: createHappRoutingContent(OFFERS),
  [a6apiArticle.id]: createA6apiContent(OFFERS),
  ...Object.fromEntries(serviceOverviewArticles.map(article => [article.id, createAntidetectOverviewContent(article, OFFERS)])),
  [virtualNumberArticle.id]: createVirtualNumberContent(OFFERS),
  [rfNumbersArticle.id]: createRfNumbersContent(OFFERS),
  [youtubeFarmArticle.id]: createYoutubeFarmContent(OFFERS),
  [aiSubscriptionsArticle.id]: createAiSubscriptionsContent(OFFERS),
  [mobileAntidetectArticle.id]: createMobileAntidetectContent(OFFERS),
};
const guideTocById = {
  [claudeDesktopMeta.id]: Object.entries(claudeDesktopToc).map(([label, id]) => ({ id, label })),
  [antigravityMeta.id]: antigravityArticle.tocItems,
};
const refreshedGuideContent = createGuideRefreshContent(OFFERS);
const offersByRoute = new Map(OFFERS.filter(offer => offer.slug && offer.category !== 'Guides').map(offer => [`${serviceCategoryRoutes[offer.category]}/${offer.slug}`, offer]));

const sections = [
  {
    id: 'ai', category: 'AI', route: '/ai', priority: '0.8', changefreq: 'weekly',
    title: aiSection.title, description: aiSection.description, heading: aiSection.heading, keywords: aiSection.heading,
    intro: aiSection.intro, points: aiSection.points, items: aiPages.map(page => page.name),
  },
  {
    id: 'home',
    route: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: {
      ...homeSeo.title,
      es: "Hopscup's Tools Hub — servicios útiles para cuentas, proxies y cripto",
      zh: "Hopscup's Tools Hub — 账号、代理和加密货币工具",
      ko: "Hopscup's Tools Hub — 계정, 프록시, 암호화폐 도구",
    },
    description: {
      ...homeSeo.description,
      es: 'Directorio de Hopscup con proxies y VPN, navegadores antidetect, tiendas de cuentas, tarjetas virtuales, activadores SMS, VDS/VPS, exchanges cripto, recargas Steam y guías.',
      zh: 'Hopscup 精选目录：代理和 VPN、反检测浏览器、账号商店、虚拟卡、短信接码、VDS/VPS、加密货币兑换、Steam 充值和实用指南。',
      ko: 'Hopscup 큐레이션 디렉터리: 프록시와 VPN, 안티디텍트 브라우저, 계정 상점, 가상 카드, SMS 인증, VDS/VPS, 암호화폐 환전, Steam 충전, 실용 가이드.',
    },
    heading: pageHeadings['/'],
    intro: {
      ru: 'На сайте собраны сервисы, которыми Hopscup пользуется для прокси, антидетектов, покупки аккаунтов, оплаты зарубежных сервисов, SMS-регистраций, серверов, крипты, Steam и реферальных задач.',
      en: 'This site collects services Hopscup uses for proxies, antidetect browsers, account purchases, international payments, SMS registrations, servers, crypto, Steam, and referral tasks.',
      es: 'El sitio reúne servicios que Hopscup usa para proxies, antidetects, compra de cuentas, pagos internacionales, registros SMS, servidores, cripto, Steam y tareas de referidos.',
      zh: '本站收集 Hopscup 用于代理、反检测浏览器、账号购买、国际支付、短信注册、服务器、加密货币、Steam 和推荐任务的服务。',
      ko: '이 사이트는 Hopscup이 프록시, 안티디텍트, 계정 구매, 해외 결제, SMS 가입, 서버, 암호화폐, Steam, 추천 작업에 사용하는 서비스를 모았습니다.',
    },
    keywords: {
      ru: 'прокси, vpn, антидетект, sms активаторы, зарубежные карты, купить аккаунты, купить крипту, vps серверы, пополнение steam, полезные гайды',
      en: 'proxy services, vpn, antidetect browser, sms activators, virtual cards, account shops, buy crypto, vps hosting, steam top up, useful guides',
      es: 'proxies, vpn, antidetect, activadores sms, tarjetas virtuales, tiendas de cuentas, comprar cripto, vps, recarga steam',
      zh: '代理, VPN, 反检测浏览器, 短信接码, 虚拟卡, 账号商店, 加密货币兑换, VPS, Steam 充值',
      ko: '프록시, VPN, 안티디텍트, SMS 인증, 가상 카드, 계정 상점, 암호화폐 환전, VPS, Steam 충전',
    },
    points: {
      ru: ['Все разделы открываются отдельными URL для индексации.', 'Карточки ведут на сервисы с реферальными ссылками и кратким описанием.', 'Есть русская, английская, испанская, китайская и корейская версии.'],
      en: ['Every section has a separate indexable URL.', 'Cards link to services with referral URLs and concise descriptions.', 'Russian, English, Spanish, Chinese, and Korean versions are available.'],
      es: ['Cada sección tiene una URL indexable separada.', 'Las tarjetas llevan a servicios con enlaces de referido y descripciones breves.', 'Hay versiones en ruso, inglés, español, chino y coreano.'],
      zh: ['每个分区都有独立可索引 URL。', '卡片包含服务链接、推荐链接和简短说明。', '提供俄语、英语、西班牙语、中文和韩语版本。'],
      ko: ['각 섹션은 별도의 색인 가능한 URL을 가집니다.', '카드는 추천 링크와 짧은 설명을 포함합니다.', '러시아어, 영어, 스페인어, 중국어, 한국어 버전을 제공합니다.'],
    },
    items: ['Proxy / VPN', 'Antidetect', 'Account Shop', 'Virtual Cards', 'Crypto Exchange', 'SMS Activators', 'VDS/VPS', 'Social Boost', 'Steam Top-up', 'Useful Guides'],
  },
  {
    id: 'proxy',
    route: '/proxy-vpn',
    priority: '1.0',
    changefreq: 'weekly',
    title: {
      ru: 'Прокси и VPN для аккаунтов, фарма и работы | Hopscup Tools',
      en: 'Proxy and VPN services for account work | Hopscup Tools',
      es: 'Proxies y VPN para cuentas y trabajo | Hopscup Tools',
      zh: '账号工作用代理和 VPN | Hopscup Tools',
      ko: '계정 작업용 프록시와 VPN | Hopscup Tools',
    },
    description: {
      ru: 'Подборка прокси и VPN: residential, mobile, ISP, IPv4/IPv6, сервисы с оплатой картой, СБП/Мир и криптой для аккаунтов, рекламы и автоматизации.',
      en: 'Curated proxy and VPN services: residential, mobile, ISP, IPv4/IPv6, cards and crypto payments for account work and automation.',
      es: 'Selección de servicios proxy y VPN: residential, mobile, ISP, IPv4/IPv6, pagos con tarjeta y cripto para cuentas y automatización.',
      zh: '精选代理和 VPN 服务：住宅、移动、ISP、IPv4/IPv6，支持银行卡和加密货币支付。',
      ko: '계정 작업과 자동화를 위한 residential, mobile, ISP, IPv4/IPv6 프록시 및 VPN 모음.',
    },
    heading: pageHeadings['/proxy-vpn'],
    intro: {
      ru: 'Раздел помогает подобрать прокси или VPN для аккаунтов, рекламных кабинетов, автоматизации, парсинга, ретродропов и повседневной работы с зарубежными сервисами.',
      en: 'This section helps choose proxy or VPN services for accounts, ad cabinets, automation, scraping, retro drops, and everyday work with international services.',
      es: 'Esta sección ayuda a elegir proxies o VPN para cuentas, anuncios, automatización, scraping, retro drops y trabajo diario con servicios internacionales.',
      zh: '本节帮助为账号、广告账户、自动化、采集、retrodrop 和日常海外服务工作选择代理或 VPN。',
      ko: '이 섹션은 계정, 광고 계정, 자동화, 스크래핑, 레트로드롭, 해외 서비스 작업에 맞는 프록시 또는 VPN 선택을 돕습니다.',
    },
    keywords: {
      ru: 'купить прокси, прокси для аккаунтов, мобильные прокси, residential proxy, ipv4 прокси, vpn для работы, прокси чекер',
      en: 'buy proxies, proxies for accounts, mobile proxies, residential proxy, ipv4 proxy, vpn for work, proxy checker',
      es: 'comprar proxies, proxies para cuentas, proxies móviles, residential proxy, ipv4 proxy, vpn para trabajo',
      zh: '购买代理, 账号代理, 移动代理, 住宅代理, IPv4 代理, 工作 VPN',
      ko: '프록시 구매, 계정 프록시, 모바일 프록시, residential proxy, IPv4 프록시, 작업용 VPN',
    },
    points: {
      ru: ['Для высокого траста чаще смотрят mobile, residential и ISP.', 'Для парсинга и простых задач часто хватает IPv4/IPv6.', 'Перед покупкой лучше сверять гео, тип прокси, способ оплаты и fraud score.'],
      en: ['Mobile, residential, and ISP proxies are usually better for trust-sensitive tasks.', 'IPv4/IPv6 is often enough for scraping and simpler automation.', 'Check geo, proxy type, payment method, and fraud score before buying.'],
      es: ['Mobile, residential e ISP suelen ser mejores para tareas sensibles al trust.', 'IPv4/IPv6 suele bastar para scraping y automatización simple.', 'Revisa GEO, tipo de proxy, pago y fraud score antes de comprar.'],
      zh: ['移动、住宅和 ISP 代理更适合高信任度任务。', 'IPv4/IPv6 通常足够用于采集和简单自动化。', '购买前检查地区、代理类型、支付方式和 fraud score。'],
      ko: ['신뢰가 중요한 작업에는 mobile, residential, ISP 프록시가 더 적합합니다.', '스크래핑과 단순 자동화에는 IPv4/IPv6로 충분한 경우가 많습니다.', '구매 전 GEO, 프록시 유형, 결제 방식, fraud score를 확인하세요.'],
    },
    items: ['ShardX', 'Proxyline', 'ProxyWing', 'Proxy-Seller', 'Proxy6', 'MobileProxy', proxysWorld.name, 'ALL VPN', 'PPL VPN', 'ProstoVPN', 'GIGA VPN', 'Точка G', 'Giga Dollar VPN', 'iMP VPN'],
    serviceLinks: {
      ShardX: '/proxy-vpn/proxyshard',
      Proxyline: '/proxy-vpn/proxyline',
      ProxyWing: '/proxy-vpn/proxywing',
      'Proxy-Seller': '/proxy-vpn/proxy-seller',
      Proxy6: '/proxy-vpn/proxy6',
      MobileProxy: '/proxy-vpn/mobileproxy',
      [proxysWorld.name]: '/proxy-vpn/proxys-io',
      'ALL VPN': '/proxy-vpn/all-vpn',
      'PPL VPN': '/proxy-vpn/ppl-vpn',
      ProstoVPN: '/proxy-vpn/prostovpn',
      'GIGA VPN': '/proxy-vpn/giga-vpn',
      'Точка G': '/proxy-vpn/tochka-g',
      'Giga Dollar VPN': '/proxy-vpn/giga-dollar-vpn',
      'iMP VPN': '/proxy-vpn/imp-vpn',
    },
  },
  {
    id: 'antidetect',
    route: '/antidetect',
    priority: '0.9',
    changefreq: 'weekly',
    title: {
      ru: 'Антидетект браузеры для мультиаккаунтинга | Hopscup Tools',
      en: 'Antidetect browsers for multi-accounting | Hopscup Tools',
      es: 'Navegadores antidetect para multiaccounting | Hopscup Tools',
      zh: '多账号用反检测浏览器 | Hopscup Tools',
      ko: '멀티 계정용 안티디텍트 브라우저 | Hopscup Tools',
    },
    description: {
      ru: 'Сравнение антидетект браузеров: бесплатные профили, стартовые тарифы, цена за 100 профилей и варианты для базовых и усиленных задач.',
      en: 'Antidetect browser comparison: free profiles, starter plans, 100-profile pricing, and options for basic and advanced tasks.',
      es: 'Comparación de navegadores antidetect: perfiles gratis, planes iniciales, precio por 100 perfiles y opciones básicas o avanzadas.',
      zh: '反检测浏览器对比：免费配置文件、入门套餐、100 个配置文件价格以及基础/高级任务选择。',
      ko: '무료 프로필, 시작 요금제, 100개 프로필 가격, 기본/고급 작업용 안티디텍트 브라우저 비교.',
    },
    heading: pageHeadings['/antidetect'],
    intro: {
      ru: 'Антидетект нужен, когда приходится вести несколько профилей и важно разделять отпечатки браузера, прокси, cookie и окружение аккаунтов.',
      en: 'Antidetect browsers help manage multiple profiles while separating browser fingerprints, proxies, cookies, and account environments.',
      es: 'Los antidetects ayudan a gestionar muchos perfiles separando huellas del navegador, proxies, cookies y entornos de cuentas.',
      zh: '反检测浏览器用于管理多个资料，并隔离浏览器指纹、代理、cookie 和账号环境。',
      ko: '안티디텍트 브라우저는 여러 프로필을 관리하고 브라우저 fingerprint, 프록시, 쿠키, 계정 환경을 분리하는 데 사용됩니다.',
    },
    keywords: {
      ru: 'антидетект браузер, купить антидетект, dolphin anty, adspower, octo browser, gologin, multilogin, мультиаккаунтинг',
      en: 'antidetect browser, multi-accounting browser, Dolphin Anty, AdsPower, Octo Browser, GoLogin, Multilogin',
      es: 'navegador antidetect, multiaccounting, Dolphin Anty, AdsPower, Octo Browser, GoLogin, Multilogin',
      zh: '反检测浏览器, 多账号, Dolphin Anty, AdsPower, Octo Browser, GoLogin, Multilogin',
      ko: '안티디텍트 브라우저, 멀티 계정, Dolphin Anty, AdsPower, Octo Browser, GoLogin, Multilogin',
    },
    points: {
      ru: ['Базовые решения подходят для обычного мультиаккаунтинга.', 'Усиленные варианты чаще берут под строгий антифрод.', 'Смотри не только цену, но и бесплатные профили, командную работу и стабильность.'],
      en: ['Basic tools are suitable for regular multi-accounting.', 'Advanced options are usually used for stricter antifraud.', 'Check pricing, free profiles, team features, and stability.'],
      es: ['Las opciones básicas sirven para multiaccounting normal.', 'Las avanzadas se usan para antifraude más estricto.', 'Revisa precio, perfiles gratis, funciones de equipo y estabilidad.'],
      zh: ['基础工具适合普通多账号。', '高级方案更适合严格风控。', '要看价格、免费资料、团队功能和稳定性。'],
      ko: ['기본 도구는 일반 멀티 계정 작업에 적합합니다.', '고급 옵션은 더 강한 antifraud 작업에 사용됩니다.', '가격, 무료 프로필, 팀 기능, 안정성을 함께 확인하세요.'],
    },
    items: ['Dolphin Anty', 'AdsPower', 'Octo Browser', 'Incogniton', 'Vision', 'GoLogin', 'MoreLogin', 'GeeLark', 'VMOS Cloud', 'DuoPlus', 'Multilogin', 'Afina'],
  },
  {
    id: 'stores',
    route: '/account-shop',
    priority: '0.95',
    changefreq: 'weekly',
    title: {
      ru: 'Магазины аккаунтов и дешевых AI-подписок | Hopscup Tools',
      en: 'Account shops and cheap AI subscriptions | Hopscup Tools',
      es: 'Tiendas de cuentas y suscripciones IA baratas | Hopscup Tools',
      zh: '账号商店和低价 AI 订阅 | Hopscup Tools',
      ko: '계정 상점과 저렴한 AI 구독 | Hopscup Tools',
    },
    description: {
      ru: 'Подборка сайтов и Telegram-магазинов для покупки аккаунтов, дешевых подписок ChatGPT Plus, Gemini Pro, Claude, Discord, Twitter, Google и других цифровых товаров.',
      en: 'Curated websites and Telegram shops for accounts, cheap ChatGPT Plus, Gemini Pro, Claude subscriptions, Discord, Twitter, Google, and other digital goods.',
      es: 'Sitios y tiendas de Telegram para comprar cuentas, suscripciones baratas de ChatGPT Plus, Gemini Pro, Claude, Discord, Twitter, Google y otros productos digitales.',
      zh: '用于购买账号、低价 ChatGPT Plus、Gemini Pro、Claude 订阅、Discord、Twitter、Google 和其他数字商品的网站与 Telegram 商店。',
      ko: '계정, 저렴한 ChatGPT Plus, Gemini Pro, Claude 구독, Discord, Twitter, Google 및 기타 디지털 상품 구매용 웹사이트와 Telegram 상점 모음.',
    },
    heading: pageHeadings['/account-shop'],
    intro: {
      ru: 'Раздел для поиска аккаунтов, AI-подписок и цифровых товаров. Включает сайты вроде DarkShopping/FunPay и Telegram-боты, где часто бывают дешевые подписки на ChatGPT, Gemini, Claude и другие сервисы.',
      en: 'This section covers accounts, AI subscriptions, and digital goods. It includes marketplaces like DarkShopping/FunPay and Telegram bots with discounted ChatGPT, Gemini, Claude, and other subscriptions.',
      es: 'Esta sección reúne cuentas, suscripciones IA y productos digitales. Incluye marketplaces como DarkShopping/FunPay y bots de Telegram con suscripciones baratas de ChatGPT, Gemini, Claude y otros servicios.',
      zh: '本节涵盖账号、AI 订阅和数字商品，包括 DarkShopping/FunPay 等市场，以及常见低价 ChatGPT、Gemini、Claude 订阅的 Telegram 机器人。',
      ko: '이 섹션은 계정, AI 구독, 디지털 상품을 다룹니다. DarkShopping/FunPay 같은 마켓과 ChatGPT, Gemini, Claude 등을 저렴하게 파는 Telegram 봇이 포함됩니다.',
    },
    keywords: {
      ru: 'дешевые подписки на нейросети, chatgpt plus дешево, купить chatgpt plus, gemini pro дешево, купить claude, магазины аккаунтов, боты с подписками',
      en: 'cheap AI subscriptions, cheap ChatGPT Plus, buy ChatGPT Plus, cheap Gemini Pro, buy Claude, account shops, Telegram subscription bots',
      es: 'suscripciones IA baratas, ChatGPT Plus barato, comprar ChatGPT Plus, Gemini Pro barato, comprar Claude, tiendas de cuentas',
      zh: '低价 AI 订阅, ChatGPT Plus, Gemini Pro, Claude, 账号商店, Telegram 订阅机器人',
      ko: '저렴한 AI 구독, ChatGPT Plus, Gemini Pro, Claude, 계정 상점, Telegram 구독 봇',
    },
    points: {
      ru: ['Для большинства задач удобно начинать с DarkShopping и FunPay.', 'В Telegram-магазинах часто бывают дешевые подписки на AI-сервисы.', 'Перед покупкой всегда проверяй отзывы, условия замены и описание товара.'],
      en: ['DarkShopping and FunPay are convenient starting points for many tasks.', 'Telegram shops often have discounted AI subscriptions.', 'Always check reviews, replacement rules, and product descriptions before buying.'],
      es: ['DarkShopping y FunPay son buenos puntos de partida.', 'Los bots de Telegram suelen tener suscripciones IA con descuento.', 'Revisa reseñas, garantía y descripción antes de comprar.'],
      zh: ['DarkShopping 和 FunPay 是很多任务的良好起点。', 'Telegram 商店常有折扣 AI 订阅。', '购买前务必检查评价、替换规则和商品描述。'],
      ko: ['DarkShopping와 FunPay는 많은 작업의 좋은 시작점입니다.', 'Telegram 상점에는 할인된 AI 구독이 자주 있습니다.', '구매 전 리뷰, 교체 규칙, 상품 설명을 확인하세요.'],
    },
    items: ['DarkShopping', 'ACCSMarket', 'GGSel', 'FunPay', 'Plati Market', 'LZT Market', 'Лачуга', 'TheGod Shop', 'Crassus Market', 'Apel0sin', 'apel0sin | market 2.0', 'Petrovich'],
  },
  {
    id: 'cards',
    route: '/foreign-cards',
    priority: '0.9',
    changefreq: 'weekly',
    title: {
      ru: 'Зарубежные виртуальные карты без KYC и с KYC | Hopscup Tools',
      en: 'Foreign virtual cards with and without KYC | Hopscup Tools',
      es: 'Tarjetas virtuales extranjeras con y sin KYC | Hopscup Tools',
      zh: '有 KYC 和无 KYC 的海外虚拟卡 | Hopscup Tools',
      ko: 'KYC 유무별 해외 가상 카드 | Hopscup Tools',
    },
    description: {
      ru: 'Сервисы зарубежных виртуальных карт для оплаты ChatGPT, Gemini, Claude, App Store, Google Play, Airbnb, рекламы, подписок и других зарубежных сервисов.',
      en: 'Foreign virtual card services for paying ChatGPT, Gemini, Claude, App Store, Google Play, Airbnb, ads, subscriptions, and other international services.',
      es: 'Servicios de tarjetas virtuales extranjeras para pagar ChatGPT, Gemini, Claude, App Store, Google Play, Airbnb, publicidad y suscripciones.',
      zh: '用于支付 ChatGPT、Gemini、Claude、App Store、Google Play、Airbnb、广告、订阅和其他海外服务的虚拟卡服务。',
      ko: 'ChatGPT, Gemini, Claude, App Store, Google Play, Airbnb, 광고, 구독 등 해외 서비스 결제를 위한 가상 카드 서비스.',
    },
    heading: pageHeadings['/foreign-cards'],
    intro: {
      ru: 'Зарубежные карты помогают оплачивать сервисы, где российские карты не проходят: подписки на нейросети, магазины приложений, бронирования, рекламу и зарубежные платформы.',
      en: 'Foreign cards help pay for services where local cards may fail: AI subscriptions, app stores, bookings, ads, and international platforms.',
      es: 'Las tarjetas extranjeras ayudan a pagar servicios donde las tarjetas locales no pasan: IA, apps, reservas, anuncios y plataformas internacionales.',
      zh: '海外卡可用于支付本地卡无法通过的服务：AI 订阅、应用商店、预订、广告和国际平台。',
      ko: '해외 카드는 현지 카드가 거절되는 AI 구독, 앱 스토어, 예약, 광고, 해외 플랫폼 결제에 도움이 됩니다.',
    },
    keywords: {
      ru: 'зарубежная карта, виртуальная карта без kyc, карта для chatgpt, оплата зарубежных сервисов, карта для app store, карта для google play',
      en: 'foreign virtual card, no kyc card, card for ChatGPT, pay international services, App Store card, Google Play card',
      es: 'tarjeta virtual extranjera, tarjeta sin kyc, tarjeta para ChatGPT, pagar servicios internacionales',
      zh: '海外虚拟卡, 无 KYC 卡, ChatGPT 支付, 国际服务支付',
      ko: '해외 가상 카드, KYC 없는 카드, ChatGPT 결제, 해외 서비스 결제',
    },
    points: {
      ru: ['Без KYC обычно быстрее старт, но могут быть ограничения.', 'С KYC чаще больше лимиты и стабильность.', 'Перед выпуском карты проверь комиссии, пополнение и поддержку нужного сервиса.'],
      en: ['No-KYC options are usually faster to start but may have limits.', 'KYC options often provide higher limits and more stability.', 'Check fees, top-up methods, and supported services before issuing a card.'],
      es: ['Sin KYC suele ser más rápido, pero puede tener límites.', 'Con KYC suele haber más límites y estabilidad.', 'Revisa comisiones, recarga y soporte antes de emitir la tarjeta.'],
      zh: ['无 KYC 启动更快，但可能有限制。', '有 KYC 通常额度更高、更稳定。', '开卡前检查手续费、充值方式和服务支持。'],
      ko: ['No-KYC 옵션은 시작이 빠르지만 제한이 있을 수 있습니다.', 'KYC 옵션은 한도와 안정성이 더 높은 경우가 많습니다.', '발급 전 수수료, 충전 방법, 지원 서비스를 확인하세요.'],
    },
    items: ['Zarub', 'PGON', 'Antarctic Wallet', 'QR2Pay', 'Vezdekarta', 'Cashinout'],
    serviceLinks: {
      'Antarctic Wallet': '/foreign-cards/antarctic-wallet',
      QR2Pay: '/foreign-cards/qr2pay',
    },
  },
  {
    id: 'crypto',
    route: '/crypto-exchange',
    priority: '0.85',
    changefreq: 'weekly',
    title: {
      ru: 'Купить и продать крипту онлайн и офлайн | Hopscup Tools',
      en: 'Buy and sell crypto online and offline | Hopscup Tools',
      es: 'Comprar y vender cripto online y offline | Hopscup Tools',
      zh: '线上和线下买卖加密货币 | Hopscup Tools',
      ko: '온라인/오프라인 암호화폐 매매 | Hopscup Tools',
    },
    description: {
      ru: 'Обменники для покупки и продажи криптовалюты: онлайн-обмен, офлайн-направления, наличные, карты, USDT и популярные сети.',
      en: 'Crypto exchange services for buying and selling: online exchange, offline directions, cash, cards, USDT, and popular networks.',
      es: 'Servicios para comprar y vender cripto: intercambio online, direcciones offline, efectivo, tarjetas, USDT y redes populares.',
      zh: '用于买卖加密货币的兑换服务：线上兑换、线下方向、现金、银行卡、USDT 和常用网络。',
      ko: '온라인 환전, 오프라인 거래, 현금, 카드, USDT 및 주요 네트워크를 지원하는 암호화폐 교환 서비스.',
    },
    heading: pageHeadings['/crypto-exchange'],
    intro: {
      ru: 'Раздел для покупки, продажи и обмена криптовалюты через Telegram-боты, сайты и офлайн-направления. Перед сделкой важно сверять курс, сеть, лимиты и условия.',
      en: 'This section covers buying, selling, and exchanging crypto through Telegram bots, websites, and offline directions. Always check rates, networks, limits, and terms.',
      es: 'Esta sección cubre compra, venta e intercambio de cripto mediante bots, sitios y direcciones offline. Revisa tasa, red, límites y condiciones.',
      zh: '本节涵盖通过 Telegram 机器人、网站和线下渠道买卖兑换加密货币。交易前要检查汇率、网络、限额和条件。',
      ko: '이 섹션은 Telegram 봇, 웹사이트, 오프라인 방향을 통한 암호화폐 매매와 환전을 다룹니다. 환율, 네트워크, 한도, 조건을 확인하세요.',
    },
    keywords: {
      ru: 'купить крипту, продать крипту, обменник криптовалют, usdt обменник, крипта за рубли, обмен usdt',
      en: 'buy crypto, sell crypto, crypto exchange, USDT exchange, crypto to cash',
      es: 'comprar cripto, vender cripto, exchange cripto, cambio USDT',
      zh: '购买加密货币, 出售加密货币, USDT 兑换, 加密货币兑换',
      ko: '암호화폐 구매, 암호화폐 판매, USDT 환전, 암호화폐 교환',
    },
    points: {
      ru: ['Перед обменом сверяй курс, комиссию, сеть и минимальную сумму.', 'Первый перевод лучше делать тестовой суммой.', 'Для крупных сумм заранее согласовывай формат сделки и реквизиты.'],
      en: ['Check the rate, fee, network, and minimum amount before exchanging.', 'Use a small test amount for the first transfer.', 'For larger amounts, agree on deal format and details first.'],
      es: ['Revisa tasa, comisión, red e importe mínimo.', 'Haz primero una transferencia pequeña de prueba.', 'Para importes grandes, acuerda condiciones y datos antes.'],
      zh: ['兑换前检查汇率、手续费、网络和最低金额。', '第一次先用小额测试。', '大额交易前先确认交易方式和收款信息。'],
      ko: ['환전 전 환율, 수수료, 네트워크, 최소 금액을 확인하세요.', '첫 전송은 소액 테스트로 하세요.', '큰 금액은 거래 방식과 정보를 미리 확인하세요.'],
    },
    items: ['Prosto Exchange', 'Hermes Exchange', 'PGON', 'Antarctic Wallet', 'QR2Pay', 'Keine Exchange'],
    serviceLinks: {
      'Antarctic Wallet': '/crypto-exchange/antarctic-wallet',
      QR2Pay: '/crypto-exchange/qr2pay',
    },
  },
  {
    id: 'sms',
    route: '/sms-activators',
    priority: '0.9',
    changefreq: 'weekly',
    title: {
      ru: 'SMS-активаторы и виртуальные номера для регистрации | Hopscup Tools',
      en: 'SMS activators and virtual numbers | Hopscup',
      es: 'Activadores SMS y números virtuales para registros | Hopscup Tools',
      zh: '注册用短信接码和虚拟号码 | Hopscup Tools',
      ko: '가입용 SMS 인증 및 가상 번호 | Hopscup Tools',
    },
    description: {
      ru: 'SMS-активаторы и виртуальные номера для регистрации аккаунтов: гео, способы оплаты, крипта, карты и российские способы пополнения.',
      en: 'SMS activators and virtual numbers for account registration: geo, payments, crypto, cards, and local top-up methods.',
      es: 'Activadores SMS y números virtuales para registrar cuentas: países, pagos, cripto, tarjetas y métodos locales.',
      zh: '账号注册用短信接码和虚拟号码：地区、支付方式、加密货币、银行卡和本地充值方式。',
      ko: '계정 등록용 SMS 인증 및 가상 번호: 지역, 결제, 암호화폐, 카드, 현지 충전 방법.',
    },
    heading: pageHeadings['/sms-activators'],
    intro: {
      ru: 'Виртуальные номера помогают получать SMS-коды для регистрации. Важно подбирать страну, сервис, процент доходимости и способ оплаты.',
      en: 'Virtual numbers help receive SMS codes for registrations. Pick country, target service, delivery rate, and payment method carefully.',
      es: 'Los números virtuales ayudan a recibir códigos SMS para registros. Elige país, servicio, tasa de entrega y pago con cuidado.',
      zh: '虚拟号码用于接收注册短信验证码。要仔细选择国家、目标服务、到达率和支付方式。',
      ko: '가상 번호는 가입용 SMS 코드를 받는 데 사용됩니다. 국가, 대상 서비스, 도달률, 결제 방식을 확인하세요.',
    },
    keywords: {
      ru: 'sms активатор, виртуальный номер, купить номер для регистрации, смс активация, длительная аренда номера, NumeraSMS',
      en: 'sms activator, virtual number, buy number for registration, sms verification, long-term number rental, NumeraSMS',
      es: 'activador sms, número virtual, comprar número para registro, verificación sms',
      zh: '短信接码, 虚拟号码, 注册号码, SMS 验证',
      ko: 'SMS 인증, 가상 번호, 가입 번호 구매, SMS verification',
    },
    points: {
      ru: ['Лучше брать номер той же страны, что прокси или VPN.', 'Смотри процент доходимости для нужного сервиса и гео.', 'Если код не пришел, многие сервисы возвращают средства за неудачную активацию.'],
      en: ['Match the number country with your proxy or VPN when possible.', 'Check delivery rate for the target service and geo.', 'Many services refund failed activations if the code is not received.'],
      es: ['Si es posible, usa número del mismo país que el proxy/VPN.', 'Revisa tasa de entrega para el servicio y GEO.', 'Muchos servicios reembolsan si no llega el código.'],
      zh: ['尽量让号码国家与代理或 VPN 一致。', '检查目标服务和地区的到达率。', '验证码未收到时，很多服务会退还失败激活费用。'],
      ko: ['가능하면 번호 국가를 프록시/VPN과 맞추세요.', '대상 서비스와 GEO의 도달률을 확인하세요.', '코드가 오지 않으면 실패한 인증 비용을 환불하는 서비스가 많습니다.'],
    },
    items: ['HeroSMS', 'SMS Fast', 'SMSPool', 'GrizzlySMS', 'Tiger SMS', '365-SMS', 'NumeraSMS'],
  },
  {
    id: 'vps',
    route: '/vps',
    priority: '0.85',
    changefreq: 'weekly',
    title: englishFallback(
      'VDS и VPS серверы для ботов, скриптов и работы | Hopscup Tools',
      vpsHubEnglish.title,
    ),
    description: englishFallback(
      'Подборка VDS/VPS хостингов для ботов, скриптов, парсинга, нод и удаленной работы: MaCloud, Xorek, VDSina, SpaceCore, AEZA.',
      vpsHubEnglish.description,
    ),
    heading: pageHeadings['/vps'],
    intro: {
      ru: 'Серверы пригодятся, когда бот, скрипт, парсер, нода или рабочая среда должны стабильно работать независимо от домашнего ПК.',
      en: 'Servers are useful when a bot, script, scraper, node, or work environment must run reliably without depending on a home PC.',
      es: 'Los servidores sirven cuando un bot, script, scraper, nodo o entorno de trabajo debe funcionar sin depender del PC de casa.',
      zh: '当机器人、脚本、采集器、节点或工作环境需要独立于家用电脑稳定运行时，服务器很有用。',
      ko: '봇, 스크립트, 스크래퍼, 노드, 작업 환경이 집 PC와 무관하게 안정적으로 실행되어야 할 때 서버가 필요합니다.',
    },
    keywords: {
      ru: 'vps сервер, vds сервер, сервер для бота, хостинг для парсинга, сервер для ноды, macloud, xorek, vdsina',
      en: 'vps server, vds server, server for bot, scraping hosting, node server, Aeza, SpaceCore, VDSina, Xorek',
      es: 'servidor vps, servidor vds, servidor para bot, hosting scraping',
      zh: 'VPS 服务器, VDS 服务器, 机器人服务器, 采集主机',
      ko: 'VPS 서버, VDS 서버, 봇 서버, 스크래핑 호스팅',
    },
    points: {
      ru: ['Для стабильности лучше смотреть аптайм, поддержку и панель управления.', 'Для простых ботов часто хватает недорогого тарифа.', 'Для нод и парсинга важны ресурсы, локация и сетевые лимиты.'],
      en: ['Check uptime, support, and the control panel for stability.', 'Simple bots often work on cheaper plans.', 'Nodes and scraping depend on resources, location, and network limits.'],
      es: ['Revisa uptime, soporte y panel para estabilidad.', 'Bots simples suelen funcionar en planes baratos.', 'Nodos y scraping dependen de recursos, ubicación y límites de red.'],
      zh: ['稳定性要看 uptime、支持和控制面板。', '简单机器人通常便宜套餐就够。', '节点和采集更依赖资源、位置和网络限制。'],
      ko: ['안정성은 uptime, 지원, 관리 패널을 확인하세요.', '간단한 봇은 저렴한 요금제로 충분한 경우가 많습니다.', '노드와 스크래핑은 리소스, 위치, 네트워크 제한이 중요합니다.'],
    },
    items: ['MaCloud', 'Xorek', 'VDSina', 'SpaceCore', 'AEZA'],
  },
  {
    id: 'social',
    route: '/social-boost',
    priority: '0.85',
    changefreq: 'weekly',
    title: {
      ru: 'Накрутка, буксы и рефералы для Telegram-задач | Hopscup Tools',
      en: 'Social boost and task exchanges for referrals | Hopscup Tools',
      es: 'Boost social y bolsas de tareas para referidos | Hopscup Tools',
      zh: '用于推荐和任务的平台 | Hopscup Tools',
      ko: '추천인과 작업용 소셜 부스트 및 태스크 플랫폼 | Hopscup Tools',
    },
    description: {
      ru: 'Сайты накрутки и буксы для рефералов, регистраций, социальных действий и Telegram-заданий с оплатой картой, СБП/Мир и криптой.',
      en: 'Social boost sites and task exchanges for referrals, registrations, social actions, and Telegram tasks with card and crypto payments.',
      es: 'Sitios de boost y bolsas de tareas para referidos, registros, acciones sociales y tareas de Telegram con pagos por tarjeta y cripto.',
      zh: '用于推荐、注册、社交行为和 Telegram 任务的增长网站与任务平台，支持银行卡和加密货币支付。',
      ko: '추천인, 가입, 소셜 액션, Telegram 작업을 위한 부스트 사이트와 태스크 거래소. 카드 및 암호화폐 결제 지원.',
    },
    heading: pageHeadings['/social-boost'],
    intro: {
      ru: 'Раздел для задач, где нужны регистрации, рефералы или простые действия от исполнителей: сайты накрутки дают скорость, буксы дают более ручной формат.',
      en: 'This section is for registrations, referrals, and simple user actions: boost sites provide speed, while task exchanges offer a more manual format.',
      es: 'Sección para registros, referidos y acciones simples: los sitios de boost dan velocidad, las bolsas de tareas dan un formato más manual.',
      zh: '本节适合需要注册、推荐用户或执行者完成简单操作的任务：增长网站速度快，任务平台更偏人工。',
      ko: '가입, 추천인, 간단한 사용자 작업이 필요할 때 쓰는 섹션입니다. 부스트 사이트는 빠르고, 태스크 거래소는 더 수동적인 방식입니다.',
    },
    keywords: {
      ru: 'накрутка рефералов, где брать рефералов, буксы, задания за деньги, регистрация в telegram боте, socpublic, unu, twiboost',
      en: 'referral boost, task exchanges, paid tasks, Telegram bot registrations, Socpublic, UNU, Twiboost',
      es: 'referidos, bolsas de tareas, tareas pagadas, registros Telegram',
      zh: '推荐增长, 任务平台, 付费任务, Telegram 注册',
      ko: '추천인 부스트, 태스크 거래소, 유료 작업, Telegram 가입',
    },
    points: {
      ru: ['Сайты накрутки удобнее, когда важна скорость.', 'Буксы полезны, когда нужно подтверждение вроде скрина или Telegram-логина.', 'Перед подтверждением задания лучше проверять исполнителей и повторы.'],
      en: ['Boost sites are convenient when speed matters.', 'Task exchanges are useful when proof like screenshots or Telegram logins is needed.', 'Check performers and duplicate submissions before approval.'],
      es: ['Los sitios de boost sirven cuando importa la velocidad.', 'Las bolsas sirven cuando necesitas prueba como captura o usuario de Telegram.', 'Revisa ejecutores y duplicados antes de aprobar.'],
      zh: ['需要速度时增长网站更方便。', '需要截图或 Telegram 用户名等证明时，任务平台更有用。', '确认前检查执行者和重复提交。'],
      ko: ['속도가 중요하면 부스트 사이트가 편합니다.', '스크린샷이나 Telegram 아이디 증명이 필요하면 태스크 거래소가 유용합니다.', '승인 전 수행자와 중복 제출을 확인하세요.'],
    },
    items: ['TwiBoost', 'Soc-proof', 'Boost-gram', 'EasyLiker', 'SMMLaba', 'SMMPrime', 'Socpublic', 'UNU'],
  },
  {
    id: 'steam',
    route: '/steam-topup',
    priority: '0.85',
    changefreq: 'weekly',
    title: englishFallback(
      'Пополнение Steam из РФ по логину и через предметы | Hopscup Tools',
      steamHubEnglish.title,
    ),
    description: englishFallback(
      'Способы пополнения Steam: по логину, через предметы CS/TF/Rust, пополнение из РФ, быстрые варианты и пополнение в плюс до 30%.',
      steamHubEnglish.description,
    ),
    heading: pageHeadings['/steam-topup'],
    intro: englishFallback(
      'Можно пополнять Steam быстро по логину с комиссией или через предметы, если готов сверять цены и ждать продажи на маркете.',
      steamHubEnglish.intro,
    ),
    keywords: {
      ru: 'пополнение steam, пополнить steam из россии, steam по логину, пополнение steam предметами, lis skins, tf2lavka, cs money',
      en: 'Steam top up, Steam login top up, Steam items top up, LIS-SKINS, TF2Lavka, CS.MONEY',
      es: 'recarga Steam, recarga por login Steam, ítems Steam',
      zh: 'Steam 充值, Steam 登录名充值, Steam 物品充值',
      ko: 'Steam 충전, Steam 로그인 충전, Steam 아이템 충전',
    },
    points: englishFallback(
      ['Через логин проще и быстрее, но обычно с комиссией.', 'Через предметы можно выйти в плюс, но нужно сверять ликвидность и цену в Steam.', 'Для РФ также встречается пополнение через банки вроде Сбера и Ozon с комиссией.'],
      ['Login top-up is simpler and faster but usually has a fee.', 'Item-based top-ups can be profitable, but liquidity and Steam prices must be checked.', 'For a quick top-up, compare the final fee on GGsel and Playerok.'],
    ),
    items: ['LIS-SKINS', 'TF2Lavka', 'AIM.market', 'CS.MONEY', 'GGSel', 'Playerok', 'Antarctic Wallet'],
    serviceLinks: { 'Antarctic Wallet': '/steam-topup/antarctic-wallet' },
  },
  {
    id: 'guides',
    route: '/guides',
    priority: '0.75',
    changefreq: 'monthly',
    title: {
      ru: 'Полезные гайды по аккаунтам, IP, Gmail и крипте | Hopscup Tools',
      en: 'Useful guides for accounts, IP, Gmail, and crypto | Hopscup Tools',
      es: 'Guías útiles sobre cuentas, IP, Gmail y cripto | Hopscup Tools',
      zh: '账号、IP、Gmail 和加密货币实用指南 | Hopscup Tools',
      ko: '계정, IP, Gmail, 암호화폐 유용한 가이드 | Hopscup Tools',
    },
    description: {
      ru: 'Гайды Hopscup по смене IP, Gmail-форвардингу, ферме аккаунтов, KYC/OTC площадкам, UID и адресам для бирж.',
      en: 'Hopscup guides on IP changes, Gmail forwarding, account farms, KYC/OTC platforms, UIDs, and exchange addresses.',
      es: 'Guías de Hopscup sobre cambio de IP, reenvío de Gmail, granjas de cuentas, plataformas KYC/OTC, UID y direcciones para exchanges.',
      zh: 'Hopscup 关于换 IP、Gmail 转发、账号农场、KYC/OTC 平台、UID 和交易所地址的指南。',
      ko: 'IP 변경, Gmail 포워딩, 계정 파밍, KYC/OTC 플랫폼, UID, 거래소 출금 주소에 대한 Hopscup 가이드.',
    },
    heading: pageHeadings['/guides'],
    intro: {
      ru: 'Здесь собраны отдельные материалы, которые помогают настроить базовую инфраструктуру: почты, IP, аккаунты, адреса и KYC/OTC-процессы.',
      en: 'This section collects practical materials for basic infrastructure: emails, IPs, accounts, addresses, and KYC/OTC processes.',
      es: 'Aquí hay materiales prácticos para infraestructura básica: correos, IP, cuentas, direcciones y procesos KYC/OTC.',
      zh: '这里收集用于基础基础设施的实用材料：邮箱、IP、账号、地址和 KYC/OTC 流程。',
      ko: '이 섹션은 이메일, IP, 계정, 주소, KYC/OTC 프로세스 등 기본 인프라에 대한 실용 자료를 모았습니다.',
    },
    keywords: {
      ru: 'гайды hopscup, смена ip, gmail форвардинг, ферма аккаунтов, kyc otc, uid биржи, крипто адреса',
      en: 'Hopscup guides, IP change, Gmail forwarding, account farm, KYC OTC, exchange UID, crypto addresses',
      es: 'guías Hopscup, cambio IP, Gmail forwarding, granja de cuentas, KYC OTC',
      zh: 'Hopscup 指南, 换 IP, Gmail 转发, 账号农场, KYC OTC',
      ko: 'Hopscup 가이드, IP 변경, Gmail 포워딩, 계정 팜, KYC OTC',
    },
    points: {
      ru: ['Начать можно с гайда по смене IP и форвардингу Gmail.', 'Для фермы аккаунтов полезен большой материал по почтам, прокси и антидетектам.', 'Крипто-гайды помогают с UID, адресами и верификациями.'],
      en: ['Start with the IP change and Gmail forwarding guides.', 'The account farm guide covers emails, proxies, and antidetect browsers.', 'Crypto guides help with UIDs, addresses, and verifications.'],
      es: ['Empieza con cambio de IP y reenvío Gmail.', 'La guía de granja cubre correos, proxies y antidetects.', 'Las guías cripto ayudan con UID, direcciones y verificaciones.'],
      zh: ['可以从换 IP 和 Gmail 转发指南开始。', '账号农场指南涵盖邮箱、代理和反检测。', '加密货币指南帮助处理 UID、地址和验证。'],
      ko: ['IP 변경과 Gmail 포워딩 가이드부터 시작할 수 있습니다.', '계정 팜 가이드는 이메일, 프록시, 안티디텍트를 다룹니다.', '암호화폐 가이드는 UID, 주소, 인증에 도움이 됩니다.'],
    },
    items: indexableGuideCatalog.filter(guide => !guide.enOnly).map((guide) => guide.title.ru),
    serviceLinks: Object.fromEntries(indexableGuideCatalog.filter(guide => !guide.enOnly).map((guide) => [guide.title.ru, guide.route])),
  },
];

sections.push(
  ...seoLandingPages.map((page) => ({
    ...page,
    priority: '0.9',
    changefreq: 'weekly',
  })),
);

const servicePageLabels = {
  bestFor: {
    ru: 'Для чего подойдёт',
    en: 'Best for',
    es: 'Para quién sirve',
    zh: '适合谁',
    ko: '추천 대상',
  },
  considerations: {
    ru: 'Что стоит учитывать',
    en: 'What to consider',
    es: 'Qué tener en cuenta',
    zh: '需要注意',
    ko: '확인할 점',
  },
};

const createServicePage = (page) => ({
  type: 'service',
  priority: '0.8',
  changefreq: 'monthly',
  pointsHeading: servicePageLabels.bestFor,
  itemsHeading: servicePageLabels.considerations,
  ...page,
});

const servicePages = [
  ...additionalServicePages.map(page => {
    const offer = OFFERS.find(item => item.id === page.id);
    return createServicePage({
      ...page, name: offer.name, logo: offer.logoUrl,
      intro: offer.editorial.description, points: offer.editorial.bestFor, items: offer.editorial.considerations,
    });
  }),
  ...newVpnPages.map(page => createServicePage({
    id: page.id, route: `/proxy-vpn/${page.slug}`, name: page.name, logo: page.logo,
    title: page.title, description: page.description, heading: page.heading,
    intro: page.editorial.description, keywords: page.heading,
    points: page.editorial.bestFor, items: page.editorial.considerations,
  })),
  ...aiPages.map(page => createServicePage({
    id: page.id, route: `/ai/${page.slug}`, name: page.name, logo: page.logo,
    title: page.title, description: page.description, heading: page.heading,
    intro: page.editorial.description, keywords: page.heading,
    points: page.editorial.bestFor, items: page.editorial.considerations,
  })),
  {
    id: 'proxywing',
    type: 'service',
    route: '/proxy-vpn/proxywing',
    priority: '0.85',
    changefreq: 'monthly',
    name: 'ProxyWing',
    logo: '/proxywing.png',
    title: {
      ru: 'ProxyWing: обзор IPv4, ISP, Residential и Mobile прокси | Hopscup Tools',
      en: 'ProxyWing review: IPv4, ISP, Residential, and Mobile proxies | Hopscup Tools',
      es: 'ProxyWing: análisis de proxies IPv4, ISP, Residential y Mobile | Hopscup Tools',
      zh: 'ProxyWing 评测：IPv4、ISP、Residential 与 Mobile 代理 | Hopscup Tools',
      ko: 'ProxyWing 리뷰: IPv4, ISP, Residential 및 Mobile 프록시 | Hopscup Tools',
    },
    description: proxyWingSeoDescription,
    heading: pageHeadings['/proxy-vpn/proxywing'],
    intro: {
      ru: 'В ProxyWing есть обычные IPv4, ISP, Residential и Mobile-прокси. Я бы начинал с IPv4: их хватает для Gmail, Twitter, Discord, Telegram, антидетектов, парсинга и большинства обычных задач. Если конкретная площадка принимает их плохо, уже можно перейти на более дорогой тип и не менять сервис.',
      en: 'ProxyWing is convenient because regular IPv4, ISP, Residential, and Mobile proxies are available in one dashboard. IPv4 covers most everyday account, antidetect, automation, and scraping tasks. If a platform checks the IP source more strictly, you can switch types without changing providers.',
      es: 'ProxyWing reúne IPv4 normal, ISP, Residential y Mobile en un solo panel. IPv4 cubre la mayoría de tareas cotidianas con cuentas, antidetects, automatización y scraping. Para plataformas más estrictas puedes cambiar de tipo sin cambiar de proveedor.',
      zh: 'ProxyWing 在同一控制面板提供普通 IPv4、ISP、Residential 和 Mobile。IPv4 可满足大多数账号、反检测浏览器、自动化和采集任务；遇到检查更严格的平台时，无需更换服务商即可切换类型。',
      ko: 'ProxyWing은 일반 IPv4, ISP, Residential, Mobile을 하나의 대시보드에서 제공합니다. IPv4는 대부분의 계정, 안티디텍트, 자동화, 스크래핑 작업에 충분하며 더 엄격한 플랫폼에서는 공급업체를 바꾸지 않고 유형을 전환할 수 있습니다.',
    },
    keywords: {
      ru: 'ProxyWing обзор, ProxyWing прокси, IPv4 прокси, residential прокси, mobile прокси, ISP прокси, купить прокси',
      en: 'ProxyWing review, ProxyWing proxies, IPv4 proxy, residential proxy, mobile proxy, ISP proxy',
      es: 'ProxyWing análisis, proxies ProxyWing, proxy IPv4, proxy residential, proxy móvil, proxy ISP',
      zh: 'ProxyWing 评测, ProxyWing 代理, IPv4 代理, 住宅代理, 移动代理, ISP 代理',
      ko: 'ProxyWing 리뷰, ProxyWing 프록시, IPv4 프록시, residential 프록시, mobile 프록시, ISP 프록시',
    },
    pointsHeading: {
      ru: 'Для чего подойдёт',
      en: 'Best for',
      es: 'Para quién sirve',
      zh: '适合谁',
      ko: '추천 대상',
    },
    itemsHeading: {
      ru: 'Что стоит учитывать',
      en: 'What to consider',
      es: 'Qué tener en cuenta',
      zh: '需要注意',
      ko: '확인할 점',
    },
    points: {
      ru: [
        'Обычные IPv4 для Gmail, Twitter, Discord, Telegram, Яндекса, нейронок и других повседневных задач.',
        'ISP для рекламных кабинетов, мультиаккаунтов бирж и более сложных задач.',
        'Residential и Mobile, когда нужен максимальный траст.',
      ],
      en: [
        'Regular IPv4 for accounts, antidetect browsers, Gmail, Twitter, Discord, Telegram, web3, Yandex, and AI tools.',
        'Scraping, automation, and other tasks where speed, stability, and a separate IP matter.',
        'ISP, Residential, and Mobile for platforms that check the IP source and trust more strictly.',
      ],
      es: [
        'IPv4 normal para cuentas, antidetects, Gmail, Twitter, Discord, Telegram, web3, Yandex y herramientas de IA.',
        'Scraping, automatización y otras tareas donde importan la velocidad, la estabilidad y una IP separada.',
        'ISP, Residential y Mobile para plataformas que revisan con más rigor el origen y la confianza de la IP.',
      ],
      zh: [
        '普通 IPv4 适合账号、反检测浏览器、Gmail、Twitter、Discord、Telegram、web3、Yandex 和 AI 工具。',
        '适合重视速度、稳定性和独立 IP 的采集、自动化及其他任务。',
        '对 IP 来源和信任度检查更严格的平台可选择 ISP、Residential 或 Mobile。',
      ],
      ko: [
        '계정, 안티디텍트 브라우저, Gmail, Twitter, Discord, Telegram, web3, Yandex, AI 도구용 일반 IPv4.',
        '속도, 안정성, 개별 IP가 중요한 스크래핑, 자동화 및 기타 작업.',
        'IP 출처와 신뢰도를 더 엄격하게 확인하는 플랫폼용 ISP, Residential, Mobile.',
      ],
    },
    items: {
      ru: [
        'Не знаете, какой протокол выбрать для антидетекта, берите SOCKS5.',
        'Residential обычно оплачиваются за трафик, а Mobile стоят дороже обычных IPv4. Покупать их просто на всякий случай смысла нет.',
        'IPv4 часто определяются как proxy или VPN просто потому, что они серверные. Это не делает их плохими, и я такие IP вообще редко проверяю.',
      ],
      en: [
        'If you are unsure which protocol to use for an antidetect browser or work profile, start with SOCKS5.',
        'Residential is usually billed by used traffic, while Mobile costs more than regular IPv4.',
        'Datacenter IPv4 may be labeled as proxy/VPN because of its server origin; this is usually not critical for basic tasks.',
      ],
      es: [
        'Si no sabes qué protocolo usar con un antidetect o perfil de trabajo, empieza con SOCKS5.',
        'Residential normalmente se cobra por tráfico utilizado, mientras Mobile cuesta más que un IPv4 normal.',
        'Datacenter IPv4 puede marcarse como proxy/VPN por su origen de servidor; normalmente no es crítico para tareas básicas.',
      ],
      zh: [
        '如果不确定反检测浏览器或工作资料该用哪种协议，可先选择 SOCKS5。',
        'Residential 通常按使用流量计费，Mobile 的价格则高于普通 IPv4。',
        'Datacenter IPv4 可能因服务器来源而被标记为 proxy/VPN；对基础任务通常并不重要。',
      ],
      ko: [
        '안티디텍트 브라우저나 작업 프로필에서 어떤 프로토콜을 써야 할지 모르겠다면 SOCKS5부터 시작하세요.',
        'Residential은 보통 사용한 트래픽 기준으로 과금되고 Mobile은 일반 IPv4보다 비쌉니다.',
        'Datacenter IPv4는 서버 출처로 인해 proxy/VPN으로 표시될 수 있지만 기본 작업에는 대개 중요하지 않습니다.',
      ],
    },
  },
  {
    id: 'proxyline',
    type: 'service',
    route: '/proxy-vpn/proxyline',
    priority: '0.8',
    changefreq: 'monthly',
    name: 'Proxyline',
    logo: '/proxyline.png',
    title: {
      ru: 'Proxyline: обзор IPv4 и IPv6 прокси | Hopscup Tools',
      en: 'Proxyline review: IPv4 and IPv6 proxies | Hopscup Tools',
      es: 'Proxyline: análisis de proxies IPv4 e IPv6 | Hopscup Tools',
      zh: 'Proxyline 评测：IPv4 与 IPv6 代理 | Hopscup Tools',
      ko: 'Proxyline 리뷰: IPv4 및 IPv6 프록시 | Hopscup Tools',
    },
    description: {
      ru: 'Обзор Proxyline: недорогие IPv4 и IPv6 прокси, более 100 стран, варианты оплаты и задачи, для которых подходят серверные IP.',
      en: 'Proxyline review covering affordable IPv4 and IPv6 proxies, 100+ countries, payment options, and suitable server IP use cases.',
      es: 'Análisis de Proxyline: proxies IPv4 e IPv6 económicos, más de 100 países, métodos de pago y usos adecuados para IP de servidor.',
      zh: 'Proxyline 评测：价格实惠的 IPv4 与 IPv6 代理、覆盖 100 多个国家、付款方式以及服务器 IP 的适用场景。',
      ko: 'Proxyline 리뷰: 합리적인 IPv4 및 IPv6 프록시, 100개 이상의 국가, 결제 수단과 서버 IP 활용 사례.',
    },
    heading: pageHeadings['/proxy-vpn/proxyline'],
    intro: {
      ru: 'Proxyline продаёт обычные серверные IPv4 и IPv6. Я бы смотрел его для парсинга, автоматизации, антидетектов и других задач, где не нужен мобильный или Residential-прокси.',
      en: 'Proxyline offers regular server IPv4 and IPv6 proxies. It is a straightforward option for scraping, automation, antidetect browsers, and account tasks that do not require a mobile or residential IP source.',
      es: 'Proxyline ofrece proxies IPv4 e IPv6 de servidor. Es una opción sencilla para scraping, automatización, antidetects y cuentas que no necesitan una IP móvil o residencial.',
      zh: 'Proxyline 提供普通服务器 IPv4 和 IPv6。适合不需要移动或住宅 IP 来源的采集、自动化、反检测浏览器和账号任务。',
      ko: 'Proxyline은 일반 서버 IPv4 및 IPv6 프록시를 제공합니다. 모바일 또는 주거용 IP가 필요 없는 스크래핑, 자동화, 안티디텍트와 계정 작업에 적합합니다.',
    },
    keywords: {
      ru: 'Proxyline обзор, Proxyline прокси, IPv4 прокси, IPv6 прокси, серверные прокси, купить прокси',
      en: 'Proxyline review, Proxyline proxies, IPv4 proxy, IPv6 proxy, server proxies',
      es: 'Proxyline análisis, proxies Proxyline, proxy IPv4, proxy IPv6, proxies de servidor',
      zh: 'Proxyline 评测, Proxyline 代理, IPv4 代理, IPv6 代理, 服务器代理',
      ko: 'Proxyline 리뷰, Proxyline 프록시, IPv4 프록시, IPv6 프록시, 서버 프록시',
    },
    pointsHeading: {
      ru: 'Для чего подойдёт',
      en: 'Best for',
      es: 'Para quién sirve',
      zh: '适合谁',
      ko: '추천 대상',
    },
    itemsHeading: {
      ru: 'Что стоит учитывать',
      en: 'What to consider',
      es: 'Qué tener en cuenta',
      zh: '需要注意',
      ko: '확인할 점',
    },
    points: {
      ru: [
        'Gmail, Twitter, Discord, Telegram, web3, Яндекс и другие обычные аккаунтные задачи.',
        'Парсинг, автоматизация и антидетекты, для которых хватает отдельного IPv4.',
        'Покупка нескольких IP нужной страны без оплаты за использованный трафик.',
      ],
      en: [
        'Scraping, automation, and other tasks where a stable IP and predictable price matter.',
        'Accounts and antidetect browsers when a regular server IPv4 is suitable for the target platform.',
        'Buying several separate IPs in the required country without traffic-based billing.',
      ],
      es: [
        'Scraping, automatización y tareas donde importan una IP estable y un precio predecible.',
        'Cuentas y navegadores antidetect cuando la plataforma admite un IPv4 de servidor normal.',
        'Comprar varias IP separadas del país necesario sin pagar por tráfico.',
      ],
      zh: [
        '适合需要稳定 IP 和明确价格的采集、自动化及其他任务。',
        '目标平台可以使用普通服务器 IPv4 时，适合账号和反检测浏览器。',
        '无需按流量计费即可购买所需国家的多个独立 IP。',
      ],
      ko: [
        '안정적인 IP와 예측 가능한 비용이 중요한 스크래핑, 자동화 및 기타 작업.',
        '대상 플랫폼에서 일반 서버 IPv4를 사용할 수 있는 계정 및 안티디텍트 브라우저 작업.',
        '트래픽 과금 없이 필요한 국가의 개별 IP 여러 개를 구매하는 경우.',
      ],
    },
    items: {
      ru: [
        'Некоторые чекеры будут отмечать эти IP как proxy или VPN просто потому, что они серверные. Для парсинга и простой автоматизации это обычно вообще не проблема.',
        'IPv6 берите только если точно знаете, что нужный сервис его поддерживает.',
        'Если конкретная площадка плохо принимает обычные IPv4, тогда уже стоит смотреть ISP, Residential или Mobile.',
      ],
      en: [
        'These are server IPv4 and IPv6 addresses, so some checks may label them as proxy or VPN.',
        'Choose IPv6 only for services and software that support it.',
        'Platforms with stricter IP source checks may require ISP, Residential, or Mobile proxies from another provider.',
      ],
      es: [
        'Son direcciones IPv4 e IPv6 de servidor, por lo que algunas verificaciones pueden marcarlas como proxy o VPN.',
        'Elige IPv6 solo para servicios y programas compatibles.',
        'Las plataformas con controles más estrictos pueden requerir ISP, Residential o Mobile de otro proveedor.',
      ],
      zh: [
        '这些是服务器 IPv4 和 IPv6，因此部分检测可能会将其标记为代理或 VPN。',
        '只有目标服务和软件支持时才选择 IPv6。',
        '对 IP 来源检查更严格的平台可能需要其他服务商的 ISP、Residential 或 Mobile 代理。',
      ],
      ko: [
        '서버 IPv4 및 IPv6이므로 일부 검사에서 프록시 또는 VPN으로 표시될 수 있습니다.',
        'IPv6는 해당 서비스와 프로그램이 지원할 때만 선택하세요.',
        'IP 출처를 엄격하게 확인하는 플랫폼은 다른 공급업체의 ISP, Residential 또는 Mobile이 필요할 수 있습니다.',
      ],
    },
  },
  {
    id: 'proxy6',
    type: 'service',
    route: '/proxy-vpn/proxy6',
    priority: '0.8',
    changefreq: 'monthly',
    name: 'Proxy6',
    logo: '/proxy6.png',
    title: {
      ru: 'Proxy6: обзор IPv4, IPv6 и MTProto прокси | Hopscup Tools',
      en: 'Proxy6 review: IPv4, IPv6, and MTProto proxies | Hopscup Tools',
      es: 'Proxy6: análisis de proxies IPv4, IPv6 y MTProto | Hopscup Tools',
      zh: 'Proxy6 评测：IPv4、IPv6 与 MTProto 代理 | Hopscup Tools',
      ko: 'Proxy6 리뷰: IPv4, IPv6 및 MTProto 프록시 | Hopscup Tools',
    },
    description: {
      ru: 'Обзор Proxy6: IPv4, IPv6, Shared IPv4 и MTProto прокси, более 70 стран, способы оплаты и подходящие сценарии использования.',
      en: 'Proxy6 review covering IPv4, IPv6, Shared IPv4, and MTProto proxies, 70+ countries, payment methods, and suitable use cases.',
      es: 'Análisis de Proxy6: proxies IPv4, IPv6, Shared IPv4 y MTProto, más de 70 países, pagos y usos recomendados.',
      zh: 'Proxy6 评测：IPv4、IPv6、Shared IPv4 和 MTProto 代理，覆盖 70 多个国家、付款方式及适用场景。',
      ko: 'Proxy6 리뷰: IPv4, IPv6, Shared IPv4, MTProto 프록시, 70개 이상의 국가, 결제 수단과 활용 사례.',
    },
    heading: pageHeadings['/proxy-vpn/proxy6'],
    intro: {
      ru: 'В Proxy6 есть отдельные IPv4, IPv6, Shared IPv4 и MTProto для Telegram. Сервис я бы смотрел, когда нужны недорогие серверные прокси или сразу много IP.',
      en: 'Proxy6 suits users who need affordable server proxies and several purchase formats. The service offers dedicated IPv4, IPv6, Shared IPv4, and MTProto for Telegram.',
      es: 'Proxy6 sirve para quienes necesitan proxies de servidor económicos y varios formatos de compra. Ofrece IPv4 individual, IPv6, Shared IPv4 y MTProto para Telegram.',
      zh: 'Proxy6 适合需要价格实惠的服务器代理和多种购买方式的用户。服务提供独立 IPv4、IPv6、Shared IPv4 以及 Telegram 使用的 MTProto。',
      ko: 'Proxy6는 저렴한 서버 프록시와 다양한 구매 방식을 원하는 사용자에게 적합합니다. 개별 IPv4, IPv6, Shared IPv4와 Telegram용 MTProto를 제공합니다.',
    },
    keywords: {
      ru: 'Proxy6 обзор, Proxy6 прокси, IPv4 прокси, IPv6 прокси, Shared IPv4, MTProto прокси',
      en: 'Proxy6 review, Proxy6 proxies, IPv4 proxy, IPv6 proxy, Shared IPv4, MTProto proxy',
      es: 'Proxy6 análisis, proxies Proxy6, proxy IPv4, proxy IPv6, Shared IPv4, proxy MTProto',
      zh: 'Proxy6 评测, Proxy6 代理, IPv4 代理, IPv6 代理, Shared IPv4, MTProto 代理',
      ko: 'Proxy6 리뷰, Proxy6 프록시, IPv4 프록시, IPv6 프록시, Shared IPv4, MTProto 프록시',
    },
    pointsHeading: {
      ru: 'Для чего подойдёт',
      en: 'Best for',
      es: 'Para quién sirve',
      zh: '适合谁',
      ko: '추천 대상',
    },
    itemsHeading: {
      ru: 'Что стоит учитывать',
      en: 'What to consider',
      es: 'Qué tener en cuenta',
      zh: '需要注意',
      ko: '확인할 점',
    },
    points: {
      ru: [
        'Gmail, Twitter, Discord, Telegram и другие базовые задачи на отдельных IPv4.',
        'Работа с большим количеством прокси, когда хочется сэкономить.',
        'MTProto-прокси для Telegram.',
      ],
      en: [
        'Daily account, antidetect, automation, and separate IP tasks.',
        'Working with many proxies when an affordable price matters.',
        'MTProto for Telegram and Shared IPv4 when a dedicated address is not required.',
      ],
      es: [
        'Tareas cotidianas con cuentas, antidetects, automatización e IP separadas.',
        'Trabajo con muchos proxies cuando importa un precio accesible.',
        'MTProto para Telegram y Shared IPv4 cuando no necesitas una dirección dedicada.',
      ],
      zh: [
        '适合账号、反检测浏览器、自动化和独立 IP 等日常任务。',
        '需要大量代理并重视价格时使用。',
        'MTProto 适合 Telegram，Shared IPv4 适合不要求独享地址的任务。',
      ],
      ko: [
        '계정, 안티디텍트, 자동화와 개별 IP가 필요한 일상 작업.',
        '합리적인 가격으로 많은 프록시를 사용해야 하는 경우.',
        'Telegram용 MTProto와 전용 주소가 필요 없는 작업용 Shared IPv4.',
      ],
    },
    items: {
      ru: [
        'Shared IPv4 продают нескольким клиентам. Я такие прокси не беру, потому что вы не контролируете действия других пользователей этого IP.',
        'IPv6 нужен далеко не везде, поэтому сначала проверьте поддержку у нужного сервиса.',
        'Обычные IPv4 могут определяться как proxy или VPN из-за серверного происхождения. Для базовых задач это обычно не критично.',
      ],
      en: [
        'Shared IPv4 is used by multiple customers and is not suitable for every platform.',
        'Choose IPv6 only when the target service is confirmed to support it.',
        'Regular IPv4 may be labeled as proxy or VPN because of its server origin, which is usually not critical for basic tasks.',
      ],
      es: [
        'Shared IPv4 se comparte entre varios clientes y no sirve para todas las plataformas.',
        'Elige IPv6 solo cuando el servicio de destino confirme que es compatible.',
        'Un IPv4 normal puede marcarse como proxy o VPN por su origen de servidor, algo que normalmente no es crítico para tareas básicas.',
      ],
      zh: [
        'Shared IPv4 由多个客户共同使用，并不适合所有平台。',
        '只有确认目标服务支持时才选择 IPv6。',
        '普通 IPv4 可能因服务器来源被标记为代理或 VPN，对基础任务通常并不重要。',
      ],
      ko: [
        'Shared IPv4는 여러 고객이 함께 사용하므로 모든 플랫폼에 적합하지는 않습니다.',
        '대상 서비스의 지원이 확인된 경우에만 IPv6를 선택하세요.',
        '일반 IPv4는 서버 출처로 인해 프록시 또는 VPN으로 표시될 수 있지만 기본 작업에는 대개 중요하지 않습니다.',
      ],
    },
  },
  {
    id: 'mobileproxy',
    type: 'service',
    route: '/proxy-vpn/mobileproxy',
    priority: '0.8',
    changefreq: 'monthly',
    name: 'MobileProxy',
    logo: '/mobileproxy.png',
    title: {
      ru: 'MobileProxy: обзор мобильных прокси со сменой IP | Hopscup Tools',
      en: 'MobileProxy review: mobile proxies with IP rotation | Hopscup Tools',
      es: 'MobileProxy: análisis de proxies móviles con cambio de IP | Hopscup Tools',
      zh: 'MobileProxy 评测：支持更换 IP 的移动代理 | Hopscup Tools',
      ko: 'MobileProxy 리뷰: IP 변경이 가능한 모바일 프록시 | Hopscup Tools',
    },
    description: {
      ru: 'Обзор MobileProxy: мобильные прокси со сменой IP, более 20 стран, способы оплаты и задачи, где нужен мобильный источник адреса.',
      en: 'MobileProxy review covering rotating mobile proxies, 20+ countries, payment methods, and tasks that need a mobile IP source.',
      es: 'Análisis de MobileProxy: proxies móviles con cambio de IP, más de 20 países, métodos de pago y usos que necesitan una IP móvil.',
      zh: 'MobileProxy 评测：支持更换 IP 的移动代理、覆盖 20 多个国家、付款方式以及需要移动网络 IP 的场景。',
      ko: 'MobileProxy 리뷰: IP 변경이 가능한 모바일 프록시, 20개 이상의 국가, 결제 수단과 모바일 IP가 필요한 활용 사례.',
    },
    heading: pageHeadings['/proxy-vpn/mobileproxy'],
    intro: {
      ru: 'MobileProxy я пользуюсь больше трёх лет. Здесь можно взять мобильный прокси и менять IP много раз, что удобно для соцсетей, приложений и задач, где обычные серверные адреса режутся сильнее.',
      en: 'MobileProxy provides mobile addresses with IP rotation. This type is useful when a platform treats server proxies more strictly or the workflow requires a mobile carrier.',
      es: 'MobileProxy ofrece direcciones móviles con cambio de IP. Este tipo resulta útil cuando una plataforma controla con más rigor los proxies de servidor o el flujo necesita un operador móvil.',
      zh: 'MobileProxy 提供支持更换 IP 的移动地址。目标平台严格限制服务器代理，或工作流程需要移动运营商时，这类代理更合适。',
      ko: 'MobileProxy는 IP 변경이 가능한 모바일 주소를 제공합니다. 플랫폼이 서버 프록시를 엄격하게 확인하거나 작업에 모바일 통신사가 필요할 때 유용합니다.',
    },
    keywords: {
      ru: 'MobileProxy обзор, мобильные прокси, прокси со сменой IP, mobile proxy, прокси для аккаунтов',
      en: 'MobileProxy review, mobile proxies, rotating mobile proxy, mobile IP, proxies for accounts',
      es: 'MobileProxy análisis, proxies móviles, proxy con cambio IP, IP móvil, proxies para cuentas',
      zh: 'MobileProxy 评测, 移动代理, 更换 IP, 移动 IP, 账号代理',
      ko: 'MobileProxy 리뷰, 모바일 프록시, IP 변경 프록시, 모바일 IP, 계정 프록시',
    },
    pointsHeading: {
      ru: 'Для чего подойдёт',
      en: 'Best for',
      es: 'Para quién sirve',
      zh: '适合谁',
      ko: '추천 대상',
    },
    itemsHeading: {
      ru: 'Что стоит учитывать',
      en: 'What to consider',
      es: 'Qué tener en cuenta',
      zh: '需要注意',
      ko: '확인할 점',
    },
    points: {
      ru: [
        'Любые задачи, где нужен максимально трастовый мобильный IP.',
        'Работа с ПК и телефона, когда нужно часто менять адрес по кнопке.',
        'Большие объёмы, где один мобильный тариф может заменить пачку отдельных IPv4.',
      ],
      en: [
        'Platforms that treat server IPs more strictly and accept mobile addresses more readily.',
        'Social networks, apps, and account tasks where one-click IP rotation is useful.',
        'Workflows that require a mobile carrier and a specific country.',
      ],
      es: [
        'Plataformas más estrictas con IP de servidor que aceptan mejor direcciones móviles.',
        'Redes sociales, aplicaciones y tareas con cuentas donde conviene cambiar la IP con un botón.',
        'Flujos de trabajo que necesitan un operador móvil y un país concreto.',
      ],
      zh: [
        '适合严格限制服务器 IP、对移动地址接受度更高的平台。',
        '适合需要一键更换 IP 的社交网络、应用和账号任务。',
        '适合需要特定国家和移动运营商的工作流程。',
      ],
      ko: [
        '서버 IP를 엄격하게 확인하고 모바일 주소를 더 잘 받아들이는 플랫폼.',
        '버튼 한 번으로 IP를 변경하면 유용한 소셜 네트워크, 앱과 계정 작업.',
        '특정 국가와 모바일 통신사가 필요한 작업 방식.',
      ],
    },
    items: {
      ru: [
        'Трафик безлимитный, а IP меняется по кнопке. Адрес можно менять столько раз, сколько нужно.',
        'Одновременно запустить несколько профилей с разными IP не получится. Профили придётся отрабатывать по очереди, каждый раз меняя адрес.',
        'Если проект нормально принимает обычный IPv4, переплачивать за мобильный прокси не нужно.',
      ],
      en: [
        'Mobile proxies usually cost more than regular IPv4, so they are not necessary for every task.',
        'Check the available countries, carrier, and IP rotation method before buying.',
        'If a regular IPv4 works for the platform, it may be simpler and more affordable.',
      ],
      es: [
        'Los proxies móviles suelen costar más que un IPv4 normal, por lo que no son necesarios para todas las tareas.',
        'Comprueba los países, el operador y el método de cambio de IP antes de comprar.',
        'Si la plataforma acepta un IPv4 normal, puede ser una opción más sencilla y económica.',
      ],
      zh: [
        '移动代理通常比普通 IPv4 更贵，因此并非所有任务都需要使用。',
        '购买前请确认可用国家、运营商和更换 IP 的方式。',
        '如果平台可以使用普通 IPv4，它可能更简单也更划算。',
      ],
      ko: [
        '모바일 프록시는 일반 IPv4보다 비싼 편이므로 모든 작업에 필요한 것은 아닙니다.',
        '구매 전에 지원 국가, 통신사와 IP 변경 방식을 확인하세요.',
        '플랫폼에서 일반 IPv4가 통한다면 더 간단하고 저렴할 수 있습니다.',
      ],
    },
  },
  createServicePage({
    id: 'proxyshard',
    route: '/proxy-vpn/proxyshard',
    name: 'ShardX',
    logo: '/shardx-proxy.webp',
    title: {
      ru: 'ShardX: обзор IPv4, ISP, Residential и Mobile прокси | Hopscup Tools',
      en: 'ShardX review: IPv4, ISP, Residential, and Mobile proxies | Hopscup Tools',
      es: 'ShardX: análisis de proxies IPv4, ISP, Residential y Mobile | Hopscup Tools',
      zh: 'ShardX 评测：IPv4、ISP、Residential 与 Mobile 代理 | Hopscup Tools',
      ko: 'ShardX 리뷰: IPv4, ISP, Residential 및 Mobile 프록시 | Hopscup Tools',
    },
    description: {
      ru: 'Обзор ShardX: Residential, ISP, Mobile и Datacenter-прокси, более 100 стран, способы оплаты и выбор типа IP под конкретную задачу.',
      en: 'ShardX review covering Residential, ISP, Mobile, and Datacenter proxies, 100+ countries, payment methods, and choosing the right IP type.',
      es: 'Análisis de ShardX: proxies Residential, ISP, Mobile y Datacenter, más de 100 países, pagos y elección del tipo de IP.',
      zh: 'ShardX 评测：Residential、ISP、Mobile 和 Datacenter 代理，覆盖 100 多个国家、付款方式以及不同任务的 IP 类型选择。',
      ko: 'ShardX 리뷰: Residential, ISP, Mobile, Datacenter 프록시, 100개 이상의 국가, 결제 수단과 작업별 IP 유형 선택.',
    },
    heading: pageHeadings['/proxy-vpn/proxyshard'],
    intro: {
      ru: 'В ShardX есть Residential, Mobile, ISP и Datacenter-прокси. Я бы начал с более дешёвого Datacenter или ISP, а если конкретная площадка принимает его плохо, уже перешёл на Residential или Mobile.',
      en: 'ShardX combines Residential, Mobile, ISP, and Datacenter proxies. It is convenient when projects need different IP sources without changing providers.',
      es: 'ShardX reúne Residential, Mobile, ISP y Datacenter. Es cómodo cuando distintos proyectos necesitan fuentes de IP diferentes.',
      zh: 'ShardX 提供 Residential、Mobile、ISP 和 Datacenter 代理，适合不同项目需要不同 IP 来源但不想更换服务商的情况。',
      ko: 'ShardX는 Residential, Mobile, ISP, Datacenter를 제공합니다. 프로젝트마다 다른 IP가 필요하지만 공급업체를 바꾸고 싶지 않을 때 편리합니다.',
    },
    keywords: {
      ru: 'ShardX обзор, ShardX прокси, residential прокси, mobile прокси, ISP прокси, datacenter прокси',
      en: 'ShardX review, ShardX proxies, residential proxy, mobile proxy, ISP proxy, datacenter proxy',
      es: 'ShardX análisis, proxy residential, proxy móvil, proxy ISP, proxy datacenter',
      zh: 'ShardX 评测, Residential 代理, Mobile 代理, ISP 代理, Datacenter 代理',
      ko: 'ShardX 리뷰, Residential 프록시, Mobile 프록시, ISP 프록시, Datacenter 프록시',
    },
    points: {
      ru: ['Обычные задачи на Datacenter или ISP.', 'Рекламные кабинеты и сложные задачи на Residential или Mobile.', 'Работа с разными типами прокси через один сервис.'],
      en: ['Accounts and ad dashboards where the IP source matters.', 'Scraping and automation with Datacenter or ISP.', 'Switching proxy types inside one service.'],
      es: ['Cuentas y paneles publicitarios donde importa el origen de IP.', 'Scraping y automatización con Datacenter o ISP.', 'Cambio de tipo dentro del mismo servicio.'],
      zh: ['重视 IP 来源的账号和广告后台。', '使用 Datacenter 或 ISP 进行采集和自动化。', '在同一服务内切换代理类型。'],
      ko: ['IP 출처가 중요한 계정과 광고 대시보드.', 'Datacenter 또는 ISP를 이용한 스크래핑과 자동화.', '한 서비스 안에서 프록시 유형 전환.'],
    },
    items: {
      ru: ['Для начала попробуйте Datacenter или ISP.', 'Mobile и Residential нужны, если серверный IP не подходит.', 'Перед оплатой проверьте страну и формат прокси.'],
      en: ['Match the IP type to the platform.', 'Check the country and payment method before buying.', 'Mobile and Residential are not required for every task.'],
      es: ['Adapta el tipo de IP a la plataforma.', 'Comprueba país y pago antes de comprar.', 'Mobile y Residential no hacen falta para todo.'],
      zh: ['根据平台要求选择 IP 类型。', '购买前确认国家和付款方式。', '并非所有任务都需要 Mobile 和 Residential。'],
      ko: ['플랫폼에 맞는 IP 유형을 선택하세요.', '구매 전에 국가와 결제 수단을 확인하세요.', '모든 작업에 Mobile과 Residential이 필요한 것은 아닙니다.'],
    },
  }),
  createServicePage({
    id: 'proxy-seller',
    route: '/proxy-vpn/proxy-seller',
    name: 'Proxy-Seller',
    logo: '/proxy-seller.png',
    title: {
      ru: 'Proxy-Seller: обзор IPv4, ISP, Residential и Mobile прокси | Hopscup Tools',
      en: 'Proxy-Seller review: IPv4, ISP, Residential, and Mobile proxies | Hopscup Tools',
      es: 'Proxy-Seller: análisis de proxies IPv4, ISP, Residential y Mobile | Hopscup Tools',
      zh: 'Proxy-Seller 评测：IPv4、ISP、Residential 与 Mobile 代理 | Hopscup Tools',
      ko: 'Proxy-Seller 리뷰: IPv4, ISP, Residential 및 Mobile 프록시 | Hopscup Tools',
    },
    description: {
      ru: 'Обзор Proxy-Seller: IPv4, IPv6, ISP, Residential, Mobile и Shared-прокси, более 220 стран, оплата картой, криптовалютой или PayPal.',
      en: 'Proxy-Seller review covering IPv4, IPv6, ISP, Residential, Mobile, and Shared proxies, 220+ countries, card, crypto, and PayPal payments.',
      es: 'Análisis de Proxy-Seller: IPv4, IPv6, ISP, Residential, Mobile y Shared, más de 220 países y pagos con tarjeta, cripto o PayPal.',
      zh: 'Proxy-Seller 评测：IPv4、IPv6、ISP、Residential、Mobile 和 Shared 代理，覆盖 220 多个国家，支持银行卡、加密货币和 PayPal。',
      ko: 'Proxy-Seller 리뷰: IPv4, IPv6, ISP, Residential, Mobile, Shared 프록시, 220개 이상의 국가와 카드, 암호화폐, PayPal 결제.',
    },
    heading: pageHeadings['/proxy-vpn/proxy-seller'],
    intro: {
      ru: 'Proxy-Seller один из самых качественных сервисов с прокси, которые я знаю. Особенно понравились их Residential. Большой выбор стран и типов здесь идёт приятным бонусом.',
      en: 'Proxy-Seller offers a large selection of countries and formats including IPv4, IPv6, ISP, Residential, Mobile, and Shared.',
      es: 'Proxy-Seller ofrece muchos países y formatos: IPv4, IPv6, ISP, Residential, Mobile y Shared.',
      zh: 'Proxy-Seller 提供丰富的国家和格式，包括 IPv4、IPv6、ISP、Residential、Mobile 和 Shared。',
      ko: 'Proxy-Seller는 IPv4, IPv6, ISP, Residential, Mobile, Shared와 다양한 국가를 제공합니다.',
    },
    keywords: {
      ru: 'Proxy-Seller обзор, купить прокси, IPv4 прокси, ISP прокси, residential прокси, mobile прокси',
      en: 'Proxy-Seller review, buy proxies, IPv4 proxy, ISP proxy, residential proxy, mobile proxy',
      es: 'Proxy-Seller análisis, comprar proxy, proxy IPv4, ISP, residential, móvil',
      zh: 'Proxy-Seller 评测, 购买代理, IPv4 代理, ISP 代理, 住宅代理, 移动代理',
      ko: 'Proxy-Seller 리뷰, 프록시 구매, IPv4, ISP, Residential, Mobile 프록시',
    },
    points: {
      ru: ['Задачи, где качество важнее минимальной цены.', 'IPv4 и ISP для обычной и более сложной работы.', 'Residential и Mobile для максимального траста.'],
      en: ['Finding a required country in a large catalog.', 'IPv4 and ISP for stable work.', 'Residential and Mobile for stricter platforms.'],
      es: ['Encontrar el país necesario.', 'IPv4 e ISP para trabajo estable.', 'Residential y Mobile para plataformas estrictas.'],
      zh: ['在丰富目录中寻找所需国家。', 'IPv4 和 ISP 适合稳定工作。', 'Residential 和 Mobile 适合更严格的平台。'],
      ko: ['큰 카탈로그에서 필요한 국가 찾기.', '안정적인 작업용 IPv4와 ISP.', '엄격한 플랫폼용 Residential과 Mobile.'],
    },
    items: {
      ru: ['Не перепутайте отдельный IP, Shared и оплату за трафик.', 'IPv6 берите только при поддержке нужного сервиса.', 'Для простых задач качественного IPv4 или ISP часто хватает.'],
      en: ['Distinguish dedicated, Shared, and traffic-based formats.', 'Confirm IPv6 support.', 'Price depends on country, type, and term.'],
      es: ['Distingue dedicado, Shared y pago por tráfico.', 'Confirma soporte IPv6.', 'El precio depende de país, tipo y plazo.'],
      zh: ['分清独享、Shared 和按流量计费。', '确认 IPv6 支持。', '价格取决于国家、类型和周期。'],
      ko: ['전용, Shared, 트래픽 기반 상품을 구분하세요.', 'IPv6 지원을 확인하세요.', '가격은 국가, 유형과 기간에 따라 달라집니다.'],
    },
  }),
  createServicePage({
    id: 'proxys-io',
    route: '/proxy-vpn/proxys-io',
    name: proxysWorld.name,
    logo: '/proxys-io.png',
    title: proxysWorld.title,
    description: proxysWorld.description,
    heading: pageHeadings['/proxy-vpn/proxys-io'],
    intro: proxysWorld.intro,
    keywords: { ru: 'Proxys World обзор, IPv4, IPv6, ISP, Residential, Mobile, Dynamic', en: 'Proxys World review, IPv4, IPv6, ISP, Residential, Mobile, Dynamic' },
    points: {
      ru: ['Обычные аккаунты, антидетекты и автоматизация на IPv4.', 'Residential и Mobile для более высокого траста.', 'Dynamic-прокси, когда нужно часто менять IP.'],
      en: ['Several proxy types in one dashboard.', 'Accounts, antidetect, and automation.', 'Dynamic and Mobile for IP rotation.'],
      es: ['Varios tipos en un panel.', 'Cuentas, antidetect y automatización.', 'Dynamic y Mobile para rotación.'],
      zh: ['一个面板中的多种代理类型。', '账号、反检测和自动化。', 'Dynamic 和 Mobile 适合 IP 轮换。'],
      ko: ['한 대시보드의 여러 프록시 유형.', '계정, 안티디텍트와 자동화.', 'IP 변경용 Dynamic과 Mobile.'],
    },
    items: {
      ru: ['IPv6 нужен далеко не всем сервисам.', 'У Dynamic заранее проверьте правила смены адреса.'],
      en: ['Confirm IPv6 support.', 'Compare locations and rotation rules.'],
      es: ['Confirma IPv6.', 'Compara GEO y reglas de rotación.'],
      zh: ['确认 IPv6 支持。', '比较地区和更换规则。'],
      ko: ['IPv6 지원을 확인하세요.', '지역과 변경 규칙을 비교하세요.'],
    },
  }),
  createServicePage({
    id: 'all-vpn',
    route: '/proxy-vpn/all-vpn',
    name: 'ALL VPN',
    logo: '/all-vpn.png',
    title: {
      ru: 'ALL VPN: обзор подписки, серверов и устройств | Hopscup Tools',
      en: 'ALL VPN review: subscription, servers, and devices | Hopscup Tools',
      es: 'ALL VPN: suscripción, servidores y dispositivos | Hopscup Tools',
      zh: 'ALL VPN 评测：订阅、服务器与设备 | Hopscup Tools',
      ko: 'ALL VPN 리뷰: 구독, 서버 및 기기 | Hopscup Tools',
    },
    description: allVpnSummary,
    heading: pageHeadings['/proxy-vpn/all-vpn'],
    intro: {
      ru: 'ALL VPN собирает более 50 VPN и 100 серверов в одной подписке. Если один вариант перестал подключаться, можно переключиться на другой без поиска и покупки нового сервиса.',
      en: 'ALL VPN bundles more than 50 VPN options and 100 servers in one subscription, letting users switch connections without buying another service.',
      es: 'ALL VPN reúne más de 50 VPN y 100 servidores en una suscripción para cambiar de conexión sin comprar otro servicio.',
      zh: 'ALL VPN 在一份订阅中提供 50 多种 VPN 和 100 多台服务器，可在无需购买新服务的情况下切换连接。',
      ko: 'ALL VPN은 하나의 구독에 50개 이상의 VPN과 100개 이상의 서버를 제공해 새 서비스를 구매하지 않고 연결을 바꿀 수 있습니다.',
    },
    keywords: {
      ru: 'ALL VPN обзор, ALL VPN Telegram, 50 VPN одна подписка, VPN несколько устройств, VPN навсегда',
      en: 'ALL VPN review, ALL VPN Telegram, multi VPN subscription, multi-device VPN, lifetime VPN',
      es: 'ALL VPN análisis, VPN Telegram, varios VPN una suscripción, VPN varios dispositivos',
      zh: 'ALL VPN 评测, Telegram VPN, 多 VPN 订阅, 多设备 VPN',
      ko: 'ALL VPN 리뷰, Telegram VPN, 다중 VPN 구독, 여러 기기 VPN',
    },
    points: allVpnPros,
    items: allVpnConsiderations,
  }),
  createServicePage({
    id: 'ppl-vpn',
    route: '/proxy-vpn/ppl-vpn',
    name: 'PPL VPN',
    logo: '/ppl-vpn.png',
    title: {
      ru: 'PPL VPN: обзор платформ, гео и способов оплаты | Hopscup Tools',
      en: 'PPL VPN review: platforms, locations, and payments | Hopscup Tools',
      es: 'PPL VPN: análisis, plataformas, GEO y pagos | Hopscup Tools',
      zh: 'PPL VPN 评测：平台、地区与支付方式 | Hopscup Tools',
      ko: 'PPL VPN 리뷰: 플랫폼, 지역 및 결제 | Hopscup Tools',
    },
    description: {
      ru: 'Обзор PPL VPN: приложения для Windows, macOS, Android, iOS и Linux, более 10 стран, Telegram-бот, веб-кабинет и способы оплаты.',
      en: 'PPL VPN review covering Windows, macOS, Android, iOS, Linux, 10+ countries, Telegram bot, web dashboard, and payment methods.',
      es: 'Análisis de PPL VPN: Windows, macOS, Android, iOS, Linux, más de 10 países, bot de Telegram, panel web y pagos.',
      zh: 'PPL VPN 评测：支持 Windows、macOS、Android、iOS 和 Linux，覆盖 10 多个国家，提供 Telegram 机器人、网页面板和多种付款方式。',
      ko: 'PPL VPN 리뷰: Windows, macOS, Android, iOS, Linux, 10개 이상의 국가, Telegram 봇, 웹 대시보드와 결제 수단.',
    },
    heading: pageHeadings['/proxy-vpn/ppl-vpn'],
    intro: {
      ru: 'PPL VPN подойдёт для YouTube, зарубежных сайтов, приложений и обычного использования на каждый день. Удобно, что подпиской можно управлять и через Telegram, и через обычный сайт.',
      en: 'PPL VPN is made for foreign websites, apps, and video services, with management through Telegram or a web dashboard.',
      es: 'PPL VPN sirve para sitios, aplicaciones y vídeo extranjeros, con gestión por Telegram o web.',
      zh: 'PPL VPN 适合海外网站、应用和视频服务，可通过 Telegram 或网页面板管理。',
      ko: 'PPL VPN은 해외 웹사이트, 앱과 영상 서비스에 적합하며 Telegram 또는 웹에서 관리할 수 있습니다.',
    },
    keywords: {
      ru: 'PPL VPN обзор, PPL VPN Telegram, VPN для Windows, Android, iOS, macOS, Linux',
      en: 'PPL VPN review, PPL VPN Telegram, VPN Windows Android iOS macOS Linux',
      es: 'PPL VPN análisis, VPN Telegram, Windows Android iOS macOS Linux',
      zh: 'PPL VPN 评测, Telegram VPN, Windows Android iOS macOS Linux VPN',
      ko: 'PPL VPN 리뷰, Telegram VPN, Windows Android iOS macOS Linux VPN',
    },
    points: {
      ru: ['YouTube, зарубежные сайты и приложения.', 'Один VPN для компьютера и телефона.', 'Управление через Telegram или веб-кабинет.'],
      en: ['Foreign websites and apps.', 'Major desktop and mobile platforms.', 'Management through Telegram or web.'],
      es: ['Sitios y aplicaciones extranjeros.', 'Principales plataformas.', 'Gestión por Telegram o web.'],
      zh: ['海外网站和应用。', '主流桌面和移动平台。', '通过 Telegram 或网页管理。'],
      ko: ['해외 웹사이트와 앱.', '주요 데스크톱과 모바일 플랫폼.', 'Telegram 또는 웹 관리.'],
    },
    items: {
      ru: ['Скорость зависит от страны и вашего провайдера.', 'Если сервис не открылся, попробуйте другое гео.', 'Проверьте приложение для своего устройства.'],
      en: ['Speed depends on location and load.', 'Test locations for strict services.', 'Check device app availability.'],
      es: ['La velocidad depende del GEO y carga.', 'Prueba GEO para servicios estrictos.', 'Comprueba la aplicación.'],
      zh: ['速度取决于地区和负载。', '严格服务需要测试地区。', '确认设备应用可用。'],
      ko: ['속도는 지역과 부하에 따라 달라집니다.', '엄격한 서비스는 지역을 테스트하세요.', '기기용 앱을 확인하세요.'],
    },
  }),
  createServicePage({
    id: 'prostovpn',
    route: '/proxy-vpn/prostovpn',
    name: 'ProstoVPN',
    logo: '/prostovpn.png',
    title: {
      ru: 'ProstoVPN: обзор VPN для разных устройств | Hopscup Tools',
      en: 'ProstoVPN review: VPN for multiple devices | Hopscup Tools',
      es: 'ProstoVPN: análisis de VPN para varios dispositivos | Hopscup Tools',
      zh: 'ProstoVPN 评测：多设备 VPN | Hopscup Tools',
      ko: 'ProstoVPN 리뷰: 여러 기기용 VPN | Hopscup Tools',
    },
    description: {
      ru: 'Обзор ProstoVPN: Windows, macOS, Android, iOS, Linux и Smart TV, более 10 стран, несколько режимов скорости и оплата картой или СБП.',
      en: 'ProstoVPN review covering Windows, macOS, Android, iOS, Linux, Smart TV, 10+ countries, speed modes, and card or SBP payments.',
      es: 'Análisis de ProstoVPN: Windows, macOS, Android, iOS, Linux, Smart TV, más de 10 países, modos de velocidad y pagos.',
      zh: 'ProstoVPN 评测：支持 Windows、macOS、Android、iOS、Linux 和 Smart TV，覆盖 10 多个国家，提供多种速度模式及银行卡或 SBP 付款。',
      ko: 'ProstoVPN 리뷰: Windows, macOS, Android, iOS, Linux, Smart TV, 10개 이상의 국가, 속도 모드와 카드 또는 SBP 결제.',
    },
    heading: pageHeadings['/proxy-vpn/prostovpn'],
    intro: {
      ru: 'ProstoVPN можно подключить к компьютеру, телефону, Linux и Smart TV. Я бы смотрел его, если VPN нужен сразу на нескольких устройствах и не хочется покупать отдельную подписку для каждого.',
      en: 'ProstoVPN supports major platforms and Smart TV, with modes for different networks and tasks.',
      es: 'ProstoVPN admite plataformas principales y Smart TV, con modos para distintas redes.',
      zh: 'ProstoVPN 支持主流平台和 Smart TV，并提供适合不同网络和任务的模式。',
      ko: 'ProstoVPN은 주요 플랫폼과 Smart TV를 지원하며 네트워크와 작업에 맞는 모드를 제공합니다.',
    },
    keywords: {
      ru: 'ProstoVPN обзор, VPN для Smart TV, VPN Windows Android iOS Linux, VPN несколько устройств',
      en: 'ProstoVPN review, Smart TV VPN, Windows Android iOS Linux VPN, multi device VPN',
      es: 'ProstoVPN análisis, VPN Smart TV, VPN varios dispositivos',
      zh: 'ProstoVPN 评测, Smart TV VPN, 多设备 VPN',
      ko: 'ProstoVPN 리뷰, Smart TV VPN, 여러 기기 VPN',
    },
    points: {
      ru: ['VPN сразу для нескольких устройств.', 'Зарубежные сайты и приложения.', 'Компьютеры, телефоны, Linux и Smart TV.'],
      en: ['Multiple personal devices.', 'Foreign websites and apps.', 'Computers, phones, Linux, and Smart TV.'],
      es: ['Varios dispositivos.', 'Sitios y aplicaciones extranjeros.', 'Ordenadores, móviles, Linux y Smart TV.'],
      zh: ['多台个人设备。', '海外网站和应用。', '电脑、手机、Linux 和 Smart TV。'],
      ko: ['여러 개인 기기.', '해외 웹사이트와 앱.', '컴퓨터, 휴대폰, Linux와 Smart TV.'],
    },
    items: {
      ru: ['Если один режим медленный, попробуйте другой.', 'Скорость и доступность стран могут меняться.', 'Оплата банковскими картами или через СБП.'],
      en: ['Choose a mode for the network.', 'Location availability can change.', 'Listed payments are cards and SBP.'],
      es: ['Elige modo según la red.', 'Los países pueden cambiar.', 'Pagos: tarjeta y SBP.'],
      zh: ['根据网络选择模式。', '可用国家可能变化。', '付款方式为银行卡和 SBP。'],
      ko: ['네트워크에 맞는 모드를 선택하세요.', '지역 제공 여부는 달라질 수 있습니다.', '결제는 카드와 SBP입니다.'],
    },
  }),
  createServicePage({
    id: 'giga-vpn',
    route: '/proxy-vpn/giga-vpn',
    name: 'GIGA VPN',
    logo: '/giga-vpn.png',
    title: {
      ru: 'GIGA VPN: обзор Telegram-бота, Incy и Happ | Hopscup Tools',
      en: 'GIGA VPN review: Telegram bot, Incy, and Happ | Hopscup Tools',
      es: 'GIGA VPN: bot de Telegram, Incy y Happ | Hopscup Tools',
      zh: 'GIGA VPN 评测：Telegram 机器人、Incy 与 Happ | Hopscup Tools',
      ko: 'GIGA VPN 리뷰: Telegram 봇, Incy 및 Happ | Hopscup Tools',
    },
    description: {
      ru: 'Обзор GIGA VPN в Telegram: три бесплатных дня, подключение через Incy или Happ и установка на Windows, macOS, Android и iOS.',
      en: 'GIGA VPN review: three free days, Telegram-based setup through Incy or Happ, and support for Windows, macOS, Android, and iOS.',
      es: 'Análisis de GIGA VPN: tres días gratis, configuración por Telegram con Incy o Happ y soporte para Windows, macOS, Android e iOS.',
      zh: 'GIGA VPN 评测：提供三天免费试用，可通过 Telegram 使用 Incy 或 Happ 配置，支持 Windows、macOS、Android 和 iOS。',
      ko: 'GIGA VPN 리뷰: 3일 무료 이용, Telegram에서 Incy 또는 Happ를 통한 설정, Windows, macOS, Android 및 iOS 지원.',
    },
    heading: pageHeadings['/proxy-vpn/giga-vpn'],
    intro: {
      ru: 'GIGA VPN запускается через Telegram-бота и даёт три бесплатных дня на проверку. Для подключения используется клиент Incy или Happ, поэтому одна подписка подходит для Windows, macOS, Android и iOS.',
      en: 'GIGA VPN starts through a Telegram bot and includes three free trial days. It connects through Incy or Happ on Windows, macOS, Android, and iOS.',
      es: 'GIGA VPN se activa mediante un bot de Telegram e incluye tres días de prueba. Se conecta con Incy o Happ en Windows, macOS, Android e iOS.',
      zh: 'GIGA VPN 通过 Telegram 机器人开通，并提供三天免费试用。可使用 Incy 或 Happ 连接 Windows、macOS、Android 和 iOS。',
      ko: 'GIGA VPN은 Telegram 봇에서 시작하며 3일 무료 체험을 제공합니다. Windows, macOS, Android, iOS에서 Incy 또는 Happ로 연결합니다.',
    },
    keywords: {
      ru: 'GIGA VPN обзор, GIGA VPN Telegram бот, VPN Incy, VPN Happ, VPN 3 дня бесплатно',
      en: 'GIGA VPN review, GIGA VPN Telegram bot, Incy VPN, Happ VPN, free VPN trial',
      es: 'GIGA VPN análisis, bot Telegram VPN, Incy VPN, Happ VPN, prueba VPN gratis',
      zh: 'GIGA VPN 评测, Telegram VPN 机器人, Incy VPN, Happ VPN, 免费 VPN 试用',
      ko: 'GIGA VPN 리뷰, Telegram VPN 봇, Incy VPN, Happ VPN, 무료 VPN 체험',
    },
    points: {
      ru: ['Telegram, зарубежные сайты, Gemini и Polymarket.', 'Три бесплатных дня для проверки.', 'Windows, macOS, Android и iOS.'],
      en: ['Telegram, international websites, Gemini, and Polymarket.', 'Three free trial days.', 'Windows, macOS, Android, and iOS.'],
      es: ['Telegram, sitios internacionales, Gemini y Polymarket.', 'Tres días de prueba gratis.', 'Windows, macOS, Android e iOS.'],
      zh: ['适用于 Telegram、海外网站、Gemini 和 Polymarket。', '三天免费试用。', '支持 Windows、macOS、Android 和 iOS。'],
      ko: ['Telegram, 해외 웹사이트, Gemini 및 Polymarket.', '3일 무료 체험.', 'Windows, macOS, Android 및 iOS.'],
    },
    items: {
      ru: ['Для подключения понадобится Incy или Happ.', 'Сервис рекомендует Incy как более стабильный вариант.', 'Актуальные тарифы и страны лучше проверить в боте.'],
      en: ['Incy or Happ is required.', 'The service recommends Incy as the more stable option.', 'Check current plans and locations in the bot.'],
      es: ['Se necesita Incy o Happ.', 'El servicio recomienda Incy como opción más estable.', 'Comprueba tarifas y países en el bot.'],
      zh: ['需要使用 Incy 或 Happ。', '服务方推荐更稳定的 Incy。', '请在机器人中查看当前套餐和地区。'],
      ko: ['Incy 또는 Happ가 필요합니다.', '서비스는 더 안정적인 Incy를 권장합니다.', '현재 요금제와 지역은 봇에서 확인하세요.'],
    },
  }),
  createServicePage({
    id: 'tochka-g',
    route: '/proxy-vpn/tochka-g',
    name: 'Точка G',
    logo: '/tochka-g.png',
    title: {
      ru: 'Точка G VPN: обзор конфигов и Telegram-прокси | Hopscup Tools',
      en: 'Tochka G VPN review: configs and Telegram proxy | Hopscup Tools',
      es: 'Tochka G VPN: análisis de configuraciones y proxy de Telegram | Hopscup Tools',
      zh: 'Точка G VPN 评测：VPN 配置与 Telegram 代理 | Hopscup Tools',
      ko: 'Tochka G VPN 리뷰: VPN 설정과 Telegram 프록시 | Hopscup Tools',
    },
    description: {
      ru: 'Обзор VPN «Точка G»: конфиги для популярных платформ, несколько стран, замена через Telegram-бота, персональный прокси для Telegram и оплата по СБП или криптой.',
      en: 'Tochka G VPN review covering configs for popular platforms, multiple countries, bot-based replacement, a personal Telegram proxy, and SBP or crypto payments.',
      es: 'Análisis de Tochka G VPN: configuraciones para plataformas populares, varios países, reemplazo por bot, proxy personal de Telegram y pagos.',
      zh: 'Точка G VPN 评测：支持主流平台的配置、多个国家、通过机器人更换配置、Telegram 专用代理以及 SBP 或加密货币付款。',
      ko: 'Tochka G VPN 리뷰: 주요 플랫폼용 설정, 여러 국가, 봇을 통한 교체, 개인 Telegram 프록시와 SBP 또는 암호화폐 결제.',
    },
    heading: pageHeadings['/proxy-vpn/tochka-g'],
    intro: {
      ru: 'Главный плюс Точки G в простоте: получил конфиг в Telegram и подключился. Если он перестал работать, можно быстро заменить его через бота или написать поддержке. Для Telegram отдельно дают персональный прокси.',
      en: 'Tochka G works through Telegram and focuses on config replacement and support, with a separate personal Telegram proxy.',
      es: 'Tochka G funciona por Telegram y se centra en reemplazar configuraciones y dar soporte.',
      zh: 'Точка G 通过 Telegram 提供服务，重点是更换配置和客服支持，并提供独立 Telegram 代理。',
      ko: 'Tochka G는 Telegram에서 운영되며 설정 교체와 지원에 중점을 두고 별도 Telegram 프록시를 제공합니다.',
    },
    keywords: {
      ru: 'Точка G VPN обзор, VPN Telegram бот, конфиги VPN, прокси для Telegram',
      en: 'Tochka G VPN review, Telegram VPN bot, VPN configs, Telegram proxy',
      es: 'Tochka G VPN análisis, bot VPN Telegram, configuraciones VPN, proxy Telegram',
      zh: 'Точка G VPN 评测, Telegram VPN 机器人, VPN 配置, Telegram 代理',
      ko: 'Tochka G VPN 리뷰, Telegram VPN 봇, VPN 설정, Telegram 프록시',
    },
    points: {
      ru: ['Telegram, нейронки, зарубежные сайты и приложения.', 'Получение и замена конфигов через Telegram.', 'Помощь поддержки, если самому разбираться не хочется.'],
      en: ['Receiving and replacing configs through Telegram.', 'Telegram, AI services, and other apps.', 'Support help with working configs.'],
      es: ['Recibir y cambiar configuraciones por Telegram.', 'Telegram, IA y otras aplicaciones.', 'Ayuda del soporte.'],
      zh: ['通过 Telegram 获取和更换配置。', 'Telegram、AI 服务和其他应用。', '客服协助选择可用配置。'],
      ko: ['Telegram에서 설정 수신과 교체.', 'Telegram, AI 서비스와 기타 앱.', '작동하는 설정을 찾는 지원.'],
    },
    items: {
      ru: ['Если конфиг перестал работать, его можно заменить.', 'Рабочий конфиг просто так лучше не менять.', 'Для Telegram иногда помогают VPN и прокси вместе.'],
      en: ['A broken config may need replacement.', 'Do not replace a stable config.', 'Telegram may require VPN and proxy together.'],
      es: ['Una configuración puede requerir cambio.', 'No cambies una configuración estable.', 'Telegram puede necesitar VPN y proxy.'],
      zh: ['失效配置可能需要更换。', '稳定配置无需随意更换。', 'Telegram 可能需要同时使用 VPN 和代理。'],
      ko: ['작동하지 않는 설정은 교체가 필요할 수 있습니다.', '안정적인 설정은 바꾸지 마세요.', 'Telegram은 VPN과 프록시가 함께 필요할 수 있습니다.'],
    },
  }),
  createServicePage({
    id: 'giga-dollar-vpn',
    route: '/proxy-vpn/giga-dollar-vpn',
    name: 'Giga Dollar VPN',
    logo: '/giga-dollar-vpn.png',
    title: {
      ru: 'Giga Dollar VPN: обзор тарифов, HAPP и Ускорителя | Hopscup Tools',
      en: 'Giga Dollar VPN review: plans, HAPP, and Accelerator | Hopscup Tools',
      es: 'Giga Dollar VPN: tarifas, HAPP y Acelerador | Hopscup Tools',
      zh: 'Giga Dollar VPN 评测：套餐、HAPP 与加速器 | Hopscup Tools',
      ko: 'Giga Dollar VPN 리뷰: 요금제, HAPP 및 가속기 | Hopscup Tools',
    },
    description: {
      ru: 'VPN с тарифами по дням и месяцам, выбором до 15 устройств, заморозкой подписки, Авто-сервером HAPP и отдельным Ускорителем для сетей с белыми списками.',
      en: 'VPN with daily and monthly plans, support for up to 15 devices, subscription freeze, HAPP Auto Server, and a separate Accelerator for allowlist-only networks.',
      es: 'VPN con tarifas diarias y mensuales, hasta 15 dispositivos, pausa de suscripción, Servidor automático de HAPP y un Acelerador para redes con listas blancas.',
      zh: '提供按日和按月套餐，最多支持 15 台设备，支持暂停订阅、HAPP 自动服务器，以及用于白名单网络的独立加速器。',
      ko: '일일 및 월간 요금제, 최대 15대 기기, 구독 일시 정지, HAPP 자동 서버와 화이트리스트 네트워크용 별도 가속기를 제공하는 VPN입니다.',
    },
    heading: pageHeadings['/proxy-vpn/giga-dollar-vpn'],
    intro: {
      ru: 'Giga Dollar VPN подойдет, если VPN нужен сразу на нескольких устройствах или всего на несколько дней. Отдельный плюс в Авто-сервере HAPP и Ускорителе для сетей с белыми списками.',
      en: 'Giga Dollar VPN is useful when you need VPN access on several devices or only for a few days. HAPP Auto Server and the allowlist-network Accelerator are the main extras.',
      es: 'Giga Dollar VPN encaja si necesitas VPN en varios dispositivos o solo durante unos días. El Servidor automático de HAPP y el Acelerador para listas blancas son sus extras principales.',
      zh: '如果你需要在多台设备上使用 VPN，或只需要几天，Giga Dollar VPN 很合适。HAPP 自动服务器和白名单网络加速器是它的主要特色。',
      ko: '여러 기기에서 VPN이 필요하거나 며칠만 이용하려는 경우에 적합합니다. HAPP 자동 서버와 화이트리스트 네트워크용 가속기가 주요 장점입니다.',
    },
    keywords: {
      ru: 'Giga Dollar VPN обзор, Giga Dollar VPN бот, VPN до 15 устройств, VPN на несколько дней, VPN для белых списков, HAPP VPN',
      en: 'Giga Dollar VPN review, Giga Dollar VPN bot, VPN for 15 devices, daily VPN plan, allowlist VPN, HAPP VPN',
      es: 'Giga Dollar VPN análisis, bot Giga Dollar VPN, VPN 15 dispositivos, VPN por días, VPN listas blancas, HAPP VPN',
      zh: 'Giga Dollar VPN 评测, Giga Dollar VPN 机器人, 15 台设备 VPN, 按日 VPN, 白名单 VPN, HAPP VPN',
      ko: 'Giga Dollar VPN 리뷰, Giga Dollar VPN 봇, 15대 기기 VPN, 일일 VPN, 화이트리스트 VPN, HAPP VPN',
    },
    points: {
      ru: ['От 1 до 15 устройств.', 'Посуточные тарифы и подписки на 1-12 месяцев.', 'Авто-сервер HAPP и отдельный Ускоритель для белых списков.'],
      en: ['From 1 to 15 devices.', 'Daily plans and subscriptions from 1 to 12 months.', 'HAPP Auto Server and a separate Accelerator for allowlist networks.'],
      es: ['Entre 1 y 15 dispositivos.', 'Tarifas diarias y suscripciones de 1 a 12 meses.', 'Servidor automático de HAPP y Acelerador para listas blancas.'],
      zh: ['支持 1 至 15 台设备。', '按日套餐及 1 至 12 个月订阅。', 'HAPP 自动服务器和白名单网络加速器。'],
      ko: ['1대부터 15대 기기.', '일일 요금제 및 1개월에서 12개월 구독.', 'HAPP 자동 서버와 화이트리스트 네트워크용 가속기.'],
    },
    items: {
      ru: ['Ускоритель требует активную VPN-подписку.', 'Заморозка подписки доступна один раз.', 'Страны и цены лучше проверить в боте перед оплатой.'],
      en: ['The Accelerator requires an active VPN subscription.', 'A subscription can be frozen once.', 'Check current locations and prices in the bot.'],
      es: ['El Acelerador requiere una suscripción VPN activa.', 'La suscripción se puede pausar una vez.', 'Comprueba países y precios en el bot.'],
      zh: ['加速器需要有效的 VPN 订阅。', '订阅只能暂停一次。', '请在机器人中查看当前地区和价格。'],
      ko: ['가속기는 활성 VPN 구독이 필요합니다.', '구독은 한 번만 일시 정지할 수 있습니다.', '현재 지역과 가격은 봇에서 확인하세요.'],
    },
  }),
  createServicePage({
    id: impVpnPage.id,
    route: `/proxy-vpn/${impVpnPage.slug}`,
    cta: { href: impVpnPage.url, label: { ru: 'Открыть Telegram-бот', en: 'Open Telegram bot' } },
    name: impVpnPage.name,
    logo: impVpnPage.logo,
    title: impVpnPage.title,
    description: impVpnPage.description,
    heading: impVpnPage.heading,
    intro: impVpnPage.editorial.description,
    keywords: impVpnPage.keywords,
    points: impVpnPage.editorial.bestFor,
    items: impVpnPage.editorial.considerations,
  }),
  ...accountShopPages.map((page) => createServicePage({
    id: page.id,
    route: `/account-shop/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
  })),
  ...antidetectPages.map((page) => createServicePage({
    id: page.id,
    route: `/antidetect/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
  })),
  ...foreignCardPages.map((page) => createServicePage({
    id: page.id,
    route: `/foreign-cards/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
    ...(page.url ? { cta: { href: page.url, label: { ru: 'Открыть', en: 'Open' } } } : {}),
  })),
  ...cryptoExchangePages.map((page) => createServicePage({
    id: page.id,
    route: `/crypto-exchange/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
    ...(page.url ? { cta: { href: page.url, label: { ru: 'Открыть', en: 'Open' } } } : {}),
  })),
  ...smsPages.map((page) => createServicePage({
    id: page.id,
    route: `/sms-activators/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
  })),
  ...vpsPages.map((page) => createServicePage({
    id: page.id,
    route: `/vps/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
  })),
  ...socialPages.map((page) => createServicePage({
    id: page.id,
    route: `/social-boost/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
  })),
  ...steamPages.map((page) => createServicePage({
    id: page.id,
    route: `/steam-topup/${page.slug}`,
    name: page.name,
    logo: page.logo,
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
    ...(page.url ? { cta: { href: page.url, label: { ru: 'Открыть', en: 'Open' } } } : {}),
  })),
  createServicePage({
    id: 'guide-best-proxies',
    cover: proxyGuideMeta.cover,
    type: 'article',
    russianOnly: true,
    route: '/proxy-vpn/luchshie-proksi',
    name: 'Лучшие прокси-сервисы',
    logo: '/logo.png',
    title: { ru: proxyGuideMeta.title },
    description: { ru: proxyGuideMeta.description },
    datePublished: proxyGuideMeta.datePublished,
    dateModified: proxyGuideMeta.dateModified,
    heading: pageHeadings['/proxy-vpn/luchshie-proksi'],
    intro: { ru: proxyCopy.intro },
    keywords: { ru: 'лучшие прокси, прокси для аккаунтов, IPv4 прокси, мобильные прокси, прокси для антидетекта' },
    points: { ru: ['Выбор типа прокси под задачу.', 'Сравнение сервисов и тарифов.', 'Настройка и проверка IP.'] },
    items: { ru: ['IPv4, ISP, Residential и Mobile.', 'SOCKS5 и HTTP.', 'Fraud Score и практические ограничения.'] },
  }),
  createServicePage({
    id: 'guide-best-mobile-proxies',
    type: 'article',
    russianOnly: true,
    route: '/proxy-vpn/luchshie-mobilnye-proksi',
    name: 'Лучшие мобильные прокси',
    logo: '/logo.png',
    title: { ru: mobileProxyMeta.title },
    description: { ru: mobileProxyMeta.description },
    datePublished: mobileProxyMeta.datePublished,
    dateModified: mobileProxyMeta.dateModified,
    cover: mobileProxyMeta.cover,
    heading: pageHeadings['/proxy-vpn/luchshie-mobilnye-proksi'],
    intro: { ru: 'Практическое сравнение трёх сервисов и честный разбор ситуаций, когда мобильный IP оправдывает цену, а когда достаточно обычного IPv4.' },
    keywords: { ru: 'лучшие мобильные прокси, купить мобильные прокси, рейтинг мобильных прокси, мобильные прокси 4G 5G' },
    points: { ru: ['MobileProxy из личного опыта более трёх лет.', 'ProxyWing с короткими тарифами.', 'Proxy-Seller с выбором формата и оператора.'] },
    items: { ru: ['Модели оплаты и ротация IP.', 'Безлимитный трафик и одновременные подключения.', 'Когда мобильный прокси выгоднее IPv4.'] },
  }),
  ...guidePages.map((page) => createServicePage({
    article: page.article,
    articleBlocks: linkedGuideContent[page.id]?.article.blocks || refreshedGuideContent[page.id]?.blocks || (page.id === 'guide-account-farm' ? accountFarmContent.article.blocks : page.articleBlocks),
    articleChecklist: linkedGuideContent[page.id]?.checklist || (page.id === 'guide-account-farm' ? accountFarmContent.checklist : undefined),
    articleIntroParagraphs: linkedGuideContent[page.id]?.article.introParagraphs || page.articleIntroParagraphs,
    articleIntroCallout: page.articleIntroCallout,
    articleVideo: page.articleVideo,
    articleVideoPoster: page.articleVideoPoster,
    cover: page.cover,
    articleHeadingIds: guideTocById[page.id] ? linkedGuideContent[page.id].article.headingIds : refreshedGuideContent[page.id]?.headingIds || page.articleHeadingIds,
    articleToc: guideTocById[page.id],
    indexable: page.indexable,
    datePublished: page.datePublished,
    dateModified: page.dateModified,
    id: page.id,
    type: 'article',
    russianOnly: true,
    route: `/guides/${page.slug}`,
    name: page.name.ru,
    logo: '/logo.png',
    title: page.title,
    description: page.description,
    heading: page.heading,
    intro: page.intro || page.editorial.description,
    keywords: page.keywords,
    points: page.editorial.bestFor,
    items: page.editorial.considerations,
  })),
];

const sectionPages = sections.filter((section) => section.route !== '/');
const indexablePages = [...sectionPages, ...servicePages];
for (const page of indexablePages) {
  const title = sectionSeoTitles[page.route];
  if (title) page.title = { ...page.title, ru: title.ru + ' | Hopscup', en: title.en + ' | Hopscup' };
  page.title = Object.fromEntries(Object.entries(page.title).map(([lang, value]) => [lang, compactSeoTitle(value, page.route, lang)]));
  const metadata = Object.values(partnerMetadataById).find(item => item.route === page.route);
  if (metadata) {
    page.title = metadata.title;
    page.description = metadata.description;
    page.dateModified = metadata.dateModified;
  }
  const proxyMetadata = withProxyEnglishMetadata(page, offersByRoute.get(page.route)?.id);
  if (proxyMetadata !== page) Object.assign(page, proxyMetadata);
}
const vpnServiceRoutes = new Set([
  '/proxy-vpn/kryon-vpn',
  '/proxy-vpn/all-vpn',
  '/proxy-vpn/ppl-vpn',
  '/proxy-vpn/prostovpn',
  '/proxy-vpn/giga-vpn',
  '/proxy-vpn/tochka-g',
  '/proxy-vpn/giga-dollar-vpn',
  '/proxy-vpn/imp-vpn',
]);
const isMoneyRoute = (route) =>
  route === '/proxy-vpn' ||
  (route.startsWith('/proxy-vpn/') && !vpnServiceRoutes.has(route)) ||
  route === '/antidetect' ||
  route.startsWith('/antidetect/');
const moneyPages = indexablePages.filter((page) => isMoneyRoute(page.route));
const corePages = sections.filter((page) => !isMoneyRoute(page.route));
const otherServicePages = servicePages.filter((page) => !isMoneyRoute(page.route));
const fallbackLabels = {
  ru: { includes: 'Что есть в разделе', services: 'Сервисы', nav: 'Разделы сайта' },
  en: { includes: 'What this page includes', services: 'Services', nav: 'Site sections' },
  es: { includes: 'Qué hay en esta sección', services: 'Servicios', nav: 'Secciones del sitio' },
  zh: { includes: '本页包含什么', services: '服务', nav: '网站栏目' },
  ko: { includes: '이 섹션에 포함된 내용', services: '서비스', nav: '사이트 섹션' },
};

const getLanguage = (value, language) => value[language.code] || value.en || value.ru;
const localizedPath = (section, language) =>
  section.route === '/' ? language.prefix || '/' : `${language.prefix}${section.route}`;
const absoluteUrl = (section, language) => `${siteUrl}${localizedPath(section, language) === '/' ? '' : localizedPath(section, language)}`;
const canonicalUrl = (section, language) => {
  return absoluteIndexUrl(getCanonicalPath(localizedPath(section, language)), siteUrl);
};

const escapeHtml = (value) =>
  plainSeoText(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const escapeJson = (value) => JSON.stringify(value, (_, item) => typeof item === 'string' ? plainSeoText(item) : item).replace(/</g, '\\u003c');

const alternateLinks = (section, language) => getIndexAlternates(localizedPath(section, language))
  .map(item => `<link rel="alternate" hreflang="${item.language}" href="${absoluteIndexUrl(item.path, siteUrl)}" />`).join('\n    ');

const internalLinks = (language, visibility = language.code) =>
  Object.entries(serviceCategoryRoutes)
    .filter(([category]) => isCatalogCategoryVisible(category, visibility))
    .map(([category, route]) => `<a href="${language.prefix}${route}">${escapeHtml(serviceCategoryNames[category][language.code === 'ru' ? 0 : 1])}</a>`)
    .join('\n        ');

const renderLandingLinks = language => `<nav data-landing-links aria-label="${language.code === 'ru' ? 'Подборки сервисов' : 'Service collections'}">${seoLandingPages.filter(page => isCatalogRouteVisible(page.route, language.code)).map(page => renderLink({ href: `${language.prefix}${page.route}`, label: getLanguage(page.heading, language) })).join(' ')}</nav>`;

const renderLink = ({ href, label }) => {
  const rel = getExternalLinkRel(href);
  return `<a href="${escapeHtml(href)}"${rel ? ` rel="${rel}"` : ''}>${escapeHtml(label)}</a>`;
};

const renderServiceRichText = (text, offer, language) => splitServiceText(text, offer, language.code)
  .map(part => part.href
    ? renderLink({ href: `${part.href.startsWith('/') ? language.prefix : ''}${part.href}`, label: part.text })
    : part.strong ? `<strong>${escapeHtml(part.text)}</strong>` : escapeHtml(part.text)).join('');

const renderGuideTable = (english, columns, rows, { renderHeader = escapeHtml, renderCell = value => value, scope = true, styled = false } = {}) => {
  const attrs = guideTableAttributes(english, columns);
  const htmlAttrs = values => Object.entries(values).map(([key, value]) => ` ${key}="${escapeHtml(value)}"`).join('');
  const tr = `<tr${htmlAttrs(attrs.row)}>`;
  const th = `<th${htmlAttrs(attrs.heading)}${scope ? ' scope="col"' : ''}${styled ? ' class="border-b border-white/10 px-4 py-3"' : ''}>`;
  const tableClass = styled ? ' class="w-full border-collapse text-left text-sm leading-6"' : '';
  const cellClass = styled ? ' class="border-b border-white/10 px-4 py-3 align-top"' : '';
  const head = columns.map(column => `${th}${renderHeader(column)}</th>`).join('');
  const body = rows.map(row => {
    const cells = row.map((cell, index) => `<td${htmlAttrs(attrs.cell(index, cell))}${cellClass}>${renderCell(cell)}</td>`).join('');
    return `${tr}${cells}</tr>`;
  }).join('');
  return `<div style="overflow-x:auto"><table${htmlAttrs(attrs.table)}${tableClass}><thead>${tr}${head}</tr></thead><tbody>${body}</tbody></table></div>`;
};

const renderGuideBlocks = (blocks, headingIds = {}, english = false) => {
  const inline = (segments) => segments.map((segment) => {
    let text = segment.href ? renderLink({ href: segment.href, label: segment.text }) : escapeHtml(segment.text);
    if (segment.code) text = `<code>${text}</code>`;
    if (segment.strong) text = `<strong>${text}</strong>`;
    if (segment.em) text = `<em>${text}</em>`;
    return text;
  }).join('');
  return withoutArticleSocialFooter(blocks).map((block) => {
    if (block.type === 'quote') return `<blockquote>${inline(block.content)}</blockquote>`;
    if (block.type === 'code') return `<div data-article-code><p><strong>${escapeHtml(block.label)}</strong></p><pre class="whitespace-pre-wrap break-words rounded-lg border border-white/10 p-4 text-sm [overflow-wrap:anywhere]"><code>${escapeHtml(block.text)}</code></pre></div>`;
    if (block.type === 'attachment') return `<p data-article-attachment><a href="${escapeHtml(block.href)}" download>${escapeHtml(block.label)} (.md)</a></p>`;
    if (block.type === 'video') {
      const { video, poster } = block;
      const thumbnail = poster ? `<a href="${escapeHtml(video.url)}" rel="noopener noreferrer"><img src="${escapeHtml(poster.src)}" alt="${escapeHtml(poster.alt)}" width="${poster.width}" height="${poster.height}" loading="lazy" /></a>` : '';
      return `<figure data-article-video>${thumbnail}<figcaption>${renderLink({ href: video.url, label: video.caption })}</figcaption></figure>`;
    }
    if (block.type === 'serviceCta') return `<p>${renderLink({ href: block.href, label: block.text })}</p>`;
    if (block.type === 'quickPick') return `<div data-quick-pick>${block.cards.map(card => `<section><h3>${escapeHtml(card.title)}</h3><p>${inline(card.content)}</p></section>`).join('')}</div>`;
    if (block.type === 'table') return renderGuideTable(english, block.headers, block.rows, { renderHeader: inline, renderCell: inline, styled: true });
    if (block.type === 'heading') {
      const tag = block.level === 3 ? 'h3' : 'h2';
      const id = headingIds[block.text];
      return `<${tag}${id ? ` id="${escapeHtml(id)}"` : ''}>${block.href ? renderLink({ href: block.href, label: block.text }) : escapeHtml(block.text)}</${tag}>`;
    }
    if (block.type === 'list') {
      const tag = block.ordered ? 'ol' : 'ul';
      return `<${tag}${block.ordered && block.start ? ` start="${block.start}"` : ''}>${block.items.map(item => `<li>${inline(item)}</li>`).join('')}</${tag}>`;
    }
    if (block.type === 'callout') return `<aside${block.warning ? ' data-warning="true" class="border-l-2 border-orange-400 bg-orange-400/[0.08] px-5 py-4"' : ''}><p>${escapeHtml(block.text)}</p>${block.items ? `<ul>${block.items.map(item => `<li>${inline(item)}</li>`).join('')}</ul>` : ''}${block.footer ? `<p>${escapeHtml(block.footer)}</p>` : ''}</aside>`;
    if (block.type === 'image') return `<figure${block.maxWidth ? ` style="max-width:${block.maxWidth}px;margin-left:auto;margin-right:auto"` : ''}><a href="${escapeHtml(block.src)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt)}"${block.width ? ` width="${block.width}" height="${block.height}"` : ''}${block.maxWidth ? ' style="display:block;width:100%;height:auto"' : ''} loading="lazy" /></a>${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ''}</figure>`;
    return `<p>${inline(block.content)}</p>`;
  }).join('\n');
};

const renderChecklist = (checklist) => `<section id="start" data-article-checklist><h2>${escapeHtml(checklist.heading || 'Коротко: что делать')}</h2>
    ${renderGuideBlocks([{ type: 'list', ordered: true, items: checklist.items }])}
    <div data-checklist-sources>${checklist.sources.length ? `<h3>${escapeHtml(checklist.sourcesHeading || 'Где брать:')}</h3>${checklist.sources.map(source => `<p>${source.label ? `${escapeHtml(source.label)}: ` : ''}${source.links.map(link => renderLink({ href: link.href, label: link.text })).join(escapeHtml(source.separator ?? ' · '))}</p>`).join('')}` : ''}
    ${checklist.note.length ? `<p><small>${checklist.note.map(part => part.strong ? `<strong>${escapeHtml(part.text)}</strong>` : escapeHtml(part.text)).join('')}</small></p>` : ''}<p>${renderLink(checklist.action)}${checklist.secondaryAction ? ` ${renderLink(checklist.secondaryAction)}` : ''}</p></div></section>`;

const renderMobileIpGuideBody = ({ blocks, checklist, provider, cta }) => blocks.map(block => {
  if (block.type === 'checklist') return renderChecklist(checklist);
  if (block.type === 'quote') return `<blockquote${block.warning ? ' data-warning="true"' : ''}><p>${escapeHtml(block.text)}</p></blockquote>`;
  if (block.type === 'info' || block.type === 'step') return `<section><h3>${escapeHtml(block.heading)}</h3><p>${escapeHtml(block.text)}</p></section>`;
  if (block.type === 'links') return `<p>${block.links.map(renderLink).join(' · ')}</p>`;
  if (block.type === 'mobile-cta') return `<p>${renderLink({ href: provider.url, label: cta })} <code>${escapeHtml(provider.promoCode)}</code> ${escapeHtml(provider.promoDiscount)}</p>`;
  return renderGuideBlocks([block], block.type === 'heading' ? { [block.text]: block.id } : {});
}).join('\n');

const renderProxyGuideBody = (english, language) => {
  const { blocks, proxyProviders, proxyTypes, proxyChecklist, en } = getProxyGuide(OFFERS, english, language);
  const columns = english ? en.columns : ['Сервис', 'Типы', 'Когда смотреть'];
  return blocks.map(block => {
    if (english && block.type === 'heading' && Object.hasOwn(en.labels, block.id) && block.id !== 'phone') {
      return `<p>${escapeHtml(en.labels[block.id])}</p>${renderGuideBlocks([block], { [block.text]: block.id })}`;
    }
    if (english && block.id === 'korotko') return `<p>${escapeHtml(en.labels.short)}</p>${renderGuideBlocks([block], { [block.text]: block.id })}`;
    const linkedName = provider => renderLink({ href: provider.url, label: provider.name });
    if (block.type === 'provider-table') return renderGuideTable(english, columns, proxyProviders.map(provider => [
      linkedName(provider), escapeHtml(provider.types), escapeHtml(provider.choice),
    ]), { scope: false });
    if (block.type === 'providers') return proxyProviders.map((provider, i) => `<section>${english ? `<p>${i + 1} of ${proxyProviders.length}</p>` : ''}<h3>${escapeHtml(provider.name)}</h3><p>${escapeHtml(provider.choice)}</p><p>${escapeHtml(provider.note)}</p><p>${escapeHtml(provider.types)}</p>${provider.promoCode ? `<p>${english ? '' : 'Промокод: '}<code>${escapeHtml(provider.promoCode)}</code>${provider.promoDiscount ? ` ${escapeHtml(provider.promoDiscount)}` : ''}</p>` : ''}<p>${renderLink({ href: provider.url, label: english ? 'Visit' : 'Перейти' })}</p></section>`).join('');
    if (block.type === 'proxy-types') return proxyTypes.map((type, i) => `<section>${english ? `<span>${i+1}</span>` : ''}<h3>${escapeHtml(type.name)}</h3><p>${escapeHtml(type.price)}</p><p>${type.href ? `${escapeHtml(type.text.split(type.linkText)[0])}${renderLink({ href: type.href, label: type.linkText })}${escapeHtml(type.text.split(type.linkText)[1])}` : escapeHtml(type.text)}</p>${type.guide ? `<p>${renderLink(type.guide)}</p>` : ''}</section>`).join('');
    if (block.type === 'checklist') return renderChecklist(proxyChecklist);
    return renderGuideBlocks([block], block.type === 'heading' ? { [block.text]: block.id } : {});
  }).join('\n');
};

const renderArticleSocialFooter = (compact = false, english = false) => {
  const { heading, navigation, links: articleSocialLinks, banner: articleSocialBanner } = articleFooterCopy(english);
  const banner = `<a data-article-footer-banner href="${escapeHtml(articleSocialBanner.href)}" target="_blank" rel="noopener noreferrer" class="mt-6 block overflow-hidden rounded-2xl border border-white/10"><img src="${escapeHtml(articleSocialBanner.src)}" alt="${escapeHtml(articleSocialBanner.alt)}" width="${articleSocialBanner.width}" height="${articleSocialBanner.height}" loading="lazy" class="block h-auto w-full" /></a>`;
  const buttons = articleSocialLinks.map(link => `<a href="${escapeHtml(link.href)}"${getExternalLinkRel(link.href) ? ` target="_blank" rel="${getExternalLinkRel(link.href)}"` : ''} class="flex h-12 min-w-0 items-center justify-center whitespace-nowrap rounded-xl border border-white/10 px-3 text-center text-sm font-bold leading-6">${escapeHtml(link.label)}</a>`).join('');
  return `<footer data-article-social-footer data-article-footer-variant="${compact ? 'compact' : 'default'}" class="mt-10 border-t border-white/10 pt-7"><p><strong>${heading}</strong></p><nav aria-label="${navigation}" class="mt-4 grid auto-rows-fr grid-cols-1 items-stretch gap-3 md:grid-cols-3">${buttons}</nav>${banner}</footer>`;
};

const renderMobileProxyBody = english => {
  const {providers: mobileProxyProviders, copy: mobileProxyCopy, checklist: mobileProxyChecklist, labels} = getMobileProxyComparison(OFFERS, english);
  const table = (columns, rows) => renderGuideTable(english, columns, rows);
  const list = (items, ordered = false) => renderGuideBlocks([{ type: 'list', ordered, items: items.map(text => [{ text }]) }]);
  const providerRows = mobileProxyProviders.map(provider => [
    renderLink({ href: provider.url, label: provider.name }),
    ...[provider.locations, provider.rotation, provider.billing, provider.entryPrice].map(escapeHtml),
  ]);
  return `
    <section id="korotko"><p>${labels.short}</p><h2>${escapeHtml(mobileProxyCopy.shortHeading)}</h2><p>${escapeHtml(mobileProxyCopy.short)}</p><aside><p>${escapeHtml(mobileProxyCopy.shortNote)}</p></aside></section>
    <section id="comparison"><p>${labels.prices}</p><h2>${labels.table}</h2><p>${escapeHtml(mobileProxyCopy.comparison)}</p>
      ${table(mobileProxyCopy.providerColumns, providerRows)}<p><small>${escapeHtml(mobileProxyCopy.comparisonNote)}</small></p></section>
    <section><h2>${labels.method}</h2><p>${escapeHtml(mobileProxyCopy.methodology)}</p></section>
    <section id="providers"><p>${labels.pick}</p><h2>${labels.choose}</h2>
      ${mobileProxyProviders.map((provider, index) => `<section><p>${index + 1} ${labels.of} ${mobileProxyProviders.length}</p><h3>${escapeHtml(provider.name)}</h3>
        <p>${escapeHtml(provider.label)}</p><p>${escapeHtml(provider.experience)}</p><p>${escapeHtml(provider.summary)}</p>
        <h4>${labels.strengths}</h4>${list(provider.strengths)}<h4>${labels.limitations}</h4>${list(provider.limitations)}
        <p><code>${escapeHtml(provider.promoCode)}</code> ${escapeHtml(provider.promoDiscount)}</p><p>${renderLink({ href: provider.url, label: english ? 'Go to '+provider.name : labels.go })}</p></section>`).join('')}
      ${renderGuideBlocks(mobileProxyCopy.screenshots.map(screenshot => ({ type: 'image', ...screenshot })))}
      <p>${labels.review} ${renderLink(mobileProxyCopy.providerLink)}.</p></section>
    <section id="economy"><p>${labels.cost}</p><h2>${labels.when}</h2>${renderGuideBlocks([{ type: 'paragraph', content: mobileProxyCopy.economy }])}
      <h3>${labels.mobile}</h3>${list(mobileProxyCopy.mobileReasons)}
      <h3>${labels.ipv4}</h3>${list(mobileProxyCopy.ipv4Reasons)}</section>
    <section id="geo"><h2>${labels.country}</h2><p>${escapeHtml(mobileProxyCopy.geo)}</p></section>
    <section><h2>${labels.types}</h2>${table(mobileProxyCopy.typeColumns, mobileProxyCopy.typeRows.map(row => row.map(escapeHtml)))}</section>
    <section id="choice"><p>${labels.before}</p><h2>${labels.checks}</h2><ol>${mobileProxyCopy.tariffChecks.map(([title, text]) => `<li><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></li>`).join('')}</ol></section>
    <section id="setup"><p>${labels.after}</p><h2>${labels.steps}</h2>${list(mobileProxyCopy.setupSteps, true)}
      <aside><p>${escapeHtml(mobileProxyCopy.setupWarning)}</p></aside>
      <p>${labels.airplane} ${renderLink(mobileProxyCopy.airplaneLink)}.</p></section>
    ${renderChecklist(mobileProxyChecklist)}`;
};

const renderAntidetectSetupBody = article => {
  const { copy, additions, labels, checklist } = article;
  const paragraph = parts => renderGuideBlocks([{ type: 'paragraph', content: parts }]);
  const list = (items, ordered = false) => renderGuideBlocks([{ type: 'list', ordered, items: items.map(item => typeof item === 'string' ? [{ text: item }] : item) }]);
  const note = text => `<aside><p>${escapeHtml(text)}</p></aside>`;
  return `
    <section id="how-it-works"><p>${escapeHtml(labels.basics)}</p><h2>${escapeHtml(labels.foundation)}</h2>
      ${paragraph(copy.foundation)}${copy.roles.map(role => `<div><h3>${escapeHtml(role.title)}</h3><p>${escapeHtml(role.text)}</p></div>`).join('')}${note(copy.mainRule)}</section>
    <section id="where-proxy"><h2>${escapeHtml(labels.proxy)}</h2>${paragraph(additions.proxy)}${paragraph(additions.airplane)}${paragraph([additions.proxyMore])}</section>
    <section id="common-settings"><h2>${escapeHtml(labels.settings)}</h2><dl>${copy.settings.map(row => `<dt>${escapeHtml(row.name)}</dt><dd>${escapeHtml(row.value)}</dd>`).join('')}</dl></section>
    <section id="free-antidetect"><h2>${escapeHtml(labels.free)}</h2>${paragraph(additions.free)}${paragraph(additions.freeMore)}${additions.freeAction ? `<p>${renderLink(additions.freeAction)}</p>` : ''}</section>
    ${article.sections.map((browser, index) => {
      const screenshots = index === 2 ? [copy.screenshots[4]] : copy.screenshots.slice(index * 2, index * 2 + 2);
      return `<section id="${browser.id}"><h2>${escapeHtml(browser.heading)}</h2><p>${escapeHtml(copy.browserIntros[index])}</p>${list(browser.steps, true)}
        ${renderGuideBlocks(screenshots.map(image => ({ type: 'image', ...image })))}
        <p>${renderLink(browser.links[0])}</p>${index === 2 ? `<p>${renderLink({ href: antidetectVideoUrl, label: labels.video })}</p>` : ''}</section>`;
    }).join('')}
    <section id="connect-proxy"><h2>${escapeHtml(labels.connect)}</h2><p>${escapeHtml(additions.connection)}</p></section>
    <section id="check"><p>${escapeHtml(labels.final)}</p><h2>${escapeHtml(labels.check)}</h2>
      ${copy.checkers.map(checker => `<div><h3>${renderLink({ href: checker.href, label: checker.title })}</h3><p>${escapeHtml(checker.text)}</p></div>`).join('')}
      ${list(copy.checks)}${note(copy.warning)}</section>
    <section id="mistakes"><p>${escapeHtml(labels.dont)}</p><h2>${escapeHtml(labels.mistakes)}</h2>${list(copy.mistakes)}${note(copy.closing)}
      <p>${renderLink({ href: antidetectVideoUrl, label: labels.fullVideo })}</p></section>
    ${renderChecklist(checklist)}`;
};

const renderArticleBody = (article, route, english) => {
  if (route === '/proxy-vpn/luchshie-mobilnye-proksi') return renderMobileProxyBody(english);
  if (route === '/guides/kak-nastroit-antidetect-brauzer') return renderAntidetectSetupBody(article);
  const link = renderLink;
  const list = (items, tag = 'ul') => `<${tag}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</${tag}>`;
  return `${article.before ? `<section id="before"><h2>Важные моменты перед началом</h2>${list(article.before)}</section>` : ''}
    ${article.sections.map((part) => `<section id="${escapeHtml(part.id)}"><h2>${escapeHtml(part.heading)}</h2>${list(part.steps, 'ol')}${part.links.map(link).join(' ')}</section>`).join('')}
    ${article.result ? `<section id="result"><h2>Проверяем результат</h2><p>${escapeHtml(article.result)}</p></section>` : ''}
    ${(article.links || []).map((item) => `<p>${link(item)}</p>`).join('')}`;
};

const getOfferDescription = (offer, language) => {
  const own = offer.description?.[language.code];
  if (['Stores', 'Antidetect', 'Cards', 'Crypto', 'Guides'].includes(offer.category) && offer.editorial && own) return own;
  return OFFER_DESCRIPTION_TRANSLATIONS[offer.id]?.[language.code] || own || localizedServiceValue(offer.description, language.code);
};

const renderServiceContent = (offer, language, metaDescription, introduction) => {
  const ru = language.code === 'ru';
  const value = data => localizedServiceValue(data, language.code);
  const heading = text => `<h2>${escapeHtml(text)}</h2>`;
  const facts = getServiceFacts(offer, language.code);
  const vpn = offer.subCategory === 'VPN' ? vpnTerms[offer.slug] : undefined;
  if (vpn) facts.push({ label: ru ? 'Бесплатно' : 'Free trial', value: value(vpn.free) }, { label: ru ? 'Цена' : 'Price', value: value(vpn.price) });
  const introductionParagraphs = splitServiceParagraphs(introduction);
  const paragraphs = getServiceParagraphs(offer, language.code, metaDescription).filter(text => !getPartnerIntroduction(offer, language.code) || !introductionParagraphs.includes(text));
  const groups = getServiceTextGroups(offer, language.code);
  const alternatives = getServiceAlternatives(offer, catalogFor(language));
  const guide = getServiceGuide(offer);
  const localizedLinks = getLocalizedEditorialLinks(offer, language.code);
  const richText = text => renderServiceRichText(text, offer, language);
  return `<div data-service-content="${escapeHtml(offer.id)}">
    ${offer.category === 'AI' ? splitServiceParagraphs(value(offer.description)).map(text => `<p>${richText(text)}</p>`).join('') : ''}
    ${paragraphs.map(text => `<p>${richText(text)}</p>`).join('')}
    ${offer.editorial?.video ? `<p>${renderLink({ href: offer.editorial.video.url, label: value(offer.editorial.video.caption) })}</p>` : ''}
    ${facts.length ? `<section data-service-facts>${heading(ru ? 'Условия и характеристики' : 'Terms and features')}<dl>${facts.map(fact => `<dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd>`).join('')}</dl></section>` : ''}
    ${offer.promoCode ? `<section data-service-promo>${heading(ru ? 'Промокод и скидка' : 'Promo code and discount')}<p><code>${escapeHtml(offer.promoCode)}</code>${offer.promoDiscount ? ` ${escapeHtml(value(offer.promoDiscount))}` : ''}</p></section>` : ''}
    ${getServiceEditorialSections(offer, language.code).map(section => {
      const list = section.ordered ? 'ol' : 'ul';
      return `<section data-editorial-section="${section.key}">${heading(section.heading)}${section.intro ? `<p>${richText(section.intro)}</p>` : ''}<${list}>${section.items.map(text => `<li>${richText(text)}</li>`).join('')}</${list}>${section.outro ? `<p>${richText(section.outro)}</p>` : ''}</section>`;
    }).join('')}
    ${groups.map(group => `<section data-service-group="${group.key}">${heading(group.heading)}<ul>${group.items.map(text => `<li>${richText(text)}</li>`).join('')}</ul></section>`).join('')}
    ${!localizedLinks && offer.editorial?.setupGuide ? `<p data-setup-guide>${renderLink({ href: `${language.prefix}${offer.editorial.setupGuide.href}`, label: value(offer.editorial.setupGuide.label) })}</p>` : ''}
    ${getServiceContextualGuideLinks(offer, language.code).map(item => `<p>${renderLink({ href: `${language.prefix}${item.href}`, label: value(item.label) })}</p>`).join('')}
    ${offer.details?.targetAudience && !isServiceMetaDescription(value(offer.details.targetAudience), metaDescription) ? `<section>${heading(ru ? 'Для кого' : 'Who it is for')}<p>${escapeHtml(value(offer.details.targetAudience))}</p></section>` : ''}
    ${value(offer.editorial?.verdict) && !isServiceMetaDescription(value(offer.editorial.verdict), metaDescription) ? `<section>${heading(ru ? 'Если коротко' : localizedLinks ? 'Verdict' : 'In short')}${splitServiceParagraphs(value(offer.editorial.verdict)).map(text => `<p>${richText(text)}</p>`).join('')}</section>` : ''}
    ${getServiceEditorialLinks(offer, language.code).map(item => `<p>${renderLink({ href: `${localizedLinks ? '/en' : language.prefix}${item.href}`, label: value(item.label) })}</p>`).join('')}
    <p data-service-cta>${renderLink({ href: offer.url, label: offer.id === 'p11' ? (ru ? 'Перейти в ProxyJam' : 'Visit ProxyJam') : (ru ? 'Перейти на сайт сервиса' : 'Visit the service') })}</p>
    ${offer.webUrl ? `<p>${renderLink({ href: offer.webUrl, label: value(offer.webLabel) || (ru ? 'Сайт сервиса' : 'Service website') })}</p>` : ''}
    ${alternatives.length ? `<section data-service-alternatives>${heading(ru ? 'Альтернативы' : 'Alternatives')}<ul>${alternatives.map(item => `<li>${renderLink({ href: `${language.prefix}${serviceCategoryRoutes[item.category]}/${item.slug}`, label: item.name })}<p>${escapeHtml(getOfferDescription(item, language))}</p></li>`).join('')}</ul>
      ${localizedLinks?.some(item => item.href === guide.href) ? '' : `<p>${renderLink({ href: `${language.prefix}${guide.href}`, label: value(guide.label) })}</p>`}
    </section>` : ''}
  </div>`;
};

const renderSectionOffers = (section, language) => {
  const category = section.category || Object.keys(serviceCategoryRoutes).find(key => serviceCategoryRoutes[key] === section.route);
  if (!category || category === 'Guides') return '';
  const qr = section.subFilter === 'USDTQR';
  const offers = qr ? getQrOffers(OFFERS) : catalogFor(language).filter(offer => offer.category === category && (category === 'AI'
    ? matchesCatalogFilter(offer, section.subFilter)
    : (!section.subFilter || section.subFilter === 'None' || offer.subCategory === section.subFilter || offer.subCategories?.includes(section.subFilter))));
  const orderedOffers = category === 'Antidetect' && (!section.subFilter || section.subFilter === 'None') ? orderAntidetectAllOffers(offers)
    : section.route === '/proxy-vpn' ? offers.sort(compareProxyOffers) : offers;
  return orderedOffers.map(offer => {
    const route = offer.slug ? `${language.prefix}${serviceCategoryRoutes[offer.category]}/${offer.slug}` : undefined;
    const qrDetails = qr && getQrTileDetails(offer);
    const facts = qr ? Object.entries(qrCardLabels).map(([key, label]) => ({
      label: getLanguage(label, language), value: getLanguage(qrDetails[key], language),
    })) : getServiceSummaryFacts(offer, language.code, { vpnPrice: offer.subCategory === 'VPN' ? localizedServiceValue(vpnTerms[offer.slug]?.price, language.code) : undefined });
    const cardStats = !qr && offer.cardStats ? getServiceFacts(offer, language.code).filter(fact => ['commission', 'qrPayments'].includes(fact.key)) : [];
    const description = qr && offer.id === 'zarub' ? getLanguage(zarubQrDescription, language) : getOfferDescription(offer, language);
    return `<section data-service-summary="${escapeHtml(offer.id)}"><h2>${route ? renderLink({ href: route, label: language.code === 'en' && section.route === '/proxy-vpn' ? vpnNameOverride(offer.id, 'en') ?? offer.name : offer.name }) : escapeHtml(offer.name)}</h2>
      ${category !== 'AI' ? `<p>${escapeHtml(description)}</p>` : ''}
      ${facts.length ? `<p data-summary-facts>${facts.map(fact => `<span>${escapeHtml(fact.label)}: ${escapeHtml(fact.value)}</span>`).join(' · ')}</p>` : ''}
      ${cardStats.length ? `<dl data-summary-card-stats>${cardStats.map(fact => `<dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd>`).join('')}</dl>` : ''}
      ${!qr && offer.promoCode ? `<p>${language.code === 'ru' ? 'Промокод' : 'Promo code'}: <code>${escapeHtml(offer.promoCode)}</code>${offer.promoDiscount ? ` ${escapeHtml(localizedServiceValue(offer.promoDiscount, language.code))}` : ''}</p>` : ''}
      ${route ? `<p>${renderLink({ href: route, label: language.code === 'ru' ? 'Подробнее о сервисе' : 'More about the service' })}</p>` : ''}
    </section>`;
  }).join('\n');
};

const renderHomeStatic = language => {
  const code = language.code;
  const text = value => value[code];
  const link = (href, label) => renderLink({ href: homeLink(href, code), label });
  const youtube = code === 'ru' ? 'https://www.youtube.com/@hopscup' : 'https://www.youtube.com/@Hopscup_eng';
  const offers = catalogFor(language);
  const selection = homeFor(language);
  const stats = homeStats(offers, selection.guideCount);
  const categories = Object.keys(serviceCategoryRoutes).filter(id => id !== 'Guides' && isCatalogCategoryVisible(id, code)).length;
  const statistics = code === 'en' ? [stats.services, stats.guides, categories] : [stats.services, stats.rub, stats.guides, categories];
  const heroTasks = homeHeroCopy.tasks.filter(task => offers.some(offer => offer.id === task.offerId));
  return `<article class="seo-fallback" data-home-hub aria-label="${escapeHtml(text(homeSeo.title))}">
    <nav data-language-switcher aria-label="Language"><a href="/" lang="ru">RU</a> <a href="/en" lang="en">EN</a></nav>
    <header class="fallback-hero"><p>${escapeHtml(text(homeHeroCopy.eyebrow))}</p>
      <h1>${escapeHtml(homeHeroCopy.wordmark)} <span>${escapeHtml(text(homeHeroCopy.subtitle))}</span></h1><p>${escapeHtml(text(homeHeroCopy.lead))}</p>
      <p>${renderLink({href:'#home-tasks',label:text(homeHeroCopy.choose)})} ${renderLink({href:youtube,label:text(homeHeroCopy.youtube)})}</p>
      <section data-home-hero-preview><h2>${escapeHtml(text(homeHeroCopy.previewTitle))}</h2><p>${heroTasks.length} ${escapeHtml(text(homeHeroCopy.taskLabel))}</p><ul>
        ${heroTasks.map(task=>{
          const offer=offers.find(item=>item.id===task.offerId);
          return `<li>${link(`${serviceCategoryRoutes[offer.category]}/${offer.slug}`,text(task.title))} <span>${escapeHtml(offer.name)}</span>${offer.promoDiscount?` <em>${escapeHtml(localizedServiceValue(offer.promoDiscount,code))}</em>`:''}</li>`;
        }).join('')}
      </ul><p>${escapeHtml(text(homeHeroCopy.promo))} <code>hopscup</code> ${escapeHtml(text(homeHeroCopy.discount))}</p></section>
    </header>
    <dl>${statistics.map((value,index)=>`<dt>${escapeHtml(text(homeHeroCopy.statsLabels)[index])}</dt><dd>${value}</dd>`).join('')}</dl>
    <section id="home-tasks"><h2>${escapeHtml(text(homeCopy.tasksTitle))}</h2><p>${escapeHtml(text(homeCopy.tasksSubtitle))}</p>
      ${getHomeTasks(code).map(task=>`<section data-home-task="${task.id}"><h3>${escapeHtml(text(task.title))}</h3><p>${escapeHtml(text(task.text))}</p>${task.links.map(item=>`<p>${link(item.href,text(item.label))}</p>`).join('')}</section>`).join('')}
    </section>
    <section data-home-featured><h2>${escapeHtml(text(homeCopy.featuredTitle))}</h2><p>${escapeHtml(text(homeCopy.featuredSubtitle))}</p>
      ${selection.featured.map(offer=>{
        const facts=getCatalogServiceFacts(offer,code),vpn=offer.subCategory==='VPN' ? vpnTerms[offer.slug] : undefined;
        if(vpn)facts.unshift({label:code==='ru'?'Бесплатно':'Free trial',value:localizedServiceValue(vpn.free,code)},{label:code==='ru'?'Цена':'Price',value:localizedServiceValue(vpn.price,code)});
        return `<section data-service-summary="${offer.id}"><h3>${escapeHtml(offer.name)}</h3><dl>${facts.map(fact=>`<dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd>`).join('')}</dl>
          ${offer.promoCode?`<p>${code==='ru'?'Промокод':'Promo code'}: <code>${escapeHtml(offer.promoCode)}</code> ${escapeHtml(localizedServiceValue(offer.promoDiscount,code)||'')}</p>`:''}
          <p>${link(`${serviceCategoryRoutes[offer.category]}/${offer.slug}`,code==='ru'?'Подробнее':'Details')}</p></section>`;
      }).join('')}
    </section>
    <section data-home-guides><h2>${escapeHtml(text(homeCopy.guidesTitle))}</h2>${selection.guides.map(guide=>{
      const adapted=code==='en'?homeGuideEnglish[guide.id]:undefined;
      const cover=code==='en' && guide.englishCover || guide.cover;
      const meta=guideCardMeta[guide.id]||{topic:'accounts',minutes:6};
      return `<section><p>${escapeHtml(guideTopicLabels[meta.topic][code])}</p><h3>${renderLink({href:homeGuideLink(guide, code),label:adapted?.title||getLanguage(guide.title,language)})}</h3>${cover?`<img src="${escapeHtml(cover.previewSrc||cover.src)}" alt="${escapeHtml(cover.alt)}" width="${cover.width}" height="${cover.height}" loading="lazy" />`:''}<p>${escapeHtml(adapted?.description||getLanguage(guide.description,language))}</p><p>${meta.minutes} ${code==='ru'?'мин чтения':'min read'}</p></section>`;
    }).join('')}<p>${link('/guides',text(homeCopy.allGuides))}</p></section>
    <section><h2>${escapeHtml(text(homeCopy.selectionTitle))}</h2><p>${escapeHtml(text(homeCopy.selectionText))}</p><ul>${text(homeCopy.selectionPoints).map(point=>`<li>${escapeHtml(point)}</li>`).join('')}</ul></section>
    <nav aria-label="${escapeHtml(fallbackLabels[code].nav)}">${internalLinks(language)}</nav>
  </article>`;
};

const renderStaticContent = (section, language, pageLanguage = language) => {
  if (section.id === 'home' && ['ru','en'].includes(language.code)) return renderHomeStatic(language);
  const offer = localizeOffer(offersByRoute.get(section.route), language.code);
  const amlResults = language.code !== 'ru' && section.resultPoints;
  const article = section.comparison || section.setupGuide || articleFallbackByRoute[section.route];
  const vpn = section.route.startsWith('/proxy-vpn/') ? vpnTerms[section.route.slice('/proxy-vpn/'.length)] : undefined;
  const title = article?.title || getLanguage(section.heading, language);
  const intro = getLanguage(section.intro, language);
  const heroTitle = getHeadPageLabel(title, section.heroHeading && getLanguage(section.heroHeading, language));
  const heroIntro = offer ? getPartnerIntroduction(offer, language.code) || getOfferDescription(offer, language) : article?.intro || (section.heroIntro ? getLanguage(section.heroIntro, language) : intro);
  const points = getLanguage(section.points, language);
  const items = collectionItems(section, language);
  const labels = fallbackLabels[language.code] || fallbackLabels.en;
  const pointsHeading = section.pointsHeading ? getLanguage(section.pointsHeading, language) : labels.includes;
  const itemsHeading = section.itemsHeading ? getLanguage(section.itemsHeading, language) : labels.services;
  const renderItem = (item) => {
    const serviceRoute = section.serviceLinks?.[item];
    if (!serviceRoute) return escapeHtml(item);
    return `<a href="${language.prefix}${serviceRoute}">${escapeHtml(item)}</a>`;
  };
  const guideItems = section.id === 'guides'
    ? indexableGuideCatalog.filter(guide => isCatalogOfferVisible(guide, language.code) && isGuideVisible(guide, language.code)).map((guide) => `<li>${renderLink({ href: `${language.prefix}${guide.route}`, label: getLanguage(guide.title, language) })}<p>${escapeHtml(getLanguage(guide.description, language))}</p></li>`).join('\n            ')
    : undefined;
  const sectionOffers = section.type !== 'service' && section.type !== 'article' ? renderSectionOffers(section, language) : '';

  return `
      <article class="seo-fallback"${article ? ` data-static-article="${escapeHtml(section.id)}"` : ''} aria-label="${escapeHtml(title)}">
        <nav data-language-switcher aria-label="Language"><a href="${getLanguageSwitchPath(localizedPath(section, pageLanguage), 'ru')}" lang="ru">RU</a> <a href="${getLanguageSwitchPath(localizedPath(section, pageLanguage), 'en')}" lang="en">EN</a></nav>
        ${section.id === 'guide-mobile-ip' ? `<nav aria-label="${escapeHtml(labels.nav)}">${internalLinks(language, pageLanguage.code)}</nav>` : ''}
        ${article ? `<div class="fallback-topbar"><div><a href="${(section.comparison || section.setupGuide) && language.code === 'en' ? '/en' : '/'}"><img src="/logo.webp" alt="Hopscup" width="40" height="40" /></a><a href="${escapeHtml(article.returnHref)}">${escapeHtml(article.returnLabel)}</a></div></div>` : ''}
        <header class="fallback-hero">
          ${article ? `<p class="fallback-badge">${escapeHtml(article.badge)}</p>` : ''}
          <h1>${escapeHtml(heroTitle)}</h1>
          ${section.articleIntroSegments ? renderGuideBlocks([{ type: 'paragraph', content: section.articleIntroSegments }]) : section.id === 'ai' || offer?.category === 'AI' ? '' : (offer ? splitServiceParagraphs(heroIntro) : [heroIntro]).map(text => `<p>${offer && !article && (offer.editorial?.inlineStrong || (language.code !== 'ru' && offer.editorial?.inlineLinks)) ? renderServiceRichText(text, offer, language) : escapeHtml(text)}</p>`).join('')}
          ${(section.articleIntroParagraphs || []).map(paragraph => typeof paragraph === 'string' ? `<p>${escapeHtml(paragraph)}</p>` : renderGuideBlocks([{ type: 'paragraph', content: paragraph }])).join('')}
          ${section.articleIntroCallout ? renderGuideBlocks([{ type: 'callout', level: 2, ...section.articleIntroCallout }]) : ''}
          ${section.articleVideo ? `<p>${renderLink({ href: section.articleVideo.url, label: section.articleVideo.caption })}</p>` : ''}
          ${section.articleVideoPoster ? `<figure><a href="${escapeHtml(section.articleVideo.url)}" rel="noopener noreferrer"><img src="${section.articleVideoPoster.src}" alt="${escapeHtml(section.articleVideoPoster.alt)}" width="${section.articleVideoPoster.width}" height="${section.articleVideoPoster.height}" /></a></figure>` : ''}
          ${section.guideLink ? `<p>${renderLink({ href: `${language.prefix}${section.guideLink.href}`, label: getLanguage(section.guideLink.label, language) })}</p>` : ''}
          ${getSectionContextualGuideLinks(section.route, undefined, language.code).map(item => `<p>${renderLink({ href: `${language.prefix}${item.href}`, label: getLanguage(item.label, language) })}</p>`).join('')}
          ${section.id === 'guide-best-proxies' && language.code === 'en' ? '<p>IPv4 ISP Residential Mobile</p>' : ''}${section.cover ? `<a href="${escapeHtml(section.cover.src)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(section.cover.src)}" alt="${escapeHtml(section.cover.alt)}" width="${section.cover.width}" height="${section.cover.height}" /></a>` : ''}
          ${article?.updated ? `<p class="fallback-updated">${escapeHtml(article.updated)}</p>` : ''}
        </header>
        ${section.id === 'ai-less-restricted' ? `<section data-ai-less-restricted-disclaimer>${getLanguage(lessRestrictedDisclaimer, language).map(text => `<p>${escapeHtml(text)}</p>`).join('')}</section>` : ''}
        ${!offer && vpn ? `<section aria-label="${language.code === 'ru' ? 'Цена и бесплатный период' : 'Pricing and free trial'}"><dl><dt>${language.code === 'ru' ? 'Бесплатно' : 'Free trial'}</dt><dd>${escapeHtml(getLanguage(vpn.free, language))}</dd><dt>${language.code === 'ru' ? 'Цена' : 'Price'}</dt><dd>${escapeHtml(getLanguage(vpn.price, language))}</dd></dl></section>` : ''}
        ${!offer && section.cta ? `<p><a href="${escapeHtml(section.cta.href)}" target="_blank" rel="${getExternalLinkRel(section.cta.href) || 'noopener noreferrer'}">${escapeHtml(getLanguage(section.cta.label, language))}</a></p>` : ''}
        ${section.articleToc ? `<nav aria-label="${section.id === 'guide-best-proxies' && language.code === 'en' ? 'Table of contents' : 'Содержание статьи'}"><ul>${section.articleToc.map(({ label, id }) => `<li>${renderLink({ href: `#${id}`, label })}</li>`).join('')}</ul></nav>` : ''}
        ${offer ? renderServiceContent(offer, language, getLanguage(section.description, language), heroIntro) : section.id === 'guide-best-proxies' ? `<div class="fallback-body">${renderProxyGuideBody(language.code === 'en', section.catalogueLanguage || language.code)}</div>` : section.id === 'guide-mobile-ip' ? `<div class="fallback-body">${renderMobileIpGuideBody(getMobileIpGuide(OFFERS, language.code === 'en'))}</div>` : section.articleBlocks ? `<div class="fallback-body">${renderGuideBlocks(section.articleBlocks, section.articleHeadingIds, language.code === 'en')}${section.articleChecklist ? renderChecklist(section.articleChecklist) : ''}</div>` : article ? `<div class="fallback-body">${renderArticleBody(article, section.route, language.code === 'en')}</div>` : `
        ${amlResults ? `
        ${splitServiceParagraphs(intro).map(text => `<p>${escapeHtml(text)}</p>`).join('')}
        <section><h2>How to check</h2><ol>${points.map(text => `<li>${escapeHtml(text)}</li>`).join('')}</ol></section>
        <section><h2>What the result means</h2><ul>${amlResults.map(text => `<li>${escapeHtml(text)}</li>`).join('')}</ul></section>` : section.heroHeading ? `
        <section>
          ${heroTitle !== title ? `<h2>${escapeHtml(title)}</h2>` : ''}
          <p>${escapeHtml(intro)}</p>
        </section>` : ''}
        ${section.id === 'ai' || amlResults ? '' : `<section>
          <h2>${escapeHtml(pointsHeading)}</h2>
          <ul>${points.map((point) => `<li>${escapeHtml(point)}</li>`).join('\n            ')}</ul>
        </section>`}
        ${sectionOffers || (language.code === 'en' && !items.length && !guideItems ? '' : `<section>
          <h2>${escapeHtml(itemsHeading)}</h2>
          <ul>
            ${guideItems ?? items.map((item) => `<li>${renderItem(item)}</li>`).join('\n            ')}
          </ul>
        </section>`)}
          ${section.id === 'ai' ? renderGuideBlocks(getLanguage(aiSection.blocks, language)) : ''}
          ${language.code === 'ru' && section.article ? section.article.map((part) => `<section><h2>${escapeHtml(part.heading)}</h2>${part.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}${(part.links || []).map(renderLink).join(' ')}</section>`).join('') : ''}
        `}
        ${section.id !== 'guide-mobile-ip' ? `<nav aria-label="${escapeHtml(labels.nav)}">
          ${internalLinks(language, pageLanguage.code)}
        </nav>` : ''}
        ${section.type !== 'service' && section.type !== 'article' ? renderLandingLinks(language) : ''}
        ${section.type === 'article' ? renderArticleSocialFooter(['guide-best-proxies', 'guide-mobile-ip', 'guide-otc-kyc'].includes(section.id), language.code === 'en') : ''}
      </article>`;
};

const collectionSchema = (section, language) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  dateModified: siteDateModified,
  name: localizePageTitle(getLanguage(section.title, language), language.code),
  description: getLanguage(section.description, language),
  url: absoluteUrl(section, language),
  inLanguage: language.htmlLang,
  isPartOf: {
    '@type': 'WebSite',
    name: "Hopscup's Tools Hub",
    url: siteUrl,
  },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: (section.id === 'home' && ['ru','en'].includes(language.code)
      ? [...homeFor(language).featured.map(offer=>offer.name),...homeFor(language).guides.map(guide=>language.code==='en'&&homeGuideEnglish[guide.id] ? homeGuideEnglish[guide.id].title : getLanguage(guide.title,language))]
      : language.code === 'en' ? collectionItems(section, language) : section.items).map((name, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
    })),
  },
});

const serviceSchema = (section, language) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  dateModified: section.dateModified || siteDateModified,
  name: localizePageTitle(getLanguage(section.title, language), language.code),
  description: getLanguage(section.description, language),
  url: absoluteUrl(section, language),
  inLanguage: language.htmlLang,
  isPartOf: {
    '@type': 'WebSite',
    name: "Hopscup's Tools Hub",
    url: siteUrl,
  },
  mainEntity: {
    '@type': 'Service',
    name: section.name,
    description: getLanguage(section.description, language),
    url: absoluteUrl(section, language),
    image: `${siteUrl}${section.logo}`,
  },
});

const articleSchema = (section, language) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: localizePageTitle(getLanguage(section.title, section.russianOnly ? languages[0] : language), language.code),
  description: getLanguage(section.description, section.russianOnly ? languages[0] : language),
  url: canonicalUrl(section, language),
  inLanguage: section.russianOnly ? 'ru-RU' : language.htmlLang,
  author: { '@type': 'Person', name: 'Hopscup' },
  ...(section.cover ? { image: `${siteUrl}${section.cover.src}` } : {}),
  ...(section.datePublished ? { datePublished: section.datePublished, dateModified: section.dateModified } : {}),
  publisher: {
    '@type': 'Organization',
    name: 'Hopscup',
    logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png` },
  },
});

const websiteSchema = (language) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: "Hopscup's Tools Hub",
  url: siteUrl,
  inLanguage: language.htmlLang,
});

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Hopscup',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  sameAs: [
    'https://www.youtube.com/@hopscup',
    'https://www.youtube.com/@Hopscup_eng',
    'https://t.me/hopscupcrpt',
  ],
};

const stripSeoFallback = (html) =>
  html.replace(/\s*<article class="seo-fallback"[\s\S]*?<\/article>\s*/g, '');

const replaceHead = (html, section, language) => {
  const routeLanguage = languages.find(item => item.code === section.catalogueLanguage) || language;
  const contentLanguage = section.russianOnly ? languages[0] : language;
  const baseMetadata = { title: getLanguage(section.title, contentLanguage), description: getLanguage(section.description, contentLanguage) };
  const metadata = language.code === 'ru' ? getRuHeadMetadata(section.route, baseMetadata) : baseMetadata;
  const title = escapeHtml(localizePageTitle(metadata.title, language.code));
  const description = escapeHtml(metadata.description);
  const keywords = escapeHtml(getLanguage(section.keywords, contentLanguage));
  const url = canonicalUrl(section, language);
  const pageSchema = section.type === 'article'
    ? articleSchema(section, language)
    : section.type === 'service'
      ? serviceSchema(section, language)
      : collectionSchema(section, language);
  const structuredData = [websiteSchema(contentLanguage), organizationSchema, pageSchema];
  const guideHeading = guidePages.find(page => `/guides/${page.slug}` === section.route)?.heading.ru;
  const breadcrumbHeading = guideHeading || getHeadPageLabel(
    section.comparison?.title || section.setupGuide?.title || articleFallbackByRoute[section.route]?.title || getLanguage(section.heading, contentLanguage),
    section.heroHeading && getLanguage(section.heroHeading, contentLanguage),
  );
  const breadcrumbs = language.code === 'ru' ? getRuBreadcrumbs(section.route, breadcrumbHeading, siteUrl)
    : language.code === 'en' && isIndexablePath(localizedPath(section, routeLanguage))
      && getEnBreadcrumbs(section.route, breadcrumbHeading, siteUrl);
  if (breadcrumbs) structuredData.push(breadcrumbs);

  return html
    .replace(/<link\b[^>]*\sdata-client-catalogue\s[^>]*>/g, tag => {
      const href = tag.match(new RegExp(`data-client-catalogue-${section.catalogueLanguage || language.code}="([^"]+)"`))?.[1];
      if (!href) throw new Error(`Missing client catalogue preload for ${language.code}`);
      return tag.replace(/\bhref="[^"]*"/, `href="${href}"`);
    })
    .replace(/<html lang=".*?">/, `<html lang="${contentLanguage.htmlLang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${keywords}" />`)
    .replace(/<meta name="robots" content=".*?" \/>/, `<meta name="robots" content="${!isIndexablePath(localizedPath(section, routeLanguage)) ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large'}" />`)
    .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/\n\s*<link rel="alternate" hreflang=".*?" href=".*?" \/>/g, '')
    .replace(/<link rel="canonical" href=".*?" \/>/, (canonical) => `${canonical}\n    ${alternateLinks(section, routeLanguage)}`)
    .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:type" content=".*?" \/>/, `<meta property="og:type" content="${section.type === 'article' ? 'article' : 'website'}" />`)
    .replace(/<meta property="og:locale" content=".*?" \/>/, `<meta property="og:locale" content="${contentLanguage.ogLocale}" />`)
    .replace(/<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${siteUrl}${escapeHtml(section.cover?.src || '/logo.png')}" />`)
    .replace(/<meta property="og:image:width" content=".*?" \/>/, `<meta property="og:image:width" content="${section.cover?.width || 400}" />`)
    .replace(/<meta property="og:image:height" content=".*?" \/>/, `<meta property="og:image:height" content="${section.cover?.height || 400}" />`)
    .replace(/<meta property="og:image:alt" content=".*?" \/>/, `<meta property="og:image:alt" content="${escapeHtml(section.cover?.alt || "Hopscup's Tools Hub")}" />`)
    .replace(/<meta name="twitter:card" content=".*?" \/>/, `<meta name="twitter:card" content="${section.cover ? 'summary_large_image' : 'summary'}" />`)
    .replace(/<meta name="twitter:image" content=".*?" \/>/, `<meta name="twitter:image" content="${siteUrl}${escapeHtml(section.cover?.src || '/logo.png')}" />`)
    .replace(/<meta name="twitter:image:alt" content=".*?" \/>/, `<meta name="twitter:image:alt" content="${escapeHtml(section.cover?.alt || "Hopscup's Tools Hub")}" />`)
    .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<script id="structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/, `<script id="structured-data" type="application/ld+json">${escapeJson(structuredData)}</script>`);
};

const replaceRootContent = (html, section, language) =>
  // Keep the no-JavaScript page readable without flashing it before React mounts.
  html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root"><noscript>${renderStaticContent(section, section.russianOnly ? languages[0] : language, language)}\n    </noscript></div>`);

const setupGuides = { ru: getSetupGuide(OFFERS, false), en: getSetupGuide(OFFERS, true) };
const englishGuideContent = {
  ...Object.fromEntries(serviceOverviewArticles.filter(page => page.enOnly).map(page => [page.id, linkedGuideContent[page.id]])),
  [mobileAntidetectArticle.id]: createMobileAntidetectContent(OFFERS, 'en'),
  [freeAntidetectArticle.id]: createAntidetectOverviewContent(freeAntidetectArticle, OFFERS, 'en'),
};
const renderPage = (baseHtml, section, language) => {
  if (['guide-best-proxies', 'guide-best-mobile-proxies'].includes(section.id) && language.code !== 'ru') {
    const best = section.id === 'guide-best-proxies' ? getProxyGuide(OFFERS, true) : null;
    const {article: comparison, meta} = best ? best.en : getMobileProxyComparison(OFFERS, true);
    if (best) section = { ...section, articleToc: best.en.toc };
    section = {
      ...section, comparison, russianOnly: false, catalogueLanguage: language.code,
      title: {en: meta.title}, heading: {en: meta.heading}, description: {en: meta.description},
      keywords: {en: meta.keywords}, cover: meta.cover, dateModified: meta.dateModified,
    };
    language = languages[1];
  }
  if (section.id === 'guide-mobile-ip' && language.code !== 'ru') {
    section = { ...section, russianOnly: false, catalogueLanguage: language.code, cover: mobileIpEnglishMeta.cover };
    language = languages[1];
  }
  if (section.id === 'guide-antidetect-setup') {
    const english = language.code !== 'ru';
    const setupGuide = english ? setupGuides.en : setupGuides.ru;
    section = { ...section, setupGuide, russianOnly: !english, catalogueLanguage: language.code,
      cover: setupGuide.cover, articleVideo: setupGuide.video };
    if (english) language = languages[1];
  }
  if (englishGuideContent[section.id] && language.code !== 'ru') {
    const { article, checklist } = englishGuideContent[section.id];
    section = {
      ...section,
      russianOnly: false,
      catalogueLanguage: language.code,
      articleBlocks: guideBlocksForLanguage(article.blocks, language.code),
      articleHeadingIds: article.headingIds,
      articleIntroSegments: Array.isArray(article.intro) ? article.intro : undefined,
      articleIntroParagraphs: article.introNote ? [...article.introParagraphs, article.introNote] : article.introParagraphs,
      articleVideo: article.video,
      articleVideoPoster: article.cover ? undefined : article.videoPoster,
      cover: article.cover,
      articleChecklist: checklist,
    };
    language = languages[1];
  }
  return replaceRootContent(replaceHead(stripSeoFallback(baseHtml), section, language), section, language);
};

const renderSitemap = (pages) => {
  const sitemapAlternates = (section, language) => getIndexAlternates(localizedPath(section, language))
    .map(item => `    <xhtml:link rel="alternate" hreflang="${item.language}" href="${escapeHtml(absoluteIndexUrl(item.path, siteUrl))}" />`).join('\n');

  const urls = indexLanguages.flatMap((language) =>
    pages.filter((section) => isIndexablePath(localizedPath(section, language))).map((section) => `  <url>
    <loc>${escapeHtml(absoluteUrl(section, language))}</loc>
${sitemapAlternates(section, language)}
    <changefreq>${section.changefreq}</changefreq>
    <priority>${section.priority}</priority>
  </url>`),
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
};

const renderSitemapIndex = () => `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${siteUrl}/sitemap-money.xml</loc></sitemap>
  <sitemap><loc>${siteUrl}/sitemap-core.xml</loc></sitemap>
  <sitemap><loc>${siteUrl}/sitemap-services.xml</loc></sitemap>
</sitemapindex>
`;

const indexHtml = await readFile(path.join(distDir, 'index.html'), 'utf8');
const cloudflareAnalyticsSnippet = indexHtml.match(/<!-- Cloudflare Web Analytics -->[\s\S]*?<!-- End Cloudflare Web Analytics -->/)?.[0] || '';
const defaultSection = sections.find((section) => section.id === 'home');
const defaultLanguage = languages.find((language) => language.code === 'ru');

await Promise.all(
  languages.flatMap((language) =>
    indexablePages.map(async (section) => {
      if (language.code === 'ru' && guidePages.some(page => page.enOnly && page.id === section.id)) return;
      const pagePath = localizedPath(section, language);
      const routeDir = path.join(distDir, pagePath);
      await mkdir(routeDir, { recursive: true });
      await writeFile(path.join(routeDir, 'index.html'), renderPage(indexHtml, section, language), 'utf8');
    }),
  ),
);

const homeSection = sections.find((section) => section.id === 'home');
if (homeSection) {
  await Promise.all(
    languages
      .filter((language) => language.prefix)
      .map(async (language) => {
        const routeDir = path.join(distDir, language.prefix);
        await mkdir(routeDir, { recursive: true });
        await writeFile(path.join(routeDir, 'index.html'), renderPage(indexHtml, homeSection, language), 'utf8');
      }),
  );
}

if (defaultSection && defaultLanguage) {
  await writeFile(path.join(distDir, 'index.html'), renderPage(indexHtml, defaultSection, defaultLanguage), 'utf8');
}

await writeFile(
  path.join(distDir, '404.html'),
  `<!doctype html>
<html lang="ru-RU">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <meta name="theme-color" content="#08050d" />
    <title>Страница не найдена | Hopscup</title>
    <style>
      :root { color-scheme: dark; font-family: Inter, Arial, sans-serif; }
      body { min-height: 100vh; margin: 0; display: grid; place-items: center; background: #08050d; color: #fff; }
      main { width: min(560px, calc(100% - 48px)); text-align: center; }
      img { width: 72px; height: 72px; border-radius: 16px; }
      h1 { margin: 24px 0 12px; font-size: clamp(32px, 8vw, 56px); }
      p { color: #a9a3b2; line-height: 1.6; }
      a { display: inline-block; margin-top: 20px; padding: 14px 22px; border-radius: 12px; background: #7e1bff; color: #fff; text-decoration: none; font-weight: 700; }
    </style>
  </head>
  <body>
    <main>
      <img src="/logo.png" alt="Hopscup's Tools Hub" />
      <h1>Страница не найдена</h1>
      <p>Такого адреса нет. Вернитесь к подборке сервисов Hopscup.</p>
      <a href="/proxy-vpn">Перейти на главную</a>
    </main>
    ${cloudflareAnalyticsSnippet}
  </body>
</html>
`,
  'utf8',
);

await writeFile(path.join(distDir, 'sitemap.xml'), renderSitemapIndex(), 'utf8');
await writeFile(path.join(distDir, 'sitemap-money.xml'), renderSitemap(moneyPages), 'utf8');
await writeFile(path.join(distDir, 'sitemap-core.xml'), renderSitemap(corePages), 'utf8');
await writeFile(path.join(distDir, 'sitemap-services.xml'), renderSitemap(otherServicePages), 'utf8');
await writeFile(path.join(distDir, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`, 'utf8');
