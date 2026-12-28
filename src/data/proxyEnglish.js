import copyById from './proxyEnglish.json' with { type: 'json' };

const withEnglishFallback = (value, en) => ({ ...value, en, es: en, zh: en, ko: en });

export const withProxyEnglishMetadata = (metadata, id) => {
  const copy = copyById[id];
  if (!copy) return metadata;
  return {
    ...metadata,
    title: withEnglishFallback(metadata.title, copy.title),
    description: withEnglishFallback(metadata.description, copy.description),
  };
};

const replaceLine = (lines, before, after) => {
  if (lines.filter(line => line === before).length !== 1) throw Error(`Expected one proxy editorial line: ${before}`);
  return after ? lines.map(line => line === before ? after : line) : lines.filter(line => line !== before);
};

const toEnglishLink = ({ href, label }) => ({ href, label: { en: label } });

export const withProxyEnglish = offer => {
  const copy = copyById[offer.id];
  if (!copy) return offer;
  const editorial = {
    ...offer.editorial,
    title: withEnglishFallback(offer.editorial.title, copy.title),
    seoDescription: withEnglishFallback(offer.editorial.seoDescription || offer.editorial.description, copy.description),
  };
  const set = (key, en) => {
    const ru = editorial[key]?.ru ?? editorial[key]?.en ?? (Array.isArray(en) ? [] : '');
    editorial[key] = withEnglishFallback({ ru }, en);
  };
  const replace = (key, before, after) => set(key, replaceLine(editorial[key].en, before, after));
  const append = (key, line) => set(key, [...(editorial[key]?.en || []), line]);
  let description = offer.description;

  if (copy.editorial) {
    const { links, ...fields } = copy.editorial;
    for (const [key, en] of Object.entries(fields)) set(key, en);
    editorial.linksByLanguage = { en: links.map(toEnglishLink) };
  } else if (offer.id === 'p6') {
    replace('capabilities', '20+ countries. Russia is the cheapest location; Poland is my usual European choice for crypto work.', '50+ countries. Poland is my usual European choice for crypto work, and Russia is the cheapest location.');
  } else if (offer.id === 'p4') {
    replace('pricing', 'IPv4 starts at roughly $1 per IP per month, ISP at $2 and residential traffic at $3 per GB.', 'Dedicated IPv4 starts from about $0.5-1 per IP per month, ISP at $3 a month for one US IP or $2.60 for a German one, residential from $3.5 per GB for small volumes and down to $1.45 per GB in bulk, mobile from $10.');
    append('considerations', 'There is no free trial, but you can ask for a refund or replacement within 24 hours of getting the proxies.');
  } else if (offer.id === 'p3') {
    replace('capabilities', '200+ countries.', '190+ countries.');
    replace('capabilities', 'Payment by foreign card or crypto.', 'Payment by card, Apple Pay, Google Pay or crypto.');
    replace('bestFor', 'Paying by foreign card or crypto.');
    set('gettingStarted', editorial.gettingStarted.en.map(line => line.replace('foreign card', 'card')));
    set('verdict', editorial.verdict.en.replace('foreign card', 'card'));
    set('inlineLinks', editorial.inlineLinks.en.filter(link => !link.href.startsWith('/foreign-cards')));
    description = withEnglishFallback(description, description.en.replace('foreign card', 'card'));
    append('pricing', 'Mobile proxies with unlimited traffic cost from $4 a day or $55 a month, with IP rotation by timer or button.');
  } else if (offer.id === 'p1') {
    replace('considerations', 'Russian cards are not accepted. You need crypto or a foreign card; I use Zarub for services like this.', 'Payment is by Visa, PayPal or crypto.');
    replace('capabilities', 'Crypto or foreign-card payments.', 'Visa, PayPal and 100+ cryptocurrencies.');
    replace('pricing', 'Datacenter IPv4 costs around $1-2 per IP per month; ISP is a little more.', 'Datacenter IPv4 from $1.20, ISP from $2 a month, residential from $2 per GB, mobile from $4 a day. There is a free residential trial.');
    replace('gettingStarted', 'Register through the link and deposit at least $5 using crypto or a foreign card.', 'Register through the link and deposit at least $5 using crypto, Visa or PayPal.');
    set('verdict', editorial.verdict.en.replace('crypto or a foreign card', 'crypto, Visa or PayPal'));
  }
  return { ...offer, description, editorial };
};
