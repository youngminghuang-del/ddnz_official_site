import { eastAsiaFaqUi, eastAsiaFaqGroups } from '../features/east-asia-site/homeCopy';
import { useEastAsiaHomepage, eastAsiaHomePath } from '../features/east-asia-site/homeLocale';
import { vietnameseFaqCategories, vietnameseFaqUi } from '../features/vietnamese-preview/homeCopy';
import { useVietnameseHomepage, vietnameseHomePath } from '../features/vietnamese-preview/homeLocale';
import { thaiFaqCategories, thaiFaqUi } from '../features/thai-preview/homeCopy';
import { thaiHomePath, useThaiHomepage } from '../features/thai-preview/homeLocale';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  HelpCircle,
  ReceiptText,
  Refrigerator,
  Search,
  Ship,
  Smartphone,
  Speaker,
  X,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Language } from '../i18n/translations';
import {
  HOME_FAQ_ITEMS,
  getLocalizedHomeFaqText,
  type HomeFaqCategory,
  type HomeFaqIcon,
  type HomeFaqItem,
} from '../data/homeFaqData';
import { buildQuoteHref } from '../lib/quoteLinks';
import { trackEvent } from '../lib/utils';

const localePrefix: Record<Language, string> = {
  en: '',
  zh: '/zh-cn',
  ru: '/ru',
  fr: '/fr',
  es: '/es',
  ar: '/ar',
  pt: '/pt',
  tr: '/tr',
};

const iconByKey: Record<HomeFaqIcon, React.ComponentType<{ className?: string }>> = {
  verify: BadgeCheck,
  consolidate: Boxes,
  terms: Ship,
  cost: ReceiptText,
  kitchen: Refrigerator,
  mobile: Smartphone,
  audio: Speaker,
  inspection: ClipboardCheck,
  compliance: FileCheck2,
};

const sectionCopy = {
  eyebrow: {
    en: 'Buyer decision support',
    zh: '买家决策支持',
    ru: 'Поддержка решений покупателя',
    fr: 'Aide à la décision acheteur',
    es: 'Apoyo a decisiones de compra',
    ar: 'دعم قرار المشتري',
    pt: 'Apoio à decisão do comprador',
    tr: 'Satın alma karar desteği',
  },
  title: {
    en: 'China sourcing, product & shipping questions',
    zh: '中国采购、产品与国际运输问答',
    ru: 'Вопросы о закупках, товарах и доставке из Китая',
    fr: 'Questions sur le sourcing, les produits et l’expédition depuis la Chine',
    es: 'Preguntas sobre compras, productos y envíos desde China',
    ar: 'أسئلة التوريد والمنتجات والشحن من الصين',
    pt: 'Perguntas sobre sourcing, produtos e frete da China',
    tr: 'Çin’den tedarik, ürün ve sevkiyat soruları',
  },
  subtitle: {
    en: 'Practical answers for importers buying commercial kitchen equipment, audio and mobile accessories for the Middle East, Africa and Latin America.',
    zh: '面向中东、非洲和拉美进口商，解答商用餐厨设备、音响和手机配件采购中的真实决策问题。',
    ru: 'Практические ответы для импортеров коммерческого кухонного оборудования, аудиотехники и мобильных аксессуаров на Ближнем Востоке, в Африке и Латинской Америке.',
    fr: 'Des réponses pratiques pour les importateurs d’équipements de cuisine professionnelle, d’audio et d’accessoires mobiles au Moyen-Orient, en Afrique et en Amérique latine.',
    es: 'Respuestas prácticas para importadores de equipamiento de cocina comercial, audio y accesorios móviles en Oriente Medio, África y América Latina.',
    ar: 'إجابات عملية لمستوردي معدات المطابخ التجارية والصوتيات وملحقات الهواتف في الشرق الأوسط وأفريقيا وأمريكا اللاتينية.',
    pt: 'Respostas práticas para importadores de cozinha comercial, áudio e acessórios móveis no Oriente Médio, África e América Latina.',
    tr: 'Orta Doğu, Afrika ve Latin Amerika’daki ticari mutfak, ses ve mobil aksesuar ithalatçıları için uygulamalı yanıtlar.',
  },
  searchPlaceholder: {
    en: 'Search MOQ, DDP, CIF, ice machines, UN38.3, QC…',
    zh: '搜索 MOQ、DDP、CIF、制冰机、UN38.3、质检…',
    ru: 'Поиск: MOQ, DDP, CIF, льдогенераторы, UN38.3, QC…',
    fr: 'Rechercher MOQ, DDP, CIF, machines à glaçons, UN38.3, QC…',
    es: 'Buscar MOQ, DDP, CIF, máquinas de hielo, UN38.3, QC…',
    ar: 'ابحث عن MOQ أو DDP أو CIF أو ماكينات الثلج أو UN38.3 أو الجودة…',
    pt: 'Buscar MOQ, DDP, CIF, máquinas de gelo, UN38.3, QC…',
    tr: 'MOQ, DDP, CIF, buz makinesi, UN38.3, QC ara…',
  },
  noResults: {
    en: 'No matching question yet. Try a product, shipping term or compliance document.',
    zh: '暂未找到匹配问题，可尝试搜索产品、贸易条款或合规文件。',
    ru: 'Совпадений нет. Попробуйте товар, условие поставки или документ.',
    fr: 'Aucune question correspondante. Essayez un produit, un Incoterm ou un document.',
    es: 'No hay coincidencias. Pruebe con un producto, Incoterm o documento.',
    ar: 'لا توجد نتيجة مطابقة. جرب منتجا أو شرط شحن أو مستند امتثال.',
    pt: 'Ainda não há uma pergunta correspondente. Tente um produto, termo de frete ou documento de conformidade.',
    tr: 'Eşleşen soru yok. Bir ürün, teslim şekli veya uyumluluk belgesi deneyin.',
  },
  resetSearch: {
    en: 'Show all questions',
    zh: '显示全部问题',
    ru: 'Показать все вопросы',
    fr: 'Afficher toutes les questions',
    es: 'Mostrar todas las preguntas',
    ar: 'عرض كل الأسئلة',
    pt: 'Mostrar todas as perguntas',
    tr: 'Tüm soruları göster',
  },
  ctaTitle: {
    en: 'Need a product, compliance or landed-cost plan?',
    zh: '需要产品、合规或到岸成本方案？',
    ru: 'Нужен план по товару, соответствию или полной стоимости?',
    fr: 'Besoin d’un plan produit, conformité ou coût rendu ?',
    es: '¿Necesita un plan de producto, conformidad o coste total?',
    ar: 'هل تحتاج خطة للمنتج أو الامتثال أو التكلفة النهائية؟',
    pt: 'Precisa de um plano de produto, conformidade ou custo posto?',
    tr: 'Ürün, uyumluluk veya toplam maliyet planına mı ihtiyacınız var?',
  },
  ctaDesc: {
    en: 'Send your product specifications, quantity and target market. Our Guangzhou manufacturing and export team will prepare the configuration, OEM/ODM options and quotation.',
    zh: '提供产品规格、数量及目标市场，广州制造与出口团队将为您准备配置、OEM/ODM方案与报价。',
    ru: 'Укажите товар, рынок и стадию заказа. Команда в Гуанчжоу определит вопросы поставщика, QC, консолидации и экспорта до принятия обязательств.',
    fr: 'Indiquez le produit, le marché et l’étape de commande. Notre équipe de Guangzhou définira les points fournisseur, QC, consolidation et export à résoudre avant engagement.',
    es: 'Comparta producto, mercado y etapa del pedido. Nuestro equipo de Guangzhou definirá los puntos de proveedor, QC, consolidación y exportación antes de que se comprometa.',
    ar: 'شارك المنتج والسوق ومرحلة الطلب. سيحدد فريق قوانغتشو مسائل المورد والجودة والتجميع والتصدير التي يجب حلها قبل الالتزام.',
    pt: 'Compartilhe o produto, o mercado e a fase do pedido. Nossa equipe em Guangzhou definirá os pontos de fornecedor, QC, consolidação e exportação antes do compromisso.',
    tr: 'Ürünü, hedef pazarı ve sipariş aşamasını paylaşın. Guangzhou ekibimiz taahhütten önce çözülmesi gereken tedarikçi, QC, konsolidasyon ve ihracat konularını belirler.',
  },
  ctaButton: {
    en: 'Get a wholesale quote',
    zh: '获取批发报价',
    ru: 'Начать бриф по закупке',
    fr: 'Démarrer un brief sourcing',
    es: 'Iniciar solicitud de compra',
    ar: 'ابدأ موجز التوريد',
    pt: 'Iniciar um briefing de sourcing',
    tr: 'Tedarik özeti başlat',
  },
} satisfies Record<string, Record<Language, string>>;

const categoryLabels: Record<'all' | HomeFaqCategory, Record<Language, string>> = {
  all: { en: 'All questions', zh: '全部问题', ru: 'Все вопросы', fr: 'Toutes', es: 'Todas', ar: 'كل الأسئلة', pt: 'Todas', tr: 'Tümü' },
  sourcing: { en: 'Supplier sourcing', zh: '供应商采购', ru: 'Поставщики', fr: 'Fournisseurs', es: 'Proveedores', ar: 'الموردون', pt: 'Fornecedores', tr: 'Tedarikçiler' },
  shipping: { en: 'CIF, DDP & landed cost', zh: 'CIF、DDP 与到岸成本', ru: 'CIF, DDP и стоимость', fr: 'CIF, DDP et coût rendu', es: 'CIF, DDP y coste total', ar: 'CIF وDDP والتكلفة', pt: 'CIF, DDP e custo posto', tr: 'CIF, DDP ve toplam maliyet' },
  products: { en: 'Product checks', zh: '产品核验', ru: 'Проверка товара', fr: 'Contrôles produit', es: 'Control de producto', ar: 'فحص المنتجات', pt: 'Verificação de produto', tr: 'Ürün kontrolleri' },
  quality: { en: 'QC evidence', zh: '质检证据', ru: 'QC-доказательства', fr: 'Preuves QC', es: 'Evidencia QC', ar: 'أدلة الجودة', pt: 'Evidências de QC', tr: 'QC kanıtları' },
  compliance: { en: 'Compliance', zh: '合规文件', ru: 'Соответствие', fr: 'Conformité', es: 'Conformidad', ar: 'الامتثال', pt: 'Conformidade', tr: 'Uyumluluk' },
};

function localizePath(path: string, language: Language) {
  const [pathname, hash] = path.split('#');
  return `${localePrefix[language]}${pathname}${hash ? `#${hash}` : ''}`;
}

export default function Partners() {
  const { language } = useLanguage();
  const thai = useThaiHomepage();
  const vietnamese = useVietnameseHomepage();
  const native = useEastAsiaHomepage()?.locale;
  const currentLang = native ?? (vietnamese ? 'vi' : thai ? 'th' : language);
  const label = (key: keyof typeof sectionCopy) => native ? eastAsiaFaqUi[native][key] : vietnamese ? vietnameseFaqUi[key] : thai ? thaiFaqUi[key] : sectionCopy[key][language];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | HomeFaqCategory>('all');
  const [openId, setOpenId] = useState<number | null>(null);
  const sourcingBriefHref = buildQuoteHref({
    intent: 'Product Sourcing',
    language: currentLang,
    source: 'homepage_faq_bottom',
  });

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
    return HOME_FAQ_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!normalizedQuery) return true;
      return `${getLocalizedHomeFaqText(item, 'question', currentLang)} ${getLocalizedHomeFaqText(item, 'answer', currentLang)}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    });
  }, [currentLang, searchQuery, selectedCategory]);

  const getItemHref = (item: HomeFaqItem) => {
    if (item.target.kind === 'path') return native ? eastAsiaHomePath(native,item.target.path) : vietnamese ? vietnameseHomePath(item.target.path) : thai ? thaiHomePath(item.target.path) : localizePath(item.target.path, language);
    return buildQuoteHref({
      intent: item.target.intent,
      language: currentLang,
      industry: item.target.industry,
      source: `homepage_faq_${item.id}`,
    });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setOpenId(null);
  };

  return (
    <section
      id="partners"
      dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
      aria-labelledby="faq-title"
      className="relative overflow-hidden border-t border-slate-200 bg-[var(--ddnz-surface-muted)] py-16 md:py-24"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#763c9c_32%,#c94f2f_68%,transparent)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--ddnz-purple-strong)]">
            {label('eyebrow')}
          </p>
          <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-[-0.035em] text-[var(--ddnz-ink)] md:text-5xl">
            {label('title')}
          </h2>
          <p id="faq-subtitle" className="mx-auto mt-5 max-w-3xl text-sm font-medium leading-7 text-slate-600 md:text-base">
            {label('subtitle')}
          </p>
        </header>

        <div className="mx-auto mt-10 max-w-5xl space-y-5">
          <div className="relative flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_14px_35px_rgba(16,36,63,0.08)]">
            <Search className="ms-3.5 h-5 w-5 shrink-0 text-[var(--ddnz-purple)]" aria-hidden="true" />
            <input
              id="faq-search-input"
              name="faq-search"
              type="search"
              autoComplete="off"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                if (event.target.value.trim()) {
                  setSelectedCategory('all');
                  setOpenId(null);
                }
              }}
              aria-label={label('searchPlaceholder')}
              placeholder={label('searchPlaceholder')}
              className="min-h-11 w-full border-none bg-transparent pe-3 text-sm font-semibold text-slate-800 outline-none placeholder:font-medium placeholder:text-slate-400 focus-visible:ring-0 md:text-base"
            />
            {searchQuery && (
              <button
                id="faq-search-clear"
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={label('resetSearch')}
                className="me-1 grid min-h-11 min-w-11 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2" aria-label={native ? (native==='ja'?'質問の分類':'질문 분류') : vietnamese ? 'Nhóm câu hỏi' : thai ? 'หมวดคำถาม' : 'FAQ categories'}>
            {(Object.keys(categoryLabels) as Array<'all' | HomeFaqCategory>).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  id={`faq-filter-${category}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setOpenId(null);
                  }}
                  className={`min-h-10 rounded-full border px-4 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] focus-visible:ring-offset-2 md:text-sm ${
                    active
                      ? 'border-[var(--ddnz-purple)] bg-[var(--ddnz-purple)] text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-[var(--ddnz-purple)] hover:text-[var(--ddnz-purple-strong)]'
                  }`}
                >
                  {native ? eastAsiaFaqGroups[native][category] : vietnamese ? vietnameseFaqCategories[category] : thai ? thaiFaqCategories[category] : categoryLabels[category][language]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-5xl space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.length ? (
              filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                const Icon = iconByKey[item.icon];
                return (
                  <motion.article
                    key={item.id}
                    id={`faq-item-${item.id}`}
                    layout="position"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className={`overflow-hidden rounded-2xl border bg-white transition ${
                      isOpen
                        ? 'border-[var(--ddnz-purple)] shadow-[0_18px_42px_rgba(99,43,137,0.11)]'
                        : 'border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md'
                    }`}
                  >
                    <h3>
                      <button
                        id={`faq-trigger-${item.id}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => {
                          const nextOpenId = isOpen ? null : item.id;
                          setOpenId(nextOpenId);
                          if (nextOpenId) {
                            trackEvent('faq_question_open', {
                              faq_id: item.id,
                              faq_category: item.category,
                              faq_language: currentLang,
                            });
                          }
                        }}
                        className="flex w-full items-start justify-between gap-4 p-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ddnz-purple)] md:p-6"
                      >
                        <span className="flex min-w-0 items-start gap-4">
                          <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition ${isOpen ? 'bg-[var(--ddnz-purple)] text-white' : 'bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple-strong)]'}`}>
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="pt-1 text-sm font-black leading-6 text-[var(--ddnz-ink)] md:text-base">
                            <span className="me-2 font-mono text-[10px] tracking-[0.15em] text-[var(--ddnz-coral)]">{String(item.id).padStart(2, '0')}</span>
                            {getLocalizedHomeFaqText(item, 'question', currentLang)}
                          </span>
                        </span>
                        <span className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-50 text-slate-500 transition ${isOpen ? 'rotate-180 bg-[var(--ddnz-purple-soft)] text-[var(--ddnz-purple)]' : ''}`}>
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                        >
                          <div className="border-t border-slate-100 px-5 pb-6 pt-5 md:px-6">
                            <div className="sm:ms-[60px]">
                              <p className="max-w-3xl text-sm font-medium leading-7 text-slate-600">
                                {getLocalizedHomeFaqText(item, 'answer', currentLang)}
                              </p>
                              <Link
                                to={getItemHref(item)}
                                reloadDocument={vietnamese || thai}
                                hrefLang={(vietnamese || thai) && !getItemHref(item).startsWith('/' + currentLang + '/') ? 'en' : undefined}
                                data-analytics-tracked="true"
                                onClick={() => trackEvent('faq_answer_cta_click', {
                                  faq_id: item.id,
                                  faq_category: item.category,
                                  faq_target: item.target.kind,
                                })}
                                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--ddnz-purple)] px-4 py-2.5 text-sm font-black text-[var(--ddnz-purple-strong)] transition hover:bg-[var(--ddnz-purple-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] focus-visible:ring-offset-2"
                              >
                                {getLocalizedHomeFaqText(item, 'cta', currentLang)}
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm"
              >
                <HelpCircle className="mx-auto h-11 w-11 text-slate-300" aria-hidden="true" />
                <p className="mx-auto mt-4 max-w-lg text-sm font-semibold leading-6 text-slate-500">
                  {label('noResults')}
                </p>
                <button
                  id="faq-reset-btn"
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 min-h-11 rounded-xl bg-[var(--ddnz-purple)] px-5 py-2.5 text-sm font-black text-white transition hover:bg-[var(--ddnz-purple-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ddnz-purple)] focus-visible:ring-offset-2"
                >
                  {label('resetSearch')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl bg-[var(--ddnz-ink)] p-7 text-white shadow-[0_24px_60px_rgba(16,36,63,0.18)] md:p-9"
        >
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#763c9c,#c94f2f,#f28a55)]" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="text-xl font-black tracking-[-0.025em] md:text-2xl">{label('ctaTitle')}</h3>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-300">{label('ctaDesc')}</p>
            </div>
            <Link
              id="faq-contact-btn"
              to={sourcingBriefHref}
              reloadDocument={vietnamese || thai}
              data-analytics-tracked="true"
              onClick={() => trackEvent('faq_cta_click', { location: 'homepage_faq_section', lead_goal: 'Product Sourcing' })}
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--ddnz-coral)] px-6 py-3 text-sm font-black text-white shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-[var(--ddnz-coral-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ddnz-ink)] md:w-auto"
            >
              {label('ctaButton')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
