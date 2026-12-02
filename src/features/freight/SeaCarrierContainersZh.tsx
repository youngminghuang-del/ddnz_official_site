import { Container } from 'lucide-react';
import { FreightSectionMark } from './FreightSectionVisual';

const containers = [
  {
    id: 'msc', name: 'MSC', company: '地中海航运',
    width: 633, height: 342, position: 'center',
    alt: '成排叠放的黄色集装箱，箱壁印有黑色 MSC 标识',
    author: 'MKGR25', license: '公有领域', licenseUrl: null,
    source: 'https://commons.wikimedia.org/wiki/File:Containers_MSC.jpg',
  },
  {
    id: 'one', name: 'ONE', company: '海洋网联船务',
    width: 960, height: 707, position: 'center 40%',
    alt: '洋红色集装箱侧壁上的白色 ONE 与 Ocean Network Express 字样',
    author: 'Tony Webster', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:ONE_Ocean_Network_Express_(53659539818).jpg',
  },
  {
    id: 'oocl', name: 'OOCL', company: '东方海外',
    width: 800, height: 600, position: 'center 24%',
    alt: '浅灰色 OOCL 集装箱的柜门和侧壁，带红色箱身标识',
    author: 'Gazouya-japan', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Container_%E3%80%90_22G1_%E3%80%91_OOLU_290121%286%29_%E3%80%90_Container_pictures_taken_in_Japan_%E3%80%91.jpg',
  },
  {
    id: 'evergreen', name: 'EVERGREEN', company: '长荣海运',
    width: 800, height: 569, position: 'center 30%',
    alt: '蓝天下的绿色长荣集装箱，侧壁印有白色 EVERGREEN 标识',
    author: 'Col André Kritzinger', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Evergreen_45G1_EITU_123150_1.jpg',
  },
  {
    id: 'hapag', name: 'Hapag-Lloyd', company: '赫伯罗特',
    width: 800, height: 608, position: 'center 38%',
    alt: '橙色赫伯罗特集装箱一角及带蓝黑色 Hapag-Lloyd 标识的侧壁',
    author: 'Wikideas1', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Hapag_-_Lloyd_container_on_chassis_01.webp',
  },
  {
    id: 'cma-cgm', name: 'CMA CGM', company: '达飞海运',
    width: 800, height: 600, position: 'center 37%',
    alt: '蓝色达飞集装箱侧壁及端部，带红蓝色 CMA CGM 标识',
    author: 'Col André Kritzinger', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:CMA_CGM_22G1_ECMU_145041_6.jpg',
  },
] as const;

const assets = '/media/freight-20260918/carrier-containers/';

export default function SeaCarrierContainersZh() {
  return (
    <section className="sea-carrier-containers" id="fcl-carrier-containers" aria-labelledby="sea-carrier-containers-title">
      <h3 id="sea-carrier-containers-title"><FreightSectionMark icon={Container} />船公司集装箱外观实拍</h3>
      <div className="sea-carrier-photos">
        {containers.map(({ id, name, company, width, height, position, alt }) => {
          const file = assets + id;
          const src = `${file}-${width}.webp`;
          return (
            <figure key={id}>
              <img src={src} srcSet={`${file}-384.webp 384w, ${src} ${width}w`}
                sizes="(max-width: 350px) calc(100vw - 40px), (max-width: 900px) 46vw, 390px"
                width={width} height={height} alt={alt} style={{ objectPosition: position }} loading="lazy" decoding="async" />
              <figcaption><strong><bdi>{name}</bdi><span>{company}</span></strong></figcaption>
            </figure>
          );
        })}
      </div>
      <details className="sea-carrier-credits">
        <summary>图片来源</summary>
        <ul>
          {containers.map(({ id, name, author, license, licenseUrl, source }) => (
            <li key={id}><bdi>{name}</bdi> · <a href={source}>{author}</a> · {licenseUrl ? <a href={licenseUrl}>{license}</a> : license}</li>
          ))}
        </ul>
        <p>图片经缩放及裁切展示。</p>
      </details>
    </section>
  );
}
