import { ChevronDown, Container } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';

const carrier = 'https://www.hapag-lloyd.com/en/services-information/cargo-fleet/container';

const dryContainers = [
  {
    title: '20GP｜20 尺普柜', dimensions: '5.900 × 2.352 × 2.395 m', capacity: '33.2 m³',
    tare: '2,350 kg', payload: '28,130 kg', source: '20-standard',
    use: '体积较小、重量较集中的货，例如五金和紧凑型机械部件。先核对件重及地板承重。',
  },
  {
    title: '40GP｜40 尺普柜', dimensions: '12.032 × 2.352 × 2.395 m', capacity: '67.7 m³',
    tare: '3,750 kg', payload: '28,750 kg', source: '40-standard',
    use: '较大批量的纸箱、托盘或木箱。先核对堆码层数、门洞和加固余量。',
  },
  {
    title: '40HQ｜40 尺高柜', dimensions: '12.032 × 2.350 × 2.700 m', capacity: '76.3 m³',
    tare: '3,900 kg', payload: '28,600 kg', source: '40-standard-high-cube',
    use: '轻泡货或较高的木箱，例如家具。优先核对柜门净高和堆码高度。',
  },
] as const;

const specialContainers = [
  {
    title: '40 尺高冷藏柜（冷冻柜）', dimensions: '11.599 × 2.290 × 2.425 m', capacity: '67.7 m³',
    tare: '4,420 kg', payload: '29,580 kg', source: '40-reefer-high-cube',
    use: '冷冻食品和其他温控货。订舱前确认货温、设定温度和通风要求。',
  },
  {
    title: '20OT｜20 尺开顶柜', dimensions: '5.895 × 2.350 × 2.340 m', capacity: '32.5 m³',
    tare: '2,450 kg', payload: '30,050 kg', source: '20-open-top',
    use: '需从顶部吊装的设备或高件。该示例的顶口为 5.338 × 2.230 m（长 × 宽）。',
  },
  {
    title: '40 尺高框架柜', dimensions: '11.652 × 2.245 × 2.265 m', capacity: '开放式货台',
    tare: '5,900 kg', payload: '49,100 kg', source: '40-flatrack-high-cube',
    use: '适合评估超宽设备、重型机械。尺寸为框架参考，最终核对超限、重心、绑扎点和全程限重。',
  },
] as const;

type ContainerExample = (typeof dryContainers | typeof specialContainers)[number];

function ContainerSpecs({ example }: { example: ContainerExample }) {
  return (
    <ul className="my-4 grid list-none gap-2 border-y border-slate-200 px-0 py-3 text-sm leading-snug text-slate-700">
      <li><strong className="block text-slate-900">长 × 宽 × 高</strong><bdi className="tabular-nums">{example.dimensions}</bdi></li>
      <li className="flex flex-wrap justify-between gap-x-3"><span>容积</span><bdi className="tabular-nums">{example.capacity}</bdi></li>
      <li className="flex flex-wrap justify-between gap-x-3"><span>空柜自重</span><bdi className="tabular-nums">{example.tare}</bdi></li>
      <li className="flex flex-wrap justify-between gap-x-3"><span>示例最大载货重量</span><bdi className="tabular-nums">{example.payload}</bdi></li>
    </ul>
  );
}

function ContainerCards({ examples, dry = false }: { examples: readonly ContainerExample[]; dry?: boolean }) {
  return (
    <dl className="freight-container-specs">
      {examples.map(example => (
        <div key={example.source}>
          <dt>
            {dry && <span className="freight-container-drawing" aria-hidden="true"><i /></span>}
            {example.title}
          </dt>
          <dd>
            {example.use}
            <ContainerSpecs example={example} />
            <a className="inline-flex min-h-11 items-center text-sm underline underline-offset-4" href={`${carrier}/${example.source}.html`}
              aria-label={`查阅船公司示例规格 · ${example.title}`}>船公司规格 ↗</a>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function SeaContainerGuideZh() {
  return (
    <section className="freight-intent-context" id="fcl-container-guide" aria-labelledby="fcl-container-guide-title">
      <h3 id="fcl-container-guide-title"><FreightSectionMark icon={Container} />海运集装箱怎么选</h3>
      <p>普通货先比较 20GP、40GP 和 40HQ。需要温控、顶部吊装或装超限件时，再看特种柜。</p>
      <ContainerCards examples={dryContainers} dry />
      <details className="group mt-5 rounded-xl border border-slate-200 bg-white px-4 sm:px-5">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2">
          冷藏柜、开顶柜与框架柜
          <ChevronDown className="shrink-0 transition-transform group-open:rotate-180" size={19} aria-hidden="true" />
        </summary>
        <ContainerCards examples={specialContainers} />
      </details>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        规格取自赫伯罗特箱队示例。封闭柜按柜内尺寸与标称容积列示。框架柜按端架间最小长度、最小宽度及框架内高列示。
        订舱请按实际箱况、箱铭牌、门洞或吊装口及全程限重核对。
      </p>
    </section>
  );
}
