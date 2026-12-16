'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CalendarHeart,
  CheckCircle2,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { useLenis } from 'lenis/react';
import { RESTAURANT_INFO, SITE_COPY } from '@/lib/menu-data';
import {
  buildPrivateEventWhatsAppUrl,
  buildReservationWhatsAppUrl,
  validatePrivateEventInquiry,
} from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';

interface PrivateEventDialogProps {
  open: boolean;
  onClose: () => void;
  initialDate?: string;
  initialGuests?: number;
}

export function PrivateEventDialog({
  open,
  onClose,
  initialDate,
  initialGuests,
}: PrivateEventDialogProps) {
  const { lang, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutsideRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const guestsInputRef = useRef<HTMLInputElement>(null);
  const lenis = useLenis();

  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState<string>(
    SITE_COPY.events.occasions[0].value
  );
  const [guests, setGuests] = useState(() =>
    typeof initialGuests === 'number' && initialGuests >= 8 && initialGuests <= 60
      ? String(initialGuests)
      : '12'
  );
  const [preferredDate, setPreferredDate] = useState(() => initialDate ?? '');
  const [errorField, setErrorField] = useState<'name' | 'guests' | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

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
    } else if (!document.querySelector('dialog[open]')) {
      lenis.start();
    }
    return () => {
      if (open && !document.querySelector('dialog[open]')) {
        lenis.start();
      }
    };
  }, [open, lenis]);

  function isOutsideDialogBounds(e: React.PointerEvent<HTMLDialogElement>) {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDialogElement>) {
    pointerDownOutsideRef.current = isOutsideDialogBounds(e);
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDialogElement>) {
    if (pointerDownOutsideRef.current && isOutsideDialogBounds(e)) {
      onClose();
    }
    pointerDownOutsideRef.current = false;
  }

  const directUrl = buildReservationWhatsAppUrl(
    t(SITE_COPY.events.directPrefill),
    lang
  );

  const selectedOccasion =
    SITE_COPY.events.occasions.find((opt) => opt.value === occasion) ??
    SITE_COPY.events.occasions[0];

  function handleNameBlur() {
    if (name.length > 0 && !name.trim()) {
      setErrorField('name');
    }
  }

  function handleGuestsBlur() {
    const numericGuests = Number(guests);
    if (!Number.isFinite(numericGuests) || numericGuests < 8 || numericGuests > 60) {
      setErrorField('guests');
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const numericGuests = Number(guests);
    const result = validatePrivateEventInquiry({
      name,
      occasion,
      guests: numericGuests,
      preferredDate,
    });

    if (!result.valid) {
      const targetError = result.errorField ?? 'name';
      setErrorField(targetError);
      setPreparedUrl(null);
      if (targetError === 'name') {
        nameInputRef.current?.focus();
      } else {
        guestsInputRef.current?.focus();
      }
      return;
    }

    setErrorField(null);
    const url = buildPrivateEventWhatsAppUrl(
      {
        name,
        occasion: t(selectedOccasion),
        guests: numericGuests,
        preferredDate,
      },
      lang
    );
    setPreparedUrl(url);
  }

  const nameInvalid = errorField === 'name';
  const guestsInvalid = errorField === 'guests';

  const guestUnitMap: Record<string, string> = {
    pt: 'convidados',
    en: 'guests',
    it: 'ospiti',
    fr: 'convives',
    es: 'invitados',
    de: 'Gäste',
  };

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent=""
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      aria-labelledby="event-form-heading"
      className="privacy-dialog overscroll-contain m-auto w-[min(94vw,46rem)] max-h-[90dvh] overflow-y-auto rounded-sm border border-rattan/30 bg-charcoal p-6 text-sand shadow-2xl sm:p-8"
    >
      <div className="flex items-start justify-between gap-4 border-b border-sand/12 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-rattan uppercase">
            <CalendarHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(SITE_COPY.events.kicker)}</span>
          </div>
          <h2 id="event-form-heading" className="mt-1.5 font-serif text-2xl font-medium text-sand sm:text-3xl">
            {t(SITE_COPY.events.formTitle)}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t(SITE_COPY.events.closeModal)}
          className="press-scale inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-sm border border-sand/15 text-sand/80 hover:border-rattan hover:text-sand focus-visible:outline-2 focus-visible:outline-rattan"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Compact atmosphere banner + capability highlights */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xs border border-rattan/25 bg-charcoal-soft sm:col-span-5">
          {open && (
            <StaticImage
              src="/images/pizza-heart-wine"
              alt={t(SITE_COPY.events.hallAlt)}
              fill
              sizes="(max-width: 640px) 92vw, 280px"
              className="object-cover object-center"
            />
          )}
        </div>

        <dl className="space-y-2.5 text-xs sm:col-span-7">
          {SITE_COPY.events.highlights.map((item) => (
            <div key={item.label.en}>
              <dt className="font-serif text-base font-medium text-sand">
                {t(item.label)}
              </dt>
              <dd className="text-ash-muted">
                {t(item.detail)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby="event-form-heading"
        data-webmcp-tool="inquire_private_event"
        data-webmcp-action="prepare_whatsapp_inquiry"
        className="mt-6 space-y-4 border-t border-sand/12 pt-5"
      >
        <div>
          <label
            htmlFor="event-name"
            className="block text-xs font-medium tracking-wide text-sand/90"
          >
            {t(SITE_COPY.events.nameLabel)}{' '}
            <span aria-hidden="true" className="text-rattan">*</span>
          </label>
          <input
            ref={nameInputRef}
            id="event-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onBlur={handleNameBlur}
            onChange={(e) => {
              setName(e.target.value);
              if (nameInvalid && e.target.value.trim()) setErrorField(null);
            }}
            placeholder={t(SITE_COPY.events.namePlaceholder)}
            aria-label={t(SITE_COPY.events.nameLabel)}
            aria-invalid={nameInvalid ? 'true' : 'false'}
            aria-describedby={nameInvalid ? 'event-name-error' : undefined}
            data-webmcp-param="name"
            data-webmcp-desc="Full name of guest or event organizer"
            className={`event-field mt-1.5 min-h-11 w-full rounded-sm border bg-charcoal-soft px-3.5 py-2 text-base text-sand placeholder:text-ash-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rattan ${
              nameInvalid ? 'border-rattan' : 'border-sand/25 focus:border-rattan'
            }`}
          />
          {nameInvalid && (
            <p
              id="event-name-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rattan"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t(SITE_COPY.events.validationErrorName)}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <label
              htmlFor="event-occasion"
              className="block text-xs font-medium tracking-wide text-sand/90"
            >
              {t(SITE_COPY.events.occasionLabel)}
            </label>
            <select
              id="event-occasion"
              name="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              aria-label={t(SITE_COPY.events.occasionLabel)}
              data-webmcp-param="occasion"
              data-webmcp-desc="Occasion type (Marina Dinner, Birthday, Corporate Lunch, Aperitivo Group)"
              className="brand-select mt-1.5 flex min-h-11 w-full cursor-pointer rounded-sm border border-sand/25 bg-charcoal-soft px-3 py-2 text-sm text-sand focus:border-rattan focus-visible:outline-2 focus-visible:outline-rattan"
            >
              {SITE_COPY.events.occasions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {t(opt)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="event-guests"
              className="block text-xs font-medium tracking-wide text-sand/90"
            >
              {t(SITE_COPY.events.guestsLabel)}{' '}
              <span className="text-ash-muted">(8–60)</span>
            </label>
            <input
              ref={guestsInputRef}
              id="event-guests"
              name="guests"
              type="number"
              inputMode="numeric"
              min={8}
              max={60}
              required
              enterKeyHint="next"
              value={guests}
              onBlur={handleGuestsBlur}
              onChange={(e) => {
                setGuests(e.target.value);
                if (guestsInvalid) {
                  const n = Number(e.target.value);
                  if (Number.isFinite(n) && n >= 8 && n <= 60) {
                    setErrorField(null);
                  }
                }
              }}
              aria-label={t(SITE_COPY.events.guestsLabel)}
              aria-invalid={guestsInvalid ? 'true' : 'false'}
              aria-describedby={guestsInvalid ? 'event-guests-error' : undefined}
              data-webmcp-param="guests"
              data-webmcp-desc="Estimated guest count between 8 and 60"
              className={`event-field mt-1.5 min-h-11 w-full rounded-sm border bg-charcoal-soft px-3 py-2 text-base tabular-nums text-sand focus-visible:outline-2 focus-visible:outline-rattan ${
                guestsInvalid ? 'border-rattan' : 'border-sand/25 focus:border-rattan'
              }`}
            />
            {guestsInvalid && (
              <p
                id="event-guests-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-rattan"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t(SITE_COPY.events.validationErrorGuests)}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="event-date"
              className="block text-xs font-medium tracking-wide text-sand/90"
            >
              {t(SITE_COPY.events.dateLabel)}
            </label>
            <input
              id="event-date"
              name="preferredDate"
              type="date"
              enterKeyHint="done"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              aria-label={t(SITE_COPY.events.dateLabel)}
              data-webmcp-param="preferredDate"
              data-webmcp-desc="Optional preferred date in YYYY-MM-DD format"
              className="mt-1.5 min-h-11 w-full rounded-sm border border-sand/25 bg-charcoal-soft px-3 py-2 text-sm tabular-nums text-sand [color-scheme:dark] focus:border-rattan focus-visible:outline-2 focus-visible:outline-rattan"
            />
          </div>
        </div>

        <button
          type="submit"
          data-webmcp-intent="conversion"
          aria-label={t(SITE_COPY.events.submitButton)}
          className="press-scale inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-bordeaux px-6 py-3 text-sm font-medium text-sand whitespace-nowrap hover:bg-bordeaux-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan"
        >
          {t(SITE_COPY.events.submitButton)}
        </button>

        {preparedUrl && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-sm border border-rattan/40 bg-charcoal-soft p-4"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-rattan"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-sand">
                  {t(SITE_COPY.events.readyTitle)}
                </p>
                <p className="mt-1 text-xs text-ash-muted">
                  {name.trim()} · {t(selectedOccasion)} · {guests}{' '}
                  {guestUnitMap[lang] ?? 'guests'}
                  {preferredDate ? ` · ${preferredDate}` : ''}
                </p>
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-scale mt-3 inline-flex min-h-10 items-center gap-2 rounded-sm bg-rattan px-4 py-2 text-xs font-semibold text-charcoal whitespace-nowrap hover:opacity-90 focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <span>{t(SITE_COPY.events.sendNowButton)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand/12 pt-3 text-xs text-ash-muted">
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-rattan transition-colors hover:text-sand"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t(SITE_COPY.events.directLinkLabel)}</span>
          </a>
          <a
            href={`mailto:${RESTAURANT_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-sand/80 transition-colors hover:text-rattan"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-rattan" aria-hidden="true" />
            <span>{RESTAURANT_INFO.email}</span>
          </a>
        </div>
      </form>
    </dialog>
  );
}
