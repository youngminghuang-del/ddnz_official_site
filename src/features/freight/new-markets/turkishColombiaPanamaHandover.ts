import type { HandoverCopy } from './chineseWestAfricaHandover';

export const turkishColombiaPanamaHandover: Partial<Record<string, HandoverCopy>> = {
  colombia: {
    title: 'Çin’den Kolombiya’ya makine ve ekipman taşımacılığı',
    subtitle: 'Bogotá veya Medellín’de kurulum günü belli mi? Çin’den gelen makinenin sahaya ne zaman alınabileceğini ve boşaltma için kimin ekipman sağlayacağını tekliften önce netleştirin.',
    description: 'Çin’den Kolombiya’ya makine taşımacılığı için teklif alın. Terminalden proje sahasına nakliyeyi ve boşaltma kapsamını kurulum takvimine göre karşılaştırın.',
    compareTitle: 'Nakliye teklifini makinenin sahaya alınacağı noktaya kadar karşılaştırın',
    compareText: 'Saha ekibiniz boşaltmayı üstleniyorsa kamyonun bekleyeceği yeri ve teslim saatini belirtin. Boşaltmayı da teklif kapsamında değerlendirecekseniz en ağır kasanın ölçülerini, kaldırma noktalarını ve kuruluma kadar hangi alanda bekleyeceğini paylaşın. Şantiye girişinde teslim, kasanın araçtan indirilmesi ve kurulum alanına taşınması ayrı işlerdir.',
    preparationTitle: 'Fabrikadaki yükleme bilgilerini kurulum ekibiyle paylaşın',
    preparationIntro: 'Çin’deki üreticiden her kasanın dış ölçülerini, brüt ağırlığını ve varsa kaldırma talimatını alın. Bunları, Kolombiya’daki tesiste makineyi teslim alacak ekibe iletin.',
    checks: [
      'Ana makine, montaj aparatları ve yedek parçaları kasa numarasıyla ayırın. Kurulumun başlayabilmesi için önce açılması gereken kasaları işaretleyin.',
      'Varış belgesinde Cartagena yazıyorsa SPRC veya Contecar terminalini teyit edin. Aracı planlamadan önce nakliyeciden yükün nereden ve ne zaman çekilebileceğini öğrenin.',
      'Saha kapısının genişliğini ve yüksekliğini, aracın dönüş alanını ve boşaltma noktasını bildirin. Vinç veya forklift gerekiyorsa kapasiteyi ve saha ekibinin hazır bulunacağı saati teyit edin.',
      'Yol taşıması, bekleme ve indirme bedellerini ayrı kalemlerde isteyin. Dolu konteyner sahaya kadar gelecekse boş dönüşün nerede ve kimin sorumluluğunda olacağını yazılı olarak netleştirin.',
    ],
    arrivalTitle: 'Teslim saatini yük hazır olduğunda saha sorumlusuyla kesinleştirin',
    arrivalText: 'Terminal veya depo yükün çekime hazır olduğunu bildirdiğinde sürücüye saha giriş bilgilerini ve teslim sorumlusunun telefonunu verin. İndirmeden önce kasa numaralarını ve ambalajın dış durumunu kayda alın. Montaj ekibine hangi kasaların sahaya bırakıldığını bildirin.',
    photosTitle: 'Ağır kasayı teslim almaya hazırlanırken kontrol edilecekler',
    photos: [
      {
        file: 'ru-container-origin', width: 760, height: 428,
        alt: 'Kapısının yanında forklift bulunan yüklü konteyner',
        caption: 'Kasanın araçtan çıkacağı alanı planlayın',
        detail: 'Kasa ölçülerini, konteyner kapısını ve sahada boşaltma için gereken alanı birlikte kontrol edin.',
      },
      {
        file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%',
        alt: 'Konteyner içinde istiflenmiş farklı boyutlarda karton koliler',
        caption: 'Makine parçalarını ve aksesuarları ayrı işaretleyin',
        detail: 'Her koliyi montaj listesine bağlayın. Kurulum ekibi hangi parçanın hangi kutuda olduğunu teslim sırasında görebilsin.',
      },
      {
        file: 'ru-unloading-reference', width: 760, height: 553,
        alt: 'Konteyner ile kapalı kasa araç arasında paket taşıyan görevliler',
        caption: 'Sahaya giremeyen araç için aktarmayı planlayın',
        detail: 'Araç değişimi gerekiyorsa aktarım yeri, ekipman ve ek taşıma bedelini önceden görüşün.',
      },
    ],
    quoteTitle: 'Saha ekibinin yapacağı işleri belirterek teklif isteyin',
    quoteNotes: 'Çin’den Kolombiya’daki proje sahasına ekipman teslimi için fiyat istiyorum. Terminali ve araç giriş koşullarını teyit edip nakliye, bekleme ve boşaltmayı ayrı gösterin.',
    options: [
      {
        label: 'Sahaya taşıma teklifi isteyin',
        detail: 'Adres, kabul saati ve tesisteki kaldırma ekipmanı hazırsa taşıma için fiyat isteyin. Aracın nerede ve ne kadar süreyle bekleyebileceğini belirtin.',
        destination: 'Kolombiya · proje sahasına taşıma',
        notes: 'Makineyi Bogotá veya Medellín’deki proje sahasına taşıma bedelini hesaplayın. Şehri ve adresi ileteceğim. İndirmeyi kendi ekibimiz yapacak. Terminali ve olası araç bekleme bedelini belirtin.',
      },
      {
        label: 'Taşıma ve boşaltma için değerlendirme isteyin',
        detail: 'En ağır kasanın ölçülerini, kaldırma noktalarını ve indirme alanını gönderin. Nakliyeciden araçtan indirme için hangi ekipman ve personelin gerektiğini değerlendirmesini isteyin.',
        destination: 'Kolombiya · sahaya taşıma ve boşaltma değerlendirmesi',
        notes: 'Makinenin sahaya nakli ve araçtan indirilmesini ayrı ayrı değerlendirin. Kasa ölçülerini, saha planını ve kabul saatini paylaşacağım. Kurulum yerine taşıma gerekiyorsa bu işi ayrıca belirtin.',
      },
    ],
  },
  panama: {
    title: 'Çin’den Panama’ya çok tedarikçili sipariş taşımacılığı',
    subtitle: 'Ürün, aksesuar ve yedek parçalar farklı fabrikalardan mı geliyor? Panama’daki alıcıya göndermeden önce setleri kimin sayacağını ve eksikleri kimin kaydedeceğini belirleyin.',
    description: 'Çin’den Panama’ya birden fazla tedarikçinin yükü için teklif alın. Kolileri set numarasıyla eşleştirin ve doğrudan teslimle depoda sayımı karşılaştırın.',
    compareTitle: 'Komple setin kimin kontrolünde teslim edileceğini belirleyin',
    compareText: 'Panama’daki müşteri bütün kolileri tek adreste teslim alabiliyorsa, teslim belgesinde set numarasıyla birlikte koli adedinin görünmesini isteyin. Kolilerin bir depoda açılıp ürün listesine göre kontrol edilmesi gerekiyorsa, depo teslimini ve sayımı ayrı fiyatlandırın. Depo sayımı dahilse sonuç listesinin ne zaman ve kime gönderileceğini yazdırın.',
    preparationTitle: 'Çin’de her tedarikçiye aynı set kodunu verin',
    preparationIntro: 'Ana ürüne, aksesuara ve yedeğe ait kutuları ortak sipariş koduyla işaretleyin. Hazırlık sırasında eksik kalan parçaları ayrı gösterin ki Panama’daki ekip, daha yola çıkmamış bir koliyi kayıp sanmasın.',
    checks: [
      'Set listesini model, tedarikçi ve koli numarasına göre hazırlayın. Bir set birden fazla kutuya sığıyorsa örneğin 1/3, 2/3 ve 3/3 olarak işaretleyin.',
      'Teklifteki Balboa veya Colón bilgisini taşıma belgesiyle karşılaştırıp fiilî boşaltma terminalini ve kolilerin nerede teslim edileceğini sorun. Bir uğrak olarak gösterilen liman için çekim aracı ayırtmadan önce çıkış yerini teyit edin.',
      'Depo kontrolü isteniyorsa, sayımın dış ambalaj üzerinden mi yoksa kutular açılarak mı yapılacağını belirleyin. Açılan kolilerin yeniden kapatılması ve ayrılan parçaların etiketlenmesi için de fiyat isteyin.',
      'Kolileri sayımdan sonra alacak firmayı ve teslim noktasını kaydedin. Bir bölüm başka bir ülkeye devam edecekse sonraki taşımanın kabulünü ve gerekli belgeleri o etap için ayrıca teyit edin.',
    ],
    arrivalTitle: 'Sayımı set listesine göre kapatın',
    arrivalText: 'Depoya girişte dış etiketleri, çıkışta alıcıya hazırlanan kolileri sayın. Eksik parçalar varsa set kodu ve koli numarasıyla kayıt açın; sevke hazır setleri ayrı tutun. Doğrudan teslimde, aynı kontrol listesini imza yetkisi olan alıcıya verin.',
    photosTitle: 'Setlerin ayrılması ve sayımı için işlem örnekleri',
    photos: [
      {
        file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%',
        alt: 'Konteyner içinde ahşap kasalar ve paletlere sabitlenmiş yükler',
        caption: 'Birlikte teslim edilecek kolileri işaretleyin',
        detail: 'Aynı sete ait kasa ve koliler farklı tedarikçilerden gelse bile aynı sipariş kodunu taşısın.',
      },
      {
        file: 'tm-staged-cargo', width: 760, height: 575,
        alt: 'Üstü kapalı bir çalışma alanında ahşap kasalar ve diğer paketler',
        caption: 'Kontrol edilen setleri bekleyenlerden ayırın',
        detail: 'Yeniden sayılacak kolilerle teslimata hazır olanların depoda birbirine karışmaması için ayrı alanlar belirleyin.',
      },
      {
        file: 'ar-receiving-scan', width: 760, height: 1189, focus: 'center 54%',
        alt: 'Kolilerin yanındaki bir görevli el tipi barkod okuyucu kullanıyor',
        caption: 'Koli kodunu teslim kaydına girin',
        detail: 'Kayıt, hangi kolinin hangi set içinde ve kime teslim edildiğini gösterebilsin.',
      },
    ],
    quoteTitle: 'Panama’da seti kimin sayacağına göre fiyat isteyin',
    quoteNotes: 'Çin’de birden fazla tedarikçiden oluşan siparişi Panama’ya göndereceğim. Doğrudan teslim ile önce depoya alıp set bazında sayım seçeneklerini ayrı hesaplayın.',
    options: [
      {
        label: 'Siparişi doğrudan alıcıya teslim için fiyat isteyin',
        detail: 'Teslimat adresini ve set listesini verin. Alıcı sayımı kendisi yapacaksa teslim belgesinde set kodu ve koli miktarını göstermelerini isteyin.',
        destination: 'Panama · alıcı adresine doğrudan teslim',
        notes: 'Sipariş setlerinin Panama’daki alıcı adresine teslimini fiyatlandırın. Boşaltma terminalini belirtin. Sayımı alıcı yapacak; teslim belgesinde set ve koli numaraları yer alsın.',
      },
      {
        label: 'Depoda set sayımı için fiyat isteyin',
        detail: 'Kaç set olduğunu ve hangi kolilerin açılacağını belirtin. Sayım, yeniden paketleme ve kontrol sonrası teslim için ayrı bedel isteyin.',
        destination: 'Panama · depoda set sayımı ve teslim',
        notes: 'Panama’da depo kabulü ve set listesi üzerinden sayımı değerlendirin. Açılacak kolileri bildireceğim. Depoya taşıma, kontrol, yeniden kapatma ve sonraki teslimi ayrı kalemlerde gösterin.',
      },
    ],
  },
};
