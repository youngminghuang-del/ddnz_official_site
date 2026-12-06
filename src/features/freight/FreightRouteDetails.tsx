import { viFreightRoute } from '../inquiry/viQuoteCopy';
import { thaiFreightRoute } from '../inquiry/thaiQuoteCopy';
import type { FreightQuoteService } from '../../lib/freightQuoteService';

export const shipmentTypes = ['FCL', 'LCL'] as const;
export const deliveryScopes = ['terminal', 'warehouse', 'door'] as const;
export const containerSizes = ['20GP', '40GP', '40HQ', 'Other'] as const;

export type ShipmentType = (typeof shipmentTypes)[number] | '';
export type DeliveryScope = (typeof deliveryScopes)[number] | '';

const copy = {
  en: {
    heading: 'Shipment and delivery',
    intro: 'Enter the actual origin and final delivery point. You can edit any details carried over from the previous page.',
    mode: 'Transport mode',
    editMode: 'Change mode',
    shipment: 'Ocean shipment type',
    scope: 'Where should the quote end?',
    container: 'Container size',
    unknown: 'To be confirmed',
    other: 'Other container size',
    postcode: 'Delivery postcode',
    optional: '(optional)',
    postcodeHelp: 'If known, enter the postcode of the final delivery address.',
    country: 'Destination country, city or port',
    ddpDestination: 'Destination country and city',
    ddpHelp: 'DDP requested. Cargo, import arrangements and delivery are subject to review.',
    ddp: 'LCL DDP assessment',
    shipmentLabels: { FCL: 'FCL · Full container', LCL: 'LCL · Shared container' },
    scopeLabels: { terminal: 'Port or terminal pickup', warehouse: 'Warehouse delivery', door: 'Delivery to an address' },
    modes: { Sea: 'Ocean freight', Air: 'Air freight', Land: 'Land freight', Warehouse: 'Warehousing' },
    editRoute: 'Edit route and delivery',
  },
  zh: {
    heading: '运输与交付',
    intro: '填写实际起运地和最终交付地点。已带入的内容可以修改。',
    mode: '运输方式',
    editMode: '更改运输方式',
    shipment: '海运装载方式',
    scope: '报价算到哪里？',
    container: '整柜箱型',
    unknown: '待确认',
    other: '其他箱型',
    postcode: '收货邮编',
    optional: '（选填）',
    postcodeHelp: '如已知道最终收货地址的邮编，可以先填在这里。',
    country: '目的国、城市或港口',
    ddpDestination: '目的国及收货城市',
    ddpHelp: '已选择评估 DDP。货物、进口安排和派送范围须逐票确认。',
    ddp: '海运拼箱 DDP 评估',
    shipmentLabels: { FCL: 'FCL · 整柜海运', LCL: 'LCL · 拼箱海运' },
    scopeLabels: { terminal: '到港或码头自提', warehouse: '送到仓库', door: '送到指定地址' },
    modes: { Sea: '海运', Air: '空运', Land: '陆运', Warehouse: '仓储' },
    editRoute: '修改路线与交付',
  },
  pt: {
    heading: 'Transporte e entrega',
    intro: 'Indique a origem efetiva e o ponto de entrega final. Pode editar os dados preenchidos a partir da página anterior.',
    mode: 'Modo de transporte',
    editMode: 'Alterar modo de transporte',
    shipment: 'Tipo de transporte marítimo',
    scope: 'Até onde pretende cotar?',
    container: 'Tipo de contentor',
    unknown: 'A confirmar',
    other: 'Outro tipo de contentor',
    postcode: 'Código postal de entrega',
    optional: '(opcional)',
    postcodeHelp: 'Se já souber o código postal da morada de entrega, indique-o aqui.',
    country: 'País, cidade ou porto de destino',
    ddpDestination: 'País e cidade de destino',
    ddpHelp: 'Pedido de avaliação DDP. A carga, a importação e a entrega estão sujeitas a análise.',
    ddp: 'Avaliação de grupagem DDP',
    shipmentLabels: { FCL: 'FCL · Contentor completo', LCL: 'LCL · Carga em grupagem' },
    scopeLabels: { terminal: 'Levantamento no porto ou terminal', warehouse: 'Entrega em armazém', door: 'Entrega numa morada' },
    modes: { Sea: 'Transporte marítimo', Air: 'Transporte aéreo', Land: 'Transporte terrestre', Warehouse: 'Armazenagem' },
    editRoute: 'Alterar itinerário e entrega',
  },
};

export function freightRouteCopy(language: string) {
  return language === 'th' ? thaiFreightRoute : language === 'vi' ? viFreightRoute : copy[language === 'zh' || language === 'pt' ? language : 'en'];
}

type RouteDetailsProps = {
  language: string;
  mode: FreightQuoteService;
  shipment: ShipmentType;
  scope: DeliveryScope;
  container: string;
  ddp: boolean;
  onChangeMode: () => void;
  onShipmentChange: (value: ShipmentType) => void;
  onScopeChange: (value: DeliveryScope) => void;
  onContainerChange: (value: string) => void;
};

export default function FreightRouteDetails({
  language, mode, shipment, scope, container, ddp, onChangeMode, onShipmentChange,
  onScopeChange, onContainerChange,
}: RouteDetailsProps) {
  const c = freightRouteCopy(language);
  const field = 'min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700';
  const label = 'grid min-w-0 gap-1.5 text-sm font-semibold text-slate-800';
  return (
    <fieldset className="grid min-w-0 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4" data-freight-route-details>
      <legend className="px-1 text-sm font-bold text-slate-900">{c.heading}</legend>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-slate-800">
        <p><span className="font-semibold">{c.mode} · </span>{c.modes[mode]}</p>
        <button type="button" onClick={onChangeMode} className="min-h-11 font-semibold text-sky-800 underline underline-offset-4">{c.editMode}</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {mode === 'Sea' && <label className={label}>
          {c.shipment}
          <select id="quote-shipment-type" className={field} value={shipment} onChange={event => onShipmentChange(event.target.value as ShipmentType)}>
            <option value="">{c.unknown}</option>
            {shipmentTypes.map(value => <option key={value} value={value}>{c.shipmentLabels[value]}</option>)}
          </select>
        </label>}
        <label className={label}>
          {c.scope}
          <select id="quote-delivery-scope" className={field} value={scope} onChange={event => onScopeChange(event.target.value as DeliveryScope)}>
            <option value="">{c.unknown}</option>
            {deliveryScopes.map(value => <option key={value} value={value}>{c.scopeLabels[value]}</option>)}
          </select>
        </label>
        {mode === 'Sea' && shipment === 'FCL' && <label className={label}>
          {c.container}
          <select id="quote-container-size" className={field} value={container} onChange={event => onContainerChange(event.target.value)}>
            <option value="">{c.unknown}</option>
            {containerSizes.map(value => <option key={value} value={value}>{value === 'Other' ? c.other : value}</option>)}
          </select>
        </label>}
      </div>
      {ddp && <p className="text-sm leading-relaxed text-slate-700">{c.ddpHelp}</p>}
    </fieldset>
  );
}
