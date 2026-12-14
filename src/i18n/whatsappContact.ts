import type { Language } from './translations';

type AdditionalWhatsAppLocale = 'th' | 'vi' | 'ja' | 'ko' | 'pl' | 'id';
export type WhatsAppLocale = Language | AdditionalWhatsAppLocale;

export function whatsAppLocale(pathname: string, navigationLanguage: Language): WhatsAppLocale {
  const localPrefix = /^\/(th|vi|ja|ko|pl|id)(?:\/|$)/.exec(pathname);
  return localPrefix ? localPrefix[1] as AdditionalWhatsAppLocale : navigationLanguage;
}

export const whatsappContact: Record<WhatsAppLocale, { team: string; label: string; message: string }> = {
  en: {
    team: 'Contact our China team',
    label: 'Contact our China team on WhatsApp',
    message: 'Hi DDNZ / Heaven Born, I’m interested in sourcing or logistics support from China. Can we talk?',
  },
  zh: {
    team: '联系中国团队',
    label: '通过 WhatsApp 联系中国团队',
    message: '您好，DDNZ / Heaven Born，我想咨询中国采购或货运服务，可以沟通一下吗？',
  },
  ru: {
    team: 'Связаться с командой в Китае',
    label: 'Связаться с командой в Китае через WhatsApp',
    message: 'Здравствуйте, DDNZ / Heaven Born! Меня интересуют услуги закупки или логистики из Китая. Можем обсудить?',
  },
  fr: {
    team: 'Contacter l’équipe en Chine',
    label: 'Contacter l’équipe en Chine sur WhatsApp',
    message: 'Bonjour DDNZ / Heaven Born, je souhaite discuter de vos services de sourcing ou de logistique depuis la Chine. Pouvons-nous échanger ?',
  },
  es: {
    team: 'Contactar con el equipo en China',
    label: 'Contactar con el equipo en China por WhatsApp',
    message: 'Hola DDNZ / Heaven Born, me interesan sus servicios de abastecimiento y logística desde China. ¿Podemos hablar?',
  },
  ar: {
    team: 'تواصل مع فريقنا في الصين',
    label: 'تواصل مع فريقنا في الصين عبر WhatsApp',
    message: 'مرحباً DDNZ / Heaven Born، أنا مهتم بخدمات التوريد والشحن من الصين. هل يمكننا التحدث؟',
  },
  pt: {
    team: 'Fale com a equipe na China',
    label: 'Fale com a equipe na China pelo WhatsApp',
    message: 'Olá DDNZ / Heaven Born, tenho interesse em apoio de sourcing ou logística a partir da China. Podemos conversar?',
  },
  tr: {
    team: 'Çin ekibimizle iletişime geçin',
    label: 'WhatsApp üzerinden Çin ekibimizle iletişime geçin',
    message: 'Merhaba DDNZ / Heaven Born, Çin’den tedarik veya lojistik desteğiyle ilgileniyorum. Görüşebilir miyiz?',
  },
  th: {
    team: 'ติดต่อทีมงานในจีน',
    label: 'ติดต่อทีมงานในจีนทาง WhatsApp',
    message: 'สวัสดี ทีม DDNZ / Heaven Born สนใจสอบถามเรื่องการจัดหาสินค้าหรือการขนส่งจากจีน ขอข้อมูลเพิ่มเติมได้ไหม',
  },
  vi: {
    team: 'Liên hệ đội ngũ tại Trung Quốc',
    label: 'Liên hệ đội ngũ tại Trung Quốc qua WhatsApp',
    message: 'Chào DDNZ / Heaven Born, tôi muốn trao đổi về việc tìm nguồn hàng hoặc vận chuyển từ Trung Quốc. Bên mình có thể tư vấn giúp tôi không?',
  },
  ja: {
    team: '中国チームに相談',
    label: 'WhatsAppで中国チームに相談',
    message: 'DDNZ / Heaven Born ご担当者様、中国からの調達または物流について相談したいです。ご案内いただけますか。',
  },
  ko: {
    team: '중국 현지 팀에 문의',
    label: 'WhatsApp으로 중국 현지 팀에 문의',
    message: '안녕하세요, DDNZ / Heaven Born. 중국에서의 상품 소싱이나 물류 지원에 관해 문의드립니다. 상담 가능할까요?',
  },
  pl: {
    team: 'Kontakt z zespołem w Chinach',
    label: 'Kontakt z zespołem w Chinach przez WhatsApp',
    message: 'Dzień dobry, DDNZ / Heaven Born. Chcę zapytać o pomoc w zakupach lub transporcie z Chin. Czy możemy porozmawiać?',
  },
  id: {
    team: 'Hubungi tim kami di Tiongkok',
    label: 'Hubungi tim kami di Tiongkok lewat WhatsApp',
    message: 'Halo DDNZ / Heaven Born, saya ingin bertanya tentang pengadaan barang atau pengiriman dari Tiongkok. Bisa dibantu?',
  },
};
