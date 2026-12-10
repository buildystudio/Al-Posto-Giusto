'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import heroReservadoImg from '@/src/assets/placeholders/placeholder-portrait.png';
import diningRoomImg from '@/src/assets/placeholders/placeholder-room-wide.png';
import { LocaleContent } from '@/lib/essence-content';
import { EditorialReveal } from './MotionPrimitives';

interface HeroAndTrustProps {
  content: LocaleContent;
  onOpenReserve: () => void;
}

export default function HeroAndTrust({
  content,
  onOpenReserve,
}: HeroAndTrustProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgTranslateY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const trustItems = [
    {
      index: '01',
      value: content.trust.googleScore,
      meta: content.trust.googleMeta,
    },
    {
      index: '02',
      value: content.trust.theForkScore,
      meta: content.trust.theForkMeta,
    },
    {
      index: '03',
      value: content.trust.pressLabel,
      meta: content.trust.pressMeta,
    },
    {
      index: '04',
      value: content.trust.capacityValue,
      meta: content.trust.capacityMeta,
    },
  ];

  const trustDelays = [0, 0.05, 0.09, 0.12];

  return (
    <div id="topo">
      {/* Velvet Burgundy & Obsidian Split Editorial Hero — showcases real 3:4 restaurant scene cleanly */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[84svh] lg:min-h-[86svh] w-full flex-col justify-between overflow-hidden bg-[#141110]"
      >
        {/* Subtle Velvet Burgundy & Emerald-Teal ambient radial lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(125,30,40,0.52) 0%, rgba(20,17,16,0) 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -bottom-24 right-0 h-[540px] w-[540px] rounded-full opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(22,56,50,0.55) 0%, rgba(20,17,16,0) 72%)',
          }}
        />

        {/* Mobile Full-Bleed Atmospheric Backdrop */}
        <div className="absolute inset-0 lg:hidden">
          <Image
            src={heroReservadoImg}
            alt="Essence Restaurante Lisbon — velvet curtains, vertical ESSENCE sign, wine glasses, and RESERVADO table"
            fill
            priority
            sizes="100vw"
            className="hero-photo-settle object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141110]/95 via-[#141110]/62 to-[#141110]/45"
          />
        </div>

        {/* Top Architectural Metadata Bar */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="hero-reveal-1 flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF7F2]/16 pb-4">
            <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-[#EAE0D2]">
              {content.hero.locationLine}
            </p>
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/20 bg-[#141110]/55 px-3 py-1 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#E4BE74]"
              />
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#EAE0D2] tabular-nums">
                {content.hero.hoursPill}
              </span>
            </div>
          </div>
        </div>

        {/* Main Split Editorial Composition */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Left: Monumental Typography & Actions */}
            <div className="lg:col-span-6 pt-20 sm:pt-24 lg:pt-0">
              <div className="hero-reveal-1 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="hero-rule-anim h-[1px] w-10 bg-[#E4BE74]"
                />
                <span className="font-serif text-base sm:text-lg italic tracking-[0.03em] text-[#E4BE74]">
                  Essence Restaurante · Parque das Nações
                </span>
              </div>

              <h1 className="hero-reveal-2 mt-4 font-serif text-[clamp(2.65rem,5.4vw,4.95rem)] font-medium leading-[0.98] tracking-[-0.025em] text-[#FAF7F2] text-balance">
                {content.hero.headline}
              </h1>

              <p className="hero-reveal-3 mt-6 max-w-[52ch] text-base sm:text-[1.08rem] leading-[1.6] text-[#EAE0D2] text-pretty">
                {content.hero.subheadline}
              </p>

              <div className="hero-reveal-3 mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="press-feedback inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#FAF7F2] px-7 py-3 text-sm font-semibold text-[#141110] whitespace-nowrap hover:bg-[#7D1E28] hover:text-[#FAF7F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
                >
                  {content.hero.ctaPrimary}
                </button>

                <a
                  href="#carta"
                  className="press-feedback group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#FAF7F2]/45 bg-[#141110]/45 px-6 py-3 text-sm font-medium text-[#FAF7F2] whitespace-nowrap backdrop-blur-sm hover:border-[#E4BE74] hover:bg-[#FAF7F2]/10 focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
                >
                  <span>{content.hero.ctaSecondary}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right: Desktop Architectural Dining Room 16:10 Stage + Evening RESERVADO Inset */}
            <div className="hidden lg:block lg:col-span-6">
              <div className="relative pb-10">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E4BE74]/30 bg-[#1F1918] shadow-2xl">
                  <motion.div
                    style={shouldReduceMotion ? undefined : { y: bgTranslateY, scale: 1.04 }}
                    className="relative h-full w-full will-change-transform"
                  >
                    <Image
                      src={diningRoomImg}
                      alt="Essence Restaurante Lisbon — Parque das Nações dining room with emerald velvet chairs, Azulejo tile floor, backlit wood bar, and brass lamps"
                      fill
                      priority
                      sizes="(max-width: 1280px) 50vw, 600px"
                      className="hero-photo-settle object-cover object-[18%_center]"
                    />
                  </motion.div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141110]/70 via-[#141110]/20 to-transparent"
                  />
                  <span className="pointer-events-none absolute bottom-3.5 left-4 inline-flex items-center gap-2 rounded-sm border border-[#FAF7F2]/25 bg-[#163832]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#FAF7F2] backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E4BE74]" aria-hidden="true" />
                    {content.hero.photoRoomTag}
                  </span>
                </div>

                {/* Inset Evening Detail Card: ESSENCE Neon + RESERVADO Table */}
                <div className="absolute right-5 bottom-0 w-[144px] xl:w-[164px] aspect-[3/4] overflow-hidden rounded-sm border-2 border-[#141110] ring-1 ring-[#E4BE74]/45 bg-[#141110] shadow-2xl">
                  <Image
                    src={heroReservadoImg}
                    alt="Essence Restaurante Lisbon — velvet curtains, vertical ESSENCE neon sign, and RESERVADO table"
                    fill
                    priority
                    sizes="170px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#141110]/85 to-transparent"
                  />
                  <span className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 font-mono text-[9px] tracking-[0.1em] uppercase text-[#EAE0D2] truncate">
                    {content.hero.photoCornerTag}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Broadsheet Trust Strip */}
      <section
        aria-label="Highlights"
        className="border-b border-[#DDD3C5] bg-[#FAF7F2]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 lg:gap-x-0 lg:divide-x divide-[#DDD3C5]">
            {trustItems.map((item, idx) => (
              <EditorialReveal
                key={item.index}
                delay={trustDelays[idx]}
                distance={10}
                className={`py-5 sm:py-6 lg:px-7 first:lg:pl-0 last:lg:pr-0 ${
                  idx >= 2 ? 'border-t border-[#DDD3C5] lg:border-t-0' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-[1.08rem] sm:text-[1.28rem] font-semibold leading-snug text-[#141110] tabular-nums">
                    {item.value}
                  </p>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] tracking-[0.14em] text-[#7D1E28]"
                  >
                    {item.index}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-[13px] leading-snug text-[#5C534B]">
                  {item.meta}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
