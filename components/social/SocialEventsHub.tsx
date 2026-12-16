'use client';

import { ArrowUpRight, Compass, Star, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO, SITE_COPY, SOCIAL_REELS } from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';
import { ScrollHairline } from '@/components/common/MotionPrimitives';
import type { Language, SocialPlatform } from '@/types/restaurant';

const HUB_LABELS = {
  eyebrow: {
    pt: 'Canais Ligados · Especialidades & Marina',
    en: 'Connected Channels · Signatures & Marina',
    it: 'Canali Collegati · Specialità & Marina',
    fr: 'Canaux Connectés · Signatures & Marina',
    es: 'Canales Conectados · Especialidades y Marina',
    de: 'Vernetzte Kanäle · Spezialitäten & Marina',
  },
  heading: {
    pt: 'TheFork, Instagram & Marina Parque das Nações',
    en: 'TheFork, Instagram & Marina Parque das Nações',
    it: 'TheFork, Instagram & Marina Parque das Nações',
    fr: 'TheFork, Instagram & Marina Parque das Nações',
    es: 'TheFork, Instagram y Marina Parque das Nações',
    de: 'TheFork, Instagram & Marina Parque das Nações',
  },
  traditionBadge: {
    pt: 'Rituais à Mesa · Al Posto Giusto',
    en: 'House Rituals · Al Posto Giusto',
    it: 'Rituali di Casa · Al Posto Giusto',
    fr: 'Rituels Maison · Al Posto Giusto',
    es: 'Rituales de la Casa · Al Posto Giusto',
    de: 'Hausrituale · Al Posto Giusto',
  },
  theForkCta: {
    pt: 'Reservar no TheFork (9,0/10)',
    en: 'Book on TheFork (9.0/10)',
    it: 'Prenota su TheFork (9,0/10)',
    fr: 'Réserver sur TheFork (9,0/10)',
    es: 'Reservar en TheFork (9,0/10)',
    de: 'Auf TheFork buchen (9,0/10)',
  },
  channelGuru: {
    pt: 'Restaurant Guru',
    en: 'Restaurant Guru',
    it: 'Restaurant Guru',
    fr: 'Restaurant Guru',
    es: 'Restaurant Guru',
    de: 'Restaurant Guru',
  },
} satisfies Record<string, Record<Language, string>>;

function PlatformGlyph({ platform }: { platform: SocialPlatform }) {
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 shrink-0 fill-none stroke-current stroke-[1.8]">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === 'thefork') {
    return <UtensilsCrossed className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  return <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
}

export function SocialEventsHub() {
  const { t } = useLanguage();

  return (
    <div id="social-hub" className="mx-auto mt-16 max-w-6xl px-6 lg:mt-24 lg:px-8">
      <ScrollHairline tone="light" className="mb-14" />

      {/* Top Editorial Spread Header & Borderless Connected Channel Hairline */}
      <div className="flex flex-col justify-between gap-6 border-b border-sand/12 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.2em] text-rattan uppercase">
            {t(HUB_LABELS.eyebrow)}
          </p>
          <h3
            className="mt-3 font-serif text-3xl font-normal leading-[1.04] tracking-[-0.02em] text-sand sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t(HUB_LABELS.heading)}
          </h3>
        </div>

        <nav
          aria-label="Online channels"
          className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-sand/80"
        >
          <a
            href={RESTAURANT_INFO.theForkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
          >
            <PlatformGlyph platform="thefork" />
            <span>TheFork ({RESTAURANT_INFO.theForkRating}/10)</span>
            <ArrowUpRight className="h-3 w-3 text-rattan" aria-hidden="true" />
          </a>

          <a
            href={RESTAURANT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
          >
            <PlatformGlyph platform="instagram" />
            <span>{RESTAURANT_INFO.instagramHandle}</span>
            <ArrowUpRight className="h-3 w-3 text-rattan" aria-hidden="true" />
          </a>

          <a
            href={RESTAURANT_INFO.restaurantGuruUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sand/80 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
          >
            <span>{t(HUB_LABELS.channelGuru)}</span>
            <ArrowUpRight className="h-3 w-3 text-rattan" aria-hidden="true" />
          </a>

          <a
            href={RESTAURANT_INFO.mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-rattan transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-rattan"
          >
            <Star className="h-3 w-3 fill-rattan text-rattan" aria-hidden="true" />
            <span>
              {RESTAURANT_INFO.googleRating} ({RESTAURANT_INFO.googleReviewCount}+)
            </span>
          </a>
        </nav>
      </div>

      {/* 4 Borderless Vertical Visual Highlight Posters (zero mobile horizontal overflow) */}
      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4 md:gap-7">
        {SOCIAL_REELS.map((reel) => (
          <a
            key={reel.id}
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal-soft">
              <StaticImage
                src={reel.imageSrc}
                alt={t(reel.title)}
                fill
                sizes="(max-width: 768px) 46vw, 24vw"
                className={`hover-zoom-img object-cover ${reel.objectPosition ?? 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/20"
              />
            </div>

            <div className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[10px] font-medium tracking-[0.08em] text-rattan uppercase sm:text-[11px]">
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <PlatformGlyph platform={reel.platform} />
                <span className="truncate">{reel.handle}</span>
              </span>
              <span className="shrink-0 tabular-nums text-ash-muted">{reel.duration}</span>
            </div>
            <p className="mt-1 font-serif text-base font-normal leading-snug text-sand transition-colors group-hover:text-rattan sm:text-lg">
              {t(reel.title)}
            </p>
          </a>
        ))}
      </div>

      {/* Open Unboxed 3-Column House Rituals Strip */}
      <div className="mt-16 border-t border-sand/12 pt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-rattan uppercase">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t(HUB_LABELS.traditionBadge)}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={RESTAURANT_INFO.theForkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale inline-flex min-h-9 items-center gap-2 rounded-full border border-sand/25 px-5 py-1.5 text-xs font-medium text-sand transition-colors hover:border-rattan hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
            >
              <span>{t(HUB_LABELS.theForkCta)}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-rattan" aria-hidden="true" />
            </a>

            <a
              href="#events"
              className="inline-flex items-center gap-1 border-b border-rattan/40 pb-0.5 text-xs font-medium text-rattan transition-colors hover:border-sand hover:text-sand"
            >
              <span>{t(SITE_COPY.nav.events)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {SITE_COPY.agenda.items.map((item, idx) => (
            <div key={item.title.en} className="border-t border-sand/12 pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[11px] font-semibold tabular-nums text-rattan">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[11px] font-medium tracking-wide text-ash-muted">
                  {t(item.cadence)}
                </span>
              </div>
              <h4 className="mt-2 font-serif text-xl font-normal text-sand sm:text-2xl">
                {t(item.title)}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-ash-muted sm:text-sm">
                {t(item.description)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
