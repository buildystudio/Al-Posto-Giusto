'use client';

import { SITE_COPY } from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';

export function ItalianTicker() {
  const { t } = useLanguage();
  const items = SITE_COPY.marquee;

  return (
    <div
      aria-hidden="true"
      className="marquee-shell relative overflow-hidden border-y border-rattan/25 bg-charcoal py-3 text-sand"
    >
      <div className="marquee-track items-center">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            className="flex shrink-0 items-center gap-7 pr-7 text-[11px] font-medium tracking-[0.22em] uppercase"
          >
            {items.map((item, idx) => (
              <span
                key={`${dupIdx}-${idx}`}
                className="inline-flex items-center gap-7 whitespace-nowrap"
              >
                <span className={idx % 2 === 0 ? 'text-sand/90' : 'font-serif text-sm tracking-[0.08em] italic normal-case text-rattan'}>
                  {t(item)}
                </span>
                <span className="h-1 w-1 rounded-full bg-rattan/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
