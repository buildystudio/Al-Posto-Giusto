'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import storyWineRackImg from '@/src/assets/placeholders/placeholder-portrait.png';
import diningRoomImg from '@/src/assets/placeholders/placeholder-room-wide.png';
import canvaMenuCoverImg from '@/src/assets/placeholders/placeholder-card.png';
import canvaMenuPhilosophyImg from '@/src/assets/placeholders/placeholder-card.png';
import { LocaleContent } from '@/lib/essence-content';
import {
  EditorialReveal,
  ImageCurtain,
  ParallaxFrame,
} from './MotionPrimitives';

interface StorySectionProps {
  content: LocaleContent;
}

export default function StorySection({ content }: StorySectionProps) {
  return (
    <section
      id="historia"
      className="scroll-mt-20 relative py-20 sm:py-24 lg:py-32 bg-[#F5EFE6] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Mobile & Tablet Widescreen Dining Room Architecture Preview (shown on lg+ directly in Hero) */}
        <div className="mb-10 lg:hidden">
          <ImageCurtain className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#DDD3C5] bg-[#EAE0D2]">
            <Image
              src={diningRoomImg}
              alt="Essence Restaurante Lisbon — Parque das Nações dining room with emerald velvet chairs and Azulejo floor"
              fill
              sizes="100vw"
              className="object-cover object-[18%_center]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141110]/65 to-transparent"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-sm border border-[#FAF7F2]/25 bg-[#163832]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#FAF7F2] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E4BE74]" aria-hidden="true" />
              {content.hero.photoRoomTag}
            </span>
          </ImageCurtain>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-16">
          {/* Left: Real 3:4 Portrait Wine Rack & Brass Lighting Photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <ImageCurtain className="relative flex-1 overflow-hidden rounded-sm border border-[#DDD3C5] bg-[#EAE0D2]">
              <ParallaxFrame
                offset={18}
                className="aspect-[3/4] lg:aspect-auto lg:h-full min-h-[420px] w-full"
              >
                <Image
                  src={storyWineRackImg}
                  alt="Essence Restaurante Lisbon — brass wine rack with Portuguese bottles and warm pendant lights"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </ParallaxFrame>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141110]/50 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 rounded-sm border border-[#FAF7F2]/25 bg-[#141110]/78 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#FAF7F2] backdrop-blur-sm"
              >
                70 m² · Parque das Nações
              </span>
            </ImageCurtain>

            <p className="mt-3 font-mono text-[11px] tracking-[0.04em] text-[#5C534B]">
              {content.story.interiorCaption}
            </p>
          </div>

          {/* Right: Founder & Chef Narrative + Canva Print Edition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <EditorialReveal>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-8 bg-[#7D1E28]"
                />
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#7D1E28]">
                  {content.story.kicker}
                </p>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#141110] text-balance">
                {content.story.title}
              </h2>

              <p className="mt-6 max-w-[58ch] text-base sm:text-[1.08rem] leading-[1.6] text-[#141110] font-medium text-pretty">
                {content.story.lead}
              </p>

              <div className="mt-5 max-w-[58ch] space-y-4 text-[15px] sm:text-base leading-[1.68] text-[#413B36] text-pretty">
                <p>{content.story.bodyOne}</p>
                <p>{content.story.bodyTwo}</p>
              </div>
            </EditorialReveal>

            <EditorialReveal
              delay={0.08}
              className="mt-8 pt-7 border-t border-[#DDD3C5] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
            >
              <div>
                <p className="font-serif text-2xl italic font-medium text-[#141110]">
                  {content.story.signatureNames}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.06em] uppercase text-[#5C534B]">
                  {content.story.signatureRoles}
                </p>
              </div>

              {/* Canva-Crafted 2-Page Fanned Print Menu Preview Pill */}
              <a
                href="#carta"
                className="hover-lift press-feedback group inline-flex items-center gap-4 rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] p-2.5 pr-4 self-start sm:self-auto hover:border-[#7D1E28] focus-visible:outline-2 focus-visible:outline-[#7D1E28] focus-visible:outline-offset-2"
              >
                <div className="relative h-14 w-12 shrink-0">
                  <div className="absolute right-0 top-0.5 h-13 w-9 rotate-[5deg] overflow-hidden rounded-[2px] border border-[#DDD3C5] bg-[#F5EFE6] shadow-xs transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:rotate-[9deg] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5">
                    <Image
                      src={canvaMenuPhilosophyImg}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="40px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="relative h-14 w-10 overflow-hidden rounded-[2px] border border-[#C8BEB0] bg-[#F5EFE6] shadow-sm transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-rotate-[2deg]">
                    <Image
                      src={canvaMenuCoverImg}
                      alt={content.story.atelierTag}
                      fill
                      sizes="48px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#7D1E28]">
                    {content.story.atelierTag}
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[#141110] group-hover:text-[#7D1E28] transition-colors">
                    <span>{content.story.atelierLinkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
