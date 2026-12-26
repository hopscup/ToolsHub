import smsAlternatives from './SmsAlternativesArticle.json' with { type: 'json' };
import residentialProxies from './ResidentialProxiesArticle.json' with { type: 'json' };
import { antidetectOverviewArticles } from './antidetectOverviewContent.js';

export const serviceOverviewArticles = [smsAlternatives, residentialProxies, ...antidetectOverviewArticles];
