import {freightLocalizations} from './locales/index.mjs';
const thaiForm = {
 checkbox:'ประเมินพิธีการนำเข้า ภาษี หรือการส่งถึงที่ (ถ้าต้องการ)',
 help:'เว้นช่องที่ยังไม่ทราบไว้ได้ ระบบจะส่งเป็นรายการรอยืนยัน ข้อมูลนี้ใช้ประเมินขอบเขตและค่าใช้จ่ายกับ Heaven Born',
 unknown:'รอยืนยัน',
 placeholder:'กรอกถ้าทราบ',
 edit:'แก้ไขข้อกำหนดการส่งถึงที่',
 header:'ข้อมูลสำหรับประเมินการส่งถึงที่ตามที่ลูกค้าต้องการ',
 fields:['เงื่อนไขส่งมอบที่ต้องการ','รหัสไปรษณีย์ปลายทาง','ที่อยู่หรือเมืองปลายทาง','มูลค่าสินค้า','สกุลเงิน','พิกัด HS (ถ้าทราบ)','การจัดหาผู้นำเข้า','หลักฐานชำระภาษี','การลงสินค้าที่ปลายทาง'],
 options:[
  ['DDP','DAP','ขอเปรียบเทียบทางเลือก'],['USD','CNY','สกุลอื่น (ระบุในหมายเหตุ)'],
  ['ผู้ซื้อจัดหาผู้นำเข้าได้','ผู้ขายจัดหาผู้นำเข้าได้','ต้องการให้ช่วยประเมินเรื่องผู้นำเข้า'],
  ['ต้องการหลักฐาน','ยังไม่ได้ขอหลักฐาน'],['ผู้รับลงสินค้าเองได้','ต้องการให้ประเมินการลงสินค้า'],
 ],
};
const vietnameseForm = {
 checkbox: 'Đánh giá thủ tục nhập khẩu, thuế hoặc giao tận nơi (nếu cần)',
 help: 'Có thể để trống mục chưa biết. Heaven Born sẽ dùng dữ liệu này để đánh giá phạm vi và chi phí.',
 unknown: 'Chờ xác nhận', placeholder: 'Nhập nếu biết', edit: 'Sửa yêu cầu giao tận nơi',
 header: 'Thông tin đánh giá phương án giao tận nơi',
 fields: ['Điều kiện giao hàng', 'Mã bưu chính', 'Địa chỉ hoặc thành phố giao', 'Trị giá hàng', 'Đồng tiền', 'Mã HS (nếu có)', 'Bố trí bên nhập khẩu', 'Chứng từ nộp thuế', 'Dỡ hàng tại điểm giao'],
 options: [
  ['DDP', 'DAP', 'So sánh các phương án'], ['USD', 'CNY', 'Đồng tiền khác (ghi trong ghi chú)'],
  ['Bên mua có thể bố trí', 'Bên bán có thể bố trí', 'Cần hỗ trợ đánh giá'],
  ['Cần chứng từ', 'Chưa yêu cầu'], ['Bên nhận tự dỡ hàng', 'Cần đánh giá phương án dỡ hàng'],
 ],
};
export function deliveryAssessmentCopy(locale){return locale==='th'?thaiForm:locale==='vi'?vietnameseForm:freightLocalizations[locale]?.form;}

export const deliveryFields={en:{terms:'Requested delivery arrangement',postcode:'Destination postcode',address:'Delivery address / city',value:'Cargo value',currency:'Value currency',hs:'HS code (if known)',importer:'Importer arrangements',taxEvidence:'Tax-payment evidence',unloading:'Unloading arrangements'},zh:{terms:'拟评估交付方式',postcode:'目的地邮编',address:'收货地址 / 城市',value:'货值',currency:'货值币种',hs:'HS编码（如已知）',importer:'进口主体安排',taxEvidence:'缴税凭证要求',unloading:'卸货安排'}};
export function emptyDeliveryAssessment(){return Object.fromEntries(Object.keys(deliveryFields.en).map(k=>[k,'']));}
export const deliveryOptions={terms:[['DDP','DDP'],['DAP','DAP'],['Compare options','比较方案']],currency:[['USD','USD'],['CNY','CNY'],['Other (specify in notes)','其他（请在备注注明）']],importer:[['Buyer can arrange importer','买方可安排进口主体'],['Seller can arrange importer','卖方可安排进口主体'],['Need help assessing importer','需协助评估进口主体']],taxEvidence:[['Required','需要'],['Not requested','暂未要求']],unloading:[['Consignee can unload','收货方可卸货'],['Need unloading arrangements assessed','需评估卸货安排']]};
export function deliveryAssessmentSummary(value,locale='en'){
 const lang=deliveryFields[locale]?locale:'en';const local=deliveryAssessmentCopy(lang);const unknown=local?.unknown||(lang==='zh'?'待确认':'To be confirmed');
 const lines=Object.entries(deliveryFields[lang]).map(([k,label])=>`${label}: ${localizedDeliveryValue(k,String(value?.[k]||'').trim().slice(0,800),lang)||unknown}`);
 return [local?.header||(lang==='zh'?'到门方案评估（客户需求，非已确认服务范围）':'Door-delivery assessment (customer requirements, not confirmed service scope)'),...lines].join('\n');
}
export function deliveryMessage(notes,brief){return brief?[notes,brief].filter(Boolean).join('\n\n'):notes;}

const optionGroups=['terms','currency','importer','taxEvidence','unloading'];
for(const locale of [...Object.keys(freightLocalizations),'th','vi'])deliveryFields[locale]=Object.fromEntries(Object.keys(deliveryFields.en).map((key,i)=>[key,deliveryAssessmentCopy(locale).fields[i]]));
export function localizedDeliveryValue(key,value,locale){const local=deliveryAssessmentCopy(locale);if(!local||!deliveryOptions[key])return value;const index=deliveryOptions[key].findIndex(o=>o.includes(value));return index<0?value:local.options[optionGroups.indexOf(key)][index];}
export function deliveryChoiceLabel(key,index,locale){return deliveryAssessmentCopy(locale)?.options[optionGroups.indexOf(key)][index]||deliveryOptions[key][index][locale==='zh'?1:0];}
