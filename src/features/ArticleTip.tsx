import React from 'react';

const tips = {
  lcl: {
    href: "/es/blog/comparar-cotizaciones-lcl-china-centroamerica-sudamerica/",
    text: "¿Una oferta llega al puerto y la otra al almacén? Compare los gastos de destino antes de elegir.",
    label: "Tabla para comparar dos cotizaciones LCL de China a Latinoamérica",
  },
  cooler: {
    href: "/blog/insulated-cooler-boxes-africa-china-ice-retention-test/",
    text: "Two coolers rated for four days may have been tested with different amounts of ice. How much room was left for the goods?",
    label: "Compare ice retention, usable space and container cost",
  },
  rail: {
    href: "/blog/2026-china-railway-express-panorama-guide-comprehensive-analysis-of-193-core-rai/",
    text: "Which rail terminal leaves you with the shortest truck leg to your warehouse?",
    label: "Compare China–Europe rail routes and border crossings",
  },
  meals: {
    href: "/ar/blog/saudi-central-kitchen-hot-meal-transport/",
    text: "كم تستغرق الرحلة من تعبئة الوجبات في المطبخ المركزي إلى تقديمها في آخر فرع؟",
    label: "اختيار معدات حفظ حرارة الوجبات أثناء التوصيل في السعودية",
  },
  dough: {
    href: "/blog/commercial-dough-mixers-wholesale-china/",
    text: "Bread dough or cake batter? The recipes help narrow the choice between a spiral and a planetary mixer.",
    label: "Compare mixer capacity, attachments and factory quotes",
  },
  ice: {
    href: "/blog/top-10-commercial-ice-machine-manufacturers-china/",
    text: "Ask each supplier to quote the same ice type, daily output and storage capacity.",
    label: "Compare 10 Chinese ice machine manufacturers and their trial order terms",
  },
  film: {
    href: "/blog/turkiye-iphone-13-16-privacy-hayalet-screen-protectors-dealer-checklist/",
    text: "Before reordering privacy glass, check which phone models sold through and what each retail pack included.",
    label: "Plan a repeat order for a phone shop in Türkiye",
  },
  casesEs: {
    href: "/es/blog/fabricantes-fundas-celular-china-mayoreo-personalizacion/",
    text: "¿Va a pedir fundas con su marca? Pida por separado el precio del molde y el de imprimir el logotipo.",
    label: "Qué pedir a diez fabricantes de fundas en China",
  },
  bangkok: {
    href: "/th/blog/yantian-laem-chabang-bangkok-fcl-new-year-delivery/",
    text: "ถ้าคลังปิดช่วงปีใหม่ ต้องรับตู้จากท่าและคืนตู้เปล่าภายในวันไหน",
    label: "ตัวอย่างการวางแผนส่งตู้เต็มจากเหยียนเถียนผ่านแหลมฉบังถึงคลังกรุงเทพฯ",
  },
  casesTr: {
    href: "/tr/blog/cinden-toptan-manyetik-telefon-kilifi-fabrika-fiyati-logo/",
    text: "Manyetik kılıflarda logo baskısı, özel desen ve yeni kalıp için ayrı fiyat isteyin.",
    label: "Fabrika fiyatlarını karşılaştırın ve düşük adetli deneme siparişini planlayın",
  },
} as const;

export function ArticleTip({ topic }: { topic: keyof typeof tips }) {
  const { href, text, label } = tips[topic];
  return (
    <div id="related-reading" className="article-tip" data-reading={topic}>
      <span>{text}</span>
      <a href={href}>{label}</a>
    </div>
  );
}
