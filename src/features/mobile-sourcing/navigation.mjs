import { localizedProductPath } from '../../lib/productLocalization.mjs';
import { vietnameseRouteFor } from '../vietnamese-preview/routes.mjs';

export function mobileProductPath(path, locale) {
  return locale === 'vi' ? vietnameseRouteFor(path) ?? localizedProductPath(path,'en') : localizedProductPath(path,locale);
}
