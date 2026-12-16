'use client';

import { MessageCircle } from 'lucide-react';
import { SITE_COPY } from '@/lib/menu-data';
import { buildReservationWhatsAppUrl } from '@/lib/whatsapp';
import { useLanguage } from '@/context/LanguageContext';

export function FloatingWhatsApp() {
  const { lang, t } = useLanguage();
  const reservationUrl = buildReservationWhatsAppUrl(undefined, lang);

  return (
    <a
      href={reservationUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t(SITE_COPY.floatingWhatsapp.label)} · Al Posto Giusto`}
      data-webmcp-tool="open_table_reservation"
      data-webmcp-action="open_whatsapp_floating"
      data-webmcp-intent="conversion"
      className="hover-lift press-scale fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-rattan/45 bg-charcoal/95 px-4 py-2.5 text-sm font-medium text-sand shadow-lg backdrop-blur-md whitespace-nowrap hover:border-rattan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rattan sm:px-5"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-rattan" aria-hidden="true" />
      <span className="hidden sm:inline">{t(SITE_COPY.floatingWhatsapp.label)}</span>
      <span className="sm:hidden">{t(SITE_COPY.floatingWhatsapp.short)}</span>
    </a>
  );
}
