import type { Language } from '../../i18n/translations';
import { companyCopy } from './copy';
import { thaiCompanyCopy } from './thaiCompanyCopy';

export type RegistrationLocale = Language | 'th' | 'vi' | 'ja' | 'ko';
type RegistrationCopy = {
  heading:string; image:string; open:string; close:string; title:string; date:string; documentLanguage:string;
  translated:string; original:string; swipe:string; region:string; order:string; originalImage:string;
  note:string; openOriginal:string; source:string;
  labels:readonly [string,string,string,string,string,string,string,string,string,string];
  blank:string; masked:string; companyType:string; authority:string; status:string;
};
function companyLabels(locale:Language|'th') {
  const {records,image,source,note} = locale==='th' ? thaiCompanyCopy : companyCopy[locale];
  return {heading:records,image,source,note};
}

export const registrationCopy: Record<RegistrationLocale, RegistrationCopy> = {
 ja:{
  heading:'企業登録情報を確認', image:'中国の企業登録情報', open:'日本語訳を見る', close:'日本語訳を閉じる',
  title:'企業登録情報', date:'参照用日本語訳 · 中国語原本の取得日 2026年9月29日',
  documentLanguage:'書類の言語', translated:'日本語訳', original:'中国語原本', swipe:'横にスクロールすると全項目が見られます。',
  region:'横スクロール可能な登録書類', order:'原本と同じ順序の翻訳', originalImage:'中国語の登録書類原本',
  note:'登記内容は中国語原本をご確認ください。', openOriginal:'中国語原本の画像を開く',
  source:'出典：中国の国家企業信用情報公示システム。取得日 2026年9月29日。',
  labels:['統一社会信用コード','企業名','登録番号','法定代表者','法人形態','設立日','登録資本金','承認日','登録機関','登録状態'],
  blank:'原本では空欄', masked:'氏名を非表示', companyType:'有限責任会社（個人出資または個人支配）',
  authority:'広州市白雲区市場監督管理局', status:'原本記載では営業中',
 },
 ko:{
  heading:'기업 등록 정보 보기', image:'중국 기업 등록 정보', open:'한국어 번역 보기', close:'한국어 번역 닫기',
  title:'기업 등록 정보', date:'참고용 한국어 번역 · 중국어 원본 조회일 2026년 9월 29일',
  documentLanguage:'서류 언어', translated:'한국어 번역', original:'중국어 원본', swipe:'가로로 밀어 전체 항목을 볼 수 있습니다.',
  region:'가로로 스크롤할 수 있는 등록 서류', order:'원본과 동일한 항목 순서의 번역', originalImage:'중국어 원본 등록 서류',
  note:'등록 정보는 중국어 원본에서 확인하세요.', openOriginal:'중국어 원본 이미지 열기',
  source:'출처: 중국 국가기업신용정보공시시스템. 조회일 2026년 9월 29일.',
  labels:['통일사회신용코드','기업명','등록번호','법정대표자','법인 유형','설립일','등록자본금','승인일','등록기관','등록 상태'],
  blank:'원본에서 공란', masked:'이름 가림', companyType:'유한책임회사(개인 출자 또는 지배)',
  authority:'광저우시 바이윈구 시장감독관리국', status:'원본상 영업 중',
 },
 en:{
  ...companyLabels('en'),open:'English translation',close:'Close English translation',title:'Registration record',
  date:'English reference translation · Chinese registry extract dated 29 September 2026',
  documentLanguage:'Document language',translated:'English reference',original:'Chinese original',
  swipe:'Swipe across to view all columns.',region:'Registration document. Scroll to read the full document.',
  order:'English reference translation in original field order',originalImage:'Original watermarked Chinese registration extract',
  openOriginal:'Open original Chinese image',
  labels:['Unified Social Credit Code','Company name','Registration number','Legal representative','Company type','Date of incorporation','Registered capital','Approval date','Registration authority','Registration status'],
  blank:'Blank in this extract',masked:'Name masked',companyType:'Limited liability company (invested in or controlled by individuals)',
  authority:'Baiyun District Administration for Market Regulation, Guangzhou',status:'Active (as shown in the extract)',
 },
 zh:{
  ...companyLabels('zh'),open:'查看登记信息',close:'关闭登记信息',title:'企业登记信息',
  date:'中文登记摘录 · 截图日期为 2026 年 9 月 29 日',documentLanguage:'文件语言',
  translated:'中文字段',original:'中文原图',swipe:'横向滑动查看完整字段。',region:'可横向滚动的企业登记信息',
  order:'按原图顺序排列的登记字段',originalImage:'带水印的中文企业登记原图',openOriginal:'打开中文原图',
  labels:['统一社会信用代码','企业名称','注册号','法定代表人','类型','成立日期','注册资本','核准日期','登记机关','登记状态'],
  blank:'原摘录留空',masked:'姓名已遮挡',companyType:'有限责任公司（自然人投资或控股）',
  authority:'广州市白云区市场监督管理局',status:'存续（以该摘录记载为准）',
 },
 es:{
  ...companyLabels('es'),open:'Ver traducción al español',close:'Cerrar la traducción',title:'Registro mercantil',
  date:'Traducción de referencia · Extracto chino del 29 de septiembre de 2026',
  documentLanguage:'Idioma del documento',translated:'Traducción al español',original:'Original en chino',
  swipe:'Deslice horizontalmente para ver todas las columnas.',region:'Registro mercantil con desplazamiento horizontal',
  order:'Traducción en el orden del original',originalImage:'Extracto original en chino con marca de agua',openOriginal:'Abrir la imagen original en chino',
  labels:['Código unificado de crédito social','Nombre legal registrado','Número de registro','Representante legal','Tipo de sociedad','Fecha de constitución','Capital social registrado','Fecha de aprobación','Autoridad registral','Estado registral'],
  blank:'En blanco en el extracto',masked:'Nombre oculto',companyType:'Sociedad de responsabilidad limitada (inversión o control de personas físicas)',
  authority:'Administración de Regulación del Mercado del distrito de Baiyun, Guangzhou',status:'Activa según el extracto',
 },
 fr:{
  ...companyLabels('fr'),open:'Voir la traduction française',close:'Fermer la traduction',title:'Fiche d’immatriculation',
  date:'Traduction indicative · Extrait chinois du 29 septembre 2026',
  documentLanguage:'Langue du document',translated:'Traduction française',original:'Original en chinois',
  swipe:'Faites défiler horizontalement pour afficher toutes les colonnes.',region:'Fiche d’immatriculation à défilement horizontal',
  order:'Traduction dans l’ordre de l’original',originalImage:'Extrait original chinois filigrané',openOriginal:'Ouvrir l’image originale en chinois',
  labels:['Code unifié de crédit social','Dénomination enregistrée','Numéro d’immatriculation','Représentant légal','Forme juridique','Date de constitution','Capital social inscrit','Date d’approbation','Autorité d’immatriculation','Statut au registre'],
  blank:'Champ vide dans l’extrait',masked:'Nom masqué',companyType:'Société à responsabilité limitée (investissement ou contrôle de personnes physiques)',
  authority:'Administration de la régulation du marché du district de Baiyun, Guangzhou',status:'Active selon l’extrait',
 },
 ru:{
  ...companyLabels('ru'),open:'Посмотреть перевод на русский',close:'Закрыть перевод',title:'Регистрационная выписка',
  date:'Справочный перевод · Китайская выписка от 29 сентября 2026 г.',
  documentLanguage:'Язык документа',translated:'Перевод на русский',original:'Китайский оригинал',
  swipe:'Прокрутите по горизонтали, чтобы увидеть все столбцы.',region:'Регистрационная выписка с горизонтальной прокруткой',
  order:'Перевод в порядке полей оригинала',originalImage:'Китайский оригинал выписки с водяным знаком',openOriginal:'Открыть изображение китайского оригинала',
  labels:['Единый код общественного кредита','Зарегистрированное наименование','Регистрационный номер','Законный представитель','Организационно-правовая форма','Дата учреждения','Зарегистрированный капитал','Дата утверждения','Регистрирующий орган','Статус регистрации'],
  blank:'Поле не заполнено',masked:'Имя скрыто',companyType:'Общество с ограниченной ответственностью (с участием или под контролем физических лиц)',
  authority:'Управление по регулированию рынка района Байюнь, Гуанчжоу',status:'Действующая по данным выписки',
 },
 ar:{
  ...companyLabels('ar'),open:'عرض الترجمة العربية',close:'إغلاق الترجمة',title:'بيانات تسجيل الشركة',
  date:'ترجمة للاطلاع · مستخرج صيني بتاريخ 29 سبتمبر 2026',
  documentLanguage:'لغة المستند',translated:'الترجمة العربية',original:'الأصل الصيني',
  swipe:'مرّر أفقيًا لعرض جميع الأعمدة.',region:'بيانات تسجيل الشركة، قابلة للتمرير الأفقي',
  order:'الترجمة بترتيب حقول المستند الأصلي',originalImage:'صورة المستخرج الصيني الأصلي بعلامة مائية',openOriginal:'فتح صورة الأصل الصيني',
  labels:['رمز الائتمان الاجتماعي الموحد','الاسم القانوني المسجّل','رقم التسجيل','الممثل القانوني','الشكل القانوني','تاريخ التأسيس','رأس المال المسجّل','تاريخ الموافقة','جهة التسجيل','حالة التسجيل'],
  blank:'الحقل فارغ في المستخرج',masked:'الاسم محجوب',companyType:'شركة ذات مسؤولية محدودة (يستثمر فيها أشخاص طبيعيون أو يسيطرون عليها)',
  authority:'إدارة تنظيم السوق في حي باييون، قوانغتشو',status:'قائمة وفقًا للمستخرج',
 },
 pt:{
  ...companyLabels('pt'),open:'Ver tradução em português',close:'Fechar tradução',title:'Ficha de registro empresarial',
  date:'Tradução de referência · Extrato chinês de 29 de setembro de 2026',
  documentLanguage:'Idioma do documento',translated:'Tradução em português',original:'Original em chinês',
  swipe:'Deslize na horizontal para ver todas as colunas.',region:'Registo empresarial com rolagem horizontal',
  order:'Tradução na ordem dos campos do original',originalImage:'Extrato original chinês com marca-d’água',openOriginal:'Abrir a imagem original em chinês',
  labels:['Código unificado de crédito social','Denominação social registrada','Número de registro','Representante legal','Tipo de sociedade','Data de constituição','Capital social registrado','Data de aprovação','Autoridade de registro','Estado do registro'],
  blank:'Campo em branco no extrato',masked:'Nome ocultado',companyType:'Sociedade de responsabilidade limitada (com investimento ou controle de pessoas físicas)',
  authority:'Administração de Regulação do Mercado do distrito de Baiyun, Guangzhou',status:'Em atividade segundo o extrato',
 },
 tr:{
  ...companyLabels('tr'),open:'Türkçe çeviriyi görüntüle',close:'Çeviriyi kapat',title:'Şirket tescil kaydı',
  date:'Bilgilendirme amaçlı çeviri · 29 Eylül 2026 tarihli Çince kayıt örneği',
  documentLanguage:'Belge dili',translated:'Türkçe çeviri',original:'Çince asıl belge',
  swipe:'Tüm sütunları görmek için yatay kaydırın.',region:'Yatay kaydırılabilir şirket tescil kaydı',
  order:'Asıl belgedeki alan sırasına göre çeviri',originalImage:'Filigranlı Çince tescil kaydı',openOriginal:'Çince asıl belgenin görselini aç',
  labels:['Birleşik sosyal kredi kodu','Tescilli şirket unvanı','Tescil numarası','Yasal temsilci','Şirket türü','Kuruluş tarihi','Tescilli sermaye','Onay tarihi','Tescil kurumu','Tescil durumu'],
  blank:'Kayıt örneğinde boş',masked:'Ad gizlenmiştir',companyType:'Limited şirket (gerçek kişilerin yatırımı veya kontrolü altında)',
  authority:'Guangzhou Baiyun İlçesi Piyasa Düzenleme İdaresi',status:'Kayıt örneğine göre faal',
 },
 th:{
  ...companyLabels('th'),open:'ดูคำแปลภาษาไทย',close:'ปิดคำแปล',title:'ข้อมูลทะเบียนบริษัท',
  date:'คำแปลเพื่อใช้อ้างอิง · ภาพเอกสารภาษาจีนวันที่ 29 กันยายน 2026',
  documentLanguage:'ภาษาของเอกสาร',translated:'คำแปลภาษาไทย',original:'ต้นฉบับภาษาจีน',
  swipe:'เลื่อนแนวนอนเพื่อดูทุกคอลัมน์',region:'เอกสารทะเบียนบริษัทที่เลื่อนดูแนวนอนได้',
  order:'คำแปลตามลำดับช่องในต้นฉบับ',originalImage:'ภาพเอกสารทะเบียนบริษัทภาษาจีนพร้อมลายน้ำ',openOriginal:'เปิดภาพต้นฉบับภาษาจีน',
  labels:['รหัสเครดิตสังคมแบบรวม','ชื่อบริษัทที่จดทะเบียน','เลขทะเบียน','ผู้แทนตามกฎหมาย','ประเภทบริษัท','วันที่จัดตั้ง','ทุนจดทะเบียน','วันที่อนุมัติ','หน่วยงานทะเบียน','สถานะทะเบียน'],
  blank:'เว้นว่างในเอกสาร',masked:'ปิดบังชื่อแล้ว',companyType:'บริษัทจำกัด (ลงทุนหรือควบคุมโดยบุคคลธรรมดา)',
  authority:'สำนักงานกำกับดูแลตลาดเขตไป๋อวิ๋น เมืองกว่างโจว',status:'ยังดำเนินกิจการตามเอกสาร',
 },
 vi:{
  heading:'Hồ sơ đăng ký doanh nghiệp',image:'Ảnh hồ sơ đăng ký doanh nghiệp',open:'Bản dịch tiếng Việt',close:'Đóng bản dịch',
  title:'Hồ sơ đăng ký doanh nghiệp',date:'Bản dịch tham khảo · Trích lục tiếng Trung ngày 29/09/2026',
  documentLanguage:'Ngôn ngữ hồ sơ',translated:'Bản dịch tiếng Việt',original:'Bản gốc tiếng Trung',
  swipe:'Vuốt ngang để xem đủ các cột.',region:'Hồ sơ đăng ký có thể cuộn ngang',
  order:'Bản dịch tiếng Việt theo thứ tự trường gốc',originalImage:'Ảnh gốc trích lục tiếng Trung có hình mờ',
  note:'Đối chiếu với hồ sơ gốc tiếng Trung nếu có khác biệt.',openOriginal:'Mở ảnh gốc tiếng Trung',
  source:'Thông tin theo hồ sơ đăng ký tại Trung Quốc vào ngày ghi trên tài liệu.',
  labels:['Mã tín dụng xã hội thống nhất','Tên doanh nghiệp','Số đăng ký','Người đại diện theo pháp luật','Loại hình','Ngày thành lập','Vốn đăng ký','Ngày phê duyệt','Cơ quan đăng ký','Tình trạng đăng ký'],
  blank:'Để trống trong bản trích lục',masked:'Tên đã được che',companyType:'Công ty trách nhiệm hữu hạn do cá nhân góp vốn hoặc kiểm soát',
  authority:'Cơ quan Quản lý thị trường quận Bạch Vân, Quảng Châu',status:'Đang hoạt động theo bản trích lục',
 },
};
