import source from '../data/ResidentialProxiesArticle.json';
import type {ArticleServiceOffer} from '../lib/articleServiceTracking';
import {AntidetectOverviewGuideArticle} from './AntidetectOverviewGuideArticle';

export default function ResidentialProxiesArticle({offers, language}: {offers: ArticleServiceOffer[]; language: string}) {
  return <AntidetectOverviewGuideArticle source={source} offers={offers} language={language} />;
}
