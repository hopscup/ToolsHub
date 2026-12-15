import source from '../data/freeAntidetectArticle.json';
import type {ArticleServiceOffer} from '../lib/articleServiceTracking';
import {AntidetectOverviewGuideArticle} from './AntidetectOverviewGuideArticle';
export const FreeAntidetectGuideArticle = ({offers, language}: {offers: ArticleServiceOffer[]; language: string}) =>
  <AntidetectOverviewGuideArticle source={source} offers={offers} language={language} />;
