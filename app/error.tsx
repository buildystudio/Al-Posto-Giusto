'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, ArrowLeft } from 'lucide-react';
import { FacadeLineArt } from '@/components/common/FacadeLineArt';
import { SITE_COPY } from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <main className="loft-glow flex min-h-screen min-h-[100svh] flex-col items-center justify-center bg-charcoal px-6 py-20 text-center text-sand">
      <div className="mx-auto flex max-w-lg flex-col items-center">
        <FacadeLineArt className="h-24 w-44 text-rattan/75" />
        <h1 className="mt-6 font-serif text-3xl font-medium text-sand sm:text-4xl">
          {t(SITE_COPY.error.title)}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ash-muted">
          {t(SITE_COPY.error.description)}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="press-scale inline-flex min-h-12 items-center gap-2 rounded-sm bg-bordeaux px-6 py-3 text-sm font-medium text-sand hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
          >
            <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(SITE_COPY.error.retry)}</span>
          </button>
          <Link
            href="/"
            className="press-scale inline-flex min-h-12 items-center gap-2 rounded-sm border border-sand/30 px-6 py-3 text-sm font-medium text-sand hover:border-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(SITE_COPY.error.home)}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
