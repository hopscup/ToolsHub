import ispProxies from './IspProxiesArticle.json' with { type: 'json' };
import cryptoProxies from './CryptoProxiesArticle.json' with { type: 'json' };
import gologinAlternatives from './GologinAlternativesArticle.json' with { type: 'json' };
import cloudPhones from './CloudPhonesArticle.json' with { type: 'json' };
import smsAlternatives from './SmsAlternativesArticle.json' with { type: 'json' };
import residentialProxies from './ResidentialProxiesArticle.json' with { type: 'json' };
import { antidetectOverviewArticles } from './antidetectOverviewContent.js';

export const serviceOverviewArticles = [ispProxies, cryptoProxies, gologinAlternatives, cloudPhones, smsAlternatives, residentialProxies, ...antidetectOverviewArticles];
