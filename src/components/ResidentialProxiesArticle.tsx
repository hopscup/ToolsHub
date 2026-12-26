import source from '../data/ResidentialProxiesArticle.json';
import type {ArticleServiceOffer} from '../lib/articleServiceTracking';
import {AntidetectOverviewGuideArticle} from './AntidetectOverviewGuideArticle';

export default function ResidentialProxiesArticle({offers}: {offers: ArticleServiceOffer[]}) {
  return <AntidetectOverviewGuideArticle source={source} offers={offers} language="en" />;
}
