import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe2, Pause, Play } from 'lucide-react';
import { FreightSectionMark } from '../FreightSectionVisual';
import { candidateInfo, candidatePath } from './model';

const groups = [
  { label: '加拿大与澳大利亚', countries: [['canada', 'ca'], ['australia', 'au']] },
  { label: '日本与韩国', countries: [['japan', 'jp'], ['south-korea', 'kr']] },
  {
    label: '东南亚',
    countries: [['vietnam', 'vn'], ['malaysia', 'my'], ['singapore', 'sg'], ['thailand', 'th'], ['indonesia', 'id'], ['philippines', 'ph']],
  },
  { label: '欧洲', countries: [['italy', 'it'], ['belgium', 'be'], ['poland', 'pl'], ['sweden', 'se']] },
  { label: '土耳其与非洲', countries: [['turkey', 'tr'], ['morocco', 'ma'], ['south-africa', 'za']] },
] as const;

export default function CountryRouteCarouselZh() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduced(motion.matches);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    const visibility = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .35 });
    visibility.observe(root);
    setReady(true);
    return () => {
      visibility.disconnect();
      motion.removeEventListener('change', syncMotion);
    };
  }, []);

  const cycle = playing && !reduced;
  useEffect(() => {
    if (!cycle || !visible || hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(index => (index + 1) % groups.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [cycle, visible, hovered]);

  function select(index: number) {
    setPlaying(false);
    setActive((index + groups.length) % groups.length);
  }

  return (
    <section className="freight-wrap freight-section freight-routes" id="country-sea-routes" ref={section}
      aria-labelledby="country-sea-routes-title" aria-roledescription="轮播"
      onFocusCapture={event => {
        if (!(event.target as HTMLElement).closest('[data-rotation-toggle]')) setPlaying(false);
      }}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}>
      <link rel="stylesheet" href="/media/freight-20260918/freight-destinations.css" precedence="freight-intent" />
      <div className="freight-routes-heading">
        <div>
          <h2 id="country-sea-routes-title"><FreightSectionMark icon={Globe2} />按目的地查看海运路线</h2>
          <p>选择国家查看航线、港口和当地交付说明。</p>
        </div>
        {ready && <div className="freight-route-controls" role="group" aria-label="轮播控制">
          {!reduced && <button type="button" data-rotation-toggle aria-label={cycle ? '暂停自动轮播' : '开始自动轮播'}
            onClick={() => setPlaying(cycle ? false : true)}>
            {cycle ? <Pause aria-hidden="true" size={17} /> : <Play aria-hidden="true" size={17} />}
          </button>}
          <button type="button" aria-label="上一组目的地" onClick={() => select(active - 1)}>
            <ChevronLeft aria-hidden="true" size={21} />
          </button>
          <button type="button" aria-label="下一组目的地" onClick={() => select(active + 1)}>
            <ChevronRight aria-hidden="true" size={21} />
          </button>
        </div>}
      </div>
      {ready && <div className="freight-route-regions" role="group" aria-label="目的地区域">
        {groups.map(({ label }, index) => <button key={label} type="button" aria-pressed={index === active}
          onClick={() => select(index)}>{label}</button>)}
      </div>}
      <div className="freight-route-slides" aria-live={cycle ? 'off' : 'polite'}>
        {groups.map(({ label, countries }, index) => (
          <div className="freight-route-slide" key={label} hidden={ready && index !== active}>
            <h3>{label}海运</h3>
            <ul>
              {countries.map(([country, code]) => (
                <li key={country}>
                  <a href={candidatePath(country, 'zh')}>
                    <span aria-hidden="true" className="freight-destination-flag"
                      style={{ backgroundImage: 'url(/images/flags/sea-destinations/' + code + '.svg)' }} />
                    <span>{candidateInfo(country, 'zh').name}</span>
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
