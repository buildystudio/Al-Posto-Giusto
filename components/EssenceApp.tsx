'use client';

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CONTENT, Locale } from '@/lib/essence-content';
import Header from './Header';
import HeroAndTrust from './HeroAndTrust';
import StorySection from './StorySection';
import MenuSection from './MenuSection';
import EventsAndReviews from './EventsAndReviews';
import FooterSection from './FooterSection';
import ReservationModal from './ReservationModal';
import LegalModal from './LegalModal';
import { ScrollReadingProgress } from './MotionPrimitives';

export default function EssenceApp() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [reserveOpen, setReserveOpen] = useState<boolean>(false);
  const [reserveSessionKey, setReserveSessionKey] = useState<number>(0);
  const [presetGuests, setPresetGuests] = useState<number>(2);
  const [legalDocKey, setLegalDocKey] = useState<'privacy' | 'ral' | null>(null);

  const content = CONTENT[locale];
  const isModalOpen = reserveOpen || legalDocKey !== null;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.metaTitle;
  }, [locale, content.metaTitle]);

  const handleOpenReserve = (guests = 2) => {
    setPresetGuests(guests);
    setReserveSessionKey((prev) => prev + 1);
    setReserveOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollReadingProgress />

      <div
        inert={isModalOpen}
        className="min-h-screen flex flex-col bg-[#F5EFE6] text-[#161311]"
      >
        <Header
          locale={locale}
          content={content}
          onLocaleChange={setLocale}
          onOpenReserve={() => handleOpenReserve(2)}
        />

        <main className="flex-1">
          <HeroAndTrust
            content={content}
            onOpenReserve={() => handleOpenReserve(2)}
          />
          <StorySection content={content} />
          <MenuSection
            locale={locale}
            content={content}
            onLocaleChange={setLocale}
            onOpenReserve={handleOpenReserve}
          />
          <EventsAndReviews locale={locale} content={content} />
        </main>

        <FooterSection
          content={content}
          onOpenReserve={() => handleOpenReserve(2)}
          onOpenLegal={setLegalDocKey}
        />
      </div>

      <ReservationModal
        key={reserveSessionKey}
        open={reserveOpen}
        locale={locale}
        content={content}
        initialGuests={presetGuests}
        onClose={() => setReserveOpen(false)}
      />

      <LegalModal
        doc={legalDocKey ? content.legalModals[legalDocKey] : null}
        closeLabel={content.modal.closeLabel}
        onClose={() => setLegalDocKey(null)}
      />
    </MotionConfig>
  );
}
