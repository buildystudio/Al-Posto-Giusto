'use client';

import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { SITE_COPY } from '@/lib/menu-data';
import { useLanguage } from '@/context/LanguageContext';
import { StaticImage } from '@/components/common/StaticImage';

export interface LightboxSlide {
  id: string;
  src: string;
  title: string;
  caption?: string;
  alt: string;
  meta?: string;
}

interface PhotoLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PhotoLightbox({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutsideRef = useRef(false);
  const lenis = useLenis();

  const isOpen = activeIndex !== null && slides.length > 0 && Boolean(slides[activeIndex]);
  const safeIndex =
    activeIndex !== null && slides.length > 0
      ? ((activeIndex % slides.length) + slides.length) % slides.length
      : 0;
  const activeSlide = isOpen ? slides[safeIndex] : null;
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;
    dialog.scrollTop = 0;
  }, [isOpen, safeIndex]);

  useEffect(() => {
    if (!lenis) return;
    if (isOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      if (isOpen) {
        lenis.start();
      }
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!isOpen || !hasMultiple) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((safeIndex - 1 + slides.length) % slides.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((safeIndex + 1) % slides.length);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, hasMultiple, safeIndex, slides.length, onChangeIndex]);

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

  const counterText = `${String(safeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent=""
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      aria-labelledby={activeSlide ? 'lightbox-photo-title' : undefined}
      className="lightbox-dialog overscroll-contain m-auto w-[min(95vw,66rem)] max-h-[92dvh] overflow-y-auto rounded-sm border border-rattan/30 bg-charcoal p-4 text-sand shadow-2xl sm:p-6"
    >
      {activeSlide && (
        <div>
          <div className="flex items-center justify-between gap-4 border-b border-sand/12 pb-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 rounded-xs border border-rattan/35 bg-charcoal-soft px-2.5 py-1 text-xs font-medium tabular-nums text-rattan">
                {counterText}
              </span>
              {activeSlide.meta && (
                <span className="truncate text-xs font-medium tracking-[0.14em] text-ash-muted uppercase">
                  {activeSlide.meta}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t(SITE_COPY.gallery.closeLightbox)}
              className="press-scale inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-sm border border-sand/15 text-sand/85 hover:border-rattan hover:text-sand focus-visible:outline-2 focus-visible:outline-rattan"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative mt-3 h-[44dvh] min-h-[240px] max-h-[460px] w-full overflow-hidden rounded-xs bg-charcoal-soft sm:mt-4 sm:h-[52dvh] sm:max-h-[480px]">
            <StaticImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              showBlur={false}
              sizes="(max-width: 768px) 94vw, 82vw"
              className="object-contain"
            />
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 border-t border-sand/12 pt-4 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <h2
                id="lightbox-photo-title"
                className="font-serif text-xl font-medium text-sand sm:text-2xl"
              >
                {activeSlide.title}
              </h2>
              {activeSlide.caption && (
                <p
                  className="mt-1 max-w-2xl text-xs leading-relaxed text-ash-muted sm:text-sm"
                  style={{ textWrap: 'pretty' }}
                >
                  {activeSlide.caption}
                </p>
              )}
            </div>

            {hasMultiple && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((safeIndex - 1 + slides.length) % slides.length)
                  }
                  aria-label={t(SITE_COPY.gallery.prevPhoto)}
                  className="press-scale inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-sand/20 bg-charcoal-soft text-sand hover:border-rattan hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((safeIndex + 1) % slides.length)}
                  aria-label={t(SITE_COPY.gallery.nextPhoto)}
                  className="press-scale inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-sand/20 bg-charcoal-soft text-sand hover:border-rattan hover:text-rattan focus-visible:outline-2 focus-visible:outline-rattan"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
