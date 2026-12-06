// Map gateways come from the site's existing freight coverage. Coordinates identify
// the port or city shown on the map, and the quote handoff selects its market.
export const additionalRegions = ['east-southeast-asia', 'south-asia'] as const;

export const additionalRegionNames = {
  'east-southeast-asia': { en: 'East & Southeast Asia', zh: '东亚与东南亚' },
  'south-asia': { en: 'South Asia', zh: '南亚' },
};

export const additionalNodes = [
  { id:'jeddah', region:'middle-east', coordinates:[39.16,21.47], destination:'Saudi Arabia', en:'Jeddah', zh:'吉达', badge:[-22,29] },
  { id:'dammam', region:'middle-east', coordinates:[50.2,26.49], destination:'Saudi Arabia', en:'Dammam', zh:'达曼', badge:[-7,-31] },
  { id:'almaty', region:'central-asia', coordinates:[76.945,43.238], destination:'Kazakhstan', en:'Almaty', zh:'阿拉木图', badge:[9,32] },
  { id:'tashkent', region:'central-asia', coordinates:[69.216,41.265], destination:'Uzbekistan', en:'Tashkent', zh:'塔什干', badge:[-34,-18] },
  { id:'southampton', region:'europe', coordinates:[-1.4,50.89], destination:'United Kingdom', en:'Southampton', zh:'南安普敦', badge:[-77,-38] },
  { id:'gdansk', region:'europe', coordinates:[18.65,54.42], destination:'Poland', en:'Gdańsk', zh:'格但斯克', badge:[45,38] },
  { id:'montreal', region:'north-america', coordinates:[-73.54,45.55], destination:'Canada', en:'Montréal', zh:'蒙特利尔', badge:[23,-30] },
  { id:'manzanillo', region:'latin-america', coordinates:[-104.32,19.06], destination:'Mexico', en:'Manzanillo', zh:'曼萨尼约', badge:[-26,21] },
  { id:'san-antonio', region:'latin-america', coordinates:[-71.62,-33.59], destination:'Chile', en:'San Antonio', zh:'圣安东尼奥', badge:[-38,22] },
  { id:'tema', region:'africa', coordinates:[0.02,5.63], destination:'Ghana', en:'Tema', zh:'特马', badge:[-37,-27] },
  { id:'durban', region:'africa', coordinates:[31.03,-29.88], destination:'South Africa', en:'Durban', zh:'德班', badge:[21,20] },
  { id:'busan', region:'east-southeast-asia', coordinates:[129.04,35.1], destination:'South Korea', en:'Busan', zh:'釜山', badge:[21,-30] },
  { id:'ho-chi-minh', region:'east-southeast-asia', coordinates:[106.791,10.759], destination:'Vietnam', en:'Ho Chi Minh City', zh:'胡志明市', badge:[-43,-12] },
  { id:'singapore', region:'east-southeast-asia', coordinates:[103.776667,1.283333], destination:'Singapore', en:'Singapore', zh:'新加坡', badge:[34,22] },
  { id:'nhava-sheva', region:'south-asia', coordinates:[72.95,18.95], destination:'India', en:'Nhava Sheva', zh:'那瓦舍瓦', badge:[24,27] },
  { id:'karachi', region:'south-asia', coordinates:[66.98,24.82], destination:'Pakistan', en:'Karachi', zh:'卡拉奇', badge:[-29,-21] },
  { id:'auckland', region:'oceania', coordinates:[174.779,-36.842], destination:'New Zealand', en:'Auckland', zh:'奥克兰', badge:[-8,44] },
  { id:'laem-chabang', region:'east-southeast-asia', coordinates:[100.882,13.075], destination:'Thailand', en:'Laem Chabang', zh:'林查班', badge:[-45,24], overviewBadge:[12,34] },
  { id:'latakia', region:'middle-east', coordinates:[35.77,35.52], destination:'Syria', en:'Latakia', zh:'拉塔基亚', badge:[-30,-26] },
  { id:'alexandria', region:'africa', coordinates:[29.87,31.19], destination:'Egypt', en:'Alexandria', zh:'亚历山大港', badge:[-25,-25] },
  { id:'dar-es-salaam', region:'africa', coordinates:[39.29,-6.83], destination:'Tanzania', en:'Dar es Salaam', zh:'达累斯萨拉姆', badge:[41,52] },
  { id:'kampala', region:'africa', coordinates:[32.582,0.347], destination:'Uganda', en:'Kampala', zh:'坎帕拉', badge:[-33,-24] },
  { id:'puerto-quetzal', region:'latin-america', coordinates:[-90.79,13.92], destination:'Guatemala', en:'Puerto Quetzal', zh:'克察尔港', badge:[25,28] },
  { id:'le-havre', region:'europe', coordinates:[0.16,49.48], destination:'France', en:'Le Havre', zh:'勒阿弗尔', badge:[-40,23] },
  { id:'genoa', region:'europe', coordinates:[8.95,44.4167], destination:'Italy', en:'Genoa', zh:'热那亚', badge:[34,36] },
  { id:'sines', region:'europe', coordinates:[-8.875,37.95], destination:'Portugal', en:'Sines', zh:'锡尼什', badge:[-40,16] },
  { id:'ambarli', region:'europe', coordinates:[28.7,40.9667], destination:'Turkey', en:'Ambarlı', zh:'安巴尔勒', badge:[35,8] },
] as const;

export type CountryFreightGuide = {
  node: string;
  country: string;
  en: string;
  zh: string;
};

export const newerCountryGuides: readonly CountryFreightGuide[] = [
  { node:'auckland', country:'new-zealand', en:'New Zealand', zh:'新西兰' },
  { node:'laem-chabang', country:'thailand', en:'Thailand', zh:'泰国' },
  { node:'latakia', country:'syria', en:'Syria', zh:'叙利亚' },
] as const;

export const recentCountryGuides: readonly CountryFreightGuide[] = [
  ...newerCountryGuides,
  { node:'alexandria', country:'egypt', en:'Egypt', zh:'埃及' },
  { node:'mombasa', country:'kenya', en:'Kenya', zh:'肯尼亚' },
  { node:'dar-es-salaam', country:'tanzania', en:'Tanzania', zh:'坦桑尼亚' },
  { node:'kampala', country:'uganda', en:'Uganda', zh:'乌干达' },
  { node:'puerto-quetzal', country:'guatemala', en:'Guatemala', zh:'危地马拉' },
  { node:'los-angeles', country:'united-states', en:'United States', zh:'美国' },
  { node:'southampton', country:'united-kingdom', en:'United Kingdom', zh:'英国' },
  { node:'le-havre', country:'france', en:'France', zh:'法国' },
  { node:'genoa', country:'italy', en:'Italy', zh:'意大利' },
  { node:'sines', country:'portugal', en:'Portugal', zh:'葡萄牙' },
  { node:'ambarli', country:'turkey', en:'Türkiye', zh:'土耳其' },
] as const;
