import type { SiteLocale } from './contentTypes';

export const eastAsiaRegions = {
  'middle-east':['中東','중동'],'central-asia':['中央アジア','중앙아시아'],'europe':['ヨーロッパ','유럽'],
  'north-america':['北米','북미'],'latin-america':['中南米','중남미'],'africa':['アフリカ','아프리카'],
  'oceania':['オセアニア','오세아니아'],'east-southeast-asia':['東・東南アジア','동아시아·동남아시아'],
  'south-asia':['南アジア','남아시아'],'west-africa':['西アフリカ','서아프리카'],
  'central-africa':['中央アフリカ','중부 아프리카'],'central-america':['中米','중앙아메리카'],
} as const;
export type FreightHomeRegion = keyof typeof eastAsiaRegions;
export function eastAsiaRegionName(locale:SiteLocale, region:FreightHomeRegion) {
  return eastAsiaRegions[region]?.[locale==='ja'?0:1];
}

const ports: Record<string,readonly [string,string]> = {
  'jebel-ali':['ジュベル・アリ','제벨알리'],khorgos:['ホルゴス','호르고스'],rotterdam:['ロッテルダム','로테르담'],
  hamburg:['ハンブルク','함부르크'],'los-angeles':['ロサンゼルス','로스앤젤레스'],vancouver:['バンクーバー','밴쿠버'],
  callao:['カヤオ','카야오'],santos:['サントス','산투스'],lagos:['ラゴス','라고스'],mombasa:['モンバサ','몸바사'],
  sydney:['シドニー','시드니'],melbourne:['メルボルン','멜버른'],jeddah:['ジッダ','제다'],dammam:['ダンマーム','담맘'],
  almaty:['アルマトイ','알마티'],tashkent:['タシケント','타슈켄트'],southampton:['サウサンプトン','사우샘프턴'],gdansk:['グダニスク','그단스크'],
  montreal:['モントリオール','몬트리올'],manzanillo:['マンサニージョ','만사니요'],'san-antonio':['サンアントニオ','산안토니오'],
  tema:['テマ','테마'],durban:['ダーバン','더반'],busan:['釜山','부산'],'ho-chi-minh':['ホーチミン','호찌민'],
  singapore:['シンガポール','싱가포르'],'nhava-sheva':['ナバシェバ','나바셰바'],karachi:['カラチ','카라치'],
  auckland:['オークランド','오클랜드'],'laem-chabang':['レムチャバン','램차방'],latakia:['ラタキア','라타키아'],
  alexandria:['アレクサンドリア','알렉산드리아'],'dar-es-salaam':['ダルエスサラーム','다르에스살람'],
  kampala:['カンパラ','캄팔라'],'puerto-quetzal':['プエルト・ケツァル','푸에르토케찰'],
  'le-havre':['ル・アーヴル','르아브르'],genoa:['ジェノヴァ','제노바'],sines:['シーネス','시네스'],ambarli:['アンバルル','암바를르'],
};
export const eastAsiaPortLabel = (locale:SiteLocale,id:string) => ports[id]?.[locale==='ja'?0:1];

export const eastAsiaFreightHome = {
 ja: {
   title:'中国からの貨物輸送', lead:'中国で仕入れた商品や発注済みの貨物を、貨量、出荷可能日と納入先から見積もります。',
   quote:'輸送の見積もりを依頼', roles:'DDNZが中国側の集荷と輸出引渡しを調整し、Heaven Bornが国際輸送を担当します。',
   groups:['海上輸送','航空輸送','鉄道輸送','指定住所への配送'],
   options:[
      [['コンテナ貸切 FCL','専用コンテナを使う海上輸送'],['海上混載 LCL','段ボール、パレット、木箱を混載']],
      [['中国発航空輸送','航路・締切と課金重量を確認']],
      [['中国・欧州の鉄道','欧州の到着ターミナルを比較'],['中国・中央アジアの鉄道','越境と最終納品区間を確認']],
      [['海上混載のDDP配送','貨物と納入先を基に対応可否を確認']],
   ],
   photos:['中国側の輸送現場','前の写真','次の写真','フォークリフトでの積込','倉庫での入荷と数量確認','パレット貨物の固定','コンテナ積込後の引渡し'],
   map:{title:'中国から世界の納入先へ',eyebrow:'中国発の貨物輸送',intro:'地域と航路を選び、輸送条件を確認できます。',scopeNote:'地点と線はルートの目安です。貨物と納品先により実際の輸送手配が異なります。',regionLabel:'輸送先の地域',destinationLabel:'輸送先一覧',cta:'輸送の見積もりを依頼',originLabel:'中国・華南',allRegions:'すべての地域'},
   mapLabels:{scope:(markets:number,areas:number)=>areas+'地域・'+markets+'の到着地点から、候補の港や納入先を確認できます。',all:(n:number)=>'全'+n+'地点を表示',fewer:'主な到着地点を表示',recent:'最新の国別貨物輸送ガイド',guide:'国別ガイド',guideFor:(country:string)=>country+'向け輸送ガイド'},
 },
 ko: {
   title:'중국발 국제운송', lead:'중국에서 구매한 상품과 발주 완료 화물을 화물량, 출고일과 도착지를 기준으로 견적합니다.',
   quote:'운송 견적 요청', roles:'DDNZ는 중국 현지 집하와 수출 인계를 조정하고 Heaven Born은 국제운송을 맡습니다.',
   groups:['해상운송','항공운송','철도운송','지정지 배송'],
   options:[
      [['FCL 단독 컨테이너','화물 전용 컨테이너를 예약합니다'],['LCL 혼재운송','박스, 팔레트 또는 목상자를 혼재 적입합니다']],
      [['중국발 항공운송','운항편과 항공 청구중량을 확인합니다']],
      [['중국–유럽 철도','유럽 도착 터미널을 비교합니다'],['중국–중앙아시아 철도','국경 통과와 최종 운송 구간을 확인합니다']],
      [['LCL DDP 배송','화물과 최종 주소를 기준으로 취급 가능 여부를 확인합니다']],
   ],
   photos:['중국 출발지의 화물 작업','이전 사진','다음 사진','지게차 컨테이너 적입','창고 입고·수량 확인','팔레트 고정','적입 뒤 컨테이너 인계'],
   map:{title:'중국에서 전 세계 도착지까지',eyebrow:'중국발 국제운송',intro:'도착 지역과 노선을 선택해 운송 조건을 확인하세요.',scopeNote:'지도는 위치와 연결 경로를 참고하는 용도입니다. 실제 운송은 화물과 최종 주소에 따라 달라집니다.',regionLabel:'도착 지역',destinationLabel:'도착지 목록',cta:'운송 견적 요청',originLabel:'중국 화남',allRegions:'모든 지역'},
   mapLabels:{scope:(markets:number,areas:number)=>areas+'개 지역의 '+markets+'개 운송 지점을 보실 수 있습니다. 지역을 선택해 견적을 요청하세요.',all:(n:number)=>'전체 '+n+'개 지점 보기',fewer:'주요 지점만 보기',recent:'최근 국가별 운송 안내',guide:'국가별 운송 안내',guideFor:(country:string)=>country+'행 운송 안내'},
 },
} as const;
