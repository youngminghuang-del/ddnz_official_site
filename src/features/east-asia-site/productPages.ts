import { copy,entry,type SitePage } from './contentTypes';

const sourcing = (name: string) => '/sourcing/'+name+'/';
const food = sourcing('food-processing-machinery-from-china');
const kitchen = sourcing('commercial-kitchen-equipment-from-china');
const cooling = '/refrigeration-equipment/';
const ebikes = sourcing('electric-bicycles-from-china');
const scooter = sourcing('electric-scooters-from-china');
const mobile = sourcing('mobile-accessories-from-china');
const films = '/screen-protectors/';
const cases = '/phone-cases/';
const audit = '/sourcing-services/inspection-quality-control/';
const power = sourcing('portable-power-stations-from-china');
const outdoor = sourcing('outdoor-products-from-china');
const audio = sourcing('audio-speakers-from-china');
const ice = sourcing('commercial-ice-machines-from-china');
const coffee = sourcing('commercial-coffee-machines-from-china');
const restaurant = sourcing('restaurant-kitchen-packages-from-china');
const generator = [power,outdoor,audit];
type Words = [label:string, name:string, intent:string, title:string, body:string];
function product(image: string, imageJa: string, imageKo: string, ja: Words, ko: Words, links: string[]) {
  return {...entry(image,imageJa,imageKo,
    copy(ja[0],ja[1],ja[2],[ja[3],ja[4]]),
    copy(ko[0],ko[1],ko[2],[ko[3],ko[4]]),
    links,'Product Sourcing'), catalogReference:true};
}

export const productPages: Record<string, SitePage> = {
  [sourcing('commercial-refrigerated-bakery-display-cases-from-china')]: product(
    'product-showcase/refrigeration/merchandising/cake-floor-curved.webp','曲面ガラスの冷蔵ショーケース','곡면 유리형 냉장 쇼케이스',
    ['冷蔵ショーケース','中国製の業務用冷蔵ケーキショーケース','洋菓子店とベーカリーの仕入れ向けに、冷蔵ショーケースの床置き・卓上タイプ、棚の奥行と給電条件を比較します。','商品サイズと補充動線','ケーキの高さ、トレー寸法、扉を開ける側と店内での搬入経路を確認します。必要温度は商品に合わせて指定してください。'],
    ['냉장 쇼케이스','중국산 업소용 케이크 냉장 쇼케이스 도매','베이커리·디저트 매장용 바닥형과 탁상형 냉장 쇼케이스의 진열 공간, 전원과 설치 조건을 비교하세요.','진열 상품과 보충 동선','케이크 높이와 트레이 치수, 출입문 방향, 반입 통로를 확인하세요. 필요한 냉장 온도는 보관 상품을 기준으로 알려 주세요.'],[cooling,kitchen,coffee]),
  [sourcing('commercial-refrigerated-ingredient-rails-from-china')]: product(
    'product-showcase/refrigeration/merchandising/ingredient-rail.webp','卓上冷蔵トッピングレール','탁상형 냉장 토핑 레일',
    ['冷蔵トッピングレール','中国製業務用冷蔵トッピングレールの仕入れ','ピザやサンドイッチの下ごしらえ向けに、卓上冷蔵レールのホテルパン規格、蓋と設置寸法を比べます。','作業台と容器の規格','容器のサイズ・個数、開閉方向、作業台奥行、使用温度を伝えてください。清掃と補充の際に使う空間も確かめます。'],
    ['냉장 토핑 레일','중국산 업소용 탁상 냉장 토핑 레일 도매','피자·샌드위치 작업대용 냉장 토핑 레일의 용기 규격, 뚜껑과 설치 치수를 비교합니다.','용기 수와 작업대 치수','필요한 팬 규격과 수량, 뚜껑 방향, 작업대 깊이와 사용 온도를 알려 주세요. 재료 보충과 세척 공간까지 확인합니다.'],[cooling,kitchen,restaurant]),
  [sourcing('electric-utility-vehicles-from-china')]: product(
    'electric-utility-vehicles/delivery-main.webp','積載デッキ付き四輪電動車','적재함이 있는 4륜 전동차',
    ['四輪電動車','中国製の四輪電動作業車｜法人卸・OEM','施設内の配送、敷地内巡回、構内移動向けに、中国製四輪電動作業車の座席、荷台、バッテリーと充電を比較できます。','施設内の運用条件から選定','最大積載、走行区間の幅、傾斜、連続稼働と充電時の運用を指定します。使用地域の要件は仕入れ前に買い手側でご確認ください。'],
    ['4륜 전동차','중국산 4륜 전동 작업차 도매·OEM','시설 내 물류, 순찰, 인원 이동에 사용하는 4륜 전동 작업차의 좌석 수, 적재함, 배터리와 충전 조건을 비교하세요.','시설 안의 운행 환경','최대 적재량, 통로 폭, 경사, 연속 사용 시간과 충전 계획을 알려 주세요. 사용 지역의 적용 조건도 발주 전에 확인합니다.'],[sourcing('electric-tricycles-from-china'),ebikes,audit]),
  [sourcing('electric-tricycles-from-china')]: product(
    'electric-tricycles/wide-main.webp','荷台と広幅タイヤを備えた電動三輪車','적재함과 광폭 타이어가 있는 전동 삼륜차',
    ['電動三輪車','中国製の電動三輪車｜配送・法人向け卸','配送や施設作業向けの電動三輪車を比較。荷台、車幅、ブレーキ、バッテリー構成を用途とロットに合わせて確認します。','配達区間と荷台の条件','積む荷物の寸法と重量、通路幅、必要な荷台形状、充電器仕様をお知らせください。'],
    ['전동 삼륜차','중국산 전동 삼륜차 배송용·사업자 도매','배송과 시설 작업용 전동 삼륜차의 적재함, 차폭, 제동부, 배터리 구성과 도매 발주 조건을 비교합니다.','배송 동선과 적재함 조건','실제 적재물 크기·무게, 통로 폭, 필요한 적재함 형태와 충전기 규격을 전달해 주세요.'],[sourcing('electric-utility-vehicles-from-china'),ebikes,audit]),
  [ebikes]: product(
    'electric-bicycles/b1-hero.webp','折りたたみ式電動自転車の製品写真','접이식 전기자전거 제품 사진',
    ['電動自転車','中国製電動自転車の法人卸・OEM','折りたたみ式、ファットタイヤ、街乗り向けの電動自転車を比較。車体と制動、アシスト、バッテリーと包装を機種別に確認します。','車体と電装を機種ごとに確認','フレーム寸法、タイヤ、ブレーキ、バッテリー脱着、充電器と組立箱のサイズを確認し、サンプルと量産条件を決めます。'],
    ['전기자전거','중국산 전기자전거 도매 조달·OEM','접이식과 광폭 타이어, 도심형 전기자전거를 비교할 수 있습니다. 프레임, 브레이크, 구동계와 배터리·포장을 모델별로 확인하세요.','모델마다 전장 구성 비교','프레임 치수와 타이어, 제동부, 배터리 탈착, 충전기와 출고 박스를 확인한 뒤 샘플과 양산 조건을 정합니다.'],[scooter,sourcing('electric-tricycles-from-china'),audit]),
  [sourcing('home-energy-storage-from-china')]: product(
    'home-storage/hv-modules.webp','モジュール式住宅用蓄電池','모듈형 주택용 에너지 저장 배터리',
    ['住宅用蓄電池','中国製の住宅用蓄電池｜卸仕入れ・構成確認','壁掛け・ラック・積層モジュールの住宅用蓄電池を、定格電圧、容量、インバーターとの適合と輸出条件から比較します。','インバーターと設置場所を共有','検討品の定格容量、接続電圧、通信方式、設置環境を確認。電池資料と輸送受入条件も機種別に確認してください。'],
    ['가정용 에너지 저장장치','중국산 가정용 ESS 배터리 도매·구성 상담','벽걸이형과 랙형, 적층형 가정용 배터리의 정격전압·용량·인버터 호환 범위와 수출 조건을 비교합니다.','인버터와 설치 조건 전달','정격 용량, 연결 전압, 통신 방식과 설치 환경을 확인하세요. 배터리 자료와 운송 접수 조건은 모델별로 확인합니다.'],[power,'/services/dangerous-goods-shipping-from-china/',audit]),
  [sourcing('electric-scooter-spare-parts-from-china')]: product(
    'scooter-parts/motor-wheel.webp','電動キックボード用ホイールモーター','전동킥보드 허브모터 부품',
    ['電動キックボード部品','中国製電動キックボード交換部品｜卸仕入れ','ホイールモーター、スロットルなどの交換部品を、取付寸法、電圧、コネクターと機種の適合条件から確認します。','互換性を確認して発注','旧部品の品番・写真、電圧、軸径、コネクター形状と必要数量を共有してください。見た目が似た部品でも接続が異なる場合があります。'],
    ['전동킥보드 부품','중국산 전동킥보드 교체 부품 도매','허브모터나 스로틀 등 교체 부품을 전압, 장착 치수, 커넥터와 사용 모델에 맞춰 비교합니다.','기존 부품과 호환 확인','기존 부품의 품번·사진, 정격전압, 축 치수, 커넥터 모양과 수량을 보내 주세요. 외형이 비슷해도 연결 규격이 다를 수 있습니다.'],[scooter,ebikes,audit]),
  [scooter]: product(
    'electric-mobility/p1-hero.webp','電動キックボードの製品写真','전동킥보드 제품 사진',
    ['電動キックボード','中国製電動キックボード｜法人卸・OEM','成人向け折りたたみ式、デュアルモーター、座席付きや子ども向けなど、機種別にバッテリー、制動、梱包を比較します。','機種・市場・安全書類をそろえる','希望車種、用途、電圧と充電器、必要数量、販売市場で必要になる書類を、サンプル発注前に共有してください。'],
    ['전동킥보드','중국산 전동킥보드 도매·OEM','성인용 접이식, 듀얼모터, 좌석형, 어린이용 등 모델별로 배터리·제동부·포장 조건을 비교하세요.','모델과 판매 시장을 함께 명시','희망 모델과 사용 환경, 정격전압·충전기, 수량과 판매지역에서 필요한 서류를 샘플 발주 전에 확인합니다.'],[sourcing('electric-scooter-spare-parts-from-china'),ebikes,audit]),
  [cases]: product(
    '/mobile-sourcing-media/case-colorways-ddnz-v1.webp','同じシリーズの色違いスマホケース','같은 시리즈의 색상별 휴대폰 케이스',
    ['スマホケース','中国製スマホケース｜製造・機種別の卸見積もり','対応機種、TPU・PCなどの材質、色と仕上げでスマホケースを比較。モデル別の数量やロゴ入り包装で見積もれます。','機種構成と装着サンプル','カメラ開口、ボタンの感触、ケースの厚み・黄ばみ対策を試作品で確認します。数量は機種・色ごとの内訳を指定してください。'],
    ['휴대폰 케이스','중국산 휴대폰 케이스 제조·기종별 도매 견적','지원 기종과 TPU·PC 등 재질, 색상과 마감별 케이스를 비교하고 모델별 수량 및 로고 포장으로 견적을 요청하세요.','장착 샘플과 기종별 발주량','카메라 홀, 버튼감, 두께와 변색 대응을 샘플로 확인합니다. 기종과 색상별 수량을 따로 보내 주세요.'],[mobile,'/phone-cases/materials-and-pricing/','/phone-straps-charms/']),
  ['/phone-cases/materials-and-pricing/']: product(
    '/mobile-sourcing-media/finish-comparison-v2.webp','スマホケースの表面仕上げ比較','휴대폰 케이스 표면 마감 비교',
    ['ケースの材質と価格','スマホケースの卸価格差｜TPU・PC・仕上げを比較','同じ機種向けでも、材質、厚み、表面処理、印刷、包装と発注数量で見積もりが変わります。条件をそろえて比較してください。','原価の差が出る項目','本体素材だけでなく、印刷や型代、耐摩耗性、金具と外箱を項目別に確認し、見積りの条件を揃えます。'],
    ['케이스 재질과 가격','휴대폰 케이스 도매가 차이｜TPU·PC·마감 비교','같은 기종용이라도 원재료, 두께, 표면 가공, 인쇄·포장과 발주 수량에 따라 케이스 견적이 달라집니다.','단가 차이가 나는 사양 정리','소재뿐 아니라 인쇄·금형, 마모 기준, 부자재와 외부 박스를 항목별로 확인해 비교 기준을 맞추세요.'],[cases,mobile,audit]),
  ['/phone-straps-charms/']: product(
    '/mobile-sourcing-media/rope-ddnz-v1.webp','ロープタイプのスマホストラップ','로프형 휴대폰 스트랩',
    ['ストラップ・チャーム','中国製スマホストラップ・チャームの卸仕入れ','ロープ、ショルダー、手首タイプや飾り付きストラップを、取付部、素材、長さ、色と包装から比較します。','金具と取付部の耐久性','接続パーツの寸法、摩耗、締結、タグの厚みとケースへの装着条件をサンプルで確認してください。'],
    ['휴대폰 스트랩·참','중국산 휴대폰 스트랩·참 도매 견적','로프형, 숄더형, 손목형 및 장식 스트랩의 길이, 재질, 색상과 연결 장치를 비교합니다.','금속 부품과 연결부 확인','연결구 치수와 마모, 고정 방식, 스트랩 태그 두께와 케이스 장착 조건을 샘플에서 비교하세요.'],[cases,mobile,audit]),
  [films]: product(
    'bear-glass/hd-packaging.webp','透明タイプのスマホ保護ガラス包装','투명형 휴대폰 강화유리 보호필름 포장',
    ['スマホ保護フィルム','中国製スマホ保護フィルム｜強化ガラスの法人卸','透明、高透明、のぞき見防止などの保護フィルムを対応機種、形状、貼付け治具、包装で比較できます。','機種リストと販売時の貼付け条件','画面の曲面、ケース干渉、指紋認証部の確認をサンプルで行い、モデル別数量と貼付けキットの内容を決めます。'],
    ['휴대폰 보호필름','중국산 휴대폰 보호필름·강화유리 도매','투명형과 사생활 보호형 등 화면 보호필름을 지원 기종, 유리 형상, 부착 도구와 포장 조건으로 비교할 수 있습니다.','기종 리스트와 부착 조건','화면 곡면과 케이스 간섭, 지문인식 영역을 샘플로 확인하고 모델별 수량과 부착 동봉품을 정합니다.'],[mobile,'/screen-protectors/wholesale-for-stores/','/screen-protectors/private-label/']),
  ['/screen-protectors/wholesale-for-stores/']: product(
    '/screen-protector-media/assets/001-kit-photo.jpg','機種別保護ガラスの貼付けキット','기종별 보호필름 부착 키트',
    ['店舗向け保護ガラス仕入れ','スマホ修理店・小売店向け保護フィルムの機種別卸仕入れ','売れ筋のスマホ機種、貼付け方式、再注文しやすい包装を基に、中国製保護ガラスの初回発注を準備します。','店頭の売れ筋から初回ロットを組む','設置スタッフと互換ケースを確認し、機種別の販売数と欠品しやすさで仕入れ配分を決めます。'],
    ['매장용 보호필름 도매','휴대폰 수리점·소매점용 보호필름 기종별 사입','판매량이 많은 기종과 부착 방식, 재주문 시 구분하기 쉬운 포장을 기준으로 중국산 보호필름 초도 발주를 준비합니다.','매장 판매 기종부터 수량 결정','기종별 판매량과 재고 부족 빈도를 기준으로 발주하고, 직원 부착 과정과 케이스 간섭도 확인하세요.'],[films,mobile,'/screen-protectors/private-label/']),
  ['/screen-protectors/private-label/']: product(
    '/screen-protector-media/assets/titan-kit.jpg','専用包装と保護ガラスのセット例','전용 포장과 보호유리 세트 예시',
    ['保護フィルムOEM','スマホ保護フィルムのプライベートブランド・OEM','中国の保護フィルムOEMで、ガラスの仕様、貼付けキット、ロゴ、印刷版と小売包装を確認します。','包装の展開図と承認サンプル','印刷色、バーコードの位置、多言語表記、同梱する部材を決めてから量産を始め、印刷と梱包の検品基準を合わせます。'],
    ['보호필름 자체 브랜드','휴대폰 보호필름 자체 브랜드·OEM 제작','중국에서 강화유리와 보호필름을 OEM으로 조달할 때, 유리 사양과 부착 키트, 로고·인쇄 및 소매 포장을 함께 확인합니다.','패키지 전개도와 승인 샘플','인쇄 색상, 바코드 위치, 다국어 표시와 동봉품을 확정하고 양산 포장 검품 기준을 샘플과 맞춥니다.'],[films,audit,'/screen-protectors/wholesale-for-stores/']),
  [cooling]: product(
    'product-showcase/refrigeration/upright-dg860l4-sanitized.webp','業務用縦型冷蔵庫の参考製品','업소용 수직형 냉장고 참고 제품',
    ['業務用冷蔵設備','中国製業務用冷蔵機器の卸仕入れ｜冷蔵庫・冷凍庫・ショーケース','縦型冷蔵庫、冷凍庫、作業台冷蔵庫とショーケースを、庫内温度、外形、電源、寸法、用途から確認します。','使用温度と放熱・搬入経路','保管する食品、周囲温度、放熱スペース、通路幅、扉の向き、必要部品をまとめてサイズと仕様を決めます。'],
    ['업소용 냉장설비','중국산 업소용 냉장고·냉동고·쇼케이스 도매','업소용 수직 냉장고, 냉동고, 테이블 냉장고와 쇼케이스를 내부 온도, 규격, 전원과 사용처에 맞춰 비교합니다.','방열 공간과 반입 경로 확인','보관 식품, 주변 온도, 방열 공간, 반입 통로와 문 방향, 필요한 부품을 정리해 모델을 선정하세요.'],[kitchen,sourcing('commercial-refrigerated-bakery-display-cases-from-china'),sourcing('commercial-refrigerated-ingredient-rails-from-china')]),
  [sourcing('portable-air-conditioners-from-china')]: product(
    '/outdoor-sourcing-media/ac/hero-wide.webp','キャンプ向けポータブル冷房機器','캠핑용 이동식 냉방기 제품 이미지',
    ['ポータブルエアコン','中国製ポータブルエアコンの卸仕入れ｜キャンプ・屋外用途','テントや車内向けの携帯エアコンを比較。冷房面積、消費電力、排熱、排水、騒音と持ち運びの条件を確認できます。','設置する空間の条件','断熱、周囲温度、排気ホースの経路、水の排出方法と使える電源を指定して、想定環境での性能を確認します。'],
    ['이동식 에어컨','중국산 캠핑 이동식 에어컨 도매 공급','텐트와 차량용 이동식 냉방기를 냉방 대상 공간, 소비전력, 배기·배수, 작동 소음과 이동성 기준으로 비교합니다.','사용 공간과 배기 조건','단열 상태와 외기온, 배기 호스 경로, 배수와 사용할 전원을 알려 주고 실제 환경 기준으로 제품을 확인합니다.'],generator),
  [sourcing('portable-compressor-fridges-from-china')]: product(
    '/outdoor-sourcing-media/fridges/al34-hero-wide.webp','コンプレッサー式車載冷蔵庫','컴프레서 방식 차량용 냉장고',
    ['ポータブル冷蔵庫','中国製の車載コンプレッサー冷蔵庫｜卸・OEM','車載・キャンプ向けコンプレッサー冷蔵庫を、容量、温度範囲、電源、屋外使用条件で比較します。','DC入力と運用時間を確認','車両電圧、低電圧保護、バッテリー使用時の必要時間、庫内の仕切りと外箱寸法をご指定ください。'],
    ['차량용 냉장고','중국산 차량용 컴프레서 냉장고 도매·OEM','차량과 캠핑에 쓰는 컴프레서 냉장고의 용량, 설정 온도, 작동 전원, 야외 사용 조건을 비교합니다.','DC 입력과 사용 시간 확인','차량 전압, 저전압 보호, 외부 배터리 운전 시간, 내부 칸막이와 포장 치수를 알려 주세요.'],generator),
  ['/portable-power/selection-guide/']: product(
    'portable-power-catalogue/h1-main.webp','ポータブル電源ラインアップ','휴대용 전원장치 제품 라인업',
    ['ポータブル電源の選び方','法人仕入れ向けポータブル電源の選び方｜WhとWを比較','定格出力とバッテリー容量は異なります。車載冷蔵庫や充電機器などの負荷、使う時間、出力端子を整理して仕入れ候補を選びます。','必要容量の出し方','消費電力と使用時間を掛けて基準を置き、変換損失、再充電の頻度とモーターの起動負荷は別に見ます。'],
    ['휴대용 전원장치 선택법','도매 구매용 파워스테이션 선택｜Wh 용량과 W 출력','배터리 용량과 정격출력은 다릅니다. 냉장고 및 충전 장비의 소비전력, 작동 시간, 필요한 출력 포트를 정리해 제품을 고르세요.','필요 용량 계산 기준','소비전력과 사용 시간을 곱한 값을 기준으로 삼고, 변환 손실, 충전 빈도와 모터의 순간 기동 부하는 별도로 확인합니다.'],generator),
  [sourcing('commercial-electric-fryers-from-china')]: product(
    '/commercial-kitchen-media/ddnz-products/ZH-102V-ddnz-v1.webp','複数槽を備えた業務用電気フライヤー','복수 튀김조의 업소용 전기 튀김기',
    ['業務用電気フライヤー','中国製の業務用電気フライヤー｜卸仕入れ・見積もり','一槽・二槽の業務用フライヤーを、油量、処理量、設置サイズ、電源、清掃と安全仕様をそろえて比較します。','メニューと揚げ時間から容量決定','同時に揚げたい商品と回転数、排油と清掃の作業スペース、必要な電圧を確認して数量を相談してください。'],
    ['업소용 전기 튀김기','중국산 업소용 전기 튀김기 도매 견적','1조·2조 튀김기를 오일 용량, 처리량, 설치 면적, 전원, 청소와 안전 사양으로 비교합니다.','메뉴와 회전율에 맞춰 용량 산정','동시에 튀길 메뉴와 회전량, 기름을 빼고 청소하는 데 필요한 공간, 전원 조건을 정리해 주세요.'],[kitchen,restaurant,audit]),
  [sourcing('commercial-electric-griddles-from-china')]: product(
    '/commercial-kitchen-media/ddnz-products/ZH-818-ddnz-v1.webp','業務用の電気グリドル','업소용 전기 그리들',
    ['業務用電気グリドル','中国製業務用電気グリドル｜鉄板サイズ・卸見積もり','平面プレートの幅、温度調整、油受け、電源条件と作業台の広さで、業務用グリドルの機種を比べます。','焼く面積と油処理','同時調理量を元に加熱面を選び、プレート厚、油受けの取り外し、清掃と電源ブレーカーの条件を確認します。'],
    ['업소용 전기 그리들','중국산 업소용 전기 그리들 도매｜철판 크기 비교','평판 조리 폭, 온도 조절, 기름받이, 전원과 작업대 면적으로 업소용 전기 그리들을 비교합니다.','조리 면적과 기름 관리','피크 시간대 조리량으로 가열 면적을 정하고, 철판 두께와 기름받이 분리, 청소와 전원 차단기 조건을 확인합니다.'],[kitchen,restaurant,audit]),
  [sourcing('commercial-induction-steam-cabinets-from-china')]: product(
    '/commercial-kitchen-media/induction/yst-zfg24x.webp','業務用IH蒸しキャビネット','업소용 인덕션 스팀 캐비닛',
    ['IH蒸しキャビネット','中国製業務用IH蒸し器・蒸しキャビネットの仕入れ','点心、米飯や蒸し料理向けに段数、トレー規格、給排水、電源と設置スペースを揃えて業務用蒸し器を比較します。','一度に入れるトレーと給排水','トレー寸法、ピーク時の使用段数、配管位置と蒸気の排気、扉を開けるための前面スペースを確認します。'],
    ['인덕션 스팀 캐비닛','중국산 업소용 인덕션 스팀 캐비닛 도매','딤섬, 밥과 찜 요리에 쓰는 스티머의 단수, 트레이 치수, 급배수, 전원과 설치 공간을 비교합니다.','트레이 수와 급배수 확인','동시에 넣을 트레이 치수와 단수, 배관 위치, 증기 배출과 문 개방에 필요한 앞 공간을 확인합니다.'],[kitchen,sourcing('commercial-induction-cooking-equipment-from-china'),restaurant]),
  [sourcing('commercial-countertop-noodle-cookers-from-china')]: product(
    '/commercial-kitchen-media/induction/yst-zml50-2.webp','卓上の業務用麺ゆで機','탁상형 업소용 면 삶는 기계',
    ['卓上麺ゆで機','中国製の業務用卓上麺ゆで機｜卸仕入れ','麺類を提供する店舗向けに、ゆでかご数と槽の寸法、排水方式、卓上寸法、加熱方式を比較します。','かごの本数と湯の入替','ピーク時の1食のゆで時間、同時使用するかごの本数、水交換、排水経路と電源条件を確認してください。'],
    ['탁상형 면 조리기','중국산 업소용 탁상형 면 삶는 기계 도매','면류 매장의 바스켓 수, 삶는 조의 규격, 배수, 설치 치수와 가열 방식을 비교하세요.','동시 조리량과 물 교체','피크 시간대 1인분 조리 시간과 필요한 바스켓 수, 물 교체와 배수 경로, 전원 조건을 확인합니다.'],[kitchen,food,sourcing('commercial-induction-cooking-equipment-from-china')]),
  [sourcing('commercial-soup-cookers-and-bun-steamers-from-china')]: product(
    '/commercial-kitchen-media/induction/yst-zbl150x.webp','業務用蒸し機器の製品例','업소용 찜기 제품 예시',
    ['スープ釜・点心蒸し器','中国製業務用スープ釜と点心蒸し器の仕入れ','スープ保温、調理と点心蒸しは作業が異なります。槽容量、蒸し段数、給排水と清掃条件から用途別に比較します。','保温と調理を区別','必要な温度帯、1回の調理量、器の高さ、蒸気排出や排水方法を確認します。営業中の補充・清掃動線も考慮してください。'],
    ['국물 조리기·찜기','중국산 업소용 국물 조리기·딤섬 찜기 도매','국물 보온과 조리, 딤섬 찜은 사용 방법이 다릅니다. 조 용량, 찜기 단수, 급배수와 세척 조건으로 비교하세요.','보온과 조리 구분','필요 온도와 1회 조리량, 용기 높이, 증기 배기와 배수 방식, 영업 중 재료 보충과 청소 동선을 고려합니다.'],[kitchen,food,restaurant]),
  [sourcing('commercial-induction-cooking-equipment-from-china')]: product(
    '/commercial-kitchen-media/induction/z-bzl02h.webp','業務用IH調理機器','업소용 인덕션 조리기기',
    ['業務用IH機器','中国製業務用IH調理機器の法人仕入れ','卓上加熱、麺ゆで、蒸し設備のIH機器を、必要火力、作業台、電源・給排水、投入量から比較します。','現場配線と調理器具の適合','単相・三相の電源条件、使用する鍋の材質、必要な出力と厨房の作業順を機種ごとに確認します。'],
    ['업소용 인덕션','중국산 업소용 인덕션 조리기기 도매','탁상 가열기, 면 조리기, 찜기의 필요한 화력, 설치대, 전원, 급배수와 투입량을 비교하세요.','배선과 조리 용기 호환','단상·삼상 구분, 사용할 용기 재질, 필요 출력과 조리 동선을 모델별로 확인합니다.'],[kitchen,sourcing('commercial-induction-steam-cabinets-from-china'),sourcing('commercial-countertop-noodle-cookers-from-china')]),
  [sourcing('kitchen-equipment-for-distributors')]: product(
    '/commercial-kitchen-media/ddnz-products/ZH-102V-ddnz-v1-600.webp','厨房機器販売店向けの電気フライヤー例','주방기기 유통사용 전기 튀김기 제품 예시',
    ['厨房機器販売店向け','厨房機器販売店の中国仕入れ｜品ぞろえと継続供給','厨房機器を卸す販売店向けに、中国から調達する主力機種、追加の選択肢、交換部品と梱包条件を整理します。','初回とリピート発注を分ける','店頭の主力機種と案件ごとの追加品を分け、在庫、補修部品、再発注時も揃えたい電源・材質条件を明記します。'],
    ['주방기기 유통사 조달','주방기기 유통사의 중국 도매 조달과 반복 공급','주방장비 유통사가 반복 구매할 모델, 추가 옵션과 교체 부품, 포장 조건을 정리해 중국 공급처의 견적을 비교합니다.','초도와 반복 발주 분리','주력 재고 모델과 프로젝트별 추가 제품을 구분하고, 장비 전원과 소재, 예비 부품과 재발주 구성도 일치시키세요.'],[kitchen,ice,cooling]),
  [sourcing('restaurant-project-equipment')]: product(
    '/images/restaurant-kitchen-packages/qsr-isometric-concept-v1.webp','飲食店厨房のレイアウトイメージ','식당 주방 레이아웃 구상도',
    ['飲食店の厨房導入','飲食店の厨房設備導入｜中国調達の見積もり','メニューと厨房図面から、調理、冷蔵、洗浄、作業台の機器リストを確定し、中国調達のロットと搬入条件を確認します。','厨房図面と搬入経路から始める','調理動線、電源・給排水、衛生管理、運搬の入口寸法、現地取付の担当を揃えてから機器を選定します。'],
    ['식당 주방 설비 프로젝트','식당 주방 설비 도입｜중국 조달 견적','메뉴와 주방 도면을 기준으로 조리, 냉장, 세척, 작업대 장비를 정리하고 중국 조달 물량과 반입 조건을 확인합니다.','도면과 반입 조건부터 전달','조리 동선, 전원·급배수와 위생 관리, 반입문 치수, 현장 설치 담당을 정한 뒤 장비를 선정하세요.'],[restaurant,kitchen,cooling]),
  [restaurant]: product(
    '/images/product-showcase/kitchen/kitchen-operating-sanitized.webp','飲食店の業務用厨房設備の組み合わせ','식당의 업소용 주방설비 구성',
    ['店舗別厨房パッケージ','中国から仕入れる飲食店厨房設備パッケージ','テイクアウト、カフェ、レストラン、ベーカリーなど用途別に、調理、冷蔵、仕込み機器と輸出梱包を組み合わせます。','店舗の運営条件を先に整理','厨房の面積、ピーク時の提供数、調理メニュー、給排水、電源、搬入寸法から設備の過不足を確認します。'],
    ['매장별 주방 패키지','중국 조달 식당 주방설비 패키지','테이크아웃, 카페, 일반 식당과 베이커리 등 매장 유형에 따라 조리·냉장·전처리 장비와 출고 포장을 함께 상담합니다.','매장 운영 조건부터 정리','주방 면적, 피크 시간대 제공량, 메뉴, 급배수, 전원과 반입 치수로 설비 수량과 구성을 점검하세요.'],[sourcing('restaurant-project-equipment'),kitchen,cooling]),
};
