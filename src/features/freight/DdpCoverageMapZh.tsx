import { useState } from 'react';
import { geoGraticule10, geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, Geometry } from 'geojson';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { LocateFixed } from 'lucide-react';

const coverage = [
  { name: '土耳其', point: [34, 39], label: [317, 58] },
  { name: '北美', point: [-100, 40], label: [125, 55] },
  { name: '中东', point: [49, 27], label: [444, 83] },
  { name: '澳大利亚', point: [134, -25], label: [526, 241] },
  { name: '东南亚', point: [110, 11], label: [476, 156] },
] satisfies { name: string; point: [number, number]; label: [number, number] }[];

const topology = worldAtlas as unknown as Topology;
const countries = feature(topology, topology.objects.countries as GeometryCollection) as unknown as FeatureCollection<Geometry>;
const projection = geoMercator().scale(98).translate([320, 156]).clipExtent([[0, 0], [640, 270]]);
const path = geoPath(projection).digits(1);
const mapPaths = countries.features.map(country => ({ id: String(country.id), d: path(country) || undefined }));
const gridPath = path(geoGraticule10()) || undefined;

export function DdpCoverageMapZh() {
  const [selected, setSelected] = useState<string | null>(null);

  return <>
    <figure className="ddp-coverage-figure">
      <svg viewBox="0 0 640 270" role="img" aria-labelledby="ddp-map-title ddp-map-description">
        <title id="ddp-map-title">中国出口拼箱 DDP 可询价地区</title>
        <desc id="ddp-map-description">地图示意土耳其、北美、中东、澳大利亚和东南亚的位置。</desc>
        <rect width="640" height="270" fill="#dbeaf4" />
        <path d={gridPath} stroke="#90afc4" strokeOpacity=".28" fill="none" />
        {mapPaths.map(({ id, d }) => <path key={id} d={d} className="ddp-map-land"
          data-origin={id === '156' ? 'true' : undefined} />)}
        {coverage.map(({ name, point, label: [x, y] }) => {
          const [cx, cy] = projection(point)!;
          return <g key={name} className="ddp-map-marker" data-state={selected === name ? 'active' : selected ? 'muted' : 'available'}>
            <path d={`M${cx} ${cy} L${x} ${y}`} />
            <circle cx={cx} cy={cy} r="10" className="ddp-map-ring" />
            <circle cx={cx} cy={cy} r="5.5" className="ddp-map-dot" />
            <rect x={x - 41} y={y - 13} width="82" height="26" rx="7" />
            <text x={x} y={y + 5} textAnchor="middle">{name}</text>
          </g>;
        })}
      </svg>
      <figcaption>询价范围示意 · 底图 Natural Earth</figcaption>
    </figure>
    <div className="ddp-map-filters" role="group" aria-label="在地图上查看目的地">
      <button type="button" aria-pressed={selected === null} onClick={() => setSelected(null)}>
        <LocateFixed size={15} aria-hidden="true" />总览
      </button>
      <ul>
        {coverage.map(({ name }) => <li key={name}>
          <button type="button" aria-pressed={selected === name} onClick={() => setSelected(name)}>{name}</button>
        </li>)}
      </ul>
    </div>
  </>;
}
