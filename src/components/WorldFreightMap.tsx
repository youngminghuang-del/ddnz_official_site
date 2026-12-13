import { eastAsiaFreightHome, eastAsiaPortLabel, eastAsiaRegionName } from '../features/east-asia-site/homeFreightCopy';
import { eastAsiaDestination, eastAsiaHomePath } from '../features/east-asia-site/homeLocale';
import type { SiteLocale } from '../features/east-asia-site/contentTypes';
import { useState } from 'react';
import { geoMercator, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature, merge } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../i18n/translations';
import { buildQuoteHref } from '../lib/quoteLinks';
import { vietnameseMap, vietnameseMapCountries, vietnameseMapLabels } from '../features/vietnamese-preview/homeCopy';
import { vietnameseDestinationNames, vietnameseHomeLink } from '../features/vietnamese-preview/homeLocale';
import { thaiMapCopy, thaiMapCountries, thaiMapLabels, thaiMapRegions } from '../features/thai-preview/homeCopy';
import { thaiInternalLink } from '../features/thai-preview/routes.mjs';
import copyData from './worldFreightCopy.json';
import nodeData from './worldFreightNodes.json';
import { newerCountryGuides, additionalNodes, additionalRegionNames, additionalRegions, recentCountryGuides, type CountryFreightGuide } from './worldFreightHomeNodes';

const topology = worldAtlas as unknown as Topology;
const countryTopology = topology.objects.countries as GeometryCollection;
const countries = feature(topology, countryTopology) as unknown as FeatureCollection<Geometry>;
// Natural Earth supplies Taiwan as a separate polygon. Highlight both geometries together.
const chinaGeometries = countryTopology.geometries.filter((country): country is Polygon | MultiPolygon =>
  (country.type === 'Polygon' || country.type === 'MultiPolygon') && ['156', '158'].includes(String(country.id))
);
const expandedProjection = geoNaturalEarth1().scale(198).translate([560, 263]).clipExtent([[0, 0], [1120, 520]]);
const expandedPath = geoPath(expandedProjection);
const expandedChina = expandedPath(merge(topology, chinaGeometries));
const expandedLand = countries.features.map(country => ({ id: country.id, path: expandedPath(country) }));

// Rectangular geographic view, cropped below Antarctica and above 76 N.
const projection = geoMercator().scale(175).translate([560, 363]);
const path = geoPath(projection);
const origin: [number, number] = [114.26, 22.57];
const regions = ['middle-east', 'central-asia', 'europe', 'north-america', 'latin-america', 'africa', 'oceania'] as const;
type BaseRegion = typeof regions[number];
type Region = BaseRegion | typeof additionalRegions[number];
type Copy = {title:string;eyebrow:string;intro:string;scopeNote:string;regionLabel:string;destinationLabel:string;cta:string;originLabel:string;allRegions:string;regions:Record<BaseRegion,string>;nodes:Record<string,string>};
type Node = { id:string; region:Region; coordinates:readonly [number,number]; destination:string; en?:string; zh?:string; badge?:readonly [number,number]; overviewBadge?:readonly [number,number] };
const baseNodes: Node[] = nodeData.map(({ coordinates, ...node }) => ({
 ...node,
 region: node.region as BaseRegion,
 coordinates: [coordinates[0], coordinates[1]],
}));
const expandedNodes: Node[] = [...baseNodes, ...additionalNodes];
const expandedRegions = [...regions, ...additionalRegions];
const featuredGuidesByNode = new Map(newerCountryGuides.map(guide => [guide.node, guide]));
const guidesByNode = new Map(recentCountryGuides.map(guide => [guide.node, guide]));
const vietnamGuide: CountryFreightGuide = { node:'ho-chi-minh', country:'vietnam', en:'Vietnam', zh:'越南' };
const quickGuides = recentCountryGuides.filter(guide =>
 featuredGuidesByNode.has(guide.node) || guide.country === 'egypt' || guide.country === 'guatemala'
);
const homeLabels = {
 en: {
  scope: (markets: number, areas: number) => `${markets} destinations across ${areas} regions. Choose a region to see its routes and request a quote.`,
  all: (markets: number) => `Show all ${markets} destinations`,
  fewer: 'Show featured destinations',
  recent: 'Latest country freight guides',
  guide: 'Freight guide',
  guideFor: (country: string) => `${country} freight guide`,
 },
 zh: {
  scope: (markets: number, areas: number) => `覆盖 ${areas} 个地区的 ${markets} 个目的地示意。选择地区可查看对应路线和询价入口。`,
  all: (markets: number) => `展开全部 ${markets} 个目的地`,
  fewer: '收起至代表目的地',
  recent: '最新国家货运指南',
  guide: '查看国家页',
  guideFor: (country: string) => `查看${country}货运指南`,
 },
};

function countryGuideLink(guide: CountryFreightGuide, language: 'zh' | 'en' | 'th' | 'vi' | SiteLocale) {
 const path = `/shipping-from-china-to-${guide.country}/`;
 if (language === 'ja' || language === 'ko') {
  const href = eastAsiaHomePath(language,path);
  return {href, hrefLang:href===path ? 'en' : language};
 }
 if (language === 'vi') return vietnameseHomeLink(path);
 if (language === 'th') return thaiInternalLink(path);
 return {
  href: `${language === 'zh' ? '/zh-cn' : ''}${path}`,
  hrefLang: language === 'zh' ? 'zh-CN' : 'en',
 };
}
const labelPositions: Record<BaseRegion,[number,number]> = {'middle-east':[740,390],'central-asia':[850,125],europe:[540,105],'north-america':[280,115],'latin-america':[285,495],africa:[550,475],oceania:[1010,565]};

const middleEastBadgeOffsets: Record<string, [number, number]> = {
 'jebel-ali': [21, 29], jeddah: [-30, 43],
};

const europeBadgeOffsets: Record<string, [number, number]> = {
  southampton: [-89, -44], rotterdam: [-51, -16], hamburg: [14, -49], gdansk: [67, -24],
  'le-havre': [-77, 19], genoa: [25, 45], sines: [-54, 44], ambarli: [56, 8],
};

const badgeOffsets: Record<string, [number, number]> = {
  'jebel-ali': [-19, 27], khorgos: [-14, -25], rotterdam: [-40, 10], hamburg: [16, -33],
  'los-angeles': [-18, 27], vancouver: [-27, -26], callao: [-29, 15], santos: [27, 18],
  lagos: [-16, 28], mombasa: [24, 19], sydney: [29, -14], melbourne: [20, 26],
};

export default function WorldFreightMap({ language, expanded = false }: { language: Language | 'th' | 'vi' | SiteLocale; expanded?: boolean }) {
 const vietnamese = language === 'vi';
 const native = language === 'ja' || language === 'ko' ? language : undefined;
 const nativeCopy = native ? eastAsiaFreightHome[native] : undefined;
 const copy = vietnamese ? vietnameseMap : language === 'th' ? thaiMapCopy : copyData[native ? 'en' : language as Language] as Copy;
 const mapCopy = nativeCopy?.map ?? copy;
 const [selected,setSelected]=useState<Region|'all'>('all');
 const [showAll, setShowAll] = useState(false);
 const homeLanguage = language === 'th' ? 'th' : language === 'zh' ? 'zh' : 'en';
 const linkLanguage = native ?? (vietnamese ? 'vi' : homeLanguage);
 const labels = nativeCopy?.mapLabels ?? (vietnamese ? vietnameseMapLabels : homeLanguage === 'th' ? thaiMapLabels : homeLabels[homeLanguage]);
 const guideName = (guide: CountryFreightGuide) => native ? eastAsiaDestination(native,guide.en) : vietnamese ? vietnameseMapCountries[guide.country] ?? guide.en : homeLanguage === 'th' ? thaiMapCountries[guide.country] ?? guide.en : guide[homeLanguage];
 const nodes = expanded ? expandedNodes : baseNodes;
 const regionOptions = expanded ? expandedRegions : regions;
 const regionLabel = (region: Region) => native ? eastAsiaRegionName(native,region) : vietnamese ? vietnameseMap.regions[region] : homeLanguage === 'th' ? thaiMapRegions[region] : region === 'east-southeast-asia' || region === 'south-asia'
  ? additionalRegionNames[region][homeLanguage] : copy.regions[region];
 const nodeLabel = (node: Node) => native ? eastAsiaPortLabel(native,node.id) ?? node.en : vietnamese ? vietnameseMap.nodes[node.id] ?? node.en : homeLanguage === 'th' ? thaiMapCopy.nodes[node.id] ?? node.en : node[homeLanguage] ?? copy.nodes[node.id];
 const visible = selected === 'all' ? nodes : nodes.filter(node => node.region === selected);
 const representatives = regionOptions.map(region => nodes.find(node => node.region === region)!);
 const isFeatured = (node: Node) => featuredGuidesByNode.has(node.id) || (vietnamese && node.id === vietnamGuide.node);
 const guideFor = (node: Node, featuredOnly = false) => vietnamese && node.id === vietnamGuide.node
  ? vietnamGuide : (featuredOnly ? featuredGuidesByNode : guidesByNode).get(node.id);
 const featured = expanded
  ? [...nodes.filter(isFeatured), ...representatives.filter(node => !isFeatured(node))]
  : representatives;
 const cards = expanded && selected === 'all' && !showAll ? featured : visible;
 const routes = selected === 'all' && !expanded ? representatives : visible;
 const project = expanded ? expandedProjection : projection;
 const height = expanded ? 520 : 610;
 const originPoint = project(origin)!;
 const clipId = expanded ? 'home-freight-map-clip' : 'world-freight-clip';
 return <section id={expanded ? 'home-freight-map' : undefined} className={`world-freight${expanded ? ' world-freight--refreshed' : ''}`} dir={language==='ar'?'rtl':'ltr'} aria-labelledby="world-freight-heading">
  <header className="world-freight-heading"><p>{mapCopy.eyebrow}</p><h2 id="world-freight-heading">{mapCopy.title}</h2><p>{expanded ? labels.scope(nodes.length, regionOptions.length) : mapCopy.intro}</p></header>
  <div className="world-freight-filters" role="group" aria-label={mapCopy.regionLabel}>
   {(['all',...regionOptions] as const).map(region=><button type="button" key={region} aria-pressed={selected===region} onClick={()=>setSelected(region)}>{region==='all'?mapCopy.allRegions:regionLabel(region)}</button>)}
  </div>
  <figure className="world-freight-figure">
   <svg data-map-region={selected} viewBox={`0 0 1120 ${height}`} role={expanded ? 'group' : 'img'} aria-labelledby="world-freight-title world-freight-desc" direction="ltr">
    <title id="world-freight-title">{mapCopy.title} — {selected==='all'?mapCopy.allRegions:regionLabel(selected)}</title><desc id="world-freight-desc">{mapCopy.scopeNote}</desc>
    <defs><clipPath id={clipId}><rect width="1120" height={height} rx="12"/></clipPath></defs>
    <g clipPath={`url(#${clipId})`}>
     <rect width="1120" height={height} className="world-freight-water"/>
     {expanded ? <>
      {expandedLand.map((land, index) => <path key={land.id ?? index} d={land.path || undefined} className="world-freight-land"/>)}
      <path d={expandedChina || undefined} className="world-freight-land world-freight-china" data-china-highlight="156 158" />
     </> : countries.features.map(country => (
      <path key={String(country.id)} d={path(country) || undefined} className={String(country.id) === '156' ? 'world-freight-land world-freight-china' : 'world-freight-land'} />
     ))}
     {routes.map(node => {
      const end = project([...node.coordinates])!;
      const mid = [(originPoint[0] + end[0]) / 2, Math.min(originPoint[1], end[1]) - 70];
      const arc = expanded ? expandedPath({ type: 'LineString', coordinates: [origin, [...node.coordinates]] }) : `M${originPoint} Q${mid} ${end}`;
      const overview = selected === 'all' ? ' world-freight-line-overview' : '';
      const secondary = expanded && selected === 'all' && !featured.includes(node) ? ' world-freight-line-secondary' : '';
      const current = expanded && featuredGuidesByNode.has(node.id) ? ' world-freight-line-current' : '';
      return <path key={node.id} className={`world-freight-line${overview}${secondary}${current}`} d={arc || undefined} data-route={expanded ? node.id : undefined}/>;
     })}
     {nodes.map((node, index) => {
      const [x, y] = project([...node.coordinates])!;
      const active = selected === 'all' || node.region === selected;
      const overviewBadge = selected === 'all' ? node.overviewBadge : undefined;
      const regionalBadge = selected === 'europe' ? europeBadgeOffsets[node.id] : selected === 'middle-east' ? middleEastBadgeOffsets[node.id] : undefined;
      const [dx, dy] = expanded ? regionalBadge ?? overviewBadge ?? node.badge ?? badgeOffsets[node.id] : [
        node.id === 'sydney' ? 30 : node.id === 'melbourne' ? -30 : 0,
        node.id === 'sydney' ? -35 : node.id === 'melbourne' ? 35 : index % 2 === 0 ? 35 : -35,
      ];
      const badgeX = x + dx;
      const badgeY = y + dy;
      const labelToLeft = expanded ? dx < 0 : x > 800;
      const showBadge = active && (!expanded || selected !== 'all' || featured.includes(node));
      const currentGuide = expanded && active ? guideFor(node, selected === 'all') : undefined;
      const pinLink = currentGuide ? countryGuideLink(currentGuide, linkLanguage) : undefined;
      const label = active && selected !== 'all' ? nodeLabel(node) : ((vietnamese || native) && currentGuide ? guideName(currentGuide) : currentGuide?.[homeLanguage]);
      const badge = showBadge && <g className="world-freight-badge">
       <line x1={x} y1={y} x2={badgeX} y2={badgeY}/>
       <circle cx={badgeX} cy={badgeY} r="16"/>
       <text className="world-freight-number" x={badgeX} y={badgeY+6} textAnchor="middle">{index+1}</text>
      </g>;
      const name = label && <text className={currentGuide ? 'world-freight-city world-freight-current-label' : 'world-freight-city'}
        x={badgeX + (labelToLeft ? -25 : 25)} y={badgeY+6}
        textAnchor={language === 'ar' ? (labelToLeft ? 'start' : 'end') : (labelToLeft ? 'end' : 'start')}
        direction={language === 'ar' ? 'rtl' : 'ltr'}>{label}</text>;
      return <g key={node.id} className={active ? 'world-freight-pin' : 'world-freight-pin world-freight-muted'} data-destination={expanded ? node.id : undefined}>
       <circle cx={x} cy={y} r={expanded && !showBadge ? 3.75 : 5}/><title>{nodeLabel(node)}</title>
       {currentGuide && pinLink ? (
        <a href={pinLink.href} hrefLang={pinLink.hrefLang} className="world-freight-map-link" aria-label={labels.guideFor(guideName(currentGuide))}>
         <circle className="world-freight-pin-hit" cx={badgeX} cy={badgeY} r="29" />
         {badge}{name}
        </a>
       ) : <>{badge}{name}</>}
      </g>;
     })}
     <g className="world-freight-origin"><circle cx={originPoint[0]} cy={originPoint[1]} r="7"/><text x={originPoint[0]-14} y={originPoint[1]-24} textAnchor="end">{mapCopy.originLabel}</text></g>
     {!expanded && selected === 'all' && regions.map(region => (
      <text key={region} className="world-freight-label" x={labelPositions[region][0]} y={labelPositions[region][1]} textAnchor="middle" direction={language==='ar'?'rtl':'ltr'}>{copy.regions[region]}</text>
     ))}
    </g>
   </svg>
   <figcaption><span>{mapCopy.scopeNote}</span><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a></figcaption>
  </figure>
  {expanded && selected === 'all' && (
   <nav className="world-freight-recent" aria-label={labels.recent}>
    <h3>{labels.recent}</h3>
    <ul>
     {(vietnamese ? [vietnamGuide, ...quickGuides] : quickGuides).map(guide => {
      const { href, hrefLang } = countryGuideLink(guide, linkLanguage);
      return <li key={guide.country}><a href={href} hrefLang={hrefLang}>
       {guideName(guide)}<ArrowUpRight aria-hidden="true" />
      </a></li>;
     })}
    </ul>
   </nav>
  )}
  <div id={expanded ? 'home-freight-destinations' : undefined} className="world-freight-destinations" aria-label={mapCopy.destinationLabel}>
   {cards.map(node => {
    const guide = expanded ? guideFor(node) : undefined;
    const quote = buildQuoteHref({ language, intent:'Freight Export', source:'homepage_v2_freight', destination:native ? eastAsiaDestination(native,node.destination) : vietnamese ? vietnameseDestinationNames[node.destination] ?? node.destination : node.destination });
    const name = <span><small>{regionLabel(node.region)}</small><strong><span className="world-freight-card-number">{nodes.indexOf(node)+1}</span>{nodeLabel(node)}</strong></span>;
    if (!guide) return <a key={node.id} href={quote}>{name}<span className="world-freight-cta">{mapCopy.cta}<ArrowUpRight aria-hidden="true"/></span></a>;
    const { href, hrefLang } = countryGuideLink(guide, linkLanguage);
    return <article className="world-freight-guide-card" key={node.id}>
     {name}
     <div className="world-freight-guide-actions">
      <a className="world-freight-cta" href={href} hrefLang={hrefLang} aria-label={labels.guideFor(guideName(guide))}>{labels.guide}<ArrowUpRight aria-hidden="true"/></a>
      <a className="world-freight-cta" href={quote}>{mapCopy.cta}<ArrowUpRight aria-hidden="true"/></a>
     </div>
    </article>;
   })}
  </div>
  {expanded && selected === 'all' && <button className="world-freight-expand" type="button" aria-expanded={showAll}
    aria-controls="home-freight-destinations" onClick={() => setShowAll(value => !value)}>{showAll ? labels.fewer : labels.all(nodes.length)}</button>}
 </section>;
}
