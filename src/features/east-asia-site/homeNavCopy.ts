export const eastAsiaHomeNav = {
 ja:{
  home:'ホーム',products:'製品一覧',services:'調達・輸出支援',markets:'国際輸送',process:'ご利用の流れ',insights:'記事・ガイド',
  sourcing:'仕入先調査・比較',qc:'出荷前検品',consolidation:'集荷・輸出引渡し',openMenu:'メニューを開く',closeMenu:'メニューを閉じる',
  overview:'サービス一覧',about:'会社案内',language:'日本語',languagePrompt:'表示言語を選択',selectRegion:'地域の概要',
  freightMenu:{services:'輸送サービス',regions:'目的地の地域',routes:'主な国別ルート'}, usLanes:'米国の主な航路',
 },
 ko:{
  home:'홈',products:'제품 카탈로그',services:'소싱·수출 지원',markets:'국제운송',process:'진행 과정',insights:'자료·가이드',
  sourcing:'공급처 발굴·비교',qc:'출고 검품',consolidation:'집하·수출 인계',openMenu:'메뉴 열기',closeMenu:'메뉴 닫기',
  overview:'지원 서비스',about:'회사 소개',language:'한국어',languagePrompt:'사이트 언어 선택',selectRegion:'지역 개요',
  freightMenu:{services:'운송 서비스',regions:'도착 지역',routes:'주요 국가별 경로'}, usLanes:'미국 주요 노선',
 },
} as const;

export const eastAsiaProductMenu: Record<string,readonly [string,string]> = {
 'Commercial kitchen equipment':['業務用厨房機器','업소용 주방설비'],
 'Food processing machinery':['食品加工機械','식품 가공기계'],
 'Energy & outdoor equipment':['電源・アウトドア用品','전원·아웃도어 장비'],
 'Electric mobility & transport':['電動車両・モビリティ','전동 모빌리티'],
 'Consumer electronics & accessories':['家電・スマホ周辺機器','전자제품·액세서리'],
 'Equipment categories':['機器の種類','장비 품목'],
 'Kitchen packages':['厨房機器パッケージ','주방설비 패키지'],
 'Processing equipment':['加工機器','가공 설비'],
 'Equipment packages':['工程別の設備セット','공정별 설비 구성'],
 'Power, storage & solar':['電源・蓄電・太陽光','전원·저장장치·태양광'],
 'Outdoor equipment':['アウトドア用品','아웃도어 장비'],
 'Selection guides':['選定ガイド','선택 가이드'],
 'Vehicles':['車両','차량'],
 'Parts & motors':['部品・モーター','부품·모터'],
 'Mobile accessories':['スマホ周辺機器','휴대폰 액세서리'],
 'Audio & speakers':['音響・スピーカー','오디오·스피커'],
 'View all products':['すべての製品を見る','모든 제품 보기'],
 'Self-balancing scooters':['セルフバランススクーター','전동 밸런스 스쿠터'],
 'Electric camping wagon':['電動キャリーワゴン','전동 캠핑 웨건'],
 'Hub motors':['ハブモーター','허브 모터'],
 'Restaurant kitchen packages':['飲食店向け厨房パッケージ','식당 주방설비 패키지'],
};
