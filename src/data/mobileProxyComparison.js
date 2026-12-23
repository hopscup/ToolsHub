import {articleFallbackContent, mobileProxyMeta, mobileProxyEnglishMeta, mobileProxyCopy, mobileProxyProviders, mobileProxyChecklist} from './articleFallbackContent.js';
import englishCopy from './mobileProxyEnglish.json' with {type: 'json'};

const ruLabels = {
  "short": "Если совсем коротко",
  "prices": "Цены и условия",
  "table": "Три сервиса в одной таблице",
  "method": "Как я сравнивал варианты",
  "pick": "Мой выбор",
  "choose": "Какой сервис выбрать",
  "cost": "Сколько выйдет",
  "when": "Когда мобильный прокси выгоден",
  "country": "Какое гео брать",
  "types": "Mobile, Residential или IPv4",
  "before": "Перед оплатой",
  "checks": "Что проверить в тарифе",
  "after": "После покупки",
  "steps": "Как подключить и сменить IP",
  "strengths": "Сильные стороны",
  "limitations": "Что учитывать",
  "review": "Больше про тарифы и оплату в",
  "mobile": "Мобильный тариф имеет смысл",
  "ipv4": "Лучше остаться на IPv4",
  "airplane": "Для пары аккаунтов вместо покупки можно попробовать",
  "of": "из",
  "go": "Перейти"
};

export function getMobileProxyComparison(offers, english) {
  if (!english) return {
    article: articleFallbackContent.mobile, meta: mobileProxyMeta, labels: ruLabels,
    providers: mobileProxyProviders, copy: mobileProxyCopy, checklist: mobileProxyChecklist,
  };

  const {article, labels, copy, checklist} = englishCopy;
  const providers = englishCopy.providers.map(provider => {
    const offer = offers.find(item => item.id === provider.id);
    if (!offer?.url) throw new Error('Missing mobile proxy offer: ' + provider.id);
    const {name, logoUrl: logo, url, promoCode, promoDiscount} = offer;
    return {...provider, name, logo, url, promoCode, promoDiscount: promoDiscount.en || promoDiscount.ru};
  });
  return {
    article: {...article, title: mobileProxyEnglishMeta.heading, intro: mobileProxyEnglishMeta.intro, sections: []},
    meta: mobileProxyEnglishMeta, labels, providers, copy,
    checklist: {...checklist, items: checklist.items.map((text, i) => [
      {text: providers[i].name, href: providers[i].url}, {text},
    ])},
  };
}
