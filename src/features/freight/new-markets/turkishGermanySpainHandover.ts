import type { HandoverCopy } from './chineseWestAfricaHandover';

export const turkishGermanySpainHandover: Partial<Record<string, HandoverCopy>> = {
  germany: {
    title: 'Çin’den Almanya’ya numune ve seri sipariş taşımacılığı',
    subtitle: 'Almanya’daki kalite ekibi seri siparişten önce bir parçayı test edecek mi? Numuneyi test adresine, onaylanan siparişi ise üretim deposuna ayrı ayrı fiyatlandırın.',
    description: 'Çin’den Almanya’ya numune ve seri sipariş için ayrı teklif alın. Test ekibinin teslim tarihini ve depoya gidecek paletlerin kabul koşullarını belirtin.',
    compareTitle: 'Numune teslimini seri siparişten ayrı planlayın',
    compareText: 'Önce test ekibinin numuneyi en geç hangi gün teslim alabileceğini öğrenin. Taşıyıcıya tek paketin ölçülerini, ağırlığını ve içeriğini gönderip uygun seçenekleri sorun. Seri sipariş teklifini onaylanmış ürün listesi, palet sayısı ve depo adresi üzerinden isteyin. Numune onayıyla miktar veya ambalaj değişirse navlunu yeni bilgilerle güncelleyin.',
    preparationTitle: 'Her gönderi için ayrı teslim bilgisi hazırlayın',
    preparationIntro: 'Satın alma ekibi numunenin parça ve revizyon numarasını teyit etsin. Seri sipariş için tedarikçiden onaylanan sürümle hangi miktarın ne zaman hazır olacağını yazılı olarak isteyin.',
    checks: [
      'Numune kutusuna parça numarasını ve test ekibinin irtibat bilgilerini yazın. Test için gerekli ek parçaları kutu listesine ekleyin.',
      'İthalatçıya iki gönderinin ürün açıklamasını, miktarını ve beyan değerini ayrı ayrı iletin. İstenen belgeleri sevkten önce onunla teyit edin.',
      'Seri siparişin palet listesini depo ekibiyle paylaşın. En büyük paketin ölçüsü, brüt ağırlığı ve deponun araç kabul saati teklifte yer alsın.',
      'Seri sipariş için Hamburg üzerinden bir seçenek sunulursa yükün fiilen hangi terminalden alınacağını ve depoya kadar hangi masrafların dahil olduğunu sorun.',
    ],
    arrivalTitle: 'Teslim kaydını doğru siparişe bağlayın',
    arrivalText: 'Numune teslim edildiğinde test ekibi paket üzerindeki kodu onay formuyla eşleştirsin. Seri sipariş gelmeden önce depoya onaylanan parça listesini gönderin. Depo sayımında farklı model veya eksik koli bulunursa teslim kaydına işleyin ve tedarikçiyle hangi paketin etkilendiğini doğrulayın.',
    photosTitle: 'Numune paketini, paletleri ve depo devrini planlamak için örnekler',
    photos: [
      { file: 'tj-pallet-restraint', width: 760, height: 927, alt: 'Film ve çemberle palete sabitlenmiş jantlar', caption: 'Seri parti için paletleme bilgilerini toplayın', detail: 'Palet başına ürün sayısını ve dış ölçüleri, numune paketinden ayrı kaydedin.' },
      { file: 'ru-container-origin', width: 760, height: 428, alt: 'Kapısının yanında forklift bulunan yüklü konteyner', caption: 'Depoya teslim edilecek paketleri listeleyin', detail: 'Depo görevlisine palet etiketlerini ve kabul randevusu için gerekli bilgileri yükleme öncesinde gönderin.' },
      { file: 'tj-forklift-transfer', width: 760, height: 935, focus: 'center 58%', alt: 'Forkliftin kapalı araç kasasına yerleştirdiği streç filmli palet', caption: 'Paketi teslim alacak ekibi önceden belirleyin', detail: 'Aktarma yapılacaksa palet sayısını aracı yükleyen ve depoda teslim alan ekiplere iletin.' },
    ],
    quoteTitle: 'Test numunesi veya onaylı seri sipariş için teklif isteyin',
    quoteNotes: 'Çin’den Almanya’ya numune ve seri sipariş için ayrı teklif istiyoruz. Numune için test adresini, seri sipariş için depo adresini ve palet bilgilerini esas alın.',
    options: [
      { label: 'Almanya’da test ekibine numune teklifi alın', detail: 'Paket ölçülerini, brüt ağırlığı, değeri ve test ekibinin son kabul gününü gönderin.', destination: 'Almanya · test ekibine numune teslimi', notes: 'Çin’den Almanya’daki test adresine numune göndermek için teklif verin. Uygun taşıma seçeneğini, tahmini teslim tarihini ve yerel işlem masraflarını belirtin.' },
      { label: 'Almanya’da depoya seri sipariş teklifi alın', detail: 'Onaylı ürün listesi, palet sayısı, posta kodu ve araç kabul saatini bildirin.', destination: 'Almanya · onaylı seri siparişin depoya teslimi', notes: 'Onaylı seri sipariş için Almanya’daki depoya kadar teklif verin. Çin’de toplama, varışta yükü alma, yerel taşıma ve boşaltmayı ayrı kalemlerde gösterin.' },
    ],
  },
  spain: {
    title: 'Çin’den İspanya’ya fuar malzemesi taşımacılığı',
    subtitle: 'Stand kurulumuna yetişmesi gereken panolar ve teşhir parçaları mı var? Fuar organizatörünün yük kabul saatine göre fuar alanına teslimi veya yerel depoya bırakmayı fiyatlandırın.',
    description: 'Çin’den İspanya’ya fuar yükü için teklif alın. Randevulu fuar alanı teslimiyle yerel depoya teslimi, boşaltma ve aktarma masraflarıyla karşılaştırın.',
    compareTitle: 'Teklifi kurulum ekibinin yükü devralacağı yere göre isteyin',
    compareText: 'Fuar organizatörü aracı belirli bir gün ve saatte kabul ediyorsa fuar alanına teslimi bu pencereye göre isteyin. Kabul saati henüz kesinleşmediyse veya yük erken ulaşırsa yerel bir depoya teslimi ve depodan alana aktarımı ayrı fiyatlandırın. Bu iki seçenekte taşımanın nerede bittiğini ve sonraki aracı kimin ayarlayacağını yazılı olarak doğrulayın.',
    preparationTitle: 'Fuarın yük kabul bilgilerini tedarikçiyle paylaşın',
    preparationIntro: 'Kurulum firmasıyla stand numarasını, kabul noktasını, yük giriş saatini ve sahada teslim alacak kişiyi belirleyin. Paket ölçülerini ve araç koşullarını bu bilgilerle karşılaştırın.',
    checks: [
      'Kolileri stand numarası ve açılma sırasına göre etiketleyin. Önce kullanılacak bağlantı parçaları ve el aletleri için kutu numarasını kurulum ekibine bildirin.',
      'En uzun panonun paketli ölçüsünü ve brüt ağırlığını gönderin. Organizatörden aracın nerede durabileceğini ve yükün hangi noktaya kadar indirilebileceğini öğrenin.',
      'Güzergâhta Valensiya yer alıyorsa boşaltma terminalini ve yükün alınabileceği tahmini zamanı teyit edin. Bu bilgiyi fuar alanının kabul saatiyle karşılaştırın.',
      'Takvim değişirse yerel depolama, yeniden yükleme ve yeni araç randevusunun maliyetini ayrı isteyin. Kimden onay alınacağını önceden belirleyin.',
    ],
    arrivalTitle: 'Kabul saati ve teslim noktasını araç çıkmadan doğrulayın',
    arrivalText: 'Sürücüye giriş ve teslim talimatını, kurulum ekibine de koli listesini gönderin. Teslim alan kişi stand numarasını ve paketleri tutanakla eşleştirsin. Araç fuar alanına kabul edilmezse yeni teslim noktası kararlaştırılana kadar sonraki taşımanın sorumlusunu ve masraflarını netleştirin.',
    photosTitle: 'Stand malzemesini ayırma ve sahada teslim alma örnekleri',
    photos: [
      { file: 'ar-consolidation', width: 760, height: 878, focus: 'center 68%', alt: 'Konteyner içinde istiflenmiş farklı boyutlarda karton koliler', caption: 'Kurulumda ilk açılacak kolileri işaretleyin', detail: 'Koli listesinde pano, bağlantı parçaları ve görsellerin bulunduğu kutuları ayrı belirtin.' },
      { file: 'uk-groupage-loading', width: 760, height: 980, focus: 'center 65%', alt: 'Konteyner içinde ahşap kasalar ve sabitlenmiş paletli yük', caption: 'Paketli boyutları yük kabul ekibine gönderin', detail: 'Stand panosunun kasa veya palet dahil ölçülerini, araç ve giriş koşullarına göre kontrol ettirin.' },
      { file: 'uk-receiving-liftgate', width: 760, height: 456, alt: 'Kamyonun kaldırma platformunda transpaletle yüklü paleti hareket ettiren görevli', caption: 'Araçtan indirme koşullarını önceden teyit edin', detail: 'Yükleme rampası bulunmuyorsa ağırlığa uygun ekipmanı kimin sağlayacağını ve teslimin nerede yapılacağını sorun.' },
    ],
    quoteTitle: 'Fuar alanında randevulu teslimi veya depo seçeneğini fiyatlandırın',
    quoteNotes: 'Çin’den İspanya’ya fuar malzemesi için teklif istiyoruz. Fuar alanının kabul saatine göre teslim ile yerel depoya teslimi, boşaltma ve aktarma giderleriyle karşılaştırın.',
    options: [
      { label: 'Fuar alanına randevulu teslim teklifi alın', detail: 'Etkinlik adresini, stand numarasını, kabul saatini ve en büyük paketin ölçülerini gönderin.', destination: 'İspanya · fuar alanına randevulu stand malzemesi teslimi', notes: 'Stand malzemesi için İspanya’daki fuar alanına teslimi değerlendirin. Araç kabul saati, son teslim noktası, boşaltma ve olası bekleme masraflarını belirtin.' },
      { label: 'Yerel depoya teslim ve sonra aktarım teklifi alın', detail: 'Depo adresini, yükü kimin teslim alacağını ve fuar alanına ne zaman geçmesi gerektiğini belirtin.', destination: 'İspanya · fuar yükünün yerel depoya teslimi', notes: 'İspanya’da fuar yükünün önce yerel depoya bırakılmasını değerlendirin. Depo teslimi, olası bekletme, yeniden yükleme ve fuar alanına taşıma ücretlerini ayrı ayrı yazın.' },
    ],
  },
};
