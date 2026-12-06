import { thaiRoutes } from '../thai-preview/routes.mjs';
import { useThaiHomepage } from '../thai-preview/homeLocale';
import type { Language } from '../../i18n/translations';
import HomeOneTeamBridge from '../../components/HomeOneTeamBridge';
import WorldFreightMap from '../../components/WorldFreightMap';
import { ArrowRight, ArrowUpRight, Plane, Ship, TrainFront, Truck } from 'lucide-react';
import { navigationPath } from '../../lib/productLanguageRouting';
import { buildQuoteHref } from '../../lib/quoteLinks';
import { HomeFreightPhotoBook } from './HomeFreightPhotoBook';
import './home-freight.css';

const routes = [
  { icon: Ship, heading: ['Ocean freight', '海运', 'ขนส่งทางเรือ'], links: [
    { path: '/services/sea-freight/', name: ['Full container (FCL)', '海运整柜 FCL', 'ขนส่งเต็มตู้ (FCL)'], detail: ['Book a container for your shipment', '整票货物单独订柜', 'จองตู้สำหรับสินค้าของคุณ'] },
    { path: '/services/lcl-shipping-from-china/', name: ['Shared container (LCL)', '海运拼箱 LCL', 'ขนส่งแบบไม่เต็มตู้ (LCL)'], detail: ['Ship cartons, pallets or crates', '纸箱、托盘或木箱共享柜位', 'แชร์พื้นที่ตู้สำหรับกล่อง พาเลต หรือลังไม้'] },
  ] },
  { icon: Plane, heading: ['Air freight', '空运', 'ขนส่งทางอากาศ'], links: [
    { path: '/services/air-freight/', name: ['Air freight from China', '中国出口空运', 'ส่งสินค้าทางอากาศจากจีน'], detail: ['Check flight options and chargeable weight', '核对航班方案与计费重量', 'ตรวจเที่ยวบินและน้ำหนักที่ใช้คิดค่าขนส่ง'] },
  ] },
  { icon: TrainFront, heading: ['Rail freight', '铁路', 'ขนส่งทางรถไฟ'], links: [
    { path: '/shipping-from-china-to-europe/#central-asia-road-rail', name: ['China–Europe rail', '中欧铁路', 'รถไฟจีน–ยุโรป'], detail: ['Rail routes to European terminals', '发往欧洲铁路站点', 'ส่งไปยังสถานีปลายทางในยุโรป'] },
    { path: '/shipping-from-china-to-central-asia/#central-asia-road-rail', name: ['China–Central Asia rail', '中亚铁路', 'รถไฟจีน–เอเชียกลาง'], detail: ['Rail routes and onward delivery options', '核对中亚铁路及后段接驳', 'ตรวจเส้นทางรถไฟและการขนส่งต่อ'] },
  ] },
  { icon: Truck, heading: ['Door delivery', '到门', 'ส่งถึงที่'], links: [
    { path: '/services/ddp-shipping-from-china/', name: ['LCL with DDP delivery', '海运拼箱 DDP 到门', 'ส่งทางเรือแบบไม่เต็มตู้ถึงที่ (DDP)'], detail: ['Check eligibility for your cargo and address', '按货物与收货地址确认承运条件', 'ประเมินตามสินค้าและที่อยู่ปลายทาง'] },
  ] },
] as const;

const copy = {
  th: {
    title: 'ขนส่งสินค้าจากจีน',
    lead: 'มีซัพพลายเออร์อยู่แล้วก็ขอราคาได้ เลือกวิธีขนส่งตามปริมาณสินค้า วันที่พร้อมส่ง และปลายทาง',
    quote: 'ขอราคาขนส่ง',
    roles: 'DDNZ ประสานการรวมสินค้าและส่งมอบที่จีน ส่วน Heaven Born ดูแลการขนส่งระหว่างประเทศ',
  },
  en: {
    title: 'Freight from China',
    lead: 'Already have a supplier, or shipping a DDNZ order? Explore options by cargo size, ready date and destination.',
    quote: 'Get a freight quote',
    roles: 'DDNZ coordinates consolidation and export handover. Heaven Born handles international freight.',
  },
  zh: {
    title: '从中国发货',
    lead: '已有供应商也可以直接询价。按货量、备货时间和目的地选择运输方式。',
    quote: '获取货运报价',
    roles: 'DDNZ 协调集货与出口交接，Heaven Born 执行国际运输。',
  },
};

function HomeFreightServices({ language }: { language: keyof typeof copy }) {
  const text = copy[language];
  const index = language === 'th' ? 2 : language === 'zh' ? 1 : 0;
  const quote = buildQuoteHref({ intent: 'Freight Export', language, source: 'homepage_v2_freight' });

  return (
    <section id="home-freight" className="home-freight" aria-labelledby="home-freight-title">
      <div className="home-freight-panel">
        <div className="home-freight-intro">
          <h2 id="home-freight-title">{text.title}</h2>
          <p>{text.lead}</p>
          <a className="home-freight-quote" href={quote}>{text.quote}<ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="home-freight-groups">
          {routes.map(({ icon: Icon, heading, links }) => (
            <div className="home-freight-group" key={heading[0]}>
              <h3><Icon size={18} strokeWidth={1.6} aria-hidden="true" />{heading[index]}</h3>
              <ul>
                {links.map(({ path, name, detail }) => (
                  <li key={path}>
                    <a href={navigationPath(path, language === 'th' ? 'en' : language)} hrefLang={language === 'th' ? 'en' : undefined}>
                      <span><strong>{name[index]}</strong><small>{detail[index]}</small></span>
                      <ArrowUpRight size={16} strokeWidth={1.65} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {language === 'th' && <div className="home-freight-group">
            <h3><Ship size={18} strokeWidth={1.6} aria-hidden="true" />เส้นทางไทย</h3>
            <ul><li><a href={thaiRoutes.freight}>
              <span><strong>ขนส่งสินค้าจากจีนมาไทย</strong><small>ดูเส้นทาง ค่าขนส่งอ้างอิง และจุดรับสินค้าที่แหลมฉบัง</small></span>
              <ArrowUpRight size={16} strokeWidth={1.65} aria-hidden="true" />
            </a></li></ul>
          </div>}
        </div>
        <HomeFreightPhotoBook language={language} />
      </div>
      <p className="home-freight-partner">
        <img src="/images/brand/heaven-born-wing-logo-v1.png" alt="" width="35" height="26" loading="lazy" />
        <span>{text.roles}</span>
      </p>
    </section>
  );
}

export function HomeFreightSections({ language }: {language: Language}) {
  const thai = useThaiHomepage();
  const serviceLanguage = thai ? 'th' : language === 'en' || language === 'zh' ? language : undefined;
  return (
    <>
      <HomeOneTeamBridge hideFreight={Boolean(serviceLanguage)} />
      {serviceLanguage && <HomeFreightServices language={serviceLanguage} />}
      <WorldFreightMap language={thai ? 'th' : language} expanded={Boolean(serviceLanguage)} />
    </>
  );
}
