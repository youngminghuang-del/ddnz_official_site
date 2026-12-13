import { ddnzOrganization, hbOrganization } from '../../east-asia-site/organizationSchema';
import { eastAsiaSiteAlternates } from '../../east-asia-site/routes.mjs';
import { canonicalSiteUrl } from '../../../lib/notionArticleRouting';
import { isVietnameseReleaseEnabled } from '../../vietnamese-preview/routes.mjs';

export const nativeEastAsia = {
  japan: {
    locale: 'ja', code: 'JP', country: '日本', port: '東京港', portCode: 'TOKYO',
    title: '中国から日本への海上輸送｜東京港の運賃・日数・倉庫納品見積もり',
    heading: '中国から日本への海上輸送',
    intro: '中国発・東京港向けの海上運賃と航海日数を確認できます。FCLと海上混載（LCL）を比較し、港での引取や国内倉庫への配送は、梱包明細と納品先の郵便番号から見積もります。',
    description: '中国から日本への海上輸送。深圳・蛇口／広州・南沙から東京港までのFCL参考運賃と航海日数を確認。LCL、輸入通関、倉庫納品は貨物情報と納品先の郵便番号で見積もり。',
    navigation: ['海上運賃・日数', '港引取と倉庫納品', '輸入通関・書類'],
    skip: '本文へ移動', language: '表示言語', breadcrumb: '現在の位置', home: 'ホーム', service: '海上輸送',
    portMap: '主な到着港', mapNote: '港の位置は目安です。荷揚げターミナルは船便ごとにご確認ください。',
    quote: '倉庫納品の見積もり', quoteIntro: '納品先の郵便番号と貨物情報を入力すると、次の見積もりフォームに引き継がれます。',
    postcode: '納品先の郵便番号', example: '135-0064', pattern: '[0-9]{3}-?[0-9]{4}',
    postalHint: '半角7桁。例 135-0064',
    origin: '中国側の集荷都市・港', originHint: '例 深圳・蛇口', cargo: '品名・梱包後の寸法と重量', cargoHint: '例 店舗用什器、4木箱、各120×80×90 cm、合計640 kg',
    mode: '輸送方法', modes: ['未定・比較したい', 'FCL（コンテナ貸切）', 'LCL（海上混載）'],
    next: '見積もりフォームへ', nextNote: '次の画面で輸入者、搬入予約、荷下ろし条件などを追記できます。',
    destination: '日本（東京港経由）・納品先郵便番号',
    quoteNote: 'Warehouse delivery via Tokyo Port. Please separate ocean freight, Japan import clearance, taxes and local delivery. Confirm delivery appointment, unloading and empty return as applicable.',
    rate: {
      costTitle: '{port}までの海上運賃と航海日数', sailing: '港から港までの航海日数', days: '日', routes: '件の航路サンプル',
      main: 'コンテナ1本あたりの海上運賃（USD）', reference: '2026年第4四半期のFCL参考値', origins: 'サンプルの積出港',
      scope: 'この参考値は海上区間のみ。中国側の集荷、日本側の港湾費用・輸入通関・税金・倉庫納品は別途確認します。予約可能な船便、運賃、有効期限をご確認ください。',
      other: 'LCLは梱包後の容積（CBM）・総重量・CFSの条件で見積もります。空輸は計算重量と航空会社の引受条件を個別に確認します。',
    },
    origins: { SHEKOU: '深圳・蛇口', NANSHA: '広州・南沙' }, originTable: '中国の積出港',
    quoteFactorsHeading: '東京港の運賃と倉庫納品の費用はどう違いますか？',
    quoteFactors: [
      ['FCLはコンテナ単位、LCLは梱包明細で確認', '上のFCL表は出港地別の海上区間の参考値です。LCLは箱数・外寸・総重量、到着CFSからの引取方法を伝えると、荷物に合う見積もりを依頼できます。'],
      ['納期は船の到着日と搬出・納品日を分ける', '港間の航海日数のほか、国内受取までの予定を確認します。東京港到着後の搬出や混載貨物の引取、通関、配送予約は別の工程です。'],
      ['倉庫までの総額に必要な情報', '納品先の郵便番号、貨物の寸法と重量、受取可能時間、荷下ろし条件を共有してください。中国側費用、海上運賃、日本側の港湾費用や配送費を分けて見積書で確認できます。'],
    ],
    deliveryHeading: '東京港に着いてから倉庫に届くまで',
    delivery: [
      ['FCLの港引取', '自社指定の通関業者や運送会社がある場合は、荷揚げターミナル、引取可能日、フリータイム、空コンテナの返却先を先に確認します。'],
      ['LCLで在庫を補充', '船が到着しても、CFSでのデバンニングと通関が終わるまで引き取れません。CFS、貨物の引取可能日、取扱料と倉庫までの配送料を分けてお見積もりします。'],
      ['倉庫の受入日時から逆算', '納品先の郵便番号、受入枠、車両制限、フォークリフトや荷下ろしの手配をお知らせください。船の到着日、搬出可能日、倉庫納品日を分けて確認します。'],
    ],
    customsHeading: '日本への輸入で先に確認する書類',
    customs: [
      ['NACCS・輸入通関', '日本側の輸入者と通関業者を確認し、インボイス・パッキングリスト・B/Lで、品名、数量、荷印、荷送人と荷受人の表記をそろえます。'],
      ['出港前報告（AFR）', '海上コンテナのAFRは、該当する船会社や利用運送事業者と提出時期を確認します。工場出荷後の梱包変更もB/L指示書の締切前に共有してください。'],
      ['関税・輸入消費税', '商品ごとにHSコードと課税価格を確認し、見積書では通関料・関税・輸入消費税・国内配送費の負担先を明記します。'],
    ],
    authority: ['日本税関の出港前報告制度', 'https://www.customs.go.jp/news/news/advance5_j/annex.htm'],
    relatedHeading: '輸送と中国側の出荷準備',
    related: [
      ['整コンテナ海上輸送 FCL', '/services/sea-freight/'],
      ['海上混載便 LCL', '/services/lcl-shipping-from-china/'],
      ['中国での出荷前検品・梱包確認', '/sourcing-services/inspection-quality-control/'],
    ],
    provider: '中国側の出荷調整はDDNZ、貨物と輸送条件の確認および輸送手配はHeaven Born（HB）が担当します。',
  },
  'south-korea': {
    locale: 'ko', code: 'KR', country: '한국', port: '부산항', portCode: 'BUSAN',
    title: '중국에서 한국까지 해상운송｜부산항 운임·기간·창고 배송 견적',
    heading: '중국에서 한국까지 해상운송',
    intro: '중국발 부산항 해상운임과 운송 기간을 비교하세요. 여러 공장의 화물을 한 컨테이너로 보내거나 LCL로 입고할 때, 항만 인수와 국내 창고 배송 비용을 나눠 견적을 받을 수 있습니다.',
    description: '중국에서 한국으로 수입할 때 선전·셔커우와 광저우·난사에서 부산항까지의 FCL 참고 운임과 운송 기간을 비교하세요. LCL, 수입통관, 창고 배송은 화물 정보와 도착지 우편번호로 견적을 요청하세요.',
    navigation: ['해상운임·운송 기간', '부산항 반출·창고 입고', '수입통관·서류'],
    skip: '본문 바로가기', language: '페이지 언어', breadcrumb: '현재 위치', home: '홈', service: '해상운송',
    portMap: '주요 도착항', mapNote: '항만 위치는 참고용입니다. 실제 하역 터미널은 선적 건별로 확인하세요.',
    quote: '창고 배송 견적 받기', quoteIntro: '받는 창고의 우편번호와 화물 정보를 입력하면 다음 견적 양식에 반영됩니다.',
    postcode: '창고 우편번호', example: '46757', pattern: '[0-9]{5}', postalHint: '숫자 5자리. 예 46757',
    origin: '중국 픽업 도시·출발항', originHint: '예: 선전 셔커우', cargo: '품명·포장 후 치수와 총중량', cargoHint: '예: 주방기기 2팔레트, 각 120×100×140 cm, 총 480 kg',
    mode: '운송 방식', modes: ['비교 후 결정', 'FCL(컨테이너 단독)', 'LCL(혼재화물)'],
    next: '견적 양식으로 이동', nextNote: '다음 화면에서 수입자, 입고 희망일, 하역 장비나 차량 진입 조건을 추가할 수 있습니다.',
    destination: '한국 부산항 경유 · 창고 우편번호',
    quoteNote: 'Warehouse delivery via Busan Port. Please quote ocean freight, CFS or terminal release, import clearance, duties and inland trucking separately as applicable.',
    rate: {
      costTitle: '{port}까지 해상운임과 운송 기간', sailing: '출발항에서 도착항까지', days: '일', routes: '개 선편 표본',
      main: '컨테이너 1대 기준 해상운임(USD)', reference: '2026년 4분기 FCL 참고 운임', origins: '표본 출발항',
      scope: '해상 구간의 참고값입니다. 중국 내 픽업, 부산항·CFS 비용, 관세·부가세 및 창고 운송료는 별도입니다. 실제 선편과 운임 유효기간은 예약 전에 확인하세요.',
      other: 'LCL 운임은 CBM·총중량과 도착 CFS 조건으로 별도 산정합니다. 항공은 청구 중량 및 항공사의 화물 접수 조건 확인이 필요합니다.',
    },
    origins: { SHEKOU: '선전·셔커우', NANSHA: '광저우·난사' }, originTable: '중국 출발항',
    quoteFactorsHeading: '부산항까지 운임과 창고 도착 견적은 어떻게 다른가요?',
    quoteFactors: [
      ['FCL은 컨테이너 단위, LCL은 포장 후 부피와 중량', '위의 FCL 참고 운임은 출발항에서 부산항까지 해상 구간의 표본입니다. LCL 견적에는 박스 수, 외부 치수, 총중량, 도착 CFS에서 인수할지 창고까지 보낼지를 알려 주세요.'],
      ['부산항 입항·반출·창고 입고일을 각각 확인', '해상운송 기간은 항만 사이 기준입니다. 국내 창고에는 통관, CFS 적출이나 터미널 반출, 배차와 입고 예약을 거쳐 도착합니다.'],
      ['우편번호로 국내 배송과 하역 범위 구분', '창고 우편번호와 입고 시간, 차량 제한 및 지게차 사용 여부를 확인합니다. 중국 내 집하, 해상 운임, 부산 도착지 비용과 국내 배송비를 구분해 견적을 요청하세요.'],
    ],
    deliveryHeading: '부산항 반출과 국내 창고 입고, 어디까지 견적에 넣을까요?',
    delivery: [
      ['부산항에서 컨테이너 인수', '관세사와 국내 운송사를 따로 쓰는 경우 하역 터미널, 화물 인도 가능 시점, 무료 장치·사용 기간, 공컨테이너 반납지를 먼저 확인하세요. 통관 수리와 선사의 인도 조건을 각각 확인해야 합니다.'],
      ['LCL 소량 입고', 'LCL은 도착 CFS에서 컨테이너를 풀고 나서 개별 화물을 인수합니다. 항만 도착일과 출고 가능일을 구분하고 CFS 작업비, 보관료와 창고 배송료를 항목별로 확인하세요.'],
      ['여러 공장의 물량을 한 창고로', '공장별 박스 번호, 최종 포장명세서와 거래명세를 맞춘 뒤 합적합니다. 창고 우편번호, 입고 예약 시간, 도크나 지게차 사용 가능 여부에 따라 국내 운송·하역비가 달라집니다.'],
    ],
    customsHeading: '부산 수입통관에 앞서 준비할 서류',
    customs: [
      ['UNI-PASS 수입신고', '수입자와 신고 담당자를 정한 뒤 상업송장, 포장명세서, 선하증권(B/L)의 품명·수량·수하인을 맞춰 주세요.'],
      ['한중 FTA 원산지 확인', '협정세율을 검토하는 경우, 품목별 HS코드와 적용 요건, 원산지증명서 필요 여부를 관세사와 확인하세요. 여러 공장의 물량은 공급처별 자료를 구분해 두세요.'],
      ['세금과 국내 운송비 구분', '관세·부가세 부담 주체와 통관 대행료를 확인하고 항만 반출, 차량 운송, 하역과 공컨테이너 반납을 서로 다른 견적 항목으로 요청하세요.'],
    ],
    authority: ['관세청 수입통관 절차', 'https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?cntntsId=817&mi=2819'],
    relatedHeading: '운송 방식과 중국 출고 준비',
    related: [
      ['FCL 해상운송 안내', '/services/sea-freight/'],
      ['LCL 해상 혼재 안내', '/services/lcl-shipping-from-china/'],
      ['중국 내 집하·합적 및 수출 준비', '/sourcing-services/consolidation-export/'],
    ],
    provider: 'DDNZ는 중국 내 출고를 조율하고, Heaven Born(HB)은 화물과 운송 조건을 검토한 뒤 합의한 범위의 운송을 맡습니다.',
  },
} as const;

export type EastAsiaCountry = keyof typeof nativeEastAsia;
export type NativeEastAsiaLanguage = typeof nativeEastAsia[EastAsiaCountry]['locale'];
export const eastAsiaCountries = Object.keys(nativeEastAsia) as EastAsiaCountry[];
export const eastAsiaBase = (country: EastAsiaCountry) => '/shipping-from-china-to-' + country + '/';
export const eastAsiaNativePath = (country: EastAsiaCountry) => '/' + nativeEastAsia[country].locale + eastAsiaBase(country);
export function eastAsiaCountry(path: string) {
  const slug = path.replace(/\/+$/, '').split('/').at(-1);
  return eastAsiaCountries.find(country => slug === eastAsiaBase(country).slice(1, -1));
}
export function eastAsiaNativeRoute(path: string) {
  const normalized = path.replace(/\/?$/, '/');
  return eastAsiaCountries.find(country => eastAsiaNativePath(country) === normalized);
}
export function eastAsiaNativeAlternate(path: string) {
  const country = eastAsiaCountry(path);
  return country && { hrefLang: nativeEastAsia[country].locale, href: canonicalSiteUrl(eastAsiaNativePath(country)) };
}
export const eastAsiaLanguageNames: Record<string, string> = {
  en: 'English', 'zh-cn': '中文', ru: 'Русский', fr: 'Français', es: 'Español',
  ar: 'العربية', pt: 'Português', tr: 'Türkçe', th: 'ไทย', vi: 'Tiếng Việt', ja: '日本語', ko: '한국어',
};
export function eastAsiaAlternates(country: EastAsiaCountry) {
  const group = eastAsiaSiteAlternates(eastAsiaBase(country));
  if (group) return group;
  const langs = ['en', 'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr',
    ...(import.meta.env?.VITE_DDNZ_THAI_RELEASE === '1' ? ['th'] : []), ...(isVietnameseReleaseEnabled() ? ['vi'] : []), nativeEastAsia[country].locale];
  return langs.map(hrefLang => ({
    hrefLang, href: canonicalSiteUrl((hrefLang === 'en' ? '' : '/' + hrefLang) + eastAsiaBase(country)),
  }));
}
export function eastAsiaTrail(country: EastAsiaCountry) {
  const c = nativeEastAsia[country];
  return [{ name: c.locale === 'ja' ? 'ホーム' : '홈', path: '/' + c.locale + '/' },
    { name: c.locale === 'ja' ? '海上輸送' : '해상운송', path: '/' + c.locale + '/services/sea-freight/' },
    { name: c.heading, path: eastAsiaNativePath(country) }];
}
export function eastAsiaSchema(country: EastAsiaCountry) {
  const c = nativeEastAsia[country];
  const url = canonicalSiteUrl(eastAsiaNativePath(country));
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: c.heading, description: c.description, inLanguage: c.locale,
      publisher:{'@id':ddnzOrganization['@id']},
      mainEntity: { '@id': url + '#service' }, breadcrumb: { '@id': url + '#breadcrumb' } },
    { '@type': 'Service', '@id': url + '#service', url, name: c.heading, description: c.description,
      provider: { '@id': hbOrganization['@id'] },
      serviceType: c.service,
      areaServed: { '@type': 'Country', name: c.country, identifier: c.code } },
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: eastAsiaTrail(country)
      .map(({name, path}, i) => ({ '@type': 'ListItem', position: i + 1, name, item: canonicalSiteUrl(path) })) },
    ddnzOrganization, hbOrganization,
  ] };
}
