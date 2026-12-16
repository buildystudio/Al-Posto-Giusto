'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  GOOGLE_REVIEWS,
  PRESS_ARTICLES,
  RESTAURANT_INFO,
  SITE_COPY,
} from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';
import {
  MaskTextReveal,
  MotionReveal,
  ScrollHairline,
} from '@/components/common/MotionPrimitives';
import {
  formatOutletDomain,
  OutletMasthead,
} from '@/components/press/OutletMasthead';

const STRIP_OUTLETS = [
  'TheFork',
  'Google Maps',
  'Restaurant Guru',
  'Instagram',
  'Marina Parque das Nações',
];

export function PressSection() {
  const { lang, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [reviewIdx, setReviewIdx] = useState(0);

  const activeReview = GOOGLE_REVIEWS[reviewIdx] ?? GOOGLE_REVIEWS[0];
  const statusArticles = PRESS_ARTICLES.filter((item) => item.group === 'status');
  const featuredArticles = PRESS_ARTICLES.filter((item) => item.group === 'featured');
  const guideArticles = PRESS_ARTICLES.filter((item) => item.group === 'guides');

  function handleCycleReview(delta: -1 | 1) {
    setReviewIdx((prev) => (prev + delta + GOOGLE_REVIEWS.length) % GOOGLE_REVIEWS.length);
  }

  return (
    <section
      id="press"
      className="paper-grain scroll-mt-16 relative border-b border-charcoal/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-rattan/70" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.2em] text-bordeaux uppercase">
                  {t(SITE_COPY.press.kicker)}
                </span>
              </div>

              <MaskTextReveal>
                <h2
                  className="mt-4 font-serif text-4xl font-normal leading-[1.0] tracking-[-0.025em] text-charcoal sm:text-5xl lg:text-6xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t(SITE_COPY.press.title)}
                </h2>
              </MaskTextReveal>
            </div>

            <p
              className="max-w-sm text-sm leading-relaxed text-ink-muted sm:text-base"
              style={{ textWrap: 'pretty' }}
            >
              {t(SITE_COPY.press.subtitle)}
            </p>
          </div>
          <ScrollHairline />
        </MotionReveal>

        {/* Monochrome Editorial Publication Masthead Strip */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-charcoal/10 pb-7">
          {STRIP_OUTLETS.map((outlet) => (
            <div key={outlet}>
              <OutletMasthead outlet={outlet} variant="strip" />
            </div>
          ))}
        </div>

        {/* 12-Col Editorial Split: Guest Pull-Quote + Verified Status Panel */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-baseline gap-3.5">
                <span className="font-serif text-4xl font-normal tabular-nums text-charcoal sm:text-5xl">
                  {lang === 'en' ? RESTAURANT_INFO.googleRating : '4,5'}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-rattan" aria-label="4.5 out of 5 stars on Google and 9.0 out of 10 on TheFork">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3.5 w-3.5 ${
                          idx < 4 ? 'fill-rattan text-rattan' : 'fill-rattan/60 text-rattan'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <a
                    href={RESTAURANT_INFO.theForkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-bordeaux underline decoration-bordeaux/35 underline-offset-4 hover:text-bordeaux-dark"
                  >
                    <span>
                      {RESTAURANT_INFO.googleReviewCount}+ Google · {RESTAURANT_INFO.theForkReviewCount}+ TheFork ({RESTAURANT_INFO.theForkRating}/10)
                    </span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCycleReview(-1)}
                  aria-label={t(SITE_COPY.reviews.prevReview)}
                  className="press-scale inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-bordeaux hover:text-bordeaux focus-visible:outline-2 focus-visible:outline-bordeaux"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-[3.2rem] text-center text-xs font-medium tabular-nums text-ink-muted">
                  {String(reviewIdx + 1).padStart(2, '0')} / {String(GOOGLE_REVIEWS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => handleCycleReview(1)}
                  aria-label={t(SITE_COPY.reviews.nextReview)}
                  className="press-scale inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-bordeaux hover:text-bordeaux focus-visible:outline-2 focus-visible:outline-bordeaux"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 min-h-[145px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeReview.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0.01 }
                      : { opacity: 0.01, transform: 'translate3d(0, 6px, 0)' }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, transform: 'translate3d(0, 0, 0)' }
                  }
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.12 : 0.24,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  <blockquote className="font-serif text-xl italic leading-relaxed text-charcoal sm:text-2xl">
                    &ldquo;{activeReview.quote}&rdquo;
                  </blockquote>
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-semibold tracking-wide text-charcoal uppercase">
                      {activeReview.author}
                    </span>
                    <span aria-hidden="true" className="text-charcoal/30">·</span>
                    <span className="text-ink-muted">
                      {t(activeReview.badge)} ({t(activeReview.timeAgo)})
                    </span>
                    <span aria-hidden="true" className="text-charcoal/30">·</span>
                    <span className="font-medium text-bordeaux">
                      {t(activeReview.highlight)}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Minimal Obsidian Verified Status Panel */}
          <div className="glass-rim bg-charcoal p-7 text-sand lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-rattan uppercase">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{t(SITE_COPY.press.statusBox.badge)}</span>
            </div>

            <h3 className="mt-3 font-serif text-2xl font-normal leading-snug text-sand">
              {t(SITE_COPY.press.statusBox.title)}
            </h3>

            <p className="mt-2.5 text-xs leading-relaxed text-ash-muted sm:text-sm">
              {t(SITE_COPY.press.statusBox.body)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-sand/12 pt-4">
              {statusArticles.map((article) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-sand transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <OutletMasthead outlet={article.outlet} variant="inline" />
                  <span className="text-[11px] text-ash-muted">
                    ({t(article.dateLabel)})
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-rattan" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Press & Platform Ledger Rows */}
        <div className="mt-6">
          <div className="flex items-center justify-between pb-4">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-bordeaux uppercase">
              {t(SITE_COPY.press.featuredHeading)}
            </h3>
          </div>

          <div className="divide-y divide-charcoal/12 border-y border-charcoal/18">
            {featuredArticles.map((article) => {
              const isVideo = article.kind === 'video';
              const domain = formatOutletDomain(article.url);
              return (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-press-card="true"
                  className="group grid grid-cols-1 items-center gap-5 py-7 transition-colors hover:bg-charcoal/[0.025] md:grid-cols-12 md:gap-8 focus-visible:outline-2 focus-visible:outline-bordeaux"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
                    <OutletMasthead outlet={article.outlet} variant="strip" />
                    <div className="flex items-center gap-2 text-[11px] font-medium tabular-nums text-ink-muted">
                      <span>{t(article.dateLabel)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{domain}</span>
                    </div>
                  </div>

                  <div className="min-w-0 md:col-span-6">
                    <h4 className="font-serif text-xl font-normal leading-snug text-charcoal transition-colors group-hover:text-bordeaux sm:text-2xl">
                      {article.title}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {t(article.summary)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:col-span-3">
                    {article.imageSrc && (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                        <StaticImage
                          src={article.imageSrc}
                          alt={`${article.outlet}: ${article.title}`}
                          fill
                          sizes="(max-width: 768px) 80vw, 240px"
                          className={`hover-zoom-img object-cover ${
                            article.imageObjectPosition ?? 'object-center'
                          }`}
                        />
                        {isVideo && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sand/50 bg-charcoal/55 text-sand backdrop-blur-sm"
                          >
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          </span>
                        )}
                      </div>
                    )}
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-bordeaux transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              );
            })}
          </div>

          {/* Unboxed Horizontal City Guides Hairline */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
              {t(SITE_COPY.press.guidesHeading)}
            </span>
            {guideArticles.map((article) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 border-b border-charcoal/20 pb-0.5 text-xs font-medium text-charcoal transition-colors hover:border-bordeaux hover:text-bordeaux focus-visible:outline-2 focus-visible:outline-bordeaux"
              >
                <OutletMasthead outlet={article.outlet} variant="strip" />
                <span className="text-[11px] text-ink-muted">· {t(article.dateLabel)}</span>
                <ArrowUpRight className="h-3 w-3 text-bordeaux" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
