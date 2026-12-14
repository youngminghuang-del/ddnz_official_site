import type { thaiSupply, thaiHeroCopy, thaiBelowFold, thaiFaqUi, thaiFaqCategories } from '../thai-preview/homeCopy';
import type { SiteLocale } from './contentTypes';

export const eastAsiaHomeHeadingLines = {
  ja:['中国の工場から','法人卸・OEM','世界へ輸出。'],
  ko:['중국 공장 직공급','도매·OEM/ODM','수출까지 한 번에'],
} as const;

export const eastAsiaHomeHead = {
  ja: {
    title:'中国仕入れ・法人向け卸・OEM/ODM | DDNZ Global',
    heading:eastAsiaHomeHeadingLines.ja.join(' '),
    description:'中国から業務用厨房機器、食品加工機械、電源・蓄電池、電動車、スマホ周辺機器を仕入れる法人向け。卸見積もり、OEM/ODM、出荷前検品と輸出手配を相談できます。',
  },
  ko: {
    title:'사업자 중국 제품 도매·OEM/ODM | DDNZ Global',
    heading:eastAsiaHomeHeadingLines.ko.join(' '),
    description:'중국산 업소용 주방설비, 식품 가공기계, 휴대용 전원·ESS, 전동차량, 휴대폰 액세서리를 수입·유통하는 사업자 대상 도매 공급. OEM/ODM, 출고 전 검품과 수출 견적을 문의하세요.',
  },
};
export const eastAsiaSupply: Record<SiteLocale, typeof thaiSupply> = {
  ja: {
    eyebrow:'中国製造・法人卸・OEM/ODM・輸出', primary:'卸・OEMの見積もり', catalogue:'製品カタログを見る',
    whatsapp:'WhatsAppで製品担当に相談', whatsappMessage:'DDNZ Globalへ。中国製品の卸またはOEMについて見積もりをお願いします。',
    support:'中国・広州の製品と輸出チーム｜輸入業者・卸売業者・販売代理店向け',
    range:'中国の工場から調達できる主な製品', rangeIntro:'卸売・販売代理店向けに、仕様、最小発注数、OEMと輸出梱包を製品ごとに確認します。',
    bridgeTitle:'製造から輸出まで、ひとつのチームで。', bridgeIntro:'広州を拠点に、サンプルと仕様の確認から、OEM/ODM、製造、検品、輸出の引渡しまで調整します。',
    pillars:[
      ['製造・OEM/ODM','販売先の規格、発注数量やロゴ・包装の仕様に合わせて製品構成を確認します。'],
      ['中国での品質確認','サンプルと検品基準を決め、出荷前に完成品の状態を確認します。'],
      ['輸出の準備','数量、梱包明細、出荷書類を照合し、輸送担当者に引き渡します。'],
    ],
    aboutLink:'DDNZ Globalについて', explore:'製品を見る',
    products:[
      ['業務用厨房機器','飲食店・ホテル向け。設置条件に合わせて製氷機、冷蔵機器、調理機器を選びます。'],
      ['食品加工機械','原料と加工工程、必要な処理能力、設置先の電源から選定します。'],
      ['ポータブル電源','屋外作業や非常用に、必要容量、連続出力と充電方式を比較します。'],
      ['住宅用蓄電システム','使用機器、必要な蓄電容量や現地の設置条件を基に構成を確認します。'],
      ['電動アシスト自転車','車体、バッテリー、希望数量と販売市場に合わせて仕様を確認します。'],
      ['電動キックボード','車種、バッテリー、包装、補修部品を販売先の要件に合わせて比較します。'],
      ['スマホ周辺機器','ケース、保護ガラスや充電アクセサリーを卸売、ブランド入り包装で相談できます。'],
    ],
    links:['厨房機器の一覧','原価と利益の試算','ポータブル電源の選び方','ソーラー・関連製品','スマホケース','保護ガラス','ストラップ・チャーム'],
  },
  ko: {
    eyebrow:'중국 제조·도매·OEM/ODM·수출', primary:'도매·OEM 견적 받기', catalogue:'제품 카탈로그 보기',
    whatsapp:'WhatsApp으로 제품 문의', whatsappMessage:'DDNZ Global에 중국산 제품 도매 또는 OEM 견적을 문의합니다.',
    support:'중국 광저우 제품·수출팀｜수입사, 도매상 및 유통 파트너 지원',
    range:'중국 공장 직공급 주요 품목', rangeIntro:'도매·유통 주문의 제품별 사양과 최소주문수량, OEM, 수출 포장 조건을 확인합니다.',
    bridgeTitle:'제조부터 수출까지 한 팀이 담당합니다', bridgeIntro:'광저우에서 샘플과 사양 협의, OEM/ODM, 생산, 출고 검품과 수출 인계를 연결합니다.',
    pillars:[
      ['제조·OEM/ODM','판매 지역과 발주량을 기준으로 제품 구성, 브랜딩과 포장을 협의합니다.'],
      ['중국 현지 검품','샘플을 승인하고 검품 기준을 정한 뒤 완제품을 확인합니다.'],
      ['수출 준비와 인계','출고 수량과 포장명세서 및 수출 서류를 확인한 뒤 운송사에 인계합니다.'],
    ],
    aboutLink:'DDNZ Global 회사 소개', explore:'제품 보기',
    products:[
      ['업소용 주방설비','식당, 호텔, 급식 현장의 용도와 설치 조건에 맞춰 제빙기, 냉장고와 조리기기를 비교합니다.'],
      ['식품 가공기계','원료와 작업 공정, 시간당 처리량과 현장 전원을 기준으로 장비를 선택합니다.'],
      ['휴대용 파워스테이션','야외 작업이나 비상전원에 필요한 용량, 연속출력과 충전 방식을 비교합니다.'],
      ['가정용 에너지저장장치','전력 부하, 필요한 저장 용량과 설치 지역을 확인해 장비 구성을 검토합니다.'],
      ['전기자전거','차체 구성, 배터리, 발주량과 판매 시장을 기준으로 사양을 확인합니다.'],
      ['전동킥보드','모델별 배터리, 포장과 부품 공급 조건을 도매 견적에 반영합니다.'],
      ['휴대폰 액세서리','케이스, 강화유리와 충전 액세서리의 도매 공급 및 자체 브랜드 포장을 문의할 수 있습니다.'],
    ],
    links:['주방설비 목록','원가·마진 계산','휴대용 전원 선택 가이드','태양광·관련 제품','휴대폰 케이스','강화유리 보호필름','스트랩·참'],
  },
};

export const eastAsiaHero: Record<SiteLocale, typeof thaiHeroCopy> = {
  ja: {
    points:['中国での製造と輸出','OEM/ODM受託','出荷前の品質検査'],
    imageAlt:'広州にあるDDNZの製品・輸出チーム', heritage:'国際輸送はHeaven Born（HB）が担当します。',
    formTitle:'中国からどの製品を輸入しますか？', body:'製品分野と納入先を選んで卸見積もりを依頼できます。発注済みの荷物は検品、集荷または運賃の見積もりも可能です。',
    sourcing:'工場の卸見積もり', sourcingDesc:'仕様、数量、OEM/ODMの条件を相談', existing:'仕入先は手配済み',
    existingDesc:'出荷前検品、集荷や輸出準備', existingCta:'検品・集荷を見積もる', freightOnly:'輸送の見積もり',
    freightDesc:'仕入れた貨物を中国から出荷', freight:'輸送の見積もりを依頼', category:'製品分野', selectOne:'1つ選択',
    market:'納入先の国・地域', marketPlaceholder:'納入先を選択', privacy:'ご入力の情報は、お問い合わせへの回答に使用します。',
  },
  ko: {
    points:['중국 제조·수출','OEM/ODM 생산','출고 전 품질검사'],
    imageAlt:'광저우 DDNZ의 제품·수출팀', heritage:'국제운송은 Heaven Born(HB)이 담당합니다.',
    formTitle:'중국에서 어떤 제품을 수입하시나요?', body:'제품군과 도착지를 선택해 도매 견적을 요청하세요. 공급처가 정해졌다면 검품, 집하나 운송 견적을 문의할 수 있습니다.',
    sourcing:'공장 도매가 문의', sourcingDesc:'사양과 수량, OEM/ODM 조건 전달', existing:'공급처가 있습니다',
    existingDesc:'출고 전 검품, 집하와 수출 준비', existingCta:'검품·집하 견적 받기', freightOnly:'운송비 문의',
    freightDesc:'준비된 화물을 중국에서 발송', freight:'운송 견적 요청', category:'제품군', selectOne:'한 가지 선택',
    market:'도착 국가·지역', marketPlaceholder:'도착지 선택', privacy:'입력하신 정보는 견적 문의에 답변하는 데 사용합니다.',
  },
};

export const eastAsiaFactory = {
  ja: {
    title:'中国の工場で発注条件と品質を確認', intro:'品番や用途、概算数量をお知らせください。製造できる仕様、最小発注数、納期を照合し、発注前に検品項目を決めます。',
    enquiryAction:'最小発注数・納期を相談', checksTitle:'量産品の検品工程', workshopAction:'業務用厨房機器を見る', iceMachineAction:'製氷能力で機種を選ぶ',
    checks:[['生産前','サンプル、寸法、梱包と検品基準を確定します。'],['生産中','合意した工程で進捗と仕様変更の有無を確認します。'],['出荷前','機能、数量、箱の表示を確認し、手直し箇所を記録します。']],
    photos:{'02':['業務用厨房機器の工場','加工した金属パネルの横で筐体の寸法と状態を確認しています。'],'06':['冷凍・冷蔵機器の生産ライン','作業員がローラーコンベアのそばで機器を確認しています。工場動画からの一コマです。']},
    controls:{enlarge:'拡大する',process:'見積もりから出荷まで', previous:'前の写真',next:'次の写真',close:'閉じる'},
  },
  ko: {
    title:'중국 공장에서 발주 조건과 품질 확인', intro:'제품 모델이나 용도, 예상 수량을 알려 주세요. 생산 가능한 사양과 최소주문수량, 납기를 확인하고 발주 전에 검품 항목을 정합니다.',
    enquiryAction:'최소 주문량·납기 문의', checksTitle:'일괄 발주 검품 과정', workshopAction:'업소용 주방설비 보기', iceMachineAction:'제빙량 기준으로 모델 선택',
    checks:[['생산 전','샘플, 치수, 포장과 검품 기준을 확정합니다.'],['생산 중','합의한 공정의 진행 상황과 사양 변경을 확인합니다.'],['출고 전','완제품 기능과 수량, 박스 표시를 확인하고 수정할 부분을 기록합니다.']],
    photos:{'02':['업소용 주방설비 공장','가공한 금속 패널 옆에서 장비 본체의 치수와 상태를 확인합니다.'],'06':['냉동·냉장 장비 생산 라인','작업자가 롤러 컨베이어 옆에서 장비를 살펴보고 있습니다. 공장 영상에서 발췌한 장면입니다.']},
    controls:{enlarge:'확대 보기',process:'견적부터 출고까지',previous:'이전 사진',next:'다음 사진',close:'닫기'},
  },
} as const;

export const eastAsiaBelowFold: Record<SiteLocale, typeof thaiBelowFold> = {
  ja: {
    process:{eyebrow:'ご利用の流れ',title:'見積もりから製造・輸出まで',body:'サンプル、量産品、出荷書類を、注文内容に沿って順に確認します。',releaseGate:'確認項目',reviewStep:'詳しく見る',steps:[
      {title:'品番・仕様・数量を共有',output:'用途、販売先とOEM/ODMの要件をお知らせください。',gate:'サンプル、最小発注数、価格と納期を確認します。'},
      {title:'工場と仕様を確定',output:'素材、表示、梱包の仕様を揃えます。',gate:'承認済みサンプルを検品の基準にします。'},
      {title:'量産の進捗と品質を確認',output:'数量、仕上げ、合意済みの項目を検査します。',gate:'出荷前に検品結果と必要な手直しを確認します。'},
      {title:'輸出の引渡し',output:'梱包後の寸法と重量、書類を照合します。',gate:'中国での集荷場所、引渡し先と担当を確定します。'},
    ]},
    evidence:{exportEyebrow:'中国から出荷する前に',exportTitle:'注文内容と現物を照合して引き渡す',exportBody:'出荷前に、梱包された商品を承認サンプルと書類の内容に照らし合わせます。',exportImageAlt:'中国でコンテナに積み込まれた箱入り貨物',
      exportCheckpoints:[['品番と数量','注文の品番、個数と箱数を照合。'],['梱包と荷印','箱の状態と表示を点検。'],['寸法・重量','積載と輸送料のために外寸と重量を確認。'],['引渡し先','集荷場所、受取人と添付書類を確認。']],redactionNote:'写真は顧客情報と貨物識別情報をマスキングしています。'},
    languages:{eyebrow:'表示言語',title:'使いやすい言語で製品と輸送をご案内',items:[{name:'日本語',body:'商品仕様、卸見積もり、倉庫納品を確認。'},{name:'한국어',body:'韓国語の製品情報と輸送案内。'},{name:'English',body:'輸出チームの製品と物流のご案内。'},{name:'中文',body:'中国側での製造、検品、輸出のご案内。'}]},
    freight:{title:'中国側から国際輸送へ引き渡し',body:'DDNZが中国で貨物を取りまとめ、合意した区間の国際輸送をHeaven Bornが担当します。',cta:'日本向けの海上輸送を見る'},
    final:{eyebrow:'見積もり・お問い合わせ',title:'中国からの卸仕入れ・OEMについてご相談ください',body:'品番または仕様、数量、納入先を共有してください。製造条件、納期と引渡し条件を確認します。',sourcingCta:'卸・OEMの見積もり',whatsappCta:'WhatsAppで相談',freightCta:'輸送の見積もりを依頼',privacy:'入力情報はお問い合わせへの回答に使用します。',whatsappMessage:eastAsiaSupply.ja.whatsappMessage},
  },
  ko: {
    process:{eyebrow:'진행 과정',title:'공장 견적에서 제조·수출까지',body:'샘플, 양산 제품과 출고 서류를 발주 조건에 맞춰 순서대로 확인합니다.',releaseGate:'확인 사항',reviewStep:'자세히 보기',steps:[
      {title:'모델·사양·수량 전달',output:'제품 용도, 판매 지역과 OEM/ODM 요구사항을 알려 주세요.',gate:'샘플, 최소주문수량, 단가와 생산 일정을 확인합니다.'},
      {title:'공장과 사양 확정',output:'소재, 표시와 포장 기준을 맞춥니다.',gate:'승인된 샘플을 검품 기준으로 사용합니다.'},
      {title:'양산 일정과 품질 확인',output:'수량, 마감과 합의한 기능을 검품합니다.',gate:'출고 전에 결과를 기록하고 보완 사항을 확인합니다.'},
      {title:'수출 인계',output:'포장 치수와 중량, 출고 서류를 대조합니다.',gate:'중국 집하 장소, 인수자와 인계 담당을 정합니다.'},
    ]},
    evidence:{exportEyebrow:'중국 출고 전',exportTitle:'실물과 주문 내용을 대조한 뒤 인계',exportBody:'포장된 화물을 승인 샘플, 발주서 및 수출 서류와 대조한 뒤 운송사에 넘깁니다.',exportImageAlt:'중국에서 컨테이너에 적입한 박스 화물',
      exportCheckpoints:[['모델과 수량','발주 목록과 제품·박스 수량을 대조합니다.'],['포장과 표시','박스 상태와 라벨을 확인합니다.'],['치수와 중량','적입과 운임 산정에 쓸 실측치를 확인합니다.'],['인계 장소와 서류','픽업 주소, 인수 담당과 동봉 서류를 확인합니다.']],redactionNote:'사진의 고객 정보와 화물 식별 정보는 가렸습니다.'},
    languages:{eyebrow:'사이트 언어',title:'편한 언어로 제품과 운송 안내를 확인하세요',items:[{name:'한국어',body:'제품 사양, 도매 견적과 창고 배송 안내.'},{name:'日本語',body:'일본어 제품 정보와 물류 안내.'},{name:'English',body:'수출팀 제품과 국제운송 안내.'},{name:'中文',body:'중국 제조, 검품 및 수출 준비 안내.'}]},
    freight:{title:'중국 현지 집하 후 국제운송 인계',body:'DDNZ는 중국 현지에서 화물을 모아 인계하고 Heaven Born은 합의한 국제운송 구간을 맡습니다.',cta:'한국행 해상운송 안내'},
    final:{eyebrow:'견적 및 상담',title:'중국 도매 공급·OEM 견적을 문의하세요',body:'제품 모델이나 사양, 발주량과 도착지를 알려 주세요. 생산 조건, 납기와 인도 범위를 확인합니다.',sourcingCta:'도매·OEM 견적 받기',whatsappCta:'WhatsApp으로 문의',freightCta:'운송 견적 요청',privacy:'입력하신 정보는 견적 문의에 답변하는 데 사용합니다.',whatsappMessage:eastAsiaSupply.ko.whatsappMessage},
  },
};
export const eastAsiaFaqUi: Record<SiteLocale, typeof thaiFaqUi> = {
  ja:{eyebrow:'よくある質問',title:'中国仕入れ・輸送に関するよくある質問',subtitle:'工場選び、製品・検品、輸送費と出荷書類の確認事項を検索できます。',searchPlaceholder:'質問を検索',noResults:'該当する質問がありません。',resetSearch:'検索をクリア',ctaTitle:'発注や輸送について相談する',ctaDesc:'品番と数量、納入先をお知らせください。',ctaButton:'見積もりを依頼'},
  ko:{eyebrow:'자주 묻는 질문',title:'중국 소싱과 운송에 관한 자주 묻는 질문',subtitle:'공급처 확인, 제품 사양, 운송비, 검품과 수출 서류를 검색해 보세요.',searchPlaceholder:'질문 검색',noResults:'일치하는 질문이 없습니다.',resetSearch:'검색 초기화',ctaTitle:'발주나 운송을 상담하세요',ctaDesc:'모델과 수량, 도착지를 알려 주세요.',ctaButton:'견적 문의'},
};
export const eastAsiaFaqGroups: Record<SiteLocale, typeof thaiFaqCategories> = {
  ja:{all:'すべて',sourcing:'仕入先',shipping:'CIF・DDPと着地費用',products:'製品仕様',quality:'検品',compliance:'適合・書類'},
  ko:{all:'전체',sourcing:'공급처 소싱',shipping:'CIF·DDP와 도착원가',products:'제품 사양',quality:'검품',compliance:'규정·서류'},
};
