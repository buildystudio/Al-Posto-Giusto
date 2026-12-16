'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { ArrowLeft, CalendarCheck, Utensils } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FacadeLineArt } from '@/components/common/FacadeLineArt';
import { SITE_COPY } from '@/lib/menu-data';
import { buildReservationWhatsAppUrl } from '@/lib/whatsapp';
import { generateNotFoundWebPageSchema, safeJsonLd } from '@/lib/schema';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFoundPage() {
  const { lang, t } = useLanguage();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reservationUrl = buildReservationWhatsAppUrl(undefined, lang);
  const webPageSchema = generateNotFoundWebPageSchema();

  useEffect(() => {
    headingRef.current?.focus();
    track('404_error', { path: window.location.pathname });
  }, []);

  return (
    <div className="flex min-h-screen min-h-[100svh] flex-col bg-charcoal text-sand">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(webPageSchema) }}
      />
      <Navbar homeHrefPrefix="/" />

      <main
        id="main-content"
        className="loft-glow flex flex-1 flex-col items-center justify-center px-6 pt-28 pb-20 text-center lg:px-8"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <FacadeLineArt className="h-24 w-44 text-rattan/75 sm:h-28 sm:w-52" />

          <div className="mt-6 flex items-center gap-3">
            <span className="h-px w-8 bg-rattan/70" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.14em] text-rattan">
              {t(SITE_COPY.notFound.kicker)}
            </span>
            <span className="h-px w-8 bg-rattan/70" aria-hidden="true" />
          </div>

          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-tight text-sand focus:outline-none sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {t(SITE_COPY.notFound.title)}
          </h1>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed text-ash-muted"
            style={{ textWrap: 'pretty' }}
          >
            {t(SITE_COPY.notFound.description)}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="press-scale inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-bordeaux px-6 py-3 text-sm font-medium text-sand whitespace-nowrap hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(SITE_COPY.notFound.homeCta)}</span>
            </Link>

            <Link
              href="/#menu"
              className="press-scale inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-sand/30 bg-charcoal-soft px-6 py-3 text-sm font-medium text-sand whitespace-nowrap hover:border-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
            >
              <Utensils className="h-4 w-4 shrink-0 text-rattan" aria-hidden="true" />
              <span>{t(SITE_COPY.notFound.menuCta)}</span>
            </Link>

            <a
              href={reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-rattan/40 px-6 py-3 text-sm font-medium text-rattan whitespace-nowrap hover:border-rattan hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(SITE_COPY.notFound.reserveCta)}</span>
            </a>
          </div>
        </div>
      </main>

      <Footer homeHrefPrefix="/" />
    </div>
  );
}
