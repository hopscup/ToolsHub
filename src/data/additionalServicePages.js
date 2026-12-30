import { englishFallback } from './englishFallback.js';

export const additionalServicePages = [
  {
    id: 'mirocard',
    route: '/foreign-cards/mirocard',
    title: englishFallback(
      'Mirocard: отзыв о карте с пополнением по СБП | Hopscup',
      'Mirocard review: virtual cards with SBP top-ups | Hopscup',
    ),
    heading: englishFallback(
      'Mirocard: виртуальная карта для зарубежных подписок',
      'Mirocard: virtual cards for international subscriptions',
    ),
    description: englishFallback(
      'Отзыв о Mirocard: виртуальные Visa и Mastercard от 5$ без платы за обслуживание, пополнение по СБП или криптой. Комиссии, верификация и что учесть.',
      'Mirocard review: virtual Visa and Mastercard cards from $5, no maintenance fee and top-ups via SBP or crypto. Fees, verification and what to check first.',
    ),
    keywords: englishFallback(
      'mirocard, mirocard отзыв, виртуальная карта для подписок, зарубежная карта пополнение сбп, карта для оплаты chatgpt',
      'Mirocard, Mirocard review, virtual card for subscriptions, SBP top-ups, ChatGPT payment card',
    ),
  },
  {
    id: 'vpn-kryon',
    route: '/proxy-vpn/kryon-vpn',
    title: englishFallback('Kryon VPN: обзор, цены и выделенный IP | Hopscup', 'Kryon VPN review: prices and dedicated IP | Hopscup'),
    heading: englishFallback('Kryon VPN: до 10 устройств и выделенный IP', 'Kryon VPN: up to 10 devices and a dedicated IP'),
    description: englishFallback(
      'Обзор Kryon VPN: 12 стран, до 10 устройств, от 449 ₽ в месяц или 3 990 ₽ за год. Оплата картой РФ, возврат 30 дней, отдельно можно взять свой IP.',
      'Kryon VPN review: 12 countries, up to 10 devices, $4.99 a month or $41.99 a year, 30-day refund. A dedicated IP or your own server is a paid add-on.',
    ),
    keywords: englishFallback(
      'kryon vpn, kryon vpn отзывы, vpn с выделенным ip, vpn оплата картой рф, kryon',
      'Kryon VPN, Kryon VPN review, VPN with dedicated IP, VPN pricing, Kryon',
    ),
  },
  {
    id: 'p8',
    route: '/proxy-vpn/webshare',
    title: englishFallback(
      'Webshare: обзор, 100 прокси за 2.99$ и тест | Hopscup',
      'Webshare review: 100 proxies for $2.99, 10 free | Hopscup',
    ),
    heading: englishFallback('Webshare: дешёвые прокси и 10 бесплатных', 'Webshare: cheap proxies and 10 free ones'),
    description: englishFallback(
      'Обзор Webshare: 100 серверных прокси за 2.99$ в месяц, 10 бесплатных без карты, ISP и резидентские. Какие страны, как оплатить из России и что учесть.',
      'Webshare review: 100 datacenter proxies for $2.99 a month, 10 free proxies with no card, ISP and residential plans, plus the limits to know before you buy.',
    ),
    keywords: englishFallback(
      'webshare, webshare прокси, webshare отзывы, дешёвые прокси, бесплатные прокси, купить прокси пачкой',
      'Webshare, Webshare proxies, Webshare review, cheap proxies, free proxies, bulk proxies',
    ),
  },
  {
    id: 'p9',
    route: '/proxy-vpn/nodemaven',
    title: englishFallback('NodeMaven: отзыв, цены, тест и оплата МИР | Hopscup', 'NodeMaven review: pricing and $3.50 trial | Hopscup'),
    heading: englishFallback('NodeMaven: резидентские и мобильные прокси', 'NodeMaven: residential and mobile proxies'),
    description: englishFallback('Отзыв о NodeMaven: резидентские и мобильные прокси от 4.25$ за ГБ, тест 750 МБ за 3.50$, оплата МИР, ЮMoney и криптой. Мой тест и нюансы.', 'NodeMaven review: residential and mobile proxies from $4.25 per GB, a 750 MB trial for $3.50, sticky sessions up to 24 hours, my own test and the limits.'),
    keywords: englishFallback('nodemaven, nodemaven отзывы, nodemaven прокси, nodemaven промокод, резидентские прокси, мобильные прокси за гб', 'nodemaven, nodemaven review, nodemaven pricing, nodemaven trial, residential proxies, mobile proxies per gb'),
  },
  {
    id: 'p10',
    route: '/proxy-vpn/iproyal',
    title: englishFallback('IPRoyal: обзор, цены на прокси и ограничения | Hopscup', 'IPRoyal review: pricing, limits and payment | Hopscup'),
    heading: englishFallback('IPRoyal: прокси, где трафик не сгорает', 'IPRoyal: proxies with traffic that never expires'),
    description: englishFallback('Обзор IPRoyal: резидентские прокси от 1 ГБ без срока, ISP, мобильные и серверные. Цены, оплата криптой и какие сайты закрыты без проверки личности.', 'IPRoyal review: residential proxies from 1 GB with no expiry, plus ISP, mobile and datacenter plans. Real prices, crypto payment and which sites need KYC.'),
    keywords: englishFallback('iproyal, iproyal отзывы, iproyal прокси, резидентские прокси, купить резидентские прокси, isp прокси', 'iproyal, iproyal review, iproyal pricing, residential proxies, isp proxies, iproyal kyc'),
  },
  {
    id: 'p11',
    route: '/proxy-vpn/proxyjam',
    title: englishFallback('ProxyJam: статические ISP-прокси с редкими гео | Hopscup', 'ProxyJam: static ISP proxies in rare locations | Hopscup'),
    heading: englishFallback('ProxyJam: статические ISP-прокси с редкими гео', 'ProxyJam: static ISP proxies in hard-to-find locations'),
    description: englishFallback(
      'ProxyJam: статические ISP-прокси с безлимитным трафиком и выбором провайдера до покупки. Цены на прокси Грузии, оплата через СБП и условия возврата.',
      'ProxyJam offers static ISP proxies with unlimited traffic. Choose your provider before buying, compare prices for Georgia and check the refund terms.',
    ),
    keywords: englishFallback('ProxyJam, ISP-прокси, прокси Грузии, статические прокси', 'ProxyJam, ISP proxies, Georgia proxies, static proxies'),
  },
];
