import { englishFallback } from './englishFallback.js';
import { additionalServicePages } from './additionalServicePages.js';
import { vpnTerms } from './vpnDetails.js';

const metadata = id => {
  const page = additionalServicePages.find(page => page.id === id);
  return { title: page.title, seoDescription: page.description };
};

export const mirocardOffer = {
  id: 'mirocard',
  category: 'Cards',
  subCategory: 'WithKYC',
  subCategories: ['NoKYC', 'WithKYC'],
  slug: 'mirocard',
  name: 'Mirocard',
  description: englishFallback(
    'Виртуальные Visa и Mastercard под подписки, рекламу и поездки. Выпуск от 5$, обслуживание бесплатное, пополнение по СБП или криптой. Баланс пополнял сам, оба способа работают.',
    'Virtual Visa and Mastercard cards for subscriptions, ads and travel. Cards start at $5 with no maintenance fee. I tested both SBP and crypto top-ups and both worked.',
  ),
  url: 'https://mirocard.com/',
  logoUrl: '/mirocard.webp',
  cardStats: {
    issuance: englishFallback('от 5$', 'from $5'),
    maintenance: englishFallback('0 $/мес', '$0/month'),
    paySystems: englishFallback('Google Pay', 'Google Pay'),
    verification: englishFallback('Не всегда', 'Not always'),
    topup: englishFallback('СБП/Крипта', 'SBP/Crypto'),
    commission: englishFallback('4% (подписки)', '4% (subscriptions)'),
    type: englishFallback('Visa/Mastercard', 'Visa/Mastercard'),
  },
  editorial: {
    ...metadata('mirocard'),
    description: englishFallback(
      'Mirocard выпускает виртуальные Visa и Mastercard, которыми можно оплачивать зарубежные сервисы: ChatGPT, Claude, Midjourney, Cursor, Netflix, Spotify, рекламные кабинеты.\n\nБаланс пополнял сам: работает и СБП, и крипта. Сначала деньги приходят на общий мастер-баланс, а с него вы переводите нужную сумму на карту.',
      'Mirocard issues virtual Visa and Mastercard cards for services such as ChatGPT, Claude, Midjourney, Cursor, Netflix and Spotify, as well as ad accounts.\n\nI tried adding funds via both SBP and crypto. Both worked. The money goes to your main balance first, then you move what you need onto a card.',
    ),
    capabilities: englishFallback(
      [
        'Три вида карт: для подписок, для рекламы и для поездок.',
        'Несколько карт в одном аккаунте: одну можно держать под нейросети, другую под рекламу.',
        'Выбор страны карты: Великобритания, США, Сингапур, для поездок ещё Гонконг. Иногда это важно для сервисов, которые смотрят на регион.',
        '3D Secure есть на всех картах.',
        'Реквизиты в кабинете закрыты двухфакторкой.',
        'Подходит для автопродления подписок, главное держать деньги на карте.',
      ],
      [
        'Three types of cards: subscriptions, advertising and travel.',
        'Keep several cards in one account, for example one for AI tools and another for ads.',
        'Choose a card issued in the UK, the US or Singapore. Hong Kong is also available for travel cards. Some services check the issuing country.',
        'All cards support 3D Secure.',
        'Two-factor authentication protects your card details.',
        'Subscriptions renew automatically as long as you keep enough money on the card.',
      ],
    ),
    pricing: englishFallback(
      [
        'Карта для подписок: выпуск от 5$, комиссия за пополнение 4%.',
        'Карта для рекламы: выпуск от 5$.',
        'Карта для поездок: выпуск от 10$.',
        'Обслуживание 0$, комиссия за оплату 0$.',
        'У каждой карты своя комиссия за выпуск и пополнение, и она меняется. Точную сумму смотрите в кабинете перед выпуском.',
      ],
      [
        'Subscription cards start at $5 with a 4% top-up fee.',
        'Advertising cards start at $5.',
        'Travel cards start at $10.',
        'No maintenance or purchase fees.',
        'Issuing and top-up fees vary by card and can change. Check the exact amount in your dashboard before ordering.',
      ],
    ),
    gettingStarted: englishFallback(
      [
        'Регистрируетесь по почте и подтверждаете её.',
        'Пополняете мастер-баланс: сканируете QR и платите по СБП или переводите крипту.',
        'Выбираете карту под задачу, выпускаете и переводите на неё сумму подписки.',
        'Привязываете карту к сервису и начинаете с небольшой оплаты.',
      ],
      [
        'Sign up with your email and verify it.',
        'Fund your main balance by scanning the QR code to pay via SBP or by sending crypto.',
        'Pick the right card, order it and transfer enough to cover the subscription.',
        'Add the card to the service and try a small payment first.',
      ],
    ),
    bestFor: englishFallback(
      [
        'Подпискам на нейросети и рабочие сервисы, которые не берут российские карты.',
        'Тем, кому нужны отдельные карты под разные задачи.',
        'Тем, кому удобнее пополнять рублями, а не только криптой.',
      ],
      [
        'AI subscriptions and work tools that do not accept Russian cards.',
        'Anyone who prefers separate cards for different expenses.',
        'People who want the option to add funds in rubles as well as crypto.',
      ],
    ),
    considerations: englishFallback(
      [
        'Верификация зависит от карты: для подписок сервис может попросить документы перед выпуском, для рекламных карт, по их же гайду, она не нужна. Если документы отправлять не хотите, проверьте это до пополнения.',
        'Перед выпуском посмотрите в кабинете список разрешённых и запрещённых сервисов.',
        'Предоплату по правилам Mirocard обычно не возвращают, поэтому закидывайте сумму под конкретную покупку.',
        'Apple Pay есть только у карты для поездок.',
      ],
      [
        'Verification depends on the card. You may need documents to get a subscription card. According to Mirocard’s guide, advertising cards do not require them. Check before adding funds if you prefer not to share documents.',
        'Check which services are allowed or blocked in your dashboard before ordering a card.',
        'Mirocard generally does not refund prepaid funds, so add only what you need for the purchase.',
        'Only the travel card supports Apple Pay.',
      ],
    ),
    verdict: englishFallback(
      'Удобный вариант, если нужна недорогая карта под подписки: выпуск от 5$, без платы за обслуживание и с пополнением по СБП. Если проходить верификацию не хочется, посмотрите Zarub.',
      'A low-cost option for subscriptions, with cards from $5, no maintenance fee and SBP top-ups. If you prefer to skip verification, take a look at Zarub.',
    ),
    inlineLinks: englishFallback(
      [{text: 'Zarub', href: '/foreign-cards/zarub', wholeWord: {}}],
      [{text: 'Zarub', href: '/foreign-cards/zarub', wholeWord: {}}],
    ),
    links: [
      {
        href: '/guides/zarubezhnaya-karta-s-popolneniem-rublyami',
        label: englishFallback('Сравнил зарубежные карты по комиссиям и пополнению', 'Compare card fees and top-up options'),
      },
      {href: '/foreign-cards', label: englishFallback('Все зарубежные карты', 'All international cards')},
    ],
  },
};

export const kryonOffer = {
  id: 'vpn-kryon',
  category: 'Proxy',
  subCategory: 'VPN',
  slug: 'kryon-vpn',
  name: 'Kryon VPN',
  description: englishFallback(
    'VPN с приложениями под все платформы и до 10 устройств в одной подписке. Есть выделенный IP и свой сервер, их покупают отдельно. Оплата картой РФ, зарубежной картой или USDT.',
    'A VPN with apps for every platform and up to 10 devices per plan. A dedicated IP or a private server is sold as an add-on. Pay by card, Apple Pay, Google Pay or USDT.',
  ),
  url: 'https://kryonvpn.com/?ref=UmUIhT',
  logoUrl: '/kryon-vpn.webp',
  platforms: englishFallback(
    ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Android TV', 'браузеры'],
    ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Android TV', 'browsers'],
  ),
  details: {
    geo: vpnTerms['kryon-vpn'].geo,
    paymentMethods: englishFallback('Карта РФ, Visa/Mastercard, USDT', 'Visa/Mastercard, Apple Pay, Google Pay, USDT'),
    devices: englishFallback('До 10 устройств', 'Up to 10'),
  },
  editorial: {
    ...metadata('vpn-kryon'),
    description: englishFallback(
      'Kryon это обычный VPN со своими приложениями: скачали, вошли, нажали кнопку. Одна подписка работает на телефоне, ПК, телевизоре и в браузере, до 10 устройств.\n\nГлавное отличие от ботов с ключами в том, что тут можно докупить выделенный IP. Это постоянный адрес, которым пользуетесь только вы, а не сотня человек на одном сервере.',
      'Kryon is a regular VPN with its own apps: install it, sign in and connect. One plan covers phones, computers, TV and browsers, up to 10 devices.\n\nWhat sets it apart is the dedicated IP add-on. You get a permanent address that only you use, instead of sharing one with other customers.',
    ),
    capabilities: englishFallback(
      [
        '12 стран: США, Германия, Нидерланды, Польша, Япония, Гонконг и другие.',
        'Dedicated IP: постоянный личный адрес, одинаковый дома, в офисе и в поездке.',
        'Dedicated Server: личный IP и отдельный сервер, ресурсы которого вы ни с кем не делите.',
        'Kill Switch: если VPN оборвался, интернет блокируется, и настоящий IP не светится.',
        'Bypasser: сайты из списка открываются мимо VPN, удобно для банков и госуслуг.',
        'Блокировка рекламы и трекеров.',
        'Протоколы VLESS, Trojan и Hysteria2, можно поставить на роутер.',
      ],
      [
        '12 countries, including the US, Germany, the Netherlands, Poland, Japan and Hong Kong.',
        'Dedicated IP: the same personal address at home, in the office and on the road.',
        'Dedicated Server: a personal IP plus a server you do not share with anyone.',
        'Kill Switch: if the VPN drops, the internet is blocked and your real IP stays hidden.',
        'Bypasser: chosen sites open outside the VPN, handy for banking.',
        'Ad and tracker blocking.',
        'VLESS, Trojan and Hysteria2 protocols, plus router setup.',
      ],
    ),
    pricing: englishFallback(
      [
        '1 месяц: 449 ₽.',
        '6 месяцев: 2 290 ₽, это около 382 ₽ в месяц.',
        '1 год: 3 990 ₽, это около 333 ₽ в месяц.',
        'Dedicated IP и Dedicated Server оплачиваются отдельно, цена видна в личном кабинете.',
      ],
      [
        '1 month: $4.99.',
        '6 months: $24.99.',
        '1 year: $41.99, about $3.50 a month.',
        'Dedicated IP and Dedicated Server are paid separately. The price is shown in your account.',
      ],
    ),
    gettingStarted: englishFallback(
      [
        'Регистрируетесь по ссылке и берёте месяц.',
        'Ставите приложение, выбираете страну и подключаетесь.',
        'В настройках включаете Kill Switch: по умолчанию он выключен.',
        'Если нужен свой адрес, в кабинете открываете «Подписка», потом «Дополнения» и выбираете Dedicated IP.',
      ],
      [
        'Sign up through the link and take one month.',
        'Install the app, choose a country and connect.',
        'Turn on Kill Switch in the settings. It is off by default.',
        'If you need your own address, open Subscription, then Add-ons, and choose Dedicated IP.',
      ],
    ),
    bestFor: englishFallback(
      [
        'Тем, кому нужен один VPN на все устройства семьи.',
        'Рабочим сервисам и кабинетам, где доступ открыт только с одного адреса.',
        'Тем, кому надоели капчи из-за общего IP. Совсем они не пропадут, но с личным адресом их обычно меньше.',
        'Тем, кто хочет платить российской картой.',
      ],
      [
        'One VPN across all your devices.',
        'Work tools that only allow access from an approved IP.',
        'People tired of captchas caused by shared IPs. A personal address usually means fewer of them, not zero.',
      ],
    ),
    considerations: englishFallback(
      [
        'Dedicated IP работает только вместе с основной подпиской. Страну после активации поменять нельзя, выбирайте сразу правильно.',
        'Анонимности выделенный IP не добавляет: сайты видят один и тот же адрес.',
        'Пробные 3 дня есть только в App Store и Google Play. При оплате на сайте вместо них возврат в течение 30 дней после первой покупки.',
        'При оплате криптой возврата нет, и подписка сама не продлевается.',
        'Про белые списки на сайте ничего нет. Если нужен VPN под 4G, смотрите Quattro или iMP.',
      ],
      [
        'Dedicated IP only works with an active VPN plan, and its country cannot be changed after activation.',
        'A dedicated IP does not make you more anonymous: sites see the same address every time.',
        'The 3-day trial is only available through the App Store and Google Play. Purchases on the website come with a 30-day refund on the first order instead.',
        'Crypto payments are non-refundable and do not renew automatically.',
      ],
    ),
    verdict: englishFallback(
      'Нормальный платный VPN с приложениями под всё и возвратом 30 дней. Брать его стоит в первую очередь ради выделенного IP. Если нужны белые списки или бесплатный тест без карты, есть варианты лучше.',
      'A solid paid VPN with apps for everything and a 30-day refund. The dedicated IP is the main reason to pick it.',
    ),
    inlineLinks: englishFallback(
      [
        {text: 'Quattro', href: '/proxy-vpn/quattro-vpn', wholeWord: {}},
        {text: 'iMP', href: '/proxy-vpn/imp-vpn', wholeWord: {}},
      ],
      [],
    ),
    links: [
      {
        href: '/guides/vpn-ne-rabotaet-na-4g',
        label: englishFallback('Почему VPN не работает на 4G и у каких VPN есть белые списки', 'VPNs on 4G and allowlist support'),
      },
      {href: '/proxy-vpn', label: englishFallback('Все VPN с ценами и пробниками', 'Compare VPNs and proxies')},
    ],
    linksByLanguage: {en: [{href: '/proxy-vpn', label: {en: 'Compare VPNs and proxies'}}]},
  },
};

export const webshareOffer = {
  id: 'p8',
  category: 'Proxy',
  subCategory: 'Proxy',
  slug: 'webshare',
  name: 'Webshare',
  description: englishFallback(
    'Один из самых дешёвых вариантов, если прокси нужно много: 100 серверных IP за 2.99$ в месяц. Есть 10 бесплатных прокси без карты. Оплата только зарубежной картой.',
    'One of the cheapest options when you need a lot of proxies: 100 datacenter IPs for $2.99 a month. You also get 10 free proxies with no card.',
  ),
  url: 'https://www.webshare.io/?referral_code=yqhm3k5yrtxy',
  logoUrl: '/webshare.webp',
  details: {
    geo: englishFallback('50+ стран', '50+ countries'),
    types: englishFallback('IPv4, ISP, Residential', 'IPv4, ISP, Residential'),
    paymentMethods: englishFallback('Visa/Mastercard, Google Pay, Apple Pay', 'Visa/Mastercard, Google Pay, Apple Pay'),
    price: englishFallback('от 2.99$ в месяц за 100 прокси', 'from $2.99/month for 100 proxies'),
  },
  editorial: {
    ...metadata('p8'),
    description: englishFallback(
      'Webshare берут, когда прокси нужно сразу много и дёшево, но не сильно важно качество: 100 серверных IP стоят 2.99$ в месяц, то есть около 3 центов за штуку.\n\nПопробовать можно бесплатно. После регистрации дают 10 прокси и 1 ГБ трафика каждый месяц, карту привязывать не нужно.',
      'Webshare makes sense when you need many proxies for little money: 100 datacenter IPs cost $2.99 a month, about 3 cents each.\n\nYou can try it for free. Every account gets 10 proxies and 1 GB of traffic a month, with no card required.',
    ),
    capabilities: englishFallback(
      [
        'Серверные прокси в 50+ странах. Страны и количество IP в каждой выбираете сами при покупке.',
        'ISP и резидентские прокси, у резидентских 195 стран.',
        'Общие, приватные и полностью выделенные прокси, цена зависит от варианта.',
        'HTTP и SOCKS5, вход по логину и паролю или по своему IP.',
        'Прокси можно заменить, если какой-то не подошёл, и поменять страны в тарифе.',
      ],
      [
        'Datacenter proxies in 50+ countries. You choose the countries and how many IPs you want in each.',
        'ISP and residential proxies, with 195 countries on the residential plan.',
        'Shared, private and fully dedicated options at different prices.',
        'HTTP and SOCKS5, with login and password or IP authorization.',
        'You can replace proxies that do not work for you and change the countries in your plan.',
      ],
    ),
    pricing: englishFallback(
      [
        'Бесплатно: 10 прокси и 1 ГБ в месяц, без срока.',
        '100 серверных прокси: 2.99$ в месяц, 1000 штук: 26.91$. В обоих тарифах 250 ГБ трафика, безлимит за доплату.',
        'ISP: от 6$ в месяц за 20 штук.',
        'Резидентские: от 3.50$ за ГБ, на больших объёмах до 1.40$.',
        'При оплате за год скидка 30%.',
      ],
      [
        'Free: 10 proxies and 1 GB a month, no time limit.',
        '100 datacenter proxies: $2.99 a month, 1,000 for $26.91. Both include 250 GB of traffic, and unlimited traffic costs extra.',
        'ISP: from $6 a month for 20 proxies.',
        'Residential: from $3.50 per GB, down to $1.40 at volume.',
        'Yearly billing is 30% cheaper.',
      ],
    ),
    gettingStarted: englishFallback(
      [
        'Регистрируетесь по ссылке и получаете 10 бесплатных прокси.',
        'Проверяете их на своей задаче.',
        'Если всё подходит, берёте 100 штук и в разделе с локациями выбираете нужные страны.',
        'Вставляете прокси в антидетект или программу и проверяете айпи на чекере.',
      ],
      [
        'Sign up through the link and get 10 free proxies.',
        'Test them on your own task.',
        'If they work, take 100 and choose the countries you need.',
        'Add the proxies to your antidetect browser or tool and check the IP.',
      ],
    ),
    bestFor: englishFallback(
      [
        'Парсингу, проверке выдачи и цен, тестам сайтов из разных стран.',
        'Простым задачам, где нужно много недорогих IP.',
        'Тем, кто хочет сначала попробовать прокси бесплатно.',
      ],
      [
        'Web scraping, price and search result checks, testing sites from other countries.',
        'Simple tasks that need many low-cost IPs.',
        'Anyone who wants to try proxies for free first.',
      ],
    ),
    considerations: englishFallback(
      [
        'Оплата только зарубежной картой, Google Pay или Apple Pay. Криптой и российской картой оплатить нельзя.',
        'Прокси за 2.99$ общие: одним IP могут пользоваться и другие клиенты. Для важных аккаунтов лучше приватные или ISP.',
        'SOCKS5 тут без UDP. Если он нужен, смотрите ShardX или ProxyWing.',
        'Через эти прокси не открываются страницы оплаты Stripe. На время оплаты прокси отключайте.',
        'Сервис может попросить подтвердить личность или рассказать, для чего вам прокси. Спам, накрутка рекламы, скупка билетов, торренты и массовая регистрация на чувствительных сайтах запрещены правилами.',
        'Вернуть деньги можно в течение 48 часов, если потрачено меньше 1 ГБ.',
      ],
      [
        'Cards, Google Pay and Apple Pay only. There is no crypto or PayPal.',
        'The $2.99 plan is shared: other customers may use the same IPs. For important accounts, private or ISP proxies are safer.',
        'SOCKS5 comes without UDP. If you need it, look at ShardX or ProxyWing.',
        'Stripe checkout pages do not open through these proxies, so turn the proxy off when you pay.',
        'You may be asked to verify your identity or explain your use case. Spam, ad fraud, ticket buying bots, torrents and mass registration on sensitive sites are against the rules.',
        'Refunds are available within 48 hours if you used less than 1 GB.',
      ],
    ),
    verdict: englishFallback(
      'Хороший вариант, когда нужно много простых прокси за копейки, и редкий случай, когда можно нормально попробовать бесплатно. Для аккаунтов, которые жалко потерять, я бы брал индивидуальные IPv4 или ISP.',
      'A good pick when you need plenty of simple proxies for very little, and one of the few services you can properly test for free. For accounts you cannot afford to lose, I would choose dedicated IPv4 or ISP.',
    ),
    inlineLinks: englishFallback(
      [
        {text: 'зарубежной картой', href: '/foreign-cards', wholeWord: {}},
        {text: 'ShardX', href: '/proxy-vpn/proxyshard', wholeWord: {}},
        {text: 'ProxyWing', href: '/proxy-vpn/proxywing', wholeWord: {}},
      ],
      [
        {text: 'ShardX', href: '/proxy-vpn/proxyshard', wholeWord: {}},
        {text: 'ProxyWing', href: '/proxy-vpn/proxywing', wholeWord: {}},
      ],
    ),
    links: [
      {
        href: '/proxy-vpn/luchshie-proksi',
        label: englishFallback('Какие прокси выбрать под задачу', 'Choosing proxies for your task'),
      },
      {href: '/proxy-vpn', label: englishFallback('Все прокси и VPN', 'Compare proxy services')},
    ],
    linksByLanguage: {en: [{href: '/proxy-vpn', label: {en: 'Compare proxy services'}}]},
  },
};
