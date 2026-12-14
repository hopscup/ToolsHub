import copyById from './storeEnglish.json' with { type: 'json' };

const withEnglishFallback = (localized, en) => ({ ...localized, en, es: en, zh: en, ko: en });
const editorialFields = ['description', 'capabilities', 'pricing', 'bestFor', 'considerations', 'gettingStarted', 'verdict'];

export const withStoreEnglish = page => {
  const copy = copyById[page.id];
  if (!copy && page.id !== 'st-dark') return page;
  const editorial = { ...page.editorial };
  for (const field of editorialFields) {
    const en = copy ? copy.editorial[field] : editorial[field].en;
    editorial[field] = withEnglishFallback(editorial[field] ?? { ru: [] }, en);
  }
  if (copy) {
    editorial.linksByLanguage = { en: copy.editorial.links.map(({ href, label }) => ({ href, label: { en: label } })) };
  }
  return {
    ...page,
    title: withEnglishFallback(page.title, copy?.title ?? page.title.en),
    description: withEnglishFallback(page.description, copy?.description ?? page.description.en),
    editorial,
  };
};
