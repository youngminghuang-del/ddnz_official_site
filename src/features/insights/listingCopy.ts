import type { ArticleLocale } from '../../lib/notionArticleRouting';
import type { SiteArticleLocale } from './listingData';

export const articleLanguages: Record<ArticleLocale, string> = {
  en: 'English', 'zh-cn': '中文', ru: 'Русский', fr: 'Français', es: 'Español', ar: 'العربية',
  pt: 'Português', tr: 'Türkçe', th: 'ไทย', pl: 'Polski', id: 'Bahasa Indonesia',
};

type Copy = [
  all: string, products: string, orders: string, freight: string, compliance: string, markets: string,
  search: string, allLanguages: string, results: string, previous: string, next: string,
  page: string, empty: string, reset: string,
];

const copy: Record<SiteArticleLocale, Copy> = {
  zh: ['全部文章', '产品选型', '供应商与订单', '运输与交付', '合规与清关', '市场与运价', '搜索文章', '全部语言', '文章', '上一页', '下一页', '页码', '没有符合条件的文章。', '清除筛选'],
  en: ['All articles', 'Product guides', 'Suppliers & orders', 'Freight & delivery', 'Customs & compliance', 'Markets & rates', 'Search articles', 'All languages', 'Articles', 'Previous', 'Next', 'Page', 'No articles match these filters.', 'Clear filters'],
  ru: ['Все статьи', 'Выбор товара', 'Поставщики и заказы', 'Перевозка и доставка', 'Таможня и требования', 'Рынки и ставки', 'Поиск статей', 'Все языки', 'Статьи', 'Назад', 'Далее', 'Страница', 'Статьи не найдены.', 'Сбросить фильтры'],
  fr: ['Tous les articles', 'Choix des produits', 'Fournisseurs et commandes', 'Fret et livraison', 'Douane et conformité', 'Marchés et tarifs', 'Rechercher un article', 'Toutes les langues', 'Articles', 'Précédente', 'Suivante', 'Page', 'Aucun article ne correspond aux filtres.', 'Effacer les filtres'],
  es: ['Todos los artículos', 'Selección de productos', 'Proveedores y pedidos', 'Transporte y entrega', 'Aduanas y normativa', 'Mercados y tarifas', 'Buscar artículos', 'Todos los idiomas', 'Artículos', 'Anterior', 'Siguiente', 'Página', 'Ningún artículo coincide con los filtros.', 'Borrar filtros'],
  ar: ['كل المقالات', 'اختيار المنتجات', 'الموردون والطلبات', 'الشحن والتسليم', 'الجمارك والامتثال', 'الأسواق والأسعار', 'ابحث في المقالات', 'جميع اللغات', 'المقالات', 'السابق', 'التالي', 'الصفحة', 'لا توجد مقالات تطابق عوامل التصفية.', 'مسح عوامل التصفية'],
  pt: ['Todos os artigos', 'Seleção de produtos', 'Fornecedores e pedidos', 'Frete e entrega', 'Alfândega e conformidade', 'Mercados e tarifas', 'Pesquisar artigos', 'Todos os idiomas', 'Artigos', 'Anterior', 'Seguinte', 'Página', 'Nenhum artigo corresponde aos filtros.', 'Limpar filtros'],
  tr: ['Tüm makaleler', 'Ürün seçimi', 'Tedarikçiler ve siparişler', 'Taşıma ve teslimat', 'Gümrük ve uygunluk', 'Piyasalar ve navlun', 'Makale ara', 'Tüm diller', 'Makaleler', 'Önceki', 'Sonraki', 'Sayfa', 'Filtrelere uyan makale bulunamadı.', 'Filtreleri temizle'],
  th: ['บทความทั้งหมด', 'การเลือกสินค้า', 'ซัพพลายเออร์และคำสั่งซื้อ', 'ขนส่งและส่งมอบ', 'ศุลกากรและข้อกำหนด', 'ตลาดและค่าระวาง', 'ค้นหาบทความ', 'ทุกภาษา', 'บทความ', 'ก่อนหน้า', 'ถัดไป', 'หน้า', 'ไม่พบบทความที่ตรงกับตัวกรอง', 'ล้างตัวกรอง'],
  vi: ['Tất cả bài viết', 'Chọn sản phẩm', 'Nhà cung cấp và đơn hàng', 'Vận chuyển và giao hàng', 'Hải quan và tuân thủ', 'Thị trường và cước', 'Tìm bài viết', 'Tất cả ngôn ngữ', 'Bài viết', 'Trang trước', 'Trang sau', 'Trang', 'Không tìm thấy bài viết phù hợp.', 'Xóa bộ lọc'],
  ja: ['すべての記事', '製品選び', '仕入先と発注', '輸送と納品', '通関と規制', '市場と運賃', '記事を検索', 'すべての言語', '記事', '前へ', '次へ', 'ページ', '条件に一致する記事はありません。', '絞り込みを解除'],
  ko: ['전체 글', '제품 선택', '공급업체와 발주', '운송과 납품', '통관과 규정', '시장과 운임', '글 검색', '모든 언어', '글', '이전', '다음', '페이지', '조건에 맞는 글이 없습니다.', '필터 초기화'],
};

export function listingCopy(locale: SiteArticleLocale) {
  const [all, products, orders, freight, compliance, markets, search, allLanguages, results, previous, next, page, empty, reset] = copy[locale];
  return { all, topics: { products, orders, freight, compliance, markets }, search, allLanguages, results, previous, next, page, empty, reset };
}
