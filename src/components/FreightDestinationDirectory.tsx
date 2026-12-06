import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import type { Language } from '../i18n/translations';
import { freightDestinationGroups, freightRegionName, regionOverviewLabels } from '../config/freightNavigation';
import { siteNavigation } from '../config/siteNavigation';
import { navigationPath, supportedNavigationLanguages } from '../lib/productLanguageRouting';

const linkClass = 'block min-h-11 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]';

export default function FreightDestinationDirectory({ language, onNavigate }: { language: Language; onNavigate?: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const instanceId = useId();
  const locale = language === 'zh' ? 'zh-CN' : language;
  const names = new Intl.DisplayNames([locale], { type: 'region' });

  return <div data-destination-regions>
    {freightDestinationGroups.map(group => {
      const open = expanded === group.id;
      const overview = siteNavigation.freightRegions.find(path => path.endsWith('-' + group.id));
      const panelId = `${instanceId}-${group.id}`;
      const region = freightRegionName(group.id, language, names);
      return <div key={group.id}>
        <button type="button" aria-expanded={open} aria-controls={panelId}
          onClick={() => setExpanded(open ? null : group.id)}
          className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-semibold text-slate-700 hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]">
          <span>{region}</span>
          <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 ${open ? 'rotate-180' : ''}`} />
        </button>
        <div id={panelId} hidden={!open} className="ms-3 mb-2 border-s border-slate-200 ps-2">
          {overview && <Link onClick={onNavigate} to={navigationPath(overview, language)} hrefLang={locale} aria-label={`${regionOverviewLabels[language]} · ${region}`} className={linkClass}>
            {regionOverviewLabels[language]} <span aria-hidden="true">↗</span>
          </Link>}
          {open && <div className={group.countries.length > 5 ? 'grid grid-cols-2 gap-x-1 [overflow-wrap:anywhere]' : undefined}>
            {group.countries.map(([slug, iso]) => {
              const path = `/shipping-from-china-to-${slug}/`;
              if (!supportedNavigationLanguages(path).includes(language)) return null;
              return <Link key={slug} onClick={onNavigate} to={navigationPath(path, language)} hrefLang={locale} className={linkClass}>{names.of(iso)}</Link>;
            })}
          </div>}
        </div>
      </div>;
    })}
  </div>;
}
