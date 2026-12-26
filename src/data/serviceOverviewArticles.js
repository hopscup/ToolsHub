import gologinAlternatives from './GologinAlternativesArticle.json' with { type: 'json' };
import cloudPhones from './CloudPhonesArticle.json' with { type: 'json' };
import smsAlternatives from './SmsAlternativesArticle.json' with { type: 'json' };
import residentialProxies from './ResidentialProxiesArticle.json' with { type: 'json' };
import { antidetectOverviewArticles } from './antidetectOverviewContent.js';

export const serviceOverviewArticles = [gologinAlternatives, cloudPhones, smsAlternatives, residentialProxies, ...antidetectOverviewArticles];
