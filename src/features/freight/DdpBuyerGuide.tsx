import { DoorRoutes } from './DoorQuote';
import { CircleHelp, ClipboardList, FileCheck, ReceiptText, Ship, Truck, Warehouse } from 'lucide-react';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { FreightEditorialPhoto, FreightSectionMark } from './FreightSectionVisual';
import { lclDdpCopy } from './lclDdpCopy';
import { localePrefix } from './locales/index.mjs';
import {toolPath,labels as costLabels} from '../landed-cost/links.mjs';
import ddpBuyerCopy from './locales/ddp-buyer.json';

export type DdpLocale = keyof typeof ddpBuyerCopy;
type NativeLocale = 'vi' | 'ja' | 'ko';

const nativeCopy = {
  vi: {
    ask: 'Gửi thông tin để hỏi giá LCL DDP',
    notes: 'Tôi muốn hỏi giá LCL DDP từ Trung Quốc. Vui lòng xác nhận chủ thể nhập khẩu, các khoản thuế, điểm giao đến địa chỉ và điều kiện dỡ hàng.',
    coverage: 'Điểm đến có thể gửi yêu cầu báo giá',
    destinations: 'Thổ Nhĩ Kỳ, Bắc Mỹ, Trung Đông, Úc và Đông Nam Á.',
    review: 'Heaven Born đánh giá theo từng lô, căn cứ vào loại hàng, địa chỉ giao và phương án nhập khẩu. Các nơi đến khác cũng có thể gửi quốc gia, thành phố và mã bưu chính để đánh giá. Với tuyến Việt Nam, cần xác nhận điều kiện áp dụng theo từng lô.',
  },
  ja: {
    ask: '海上混載DDPの見積もりを依頼',
    notes: '中国発の海上混載DDPの見積もりを希望します。輸入者、関税・諸税、指定住所での引渡しと荷卸し条件を確認してください。',
    coverage: '見積もりを相談できる仕向地',
    destinations: 'トルコ、北米、中東、オーストラリア、東南アジア。',
    review: '貨物、納品先住所、輸入手続きに応じてHeaven Bornが案件ごとに確認します。その他の仕向地も、国・都市・郵便番号を添えてご相談ください。',
  },
  ko: {
    ask: '해상 LCL DDP 견적 요청',
    notes: '중국발 해상 LCL DDP 견적을 요청합니다. 수입자, 관세와 세금, 지정 주소 인도 및 하역 조건을 확인해 주세요.',
    coverage: '견적 문의 가능 지역',
    destinations: '튀르키예, 북미, 중동, 호주, 동남아시아.',
    review: 'Heaven Born은 화물, 인도 주소와 수입 절차를 건별로 확인합니다. 그 외 도착지도 국가, 도시, 우편번호를 보내 주시면 검토합니다.',
  },
};

export const ddpGuideHeadings = (locale: DdpLocale) => ({
  compare: ddpBuyerCopy[locale].compare[0],
  quote: ddpBuyerCopy[locale].quote[0],
  questions: ddpBuyerCopy[locale].faqTitle,
});

export function ddpQuote(locale: DdpLocale) {
  const service = (lclDdpCopy as Partial<Record<DdpLocale, {quoteNotes: string; quoteLabel: string}>>)[locale];
  const native = (nativeCopy as Partial<Record<DdpLocale, {notes: string; ask: string}>>)[locale];
  const query = new URLSearchParams({
    leadGoal: 'Freight Export',
    source: 'international_country',
    deliveryAssessment: '1',
    freightRoute: '1',
    shipmentType: 'LCL',
    deliveryScope: 'door',
    deliveryTerms: 'DDP',
    notes: service?.quoteNotes ?? native?.notes ?? '',
  });
  return { label: service?.quoteLabel ?? native?.ask, props: quoteLinkProps(`${localePrefix(locale)}/get-a-quote/?${query}`) };
}

export function LclDdpQuote({ locale, className = 'freight-cta' }: { locale: DdpLocale; className?: string }) {
  const { label, props } = ddpQuote(locale);
  return <a className={className} {...props}>{label} <span aria-hidden="true">↗</span></a>;
}

const sectionClass = 'freight-wrap freight-section freight-service-primary-section freight-intent-brief ddp-buyer-section';
const feeIcons = [Warehouse, Ship, FileCheck, Truck];
const feePaths = ['/services/warehouse-services/', '/services/lcl-shipping-from-china/'];

export function DdpTerms({ locale }: { locale: DdpLocale }) {
  const { compare, criteria, terms, delivery, suitable, rule } = ddpBuyerCopy[locale];
  const [title, intro] = compare;
  return (
    <>
    <DoorRoutes locale={locale}/>
    <section id="delivery-scope" className={sectionClass}>
      <link rel="stylesheet" href="/media/freight-20260918/freight-intent-guide.css" precedence="freight-intent" />
      <h2><FreightSectionMark icon={FileCheck} />{title}</h2>
      <p className="freight-intro">{intro}</p>
      <div className="ddp-terms-comparison">
        {['DDP', 'DAP'].map((term, i) => (
          <article key={term}>
            <h3><bdi>{term}</bdi> · {terms[i]}</h3>
            <dl>
              <div><dt>{criteria[0]}</dt><dd>{terms[i + 2]}</dd></div>
              <div><dt>{criteria[1]}</dt><dd>{delivery}</dd></div>
              <div><dt>{criteria[2]}</dt><dd>{suitable[i]}</dd></div>
            </dl>
          </article>
        ))}
      </div>
      <p className="ddp-rule">{rule[0]}{' '}
        <a href="https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm" target="_blank" rel="noreferrer">{rule[1]} <span aria-hidden="true">↗</span></a>
      </p>
    </section>
    </>
  );
}

export function DdpQuoteGuide({ locale }: { locale: DdpLocale }) {
  const { quote, costs, inputs, written, statuses, links, photo } = ddpBuyerCopy[locale];
  const prefix = localePrefix(locale);
  return (
    <section className={sectionClass} id="ddp-quote-guide">
      <h2><FreightSectionMark icon={ReceiptText} />{quote[0]}</h2>
      <p className="freight-intro">{quote[1]}</p>
      <p className="my-4"><a href={toolPath(locale)} data-native-navigation className="inline-flex min-h-11 items-center font-bold text-purple-900 underline underline-offset-4">{costLabels[locale]} ↗</a></p>
      <div className="freight-guide-layout">
        <div>
          <dl className="freight-intent-rows">
            {costs.map(([name, detail], i) => (
              <div key={name}>
                <dt><FreightSectionMark icon={feeIcons[i]} />{name}</dt>
                <dd>{detail}{feePaths[i] && <a className="ddp-context-link" href={prefix + feePaths[i]}>{links[i]} <span aria-hidden="true">↗</span></a>}</dd>
              </div>
            ))}
          </dl>
          <div className="freight-intent-quote">
            <h3><FreightSectionMark icon={ClipboardList} />{inputs[0]}</h3>
            <ul className="freight-intent-fields">{inputs.slice(1).map(input => <li key={input}>{input}</li>)}</ul>
            <div className="freight-links"><LclDdpQuote locale={locale} /></div>
          </div>
        </div>
        <FreightEditorialPhoto name="ddp-mixed" height={1109} alt={photo[0]} caption={photo[1]} />
      </div>
      <div className="ddp-quote-terms" aria-labelledby="ddp-quote-terms-title">
        <h3 id="ddp-quote-terms-title">{written}</h3>
        <ul>{statuses.map(([label, detail]) => <li key={label}><strong>{label}</strong><p>{detail}</p></li>)}</ul>
      </div>
    </section>
  );
}

export function DdpBuyerQuestions({ locale }: { locale: DdpLocale }) {
  const { faqTitle, questions, links } = ddpBuyerCopy[locale];
  return (
    <section className={sectionClass} id="ddp-questions">
      <h2><FreightSectionMark icon={CircleHelp} />{faqTitle}</h2>
      <div className="freight-questions freight-intent-faq">
        {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
      <p><a className="ddp-context-link ddp-provider-link" href={localePrefix(locale) + '/about/#heaven-born'}>{links[2]} <span aria-hidden="true">↗</span></a></p>
    </section>
  );
}

export function NativeDdpBuyerGuide({ locale }: { locale: NativeLocale }) {
  const headings = ddpGuideHeadings(locale);
  const { coverage, destinations, review } = nativeCopy[locale];
  return (
    <div className="freight-next ddp-buyer-guide-native">
      <div className="freight-links ddp-guide-chapters">
        <a href="#delivery-scope">{headings.compare}</a>
        <a href="#ddp-quote-guide">{headings.quote}</a>
        <a href="#ddp-questions">{headings.questions}</a>
      </div>
      <DdpTerms locale={locale} />
      <DdpQuoteGuide locale={locale} />
      <section id="lcl-ddp-coverage" className={sectionClass}>
        <h2>{coverage}</h2>
        <p><strong>{destinations}</strong> {review}</p>
      </section>
      <DdpBuyerQuestions locale={locale} />
    </div>
  );
}
