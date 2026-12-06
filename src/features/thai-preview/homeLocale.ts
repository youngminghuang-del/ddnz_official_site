import { createContext, useContext } from 'react';
import { canonicalSitePath } from '../../lib/notionArticleRouting';
import { thaiPreviewDestination } from './routes.mjs';

export const ThaiHomepageScope = createContext(false);
export const useThaiHomepage = () => useContext(ThaiHomepageScope);

export function thaiHomePath(path: string) {
  const suffixStart = path.search(/[?#]/);
  const pathname = suffixStart === -1 ? path : path.slice(0, suffixStart);
  const suffix = suffixStart === -1 ? '' : path.slice(suffixStart);
  return (thaiPreviewDestination(pathname) || canonicalSitePath(pathname)) + suffix;
}

export const thaiDestinations: Record<string, string> = {
  Thailand: 'ประเทศไทย', 'Saudi Arabia': 'ซาอุดีอาระเบีย',
  'United Arab Emirates': 'สหรัฐอาหรับเอมิเรตส์', Singapore: 'สิงคโปร์',
  Qatar: 'กาตาร์', Nigeria: 'ไนจีเรีย', Ghana: 'กานา', Kenya: 'เคนยา',
  Mexico: 'เม็กซิโก', Brazil: 'บราซิล', Chile: 'ชิลี', Peru: 'เปรู',
};

export const thaiIndustries: Record<string, string> = {
  'Commercial Kitchen Equipment': 'อุปกรณ์ครัวร้านอาหาร',
  'Audio & Speakers': 'เครื่องเสียงและลำโพง',
  'Mobile Accessories': 'อุปกรณ์เสริมมือถือ',
  'Outdoor Products': 'สินค้าเอาต์ดอร์',
};
