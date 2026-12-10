'use client';

import {
  CalendarCheck,
  FileText,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sun,
  Users,
} from 'lucide-react';
import { LocaleContent, RESTAURANT_LINKS } from '@/lib/essence-content';
import { EditorialReveal } from './MotionPrimitives';

interface FooterSectionProps {
  content: LocaleContent;
  onOpenReserve: () => void;
  onOpenLegal: (doc: 'privacy' | 'ral') => void;
}

export default function FooterSection({
  content,
  onOpenReserve,
  onOpenLegal,
}: FooterSectionProps) {
  return (
    <footer
      id="contactos"
      className="scroll-mt-20 relative overflow-hidden border-t border-[#DDD3C5] bg-[#EAE0D2] text-[#141110]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
        {/* Top Editorial Heading & Direct Action Bar */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-[#D2C6B5]">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1px] w-8 bg-[#7D1E28]"
              />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#7D1E28]">
                {content.footer.kicker}
              </p>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#161311] text-balance">
              {content.footer.title}
            </h2>
          </div>

          {/* Direct Tactile Click Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenReserve}
              className="press-feedback hover-lift inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#141110] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] whitespace-nowrap hover:bg-[#7D1E28] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{content.footer.ctaReserve}</span>
            </button>

            <a
              href={RESTAURANT_LINKS.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="press-feedback hover-lift inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#161311]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm font-medium text-[#161311] whitespace-nowrap hover:border-[#161311] focus-visible:outline-2 focus-visible:outline-[#9A4B2A]"
            >
              <MessageCircle className="h-4 w-4 text-[#7D1E28]" aria-hidden="true" />
              <span>{content.footer.ctaWhatsApp}</span>
            </a>

            <a
              href={RESTAURANT_LINKS.phoneHref}
              className="press-feedback hover-lift inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#161311]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm font-medium text-[#161311] whitespace-nowrap tabular-nums hover:border-[#161311] focus-visible:outline-2 focus-visible:outline-[#9A4B2A]"
            >
              <Phone className="h-4 w-4 text-[#7D1E28]" aria-hidden="true" />
              <span>{content.footer.ctaCall}</span>
            </a>

            <a
              href={RESTAURANT_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="press-feedback hover-lift inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#161311]/25 bg-[#FAF7F2] px-4 py-2.5 text-sm font-medium text-[#161311] whitespace-nowrap hover:border-[#161311] focus-visible:outline-2 focus-visible:outline-[#9A4B2A]"
            >
              <MapPin className="h-4 w-4 text-[#7D1E28]" aria-hidden="true" />
              <span>{content.footer.ctaDirections}</span>
            </a>
          </div>
        </EditorialReveal>

        {/* 3-Column Practical Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-12 border-b border-[#D2C6B5]">
          {/* Address & Social */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#5C534B] uppercase">
              {content.footer.addressLabel}
            </p>
            <p className="mt-3 text-base font-medium text-[#161311] leading-relaxed">
              {content.footer.addressValue}
            </p>
            <p className="mt-2 font-mono text-sm text-[#413B36] tabular-nums">
              {RESTAURANT_LINKS.phoneDisplay}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <a
                href={RESTAURANT_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={content.footer.instagramLabel}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#141110] hover:text-[#7D1E28] transition-colors focus-visible:outline-2 focus-visible:outline-[#7D1E28] rounded-sm"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>@essence.restaurante</span>
              </a>

              <a
                href="#carta"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141110] hover:text-[#7D1E28] transition-colors focus-visible:outline-2 focus-visible:outline-[#7D1E28] rounded-sm"
              >
                <FileText className="h-4 w-4 text-[#7D1E28]" aria-hidden="true" />
                <span>{content.menu.downloadPdfCta}</span>
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#5C534B] uppercase">
              {content.footer.hoursLabel}
            </p>
            <div className="mt-3 space-y-1.5 text-sm sm:text-base text-[#161311]">
              <p className="font-medium tabular-nums">{content.footer.hoursWeek}</p>
              <p className="text-sm text-[#413B36] tabular-nums">
                {content.footer.hoursKitchen}
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#7D1E28] font-medium pt-1.5">
                {content.footer.hoursSunday}
              </p>
            </div>
          </div>

          {/* Services & Highlights */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#5C534B] uppercase">
              {content.footer.servicesLabel}
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#2B2623]">
              <li className="flex items-center gap-2.5">
                <Sun className="h-4 w-4 text-[#7D1E28] shrink-0" aria-hidden="true" />
                <span>{content.footer.serviceTerrace}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-[#7D1E28] shrink-0" aria-hidden="true" />
                <span>{content.footer.serviceEvents}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <ShoppingBag
                  className="h-4 w-4 text-[#7D1E28] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {content.footer.serviceTakeaway}{' '}
                  <a
                    href={RESTAURANT_LINKS.uberEats}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#7D1E28]/60 underline-offset-4 hover:text-[#7D1E28] transition-colors"
                  >
                    ({content.footer.takeawayLinkLabel})
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Architectural Oversized Wordmark Anchor */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden py-6 border-b border-[#D2C6B5] text-center"
        >
          <p className="font-serif text-[clamp(3.2rem,12.5vw,10rem)] font-medium leading-[0.84] tracking-[0.14em] text-[#161311]/[0.065]">
            ESSENCE
          </p>
        </div>

        {/* Bottom Portuguese Legal Links & Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#413B36]">
          <p className="font-mono text-[11px]">{content.footer.rights}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={RESTAURANT_LINKS.livroReclamacoes}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#161311] underline-offset-4 hover:underline transition-colors"
            >
              {content.footer.legalLivro}
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#161311] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              {content.footer.legalPrivacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('ral')}
              className="hover:text-[#161311] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              {content.footer.legalRal}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
