'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { LegalDoc } from '@/lib/essence-content';
import { ESSENCE_EASE_OUT } from './MotionPrimitives';

interface LegalModalProps {
  doc: LegalDoc | null;
  closeLabel: string;
  onClose: () => void;
}

export default function LegalModal({
  doc,
  closeLabel,
  onClose,
}: LegalModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!doc) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [doc, onClose]);

  return (
    <AnimatePresence>
      {doc && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto p-4 py-8 md:py-14 modal-scroll-region"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: ESSENCE_EASE_OUT }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161311]/70 backdrop-blur-xs"
            aria-hidden="true"
          />

          <div className="flex min-h-full pointer-events-none">
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, scale: 0.97 }
              }
              transition={{ duration: 0.2, ease: ESSENCE_EASE_OUT }}
              className="pointer-events-auto relative z-10 m-auto w-full max-w-lg rounded-sm border border-[#DDD3C5] bg-[#F5EFE6] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="legal-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-[#161311]"
                >
                  {doc.title}
                </h2>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={closeLabel}
                  className="press-feedback inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] text-[#141110] hover:bg-[#EAE0D2] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#413B36]">
                {doc.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
