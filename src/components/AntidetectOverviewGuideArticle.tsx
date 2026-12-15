import { createAntidetectOverviewContent } from '../data/antidetectOverviewContent.js';
import { trackArticleService } from '../lib/articleServiceTracking';
import type { ArticleServiceOffer } from '../lib/articleServiceTracking';
import { ImportedGuideArticle } from './ImportedGuideArticle';
import type { ArticleData } from './ImportedGuideArticle';

export const AntidetectOverviewGuideArticle = ({ source, offers, language = 'ru' }: {
  source: object; offers: ArticleServiceOffer[]; language?: string;
}) => {
  const { article, checklist } = createAntidetectOverviewContent(source, offers, language);
  const english = language !== 'ru';
  return <ImportedGuideArticle
    data={article as ArticleData} title={article.title} description={article.intro}
    english={english} eyebrow={english ? 'Hopscup guide' : 'Гайд Hopscup'} headingIds={article.headingIds} sourceAnchors={{}} related={[]}
    checklist={checklist} onServiceClick={(href, placement) => trackArticleService(offers, href, placement)}
  />;
};
