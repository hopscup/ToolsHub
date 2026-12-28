import { ArticleToc } from './ArticleToc';
import { getExternalLinkRel } from '../lib/externalLinks.js';
import { guideTableAttributes } from '../lib/guideTable.js';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  Layers,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BackgroundParticles } from './BackgroundParticles';
import {readSiteTheme,themeButtonLabels,useSiteTheme} from './SiteTheme';
import {MobileNavigation} from './MobileNavigation';
import { ArticleLanguageLink } from './ArticleLanguageLink';
import { youtubeFarmGuideLink } from '../data/contextualGuideLinks.js';
import { ArticleSocialFooter } from './ArticleSocialFooter';
import { ArticleChecklist } from './ArticleChecklist';
import { ArticleImageLink } from './ArticleImageLink';
import { getProxyGuide } from '../data/proxyGuideContent.js';
import { trackAnalyticsEvent } from '../analytics';

type Provider = {
  id: string;
  name: string;
  logo: string;
  url: string;
  types: string;
  choice: string;
  note: string;
  promoCode?: string;
  promoDiscount?: string;
};

const ArticleScreenshot = ({ english, src, alt, caption, width, height, className = '' }: { english: boolean; src: string; alt: string; caption: string; width?: number; height?: number; className?: string }) => (
  <figure className={`my-8 min-w-0 ${className}`}>
    <ArticleImageLink english={english}
      src={src} alt={alt} caption={caption}
      className="block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition-colors hover:border-brand-purple/40"
    >
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
    </ArticleImageLink>
    <figcaption className="mt-3 text-xs font-semibold leading-5 text-white/40">{caption}</figcaption>
  </figure>
);

const OutboundButton = ({ provider, english }: { provider: Provider; english: boolean }) => (
  <a
    href={provider.url}
    target="_blank"
    rel={getExternalLinkRel(provider.url)}
    onClick={() => trackAnalyticsEvent('service_click', {
      service_name: provider.name,
      service_id: provider.id,
      category: 'Proxy',
      destination: 'website',
      link_url: provider.url,
      placement: 'article_cta',
      language: english ? 'en' : 'ru',
      promo_code: provider.promoCode,
      promo_discount: provider.promoDiscount,
    })}
    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-brand-purple"
  >
    {english ? 'Visit' : 'Перейти'}
    <ExternalLink className="h-4 w-4" />
  </a>
);

export const ProxyGuideArticle = ({ offers, language }: { offers: {id: string}[]; language: string }) => {
  const english = language !== 'ru';
  const { proxyProviders: providers, proxyCopy, proxyGuideMeta, proxyComparison, proxySetupContent,
    proxyTypes, proxyChecklist, proxyCatalogueCta, images, en } = getProxyGuide(offers, english, language);
  const tableAttrs = guideTableAttributes(english, english ? en.columns : []);
  const [copiedProvider, setCopiedProvider] = useState<string | null>(null);
  const copyPromo = async (provider: Provider, placement = 'article_card') => {
    if (!provider.promoCode) return;
    try {
      await navigator.clipboard.writeText(provider.promoCode);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = provider.promoCode;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    setCopiedProvider(provider.id);
    trackAnalyticsEvent('promo_copy', {
      service_name: provider.name, service_id: provider.id, category: 'Proxy',
      placement, language: english ? 'en' : 'ru', promo_code: provider.promoCode,
      promo_discount: provider.promoDiscount,
    });
    window.setTimeout(() => setCopiedProvider(current => current === provider.id ? null : current), 1800);
  };
  const [theme, setTheme] = useSiteTheme();

  useEffect(() => {
    document.documentElement.dataset.articleTheme = readSiteTheme();

    return () => {
      delete document.documentElement.dataset.articleTheme;
    };
  }, [theme]);

  const isLight = theme === 'light';

  return (
  <div
    data-article-theme={theme}
    className="proxy-guide-article relative min-h-screen overflow-hidden bg-bg-dark text-white selection:bg-brand-purple selection:text-white"
  >
    <div className="article-particles"><BackgroundParticles /></div>
    <div className="mesh-gradient" />

    <header className="article-header sticky top-0 z-40 border-b border-white/[0.07] bg-bg-dark/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href={english ? '/en' : '/'} aria-label="Hopscup's Tools Hub" className="flex items-center gap-3">
          <img src="/logo.webp" alt="Hopscup" className="h-10 w-10 rounded-xl border border-white/10 object-cover" />
          <span className="hidden font-display text-sm font-bold text-white/80 sm:block">Hopscup's Tools Hub</span>
        </a>
        <div className="site-header-actions flex items-center gap-2">
          <a href={english ? '/en/proxy-vpn' : '/proxy-vpn'} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold text-white/60 transition-colors hover:border-brand-purple/40 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            {english ? en.article.returnLabel : 'К сервисам'}
          </a>
          <button
            type="button"
            onClick={() => setTheme(isLight ? 'dark' : 'light')}
            {...themeButtonLabels(isLight, english)}
            className="article-theme-toggle inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition-colors hover:border-brand-purple/40 hover:text-brand-purple"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <ArticleLanguageLink />
          <MobileNavigation english={english} />
        </div>
      </div>
    </header>

    <main id="main-content" tabIndex={-1} className="relative z-10 pb-20">
      <section className="mx-auto max-w-5xl px-5 pb-12 pt-14 text-center md:px-8 md:pb-16 md:pt-20">
        <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-brand-purple/25 bg-brand-purple/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-brand-purple">
          <ShieldCheck className="h-4 w-4" />
          {english ? en.article.badge : 'Личный опыт Hopscup'}
        </div>
        <h1 className="mx-auto max-w-4xl font-display text-4xl font-black leading-[1.08] tracking-tight text-white md:text-6xl">
          {proxyGuideMeta.heading}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-white/55 md:text-lg">
          {proxyCopy.intro}
        </p>
        <div className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-3 text-xs font-bold text-white/45">
          <span className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2">IPv4</span>
          <span className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2">ISP</span>
          <span className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2">Residential</span>
          <span className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2">Mobile</span>
        </div>
        <ArticleImageLink english={english} src={proxyGuideMeta.cover.src} alt={proxyGuideMeta.cover.alt} className="mx-auto mt-8 block max-w-3xl overflow-hidden rounded-2xl border border-white/10">
          <img src={proxyGuideMeta.cover.src} alt={proxyGuideMeta.cover.alt} width={proxyGuideMeta.cover.width} height={proxyGuideMeta.cover.height} fetchPriority="high" decoding="async" className="block h-auto w-full" />
        </ArticleImageLink>
        {english && <p className="mt-5 text-xs font-semibold text-white/30">{en.article.updated}</p>}
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:px-8 lg:grid-cols-[220px_minmax(0,760px)] lg:justify-center">
        <ArticleToc items={english ? en.toc : [
              ['#korotko', 'Короткий ответ'],
              ['#types', 'Типы прокси'],
              ['#services', 'Сервисы'],
              ['#setup', 'Как подключить'],
              ['#cost', 'Что выгоднее'],
              ['#check', 'Как проверить IP'],
              ['#start', 'Коротко: что делать'],
            ].map(([href, label]) => ({ id: href.slice(1), label }))} english={english} />

        <article className="article-card min-w-0 rounded-[1.5rem] border border-white/[0.08] bg-[#0d0d0d]/90 px-5 py-7 shadow-2xl backdrop-blur-xl md:px-9 md:py-10">
          <section id="korotko" className="scroll-mt-28">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-purple">{english ? en.labels.short : 'Если совсем коротко'}</p>
            <h2 className="mt-3 font-display text-2xl font-black text-white md:text-3xl">{proxyCopy.shortHeading}</h2>
            <p className="mt-4 text-sm font-medium leading-7 text-white/65 md:text-base">
              {proxyCopy.short}
            </p>
          </section>

          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <h2 className="font-display text-2xl font-black text-white md:text-3xl">{english ? en.headings.comparison : 'Быстрое сравнение'}</h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/[0.08]">
              <table {...tableAttrs.table} className="w-full min-w-[620px] border-collapse text-left">
                <thead className="bg-white/[0.05] text-[10px] font-black uppercase tracking-wider text-white/35">
                  <tr {...tableAttrs.row}>
                    <th {...tableAttrs.heading} className="px-4 py-4">{english ? en.columns[0] : 'Сервис'}</th>
                    <th {...tableAttrs.heading} className="px-4 py-4">{english ? en.columns[1] : 'Типы'}</th>
                    <th {...tableAttrs.heading} className="px-4 py-4">{english ? en.columns[2] : 'Когда смотреть'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07] text-xs font-semibold text-white/60">
                  {providers.map((provider) => (
                    <tr {...tableAttrs.row} key={provider.name} className="transition-colors hover:bg-white/[0.025]">
                      <td {...tableAttrs.cell(0, provider.name)} className="px-4 py-4 font-bold text-white">
                        <a
                          href={provider.url}
                          target="_blank"
                          rel={getExternalLinkRel(provider.url)}
                          onClick={() => trackAnalyticsEvent('service_click', {
                            service_name: provider.name,
                            service_id: provider.id,
                            category: 'Proxy',
                            destination: 'website',
                            link_url: provider.url,
                            placement: 'article_table',
                            language: english ? 'en' : 'ru',
                            promo_code: provider.promoCode,
                            promo_discount: provider.promoDiscount,
                          })}
                          className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-purple"
                        >
                          {provider.name}
                          <ExternalLink className="h-3 w-3 opacity-50" />
                        </a>
                      </td>
                      <td {...tableAttrs.cell(1)} className="px-4 py-4">{provider.types}</td>
                      <td {...tableAttrs.cell(2)} className="px-4 py-4">{provider.choice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="types" className="mt-12 scroll-mt-28 border-t border-white/[0.08] pt-10">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-purple">{english ? en.labels.types : 'Не переплачиваем просто так'}</p>
            <h2 className="mt-3 font-display text-2xl font-black text-white md:text-3xl">{english ? en.headings.types : 'Какой тип прокси выбрать'}</h2>
            <div className="mt-6 space-y-3">
              {proxyTypes.map((type, index) => (
                <div key={type.name} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-purple/12 text-xs font-black text-brand-purple">{index + 1}</span>
                      <h3 className="font-display text-lg font-bold text-white">{type.name}</h3>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-white/30">{type.price}</span>
                  </div>
                  <p className="mt-4 text-sm font-medium leading-6 text-white/55">
                    {type.href ? <>{type.text.split(type.linkText)[0]}<a href={type.href} className="font-bold text-brand-purple underline underline-offset-4">{type.linkText}</a>{type.text.split(type.linkText)[1]}</> : type.text}
                  </p>
                  {type.guide && <a href={type.guide.href} className="mt-3 block text-sm font-bold text-brand-purple underline underline-offset-4">{type.guide.label}</a>}
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-white"><Layers className="h-4 w-4 text-brand-purple" /> {english ? en.headings.socks : 'SOCKS5 или HTTP'}</h3>
                <p className="mt-3 text-sm leading-6 text-white/50">{proxyCopy.socks}</p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-white"><Zap className="h-4 w-4 text-brand-purple" /> {english ? en.headings.ipv6 : 'Что насчет IPv6'}</h3>
                <p className="mt-3 text-sm leading-6 text-white/50">{proxyCopy.ipv6}</p>
              </div>
            </div>
          </section>

          <section id="services" className="mt-12 scroll-mt-28 border-t border-white/[0.08] pt-10">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-purple">{english ? en.labels.services : 'Мои варианты'}</p>
            <h2 className="mt-3 font-display text-2xl font-black text-white md:text-3xl">{english ? en.headings.services : 'Семь сервисов, которыми я пользуюсь'}</h2>
            <p className="mt-4 text-sm font-medium leading-7 text-white/55">
              {proxyCopy.services}
            </p>
            <div className="mt-7 space-y-4">
              {providers.map((provider, index) => (
                <section key={provider.name} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 md:p-6">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <img src={provider.logo} alt={provider.name} loading="lazy" decoding="async" className="h-14 w-14 shrink-0 rounded-xl border border-white/10 object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/25">{index + 1} {english ? 'of' : 'из'} {providers.length}</p>
                          <h3 className="mt-1 font-display text-xl font-black text-white">{provider.name}</h3>
                        </div>
                        <span className="rounded-lg border border-brand-purple/20 bg-brand-purple/[0.08] px-3 py-2 text-[10px] font-black uppercase tracking-wider text-brand-purple">{provider.choice}</span>
                      </div>
                      <p className="mt-4 text-sm font-medium leading-6 text-white/57">{provider.note}</p>
                      {provider.promoCode && (
                        <button type="button" onClick={() => void copyPromo(provider)} aria-label={`${english ? 'Copy promo code for' : 'Скопировать промокод'} ${provider.name}`}
                          className="mt-4 inline-flex min-h-11 max-w-full items-center gap-3 rounded-xl border border-brand-purple/30 bg-brand-purple/10 px-4 py-3 text-sm font-bold text-brand-purple transition-colors hover:bg-brand-purple/20">
                          {copiedProvider === provider.id ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
                          <span>{provider.promoCode}</span>
                          {provider.promoDiscount && <span>{provider.promoDiscount}</span>}
                          <span className="sr-only" aria-live="polite">{copiedProvider === provider.id ? (english ? 'Copied' : 'Скопировано') : ''}</span>
                        </button>
                      )}
                      <div className="mt-5 flex flex-col gap-4 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-xs font-semibold text-white/35">{provider.types}</span>
                        <OutboundButton english={english} provider={provider} />
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>
            <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
              <ArticleScreenshot english={english} {...images['proxywing-dashboard']}
                className="my-0"
              />
              <ArticleScreenshot english={english} {...images['proxy-seller-dashboard']}
                className="my-0"
              />
            </div>
            <ArticleScreenshot english={english} {...images['proxyline-calculator']}
            />
            <p className="mt-4 text-sm font-medium leading-7 text-white/60">
              {proxyCatalogueCta.map((part, index) => part.href
                ? <a key={index} href={part.href} className="font-bold text-brand-purple underline underline-offset-4">{part.text}</a>
                : <span key={index}>{part.text}</span>)}
            </p>
          </section>

          <section id="setup" className="mt-12 scroll-mt-28 border-t border-white/[0.08] pt-10">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-purple">{english ? en.labels.setup : 'После покупки'}</p>
            <h2 className="mt-3 font-display text-2xl font-black text-white md:text-3xl">{english ? en.headings.setup : 'Как подключить прокси'}</h2>
            <p className="mt-4 text-sm font-medium leading-7 text-white/60">
              {proxySetupContent.map((part, index) => part.href
                ? <a key={index} href={part.href} className="font-bold text-brand-purple underline underline-offset-4">{part.text}</a>
                : <span key={index}>{part.text}</span>)}
            </p>
            <ArticleScreenshot english={english} {...images['proxyshard-issued-proxy']}
            />
            <p className="text-sm font-medium leading-7 text-white/60">
              {proxyCopy.example}
            </p>
            <ArticleScreenshot english={english} {...images['adspower-socks5-test-cropped']}
            />
            <p className="text-sm font-medium leading-7 text-white/60">
              {proxyCopy.mobileSetup}
            </p>
            <a href={english ? '/en/proxy-vpn/luchshie-mobilnye-proksi' : '/proxy-vpn/luchshie-mobilnye-proksi'} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-purple transition-colors hover:text-white">
              {english ? en.labels.mobile : 'Сравнить мобильные прокси'} <ArrowRight className="h-4 w-4" />
            </a>
            {!english && <p className="mt-4 text-sm font-medium leading-7 text-white/60">
              <a href={youtubeFarmGuideLink.href} className="font-bold text-brand-purple underline underline-offset-4">{youtubeFarmGuideLink.label.ru}</a>
            </p>}
            <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
              <ArticleScreenshot english={english} {...images['mobileproxy-copy-formats']}
                className="my-0"
              />
              <ArticleScreenshot english={english} {...images['mobileproxy-change-ip']}
                className="my-0"
              />
            </div>
          </section>

          <section id="cost" className="mt-12 scroll-mt-28 border-t border-white/[0.08] pt-10">
            <h2 className="font-display text-2xl font-black text-white md:text-3xl">{proxyComparison.heading}</h2>
            <ArticleScreenshot english={english} {...proxyComparison.image} />
            {proxyComparison.paragraphs.map((content, index) => (
              <p key={index} className="mt-4 text-sm font-medium leading-7 text-white/65 md:text-base">
                {content.map((part, partIndex) => {
                  if (part.promoCode) return (
                    <button key={partIndex} type="button" onClick={() => void copyPromo(proxyComparison.provider, 'article_compare')}
                      aria-label={english ? 'Copy MobileProxy promo code' : 'Скопировать промокод MobileProxy (сравнение)'}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand-purple/30 bg-brand-purple/10 px-2 py-1 align-middle font-bold text-brand-purple transition-colors hover:bg-brand-purple/20">
                      {copiedProvider === proxyComparison.provider.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {part.text}
                    </button>
                  );
                  if (part.href) {
                    const external = part.href.startsWith('https://');
                    return <a key={partIndex} href={part.href}
                      {...(external ? { target: '_blank', rel: getExternalLinkRel(part.href), onClick: () => trackAnalyticsEvent('service_click', {
                        service_name: proxyComparison.provider.name, service_id: proxyComparison.provider.id,
                        category: 'Proxy', destination: 'website', link_url: part.href, placement: 'article_compare',
                        language: english ? 'en' : 'ru', promo_code: proxyComparison.provider.promoCode, promo_discount: proxyComparison.provider.promoDiscount,
                      }) } : {})}
                      className="font-bold text-brand-purple underline underline-offset-4">{part.text}</a>;
                  }
                  return part.strong ? <strong key={partIndex} className="font-bold text-white">{part.text}</strong> : <span key={partIndex}>{part.text}</span>;
                })}
              </p>
            ))}
          </section>

          <section id="check" className="mt-12 scroll-mt-28 border-t border-white/[0.08] pt-10">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-purple">{english ? en.labels.check : 'Если сомневаетесь в адресе'}</p>
            <h2 className="mt-3 font-display text-2xl font-black text-white md:text-3xl">{english ? en.headings.check : 'Как проверить IP'}</h2>
            <p className="mt-4 text-sm font-medium leading-7 text-white/60">
              {proxyCopy.check}
            </p>
            <div className="mt-5 rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.06] p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <p className="text-sm font-semibold leading-6 text-white/60">
                  {proxyCopy.checkNote}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a href="https://www.ipqualityscore.com/" target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm font-bold text-white/65 transition-colors hover:border-brand-purple/40 hover:text-white">
                IPQualityScore <ExternalLink className="h-4 w-4" />
              </a>
              <a href="https://scamalytics.com/" target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm font-bold text-white/65 transition-colors hover:border-brand-purple/40 hover:text-white">
                Scamalytics <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
              <ArticleScreenshot english={english} {...images['scamalytics-low-risk']}
                className="my-0"
              />
              <ArticleScreenshot english={english} {...images['ipqs-high-risk']}
                className="my-0"
              />
            </div>
          </section>

          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <div className="rounded-2xl border border-brand-purple/25 bg-brand-purple/[0.08] p-6 md:p-7">
              <Smartphone className="h-6 w-6 text-brand-purple" />
              <h2 className="mt-4 font-display text-xl font-black text-white md:text-2xl">{english ? en.headings.phone : 'Когда можно вообще обойтись без прокси'}</h2>
              <p className="mt-4 text-sm font-medium leading-7 text-white/60">
                {proxyCopy.phone}
              </p>
              <a href={english ? '/en/guides/mobile-ip-airplane-mode' : '/guides/mobile-ip-airplane-mode'} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-purple transition-colors hover:text-white">
                {english ? en.labels.phone : 'Гайд по смене IP с телефона'} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>

          <ArticleChecklist {...proxyChecklist} onExternalClick={href => {
            const provider = providers.find(provider => provider.url === href);
            if (!provider) return;
            trackAnalyticsEvent('service_click', {
              service_name: provider.name, service_id: provider.id,
              category: 'Proxy', destination: 'website', link_url: href, placement: 'article_summary',
              language: english ? 'en' : 'ru', promo_code: provider.promoCode, promo_discount: provider.promoDiscount,
            });
          }} />
          <ArticleSocialFooter english={english} variant="compact" />
        </article>
      </div>
    </main>

    <footer className="relative z-10 border-t border-white/[0.06] py-10 text-center">
      <a href={english ? '/en' : '/'} className="inline-flex flex-col items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/25 transition-colors hover:text-brand-purple">
        <img src="/logo.webp" alt="Hopscup" className="h-11 w-11 object-contain opacity-70" />
        © 2026 Hopscup Crew
      </a>
    </footer>
  </div>
  );
};
