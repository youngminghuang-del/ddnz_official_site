import { articleRoutePath, normalizeArticleLocale } from '../../lib/notionArticleRouting';
import type { BlogPost } from '../../types/content';

export type SiteArticleLocale = 'en' | 'zh' | 'ru' | 'fr' | 'es' | 'ar' | 'pt' | 'tr' | 'th';

export interface ListingArticle {
  id: string;
  href: string;
  title: string;
  summary: string;
  category: string;
  date?: string;
  language: string;
  image?: string;
  srcset?: string;
}

export type HubListing = { kind: 'hub'; locale: SiteArticleLocale; articles: ListingArticle[] };
export type EastAsiaListing = {
  kind: 'east-asia';
  locale: 'ja' | 'ko';
  articles: ListingArticle[];
  languageLabels: Record<string, string>;
  topics: Record<string, string>;
  labels: Record<'note' | 'search' | 'sourceLanguage' | 'all' | 'topic' | 'allTopics' | 'open' | 'empty' | 'more', string>;
};
export type VietnameseListing = {
  kind: 'vietnamese';
  locale: 'vi';
  articles: ListingArticle[];
  languageLabels: Record<string, string>;
};
export type ListingConfig = HubListing | EastAsiaListing | VietnameseListing;

type SourceArticle = Pick<BlogPost, 'id' | 'slug' | 'language' | 'title' | 'summary' | 'category' | 'date'
  | 'thumbnailUrl' | 'listingThumbnailUrl' | 'listingThumbnailSrcSet'> & { status: string };

export function listingArticles(source: SourceArticle[], options: {
  images?: boolean;
  publishedOnly?: boolean;
  preserveLanguage?: boolean;
} = {}): ListingArticle[] {
  return source.filter(article => !options.publishedOnly || article.status.trim().toLowerCase() === 'published').map(article => ({
    id: article.id,
    href: articleRoutePath(article),
    title: article.title,
    summary: article.summary || '',
    category: article.category,
    language: options.preserveLanguage ? article.language?.toLowerCase() || 'en' : normalizeArticleLocale(article.language),
    ...(options.images && {
      date: article.date,
      image: article.listingThumbnailUrl || article.thumbnailUrl,
      srcset: article.listingThumbnailSrcSet,
    }),
  }));
}
