import React from 'react';
import {vietnameseHomeLink} from '../../vietnamese-preview/homeLocale';
import th from '../locales/planning/th-gulf.json';
import ar from '../locales/gulf/ar.mjs';
import zh from '../locales/planning/zh-gulf.json';
import fr from '../locales/planning/fr-gulf.json';
import es from '../locales/planning/es-gulf.json';
import pt from '../locales/planning/pt-gulf.json';
import ru from '../locales/planning/ru-gulf.json';
import tr from '../locales/planning/tr-gulf.json';
const copy={ar,zh,fr,es,pt,ru,tr,th};
const guide='/sourcing/commercial-kitchen-equipment-from-china/#commercial-kitchen-gulf';
export default function GulfIceEntry({locale}) {
 const link=locale==='vi'?vietnameseHomeLink(guide):{href:(locale==='zh'?'/zh-cn':'/'+locale)+guide};
 const label=locale==='vi'?'Kiểm thiết bị cho môi trường nóng'+(link.hrefLang==='en'?' · Tiếng Anh':''):copy[locale].entry;
 return <p className="category-market-note"><a {...link}>{label} ↓</a></p>;
}
