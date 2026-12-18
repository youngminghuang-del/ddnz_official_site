const icons={
 air:'M21 16v-2l-8-5V4a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5Z',
 sea:'M3 13l9-4 9 4-2.5 6M5.5 19 3 13M6 11V6h12v5M10 6V3h4v3M2 20q2 2 5 0 3 2 5 0 3 2 5 0 3 2 5 0M12 9v8',
 box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l10 5',
 tax:'M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6M9 11h6M9 15h3'
}
export function icon(name){return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'}
export const links={
 au:[['HS 84','https://www.abf.gov.au/importing-exporting-and-manufacturing/tariff-classification/current-tariff/schedule-3/section-xvi/chapter-84'],['HS 85','https://www.abf.gov.au/importing-exporting-and-manufacturing/tariff-classification/current-tariff/schedule-3/section-xvi/chapter-85'],['ChAFTA','https://www.abf.gov.au/importing-exporting-and-manufacturing/tariff-classification/current-tariff/schedule-12'],['GST','https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/cost-of-importing-goods/gst-and-other-taxes/']],
 sg:[['Singapore Customs','https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/duties-and-dutiable-goods/duties-and-dutiable-goods-overview/'],['GST','https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/goods-and-services-tax-gst/'],['GST','https://www.iras.gov.sg/taxes/goods-services-tax-%28gst%29/charging-gst-%28output-tax%29/when-to-charge-goods-and-services-tax-%28gst%29/prevailing-rate-of-9']]
}
Object.assign(links,{
 "tr-tax": [
  [
   "GTİP",
   "https://ithalat.ticaret.gov.tr/duyurular/gumruk-vergileri-sorgulama"
  ],
  [
   "KDV",
   "https://www.trade.gov/country-commercial-guides/turkey-import-tariffs"
  ]
 ],
 "eg": [
  [
   "ETA · 67/2016",
   "https://portal.eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf#page=12"
  ],
  [
   "VAT",
   "https://taxsummaries.pwc.com/egypt/corporate/other-taxes"
  ]
 ],
 "za": [
  [
   "84",
   "https://www.sars.gov.za/wp-content/uploads/Legal/SCEA1964/Legal-LPrim-CE-Sch1P1Chpt1-to-99-Schedule-No-1-Part-1-Chapters-1-to-99.pdf#page=565"
  ],
  [
   "85",
   "https://www.sars.gov.za/wp-content/uploads/Legal/SCEA1964/Legal-LPrim-CE-Sch1P1Chpt1-to-99-Schedule-No-1-Part-1-Chapters-1-to-99.pdf#page=607"
  ],
  [
   "SARS · VAT",
   "https://www.sars.gov.za/customs-and-excise/duties-and-taxes/duties-and-taxes-for-importers/"
  ],
  [
   "2B",
   "https://www.sars.gov.za/wp-content/uploads/Legal/SCEA1964/Legal-LPrim-CE-Sch1P2B-Schedule-No-1-Part-2B.pdf#page=4"
  ],
  [
   "VPB",
   "https://www.sars.gov.za/wp-content/uploads/Ops/Policies/SC-CF-55-Goods-Declaration-External-Policy.pdf#page=27"
  ]
 ],
 "br": [
  [
   "Siscomex",
   "https://www.gov.br/pt-br/servicos/simular-o-tratamento-tributario-e-administrativo-de-importacoes?id=23564&origem=servico"
  ],
  [
   "II / IPI",
   "https://www.gov.br/siscomex/pt-br/informacoes/glossario-1"
  ],
  [
   "PIS / COFINS · Art. 7",
   "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.865compilado.htm"
  ],
  [
   "ICMS · SP",
   "https://legislacao.fazenda.sp.gov.br/Paginas/RC25533_2022.aspx"
  ],
  [
   "CBS / IBS",
   "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/dezembro/comunicado-conjunto/"
  ],
  [
   "DI / Duimp",
   "https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2025-116"
  ]
 ],
 "vn": [
  [
   "ACFTA",
   "https://vietnamtradeportal.gov.vn/kcfinder/upload/files/118_2022_ND-CP_548788.pdf#page=546"
  ],
  [
   "118/2022",
   "https://files.customs.gov.vn/CustomsCMS/TONG_CUC/2023/1/9/ND118CP2022.pdf"
  ],
  [
   "204/2025",
   "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-204-2025-qh15-ve-giam-thue-gia-tri-gia-tang-119250628082120511.htm"
  ],
  [
   "VAT",
   "https://sotuphap.tuyenquang.gov.vn/vi/tin-bai/tim-hieu-can-cu-tinh-thue-gia-tinh-thue-thoi-diem-xac-dinh-thue-thue-xuat-phuong-phap-tinh-thue-khau-tru-thue?id=153945&type=NEWS"
  ]
 ],
 "th-tax": [
  [
   "2022",
   "https://www.dfat.gov.au/trade/agreements/in-force/rcep"
  ],
  [
   "2027",
   "https://www.thaigov.go.th/en/news/166969"
  ],
  [
   "VAT",
   "https://www.rd.go.th/english/6043.html"
  ],
  [
   "RCEP",
   "https://www.dfat.gov.au/sites/default/files/rcep-schedule-of-thailand.pdf#page=160"
  ]
 ],
 "id": [
  [
   "ACFTA",
   "https://jdih.kemenkeu.go.id/api/download/ebf77dc1-1293-4f63-9add-8051813844bf/46~PMK.010~2022Per.pdf"
  ],
  [
   "PPN",
   "https://pajak.go.id/id/siaran-pers/ppn-2025-kebijakan-baru-beban-pajak-tetap-ringan-untuk-masyarakat"
  ],
  [
   "PPh 22",
   "https://jdih.kemenkeu.go.id/api/download/2b4a88f1-0b7e-430c-aba7-b44dd401765d/2025pmkeuangan051.pdf"
  ]
 ],
 "my": [
  [
   "MySST",
   "https://mysst.customs.gov.my/sst-orders/"
  ],
  [
   "SST",
   "https://www.customs.gov.my/ms/sst/Sales%20Tax/Presentation%20Sales%20Tax%20-%2017.7.2018.pdf?ID=3#page=9"
  ],
  [
   "JKDM",
   "https://ezhs.customs.gov.my/public-tariff?km=ac98a4f65a7f8594b85d98a13d29be89&tariff=UERLVkZTSHNlMzU1QW1lMjAyNjIyMTcxMQ%3D%3D"
  ]
 ]
})

Object.assign(links,{
 ca:[
  ['CBSA · 84','https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html'],
  ['CBSA · 85','https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/01/ch85-eng.html'],
  ['CBSA · D13-3-3','https://www.cbsa-asfc.gc.ca/publications/dm-md/d13/d13-3-3-eng.html'],
  ['CRA · GST','https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-imports-exports.html']
 ],
 om:[
  ['OTA · VAT','https://taxoman.gov.om/portal/documents/20126/1414820/VAT%2BTaxpayer%2BGuide%2B%28Imports%2B%26%2BExports%29.pdf/916a98dd-a618-f764-69b6-c8305ce8a8cd?t=1733169615601'],
  ['Bayan · CIF','https://www.customs.gov.om/esw/jsf/secure/esw/common/DutyCalculator.xhtml']
 ],
 ae:[['UAE · VAT · 3 / 35','https://uaelegislation.gov.ae/en/legislations/1227/download']],
 sa:[
  ['ZATCA · VAT','https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Imports-and-Exports-under-VAT-Provision.pdf'],
  ['ZATCA · 0.15%','https://zatca.gov.sa/en/MediaCenter/News/Pages/news-1282.aspx']
 ],
 ph:[
  ['BOC · PHP 50,000','https://customs.gov.ph/guidelines-on-importation/'],
  ['NIRC · §107','https://lawphil.net/statutes/repacts/ra2017/ra_10963_2017.html']
 ]
})
