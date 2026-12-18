export const slug='tools/landed-cost-calculator'
export const languages={'en':'English','zh-cn':'中文',ru:'Русский',fr:'Français',es:'Español',ar:'العربية',pt:'Português',tr:'Türkçe',th:'ไทย',vi:'Tiếng Việt',ja:'日本語',ko:'한국어'}
export const nav={en:'Tools',zh:'买家工具',ru:'Расчёт',fr:'Outils',es:'Herramientas',ar:'أدوات',pt:'Ferramentas',tr:'Araçlar',th:'เครื่องมือ',vi:'Công cụ',ja:'計算ツール',ko:'계산기'}
export const labels={en:'Landed cost calculator',zh:'进口到仓成本计算器',ru:'Расчёт стоимости до склада',fr:'Calcul du coût rendu',es:'Calculadora del coste en destino',ar:'حاسبة التكلفة حتى المستودع',pt:'Calculadora de custo até o destino',tr:'Depoya teslim maliyeti',th:'คำนวณต้นทุนถึงคลัง',vi:'Tính chi phí về kho',ja:'輸入総コスト計算',ko:'수입 원가 계산기'}
export const prefix=l=>l==='en'?'':'/'+(l==='zh'?'zh-cn':l)
export const toolPath=l=>prefix(l)+'/'+slug+'/'
