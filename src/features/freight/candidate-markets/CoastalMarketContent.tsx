import { Fragment, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { getCoastalMarketCopy, type CoastalMarket } from './coastalMarketCopy';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiRoutes } from '../../thai-preview/routes.mjs';
import { candidatePrefix, candidateTrail } from './model';
import { SeaDeliveryOptions, SeaEvidenceGallery } from './SeaDeliverySections';
import { vietnameseFreightTrail } from './LocalizedCountryFreightContent';

const sections = ['quotation', 'cost-transit', 'preparation', 'route-photos'] as const;
const labels = {
  vi: {
    breadcrumb: 'Đường dẫn', nav: 'Trong trang này', sections: ['Điểm nhận hàng', 'Cước và tuyến', 'Kiểm tra trước khi đặt chỗ', 'Ảnh tham khảo'],
    faq: 'Câu hỏi thường gặp', final: 'Gửi thông tin để nhận báo giá',
    provider: 'Heaven Born đánh giá phạm vi vận chuyển quốc tế. DDNZ điều phối mua hàng và bàn giao tại Trung Quốc.',
  },
  th: {
    breadcrumb: 'เส้นทางหน้าเว็บ', nav: 'หัวข้อในหน้านี้', sections: ['ขอราคา', 'ค่าขนส่งและเส้นทาง', 'ตรวจข้อมูลก่อนจอง', 'ภาพอ้างอิง'],
    faq: 'คำถามที่พบบ่อย', final: 'ส่งรายละเอียดเพื่อขอราคา',
    provider: 'Heaven Born ประเมินงานขนส่งระหว่างประเทศ DDNZ ประสานงานจัดซื้อและส่งมอบสินค้าต้นทางในจีน',
  },
  pt: {
    breadcrumb: 'Percurso de navegação', nav: 'Nesta página', sections: ['Cotação', 'Custos e itinerário', 'Confirmar antes do embarque', 'Fotografias'],
    faq: 'Perguntas frequentes', final: 'Envie os dados para obter uma cotação',
    provider: 'A Heaven Born avalia o transporte internacional. A DDNZ coordena a compra e a entrega da mercadoria na China.',
  },
  en: {
    breadcrumb: 'Breadcrumb', nav: 'On this page', sections: ['Quote', 'Rates and routing', 'Booking checks', 'Photos'],
    faq: 'Frequently asked questions', final: 'Send the details for a quote',
    provider: 'Heaven Born International Freight (Guangzhou) Co., Ltd. assesses the shipment. DDNZ coordinates sourcing and handover in China.',
  },
  zh: {
    breadcrumb: '面包屑导航', nav: '本页导览', sections: ['选择交付点', '费用与路线', '订舱核对', '现场图片'],
    faq: '常见问题', final: '发来货物数据，核对报价',
    provider: '广州华正邦泰国际货运代理有限公司（HB）评估运输范围，DDNZ 协调中国端采购与交接。',
  },
} as const;

export default function CoastalMarketContent({ country, locale }: { country: CoastalMarket; locale: keyof typeof labels }) {
  const copy = getCoastalMarketCopy(country, locale);
  const label = labels[locale];
  const thai = locale === 'th';
  const vietnamese = locale === 'vi';
  const prefix = vietnamese ? '/vi' : thai ? '/th' : candidatePrefix(locale);
  const trail = vietnamese ? vietnameseFreightTrail(country,copy.name) : thai ? [] : candidateTrail(country, locale);
  const [active, setActive] = useState<string>(sections[0]);

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={locale === 'zh' ? 'zh-CN' : locale} data-country-cargo-planning={country}>
      <div className="gulf-wrap">
        {thai ? <ThaiBreadcrumbs route={country==='greece'?thaiRoutes.greece:thaiRoutes.sriLanka} className="gulf-breadcrumb" /> : <nav className="gulf-breadcrumb" aria-label={label.breadcrumb} data-freight-breadcrumb>
          {trail.map((item, index) => (
            <Fragment key={item.path}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === trail.length - 1 ? <span aria-current="page">{item.name}</span> : <a href={item.path}>{item.name}</a>}
            </Fragment>
          ))}
        </nav>}
        <header className="gulf-hero">
          <div className="gulf-hero-copy">
            <h1>{copy.title}</h1>
            <p className="gulf-lede">{copy.intro}</p>
            <div className="gulf-actions">
              <a className="gulf-cta" href="#quotation">{copy.ask} <ArrowDown size={17} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="candidate-hero-map">
            <CountryGatewayMap country={country} locale={locale} destination={copy.name}/>
          </div>
        </header>
        <nav className={vietnamese ? 'gulf-chapters vi-numbered-chapters' : 'gulf-chapters'} aria-label={label.nav}>
          {sections.map((id, index) => <a key={id} href={'#' + id} aria-current={vietnamese && active === id ? 'location' : undefined}
            onClick={vietnamese ? () => setActive(id) : undefined}>
            {vietnamese && <span aria-hidden="true">0{index + 1} · </span>}{label.sections[index]}</a>)}
        </nav>
        <section id="quotation" className="gulf-section">
          <h2>{copy.quoteHeading}</h2>
          <SeaDeliveryOptions options={copy.options} prefix={prefix}/>
          <p className="candidate-hero-detail">{copy.quoteNote}</p>
        </section>
        <section id="cost-transit" className="gulf-section">
          <h2>{copy.planningHeading}</h2>
          <div className="candidate-mode-grid">
            {copy.planning.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>{copy.checksHeading}</h2>
          <div className="candidate-document-flow">
            {copy.checks.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="candidate-related">
            {copy.sources.map(([text, href]) => <a key={href} href={href}>{text} <span aria-hidden="true">↗</span></a>)}
          </div>
        </section>
        <section id="route-photos" className="gulf-section">
          <h2>{copy.photosHeading}</h2>
          <SeaEvidenceGallery photos={copy.photos}/>
        </section>
        <section className="gulf-section candidate-market-guide">
          <h2>{label.faq}</h2>
          {copy.faq.map(([question, answer]) => (
            <details key={question} className="candidate-scenario-details"><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section className="gulf-section candidate-final">
          <h2>{label.final}</h2>
          <p>{copy.final}</p>
          <p data-freight-provider>{label.provider}</p>
          <a className="gulf-cta" href="#quotation">{copy.ask} <ArrowDown size={17} aria-hidden="true"/></a>
        </section>
      </div>
    </main>
  );
}
