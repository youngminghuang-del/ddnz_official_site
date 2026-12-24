import { articleRoutePath, normalizeArticleLocale } from '../../lib/notionArticleRouting';
import type { BlogPost } from '../../types/content';
import guangzhouYongfuBrandedAutoPartsThailandRelease from '../../data/guangzhouYongfuBrandedAutoPartsThailandRelease.json';
import palletizingCartonsRelease from '../../data/palletizingCartonsRelease.json';
import foshanLongjiangSofasPerthRelease from '../../data/foshanLongjiangSofasPerthRelease.json';
import foshanNanzhuangTilesThailandRelease from '../../data/foshanNanzhuangTilesThailandRelease.json';
import { articleTopic, type DiscoveryTopic } from './articleTopics';

export type SiteArticleLocale = 'en' | 'zh' | 'ru' | 'fr' | 'es' | 'ar' | 'pt' | 'tr' | 'th' | 'vi' | 'ja' | 'ko';

export interface ListingArticle {
  id: string;
  href: string;
  title: string;
  summary: string;
  topic: DiscoveryTopic;
  date?: string;
  language: string;
  image?: string;
  srcset?: string;
}

export type ListingConfig = { locale: SiteArticleLocale; articles: ListingArticle[] };

type SourceArticle = Pick<BlogPost, 'id' | 'slug' | 'language' | 'title' | 'summary' | 'category' | 'date'
  | 'thumbnailUrl' | 'listingThumbnailUrl' | 'listingThumbnailSrcSet'> & { status: string };

function localCover(source: string) {
  return source.replace(/^https:\/\/raw\.githubusercontent\.com\/youngminghuang-del\/ddnz_official_site\/[^/]+\/public(?=\/images\/posts\/)/, '');
}

export function listingArticles(source: SourceArticle[]): ListingArticle[] {
  return source.filter(article => article.status.trim().toLowerCase() === 'published').map(article => ({
    id: article.id,
    href: articleRoutePath(article),
    title: article.title,
    summary: article.summary || '',
    topic: articleTopic(article.category, article.slug),
    language: normalizeArticleLocale(article.language),
    date: article.slug === palletizingCartonsRelease.slug ? palletizingCartonsRelease.editorialDate : article.slug === foshanLongjiangSofasPerthRelease.slug ? foshanLongjiangSofasPerthRelease.editorialDate : article.slug === guangzhouYongfuBrandedAutoPartsThailandRelease.slug ? guangzhouYongfuBrandedAutoPartsThailandRelease.editorialDatetime : article.slug === foshanNanzhuangTilesThailandRelease.slug ? foshanNanzhuangTilesThailandRelease.editorialDate : article.date,
    image: localCover(article.listingThumbnailUrl || article.thumbnailUrl || '') || undefined,
    srcset: article.listingThumbnailSrcSet,
  }));
}
