import { DdpMenu } from '../features/product-positioning/PriorityDdpRoutes';
import { useEastAsiaHomepage, eastAsiaHomePath } from '../features/east-asia-site/homeLocale';
import { eastAsiaRegionName, type FreightHomeRegion } from '../features/east-asia-site/homeFreightCopy';
import { eastAsiaHomeNav } from '../features/east-asia-site/homeNavCopy';
import { useId, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { freightDestinationGroups, freightRegionName, regionOverviewLabels, type FreightDirectoryLanguage } from '../config/freightNavigation';
import { siteNavigation } from '../config/siteNavigation';
import { navigationPath, supportedNavigationLanguages } from '../lib/productLanguageRouting';
import { thaiPreviewDestination } from '../features/thai-preview/routes.mjs';
import { vietnameseRouteFor } from '../features/vietnamese-preview/routes.mjs';
import { getUsLaneNav } from '../features/freight/us-lanes/laneNav';
import { usLaneUi } from '../features/freight/us-lanes/usLaneUi';

const linkClass = 'block min-h-11 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]';

export default function FreightDestinationDirectory({ language, onNavigate, prerender = false }: { prerender?: boolean; language: FreightDirectoryLanguage; onNavigate?: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const instanceId = useId();
  const native = useEastAsiaHomepage();
  const locale = native?.locale ?? (language === 'zh' ? 'zh-CN' : language);
  const names = new Intl.DisplayNames([locale], { type: 'region' });

  const hrefFor = (path: string) => {
    if (native) {
      const href = eastAsiaHomePath(native.locale,path);
      return href.startsWith('/'+native.locale+'/') ? href : undefined;
    }
    if (language === 'th') return thaiPreviewDestination(path);
    if (language === 'vi') return vietnameseRouteFor(path);
    return supportedNavigationLanguages(path).includes(language) ? navigationPath(path, language) : undefined;
  };
  const renderLink = (href: string, label: ReactNode, ariaLabel?: string) => {
    const props = { className: linkClass, hrefLang: locale, onClick: onNavigate, 'aria-label': ariaLabel };
    return language === 'th' || language === 'vi'
      ? <a key={href} href={href} data-native-navigation {...props}>{label}</a>
      : <Link key={href} to={href} {...props}>{label}</Link>;
  };

  return <div data-destination-regions>
    {freightDestinationGroups.map(group => {
      const open = expanded === group.id;
      const overview = siteNavigation.freightRegions.find(path => path.endsWith('-' + group.id));
      const overviewHref = overview && hrefFor(overview);
      const countries = group.countries.flatMap(([slug, iso]) => {
        const href = hrefFor(`/shipping-from-china-to-${slug}/`);
        return href ? [{ href, iso }] : [];
      });
      if (!overviewHref && countries.length === 0) return null;
      const panelId = `${instanceId}-${group.id}`;
      const region = (native && eastAsiaRegionName(native.locale,group.id as FreightHomeRegion)) || freightRegionName(group.id, language);
      const overviewLabel = native ? eastAsiaHomeNav[native.locale].selectRegion : regionOverviewLabels[language];
      return <div key={group.id}>
        <button type="button" aria-expanded={open} aria-controls={panelId}
          onClick={() => setExpanded(open ? null : group.id)}
          className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]">
          <span>{region}</span>
          <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 ${open ? 'rotate-180' : ''}`} />
        </button>
        <div id={panelId} hidden={!open} className="ms-3 mb-2 border-s border-slate-200 ps-2">
          {overviewHref && renderLink(overviewHref, <>{overviewLabel} <span aria-hidden="true">↗</span></>,
            `${overviewLabel} · ${region}`)}
          {(open || prerender) && <div className={countries.length > 5 ? 'grid grid-cols-2 gap-x-1 [overflow-wrap:anywhere]' : undefined}>
            {countries.map(({ href, iso }) => renderLink(href, names.of(iso)))}
          </div>}
          {(open || prerender) && group.id === 'north-america' &&
            <div className="mt-1 border-t border-slate-200 pt-2" data-us-lane-directory>
              <p className="px-3 text-xs font-semibold text-slate-600">{native ? eastAsiaHomeNav[native.locale].usLanes : usLaneUi[language].usRoutes}</p>
              {getUsLaneNav(language).map(({ href, label }) => native ? renderLink(eastAsiaHomePath(native.locale,href),native.labelFor(href) ?? label) : renderLink(href,label))}
            </div>}
        </div>
      </div>;
    })}
  </div>;
}

export const localizedFreightDirectoryLabels = {
  th: 'ปลายทางขนส่ง',
  vi: 'Điểm đến vận chuyển',
};

export function LocalizedFreightDestinationMenu({ language, desktop = false, featuredLink, prerender }: {
  prerender?: boolean;
  language: 'th' | 'vi';
  desktop?: boolean;
  featuredLink?: { href: string; label: string };
}) {
  const label = localizedFreightDirectoryLabels[language];
  return <details className={desktop ? 'relative' : undefined} data-localized-freight-menu
    onBlur={event => {
      if (desktop && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}
    onKeyDown={event => {
      if (event.key !== 'Escape' || !event.currentTarget.open) return;
      event.stopPropagation();
      event.currentTarget.open = false;
      event.currentTarget.querySelector('summary')?.focus();
    }}>
    <summary className={`flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-lg font-semibold text-[var(--ddnz-ink)] hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-2 focus-visible:outline-[var(--ddnz-purple)] [&::-webkit-details-marker]:hidden ${desktop ? 'px-2 whitespace-nowrap text-sm' : 'justify-between px-3'}`}>
      {label}<ChevronDown size={16} aria-hidden="true" />
    </summary>
    <div className={desktop
      ? 'absolute start-0 top-full z-50 mt-3 max-h-[calc(100dvh-140px)] w-80 max-w-[calc(100vw-2rem)] overflow-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl'
      : 'ms-3 border-s border-slate-200 ps-2'}>
      <DdpMenu locale={language} />
      {featuredLink && <a className={linkClass} href={featuredLink.href} data-native-navigation>{featuredLink.label}</a>}
      <FreightDestinationDirectory language={language} prerender={prerender}/>
    </div>
  </details>;
}
