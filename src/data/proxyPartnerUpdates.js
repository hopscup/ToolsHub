const localized = (ru, en) => ({ ru, en, es: en, zh: en, ko: en });

export const proxysWorld = {
  name: 'Proxys World',
  url: 'https://proxys.world/?refid=54507',
  title: localized('Proxys World: обзор и типы прокси | Hopscup', 'Proxys World review: proxy types | Hopscup'),
  description: localized(
    'Обзор Proxys World: IPv4, IPv6, ISP, Residential, Mobile и Dynamic-прокси, более 240 стран, способы оплаты и подходящие задачи.',
    'Review of Proxys World: IPv4, IPv6, ISP, Residential, Mobile and Dynamic proxies, 240+ countries, payments and use cases.',
  ),
  intro: localized(
    'Proxys World: универсальный сервис с большим выбором прокси под разные задачи: IPv4/IPv6, ISP, residential, mobile и dynamic. Подойдет как для работы с аккаунтами, так и для автоматизации.',
    'Proxys World offers IPv4/IPv6, ISP, residential, mobile and dynamic proxies for account work and automation.',
  ),
  promoCode: 'HOPSCUP',
  promoDiscount: localized('−10%', '−10%'),
  types: 'IPv4, IPv6, ISP, Residential, Mobile',
  paymentMethods: {
    ...localized('Visa/Mastercard, СБП/Мир, Криптовалюта', 'Visa/Mastercard, SBP/Mir, Crypto'),
    en: 'Visa/Mastercard, Crypto',
  },
};

export const mobileProxyTypes = 'Mobile, IPv4 Data center';
export const proxyWingPaymentMethods = localized('Visa/Mastercard, Криптовалюта', 'Visa/Mastercard, Crypto');
export const proxyWingSeoDescription = localized(
  'Обзор ProxyWing: IPv4, ISP, Residential и Mobile-прокси, 200+ локаций, HTTP/SOCKS5 и оплата зарубежной картой или криптовалютой.',
  'ProxyWing review covering IPv4, ISP, Residential and Mobile proxies, 200+ locations, HTTP/SOCKS5 and payments by foreign card or crypto.',
);
