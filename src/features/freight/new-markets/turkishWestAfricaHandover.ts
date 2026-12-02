import type { HandoverCopy } from './chineseWestAfricaHandover';

export const turkishWestAfricaHandover: Partial<Record<string, HandoverCopy>> = {
  'ivory-coast': {
    title: 'Çin’den Fildişi Sahili’ne konteyner taşımacılığı',
    subtitle: 'Abidjan’daki deponuza stok mu getiriyorsunuz? Limandan kendi aracınızla çekim ile depoya teslimi karşılaştırırken boşaltma ve boş konteyner iadesini de hesaba katın.',
    description: 'Çin’den Fildişi Sahili’ne navlun teklifi alın. Abidjan’da limandan konteyner çekimi ve depoya teslimi, boşaltma ve boş konteyner iadesiyle karşılaştırın.',
    compareTitle: 'İki teklifi de yük depoya girene kadar hesaplayın',
    compareText: 'İki seçenek için aynı yük listesini, depo adresini ve son kabul tarihini kullanın. Konteyneri kendi aracınızla çekecekseniz liman masraflarına kamyonu, olası beklemeyi, boşaltmayı ve boş konteyner iadesini ekleyin. Depoya teslim teklifinde bu işlerden hangilerinin fiyata dahil olduğunu ayrı ayrı sorun.',
    preparationTitle: 'Abidjan’daki depo ve nakliyeciye sorulacaklar',
    preparationIntro: 'Depo sorumlusuyla kabul saatini ve boşaltma koşullarını konuşun. Nakliyeciye araç ayırtmadan önce terminali ve yükü teslim almaya yetkili kişiyi netleştirin.',
    checks: [
      'Çin’deki tedarikçi adreslerini ve her birinin yükü hazırlayacağı tarihi bildirin. Koli işaretlerini, palet sayısını ve brüt ağırlıkları aynı listede gösterin.',
      'İthalatçıyla fatura ve koli listesindeki alıcı, ürün ve miktar bilgilerini karşılaştırın. Yükün çekilebilir olduğu tarihi ve terminal randevusunu yerel acenteyle teyit edin.',
      'Deponun kamyon girişini, boşaltma saatini ve forklift kapasitesini belirtin. En ağır kasayı listeye yazın. Depoya konteynerli araç giremiyorsa başka araca yükleme seçeneğini fiyatlandırın.',
      'Boş konteynerin nereye ve ne zamana kadar iade edileceğini sorun. Terminalde veya depoda bekleme olursa ücretin nasıl hesaplanacağını öğrenin.',
    ],
    arrivalTitle: 'Çekim randevusunu deponun kabul saatine göre alın',
    arrivalText: 'Yükün çekime hazır olduğunu acenteden teyit ettikten sonra sürücü, depo sorumlusu ve boşaltma ekibiyle aynı saati paylaşın. Depo konteyneri boşaltırken koli adedini stok listesiyle karşılaştırsın. Eksik veya hasarlı koli varsa sürücü ayrılmadan teslim belgesine kaydedin.',
    photosTitle: 'Konteyner yükleme ve depo kabulü için örnek fotoğraflar',
    photos: [
      { file: 'ru-container-origin', width: 760, height: 428, alt: 'Kapısının yanında forklift bulunan yüklü konteyner', caption: 'En ağır kasayı boşaltmadan önce kontrol edin', detail: 'Kasanın dış ölçülerini ve brüt ağırlığını depoya bildirin. Boşaltmada kullanılacak ekipmanın kapasitesini teyit edin.' },
      { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%', alt: 'Konteyner içinde istiflenmiş farklı boyutlarda karton koliler', caption: 'Kolileri sipariş listesiyle eşleştirin', detail: 'Depo ekibine koli işaretlerini önceden gönderin. Sayımda eksik çıkan ürünleri teslim belgesine yazın.' },
      { file: 'ru-unloading-reference', width: 760, height: 553, alt: 'Konteyner ile kapalı kasa araç arasında paket taşıyan görevliler', caption: 'Depoya uygun araçla son taşıma', detail: 'Konteynerli araç adrese giremiyorsa yükün başka araca nerede aktarılacağını ve aktarma ücretini sorun.' },
    ],
    quoteTitle: 'Abidjan’da nerede teslim alacağınıza göre teklif isteyin',
    quoteNotes: 'Abidjan’da terminalden çekim ile belirttiğimiz depoya teslimi karşılaştırın. Terminal, yerel kamyon, bekleme, boşaltma ve boş konteyner iadesini ayrı kalemlerde belirtin.',
    options: [
      { label: 'Abidjan’da terminalden çekim teklifi alın', detail: 'Yerel kamyonunuzu siz ayarlayacaksanız yükün çekim zamanı, sürücü yetkisi ve boş konteynerin iade noktası teklifte yazsın.', destination: 'Fildişi Sahili · Abidjan terminalinden çekim', notes: 'Abidjan’da yerel aracımızla konteyner çekimi için teklif verin. Terminali, teslim yetkisi için gerekli bilgileri, randevu koşullarını ve boş konteyner iade yerini belirtin.' },
      { label: 'Abidjan’da depoya teslim teklifi alın', detail: 'Depo adresini, araç giriş koşullarını ve boşaltma ekipmanını bildirin. Yük başka araca aktarılacaksa ücretini ayrı isteyin.', destination: 'Fildişi Sahili · Abidjan deposuna teslim', notes: 'Abidjan’da belirtilen depoya kadar teklif verin. Terminalden çekim, yerel taşıma, varsa aktarma, bekleme, boşaltma ve boş konteyner iadesini ayrı ayrı fiyatlandırın.' },
    ],
  },
  togo: {
    title: 'Çin’den Togo’ya yük taşımacılığı ve Lomé’de teslim',
    subtitle: 'Alıcınız yükü Lomé’de mi teslim alacak, yoksa yük başka bir ülkeye mi gidecek? Son teslim şehrini ve her etapta yükü kimin devralacağını belirtin.',
    description: 'Çin’den Togo’ya yük taşıma teklifi alın. Lomé’de yerel teslim alma veya başka ülkeye devam taşıması için son alıcıyı, devir noktasını ve etapları belirtin.',
    compareTitle: 'Lomé’nin taşıma planındaki yerini belirleyin',
    compareText: 'Yük Togo’da kalacaksa alıcının Lomé’de nerede ve kimden teslim alacağını yazın. Başka ülkeye gidecek yük için önce acenteden güzergâhı ve gerekli belgeleri değerlendirmesini isteyin. Devam taşıması mümkünse liman sonrası devir noktasını ve her etabın ücretini ayrı ayrı isteyin.',
    preparationTitle: 'Çin’de yük birleştirilmeden önce kolileri varış yerine göre işaretleyin',
    preparationIntro: 'Birden fazla fabrikanın siparişi birlikte yüklenecekse Lomé’de kalacak koliler ile sonraki araca yüklenecek koliler için ayrı listeler hazırlayın.',
    checks: [
      'Her koliye sipariş numarasını, son varış şehrini ve alıcının adını yazın. Koli adedini ve brüt ağırlığı varış yeri bazında toplayın.',
      'Togo’da kalan yük için yerel teslim alacak kişiyi bildirin. Devam yükü için ülke, şehir, adres ve nihai alıcı bilgilerini gönderin.',
      'Aktarma öncesinde yükün hangi araçla gideceğini ve gerekli belgeleri kimin kontrol edeceğini acenteye sorun. Bu bilgileri yükün türü ve planlanan tarih için teyit edin.',
      'Lomé’de parti ayrılacaksa ayırma, depolama ve yeniden yükleme ücretlerini ayrı satırlarda isteyin. Her partiyi kimin teslim alacağını ve imzalayacağını belirtin.',
    ],
    arrivalTitle: 'Sonraki araç hareket etmeden yük devrini kaydedin',
    arrivalText: 'Lomé’de teslim alan görevli ile sonraki sürücü koli işaretlerini ve adedi birlikte saysın. Hasarlı veya eksik paket varsa devir tutanağına işleyin. Son alıcıya hangi partinin hangi araçla yola çıktığını bildirin ve teslim belgesini kimin göndereceğini önceden kararlaştırın.',
    photosTitle: 'Yükün ayrılması, devri ve sayımı için örnek fotoğraflar',
    photos: [
      { file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%', alt: 'Konteyner içinde ahşap kasalar ve sabitlenmiş paletli yük', caption: 'Kolileri son teslim noktasına göre ayırın', detail: 'Yerel ve devam yüklerinin işaretleri ayrı olsun. Boşaltmada önce alınması gereken kolileri listeye yazın.' },
      { file: 'tm-staged-cargo', width: 760, height: 575, alt: 'Üstü kapalı çalışma alanında bekleyen ahşap kasalar ve paketler', caption: 'Bir sonraki araç gelmeden sayımı hazırlayın', detail: 'Parti listesini iki ekibe de verin. Araç geldiğinde hangi paketlerin kime devredildiğini kaydedin.' },
      { file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%', alt: 'Karton kolilerin yanında barkod okuyucu kullanan görevli', caption: 'Devir kaydını nihai alıcıyla paylaşın', detail: 'Koli numaralarını teslim kaydına ekleyin. Nihai alıcı kendi sayımını bu kayıtla karşılaştırabilsin.' },
    ],
    quoteTitle: 'Lomé’de teslim veya devam taşıması için teklif isteyin',
    quoteNotes: 'Lomé’de yerel teslim alma ile başka ülkeye devam taşıması seçeneklerini değerlendirin. Devir noktası, nihai alıcı ve her etabın fiyatını ayrı belirtin.',
    options: [
      { label: 'Lomé’de teslim alma teklifi alın', detail: 'Yükü Togo’daki alıcı veya temsilcisi teslim alacaksa ilgili kişinin iletişim bilgilerini ve tercih edilen teslim noktasını gönderin.', destination: 'Togo · Lomé’de yerel teslim alma', notes: 'Lomé’de yerel teslim alma için teklif verin. Boşaltma terminalini, yükü teslim alma koşullarını, devir noktasını ve yerel masrafları belirtin.' },
      { label: 'Lomé üzerinden devam taşımasını değerlendirin', detail: 'Son ülkeyi, şehri ve alıcıyı belirtin. Lomé’de kalacak kolileri ve sonraki taşıyıcıya devredilecek kolileri ayrı listeleyin.', destination: 'Lomé üzerinden · devam taşıması değerlendirmesi', notes: 'Lomé sonrasında taşımanın uygunluğunu değerlendirin. Güzergâhı ve gerekli belgeleri acenteyle teyit edin. Ayrıştırma, araç değişimi ve nihai teslimi ayrı kalemler halinde fiyatlandırın.' },
    ],
  },
};
