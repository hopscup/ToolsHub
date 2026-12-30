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
  url: 'https://mirocard.com/?invite=952mx5',
  logoUrl: '/mirocard.webp',
  cardStats: {
    issuance: englishFallback('от 5$', 'from $5'),
    maintenance: englishFallback('0 $/мес', '$0/month'),
    paySystems: englishFallback('Google Pay', 'Google Pay'),
    verification: englishFallback('Не всегда', 'Not always'),
    cashback: englishFallback('Нет', 'No'),
    qrPayments: englishFallback('Нет', 'No'),
    topup: englishFallback('СБП/Крипта', 'SBP/Crypto'),
    commission: englishFallback('4% (подписки)', '4% (subscriptions)'),
    type: englishFallback('Visa/MC', 'Visa/MC'),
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

export const nodemavenOffer = {
  id: 'p9',
  category: 'Proxy',
  subCategory: 'Proxy',
  slug: 'nodemaven',
  name: 'NodeMaven',
  description: englishFallback('Резидентские и мобильные прокси с фильтром плохих айпи. Трафик общий на оба типа, 190+ стран. Есть тест за 3.50$, можно платить картой МИР, через ЮMoney и криптой.', 'Residential and mobile proxies with a filter for bad IPs. One traffic balance covers both types in 190+ countries. There is a $3.50 trial, and you can pay by card or crypto.'),
  url: 'https://go.nodemaven.com/hopscup',
  logoUrl: '/nodemaven.webp',
  details: {
    geo: englishFallback('190+ стран', '190+ countries'),
    types: englishFallback('Residential, Mobile, ISP, Datacenter', 'Residential, Mobile, ISP, Datacenter'),
    paymentMethods: englishFallback('Visa/Mastercard, МИР, ЮMoney, Криптовалюта', 'Visa/Mastercard, Crypto'),
    price: englishFallback('от 4.25$ за ГБ', 'from $4.25 per GB'),
  },
  editorial: {
    ...metadata('p9'),
    description: englishFallback(
      'NodeMaven продаёт резидентские и мобильные прокси с оплатой за трафик. Главная фишка в фильтре: сервис отсеивает айпи с плохой репутацией и только потом выдаёт вам адрес.\n\nВ декабре 2024 я тестировал его на трёх профилях под Grass. Приложение показывало качество айпи 100%, а мой домашний интернет давал только 75%. В других DePin-проектах всё тоже работало нормально.',
      'NodeMaven sells residential and mobile proxies by traffic. What sets it apart is the filter: it removes IPs with a bad reputation before giving you an address.\n\nIn December 2024 I tested it on three profiles with Grass. The app rated the IPs at 100% quality, while my home internet only got 75%. Other DePin apps worked fine too.',
    ),
    capabilities: englishFallback(
      [
        'Резидентские и мобильные айпи в 190+ странах. Трафик общий: купили гигабайты и тратите на любой из двух типов.',
        'Выбор страны, региона, города и провайдера.',
        'Липкий айпи: один адрес держится до 24 часов. Если нужен новый на каждый запрос, включаете ротацию.',
        'Фильтр айпи: можно выбрать, что важнее, чистота, скорость или количество адресов.',
        'ISP-прокси с безлимитным трафиком, когда айпи не должен меняться весь месяц.',
        'HTTP и SOCKS5. UDP есть у резидентских и ISP, у мобильных его нет.',
      ],
      [
        'Residential and mobile IPs in 190+ countries. They share one balance: buy traffic once and spend it on either type.',
        'Pick a country, region, city and provider.',
        'Sticky sessions keep one IP for up to 24 hours. Turn on rotation if you need a new IP for every request.',
        'IP filter: choose what matters most, clean IPs, speed or a bigger pool.',
        'ISP proxies with unlimited traffic, for when the IP must stay the same all month.',
        'HTTP and SOCKS5. Residential and ISP proxies support UDP, mobile ones do not.',
      ],
    ),
    pricing: englishFallback(
      [
        'Тест: 750 МБ за 3.50$. Один раз на аккаунт, по сроку не сгорает.',
        'По подписке: 2 ГБ за 8.50$ в месяц, 8 ГБ за 32$, 40 ГБ за 138$.',
        'Без подписки: 2 ГБ за 10$, 8 ГБ за 39$. Такой трафик тоже не сгорает.',
        'ISP: 3 айпи за 9.60$ на 30 дней.',
        'Datacenter: от 0.52$ за ГБ, если брать 10 ГБ по подписке.',
        'Цены за декабрь 2026. Перед покупкой посмотрите на сайте, нет ли скидки.',
      ],
      [
        'Trial: 750 MB for $3.50. One per account, with no expiry date.',
        'Monthly plan: 2 GB for $8.50, 8 GB for $32, 40 GB for $138.',
        'Pay as you go: 2 GB for $10, 8 GB for $39. This traffic does not expire either.',
        'ISP: 3 IPs for $9.60 for 30 days.',
        'Datacenter: from $0.52 per GB on the 10 GB monthly plan.',
        'Prices as of December 2026. Check the website for discounts before you buy.',
      ],
    ),
    gettingStarted: englishFallback(
      [
        'Регистрируетесь по ссылке и берёте тест за 3.50$.',
        'В кабинете открываете Residential & Mobile и выбираете страну. Тип сессии оставляете Sticky, это и есть липкий айпи.',
        'Копируете строку прокси и вставляете в профиль антидетекта.',
        'Проверяете айпи на чекере и смотрите, сколько трафика уходит за день. После этого выбираете пакет.',
      ],
      [
        'Sign up through the link and take the $3.50 trial.',
        'In the dashboard, open Residential & Mobile and choose a country. Leave the session type on Sticky so your IP stays the same.',
        'Copy the proxy string into your antidetect browser profile.',
        'Check the IP and see how much traffic you use in a day. Then pick a plan.',
      ],
    ),
    bestFor: englishFallback(
      [
        'Соцсетям, рекламе и крипте, где обычный серверный айпи уже не проходит.',
        'Grass и другим DePin-проектам, где важно качество айпи.',
        'Если нужен конкретный город или провайдер.',
        'Если удобнее платить картой МИР или криптой.',
      ],
      [
        'Social networks, ads and crypto, where a regular datacenter IP no longer works.',
        'Grass and other DePin apps that rate your IP quality.',
        'Tasks that need a specific city or provider.',
        'Trying residential proxies without paying for a big plan.',
      ],
    ),
    considerations: englishFallback(
      [
        'Трафик считается в обе стороны. Видео и тяжёлые сайты быстро съедают гигабайты, для них выгоднее безлимит: IPv4 или мобильные MobileProxy.',
        'Липкий айпи держится не больше суток. Если аккаунту нужен один адрес на месяц, берите ISP.',
        'По подписке остаток переносится на следующий месяц. Не продлили, трафик замораживается до новой подписки. А если отменить подписку и перейти на разовые пакеты, остаток сгорит.',
        'Сами продлеваются только платежи с Visa и Mastercard. С МИР, ЮMoney и криптой каждый раз платите вручную.',
        'Сайты банков, платёжных систем, госорганов, новостей и учебных заведений через эти прокси не открываются.',
        'Для регистрации нужна только почта, но по правилам сервис может запросить документы. Фейковые аккаунты и массовые регистрации там запрещены.',
        'Крипту отправляйте с обычного кошелька и в той сети, которая указана при оплате.',
      ],
      [
        'Traffic counts both ways. Video and heavy websites use up gigabytes fast, so unlimited IPv4 or MobileProxy mobile proxies are cheaper for them.',
        'A sticky IP lasts 24 hours at most. If an account needs the same address all month, take ISP.',
        'Unused traffic on a monthly plan rolls over. If you do not renew, it freezes until your next subscription. If you cancel and switch to pay as you go, you lose what is left.',
        'Only card payments renew automatically. With crypto you pay for each month yourself.',
        'Banks, payment services, government, news and education websites do not open through these proxies.',
        'You only need an email to sign up, but the terms let NodeMaven ask for documents. Fake accounts and mass registration are against its rules.',
        'Send crypto from a regular wallet and on the network shown at checkout.',
      ],
    ),
    verdict: englishFallback(
      'Хороший вариант, когда дешёвые IPv4 уже не проходят. Начните с теста за 3.50$ и проверьте на своей задаче, а большой пакет берите потом.',
      'A good choice when cheap IPv4 no longer works. Start with the $3.50 trial, test it on your own task, and buy a bigger plan later.',
    ),
    inlineLinks: englishFallback(
      [
        {text: 'IPv4', href: '/proxy-vpn/luchshie-proksi', precededBy: 'безлимит: '},
        {text: 'MobileProxy', href: '/proxy-vpn/mobileproxy', wholeWord: {}},
      ],
      [
        {text: 'IPv4', href: '/proxy-vpn/luchshie-proksi', precededBy: 'unlimited '},
        {text: 'MobileProxy', href: '/proxy-vpn/mobileproxy', wholeWord: {}},
      ],
    ),
    links: [
      {href: '/proxy-vpn/luchshie-proksi', label: englishFallback('Какие прокси выбрать под задачу', 'Which proxies to choose')},
      {href: '/proxy-vpn', label: englishFallback('Все прокси и VPN', 'Compare proxy services')},
    ],
  },
};

export const proxyjamOffer = {
  id: 'p11',
  category: 'Proxy',
  subCategory: 'Proxy',
  slug: 'proxyjam',
  name: 'ProxyJam',
  description: englishFallback(
    'Нашёл этот сервис, когда искал грузинские ISP-прокси. Есть довольно редкие гео, можно выбрать конкретного интернет-провайдера до покупки. Трафик безлимитный, IP закрепляется за вами на весь оплаченный срок.',
    'I found ProxyJam while looking for ISP proxies in Georgia. It covers some hard-to-find locations and lets you pick the internet provider before you buy. Traffic is unlimited, and you keep the same IP for the entire rental period.',
  ),
  url: 'https://app.proxyjam.com/?ref=3shq2k7c',
  logoUrl: '/proxyjam.svg',
  details: {
    geo: englishFallback('77 стран', '77 countries'),
    types: englishFallback('IPv4, ISP, Mobile', 'IPv4, ISP, Mobile'),
    paymentMethods: englishFallback('Visa/Mastercard, СБП, Криптовалюта', 'Visa/Mastercard, Crypto'),
  },
  editorial: {
    ...metadata('p11'),
    description: englishFallback(
      'Когда искал грузинские ISP-прокси, столкнулся с тем, что у большинства популярных сервисов их попросту нет. В итоге наткнулся на ProxyJam. Здесь можно заранее посмотреть, какой интернет-провайдер будет у вашего IP.',
      'When I was looking for ISP proxies in Georgia, most of the popular services I checked had none. Then I came across ProxyJam. You can see which internet provider your IP belongs to before you pay.',
    ),
    capabilities: englishFallback([
      'Выделенные статические ISP-прокси.',
      'Выбор интернет-провайдера перед покупкой.',
      'Безлимитный трафик.',
      'Поддержка HTTP, HTTPS и SOCKS5.',
      'До 100 одновременных соединений на один прокси.',
      'Оплата через СБП, зарубежной картой или криптой.',
    ], [
      'Dedicated static ISP proxies.',
      'Choose your internet provider before you buy.',
      'Unlimited traffic.',
      'HTTP, HTTPS and SOCKS5 support.',
      'Up to 100 simultaneous connections per proxy.',
      'Pay by card or with crypto.',
    ]),
    pricing: englishFallback([
      'Датацентровые: от 2,62$ в месяц.',
      'ISP: от 4,30$ в месяц.',
      'ISP Грузии: 5,89$ в месяц.',
      'Мобильные: от 15$.',
    ], [
      'Datacenter proxies: from $2.62 a month.',
      'ISP proxies: from $4.30 a month.',
      'ISP proxies in Georgia: $5.89 a month.',
      'Mobile proxies: from $15.',
    ]),
    bestFor: englishFallback([
      'Для работы с аккаунтами в антидетект-браузерах.',
      'Если нужен постоянный IP определённой страны.',
      'Если не можете найти нужное гео у других прокси-сервисов.',
    ], [
      'Managing accounts in antidetect browsers.',
      'Keeping a fixed IP in a specific country.',
      'Finding locations other proxy providers do not offer.',
    ]),
    considerations: englishFallback([
      'Бесплатного теста нет.',
      'На проверку прокси после покупки дают 24 часа.',
      'При подтверждённой неисправности деньги возвращают на внутренний баланс.',
      'Конкретный город не гарантируется.',
      'Разные IP-чекеры могут по-разному определять страну.',
    ], [
      'There is no free trial.',
      'You have 24 hours after purchase to test the proxy.',
      'If a fault is confirmed, the refund goes to your ProxyJam balance.',
      'A specific city is not guaranteed.',
      'Different IP checkers may report different countries for the same IP.',
    ]),
    verdict: englishFallback(
      'Ещё один вариант для тех, кому нужны статические ISP с безлимитным трафиком и возможностью оплаты через СБП. Особенно интересен наличием редких гео, в том числе Грузии.',
      'ProxyJam is worth a look if you need a static ISP proxy with unlimited traffic, especially in locations that are hard to find elsewhere, like Georgia.',
    ),
  },
};

export const iproyalOffer = {
  id: 'p10',
  category: 'Proxy',
  subCategory: 'Proxy',
  slug: 'iproyal',
  name: 'IPRoyal',
  description: englishFallback('Большой сервис, где есть все типы прокси. Резидентские можно взять от 1 ГБ, и трафик не сгорает. Оплата зарубежной картой или криптой. Часть сайтов закрыта, пока не подтвердите личность.', 'A big provider with every proxy type. Residential traffic starts at 1 GB and never expires. Pay by card, crypto or PayPal. Some websites stay blocked until you verify your identity.'),
  url: 'https://iproyal.com/?r=hopscup',
  logoUrl: '/iproyal.webp',
  details: {
    geo: englishFallback('195+ стран', '195+ countries'),
    types: englishFallback('Residential, ISP, Mobile, Datacenter', 'Residential, ISP, Mobile, Datacenter'),
    paymentMethods: englishFallback('Visa/Mastercard, Криптовалюта, PayPal', 'Visa/Mastercard, Crypto, PayPal'),
    price: englishFallback('от 7$ за 1 ГБ', 'from $7 for 1 GB'),
  },
  editorial: {
    ...metadata('p10'),
    description: englishFallback(
      'IPRoyal это крупный сервис, где собраны резидентские, ISP, мобильные и серверные прокси. Он регулярно попадает в зарубежные рейтинги прокси.\n\nГлавный плюс в том, что резидентский трафик не сгорает. Можно взять 1 ГБ, потратить половину сейчас, а остальное через пару месяцев.',
      'IPRoyal is a large provider with residential, ISP, mobile and datacenter proxies in one place. It regularly appears in proxy rankings.\n\nThe main advantage is that residential traffic never expires. You can buy 1 GB, use half of it now and the rest a couple of months later.',
    ),
    capabilities: englishFallback(
      [
        'Резидентские прокси в 195+ странах. Один айпи держится до 7 дней или меняется на каждый запрос.',
        'ISP-прокси в 31 стране: постоянный айпи, можно взять на сутки, 30, 60 или 90 дней.',
        'Мобильные прокси двух видов: с оплатой за трафик или выделенные, где айпи только ваши.',
        'Серверные прокси в 60+ странах.',
        'HTTP и SOCKS5. У ISP и серверных работает UDP.',
        'Вход по логину и паролю или по своему айпи.',
      ],
      [
        'Residential proxies in 195+ countries. Keep one IP for up to 7 days or get a new one for every request.',
        'ISP proxies in 31 countries: a fixed IP for a day, 30, 60 or 90 days.',
        'Two kinds of mobile proxies: pay by traffic, or dedicated ones where the IPs are only yours.',
        'Datacenter proxies in 60+ countries.',
        'HTTP and SOCKS5. ISP and datacenter proxies support UDP.',
        'Log in with a username and password or by whitelisting your IP.',
      ],
    ),
    pricing: englishFallback(
      [
        'Резидентские по подписке: 1 ГБ за 7$, от 2 ГБ по 5.95$ за ГБ, от 10 ГБ по 5.25$.',
        'Резидентские без подписки: 1 ГБ за 7.35$, от 2 ГБ по 6.25$ за ГБ.',
        'ISP: 5 штук за 10$ на сутки или за 15$ на 30 дней.',
        'Серверные: 5 штук за 9$ на 30 дней.',
        'Мобильные: от 6.80$ за ГБ, если брать 2 ГБ. Выделенные от 10.11$ в день или от 130$ в месяц.',
        'На сайте написано «от 1.75$ за ГБ», но такая цена только при покупке 10 ТБ.',
        'Цены за декабрь 2026.',
      ],
      [
        'Residential, subscription: 1 GB for $7, from 2 GB at $5.95 per GB, from 10 GB at $5.25.',
        'Residential, pay as you go: 1 GB for $7.35, from 2 GB at $6.25 per GB.',
        'ISP: 5 proxies for $10 for one day or $15 for 30 days.',
        'Datacenter: 5 proxies for $9 for 30 days.',
        'Mobile: from $6.80 per GB when you buy 2 GB. Dedicated from $10.11 a day or $130 a month.',
        'The website says "from $1.75/GB", but you only get that price at 10 TB.',
        'Prices as of December 2026.',
      ],
    ),
    gettingStarted: englishFallback(
      [
        'Регистрируетесь по ссылке, хватит почты.',
        'Проверяете, не закрыт ли ваш сайт без подтверждения личности. Список ниже в «Учтите».',
        'Берёте 1 ГБ резидентских или 5 ISP на сутки и пробуете на своей задаче.',
        'Вставляете прокси в профиль антидетекта и проверяете айпи на чекере.',
      ],
      [
        'Sign up through the link. An email address is enough.',
        'Check that the website you need is not blocked for unverified accounts. The list is below in "What to consider".',
        'Take 1 GB of residential traffic or 5 ISP proxies for a day and try them on your task.',
        'Add the proxy to your antidetect browser profile and check the IP.',
      ],
    ),
    bestFor: englishFallback(
      [
        'Редким задачам, где трафик нужен время от времени.',
        'Аккаунтам, которым нужен постоянный айпи на месяц: берите ISP.',
        'Парсингу и проверке сайтов из разных стран.',
        'Если хотите сначала взять немного и посмотреть, как пойдёт.',
      ],
      [
        'Occasional tasks where you only need traffic from time to time.',
        'Accounts that need the same IP all month: take ISP.',
        'Web scraping and checking websites from other countries.',
        'Buying a small amount first to see how it goes.',
      ],
    ),
    considerations: englishFallback(
      [
        'Без подтверждения личности на резидентских и мобильных закрыты криптобиржи, банки, платёжные сервисы, стриминги, ставки, игровые магазины и продажа билетов. Чтобы открыть их, нужен документ и селфи.',
        'У ISP и серверных ограничений меньше: по справке закрыты сайты банков и госорганов.',
        'Бесплатного теста резидентских прокси для обычных клиентов нет.',
        'Если платили криптой, деньги не вернут. При оплате картой возврат возможен, только если прокси не работают и поддержка не справилась за сутки.',
        'Чтобы платить через PayPal, тоже нужно подтвердить личность.',
        'Минимальное пополнение баланса 10$. Сервис может добавить сбор, поэтому смотрите на итоговую сумму перед оплатой.',
        'Правила запрещают фейковые аккаунты, накрутку и спам.',
      ],
      [
        'Without identity verification, residential and mobile proxies block crypto exchanges, banks, payment services, streaming, betting, game stores and ticket sites. Unlocking them takes an ID and a selfie.',
        'ISP and datacenter proxies have fewer limits: the help center lists banking and government websites as blocked.',
        'There is no free trial of residential proxies for regular customers.',
        'Crypto payments are not refunded. Card payments can be refunded only if the proxies do not work and support cannot fix them within 24 hours.',
        'Paying with PayPal also requires identity verification.',
        'The minimum deposit is $10. A service fee may be added, so check the total before you pay.',
        'Fake accounts, fake engagement and spam are against the rules.',
      ],
    ),
    verdict: englishFallback(
      'Нормальный выбор, если трафик нужен понемногу и без срока. Для криптобирж без подтверждения личности не подойдёт: на резидентских и мобильных они закрыты.',
      'A solid choice if you need a little traffic now and then with no expiry date. It does not suit crypto exchanges without ID verification: residential and mobile proxies block them.',
    ),
    inlineLinks: englishFallback(
      [{text: 'антидетекта', href: '/antidetect', wholeWord: {}}],
      [{text: 'antidetect browser', href: '/antidetect', wholeWord: {}}],
    ),
    links: [
      {href: '/proxy-vpn/luchshie-proksi', label: englishFallback('Какие прокси выбрать под задачу', 'Which proxies to choose')},
      {href: '/proxy-vpn', label: englishFallback('Все прокси и VPN', 'Compare proxy services')},
    ],
  },
};
