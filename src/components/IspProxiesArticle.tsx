import source from '../data/IspProxiesArticle.json';
import type {ArticleServiceOffer} from '../lib/articleServiceTracking';
import {AntidetectOverviewGuideArticle} from './AntidetectOverviewGuideArticle';

export default function IspProxiesArticle({offers, language}: {offers: ArticleServiceOffer[]; language: string}) {
  return <AntidetectOverviewGuideArticle source={source} offers={offers} language={language} />;
}
