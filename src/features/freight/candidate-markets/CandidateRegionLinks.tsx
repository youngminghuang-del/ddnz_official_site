import { vietnameseHomeLink } from '../../vietnamese-preview/homeLocale';
import { thaiInternalLink } from '../../thai-preview/routes.mjs';
import southAfricaCopy from './southAfricaCopy.json';
import {europeCandidateSlugs,pacificCountrySlugs,eastAsiaCountrySlugs,southeastAsiaCountrySlugs,candidatePath,candidateInfo,candidateLocalesFor,eastAfricaSlugs,sharedCopy,type CandidateLocale} from './model';
const northernPortMarkets = ['belgium', 'poland', 'sweden'] as const;

const europeanCandidates = [...europeCandidateSlugs, 'italy', 'portugal', ...northernPortMarkets, 'greece'] as const;
export function CandidateRegionLinks({locale}:{locale:CandidateLocale | 'th' | 'vi'}) {
 if(locale==='th'||locale==='vi'){
  const vi=locale==='vi';
  const names = new Intl.DisplayNames([locale], {type:'region'});
  const codes = ['NL','GB','FR','IT','PT','BE','PL','SE','GR'];
  return <div className="mt-8 border-t border-[#dedde1] py-6"><p>{vi?'Xem tuyến vận chuyển đến các nước châu Âu khác':'ดูเส้นทางขนส่งไปประเทศอื่นในยุโรป'}</p>
   <div className="flex flex-wrap gap-6 mt-4">{europeanCandidates.map((slug,i)=>{
    const link=(vi?vietnameseHomeLink:thaiInternalLink)(candidatePath(slug,'en'));
    return <a className="underline underline-offset-4" key={slug} {...link}>{names.of(codes[i])}{link.hrefLang==='en'?(vi?' (tiếng Anh)':' (ภาษาอังกฤษ)'):''} ↗</a>;
   })}</div></div>;
 }
 return <div className="mt-8 border-t border-[#dedde1] py-6"><p>{sharedCopy[locale].moreDestinations}</p><div className="flex flex-wrap gap-6 mt-4">{europeanCandidates.filter(slug => candidateLocalesFor(slug).includes(locale)).map(slug=><a className="underline underline-offset-4" key={slug} href={candidatePath(slug,locale)}>{candidateInfo(slug,locale).name} ↗</a>)}</div></div>;
}

const usHeading = {
 en:'Sea freight to the United States', zh:'美国海运',
 es:'Flete marítimo a Estados Unidos', fr:'Fret maritime vers les États-Unis',
 ru:'Морские перевозки в США', ar:'الشحن البحري إلى الولايات المتحدة',
 pt:'Frete marítimo para os Estados Unidos', tr:'ABD’ye deniz taşımacılığı',
};

const africaHeading = {
 en:'Sea freight to Africa', zh:'非洲海运',
 es:'Flete marítimo a África', fr:'Fret maritime vers l’Afrique',
 ru:'Морские перевозки в Африку', ar:'الشحن البحري إلى أفريقيا',
 pt:'Frete marítimo para a África', tr:'Afrika’ya deniz taşımacılığı',
};

export function AfricanCountryLinks({locale}: {locale: CandidateLocale}) {
 const countries = [...eastAfricaSlugs, 'uganda' as const, 'egypt' as const].filter(country => candidateLocalesFor(country).includes(locale));
 return <>
  <h2 className="mt-8">{africaHeading[locale]}</h2>
  <div className="mt-4 flex flex-wrap gap-6">
   {countries.map(country => <a className="underline underline-offset-4" key={country} href={candidatePath(country,locale)}>{candidateInfo(country,locale).name} ↗</a>)}
  </div>
 </>;
}

const eastAsiaHeading = {
 en:'Sea freight to Japan and South Korea', zh:'日本与韩国海运',
 es:'Flete marítimo a Japón y Corea del Sur', fr:'Fret maritime vers le Japon et la Corée du Sud',
 ru:'Морской фрахт в Японию и Южную Корею', ar:'الشحن البحري إلى اليابان وكوريا الجنوبية',
 pt:'Frete marítimo para o Japão e a Coreia do Sul', tr:'Japonya ve Güney Kore’ye deniz taşımacılığı',
};

const southeastAsiaHeading = {
 en:'Sea freight to Southeast Asia', zh:'东南亚海运',
 es:'Flete marítimo al Sudeste Asiático', fr:'Fret maritime vers l’Asie du Sud-Est',
 ru:'Морской фрахт в Юго-Восточную Азию', ar:'الشحن البحري إلى جنوب شرق آسيا',
 pt:'Frete marítimo para o Sudeste Asiático', tr:'Güneydoğu Asya’ya deniz taşımacılığı',
};

const thaiSeaGroups = [
  ['ขนส่งทางเรือไปสหรัฐอเมริกา', ['united-states']],
  ['ขนส่งทางเรือไปแคนาดา ออสเตรเลีย และนิวซีแลนด์', [...pacificCountrySlugs,'new-zealand']],
  ['ขนส่งทางเรือไปญี่ปุ่นและเกาหลีใต้', eastAsiaCountrySlugs],
  ['ขนส่งทางเรือไปเอเชียตะวันออกเฉียงใต้', southeastAsiaCountrySlugs],
  ['ขนส่งทางเรือไปแอฟริกา', [...eastAfricaSlugs, 'uganda', 'egypt']],
  ['ขนส่งทางเรือไปตะวันออกกลาง', ['syria']],
  ['ขนส่งทางเรือไปอเมริกากลาง', ['guatemala']],
  ['ขนส่งทางเรือไปเอเชียใต้', ['sri-lanka']],
  ['เส้นทางอื่น', ['italy', 'greece', ...northernPortMarkets, 'morocco', 'turkey', 'south-africa']],
] as const;
const thaiSeaCountryCodes: Record<string, string> = {
  'united-states':'US', canada:'CA', australia:'AU', 'new-zealand':'NZ', japan:'JP', 'south-korea':'KR',
  vietnam:'VN', malaysia:'MY', singapore:'SG', thailand:'TH', indonesia:'ID', philippines:'PH',
  kenya:'KE', tanzania:'TZ', uganda:'UG', egypt:'EG', italy:'IT', belgium:'BE', poland:'PL', sweden:'SE',
  greece:'GR', 'sri-lanka':'LK', syria:'SY', guatemala:'GT', morocco:'MA', turkey:'TR', 'south-africa':'ZA',
};
const thaiRegions = new Intl.DisplayNames(['th'], { type: 'region' });

export function PacificCountryLinks({locale}:{locale:CandidateLocale | 'th'}) {
 if (locale === 'th') return <section className="freight-wrap freight-section">
  {thaiSeaGroups.map(([title, countries])=><div className="mb-8" key={title}>
   <h2>{title}</h2>
   <div className="mt-4 flex flex-wrap gap-6">{countries.map(country=>{
    const target=thaiInternalLink(candidatePath(country,'en'));
    return <a key={country} className="underline underline-offset-4" {...target}>
     {thaiSeaCountryCodes[country] ? thaiRegions.of(thaiSeaCountryCodes[country]) : candidateInfo(country,'en').name}
     {target.hrefLang==='en'?' (ภาษาอังกฤษ)':''} ↗
    </a>;
   })}</div>
  </div>)}
 </section>;
 const heading = {en:'Sea freight to Canada and Australia',zh:'加拿大与澳大利亚海运',es:'Flete marítimo a Canadá y Australia',fr:'Fret maritime vers le Canada et l’Australie',ru:'Морской фрахт в Канаду и Австралию',ar:'الشحن البحري إلى كندا وأستراليا',pt:'Frete marítimo para Canadá e Austrália',tr:'Kanada ve Avustralya’ya deniz taşımacılığı'}[locale];
 return <section className="freight-wrap freight-section">
  <h2>{usHeading[locale]}</h2>
  <div className="mt-4"><a className="underline underline-offset-4" href={candidatePath('united-states',locale)}>{candidateInfo('united-states',locale).name} ↗</a></div>
  <h2 className="mt-8">{heading}</h2>
  <div className="flex flex-wrap gap-6 mt-4">{pacificCountrySlugs.map(country=>
   <a className="underline underline-offset-4" key={country} href={candidatePath(country,locale)}>{candidateInfo(country,locale).name} ↗</a>
  )}
   <a className="underline underline-offset-4" href={candidatePath('new-zealand',locale)}>{candidateInfo('new-zealand',locale).name} ↗</a>
  </div>
  <h2 className="mt-8">{eastAsiaHeading[locale]}</h2>
  <div className="flex flex-wrap gap-6 mt-4">{eastAsiaCountrySlugs.map(country=>
   <a className="underline underline-offset-4" key={country} href={candidatePath(country,locale)}>{candidateInfo(country,locale).name} ↗</a>
  )}</div>
  <h2 className="mt-8">{southeastAsiaHeading[locale]}</h2>
  <div className="flex flex-wrap gap-6 mt-4">{southeastAsiaCountrySlugs.map(country=>
   <a className="underline underline-offset-4" key={country} href={candidatePath(country,locale)}>{candidateInfo(country,locale).name} ↗</a>
  )}</div>
  {locale === 'en' && <div className="mt-8">
   <a className="underline underline-offset-4" href={candidatePath('sri-lanka',locale)}>Sri Lanka sea freight via Colombo ↗</a>
  </div>}
  <AfricanCountryLinks locale={locale}/>
  <div className="mt-8 border-t border-[#dedde1] pt-6">
   <a className="underline underline-offset-4 me-6" href={candidatePath('italy',locale)}>{candidateInfo('italy',locale).name} ↗</a>
   {northernPortMarkets.map(country=><a className="underline underline-offset-4 me-6" key={country} href={candidatePath(country,locale)}>{candidateInfo(country,locale).name} ↗</a>)}
   <a className="underline underline-offset-4 me-6" href={candidatePath('morocco',locale)}>{candidateInfo('morocco',locale).name} ↗</a>
   <a className="underline underline-offset-4 me-6" href={candidatePath('turkey',locale)}>{candidateInfo('turkey',locale).name} ↗</a>
   <a className="underline underline-offset-4" href={candidatePath('south-africa',locale)}>{southAfricaCopy[locale].title} ↗</a>
  </div>
 </section>;
}
