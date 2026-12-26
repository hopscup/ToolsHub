import source from '../data/antidetectComparison.json';
import type {ArticleServiceOffer} from '../lib/articleServiceTracking';
import {AntidetectOverviewGuideArticle} from './AntidetectOverviewGuideArticle';

export default function AntidetectComparisonArticle({offers, language}: {offers: ArticleServiceOffer[]; language: string}) {
  return <AntidetectOverviewGuideArticle source={source} offers={offers} language={language} />;
}
