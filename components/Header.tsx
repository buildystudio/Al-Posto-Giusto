'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { LOCALES, Locale, LocaleContent } from '@/lib/essence-content';
import {
  ESSENCE_EASE_DRAWER,
  ESSENCE_SPRING_TABS,
} from './MotionPrimitives';

interface HeaderProps {
  locale: Locale;
  content: LocaleContent;
  onLocaleChange: (locale: Locale) => void;
  onOpenReserve: () => void;
}

export default function Header({
  locale,
  content,
  onLocaleChange,
  onOpenReserve,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  const navLinks = [
    { href: '#carta', label: content.nav.menu },
    { href: '#historia', label: content.nav.story },
    { href: '#eventos', label: content.nav.events },
    { href: '#contactos', label: content.nav.contact },
  ];

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 border-b ${
        scrolled
          ? 'bg-[#F5EFE6]/88 backdrop-blur-lg border-[#DDD3C5] shadow-[0_8px_30px_-18px_rgba(20,17,16,0.22)]'
          : 'bg-[#F5EFE6]/95 backdrop-blur-sm border-[#E6DDD0]'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[72px] max-w-[1240px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark with velvet diamond flourish */}
        <a
          href="#topo"
          className="group flex flex-col leading-none whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-[#7D1E28] focus-visible:outline-offset-4"
        >
          <span className="font-serif text-[1.45rem] lg:text-[1.68rem] font-semibold tracking-[0.18em] text-[#141110] transition-colors duration-150 group-hover:text-[#7D1E28]">
            ESSENCE
          </span>
          <span className="mt-1 flex items-center gap-1.5 font-mono text-[9.5px] font-medium tracking-[0.22em] text-[#5C534B] uppercase">
            <span>Restaurante</span>
            <span aria-hidden="true" className="text-[#7D1E28] text-[8px]">
              ◆
            </span>
            <span>Lisboa</span>
          </span>
        </a>

        {/* Zone 2: Primary Editorial Anchor Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 text-[13.5px] font-medium tracking-[0.01em] text-[#413B36]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141110] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#7D1E28] after:transition-transform after:duration-200 hover:after:scale-x-100 rounded-sm focus-visible:outline-2 focus-visible:outline-[#7D1E28] focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Pill Switcher + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          {/* Desktop 5-Language Capsule with Critically-Damped Spring Pill */}
          <div
            role="group"
            aria-label="Language"
            className="hidden md:flex items-center rounded-full border border-[#DDD3C5] bg-[#EAE0D2]/55 p-0.5 font-mono text-[11px] font-medium"
          >
            {LOCALES.map((loc) => {
              const isActive = loc.code === locale;
              return (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => onLocaleChange(loc.code)}
                  aria-pressed={isActive}
                  aria-label={loc.nativeName}
                  className={`relative px-2.5 py-1 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7D1E28] ${
                    isActive
                      ? 'text-[#FAF7F2]'
                      : 'text-[#5C534B] hover:text-[#141110]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-lang-pill"
                      transition={ESSENCE_SPRING_TABS}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#141110]"
                    />
                  )}
                  <span className="relative z-10">{loc.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenReserve}
            className="press-feedback inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#141110] px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-medium tracking-[0.02em] text-[#FAF7F2] whitespace-nowrap shrink-0 hover:bg-[#7D1E28] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7D1E28] focus-visible:outline-offset-2"
          >
            {content.nav.reserve}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? content.nav.closeMenuLabel : content.nav.openMenuLabel
            }
            className="press-feedback inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] text-[#141110] hover:bg-[#EAE0D2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7D1E28]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — single container entrance per choreograph rule */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: ESSENCE_EASE_DRAWER }}
            className="lg:hidden border-t border-[#DDD3C5] bg-[#F5EFE6] px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] pt-4 shadow-lg"
          >
            <nav
              aria-label="Mobile"
              className="flex flex-col divide-y divide-[#DDD3C5]"
            >
              {navLinks.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileNavClick}
                  className="flex items-center justify-between py-3.5 font-serif text-xl font-medium text-[#141110] hover:text-[#7D1E28] transition-colors"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[11px] text-[#5C534B]"
                  >
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-5 pt-4 border-t border-[#DDD3C5] flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Language"
                className="flex items-center gap-1.5"
              >
                {LOCALES.map((loc) => {
                  const isActive = loc.code === locale;
                  return (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => onLocaleChange(loc.code)}
                      aria-pressed={isActive}
                      aria-label={loc.nativeName}
                      className={`press-feedback min-h-[40px] min-w-[42px] px-2.5 font-mono text-xs font-medium rounded-sm cursor-pointer ${
                        isActive
                          ? 'bg-[#141110] text-[#FAF7F2]'
                          : 'bg-[#FAF7F2] text-[#5C534B] border border-[#DDD3C5] hover:text-[#141110]'
                      }`}
                    >
                      {loc.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
