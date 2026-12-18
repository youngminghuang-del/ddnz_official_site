import { Calculator } from 'lucide-react';
import { labels, toolPath } from './links.mjs';
import { marketFor, marketPath, ddpLabels, countryLabel } from './guideLinks.mjs';

export default function MarketCalculatorLinks({ country, locale }: {country: string; locale: string}) {
  const lang = locale === 'zh-cn' ? 'zh' : locale;
  const key = marketFor(country);
  if (!key || !Object.hasOwn(labels, lang)) return null;
  const lane = key === 'tr-tax' ? 'tr' : key === 'th-tax' ? 'th' : null;
  const name = countryLabel(new Intl.DisplayNames([lang], {type: 'region'}),lang,key.slice(0,2).toUpperCase());
  const style = 'inline-flex min-h-11 max-w-full items-center gap-2 py-2 text-sm font-semibold text-purple-900 underline underline-offset-4 hover:text-purple-700';
  return <div className="my-3 flex flex-wrap items-center gap-x-6 rounded-lg bg-purple-50 px-4" data-cost-market={key}>
    <a href={marketPath(lang,country)} data-native-navigation className={style}>
      <Calculator size={18} className="shrink-0" aria-hidden="true"/>
      <span>{labels[lang]} · <bdi>{name}</bdi></span>
    </a>
    {lane && <a href={toolPath(lang)+'#'+lane} data-native-navigation className={style}>{ddpLabels[lang][lane==='tr'?0:1]}</a>}
  </div>;
}
