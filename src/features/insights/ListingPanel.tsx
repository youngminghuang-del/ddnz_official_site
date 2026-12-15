import HubArticleList from './HubArticleList';
import type { ListingConfig } from './listingData';

export default function ListingPanel({ config, interactive }: { config: ListingConfig; interactive: boolean }) {
  return <HubArticleList locale={config.locale} articles={config.articles} interactive={interactive} />;
}
