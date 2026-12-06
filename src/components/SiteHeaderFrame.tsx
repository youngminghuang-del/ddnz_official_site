import type { ReactNode, Ref } from 'react';

export function SiteHeaderFrame({ language, direction = 'ltr', mobileOpen, headerRef, children }: {
  language: string;
  direction?: 'ltr' | 'rtl';
  mobileOpen?: boolean;
  headerRef?: Ref<HTMLElement>;
  children: ReactNode;
}) {
  return (
    <header lang={language} dir={direction} data-mobile-open={mobileOpen || undefined} ref={headerRef}
      className="ddnz-home sticky top-0 z-50 border-b border-slate-200/90 bg-white/96 backdrop-blur-xl">
      {children}
    </header>
  );
}

export function FreightExecutorRibbon({ label }: { label: string }) {
  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-[var(--ddnz-ink)] text-white" aria-label={label}>
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,var(--ddnz-purple),var(--ddnz-coral))]" aria-hidden="true" />
      <div className="mx-auto flex min-h-9 max-w-[1536px] items-center justify-center gap-2.5 px-5 py-1.5 text-center sm:px-8 lg:px-12">
        <span className="grid h-6 w-10 shrink-0 place-items-center rounded-[4px] bg-white/95 p-1" aria-hidden="true">
          <img src="/images/brand/heaven-born-wing-logo-v1.png" alt="" width="420" height="295" className="h-full w-auto" />
        </span>
        <span className="text-[11px] font-semibold leading-4 tracking-[0.025em] text-slate-200 sm:text-xs">
          <span className="md:hidden">{label}</span>
          <span className="hidden md:inline">{label}</span>
        </span>
      </div>
    </div>
  );
}
