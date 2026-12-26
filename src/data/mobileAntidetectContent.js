import mobileAntidetectArticle from './mobileAntidetectArticle.json' with { type: 'json' };
import english from './mobileAntidetectEnglish.json' with { type: 'json' };
import { createOfferGuideContent, guideBlocksForLanguage } from './offerGuideContent.js';

export { mobileAntidetectArticle };

const englishCover = {
  src: '/article/mobile-antidetect/en/cover.webp', previewSrc: '/article/mobile-antidetect/en/preview.webp',
  width: 1280, height: 720, alt: 'Antidetect farm on your phone in 2026: three phones with several copies of Chrome, Telegram and TikTok',
};

export const mobileAntidetectEnglish = {
  ...mobileAntidetectArticle,
  ...english,
  video: { ...mobileAntidetectArticle.video, caption: english.videoCaption },
  cover: englishCover,
  videoPoster: englishCover,
  catalogCover: { ...englishCover, src: englishCover.previewSrc, width: 640, height: 360 },
};

export const createMobileAntidetectContent = (offers, language = 'ru') => createOfferGuideContent(
  language === 'ru' ? mobileAntidetectArticle : { ...mobileAntidetectEnglish, blocks: guideBlocksForLanguage(mobileAntidetectEnglish.blocks, language) },
  offers,
  'mobile antidetect article',
  language === 'ru' ? '' : '/en',
);
