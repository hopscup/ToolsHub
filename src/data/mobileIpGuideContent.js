import { proxyProviders } from './proxyGuideContent.js';
import { createOfferGuideContent } from './offerGuideContent.js';
import english from './mobileIpEnglish.json' with { type: 'json' };

export const mobileIpEnglishMeta = english;

export function getMobileIpGuide(offers, isEnglish) {
  if (!isEnglish) return {
    meta: mobileIpGuideMeta, blocks: mobileIpGuideBlocks, checklist: mobileIpChecklist,
    provider: mobileIpProvider, toc: mobileIpGuideToc, cta: 'Перейти в MobileProxy',
  };
  const { article, checklist } = createOfferGuideContent(english, offers, 'mobile IP', '/en');
  const offer = offers.find(item => item.id === 'p6');
  return {
    meta: article, blocks: article.blocks, checklist, cta: 'Go to MobileProxy',
    provider: { ...offer, promoDiscount: offer.promoDiscount.en },
    toc: [
      ...article.blocks.filter(block => block.type === 'heading' && block.level === 2)
        .map(block => ({ id: block.id, label: block.text })),
      { id: 'start', label: checklist.heading },
    ],
  };
}

export const mobileIpGuideMeta = {
  cover: {
    src: '/article/mobile-ip/cover.webp', previewSrc: '/article/mobile-ip/cover-preview.webp',
    alt: 'Как сменить IP с телефона через режим самолёта', width: 1280, height: 720,
  },
  title: 'Как сменить IP через режим самолёта | Hopscup',
  heading: 'Как сменить IP через режим самолёта на телефоне и ПК',
  description: 'Самый дешёвый способ сменить IP: режим самолёта на телефоне. Пошагово для Android, iPhone и ПК через USB или Wi-Fi, ограничения и что делать, если IP не меняется.',
  subtitle: 'Самый дешёвый способ сменить айпи: включить и выключить режим самолёта. Работает на Android и iPhone, а через USB или раздачу Wi-Fi и на компьютере. Ни прокси, ни подписок, только ваша симка с мобильным интернетом.',
  datePublished: '2026-08-30T01:39:58+03:00',
  dateModified: '2026-11-02',
};

export const mobileIpProvider = proxyProviders.find(provider => provider.id === 'p6');
export const mobileIpChecklist = {
  items: [
    [{ text: 'Пара аккаунтов: включили самолёт, проверили айпи на 2ip, работаете.' }],
    [{ text: 'Работаете с ПК: раздаёте интернет по USB или Wi-Fi и следите, чтобы ПК не ушёл на домашний вайфай.' }],
    [{ text: 'Профили только по очереди: один айпи на всех.' }],
    [{ text: 'Нужна другая страна или много аккаунтов: мобильные прокси.' }],
  ],
  sourcesHeading: 'Где брать мобильные:',
  sources: [{
    label: '',
    links: ['p6', 'p3', 'p4'].map(id => {
      const provider = proxyProviders.find(provider => provider.id === id);
      return { text: provider.name, href: provider.url };
    }),
  }],
  note: [{ text: 'Промокод ' }, { text: 'hopscup', strong: true }, { text: ' почти везде.' }],
  action: { label: 'Все прокси на сайте', href: '/proxy-vpn' },
};

const h = (id, text, level = 2) => ({ type: 'heading', id, text, level });
const p = text => ({ type: 'paragraph', content: [{ text }] });
const image = (file, alt, caption) => ({ type: 'image', src: `/article/mobile-ip/${file}`, alt, caption, compact: true });

export const mobileIpGuideBlocks = [
  h('why', 'Почему это работает'),
  p('Мобильный айпи один из самых трастовых. У сайтов к мобильному Билайну доверия больше, чем к домашнему провайдеру ТСН «Ёлочка»: интернет Билайна у миллионов людей по всей стране, а «Ёлочка» раздаёт его на один посёлок. И если сто человек из этого посёлка сидят на одном сайте, антифроду это уже кажется подозрительным.'),
  p('Я сам пару лет назад регал так фермы почти без затрат, фродил партнерки и БК.'),
  { type: 'info', heading: 'Что нужно', text: 'Телефон, симка с мобильным интернетом и тариф с раздачей модема. Трафика обычно хватает 5-10 ГБ. Для ПК ещё USB-кабель или Wi-Fi. Симка нужна одна, ваша: включать интернет на каждой купленной симке не надо.' },
  h('phone', 'Смена IP на телефоне'),
  p('Включаем режим самолёта (на Android он ещё называется режим полёта) на 3-10 секунд, выключаем и ждём, пока появится сеть. Показываю на Xiaomi, но на Айфоне меняется всё так же.'),
  image('airplane-mode.jpg', 'Кнопка режима полета в панели Android', 'Включаем режим полёта на несколько секунд.'),
  p('Проверяем новый айпи на 2ip или Whoer.'),
  { type: 'links', links: [{ label: '2ip.io', href: 'https://2ip.io/' }, { label: 'Whoer', href: 'https://whoer.net/' }] },
  { type: 'quote', text: 'Айпи меняется не всегда целиком. Бывает, был 111.26.251.145, а стал 111.26.251.146. Для Telegram-ботов и большинства сайтов этого хватает с головой. Для площадок со строгим антифродом лучше, чтобы менялись хотя бы две последние цифры. Если не поменялись, включите самолёт ещё раз и подержите подольше.' },
  p('Если переживаете, что у аккаунта постоянно разный айпи, это нормально: мобильный интернет и так несколько раз в день меняет адрес. Главное, чтобы гео у вас не менялось.'),
  h('computer', 'Смена IP на ПК'),
  h('android', 'Способ 1: по USB (Android)', 3),
  p('Взяв USB-провод и подключив телефон к ПК, мы можем создать модем под рукой с постоянной сменой айпи по желанию.'),
  { type: 'step', icon: 'usb', heading: 'Берём USB', text: 'Подключаем кабель к телефону и компьютеру.' },
  image('usb-cable.jpg', 'USB-кабель для подключения телефона к компьютеру', 'Подойдёт обычный кабель для передачи данных.'),
  p('Заходим в телефон. На Xiaomi это пункт «Точка доступа Wi-Fi», затем включаем USB-модем.'),
  image('android-usb-modem.png', 'Включение USB-модема в настройках точки доступа Xiaomi', 'На Xiaomi открываем «Точка доступа Wi-Fi» и включаем USB-модем.'),
  { type: 'step', icon: 'monitor', heading: 'Подтверждаем сеть на ПК', text: 'Когда Windows покажет окно новой сети, нажимаем «Да».' },
  image('windows-network-confirmation.png', 'Окно обнаружения новой сети в Windows с кнопкой Да', 'Когда Windows обнаружит новую сеть, разрешаем другим устройствам находить компьютер.'),
  p('И всё отлично работает. Меняем айпи режимом самолёта на телефоне, и на ПК он через 10-15 секунд тоже меняется.'),
  { type: 'paragraph', content: [{ text: 'Не забывайте проверять через ' }, { text: '2ip.io', href: 'https://2ip.io/' }, { text: ' или ' }, { text: 'Whoer', href: 'https://whoer.net/' }, { text: ', действительно ли айпи меняется. Эта функция работает не на каждом тарифе и не в каждой стране.' }] },
  image('new-ip-check-2ip.png', 'Проверка нового IP-адресса на сайте 2ip.io после переподключения', 'После переподключения открываем 2ip.io и убеждаемся, что IP-адрес изменился.'),
  h('wifi', 'Способ 2: по Wi-Fi', 3),
  p('Включаете на телефоне точку доступа и подключаете к ней компьютер, как к обычному вайфаю. Работает так же: нажали самолёт на телефоне, через 10-15 секунд у ПК новый айпи. Минус: телефон быстрее садится, а связь чуть менее стабильная, чем по проводу.'),
  { type: 'quote', warning: true, text: 'Следите, чтобы компьютер случайно не переключился обратно на домашний Wi-Fi. Такое бывает, и тогда все профили улетят с вашего домашнего айпи.' },
  h('iphone', 'iPhone и ПК'),
  p('На iPhone раздача включается в Настройки → Режим модема → «Разрешать другим». По Wi-Fi работает сразу. По проводу на Mac тоже сразу, а на Windows нужна программа iTunes или Apple Devices: без неё компьютер не увидит iPhone как модем.'),
  p('Сам iPhone по проводу я не подключал, кабеля не было, пользовался просто на самом телефоне. Поэтому вот наглядный пример на YouTube для связки с ПК (видео не моё).'),
  { type: 'links', primary: true, links: [{ label: 'Смотреть пример на YouTube', href: 'https://youtu.be/CX72O91G5ek?si=U9cGjY0-PVULsYrG' }] },
  h('limits', 'Ограничения'),
  { type: 'list', items: [
    [{ text: 'Один айпи на всё. Если открыто 5 профилей одновременно, они все на одном адресе. Поэтому работаем по очереди: профиль, самолёт, следующий профиль. Для Telegram-ботов и тапалок так можно было вести хоть 100 аккаунтов (это самый понятный и примитивный пример).' }],
    [{ text: 'Гео всегда ваша страна. С российского айпи многие сайты и криптопроекты не открываются или режут функции, тут уже нужен прокси нужной страны. Смотри раздел ' }, { text: 'Proxy и VPN', href: '/proxy-vpn' }, { text: ' на моем сайте.' }],
    [{ text: 'Discord в России так уже не зарегать: он заблокирован.' }],
    [{ text: 'Работает не у всех операторов и не во всех странах. Если айпи не меняется, подержите самолёт секунд 20-30 или перезагрузите телефон. Всё равно тот же адрес: у вашего оператора так не работает, тогда остаются мобильные прокси.' }],
  ] },
  h('proxies', 'Когда самолёта уже мало'),
  { type: 'paragraph', content: [{ text: 'Если аккаунтов стало много, жать самолёт руками быстро надоедает. Тогда я беру прокси - DT, ISP или Mobile - ' }, { text: 'подробная статья, как их выбрать и какие вообще вам нужны', href: '/proxy-vpn/luchshie-proksi' }, { text: '.' }] },
  { type: 'paragraph', content: [{ text: 'Я больше трёх лет пользуюсь ' }, { text: 'MobileProxy', href: mobileIpProvider.url }, { text: '. У них есть бесплатный тест на 3 часа и промокод hopscup на скидку 20%.' }] },
  { type: 'mobile-cta' },
  { type: 'paragraph', content: [{ text: 'Какие мобильные прокси выбрать, сравнивал отдельно', href: '/proxy-vpn/luchshie-mobilnye-proksi' }] },
  { type: 'checklist' },
];

export const mobileIpGuideToc = [
  ...mobileIpGuideBlocks.filter(block => block.type === 'heading' && block.level === 2).map(block => ({ id: block.id, label: block.text })),
  { id: 'start', label: 'Коротко: что делать' },
];
