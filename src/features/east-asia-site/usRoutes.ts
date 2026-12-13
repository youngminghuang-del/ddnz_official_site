import { copy, entry } from './contentTypes';
import { lanePaths } from '../freight/us-lanes/routes.mjs';
import { usLanes } from '../freight/us-lanes/usLanes';

const parent = '/shipping-from-china-to-united-states/';
const chicago = '/shipping-from-china-to-chicago/';
const ocean = '/services/sea-freight/';
const air = '/services/air-freight/';
const lcl = '/services/lcl-shipping-from-china/';
function lane(id: keyof typeof usLanes, ja: ReturnType<typeof copy>, ko: ReturnType<typeof copy>,
  altJa: string, altKo: string, related: string[]) {
  const source = usLanes[id];
  return {
    ...entry(source.photo.src,altJa,altKo,ja,ko,related,'Freight Export'),
    freight: {destination: {ja:ja.label,ko:ko.label}, service: source.mode==='air'?'Air' as const:'Sea' as const},
    ...('credit' in source.photo ? {credit:source.photo.credit} : {}),
  };
}
export const localizedUsRoutes = {
  [chicago]: {
    ...entry('freight/chicago/corwith-rail-yard.webp','シカゴのCorwith鉄道ターミナル','시카고 코위스 철도 터미널',
      copy('シカゴ','中国からシカゴ・米中西部の倉庫までの輸送','米国西海岸から鉄道でシカゴへ。鉄道ランプで引き取るか、中西部倉庫まで届けるかをZIPコードで比較します。',
        ['鉄道ランプ名と引取可能日','到着するランプ名と搬出の参照番号、無償保管期限を確認してからトラックを予約します。'],
        ['倉庫納品の費用','シャーシ、待機、空コンテナ返却、倉庫での受入枠を見積書に分けて記載できるか確認します。']),
      copy('시카고','중국에서 시카고·미국 중서부 창고까지 운송','미국 서안에서 철도를 이용해 시카고에 도착하는 화물의 견적입니다. 철도 터미널 인수와 중서부 창고 배송을 ZIP 코드로 비교합니다.',
        ['철도 램프와 화물 반출 가능일','실제 철도 터미널, 인수 번호, 무료 보관 종료일을 확인하고 트럭을 예약합니다.'],
        ['중서부 납품 비용 구분','샤시, 대기, 공컨테이너 반납과 입고 예약을 각각 견적에서 확인하세요.']),
      [parent,ocean,lcl],'Freight Export'),
    freight:{destination:{ja:'シカゴ・米中西部',ko:'시카고·미국 중서부'},service:'Sea' as const},
    credit:{label:'Wikimedia Commons',href:'https://commons.wikimedia.org/wiki/File:25-chicago-bnsf-corwith.jpg',license:'File license',licenseHref:'https://commons.wikimedia.org/wiki/File:25-chicago-bnsf-corwith.jpg'},
  },
  [lanePaths.houston]: lane('houston',
    copy('ヒューストン・テキサス','中国からヒューストンへの海上輸送｜テキサス倉庫納品','BayportとBarbours Cutのどちらから搬出するかを確認し、海上運賃、テキサス州内の配送、シャーシと空コンテナ返却を分けて見積もります。',
      ['引き取るターミナルを確認','到着通知のターミナル名とコンテナ番号を運送会社へ共有。予約枠、シャーシ、返却場所を確かめてから手配します。'],
      ['テキサス倉庫の受入条件','倉庫ZIPコードと荷下ろし方法を提示し、車が待機するか貨物を置くかで料金条件が変わるか確認します。']),
    copy('휴스턴·텍사스','중국발 휴스턴 해상운송｜텍사스 창고 배송','베이포트 또는 바버스컷에서 컨테이너를 반출합니다. 해상운임과 텍사스 내 운송, 샤시, 공컨테이너 반납을 별도 견적받으세요.',
      ['터미널과 반출 예약','도착 안내의 터미널 이름 및 컨테이너 번호를 운송사에 전달하고 반출 시간과 샤시, 반납 위치를 확인합니다.'],
      ['텍사스 창고의 하역 계획','창고 ZIP 코드와 하역 방법을 보내 주세요. 차량 대기 후 하역할지 컨테이너를 내려두고 갈지 견적에서 구분합니다.']),
    '米国ヒューストン近郊のBayportコンテナターミナル','미국 휴스턴 인근 베이포트 컨테이너 터미널',[parent,ocean,chicago]),
  [lanePaths.california]: lane('california',
    copy('ロサンゼルス・ロングビーチ','中国からロサンゼルス／ロングビーチへ｜港引取と倉庫配送','同じ南カリフォルニア倉庫のZIPコードで、整コンテナの港引取と混載のCFS引取を比較。内陸エンパイアへの納品も条件を分けます。',
      ['FCLの搬出港を確かめる','到着通知のターミナル名、コンテナ番号、引取予約、シャーシの手配を含めて比較します。'],
      ['LCLは実際のCFS住所を取得','荷分け後の貨物引取場所と引取可能日を確認。倉庫への配送見積もりには梱包寸法、個数と受入時間を添えます。']),
    copy('LA·롱비치','중국발 로스앤젤레스·롱비치 해상운송｜항만 인수와 창고 배송','같은 남부 캘리포니아 창고 ZIP 코드를 기준으로 FCL 터미널 반출과 LCL CFS 인수 비용을 비교합니다. 인랜드엠파이어 배송은 별도 구간으로 확인하세요.',
      ['FCL은 실제 터미널 기준','도착 안내의 터미널과 컨테이너 번호를 맞추고 샤시와 반출 예약의 담당자를 확인합니다.'],
      ['LCL은 CFS 주소와 반출일 확인','혼재화물의 적출 장소, 인도 가능 날짜, 박스 수와 포장 치수를 확인한 뒤 창고 입고 조건으로 트럭 운임을 비교합니다.']),
    'ロサンゼルス港のコンテナ荷役','로스앤젤레스항 컨테이너 하역',[parent,lcl,lanePaths.lax]),
  [lanePaths.newYork]: lane('newYork',
    copy('ニューヨーク・ニュージャージー','中国からNY・NJへの海上輸送｜CFS引取と倉庫納品','ニューヨーク／ニュージャージーの混載CFS引取と貸切コンテナ搬出を比較。現地費用、保管期限と倉庫予約を先に確かめます。',
      ['NJ側の引取先を指定','Newark、Elizabeth、Bayonneのターミナルは所在地が異なります。混載なら連絡票に記されたCFS住所と引取可能日を確認してください。'],
      ['港湾費用と倉庫納品を分ける','混載の書類・取扱・保管費を確認した上で、倉庫ZIPコードと受入時間を伝えてトラック配送を見積もります。']),
    copy('뉴욕·뉴저지','중국발 뉴욕·뉴저지 해상운송｜CFS 인수와 창고 배송','뉴욕·뉴저지로 들어오는 혼재화물 CFS 인수와 FCL 터미널 반출을 비교합니다. 보관 기한과 현지비, 창고 입고 예약에 따라 최종 비용을 나눕니다.',
      ['뉴저지 실제 인도 지점 확인','뉴어크, 엘리자베스, 베이온의 터미널은 서로 다릅니다. LCL은 인도 안내에 기재된 CFS 주소와 출고 가능일을 확인하세요.'],
      ['도착지 비용과 트럭 운임 분리','CFS 작업비, 서류비, 보관비를 확인하고 최종 창고 ZIP 코드와 예약 시간을 전달해 트럭 운임을 견적받습니다.']),
    'ニュージャージー州のポートニューアーク・エリザベス','뉴저지 포트 뉴어크·엘리자베스 터미널',[parent,lcl,ocean]),
  [lanePaths.lax]: lane('lax',
    copy('LAX航空貨物','中国からLAXへの航空貨物｜空港引取・ZIP別倉庫配送','急ぎの部品や補充品を中国からロサンゼルス国際空港へ。梱包後の寸法・実重量・納品希望日をもとに、空港引取と配送を比較します。',
      ['計算重量と航空会社の引受','外装寸法と実重量を提示し、容積重量の換算、端数処理と適用運賃を確認します。電池や液体は引受確認が必要です。'],
      ['航空貨物倉庫での引き継ぎ','荷物を引き渡す取扱会社、倉庫住所、放行番号、引取時間を確認します。配達を頼む場合は受取ZIPコードをご用意ください。']),
    copy('LAX 항공화물','중국발 LAX 항공운송｜항공화물 인수와 ZIP 코드별 배송','긴급 부품이나 재고를 중국에서 로스앤젤레스 국제공항으로 보낼 때, 포장 치수·실중량·납품일로 항공운임을 확인하고 창고 배송을 비교합니다.',
      ['청구 중량과 화물 접수 가능 여부','박스 외부 치수와 무게를 보내 환산 기준과 반올림 규칙을 확인하세요. 배터리나 액체는 항공사 접수 여부를 별도로 확인합니다.'],
      ['공항 화물창고에서 인계','도착 안내의 조업사와 창고 주소, 화물 인도 번호, 픽업 시간을 확인한 뒤 배차하세요. 배송은 최종 ZIP 코드를 기준으로 합니다.']),
    'LAXで撮影されたキャセイカーゴの貨物機','LAX에서 촬영한 캐세이카고 화물기',[parent,air,lanePaths.california]),
};
