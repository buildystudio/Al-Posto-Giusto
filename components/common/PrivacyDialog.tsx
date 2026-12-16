'use client';

import { useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { RESTAURANT_INFO, SITE_COPY } from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';

interface PrivacyDialogProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyDialog({ open, onClose }: PrivacyDialogProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!lenis) return;
    if (open) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      if (open) {
        lenis.start();
      }
    };
  }, [open, lenis]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent=""
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="privacy-dialog-title"
      className="privacy-dialog overscroll-contain m-auto w-[min(92vw,38rem)] max-h-[85dvh] overflow-y-auto rounded-sm border border-sand/20 bg-charcoal p-6 text-sand shadow-2xl sm:p-8"
    >
      <div className="flex items-start justify-between gap-4 border-b border-sand/12 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-rattan">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{RESTAURANT_INFO.brandName} · {RESTAURANT_INFO.city}</span>
          </div>
          <h2 id="privacy-dialog-title" className="mt-1.5 font-serif text-2xl font-medium text-sand">
            {t(SITE_COPY.privacy.title)}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t(SITE_COPY.privacy.close)}
          className="press-scale inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-sand/15 text-sand/80 hover:border-rattan hover:text-sand focus-visible:outline-2 focus-visible:outline-rattan"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 space-y-4 text-sm leading-relaxed text-ash-muted">
        {SITE_COPY.privacy.items.map((item) => (
          <section key={item.heading.en}>
            <h3 className="font-medium text-sand">{t(item.heading)}</h3>
            <p className="mt-1">{t(item.body)}</p>
          </section>
        ))}

        <div className="border-t border-sand/12 pt-4 text-xs text-ash-muted">
          <p>
            Al Posto Giusto Lisboa · {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.postalCity} · Tel: {RESTAURANT_INFO.phoneDisplay} · {RESTAURANT_INFO.email}
          </p>
        </div>
      </div>
    </dialog>
  );
}
