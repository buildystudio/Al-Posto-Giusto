'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Users,
  X,
} from 'lucide-react';
import { Locale, LocaleContent, RESTAURANT_LINKS } from '@/lib/essence-content';
import {
  DINING_TIME_SLOTS,
  ReservationValidationResult,
  buildWhatsAppReservationUrl,
  formatReservationMessage,
  getDefaultReservationDate,
  validateReservationForm,
} from '@/lib/essence-logic';
import { ESSENCE_EASE_OUT } from './MotionPrimitives';

interface ReservationModalProps {
  open: boolean;
  locale: Locale;
  content: LocaleContent;
  initialGuests?: number;
  onClose: () => void;
}

export default function ReservationModal({
  open,
  locale,
  content,
  initialGuests = 2,
  onClose,
}: ReservationModalProps) {
  const [date, setDate] = useState<string>(() => getDefaultReservationDate());
  const [time, setTime] = useState<string>('20:00');
  const [guests, setGuests] = useState<string>(String(initialGuests));
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<ReservationValidationResult['errors']>({});
  const [prepared, setPrepared] = useState<boolean>(false);

  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Keyboard Escape dismissal + focus management (return focus cleanly on close)
  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  const parsedGuests = Number.parseInt(guests, 10);
  const currentInput = {
    date,
    time,
    guests: Number.isNaN(parsedGuests) ? 0 : parsedGuests,
    notes,
  };

  const whatsappUrl = buildWhatsAppReservationUrl(locale, currentInput);
  const messagePreview = formatReservationMessage(locale, currentInput);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateReservationForm(currentInput);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPrepared(false);
      return;
    }
    setErrors({});
    setPrepared(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto p-4 py-8 md:py-14 modal-scroll-region"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: ESSENCE_EASE_OUT }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161311]/70 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Safe Flex-Margin Scroll Container — never clips top on short viewports */}
          <div className="flex min-h-full pointer-events-none">
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.97 }
              }
              transition={{ duration: 0.22, ease: ESSENCE_EASE_OUT }}
              className="pointer-events-auto relative z-10 m-auto w-full max-w-lg rounded-sm border border-[#DDD3C5] bg-[#F5EFE6] p-5 sm:p-7 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="reservation-modal-title"
                    className="font-serif text-3xl font-medium text-[#161311]"
                  >
                    {content.modal.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#5C534B]">
                    {content.modal.subtitle}
                  </p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={content.modal.closeLabel}
                  className="press-feedback inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] text-[#141110] hover:bg-[#EAE0D2] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Option 1: Direct Online Booking (Umai) */}
              <div className="mt-5 rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] p-4 sm:p-5">
                <h3 className="font-serif text-xl font-medium text-[#161311]">
                  {content.modal.umaiTitle}
                </h3>
                <p className="mt-1 text-sm text-[#413B36] leading-relaxed">
                  {content.modal.umaiDescription}
                </p>
                <a
                  href={RESTAURANT_LINKS.umai}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback mt-3.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#141110] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap hover:bg-[#7D1E28] focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
                >
                  <span>{content.modal.umaiCta}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Divider */}
              <div className="my-4 flex items-center gap-3 font-mono text-[11px] text-[#5C534B]">
                <span className="h-[1px] flex-1 bg-[#DDD3C5]" aria-hidden="true" />
                <span>{content.modal.dividerOr}</span>
                <span className="h-[1px] flex-1 bg-[#DDD3C5]" aria-hidden="true" />
              </div>

              {/* Option 2: Direct WhatsApp Booking Form */}
              <div className="rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] p-4 sm:p-5">
                <h3 className="font-serif text-xl font-medium text-[#161311]">
                  {content.modal.whatsappTitle}
                </h3>
                <p className="mt-1 text-sm text-[#413B36]">
                  {content.modal.whatsappDescription}
                </p>

                {prepared ? (
                  <div className="mt-4 space-y-3.5">
                    <div className="flex items-start gap-2.5 rounded-sm border border-[#DDD3C5] bg-[#F5EFE6] p-3.5">
                      <CheckCircle2
                        className="h-5 w-5 text-[#7D1E28] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#161311]">
                          {content.modal.readyTitle}
                        </p>
                        <p className="mt-1 text-xs text-[#413B36] leading-relaxed">
                          {content.modal.readyDescription}
                        </p>
                        <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs text-[#161311] bg-[#FAF7F2] border border-[#DDD3C5] rounded-sm p-2.5 leading-relaxed">
                          {messagePreview}
                        </pre>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press-feedback inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#7D1E28] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap hover:bg-[#63151D] focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{content.modal.openWhatsAppCta}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setPrepared(false)}
                        className="press-feedback inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#DDD3C5] px-4 py-2.5 text-sm font-medium text-[#161311] whitespace-nowrap shrink-0 hover:bg-[#F5EFE6] cursor-pointer"
                      >
                        {content.modal.editDetailsCta}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Date */}
                      <div>
                        <label
                          htmlFor="res-date"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#413B36]"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#7D1E28]" aria-hidden="true" />
                          <span>{content.modal.dateLabel}</span>
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          value={date}
                          onChange={(e) => {
                            setDate(e.target.value);
                            setErrors((prev) => ({ ...prev, date: undefined }));
                          }}
                          aria-invalid={Boolean(errors.date)}
                          className="mt-1.5 w-full min-h-[44px] rounded-sm border border-[#C8BEB0] bg-[#F5EFE6] px-2.5 py-2 text-base sm:text-sm text-[#141110] tabular-nums focus:border-[#7D1E28] focus:outline-none focus:ring-1 focus:ring-[#7D1E28]"
                        />
                      </div>

                      {/* Time */}
                      <div>
                        <label
                          htmlFor="res-time"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#413B36]"
                        >
                          <Clock className="h-3.5 w-3.5 text-[#7D1E28]" aria-hidden="true" />
                          <span>{content.modal.timeLabel}</span>
                        </label>
                        <select
                          id="res-time"
                          value={time}
                          onChange={(e) => {
                            setTime(e.target.value);
                            setErrors((prev) => ({ ...prev, time: undefined }));
                          }}
                          aria-invalid={Boolean(errors.time)}
                          className="mt-1.5 w-full min-h-[44px] rounded-sm border border-[#C8BEB0] bg-[#F5EFE6] px-2.5 py-2 text-base sm:text-sm text-[#141110] tabular-nums focus:border-[#7D1E28] focus:outline-none focus:ring-1 focus:ring-[#7D1E28]"
                        >
                          {DINING_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Guests */}
                      <div>
                        <label
                          htmlFor="res-guests"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#413B36]"
                        >
                          <Users className="h-3.5 w-3.5 text-[#7D1E28]" aria-hidden="true" />
                          <span>{content.modal.guestsLabel}</span>
                        </label>
                        <input
                          id="res-guests"
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={85}
                          value={guests}
                          onChange={(e) => {
                            setGuests(e.target.value);
                            setErrors((prev) => ({ ...prev, guests: undefined }));
                          }}
                          aria-invalid={Boolean(errors.guests)}
                          className="mt-1.5 w-full min-h-[44px] rounded-sm border border-[#C8BEB0] bg-[#F5EFE6] px-2.5 py-2 text-base sm:text-sm text-[#141110] tabular-nums focus:border-[#7D1E28] focus:outline-none focus:ring-1 focus:ring-[#7D1E28]"
                        />
                      </div>
                    </div>

                    {/* Validation Messages */}
                    {(errors.date || errors.time || errors.guests) && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-sm border border-[#7D1E28]/45 bg-[#7D1E28]/10 p-3 text-xs text-[#63151D]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1">
                          {errors.date && <p>{content.modal.errors[errors.date]}</p>}
                          {errors.time && <p>{content.modal.errors[errors.time]}</p>}
                          {errors.guests && <p>{content.modal.errors[errors.guests]}</p>}
                        </div>
                      </div>
                    )}

                    {/* Optional Notes */}
                    <div>
                      <label
                        htmlFor="res-notes"
                        className="block text-xs font-medium text-[#413B36]"
                      >
                        {content.modal.notesLabel}
                      </label>
                      <input
                        id="res-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={content.modal.notesPlaceholder}
                        className="mt-1.5 w-full min-h-[44px] rounded-sm border border-[#C8BEB0] bg-[#F5EFE6] px-3 py-2 text-base sm:text-sm text-[#141110] placeholder:text-[#786E65] focus:border-[#7D1E28] focus:outline-none focus:ring-1 focus:ring-[#7D1E28]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="press-feedback inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-[#141110] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#141110] hover:bg-[#141110] hover:text-[#FAF7F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{content.modal.submitCta}</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Subtle TheFork Fallback */}
              <p className="mt-5 text-center text-xs text-[#5C534B]">
                {content.modal.theForkPrefix}{' '}
                <a
                  href={RESTAURANT_LINKS.theFork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#141110] underline decoration-[#7D1E28]/60 underline-offset-4 hover:text-[#7D1E28] transition-colors"
                >
                  {content.modal.theForkLinkText}
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
