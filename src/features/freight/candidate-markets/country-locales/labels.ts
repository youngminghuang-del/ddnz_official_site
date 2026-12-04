import type { Language } from '../../../../i18n/translations';
import type { localizedFreightPhotos } from '.';

type Labels = {
 quote: string;
 cost: string;
 photos: string;
 faq: string;
 mapTitle: string;
 mapNote: string;
 unloadVideo: string;
 photoText: Record<keyof typeof localizedFreightPhotos, string>;
};

export const localizedFreightLabels: Record<Language, Labels> = {
 en:{quote:'Get a freight quote',cost:'Freight costs and route planning',photos:'Freight photos',faq:'Common shipping questions',mapTitle:'Ports and delivery points',mapNote:'Approximate locations. Confirm the terminal and place of delivery for each shipment.',unloadVideo:'See the Uganda unloading video',photoText:{
  consolidation:'Cargo consolidation in China',scan:'Scanning carton labels at the origin warehouse',load:'Forklift loading cargo into a container',receiving:'Counting cargo at the receiving warehouse in China',crate:'Securing equipment inside a wooden crate',uganda:'Container unloading in Uganda',auckland:'Fergusson Wharf, Auckland, 2007',latakia:'Latakia harbour, 2008',
 }},
 zh:{quote:'获取货运报价',cost:'运费与线路核对',photos:'货运现场照片',faq:'常见货运问题',mapTitle:'港口与交付点',mapNote:'位置为示意。请按货物确认实际码头及交付地点。',unloadVideo:'看乌干达开柜与卸货视频',photoText:{
  consolidation:'中国起运端集货',scan:'起运仓扫描外箱标签',load:'叉车在柜口装货',receiving:'中国仓库收货点数',crate:'木箱内固定设备',uganda:'乌干达开柜卸货现场',auckland:'奥克兰 Fergusson 码头，2007 年',latakia:'拉塔基亚港，2008 年',
 }},
 fr:{quote:'Demander un devis de transport',cost:'Coûts et itinéraire',photos:'Photos du transport',faq:'Questions fréquentes',mapTitle:'Ports et points de livraison',mapNote:'Emplacements approximatifs. Confirmez le terminal et le lieu de remise pour chaque expédition.',unloadVideo:'Voir la vidéo du déchargement en Ouganda',photoText:{
  consolidation:'Groupage de marchandises en Chine',scan:'Lecture des étiquettes de colis à l’entrepôt de départ',load:'Chargement d’un conteneur au chariot élévateur',receiving:'Comptage des colis à la réception en Chine',crate:'Calage d’un équipement dans une caisse en bois',uganda:'Déchargement d’un conteneur en Ouganda',auckland:'Quai Fergusson, Auckland, 2007',latakia:'Port de Lattaquié, 2008',
 }},
 es:{quote:'Solicitar cotización de flete',cost:'Costos y planificación de la ruta',photos:'Fotos de operaciones de carga',faq:'Preguntas frecuentes',mapTitle:'Puertos y puntos de entrega',mapNote:'Ubicaciones aproximadas. Confirme la terminal y el punto de entrega de cada envío.',unloadVideo:'Ver el video de descarga en Uganda',photoText:{
  consolidation:'Consolidación de la carga en China',scan:'Escaneo de etiquetas en el almacén de origen',load:'Carga de un contenedor con montacargas',receiving:'Recuento de bultos al recibirlos en China',crate:'Fijación de equipos dentro de una caja de madera',uganda:'Descarga de un contenedor en Uganda',auckland:'Muelle Fergusson, Auckland, 2007',latakia:'Puerto de Latakia, 2008',
 }},
 ru:{quote:'Запросить расчёт перевозки',cost:'Стоимость и маршрут',photos:'Фотографии грузовых операций',faq:'Частые вопросы',mapTitle:'Порты и пункты доставки',mapNote:'Расположение приблизительное. Для каждой отправки уточните терминал и место выдачи.',unloadVideo:'Смотреть видео разгрузки в Уганде',photoText:{
  consolidation:'Консолидация грузов в Китае',scan:'Сканирование маркировки коробок на складе отправления',load:'Погрузка контейнера вилочным погрузчиком',receiving:'Подсчёт мест при приёмке на складе в Китае',crate:'Крепление оборудования в деревянном ящике',uganda:'Разгрузка контейнера в Уганде',auckland:'Причал Фергюссон, Окленд, 2007 год',latakia:'Порт Латакии, 2008 год',
 }},
 ar:{quote:'اطلب عرض سعر للشحن',cost:'التكاليف وتخطيط المسار',photos:'صور عمليات الشحن',faq:'الأسئلة الشائعة',mapTitle:'الموانئ ونقاط التسليم',mapNote:'المواقع تقريبية. تأكّد من المحطة ومكان التسليم لكل شحنة.',unloadVideo:'شاهد فيديو التفريغ في أوغندا',photoText:{
  consolidation:'تجميع الشحنات في الصين',scan:'مسح ملصقات الطرود في مستودع الانطلاق',load:'تحميل الحاوية برافعة شوكية',receiving:'عدّ الطرود عند الاستلام في الصين',crate:'تثبيت المعدات داخل صندوق خشبي',uganda:'تفريغ حاوية في أوغندا',auckland:'رصيف فيرغسون في أوكلاند، ٢٠٠٧',latakia:'ميناء اللاذقية، ٢٠٠٨',
 }},
 pt:{quote:'Solicitar cotação de frete',cost:'Custos e planejamento da rota',photos:'Fotos das operações de carga',faq:'Perguntas frequentes',mapTitle:'Portos e pontos de entrega',mapNote:'Localizações aproximadas. Confirme o terminal e o local de entrega de cada embarque.',unloadVideo:'Veja o vídeo da descarga em Uganda',photoText:{
  consolidation:'Consolidação de cargas na China',scan:'Leitura das etiquetas no armazém de origem',load:'Carregamento de contêiner com empilhadeira',receiving:'Contagem dos volumes no recebimento na China',crate:'Fixação de equipamento em caixote de madeira',uganda:'Descarga de contêiner em Uganda',auckland:'Cais Fergusson, Auckland, 2007',latakia:'Porto de Latakia, 2008',
 }},
 tr:{quote:'Navlun teklifi alın',cost:'Taşıma masrafları ve güzergâh',photos:'Yük operasyonlarından fotoğraflar',faq:'Sık sorulan sorular',mapTitle:'Limanlar ve teslim noktaları',mapNote:'Konumlar yaklaşıktır. Her sevkiyat için terminali ve teslim noktasını teyit edin.',unloadVideo:'Uganda’daki boşaltma videosunu izleyin',photoText:{
  consolidation:'Çin’de yük konsolidasyonu',scan:'Çıkış deposunda koli etiketlerinin okutulması',load:'Forkliftle konteynere yükleme',receiving:'Çin’de depoya kabul sırasında koli sayımı',crate:'Ahşap sandık içinde ekipmanın sabitlenmesi',uganda:'Uganda’da konteyner boşaltma',auckland:'Fergusson Rıhtımı, Auckland, 2007',latakia:'Lazkiye Limanı, 2008',
 }},
};
