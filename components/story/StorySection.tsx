'use client';

import { useMemo, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  HIGHLIGHT_ITEMS,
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
  LightboxSlide,
  PhotoLightbox,
} from '@/components/common/PhotoLightbox';

export function StorySection() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const storyRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  // Differential 3-plane parallax across the asymmetric Break-Grid Magazine Spread
  const archY = useTransform(smoothProgress, [0, 1], [24, -24]);
  const archTransform = useMotionTemplate`translate3d(0, ${archY}px, 0)`;

  const innerY = useTransform(smoothProgress, [0, 1], [-36, 36]);
  const innerTransform = useMotionTemplate`translate3d(0, ${innerY}px, 0) scale(1.14)`;

  const plate2Y = useTransform(smoothProgress, [0, 1], [52, -52]);
  const plate2Transform = useMotionTemplate`translate3d(0, ${plate2Y}px, 0)`;

  const plate3InnerY = useTransform(smoothProgress, [0, 1], [-32, 32]);
  const plate3InnerTransform = useMotionTemplate`translate3d(0, ${plate3InnerY}px, 0) scale(1.14)`;

  const highlightSlides: LightboxSlide[] = useMemo(
    () =>
      HIGHLIGHT_ITEMS.map((item) => ({
        id: item.id,
        src: item.imageSrc,
        title: t(item.title),
        caption: t(item.description),
        alt: t(item.imageAlt),
        meta: t(item.category),
      })),
    [t]
  );

  const plateOne = HIGHLIGHT_ITEMS[0];
  const plateTwo = HIGHLIGHT_ITEMS[1];
  const plateThree = HIGHLIGHT_ITEMS[2];

  return (
    <section
      ref={storyRef}
      id="story"
      className="paper-grain scroll-mt-16 relative border-b border-charcoal/10 py-24 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Top Editorial Manifesto & Generous Whitespace */}
        <MotionReveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-rattan/70" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-bordeaux uppercase">
              {t(SITE_COPY.story.kicker)}
            </span>
          </div>

          <MaskTextReveal>
            <h2
              className="mt-5 max-w-4xl font-serif text-4xl font-normal leading-[0.98] tracking-[-0.025em] text-charcoal sm:text-5xl lg:text-[4.15rem]"
              style={{ textWrap: 'balance' }}
            >
              {t(SITE_COPY.story.title)}
            </h2>
          </MaskTextReveal>

          <div
            className="mt-10 grid grid-cols-1 gap-6 text-sm leading-relaxed text-ink-muted md:grid-cols-12 md:gap-12 sm:text-base"
            style={{ textWrap: 'pretty' }}
          >
            <p className="md:col-span-5 md:col-start-2">
              {t(SITE_COPY.story.paragraph1)}
            </p>
            <p className="md:col-span-5">
              {t(SITE_COPY.story.paragraph2)}
            </p>
          </div>
        </MotionReveal>

        {/* Break-Grid Row 1: Wide Atmospheric Long-Table Plate + Floating Bar Portrait */}
        <div className="mt-16 grid grid-cols-1 items-start gap-10 md:mt-24 md:grid-cols-12 lg:gap-14">
          {plateOne && (
            <motion.div
              data-parallax-layer="story-arch"
              style={shouldReduceMotion ? undefined : { transform: archTransform }}
              className="will-change-transform md:col-span-7"
            >
              <button
                type="button"
                data-story-plate="true"
                onClick={() => setLightboxIndex(0)}
                aria-label={`${t(SITE_COPY.gallery.openLightbox)}: ${t(plateOne.title)}`}
                className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bordeaux"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-charcoal">
                  <motion.div
                    data-parallax-layer="story-arch-inner"
                    style={shouldReduceMotion ? undefined : { transform: innerTransform }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <StaticImage
                      src={plateOne.imageSrc}
                      alt={t(plateOne.imageAlt)}
                      fill
                      sizes="(max-width: 768px) 100vw, 56vw"
                      className={`hover-zoom-img object-cover ${plateOne.objectPosition ?? 'object-center'}`}
                    />
                  </motion.div>
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-charcoal/12 pb-3">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="text-[11px] font-medium tabular-nums text-bordeaux">
                      01
                    </span>
                    <span className="truncate font-serif text-lg font-medium text-charcoal transition-colors group-hover:text-bordeaux sm:text-xl">
                      {t(plateOne.title)}
                    </span>
                  </div>
                  <Expand
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-bordeaux"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </motion.div>
          )}

          {plateTwo && (
            <motion.div
              data-parallax-layer="story-portrait"
              style={shouldReduceMotion ? undefined : { transform: plate2Transform }}
              className="will-change-transform md:col-span-5 md:mt-20"
            >
              <button
                type="button"
                data-story-plate="true"
                onClick={() => setLightboxIndex(1)}
                aria-label={`${t(SITE_COPY.gallery.openLightbox)}: ${t(plateTwo.title)}`}
                className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bordeaux"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-charcoal">
                  <StaticImage
                    src={plateTwo.imageSrc}
                    alt={t(plateTwo.imageAlt)}
                    fill
                    sizes="(max-width: 768px) 100vw, 38vw"
                    className={`hover-zoom-img object-cover ${plateTwo.objectPosition ?? 'object-center'}`}
                  />
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-charcoal/12 pb-3">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="text-[11px] font-medium tabular-nums text-bordeaux">
                      02
                    </span>
                    <span className="truncate font-serif text-lg font-medium text-charcoal transition-colors group-hover:text-bordeaux sm:text-xl">
                      {t(plateTwo.title)}
                    </span>
                  </div>
                  <Expand
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-bordeaux"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </motion.div>
          )}
        </div>

        {/* Break-Grid Row 2: Unboxed 3-Chapter Manifesto + Wide Rattan Lounge Plate */}
        <div className="mt-16 grid grid-cols-1 items-end gap-12 md:mt-24 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-5">
            <ScrollHairline />
            <dl className="divide-y divide-charcoal/12 border-b border-charcoal/12">
              {SITE_COPY.story.pillars.map((pillar) => (
                <div key={pillar.num} className="py-5">
                  <dt className="font-serif text-xl font-medium text-charcoal">
                    <span className="mr-2.5 text-xs font-sans font-semibold tabular-nums text-bordeaux">
                      {pillar.num}
                    </span>
                    {t(pillar.title)}
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {t(pillar.text)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {plateThree && (
            <div className="md:col-span-7">
              <button
                type="button"
                data-story-plate="true"
                onClick={() => setLightboxIndex(2)}
                aria-label={`${t(SITE_COPY.gallery.openLightbox)}: ${t(plateThree.title)}`}
                className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bordeaux"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                  <motion.div
                    style={
                      shouldReduceMotion ? undefined : { transform: plate3InnerTransform }
                    }
                    className="absolute inset-0 will-change-transform"
                  >
                    <StaticImage
                      src={plateThree.imageSrc}
                      alt={t(plateThree.imageAlt)}
                      fill
                      sizes="(max-width: 768px) 100vw, 56vw"
                      className={`hover-zoom-img object-cover ${plateThree.objectPosition ?? 'object-center'}`}
                    />
                  </motion.div>
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-charcoal/12 pb-3">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="text-[11px] font-medium tabular-nums text-bordeaux">
                      03
                    </span>
                    <span className="truncate font-serif text-lg font-medium text-charcoal transition-colors group-hover:text-bordeaux sm:text-xl">
                      {t(plateThree.title)}
                    </span>
                  </div>
                  <Expand
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-bordeaux"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      <PhotoLightbox
        slides={highlightSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
