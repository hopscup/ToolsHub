import freeAntidetectArticle from './freeAntidetectArticle.json' with { type: 'json' };
import english from './freeAntidetectEnglish.json' with { type: 'json' };
import shardxReviewArticle from './shardxReviewArticle.json' with { type: 'json' };
import { createOfferGuideContent, guideBlocksForLanguage } from './offerGuideContent.js';

import comparison from './antidetectComparison.json' with { type: 'json' };

export { comparison, freeAntidetectArticle, shardxReviewArticle };
export const antidetectOverviewArticles = [comparison, freeAntidetectArticle, shardxReviewArticle];

const englishCover = {
  src: '/article/free-antidetect/en/cover.webp', previewSrc: '/article/free-antidetect/en/preview.webp',
  width: 1280, height: 720, alt: 'Free antidetect browsers in 2026: Dolphin, AdsPower, GoLogin, ShardX and Donut',
};

export const freeAntidetectEnglish = {
  ...freeAntidetectArticle,
  ...english,
  video: { ...freeAntidetectArticle.video, caption: english.videoCaption },
  cover: englishCover,
  catalogCover: { ...englishCover, src: englishCover.previewSrc, width: 640, height: 360 },
};

export const createAntidetectOverviewContent = (source, offers, language = 'ru') => {
  const translated = language !== 'ru' && source.id === freeAntidetectArticle.id;
  return createOfferGuideContent(
    translated ? freeAntidetectEnglish : { ...source, blocks: guideBlocksForLanguage(source.blocks, source.enOnly && language === 'ru' ? 'en' : language) },
    offers,
    'antidetect overview article',
    translated || source.enOnly ? '/en' : '',
  );
};
