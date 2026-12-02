import type { LucideIcon } from 'lucide-react';

export function FreightSectionMark({ icon: Icon }: { icon: LucideIcon }) {
  return <span className="freight-section-mark" aria-hidden="true"><Icon size={19} strokeWidth={1.65} /></span>;
}

export function FreightEditorialPhoto({ name, height, alt, caption }: {
  name: string;
  height: number;
  alt: string;
  caption: string;
}) {
  const src = '/media/freight-20260918/' + name;

  return (
    <figure className="freight-editorial-photo">
      <img src={src + '-960.webp'} srcSet={src + '-480.webp 480w, ' + src + '-960.webp 960w'}
        sizes="(max-width: 719px) calc(100vw - 40px), (max-width: 980px) 40vw, 420px"
        width={960} height={height} alt={alt} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
