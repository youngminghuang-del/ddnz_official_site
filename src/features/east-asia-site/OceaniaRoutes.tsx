import { SydneyRateOverview } from '../freight/candidate-markets/SydneyRateOverview';
import { SeaDeliveryOptions } from '../freight/candidate-markets/SeaDeliverySections';
import { nativeEastAsia } from '../freight/east-asia-native/copy';

type Props = {locale: 'ja' | 'ko'};

export function SydneyRates({locale}: Props) {
  const ja = locale === 'ja';
  const c = ja ? nativeEastAsia.japan : nativeEastAsia['south-korea'];
  const origins: Record<string,string> = {...c.origins, SHANGHAI: ja ? '上海' : '상하이', YANTIAN: ja ? '深圳・塩田' : '선전·옌톈'};
  return <SydneyRateOverview locale={locale} presentation={{
    copy: c.rate, port: ja ? 'シドニー港' : '시드니항', originLabel:c.originTable, originName:key => origins[key] ?? key,
  }}/>;
}

const routes = {
  ja: [
    ['オークランド港で荷揚げ', 'オークランド', '到着ターミナル、引取可能日、倉庫の郵便番号を基に、貨物引取から納品までの費用を確認します。'],
    ['タウランガ港から鉄道で搬入', 'タウランガ港経由・オークランド', 'MetroPortまでの鉄道運賃、引取費用、倉庫までの配送を含め、オークランド港で荷揚げする場合と納品日を比較します。'],
    ['リトルトン港から南島へ', 'リトルトン港経由・クライストチャーチ', 'クライストチャーチの荷受け時間と荷下ろし設備をお知らせください。港からの配送と空コンテナ返却を分けて見積もります。'],
  ],
  ko: [
    ['오클랜드항 하역', '오클랜드', '도착 터미널과 화물 반출 가능일, 창고 우편번호를 기준으로 반출부터 납품까지의 비용을 확인하세요.'],
    ['타우랑가항에서 철도 연결', '타우랑가항 경유 오클랜드', 'MetroPort까지의 철도 운임과 반출료, 창고 배송비를 합산해 오클랜드항 하역 시의 총비용과 입고일을 비교하세요.'],
    ['리틀턴항에서 남섬으로', '리틀턴항 경유 크라이스트처치', '크라이스트처치 창고의 입고 시간과 하역 장비를 알려 주세요. 항만 운송비와 빈 컨테이너 반납 비용을 구분해 드립니다.'],
  ],
};
export function NewZealandRoutes({locale}: Props) {
  const ja = locale === 'ja';
  const options = routes[locale].map(([title,city,detail],i) => ({
    id:['auckland','tauranga','lyttelton'][i], title,detail, destination:(ja ? 'ニュージーランド' : '뉴질랜드')+' · '+city,
    notes:title+' · '+(ja ? '倉庫納品までの費用と日数を教えてください。' : '창고 도착까지의 비용과 소요 기간을 알려 주세요.'),
    action:ja ? 'この経路で見積もり' : '이 경로로 견적 요청', deliveryScope:'warehouse' as const,
  }));
  return <section className="gulf-section" id="quotation">
    <h2>{ja ? '納品先に合わせて荷揚げ港を選ぶ' : '창고 위치에 맞는 도착항 선택'}</h2>
    <SeaDeliveryOptions options={options} prefix={'/'+locale}/>
  </section>;
}
