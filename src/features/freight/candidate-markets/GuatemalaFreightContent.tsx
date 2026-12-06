import { Fragment } from 'react';
import { ArrowDown, ArrowUpRight, ClipboardList, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { ThaiBreadcrumbs } from '../../thai-preview/pageIdentity';
import { thaiInternalLink, thaiRoutes } from '../../thai-preview/routes.mjs';
import { guatemalaCopy, guatemalaThaiCopy } from './guatemalaCopy';
import { candidateTrail } from './model';

const sections = ['quotation', 'cost-transit', 'preparation', 'freight-questions'] as const;
const spanishUi = {
  routeName: 'PUERTO QUETZAL · CIUDAD DE GUATEMALA',
  ask: 'Cotizar mi envío',
  pageNav: 'En esta página',
  chapters: ['Opciones de entrega', 'Flete y fechas', 'Documentos de importación', 'Preguntas frecuentes'],
  quoteHeading: '¿Hasta el puerto o hasta su bodega?',
  quoteNote: 'HB confirma disponibilidad, alcance y responsables para cada embarque. Indique el destino exacto si necesita otro puerto o municipio.',
  costs: 'Qué comparar antes de elegir el flete',
  prep: 'Qué debe cuadrar antes del embarque',
  sources: ['Documentos de importación · SAT ↗', 'Información de la terminal de Quetzal ↗'],
  faq: 'Preguntas antes de cotizar el envío',
  final: 'Prepare los datos de su carga',
  finalCopy: 'Envíe la descripción de la mercancía, cantidad de bultos, dimensiones, peso bruto, ciudad de recogida y fecha de carga lista. Para entrega en bodega, añada la dirección y las condiciones de descarga.',
  provider: 'DDNZ coordina la fabricación y el traspaso para exportación. HB evalúa y ejecuta el transporte dentro del alcance acordado.',
  selectDelivery: 'Elegir punto de entrega',
  otherRoutes: 'Ver rutas hacia América Central ↗',
  lcl: 'Cómo se cotiza la carga consolidada ↗',
};

const photos = [
  {
    src: '/images/operations/warehouse-barcode-scan-candid-v1.webp',
    alt: 'Escaneo de la etiqueta de una caja en una bodega',
    caption: 'Identificación de bultos. Coteje las etiquetas de las cajas con la lista de empaque antes de autorizar la carga.',
  },
  {
    src: '/images/operations/warehouse-receiving-count-candid-v1.webp',
    alt: 'Revisión de cajas en la recepción de una bodega',
    caption: 'Recepción en origen. Identifique las cajas de cada proveedor antes de consolidarlas.',
  },
  {
    src: '/images/operations/container-loading-forklift-wide-v1.webp',
    alt: 'Montacargas durante una maniobra de carga de contenedor',
    caption: 'Carga de contenedor. Compruebe si las tarimas se pueden apilar y cuánto espacio requieren las maniobras.',
  },
];

const icons = [Ship, Truck];

export default function GuatemalaFreightContent({ locale = 'es' }: { locale?: 'es' | 'th' } = {}) {
  const thai = locale === 'th';
  const copy = thai ? guatemalaThaiCopy : guatemalaCopy;
  const ui = thai ? guatemalaThaiCopy.ui : spanishUi;
  const regionPath = '/shipping-from-china-to-central-america/#country-routes';
  const lclPath = '/services/lcl-shipping-from-china/';
  const breadcrumb = candidateTrail('guatemala', 'es');

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight" lang={locale} data-country-cargo-planning="guatemala">
      <div className="gulf-wrap">
        {thai ? <ThaiBreadcrumbs route={thaiRoutes.guatemala} className="gulf-breadcrumb" /> : <nav className="gulf-breadcrumb" aria-label="Ruta de navegación" data-freight-breadcrumb>
          {breadcrumb.map((item, index) => (
            <Fragment key={item.path}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === breadcrumb.length - 1 ? <span aria-current="page">{item.name}</span> : <a href={item.path}>{item.name}</a>}
            </Fragment>
          ))}
        </nav>}
        <header className="gulf-hero">
          <div className="gulf-hero-copy">
            <p className="gulf-eyebrow">{ui.routeName}</p>
            <h1>{copy.title}</h1>
            <p className="gulf-lede">{copy.intro}</p>
            <div className="gulf-actions">
              <a className="gulf-cta" href="#quotation">{ui.ask} <ArrowDown size={17} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="candidate-hero-map"><CountryGatewayMap country="guatemala" locale={locale} destination={copy.name}/></div>
        </header>

        <nav className="gulf-chapters" aria-label={ui.pageNav}>
          {sections.map((id, index) => <a key={id} href={'#' + id}>{ui.chapters[index]}</a>)}
        </nav>
        <section id="quotation" className="gulf-section">
          <h2>{ui.quoteHeading}</h2>
          <div className="candidate-handover">
            {copy.quotes.map(({scope, title, text, action, destination, notes}, index) => {
              const Icon = icons[index];
              const params = new URLSearchParams({
                leadGoal: 'Freight Export',
                source: 'international_country',
                destinationText: destination,
                notes,
                ...(thai && { deliveryScope: scope === 'port' ? 'terminal' : 'warehouse' }),
              });
              return (
                <article key={scope}>
                  <Icon size={26} aria-hidden="true"/>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="candidate-scenario-cta" data-guatemala-quote={scope} {...quoteLinkProps('/' + locale + '/get-a-quote/?' + params)}>
                    {action} <ArrowUpRight size={17} aria-hidden="true"/>
                  </a>
                </article>
              );
            })}
          </div>
          <p className="candidate-hero-detail">{ui.quoteNote}</p>
        </section>
        <section id="cost-transit" className="gulf-section">
          <h2>{ui.costs}</h2>
          <div className="candidate-mode-grid">
            {copy.costs.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {photos.map(({src, alt, caption}, index) => (
              <figure key={src} className="m-0">
                <img className="aspect-[16/10] w-full rounded-xl object-cover" src={src} alt={thai ? guatemalaThaiCopy.photos[index][0] : alt} loading="lazy" decoding="async"/>
                <figcaption className="candidate-hero-detail">{thai ? guatemalaThaiCopy.photos[index][1] : caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>{ui.prep}</h2>
          <div className="candidate-document-flow">
            {copy.documents.map(([title, text]) => <article key={title}><ClipboardList size={23} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="candidate-related">
            <a href="https://portal.sat.gob.gt/portal/descarga/1895/legislacion-aduanera/18352/recauca-iv-resolucion-224-2008-comieco-xlix.pdf">{ui.sources[0]}</a>
            <a href="https://akamai.apmterminals.com/es/puerto-quetzal/about/our-terminal">{ui.sources[1]}</a>
          </div>
        </section>
        <section id="freight-questions" className="gulf-section candidate-market-guide">
          <h2>{ui.faq}</h2>
          {copy.faq.map(([question, answer]) => (
            <details key={question} className="candidate-scenario-details"><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section className="gulf-section candidate-final">
          <h2>{ui.final}</h2>
          <p>{ui.finalCopy}</p>
          <p data-freight-provider>{ui.provider}</p>
          <a className="gulf-cta" href="#quotation">{ui.selectDelivery}</a>
          <div className="candidate-related">
            <a {...(thai ? thaiInternalLink(regionPath) : { href: '/es' + regionPath })}>{ui.otherRoutes}</a>
            <a {...(thai ? thaiInternalLink(lclPath) : { href: '/es' + lclPath })}>{ui.lcl}</a>
          </div>
        </section>
      </div>
    </main>
  );
}
