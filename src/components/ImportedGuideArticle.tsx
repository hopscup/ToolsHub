import { ArticleToc } from './ArticleToc';
import { ArrowLeft, BookOpen, Check, Copy, Download, Moon, Sun } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { ComponentProps } from 'react';
import { BackgroundParticles } from './BackgroundParticles';
import {readSiteTheme,themeButtonLabels,useSiteTheme} from './SiteTheme';
import {MobileNavigation} from './MobileNavigation';
import { ArticleLanguageLink } from './ArticleLanguageLink';
import { RelatedGuides } from './RelatedGuides';
import type { RelatedGuide } from './RelatedGuides';
import { getExternalLinkRel } from '../lib/externalLinks.js';
import { guideTableAttributes } from '../lib/guideTable.js';
import { ArticleSocialFooter } from './ArticleSocialFooter';
import { ArticleChecklist } from './ArticleChecklist';
import { ArticleImageLink } from './ArticleImageLink';
import { ArticleVideo } from './ArticleVideo';
import { withoutArticleSocialFooter } from '../data/articleSocialFooter.js';

type ArticleTheme = 'dark' | 'light';

type InlineSegment = {
  text: string;
  href?: string;
  strong?: boolean;
  em?: boolean;
  code?: boolean;
};

export type ArticleBlock =
  | { type: 'paragraph'; content: InlineSegment[] }
  | { type: 'heading'; level: number; text: string; compact?: boolean; href?: string }
  | { type: 'quote'; content: InlineSegment[] }
  | { type: 'callout'; level: number; text: string; items?: InlineSegment[][]; footer?: string; warning?: boolean }
  | { type: 'list'; ordered: boolean; items: InlineSegment[][]; start?: number }
  | { type: 'code'; label: string; text: string }
  | { type: 'attachment'; label: string; href: string }
  | ({ type: 'video' } & Pick<ComponentProps<typeof ArticleVideo>, 'video' | 'poster'>)
  | { type: 'serviceCta'; text: string; href: string }
  | { type: 'quickPick'; cards: { title: string; content: InlineSegment[] }[] }
  | { type: 'table'; headers: InlineSegment[][]; rows: InlineSegment[][][] }
  | { type: 'image'; src: string; alt: string; caption: string; width?: number; height?: number; maxWidth?: number };

export type ArticleData = {
  title: string;
  sourceUrl: string;
  introNote?: InlineSegment[];
  introParagraphs?: (string | InlineSegment[])[];
  introCallout?: { text: string; warning?: boolean };
  tocItems?: { id: string; label: string }[];
  video?: { id: string; url: string; caption: string };
  videoPoster?: { src: string; alt: string; width: number; height: number };
  cover?: { src: string; alt: string; width: number; height: number };
  blocks: ArticleBlock[];
};

type ImportedGuideArticleProps = {
  data: ArticleData;
  title: string;
  description: string | InlineSegment[];
  eyebrow: string;
  english?: boolean;
  headingIds: Record<string, string>;
  sourceAnchors: Record<string, string>;
  related: RelatedGuide[];
  footerVariant?: 'default' | 'compact';
  checklist?: ComponentProps<typeof ArticleChecklist>;
  onServiceClick?: (href: string, placement: 'article_cta' | 'article_summary') => void;
};


const normalizeHref = (href: string | undefined, sourceAnchors: Record<string, string>) => {
  if (!href) return undefined;
  if (href.startsWith('/') && !href.startsWith('//')) return href;

  const hashIndex = href.indexOf('#');
  if (hashIndex >= 0) {
    const sourceHash = href.slice(hashIndex);
    if (sourceAnchors[sourceHash]) return `#${sourceAnchors[sourceHash]}`;
  }

  if (href.startsWith('https://') || href.startsWith('http://') || href.startsWith('mailto:')) {
    return href;
  }

  return undefined;
};

export const InlineContent = ({
  content,
  sourceAnchors,
}: {
  content: InlineSegment[];
  sourceAnchors: Record<string, string>;
}) => (
  <>
    {content.map((segment, index) => {
      const safeHref = normalizeHref(segment.href, sourceAnchors);
      let node = <>{segment.text}</>;

      if (segment.code) node = <code className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.9em] [overflow-wrap:anywhere]">{node}</code>;
      if (segment.strong) node = <strong>{node}</strong>;
      if (segment.em) node = <em>{node}</em>;

      if (safeHref) {
        const isLocalAnchor = safeHref.startsWith('#') || safeHref.startsWith('/');
        node = (
          <a
            href={safeHref}
            {...(!isLocalAnchor ? { target: '_blank', rel: getExternalLinkRel(safeHref) } : {})}
            className="font-bold text-brand-purple underline decoration-brand-purple/35 underline-offset-4 transition-colors hover:text-white"
          >
            {node}
          </a>
        );
      }

      return <span key={`${index}-${segment.text.slice(0, 16)}`}>{node}</span>;
    })}
  </>
);

const ImportedImage = ({ english, src, alt, caption, index, width, height, maxWidth }: { english: boolean; key?: string; src: string; alt: string; caption: string; index: number; width?: number; height?: number; maxWidth?: number }) => {
  const usefulAlt = alt || `Скриншот ${index + 1} из статьи`;
  return (
    <figure className="mx-auto my-8" style={maxWidth || width ? { maxWidth: maxWidth || width } : undefined}>
      <ArticleImageLink
        english={english} src={src} alt={usefulAlt} caption={caption}
        className="block overflow-hidden rounded-2xl border border-white/10 bg-white transition-colors hover:border-brand-purple/45"
      >
        <img src={src} alt={usefulAlt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
      </ArticleImageLink>
      {caption && <figcaption className="mt-3 text-xs font-semibold leading-5 text-white/40">{caption}</figcaption>}
    </figure>
  );
};

const ImportedCode = ({ label, text }: { key?: string; label: string; text: string }) => {
  const [status, setStatus] = useState('idle');
  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  };
  return <div data-article-code className="my-6 overflow-hidden rounded-lg border border-white/10 bg-white/[0.025]">
    <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2">
      <p className="text-xs font-bold text-white/45">{label}</p>
      <button type="button" onClick={copy} aria-label={`Скопировать: ${label}`} title="Скопировать"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-brand-purple transition-colors hover:border-brand-purple/40 hover:bg-white/[0.04]">
        {status === 'copied' ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
      </button>
      <span role="status" className="sr-only">{status === 'copied' ? 'Скопировано' : status === 'error' ? 'Не удалось скопировать. Выделите текст вручную.' : ''}</span>
    </div>
    <pre className="m-0 max-h-[65dvh] overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-[13px] leading-6 text-white/75 [overflow-wrap:anywhere]"><code>{text}</code></pre>
  </div>;
};

const ArticleAttachment = ({ label, href }: { key?: string; label: string; href: string }) => {
  const [status, setStatus] = useState<'idle' | 'copying' | 'copied' | 'error'>('idle');
  const copy = async () => {
    setStatus('copying');
    try {
      const readText = async () => {
        const response = await fetch(href);
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error('Missing attachment');
        return response.text();
      };
      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        const blob = readText().then(text => new Blob([text], { type: 'text/plain' }));
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
      } else {
        await navigator.clipboard.writeText(await readText());
      }
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  };
  const actionClass = 'inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm font-bold text-brand-purple transition-colors hover:border-brand-purple/40';
  return <div data-article-attachment className="my-6 rounded-lg border border-white/10 bg-white/[0.025] p-4">
    <p className="mb-3 text-sm font-bold text-white">{label}</p>
    <div className="flex flex-wrap gap-2">
      <button type="button" className={actionClass} onClick={copy} disabled={status === 'copying'}>
        {status === 'copied' ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
        Скопировать
      </button>
      <a href={href} download className={actionClass}><Download aria-hidden="true" size={16} />Скачать .md</a>
    </div>
    <div role="status" className="mt-2 min-h-5 text-xs text-white/60">
      {status === 'copied' ? 'Промпт скопирован' : status === 'error' ? 'Не удалось скопировать. Скачайте файл.' : ''}
    </div>
  </div>;
};

export const ImportedGuideArticle = ({
  data,
  title,
  description,
  eyebrow,
  english = false,
  headingIds,
  sourceAnchors,
  related,
  footerVariant = 'default',
  checklist,
  onServiceClick,
}: ImportedGuideArticleProps) => {
  const [theme, setTheme] = useSiteTheme();

  useEffect(() => {
    document.documentElement.dataset.articleTheme = readSiteTheme();
    return () => {
      delete document.documentElement.dataset.articleTheme;
    };
  }, [theme]);

  const toc = useMemo(
    () => [...(data.tocItems ?? data.blocks
      .filter((block): block is Extract<ArticleBlock, { type: 'heading' }> => block.type === 'heading' && block.level === 2)
      .filter((block) => block.text !== 'Оглавление')
      .map((block) => ({ id: headingIds[block.text], label: block.text }))
      .filter((item) => Boolean(item.id))),
      ...(checklist ? [{ id: 'start', label: checklist.heading || 'Коротко: что делать' }] : []),
    ],
    [data.blocks, data.tocItems, headingIds, checklist],
  );

  const isLight = theme === 'light';
  let imageIndex = 0;

  return (
    <div data-article-theme={theme} data-imported-checklist={checklist ? true : undefined} className="proxy-guide-article relative min-h-screen overflow-x-hidden bg-bg-dark text-white selection:bg-brand-purple selection:text-white">
      <div className="article-particles"><BackgroundParticles /></div>
      <div className="mesh-gradient" />

      <header className="article-header sticky top-0 z-40 border-b border-white/[0.07] bg-bg-dark/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <a href={english ? '/en' : '/'} aria-label="Hopscup's Tools Hub" className="flex min-w-0 items-center gap-3">
            <img src="/logo.webp" alt="Hopscup" className="h-10 w-10 shrink-0 rounded-xl border border-white/10 object-cover" />
            <span className="hidden truncate font-display text-sm font-bold text-white/80 sm:block">Hopscup's Tools Hub</span>
          </a>
          <div className="site-header-actions flex shrink-0 items-center gap-2">
            <a href={english ? '/en/guides' : '/guides'} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold text-white/60 transition-colors hover:border-brand-purple/40 hover:text-white md:px-4">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{english ? 'Back to guides' : 'К гайдам'}</span>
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
            <BookOpen className="h-4 w-4" />
            {eyebrow}
          </div>
          <h1 className="mx-auto max-w-5xl font-display text-3xl font-black leading-[1.1] text-white md:text-5xl">{title}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-base font-medium leading-relaxed text-white/55 md:text-lg">{typeof description === 'string' ? description : <InlineContent content={description} sourceAnchors={sourceAnchors} />}</p>
          {data.introParagraphs?.map((paragraph, index) => <p key={index} className="mx-auto mt-5 max-w-3xl text-base font-medium leading-relaxed text-white/55 md:text-lg">{typeof paragraph === 'string' ? paragraph : <InlineContent content={paragraph} sourceAnchors={sourceAnchors} />}</p>)}
          {data.introNote && <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/55"><InlineContent content={data.introNote} sourceAnchors={sourceAnchors} /></p>}
          {data.introCallout && <aside data-warning={data.introCallout.warning || undefined} className={`mx-auto my-7 max-w-3xl rounded-r-lg border-l-2 px-5 py-4 text-left text-sm font-bold leading-7 text-white/70 md:text-base ${data.introCallout.warning ? 'border-orange-400 bg-orange-400/[0.08]' : 'border-brand-purple bg-brand-purple/[0.08]'}`}>
            <p>{data.introCallout.text}</p>
          </aside>}
          {data.video ? <ArticleVideo english={english} video={data.video} poster={data.videoPoster || data.cover} /> : data.cover && (
            <ArticleImageLink english={english} src={data.cover.src} alt={data.cover.alt} className="mx-auto mt-8 block max-w-3xl overflow-hidden rounded-2xl border border-white/10">
              <img src={data.cover.src} alt={data.cover.alt} width={data.cover.width} height={data.cover.height} fetchPriority="high" decoding="async" className="block h-auto w-full" />
            </ArticleImageLink>
          )}
        </section>

        <div className="mx-auto grid max-w-6xl gap-8 px-5 md:px-8 lg:grid-cols-[220px_minmax(0,760px)] lg:justify-center">
          <ArticleToc items={toc} english={english} />

          <article className="article-card min-w-0 rounded-[1.5rem] border border-white/[0.08] bg-[#0d0d0d]/90 px-5 py-7 shadow-2xl backdrop-blur-xl md:px-9 md:py-10"
            onClick={onServiceClick ? event => {
              const link = (event.target as Element).closest('a[href]');
              if (link) onServiceClick(link.getAttribute('href') || '', link.closest('[data-article-checklist]') ? 'article_summary' : 'article_cta');
            } : undefined}
          >
            {withoutArticleSocialFooter(data.blocks).map((block: ArticleBlock, blockIndex: number) => {
              if (block.type === 'quote') return <blockquote key={`quote-${blockIndex}`} className="my-7 rounded-r-lg border-l-2 border-brand-purple bg-brand-purple/[0.06] px-5 py-4 text-sm font-medium leading-7 text-white/75 md:text-base">
                <p><InlineContent content={block.content} sourceAnchors={sourceAnchors} /></p>
              </blockquote>;
              if (block.type === 'code') return <ImportedCode key={`code-${blockIndex}`} label={block.label} text={block.text} />;
              if (block.type === 'attachment') return <ArticleAttachment key={`attachment-${blockIndex}`} label={block.label} href={block.href} />;
              if (block.type === 'video') return <ArticleVideo key={`video-${blockIndex}`} video={block.video} poster={block.poster} lazyPoster />;
              if (block.type === 'serviceCta') return <a key={blockIndex} href={block.href} rel={getExternalLinkRel(block.href)} target="_blank" className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-brand-purple px-6 font-bold text-white">{block.text}</a>;
              if (block.type === 'quickPick') return <div key={blockIndex} data-quick-pick className={block.cards.length === 4 ? 'mt-6 grid gap-3 md:grid-cols-2' : 'mt-6 grid gap-3 md:grid-cols-3'}>
                {block.cards.map(card => <section key={card.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <h3 className="text-base font-bold leading-snug text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/75"><InlineContent content={card.content} sourceAnchors={sourceAnchors} /></p>
                </section>)}
              </div>;
              if (block.type === 'table') {
                const attrs = guideTableAttributes(english, block.headers);
                return <div key={`table-${blockIndex}`} className="my-7 overflow-x-auto rounded-lg border border-white/10">
                  <table {...attrs.table} className={`w-full border-collapse text-left text-sm leading-6 text-white/65 ${block.headers.length === 4 ? 'min-w-[640px]' : ''}`}>
                    <thead className="bg-white/[0.04] text-white/85"><tr {...attrs.row}>{block.headers.map((cell, index) => <th {...attrs.heading} key={index} scope="col" className="border-b border-white/10 px-4 py-3 font-bold"><InlineContent content={cell} sourceAnchors={sourceAnchors} /></th>)}</tr></thead>
                    <tbody>{block.rows.map((row, index) => <tr {...attrs.row} key={index} className="border-b border-white/[0.07] last:border-0">{row.map((cell, cellIndex) => <td {...attrs.cell(cellIndex, cell)} key={cellIndex} className="px-4 py-3 align-top"><InlineContent content={cell} sourceAnchors={sourceAnchors} /></td>)}</tr>)}</tbody>
                  </table>
                </div>;
              }
              if (block.type === 'image') {
                const currentImageIndex = imageIndex;
                imageIndex += 1;
                return (
                  <ImportedImage
                    english={english}
                    key={`image-${blockIndex}`}
                    src={block.src}
                    alt={block.alt}
                    caption={block.caption}
                    width={block.width}
                    height={block.height}
                    maxWidth={block.maxWidth}
                    index={currentImageIndex}
                  />
                );
              }

              if (block.type === 'heading') {
                const id = headingIds[block.text];
                const heading = block.href ? <InlineContent content={[{ text: block.text, href: block.href }]} sourceAnchors={sourceAnchors} /> : block.text;
                const sharedClass = `${block.compact ? 'mt-7' : blockIndex > 0 ? 'mt-12 border-t border-white/[0.08] pt-10' : ''} scroll-mt-28 font-display font-black text-white`;
                if (block.level === 2) return <h2 key={`heading-${blockIndex}`} id={id} className={`${sharedClass} text-2xl md:text-3xl`}>{heading}</h2>;
                return <h3 key={`heading-${blockIndex}`} id={id} className={`${sharedClass} ${block.compact ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'}`}>{heading}</h3>;
              }

              if (block.type === 'callout') {
                return <div key={`callout-${blockIndex}`} data-warning={block.warning || undefined} className={`my-7 rounded-r-2xl border-l-2 px-5 py-4 text-sm font-bold leading-7 text-white/70 md:text-base ${block.warning ? 'border-orange-400 bg-orange-400/[0.08]' : 'border-brand-purple bg-brand-purple/[0.08]'}`}>
                  <p>{block.text}</p>
                  {block.items && <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-brand-purple">
                    {block.items.map((item, itemIndex) => <li key={itemIndex}><InlineContent content={item} sourceAnchors={sourceAnchors} /></li>)}
                  </ul>}
                  {block.footer && <p className="mt-4">{block.footer}</p>}
                </div>;
              }

              if (block.type === 'list') {
                const List = block.ordered ? 'ol' : 'ul';
                return (
                  <List key={`list-${blockIndex}`} {...(block.ordered && block.start ? { start: block.start } : {})} className={`my-6 space-y-3 pl-6 text-sm font-medium leading-7 text-white/65 marker:font-black marker:text-brand-purple md:text-base ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
                    {block.items.map((item, itemIndex) => <li key={`item-${itemIndex}`}><InlineContent content={item} sourceAnchors={sourceAnchors} /></li>)}
                  </List>
                );
              }

              return (
                <p key={`paragraph-${blockIndex}`} className="my-5 text-sm font-medium leading-7 text-white/65 md:text-base">
                  <InlineContent content={block.content} sourceAnchors={sourceAnchors} />
                </p>
              );
            })}
            {checklist && <ArticleChecklist {...checklist} />}
            {related.length > 0 && <RelatedGuides items={related} />}
            <ArticleSocialFooter variant={footerVariant} english={english} />
          </article>
        </div>
      </main>
    </div>
  );
};
