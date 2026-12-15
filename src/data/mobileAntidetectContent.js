import mobileAntidetectArticle from './mobileAntidetectArticle.json' with { type: 'json' };
import english from './mobileAntidetectEnglish.json' with { type: 'json' };
import { createOfferGuideContent } from './offerGuideContent.js';

export { mobileAntidetectArticle };

export const mobileAntidetectEnglish = {
  ...mobileAntidetectArticle,
  ...english,
  video: { ...mobileAntidetectArticle.video, caption: english.videoCaption },
  videoPoster: { ...mobileAntidetectArticle.videoPoster, alt: english.title },
  catalogCover: { ...mobileAntidetectArticle.catalogCover, alt: english.title },
};

export const createMobileAntidetectContent = (offers, language = 'ru') => createOfferGuideContent(
  language === 'ru' ? mobileAntidetectArticle : mobileAntidetectEnglish,
  offers,
  'mobile antidetect article',
  language === 'ru' ? '' : '/en',
);
