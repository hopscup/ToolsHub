import { guidePages } from './guidePages.js';
import { guideCatalog } from './guideCatalog.js';
import { proxyGuideMeta } from './proxyGuideContent.js';
import { mobileProxyMeta } from './articleFallbackContent.js';
import { isGuideVisible, isCatalogRouteVisible } from '../lib/catalogLanguagePolicy.js';

export const homeSeo = {
  title: {
    ru: 'Hopscup Tools: VPN, прокси, антидетекты и нейросети',
    en: 'Hopscup Tools: proxies, antidetect browsers, SMS and AI',
  },
  description: {
    ru: 'Сервисы, которыми я пользуюсь сам: VPN, который работает на 4G, прокси, антидетекты, номера для регистрации, зарубежные карты и нейросети из России. Промокоды и гайды.',
    en: 'Proxies, antidetect browsers, SMS verification numbers, AI tools and VPS: prices, payment methods, promo codes and step-by-step guides in one place.',
  },
};

const tasks = [
  {
    id: 'vpn', icon: 'shield',
    title: { ru: 'VPN, который не отваливается', en: 'A VPN for Russia' },
    text: { ru: 'Белые списки на 4G, Happ на айфоне и что делать, если не открывается вообще ничего.', en: 'For trips to Russia: VPNs with an allowlist mode for mobile data, and Happ on iPhone.' },
    links: [
      { href: '/proxy-vpn', label: { ru: 'Все VPN', en: 'All VPNs' } },
      { href: '/guides/vpn-ne-rabotaet-na-4g', label: { ru: 'VPN не работает на 4G', en: 'VPN not working on 4G' } },
    ],
  },
  {
    id: 'proxy', icon: 'globe',
    title: { ru: 'Прокси под аккаунты', en: 'Proxies for your accounts' },
    text: { ru: 'Какие брать под YouTube, Claude и фермы, и когда переплачивать за мобильные.', en: 'What I use for YouTube, Claude and account farms, and when mobile proxies are worth the extra cost.' },
    links: [
      { href: '/proxy-vpn/luchshie-proksi', label: { ru: 'Какие прокси выбрать', en: 'Which proxies to choose' } },
      { href: '/proxy-vpn/luchshie-mobilnye-proksi', label: { ru: 'Мобильные прокси', en: 'Mobile proxies' } },
    ],
  },
  {
    id: 'antidetect', icon: 'laptop',
    title: { ru: 'Антидетект бесплатно', en: 'Free antidetect browsers' },
    text: { ru: 'Свой айпи и «железо» на каждый профиль, без подписки.', en: 'A separate IP and device fingerprint for each profile, without a subscription.' },
    links: [
      { href: '/antidetect', label: { ru: 'Все антидетекты', en: 'All antidetect browsers' } },
      { href: '/guides/besplatnye-antidetekt-brauzery', label: { ru: 'Бесплатные антидетекты', en: 'Free browser comparison' } },
    ],
  },
  {
    id: 'ai', icon: 'sparkles',
    title: { ru: 'Нейросети из России', en: 'AI tools and APIs' },
    text: { ru: 'ChatGPT, Claude, Gemini, генерация картинок и видео с оплатой рублями.', en: 'ChatGPT and Claude alternatives, image and video generation, open models and cheap APIs, many of them paid with crypto.' },
    links: [
      { href: '/ai', label: { ru: 'Нейросети', en: 'AI tools' } },
      { href: '/guides/deshevye-podpiski-chatgpt-claude-gemini', label: { ru: 'Дешёвые подписки', en: 'Lower-cost subscriptions' } },
    ],
  },
  {
    id: 'cards', icon: 'card',
    title: { ru: 'Оплатить зарубежный сервис', en: 'Pay for an international service' },
    text: { ru: 'Карты без KYC с пополнением через СБП или USDT.', en: 'Cards without KYC, with top-ups through Russia\'s SBP payment system or USDT.' },
    links: [
      { href: '/foreign-cards', label: { ru: 'Зарубежные карты', en: 'International cards' } },
      { href: '/guides/zarubezhnaya-karta-s-popolneniem-rublyami', label: { ru: 'Какую карту выбрать', en: 'Choosing a card' } },
    ],
  },
  {
    id: 'sms', icon: 'message',
    title: { ru: 'Номер для регистрации', en: 'A number for verification' },
    text: { ru: 'Виртуальные номера для ChatGPT, Claude, Discord и Telegram.', en: 'Virtual numbers for ChatGPT, Claude, Discord and Telegram sign-ups.' },
    links: [
      { href: '/sms-activators', label: { ru: 'SMS-активаторы', en: 'SMS verification services' } },
      { href: '/guides/virtualnyj-nomer-dlya-registracii', label: { ru: 'Какой номер брать', en: 'Choosing a number' } },
    ],
  },
  {
    id: 'accounts', icon: 'users',
    title: { ru: 'Ферма аккаунтов', en: 'An account farm' },
    text: { ru: 'Где брать аккаунты и почты и как их не потерять в первую неделю.', en: 'Where to get accounts and email inboxes, and how to keep them through the first week.' },
    links: [
      { href: '/account-shop', label: { ru: 'Магазины аккаунтов', en: 'Account shops' } },
      { href: '/guides/account-farm', label: { ru: 'Как собрать ферму', en: 'Setting up a farm' } },
    ],
  },
  {
    id: 'crypto', icon: 'coins',
    title: { ru: 'Крипта и оплата по QR', en: 'Crypto and QR payments' },
    text: { ru: 'Обменники, кошельки и оплата криптой по QR в России и за границей.', en: 'Wallet AML checks, crypto cards and paying local QR codes with crypto in Thailand, Vietnam and Russia.' },
    links: [
      { href: '/crypto-exchange', label: { ru: 'Крипта', en: 'Crypto services' } },
      { href: '/crypto-exchange/qr-sbp', label: { ru: 'Оплата по QR', en: 'QR payments' } },
    ],
  },
  {
    id: 'steam', icon: 'gamepad',
    title: { ru: 'Пополнить Steam', en: 'Top up Steam' },
    text: { ru: 'Где пополнить из России без лишних комиссий.', en: 'Top up through CS2 skins in any region, or by login for Russian and CIS accounts.' },
    links: [
      { href: '/steam-topup', label: { ru: 'Пополнение Steam', en: 'Steam top-ups' } },
      { href: '/steam-topup/kak-vygodno-popolnit-steam', label: { ru: 'Как выгодно пополнить', en: 'Finding a better rate' } },
    ],
  },
];

export const homeCopy = {
  tasksTitle: { ru: 'Под какую задачу ищете сервис?', en: 'What do you need a service for?' },
  tasksSubtitle: { ru: 'Выберите задачу, и я покажу, что использую сам и где об этом подробно рассказал.', en: 'Pick a task to see what I use and where I have covered it in detail.' },
  featuredTitle: { ru: 'Чем пользуюсь сам', en: 'What I use myself' },
  featuredSubtitle: { ru: 'Сервисы, на которых сижу каждый день. Подробный отзыв в карточке каждого.', en: 'My everyday services. Each card opens a detailed review.' },
  guidesTitle: { ru: 'Свежие гайды', en: 'Latest guides' },
  allGuides: { ru: 'Все гайды', en: 'All guides' },
  selectionTitle: { ru: 'Как я отбираю сервисы', en: 'How I choose services' },
  selectionText: { ru: 'Многими сервисами пользуюсь сам. У остальных сверяю цены, оплату и ограничения с официальными сайтами.', en: 'I use many of these services myself. For the rest, I check prices, payment and limits on their official websites.' },
  selectionPoints: {
    ru: ['Большинство принимают рубли или крипту и работают из России.', 'В каждой карточке расписаны все нюансы: цены, оплата, ограничения.', 'Ссылки ведут только на официальные сайты и ботов.', 'Цены и условия обновляю, когда они меняются.'],
    en: ['Most accept crypto or international cards, and I note every payment caveat in the card.', 'Every card explains pricing, payment options and limitations.', 'Links go only to official websites and bots.', 'I update prices and terms when they change.'],
  },
  tasks,
};

// Shared by the static home page and the hero.
export const homeHeroCopy = {
  wordmark: 'Hopscup’s Tools Hub',
  eyebrow: {ru:'Цены, оплата, нюансы',en:'Prices, payment, caveats'},
  subtitle: {ru:'Прокси, антидетекты и сервисы для работы с аккаунтами',en:'Proxies, antidetect browsers and tools for account work'},
  lead: {
    ru:'Прокси, антидетекты, аккаунты, номера и зарубежные карты в одном месте. В каждой карточке собрал всё, что нужно знать до покупки: цены, оплату, промокоды и все нюансы.',
    en:'Proxies, antidetect browsers, accounts, SMS numbers and AI tools in one place. Each card covers what you need to know before buying: prices, payment, promo codes and every caveat.',
  },
  choose: {ru:'Подобрать под задачу',en:'Find by task'},
  youtube: {ru:'Смотреть на YouTube',en:'Watch on YouTube'},
  previewTitle: {ru:'Что нужно сделать?',en:'What do you need?'},
  taskLabel: {ru:'задач',en:'tasks'},
  promo: {ru:'Промокод',en:'Promo code'},
  discount: {ru:'до −20%',en:'up to −20%'},
  statsLabels: {
    ru:['сервисов на сайте','принимают рубли или СБП','пошаговых гайдов','категорий сервисов'],
    en:['services listed','step-by-step guides','service categories'],
  },
  tasks: [
    {offerId:'p6',title:{ru:'Прокси для аккаунтов и фермы',en:'Proxies for accounts and farms'}},
    {offerId:'ant-shardx',title:{ru:'Бесплатный антидетект',en:'Free antidetect browser'}},
    {offerId:'st-dark',title:{ru:'Аккаунты и почты для работы',en:'Accounts and email for work'}},
    {offerId:'sms-hero',title:{ru:'Номер для регистрации',en:'Number for sign-ups'}},
    {offerId:'zarub',title:{ru:'Оплатить ChatGPT, Claude и подписки',en:'Pay for ChatGPT, Claude and subscriptions'}},
  ],
};

export const homeFeaturedIds = ['p6', 'p3', 'st-dark', 'zarub', 'vpn-all', 'ant-shardx'];
export const getHomeTasks = language => language !== 'en' ? homeCopy.tasks : homeCopy.tasks
  .filter(task => task.id !== 'cards')
  .sort((a, b) => Number(a.id === 'vpn') - Number(b.id === 'vpn'))
  .map(task => {
    const links = task.links.filter(({ href }) => {
      const guide = guideCatalog.find(item => item.route === href);
      return isCatalogRouteVisible(href, language) && (!guide || isGuideVisible(guide, language));
    });
    if (task.id === 'proxy' && !links.length) {
      links.push({ href: '/proxy-vpn', label: { en: 'Proxies' } });
    }
    return { ...task, links };
  });
export const homeGuideEnglish = {
  'guide-vpn-4g': { title: 'VPN not working on 4G: what to do when nothing loads', description: 'Mobile-data allowlists, older protocols, Happ on iPhone and ways to buy a VPN when Telegram will not open.' },
  'guide-free-antidetect': { title: 'Free antidetect browsers in 2026: where to get profiles without paying', description: 'Compare free plans from AdsPower, Dolphin, GoLogin and BitBrowser, plus unlimited profiles from ShardX and Donut.' },
  'guide-a6api': { title: 'Generate 200+ images with GPT Image 2, Grok and Gemini for a couple of dollars', description: 'Getting started with A6API: registration, USDT payments and image generation through a low-cost API.' },
  'guide-mobile-antidetect': { title: 'Antidetect on your phone: what to choose', description: 'Mobile browsers, cloud Android phones, app cloning and physical devices: what works for managing separate accounts.' },
};

export const homeLink = (href, language) => language === 'en' ? `/en${href}` : href;
export const homeGuideLink = (guide, language) => homeLink(guide.route, language);

export function getHomeSelections(offers, language = 'ru') {
  const dates = Object.fromEntries(guidePages.map(page => [page.id, page.datePublished]));
  dates['guide-best-proxies'] = proxyGuideMeta.datePublished;
  dates['guide-best-mobile-proxies'] = mobileProxyMeta.datePublished;
  const datedGuides = guideCatalog.filter(guide => guide.indexable !== false && dates[guide.id]
    && isGuideVisible(guide, language));
  const guides = datedGuides.sort((a, b) => Date.parse(dates[b.id]) - Date.parse(dates[a.id])).slice(0, 4);
  return {
    serviceCount: offers.filter(offer => offer.category !== 'Guides').length,
    guideCount: datedGuides.length,
    featured: (language === 'en' ? ['p6', 'p3', 'ant-shardx', 'st-dark', 'sms-hero'] : homeFeaturedIds).map(id => offers.find(offer => offer.id === id)).filter(Boolean),
    guides,
  };
}
