import { ArrowUpRight, ClipboardList } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';

const requiredDetails = [
  ['品名与件数', '写明具体品名、包装方式和总件数。'],
  ['单件包装外尺寸', '量外包装最外侧的长 × 宽 × 高，单位用厘米。'],
  ['单件毛重', '连同纸箱、木箱或托盘一起称重，单位用公斤。'],
  ['起运地与目的地', '写明提货城市或起运港，以及目的港或送货地址。'],
] as const;

export default function SeaQuoteClosingZh({ quote }: { quote: string }) {
  return (
    <section className="freight-wrap freight-section freight-close sea-rfq-brief" id="rfq-form-section">
      <div className="sea-rfq-copy">
        <h2><FreightSectionMark icon={ClipboardList} />发来这几项，就能开始核价</h2>
        <p>整柜运费和装柜方案要按实际货物核算。不同大小或重量的包装，请分开列。</p>
        <dl className="sea-rfq-checklist">
          {requiredDetails.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}
        </dl>
        <a className="freight-cta" href={quote}>提交货运需求 <ArrowUpRight size={18} aria-hidden="true" /></a>
        <small>DDNZ 协调采购与出口衔接 · 国际货运由华正邦泰执行</small>
      </div>
      <figure className="sea-rfq-figure">
        <svg viewBox="0 0 392 264" role="img" aria-labelledby="fcl-box-title fcl-box-desc">
          <title id="fcl-box-title">包装外尺寸测量示意</title>
          <desc id="fcl-box-desc">从纸箱外侧量长、宽、高。示例外尺寸为 60 厘米、40 厘米和 45 厘米。</desc>
          <defs>
            <pattern id="fcl-measure-grid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M18 0H0V18" fill="none" stroke="#44627a" strokeOpacity=".35" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="392" height="264" fill="url(#fcl-measure-grid)" />
          <g stroke="#745136" strokeWidth="1.35" strokeLinejoin="round">
            <path d="M80 89 166 44 306 72 220 121Z" fill="#f1d5a8" />
            <path d="M220 121 306 72V162L220 211Z" fill="#b98650" />
            <path d="M80 89 220 121V211L80 179Z" fill="#ddae77" />
            <path d="m119 69 144 29 18-10-143-29z" fill="#fff2d5" stroke="none" />
            <path d="m130 112 31 7v23l-31-7z" fill="#f7e8cc" stroke="none" />
            <path d="m135 121 19 4m-19 2 17 4m-17 2 13 3" fill="none" stroke="#805e45" strokeWidth="1" />
          </g>
          <g fill="none" stroke="#f9c68e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M79 193v11m141 20v13M82 200l135 31m-129-34-6 3 4 5m126 20 5 6-7 1" />
            <path d="m232 218 85-48m-81 41-4 7 8-1m69-46 8-1-3 7" />
            <path d="M58 91v90m-4-84 4-6 4 6m-8 78 4 6 4-6" />
          </g>
          <g className="sea-rfq-dimensions">
            <text x="113" y="249">长 60 cm</text>
            <text x="280" y="220">宽 40 cm</text>
            <text x="49" y="128" textAnchor="end">高 45</text>
            <text x="49" y="145" textAnchor="end">cm</text>
          </g>
        </svg>
        <figcaption>
          <strong>一条询价资料示例</strong>
          <span>五金配件 · 纸箱 24 件 · 每箱 60 × 40 × 45 cm · 每箱毛重 18 kg</span>
        </figcaption>
      </figure>
    </section>
  );
}
