import HubArticleList from './HubArticleList';
import { EastAsiaArticleList, VietnameseArticleList } from './NativeArticleLists';
import type { ListingConfig } from './listingData';

export default function ListingPanel({ config, interactive }: { config: ListingConfig; interactive: boolean }) {
  switch (config.kind) {
    case 'hub':
      return <HubArticleList locale={config.locale} articles={config.articles} interactive={interactive} />;
    case 'east-asia':
      return <EastAsiaArticleList config={config} interactive={interactive} />;
    case 'vietnamese':
      return <VietnameseArticleList config={config} interactive={interactive} />;
  }
}
