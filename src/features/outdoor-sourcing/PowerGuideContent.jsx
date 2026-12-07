import { journeyCopy, purchaseJourneyLocales } from '../product-purchase/journey-copy.mjs';
import FridgePowerIllustration from './FridgePowerIllustration.jsx';
import React, {useEffect,useState,useRef} from 'react';
import {ArrowDown,ArrowUpRight,ArrowRight,BatteryFull,Plug,Sun,Usb,Cable,Check,Info,Tent,Laptop,Store} from 'lucide-react';
import {outdoorProductPath} from './navigation.mjs';
import {copy,L,sources} from './catalog.mjs';
import {guideUI} from './guide-copy.mjs';
import {ThaiBreadcrumbs} from '../thai-preview/pageIdentity';
import {thaiRoutes} from '../thai-preview/routes.mjs';
import PowerSceneHero, {powerExampleTitle} from './PowerSceneHero.jsx';
import PowerGuideStart from './PowerGuideStart.jsx';
import PowerDeviceCards, {PowerSourceVisual} from './PowerDeviceLab.jsx';
import PowerModelMatches from './PowerModelMatches.jsx';
import {emptyPowerDraft,readPowerDraft,savePowerDraft} from './power-draft.mjs';
import {launchCopy} from './power-launch-copy.mjs';
import {sceneCopy} from './power-scenes.mjs';
import {powerModels,powerModel,devices,presets,loadPreset,loadFridgePlan,fridgePowerGuideId,analysePlan,capacityPercent,chargeFloor,guideHandoff} from './power-guide.mjs';
import {outdoorPath} from '../../lib/productLocalization.mjs';
const sections=['appliance-plan','power-numbers','energy-flow','charging-guide','buying-checks'];
const navOrder=[2,0,1,3,4];
const uniqueModels=powerModels.filter(p=>p.id!=='sanhe-bg');
const ports={
 'sanhe-st':['AC × 1 · 220 V','DC5521 × 6 · 12 V','USB-A × 2 + USB-C × 2 · 5 V / 2 A'],
 'sanhe-bg':['AC × 1 · 220 V','DC5521 × 6 · 12 V','USB-A × 2 + USB-C × 2 · 5 V / 2 A'],
 'tieding-51':['AC × 1','DC × 3 · 12 V','USB × 2 + Type-C × 2'],
 'ecoflow-classic':['AC × 3 · 220 V',null,'USB-A · 12 W / USB-C · 30 W + 100 W'],
 'ecoflow-max':['AC × 4 · 220 V','12.6 V · 10 A / 126 W','USB-A · 18 W / USB-C · 100 W + 30 W × 2'],
 'eboom-lxyt24':['AC × 3 · 220 V',null,'USB × 4 / Type-C × 2'],
};
function freshGuideDraft(wholesalePilot, fridgeMode = false) {
 const draft = emptyPowerDraft();
 if (wholesalePilot) {
  draft.scenario = '';
  draft.plan = fridgeMode ? loadFridgePlan() : {
   hours: '',
   rows: draft.plan.rows.map(row => ({...row, on: false})),
  };
 }
 return draft;
}
export default function PowerGuideContent({locale='en',onAction=(_action,_details={})=>{}}){
 locale=locale==='zh-cn'?'zh':locale;
 const zh=locale==='zh', wholesalePilot=purchaseJourneyLocales.includes(locale);
 const j=journeyCopy(locale, 'power');
 const t=k=>j(k==='stored'?'ratedCapacity':k==='output'?'ratedOutput':`guide_${k}`,copy(guideUI[k],locale),copy(guideUI[k],'zh')),c=v=>copy(v,locale),tr=(en,es,ar)=>c(L(en,es,ar));
 const [initial]=useState(()=>freshGuideDraft(wholesalePilot));
 const [modelId,setModelId]=useState(initial.modelId),[port,setPort]=useState(initial.port),[scenario,setScenario]=useState(initial.scenario),[sceneId,setSceneId]=useState(initial.sceneId),[plan,setPlan]=useState(initial.plan),[eff,setEff]=useState(initial.eff),[panel,setPanel]=useState(initial.panel),[yieldPct,setYield]=useState(initial.yieldPct);
 const [ready,setReady]=useState(false),[saveStatus,setSaveStatus]=useState('saved');
 const actionRef=useRef(onAction);actionRef.current=onAction;
 const focusFridge=useRef(false);
 useEffect(()=>{if(focusFridge.current){focusFridge.current=false;document.getElementById('power-watts-fridge')?.focus();}},[plan]);
 const applyDraft=d=>{setModelId(d.modelId);setSceneId(d.sceneId);setScenario(d.scenario);setPlan(d.plan);setEff(d.eff);setPort(d.port);setPanel(d.panel);setYield(d.yieldPct);};
 useEffect(()=>{let saved=null;try{saved=readPowerDraft(window.sessionStorage);}catch{}const d=saved||freshGuideDraft(wholesalePilot,window.location.hash==='#'+fridgePowerGuideId);const id=new URLSearchParams(window.location.search).get('model');if(powerModels.some(m=>m.id===id)){d.modelId=id;const clean=new URL(window.location.href);clean.searchParams.delete('model');window.history.replaceState(window.history.state,'',clean.pathname+clean.search+clean.hash);}applyDraft(d);setSaveStatus(saved?'restored':'saved');setReady(true);},[]);
 const draft={version:1,modelId,sceneId,scenario,plan,eff,port,panel,yieldPct};
 useEffect(()=>{if(!ready)return;let saved=false;try{saved=savePowerDraft(window.sessionStorage,draft);}catch{}if(!saved)setSaveStatus('unavailable');},[ready,modelId,sceneId,scenario,plan,eff,port,panel,yieldPct]);
 useEffect(()=>{if(!ready||typeof IntersectionObserver==='undefined')return;const target=document.getElementById('power-plan-result');const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){actionRef.current('result_view');observer.disconnect();}},{threshold:.15});if(target)observer.observe(target);return()=>observer.disconnect();},[ready]);
 const chooseModel=(id,action='model_select')=>{setModelId(id);onAction(action,{modelId:id});};
 const resetDraft=()=>{applyDraft(freshGuideDraft(wholesalePilot,window.location.hash==='#'+fridgePowerGuideId));setSaveStatus('resetDone');onAction('draft_reset');};
 const enterBrief=()=>onAction('brief_open',{modelId});
 const m=powerModel(modelId),result=analysePlan(m,plan.rows,plan.hours,eff),f=(n,d=1)=>Number(n).toLocaleString(locale,{maximumFractionDigits:d}),catalogue=outdoorProductPath(outdoorPath,locale),handoff=guideHandoff(m,result,locale,catalogue,draft),floor=m.pvMax?chargeFloor(m,panel,yieldPct):null;
 const fridgeRow=plan.rows.find(row=>row.id==='fridge');
 const fridgeOnly=wholesalePilot&&fridgeRow?.on&&plan.rows.every(row=>row.id==='fridge'||!row.on);
 const runtimeField=<label className="ods-field"><span>{fridgeOnly ? j('compressorHours','Actual compressor run time','压缩机实际运行时长') : t('duration')}</span><input id="power-target-hours" inputMode="decimal" value={plan.hours} onChange={e=>{setPlan(p=>({...p,hours:e.target.value}));setScenario('');}}/><small>0–168 h</small></label>;
 const wholesalePage=outdoorProductPath('/sourcing/portable-power-stations-from-china',locale);
 const wholesaleHref=wholesalePage+'#bulk-quote-from-guide';
 const openWholesale=()=>{try{savePowerDraft(window.sessionStorage,draft);}catch{}enterBrief();};
 const editRow=(id,key,value)=>{setPlan(p=>({...p,rows:p.rows.map(r=>r.id===id?{...r,[key]:value}:r)}));setScenario('');if(key==='on')onAction('device_toggle',{deviceId:id});};
 const choosePreset=id=>{setSceneId(id);setScenario(id);setPlan(loadPreset(id));onAction('scene_select',{sceneId:id});};
 const meter=(ratio,kind)=><div className={'opg-meter '+(ratio>1?'is-over':'')} role="img" aria-label={`${kind}: ${f(ratio*100)}%`}><span style={{width:`${Math.min(100,ratio*100)}%`}}/></div>;
 const startFridgePlan=()=>{
  onAction('device_toggle',{deviceId:'fridge'});
  if(fridgeOnly){document.getElementById('power-watts-fridge')?.focus();return;}
  focusFridge.current=true;
  setScenario('');
  setPlan(loadFridgePlan());
 };
 const openFridgeEntry=()=>{
  if(plan.rows.some(row=>row.on))return;
  setScenario('');
  setPlan(loadFridgePlan());
 };
 const selectedPort=ports[m.id][['ac','dc','usb'].indexOf(port)];
 return <main id="main-content" className="ods opg" lang={locale} dir={locale==='ar'?'rtl':'ltr'}><div className="ods-wrap">
  {locale==='th' ? <ThaiBreadcrumbs route={thaiRoutes.powerGuide} className="ods-breadcrumb"/> : <nav className="ods-breadcrumb" aria-label={zh?'当前位置':tr('Breadcrumb','Ruta de navegación','مسار التصفح')}><a href={catalogue}>{zh?'户外产品':tr('Outdoor products','Productos outdoor','المنتجات الخارجية')}</a><span>/</span><span>{zh?'便携电源选型':tr('Power guide','Guía de energía','دليل الطاقة')}</span></nav>}
  {wholesalePilot ? <PowerGuideStart locale={locale} fridgeId={fridgePowerGuideId} quoteHref={`${wholesalePage}#bulk-quote`} onFridge={openFridgeEntry} showingResult={result.status==='complete'}/> : <PowerSceneHero locale={locale} sceneId={sceneId} model={m} rows={plan.rows} onScenario={choosePreset} onModel={chooseModel} onAction={onAction} onEditRow={editRow} catalogue={catalogue}/>}
  {!wholesalePilot && <div className="ods-actions">
    <a className="ods-text-link" href={wholesalePage}>{{vi:'Xem trạm điện và cấu hình bán sỉ',th:'ดูพาวเวอร์สเตชันและสเปกสำหรับสั่งขายส่ง',fr:'Voir les stations portables et les configurations de gros',es:'Ver estaciones portátiles y configuraciones al por mayor',pt:'Ver estações portáteis e configurações por atacado',tr:'Taşınabilir güç ürünlerini ve toptan yapılandırmaları inceleyin',ru:'Посмотреть портативные станции и оптовые комплектации',ar:'استعرض محطات الطاقة المحمولة وتجهيزات الجملة'}[locale]} <ArrowUpRight size={18}/></a></div>}
  <nav className="ods-section-nav" aria-label={t('eyebrow')}>{sections.map((id,i)=><a key={id} href={'#'+id}><small>0{i+1}</small> {c(guideUI.nav[navOrder[i]])}</a>)}</nav>
  <div className="opg-mobile-shortcuts"><a href="#appliance-plan">{c(launchCopy.appliances)}</a><a href="#power-plan-result">{c(launchCopy.result)} <ArrowDown size={15}/></a></div>
  {locale === 'en' && (
    <section id="runtime-estimate-example" className="ods-section">
      <h2>Wh, W and estimated runtime</h2>
      <p>Watt-hours (Wh) measure stored energy. Watts (W) measure how much power your appliances draw at a given moment.</p>
      <div className="my-4 grid gap-3 sm:grid-cols-3" aria-label="Example runtime calculation">
        <div className="rounded-xl border border-slate-200 p-4"><strong>500 Wh rated</strong><p>Example battery capacity</p></div>
        <div className="rounded-xl border border-slate-200 p-4"><strong>400 Wh usable</strong><p>Assume 80% usable through the chosen output</p></div>
        <div className="rounded-xl border border-slate-200 p-4"><strong>About 4 hours</strong><p>400 Wh ÷ 100 W of steady load</p></div>
      </div>
      <p>Check continuous output and startup surge separately. Actual runtime varies with output losses, idle draw, temperature and the load’s duty cycle.</p>
      <a className="ods-text-link" href="#appliance-plan">{tr('Estimate runtime for your appliances','Estime la autonomía de sus aparatos','قدّر مدة تشغيل أجهزتك')} ↓</a>
    </section>
  )}
  <section id="appliance-plan" className="ods-section"><header className="ods-section-header"><div><p className="ods-eyebrow">01 / Wh ÷ W = h</p><h2>{wholesalePilot?j('loadTitle','Estimate your appliance load','设备负载估算'):c(sceneCopy.lab)}</h2><p>{wholesalePilot?j('loadIntro','Select the appliances that run together and enter their watts, quantities and run time.','勾选要同时运行的设备，填写单台功率、数量和预计使用时长。'):c(sceneCopy.labIntro)}</p></div></header>
   {wholesalePilot && <section id={fridgePowerGuideId} tabIndex={-1} className="fridge-estimate-entry mb-4 scroll-mt-28 rounded-xl border border-slate-200 bg-white p-4" aria-labelledby="fridge-power-heading">
    <div className="fridge-estimate-instructions">
      <div>
        <h3 id="fridge-power-heading" className="text-lg font-bold">{j('fridgeTitle','Size a power station for a refrigerator','按冰箱负载选择便携电源')}</h3>
        <p className="mt-2">{j('fridgeIntro','Use measured running watts and actual compressor run time.','填写压缩机运行时的实测功率和实际运转时长。')}</p>
      </div>
      <button className="ods-button fridge-estimate-start" type="button" onClick={startFridgePlan}>
        {fridgeOnly || !plan.rows.some(row=>row.on) ? (j('startFridge','Start a fridge-only estimate','开始冰箱单设备估算')) : (j('switchFridge','Switch to a fridge-only estimate','切换为冰箱单设备估算'))} <ArrowDown size={16} aria-hidden="true"/>
      </button>
    </div>
    {fridgeOnly && <div className="fridge-estimate-fields">
      <label className="ods-field">
        <span>{j('fridgeWatts','Fridge running power (W)','冰箱运行功率（W）')}</span>
        <input id="power-watts-fridge" inputMode="decimal" value={fridgeRow.watts} onChange={e=>editRow('fridge','watts',e.target.value)}/>
      </label>
      {runtimeField}
      <label className="ods-field">
        <span>{j('fridgeCount','Number of fridges','冰箱数量')}</span>
        <input id="power-count-fridge" inputMode="numeric" value={fridgeRow.count} onChange={e=>editRow('fridge','count',e.target.value)}/>
      </label>
      <label className="fridge-estimate-toggle">
        <input id="power-device-fridge" type="checkbox" checked={fridgeRow.on} onChange={e=>editRow('fridge','on',e.target.checked)}/>
        <span>{j('includeFridge','Include fridge load','计入冰箱负载')}</span>
      </label>
    </div>}
    <FridgePowerIllustration locale={locale} />
   </section>}
   <div className="opg-draft-tools"><p role="status">{ready?c(launchCopy[saveStatus]):''}</p><button type="button" onClick={resetDraft}>{c(launchCopy.reset)}</button></div>
   {wholesalePilot ? <details className="opg-example-disclosure">
    <summary>{j('showExamples','Explore example setups','查看供电场景示例')}</summary>
    <PowerSceneHero locale={locale} sceneId={sceneId} onScenario={setSceneId} onApplyExample={choosePreset} appliedExample={scenario} onAction={onAction}/>
   </details> : <><div className="opg-presets">{presets.map((p,i)=>{const Icon=[Tent,Laptop,Store][i];return <button type="button" key={p.id} aria-pressed={scenario===p.id} onClick={()=>choosePreset(p.id)}><Icon/><span>{c(p.name)}</span><small>{p.hours} h</small></button>;})}</div>{scenario?<p className="ods-note">{c(presets.find(p=>p.id===scenario).note)}</p>:<p className="ods-note">{c(sceneCopy.custom)}</p>}</>}
   <p className="ods-note opg-lab-assumptions">{t('applianceNote')}</p>
   <div className="opg-planner opg-device-planner"><div className="opg-lab-main" id={wholesalePilot?'power-device-list':undefined} tabIndex={wholesalePilot?-1:undefined}>
   {wholesalePilot && <div className="opg-device-list-heading"><h3>{j('applianceList','Appliance list','设备清单')}</h3>{scenario && <p>{j('appliedExample','Applied example','已载入示例')} · {powerExampleTitle(scenario,locale)}</p>}</div>}
   <div className={'opg-lab-status'+(result.status==='complete'?(result.overload?' is-over':result.shortfall?' is-short':''):'')}><span>{t('runtime')}<strong>{result.status==='complete'&&!result.overload?f(result.hours)+' '+t('hours'):result.status==='complete'?t('overload'):'—'}</strong>{result.status==='complete'?<small>{t('duration')}: {f(result.targetHours)} h</small>:null}</span><bdi>{result.status==='complete'?f(result.watts)+' / '+f(m.watts)+' W':'—'}</bdi></div><PowerDeviceCards rows={fridgeOnly?plan.rows.filter(row=>row.id!=='fridge'):plan.rows} locale={locale} onEdit={editRow}/>
<div className="opg-plan-controls">{!fridgeOnly&&runtimeField}<label className="ods-field"><span>{t('efficiency')}</span><input id="power-usable-percent" inputMode="decimal" value={eff} onChange={e=>setEff(e.target.value)}/><small>50–95%</small></label></div></div>
   <aside id="power-plan-result" className={'opg-plan-result opg-lab-result'+(result.status==='complete'&&result.overload?' is-over':'')} aria-live="polite"><p className="ods-eyebrow">{t('result')}</p><label className="ods-field opg-result-model"><span>{t('choose')}</span><select id="power-plan-model" value={modelId} onChange={e=>chooseModel(e.target.value)}>{powerModels.map(p=><option key={p.id} value={p.id}>{p.model}</option>)}</select></label><PowerSourceVisual model={m} rows={plan.rows} result={result} locale={locale}/>{result.status==='complete'?<><div className="opg-runtime-number"><span>{t('runtime')}</span><strong>{result.overload?'—':f(result.hours)} <small>{result.overload?'':t('hours')}</small></strong></div><div className="opg-result-metric"><span>{t('load')}</span><bdi>{f(result.watts)} / {f(m.watts)} W</bdi>{meter(result.powerRatio,t('load'))}<p className={result.overload?'opg-bad':'opg-ok'}>{result.overload?t('overload'):t('within')}</p></div><div className="opg-result-metric"><span>{t('energy')}</span><bdi>{f(result.energy)} / {f(result.usable)} Wh</bdi>{meter(result.energyRatio,t('energy'))}<p className={result.shortfall?'opg-bad':'opg-ok'}>{result.shortfall?t('shortfall'):t('enough')}</p></div><a className="opg-compare-link" href="#power-model-matches">{c(launchCopy.comparisonLink)} <ArrowDown size={15}/></a><small>{t('usable')}: <bdi>{f(result.usable)} Wh</bdi></small>{result.starting?<p className="opg-result-note">{t('startCheck')}</p>:null}<a className="ods-button" href={wholesalePilot?wholesaleHref:handoff} onClick={wholesalePilot?openWholesale:enterBrief}>{wholesalePilot?(j('quoteLoad','Use this load plan for a wholesale quote','带入负载方案，获取批量报价')):t('send')}<ArrowUpRight size={18}/></a></>:<p className="opg-result-note">{t('incomplete')}</p>}</aside></div><p className="ods-note">{t('formula')}</p><PowerModelMatches rows={plan.rows} hours={plan.hours} eff={eff} modelId={modelId} onChoose={id=>chooseModel(id,'compare_select')} locale={locale}/>
  </section>
  <section id="power-numbers" className="ods-section"><header className="ods-section-header"><div><p className="ods-eyebrow">02 / {m.model}</p><h2>{t('numbers')}</h2></div></header>
   <div className="opg-number-grid"><article><BatteryFull/><p>{t('stored')}</p><strong><bdi>{f(m.wh)} <small>Wh</small></bdi></strong><span className="opg-equivalent"><bdi>{f(m.wh/1000,4)} kWh</bdi></span><p>{t('storedNote')}</p></article><article><Plug/><p>{t('output')}</p><strong><bdi>{f(m.watts,0)} <small>W</small></bdi></strong><span className="opg-equivalent">{tr('Continuous rating','Potencia continua','قدرة مستمرة')}</span><p>{t('outputNote')}</p></article><article><BatteryFull/><p>{t('fullCharge')}</p><strong>{m.acHours?<bdi>~{f(m.acHours)} <small>h</small></bdi>:<span className="opg-unknown">{t('unknown')}</span>}</strong><span className="opg-equivalent">{tr('According to source','Según la fuente','وفق المصدر')}</span><p>{t('chargeNote')}</p></article></div>
   <div className="opg-capacity"><div><h3>{t('capacity')}</h3><p>{t('capacityNote')}</p></div><div className="opg-bars">{[{label:t('phone'),wh:18.5,id:'phone'},{label:t('powerbank'),wh:37,id:'pack'},...uniqueModels.map(p=>({label:p.model,wh:p.wh,id:p.id}))].map(p=><div className={'opg-bar-row'+((p.id===m.id||m.id==='sanhe-bg'&&p.id==='sanhe-st')?' is-selected':'')} key={p.id}><span>{p.label}</span><div className="opg-bar-track"><i style={{width:capacityPercent(p.wh)+'%'}}/></div><bdi>{f(p.wh)} Wh</bdi></div>)}</div></div><p className="ods-note opg-inset"><Info size={18}/>{t('voltageNote')}</p>
  </section>
  <section id="energy-flow" className="ods-section"><header className="ods-section-header"><div><p className="ods-eyebrow">03 / AC · DC · USB</p><h2>{t('flow')}</h2><p>{t('flowNote')}</p></div></header>
   <div className="opg-flow"><div className="opg-inputs"><div><Plug/><span>{t('mains')}</span></div><div><Sun/><span>{t('sun')}</span></div></div><ArrowRight className="opg-flow-arrow" aria-hidden="true"/><div className="opg-battery"><BatteryFull size={42}/><strong dir="ltr">{f(m.wh)} Wh</strong><span>{t('battery')}</span></div><ArrowRight className="opg-flow-arrow" aria-hidden="true"/><div className="opg-outputs" role="group" aria-label={tr('Select an output','Seleccione salida','اختر المخرج')}>{[['ac',Plug],['dc',Cable],['usb',Usb]].map(([key,Icon])=><button key={key} type="button" aria-pressed={port===key} onClick={()=>setPort(key)}><Icon size={24}/><span>{t(key)}</span><ArrowRight size={16}/></button>)}</div></div>
   <div className="opg-port-detail" aria-live="polite"><div className="opg-port-symbol">{port==='ac'?<Plug size={36}/>:port==='dc'?<Cable size={36}/>:<Usb size={36}/>}<span>{port.toUpperCase()}</span></div><div><p className="ods-eyebrow">{m.model}</p><h3 dir={selectedPort?'ltr':undefined}>{selectedPort||(m.id==='eboom-lxyt24'?tr('Confirm the DC configuration','Confirme la configuración CC','أكد تكوين DC'):tr('No dedicated DC output specified for this model','Sin salida CC dedicada especificada para este modelo','لا يوجد خرج DC مخصص محدد لهذا الطراز'))}</h3><p>{t(port+'Tip')}</p>{port==='usb'&&m.id.startsWith('sanhe')?<p className="opg-port-callout">{tr('Listed USB-C: 5V × 2A = 10W per port. Do not assume laptop PD charging from the connector alone.','USB-C indicado: 5V × 2A = 10W por puerto. No asuma carga PD de portátil solo por el conector.','USB-C المعلن: 5V × 2A = 10W لكل منفذ. لا تفترض دعم شحن الحاسوب PD اعتماداً على شكل الموصل.')}</p>:null}{port==='dc'&&m.id==='eboom-lxyt24'?<p>{tr('The family table lists a 24V / 100A output without a clear model-specific connector. Request its pinout and protection limits before using it.','La tabla de familia indica salida 24V / 100A sin conector definido por modelo. Pedir conexión y límites de protección antes de usar.','يذكر جدول المجموعة خرج 24V / 100A دون موصل محدد للطراز. اطلب توصيلاته وحدود الحماية قبل استخدامه.')}</p>:null}</div></div>
   <details className="opg-source-details"><summary>{t('source')} · {m.model}</summary><p>{c(m.shared)}</p>{sources[m.source]?.startsWith?.('/')?<a href={sources[m.source]} target="_blank" rel="noopener noreferrer">{t('source')} ↗</a>:<a href={catalogue+'#product-'+m.id}>{tr('View product details','Ver detalles del producto','عرض تفاصيل المنتج')} ↗</a>}</details>
  </section>
  <section id="charging-guide" className="ods-section"><header className="ods-section-header"><div><p className="ods-eyebrow">04 / {tr('THE RETURN JOURNEY','EL CAMINO DE VUELTA','رحلة الشحن')}</p><h2>{t('charging')}</h2><p>{t('chargingIntro')}</p></div></header>
   <div className="opg-charging"><div><p className="ods-eyebrow">{m.model}</p><h3>{t('source')}</h3><p>{c(m.charging)}</p><div className="opg-charge-limit"><Sun/><span>{tr('Listed PV input ceiling','Límite de entrada FV indicado','الحد الأعلى لدخل PV المذكور')}<strong>{m.pvMax?<bdi>{f(m.pvMax)} W</bdi>:t('unknown')}</strong></span></div></div><div className="opg-solar-lab">{m.pvMax?<>{m.id==='ecoflow-max'?<p className="ods-note">{tr('The 1,000W total requires both inputs, each limited to 500W. Match each panel string to its input voltage and current limits.','El total de 1.000W requiere ambas entradas, cada una limitada a 500W. Ajuste tensión y corriente de cada grupo de paneles.','يتطلب إجمالي 1,000W استخدام المدخلين، بحد 500W لكل منهما. طابق جهد وتيار كل مجموعة ألواح مع حدود مدخلها.')}</p>:null}<label className="ods-field"><span>{t('solarWatts')}</span><input id="power-panel-watts" inputMode="decimal" value={panel} onChange={e=>setPanel(e.target.value)}/></label><label className="ods-field"><span>{t('solarYield')} <bdi>{yieldPct}%</bdi></span><input id="power-solar-yield" type="range" min="10" max="100" step="5" value={yieldPct} onChange={e=>setYield(e.target.value)}/></label><div className="opg-solar-result" aria-live="polite"><span>{t('floor')}</span><strong>{floor===null?'—':f(floor)} <small>h</small></strong></div></>:<><p>{t('solarUnknown')}</p>{m.id.startsWith('sanhe')?<p>{tr('For the 3Hz models, the 100W figure describes the quoted panel setup, not a verified input ceiling.','En los modelos 3Hz, 100W describe el panel de la oferta, no un límite de entrada verificado.','لطرازات 3Hz، تصف قيمة 100W اللوح المذكور في العرض وليست حداً أعلى مؤكداً للدخل.')}</p>:null}<label className="ods-field"><span>{t('choose')}</span><select id="power-charge-model" value={modelId} onChange={e=>chooseModel(e.target.value)}>{powerModels.map(p=><option key={p.id} value={p.id}>{p.model}</option>)}</select></label></>}</div></div><p className="ods-note">{t('floorNote')}</p>
  </section>
  <section id="buying-checks" className="ods-section"><header className="ods-section-header"><div><p className="ods-eyebrow">05 / {tr('SPECIFY · TEST · REPEAT','DEFINIR · PROBAR · REPETIR','حدد · اختبر · كرر')}</p><h2>{t('before')}</h2><p>{t('beforeIntro')}</p></div></header><div className="opg-checks">{guideUI.checks.map(([title,body],i)=><article key={i}><span>0{i+1}</span><h3>{c(title)}</h3><p>{c(body)}</p></article>)}</div><p className="opg-boundary"><Info/>{t('boundary')}</p><p className="ods-note">{t('referenceNote')}</p><div className="opg-source-links"><a href="/outdoor-sourcing-media/ecoflow-spec-6.webp" target="_blank" rel="noopener noreferrer">EcoFlow · PDF 6 ↗</a><a href="/outdoor-sourcing-media/ecoflow-spec-7.webp" target="_blank" rel="noopener noreferrer">EcoFlow · PDF 7 ↗</a><a href="/outdoor-sourcing-media/eboom-spec-20.webp" target="_blank" rel="noopener noreferrer">EBOOM · p.20 ↗</a><a href="https://manuals.ecoflow.com/eu/product/delta-3-classic?lang=en_US" target="_blank" rel="noopener noreferrer">{tr('EcoFlow operating manual','Manual de uso EcoFlow','دليل تشغيل EcoFlow')} ↗</a></div><div className="ods-actions"><a className="ods-button" href={handoff||catalogue+'#buying-brief'} onClick={enterBrief}>{wholesalePilot?(j('mixedOutdoor','Prepare a mixed outdoor buying brief','整理户外混合采购需求')):t('send')}<ArrowUpRight size={18}/></a><a className="ods-text-link" href={catalogue}>{t('catalogue')}<ArrowUpRight size={18}/></a></div></section>
 </div></main>;
}
