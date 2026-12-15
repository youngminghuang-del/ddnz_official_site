import { factoryEvidenceCopy } from '../product-positioning/homeFactoryEvidenceCopy';
import { aboutCopy } from './aboutCopy';
import { profileCopy } from './aboutProfilesCopy';
import { companyCopy } from './copy';
import { registrationCopy, type RegistrationLocale } from './registrationCopy';
import { thaiAboutCopy, thaiCompanyCopy } from './thaiCompanyCopy';

export function companyProfileLabels(locale: RegistrationLocale) {
  if (locale === 'th') return thaiCompanyCopy;
  if (locale !== 'vi' && locale !== 'ja' && locale !== 'ko') return companyCopy[locale];
  const localized = profileCopy(locale);
  const registration = registrationCopy[locale];
  const [code, name, , , , registered, capital] = registration.labels;
  return {
    ...localized.native!.labels,
    ddnz: localized.company[0], hb: localized.hb.intro,
    registered, capital, name, code, image: registration.image,
  };
}

export function aboutProfilePath(locale: RegistrationLocale, path: string) {
  const prefix = locale === 'en' ? '' : '/' + (locale === 'zh' ? 'zh-cn' : locale);
  return prefix + path;
}

export function aboutEvidence(locale: RegistrationLocale) {
  if (locale === 'vi' || locale === 'ja' || locale === 'ko') return profileCopy(locale).native!.evidence;
  const { caseTitle, caseBody, caseLink, loading, loadingBody } = locale === 'th' ? thaiAboutCopy : aboutCopy[locale];
  if (locale === 'zh') return {
    caseTitle, caseBody, caseLink, loading: '货物交接现场',
    loadingBody: '手机配件出运记录，交接时查看集装箱箱门和封条。',
    photos: [
      ['商用餐厨设备车间', '现场人员核对柜体，一旁成批摆放着金属板件。'],
      ['制冷设备产线现场', '画面截自工序视频，记录了现场人员在输送线旁查看设备的情形。'],
    ] as const,
  };
  const { photos } = factoryEvidenceCopy[locale];
  return { caseTitle, caseBody, caseLink, loading, loadingBody, photos: [photos['02'], photos['06']] as const };
}

