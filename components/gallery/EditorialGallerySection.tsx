'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Instagram } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  LOOKBOOK_PHOTOS,
  LookbookCategory,
  LookbookPhoto,
  RESTAURANT_INFO,
  SITE_COPY,
  VENUE_GALLERY,
} from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';
import { MaskTextReveal } from '@/components/common/MotionPrimitives';
import {
  LightboxSlide,
  PhotoLightbox,
} from '@/components/common/PhotoLightbox';
import { SocialEventsHub } from '@/components/social/SocialEventsHub';

type GalleryFilterId = 'all' | LookbookCategory;

const FILTER_IDS: GalleryFilterId[] = ['all', 'space', 'cuisine', 'nights'];
const CHAPTER_ORDER: LookbookCategory[] = ['space', 'cuisine', 'nights'];

const VENUE_CATEGORY_MAP: Record<string, { category: LookbookCategory; objectPosition: string }> = {
  'dining-tables': { category: 'space', objectPosition: 'object-center' },
  'pasta-wheel-prep': { category: 'cuisine', objectPosition: 'object-center' },
  'cannoli-pistacchio': { category: 'nights', objectPosition: 'object-center' },
};

export function EditorialGallerySection() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<GalleryFilterId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{ active: boolean; startX: number; scrollLeft: number; dragged: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    dragged: false,
  });

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 145,
    damping: 28,
    mass: 0.35,
  });

  const maxShift = useMotionValue(0);
  const rawTrackX = useTransform(
    [smoothProgress, maxShift],
    ([progress, shift]: number[]) => -(progress * shift)
  );
  const trackTransform = useMotionTemplate`translate3d(${rawTrackX}px, 0, 0)`;

  const watermarkX = useTransform(
    [smoothProgress, maxShift],
    ([progress, shift]: number[]) => (shift > 0 ? 110 - progress * 220 : 0)
  );
  const watermarkTransform = useMotionTemplate`translate3d(${watermarkX}px, 0, 0)`;

  const innerPhotoX = useTransform(
    [smoothProgress, maxShift],
    ([progress, shift]: number[]) => (shift > 0 ? -18 + progress * 36 : 0)
  );
  const innerPhotoScale = useTransform(maxShift, (shift) => (shift > 0 ? 1.12 : 1));
  const innerPhotoTransform = useMotionTemplate`translate3d(${innerPhotoX}px, 0, 0) scale(${innerPhotoScale})`;

  const desktopRailScale = useTransform(
    [smoothProgress, maxShift],
    ([progress, shift]: number[]) => (shift > 0 ? Math.max(0.06, progress) : 0.06)
  );
  const desktopRailTransform = useMotionTemplate`scaleX(${desktopRailScale})`;

  const allPhotos: LookbookPhoto[] = useMemo(() => {
    const venueConverted: LookbookPhoto[] = VENUE_GALLERY.map((photo) => {
      const mapping = VENUE_CATEGORY_MAP[photo.id] ?? {
        category: 'space' as LookbookCategory,
        objectPosition: 'object-center',
      };
      return {
        id: photo.id,
        src: photo.src,
        category: mapping.category,
        objectPosition: mapping.objectPosition,
        title: photo.title,
        caption: photo.caption,
        alt: photo.alt,
      };
    });
    const combined = [...LOOKBOOK_PHOTOS, ...venueConverted];
    return CHAPTER_ORDER.flatMap((cat) =>
      combined.filter((photo) => photo.category === cat)
    );
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'all') return allPhotos;
    return allPhotos.filter((photo) => photo.category === activeFilter);
  }, [activeFilter, allPhotos]);

  const chapterStartIndices = useMemo(() => {
    const map: Record<LookbookCategory, number> = { space: 0, cuisine: 0, nights: 0 };
    for (const cat of CHAPTER_ORDER) {
      const found = filteredPhotos.findIndex((p) => p.category === cat);
      map[cat] = found === -1 ? 0 : found;
    }
    return map;
  }, [filteredPhotos]);

  useMotionValueEvent(smoothProgress, 'change', (progress) => {
    if (maxShift.get() <= 0 || filteredPhotos.length <= 1) return;
    const clamped = Math.min(1, Math.max(0, progress));
    const idx = Math.min(
      filteredPhotos.length - 1,
      Math.max(0, Math.round(clamped * (filteredPhotos.length - 1)))
    );
    setActiveSlideIndex((prev) => (prev === idx ? prev : idx));
  });

  useEffect(() => {
    function measureRunway() {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      const runway = runwayRef.current;
      if (!viewport || !track || !runway) return;
      const isDesktop =
        !shouldReduceMotion &&
        typeof window !== 'undefined' &&
        window.matchMedia('(min-width: 1024px)').matches;
      if (!isDesktop || filteredPhotos.length <= 3) {
        maxShift.set(0);
        runway.style.removeProperty('--gallery-runway-h');
        return;
      }
      const shift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      maxShift.set(shift);
      if (shift <= 0) {
        runway.style.removeProperty('--gallery-runway-h');
        return;
      }
      const targetHeight = Math.round(
        window.innerHeight + Math.max(shift * 0.9, 600)
      );
      runway.style.setProperty('--gallery-runway-h', `${targetHeight}px`);
    }

    measureRunway();
    const ro = new ResizeObserver(measureRunway);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measureRunway);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureRunway);
    };
  }, [filteredPhotos.length, maxShift, shouldReduceMotion]);

  const lightboxSlides: LightboxSlide[] = useMemo(
    () =>
      filteredPhotos.map((photo) => ({
        id: photo.id,
        src: photo.src,
        title: t(photo.title),
        caption: t(photo.caption),
        alt: t(photo.alt),
        meta: t(SITE_COPY.gallery.filters[photo.category]),
      })),
    [filteredPhotos, t]
  );

  const safeSlideIndex = Math.min(
    Math.max(0, activeSlideIndex),
    Math.max(0, filteredPhotos.length - 1)
  );
  const passingCategory: LookbookCategory =
    filteredPhotos[safeSlideIndex]?.category ?? 'space';

  function jumpToSlide(targetIdx: number) {
    if (filteredPhotos.length <= 1) return;
    const ratio = targetIdx / (filteredPhotos.length - 1);
    if (
      !shouldReduceMotion &&
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1024px)').matches &&
      runwayRef.current &&
      maxShift.get() > 0
    ) {
      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollable = Math.max(
        1,
        runwayRef.current.offsetHeight - window.innerHeight
      );
      window.scrollTo({
        top: runwayTop + Math.round(ratio * scrollable),
        behavior: 'smooth',
      });
      return;
    }

    const scroller = viewportRef.current;
    if (!scroller) return;
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    scroller.scrollTo({
      left: Math.round(ratio * maxScroll),
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }

  function handleSelectFilter(nextFilter: GalleryFilterId) {
    setActiveFilter(nextFilter);
    setLightboxIndex(null);
    setScrollProgress(0);
    setActiveSlideIndex(0);
    if (
      !shouldReduceMotion &&
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1024px)').matches &&
      runwayRef.current
    ) {
      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      if (window.scrollY > runwayTop) {
        window.scrollTo({ top: runwayTop, behavior: 'smooth' });
      }
    }
    if (viewportRef.current) {
      viewportRef.current.scrollTo({
        left: 0,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  }

  function scrollFilmstrip(direction: -1 | 1) {
    if (
      !shouldReduceMotion &&
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1024px)').matches &&
      runwayRef.current &&
      maxShift.get() > 0
    ) {
      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollableRunway = Math.max(
        1,
        runwayRef.current.offsetHeight - window.innerHeight
      );
      const step = scrollableRunway * 0.28;
      const targetY = Math.max(
        runwayTop,
        Math.min(runwayTop + scrollableRunway, window.scrollY + direction * step)
      );
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const scroller = viewportRef.current;
    if (!scroller) return;
    const step = Math.max(320, Math.round(scroller.clientWidth * 0.72));
    scroller.scrollBy({
      left: direction * step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }

  function handleScrollUpdate() {
    const scroller = viewportRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    const p = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
    setScrollProgress(p);
    if (filteredPhotos.length > 1) {
      const idx = Math.min(
        filteredPhotos.length - 1,
        Math.max(0, Math.round(p * (filteredPhotos.length - 1)))
      );
      setActiveSlideIndex((prev) => (prev === idx ? prev : idx));
    }
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !viewportRef.current) return;
    if (!shouldReduceMotion && window.matchMedia('(min-width: 1024px)').matches) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: viewportRef.current.scrollLeft,
      dragged: false,
    };
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const state = dragStateRef.current;
    const scroller = viewportRef.current;
    if (!state.active || !scroller) return;
    const delta = e.clientX - state.startX;
    if (Math.abs(delta) > 8) {
      state.dragged = true;
    }
    scroller.scrollLeft = state.scrollLeft - delta;
  }

  function handlePointerUp() {
    dragStateRef.current.active = false;
  }

  function handleCardClick(index: number) {
    if (dragStateRef.current.dragged) {
      dragStateRef.current.dragged = false;
      return;
    }
    setLightboxIndex(index);
  }

  const usePinnedDesktopRunway = !shouldReduceMotion && filteredPhotos.length > 3;

  return (
    <section
      id="gallery"
      className="loft-glow scroll-mt-16 relative border-b border-sand/10 pb-20 pt-14 text-sand lg:pb-28 lg:pt-0"
    >
      <div
        ref={runwayRef}
        data-parallax-runway="gallery"
        className={`relative ${
          usePinnedDesktopRunway ? 'lg:h-[var(--gallery-runway-h,360vh)]' : ''
        }`}
      >
        <div
          className={
            usePinnedDesktopRunway
              ? 'lg:sticky lg:top-0 lg:flex lg:h-[100dvh] lg:flex-col lg:justify-between lg:overflow-hidden lg:pt-[76px] lg:pb-16'
              : ''
          }
        >
          {/* Drifting background editorial watermark behind desktop pinned strip */}
          {usePinnedDesktopRunway && (
            <motion.p
              aria-hidden="true"
              style={{ transform: watermarkTransform }}
              className="pointer-events-none absolute inset-x-0 top-[52%] hidden -translate-y-1/2 select-none whitespace-nowrap text-center font-serif text-[7rem] font-normal italic tracking-tight text-sand/[0.03] will-change-transform lg:block xl:text-[10rem]"
            >
              MARINA PARQUE DAS NAÇÕES · WINE · PIZZA · PASTA
            </motion.p>
          )}

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-8 bg-rattan/60" aria-hidden="true" />
                  <span className="text-[11px] font-medium tracking-[0.2em] text-rattan uppercase">
                    {t(SITE_COPY.gallery.kicker)}
                  </span>
                </div>

                <MaskTextReveal>
                  <h2
                    className="mt-1 font-serif text-2xl font-normal leading-[1.06] tracking-[-0.02em] text-sand sm:text-3xl lg:text-[2.25rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    {t(SITE_COPY.gallery.title)}
                  </h2>
                </MaskTextReveal>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 lg:flex-col lg:items-end">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="font-medium tabular-nums text-rattan">
                    {String(safeSlideIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredPhotos.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="text-sand/25">·</span>
                  <span className="text-ash-muted">
                    {t(SITE_COPY.gallery.filters[passingCategory])}
                  </span>
                </div>
                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-7 items-center gap-1.5 text-[11px] font-medium text-sand/75 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <Instagram className="h-3.5 w-3.5 text-rattan" aria-hidden="true" />
                  <span>{t(SITE_COPY.gallery.instagramCta)}</span>
                </a>
              </div>
            </div>

            {/* Whisper Hairline Filter Tabs */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-sand/12 pb-1">
              <div
                role="group"
                data-passing-category={passingCategory}
                aria-label={t(SITE_COPY.gallery.kicker)}
                className="no-scrollbar flex items-center gap-6 overflow-x-auto pb-0.5 sm:pb-0"
              >
                {FILTER_IDS.map((filterId) => {
                  const isSelected = activeFilter === filterId;
                  const isPassingHighlight =
                    activeFilter === 'all' && filterId === passingCategory;
                  return (
                    <button
                      key={filterId}
                      type="button"
                      onClick={() => handleSelectFilter(filterId)}
                      aria-pressed={isSelected}
                      data-active-passing={isPassingHighlight ? 'true' : undefined}
                      className={`press-scale relative min-h-9 shrink-0 py-1.5 text-xs font-medium tracking-[0.08em] whitespace-nowrap transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rattan ${
                        isSelected
                          ? 'text-sand'
                          : isPassingHighlight
                            ? 'text-rattan'
                            : 'text-sand/55 hover:text-sand/90'
                      }`}
                    >
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {isPassingHighlight && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-rattan"
                          />
                        )}
                        <span>{t(SITE_COPY.gallery.filters[filterId])}</span>
                      </span>

                      {isSelected && (
                        <motion.span
                          layoutId="lookbook-filter-pill"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.05 }
                              : { type: 'spring', stiffness: 420, damping: 36 }
                          }
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-sand"
                        />
                      )}
                      {isPassingHighlight && (
                        <motion.span
                          layoutId="gallery-passing-chapter"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.05 }
                              : { type: 'spring', stiffness: 380, damping: 34 }
                          }
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-rattan"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="hidden items-center gap-1 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollFilmstrip(-1)}
                  aria-label={t(SITE_COPY.gallery.scrollPrev)}
                  className="press-scale inline-flex min-h-8 min-w-8 items-center justify-center text-sand/65 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollFilmstrip(1)}
                  aria-label={t(SITE_COPY.gallery.scrollNext)}
                  className="press-scale inline-flex min-h-8 min-w-8 items-center justify-center text-sand/65 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Edge-to-Edge Frameless Photography Plates + Minimal Below-Image Captions */}
          <div className="relative z-10 mx-auto mt-3 w-full px-6 lg:px-10">
            <div
              ref={viewportRef}
              onScroll={handleScrollUpdate}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`no-scrollbar overflow-x-auto overscroll-x-contain pb-1 scroll-px-6 lg:scroll-px-10 ${
                usePinnedDesktopRunway
                  ? 'snap-x snap-mandatory cursor-grab active:cursor-grabbing lg:overflow-hidden lg:snap-none lg:cursor-default'
                  : 'snap-x snap-mandatory cursor-grab active:cursor-grabbing'
              }`}
            >
              <motion.div
                ref={trackRef}
                data-parallax-layer="gallery-track"
                style={usePinnedDesktopRunway ? { transform: trackTransform } : undefined}
                className="flex w-max items-end gap-6 will-change-transform lg:gap-8"
              >
                {filteredPhotos.map((photo, index) => {
                  const isWide = index % 3 === 1;
                  return (
                    <article
                      key={photo.id}
                      data-gallery-card="true"
                      className={`lookbook-slide shrink-0 snap-start lg:[animation:none] ${
                        isWide
                          ? 'w-[82vw] max-w-[440px] sm:w-[46vw] lg:w-[29vw] lg:max-w-[420px]'
                          : 'w-[76vw] max-w-[360px] sm:w-[38vw] lg:w-[21vw] lg:max-w-[310px]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleCardClick(index)}
                        aria-label={`${t(SITE_COPY.gallery.openLightbox)}: ${t(photo.title)}`}
                        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rattan"
                      >
                        <div
                          className={`relative w-full overflow-hidden bg-charcoal ${
                            isWide
                              ? 'aspect-[4/3] lg:h-[37vh] lg:max-h-[315px] lg:min-h-[220px]'
                              : 'aspect-[4/5] lg:h-[42vh] lg:max-h-[360px] lg:min-h-[245px]'
                          }`}
                        >
                          <motion.div
                            style={
                              usePinnedDesktopRunway
                                ? { transform: innerPhotoTransform }
                                : undefined
                            }
                            className="absolute inset-0 will-change-transform"
                          >
                            <StaticImage
                              src={photo.src}
                              alt={t(photo.alt)}
                              fill
                              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 420px"
                              className={`hover-zoom-img pointer-events-none object-cover ${
                                photo.objectPosition ?? 'object-center'
                              }`}
                            />
                          </motion.div>
                        </div>

                        <div className="mt-2.5 flex items-baseline justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <h3 className="truncate font-serif text-base font-normal text-sand transition-colors group-hover:text-rattan sm:text-lg">
                              {t(photo.title)}
                            </h3>
                          </div>
                          <Expand
                            className="h-3.5 w-3.5 shrink-0 text-sand/45 transition-colors group-hover:text-rattan"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    </article>
                  );
                })}
              </motion.div>
            </div>

            {/* Bottom Brass Hairline + Chapter Scrubber */}
            <div className="mx-auto mt-3 max-w-6xl">
              <div className="h-[1px] w-full overflow-hidden bg-sand/12">
                {usePinnedDesktopRunway ? (
                  <>
                    <motion.div
                      style={{ transform: desktopRailTransform }}
                      className="hidden h-full origin-left bg-rattan will-change-transform lg:block"
                    />
                    <div
                      className="h-full origin-left bg-rattan transition-transform duration-150 ease-out lg:hidden"
                      style={{ transform: `scaleX(${Math.max(0.06, scrollProgress)})` }}
                    />
                  </>
                ) : (
                  <div
                    className="h-full origin-left bg-rattan transition-transform duration-150 ease-out"
                    style={{ transform: `scaleX(${Math.max(0.06, scrollProgress)})` }}
                  />
                )}
              </div>

              {activeFilter === 'all' && (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 text-[11px]">
                  <div className="flex flex-wrap items-center gap-5">
                    {CHAPTER_ORDER.map((cat, idx) => {
                      const isCurrent = passingCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => jumpToSlide(chapterStartIndices[cat])}
                          className={`inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-rattan ${
                            isCurrent
                              ? 'font-semibold text-rattan'
                              : 'text-ash-muted hover:text-sand'
                          }`}
                        >
                          <span className="tabular-nums opacity-70">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{t(SITE_COPY.gallery.filters[cat])}</span>
                        </button>
                      );
                    })}
                  </div>
                  <span className="hidden text-ash-muted/80 sm:inline">
                    {t(SITE_COPY.gallery.dragHint)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Connected Online Channels Hub */}
      <SocialEventsHub />

      <PhotoLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
