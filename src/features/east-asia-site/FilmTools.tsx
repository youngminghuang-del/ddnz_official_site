import { useState } from 'react';
import { BASIS, PRODUCTS, calculate, preset } from '../screen-protectors/calculator.mjs';
import { comparisonGroups } from '../screen-protectors/price-comparison.mjs';
import { quoteLinkProps } from '../../lib/quoteLinkPolicy.mjs';
import { eastAsiaSitePath } from './routes.mjs';
import type { SiteLocale } from './contentTypes';

const models = ['OG28','001','Titan HD','Titan Privacy'];
const productNames = Object.fromEntries(Object.keys(PRODUCTS).map((key,index) => [key,models[index]]));
const text = {
  ja: {
    title:'機種と数量で費用を試算', preset:'1,000枚の例', add:'明細行を追加', remove:'明細行を削除', type:'製品',
    model:'対応機種', qty:'数量（枚）', unit:'枚', byProduct:'同じ品番は混載', byModel:'機種別に箱詰め', packing:'梱包方法',
    shipping:'航空の重量計算', byShipment:'貨物全体で比較', perCarton:'外箱ごとに比較',
    invalid:'機種の重複、最小数量、合計数量をご確認ください。OG28は全機種で合計1,000枚以上です。',
    base:'2026年9月11日基準のイスタンブール倉庫向け試算。現行運賃、日本の関税や納品費用は別途確認してください。',
    basis:'最小数量と単価の間で変わる条件', cartons:'箱数', weight:'総重量', billable:'航空の課金重量', volume:'容積', goods:'商品代金',
    sea:'海上便', air:'航空便', estimate:'倉庫までの参考費用', near:'参考日数', day:'日', quote:'この明細で見積もり相談',
    rowData:'機種・数量', min:'最小数量', tiers:'卸価格（CNY／枚）', terms:'発注条件', videos:'製造工程を見る',
    stages:['ガラスの切断','出荷前検査','個装・梱包'], actual:'数量帯・梱包内容・有効な価格を発注前に確認してください。',
    groupNames:['高透明・28°覗き見防止','O-fold 覗き見防止','28°高透明覗き見防止','OG28 覗き見防止','001 覗き見防止','Titan 高透明・貼付治具','Titan 覗き見防止・貼付治具'],
    orderRules:['同シリーズの高透明と28°の混合可。他シリーズは別条件。','O-fold専用数量帯。','BG-P28・P28-OFと別条件。','機種ごとに100枚、商品合計1,000枚から。','機種ごとに500枚から。個装。','機種ごとに500枚から。貼付治具付き。','機種ごとに500枚から。貼付治具付き。'],
  },
  ko: {
    title:'기종과 수량으로 비용 계산', preset:'1,000장 예시', add:'품목 추가', remove:'품목 삭제', type:'제품',
    model:'휴대폰 기종', qty:'수량(장)', unit:'장', byProduct:'제품별 합포장', byModel:'기종별 분리 포장', packing:'포장 방식',
    shipping:'항공 중량 계산', byShipment:'화물 전체 기준', perCarton:'박스별 비교',
    invalid:'기종 중복, 최소 수량과 전체 수량을 확인하세요. OG28은 모든 기종 합계 1,000장부터 가능합니다.',
    base:'2026년 9월 11일 기준 이스탄불 창고 도착 참고치입니다. 현재 운임, 한국 관세 및 창고 배송 비용은 별도 문의해 주세요.',
    basis:'최소 주문 수량과 단가 구분', cartons:'박스 수', weight:'포장 총중량', billable:'항공 청구중량', volume:'부피', goods:'상품 금액',
    sea:'해상', air:'항공', estimate:'창고 도착 참고 금액', near:'참고 기간', day:'일', quote:'이 내역으로 견적 문의',
    rowData:'기종·수량', min:'최소수량', tiers:'도매 가격(CNY/장)', terms:'발주 조건', videos:'공정 영상 보기',
    stages:['유리 절단','출고 검품','개별 포장'], actual:'발주 전에 수량별 단가, 포장 구성과 현재 적용가를 확인해 주세요.',
    groupNames:['고투명·28° 사생활 보호','O-fold 사생활 보호','28° 고투명 사생활 보호','OG28 사생활 보호','001 사생활 보호','Titan 고투명·부착 도구','Titan 사생활 보호·부착 도구'],
    orderRules:['같은 제품군의 고투명과 28°는 합산 가능. 다른 제품군은 별도.','O-fold 전용 수량 구간.','BG-P28·P28-OF와 별도 조건.','기종별 100장, 제품 합계 1,000장부터.','기종별 500장부터. 개별 소매 포장.','기종별 500장부터. 부착 도구 포함.','기종별 500장부터. 부착 도구 포함.'],
  },
} as const;
type CartonRow = {product:string;model:string;qty:string|number};

function Calculator({locale}:{locale:SiteLocale}) {
  const c = text[locale];
  const [rows,setRows] = useState<CartonRow[]>([]);
  const [packing,setPacking] = useState('product');
  const [charging,setCharging] = useState('shipment');
  const result = calculate(rows,packing,charging);
  const fmt = (n:number) => new Intl.NumberFormat(locale,{maximumFractionDigits:3}).format(n);
  const money = (n:number) => new Intl.NumberFormat(locale,{style:'currency',currency:'CNY',currencyDisplay:'code'}).format(n);
  const update = (index:number, key:keyof CartonRow, value:string) => setRows(rows.map((row,i)=>i===index?{...row,[key]:value}:row));
  const path = eastAsiaSitePath(locale,'/screen-protectors/calculator/');
  const quote = result.valid ? quoteLinkProps(eastAsiaSitePath(locale,'/get-a-quote/')+'?'+new URLSearchParams({
    source:'screen_protector_planner', leadGoal:'Product Sourcing', entryPage:path, industry:'Mobile Accessories',
    productScope:result.rows.map(({product,model,qty}:CartonRow) => [productNames[product],model,fmt(Number(qty))+' '+c.unit].filter(Boolean).join(' · ')).join('\n'),
    notes:[c.base, c.cartons+' '+fmt(result.cartons), c.weight+' '+fmt(result.actualKg)+' kg',c.volume+' '+fmt(result.cbm)+' m³'].join('\n'),
  })) : null;
  return <section className="gulf-section east-site-films" data-east-film-tool>
    <h2>{c.title}</h2><p>{c.base}</p>
    <div className="east-site-form">
      <div className="east-film-actions">
        <button type="button" onClick={()=>setRows(preset(1000))}>{c.preset}</button>
        <button type="button" disabled={rows.length>=BASIS.maxRows} onClick={()=>setRows([...rows,{product:'001',model:'',qty:500}])}>{c.add}</button>
      </div>
      {rows.map((row,index)=><fieldset key={index}>
        <legend>{c.rowData} {index+1}</legend>
        <label>{c.type}<select value={row.product} onChange={e=>update(index,'product',e.target.value)}>{Object.entries(productNames).map(([key,name])=><option key={key} value={key}>{name}</option>)}</select></label>
        <label>{c.model}<input value={row.model} maxLength={80} onChange={e=>update(index,'model',e.target.value)}/></label>
        <label>{c.qty}<input type="number" min={PRODUCTS[row.product].minQty} max={BASIS.maxQty} value={row.qty} onChange={e=>update(index,'qty',e.target.value)}/></label>
        <button type="button" onClick={()=>setRows(rows.filter((_,i)=>i!==index))}>{c.remove}</button>
      </fieldset>)}
      <fieldset>
        <label>{c.packing}<select value={packing} onChange={e=>setPacking(e.target.value)}><option value="product">{c.byProduct}</option><option value="model">{c.byModel}</option></select></label>
        <label>{c.shipping}<select value={charging} onChange={e=>setCharging(e.target.value)}><option value="shipment">{c.byShipment}</option><option value="carton">{c.perCarton}</option></select></label>
      </fieldset>
      {rows.length>0 && !result.valid && <p role="alert">{c.invalid}</p>}
    </div>
    {result.valid && <section className="east-film-result" aria-live="polite">
      <h3>{c.estimate}</h3>
      <dl>
        <div><dt>{c.goods}</dt><dd>{money(result.goods)}</dd></div>
        <div><dt>{c.cartons} · {c.weight} · {c.volume}</dt><dd>{fmt(result.cartons)} · {fmt(result.actualKg)} kg · {fmt(result.cbm)} m³</dd></div>
        <div><dt>{c.billable}</dt><dd>{fmt(result.chargeKg)} kg</dd></div>
        {(['sea','air'] as const).map(mode=><div key={mode}><dt>{c[mode]} · {c.near} {result[mode].days}{c.day}</dt><dd>{money(result[mode].total)} · {money(result[mode].unit)} / {c.unit}</dd></div>)}
      </dl>
      {quote && <a className="gulf-cta" {...quote}>{c.quote}</a>}
    </section>}
  </section>;
}
const stages = ['cutting','inspection','packing'];
export default function FilmTools({base,locale}:{base:string;locale:SiteLocale}) {
  const c = text[locale];
  if (base === '/screen-protectors/calculator/') return <Calculator locale={locale}/>;
  if (base === '/screen-protectors/compare/') return <section className="gulf-section east-site-films">
    <h2>{c.tiers}</h2>
    <div className="east-site-details">{comparisonGroups().map((row,i)=><article key={row.anchor}>
      <h3>{c.groupNames[i]}</h3>
      <p lang="en">{row.code}</p>
      <ul>{row.prices.split('<br>').map(price=><li key={price}>{price.replace(/pieces|per piece/g,c.unit)}</li>)}</ul>
      <p>{c.orderRules[i]}</p>
    </article>)}</div><p>{c.actual}</p>
  </section>;
  if (base === '/screen-protectors/videos/') return <section className="gulf-section east-site-films">
    <h2>{c.videos}</h2>
    <div className="east-site-details">{stages.map((stage,i)=><figure key={stage}>
      <video controls playsInline preload="none" aria-label={c.stages[i]} poster={'/screen-protector-media/media/factory-'+stage+'-poster.jpg'}
        src={'/screen-protector-media/media/factory-'+stage+'-12s.mp4'}/>
      <figcaption>{c.stages[i]}</figcaption>
    </figure>)}</div>
  </section>;
  return null;
}
