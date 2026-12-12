import content from '../data/antigravityArticle.json';
import { antigravityMeta } from '../data/antigravityMeta.js';
import { ImportedGuideArticle } from './ImportedGuideArticle';
import type { ArticleData } from './ImportedGuideArticle';

const article = { ...antigravityMeta, ...content, sourceUrl: '' };
const sourceAnchors = Object.fromEntries(Object.values(content.headingIds).map(id => [`#${id}`, id]));

export const AntigravityGuideArticle = () => (
  <ImportedGuideArticle
    data={article as ArticleData}
    title={article.title}
    description={article.intro}
    headingIds={content.headingIds}
    sourceAnchors={sourceAnchors}
    eyebrow="Гайд Hopscup"
    related={[]}
  />
);
