const egyptFreightPath = '/ar/shipping-from-china-to-egypt/';

export function addEgyptFreightArticleLink(slug: string | undefined, html: string) {
  if (slug !== 'china-egypt-lcl-cost-acid' || html.includes(egyptFreightPath)) return html;
  return html + `<p><a href="${egyptFreightPath}">قارن خيارات الشحن الجزئي من الصين إلى مصر واطلب عرضًا حسب نقطة الاستلام</a>.</p>`;
}
