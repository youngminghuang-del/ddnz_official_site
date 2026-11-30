import type { CountryFreightCopy } from './countryFreightCopy';

export const turkishCountryFreight: Partial<Record<string, CountryFreightCopy>> = {
  kyrgyzstan: {
    headline: 'Çin’den Kırgızistan’a yük taşımacılığı: Bişkek ve Oş’a teslimat',
    subheadline: 'Çin’deki farklı tedarikçilerden aldığınız malları Bişkek’te tek depoya mı, Bişkek ve Oş’a ayrı ayrı mı göndereceksiniz? Her adres için ayrı teklif isteyin.',
    description: 'Çin’den Kırgızistan’a navlun teklifi alın. Bişkek’te tek depo ile Bişkek ve Oş’a ayrı teslimatı, ayrıştırma ve ikinci taşıma giderleriyle karşılaştırın.',
    arrival: 'Her kolinin hangi depoda teslim alınacağını belirleyin',
    arrivalText: 'Bişkek’teki alıcı Oş’a gidecek kolileri kendi aracıyla dağıtacaksa teklifi tek depo için isteyin. İki şehirde ayrı teslimat gerekiyorsa yükü alıcıya göre bölün ve her depo için adres, kabul saati ve teslim alacak kişiyi yazın.',
    preparation: 'Bişkek ve Oş için koli listesini nasıl hazırlamalı?',
    checks: [
      ['Tedarikçiye şehir bazında koli işareti verin', 'Çin’de teslim alınmadan önce her kolide sipariş numarası ve varış şehri görünsün. Bişkek ve Oş için koli adedi, brüt ağırlık ve dış ölçüleri ayrı ayrı toplayın.'],
      ['Ayrıştırma ve teslim tutanağını planlayın', 'Taşıyıcıya kolilerin Çin’de mi, varıştan sonra mı ayrılacağını sorun. İki depo varsa sayımı ve imzayı kimin yapacağını belirleyin. Uygulanacak ithalat belgelerini ithalatçıyla teyit edin.'],
    ],
    equipment: 'Birlikte teslim edilmesi gereken makine ve parçalar',
    equipmentBody: 'Makine başka bir fabrikadan gelen aksesuarlarla birlikte kurulacaksa bu kolileri aynı adrese atayın. En ağır kasanın kilosunu yazın ve onu alacak depoda uygun boşaltma ekipmanı bulunduğunu teyit edin.',
    faqTitle: 'Bişkek’te tek depo ve Oş’a ikinci teslimat hakkında',
    faqs: [
      ['Alıcı Oş’a dağıtımı kendi yapacaksa ne yazmalıyım?', 'Teklifte bitiş noktası olarak Bişkek’teki depoyu ve kabul saatlerini belirtin. Oş kolilerini de listede ayrı işaretleyin, böylece yerel dağıtımı yapacak ekip onları teslim anında ayırabilir.'],
      ['İkinci adresin maliyeti nasıl karşılaştırılır?', 'Aynı koli listesi ve hazır olma tarihiyle tek depo ve iki teslimat teklifi isteyin. Ayrıştırma, Oş’a devam taşıması, bekleme ve iki adresteki boşaltma giderlerini ayrı satırlarda karşılaştırın.'],
    ],
    next: 'Bişkek’te tek depo ya da iki şehir için teklif alın',
    brief: 'Çin’deki teslim alma adreslerini ve yükün hazır olacağı haftayı paylaşın. Ayrı teslimat istiyorsanız Bişkek ve Oş için koli listesi, adres ve depo irtibatını ayrı verin.',
  },
  tajikistan: {
    headline: 'Çin’den Tacikistan’a makine taşımacılığı: Duşanbe veya Hocent',
    subheadline: 'Makine ya da yedek parça mı gönderiyorsunuz? Aynı depo adresi için karayolu teklifini tren ve kamyon seçeneğiyle karşılaştırın. Aktarma ve boşaltma sorumluluğunu netleştirin.',
    description: 'Çin’den Duşanbe veya Hocent’e makine taşıma teklifi alın. Karayolu ile demiryolu ve kamyon seçeneklerini aynı depo adresine kadar karşılaştırın.',
    arrival: 'İki teklifte de son teslim noktası aynı depo olsun',
    arrivalText: 'Karayolu planında son aracın depoya girip giremeyeceğini sorun. Tren kullanılan seçenekte yükün hangi istasyonda kamyona aktarılacağını, oradan kimin alacağını ve taşımanın Duşanbe ya da Hocent’teki adrese kadar sürüp sürmediğini yazılı olarak netleştirin.',
    preparation: 'Aktarma ve boşaltmayı teklif öncesinde kontrol edin',
    checks: [
      ['Son istasyondaki yükleme ekipmanını teyit edin', 'Paketli makinenin dış ölçülerini, brüt ağırlığını ve kaldırma noktalarını paylaşın. Kasayı trenden alan ekipman ile son kamyonun taşıma kapasitesini doğrulatın.'],
      ['Depo kapısındaki koşulları bildirin', 'Araç giriş yüksekliği, manevra alanı, kabul saati ve alıcının forklift veya vinç imkanını yazın. İthalat evrakını ithalatçıyla, depodaki boşaltmayı ise taşıyıcı ve alıcıyla teyit edin.'],
    ],
    equipment: 'Makine kasası için taşıma bilgileri',
    equipmentBody: 'Kasanın fotoğrafını veya çizimini, ağırlık merkezini ve kaldırma noktalarını gönderin. Aktarma noktasındaki operatörün ve varıştaki depo ekibinin aynı kasayı kaldırıp boşaltabildiğinden emin olun.',
    faqTitle: 'Tacikistan’a makine tesliminde süre ve aktarma',
    faqs: [
      ['Trenin varış tarihi, depo teslim tarihi midir?', 'Tekliften son istasyona varış, yükün alınabilir hale gelmesi, kamyona aktarma ve depoya teslim için ayrı tarih isteyin. Depo kabul saatini de bu son tarihle karşılaştırın.'],
      ['Ağır makine için hangi masrafları ayrı istemeliyim?', 'Aktarmada kaldırma, varsa kısa süreli depolama, son kamyon, araç beklemesi ve depo boşaltmasını listeleyin. Her iki teklifte de aynı adrese kadar olan giderleri kıyaslayın.'],
    ],
    next: 'Aynı depo adresi için iki taşıma teklifi alın',
    brief: 'Çin’deki alım adresini, yükün hazır olacağı tarihi, en ağır kasanın ölçü ve kilosunu, Duşanbe veya Hocent’teki son adresi bildirin. Trenli seçenekte aktarma istasyonu ve son kamyonun ayrı gösterilmesini isteyin.',
  },
};
