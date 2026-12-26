import source from '../data/GologinAlternativesArticle.json';
import type {ArticleServiceOffer} from '../lib/articleServiceTracking';
import {AntidetectOverviewGuideArticle} from './AntidetectOverviewGuideArticle';

export default function GologinAlternativesArticle({offers}: {offers: ArticleServiceOffer[]}) {
  return <AntidetectOverviewGuideArticle source={source} offers={offers} language="en" />;
}
