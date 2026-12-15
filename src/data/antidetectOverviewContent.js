import freeAntidetectArticle from './freeAntidetectArticle.json' with { type: 'json' };
import english from './freeAntidetectEnglish.json' with { type: 'json' };
import shardxReviewArticle from './shardxReviewArticle.json' with { type: 'json' };
import { createOfferGuideContent } from './offerGuideContent.js';

export { freeAntidetectArticle, shardxReviewArticle };
export const antidetectOverviewArticles = [freeAntidetectArticle, shardxReviewArticle];

export const freeAntidetectEnglish = {
  ...freeAntidetectArticle,
  ...english,
  video: { ...freeAntidetectArticle.video, caption: english.videoCaption },
  cover: { ...freeAntidetectArticle.cover, alt: english.title },
  catalogCover: { ...freeAntidetectArticle.catalogCover, alt: english.title },
};

export const createAntidetectOverviewContent = (source, offers, language = 'ru') => {
  const translated = language !== 'ru' && source.id === freeAntidetectArticle.id;
  return createOfferGuideContent(
    translated ? freeAntidetectEnglish : source,
    offers,
    'antidetect overview article',
    translated ? '/en' : '',
  );
};
