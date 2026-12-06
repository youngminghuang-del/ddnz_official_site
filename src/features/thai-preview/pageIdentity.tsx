import { ARTICLE_SITE_URL } from '../../lib/notionArticleRouting';
import { thaiOverviewCopy } from '../overview/locales/th';
import { thaiServiceMetadata } from '../sourcing-services/thaiCopy';
import { thaiSearchCopy } from './copy';
import { thaiRoutes, thaiServiceKind } from './routes.mjs';

const labels = {
  home: 'หน้าแรก',
  sourcing: 'บริการจัดซื้อจากจีน',
  freight: 'ขนส่งจากจีนมาไทย',
  quote: 'ขอใบเสนอราคา',
  products: 'สินค้าและ OEM',
  insights: 'บทความและคู่มือ',
};

export const thaiSourcingMeta = {
  title: 'บริการจัดซื้อจากจีน หาโรงงาน ตรวจสินค้า และรวมสินค้า | DDNZ',
  description: 'บริการจัดซื้อสินค้าจากจีน เปรียบเทียบราคาโรงงาน สั่งผลิต OEM ตรวจสินค้าก่อนส่ง และรวมสินค้าจากหลายโรงงานเพื่อส่งออก',
};

export const thaiInsightsMeta = {
  title: 'คู่มือสั่งสินค้าจากจีน ตรวจสินค้า และวางแผนขนส่ง | DDNZ',
  description: 'ค้นหาบทความเรื่องหาโรงงานจีน เทียบราคา ตรวจสินค้าก่อนส่ง รวมสินค้า และวางแผนขนส่ง เลือกอ่านตามหัวข้อและภาษาต้นฉบับ',
};

export function thaiPageIdentity(route: string) {
  const kind = thaiServiceKind(route) as keyof typeof thaiServiceMetadata | undefined;
  const service = kind ? thaiServiceMetadata[kind] : undefined;
  const content = {
    [thaiRoutes.home]: { crumb: labels.home, meta: thaiSearchCopy.home },
    [thaiRoutes.quote]: { crumb: labels.quote, meta: thaiSearchCopy.quote },
    [thaiRoutes.freight]: { crumb: labels.freight, meta: thaiSearchCopy.freight },
    [thaiRoutes.sourcing]: { crumb: labels.sourcing, meta: thaiSourcingMeta },
    [thaiRoutes.products]: { crumb: labels.products, meta: { title: thaiOverviewCopy.productsMetaTitle, description: thaiOverviewCopy.productsIntro } },
    [thaiRoutes.insights]: { crumb: labels.insights, meta: thaiInsightsMeta },
  }[route];
  const crumb = service?.breadcrumb ?? content.crumb;
  const meta = service ?? content.meta;
  const items = route === thaiRoutes.home ? [] : [
    { name: labels.home, path: thaiRoutes.home },
    ...(kind ? [{ name: labels.sourcing, path: thaiRoutes.sourcing }] : []),
    { name: crumb, path: route },
  ];
  return { meta, crumb, items, kind };
}

export function ThaiBreadcrumbs({ route, className }: {
  route: string; className?: string;
}) {
  const { items } = thaiPageIdentity(route);
  if (items.length === 0) return null;
  return <nav aria-label="เส้นทางหน้าเว็บ" className={className} data-thai-breadcrumb>
    <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {items.map(({ name, path }, index) => <li className="flex items-baseline gap-2" key={path}>
        {index > 0 && <span aria-hidden="true">/</span>}
        {path === route ? <span aria-current="page">{name}</span> : <a className="underline underline-offset-2" href={path}>{name}</a>}
      </li>)}
    </ol>
  </nav>;
}

export function ThaiPageSchema({ route }: { route: string }) {
  const { meta, crumb, items, kind } = thaiPageIdentity(route);
  const url = ARTICLE_SITE_URL + route;
  const isFreight = route === thaiRoutes.freight;
  const isService = Boolean(kind || isFreight);
  const page = {
    '@type': route === thaiRoutes.quote ? 'ContactPage' : route === thaiRoutes.insights ? 'CollectionPage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: 'th',
    isPartOf: { '@id': ARTICLE_SITE_URL + '/#website' },
    ...(items.length ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}),
    ...(isService ? { mainEntity: { '@id': url + '#service' } } : {}),
  };
  const graph: object[] = [page];
  if (items.length) graph.push({
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumb',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: ARTICLE_SITE_URL + path,
    })),
  });
  if (isService) graph.push({
    '@type': 'Service',
    '@id': url + '#service',
    url,
    name: crumb,
    serviceType: crumb,
    description: meta.description,
    provider: isFreight
      ? { '@type': 'Organization', name: 'Heaven Born International Freight' }
      : { '@id': ARTICLE_SITE_URL + '/#organization' },
    ...(isFreight ? { areaServed: { '@type': 'Country', name: 'ประเทศไทย' } } : {}),
  });
  if (route === thaiRoutes.home) graph.push(
    { '@type': 'Organization', '@id': ARTICLE_SITE_URL + '/#organization', name: 'DDNZ Global', url: ARTICLE_SITE_URL + '/' },
    { '@type': 'WebSite', '@id': ARTICLE_SITE_URL + '/#website', name: 'DDNZ Global', url: ARTICLE_SITE_URL + '/', publisher: { '@id': ARTICLE_SITE_URL + '/#organization' } },
  );
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script id="schema-jsonld-thai" type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
