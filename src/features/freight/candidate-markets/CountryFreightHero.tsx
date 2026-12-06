import type { ReactNode } from 'react';

export default function CountryFreightHero({ children, map, clearWhatsApp }: {
  children: ReactNode;
  map: ReactNode;
  clearWhatsApp?: boolean;
}) {
  return (
    <header className="gulf-hero">
      <div className="gulf-hero-copy" data-whatsapp-clear={clearWhatsApp || undefined}>{children}</div>
      <div className="candidate-hero-map" data-whatsapp-clear={clearWhatsApp || undefined}>{map}</div>
    </header>
  );
}
