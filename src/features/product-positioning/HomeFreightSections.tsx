import { PriorityDdpRoutes } from './PriorityDdpRoutes';
import { eastAsiaFreightHome } from '../east-asia-site/homeFreightCopy';
import { useEastAsiaHomepage, eastAsiaHomePath } from '../east-asia-site/homeLocale';
import type { SiteLocale } from '../east-asia-site/contentTypes';
import { thaiInternalLink, thaiRoutes } from '../thai-preview/routes.mjs';
import { useVietnameseHomepage, vietnameseHomeLink } from '../vietnamese-preview/homeLocale';
import { vietnameseRoutes } from '../vietnamese-preview/routes.mjs';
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
  { icon: Ship, heading: ['Ocean freight', '海运', 'ขนส่งทางเรือ', 'Đường biển'], links: [
    { path: '/services/sea-freight/', name: ['Full container (FCL)', '海运整柜 FCL', 'ขนส่งเต็มตู้ (FCL)', 'Hàng nguyên container (FCL)'], detail: ['Book a container for your shipment', '整票货物单独订柜', 'จองตู้สำหรับสินค้าของคุณ', 'Đặt container riêng cho lô của bạn'] },
    { path: '/services/lcl-shipping-from-china/', name: ['Shared container (LCL)', '海运拼箱 LCL', 'ขนส่งแบบไม่เต็มตู้ (LCL)', 'Hàng lẻ đường biển (LCL)'], detail: ['Ship cartons, pallets or crates', '纸箱、托盘或木箱共享柜位', 'แชร์พื้นที่ตู้สำหรับกล่อง พาเลต หรือลังไม้', 'Gom thùng, pallet hoặc kiện gỗ đi chung container'] },
  ] },
  { icon: Plane, heading: ['Air freight', '空运', 'ขนส่งทางอากาศ', 'Hàng không'], links: [
    { path: '/services/air-freight/', name: ['Air freight from China', '中国出口空运', 'ส่งสินค้าทางอากาศจากจีน', 'Vận chuyển hàng không từ Trung Quốc'], detail: ['Check flight options and chargeable weight', '核对航班方案与计费重量', 'ตรวจเที่ยวบินและน้ำหนักที่ใช้คิดค่าขนส่ง', 'Kiểm tra chuyến bay và trọng lượng tính cước'] },
  ] },
  { icon: TrainFront, heading: ['Rail freight', '铁路', 'ขนส่งทางรถไฟ', 'Đường sắt'], links: [
    { path: '/shipping-from-china-to-europe/#central-asia-road-rail', name: ['China–Europe rail', '中欧铁路', 'รถไฟจีน–ยุโรป', 'Đường sắt Trung Quốc – châu Âu'], detail: ['Rail routes to European terminals', '发往欧洲铁路站点', 'ส่งไปยังสถานีปลายทางในยุโรป', 'Xem tuyến đến ga tại châu Âu'] },
    { path: '/shipping-from-china-to-central-asia/#central-asia-road-rail', name: ['China–Central Asia rail', '中亚铁路', 'รถไฟจีน–เอเชียกลาง', 'Đường sắt Trung Quốc – Trung Á'], detail: ['Rail routes and onward delivery options', '核对中亚铁路及后段接驳', 'ตรวจเส้นทางรถไฟและการขนส่งต่อ', 'Xem tuyến và chặng giao tiếp theo'] },
  ] },
  { icon: Truck, heading: ['Door delivery', '到门', 'ส่งถึงที่', 'Giao đến địa chỉ'], links: [
    { path: '/services/ddp-shipping-from-china/', name: ['LCL with DDP delivery', '海运拼箱 DDP 到门', 'ส่งทางเรือแบบไม่เต็มตู้ถึงที่ (DDP)', 'Hàng lẻ giao đến nơi theo DDP'], detail: ['Check eligibility for your cargo and address', '按货物与收货地址确认承运条件', 'ประเมินตามสินค้าและที่อยู่ปลายทาง', 'Kiểm tra điều kiện theo hàng và địa chỉ nhận'] },
  ] },
] as const;

const copy = {
  vi: {
    title: 'Vận chuyển hàng từ Trung Quốc',
    lead: 'Đã có nhà cung cấp hoặc hàng mua qua DDNZ? Chọn phương thức theo khối lượng, ngày sẵn hàng và điểm đến.',
    quote: 'Yêu cầu báo giá vận chuyển',
    roles: 'DDNZ phối hợp gom và bàn giao hàng tại Trung Quốc. Heaven Born thực hiện vận chuyển quốc tế.',
  },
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

function HomeFreightServices({ language }: { language: keyof typeof copy | SiteLocale }) {
  const native = language==='ja' || language==='ko' ? language : undefined;
  const nativeCopy = native ? eastAsiaFreightHome[native] : undefined;
  const text = nativeCopy ?? copy[language as keyof typeof copy];
  const index = language === 'vi' ? 3 : language === 'th' ? 2 : language === 'zh' ? 1 : 0;
  const quote = buildQuoteHref({ intent: 'Freight Export', language, source: 'homepage_v2_freight' });

  return (
    <section id="home-freight" className="home-freight" aria-labelledby="home-freight-title">
      <PriorityDdpRoutes locale={language} />
      <div className="home-freight-panel">
        <div className="home-freight-intro">
          <h2 id="home-freight-title">{text.title}</h2>
          <p>{text.lead}</p>
          <a className="home-freight-quote" href={quote}>{text.quote}<ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="home-freight-groups">
          {routes.map(({ icon: Icon, heading, links },groupIndex) => (
            <div className="home-freight-group" key={heading[0]}>
              <h3><Icon size={18} strokeWidth={1.6} aria-hidden="true" />{nativeCopy?.groups[groupIndex] ?? heading[index]}</h3>
              <ul>
                {links.map(({ path, name, detail },linkIndex) => (
                  <li key={path}>
                    <a {...(native ? {href:eastAsiaHomePath(native,path),hrefLang:native} : language === 'vi' ? vietnameseHomeLink(path) : language === 'th' ? thaiInternalLink(path) : { href: navigationPath(path,language==='zh'?'zh':'en') })}>
                      <span><strong>{nativeCopy?.options[groupIndex][linkIndex]?.[0] ?? name[index]}</strong><small>{nativeCopy?.options[groupIndex][linkIndex]?.[1] ?? detail[index]}</small></span>
                      <ArrowUpRight size={16} strokeWidth={1.65} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {native && <div className="home-freight-group">
            <h3><Ship size={18} strokeWidth={1.6} aria-hidden="true" />{native === 'ja' ? '日本向け海上輸送' : '한국행 해상운송'}</h3>
            <ul><li><a href={eastAsiaHomePath(native,native==='ja'?'/shipping-from-china-to-japan/':'/shipping-from-china-to-south-korea/')} hrefLang={native}>
              <span><strong>{native==='ja'?'中国から東京港へ｜運賃・日数・倉庫納品':'중국에서 부산항까지｜운임·기간·창고 배송'}</strong>
                <small>{native==='ja'?'FCL参考運賃、LCL引取と郵便番号での倉庫納品見積もり':'FCL 참고 운임, LCL 인수와 우편번호 기준 창고 견적'}</small></span>
              <ArrowUpRight size={16} strokeWidth={1.65} aria-hidden="true" />
            </a></li></ul>
          </div>}
          {language === 'vi' && <div className="home-freight-group">
            <h3><Ship size={18} strokeWidth={1.6} aria-hidden="true" />Tuyến Việt Nam</h3>
            <ul><li><a href={vietnameseRoutes.country}>
              <span><strong>Vận chuyển từ Trung Quốc về Việt Nam</strong><small>So sánh cước tham chiếu đến Cát Lái, nhận qua Tân Sơn Nhất hoặc giao đến kho.</small></span>
              <ArrowUpRight size={16} strokeWidth={1.65} aria-hidden="true" />
            </a></li></ul>
          </div>}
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
  const vietnamese = useVietnameseHomepage();
  const native = useEastAsiaHomepage()?.locale;
  const serviceLanguage = native ?? (vietnamese ? 'vi' : thai ? 'th' : language === 'en' || language === 'zh' ? language : undefined);
  return (
    <>
      <HomeOneTeamBridge hideFreight={Boolean(serviceLanguage)} />
      {serviceLanguage ? <HomeFreightServices language={serviceLanguage} /> : (
        <div id="home-freight" className="home-freight"><PriorityDdpRoutes locale={language} /></div>
      )}
      <WorldFreightMap language={native ?? (vietnamese ? 'vi' : thai ? 'th' : language)} expanded={Boolean(serviceLanguage)} />
    </>
  );
}
