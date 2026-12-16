'use client';

import { useState } from 'react';
import { CalendarCheck, ExternalLink, Instagram } from 'lucide-react';
import { RESTAURANT_INFO, SITE_COPY } from '@/lib/menu-data';
import { FacadeLineArt } from '@/components/common/FacadeLineArt';
import { StaticImage } from '@/components/common/StaticImage';
import { PrivacyDialog } from '@/components/common/PrivacyDialog';
import { ReservationModal } from '@/components/common/ReservationModal';
import { PrivateEventDialog } from '@/components/events/PrivateEventDialog';
import { useLanguage } from '@/context/LanguageContext';

interface FooterProps {
  homeHrefPrefix?: string;
}

export function Footer({ homeHrefPrefix = '' }: FooterProps) {
  const { t } = useLanguage();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-defer border-t border-rattan/20 bg-charcoal text-sand">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 lg:px-8 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Brand & Address */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-sand-elevated ring-1 ring-rattan/50 shadow-md sm:h-16 sm:w-16">
                <StaticImage
                  src="/images/logo"
                  alt="Al Posto Giusto Lisboa"
                  fill
                  showBlur={false}
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-[0.06em] text-sand uppercase sm:text-3xl">
                  AL POSTO GIUSTO{' '}
                  <span className="font-normal text-rattan">{RESTAURANT_INFO.city}</span>
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-ash-muted">
              {t(SITE_COPY.footer.tagline)}
            </p>
            <div className="mt-4 space-y-1 text-xs leading-relaxed text-ash-muted">
              <p>
                {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.postalCity}
              </p>
              <p className="tabular-nums">
                Tel &amp; WhatsApp: {RESTAURANT_INFO.phoneRaw}
              </p>
              <p>
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="underline decoration-sand/25 underline-offset-4 transition-colors hover:text-sand"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Minimalist Marina & Sail-Slice Line-Art Motif */}
          <div className="flex justify-start lg:col-span-3 lg:justify-center">
            <FacadeLineArt className="h-28 w-52 text-rattan/85 sm:h-32 sm:w-60" />
          </div>

          {/* Quiet Navigation, Booking & Social */}
          <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-sand/80 lg:justify-end"
            >
              <a href={`${homeHrefPrefix}#story`} className="transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan">
                {t(SITE_COPY.nav.story)}
              </a>
              <a href={`${homeHrefPrefix}#menu`} className="transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan">
                {t(SITE_COPY.nav.menu)}
              </a>
              <a href={`${homeHrefPrefix}#gallery`} className="transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan">
                {t(SITE_COPY.nav.gallery)}
              </a>
              <a href={`${homeHrefPrefix}#press`} className="transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan">
                {t(SITE_COPY.nav.press)}
              </a>
              <button
                type="button"
                onClick={() => setEventsOpen(true)}
                className="transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
              >
                {t(SITE_COPY.nav.events)}
              </button>
              <a href={`${homeHrefPrefix}#visit`} className="transition-colors hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan">
                {t(SITE_COPY.nav.visit)}
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setReserveOpen(true)}
                className="press-scale inline-flex min-h-11 items-center gap-2 rounded-sm bg-bordeaux px-4 text-xs font-medium text-sand transition-colors hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
              >
                <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t(SITE_COPY.nav.reserve)}</span>
              </button>

              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Al Posto Giusto on Instagram"
                className="press-scale inline-flex min-h-11 items-center gap-2 rounded-sm border border-sand/15 px-4 text-xs font-medium text-sand/85 transition-colors hover:border-rattan hover:text-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-sand/10 pt-6 text-xs text-ash-muted sm:flex-row sm:items-center sm:pr-52">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              © {currentYear} Al Posto Giusto Lisboa. {t(SITE_COPY.footer.rights)}
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline decoration-sand/25 underline-offset-4 transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
            >
              {t(SITE_COPY.footer.privacyButton)}
            </button>
            <a
              href="https://www.livroreclamacoes.pt/Inicio/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline decoration-sand/25 underline-offset-4 transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
            >
              <span>{t(SITE_COPY.footer.livroReclamacoes)}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="https://www.consumidor.gov.pt/parceiros/sistema-de-defesa-do-consumidor/entidades-de-resolucao-alternativa-de-litigios-de-consumo.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline decoration-sand/25 underline-offset-4 transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
            >
              <span>{t(SITE_COPY.footer.ralLabel)}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <p>
            {RESTAURANT_INFO.neighborhood}, {RESTAURANT_INFO.city}
          </p>
        </div>
      </div>

      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
      <PrivateEventDialog open={eventsOpen} onClose={() => setEventsOpen(false)} />
    </footer>
  );
}
