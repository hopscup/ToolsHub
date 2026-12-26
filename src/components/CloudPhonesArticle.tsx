import source from '../data/CloudPhonesArticle.json';
import type {ArticleServiceOffer} from '../lib/articleServiceTracking';
import {AntidetectOverviewGuideArticle} from './AntidetectOverviewGuideArticle';

export default function CloudPhonesArticle({offers}: {offers: ArticleServiceOffer[]}) {
  return <AntidetectOverviewGuideArticle source={source} offers={offers} language="en" />;
}
