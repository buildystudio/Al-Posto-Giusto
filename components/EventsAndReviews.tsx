'use client';

import Image from 'next/image';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import eventsPetiscosImg from '@/src/assets/placeholders/placeholder-portrait.png';
import eventsCocktailImg from '@/src/assets/placeholders/placeholder-portrait.png';
import bartenderImg from '@/src/assets/placeholders/placeholder-portrait.png';
import eventsTableImg from '@/src/assets/placeholders/placeholder-portrait.png';
import { Locale, LocaleContent, RESTAURANT_LINKS } from '@/lib/essence-content';
import { buildWhatsAppEventUrl } from '@/lib/essence-logic';
import {
  AnimatedStatNumber,
  EditorialReveal,
  ImageCurtain,
  ParallaxFrame,
} from './MotionPrimitives';

interface EventsAndReviewsProps {
  locale: Locale;
  content: LocaleContent;
}

export default function EventsAndReviews({
  locale,
  content,
}: EventsAndReviewsProps) {
  const eventWhatsAppUrl = buildWhatsAppEventUrl(locale);
  const reviewDelays = [0, 0.06, 0.1];

  return (
    <>
      {/* Private Events & Corporate Dining (Smoked Obsidian & Velvet Burgundy Stage) */}
      <section
        id="eventos"
        className="scroll-mt-20 relative isolate overflow-hidden bg-[#141110] text-[#FAF7F2] py-20 sm:py-24 lg:py-32"
      >
        {/* Subtle Velvet Burgundy Candlelight Radial Glow — zero blur cost */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[560px] rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(125,30,40,0.48) 0%, rgba(20,17,16,0) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <EditorialReveal>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-8 bg-[#E4BE74]"
                  />
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#E4BE74]">
                    {content.events.kicker}
                  </p>
                </div>

                <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#FAF7F2] text-balance">
                  {content.events.title}
                </h2>

                <p className="mt-6 max-w-[56ch] text-base sm:text-[1.08rem] leading-[1.6] text-[#EAE0D2] text-pretty">
                  {content.events.lead}
                </p>

                <p className="mt-4 max-w-[56ch] text-[15px] sm:text-base leading-[1.68] text-[#B8AFA6] text-pretty">
                  {content.events.body}
                </p>
              </EditorialReveal>

              {/* Capacity Figures with Scroll-Triggered Count Settlement */}
              <EditorialReveal
                delay={0.08}
                className="mt-8 grid grid-cols-3 gap-4 border-y border-[#312A25] py-6"
              >
                <div>
                  <p className="font-serif text-4xl sm:text-5xl font-medium text-[#E4BE74]">
                    <AnimatedStatNumber value={content.events.statInteriorValue} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#C7BFB7] leading-snug">
                    {content.events.statInteriorLabel}
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl sm:text-5xl font-medium text-[#E4BE74]">
                    <AnimatedStatNumber value={content.events.statTerraceValue} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#C7BFB7] leading-snug">
                    {content.events.statTerraceLabel}
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl sm:text-5xl font-medium text-[#FAF7F2]">
                    <AnimatedStatNumber value={content.events.statTotalValue} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#C7BFB7] leading-snug">
                    {content.events.statTotalLabel}
                  </p>
                </div>
              </EditorialReveal>

              <EditorialReveal delay={0.12} className="mt-8 flex flex-col items-start gap-3">
                <a
                  href={eventWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback hover-lift inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#7D1E28] px-6 py-3 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap hover:bg-[#932531] focus-visible:outline-2 focus-visible:outline-[#E4BE74] focus-visible:outline-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{content.events.ctaWhatsApp}</span>
                </a>
                <p className="font-mono text-[11px] text-[#A8A098]">
                  {content.events.secondaryNote}
                </p>
              </EditorialReveal>
            </div>

            {/* Right 2x2 Real Bar, Hospitality & Sharing Table Mosaic */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 pb-4">
                <ImageCurtain className="relative overflow-hidden rounded-sm border border-[#E4BE74]/25 bg-[#1F1918]">
                  <ParallaxFrame offset={10} className="aspect-[3/4] w-full">
                    <Image
                      src={bartenderImg}
                      alt="Essence Restaurante bartender presenting four handcrafted cocktails behind the wood-mosaic bar"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-[center_18%]"
                    />
                  </ParallaxFrame>
                </ImageCurtain>

                <ImageCurtain
                  delay={0.06}
                  className="relative sm:translate-y-4 overflow-hidden rounded-sm border border-[#312A25] bg-[#1F1918]"
                >
                  <ParallaxFrame offset={16} className="aspect-[3/4] w-full">
                    <Image
                      src={eventsPetiscosImg}
                      alt="Crispy petiscos topped with caviar and microgreens presented in front of Essence Restaurante velvet curtains"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center"
                    />
                  </ParallaxFrame>
                </ImageCurtain>

                <ImageCurtain
                  delay={0.08}
                  className="relative overflow-hidden rounded-sm border border-[#312A25] bg-[#1F1918]"
                >
                  <ParallaxFrame offset={12} className="aspect-[3/4] w-full">
                    <Image
                      src={eventsTableImg}
                      alt="Sliced grilled steak with roasted garlic chips, crisp fries, brass lamp, and cocktail at Essence Restaurante table"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center"
                    />
                  </ParallaxFrame>
                </ImageCurtain>

                <ImageCurtain
                  delay={0.12}
                  className="relative sm:translate-y-4 overflow-hidden rounded-sm border border-[#E4BE74]/25 bg-[#1F1918]"
                >
                  <ParallaxFrame offset={18} className="aspect-[3/4] w-full">
                    <Image
                      src={eventsCocktailImg}
                      alt="Signature citrus cocktail with salted rim and fresh lime garnish at Essence Restaurante bar"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center"
                    />
                  </ParallaxFrame>
                </ImageCurtain>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#A8A098]">
                {content.events.photoCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Testimonials & NiT Press Feature */}
      <section
        id="avaliacoes"
        className="scroll-mt-20 bg-[#F5EFE6] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1px] w-8 bg-[#7D1E28]"
              />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#7D1E28]">
                {content.reviews.kicker}
              </p>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#141110] text-balance">
              {content.reviews.title}
            </h2>
          </EditorialReveal>

          {/* NiT Editorial Press Highlight */}
          <EditorialReveal delay={0.05}>
            <div className="paper-grain mt-10 rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] p-6 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D1E28]">
                  {content.reviews.pressTag}
                </p>
                <p className="mt-3 font-serif text-2xl sm:text-[1.85rem] italic font-medium text-[#141110] leading-[1.24] text-balance">
                  {content.reviews.pressQuote}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={RESTAURANT_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback hover-lift inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[#DDD3C5] bg-[#F5EFE6] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#141110] whitespace-nowrap hover:border-[#7D1E28] hover:text-[#7D1E28] focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
                >
                  <span>{content.reviews.googleMapsLinkLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={RESTAURANT_LINKS.nitArticle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback hover-lift inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[#141110] px-5 py-2.5 text-sm font-medium text-[#141110] whitespace-nowrap hover:bg-[#141110] hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
                >
                  <span>{content.reviews.pressLinkLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </EditorialReveal>

          {/* 3 Authentic Guest Reviews */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.reviews.items.map((review, idx) => (
              <EditorialReveal
                key={review.id}
                delay={reviewDelays[idx]}
                className="h-full"
              >
                <figure className="hover-lift flex h-full flex-col justify-between rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] p-6 sm:p-7 hover:border-[#7D1E28]/45">
                  <blockquote className="m-0">
                    <span
                      aria-hidden="true"
                      className="block font-serif text-4xl leading-none text-[#7D1E28]/55"
                    >
                      “
                    </span>
                    <p className="mt-1 text-[15px] leading-[1.65] text-[#2B2623] text-pretty">
                      {review.quote}
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 pt-4 border-t border-[#DDD3C5] flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#141110]">
                      {review.author}
                    </span>
                    <span className="font-mono text-[11px] text-[#5C534B] tabular-nums">
                      {review.source} ·{' '}
                      <span className="font-medium text-[#7D1E28]">
                        {review.rating}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
