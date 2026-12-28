const hiddenEnglishCategories = new Set(['Cards', 'Social']);
const hiddenEnglishOffers = new Set(['ai-syntx', 'ai-polza', 'ai-omnirouter', 'vps-macloud', 'guide-rf-numbers', 'guide-foreign-cards']);
const hiddenEnglishRoutes = /^\/(?:foreign-cards|social-boost)(?:\/|$)/;
const hiddenEnglishShortcuts = new Set(['/ai/syntx', '/ai/polza-ai', '/ai/omnirouter', '/vps/macloud', '/crypto-exchange/qr-sbp']);
const englishOrder = {
  Stores: ['st-dark', 'st1', 'st-ggsel', 'st-plati', 'st-lzt', 'st-funpay'],
  VPS: ['vps-aeza', 'vps-spacecore', 'vps-vdsina', 'vps-xorek'],
};

export const localizeOffer = (offer, language) => {
  if (language !== 'en' || !offer) return offer;
  if (offer.enUrl) return { ...offer, url: offer.enUrl };
  if (offer.id === 'vps-aeza') return { ...offer, name: 'Aeza' };
  return offer;
};

const englishListingsOnly = new Set(['guide-best-isp-proxies', 'guide-buy-proxies-with-crypto', 'guide-gologin-alternatives', 'guide-best-cloud-phones']);
export const isGuideVisible = (guide, language) => {
  if (englishListingsOnly.has(guide?.id)) return language === 'en';
  return guide?.enOnly ? language !== 'ru' : language !== 'en' || Boolean(guide?.hasEnglish);
};
export const isCatalogCategoryVisible = (category, language) => language !== 'en' || !hiddenEnglishCategories.has(category);
export const isCatalogOfferVisible = (offer, language) => isCatalogCategoryVisible(offer.category, language)
  && (language !== 'en' || (!hiddenEnglishOffers.has(offer.id) && !(offer.category === 'Stores' && offer.subCategory === 'Bot')));
/** @template {{ id: string, category: string, subCategory?: string }} T
 * @param {T[]} offers
 * @param {string} language
 */
export const getVisibleCatalogOffers = (offers, language) => {
  const visible = offers.filter(offer => isCatalogOfferVisible(offer, language));
  if (language !== 'en') return visible;
  for (const [category, order] of Object.entries(englishOrder)) {
    const rank = new Map(order.map((id, index) => [id, index]));
    const group = visible.filter(offer => offer.category === category)
      .sort((a, b) => (rank.get(a.id) ?? order.length) - (rank.get(b.id) ?? order.length));
    let index = 0;
    visible.forEach((offer, slot) => {
      if (offer.category === category) visible[slot] = localizeOffer(group[index++], language);
    });
  }
  return visible;
};
export const isCatalogRouteVisible = (route, language) => {
  if (language !== 'en') return true;
  const path = route.replace(/^\/en(?=\/|$)/, '');
  return !hiddenEnglishRoutes.test(path) && !hiddenEnglishShortcuts.has(path);
};
export const isCatalogFilterVisible = (filter, language) => language !== 'en' || (filter !== 'USDTQR' && filter !== 'Bot');

const russianPayment = /\b(?:SBP|Mir|RUB|rubles?|Russian (?:bank )?cards?|RU cards?)\b|СБП|Мир|₽/i;
export const catalogPaymentText = (text, language, offerId = '') => {
  if (offerId === 'steam-antarctic' && language !== 'ru') return 'USDT';
  if (language !== 'en' || !text || !russianPayment.test(text)) return text;
  return text.replace(/\bRUB\/(?=[A-Z]{3}\b)/g, '').split(/[,;]\s*|\s+or\s+/i)
    .map(option => option.trim()).filter(option => option && !russianPayment.test(option)).join(', ');
};

export const localizePageTitle = (title, language) => language === 'en'
  ? title.replace(/ \| Hopscup Tools$/, ' | Hopscup') : title;
