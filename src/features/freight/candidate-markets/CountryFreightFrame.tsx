import type { ReactNode } from 'react';

export default function CountryFreightFrame({ country, language, rtl, children }: {
  country: string;
  language: string;
  rtl?: boolean;
  children: ReactNode;
}) {
  return <main id="main-content" className="country-editorial gulf-page candidate-freight"
    lang={language} dir={rtl ? 'rtl' : 'ltr'} data-country-cargo-planning={country}>
    <div className="gulf-wrap">{children}</div>
  </main>;
}
