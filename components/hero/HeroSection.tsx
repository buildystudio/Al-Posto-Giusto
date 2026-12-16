'use client';

import { useState } from 'react';
import { ArrowDownRight, CalendarCheck, Star } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useLenis } from 'lenis/react';
import { RESTAURANT_INFO, SITE_COPY } from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';
import { ReservationModal } from '@/components/common/ReservationModal';
import { MagneticWrapper } from '@/components/common/MotionPrimitives';

export function HeroSection() {
  const { t } = useLanguage();
  const lenis = useLenis();
  const [reserveOpen, setReserveOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 120, damping: 24, mass: 0.4 });

  const bgY = useTransform(smoothScrollY, [0, 900], [0, 180]);
  const bgScale = useTransform(smoothScrollY, [0, 900], [1.02, 1.16]);
  const bgTransform = useMotionTemplate`translate3d(0, ${bgY}px, 0) scale(${bgScale})`;

  const textY = useTransform(smoothScrollY, [0, 750], [0, -85]);
  const textOpacity = useTransform(smoothScrollY, [0, 680], [1, 0.14]);
  const textTransform = useMotionTemplate`translate3d(0, ${textY}px, 0)`;

  const cardY = useTransform(smoothScrollY, [0, 800], [0, -40]);
  const cardScale = useTransform(smoothScrollY, [0, 800], [1, 0.96]);
  const cardOpacity = useTransform(smoothScrollY, [0, 700], [1, 0.25]);
  const cardTransform = useMotionTemplate`translate3d(0, ${cardY}px, 0) scale(${cardScale})`;

  function handleAnchorScroll(
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) {
    if (lenis) {
      e.preventDefault();
      lenis.scrollTo(targetId, { offset: -64, duration: 1.05 });
    }
  }

  return (
    <section
      aria-label="Al Posto Giusto Lisboa"
      data-parallax-hero="true"
      className="relative flex min-h-screen min-h-[100svh] flex-col justify-between overflow-hidden bg-charcoal pt-20 text-sand lg:sticky lg:top-0 lg:z-0"
    >
      {/* Checkered marina terrace table with pasta & sparkling sangria backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          data-parallax-layer="hero-bg"
          style={shouldReduceMotion ? undefined : { transform: bgTransform }}
          className="absolute inset-0 will-change-transform"
        >
          <StaticImage
            src="/images/pasta-shrimp-drinks"
            alt={t(SITE_COPY.hero.imageAlt)}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        {/* Warm espresso & Barolo filmic veil keeping headline legible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/35 to-charcoal/88"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/35 to-transparent"
        />
        <div aria-hidden="true" className="cinema-grain absolute inset-0" />
      </div>

      {/* Center Monumental Typography (Unboxed Editorial Canvas) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <motion.div
          data-parallax-layer="hero-text"
          style={
            shouldReduceMotion
              ? undefined
              : { transform: textTransform, opacity: textOpacity }
          }
          className="will-change-transform"
        >
          <div className="hero-reveal-eyebrow flex items-center gap-3">
            <span className="tricolore-rule" aria-hidden="true">
              <span className="bg-basil" />
              <span className="bg-sand" />
              <span className="bg-bordeaux" />
            </span>
            <span className="text-[11px] font-medium tracking-[0.22em] text-rattan uppercase sm:text-xs">
              {t(SITE_COPY.hero.eyebrow)}
            </span>
          </div>

          <h1
            className="mt-6 max-w-4xl min-h-[2.1em] overflow-hidden font-serif text-[clamp(2.75rem,7vw,6rem)] font-normal leading-[0.97] tracking-[-0.025em] text-sand"
            style={{ textWrap: 'balance' }}
          >
            <span className="mask-reveal-lead">
              {t(SITE_COPY.hero.headline)}
            </span>
          </h1>
        </motion.div>
      </div>

      {/* Bottom Unboxed Editorial Action + Architectural Colophon Strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-8 pr-6 sm:pb-10 lg:px-8 lg:pr-56">
        <div className="flex flex-col justify-between gap-8 border-t border-sand/18 pt-6 lg:flex-row lg:items-end">
          <div className="hero-reveal-support max-w-xl">
            <p
              className="text-sm leading-relaxed text-sand/85 sm:text-base"
              style={{ textWrap: 'pretty' }}
            >
              {t(SITE_COPY.hero.subheadline)}
            </p>

            <div className="hero-reveal-cta mt-6 flex flex-wrap items-center gap-6">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => setReserveOpen(true)}
                  data-webmcp-tool="open_table_reservation"
                  data-webmcp-action="open_reservation_modal_hero"
                  data-webmcp-intent="conversion"
                  className="press-scale inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-bordeaux px-7 py-3 text-xs font-medium tracking-[0.1em] text-sand uppercase whitespace-nowrap shadow-xl hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
                >
                  <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(SITE_COPY.hero.ctaPrimary)}</span>
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href="#menu"
                  onClick={(e) => handleAnchorScroll(e, '#menu')}
                  data-webmcp-intent="navigation"
                  className="inline-flex min-h-10 items-center gap-2 border-b border-sand/35 pb-1 text-xs font-medium tracking-[0.12em] text-sand uppercase whitespace-nowrap transition-colors hover:border-rattan hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
                >
                  <span>{t(SITE_COPY.hero.ctaSecondary)}</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0 text-rattan" aria-hidden="true" />
                </a>
              </MagneticWrapper>
            </div>
          </div>

          {/* Unboxed Architectural Colophon Meta */}
          <motion.div
            data-parallax-layer="hero-card"
            style={
              shouldReduceMotion
                ? undefined
                : { transform: cardTransform, opacity: cardOpacity }
            }
            className="hidden shrink-0 will-change-transform flex-col items-end gap-1.5 text-right text-xs text-sand/80 lg:flex"
          >
            <div className="hero-reveal-card flex flex-col items-end gap-1.5">
              <p className="font-serif text-lg italic text-sand">
                Al Posto Giusto · Pizzeria &amp; Lounge Bar
              </p>
              <p className="tabular-nums text-rattan">
                {t(SITE_COPY.hero.hoursSummary)} · {RESTAURANT_INFO.neighborhood}
              </p>
              <div className="mt-1 flex items-center gap-3 text-[11px] text-ash-muted">
                <span className="inline-flex items-center gap-1 tabular-nums text-sand/90">
                  <Star className="h-3 w-3 fill-rattan text-rattan" aria-hidden="true" />
                  <span>
                    TheFork {RESTAURANT_INFO.theForkRating}/10 ({RESTAURANT_INFO.theForkReviewCount}+) · Google {RESTAURANT_INFO.googleRating}
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href="#press"
                  onClick={(e) => handleAnchorScroll(e, '#press')}
                  className="inline-flex items-center gap-1.5 text-sand/85 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{t(SITE_COPY.visit.openStatusBadge)}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </section>
  );
}
