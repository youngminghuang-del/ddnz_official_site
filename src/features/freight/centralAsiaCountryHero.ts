import { buildSupplementalCorridorSpec } from './eurasiaCorridors';

export function centralAsiaCountryHero(country: string, locale: string) {
  if (country === 'russia' && locale === 'zh') {
    return {
      headline: '中国到俄罗斯货运：莫斯科铁路与公路报价',
      subheadline: '发往莫斯科仓库的补货、设备或配件，先确定收货地址和货好日。比较铁路到站、公路送仓的费用、时效和交接责任。',
    };
  }
  if (country === 'turkmenistan' && locale === 'zh') {
    return {
      headline: '中国到土库曼斯坦货运：阿什哈巴德自提或送仓',
      subheadline: '设备或备件发往阿什哈巴德、土库曼纳巴德，先确定当地派车自提还是送仓。报上最大件尺寸、重量和卸货条件，分开询价。',
    };
  }
  if (country === 'kyrgyzstan' && locale === 'zh') {
    return {
      headline: '中国到吉尔吉斯斯坦货运',
      subheadline: '发往比什凯克或奥什，先比较伊尔克什坦、吐尔尕特或经哈萨克斯坦中转的方案。询价时注明是到站自提、送一个仓库，还是分拨两地。',
    };
  }
  if (country === 'tajikistan' && locale === 'zh') {
    return {
      headline: '中国到塔吉克斯坦货运',
      subheadline: '发往杜尚别或苦盏，先把最后一段写进报价。比较全程公路与铁转公方案时，逐票确认经行国家、换装地点和末段交付责任。',
    };
  }
  if (country === 'kazakhstan' && locale === 'ru') {
    return {
      headline: 'Доставка из Китая в Казахстан',
      subheadline: 'Сравните доставку по железной дороге до терминала в Алматы и автоперевозку до склада в Алматы или Астане. Heaven Born уточнит расходы и сроки до выбранной точки приёмки.',
    };
  }
  if (country === 'tajikistan' && locale === 'ru') {
    return {
      headline: 'Доставка из Китая в Таджикистан',
      subheadline: 'Сравните автоперевозку и маршрут с перегрузкой с поезда на автомобиль до Душанбе или Худжанда. Heaven Born уточнит стоимость, сроки и документы для вашего груза.',
    };
  }
  if (country === 'turkmenistan' && locale === 'ru') {
    return {
      headline: 'Доставка грузов из Китая в Туркменистан',
      subheadline: 'Подберём авто- или железнодорожный маршрут до Ашхабада или Туркменабата. Heaven Born уточнит стоимость, сроки и документы для вашего груза.',
    };
  }
  if (country === 'kyrgyzstan' && locale === 'en') return buildSupplementalCorridorSpec(country, locale);
  return null;
}
