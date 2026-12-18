import {prefix,toolPath} from './links.mjs'

// The bare tr and th fragments are reserved for the DDP quotations.
export const destinations={
 ca:'canada',om:'oman',ae:'uae',sa:'saudi-arabia',ph:'philippines',
 au:'australia',sg:'singapore','tr-tax':'turkey',eg:'egypt',za:'south-africa',
 br:'brazil',vn:'vietnam','th-tax':'thailand',id:'indonesia',my:'malaysia'
}
export const marketFor=country=>Object.keys(destinations).find(k=>destinations[k]===country)
export const guidePath=(locale,key)=>{
 const market=key==='tr'||key==='th'?key+'-tax':key
 if(!Object.hasOwn(destinations,market))return
 return prefix(locale)+'/shipping-from-china-to-'+destinations[market]+'/'
}
export const marketPath=(locale,country)=>{
 const market=marketFor(country)
 return market?toolPath(locale)+'#'+market:undefined
}
export const guideLabels={
 en:'Shipping from China',zh:'中国出发的货运指南',ru:'Доставка из Китая',
 fr:'Transport depuis la Chine',es:'Envíos desde China',pt:'Transporte da China',
 ar:'الشحن من الصين',tr:"Çin’den nakliye",th:'การขนส่งจากจีน',
 vi:'Vận chuyển từ Trung Quốc',ja:'中国からの輸送ガイド',ko:'중국발 운송 안내'
}
export const ddpLabels={
 en:['Air DDP estimate','Sea DDP estimate'],zh:['空运 DDP 运费估算','海运 DDP 运费估算'],
 ru:['Расчёт авиадоставки DDP','Расчёт морской доставки DDP'],
 fr:['Estimation du fret aérien DDP','Estimation du fret maritime DDP'],
 es:['Calcular flete aéreo DDP','Calcular flete marítimo DDP'],
 pt:['Calcular frete aéreo DDP','Calcular frete marítimo DDP'],
 ar:['تقدير تكلفة الشحن الجوي DDP','تقدير تكلفة الشحن البحري DDP'],
 tr:['DDP hava kargo hesabı','DDP deniz navlunu hesabı'],
 th:['คำนวณค่าขนส่งทางอากาศ DDP','คำนวณค่าขนส่งทางเรือ DDP'],
 vi:['Tính cước DDP đường hàng không','Tính cước DDP đường biển'],
 ja:['航空便のDDP運賃試算','船便のDDP運賃試算'],ko:['항공 DDP 운임 계산','해상 DDP 운임 계산']
}

// Match the short form used throughout the Chinese freight pages.
export function countryLabel(names,locale,code){
 return (locale==='zh'||locale==='zh-cn')&&code==='AE'?'阿联酋':names.of(code)
}
