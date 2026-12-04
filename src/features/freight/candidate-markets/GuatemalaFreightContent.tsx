import { Fragment } from 'react';
import { ArrowDown, ArrowUpRight, ClipboardList, Ship, Truck } from 'lucide-react';
import { CountryGatewayMap } from '../../../components/FreightRouteMap';
import { quoteLinkProps } from '../../../lib/quoteLinkPolicy.mjs';
import { guatemalaCopy as copy } from './guatemalaCopy';
import { candidateTrail } from './model';

const sections = [
  ['quotation', 'Opciones de entrega'],
  ['cost-transit', 'Flete y fechas'],
  ['preparation', 'Documentos de importación'],
  ['freight-questions', 'Preguntas frecuentes'],
] as const;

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

export default function GuatemalaFreightContent() {
  const breadcrumb = candidateTrail('guatemala', 'es');

  return (
    <main id="main-content" className="country-editorial gulf-page candidate-freight" lang="es" data-country-cargo-planning="guatemala">
      <div className="gulf-wrap">
        <nav className="gulf-breadcrumb" aria-label="Ruta de navegación" data-freight-breadcrumb>
          {breadcrumb.map((item, index) => (
            <Fragment key={item.path}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === breadcrumb.length - 1 ? <span aria-current="page">{item.name}</span> : <a href={item.path}>{item.name}</a>}
            </Fragment>
          ))}
        </nav>
        <header className="gulf-hero">
          <div className="gulf-hero-copy">
            <p className="gulf-eyebrow">PUERTO QUETZAL · CIUDAD DE GUATEMALA</p>
            <h1>{copy.title}</h1>
            <p className="gulf-lede">{copy.intro}</p>
            <div className="gulf-actions">
              <a className="gulf-cta" href="#quotation">Cotizar mi envío <ArrowDown size={17} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="candidate-hero-map"><CountryGatewayMap country="guatemala" locale="es" destination={copy.name}/></div>
        </header>

        <nav className="gulf-chapters" aria-label="En esta página">
          {sections.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <section id="quotation" className="gulf-section">
          <h2>¿Hasta el puerto o hasta su bodega?</h2>
          <div className="candidate-handover">
            {copy.quotes.map(({scope, title, text, action, destination, notes}, index) => {
              const Icon = icons[index];
              const params = new URLSearchParams({
                leadGoal: 'Freight Export',
                source: 'international_country',
                destinationText: destination,
                notes,
              });
              return (
                <article key={scope}>
                  <Icon size={26} aria-hidden="true"/>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="candidate-scenario-cta" data-guatemala-quote={scope} {...quoteLinkProps('/es/get-a-quote/?' + params)}>
                    {action} <ArrowUpRight size={17} aria-hidden="true"/>
                  </a>
                </article>
              );
            })}
          </div>
          <p className="candidate-hero-detail">HB confirma disponibilidad, alcance y responsables para cada embarque. Indique el destino exacto si necesita otro puerto o municipio.</p>
        </section>
        <section id="cost-transit" className="gulf-section">
          <h2>Qué comparar antes de elegir el flete</h2>
          <div className="candidate-mode-grid">
            {copy.costs.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {photos.map(({src, alt, caption}) => (
              <figure key={src} className="m-0">
                <img className="aspect-[16/10] w-full rounded-xl object-cover" src={src} alt={alt} loading="lazy" decoding="async"/>
                <figcaption className="candidate-hero-detail">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section id="preparation" className="gulf-section">
          <h2>Qué debe cuadrar antes del embarque</h2>
          <div className="candidate-document-flow">
            {copy.documents.map(([title, text]) => <article key={title}><ClipboardList size={23} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="candidate-related">
            <a href="https://portal.sat.gob.gt/portal/descarga/1895/legislacion-aduanera/18352/recauca-iv-resolucion-224-2008-comieco-xlix.pdf">Documentos de importación · SAT ↗</a>
            <a href="https://akamai.apmterminals.com/es/puerto-quetzal/about/our-terminal">Información de la terminal de Quetzal ↗</a>
          </div>
        </section>
        <section id="freight-questions" className="gulf-section candidate-market-guide">
          <h2>Preguntas antes de cotizar el envío</h2>
          {copy.faq.map(([question, answer]) => (
            <details key={question} className="candidate-scenario-details"><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section className="gulf-section candidate-final">
          <h2>Prepare los datos de su carga</h2>
          <p>Envíe la descripción de la mercancía, cantidad de bultos, dimensiones, peso bruto, ciudad de recogida y fecha de carga lista. Para entrega en bodega, añada la dirección y las condiciones de descarga.</p>
          <p data-freight-provider>DDNZ coordina la fabricación y el traspaso para exportación. HB evalúa y ejecuta el transporte dentro del alcance acordado.</p>
          <a className="gulf-cta" href="#quotation">Elegir punto de entrega</a>
          <div className="candidate-related">
            <a href="/es/shipping-from-china-to-central-america/#country-routes">Ver rutas hacia América Central ↗</a>
            <a href="/es/services/lcl-shipping-from-china/">Cómo se cotiza la carga consolidada ↗</a>
          </div>
        </section>
      </div>
    </main>
  );
}
