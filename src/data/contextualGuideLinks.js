export const youtubeFarmGuideLink = {
  href: '/guides/youtube-ferma',
  label: { ru: 'Как собрать YouTube-ферму, разобрал отдельно', en: 'I explain how to set up a YouTube account farm in a separate guide' },
};

export const serviceContextualGuideLinks = Object.fromEntries(
  ['ant-shardx', 'ant-adspower', 'ant-dolphin'].map(id => [id, [youtubeFarmGuideLink]]),
);

export const happRoutingGuideLink = {
  href: '/guides/happ-marshrutizaciya',
  label: { ru: 'Как настроить Happ, чтобы банки и Озон работали с включённым VPN', en: 'How to set up Happ so banks and Ozon work with VPN enabled' },
};
export const vpn4gGuideLink = {
  href: '/guides/vpn-ne-rabotaet-na-4g',
  label: { ru: 'Почему VPN не работает на 4G и что делать', en: 'Why VPN does not work on 4G and what to do' },
};

const smsGuide = {
  href: '/guides/sms-activate-alternatives',
  label: { en: 'SMS-Activate alternatives compared' },
};
const ispGuide = {
  href: '/guides/best-isp-proxies',
  label: { en: 'Best ISP proxies by price per IP' },
};
const cryptoProxyGuide = {
  href: '/guides/buy-proxies-with-crypto',
  label: { en: 'Where to buy proxies with crypto' },
};
const residentialGuide = {
  href: '/guides/cheapest-residential-proxies',
  label: { en: 'Cheapest residential proxies per GB' },
};
const goLoginGuide = {
  href: '/guides/gologin-alternatives',
  label: { en: 'GoLogin alternatives' },
};
const cloudPhoneGuide = {
  href: '/guides/best-cloud-phones',
  label: { en: 'Best cloud phones for TikTok and multiple accounts' },
};
const comparisonLink = {
  href: '/guides/adspower-vs-gologin-vs-multilogin-vs-dolphin-anty',
  label: { en: 'AdsPower vs GoLogin vs Multilogin vs Dolphin Anty' },
};

export const getServiceContextualGuideLinks = (offer, language = 'ru') => [
  ...(language === 'en' && ['sms-hero', 'sms-fast', 'sms-pool', 'sms-grizzly', 'sms-tiger', 'sms-365', 'sms-numera'].includes(offer.id) ? [smsGuide] : []),
  ...(language === 'en' && ['p1', 'p3', 'p4', 'p9', 'p8', 'p7', 'p10'].includes(offer.id) ? [residentialGuide, ispGuide] : []),
  ...(language === 'en' && ['p3', 'p1', 'p4', 'p6', 'p2', 'p9', 'p7', 'p10'].includes(offer.id) ? [cryptoProxyGuide] : []),
  ...(language === 'en' && ['ant-adspower', 'ant-gologin', 'ant-multilogin', 'ant-dolphin'].includes(offer.id) ? [comparisonLink] : []),
  ...(language === 'en' && ['ant-gologin', 'ant-gologin-mobile'].includes(offer.id) ? [goLoginGuide] : []),
  ...(language === 'en' && ['ant-vmos-cloud', 'ant-duoplus', 'ant-morelogin-mobile'].includes(offer.id) ? [cloudPhoneGuide] : []),
  ...(serviceContextualGuideLinks[offer.id] || []),
  ...(offer.subCategory === 'VPN' && /\b(?:happ|incy)\b/i.test(JSON.stringify([offer.description, offer.editorial, offer.details])) ? [happRoutingGuideLink] : []),
].filter(link => !offer.editorial?.links?.some(item => item.href === link.href));

export const sectionContextualGuideLinks = {
  '/account-shop/podpiski-neyrosetey': [{
    href: '/ai',
    label: { ru: 'Если не хочется покупать подписку, есть агрегаторы нейросетей с оплатой рублями', en: 'Instead of a subscription, try AI aggregators and APIs', es: 'Instead of a subscription, try AI aggregators with RUB payments', zh: 'Instead of a subscription, try AI aggregators with RUB payments', ko: 'Instead of a subscription, try AI aggregators with RUB payments' },
  }],
  '/crypto-exchange': [{
    href: '/guides/exchange-uids-addresses',
    label: { ru: 'Где найти UID и адрес на бирже', en: 'Where to find your exchange UID and deposit address' },
  }],
};

export const getSectionContextualGuideLinks = (route, subFilter, language = 'ru') => [
  ...(route === '/sms-activators' && language === 'en' ? [smsGuide] : []),
  ...(route === '/proxy-vpn' && language === 'en' ? [residentialGuide, ispGuide, cryptoProxyGuide, {
    href: '/guides/mobile-ip-airplane-mode', label: { en: 'How to change your IP with airplane mode on a phone and PC' },
  }] : []),
  ...(language === 'en' && ['/antidetect', '/antidetect/kakoy-vybrat'].includes(route) ? [comparisonLink] : []),
  ...(language === 'en' && route === '/antidetect' ? [goLoginGuide, cloudPhoneGuide] : []),
  ...(sectionContextualGuideLinks[route] || []),
  ...(route === '/proxy-vpn' && (subFilter === undefined || subFilter === 'VPN') ? [happRoutingGuideLink, vpn4gGuideLink] : []),
];
