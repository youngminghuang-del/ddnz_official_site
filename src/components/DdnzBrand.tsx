import { brandAsset } from './brandAsset.mjs';
import './ddnz-brand.css';

/** The surrounding link provides the localized accessible name. */
export default function DdnzBrand() {
  return <span className="ddnz-brand" dir="ltr" aria-hidden="true">
    <picture>
      <source type="image/webp" srcSet={brandAsset.webp} />
      <img className="ddnz-brand__lockup" src={brandAsset.png} width={brandAsset.width} height={brandAsset.height} alt="" />
    </picture>
  </span>;
}
