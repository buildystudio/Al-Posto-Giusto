'use client';

import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarHeart,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { RESTAURANT_INFO, SITE_COPY } from '@/lib/menu-data';
import { buildReservationWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';
import {
  MagneticWrapper,
  MaskTextReveal,
  MotionReveal,
} from '@/components/common/MotionPrimitives';
import { PrivateEventDialog } from '@/components/events/PrivateEventDialog';

export function VisitSection() {
  const { lang, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [mapConsented, setMapConsented] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const facadeRef = useRef<HTMLDivElement>(null);
  const reservationUrl = buildReservationWhatsAppUrl(undefined, lang);

  const { scrollYProgress } = useScroll({
    target: facadeRef,
    offset: ['start end', 'end start'],
  });
  const smoothFacade = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
  });
  const facadeY = useTransform(smoothFacade, [0, 1], [-50, 50]);
  const facadeTransform = useMotionTemplate`translate3d(0, ${facadeY}px, 0) scale(1.18)`;

  return (
    <section
      id="visit"
      className="paper-grain scroll-mt-16 relative py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-rattan/70" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.14em] text-bordeaux uppercase">
                {t(SITE_COPY.visit.kicker)}
              </span>
            </div>

            <MaskTextReveal>
              <h2
                className="mt-4 font-serif text-3xl font-medium leading-[1.08] tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {t(SITE_COPY.visit.title)}
              </h2>
            </MaskTextReveal>
          </div>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Open editorial typography + compact Event Sheet trigger */}
          <MotionReveal className="flex flex-col justify-between space-y-6 lg:col-span-5">
            {/* Address */}
            <div className="border-b border-charcoal/12 pb-5">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-bordeaux uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(SITE_COPY.visit.addressLabel)}</span>
              </div>
              <p className="mt-2 font-serif text-2xl font-medium text-charcoal">
                {RESTAURANT_INFO.addressLine1}
              </p>
              <p className="mt-0.5 text-sm text-ink-muted">
                {RESTAURANT_INFO.postalCity} · {t(RESTAURANT_INFO.landmark)}
              </p>
              <p className="mt-1.5 text-xs text-ink-muted">
                {t(SITE_COPY.visit.parkingNote)}
              </p>
            </div>

            {/* Opening Hours */}
            <div className="border-b border-charcoal/12 pb-5">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-bordeaux uppercase">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(SITE_COPY.visit.hoursLabel)}</span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                {RESTAURANT_INFO.hours.map((row) => (
                  <div
                    key={row.days.en}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-medium text-charcoal">
                      {t(row.days)}
                    </dt>
                    <dd
                      className={`tabular-nums ${
                        row.isClosed
                          ? 'italic text-bordeaux'
                          : 'font-medium text-charcoal'
                      }`}
                    >
                      {t(row.time)}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href="#press"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-bordeaux underline decoration-bordeaux/35 underline-offset-4 transition-colors hover:text-bordeaux-dark"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>{t(SITE_COPY.visit.openStatusBadge)}</span>
              </a>
            </div>

            {/* Direct Contact & Reservations */}
            <div className="space-y-3 border-b border-charcoal/12 pb-5">
              <div className="text-xs font-medium tracking-[0.12em] text-bordeaux uppercase">
                {t(SITE_COPY.visit.contactLabel)}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-ink-muted">{t(SITE_COPY.visit.reservationsNote)}</span>
                  <a
                    href={RESTAURANT_INFO.theForkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-bordeaux underline decoration-bordeaux/35 underline-offset-4 transition-colors hover:text-bordeaux-dark whitespace-nowrap"
                  >
                    <span>TheFork ({RESTAURANT_INFO.theForkRating}/10)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-ink-muted">{t(SITE_COPY.visit.phoneLabel)}</span>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 font-medium tabular-nums text-charcoal transition-colors hover:text-bordeaux whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5 text-bordeaux" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.phoneRaw}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-ink-muted whitespace-nowrap">{t(SITE_COPY.visit.emailLabel)}</span>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-charcoal transition-colors hover:text-bordeaux break-all"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-bordeaux" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.email}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-3">
                <MagneticWrapper>
                  <a
                    href={reservationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-webmcp-tool="open_table_reservation"
                    data-webmcp-action="open_whatsapp_visit"
                    data-webmcp-intent="conversion"
                    aria-label={`${t(SITE_COPY.visit.whatsappCta)} · WhatsApp`}
                    className="press-scale inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-bordeaux px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-sand uppercase whitespace-nowrap hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(SITE_COPY.visit.whatsappCta)}</span>
                  </a>
                </MagneticWrapper>

                <a
                  href={RESTAURANT_INFO.theForkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 border-b border-bordeaux/35 pb-0.5 text-xs font-medium text-bordeaux whitespace-nowrap transition-colors hover:border-bordeaux hover:text-bordeaux-dark"
                >
                  <UtensilsCrossed className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>TheFork</span>
                </a>

                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t(SITE_COPY.visit.instagramCta)} (${RESTAURANT_INFO.instagramHandle})`}
                  className="inline-flex min-h-10 items-center gap-1.5 border-b border-charcoal/25 pb-0.5 text-xs font-medium text-charcoal whitespace-nowrap transition-colors hover:border-bordeaux hover:text-bordeaux"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Compact Obsidian Private Events & Group Dinner Strip (#events) */}
            <div
              id="events"
              className="glass-rim scroll-mt-24 flex items-center gap-4 bg-charcoal p-5 text-sand"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-rattan/30 bg-charcoal-soft text-rattan">
                <CalendarHeart className="h-6 w-6" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium tracking-[0.12em] text-rattan uppercase">
                  {t(SITE_COPY.events.kicker)}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-ash-muted">
                  {t(SITE_COPY.events.compactTeaser)}
                </p>
                <button
                  type="button"
                  onClick={() => setEventModalOpen(true)}
                  data-webmcp-tool="inquire_private_event"
                  data-webmcp-action="open_private_event_modal"
                  data-webmcp-intent="conversion"
                  className="mt-2 inline-flex min-h-8 items-center gap-1.5 text-xs font-semibold text-sand underline decoration-rattan/60 underline-offset-4 transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <CalendarHeart className="h-3.5 w-3.5 shrink-0 text-rattan" aria-hidden="true" />
                  <span>{t(SITE_COPY.events.openModalCta)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </MotionReveal>

          {/* Right column: Full-bleed Marina storefront window with Grana Padano wheel & sailboats + Two-Click Map Overlay */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div
              ref={facadeRef}
              className="relative h-full min-h-[460px] w-full overflow-hidden bg-charcoal"
            >
              {mapConsented ? (
                <iframe
                  title={t(SITE_COPY.visit.mapIframeTitle)}
                  src={RESTAURANT_INFO.mapEmbedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[460px] w-full border-0 grayscale-[15%] contrast-[1.03]"
                  allowFullScreen
                />
              ) : (
                <div className="relative flex h-full min-h-[460px] w-full items-end p-5 sm:p-8">
                  <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                    <motion.div
                      data-parallax-layer="visit-facade"
                      style={
                        shouldReduceMotion
                          ? undefined
                          : { transform: facadeTransform }
                      }
                      className="absolute inset-0 will-change-transform"
                    >
                      <StaticImage
                        src="/images/marina-window-grana"
                        alt={t(SITE_COPY.visit.previewAlt)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/40 to-charcoal/10"
                    />
                  </div>

                  <div className="glass-rim relative z-10 w-full max-w-lg bg-charcoal/90 p-5 text-sand backdrop-blur-md sm:p-6">
                    <div className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-rattan">
                      <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t(SITE_COPY.visit.mapPreviewBadge)}</span>
                    </div>

                    <p className="mt-2 font-serif text-xl font-medium text-sand sm:text-2xl">
                      {RESTAURANT_INFO.addressLine1} · {RESTAURANT_INFO.neighborhood}
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-ash-muted sm:text-sm">
                      {t(SITE_COPY.visit.mapConsentText)}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-5">
                      <MagneticWrapper>
                        <button
                          type="button"
                          onClick={() => setMapConsented(true)}
                          className="press-scale inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-bordeaux px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-sand uppercase whitespace-nowrap hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
                        >
                          <MapPin className="h-4 w-4 shrink-0 text-rattan" aria-hidden="true" />
                          <span>{t(SITE_COPY.visit.mapLoadButton)}</span>
                        </button>
                      </MagneticWrapper>

                      <a
                        href={RESTAURANT_INFO.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 border-b border-sand/30 pb-0.5 text-xs font-medium text-sand whitespace-nowrap transition-colors hover:border-rattan hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
                      >
                        <span>{t(SITE_COPY.visit.directionsCta)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>

      <PrivateEventDialog
        open={eventModalOpen}
        onClose={() => setEventModalOpen(false)}
      />
    </section>
  );
}
