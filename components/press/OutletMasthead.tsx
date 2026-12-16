'use client';

export function formatOutletDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

interface OutletMastheadProps {
  outlet: string;
  variant?: 'badge' | 'inline' | 'strip';
}

export function OutletMasthead({ outlet, variant = 'strip' }: OutletMastheadProps) {
  const toneClass =
    variant === 'inline'
      ? 'inline-flex items-center gap-2 text-sand'
      : 'inline-flex items-center gap-2 text-charcoal/85 transition-colors group-hover:text-charcoal';

  if (outlet.includes('TheFork')) {
    return (
      <span className={toneClass}>
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 items-center justify-center border border-current font-sans text-[8px] font-bold tracking-tight"
        >
          TF
        </span>
        <span className="font-serif text-base font-semibold tracking-tight">
          The<span className="font-normal italic opacity-80">Fork</span>
        </span>
      </span>
    );
  }

  if (outlet.includes('Restaurant Guru')) {
    return (
      <span className={toneClass}>
        <span className="font-sans text-xs font-bold tracking-[0.12em] uppercase">
          Restaurant Guru
        </span>
      </span>
    );
  }

  if (outlet.includes('Google')) {
    return (
      <span className={toneClass}>
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current text-[9px] font-bold"
        >
          G
        </span>
        <span className="font-serif text-sm font-medium tracking-wide">
          Google Maps
        </span>
      </span>
    );
  }

  if (outlet.includes('Instagram')) {
    return (
      <span className={toneClass}>
        <span className="font-sans text-xs font-bold tracking-[0.14em] uppercase">
          Instagram
        </span>
      </span>
    );
  }

  if (outlet.includes('Marina')) {
    return (
      <span className={toneClass}>
        <span className="font-serif text-sm font-semibold tracking-wide italic">
          Marina Parque das Nações
        </span>
      </span>
    );
  }

  return (
    <span className={toneClass}>
      <span className="font-serif text-sm font-medium tracking-wide">
        {outlet}
      </span>
    </span>
  );
}
