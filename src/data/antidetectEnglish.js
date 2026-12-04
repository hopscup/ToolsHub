import copyById from './antidetectEnglish.json' with { type: 'json' };

const withEnglishFallback = (localized, en) => ({ ...localized, en, es: en, zh: en, ko: en });

export const withAntidetectEnglishMetadata = (metadata, id) => {
  const copy = copyById[id];
  if (!copy) return metadata;
  return {
    ...metadata,
    title: withEnglishFallback(metadata.title, copy.title),
    description: withEnglishFallback(metadata.description, copy.description),
  };
};

export const withAntidetectEnglish = page => {
  const copy = copyById[page.id];
  if (!copy) return page;
  const metadata = withAntidetectEnglishMetadata(page, page.id);
  if (page.id === 'ant-gologin-mobile') {
    const considerations = page.editorial.considerations;
    const en = considerations.en.filter(line => line !== 'I needed a VPN to register.');
    return { ...metadata, editorial: {
      ...page.editorial, considerations: withEnglishFallback(considerations, en),
    } };
  }
  if (!copy.editorial) return metadata;
  const { links, ...fields } = copy.editorial;
  return {
    ...metadata,
    editorial: {
      ...page.editorial,
      ...Object.fromEntries(Object.entries(fields).map(([field, en]) =>
        [field, withEnglishFallback({
          ru: page.editorial[field]?.ru ?? page.editorial[field]?.en ?? (Array.isArray(en) ? [] : ''),
        }, en)])),
      linksByLanguage: { en: links.map(({ href, label }) => ({ href, label: { en: label } })) },
    },
  };
};
