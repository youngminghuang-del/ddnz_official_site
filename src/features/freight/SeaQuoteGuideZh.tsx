import SeaCarrierContainersZh from './SeaCarrierContainersZh';
import { ReceiptText, ClipboardList, CircleHelp, Warehouse, Ship, Anchor, Container } from 'lucide-react';
import { FreightEditorialPhoto, FreightSectionMark } from './FreightSectionVisual';
const containers = [
  ['20GP｜20 尺普柜', '适合先评估体积较小、重量相对集中的批量货。先核对货物连包装的毛重、单件尺寸、重心和装柜点能否操作。'],
  ['40GP｜40 尺普柜', '货量较大、单件高度适合普柜时，可与 40HQ 同口径比较。按托盘或箱件的摆放方向、可堆叠层数和留出的加固空间测算。'],
  ['40HQ｜40 尺高柜', '轻泡货或较高木箱需要额外高度时，优先核对门洞和箱内净高。提前确认实际箱况、载重、拖车限重及收货端的卸货条件。'],
] as const;

const charges = [
  ['中国端', '确认提空、拖车、装柜、出口申报、起运港操作和文件费分别由谁安排。按柜、按票及按次收取的费用分开比较。', Warehouse],
  ['海运主段', '在同一对港口、箱型、柜量和货好日期下比较主运费、附加费、有效期和船期。需要直航时，确认是否经中转及中转备选。', Ship],
  ['目的港与交付', '确认目的港操作、放货和提柜条件。若需要送仓，另列清关、拖车和卸货范围。比较免箱及免堆条件时，核对起算点、天数和超期费。', Anchor],
] as const;

const questions = [
  ['海运整柜一定要装满吗？', '可用一个柜装同一票订舱的货。比较整柜和拼箱时，把仓库装卸、拼拆箱、计费和目的地费用放在同一交付范围内核对。'],
  ['能直接安排直航到目的港吗？', '发来起运港、目的港和最早货好日，按当期可订舱位核对直航。可同时要求一份中转备选，分别列航程、预计到港和费用。'],
  ['为什么相同港口的海运报价会不同？', '船司、箱型、有效期、截单、截港及目的端范围都可能不同。比较时请同时核对包含项、免箱免堆条件和最后交付点。'],
] as const;

export default function SeaQuoteGuideZh({ quote }: { quote: string }) {
  return (
    <section className="freight-wrap freight-section freight-service-primary-section freight-intent-brief" id="fcl-quote-guide">
      <link rel="stylesheet" href="/media/freight-20260918/freight-intent-guide.css" precedence="freight-intent" />
      <h2><FreightSectionMark icon={ReceiptText} />整柜海运费怎么报价</h2>
      <p className="freight-intro">先把起运港、目的港、箱型、柜量和预计货好日定在同一口径，再比较港到港的运费与附加费。需要送仓时，用同一个最终地址另算到门范围。</p>
      <div className="freight-guide-layout">
        <div>
          <dl className="freight-intent-rows">{charges.map(([name, detail, icon]) => (
            <div key={name}><dt><FreightSectionMark icon={icon} />{name}</dt><dd>{detail}</dd></div>
          ))}</dl>

          <div className="freight-intent-quote">
            <h3><FreightSectionMark icon={ClipboardList} />询价前，准备这票货的数据</h3>
            <ul className="freight-intent-fields">
              <li>起运港或中国提货地址、目的港及最终交付点。</li>
              <li>品名、件数、最大单件外尺寸、单件及总毛重、能否堆叠。</li>
              <li>预计货好日期、所需柜量，以及是否优先比直航。</li>
            </ul>
            <div className="freight-links"><a className="freight-cta" href={quote}>询整柜运费与船期 ↗</a></div>
          </div>
        </div>
        <FreightEditorialPhoto name="fcl-cabinet" height={1257} alt="从柜门望向空集装箱内部，可见柜内地板和两侧箱壁" caption="柜内实拍。订舱前同时核对柜门净开口和柜内可用空间。" />
      </div>

      <section className="freight-intent-context" id="fcl-container-guide">
        <h3><FreightSectionMark icon={Container} />20GP、40GP、40HQ 怎么选</h3>
        <dl className="freight-container-specs">{containers.map(([name, detail]) => (
          <div key={name}><dt><span className="freight-container-drawing" aria-hidden="true"><i /></span>{name}</dt><dd>{detail}</dd></div>
        ))}</dl>
      </section>
      <SeaCarrierContainersZh />
      <h3 className="freight-intent-context"><FreightSectionMark icon={CircleHelp} />整柜订舱常见问题</h3>
      <div className="freight-questions freight-intent-faq">{questions.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}</div>
    </section>
  );
}
