import { candidatePrefix } from './model';
import { SeaDeliveryOptions, SeaEvidenceGallery } from './SeaDeliverySections';
import { thailandDeliveryCopy } from './thailandDeliveryCopy';

export default function ThailandDeliveryContent({ locale }: {locale: keyof typeof thailandDeliveryCopy}) {
  const copy = thailandDeliveryCopy[locale];
  return (
    <section id="arrival" className="gulf-section">
      <h2>{copy.heading}</h2>
      <SeaDeliveryOptions options={copy.options} prefix={candidatePrefix(locale)}/>
      <h3>{copy.photoHeading}</h3>
      <SeaEvidenceGallery photos={copy.photos}/>
    </section>
  );
}
