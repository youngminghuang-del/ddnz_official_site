import { turkeyBuyerLocales } from './turkeyBuyerLocales';
import { thaiCasesByLocale } from './thailandBuyerLocales';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';

const thaiCases = [
  ['dongguan-humen-womenswear-thailand-lcl-named-importer','dongguan-garment-packing.jpg'],
  ['foshan-nanzhuang-tiles-thailand-lcl-unloading','foshan-tile-pallet-labels.jpg'],
  ['guangzhou-guihuagang-bags-thailand-lcl-split-delivery','guangzhou-handbag-packing.jpg'],
];
const turkishCases = [
  ['china-turkiye-12-cbm-lcl-vs-20gp','warehouse-palletized-cartons.webp'],
  ['china-istanbul-40hq-ambarli-devanning','local-truck-warehouse-dock.webp'],
  ['china-izmit-40hq-qingdao-shanghai-ningbo','five-supplier-40hq-izmit-consolidation.webp'],
];
const thCopy = {
  ...thaiCasesByLocale,
  zh: ['同样是曼谷补货，打包前要确认什么？','查看泰文案例',
    ['服装装箱','服装用谁的公司进口？','要用泰国公司名义进口，先确认货代能否按该抬头申报，再让虎门供应商开票。'],
    ['佛山瓷砖托盘标签','瓷砖送到门，谁卸托盘？','报出最重一托的毛重和叉车能力。没有卸货平台时，先问尾板车和搬运是否另收费。'],
    ['广州箱包打包','曼谷和春武里各收一批','按门店分箱、编箱号，分别列出邮编和收货窗口，比较同车分送与分批配送。']],
  en: ['What should you check before packing for Thailand?', 'Read the case in Thai',
    ['Garments packed for shipment','Importing clothing under your company name?','Check who will appear as importer before your Humen supplier issues the invoice. Ask which documents your Thai company will receive.'],
    ['Labels on tile pallets in Foshan','Who unloads the tile pallets?','Give the heaviest pallet weight and forklift capacity. For a kerbside drop, check tail-lift and handling charges separately.'],
    ['Handbags being packed in Guangzhou','One order, two delivery addresses','Mark each carton by shop. Compare a two-stop truck with separate deliveries to Bangkok and Chonburi using both postcodes and receiving hours.']],
  th: ['ก่อนแพ็กสินค้าเข้าไทย ต้องตกลงอะไรบ้าง?', 'อ่านกรณีตัวอย่าง',
    ['การบรรจุเสื้อผ้าลงกล่อง','นำเข้าเสื้อผ้าในนามบริษัทได้ไหม?','ก่อนให้ร้านที่หู่เหมินออกใบกำกับสินค้า ให้เช็กชื่อผู้นำเข้าในใบขนและเอกสารที่บริษัทจะได้รับหลังผ่านพิธีการ'],
    ['ป้ายกำกับพาเลตกระเบื้องจากฝอซาน','กระเบื้องถึงหน้าร้าน ใครยกลง?','แจ้งน้ำหนักพาเลตที่หนักที่สุดและพิกัดรถยก หากไม่มีจุดเทียบรถ ให้แยกค่ารถกระบะท้ายลิฟต์และค่าแรงขนลง'],
    ['แพ็กกระเป๋าที่กวางโจว','แยกส่งกรุงเทพฯ กับชลบุรี','ติดรหัสสาขาที่กล่อง ระบุรหัสไปรษณีย์และเวลารับของทั้งสองแห่ง แล้วเทียบค่ารถคันเดียวส่งสองจุดกับการแยกเที่ยว']],
} as const;

const trCopy = {
  ...turkeyBuyerLocales,
  zh: {
    nav:'拼箱与整柜比价', title:'12 方货送伊斯坦布尔，拼箱还是 20GP？',
    lead:'把提货地、货好日和收货邮编固定下来。请两份报价都列出最早能交仓的日期，再逐项核对费用。',
    rows:[['比较项目','拼箱 LCL','整柜 20GP'],['中国段','分厂提货、入仓、量方','提空柜、装柜、进港'],['主运费','核对计费吨、最低收费和能否叠放','按柜核价，确认能否装下最长件'],['到港后','拆箱、放货、仓租起算日','提重柜、免箱期、还空地点'],['仓库签收','拆箱仓提货、预约送仓','拖车进场、卸货、等候或换车']],
    action:'按同一地址询两种价格', factory:'询伊兹米特到科贾埃利工厂', city:'土耳其 · 伊斯坦布尔仓库', plant:'土耳其 · 科贾埃利工厂（经伊兹米特）',
    notes:'请按同一邮编比较拼箱和 20GP 的提货、海运、目的港及送仓总费用和可交仓日。', plantNotes:'请分列伊兹米特提柜、送至科贾埃利工厂、卸货、等候和还空柜费用。',
    scope:'航程从上海起算。40HQ 运费取中国多个起运港的市场中位数，港杂、清关、税费和送仓另计。', rate:'40HQ · 多起运港中位价',
    air:'少量急件可单独估算空运 DDP，敏感货另询。', airLink:'估算土耳其空运费', lcl:'查看海运拼箱计费', ddp:'询海运 DDP 到门', read:'查看土文案例',
    cases:[['托盘纸箱','12 方拼箱和整柜怎么比？','打托前后的体积不同，先按成品托盘重算。'],['仓库卸货月台','40HQ 进不了收货仓怎么办？','比较码头提柜直送和安巴尔勒附近拆柜后换车。'],['多厂货物集装','多家工厂如何凑一个柜？','用五家供应商的货好日比较青岛、上海与宁波起运。']],
    extra:['安巴尔勒拼箱自提费用（土文）','梅尔辛与伊斯肯德伦送加济安泰普（土文）'],
  },
  en: {
    nav:'LCL vs 20GP',title:'12 m³ to Istanbul: LCL or a 20ft container?',
    lead:'Use one pickup address, cargo-ready date and warehouse postcode. Ask for the earliest warehouse delivery date on each quote before comparing totals.',
    rows:[['Cost item','LCL','20ft container'],['Origin','Supplier pickups, depot handling and measurement','Empty pickup, stuffing and terminal gate-in'],['Ocean freight','Weight or measure, minimum and stacking limits','Rate per container and fit of the longest piece'],['Arrival','Unpacking, release and first storage day','Collection, free time and empty return depot'],['Delivery','Depot pickup and warehouse appointment','Truck access, unloading, waiting and transfer if needed']],
    action:'Compare both quotes to one address', factory:'Quote İzmit to a Kocaeli factory', city:'Istanbul warehouse, Türkiye',plant:'Kocaeli factory via İzmit, Türkiye',
    notes:'Compare LCL and 20GP to one Istanbul postcode. Include pickup, ocean freight, destination fees, delivery and the earliest warehouse slot.',plantNotes:'Itemise İzmit pickup, haulage to a Kocaeli factory, unloading, waiting and empty return.',
    scope:'Sailing times are from Shanghai. The 40HQ median covers multiple Chinese origins. Terminal charges, clearance, taxes and delivery are separate.',rate:'40HQ median across Chinese ports',
    air:'For small urgent orders, check air DDP separately. Sensitive cargo needs review.',airLink:'Estimate air DDP',lcl:'How LCL is charged',ddp:'Ask about sea DDP',read:'Read the case in Turkish',
    cases:[['Palletised cartons','LCL or a full container for 12 m³?','Remeasure finished pallets before comparing the two offers.'],['Truck at a warehouse dock','Can a 40HQ reach your warehouse?','Compare direct delivery with unpacking near Ambarlı and a smaller truck.'],['Consolidating goods from several factories','Five suppliers, one 40HQ to İzmit','Compare Qingdao, Shanghai and Ningbo against the last factory ready date.']],
    extra:['Ambarlı depot pickup charges (Turkish)','Mersin or İskenderun to Gaziantep (Turkish)'],
  },
  tr: {
    nav:'Parsiyel mi, komple mi?',title:'İstanbul’a 12 m³ yük için parsiyel mi, 20’lik konteyner mi?',
    lead:'İki teklifte de aynı yükleme adresini, hazır olma tarihini ve teslimat posta kodunu kullanın. Depoya en erken teslim gününü ve aşağıdaki giderleri ayrı ayrı isteyin.',
    rows:[['Gider kalemi','Parsiyel (LCL)','20’lik konteyner (20GP)'],['Çin içi taşıma','Fabrikalardan alım, depoya giriş ve ölçüm','Boş konteyner temini, yükleme ve limana giriş'],['Deniz navlunu','Ağırlık veya hacim, asgari ücret ve istif koşulları','Konteyner başına fiyat ve en uzun parçanın sığıp sığmadığı'],['Varış','Ayrıştırma, teslim emri ve ardiye başlangıcı','Konteyner çekimi, serbest süre ve boş iade yeri'],['Depoya teslim','Depodan alım ve teslim randevusu','Araç girişi, boşaltma, bekleme ve gerekirse aktarma']],
    action:'Aynı adrese iki teklif alın',factory:'İzmit’ten Kocaeli’deki fabrikaya fiyat alın',city:'Türkiye · İstanbul deposu',plant:'Türkiye · İzmit üzerinden Kocaeli’deki fabrika',
    notes:'Aynı İstanbul posta koduna LCL ve 20GP için alım, navlun, varış masrafları, teslimat ve depoya varış tarihini karşılaştırmak istiyorum.',plantNotes:'İzmit’te konteyner çekimi, Kocaeli’deki fabrikaya nakliye, boşaltma, bekleme ve boş iade giderlerini ayrı belirtin.',
    scope:'Seyir süresi Şanghay çıkışlıdır. 40HQ medyan navlunu farklı Çin limanlarını kapsar. Terminal, gümrükleme, vergiler ve iç nakliye ayrıca hesaplanır.',rate:'40HQ medyan navlunu · farklı çıkış limanları',
    air:'Az miktarda acil yük için hava yolu DDP bedelini hesaplayın. Özel nitelikli yüklerde ayrıca fiyat isteyin.',airLink:'Hava yolu DDP ücretini hesaplayın',lcl:'Parsiyel navlun nasıl hesaplanır?',ddp:'Deniz yolu DDP teklifi alın',read:'Örneği inceleyin',
    cases:[['Paletli koliler','12 m³ için hangi taşıma daha uygun?','Paletleme sonrası dış ölçüleri kullanarak iki teklifi karşılaştırın.'],['Depo rampasında kamyon','40HQ depoya giremiyorsa ne yapmalı?','Doğrudan teslimatı Ambarlı’da boşaltıp küçük araçla sevk etmenin maliyetiyle karşılaştırın.'],['Farklı tedarikçilerin yükleri','Beş tedarikçiden İzmit’e tek konteyner','Son fabrikanın yükleme tarihine göre Qingdao, Şanghay ve Ningbo çıkışlarını karşılaştırın.']],
    extra:['Ambarlı’da parsiyel yük teslim masrafları','Gaziantep’e Mersin’den mi, İskenderun’dan mı?'],
  },
} as const;

type Cases = readonly (readonly [string,string,string])[];
function Stories({items,assets,language,read}:{items:Cases;assets:string[][];language:'tr'|'th';read:string}) {
  return <div className="freight-story-grid">{items.map(([alt,title,body],i)=>{
    const [slug,file]=assets[i];
    return <article key={slug}>
      <img loading="lazy" decoding="async" alt={alt} src={'/images/posts/'+slug+'/'+file}/>
      <h3>{title}</h3><p>{body}</p>
      <a href={'/'+language+'/blog/'+slug+'/'} hrefLang={language} data-native-navigation>{read} ↗</a>
    </article>;
  })}</div>;
}
export function ThailandCases({locale}:{locale:keyof typeof thCopy}){
  const [title,read,a,b,c]=thCopy[locale];
  return <section id="thailand-cases" className="gulf-section">
    <h2>{title}</h2><Stories items={[a,b,c]} assets={thaiCases} language="th" read={read}/>
  </section>;
}
export function turkeyPlanning(country:string,locale:string){
  if(country==='turkey' && Object.hasOwn(trCopy,locale)) return trCopy[locale as keyof typeof trCopy];
}
export function TurkeyComparison({copy:c,prefix}:{copy:typeof trCopy[keyof typeof trCopy];prefix:string}){
  function request(factory:boolean){
    return quoteLinkProps(prefix+'/get-a-quote/?'+new URLSearchParams({
      leadGoal:'Freight Export',source:'international_country',freightRoute:'1',freightPreference:'Sea',deliveryScope:'warehouse',
      destinationText:factory?c.plant:c.city,notes:factory?c.plantNotes:c.notes,
    }));
  }
  return <section id="turkey-comparison" className="gulf-section">
    <h2>{c.title}</h2><p>{c.lead}</p>
    <table className="freight-comparison"><thead><tr>{c.rows[0].map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
      <tbody>{c.rows.slice(1).map(([k,a,b])=><tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
    </table>
    <div className="gulf-actions">
      <a data-tr-quote="compare" className="candidate-scenario-cta" {...request(false)}>{c.action} ↗</a>
      <a data-tr-quote="factory" className="candidate-scenario-cta" {...request(true)}>{c.factory} ↗</a>
    </div>
    <Stories items={c.cases} assets={turkishCases} language="tr" read={c.read}/>
    <div className="candidate-related">
      <a href="/tr/blog/china-ambarli-lcl-pickup-local-charges/" data-native-navigation hrefLang="tr">{c.extra[0]} ↗</a>
      <a href="/tr/blog/china-gaziantep-fcl-mersin-iskenderun/" data-native-navigation hrefLang="tr">{c.extra[1]} ↗</a>
      <a href={prefix+'/services/lcl-shipping-from-china/'}>{c.lcl} ↗</a>
      <a href={prefix+'/services/ddp-shipping-from-china/'}>{c.ddp} ↗</a>
    </div>
    <p>{c.air} <a className="underline" data-native-navigation href={prefix+'/tools/landed-cost-calculator/#tr'}>{c.airLink} ↗</a></p>
  </section>;
}
