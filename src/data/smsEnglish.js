import copyById from './smsEnglish.json' with { type: 'json' };

const withEnglishFallback = (localized, en) => ({ ...localized, en, es: en, zh: en, ko: en });
const ruOnlyLinks = new Set(['/guides/claude-iz-rossii-bez-bana', '/guides/mnogo-rf-nomerov']);

export const withSmsEnglish = page => {
  const copy = copyById[page.id];
  if (!copy) {
    if (page.id !== 'sms-hero' && page.id !== 'sms-fast') return page;
    const links = page.editorial.links.filter(({ href }) => !ruOnlyLinks.has(href));
    return { ...page, editorial: { ...page.editorial, linksByLanguage: { en: links } } };
  }
  const { links, ...fields } = copy.editorial;
  return {
    ...page,
    title: withEnglishFallback(page.title, copy.title),
    description: withEnglishFallback(page.description, copy.description),
    editorial: {
      ...page.editorial,
      ...Object.fromEntries(Object.entries(fields).map(([field, en]) => [field, withEnglishFallback({
        ru: page.editorial[field]?.ru ?? page.editorial[field]?.en ?? (Array.isArray(en) ? [] : ''),
      }, en)])),
      linksByLanguage: { en: links.map(({ href, label }) => ({ href, label: { en: label } })) },
    },
  };
};
