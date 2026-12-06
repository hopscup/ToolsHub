import { createClaudeDesktopContent } from '../data/claudeDesktopContent.js';
import { trackArticleService } from '../lib/articleServiceTracking';
import type { ArticleServiceOffer } from '../lib/articleServiceTracking';
import { ImportedGuideArticle } from './ImportedGuideArticle';
import type { ArticleData } from './ImportedGuideArticle';

export const ClaudeDesktopGuideArticle = ({ offers }: { offers: ArticleServiceOffer[] }) => {
  const { article } = createClaudeDesktopContent(offers);
  const headingIds: Record<string, string> = article.headingIds;
  return <ImportedGuideArticle
    data={article as ArticleData}
    title={article.title}
    description={article.intro}
    headingIds={headingIds}
    sourceAnchors={Object.fromEntries(Object.values(headingIds).map(id => [`#${id}`, id]))}
    eyebrow="Гайд Hopscup"
    related={[]}
    onServiceClick={(href, placement) => trackArticleService(offers, href, placement)}
  />;
};
