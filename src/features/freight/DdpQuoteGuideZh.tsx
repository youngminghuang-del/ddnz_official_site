import { ReceiptText, ClipboardList, CircleHelp, Warehouse, Ship, FileCheck, Truck } from 'lucide-react';
import { FreightEditorialPhoto, FreightSectionMark } from './FreightSectionVisual';
import { LclDdpQuote } from './LclDdpScope';

const costs = [
  ['中国端提货与出口', '请注明提货还是交集货仓、是否包含验数、装卸及出口申报。多家供应商的货，按各厂备货时间确认是否同批集货。', Warehouse],
  ['拼箱海运与港后处理', '核对件数、外箱尺寸、毛重和总体积，问清计费依据。报价应写明拼箱操作、海运及目的港拆箱处理的包含项。', Ship],
  ['进口清关与适用税费', '提供品名、用途、货值及币种和已知 HS 编码。先确认进口方、申报资料和税费口径，再逐项核对报价范围。', FileCheck],
  ['送到指定地址', '用国家、城市、邮编和完整地址核价。商业仓或住宅、预约、偏远地区、尾板和卸货条件可能影响末端费用。', Truck],
] as const;

const questions = [
  ['双清包税到门报价包含什么？', '先按同一货物和地址核对提货、出口申报、拼箱海运、进口清关、适用税费和派送是否逐项列入。把查验、仓储、改址、二次派送和卸货费用的触发条件写进报价。'],
  ['为什么同样一批货，不同邮编价格不同？', '末端运输距离、车辆进场、预约与卸货条件会影响报价。询价时注明商业仓或住宅、是否有月台或叉车。'],
  ['敏感货能做双清包税吗？', '提交品名、型号、用途和需要额外审核的属性，附可提供的规格或材料。HB 按实际货物、目的地和进口安排核对是否能承运以及能报价的环节。'],
] as const;

export default function DdpQuoteGuideZh() {
  return (
    <section className="freight-wrap freight-section freight-service-primary-section freight-intent-brief" id="ddp-quote-guide">
      <link rel="stylesheet" href="/media/freight-20260918/freight-intent-guide.css" precedence="freight-intent" />
      <h2><FreightSectionMark icon={ReceiptText} />拼箱 DDP 到门运费怎么核价</h2>
      <p className="freight-intro">核价从实际地址和货物清单开始。对比两份报价时，用同一票货、同一邮编和同一交付点逐项对照，尤其要看包含范围、排除项和附加费的触发条件。</p>
      <div className="freight-guide-layout">
        <div>
          <dl className="freight-intent-rows">{costs.map(([name, detail, icon]) => (
            <div key={name}><dt><FreightSectionMark icon={icon} />{name}</dt><dd>{detail}</dd></div>
          ))}</dl>
          <div className="freight-intent-quote">
            <h3><FreightSectionMark icon={ClipboardList} />先发邮编和货物清单</h3>
            <ul className="freight-intent-fields">
              <li>目的国家、城市、邮编、收货地址和卸货条件。</li>
              <li>品名、件数、外箱尺寸、毛重、货值及特殊属性。</li>
            </ul>
            <div className="freight-links"><LclDdpQuote locale="zh" /></div>
          </div>
        </div>
        <FreightEditorialPhoto name="ddp-mixed" height={1109} alt="集装箱内摆放多种尺寸的纸箱、捆包和袋装货" caption="拼箱装载参考。不同包装要分别申报件数、尺寸、毛重和可堆叠条件。" />
      </div>

      <h3 className="freight-intent-context"><FreightSectionMark icon={CircleHelp} />双清包税到门常见问题</h3>
      <div className="freight-questions freight-intent-faq">{questions.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}</div>
    </section>
  );
}
