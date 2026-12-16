'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CalendarHeart,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useLenis } from 'lenis/react';
import { RESTAURANT_INFO, SITE_COPY } from '@/lib/menu-data';
import { buildQuickTableWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import { PrivateEventDialog } from '@/components/events/PrivateEventDialog';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const { lang, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [eventHandoff, setEventHandoff] = useState<{
    version: number;
    date?: string;
    guests?: number;
  }>({ version: 0 });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const anyOpen = open || eventModalOpen;

  useEffect(() => {
    if (!lenis) return;
    if (anyOpen) {
      lenis.stop();
    } else if (!document.querySelector('dialog[open]')) {
      lenis.start();
    }
    return () => {
      if (anyOpen && !document.querySelector('dialog[open]')) {
        lenis.start();
      }
    };
  }, [anyOpen, lenis]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) {
      onClose();
    }
  }

  function handleSwitchToEvents() {
    setEventHandoff((prev) => ({
      version: prev.version + 1,
      date: date || undefined,
      guests: guests >= 8 ? Math.min(60, guests) : undefined,
    }));
    onClose();
    setEventModalOpen(true);
  }

  const quickWhatsappUrl = buildQuickTableWhatsAppUrl({ date, time, guests }, lang);

  return (
    <>
      <dialog
        ref={dialogRef}
        data-lenis-prevent=""
        onClose={onClose}
        onClick={handleBackdropClick}
        aria-labelledby="reservation-modal-title"
        className="privacy-dialog overscroll-contain m-auto w-[min(94vw,42rem)] max-h-[88dvh] overflow-y-auto rounded-sm border border-sand/20 bg-charcoal p-6 text-sand shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-sand/12 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-rattan">
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{RESTAURANT_INFO.brandName} · {RESTAURANT_INFO.neighborhood}</span>
            </div>
            <h2 id="reservation-modal-title" className="mt-1.5 font-serif text-2xl font-medium text-sand sm:text-3xl">
              {t(SITE_COPY.reservationModal.title)}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t(SITE_COPY.reservationModal.close)}
            className="press-scale inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-sand/15 text-sand/80 hover:border-rattan hover:text-sand focus-visible:outline-2 focus-visible:outline-rattan"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Option 1: Instant TheFork Booking & Direct Phone Call */}
          <div className="flex flex-col justify-between rounded-sm border border-sand/15 bg-charcoal-soft p-5">
            <div>
              <p className="text-xs font-medium tracking-[0.1em] text-rattan">
                {t(SITE_COPY.reservationModal.onlineLabel)}
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium text-sand">
                {t(SITE_COPY.reservationModal.onlineTitle)}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ash-muted sm:text-sm">
                {t(SITE_COPY.reservationModal.onlineDesc)}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={RESTAURANT_INFO.theForkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press-scale inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-bordeaux px-4 py-2.5 text-sm font-medium text-sand hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-rattan"
              >
                <span>{t(SITE_COPY.reservationModal.theForkCta)}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="press-scale inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-sand/25 px-4 py-2.5 text-sm font-medium text-sand hover:border-rattan hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(SITE_COPY.reservationModal.phoneCta)}</span>
              </a>
            </div>
          </div>

          {/* Option 2: Direct WhatsApp Table Request */}
          <div className="flex flex-col justify-between rounded-sm border border-sand/15 bg-charcoal-soft p-5">
            <div>
              <p className="text-xs font-medium tracking-[0.1em] text-rattan">
                {t(SITE_COPY.reservationModal.whatsappLabel)}
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium text-sand">
                {t(SITE_COPY.reservationModal.whatsappTitle)}
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <label className="col-span-2 block">
                  <span className="text-sand/80">{t(SITE_COPY.events.dateLabel)}</span>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1 min-h-10 w-full rounded-sm border border-sand/20 bg-charcoal px-3 py-1.5 text-sm text-sand [color-scheme:dark] focus:border-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                  />
                </label>

                <label className="block">
                  <span className="text-sand/80">{t(SITE_COPY.reservationModal.timeLabel)}</span>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="brand-select mt-1 min-h-10 w-full rounded-sm border border-sand/20 bg-charcoal px-2.5 py-1.5 text-sm text-sand focus:border-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                  >
                    {['12:30', '13:30', '14:15', '19:00', '20:00', '21:00', '22:00'].map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-sand/80">{t(SITE_COPY.reservationModal.guestsShort)}</span>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 2))}
                    className="mt-1 min-h-10 w-full rounded-sm border border-sand/20 bg-charcoal px-3 py-1.5 text-sm tabular-nums text-sand focus:border-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press-scale inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-rattan px-4 py-2.5 text-sm font-semibold text-charcoal hover:opacity-90 focus-visible:outline-2 focus-visible:outline-rattan"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(SITE_COPY.reservationModal.whatsappCta)}</span>
              </a>

              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="inline-flex min-h-9 items-center justify-center gap-1.5 text-xs text-ash-muted transition-colors hover:text-sand"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Direct bridge to Private Events modal for groups of 8+ guests */}
        <div className="mt-5 flex flex-col gap-3 rounded-sm border border-rattan/25 bg-charcoal-soft/90 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-2.5">
            <CalendarHeart className="mt-0.5 h-4 w-4 shrink-0 text-rattan" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-sand">
                {t(SITE_COPY.reservationModal.eventSwitchTitle)}
              </p>
              <p className="mt-0.5 text-xs text-ash-muted">
                {t(SITE_COPY.reservationModal.eventSwitchDesc)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSwitchToEvents}
            data-switch-to-events="true"
            className="press-scale inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-rattan/45 bg-charcoal px-4 py-2 text-xs font-semibold text-rattan whitespace-nowrap transition-colors hover:border-rattan hover:bg-rattan hover:text-charcoal focus-visible:outline-2 focus-visible:outline-rattan"
          >
            <span>{t(SITE_COPY.reservationModal.eventSwitchCta)}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </dialog>

      <PrivateEventDialog
        key={eventHandoff.version}
        open={eventModalOpen}
        initialDate={eventHandoff.date}
        initialGuests={eventHandoff.guests}
        onClose={() => setEventModalOpen(false)}
      />
    </>
  );
}
