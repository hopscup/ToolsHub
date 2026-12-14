const hiddenEnglishCategories = new Set(['Cards', 'Social']);
const hiddenEnglishOffers = new Set(['ai-syntx', 'ai-polza', 'ai-omnirouter', 'vps-macloud', 'guide-rf-numbers', 'guide-foreign-cards']);
const hiddenEnglishRoutes = /^\/(?:foreign-cards|social-boost)(?:\/|$)/;
const hiddenEnglishShortcuts = new Set(['/ai/syntx', '/ai/polza-ai', '/ai/omnirouter', '/vps/macloud', '/crypto-exchange/qr-sbp']);
const englishStoreOrder = ['st-dark', 'st1', 'st-ggsel', 'st-plati', 'st-lzt', 'st-funpay'];
const englishStoreRank = new Map(englishStoreOrder.map((id, rank) => [id, rank]));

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
  const rank = offer => englishStoreRank.get(offer.id) ?? englishStoreOrder.length;
  const stores = visible.filter(offer => offer.category === 'Stores').sort((a, b) => rank(a) - rank(b));
  let index = 0;
  return visible.map(offer => offer.category === 'Stores' ? stores[index++] : offer);
};
export const isCatalogRouteVisible = (route, language) => {
  if (language !== 'en') return true;
  const path = route.replace(/^\/en(?=\/|$)/, '');
  return !hiddenEnglishRoutes.test(path) && !hiddenEnglishShortcuts.has(path);
};
export const isCatalogFilterVisible = (filter, language) => language !== 'en' || (filter !== 'USDTQR' && filter !== 'Bot');

const russianPayment = /\b(?:SBP|Mir|RUB|rubles?|Russian (?:bank )?cards?|RU cards?)\b|СБП|Мир|₽/i;
export const catalogPaymentText = (text, language) => {
  if (language !== 'en' || !text || !russianPayment.test(text)) return text;
  return text.replace(/\bRUB\/(?=[A-Z]{3}\b)/g, '').split(/[,;]\s*|\s+or\s+/i)
    .map(option => option.trim()).filter(option => option && !russianPayment.test(option)).join(', ');
};

export const localizePageTitle = (title, language) => language === 'en'
  ? title.replace(/ \| Hopscup Tools$/, ' | Hopscup') : title;
