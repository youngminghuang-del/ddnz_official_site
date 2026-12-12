import type { ChicagoLocale } from '../candidate-markets/chicagoCopy';
import { lanePaths, usLocalePath } from './routes.mjs';

const laneNames = {
  en: ['Houston and Texas', 'Los Angeles and Long Beach', 'New York and New Jersey', 'Los Angeles air cargo (LAX)'],
  zh: ['休斯敦与德州到仓', '洛杉矶／长滩海运', '纽约／新泽西海运', '洛杉矶 LAX 空运'],
  fr: ['Houston et livraison au Texas', 'Los Angeles et Long Beach', 'New York et New Jersey', 'Fret aérien à Los Angeles LAX'],
  es: ['Houston y entrega en Texas', 'Los Ángeles y Long Beach', 'Nueva York y Nueva Jersey', 'Carga aérea a Los Ángeles LAX'],
  ru: ['Хьюстон и доставка на склад в Техасе', 'Лос-Анджелес и Лонг-Бич', 'Нью-Йорк и Нью-Джерси', 'Авиадоставка в Лос-Анджелес LAX'],
  ar: ['هيوستن والتسليم في تكساس', 'لوس أنجلوس ولونغ بيتش', 'نيويورك ونيوجيرسي', 'الشحن الجوي إلى لوس أنجلوس LAX'],
  pt: ['Houston e entrega no Texas', 'Los Angeles e Long Beach', 'Nova York e Nova Jersey', 'Frete aéreo a Los Angeles LAX'],
  tr: ['Houston ve Teksas depo teslimi', 'Los Angeles ve Long Beach', 'New York ve New Jersey', 'Los Angeles LAX hava kargo'],
  th: ['ฮิวสตันและส่งถึงคลังในเท็กซัส', 'ลอสแอนเจลิสและลองบีช', 'นิวยอร์กและนิวเจอร์ซีย์', 'ขนส่งทางอากาศถึงลอสแอนเจลิส LAX'],
  vi: ['Houston và giao kho tại Texas', 'Los Angeles và Long Beach', 'New York và New Jersey', 'Hàng không đến Los Angeles LAX'],
} satisfies Record<ChicagoLocale, [string, string, string, string]>;

export function getUsLaneNav(locale: ChicagoLocale) {
  return Object.entries(lanePaths).map(([id, path], index) => ({
    id, path, href: usLocalePath(locale, path), label: laneNames[locale][index],
  }));
}
