import { getServiceEditorialSections, splitServiceText, splitServiceParagraphs } from '../data/servicePresentation.js';
import { getExternalLinkRel } from '../lib/externalLinks.js';

type EditorialOffer = { editorial?: { inlineLinks?: object; capabilities?: object; pricing?: object; pricingIntro?: object; pricingOutro?: object; payment?: object; gettingStarted?: object; telegramFallback?: object } };

export const ServiceRichText = ({ text, offer, language }: { text: string; offer: EditorialOffer; language: string }) => <span>{splitServiceText(text, offer, language).map((part, index) => part.href
  ? <a key={index} href={`${part.href.startsWith('/') && language !== 'ru' ? '/' + language : ''}${part.href}`} {...(part.href.startsWith('http') ? { target: '_blank', rel: getExternalLinkRel(part.href) } : {})} className="font-bold text-brand-purple underline underline-offset-4 hover:text-white">{part.text}</a>
  : part.strong ? <strong key={index}>{part.text}</strong> : <span key={index}>{part.text}</span>)}</span>;

export const ServiceParagraphs = ({ text, offer, language, className = '' }: { text: string; offer: EditorialOffer; language: string; className?: string }) => <div data-service-paragraphs className={`space-y-4 ${className}`}>
  {splitServiceParagraphs(text).map((paragraph, index) => <p key={index}><ServiceRichText text={paragraph} offer={offer} language={language} /></p>)}
</div>;

export const ServiceEditorialSections = ({ offer, language }: { offer: EditorialOffer; language: string }) => <>
  {getServiceEditorialSections(offer, language).map(section => {
    const List = section.ordered ? 'ol' : 'ul';
    return <section key={section.key} data-editorial-section={section.key} className="space-y-3">
      <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-purple">{section.heading}</h3>
      {section.intro && <p className="text-sm leading-7 text-white/70"><ServiceRichText text={section.intro} offer={offer} language={language} /></p>}
      <List className={`space-y-3 pl-5 text-sm leading-7 text-white/70 marker:text-brand-purple ${section.ordered ? 'list-decimal' : 'list-disc'}`}>
        {section.items.map((text, i) => <li key={i}><ServiceRichText text={text} offer={offer} language={language} /></li>)}
      </List>
      {section.outro && <p className="text-sm leading-7 text-white/70"><ServiceRichText text={section.outro} offer={offer} language={language} /></p>}
    </section>;
  })}
</>;
