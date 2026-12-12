export default function SpanishInspectionScope({ quoteHref, showCase = false }: { quoteHref: string; showCase?: boolean }) {
  return (
    <section id="auditoria-o-inspeccion" aria-labelledby="auditoria-o-inspeccion-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
      <h2 id="auditoria-o-inspeccion-title" className="text-3xl font-bold">Inspección de calidad en China y auditoría de fábrica</h2>
      <div className="mt-4 max-w-3xl">
        <h3 className="text-xl font-bold">Qué recibirás tras la inspección</h3>
        <p className="mt-2">El informe recoge las cantidades revisadas, los defectos encontrados, las pruebas realizadas y el estado del embalaje. Incluye fotos cuando corresponda y deja constancia de las correcciones que queden pendientes antes de liberar el lote.</p>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <article className="flex flex-col rounded-xl border border-slate-200 p-5">
          <h3 className="text-xl font-bold">Inspección de producto antes del embarque</h3>
          <p className="mt-2">Cuando el lote esté listo y aún pueda corregirse, revisamos cantidades, variantes, apariencia, funcionamiento y embalaje según los criterios acordados. También se puede solicitar una revisión durante la producción.</p>
          <figure className="mt-auto pt-4">
            <img
              src="/images/posts/cairo-mixed-phone-cases-screen-protectors-packing/open-cartons-content-check.webp"
              alt="Personal fotografiando el contenido de cajas abiertas en un almacén."
              width={3648}
              height={1712}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 text-sm text-slate-600">Registro fotográfico del contenido y del embalaje interior de un lote de accesorios.</figcaption>
          </figure>
        </article>
        <article className="flex flex-col rounded-xl border border-slate-200 p-5">
          <h3 className="text-xl font-bold">Auditoría antes de aprobar una fábrica</h3>
          <p className="mt-2">Si estás evaluando un proveedor, acordamos qué procesos, equipos y controles revisar en planta. El informe recoge los registros revisados, las observaciones de la visita y los puntos pendientes.</p>
          <figure className="mt-auto pt-4">
            <img
              src="/images/product-showcase/kitchen/kitchen-factory-inspection-sanitized.webp"
              alt="Tres personas revisando equipos de acero inoxidable en un taller de producción."
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 text-sm text-slate-600">Revisión en planta de equipos para cocinas comerciales en China.</figcaption>
          </figure>
        </article>
      </div>
      <div className="mt-6 border-t border-slate-200 pt-5">
        <p className="mt-3 max-w-3xl">Para cotizar, envíanos la ciudad o dirección del proveedor, el producto, la cantidad, la etapa del pedido y los criterios de aceptación.</p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <a className="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href={quoteHref}>Solicitar cotización de inspección</a>
          {showCase && <a className="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href="#service-case">Ver un caso real de inspección</a>}
        </div>
      </div>
    </section>
  );
}
