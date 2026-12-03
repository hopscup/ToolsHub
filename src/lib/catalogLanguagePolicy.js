const hiddenEnglishCategories = new Set(['Cards', 'Social']);
const hiddenEnglishOffers = new Set(['ai-syntx', 'ai-polza', 'vps-macloud', 'guide-rf-numbers', 'guide-foreign-cards']);
const hiddenEnglishRoutes = /^\/(?:foreign-cards|social-boost)(?:\/|$)/;
const hiddenEnglishShortcuts = new Set(['/ai/syntx', '/ai/polza-ai', '/vps/macloud', '/crypto-exchange/qr-sbp']);

export const isCatalogCategoryVisible = (category, language) => language !== 'en' || !hiddenEnglishCategories.has(category);
export const isCatalogOfferVisible = (offer, language) => isCatalogCategoryVisible(offer.category, language)
  && (language !== 'en' || !hiddenEnglishOffers.has(offer.id));
export const isCatalogRouteVisible = (route, language) => {
  if (language !== 'en') return true;
  const path = route.replace(/^\/en(?=\/|$)/, '');
  return !hiddenEnglishRoutes.test(path) && !hiddenEnglishShortcuts.has(path);
};
export const isCatalogFilterVisible = (filter, language) => language !== 'en' || filter !== 'USDTQR';

const russianPayment = /\b(?:SBP|Mir|RUB|rubles?|Russian (?:bank )?cards?|RU cards?)\b|СБП|Мир|₽/i;
export const catalogPaymentText = (text, language) => {
  if (language !== 'en' || !text || !russianPayment.test(text)) return text;
  return text.replace(/\bRUB\/(?=[A-Z]{3}\b)/g, '').split(/[,;]\s*|\s+or\s+/i)
    .map(option => option.trim()).filter(option => option && !russianPayment.test(option)).join(', ');
};

export const localizePageTitle = (title, language) => language === 'en'
  ? title.replace(/ \| Hopscup Tools$/, ' | Hopscup') : title;
