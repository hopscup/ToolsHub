import { cryptoQrLanding } from '../data/antarcticWallet.js';

const localized = (ru, en) => ({ ru, en, es: en, zh: en, ko: en });

// QR is a cross-category selection, not another exchange or a duplicate service.
export const getQrOffers = offers => cryptoQrLanding.items.map(name => {
  const route = cryptoQrLanding.serviceLinks[name];
  const category = route.startsWith('/foreign-cards/') ? 'Cards' : 'Crypto';
  return offers.find(offer => offer.category === category && offer.slug === route.split('/').pop());
});

const qrTileDetails = {
  zarub: {
    countries: localized('Таиланд, Вьетнам, Филиппины, Бразилия, Аргентина, Боливия, Колумбия, Парагвай, Перу, Кения, Танзания, Уганда, ЮАР', 'Thailand, Vietnam, Philippines, Brazil, Argentina, Bolivia, Colombia, Paraguay, Peru, Kenya, Tanzania, Uganda, South Africa'),
    fee: localized('Итог видно до оплаты', 'Total shown before you pay'),
    kyc: localized('Нет данных', 'No data'),
    limit: localized('Нет данных', 'No data'),
  },
  'pgon-exchange': {
    countries: localized('РФ, Таиланд, Вьетнам, Индонезия и другие', 'Russia, Thailand, Vietnam, Indonesia and others'),
  },
};

export const getQrTileDetails = offer => ({ ...offer.qrDetails, ...qrTileDetails[offer.id] });
